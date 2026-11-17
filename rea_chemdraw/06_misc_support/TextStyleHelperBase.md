# 类反汇编规范：`TextStyleHelperBase`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：11

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `TextStyleHelperBase::~TextStyleHelperBase()` | 1 | Trivial/Inline |
| `TextStyleHelperBase::~TextStyleHelperBase()` | 1 | Trivial/Inline |
| `TextStyleHelperBase::~TextStyleHelperBase()` | 1 | Trivial/Inline |
| `TextStyleHelperBase::SetTitle(CdSelection const&, int, int, unsigned char, double, CDColor const&, bool) const` | 1009 | Complex |
| `TextStyleHelperBase::SetCurTitle(CdSelection const&, int, int, unsigned char, double, CDColor const&) const` | 261 | Complex |
| `TextStyleHelperBase::AppendStyleName(unsigned char, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&, unsigned char, unsigned char, unsigned int) const` | 227 | Complex |
| `TextStyleHelperBase::SetTextJust(CDText&, short) const` | 151 | Complex |
| `TextStyleHelperBase::SetTextJustByCommandID(CdSelection const&, unsigned int) const` | 108 | Complex |
| `TextStyleHelperBase::AppendSpecificStyleName(unsigned char, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&, unsigned char) const` | 1 | Trivial/Inline |
| `TextStyleHelperBase::GetSpecificStyleName(unsigned int, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&) const` | 1 | Trivial/Inline |
| `TextStyleHelperBase::InsertTextAsSuperscript(Ter*, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 175 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `TextStyleHelperBase::SetTitle(CdSelection const&, int, int, unsigned char, double, CDColor const&, bool) const`

- **符号原名**：`__ZNK19TextStyleHelperBase8SetTitleERK11CdSelectioniihdRK7CDColorb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：1009 行

