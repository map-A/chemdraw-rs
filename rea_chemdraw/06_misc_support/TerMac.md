# 类反汇编规范：`TerMac`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：48

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `TerMac::GetOriginalStyles() const` | 2 | Trivial/Inline |
| `TerMac::GetOriginalJustification() const` | 914 | Complex |
| `TerMac::TerMac(CDText*)` | 1 | Trivial/Inline |
| `TerMac::TerMac(CDText*)` | 61 | Complex |
| `TerMac::~TerMac()` | 21 | Medium |
| `TerMac::~TerMac()` | 1 | Trivial/Inline |
| `TerMac::~TerMac()` | 5 | Medium |
| `TerMac::GetTerView() const` | 2 | Trivial/Inline |
| `TerMac::AddToView(NSView*)` | 3 | Trivial/Inline |
| `TerMac::Refresh()` | 19 | Medium |
| `TerMac::GetText() const` | 55 | Complex |
| `TerMac::GetStyleHandlesOfAll() const` | 110 | Complex |
| `TerMac::IsResponsibleForTextRendering() const` | 2 | Trivial/Inline |
| `TerMac::SetAllText(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::vector<ScrapTextStyle, std::__1::allocator<ScrapTextStyle>>, std::__1::vector<unsigned short, std::__1::allocator<unsigned short>> const&)` | 4 | Trivial/Inline |
| `TerMac::InsertText(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 3 | Trivial/Inline |
| `TerMac::IsTextSelected() const` | 22 | Medium |
| `TerMac::DeleteSelection()` | 58 | Complex |
| `TerMac::SetSelectAll()` | 19 | Medium |
| `TerMac::SetSelect(int, int)` | 25 | Medium |
| `TerMac::SetStyleOfHighlightedCharacters(SetStyleMode, TerTextStyle const*)` | 35 | Complex |
| `TerMac::GetSelectedStyle() const` | 57 | Complex |
| `TerMac::GetStyleHandlesOfSelection() const` | 6 | Medium |
| `TerMac::SetJustification(JustificationCode)` | 201 | Complex |
| `TerMac::GetJustification() const` | 2 | Trivial/Inline |
| `TerMac::SetLineHeight(int)` | 3 | Trivial/Inline |
| `TerMac::GetLength() const` | 33 | Complex |
| `TerMac::GetSelStart() const` | 21 | Medium |
| `TerMac::GetSelEnd() const` | 21 | Medium |
| `TerMac::SetModified(bool, bool)` | 25 | Medium |
| `TerMac::IsModified() const` | 21 | Medium |
| `TerMac::Revert()` | 2 | Trivial/Inline |
| `TerMac::DeleteTrailingWhitespace()` | 30 | Medium |
| `TerMac::ContainsNonWhitespaceCharacters()` | 2 | Trivial/Inline |
| `TerMac::BuildLineStarts()` | 6 | Medium |
| `TerMac::GetBoundingRect() const` | 27 | Medium |
| `TerMac::GetInflatedBounds() const` | 27 | Medium |
| `TerMac::Rescale()` | 18 | Medium |
| `TerMac::GetInflatedBoundsWithResizeHandle() const` | 3 | Trivial/Inline |
| `TerMac::CopyFromClipboard()` | 34 | Complex |
| `TerMac::CopyToClipboard(bool)` | 46 | Complex |
| `TerMac::PtInTextResizeRect(cs::PointTemplate3D<int> const&) const` | 78 | Complex |
| `TerMac::PtInTextViewRect(cs::PointTemplate3D<int> const&) const` | 87 | Complex |
| `TerMac::IsCharacterItalic(cs::PointTemplate3D<int>) const` | 151 | Complex |
| `TerMac::NotifyUserNotEditable()` | 85 | Complex |
| `TerMac::TerDoChar(char16_t, bool, bool)` | 2 | Trivial/Inline |
| `TerMac::SetHighlightRange(int, int)` | 1 | Trivial/Inline |
| `TerMac::GetCursorPosition() const` | 2 | Trivial/Inline |
| `TerMac::SetCursorPositionNoModify(TerPos)` | 1 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `TerMac::GetOriginalJustification() const`

- **符号原名**：`__ZNK6TerMac24GetOriginalJustificationEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：914 行

```asm
000000000034a54c	ldr	w0, [x0, #0x90]
000000000034a550	ret
-[CDTerDelegate setText:scrapStyles:]:
000000000034a554	sub	sp, sp, #0xc0
000000000034a558	stp	x24, x23, [sp, #0x80]
000000000034a55c	stp	x22, x21, [sp, #0x90]
000000000034a560	stp	x20, x19, [sp, #0xa0]
000000000034a564	stp	x29, x30, [sp, #0xb0]
000000000034a568	add	x29, sp, #0xb0
000000000034a56c	mov	x21, x3
000000000034a570	mov	x20, x2
000000000034a574	mov	x19, x0
000000000034a578	ldr	x0, [x0, #0x10]
000000000034a57c	bl	__ZNK3Ter9GetCDTextEv
000000000034a580	ldr	x8, [x0, #0x70]
000000000034a584	ldr	x22, [x8, #0x8]
000000000034a588	stp	xzr, xzr, [sp, #0x48]
000000000034a58c	str	xzr, [sp, #0x58]
000000000034a590	ldp	x1, x2, [x21]
000000000034a594	sub	x8, x2, x1
000000000034a598	asr	x8, x8, #3
000000000034a59c	mov	x9, #0x6db7
000000000034a5a0	movk	x9, #0xb6db, lsl #16
000000000034a5a4	movk	x9, #0xdb6d, lsl #32
000000000034a5a8	movk	x9, #0x6db6, lsl #48
000000000034a5ac	mul	x3, x8, x9
000000000034a5b0	add	x21, sp, #0x48
000000000034a5b4	add	x0, sp, #0x48
000000000034a5b8	bl	__ZNSt3__16vectorI14ScrapTextStyleNS_9allocatorIS1_EEE16__init_with_sizeB8ue170006IPS1_S6_EEvT_T0_m
000000000034a5bc	sub	x8, x29, #0x50
000000000034a5c0	add	x1, sp, #0x48
000000000034a5c4	mov	x0, x22
000000000034a5c8	bl	__Z23ScrpStyleToCaptionStylePK11DocumentMacNSt3__16vectorI14ScrapTextStyleNS2_9allocatorIS4_EEEE
000000000034a5cc	stur	x21, [x29, #-0x38]
000000000034a5d0	sub	x0, x29, #0x38
000000000034a5d4	bl	__ZNSt3__16vectorI14ScrapTextStyleNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
000000000034a5d8	ldrb	w8, [x20, #0x17]
000000000034a5dc	sxtb	w9, w8
000000000034a5e0	ldr	x10, [x20, #0x8]
000000000034a5e4	cmp	w9, #0x0
000000000034a5e8	csel	x8, x10, x8, lt
000000000034a5ec	cbnz	x8, 0x34a6d4
000000000034a5f0	ldp	x8, x9, [x29, #-0x50]
000000000034a5f4	cmp	x8, x9
000000000034a5f8	b.eq	0x34a6d4
000000000034a5fc	adrp	x9, 894 ; 0x6c8000
000000000034a600	ldr	x21, [x9, #0x818] ; Objc class ref: bad class ref
000000000034a604	ldrb	w9, [x8, #0x10]
000000000034a608	ldr	q0, [x8]
000000000034a60c	str	q0, [sp, #0x20]
000000000034a610	strb	w9, [sp, #0x30]
000000000034a614	add	x9, sp, #0x20
000000000034a618	add	x0, x9, #0x14
000000000034a61c	add	x1, x8, #0x14
000000000034a620	bl	__ZN7CDColorC1ERKS_
000000000034a624	add	x2, sp, #0x20
000000000034a628	mov	x0, x21
000000000034a62c	bl	"_objc_msgSend$attributesFromCaptionStyleElement:"
000000000034a630	mov	x29, x29
000000000034a634	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000034a638	mov	x22, x0
000000000034a63c	bl	_objc_msgSend$mutableCopy
000000000034a640	mov	x21, x0
000000000034a644	mov	x0, x22
000000000034a648	bl	0x575fd4 ; symbol stub for: _objc_release
000000000034a64c	ldr	x0, [x19, #0x8]
000000000034a650	bl	_objc_msgSend$contentView
000000000034a654	mov	x29, x29
000000000034a658	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000034a65c	mov	x22, x0
000000000034a660	bl	_objc_msgSend$defaultParagraphStyle
000000000034a664	mov	x29, x29
000000000034a668	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000034a66c	mov	x23, x0
000000000034a670	bl	_objc_msgSend$copy
000000000034a674	mov	x24, x0
000000000034a678	adrp	x8, 814 ; 0x678000
000000000034a67c	ldr	x8, [x8, #0x720] ; literal pool symbol address: _NSParagraphStyleAttributeName
000000000034a680	ldr	x3, [x8]
000000000034a684	mov	x0, x21
000000000034a688	mov	x2, x24
000000000034a68c	bl	"_objc_msgSend$setObject:forKeyedSubscript:"
000000000034a690	mov	x0, x24
000000000034a694	bl	0x575fd4 ; symbol stub for: _objc_release
000000000034a698	mov	x0, x23
000000000034a69c	bl	0x575fd4 ; symbol stub for: _objc_release
000000000034a6a0	mov	x0, x22
000000000034a6a4	bl	0x575fd4 ; symbol stub for: _objc_release
000000000034a6a8	ldr	x0, [x19, #0x8]
000000000034a6ac	bl	_objc_msgSend$contentView
000000000034a6b0	mov	x29, x29
000000000034a6b4	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000034a6b8	mov	x22, x0
000000000034a6bc	mov	x2, x21
000000000034a6c0	bl	"_objc_msgSend$setTypingAttributes:"
000000000034a6c4	mov	x0, x22
000000000034a6c8	bl	0x575fd4 ; symbol stub for: _objc_release
000000000034a6cc	mov	x0, x21
000000000034a6d0	bl	0x575fd4 ; symbol stub for: _objc_release
000000000034a6d4	ldr	x0, [x19, #0x8]
000000000034a6d8	bl	_objc_msgSend$textStorage
000000000034a6dc	mov	x29, x29
000000000034a6e0	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000034a6e4	mov	x21, x0
000000000034a6e8	ldrsb	w8, [x20, #0x17]
000000000034a6ec	tbnz	w8, #0x1f, 0x34a704
000000000034a6f0	ldr	q0, [x20]
000000000034a6f4	str	q0, [sp]
000000000034a6f8	ldr	x8, [x20, #0x10]
000000000034a6fc	str	x8, [sp, #0x10]
000000000034a700	b	0x34a710
000000000034a704	ldp	x1, x2, [x20]
000000000034a708	mov	x0, sp
000000000034a70c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
000000000034a710	ldr	x0, [x19, #0x8]
000000000034a714	bl	_objc_msgSend$justification
000000000034a718	sxth	w4, w0
000000000034a71c	mov	x2, sp
000000000034a720	sub	x3, x29, #0x50
000000000034a724	mov	x0, x21
000000000034a728	bl	"_objc_msgSend$setBackingStoreWithStdString:captionStyles:justification:"
000000000034a72c	ldrsb	w8, [sp, #0x17]
000000000034a730	tbz	w8, #0x1f, 0x34a73c
000000000034a734	ldr	x0, [sp]
000000000034a738	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000034a73c	mov	x0, x21
000000000034a740	bl	0x575fd4 ; symbol stub for: _objc_release
000000000034a744	ldur	x0, [x29, #-0x50]
000000000034a748	cbz	x0, 0x34a754
000000000034a74c	stur	x0, [x29, #-0x48]
000000000034a750	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000034a754	ldp	x29, x30, [sp, #0xb0]
000000000034a758	ldp	x20, x19, [sp, #0xa0]
000000000034a75c	ldp	x22, x21, [sp, #0x90]
000000000034a760	ldp	x24, x23, [sp, #0x80]
000000000034a764	add	sp, sp, #0xc0
000000000034a768	ret
000000000034a76c	b	0x34a790
000000000034a770	mov	x19, x0
000000000034a774	mov	x0, x24
000000000034a778	bl	0x575fd4 ; symbol stub for: _objc_release
000000000034a77c	b	0x34a784
000000000034a780	mov	x19, x0
000000000034a784	mov	x0, x23
000000000034a788	bl	0x575fd4 ; symbol stub for: _objc_release
000000000034a78c	b	0x34a794
000000000034a790	mov	x19, x0
000000000034a794	mov	x0, x22
000000000034a798	bl	0x575fd4 ; symbol stub for: _objc_release
000000000034a79c	b	0x34a7ec
000000000034a7a0	mov	x19, x0
000000000034a7a4	mov	x0, x22
000000000034a7a8	b	0x34a7f0
000000000034a7ac	b	0x34a7b0
000000000034a7b0	mov	x19, x0
000000000034a7b4	b	0x34a7ec
000000000034a7b8	b	0x34a7bc
000000000034a7bc	mov	x19, x0
000000000034a7c0	b	0x34a7f4
000000000034a7c4	mov	x19, x0
000000000034a7c8	stur	x21, [x29, #-0x38]
000000000034a7cc	sub	x0, x29, #0x38
000000000034a7d0	bl	__ZNSt3__16vectorI14ScrapTextStyleNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
000000000034a7d4	b	0x34a804
000000000034a7d8	mov	x19, x0
000000000034a7dc	ldrsb	w8, [sp, #0x17]
000000000034a7e0	tbz	w8, #0x1f, 0x34a7ec
000000000034a7e4	ldr	x0, [sp]
000000000034a7e8	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000034a7ec	mov	x0, x21
000000000034a7f0	bl	0x575fd4 ; symbol stub for: _objc_release
000000000034a7f4	ldur	x0, [x29, #-0x50]
000000000034a7f8	cbz	x0, 0x34a804
000000000034a7fc	stur	x0, [x29, #-0x48]
000000000034a800	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000034a804	mov	x0, x19
000000000034a808	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
-[CDTerDelegate insertText:]:
000000000034a80c	stp	x24, x23, [sp, #-0x40]!
000000000034a810	stp	x22, x21, [sp, #0x10]
000000000034a814	stp	x20, x19, [sp, #0x20]
000000000034a818	stp	x29, x30, [sp, #0x30]
000000000034a81c	add	x29, sp, #0x30
000000000034a820	mov	x20, x2
000000000034a824	mov	x21, x0
000000000034a828	adrp	x8, 894 ; 0x6c8000
000000000034a82c	ldr	x0, [x8, #0x818] ; Objc class ref: bad class ref
000000000034a830	bl	0x575ed8 ; symbol stub for: _objc_alloc
000000000034a834	mov	x19, x0
000000000034a838	adrp	x8, 894 ; 0x6c8000
000000000034a83c	ldr	x0, [x8, #0x778] ; Objc class ref: bad class ref
000000000034a840	mov	x2, x20
000000000034a844	bl	"_objc_msgSend$stringWithStdUTF8String:"
000000000034a848	mov	x29, x29
000000000034a84c	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000034a850	mov	x20, x0
000000000034a854	mov	x0, x21
000000000034a858	bl	_objc_msgSend$textView
000000000034a85c	mov	x29, x29
000000000034a860	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000034a864	mov	x22, x0
000000000034a868	bl	_objc_msgSend$typingAttributes
000000000034a86c	mov	x29, x29
000000000034a870	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000034a874	mov	x23, x0
000000000034a878	mov	x0, x19
000000000034a87c	mov	x2, x20
000000000034a880	mov	x3, x23
000000000034a884	bl	"_objc_msgSend$initWithString:attributes:"
000000000034a888	mov	x19, x0
000000000034a88c	mov	x0, x23
000000000034a890	bl	0x575fd4 ; symbol stub for: _objc_release
000000000034a894	mov	x0, x22
000000000034a898	bl	0x575fd4 ; symbol stub for: _objc_release
000000000034a89c	mov	x0, x20
000000000034a8a0	bl	0x575fd4 ; symbol stub for: _objc_release
000000000034a8a4	mov	x0, x21
000000000034a8a8	bl	_objc_msgSend$textView
000000000034a8ac	mov	x29, x29
000000000034a8b0	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000034a8b4	mov	x23, x0
000000000034a8b8	bl	_objc_msgSend$selectedRange
000000000034a8bc	mov	x20, x0
000000000034a8c0	mov	x22, x1
000000000034a8c4	mov	x0, x23
000000000034a8c8	bl	0x575fd4 ; symbol stub for: _objc_release
000000000034a8cc	ldr	x0, [x21, #0x8]
000000000034a8d0	bl	_objc_msgSend$textStorage
000000000034a8d4	mov	x29, x29
000000000034a8d8	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000034a8dc	mov	x23, x0
000000000034a8e0	mov	x2, x20
000000000034a8e4	mov	x3, x22
000000000034a8e8	mov	x4, x19
000000000034a8ec	bl	"_objc_msgSend$replaceCharactersInRange:withAttributedString:"
000000000034a8f0	mov	x0, x23
000000000034a8f4	bl	0x575fd4 ; symbol stub for: _objc_release
000000000034a8f8	mov	x0, x19
000000000034a8fc	ldp	x29, x30, [sp, #0x30]
000000000034a900	ldp	x20, x19, [sp, #0x20]
000000000034a904	ldp	x22, x21, [sp, #0x10]
000000000034a908	ldp	x24, x23, [sp], #0x40
000000000034a90c	b	0x575fd4 ; symbol stub for: _objc_release
000000000034a910	b	0x34a914
000000000034a914	mov	x21, x0
000000000034a918	mov	x0, x23
000000000034a91c	bl	0x575fd4 ; symbol stub for: _objc_release
000000000034a920	b	0x34a950
000000000034a924	mov	x21, x0
000000000034a928	mov	x0, x23
; ... (truncated 664 instructions)
```

