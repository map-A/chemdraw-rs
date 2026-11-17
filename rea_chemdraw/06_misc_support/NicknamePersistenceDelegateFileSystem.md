# 类反汇编规范：`NicknamePersistenceDelegateFileSystem`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：7

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `NicknamePersistenceDelegateFileSystem::Load(NicknameService&) const` | 125 | Complex |
| `NicknamePersistenceDelegateFileSystem::LoadNicknameContent(Nickname&) const` | 426 | Complex |
| `NicknamePersistenceDelegateFileSystem::SaveAllNicknames(NicknameService const&)` | 138 | Complex |
| `NicknamePersistenceDelegateFileSystem::SaveNickname(Nickname const&)` | 322 | Complex |
| `NicknamePersistenceDelegateFileSystem::DeleteNicknameWithName(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 95 | Complex |
| `NicknamePersistenceDelegateFileSystem::~NicknamePersistenceDelegateFileSystem()` | 1 | Trivial/Inline |
| `NicknamePersistenceDelegateFileSystem::~NicknamePersistenceDelegateFileSystem()` | 706 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `NicknamePersistenceDelegateFileSystem::~NicknamePersistenceDelegateFileSystem()`

- **符号原名**：`__ZN37NicknamePersistenceDelegateFileSystemD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：706 行