```asm
000000000049a19c	sub	sp, sp, #0x1c0
000000000049a1a0	stp	d9, d8, [sp, #0x150]
000000000049a1a4	stp	x28, x27, [sp, #0x160]
000000000049a1a8	stp	x26, x25, [sp, #0x170]
000000000049a1ac	stp	x24, x23, [sp, #0x180]
000000000049a1b0	stp	x22, x21, [sp, #0x190]
000000000049a1b4	stp	x20, x19, [sp, #0x1a0]
000000000049a1b8	stp	x29, x30, [sp, #0x1b0]
000000000049a1bc	add	x29, sp, #0x1b0
000000000049a1c0	mov	x26, x6
000000000049a1c4	mov	x22, x5
000000000049a1c8	fmov	d8, d0
000000000049a1cc	mov	x20, x4
000000000049a1d0	mov	x23, x3
000000000049a1d4	mov	x21, x2
000000000049a1d8	mov	x19, x1
000000000049a1dc	mov	x25, x0
000000000049a1e0	ldr	x8, [x1, #0x10]
000000000049a1e4	ldr	x24, [x8, #0x8]
000000000049a1e8	mov	x0, x1
000000000049a1ec	bl	__ZNK11CdSelection19GetTitleBeingEditedEv
000000000049a1f0	cbz	x0, 0x49a214
000000000049a1f4	mov	x1, x19
000000000049a1f8	mov	x2, x21
000000000049a1fc	mov	x3, x23
000000000049a200	mov	x4, x20
000000000049a204	fmov	d0, d8
000000000049a208	mov	x5, x22
000000000049a20c	bl	__ZNK19TextStyleHelperBase11SetCurTitleERK11CdSelectioniihdRK7CDColor
000000000049a210	b	0x49acd0
000000000049a214	adrp	x8, 626 ; 0x70c000
000000000049a218	add	x8, x8, #0x824
000000000049a21c	ldr	w8, [x8]
000000000049a220	cmp	w8, #0x0
000000000049a224	ccmp	w26, #0x0, #0x4, eq
000000000049a228	b.eq	0x49a940
000000000049a22c	ldr	x8, [x24]
000000000049a230	ldr	x8, [x8, #0x1d8]
000000000049a234	mov	x0, x24
000000000049a238	blr	x8
000000000049a23c	tbnz	w0, #0x0, 0x49a940
000000000049a240	mov	x0, x24
000000000049a244	bl	__ZNK12DocumentBase10AllObjectsEv
000000000049a248	mov	x26, x0
000000000049a24c	bl	__ZNK11CdSelection23RefreshCachedAtomLabelsEv
000000000049a250	ldr	x8, [x26, #0xb0]
000000000049a254	ldr	x26, [x8, #0x10]
000000000049a258	mov	x0, x19
000000000049a25c	bl	__ZNK11CdSelection23RefreshCachedAtomLabelsEv
000000000049a260	ldr	x8, [x19, #0xb0]
000000000049a264	ldr	x8, [x8, #0x10]
000000000049a268	cmp	x26, x8
000000000049a26c	b.ne	0x49a940
000000000049a270	mov	x0, x19
000000000049a274	bl	__ZNK11CdSelection23RefreshCachedAtomLabelsEv
000000000049a278	ldr	x8, [x19, #0xb0]
000000000049a27c	ldr	x8, [x8, #0x10]
000000000049a280	cbz	x8, 0x49a940
000000000049a284	mov	x0, x24
000000000049a288	mov	w1, #0x81e
000000000049a28c	bl	__ZNK12DocumentBase14GetDrawSettingE10CDXDatumID
000000000049a290	bl	__ZNK9CDVariant5AsIntEv
000000000049a294	mov	x28, x20
000000000049a298	cbz	w20, 0x49a2cc
000000000049a29c	cmp	w20, #0x40
000000000049a2a0	b.eq	0x49a2ac
000000000049a2a4	cmp	w20, #0x20
000000000049a2a8	b.ne	0x49a2b0
000000000049a2ac	and	w0, w0, #0xffffff9f
000000000049a2b0	adrp	x8, 626 ; 0x70c000
000000000049a2b4	add	x8, x8, #0x772
000000000049a2b8	ldrb	w8, [x8]
000000000049a2bc	tst	w8, w20
000000000049a2c0	orr	w8, w0, w20
000000000049a2c4	bic	w9, w0, w20
000000000049a2c8	csel	w28, w8, w9, ne
000000000049a2cc	adrp	x1, 378 ; 0x614000
000000000049a2d0	add	x1, x1, #0xcff ; literal pool for: ""
000000000049a2d4	add	x0, sp, #0x60
000000000049a2d8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000049a2dc	tbz	w21, #0x1, 0x49a414
000000000049a2e0	mov	x0, x24
000000000049a2e4	mov	w1, #0x81e
000000000049a2e8	bl	__ZNK12DocumentBase14GetDrawSettingE10CDXDatumID
000000000049a2ec	bl	__ZNK9CDVariant5AsIntEv
000000000049a2f0	and	w8, w28, #0xff
000000000049a2f4	cmp	w8, w0, uxtb
000000000049a2f8	b.eq	0x49a414
000000000049a2fc	cbz	w20, 0x49a404
000000000049a300	mov	x0, x24
000000000049a304	mov	w1, #0x81e
000000000049a308	bl	__ZNK12DocumentBase14GetDrawSettingE10CDXDatumID
000000000049a30c	bl	__ZNK9CDVariant5AsIntEv
000000000049a310	str	w0, [sp, #0x10]
000000000049a314	ldr	w8, [sp, #0x10]
000000000049a318	and	w27, w8, #0xff
000000000049a31c	and	w26, w28, #0xff
000000000049a320	add	x2, sp, #0x60
000000000049a324	mov	x0, x25
000000000049a328	mov	x1, x27
000000000049a32c	mov	x3, x26
000000000049a330	mov	w4, #0x1
000000000049a334	mov	w5, #0x81
000000000049a338	bl	__ZNK19TextStyleHelperBase15AppendStyleNameEhRNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEhhj
000000000049a33c	add	x2, sp, #0x60
000000000049a340	mov	x0, x25
000000000049a344	mov	x1, x27
000000000049a348	mov	x3, x26
000000000049a34c	mov	w4, #0x2
000000000049a350	mov	w5, #0x82
000000000049a354	bl	__ZNK19TextStyleHelperBase15AppendStyleNameEhRNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEhhj
000000000049a358	ldr	w8, [sp, #0x10]
000000000049a35c	and	w27, w8, #0xff
000000000049a360	and	w26, w28, #0xff
000000000049a364	add	x2, sp, #0x60
000000000049a368	mov	x0, x25
000000000049a36c	mov	x1, x27
000000000049a370	mov	x3, x26
000000000049a374	mov	w4, #0x4
000000000049a378	mov	w5, #0x83
000000000049a37c	bl	__ZNK19TextStyleHelperBase15AppendStyleNameEhRNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEhhj
000000000049a380	ldr	x8, [x25]
000000000049a384	ldr	x8, [x8, #0x10]
000000000049a388	add	x2, sp, #0x60
000000000049a38c	mov	x0, x25
000000000049a390	mov	x1, x27
000000000049a394	mov	x3, x26
000000000049a398	blr	x8
000000000049a39c	ldr	w8, [sp, #0x10]
000000000049a3a0	and	w27, w8, #0xff
000000000049a3a4	and	w26, w28, #0xff
000000000049a3a8	add	x2, sp, #0x60
000000000049a3ac	mov	x0, x25
000000000049a3b0	mov	x1, x27
000000000049a3b4	mov	x3, x26
000000000049a3b8	mov	w4, #0x20
000000000049a3bc	mov	w5, #0x86
000000000049a3c0	bl	__ZNK19TextStyleHelperBase15AppendStyleNameEhRNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEhhj
000000000049a3c4	add	x2, sp, #0x60
000000000049a3c8	mov	x0, x25
000000000049a3cc	mov	x1, x27
000000000049a3d0	mov	x3, x26
000000000049a3d4	mov	w4, #0x40
000000000049a3d8	mov	w5, #0x87
000000000049a3dc	bl	__ZNK19TextStyleHelperBase15AppendStyleNameEhRNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEhhj
000000000049a3e0	ldr	w8, [sp, #0x10]
000000000049a3e4	and	w1, w8, #0xff
000000000049a3e8	and	w3, w28, #0xff
000000000049a3ec	add	x2, sp, #0x60
000000000049a3f0	mov	x0, x25
000000000049a3f4	mov	w4, #0x60
000000000049a3f8	mov	w5, #0x88
000000000049a3fc	bl	__ZNK19TextStyleHelperBase15AppendStyleNameEhRNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEhhj
000000000049a400	b	0x49a414
000000000049a404	adrp	x1, 394 ; 0x624000
000000000049a408	add	x1, x1, #0x2e8 ; literal pool for: "Plain"
000000000049a40c	add	x0, sp, #0x60
000000000049a410	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
000000000049a414	adrp	x27, 534 ; 0x6b0000
000000000049a418	add	x27, x27, #0xfb8 ; Objc cfstring ref: @"bad cfstring ref"
000000000049a41c	stur	x27, [x29, #-0x70]
000000000049a420	tbz	w21, #0x0, 0x49a50c
000000000049a424	mov	x0, x24
000000000049a428	mov	w1, #0x81a
000000000049a42c	bl	__ZNK12DocumentBase14GetDrawSettingE10CDXDatumID
000000000049a430	bl	__ZNK9CDVariant5AsIntEv
000000000049a434	cmp	w23, w0, sxth
000000000049a438	b.eq	0x49a50c
000000000049a43c	adrp	x1, 378 ; 0x614000
000000000049a440	add	x1, x1, #0xcff ; literal pool for: ""
000000000049a444	add	x0, sp, #0x60
000000000049a448	bl	__ZNSt3__1neB8ue170006IcNS_11char_traitsIcEENS_9allocatorIcEEEEbRKNS_12basic_stringIT_T0_T1_EEPKS6_
000000000049a44c	cbz	w0, 0x49a460
000000000049a450	adrp	x1, 381 ; 0x617000
000000000049a454	add	x1, x1, #0x930 ; literal pool for: ", "
000000000049a458	add	x0, sp, #0x60
000000000049a45c	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
000000000049a460	add	x0, sp, #0x60
000000000049a464	bl	__Z20UserStringFromStringRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE
000000000049a468	mov	x25, x0
000000000049a46c	bl	__ZN17LocatableServiceTI11FontServiceE10GetServiceEv
000000000049a470	sxth	w27, w23
000000000049a474	mov	x1, x27
000000000049a478	bl	__ZNK11FontService12IDToNameWideEs
000000000049a47c	mov	x26, x0
000000000049a480	bl	__ZN17LocatableServiceTI11FontServiceE10GetServiceEv
000000000049a484	ldr	x8, [x0]
000000000049a488	ldr	x9, [x8, #0x28]
000000000049a48c	add	x28, sp, #0x18
000000000049a490	add	x8, sp, #0x18
000000000049a494	mov	x1, x27
000000000049a498	blr	x9
000000000049a49c	ldrb	w8, [sp, #0x2f]
000000000049a4a0	sxtb	w9, w8
000000000049a4a4	ldp	x10, x11, [sp, #0x18]
000000000049a4a8	cmp	w9, #0x0
000000000049a4ac	csel	x1, x10, x28, lt
000000000049a4b0	csel	x2, x11, x8, lt
000000000049a4b4	add	x0, sp, #0x60
000000000049a4b8	bl	0x575494 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
000000000049a4bc	ldrsb	w8, [sp, #0x2f]
000000000049a4c0	tbz	w8, #0x1f, 0x49a4cc
000000000049a4c4	ldr	x0, [sp, #0x18]
000000000049a4c8	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000049a4cc	adrp	x27, 534 ; 0x6b0000
000000000049a4d0	add	x27, x27, #0xfb8 ; Objc cfstring ref: @"bad cfstring ref"
000000000049a4d4	cbz	x25, 0x49a4fc
000000000049a4d8	cbz	x26, 0x49a4fc
000000000049a4dc	stp	x25, x26, [sp]
000000000049a4e0	adrp	x2, 535 ; 0x6b1000
000000000049a4e4	add	x2, x2, #0x738 ; Objc cfstring ref: @"bad cfstring ref"
000000000049a4e8	mov	x0, #0x0
000000000049a4ec	mov	x1, #0x0
000000000049a4f0	bl	0x572944 ; symbol stub for: _CFStringCreateWithFormat
000000000049a4f4	stur	x0, [x29, #-0x70]
000000000049a4f8	b	0x49a504
000000000049a4fc	stur	xzr, [x29, #-0x70]
000000000049a500	cbz	x25, 0x49a50c
000000000049a504	mov	x0, x25
000000000049a508	bl	0x5728c0 ; symbol stub for: _CFRelease
000000000049a50c	tbz	w21, #0x2, 0x49a744
000000000049a510	mov	x0, x24
000000000049a514	mov	w1, #0x81c
000000000049a518	bl	__ZNK12DocumentBase14GetDrawSettingE10CDXDatumID
000000000049a51c	bl	__ZNK9CDVariant8AsDoubleEv
000000000049a520	fcmp	d0, d8
000000000049a524	b.eq	0x49a744
000000000049a528	stp	xzr, xzr, [sp, #0x18]
000000000049a52c	str	xzr, [sp, #0x28]
000000000049a530	adrp	x1, 378 ; 0x614000
000000000049a534	add	x1, x1, #0xcff ; literal pool for: ""
000000000049a538	add	x0, sp, #0x60
000000000049a53c	bl	__ZNSt3__1neB8ue170006IcNS_11char_traitsIcEENS_9allocatorIcEEEEbRKNS_12basic_stringIT_T0_T1_EEPKS6_
000000000049a540	cbz	w0, 0x49a564
000000000049a544	mov	w0, #0x2
000000000049a548	bl	__Z14IU_GetIntlChar12IntlCharType
000000000049a54c	sxtb	w1, w0
000000000049a550	add	x0, sp, #0x18
000000000049a554	bl	0x57553c ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE9push_backEc
000000000049a558	add	x0, sp, #0x18
000000000049a55c	mov	w1, #0x20
000000000049a560	bl	0x57553c ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE9push_backEc
000000000049a564	mov	x8, #0x4059000000000000
000000000049a568	fmov	d0, x8
000000000049a56c	fmul	d1, d8, d0
000000000049a570	adrp	x8, 560 ; 0x6ca000
000000000049a574	add	x8, x8, #0xb18
000000000049a578	ldr	d2, [x8]
000000000049a57c	fdiv	d1, d1, d2
000000000049a580	fcvtzs	w8, d1
; ... (truncated 759 instructions)
```

### `TextStyleHelperBase::SetCurTitle(CdSelection const&, int, int, unsigned char, double, CDColor const&) const`

- **符号原名**：`__ZNK19TextStyleHelperBase11SetCurTitleERK11CdSelectioniihdRK7CDColor`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：261 行

