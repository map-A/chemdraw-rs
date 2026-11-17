# 类反汇编规范：`CwFontMeasurerBase`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：14

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CwFontMeasurerBase::CwFontMeasurerBase(Font const&)` | 11 | Medium |
| `CwFontMeasurerBase::~CwFontMeasurerBase()` | 1 | Trivial/Inline |
| `CwFontMeasurerBase::~CwFontMeasurerBase()` | 1 | Trivial/Inline |
| `CwFontMeasurerBase::~CwFontMeasurerBase()` | 1 | Trivial/Inline |
| `CwFontMeasurerBase::GetTextWidth(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 13 | Medium |
| `CwFontMeasurerBase::TruncateString(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, double) const` | 152 | Complex |
| `CwFontMeasurerBase::GetCharWidth(unsigned char) const` | 31 | Medium |
| `CwFontMeasurerBase::GetCapHeight() const` | 2 | Trivial/Inline |
| `CwFontMeasurerBase::GetAscent() const` | 2 | Trivial/Inline |
| `CwFontMeasurerBase::GetDescent() const` | 2 | Trivial/Inline |
| `CwFontMeasurerBase::GetLeading() const` | 2 | Trivial/Inline |
| `CwFontMeasurerBase::GetTabWidth() const` | 33 | Complex |
| `CwFontMeasurerBase::GetLineHeight() const` | 5 | Medium |
| `CwFontMeasurerBase::GetFont() const` | 37 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CwFontMeasurerBase::TruncateString(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, double) const`

- **符号原名**：`__ZNK18CwFontMeasurerBase14TruncateStringERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEd`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：152 行

```asm
000000000025cf40	sub	sp, sp, #0xf0
000000000025cf44	stp	d9, d8, [sp, #0x90]
000000000025cf48	stp	x26, x25, [sp, #0xa0]
000000000025cf4c	stp	x24, x23, [sp, #0xb0]
000000000025cf50	stp	x22, x21, [sp, #0xc0]
000000000025cf54	stp	x20, x19, [sp, #0xd0]
000000000025cf58	stp	x29, x30, [sp, #0xe0]
000000000025cf5c	add	x29, sp, #0xe0
000000000025cf60	fmov	d8, d0
000000000025cf64	mov	x20, x1
000000000025cf68	mov	x21, x0
000000000025cf6c	mov	x19, x8
000000000025cf70	ldr	x8, [x0]
000000000025cf74	ldr	x8, [x8, #0x28]
000000000025cf78	blr	x8
000000000025cf7c	fmov	d9, d0
000000000025cf80	fsub	d0, d0, d8
000000000025cf84	adrp	x8, 814 ; 0x58a000
000000000025cf88	ldr	d1, [x8, #0x3d8]
000000000025cf8c	fcmp	d0, d1
000000000025cf90	b.pl	0x25cfac
000000000025cf94	ldrsb	w8, [x20, #0x17]
000000000025cf98	tbnz	w8, #0x1f, 0x25cfc8
000000000025cf9c	ldr	q0, [x20]
000000000025cfa0	str	q0, [x19]
000000000025cfa4	ldr	x8, [x20, #0x10]
000000000025cfa8	b	0x25d13c
000000000025cfac	ldrsb	w8, [x20, #0x17]
000000000025cfb0	tbnz	w8, #0x1f, 0x25cff0
000000000025cfb4	ldr	q0, [x20]
000000000025cfb8	str	q0, [sp, #0x20]
000000000025cfbc	ldr	x8, [x20, #0x10]
000000000025cfc0	str	x8, [sp, #0x30]
000000000025cfc4	b	0x25cffc
000000000025cfc8	ldp	x1, x2, [x20]
000000000025cfcc	mov	x0, x19
000000000025cfd0	ldp	x29, x30, [sp, #0xe0]
000000000025cfd4	ldp	x20, x19, [sp, #0xd0]
000000000025cfd8	ldp	x22, x21, [sp, #0xc0]
000000000025cfdc	ldp	x24, x23, [sp, #0xb0]
000000000025cfe0	ldp	x26, x25, [sp, #0xa0]
000000000025cfe4	ldp	d9, d8, [sp, #0x90]
000000000025cfe8	add	sp, sp, #0xf0
000000000025cfec	b	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
000000000025cff0	ldp	x1, x2, [x20]
000000000025cff4	add	x0, sp, #0x20
000000000025cff8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
000000000025cffc	add	x0, sp, #0x68
000000000025d000	add	x1, sp, #0x20
000000000025d004	bl	0x5734fc ; symbol stub for: __ZN10UTF8StringC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000025d008	add	x0, sp, #0x68
000000000025d00c	bl	0x574c24 ; symbol stub for: __ZNK14UTF8StringBase18GetCodePointLengthEv
000000000025d010	mov	x23, x0
000000000025d014	add	x0, sp, #0x68
000000000025d018	bl	0x5739ac ; symbol stub for: __ZN14UTF8StringBaseD2Ev
000000000025d01c	adrp	x22, 969 ; 0x626000
000000000025d020	add	x22, x22, #0xd7e ; literal pool for: "\342\200\246"
000000000025d024	cbz	x23, 0x25d104
000000000025d028	fcmp	d9, d8
000000000025d02c	b.le	0x25d104
000000000025d030	add	x0, sp, #0x68
000000000025d034	mov	x1, x20
000000000025d038	bl	0x573874 ; symbol stub for: __ZN12UTF8IteratorC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000025d03c	sub	x24, x23, #0x1
000000000025d040	cbz	x24, 0x25d064
000000000025d044	mov	w25, #0x1
000000000025d048	add	x8, sp, #0x40
000000000025d04c	add	x0, sp, #0x68
000000000025d050	mov	w1, #0x0
000000000025d054	bl	0x57388c ; symbol stub for: __ZN12UTF8IteratorppEi
000000000025d058	add	x25, x25, #0x1
000000000025d05c	cmp	x23, x25
000000000025d060	b.ne	0x25d048
000000000025d064	add	x0, sp, #0x68
000000000025d068	bl	0x574b58 ; symbol stub for: __ZNK12UTF8Iterator12GetByteIndexEv
000000000025d06c	mov	x3, x0
000000000025d070	add	x0, sp, #0x8
000000000025d074	add	x4, sp, #0x40
000000000025d078	mov	x1, x20
000000000025d07c	mov	x2, #0x0
000000000025d080	bl	0x575548 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2ERKS5_mmRKS4_
000000000025d084	ldrsb	w8, [sp, #0x37]
000000000025d088	tbz	w8, #0x1f, 0x25d094
000000000025d08c	ldr	x0, [sp, #0x20]
000000000025d090	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000025d094	ldur	q0, [sp, #0x8]
000000000025d098	str	q0, [sp, #0x20]
000000000025d09c	ldr	x8, [sp, #0x18]
000000000025d0a0	str	x8, [sp, #0x30]
000000000025d0a4	bl	0x573970 ; symbol stub for: __ZN14UTF8StringBase25GetWhitespaceCharacterSetEv
000000000025d0a8	mov	x1, x0
000000000025d0ac	add	x8, sp, #0x68
000000000025d0b0	add	x0, sp, #0x20
000000000025d0b4	bl	0x5739a0 ; symbol stub for: __ZN14UTF8StringBase39StringByRemovingTrailingCharactersInSetERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERKNS0_3setIS6_NS0_4lessIS6_EENS4_IS6_EEEE
000000000025d0b8	ldrsb	w8, [sp, #0x37]
000000000025d0bc	tbz	w8, #0x1f, 0x25d0c8
000000000025d0c0	ldr	x0, [sp, #0x20]
000000000025d0c4	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000025d0c8	ldur	q0, [sp, #0x68]
000000000025d0cc	str	q0, [sp, #0x20]
000000000025d0d0	ldr	x8, [sp, #0x78]
000000000025d0d4	str	x8, [sp, #0x30]
000000000025d0d8	add	x0, sp, #0x20
000000000025d0dc	mov	x1, x22
000000000025d0e0	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
000000000025d0e4	ldr	x8, [x21]
000000000025d0e8	ldr	x8, [x8, #0x28]
000000000025d0ec	add	x1, sp, #0x20
000000000025d0f0	mov	x0, x21
000000000025d0f4	blr	x8
000000000025d0f8	fmov	d9, d0
000000000025d0fc	mov	x23, x24
000000000025d100	b	0x25d024
000000000025d104	fcmp	d9, d8
000000000025d108	b.le	0x25d130
000000000025d10c	adrp	x1, 951 ; 0x614000
000000000025d110	add	x1, x1, #0xcff ; literal pool for: ""
000000000025d114	mov	x0, x19
000000000025d118	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000025d11c	ldrsb	w8, [sp, #0x37]
000000000025d120	tbz	w8, #0x1f, 0x25d140
000000000025d124	ldr	x0, [sp, #0x20]
000000000025d128	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000025d12c	b	0x25d140
000000000025d130	ldr	q0, [sp, #0x20]
000000000025d134	str	q0, [x19]
000000000025d138	ldr	x8, [sp, #0x30]
000000000025d13c	str	x8, [x19, #0x10]
000000000025d140	ldp	x29, x30, [sp, #0xe0]
000000000025d144	ldp	x20, x19, [sp, #0xd0]
000000000025d148	ldp	x22, x21, [sp, #0xc0]
000000000025d14c	ldp	x24, x23, [sp, #0xb0]
000000000025d150	ldp	x26, x25, [sp, #0xa0]
000000000025d154	ldp	d9, d8, [sp, #0x90]
000000000025d158	add	sp, sp, #0xf0
000000000025d15c	ret
000000000025d160	b	0x25d184
000000000025d164	mov	x19, x0
000000000025d168	add	x0, sp, #0x68
000000000025d16c	bl	0x5739ac ; symbol stub for: __ZN14UTF8StringBaseD2Ev
000000000025d170	b	0x25d188
000000000025d174	b	0x25d184
000000000025d178	b	0x25d184
000000000025d17c	b	0x25d184
000000000025d180	b	0x25d184
000000000025d184	mov	x19, x0
000000000025d188	ldrsb	w8, [sp, #0x37]
000000000025d18c	tbz	w8, #0x1f, 0x25d198
000000000025d190	ldr	x0, [sp, #0x20]
000000000025d194	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000025d198	mov	x0, x19
000000000025d19c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CwFontMeasurerBase::GetFont() const`

- **符号原名**：`__ZNK18CwFontMeasurerBase7GetFontEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：37 行

```asm
000000000025d2d4	add	x0, x0, #0x28
000000000025d2d8	ret
-[CDTableCellView setBackgroundStyle:]:
000000000025d2dc	sub	sp, sp, #0x20
000000000025d2e0	stp	x29, x30, [sp, #0x10]
000000000025d2e4	add	x29, sp, #0x10
000000000025d2e8	adrp	x8, 1131 ; 0x6c8000
000000000025d2ec	ldr	x8, [x8, #0xd10] ; Objc class ref: bad class ref
000000000025d2f0	stp	x0, x8, [sp]
000000000025d2f4	adrp	x8, 1130 ; 0x6c7000
000000000025d2f8	ldr	x1, [x8, #0x498]
000000000025d2fc	mov	x0, sp
000000000025d300	mov	x2, #0x0
000000000025d304	bl	0x575f98 ; Objc message: _objc_msgSendSuper2
000000000025d308	ldp	x29, x30, [sp, #0x10]
000000000025d30c	add	sp, sp, #0x20
000000000025d310	ret
-[CDTableCellView buttonView]:
000000000025d314	stp	x29, x30, [sp, #-0x10]!
000000000025d318	mov	x29, sp
000000000025d31c	adrp	x8, 1131 ; 0x6c8000
000000000025d320	ldrsw	x8, [x8, #0xf90]
000000000025d324	add	x0, x0, x8
000000000025d328	bl	0x575f8c ; symbol stub for: _objc_loadWeakRetained
000000000025d32c	ldp	x29, x30, [sp], #0x10
000000000025d330	b	0x575f14 ; symbol stub for: _objc_autoreleaseReturnValue
-[CDTableCellView setButtonView:]:
000000000025d334	mov	x1, x2
000000000025d338	adrp	x8, 1131 ; 0x6c8000
000000000025d33c	ldrsw	x8, [x8, #0xf90]
000000000025d340	add	x0, x0, x8
000000000025d344	b	0x576040 ; symbol stub for: _objc_storeWeak
-[CDTableCellView .cxx_destruct]:
000000000025d348	adrp	x8, 1131 ; 0x6c8000
000000000025d34c	ldrsw	x8, [x8, #0xf90]
000000000025d350	add	x0, x0, x8
000000000025d354	b	0x575f44 ; symbol stub for: _objc_destroyWeak
```

### `CwFontMeasurerBase::GetTabWidth() const`

- **符号原名**：`__ZNK18CwFontMeasurerBase11GetTabWidthEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：33 行

```asm
000000000025d23c	sub	sp, sp, #0x50
000000000025d240	stp	d9, d8, [sp, #0x20]
000000000025d244	stp	x20, x19, [sp, #0x30]
000000000025d248	stp	x29, x30, [sp, #0x40]
000000000025d24c	add	x29, sp, #0x40
000000000025d250	mov	x19, x0
000000000025d254	adrp	x1, 952 ; 0x615000
000000000025d258	add	x1, x1, #0xea0 ; literal pool for: "\t"
000000000025d25c	add	x0, sp, #0x8
000000000025d260	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000025d264	ldr	x8, [x19]
000000000025d268	ldr	x8, [x8, #0x28]
000000000025d26c	add	x1, sp, #0x8
000000000025d270	mov	x0, x19
000000000025d274	blr	x8
000000000025d278	fmov	d8, d0
000000000025d27c	ldrsb	w8, [sp, #0x1f]
000000000025d280	tbz	w8, #0x1f, 0x25d28c
000000000025d284	ldr	x0, [sp, #0x8]
000000000025d288	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000025d28c	fmov	d0, d8
000000000025d290	ldp	x29, x30, [sp, #0x40]
000000000025d294	ldp	x20, x19, [sp, #0x30]
000000000025d298	ldp	d9, d8, [sp, #0x20]
000000000025d29c	add	sp, sp, #0x50
000000000025d2a0	ret
000000000025d2a4	mov	x19, x0
000000000025d2a8	ldrsb	w8, [sp, #0x1f]
000000000025d2ac	tbz	w8, #0x1f, 0x25d2b8
000000000025d2b0	ldr	x0, [sp, #0x8]
000000000025d2b4	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000025d2b8	mov	x0, x19
000000000025d2bc	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CwFontMeasurerBase::GetCharWidth(unsigned char) const`

- **符号原名**：`__ZNK18CwFontMeasurerBase12GetCharWidthEh`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：31 行

```asm
000000000025d1a0	sub	sp, sp, #0x50
000000000025d1a4	stp	d9, d8, [sp, #0x20]
000000000025d1a8	stp	x20, x19, [sp, #0x30]
000000000025d1ac	stp	x29, x30, [sp, #0x40]
000000000025d1b0	add	x29, sp, #0x40
000000000025d1b4	mov	w8, #0x1
000000000025d1b8	strb	w8, [sp, #0x1f]
000000000025d1bc	strb	w1, [sp, #0x8]
000000000025d1c0	strb	wzr, [sp, #0x9]
000000000025d1c4	ldr	x8, [x0]
000000000025d1c8	ldr	x8, [x8, #0x28]
000000000025d1cc	add	x1, sp, #0x8
000000000025d1d0	blr	x8
000000000025d1d4	fmov	d8, d0
000000000025d1d8	ldrsb	w8, [sp, #0x1f]
000000000025d1dc	tbz	w8, #0x1f, 0x25d1e8
000000000025d1e0	ldr	x0, [sp, #0x8]
000000000025d1e4	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000025d1e8	fmov	d0, d8
000000000025d1ec	ldp	x29, x30, [sp, #0x40]
000000000025d1f0	ldp	x20, x19, [sp, #0x30]
000000000025d1f4	ldp	d9, d8, [sp, #0x20]
000000000025d1f8	add	sp, sp, #0x50
000000000025d1fc	ret
000000000025d200	mov	x19, x0
000000000025d204	ldrsb	w8, [sp, #0x1f]
000000000025d208	tbz	w8, #0x1f, 0x25d214
000000000025d20c	ldr	x0, [sp, #0x8]
000000000025d210	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000025d214	mov	x0, x19
000000000025d218	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CwFontMeasurerBase::GetTextWidth(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const`

- **符号原名**：`__ZNK18CwFontMeasurerBase12GetTextWidthERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：13 行

```asm
000000000025cf0c	sub	sp, sp, #0x30
000000000025cf10	stp	x29, x30, [sp, #0x20]
000000000025cf14	add	x29, sp, #0x20
000000000025cf18	ldr	x8, [x0]
000000000025cf1c	ldr	x9, [x8, #0x18]
000000000025cf20	mov	x8, sp
000000000025cf24	blr	x9
000000000025cf28	ldr	d0, [sp, #0x18]
000000000025cf2c	ldr	d1, [sp, #0x8]
000000000025cf30	fsub	d0, d0, d1
000000000025cf34	ldp	x29, x30, [sp, #0x20]
000000000025cf38	add	sp, sp, #0x30
000000000025cf3c	ret
```

### `CwFontMeasurerBase::CwFontMeasurerBase(Font const&)`

- **符号原名**：`__ZN18CwFontMeasurerBaseC2ERK4Font`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：11 行

```asm
000000000025ced4	adrp	x8, 1082 ; 0x696000
000000000025ced8	add	x8, x8, #0x748
000000000025cedc	str	x8, [x0]
000000000025cee0	movi.2d	v0, #0000000000000000
000000000025cee4	stur	q0, [x0, #0x8]
000000000025cee8	stur	q0, [x0, #0x18]
000000000025ceec	ldr	q0, [x1]
000000000025cef0	ldr	x8, [x1, #0x10]
000000000025cef4	str	x8, [x0, #0x38]
000000000025cef8	stur	q0, [x0, #0x28]
000000000025cefc	ret
```

### `CwFontMeasurerBase::GetLineHeight() const`

- **符号原名**：`__ZNK18CwFontMeasurerBase13GetLineHeightEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
000000000025d2c0	ldp	d0, d1, [x0, #0x10]
000000000025d2c4	fadd	d0, d0, d1
000000000025d2c8	ldr	d1, [x0, #0x20]
000000000025d2cc	fadd	d0, d0, d1
000000000025d2d0	ret
```