```asm
0000000000262968	b	0x5759a4 ; symbol stub for: __ZdlPv
-[CDTemplateThumbnailItem initWithThumbnailController:]:
000000000026296c	mov	x3, #0x0
0000000000262970	b	"_objc_msgSend$initWithThumbnailController:thumbnail:"
-[CDTemplateThumbnailItem initWithThumbnailController:thumbnail:]:
0000000000262974	sub	sp, sp, #0x40
0000000000262978	stp	x22, x21, [sp, #0x10]
000000000026297c	stp	x20, x19, [sp, #0x20]
0000000000262980	stp	x29, x30, [sp, #0x30]
0000000000262984	add	x29, sp, #0x30
0000000000262988	mov	x20, x3
000000000026298c	mov	x22, x0
0000000000262990	mov	x0, x2
0000000000262994	bl	0x575fe0 ; symbol stub for: _objc_retain
0000000000262998	mov	x19, x0
000000000026299c	mov	x0, x20
00000000002629a0	bl	0x575fe0 ; symbol stub for: _objc_retain
00000000002629a4	mov	x21, x0
00000000002629a8	adrp	x8, 1126 ; 0x6c8000
00000000002629ac	ldr	x8, [x8, #0xd18] ; Objc class ref: bad class ref
00000000002629b0	stp	x22, x8, [sp]
00000000002629b4	adrp	x8, 1124 ; 0x6c6000
00000000002629b8	ldr	x1, [x8, #0x18]
00000000002629bc	mov	x0, sp
00000000002629c0	bl	0x575f98 ; Objc message: _objc_msgSendSuper2
00000000002629c4	mov	x22, x0
00000000002629c8	cbz	x0, 0x2629e4
00000000002629cc	add	x0, x22, #0x8
00000000002629d0	mov	x1, x19
00000000002629d4	bl	0x576040 ; symbol stub for: _objc_storeWeak
00000000002629d8	add	x0, x22, #0x18
00000000002629dc	mov	x1, x20
00000000002629e0	bl	0x576034 ; symbol stub for: _objc_storeStrong
00000000002629e4	mov	x0, x21
00000000002629e8	bl	0x575fd4 ; symbol stub for: _objc_release
00000000002629ec	mov	x0, x19
00000000002629f0	bl	0x575fd4 ; symbol stub for: _objc_release
00000000002629f4	mov	x0, x22
00000000002629f8	ldp	x29, x30, [sp, #0x30]
00000000002629fc	ldp	x20, x19, [sp, #0x20]
0000000000262a00	ldp	x22, x21, [sp, #0x10]
0000000000262a04	add	sp, sp, #0x40
0000000000262a08	ret
0000000000262a0c	mov	x20, x0
0000000000262a10	mov	x0, x21
0000000000262a14	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000262a18	mov	x0, x19
0000000000262a1c	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000262a20	mov	x0, x20
0000000000262a24	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
-[CDTemplateThumbnailItem index]:
0000000000262a28	stp	x22, x21, [sp, #-0x30]!
0000000000262a2c	stp	x20, x19, [sp, #0x10]
0000000000262a30	stp	x29, x30, [sp, #0x20]
0000000000262a34	add	x29, sp, #0x20
0000000000262a38	mov	x21, x0
0000000000262a3c	add	x0, x0, #0x8
0000000000262a40	bl	0x575f8c ; symbol stub for: _objc_loadWeakRetained
0000000000262a44	mov	x19, x0
0000000000262a48	bl	_objc_msgSend$thumbnailItems
0000000000262a4c	mov	x29, x29
0000000000262a50	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
0000000000262a54	mov	x20, x0
0000000000262a58	mov	x2, x21
0000000000262a5c	bl	"_objc_msgSend$indexOfObject:"
0000000000262a60	mov	x21, x0
0000000000262a64	mov	x0, x20
0000000000262a68	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000262a6c	mov	x0, x19
0000000000262a70	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000262a74	mov	x0, x21
0000000000262a78	ldp	x29, x30, [sp, #0x20]
0000000000262a7c	ldp	x20, x19, [sp, #0x10]
0000000000262a80	ldp	x22, x21, [sp], #0x30
0000000000262a84	ret
0000000000262a88	mov	x21, x0
0000000000262a8c	mov	x0, x20
0000000000262a90	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000262a94	b	0x262a9c
0000000000262a98	mov	x21, x0
0000000000262a9c	mov	x0, x19
0000000000262aa0	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000262aa4	mov	x0, x21
0000000000262aa8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
-[CDTemplateThumbnailItem title]:
0000000000262aac	stp	x20, x19, [sp, #-0x20]!
0000000000262ab0	stp	x29, x30, [sp, #0x10]
0000000000262ab4	add	x29, sp, #0x10
0000000000262ab8	mov	x19, x0
0000000000262abc	bl	_objc_msgSend$index
0000000000262ac0	mov	x8, #0x7fffffffffffffff
0000000000262ac4	cmp	x0, x8
0000000000262ac8	b.ne	0x262ad8
0000000000262acc	adrp	x20, 1102 ; 0x6b0000
0000000000262ad0	add	x20, x20, #0xfb8 ; Objc cfstring ref: @"bad cfstring ref"
0000000000262ad4	b	0x262b04
0000000000262ad8	mov	x20, x0
0000000000262adc	add	x0, x19, #0x8
0000000000262ae0	bl	0x575f8c ; symbol stub for: _objc_loadWeakRetained
0000000000262ae4	mov	x19, x0
0000000000262ae8	mov	x2, x20
0000000000262aec	bl	"_objc_msgSend$titleOfItemAtIndex:"
0000000000262af0	mov	x29, x29
0000000000262af4	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
0000000000262af8	mov	x20, x0
0000000000262afc	mov	x0, x19
0000000000262b00	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000262b04	mov	x0, x20
0000000000262b08	ldp	x29, x30, [sp, #0x10]
0000000000262b0c	ldp	x20, x19, [sp], #0x20
0000000000262b10	b	0x575f14 ; symbol stub for: _objc_autoreleaseReturnValue
0000000000262b14	mov	x20, x0
0000000000262b18	mov	x0, x19
0000000000262b1c	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000262b20	mov	x0, x20
0000000000262b24	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
-[CDTemplateThumbnailItem image]:
0000000000262b28	stp	x20, x19, [sp, #-0x20]!
0000000000262b2c	stp	x29, x30, [sp, #0x10]
0000000000262b30	add	x29, sp, #0x10
0000000000262b34	mov	x19, x0
0000000000262b38	ldr	x0, [x0, #0x18]
0000000000262b3c	cbnz	x0, 0x262b4c
0000000000262b40	mov	x0, x19
0000000000262b44	bl	_objc_msgSend$reloadImage
0000000000262b48	ldr	x0, [x19, #0x18]
0000000000262b4c	ldp	x29, x30, [sp, #0x10]
0000000000262b50	ldp	x20, x19, [sp], #0x20
0000000000262b54	b	0x575ff8 ; symbol stub for: _objc_retainAutoreleaseReturnValue
-[CDTemplateThumbnailItem fetchImageSynchronously]:
0000000000262b58	stp	x22, x21, [sp, #-0x30]!
0000000000262b5c	stp	x20, x19, [sp, #0x10]
0000000000262b60	stp	x29, x30, [sp, #0x20]
0000000000262b64	add	x29, sp, #0x20
0000000000262b68	mov	x20, x0
0000000000262b6c	ldr	x0, [x0, #0x18]
0000000000262b70	cbnz	x0, 0x262bc8
0000000000262b74	mov	x0, x20
0000000000262b78	bl	_objc_msgSend$cancelImageGeneration
0000000000262b7c	mov	x0, x20
0000000000262b80	bl	_objc_msgSend$createImageRepFromTemplate
0000000000262b84	mov	x29, x29
0000000000262b88	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
0000000000262b8c	mov	x19, x0
0000000000262b90	adrp	x8, 1126 ; 0x6c8000
0000000000262b94	ldr	x0, [x8, #0x8f0] ; Objc class ref: bad class ref
0000000000262b98	bl	0x575ee4 ; symbol stub for: _objc_alloc_init
0000000000262b9c	mov	x21, x0
0000000000262ba0	mov	x2, x19
0000000000262ba4	bl	"_objc_msgSend$addRepresentation:"
0000000000262ba8	mov	x0, x20
0000000000262bac	mov	x2, x21
0000000000262bb0	bl	"_objc_msgSend$setImage:"
0000000000262bb4	mov	x0, x21
0000000000262bb8	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000262bbc	mov	x0, x19
0000000000262bc0	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000262bc4	ldr	x0, [x20, #0x18]
0000000000262bc8	ldp	x29, x30, [sp, #0x20]
0000000000262bcc	ldp	x20, x19, [sp, #0x10]
0000000000262bd0	ldp	x22, x21, [sp], #0x30
0000000000262bd4	b	0x575ff8 ; symbol stub for: _objc_retainAutoreleaseReturnValue
0000000000262bd8	mov	x20, x0
0000000000262bdc	b	0x262bec
0000000000262be0	mov	x20, x0
0000000000262be4	mov	x0, x21
0000000000262be8	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000262bec	mov	x0, x19
0000000000262bf0	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000262bf4	mov	x0, x20
0000000000262bf8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
-[CDTemplateThumbnailItem setImage:]:
0000000000262bfc	mov	x1, x2
0000000000262c00	add	x0, x0, #0x18
0000000000262c04	b	0x576034 ; symbol stub for: _objc_storeStrong
-[CDTemplateThumbnailItem reloadImage]:
0000000000262c08	stp	x20, x19, [sp, #-0x20]!
0000000000262c0c	stp	x29, x30, [sp, #0x10]
0000000000262c10	add	x29, sp, #0x10
0000000000262c14	mov	x19, x0
0000000000262c18	add	x0, x0, #0x10
0000000000262c1c	bl	0x575f8c ; symbol stub for: _objc_loadWeakRetained
0000000000262c20	mov	x20, x0
0000000000262c24	bl	_objc_msgSend$cancel
0000000000262c28	mov	x0, x20
0000000000262c2c	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000262c30	adrp	x8, 1126 ; 0x6c8000
0000000000262c34	ldr	x0, [x8, #0x8e8] ; Objc class ref: bad class ref
0000000000262c38	mov	x2, x19
0000000000262c3c	ldp	x29, x30, [sp, #0x10]
0000000000262c40	ldp	x20, x19, [sp], #0x20
0000000000262c44	b	"_objc_msgSend$thumbnailGeneratorAddItem:"
0000000000262c48	mov	x19, x0
0000000000262c4c	mov	x0, x20
0000000000262c50	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000262c54	mov	x0, x19
0000000000262c58	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
-[CDTemplateThumbnailItem cancelImageGeneration]:
0000000000262c5c	stp	x20, x19, [sp, #-0x20]!
0000000000262c60	stp	x29, x30, [sp, #0x10]
0000000000262c64	add	x29, sp, #0x10
0000000000262c68	mov	x19, x0
0000000000262c6c	adrp	x8, 1126 ; 0x6c8000
0000000000262c70	ldr	x0, [x8, #0x8e8] ; Objc class ref: bad class ref
0000000000262c74	mov	x2, x19
0000000000262c78	bl	"_objc_msgSend$thumbnailGeneratorRemoveItem:"
0000000000262c7c	add	x0, x19, #0x10
0000000000262c80	bl	0x575f8c ; symbol stub for: _objc_loadWeakRetained
0000000000262c84	mov	x19, x0
0000000000262c88	bl	_objc_msgSend$cancel
0000000000262c8c	mov	x0, x19
0000000000262c90	ldp	x29, x30, [sp, #0x10]
0000000000262c94	ldp	x20, x19, [sp], #0x20
0000000000262c98	b	0x575fd4 ; symbol stub for: _objc_release
0000000000262c9c	mov	x20, x0
0000000000262ca0	mov	x0, x19
0000000000262ca4	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000262ca8	mov	x0, x20
0000000000262cac	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
+[CDTemplateThumbnailItem thumbnailGeneratorAddItem:]:
0000000000262cb0	sub	sp, sp, #0x150
0000000000262cb4	stp	x26, x25, [sp, #0x100]
0000000000262cb8	stp	x24, x23, [sp, #0x110]
0000000000262cbc	stp	x22, x21, [sp, #0x120]
0000000000262cc0	stp	x20, x19, [sp, #0x130]
0000000000262cc4	stp	x29, x30, [sp, #0x140]
0000000000262cc8	add	x29, sp, #0x140
0000000000262ccc	mov	x20, x0
0000000000262cd0	adrp	x8, 1048 ; 0x67a000
0000000000262cd4	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
0000000000262cd8	ldr	x8, [x8]
0000000000262cdc	stur	x8, [x29, #-0x48]
0000000000262ce0	mov	x0, x2
0000000000262ce4	bl	0x575fe0 ; symbol stub for: _objc_retain
0000000000262ce8	mov	x19, x0
0000000000262cec	movi.2d	v0, #0000000000000000
0000000000262cf0	stp	q0, q0, [sp, #0x30]
0000000000262cf4	stp	q0, q0, [sp, #0x50]
0000000000262cf8	adrp	x23, 1194 ; 0x70c000
0000000000262cfc	ldr	x0, [x23, #0xa70]
0000000000262d00	bl	0x575fe0 ; symbol stub for: _objc_retain
0000000000262d04	mov	x21, x0
0000000000262d08	add	x2, sp, #0x30
0000000000262d0c	add	x3, sp, #0x78
0000000000262d10	mov	w4, #0x10
0000000000262d14	bl	"_objc_msgSend$countByEnumeratingWithState:objects:count:"
0000000000262d18	mov	x22, x0
0000000000262d1c	cbz	x0, 0x262d7c
0000000000262d20	ldr	x8, [sp, #0x40]
0000000000262d24	ldr	x24, [x8]
; ... (truncated 456 instructions)
```

### `NicknamePersistenceDelegateFileSystem::LoadNicknameContent(Nickname&) const`

- **符号原名**：`__ZNK37NicknamePersistenceDelegateFileSystem19LoadNicknameContentER8Nickname`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：426 行

