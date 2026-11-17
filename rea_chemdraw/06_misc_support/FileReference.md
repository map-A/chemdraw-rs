# 类反汇编规范：`FileReference`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：20

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `FileReference::FileReference(std::__1::basic_string<char16_t, std::__1::char_traits<char16_t>, std::__1::allocator<char16_t>> const&)` | 44 | Complex |
| `FileReference::FileReference()` | 12 | Medium |
| `FileReference::FileReference(FileReference const&)` | 57 | Complex |
| `FileReference::~FileReference()` | 25 | Medium |
| `FileReference::~FileReference()` | 1 | Trivial/Inline |
| `FileReference::~FileReference()` | 1 | Trivial/Inline |
| `FileReference::GetFilePath() const` | 2 | Trivial/Inline |
| `FileReference::GetFullPath() const` | 11 | Medium |
| `FileReference::GetUTF8FullPath() const` | 36 | Complex |
| `FileReference::GetUTF8Name() const` | 36 | Complex |
| `FileReference::GetUTF8NameWithoutExtension() const` | 36 | Complex |
| `FileReference::GetUTF8Extension() const` | 36 | Complex |
| `FileReference::IsReadOnly() const` | 88 | Complex |
| `FileReference::CanIWriteHere() const` | 8 | Medium |
| `FileReference::GetUTF8NamedSubItem(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 38 | Complex |
| `FileReference::PreLoadNLevels(unsigned int) const` | 1 | Trivial/Inline |
| `FileReference::SetMountServerVolumeWhenResolvingBookmark(bool)` | 2 | Trivial/Inline |
| `FileReference::SConvertStringToUniString(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 27 | Medium |
| `FileReference::SCreate(std::__1::basic_string<char16_t, std::__1::char_traits<char16_t>, std::__1::allocator<char16_t>>)` | 1 | Trivial/Inline |
| `FileReference::SGetTemporaryItemsFolder()` | 39 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `FileReference::IsReadOnly() const`

- **符号原名**：`__ZNK13FileReference10IsReadOnlyEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：88 行

```asm
0000000000341044	sub	sp, sp, #0x90
0000000000341048	stp	x22, x21, [sp, #0x60]
000000000034104c	stp	x20, x19, [sp, #0x70]
0000000000341050	stp	x29, x30, [sp, #0x80]
0000000000341054	add	x29, sp, #0x80
0000000000341058	mov	x20, x0
000000000034105c	ldr	x8, [x0]
0000000000341060	ldr	x8, [x8, #0x70]
0000000000341064	blr	x8
0000000000341068	tbz	w0, #0x0, 0x341084
000000000034106c	mov	w0, #0x1
0000000000341070	ldp	x29, x30, [sp, #0x80]
0000000000341074	ldp	x20, x19, [sp, #0x70]
0000000000341078	ldp	x22, x21, [sp, #0x60]
000000000034107c	add	sp, sp, #0x90
0000000000341080	ret
0000000000341084	mov	w0, #0x10
0000000000341088	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
000000000034108c	mov	x19, x0
0000000000341090	ldr	x8, [x20]
0000000000341094	ldr	x9, [x8, #0x18]
0000000000341098	add	x8, sp, #0x8
000000000034109c	mov	x0, x20
00000000003410a0	blr	x9
00000000003410a4	adrp	x2, 748 ; 0x62d000
00000000003410a8	add	x2, x2, #0x63 ; literal pool for: "The file \""
00000000003410ac	add	x0, sp, #0x8
00000000003410b0	mov	x1, #0x0
00000000003410b4	bl	0x5754dc ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6insertEmPKc
00000000003410b8	ldr	q0, [x0]
00000000003410bc	ldr	x8, [x0, #0x10]
00000000003410c0	str	x8, [sp, #0x30]
00000000003410c4	str	q0, [sp, #0x20]
00000000003410c8	stp	xzr, xzr, [x0, #0x8]
00000000003410cc	str	xzr, [x0]
00000000003410d0	adrp	x1, 748 ; 0x62d000
00000000003410d4	add	x1, x1, #0x6e ; literal pool for: "\" does not exist"
00000000003410d8	add	x0, sp, #0x20
00000000003410dc	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000003410e0	ldr	q0, [x0]
00000000003410e4	ldr	x8, [x0, #0x10]
00000000003410e8	str	x8, [sp, #0x50]
00000000003410ec	str	q0, [sp, #0x40]
00000000003410f0	stp	xzr, xzr, [x0, #0x8]
00000000003410f4	str	xzr, [x0]
00000000003410f8	mov	w21, #0x1
00000000003410fc	add	x1, sp, #0x40
0000000000341100	mov	x0, x19
0000000000341104	bl	0x5753f8 ; symbol stub for: __ZNSt13runtime_errorC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000341108	mov	w21, #0x0
000000000034110c	adrp	x1, 825 ; 0x67a000
0000000000341110	ldr	x1, [x1, #0x968] ; literal pool symbol address: __ZTISt13runtime_error
0000000000341114	adrp	x2, 825 ; 0x67a000
0000000000341118	ldr	x2, [x2, #0x2e8] ; literal pool symbol address: __ZNSt13runtime_errorD1Ev
000000000034111c	mov	x0, x19
0000000000341120	bl	0x575a58 ; symbol stub for: ___cxa_throw
0000000000341124	brk	#0x1
0000000000341128	mov	x20, x0
000000000034112c	ldrsb	w8, [sp, #0x57]
0000000000341130	tbz	w8, #0x1f, 0x341148
0000000000341134	ldr	x0, [sp, #0x40]
0000000000341138	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000034113c	b	0x341148
0000000000341140	mov	x20, x0
0000000000341144	mov	w21, #0x1
0000000000341148	ldrsb	w8, [sp, #0x37]
000000000034114c	tbz	w8, #0x1f, 0x341158
0000000000341150	ldr	x0, [sp, #0x20]
0000000000341154	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000341158	ldrsb	w8, [sp, #0x1f]
000000000034115c	tbz	w8, #0x1f, 0x341170
0000000000341160	ldr	x0, [sp, #0x8]
0000000000341164	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000341168	tbnz	w21, #0x0, 0x341194
000000000034116c	b	0x34119c
0000000000341170	cbnz	w21, 0x341194
0000000000341174	b	0x34119c
0000000000341178	mov	x20, x0
000000000034117c	ldrsb	w8, [sp, #0x1f]
0000000000341180	tbz	w8, #0x1f, 0x341194
0000000000341184	ldr	x0, [sp, #0x8]
0000000000341188	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000034118c	b	0x341194
0000000000341190	mov	x20, x0
0000000000341194	mov	x0, x19
0000000000341198	bl	0x575a10 ; symbol stub for: ___cxa_free_exception
000000000034119c	mov	x0, x20
00000000003411a0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `FileReference::FileReference(FileReference const&)`

- **符号原名**：`__ZN13FileReferenceC2ERKS_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：57 行

```asm
0000000000340c80	sub	sp, sp, #0x40
0000000000340c84	stp	x22, x21, [sp, #0x10]
0000000000340c88	stp	x20, x19, [sp, #0x20]
0000000000340c8c	stp	x29, x30, [sp, #0x30]
0000000000340c90	add	x29, sp, #0x30
0000000000340c94	mov	x21, x1
0000000000340c98	mov	x20, x0
0000000000340c9c	adrp	x8, 862 ; 0x69e000
0000000000340ca0	add	x8, x8, #0xee8
0000000000340ca4	str	x8, [x0]
0000000000340ca8	mov	x19, x0
0000000000340cac	str	xzr, [x19, #0x8]!
0000000000340cb0	stp	xzr, xzr, [x0, #0x10]
0000000000340cb4	ldr	x1, [x1, #0x8]
0000000000340cb8	ldr	x2, [x21, #0x10]
0000000000340cbc	sub	x8, x2, x1
0000000000340cc0	asr	x3, x8, #4
0000000000340cc4	mov	x0, x19
0000000000340cc8	bl	__ZNSt3__16vectorIN5boost10shared_ptrI16MacFileReferenceEENS_9allocatorIS4_EEE16__init_with_sizeB8ue170006IPS4_S9_EEvT_T0_m
0000000000340ccc	mov	x22, x20
0000000000340cd0	str	xzr, [x22, #0x20]!
0000000000340cd4	stp	xzr, xzr, [x22, #0x8]
0000000000340cd8	ldp	x1, x2, [x21, #0x20]
0000000000340cdc	sub	x8, x2, x1
0000000000340ce0	asr	x3, x8, #4
0000000000340ce4	mov	x0, x22
0000000000340ce8	bl	__ZNSt3__16vectorIN5boost10shared_ptrI16MacFileReferenceEENS_9allocatorIS4_EEE16__init_with_sizeB8ue170006IPS4_S9_EEvT_T0_m
0000000000340cec	add	x0, x20, #0x38
0000000000340cf0	ldrsb	w8, [x21, #0x4f]
0000000000340cf4	tbnz	w8, #0x1f, 0x340d10
0000000000340cf8	add	x8, x21, #0x38
0000000000340cfc	ldr	q0, [x8]
0000000000340d00	ldr	x8, [x8, #0x10]
0000000000340d04	str	x8, [x0, #0x10]
0000000000340d08	str	q0, [x0]
0000000000340d0c	b	0x340d18
0000000000340d10	ldp	x1, x2, [x21, #0x38]
0000000000340d14	bl	__ZNSt3__112basic_stringIDsNS_11char_traitsIDsEENS_9allocatorIDsEEE25__init_copy_ctor_externalEPKDsm
0000000000340d18	ldrb	w8, [x21, #0x50]
0000000000340d1c	strb	w8, [x20, #0x50]
0000000000340d20	mov	x0, x20
0000000000340d24	ldp	x29, x30, [sp, #0x30]
0000000000340d28	ldp	x20, x19, [sp, #0x20]
0000000000340d2c	ldp	x22, x21, [sp, #0x10]
0000000000340d30	add	sp, sp, #0x40
0000000000340d34	ret
0000000000340d38	mov	x20, x0
0000000000340d3c	str	x22, [sp, #0x8]
0000000000340d40	add	x0, sp, #0x8
0000000000340d44	bl	__ZNSt3__16vectorIN5boost10shared_ptrI16MacFileReferenceEENS_9allocatorIS4_EEE16__destroy_vectorclB8ue170006Ev
0000000000340d48	b	0x340d50
0000000000340d4c	mov	x20, x0
0000000000340d50	str	x19, [sp, #0x8]
0000000000340d54	add	x0, sp, #0x8
0000000000340d58	bl	__ZNSt3__16vectorIN5boost10shared_ptrI16MacFileReferenceEENS_9allocatorIS4_EEE16__destroy_vectorclB8ue170006Ev
0000000000340d5c	mov	x0, x20
0000000000340d60	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `FileReference::FileReference(std::__1::basic_string<char16_t, std::__1::char_traits<char16_t>, std::__1::allocator<char16_t>> const&)`

- **符号原名**：`__ZN13FileReferenceC2ERKNSt3__112basic_stringIDsNS0_11char_traitsIDsEENS0_9allocatorIDsEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：44 行

```asm
0000000000340ba0	sub	sp, sp, #0x40
0000000000340ba4	stp	x22, x21, [sp, #0x10]
0000000000340ba8	stp	x20, x19, [sp, #0x20]
0000000000340bac	stp	x29, x30, [sp, #0x30]
0000000000340bb0	add	x29, sp, #0x30
0000000000340bb4	mov	x19, x0
0000000000340bb8	adrp	x8, 862 ; 0x69e000
0000000000340bbc	add	x8, x8, #0xee8
0000000000340bc0	str	x8, [x0]
0000000000340bc4	movi.2d	v0, #0000000000000000
0000000000340bc8	mov	x20, x0
0000000000340bcc	str	q0, [x20, #0x8]!
0000000000340bd0	add	x0, x0, #0x38
0000000000340bd4	stur	q0, [x19, #0x18]
0000000000340bd8	stur	q0, [x19, #0x28]
0000000000340bdc	ldrsb	w8, [x1, #0x17]
0000000000340be0	tbnz	w8, #0x1f, 0x340bf8
0000000000340be4	ldr	q0, [x1]
0000000000340be8	ldr	x8, [x1, #0x10]
0000000000340bec	str	x8, [x0, #0x10]
0000000000340bf0	str	q0, [x0]
0000000000340bf4	b	0x340c04
0000000000340bf8	ldp	x8, x2, [x1]
0000000000340bfc	mov	x1, x8
0000000000340c00	bl	__ZNSt3__112basic_stringIDsNS_11char_traitsIDsEENS_9allocatorIDsEEE25__init_copy_ctor_externalEPKDsm
0000000000340c04	mov	w8, #0x1
0000000000340c08	strb	w8, [x19, #0x50]
0000000000340c0c	mov	x0, x19
0000000000340c10	ldp	x29, x30, [sp, #0x30]
0000000000340c14	ldp	x20, x19, [sp, #0x20]
0000000000340c18	ldp	x22, x21, [sp, #0x10]
0000000000340c1c	add	sp, sp, #0x40
0000000000340c20	ret
0000000000340c24	mov	x21, x20
0000000000340c28	mov	x20, x0
0000000000340c2c	add	x8, x19, #0x20
0000000000340c30	str	x8, [sp, #0x8]
0000000000340c34	add	x0, sp, #0x8
0000000000340c38	bl	__ZNSt3__16vectorIN5boost10shared_ptrI16MacFileReferenceEENS_9allocatorIS4_EEE16__destroy_vectorclB8ue170006Ev
0000000000340c3c	str	x21, [sp, #0x8]
0000000000340c40	add	x0, sp, #0x8
0000000000340c44	bl	__ZNSt3__16vectorIN5boost10shared_ptrI16MacFileReferenceEENS_9allocatorIS4_EEE16__destroy_vectorclB8ue170006Ev
0000000000340c48	mov	x0, x20
0000000000340c4c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `FileReference::SGetTemporaryItemsFolder()`

- **符号原名**：`__ZN13FileReference24SGetTemporaryItemsFolderEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：39 行

```asm
00000000003e19f0	sub	sp, sp, #0x40
00000000003e19f4	stp	x22, x21, [sp, #0x10]
00000000003e19f8	stp	x20, x19, [sp, #0x20]
00000000003e19fc	stp	x29, x30, [sp, #0x30]
00000000003e1a00	add	x29, sp, #0x30
00000000003e1a04	mov	x19, x8
00000000003e1a08	adrp	x8, 743 ; 0x6c8000
00000000003e1a0c	ldr	x21, [x8, #0x798] ; Objc class ref: bad class ref
00000000003e1a10	bl	0x5730d0 ; symbol stub for: _NSTemporaryDirectory
00000000003e1a14	mov	x29, x29
00000000003e1a18	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000003e1a1c	mov	x20, x0
00000000003e1a20	mov	x0, x21
00000000003e1a24	mov	x2, x20
00000000003e1a28	mov	w3, #0x1
00000000003e1a2c	bl	"_objc_msgSend$fileURLWithPath:isDirectory:"
00000000003e1a30	mov	x29, x29
00000000003e1a34	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000003e1a38	str	x0, [sp, #0x8]
00000000003e1a3c	mov	x0, x20
00000000003e1a40	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003e1a44	add	x0, sp, #0x8
00000000003e1a48	mov	x8, x19
00000000003e1a4c	bl	__ZN5boost11make_sharedI16MacFileReferenceJRU8__strongP5NSURLEEENS_6detail15sp_if_not_arrayIT_E4typeEDpOT0_
00000000003e1a50	ldr	x0, [sp, #0x8]
00000000003e1a54	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003e1a58	ldp	x29, x30, [sp, #0x30]
00000000003e1a5c	ldp	x20, x19, [sp, #0x20]
00000000003e1a60	ldp	x22, x21, [sp, #0x10]
00000000003e1a64	add	sp, sp, #0x40
00000000003e1a68	ret
00000000003e1a6c	mov	x19, x0
00000000003e1a70	ldr	x0, [sp, #0x8]
00000000003e1a74	b	0x3e1a80
00000000003e1a78	mov	x19, x0
00000000003e1a7c	mov	x0, x20
00000000003e1a80	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003e1a84	mov	x0, x19
00000000003e1a88	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `FileReference::GetUTF8NamedSubItem(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const`

- **符号原名**：`__ZNK13FileReference19GetUTF8NamedSubItemERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：38 行

```asm
00000000003411c4	sub	sp, sp, #0x60
00000000003411c8	stp	x20, x19, [sp, #0x40]
00000000003411cc	stp	x29, x30, [sp, #0x50]
00000000003411d0	add	x29, sp, #0x50
00000000003411d4	mov	x19, x0
00000000003411d8	mov	x20, x8
00000000003411dc	add	x0, sp, #0x8
00000000003411e0	bl	0x5734fc ; symbol stub for: __ZN10UTF8StringC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000003411e4	add	x8, sp, #0x28
00000000003411e8	add	x0, sp, #0x8
00000000003411ec	bl	0x5749fc ; symbol stub for: __ZNK10UTF8String16GetUnicodeStringEv
00000000003411f0	add	x0, sp, #0x8
00000000003411f4	bl	0x5739ac ; symbol stub for: __ZN14UTF8StringBaseD2Ev
00000000003411f8	ldr	x8, [x19]
00000000003411fc	ldr	x9, [x8, #0x88]
0000000000341200	add	x1, sp, #0x28
0000000000341204	mov	x8, x20
0000000000341208	mov	x0, x19
000000000034120c	blr	x9
0000000000341210	ldrsb	w8, [sp, #0x3f]
0000000000341214	tbz	w8, #0x1f, 0x341220
0000000000341218	ldr	x0, [sp, #0x28]
000000000034121c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000341220	ldp	x29, x30, [sp, #0x50]
0000000000341224	ldp	x20, x19, [sp, #0x40]
0000000000341228	add	sp, sp, #0x60
000000000034122c	ret
0000000000341230	mov	x19, x0
0000000000341234	ldrsb	w8, [sp, #0x3f]
0000000000341238	tbz	w8, #0x1f, 0x341254
000000000034123c	ldr	x0, [sp, #0x28]
0000000000341240	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000341244	b	0x341254
0000000000341248	mov	x19, x0
000000000034124c	add	x0, sp, #0x8
0000000000341250	bl	0x5739ac ; symbol stub for: __ZN14UTF8StringBaseD2Ev
0000000000341254	mov	x0, x19
0000000000341258	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `FileReference::GetUTF8FullPath() const`

- **符号原名**：`__ZNK13FileReference15GetUTF8FullPathEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：36 行

```asm
0000000000340e04	sub	sp, sp, #0x60
0000000000340e08	stp	x20, x19, [sp, #0x40]
0000000000340e0c	stp	x29, x30, [sp, #0x50]
0000000000340e10	add	x29, sp, #0x50
0000000000340e14	mov	x19, x8
0000000000340e18	ldr	x8, [x0]
0000000000340e1c	ldr	x9, [x8, #0x10]
0000000000340e20	add	x8, sp, #0x8
0000000000340e24	blr	x9
0000000000340e28	add	x0, sp, #0x20
0000000000340e2c	add	x1, sp, #0x8
0000000000340e30	bl	0x5734f0 ; symbol stub for: __ZN10UTF8StringC1ERKNSt3__112basic_stringIDsNS0_11char_traitsIDsEENS0_9allocatorIDsEEEE
0000000000340e34	add	x0, sp, #0x20
0000000000340e38	mov	x8, x19
0000000000340e3c	bl	0x574c00 ; symbol stub for: __ZNK14UTF8StringBase13GetUTF8StringEv
0000000000340e40	add	x0, sp, #0x20
0000000000340e44	bl	0x5739ac ; symbol stub for: __ZN14UTF8StringBaseD2Ev
0000000000340e48	ldrsb	w8, [sp, #0x1f]
0000000000340e4c	tbz	w8, #0x1f, 0x340e58
0000000000340e50	ldr	x0, [sp, #0x8]
0000000000340e54	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000340e58	ldp	x29, x30, [sp, #0x50]
0000000000340e5c	ldp	x20, x19, [sp, #0x40]
0000000000340e60	add	sp, sp, #0x60
0000000000340e64	ret
0000000000340e68	mov	x19, x0
0000000000340e6c	add	x0, sp, #0x20
0000000000340e70	bl	0x5739ac ; symbol stub for: __ZN14UTF8StringBaseD2Ev
0000000000340e74	b	0x340e7c
0000000000340e78	mov	x19, x0
0000000000340e7c	ldrsb	w8, [sp, #0x1f]
0000000000340e80	tbz	w8, #0x1f, 0x340e8c
0000000000340e84	ldr	x0, [sp, #0x8]
0000000000340e88	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000340e8c	mov	x0, x19
0000000000340e90	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `FileReference::GetUTF8Name() const`

- **符号原名**：`__ZNK13FileReference11GetUTF8NameEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：36 行

```asm
0000000000340e94	sub	sp, sp, #0x60
0000000000340e98	stp	x20, x19, [sp, #0x40]
0000000000340e9c	stp	x29, x30, [sp, #0x50]
0000000000340ea0	add	x29, sp, #0x50
0000000000340ea4	mov	x19, x8
0000000000340ea8	ldr	x8, [x0]
0000000000340eac	ldr	x9, [x8, #0x20]
0000000000340eb0	add	x8, sp, #0x8
0000000000340eb4	blr	x9
0000000000340eb8	add	x0, sp, #0x20
0000000000340ebc	add	x1, sp, #0x8
0000000000340ec0	bl	0x5734f0 ; symbol stub for: __ZN10UTF8StringC1ERKNSt3__112basic_stringIDsNS0_11char_traitsIDsEENS0_9allocatorIDsEEEE
0000000000340ec4	add	x0, sp, #0x20
0000000000340ec8	mov	x8, x19
0000000000340ecc	bl	0x574c00 ; symbol stub for: __ZNK14UTF8StringBase13GetUTF8StringEv
0000000000340ed0	add	x0, sp, #0x20
0000000000340ed4	bl	0x5739ac ; symbol stub for: __ZN14UTF8StringBaseD2Ev
0000000000340ed8	ldrsb	w8, [sp, #0x1f]
0000000000340edc	tbz	w8, #0x1f, 0x340ee8
0000000000340ee0	ldr	x0, [sp, #0x8]
0000000000340ee4	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000340ee8	ldp	x29, x30, [sp, #0x50]
0000000000340eec	ldp	x20, x19, [sp, #0x40]
0000000000340ef0	add	sp, sp, #0x60
0000000000340ef4	ret
0000000000340ef8	mov	x19, x0
0000000000340efc	add	x0, sp, #0x20
0000000000340f00	bl	0x5739ac ; symbol stub for: __ZN14UTF8StringBaseD2Ev
0000000000340f04	b	0x340f0c
0000000000340f08	mov	x19, x0
0000000000340f0c	ldrsb	w8, [sp, #0x1f]
0000000000340f10	tbz	w8, #0x1f, 0x340f1c
0000000000340f14	ldr	x0, [sp, #0x8]
0000000000340f18	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000340f1c	mov	x0, x19
0000000000340f20	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `FileReference::GetUTF8NameWithoutExtension() const`

- **符号原名**：`__ZNK13FileReference27GetUTF8NameWithoutExtensionEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：36 行

```asm
0000000000340f24	sub	sp, sp, #0x60
0000000000340f28	stp	x20, x19, [sp, #0x40]
0000000000340f2c	stp	x29, x30, [sp, #0x50]
0000000000340f30	add	x29, sp, #0x50
0000000000340f34	mov	x19, x8
0000000000340f38	ldr	x8, [x0]
0000000000340f3c	ldr	x9, [x8, #0x30]
0000000000340f40	add	x8, sp, #0x8
0000000000340f44	blr	x9
0000000000340f48	add	x0, sp, #0x20
0000000000340f4c	add	x1, sp, #0x8
0000000000340f50	bl	0x5734f0 ; symbol stub for: __ZN10UTF8StringC1ERKNSt3__112basic_stringIDsNS0_11char_traitsIDsEENS0_9allocatorIDsEEEE
0000000000340f54	add	x0, sp, #0x20
0000000000340f58	mov	x8, x19
0000000000340f5c	bl	0x574c00 ; symbol stub for: __ZNK14UTF8StringBase13GetUTF8StringEv
0000000000340f60	add	x0, sp, #0x20
0000000000340f64	bl	0x5739ac ; symbol stub for: __ZN14UTF8StringBaseD2Ev
0000000000340f68	ldrsb	w8, [sp, #0x1f]
0000000000340f6c	tbz	w8, #0x1f, 0x340f78
0000000000340f70	ldr	x0, [sp, #0x8]
0000000000340f74	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000340f78	ldp	x29, x30, [sp, #0x50]
0000000000340f7c	ldp	x20, x19, [sp, #0x40]
0000000000340f80	add	sp, sp, #0x60
0000000000340f84	ret
0000000000340f88	mov	x19, x0
0000000000340f8c	add	x0, sp, #0x20
0000000000340f90	bl	0x5739ac ; symbol stub for: __ZN14UTF8StringBaseD2Ev
0000000000340f94	b	0x340f9c
0000000000340f98	mov	x19, x0
0000000000340f9c	ldrsb	w8, [sp, #0x1f]
0000000000340fa0	tbz	w8, #0x1f, 0x340fac
0000000000340fa4	ldr	x0, [sp, #0x8]
0000000000340fa8	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000340fac	mov	x0, x19
0000000000340fb0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `FileReference::GetUTF8Extension() const`

- **符号原名**：`__ZNK13FileReference16GetUTF8ExtensionEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：36 行

```asm
0000000000340fb4	sub	sp, sp, #0x60
0000000000340fb8	stp	x20, x19, [sp, #0x40]
0000000000340fbc	stp	x29, x30, [sp, #0x50]
0000000000340fc0	add	x29, sp, #0x50
0000000000340fc4	mov	x19, x8
0000000000340fc8	ldr	x8, [x0]
0000000000340fcc	ldr	x9, [x8, #0x40]
0000000000340fd0	add	x8, sp, #0x8
0000000000340fd4	blr	x9
0000000000340fd8	add	x0, sp, #0x20
0000000000340fdc	add	x1, sp, #0x8
0000000000340fe0	bl	0x5734f0 ; symbol stub for: __ZN10UTF8StringC1ERKNSt3__112basic_stringIDsNS0_11char_traitsIDsEENS0_9allocatorIDsEEEE
0000000000340fe4	add	x0, sp, #0x20
0000000000340fe8	mov	x8, x19
0000000000340fec	bl	0x574c00 ; symbol stub for: __ZNK14UTF8StringBase13GetUTF8StringEv
0000000000340ff0	add	x0, sp, #0x20
0000000000340ff4	bl	0x5739ac ; symbol stub for: __ZN14UTF8StringBaseD2Ev
0000000000340ff8	ldrsb	w8, [sp, #0x1f]
0000000000340ffc	tbz	w8, #0x1f, 0x341008
0000000000341000	ldr	x0, [sp, #0x8]
0000000000341004	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000341008	ldp	x29, x30, [sp, #0x50]
000000000034100c	ldp	x20, x19, [sp, #0x40]
0000000000341010	add	sp, sp, #0x60
0000000000341014	ret
0000000000341018	mov	x19, x0
000000000034101c	add	x0, sp, #0x20
0000000000341020	bl	0x5739ac ; symbol stub for: __ZN14UTF8StringBaseD2Ev
0000000000341024	b	0x34102c
0000000000341028	mov	x19, x0
000000000034102c	ldrsb	w8, [sp, #0x1f]
0000000000341030	tbz	w8, #0x1f, 0x34103c
0000000000341034	ldr	x0, [sp, #0x8]
0000000000341038	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000034103c	mov	x0, x19
0000000000341040	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `FileReference::SConvertStringToUniString(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN13FileReference25SConvertStringToUniStringERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：27 行

```asm
00000000003e18d0	stp	x20, x19, [sp, #-0x20]!
00000000003e18d4	stp	x29, x30, [sp, #0x10]
00000000003e18d8	add	x29, sp, #0x10
00000000003e18dc	mov	x2, x0
00000000003e18e0	mov	x20, x8
00000000003e18e4	adrp	x8, 743 ; 0x6c8000
00000000003e18e8	ldr	x0, [x8, #0x778] ; Objc class ref: bad class ref
00000000003e18ec	bl	"_objc_msgSend$stringWithStdUTF8String:"
00000000003e18f0	mov	x29, x29
00000000003e18f4	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000003e18f8	mov	x19, x0
00000000003e18fc	cbz	x0, 0x3e1910
00000000003e1900	mov	x8, x20
00000000003e1904	mov	x0, x19
00000000003e1908	bl	_objc_msgSend$unicodeString
00000000003e190c	b	0x3e1918
00000000003e1910	stp	xzr, xzr, [x20]
00000000003e1914	str	xzr, [x20, #0x10]
00000000003e1918	mov	x0, x19
00000000003e191c	ldp	x29, x30, [sp, #0x10]
00000000003e1920	ldp	x20, x19, [sp], #0x20
00000000003e1924	b	0x575fd4 ; symbol stub for: _objc_release
00000000003e1928	mov	x20, x0
00000000003e192c	mov	x0, x19
00000000003e1930	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003e1934	mov	x0, x20
00000000003e1938	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `FileReference::~FileReference()`

- **符号原名**：`__ZN13FileReferenceD2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：25 行

```asm
0000000000340d64	sub	sp, sp, #0x30
0000000000340d68	stp	x20, x19, [sp, #0x10]
0000000000340d6c	stp	x29, x30, [sp, #0x20]
0000000000340d70	add	x29, sp, #0x20
0000000000340d74	mov	x19, x0
0000000000340d78	adrp	x8, 862 ; 0x69e000
0000000000340d7c	add	x8, x8, #0xee8
0000000000340d80	str	x8, [x0]
0000000000340d84	ldrsb	w8, [x0, #0x4f]
0000000000340d88	tbz	w8, #0x1f, 0x340d94
0000000000340d8c	ldr	x0, [x19, #0x38]
0000000000340d90	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000340d94	add	x8, x19, #0x20
0000000000340d98	str	x8, [sp, #0x8]
0000000000340d9c	add	x0, sp, #0x8
0000000000340da0	bl	__ZNSt3__16vectorIN5boost10shared_ptrI16MacFileReferenceEENS_9allocatorIS4_EEE16__destroy_vectorclB8ue170006Ev
0000000000340da4	add	x8, x19, #0x8
0000000000340da8	str	x8, [sp, #0x8]
0000000000340dac	add	x0, sp, #0x8
0000000000340db0	bl	__ZNSt3__16vectorIN5boost10shared_ptrI16MacFileReferenceEENS_9allocatorIS4_EEE16__destroy_vectorclB8ue170006Ev
0000000000340db4	mov	x0, x19
0000000000340db8	ldp	x29, x30, [sp, #0x20]
0000000000340dbc	ldp	x20, x19, [sp, #0x10]
0000000000340dc0	add	sp, sp, #0x30
0000000000340dc4	ret
```

### `FileReference::FileReference()`

- **符号原名**：`__ZN13FileReferenceC2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：12 行

```asm
0000000000340c50	adrp	x8, 862 ; 0x69e000
0000000000340c54	add	x8, x8, #0xee8
0000000000340c58	str	x8, [x0]
0000000000340c5c	movi.2d	v0, #0000000000000000
0000000000340c60	stur	q0, [x0, #0x8]
0000000000340c64	stur	q0, [x0, #0x18]
0000000000340c68	stur	q0, [x0, #0x28]
0000000000340c6c	stur	q0, [x0, #0x38]
0000000000340c70	str	xzr, [x0, #0x48]
0000000000340c74	mov	w8, #0x1
0000000000340c78	strb	w8, [x0, #0x50]
0000000000340c7c	ret
```

### `FileReference::GetFullPath() const`

- **符号原名**：`__ZNK13FileReference11GetFullPathEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：11 行

```asm
0000000000340dd8	ldrsb	w9, [x0, #0x4f]
0000000000340ddc	tbnz	w9, #0x1f, 0x340df8
0000000000340de0	add	x9, x0, #0x38
0000000000340de4	ldr	q0, [x9]
0000000000340de8	str	q0, [x8]
0000000000340dec	ldr	x9, [x9, #0x10]
0000000000340df0	str	x9, [x8, #0x10]
0000000000340df4	ret
0000000000340df8	ldp	x1, x2, [x0, #0x38]
0000000000340dfc	mov	x0, x8
0000000000340e00	b	__ZNSt3__112basic_stringIDsNS_11char_traitsIDsEENS_9allocatorIDsEEE25__init_copy_ctor_externalEPKDsm
```

### `FileReference::CanIWriteHere() const`

- **符号原名**：`__ZNK13FileReference13CanIWriteHereEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：8 行

```asm
00000000003411a4	stp	x29, x30, [sp, #-0x10]!
00000000003411a8	mov	x29, sp
00000000003411ac	ldr	x8, [x0]
00000000003411b0	ldr	x8, [x8, #0x78]
00000000003411b4	blr	x8
00000000003411b8	eor	w0, w0, #0x1
00000000003411bc	ldp	x29, x30, [sp], #0x10
00000000003411c0	ret
```

