# 类反汇编规范：`UserCacheBase`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：8

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `UserCacheBase::UserCacheBase(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 21 | Medium |
| `UserCacheBase::~UserCacheBase()` | 15 | Medium |
| `UserCacheBase::~UserCacheBase()` | 1 | Trivial/Inline |
| `UserCacheBase::~UserCacheBase()` | 1 | Trivial/Inline |
| `UserCacheBase::Write(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 172 | Complex |
| `UserCacheBase::Read(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 93 | Complex |
| `UserCacheBase::GetCacheFile(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 74 | Complex |
| `UserCacheBase::Delete(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 50 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `UserCacheBase::Write(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN13UserCacheBase5WriteERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：172 行

```asm
000000000026b05c	sub	sp, sp, #0x130
000000000026b060	stp	x28, x27, [sp, #0xf0]
000000000026b064	stp	x22, x21, [sp, #0x100]
000000000026b068	stp	x20, x19, [sp, #0x110]
000000000026b06c	stp	x29, x30, [sp, #0x120]
000000000026b070	add	x29, sp, #0x120
000000000026b074	ldrb	w8, [x1, #0x17]
000000000026b078	sxtb	w9, w8
000000000026b07c	ldr	x10, [x1, #0x8]
000000000026b080	cmp	w9, #0x0
000000000026b084	csel	x8, x10, x8, lt
000000000026b088	cbz	x8, 0x26b224
000000000026b08c	mov	x19, x2
000000000026b090	mov	x20, x1
000000000026b094	ldr	x8, [x0]
000000000026b098	ldr	x9, [x8, #0x10]
000000000026b09c	sub	x21, x29, #0x40
000000000026b0a0	sub	x8, x29, #0x40
000000000026b0a4	blr	x9
000000000026b0a8	ldur	x0, [x29, #-0x40]
000000000026b0ac	cbz	x0, 0x26b204
000000000026b0b0	ldr	x8, [x0]
000000000026b0b4	ldr	x8, [x8, #0x70]
000000000026b0b8	blr	x8
000000000026b0bc	tbnz	w0, #0x0, 0x26b0f8
000000000026b0c0	add	x0, sp, #0x28
000000000026b0c4	sub	x1, x29, #0x40
000000000026b0c8	bl	__ZN6CwFileC1ERKN5boost10shared_ptrI16MacFileReferenceEE
000000000026b0cc	add	x22, sp, #0x28
000000000026b0d0	add	x0, sp, #0x28
000000000026b0d4	bl	__ZN6CwFile42CreateDirectoryWithIntermediateDirectoriesEv
000000000026b0d8	adrp	x8, 1064 ; 0x693000
000000000026b0dc	add	x8, x8, #0x88
000000000026b0e0	add	x8, x8, #0x10
000000000026b0e4	str	x8, [sp, #0x28]
000000000026b0e8	add	x0, x22, #0x48
000000000026b0ec	bl	__ZN16MacFileReferenceD1Ev
000000000026b0f0	add	x0, sp, #0x28
000000000026b0f4	bl	__ZN13FileInterfaceD2Ev
000000000026b0f8	ldur	x0, [x29, #-0x40]
000000000026b0fc	cbz	x0, 0x26b204
000000000026b100	ldr	x8, [x0]
000000000026b104	ldr	x8, [x8, #0x70]
000000000026b108	blr	x8
000000000026b10c	cbz	w0, 0x26b204
000000000026b110	add	x8, sp, #0x10
000000000026b114	mov	x0, x20
000000000026b118	bl	__ZN13FileReference25SConvertStringToUniStringERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000026b11c	ldur	x0, [x29, #-0x40]
000000000026b120	ldr	x8, [x0]
000000000026b124	ldr	x9, [x8, #0x88]
000000000026b128	mov	x8, sp
000000000026b12c	add	x1, sp, #0x10
000000000026b130	blr	x9
000000000026b134	ldr	x0, [sp]
000000000026b138	cbz	x0, 0x26b184
000000000026b13c	ldr	x8, [x0]
000000000026b140	ldr	x8, [x8, #0x70]
000000000026b144	blr	x8
000000000026b148	cbz	w0, 0x26b184
000000000026b14c	add	x0, sp, #0x28
000000000026b150	mov	x1, sp
000000000026b154	bl	__ZN6CwFileC1ERKN5boost10shared_ptrI16MacFileReferenceEE
000000000026b158	add	x20, sp, #0x28
000000000026b15c	add	x0, sp, #0x28
000000000026b160	bl	__ZN6CwFile10DeleteFileEv
000000000026b164	adrp	x8, 1064 ; 0x693000
000000000026b168	add	x8, x8, #0x88
000000000026b16c	add	x8, x8, #0x10
000000000026b170	str	x8, [sp, #0x28]
000000000026b174	add	x0, x20, #0x48
000000000026b178	bl	__ZN16MacFileReferenceD1Ev
000000000026b17c	add	x0, sp, #0x28
000000000026b180	bl	__ZN13FileInterfaceD2Ev
000000000026b184	add	x0, sp, #0x28
000000000026b188	mov	x1, sp
000000000026b18c	bl	__ZN6CwFileC1ERKN5boost10shared_ptrI16MacFileReferenceEE
000000000026b190	add	x20, sp, #0x28
000000000026b194	add	x0, sp, #0x28
000000000026b198	mov	w1, #0x1
000000000026b19c	bl	__ZN13FileInterface11SetWritableEb
000000000026b1a0	add	x0, sp, #0x28
000000000026b1a4	mov	w1, #0x4d44
000000000026b1a8	movk	w1, #0x4348, lsl #16
000000000026b1ac	bl	__ZN13FileInterface10CreateFileEj
000000000026b1b0	add	x0, sp, #0x28
000000000026b1b4	mov	x1, x19
000000000026b1b8	bl	__ZN13FileInterface5WriteERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000026b1bc	add	x19, sp, #0x28
000000000026b1c0	add	x0, sp, #0x28
000000000026b1c4	bl	__ZN13FileInterface5CloseEv
000000000026b1c8	adrp	x8, 1064 ; 0x693000
000000000026b1cc	add	x8, x8, #0x88
000000000026b1d0	add	x8, x8, #0x10
000000000026b1d4	str	x8, [sp, #0x28]
000000000026b1d8	add	x0, x19, #0x48
000000000026b1dc	bl	__ZN16MacFileReferenceD1Ev
000000000026b1e0	add	x0, sp, #0x28
000000000026b1e4	bl	__ZN13FileInterfaceD2Ev
000000000026b1e8	mov	x8, sp
000000000026b1ec	add	x0, x8, #0x8
000000000026b1f0	bl	__ZN5boost6detail12shared_countD2Ev
000000000026b1f4	ldrsb	w8, [sp, #0x27]
000000000026b1f8	tbz	w8, #0x1f, 0x26b204
000000000026b1fc	ldr	x0, [sp, #0x10]
000000000026b200	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000026b204	add	x0, x21, #0x8
000000000026b208	bl	__ZN5boost6detail12shared_countD2Ev
000000000026b20c	ldp	x29, x30, [sp, #0x120]
000000000026b210	ldp	x20, x19, [sp, #0x110]
000000000026b214	ldp	x22, x21, [sp, #0x100]
000000000026b218	ldp	x28, x27, [sp, #0xf0]
000000000026b21c	add	sp, sp, #0x130
000000000026b220	ret
000000000026b224	mov	w0, #0x10
000000000026b228	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
000000000026b22c	mov	x20, x0
000000000026b230	adrp	x1, 956 ; 0x627000
000000000026b234	add	x1, x1, #0xe30 ; literal pool for: "Unable to write information to the local cache. The file name is empty"
000000000026b238	bl	0x5753ec ; symbol stub for: __ZNSt13runtime_errorC1EPKc
000000000026b23c	adrp	x1, 1039 ; 0x67a000
000000000026b240	ldr	x1, [x1, #0x968] ; literal pool symbol address: __ZTISt13runtime_error
000000000026b244	adrp	x2, 1039 ; 0x67a000
000000000026b248	ldr	x2, [x2, #0x2e8] ; literal pool symbol address: __ZNSt13runtime_errorD1Ev
000000000026b24c	mov	x0, x20
000000000026b250	bl	0x575a58 ; symbol stub for: ___cxa_throw
000000000026b254	b	0x26b2b0
000000000026b258	b	0x26b260
000000000026b25c	b	0x26b260
000000000026b260	mov	x19, x0
000000000026b264	b	0x26b2d4
000000000026b268	mov	x19, x0
000000000026b26c	b	0x26b2e0
000000000026b270	b	0x26b2f4
000000000026b274	mov	x19, x0
000000000026b278	adrp	x8, 1064 ; 0x693000
000000000026b27c	add	x8, x8, #0x88
000000000026b280	add	x8, x8, #0x10
000000000026b284	str	x8, [sp, #0x28]
000000000026b288	add	x0, x22, #0x48
000000000026b28c	bl	__ZN16MacFileReferenceD1Ev
000000000026b290	add	x0, sp, #0x28
000000000026b294	bl	__ZN13FileInterfaceD2Ev
000000000026b298	b	0x26b2f8
000000000026b29c	b	0x26b2f4
000000000026b2a0	mov	x19, x0
000000000026b2a4	mov	x0, x20
000000000026b2a8	bl	0x575a10 ; symbol stub for: ___cxa_free_exception
000000000026b2ac	b	0x26b304
000000000026b2b0	mov	x19, x0
000000000026b2b4	adrp	x8, 1064 ; 0x693000
000000000026b2b8	add	x8, x8, #0x88
000000000026b2bc	add	x8, x8, #0x10
000000000026b2c0	str	x8, [sp, #0x28]
000000000026b2c4	add	x0, x20, #0x48
000000000026b2c8	bl	__ZN16MacFileReferenceD1Ev
000000000026b2cc	add	x0, sp, #0x28
000000000026b2d0	bl	__ZN13FileInterfaceD2Ev
000000000026b2d4	mov	x8, sp
000000000026b2d8	add	x0, x8, #0x8
000000000026b2dc	bl	__ZN5boost6detail12shared_countD2Ev
000000000026b2e0	ldrsb	w8, [sp, #0x27]
000000000026b2e4	tbz	w8, #0x1f, 0x26b2f8
000000000026b2e8	ldr	x0, [sp, #0x10]
000000000026b2ec	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000026b2f0	b	0x26b2f8
000000000026b2f4	mov	x19, x0
000000000026b2f8	sub	x8, x29, #0x40
000000000026b2fc	add	x0, x8, #0x8
000000000026b300	bl	__ZN5boost6detail12shared_countD2Ev
000000000026b304	mov	x0, x19
000000000026b308	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `UserCacheBase::Read(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const`

- **符号原名**：`__ZNK13UserCacheBase4ReadERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：93 行

```asm
000000000026b30c	sub	sp, sp, #0x100
000000000026b310	stp	x22, x21, [sp, #0xd0]
000000000026b314	stp	x20, x19, [sp, #0xe0]
000000000026b318	stp	x29, x30, [sp, #0xf0]
000000000026b31c	add	x29, sp, #0xf0
000000000026b320	mov	x19, x8
000000000026b324	stp	xzr, xzr, [x8]
000000000026b328	str	xzr, [x8, #0x10]
000000000026b32c	sub	x8, x29, #0x30
000000000026b330	bl	__ZNK13UserCacheBase12GetCacheFileERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000026b334	ldur	x0, [x29, #-0x30]
000000000026b338	cbz	x0, 0x26b3e0
000000000026b33c	ldr	x8, [x0]
000000000026b340	ldr	x8, [x8, #0x70]
000000000026b344	blr	x8
000000000026b348	cbz	w0, 0x26b3e0
000000000026b34c	add	x0, sp, #0x8
000000000026b350	sub	x1, x29, #0x30
000000000026b354	bl	__ZN6CwFileC1ERKN5boost10shared_ptrI16MacFileReferenceEE
000000000026b358	add	x0, sp, #0x8
000000000026b35c	mov	w1, #0x4d44
000000000026b360	movk	w1, #0x4348, lsl #16
000000000026b364	bl	__ZN13FileInterface4OpenEj
000000000026b368	str	xzr, [sp]
000000000026b36c	add	x0, sp, #0x8
000000000026b370	mov	x1, sp
000000000026b374	bl	__ZNK13FileInterface6GetEOFEPl
000000000026b378	ldr	x1, [sp]
000000000026b37c	mov	x0, x19
000000000026b380	mov	w2, #0x0
000000000026b384	bl	0x575500 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6resizeEmc
000000000026b388	add	x0, sp, #0x8
000000000026b38c	mov	x1, x19
000000000026b390	bl	__ZN13FileInterface4ReadERNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000026b394	add	x20, sp, #0x8
000000000026b398	add	x0, sp, #0x8
000000000026b39c	bl	__ZN13FileInterface5CloseEv
000000000026b3a0	adrp	x8, 1064 ; 0x693000
000000000026b3a4	add	x8, x8, #0x88
000000000026b3a8	add	x8, x8, #0x10
000000000026b3ac	str	x8, [sp, #0x8]
000000000026b3b0	add	x0, x20, #0x48
000000000026b3b4	bl	__ZN16MacFileReferenceD1Ev
000000000026b3b8	add	x0, sp, #0x8
000000000026b3bc	bl	__ZN13FileInterfaceD2Ev
000000000026b3c0	sub	x8, x29, #0x30
000000000026b3c4	add	x0, x8, #0x8
000000000026b3c8	bl	__ZN5boost6detail12shared_countD2Ev
000000000026b3cc	ldp	x29, x30, [sp, #0xf0]
000000000026b3d0	ldp	x20, x19, [sp, #0xe0]
000000000026b3d4	ldp	x22, x21, [sp, #0xd0]
000000000026b3d8	add	sp, sp, #0x100
000000000026b3dc	ret
000000000026b3e0	mov	w0, #0x10
000000000026b3e4	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
000000000026b3e8	mov	x21, x0
000000000026b3ec	adrp	x1, 956 ; 0x627000
000000000026b3f0	add	x1, x1, #0xe77 ; literal pool for: "Unable to read information from a local cache"
000000000026b3f4	bl	0x5753ec ; symbol stub for: __ZNSt13runtime_errorC1EPKc
000000000026b3f8	adrp	x1, 1039 ; 0x67a000
000000000026b3fc	ldr	x1, [x1, #0x968] ; literal pool symbol address: __ZTISt13runtime_error
000000000026b400	adrp	x2, 1039 ; 0x67a000
000000000026b404	ldr	x2, [x2, #0x2e8] ; literal pool symbol address: __ZNSt13runtime_errorD1Ev
000000000026b408	mov	x0, x21
000000000026b40c	bl	0x575a58 ; symbol stub for: ___cxa_throw
000000000026b410	brk	#0x1
000000000026b414	b	0x26b434
000000000026b418	b	0x26b42c
000000000026b41c	mov	x20, x0
000000000026b420	mov	x0, x21
000000000026b424	bl	0x575a10 ; symbol stub for: ___cxa_free_exception
000000000026b428	b	0x26b45c
000000000026b42c	mov	x20, x0
000000000026b430	b	0x26b45c
000000000026b434	mov	x20, x0
000000000026b438	adrp	x8, 1064 ; 0x693000
000000000026b43c	add	x8, x8, #0x88
000000000026b440	add	x8, x8, #0x10
000000000026b444	str	x8, [sp, #0x8]
000000000026b448	add	x8, sp, #0x8
000000000026b44c	add	x0, x8, #0x48
000000000026b450	bl	__ZN16MacFileReferenceD1Ev
000000000026b454	add	x0, sp, #0x8
000000000026b458	bl	__ZN13FileInterfaceD2Ev
000000000026b45c	sub	x8, x29, #0x30
000000000026b460	add	x0, x8, #0x8
000000000026b464	bl	__ZN5boost6detail12shared_countD2Ev
000000000026b468	ldrsb	w8, [x19, #0x17]
000000000026b46c	tbz	w8, #0x1f, 0x26b478
000000000026b470	ldr	x0, [x19]
000000000026b474	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000026b478	mov	x0, x20
000000000026b47c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `UserCacheBase::GetCacheFile(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const`

- **符号原名**：`__ZNK13UserCacheBase12GetCacheFileERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：74 行

```asm
000000000026b480	sub	sp, sp, #0x80
000000000026b484	stp	x22, x21, [sp, #0x50]
000000000026b488	stp	x20, x19, [sp, #0x60]
000000000026b48c	stp	x29, x30, [sp, #0x70]
000000000026b490	add	x29, sp, #0x70
000000000026b494	mov	x20, x1
000000000026b498	mov	x19, x8
000000000026b49c	stp	xzr, xzr, [x8]
000000000026b4a0	ldr	x8, [x0]
000000000026b4a4	ldr	x9, [x8, #0x10]
000000000026b4a8	add	x8, sp, #0x30
000000000026b4ac	blr	x9
000000000026b4b0	ldrb	w8, [x20, #0x17]
000000000026b4b4	sxtb	w9, w8
000000000026b4b8	ldr	x10, [x20, #0x8]
000000000026b4bc	cmp	w9, #0x0
000000000026b4c0	csel	x8, x10, x8, lt
000000000026b4c4	cbz	x8, 0x26b544
000000000026b4c8	ldr	x0, [sp, #0x30]
000000000026b4cc	cbz	x0, 0x26b544
000000000026b4d0	ldr	x8, [x0]
000000000026b4d4	ldr	x8, [x8, #0x70]
000000000026b4d8	blr	x8
000000000026b4dc	cbz	w0, 0x26b544
000000000026b4e0	ldr	x21, [sp, #0x30]
000000000026b4e4	add	x8, sp, #0x8
000000000026b4e8	mov	x0, x20
000000000026b4ec	bl	__ZN13FileReference25SConvertStringToUniStringERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000026b4f0	ldr	x8, [x21]
000000000026b4f4	ldr	x9, [x8, #0x88]
000000000026b4f8	add	x20, sp, #0x20
000000000026b4fc	add	x8, sp, #0x20
000000000026b500	add	x1, sp, #0x8
000000000026b504	mov	x0, x21
000000000026b508	blr	x9
000000000026b50c	sub	x8, x29, #0x30
000000000026b510	add	x0, x8, #0x8
000000000026b514	add	x20, x20, #0x8
000000000026b518	ldp	x8, x9, [sp, #0x20]
000000000026b51c	stp	xzr, xzr, [sp, #0x20]
000000000026b520	stp	xzr, xzr, [x29, #-0x30]
000000000026b524	stp	x8, x9, [x19]
000000000026b528	bl	__ZN5boost6detail12shared_countD2Ev
000000000026b52c	mov	x0, x20
000000000026b530	bl	__ZN5boost6detail12shared_countD2Ev
000000000026b534	ldrsb	w8, [sp, #0x1f]
000000000026b538	tbz	w8, #0x1f, 0x26b544
000000000026b53c	ldr	x0, [sp, #0x8]
000000000026b540	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000026b544	add	x8, sp, #0x30
000000000026b548	add	x0, x8, #0x8
000000000026b54c	bl	__ZN5boost6detail12shared_countD2Ev
000000000026b550	ldp	x29, x30, [sp, #0x70]
000000000026b554	ldp	x20, x19, [sp, #0x60]
000000000026b558	ldp	x22, x21, [sp, #0x50]
000000000026b55c	add	sp, sp, #0x80
000000000026b560	ret
000000000026b564	mov	x20, x0
000000000026b568	ldrsb	w8, [sp, #0x1f]
000000000026b56c	tbz	w8, #0x1f, 0x26b584
000000000026b570	ldr	x0, [sp, #0x8]
000000000026b574	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000026b578	b	0x26b584
000000000026b57c	b	0x26b580
000000000026b580	mov	x20, x0
000000000026b584	add	x8, sp, #0x30
000000000026b588	add	x0, x8, #0x8
000000000026b58c	bl	__ZN5boost6detail12shared_countD2Ev
000000000026b590	b	0x26b598
000000000026b594	mov	x20, x0
000000000026b598	add	x0, x19, #0x8
000000000026b59c	bl	__ZN5boost6detail12shared_countD2Ev
000000000026b5a0	mov	x0, x20
000000000026b5a4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `UserCacheBase::Delete(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const`

- **符号原名**：`__ZNK13UserCacheBase6DeleteERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：50 行

```asm
000000000026b5a8	sub	sp, sp, #0xf0
000000000026b5ac	stp	x20, x19, [sp, #0xd0]
000000000026b5b0	stp	x29, x30, [sp, #0xe0]
000000000026b5b4	add	x29, sp, #0xe0
000000000026b5b8	sub	x19, x29, #0x20
000000000026b5bc	sub	x8, x29, #0x20
000000000026b5c0	bl	__ZNK13UserCacheBase12GetCacheFileERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000026b5c4	ldur	x0, [x29, #-0x20]
000000000026b5c8	cbz	x0, 0x26b614
000000000026b5cc	ldr	x8, [x0]
000000000026b5d0	ldr	x8, [x8, #0x70]
000000000026b5d4	blr	x8
000000000026b5d8	cbz	w0, 0x26b614
000000000026b5dc	add	x0, sp, #0x8
000000000026b5e0	sub	x1, x29, #0x20
000000000026b5e4	bl	__ZN6CwFileC1ERKN5boost10shared_ptrI16MacFileReferenceEE
000000000026b5e8	add	x20, sp, #0x8
000000000026b5ec	add	x0, sp, #0x8
000000000026b5f0	bl	__ZN6CwFile10DeleteFileEv
000000000026b5f4	adrp	x8, 1064 ; 0x693000
000000000026b5f8	add	x8, x8, #0x88
000000000026b5fc	add	x8, x8, #0x10
000000000026b600	str	x8, [sp, #0x8]
000000000026b604	add	x0, x20, #0x48
000000000026b608	bl	__ZN16MacFileReferenceD1Ev
000000000026b60c	add	x0, sp, #0x8
000000000026b610	bl	__ZN13FileInterfaceD2Ev
000000000026b614	add	x0, x19, #0x8
000000000026b618	bl	__ZN5boost6detail12shared_countD2Ev
000000000026b61c	ldp	x29, x30, [sp, #0xe0]
000000000026b620	ldp	x20, x19, [sp, #0xd0]
000000000026b624	add	sp, sp, #0xf0
000000000026b628	ret
000000000026b62c	mov	x19, x0
000000000026b630	adrp	x8, 1064 ; 0x693000
000000000026b634	add	x8, x8, #0x88
000000000026b638	add	x8, x8, #0x10
000000000026b63c	str	x8, [sp, #0x8]
000000000026b640	add	x0, x20, #0x48
000000000026b644	bl	__ZN16MacFileReferenceD1Ev
000000000026b648	add	x0, sp, #0x8
000000000026b64c	bl	__ZN13FileInterfaceD2Ev
000000000026b650	b	0x26b65c
000000000026b654	b	0x26b658
000000000026b658	mov	x19, x0
000000000026b65c	sub	x8, x29, #0x20
000000000026b660	add	x0, x8, #0x8
000000000026b664	bl	__ZN5boost6detail12shared_countD2Ev
000000000026b668	mov	x0, x19
000000000026b66c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `UserCacheBase::UserCacheBase(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN13UserCacheBaseC2ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：21 行

```asm
000000000026afc4	stp	x20, x19, [sp, #-0x20]!
000000000026afc8	stp	x29, x30, [sp, #0x10]
000000000026afcc	add	x29, sp, #0x10
000000000026afd0	mov	x19, x0
000000000026afd4	adrp	x8, 1068 ; 0x696000
000000000026afd8	add	x8, x8, #0xb50
000000000026afdc	str	x8, [x0], #0x8
000000000026afe0	ldrsb	w8, [x1, #0x17]
000000000026afe4	tbnz	w8, #0x1f, 0x26affc
000000000026afe8	ldr	q0, [x1]
000000000026afec	ldr	x8, [x1, #0x10]
000000000026aff0	str	x8, [x0, #0x10]
000000000026aff4	str	q0, [x0]
000000000026aff8	b	0x26b008
000000000026affc	ldp	x8, x2, [x1]
000000000026b000	mov	x1, x8
000000000026b004	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
000000000026b008	mov	x0, x19
000000000026b00c	ldp	x29, x30, [sp, #0x10]
000000000026b010	ldp	x20, x19, [sp], #0x20
000000000026b014	ret
```

### `UserCacheBase::~UserCacheBase()`

- **符号原名**：`__ZN13UserCacheBaseD2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：15 行

```asm
000000000026b018	stp	x20, x19, [sp, #-0x20]!
000000000026b01c	stp	x29, x30, [sp, #0x10]
000000000026b020	add	x29, sp, #0x10
000000000026b024	mov	x19, x0
000000000026b028	adrp	x8, 1067 ; 0x696000
000000000026b02c	add	x8, x8, #0xb50
000000000026b030	str	x8, [x0]
000000000026b034	ldrsb	w8, [x0, #0x1f]
000000000026b038	tbz	w8, #0x1f, 0x26b044
000000000026b03c	ldr	x0, [x19, #0x8]
000000000026b040	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000026b044	mov	x0, x19
000000000026b048	ldp	x29, x30, [sp, #0x10]
000000000026b04c	ldp	x20, x19, [sp], #0x20
000000000026b050	ret
```