```asm
0000000000261a10	stp	x26, x25, [sp, #-0x50]!
0000000000261a14	stp	x24, x23, [sp, #0x10]
0000000000261a18	stp	x22, x21, [sp, #0x20]
0000000000261a1c	stp	x20, x19, [sp, #0x30]
0000000000261a20	stp	x29, x30, [sp, #0x40]
0000000000261a24	add	x29, sp, #0x40
0000000000261a28	sub	sp, sp, #0x2e0
0000000000261a2c	mov	x19, x1
0000000000261a30	adrp	x8, 1049 ; 0x67a000
0000000000261a34	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
0000000000261a38	ldr	x8, [x8]
0000000000261a3c	stur	x8, [x29, #-0x48]
0000000000261a40	add	x8, sp, #0x98
0000000000261a44	bl	__Z22GetActiveNicknameFilesv
0000000000261a48	ldp	x21, x8, [sp, #0x98]
0000000000261a4c	cmp	x21, x8
0000000000261a50	b.eq	0x261bc0
0000000000261a54	add	x23, x19, #0x8
0000000000261a58	mov	x8, sp
0000000000261a5c	add	x20, x8, #0x8
0000000000261a60	sub	x24, x29, #0xd0
0000000000261a64	mov	w0, #0xb8
0000000000261a68	bl	0x5759bc ; symbol stub for: __Znwm
0000000000261a6c	mov	x22, x0
0000000000261a70	mov	x1, x21
0000000000261a74	bl	__ZN6CwFileC1ERKN5boost10shared_ptrI16MacFileReferenceEE
0000000000261a78	mov	x0, sp
0000000000261a7c	mov	x1, x22
0000000000261a80	bl	__ZN5boost10shared_ptrI6CwFileEC2IS1_EEPT_
0000000000261a84	ldr	x0, [sp]
0000000000261a88	ldr	x8, [x0]
0000000000261a8c	ldr	x9, [x8, #0x18]
0000000000261a90	add	x8, sp, #0x1c0
0000000000261a94	blr	x9
0000000000261a98	ldr	x0, [sp]
0000000000261a9c	ldr	x8, [x0]
0000000000261aa0	ldr	x9, [x8, #0x18]
0000000000261aa4	add	x8, sp, #0x1a8
0000000000261aa8	blr	x9
0000000000261aac	ldrb	w8, [sp, #0x1bf]
0000000000261ab0	sxtb	w9, w8
0000000000261ab4	ldr	x10, [sp, #0x1b0]
0000000000261ab8	cmp	w9, #0x0
0000000000261abc	csel	x8, x10, x8, lt
0000000000261ac0	sub	x3, x8, #0x6
0000000000261ac4	sub	x0, x29, #0xd0
0000000000261ac8	add	x1, sp, #0x1c0
0000000000261acc	add	x4, sp, #0x78
0000000000261ad0	mov	x2, #0x0
0000000000261ad4	bl	0x575548 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2ERKS5_mmRKS4_
0000000000261ad8	ldrsb	w8, [sp, #0x1bf]
0000000000261adc	tbz	w8, #0x1f, 0x261ae8
0000000000261ae0	ldr	x0, [sp, #0x1a8]
0000000000261ae4	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000261ae8	ldrsb	w8, [sp, #0x1d7]
0000000000261aec	tbz	w8, #0x1f, 0x261af8
0000000000261af0	ldr	x0, [sp, #0x1c0]
0000000000261af4	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000261af8	ldrb	w8, [x19, #0x1f]
0000000000261afc	sxtb	w9, w8
0000000000261b00	ldr	x10, [x19, #0x10]
0000000000261b04	cmp	w9, #0x0
0000000000261b08	csel	x2, x10, x8, lt
0000000000261b0c	ldurb	w9, [x29, #-0xb9]
0000000000261b10	sxtb	w22, w9
0000000000261b14	ldur	x10, [x29, #-0xc8]
0000000000261b18	cmp	w22, #0x0
0000000000261b1c	csel	x9, x10, x9, lt
0000000000261b20	cmp	x2, x9
0000000000261b24	b.ne	0x261b6c
0000000000261b28	ldur	x9, [x29, #-0xd0]
0000000000261b2c	cmp	w22, #0x0
0000000000261b30	csel	x1, x9, x24, lt
0000000000261b34	tbnz	w8, #0x7, 0x261b9c
0000000000261b38	cbz	x2, 0x261bb4
0000000000261b3c	sub	x8, x8, #0x1
0000000000261b40	mov	x9, x23
0000000000261b44	ldrb	w10, [x9], #0x1
0000000000261b48	ldrb	w11, [x1], #0x1
0000000000261b4c	cmp	w10, w11
0000000000261b50	cset	w25, eq
0000000000261b54	ccmp	x8, #0x0, #0x4, eq
0000000000261b58	sub	x8, x8, #0x1
0000000000261b5c	b.ne	0x261b44
0000000000261b60	tbnz	w22, #0x1f, 0x261b74
0000000000261b64	tbz	w25, #0x0, 0x261b80
0000000000261b68	b	0x261bc4
0000000000261b6c	mov	w25, #0x0
0000000000261b70	tbz	w22, #0x1f, 0x261b64
0000000000261b74	ldur	x0, [x29, #-0xd0]
0000000000261b78	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000261b7c	tbnz	w25, #0x0, 0x261bc4
0000000000261b80	mov	x0, x20
0000000000261b84	bl	__ZN5boost6detail12shared_countD2Ev
0000000000261b88	add	x21, x21, #0x10
0000000000261b8c	ldr	x8, [sp, #0xa0]
0000000000261b90	cmp	x21, x8
0000000000261b94	b.ne	0x261a64
0000000000261b98	b	0x261bc0
0000000000261b9c	ldr	x0, [x23]
0000000000261ba0	bl	0x575e84 ; symbol stub for: _memcmp
0000000000261ba4	cmp	w0, #0x0
0000000000261ba8	cset	w25, eq
0000000000261bac	tbz	w22, #0x1f, 0x261b64
0000000000261bb0	b	0x261b74
0000000000261bb4	mov	w25, #0x1
0000000000261bb8	tbz	w22, #0x1f, 0x261b64
0000000000261bbc	b	0x261b74
0000000000261bc0	stp	xzr, xzr, [sp]
0000000000261bc4	add	x8, sp, #0x98
0000000000261bc8	stur	x8, [x29, #-0xd0]
0000000000261bcc	sub	x0, x29, #0xd0
0000000000261bd0	bl	__ZNSt3__16vectorIN5boost10shared_ptrI16MacFileReferenceEENS_9allocatorIS4_EEE16__destroy_vectorclB8ue170006Ev
0000000000261bd4	ldr	x20, [sp]
0000000000261bd8	cbz	x20, 0x261efc
0000000000261bdc	mov	x0, x20
0000000000261be0	bl	__ZNK13FileInterface11GetFileTypeEv
0000000000261be4	cbnz	w0, 0x261bf8
0000000000261be8	mov	x0, x20
0000000000261bec	mov	w1, #0x784d
0000000000261bf0	movk	w1, #0x4364, lsl #16
0000000000261bf4	bl	__ZN13FileInterface11SetFileTypeE14FinderFileType
0000000000261bf8	stp	xzr, xzr, [sp, #0x10]
0000000000261bfc	str	xzr, [sp, #0x20]
0000000000261c00	add	x1, sp, #0x10
0000000000261c04	mov	x0, x20
0000000000261c08	bl	__Z14ReadFileBufferP6CwFileRNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE
0000000000261c0c	cbz	w0, 0x261c18
0000000000261c10	mov	x20, #0x0
0000000000261c14	b	0x261e44
0000000000261c18	stp	xzr, xzr, [sp, #0x1a8]
0000000000261c1c	str	xzr, [sp, #0x1b8]
0000000000261c20	adrp	x1, 948 ; 0x615000
0000000000261c24	add	x1, x1, #0xd3d ; literal pool for: "chemical/x-cdxml"
0000000000261c28	sub	x0, x29, #0xd0
0000000000261c2c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000261c30	add	x8, sp, #0x1a8
0000000000261c34	add	x8, x8, #0x10
0000000000261c38	str	x8, [sp, #0xb8]
0000000000261c3c	mov	w0, #0x18
0000000000261c40	bl	0x5759bc ; symbol stub for: __Znwm
0000000000261c44	stp	x0, x0, [sp, #0x98]
0000000000261c48	add	x8, x0, #0x18
0000000000261c4c	ldur	q0, [x29, #-0xd0]
0000000000261c50	str	q0, [x0]
0000000000261c54	ldur	x9, [x29, #-0xc0]
0000000000261c58	str	x9, [x0, #0x10]
0000000000261c5c	stp	xzr, xzr, [x29, #-0xd0]
0000000000261c60	stur	xzr, [x29, #-0xc0]
0000000000261c64	stp	x8, x8, [sp, #0xa8]
0000000000261c68	add	x0, sp, #0x1a8
0000000000261c6c	add	x1, sp, #0x98
0000000000261c70	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE26__swap_out_circular_bufferERNS_14__split_bufferIS6_RS7_EE
0000000000261c74	add	x0, sp, #0x98
0000000000261c78	bl	__ZNSt3__114__split_bufferINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEERNS4_IS6_EEED2Ev
0000000000261c7c	ldursb	w8, [x29, #-0xb9]
0000000000261c80	tbz	w8, #0x1f, 0x261c8c
0000000000261c84	ldur	x0, [x29, #-0xd0]
0000000000261c88	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000261c8c	add	x0, sp, #0x98
0000000000261c90	add	x1, sp, #0x10
0000000000261c94	mov	w2, #0x8
0000000000261c98	bl	__ZNSt3__119basic_istringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006ERKNS_12basic_stringIcS2_S4_EEj
0000000000261c9c	sub	x8, x29, #0xd0
0000000000261ca0	add	x0, sp, #0x98
0000000000261ca4	bl	0x5755d8 ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEE5tellgEv
0000000000261ca8	add	x0, sp, #0x98
0000000000261cac	add	x1, sp, #0x96
0000000000261cb0	mov	w2, #0x2
0000000000261cb4	bl	0x5755b4 ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEE4readEPcl
0000000000261cb8	ldr	x2, [sp, #0xa0]
0000000000261cbc	add	x0, sp, #0x78
0000000000261cc0	add	x1, sp, #0x96
0000000000261cc4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006EPKcm
0000000000261cc8	ldr	x8, [sp, #0x98]
0000000000261ccc	ldur	x8, [x8, #-0x18]
0000000000261cd0	add	x9, sp, #0x98
0000000000261cd4	add	x0, x9, x8
0000000000261cd8	mov	w1, #0x0
0000000000261cdc	bl	0x5758cc ; symbol stub for: __ZNSt3__18ios_base5clearEj
0000000000261ce0	ldp	q0, q1, [x29, #-0x70]
0000000000261ce4	stp	q0, q1, [sp, #0x220]
0000000000261ce8	ldur	x8, [x29, #-0x50]
0000000000261cec	str	x8, [sp, #0x240]
0000000000261cf0	ldp	q0, q1, [x29, #-0xb0]
0000000000261cf4	stp	q0, q1, [sp, #0x1e0]
0000000000261cf8	ldp	q1, q0, [x29, #-0x90]
0000000000261cfc	stp	q1, q0, [sp, #0x200]
0000000000261d00	ldp	q1, q0, [x29, #-0xd0]
0000000000261d04	stp	q1, q0, [sp, #0x1c0]
0000000000261d08	add	x0, sp, #0x98
0000000000261d0c	add	x1, sp, #0x1c0
0000000000261d10	bl	0x5755c0 ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEE5seekgENS_4fposI11__mbstate_tEE
0000000000261d14	stp	xzr, xzr, [sp, #0x68]
0000000000261d18	stp	xzr, xzr, [sp, #0x58]
0000000000261d1c	adrp	x1, 948 ; 0x615000
0000000000261d20	add	x1, x1, #0xd3d ; literal pool for: "chemical/x-cdxml"
0000000000261d24	add	x0, sp, #0x28
0000000000261d28	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000261d2c	add	x8, sp, #0x40
0000000000261d30	add	x0, sp, #0x98
0000000000261d34	add	x1, sp, #0x28
0000000000261d38	add	x2, sp, #0x1a8
0000000000261d3c	add	x3, sp, #0x70
0000000000261d40	add	x5, sp, #0x58
0000000000261d44	mov	w4, #0x0
0000000000261d48	bl	0x57325c ; symbol stub for: __Z13ffReadAnyFilePNSt3__113basic_istreamIcNS_11char_traitsIcEEEERKNS_12basic_stringIcS2_NS_9allocatorIcEEEERKNS_6vectorIS8_NS6_IS8_EEEERNS_10unique_ptrI9CDXObjectNS_14default_deleteISH_EEEEiPS8_
0000000000261d4c	ldrsb	w8, [sp, #0x57]
0000000000261d50	tbz	w8, #0x1f, 0x261d5c
0000000000261d54	ldr	x0, [sp, #0x40]
0000000000261d58	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000261d5c	ldrsb	w8, [sp, #0x3f]
0000000000261d60	tbz	w8, #0x1f, 0x261d6c
0000000000261d64	ldr	x0, [sp, #0x28]
0000000000261d68	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000261d6c	ldr	x0, [sp, #0x70]
0000000000261d70	str	xzr, [sp, #0x70]
0000000000261d74	cbz	x0, 0x261d98
0000000000261d78	adrp	x1, 1049 ; 0x67a000
0000000000261d7c	ldr	x1, [x1, #0x8e8] ; literal pool symbol address: __ZTI9CDXObject
0000000000261d80	adrp	x2, 1049 ; 0x67a000
0000000000261d84	ldr	x2, [x2, #0x748] ; literal pool symbol address: __ZTI11CDXDocument
0000000000261d88	mov	x3, #0x0
0000000000261d8c	bl	0x575a64 ; symbol stub for: ___dynamic_cast
0000000000261d90	mov	x20, x0
0000000000261d94	b	0x261d9c
0000000000261d98	mov	x20, #0x0
0000000000261d9c	ldrsb	w8, [sp, #0x6f]
0000000000261da0	tbz	w8, #0x1f, 0x261dc4
0000000000261da4	ldr	x0, [sp, #0x58]
0000000000261da8	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000261dac	ldr	x0, [sp, #0x70]
0000000000261db0	str	xzr, [sp, #0x70]
0000000000261db4	cbz	x0, 0x261dc4
0000000000261db8	ldr	x8, [x0]
0000000000261dbc	ldr	x8, [x8, #0x48]
0000000000261dc0	blr	x8
0000000000261dc4	ldrsb	w8, [sp, #0x8f]
0000000000261dc8	tbz	w8, #0x1f, 0x261dd4
0000000000261dcc	ldr	x0, [sp, #0x78]
0000000000261dd0	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000261dd4	adrp	x22, 1049 ; 0x67a000
0000000000261dd8	ldr	x22, [x22, #0x9e8] ; literal pool symbol address: __ZTTNSt3__119basic_istringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEE
0000000000261ddc	ldr	x8, [x22]
0000000000261de0	str	x8, [sp, #0x98]
0000000000261de4	ldr	x9, [x22, #0x18]
0000000000261de8	ldur	x8, [x8, #-0x18]
0000000000261dec	add	x23, sp, #0x98
0000000000261df0	str	x9, [x23, x8]
0000000000261df4	add	x21, x23, #0x10
; ... (truncated 176 instructions)
```