```asm
000000000049b160	sub	sp, sp, #0xe0
000000000049b164	stp	d9, d8, [sp, #0x80]
000000000049b168	stp	x26, x25, [sp, #0x90]
000000000049b16c	stp	x24, x23, [sp, #0xa0]
000000000049b170	stp	x22, x21, [sp, #0xb0]
000000000049b174	stp	x20, x19, [sp, #0xc0]
000000000049b178	stp	x29, x30, [sp, #0xd0]
000000000049b17c	add	x29, sp, #0xd0
000000000049b180	mov	x23, x5
000000000049b184	fmov	d8, d0
000000000049b188	mov	x20, x4
000000000049b18c	mov	x24, x3
000000000049b190	mov	x22, x2
000000000049b194	mov	x19, x1
000000000049b198	tbz	w2, #0x2, 0x49b1c8
000000000049b19c	adrp	x8, 559 ; 0x6ca000
000000000049b1a0	add	x8, x8, #0xb18
000000000049b1a4	ldr	d0, [x8]
000000000049b1a8	fdiv	d0, d8, d0
000000000049b1ac	fmov	d1, #1.00000000
000000000049b1b0	fcmp	d0, d1
000000000049b1b4	b.mi	0x49b314
000000000049b1b8	adrp	x8, 239 ; 0x58a000
000000000049b1bc	ldr	d1, [x8, #0xda0]
000000000049b1c0	fcmp	d0, d1
000000000049b1c4	b.ge	0x49b314
000000000049b1c8	mov	x0, x19
000000000049b1cc	bl	__ZNK11CdSelection6GetTerEv
000000000049b1d0	cbz	x0, 0x49b4f0
000000000049b1d4	cbz	w22, 0x49b4b8
000000000049b1d8	mov	x21, x0
000000000049b1dc	str	wzr, [sp, #0x60]
000000000049b1e0	str	xzr, [sp, #0x68]
000000000049b1e4	add	x8, sp, #0x60
000000000049b1e8	add	x25, x8, #0x10
000000000049b1ec	mov	x0, x25
000000000049b1f0	bl	__ZN7CDColorC1Ev
000000000049b1f4	str	wzr, [sp, #0x40]
000000000049b1f8	str	xzr, [sp, #0x48]
000000000049b1fc	add	x8, sp, #0x40
000000000049b200	add	x0, x8, #0x10
000000000049b204	bl	__ZN7CDColorC1Ev
000000000049b208	ldr	x8, [x19]
000000000049b20c	ldr	x8, [x8, #0x98]
000000000049b210	mov	x0, x19
000000000049b214	blr	x8
000000000049b218	ldr	x26, [x0, #0x2b0]
000000000049b21c	ldr	x8, [x21]
000000000049b220	ldr	x9, [x8, #0xf8]
000000000049b224	mov	x8, sp
000000000049b228	mov	x0, x21
000000000049b22c	blr	x9
000000000049b230	add	x8, sp, #0x20
000000000049b234	mov	x1, sp
000000000049b238	mov	x0, x26
000000000049b23c	bl	__ZNK8DocScale15CurToInternRectERKN2cs12RectTemplateIiEE
000000000049b240	ldr	x8, [x21]
000000000049b244	ldr	x8, [x8, #0xa8]
000000000049b248	mov	x0, x21
000000000049b24c	blr	x8
000000000049b250	cbz	w0, 0x49b264
000000000049b254	ldr	x8, [x19, #0x10]
000000000049b258	ldr	x0, [x8, #0x8]
000000000049b25c	mov	w1, #0xd3
000000000049b260	bl	__ZN12DocumentBase11SaveForUndoEi
000000000049b264	strh	w24, [sp, #0x60]
000000000049b268	strb	w20, [sp, #0x62]
000000000049b26c	strb	wzr, [sp, #0x63]
000000000049b270	str	d8, [sp, #0x68]
000000000049b274	ldr	q0, [x23]
000000000049b278	str	q0, [x25]
000000000049b27c	ands	w1, w22, #0xfffffffd
000000000049b280	b.eq	0x49b298
000000000049b284	ldr	x8, [x21]
000000000049b288	ldr	x8, [x8, #0x38]
000000000049b28c	add	x2, sp, #0x60
000000000049b290	mov	x0, x21
000000000049b294	blr	x8
000000000049b298	tbz	w22, #0x1, 0x49b4a0
000000000049b29c	cbz	w20, 0x49b440
000000000049b2a0	cmp	w20, #0x40
000000000049b2a4	b.eq	0x49b2b0
000000000049b2a8	cmp	w20, #0x20
000000000049b2ac	b.ne	0x49b2bc
000000000049b2b0	mov	x0, x21
000000000049b2b4	mov	w1, #0x1
000000000049b2b8	bl	__ZN3Ter28SetModifiedSuperSubScriptingEb
000000000049b2bc	ldr	x8, [x21]
000000000049b2c0	ldr	x8, [x8, #0xa8]
000000000049b2c4	mov	x0, x21
000000000049b2c8	blr	x8
000000000049b2cc	tbz	w0, #0x0, 0x49b3c0
000000000049b2d0	cmp	w20, #0x20
000000000049b2d4	b.eq	0x49b2e0
000000000049b2d8	cmp	w20, #0x40
000000000049b2dc	b.ne	0x49b42c
000000000049b2e0	mov	w8, #0x40
000000000049b2e4	mov	w9, #0x20
000000000049b2e8	cmp	w20, #0x40
000000000049b2ec	csel	w1, w9, w8, eq
000000000049b2f0	mov	x0, x21
000000000049b2f4	bl	__ZN12_GLOBAL__N_121ClearFaceForSelectionEP3Terh
000000000049b2f8	adrp	x8, 625 ; 0x70c000
000000000049b2fc	add	x8, x8, #0x772
000000000049b300	ldrb	w8, [x8]
000000000049b304	mov	w9, #0x60
000000000049b308	bics	wzr, w9, w8
000000000049b30c	b.ne	0x49b438
000000000049b310	b	0x49b4a0
000000000049b314	ldr	x8, [x19, #0x10]
000000000049b318	ldr	x19, [x8, #0x8]
000000000049b31c	adrp	x20, 377 ; 0x614000
000000000049b320	add	x20, x20, #0xcff ; literal pool for: ""
000000000049b324	add	x0, sp, #0x60
000000000049b328	mov	x1, x20
000000000049b32c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000049b330	add	x0, sp, #0x40
000000000049b334	mov	x1, x20
000000000049b338	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000049b33c	adrp	x1, 377 ; 0x614000
000000000049b340	add	x1, x1, #0xcff ; literal pool for: ""
000000000049b344	add	x0, sp, #0x20
000000000049b348	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000049b34c	adrp	x1, 377 ; 0x614000
000000000049b350	add	x1, x1, #0xcff ; literal pool for: ""
000000000049b354	mov	x0, sp
000000000049b358	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000049b35c	add	x3, sp, #0x60
000000000049b360	add	x4, sp, #0x40
000000000049b364	add	x5, sp, #0x20
000000000049b368	mov	x6, sp
000000000049b36c	mov	w0, #0x0
000000000049b370	mov	x2, x19
000000000049b374	mov	w1, #0x280
000000000049b378	bl	__Z11StringAlertssPK12DocumentBaseRKNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEESA_SA_SA_
000000000049b37c	ldrsb	w8, [sp, #0x17]
000000000049b380	tbz	w8, #0x1f, 0x49b38c
000000000049b384	ldr	x0, [sp]
000000000049b388	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000049b38c	ldrsb	w8, [sp, #0x37]
000000000049b390	tbz	w8, #0x1f, 0x49b39c
000000000049b394	ldr	x0, [sp, #0x20]
000000000049b398	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000049b39c	ldrsb	w8, [sp, #0x57]
000000000049b3a0	tbz	w8, #0x1f, 0x49b3ac
000000000049b3a4	ldr	x0, [sp, #0x40]
000000000049b3a8	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000049b3ac	ldrsb	w8, [sp, #0x77]
000000000049b3b0	tbz	w8, #0x1f, 0x49b4f0
000000000049b3b4	ldr	x0, [sp, #0x60]
000000000049b3b8	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000049b3bc	b	0x49b4f0
000000000049b3c0	ldr	x8, [x21]
000000000049b3c4	ldr	x9, [x8, #0x40]
000000000049b3c8	mov	x8, sp
000000000049b3cc	mov	x0, x21
000000000049b3d0	blr	x9
000000000049b3d4	ldp	q0, q1, [sp]
000000000049b3d8	stp	q0, q1, [sp, #0x40]
000000000049b3dc	strb	wzr, [sp, #0x62]
000000000049b3e0	ldr	x8, [x21]
000000000049b3e4	ldr	x8, [x8, #0x38]
000000000049b3e8	add	x2, sp, #0x60
000000000049b3ec	mov	x0, x21
000000000049b3f0	mov	w1, #0x2
000000000049b3f4	blr	x8
000000000049b3f8	cmp	w20, #0x40
000000000049b3fc	b.ne	0x49b410
000000000049b400	ldrb	w8, [sp, #0x42]
000000000049b404	and	w9, w8, #0xffffff9f
000000000049b408	tst	w8, #0x20
000000000049b40c	b	0x49b424
000000000049b410	cmp	w20, #0x20
000000000049b414	b.ne	0x49b460
000000000049b418	ldrb	w8, [sp, #0x42]
000000000049b41c	and	w9, w8, #0xffffff9f
000000000049b420	tst	w8, #0x40
000000000049b424	csel	w8, w8, w9, eq
000000000049b428	b	0x49b478
000000000049b42c	adrp	x8, 625 ; 0x70c000
000000000049b430	add	x8, x8, #0x772
000000000049b434	ldrb	w8, [x8]
000000000049b438	bics	wzr, w20, w8
000000000049b43c	b.ne	0x49b450
000000000049b440	ldr	x8, [x21]
000000000049b444	ldr	x8, [x8, #0x38]
000000000049b448	add	x2, sp, #0x60
000000000049b44c	b	0x49b494
000000000049b450	mov	x0, x21
000000000049b454	mov	x1, x20
000000000049b458	bl	__ZN12_GLOBAL__N_121ClearFaceForSelectionEP3Terh
000000000049b45c	b	0x49b4a0
000000000049b460	ldrb	w8, [sp, #0x42]
000000000049b464	mov	w9, #0x60
000000000049b468	bics	wzr, w9, w8
000000000049b46c	ccmp	w20, w9, #0x0, ne
000000000049b470	and	w9, w8, #0xffffff9f
000000000049b474	csel	w8, w8, w9, ne
000000000049b478	eor	w8, w8, w20
000000000049b47c	strb	w8, [sp, #0x42]
000000000049b480	tst	w8, #0xff
000000000049b484	b.eq	0x49b4a0
000000000049b488	ldr	x8, [x21]
000000000049b48c	ldr	x8, [x8, #0x38]
000000000049b490	add	x2, sp, #0x40
000000000049b494	mov	x0, x21
000000000049b498	mov	w1, #0x2
000000000049b49c	blr	x8
000000000049b4a0	ldr	x8, [x19]
000000000049b4a4	ldr	x8, [x8, #0x98]
000000000049b4a8	mov	x0, x19
000000000049b4ac	blr	x8
000000000049b4b0	add	x1, sp, #0x20
000000000049b4b4	bl	__ZNK4Page11InvalWindowERKN2cs12RectTemplateIdEE
000000000049b4b8	cmp	w20, #0x20
000000000049b4bc	b.eq	0x49b4d0
000000000049b4c0	cmp	w20, #0x60
000000000049b4c4	b.eq	0x49b4d0
000000000049b4c8	cmp	w20, #0x40
000000000049b4cc	b.ne	0x49b4e4
000000000049b4d0	mov	x0, x19
000000000049b4d4	bl	__ZNK11CdSelection19GetTitleBeingEditedEv
000000000049b4d8	ldr	x8, [x0]
000000000049b4dc	ldr	x8, [x8, #0x348]
000000000049b4e0	blr	x8
000000000049b4e4	ldr	x8, [x19, #0x10]
000000000049b4e8	ldr	x0, [x8, #0x8]
000000000049b4ec	bl	__Z12InvalEditRecP12DocumentBase
000000000049b4f0	ldp	x29, x30, [sp, #0xd0]
000000000049b4f4	ldp	x20, x19, [sp, #0xc0]
000000000049b4f8	ldp	x22, x21, [sp, #0xb0]
000000000049b4fc	ldp	x24, x23, [sp, #0xa0]
000000000049b500	ldp	x26, x25, [sp, #0x90]
000000000049b504	ldp	d9, d8, [sp, #0x80]
000000000049b508	add	sp, sp, #0xe0
000000000049b50c	ret
000000000049b510	mov	x19, x0
000000000049b514	ldrsb	w8, [sp, #0x17]
000000000049b518	tbz	w8, #0x1f, 0x49b52c
000000000049b51c	ldr	x0, [sp]
000000000049b520	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000049b524	b	0x49b52c
000000000049b528	mov	x19, x0
000000000049b52c	ldrsb	w8, [sp, #0x37]
000000000049b530	tbz	w8, #0x1f, 0x49b544
000000000049b534	ldr	x0, [sp, #0x20]
000000000049b538	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000049b53c	b	0x49b544
000000000049b540	mov	x19, x0
000000000049b544	ldrsb	w8, [sp, #0x57]
; ... (truncated 11 instructions)
```

