# 类反汇编规范：`FileInterface`

- **所属子系统**：`04_format_codecs`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：60

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `FileInterface::FileInterface()` | 10 | Medium |
| `FileInterface::FileInterface(boost::shared_ptr<WebDAVClientProtocol> const&)` | 15 | Medium |
| `FileInterface::FileInterface(FileInterface const&)` | 19 | Medium |
| `FileInterface::~FileInterface()` | 15 | Medium |
| `FileInterface::~FileInterface()` | 1 | Trivial/Inline |
| `FileInterface::~FileInterface()` | 1 | Trivial/Inline |
| `FileInterface::operator=(FileInterface const&)` | 23 | Medium |
| `FileInterface::operator==(FileInterface const&) const` | 5 | Medium |
| `FileInterface::operator!=(FileInterface const&) const` | 5 | Medium |
| `FileInterface::GetName() const` | 43 | Complex |
| `FileInterface::IsWebDAVLocation() const` | 4 | Trivial/Inline |
| `FileInterface::GetExtension() const` | 43 | Complex |
| `FileInterface::GetDisplayName() const` | 3 | Trivial/Inline |
| `FileInterface::GetFullPathName() const` | 43 | Complex |
| `FileInterface::GetFullPathNameForExternC() const` | 3 | Trivial/Inline |
| `FileInterface::GetDisplayPathW(bool, bool, __CFString const* const&, __CFString const* const&) const` | 3 | Trivial/Inline |
| `FileInterface::GetFileType() const` | 2 | Trivial/Inline |
| `FileInterface::SetFileType(FinderFileType)` | 21 | Medium |
| `FileInterface::GetPlatformSpecificFile()` | 8 | Medium |
| `FileInterface::TestExist() const` | 21 | Medium |
| `FileInterface::HandleFileTypeDidChange()` | 1 | Trivial/Inline |
| `FileInterface::GetFileTypeFromDisk(FinderFileType*)` | 53 | Complex |
| `FileInterface::IsStationery() const` | 7 | Medium |
| `FileInterface::TestStationery(bool*) const` | 9 | Medium |
| `FileInterface::GetWritable() const` | 2 | Trivial/Inline |
| `FileInterface::SetWritable(bool)` | 7 | Medium |
| `FileInterface::GetWebDAVClient() const` | 7 | Medium |
| `FileInterface::CanLocationSupportSafeSave() const` | 4 | Trivial/Inline |
| `FileInterface::GetSize() const` | 11 | Medium |
| `FileInterface::GetEOF(long*) const` | 27 | Medium |
| `FileInterface::SetEOF(long)` | 18 | Medium |
| `FileInterface::CreateFile(unsigned int)` | 18 | Medium |
| `FileInterface::IsOpen() const` | 2 | Trivial/Inline |
| `FileInterface::Open(unsigned int)` | 26 | Medium |
| `FileInterface::Close()` | 25 | Medium |
| `FileInterface::CloseBuffer()` | 11 | Medium |
| `FileInterface::Read(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&)` | 51 | Complex |
| `FileInterface::Read(void*, unsigned long)` | 110 | Complex |
| `FileInterface::InitBufferForRead()` | 26 | Medium |
| `FileInterface::ReadRaw(void*, unsigned long)` | 6 | Medium |
| `FileInterface::ReadUnbuffered(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&)` | 60 | Complex |
| `FileInterface::ReadAsBinary() const` | 170 | Complex |
| `FileInterface::CreateInputStream(unsigned int) const` | 29 | Medium |
| `FileInterface::CreateOutputStream(unsigned int) const` | 29 | Medium |
| `FileInterface::ReadContentFromWebDAV(void*, unsigned long)` | 40 | Complex |
| `FileInterface::Write(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 7 | Medium |
| `FileInterface::Write(void const*, unsigned long)` | 34 | Complex |
| `FileInterface::WriteBufferedToWebDAV(void const*, unsigned long)` | 44 | Complex |
| `FileInterface::WriteBufferedToFileReference(void const*, unsigned long)` | 97 | Complex |
| `FileInterface::InitBufferForWrite(unsigned long)` | 22 | Medium |
| `FileInterface::WriteToBuffer(void const*, unsigned long)` | 20 | Medium |
| `FileInterface::FlushBuffer()` | 25 | Medium |
| `FileInterface::WriteContentToWebDAV(void const*, unsigned long)` | 44 | Complex |
| `FileInterface::SetPos(long, FileSetPosMode)` | 80 | Complex |
| `FileInterface::GetPos(unsigned long*) const` | 9 | Medium |
| `FileInterface::GetUniqueNameForTemporaryFile() const` | 231 | Complex |
| `FileInterface::IsDirectory() const` | 26 | Medium |
| `FileInterface::IsReadOnly() const` | 26 | Medium |
| `FileInterface::IsWritableDirectory() const` | 74 | Complex |
| `FileInterface::IsWritableFile() const` | 55 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `FileInterface::GetUniqueNameForTemporaryFile() const`

- **符号原名**：`__ZNK13FileInterface29GetUniqueNameForTemporaryFileEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：231 行

```asm
00000000003bba0c	sub	sp, sp, #0xc0
00000000003bba10	stp	x28, x27, [sp, #0x60]
00000000003bba14	stp	x26, x25, [sp, #0x70]
00000000003bba18	stp	x24, x23, [sp, #0x80]
00000000003bba1c	stp	x22, x21, [sp, #0x90]
00000000003bba20	stp	x20, x19, [sp, #0xa0]
00000000003bba24	stp	x29, x30, [sp, #0xb0]
00000000003bba28	add	x29, sp, #0xb0
00000000003bba2c	mov	x20, x0
00000000003bba30	mov	x19, x8
00000000003bba34	adrp	x8, 703 ; 0x67a000
00000000003bba38	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
00000000003bba3c	ldr	x8, [x8]
00000000003bba40	str	x8, [sp, #0x58]
00000000003bba44	ldr	x8, [x0]
00000000003bba48	ldr	x9, [x8, #0x10]
00000000003bba4c	add	x22, sp, #0x30
00000000003bba50	add	x8, sp, #0x30
00000000003bba54	blr	x9
00000000003bba58	ldr	x0, [sp, #0x30]
00000000003bba5c	ldr	x8, [x0]
00000000003bba60	ldr	x8, [x8, #0x70]
00000000003bba64	blr	x8
00000000003bba68	mov	x21, x0
00000000003bba6c	add	x0, x22, #0x8
00000000003bba70	bl	__ZN5boost6detail12shared_countD2Ev
00000000003bba74	tbz	w21, #0x0, 0x3bbc94
00000000003bba78	mov	x0, x20
00000000003bba7c	bl	__ZNK13FileInterface11IsDirectoryEv
00000000003bba80	tbz	w0, #0x0, 0x3bbcb0
00000000003bba84	adrp	x1, 630 ; 0x631000
00000000003bba88	add	x1, x1, #0xf69 ; literal pool for: "ChemDraw-Temp"
00000000003bba8c	add	x0, sp, #0x30
00000000003bba90	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003bba94	ldrsb	w8, [sp, #0x47]
00000000003bba98	tbnz	w8, #0x1f, 0x3bbab0
00000000003bba9c	ldr	q0, [sp, #0x30]
00000000003bbaa0	str	q0, [x19]
00000000003bbaa4	ldr	x8, [sp, #0x40]
00000000003bbaa8	str	x8, [x19, #0x10]
00000000003bbaac	b	0x3bbabc
00000000003bbab0	ldp	x1, x2, [sp, #0x30]
00000000003bbab4	mov	x0, x19
00000000003bbab8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000003bbabc	mov	x8, sp
00000000003bbac0	add	x22, x8, #0x8
00000000003bbac4	add	x8, sp, #0x48
00000000003bbac8	add	x21, x8, #0x8
00000000003bbacc	add	x27, x19, #0x8
00000000003bbad0	mov	w23, #0x1
00000000003bbad4	add	x28, sp, #0x18
00000000003bbad8	mov	w26, #0x2d
00000000003bbadc	ldr	x8, [x20]
00000000003bbae0	ldr	x9, [x8, #0x10]
00000000003bbae4	add	x8, sp, #0x48
00000000003bbae8	mov	x0, x20
00000000003bbaec	blr	x9
00000000003bbaf0	ldr	x24, [sp, #0x48]
00000000003bbaf4	add	x8, sp, #0x18
00000000003bbaf8	mov	x0, x19
00000000003bbafc	bl	__ZN13FileReference25SConvertStringToUniStringERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000003bbb00	ldr	x8, [x24]
00000000003bbb04	ldr	x9, [x8, #0x88]
00000000003bbb08	mov	x8, sp
00000000003bbb0c	add	x1, sp, #0x18
00000000003bbb10	mov	x0, x24
00000000003bbb14	blr	x9
00000000003bbb18	ldr	x0, [sp]
00000000003bbb1c	ldr	x8, [x0]
00000000003bbb20	ldr	x8, [x8, #0x70]
00000000003bbb24	blr	x8
00000000003bbb28	mov	x24, x0
00000000003bbb2c	mov	x0, x22
00000000003bbb30	bl	__ZN5boost6detail12shared_countD2Ev
00000000003bbb34	ldrsb	w8, [sp, #0x2f]
00000000003bbb38	tbz	w8, #0x1f, 0x3bbb44
00000000003bbb3c	ldr	x0, [sp, #0x18]
00000000003bbb40	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003bbb44	mov	x0, x21
00000000003bbb48	bl	__ZN5boost6detail12shared_countD2Ev
00000000003bbb4c	cbz	w24, 0x3bbc4c
00000000003bbb50	ldrb	w8, [sp, #0x47]
00000000003bbb54	sxtb	w9, w8
00000000003bbb58	ldr	x10, [sp, #0x38]
00000000003bbb5c	cmp	w9, #0x0
00000000003bbb60	csel	x24, x10, x8, lt
00000000003bbb64	add	x1, x24, #0x1
00000000003bbb68	add	x0, sp, #0x18
00000000003bbb6c	mov	x2, sp
00000000003bbb70	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ENS_24__uninitialized_size_tagEmRKS4_
00000000003bbb74	ldrsb	w8, [sp, #0x2f]
00000000003bbb78	ldr	x9, [sp, #0x18]
00000000003bbb7c	cmp	w8, #0x0
00000000003bbb80	csel	x25, x9, x28, lt
00000000003bbb84	cbz	x24, 0x3bbba8
00000000003bbb88	ldrsb	w8, [sp, #0x47]
00000000003bbb8c	ldr	x9, [sp, #0x30]
00000000003bbb90	cmp	w8, #0x0
00000000003bbb94	add	x8, sp, #0x30
00000000003bbb98	csel	x1, x9, x8, lt
00000000003bbb9c	mov	x0, x25
00000000003bbba0	mov	x2, x24
00000000003bbba4	bl	0x575e9c ; symbol stub for: _memmove
00000000003bbba8	strh	w26, [x25, x24]
00000000003bbbac	mov	x8, sp
00000000003bbbb0	mov	x0, x23
00000000003bbbb4	mov	x1, #0x0
00000000003bbbb8	bl	0x5743d8 ; symbol stub for: __ZN2cs8NumToStrEiPKc
00000000003bbbbc	ldrb	w8, [sp, #0x17]
00000000003bbbc0	sxtb	w9, w8
00000000003bbbc4	ldp	x10, x11, [sp]
00000000003bbbc8	cmp	w9, #0x0
00000000003bbbcc	mov	x9, sp
00000000003bbbd0	csel	x1, x10, x9, lt
00000000003bbbd4	csel	x2, x11, x8, lt
00000000003bbbd8	add	x0, sp, #0x18
00000000003bbbdc	bl	0x575494 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000003bbbe0	ldp	x24, x8, [x0]
00000000003bbbe4	str	x8, [sp, #0x48]
00000000003bbbe8	ldur	x8, [x0, #0xf]
00000000003bbbec	stur	x8, [sp, #0x4f]
00000000003bbbf0	ldrb	w25, [x0, #0x17]
00000000003bbbf4	stp	xzr, xzr, [x0, #0x8]
00000000003bbbf8	str	xzr, [x0]
00000000003bbbfc	ldrsb	w8, [x19, #0x17]
00000000003bbc00	tbz	w8, #0x1f, 0x3bbc0c
00000000003bbc04	ldr	x0, [x19]
00000000003bbc08	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003bbc0c	str	x24, [x19]
00000000003bbc10	ldr	x8, [sp, #0x48]
00000000003bbc14	str	x8, [x27]
00000000003bbc18	ldur	x8, [sp, #0x4f]
00000000003bbc1c	stur	x8, [x27, #0x7]
00000000003bbc20	strb	w25, [x19, #0x17]
00000000003bbc24	ldrsb	w8, [sp, #0x17]
00000000003bbc28	tbz	w8, #0x1f, 0x3bbc34
00000000003bbc2c	ldr	x0, [sp]
00000000003bbc30	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003bbc34	ldrsb	w8, [sp, #0x2f]
00000000003bbc38	tbz	w8, #0x1f, 0x3bbc44
00000000003bbc3c	ldr	x0, [sp, #0x18]
00000000003bbc40	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003bbc44	add	w23, w23, #0x1
00000000003bbc48	b	0x3bbadc
00000000003bbc4c	ldrsb	w8, [sp, #0x47]
00000000003bbc50	tbz	w8, #0x1f, 0x3bbc5c
00000000003bbc54	ldr	x0, [sp, #0x30]
00000000003bbc58	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003bbc5c	ldr	x8, [sp, #0x58]
00000000003bbc60	adrp	x9, 703 ; 0x67a000
00000000003bbc64	ldr	x9, [x9, #0xd70] ; literal pool symbol address: ___stack_chk_guard
00000000003bbc68	ldr	x9, [x9]
00000000003bbc6c	cmp	x9, x8
00000000003bbc70	b.ne	0x3bbce0
00000000003bbc74	ldp	x29, x30, [sp, #0xb0]
00000000003bbc78	ldp	x20, x19, [sp, #0xa0]
00000000003bbc7c	ldp	x22, x21, [sp, #0x90]
00000000003bbc80	ldp	x24, x23, [sp, #0x80]
00000000003bbc84	ldp	x26, x25, [sp, #0x70]
00000000003bbc88	ldp	x28, x27, [sp, #0x60]
00000000003bbc8c	add	sp, sp, #0xc0
00000000003bbc90	ret
00000000003bbc94	mov	w0, #0x10
00000000003bbc98	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
00000000003bbc9c	mov	x19, x0
00000000003bbca0	adrp	x1, 630 ; 0x631000
00000000003bbca4	add	x1, x1, #0xf2d ; literal pool for: "directory doesn't exist"
00000000003bbca8	bl	0x5753ec ; symbol stub for: __ZNSt13runtime_errorC1EPKc
00000000003bbcac	b	0x3bbcc8
00000000003bbcb0	mov	w0, #0x10
00000000003bbcb4	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
00000000003bbcb8	mov	x19, x0
00000000003bbcbc	adrp	x1, 630 ; 0x631000
00000000003bbcc0	add	x1, x1, #0xf45 ; literal pool for: "can not create unique name for file"
00000000003bbcc4	bl	0x5753ec ; symbol stub for: __ZNSt13runtime_errorC1EPKc
00000000003bbcc8	adrp	x1, 703 ; 0x67a000
00000000003bbccc	ldr	x1, [x1, #0x968] ; literal pool symbol address: __ZTISt13runtime_error
00000000003bbcd0	adrp	x2, 703 ; 0x67a000
00000000003bbcd4	ldr	x2, [x2, #0x2e8] ; literal pool symbol address: __ZNSt13runtime_errorD1Ev
00000000003bbcd8	mov	x0, x19
00000000003bbcdc	bl	0x575a58 ; symbol stub for: ___cxa_throw
00000000003bbce0	bl	0x575ac4 ; symbol stub for: ___stack_chk_fail
00000000003bbce4	mov	x20, x0
00000000003bbce8	b	0x3bbd90
00000000003bbcec	b	0x3bbcf0
00000000003bbcf0	mov	x20, x0
00000000003bbcf4	mov	x0, x19
00000000003bbcf8	bl	0x575a10 ; symbol stub for: ___cxa_free_exception
00000000003bbcfc	b	0x3bbda0
00000000003bbd00	mov	x20, x0
00000000003bbd04	add	x0, x22, #0x8
00000000003bbd08	bl	__ZN5boost6detail12shared_countD2Ev
00000000003bbd0c	b	0x3bbda0
00000000003bbd10	mov	x20, x0
00000000003bbd14	ldrsb	w8, [sp, #0x17]
00000000003bbd18	tbz	w8, #0x1f, 0x3bbd2c
00000000003bbd1c	ldr	x0, [sp]
00000000003bbd20	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003bbd24	b	0x3bbd2c
00000000003bbd28	mov	x20, x0
00000000003bbd2c	ldrsb	w8, [sp, #0x2f]
00000000003bbd30	tbz	w8, #0x1f, 0x3bbd80
00000000003bbd34	ldr	x0, [sp, #0x18]
00000000003bbd38	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003bbd3c	b	0x3bbd80
00000000003bbd40	b	0x3bbd7c
00000000003bbd44	mov	x20, x0
00000000003bbd48	mov	x0, x22
00000000003bbd4c	bl	__ZN5boost6detail12shared_countD2Ev
00000000003bbd50	b	0x3bbd58
00000000003bbd54	mov	x20, x0
00000000003bbd58	ldrsb	w8, [sp, #0x2f]
00000000003bbd5c	tbz	w8, #0x1f, 0x3bbd70
00000000003bbd60	ldr	x0, [sp, #0x18]
00000000003bbd64	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003bbd68	b	0x3bbd70
00000000003bbd6c	mov	x20, x0
00000000003bbd70	mov	x0, x21
00000000003bbd74	bl	__ZN5boost6detail12shared_countD2Ev
00000000003bbd78	b	0x3bbd80
00000000003bbd7c	mov	x20, x0
00000000003bbd80	ldrsb	w8, [x19, #0x17]
00000000003bbd84	tbz	w8, #0x1f, 0x3bbd90
00000000003bbd88	ldr	x0, [x19]
00000000003bbd8c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003bbd90	ldrsb	w8, [sp, #0x47]
00000000003bbd94	tbz	w8, #0x1f, 0x3bbda0
00000000003bbd98	ldr	x0, [sp, #0x30]
00000000003bbd9c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003bbda0	mov	x0, x20
00000000003bbda4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `FileInterface::ReadAsBinary() const`

- **符号原名**：`__ZNK13FileInterface12ReadAsBinaryEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：170 行

