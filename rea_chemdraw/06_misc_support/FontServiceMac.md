# 类反汇编规范：`FontServiceMac`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：14

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `FontServiceMac::FontServiceMac()` | 37 | Complex |
| `FontServiceMac::UpdateFonts()` | 317 | Complex |
| `FontServiceMac::FontServiceMac()` | 1 | Trivial/Inline |
| `FontServiceMac::GetCharSet(short) const` | 24 | Medium |
| `FontServiceMac::IDToDisplayName(short) const` | 102 | Complex |
| `FontServiceMac::IDToName(short) const` | 29 | Medium |
| `FontServiceMac::NameToID(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, short) const` | 237 | Complex |
| `FontServiceMac::GetAppFontFamily() const` | 60 | Complex |
| `FontServiceMac::GetUIFontFamily() const` | 3 | Trivial/Inline |
| `FontServiceMac::MakeMeasurer(Font const&) const` | 18 | Medium |
| `FontServiceMac::GetFontFamilies() const` | 121 | Complex |
| `FontServiceMac::LoadSystemFont()` | 65 | Complex |
| `FontServiceMac::~FontServiceMac()` | 20 | Medium |
| `FontServiceMac::~FontServiceMac()` | 20 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `FontServiceMac::UpdateFonts()`

- **符号原名**：`__ZN14FontServiceMac11UpdateFontsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：317 行

```asm
00000000002ceab0	stp	x28, x27, [sp, #-0x60]!
00000000002ceab4	stp	x26, x25, [sp, #0x10]
00000000002ceab8	stp	x24, x23, [sp, #0x20]
00000000002ceabc	stp	x22, x21, [sp, #0x30]
00000000002ceac0	stp	x20, x19, [sp, #0x40]
00000000002ceac4	stp	x29, x30, [sp, #0x50]
00000000002ceac8	add	x29, sp, #0x50
00000000002ceacc	sub	sp, sp, #0x210
00000000002cead0	mov	x20, x0
00000000002cead4	adrp	x8, 940 ; 0x67a000
00000000002cead8	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
00000000002ceadc	ldr	x8, [x8]
00000000002ceae0	stur	x8, [x29, #-0x68]
00000000002ceae4	add	x0, x0, #0x20
00000000002ceae8	mov	x19, x20
00000000002ceaec	ldr	x1, [x19, #0x28]!
00000000002ceaf0	str	x0, [sp, #0x30]
00000000002ceaf4	bl	__ZNSt3__16__treeINS_12__value_typeIsNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEEENS_19__map_value_compareIsS8_NS_4lessIsEELb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
00000000002ceaf8	str	x19, [x20, #0x20]
00000000002ceafc	str	xzr, [x20, #0x30]
00000000002ceb00	str	xzr, [x19]
00000000002ceb04	mov	x0, x20
00000000002ceb08	bl	__ZN14FontServiceMac14LoadSystemFontEv
00000000002ceb0c	adrp	x8, 1018 ; 0x6c8000
00000000002ceb10	ldr	x0, [x8, #0x848] ; Objc class ref: bad class ref
00000000002ceb14	bl	_objc_msgSend$sharedFontManager
00000000002ceb18	mov	x29, x29
00000000002ceb1c	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000002ceb20	mov	x19, x0
00000000002ceb24	bl	_objc_msgSend$availableFontFamilies
00000000002ceb28	mov	x29, x29
00000000002ceb2c	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000002ceb30	mov	x22, x0
00000000002ceb34	add	x21, sp, #0xb0
00000000002ceb38	mov	x0, x19
00000000002ceb3c	bl	0x575fd4 ; symbol stub for: _objc_release
00000000002ceb40	movi.2d	v0, #0000000000000000
00000000002ceb44	stp	q0, q0, [x21, #0x20]
00000000002ceb48	str	q0, [x21, #0x10]
00000000002ceb4c	str	q0, [sp, #0xb0]
00000000002ceb50	mov	x0, x22
00000000002ceb54	bl	0x575fe0 ; symbol stub for: _objc_retain
00000000002ceb58	add	x2, sp, #0xb0
00000000002ceb5c	sub	x3, x29, #0xe8
00000000002ceb60	str	x0, [sp]
00000000002ceb64	mov	w4, #0x10
00000000002ceb68	bl	"_objc_msgSend$countByEnumeratingWithState:objects:count:"
00000000002ceb6c	mov	x21, x0
00000000002ceb70	cbz	x0, 0x2cee7c
00000000002ceb74	ldr	x8, [sp, #0xc0]
00000000002ceb78	add	x9, sp, #0x50
00000000002ceb7c	add	x9, x9, #0x8
00000000002ceb80	str	x9, [sp, #0x28]
00000000002ceb84	ldr	x8, [x8]
00000000002ceb88	str	x8, [sp, #0x8]
00000000002ceb8c	mov	w8, #0x19
00000000002ceb90	str	w8, [sp, #0x24]
00000000002ceb94	mov	x23, #0x0
00000000002ceb98	str	x21, [sp, #0x10]
00000000002ceb9c	ldr	x8, [sp, #0xc0]
00000000002ceba0	ldr	x8, [x8]
00000000002ceba4	ldr	x9, [sp, #0x8]
00000000002ceba8	cmp	x8, x9
00000000002cebac	b.eq	0x2cebb8
00000000002cebb0	ldr	x0, [sp]
00000000002cebb4	bl	0x575f5c ; symbol stub for: _objc_enumerationMutation
00000000002cebb8	ldr	x8, [sp, #0xb8]
00000000002cebbc	ldr	x22, [x8, x23, lsl #3]
00000000002cebc0	adrp	x8, 1018 ; 0x6c8000
00000000002cebc4	ldr	x0, [x8, #0x848] ; Objc class ref: bad class ref
00000000002cebc8	bl	_objc_msgSend$sharedFontManager
00000000002cebcc	mov	x29, x29
00000000002cebd0	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000002cebd4	mov	x19, x0
00000000002cebd8	mov	x2, x22
00000000002cebdc	bl	"_objc_msgSend$availableMembersOfFontFamily:"
00000000002cebe0	mov	x29, x29
00000000002cebe4	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000002cebe8	mov	x22, x0
00000000002cebec	mov	x0, x19
00000000002cebf0	bl	0x575fd4 ; symbol stub for: _objc_release
00000000002cebf4	movi.2d	v0, #0000000000000000
00000000002cebf8	stp	q0, q0, [sp, #0x90]
00000000002cebfc	stp	q0, q0, [sp, #0x70]
00000000002cec00	mov	x0, x22
00000000002cec04	bl	0x575fe0 ; symbol stub for: _objc_retain
00000000002cec08	mov	x22, x0
00000000002cec0c	add	x2, sp, #0x70
00000000002cec10	add	x3, sp, #0xf8
00000000002cec14	mov	w4, #0x10
00000000002cec18	bl	"_objc_msgSend$countByEnumeratingWithState:objects:count:"
00000000002cec1c	mov	x28, x0
00000000002cec20	str	x23, [sp, #0x18]
00000000002cec24	cbz	x0, 0x2cee40
00000000002cec28	ldr	x8, [sp, #0x80]
00000000002cec2c	ldr	x24, [x8]
00000000002cec30	mov	x25, #0x0
00000000002cec34	ldr	x8, [sp, #0x80]
00000000002cec38	ldr	x8, [x8]
00000000002cec3c	cmp	x8, x24
00000000002cec40	b.eq	0x2cec4c
00000000002cec44	mov	x0, x22
00000000002cec48	bl	0x575f5c ; symbol stub for: _objc_enumerationMutation
00000000002cec4c	ldr	x8, [sp, #0x78]
00000000002cec50	ldr	x0, [x8, x25, lsl #3]
00000000002cec54	mov	x2, #0x0
00000000002cec58	bl	"_objc_msgSend$objectAtIndex:"
00000000002cec5c	mov	x29, x29
00000000002cec60	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000002cec64	mov	x19, x0
00000000002cec68	adrp	x8, 1018 ; 0x6c8000
00000000002cec6c	ldr	x0, [x8, #0x820] ; Objc class ref: bad class ref
00000000002cec70	fmov	d0, #12.00000000
00000000002cec74	mov	x2, x19
00000000002cec78	bl	"_objc_msgSend$fontWithName:size:"
00000000002cec7c	mov	x29, x29
00000000002cec80	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000002cec84	mov	x23, x0
00000000002cec88	cbz	x0, 0x2cedb0
00000000002cec8c	mov	x0, x23
00000000002cec90	bl	_objc_msgSend$fontFamilyTypeName
00000000002cec94	mov	x29, x29
00000000002cec98	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000002cec9c	mov	x27, x0
00000000002ceca0	adrp	x2, 997 ; 0x6b3000
00000000002ceca4	add	x2, x2, #0x778 ; Objc cfstring ref: @"bad cfstring ref"
00000000002ceca8	bl	"_objc_msgSend$isEqualToString:"
00000000002cecac	tbz	w0, #0x0, 0x2cecc8
00000000002cecb0	mov	w21, #0x15
00000000002cecb4	cbz	x27, 0x2cece4
00000000002cecb8	add	x8, sp, #0x50
00000000002cecbc	mov	x0, x27
00000000002cecc0	bl	_objc_msgSend$stdUTF8String
00000000002cecc4	b	0x2cecec
00000000002cecc8	mov	x0, x27
00000000002ceccc	adrp	x2, 997 ; 0x6b3000
00000000002cecd0	add	x2, x2, #0x798 ; Objc cfstring ref: @"bad cfstring ref"
00000000002cecd4	bl	"_objc_msgSend$isEqualToString:"
00000000002cecd8	tbz	w0, #0x0, 0x2ced34
00000000002cecdc	mov	w21, #0x14
00000000002cece0	cbnz	x27, 0x2cecb8
00000000002cece4	stp	xzr, xzr, [sp, #0x50]
00000000002cece8	str	xzr, [sp, #0x60]
00000000002cecec	ldr	x8, [x20]
00000000002cecf0	ldr	x8, [x8, #0x20]
00000000002cecf4	add	x1, sp, #0x50
00000000002cecf8	mov	x0, x20
00000000002cecfc	mov	w2, #0x0
00000000002ced00	blr	x8
00000000002ced04	mov	x26, x0
00000000002ced08	ldrsb	w8, [sp, #0x67]
00000000002ced0c	tbz	w8, #0x1f, 0x2ced18
00000000002ced10	ldr	x0, [sp, #0x50]
00000000002ced14	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002ced18	cmn	w26, #0x1
00000000002ced1c	b.ne	0x2ceda8
00000000002ced20	cbz	x27, 0x2ced54
00000000002ced24	add	x8, sp, #0x38
00000000002ced28	mov	x0, x27
00000000002ced2c	bl	_objc_msgSend$stdUTF8String
00000000002ced30	b	0x2ced5c
00000000002ced34	mov	x0, x27
00000000002ced38	adrp	x2, 997 ; 0x6b3000
00000000002ced3c	add	x2, x2, #0x7b8 ; Objc cfstring ref: @"bad cfstring ref"
00000000002ced40	bl	"_objc_msgSend$isEqualToString:"
00000000002ced44	tbz	w0, #0x0, 0x2cedd0
00000000002ced48	mov	w21, #0x16
00000000002ced4c	cbnz	x27, 0x2cecb8
00000000002ced50	b	0x2cece4
00000000002ced54	stp	xzr, xzr, [sp, #0x38]
00000000002ced58	str	xzr, [sp, #0x48]
00000000002ced5c	strh	w21, [sp, #0x50]
00000000002ced60	ldur	q0, [sp, #0x38]
00000000002ced64	ldp	x9, x0, [sp, #0x28]
00000000002ced68	str	q0, [x9]
00000000002ced6c	ldr	x8, [sp, #0x48]
00000000002ced70	str	x8, [x9, #0x10]
00000000002ced74	stp	xzr, xzr, [sp, #0x38]
00000000002ced78	str	xzr, [sp, #0x48]
00000000002ced7c	add	x1, sp, #0x50
00000000002ced80	add	x2, sp, #0x50
00000000002ced84	bl	__ZNSt3__16__treeINS_12__value_typeIsNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEEENS_19__map_value_compareIsS8_NS_4lessIsEELb1EEENS5_IS8_EEE25__emplace_unique_key_argsIsJNS_4pairIsS7_EEEEENSG_INS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
00000000002ced88	ldrsb	w8, [sp, #0x6f]
00000000002ced8c	tbz	w8, #0x1f, 0x2ced98
00000000002ced90	ldr	x0, [sp, #0x58]
00000000002ced94	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002ced98	ldrsb	w8, [sp, #0x4f]
00000000002ced9c	tbz	w8, #0x1f, 0x2ceda8
00000000002ceda0	ldr	x0, [sp, #0x38]
00000000002ceda4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002ceda8	mov	x0, x27
00000000002cedac	bl	0x575fd4 ; symbol stub for: _objc_release
00000000002cedb0	mov	x0, x23
00000000002cedb4	bl	0x575fd4 ; symbol stub for: _objc_release
00000000002cedb8	mov	x0, x19
00000000002cedbc	bl	0x575fd4 ; symbol stub for: _objc_release
00000000002cedc0	add	x25, x25, #0x1
00000000002cedc4	cmp	x28, x25
00000000002cedc8	b.ne	0x2cec34
00000000002cedcc	b	0x2cee24
00000000002cedd0	mov	x0, x27
00000000002cedd4	adrp	x2, 995 ; 0x6b1000
00000000002cedd8	add	x2, x2, #0xb8 ; Objc cfstring ref: @"bad cfstring ref"
00000000002ceddc	bl	"_objc_msgSend$isEqualToString:"
00000000002cede0	tbz	w0, #0x0, 0x2cedf0
00000000002cede4	mov	w21, #0x17
00000000002cede8	cbnz	x27, 0x2cecb8
00000000002cedec	b	0x2cece4
00000000002cedf0	mov	x0, x27
00000000002cedf4	adrp	x2, 997 ; 0x6b3000
00000000002cedf8	add	x2, x2, #0x7d8 ; Objc cfstring ref: @"bad cfstring ref"
00000000002cedfc	bl	"_objc_msgSend$isEqualToString:"
00000000002cee00	cmp	w0, #0x0
00000000002cee04	ldr	w9, [sp, #0x24]
00000000002cee08	mov	w8, #0x3
00000000002cee0c	csel	w21, w8, w9, ne
00000000002cee10	eor	w8, w0, #0x1
00000000002cee14	add	w9, w9, w8
00000000002cee18	str	w9, [sp, #0x24]
00000000002cee1c	cbnz	x27, 0x2cecb8
00000000002cee20	b	0x2cece4
00000000002cee24	add	x2, sp, #0x70
00000000002cee28	add	x3, sp, #0xf8
00000000002cee2c	mov	x0, x22
00000000002cee30	mov	w4, #0x10
00000000002cee34	bl	"_objc_msgSend$countByEnumeratingWithState:objects:count:"
00000000002cee38	mov	x28, x0
00000000002cee3c	cbnz	x0, 0x2cec30
00000000002cee40	mov	x0, x22
00000000002cee44	bl	0x575fd4 ; symbol stub for: _objc_release
00000000002cee48	mov	x0, x22
00000000002cee4c	bl	0x575fd4 ; symbol stub for: _objc_release
00000000002cee50	ldp	x21, x23, [sp, #0x10]
00000000002cee54	add	x23, x23, #0x1
00000000002cee58	cmp	x23, x21
00000000002cee5c	b.ne	0x2ceb9c
00000000002cee60	add	x2, sp, #0xb0
00000000002cee64	sub	x3, x29, #0xe8
00000000002cee68	ldr	x0, [sp]
00000000002cee6c	mov	w4, #0x10
00000000002cee70	bl	"_objc_msgSend$countByEnumeratingWithState:objects:count:"
00000000002cee74	mov	x21, x0
00000000002cee78	cbnz	x0, 0x2ceb94
00000000002cee7c	ldr	x19, [sp]
00000000002cee80	mov	x0, x19
00000000002cee84	bl	0x575fd4 ; symbol stub for: _objc_release
00000000002cee88	mov	x0, x19
00000000002cee8c	bl	0x575fd4 ; symbol stub for: _objc_release
00000000002cee90	ldur	x8, [x29, #-0x68]
00000000002cee94	adrp	x9, 940 ; 0x67a000
; ... (truncated 67 instructions)
```

### `FontServiceMac::NameToID(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, short) const`

- **符号原名**：`__ZNK14FontServiceMac8NameToIDERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEs`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：237 行

```asm
00000000002cf214	sub	sp, sp, #0x90
00000000002cf218	stp	x26, x25, [sp, #0x40]
00000000002cf21c	stp	x24, x23, [sp, #0x50]
00000000002cf220	stp	x22, x21, [sp, #0x60]
00000000002cf224	stp	x20, x19, [sp, #0x70]
00000000002cf228	stp	x29, x30, [sp, #0x80]
00000000002cf22c	add	x29, sp, #0x80
00000000002cf230	mov	x19, x1
00000000002cf234	mov	x20, x0
00000000002cf238	ldr	x25, [x0, #0x20]
00000000002cf23c	add	x24, x0, #0x28
00000000002cf240	cmp	x25, x24
00000000002cf244	b.eq	0x2cf370
00000000002cf248	add	x8, sp, #0x20
00000000002cf24c	add	x21, x8, #0x8
00000000002cf250	ldrh	w8, [x25, #0x20]
00000000002cf254	strh	w8, [sp, #0x20]
00000000002cf258	ldrsb	w8, [x25, #0x3f]
00000000002cf25c	tbnz	w8, #0x1f, 0x2cf278
00000000002cf260	add	x8, x25, #0x28
00000000002cf264	ldr	q0, [x8]
00000000002cf268	str	q0, [x21]
00000000002cf26c	ldr	x8, [x8, #0x10]
00000000002cf270	str	x8, [x21, #0x10]
00000000002cf274	b	0x2cf284
00000000002cf278	ldp	x1, x2, [x25, #0x28]
00000000002cf27c	mov	x0, x21
00000000002cf280	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000002cf284	ldrb	w26, [sp, #0x3f]
00000000002cf288	sxtb	w8, w26
00000000002cf28c	ldr	x9, [sp, #0x30]
00000000002cf290	cmp	w8, #0x0
00000000002cf294	csel	x2, x9, x26, lt
00000000002cf298	ldrb	w9, [x19, #0x17]
00000000002cf29c	sxtb	w8, w9
00000000002cf2a0	ldr	x10, [x19, #0x8]
00000000002cf2a4	cmp	w8, #0x0
00000000002cf2a8	csel	x9, x10, x9, lt
00000000002cf2ac	cmp	x2, x9
00000000002cf2b0	b.ne	0x2cf2f4
00000000002cf2b4	ldr	x9, [x19]
00000000002cf2b8	cmp	w8, #0x0
00000000002cf2bc	csel	x1, x9, x19, lt
00000000002cf2c0	tbnz	w26, #0x7, 0x2cf344
00000000002cf2c4	cbz	x2, 0x2cf360
00000000002cf2c8	mov	x8, x21
00000000002cf2cc	mov	x9, x26
00000000002cf2d0	ldrb	w10, [x8]
00000000002cf2d4	ldrb	w11, [x1]
00000000002cf2d8	cmp	w10, w11
00000000002cf2dc	b.ne	0x2cf2f4
00000000002cf2e0	add	x8, x8, #0x1
00000000002cf2e4	add	x1, x1, #0x1
00000000002cf2e8	subs	x9, x9, #0x1
00000000002cf2ec	b.ne	0x2cf2d0
00000000002cf2f0	b	0x2cf360
00000000002cf2f4	mov	w22, #0x0
00000000002cf2f8	tbz	w26, #0x7, 0x2cf304
00000000002cf2fc	ldr	x0, [sp, #0x28]
00000000002cf300	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002cf304	tbnz	w22, #0x0, 0x2cf550
00000000002cf308	ldr	x9, [x25, #0x8]
00000000002cf30c	cbz	x9, 0x2cf320
00000000002cf310	mov	x8, x9
00000000002cf314	ldr	x9, [x9]
00000000002cf318	cbnz	x9, 0x2cf310
00000000002cf31c	b	0x2cf334
00000000002cf320	ldr	x8, [x25, #0x10]
00000000002cf324	ldr	x9, [x8]
00000000002cf328	cmp	x9, x25
00000000002cf32c	mov	x25, x8
00000000002cf330	b.ne	0x2cf320
00000000002cf334	mov	x25, x8
00000000002cf338	cmp	x8, x24
00000000002cf33c	b.ne	0x2cf250
00000000002cf340	b	0x2cf370
00000000002cf344	ldr	x22, [sp, #0x28]
00000000002cf348	mov	x0, x22
00000000002cf34c	bl	0x575e84 ; symbol stub for: _memcmp
00000000002cf350	cbz	w0, 0x2cf360
00000000002cf354	mov	x0, x22
00000000002cf358	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002cf35c	b	0x2cf308
00000000002cf360	mov	w22, #0x1
00000000002cf364	ldrh	w23, [sp, #0x20]
00000000002cf368	tbz	w26, #0x7, 0x2cf304
00000000002cf36c	b	0x2cf2fc
00000000002cf370	adrp	x8, 1017 ; 0x6c8000
00000000002cf374	ldr	x22, [x8, #0x820] ; Objc class ref: bad class ref
00000000002cf378	adrp	x8, 1017 ; 0x6c8000
00000000002cf37c	ldr	x0, [x8, #0x778] ; Objc class ref: bad class ref
00000000002cf380	mov	x2, x19
00000000002cf384	bl	"_objc_msgSend$stringWithStdUTF8String:"
00000000002cf388	mov	x29, x29
00000000002cf38c	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000002cf390	mov	x21, x0
00000000002cf394	fmov	d0, #12.00000000
00000000002cf398	mov	x0, x22
00000000002cf39c	mov	x2, x21
00000000002cf3a0	bl	"_objc_msgSend$fontWithName:size:"
00000000002cf3a4	mov	x29, x29
00000000002cf3a8	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000002cf3ac	mov	x19, x0
00000000002cf3b0	mov	x0, x21
00000000002cf3b4	bl	0x575fd4 ; symbol stub for: _objc_release
00000000002cf3b8	cbz	x19, 0x2cf544
00000000002cf3bc	mov	x0, x19
00000000002cf3c0	bl	_objc_msgSend$fontFamilyTypeName
00000000002cf3c4	mov	x29, x29
00000000002cf3c8	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000002cf3cc	mov	x21, x0
00000000002cf3d0	cbz	x0, 0x2cf3e4
00000000002cf3d4	add	x8, sp, #0x8
00000000002cf3d8	mov	x0, x21
00000000002cf3dc	bl	_objc_msgSend$stdUTF8String
00000000002cf3e0	b	0x2cf3ec
00000000002cf3e4	stp	xzr, xzr, [sp, #0x8]
00000000002cf3e8	str	xzr, [sp, #0x18]
00000000002cf3ec	mov	x0, x21
00000000002cf3f0	bl	0x575fd4 ; symbol stub for: _objc_release
00000000002cf3f4	ldr	x25, [x20, #0x20]
00000000002cf3f8	cmp	x25, x24
00000000002cf3fc	b.eq	0x2cf52c
00000000002cf400	add	x8, sp, #0x20
00000000002cf404	add	x20, x8, #0x8
00000000002cf408	add	x22, sp, #0x8
00000000002cf40c	ldrh	w8, [x25, #0x20]
00000000002cf410	strh	w8, [sp, #0x20]
00000000002cf414	ldrsb	w8, [x25, #0x3f]
00000000002cf418	tbnz	w8, #0x1f, 0x2cf434
00000000002cf41c	add	x8, x25, #0x28
00000000002cf420	ldr	q0, [x8]
00000000002cf424	str	q0, [x20]
00000000002cf428	ldr	x8, [x8, #0x10]
00000000002cf42c	str	x8, [x20, #0x10]
00000000002cf430	b	0x2cf440
00000000002cf434	ldp	x1, x2, [x25, #0x28]
00000000002cf438	mov	x0, x20
00000000002cf43c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000002cf440	ldrb	w26, [sp, #0x3f]
00000000002cf444	sxtb	w8, w26
00000000002cf448	ldr	x9, [sp, #0x30]
00000000002cf44c	cmp	w8, #0x0
00000000002cf450	csel	x2, x9, x26, lt
00000000002cf454	ldrb	w9, [sp, #0x1f]
00000000002cf458	sxtb	w8, w9
00000000002cf45c	ldr	x10, [sp, #0x10]
00000000002cf460	cmp	w8, #0x0
00000000002cf464	csel	x9, x10, x9, lt
00000000002cf468	cmp	x2, x9
00000000002cf46c	b.ne	0x2cf4b0
00000000002cf470	ldr	x9, [sp, #0x8]
00000000002cf474	cmp	w8, #0x0
00000000002cf478	csel	x1, x9, x22, lt
00000000002cf47c	tbnz	w26, #0x7, 0x2cf500
00000000002cf480	cbz	x2, 0x2cf51c
00000000002cf484	mov	x8, x20
00000000002cf488	mov	x9, x26
00000000002cf48c	ldrb	w10, [x8]
00000000002cf490	ldrb	w11, [x1]
00000000002cf494	cmp	w10, w11
00000000002cf498	b.ne	0x2cf4b0
00000000002cf49c	add	x8, x8, #0x1
00000000002cf4a0	add	x1, x1, #0x1
00000000002cf4a4	subs	x9, x9, #0x1
00000000002cf4a8	b.ne	0x2cf48c
00000000002cf4ac	b	0x2cf51c
00000000002cf4b0	mov	w21, #0x0
00000000002cf4b4	tbz	w26, #0x7, 0x2cf4c0
00000000002cf4b8	ldr	x0, [sp, #0x28]
00000000002cf4bc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002cf4c0	tbnz	w21, #0x0, 0x2cf534
00000000002cf4c4	ldr	x9, [x25, #0x8]
00000000002cf4c8	cbz	x9, 0x2cf4dc
00000000002cf4cc	mov	x8, x9
00000000002cf4d0	ldr	x9, [x9]
00000000002cf4d4	cbnz	x9, 0x2cf4cc
00000000002cf4d8	b	0x2cf4f0
00000000002cf4dc	ldr	x8, [x25, #0x10]
00000000002cf4e0	ldr	x9, [x8]
00000000002cf4e4	cmp	x9, x25
00000000002cf4e8	mov	x25, x8
00000000002cf4ec	b.ne	0x2cf4dc
00000000002cf4f0	mov	x25, x8
00000000002cf4f4	cmp	x8, x24
00000000002cf4f8	b.ne	0x2cf40c
00000000002cf4fc	b	0x2cf52c
00000000002cf500	ldr	x21, [sp, #0x28]
00000000002cf504	mov	x0, x21
00000000002cf508	bl	0x575e84 ; symbol stub for: _memcmp
00000000002cf50c	cbz	w0, 0x2cf51c
00000000002cf510	mov	x0, x21
00000000002cf514	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002cf518	b	0x2cf4c4
00000000002cf51c	mov	w21, #0x1
00000000002cf520	ldrh	w23, [sp, #0x20]
00000000002cf524	tbz	w26, #0x7, 0x2cf4c0
00000000002cf528	b	0x2cf4b8
00000000002cf52c	mov	w20, #0x1
00000000002cf530	b	0x2cf538
00000000002cf534	mov	w20, #0x0
00000000002cf538	ldrsb	w8, [sp, #0x1f]
00000000002cf53c	tbnz	w8, #0x1f, 0x2cf570
00000000002cf540	tbz	w20, #0x0, 0x2cf548
00000000002cf544	mov	w23, #0xffff
00000000002cf548	mov	x0, x19
00000000002cf54c	bl	0x575fd4 ; symbol stub for: _objc_release
00000000002cf550	sxth	w0, w23
00000000002cf554	ldp	x29, x30, [sp, #0x80]
00000000002cf558	ldp	x20, x19, [sp, #0x70]
00000000002cf55c	ldp	x22, x21, [sp, #0x60]
00000000002cf560	ldp	x24, x23, [sp, #0x50]
00000000002cf564	ldp	x26, x25, [sp, #0x40]
00000000002cf568	add	sp, sp, #0x90
00000000002cf56c	ret
00000000002cf570	ldr	x0, [sp, #0x8]
00000000002cf574	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002cf578	tbnz	w20, #0x0, 0x2cf544
00000000002cf57c	b	0x2cf548
00000000002cf580	mov	x20, x0
00000000002cf584	mov	x0, x21
00000000002cf588	bl	0x575fd4 ; symbol stub for: _objc_release
00000000002cf58c	b	0x2cf5b8
00000000002cf590	mov	x20, x0
00000000002cf594	b	0x2cf5b8
00000000002cf598	mov	x20, x0
00000000002cf59c	mov	x19, x21
00000000002cf5a0	b	0x2cf5b8
00000000002cf5a4	mov	x20, x0
00000000002cf5a8	ldrsb	w8, [sp, #0x1f]
00000000002cf5ac	tbz	w8, #0x1f, 0x2cf5b8
00000000002cf5b0	ldr	x0, [sp, #0x8]
00000000002cf5b4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002cf5b8	mov	x0, x19
00000000002cf5bc	bl	0x575fd4 ; symbol stub for: _objc_release
00000000002cf5c0	mov	x0, x20
00000000002cf5c4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `FontServiceMac::GetFontFamilies() const`

- **符号原名**：`__ZNK14FontServiceMac15GetFontFamiliesEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：121 行

```asm
00000000002cf7bc	sub	sp, sp, #0x70
00000000002cf7c0	stp	x26, x25, [sp, #0x20]
00000000002cf7c4	stp	x24, x23, [sp, #0x30]
00000000002cf7c8	stp	x22, x21, [sp, #0x40]
00000000002cf7cc	stp	x20, x19, [sp, #0x50]
00000000002cf7d0	stp	x29, x30, [sp, #0x60]
00000000002cf7d4	add	x29, sp, #0x60
00000000002cf7d8	stp	xzr, xzr, [x8]
00000000002cf7dc	str	xzr, [x8, #0x10]
00000000002cf7e0	ldr	x24, [x0, #0x20]
00000000002cf7e4	add	x22, x0, #0x28
00000000002cf7e8	cmp	x24, x22
00000000002cf7ec	b.eq	0x2cf940
00000000002cf7f0	mov	x19, x8
00000000002cf7f4	mov	x8, sp
00000000002cf7f8	add	x20, x8, #0x8
00000000002cf7fc	add	x21, x19, #0x10
00000000002cf800	mov	x23, #0x7ffffffffffffffe
00000000002cf804	mov	x25, #0x7fffffffffffffff
00000000002cf808	ldrh	w9, [x24, #0x20]
00000000002cf80c	strh	w9, [sp]
00000000002cf810	ldrsb	w8, [x24, #0x3f]
00000000002cf814	tbnz	w8, #0x1f, 0x2cf834
00000000002cf818	add	x8, x24, #0x28
00000000002cf81c	ldr	q0, [x8]
00000000002cf820	str	q0, [x20]
00000000002cf824	ldr	x8, [x8, #0x10]
00000000002cf828	str	x8, [x20, #0x10]
00000000002cf82c	cbnz	w9, 0x2cf848
00000000002cf830	b	0x2cf8f8
00000000002cf834	ldp	x1, x2, [x24, #0x28]
00000000002cf838	mov	x0, x20
00000000002cf83c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000002cf840	ldrh	w9, [sp]
00000000002cf844	cbz	w9, 0x2cf8f8
00000000002cf848	ldrsb	w8, [sp, #0x1f]
00000000002cf84c	ldr	x10, [sp, #0x8]
00000000002cf850	cmp	w8, #0x0
00000000002cf854	csel	x8, x10, x20, lt
00000000002cf858	ldrb	w8, [x8]
00000000002cf85c	cmp	w8, #0x2e
00000000002cf860	b.eq	0x2cf8f8
00000000002cf864	ldp	x10, x8, [x19, #0x8]
00000000002cf868	cmp	x10, x8
00000000002cf86c	b.eq	0x2cf87c
00000000002cf870	strh	w9, [x10], #0x2
00000000002cf874	str	x10, [x19, #0x8]
00000000002cf878	b	0x2cf8f8
00000000002cf87c	ldr	x0, [x19]
00000000002cf880	sub	x8, x10, x0
00000000002cf884	cmn	x8, #0x3
00000000002cf888	b.le	0x2cf95c
00000000002cf88c	asr	x26, x8, #1
00000000002cf890	add	x11, x26, #0x1
00000000002cf894	cmp	x8, x11
00000000002cf898	csinc	x11, x8, x26, hi
00000000002cf89c	cmp	x8, x23
00000000002cf8a0	csel	x1, x11, x25, lo
00000000002cf8a4	cbz	x1, 0x2cf8c0
00000000002cf8a8	mov	x0, x21
00000000002cf8ac	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIsEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
00000000002cf8b0	mov	x8, x0
00000000002cf8b4	ldp	x0, x10, [x19]
00000000002cf8b8	ldrh	w9, [sp]
00000000002cf8bc	b	0x2cf8c4
00000000002cf8c0	mov	x8, #0x0
00000000002cf8c4	add	x11, x8, x26, lsl #1
00000000002cf8c8	mov	x12, x11
00000000002cf8cc	strh	w9, [x12], #0x2
00000000002cf8d0	cmp	x10, x0
00000000002cf8d4	b.eq	0x2cf8e4
00000000002cf8d8	ldrh	w9, [x10, #-0x2]!
00000000002cf8dc	strh	w9, [x11, #-0x2]!
00000000002cf8e0	b	0x2cf8d0
00000000002cf8e4	add	x8, x8, x1, lsl #1
00000000002cf8e8	stp	x11, x12, [x19]
00000000002cf8ec	str	x8, [x19, #0x10]
00000000002cf8f0	cbz	x0, 0x2cf8f8
00000000002cf8f4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002cf8f8	ldrsb	w8, [sp, #0x1f]
00000000002cf8fc	tbz	w8, #0x1f, 0x2cf908
00000000002cf900	ldr	x0, [sp, #0x8]
00000000002cf904	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002cf908	ldr	x9, [x24, #0x8]
00000000002cf90c	cbz	x9, 0x2cf920
00000000002cf910	mov	x8, x9
00000000002cf914	ldr	x9, [x9]
00000000002cf918	cbnz	x9, 0x2cf910
00000000002cf91c	b	0x2cf934
00000000002cf920	ldr	x8, [x24, #0x10]
00000000002cf924	ldr	x9, [x8]
00000000002cf928	cmp	x9, x24
00000000002cf92c	mov	x24, x8
00000000002cf930	b.ne	0x2cf920
00000000002cf934	mov	x24, x8
00000000002cf938	cmp	x8, x22
00000000002cf93c	b.ne	0x2cf808
00000000002cf940	ldp	x29, x30, [sp, #0x60]
00000000002cf944	ldp	x20, x19, [sp, #0x50]
00000000002cf948	ldp	x22, x21, [sp, #0x40]
00000000002cf94c	ldp	x24, x23, [sp, #0x30]
00000000002cf950	ldp	x26, x25, [sp, #0x20]
00000000002cf954	add	sp, sp, #0x70
00000000002cf958	ret
00000000002cf95c	mov	x0, x19
00000000002cf960	bl	__ZNKSt3__16vectorIsNS_9allocatorIsEEE20__throw_length_errorB8ue170006Ev
00000000002cf964	brk	#0x1
00000000002cf968	b	0x2cf96c
00000000002cf96c	mov	x20, x0
00000000002cf970	ldrsb	w8, [sp, #0x1f]
00000000002cf974	tbz	w8, #0x1f, 0x2cf988
00000000002cf978	ldr	x0, [sp, #0x8]
00000000002cf97c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002cf980	b	0x2cf988
00000000002cf984	mov	x20, x0
00000000002cf988	ldr	x0, [x19]
00000000002cf98c	cbz	x0, 0x2cf998
00000000002cf990	str	x0, [x19, #0x8]
00000000002cf994	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002cf998	mov	x0, x20
00000000002cf99c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `FontServiceMac::IDToDisplayName(short) const`

- **符号原名**：`__ZNK14FontServiceMac15IDToDisplayNameEs`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：102 行

```asm
00000000002cf008	sub	sp, sp, #0x60
00000000002cf00c	stp	x26, x25, [sp, #0x10]
00000000002cf010	stp	x24, x23, [sp, #0x20]
00000000002cf014	stp	x22, x21, [sp, #0x30]
00000000002cf018	stp	x20, x19, [sp, #0x40]
00000000002cf01c	stp	x29, x30, [sp, #0x50]
00000000002cf020	add	x29, sp, #0x50
00000000002cf024	mov	x22, x8
00000000002cf028	adrp	x8, 1017 ; 0x6c8000
00000000002cf02c	ldr	x0, [x8, #0x820] ; Objc class ref: bad class ref
00000000002cf030	mov	x2, x1
00000000002cf034	bl	"_objc_msgSend$fontWithFontFamilyType:"
00000000002cf038	mov	x29, x29
00000000002cf03c	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000002cf040	mov	x19, x0
00000000002cf044	bl	0x572e24 ; symbol stub for: _CTFontCopyFontDescriptor
00000000002cf048	mov	x23, x0
00000000002cf04c	adrp	x8, 940 ; 0x67b000
00000000002cf050	ldr	x8, [x8, #0x10] ; literal pool symbol address: _kCTFontFamilyNameAttribute
00000000002cf054	ldr	x1, [x8]
00000000002cf058	mov	x2, #0x0
00000000002cf05c	bl	0x572e60 ; symbol stub for: _CTFontDescriptorCopyLocalizedAttribute
00000000002cf060	mov	x20, x0
00000000002cf064	adrp	x8, 940 ; 0x67b000
00000000002cf068	ldr	x8, [x8, #0x20] ; literal pool symbol address: _kCTFontStyleNameAttribute
00000000002cf06c	ldr	x25, [x8]
00000000002cf070	mov	x0, x23
00000000002cf074	mov	x1, x25
00000000002cf078	bl	0x572e54 ; symbol stub for: _CTFontDescriptorCopyAttribute
00000000002cf07c	mov	x21, x0
00000000002cf080	mov	x24, #0x0
00000000002cf084	adrp	x2, 995 ; 0x6b2000
00000000002cf088	add	x2, x2, #0x198 ; Objc cfstring ref: @"bad cfstring ref"
00000000002cf08c	bl	"_objc_msgSend$isEqualToString:"
00000000002cf090	cbz	w0, 0x2cf0a4
00000000002cf094	mov	x0, x20
00000000002cf098	bl	0x575fe0 ; symbol stub for: _objc_retain
00000000002cf09c	mov	x24, x0
00000000002cf0a0	b	0x2cf0e4
00000000002cf0a4	mov	x0, x23
00000000002cf0a8	mov	x1, x25
00000000002cf0ac	mov	x2, #0x0
00000000002cf0b0	bl	0x572e60 ; symbol stub for: _CTFontDescriptorCopyLocalizedAttribute
00000000002cf0b4	mov	x25, x0
00000000002cf0b8	adrp	x8, 1017 ; 0x6c8000
00000000002cf0bc	ldr	x0, [x8, #0x778] ; Objc class ref: bad class ref
00000000002cf0c0	stp	x20, x25, [sp]
00000000002cf0c4	adrp	x2, 996 ; 0x6b3000
00000000002cf0c8	add	x2, x2, #0x758 ; Objc cfstring ref: @"bad cfstring ref"
00000000002cf0cc	bl	"_objc_msgSend$stringWithFormat:"
00000000002cf0d0	mov	x29, x29
00000000002cf0d4	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000002cf0d8	mov	x24, x0
00000000002cf0dc	mov	x0, x25
00000000002cf0e0	bl	0x575fd4 ; symbol stub for: _objc_release
00000000002cf0e4	mov	x0, x23
00000000002cf0e8	bl	0x5728c0 ; symbol stub for: _CFRelease
00000000002cf0ec	cbz	x24, 0x2cf100
00000000002cf0f0	mov	x8, x22
00000000002cf0f4	mov	x0, x24
00000000002cf0f8	bl	_objc_msgSend$stdUTF8String
00000000002cf0fc	b	0x2cf108
00000000002cf100	stp	xzr, xzr, [x22]
00000000002cf104	str	xzr, [x22, #0x10]
00000000002cf108	mov	x0, x21
00000000002cf10c	bl	0x575fd4 ; symbol stub for: _objc_release
00000000002cf110	mov	x0, x20
00000000002cf114	bl	0x575fd4 ; symbol stub for: _objc_release
00000000002cf118	mov	x0, x19
00000000002cf11c	bl	0x575fd4 ; symbol stub for: _objc_release
00000000002cf120	mov	x0, x24
00000000002cf124	ldp	x29, x30, [sp, #0x50]
00000000002cf128	ldp	x20, x19, [sp, #0x40]
00000000002cf12c	ldp	x22, x21, [sp, #0x30]
00000000002cf130	ldp	x24, x23, [sp, #0x20]
00000000002cf134	ldp	x26, x25, [sp, #0x10]
00000000002cf138	add	sp, sp, #0x60
00000000002cf13c	b	0x575fd4 ; symbol stub for: _objc_release
00000000002cf140	mov	x22, x0
00000000002cf144	mov	x0, x25
00000000002cf148	bl	0x575fd4 ; symbol stub for: _objc_release
00000000002cf14c	b	0x2cf154
00000000002cf150	mov	x22, x0
00000000002cf154	mov	x24, #0x0
00000000002cf158	b	0x2cf178
00000000002cf15c	mov	x22, x0
00000000002cf160	mov	x24, #0x0
00000000002cf164	b	0x2cf180
00000000002cf168	b	0x2cf16c
00000000002cf16c	mov	x22, x0
00000000002cf170	b	0x2cf190
00000000002cf174	mov	x22, x0
00000000002cf178	mov	x0, x21
00000000002cf17c	bl	0x575fd4 ; symbol stub for: _objc_release
00000000002cf180	mov	x0, x20
00000000002cf184	bl	0x575fd4 ; symbol stub for: _objc_release
00000000002cf188	mov	x0, x24
00000000002cf18c	bl	0x575fd4 ; symbol stub for: _objc_release
00000000002cf190	mov	x0, x19
00000000002cf194	bl	0x575fd4 ; symbol stub for: _objc_release
00000000002cf198	mov	x0, x22
00000000002cf19c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `FontServiceMac::LoadSystemFont()`

- **符号原名**：`__ZN14FontServiceMac14LoadSystemFontEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：65 行

```asm
00000000002cf9a0	sub	sp, sp, #0x70
00000000002cf9a4	stp	x22, x21, [sp, #0x40]
00000000002cf9a8	stp	x20, x19, [sp, #0x50]
00000000002cf9ac	stp	x29, x30, [sp, #0x60]
00000000002cf9b0	add	x29, sp, #0x60
00000000002cf9b4	mov	x21, x0
00000000002cf9b8	mov	w0, #0x1
00000000002cf9bc	bl	0x572fa4 ; symbol stub for: _HIThemeGetUIFontType
00000000002cf9c0	movi	d0, #0000000000000000
00000000002cf9c4	mov	x1, #0x0
00000000002cf9c8	bl	0x572e48 ; symbol stub for: _CTFontCreateUIFontForLanguage
00000000002cf9cc	mov	x20, x0
00000000002cf9d0	bl	0x572e18 ; symbol stub for: _CTFontCopyFamilyName
00000000002cf9d4	mov	x19, x0
00000000002cf9d8	mov	x0, x20
00000000002cf9dc	bl	0x5728c0 ; symbol stub for: _CFRelease
00000000002cf9e0	mov	x0, x19
00000000002cf9e4	bl	0x575fec ; symbol stub for: _objc_retainAutorelease
00000000002cf9e8	mov	x20, x0
00000000002cf9ec	bl	_objc_msgSend$UTF8String
00000000002cf9f0	mov	x1, x0
00000000002cf9f4	add	x0, sp, #0x8
00000000002cf9f8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002cf9fc	add	x0, x21, #0x20
00000000002cfa00	strh	wzr, [sp, #0x20]
00000000002cfa04	ldur	q0, [sp, #0x8]
00000000002cfa08	stur	q0, [sp, #0x28]
00000000002cfa0c	ldr	x8, [sp, #0x18]
00000000002cfa10	str	x8, [sp, #0x38]
00000000002cfa14	stp	xzr, xzr, [sp, #0x8]
00000000002cfa18	str	xzr, [sp, #0x18]
00000000002cfa1c	add	x1, sp, #0x20
00000000002cfa20	add	x2, sp, #0x20
00000000002cfa24	bl	__ZNSt3__16__treeINS_12__value_typeIsNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEEENS_19__map_value_compareIsS8_NS_4lessIsEELb1EEENS5_IS8_EEE25__emplace_unique_key_argsIsJNS_4pairIsS7_EEEEENSG_INS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
00000000002cfa28	ldrsb	w8, [sp, #0x3f]
00000000002cfa2c	tbz	w8, #0x1f, 0x2cfa38
00000000002cfa30	ldr	x0, [sp, #0x28]
00000000002cfa34	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002cfa38	ldrsb	w8, [sp, #0x1f]
00000000002cfa3c	tbz	w8, #0x1f, 0x2cfa48
00000000002cfa40	ldr	x0, [sp, #0x8]
00000000002cfa44	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002cfa48	mov	x0, x20
00000000002cfa4c	bl	0x575fd4 ; symbol stub for: _objc_release
00000000002cfa50	ldp	x29, x30, [sp, #0x60]
00000000002cfa54	ldp	x20, x19, [sp, #0x50]
00000000002cfa58	ldp	x22, x21, [sp, #0x40]
00000000002cfa5c	add	sp, sp, #0x70
00000000002cfa60	ret
00000000002cfa64	mov	x20, x0
00000000002cfa68	ldrsb	w8, [sp, #0x3f]
00000000002cfa6c	tbz	w8, #0x1f, 0x2cfa78
00000000002cfa70	ldr	x0, [sp, #0x28]
00000000002cfa74	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002cfa78	ldrsb	w8, [sp, #0x1f]
00000000002cfa7c	tbz	w8, #0x1f, 0x2cfa94
00000000002cfa80	ldr	x0, [sp, #0x8]
00000000002cfa84	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002cfa88	b	0x2cfa94
00000000002cfa8c	b	0x2cfa90
00000000002cfa90	mov	x20, x0
00000000002cfa94	mov	x0, x19
00000000002cfa98	bl	0x575fd4 ; symbol stub for: _objc_release
00000000002cfa9c	mov	x0, x20
00000000002cfaa0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `FontServiceMac::GetAppFontFamily() const`

- **符号原名**：`__ZNK14FontServiceMac16GetAppFontFamilyEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：60 行

```asm
00000000002cf5c8	sub	sp, sp, #0x50
00000000002cf5cc	stp	x22, x21, [sp, #0x20]
00000000002cf5d0	stp	x20, x19, [sp, #0x30]
00000000002cf5d4	stp	x29, x30, [sp, #0x40]
00000000002cf5d8	add	x29, sp, #0x40
00000000002cf5dc	mov	x21, x0
00000000002cf5e0	adrp	x8, 1017 ; 0x6c8000
00000000002cf5e4	ldr	x0, [x8, #0x820] ; Objc class ref: bad class ref
00000000002cf5e8	movi	d0, #0000000000000000
00000000002cf5ec	bl	"_objc_msgSend$userFontOfSize:"
00000000002cf5f0	mov	x29, x29
00000000002cf5f4	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000002cf5f8	mov	x19, x0
00000000002cf5fc	bl	_objc_msgSend$familyName
00000000002cf600	mov	x29, x29
00000000002cf604	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000002cf608	mov	x20, x0
00000000002cf60c	cbz	x0, 0x2cf620
00000000002cf610	add	x8, sp, #0x8
00000000002cf614	mov	x0, x20
00000000002cf618	bl	_objc_msgSend$stdUTF8String
00000000002cf61c	b	0x2cf628
00000000002cf620	stp	xzr, xzr, [sp, #0x8]
00000000002cf624	str	xzr, [sp, #0x18]
00000000002cf628	ldr	x8, [x21]
00000000002cf62c	ldr	x8, [x8, #0x20]
00000000002cf630	add	x1, sp, #0x8
00000000002cf634	mov	x0, x21
00000000002cf638	mov	w2, #0x0
00000000002cf63c	blr	x8
00000000002cf640	mov	x21, x0
00000000002cf644	ldrsb	w8, [sp, #0x1f]
00000000002cf648	tbz	w8, #0x1f, 0x2cf654
00000000002cf64c	ldr	x0, [sp, #0x8]
00000000002cf650	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002cf654	mov	x0, x20
00000000002cf658	bl	0x575fd4 ; symbol stub for: _objc_release
00000000002cf65c	mov	x0, x19
00000000002cf660	bl	0x575fd4 ; symbol stub for: _objc_release
00000000002cf664	mov	x0, x21
00000000002cf668	ldp	x29, x30, [sp, #0x40]
00000000002cf66c	ldp	x20, x19, [sp, #0x30]
00000000002cf670	ldp	x22, x21, [sp, #0x20]
00000000002cf674	add	sp, sp, #0x50
00000000002cf678	ret
00000000002cf67c	mov	x21, x0
00000000002cf680	b	0x2cf698
00000000002cf684	mov	x21, x0
00000000002cf688	ldrsb	w8, [sp, #0x1f]
00000000002cf68c	tbz	w8, #0x1f, 0x2cf698
00000000002cf690	ldr	x0, [sp, #0x8]
00000000002cf694	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002cf698	mov	x0, x20
00000000002cf69c	bl	0x575fd4 ; symbol stub for: _objc_release
00000000002cf6a0	b	0x2cf6a8
00000000002cf6a4	mov	x21, x0
00000000002cf6a8	mov	x0, x19
00000000002cf6ac	bl	0x575fd4 ; symbol stub for: _objc_release
00000000002cf6b0	mov	x0, x21
00000000002cf6b4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `FontServiceMac::FontServiceMac()`

- **符号原名**：`__ZN14FontServiceMacC2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：37 行

```asm
00000000002cea1c	stp	x22, x21, [sp, #-0x30]!
00000000002cea20	stp	x20, x19, [sp, #0x10]
00000000002cea24	stp	x29, x30, [sp, #0x20]
00000000002cea28	add	x29, sp, #0x20
00000000002cea2c	mov	x19, x0
00000000002cea30	mov	x8, x0
00000000002cea34	str	xzr, [x8, #0x10]!
00000000002cea38	mov	x20, x0
00000000002cea3c	str	x8, [x20, #0x8]!
00000000002cea40	str	xzr, [x0, #0x18]
00000000002cea44	adrp	x8, 973 ; 0x69b000
00000000002cea48	add	x8, x8, #0xaa0
00000000002cea4c	str	x8, [x0]
00000000002cea50	mov	x8, x0
00000000002cea54	str	xzr, [x8, #0x28]!
00000000002cea58	mov	x21, x0
00000000002cea5c	str	x8, [x21, #0x20]!
00000000002cea60	str	xzr, [x0, #0x30]
00000000002cea64	bl	__ZN14FontServiceMac11UpdateFontsEv
00000000002cea68	mov	x0, x19
00000000002cea6c	ldp	x29, x30, [sp, #0x20]
00000000002cea70	ldp	x20, x19, [sp, #0x10]
00000000002cea74	ldp	x22, x21, [sp], #0x30
00000000002cea78	ret
00000000002cea7c	mov	x22, x0
00000000002cea80	ldr	x1, [x19, #0x28]
00000000002cea84	mov	x0, x21
00000000002cea88	bl	__ZNSt3__16__treeINS_12__value_typeIsNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEEENS_19__map_value_compareIsS8_NS_4lessIsEELb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
00000000002cea8c	adrp	x8, 950 ; 0x684000
00000000002cea90	add	x8, x8, #0xbb8
00000000002cea94	add	x8, x8, #0x10
00000000002cea98	str	x8, [x19]
00000000002cea9c	ldr	x1, [x19, #0x10]
00000000002ceaa0	mov	x0, x20
00000000002ceaa4	bl	__ZNSt3__16__treeINS_12__value_typeI4FontN5boost10shared_ptrI18CwFontMeasurerBaseEEEENS_19__map_value_compareIS2_S7_NS_4lessIS2_EELb1EEENS_9allocatorIS7_EEE7destroyEPNS_11__tree_nodeIS7_PvEE
00000000002ceaa8	mov	x0, x22
00000000002ceaac	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `FontServiceMac::IDToName(short) const`

- **符号原名**：`__ZNK14FontServiceMac8IDToNameEs`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：29 行

```asm
00000000002cf1a0	ldr	x10, [x0, #0x28]!
00000000002cf1a4	cbz	x10, 0x2cf1dc
00000000002cf1a8	mov	x9, x0
00000000002cf1ac	ldrsh	w11, [x10, #0x20]
00000000002cf1b0	add	x12, x10, #0x8
00000000002cf1b4	cmp	w11, w1
00000000002cf1b8	csel	x11, x12, x10, lt
00000000002cf1bc	csel	x9, x9, x10, lt
00000000002cf1c0	ldr	x10, [x11]
00000000002cf1c4	cbnz	x10, 0x2cf1ac
00000000002cf1c8	cmp	x9, x0
00000000002cf1cc	b.eq	0x2cf1dc
00000000002cf1d0	ldrsh	w10, [x9, #0x20]
00000000002cf1d4	cmp	w10, w1
00000000002cf1d8	b.le	0x2cf1ec
00000000002cf1dc	adrp	x1, 852 ; 0x623000
00000000002cf1e0	add	x1, x1, #0xffd ; literal pool for: "Helvetica"
00000000002cf1e4	mov	x0, x8
00000000002cf1e8	b	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002cf1ec	ldrsb	w10, [x9, #0x3f]
00000000002cf1f0	tbnz	w10, #0x1f, 0x2cf208
00000000002cf1f4	ldr	q0, [x9, #0x28]!
00000000002cf1f8	ldr	x9, [x9, #0x10]
00000000002cf1fc	str	x9, [x8, #0x10]
00000000002cf200	str	q0, [x8]
00000000002cf204	ret
00000000002cf208	ldp	x1, x2, [x9, #0x28]
00000000002cf20c	mov	x0, x8
00000000002cf210	b	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
```

### `FontServiceMac::GetCharSet(short) const`

- **符号原名**：`__ZNK14FontServiceMac10GetCharSetEs`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：24 行

```asm
00000000002cefa8	stp	x20, x19, [sp, #-0x20]!
00000000002cefac	stp	x29, x30, [sp, #0x10]
00000000002cefb0	add	x29, sp, #0x10
00000000002cefb4	adrp	x8, 1018 ; 0x6c8000
00000000002cefb8	ldr	x0, [x8, #0x820] ; Objc class ref: bad class ref
00000000002cefbc	mov	x2, x1
00000000002cefc0	bl	"_objc_msgSend$fontWithFontFamilyType:"
00000000002cefc4	mov	x29, x29
00000000002cefc8	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000002cefcc	mov	x19, x0
00000000002cefd0	bl	0x572ea8 ; symbol stub for: _CTFontGetStringEncoding
00000000002cefd4	mov	w8, #0x2710
00000000002cefd8	add	w20, w0, w8
00000000002cefdc	mov	x0, x19
00000000002cefe0	bl	0x575fd4 ; symbol stub for: _objc_release
00000000002cefe4	mov	x0, x20
00000000002cefe8	ldp	x29, x30, [sp, #0x10]
00000000002cefec	ldp	x20, x19, [sp], #0x20
00000000002ceff0	ret
00000000002ceff4	mov	x20, x0
00000000002ceff8	mov	x0, x19
00000000002ceffc	bl	0x575fd4 ; symbol stub for: _objc_release
00000000002cf000	mov	x0, x20
00000000002cf004	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `FontServiceMac::~FontServiceMac()`

- **符号原名**：`__ZN14FontServiceMacD1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：20 行

```asm
00000000002cfaa4	stp	x20, x19, [sp, #-0x20]!
00000000002cfaa8	stp	x29, x30, [sp, #0x10]
00000000002cfaac	add	x29, sp, #0x10
00000000002cfab0	mov	x19, x0
00000000002cfab4	adrp	x8, 972 ; 0x69b000
00000000002cfab8	add	x8, x8, #0xaa0
00000000002cfabc	str	x8, [x0], #0x20
00000000002cfac0	ldr	x1, [x19, #0x28]
00000000002cfac4	bl	__ZNSt3__16__treeINS_12__value_typeIsNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEEENS_19__map_value_compareIsS8_NS_4lessIsEELb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
00000000002cfac8	adrp	x8, 949 ; 0x684000
00000000002cfacc	add	x8, x8, #0xbb8
00000000002cfad0	add	x8, x8, #0x10
00000000002cfad4	str	x8, [x19]
00000000002cfad8	add	x0, x19, #0x8
00000000002cfadc	ldr	x1, [x19, #0x10]
00000000002cfae0	bl	__ZNSt3__16__treeINS_12__value_typeI4FontN5boost10shared_ptrI18CwFontMeasurerBaseEEEENS_19__map_value_compareIS2_S7_NS_4lessIS2_EELb1EEENS_9allocatorIS7_EEE7destroyEPNS_11__tree_nodeIS7_PvEE
00000000002cfae4	mov	x0, x19
00000000002cfae8	ldp	x29, x30, [sp, #0x10]
00000000002cfaec	ldp	x20, x19, [sp], #0x20
00000000002cfaf0	ret
```

### `FontServiceMac::~FontServiceMac()`

- **符号原名**：`__ZN14FontServiceMacD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：20 行

```asm
00000000002cfaf4	stp	x20, x19, [sp, #-0x20]!
00000000002cfaf8	stp	x29, x30, [sp, #0x10]
00000000002cfafc	add	x29, sp, #0x10
00000000002cfb00	mov	x19, x0
00000000002cfb04	adrp	x8, 972 ; 0x69b000
00000000002cfb08	add	x8, x8, #0xaa0
00000000002cfb0c	str	x8, [x0], #0x20
00000000002cfb10	ldr	x1, [x19, #0x28]
00000000002cfb14	bl	__ZNSt3__16__treeINS_12__value_typeIsNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEEENS_19__map_value_compareIsS8_NS_4lessIsEELb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
00000000002cfb18	adrp	x8, 949 ; 0x684000
00000000002cfb1c	add	x8, x8, #0xbb8
00000000002cfb20	add	x8, x8, #0x10
00000000002cfb24	str	x8, [x19]
00000000002cfb28	add	x0, x19, #0x8
00000000002cfb2c	ldr	x1, [x19, #0x10]
00000000002cfb30	bl	__ZNSt3__16__treeINS_12__value_typeI4FontN5boost10shared_ptrI18CwFontMeasurerBaseEEEENS_19__map_value_compareIS2_S7_NS_4lessIS2_EELb1EEENS_9allocatorIS7_EEE7destroyEPNS_11__tree_nodeIS7_PvEE
00000000002cfb34	mov	x0, x19
00000000002cfb38	ldp	x29, x30, [sp, #0x10]
00000000002cfb3c	ldp	x20, x19, [sp], #0x20
00000000002cfb40	b	0x5759a4 ; symbol stub for: __ZdlPv
```

### `FontServiceMac::MakeMeasurer(Font const&) const`

- **符号原名**：`__ZNK14FontServiceMac12MakeMeasurerERK4Font`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：18 行

```asm
00000000002cf6c4	sub	sp, sp, #0x30
00000000002cf6c8	stp	x20, x19, [sp, #0x10]
00000000002cf6cc	stp	x29, x30, [sp, #0x20]
00000000002cf6d0	add	x29, sp, #0x20
00000000002cf6d4	mov	x0, x1
00000000002cf6d8	mov	x19, x8
00000000002cf6dc	mov	x20, sp
00000000002cf6e0	mov	x8, sp
00000000002cf6e4	bl	__ZN5boost11make_sharedI17CwFontMeasurerMacJRK4FontEEENS_6detail15sp_if_not_arrayIT_E4typeEDpOT0_
00000000002cf6e8	add	x0, x20, #0x8
00000000002cf6ec	ldp	x8, x9, [sp]
00000000002cf6f0	stp	x8, x9, [x19]
00000000002cf6f4	stp	xzr, xzr, [sp]
00000000002cf6f8	bl	__ZN5boost6detail12shared_countD2Ev
00000000002cf6fc	ldp	x29, x30, [sp, #0x20]
00000000002cf700	ldp	x20, x19, [sp, #0x10]
00000000002cf704	add	sp, sp, #0x30
00000000002cf708	ret
```

