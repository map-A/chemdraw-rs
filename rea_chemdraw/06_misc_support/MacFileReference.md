# 类反汇编规范：`MacFileReference`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：57

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `MacFileReference::SGetExecutableBundle()` | 1 | Trivial/Inline |
| `MacFileReference::SGetContents(boost::shared_ptr<MacFileReference> const&)` | 28 | Medium |
| `MacFileReference::GetNSURL(bool) const` | 39 | Complex |
| `MacFileReference::SGetNSURL(boost::shared_ptr<MacFileReference> const&, bool)` | 3 | Trivial/Inline |
| `MacFileReference::SCreateCFURL(boost::shared_ptr<MacFileReference> const&, bool)` | 9 | Medium |
| `MacFileReference::CreateCFURL(bool) const` | 7 | Medium |
| `MacFileReference::GetApplicationSupportDirectory(bool)` | 43 | Complex |
| `MacFileReference::MacFileReference()` | 10 | Medium |
| `MacFileReference::MacFileReference()` | 10 | Medium |
| `MacFileReference::MacFileReference(__CFURL const*)` | 47 | Complex |
| `MacFileReference::MacFileReference(__CFURL const*)` | 1 | Trivial/Inline |
| `MacFileReference::MacFileReference(std::__1::basic_string<char16_t, std::__1::char_traits<char16_t>, std::__1::allocator<char16_t>> const&)` | 66 | Complex |
| `MacFileReference::MacFileReference(std::__1::basic_string<char16_t, std::__1::char_traits<char16_t>, std::__1::allocator<char16_t>> const&)` | 1 | Trivial/Inline |
| `MacFileReference::MacFileReference(NSURL*)` | 54 | Complex |
| `MacFileReference::MacFileReference(NSURL*)` | 1 | Trivial/Inline |
| `MacFileReference::MacFileReference(MacFileReference const&)` | 21 | Medium |
| `MacFileReference::MacFileReference(MacFileReference const&)` | 1 | Trivial/Inline |
| `MacFileReference::MacFileReference(__CFData const*)` | 64 | Complex |
| `MacFileReference::GetFilePathFromBookmark() const` | 62 | Complex |
| `MacFileReference::MacFileReference(__CFData const*)` | 1 | Trivial/Inline |
| `MacFileReference::~MacFileReference()` | 21 | Medium |
| `MacFileReference::~MacFileReference()` | 1 | Trivial/Inline |
| `MacFileReference::~MacFileReference()` | 5 | Medium |
| `MacFileReference::UpdateURLFromBookmark() const` | 82 | Complex |
| `MacFileReference::IsDirectory() const` | 23 | Medium |
| `MacFileReference::GetResourceValue(NSString*) const` | 74 | Complex |
| `MacFileReference::ActuallyExists() const` | 22 | Medium |
| `MacFileReference::CanIWriteHere() const` | 27 | Medium |
| `MacFileReference::IsReadOnly() const` | 53 | Complex |
| `MacFileReference::HasExtension(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 48 | Complex |
| `MacFileReference::HasName(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 56 | Complex |
| `MacFileReference::ResolveAlias() const` | 48 | Complex |
| `MacFileReference::GetSubfiles(std::__1::vector<boost::shared_ptr<MacFileReference>, std::__1::allocator<boost::shared_ptr<MacFileReference>>>&) const` | 20 | Medium |
| `MacFileReference::FillSubItemArrays() const` | 189 | Complex |
| `MacFileReference::GetSubfolders(std::__1::vector<boost::shared_ptr<MacFileReference>, std::__1::allocator<boost::shared_ptr<MacFileReference>>>&) const` | 20 | Medium |
| `MacFileReference::PreLoadNLevels(unsigned int) const` | 45 | Complex |
| `MacFileReference::GetCachedSubItem(std::__1::basic_string<char16_t, std::__1::char_traits<char16_t>, std::__1::allocator<char16_t>> const&) const` | 134 | Complex |
| `MacFileReference::GetNamedSubItem(std::__1::basic_string<char16_t, std::__1::char_traits<char16_t>, std::__1::allocator<char16_t>> const&) const` | 27 | Medium |
| `MacFileReference::GetNamedSubItem(NSString*) const` | 104 | Complex |
| `MacFileReference::GetParentFileRefPtr() const` | 33 | Complex |
| `MacFileReference::GetName() const` | 24 | Medium |
| `MacFileReference::GetNSStringName() const` | 30 | Medium |
| `MacFileReference::GetUTF8Name() const` | 24 | Medium |
| `MacFileReference::GetNameWithoutExtension() const` | 36 | Complex |
| `MacFileReference::GetUTF8NameWithoutExtension() const` | 36 | Complex |
| `MacFileReference::GetExtension() const` | 24 | Medium |
| `MacFileReference::GetNSStringExtension() const` | 30 | Medium |
| `MacFileReference::GetUTF8Extension() const` | 24 | Medium |
| `MacFileReference::GetURL() const` | 69 | Complex |
| `MacFileReference::GetFullPath() const` | 24 | Medium |
| `MacFileReference::GetNSStringFullPath() const` | 30 | Medium |
| `MacFileReference::GetUTF8FullPath() const` | 24 | Medium |
| `MacFileReference::operator=(MacFileReference const&)` | 32 | Medium |
| `MacFileReference::operator==(MacFileReference const&) const` | 60 | Complex |
| `MacFileReference::operator<(MacFileReference const&) const` | 37 | Complex |
| `MacFileReference::RemoveAllCachedResourceValues()` | 18 | Medium |
| `MacFileReference::CreateBookmark() const` | 34 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `MacFileReference::FillSubItemArrays() const`

- **符号原名**：`__ZNK16MacFileReference17FillSubItemArraysEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：189 行

```asm
00000000003e2a10	sub	sp, sp, #0x160
00000000003e2a14	stp	x28, x27, [sp, #0x100]
00000000003e2a18	stp	x26, x25, [sp, #0x110]
00000000003e2a1c	stp	x24, x23, [sp, #0x120]
00000000003e2a20	stp	x22, x21, [sp, #0x130]
00000000003e2a24	stp	x20, x19, [sp, #0x140]
00000000003e2a28	stp	x29, x30, [sp, #0x150]
00000000003e2a2c	add	x29, sp, #0x150
00000000003e2a30	adrp	x8, 664 ; 0x67a000
00000000003e2a34	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
00000000003e2a38	ldr	x8, [x8]
00000000003e2a3c	stur	x8, [x29, #-0x60]
00000000003e2a40	ldrb	w8, [x0, #0x51]
00000000003e2a44	cbnz	w8, 0x3e2c5c
00000000003e2a48	mov	x20, x0
00000000003e2a4c	mov	w8, #0x1
00000000003e2a50	strb	w8, [x0, #0x51]
00000000003e2a54	ldr	x8, [x0]
00000000003e2a58	ldr	x8, [x8, #0x68]
00000000003e2a5c	blr	x8
00000000003e2a60	cbz	w0, 0x3e2c5c
00000000003e2a64	adrp	x8, 742 ; 0x6c8000
00000000003e2a68	ldr	x0, [x8, #0x7c8] ; Objc class ref: bad class ref
00000000003e2a6c	bl	_objc_msgSend$defaultManager
00000000003e2a70	mov	x29, x29
00000000003e2a74	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000003e2a78	mov	x19, x0
00000000003e2a7c	mov	x0, x20
00000000003e2a80	mov	w1, #0x0
00000000003e2a84	str	x19, [sp, #0x8]
00000000003e2a88	bl	__ZNK16MacFileReference8GetNSURLEb
00000000003e2a8c	mov	x29, x29
00000000003e2a90	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000003e2a94	mov	x22, x0
00000000003e2a98	adrp	x8, 742 ; 0x6c8000
00000000003e2a9c	ldr	x0, [x8, #0x7d0] ; Objc class ref: bad class ref
00000000003e2aa0	bl	_objc_msgSend$array
00000000003e2aa4	mov	x29, x29
00000000003e2aa8	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000003e2aac	mov	x23, x0
00000000003e2ab0	mov	x0, x19
00000000003e2ab4	mov	x2, x22
00000000003e2ab8	mov	x3, x23
00000000003e2abc	mov	x4, #0x0
00000000003e2ac0	mov	x5, #0x0
00000000003e2ac4	bl	"_objc_msgSend$contentsOfDirectoryAtURL:includingPropertiesForKeys:options:error:"
00000000003e2ac8	mov	x29, x29
00000000003e2acc	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000003e2ad0	mov	x21, x0
00000000003e2ad4	mov	x0, x23
00000000003e2ad8	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003e2adc	mov	x0, x22
00000000003e2ae0	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003e2ae4	adrp	x2, 707 ; 0x6a5000
00000000003e2ae8	add	x2, x2, #0x1e8
00000000003e2aec	mov	x0, x21
00000000003e2af0	bl	"_objc_msgSend$sortedArrayUsingComparator:"
00000000003e2af4	mov	x29, x29
00000000003e2af8	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000003e2afc	mov	x22, x0
00000000003e2b00	mov	x0, x21
00000000003e2b04	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003e2b08	movi.2d	v0, #0000000000000000
00000000003e2b0c	stp	q0, q0, [sp, #0x20]
00000000003e2b10	stp	q0, q0, [sp, #0x40]
00000000003e2b14	mov	x0, x22
00000000003e2b18	bl	0x575fe0 ; symbol stub for: _objc_retain
00000000003e2b1c	mov	x21, x0
00000000003e2b20	add	x2, sp, #0x20
00000000003e2b24	add	x3, sp, #0x70
00000000003e2b28	mov	w4, #0x10
00000000003e2b2c	bl	"_objc_msgSend$countByEnumeratingWithState:objects:count:"
00000000003e2b30	mov	x23, x0
00000000003e2b34	cbz	x0, 0x3e2c44
00000000003e2b38	ldr	x8, [sp, #0x30]
00000000003e2b3c	add	x24, x20, #0x28
00000000003e2b40	add	x25, x20, #0x20
00000000003e2b44	add	x9, sp, #0x10
00000000003e2b48	ldr	x26, [x8]
00000000003e2b4c	add	x22, x9, #0x8
00000000003e2b50	add	x27, x20, #0x10
00000000003e2b54	add	x28, x20, #0x8
00000000003e2b58	mov	x19, #0x0
00000000003e2b5c	ldr	x8, [sp, #0x30]
00000000003e2b60	ldr	x8, [x8]
00000000003e2b64	cmp	x8, x26
00000000003e2b68	b.eq	0x3e2b74
00000000003e2b6c	mov	x0, x21
00000000003e2b70	bl	0x575f5c ; symbol stub for: _objc_enumerationMutation
00000000003e2b74	ldr	x8, [sp, #0x28]
00000000003e2b78	ldr	x8, [x8, x19, lsl #3]
00000000003e2b7c	str	x8, [sp, #0x68]
00000000003e2b80	add	x8, sp, #0x10
00000000003e2b84	add	x0, sp, #0x68
00000000003e2b88	bl	__ZN5boost11make_sharedI16MacFileReferenceJRU8__strongKP5NSURLEEENS_6detail15sp_if_not_arrayIT_E4typeEDpOT0_
00000000003e2b8c	ldr	x0, [sp, #0x10]
00000000003e2b90	ldr	x8, [x0]
00000000003e2b94	ldr	x8, [x8, #0x68]
00000000003e2b98	blr	x8
00000000003e2b9c	cbz	w0, 0x3e2bcc
00000000003e2ba0	ldp	x8, x9, [x20, #0x10]
00000000003e2ba4	mov	x0, x28
00000000003e2ba8	cmp	x8, x9
00000000003e2bac	b.eq	0x3e2c0c
00000000003e2bb0	ldr	x9, [sp, #0x10]
00000000003e2bb4	str	x9, [x8]
00000000003e2bb8	ldr	x9, [sp, #0x18]
00000000003e2bbc	str	x9, [x8, #0x8]
00000000003e2bc0	mov	x10, x27
00000000003e2bc4	cbnz	x9, 0x3e2bf4
00000000003e2bc8	b	0x3e2c00
00000000003e2bcc	ldp	x8, x9, [x20, #0x28]
00000000003e2bd0	mov	x0, x25
00000000003e2bd4	cmp	x8, x9
00000000003e2bd8	b.eq	0x3e2c0c
00000000003e2bdc	ldr	x9, [sp, #0x10]
00000000003e2be0	str	x9, [x8]
00000000003e2be4	ldr	x9, [sp, #0x18]
00000000003e2be8	str	x9, [x8, #0x8]
00000000003e2bec	mov	x10, x24
00000000003e2bf0	cbz	x9, 0x3e2c00
00000000003e2bf4	add	x9, x9, #0x8
00000000003e2bf8	mov	w11, #0x1
00000000003e2bfc	ldadd	w11, w9, [x9]
00000000003e2c00	add	x8, x8, #0x10
00000000003e2c04	str	x8, [x10]
00000000003e2c08	b	0x3e2c14
00000000003e2c0c	add	x1, sp, #0x10
00000000003e2c10	bl	__ZNSt3__16vectorIN5boost10shared_ptrI16MacFileReferenceEENS_9allocatorIS4_EEE21__push_back_slow_pathIRKS4_EEvOT_
00000000003e2c14	mov	x0, x22
00000000003e2c18	bl	__ZN5boost6detail12shared_countD2Ev
00000000003e2c1c	add	x19, x19, #0x1
00000000003e2c20	cmp	x23, x19
00000000003e2c24	b.ne	0x3e2b5c
00000000003e2c28	add	x2, sp, #0x20
00000000003e2c2c	add	x3, sp, #0x70
00000000003e2c30	mov	x0, x21
00000000003e2c34	mov	w4, #0x10
00000000003e2c38	bl	"_objc_msgSend$countByEnumeratingWithState:objects:count:"
00000000003e2c3c	mov	x23, x0
00000000003e2c40	cbnz	x0, 0x3e2b58
00000000003e2c44	mov	x0, x21
00000000003e2c48	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003e2c4c	mov	x0, x21
00000000003e2c50	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003e2c54	ldr	x0, [sp, #0x8]
00000000003e2c58	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003e2c5c	ldur	x8, [x29, #-0x60]
00000000003e2c60	adrp	x9, 664 ; 0x67a000
00000000003e2c64	ldr	x9, [x9, #0xd70] ; literal pool symbol address: ___stack_chk_guard
00000000003e2c68	ldr	x9, [x9]
00000000003e2c6c	cmp	x9, x8
00000000003e2c70	b.ne	0x3e2c94
00000000003e2c74	ldp	x29, x30, [sp, #0x150]
00000000003e2c78	ldp	x20, x19, [sp, #0x140]
00000000003e2c7c	ldp	x22, x21, [sp, #0x130]
00000000003e2c80	ldp	x24, x23, [sp, #0x120]
00000000003e2c84	ldp	x26, x25, [sp, #0x110]
00000000003e2c88	ldp	x28, x27, [sp, #0x100]
00000000003e2c8c	add	sp, sp, #0x160
00000000003e2c90	ret
00000000003e2c94	bl	0x575ac4 ; symbol stub for: ___stack_chk_fail
00000000003e2c98	b	0x3e2cd0
00000000003e2c9c	mov	x20, x0
00000000003e2ca0	b	0x3e2cec
00000000003e2ca4	mov	x20, x0
00000000003e2ca8	mov	x0, x23
00000000003e2cac	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003e2cb0	b	0x3e2cb8
00000000003e2cb4	mov	x20, x0
00000000003e2cb8	mov	x0, x22
00000000003e2cbc	b	0x3e2cf0
00000000003e2cc0	mov	x20, x0
00000000003e2cc4	b	0x3e2cf4
00000000003e2cc8	b	0x3e2cd0
00000000003e2ccc	b	0x3e2cd0
00000000003e2cd0	mov	x20, x0
00000000003e2cd4	b	0x3e2ce4
00000000003e2cd8	mov	x20, x0
00000000003e2cdc	mov	x0, x22
00000000003e2ce0	bl	__ZN5boost6detail12shared_countD2Ev
00000000003e2ce4	mov	x0, x21
00000000003e2ce8	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003e2cec	mov	x0, x21
00000000003e2cf0	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003e2cf4	ldr	x0, [sp, #0x8]
00000000003e2cf8	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003e2cfc	mov	x0, x20
00000000003e2d00	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `MacFileReference::GetCachedSubItem(std::__1::basic_string<char16_t, std::__1::char_traits<char16_t>, std::__1::allocator<char16_t>> const&) const`

- **符号原名**：`__ZNK16MacFileReference16GetCachedSubItemERKNSt3__112basic_stringIDsNS0_11char_traitsIDsEENS0_9allocatorIDsEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：134 行

```asm
00000000003e2e08	sub	sp, sp, #0x70
00000000003e2e0c	stp	x26, x25, [sp, #0x20]
00000000003e2e10	stp	x24, x23, [sp, #0x30]
00000000003e2e14	stp	x22, x21, [sp, #0x40]
00000000003e2e18	stp	x20, x19, [sp, #0x50]
00000000003e2e1c	stp	x29, x30, [sp, #0x60]
00000000003e2e20	add	x29, sp, #0x60
00000000003e2e24	mov	x19, x8
00000000003e2e28	stp	xzr, xzr, [x8]
00000000003e2e2c	ldp	x8, x9, [x0, #0x8]
00000000003e2e30	ldp	x22, x23, [x0, #0x20]
00000000003e2e34	cmp	x8, x9
00000000003e2e38	ccmp	x22, x23, #0x0, eq
00000000003e2e3c	b.eq	0x3e2fec
00000000003e2e40	mov	x20, x1
00000000003e2e44	mov	x21, x0
00000000003e2e48	cmp	x22, x23
00000000003e2e4c	b.eq	0x3e2f1c
00000000003e2e50	add	x24, sp, #0x8
00000000003e2e54	ldr	x0, [x22]
00000000003e2e58	ldr	x8, [x0]
00000000003e2e5c	ldr	x9, [x8, #0x20]
00000000003e2e60	add	x8, sp, #0x8
00000000003e2e64	blr	x9
00000000003e2e68	ldrb	w9, [sp, #0x1f]
00000000003e2e6c	sxtb	w8, w9
00000000003e2e70	ldr	x10, [sp, #0x10]
00000000003e2e74	cmp	w8, #0x0
00000000003e2e78	csel	x11, x10, x9, lt
00000000003e2e7c	ldrb	w10, [x20, #0x17]
00000000003e2e80	sxtb	w9, w10
00000000003e2e84	ldr	x12, [x20, #0x8]
00000000003e2e88	cmp	w9, #0x0
00000000003e2e8c	csel	x10, x12, x10, lt
00000000003e2e90	cmp	x11, x10
00000000003e2e94	b.ne	0x3e2ed8
00000000003e2e98	cbz	x11, 0x3e2efc
00000000003e2e9c	ldr	x10, [x20]
00000000003e2ea0	cmp	w9, #0x0
00000000003e2ea4	csel	x9, x10, x20, lt
00000000003e2ea8	ldr	x10, [sp, #0x8]
00000000003e2eac	cmp	w8, #0x0
00000000003e2eb0	csel	x10, x10, x24, lt
00000000003e2eb4	sub	x11, x11, #0x1
00000000003e2eb8	ldrh	w12, [x10], #0x2
00000000003e2ebc	ldrh	w13, [x9], #0x2
00000000003e2ec0	cmp	w13, w12
00000000003e2ec4	cset	w25, eq
00000000003e2ec8	ccmp	x11, #0x0, #0x4, eq
00000000003e2ecc	sub	x11, x11, #0x1
00000000003e2ed0	b.ne	0x3e2eb8
00000000003e2ed4	b	0x3e2edc
00000000003e2ed8	mov	w25, #0x0
00000000003e2edc	tbz	w8, #0x1f, 0x3e2ee8
00000000003e2ee0	ldr	x0, [sp, #0x8]
00000000003e2ee4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003e2ee8	tbnz	w25, #0x0, 0x3e2f08
00000000003e2eec	add	x22, x22, #0x10
00000000003e2ef0	cmp	x22, x23
00000000003e2ef4	b.ne	0x3e2e54
00000000003e2ef8	b	0x3e2f1c
00000000003e2efc	mov	w25, #0x1
00000000003e2f00	tbz	w8, #0x1f, 0x3e2ee8
00000000003e2f04	b	0x3e2ee0
00000000003e2f08	mov	x0, x19
00000000003e2f0c	mov	x1, x22
00000000003e2f10	bl	__ZN5boost10shared_ptrI16MacFileReferenceEaSERKS2_
00000000003e2f14	ldr	x8, [x19]
00000000003e2f18	cbnz	x8, 0x3e2fec
00000000003e2f1c	ldp	x22, x21, [x21, #0x8]
00000000003e2f20	cmp	x22, x21
00000000003e2f24	b.eq	0x3e2fec
00000000003e2f28	add	x23, sp, #0x8
00000000003e2f2c	ldr	x0, [x22]
00000000003e2f30	ldr	x8, [x0]
00000000003e2f34	ldr	x9, [x8, #0x20]
00000000003e2f38	add	x8, sp, #0x8
00000000003e2f3c	blr	x9
00000000003e2f40	ldrb	w9, [sp, #0x1f]
00000000003e2f44	sxtb	w8, w9
00000000003e2f48	ldr	x10, [sp, #0x10]
00000000003e2f4c	cmp	w8, #0x0
00000000003e2f50	csel	x11, x10, x9, lt
00000000003e2f54	ldrb	w10, [x20, #0x17]
00000000003e2f58	sxtb	w9, w10
00000000003e2f5c	ldr	x12, [x20, #0x8]
00000000003e2f60	cmp	w9, #0x0
00000000003e2f64	csel	x10, x12, x10, lt
00000000003e2f68	cmp	x11, x10
00000000003e2f6c	b.ne	0x3e2fb0
00000000003e2f70	cbz	x11, 0x3e2fd4
00000000003e2f74	ldr	x10, [x20]
00000000003e2f78	cmp	w9, #0x0
00000000003e2f7c	csel	x9, x10, x20, lt
00000000003e2f80	ldr	x10, [sp, #0x8]
00000000003e2f84	cmp	w8, #0x0
00000000003e2f88	csel	x10, x10, x23, lt
00000000003e2f8c	sub	x11, x11, #0x1
00000000003e2f90	ldrh	w12, [x10], #0x2
00000000003e2f94	ldrh	w13, [x9], #0x2
00000000003e2f98	cmp	w13, w12
00000000003e2f9c	cset	w24, eq
00000000003e2fa0	ccmp	x11, #0x0, #0x4, eq
00000000003e2fa4	sub	x11, x11, #0x1
00000000003e2fa8	b.ne	0x3e2f90
00000000003e2fac	b	0x3e2fb4
00000000003e2fb0	mov	w24, #0x0
00000000003e2fb4	tbz	w8, #0x1f, 0x3e2fc0
00000000003e2fb8	ldr	x0, [sp, #0x8]
00000000003e2fbc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003e2fc0	cbnz	w24, 0x3e2fe0
00000000003e2fc4	add	x22, x22, #0x10
00000000003e2fc8	cmp	x22, x21
00000000003e2fcc	b.ne	0x3e2f2c
00000000003e2fd0	b	0x3e2fec
00000000003e2fd4	mov	w24, #0x1
00000000003e2fd8	tbz	w8, #0x1f, 0x3e2fc0
00000000003e2fdc	b	0x3e2fb8
00000000003e2fe0	mov	x0, x19
00000000003e2fe4	mov	x1, x22
00000000003e2fe8	bl	__ZN5boost10shared_ptrI16MacFileReferenceEaSERKS2_
00000000003e2fec	ldp	x29, x30, [sp, #0x60]
00000000003e2ff0	ldp	x20, x19, [sp, #0x50]
00000000003e2ff4	ldp	x22, x21, [sp, #0x40]
00000000003e2ff8	ldp	x24, x23, [sp, #0x30]
00000000003e2ffc	ldp	x26, x25, [sp, #0x20]
00000000003e3000	add	sp, sp, #0x70
00000000003e3004	ret
00000000003e3008	b	0x3e300c
00000000003e300c	mov	x20, x0
00000000003e3010	add	x0, x19, #0x8
00000000003e3014	bl	__ZN5boost6detail12shared_countD2Ev
00000000003e3018	mov	x0, x20
00000000003e301c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `MacFileReference::GetNamedSubItem(NSString*) const`

- **符号原名**：`__ZNK16MacFileReference15GetNamedSubItemEP8NSString`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：104 行

```asm
00000000003e31fc	sub	sp, sp, #0x70
00000000003e3200	stp	x22, x21, [sp, #0x40]
00000000003e3204	stp	x20, x19, [sp, #0x50]
00000000003e3208	stp	x29, x30, [sp, #0x60]
00000000003e320c	add	x29, sp, #0x60
00000000003e3210	mov	x21, x0
00000000003e3214	mov	x20, x8
00000000003e3218	mov	x0, x1
00000000003e321c	bl	0x575fe0 ; symbol stub for: _objc_retain
00000000003e3220	mov	x19, x0
00000000003e3224	stp	xzr, xzr, [x20]
00000000003e3228	mov	x0, x21
00000000003e322c	mov	w1, #0x0
00000000003e3230	bl	__ZNK16MacFileReference8GetNSURLEb
00000000003e3234	mov	x29, x29
00000000003e3238	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000003e323c	mov	x22, x0
00000000003e3240	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003e3244	cbz	x22, 0x3e32c0
00000000003e3248	mov	x0, x21
00000000003e324c	mov	w1, #0x0
00000000003e3250	bl	__ZNK16MacFileReference8GetNSURLEb
00000000003e3254	mov	x29, x29
00000000003e3258	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000003e325c	mov	x21, x0
00000000003e3260	mov	x2, x19
00000000003e3264	bl	"_objc_msgSend$URLByAppendingPathComponent:"
00000000003e3268	mov	x29, x29
00000000003e326c	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000003e3270	str	x0, [sp, #0x20]
00000000003e3274	mov	x0, x21
00000000003e3278	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003e327c	add	x21, sp, #0x30
00000000003e3280	add	x8, sp, #0x30
00000000003e3284	add	x0, sp, #0x20
00000000003e3288	bl	__ZN5boost11make_sharedI16MacFileReferenceJRU8__strongP5NSURLEEENS_6detail15sp_if_not_arrayIT_E4typeEDpOT0_
00000000003e328c	add	x8, sp, #0x8
00000000003e3290	add	x0, x8, #0x8
00000000003e3294	add	x21, x21, #0x8
00000000003e3298	ldp	x8, x9, [sp, #0x30]
00000000003e329c	stp	xzr, xzr, [sp, #0x30]
00000000003e32a0	stp	xzr, xzr, [sp, #0x8]
00000000003e32a4	stp	x8, x9, [x20]
00000000003e32a8	bl	__ZN5boost6detail12shared_countD2Ev
00000000003e32ac	mov	x0, x21
00000000003e32b0	bl	__ZN5boost6detail12shared_countD2Ev
00000000003e32b4	ldr	x0, [sp, #0x20]
00000000003e32b8	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003e32bc	b	0x3e3324
00000000003e32c0	cbz	x19, 0x3e32d4
00000000003e32c4	add	x8, sp, #0x8
00000000003e32c8	mov	x0, x19
00000000003e32cc	bl	_objc_msgSend$unicodeString
00000000003e32d0	b	0x3e32dc
00000000003e32d4	stp	xzr, xzr, [sp, #0x8]
00000000003e32d8	str	xzr, [sp, #0x18]
00000000003e32dc	add	x21, sp, #0x20
00000000003e32e0	add	x8, sp, #0x20
00000000003e32e4	add	x0, sp, #0x8
00000000003e32e8	bl	__ZN5boost11make_sharedI16MacFileReferenceJNSt3__112basic_stringIDsNS2_11char_traitsIDsEENS2_9allocatorIDsEEEEEEENS_6detail15sp_if_not_arrayIT_E4typeEDpOT0_
00000000003e32ec	add	x8, sp, #0x30
00000000003e32f0	add	x0, x8, #0x8
00000000003e32f4	add	x21, x21, #0x8
00000000003e32f8	ldp	x8, x9, [sp, #0x20]
00000000003e32fc	stp	xzr, xzr, [sp, #0x20]
00000000003e3300	stp	xzr, xzr, [sp, #0x30]
00000000003e3304	stp	x8, x9, [x20]
00000000003e3308	bl	__ZN5boost6detail12shared_countD2Ev
00000000003e330c	mov	x0, x21
00000000003e3310	bl	__ZN5boost6detail12shared_countD2Ev
00000000003e3314	ldrsb	w8, [sp, #0x1f]
00000000003e3318	tbz	w8, #0x1f, 0x3e3324
00000000003e331c	ldr	x0, [sp, #0x8]
00000000003e3320	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003e3324	mov	x0, x19
00000000003e3328	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003e332c	ldp	x29, x30, [sp, #0x60]
00000000003e3330	ldp	x20, x19, [sp, #0x50]
00000000003e3334	ldp	x22, x21, [sp, #0x40]
00000000003e3338	add	sp, sp, #0x70
00000000003e333c	ret
00000000003e3340	b	0x3e3380
00000000003e3344	mov	x21, x0
00000000003e3348	ldrsb	w8, [sp, #0x1f]
00000000003e334c	tbz	w8, #0x1f, 0x3e3384
00000000003e3350	ldr	x0, [sp, #0x8]
00000000003e3354	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003e3358	b	0x3e3384
00000000003e335c	mov	x21, x0
00000000003e3360	ldr	x0, [sp, #0x20]
00000000003e3364	b	0x3e3374
00000000003e3368	mov	x1, x21
00000000003e336c	mov	x21, x0
00000000003e3370	mov	x0, x1
00000000003e3374	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003e3378	b	0x3e3384
00000000003e337c	b	0x3e3380
00000000003e3380	mov	x21, x0
00000000003e3384	add	x0, x20, #0x8
00000000003e3388	bl	__ZN5boost6detail12shared_countD2Ev
00000000003e338c	mov	x0, x19
00000000003e3390	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003e3394	mov	x0, x21
00000000003e3398	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `MacFileReference::UpdateURLFromBookmark() const`

- **符号原名**：`__ZNK16MacFileReference21UpdateURLFromBookmarkEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：82 行

```asm
00000000003e22fc	stp	x22, x21, [sp, #-0x30]!
00000000003e2300	stp	x20, x19, [sp, #0x10]
00000000003e2304	stp	x29, x30, [sp, #0x20]
00000000003e2308	add	x29, sp, #0x20
00000000003e230c	mov	x19, x0
00000000003e2310	ldrb	w8, [x0, #0x50]
00000000003e2314	cmp	w8, #0x0
00000000003e2318	mov	w8, #0x100
00000000003e231c	mov	w9, #0x300
00000000003e2320	csel	x20, x9, x8, eq
00000000003e2324	adrp	x8, 751 ; 0x6d1000
00000000003e2328	add	x8, x8, #0xc08
00000000003e232c	ldaprb	w8, [x8]
00000000003e2330	tbz	w8, #0x0, 0x3e23dc
00000000003e2334	adrp	x0, 745 ; 0x6cb000
00000000003e2338	add	x0, x0, #0xc28
00000000003e233c	bl	0x5757dc ; symbol stub for: __ZNSt3__15mutex4lockEv
00000000003e2340	adrp	x21, 742 ; 0x6c8000
00000000003e2344	ldr	x0, [x21, #0x798] ; Objc class ref: bad class ref
00000000003e2348	ldr	x2, [x19, #0x60]
00000000003e234c	mov	x3, x20
00000000003e2350	mov	x4, #0x0
00000000003e2354	mov	x5, #0x0
00000000003e2358	mov	x6, #0x0
00000000003e235c	bl	"_objc_msgSend$URLByResolvingBookmarkData:options:relativeToURL:bookmarkDataIsStale:error:"
00000000003e2360	mov	x29, x29
00000000003e2364	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000003e2368	ldr	x8, [x19, #0x58]
00000000003e236c	str	x0, [x19, #0x58]
00000000003e2370	mov	x0, x8
00000000003e2374	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003e2378	ldr	x8, [x19, #0x58]
00000000003e237c	cbnz	x8, 0x3e23c4
00000000003e2380	mov	x0, x19
00000000003e2384	bl	__ZNK16MacFileReference23GetFilePathFromBookmarkEv
00000000003e2388	mov	x29, x29
00000000003e238c	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000003e2390	mov	x20, x0
00000000003e2394	cbz	x0, 0x3e23bc
00000000003e2398	ldr	x0, [x21, #0x798]
00000000003e239c	mov	x2, x20
00000000003e23a0	bl	"_objc_msgSend$fileURLWithPath:"
00000000003e23a4	mov	x29, x29
00000000003e23a8	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000003e23ac	ldr	x8, [x19, #0x58]
00000000003e23b0	str	x0, [x19, #0x58]
00000000003e23b4	mov	x0, x8
00000000003e23b8	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003e23bc	mov	x0, x20
00000000003e23c0	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003e23c4	adrp	x0, 745 ; 0x6cb000
00000000003e23c8	add	x0, x0, #0xc28
00000000003e23cc	ldp	x29, x30, [sp, #0x20]
00000000003e23d0	ldp	x20, x19, [sp, #0x10]
00000000003e23d4	ldp	x22, x21, [sp], #0x30
00000000003e23d8	b	0x5757e8 ; symbol stub for: __ZNSt3__15mutex6unlockEv
00000000003e23dc	adrp	x0, 751 ; 0x6d1000
00000000003e23e0	add	x0, x0, #0xc08
00000000003e23e4	bl	0x575a34 ; symbol stub for: ___cxa_guard_acquire
00000000003e23e8	cbz	w0, 0x3e2334
00000000003e23ec	adrp	x0, 664 ; 0x67a000
00000000003e23f0	ldr	x0, [x0, #0x5a0] ; literal pool symbol address: __ZNSt3__15mutexD1Ev
00000000003e23f4	adrp	x1, 745 ; 0x6cb000
00000000003e23f8	add	x1, x1, #0xc28
00000000003e23fc	adrp	x2, -994 ; 0x0
00000000003e2400	add	x2, x2, #0x0
00000000003e2404	bl	0x5759e0 ; symbol stub for: ___cxa_atexit
00000000003e2408	adrp	x0, 751 ; 0x6d1000
00000000003e240c	add	x0, x0, #0xc08
00000000003e2410	bl	0x575a40 ; symbol stub for: ___cxa_guard_release
00000000003e2414	b	0x3e2334
00000000003e2418	mov	x19, x0
00000000003e241c	mov	x0, x20
00000000003e2420	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003e2424	b	0x3e2430
00000000003e2428	b	0x3e242c
00000000003e242c	mov	x19, x0
00000000003e2430	adrp	x0, 745 ; 0x6cb000
00000000003e2434	add	x0, x0, #0xc28
00000000003e2438	bl	0x5757e8 ; symbol stub for: __ZNSt3__15mutex6unlockEv
00000000003e243c	mov	x0, x19
00000000003e2440	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `MacFileReference::GetResourceValue(NSString*) const`

- **符号原名**：`__ZNK16MacFileReference16GetResourceValueEP8NSString`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：74 行

```asm
00000000003e24a0	sub	sp, sp, #0x40
00000000003e24a4	stp	x22, x21, [sp, #0x10]
00000000003e24a8	stp	x20, x19, [sp, #0x20]
00000000003e24ac	stp	x29, x30, [sp, #0x30]
00000000003e24b0	add	x29, sp, #0x30
00000000003e24b4	mov	x20, x0
00000000003e24b8	mov	x0, x1
00000000003e24bc	bl	0x575fe0 ; symbol stub for: _objc_retain
00000000003e24c0	mov	x19, x0
00000000003e24c4	adrp	x8, 662 ; 0x678000
00000000003e24c8	ldr	x8, [x8, #0x7c0] ; literal pool symbol address: _NSURLFileSizeKey
00000000003e24cc	ldr	x8, [x8]
00000000003e24d0	adrp	x9, 662 ; 0x678000
00000000003e24d4	ldr	x9, [x9, #0x7b8] ; literal pool symbol address: _NSURLContentModificationDateKey
00000000003e24d8	ldr	x9, [x9]
00000000003e24dc	cmp	x8, x0
00000000003e24e0	ccmp	x9, x0, #0x4, ne
00000000003e24e4	b.ne	0x3e2510
00000000003e24e8	mov	x0, x20
00000000003e24ec	mov	w1, #0x0
00000000003e24f0	bl	__ZNK16MacFileReference8GetNSURLEb
00000000003e24f4	mov	x29, x29
00000000003e24f8	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000003e24fc	mov	x21, x0
00000000003e2500	mov	x2, x19
00000000003e2504	bl	"_objc_msgSend$removeCachedResourceValueForKey:"
00000000003e2508	mov	x0, x21
00000000003e250c	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003e2510	mov	x0, x20
00000000003e2514	mov	w1, #0x0
00000000003e2518	bl	__ZNK16MacFileReference8GetNSURLEb
00000000003e251c	mov	x29, x29
00000000003e2520	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000003e2524	mov	x20, x0
00000000003e2528	str	xzr, [sp, #0x8]
00000000003e252c	add	x2, sp, #0x8
00000000003e2530	mov	x3, x19
00000000003e2534	mov	x4, #0x0
00000000003e2538	bl	"_objc_msgSend$getResourceValue:forKey:error:"
00000000003e253c	mov	x22, x0
00000000003e2540	ldr	x0, [sp, #0x8]
00000000003e2544	bl	0x575fe0 ; symbol stub for: _objc_retain
00000000003e2548	mov	x21, x0
00000000003e254c	mov	x0, x20
00000000003e2550	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003e2554	cbz	w22, 0x3e2568
00000000003e2558	mov	x0, x21
00000000003e255c	bl	0x575fe0 ; symbol stub for: _objc_retain
00000000003e2560	mov	x20, x0
00000000003e2564	b	0x3e256c
00000000003e2568	mov	x20, #0x0
00000000003e256c	mov	x0, x21
00000000003e2570	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003e2574	mov	x0, x19
00000000003e2578	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003e257c	mov	x0, x20
00000000003e2580	ldp	x29, x30, [sp, #0x30]
00000000003e2584	ldp	x20, x19, [sp, #0x20]
00000000003e2588	ldp	x22, x21, [sp, #0x10]
00000000003e258c	add	sp, sp, #0x40
00000000003e2590	b	0x575f14 ; symbol stub for: _objc_autoreleaseReturnValue
00000000003e2594	mov	x1, x21
00000000003e2598	mov	x21, x0
00000000003e259c	mov	x0, x1
00000000003e25a0	b	0x3e25ac
00000000003e25a4	mov	x21, x0
00000000003e25a8	mov	x0, x20
00000000003e25ac	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003e25b0	b	0x3e25b8
00000000003e25b4	mov	x21, x0
00000000003e25b8	mov	x0, x19
00000000003e25bc	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003e25c0	mov	x0, x21
00000000003e25c4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `MacFileReference::GetURL() const`

- **符号原名**：`__ZNK16MacFileReference6GetURLEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：69 行

```asm
00000000003e3910	stp	x22, x21, [sp, #-0x30]!
00000000003e3914	stp	x20, x19, [sp, #0x10]
00000000003e3918	stp	x29, x30, [sp, #0x20]
00000000003e391c	add	x29, sp, #0x20
00000000003e3920	mov	x20, x8
00000000003e3924	adrp	x8, 741 ; 0x6c8000
00000000003e3928	ldr	x19, [x8, #0xbc0] ; Objc class ref: bad class ref
00000000003e392c	mov	w1, #0x0
00000000003e3930	bl	__ZNK16MacFileReference8GetNSURLEb
00000000003e3934	mov	x29, x29
00000000003e3938	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000003e393c	mov	x21, x0
00000000003e3940	mov	x0, x19
00000000003e3944	mov	x2, x21
00000000003e3948	mov	w3, #0x1
00000000003e394c	bl	"_objc_msgSend$componentsWithURL:resolvingAgainstBaseURL:"
00000000003e3950	mov	x29, x29
00000000003e3954	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000003e3958	mov	x19, x0
00000000003e395c	mov	x0, x21
00000000003e3960	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003e3964	cbz	x19, 0x3e39a4
00000000003e3968	mov	x0, x19
00000000003e396c	bl	_objc_msgSend$scheme
00000000003e3970	mov	x29, x29
00000000003e3974	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000003e3978	mov	x21, x0
00000000003e397c	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003e3980	cbz	x21, 0x3e39c0
00000000003e3984	mov	x0, x20
00000000003e3988	mov	x1, x19
00000000003e398c	bl	0x574450 ; symbol stub for: __ZN3URLC1EPK15NSURLComponents
00000000003e3990	mov	x0, x19
00000000003e3994	ldp	x29, x30, [sp, #0x20]
00000000003e3998	ldp	x20, x19, [sp, #0x10]
00000000003e399c	ldp	x22, x21, [sp], #0x30
00000000003e39a0	b	0x575fd4 ; symbol stub for: _objc_release
00000000003e39a4	mov	w0, #0x10
00000000003e39a8	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
00000000003e39ac	mov	x20, x0
00000000003e39b0	adrp	x1, 591 ; 0x632000
00000000003e39b4	add	x1, x1, #0x901 ; literal pool for: "Could not extract URL components"
00000000003e39b8	bl	0x5753ec ; symbol stub for: __ZNSt13runtime_errorC1EPKc
00000000003e39bc	b	0x3e39d8
00000000003e39c0	mov	w0, #0x10
00000000003e39c4	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
00000000003e39c8	mov	x20, x0
00000000003e39cc	adrp	x1, 591 ; 0x632000
00000000003e39d0	add	x1, x1, #0x922 ; literal pool for: "Could not determine URL scheme"
00000000003e39d4	bl	0x5753ec ; symbol stub for: __ZNSt13runtime_errorC1EPKc
00000000003e39d8	adrp	x1, 663 ; 0x67a000
00000000003e39dc	ldr	x1, [x1, #0x968] ; literal pool symbol address: __ZTISt13runtime_error
00000000003e39e0	adrp	x2, 663 ; 0x67a000
00000000003e39e4	ldr	x2, [x2, #0x2e8] ; literal pool symbol address: __ZNSt13runtime_errorD1Ev
00000000003e39e8	mov	x0, x20
00000000003e39ec	bl	0x575a58 ; symbol stub for: ___cxa_throw
00000000003e39f0	brk	#0x1
00000000003e39f4	b	0x3e39f8
00000000003e39f8	mov	x21, x0
00000000003e39fc	mov	x0, x20
00000000003e3a00	bl	0x575a10 ; symbol stub for: ___cxa_free_exception
00000000003e3a04	b	0x3e3a14
00000000003e3a08	mov	x19, x21
00000000003e3a0c	b	0x3e3a10
00000000003e3a10	mov	x21, x0
00000000003e3a14	mov	x0, x19
00000000003e3a18	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003e3a1c	mov	x0, x21
00000000003e3a20	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `MacFileReference::MacFileReference(std::__1::basic_string<char16_t, std::__1::char_traits<char16_t>, std::__1::allocator<char16_t>> const&)`

- **符号原名**：`__ZN16MacFileReferenceC2ERKNSt3__112basic_stringIDsNS0_11char_traitsIDsEENS0_9allocatorIDsEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：66 行

```asm
00000000003e1e54	sub	sp, sp, #0x50
00000000003e1e58	stp	x22, x21, [sp, #0x20]
00000000003e1e5c	stp	x20, x19, [sp, #0x30]
00000000003e1e60	stp	x29, x30, [sp, #0x40]
00000000003e1e64	add	x29, sp, #0x40
00000000003e1e68	mov	x20, x1
00000000003e1e6c	mov	x19, x0
00000000003e1e70	bl	__ZN13FileReferenceC2Ev
00000000003e1e74	adrp	x8, 708 ; 0x6a5000
00000000003e1e78	add	x8, x8, #0x118
00000000003e1e7c	str	x8, [x0]
00000000003e1e80	strb	wzr, [x0, #0x51]
00000000003e1e84	stp	xzr, xzr, [x0, #0x58]
00000000003e1e88	adrp	x8, 743 ; 0x6c8000
00000000003e1e8c	ldr	x0, [x8, #0x778] ; Objc class ref: bad class ref
00000000003e1e90	mov	x2, x20
00000000003e1e94	bl	"_objc_msgSend$stringWithUnicodeString:"
00000000003e1e98	mov	x29, x29
00000000003e1e9c	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000003e1ea0	mov	x20, x0
00000000003e1ea4	adrp	x8, 743 ; 0x6c8000
00000000003e1ea8	ldr	x0, [x8, #0x798] ; Objc class ref: bad class ref
00000000003e1eac	mov	x2, x20
00000000003e1eb0	bl	"_objc_msgSend$fileURLWithPath:"
00000000003e1eb4	mov	x29, x29
00000000003e1eb8	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000003e1ebc	ldr	x8, [x19, #0x58]
00000000003e1ec0	str	x0, [x19, #0x58]
00000000003e1ec4	mov	x0, x8
00000000003e1ec8	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003e1ecc	ldr	x8, [x19]
00000000003e1ed0	ldr	x9, [x8, #0x10]
00000000003e1ed4	add	x8, sp, #0x8
00000000003e1ed8	mov	x0, x19
00000000003e1edc	blr	x9
00000000003e1ee0	add	x21, x19, #0x38
00000000003e1ee4	ldrsb	w8, [x19, #0x4f]
00000000003e1ee8	tbz	w8, #0x1f, 0x3e1ef4
00000000003e1eec	ldr	x0, [x21]
00000000003e1ef0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003e1ef4	ldur	q0, [sp, #0x8]
00000000003e1ef8	str	q0, [x21]
00000000003e1efc	ldr	x8, [sp, #0x18]
00000000003e1f00	str	x8, [x21, #0x10]
00000000003e1f04	mov	x0, x20
00000000003e1f08	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003e1f0c	mov	x0, x19
00000000003e1f10	ldp	x29, x30, [sp, #0x40]
00000000003e1f14	ldp	x20, x19, [sp, #0x30]
00000000003e1f18	ldp	x22, x21, [sp, #0x20]
00000000003e1f1c	add	sp, sp, #0x50
00000000003e1f20	ret
00000000003e1f24	b	0x3e1f28
00000000003e1f28	mov	x21, x0
00000000003e1f2c	mov	x0, x20
00000000003e1f30	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003e1f34	b	0x3e1f3c
00000000003e1f38	mov	x21, x0
00000000003e1f3c	ldr	x0, [x19, #0x60]
00000000003e1f40	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003e1f44	ldr	x0, [x19, #0x58]
00000000003e1f48	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003e1f4c	mov	x0, x19
00000000003e1f50	bl	__ZN13FileReferenceD2Ev
00000000003e1f54	mov	x0, x21
00000000003e1f58	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `MacFileReference::MacFileReference(__CFData const*)`

- **符号原名**：`__ZN16MacFileReferenceC2EPK8__CFData`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：64 行

```asm
00000000003e2094	sub	sp, sp, #0x50
00000000003e2098	stp	x22, x21, [sp, #0x20]
00000000003e209c	stp	x20, x19, [sp, #0x30]
00000000003e20a0	stp	x29, x30, [sp, #0x40]
00000000003e20a4	add	x29, sp, #0x40
00000000003e20a8	mov	x20, x1
00000000003e20ac	mov	x19, x0
00000000003e20b0	bl	__ZN13FileReferenceC2Ev
00000000003e20b4	adrp	x8, 707 ; 0x6a5000
00000000003e20b8	add	x8, x8, #0x118
00000000003e20bc	str	x8, [x0]
00000000003e20c0	strb	wzr, [x0, #0x51]
00000000003e20c4	stp	xzr, xzr, [x0, #0x58]
00000000003e20c8	mov	x0, x20
00000000003e20cc	bl	_objc_msgSend$copy
00000000003e20d0	ldr	x8, [x19, #0x60]
00000000003e20d4	str	x0, [x19, #0x60]
00000000003e20d8	mov	x0, x8
00000000003e20dc	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003e20e0	mov	x0, x19
00000000003e20e4	bl	__ZNK16MacFileReference23GetFilePathFromBookmarkEv
00000000003e20e8	mov	x29, x29
00000000003e20ec	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000003e20f0	mov	x20, x0
00000000003e20f4	cbz	x0, 0x3e2108
00000000003e20f8	add	x8, sp, #0x8
00000000003e20fc	mov	x0, x20
00000000003e2100	bl	_objc_msgSend$unicodeString
00000000003e2104	b	0x3e2110
00000000003e2108	stp	xzr, xzr, [sp, #0x8]
00000000003e210c	str	xzr, [sp, #0x18]
00000000003e2110	add	x21, x19, #0x38
00000000003e2114	ldrsb	w8, [x19, #0x4f]
00000000003e2118	tbz	w8, #0x1f, 0x3e2124
00000000003e211c	ldr	x0, [x21]
00000000003e2120	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003e2124	ldur	q0, [sp, #0x8]
00000000003e2128	str	q0, [x21]
00000000003e212c	ldr	x8, [sp, #0x18]
00000000003e2130	str	x8, [x21, #0x10]
00000000003e2134	strb	wzr, [sp, #0x1f]
00000000003e2138	strh	wzr, [sp, #0x8]
00000000003e213c	mov	x0, x20
00000000003e2140	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003e2144	mov	x0, x19
00000000003e2148	ldp	x29, x30, [sp, #0x40]
00000000003e214c	ldp	x20, x19, [sp, #0x30]
00000000003e2150	ldp	x22, x21, [sp, #0x20]
00000000003e2154	add	sp, sp, #0x50
00000000003e2158	ret
00000000003e215c	mov	x21, x0
00000000003e2160	mov	x0, x20
00000000003e2164	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003e2168	b	0x3e2174
00000000003e216c	b	0x3e2170
00000000003e2170	mov	x21, x0
00000000003e2174	ldr	x0, [x19, #0x60]
00000000003e2178	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003e217c	ldr	x0, [x19, #0x58]
00000000003e2180	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003e2184	mov	x0, x19
00000000003e2188	bl	__ZN13FileReferenceD2Ev
00000000003e218c	mov	x0, x21
00000000003e2190	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `MacFileReference::GetFilePathFromBookmark() const`

- **符号原名**：`__ZNK16MacFileReference23GetFilePathFromBookmarkEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：62 行

```asm
00000000003e2194	sub	sp, sp, #0x40
00000000003e2198	stp	x22, x21, [sp, #0x10]
00000000003e219c	stp	x20, x19, [sp, #0x20]
00000000003e21a0	stp	x29, x30, [sp, #0x30]
00000000003e21a4	add	x29, sp, #0x30
00000000003e21a8	mov	x21, x0
00000000003e21ac	adrp	x8, 664 ; 0x67a000
00000000003e21b0	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
00000000003e21b4	ldr	x8, [x8]
00000000003e21b8	str	x8, [sp, #0x8]
00000000003e21bc	adrp	x8, 742 ; 0x6c8000
00000000003e21c0	ldr	x22, [x8, #0x798] ; Objc class ref: bad class ref
00000000003e21c4	adrp	x8, 662 ; 0x678000
00000000003e21c8	ldr	x8, [x8, #0x7e0] ; literal pool symbol address: _NSURLPathKey
00000000003e21cc	ldr	x19, [x8]
00000000003e21d0	str	x19, [sp]
00000000003e21d4	adrp	x8, 742 ; 0x6c8000
00000000003e21d8	ldr	x0, [x8, #0x7d0] ; Objc class ref: bad class ref
00000000003e21dc	mov	x2, sp
00000000003e21e0	mov	w3, #0x1
00000000003e21e4	bl	"_objc_msgSend$arrayWithObjects:count:"
00000000003e21e8	mov	x29, x29
00000000003e21ec	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000003e21f0	mov	x20, x0
00000000003e21f4	ldr	x3, [x21, #0x60]
00000000003e21f8	mov	x0, x22
00000000003e21fc	mov	x2, x20
00000000003e2200	bl	"_objc_msgSend$resourceValuesForKeys:fromBookmarkData:"
00000000003e2204	mov	x29, x29
00000000003e2208	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000003e220c	mov	x21, x0
00000000003e2210	mov	x0, x20
00000000003e2214	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003e2218	mov	x0, x21
00000000003e221c	mov	x2, x19
00000000003e2220	bl	"_objc_msgSend$objectForKey:"
00000000003e2224	mov	x29, x29
00000000003e2228	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000003e222c	mov	x19, x0
00000000003e2230	mov	x0, x21
00000000003e2234	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003e2238	ldr	x8, [sp, #0x8]
00000000003e223c	adrp	x9, 664 ; 0x67a000
00000000003e2240	ldr	x9, [x9, #0xd70] ; literal pool symbol address: ___stack_chk_guard
00000000003e2244	ldr	x9, [x9]
00000000003e2248	cmp	x9, x8
00000000003e224c	b.ne	0x3e2268
00000000003e2250	mov	x0, x19
00000000003e2254	ldp	x29, x30, [sp, #0x30]
00000000003e2258	ldp	x20, x19, [sp, #0x20]
00000000003e225c	ldp	x22, x21, [sp, #0x10]
00000000003e2260	add	sp, sp, #0x40
00000000003e2264	b	0x575f14 ; symbol stub for: _objc_autoreleaseReturnValue
00000000003e2268	bl	0x575ac4 ; symbol stub for: ___stack_chk_fail
00000000003e226c	mov	x19, x0
00000000003e2270	mov	x20, x21
00000000003e2274	b	0x3e227c
00000000003e2278	mov	x19, x0
00000000003e227c	mov	x0, x20
00000000003e2280	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003e2284	mov	x0, x19
00000000003e2288	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `MacFileReference::operator==(MacFileReference const&) const`

- **符号原名**：`__ZNK16MacFileReferenceeqERKS_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：60 行

```asm
00000000003e3c2c	stp	x24, x23, [sp, #-0x40]!
00000000003e3c30	stp	x22, x21, [sp, #0x10]
00000000003e3c34	stp	x20, x19, [sp, #0x20]
00000000003e3c38	stp	x29, x30, [sp, #0x30]
00000000003e3c3c	add	x29, sp, #0x30
00000000003e3c40	mov	x21, x1
00000000003e3c44	mov	w1, #0x0
00000000003e3c48	bl	__ZNK16MacFileReference8GetNSURLEb
00000000003e3c4c	mov	x29, x29
00000000003e3c50	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000003e3c54	mov	x19, x0
00000000003e3c58	bl	_objc_msgSend$URLByStandardizingPath
00000000003e3c5c	mov	x29, x29
00000000003e3c60	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000003e3c64	mov	x20, x0
00000000003e3c68	mov	x0, x21
00000000003e3c6c	mov	w1, #0x0
00000000003e3c70	bl	__ZNK16MacFileReference8GetNSURLEb
00000000003e3c74	mov	x29, x29
00000000003e3c78	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000003e3c7c	mov	x21, x0
00000000003e3c80	bl	_objc_msgSend$URLByStandardizingPath
00000000003e3c84	mov	x29, x29
00000000003e3c88	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000003e3c8c	mov	x23, x0
00000000003e3c90	mov	x0, x20
00000000003e3c94	mov	x2, x23
00000000003e3c98	bl	"_objc_msgSend$isEqual:"
00000000003e3c9c	mov	x22, x0
00000000003e3ca0	mov	x0, x23
00000000003e3ca4	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003e3ca8	mov	x0, x21
00000000003e3cac	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003e3cb0	mov	x0, x20
00000000003e3cb4	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003e3cb8	mov	x0, x19
00000000003e3cbc	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003e3cc0	mov	x0, x22
00000000003e3cc4	ldp	x29, x30, [sp, #0x30]
00000000003e3cc8	ldp	x20, x19, [sp, #0x20]
00000000003e3ccc	ldp	x22, x21, [sp, #0x10]
00000000003e3cd0	ldp	x24, x23, [sp], #0x40
00000000003e3cd4	ret
00000000003e3cd8	mov	x22, x0
00000000003e3cdc	mov	x0, x23
00000000003e3ce0	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003e3ce4	b	0x3e3cec
00000000003e3ce8	mov	x22, x0
00000000003e3cec	mov	x0, x21
00000000003e3cf0	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003e3cf4	b	0x3e3cfc
00000000003e3cf8	mov	x22, x0
00000000003e3cfc	mov	x0, x20
00000000003e3d00	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003e3d04	b	0x3e3d0c
00000000003e3d08	mov	x22, x0
00000000003e3d0c	mov	x0, x19
00000000003e3d10	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003e3d14	mov	x0, x22
00000000003e3d18	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `MacFileReference::HasName(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const`

- **符号原名**：`__ZNK16MacFileReference7HasNameERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：56 行

```asm
00000000003e2820	sub	sp, sp, #0x50
00000000003e2824	stp	x22, x21, [sp, #0x20]
00000000003e2828	stp	x20, x19, [sp, #0x30]
00000000003e282c	stp	x29, x30, [sp, #0x40]
00000000003e2830	add	x29, sp, #0x40
00000000003e2834	mov	x20, x1
00000000003e2838	mov	w1, #0x0
00000000003e283c	bl	__ZNK16MacFileReference8GetNSURLEb
00000000003e2840	mov	x29, x29
00000000003e2844	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000003e2848	mov	x19, x0
00000000003e284c	bl	_objc_msgSend$lastPathComponent
00000000003e2850	mov	x29, x29
00000000003e2854	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000003e2858	mov	x21, x0
00000000003e285c	cbz	x0, 0x3e2870
00000000003e2860	add	x8, sp, #0x8
00000000003e2864	mov	x0, x21
00000000003e2868	bl	_objc_msgSend$stdUTF8String
00000000003e286c	b	0x3e2878
00000000003e2870	stp	xzr, xzr, [sp, #0x8]
00000000003e2874	str	xzr, [sp, #0x18]
00000000003e2878	mov	x0, x21
00000000003e287c	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003e2880	mov	x0, x19
00000000003e2884	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003e2888	add	x0, sp, #0x8
00000000003e288c	mov	x1, x20
00000000003e2890	bl	__Z10IU_stricmpRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_
00000000003e2894	mov	x19, x0
00000000003e2898	ldrsb	w8, [sp, #0x1f]
00000000003e289c	tbz	w8, #0x1f, 0x3e28a8
00000000003e28a0	ldr	x0, [sp, #0x8]
00000000003e28a4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003e28a8	cmp	w19, #0x0
00000000003e28ac	cset	w0, eq
00000000003e28b0	ldp	x29, x30, [sp, #0x40]
00000000003e28b4	ldp	x20, x19, [sp, #0x30]
00000000003e28b8	ldp	x22, x21, [sp, #0x20]
00000000003e28bc	add	sp, sp, #0x50
00000000003e28c0	ret
00000000003e28c4	mov	x20, x0
00000000003e28c8	mov	x0, x21
00000000003e28cc	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003e28d0	b	0x3e28f0
00000000003e28d4	mov	x20, x0
00000000003e28d8	ldrsb	w8, [sp, #0x1f]
00000000003e28dc	tbz	w8, #0x1f, 0x3e28f8
00000000003e28e0	ldr	x0, [sp, #0x8]
00000000003e28e4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003e28e8	b	0x3e28f8
00000000003e28ec	mov	x20, x0
00000000003e28f0	mov	x0, x19
00000000003e28f4	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003e28f8	mov	x0, x20
00000000003e28fc	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `MacFileReference::MacFileReference(NSURL*)`

- **符号原名**：`__ZN16MacFileReferenceC2EP5NSURL`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：54 行

```asm
00000000003e1f60	sub	sp, sp, #0x50
00000000003e1f64	stp	x22, x21, [sp, #0x20]
00000000003e1f68	stp	x20, x19, [sp, #0x30]
00000000003e1f6c	stp	x29, x30, [sp, #0x40]
00000000003e1f70	add	x29, sp, #0x40
00000000003e1f74	mov	x19, x0
00000000003e1f78	mov	x0, x1
00000000003e1f7c	bl	0x575fe0 ; symbol stub for: _objc_retain
00000000003e1f80	mov	x20, x0
00000000003e1f84	mov	x0, x19
00000000003e1f88	bl	__ZN13FileReferenceC2Ev
00000000003e1f8c	adrp	x8, 708 ; 0x6a5000
00000000003e1f90	add	x8, x8, #0x118
00000000003e1f94	str	x8, [x19]
00000000003e1f98	strb	wzr, [x19, #0x51]
00000000003e1f9c	mov	x0, x20
00000000003e1fa0	bl	0x575fe0 ; symbol stub for: _objc_retain
00000000003e1fa4	mov	x21, x0
00000000003e1fa8	stp	x0, xzr, [x19, #0x58]
00000000003e1fac	ldr	x8, [x19]
00000000003e1fb0	ldr	x9, [x8, #0x10]
00000000003e1fb4	add	x8, sp, #0x8
00000000003e1fb8	mov	x0, x19
00000000003e1fbc	blr	x9
00000000003e1fc0	add	x20, x19, #0x38
00000000003e1fc4	ldrsb	w8, [x19, #0x4f]
00000000003e1fc8	tbz	w8, #0x1f, 0x3e1fd4
00000000003e1fcc	ldr	x0, [x20]
00000000003e1fd0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003e1fd4	ldur	q0, [sp, #0x8]
00000000003e1fd8	str	q0, [x20]
00000000003e1fdc	ldr	x8, [sp, #0x18]
00000000003e1fe0	str	x8, [x20, #0x10]
00000000003e1fe4	mov	x0, x21
00000000003e1fe8	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003e1fec	mov	x0, x19
00000000003e1ff0	ldp	x29, x30, [sp, #0x40]
00000000003e1ff4	ldp	x20, x19, [sp, #0x30]
00000000003e1ff8	ldp	x22, x21, [sp, #0x20]
00000000003e1ffc	add	sp, sp, #0x50
00000000003e2000	ret
00000000003e2004	mov	x21, x0
00000000003e2008	ldr	x0, [x19, #0x60]
00000000003e200c	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003e2010	ldr	x0, [x19, #0x58]
00000000003e2014	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003e2018	mov	x0, x19
00000000003e201c	bl	__ZN13FileReferenceD2Ev
00000000003e2020	b	0x3e2028
00000000003e2024	mov	x21, x0
00000000003e2028	mov	x0, x20
00000000003e202c	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003e2030	mov	x0, x21
00000000003e2034	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `MacFileReference::IsReadOnly() const`

- **符号原名**：`__ZNK16MacFileReference10IsReadOnlyEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：53 行

```asm
00000000003e268c	stp	x22, x21, [sp, #-0x30]!
00000000003e2690	stp	x20, x19, [sp, #0x10]
00000000003e2694	stp	x29, x30, [sp, #0x20]
00000000003e2698	add	x29, sp, #0x20
00000000003e269c	mov	x20, x0
00000000003e26a0	bl	__ZNK13FileReference10IsReadOnlyEv
00000000003e26a4	cbz	w0, 0x3e2714
00000000003e26a8	adrp	x8, 742 ; 0x6c8000
00000000003e26ac	ldr	x0, [x8, #0x7c8] ; Objc class ref: bad class ref
00000000003e26b0	bl	_objc_msgSend$defaultManager
00000000003e26b4	mov	x29, x29
00000000003e26b8	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000003e26bc	mov	x19, x0
00000000003e26c0	mov	x0, x20
00000000003e26c4	mov	w1, #0x0
00000000003e26c8	bl	__ZNK16MacFileReference8GetNSURLEb
00000000003e26cc	mov	x29, x29
00000000003e26d0	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000003e26d4	mov	x20, x0
00000000003e26d8	bl	_objc_msgSend$path
00000000003e26dc	mov	x29, x29
00000000003e26e0	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000003e26e4	mov	x22, x0
00000000003e26e8	mov	x0, x19
00000000003e26ec	mov	x2, x22
00000000003e26f0	bl	"_objc_msgSend$isWritableFileAtPath:"
00000000003e26f4	eor	w21, w0, #0x1
00000000003e26f8	mov	x0, x22
00000000003e26fc	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003e2700	mov	x0, x20
00000000003e2704	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003e2708	mov	x0, x19
00000000003e270c	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003e2710	b	0x3e2718
00000000003e2714	mov	w21, #0x0
00000000003e2718	mov	x0, x21
00000000003e271c	ldp	x29, x30, [sp, #0x20]
00000000003e2720	ldp	x20, x19, [sp, #0x10]
00000000003e2724	ldp	x22, x21, [sp], #0x30
00000000003e2728	ret
00000000003e272c	mov	x21, x0
00000000003e2730	mov	x0, x22
00000000003e2734	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003e2738	b	0x3e2740
00000000003e273c	mov	x21, x0
00000000003e2740	mov	x0, x20
00000000003e2744	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003e2748	b	0x3e2750
00000000003e274c	mov	x21, x0
00000000003e2750	mov	x0, x19
00000000003e2754	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003e2758	mov	x0, x21
00000000003e275c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `MacFileReference::HasExtension(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const`

- **符号原名**：`__ZNK16MacFileReference12HasExtensionERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：48 行

```asm
00000000003e2760	stp	x22, x21, [sp, #-0x30]!
00000000003e2764	stp	x20, x19, [sp, #0x10]
00000000003e2768	stp	x29, x30, [sp, #0x20]
00000000003e276c	add	x29, sp, #0x20
00000000003e2770	mov	x20, x1
00000000003e2774	mov	w1, #0x0
00000000003e2778	bl	__ZNK16MacFileReference8GetNSURLEb
00000000003e277c	mov	x29, x29
00000000003e2780	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000003e2784	mov	x21, x0
00000000003e2788	bl	_objc_msgSend$pathExtension
00000000003e278c	mov	x29, x29
00000000003e2790	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000003e2794	mov	x19, x0
00000000003e2798	mov	x0, x21
00000000003e279c	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003e27a0	adrp	x8, 742 ; 0x6c8000
00000000003e27a4	ldr	x0, [x8, #0x778] ; Objc class ref: bad class ref
00000000003e27a8	mov	x2, x20
00000000003e27ac	bl	"_objc_msgSend$stringWithStdUTF8String:"
00000000003e27b0	mov	x29, x29
00000000003e27b4	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000003e27b8	mov	x21, x0
00000000003e27bc	mov	x0, x19
00000000003e27c0	mov	x2, x21
00000000003e27c4	bl	"_objc_msgSend$isCaseInsensitiveLike:"
00000000003e27c8	mov	x20, x0
00000000003e27cc	mov	x0, x21
00000000003e27d0	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003e27d4	mov	x0, x19
00000000003e27d8	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003e27dc	mov	x0, x20
00000000003e27e0	ldp	x29, x30, [sp, #0x20]
00000000003e27e4	ldp	x20, x19, [sp, #0x10]
00000000003e27e8	ldp	x22, x21, [sp], #0x30
00000000003e27ec	ret
00000000003e27f0	mov	x20, x0
00000000003e27f4	mov	x0, x21
00000000003e27f8	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003e27fc	b	0x3e2804
00000000003e2800	mov	x20, x0
00000000003e2804	mov	x21, x19
00000000003e2808	b	0x3e2810
00000000003e280c	mov	x20, x0
00000000003e2810	mov	x0, x21
00000000003e2814	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003e2818	mov	x0, x20
00000000003e281c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `MacFileReference::ResolveAlias() const`

- **符号原名**：`__ZNK16MacFileReference12ResolveAliasEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：48 行

```asm
00000000003e2900	sub	sp, sp, #0x40
00000000003e2904	stp	x22, x21, [sp, #0x10]
00000000003e2908	stp	x20, x19, [sp, #0x20]
00000000003e290c	stp	x29, x30, [sp, #0x30]
00000000003e2910	add	x29, sp, #0x30
00000000003e2914	mov	x20, x0
00000000003e2918	mov	x19, x8
00000000003e291c	adrp	x8, 742 ; 0x6c8000
00000000003e2920	ldr	x22, [x8, #0x798] ; Objc class ref: bad class ref
00000000003e2924	mov	w1, #0x0
00000000003e2928	bl	__ZNK16MacFileReference8GetNSURLEb
00000000003e292c	mov	x29, x29
00000000003e2930	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000003e2934	mov	x21, x0
00000000003e2938	mov	x0, x22
00000000003e293c	mov	x2, x21
00000000003e2940	mov	x3, #0x0
00000000003e2944	mov	x4, #0x0
00000000003e2948	bl	"_objc_msgSend$URLByResolvingAliasFileAtURL:options:error:"
00000000003e294c	mov	x29, x29
00000000003e2950	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000003e2954	mov	x22, x0
00000000003e2958	str	x0, [sp, #0x8]
00000000003e295c	mov	x0, x21
00000000003e2960	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003e2964	cbz	x22, 0x3e2980
00000000003e2968	add	x0, sp, #0x8
00000000003e296c	mov	x8, x19
00000000003e2970	bl	__ZN5boost11make_sharedI16MacFileReferenceJRU8__strongP5NSURLEEENS_6detail15sp_if_not_arrayIT_E4typeEDpOT0_
00000000003e2974	ldr	x0, [sp, #0x8]
00000000003e2978	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003e297c	b	0x3e298c
00000000003e2980	mov	x8, x19
00000000003e2984	mov	x0, x20
00000000003e2988	bl	__ZN5boost11make_sharedI16MacFileReferenceJRKS1_EEENS_6detail15sp_if_not_arrayIT_E4typeEDpOT0_
00000000003e298c	ldp	x29, x30, [sp, #0x30]
00000000003e2990	ldp	x20, x19, [sp, #0x20]
00000000003e2994	ldp	x22, x21, [sp, #0x10]
00000000003e2998	add	sp, sp, #0x40
00000000003e299c	ret
00000000003e29a0	mov	x19, x0
00000000003e29a4	ldr	x0, [sp, #0x8]
00000000003e29a8	b	0x3e29b4
00000000003e29ac	mov	x19, x0
00000000003e29b0	mov	x0, x21
00000000003e29b4	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003e29b8	mov	x0, x19
00000000003e29bc	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `MacFileReference::MacFileReference(__CFURL const*)`

- **符号原名**：`__ZN16MacFileReferenceC2EPK7__CFURL`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：47 行

```asm
00000000003e1d94	sub	sp, sp, #0x40
00000000003e1d98	stp	x20, x19, [sp, #0x20]
00000000003e1d9c	stp	x29, x30, [sp, #0x30]
00000000003e1da0	add	x29, sp, #0x30
00000000003e1da4	mov	x20, x1
00000000003e1da8	mov	x19, x0
00000000003e1dac	bl	__ZN13FileReferenceC2Ev
00000000003e1db0	adrp	x8, 708 ; 0x6a5000
00000000003e1db4	add	x8, x8, #0x118
00000000003e1db8	str	x8, [x0]
00000000003e1dbc	strb	wzr, [x0, #0x51]
00000000003e1dc0	stp	xzr, xzr, [x0, #0x58]
00000000003e1dc4	mov	x0, x20
00000000003e1dc8	bl	_objc_msgSend$copy
00000000003e1dcc	ldr	x8, [x19, #0x58]
00000000003e1dd0	str	x0, [x19, #0x58]
00000000003e1dd4	mov	x0, x8
00000000003e1dd8	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003e1ddc	ldr	x8, [x19]
00000000003e1de0	ldr	x9, [x8, #0x10]
00000000003e1de4	add	x8, sp, #0x8
00000000003e1de8	mov	x0, x19
00000000003e1dec	blr	x9
00000000003e1df0	add	x20, x19, #0x38
00000000003e1df4	ldrsb	w8, [x19, #0x4f]
00000000003e1df8	tbz	w8, #0x1f, 0x3e1e04
00000000003e1dfc	ldr	x0, [x20]
00000000003e1e00	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003e1e04	ldur	q0, [sp, #0x8]
00000000003e1e08	str	q0, [x20]
00000000003e1e0c	ldr	x8, [sp, #0x18]
00000000003e1e10	str	x8, [x20, #0x10]
00000000003e1e14	mov	x0, x19
00000000003e1e18	ldp	x29, x30, [sp, #0x30]
00000000003e1e1c	ldp	x20, x19, [sp, #0x20]
00000000003e1e20	add	sp, sp, #0x40
00000000003e1e24	ret
00000000003e1e28	b	0x3e1e2c
00000000003e1e2c	mov	x20, x0
00000000003e1e30	ldr	x0, [x19, #0x60]
00000000003e1e34	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003e1e38	ldr	x0, [x19, #0x58]
00000000003e1e3c	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003e1e40	mov	x0, x19
00000000003e1e44	bl	__ZN13FileReferenceD2Ev
00000000003e1e48	mov	x0, x20
00000000003e1e4c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `MacFileReference::PreLoadNLevels(unsigned int) const`

- **符号原名**：`__ZNK16MacFileReference14PreLoadNLevelsEj`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：45 行

```asm
00000000003e2d54	sub	sp, sp, #0x50
00000000003e2d58	stp	x24, x23, [sp, #0x10]
00000000003e2d5c	stp	x22, x21, [sp, #0x20]
00000000003e2d60	stp	x20, x19, [sp, #0x30]
00000000003e2d64	stp	x29, x30, [sp, #0x40]
00000000003e2d68	add	x29, sp, #0x40
00000000003e2d6c	mov	x20, x1
00000000003e2d70	mov	x19, x0
00000000003e2d74	bl	__ZNK16MacFileReference17FillSubItemArraysEv
00000000003e2d78	cmp	w20, #0x2
00000000003e2d7c	b.lo	0x3e2ddc
00000000003e2d80	ldp	x21, x22, [x19, #0x8]
00000000003e2d84	cmp	x21, x22
00000000003e2d88	b.eq	0x3e2ddc
00000000003e2d8c	mov	x8, sp
00000000003e2d90	add	x19, x8, #0x8
00000000003e2d94	sub	w20, w20, #0x1
00000000003e2d98	mov	w23, #0x1
00000000003e2d9c	ldr	x0, [x21]
00000000003e2da0	str	x0, [sp]
00000000003e2da4	ldr	x8, [x21, #0x8]
00000000003e2da8	str	x8, [sp, #0x8]
00000000003e2dac	cbz	x8, 0x3e2db8
00000000003e2db0	add	x8, x8, #0x8
00000000003e2db4	ldadd	w23, w8, [x8]
00000000003e2db8	ldr	x8, [x0]
00000000003e2dbc	ldr	x8, [x8, #0xa8]
00000000003e2dc0	mov	x1, x20
00000000003e2dc4	blr	x8
00000000003e2dc8	mov	x0, x19
00000000003e2dcc	bl	__ZN5boost6detail12shared_countD2Ev
00000000003e2dd0	add	x21, x21, #0x10
00000000003e2dd4	cmp	x21, x22
00000000003e2dd8	b.ne	0x3e2d9c
00000000003e2ddc	ldp	x29, x30, [sp, #0x40]
00000000003e2de0	ldp	x20, x19, [sp, #0x30]
00000000003e2de4	ldp	x22, x21, [sp, #0x20]
00000000003e2de8	ldp	x24, x23, [sp, #0x10]
00000000003e2dec	add	sp, sp, #0x50
00000000003e2df0	ret
00000000003e2df4	mov	x20, x0
00000000003e2df8	mov	x0, x19
00000000003e2dfc	bl	__ZN5boost6detail12shared_countD2Ev
00000000003e2e00	mov	x0, x20
00000000003e2e04	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `MacFileReference::GetApplicationSupportDirectory(bool)`

- **符号原名**：`__ZN16MacFileReference30GetApplicationSupportDirectoryEb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：43 行

```asm
00000000003e1c98	sub	sp, sp, #0x40
00000000003e1c9c	stp	x22, x21, [sp, #0x10]
00000000003e1ca0	stp	x20, x19, [sp, #0x20]
00000000003e1ca4	stp	x29, x30, [sp, #0x30]
00000000003e1ca8	add	x29, sp, #0x30
00000000003e1cac	mov	x21, x0
00000000003e1cb0	mov	x20, x8
00000000003e1cb4	adrp	x8, 743 ; 0x6c8000
00000000003e1cb8	ldr	x0, [x8, #0x7c8] ; Objc class ref: bad class ref
00000000003e1cbc	bl	_objc_msgSend$defaultManager
00000000003e1cc0	mov	x29, x29
00000000003e1cc4	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000003e1cc8	mov	x19, x0
00000000003e1ccc	mov	w2, #0xe
00000000003e1cd0	mov	w3, #0x1
00000000003e1cd4	mov	x4, #0x0
00000000003e1cd8	mov	x5, x21
00000000003e1cdc	mov	x6, #0x0
00000000003e1ce0	bl	"_objc_msgSend$URLForDirectory:inDomain:appropriateForURL:create:error:"
00000000003e1ce4	mov	x29, x29
00000000003e1ce8	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000003e1cec	str	x0, [sp, #0x8]
00000000003e1cf0	add	x0, sp, #0x8
00000000003e1cf4	mov	x8, x20
00000000003e1cf8	bl	__ZN5boost11make_sharedI16MacFileReferenceJRU8__strongP5NSURLEEENS_6detail15sp_if_not_arrayIT_E4typeEDpOT0_
00000000003e1cfc	ldr	x0, [sp, #0x8]
00000000003e1d00	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003e1d04	mov	x0, x19
00000000003e1d08	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003e1d0c	ldp	x29, x30, [sp, #0x30]
00000000003e1d10	ldp	x20, x19, [sp, #0x20]
00000000003e1d14	ldp	x22, x21, [sp, #0x10]
00000000003e1d18	add	sp, sp, #0x40
00000000003e1d1c	ret
00000000003e1d20	mov	x20, x0
00000000003e1d24	ldr	x0, [sp, #0x8]
00000000003e1d28	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003e1d2c	b	0x3e1d34
00000000003e1d30	mov	x20, x0
00000000003e1d34	mov	x0, x19
00000000003e1d38	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003e1d3c	mov	x0, x20
00000000003e1d40	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `MacFileReference::GetNSURL(bool) const`

- **符号原名**：`__ZNK16MacFileReference8GetNSURLEb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：39 行

```asm
00000000003e1bb0	sub	sp, sp, #0x30
00000000003e1bb4	stp	x20, x19, [sp, #0x10]
00000000003e1bb8	stp	x29, x30, [sp, #0x20]
00000000003e1bbc	add	x29, sp, #0x20
00000000003e1bc0	mov	x20, x1
00000000003e1bc4	mov	x19, x0
00000000003e1bc8	ldr	x8, [x0, #0x58]
00000000003e1bcc	cbnz	x8, 0x3e1be0
00000000003e1bd0	ldr	x8, [x19, #0x60]
00000000003e1bd4	cbz	x8, 0x3e1be0
00000000003e1bd8	mov	x0, x19
00000000003e1bdc	bl	__ZNK16MacFileReference21UpdateURLFromBookmarkEv
00000000003e1be0	cbz	w20, 0x3e1c18
00000000003e1be4	mov	x20, sp
00000000003e1be8	mov	x8, sp
00000000003e1bec	mov	x0, x19
00000000003e1bf0	bl	__ZNK16MacFileReference12ResolveAliasEv
00000000003e1bf4	ldr	x0, [sp]
00000000003e1bf8	mov	w1, #0x0
00000000003e1bfc	bl	__ZNK16MacFileReference8GetNSURLEb
00000000003e1c00	mov	x29, x29
00000000003e1c04	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000003e1c08	mov	x19, x0
00000000003e1c0c	add	x0, x20, #0x8
00000000003e1c10	bl	__ZN5boost6detail12shared_countD2Ev
00000000003e1c14	b	0x3e1c24
00000000003e1c18	ldr	x0, [x19, #0x58]
00000000003e1c1c	bl	0x575fe0 ; symbol stub for: _objc_retain
00000000003e1c20	mov	x19, x0
00000000003e1c24	mov	x0, x19
00000000003e1c28	ldp	x29, x30, [sp, #0x20]
00000000003e1c2c	ldp	x20, x19, [sp, #0x10]
00000000003e1c30	add	sp, sp, #0x30
00000000003e1c34	b	0x575f14 ; symbol stub for: _objc_autoreleaseReturnValue
00000000003e1c38	mov	x19, x0
00000000003e1c3c	add	x0, x20, #0x8
00000000003e1c40	bl	__ZN5boost6detail12shared_countD2Ev
00000000003e1c44	mov	x0, x19
00000000003e1c48	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `MacFileReference::operator<(MacFileReference const&) const`

- **符号原名**：`__ZNK16MacFileReferenceltERKS_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：37 行

```asm
00000000003e3d1c	stp	x22, x21, [sp, #-0x30]!
00000000003e3d20	stp	x20, x19, [sp, #0x10]
00000000003e3d24	stp	x29, x30, [sp, #0x20]
00000000003e3d28	add	x29, sp, #0x20
00000000003e3d2c	mov	x20, x1
00000000003e3d30	bl	__ZNK16MacFileReference15GetNSStringNameEv
00000000003e3d34	mov	x29, x29
00000000003e3d38	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000003e3d3c	mov	x19, x0
00000000003e3d40	mov	x0, x20
00000000003e3d44	bl	__ZNK16MacFileReference15GetNSStringNameEv
00000000003e3d48	mov	x29, x29
00000000003e3d4c	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000003e3d50	mov	x20, x0
00000000003e3d54	mov	x0, x19
00000000003e3d58	mov	x2, x20
00000000003e3d5c	bl	"_objc_msgSend$localizedCaseInsensitiveCompare:"
00000000003e3d60	mov	x21, x0
00000000003e3d64	mov	x0, x20
00000000003e3d68	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003e3d6c	mov	x0, x19
00000000003e3d70	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003e3d74	cmp	x21, #0x1
00000000003e3d78	cset	w0, eq
00000000003e3d7c	ldp	x29, x30, [sp, #0x20]
00000000003e3d80	ldp	x20, x19, [sp, #0x10]
00000000003e3d84	ldp	x22, x21, [sp], #0x30
00000000003e3d88	ret
00000000003e3d8c	mov	x21, x0
00000000003e3d90	mov	x0, x20
00000000003e3d94	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003e3d98	b	0x3e3da0
00000000003e3d9c	mov	x21, x0
00000000003e3da0	mov	x0, x19
00000000003e3da4	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003e3da8	mov	x0, x21
00000000003e3dac	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `MacFileReference::GetNameWithoutExtension() const`

- **符号原名**：`__ZNK16MacFileReference23GetNameWithoutExtensionEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：36 行

```asm
00000000003e36b8	stp	x22, x21, [sp, #-0x30]!
00000000003e36bc	stp	x20, x19, [sp, #0x10]
00000000003e36c0	stp	x29, x30, [sp, #0x20]
00000000003e36c4	add	x29, sp, #0x20
00000000003e36c8	mov	x21, x8
00000000003e36cc	bl	__ZNK16MacFileReference15GetNSStringNameEv
00000000003e36d0	mov	x29, x29
00000000003e36d4	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000003e36d8	mov	x19, x0
00000000003e36dc	bl	_objc_msgSend$stringByDeletingPathExtension
00000000003e36e0	mov	x29, x29
00000000003e36e4	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000003e36e8	mov	x20, x0
00000000003e36ec	cbz	x0, 0x3e3700
00000000003e36f0	mov	x8, x21
00000000003e36f4	mov	x0, x20
00000000003e36f8	bl	_objc_msgSend$unicodeString
00000000003e36fc	b	0x3e3708
00000000003e3700	stp	xzr, xzr, [x21]
00000000003e3704	str	xzr, [x21, #0x10]
00000000003e3708	mov	x0, x20
00000000003e370c	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003e3710	mov	x0, x19
00000000003e3714	ldp	x29, x30, [sp, #0x20]
00000000003e3718	ldp	x20, x19, [sp, #0x10]
00000000003e371c	ldp	x22, x21, [sp], #0x30
00000000003e3720	b	0x575fd4 ; symbol stub for: _objc_release
00000000003e3724	mov	x21, x0
00000000003e3728	mov	x0, x20
00000000003e372c	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003e3730	b	0x3e3738
00000000003e3734	mov	x21, x0
00000000003e3738	mov	x0, x19
00000000003e373c	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003e3740	mov	x0, x21
00000000003e3744	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `MacFileReference::GetUTF8NameWithoutExtension() const`

- **符号原名**：`__ZNK16MacFileReference27GetUTF8NameWithoutExtensionEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：36 行

```asm
00000000003e3748	stp	x22, x21, [sp, #-0x30]!
00000000003e374c	stp	x20, x19, [sp, #0x10]
00000000003e3750	stp	x29, x30, [sp, #0x20]
00000000003e3754	add	x29, sp, #0x20
00000000003e3758	mov	x21, x8
00000000003e375c	bl	__ZNK16MacFileReference15GetNSStringNameEv
00000000003e3760	mov	x29, x29
00000000003e3764	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000003e3768	mov	x19, x0
00000000003e376c	bl	_objc_msgSend$stringByDeletingPathExtension
00000000003e3770	mov	x29, x29
00000000003e3774	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000003e3778	mov	x20, x0
00000000003e377c	cbz	x0, 0x3e3790
00000000003e3780	mov	x8, x21
00000000003e3784	mov	x0, x20
00000000003e3788	bl	_objc_msgSend$stdUTF8String
00000000003e378c	b	0x3e3798
00000000003e3790	stp	xzr, xzr, [x21]
00000000003e3794	str	xzr, [x21, #0x10]
00000000003e3798	mov	x0, x20
00000000003e379c	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003e37a0	mov	x0, x19
00000000003e37a4	ldp	x29, x30, [sp, #0x20]
00000000003e37a8	ldp	x20, x19, [sp, #0x10]
00000000003e37ac	ldp	x22, x21, [sp], #0x30
00000000003e37b0	b	0x575fd4 ; symbol stub for: _objc_release
00000000003e37b4	mov	x21, x0
00000000003e37b8	mov	x0, x20
00000000003e37bc	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003e37c0	b	0x3e37c8
00000000003e37c4	mov	x21, x0
00000000003e37c8	mov	x0, x19
00000000003e37cc	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003e37d0	mov	x0, x21
00000000003e37d4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `MacFileReference::CreateBookmark() const`

- **符号原名**：`__ZNK16MacFileReference14CreateBookmarkEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：34 行

```asm
00000000003e3df8	stp	x20, x19, [sp, #-0x20]!
00000000003e3dfc	stp	x29, x30, [sp, #0x10]
00000000003e3e00	add	x29, sp, #0x10
00000000003e3e04	mov	x19, x0
00000000003e3e08	ldr	x0, [x0, #0x60]
00000000003e3e0c	cbnz	x0, 0x3e3e60
00000000003e3e10	mov	x0, x19
00000000003e3e14	mov	w1, #0x0
00000000003e3e18	bl	__ZNK16MacFileReference8GetNSURLEb
00000000003e3e1c	mov	x29, x29
00000000003e3e20	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000003e3e24	mov	x20, x0
00000000003e3e28	mov	x2, #0x0
00000000003e3e2c	mov	x3, #0x0
00000000003e3e30	mov	x4, #0x0
00000000003e3e34	mov	x5, #0x0
00000000003e3e38	bl	"_objc_msgSend$bookmarkDataWithOptions:includingResourceValuesForKeys:relativeToURL:error:"
00000000003e3e3c	mov	x29, x29
00000000003e3e40	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000003e3e44	ldr	x8, [x19, #0x60]
00000000003e3e48	str	x0, [x19, #0x60]
00000000003e3e4c	mov	x0, x8
00000000003e3e50	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003e3e54	mov	x0, x20
00000000003e3e58	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003e3e5c	ldr	x0, [x19, #0x60]
00000000003e3e60	ldp	x29, x30, [sp, #0x10]
00000000003e3e64	ldp	x20, x19, [sp], #0x20
00000000003e3e68	b	0x575fe0 ; symbol stub for: _objc_retain
00000000003e3e6c	mov	x19, x0
00000000003e3e70	mov	x0, x20
00000000003e3e74	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003e3e78	mov	x0, x19
00000000003e3e7c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `MacFileReference::GetParentFileRefPtr() const`

- **符号原名**：`__ZNK16MacFileReference19GetParentFileRefPtrEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：33 行

```asm
00000000003e344c	sub	sp, sp, #0x30
00000000003e3450	stp	x20, x19, [sp, #0x10]
00000000003e3454	stp	x29, x30, [sp, #0x20]
00000000003e3458	add	x29, sp, #0x20
00000000003e345c	mov	x19, x8
00000000003e3460	mov	w1, #0x0
00000000003e3464	bl	__ZNK16MacFileReference8GetNSURLEb
00000000003e3468	mov	x29, x29
00000000003e346c	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000003e3470	mov	x20, x0
00000000003e3474	bl	_objc_msgSend$URLByDeletingLastPathComponent
00000000003e3478	mov	x29, x29
00000000003e347c	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000003e3480	str	x0, [sp, #0x8]
00000000003e3484	mov	x0, x20
00000000003e3488	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003e348c	add	x0, sp, #0x8
00000000003e3490	mov	x8, x19
00000000003e3494	bl	__ZN5boost11make_sharedI16MacFileReferenceJRU8__strongP5NSURLEEENS_6detail15sp_if_not_arrayIT_E4typeEDpOT0_
00000000003e3498	ldr	x0, [sp, #0x8]
00000000003e349c	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003e34a0	ldp	x29, x30, [sp, #0x20]
00000000003e34a4	ldp	x20, x19, [sp, #0x10]
00000000003e34a8	add	sp, sp, #0x30
00000000003e34ac	ret
00000000003e34b0	mov	x19, x0
00000000003e34b4	ldr	x0, [sp, #0x8]
00000000003e34b8	b	0x3e34c4
00000000003e34bc	mov	x19, x0
00000000003e34c0	mov	x0, x20
00000000003e34c4	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003e34c8	mov	x0, x19
00000000003e34cc	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `MacFileReference::operator=(MacFileReference const&)`

- **符号原名**：`__ZN16MacFileReferenceaSERKS_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：32 行

```asm
00000000003e3b5c	stp	x20, x19, [sp, #-0x20]!
00000000003e3b60	stp	x29, x30, [sp, #0x10]
00000000003e3b64	add	x29, sp, #0x10
00000000003e3b68	mov	x20, x1
00000000003e3b6c	mov	x19, x0
00000000003e3b70	add	x1, x1, #0x38
00000000003e3b74	add	x0, x0, #0x38
00000000003e3b78	bl	__ZNSt3__112basic_stringIDsNS_11char_traitsIDsEENS_9allocatorIDsEEEaSERKS5_
00000000003e3b7c	cmp	x19, x20
00000000003e3b80	b.eq	0x3e3bac
00000000003e3b84	add	x0, x19, #0x8
00000000003e3b88	ldp	x1, x2, [x20, #0x8]
00000000003e3b8c	sub	x8, x2, x1
00000000003e3b90	asr	x3, x8, #4
00000000003e3b94	bl	__ZNSt3__16vectorIN5boost10shared_ptrI16MacFileReferenceEENS_9allocatorIS4_EEE18__assign_with_sizeB8ue170006IPS4_S9_EEvT_T0_l
00000000003e3b98	add	x0, x19, #0x20
00000000003e3b9c	ldp	x1, x2, [x20, #0x20]
00000000003e3ba0	sub	x8, x2, x1
00000000003e3ba4	asr	x3, x8, #4
00000000003e3ba8	bl	__ZNSt3__16vectorIN5boost10shared_ptrI16MacFileReferenceEENS_9allocatorIS4_EEE18__assign_with_sizeB8ue170006IPS4_S9_EEvT_T0_l
00000000003e3bac	ldrb	w8, [x20, #0x51]
00000000003e3bb0	strb	w8, [x19, #0x51]
00000000003e3bb4	ldr	x1, [x20, #0x58]
00000000003e3bb8	add	x0, x19, #0x58
00000000003e3bbc	bl	0x576034 ; symbol stub for: _objc_storeStrong
00000000003e3bc0	ldr	x1, [x20, #0x60]
00000000003e3bc4	add	x0, x19, #0x60
00000000003e3bc8	bl	0x576034 ; symbol stub for: _objc_storeStrong
00000000003e3bcc	mov	x0, x19
00000000003e3bd0	ldp	x29, x30, [sp, #0x10]
00000000003e3bd4	ldp	x20, x19, [sp], #0x20
00000000003e3bd8	ret
```

### `MacFileReference::GetNSStringName() const`

- **符号原名**：`__ZNK16MacFileReference15GetNSStringNameEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：30 行

```asm
00000000003e35e0	stp	x20, x19, [sp, #-0x20]!
00000000003e35e4	stp	x29, x30, [sp, #0x10]
00000000003e35e8	add	x29, sp, #0x10
00000000003e35ec	mov	w1, #0x0
00000000003e35f0	bl	__ZNK16MacFileReference8GetNSURLEb
00000000003e35f4	mov	x29, x29
00000000003e35f8	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000003e35fc	mov	x20, x0
00000000003e3600	bl	_objc_msgSend$lastPathComponent
00000000003e3604	mov	x29, x29
00000000003e3608	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000003e360c	mov	x19, x0
00000000003e3610	mov	x0, x20
00000000003e3614	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003e3618	cbnz	x19, 0x3e3634
00000000003e361c	adrp	x8, 741 ; 0x6c8000
00000000003e3620	ldr	x0, [x8, #0x778] ; Objc class ref: bad class ref
00000000003e3624	bl	_objc_msgSend$string
00000000003e3628	mov	x29, x29
00000000003e362c	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000003e3630	mov	x19, x0
00000000003e3634	mov	x0, x19
00000000003e3638	ldp	x29, x30, [sp, #0x10]
00000000003e363c	ldp	x20, x19, [sp], #0x20
00000000003e3640	b	0x575f14 ; symbol stub for: _objc_autoreleaseReturnValue
00000000003e3644	mov	x19, x0
00000000003e3648	mov	x0, x20
00000000003e364c	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003e3650	mov	x0, x19
00000000003e3654	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `MacFileReference::GetNSStringExtension() const`

- **符号原名**：`__ZNK16MacFileReference20GetNSStringExtensionEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：30 行

```asm
00000000003e3838	stp	x20, x19, [sp, #-0x20]!
00000000003e383c	stp	x29, x30, [sp, #0x10]
00000000003e3840	add	x29, sp, #0x10
00000000003e3844	mov	w1, #0x0
00000000003e3848	bl	__ZNK16MacFileReference8GetNSURLEb
00000000003e384c	mov	x29, x29
00000000003e3850	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000003e3854	mov	x20, x0
00000000003e3858	bl	_objc_msgSend$pathExtension
00000000003e385c	mov	x29, x29
00000000003e3860	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000003e3864	mov	x19, x0
00000000003e3868	mov	x0, x20
00000000003e386c	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003e3870	cbnz	x19, 0x3e388c
00000000003e3874	adrp	x8, 741 ; 0x6c8000
00000000003e3878	ldr	x0, [x8, #0x778] ; Objc class ref: bad class ref
00000000003e387c	bl	_objc_msgSend$string
00000000003e3880	mov	x29, x29
00000000003e3884	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000003e3888	mov	x19, x0
00000000003e388c	mov	x0, x19
00000000003e3890	ldp	x29, x30, [sp, #0x10]
00000000003e3894	ldp	x20, x19, [sp], #0x20
00000000003e3898	b	0x575f14 ; symbol stub for: _objc_autoreleaseReturnValue
00000000003e389c	mov	x19, x0
00000000003e38a0	mov	x0, x20
00000000003e38a4	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003e38a8	mov	x0, x19
00000000003e38ac	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `MacFileReference::GetNSStringFullPath() const`

- **符号原名**：`__ZNK16MacFileReference19GetNSStringFullPathEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：30 行

```asm
00000000003e3a84	stp	x20, x19, [sp, #-0x20]!
00000000003e3a88	stp	x29, x30, [sp, #0x10]
00000000003e3a8c	add	x29, sp, #0x10
00000000003e3a90	mov	w1, #0x0
00000000003e3a94	bl	__ZNK16MacFileReference8GetNSURLEb
00000000003e3a98	mov	x29, x29
00000000003e3a9c	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000003e3aa0	mov	x20, x0
00000000003e3aa4	bl	_objc_msgSend$path
00000000003e3aa8	mov	x29, x29
00000000003e3aac	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000003e3ab0	mov	x19, x0
00000000003e3ab4	mov	x0, x20
00000000003e3ab8	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003e3abc	cbnz	x19, 0x3e3ad8
00000000003e3ac0	adrp	x8, 741 ; 0x6c8000
00000000003e3ac4	ldr	x0, [x8, #0x778] ; Objc class ref: bad class ref
00000000003e3ac8	bl	_objc_msgSend$string
00000000003e3acc	mov	x29, x29
00000000003e3ad0	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000003e3ad4	mov	x19, x0
00000000003e3ad8	mov	x0, x19
00000000003e3adc	ldp	x29, x30, [sp, #0x10]
00000000003e3ae0	ldp	x20, x19, [sp], #0x20
00000000003e3ae4	b	0x575f14 ; symbol stub for: _objc_autoreleaseReturnValue
00000000003e3ae8	mov	x19, x0
00000000003e3aec	mov	x0, x20
00000000003e3af0	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003e3af4	mov	x0, x19
00000000003e3af8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `MacFileReference::SGetContents(boost::shared_ptr<MacFileReference> const&)`

- **符号原名**：`__ZN16MacFileReference12SGetContentsERKN5boost10shared_ptrIS_EE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：28 行

```asm
00000000003e1b40	stp	x20, x19, [sp, #-0x20]!
00000000003e1b44	stp	x29, x30, [sp, #0x10]
00000000003e1b48	add	x29, sp, #0x10
00000000003e1b4c	adrp	x8, 743 ; 0x6c8000
00000000003e1b50	ldr	x20, [x8, #0x7f0] ; Objc class ref: bad class ref
00000000003e1b54	ldr	x0, [x0]
00000000003e1b58	mov	w1, #0x0
00000000003e1b5c	bl	__ZNK16MacFileReference8GetNSURLEb
00000000003e1b60	mov	x29, x29
00000000003e1b64	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000003e1b68	mov	x19, x0
00000000003e1b6c	mov	x0, x20
00000000003e1b70	mov	x2, x19
00000000003e1b74	bl	"_objc_msgSend$dataWithContentsOfURL:"
00000000003e1b78	mov	x29, x29
00000000003e1b7c	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000003e1b80	mov	x20, x0
00000000003e1b84	mov	x0, x19
00000000003e1b88	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003e1b8c	mov	x0, x20
00000000003e1b90	ldp	x29, x30, [sp, #0x10]
00000000003e1b94	ldp	x20, x19, [sp], #0x20
00000000003e1b98	ret
00000000003e1b9c	mov	x20, x0
00000000003e1ba0	mov	x0, x19
00000000003e1ba4	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003e1ba8	mov	x0, x20
00000000003e1bac	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `MacFileReference::CanIWriteHere() const`

- **符号原名**：`__ZNK16MacFileReference13CanIWriteHereEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：27 行

```asm
00000000003e2620	stp	x20, x19, [sp, #-0x20]!
00000000003e2624	stp	x29, x30, [sp, #0x10]
00000000003e2628	add	x29, sp, #0x10
00000000003e262c	mov	x19, x0
00000000003e2630	bl	__ZNK13FileReference13CanIWriteHereEv
00000000003e2634	cbz	w0, 0x3e2664
00000000003e2638	mov	x0, x19
00000000003e263c	mov	w1, #0x0
00000000003e2640	bl	__ZNK16MacFileReference8GetNSURLEb
00000000003e2644	mov	x29, x29
00000000003e2648	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000003e264c	mov	x19, x0
00000000003e2650	bl	_objc_msgSend$isProtectedChemDrawItem
00000000003e2654	eor	w20, w0, #0x1
00000000003e2658	mov	x0, x19
00000000003e265c	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003e2660	b	0x3e2668
00000000003e2664	mov	w20, #0x0
00000000003e2668	mov	x0, x20
00000000003e266c	ldp	x29, x30, [sp, #0x10]
00000000003e2670	ldp	x20, x19, [sp], #0x20
00000000003e2674	ret
00000000003e2678	mov	x20, x0
00000000003e267c	mov	x0, x19
00000000003e2680	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003e2684	mov	x0, x20
00000000003e2688	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `MacFileReference::GetNamedSubItem(std::__1::basic_string<char16_t, std::__1::char_traits<char16_t>, std::__1::allocator<char16_t>> const&) const`

- **符号原名**：`__ZNK16MacFileReference15GetNamedSubItemERKNSt3__112basic_stringIDsNS0_11char_traitsIDsEENS0_9allocatorIDsEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：27 行

```asm
00000000003e3190	stp	x22, x21, [sp, #-0x30]!
00000000003e3194	stp	x20, x19, [sp, #0x10]
00000000003e3198	stp	x29, x30, [sp, #0x20]
00000000003e319c	add	x29, sp, #0x20
00000000003e31a0	mov	x20, x0
00000000003e31a4	mov	x21, x8
00000000003e31a8	adrp	x8, 741 ; 0x6c8000
00000000003e31ac	ldr	x0, [x8, #0x778] ; Objc class ref: bad class ref
00000000003e31b0	mov	x2, x1
00000000003e31b4	bl	"_objc_msgSend$stringWithUnicodeString:"
00000000003e31b8	mov	x29, x29
00000000003e31bc	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000003e31c0	mov	x19, x0
00000000003e31c4	mov	x8, x21
00000000003e31c8	mov	x0, x20
00000000003e31cc	mov	x1, x19
00000000003e31d0	bl	__ZNK16MacFileReference15GetNamedSubItemEP8NSString
00000000003e31d4	mov	x0, x19
00000000003e31d8	ldp	x29, x30, [sp, #0x20]
00000000003e31dc	ldp	x20, x19, [sp, #0x10]
00000000003e31e0	ldp	x22, x21, [sp], #0x30
00000000003e31e4	b	0x575fd4 ; symbol stub for: _objc_release
00000000003e31e8	mov	x20, x0
00000000003e31ec	mov	x0, x19
00000000003e31f0	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003e31f4	mov	x0, x20
00000000003e31f8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `MacFileReference::GetName() const`

- **符号原名**：`__ZNK16MacFileReference7GetNameEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：24 行

```asm
00000000003e3580	stp	x20, x19, [sp, #-0x20]!
00000000003e3584	stp	x29, x30, [sp, #0x10]
00000000003e3588	add	x29, sp, #0x10
00000000003e358c	mov	x20, x8
00000000003e3590	bl	__ZNK16MacFileReference15GetNSStringNameEv
00000000003e3594	mov	x29, x29
00000000003e3598	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000003e359c	mov	x19, x0
00000000003e35a0	cbz	x0, 0x3e35b4
00000000003e35a4	mov	x8, x20
00000000003e35a8	mov	x0, x19
00000000003e35ac	bl	_objc_msgSend$unicodeString
00000000003e35b0	b	0x3e35bc
00000000003e35b4	stp	xzr, xzr, [x20]
00000000003e35b8	str	xzr, [x20, #0x10]
00000000003e35bc	mov	x0, x19
00000000003e35c0	ldp	x29, x30, [sp, #0x10]
00000000003e35c4	ldp	x20, x19, [sp], #0x20
00000000003e35c8	b	0x575fd4 ; symbol stub for: _objc_release
00000000003e35cc	mov	x20, x0
00000000003e35d0	mov	x0, x19
00000000003e35d4	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003e35d8	mov	x0, x20
00000000003e35dc	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `MacFileReference::GetUTF8Name() const`

- **符号原名**：`__ZNK16MacFileReference11GetUTF8NameEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：24 行

```asm
00000000003e3658	stp	x20, x19, [sp, #-0x20]!
00000000003e365c	stp	x29, x30, [sp, #0x10]
00000000003e3660	add	x29, sp, #0x10
00000000003e3664	mov	x20, x8
00000000003e3668	bl	__ZNK16MacFileReference15GetNSStringNameEv
00000000003e366c	mov	x29, x29
00000000003e3670	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000003e3674	mov	x19, x0
00000000003e3678	cbz	x0, 0x3e368c
00000000003e367c	mov	x8, x20
00000000003e3680	mov	x0, x19
00000000003e3684	bl	_objc_msgSend$stdUTF8String
00000000003e3688	b	0x3e3694
00000000003e368c	stp	xzr, xzr, [x20]
00000000003e3690	str	xzr, [x20, #0x10]
00000000003e3694	mov	x0, x19
00000000003e3698	ldp	x29, x30, [sp, #0x10]
00000000003e369c	ldp	x20, x19, [sp], #0x20
00000000003e36a0	b	0x575fd4 ; symbol stub for: _objc_release
00000000003e36a4	mov	x20, x0
00000000003e36a8	mov	x0, x19
00000000003e36ac	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003e36b0	mov	x0, x20
00000000003e36b4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `MacFileReference::GetExtension() const`

- **符号原名**：`__ZNK16MacFileReference12GetExtensionEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：24 行

```asm
00000000003e37d8	stp	x20, x19, [sp, #-0x20]!
00000000003e37dc	stp	x29, x30, [sp, #0x10]
00000000003e37e0	add	x29, sp, #0x10
00000000003e37e4	mov	x20, x8
00000000003e37e8	bl	__ZNK16MacFileReference20GetNSStringExtensionEv
00000000003e37ec	mov	x29, x29
00000000003e37f0	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000003e37f4	mov	x19, x0
00000000003e37f8	cbz	x0, 0x3e380c
00000000003e37fc	mov	x8, x20
00000000003e3800	mov	x0, x19
00000000003e3804	bl	_objc_msgSend$unicodeString
00000000003e3808	b	0x3e3814
00000000003e380c	stp	xzr, xzr, [x20]
00000000003e3810	str	xzr, [x20, #0x10]
00000000003e3814	mov	x0, x19
00000000003e3818	ldp	x29, x30, [sp, #0x10]
00000000003e381c	ldp	x20, x19, [sp], #0x20
00000000003e3820	b	0x575fd4 ; symbol stub for: _objc_release
00000000003e3824	mov	x20, x0
00000000003e3828	mov	x0, x19
00000000003e382c	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003e3830	mov	x0, x20
00000000003e3834	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `MacFileReference::GetUTF8Extension() const`

- **符号原名**：`__ZNK16MacFileReference16GetUTF8ExtensionEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：24 行

```asm
00000000003e38b0	stp	x20, x19, [sp, #-0x20]!
00000000003e38b4	stp	x29, x30, [sp, #0x10]
00000000003e38b8	add	x29, sp, #0x10
00000000003e38bc	mov	x20, x8
00000000003e38c0	bl	__ZNK16MacFileReference20GetNSStringExtensionEv
00000000003e38c4	mov	x29, x29
00000000003e38c8	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000003e38cc	mov	x19, x0
00000000003e38d0	cbz	x0, 0x3e38e4
00000000003e38d4	mov	x8, x20
00000000003e38d8	mov	x0, x19
00000000003e38dc	bl	_objc_msgSend$stdUTF8String
00000000003e38e0	b	0x3e38ec
00000000003e38e4	stp	xzr, xzr, [x20]
00000000003e38e8	str	xzr, [x20, #0x10]
00000000003e38ec	mov	x0, x19
00000000003e38f0	ldp	x29, x30, [sp, #0x10]
00000000003e38f4	ldp	x20, x19, [sp], #0x20
00000000003e38f8	b	0x575fd4 ; symbol stub for: _objc_release
00000000003e38fc	mov	x20, x0
00000000003e3900	mov	x0, x19
00000000003e3904	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003e3908	mov	x0, x20
00000000003e390c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `MacFileReference::GetFullPath() const`

- **符号原名**：`__ZNK16MacFileReference11GetFullPathEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：24 行

```asm
00000000003e3a24	stp	x20, x19, [sp, #-0x20]!
00000000003e3a28	stp	x29, x30, [sp, #0x10]
00000000003e3a2c	add	x29, sp, #0x10
00000000003e3a30	mov	x20, x8
00000000003e3a34	bl	__ZNK16MacFileReference19GetNSStringFullPathEv
00000000003e3a38	mov	x29, x29
00000000003e3a3c	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000003e3a40	mov	x19, x0
00000000003e3a44	cbz	x0, 0x3e3a58
00000000003e3a48	mov	x8, x20
00000000003e3a4c	mov	x0, x19
00000000003e3a50	bl	_objc_msgSend$unicodeString
00000000003e3a54	b	0x3e3a60
00000000003e3a58	stp	xzr, xzr, [x20]
00000000003e3a5c	str	xzr, [x20, #0x10]
00000000003e3a60	mov	x0, x19
00000000003e3a64	ldp	x29, x30, [sp, #0x10]
00000000003e3a68	ldp	x20, x19, [sp], #0x20
00000000003e3a6c	b	0x575fd4 ; symbol stub for: _objc_release
00000000003e3a70	mov	x20, x0
00000000003e3a74	mov	x0, x19
00000000003e3a78	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003e3a7c	mov	x0, x20
00000000003e3a80	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `MacFileReference::GetUTF8FullPath() const`

- **符号原名**：`__ZNK16MacFileReference15GetUTF8FullPathEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：24 行

```asm
00000000003e3afc	stp	x20, x19, [sp, #-0x20]!
00000000003e3b00	stp	x29, x30, [sp, #0x10]
00000000003e3b04	add	x29, sp, #0x10
00000000003e3b08	mov	x20, x8
00000000003e3b0c	bl	__ZNK16MacFileReference19GetNSStringFullPathEv
00000000003e3b10	mov	x29, x29
00000000003e3b14	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000003e3b18	mov	x19, x0
00000000003e3b1c	cbz	x0, 0x3e3b30
00000000003e3b20	mov	x8, x20
00000000003e3b24	mov	x0, x19
00000000003e3b28	bl	_objc_msgSend$stdUTF8String
00000000003e3b2c	b	0x3e3b38
00000000003e3b30	stp	xzr, xzr, [x20]
00000000003e3b34	str	xzr, [x20, #0x10]
00000000003e3b38	mov	x0, x19
00000000003e3b3c	ldp	x29, x30, [sp, #0x10]
00000000003e3b40	ldp	x20, x19, [sp], #0x20
00000000003e3b44	b	0x575fd4 ; symbol stub for: _objc_release
00000000003e3b48	mov	x20, x0
00000000003e3b4c	mov	x0, x19
00000000003e3b50	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003e3b54	mov	x0, x20
00000000003e3b58	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `MacFileReference::IsDirectory() const`

- **符号原名**：`__ZNK16MacFileReference11IsDirectoryEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：23 行

```asm
00000000003e2444	stp	x20, x19, [sp, #-0x20]!
00000000003e2448	stp	x29, x30, [sp, #0x10]
00000000003e244c	add	x29, sp, #0x10
00000000003e2450	adrp	x8, 662 ; 0x678000
00000000003e2454	ldr	x8, [x8, #0x7d0] ; literal pool symbol address: _NSURLIsDirectoryKey
00000000003e2458	ldr	x1, [x8]
00000000003e245c	bl	__ZNK16MacFileReference16GetResourceValueEP8NSString
00000000003e2460	mov	x29, x29
00000000003e2464	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000003e2468	mov	x19, x0
00000000003e246c	bl	_objc_msgSend$boolValue
00000000003e2470	mov	x20, x0
00000000003e2474	mov	x0, x19
00000000003e2478	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003e247c	mov	x0, x20
00000000003e2480	ldp	x29, x30, [sp, #0x10]
00000000003e2484	ldp	x20, x19, [sp], #0x20
00000000003e2488	ret
00000000003e248c	mov	x20, x0
00000000003e2490	mov	x0, x19
00000000003e2494	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003e2498	mov	x0, x20
00000000003e249c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `MacFileReference::ActuallyExists() const`

- **符号原名**：`__ZNK16MacFileReference14ActuallyExistsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：22 行

```asm
00000000003e25c8	stp	x20, x19, [sp, #-0x20]!
00000000003e25cc	stp	x29, x30, [sp, #0x10]
00000000003e25d0	add	x29, sp, #0x10
00000000003e25d4	mov	w1, #0x0
00000000003e25d8	bl	__ZNK16MacFileReference8GetNSURLEb
00000000003e25dc	mov	x29, x29
00000000003e25e0	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000003e25e4	mov	x19, x0
00000000003e25e8	mov	x2, #0x0
00000000003e25ec	bl	"_objc_msgSend$checkResourceIsReachableAndReturnError:"
00000000003e25f0	mov	x20, x0
00000000003e25f4	mov	x0, x19
00000000003e25f8	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003e25fc	mov	x0, x20
00000000003e2600	ldp	x29, x30, [sp, #0x10]
00000000003e2604	ldp	x20, x19, [sp], #0x20
00000000003e2608	ret
00000000003e260c	mov	x20, x0
00000000003e2610	mov	x0, x19
00000000003e2614	bl	0x575fd4 ; symbol stub for: _objc_release
00000000003e2618	mov	x0, x20
00000000003e261c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `MacFileReference::MacFileReference(MacFileReference const&)`

- **符号原名**：`__ZN16MacFileReferenceC2ERKS_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：21 行

```asm
00000000003e203c	stp	x20, x19, [sp, #-0x20]!
00000000003e2040	stp	x29, x30, [sp, #0x10]
00000000003e2044	add	x29, sp, #0x10
00000000003e2048	mov	x19, x1
00000000003e204c	mov	x20, x0
00000000003e2050	bl	__ZN13FileReferenceC2ERKS_
00000000003e2054	adrp	x8, 707 ; 0x6a5000
00000000003e2058	add	x8, x8, #0x118
00000000003e205c	str	x8, [x0]
00000000003e2060	ldrb	w8, [x19, #0x51]
00000000003e2064	strb	w8, [x0, #0x51]
00000000003e2068	ldr	x0, [x19, #0x58]
00000000003e206c	bl	0x575fe0 ; symbol stub for: _objc_retain
00000000003e2070	str	x0, [x20, #0x58]
00000000003e2074	ldr	x0, [x19, #0x60]
00000000003e2078	bl	0x575fe0 ; symbol stub for: _objc_retain
00000000003e207c	str	x0, [x20, #0x60]
00000000003e2080	mov	x0, x20
00000000003e2084	ldp	x29, x30, [sp, #0x10]
00000000003e2088	ldp	x20, x19, [sp], #0x20
00000000003e208c	ret
```

