# 类反汇编规范：`ExtensionMap`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：9

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ExtensionMap::~ExtensionMap()` | 1357 | Complex |
| `ExtensionMap::~ExtensionMap()` | 16 | Medium |
| `ExtensionMap::ExtensionMap(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 174 | Complex |
| `ExtensionMap::Init(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, FinderFileType, CdFilterType, FinderFileType)` | 16 | Medium |
| `ExtensionMap::ExtensionMap(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 1 | Trivial/Inline |
| `ExtensionMap::ExtensionMap(FinderFileType)` | 123 | Complex |
| `ExtensionMap::ExtensionMap(FinderFileType)` | 1 | Trivial/Inline |
| `ExtensionMap::ExtensionMap(CdFilterType)` | 123 | Complex |
| `ExtensionMap::ExtensionMap(CdFilterType)` | 1 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ExtensionMap::~ExtensionMap()`

- **符号原名**：`__ZN12ExtensionMapD1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：1357 行

```asm
0000000000019e10	stp	x20, x19, [sp, #-0x20]!
0000000000019e14	stp	x29, x30, [sp, #0x10]
0000000000019e18	add	x29, sp, #0x10
0000000000019e1c	mov	x19, x0
0000000000019e20	adrp	x8, 1635 ; 0x67c000
0000000000019e24	add	x8, x8, #0x2e0
0000000000019e28	add	x8, x8, #0x10
0000000000019e2c	str	x8, [x0]
0000000000019e30	ldrsb	w8, [x0, #0x1f]
0000000000019e34	tbz	w8, #0x1f, 0x19e40
0000000000019e38	ldr	x0, [x19, #0x8]
0000000000019e3c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000019e40	mov	x0, x19
0000000000019e44	ldp	x29, x30, [sp, #0x10]
0000000000019e48	ldp	x20, x19, [sp], #0x20
0000000000019e4c	ret
-[CDTemplateManager restorePreferences]:
0000000000019e50	sub	sp, sp, #0x110
0000000000019e54	stp	x28, x27, [sp, #0xd0]
0000000000019e58	stp	x22, x21, [sp, #0xe0]
0000000000019e5c	stp	x20, x19, [sp, #0xf0]
0000000000019e60	stp	x29, x30, [sp, #0x100]
0000000000019e64	add	x29, sp, #0x100
0000000000019e68	adrp	x8, 1633 ; 0x67a000
0000000000019e6c	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
0000000000019e70	ldr	x8, [x8]
0000000000019e74	stur	x8, [x29, #-0x38]
0000000000019e78	movi.2d	v0, #0000000000000000
0000000000019e7c	stp	q0, q0, [sp]
0000000000019e80	stp	q0, q0, [sp, #0x20]
0000000000019e84	ldr	x0, [x0, #0x8]
0000000000019e88	bl	0x575fe0 ; symbol stub for: _objc_retain
0000000000019e8c	mov	x19, x0
0000000000019e90	mov	x2, sp
0000000000019e94	add	x3, sp, #0x48
0000000000019e98	mov	w4, #0x10
0000000000019e9c	bl	"_objc_msgSend$countByEnumeratingWithState:objects:count:"
0000000000019ea0	mov	x20, x0
0000000000019ea4	cbz	x0, 0x19f00
0000000000019ea8	ldr	x8, [sp, #0x10]
0000000000019eac	ldr	x21, [x8]
0000000000019eb0	mov	x22, #0x0
0000000000019eb4	ldr	x8, [sp, #0x10]
0000000000019eb8	ldr	x8, [x8]
0000000000019ebc	cmp	x8, x21
0000000000019ec0	b.eq	0x19ecc
0000000000019ec4	mov	x0, x19
0000000000019ec8	bl	0x575f5c ; symbol stub for: _objc_enumerationMutation
0000000000019ecc	ldr	x8, [sp, #0x8]
0000000000019ed0	ldr	x0, [x8, x22, lsl #3]
0000000000019ed4	bl	_objc_msgSend$restoreFromPreferences
0000000000019ed8	add	x22, x22, #0x1
0000000000019edc	cmp	x20, x22
0000000000019ee0	b.ne	0x19eb4
0000000000019ee4	mov	x2, sp
0000000000019ee8	add	x3, sp, #0x48
0000000000019eec	mov	x0, x19
0000000000019ef0	mov	w4, #0x10
0000000000019ef4	bl	"_objc_msgSend$countByEnumeratingWithState:objects:count:"
0000000000019ef8	mov	x20, x0
0000000000019efc	cbnz	x0, 0x19eb0
0000000000019f00	mov	x0, x19
0000000000019f04	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000019f08	ldur	x8, [x29, #-0x38]
0000000000019f0c	adrp	x9, 1633 ; 0x67a000
0000000000019f10	ldr	x9, [x9, #0xd70] ; literal pool symbol address: ___stack_chk_guard
0000000000019f14	ldr	x9, [x9]
0000000000019f18	cmp	x9, x8
0000000000019f1c	b.ne	0x19f38
0000000000019f20	ldp	x29, x30, [sp, #0x100]
0000000000019f24	ldp	x20, x19, [sp, #0xf0]
0000000000019f28	ldp	x22, x21, [sp, #0xe0]
0000000000019f2c	ldp	x28, x27, [sp, #0xd0]
0000000000019f30	add	sp, sp, #0x110
0000000000019f34	ret
0000000000019f38	bl	0x575ac4 ; symbol stub for: ___stack_chk_fail
0000000000019f3c	b	0x19f44
0000000000019f40	b	0x19f44
0000000000019f44	mov	x20, x0
0000000000019f48	mov	x0, x19
0000000000019f4c	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000019f50	mov	x0, x20
0000000000019f54	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
-[CDTemplateManager addTemplateWrapper:]:
0000000000019f58	stp	x20, x19, [sp, #-0x20]!
0000000000019f5c	stp	x29, x30, [sp, #0x10]
0000000000019f60	add	x29, sp, #0x10
0000000000019f64	mov	x20, x0
0000000000019f68	mov	x0, x2
0000000000019f6c	bl	0x575fe0 ; symbol stub for: _objc_retain
0000000000019f70	mov	x19, x0
0000000000019f74	adrp	x2, 1687 ; 0x6b0000
0000000000019f78	add	x2, x2, #0xf58 ; Objc cfstring ref: @"bad cfstring ref"
0000000000019f7c	mov	x0, x20
0000000000019f80	bl	"_objc_msgSend$willChangeValueForKey:"
0000000000019f84	ldr	x0, [x20, #0x8]
0000000000019f88	mov	x2, x19
0000000000019f8c	bl	"_objc_msgSend$addObject:"
0000000000019f90	adrp	x2, 1687 ; 0x6b0000
0000000000019f94	add	x2, x2, #0xf58 ; Objc cfstring ref: @"bad cfstring ref"
0000000000019f98	mov	x0, x20
0000000000019f9c	bl	"_objc_msgSend$didChangeValueForKey:"
0000000000019fa0	mov	x0, x19
0000000000019fa4	ldp	x29, x30, [sp, #0x10]
0000000000019fa8	ldp	x20, x19, [sp], #0x20
0000000000019fac	b	0x575fd4 ; symbol stub for: _objc_release
0000000000019fb0	mov	x20, x0
0000000000019fb4	mov	x0, x19
0000000000019fb8	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000019fbc	mov	x0, x20
0000000000019fc0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
-[CDTemplateManager removeTemplateWrapper:]:
0000000000019fc4	stp	x22, x21, [sp, #-0x30]!
0000000000019fc8	stp	x20, x19, [sp, #0x10]
0000000000019fcc	stp	x29, x30, [sp, #0x20]
0000000000019fd0	add	x29, sp, #0x20
0000000000019fd4	mov	x20, x0
0000000000019fd8	mov	x0, x2
0000000000019fdc	bl	0x575fe0 ; symbol stub for: _objc_retain
0000000000019fe0	mov	x19, x0
0000000000019fe4	adrp	x2, 1687 ; 0x6b0000
0000000000019fe8	add	x2, x2, #0xf58 ; Objc cfstring ref: @"bad cfstring ref"
0000000000019fec	mov	x0, x20
0000000000019ff0	bl	"_objc_msgSend$willChangeValueForKey:"
0000000000019ff4	add	x21, x20, #0x10
0000000000019ff8	mov	x0, x21
0000000000019ffc	bl	0x575f8c ; symbol stub for: _objc_loadWeakRetained
000000000001a000	mov	x22, x0
000000000001a004	bl	0x575fd4 ; symbol stub for: _objc_release
000000000001a008	cmp	x22, x19
000000000001a00c	b.ne	0x1a01c
000000000001a010	mov	x0, x21
000000000001a014	mov	x1, #0x0
000000000001a018	bl	0x576040 ; symbol stub for: _objc_storeWeak
000000000001a01c	mov	x0, x19
000000000001a020	bl	_objc_msgSend$willRemoveFromTemplateManager
000000000001a024	ldr	x0, [x20, #0x8]
000000000001a028	mov	x2, x19
000000000001a02c	bl	"_objc_msgSend$removeObject:"
000000000001a030	adrp	x2, 1686 ; 0x6b0000
000000000001a034	add	x2, x2, #0xf58 ; Objc cfstring ref: @"bad cfstring ref"
000000000001a038	mov	x0, x20
000000000001a03c	bl	"_objc_msgSend$didChangeValueForKey:"
000000000001a040	mov	x0, x19
000000000001a044	ldp	x29, x30, [sp, #0x20]
000000000001a048	ldp	x20, x19, [sp, #0x10]
000000000001a04c	ldp	x22, x21, [sp], #0x30
000000000001a050	b	0x575fd4 ; symbol stub for: _objc_release
000000000001a054	mov	x20, x0
000000000001a058	mov	x0, x19
000000000001a05c	bl	0x575fd4 ; symbol stub for: _objc_release
000000000001a060	mov	x0, x20
000000000001a064	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
-[CDTemplateManager templateWrappers]:
000000000001a068	stp	x29, x30, [sp, #-0x10]!
000000000001a06c	mov	x29, sp
000000000001a070	ldr	x0, [x0, #0x8]
000000000001a074	bl	_objc_msgSend$copy
000000000001a078	ldp	x29, x30, [sp], #0x10
000000000001a07c	b	0x575f14 ; symbol stub for: _objc_autoreleaseReturnValue
-[CDTemplateManager templateWrappersForTemplateDocuments]:
000000000001a080	stp	x22, x21, [sp, #-0x30]!
000000000001a084	stp	x20, x19, [sp, #0x10]
000000000001a088	stp	x29, x30, [sp, #0x20]
000000000001a08c	add	x29, sp, #0x20
000000000001a090	mov	x20, x0
000000000001a094	adrp	x8, 1710 ; 0x6c8000
000000000001a098	ldr	x0, [x8, #0x7a8] ; Objc class ref: bad class ref
000000000001a09c	adrp	x2, 1634 ; 0x67c000
000000000001a0a0	add	x2, x2, #0x280
000000000001a0a4	bl	"_objc_msgSend$predicateWithBlock:"
000000000001a0a8	mov	x29, x29
000000000001a0ac	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000001a0b0	mov	x19, x0
000000000001a0b4	ldr	x0, [x20, #0x8]
000000000001a0b8	mov	x2, x19
000000000001a0bc	bl	"_objc_msgSend$filteredArrayUsingPredicate:"
000000000001a0c0	mov	x29, x29
000000000001a0c4	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000001a0c8	mov	x20, x0
000000000001a0cc	adrp	x8, 1710 ; 0x6c8000
000000000001a0d0	ldr	x0, [x8, #0x7a0] ; Objc class ref: bad class ref
000000000001a0d4	mov	x2, x20
000000000001a0d8	bl	"_objc_msgSend$sortArray:"
000000000001a0dc	mov	x29, x29
000000000001a0e0	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000001a0e4	mov	x21, x0
000000000001a0e8	mov	x0, x20
000000000001a0ec	bl	0x575fd4 ; symbol stub for: _objc_release
000000000001a0f0	mov	x0, x19
000000000001a0f4	bl	0x575fd4 ; symbol stub for: _objc_release
000000000001a0f8	mov	x0, x21
000000000001a0fc	ldp	x29, x30, [sp, #0x20]
000000000001a100	ldp	x20, x19, [sp, #0x10]
000000000001a104	ldp	x22, x21, [sp], #0x30
000000000001a108	b	0x575f14 ; symbol stub for: _objc_autoreleaseReturnValue
000000000001a10c	mov	x21, x0
000000000001a110	mov	x0, x20
000000000001a114	bl	0x575fd4 ; symbol stub for: _objc_release
000000000001a118	b	0x1a120
000000000001a11c	mov	x21, x0
000000000001a120	mov	x0, x19
000000000001a124	bl	0x575fd4 ; symbol stub for: _objc_release
000000000001a128	mov	x0, x21
000000000001a12c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
___57-[CDTemplateManager templateWrappersForTemplateDocuments]_block_invoke:
000000000001a130	stp	x24, x23, [sp, #-0x40]!
000000000001a134	stp	x22, x21, [sp, #0x10]
000000000001a138	stp	x20, x19, [sp, #0x20]
000000000001a13c	stp	x29, x30, [sp, #0x30]
000000000001a140	add	x29, sp, #0x30
000000000001a144	mov	x0, x1
000000000001a148	bl	0x575fe0 ; symbol stub for: _objc_retain
000000000001a14c	bl	0x575fe0 ; symbol stub for: _objc_retain
000000000001a150	mov	x19, x0
000000000001a154	bl	_objc_msgSend$templateDocument
000000000001a158	mov	x29, x29
000000000001a15c	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000001a160	mov	x20, x0
000000000001a164	bl	0x575fd4 ; symbol stub for: _objc_release
000000000001a168	cbz	x20, 0x1a1a8
000000000001a16c	mov	x0, x19
000000000001a170	bl	_objc_msgSend$templateDocument
000000000001a174	mov	x29, x29
000000000001a178	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000001a17c	mov	x20, x0
000000000001a180	bl	_objc_msgSend$fileType
000000000001a184	mov	x29, x29
000000000001a188	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000001a18c	mov	x21, x0
000000000001a190	adrp	x2, 1686 ; 0x6b0000
000000000001a194	add	x2, x2, #0xf18 ; Objc cfstring ref: @"bad cfstring ref"
000000000001a198	bl	"_objc_msgSend$isEqualToString:"
000000000001a19c	tbz	w0, #0x0, 0x1a21c
000000000001a1a0	mov	w22, #0x1
000000000001a1a4	b	0x1a260
000000000001a1a8	adrp	x8, 1710 ; 0x6c8000
000000000001a1ac	ldr	x0, [x8, #0x7b0] ; Objc class ref: bad class ref
000000000001a1b0	bl	_objc_msgSend$sharedDocumentController
000000000001a1b4	mov	x29, x29
000000000001a1b8	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000001a1bc	mov	x21, x0
000000000001a1c0	mov	x0, x19
000000000001a1c4	bl	_objc_msgSend$fileURL
000000000001a1c8	mov	x29, x29
000000000001a1cc	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000001a1d0	mov	x23, x0
000000000001a1d4	mov	x0, x21
000000000001a1d8	mov	x2, x23
000000000001a1dc	mov	x3, #0x0
; ... (truncated 1107 instructions)
```

### `ExtensionMap::ExtensionMap(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN12ExtensionMapC2ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：174 行

```asm
00000000000e60dc	sub	sp, sp, #0xa0
00000000000e60e0	stp	d9, d8, [sp, #0x50]
00000000000e60e4	stp	x24, x23, [sp, #0x60]
00000000000e60e8	stp	x22, x21, [sp, #0x70]
00000000000e60ec	stp	x20, x19, [sp, #0x80]
00000000000e60f0	stp	x29, x30, [sp, #0x90]
00000000000e60f4	add	x29, sp, #0x90
00000000000e60f8	mov	x21, x1
00000000000e60fc	mov	x19, x0
00000000000e6100	adrp	x8, 1430 ; 0x67c000
00000000000e6104	add	x8, x8, #0x2e0
00000000000e6108	add	x8, x8, #0x10
00000000000e610c	str	x8, [x0]
00000000000e6110	mov	x20, x0
00000000000e6114	str	xzr, [x20, #0x8]!
00000000000e6118	stp	xzr, xzr, [x0, #0x10]
00000000000e611c	adrp	x8, 1514 ; 0x6d0000
00000000000e6120	add	x8, x8, #0x488
00000000000e6124	ldaprb	w9, [x8]
00000000000e6128	adrp	x8, 1514 ; 0x6d0000
00000000000e612c	add	x8, x8, #0x470
00000000000e6130	tbz	w9, #0x0, 0xe62dc
00000000000e6134	adrp	x9, 1514 ; 0x6d0000
00000000000e6138	ldr	x9, [x9, #0x480]
00000000000e613c	cbnz	x9, 0xe6174
00000000000e6140	mov	x22, #0x0
00000000000e6144	adrp	x9, 1437 ; 0x683000
00000000000e6148	add	x9, x9, #0x168
00000000000e614c	add	x9, x9, #0x10
00000000000e6150	stp	x9, x8, [sp, #0x38]
00000000000e6154	adrp	x23, 1436 ; 0x682000
00000000000e6158	add	x23, x23, #0xbb0
00000000000e615c	add	x1, x23, x22
00000000000e6160	add	x0, sp, #0x38
00000000000e6164	bl	__ZN17AddToExtensionMapclERK24ExtensionTypeFilterEntry
00000000000e6168	add	x22, x22, #0x18
00000000000e616c	cmp	x22, #0x5b8
00000000000e6170	b.ne	0xe615c
00000000000e6174	mov	x0, x21
00000000000e6178	mov	w1, #0x2e
00000000000e617c	mov	x2, #-0x1
00000000000e6180	bl	0x5752e4 ; symbol stub for: __ZNKSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE5rfindEcm
00000000000e6184	stp	xzr, xzr, [sp, #0x20]
00000000000e6188	str	xzr, [sp, #0x30]
00000000000e618c	cmn	x0, #0x1
00000000000e6190	b.eq	0xe61d0
00000000000e6194	add	x2, x0, #0x1
00000000000e6198	add	x0, sp, #0x8
00000000000e619c	add	x4, sp, #0x48
00000000000e61a0	mov	x1, x21
00000000000e61a4	mov	x3, #-0x1
00000000000e61a8	bl	0x575548 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2ERKS5_mmRKS4_
00000000000e61ac	ldrsb	w8, [sp, #0x37]
00000000000e61b0	tbz	w8, #0x1f, 0xe61bc
00000000000e61b4	ldr	x0, [sp, #0x20]
00000000000e61b8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000e61bc	ldur	q0, [sp, #0x8]
00000000000e61c0	str	q0, [sp, #0x20]
00000000000e61c4	ldr	x8, [sp, #0x18]
00000000000e61c8	str	x8, [sp, #0x30]
00000000000e61cc	b	0xe61dc
00000000000e61d0	add	x0, sp, #0x20
00000000000e61d4	mov	x1, x21
00000000000e61d8	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000000e61dc	mov	w8, #0x0
00000000000e61e0	add	x21, sp, #0x20
00000000000e61e4	mov	w22, w8
00000000000e61e8	ldrsb	w8, [sp, #0x37]
00000000000e61ec	tbnz	w8, #0x1f, 0xe6204
00000000000e61f0	and	w8, w8, #0xff
00000000000e61f4	cmp	w22, w8
00000000000e61f8	b.hs	0xe6238
00000000000e61fc	add	x8, sp, #0x20
00000000000e6200	b	0xe6214
00000000000e6204	ldr	x8, [sp, #0x28]
00000000000e6208	cmp	x8, x22
00000000000e620c	b.ls	0xe6238
00000000000e6210	ldr	x8, [sp, #0x20]
00000000000e6214	ldrsb	w0, [x8, x22]
00000000000e6218	bl	0x575ae8 ; symbol stub for: ___tolower
00000000000e621c	ldrsb	w8, [sp, #0x37]
00000000000e6220	ldr	x9, [sp, #0x20]
00000000000e6224	cmp	w8, #0x0
00000000000e6228	csel	x8, x9, x21, lt
00000000000e622c	strb	w0, [x8, x22]
00000000000e6230	add	w8, w22, #0x1
00000000000e6234	b	0xe61e4
00000000000e6238	adrp	x0, 1514 ; 0x6d0000
00000000000e623c	add	x0, x0, #0x470
00000000000e6240	add	x1, sp, #0x20
00000000000e6244	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE24ExtensionTypeFilterEntryEENS_19__map_value_compareIS7_S9_NS_4lessIS7_EELb1EEENS5_IS9_EEE4findIS7_EENS_15__tree_iteratorIS9_PNS_11__tree_nodeIS9_PvEElEERKT_
00000000000e6248	mov	x21, x0
00000000000e624c	adrp	x8, 1514 ; 0x6d0000
00000000000e6250	add	x8, x8, #0x478
00000000000e6254	cmp	x0, x8
00000000000e6258	b.eq	0xe6298
00000000000e625c	ldr	x1, [x21, #0x38]
00000000000e6260	add	x0, sp, #0x8
00000000000e6264	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000000e6268	ldr	d8, [x21, #0x40]
00000000000e626c	ldr	w21, [x21, #0x48]
00000000000e6270	add	x1, sp, #0x8
00000000000e6274	mov	x0, x20
00000000000e6278	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000000e627c	str	d8, [x19, #0x20]
00000000000e6280	str	w21, [x19, #0x28]
00000000000e6284	ldrsb	w8, [sp, #0x1f]
00000000000e6288	tbz	w8, #0x1f, 0xe62ac
00000000000e628c	ldr	x0, [sp, #0x8]
00000000000e6290	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000e6294	b	0xe62ac
00000000000e6298	add	x1, sp, #0x20
00000000000e629c	mov	x0, x20
00000000000e62a0	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000000e62a4	str	xzr, [x19, #0x20]
00000000000e62a8	str	wzr, [x19, #0x28]
00000000000e62ac	ldrsb	w8, [sp, #0x37]
00000000000e62b0	tbz	w8, #0x1f, 0xe62bc
00000000000e62b4	ldr	x0, [sp, #0x20]
00000000000e62b8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000e62bc	mov	x0, x19
00000000000e62c0	ldp	x29, x30, [sp, #0x90]
00000000000e62c4	ldp	x20, x19, [sp, #0x80]
00000000000e62c8	ldp	x22, x21, [sp, #0x70]
00000000000e62cc	ldp	x24, x23, [sp, #0x60]
00000000000e62d0	ldp	d9, d8, [sp, #0x50]
00000000000e62d4	add	sp, sp, #0xa0
00000000000e62d8	ret
00000000000e62dc	adrp	x0, 1514 ; 0x6d0000
00000000000e62e0	add	x0, x0, #0x488
00000000000e62e4	bl	0x575a34 ; symbol stub for: ___cxa_guard_acquire
00000000000e62e8	adrp	x8, 1514 ; 0x6d0000
00000000000e62ec	add	x8, x8, #0x470
00000000000e62f0	cbz	w0, 0xe6134
00000000000e62f4	str	xzr, [x8, #0x10]
00000000000e62f8	mov	x9, x8
00000000000e62fc	str	xzr, [x9, #0x8]!
00000000000e6300	str	x9, [x8]
00000000000e6304	adrp	x0, 0 ; 0xe6000
00000000000e6308	add	x0, x0, #0x394
00000000000e630c	adrp	x2, -230 ; 0x0
00000000000e6310	add	x2, x2, #0x0
00000000000e6314	adrp	x1, 1514 ; 0x6d0000
00000000000e6318	add	x1, x1, #0x470
00000000000e631c	bl	0x5759e0 ; symbol stub for: ___cxa_atexit
00000000000e6320	adrp	x0, 1514 ; 0x6d0000
00000000000e6324	add	x0, x0, #0x488
00000000000e6328	bl	0x575a40 ; symbol stub for: ___cxa_guard_release
00000000000e632c	adrp	x8, 1514 ; 0x6d0000
00000000000e6330	add	x8, x8, #0x470
00000000000e6334	b	0xe6134
00000000000e6338	b	0xe6368
00000000000e633c	mov	x21, x0
00000000000e6340	ldrsb	w8, [sp, #0x1f]
00000000000e6344	tbz	w8, #0x1f, 0xe636c
00000000000e6348	ldr	x0, [sp, #0x8]
00000000000e634c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000e6350	b	0xe636c
00000000000e6354	b	0xe6368
00000000000e6358	b	0xe6368
00000000000e635c	b	0xe6368
00000000000e6360	mov	x21, x0
00000000000e6364	b	0xe637c
00000000000e6368	mov	x21, x0
00000000000e636c	ldrsb	w8, [sp, #0x37]
00000000000e6370	tbz	w8, #0x1f, 0xe637c
00000000000e6374	ldr	x0, [sp, #0x20]
00000000000e6378	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000e637c	ldrsb	w8, [x19, #0x1f]
00000000000e6380	tbz	w8, #0x1f, 0xe638c
00000000000e6384	ldr	x0, [x20]
00000000000e6388	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000e638c	mov	x0, x21
00000000000e6390	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `ExtensionMap::ExtensionMap(FinderFileType)`

- **符号原名**：`__ZN12ExtensionMapC2E14FinderFileType`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：123 行

```asm
00000000000e6404	sub	sp, sp, #0x80
00000000000e6408	stp	d9, d8, [sp, #0x30]
00000000000e640c	stp	x24, x23, [sp, #0x40]
00000000000e6410	stp	x22, x21, [sp, #0x50]
00000000000e6414	stp	x20, x19, [sp, #0x60]
00000000000e6418	stp	x29, x30, [sp, #0x70]
00000000000e641c	add	x29, sp, #0x70
00000000000e6420	mov	x21, x1
00000000000e6424	mov	x19, x0
00000000000e6428	adrp	x8, 1430 ; 0x67c000
00000000000e642c	add	x8, x8, #0x2e0
00000000000e6430	add	x8, x8, #0x10
00000000000e6434	mov	x20, x0
00000000000e6438	str	xzr, [x20, #0x8]!
00000000000e643c	str	x8, [x0]
00000000000e6440	stp	xzr, xzr, [x0, #0x10]
00000000000e6444	adrp	x8, 1514 ; 0x6d0000
00000000000e6448	add	x8, x8, #0x4a8
00000000000e644c	ldaprb	w8, [x8]
00000000000e6450	tbz	w8, #0x0, 0xe6564
00000000000e6454	adrp	x8, 1514 ; 0x6d0000
00000000000e6458	ldr	x8, [x8, #0x4a0]
00000000000e645c	cbnz	x8, 0xe649c
00000000000e6460	mov	x22, #0x0
00000000000e6464	adrp	x8, 1437 ; 0x683000
00000000000e6468	add	x8, x8, #0x198
00000000000e646c	add	x8, x8, #0x10
00000000000e6470	adrp	x9, 1514 ; 0x6d0000
00000000000e6474	add	x9, x9, #0x490
00000000000e6478	stp	x8, x9, [sp, #0x20]
00000000000e647c	adrp	x23, 1436 ; 0x682000
00000000000e6480	add	x23, x23, #0xbb0
00000000000e6484	add	x1, x23, x22
00000000000e6488	add	x0, sp, #0x20
00000000000e648c	bl	__ZN12AddToTypeMapclERK24ExtensionTypeFilterEntry
00000000000e6490	add	x22, x22, #0x18
00000000000e6494	cmp	x22, #0x5b8
00000000000e6498	b.ne	0xe6484
00000000000e649c	adrp	x8, 1514 ; 0x6d0000
00000000000e64a0	ldr	x8, [x8, #0x498]
00000000000e64a4	cbz	x8, 0xe64e4
00000000000e64a8	adrp	x9, 1514 ; 0x6d0000
00000000000e64ac	add	x9, x9, #0x498
00000000000e64b0	mov	x22, x9
00000000000e64b4	ldr	w10, [x8, #0x20]
00000000000e64b8	add	x11, x8, #0x8
00000000000e64bc	cmp	w10, w21
00000000000e64c0	csel	x10, x11, x8, lt
00000000000e64c4	csel	x22, x22, x8, lt
00000000000e64c8	ldr	x8, [x10]
00000000000e64cc	cbnz	x8, 0xe64b4
00000000000e64d0	cmp	x22, x9
00000000000e64d4	b.eq	0xe64e4
00000000000e64d8	ldr	w8, [x22, #0x20]
00000000000e64dc	cmp	w8, w21
00000000000e64e0	b.le	0xe6538
00000000000e64e4	adrp	x1, 1326 ; 0x614000
00000000000e64e8	add	x1, x1, #0xcff ; literal pool for: ""
00000000000e64ec	add	x0, sp, #0x8
00000000000e64f0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000000e64f4	add	x1, sp, #0x8
00000000000e64f8	mov	x0, x20
00000000000e64fc	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000000e6500	stp	wzr, wzr, [x19, #0x24]
00000000000e6504	str	w21, [x19, #0x20]
00000000000e6508	ldrsb	w8, [sp, #0x1f]
00000000000e650c	tbz	w8, #0x1f, 0xe6518
00000000000e6510	ldr	x0, [sp, #0x8]
00000000000e6514	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000e6518	mov	x0, x19
00000000000e651c	ldp	x29, x30, [sp, #0x70]
00000000000e6520	ldp	x20, x19, [sp, #0x60]
00000000000e6524	ldp	x22, x21, [sp, #0x50]
00000000000e6528	ldp	x24, x23, [sp, #0x40]
00000000000e652c	ldp	d9, d8, [sp, #0x30]
00000000000e6530	add	sp, sp, #0x80
00000000000e6534	ret
00000000000e6538	ldr	x1, [x22, #0x28]
00000000000e653c	add	x0, sp, #0x8
00000000000e6540	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000000e6544	ldr	d8, [x22, #0x30]
00000000000e6548	ldr	w21, [x22, #0x38]
00000000000e654c	add	x1, sp, #0x8
00000000000e6550	mov	x0, x20
00000000000e6554	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000000e6558	str	d8, [x19, #0x20]
00000000000e655c	str	w21, [x19, #0x28]
00000000000e6560	b	0xe6508
00000000000e6564	adrp	x0, 1514 ; 0x6d0000
00000000000e6568	add	x0, x0, #0x4a8
00000000000e656c	bl	0x575a34 ; symbol stub for: ___cxa_guard_acquire
00000000000e6570	cbz	w0, 0xe6454
00000000000e6574	adrp	x1, 1514 ; 0x6d0000
00000000000e6578	add	x1, x1, #0x490
00000000000e657c	str	xzr, [x1, #0x10]
00000000000e6580	mov	x8, x1
00000000000e6584	str	xzr, [x8, #0x8]!
00000000000e6588	str	x8, [x1]
00000000000e658c	adrp	x0, 0 ; 0xe6000
00000000000e6590	add	x0, x0, #0x5f0
00000000000e6594	adrp	x2, -230 ; 0x0
00000000000e6598	add	x2, x2, #0x0
00000000000e659c	bl	0x5759e0 ; symbol stub for: ___cxa_atexit
00000000000e65a0	adrp	x0, 1514 ; 0x6d0000
00000000000e65a4	add	x0, x0, #0x4a8
00000000000e65a8	bl	0x575a40 ; symbol stub for: ___cxa_guard_release
00000000000e65ac	b	0xe6454
00000000000e65b0	b	0xe65b8
00000000000e65b4	b	0xe65d4
00000000000e65b8	mov	x21, x0
00000000000e65bc	ldrsb	w8, [sp, #0x1f]
00000000000e65c0	tbz	w8, #0x1f, 0xe65d8
00000000000e65c4	ldr	x0, [sp, #0x8]
00000000000e65c8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000e65cc	b	0xe65d8
00000000000e65d0	b	0xe65d4
00000000000e65d4	mov	x21, x0
00000000000e65d8	ldrsb	w8, [x19, #0x1f]
00000000000e65dc	tbz	w8, #0x1f, 0xe65e8
00000000000e65e0	ldr	x0, [x20]
00000000000e65e4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000e65e8	mov	x0, x21
00000000000e65ec	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `ExtensionMap::ExtensionMap(CdFilterType)`

- **符号原名**：`__ZN12ExtensionMapC2E12CdFilterType`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：123 行

```asm
00000000000e6620	sub	sp, sp, #0x80
00000000000e6624	stp	d9, d8, [sp, #0x30]
00000000000e6628	stp	x24, x23, [sp, #0x40]
00000000000e662c	stp	x22, x21, [sp, #0x50]
00000000000e6630	stp	x20, x19, [sp, #0x60]
00000000000e6634	stp	x29, x30, [sp, #0x70]
00000000000e6638	add	x29, sp, #0x70
00000000000e663c	mov	x21, x1
00000000000e6640	mov	x19, x0
00000000000e6644	adrp	x8, 1430 ; 0x67c000
00000000000e6648	add	x8, x8, #0x2e0
00000000000e664c	add	x8, x8, #0x10
00000000000e6650	mov	x20, x0
00000000000e6654	str	xzr, [x20, #0x8]!
00000000000e6658	str	x8, [x0]
00000000000e665c	stp	xzr, xzr, [x0, #0x10]
00000000000e6660	adrp	x8, 1514 ; 0x6d0000
00000000000e6664	add	x8, x8, #0x4c8
00000000000e6668	ldaprb	w8, [x8]
00000000000e666c	tbz	w8, #0x0, 0xe6780
00000000000e6670	adrp	x8, 1514 ; 0x6d0000
00000000000e6674	ldr	x8, [x8, #0x4c0]
00000000000e6678	cbnz	x8, 0xe66b8
00000000000e667c	mov	x22, #0x0
00000000000e6680	adrp	x8, 1437 ; 0x683000
00000000000e6684	add	x8, x8, #0x1c8
00000000000e6688	add	x8, x8, #0x10
00000000000e668c	adrp	x9, 1514 ; 0x6d0000
00000000000e6690	add	x9, x9, #0x4b0
00000000000e6694	stp	x8, x9, [sp, #0x20]
00000000000e6698	adrp	x23, 1436 ; 0x682000
00000000000e669c	add	x23, x23, #0xbb0
00000000000e66a0	add	x1, x23, x22
00000000000e66a4	add	x0, sp, #0x20
00000000000e66a8	bl	__ZN18AddToFilterTypeMapclERK24ExtensionTypeFilterEntry
00000000000e66ac	add	x22, x22, #0x18
00000000000e66b0	cmp	x22, #0x5b8
00000000000e66b4	b.ne	0xe66a0
00000000000e66b8	adrp	x8, 1514 ; 0x6d0000
00000000000e66bc	ldr	x8, [x8, #0x4b8]
00000000000e66c0	cbz	x8, 0xe6700
00000000000e66c4	adrp	x9, 1514 ; 0x6d0000
00000000000e66c8	add	x9, x9, #0x4b8
00000000000e66cc	mov	x22, x9
00000000000e66d0	ldr	w10, [x8, #0x20]
00000000000e66d4	add	x11, x8, #0x8
00000000000e66d8	cmp	w10, w21
00000000000e66dc	csel	x10, x11, x8, lt
00000000000e66e0	csel	x22, x22, x8, lt
00000000000e66e4	ldr	x8, [x10]
00000000000e66e8	cbnz	x8, 0xe66d0
00000000000e66ec	cmp	x22, x9
00000000000e66f0	b.eq	0xe6700
00000000000e66f4	ldr	w8, [x22, #0x20]
00000000000e66f8	cmp	w8, w21
00000000000e66fc	b.le	0xe6754
00000000000e6700	adrp	x1, 1326 ; 0x614000
00000000000e6704	add	x1, x1, #0xcff ; literal pool for: ""
00000000000e6708	add	x0, sp, #0x8
00000000000e670c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000000e6710	add	x1, sp, #0x8
00000000000e6714	mov	x0, x20
00000000000e6718	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000000e671c	stp	wzr, w21, [x19, #0x20]
00000000000e6720	str	wzr, [x19, #0x28]
00000000000e6724	ldrsb	w8, [sp, #0x1f]
00000000000e6728	tbz	w8, #0x1f, 0xe6734
00000000000e672c	ldr	x0, [sp, #0x8]
00000000000e6730	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000e6734	mov	x0, x19
00000000000e6738	ldp	x29, x30, [sp, #0x70]
00000000000e673c	ldp	x20, x19, [sp, #0x60]
00000000000e6740	ldp	x22, x21, [sp, #0x50]
00000000000e6744	ldp	x24, x23, [sp, #0x40]
00000000000e6748	ldp	d9, d8, [sp, #0x30]
00000000000e674c	add	sp, sp, #0x80
00000000000e6750	ret
00000000000e6754	ldr	x1, [x22, #0x28]
00000000000e6758	add	x0, sp, #0x8
00000000000e675c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000000e6760	ldr	d8, [x22, #0x30]
00000000000e6764	ldr	w21, [x22, #0x38]
00000000000e6768	add	x1, sp, #0x8
00000000000e676c	mov	x0, x20
00000000000e6770	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000000e6774	str	d8, [x19, #0x20]
00000000000e6778	str	w21, [x19, #0x28]
00000000000e677c	b	0xe6724
00000000000e6780	adrp	x0, 1514 ; 0x6d0000
00000000000e6784	add	x0, x0, #0x4c8
00000000000e6788	bl	0x575a34 ; symbol stub for: ___cxa_guard_acquire
00000000000e678c	cbz	w0, 0xe6670
00000000000e6790	adrp	x1, 1514 ; 0x6d0000
00000000000e6794	add	x1, x1, #0x4b0
00000000000e6798	str	xzr, [x1, #0x10]
00000000000e679c	mov	x8, x1
00000000000e67a0	str	xzr, [x8, #0x8]!
00000000000e67a4	str	x8, [x1]
00000000000e67a8	adrp	x0, 0 ; 0xe6000
00000000000e67ac	add	x0, x0, #0x80c
00000000000e67b0	adrp	x2, -230 ; 0x0
00000000000e67b4	add	x2, x2, #0x0
00000000000e67b8	bl	0x5759e0 ; symbol stub for: ___cxa_atexit
00000000000e67bc	adrp	x0, 1514 ; 0x6d0000
00000000000e67c0	add	x0, x0, #0x4c8
00000000000e67c4	bl	0x575a40 ; symbol stub for: ___cxa_guard_release
00000000000e67c8	b	0xe6670
00000000000e67cc	b	0xe67d4
00000000000e67d0	b	0xe67f0
00000000000e67d4	mov	x21, x0
00000000000e67d8	ldrsb	w8, [sp, #0x1f]
00000000000e67dc	tbz	w8, #0x1f, 0xe67f4
00000000000e67e0	ldr	x0, [sp, #0x8]
00000000000e67e4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000e67e8	b	0xe67f4
00000000000e67ec	b	0xe67f0
00000000000e67f0	mov	x21, x0
00000000000e67f4	ldrsb	w8, [x19, #0x1f]
00000000000e67f8	tbz	w8, #0x1f, 0xe6804
00000000000e67fc	ldr	x0, [x20]
00000000000e6800	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000e6804	mov	x0, x21
00000000000e6808	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `ExtensionMap::~ExtensionMap()`

- **符号原名**：`__ZN12ExtensionMapD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：16 行

```asm
000000000001ba54	stp	x20, x19, [sp, #-0x20]!
000000000001ba58	stp	x29, x30, [sp, #0x10]
000000000001ba5c	add	x29, sp, #0x10
000000000001ba60	mov	x19, x0
000000000001ba64	adrp	x8, 1633 ; 0x67c000
000000000001ba68	add	x8, x8, #0x2e0
000000000001ba6c	add	x8, x8, #0x10
000000000001ba70	str	x8, [x0]
000000000001ba74	ldrsb	w8, [x0, #0x1f]
000000000001ba78	tbz	w8, #0x1f, 0x1ba84
000000000001ba7c	ldr	x0, [x19, #0x8]
000000000001ba80	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000001ba84	mov	x0, x19
000000000001ba88	ldp	x29, x30, [sp, #0x10]
000000000001ba8c	ldp	x20, x19, [sp], #0x20
000000000001ba90	b	0x5759a4 ; symbol stub for: __ZdlPv
```

### `ExtensionMap::Init(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, FinderFileType, CdFilterType, FinderFileType)`

- **符号原名**：`__ZN12ExtensionMap4InitERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE14FinderFileType12CdFilterTypeS9_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：16 行

```asm
00000000000e63c0	stp	x22, x21, [sp, #-0x30]!
00000000000e63c4	stp	x20, x19, [sp, #0x10]
00000000000e63c8	stp	x29, x30, [sp, #0x20]
00000000000e63cc	add	x29, sp, #0x20
00000000000e63d0	mov	x19, x4
00000000000e63d4	mov	x20, x3
00000000000e63d8	mov	x21, x2
00000000000e63dc	mov	x22, x0
00000000000e63e0	add	x0, x0, #0x8
00000000000e63e4	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000000e63e8	stp	w21, w20, [x22, #0x20]
00000000000e63ec	str	w19, [x22, #0x28]
00000000000e63f0	ldp	x29, x30, [sp, #0x20]
00000000000e63f4	ldp	x20, x19, [sp, #0x10]
00000000000e63f8	ldp	x22, x21, [sp], #0x30
00000000000e63fc	ret
```