### `TerMac::SetJustification(JustificationCode)`

- **符号原名**：`__ZN6TerMac16SetJustificationE17JustificationCode`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：201 行

```asm
000000000034bbac	sub	sp, sp, #0xd0
000000000034bbb0	stp	d9, d8, [sp, #0x80]
000000000034bbb4	stp	x24, x23, [sp, #0x90]
000000000034bbb8	stp	x22, x21, [sp, #0xa0]
000000000034bbbc	stp	x20, x19, [sp, #0xb0]
000000000034bbc0	stp	x29, x30, [sp, #0xc0]
000000000034bbc4	add	x29, sp, #0xc0
000000000034bbc8	mov	x19, x1
000000000034bbcc	mov	x20, x0
000000000034bbd0	bl	__ZNK3Ter9GetCDTextEv
000000000034bbd4	mov	x21, x0
000000000034bbd8	mov	w0, #0x28
000000000034bbdc	bl	0x5759bc ; symbol stub for: __Znwm
000000000034bbe0	mov	x22, x0
000000000034bbe4	mov	x0, x20
000000000034bbe8	bl	__ZNK3Ter9GetCDTextEv
000000000034bbec	mov	x23, x0
000000000034bbf0	ldr	x0, [x20, #0x70]
000000000034bbf4	bl	_objc_msgSend$justification
000000000034bbf8	mov	x24, x0
000000000034bbfc	ldr	x8, [x23, #0x70]
000000000034bc00	ldr	x1, [x8, #0x8]
000000000034bc04	mov	x0, x22
000000000034bc08	mov	w2, #0xdd
000000000034bc0c	bl	__ZN11UndoCommandC2EP11DocumentMaci
000000000034bc10	str	x23, [x22, #0x18]
000000000034bc14	adrp	x8, 852 ; 0x69f000
000000000034bc18	add	x8, x8, #0x3d0
000000000034bc1c	str	x8, [x22]
000000000034bc20	str	w24, [x22, #0x20]
000000000034bc24	ldr	x8, [x21]
000000000034bc28	ldr	x8, [x8, #0x1c8]
000000000034bc2c	mov	x0, x21
000000000034bc30	mov	x1, x22
000000000034bc34	mov	w2, #0x1
000000000034bc38	blr	x8
000000000034bc3c	mov	x0, x20
000000000034bc40	bl	__ZNK3Ter9GetCDTextEv
000000000034bc44	ldr	x8, [x0]
000000000034bc48	ldr	x9, [x8, #0x1d0]
000000000034bc4c	add	x8, sp, #0x60
000000000034bc50	blr	x9
000000000034bc54	ldr	x0, [x20, #0x70]
000000000034bc58	bl	_objc_msgSend$view
000000000034bc5c	mov	x29, x29
000000000034bc60	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000034bc64	mov	x21, x0
000000000034bc68	mov	w2, #0x1
000000000034bc6c	bl	"_objc_msgSend$setNeedsLayout:"
000000000034bc70	mov	x0, x21
000000000034bc74	bl	0x575fd4 ; symbol stub for: _objc_release
000000000034bc78	mov	x0, x20
000000000034bc7c	bl	__ZNK3Ter9GetCDTextEv
000000000034bc80	sxtb	w1, w19
000000000034bc84	bl	__ZN6CDText7SetJustEc
000000000034bc88	mov	x0, x20
000000000034bc8c	bl	__ZNK3Ter9GetCDTextEv
000000000034bc90	ldr	x8, [x0]
000000000034bc94	ldr	x8, [x8, #0xb0]
000000000034bc98	blr	x8
000000000034bc9c	mov	x0, x20
000000000034bca0	bl	__ZNK3Ter9GetCDTextEv
000000000034bca4	ldr	x8, [x0, #0x190]
000000000034bca8	cbnz	x8, 0x34bd48
000000000034bcac	ldr	x0, [x20, #0x70]
000000000034bcb0	bl	_objc_msgSend$view
000000000034bcb4	mov	x29, x29
000000000034bcb8	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000034bcbc	mov	x21, x0
000000000034bcc0	bl	_objc_msgSend$layout
000000000034bcc4	mov	x0, x21
000000000034bcc8	bl	0x575fd4 ; symbol stub for: _objc_release
000000000034bccc	mov	x0, x20
000000000034bcd0	bl	__ZNK3Ter9GetCDTextEv
000000000034bcd4	ldr	x8, [x0]
000000000034bcd8	ldr	x9, [x8, #0x1f8]
000000000034bcdc	add	x8, sp, #0x40
000000000034bce0	blr	x9
000000000034bce4	ldr	x0, [x20, #0x70]
000000000034bce8	bl	_objc_msgSend$view
000000000034bcec	mov	x29, x29
000000000034bcf0	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000034bcf4	mov	x21, x0
000000000034bcf8	bl	_objc_msgSend$calculateInternTextFrame
000000000034bcfc	fmov	d8, d0
000000000034bd00	fmov	d9, d2
000000000034bd04	mov	x0, x21
000000000034bd08	bl	0x575fd4 ; symbol stub for: _objc_release
000000000034bd0c	cmn	w19, #0x1
000000000034bd10	b.eq	0x34bd28
000000000034bd14	cmp	w19, #0x1
000000000034bd18	b.ne	0x34bd34
000000000034bd1c	fmov	d0, #0.50000000
000000000034bd20	fmadd	d0, d9, d0, d8
000000000034bd24	b	0x34bd2c
000000000034bd28	fadd	d0, d8, d9
000000000034bd2c	str	d0, [sp, #0x40]
000000000034bd30	b	0x34bd38
000000000034bd34	str	d8, [sp, #0x40]
000000000034bd38	mov	x0, x20
000000000034bd3c	bl	__ZNK3Ter9GetCDTextEv
000000000034bd40	add	x1, sp, #0x40
000000000034bd44	bl	__ZNK6CDText14SetRawPositionERKN2cs15PointTemplate3DIdEE
000000000034bd48	mov	x0, x20
000000000034bd4c	bl	__ZNK3Ter9GetCDTextEv
000000000034bd50	ldr	x8, [x0, #0x190]
000000000034bd54	cbz	x8, 0x34bd84
000000000034bd58	mov	x0, x20
000000000034bd5c	bl	__ZNK3Ter9GetCDTextEv
000000000034bd60	ldr	x21, [x0, #0x190]
000000000034bd64	mov	x0, x19
000000000034bd68	bl	__Z16TEJustToAtomTypei
000000000034bd6c	str	w0, [x21, #0xf0]
000000000034bd70	mov	x0, x20
000000000034bd74	bl	__ZNK3Ter9GetCDTextEv
000000000034bd78	ldr	x8, [x0]
000000000034bd7c	ldr	x8, [x8, #0x348]
000000000034bd80	blr	x8
000000000034bd84	mov	x0, x20
000000000034bd88	bl	__ZNK3Ter9GetCDTextEv
000000000034bd8c	ldr	x8, [x0, #0x190]
000000000034bd90	cbz	x8, 0x34be7c
000000000034bd94	mov	x0, x20
000000000034bd98	bl	__ZNK3Ter9GetCDTextEv
000000000034bd9c	ldr	x0, [x0, #0x190]
000000000034bda0	bl	__ZNK6CDAtom16GetChemicalBondsEv
000000000034bda4	ldp	x8, x9, [x0]
000000000034bda8	cmp	x8, x9
000000000034bdac	b.ne	0x34be7c
000000000034bdb0	mov	x0, x20
000000000034bdb4	bl	__ZNK3Ter9GetCDTextEv
000000000034bdb8	ldr	x8, [x0]
000000000034bdbc	ldr	x8, [x8, #0xb8]
000000000034bdc0	blr	x8
000000000034bdc4	mov	x0, x20
000000000034bdc8	bl	__ZNK3Ter9GetCDTextEv
000000000034bdcc	ldr	x8, [x0]
000000000034bdd0	ldr	x9, [x8, #0x1d0]
000000000034bdd4	add	x8, sp, #0x40
000000000034bdd8	blr	x9
000000000034bddc	ldp	d1, d0, [sp, #0x60]
000000000034bde0	ldp	d3, d2, [sp, #0x70]
000000000034bde4	fadd	d0, d0, d2
000000000034bde8	fadd	d1, d1, d3
000000000034bdec	ldp	d3, d2, [sp, #0x40]
000000000034bdf0	ldp	d5, d4, [sp, #0x50]
000000000034bdf4	fadd	d2, d2, d4
000000000034bdf8	fmov	d4, #0.50000000
000000000034bdfc	fmul	d0, d0, d4
000000000034be00	fmul	d1, d1, d4
000000000034be04	fmul	d2, d2, d4
000000000034be08	fadd	d3, d3, d5
000000000034be0c	fmul	d3, d3, d4
000000000034be10	fsub	d8, d0, d2
000000000034be14	fsub	d0, d1, d3
000000000034be18	str	q0, [sp]
000000000034be1c	mov	x0, x20
000000000034be20	bl	__ZNK3Ter9GetCDTextEv
000000000034be24	ldr	x21, [x0, #0x190]
000000000034be28	mov	x0, x20
000000000034be2c	bl	__ZNK3Ter9GetCDTextEv
000000000034be30	ldr	x0, [x0, #0x190]
000000000034be34	ldr	x8, [x0]
000000000034be38	ldr	x9, [x8, #0x1f8]
000000000034be3c	add	x8, sp, #0x10
000000000034be40	blr	x9
000000000034be44	ldr	d0, [sp, #0x10]
000000000034be48	fadd	d0, d8, d0
000000000034be4c	str	d0, [sp, #0x28]
000000000034be50	ldur	q0, [sp, #0x18]
000000000034be54	movi.2d	v1, #0000000000000000
000000000034be58	ldr	q2, [sp]
000000000034be5c	mov.d	v1[0], v2[0]
000000000034be60	fadd.2d	v0, v1, v0
000000000034be64	stur	q0, [sp, #0x30]
000000000034be68	ldr	x8, [x21]
000000000034be6c	ldr	x8, [x8, #0x200]
000000000034be70	add	x1, sp, #0x28
000000000034be74	mov	x0, x21
000000000034be78	blr	x8
000000000034be7c	ldr	x0, [x20, #0x70]
000000000034be80	mov	x2, x19
000000000034be84	bl	"_objc_msgSend$setJustification:"
000000000034be88	ldp	x29, x30, [sp, #0xc0]
000000000034be8c	ldp	x20, x19, [sp, #0xb0]
000000000034be90	ldp	x22, x21, [sp, #0xa0]
000000000034be94	ldp	x24, x23, [sp, #0x90]
000000000034be98	ldp	d9, d8, [sp, #0x80]
000000000034be9c	add	sp, sp, #0xd0
000000000034bea0	ret
000000000034bea4	b	0x34beac
000000000034bea8	b	0x34beac
000000000034beac	mov	x19, x0
000000000034beb0	mov	x0, x21
000000000034beb4	bl	0x575fd4 ; symbol stub for: _objc_release
000000000034beb8	b	0x34bec8
000000000034bebc	mov	x19, x0
000000000034bec0	mov	x0, x22
000000000034bec4	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000034bec8	mov	x0, x19
000000000034becc	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `TerMac::IsCharacterItalic(cs::PointTemplate3D<int>) const`

- **符号原名**：`__ZNK6TerMac17IsCharacterItalicEN2cs15PointTemplate3DIiEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：151 行

