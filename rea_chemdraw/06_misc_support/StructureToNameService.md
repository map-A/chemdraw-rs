# 类反汇编规范：`StructureToNameService`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：8

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `StructureToNameService::~StructureToNameService()` | 1 | Trivial/Inline |
| `StructureToNameService::~StructureToNameService()` | 1 | Trivial/Inline |
| `StructureToNameService::~StructureToNameService()` | 1 | Trivial/Inline |
| `StructureToNameService::GetNameFromStructure(CdSelection const&)` | 43 | Complex |
| `StructureToNameService::GetStyledCaptionTestFromNameAsHTML(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 138 | Complex |
| `StructureToNameService::GetNameFromStructure(CdSelection const&, boost::shared_ptr<Promise<StyledCaptionText, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>> const&)` | 27 | Medium |
| `StructureToNameService::SetSharedService(boost::shared_ptr<StructureToNameService> const&)` | 4 | Trivial/Inline |
| `StructureToNameService::GetSharedService()` | 3 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `StructureToNameService::GetStyledCaptionTestFromNameAsHTML(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const`

- **符号原名**：`__ZNK22StructureToNameService34GetStyledCaptionTestFromNameAsHTMLERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：138 行

```asm
000000000025badc	sub	sp, sp, #0xc0
000000000025bae0	stp	x22, x21, [sp, #0x90]
000000000025bae4	stp	x20, x19, [sp, #0xa0]
000000000025bae8	stp	x29, x30, [sp, #0xb0]
000000000025baec	add	x29, sp, #0xb0
000000000025baf0	mov	x20, x1
000000000025baf4	mov	x19, x8
000000000025baf8	add	x0, sp, #0x30
000000000025bafc	mov	w1, #0x0
000000000025bb00	bl	__ZN7CDColorC1E11ColorMethod
000000000025bb04	stur	wzr, [x29, #-0x48]
000000000025bb08	stur	xzr, [x29, #-0x40]
000000000025bb0c	sturb	wzr, [x29, #-0x38]
000000000025bb10	sub	x8, x29, #0x48
000000000025bb14	add	x0, x8, #0x14
000000000025bb18	add	x1, sp, #0x30
000000000025bb1c	bl	__ZN7CDColorC1ERKS_
000000000025bb20	adrp	x1, 953 ; 0x614000
000000000025bb24	add	x1, x1, #0xcff ; literal pool for: ""
000000000025bb28	add	x0, sp, #0x30
000000000025bb2c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000025bb30	add	x1, sp, #0x30
000000000025bb34	sub	x2, x29, #0x48
000000000025bb38	mov	x0, x19
000000000025bb3c	bl	__ZN17StyledCaptionTextC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERK19CaptionStyleElement
000000000025bb40	ldrsb	w8, [sp, #0x47]
000000000025bb44	tbz	w8, #0x1f, 0x25bb50
000000000025bb48	ldr	x0, [sp, #0x30]
000000000025bb4c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000025bb50	ldrsb	w8, [x20, #0x17]
000000000025bb54	tbnz	w8, #0x1f, 0x25bb64
000000000025bb58	cbz	w8, 0x25bc64
000000000025bb5c	ldrb	w8, [x20]
000000000025bb60	b	0x25bb74
000000000025bb64	ldr	x8, [x20, #0x8]
000000000025bb68	cbz	x8, 0x25bc64
000000000025bb6c	ldr	x8, [x20]
000000000025bb70	ldrb	w8, [x8]
000000000025bb74	cmp	w8, #0x25
000000000025bb78	b.eq	0x25bc64
000000000025bb7c	add	x8, sp, #0x30
000000000025bb80	mov	x0, x19
000000000025bb84	bl	__ZNK17StyledCaptionText16GetCaptionStylesEv
000000000025bb88	add	x2, sp, #0x30
000000000025bb8c	mov	x0, x19
000000000025bb90	mov	x1, x20
000000000025bb94	bl	__ZN17StyledCaptionText14SetCaptionTextERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERKNS0_6vectorI19CaptionStyleElementNS4_ISA_EEEE
000000000025bb98	ldr	x0, [sp, #0x30]
000000000025bb9c	cbz	x0, 0x25bba8
000000000025bba0	str	x0, [sp, #0x38]
000000000025bba4	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000025bba8	mov	x0, x19
000000000025bbac	bl	__ZN17StyledCaptionText21ProcessHTMLTextStringEv
000000000025bbb0	add	x8, sp, #0x18
000000000025bbb4	mov	x0, x19
000000000025bbb8	bl	__ZNK17StyledCaptionText7GetTextEv
000000000025bbbc	mov	x8, sp
000000000025bbc0	mov	x0, x19
000000000025bbc4	bl	__ZNK17StyledCaptionText16GetCaptionStylesEv
000000000025bbc8	add	x0, sp, #0x30
000000000025bbcc	add	x1, sp, #0x18
000000000025bbd0	mov	x2, sp
000000000025bbd4	bl	__ZN12StyledStringIcEC2ERKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEERKNS1_6vectorI19CaptionStyleElementNS5_ISB_EEEE
000000000025bbd8	ldr	x0, [sp]
000000000025bbdc	cbz	x0, 0x25bbe8
000000000025bbe0	str	x0, [sp, #0x8]
000000000025bbe4	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000025bbe8	ldrsb	w8, [sp, #0x2f]
000000000025bbec	tbz	w8, #0x1f, 0x25bbf8
000000000025bbf0	ldr	x0, [sp, #0x18]
000000000025bbf4	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000025bbf8	mov	x21, #0x0
000000000025bbfc	add	x8, sp, #0x30
000000000025bc00	add	x20, x8, #0x8
000000000025bc04	mov	x0, x20
000000000025bc08	mov	w1, #0x24
000000000025bc0c	mov	x2, x21
000000000025bc10	bl	0x5752d8 ; symbol stub for: __ZNKSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE4findEcm
000000000025bc14	cmn	x0, #0x1
000000000025bc18	b.eq	0x25bc48
000000000025bc1c	mov	x21, x0
000000000025bc20	add	x0, sp, #0x30
000000000025bc24	mov	x1, x21
000000000025bc28	mov	w2, #0x1
000000000025bc2c	bl	__ZN12StyledStringIcE5eraseEmm
000000000025bc30	add	x0, sp, #0x30
000000000025bc34	mov	x1, x21
000000000025bc38	mov	w2, #0x1
000000000025bc3c	mov	w3, #0x17
000000000025bc40	bl	__ZN12StyledStringIcE8set_fontEmms
000000000025bc44	b	0x25bc04
000000000025bc48	add	x8, sp, #0x30
000000000025bc4c	add	x2, x8, #0x20
000000000025bc50	mov	x0, x19
000000000025bc54	mov	x1, x20
000000000025bc58	bl	__ZN17StyledCaptionText14SetCaptionTextERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERKNS0_6vectorI19CaptionStyleElementNS4_ISA_EEEE
000000000025bc5c	add	x0, sp, #0x30
000000000025bc60	bl	__ZN12StyledStringIcED2Ev
000000000025bc64	ldp	x29, x30, [sp, #0xb0]
000000000025bc68	ldp	x20, x19, [sp, #0xa0]
000000000025bc6c	ldp	x22, x21, [sp, #0x90]
000000000025bc70	add	sp, sp, #0xc0
000000000025bc74	ret
000000000025bc78	b	0x25bce8
000000000025bc7c	mov	x20, x0
000000000025bc80	ldr	x0, [sp]
000000000025bc84	cbz	x0, 0x25bc98
000000000025bc88	str	x0, [sp, #0x8]
000000000025bc8c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000025bc90	b	0x25bc98
000000000025bc94	mov	x20, x0
000000000025bc98	ldrsb	w8, [sp, #0x2f]
000000000025bc9c	tbz	w8, #0x1f, 0x25bcf4
000000000025bca0	ldr	x0, [sp, #0x18]
000000000025bca4	b	0x25bcc0
000000000025bca8	b	0x25bcc8
000000000025bcac	b	0x25bcc8
000000000025bcb0	mov	x20, x0
000000000025bcb4	ldr	x0, [sp, #0x30]
000000000025bcb8	cbz	x0, 0x25bcf4
000000000025bcbc	str	x0, [sp, #0x38]
000000000025bcc0	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000025bcc4	b	0x25bcf4
000000000025bcc8	mov	x20, x0
000000000025bccc	b	0x25bcf4
000000000025bcd0	mov	x20, x0
000000000025bcd4	ldrsb	w8, [sp, #0x47]
000000000025bcd8	tbz	w8, #0x1f, 0x25bcfc
000000000025bcdc	ldr	x0, [sp, #0x30]
000000000025bce0	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000025bce4	b	0x25bcfc
000000000025bce8	mov	x20, x0
000000000025bcec	add	x0, sp, #0x30
000000000025bcf0	bl	__ZN12StyledStringIcED2Ev
000000000025bcf4	mov	x0, x19
000000000025bcf8	bl	__ZN17StyledCaptionTextD1Ev
000000000025bcfc	mov	x0, x20
000000000025bd00	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `StructureToNameService::GetNameFromStructure(CdSelection const&)`

- **符号原名**：`__ZN22StructureToNameService20GetNameFromStructureERK11CdSelection`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：43 行

```asm
000000000025ba30	sub	sp, sp, #0x50
000000000025ba34	stp	x22, x21, [sp, #0x20]
000000000025ba38	stp	x20, x19, [sp, #0x30]
000000000025ba3c	stp	x29, x30, [sp, #0x40]
000000000025ba40	add	x29, sp, #0x40
000000000025ba44	mov	x20, x1
000000000025ba48	mov	x21, x0
000000000025ba4c	mov	x19, x8
000000000025ba50	ldr	x8, [x0]
000000000025ba54	ldr	x8, [x8, #0x10]
000000000025ba58	blr	x8
000000000025ba5c	tbz	w0, #0x0, 0x25baa8
000000000025ba60	ldr	x8, [x21]
000000000025ba64	ldr	x9, [x8, #0x18]
000000000025ba68	add	x8, sp, #0x8
000000000025ba6c	mov	x0, x21
000000000025ba70	mov	x1, x20
000000000025ba74	blr	x9
000000000025ba78	add	x1, sp, #0x8
000000000025ba7c	mov	x8, x19
000000000025ba80	bl	__ZNK22StructureToNameService34GetStyledCaptionTestFromNameAsHTMLERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000025ba84	ldrsb	w8, [sp, #0x1f]
000000000025ba88	tbz	w8, #0x1f, 0x25ba94
000000000025ba8c	ldr	x0, [sp, #0x8]
000000000025ba90	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000025ba94	ldp	x29, x30, [sp, #0x40]
000000000025ba98	ldp	x20, x19, [sp, #0x30]
000000000025ba9c	ldp	x22, x21, [sp, #0x20]
000000000025baa0	add	sp, sp, #0x50
000000000025baa4	ret
000000000025baa8	mov	x0, x19
000000000025baac	ldp	x29, x30, [sp, #0x40]
000000000025bab0	ldp	x20, x19, [sp, #0x30]
000000000025bab4	ldp	x22, x21, [sp, #0x20]
000000000025bab8	add	sp, sp, #0x50
000000000025babc	b	__ZN17StyledCaptionTextC1Ev
000000000025bac0	mov	x19, x0
000000000025bac4	ldrsb	w8, [sp, #0x1f]
000000000025bac8	tbz	w8, #0x1f, 0x25bad4
000000000025bacc	ldr	x0, [sp, #0x8]
000000000025bad0	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000025bad4	mov	x0, x19
000000000025bad8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `StructureToNameService::GetNameFromStructure(CdSelection const&, boost::shared_ptr<Promise<StyledCaptionText, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>> const&)`

- **符号原名**：`__ZN22StructureToNameService20GetNameFromStructureERK11CdSelectionRKN5boost10shared_ptrI7PromiseI17StyledCaptionTextNSt3__112basic_stringIcNS7_11char_traitsIcEENS7_9allocatorIcEEEEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：27 行

```asm
000000000025bd04	sub	sp, sp, #0x50
000000000025bd08	stp	x20, x19, [sp, #0x30]
000000000025bd0c	stp	x29, x30, [sp, #0x40]
000000000025bd10	add	x29, sp, #0x40
000000000025bd14	mov	x19, x2
000000000025bd18	mov	x8, sp
000000000025bd1c	bl	__ZN22StructureToNameService20GetNameFromStructureERK11CdSelection
000000000025bd20	ldr	x0, [x19]
000000000025bd24	mov	x1, sp
000000000025bd28	bl	__ZN7PromiseI17StyledCaptionTextNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEEE15HandleFulfilledERKS0_
000000000025bd2c	ldr	x0, [sp, #0x18]
000000000025bd30	cbz	x0, 0x25bd3c
000000000025bd34	str	x0, [sp, #0x20]
000000000025bd38	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000025bd3c	ldrsb	w8, [sp, #0x17]
000000000025bd40	tbz	w8, #0x1f, 0x25bd4c
000000000025bd44	ldr	x0, [sp]
000000000025bd48	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000025bd4c	ldp	x29, x30, [sp, #0x40]
000000000025bd50	ldp	x20, x19, [sp, #0x30]
000000000025bd54	add	sp, sp, #0x50
000000000025bd58	ret
000000000025bd5c	mov	x19, x0
000000000025bd60	mov	x0, sp
000000000025bd64	bl	__ZN17StyledCaptionTextD1Ev
000000000025bd68	mov	x0, x19
000000000025bd6c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