```asm
00000000003badb8	stp	x22, x21, [sp, #-0x30]!
00000000003badbc	stp	x20, x19, [sp, #0x10]
00000000003badc0	stp	x29, x30, [sp, #0x20]
00000000003badc4	add	x29, sp, #0x20
00000000003badc8	sub	sp, sp, #0x320
00000000003badcc	mov	x20, x0
00000000003badd0	mov	x19, x8
00000000003badd4	adrp	x8, 704 ; 0x67a000
00000000003badd8	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
00000000003baddc	ldr	x8, [x8]
00000000003bade0	stur	x8, [x29, #-0x28]
00000000003bade4	ldr	x8, [x0]
00000000003bade8	ldr	x9, [x8, #0x98]
00000000003badec	add	x8, sp, #0xd8
00000000003badf0	mov	w1, #0x6
00000000003badf4	blr	x9
00000000003badf8	ldr	x8, [sp, #0x160]
00000000003badfc	cbz	x8, 0x3baf14
00000000003bae00	stp	xzr, xzr, [x19]
00000000003bae04	str	xzr, [x19, #0x10]
00000000003bae08	add	x8, sp, #0x50
00000000003bae0c	add	x0, sp, #0xd8
00000000003bae10	bl	0x5755d8 ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEE5tellgEv
00000000003bae14	ldr	x1, [sp, #0xd0]
00000000003bae18	cbz	x1, 0x3baeac
00000000003bae1c	mov	x0, x19
00000000003bae20	bl	__ZNSt3__16vectorIhNS_9allocatorIhEEE7reserveEm
00000000003bae24	add	x21, sp, #0xd8
00000000003bae28	add	x0, sp, #0xd8
00000000003bae2c	mov	x1, #0x0
00000000003bae30	mov	w2, #0x0
00000000003bae34	bl	0x5755cc ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEE5seekgExNS_8ios_base7seekdirE
00000000003bae38	ldr	x8, [sp, #0xd8]
00000000003bae3c	ldur	x8, [x8, #-0x18]
00000000003bae40	add	x8, x21, x8
00000000003bae44	ldr	w9, [x8, #0x8]
00000000003bae48	and	w9, w9, #0xffffefff
00000000003bae4c	str	w9, [x8, #0x8]
00000000003bae50	ldr	x20, [x19]
00000000003bae54	str	x21, [sp, #0x8]
00000000003bae58	add	x8, sp, #0x8
00000000003bae5c	add	x1, x8, #0x8
00000000003bae60	add	x0, sp, #0xd8
00000000003bae64	bl	__ZNSt3__1rsB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_istreamIT_T0_EES7_RS4_
00000000003bae68	ldr	x8, [x0]
00000000003bae6c	ldur	x8, [x8, #-0x18]
00000000003bae70	add	x8, x0, x8
00000000003bae74	ldrb	w8, [x8, #0x20]
00000000003bae78	mov	w9, #0x5
00000000003bae7c	tst	w8, w9
00000000003bae80	b.eq	0x3bae90
00000000003bae84	mov	x2, #0x0
00000000003bae88	str	xzr, [sp, #0x8]
00000000003bae8c	b	0x3bae94
00000000003bae90	ldr	x2, [sp, #0x8]
00000000003bae94	ldr	x3, [sp, #0x10]
00000000003bae98	mov	x0, x19
00000000003bae9c	mov	x1, x20
00000000003baea0	mov	x4, #0x0
00000000003baea4	mov	x5, #0x0
00000000003baea8	bl	__ZNSt3__16vectorIhNS_9allocatorIhEEE22__insert_with_sentinelB8ue170006INS_16istream_iteratorIhcNS_11char_traitsIcEElEES8_EENS_11__wrap_iterIPhEENS9_IPKhEET_T0_
00000000003baeac	adrp	x19, 704 ; 0x67a000
00000000003baeb0	ldr	x19, [x19, #0x9d0] ; literal pool symbol address: __ZTTNSt3__114basic_ifstreamIcNS_11char_traitsIcEEEE
00000000003baeb4	ldr	x8, [x19]
00000000003baeb8	str	x8, [sp, #0xd8]
00000000003baebc	ldr	x9, [x19, #0x18]
00000000003baec0	ldur	x8, [x8, #-0x18]
00000000003baec4	add	x20, sp, #0xd8
00000000003baec8	str	x9, [x20, x8]
00000000003baecc	add	x0, x20, #0x10
00000000003baed0	bl	0x57559c ; symbol stub for: __ZNSt3__113basic_filebufIcNS_11char_traitsIcEEED1Ev
00000000003baed4	add	x1, x19, #0x8
00000000003baed8	add	x0, sp, #0xd8
00000000003baedc	bl	0x575608 ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEED2Ev
00000000003baee0	add	x0, x20, #0x1a8
00000000003baee4	bl	0x5758e4 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
00000000003baee8	ldur	x8, [x29, #-0x28]
00000000003baeec	adrp	x9, 704 ; 0x67a000
00000000003baef0	ldr	x9, [x9, #0xd70] ; literal pool symbol address: ___stack_chk_guard
00000000003baef4	ldr	x9, [x9]
00000000003baef8	cmp	x9, x8
00000000003baefc	b.ne	0x3bafb8
00000000003baf00	add	sp, sp, #0x320
00000000003baf04	ldp	x29, x30, [sp, #0x20]
00000000003baf08	ldp	x20, x19, [sp, #0x10]
00000000003baf0c	ldp	x22, x21, [sp], #0x30
00000000003baf10	ret
00000000003baf14	mov	w0, #0x10
00000000003baf18	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
00000000003baf1c	mov	x19, x0
00000000003baf20	ldr	x8, [x20]
00000000003baf24	ldr	x9, [x8, #0x30]
00000000003baf28	add	x8, sp, #0x18
00000000003baf2c	mov	x0, x20
00000000003baf30	blr	x9
00000000003baf34	adrp	x2, 627 ; 0x62d000
00000000003baf38	add	x2, x2, #0x63 ; literal pool for: "The file \""
00000000003baf3c	add	x0, sp, #0x18
00000000003baf40	mov	x1, #0x0
00000000003baf44	bl	0x5754dc ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6insertEmPKc
00000000003baf48	ldr	q0, [x0]
00000000003baf4c	ldr	x8, [x0, #0x10]
00000000003baf50	str	x8, [sp, #0x40]
00000000003baf54	str	q0, [sp, #0x30]
00000000003baf58	stp	xzr, xzr, [x0, #0x8]
00000000003baf5c	str	xzr, [x0]
00000000003baf60	adrp	x1, 631 ; 0x631000
00000000003baf64	add	x1, x1, #0xf17 ; literal pool for: "\" could not be opened"
00000000003baf68	add	x0, sp, #0x30
00000000003baf6c	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000003baf70	ldr	q0, [x0]
00000000003baf74	ldr	x8, [x0, #0x10]
00000000003baf78	str	x8, [sp, #0x60]
00000000003baf7c	str	q0, [sp, #0x50]
00000000003baf80	stp	xzr, xzr, [x0, #0x8]
00000000003baf84	str	xzr, [x0]
00000000003baf88	mov	w21, #0x1
00000000003baf8c	add	x1, sp, #0x50
00000000003baf90	mov	x0, x19
00000000003baf94	bl	0x5753f8 ; symbol stub for: __ZNSt13runtime_errorC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000003baf98	mov	w21, #0x0
00000000003baf9c	adrp	x1, 704 ; 0x67a000
00000000003bafa0	ldr	x1, [x1, #0x968] ; literal pool symbol address: __ZTISt13runtime_error
00000000003bafa4	adrp	x2, 704 ; 0x67a000
00000000003bafa8	ldr	x2, [x2, #0x2e8] ; literal pool symbol address: __ZNSt13runtime_errorD1Ev
00000000003bafac	mov	x0, x19
00000000003bafb0	bl	0x575a58 ; symbol stub for: ___cxa_throw
00000000003bafb4	brk	#0x1
00000000003bafb8	bl	0x575ac4 ; symbol stub for: ___stack_chk_fail
00000000003bafbc	mov	x20, x0
00000000003bafc0	ldrsb	w8, [sp, #0x67]
00000000003bafc4	tbz	w8, #0x1f, 0x3bafdc
00000000003bafc8	ldr	x0, [sp, #0x50]
00000000003bafcc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003bafd0	b	0x3bafdc
00000000003bafd4	mov	x20, x0
00000000003bafd8	mov	w21, #0x1
00000000003bafdc	ldrsb	w8, [sp, #0x47]
00000000003bafe0	tbz	w8, #0x1f, 0x3bafec
00000000003bafe4	ldr	x0, [sp, #0x30]
00000000003bafe8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003bafec	ldrsb	w8, [sp, #0x2f]
00000000003baff0	tbz	w8, #0x1f, 0x3bb004
00000000003baff4	ldr	x0, [sp, #0x18]
00000000003baff8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003baffc	tbnz	w21, #0x0, 0x3bb028
00000000003bb000	b	0x3bb050
00000000003bb004	cbnz	w21, 0x3bb028
00000000003bb008	b	0x3bb050
00000000003bb00c	mov	x20, x0
00000000003bb010	ldrsb	w8, [sp, #0x2f]
00000000003bb014	tbz	w8, #0x1f, 0x3bb028
00000000003bb018	ldr	x0, [sp, #0x18]
00000000003bb01c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003bb020	b	0x3bb028
00000000003bb024	mov	x20, x0
00000000003bb028	mov	x0, x19
00000000003bb02c	bl	0x575a10 ; symbol stub for: ___cxa_free_exception
00000000003bb030	b	0x3bb050
00000000003bb034	b	0x3bb03c
00000000003bb038	b	0x3bb03c
00000000003bb03c	mov	x20, x0
00000000003bb040	ldr	x0, [x19]
00000000003bb044	cbz	x0, 0x3bb050
00000000003bb048	str	x0, [x19, #0x8]
00000000003bb04c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003bb050	add	x0, sp, #0xd8
00000000003bb054	bl	__ZNSt3__114basic_ifstreamIcNS_11char_traitsIcEEED1Ev
00000000003bb058	mov	x0, x20
00000000003bb05c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `FileInterface::Read(void*, unsigned long)`

- **符号原名**：`__ZN13FileInterface4ReadEPvm`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：110 行

```asm
00000000003ba998	stp	x22, x21, [sp, #-0x30]!
00000000003ba99c	stp	x20, x19, [sp, #0x10]
00000000003ba9a0	stp	x29, x30, [sp, #0x20]
00000000003ba9a4	add	x29, sp, #0x20
00000000003ba9a8	mov	x20, x2
00000000003ba9ac	mov	x21, x1
00000000003ba9b0	mov	x19, x0
00000000003ba9b4	ldr	x8, [x0, #0x10]
00000000003ba9b8	cbz	x8, 0x3ba9d8
00000000003ba9bc	ldrb	w8, [x19, #0xe]
00000000003ba9c0	cbz	w8, 0x3ba9e0
00000000003ba9c4	mov	x0, x19
00000000003ba9c8	bl	__ZN13FileInterface11FlushBufferEv
00000000003ba9cc	ldr	x0, [x19, #0x10]
00000000003ba9d0	bl	0x575d4c ; symbol stub for: _free
00000000003ba9d4	str	xzr, [x19, #0x10]
00000000003ba9d8	mov	x0, x19
00000000003ba9dc	bl	__ZN13FileInterface17InitBufferForReadEv
00000000003ba9e0	ldp	x10, x9, [x19, #0x28]
00000000003ba9e4	add	x8, x10, x20
00000000003ba9e8	cmp	x8, x9
00000000003ba9ec	b.ls	0x3ba9fc
00000000003ba9f0	str	x9, [x19, #0x28]
00000000003ba9f4	mov	w0, #0xffd9
00000000003ba9f8	b	0x3bab3c
00000000003ba9fc	ldp	x11, x2, [x19, #0x18]
00000000003baa00	add	x8, x11, x20
00000000003baa04	cmp	x8, x2
00000000003baa08	b.ls	0x3baa88
00000000003baa0c	subs	x8, x2, x11
00000000003baa10	b.ls	0x3baa4c
00000000003baa14	ldr	x9, [x19, #0x10]
00000000003baa18	add	x1, x9, x11
00000000003baa1c	mov	x0, x21
00000000003baa20	mov	x2, x8
00000000003baa24	bl	0x575e90 ; symbol stub for: _memcpy
00000000003baa28	ldp	x8, x2, [x19, #0x18]
00000000003baa2c	ldp	x10, x9, [x19, #0x28]
00000000003baa30	sub	x11, x2, x8
00000000003baa34	add	x10, x11, x10
00000000003baa38	str	x10, [x19, #0x28]
00000000003baa3c	sub	x11, x20, x2
00000000003baa40	add	x20, x11, x8
00000000003baa44	add	x11, x21, x2
00000000003baa48	sub	x21, x11, x8
00000000003baa4c	sub	x8, x9, x10
00000000003baa50	cmp	x2, x8
00000000003baa54	b.ls	0x3baa60
00000000003baa58	str	x8, [x19, #0x20]
00000000003baa5c	mov	x2, x8
00000000003baa60	cmp	x20, x2
00000000003baa64	b.ls	0x3baabc
00000000003baa68	ldr	x8, [x19, #0x38]
00000000003baa6c	cbz	x8, 0x3baad8
00000000003baa70	mov	x0, x19
00000000003baa74	mov	x1, x21
00000000003baa78	mov	x2, x20
00000000003baa7c	bl	__ZN13FileInterface21ReadContentFromWebDAVEPvm
00000000003baa80	cbnz	w0, 0x3bab3c
00000000003baa84	b	0x3baaf4
00000000003baa88	ldr	x8, [x19, #0x10]
00000000003baa8c	add	x1, x8, x11
00000000003baa90	mov	x0, x21
00000000003baa94	mov	x2, x20
00000000003baa98	bl	0x575e90 ; symbol stub for: _memcpy
00000000003baa9c	mov	w0, #0x0
00000000003baaa0	ldr	x8, [x19, #0x28]
00000000003baaa4	add	x8, x8, x20
00000000003baaa8	str	x8, [x19, #0x28]
00000000003baaac	ldr	x8, [x19, #0x18]
00000000003baab0	add	x8, x8, x20
00000000003baab4	str	x8, [x19, #0x18]
00000000003baab8	b	0x3bab3c
00000000003baabc	ldr	x1, [x19, #0x10]
00000000003baac0	ldr	x8, [x19, #0x38]
00000000003baac4	cbz	x8, 0x3bab04
00000000003baac8	mov	x0, x19
00000000003baacc	bl	__ZN13FileInterface21ReadContentFromWebDAVEPvm
00000000003baad0	cbnz	w0, 0x3bab3c
00000000003baad4	b	0x3bab18
00000000003baad8	ldr	x8, [x19]
00000000003baadc	ldr	x8, [x8, #0xe8]
00000000003baae0	mov	x0, x19
00000000003baae4	mov	x1, x21
00000000003baae8	mov	x2, x20
00000000003baaec	blr	x8
00000000003baaf0	cbnz	w0, 0x3bab3c
00000000003baaf4	ldp	x8, x9, [x19, #0x20]
00000000003baaf8	str	x8, [x19, #0x18]
00000000003baafc	add	x8, x9, x20
00000000003bab00	b	0x3bab38
00000000003bab04	ldr	x8, [x19]
00000000003bab08	ldr	x8, [x8, #0xe8]
00000000003bab0c	mov	x0, x19
00000000003bab10	blr	x8
00000000003bab14	cbnz	w0, 0x3bab3c
00000000003bab18	ldr	x1, [x19, #0x10]
00000000003bab1c	mov	x0, x21
00000000003bab20	mov	x2, x20
00000000003bab24	bl	0x575e90 ; symbol stub for: _memcpy
00000000003bab28	mov	w0, #0x0
00000000003bab2c	str	x20, [x19, #0x18]
00000000003bab30	ldr	x8, [x19, #0x28]
00000000003bab34	add	x8, x8, x20
00000000003bab38	str	x8, [x19, #0x28]
00000000003bab3c	sxth	w0, w0
00000000003bab40	ldp	x29, x30, [sp, #0x20]
00000000003bab44	ldp	x20, x19, [sp, #0x10]
00000000003bab48	ldp	x22, x21, [sp], #0x30
00000000003bab4c	ret
```

### `FileInterface::WriteBufferedToFileReference(void const*, unsigned long)`

- **符号原名**：`__ZN13FileInterface28WriteBufferedToFileReferenceEPKvm`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：97 行

```asm
00000000003bb568	stp	x22, x21, [sp, #-0x30]!
00000000003bb56c	stp	x20, x19, [sp, #0x10]
00000000003bb570	stp	x29, x30, [sp, #0x20]
00000000003bb574	add	x29, sp, #0x20
00000000003bb578	mov	x20, x2
00000000003bb57c	mov	x21, x1
00000000003bb580	mov	x19, x0
00000000003bb584	ldr	x8, [x0, #0x10]
00000000003bb588	cbnz	x8, 0x3bb598
00000000003bb58c	mov	x0, x19
00000000003bb590	mov	w1, #0x1000
00000000003bb594	bl	__ZN13FileInterface18InitBufferForWriteEm
00000000003bb598	ldp	x8, x9, [x19, #0x18]
00000000003bb59c	sub	x22, x9, x8
00000000003bb5a0	cmp	x22, x20
00000000003bb5a4	b.hs	0x3bb5f8
00000000003bb5a8	cmp	x9, x20
00000000003bb5ac	b.hs	0x3bb650
00000000003bb5b0	mov	x0, x19
00000000003bb5b4	bl	__ZN13FileInterface11FlushBufferEv
00000000003bb5b8	cbnz	w0, 0x3bb6dc
00000000003bb5bc	ldp	x8, x9, [x19, #0x28]
00000000003bb5c0	add	x8, x8, x20
00000000003bb5c4	cmp	x8, x9
00000000003bb5c8	str	x8, [x19, #0x28]
00000000003bb5cc	b.ls	0x3bb5d4
00000000003bb5d0	str	x8, [x19, #0x30]
00000000003bb5d4	ldr	x8, [x19]
00000000003bb5d8	ldr	x3, [x8, #0xe0]
00000000003bb5dc	mov	x0, x19
00000000003bb5e0	mov	x1, x21
00000000003bb5e4	mov	x2, x20
00000000003bb5e8	ldp	x29, x30, [sp, #0x20]
00000000003bb5ec	ldp	x20, x19, [sp, #0x10]
00000000003bb5f0	ldp	x22, x21, [sp], #0x30
00000000003bb5f4	br	x3
00000000003bb5f8	ldr	x9, [x19, #0x10]
00000000003bb5fc	add	x0, x9, x8
00000000003bb600	mov	x1, x21
00000000003bb604	mov	x2, x20
00000000003bb608	bl	0x575e90 ; symbol stub for: _memcpy
00000000003bb60c	ldp	x8, x10, [x19, #0x28]
00000000003bb610	add	x9, x8, x20
00000000003bb614	cmp	x9, x10
00000000003bb618	str	x9, [x19, #0x28]
00000000003bb61c	ldr	x8, [x19, #0x18]
00000000003bb620	add	x8, x8, x20
00000000003bb624	str	x8, [x19, #0x18]
00000000003bb628	b.ls	0x3bb630
00000000003bb62c	str	x9, [x19, #0x30]
00000000003bb630	ldr	x9, [x19, #0x20]
00000000003bb634	cmp	x8, x9
00000000003bb638	b.ne	0x3bb6d8
00000000003bb63c	mov	x0, x19
00000000003bb640	ldp	x29, x30, [sp, #0x20]
00000000003bb644	ldp	x20, x19, [sp, #0x10]
00000000003bb648	ldp	x22, x21, [sp], #0x30
00000000003bb64c	b	__ZN13FileInterface11FlushBufferEv
00000000003bb650	ldr	x9, [x19, #0x10]
00000000003bb654	add	x0, x9, x8
00000000003bb658	mov	x1, x21
00000000003bb65c	mov	x2, x22
00000000003bb660	bl	0x575e90 ; symbol stub for: _memcpy
00000000003bb664	ldp	x8, x9, [x19, #0x28]
00000000003bb668	add	x8, x8, x22
00000000003bb66c	cmp	x8, x9
00000000003bb670	str	x8, [x19, #0x28]
00000000003bb674	ldr	x9, [x19, #0x18]
00000000003bb678	add	x9, x9, x22
00000000003bb67c	str	x9, [x19, #0x18]
00000000003bb680	b.ls	0x3bb688
00000000003bb684	str	x8, [x19, #0x30]
00000000003bb688	mov	x0, x19
00000000003bb68c	bl	__ZN13FileInterface11FlushBufferEv
00000000003bb690	cbnz	w0, 0x3bb6dc
00000000003bb694	add	x1, x21, x22
00000000003bb698	sub	x20, x20, x22
00000000003bb69c	ldp	x8, x9, [x19, #0x10]
00000000003bb6a0	add	x0, x8, x9
00000000003bb6a4	mov	x2, x20
00000000003bb6a8	bl	0x575e90 ; symbol stub for: _memcpy
00000000003bb6ac	ldp	x8, x9, [x19, #0x28]
00000000003bb6b0	add	x8, x8, x20
00000000003bb6b4	cmp	x8, x9
00000000003bb6b8	str	x8, [x19, #0x28]
00000000003bb6bc	ldr	x9, [x19, #0x18]
00000000003bb6c0	add	x9, x9, x20
00000000003bb6c4	str	x9, [x19, #0x18]
00000000003bb6c8	b.ls	0x3bb6d8
00000000003bb6cc	mov	w0, #0x0
00000000003bb6d0	str	x8, [x19, #0x30]
00000000003bb6d4	b	0x3bb6dc
00000000003bb6d8	mov	w0, #0x0
00000000003bb6dc	ldp	x29, x30, [sp, #0x20]
00000000003bb6e0	ldp	x20, x19, [sp, #0x10]
00000000003bb6e4	ldp	x22, x21, [sp], #0x30
00000000003bb6e8	ret
```

### `FileInterface::SetPos(long, FileSetPosMode)`

- **符号原名**：`__ZN13FileInterface6SetPosEl14FileSetPosMode`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：80 行

```asm
00000000003bb8a8	stp	x20, x19, [sp, #-0x20]!
00000000003bb8ac	stp	x29, x30, [sp, #0x10]
00000000003bb8b0	add	x29, sp, #0x10
00000000003bb8b4	ldrb	w8, [x0, #0xc]
00000000003bb8b8	cbz	w8, 0x3bb8e0
00000000003bb8bc	mov	x20, x1
00000000003bb8c0	mov	x19, x0
00000000003bb8c4	cmp	w2, #0x2
00000000003bb8c8	b.eq	0x3bb8e8
00000000003bb8cc	cmp	w2, #0x1
00000000003bb8d0	b.eq	0x3bb8f4
00000000003bb8d4	cbnz	w2, 0x3bb900
00000000003bb8d8	tbz	x20, #0x3f, 0x3bb92c
00000000003bb8dc	b	0x3bb920
00000000003bb8e0	mov	w0, #0xffda
00000000003bb8e4	b	0x3bb9b4
00000000003bb8e8	tbnz	x20, #0x3f, 0x3bb908
00000000003bb8ec	ldr	x8, [x19, #0x30]
00000000003bb8f0	b	0x3bb928
00000000003bb8f4	tbnz	x20, #0x3f, 0x3bb910
00000000003bb8f8	ldr	x8, [x19, #0x28]
00000000003bb8fc	b	0x3bb928
00000000003bb900	mov	x20, #-0x1
00000000003bb904	b	0x3bb92c
00000000003bb908	ldr	x8, [x19, #0x30]
00000000003bb90c	b	0x3bb914
00000000003bb910	ldr	x8, [x19, #0x28]
00000000003bb914	neg	x9, x20
00000000003bb918	cmp	x8, x9
00000000003bb91c	b.hs	0x3bb928
00000000003bb920	mov	w0, #0xffce
00000000003bb924	b	0x3bb9b4
00000000003bb928	add	x20, x8, x20
00000000003bb92c	ldr	x9, [x19, #0x30]
00000000003bb930	ldrb	w8, [x19, #0xd]
00000000003bb934	cmp	x20, x9
00000000003bb938	b.ls	0x3bb948
00000000003bb93c	cbnz	w8, 0x3bb94c
00000000003bb940	mov	w0, #0xffd9
00000000003bb944	b	0x3bb9b4
00000000003bb948	cbz	w8, 0x3bb988
00000000003bb94c	mov	x0, x19
00000000003bb950	bl	__ZN13FileInterface11FlushBufferEv
00000000003bb954	cbnz	w0, 0x3bb9b4
00000000003bb958	str	x20, [x19, #0x28]
00000000003bb95c	ldr	x8, [x19]
00000000003bb960	ldr	x8, [x8, #0xf8]
00000000003bb964	mov	x0, x19
00000000003bb968	mov	x1, x20
00000000003bb96c	mov	w2, #0x0
00000000003bb970	blr	x8
00000000003bb974	ldr	x8, [x19, #0x30]
00000000003bb978	cmp	x20, x8
00000000003bb97c	b.ls	0x3bb9b4
00000000003bb980	str	x20, [x19, #0x30]
00000000003bb984	b	0x3bb9b4
00000000003bb988	ldp	x8, x9, [x19, #0x20]
00000000003bb98c	ldr	x10, [x19, #0x18]
00000000003bb990	str	x20, [x19, #0x28]
00000000003bb994	sub	x10, x9, x10
00000000003bb998	subs	x9, x20, x10
00000000003bb99c	b.lo	0x3bb9c4
00000000003bb9a0	add	x10, x10, x8
00000000003bb9a4	cmp	x20, x10
00000000003bb9a8	b.hi	0x3bb9c4
00000000003bb9ac	mov	w0, #0x0
00000000003bb9b0	str	x9, [x19, #0x18]
00000000003bb9b4	sxth	w0, w0
00000000003bb9b8	ldp	x29, x30, [sp, #0x10]
00000000003bb9bc	ldp	x20, x19, [sp], #0x20
00000000003bb9c0	ret
00000000003bb9c4	str	x8, [x19, #0x18]
00000000003bb9c8	ldr	x8, [x19]
00000000003bb9cc	ldr	x3, [x8, #0xf8]
00000000003bb9d0	mov	x0, x19
00000000003bb9d4	mov	x1, x20
00000000003bb9d8	mov	w2, #0x0
00000000003bb9dc	ldp	x29, x30, [sp, #0x10]
00000000003bb9e0	ldp	x20, x19, [sp], #0x20
00000000003bb9e4	br	x3
```

### `FileInterface::IsWritableDirectory() const`

- **符号原名**：`__ZNK13FileInterface19IsWritableDirectoryEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：74 行

```asm
00000000003bbe78	sub	sp, sp, #0x40
00000000003bbe7c	stp	x20, x19, [sp, #0x20]
00000000003bbe80	stp	x29, x30, [sp, #0x30]
00000000003bbe84	add	x29, sp, #0x30
00000000003bbe88	mov	x19, x0
00000000003bbe8c	ldr	x8, [x0]
00000000003bbe90	ldr	x9, [x8, #0x10]
00000000003bbe94	add	x20, sp, #0x10
00000000003bbe98	add	x8, sp, #0x10
00000000003bbe9c	blr	x9
00000000003bbea0	ldr	x8, [sp, #0x10]
00000000003bbea4	cbz	x8, 0x3bbf30
00000000003bbea8	ldr	x8, [x19]
00000000003bbeac	ldr	x9, [x8, #0x10]
00000000003bbeb0	mov	x8, sp
00000000003bbeb4	mov	x0, x19
00000000003bbeb8	blr	x9
00000000003bbebc	ldr	x0, [sp]
00000000003bbec0	ldr	x8, [x0]
00000000003bbec4	ldr	x8, [x8, #0x70]
00000000003bbec8	blr	x8
00000000003bbecc	cbz	w0, 0x3bbf38
00000000003bbed0	mov	x0, x19
00000000003bbed4	bl	__ZNK13FileInterface11IsDirectoryEv
00000000003bbed8	mov	x20, x0
00000000003bbedc	mov	x8, sp
00000000003bbee0	add	x0, x8, #0x8
00000000003bbee4	bl	__ZN5boost6detail12shared_countD2Ev
00000000003bbee8	add	x8, sp, #0x10
00000000003bbeec	add	x0, x8, #0x8
00000000003bbef0	bl	__ZN5boost6detail12shared_countD2Ev
00000000003bbef4	tbz	w20, #0x0, 0x3bbf50
00000000003bbef8	ldr	x8, [x19]
00000000003bbefc	ldr	x9, [x8, #0x10]
00000000003bbf00	add	x20, sp, #0x10
00000000003bbf04	add	x8, sp, #0x10
00000000003bbf08	mov	x0, x19
00000000003bbf0c	blr	x9
00000000003bbf10	ldr	x0, [sp, #0x10]
00000000003bbf14	ldr	x8, [x0]
00000000003bbf18	ldr	x8, [x8, #0x78]
00000000003bbf1c	blr	x8
00000000003bbf20	eor	w19, w0, #0x1
00000000003bbf24	add	x0, x20, #0x8
00000000003bbf28	bl	__ZN5boost6detail12shared_countD2Ev
00000000003bbf2c	b	0x3bbf54
00000000003bbf30	add	x0, x20, #0x8
00000000003bbf34	b	0x3bbf4c
00000000003bbf38	mov	x8, sp
00000000003bbf3c	add	x0, x8, #0x8
00000000003bbf40	bl	__ZN5boost6detail12shared_countD2Ev
00000000003bbf44	add	x8, sp, #0x10
00000000003bbf48	add	x0, x8, #0x8
00000000003bbf4c	bl	__ZN5boost6detail12shared_countD2Ev
00000000003bbf50	mov	w19, #0x0
00000000003bbf54	mov	x0, x19
00000000003bbf58	ldp	x29, x30, [sp, #0x30]
00000000003bbf5c	ldp	x20, x19, [sp, #0x20]
00000000003bbf60	add	sp, sp, #0x40
00000000003bbf64	ret
00000000003bbf68	mov	x19, x0
00000000003bbf6c	add	x0, x20, #0x8
00000000003bbf70	b	0x3bbf94
00000000003bbf74	mov	x19, x0
00000000003bbf78	b	0x3bbf8c
00000000003bbf7c	mov	x19, x0
00000000003bbf80	mov	x8, sp
00000000003bbf84	add	x0, x8, #0x8
00000000003bbf88	bl	__ZN5boost6detail12shared_countD2Ev
00000000003bbf8c	add	x8, sp, #0x10
00000000003bbf90	add	x0, x8, #0x8
00000000003bbf94	bl	__ZN5boost6detail12shared_countD2Ev
00000000003bbf98	mov	x0, x19
00000000003bbf9c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `FileInterface::ReadUnbuffered(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&)`

- **符号原名**：`__ZN13FileInterface14ReadUnbufferedERNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：60 行

```asm
00000000003bacc8	stp	x22, x21, [sp, #-0x30]!
00000000003baccc	stp	x20, x19, [sp, #0x10]
00000000003bacd0	stp	x29, x30, [sp, #0x20]
00000000003bacd4	add	x29, sp, #0x20
00000000003bacd8	mov	x21, x1
00000000003bacdc	mov	x22, x0
00000000003bace0	ldrb	w8, [x1, #0x17]
00000000003bace4	sxtb	w9, w8
00000000003bace8	ldr	x10, [x1, #0x8]
00000000003bacec	cmp	w9, #0x0
00000000003bacf0	csel	x20, x10, x8, lt
00000000003bacf4	cbz	x20, 0x3bad10
00000000003bacf8	mov	x0, x20
00000000003bacfc	bl	0x5759b0 ; symbol stub for: __Znam
00000000003bad00	mov	x19, x0
00000000003bad04	mov	x1, x20
00000000003bad08	bl	0x575b84 ; symbol stub for: _bzero
00000000003bad0c	b	0x3bad14
00000000003bad10	mov	x19, #0x0
00000000003bad14	ldr	x8, [x22, #0x38]
00000000003bad18	cbz	x8, 0x3bad30
00000000003bad1c	mov	x0, x22
00000000003bad20	mov	x1, x19
00000000003bad24	mov	x2, x20
00000000003bad28	bl	__ZN13FileInterface21ReadContentFromWebDAVEPvm
00000000003bad2c	b	0x3bad48
00000000003bad30	ldr	x8, [x22]
00000000003bad34	ldr	x8, [x8, #0xe8]
00000000003bad38	mov	x0, x22
00000000003bad3c	mov	x1, x19
00000000003bad40	mov	x2, x20
00000000003bad44	blr	x8
00000000003bad48	mov	x22, x0
00000000003bad4c	cbnz	w0, 0x3bad6c
00000000003bad50	mov	x0, x19
00000000003bad54	mov	x1, x20
00000000003bad58	bl	__ZN12_GLOBAL__N_120LengthOfBOMIfPresentEPKcm
00000000003bad5c	add	x1, x19, x0
00000000003bad60	sub	x2, x20, x0
00000000003bad64	mov	x0, x21
00000000003bad68	bl	0x5754b8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKcm
00000000003bad6c	cmp	x20, #0x0
00000000003bad70	ccmp	x19, #0x0, #0x4, ne
00000000003bad74	b.eq	0x3bad80
00000000003bad78	mov	x0, x19
00000000003bad7c	bl	0x575998 ; symbol stub for: __ZdaPv
00000000003bad80	mov	x0, x22
00000000003bad84	ldp	x29, x30, [sp, #0x20]
00000000003bad88	ldp	x20, x19, [sp, #0x10]
00000000003bad8c	ldp	x22, x21, [sp], #0x30
00000000003bad90	ret
00000000003bad94	b	0x3bad98
00000000003bad98	mov	x21, x0
00000000003bad9c	cmp	x20, #0x0
00000000003bada0	ccmp	x19, #0x0, #0x4, ne
00000000003bada4	b.eq	0x3badb0
00000000003bada8	mov	x0, x19
00000000003badac	bl	0x575998 ; symbol stub for: __ZdaPv
00000000003badb0	mov	x0, x21
00000000003badb4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `FileInterface::IsWritableFile() const`

- **符号原名**：`__ZNK13FileInterface14IsWritableFileEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：55 行

```asm
00000000003bbfa0	sub	sp, sp, #0x40
00000000003bbfa4	stp	x22, x21, [sp, #0x10]
00000000003bbfa8	stp	x20, x19, [sp, #0x20]
00000000003bbfac	stp	x29, x30, [sp, #0x30]
00000000003bbfb0	add	x29, sp, #0x30
00000000003bbfb4	mov	x19, x0
00000000003bbfb8	ldr	x8, [x0]
00000000003bbfbc	ldr	x9, [x8, #0x10]
00000000003bbfc0	mov	x21, sp
00000000003bbfc4	mov	x8, sp
00000000003bbfc8	blr	x9
00000000003bbfcc	ldr	x0, [sp]
00000000003bbfd0	ldr	x8, [x0]
00000000003bbfd4	ldr	x8, [x8, #0x70]
00000000003bbfd8	blr	x8
00000000003bbfdc	cbz	w0, 0x3bc034
00000000003bbfe0	mov	x0, x19
00000000003bbfe4	bl	__ZNK13FileInterface11IsDirectoryEv
00000000003bbfe8	mov	x20, x0
00000000003bbfec	mov	x8, sp
00000000003bbff0	add	x0, x8, #0x8
00000000003bbff4	bl	__ZN5boost6detail12shared_countD2Ev
00000000003bbff8	tbnz	w20, #0x0, 0x3bc040
00000000003bbffc	ldr	x8, [x19]
00000000003bc000	ldr	x9, [x8, #0x10]
00000000003bc004	mov	x20, sp
00000000003bc008	mov	x8, sp
00000000003bc00c	mov	x0, x19
00000000003bc010	blr	x9
00000000003bc014	ldr	x0, [sp]
00000000003bc018	ldr	x8, [x0]
00000000003bc01c	ldr	x8, [x8, #0x78]
00000000003bc020	blr	x8
00000000003bc024	eor	w19, w0, #0x1
00000000003bc028	add	x0, x20, #0x8
00000000003bc02c	bl	__ZN5boost6detail12shared_countD2Ev
00000000003bc030	b	0x3bc044
00000000003bc034	mov	x8, sp
00000000003bc038	add	x0, x8, #0x8
00000000003bc03c	bl	__ZN5boost6detail12shared_countD2Ev
00000000003bc040	mov	w19, #0x0
00000000003bc044	mov	x0, x19
00000000003bc048	ldp	x29, x30, [sp, #0x30]
00000000003bc04c	ldp	x20, x19, [sp, #0x20]
00000000003bc050	ldp	x22, x21, [sp, #0x10]
00000000003bc054	add	sp, sp, #0x40
00000000003bc058	ret
00000000003bc05c	mov	x19, x0
00000000003bc060	add	x0, x20, #0x8
00000000003bc064	b	0x3bc070
00000000003bc068	mov	x19, x0
00000000003bc06c	add	x0, x21, #0x8
00000000003bc070	bl	__ZN5boost6detail12shared_countD2Ev
00000000003bc074	mov	x0, x19
00000000003bc078	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `FileInterface::GetFileTypeFromDisk(FinderFileType*)`

- **符号原名**：`__ZN13FileInterface19GetFileTypeFromDiskEP14FinderFileType`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：53 行

```asm
00000000003ba540	sub	sp, sp, #0x80
00000000003ba544	stp	x22, x21, [sp, #0x50]
00000000003ba548	stp	x20, x19, [sp, #0x60]
00000000003ba54c	stp	x29, x30, [sp, #0x70]
00000000003ba550	add	x29, sp, #0x70
00000000003ba554	mov	x19, x1
00000000003ba558	mov	x20, x0
00000000003ba55c	ldr	x8, [x0]
00000000003ba560	ldr	x9, [x8, #0x28]
00000000003ba564	add	x8, sp, #0x38
00000000003ba568	blr	x9
00000000003ba56c	ldrb	w8, [sp, #0x4f]
00000000003ba570	sxtb	w9, w8
00000000003ba574	ldr	x10, [sp, #0x40]
00000000003ba578	cmp	w9, #0x0
00000000003ba57c	csel	x8, x10, x8, lt
00000000003ba580	cbz	x8, 0x3ba5b8
00000000003ba584	add	x0, sp, #0x8
00000000003ba588	add	x1, sp, #0x38
00000000003ba58c	bl	__ZN12ExtensionMapC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000003ba590	ldr	w21, [sp, #0x28]
00000000003ba594	adrp	x8, 706 ; 0x67c000
00000000003ba598	add	x8, x8, #0x2e0
00000000003ba59c	add	x8, x8, #0x10
00000000003ba5a0	str	x8, [sp, #0x8]
00000000003ba5a4	ldrsb	w8, [sp, #0x27]
00000000003ba5a8	tbz	w8, #0x1f, 0x3ba5bc
00000000003ba5ac	ldr	x0, [sp, #0x10]
00000000003ba5b0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003ba5b4	b	0x3ba5bc
00000000003ba5b8	mov	w21, #0x0
00000000003ba5bc	mov	x0, x20
00000000003ba5c0	mov	x1, x21
00000000003ba5c4	bl	__ZN13FileInterface11SetFileTypeE14FinderFileType
00000000003ba5c8	str	w21, [x19]
00000000003ba5cc	ldrsb	w8, [sp, #0x4f]
00000000003ba5d0	tbz	w8, #0x1f, 0x3ba5dc
00000000003ba5d4	ldr	x0, [sp, #0x38]
00000000003ba5d8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003ba5dc	mov	w0, #0x0
00000000003ba5e0	ldp	x29, x30, [sp, #0x70]
00000000003ba5e4	ldp	x20, x19, [sp, #0x60]
00000000003ba5e8	ldp	x22, x21, [sp, #0x50]
00000000003ba5ec	add	sp, sp, #0x80
00000000003ba5f0	ret
00000000003ba5f4	b	0x3ba5f8
00000000003ba5f8	mov	x19, x0
00000000003ba5fc	ldrsb	w8, [sp, #0x4f]
00000000003ba600	tbz	w8, #0x1f, 0x3ba60c
00000000003ba604	ldr	x0, [sp, #0x38]
00000000003ba608	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003ba60c	mov	x0, x19
00000000003ba610	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `FileInterface::Read(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&)`

- **符号原名**：`__ZN13FileInterface4ReadERNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：51 行

```asm
00000000003ba8cc	stp	x22, x21, [sp, #-0x30]!
00000000003ba8d0	stp	x20, x19, [sp, #0x10]
00000000003ba8d4	stp	x29, x30, [sp, #0x20]
00000000003ba8d8	add	x29, sp, #0x20
00000000003ba8dc	mov	x21, x1
00000000003ba8e0	mov	x22, x0
00000000003ba8e4	ldrb	w8, [x1, #0x17]
00000000003ba8e8	sxtb	w9, w8
00000000003ba8ec	ldr	x10, [x1, #0x8]
00000000003ba8f0	cmp	w9, #0x0
00000000003ba8f4	csel	x20, x10, x8, lt
00000000003ba8f8	cbz	x20, 0x3ba914
00000000003ba8fc	mov	x0, x20
00000000003ba900	bl	0x5759b0 ; symbol stub for: __Znam
00000000003ba904	mov	x19, x0
00000000003ba908	mov	x1, x20
00000000003ba90c	bl	0x575b84 ; symbol stub for: _bzero
00000000003ba910	b	0x3ba918
00000000003ba914	mov	x19, #0x0
00000000003ba918	mov	x0, x22
00000000003ba91c	mov	x1, x19
00000000003ba920	mov	x2, x20
00000000003ba924	bl	__ZN13FileInterface4ReadEPvm
00000000003ba928	mov	x22, x0
00000000003ba92c	cbnz	w0, 0x3ba94c
00000000003ba930	mov	x0, x19
00000000003ba934	mov	x1, x20
00000000003ba938	bl	__ZN12_GLOBAL__N_120LengthOfBOMIfPresentEPKcm
00000000003ba93c	add	x1, x19, x0
00000000003ba940	sub	x2, x20, x0
00000000003ba944	mov	x0, x21
00000000003ba948	bl	0x5754b8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKcm
00000000003ba94c	cmp	x20, #0x0
00000000003ba950	ccmp	x19, #0x0, #0x4, ne
00000000003ba954	b.eq	0x3ba960
00000000003ba958	mov	x0, x19
00000000003ba95c	bl	0x575998 ; symbol stub for: __ZdaPv
00000000003ba960	mov	x0, x22
00000000003ba964	ldp	x29, x30, [sp, #0x20]
00000000003ba968	ldp	x20, x19, [sp, #0x10]
00000000003ba96c	ldp	x22, x21, [sp], #0x30
00000000003ba970	ret
00000000003ba974	b	0x3ba978
00000000003ba978	mov	x21, x0
00000000003ba97c	cmp	x20, #0x0
00000000003ba980	ccmp	x19, #0x0, #0x4, ne
00000000003ba984	b.eq	0x3ba990
00000000003ba988	mov	x0, x19
00000000003ba98c	bl	0x575998 ; symbol stub for: __ZdaPv
00000000003ba990	mov	x0, x21
00000000003ba994	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `FileInterface::WriteBufferedToWebDAV(void const*, unsigned long)`

- **符号原名**：`__ZN13FileInterface21WriteBufferedToWebDAVEPKvm`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：44 行

```asm
00000000003bb4b8	stp	x22, x21, [sp, #-0x30]!
00000000003bb4bc	stp	x20, x19, [sp, #0x10]
00000000003bb4c0	stp	x29, x30, [sp, #0x20]
00000000003bb4c4	add	x29, sp, #0x20
00000000003bb4c8	mov	x20, x2
00000000003bb4cc	mov	x21, x1
00000000003bb4d0	mov	x19, x0
00000000003bb4d4	ldr	x0, [x0, #0x10]
00000000003bb4d8	cbz	x0, 0x3bb50c
00000000003bb4dc	ldp	x9, x8, [x19, #0x18]
00000000003bb4e0	sub	x9, x8, x9
00000000003bb4e4	cmp	x9, x20
00000000003bb4e8	b.hs	0x3bb51c
00000000003bb4ec	mov	w9, #0x1000
00000000003bb4f0	cmp	x20, #0x1, lsl #12
00000000003bb4f4	csel	x9, x20, x9, hi
00000000003bb4f8	add	x1, x8, x9
00000000003bb4fc	str	x1, [x19, #0x20]
00000000003bb500	bl	0x5761d8 ; symbol stub for: _realloc
00000000003bb504	str	x0, [x19, #0x10]
00000000003bb508	b	0x3bb51c
00000000003bb50c	mov	x0, x19
00000000003bb510	mov	x1, x20
00000000003bb514	bl	__ZN13FileInterface18InitBufferForWriteEm
00000000003bb518	ldr	x0, [x19, #0x10]
00000000003bb51c	ldr	x8, [x19, #0x18]
00000000003bb520	add	x0, x0, x8
00000000003bb524	mov	x1, x21
00000000003bb528	mov	x2, x20
00000000003bb52c	bl	0x575e90 ; symbol stub for: _memcpy
00000000003bb530	ldp	x8, x9, [x19, #0x28]
00000000003bb534	add	x8, x8, x20
00000000003bb538	cmp	x8, x9
00000000003bb53c	str	x8, [x19, #0x28]
00000000003bb540	ldr	x9, [x19, #0x18]
00000000003bb544	add	x9, x9, x20
00000000003bb548	str	x9, [x19, #0x18]
00000000003bb54c	b.ls	0x3bb554
00000000003bb550	str	x8, [x19, #0x30]
00000000003bb554	mov	w0, #0x0
00000000003bb558	ldp	x29, x30, [sp, #0x20]
00000000003bb55c	ldp	x20, x19, [sp, #0x10]
00000000003bb560	ldp	x22, x21, [sp], #0x30
00000000003bb564	ret
```

### `FileInterface::WriteContentToWebDAV(void const*, unsigned long)`

- **符号原名**：`__ZN13FileInterface20WriteContentToWebDAVEPKvm`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：44 行

```asm
00000000003bb7f8	sub	sp, sp, #0x50
00000000003bb7fc	stp	x22, x21, [sp, #0x20]
00000000003bb800	stp	x20, x19, [sp, #0x30]
00000000003bb804	stp	x29, x30, [sp, #0x40]
00000000003bb808	add	x29, sp, #0x40
00000000003bb80c	mov	x20, x2
00000000003bb810	mov	x21, x1
00000000003bb814	mov	x19, x0
00000000003bb818	add	x0, sp, #0x8
00000000003bb81c	mov	x1, x2
00000000003bb820	mov	w2, #0x0
00000000003bb824	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006Emc
00000000003bb828	add	x0, sp, #0x8
00000000003bb82c	mov	x1, x21
00000000003bb830	mov	x2, x20
00000000003bb834	bl	0x5754b8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKcm
00000000003bb838	ldr	x0, [x19, #0x38]
00000000003bb83c	ldr	x8, [x0]
00000000003bb840	ldr	x8, [x8, #0x20]
00000000003bb844	add	x1, sp, #0x8
00000000003bb848	blr	x8
00000000003bb84c	ldrsb	w8, [sp, #0x1f]
00000000003bb850	tbz	w8, #0x1f, 0x3bb85c
00000000003bb854	ldr	x0, [sp, #0x8]
00000000003bb858	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003bb85c	mov	w8, #0x0
00000000003bb860	sxth	w0, w8
00000000003bb864	ldp	x29, x30, [sp, #0x40]
00000000003bb868	ldp	x20, x19, [sp, #0x30]
00000000003bb86c	ldp	x22, x21, [sp, #0x20]
00000000003bb870	add	sp, sp, #0x50
00000000003bb874	ret
00000000003bb878	mov	x19, x0
00000000003bb87c	b	0x3bb894
00000000003bb880	mov	x19, x0
00000000003bb884	ldrsb	w8, [sp, #0x1f]
00000000003bb888	tbz	w8, #0x1f, 0x3bb894
00000000003bb88c	ldr	x0, [sp, #0x8]
00000000003bb890	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003bb894	mov	x0, x19
00000000003bb898	bl	0x5759f8 ; symbol stub for: ___cxa_begin_catch
00000000003bb89c	bl	0x575a04 ; symbol stub for: ___cxa_end_catch
00000000003bb8a0	mov	w8, #0xffd5
00000000003bb8a4	b	0x3bb860
```

### `FileInterface::GetName() const`

- **符号原名**：`__ZNK13FileInterface7GetNameEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：43 行

```asm
00000000003ba234	sub	sp, sp, #0x30
00000000003ba238	stp	x20, x19, [sp, #0x10]
00000000003ba23c	stp	x29, x30, [sp, #0x20]
00000000003ba240	add	x29, sp, #0x20
00000000003ba244	mov	x19, x8
00000000003ba248	ldr	x9, [x0, #0x38]
00000000003ba24c	cbz	x9, 0x3ba27c
00000000003ba250	ldr	x8, [x9]
00000000003ba254	ldr	x10, [x8, #0x10]
00000000003ba258	mov	x8, sp
00000000003ba25c	mov	x0, x9
00000000003ba260	blr	x10
00000000003ba264	mov	x0, sp
00000000003ba268	mov	x8, x19
00000000003ba26c	bl	0x575134 ; symbol stub for: __ZNK3URL7GetNameEv
00000000003ba270	mov	x0, sp
00000000003ba274	bl	0x57481c ; symbol stub for: __ZN7URLBaseD2Ev
00000000003ba278	b	0x3ba2ac
00000000003ba27c	ldr	x8, [x0]
00000000003ba280	ldr	x9, [x8, #0x10]
00000000003ba284	mov	x20, sp
00000000003ba288	mov	x8, sp
00000000003ba28c	blr	x9
00000000003ba290	ldr	x0, [sp]
00000000003ba294	ldr	x8, [x0]
00000000003ba298	ldr	x9, [x8, #0x28]
00000000003ba29c	mov	x8, x19
00000000003ba2a0	blr	x9
00000000003ba2a4	add	x0, x20, #0x8
00000000003ba2a8	bl	__ZN5boost6detail12shared_countD2Ev
00000000003ba2ac	ldp	x29, x30, [sp, #0x20]
00000000003ba2b0	ldp	x20, x19, [sp, #0x10]
00000000003ba2b4	add	sp, sp, #0x30
00000000003ba2b8	ret
00000000003ba2bc	mov	x19, x0
00000000003ba2c0	add	x0, x20, #0x8
00000000003ba2c4	bl	__ZN5boost6detail12shared_countD2Ev
00000000003ba2c8	b	0x3ba2d8
00000000003ba2cc	mov	x19, x0
00000000003ba2d0	mov	x0, sp
00000000003ba2d4	bl	0x57481c ; symbol stub for: __ZN7URLBaseD2Ev
00000000003ba2d8	mov	x0, x19
00000000003ba2dc	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `FileInterface::GetExtension() const`

- **符号原名**：`__ZNK13FileInterface12GetExtensionEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：43 行

```asm
00000000003ba2f0	sub	sp, sp, #0x30
00000000003ba2f4	stp	x20, x19, [sp, #0x10]
00000000003ba2f8	stp	x29, x30, [sp, #0x20]
00000000003ba2fc	add	x29, sp, #0x20
00000000003ba300	mov	x19, x8
00000000003ba304	ldr	x9, [x0, #0x38]
00000000003ba308	cbz	x9, 0x3ba338
00000000003ba30c	ldr	x8, [x9]
00000000003ba310	ldr	x10, [x8, #0x10]
00000000003ba314	mov	x8, sp
00000000003ba318	mov	x0, x9
00000000003ba31c	blr	x10
00000000003ba320	mov	x0, sp
00000000003ba324	mov	x8, x19
00000000003ba328	bl	0x575128 ; symbol stub for: __ZNK3URL16GetPathExtensionEv
00000000003ba32c	mov	x0, sp
00000000003ba330	bl	0x57481c ; symbol stub for: __ZN7URLBaseD2Ev
00000000003ba334	b	0x3ba368
00000000003ba338	ldr	x8, [x0]
00000000003ba33c	ldr	x9, [x8, #0x10]
00000000003ba340	mov	x20, sp
00000000003ba344	mov	x8, sp
00000000003ba348	blr	x9
00000000003ba34c	ldr	x0, [sp]
00000000003ba350	ldr	x8, [x0]
00000000003ba354	ldr	x9, [x8, #0x48]
00000000003ba358	mov	x8, x19
00000000003ba35c	blr	x9
00000000003ba360	add	x0, x20, #0x8
00000000003ba364	bl	__ZN5boost6detail12shared_countD2Ev
00000000003ba368	ldp	x29, x30, [sp, #0x20]
00000000003ba36c	ldp	x20, x19, [sp, #0x10]
00000000003ba370	add	sp, sp, #0x30
00000000003ba374	ret
00000000003ba378	mov	x19, x0
00000000003ba37c	add	x0, x20, #0x8
00000000003ba380	bl	__ZN5boost6detail12shared_countD2Ev
00000000003ba384	b	0x3ba394
00000000003ba388	mov	x19, x0
00000000003ba38c	mov	x0, sp
00000000003ba390	bl	0x57481c ; symbol stub for: __ZN7URLBaseD2Ev
00000000003ba394	mov	x0, x19
00000000003ba398	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `FileInterface::GetFullPathName() const`

- **符号原名**：`__ZNK13FileInterface15GetFullPathNameEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：43 行

```asm
00000000003ba3a8	sub	sp, sp, #0x30
00000000003ba3ac	stp	x20, x19, [sp, #0x10]
00000000003ba3b0	stp	x29, x30, [sp, #0x20]
00000000003ba3b4	add	x29, sp, #0x20
00000000003ba3b8	mov	x19, x8
00000000003ba3bc	ldr	x9, [x0, #0x38]
00000000003ba3c0	cbz	x9, 0x3ba3f0
00000000003ba3c4	ldr	x8, [x9]
00000000003ba3c8	ldr	x10, [x8, #0x10]
00000000003ba3cc	mov	x8, sp
00000000003ba3d0	mov	x0, x9
00000000003ba3d4	blr	x10
00000000003ba3d8	mov	x0, sp
00000000003ba3dc	mov	x8, x19
00000000003ba3e0	bl	0x57514c ; symbol stub for: __ZNK3URL9GetStringEv
00000000003ba3e4	mov	x0, sp
00000000003ba3e8	bl	0x57481c ; symbol stub for: __ZN7URLBaseD2Ev
00000000003ba3ec	b	0x3ba420
00000000003ba3f0	ldr	x8, [x0]
00000000003ba3f4	ldr	x9, [x8, #0x10]
00000000003ba3f8	mov	x20, sp
00000000003ba3fc	mov	x8, sp
00000000003ba400	blr	x9
00000000003ba404	ldr	x0, [sp]
00000000003ba408	ldr	x8, [x0]
00000000003ba40c	ldr	x9, [x8, #0x18]
00000000003ba410	mov	x8, x19
00000000003ba414	blr	x9
00000000003ba418	add	x0, x20, #0x8
00000000003ba41c	bl	__ZN5boost6detail12shared_countD2Ev
00000000003ba420	ldp	x29, x30, [sp, #0x20]
00000000003ba424	ldp	x20, x19, [sp, #0x10]
00000000003ba428	add	sp, sp, #0x30
00000000003ba42c	ret
00000000003ba430	mov	x19, x0
00000000003ba434	add	x0, x20, #0x8
00000000003ba438	bl	__ZN5boost6detail12shared_countD2Ev
00000000003ba43c	b	0x3ba44c
00000000003ba440	mov	x19, x0
00000000003ba444	mov	x0, sp
00000000003ba448	bl	0x57481c ; symbol stub for: __ZN7URLBaseD2Ev
00000000003ba44c	mov	x0, x19
00000000003ba450	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `FileInterface::ReadContentFromWebDAV(void*, unsigned long)`

- **符号原名**：`__ZN13FileInterface21ReadContentFromWebDAVEPvm`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：40 行

```asm
00000000003bb374	sub	sp, sp, #0x50
00000000003bb378	stp	x22, x21, [sp, #0x20]
00000000003bb37c	stp	x20, x19, [sp, #0x30]
00000000003bb380	stp	x29, x30, [sp, #0x40]
00000000003bb384	add	x29, sp, #0x40
00000000003bb388	mov	x20, x2
00000000003bb38c	mov	x19, x1
00000000003bb390	ldr	x0, [x0, #0x38]
00000000003bb394	ldr	x8, [x0]
00000000003bb398	ldr	x9, [x8, #0x18]
00000000003bb39c	add	x8, sp, #0x8
00000000003bb3a0	blr	x9
00000000003bb3a4	ldrsb	w8, [sp, #0x1f]
00000000003bb3a8	tbnz	w8, #0x1f, 0x3bb3c8
00000000003bb3ac	and	x8, x8, #0xff
00000000003bb3b0	cmp	x8, x20
00000000003bb3b4	csel	x2, x8, x20, lo
00000000003bb3b8	add	x1, sp, #0x8
00000000003bb3bc	mov	x0, x19
00000000003bb3c0	bl	0x575e90 ; symbol stub for: _memcpy
00000000003bb3c4	b	0x3bb3e8
00000000003bb3c8	ldp	x21, x8, [sp, #0x8]
00000000003bb3cc	cmp	x8, x20
00000000003bb3d0	csel	x2, x8, x20, lo
00000000003bb3d4	mov	x0, x19
00000000003bb3d8	mov	x1, x21
00000000003bb3dc	bl	0x575e90 ; symbol stub for: _memcpy
00000000003bb3e0	mov	x0, x21
00000000003bb3e4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003bb3e8	mov	w8, #0x0
00000000003bb3ec	sxth	w0, w8
00000000003bb3f0	ldp	x29, x30, [sp, #0x40]
00000000003bb3f4	ldp	x20, x19, [sp, #0x30]
00000000003bb3f8	ldp	x22, x21, [sp, #0x20]
00000000003bb3fc	add	sp, sp, #0x50
00000000003bb400	ret
00000000003bb404	bl	0x5759f8 ; symbol stub for: ___cxa_begin_catch
00000000003bb408	bl	0x575a04 ; symbol stub for: ___cxa_end_catch
00000000003bb40c	mov	w8, #0xffd5
00000000003bb410	b	0x3bb3ec
```

### `FileInterface::Write(void const*, unsigned long)`

- **符号原名**：`__ZN13FileInterface5WriteEPKvm`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：34 行

```asm
00000000003bb430	stp	x22, x21, [sp, #-0x30]!
00000000003bb434	stp	x20, x19, [sp, #0x10]
00000000003bb438	stp	x29, x30, [sp, #0x20]
00000000003bb43c	add	x29, sp, #0x20
00000000003bb440	mov	x19, x2
00000000003bb444	mov	x20, x1
00000000003bb448	mov	x21, x0
00000000003bb44c	ldr	x8, [x0, #0x10]
00000000003bb450	cbz	x8, 0x3bb470
00000000003bb454	ldrb	w8, [x21, #0xe]
00000000003bb458	cbnz	w8, 0x3bb470
00000000003bb45c	mov	x0, x21
00000000003bb460	bl	__ZN13FileInterface11FlushBufferEv
00000000003bb464	ldr	x0, [x21, #0x10]
00000000003bb468	bl	0x575d4c ; symbol stub for: _free
00000000003bb46c	str	xzr, [x21, #0x10]
00000000003bb470	ldr	x8, [x21, #0x38]
00000000003bb474	cbz	x8, 0x3bb49c
00000000003bb478	mov	x0, x21
00000000003bb47c	mov	x1, x20
00000000003bb480	mov	x2, x19
00000000003bb484	bl	__ZN13FileInterface21WriteBufferedToWebDAVEPKvm
00000000003bb488	mov	w0, #0x0
00000000003bb48c	ldp	x29, x30, [sp, #0x20]
00000000003bb490	ldp	x20, x19, [sp, #0x10]
00000000003bb494	ldp	x22, x21, [sp], #0x30
00000000003bb498	ret
00000000003bb49c	mov	x0, x21
00000000003bb4a0	mov	x1, x20
00000000003bb4a4	mov	x2, x19
00000000003bb4a8	ldp	x29, x30, [sp, #0x20]
00000000003bb4ac	ldp	x20, x19, [sp, #0x10]
00000000003bb4b0	ldp	x22, x21, [sp], #0x30
00000000003bb4b4	b	__ZN13FileInterface28WriteBufferedToFileReferenceEPKvm
```

### `FileInterface::CreateInputStream(unsigned int) const`

- **符号原名**：`__ZNK13FileInterface17CreateInputStreamEj`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：29 行

```asm
00000000003bb060	sub	sp, sp, #0x40
00000000003bb064	stp	x20, x19, [sp, #0x20]
00000000003bb068	stp	x29, x30, [sp, #0x30]
00000000003bb06c	add	x29, sp, #0x30
00000000003bb070	mov	x19, x1
00000000003bb074	mov	x20, x8
00000000003bb078	ldr	x8, [x0]
00000000003bb07c	ldr	x9, [x8, #0x30]
00000000003bb080	add	x8, sp, #0x8
00000000003bb084	blr	x9
00000000003bb088	add	x1, sp, #0x8
00000000003bb08c	mov	x0, x20
00000000003bb090	mov	x2, x19
00000000003bb094	bl	__ZNSt3__114basic_ifstreamIcNS_11char_traitsIcEEEC1ERKNS_12basic_stringIcS2_NS_9allocatorIcEEEEj
00000000003bb098	ldrsb	w8, [sp, #0x1f]
00000000003bb09c	tbz	w8, #0x1f, 0x3bb0a8
00000000003bb0a0	ldr	x0, [sp, #0x8]
00000000003bb0a4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003bb0a8	ldp	x29, x30, [sp, #0x30]
00000000003bb0ac	ldp	x20, x19, [sp, #0x20]
00000000003bb0b0	add	sp, sp, #0x40
00000000003bb0b4	ret
00000000003bb0b8	mov	x19, x0
00000000003bb0bc	ldrsb	w8, [sp, #0x1f]
00000000003bb0c0	tbz	w8, #0x1f, 0x3bb0cc
00000000003bb0c4	ldr	x0, [sp, #0x8]
00000000003bb0c8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003bb0cc	mov	x0, x19
00000000003bb0d0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `FileInterface::CreateOutputStream(unsigned int) const`

- **符号原名**：`__ZNK13FileInterface18CreateOutputStreamEj`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：29 行

```asm
00000000003bb1ec	sub	sp, sp, #0x40
00000000003bb1f0	stp	x20, x19, [sp, #0x20]
00000000003bb1f4	stp	x29, x30, [sp, #0x30]
00000000003bb1f8	add	x29, sp, #0x30
00000000003bb1fc	mov	x19, x1
00000000003bb200	mov	x20, x8
00000000003bb204	ldr	x8, [x0]
00000000003bb208	ldr	x9, [x8, #0x30]
00000000003bb20c	add	x8, sp, #0x8
00000000003bb210	blr	x9
00000000003bb214	add	x1, sp, #0x8
00000000003bb218	mov	x0, x20
00000000003bb21c	mov	x2, x19
00000000003bb220	bl	__ZNSt3__114basic_ofstreamIcNS_11char_traitsIcEEEC1ERKNS_12basic_stringIcS2_NS_9allocatorIcEEEEj
00000000003bb224	ldrsb	w8, [sp, #0x1f]
00000000003bb228	tbz	w8, #0x1f, 0x3bb234
00000000003bb22c	ldr	x0, [sp, #0x8]
00000000003bb230	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003bb234	ldp	x29, x30, [sp, #0x30]
00000000003bb238	ldp	x20, x19, [sp, #0x20]
00000000003bb23c	add	sp, sp, #0x40
00000000003bb240	ret
00000000003bb244	mov	x19, x0
00000000003bb248	ldrsb	w8, [sp, #0x1f]
00000000003bb24c	tbz	w8, #0x1f, 0x3bb258
00000000003bb250	ldr	x0, [sp, #0x8]
00000000003bb254	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003bb258	mov	x0, x19
00000000003bb25c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `FileInterface::GetEOF(long*) const`

- **符号原名**：`__ZNK13FileInterface6GetEOFEPl`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：27 行

```asm
00000000003ba6d0	stp	x20, x19, [sp, #-0x20]!
00000000003ba6d4	stp	x29, x30, [sp, #0x10]
00000000003ba6d8	add	x29, sp, #0x10
00000000003ba6dc	mov	x19, x1
00000000003ba6e0	mov	x8, x0
00000000003ba6e4	ldr	x0, [x0, #0x38]
00000000003ba6e8	cbz	x0, 0x3ba710
00000000003ba6ec	ldr	x8, [x0]
00000000003ba6f0	ldr	x8, [x8, #0x28]
00000000003ba6f4	blr	x8
00000000003ba6f8	mov	w8, #0x0
00000000003ba6fc	str	x0, [x19]
00000000003ba700	sxth	w0, w8
00000000003ba704	ldp	x29, x30, [sp, #0x10]
00000000003ba708	ldp	x20, x19, [sp], #0x20
00000000003ba70c	ret
00000000003ba710	ldr	x9, [x8]
00000000003ba714	ldr	x2, [x9, #0xd0]
00000000003ba718	mov	x0, x8
00000000003ba71c	mov	x1, x19
00000000003ba720	ldp	x29, x30, [sp, #0x10]
00000000003ba724	ldp	x20, x19, [sp], #0x20
00000000003ba728	br	x2
00000000003ba72c	bl	0x5759f8 ; symbol stub for: ___cxa_begin_catch
00000000003ba730	bl	0x575a04 ; symbol stub for: ___cxa_end_catch
00000000003ba734	mov	w8, #0xffd5
00000000003ba738	b	0x3ba700
```

### `FileInterface::Open(unsigned int)`

- **符号原名**：`__ZN13FileInterface4OpenEj`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：26 行

```asm
00000000003ba7d4	sub	sp, sp, #0x30
00000000003ba7d8	stp	x20, x19, [sp, #0x10]
00000000003ba7dc	stp	x29, x30, [sp, #0x20]
00000000003ba7e0	add	x29, sp, #0x20
00000000003ba7e4	mov	x19, x0
00000000003ba7e8	ldr	x8, [x0, #0x38]
00000000003ba7ec	cbnz	x8, 0x3ba804
00000000003ba7f0	ldr	x8, [x19]
00000000003ba7f4	ldr	x8, [x8, #0xc0]
00000000003ba7f8	mov	x0, x19
00000000003ba7fc	blr	x8
00000000003ba800	cbnz	w0, 0x3ba82c
00000000003ba804	mov	w8, #0x1
00000000003ba808	strb	w8, [x19, #0xc]
00000000003ba80c	stp	xzr, xzr, [x19, #0x18]
00000000003ba810	str	xzr, [x19, #0x10]
00000000003ba814	add	x1, sp, #0x8
00000000003ba818	mov	x0, x19
00000000003ba81c	bl	__ZNK13FileInterface6GetEOFEPl
00000000003ba820	mov	w0, #0x0
00000000003ba824	ldr	x8, [sp, #0x8]
00000000003ba828	stp	xzr, x8, [x19, #0x28]
00000000003ba82c	ldp	x29, x30, [sp, #0x20]
00000000003ba830	ldp	x20, x19, [sp, #0x10]
00000000003ba834	add	sp, sp, #0x30
00000000003ba838	ret
```

### `FileInterface::InitBufferForRead()`

- **符号原名**：`__ZN13FileInterface17InitBufferForReadEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：26 行

```asm
00000000003bac48	sub	sp, sp, #0x40
00000000003bac4c	stp	x22, x21, [sp, #0x10]
00000000003bac50	stp	x20, x19, [sp, #0x20]
00000000003bac54	stp	x29, x30, [sp, #0x30]
00000000003bac58	add	x29, sp, #0x30
00000000003bac5c	mov	x19, x0
00000000003bac60	add	x1, sp, #0x8
00000000003bac64	bl	__ZNK13FileInterface6GetEOFEPl
00000000003bac68	ldr	x8, [x19, #0x38]
00000000003bac6c	ldr	x21, [sp, #0x8]
00000000003bac70	mov	w9, #0x1000
00000000003bac74	cmp	x21, #0x1, lsl #12
00000000003bac78	csel	x9, x21, x9, lo
00000000003bac7c	cmp	x8, #0x0
00000000003bac80	csel	x20, x9, x21, eq
00000000003bac84	str	x20, [x19, #0x20]
00000000003bac88	mov	x0, x20
00000000003bac8c	bl	0x575e6c ; symbol stub for: _malloc
00000000003bac90	stp	x0, x20, [x19, #0x10]
00000000003bac94	stp	xzr, x21, [x19, #0x28]
00000000003bac98	strb	wzr, [x19, #0xe]
00000000003bac9c	ldp	x29, x30, [sp, #0x30]
00000000003baca0	ldp	x20, x19, [sp, #0x20]
00000000003baca4	ldp	x22, x21, [sp, #0x10]
00000000003baca8	add	sp, sp, #0x40
00000000003bacac	ret
```

### `FileInterface::IsDirectory() const`

- **符号原名**：`__ZNK13FileInterface11IsDirectoryEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：26 行

```asm
00000000003bbda8	sub	sp, sp, #0x30
00000000003bbdac	stp	x20, x19, [sp, #0x10]
00000000003bbdb0	stp	x29, x30, [sp, #0x20]
00000000003bbdb4	add	x29, sp, #0x20
00000000003bbdb8	ldr	x8, [x0]
00000000003bbdbc	ldr	x9, [x8, #0x10]
00000000003bbdc0	mov	x20, sp
00000000003bbdc4	mov	x8, sp
00000000003bbdc8	blr	x9
00000000003bbdcc	ldr	x0, [sp]
00000000003bbdd0	ldr	x8, [x0]
00000000003bbdd4	ldr	x8, [x8, #0x68]
00000000003bbdd8	blr	x8
00000000003bbddc	mov	x19, x0
00000000003bbde0	add	x0, x20, #0x8
00000000003bbde4	bl	__ZN5boost6detail12shared_countD2Ev
00000000003bbde8	mov	x0, x19
00000000003bbdec	ldp	x29, x30, [sp, #0x20]
00000000003bbdf0	ldp	x20, x19, [sp, #0x10]
00000000003bbdf4	add	sp, sp, #0x30
00000000003bbdf8	ret
00000000003bbdfc	mov	x19, x0
00000000003bbe00	add	x0, x20, #0x8
00000000003bbe04	bl	__ZN5boost6detail12shared_countD2Ev
00000000003bbe08	mov	x0, x19
00000000003bbe0c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `FileInterface::IsReadOnly() const`

- **符号原名**：`__ZNK13FileInterface10IsReadOnlyEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：26 行

```asm
00000000003bbe10	sub	sp, sp, #0x30
00000000003bbe14	stp	x20, x19, [sp, #0x10]
00000000003bbe18	stp	x29, x30, [sp, #0x20]
00000000003bbe1c	add	x29, sp, #0x20
00000000003bbe20	ldr	x8, [x0]
00000000003bbe24	ldr	x9, [x8, #0x10]
00000000003bbe28	mov	x20, sp
00000000003bbe2c	mov	x8, sp
00000000003bbe30	blr	x9
00000000003bbe34	ldr	x0, [sp]
00000000003bbe38	ldr	x8, [x0]
00000000003bbe3c	ldr	x8, [x8, #0x78]
00000000003bbe40	blr	x8
00000000003bbe44	mov	x19, x0
00000000003bbe48	add	x0, x20, #0x8
00000000003bbe4c	bl	__ZN5boost6detail12shared_countD2Ev
00000000003bbe50	mov	x0, x19
00000000003bbe54	ldp	x29, x30, [sp, #0x20]
00000000003bbe58	ldp	x20, x19, [sp, #0x10]
00000000003bbe5c	add	sp, sp, #0x30
00000000003bbe60	ret
00000000003bbe64	mov	x19, x0
00000000003bbe68	add	x0, x20, #0x8
00000000003bbe6c	bl	__ZN5boost6detail12shared_countD2Ev
00000000003bbe70	mov	x0, x19
00000000003bbe74	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `FileInterface::Close()`

- **符号原名**：`__ZN13FileInterface5CloseEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：25 行

```asm
00000000003ba83c	stp	x20, x19, [sp, #-0x20]!
00000000003ba840	stp	x29, x30, [sp, #0x10]
00000000003ba844	add	x29, sp, #0x10
00000000003ba848	ldrb	w8, [x0, #0xc]
00000000003ba84c	cbz	w8, 0x3ba88c
00000000003ba850	mov	x19, x0
00000000003ba854	bl	__ZN13FileInterface11FlushBufferEv
00000000003ba858	ldr	x0, [x19, #0x10]
00000000003ba85c	bl	0x575d4c ; symbol stub for: _free
00000000003ba860	str	xzr, [x19, #0x10]
00000000003ba864	ldr	x8, [x19, #0x38]
00000000003ba868	cbnz	x8, 0x3ba880
00000000003ba86c	ldr	x8, [x19]
00000000003ba870	ldr	x8, [x8, #0xc8]
00000000003ba874	mov	x0, x19
00000000003ba878	blr	x8
00000000003ba87c	cbnz	w0, 0x3ba890
00000000003ba880	mov	w0, #0x0
00000000003ba884	strb	wzr, [x19, #0xc]
00000000003ba888	b	0x3ba890
00000000003ba88c	mov	w0, #0xffda
00000000003ba890	sxth	w0, w0
00000000003ba894	ldp	x29, x30, [sp, #0x10]
00000000003ba898	ldp	x20, x19, [sp], #0x20
00000000003ba89c	ret
```

### `FileInterface::FlushBuffer()`

- **符号原名**：`__ZN13FileInterface11FlushBufferEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：25 行

```asm
00000000003bb794	stp	x20, x19, [sp, #-0x20]!
00000000003bb798	stp	x29, x30, [sp, #0x10]
00000000003bb79c	add	x29, sp, #0x10
00000000003bb7a0	ldrb	w8, [x0, #0xe]
00000000003bb7a4	cbz	w8, 0x3bb7d0
00000000003bb7a8	mov	x19, x0
00000000003bb7ac	ldr	x1, [x0, #0x10]
00000000003bb7b0	cbz	x1, 0x3bb7d0
00000000003bb7b4	ldr	x2, [x19, #0x18]
00000000003bb7b8	cbz	x2, 0x3bb7d0
00000000003bb7bc	ldr	x8, [x19, #0x38]
00000000003bb7c0	cbz	x8, 0x3bb7d8
00000000003bb7c4	mov	x0, x19
00000000003bb7c8	bl	__ZN13FileInterface20WriteContentToWebDAVEPKvm
00000000003bb7cc	b	0x3bb7e8
00000000003bb7d0	mov	w0, #0x0
00000000003bb7d4	b	0x3bb7ec
00000000003bb7d8	ldr	x8, [x19]
00000000003bb7dc	ldr	x8, [x8, #0xe0]
00000000003bb7e0	mov	x0, x19
00000000003bb7e4	blr	x8
00000000003bb7e8	str	xzr, [x19, #0x18]
00000000003bb7ec	ldp	x29, x30, [sp, #0x10]
00000000003bb7f0	ldp	x20, x19, [sp], #0x20
00000000003bb7f4	ret
```

### `FileInterface::operator=(FileInterface const&)`

- **符号原名**：`__ZN13FileInterfaceaSERKS_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：23 行

```asm
00000000003ba154	stp	x20, x19, [sp, #-0x20]!
00000000003ba158	stp	x29, x30, [sp, #0x10]
00000000003ba15c	add	x29, sp, #0x10
00000000003ba160	mov	x19, x1
00000000003ba164	mov	x20, x0
00000000003ba168	add	x1, x1, #0x38
00000000003ba16c	add	x0, x0, #0x38
00000000003ba170	bl	__ZN5boost10shared_ptrI20WebDAVClientProtocolEaSERKS2_
00000000003ba174	ldr	w8, [x19, #0x8]
00000000003ba178	str	w8, [x20, #0x8]
00000000003ba17c	ldrb	w8, [x19, #0xd]
00000000003ba180	strb	w8, [x20, #0xd]
00000000003ba184	strb	wzr, [x20, #0xc]
00000000003ba188	strb	wzr, [x20, #0xe]
00000000003ba18c	ldr	x0, [x20, #0x10]
00000000003ba190	bl	0x575d4c ; symbol stub for: _free
00000000003ba194	str	xzr, [x20, #0x30]
00000000003ba198	movi.2d	v0, #0000000000000000
00000000003ba19c	stp	q0, q0, [x20, #0x10]
00000000003ba1a0	mov	x0, x20
00000000003ba1a4	ldp	x29, x30, [sp, #0x10]
00000000003ba1a8	ldp	x20, x19, [sp], #0x20
00000000003ba1ac	ret
```

### `FileInterface::InitBufferForWrite(unsigned long)`

- **符号原名**：`__ZN13FileInterface18InitBufferForWriteEm`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：22 行

```asm
00000000003bb6ec	sub	sp, sp, #0x30
00000000003bb6f0	stp	x20, x19, [sp, #0x10]
00000000003bb6f4	stp	x29, x30, [sp, #0x20]
00000000003bb6f8	add	x29, sp, #0x20
00000000003bb6fc	mov	x19, x0
00000000003bb700	mov	w8, #0x1000
00000000003bb704	cmp	x1, #0x1, lsl #12
00000000003bb708	csel	x0, x1, x8, hi
00000000003bb70c	str	x0, [x19, #0x20]
00000000003bb710	bl	0x575e6c ; symbol stub for: _malloc
00000000003bb714	stp	x0, xzr, [x19, #0x10]
00000000003bb718	add	x1, sp, #0x8
00000000003bb71c	mov	x0, x19
00000000003bb720	bl	__ZNK13FileInterface6GetEOFEPl
00000000003bb724	ldr	x8, [sp, #0x8]
00000000003bb728	stp	xzr, x8, [x19, #0x28]
00000000003bb72c	mov	w8, #0x1
00000000003bb730	strb	w8, [x19, #0xe]
00000000003bb734	ldp	x29, x30, [sp, #0x20]
00000000003bb738	ldp	x20, x19, [sp, #0x10]
00000000003bb73c	add	sp, sp, #0x30
00000000003bb740	ret
```

### `FileInterface::SetFileType(FinderFileType)`

- **符号原名**：`__ZN13FileInterface11SetFileTypeE14FinderFileType`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：21 行

```asm
00000000003ba474	stp	x20, x19, [sp, #-0x20]!
00000000003ba478	stp	x29, x30, [sp, #0x10]
00000000003ba47c	add	x29, sp, #0x10
00000000003ba480	mov	x19, x0
00000000003ba484	ldr	w8, [x0, #0x8]
00000000003ba488	cmp	w8, w1
00000000003ba48c	b.eq	0x3ba4a4
00000000003ba490	str	w1, [x19, #0x8]
00000000003ba494	ldr	x8, [x19]
00000000003ba498	ldr	x8, [x8, #0xb0]
00000000003ba49c	mov	x0, x19
00000000003ba4a0	blr	x8
00000000003ba4a4	adrp	x1, 745 ; 0x6a3000
00000000003ba4a8	add	x1, x1, #0xf78
00000000003ba4ac	adrp	x2, 729 ; 0x693000
00000000003ba4b0	add	x2, x2, #0x198
00000000003ba4b4	mov	x0, x19
00000000003ba4b8	mov	x3, #0x0
00000000003ba4bc	ldp	x29, x30, [sp, #0x10]
00000000003ba4c0	ldp	x20, x19, [sp], #0x20
00000000003ba4c4	b	0x575a64 ; symbol stub for: ___dynamic_cast
```

### `FileInterface::TestExist() const`

- **符号原名**：`__ZNK13FileInterface9TestExistEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：21 行

```asm
00000000003ba4e8	stp	x29, x30, [sp, #-0x10]!
00000000003ba4ec	mov	x29, sp
00000000003ba4f0	mov	x8, x0
00000000003ba4f4	ldr	x0, [x0, #0x38]
00000000003ba4f8	cbz	x0, 0x3ba518
00000000003ba4fc	ldr	x8, [x0]
00000000003ba500	ldr	x8, [x8, #0x28]
00000000003ba504	blr	x8
00000000003ba508	mov	w8, #0x0
00000000003ba50c	sxth	w0, w8
00000000003ba510	ldp	x29, x30, [sp], #0x10
00000000003ba514	ret
00000000003ba518	ldr	x9, [x8]
00000000003ba51c	ldr	x1, [x9, #0xa8]
00000000003ba520	mov	x0, x8
00000000003ba524	ldp	x29, x30, [sp], #0x10
00000000003ba528	br	x1
00000000003ba52c	bl	0x5759f8 ; symbol stub for: ___cxa_begin_catch
00000000003ba530	bl	0x575a04 ; symbol stub for: ___cxa_end_catch
00000000003ba534	mov	w8, #0xffd5
00000000003ba538	b	0x3ba50c
```

### `FileInterface::WriteToBuffer(void const*, unsigned long)`

- **符号原名**：`__ZN13FileInterface13WriteToBufferEPKvm`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：20 行

```asm
00000000003bb744	stp	x20, x19, [sp, #-0x20]!
00000000003bb748	stp	x29, x30, [sp, #0x10]
00000000003bb74c	add	x29, sp, #0x10
00000000003bb750	mov	x20, x2
00000000003bb754	mov	x19, x0
00000000003bb758	ldp	x8, x9, [x0, #0x10]
00000000003bb75c	add	x0, x8, x9
00000000003bb760	bl	0x575e90 ; symbol stub for: _memcpy
00000000003bb764	ldp	x8, x9, [x19, #0x28]
00000000003bb768	add	x8, x8, x20
00000000003bb76c	cmp	x8, x9
00000000003bb770	str	x8, [x19, #0x28]
00000000003bb774	ldr	x9, [x19, #0x18]
00000000003bb778	add	x9, x9, x20
00000000003bb77c	str	x9, [x19, #0x18]
00000000003bb780	b.ls	0x3bb788
00000000003bb784	str	x8, [x19, #0x30]
00000000003bb788	ldp	x29, x30, [sp, #0x10]
00000000003bb78c	ldp	x20, x19, [sp], #0x20
00000000003bb790	ret
```

### `FileInterface::FileInterface(FileInterface const&)`

- **符号原名**：`__ZN13FileInterfaceC2ERKS_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：19 行

```asm
00000000003ba0c4	adrp	x8, 745 ; 0x6a3000
00000000003ba0c8	add	x8, x8, #0xe78
00000000003ba0cc	str	x8, [x0]
00000000003ba0d0	ldr	w8, [x1, #0x8]
00000000003ba0d4	str	w8, [x0, #0x8]
00000000003ba0d8	strb	wzr, [x0, #0xc]
00000000003ba0dc	ldrb	w8, [x1, #0xd]
00000000003ba0e0	strb	w8, [x0, #0xd]
00000000003ba0e4	strb	wzr, [x0, #0xe]
00000000003ba0e8	movi.2d	v0, #0000000000000000
00000000003ba0ec	stp	q0, q0, [x0, #0x10]
00000000003ba0f0	str	xzr, [x0, #0x30]
00000000003ba0f4	ldp	x9, x8, [x1, #0x38]
00000000003ba0f8	stp	x9, x8, [x0, #0x38]
00000000003ba0fc	cbz	x8, 0x3ba10c
00000000003ba100	add	x8, x8, #0x8
00000000003ba104	mov	w9, #0x1
00000000003ba108	ldadd	w9, w8, [x8]
00000000003ba10c	ret
```

### `FileInterface::SetEOF(long)`

- **符号原名**：`__ZN13FileInterface6SetEOFEl`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：18 行

```asm
00000000003ba73c	stp	x20, x19, [sp, #-0x20]!
00000000003ba740	stp	x29, x30, [sp, #0x10]
00000000003ba744	add	x29, sp, #0x10
00000000003ba748	ldr	x8, [x0, #0x38]
00000000003ba74c	cbz	x8, 0x3ba758
00000000003ba750	mov	w0, #0xffd5
00000000003ba754	b	0x3ba774
00000000003ba758	mov	x19, x1
00000000003ba75c	mov	x20, x0
00000000003ba760	ldr	x8, [x0]
00000000003ba764	ldr	x8, [x8, #0xd8]
00000000003ba768	blr	x8
00000000003ba76c	cbnz	w0, 0x3ba774
00000000003ba770	stp	x19, x19, [x20, #0x28]
00000000003ba774	sxth	w0, w0
00000000003ba778	ldp	x29, x30, [sp, #0x10]
00000000003ba77c	ldp	x20, x19, [sp], #0x20
00000000003ba780	ret
```

### `FileInterface::CreateFile(unsigned int)`

- **符号原名**：`__ZN13FileInterface10CreateFileEj`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：18 行

```asm
00000000003ba784	stp	x20, x19, [sp, #-0x20]!
00000000003ba788	stp	x29, x30, [sp, #0x10]
00000000003ba78c	add	x29, sp, #0x10
00000000003ba790	ldr	x8, [x0, #0x38]
00000000003ba794	cbz	x8, 0x3ba7a0
00000000003ba798	mov	w0, #0xff85
00000000003ba79c	b	0x3ba7bc
00000000003ba7a0	mov	x19, x0
00000000003ba7a4	ldr	x8, [x0]
00000000003ba7a8	ldr	x8, [x8, #0xb8]
00000000003ba7ac	blr	x8
00000000003ba7b0	cbnz	w0, 0x3ba7bc
00000000003ba7b4	mov	w8, #0x1
00000000003ba7b8	strb	w8, [x19, #0xc]
00000000003ba7bc	sxth	w0, w0
00000000003ba7c0	ldp	x29, x30, [sp, #0x10]
00000000003ba7c4	ldp	x20, x19, [sp], #0x20
00000000003ba7c8	ret
```

### `FileInterface::FileInterface(boost::shared_ptr<WebDAVClientProtocol> const&)`

- **符号原名**：`__ZN13FileInterfaceC2ERKN5boost10shared_ptrI20WebDAVClientProtocolEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：15 行

```asm
00000000003ba088	adrp	x8, 745 ; 0x6a3000
00000000003ba08c	add	x8, x8, #0xe78
00000000003ba090	str	x8, [x0]
00000000003ba094	str	wzr, [x0, #0x8]
00000000003ba098	stur	wzr, [x0, #0xb]
00000000003ba09c	movi.2d	v0, #0000000000000000
00000000003ba0a0	stp	q0, q0, [x0, #0x10]
00000000003ba0a4	str	xzr, [x0, #0x30]
00000000003ba0a8	ldp	x9, x8, [x1]
00000000003ba0ac	stp	x9, x8, [x0, #0x38]
00000000003ba0b0	cbz	x8, 0x3ba0c0
00000000003ba0b4	add	x8, x8, #0x8
00000000003ba0b8	mov	w9, #0x1
00000000003ba0bc	ldadd	w9, w8, [x8]
00000000003ba0c0	ret
```

### `FileInterface::~FileInterface()`

- **符号原名**：`__ZN13FileInterfaceD2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：15 行

```asm
00000000003ba110	stp	x20, x19, [sp, #-0x20]!
00000000003ba114	stp	x29, x30, [sp, #0x10]
00000000003ba118	add	x29, sp, #0x10
00000000003ba11c	mov	x19, x0
00000000003ba120	adrp	x8, 745 ; 0x6a3000
00000000003ba124	add	x8, x8, #0xe78
00000000003ba128	str	x8, [x0]
00000000003ba12c	ldr	x0, [x0, #0x10]
00000000003ba130	bl	0x575d4c ; symbol stub for: _free
00000000003ba134	add	x0, x19, #0x40
00000000003ba138	bl	__ZN5boost6detail12shared_countD2Ev
00000000003ba13c	mov	x0, x19
00000000003ba140	ldp	x29, x30, [sp, #0x10]
00000000003ba144	ldp	x20, x19, [sp], #0x20
00000000003ba148	ret
```

### `FileInterface::GetSize() const`

- **符号原名**：`__ZNK13FileInterface7GetSizeEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：11 行

```asm
00000000003ba6a4	sub	sp, sp, #0x20
00000000003ba6a8	stp	x29, x30, [sp, #0x10]
00000000003ba6ac	add	x29, sp, #0x10
00000000003ba6b0	str	xzr, [sp, #0x8]
00000000003ba6b4	add	x1, sp, #0x8
00000000003ba6b8	bl	__ZNK13FileInterface6GetEOFEPl
00000000003ba6bc	bl	__ZN14OSErrException10ThrowIfErrEs
00000000003ba6c0	ldr	x0, [sp, #0x8]
00000000003ba6c4	ldp	x29, x30, [sp, #0x10]
00000000003ba6c8	add	sp, sp, #0x20
00000000003ba6cc	ret
```

### `FileInterface::CloseBuffer()`

- **符号原名**：`__ZN13FileInterface11CloseBufferEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：11 行

```asm
00000000003ba8a0	stp	x20, x19, [sp, #-0x20]!
00000000003ba8a4	stp	x29, x30, [sp, #0x10]
00000000003ba8a8	add	x29, sp, #0x10
00000000003ba8ac	mov	x19, x0
00000000003ba8b0	bl	__ZN13FileInterface11FlushBufferEv
00000000003ba8b4	ldr	x0, [x19, #0x10]
00000000003ba8b8	bl	0x575d4c ; symbol stub for: _free
00000000003ba8bc	str	xzr, [x19, #0x10]
00000000003ba8c0	ldp	x29, x30, [sp, #0x10]
00000000003ba8c4	ldp	x20, x19, [sp], #0x20
00000000003ba8c8	ret
```

### `FileInterface::FileInterface()`

- **符号原名**：`__ZN13FileInterfaceC2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：10 行

```asm
00000000003ba060	adrp	x8, 745 ; 0x6a3000
00000000003ba064	add	x8, x8, #0xe78
00000000003ba068	str	x8, [x0]
00000000003ba06c	str	wzr, [x0, #0x8]
00000000003ba070	stur	wzr, [x0, #0xb]
00000000003ba074	movi.2d	v0, #0000000000000000
00000000003ba078	stp	q0, q0, [x0, #0x10]
00000000003ba07c	str	q0, [x0, #0x30]
00000000003ba080	str	xzr, [x0, #0x40]
00000000003ba084	ret
```

### `FileInterface::TestStationery(bool*) const`

- **符号原名**：`__ZNK13FileInterface14TestStationeryEPb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：9 行

```asm
00000000003ba630	ldr	w8, [x0, #0x8]
00000000003ba634	mov	w9, #0xb2ad
00000000003ba638	movk	w9, #0x8cb7, lsl #16
00000000003ba63c	add	w8, w8, w9
00000000003ba640	cmp	w8, #0x2
00000000003ba644	cset	w8, lo
00000000003ba648	strb	w8, [x1]
00000000003ba64c	mov	w0, #0x0
00000000003ba650	ret
```