```asm
000000000034c668	stp	d9, d8, [sp, #-0x50]!
000000000034c66c	stp	x24, x23, [sp, #0x10]
000000000034c670	stp	x22, x21, [sp, #0x20]
000000000034c674	stp	x20, x19, [sp, #0x30]
000000000034c678	stp	x29, x30, [sp, #0x40]
000000000034c67c	add	x29, sp, #0x40
000000000034c680	mov	x22, x1
000000000034c684	mov	x20, x0
000000000034c688	ldr	x0, [x0, #0x70]
000000000034c68c	bl	_objc_msgSend$view
000000000034c690	mov	x29, x29
000000000034c694	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000034c698	mov	x19, x0
000000000034c69c	bl	_objc_msgSend$superview
000000000034c6a0	mov	x29, x29
000000000034c6a4	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000034c6a8	mov	x21, x0
000000000034c6ac	ldp	w8, w9, [x22]
000000000034c6b0	scvtf	d0, w8
000000000034c6b4	scvtf	d1, w9
000000000034c6b8	mov	x2, #0x0
000000000034c6bc	bl	"_objc_msgSend$convertPoint:toView:"
000000000034c6c0	fmov	d8, d0
000000000034c6c4	fmov	d9, d1
000000000034c6c8	mov	x0, x21
000000000034c6cc	bl	0x575fd4 ; symbol stub for: _objc_release
000000000034c6d0	mov	x0, x19
000000000034c6d4	bl	0x575fd4 ; symbol stub for: _objc_release
000000000034c6d8	ldr	x0, [x20, #0x70]
000000000034c6dc	bl	_objc_msgSend$view
000000000034c6e0	mov	x29, x29
000000000034c6e4	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000034c6e8	mov	x19, x0
000000000034c6ec	bl	_objc_msgSend$window
000000000034c6f0	mov	x29, x29
000000000034c6f4	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000034c6f8	mov	x21, x0
000000000034c6fc	fmov	d0, d8
000000000034c700	fmov	d1, d9
000000000034c704	bl	"_objc_msgSend$convertRectToScreen:"
000000000034c708	fmov	d8, d0
000000000034c70c	fmov	d9, d1
000000000034c710	mov	x0, x21
000000000034c714	bl	0x575fd4 ; symbol stub for: _objc_release
000000000034c718	mov	x0, x19
000000000034c71c	bl	0x575fd4 ; symbol stub for: _objc_release
000000000034c720	ldr	x0, [x20, #0x70]
000000000034c724	bl	_objc_msgSend$view
000000000034c728	mov	x29, x29
000000000034c72c	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000034c730	mov	x19, x0
000000000034c734	bl	_objc_msgSend$contentView
000000000034c738	mov	x29, x29
000000000034c73c	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000034c740	mov	x22, x0
000000000034c744	fmov	d0, d8
000000000034c748	fmov	d1, d9
000000000034c74c	bl	"_objc_msgSend$characterIndexForPoint:"
000000000034c750	mov	x21, x0
000000000034c754	mov	x0, x22
000000000034c758	bl	0x575fd4 ; symbol stub for: _objc_release
000000000034c75c	mov	x0, x19
000000000034c760	bl	0x575fd4 ; symbol stub for: _objc_release
000000000034c764	ldr	x0, [x20, #0x70]
000000000034c768	bl	_objc_msgSend$view
000000000034c76c	mov	x29, x29
000000000034c770	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000034c774	mov	x19, x0
000000000034c778	bl	_objc_msgSend$textStorage
000000000034c77c	mov	x29, x29
000000000034c780	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000034c784	mov	x22, x0
000000000034c788	bl	_objc_msgSend$length
000000000034c78c	mov	x23, x0
000000000034c790	mov	x0, x22
000000000034c794	bl	0x575fd4 ; symbol stub for: _objc_release
000000000034c798	mov	x0, x19
000000000034c79c	bl	0x575fd4 ; symbol stub for: _objc_release
000000000034c7a0	cmp	x21, x23
000000000034c7a4	b.hs	0x34c830
000000000034c7a8	ldr	x0, [x20, #0x70]
000000000034c7ac	bl	_objc_msgSend$view
000000000034c7b0	mov	x29, x29
000000000034c7b4	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000034c7b8	mov	x19, x0
000000000034c7bc	bl	_objc_msgSend$textStorage
000000000034c7c0	mov	x29, x29
000000000034c7c4	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000034c7c8	mov	x20, x0
000000000034c7cc	adrp	x8, 812 ; 0x678000
000000000034c7d0	ldr	x8, [x8, #0x650] ; literal pool symbol address: _NSFontAttributeName
000000000034c7d4	ldr	x2, [x8]
000000000034c7d8	mov	x3, x21
000000000034c7dc	mov	x4, #0x0
000000000034c7e0	bl	"_objc_msgSend$attribute:atIndex:effectiveRange:"
000000000034c7e4	mov	x29, x29
000000000034c7e8	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000034c7ec	mov	x21, x0
000000000034c7f0	mov	x0, x20
000000000034c7f4	bl	0x575fd4 ; symbol stub for: _objc_release
000000000034c7f8	mov	x0, x19
000000000034c7fc	bl	0x575fd4 ; symbol stub for: _objc_release
000000000034c800	mov	x0, x21
000000000034c804	bl	_objc_msgSend$fontDescriptor
000000000034c808	mov	x29, x29
000000000034c80c	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000034c810	mov	x19, x0
000000000034c814	bl	_objc_msgSend$symbolicTraits
000000000034c818	and	w20, w0, #0x1
000000000034c81c	mov	x0, x19
000000000034c820	bl	0x575fd4 ; symbol stub for: _objc_release
000000000034c824	mov	x0, x21
000000000034c828	bl	0x575fd4 ; symbol stub for: _objc_release
000000000034c82c	b	0x34c834
000000000034c830	mov	w20, #0x0
000000000034c834	mov	x0, x20
000000000034c838	ldp	x29, x30, [sp, #0x40]
000000000034c83c	ldp	x20, x19, [sp, #0x30]
000000000034c840	ldp	x22, x21, [sp, #0x20]
000000000034c844	ldp	x24, x23, [sp, #0x10]
000000000034c848	ldp	d9, d8, [sp], #0x50
000000000034c84c	ret
000000000034c850	mov	x20, x0
000000000034c854	mov	x0, x19
000000000034c858	bl	0x575fd4 ; symbol stub for: _objc_release
000000000034c85c	b	0x34c864
000000000034c860	mov	x20, x0
000000000034c864	mov	x19, x21
000000000034c868	b	0x34c8b4
000000000034c86c	mov	x1, x20
000000000034c870	mov	x20, x0
000000000034c874	mov	x0, x1
000000000034c878	b	0x34c8a8
000000000034c87c	b	0x34c8b0
000000000034c880	b	0x34c888
000000000034c884	b	0x34c8b0
000000000034c888	mov	x20, x0
000000000034c88c	mov	x0, x22
000000000034c890	b	0x34c8a8
000000000034c894	b	0x34c8b0
000000000034c898	b	0x34c8a0
000000000034c89c	b	0x34c8b0
000000000034c8a0	mov	x20, x0
000000000034c8a4	mov	x0, x21
000000000034c8a8	bl	0x575fd4 ; symbol stub for: _objc_release
000000000034c8ac	b	0x34c8b4
000000000034c8b0	mov	x20, x0
000000000034c8b4	mov	x0, x19
000000000034c8b8	bl	0x575fd4 ; symbol stub for: _objc_release
000000000034c8bc	mov	x0, x20
000000000034c8c0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `TerMac::GetStyleHandlesOfAll() const`

- **符号原名**：`__ZNK6TerMac20GetStyleHandlesOfAllEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：110 行