### `TextStyleHelperBase::AppendStyleName(unsigned char, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&, unsigned char, unsigned char, unsigned int) const`

- **符号原名**：`__ZNK19TextStyleHelperBase15AppendStyleNameEhRNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEhhj`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：227 行

```asm
000000000049b574	sub	sp, sp, #0xb0
000000000049b578	stp	x22, x21, [sp, #0x80]
000000000049b57c	stp	x20, x19, [sp, #0x90]
000000000049b580	stp	x29, x30, [sp, #0xa0]
000000000049b584	add	x29, sp, #0xa0
000000000049b588	bics	wzr, w4, w3
000000000049b58c	cset	w8, ne
000000000049b590	bics	wzr, w4, w1
000000000049b594	cset	w9, eq
000000000049b598	eor	w10, w8, w9
000000000049b59c	tbnz	w10, #0x0, 0x49b848
000000000049b5a0	mov	x20, x5
000000000049b5a4	mov	x19, x2
000000000049b5a8	mov	x21, x0
000000000049b5ac	orr	w22, w8, w9
000000000049b5b0	ldrsb	w8, [x2, #0x17]
000000000049b5b4	tbnz	w8, #0x1f, 0x49b6fc
000000000049b5b8	cbz	w8, 0x49b5cc
000000000049b5bc	adrp	x1, 380 ; 0x617000
000000000049b5c0	add	x1, x1, #0x930 ; literal pool for: ", "
000000000049b5c4	mov	x0, x19
000000000049b5c8	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
000000000049b5cc	cbz	w22, 0x49b6a0
000000000049b5d0	adrp	x22, 377 ; 0x614000
000000000049b5d4	add	x22, x22, #0xcff ; literal pool for: ""
000000000049b5d8	add	x0, sp, #0x50
000000000049b5dc	mov	x1, x22
000000000049b5e0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000049b5e4	add	x0, sp, #0x38
000000000049b5e8	mov	x1, x22
000000000049b5ec	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000049b5f0	adrp	x1, 377 ; 0x614000
000000000049b5f4	add	x1, x1, #0xcff ; literal pool for: ""
000000000049b5f8	add	x0, sp, #0x20
000000000049b5fc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000049b600	adrp	x1, 377 ; 0x614000
000000000049b604	add	x1, x1, #0xcff ; literal pool for: ""
000000000049b608	add	x0, sp, #0x8
000000000049b60c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000049b610	sub	x22, x29, #0x38
000000000049b614	sub	x8, x29, #0x38
000000000049b618	add	x1, sp, #0x50
000000000049b61c	add	x2, sp, #0x38
000000000049b620	add	x3, sp, #0x20
000000000049b624	add	x4, sp, #0x8
000000000049b628	mov	w0, #0x37
000000000049b62c	bl	__Z14Rsrc_GetStringiRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_S7_S7_
000000000049b630	ldurb	w8, [x29, #-0x21]
000000000049b634	sxtb	w9, w8
000000000049b638	ldp	x10, x11, [x29, #-0x38]
000000000049b63c	cmp	w9, #0x0
000000000049b640	csel	x1, x10, x22, lt
000000000049b644	csel	x2, x11, x8, lt
000000000049b648	mov	x0, x19
000000000049b64c	bl	0x575494 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
000000000049b650	ldursb	w8, [x29, #-0x21]
000000000049b654	tbz	w8, #0x1f, 0x49b660
000000000049b658	ldur	x0, [x29, #-0x38]
000000000049b65c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000049b660	ldrsb	w8, [sp, #0x1f]
000000000049b664	tbz	w8, #0x1f, 0x49b670
000000000049b668	ldr	x0, [sp, #0x8]
000000000049b66c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000049b670	ldrsb	w8, [sp, #0x37]
000000000049b674	tbz	w8, #0x1f, 0x49b680
000000000049b678	ldr	x0, [sp, #0x20]
000000000049b67c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000049b680	ldrsb	w8, [sp, #0x4f]
000000000049b684	tbz	w8, #0x1f, 0x49b690
000000000049b688	ldr	x0, [sp, #0x38]
000000000049b68c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000049b690	ldrsb	w8, [sp, #0x67]
000000000049b694	tbz	w8, #0x1f, 0x49b6a0
000000000049b698	ldr	x0, [sp, #0x50]
000000000049b69c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000049b6a0	sub	w8, w20, #0x81
000000000049b6a4	cmp	w8, #0x7
000000000049b6a8	b.hi	0x49b778
000000000049b6ac	adrp	x9, 257 ; 0x59c000
000000000049b6b0	add	x9, x9, #0x5ea
000000000049b6b4	adr	x10, #16
000000000049b6b8	ldrb	w11, [x9, x8]
000000000049b6bc	add	x10, x10, x11, lsl #2
000000000049b6c0	br	x10
000000000049b6c4	adrp	x1, 393 ; 0x624000
000000000049b6c8	add	x1, x1, #0x300 ; literal pool for: "Bold"
000000000049b6cc	sub	x20, x29, #0x38
000000000049b6d0	sub	x0, x29, #0x38
000000000049b6d4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000049b6d8	ldurb	w8, [x29, #-0x21]
000000000049b6dc	sxtb	w9, w8
000000000049b6e0	ldp	x10, x11, [x29, #-0x38]
000000000049b6e4	cmp	w9, #0x0
000000000049b6e8	csel	x1, x10, x20, lt
000000000049b6ec	csel	x2, x11, x8, lt
000000000049b6f0	mov	x0, x19
000000000049b6f4	bl	0x575494 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
000000000049b6f8	b	0x49b838
000000000049b6fc	ldr	x8, [x19, #0x8]
000000000049b700	cbnz	x8, 0x49b5bc
000000000049b704	b	0x49b5cc
000000000049b708	adrp	x1, 393 ; 0x624000
000000000049b70c	add	x1, x1, #0x2ee ; literal pool for: "Italic"
000000000049b710	sub	x20, x29, #0x38
000000000049b714	sub	x0, x29, #0x38
000000000049b718	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000049b71c	ldurb	w8, [x29, #-0x21]
000000000049b720	sxtb	w9, w8
000000000049b724	ldp	x10, x11, [x29, #-0x38]
000000000049b728	cmp	w9, #0x0
000000000049b72c	csel	x1, x10, x20, lt
000000000049b730	csel	x2, x11, x8, lt
000000000049b734	mov	x0, x19
000000000049b738	bl	0x575494 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
000000000049b73c	b	0x49b838
000000000049b740	adrp	x1, 410 ; 0x635000
000000000049b744	add	x1, x1, #0x3be ; literal pool for: "Underline"
000000000049b748	sub	x20, x29, #0x38
000000000049b74c	sub	x0, x29, #0x38
000000000049b750	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000049b754	ldurb	w8, [x29, #-0x21]
000000000049b758	sxtb	w9, w8
000000000049b75c	ldp	x10, x11, [x29, #-0x38]
000000000049b760	cmp	w9, #0x0
000000000049b764	csel	x1, x10, x20, lt
000000000049b768	csel	x2, x11, x8, lt
000000000049b76c	mov	x0, x19
000000000049b770	bl	0x575494 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
000000000049b774	b	0x49b838
000000000049b778	ldr	x8, [x21]
000000000049b77c	ldr	x8, [x8, #0x18]
000000000049b780	mov	x0, x21
000000000049b784	mov	x1, x20
000000000049b788	mov	x2, x19
000000000049b78c	blr	x8
000000000049b790	b	0x49b848
000000000049b794	adrp	x1, 410 ; 0x635000
000000000049b798	add	x1, x1, #0x3c8 ; literal pool for: "Subscript"
000000000049b79c	sub	x20, x29, #0x38
000000000049b7a0	sub	x0, x29, #0x38
000000000049b7a4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000049b7a8	ldurb	w8, [x29, #-0x21]
000000000049b7ac	sxtb	w9, w8
000000000049b7b0	ldp	x10, x11, [x29, #-0x38]
000000000049b7b4	cmp	w9, #0x0
000000000049b7b8	csel	x1, x10, x20, lt
000000000049b7bc	csel	x2, x11, x8, lt
000000000049b7c0	mov	x0, x19
000000000049b7c4	bl	0x575494 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
000000000049b7c8	b	0x49b838
000000000049b7cc	adrp	x1, 401 ; 0x62c000
000000000049b7d0	add	x1, x1, #0xc35 ; literal pool for: "Formula"
000000000049b7d4	sub	x20, x29, #0x38
000000000049b7d8	sub	x0, x29, #0x38
000000000049b7dc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000049b7e0	ldurb	w8, [x29, #-0x21]
000000000049b7e4	sxtb	w9, w8
000000000049b7e8	ldp	x10, x11, [x29, #-0x38]
000000000049b7ec	cmp	w9, #0x0
000000000049b7f0	csel	x1, x10, x20, lt
000000000049b7f4	csel	x2, x11, x8, lt
000000000049b7f8	mov	x0, x19
000000000049b7fc	bl	0x575494 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
000000000049b800	b	0x49b838
000000000049b804	adrp	x1, 410 ; 0x635000
000000000049b808	add	x1, x1, #0x3d2 ; literal pool for: "Superscript"
000000000049b80c	sub	x20, x29, #0x38
000000000049b810	sub	x0, x29, #0x38
000000000049b814	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000049b818	ldurb	w8, [x29, #-0x21]
000000000049b81c	sxtb	w9, w8
000000000049b820	ldp	x10, x11, [x29, #-0x38]
000000000049b824	cmp	w9, #0x0
000000000049b828	csel	x1, x10, x20, lt
000000000049b82c	csel	x2, x11, x8, lt
000000000049b830	mov	x0, x19
000000000049b834	bl	0x575494 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
000000000049b838	ldursb	w8, [x29, #-0x21]
000000000049b83c	tbz	w8, #0x1f, 0x49b848
000000000049b840	ldur	x0, [x29, #-0x38]
000000000049b844	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000049b848	ldp	x29, x30, [sp, #0xa0]
000000000049b84c	ldp	x20, x19, [sp, #0x90]
000000000049b850	ldp	x22, x21, [sp, #0x80]
000000000049b854	add	sp, sp, #0xb0
000000000049b858	ret
000000000049b85c	b	0x49b870
000000000049b860	b	0x49b870
000000000049b864	b	0x49b870
000000000049b868	b	0x49b870
000000000049b86c	b	0x49b870
000000000049b870	mov	x19, x0
000000000049b874	ldursb	w8, [x29, #-0x21]
000000000049b878	tbz	w8, #0x1f, 0x49b8f8
000000000049b87c	ldur	x0, [x29, #-0x38]
000000000049b880	b	0x49b8f4
000000000049b884	mov	x19, x0
000000000049b888	ldursb	w8, [x29, #-0x21]
000000000049b88c	tbz	w8, #0x1f, 0x49b8a0
000000000049b890	ldur	x0, [x29, #-0x38]
000000000049b894	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000049b898	b	0x49b8a0
000000000049b89c	mov	x19, x0
000000000049b8a0	ldrsb	w8, [sp, #0x1f]
000000000049b8a4	tbz	w8, #0x1f, 0x49b8b8
000000000049b8a8	ldr	x0, [sp, #0x8]
000000000049b8ac	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000049b8b0	b	0x49b8b8
000000000049b8b4	mov	x19, x0
000000000049b8b8	ldrsb	w8, [sp, #0x37]
000000000049b8bc	tbz	w8, #0x1f, 0x49b8d0
000000000049b8c0	ldr	x0, [sp, #0x20]
000000000049b8c4	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000049b8c8	b	0x49b8d0
000000000049b8cc	mov	x19, x0
000000000049b8d0	ldrsb	w8, [sp, #0x4f]
000000000049b8d4	tbz	w8, #0x1f, 0x49b8e8
000000000049b8d8	ldr	x0, [sp, #0x38]
000000000049b8dc	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000049b8e0	b	0x49b8e8
000000000049b8e4	mov	x19, x0
000000000049b8e8	ldrsb	w8, [sp, #0x67]
000000000049b8ec	tbz	w8, #0x1f, 0x49b8f8
000000000049b8f0	ldr	x0, [sp, #0x50]
000000000049b8f4	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000049b8f8	mov	x0, x19
000000000049b8fc	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `TextStyleHelperBase::InsertTextAsSuperscript(Ter*, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const`

- **符号原名**：`__ZNK19TextStyleHelperBase23InsertTextAsSuperscriptEP3TerRKNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：175 行

```asm
000000000049bec0	sub	sp, sp, #0xc0
000000000049bec4	stp	x24, x23, [sp, #0x80]
000000000049bec8	stp	x22, x21, [sp, #0x90]
000000000049becc	stp	x20, x19, [sp, #0xa0]
000000000049bed0	stp	x29, x30, [sp, #0xb0]
000000000049bed4	add	x29, sp, #0xb0
000000000049bed8	cbz	x1, 0x49c0e0
000000000049bedc	mov	x21, x2
000000000049bee0	mov	x20, x1
000000000049bee4	mov	x19, x0
000000000049bee8	mov	x0, x1
000000000049beec	bl	__ZNK3Ter9GetCDTextEv
000000000049bef0	ldr	x23, [x0, #0x70]
000000000049bef4	ldr	x1, [x23, #0x8]
000000000049bef8	sub	x0, x29, #0x48
000000000049befc	bl	__ZN12UndoResetterC1EP12DocumentBase
000000000049bf00	ldr	x8, [x20]
000000000049bf04	ldr	x9, [x8, #0x28]
000000000049bf08	add	x8, sp, #0x50
000000000049bf0c	mov	x0, x20
000000000049bf10	blr	x9
000000000049bf14	add	x0, sp, #0x38
000000000049bf18	bl	0x575878 ; symbol stub for: __ZNSt3__16localeC1Ev
000000000049bf1c	mov	w8, #0x4000
000000000049bf20	str	w8, [sp, #0x18]
000000000049bf24	add	x8, sp, #0x18
000000000049bf28	add	x22, x8, #0x8
000000000049bf2c	add	x1, sp, #0x38
000000000049bf30	mov	x0, x22
000000000049bf34	bl	0x57586c ; symbol stub for: __ZNSt3__16localeC1ERKS0_
000000000049bf38	add	x0, sp, #0x50
000000000049bf3c	add	x1, sp, #0x18
000000000049bf40	bl	__ZN5boost9algorithm7trim_ifINSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEENS0_6detail14is_classifiedFEEEvRT_T0_
000000000049bf44	mov	x0, x22
000000000049bf48	bl	0x575884 ; symbol stub for: __ZNSt3__16localeD1Ev
000000000049bf4c	add	x0, sp, #0x38
000000000049bf50	bl	0x575884 ; symbol stub for: __ZNSt3__16localeD1Ev
000000000049bf54	ldrb	w8, [sp, #0x67]
000000000049bf58	sxtb	w9, w8
000000000049bf5c	ldr	w10, [sp, #0x58]
000000000049bf60	cmp	w9, #0x0
000000000049bf64	csel	w22, w10, w8, lt
000000000049bf68	ldr	x8, [x20]
000000000049bf6c	ldr	x8, [x8, #0xb8]
000000000049bf70	mov	x0, x20
000000000049bf74	mov	x1, x21
000000000049bf78	blr	x8
000000000049bf7c	ldr	x8, [x20]
000000000049bf80	ldr	x9, [x8, #0x28]
000000000049bf84	add	x8, sp, #0x38
000000000049bf88	mov	x0, x20
000000000049bf8c	blr	x9
000000000049bf90	add	x0, sp, #0x8
000000000049bf94	bl	0x575878 ; symbol stub for: __ZNSt3__16localeC1Ev
000000000049bf98	mov	w8, #0x4000
000000000049bf9c	str	w8, [sp, #0x18]
000000000049bfa0	add	x8, sp, #0x18
000000000049bfa4	add	x21, x8, #0x8
000000000049bfa8	add	x1, sp, #0x8
000000000049bfac	mov	x0, x21
000000000049bfb0	bl	0x57586c ; symbol stub for: __ZNSt3__16localeC1ERKS0_
000000000049bfb4	add	x0, sp, #0x38
000000000049bfb8	add	x1, sp, #0x18
000000000049bfbc	bl	__ZN5boost9algorithm7trim_ifINSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEENS0_6detail14is_classifiedFEEEvRT_T0_
000000000049bfc0	mov	x0, x21
000000000049bfc4	bl	0x575884 ; symbol stub for: __ZNSt3__16localeD1Ev
000000000049bfc8	add	x0, sp, #0x8
000000000049bfcc	bl	0x575884 ; symbol stub for: __ZNSt3__16localeD1Ev
000000000049bfd0	ldrb	w8, [sp, #0x4f]
000000000049bfd4	sxtb	w9, w8
000000000049bfd8	ldr	w10, [sp, #0x40]
000000000049bfdc	cmp	w9, #0x0
000000000049bfe0	csel	w21, w10, w8, lt
000000000049bfe4	ldr	x8, [x20]
000000000049bfe8	ldr	x8, [x8, #0xa0]
000000000049bfec	mov	x0, x20
000000000049bff0	mov	x1, x22
000000000049bff4	mov	x2, x21
000000000049bff8	blr	x8
000000000049bffc	adrp	x24, 625 ; 0x70c000
000000000049c000	add	x24, x24, #0x772
000000000049c004	ldrb	w8, [x24]
000000000049c008	and	w8, w8, #0xffffff9f
000000000049c00c	orr	w8, w8, #0x40
000000000049c010	strb	w8, [x24]
000000000049c014	str	wzr, [sp, #0x18]
000000000049c018	str	xzr, [sp, #0x20]
000000000049c01c	add	x8, sp, #0x18
000000000049c020	add	x0, x8, #0x10
000000000049c024	bl	__ZN7CDColorC1Ev
000000000049c028	mov	w8, #0x40
000000000049c02c	strb	w8, [sp, #0x1a]
000000000049c030	ldr	x0, [x23, #0x8]
000000000049c034	add	x8, sp, #0x8
000000000049c038	bl	__ZNK12DocumentBase18GetBackgroundColorEv
000000000049c03c	add	x22, x23, #0x2b8
000000000049c040	movi	d0, #0000000000000000
000000000049c044	add	x5, sp, #0x8
000000000049c048	mov	x0, x19
000000000049c04c	mov	x1, x22
000000000049c050	mov	w2, #0x2
000000000049c054	mov	w3, #0x0
000000000049c058	mov	w4, #0x40
000000000049c05c	mov	w6, #0x1
000000000049c060	bl	__ZNK19TextStyleHelperBase8SetTitleERK11CdSelectioniihdRK7CDColorb
000000000049c064	ldrb	w8, [x24]
000000000049c068	and	w8, w8, #0xffffffbf
000000000049c06c	strb	w8, [x24]
000000000049c070	ldr	x8, [x20]
000000000049c074	ldr	x8, [x8, #0xa0]
000000000049c078	mov	x0, x20
000000000049c07c	mov	x1, x21
000000000049c080	mov	x2, x21
000000000049c084	blr	x8
000000000049c088	ldr	x0, [x23, #0x8]
000000000049c08c	add	x8, sp, #0x8
000000000049c090	bl	__ZNK12DocumentBase18GetBackgroundColorEv
000000000049c094	movi	d0, #0000000000000000
000000000049c098	add	x5, sp, #0x8
000000000049c09c	mov	x0, x19
000000000049c0a0	mov	x1, x22
000000000049c0a4	mov	w2, #0x2
000000000049c0a8	mov	w3, #0x0
000000000049c0ac	mov	w4, #0x0
000000000049c0b0	mov	w6, #0x1
000000000049c0b4	bl	__ZNK19TextStyleHelperBase8SetTitleERK11CdSelectioniihdRK7CDColorb
000000000049c0b8	ldrsb	w8, [sp, #0x4f]
000000000049c0bc	tbz	w8, #0x1f, 0x49c0c8
000000000049c0c0	ldr	x0, [sp, #0x38]
000000000049c0c4	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000049c0c8	ldrsb	w8, [sp, #0x67]
000000000049c0cc	tbz	w8, #0x1f, 0x49c0d8
000000000049c0d0	ldr	x0, [sp, #0x50]
000000000049c0d4	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000049c0d8	sub	x0, x29, #0x48
000000000049c0dc	bl	__ZN12UndoResetterD1Ev
000000000049c0e0	ldp	x29, x30, [sp, #0xb0]
000000000049c0e4	ldp	x20, x19, [sp, #0xa0]
000000000049c0e8	ldp	x22, x21, [sp, #0x90]
000000000049c0ec	ldp	x24, x23, [sp, #0x80]
000000000049c0f0	add	sp, sp, #0xc0
000000000049c0f4	ret
000000000049c0f8	b	0x49c148
000000000049c0fc	mov	x19, x0
000000000049c100	mov	x0, x21
000000000049c104	bl	0x575884 ; symbol stub for: __ZNSt3__16localeD1Ev
000000000049c108	add	x0, sp, #0x8
000000000049c10c	bl	0x575884 ; symbol stub for: __ZNSt3__16localeD1Ev
000000000049c110	b	0x49c14c
000000000049c114	b	0x49c118
000000000049c118	mov	x19, x0
000000000049c11c	b	0x49c15c
000000000049c120	mov	x19, x0
000000000049c124	mov	x0, x22
000000000049c128	bl	0x575884 ; symbol stub for: __ZNSt3__16localeD1Ev
000000000049c12c	add	x0, sp, #0x38
000000000049c130	bl	0x575884 ; symbol stub for: __ZNSt3__16localeD1Ev
000000000049c134	b	0x49c15c
000000000049c138	mov	x19, x0
000000000049c13c	b	0x49c16c
000000000049c140	b	0x49c148
000000000049c144	b	0x49c148
000000000049c148	mov	x19, x0
000000000049c14c	ldrsb	w8, [sp, #0x4f]
000000000049c150	tbz	w8, #0x1f, 0x49c15c
000000000049c154	ldr	x0, [sp, #0x38]
000000000049c158	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000049c15c	ldrsb	w8, [sp, #0x67]
000000000049c160	tbz	w8, #0x1f, 0x49c16c
000000000049c164	ldr	x0, [sp, #0x50]
000000000049c168	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000049c16c	sub	x0, x29, #0x48
000000000049c170	bl	__ZN12UndoResetterD1Ev
000000000049c174	mov	x0, x19
000000000049c178	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `TextStyleHelperBase::SetTextJust(CDText&, short) const`

- **符号原名**：`__ZNK19TextStyleHelperBase11SetTextJustER6CDTexts`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：151 行

```asm
000000000049baac	sub	sp, sp, #0xc0
000000000049bab0	stp	x22, x21, [sp, #0x90]
000000000049bab4	stp	x20, x19, [sp, #0xa0]
000000000049bab8	stp	x29, x30, [sp, #0xb0]
000000000049babc	add	x29, sp, #0xb0
000000000049bac0	mov	x20, x2
000000000049bac4	mov	x19, x1
000000000049bac8	ldr	x8, [x1]
000000000049bacc	ldr	x8, [x8, #0x1c0]
000000000049bad0	mov	x0, x1
000000000049bad4	blr	x8
000000000049bad8	ldr	x8, [x19]
000000000049badc	ldr	x9, [x8, #0x1d0]
000000000049bae0	sub	x8, x29, #0x40
000000000049bae4	mov	x0, x19
000000000049bae8	blr	x9
000000000049baec	ldr	x8, [x19, #0x190]
000000000049baf0	cmp	w20, #0x3
000000000049baf4	b.lt	0x49bafc
000000000049baf8	cbz	x8, 0x49bbf8
000000000049bafc	cbnz	x8, 0x49bb2c
000000000049bb00	mov	w0, #0x30
000000000049bb04	bl	0x5759bc ; symbol stub for: __Znwm
000000000049bb08	mov	x21, x0
000000000049bb0c	mov	x1, x19
000000000049bb10	bl	__ZN12UndoTextJustC1EP6CDText
000000000049bb14	ldr	x8, [x19]
000000000049bb18	ldr	x8, [x8, #0x1c8]
000000000049bb1c	mov	x0, x19
000000000049bb20	mov	x1, x21
000000000049bb24	mov	w2, #0x1
000000000049bb28	blr	x8
000000000049bb2c	cmp	w20, #0x3
000000000049bb30	csel	w8, w20, wzr, lt
000000000049bb34	sxtb	w1, w8
000000000049bb38	mov	x0, x19
000000000049bb3c	bl	__ZN6CDText7SetJustEc
000000000049bb40	ldr	x8, [x19]
000000000049bb44	ldr	x8, [x8, #0xb0]
000000000049bb48	mov	x0, x19
000000000049bb4c	blr	x8
000000000049bb50	ldr	x8, [x19, #0x190]
000000000049bb54	cbz	x8, 0x49bbf8
000000000049bb58	ldr	x8, [x19, #0x70]
000000000049bb5c	ldr	x0, [x8, #0x8]
000000000049bb60	ldr	x8, [x0]
000000000049bb64	ldr	x8, [x8, #0xa8]
000000000049bb68	mov	w1, #0xdd
000000000049bb6c	blr	x8
000000000049bb70	mov	w0, #0x28
000000000049bb74	bl	0x5759bc ; symbol stub for: __Znwm
000000000049bb78	mov	x21, x0
000000000049bb7c	ldr	x1, [x19, #0x190]
000000000049bb80	bl	__ZN18UndoChangeAtomTypeC1EP6CDAtom
000000000049bb84	ldr	x8, [x19]
000000000049bb88	ldr	x8, [x8, #0x1c8]
000000000049bb8c	mov	x0, x19
000000000049bb90	mov	x1, x21
000000000049bb94	mov	w2, #0x1
000000000049bb98	blr	x8
000000000049bb9c	ldr	x21, [x19, #0x190]
000000000049bba0	mov	x0, x20
000000000049bba4	bl	__Z16TEJustToAtomTypei
000000000049bba8	str	w0, [x21, #0xf0]
000000000049bbac	mov	x0, x19
000000000049bbb0	bl	__ZN6CDText15ResetLineStartsEv
000000000049bbb4	ldr	x8, [x19, #0x70]
000000000049bbb8	add	x0, x8, #0x2b8
000000000049bbbc	bl	__ZNK13CdLassoedOnly18GetNumItemsLassoedEv
000000000049bbc0	cmp	w0, #0x9
000000000049bbc4	b.gt	0x49bbd0
000000000049bbc8	ldr	x0, [x19, #0x190]
000000000049bbcc	bl	__ZNK6CDAtom18ValidateAlphaBondsEv
000000000049bbd0	ldr	x8, [x19]
000000000049bbd4	ldr	x8, [x8, #0x348]
000000000049bbd8	mov	x0, x19
000000000049bbdc	blr	x8
000000000049bbe0	ldr	x0, [x19, #0x190]
000000000049bbe4	cbz	x0, 0x49bbf8
000000000049bbe8	bl	__ZNK6CDAtom16GetChemicalBondsEv
000000000049bbec	ldp	x8, x9, [x0]
000000000049bbf0	cmp	x8, x9
000000000049bbf4	b.ne	0x49bcdc
000000000049bbf8	ldr	x8, [x19]
000000000049bbfc	ldr	x8, [x8, #0xb8]
000000000049bc00	mov	x0, x19
000000000049bc04	blr	x8
000000000049bc08	ldr	x8, [x19]
000000000049bc0c	ldr	x9, [x8, #0x1d0]
000000000049bc10	add	x8, sp, #0x50
000000000049bc14	mov	x0, x19
000000000049bc18	blr	x9
000000000049bc1c	ldp	q0, q1, [x29, #-0x40]
000000000049bc20	fadd.2d	v0, v0, v1
000000000049bc24	fmov.2d	v1, #0.50000000
000000000049bc28	fmul.2d	v0, v0, v1
000000000049bc2c	ldp	q2, q3, [sp, #0x50]
000000000049bc30	fadd.2d	v2, v2, v3
000000000049bc34	fmul.2d	v1, v2, v1
000000000049bc38	fsub.2d	v0, v0, v1
000000000049bc3c	str	q0, [sp]
000000000049bc40	ldr	x20, [x19, #0x190]
000000000049bc44	cbz	x20, 0x49bc94
000000000049bc48	ldr	x8, [x20]
000000000049bc4c	ldr	x9, [x8, #0x1f8]
000000000049bc50	add	x8, sp, #0x10
000000000049bc54	mov	x0, x20
000000000049bc58	blr	x9
000000000049bc5c	ldr	q0, [sp]
000000000049bc60	ext.16b	v0, v0, v0, #0x8
000000000049bc64	ldr	d1, [sp, #0x20]
000000000049bc68	movi	d2, #0000000000000000
000000000049bc6c	fadd	d1, d1, d2
000000000049bc70	ldr	q2, [sp, #0x10]
000000000049bc74	fadd.2d	v0, v0, v2
000000000049bc78	str	q0, [sp, #0x30]
000000000049bc7c	str	d1, [sp, #0x40]
000000000049bc80	ldr	x8, [x20]
000000000049bc84	ldr	x8, [x8, #0x200]
000000000049bc88	add	x1, sp, #0x30
000000000049bc8c	mov	x0, x20
000000000049bc90	b	0x49bcd8
000000000049bc94	ldr	x8, [x19]
000000000049bc98	ldr	x9, [x8, #0x1f8]
000000000049bc9c	add	x8, sp, #0x10
000000000049bca0	mov	x0, x19
000000000049bca4	blr	x9
000000000049bca8	ldr	d0, [sp, #0x20]
000000000049bcac	movi	d1, #0000000000000000
000000000049bcb0	fadd	d0, d0, d1
000000000049bcb4	ldp	q2, q1, [sp]
000000000049bcb8	ext.16b	v2, v2, v2, #0x8
000000000049bcbc	fadd.2d	v1, v2, v1
000000000049bcc0	str	q1, [sp, #0x30]
000000000049bcc4	str	d0, [sp, #0x40]
000000000049bcc8	ldr	x8, [x19]
000000000049bccc	ldr	x8, [x8, #0x200]
000000000049bcd0	add	x1, sp, #0x30
000000000049bcd4	mov	x0, x19
000000000049bcd8	blr	x8
000000000049bcdc	ldp	x29, x30, [sp, #0xb0]
000000000049bce0	ldp	x20, x19, [sp, #0xa0]
000000000049bce4	ldp	x22, x21, [sp, #0x90]
000000000049bce8	add	sp, sp, #0xc0
000000000049bcec	ret
000000000049bcf0	b	0x49bcf4
000000000049bcf4	mov	x19, x0
000000000049bcf8	mov	x0, x21
000000000049bcfc	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000049bd00	mov	x0, x19
000000000049bd04	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `TextStyleHelperBase::SetTextJustByCommandID(CdSelection const&, unsigned int) const`

- **符号原名**：`__ZNK19TextStyleHelperBase22SetTextJustByCommandIDERK11CdSelectionj`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：108 行

```asm
000000000049bd08	sub	sp, sp, #0x50
000000000049bd0c	stp	x22, x21, [sp, #0x20]
000000000049bd10	stp	x20, x19, [sp, #0x30]
000000000049bd14	stp	x29, x30, [sp, #0x40]
000000000049bd18	add	x29, sp, #0x40
000000000049bd1c	mov	x19, x2
000000000049bd20	mov	x20, x1
000000000049bd24	ldr	x8, [x1, #0x10]
000000000049bd28	ldr	x0, [x8, #0x8]
000000000049bd2c	ldr	x8, [x0]
000000000049bd30	ldr	x8, [x8, #0xd8]
000000000049bd34	blr	x8
000000000049bd38	cbz	w0, 0x49be84
000000000049bd3c	sxth	w8, w19
000000000049bd40	sxtw	x8, w8
000000000049bd44	sub	x8, x8, #0x103
000000000049bd48	cmp	w8, #0x5
000000000049bd4c	b.hi	0x49bd5c
000000000049bd50	adrp	x9, 257 ; 0x59c000
000000000049bd54	add	x9, x9, #0x608
000000000049bd58	ldrh	w19, [x9, x8, lsl #1]
000000000049bd5c	mov	x0, x20
000000000049bd60	bl	__ZNK11CdSelection19GetTitleBeingEditedEv
000000000049bd64	cbz	x0, 0x49bddc
000000000049bd68	mov	x21, x0
000000000049bd6c	ldr	x0, [x0, #0x70]
000000000049bd70	bl	__ZNK4Page19GetActiveTextEditorEv
000000000049bd74	cbz	x0, 0x49bddc
000000000049bd78	ldr	x0, [x21, #0x70]
000000000049bd7c	bl	__ZNK4Page19GetActiveTextEditorEv
000000000049bd80	mov	x20, x0
000000000049bd84	ldr	x8, [x0]
000000000049bd88	ldr	x8, [x8, #0x138]
000000000049bd8c	blr	x8
000000000049bd90	sxth	w1, w19
000000000049bd94	cmp	w1, w0, sxth
000000000049bd98	b.ne	0x49bdb0
000000000049bd9c	ldr	x8, [x21, #0x190]
000000000049bda0	cbz	x8, 0x49be84
000000000049bda4	ldr	w8, [x8, #0xf0]
000000000049bda8	cmp	w8, #0xf
000000000049bdac	b.ne	0x49be84
000000000049bdb0	ldr	x8, [x20]
000000000049bdb4	ldr	x8, [x8, #0x130]
000000000049bdb8	mov	x0, x20
000000000049bdbc	blr	x8
000000000049bdc0	ldr	x8, [x21, #0x70]
000000000049bdc4	ldr	x0, [x8, #0x8]
000000000049bdc8	ldp	x29, x30, [sp, #0x40]
000000000049bdcc	ldp	x20, x19, [sp, #0x30]
000000000049bdd0	ldp	x22, x21, [sp, #0x20]
000000000049bdd4	add	sp, sp, #0x50
000000000049bdd8	b	__Z12InvalEditRecP12DocumentBase
000000000049bddc	mov	x0, x20
000000000049bde0	bl	__ZNK11CdSelection19RefreshCachedTitlesEv
000000000049bde4	ldr	x1, [x20, #0x70]
000000000049bde8	add	x0, sp, #0x8
000000000049bdec	bl	__ZNSt3__13setIP6CDText16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEEC2B8ue170006ERKS7_
000000000049bdf0	mov	x0, x20
000000000049bdf4	bl	__ZNK11CdSelection23RefreshCachedAtomLabelsEv
000000000049bdf8	ldr	x1, [x20, #0xb0]
000000000049bdfc	add	x0, sp, #0x8
000000000049be00	bl	__ZN5CDSetI6CDText16CDInstanceIDLessIS0_EE5UnionERKS3_
000000000049be04	ldr	x8, [sp, #0x18]
000000000049be08	cbz	x8, 0x49be78
000000000049be0c	ldr	x21, [sp, #0x8]
000000000049be10	add	x8, sp, #0x8
000000000049be14	add	x20, x8, #0x8
000000000049be18	cmp	x21, x20
000000000049be1c	b.eq	0x49be6c
000000000049be20	sxth	w19, w19
000000000049be24	ldr	x1, [x21, #0x20]
000000000049be28	mov	x2, x19
000000000049be2c	bl	__ZNK19TextStyleHelperBase11SetTextJustER6CDTexts
000000000049be30	ldr	x9, [x21, #0x8]
000000000049be34	cbz	x9, 0x49be48
000000000049be38	mov	x8, x9
000000000049be3c	ldr	x9, [x9]
000000000049be40	cbnz	x9, 0x49be38
000000000049be44	b	0x49be5c
000000000049be48	ldr	x8, [x21, #0x10]
000000000049be4c	ldr	x9, [x8]
000000000049be50	cmp	x9, x21
000000000049be54	mov	x21, x8
000000000049be58	b.ne	0x49be48
000000000049be5c	mov	x21, x8
000000000049be60	cmp	x8, x20
000000000049be64	b.ne	0x49be24
000000000049be68	ldr	x21, [sp, #0x8]
000000000049be6c	ldr	x8, [x21, #0x20]
000000000049be70	ldr	x0, [x8, #0x70]
000000000049be74	bl	__ZN4Page13ModifiedLassoEv
000000000049be78	ldr	x1, [sp, #0x10]
000000000049be7c	add	x0, sp, #0x8
000000000049be80	bl	__ZNSt3__16__treeIP6CDText16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000049be84	ldp	x29, x30, [sp, #0x40]
000000000049be88	ldp	x20, x19, [sp, #0x30]
000000000049be8c	ldp	x22, x21, [sp, #0x20]
000000000049be90	add	sp, sp, #0x50
000000000049be94	ret
000000000049be98	b	0x49bea0
000000000049be9c	b	0x49bea0
000000000049bea0	mov	x19, x0
000000000049bea4	ldr	x1, [sp, #0x10]
000000000049bea8	add	x0, sp, #0x8
000000000049beac	bl	__ZNSt3__16__treeIP6CDText16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000049beb0	mov	x0, x19
000000000049beb4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

