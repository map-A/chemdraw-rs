# 类反汇编规范：`ZipFile`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：22

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ZipFile::ZipFileEntry::ZipFileEntry(void*)` | 24 | Medium |
| `ZipFile::ZipFileEntry::Initialize()` | 44 | Complex |
| `ZipFile::ZipFileEntry::ZipFileEntry(void*)` | 1 | Trivial/Inline |
| `ZipFile::ZipFileEntry::~ZipFileEntry()` | 17 | Medium |
| `ZipFile::ZipFileEntry::Close()` | 22 | Medium |
| `ZipFile::ZipFileEntry::~ZipFileEntry()` | 1 | Trivial/Inline |
| `ZipFile::ZipFileEntry::IsExtractable() const` | 2 | Trivial/Inline |
| `ZipFile::ZipFileEntry::IsFolder() const` | 18 | Medium |
| `ZipFile::ZipFileEntry::GetPath() const` | 2 | Trivial/Inline |
| `ZipFile::ZipFileEntry::Open()` | 48 | Complex |
| `ZipFile::ZipFileEntry::ReadData() const` | 82 | Complex |
| `ZipFile::ZipFileEntry::IsEndOfFile() const` | 2 | Trivial/Inline |
| `ZipFile::ZipFile(boost::shared_ptr<MacFileReference> const&)` | 63 | Complex |
| `ZipFile::ZipFile(boost::shared_ptr<MacFileReference> const&)` | 1 | Trivial/Inline |
| `ZipFile::~ZipFile()` | 17 | Medium |
| `ZipFile::~ZipFile()` | 1 | Trivial/Inline |
| `ZipFile::IsExtractable() const` | 2 | Trivial/Inline |
| `ZipFile::ExtractIntoFolder(boost::shared_ptr<MacFileReference> const&) const` | 223 | Complex |
| `ZipFile::ExtractFolderFromCurrentEntry(ZipFile::ZipFileEntry&, boost::shared_ptr<MacFileReference> const&) const` | 219 | Complex |
| `ZipFile::ExtractFileFromCurrentEntry(ZipFile::ZipFileEntry&, boost::shared_ptr<MacFileReference> const&) const` | 472 | Complex |
| `ZipFile::MoveToNextEntry() const` | 12 | Medium |
| `ZipFile::GetEntryPathsEndingWithName(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 319 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ZipFile::ExtractFileFromCurrentEntry(ZipFile::ZipFileEntry&, boost::shared_ptr<MacFileReference> const&) const`

- **符号原名**：`__ZNK7ZipFile27ExtractFileFromCurrentEntryERNS_12ZipFileEntryERKN5boost10shared_ptrI16MacFileReferenceEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：472 行

```asm
000000000036e214	sub	sp, sp, #0x1d0
000000000036e218	stp	x28, x27, [sp, #0x170]
000000000036e21c	stp	x26, x25, [sp, #0x180]
000000000036e220	stp	x24, x23, [sp, #0x190]
000000000036e224	stp	x22, x21, [sp, #0x1a0]
000000000036e228	stp	x20, x19, [sp, #0x1b0]
000000000036e22c	stp	x29, x30, [sp, #0x1c0]
000000000036e230	add	x29, sp, #0x1c0
000000000036e234	mov	x22, x2
000000000036e238	mov	x20, x1
000000000036e23c	adrp	x8, 780 ; 0x67a000
000000000036e240	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
000000000036e244	ldr	x8, [x8]
000000000036e248	stur	x8, [x29, #-0x58]
000000000036e24c	stp	xzr, xzr, [x29, #-0x88]
000000000036e250	stur	xzr, [x29, #-0x78]
000000000036e254	adrp	x8, 929 ; 0x70f000
000000000036e258	add	x8, x8, #0x5f0
000000000036e25c	ldrb	w9, [x8, #0x17]
000000000036e260	sxtb	w10, w9
000000000036e264	cmp	w10, #0x0
000000000036e268	ldp	x10, x11, [x8]
000000000036e26c	csel	x8, x10, x8, lt
000000000036e270	csel	x9, x11, x9, lt
000000000036e274	add	x9, x8, x9
000000000036e278	stp	x8, x9, [sp, #0x70]
000000000036e27c	sub	x0, x29, #0x70
000000000036e280	add	x1, sp, #0x70
000000000036e284	bl	__ZN5boost9algorithm6detail10is_any_ofFIcEC2INS_14iterator_rangeINSt3__111__wrap_iterIPKcEEEEEERKT_
000000000036e288	add	x21, x20, #0x8
000000000036e28c	sub	x0, x29, #0x88
000000000036e290	sub	x2, x29, #0x70
000000000036e294	mov	x1, x21
000000000036e298	mov	w3, #0x1
000000000036e29c	bl	__ZN5boost9algorithm5splitINSt3__16vectorINS2_12basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEENS7_IS9_EEEERKS9_NS0_6detail10is_any_ofFIcEEEERT_SI_OT0_T1_NS0_24token_compress_mode_typeE
000000000036e2a0	ldur	x8, [x29, #-0x60]
000000000036e2a4	cmp	x8, #0x11
000000000036e2a8	b.lo	0x36e2b8
000000000036e2ac	ldur	x0, [x29, #-0x70]
000000000036e2b0	cbz	x0, 0x36e2b8
000000000036e2b4	bl	0x575998 ; symbol stub for: __ZdaPv
000000000036e2b8	sub	x8, x29, #0x98
000000000036e2bc	add	x19, x8, #0x8
000000000036e2c0	ldp	x23, x8, [x22]
000000000036e2c4	stp	x23, x8, [x29, #-0x98]
000000000036e2c8	cbz	x8, 0x36e2d8
000000000036e2cc	add	x8, x8, #0x8
000000000036e2d0	mov	w9, #0x1
000000000036e2d4	ldadd	w9, w8, [x8]
000000000036e2d8	ldp	x22, x8, [x29, #-0x88]
000000000036e2dc	sub	x8, x8, #0x18
000000000036e2e0	adrp	x26, 805 ; 0x693000
000000000036e2e4	add	x26, x26, #0x88
000000000036e2e8	cmp	x22, x8
000000000036e2ec	b.eq	0x36e39c
000000000036e2f0	add	x8, sp, #0x20
000000000036e2f4	add	x24, x8, #0x8
000000000036e2f8	add	x8, sp, #0x8
000000000036e2fc	add	x25, x8, #0x8
000000000036e300	add	x8, sp, #0x70
000000000036e304	add	x23, x8, #0x48
000000000036e308	add	x27, x26, #0x10
000000000036e30c	ldur	x8, [x29, #-0x98]
000000000036e310	cbz	x8, 0x36e4ec
000000000036e314	add	x0, sp, #0x70
000000000036e318	sub	x1, x29, #0x98
000000000036e31c	bl	__ZN6CwFileC1ERKN5boost10shared_ptrI16MacFileReferenceEE
000000000036e320	add	x8, sp, #0x50
000000000036e324	mov	x0, x22
000000000036e328	bl	__ZN13FileReference25SConvertStringToUniStringERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000036e32c	add	x8, sp, #0x8
000000000036e330	add	x0, sp, #0x70
000000000036e334	add	x1, sp, #0x50
000000000036e338	bl	__ZNK6CwFile18CreateSubdirectoryERKNSt3__112basic_stringIDsNS0_11char_traitsIDsEENS0_9allocatorIDsEEEE
000000000036e33c	ldp	x8, x9, [sp, #0x8]
000000000036e340	stp	xzr, xzr, [sp, #0x8]
000000000036e344	ldp	x10, x11, [x29, #-0x98]
000000000036e348	stp	x8, x9, [x29, #-0x98]
000000000036e34c	stp	x10, x11, [sp, #0x20]
000000000036e350	mov	x0, x24
000000000036e354	bl	__ZN5boost6detail12shared_countD2Ev
000000000036e358	mov	x0, x25
000000000036e35c	bl	__ZN5boost6detail12shared_countD2Ev
000000000036e360	ldrsb	w8, [sp, #0x67]
000000000036e364	tbz	w8, #0x1f, 0x36e370
000000000036e368	ldr	x0, [sp, #0x50]
000000000036e36c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000036e370	str	x27, [sp, #0x70]
000000000036e374	mov	x0, x23
000000000036e378	bl	__ZN16MacFileReferenceD1Ev
000000000036e37c	add	x0, sp, #0x70
000000000036e380	bl	__ZN13FileInterfaceD2Ev
000000000036e384	add	x22, x22, #0x18
000000000036e388	ldur	x8, [x29, #-0x80]
000000000036e38c	sub	x8, x8, #0x18
000000000036e390	cmp	x22, x8
000000000036e394	b.ne	0x36e30c
000000000036e398	ldur	x23, [x29, #-0x98]
000000000036e39c	cbz	x23, 0x36e5b0
000000000036e3a0	add	x8, sp, #0x70
000000000036e3a4	mov	x0, x22
000000000036e3a8	bl	__ZN13FileReference25SConvertStringToUniStringERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000036e3ac	ldr	x8, [x23]
000000000036e3b0	ldr	x9, [x8, #0x88]
000000000036e3b4	add	x8, sp, #0x40
000000000036e3b8	add	x1, sp, #0x70
000000000036e3bc	mov	x0, x23
000000000036e3c0	blr	x9
000000000036e3c4	ldrsb	w8, [sp, #0x87]
000000000036e3c8	tbz	w8, #0x1f, 0x36e3d4
000000000036e3cc	ldr	x0, [sp, #0x70]
000000000036e3d0	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000036e3d4	ldr	x8, [sp, #0x40]
000000000036e3d8	cbz	x8, 0x36e600
000000000036e3dc	add	x0, sp, #0x70
000000000036e3e0	add	x1, sp, #0x40
000000000036e3e4	bl	__ZN6CwFileC1ERKN5boost10shared_ptrI16MacFileReferenceEE
000000000036e3e8	add	x0, sp, #0x70
000000000036e3ec	mov	w1, #0x1
000000000036e3f0	bl	__ZN13FileInterface11SetWritableEb
000000000036e3f4	add	x0, sp, #0x70
000000000036e3f8	mov	w1, #0x4d44
000000000036e3fc	movk	w1, #0x4348, lsl #16
000000000036e400	bl	__ZN13FileInterface10CreateFileEj
000000000036e404	cbnz	w0, 0x36e650
000000000036e408	add	x0, sp, #0x70
000000000036e40c	bl	__ZNK13FileInterface6IsOpenEv
000000000036e410	tbnz	w0, #0x0, 0x36e428
000000000036e414	add	x0, sp, #0x70
000000000036e418	mov	w1, #0x4d44
000000000036e41c	movk	w1, #0x4348, lsl #16
000000000036e420	bl	__ZN13FileInterface4OpenEj
000000000036e424	cbnz	w0, 0x36e6c8
000000000036e428	mov	x0, x20
000000000036e42c	bl	__ZN7ZipFile12ZipFileEntry4OpenEv
000000000036e430	add	x8, sp, #0x50
000000000036e434	mov	x0, x20
000000000036e438	bl	__ZNK7ZipFile12ZipFileEntry8ReadDataEv
000000000036e43c	ldp	x1, x0, [sp, #0x50]
000000000036e440	subs	x2, x0, x1
000000000036e444	b.eq	0x36e458
000000000036e448	add	x0, sp, #0x70
000000000036e44c	bl	__ZN13FileInterface5WriteEPKvm
000000000036e450	cbnz	w0, 0x36e53c
000000000036e454	ldr	x0, [sp, #0x50]
000000000036e458	cbz	x0, 0x36e464
000000000036e45c	str	x0, [sp, #0x58]
000000000036e460	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000036e464	ldrb	w8, [x20, #0x21]
000000000036e468	cbz	w8, 0x36e430
000000000036e46c	add	x20, sp, #0x70
000000000036e470	add	x0, sp, #0x70
000000000036e474	bl	__ZN13FileInterface5CloseEv
000000000036e478	add	x8, x26, #0x10
000000000036e47c	str	x8, [sp, #0x70]
000000000036e480	add	x0, x20, #0x48
000000000036e484	bl	__ZN16MacFileReferenceD1Ev
000000000036e488	add	x0, sp, #0x70
000000000036e48c	bl	__ZN13FileInterfaceD2Ev
000000000036e490	add	x8, sp, #0x40
000000000036e494	add	x0, x8, #0x8
000000000036e498	bl	__ZN5boost6detail12shared_countD2Ev
000000000036e49c	mov	x0, x19
000000000036e4a0	bl	__ZN5boost6detail12shared_countD2Ev
000000000036e4a4	sub	x8, x29, #0x88
000000000036e4a8	str	x8, [sp, #0x70]
000000000036e4ac	add	x0, sp, #0x70
000000000036e4b0	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
000000000036e4b4	ldur	x8, [x29, #-0x58]
000000000036e4b8	adrp	x9, 780 ; 0x67a000
000000000036e4bc	ldr	x9, [x9, #0xd70] ; literal pool symbol address: ___stack_chk_guard
000000000036e4c0	ldr	x9, [x9]
000000000036e4c4	cmp	x9, x8
000000000036e4c8	b.ne	0x36e6c4
000000000036e4cc	ldp	x29, x30, [sp, #0x1c0]
000000000036e4d0	ldp	x20, x19, [sp, #0x1b0]
000000000036e4d4	ldp	x22, x21, [sp, #0x1a0]
000000000036e4d8	ldp	x24, x23, [sp, #0x190]
000000000036e4dc	ldp	x26, x25, [sp, #0x180]
000000000036e4e0	ldp	x28, x27, [sp, #0x170]
000000000036e4e4	add	sp, sp, #0x1d0
000000000036e4e8	ret
000000000036e4ec	mov	w0, #0x10
000000000036e4f0	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
000000000036e4f4	mov	x22, x0
000000000036e4f8	adrp	x0, 704 ; 0x62e000
000000000036e4fc	add	x0, x0, #0x6c2 ; literal pool for: "Cannot extract file: "
000000000036e500	add	x8, sp, #0x70
000000000036e504	mov	x1, x21
000000000036e508	bl	0x575914 ; symbol stub for: __ZNSt3__1plIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_12basic_stringIT_T0_T1_EEPKS6_RKS9_
000000000036e50c	mov	w21, #0x1
000000000036e510	add	x1, sp, #0x70
000000000036e514	mov	x0, x22
000000000036e518	bl	0x5753f8 ; symbol stub for: __ZNSt13runtime_errorC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000036e51c	mov	w21, #0x0
000000000036e520	adrp	x1, 780 ; 0x67a000
000000000036e524	ldr	x1, [x1, #0x968] ; literal pool symbol address: __ZTISt13runtime_error
000000000036e528	adrp	x2, 780 ; 0x67a000
000000000036e52c	ldr	x2, [x2, #0x2e8] ; literal pool symbol address: __ZNSt13runtime_errorD1Ev
000000000036e530	mov	x0, x22
000000000036e534	bl	0x575a58 ; symbol stub for: ___cxa_throw
000000000036e538	b	0x36e738
000000000036e53c	mov	w0, #0x10
000000000036e540	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
000000000036e544	mov	x21, x0
000000000036e548	add	x8, sp, #0x8
000000000036e54c	add	x0, sp, #0x70
000000000036e550	bl	__ZNK13FileInterface7GetNameEv
000000000036e554	adrp	x2, 704 ; 0x62e000
000000000036e558	add	x2, x2, #0x769 ; literal pool for: "Cannot write file: "
000000000036e55c	add	x0, sp, #0x8
000000000036e560	mov	x1, #0x0
000000000036e564	bl	0x5754dc ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6insertEmPKc
000000000036e568	ldr	q0, [x0]
000000000036e56c	ldr	x8, [x0, #0x10]
000000000036e570	str	x8, [sp, #0x30]
000000000036e574	str	q0, [sp, #0x20]
000000000036e578	stp	xzr, xzr, [x0, #0x8]
000000000036e57c	str	xzr, [x0]
000000000036e580	mov	w22, #0x1
000000000036e584	add	x1, sp, #0x20
000000000036e588	mov	x0, x21
000000000036e58c	bl	0x5753f8 ; symbol stub for: __ZNSt13runtime_errorC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000036e590	mov	w22, #0x0
000000000036e594	adrp	x1, 780 ; 0x67a000
000000000036e598	ldr	x1, [x1, #0x968] ; literal pool symbol address: __ZTISt13runtime_error
000000000036e59c	adrp	x2, 780 ; 0x67a000
000000000036e5a0	ldr	x2, [x2, #0x2e8] ; literal pool symbol address: __ZNSt13runtime_errorD1Ev
000000000036e5a4	mov	x0, x21
000000000036e5a8	bl	0x575a58 ; symbol stub for: ___cxa_throw
000000000036e5ac	b	0x36e738
000000000036e5b0	mov	w0, #0x10
000000000036e5b4	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
000000000036e5b8	mov	x22, x0
000000000036e5bc	adrp	x0, 704 ; 0x62e000
000000000036e5c0	add	x0, x0, #0x6c2 ; literal pool for: "Cannot extract file: "
000000000036e5c4	add	x8, sp, #0x70
000000000036e5c8	mov	x1, x21
000000000036e5cc	bl	0x575914 ; symbol stub for: __ZNSt3__1plIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_12basic_stringIT_T0_T1_EEPKS6_RKS9_
000000000036e5d0	mov	w21, #0x1
000000000036e5d4	add	x1, sp, #0x70
000000000036e5d8	mov	x0, x22
000000000036e5dc	bl	0x5753f8 ; symbol stub for: __ZNSt13runtime_errorC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000036e5e0	mov	w21, #0x0
000000000036e5e4	adrp	x1, 780 ; 0x67a000
000000000036e5e8	ldr	x1, [x1, #0x968] ; literal pool symbol address: __ZTISt13runtime_error
000000000036e5ec	adrp	x2, 780 ; 0x67a000
000000000036e5f0	ldr	x2, [x2, #0x2e8] ; literal pool symbol address: __ZNSt13runtime_errorD1Ev
000000000036e5f4	mov	x0, x22
000000000036e5f8	bl	0x575a58 ; symbol stub for: ___cxa_throw
; ... (truncated 222 instructions)
```

### `ZipFile::GetEntryPathsEndingWithName(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const`

- **符号原名**：`__ZNK7ZipFile27GetEntryPathsEndingWithNameERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：319 行

```asm
000000000036eb3c	sub	sp, sp, #0x120
000000000036eb40	stp	x28, x27, [sp, #0xc0]
000000000036eb44	stp	x26, x25, [sp, #0xd0]
000000000036eb48	stp	x24, x23, [sp, #0xe0]
000000000036eb4c	stp	x22, x21, [sp, #0xf0]
000000000036eb50	stp	x20, x19, [sp, #0x100]
000000000036eb54	stp	x29, x30, [sp, #0x110]
000000000036eb58	add	x29, sp, #0x110
000000000036eb5c	mov	x20, x0
000000000036eb60	mov	x19, x8
000000000036eb64	adrp	x8, 780 ; 0x67a000
000000000036eb68	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
000000000036eb6c	ldr	x8, [x8]
000000000036eb70	stur	x8, [x29, #-0x60]
000000000036eb74	stp	xzr, xzr, [x19]
000000000036eb78	str	xzr, [x19, #0x10]
000000000036eb7c	ldrb	w8, [x0, #0x28]
000000000036eb80	cbz	w8, 0x36ee8c
000000000036eb84	ldr	x8, [x20, #0x18]
000000000036eb88	cbz	x8, 0x36ee8c
000000000036eb8c	mov	x21, x1
000000000036eb90	ldr	x1, [x20, #0x10]
000000000036eb94	add	x0, sp, #0x58
000000000036eb98	bl	__ZN7ZipFile12ZipFileEntryC2EPv
000000000036eb9c	ldr	x8, [x20, #0x18]
000000000036eba0	cbz	x8, 0x36ede8
000000000036eba4	mov	x25, #0x0
000000000036eba8	add	x8, sp, #0x58
000000000036ebac	add	x22, x8, #0x8
000000000036ebb0	mov	x8, sp
000000000036ebb4	add	x23, x8, #0x8
000000000036ebb8	add	x26, sp, #0x40
000000000036ebbc	mov	w27, #0x1
000000000036ebc0	adrp	x28, 929 ; 0x70f000
000000000036ebc4	add	x28, x28, #0x5f0
000000000036ebc8	ldrb	w8, [sp, #0x78]
000000000036ebcc	cbz	w8, 0x36ee28
000000000036ebd0	stp	xzr, xzr, [sp, #0x40]
000000000036ebd4	str	xzr, [sp, #0x50]
000000000036ebd8	ldrb	w8, [x28, #0x17]
000000000036ebdc	sxtb	w9, w8
000000000036ebe0	cmp	w9, #0x0
000000000036ebe4	ldp	x9, x10, [x28]
000000000036ebe8	csel	x9, x9, x28, lt
000000000036ebec	csel	x8, x10, x8, lt
000000000036ebf0	add	x8, x9, x8
000000000036ebf4	stp	x9, x8, [sp]
000000000036ebf8	sub	x0, x29, #0x78
000000000036ebfc	mov	x1, sp
000000000036ec00	bl	__ZN5boost9algorithm6detail10is_any_ofFIcEC2INS_14iterator_rangeINSt3__111__wrap_iterIPKcEEEEEERKT_
000000000036ec04	add	x8, sp, #0x28
000000000036ec08	sub	x1, x29, #0x78
000000000036ec0c	mov	x0, x22
000000000036ec10	bl	__ZN5boost9algorithm18trim_right_copy_ifINSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEENS0_6detail10is_any_ofFIcEEEET_RKSC_T0_
000000000036ec14	ldur	x8, [x29, #-0x68]
000000000036ec18	cmp	x8, #0x11
000000000036ec1c	b.lo	0x36ec2c
000000000036ec20	ldur	x0, [x29, #-0x78]
000000000036ec24	cbz	x0, 0x36ec2c
000000000036ec28	bl	0x575998 ; symbol stub for: __ZdaPv
000000000036ec2c	ldrb	w8, [x28, #0x17]
000000000036ec30	sxtb	w9, w8
000000000036ec34	cmp	w9, #0x0
000000000036ec38	ldp	x9, x10, [x28]
000000000036ec3c	csel	x9, x9, x28, lt
000000000036ec40	csel	x8, x10, x8, lt
000000000036ec44	add	x8, x9, x8
000000000036ec48	stp	x9, x8, [sp]
000000000036ec4c	add	x0, sp, #0x80
000000000036ec50	mov	x1, sp
000000000036ec54	bl	__ZN5boost9algorithm6detail10is_any_ofFIcEC2INS_14iterator_rangeINSt3__111__wrap_iterIPKcEEEEEERKT_
000000000036ec58	add	x0, sp, #0x40
000000000036ec5c	add	x1, sp, #0x28
000000000036ec60	add	x2, sp, #0x80
000000000036ec64	mov	w3, #0x1
000000000036ec68	bl	__ZN5boost9algorithm5splitINSt3__16vectorINS2_12basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEENS7_IS9_EEEERS9_NS0_6detail10is_any_ofFIcEEEERT_SH_OT0_T1_NS0_24token_compress_mode_typeE
000000000036ec6c	ldr	x8, [sp, #0x90]
000000000036ec70	cmp	x8, #0x11
000000000036ec74	b.lo	0x36ec84
000000000036ec78	ldr	x0, [sp, #0x80]
000000000036ec7c	cbz	x0, 0x36ec84
000000000036ec80	bl	0x575998 ; symbol stub for: __ZdaPv
000000000036ec84	ldr	x9, [sp, #0x48]
000000000036ec88	ldurb	w8, [x9, #-0x1]
000000000036ec8c	sxtb	w10, w8
000000000036ec90	ldur	x11, [x9, #-0x10]
000000000036ec94	cmp	w10, #0x0
000000000036ec98	csel	x2, x11, x8, lt
000000000036ec9c	ldrb	w11, [x21, #0x17]
000000000036eca0	sxtb	w10, w11
000000000036eca4	ldr	x12, [x21, #0x8]
000000000036eca8	cmp	w10, #0x0
000000000036ecac	csel	x11, x12, x11, lt
000000000036ecb0	cmp	x2, x11
000000000036ecb4	b.ne	0x36ed4c
000000000036ecb8	sub	x9, x9, #0x18
000000000036ecbc	ldr	x11, [x21]
000000000036ecc0	cmp	w10, #0x0
000000000036ecc4	csel	x1, x11, x21, lt
000000000036ecc8	tbnz	w8, #0x7, 0x36ecf4
000000000036eccc	cbz	x2, 0x36ed00
000000000036ecd0	ldrb	w10, [x9]
000000000036ecd4	ldrb	w11, [x1]
000000000036ecd8	cmp	w10, w11
000000000036ecdc	b.ne	0x36ed4c
000000000036ece0	add	x9, x9, #0x1
000000000036ece4	add	x1, x1, #0x1
000000000036ece8	subs	x8, x8, #0x1
000000000036ecec	b.ne	0x36ecd0
000000000036ecf0	b	0x36ed00
000000000036ecf4	ldr	x0, [x9]
000000000036ecf8	bl	0x575e84 ; symbol stub for: _memcmp
000000000036ecfc	cbnz	w0, 0x36ed4c
000000000036ed00	ldp	x24, x8, [x19, #0x8]
000000000036ed04	cmp	x24, x8
000000000036ed08	b.eq	0x36ed28
000000000036ed0c	ldrsb	w8, [sp, #0x77]
000000000036ed10	tbnz	w8, #0x1f, 0x36ed38
000000000036ed14	ldr	q0, [x22]
000000000036ed18	ldr	x8, [x22, #0x10]
000000000036ed1c	str	x8, [x24, #0x10]
000000000036ed20	str	q0, [x24]
000000000036ed24	b	0x36ed44
000000000036ed28	mov	x0, x19
000000000036ed2c	mov	x1, x22
000000000036ed30	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE21__push_back_slow_pathIRKS6_EEvOT_
000000000036ed34	b	0x36ed4c
000000000036ed38	ldp	x1, x2, [sp, #0x60]
000000000036ed3c	mov	x0, x24
000000000036ed40	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
000000000036ed44	add	x8, x24, #0x18
000000000036ed48	str	x8, [x19, #0x8]
000000000036ed4c	ldrb	w8, [sp, #0x78]
000000000036ed50	cbz	w8, 0x36ed60
000000000036ed54	ldr	x0, [sp, #0x58]
000000000036ed58	bl	_unzCloseCurrentFile
000000000036ed5c	strb	wzr, [sp, #0x78]
000000000036ed60	strb	w27, [sp, #0x79]
000000000036ed64	ldrsb	w8, [sp, #0x77]
000000000036ed68	tbnz	w8, #0x1f, 0x36ed78
000000000036ed6c	strb	wzr, [sp, #0x60]
000000000036ed70	strb	wzr, [sp, #0x77]
000000000036ed74	b	0x36ed84
000000000036ed78	ldr	x8, [sp, #0x60]
000000000036ed7c	strb	wzr, [x8]
000000000036ed80	str	xzr, [sp, #0x68]
000000000036ed84	ldr	x0, [x20, #0x10]
000000000036ed88	bl	_unzGoToNextFile
000000000036ed8c	ldr	x1, [x20, #0x10]
000000000036ed90	mov	x0, sp
000000000036ed94	bl	__ZN7ZipFile12ZipFileEntryC2EPv
000000000036ed98	ldr	x8, [sp]
000000000036ed9c	str	x8, [sp, #0x58]
000000000036eda0	mov	x0, x22
000000000036eda4	mov	x1, x23
000000000036eda8	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
000000000036edac	ldrh	w8, [sp, #0x20]
000000000036edb0	strh	w8, [sp, #0x78]
000000000036edb4	mov	x0, sp
000000000036edb8	bl	__ZN7ZipFile12ZipFileEntryD2Ev
000000000036edbc	ldrsb	w8, [sp, #0x3f]
000000000036edc0	tbz	w8, #0x1f, 0x36edcc
000000000036edc4	ldr	x0, [sp, #0x28]
000000000036edc8	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000036edcc	str	x26, [sp]
000000000036edd0	mov	x0, sp
000000000036edd4	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
000000000036edd8	add	x25, x25, #0x1
000000000036eddc	ldr	x8, [x20, #0x18]
000000000036ede0	cmp	x25, x8
000000000036ede4	b.lo	0x36ebc8
000000000036ede8	add	x0, sp, #0x58
000000000036edec	bl	__ZN7ZipFile12ZipFileEntryD2Ev
000000000036edf0	ldur	x8, [x29, #-0x60]
000000000036edf4	adrp	x9, 780 ; 0x67a000
000000000036edf8	ldr	x9, [x9, #0xd70] ; literal pool symbol address: ___stack_chk_guard
000000000036edfc	ldr	x9, [x9]
000000000036ee00	cmp	x9, x8
000000000036ee04	b.ne	0x36eef0
000000000036ee08	ldp	x29, x30, [sp, #0x110]
000000000036ee0c	ldp	x20, x19, [sp, #0x100]
000000000036ee10	ldp	x22, x21, [sp, #0xf0]
000000000036ee14	ldp	x24, x23, [sp, #0xe0]
000000000036ee18	ldp	x26, x25, [sp, #0xd0]
000000000036ee1c	ldp	x28, x27, [sp, #0xc0]
000000000036ee20	add	sp, sp, #0x120
000000000036ee24	ret
000000000036ee28	ldr	x0, [x20]
000000000036ee2c	ldr	x8, [x0]
000000000036ee30	ldr	x9, [x8, #0x18]
000000000036ee34	mov	x8, sp
000000000036ee38	blr	x9
000000000036ee3c	mov	w0, #0x10
000000000036ee40	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
000000000036ee44	mov	x21, x0
000000000036ee48	adrp	x0, 704 ; 0x62e000
000000000036ee4c	add	x0, x0, #0x6fb ; literal pool for: "Cannot extract file info: "
000000000036ee50	add	x8, sp, #0x40
000000000036ee54	mov	x1, sp
000000000036ee58	bl	0x575914 ; symbol stub for: __ZNSt3__1plIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_12basic_stringIT_T0_T1_EEPKS6_RKS9_
000000000036ee5c	mov	w22, #0x1
000000000036ee60	add	x1, sp, #0x40
000000000036ee64	mov	x0, x21
000000000036ee68	bl	0x5753f8 ; symbol stub for: __ZNSt13runtime_errorC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000036ee6c	mov	w22, #0x0
000000000036ee70	adrp	x1, 780 ; 0x67a000
000000000036ee74	ldr	x1, [x1, #0x968] ; literal pool symbol address: __ZTISt13runtime_error
000000000036ee78	adrp	x2, 780 ; 0x67a000
000000000036ee7c	ldr	x2, [x2, #0x2e8] ; literal pool symbol address: __ZNSt13runtime_errorD1Ev
000000000036ee80	mov	x0, x21
000000000036ee84	bl	0x575a58 ; symbol stub for: ___cxa_throw
000000000036ee88	b	0x36eeec
000000000036ee8c	ldr	x0, [x20]
000000000036ee90	ldr	x8, [x0]
000000000036ee94	ldr	x9, [x8, #0x18]
000000000036ee98	add	x8, sp, #0x58
000000000036ee9c	blr	x9
000000000036eea0	mov	w0, #0x10
000000000036eea4	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
000000000036eea8	mov	x21, x0
000000000036eeac	adrp	x0, 704 ; 0x62e000
000000000036eeb0	add	x0, x0, #0x6d8 ; literal pool for: "The file is not a valid zip file: "
000000000036eeb4	mov	x8, sp
000000000036eeb8	add	x1, sp, #0x58
000000000036eebc	bl	0x575914 ; symbol stub for: __ZNSt3__1plIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_12basic_stringIT_T0_T1_EEPKS6_RKS9_
000000000036eec0	mov	w22, #0x1
000000000036eec4	mov	x1, sp
000000000036eec8	mov	x0, x21
000000000036eecc	bl	0x5753f8 ; symbol stub for: __ZNSt13runtime_errorC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000036eed0	mov	w22, #0x0
000000000036eed4	adrp	x1, 780 ; 0x67a000
000000000036eed8	ldr	x1, [x1, #0x968] ; literal pool symbol address: __ZTISt13runtime_error
000000000036eedc	adrp	x2, 780 ; 0x67a000
000000000036eee0	ldr	x2, [x2, #0x2e8] ; literal pool symbol address: __ZNSt13runtime_errorD1Ev
000000000036eee4	mov	x0, x21
000000000036eee8	bl	0x575a58 ; symbol stub for: ___cxa_throw
000000000036eeec	brk	#0x1
000000000036eef0	bl	0x575ac4 ; symbol stub for: ___stack_chk_fail
000000000036eef4	mov	x20, x0
000000000036eef8	ldrsb	w8, [sp, #0x17]
000000000036eefc	tbz	w8, #0x1f, 0x36ef10
000000000036ef00	ldr	x0, [sp]
000000000036ef04	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000036ef08	tbnz	w22, #0x0, 0x36ef1c
000000000036ef0c	b	0x36ef24
000000000036ef10	cbnz	w22, 0x36ef1c
000000000036ef14	b	0x36ef24
000000000036ef18	mov	x20, x0
000000000036ef1c	mov	x0, x21
000000000036ef20	bl	0x575a10 ; symbol stub for: ___cxa_free_exception
; ... (truncated 69 instructions)
```

### `ZipFile::ExtractIntoFolder(boost::shared_ptr<MacFileReference> const&) const`

- **符号原名**：`__ZNK7ZipFile17ExtractIntoFolderERKN5boost10shared_ptrI16MacFileReferenceEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：223 行

```asm
000000000036db2c	sub	sp, sp, #0xd0
000000000036db30	stp	x28, x27, [sp, #0x70]
000000000036db34	stp	x26, x25, [sp, #0x80]
000000000036db38	stp	x24, x23, [sp, #0x90]
000000000036db3c	stp	x22, x21, [sp, #0xa0]
000000000036db40	stp	x20, x19, [sp, #0xb0]
000000000036db44	stp	x29, x30, [sp, #0xc0]
000000000036db48	add	x29, sp, #0xc0
000000000036db4c	mov	x19, x0
000000000036db50	ldrb	w8, [x0, #0x28]
000000000036db54	cbz	w8, 0x36dd90
000000000036db58	ldr	x8, [x19, #0x18]
000000000036db5c	cbz	x8, 0x36dd90
000000000036db60	mov	x20, x1
000000000036db64	ldr	x1, [x19, #0x10]
000000000036db68	add	x21, sp, #0x48
000000000036db6c	add	x0, sp, #0x48
000000000036db70	bl	__ZN7ZipFile12ZipFileEntryC2EPv
000000000036db74	ldr	x8, [x19, #0x18]
000000000036db78	cbz	x8, 0x36dd04
000000000036db7c	mov	x24, #0x0
000000000036db80	add	x21, x21, #0x8
000000000036db84	add	x8, sp, #0x8
000000000036db88	add	x22, x8, #0x8
000000000036db8c	adrp	x25, 705 ; 0x62e000
000000000036db90	add	x25, x25, #0x71f ; literal pool for: ".DS_Store"
000000000036db94	adrp	x23, 930 ; 0x70f000
000000000036db98	add	x23, x23, #0x5f0
000000000036db9c	mov	w26, #0x1
000000000036dba0	mov	w27, #0x7
000000000036dba4	adrp	x28, 705 ; 0x62e000
000000000036dba8	add	x28, x28, #0x716 ; literal pool for: "__MACOSX"
000000000036dbac	ldrb	w8, [sp, #0x68]
000000000036dbb0	cbz	w8, 0x36dd2c
000000000036dbb4	ldrsb	w9, [sp, #0x67]
000000000036dbb8	cmp	w9, #0x0
000000000036dbbc	ldp	x8, x10, [sp, #0x50]
000000000036dbc0	csel	x8, x8, x21, lt
000000000036dbc4	and	x9, x9, #0xff
000000000036dbc8	csel	x9, x10, x9, lt
000000000036dbcc	cbz	x9, 0x36dc08
000000000036dbd0	mov	x10, #0x0
000000000036dbd4	sub	x11, x9, #0x1
000000000036dbd8	cmp	x11, #0x7
000000000036dbdc	csel	x11, x11, x27, lo
000000000036dbe0	add	x11, x11, #0x1
000000000036dbe4	ldrb	w12, [x8, x10]
000000000036dbe8	ldrb	w13, [x28, x10]
000000000036dbec	cmp	w12, w13
000000000036dbf0	b.ne	0x36dc08
000000000036dbf4	add	x10, x10, #0x1
000000000036dbf8	cmp	x11, x10
000000000036dbfc	b.ne	0x36dbe4
000000000036dc00	cmp	x10, #0x8
000000000036dc04	b.eq	0x36dc84
000000000036dc08	mov	x10, #0x0
000000000036dc0c	add	x11, x8, x9
000000000036dc10	sub	x11, x11, #0x1
000000000036dc14	neg	x12, x9
000000000036dc18	cmp	x12, x10
000000000036dc1c	b.eq	0x36dc44
000000000036dc20	cmn	x10, #0x9
000000000036dc24	b.eq	0x36dc44
000000000036dc28	add	x13, x25, x10
000000000036dc2c	ldrb	w14, [x11, x10]
000000000036dc30	ldrb	w13, [x13, #0x8]
000000000036dc34	sub	x10, x10, #0x1
000000000036dc38	cmp	w14, w13
000000000036dc3c	b.eq	0x36dc18
000000000036dc40	b	0x36dc4c
000000000036dc44	cmn	x10, #0x9
000000000036dc48	b.eq	0x36dc84
000000000036dc4c	add	x8, x9, x8
000000000036dc50	ldursb	w1, [x8, #-0x1]
000000000036dc54	mov	x0, x23
000000000036dc58	mov	x2, #0x0
000000000036dc5c	bl	0x5752d8 ; symbol stub for: __ZNKSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE4findEcm
000000000036dc60	cmn	x0, #0x1
000000000036dc64	b.eq	0x36dc78
000000000036dc68	add	x1, sp, #0x48
000000000036dc6c	mov	x2, x20
000000000036dc70	bl	__ZNK7ZipFile29ExtractFolderFromCurrentEntryERNS_12ZipFileEntryERKN5boost10shared_ptrI16MacFileReferenceEE
000000000036dc74	b	0x36dc84
000000000036dc78	add	x1, sp, #0x48
000000000036dc7c	mov	x2, x20
000000000036dc80	bl	__ZNK7ZipFile27ExtractFileFromCurrentEntryERNS_12ZipFileEntryERKN5boost10shared_ptrI16MacFileReferenceEE
000000000036dc84	ldrb	w8, [sp, #0x68]
000000000036dc88	cbz	w8, 0x36dc98
000000000036dc8c	ldr	x0, [sp, #0x48]
000000000036dc90	bl	_unzCloseCurrentFile
000000000036dc94	strb	wzr, [sp, #0x68]
000000000036dc98	strb	w26, [sp, #0x69]
000000000036dc9c	ldrsb	w8, [sp, #0x67]
000000000036dca0	tbnz	w8, #0x1f, 0x36dcb0
000000000036dca4	strb	wzr, [sp, #0x50]
000000000036dca8	strb	wzr, [sp, #0x67]
000000000036dcac	b	0x36dcbc
000000000036dcb0	ldr	x8, [sp, #0x50]
000000000036dcb4	strb	wzr, [x8]
000000000036dcb8	str	xzr, [sp, #0x58]
000000000036dcbc	ldr	x0, [x19, #0x10]
000000000036dcc0	bl	_unzGoToNextFile
000000000036dcc4	ldr	x1, [x19, #0x10]
000000000036dcc8	add	x0, sp, #0x8
000000000036dccc	bl	__ZN7ZipFile12ZipFileEntryC2EPv
000000000036dcd0	ldr	x8, [sp, #0x8]
000000000036dcd4	str	x8, [sp, #0x48]
000000000036dcd8	mov	x0, x21
000000000036dcdc	mov	x1, x22
000000000036dce0	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
000000000036dce4	ldrh	w8, [sp, #0x28]
000000000036dce8	strh	w8, [sp, #0x68]
000000000036dcec	add	x0, sp, #0x8
000000000036dcf0	bl	__ZN7ZipFile12ZipFileEntryD2Ev
000000000036dcf4	add	x24, x24, #0x1
000000000036dcf8	ldr	x8, [x19, #0x18]
000000000036dcfc	cmp	x24, x8
000000000036dd00	b.lo	0x36dbac
000000000036dd04	add	x0, sp, #0x48
000000000036dd08	bl	__ZN7ZipFile12ZipFileEntryD2Ev
000000000036dd0c	ldp	x29, x30, [sp, #0xc0]
000000000036dd10	ldp	x20, x19, [sp, #0xb0]
000000000036dd14	ldp	x22, x21, [sp, #0xa0]
000000000036dd18	ldp	x24, x23, [sp, #0x90]
000000000036dd1c	ldp	x26, x25, [sp, #0x80]
000000000036dd20	ldp	x28, x27, [sp, #0x70]
000000000036dd24	add	sp, sp, #0xd0
000000000036dd28	ret
000000000036dd2c	ldr	x0, [x19]
000000000036dd30	ldr	x8, [x0]
000000000036dd34	ldr	x9, [x8, #0x18]
000000000036dd38	add	x8, sp, #0x8
000000000036dd3c	blr	x9
000000000036dd40	mov	w0, #0x10
000000000036dd44	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
000000000036dd48	mov	x20, x0
000000000036dd4c	adrp	x0, 705 ; 0x62e000
000000000036dd50	add	x0, x0, #0x6fb ; literal pool for: "Cannot extract file info: "
000000000036dd54	add	x8, sp, #0x30
000000000036dd58	add	x1, sp, #0x8
000000000036dd5c	bl	0x575914 ; symbol stub for: __ZNSt3__1plIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_12basic_stringIT_T0_T1_EEPKS6_RKS9_
000000000036dd60	mov	w21, #0x1
000000000036dd64	add	x1, sp, #0x30
000000000036dd68	mov	x0, x20
000000000036dd6c	bl	0x5753f8 ; symbol stub for: __ZNSt13runtime_errorC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000036dd70	mov	w21, #0x0
000000000036dd74	adrp	x1, 781 ; 0x67a000
000000000036dd78	ldr	x1, [x1, #0x968] ; literal pool symbol address: __ZTISt13runtime_error
000000000036dd7c	adrp	x2, 781 ; 0x67a000
000000000036dd80	ldr	x2, [x2, #0x2e8] ; literal pool symbol address: __ZNSt13runtime_errorD1Ev
000000000036dd84	mov	x0, x20
000000000036dd88	bl	0x575a58 ; symbol stub for: ___cxa_throw
000000000036dd8c	b	0x36ddf0
000000000036dd90	ldr	x0, [x19]
000000000036dd94	ldr	x8, [x0]
000000000036dd98	ldr	x9, [x8, #0x18]
000000000036dd9c	add	x8, sp, #0x48
000000000036dda0	blr	x9
000000000036dda4	mov	w0, #0x10
000000000036dda8	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
000000000036ddac	mov	x20, x0
000000000036ddb0	adrp	x0, 705 ; 0x62e000
000000000036ddb4	add	x0, x0, #0x6d8 ; literal pool for: "The file is not a valid zip file: "
000000000036ddb8	add	x8, sp, #0x8
000000000036ddbc	add	x1, sp, #0x48
000000000036ddc0	bl	0x575914 ; symbol stub for: __ZNSt3__1plIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_12basic_stringIT_T0_T1_EEPKS6_RKS9_
000000000036ddc4	mov	w21, #0x1
000000000036ddc8	add	x1, sp, #0x8
000000000036ddcc	mov	x0, x20
000000000036ddd0	bl	0x5753f8 ; symbol stub for: __ZNSt13runtime_errorC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000036ddd4	mov	w21, #0x0
000000000036ddd8	adrp	x1, 781 ; 0x67a000
000000000036dddc	ldr	x1, [x1, #0x968] ; literal pool symbol address: __ZTISt13runtime_error
000000000036dde0	adrp	x2, 781 ; 0x67a000
000000000036dde4	ldr	x2, [x2, #0x2e8] ; literal pool symbol address: __ZNSt13runtime_errorD1Ev
000000000036dde8	mov	x0, x20
000000000036ddec	bl	0x575a58 ; symbol stub for: ___cxa_throw
000000000036ddf0	brk	#0x1
000000000036ddf4	mov	x19, x0
000000000036ddf8	ldrsb	w8, [sp, #0x1f]
000000000036ddfc	tbz	w8, #0x1f, 0x36de10
000000000036de00	ldr	x0, [sp, #0x8]
000000000036de04	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000036de08	tbnz	w21, #0x0, 0x36de1c
000000000036de0c	b	0x36de24
000000000036de10	cbnz	w21, 0x36de1c
000000000036de14	b	0x36de24
000000000036de18	mov	x19, x0
000000000036de1c	mov	x0, x20
000000000036de20	bl	0x575a10 ; symbol stub for: ___cxa_free_exception
000000000036de24	ldrsb	w8, [sp, #0x5f]
000000000036de28	tbz	w8, #0x1f, 0x36dea0
000000000036de2c	ldr	x0, [sp, #0x48]
000000000036de30	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000036de34	b	0x36dea0
000000000036de38	mov	x19, x0
000000000036de3c	ldrsb	w8, [sp, #0x47]
000000000036de40	tbz	w8, #0x1f, 0x36de54
000000000036de44	ldr	x0, [sp, #0x30]
000000000036de48	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000036de4c	tbnz	w21, #0x0, 0x36de60
000000000036de50	b	0x36de68
000000000036de54	cbnz	w21, 0x36de60
000000000036de58	b	0x36de68
000000000036de5c	mov	x19, x0
000000000036de60	mov	x0, x20
000000000036de64	bl	0x575a10 ; symbol stub for: ___cxa_free_exception
000000000036de68	ldrsb	w8, [sp, #0x1f]
000000000036de6c	tbz	w8, #0x1f, 0x36de98
000000000036de70	ldr	x0, [sp, #0x8]
000000000036de74	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000036de78	b	0x36de98
000000000036de7c	b	0x36de94
000000000036de80	mov	x19, x0
000000000036de84	add	x0, sp, #0x8
000000000036de88	bl	__ZN7ZipFile12ZipFileEntryD2Ev
000000000036de8c	b	0x36de98
000000000036de90	b	0x36de94
000000000036de94	mov	x19, x0
000000000036de98	add	x0, sp, #0x48
000000000036de9c	bl	__ZN7ZipFile12ZipFileEntryD2Ev
000000000036dea0	mov	x0, x19
000000000036dea4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `ZipFile::ExtractFolderFromCurrentEntry(ZipFile::ZipFileEntry&, boost::shared_ptr<MacFileReference> const&) const`

- **符号原名**：`__ZNK7ZipFile29ExtractFolderFromCurrentEntryERNS_12ZipFileEntryERKN5boost10shared_ptrI16MacFileReferenceEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：219 行

```asm
000000000036dea8	sub	sp, sp, #0x1d0
000000000036deac	stp	x28, x27, [sp, #0x170]
000000000036deb0	stp	x26, x25, [sp, #0x180]
000000000036deb4	stp	x24, x23, [sp, #0x190]
000000000036deb8	stp	x22, x21, [sp, #0x1a0]
000000000036debc	stp	x20, x19, [sp, #0x1b0]
000000000036dec0	stp	x29, x30, [sp, #0x1c0]
000000000036dec4	add	x29, sp, #0x1c0
000000000036dec8	mov	x20, x1
000000000036decc	adrp	x8, 781 ; 0x67a000
000000000036ded0	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
000000000036ded4	ldr	x8, [x8]
000000000036ded8	stur	x8, [x29, #-0x58]
000000000036dedc	sub	x8, x29, #0xa8
000000000036dee0	add	x19, x8, #0x8
000000000036dee4	ldp	x9, x8, [x2]
000000000036dee8	stp	x9, x8, [x29, #-0xa8]
000000000036deec	cbz	x8, 0x36defc
000000000036def0	add	x8, x8, #0x8
000000000036def4	mov	w9, #0x1
000000000036def8	ldadd	w9, w8, [x8]
000000000036defc	stp	xzr, xzr, [x29, #-0xc0]
000000000036df00	stur	xzr, [x29, #-0xb0]
000000000036df04	adrp	x21, 930 ; 0x70f000
000000000036df08	add	x21, x21, #0x5f0
000000000036df0c	ldrb	w8, [x21, #0x17]
000000000036df10	sxtb	w9, w8
000000000036df14	cmp	w9, #0x0
000000000036df18	ldp	x9, x10, [x21]
000000000036df1c	csel	x9, x9, x21, lt
000000000036df20	csel	x8, x10, x8, lt
000000000036df24	add	x8, x9, x8
000000000036df28	stp	x9, x8, [sp, #0x30]
000000000036df2c	sub	x0, x29, #0x70
000000000036df30	add	x1, sp, #0x30
000000000036df34	bl	__ZN5boost9algorithm6detail10is_any_ofFIcEC2INS_14iterator_rangeINSt3__111__wrap_iterIPKcEEEEEERKT_
000000000036df38	add	x20, x20, #0x8
000000000036df3c	sub	x8, x29, #0xd8
000000000036df40	sub	x1, x29, #0x70
000000000036df44	mov	x0, x20
000000000036df48	bl	__ZN5boost9algorithm18trim_right_copy_ifINSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEENS0_6detail10is_any_ofFIcEEEET_RKSC_T0_
000000000036df4c	ldur	x8, [x29, #-0x60]
000000000036df50	cmp	x8, #0x11
000000000036df54	b.lo	0x36df64
000000000036df58	ldur	x0, [x29, #-0x70]
000000000036df5c	cbz	x0, 0x36df64
000000000036df60	bl	0x575998 ; symbol stub for: __ZdaPv
000000000036df64	ldrb	w8, [x21, #0x17]
000000000036df68	sxtb	w9, w8
000000000036df6c	cmp	w9, #0x0
000000000036df70	ldp	x9, x10, [x21]
000000000036df74	csel	x9, x9, x21, lt
000000000036df78	csel	x8, x10, x8, lt
000000000036df7c	add	x8, x9, x8
000000000036df80	stp	x9, x8, [sp, #0x30]
000000000036df84	sub	x0, x29, #0x88
000000000036df88	add	x1, sp, #0x30
000000000036df8c	bl	__ZN5boost9algorithm6detail10is_any_ofFIcEC2INS_14iterator_rangeINSt3__111__wrap_iterIPKcEEEEEERKT_
000000000036df90	sub	x0, x29, #0xc0
000000000036df94	sub	x1, x29, #0xd8
000000000036df98	sub	x2, x29, #0x88
000000000036df9c	mov	w3, #0x1
000000000036dfa0	bl	__ZN5boost9algorithm5splitINSt3__16vectorINS2_12basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEENS7_IS9_EEEERS9_NS0_6detail10is_any_ofFIcEEEERT_SH_OT0_T1_NS0_24token_compress_mode_typeE
000000000036dfa4	ldur	x8, [x29, #-0x78]
000000000036dfa8	cmp	x8, #0x11
000000000036dfac	b.lo	0x36dfbc
000000000036dfb0	ldur	x0, [x29, #-0x88]
000000000036dfb4	cbz	x0, 0x36dfbc
000000000036dfb8	bl	0x575998 ; symbol stub for: __ZdaPv
000000000036dfbc	ldp	x22, x8, [x29, #-0xc0]
000000000036dfc0	cmp	x22, x8
000000000036dfc4	b.eq	0x36e074
000000000036dfc8	sub	x8, x29, #0x98
000000000036dfcc	add	x23, x8, #0x8
000000000036dfd0	add	x8, sp, #0x20
000000000036dfd4	add	x24, x8, #0x8
000000000036dfd8	add	x8, sp, #0x30
000000000036dfdc	add	x21, x8, #0x48
000000000036dfe0	adrp	x25, 806 ; 0x693000
000000000036dfe4	add	x25, x25, #0x88
000000000036dfe8	add	x26, x25, #0x10
000000000036dfec	ldur	x8, [x29, #-0xa8]
000000000036dff0	cbz	x8, 0x36e0d4
000000000036dff4	add	x0, sp, #0x30
000000000036dff8	sub	x1, x29, #0xa8
000000000036dffc	bl	__ZN6CwFileC1ERKN5boost10shared_ptrI16MacFileReferenceEE
000000000036e000	add	x8, sp, #0x8
000000000036e004	mov	x0, x22
000000000036e008	bl	__ZN13FileReference25SConvertStringToUniStringERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000036e00c	add	x8, sp, #0x20
000000000036e010	add	x0, sp, #0x30
000000000036e014	add	x1, sp, #0x8
000000000036e018	bl	__ZNK6CwFile18CreateSubdirectoryERKNSt3__112basic_stringIDsNS0_11char_traitsIDsEENS0_9allocatorIDsEEEE
000000000036e01c	ldp	x8, x9, [sp, #0x20]
000000000036e020	stp	xzr, xzr, [sp, #0x20]
000000000036e024	ldp	x10, x11, [x29, #-0xa8]
000000000036e028	stp	x8, x9, [x29, #-0xa8]
000000000036e02c	stp	x10, x11, [x29, #-0x98]
000000000036e030	mov	x0, x23
000000000036e034	bl	__ZN5boost6detail12shared_countD2Ev
000000000036e038	mov	x0, x24
000000000036e03c	bl	__ZN5boost6detail12shared_countD2Ev
000000000036e040	ldrsb	w8, [sp, #0x1f]
000000000036e044	tbz	w8, #0x1f, 0x36e050
000000000036e048	ldr	x0, [sp, #0x8]
000000000036e04c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000036e050	str	x26, [sp, #0x30]
000000000036e054	mov	x0, x21
000000000036e058	bl	__ZN16MacFileReferenceD1Ev
000000000036e05c	add	x0, sp, #0x30
000000000036e060	bl	__ZN13FileInterfaceD2Ev
000000000036e064	add	x22, x22, #0x18
000000000036e068	ldur	x8, [x29, #-0xb8]
000000000036e06c	cmp	x22, x8
000000000036e070	b.ne	0x36dfec
000000000036e074	ldursb	w8, [x29, #-0xc1]
000000000036e078	tbz	w8, #0x1f, 0x36e084
000000000036e07c	ldur	x0, [x29, #-0xd8]
000000000036e080	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000036e084	sub	x8, x29, #0xc0
000000000036e088	str	x8, [sp, #0x30]
000000000036e08c	add	x0, sp, #0x30
000000000036e090	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
000000000036e094	mov	x0, x19
000000000036e098	bl	__ZN5boost6detail12shared_countD2Ev
000000000036e09c	ldur	x8, [x29, #-0x58]
000000000036e0a0	adrp	x9, 780 ; 0x67a000
000000000036e0a4	ldr	x9, [x9, #0xd70] ; literal pool symbol address: ___stack_chk_guard
000000000036e0a8	ldr	x9, [x9]
000000000036e0ac	cmp	x9, x8
000000000036e0b0	b.ne	0x36e124
000000000036e0b4	ldp	x29, x30, [sp, #0x1c0]
000000000036e0b8	ldp	x20, x19, [sp, #0x1b0]
000000000036e0bc	ldp	x22, x21, [sp, #0x1a0]
000000000036e0c0	ldp	x24, x23, [sp, #0x190]
000000000036e0c4	ldp	x26, x25, [sp, #0x180]
000000000036e0c8	ldp	x28, x27, [sp, #0x170]
000000000036e0cc	add	sp, sp, #0x1d0
000000000036e0d0	ret
000000000036e0d4	mov	w0, #0x10
000000000036e0d8	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
000000000036e0dc	mov	x21, x0
000000000036e0e0	adrp	x0, 704 ; 0x62e000
000000000036e0e4	add	x0, x0, #0x729 ; literal pool for: "Cannot extract folder: "
000000000036e0e8	add	x8, sp, #0x30
000000000036e0ec	mov	x1, x20
000000000036e0f0	bl	0x575914 ; symbol stub for: __ZNSt3__1plIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_12basic_stringIT_T0_T1_EEPKS6_RKS9_
000000000036e0f4	mov	w22, #0x1
000000000036e0f8	add	x1, sp, #0x30
000000000036e0fc	mov	x0, x21
000000000036e100	bl	0x5753f8 ; symbol stub for: __ZNSt13runtime_errorC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000036e104	mov	w22, #0x0
000000000036e108	adrp	x1, 780 ; 0x67a000
000000000036e10c	ldr	x1, [x1, #0x968] ; literal pool symbol address: __ZTISt13runtime_error
000000000036e110	adrp	x2, 780 ; 0x67a000
000000000036e114	ldr	x2, [x2, #0x2e8] ; literal pool symbol address: __ZNSt13runtime_errorD1Ev
000000000036e118	mov	x0, x21
000000000036e11c	bl	0x575a58 ; symbol stub for: ___cxa_throw
000000000036e120	brk	#0x1
000000000036e124	bl	0x575ac4 ; symbol stub for: ___stack_chk_fail
000000000036e128	mov	x20, x0
000000000036e12c	ldur	x8, [x29, #-0x78]
000000000036e130	cmp	x8, #0x11
000000000036e134	b.lo	0x36e1e4
000000000036e138	ldur	x0, [x29, #-0x88]
000000000036e13c	cbz	x0, 0x36e1e4
000000000036e140	bl	0x575998 ; symbol stub for: __ZdaPv
000000000036e144	b	0x36e1e4
000000000036e148	b	0x36e1a8
000000000036e14c	mov	x20, x0
000000000036e150	ldur	x8, [x29, #-0x60]
000000000036e154	cmp	x8, #0x11
000000000036e158	b.lo	0x36e1f4
000000000036e15c	ldur	x0, [x29, #-0x70]
000000000036e160	cbz	x0, 0x36e1f4
000000000036e164	bl	0x575998 ; symbol stub for: __ZdaPv
000000000036e168	b	0x36e1f4
000000000036e16c	mov	x20, x0
000000000036e170	b	0x36e1f4
000000000036e174	mov	x20, x0
000000000036e178	ldrsb	w8, [sp, #0x47]
000000000036e17c	tbz	w8, #0x1f, 0x36e190
000000000036e180	ldr	x0, [sp, #0x30]
000000000036e184	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000036e188	tbnz	w22, #0x0, 0x36e19c
000000000036e18c	b	0x36e1e4
000000000036e190	cbnz	w22, 0x36e19c
000000000036e194	b	0x36e1e4
000000000036e198	mov	x20, x0
000000000036e19c	mov	x0, x21
000000000036e1a0	bl	0x575a10 ; symbol stub for: ___cxa_free_exception
000000000036e1a4	b	0x36e1e4
000000000036e1a8	mov	x20, x0
000000000036e1ac	b	0x36e1e4
000000000036e1b0	mov	x20, x0
000000000036e1b4	b	0x36e1cc
000000000036e1b8	mov	x20, x0
000000000036e1bc	ldrsb	w8, [sp, #0x1f]
000000000036e1c0	tbz	w8, #0x1f, 0x36e1cc
000000000036e1c4	ldr	x0, [sp, #0x8]
000000000036e1c8	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000036e1cc	add	x8, x25, #0x10
000000000036e1d0	str	x8, [sp, #0x30]
000000000036e1d4	mov	x0, x21
000000000036e1d8	bl	__ZN16MacFileReferenceD1Ev
000000000036e1dc	add	x0, sp, #0x30
000000000036e1e0	bl	__ZN13FileInterfaceD2Ev
000000000036e1e4	ldursb	w8, [x29, #-0xc1]
000000000036e1e8	tbz	w8, #0x1f, 0x36e1f4
000000000036e1ec	ldur	x0, [x29, #-0xd8]
000000000036e1f0	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000036e1f4	sub	x8, x29, #0xc0
000000000036e1f8	stur	x8, [x29, #-0xd8]
000000000036e1fc	sub	x0, x29, #0xd8
000000000036e200	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
000000000036e204	mov	x0, x19
000000000036e208	bl	__ZN5boost6detail12shared_countD2Ev
000000000036e20c	mov	x0, x20
000000000036e210	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `ZipFile::ZipFileEntry::ReadData() const`

- **符号原名**：`__ZNK7ZipFile12ZipFileEntry8ReadDataEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：82 行

```asm
000000000036d88c	stp	x22, x21, [sp, #-0x30]!
000000000036d890	stp	x20, x19, [sp, #0x10]
000000000036d894	stp	x29, x30, [sp, #0x20]
000000000036d898	add	x29, sp, #0x20
000000000036d89c	mov	w9, #0x1020
000000000036d8a0	adrp	x16, 781 ; 0x67a000
000000000036d8a4	ldr	x16, [x16, #0xca0] ; literal pool symbol address: ___chkstk_darwin
000000000036d8a8	blr	x16
000000000036d8ac	sub	sp, sp, #0x1, lsl #12
000000000036d8b0	sub	sp, sp, #0x20
000000000036d8b4	mov	x20, x0
000000000036d8b8	mov	x19, x8
000000000036d8bc	adrp	x8, 781 ; 0x67a000
000000000036d8c0	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
000000000036d8c4	ldr	x8, [x8]
000000000036d8c8	stur	x8, [x29, #-0x28]
000000000036d8cc	add	x0, sp, #0x18
000000000036d8d0	mov	w1, #0x1000
000000000036d8d4	bl	0x575b84 ; symbol stub for: _bzero
000000000036d8d8	ldr	x0, [x20]
000000000036d8dc	add	x1, sp, #0x18
000000000036d8e0	mov	w2, #0x1000
000000000036d8e4	bl	_unzReadCurrentFile
000000000036d8e8	tbnz	w0, #0x1f, 0x36d948
000000000036d8ec	cbnz	w0, 0x36d8f8
000000000036d8f0	mov	w8, #0x1
000000000036d8f4	strb	w8, [x20, #0x21]
000000000036d8f8	mov	w3, w0
000000000036d8fc	add	x8, sp, #0x18
000000000036d900	add	x2, x8, w0, uxtw
000000000036d904	stp	xzr, xzr, [x19]
000000000036d908	str	xzr, [x19, #0x10]
000000000036d90c	add	x1, sp, #0x18
000000000036d910	mov	x0, x19
000000000036d914	bl	__ZNSt3__16vectorIcNS_9allocatorIcEEE16__init_with_sizeB8ue170006IPcS5_EEvT_T0_m
000000000036d918	ldur	x8, [x29, #-0x28]
000000000036d91c	adrp	x9, 781 ; 0x67a000
000000000036d920	ldr	x9, [x9, #0xd70] ; literal pool symbol address: ___stack_chk_guard
000000000036d924	ldr	x9, [x9]
000000000036d928	cmp	x9, x8
000000000036d92c	b.ne	0x36d998
000000000036d930	add	sp, sp, #0x1, lsl #12
000000000036d934	add	sp, sp, #0x20
000000000036d938	ldp	x29, x30, [sp, #0x20]
000000000036d93c	ldp	x20, x19, [sp, #0x10]
000000000036d940	ldp	x22, x21, [sp], #0x30
000000000036d944	ret
000000000036d948	mov	w0, #0x10
000000000036d94c	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
000000000036d950	mov	x19, x0
000000000036d954	add	x1, x20, #0x8
000000000036d958	adrp	x0, 705 ; 0x62e000
000000000036d95c	add	x0, x0, #0x6c2 ; literal pool for: "Cannot extract file: "
000000000036d960	mov	x8, sp
000000000036d964	bl	0x575914 ; symbol stub for: __ZNSt3__1plIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_12basic_stringIT_T0_T1_EEPKS6_RKS9_
000000000036d968	mov	w21, #0x1
000000000036d96c	mov	x1, sp
000000000036d970	mov	x0, x19
000000000036d974	bl	0x5753f8 ; symbol stub for: __ZNSt13runtime_errorC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000036d978	mov	w21, #0x0
000000000036d97c	adrp	x1, 781 ; 0x67a000
000000000036d980	ldr	x1, [x1, #0x968] ; literal pool symbol address: __ZTISt13runtime_error
000000000036d984	adrp	x2, 781 ; 0x67a000
000000000036d988	ldr	x2, [x2, #0x2e8] ; literal pool symbol address: __ZNSt13runtime_errorD1Ev
000000000036d98c	mov	x0, x19
000000000036d990	bl	0x575a58 ; symbol stub for: ___cxa_throw
000000000036d994	brk	#0x1
000000000036d998	bl	0x575ac4 ; symbol stub for: ___stack_chk_fail
000000000036d99c	mov	x20, x0
000000000036d9a0	ldrsb	w8, [sp, #0x17]
000000000036d9a4	tbz	w8, #0x1f, 0x36d9b8
000000000036d9a8	ldr	x0, [sp]
000000000036d9ac	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000036d9b0	tbnz	w21, #0x0, 0x36d9c4
000000000036d9b4	b	0x36d9cc
000000000036d9b8	cbnz	w21, 0x36d9c4
000000000036d9bc	b	0x36d9cc
000000000036d9c0	mov	x20, x0
000000000036d9c4	mov	x0, x19
000000000036d9c8	bl	0x575a10 ; symbol stub for: ___cxa_free_exception
000000000036d9cc	mov	x0, x20
000000000036d9d0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `ZipFile::ZipFile(boost::shared_ptr<MacFileReference> const&)`

- **符号原名**：`__ZN7ZipFileC2ERKN5boost10shared_ptrI16MacFileReferenceEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：63 行

```asm
000000000036d9dc	sub	sp, sp, #0x60
000000000036d9e0	stp	x24, x23, [sp, #0x20]
000000000036d9e4	stp	x22, x21, [sp, #0x30]
000000000036d9e8	stp	x20, x19, [sp, #0x40]
000000000036d9ec	stp	x29, x30, [sp, #0x50]
000000000036d9f0	add	x29, sp, #0x50
000000000036d9f4	mov	x20, x0
000000000036d9f8	ldr	x0, [x1]
000000000036d9fc	str	x0, [x20]
000000000036da00	ldr	x8, [x1, #0x8]
000000000036da04	mov	x19, x20
000000000036da08	str	x8, [x19, #0x8]!
000000000036da0c	cbz	x8, 0x36da20
000000000036da10	add	x8, x8, #0x8
000000000036da14	mov	w9, #0x1
000000000036da18	ldadd	w9, w8, [x8]
000000000036da1c	ldr	x0, [x20]
000000000036da20	mov	x22, x20
000000000036da24	str	xzr, [x22, #0x10]!
000000000036da28	mov	x21, x22
000000000036da2c	str	xzr, [x21, #0x8]!
000000000036da30	strb	wzr, [x22, #0x18]
000000000036da34	str	xzr, [x22, #0x10]
000000000036da38	ldr	x8, [x0]
000000000036da3c	ldr	x9, [x8, #0x18]
000000000036da40	add	x23, sp, #0x8
000000000036da44	add	x8, sp, #0x8
000000000036da48	blr	x9
000000000036da4c	ldrsb	w8, [sp, #0x1f]
000000000036da50	ldr	x9, [sp, #0x8]
000000000036da54	cmp	w8, #0x0
000000000036da58	csel	x0, x9, x23, lt
000000000036da5c	mov	x1, #0x0
000000000036da60	bl	_unzOpen2_64
000000000036da64	str	x0, [x22]
000000000036da68	cbz	x0, 0x36da80
000000000036da6c	mov	x1, x21
000000000036da70	bl	_unzGetGlobalInfo
000000000036da74	cbnz	w0, 0x36da80
000000000036da78	mov	w8, #0x1
000000000036da7c	strb	w8, [x20, #0x28]
000000000036da80	ldrsb	w8, [sp, #0x1f]
000000000036da84	tbz	w8, #0x1f, 0x36da90
000000000036da88	ldr	x0, [sp, #0x8]
000000000036da8c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000036da90	mov	x0, x20
000000000036da94	ldp	x29, x30, [sp, #0x50]
000000000036da98	ldp	x20, x19, [sp, #0x40]
000000000036da9c	ldp	x22, x21, [sp, #0x30]
000000000036daa0	ldp	x24, x23, [sp, #0x20]
000000000036daa4	add	sp, sp, #0x60
000000000036daa8	ret
000000000036daac	mov	x20, x0
000000000036dab0	b	0x36dac8
000000000036dab4	mov	x20, x0
000000000036dab8	ldrsb	w8, [sp, #0x1f]
000000000036dabc	tbz	w8, #0x1f, 0x36dac8
000000000036dac0	ldr	x0, [sp, #0x8]
000000000036dac4	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000036dac8	mov	x0, x19
000000000036dacc	bl	__ZN5boost6detail12shared_countD2Ev
000000000036dad0	mov	x0, x20
000000000036dad4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `ZipFile::ZipFileEntry::Open()`

- **符号原名**：`__ZN7ZipFile12ZipFileEntry4OpenEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：48 行

```asm
000000000036d7cc	sub	sp, sp, #0x50
000000000036d7d0	stp	x22, x21, [sp, #0x20]
000000000036d7d4	stp	x20, x19, [sp, #0x30]
000000000036d7d8	stp	x29, x30, [sp, #0x40]
000000000036d7dc	add	x29, sp, #0x40
000000000036d7e0	mov	x20, x0
000000000036d7e4	ldr	x0, [x0]
000000000036d7e8	bl	_unzOpenCurrentFile
000000000036d7ec	cbnz	w0, 0x36d804
000000000036d7f0	ldp	x29, x30, [sp, #0x40]
000000000036d7f4	ldp	x20, x19, [sp, #0x30]
000000000036d7f8	ldp	x22, x21, [sp, #0x20]
000000000036d7fc	add	sp, sp, #0x50
000000000036d800	ret
000000000036d804	mov	w0, #0x10
000000000036d808	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
000000000036d80c	mov	x19, x0
000000000036d810	add	x1, x20, #0x8
000000000036d814	adrp	x0, 705 ; 0x62e000
000000000036d818	add	x0, x0, #0x6c2 ; literal pool for: "Cannot extract file: "
000000000036d81c	add	x8, sp, #0x8
000000000036d820	bl	0x575914 ; symbol stub for: __ZNSt3__1plIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_12basic_stringIT_T0_T1_EEPKS6_RKS9_
000000000036d824	mov	w21, #0x1
000000000036d828	add	x1, sp, #0x8
000000000036d82c	mov	x0, x19
000000000036d830	bl	0x5753f8 ; symbol stub for: __ZNSt13runtime_errorC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000036d834	mov	w21, #0x0
000000000036d838	adrp	x1, 781 ; 0x67a000
000000000036d83c	ldr	x1, [x1, #0x968] ; literal pool symbol address: __ZTISt13runtime_error
000000000036d840	adrp	x2, 781 ; 0x67a000
000000000036d844	ldr	x2, [x2, #0x2e8] ; literal pool symbol address: __ZNSt13runtime_errorD1Ev
000000000036d848	mov	x0, x19
000000000036d84c	bl	0x575a58 ; symbol stub for: ___cxa_throw
000000000036d850	brk	#0x1
000000000036d854	mov	x20, x0
000000000036d858	ldrsb	w8, [sp, #0x1f]
000000000036d85c	tbz	w8, #0x1f, 0x36d870
000000000036d860	ldr	x0, [sp, #0x8]
000000000036d864	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000036d868	tbnz	w21, #0x0, 0x36d87c
000000000036d86c	b	0x36d884
000000000036d870	cbnz	w21, 0x36d87c
000000000036d874	b	0x36d884
000000000036d878	mov	x20, x0
000000000036d87c	mov	x0, x19
000000000036d880	bl	0x575a10 ; symbol stub for: ___cxa_free_exception
000000000036d884	mov	x0, x20
000000000036d888	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `ZipFile::ZipFileEntry::Initialize()`

- **符号原名**：`__ZN7ZipFile12ZipFileEntry10InitializeEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：44 行

```asm
000000000036d620	stp	x20, x19, [sp, #-0x20]!
000000000036d624	stp	x29, x30, [sp, #0x10]
000000000036d628	add	x29, sp, #0x10
000000000036d62c	mov	w9, #0x1090
000000000036d630	adrp	x16, 781 ; 0x67a000
000000000036d634	ldr	x16, [x16, #0xca0] ; literal pool symbol address: ___chkstk_darwin
000000000036d638	blr	x16
000000000036d63c	sub	sp, sp, #0x1, lsl #12
000000000036d640	sub	sp, sp, #0x90
000000000036d644	mov	x19, x0
000000000036d648	adrp	x8, 781 ; 0x67a000
000000000036d64c	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
000000000036d650	ldr	x8, [x8]
000000000036d654	stur	x8, [x29, #-0x18]
000000000036d658	add	x0, sp, #0x88
000000000036d65c	mov	w1, #0x1000
000000000036d660	bl	0x575b84 ; symbol stub for: _bzero
000000000036d664	ldr	x0, [x19]
000000000036d668	mov	x1, sp
000000000036d66c	add	x2, sp, #0x88
000000000036d670	mov	w3, #0x1000
000000000036d674	mov	x4, #0x0
000000000036d678	mov	x5, #0x0
000000000036d67c	mov	x6, #0x0
000000000036d680	mov	x7, #0x0
000000000036d684	bl	_unzGetCurrentFileInfo
000000000036d688	cbnz	w0, 0x36d6a0
000000000036d68c	mov	w8, #0x1
000000000036d690	strh	w8, [x19, #0x20]
000000000036d694	add	x0, x19, #0x8
000000000036d698	add	x1, sp, #0x88
000000000036d69c	bl	0x5754ac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
000000000036d6a0	ldur	x8, [x29, #-0x18]
000000000036d6a4	adrp	x9, 781 ; 0x67a000
000000000036d6a8	ldr	x9, [x9, #0xd70] ; literal pool symbol address: ___stack_chk_guard
000000000036d6ac	ldr	x9, [x9]
000000000036d6b0	cmp	x9, x8
000000000036d6b4	b.ne	0x36d6cc
000000000036d6b8	add	sp, sp, #0x1, lsl #12
000000000036d6bc	add	sp, sp, #0x90
000000000036d6c0	ldp	x29, x30, [sp, #0x10]
000000000036d6c4	ldp	x20, x19, [sp], #0x20
000000000036d6c8	ret
000000000036d6cc	bl	0x575ac4 ; symbol stub for: ___stack_chk_fail
```

### `ZipFile::ZipFileEntry::ZipFileEntry(void*)`

- **符号原名**：`__ZN7ZipFile12ZipFileEntryC2EPv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：24 行

```asm
000000000036d5c0	stp	x22, x21, [sp, #-0x30]!
000000000036d5c4	stp	x20, x19, [sp, #0x10]
000000000036d5c8	stp	x29, x30, [sp, #0x20]
000000000036d5cc	add	x29, sp, #0x20
000000000036d5d0	mov	x19, x0
000000000036d5d4	str	x1, [x0]
000000000036d5d8	mov	x21, x0
000000000036d5dc	str	xzr, [x21, #0x8]!
000000000036d5e0	stp	xzr, xzr, [x0, #0x10]
000000000036d5e4	mov	w8, #0x100
000000000036d5e8	strh	w8, [x0, #0x20]
000000000036d5ec	bl	__ZN7ZipFile12ZipFileEntry10InitializeEv
000000000036d5f0	mov	x0, x19
000000000036d5f4	ldp	x29, x30, [sp, #0x20]
000000000036d5f8	ldp	x20, x19, [sp, #0x10]
000000000036d5fc	ldp	x22, x21, [sp], #0x30
000000000036d600	ret
000000000036d604	mov	x20, x0
000000000036d608	ldrsb	w8, [x19, #0x1f]
000000000036d60c	tbz	w8, #0x1f, 0x36d618
000000000036d610	ldr	x0, [x21]
000000000036d614	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000036d618	mov	x0, x20
000000000036d61c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `ZipFile::ZipFileEntry::Close()`

- **符号原名**：`__ZN7ZipFile12ZipFileEntry5CloseEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：22 行

```asm
000000000036d718	stp	x20, x19, [sp, #-0x20]!
000000000036d71c	stp	x29, x30, [sp, #0x10]
000000000036d720	add	x29, sp, #0x10
000000000036d724	mov	x19, x0
000000000036d728	ldrb	w8, [x0, #0x20]
000000000036d72c	cbz	w8, 0x36d73c
000000000036d730	ldr	x0, [x19]
000000000036d734	bl	_unzCloseCurrentFile
000000000036d738	strb	wzr, [x19, #0x20]
000000000036d73c	mov	w8, #0x1
000000000036d740	strb	w8, [x19, #0x21]
000000000036d744	ldrsb	w8, [x19, #0x1f]
000000000036d748	tbnz	w8, #0x1f, 0x36d758
000000000036d74c	strb	wzr, [x19, #0x8]
000000000036d750	strb	wzr, [x19, #0x1f]
000000000036d754	b	0x36d764
000000000036d758	ldr	x8, [x19, #0x8]
000000000036d75c	strb	wzr, [x8]
000000000036d760	str	xzr, [x19, #0x10]
000000000036d764	ldp	x29, x30, [sp, #0x10]
000000000036d768	ldp	x20, x19, [sp], #0x20
000000000036d76c	ret
```

### `ZipFile::ZipFileEntry::IsFolder() const`

- **符号原名**：`__ZNK7ZipFile12ZipFileEntry8IsFolderEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：18 行

```asm
000000000036d77c	stp	x29, x30, [sp, #-0x10]!
000000000036d780	mov	x29, sp
000000000036d784	ldrsb	w9, [x0, #0x1f]
000000000036d788	tbnz	w9, #0x1f, 0x36d798
000000000036d78c	add	x8, x0, #0x8
000000000036d790	and	x9, x9, #0xff
000000000036d794	b	0x36d79c
000000000036d798	ldp	x8, x9, [x0, #0x8]
000000000036d79c	add	x8, x9, x8
000000000036d7a0	ldursb	w1, [x8, #-0x1]
000000000036d7a4	adrp	x0, 930 ; 0x70f000
000000000036d7a8	add	x0, x0, #0x5f0
000000000036d7ac	mov	x2, #0x0
000000000036d7b0	bl	0x5752d8 ; symbol stub for: __ZNKSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE4findEcm
000000000036d7b4	cmn	x0, #0x1
000000000036d7b8	cset	w0, ne
000000000036d7bc	ldp	x29, x30, [sp], #0x10
000000000036d7c0	ret
```

### `ZipFile::ZipFileEntry::~ZipFileEntry()`

- **符号原名**：`__ZN7ZipFile12ZipFileEntryD2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：17 行

```asm
000000000036d6d4	stp	x20, x19, [sp, #-0x20]!
000000000036d6d8	stp	x29, x30, [sp, #0x10]
000000000036d6dc	add	x29, sp, #0x10
000000000036d6e0	mov	x19, x0
000000000036d6e4	bl	__ZN7ZipFile12ZipFileEntry5CloseEv
000000000036d6e8	ldrsb	w8, [x19, #0x1f]
000000000036d6ec	tbz	w8, #0x1f, 0x36d6f8
000000000036d6f0	ldr	x0, [x19, #0x8]
000000000036d6f4	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000036d6f8	mov	x0, x19
000000000036d6fc	ldp	x29, x30, [sp, #0x10]
000000000036d700	ldp	x20, x19, [sp], #0x20
000000000036d704	ret
000000000036d708	bl	0x5759f8 ; symbol stub for: ___cxa_begin_catch
000000000036d70c	bl	0x575a04 ; symbol stub for: ___cxa_end_catch
000000000036d710	b	0x36d6e8
000000000036d714	bl	___clang_call_terminate
```

### `ZipFile::~ZipFile()`

- **符号原名**：`__ZN7ZipFileD2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：17 行

```asm
000000000036dadc	stp	x20, x19, [sp, #-0x20]!
000000000036dae0	stp	x29, x30, [sp, #0x10]
000000000036dae4	add	x29, sp, #0x10
000000000036dae8	mov	x19, x0
000000000036daec	ldr	x0, [x0, #0x10]
000000000036daf0	cbz	x0, 0x36daf8
000000000036daf4	bl	_unzClose
000000000036daf8	add	x0, x19, #0x8
000000000036dafc	bl	__ZN5boost6detail12shared_countD2Ev
000000000036db00	mov	x0, x19
000000000036db04	ldp	x29, x30, [sp, #0x10]
000000000036db08	ldp	x20, x19, [sp], #0x20
000000000036db0c	ret
000000000036db10	bl	0x5759f8 ; symbol stub for: ___cxa_begin_catch
000000000036db14	bl	0x575a04 ; symbol stub for: ___cxa_end_catch
000000000036db18	b	0x36daf8
000000000036db1c	bl	___clang_call_terminate
```

### `ZipFile::MoveToNextEntry() const`

- **符号原名**：`__ZNK7ZipFile15MoveToNextEntryEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：12 行

```asm
000000000036e974	stp	x20, x19, [sp, #-0x20]!
000000000036e978	stp	x29, x30, [sp, #0x10]
000000000036e97c	add	x29, sp, #0x10
000000000036e980	mov	x19, x0
000000000036e984	mov	x20, x8
000000000036e988	ldr	x0, [x0, #0x10]
000000000036e98c	bl	_unzGoToNextFile
000000000036e990	ldr	x1, [x19, #0x10]
000000000036e994	mov	x0, x20
000000000036e998	ldp	x29, x30, [sp, #0x10]
000000000036e99c	ldp	x20, x19, [sp], #0x20
000000000036e9a0	b	__ZN7ZipFile12ZipFileEntryC2EPv
```