```asm
000000000034b658	sub	sp, sp, #0x80
000000000034b65c	stp	x24, x23, [sp, #0x40]
000000000034b660	stp	x22, x21, [sp, #0x50]
000000000034b664	stp	x20, x19, [sp, #0x60]
000000000034b668	stp	x29, x30, [sp, #0x70]
000000000034b66c	add	x29, sp, #0x70
000000000034b670	mov	x20, x0
000000000034b674	mov	x19, x8
000000000034b678	stp	xzr, xzr, [x8]
000000000034b67c	str	xzr, [x8, #0x10]
000000000034b680	ldr	x0, [x0, #0x70]
000000000034b684	bl	_objc_msgSend$textView
000000000034b688	mov	x29, x29
000000000034b68c	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000034b690	mov	x21, x0
000000000034b694	bl	_objc_msgSend$textStorage
000000000034b698	mov	x29, x29
000000000034b69c	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000034b6a0	mov	x22, x0
000000000034b6a4	bl	_objc_msgSend$length
000000000034b6a8	mov	x23, x0
000000000034b6ac	mov	x0, x22
000000000034b6b0	bl	0x575fd4 ; symbol stub for: _objc_release
000000000034b6b4	mov	x0, x21
000000000034b6b8	bl	0x575fd4 ; symbol stub for: _objc_release
000000000034b6bc	cbz	x23, 0x34b71c
000000000034b6c0	stp	xzr, xzr, [sp, #0x8]
000000000034b6c4	str	xzr, [sp, #0x18]
000000000034b6c8	ldr	x0, [x20, #0x70]
000000000034b6cc	bl	_objc_msgSend$textView
000000000034b6d0	mov	x29, x29
000000000034b6d4	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000034b6d8	mov	x21, x0
000000000034b6dc	bl	_objc_msgSend$textStorage
000000000034b6e0	mov	x29, x29
000000000034b6e4	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000034b6e8	mov	x22, x0
000000000034b6ec	add	x2, sp, #0x8
000000000034b6f0	mov	x3, x19
000000000034b6f4	bl	"_objc_msgSend$copyToStdString:withScrapTextStyles:"
000000000034b6f8	mov	x0, x22
000000000034b6fc	bl	0x575fd4 ; symbol stub for: _objc_release
000000000034b700	mov	x0, x21
000000000034b704	bl	0x575fd4 ; symbol stub for: _objc_release
000000000034b708	ldrsb	w8, [sp, #0x1f]
000000000034b70c	tbz	w8, #0x1f, 0x34b77c
000000000034b710	ldr	x0, [sp, #0x8]
000000000034b714	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000034b718	b	0x34b77c
000000000034b71c	adrp	x8, 893 ; 0x6c8000
000000000034b720	ldr	x23, [x8, #0x818] ; Objc class ref: bad class ref
000000000034b724	ldr	x0, [x20, #0x70]
000000000034b728	bl	_objc_msgSend$textView
000000000034b72c	mov	x29, x29
000000000034b730	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000034b734	mov	x21, x0
000000000034b738	bl	_objc_msgSend$typingAttributes
000000000034b73c	mov	x29, x29
000000000034b740	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000034b744	mov	x22, x0
000000000034b748	add	x8, sp, #0x8
000000000034b74c	mov	x0, x23
000000000034b750	mov	x2, x22
000000000034b754	mov	x3, #0x0
000000000034b758	mov	x4, #0x0
000000000034b75c	bl	"_objc_msgSend$scrapStyleElementFromAttributes:withRange:"
000000000034b760	add	x1, sp, #0x8
000000000034b764	mov	x0, x19
000000000034b768	bl	__ZNSt3__16vectorI14ScrapTextStyleNS_9allocatorIS1_EEE21__push_back_slow_pathIS1_EEvOT_
000000000034b76c	mov	x0, x22
000000000034b770	bl	0x575fd4 ; symbol stub for: _objc_release
000000000034b774	mov	x0, x21
000000000034b778	bl	0x575fd4 ; symbol stub for: _objc_release
000000000034b77c	ldp	x29, x30, [sp, #0x70]
000000000034b780	ldp	x20, x19, [sp, #0x60]
000000000034b784	ldp	x22, x21, [sp, #0x50]
000000000034b788	ldp	x24, x23, [sp, #0x40]
000000000034b78c	add	sp, sp, #0x80
000000000034b790	ret
000000000034b794	b	0x34b7d8
000000000034b798	b	0x34b7d8
000000000034b79c	b	0x34b7e8
000000000034b7a0	b	0x34b7f8
000000000034b7a4	mov	x20, x0
000000000034b7a8	mov	x0, x22
000000000034b7ac	bl	0x575fd4 ; symbol stub for: _objc_release
000000000034b7b0	b	0x34b7b8
000000000034b7b4	mov	x20, x0
000000000034b7b8	mov	x0, x21
000000000034b7bc	bl	0x575fd4 ; symbol stub for: _objc_release
000000000034b7c0	ldrsb	w8, [sp, #0x1f]
000000000034b7c4	tbz	w8, #0x1f, 0x34b7fc
000000000034b7c8	ldr	x0, [sp, #0x8]
000000000034b7cc	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000034b7d0	b	0x34b7fc
000000000034b7d4	b	0x34b7f8
000000000034b7d8	mov	x20, x0
000000000034b7dc	mov	x0, x22
000000000034b7e0	bl	0x575fd4 ; symbol stub for: _objc_release
000000000034b7e4	b	0x34b7ec
000000000034b7e8	mov	x20, x0
000000000034b7ec	mov	x0, x21
000000000034b7f0	bl	0x575fd4 ; symbol stub for: _objc_release
000000000034b7f4	b	0x34b7fc
000000000034b7f8	mov	x20, x0
000000000034b7fc	str	x19, [sp, #0x8]
000000000034b800	add	x0, sp, #0x8
000000000034b804	bl	__ZNSt3__16vectorI14ScrapTextStyleNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
000000000034b808	mov	x0, x20
000000000034b80c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `TerMac::PtInTextViewRect(cs::PointTemplate3D<int> const&) const`

- **符号原名**：`__ZNK6TerMac16PtInTextViewRectERKN2cs15PointTemplate3DIiEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：87 行

```asm
000000000034c50c	stp	d11, d10, [sp, #-0x50]!
000000000034c510	stp	d9, d8, [sp, #0x10]
000000000034c514	stp	x22, x21, [sp, #0x20]
000000000034c518	stp	x20, x19, [sp, #0x30]
000000000034c51c	stp	x29, x30, [sp, #0x40]
000000000034c520	add	x29, sp, #0x40
000000000034c524	mov	x20, x1
000000000034c528	mov	x21, x0
000000000034c52c	ldr	x0, [x0, #0x70]
000000000034c530	bl	_objc_msgSend$view
000000000034c534	mov	x29, x29
000000000034c538	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000034c53c	mov	x19, x0
000000000034c540	bl	_objc_msgSend$contentView
000000000034c544	mov	x29, x29
000000000034c548	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000034c54c	mov	x22, x0
000000000034c550	bl	_objc_msgSend$frame
000000000034c554	fmov	d8, d0
000000000034c558	fmov	d9, d1
000000000034c55c	fmov	d10, d2
000000000034c560	fmov	d11, d3
000000000034c564	mov	x0, x22
000000000034c568	bl	0x575fd4 ; symbol stub for: _objc_release
000000000034c56c	mov	x0, x19
000000000034c570	bl	0x575fd4 ; symbol stub for: _objc_release
000000000034c574	ldr	x0, [x21, #0x70]
000000000034c578	bl	_objc_msgSend$view
000000000034c57c	mov	x29, x29
000000000034c580	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000034c584	mov	x19, x0
000000000034c588	ldr	x0, [x21, #0x70]
000000000034c58c	bl	_objc_msgSend$view
000000000034c590	mov	x29, x29
000000000034c594	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000034c598	mov	x21, x0
000000000034c59c	bl	_objc_msgSend$superview
000000000034c5a0	mov	x29, x29
000000000034c5a4	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000034c5a8	mov	x22, x0
000000000034c5ac	mov	x0, x19
000000000034c5b0	fmov	d0, d8
000000000034c5b4	fmov	d1, d9
000000000034c5b8	fmov	d2, d10
000000000034c5bc	fmov	d3, d11
000000000034c5c0	mov	x2, x22
000000000034c5c4	bl	"_objc_msgSend$convertRect:toView:"
000000000034c5c8	fmov	d8, d0
000000000034c5cc	fmov	d9, d1
000000000034c5d0	fmov	d10, d2
000000000034c5d4	fmov	d11, d3
000000000034c5d8	mov	x0, x22
000000000034c5dc	bl	0x575fd4 ; symbol stub for: _objc_release
000000000034c5e0	mov	x0, x21
000000000034c5e4	bl	0x575fd4 ; symbol stub for: _objc_release
000000000034c5e8	mov	x0, x19
000000000034c5ec	bl	0x575fd4 ; symbol stub for: _objc_release
000000000034c5f0	ldp	w8, w9, [x20]
000000000034c5f4	scvtf	d0, w8
000000000034c5f8	scvtf	d1, w9
000000000034c5fc	fmov	d2, d8
000000000034c600	fmov	d3, d9
000000000034c604	fmov	d4, d10
000000000034c608	fmov	d5, d11
000000000034c60c	ldp	x29, x30, [sp, #0x40]
000000000034c610	ldp	x20, x19, [sp, #0x30]
000000000034c614	ldp	x22, x21, [sp, #0x20]
000000000034c618	ldp	d9, d8, [sp, #0x10]
000000000034c61c	ldp	d11, d10, [sp], #0x50
000000000034c620	b	0x573094 ; symbol stub for: _NSPointInRect
000000000034c624	mov	x20, x0
000000000034c628	mov	x0, x22
000000000034c62c	bl	0x575fd4 ; symbol stub for: _objc_release
000000000034c630	b	0x34c638
000000000034c634	mov	x20, x0
000000000034c638	mov	x0, x21
000000000034c63c	b	0x34c64c
000000000034c640	b	0x34c654
000000000034c644	mov	x20, x0
000000000034c648	mov	x0, x22
000000000034c64c	bl	0x575fd4 ; symbol stub for: _objc_release
000000000034c650	b	0x34c658
000000000034c654	mov	x20, x0
000000000034c658	mov	x0, x19
000000000034c65c	bl	0x575fd4 ; symbol stub for: _objc_release
000000000034c660	mov	x0, x20
000000000034c664	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `TerMac::NotifyUserNotEditable()`

- **符号原名**：`__ZN6TerMac21NotifyUserNotEditableEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：85 行