### `NicknamePersistenceDelegateFileSystem::SaveNickname(Nickname const&)`

- **符号原名**：`__ZN37NicknamePersistenceDelegateFileSystem12SaveNicknameERK8Nickname`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：322 行

```asm
00000000002622e0	stp	x28, x27, [sp, #-0x40]!
00000000002622e4	stp	x22, x21, [sp, #0x10]
00000000002622e8	stp	x20, x19, [sp, #0x20]
00000000002622ec	stp	x29, x30, [sp, #0x30]
00000000002622f0	add	x29, sp, #0x30
00000000002622f4	sub	sp, sp, #0x2d0
00000000002622f8	mov	x19, x1
00000000002622fc	sub	x8, x29, #0x40
0000000000262300	mov	w0, #0x1
0000000000262304	bl	__Z23GetNicknameSaveLocationb
0000000000262308	ldur	x0, [x29, #-0x40]
000000000026230c	cbz	x0, 0x26267c
0000000000262310	ldr	x8, [x0]
0000000000262314	ldr	x8, [x8, #0x70]
0000000000262318	blr	x8
000000000026231c	cbz	w0, 0x26267c
0000000000262320	mov	x0, x19
0000000000262324	bl	__ZNK8Nickname10GetContentEv
0000000000262328	mov	x20, x0
000000000026232c	cbz	x0, 0x2626a0
0000000000262330	add	x0, sp, #0x1b8
0000000000262334	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006Ev
0000000000262338	adrp	x1, 947 ; 0x615000
000000000026233c	add	x1, x1, #0x99a ; literal pool for: "<?xml version=\"1.0\" encoding=\"UTF-8\" ?>"
0000000000262340	add	x0, sp, #0x1b8
0000000000262344	mov	w2, #0x27
0000000000262348	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000026234c	mov	x21, x0
0000000000262350	add	x22, sp, #0xd0
0000000000262354	add	x8, sp, #0xd0
0000000000262358	bl	0x5731cc ; symbol stub for: __Z10GetTextEOLv
000000000026235c	ldrb	w8, [sp, #0xe7]
0000000000262360	sxtb	w9, w8
0000000000262364	ldp	x10, x11, [sp, #0xd0]
0000000000262368	cmp	w9, #0x0
000000000026236c	csel	x1, x10, x22, lt
0000000000262370	csel	x2, x11, x8, lt
0000000000262374	mov	x0, x21
0000000000262378	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000026237c	adrp	x1, 947 ; 0x615000
0000000000262380	add	x1, x1, #0x9c2 ; literal pool for: "<!DOCTYPE CDXML SYSTEM \"https://static.chemistry.revvitycloud.com/cdxml/CDXML.dtd\" >"
0000000000262384	mov	w2, #0x54
0000000000262388	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000026238c	mov	x21, x0
0000000000262390	add	x22, sp, #0x18
0000000000262394	add	x8, sp, #0x18
0000000000262398	bl	0x5731cc ; symbol stub for: __Z10GetTextEOLv
000000000026239c	ldrb	w8, [sp, #0x2f]
00000000002623a0	sxtb	w9, w8
00000000002623a4	ldp	x10, x11, [sp, #0x18]
00000000002623a8	cmp	w9, #0x0
00000000002623ac	csel	x1, x10, x22, lt
00000000002623b0	csel	x2, x11, x8, lt
00000000002623b4	mov	x0, x21
00000000002623b8	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000002623bc	ldrsb	w8, [sp, #0x2f]
00000000002623c0	tbz	w8, #0x1f, 0x2623cc
00000000002623c4	ldr	x0, [sp, #0x18]
00000000002623c8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002623cc	ldrsb	w8, [sp, #0xe7]
00000000002623d0	tbz	w8, #0x1f, 0x2623dc
00000000002623d4	ldr	x0, [sp, #0xd0]
00000000002623d8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002623dc	add	x8, sp, #0x1b8
00000000002623e0	str	x8, [sp, #0x1b0]
00000000002623e4	add	x1, sp, #0x1b0
00000000002623e8	mov	x0, x20
00000000002623ec	bl	0x57529c ; symbol stub for: __ZNK9CDXObject8XMLWriteER11XMLDataSink
00000000002623f0	ldrb	w8, [x19, #0x1f]
00000000002623f4	sxtb	w9, w8
00000000002623f8	ldr	x10, [x19, #0x10]
00000000002623fc	cmp	w9, #0x0
0000000000262400	csel	x20, x10, x8, lt
0000000000262404	add	x1, x20, #0x6
0000000000262408	add	x21, sp, #0x198
000000000026240c	add	x0, sp, #0x198
0000000000262410	add	x2, sp, #0xd0
0000000000262414	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ENS_24__uninitialized_size_tagEmRKS4_
0000000000262418	ldrsb	w8, [sp, #0x1af]
000000000026241c	ldr	x9, [sp, #0x198]
0000000000262420	cmp	w8, #0x0
0000000000262424	csel	x21, x9, x21, lt
0000000000262428	cbz	x20, 0x26244c
000000000026242c	add	x8, x19, #0x8
0000000000262430	ldrsb	w9, [x19, #0x1f]
0000000000262434	ldr	x10, [x19, #0x8]
0000000000262438	cmp	w9, #0x0
000000000026243c	csel	x1, x10, x8, lt
0000000000262440	mov	x0, x21
0000000000262444	mov	x2, x20
0000000000262448	bl	0x575e9c ; symbol stub for: _memmove
000000000026244c	add	x8, x21, x20
0000000000262450	mov	w9, #0x6c6d
0000000000262454	strh	w9, [x8, #0x4]
0000000000262458	mov	w9, #0x632e
000000000026245c	movk	w9, #0x7864, lsl #16
0000000000262460	str	w9, [x8]
0000000000262464	strb	wzr, [x8, #0x6]
0000000000262468	ldur	x19, [x29, #-0x40]
000000000026246c	add	x8, sp, #0xd0
0000000000262470	add	x0, sp, #0x198
0000000000262474	bl	__ZN13FileReference25SConvertStringToUniStringERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000262478	ldr	x8, [x19]
000000000026247c	ldr	x9, [x8, #0x88]
0000000000262480	add	x8, sp, #0x188
0000000000262484	add	x1, sp, #0xd0
0000000000262488	mov	x0, x19
000000000026248c	blr	x9
0000000000262490	ldrsb	w8, [sp, #0xe7]
0000000000262494	tbz	w8, #0x1f, 0x2624a0
0000000000262498	ldr	x0, [sp, #0xd0]
000000000026249c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002624a0	add	x0, sp, #0xd0
00000000002624a4	add	x1, sp, #0x188
00000000002624a8	bl	__ZN6CwFileC1ERKN5boost10shared_ptrI16MacFileReferenceEE
00000000002624ac	add	x0, sp, #0x18
00000000002624b0	add	x1, sp, #0x188
00000000002624b4	bl	__ZN6CwFileC1ERKN5boost10shared_ptrI16MacFileReferenceEE
00000000002624b8	add	x0, sp, #0x18
00000000002624bc	bl	__ZNK13FileInterface9TestExistEv
00000000002624c0	mov	x19, x0
00000000002624c4	cbz	w0, 0x26258c
00000000002624c8	add	x0, sp, #0x18
00000000002624cc	mov	w1, #0x1
00000000002624d0	bl	__ZN13FileInterface11SetWritableEb
00000000002624d4	add	x0, sp, #0x18
00000000002624d8	mov	w1, #0x4d44
00000000002624dc	movk	w1, #0x4348, lsl #16
00000000002624e0	bl	__ZN13FileInterface10CreateFileEj
00000000002624e4	mov	x20, x0
00000000002624e8	cbnz	w0, 0x262558
00000000002624ec	add	x0, sp, #0x18
00000000002624f0	bl	__ZNK13FileInterface6IsOpenEv
00000000002624f4	tbnz	w0, #0x0, 0x262510
00000000002624f8	add	x0, sp, #0x18
00000000002624fc	mov	w1, #0x4d44
0000000000262500	movk	w1, #0x4348, lsl #16
0000000000262504	bl	__ZN13FileInterface4OpenEj
0000000000262508	mov	x20, x0
000000000026250c	cbnz	w0, 0x262558
0000000000262510	add	x8, sp, #0x1b8
0000000000262514	add	x0, x8, #0x8
0000000000262518	mov	x20, sp
000000000026251c	mov	x8, sp
0000000000262520	bl	0x575314 ; symbol stub for: __ZNKSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEE3strEv
0000000000262524	ldrb	w8, [sp, #0x17]
0000000000262528	sxtb	w9, w8
000000000026252c	ldp	x10, x11, [sp]
0000000000262530	cmp	w9, #0x0
0000000000262534	csel	x1, x10, x20, lt
0000000000262538	csel	x2, x11, x8, lt
000000000026253c	add	x0, sp, #0x18
0000000000262540	bl	__ZN13FileInterface5WriteEPKvm
0000000000262544	mov	x20, x0
0000000000262548	ldrsb	w8, [sp, #0x17]
000000000026254c	tbz	w8, #0x1f, 0x262558
0000000000262550	ldr	x0, [sp]
0000000000262554	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000262558	add	x0, sp, #0x18
000000000026255c	bl	__ZN13FileInterface5CloseEv
0000000000262560	orr	w8, w19, w20
0000000000262564	cbnz	w8, 0x262578
0000000000262568	add	x0, sp, #0x18
000000000026256c	add	x1, sp, #0xd0
0000000000262570	bl	__ZN6CwFile8ExchangeEPS_
0000000000262574	b	0x262584
0000000000262578	cbz	w20, 0x26259c
000000000026257c	add	x0, sp, #0x18
0000000000262580	bl	__ZN6CwFile10DeleteFileEv
0000000000262584	mov	x20, x0
0000000000262588	b	0x26259c
000000000026258c	add	x0, sp, #0x18
0000000000262590	bl	__ZN6CwFile11GetTempFileEPS_
0000000000262594	mov	x20, x0
0000000000262598	cbz	w0, 0x2624c8
000000000026259c	adrp	x8, 1073 ; 0x693000
00000000002625a0	add	x8, x8, #0x88
00000000002625a4	add	x19, x8, #0x10
00000000002625a8	str	x19, [sp, #0x18]
00000000002625ac	add	x8, sp, #0x18
00000000002625b0	add	x0, x8, #0x48
00000000002625b4	bl	__ZN16MacFileReferenceD1Ev
00000000002625b8	add	x0, sp, #0x18
00000000002625bc	bl	__ZN13FileInterfaceD2Ev
00000000002625c0	str	x19, [sp, #0xd0]
00000000002625c4	add	x8, sp, #0xd0
00000000002625c8	add	x0, x8, #0x48
00000000002625cc	bl	__ZN16MacFileReferenceD1Ev
00000000002625d0	add	x0, sp, #0xd0
00000000002625d4	bl	__ZN13FileInterfaceD2Ev
00000000002625d8	add	x8, sp, #0x188
00000000002625dc	add	x0, x8, #0x8
00000000002625e0	bl	__ZN5boost6detail12shared_countD2Ev
00000000002625e4	ldrsb	w8, [sp, #0x1af]
00000000002625e8	tbz	w8, #0x1f, 0x2625f4
00000000002625ec	ldr	x0, [sp, #0x198]
00000000002625f0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002625f4	adrp	x21, 1048 ; 0x67a000
00000000002625f8	ldr	x21, [x21, #0x9f0] ; literal pool symbol address: __ZTTNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEE
00000000002625fc	ldr	x8, [x21]
0000000000262600	str	x8, [sp, #0x1b8]
0000000000262604	ldr	x9, [x21, #0x18]
0000000000262608	ldur	x8, [x8, #-0x18]
000000000026260c	add	x22, sp, #0x1b8
0000000000262610	str	x9, [x22, x8]
0000000000262614	add	x19, x22, #0x8
0000000000262618	adrp	x8, 1048 ; 0x67a000
000000000026261c	ldr	x8, [x8, #0xab8] ; literal pool symbol address: __ZTVNSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEEE
0000000000262620	add	x8, x8, #0x10
0000000000262624	str	x8, [sp, #0x1c0]
0000000000262628	ldrsb	w8, [sp, #0x217]
000000000026262c	tbz	w8, #0x1f, 0x262638
0000000000262630	ldr	x0, [sp, #0x200]
0000000000262634	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000262638	mov	x0, x19
000000000026263c	bl	0x57574c ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEED2Ev
0000000000262640	add	x1, x21, #0x8
0000000000262644	add	x0, sp, #0x1b8
0000000000262648	bl	0x57568c ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEED2Ev
000000000026264c	add	x0, x22, #0x70
0000000000262650	bl	0x5758e4 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
0000000000262654	cbnz	w20, 0x262680
0000000000262658	sub	x8, x29, #0x40
000000000026265c	add	x0, x8, #0x8
0000000000262660	bl	__ZN5boost6detail12shared_countD2Ev
0000000000262664	add	sp, sp, #0x2d0
0000000000262668	ldp	x29, x30, [sp, #0x30]
000000000026266c	ldp	x20, x19, [sp, #0x20]
0000000000262670	ldp	x22, x21, [sp, #0x10]
0000000000262674	ldp	x28, x27, [sp], #0x40
0000000000262678	ret
000000000026267c	mov	w20, #0xffce
0000000000262680	mov	w0, #0x2
0000000000262684	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
0000000000262688	strh	w20, [x0]
000000000026268c	adrp	x1, 1048 ; 0x67a000
0000000000262690	ldr	x1, [x1, #0x9b8] ; literal pool symbol address: __ZTIs
0000000000262694	mov	x2, #0x0
0000000000262698	bl	0x575a58 ; symbol stub for: ___cxa_throw
000000000026269c	b	0x2626c0
00000000002626a0	mov	w0, #0x2
00000000002626a4	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
00000000002626a8	mov	w8, #0xffce
00000000002626ac	strh	w8, [x0]
00000000002626b0	adrp	x1, 1048 ; 0x67a000
00000000002626b4	ldr	x1, [x1, #0x9b8] ; literal pool symbol address: __ZTIs
00000000002626b8	mov	x2, #0x0
00000000002626bc	bl	0x575a58 ; symbol stub for: ___cxa_throw
00000000002626c0	brk	#0x1
00000000002626c4	mov	x19, x0
; ... (truncated 72 instructions)
```