```asm
000000000034c8c4	sub	sp, sp, #0x80
000000000034c8c8	stp	x20, x19, [sp, #0x60]
000000000034c8cc	stp	x29, x30, [sp, #0x70]
000000000034c8d0	add	x29, sp, #0x70
000000000034c8d4	mov	x19, x0
000000000034c8d8	bl	__ZNK3Ter9GetCDTextEv
000000000034c8dc	bl	__ZNK6CDText19GetChemicalPropertyEv
000000000034c8e0	cbz	x0, 0x34c8f4
000000000034c8e4	ldp	x29, x30, [sp, #0x70]
000000000034c8e8	ldp	x20, x19, [sp, #0x60]
000000000034c8ec	add	sp, sp, #0x80
000000000034c8f0	b	__ZN18CDChemicalProperty21AskUserToMakeEditableEv
000000000034c8f4	mov	x0, x19
000000000034c8f8	bl	__ZNK3Ter9GetCDTextEv
000000000034c8fc	ldr	x8, [x0, #0x70]
000000000034c900	ldr	x19, [x8, #0x8]
000000000034c904	adrp	x20, 712 ; 0x614000
000000000034c908	add	x20, x20, #0xcff ; literal pool for: ""
000000000034c90c	sub	x0, x29, #0x28
000000000034c910	mov	x1, x20
000000000034c914	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000034c918	add	x0, sp, #0x30
000000000034c91c	mov	x1, x20
000000000034c920	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000034c924	adrp	x1, 712 ; 0x614000
000000000034c928	add	x1, x1, #0xcff ; literal pool for: ""
000000000034c92c	add	x0, sp, #0x18
000000000034c930	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000034c934	adrp	x1, 712 ; 0x614000
000000000034c938	add	x1, x1, #0xcff ; literal pool for: ""
000000000034c93c	mov	x0, sp
000000000034c940	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000034c944	sub	x3, x29, #0x28
000000000034c948	add	x4, sp, #0x30
000000000034c94c	add	x5, sp, #0x18
000000000034c950	mov	x6, sp
000000000034c954	mov	w0, #0x0
000000000034c958	mov	x2, x19
000000000034c95c	mov	w1, #0x3b7
000000000034c960	bl	__Z11StringAlertssPK12DocumentBaseRKNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEESA_SA_SA_
000000000034c964	ldrsb	w8, [sp, #0x17]
000000000034c968	tbz	w8, #0x1f, 0x34c974
000000000034c96c	ldr	x0, [sp]
000000000034c970	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000034c974	ldrsb	w8, [sp, #0x2f]
000000000034c978	tbz	w8, #0x1f, 0x34c984
000000000034c97c	ldr	x0, [sp, #0x18]
000000000034c980	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000034c984	ldrsb	w8, [sp, #0x47]
000000000034c988	tbz	w8, #0x1f, 0x34c994
000000000034c98c	ldr	x0, [sp, #0x30]
000000000034c990	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000034c994	ldursb	w8, [x29, #-0x11]
000000000034c998	tbz	w8, #0x1f, 0x34c9a4
000000000034c99c	ldur	x0, [x29, #-0x28]
000000000034c9a0	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000034c9a4	ldp	x29, x30, [sp, #0x70]
000000000034c9a8	ldp	x20, x19, [sp, #0x60]
000000000034c9ac	add	sp, sp, #0x80
000000000034c9b0	ret
000000000034c9b4	mov	x19, x0
000000000034c9b8	ldrsb	w8, [sp, #0x17]
000000000034c9bc	tbz	w8, #0x1f, 0x34c9d0
000000000034c9c0	ldr	x0, [sp]
000000000034c9c4	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000034c9c8	b	0x34c9d0
000000000034c9cc	mov	x19, x0
000000000034c9d0	ldrsb	w8, [sp, #0x2f]
000000000034c9d4	tbz	w8, #0x1f, 0x34c9e8
000000000034c9d8	ldr	x0, [sp, #0x18]
000000000034c9dc	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000034c9e0	b	0x34c9e8
000000000034c9e4	mov	x19, x0
000000000034c9e8	ldrsb	w8, [sp, #0x47]
000000000034c9ec	tbz	w8, #0x1f, 0x34ca00
000000000034c9f0	ldr	x0, [sp, #0x30]
000000000034c9f4	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000034c9f8	b	0x34ca00
000000000034c9fc	mov	x19, x0
000000000034ca00	ldursb	w8, [x29, #-0x11]
000000000034ca04	tbz	w8, #0x1f, 0x34ca10
000000000034ca08	ldur	x0, [x29, #-0x28]
000000000034ca0c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000034ca10	mov	x0, x19
000000000034ca14	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `TerMac::PtInTextResizeRect(cs::PointTemplate3D<int> const&) const`

- **符号原名**：`__ZNK6TerMac18PtInTextResizeRectERKN2cs15PointTemplate3DIiEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：78 行

```asm
000000000034c3d4	stp	d11, d10, [sp, #-0x50]!
000000000034c3d8	stp	d9, d8, [sp, #0x10]
000000000034c3dc	stp	x22, x21, [sp, #0x20]
000000000034c3e0	stp	x20, x19, [sp, #0x30]
000000000034c3e4	stp	x29, x30, [sp, #0x40]
000000000034c3e8	add	x29, sp, #0x40
000000000034c3ec	mov	x20, x1
000000000034c3f0	mov	x21, x0
000000000034c3f4	ldr	x0, [x0, #0x70]
000000000034c3f8	bl	_objc_msgSend$view
000000000034c3fc	mov	x29, x29
000000000034c400	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000034c404	mov	x19, x0
000000000034c408	bl	_objc_msgSend$resizeHandleFrame
000000000034c40c	fmov	d8, d0
000000000034c410	fmov	d9, d1
000000000034c414	fmov	d10, d2
000000000034c418	fmov	d11, d3
000000000034c41c	mov	x0, x19
000000000034c420	bl	0x575fd4 ; symbol stub for: _objc_release
000000000034c424	ldr	x0, [x21, #0x70]
000000000034c428	bl	_objc_msgSend$view
000000000034c42c	mov	x29, x29
000000000034c430	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000034c434	mov	x19, x0
000000000034c438	ldr	x0, [x21, #0x70]
000000000034c43c	bl	_objc_msgSend$view
000000000034c440	mov	x29, x29
000000000034c444	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000034c448	mov	x21, x0
000000000034c44c	bl	_objc_msgSend$superview
000000000034c450	mov	x29, x29
000000000034c454	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000034c458	mov	x22, x0
000000000034c45c	mov	x0, x19
000000000034c460	fmov	d0, d8
000000000034c464	fmov	d1, d9
000000000034c468	fmov	d2, d10
000000000034c46c	fmov	d3, d11
000000000034c470	mov	x2, x22
000000000034c474	bl	"_objc_msgSend$convertRect:toView:"
000000000034c478	fmov	d8, d0
000000000034c47c	fmov	d9, d1
000000000034c480	fmov	d10, d2
000000000034c484	fmov	d11, d3
000000000034c488	mov	x0, x22
000000000034c48c	bl	0x575fd4 ; symbol stub for: _objc_release
000000000034c490	mov	x0, x21
000000000034c494	bl	0x575fd4 ; symbol stub for: _objc_release
000000000034c498	mov	x0, x19
000000000034c49c	bl	0x575fd4 ; symbol stub for: _objc_release
000000000034c4a0	ldp	w8, w9, [x20]
000000000034c4a4	scvtf	d0, w8
000000000034c4a8	scvtf	d1, w9
000000000034c4ac	fmov	d2, d8
000000000034c4b0	fmov	d3, d9
000000000034c4b4	fmov	d4, d10
000000000034c4b8	fmov	d5, d11
000000000034c4bc	ldp	x29, x30, [sp, #0x40]
000000000034c4c0	ldp	x20, x19, [sp, #0x30]
000000000034c4c4	ldp	x22, x21, [sp, #0x20]
000000000034c4c8	ldp	d9, d8, [sp, #0x10]
000000000034c4cc	ldp	d11, d10, [sp], #0x50
000000000034c4d0	b	0x573094 ; symbol stub for: _NSPointInRect
000000000034c4d4	mov	x20, x0
000000000034c4d8	mov	x0, x22
000000000034c4dc	bl	0x575fd4 ; symbol stub for: _objc_release
000000000034c4e0	b	0x34c4e8
000000000034c4e4	mov	x20, x0
000000000034c4e8	mov	x0, x21
000000000034c4ec	bl	0x575fd4 ; symbol stub for: _objc_release
000000000034c4f0	b	0x34c4fc
000000000034c4f4	b	0x34c4f8
000000000034c4f8	mov	x20, x0
000000000034c4fc	mov	x0, x19
000000000034c500	bl	0x575fd4 ; symbol stub for: _objc_release
000000000034c504	mov	x0, x20
000000000034c508	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `TerMac::TerMac(CDText*)`

- **符号原名**：`__ZN6TerMacC2EP6CDText`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：61 行

```asm
000000000034b3bc	stp	x22, x21, [sp, #-0x30]!
000000000034b3c0	stp	x20, x19, [sp, #0x10]
000000000034b3c4	stp	x29, x30, [sp, #0x20]
000000000034b3c8	add	x29, sp, #0x20
000000000034b3cc	mov	x21, x1
000000000034b3d0	mov	x19, x0
000000000034b3d4	bl	__ZN3TerC2EP6CDText
000000000034b3d8	adrp	x8, 852 ; 0x69f000
000000000034b3dc	add	x8, x8, #0x440
000000000034b3e0	str	x8, [x0]
000000000034b3e4	add	x20, x0, #0x78
000000000034b3e8	movi.2d	v0, #0000000000000000
000000000034b3ec	stp	q0, q0, [x0, #0x70]
000000000034b3f0	ldp	x1, x2, [x21, #0x108]
000000000034b3f4	sub	x8, x2, x1
000000000034b3f8	asr	x8, x8, #3
000000000034b3fc	mov	x9, #-0x3333333333333334
000000000034b400	movk	x9, #0xcccd
000000000034b404	mul	x3, x8, x9
000000000034b408	mov	x0, x20
000000000034b40c	bl	__ZNSt3__16vectorI19CaptionStyleElementNS_9allocatorIS1_EEE16__init_with_sizeB8ue170006IPS1_S6_EEvT_T0_m
000000000034b410	ldr	x8, [x21, #0x190]
000000000034b414	ldr	x9, [x21]
000000000034b418	ldr	x9, [x9, #0x50]
000000000034b41c	cmp	x8, #0x0
000000000034b420	mov	w8, #0x823
000000000034b424	mov	w10, #0x80c
000000000034b428	csel	w1, w10, w8, eq
000000000034b42c	mov	x0, x21
000000000034b430	blr	x9
000000000034b434	bl	__ZNK9CDVariant5AsIntEv
000000000034b438	str	w0, [x19, #0x90]
000000000034b43c	mov	x0, x19
000000000034b440	bl	__ZN3Ter17CaptureTextAnchorEv
000000000034b444	adrp	x8, 893 ; 0x6c8000
000000000034b448	ldr	x0, [x8, #0xb68] ; Objc class ref: bad class ref
000000000034b44c	bl	0x575ed8 ; symbol stub for: _objc_alloc
000000000034b450	mov	x2, x19
000000000034b454	bl	"_objc_msgSend$initWithTer:"
000000000034b458	ldr	x8, [x19, #0x70]
000000000034b45c	str	x0, [x19, #0x70]
000000000034b460	mov	x0, x8
000000000034b464	bl	0x575fd4 ; symbol stub for: _objc_release
000000000034b468	mov	x0, x19
000000000034b46c	ldp	x29, x30, [sp, #0x20]
000000000034b470	ldp	x20, x19, [sp, #0x10]
000000000034b474	ldp	x22, x21, [sp], #0x30
000000000034b478	ret
000000000034b47c	mov	x21, x0
000000000034b480	b	0x34b498
000000000034b484	mov	x21, x0
000000000034b488	ldr	x0, [x20]
000000000034b48c	cbz	x0, 0x34b498
000000000034b490	str	x0, [x19, #0x80]
000000000034b494	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000034b498	ldr	x0, [x19, #0x70]
000000000034b49c	bl	0x575fd4 ; symbol stub for: _objc_release
000000000034b4a0	mov	x0, x19
000000000034b4a4	bl	__ZN3TerD2Ev
000000000034b4a8	mov	x0, x21
000000000034b4ac	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `TerMac::DeleteSelection()`

- **符号原名**：`__ZN6TerMac15DeleteSelectionEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：58 行

```asm
000000000034b88c	stp	x24, x23, [sp, #-0x40]!
000000000034b890	stp	x22, x21, [sp, #0x10]
000000000034b894	stp	x20, x19, [sp, #0x20]
000000000034b898	stp	x29, x30, [sp, #0x30]
000000000034b89c	add	x29, sp, #0x30
000000000034b8a0	mov	x20, x0
000000000034b8a4	ldr	x0, [x0, #0x70]
000000000034b8a8	bl	_objc_msgSend$textView
000000000034b8ac	mov	x29, x29
000000000034b8b0	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000034b8b4	mov	x19, x0
000000000034b8b8	bl	_objc_msgSend$selectedRange
000000000034b8bc	mov	x21, x0
000000000034b8c0	mov	x22, x1
000000000034b8c4	mov	x0, x19
000000000034b8c8	bl	0x575fd4 ; symbol stub for: _objc_release
000000000034b8cc	ldr	x0, [x20, #0x70]
000000000034b8d0	bl	_objc_msgSend$textView
000000000034b8d4	mov	x29, x29
000000000034b8d8	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000034b8dc	mov	x19, x0
000000000034b8e0	bl	_objc_msgSend$textStorage
000000000034b8e4	mov	x29, x29
000000000034b8e8	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000034b8ec	mov	x20, x0
000000000034b8f0	bl	_objc_msgSend$mutableString
000000000034b8f4	mov	x29, x29
000000000034b8f8	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000034b8fc	mov	x23, x0
000000000034b900	adrp	x4, 869 ; 0x6b0000
000000000034b904	add	x4, x4, #0xfb8 ; Objc cfstring ref: @"bad cfstring ref"
000000000034b908	mov	x2, x21
000000000034b90c	mov	x3, x22
000000000034b910	bl	"_objc_msgSend$replaceCharactersInRange:withString:"
000000000034b914	mov	x0, x23
000000000034b918	bl	0x575fd4 ; symbol stub for: _objc_release
000000000034b91c	mov	x0, x20
000000000034b920	bl	0x575fd4 ; symbol stub for: _objc_release
000000000034b924	mov	x0, x19
000000000034b928	ldp	x29, x30, [sp, #0x30]
000000000034b92c	ldp	x20, x19, [sp, #0x20]
000000000034b930	ldp	x22, x21, [sp, #0x10]
000000000034b934	ldp	x24, x23, [sp], #0x40
000000000034b938	b	0x575fd4 ; symbol stub for: _objc_release
000000000034b93c	mov	x21, x0
000000000034b940	mov	x0, x23
000000000034b944	bl	0x575fd4 ; symbol stub for: _objc_release
000000000034b948	b	0x34b950
000000000034b94c	mov	x21, x0
000000000034b950	mov	x0, x20
000000000034b954	bl	0x575fd4 ; symbol stub for: _objc_release
000000000034b958	b	0x34b964
000000000034b95c	b	0x34b960
000000000034b960	mov	x21, x0
000000000034b964	mov	x0, x19
000000000034b968	bl	0x575fd4 ; symbol stub for: _objc_release
000000000034b96c	mov	x0, x21
000000000034b970	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `TerMac::GetSelectedStyle() const`

- **符号原名**：`__ZNK6TerMac16GetSelectedStyleEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：57 行

```asm
000000000034bab0	sub	sp, sp, #0x70
000000000034bab4	stp	x24, x23, [sp, #0x30]
000000000034bab8	stp	x22, x21, [sp, #0x40]
000000000034babc	stp	x20, x19, [sp, #0x50]
000000000034bac0	stp	x29, x30, [sp, #0x60]
000000000034bac4	add	x29, sp, #0x60
000000000034bac8	mov	x21, x0
000000000034bacc	mov	x19, x8
000000000034bad0	str	wzr, [x8]
000000000034bad4	str	xzr, [x8, #0x8]
000000000034bad8	add	x20, x8, #0x10
000000000034badc	mov	x0, x20
000000000034bae0	bl	__ZN7CDColorC1Ev
000000000034bae4	adrp	x8, 893 ; 0x6c8000
000000000034bae8	ldr	x23, [x8, #0x818] ; Objc class ref: bad class ref
000000000034baec	ldr	x0, [x21, #0x70]
000000000034baf0	bl	_objc_msgSend$textView
000000000034baf4	mov	x29, x29
000000000034baf8	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000034bafc	mov	x21, x0
000000000034bb00	bl	_objc_msgSend$typingAttributes
000000000034bb04	mov	x29, x29
000000000034bb08	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000034bb0c	mov	x22, x0
000000000034bb10	add	x8, sp, #0x8
000000000034bb14	mov	x0, x23
000000000034bb18	mov	x2, x22
000000000034bb1c	mov	w3, #0x0
000000000034bb20	bl	"_objc_msgSend$captionStyleElementFromAttributes:withStartIndex:"
000000000034bb24	mov	x0, x22
000000000034bb28	bl	0x575fd4 ; symbol stub for: _objc_release
000000000034bb2c	mov	x0, x21
000000000034bb30	bl	0x575fd4 ; symbol stub for: _objc_release
000000000034bb34	ldrh	w8, [sp, #0xa]
000000000034bb38	strh	w8, [x19]
000000000034bb3c	ldrb	w8, [sp, #0x18]
000000000034bb40	strb	w8, [x19, #0x2]
000000000034bb44	ldur	q0, [sp, #0x1c]
000000000034bb48	str	q0, [x20]
000000000034bb4c	ldr	d0, [sp, #0x10]
000000000034bb50	str	d0, [x19, #0x8]
000000000034bb54	strb	wzr, [x19, #0x3]
000000000034bb58	ldp	x29, x30, [sp, #0x60]
000000000034bb5c	ldp	x20, x19, [sp, #0x50]
000000000034bb60	ldp	x22, x21, [sp, #0x40]
000000000034bb64	ldp	x24, x23, [sp, #0x30]
000000000034bb68	add	sp, sp, #0x70
000000000034bb6c	ret
000000000034bb70	mov	x19, x0
000000000034bb74	mov	x0, x22
000000000034bb78	bl	0x575fd4 ; symbol stub for: _objc_release
000000000034bb7c	b	0x34bb84
000000000034bb80	mov	x19, x0
000000000034bb84	mov	x0, x21
000000000034bb88	bl	0x575fd4 ; symbol stub for: _objc_release
000000000034bb8c	mov	x0, x19
000000000034bb90	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `TerMac::GetText() const`

- **符号原名**：`__ZNK6TerMac7GetTextEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：55 行

```asm
000000000034b57c	sub	sp, sp, #0x50
000000000034b580	stp	x22, x21, [sp, #0x20]
000000000034b584	stp	x20, x19, [sp, #0x30]
000000000034b588	stp	x29, x30, [sp, #0x40]
000000000034b58c	add	x29, sp, #0x40
000000000034b590	mov	x19, x8
000000000034b594	stp	xzr, xzr, [x8]
000000000034b598	str	xzr, [x8, #0x10]
000000000034b59c	stp	xzr, xzr, [sp, #0x8]
000000000034b5a0	str	xzr, [sp, #0x18]
000000000034b5a4	ldr	x0, [x0, #0x70]
000000000034b5a8	bl	_objc_msgSend$textView
000000000034b5ac	mov	x29, x29
000000000034b5b0	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000034b5b4	mov	x20, x0
000000000034b5b8	bl	_objc_msgSend$textStorage
000000000034b5bc	mov	x29, x29
000000000034b5c0	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000034b5c4	mov	x21, x0
000000000034b5c8	add	x3, sp, #0x8
000000000034b5cc	mov	x2, x19
000000000034b5d0	bl	"_objc_msgSend$copyToStdString:withCaptionStyles:"
000000000034b5d4	mov	x0, x21
000000000034b5d8	bl	0x575fd4 ; symbol stub for: _objc_release
000000000034b5dc	mov	x0, x20
000000000034b5e0	bl	0x575fd4 ; symbol stub for: _objc_release
000000000034b5e4	ldr	x0, [sp, #0x8]
000000000034b5e8	cbz	x0, 0x34b5f4
000000000034b5ec	str	x0, [sp, #0x10]
000000000034b5f0	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000034b5f4	ldp	x29, x30, [sp, #0x40]
000000000034b5f8	ldp	x20, x19, [sp, #0x30]
000000000034b5fc	ldp	x22, x21, [sp, #0x20]
000000000034b600	add	sp, sp, #0x50
000000000034b604	ret
000000000034b608	mov	x1, x21
000000000034b60c	mov	x21, x0
000000000034b610	mov	x0, x1
000000000034b614	bl	0x575fd4 ; symbol stub for: _objc_release
000000000034b618	b	0x34b620
000000000034b61c	mov	x21, x0
000000000034b620	mov	x0, x20
000000000034b624	bl	0x575fd4 ; symbol stub for: _objc_release
000000000034b628	ldr	x0, [sp, #0x8]
000000000034b62c	cbz	x0, 0x34b640
000000000034b630	str	x0, [sp, #0x10]
000000000034b634	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000034b638	b	0x34b640
000000000034b63c	mov	x21, x0
000000000034b640	ldrsb	w8, [x19, #0x17]
000000000034b644	tbz	w8, #0x1f, 0x34b650
000000000034b648	ldr	x0, [x19]
000000000034b64c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000034b650	mov	x0, x21
000000000034b654	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `TerMac::CopyToClipboard(bool)`

- **符号原名**：`__ZN6TerMac15CopyToClipboardEb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：46 行

```asm
000000000034c31c	stp	x22, x21, [sp, #-0x30]!
000000000034c320	stp	x20, x19, [sp, #0x10]
000000000034c324	stp	x29, x30, [sp, #0x20]
000000000034c328	add	x29, sp, #0x20
000000000034c32c	mov	x20, x1
000000000034c330	mov	x21, x0
000000000034c334	ldr	x0, [x0, #0x70]
000000000034c338	bl	_objc_msgSend$textView
000000000034c33c	mov	x29, x29
000000000034c340	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000034c344	mov	x19, x0
000000000034c348	ldr	x0, [x21, #0x70]
000000000034c34c	cbz	w20, 0x34c370
000000000034c350	bl	_objc_msgSend$view
000000000034c354	mov	x29, x29
000000000034c358	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000034c35c	mov	x20, x0
000000000034c360	mov	x0, x19
000000000034c364	mov	x2, x20
000000000034c368	bl	"_objc_msgSend$cut:"
000000000034c36c	b	0x34c38c
000000000034c370	bl	_objc_msgSend$view
000000000034c374	mov	x29, x29
000000000034c378	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000034c37c	mov	x20, x0
000000000034c380	mov	x0, x19
000000000034c384	mov	x2, x20
000000000034c388	bl	"_objc_msgSend$copy:"
000000000034c38c	mov	x0, x20
000000000034c390	bl	0x575fd4 ; symbol stub for: _objc_release
000000000034c394	mov	x0, x19
000000000034c398	ldp	x29, x30, [sp, #0x20]
000000000034c39c	ldp	x20, x19, [sp, #0x10]
000000000034c3a0	ldp	x22, x21, [sp], #0x30
000000000034c3a4	b	0x575fd4 ; symbol stub for: _objc_release
000000000034c3a8	b	0x34c3b0
000000000034c3ac	b	0x34c3c0
000000000034c3b0	mov	x21, x0
000000000034c3b4	mov	x0, x20
000000000034c3b8	bl	0x575fd4 ; symbol stub for: _objc_release
000000000034c3bc	b	0x34c3c4
000000000034c3c0	mov	x21, x0
000000000034c3c4	mov	x0, x19
000000000034c3c8	bl	0x575fd4 ; symbol stub for: _objc_release
000000000034c3cc	mov	x0, x21
000000000034c3d0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `TerMac::SetStyleOfHighlightedCharacters(SetStyleMode, TerTextStyle const*)`

- **符号原名**：`__ZN6TerMac31SetStyleOfHighlightedCharactersE12SetStyleModePK12TerTextStyle`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：35 行

```asm
000000000034ba24	sub	sp, sp, #0x50
000000000034ba28	stp	x22, x21, [sp, #0x20]
000000000034ba2c	stp	x20, x19, [sp, #0x30]
000000000034ba30	stp	x29, x30, [sp, #0x40]
000000000034ba34	add	x29, sp, #0x40
000000000034ba38	mov	x19, x2
000000000034ba3c	mov	x20, x1
000000000034ba40	mov	x21, x0
000000000034ba44	ldr	x8, [x0]
000000000034ba48	ldr	x8, [x8, #0x48]
000000000034ba4c	mov	w1, #0x0
000000000034ba50	mov	w2, #0x1
000000000034ba54	blr	x8
000000000034ba58	ldr	x22, [x21, #0x70]
000000000034ba5c	ldr	q0, [x19]
000000000034ba60	str	q0, [sp]
000000000034ba64	mov	x8, sp
000000000034ba68	add	x0, x8, #0x10
000000000034ba6c	add	x1, x19, #0x10
000000000034ba70	bl	__ZN7CDColorC1ERKS_
000000000034ba74	mov	x2, sp
000000000034ba78	mov	x0, x22
000000000034ba7c	mov	x3, x20
000000000034ba80	bl	"_objc_msgSend$applyTerTextStyle:withMode:"
000000000034ba84	ldr	x8, [x21]
000000000034ba88	ldr	x8, [x8, #0x48]
000000000034ba8c	mov	x0, x21
000000000034ba90	mov	w1, #0x0
000000000034ba94	mov	w2, #0x1
000000000034ba98	blr	x8
000000000034ba9c	ldp	x29, x30, [sp, #0x40]
000000000034baa0	ldp	x20, x19, [sp, #0x30]
000000000034baa4	ldp	x22, x21, [sp, #0x20]
000000000034baa8	add	sp, sp, #0x50
000000000034baac	ret
```

### `TerMac::CopyFromClipboard()`

- **符号原名**：`__ZN6TerMac17CopyFromClipboardEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：34 行

```asm
000000000034c294	stp	x22, x21, [sp, #-0x30]!
000000000034c298	stp	x20, x19, [sp, #0x10]
000000000034c29c	stp	x29, x30, [sp, #0x20]
000000000034c2a0	add	x29, sp, #0x20
000000000034c2a4	mov	x20, x0
000000000034c2a8	ldr	x0, [x0, #0x70]
000000000034c2ac	bl	_objc_msgSend$textView
000000000034c2b0	mov	x29, x29
000000000034c2b4	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000034c2b8	mov	x19, x0
000000000034c2bc	ldr	x0, [x20, #0x70]
000000000034c2c0	bl	_objc_msgSend$view
000000000034c2c4	mov	x29, x29
000000000034c2c8	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000034c2cc	mov	x20, x0
000000000034c2d0	mov	x0, x19
000000000034c2d4	mov	x2, x20
000000000034c2d8	bl	"_objc_msgSend$paste:"
000000000034c2dc	mov	x0, x20
000000000034c2e0	bl	0x575fd4 ; symbol stub for: _objc_release
000000000034c2e4	mov	x0, x19
000000000034c2e8	ldp	x29, x30, [sp, #0x20]
000000000034c2ec	ldp	x20, x19, [sp, #0x10]
000000000034c2f0	ldp	x22, x21, [sp], #0x30
000000000034c2f4	b	0x575fd4 ; symbol stub for: _objc_release
000000000034c2f8	mov	x21, x0
000000000034c2fc	mov	x0, x20
000000000034c300	bl	0x575fd4 ; symbol stub for: _objc_release
000000000034c304	b	0x34c30c
000000000034c308	mov	x21, x0
000000000034c30c	mov	x0, x19
000000000034c310	bl	0x575fd4 ; symbol stub for: _objc_release
000000000034c314	mov	x0, x21
000000000034c318	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `TerMac::GetLength() const`

- **符号原名**：`__ZNK6TerMac9GetLengthEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：33 行

```asm
000000000034bee4	stp	x22, x21, [sp, #-0x30]!
000000000034bee8	stp	x20, x19, [sp, #0x10]
000000000034beec	stp	x29, x30, [sp, #0x20]
000000000034bef0	add	x29, sp, #0x20
000000000034bef4	ldr	x0, [x0, #0x70]
000000000034bef8	bl	_objc_msgSend$textView
000000000034befc	mov	x29, x29
000000000034bf00	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000034bf04	mov	x19, x0
000000000034bf08	bl	_objc_msgSend$textStorage
000000000034bf0c	mov	x29, x29
000000000034bf10	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000034bf14	mov	x20, x0
000000000034bf18	bl	_objc_msgSend$length
000000000034bf1c	mov	x21, x0
000000000034bf20	mov	x0, x20
000000000034bf24	bl	0x575fd4 ; symbol stub for: _objc_release
000000000034bf28	mov	x0, x19
000000000034bf2c	bl	0x575fd4 ; symbol stub for: _objc_release
000000000034bf30	mov	x0, x21
000000000034bf34	ldp	x29, x30, [sp, #0x20]
000000000034bf38	ldp	x20, x19, [sp, #0x10]
000000000034bf3c	ldp	x22, x21, [sp], #0x30
000000000034bf40	ret
000000000034bf44	mov	x21, x0
000000000034bf48	mov	x0, x20
000000000034bf4c	bl	0x575fd4 ; symbol stub for: _objc_release
000000000034bf50	b	0x34bf58
000000000034bf54	mov	x21, x0
000000000034bf58	mov	x0, x19
000000000034bf5c	bl	0x575fd4 ; symbol stub for: _objc_release
000000000034bf60	mov	x0, x21
000000000034bf64	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `TerMac::DeleteTrailingWhitespace()`

- **符号原名**：`__ZN6TerMac24DeleteTrailingWhitespaceEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：30 行

```asm
000000000034c0d0	stp	x22, x21, [sp, #-0x30]!
000000000034c0d4	stp	x20, x19, [sp, #0x10]
000000000034c0d8	stp	x29, x30, [sp, #0x20]
000000000034c0dc	add	x29, sp, #0x20
000000000034c0e0	ldr	x0, [x0, #0x70]
000000000034c0e4	bl	_objc_msgSend$view
000000000034c0e8	mov	x29, x29
000000000034c0ec	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000034c0f0	mov	x19, x0
000000000034c0f4	bl	_objc_msgSend$textStorage
000000000034c0f8	mov	x29, x29
000000000034c0fc	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000034c100	mov	x20, x0
000000000034c104	bl	_objc_msgSend$deleteTrailingWhitespace
000000000034c108	mov	x0, x20
000000000034c10c	bl	0x575fd4 ; symbol stub for: _objc_release
000000000034c110	mov	x0, x19
000000000034c114	ldp	x29, x30, [sp, #0x20]
000000000034c118	ldp	x20, x19, [sp, #0x10]
000000000034c11c	ldp	x22, x21, [sp], #0x30
000000000034c120	b	0x575fd4 ; symbol stub for: _objc_release
000000000034c124	mov	x21, x0
000000000034c128	mov	x0, x20
000000000034c12c	bl	0x575fd4 ; symbol stub for: _objc_release
000000000034c130	b	0x34c138
000000000034c134	mov	x21, x0
000000000034c138	mov	x0, x19
000000000034c13c	bl	0x575fd4 ; symbol stub for: _objc_release
000000000034c140	mov	x0, x21
000000000034c144	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `TerMac::GetBoundingRect() const`

- **符号原名**：`__ZNK6TerMac15GetBoundingRectEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：27 行

```asm
000000000034c168	sub	sp, sp, #0x40
000000000034c16c	stp	x20, x19, [sp, #0x20]
000000000034c170	stp	x29, x30, [sp, #0x30]
000000000034c174	add	x29, sp, #0x30
000000000034c178	mov	x20, x8
000000000034c17c	ldr	x0, [x0, #0x70]
000000000034c180	bl	_objc_msgSend$view
000000000034c184	mov	x29, x29
000000000034c188	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000034c18c	mov	x19, x0
000000000034c190	bl	_objc_msgSend$calculateCurTextFrame
000000000034c194	stp	d0, d1, [sp]
000000000034c198	stp	d2, d3, [sp, #0x10]
000000000034c19c	mov	x0, sp
000000000034c1a0	mov	x8, x20
000000000034c1a4	bl	__ZN17CoreGraphicsUtils15CGRectToCurRectERK6CGRect
000000000034c1a8	mov	x0, x19
000000000034c1ac	bl	0x575fd4 ; symbol stub for: _objc_release
000000000034c1b0	ldp	x29, x30, [sp, #0x30]
000000000034c1b4	ldp	x20, x19, [sp, #0x20]
000000000034c1b8	add	sp, sp, #0x40
000000000034c1bc	ret
000000000034c1c0	mov	x20, x0
000000000034c1c4	mov	x0, x19
000000000034c1c8	bl	0x575fd4 ; symbol stub for: _objc_release
000000000034c1cc	mov	x0, x20
000000000034c1d0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `TerMac::GetInflatedBounds() const`

- **符号原名**：`__ZNK6TerMac17GetInflatedBoundsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：27 行

```asm
000000000034c1d4	sub	sp, sp, #0x40
000000000034c1d8	stp	x20, x19, [sp, #0x20]
000000000034c1dc	stp	x29, x30, [sp, #0x30]
000000000034c1e0	add	x29, sp, #0x30
000000000034c1e4	mov	x19, x8
000000000034c1e8	ldr	x0, [x0, #0x70]
000000000034c1ec	bl	_objc_msgSend$view
000000000034c1f0	mov	x29, x29
000000000034c1f4	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000034c1f8	mov	x20, x0
000000000034c1fc	bl	_objc_msgSend$frame
000000000034c200	stp	d0, d1, [sp]
000000000034c204	stp	d2, d3, [sp, #0x10]
000000000034c208	mov	x0, x20
000000000034c20c	bl	0x575fd4 ; symbol stub for: _objc_release
000000000034c210	mov	x0, sp
000000000034c214	mov	x8, x19
000000000034c218	bl	__ZN17CoreGraphicsUtils15CGRectToCurRectERK6CGRect
000000000034c21c	ldp	x29, x30, [sp, #0x30]
000000000034c220	ldp	x20, x19, [sp, #0x20]
000000000034c224	add	sp, sp, #0x40
000000000034c228	ret
000000000034c22c	mov	x19, x0
000000000034c230	mov	x0, x20
000000000034c234	bl	0x575fd4 ; symbol stub for: _objc_release
000000000034c238	mov	x0, x19
000000000034c23c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `TerMac::SetSelect(int, int)`

- **符号原名**：`__ZN6TerMac9SetSelectEii`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：25 行

```asm
000000000034b9c0	stp	x22, x21, [sp, #-0x30]!
000000000034b9c4	stp	x20, x19, [sp, #0x10]
000000000034b9c8	stp	x29, x30, [sp, #0x20]
000000000034b9cc	add	x29, sp, #0x20
000000000034b9d0	sxtw	x20, w1
000000000034b9d4	sub	w8, w2, w1
000000000034b9d8	sxtw	x21, w8
000000000034b9dc	ldr	x0, [x0, #0x70]
000000000034b9e0	bl	_objc_msgSend$textView
000000000034b9e4	mov	x29, x29
000000000034b9e8	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000034b9ec	mov	x19, x0
000000000034b9f0	mov	x2, x20
000000000034b9f4	mov	x3, x21
000000000034b9f8	bl	"_objc_msgSend$setSelectedRange:"
000000000034b9fc	mov	x0, x19
000000000034ba00	ldp	x29, x30, [sp, #0x20]
000000000034ba04	ldp	x20, x19, [sp, #0x10]
000000000034ba08	ldp	x22, x21, [sp], #0x30
000000000034ba0c	b	0x575fd4 ; symbol stub for: _objc_release
000000000034ba10	mov	x20, x0
000000000034ba14	mov	x0, x19
000000000034ba18	bl	0x575fd4 ; symbol stub for: _objc_release
000000000034ba1c	mov	x0, x20
000000000034ba20	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `TerMac::SetModified(bool, bool)`

- **符号原名**：`__ZN6TerMac11SetModifiedEbb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：25 行

```asm
000000000034c010	stp	x20, x19, [sp, #-0x20]!
000000000034c014	stp	x29, x30, [sp, #0x10]
000000000034c018	add	x29, sp, #0x10
000000000034c01c	mov	x19, x0
000000000034c020	ldr	x0, [x0, #0x70]
000000000034c024	bl	_objc_msgSend$view
000000000034c028	mov	x29, x29
000000000034c02c	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000034c030	mov	x20, x0
000000000034c034	mov	w2, #0x1
000000000034c038	bl	"_objc_msgSend$setEdited:"
000000000034c03c	mov	x0, x20
000000000034c040	bl	0x575fd4 ; symbol stub for: _objc_release
000000000034c044	mov	x0, x19
000000000034c048	bl	__ZNK3Ter9GetCDTextEv
000000000034c04c	ldr	x8, [x0, #0x70]
000000000034c050	add	x0, x8, #0x760
000000000034c054	ldp	x29, x30, [sp, #0x10]
000000000034c058	ldp	x20, x19, [sp], #0x20
000000000034c05c	b	__ZNK13CdStatusStyle10InvalidateEv
000000000034c060	mov	x19, x0
000000000034c064	mov	x0, x20
000000000034c068	bl	0x575fd4 ; symbol stub for: _objc_release
000000000034c06c	mov	x0, x19
000000000034c070	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `TerMac::IsTextSelected() const`

- **符号原名**：`__ZNK6TerMac14IsTextSelectedEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：22 行

```asm
000000000034b834	stp	x20, x19, [sp, #-0x20]!
000000000034b838	stp	x29, x30, [sp, #0x10]
000000000034b83c	add	x29, sp, #0x10
000000000034b840	ldr	x0, [x0, #0x70]
000000000034b844	bl	_objc_msgSend$textView
000000000034b848	mov	x29, x29
000000000034b84c	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000034b850	mov	x19, x0
000000000034b854	bl	_objc_msgSend$selectedRange
000000000034b858	cmp	x1, #0x0
000000000034b85c	cset	w20, ne
000000000034b860	mov	x0, x19
000000000034b864	bl	0x575fd4 ; symbol stub for: _objc_release
000000000034b868	mov	x0, x20
000000000034b86c	ldp	x29, x30, [sp, #0x10]
000000000034b870	ldp	x20, x19, [sp], #0x20
000000000034b874	ret
000000000034b878	mov	x20, x0
000000000034b87c	mov	x0, x19
000000000034b880	bl	0x575fd4 ; symbol stub for: _objc_release
000000000034b884	mov	x0, x20
000000000034b888	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `TerMac::~TerMac()`

- **符号原名**：`__ZN6TerMacD2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：21 行

```asm
000000000034b4b0	stp	x20, x19, [sp, #-0x20]!
000000000034b4b4	stp	x29, x30, [sp, #0x10]
000000000034b4b8	add	x29, sp, #0x10
000000000034b4bc	mov	x19, x0
000000000034b4c0	adrp	x8, 852 ; 0x69f000
000000000034b4c4	add	x8, x8, #0x440
000000000034b4c8	str	x8, [x0]
000000000034b4cc	bl	__ZN3Ter15ApplyTextAnchorEv
000000000034b4d0	ldr	x0, [x19, #0x70]
000000000034b4d4	bl	_objc_msgSend$endEditing
000000000034b4d8	ldr	x0, [x19, #0x78]
000000000034b4dc	cbz	x0, 0x34b4e8
000000000034b4e0	str	x0, [x19, #0x80]
000000000034b4e4	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000034b4e8	ldr	x0, [x19, #0x70]
000000000034b4ec	bl	0x575fd4 ; symbol stub for: _objc_release
000000000034b4f0	mov	x0, x19
000000000034b4f4	ldp	x29, x30, [sp, #0x10]
000000000034b4f8	ldp	x20, x19, [sp], #0x20
000000000034b4fc	b	__ZN3TerD2Ev
000000000034b500	bl	___clang_call_terminate
```

### `TerMac::GetSelStart() const`

- **符号原名**：`__ZNK6TerMac11GetSelStartEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：21 行

```asm
000000000034bf68	stp	x20, x19, [sp, #-0x20]!
000000000034bf6c	stp	x29, x30, [sp, #0x10]
000000000034bf70	add	x29, sp, #0x10
000000000034bf74	ldr	x0, [x0, #0x70]
000000000034bf78	bl	_objc_msgSend$textView
000000000034bf7c	mov	x29, x29
000000000034bf80	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000034bf84	mov	x19, x0
000000000034bf88	bl	_objc_msgSend$selectedRange
000000000034bf8c	mov	x20, x0
000000000034bf90	mov	x0, x19
000000000034bf94	bl	0x575fd4 ; symbol stub for: _objc_release
000000000034bf98	mov	x0, x20
000000000034bf9c	ldp	x29, x30, [sp, #0x10]
000000000034bfa0	ldp	x20, x19, [sp], #0x20
000000000034bfa4	ret
000000000034bfa8	mov	x20, x0
000000000034bfac	mov	x0, x19
000000000034bfb0	bl	0x575fd4 ; symbol stub for: _objc_release
000000000034bfb4	mov	x0, x20
000000000034bfb8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `TerMac::GetSelEnd() const`

- **符号原名**：`__ZNK6TerMac9GetSelEndEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：21 行

```asm
000000000034bfbc	stp	x20, x19, [sp, #-0x20]!
000000000034bfc0	stp	x29, x30, [sp, #0x10]
000000000034bfc4	add	x29, sp, #0x10
000000000034bfc8	ldr	x0, [x0, #0x70]
000000000034bfcc	bl	_objc_msgSend$textView
000000000034bfd0	mov	x29, x29
000000000034bfd4	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000034bfd8	mov	x19, x0
000000000034bfdc	bl	_objc_msgSend$selectedRange
000000000034bfe0	add	w20, w0, w1
000000000034bfe4	mov	x0, x19
000000000034bfe8	bl	0x575fd4 ; symbol stub for: _objc_release
000000000034bfec	mov	x0, x20
000000000034bff0	ldp	x29, x30, [sp, #0x10]
000000000034bff4	ldp	x20, x19, [sp], #0x20
000000000034bff8	ret
000000000034bffc	mov	x20, x0
000000000034c000	mov	x0, x19
000000000034c004	bl	0x575fd4 ; symbol stub for: _objc_release
000000000034c008	mov	x0, x20
000000000034c00c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `TerMac::IsModified() const`

- **符号原名**：`__ZNK6TerMac10IsModifiedEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：21 行

```asm
000000000034c074	stp	x20, x19, [sp, #-0x20]!
000000000034c078	stp	x29, x30, [sp, #0x10]
000000000034c07c	add	x29, sp, #0x10
000000000034c080	ldr	x0, [x0, #0x70]
000000000034c084	bl	_objc_msgSend$view
000000000034c088	mov	x29, x29
000000000034c08c	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000034c090	mov	x19, x0
000000000034c094	bl	_objc_msgSend$isEdited
000000000034c098	mov	x20, x0
000000000034c09c	mov	x0, x19
000000000034c0a0	bl	0x575fd4 ; symbol stub for: _objc_release
000000000034c0a4	mov	x0, x20
000000000034c0a8	ldp	x29, x30, [sp, #0x10]
000000000034c0ac	ldp	x20, x19, [sp], #0x20
000000000034c0b0	ret
000000000034c0b4	mov	x20, x0
000000000034c0b8	mov	x0, x19
000000000034c0bc	bl	0x575fd4 ; symbol stub for: _objc_release
000000000034c0c0	mov	x0, x20
000000000034c0c4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `TerMac::Refresh()`

- **符号原名**：`__ZN6TerMac7RefreshEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：19 行

```asm
000000000034b530	stp	x20, x19, [sp, #-0x20]!
000000000034b534	stp	x29, x30, [sp, #0x10]
000000000034b538	add	x29, sp, #0x10
000000000034b53c	ldr	x0, [x0, #0x70]
000000000034b540	bl	_objc_msgSend$view
000000000034b544	mov	x29, x29
000000000034b548	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000034b54c	mov	x19, x0
000000000034b550	mov	w2, #0x1
000000000034b554	bl	"_objc_msgSend$setNeedsDisplay:"
000000000034b558	mov	x0, x19
000000000034b55c	ldp	x29, x30, [sp, #0x10]
000000000034b560	ldp	x20, x19, [sp], #0x20
000000000034b564	b	0x575fd4 ; symbol stub for: _objc_release
000000000034b568	mov	x20, x0
000000000034b56c	mov	x0, x19
000000000034b570	bl	0x575fd4 ; symbol stub for: _objc_release
000000000034b574	mov	x0, x20
000000000034b578	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `TerMac::SetSelectAll()`

- **符号原名**：`__ZN6TerMac12SetSelectAllEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：19 行

```asm
000000000034b974	stp	x20, x19, [sp, #-0x20]!
000000000034b978	stp	x29, x30, [sp, #0x10]
000000000034b97c	add	x29, sp, #0x10
000000000034b980	ldr	x0, [x0, #0x70]
000000000034b984	bl	_objc_msgSend$textView
000000000034b988	mov	x29, x29
000000000034b98c	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000034b990	mov	x19, x0
000000000034b994	mov	x2, #0x0
000000000034b998	bl	"_objc_msgSend$selectAll:"
000000000034b99c	mov	x0, x19
000000000034b9a0	ldp	x29, x30, [sp, #0x10]
000000000034b9a4	ldp	x20, x19, [sp], #0x20
000000000034b9a8	b	0x575fd4 ; symbol stub for: _objc_release
000000000034b9ac	mov	x20, x0
000000000034b9b0	mov	x0, x19
000000000034b9b4	bl	0x575fd4 ; symbol stub for: _objc_release
000000000034b9b8	mov	x0, x20
000000000034b9bc	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `TerMac::Rescale()`

- **符号原名**：`__ZN6TerMac7RescaleEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：18 行

```asm
000000000034c240	stp	x20, x19, [sp, #-0x20]!
000000000034c244	stp	x29, x30, [sp, #0x10]
000000000034c248	add	x29, sp, #0x10
000000000034c24c	ldr	x0, [x0, #0x70]
000000000034c250	bl	_objc_msgSend$view
000000000034c254	mov	x29, x29
000000000034c258	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000034c25c	mov	x19, x0
000000000034c260	bl	_objc_msgSend$updateTextViewFrame
000000000034c264	mov	x0, x19
000000000034c268	ldp	x29, x30, [sp, #0x10]
000000000034c26c	ldp	x20, x19, [sp], #0x20
000000000034c270	b	0x575fd4 ; symbol stub for: _objc_release
000000000034c274	mov	x20, x0
000000000034c278	mov	x0, x19
000000000034c27c	bl	0x575fd4 ; symbol stub for: _objc_release
000000000034c280	mov	x0, x20
000000000034c284	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `TerMac::GetStyleHandlesOfSelection() const`

- **符号原名**：`__ZNK6TerMac26GetStyleHandlesOfSelectionEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：6 行

```asm
000000000034bb94	ldr	x0, [x0, #0x70]
000000000034bb98	cbz	x0, 0x34bba0
000000000034bb9c	b	_objc_msgSend$selectedScrapTextStyles
000000000034bba0	stp	xzr, xzr, [x8]
000000000034bba4	str	xzr, [x8, #0x10]
000000000034bba8	ret
```

### `TerMac::BuildLineStarts()`

- **符号原名**：`__ZN6TerMac15BuildLineStartsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：6 行

```asm
000000000034c150	ldr	x0, [x0, #0x70]
000000000034c154	cbz	x0, 0x34c15c
000000000034c158	b	_objc_msgSend$lineStarts
000000000034c15c	stp	xzr, xzr, [x8]
000000000034c160	str	xzr, [x8, #0x10]
000000000034c164	ret
```

### `TerMac::~TerMac()`

- **符号原名**：`__ZN6TerMacD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
000000000034b508	stp	x29, x30, [sp, #-0x10]!
000000000034b50c	mov	x29, sp
000000000034b510	bl	__ZN6TerMacD2Ev
000000000034b514	ldp	x29, x30, [sp], #0x10
000000000034b518	b	0x5759a4 ; symbol stub for: __ZdlPv
```