### `NicknamePersistenceDelegateFileSystem::SaveAllNicknames(NicknameService const&)`

- **符号原名**：`__ZN37NicknamePersistenceDelegateFileSystem16SaveAllNicknamesERK15NicknameService`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：138 行

```asm
00000000002620b8	sub	sp, sp, #0xa0
00000000002620bc	stp	x22, x21, [sp, #0x70]
00000000002620c0	stp	x20, x19, [sp, #0x80]
00000000002620c4	stp	x29, x30, [sp, #0x90]
00000000002620c8	add	x29, sp, #0x90
00000000002620cc	mov	x20, x1
00000000002620d0	mov	x19, x0
00000000002620d4	sub	x8, x29, #0x30
00000000002620d8	mov	w0, #0x1
00000000002620dc	bl	__Z23GetNicknameSaveLocationb
00000000002620e0	ldur	x0, [x29, #-0x30]
00000000002620e4	cbz	x0, 0x262190
00000000002620e8	ldr	x8, [x0]
00000000002620ec	ldr	x8, [x8, #0x70]
00000000002620f0	blr	x8
00000000002620f4	cbz	w0, 0x262190
00000000002620f8	ldur	x0, [x29, #-0x30]
00000000002620fc	ldr	x8, [x0]
0000000000262100	ldr	x8, [x8, #0x68]
0000000000262104	blr	x8
0000000000262108	tbz	w0, #0x0, 0x262190
000000000026210c	ldr	x8, [x20]
0000000000262110	ldr	x9, [x8, #0x28]
0000000000262114	add	x22, sp, #0x48
0000000000262118	add	x8, sp, #0x48
000000000026211c	mov	x0, x20
0000000000262120	blr	x9
0000000000262124	ldr	x21, [sp, #0x48]
0000000000262128	add	x20, x22, #0x8
000000000026212c	cmp	x21, x20
0000000000262130	b.eq	0x262180
0000000000262134	ldr	x1, [x21, #0x20]
0000000000262138	ldr	x8, [x19]
000000000026213c	ldr	x8, [x8, #0x28]
0000000000262140	mov	x0, x19
0000000000262144	blr	x8
0000000000262148	ldr	x9, [x21, #0x8]
000000000026214c	cbz	x9, 0x262160
0000000000262150	mov	x8, x9
0000000000262154	ldr	x9, [x9]
0000000000262158	cbnz	x9, 0x262150
000000000026215c	b	0x262174
0000000000262160	ldr	x8, [x21, #0x10]
0000000000262164	ldr	x9, [x8]
0000000000262168	cmp	x9, x21
000000000026216c	mov	x21, x8
0000000000262170	b.ne	0x262160
0000000000262174	mov	x21, x8
0000000000262178	cmp	x8, x20
000000000026217c	b.ne	0x262134
0000000000262180	ldr	x1, [sp, #0x50]
0000000000262184	add	x0, sp, #0x48
0000000000262188	bl	__ZNSt3__16__treeIP8NicknameNS1_18NicknameComparatorENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000026218c	b	0x26222c
0000000000262190	adrp	x1, 946 ; 0x614000
0000000000262194	add	x1, x1, #0xcff ; literal pool for: ""
0000000000262198	add	x0, sp, #0x48
000000000026219c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002621a0	adrp	x1, 946 ; 0x614000
00000000002621a4	add	x1, x1, #0xcff ; literal pool for: ""
00000000002621a8	add	x0, sp, #0x30
00000000002621ac	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002621b0	adrp	x1, 946 ; 0x614000
00000000002621b4	add	x1, x1, #0xcff ; literal pool for: ""
00000000002621b8	add	x0, sp, #0x18
00000000002621bc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002621c0	adrp	x1, 946 ; 0x614000
00000000002621c4	add	x1, x1, #0xcff ; literal pool for: ""
00000000002621c8	mov	x0, sp
00000000002621cc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002621d0	add	x2, sp, #0x48
00000000002621d4	add	x3, sp, #0x30
00000000002621d8	add	x4, sp, #0x18
00000000002621dc	mov	x5, sp
00000000002621e0	mov	w0, #0x0
00000000002621e4	mov	w1, #0x292
00000000002621e8	bl	__Z11StringAlertssRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_S7_S7_
00000000002621ec	ldrsb	w8, [sp, #0x17]
00000000002621f0	tbz	w8, #0x1f, 0x2621fc
00000000002621f4	ldr	x0, [sp]
00000000002621f8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002621fc	ldrsb	w8, [sp, #0x2f]
0000000000262200	tbz	w8, #0x1f, 0x26220c
0000000000262204	ldr	x0, [sp, #0x18]
0000000000262208	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000026220c	ldrsb	w8, [sp, #0x47]
0000000000262210	tbz	w8, #0x1f, 0x26221c
0000000000262214	ldr	x0, [sp, #0x30]
0000000000262218	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000026221c	ldrsb	w8, [sp, #0x5f]
0000000000262220	tbz	w8, #0x1f, 0x26222c
0000000000262224	ldr	x0, [sp, #0x48]
0000000000262228	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000026222c	sub	x8, x29, #0x30
0000000000262230	add	x0, x8, #0x8
0000000000262234	bl	__ZN5boost6detail12shared_countD2Ev
0000000000262238	ldp	x29, x30, [sp, #0x90]
000000000026223c	ldp	x20, x19, [sp, #0x80]
0000000000262240	ldp	x22, x21, [sp, #0x70]
0000000000262244	add	sp, sp, #0xa0
0000000000262248	ret
000000000026224c	b	0x2622b4
0000000000262250	mov	x19, x0
0000000000262254	ldrsb	w8, [sp, #0x17]
0000000000262258	tbz	w8, #0x1f, 0x26226c
000000000026225c	ldr	x0, [sp]
0000000000262260	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000262264	b	0x26226c
0000000000262268	mov	x19, x0
000000000026226c	ldrsb	w8, [sp, #0x2f]
0000000000262270	tbz	w8, #0x1f, 0x262284
0000000000262274	ldr	x0, [sp, #0x18]
0000000000262278	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000026227c	b	0x262284
0000000000262280	mov	x19, x0
0000000000262284	ldrsb	w8, [sp, #0x47]
0000000000262288	tbz	w8, #0x1f, 0x26229c
000000000026228c	ldr	x0, [sp, #0x30]
0000000000262290	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000262294	b	0x26229c
0000000000262298	mov	x19, x0
000000000026229c	ldrsb	w8, [sp, #0x5f]
00000000002622a0	tbz	w8, #0x1f, 0x2622cc
00000000002622a4	ldr	x0, [sp, #0x48]
00000000002622a8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002622ac	b	0x2622cc
00000000002622b0	b	0x2622b4
00000000002622b4	mov	x19, x0
00000000002622b8	b	0x2622cc
00000000002622bc	mov	x19, x0
00000000002622c0	ldr	x1, [sp, #0x50]
00000000002622c4	add	x0, sp, #0x48
00000000002622c8	bl	__ZNSt3__16__treeIP8NicknameNS1_18NicknameComparatorENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000002622cc	sub	x8, x29, #0x30
00000000002622d0	add	x0, x8, #0x8
00000000002622d4	bl	__ZN5boost6detail12shared_countD2Ev
00000000002622d8	mov	x0, x19
00000000002622dc	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `NicknamePersistenceDelegateFileSystem::Load(NicknameService&) const`

- **符号原名**：`__ZNK37NicknamePersistenceDelegateFileSystem4LoadER15NicknameService`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：125 行

```asm
000000000026181c	sub	sp, sp, #0xc0
0000000000261820	stp	x24, x23, [sp, #0x80]
0000000000261824	stp	x22, x21, [sp, #0x90]
0000000000261828	stp	x20, x19, [sp, #0xa0]
000000000026182c	stp	x29, x30, [sp, #0xb0]
0000000000261830	add	x29, sp, #0xb0
0000000000261834	mov	x20, x1
0000000000261838	sub	x23, x29, #0x50
000000000026183c	sub	x8, x29, #0x50
0000000000261840	bl	__Z22GetActiveNicknameFilesv
0000000000261844	ldp	x21, x8, [x29, #-0x50]
0000000000261848	cmp	x21, x8
000000000026184c	b.eq	0x261958
0000000000261850	add	x8, sp, #0x50
0000000000261854	add	x19, x8, #0x8
0000000000261858	mov	w0, #0xb8
000000000026185c	bl	0x5759bc ; symbol stub for: __Znwm
0000000000261860	mov	x22, x0
0000000000261864	mov	x1, x21
0000000000261868	bl	__ZN6CwFileC1ERKN5boost10shared_ptrI16MacFileReferenceEE
000000000026186c	add	x0, sp, #0x50
0000000000261870	mov	x1, x22
0000000000261874	bl	__ZN5boost10shared_ptrI6CwFileEC2IS1_EEPT_
0000000000261878	ldr	x0, [sp, #0x50]
000000000026187c	ldr	x8, [x0]
0000000000261880	ldr	x9, [x8, #0x18]
0000000000261884	add	x8, sp, #0x20
0000000000261888	blr	x9
000000000026188c	ldr	x0, [sp, #0x50]
0000000000261890	ldr	x8, [x0]
0000000000261894	ldr	x9, [x8, #0x18]
0000000000261898	add	x8, sp, #0x8
000000000026189c	blr	x9
00000000002618a0	ldrb	w8, [sp, #0x1f]
00000000002618a4	sxtb	w9, w8
00000000002618a8	ldr	x10, [sp, #0x10]
00000000002618ac	cmp	w9, #0x0
00000000002618b0	csel	x8, x10, x8, lt
00000000002618b4	sub	x3, x8, #0x6
00000000002618b8	add	x0, sp, #0x38
00000000002618bc	add	x1, sp, #0x20
00000000002618c0	sub	x4, x29, #0x38
00000000002618c4	mov	x2, #0x0
00000000002618c8	bl	0x575548 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2ERKS5_mmRKS4_
00000000002618cc	ldrsb	w8, [sp, #0x1f]
00000000002618d0	tbz	w8, #0x1f, 0x2618dc
00000000002618d4	ldr	x0, [sp, #0x8]
00000000002618d8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002618dc	ldrsb	w8, [sp, #0x37]
00000000002618e0	tbz	w8, #0x1f, 0x2618ec
00000000002618e4	ldr	x0, [sp, #0x20]
00000000002618e8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002618ec	ldr	x8, [x20]
00000000002618f0	ldr	x8, [x8, #0x30]
00000000002618f4	add	x1, sp, #0x38
00000000002618f8	mov	x0, x20
00000000002618fc	blr	x8
0000000000261900	cbnz	x0, 0x261930
0000000000261904	mov	w0, #0x60
0000000000261908	bl	0x5759bc ; symbol stub for: __Znwm
000000000026190c	mov	x22, x0
0000000000261910	add	x1, sp, #0x38
0000000000261914	mov	x2, #0x0
0000000000261918	bl	__ZN8NicknameC2ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEPK11CDXDocument
000000000026191c	ldr	x8, [x20]
0000000000261920	ldr	x8, [x8, #0x48]
0000000000261924	mov	x0, x20
0000000000261928	mov	x1, x22
000000000026192c	blr	x8
0000000000261930	ldrsb	w8, [sp, #0x4f]
0000000000261934	tbz	w8, #0x1f, 0x261940
0000000000261938	ldr	x0, [sp, #0x38]
000000000026193c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000261940	mov	x0, x19
0000000000261944	bl	__ZN5boost6detail12shared_countD2Ev
0000000000261948	add	x21, x21, #0x10
000000000026194c	ldur	x8, [x29, #-0x48]
0000000000261950	cmp	x21, x8
0000000000261954	b.ne	0x261858
0000000000261958	str	x23, [sp, #0x38]
000000000026195c	add	x0, sp, #0x38
0000000000261960	bl	__ZNSt3__16vectorIN5boost10shared_ptrI16MacFileReferenceEENS_9allocatorIS4_EEE16__destroy_vectorclB8ue170006Ev
0000000000261964	ldp	x29, x30, [sp, #0xb0]
0000000000261968	ldp	x20, x19, [sp, #0xa0]
000000000026196c	ldp	x22, x21, [sp, #0x90]
0000000000261970	ldp	x24, x23, [sp, #0x80]
0000000000261974	add	sp, sp, #0xc0
0000000000261978	ret
000000000026197c	mov	x20, x0
0000000000261980	mov	x0, x22
0000000000261984	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000261988	b	0x261994
000000000026198c	b	0x261990
0000000000261990	mov	x20, x0
0000000000261994	ldrsb	w8, [sp, #0x4f]
0000000000261998	tbz	w8, #0x1f, 0x2619d8
000000000026199c	ldr	x0, [sp, #0x38]
00000000002619a0	b	0x2619cc
00000000002619a4	mov	x20, x0
00000000002619a8	ldrsb	w8, [sp, #0x1f]
00000000002619ac	tbz	w8, #0x1f, 0x2619c0
00000000002619b0	ldr	x0, [sp, #0x8]
00000000002619b4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002619b8	b	0x2619c0
00000000002619bc	mov	x20, x0
00000000002619c0	ldrsb	w8, [sp, #0x37]
00000000002619c4	tbz	w8, #0x1f, 0x2619d8
00000000002619c8	ldr	x0, [sp, #0x20]
00000000002619cc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002619d0	b	0x2619d8
00000000002619d4	mov	x20, x0
00000000002619d8	mov	x0, x19
00000000002619dc	bl	__ZN5boost6detail12shared_countD2Ev
00000000002619e0	b	0x2619f8
00000000002619e4	mov	x20, x0
00000000002619e8	mov	x0, x22
00000000002619ec	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002619f0	b	0x2619f8
00000000002619f4	mov	x20, x0
00000000002619f8	sub	x8, x29, #0x50
00000000002619fc	str	x8, [sp, #0x38]
0000000000261a00	add	x0, sp, #0x38
0000000000261a04	bl	__ZNSt3__16vectorIN5boost10shared_ptrI16MacFileReferenceEENS_9allocatorIS4_EEE16__destroy_vectorclB8ue170006Ev
0000000000261a08	mov	x0, x20
0000000000261a0c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `NicknamePersistenceDelegateFileSystem::DeleteNicknameWithName(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN37NicknamePersistenceDelegateFileSystem22DeleteNicknameWithNameERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：95 行

```asm
00000000002627e8	sub	sp, sp, #0x70
00000000002627ec	stp	x22, x21, [sp, #0x40]
00000000002627f0	stp	x20, x19, [sp, #0x50]
00000000002627f4	stp	x29, x30, [sp, #0x60]
00000000002627f8	add	x29, sp, #0x60
00000000002627fc	mov	x20, x1
0000000000262800	ldrb	w8, [x1, #0x17]
0000000000262804	sxtb	w9, w8
0000000000262808	ldr	x10, [x1, #0x8]
000000000026280c	cmp	w9, #0x0
0000000000262810	csel	x19, x10, x8, lt
0000000000262814	add	x1, x19, #0x6
0000000000262818	add	x21, sp, #0x28
000000000026281c	add	x0, sp, #0x28
0000000000262820	add	x2, sp, #0x10
0000000000262824	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ENS_24__uninitialized_size_tagEmRKS4_
0000000000262828	ldrsb	w8, [sp, #0x3f]
000000000026282c	ldr	x9, [sp, #0x28]
0000000000262830	cmp	w8, #0x0
0000000000262834	csel	x21, x9, x21, lt
0000000000262838	cbz	x19, 0x262858
000000000026283c	ldrsb	w8, [x20, #0x17]
0000000000262840	ldr	x9, [x20]
0000000000262844	cmp	w8, #0x0
0000000000262848	csel	x1, x9, x20, lt
000000000026284c	mov	x0, x21
0000000000262850	mov	x2, x19
0000000000262854	bl	0x575e9c ; symbol stub for: _memmove
0000000000262858	add	x8, x21, x19
000000000026285c	mov	w9, #0x6c6d
0000000000262860	strh	w9, [x8, #0x4]
0000000000262864	mov	w9, #0x632e
0000000000262868	movk	w9, #0x7864, lsl #16
000000000026286c	str	w9, [x8]
0000000000262870	strb	wzr, [x8, #0x6]
0000000000262874	add	x8, sp, #0x10
0000000000262878	bl	__Z22GetActiveNicknameFilesv
000000000026287c	ldp	x20, x8, [sp, #0x10]
0000000000262880	cmp	x20, x8
0000000000262884	b.eq	0x2628f0
0000000000262888	mov	x8, sp
000000000026288c	add	x19, x8, #0x8
0000000000262890	mov	w21, #0x1
0000000000262894	ldr	x0, [x20]
0000000000262898	str	x0, [sp]
000000000026289c	ldr	x8, [x20, #0x8]
00000000002628a0	str	x8, [sp, #0x8]
00000000002628a4	cbz	x8, 0x2628b0
00000000002628a8	add	x8, x8, #0x8
00000000002628ac	ldadd	w21, w8, [x8]
00000000002628b0	ldr	x8, [x0]
00000000002628b4	ldr	x8, [x8, #0x58]
00000000002628b8	add	x1, sp, #0x28
00000000002628bc	blr	x8
00000000002628c0	cbnz	w0, 0x2628e0
00000000002628c4	mov	x0, x19
00000000002628c8	bl	__ZN5boost6detail12shared_countD2Ev
00000000002628cc	ldr	x8, [sp, #0x18]
00000000002628d0	add	x20, x20, #0x10
00000000002628d4	cmp	x20, x8
00000000002628d8	b.ne	0x262894
00000000002628dc	b	0x2628f0
00000000002628e0	mov	x0, sp
00000000002628e4	bl	__Z18RemoveNicknameFileRKN5boost10shared_ptrI16MacFileReferenceEE
00000000002628e8	mov	x0, x19
00000000002628ec	bl	__ZN5boost6detail12shared_countD2Ev
00000000002628f0	add	x8, sp, #0x10
00000000002628f4	str	x8, [sp]
00000000002628f8	mov	x0, sp
00000000002628fc	bl	__ZNSt3__16vectorIN5boost10shared_ptrI16MacFileReferenceEENS_9allocatorIS4_EEE16__destroy_vectorclB8ue170006Ev
0000000000262900	ldrsb	w8, [sp, #0x3f]
0000000000262904	tbz	w8, #0x1f, 0x262910
0000000000262908	ldr	x0, [sp, #0x28]
000000000026290c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000262910	ldp	x29, x30, [sp, #0x60]
0000000000262914	ldp	x20, x19, [sp, #0x50]
0000000000262918	ldp	x22, x21, [sp, #0x40]
000000000026291c	add	sp, sp, #0x70
0000000000262920	ret
0000000000262924	b	0x262930
0000000000262928	mov	x20, x0
000000000026292c	b	0x26294c
0000000000262930	mov	x20, x0
0000000000262934	mov	x0, x19
0000000000262938	bl	__ZN5boost6detail12shared_countD2Ev
000000000026293c	add	x8, sp, #0x10
0000000000262940	str	x8, [sp]
0000000000262944	mov	x0, sp
0000000000262948	bl	__ZNSt3__16vectorIN5boost10shared_ptrI16MacFileReferenceEENS_9allocatorIS4_EEE16__destroy_vectorclB8ue170006Ev
000000000026294c	ldrsb	w8, [sp, #0x3f]
0000000000262950	tbz	w8, #0x1f, 0x26295c
0000000000262954	ldr	x0, [sp, #0x28]
0000000000262958	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000026295c	mov	x0, x20
0000000000262960	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

