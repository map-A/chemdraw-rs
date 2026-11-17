# 类反汇编规范：`CwFile`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：46

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CwFile::~CwFile()` | 222 | Complex |
| `CwFile::CwFile()` | 19 | Medium |
| `CwFile::CwFile()` | 1 | Trivial/Inline |
| `CwFile::CwFile(boost::shared_ptr<WebDAVClientProtocol> const&)` | 19 | Medium |
| `CwFile::CwFile(boost::shared_ptr<WebDAVClientProtocol> const&)` | 1 | Trivial/Inline |
| `CwFile::CwFile(CwFile const&)` | 21 | Medium |
| `CwFile::CwFile(CwFile const&)` | 1 | Trivial/Inline |
| `CwFile::CwFile(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 74 | Complex |
| `CwFile::CwFile(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 1 | Trivial/Inline |
| `CwFile::CwFile(boost::shared_ptr<MacFileReference> const&)` | 21 | Medium |
| `CwFile::CwFile(boost::shared_ptr<MacFileReference> const&)` | 1 | Trivial/Inline |
| `CwFile::CwFile(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, CwFile const&)` | 53 | Complex |
| `CwFile::CwFile(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, CwFile const&)` | 1 | Trivial/Inline |
| `CwFile::GetDisplayPathW(bool, bool, __CFString const* const&, __CFString const* const&) const` | 39 | Complex |
| `CwFile::MakeStationery(bool)` | 34 | Complex |
| `CwFile::operator=(CwFile const&)` | 19 | Medium |
| `CwFile::operator==(CwFile const&) const` | 17 | Medium |
| `CwFile::operator!=(CwFile const&) const` | 19 | Medium |
| `CwFile::operator<(CwFile const&) const` | 63 | Complex |
| `CwFile::SetName(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 37 | Complex |
| `CwFile::GetReference() const` | 22 | Medium |
| `CwFile::CreateCFURL() const` | 3 | Trivial/Inline |
| `CwFile::GetNSURL() const` | 51 | Complex |
| `CwFile::GetEOFFromFileReference(long&) const` | 32 | Medium |
| `CwFile::SetEOFForFileReference(long)` | 8 | Medium |
| `CwFile::GetModTime(TimeRec*) const` | 32 | Medium |
| `CwFile::SetReadOnly(bool)` | 140 | Complex |
| `CwFile::IsNetworkPath() const` | 28 | Medium |
| `CwFile::TestExistFileReference() const` | 9 | Medium |
| `CwFile::GetFileTypeFromDisk(FinderFileType*)` | 89 | Complex |
| `CwFile::CreateFileForFileReference(unsigned int)` | 125 | Complex |
| `CwFile::CreateSubdirectory(std::__1::basic_string<char16_t, std::__1::char_traits<char16_t>, std::__1::allocator<char16_t>> const&) const` | 122 | Complex |
| `CwFile::CreateDirectoryWithIntermediateDirectories()` | 54 | Complex |
| `CwFile::DeleteFile()` | 52 | Complex |
| `CwFile::RenameFile(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 87 | Complex |
| `CwFile::Exchange(CwFile*)` | 93 | Complex |
| `CwFile::MoveFile(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 155 | Complex |
| `CwFile::OpenInFinder()` | 38 | Complex |
| `CwFile::OpenFileReference(unsigned int)` | 101 | Complex |
| `CwFile::CloseFileReference()` | 18 | Medium |
| `CwFile::WriteToFileReference(void const*, unsigned long)` | 35 | Complex |
| `CwFile::ReadFromFileReference(void*, unsigned long)` | 33 | Complex |
| `CwFile::GetPosRaw(unsigned long*) const` | 17 | Medium |
| `CwFile::SetPosRaw(long, FileSetPosMode)` | 34 | Complex |
| `CwFile::GetTempFile(CwFile*)` | 94 | Complex |
| `CwFile::~CwFile()` | 16 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CwFile::~CwFile()`

- **符号原名**：`__ZN6CwFileD1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：222 行

```asm
000000000001b30c	stp	x20, x19, [sp, #-0x20]!
000000000001b310	stp	x29, x30, [sp, #0x10]
000000000001b314	add	x29, sp, #0x10
000000000001b318	mov	x19, x0
000000000001b31c	adrp	x8, 1656 ; 0x693000
000000000001b320	add	x8, x8, #0x88
000000000001b324	add	x8, x8, #0x10
000000000001b328	str	x8, [x0]
000000000001b32c	ldr	x0, [x0, #0xb0]
000000000001b330	bl	0x575fd4 ; symbol stub for: _objc_release
000000000001b334	add	x0, x19, #0x48
000000000001b338	bl	__ZN16MacFileReferenceD1Ev
000000000001b33c	mov	x0, x19
000000000001b340	ldp	x29, x30, [sp, #0x10]
000000000001b344	ldp	x20, x19, [sp], #0x20
000000000001b348	b	__ZN13FileInterfaceD2Ev
___42-[CDTemplateManager isSearchPathAliasURL:]_block_invoke:
000000000001b34c	mov	w0, #0x1
000000000001b350	ret
-[CDTemplateManager willChangeValueForKey:]:
000000000001b354	sub	sp, sp, #0x40
000000000001b358	stp	x22, x21, [sp, #0x10]
000000000001b35c	stp	x20, x19, [sp, #0x20]
000000000001b360	stp	x29, x30, [sp, #0x30]
000000000001b364	add	x29, sp, #0x30
000000000001b368	mov	x20, x0
000000000001b36c	mov	x0, x2
000000000001b370	bl	0x575fe0 ; symbol stub for: _objc_retain
000000000001b374	mov	x19, x0
000000000001b378	adrp	x2, 1685 ; 0x6b0000
000000000001b37c	add	x2, x2, #0xf58 ; Objc cfstring ref: @"bad cfstring ref"
000000000001b380	bl	"_objc_msgSend$isEqualToString:"
000000000001b384	cbz	w0, 0x1b3e0
000000000001b388	ldr	x21, [x20, #0x8]
000000000001b38c	adrp	x8, 1709 ; 0x6c8000
000000000001b390	ldr	x22, [x8, #0x790] ; Objc class ref: bad class ref
000000000001b394	mov	x0, x21
000000000001b398	bl	_objc_msgSend$count
000000000001b39c	mov	x3, x0
000000000001b3a0	mov	x0, x22
000000000001b3a4	mov	x2, #0x0
000000000001b3a8	bl	"_objc_msgSend$indexSetWithIndexesInRange:"
000000000001b3ac	mov	x29, x29
000000000001b3b0	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000001b3b4	mov	x22, x0
000000000001b3b8	adrp	x8, 1711 ; 0x6ca000
000000000001b3bc	ldr	x5, [x8, #0xb20]
000000000001b3c0	adrp	x4, 1685 ; 0x6b0000
000000000001b3c4	add	x4, x4, #0xf78 ; Objc cfstring ref: @"bad cfstring ref"
000000000001b3c8	mov	x0, x21
000000000001b3cc	mov	x2, x20
000000000001b3d0	mov	x3, x22
000000000001b3d4	bl	"_objc_msgSend$removeObserver:fromObjectsAtIndexes:forKeyPath:context:"
000000000001b3d8	mov	x0, x22
000000000001b3dc	bl	0x575fd4 ; symbol stub for: _objc_release
000000000001b3e0	adrp	x8, 1709 ; 0x6c8000
000000000001b3e4	ldr	x8, [x8, #0xc58] ; Objc class ref: bad class ref
000000000001b3e8	stp	x20, x8, [sp]
000000000001b3ec	adrp	x8, 1709 ; 0x6c8000
000000000001b3f0	ldr	x1, [x8, #0x608]
000000000001b3f4	mov	x0, sp
000000000001b3f8	mov	x2, x19
000000000001b3fc	bl	0x575f98 ; Objc message: _objc_msgSendSuper2
000000000001b400	mov	x0, x19
000000000001b404	bl	0x575fd4 ; symbol stub for: _objc_release
000000000001b408	ldp	x29, x30, [sp, #0x30]
000000000001b40c	ldp	x20, x19, [sp, #0x20]
000000000001b410	ldp	x22, x21, [sp, #0x10]
000000000001b414	add	sp, sp, #0x40
000000000001b418	ret
000000000001b41c	mov	x20, x0
000000000001b420	mov	x0, x22
000000000001b424	bl	0x575fd4 ; symbol stub for: _objc_release
000000000001b428	b	0x1b430
000000000001b42c	mov	x20, x0
000000000001b430	mov	x0, x19
000000000001b434	bl	0x575fd4 ; symbol stub for: _objc_release
000000000001b438	mov	x0, x20
000000000001b43c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
-[CDTemplateManager didChangeValueForKey:]:
000000000001b440	sub	sp, sp, #0x40
000000000001b444	stp	x22, x21, [sp, #0x10]
000000000001b448	stp	x20, x19, [sp, #0x20]
000000000001b44c	stp	x29, x30, [sp, #0x30]
000000000001b450	add	x29, sp, #0x30
000000000001b454	mov	x20, x0
000000000001b458	mov	x0, x2
000000000001b45c	bl	0x575fe0 ; symbol stub for: _objc_retain
000000000001b460	mov	x19, x0
000000000001b464	adrp	x2, 1685 ; 0x6b0000
000000000001b468	add	x2, x2, #0xf58 ; Objc cfstring ref: @"bad cfstring ref"
000000000001b46c	bl	"_objc_msgSend$isEqualToString:"
000000000001b470	cbz	w0, 0x1b4d0
000000000001b474	ldr	x21, [x20, #0x8]
000000000001b478	adrp	x8, 1709 ; 0x6c8000
000000000001b47c	ldr	x22, [x8, #0x790] ; Objc class ref: bad class ref
000000000001b480	mov	x0, x21
000000000001b484	bl	_objc_msgSend$count
000000000001b488	mov	x3, x0
000000000001b48c	mov	x0, x22
000000000001b490	mov	x2, #0x0
000000000001b494	bl	"_objc_msgSend$indexSetWithIndexesInRange:"
000000000001b498	mov	x29, x29
000000000001b49c	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000001b4a0	mov	x22, x0
000000000001b4a4	adrp	x8, 1711 ; 0x6ca000
000000000001b4a8	ldr	x6, [x8, #0xb20]
000000000001b4ac	adrp	x4, 1685 ; 0x6b0000
000000000001b4b0	add	x4, x4, #0xf78 ; Objc cfstring ref: @"bad cfstring ref"
000000000001b4b4	mov	x0, x21
000000000001b4b8	mov	x2, x20
000000000001b4bc	mov	x3, x22
000000000001b4c0	mov	x5, #0x0
000000000001b4c4	bl	"_objc_msgSend$addObserver:toObjectsAtIndexes:forKeyPath:options:context:"
000000000001b4c8	mov	x0, x22
000000000001b4cc	bl	0x575fd4 ; symbol stub for: _objc_release
000000000001b4d0	adrp	x8, 1709 ; 0x6c8000
000000000001b4d4	ldr	x8, [x8, #0xc58] ; Objc class ref: bad class ref
000000000001b4d8	stp	x20, x8, [sp]
000000000001b4dc	adrp	x8, 1706 ; 0x6c5000
000000000001b4e0	ldr	x1, [x8, #0x8a8]
000000000001b4e4	mov	x0, sp
000000000001b4e8	mov	x2, x19
000000000001b4ec	bl	0x575f98 ; Objc message: _objc_msgSendSuper2
000000000001b4f0	mov	x0, x19
000000000001b4f4	bl	0x575fd4 ; symbol stub for: _objc_release
000000000001b4f8	ldp	x29, x30, [sp, #0x30]
000000000001b4fc	ldp	x20, x19, [sp, #0x20]
000000000001b500	ldp	x22, x21, [sp, #0x10]
000000000001b504	add	sp, sp, #0x40
000000000001b508	ret
000000000001b50c	mov	x20, x0
000000000001b510	mov	x0, x22
000000000001b514	bl	0x575fd4 ; symbol stub for: _objc_release
000000000001b518	b	0x1b520
000000000001b51c	mov	x20, x0
000000000001b520	mov	x0, x19
000000000001b524	bl	0x575fd4 ; symbol stub for: _objc_release
000000000001b528	mov	x0, x20
000000000001b52c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
-[CDTemplateManager observeValueForKeyPath:ofObject:change:context:]:
000000000001b530	sub	sp, sp, #0x50
000000000001b534	stp	x24, x23, [sp, #0x10]
000000000001b538	stp	x22, x21, [sp, #0x20]
000000000001b53c	stp	x20, x19, [sp, #0x30]
000000000001b540	stp	x29, x30, [sp, #0x40]
000000000001b544	add	x29, sp, #0x40
000000000001b548	mov	x21, x5
000000000001b54c	mov	x22, x4
000000000001b550	mov	x20, x3
000000000001b554	mov	x23, x0
000000000001b558	mov	x0, x2
000000000001b55c	bl	0x575fe0 ; symbol stub for: _objc_retain
000000000001b560	mov	x19, x0
000000000001b564	mov	x0, x20
000000000001b568	bl	0x575fe0 ; symbol stub for: _objc_retain
000000000001b56c	mov	x20, x0
000000000001b570	mov	x0, x22
000000000001b574	bl	0x575fe0 ; symbol stub for: _objc_retain
000000000001b578	mov	x22, x0
000000000001b57c	adrp	x8, 1711 ; 0x6ca000
000000000001b580	ldr	x8, [x8, #0xb20]
000000000001b584	cmp	x8, x21
000000000001b588	b.eq	0x1b5bc
000000000001b58c	adrp	x8, 1709 ; 0x6c8000
000000000001b590	ldr	x8, [x8, #0xc58] ; Objc class ref: bad class ref
000000000001b594	stp	x23, x8, [sp]
000000000001b598	adrp	x8, 1707 ; 0x6c6000
000000000001b59c	ldr	x1, [x8, #0xad0]
000000000001b5a0	mov	x0, sp
000000000001b5a4	mov	x2, x19
000000000001b5a8	mov	x3, x20
000000000001b5ac	mov	x4, x22
000000000001b5b0	mov	x5, x21
000000000001b5b4	bl	0x575f98 ; Objc message: _objc_msgSendSuper2
000000000001b5b8	b	0x1b5c4
000000000001b5bc	mov	x0, x23
000000000001b5c0	bl	_objc_msgSend$postUpdateUINotification
000000000001b5c4	mov	x0, x22
000000000001b5c8	bl	0x575fd4 ; symbol stub for: _objc_release
000000000001b5cc	mov	x0, x20
000000000001b5d0	bl	0x575fd4 ; symbol stub for: _objc_release
000000000001b5d4	mov	x0, x19
000000000001b5d8	bl	0x575fd4 ; symbol stub for: _objc_release
000000000001b5dc	ldp	x29, x30, [sp, #0x40]
000000000001b5e0	ldp	x20, x19, [sp, #0x30]
000000000001b5e4	ldp	x22, x21, [sp, #0x20]
000000000001b5e8	ldp	x24, x23, [sp, #0x10]
000000000001b5ec	add	sp, sp, #0x50
000000000001b5f0	ret
000000000001b5f4	mov	x21, x0
000000000001b5f8	mov	x0, x22
000000000001b5fc	bl	0x575fd4 ; symbol stub for: _objc_release
000000000001b600	mov	x0, x20
000000000001b604	bl	0x575fd4 ; symbol stub for: _objc_release
000000000001b608	mov	x0, x19
000000000001b60c	bl	0x575fd4 ; symbol stub for: _objc_release
000000000001b610	mov	x0, x21
000000000001b614	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
-[CDTemplateManager templateToolSelection]:
000000000001b618	stp	x29, x30, [sp, #-0x10]!
000000000001b61c	mov	x29, sp
000000000001b620	add	x0, x0, #0x10
000000000001b624	bl	0x575f8c ; symbol stub for: _objc_loadWeakRetained
000000000001b628	ldp	x29, x30, [sp], #0x10
000000000001b62c	b	0x575f14 ; symbol stub for: _objc_autoreleaseReturnValue
-[CDTemplateManager setTemplateToolSelection:]:
000000000001b630	mov	x1, x2
000000000001b634	add	x0, x0, #0x10
000000000001b638	b	0x576040 ; symbol stub for: _objc_storeWeak
-[CDTemplateManager .cxx_destruct]:
000000000001b63c	stp	x20, x19, [sp, #-0x20]!
000000000001b640	stp	x29, x30, [sp, #0x10]
000000000001b644	add	x29, sp, #0x10
000000000001b648	mov	x19, x0
000000000001b64c	add	x0, x0, #0x10
000000000001b650	bl	0x575f44 ; symbol stub for: _objc_destroyWeak
000000000001b654	add	x0, x19, #0x8
000000000001b658	mov	x1, #0x0
000000000001b65c	ldp	x29, x30, [sp, #0x10]
000000000001b660	ldp	x20, x19, [sp], #0x20
000000000001b664	b	0x576034 ; symbol stub for: _objc_storeStrong
```

### `CwFile::MoveFile(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN6CwFile8MoveFileERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：155 行

```asm
00000000001f9734	sub	sp, sp, #0xe0
00000000001f9738	stp	x28, x27, [sp, #0x80]
00000000001f973c	stp	x26, x25, [sp, #0x90]
00000000001f9740	stp	x24, x23, [sp, #0xa0]
00000000001f9744	stp	x22, x21, [sp, #0xb0]
00000000001f9748	stp	x20, x19, [sp, #0xc0]
00000000001f974c	stp	x29, x30, [sp, #0xd0]
00000000001f9750	add	x29, sp, #0xd0
00000000001f9754	mov	x24, x0
00000000001f9758	adrp	x8, 1231 ; 0x6c8000
00000000001f975c	ldr	x19, [x8, #0x798] ; Objc class ref: bad class ref
00000000001f9760	adrp	x8, 1231 ; 0x6c8000
00000000001f9764	ldr	x0, [x8, #0x778] ; Objc class ref: bad class ref
00000000001f9768	mov	x2, x1
00000000001f976c	bl	"_objc_msgSend$stringWithStdUTF8String:"
00000000001f9770	mov	x29, x29
00000000001f9774	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000001f9778	mov	x20, x0
00000000001f977c	mov	x0, x19
00000000001f9780	mov	x2, x20
00000000001f9784	bl	"_objc_msgSend$fileURLWithPath:"
00000000001f9788	mov	x29, x29
00000000001f978c	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000001f9790	mov	x19, x0
00000000001f9794	mov	x0, x20
00000000001f9798	bl	0x575fd4 ; symbol stub for: _objc_release
00000000001f979c	mov	x0, x24
00000000001f97a0	bl	__ZNK6CwFile8GetNSURLEv
00000000001f97a4	mov	x29, x29
00000000001f97a8	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000001f97ac	mov	x20, x0
00000000001f97b0	adrp	x8, 1231 ; 0x6c8000
00000000001f97b4	ldr	x0, [x8, #0x7c8] ; Objc class ref: bad class ref
00000000001f97b8	bl	_objc_msgSend$defaultManager
00000000001f97bc	mov	x29, x29
00000000001f97c0	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000001f97c4	mov	x21, x0
00000000001f97c8	stp	xzr, xzr, [x29, #-0x60]
00000000001f97cc	sub	x6, x29, #0x58
00000000001f97d0	sub	x7, x29, #0x60
00000000001f97d4	mov	x2, x19
00000000001f97d8	mov	x3, x20
00000000001f97dc	mov	x4, #0x0
00000000001f97e0	mov	x5, #0x0
00000000001f97e4	bl	"_objc_msgSend$replaceItemAtURL:withItemAtURL:backupItemName:options:resultingItemURL:error:"
00000000001f97e8	mov	x25, x0
00000000001f97ec	ldur	x0, [x29, #-0x58]
00000000001f97f0	bl	0x575fe0 ; symbol stub for: _objc_retain
00000000001f97f4	mov	x22, x0
00000000001f97f8	ldur	x0, [x29, #-0x60]
00000000001f97fc	bl	0x575fe0 ; symbol stub for: _objc_retain
00000000001f9800	mov	x23, x0
00000000001f9804	tbz	w25, #0x0, 0x1f9870
00000000001f9808	add	x0, sp, #0x8
00000000001f980c	mov	x1, x22
00000000001f9810	bl	__ZN16MacFileReferenceC1EP5NSURL
00000000001f9814	add	x0, x24, #0x48
00000000001f9818	add	x1, sp, #0x8
00000000001f981c	bl	__ZN16MacFileReferenceaSERKS_
00000000001f9820	add	x0, sp, #0x8
00000000001f9824	bl	__ZN16MacFileReferenceD1Ev
00000000001f9828	mov	x0, x21
00000000001f982c	bl	0x575fd4 ; symbol stub for: _objc_release
00000000001f9830	mov	x0, x23
00000000001f9834	bl	0x575fd4 ; symbol stub for: _objc_release
00000000001f9838	mov	x0, x22
00000000001f983c	bl	0x575fd4 ; symbol stub for: _objc_release
00000000001f9840	mov	x0, x20
00000000001f9844	bl	0x575fd4 ; symbol stub for: _objc_release
00000000001f9848	mov	x0, x19
00000000001f984c	bl	0x575fd4 ; symbol stub for: _objc_release
00000000001f9850	ldp	x29, x30, [sp, #0xd0]
00000000001f9854	ldp	x20, x19, [sp, #0xc0]
00000000001f9858	ldp	x22, x21, [sp, #0xb0]
00000000001f985c	ldp	x24, x23, [sp, #0xa0]
00000000001f9860	ldp	x26, x25, [sp, #0x90]
00000000001f9864	ldp	x28, x27, [sp, #0x80]
00000000001f9868	add	sp, sp, #0xe0
00000000001f986c	ret
00000000001f9870	mov	w0, #0x10
00000000001f9874	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
00000000001f9878	mov	x25, x0
00000000001f987c	mov	x0, x23
00000000001f9880	bl	_objc_msgSend$localizedDescription
00000000001f9884	mov	x29, x29
00000000001f9888	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000001f988c	mov	x26, x0
00000000001f9890	cbnz	x0, 0x1f98a0
00000000001f9894	stp	xzr, xzr, [sp, #0x8]
00000000001f9898	str	xzr, [sp, #0x18]
00000000001f989c	b	0x1f98ac
00000000001f98a0	add	x8, sp, #0x8
00000000001f98a4	mov	x0, x26
00000000001f98a8	bl	_objc_msgSend$stdUTF8String
00000000001f98ac	mov	w27, #0x1
00000000001f98b0	add	x1, sp, #0x8
00000000001f98b4	mov	x0, x25
00000000001f98b8	bl	0x5753f8 ; symbol stub for: __ZNSt13runtime_errorC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000001f98bc	mov	w27, #0x0
00000000001f98c0	adrp	x1, 1153 ; 0x67a000
00000000001f98c4	ldr	x1, [x1, #0x968] ; literal pool symbol address: __ZTISt13runtime_error
00000000001f98c8	adrp	x2, 1153 ; 0x67a000
00000000001f98cc	ldr	x2, [x2, #0x2e8] ; literal pool symbol address: __ZNSt13runtime_errorD1Ev
00000000001f98d0	mov	x0, x25
00000000001f98d4	bl	0x575a58 ; symbol stub for: ___cxa_throw
00000000001f98d8	brk	#0x1
00000000001f98dc	mov	x24, x0
00000000001f98e0	mov	x0, x26
00000000001f98e4	bl	0x575fd4 ; symbol stub for: _objc_release
00000000001f98e8	b	0x1f9924
00000000001f98ec	mov	x24, x0
00000000001f98f0	ldrsb	w8, [sp, #0x1f]
00000000001f98f4	tbz	w8, #0x1f, 0x1f9910
00000000001f98f8	ldr	x0, [sp, #0x8]
00000000001f98fc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001f9900	mov	x0, x26
00000000001f9904	bl	0x575fd4 ; symbol stub for: _objc_release
00000000001f9908	tbnz	w27, #0x0, 0x1f9924
00000000001f990c	b	0x1f9954
00000000001f9910	mov	x0, x26
00000000001f9914	bl	0x575fd4 ; symbol stub for: _objc_release
00000000001f9918	cbnz	w27, 0x1f9924
00000000001f991c	b	0x1f9954
00000000001f9920	mov	x24, x0
00000000001f9924	mov	x0, x25
00000000001f9928	bl	0x575a10 ; symbol stub for: ___cxa_free_exception
00000000001f992c	b	0x1f9954
00000000001f9930	mov	x24, x0
00000000001f9934	add	x0, sp, #0x8
00000000001f9938	bl	__ZN16MacFileReferenceD1Ev
00000000001f993c	b	0x1f9954
00000000001f9940	mov	x24, x0
00000000001f9944	b	0x1f9954
00000000001f9948	mov	x24, x0
00000000001f994c	mov	x22, #0x0
00000000001f9950	mov	x23, #0x0
00000000001f9954	mov	x0, x21
00000000001f9958	bl	0x575fd4 ; symbol stub for: _objc_release
00000000001f995c	mov	x0, x23
00000000001f9960	bl	0x575fd4 ; symbol stub for: _objc_release
00000000001f9964	mov	x0, x22
00000000001f9968	bl	0x575fd4 ; symbol stub for: _objc_release
00000000001f996c	b	0x1f9974
00000000001f9970	mov	x24, x0
00000000001f9974	mov	x0, x20
00000000001f9978	bl	0x575fd4 ; symbol stub for: _objc_release
00000000001f997c	mov	x0, x19
00000000001f9980	bl	0x575fd4 ; symbol stub for: _objc_release
00000000001f9984	mov	x0, x24
00000000001f9988	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
00000000001f998c	mov	x24, x0
00000000001f9990	b	0x1f997c
00000000001f9994	mov	x24, x0
00000000001f9998	mov	x0, x20
00000000001f999c	b	0x1f9980
```

### `CwFile::SetReadOnly(bool)`

- **符号原名**：`__ZN6CwFile11SetReadOnlyEb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：140 行

```asm
00000000001f89a0	sub	sp, sp, #0x80
00000000001f89a4	stp	x24, x23, [sp, #0x40]
00000000001f89a8	stp	x22, x21, [sp, #0x50]
00000000001f89ac	stp	x20, x19, [sp, #0x60]
00000000001f89b0	stp	x29, x30, [sp, #0x70]
00000000001f89b4	add	x29, sp, #0x70
00000000001f89b8	mov	x20, x1
00000000001f89bc	adrp	x8, 1154 ; 0x67a000
00000000001f89c0	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
00000000001f89c4	ldr	x8, [x8]
00000000001f89c8	str	x8, [sp, #0x38]
00000000001f89cc	add	x21, x0, #0x48
00000000001f89d0	mov	x0, x21
00000000001f89d4	bl	__ZNK16MacFileReference14ActuallyExistsEv
00000000001f89d8	cbz	w0, 0x1f8a80
00000000001f89dc	adrp	x8, 1232 ; 0x6c8000
00000000001f89e0	ldr	x0, [x8, #0x7c8] ; Objc class ref: bad class ref
00000000001f89e4	bl	_objc_msgSend$defaultManager
00000000001f89e8	mov	x29, x29
00000000001f89ec	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000001f89f0	mov	x19, x0
00000000001f89f4	adrp	x8, 1152 ; 0x678000
00000000001f89f8	ldr	x8, [x8, #0x640] ; literal pool symbol address: _NSFilePosixPermissions
00000000001f89fc	ldr	x8, [x8]
00000000001f8a00	cbz	w20, 0x1f8a88
00000000001f8a04	str	x8, [sp, #0x28]
00000000001f8a08	adrp	x8, 1213 ; 0x6b5000
00000000001f8a0c	add	x8, x8, #0x268
00000000001f8a10	str	x8, [sp, #0x30]
00000000001f8a14	adrp	x8, 1232 ; 0x6c8000
00000000001f8a18	ldr	x0, [x8, #0x828] ; Objc class ref: bad class ref
00000000001f8a1c	add	x2, sp, #0x30
00000000001f8a20	add	x3, sp, #0x28
00000000001f8a24	mov	w4, #0x1
00000000001f8a28	bl	"_objc_msgSend$dictionaryWithObjects:forKeys:count:"
00000000001f8a2c	mov	x29, x29
00000000001f8a30	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000001f8a34	mov	x20, x0
00000000001f8a38	mov	x0, x21
00000000001f8a3c	mov	w1, #0x0
00000000001f8a40	bl	__ZNK16MacFileReference8GetNSURLEb
00000000001f8a44	mov	x29, x29
00000000001f8a48	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000001f8a4c	mov	x21, x0
00000000001f8a50	bl	_objc_msgSend$path
00000000001f8a54	mov	x29, x29
00000000001f8a58	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000001f8a5c	mov	x22, x0
00000000001f8a60	str	xzr, [sp, #0x10]
00000000001f8a64	add	x23, sp, #0x10
00000000001f8a68	add	x4, sp, #0x10
00000000001f8a6c	mov	x0, x19
00000000001f8a70	mov	x2, x20
00000000001f8a74	mov	x3, x22
00000000001f8a78	bl	"_objc_msgSend$setAttributes:ofItemAtPath:error:"
00000000001f8a7c	b	0x1f8b00
00000000001f8a80	mov	w19, #0xffd5
00000000001f8a84	b	0x1f8b40
00000000001f8a88	str	x8, [sp, #0x18]
00000000001f8a8c	adrp	x8, 1213 ; 0x6b5000
00000000001f8a90	add	x8, x8, #0x280
00000000001f8a94	str	x8, [sp, #0x20]
00000000001f8a98	adrp	x8, 1232 ; 0x6c8000
00000000001f8a9c	ldr	x0, [x8, #0x828] ; Objc class ref: bad class ref
00000000001f8aa0	add	x2, sp, #0x20
00000000001f8aa4	add	x3, sp, #0x18
00000000001f8aa8	mov	w4, #0x1
00000000001f8aac	bl	"_objc_msgSend$dictionaryWithObjects:forKeys:count:"
00000000001f8ab0	mov	x29, x29
00000000001f8ab4	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000001f8ab8	mov	x20, x0
00000000001f8abc	mov	x0, x21
00000000001f8ac0	mov	w1, #0x0
00000000001f8ac4	bl	__ZNK16MacFileReference8GetNSURLEb
00000000001f8ac8	mov	x29, x29
00000000001f8acc	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000001f8ad0	mov	x21, x0
00000000001f8ad4	bl	_objc_msgSend$path
00000000001f8ad8	mov	x29, x29
00000000001f8adc	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000001f8ae0	mov	x22, x0
00000000001f8ae4	str	xzr, [sp, #0x8]
00000000001f8ae8	add	x23, sp, #0x8
00000000001f8aec	add	x4, sp, #0x8
00000000001f8af0	mov	x0, x19
00000000001f8af4	mov	x2, x20
00000000001f8af8	mov	x3, x22
00000000001f8afc	bl	"_objc_msgSend$setAttributes:ofItemAtPath:error:"
00000000001f8b00	ldr	x0, [x23]
00000000001f8b04	bl	0x575fe0 ; symbol stub for: _objc_retain
00000000001f8b08	mov	x23, x0
00000000001f8b0c	mov	x0, x22
00000000001f8b10	bl	0x575fd4 ; symbol stub for: _objc_release
00000000001f8b14	mov	x0, x21
00000000001f8b18	bl	0x575fd4 ; symbol stub for: _objc_release
00000000001f8b1c	mov	x0, x20
00000000001f8b20	bl	0x575fd4 ; symbol stub for: _objc_release
00000000001f8b24	mov	x0, x19
00000000001f8b28	bl	0x575fd4 ; symbol stub for: _objc_release
00000000001f8b2c	cmp	x23, #0x0
00000000001f8b30	mov	w8, #-0x2b
00000000001f8b34	csel	w19, wzr, w8, eq
00000000001f8b38	mov	x0, x23
00000000001f8b3c	bl	0x575fd4 ; symbol stub for: _objc_release
00000000001f8b40	ldr	x8, [sp, #0x38]
00000000001f8b44	adrp	x9, 1154 ; 0x67a000
00000000001f8b48	ldr	x9, [x9, #0xd70] ; literal pool symbol address: ___stack_chk_guard
00000000001f8b4c	ldr	x9, [x9]
00000000001f8b50	cmp	x9, x8
00000000001f8b54	b.ne	0x1f8b74
00000000001f8b58	sxth	w0, w19
00000000001f8b5c	ldp	x29, x30, [sp, #0x70]
00000000001f8b60	ldp	x20, x19, [sp, #0x60]
00000000001f8b64	ldp	x22, x21, [sp, #0x50]
00000000001f8b68	ldp	x24, x23, [sp, #0x40]
00000000001f8b6c	add	sp, sp, #0x80
00000000001f8b70	ret
00000000001f8b74	bl	0x575ac4 ; symbol stub for: ___stack_chk_fail
00000000001f8b78	b	0x1f8b88
00000000001f8b7c	b	0x1f8b9c
00000000001f8b80	b	0x1f8bac
00000000001f8b84	b	0x1f8bbc
00000000001f8b88	mov	x1, x22
00000000001f8b8c	mov	x22, x0
00000000001f8b90	mov	x0, x1
00000000001f8b94	bl	0x575fd4 ; symbol stub for: _objc_release
00000000001f8b98	b	0x1f8ba0
00000000001f8b9c	mov	x22, x0
00000000001f8ba0	mov	x0, x21
00000000001f8ba4	bl	0x575fd4 ; symbol stub for: _objc_release
00000000001f8ba8	b	0x1f8bb0
00000000001f8bac	mov	x22, x0
00000000001f8bb0	mov	x0, x20
00000000001f8bb4	bl	0x575fd4 ; symbol stub for: _objc_release
00000000001f8bb8	b	0x1f8bc0
00000000001f8bbc	mov	x22, x0
00000000001f8bc0	mov	x0, x19
00000000001f8bc4	bl	0x575fd4 ; symbol stub for: _objc_release
00000000001f8bc8	mov	x0, x22
00000000001f8bcc	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CwFile::CreateFileForFileReference(unsigned int)`

- **符号原名**：`__ZN6CwFile26CreateFileForFileReferenceEj`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：125 行

```asm
00000000001f8dc8	sub	sp, sp, #0x60
00000000001f8dcc	stp	x24, x23, [sp, #0x20]
00000000001f8dd0	stp	x22, x21, [sp, #0x30]
00000000001f8dd4	stp	x20, x19, [sp, #0x40]
00000000001f8dd8	stp	x29, x30, [sp, #0x50]
00000000001f8ddc	add	x29, sp, #0x50
00000000001f8de0	mov	x21, x1
00000000001f8de4	mov	x20, x0
00000000001f8de8	adrp	x8, 1154 ; 0x67a000
00000000001f8dec	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
00000000001f8df0	ldr	x8, [x8]
00000000001f8df4	str	x8, [sp, #0x18]
00000000001f8df8	add	x22, x0, #0x48
00000000001f8dfc	mov	x0, x22
00000000001f8e00	bl	__ZNK16MacFileReference14ActuallyExistsEv
00000000001f8e04	tbnz	w0, #0x0, 0x1f8ed8
00000000001f8e08	adrp	x8, 1232 ; 0x6c8000
00000000001f8e0c	ldr	x0, [x8, #0x7c8] ; Objc class ref: bad class ref
00000000001f8e10	bl	_objc_msgSend$defaultManager
00000000001f8e14	mov	x29, x29
00000000001f8e18	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000001f8e1c	mov	x19, x0
00000000001f8e20	adrp	x8, 1152 ; 0x678000
00000000001f8e24	ldr	x8, [x8, #0x628] ; literal pool symbol address: _NSFileHFSCreatorCode
00000000001f8e28	ldr	x8, [x8]
00000000001f8e2c	str	x8, [sp, #0x8]
00000000001f8e30	adrp	x8, 1232 ; 0x6c8000
00000000001f8e34	ldr	x0, [x8, #0x830] ; Objc class ref: bad class ref
00000000001f8e38	mov	x2, x21
00000000001f8e3c	bl	"_objc_msgSend$numberWithUnsignedInt:"
00000000001f8e40	mov	x29, x29
00000000001f8e44	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000001f8e48	mov	x23, x0
00000000001f8e4c	str	x0, [sp, #0x10]
00000000001f8e50	adrp	x8, 1232 ; 0x6c8000
00000000001f8e54	ldr	x0, [x8, #0x828] ; Objc class ref: bad class ref
00000000001f8e58	add	x2, sp, #0x10
00000000001f8e5c	add	x3, sp, #0x8
00000000001f8e60	mov	w4, #0x1
00000000001f8e64	bl	"_objc_msgSend$dictionaryWithObjects:forKeys:count:"
00000000001f8e68	mov	x29, x29
00000000001f8e6c	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000001f8e70	mov	x21, x0
00000000001f8e74	mov	x0, x23
00000000001f8e78	bl	0x575fd4 ; symbol stub for: _objc_release
00000000001f8e7c	mov	x0, x22
00000000001f8e80	mov	w1, #0x0
00000000001f8e84	bl	__ZNK16MacFileReference8GetNSURLEb
00000000001f8e88	mov	x29, x29
00000000001f8e8c	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000001f8e90	mov	x22, x0
00000000001f8e94	bl	_objc_msgSend$path
00000000001f8e98	mov	x29, x29
00000000001f8e9c	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000001f8ea0	mov	x23, x0
00000000001f8ea4	mov	x0, x19
00000000001f8ea8	mov	x2, x23
00000000001f8eac	mov	x3, #0x0
00000000001f8eb0	mov	x4, x21
00000000001f8eb4	bl	"_objc_msgSend$createFileAtPath:contents:attributes:"
00000000001f8eb8	mov	x0, x23
00000000001f8ebc	bl	0x575fd4 ; symbol stub for: _objc_release
00000000001f8ec0	mov	x0, x22
00000000001f8ec4	bl	0x575fd4 ; symbol stub for: _objc_release
00000000001f8ec8	mov	x0, x21
00000000001f8ecc	bl	0x575fd4 ; symbol stub for: _objc_release
00000000001f8ed0	mov	x0, x19
00000000001f8ed4	bl	0x575fd4 ; symbol stub for: _objc_release
00000000001f8ed8	str	xzr, [sp]
00000000001f8edc	mov	x19, #0x0
00000000001f8ee0	mov	x1, sp
00000000001f8ee4	mov	x0, x20
00000000001f8ee8	bl	__ZN12_GLOBAL__N_127CreateNSFileHandleForCwFileERK6CwFilePU15__autoreleasingP7NSError
00000000001f8eec	mov	x29, x29
00000000001f8ef0	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000001f8ef4	mov	x21, x0
00000000001f8ef8	ldr	x0, [sp]
00000000001f8efc	bl	0x575fe0 ; symbol stub for: _objc_retain
00000000001f8f00	mov	x19, x0
00000000001f8f04	ldr	x0, [x20, #0xb0]
00000000001f8f08	str	x21, [x20, #0xb0]
00000000001f8f0c	bl	0x575fd4 ; symbol stub for: _objc_release
00000000001f8f10	cbz	x19, 0x1f8f24
00000000001f8f14	mov	x0, x19
00000000001f8f18	bl	_objc_msgSend$OSStatus
00000000001f8f1c	mov	x20, x0
00000000001f8f20	b	0x1f8f28
00000000001f8f24	mov	w20, #0x0
00000000001f8f28	mov	x0, x19
00000000001f8f2c	bl	0x575fd4 ; symbol stub for: _objc_release
00000000001f8f30	ldr	x8, [sp, #0x18]
00000000001f8f34	adrp	x9, 1154 ; 0x67a000
00000000001f8f38	ldr	x9, [x9, #0xd70] ; literal pool symbol address: ___stack_chk_guard
00000000001f8f3c	ldr	x9, [x9]
00000000001f8f40	cmp	x9, x8
00000000001f8f44	b.ne	0x1f8f64
00000000001f8f48	sxth	w0, w20
00000000001f8f4c	ldp	x29, x30, [sp, #0x50]
00000000001f8f50	ldp	x20, x19, [sp, #0x40]
00000000001f8f54	ldp	x22, x21, [sp, #0x30]
00000000001f8f58	ldp	x24, x23, [sp, #0x20]
00000000001f8f5c	add	sp, sp, #0x60
00000000001f8f60	ret
00000000001f8f64	bl	0x575ac4 ; symbol stub for: ___stack_chk_fail
00000000001f8f68	mov	x20, x0
00000000001f8f6c	mov	x0, x23
00000000001f8f70	bl	0x575fd4 ; symbol stub for: _objc_release
00000000001f8f74	b	0x1f8f7c
00000000001f8f78	mov	x20, x0
00000000001f8f7c	mov	x0, x22
00000000001f8f80	bl	0x575fd4 ; symbol stub for: _objc_release
00000000001f8f84	b	0x1f8f8c
00000000001f8f88	mov	x20, x0
00000000001f8f8c	mov	x0, x21
00000000001f8f90	b	0x1f8f9c
00000000001f8f94	mov	x20, x0
00000000001f8f98	mov	x0, x23
00000000001f8f9c	bl	0x575fd4 ; symbol stub for: _objc_release
00000000001f8fa0	b	0x1f8fac
00000000001f8fa4	b	0x1f8fa8
00000000001f8fa8	mov	x20, x0
00000000001f8fac	mov	x0, x19
00000000001f8fb0	bl	0x575fd4 ; symbol stub for: _objc_release
00000000001f8fb4	mov	x0, x20
00000000001f8fb8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CwFile::CreateSubdirectory(std::__1::basic_string<char16_t, std::__1::char_traits<char16_t>, std::__1::allocator<char16_t>> const&) const`

- **符号原名**：`__ZNK6CwFile18CreateSubdirectoryERKNSt3__112basic_stringIDsNS0_11char_traitsIDsEENS0_9allocatorIDsEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：122 行

```asm
00000000001f90d4	sub	sp, sp, #0x70
00000000001f90d8	stp	x26, x25, [sp, #0x20]
00000000001f90dc	stp	x24, x23, [sp, #0x30]
00000000001f90e0	stp	x22, x21, [sp, #0x40]
00000000001f90e4	stp	x20, x19, [sp, #0x50]
00000000001f90e8	stp	x29, x30, [sp, #0x60]
00000000001f90ec	add	x29, sp, #0x60
00000000001f90f0	mov	x19, x8
00000000001f90f4	add	x0, x0, #0x48
00000000001f90f8	bl	__ZNK16MacFileReference15GetNamedSubItemERKNSt3__112basic_stringIDsNS0_11char_traitsIDsEENS0_9allocatorIDsEEEE
00000000001f90fc	ldr	x0, [x19]
00000000001f9100	ldr	x8, [x0]
00000000001f9104	ldr	x8, [x8, #0x70]
00000000001f9108	blr	x8
00000000001f910c	cbz	w0, 0x1f9124
00000000001f9110	ldr	x0, [x19]
00000000001f9114	ldr	x8, [x0]
00000000001f9118	ldr	x8, [x8, #0x68]
00000000001f911c	blr	x8
00000000001f9120	tbnz	w0, #0x0, 0x1f919c
00000000001f9124	adrp	x8, 1231 ; 0x6c8000
00000000001f9128	ldr	x0, [x8, #0x7c8] ; Objc class ref: bad class ref
00000000001f912c	bl	_objc_msgSend$defaultManager
00000000001f9130	mov	x29, x29
00000000001f9134	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000001f9138	mov	x20, x0
00000000001f913c	ldr	x0, [x19]
00000000001f9140	mov	w1, #0x0
00000000001f9144	bl	__ZNK16MacFileReference8GetNSURLEb
00000000001f9148	mov	x29, x29
00000000001f914c	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000001f9150	mov	x22, x0
00000000001f9154	str	xzr, [sp, #0x18]
00000000001f9158	add	x5, sp, #0x18
00000000001f915c	mov	x0, x20
00000000001f9160	mov	x2, x22
00000000001f9164	mov	w3, #0x0
00000000001f9168	mov	x4, #0x0
00000000001f916c	bl	"_objc_msgSend$createDirectoryAtURL:withIntermediateDirectories:attributes:error:"
00000000001f9170	mov	x23, x0
00000000001f9174	ldr	x0, [sp, #0x18]
00000000001f9178	bl	0x575fe0 ; symbol stub for: _objc_retain
00000000001f917c	mov	x21, x0
00000000001f9180	mov	x0, x22
00000000001f9184	bl	0x575fd4 ; symbol stub for: _objc_release
00000000001f9188	tbz	w23, #0x0, 0x1f91b8
00000000001f918c	mov	x0, x21
00000000001f9190	bl	0x575fd4 ; symbol stub for: _objc_release
00000000001f9194	mov	x0, x20
00000000001f9198	bl	0x575fd4 ; symbol stub for: _objc_release
00000000001f919c	ldp	x29, x30, [sp, #0x60]
00000000001f91a0	ldp	x20, x19, [sp, #0x50]
00000000001f91a4	ldp	x22, x21, [sp, #0x40]
00000000001f91a8	ldp	x24, x23, [sp, #0x30]
00000000001f91ac	ldp	x26, x25, [sp, #0x20]
00000000001f91b0	add	sp, sp, #0x70
00000000001f91b4	ret
00000000001f91b8	mov	w0, #0x10
00000000001f91bc	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
00000000001f91c0	mov	x22, x0
00000000001f91c4	mov	x0, x21
00000000001f91c8	bl	_objc_msgSend$localizedDescription
00000000001f91cc	mov	x29, x29
00000000001f91d0	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000001f91d4	mov	x24, x0
00000000001f91d8	cbnz	x0, 0x1f91e8
00000000001f91dc	stp	xzr, xzr, [sp]
00000000001f91e0	str	xzr, [sp, #0x10]
00000000001f91e4	b	0x1f91f4
00000000001f91e8	mov	x8, sp
00000000001f91ec	mov	x0, x24
00000000001f91f0	bl	_objc_msgSend$stdUTF8String
00000000001f91f4	mov	w25, #0x1
00000000001f91f8	mov	x1, sp
00000000001f91fc	mov	x0, x22
00000000001f9200	bl	0x5753f8 ; symbol stub for: __ZNSt13runtime_errorC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000001f9204	mov	w25, #0x0
00000000001f9208	adrp	x1, 1153 ; 0x67a000
00000000001f920c	ldr	x1, [x1, #0x968] ; literal pool symbol address: __ZTISt13runtime_error
00000000001f9210	adrp	x2, 1153 ; 0x67a000
00000000001f9214	ldr	x2, [x2, #0x2e8] ; literal pool symbol address: __ZNSt13runtime_errorD1Ev
00000000001f9218	mov	x0, x22
00000000001f921c	bl	0x575a58 ; symbol stub for: ___cxa_throw
00000000001f9220	brk	#0x1
00000000001f9224	mov	x23, x0
00000000001f9228	mov	x0, x24
00000000001f922c	bl	0x575fd4 ; symbol stub for: _objc_release
00000000001f9230	b	0x1f926c
00000000001f9234	mov	x23, x0
00000000001f9238	ldrsb	w8, [sp, #0x17]
00000000001f923c	tbz	w8, #0x1f, 0x1f9258
00000000001f9240	ldr	x0, [sp]
00000000001f9244	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001f9248	mov	x0, x24
00000000001f924c	bl	0x575fd4 ; symbol stub for: _objc_release
00000000001f9250	tbnz	w25, #0x0, 0x1f926c
00000000001f9254	b	0x1f9290
00000000001f9258	mov	x0, x24
00000000001f925c	bl	0x575fd4 ; symbol stub for: _objc_release
00000000001f9260	cbnz	w25, 0x1f926c
00000000001f9264	b	0x1f9290
00000000001f9268	mov	x23, x0
00000000001f926c	mov	x0, x22
00000000001f9270	bl	0x575a10 ; symbol stub for: ___cxa_free_exception
00000000001f9274	b	0x1f9290
00000000001f9278	mov	x23, x0
00000000001f927c	mov	x0, x22
00000000001f9280	bl	0x575fd4 ; symbol stub for: _objc_release
00000000001f9284	b	0x1f928c
00000000001f9288	mov	x23, x0
00000000001f928c	mov	x21, #0x0
00000000001f9290	mov	x0, x21
00000000001f9294	bl	0x575fd4 ; symbol stub for: _objc_release
00000000001f9298	mov	x0, x20
00000000001f929c	bl	0x575fd4 ; symbol stub for: _objc_release
00000000001f92a0	b	0x1f92ac
00000000001f92a4	b	0x1f92a8
00000000001f92a8	mov	x23, x0
00000000001f92ac	add	x0, x19, #0x8
00000000001f92b0	bl	__ZN5boost6detail12shared_countD2Ev
00000000001f92b4	mov	x0, x23
00000000001f92b8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CwFile::OpenFileReference(unsigned int)`

- **符号原名**：`__ZN6CwFile17OpenFileReferenceEj`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：101 行

```asm
00000000001f9a38	sub	sp, sp, #0x40
00000000001f9a3c	stp	x22, x21, [sp, #0x10]
00000000001f9a40	stp	x20, x19, [sp, #0x20]
00000000001f9a44	stp	x29, x30, [sp, #0x30]
00000000001f9a48	add	x29, sp, #0x30
00000000001f9a4c	mov	x20, x1
00000000001f9a50	mov	x19, x0
00000000001f9a54	bl	__ZNK13FileInterface11GetWritableEv
00000000001f9a58	cbz	w0, 0x1f9a90
00000000001f9a5c	add	x0, x19, #0x48
00000000001f9a60	mov	w1, #0x0
00000000001f9a64	bl	__ZNK16MacFileReference8GetNSURLEb
00000000001f9a68	mov	x29, x29
00000000001f9a6c	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000001f9a70	mov	x21, x0
00000000001f9a74	bl	_objc_msgSend$isProtectedChemDrawItem
00000000001f9a78	mov	x22, x0
00000000001f9a7c	mov	x0, x21
00000000001f9a80	bl	0x575fd4 ; symbol stub for: _objc_release
00000000001f9a84	tbz	w22, #0x0, 0x1f9adc
00000000001f9a88	mov	w19, #0xec78
00000000001f9a8c	b	0x1f9b94
00000000001f9a90	str	xzr, [sp, #0x8]
00000000001f9a94	mov	x20, #0x0
00000000001f9a98	add	x1, sp, #0x8
00000000001f9a9c	mov	x0, x19
00000000001f9aa0	bl	__ZN12_GLOBAL__N_127CreateNSFileHandleForCwFileERK6CwFilePU15__autoreleasingP7NSError
00000000001f9aa4	mov	x29, x29
00000000001f9aa8	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000001f9aac	mov	x21, x0
00000000001f9ab0	ldr	x0, [sp, #0x8]
00000000001f9ab4	bl	0x575fe0 ; symbol stub for: _objc_retain
00000000001f9ab8	mov	x20, x0
00000000001f9abc	ldr	x0, [x19, #0xb0]
00000000001f9ac0	str	x21, [x19, #0xb0]
00000000001f9ac4	bl	0x575fd4 ; symbol stub for: _objc_release
00000000001f9ac8	cbz	x20, 0x1f9b88
00000000001f9acc	mov	x0, x20
00000000001f9ad0	bl	_objc_msgSend$OSStatus
00000000001f9ad4	mov	x19, x0
00000000001f9ad8	b	0x1f9b8c
00000000001f9adc	mov	w21, #0x494d
00000000001f9ae0	movk	w21, #0x3842, lsl #16
00000000001f9ae4	mov	x0, x19
00000000001f9ae8	bl	__ZNK13FileInterface11GetFileTypeEv
00000000001f9aec	mov	w8, #0x4666
00000000001f9af0	movk	w8, #0x4749, lsl #16
00000000001f9af4	cmp	w0, w8
00000000001f9af8	b.eq	0x1f9b64
00000000001f9afc	mov	x0, x19
00000000001f9b00	bl	__ZNK13FileInterface11GetFileTypeEv
00000000001f9b04	mov	w8, #0x5020
00000000001f9b08	movk	w8, #0x424d, lsl #16
00000000001f9b0c	cmp	w0, w8
00000000001f9b10	b.eq	0x1f9b64
00000000001f9b14	mov	x0, x19
00000000001f9b18	bl	__ZNK13FileInterface11GetFileTypeEv
00000000001f9b1c	mov	w8, #0x4646
00000000001f9b20	movk	w8, #0x5449, lsl #16
00000000001f9b24	cmp	w0, w8
00000000001f9b28	b.eq	0x1f9b64
00000000001f9b2c	mov	x0, x19
00000000001f9b30	bl	__ZNK13FileInterface11GetFileTypeEv
00000000001f9b34	mov	w8, #0x4766
00000000001f9b38	movk	w8, #0x504e, lsl #16
00000000001f9b3c	cmp	w0, w8
00000000001f9b40	b.eq	0x1f9b64
00000000001f9b44	mov	x0, x19
00000000001f9b48	bl	__ZNK13FileInterface11GetFileTypeEv
00000000001f9b4c	mov	w8, #0x6720
00000000001f9b50	movk	w8, #0x7376, lsl #16
00000000001f9b54	mov	w9, #0x7269
00000000001f9b58	movk	w9, #0x7366, lsl #16
00000000001f9b5c	cmp	w0, w8
00000000001f9b60	csel	w21, w9, w20, eq
00000000001f9b64	ldr	x8, [x19]
00000000001f9b68	ldr	x2, [x8, #0xb8]
00000000001f9b6c	mov	x0, x19
00000000001f9b70	mov	x1, x21
00000000001f9b74	ldp	x29, x30, [sp, #0x30]
00000000001f9b78	ldp	x20, x19, [sp, #0x20]
00000000001f9b7c	ldp	x22, x21, [sp, #0x10]
00000000001f9b80	add	sp, sp, #0x40
00000000001f9b84	br	x2
00000000001f9b88	mov	w19, #0x0
00000000001f9b8c	mov	x0, x20
00000000001f9b90	bl	0x575fd4 ; symbol stub for: _objc_release
00000000001f9b94	sxth	w0, w19
00000000001f9b98	ldp	x29, x30, [sp, #0x30]
00000000001f9b9c	ldp	x20, x19, [sp, #0x20]
00000000001f9ba0	ldp	x22, x21, [sp, #0x10]
00000000001f9ba4	add	sp, sp, #0x40
00000000001f9ba8	ret
00000000001f9bac	mov	x19, x0
00000000001f9bb0	mov	x0, x21
00000000001f9bb4	b	0x1f9bc0
00000000001f9bb8	mov	x19, x0
00000000001f9bbc	mov	x0, x20
00000000001f9bc0	bl	0x575fd4 ; symbol stub for: _objc_release
00000000001f9bc4	mov	x0, x19
00000000001f9bc8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CwFile::GetTempFile(CwFile*)`

- **符号原名**：`__ZN6CwFile11GetTempFileEPS_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：94 行

```asm
00000000001f9df0	sub	sp, sp, #0x120
00000000001f9df4	stp	x28, x27, [sp, #0xe0]
00000000001f9df8	stp	x22, x21, [sp, #0xf0]
00000000001f9dfc	stp	x20, x19, [sp, #0x100]
00000000001f9e00	stp	x29, x30, [sp, #0x110]
00000000001f9e04	add	x29, sp, #0x110
00000000001f9e08	mov	x21, x0
00000000001f9e0c	sub	x8, x29, #0x40
00000000001f9e10	bl	__ZN13FileReference24SGetTemporaryItemsFolderEv
00000000001f9e14	adrp	x8, 1231 ; 0x6c8000
00000000001f9e18	ldr	x0, [x8, #0xa30] ; Objc class ref: bad class ref
00000000001f9e1c	bl	_objc_msgSend$UUID
00000000001f9e20	mov	x29, x29
00000000001f9e24	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000001f9e28	mov	x19, x0
00000000001f9e2c	adrp	x8, 1231 ; 0x6c8000
00000000001f9e30	ldr	x20, [x8, #0x778] ; Objc class ref: bad class ref
00000000001f9e34	bl	_objc_msgSend$UUIDString
00000000001f9e38	mov	x29, x29
00000000001f9e3c	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000001f9e40	mov	x22, x0
00000000001f9e44	str	x0, [sp]
00000000001f9e48	adrp	x2, 1209 ; 0x6b2000
00000000001f9e4c	add	x2, x2, #0xff8 ; Objc cfstring ref: @"bad cfstring ref"
00000000001f9e50	mov	x0, x20
00000000001f9e54	bl	"_objc_msgSend$stringWithFormat:"
00000000001f9e58	mov	x29, x29
00000000001f9e5c	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000001f9e60	mov	x20, x0
00000000001f9e64	mov	x0, x22
00000000001f9e68	bl	0x575fd4 ; symbol stub for: _objc_release
00000000001f9e6c	ldur	x0, [x29, #-0x40]
00000000001f9e70	sub	x8, x29, #0x50
00000000001f9e74	mov	x1, x20
00000000001f9e78	bl	__ZNK16MacFileReference15GetNamedSubItemEP8NSString
00000000001f9e7c	add	x0, sp, #0x8
00000000001f9e80	sub	x1, x29, #0x50
00000000001f9e84	bl	__ZN6CwFileC2ERKN5boost10shared_ptrI16MacFileReferenceEE
00000000001f9e88	add	x22, sp, #0x8
00000000001f9e8c	add	x1, sp, #0x8
00000000001f9e90	mov	x0, x21
00000000001f9e94	bl	__ZN6CwFileaSERKS_
00000000001f9e98	adrp	x8, 1178 ; 0x693000
00000000001f9e9c	add	x8, x8, #0x98
00000000001f9ea0	str	x8, [sp, #0x8]
00000000001f9ea4	ldr	x0, [sp, #0xb8]
00000000001f9ea8	bl	0x575fd4 ; symbol stub for: _objc_release
00000000001f9eac	add	x0, x22, #0x48
00000000001f9eb0	bl	__ZN16MacFileReferenceD1Ev
00000000001f9eb4	add	x0, sp, #0x8
00000000001f9eb8	bl	__ZN13FileInterfaceD2Ev
00000000001f9ebc	sub	x8, x29, #0x50
00000000001f9ec0	add	x0, x8, #0x8
00000000001f9ec4	bl	__ZN5boost6detail12shared_countD2Ev
00000000001f9ec8	mov	x0, x20
00000000001f9ecc	bl	0x575fd4 ; symbol stub for: _objc_release
00000000001f9ed0	mov	x0, x19
00000000001f9ed4	bl	0x575fd4 ; symbol stub for: _objc_release
00000000001f9ed8	sub	x8, x29, #0x40
00000000001f9edc	add	x0, x8, #0x8
00000000001f9ee0	bl	__ZN5boost6detail12shared_countD2Ev
00000000001f9ee4	mov	w0, #0x0
00000000001f9ee8	ldp	x29, x30, [sp, #0x110]
00000000001f9eec	ldp	x20, x19, [sp, #0x100]
00000000001f9ef0	ldp	x22, x21, [sp, #0xf0]
00000000001f9ef4	ldp	x28, x27, [sp, #0xe0]
00000000001f9ef8	add	sp, sp, #0x120
00000000001f9efc	ret
00000000001f9f00	mov	x21, x0
00000000001f9f04	add	x0, sp, #0x8
00000000001f9f08	bl	__ZN6CwFileD1Ev
00000000001f9f0c	b	0x1f9f14
00000000001f9f10	mov	x21, x0
00000000001f9f14	sub	x8, x29, #0x50
00000000001f9f18	add	x0, x8, #0x8
00000000001f9f1c	bl	__ZN5boost6detail12shared_countD2Ev
00000000001f9f20	b	0x1f9f28
00000000001f9f24	mov	x21, x0
00000000001f9f28	mov	x0, x20
00000000001f9f2c	b	0x1f9f38
00000000001f9f30	mov	x21, x0
00000000001f9f34	mov	x0, x22
00000000001f9f38	bl	0x575fd4 ; symbol stub for: _objc_release
00000000001f9f3c	b	0x1f9f44
00000000001f9f40	mov	x21, x0
00000000001f9f44	mov	x0, x19
00000000001f9f48	bl	0x575fd4 ; symbol stub for: _objc_release
00000000001f9f4c	sub	x8, x29, #0x40
00000000001f9f50	add	x0, x8, #0x8
00000000001f9f54	bl	__ZN5boost6detail12shared_countD2Ev
00000000001f9f58	mov	x0, x21
00000000001f9f5c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
00000000001f9f60	mov	x21, x0
00000000001f9f64	b	0x1f9f4c
```

### `CwFile::Exchange(CwFile*)`

- **符号原名**：`__ZN6CwFile8ExchangeEPS_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：93 行

```asm
00000000001f95c0	sub	sp, sp, #0xd0
00000000001f95c4	stp	x26, x25, [sp, #0x80]
00000000001f95c8	stp	x24, x23, [sp, #0x90]
00000000001f95cc	stp	x22, x21, [sp, #0xa0]
00000000001f95d0	stp	x20, x19, [sp, #0xb0]
00000000001f95d4	stp	x29, x30, [sp, #0xc0]
00000000001f95d8	add	x29, sp, #0xc0
00000000001f95dc	mov	x24, x0
00000000001f95e0	mov	x0, x1
00000000001f95e4	bl	__ZNK6CwFile8GetNSURLEv
00000000001f95e8	mov	x29, x29
00000000001f95ec	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000001f95f0	mov	x19, x0
00000000001f95f4	mov	x0, x24
00000000001f95f8	bl	__ZNK6CwFile8GetNSURLEv
00000000001f95fc	mov	x29, x29
00000000001f9600	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000001f9604	mov	x20, x0
00000000001f9608	adrp	x8, 1231 ; 0x6c8000
00000000001f960c	ldr	x0, [x8, #0x7c8] ; Objc class ref: bad class ref
00000000001f9610	bl	_objc_msgSend$defaultManager
00000000001f9614	mov	x29, x29
00000000001f9618	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000001f961c	mov	x21, x0
00000000001f9620	stp	xzr, xzr, [x29, #-0x50]
00000000001f9624	mov	x22, #0x0
00000000001f9628	mov	x23, #0x0
00000000001f962c	sub	x6, x29, #0x48
00000000001f9630	sub	x7, x29, #0x50
00000000001f9634	mov	x2, x19
00000000001f9638	mov	x3, x20
00000000001f963c	mov	x4, #0x0
00000000001f9640	mov	x5, #0x0
00000000001f9644	bl	"_objc_msgSend$replaceItemAtURL:withItemAtURL:backupItemName:options:resultingItemURL:error:"
00000000001f9648	mov	x25, x0
00000000001f964c	ldur	x0, [x29, #-0x48]
00000000001f9650	bl	0x575fe0 ; symbol stub for: _objc_retain
00000000001f9654	mov	x22, x0
00000000001f9658	ldur	x0, [x29, #-0x50]
00000000001f965c	bl	0x575fe0 ; symbol stub for: _objc_retain
00000000001f9660	mov	x23, x0
00000000001f9664	cbz	w25, 0x1f9688
00000000001f9668	add	x0, sp, #0x8
00000000001f966c	mov	x1, x22
00000000001f9670	bl	__ZN16MacFileReferenceC1EP5NSURL
00000000001f9674	add	x0, x24, #0x48
00000000001f9678	add	x1, sp, #0x8
00000000001f967c	bl	__ZN16MacFileReferenceaSERKS_
00000000001f9680	add	x0, sp, #0x8
00000000001f9684	bl	__ZN16MacFileReferenceD1Ev
00000000001f9688	mov	x0, x23
00000000001f968c	bl	_objc_msgSend$OSStatus
00000000001f9690	mov	x24, x0
00000000001f9694	mov	x0, x21
00000000001f9698	bl	0x575fd4 ; symbol stub for: _objc_release
00000000001f969c	mov	x0, x23
00000000001f96a0	bl	0x575fd4 ; symbol stub for: _objc_release
00000000001f96a4	mov	x0, x22
00000000001f96a8	bl	0x575fd4 ; symbol stub for: _objc_release
00000000001f96ac	mov	x0, x20
00000000001f96b0	bl	0x575fd4 ; symbol stub for: _objc_release
00000000001f96b4	mov	x0, x19
00000000001f96b8	bl	0x575fd4 ; symbol stub for: _objc_release
00000000001f96bc	sxth	w0, w24
00000000001f96c0	ldp	x29, x30, [sp, #0xc0]
00000000001f96c4	ldp	x20, x19, [sp, #0xb0]
00000000001f96c8	ldp	x22, x21, [sp, #0xa0]
00000000001f96cc	ldp	x24, x23, [sp, #0x90]
00000000001f96d0	ldp	x26, x25, [sp, #0x80]
00000000001f96d4	add	sp, sp, #0xd0
00000000001f96d8	ret
00000000001f96dc	mov	x24, x0
00000000001f96e0	add	x0, sp, #0x8
00000000001f96e4	bl	__ZN16MacFileReferenceD1Ev
00000000001f96e8	b	0x1f9704
00000000001f96ec	b	0x1f9700
00000000001f96f0	mov	x24, x0
00000000001f96f4	b	0x1f971c
00000000001f96f8	mov	x24, x0
00000000001f96fc	b	0x1f9724
00000000001f9700	mov	x24, x0
00000000001f9704	mov	x0, x21
00000000001f9708	bl	0x575fd4 ; symbol stub for: _objc_release
00000000001f970c	mov	x0, x23
00000000001f9710	bl	0x575fd4 ; symbol stub for: _objc_release
00000000001f9714	mov	x0, x22
00000000001f9718	bl	0x575fd4 ; symbol stub for: _objc_release
00000000001f971c	mov	x0, x20
00000000001f9720	bl	0x575fd4 ; symbol stub for: _objc_release
00000000001f9724	mov	x0, x19
00000000001f9728	bl	0x575fd4 ; symbol stub for: _objc_release
00000000001f972c	mov	x0, x24
00000000001f9730	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CwFile::GetFileTypeFromDisk(FinderFileType*)`

- **符号原名**：`__ZN6CwFile19GetFileTypeFromDiskEP14FinderFileType`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：89 行

```asm
00000000001f8c64	stp	x24, x23, [sp, #-0x40]!
00000000001f8c68	stp	x22, x21, [sp, #0x10]
00000000001f8c6c	stp	x20, x19, [sp, #0x20]
00000000001f8c70	stp	x29, x30, [sp, #0x30]
00000000001f8c74	add	x29, sp, #0x30
00000000001f8c78	mov	x20, x1
00000000001f8c7c	mov	x22, x0
00000000001f8c80	adrp	x8, 1232 ; 0x6c8000
00000000001f8c84	ldr	x0, [x8, #0x7c8] ; Objc class ref: bad class ref
00000000001f8c88	bl	_objc_msgSend$defaultManager
00000000001f8c8c	mov	x29, x29
00000000001f8c90	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000001f8c94	mov	x19, x0
00000000001f8c98	add	x0, x22, #0x48
00000000001f8c9c	mov	w1, #0x0
00000000001f8ca0	bl	__ZNK16MacFileReference8GetNSURLEb
00000000001f8ca4	mov	x29, x29
00000000001f8ca8	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000001f8cac	mov	x23, x0
00000000001f8cb0	bl	_objc_msgSend$path
00000000001f8cb4	mov	x29, x29
00000000001f8cb8	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000001f8cbc	mov	x24, x0
00000000001f8cc0	mov	x0, x19
00000000001f8cc4	mov	x2, x24
00000000001f8cc8	mov	x3, #0x0
00000000001f8ccc	bl	"_objc_msgSend$attributesOfItemAtPath:error:"
00000000001f8cd0	mov	x29, x29
00000000001f8cd4	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000001f8cd8	mov	x21, x0
00000000001f8cdc	mov	x0, x24
00000000001f8ce0	bl	0x575fd4 ; symbol stub for: _objc_release
00000000001f8ce4	mov	x0, x23
00000000001f8ce8	bl	0x575fd4 ; symbol stub for: _objc_release
00000000001f8cec	adrp	x8, 1152 ; 0x678000
00000000001f8cf0	ldr	x8, [x8, #0x630] ; literal pool symbol address: _NSFileHFSTypeCode
00000000001f8cf4	ldr	x2, [x8]
00000000001f8cf8	mov	x0, x21
00000000001f8cfc	bl	"_objc_msgSend$objectForKeyedSubscript:"
00000000001f8d00	mov	x29, x29
00000000001f8d04	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000001f8d08	mov	x23, x0
00000000001f8d0c	cbz	x0, 0x1f8d38
00000000001f8d10	mov	x0, x23
00000000001f8d14	bl	_objc_msgSend$intValue
00000000001f8d18	mov	x24, x0
00000000001f8d1c	cbz	w0, 0x1f8d38
00000000001f8d20	mov	x0, x22
00000000001f8d24	mov	x1, x24
00000000001f8d28	bl	__ZN13FileInterface11SetFileTypeE14FinderFileType
00000000001f8d2c	mov	w22, #0x0
00000000001f8d30	str	w24, [x20]
00000000001f8d34	b	0x1f8d48
00000000001f8d38	mov	x0, x22
00000000001f8d3c	mov	x1, x20
00000000001f8d40	bl	__ZN13FileInterface19GetFileTypeFromDiskEP14FinderFileType
00000000001f8d44	mov	x22, x0
00000000001f8d48	mov	x0, x23
00000000001f8d4c	bl	0x575fd4 ; symbol stub for: _objc_release
00000000001f8d50	mov	x0, x21
00000000001f8d54	bl	0x575fd4 ; symbol stub for: _objc_release
00000000001f8d58	mov	x0, x19
00000000001f8d5c	bl	0x575fd4 ; symbol stub for: _objc_release
00000000001f8d60	mov	x0, x22
00000000001f8d64	ldp	x29, x30, [sp, #0x30]
00000000001f8d68	ldp	x20, x19, [sp, #0x20]
00000000001f8d6c	ldp	x22, x21, [sp, #0x10]
00000000001f8d70	ldp	x24, x23, [sp], #0x40
00000000001f8d74	ret
00000000001f8d78	mov	x20, x0
00000000001f8d7c	b	0x1f8db0
00000000001f8d80	mov	x20, x0
00000000001f8d84	mov	x0, x24
00000000001f8d88	bl	0x575fd4 ; symbol stub for: _objc_release
00000000001f8d8c	b	0x1f8d94
00000000001f8d90	mov	x20, x0
00000000001f8d94	mov	x0, x23
00000000001f8d98	b	0x1f8db4
00000000001f8d9c	mov	x20, x0
00000000001f8da0	b	0x1f8db8
00000000001f8da4	mov	x20, x0
00000000001f8da8	mov	x0, x23
00000000001f8dac	bl	0x575fd4 ; symbol stub for: _objc_release
00000000001f8db0	mov	x0, x21
00000000001f8db4	bl	0x575fd4 ; symbol stub for: _objc_release
00000000001f8db8	mov	x0, x19
00000000001f8dbc	bl	0x575fd4 ; symbol stub for: _objc_release
00000000001f8dc0	mov	x0, x20
00000000001f8dc4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CwFile::RenameFile(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN6CwFile10RenameFileERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：87 行

```asm
00000000001f9464	sub	sp, sp, #0x60
00000000001f9468	stp	x22, x21, [sp, #0x30]
00000000001f946c	stp	x20, x19, [sp, #0x40]
00000000001f9470	stp	x29, x30, [sp, #0x50]
00000000001f9474	add	x29, sp, #0x50
00000000001f9478	mov	x21, x1
00000000001f947c	mov	x20, x0
00000000001f9480	adrp	x8, 1231 ; 0x6c8000
00000000001f9484	ldr	x0, [x8, #0x7c8] ; Objc class ref: bad class ref
00000000001f9488	bl	_objc_msgSend$defaultManager
00000000001f948c	mov	x29, x29
00000000001f9490	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000001f9494	mov	x19, x0
00000000001f9498	add	x20, x20, #0x48
00000000001f949c	add	x8, sp, #0x10
00000000001f94a0	mov	x0, x20
00000000001f94a4	bl	__ZNK16MacFileReference19GetParentFileRefPtrEv
00000000001f94a8	ldr	x0, [sp, #0x10]
00000000001f94ac	add	x8, sp, #0x20
00000000001f94b0	mov	x1, x21
00000000001f94b4	bl	__ZNK13FileReference19GetUTF8NamedSubItemERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000001f94b8	add	x8, sp, #0x10
00000000001f94bc	add	x0, x8, #0x8
00000000001f94c0	bl	__ZN5boost6detail12shared_countD2Ev
00000000001f94c4	mov	x21, #0x0
00000000001f94c8	mov	x0, x20
00000000001f94cc	mov	w1, #0x0
00000000001f94d0	bl	__ZNK16MacFileReference8GetNSURLEb
00000000001f94d4	mov	x29, x29
00000000001f94d8	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000001f94dc	mov	x20, x0
00000000001f94e0	ldr	x0, [sp, #0x20]
00000000001f94e4	mov	w1, #0x0
00000000001f94e8	bl	__ZNK16MacFileReference8GetNSURLEb
00000000001f94ec	mov	x29, x29
00000000001f94f0	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000001f94f4	mov	x22, x0
00000000001f94f8	str	xzr, [sp, #0x8]
00000000001f94fc	add	x4, sp, #0x8
00000000001f9500	mov	x0, x19
00000000001f9504	mov	x2, x20
00000000001f9508	mov	x3, x22
00000000001f950c	bl	"_objc_msgSend$moveItemAtURL:toURL:error:"
00000000001f9510	ldr	x0, [sp, #0x8]
00000000001f9514	bl	0x575fe0 ; symbol stub for: _objc_retain
00000000001f9518	mov	x21, x0
00000000001f951c	mov	x0, x22
00000000001f9520	bl	0x575fd4 ; symbol stub for: _objc_release
00000000001f9524	mov	x0, x20
00000000001f9528	bl	0x575fd4 ; symbol stub for: _objc_release
00000000001f952c	mov	x0, x21
00000000001f9530	bl	_objc_msgSend$OSStatus
00000000001f9534	mov	x20, x0
00000000001f9538	add	x8, sp, #0x20
00000000001f953c	add	x0, x8, #0x8
00000000001f9540	bl	__ZN5boost6detail12shared_countD2Ev
00000000001f9544	mov	x0, x21
00000000001f9548	bl	0x575fd4 ; symbol stub for: _objc_release
00000000001f954c	mov	x0, x19
00000000001f9550	bl	0x575fd4 ; symbol stub for: _objc_release
00000000001f9554	sxth	w0, w20
00000000001f9558	ldp	x29, x30, [sp, #0x50]
00000000001f955c	ldp	x20, x19, [sp, #0x40]
00000000001f9560	ldp	x22, x21, [sp, #0x30]
00000000001f9564	add	sp, sp, #0x60
00000000001f9568	ret
00000000001f956c	mov	x21, x0
00000000001f9570	mov	x0, x22
00000000001f9574	bl	0x575fd4 ; symbol stub for: _objc_release
00000000001f9578	b	0x1f959c
00000000001f957c	b	0x1f9598
00000000001f9580	mov	x21, x0
00000000001f9584	add	x8, sp, #0x10
00000000001f9588	b	0x1f95a8
00000000001f958c	mov	x21, x0
00000000001f9590	b	0x1f95b0
00000000001f9594	mov	x20, x21
00000000001f9598	mov	x21, x0
00000000001f959c	mov	x0, x20
00000000001f95a0	bl	0x575fd4 ; symbol stub for: _objc_release
00000000001f95a4	add	x8, sp, #0x20
00000000001f95a8	add	x0, x8, #0x8
00000000001f95ac	bl	__ZN5boost6detail12shared_countD2Ev
00000000001f95b0	mov	x0, x19
00000000001f95b4	bl	0x575fd4 ; symbol stub for: _objc_release
00000000001f95b8	mov	x0, x21
00000000001f95bc	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CwFile::CwFile(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN6CwFileC2ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：74 行

```asm
00000000001f8164	sub	sp, sp, #0xb0
00000000001f8168	stp	x22, x21, [sp, #0x80]
00000000001f816c	stp	x20, x19, [sp, #0x90]
00000000001f8170	stp	x29, x30, [sp, #0xa0]
00000000001f8174	add	x29, sp, #0xa0
00000000001f8178	mov	x21, x1
00000000001f817c	mov	x19, x0
00000000001f8180	bl	__ZN13FileInterfaceC2Ev
00000000001f8184	adrp	x8, 1179 ; 0x693000
00000000001f8188	add	x8, x8, #0x98
00000000001f818c	mov	x20, x0
00000000001f8190	str	x8, [x20], #0x48
00000000001f8194	mov	x0, x20
00000000001f8198	bl	__ZN16MacFileReferenceC1Ev
00000000001f819c	str	xzr, [x19, #0xb0]
00000000001f81a0	adrp	x8, 1232 ; 0x6c8000
00000000001f81a4	ldr	x0, [x8, #0x778] ; Objc class ref: bad class ref
00000000001f81a8	mov	x2, x21
00000000001f81ac	bl	"_objc_msgSend$stringWithStdUTF8String:"
00000000001f81b0	mov	x29, x29
00000000001f81b4	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000001f81b8	mov	x21, x0
00000000001f81bc	cbz	x0, 0x1f81d0
00000000001f81c0	mov	x8, sp
00000000001f81c4	mov	x0, x21
00000000001f81c8	bl	_objc_msgSend$unicodeString
00000000001f81cc	b	0x1f81d8
00000000001f81d0	stp	xzr, xzr, [sp]
00000000001f81d4	str	xzr, [sp, #0x10]
00000000001f81d8	add	x0, sp, #0x18
00000000001f81dc	mov	x1, sp
00000000001f81e0	bl	__ZN16MacFileReferenceC1ERKNSt3__112basic_stringIDsNS0_11char_traitsIDsEENS0_9allocatorIDsEEEE
00000000001f81e4	add	x1, sp, #0x18
00000000001f81e8	mov	x0, x20
00000000001f81ec	bl	__ZN16MacFileReferenceaSERKS_
00000000001f81f0	add	x0, sp, #0x18
00000000001f81f4	bl	__ZN16MacFileReferenceD1Ev
00000000001f81f8	ldrsb	w8, [sp, #0x17]
00000000001f81fc	tbz	w8, #0x1f, 0x1f8208
00000000001f8200	ldr	x0, [sp]
00000000001f8204	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001f8208	mov	x0, x21
00000000001f820c	bl	0x575fd4 ; symbol stub for: _objc_release
00000000001f8210	mov	x0, x19
00000000001f8214	ldp	x29, x30, [sp, #0xa0]
00000000001f8218	ldp	x20, x19, [sp, #0x90]
00000000001f821c	ldp	x22, x21, [sp, #0x80]
00000000001f8220	add	sp, sp, #0xb0
00000000001f8224	ret
00000000001f8228	mov	x22, x0
00000000001f822c	b	0x1f8254
00000000001f8230	mov	x22, x0
00000000001f8234	add	x0, sp, #0x18
00000000001f8238	bl	__ZN16MacFileReferenceD1Ev
00000000001f823c	b	0x1f8244
00000000001f8240	mov	x22, x0
00000000001f8244	ldrsb	w8, [sp, #0x17]
00000000001f8248	tbz	w8, #0x1f, 0x1f8254
00000000001f824c	ldr	x0, [sp]
00000000001f8250	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001f8254	mov	x0, x21
00000000001f8258	bl	0x575fd4 ; symbol stub for: _objc_release
00000000001f825c	b	0x1f8264
00000000001f8260	mov	x22, x0
00000000001f8264	ldr	x0, [x19, #0xb0]
00000000001f8268	bl	0x575fd4 ; symbol stub for: _objc_release
00000000001f826c	mov	x0, x20
00000000001f8270	bl	__ZN16MacFileReferenceD1Ev
00000000001f8274	b	0x1f827c
00000000001f8278	mov	x22, x0
00000000001f827c	mov	x0, x19
00000000001f8280	bl	__ZN13FileInterfaceD2Ev
00000000001f8284	mov	x0, x22
00000000001f8288	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CwFile::operator<(CwFile const&) const`

- **符号原名**：`__ZNK6CwFileltERKS_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：63 行

```asm
00000000001f85c0	sub	sp, sp, #0x80
00000000001f85c4	stp	x26, x25, [sp, #0x30]
00000000001f85c8	stp	x24, x23, [sp, #0x40]
00000000001f85cc	stp	x22, x21, [sp, #0x50]
00000000001f85d0	stp	x20, x19, [sp, #0x60]
00000000001f85d4	stp	x29, x30, [sp, #0x70]
00000000001f85d8	add	x29, sp, #0x70
00000000001f85dc	mov	x19, x1
00000000001f85e0	ldr	x8, [x0]
00000000001f85e4	ldr	x9, [x8, #0x30]
00000000001f85e8	add	x20, sp, #0x18
00000000001f85ec	add	x8, sp, #0x18
00000000001f85f0	blr	x9
00000000001f85f4	ldr	x8, [x19]
00000000001f85f8	ldr	x9, [x8, #0x30]
00000000001f85fc	mov	x24, sp
00000000001f8600	mov	x8, sp
00000000001f8604	mov	x0, x19
00000000001f8608	blr	x9
00000000001f860c	ldrsb	w25, [sp, #0x17]
00000000001f8610	ldp	x19, x8, [sp]
00000000001f8614	ldrb	w9, [sp, #0x2f]
00000000001f8618	sxtb	w23, w9
00000000001f861c	ldp	x11, x10, [sp, #0x18]
00000000001f8620	cmp	w23, #0x0
00000000001f8624	csel	x21, x10, x9, lt
00000000001f8628	csel	x0, x11, x20, lt
00000000001f862c	and	x9, x25, #0xff
00000000001f8630	cmp	w25, #0x0
00000000001f8634	csel	x22, x8, x9, lt
00000000001f8638	csel	x1, x19, x24, lt
00000000001f863c	cmp	x22, x21
00000000001f8640	csel	x2, x22, x21, lo
00000000001f8644	bl	0x575e84 ; symbol stub for: _memcmp
00000000001f8648	mov	x20, x0
00000000001f864c	tbnz	w25, #0x1f, 0x1f8684
00000000001f8650	tbnz	w23, #0x7, 0x1f8694
00000000001f8654	cmp	x21, x22
00000000001f8658	cset	w8, lo
00000000001f865c	cmp	w20, #0x0
00000000001f8660	cset	w9, lt
00000000001f8664	csel	w0, w8, w9, eq
00000000001f8668	ldp	x29, x30, [sp, #0x70]
00000000001f866c	ldp	x20, x19, [sp, #0x60]
00000000001f8670	ldp	x22, x21, [sp, #0x50]
00000000001f8674	ldp	x24, x23, [sp, #0x40]
00000000001f8678	ldp	x26, x25, [sp, #0x30]
00000000001f867c	add	sp, sp, #0x80
00000000001f8680	ret
00000000001f8684	mov	x0, x19
00000000001f8688	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001f868c	ldrb	w23, [sp, #0x2f]
00000000001f8690	tbz	w23, #0x7, 0x1f8654
00000000001f8694	ldr	x0, [sp, #0x18]
00000000001f8698	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001f869c	b	0x1f8654
00000000001f86a0	mov	x19, x0
00000000001f86a4	ldrsb	w8, [sp, #0x2f]
00000000001f86a8	tbz	w8, #0x1f, 0x1f86b4
00000000001f86ac	ldr	x0, [sp, #0x18]
00000000001f86b0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001f86b4	mov	x0, x19
00000000001f86b8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CwFile::CreateDirectoryWithIntermediateDirectories()`

- **符号原名**：`__ZN6CwFile42CreateDirectoryWithIntermediateDirectoriesEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：54 行

```asm
00000000001f92bc	sub	sp, sp, #0x40
00000000001f92c0	stp	x22, x21, [sp, #0x10]
00000000001f92c4	stp	x20, x19, [sp, #0x20]
00000000001f92c8	stp	x29, x30, [sp, #0x30]
00000000001f92cc	add	x29, sp, #0x30
00000000001f92d0	mov	x20, x0
00000000001f92d4	adrp	x8, 1231 ; 0x6c8000
00000000001f92d8	ldr	x0, [x8, #0x7c8] ; Objc class ref: bad class ref
00000000001f92dc	bl	_objc_msgSend$defaultManager
00000000001f92e0	mov	x29, x29
00000000001f92e4	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000001f92e8	mov	x19, x0
00000000001f92ec	add	x0, x20, #0x48
00000000001f92f0	mov	x21, #0x0
00000000001f92f4	mov	w1, #0x0
00000000001f92f8	bl	__ZNK16MacFileReference8GetNSURLEb
00000000001f92fc	mov	x29, x29
00000000001f9300	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000001f9304	mov	x20, x0
00000000001f9308	str	xzr, [sp, #0x8]
00000000001f930c	add	x5, sp, #0x8
00000000001f9310	mov	x0, x19
00000000001f9314	mov	x2, x20
00000000001f9318	mov	w3, #0x1
00000000001f931c	mov	x4, #0x0
00000000001f9320	bl	"_objc_msgSend$createDirectoryAtURL:withIntermediateDirectories:attributes:error:"
00000000001f9324	ldr	x0, [sp, #0x8]
00000000001f9328	bl	0x575fe0 ; symbol stub for: _objc_retain
00000000001f932c	mov	x21, x0
00000000001f9330	mov	x0, x20
00000000001f9334	bl	0x575fd4 ; symbol stub for: _objc_release
00000000001f9338	mov	x0, x21
00000000001f933c	bl	_objc_msgSend$OSStatus
00000000001f9340	sxth	w0, w0
00000000001f9344	bl	__ZN14OSErrException10ThrowIfErrEs
00000000001f9348	mov	x0, x21
00000000001f934c	bl	0x575fd4 ; symbol stub for: _objc_release
00000000001f9350	mov	x0, x19
00000000001f9354	bl	0x575fd4 ; symbol stub for: _objc_release
00000000001f9358	ldp	x29, x30, [sp, #0x30]
00000000001f935c	ldp	x20, x19, [sp, #0x20]
00000000001f9360	ldp	x22, x21, [sp, #0x10]
00000000001f9364	add	sp, sp, #0x40
00000000001f9368	ret
00000000001f936c	mov	x22, x0
00000000001f9370	b	0x1f937c
00000000001f9374	mov	x22, x0
00000000001f9378	mov	x20, x21
00000000001f937c	mov	x0, x20
00000000001f9380	bl	0x575fd4 ; symbol stub for: _objc_release
00000000001f9384	mov	x0, x19
00000000001f9388	bl	0x575fd4 ; symbol stub for: _objc_release
00000000001f938c	mov	x0, x22
00000000001f9390	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CwFile::CwFile(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, CwFile const&)`

- **符号原名**：`__ZN6CwFileC2ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERKS_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：53 行

```asm
00000000001f82e8	sub	sp, sp, #0x50
00000000001f82ec	stp	x22, x21, [sp, #0x20]
00000000001f82f0	stp	x20, x19, [sp, #0x30]
00000000001f82f4	stp	x29, x30, [sp, #0x40]
00000000001f82f8	add	x29, sp, #0x40
00000000001f82fc	mov	x22, x2
00000000001f8300	mov	x21, x1
00000000001f8304	mov	x19, x0
00000000001f8308	bl	__ZN13FileInterfaceC2Ev
00000000001f830c	adrp	x8, 1179 ; 0x693000
00000000001f8310	add	x8, x8, #0x98
00000000001f8314	mov	x20, x0
00000000001f8318	str	x8, [x20], #0x48
00000000001f831c	ldr	x8, [x22]
00000000001f8320	ldr	x9, [x8, #0x10]
00000000001f8324	mov	x8, sp
00000000001f8328	mov	x0, x22
00000000001f832c	blr	x9
00000000001f8330	ldr	x0, [sp]
00000000001f8334	add	x8, sp, #0x10
00000000001f8338	mov	x1, x21
00000000001f833c	bl	__ZNK13FileReference19GetUTF8NamedSubItemERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000001f8340	ldr	x1, [sp, #0x10]
00000000001f8344	mov	x0, x20
00000000001f8348	bl	__ZN16MacFileReferenceC1ERKS_
00000000001f834c	add	x8, sp, #0x10
00000000001f8350	add	x0, x8, #0x8
00000000001f8354	bl	__ZN5boost6detail12shared_countD2Ev
00000000001f8358	mov	x8, sp
00000000001f835c	add	x0, x8, #0x8
00000000001f8360	bl	__ZN5boost6detail12shared_countD2Ev
00000000001f8364	str	xzr, [x19, #0xb0]
00000000001f8368	mov	x0, x19
00000000001f836c	ldp	x29, x30, [sp, #0x40]
00000000001f8370	ldp	x20, x19, [sp, #0x30]
00000000001f8374	ldp	x22, x21, [sp, #0x20]
00000000001f8378	add	sp, sp, #0x50
00000000001f837c	ret
00000000001f8380	mov	x20, x0
00000000001f8384	add	x8, sp, #0x10
00000000001f8388	add	x0, x8, #0x8
00000000001f838c	bl	__ZN5boost6detail12shared_countD2Ev
00000000001f8390	b	0x1f8398
00000000001f8394	mov	x20, x0
00000000001f8398	mov	x8, sp
00000000001f839c	add	x0, x8, #0x8
00000000001f83a0	bl	__ZN5boost6detail12shared_countD2Ev
00000000001f83a4	b	0x1f83ac
00000000001f83a8	mov	x20, x0
00000000001f83ac	mov	x0, x19
00000000001f83b0	bl	__ZN13FileInterfaceD2Ev
00000000001f83b4	mov	x0, x20
00000000001f83b8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CwFile::DeleteFile()`

- **符号原名**：`__ZN6CwFile10DeleteFileEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：52 行

```asm
00000000001f9394	sub	sp, sp, #0x40
00000000001f9398	stp	x22, x21, [sp, #0x10]
00000000001f939c	stp	x20, x19, [sp, #0x20]
00000000001f93a0	stp	x29, x30, [sp, #0x30]
00000000001f93a4	add	x29, sp, #0x30
00000000001f93a8	mov	x20, x0
00000000001f93ac	adrp	x8, 1231 ; 0x6c8000
00000000001f93b0	ldr	x0, [x8, #0x7c8] ; Objc class ref: bad class ref
00000000001f93b4	bl	_objc_msgSend$defaultManager
00000000001f93b8	mov	x29, x29
00000000001f93bc	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000001f93c0	mov	x19, x0
00000000001f93c4	add	x0, x20, #0x48
00000000001f93c8	mov	x21, #0x0
00000000001f93cc	mov	w1, #0x0
00000000001f93d0	bl	__ZNK16MacFileReference8GetNSURLEb
00000000001f93d4	mov	x29, x29
00000000001f93d8	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000001f93dc	mov	x20, x0
00000000001f93e0	str	xzr, [sp, #0x8]
00000000001f93e4	add	x3, sp, #0x8
00000000001f93e8	mov	x0, x19
00000000001f93ec	mov	x2, x20
00000000001f93f0	bl	"_objc_msgSend$removeItemAtURL:error:"
00000000001f93f4	ldr	x0, [sp, #0x8]
00000000001f93f8	bl	0x575fe0 ; symbol stub for: _objc_retain
00000000001f93fc	mov	x21, x0
00000000001f9400	mov	x0, x20
00000000001f9404	bl	0x575fd4 ; symbol stub for: _objc_release
00000000001f9408	mov	x0, x21
00000000001f940c	bl	_objc_msgSend$OSStatus
00000000001f9410	mov	x20, x0
00000000001f9414	mov	x0, x21
00000000001f9418	bl	0x575fd4 ; symbol stub for: _objc_release
00000000001f941c	mov	x0, x19
00000000001f9420	bl	0x575fd4 ; symbol stub for: _objc_release
00000000001f9424	sxth	w0, w20
00000000001f9428	ldp	x29, x30, [sp, #0x30]
00000000001f942c	ldp	x20, x19, [sp, #0x20]
00000000001f9430	ldp	x22, x21, [sp, #0x10]
00000000001f9434	add	sp, sp, #0x40
00000000001f9438	ret
00000000001f943c	mov	x22, x0
00000000001f9440	b	0x1f944c
00000000001f9444	mov	x22, x0
00000000001f9448	mov	x20, x21
00000000001f944c	mov	x0, x20
00000000001f9450	bl	0x575fd4 ; symbol stub for: _objc_release
00000000001f9454	mov	x0, x19
00000000001f9458	bl	0x575fd4 ; symbol stub for: _objc_release
00000000001f945c	mov	x0, x22
00000000001f9460	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CwFile::GetNSURL() const`

- **符号原名**：`__ZNK6CwFile8GetNSURLEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：51 行

```asm
00000000001f87b4	sub	sp, sp, #0x40
00000000001f87b8	stp	x20, x19, [sp, #0x20]
00000000001f87bc	stp	x29, x30, [sp, #0x30]
00000000001f87c0	add	x29, sp, #0x30
00000000001f87c4	mov	x19, x0
00000000001f87c8	bl	__ZNK13FileInterface16IsWebDAVLocationEv
00000000001f87cc	cbz	w0, 0x1f8824
00000000001f87d0	mov	x8, sp
00000000001f87d4	mov	x0, x19
00000000001f87d8	bl	__ZNK13FileInterface15GetWebDAVClientEv
00000000001f87dc	ldr	x0, [sp]
00000000001f87e0	ldr	x8, [x0]
00000000001f87e4	ldr	x9, [x8, #0x10]
00000000001f87e8	add	x8, sp, #0x10
00000000001f87ec	blr	x9
00000000001f87f0	add	x0, sp, #0x10
00000000001f87f4	bl	0x575140 ; symbol stub for: __ZNK3URL8GetNSURLEv
00000000001f87f8	mov	x29, x29
00000000001f87fc	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000001f8800	mov	x19, x0
00000000001f8804	ldr	x0, [sp, #0x18]
00000000001f8808	bl	0x575fd4 ; symbol stub for: _objc_release
00000000001f880c	add	x0, sp, #0x10
00000000001f8810	bl	0x57481c ; symbol stub for: __ZN7URLBaseD2Ev
00000000001f8814	mov	x8, sp
00000000001f8818	add	x0, x8, #0x8
00000000001f881c	bl	__ZN5boost6detail12shared_countD2Ev
00000000001f8820	b	0x1f883c
00000000001f8824	add	x0, x19, #0x48
00000000001f8828	mov	w1, #0x0
00000000001f882c	bl	__ZNK16MacFileReference8GetNSURLEb
00000000001f8830	mov	x29, x29
00000000001f8834	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000001f8838	mov	x19, x0
00000000001f883c	mov	x0, x19
00000000001f8840	ldp	x29, x30, [sp, #0x30]
00000000001f8844	ldp	x20, x19, [sp, #0x20]
00000000001f8848	add	sp, sp, #0x40
00000000001f884c	b	0x575f14 ; symbol stub for: _objc_autoreleaseReturnValue
00000000001f8850	mov	x19, x0
00000000001f8854	ldr	x0, [sp, #0x18]
00000000001f8858	bl	0x575fd4 ; symbol stub for: _objc_release
00000000001f885c	add	x0, sp, #0x10
00000000001f8860	bl	0x57481c ; symbol stub for: __ZN7URLBaseD2Ev
00000000001f8864	b	0x1f886c
00000000001f8868	mov	x19, x0
00000000001f886c	mov	x8, sp
00000000001f8870	add	x0, x8, #0x8
00000000001f8874	bl	__ZN5boost6detail12shared_countD2Ev
00000000001f8878	mov	x0, x19
00000000001f887c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CwFile::GetDisplayPathW(bool, bool, __CFString const* const&, __CFString const* const&) const`

- **符号原名**：`__ZNK6CwFile15GetDisplayPathWEbbRKPK10__CFStringS4_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：39 行

```asm
00000000001f83c0	stp	x20, x19, [sp, #-0x20]!
00000000001f83c4	stp	x29, x30, [sp, #0x10]
00000000001f83c8	add	x29, sp, #0x10
00000000001f83cc	mov	x20, x1
00000000001f83d0	add	x0, x0, #0x48
00000000001f83d4	mov	w1, #0x0
00000000001f83d8	bl	__ZNK16MacFileReference8GetNSURLEb
00000000001f83dc	mov	x29, x29
00000000001f83e0	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000001f83e4	cbz	x0, 0x1f8430
00000000001f83e8	mov	x19, x0
00000000001f83ec	cbz	w20, 0x1f8410
00000000001f83f0	mov	x0, x19
00000000001f83f4	bl	_objc_msgSend$URLByDeletingPathExtension
00000000001f83f8	mov	x29, x29
00000000001f83fc	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000001f8400	mov	x20, x0
00000000001f8404	mov	x0, x19
00000000001f8408	bl	0x575fd4 ; symbol stub for: _objc_release
00000000001f840c	mov	x19, x20
00000000001f8410	mov	x0, x19
00000000001f8414	bl	_objc_msgSend$lastPathComponent
00000000001f8418	mov	x29, x29
00000000001f841c	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000001f8420	mov	x20, x0
00000000001f8424	mov	x0, x19
00000000001f8428	bl	0x575fd4 ; symbol stub for: _objc_release
00000000001f842c	b	0x1f8438
00000000001f8430	adrp	x20, 1208 ; 0x6b0000
00000000001f8434	add	x20, x20, #0xfb8 ; Objc cfstring ref: @"bad cfstring ref"
00000000001f8438	mov	x0, x20
00000000001f843c	ldp	x29, x30, [sp, #0x10]
00000000001f8440	ldp	x20, x19, [sp], #0x20
00000000001f8444	ret
00000000001f8448	mov	x20, x0
00000000001f844c	mov	x0, x19
00000000001f8450	bl	0x575fd4 ; symbol stub for: _objc_release
00000000001f8454	mov	x0, x20
00000000001f8458	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CwFile::OpenInFinder()`

- **符号原名**：`__ZN6CwFile12OpenInFinderEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：38 行

```asm
00000000001f99a0	stp	x22, x21, [sp, #-0x30]!
00000000001f99a4	stp	x20, x19, [sp, #0x10]
00000000001f99a8	stp	x29, x30, [sp, #0x20]
00000000001f99ac	add	x29, sp, #0x20
00000000001f99b0	mov	x20, x0
00000000001f99b4	adrp	x8, 1231 ; 0x6c8000
00000000001f99b8	ldr	x0, [x8, #0xa28] ; Objc class ref: bad class ref
00000000001f99bc	bl	_objc_msgSend$sharedWorkspace
00000000001f99c0	mov	x29, x29
00000000001f99c4	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000001f99c8	mov	x19, x0
00000000001f99cc	add	x0, x20, #0x48
00000000001f99d0	mov	w1, #0x0
00000000001f99d4	bl	__ZNK16MacFileReference8GetNSURLEb
00000000001f99d8	mov	x29, x29
00000000001f99dc	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000001f99e0	mov	x21, x0
00000000001f99e4	mov	x0, x19
00000000001f99e8	mov	x2, x21
00000000001f99ec	bl	"_objc_msgSend$openURL:"
00000000001f99f0	mov	x0, x21
00000000001f99f4	bl	0x575fd4 ; symbol stub for: _objc_release
00000000001f99f8	mov	x0, x19
00000000001f99fc	bl	0x575fd4 ; symbol stub for: _objc_release
00000000001f9a00	mov	x0, x20
00000000001f9a04	ldp	x29, x30, [sp, #0x20]
00000000001f9a08	ldp	x20, x19, [sp, #0x10]
00000000001f9a0c	ldp	x22, x21, [sp], #0x30
00000000001f9a10	b	__ZNK13FileInterface9TestExistEv
00000000001f9a14	mov	x20, x0
00000000001f9a18	mov	x0, x21
00000000001f9a1c	bl	0x575fd4 ; symbol stub for: _objc_release
00000000001f9a20	b	0x1f9a28
00000000001f9a24	mov	x20, x0
00000000001f9a28	mov	x0, x19
00000000001f9a2c	bl	0x575fd4 ; symbol stub for: _objc_release
00000000001f9a30	mov	x0, x20
00000000001f9a34	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CwFile::SetName(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN6CwFile7SetNameERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：37 行

```asm
00000000001f86bc	sub	sp, sp, #0x40
00000000001f86c0	stp	x20, x19, [sp, #0x20]
00000000001f86c4	stp	x29, x30, [sp, #0x30]
00000000001f86c8	add	x29, sp, #0x30
00000000001f86cc	mov	x20, x1
00000000001f86d0	add	x19, x0, #0x48
00000000001f86d4	mov	x8, sp
00000000001f86d8	mov	x0, x19
00000000001f86dc	bl	__ZNK16MacFileReference19GetParentFileRefPtrEv
00000000001f86e0	ldr	x0, [sp]
00000000001f86e4	add	x8, sp, #0x10
00000000001f86e8	mov	x1, x20
00000000001f86ec	bl	__ZNK13FileReference19GetUTF8NamedSubItemERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000001f86f0	ldr	x1, [sp, #0x10]
00000000001f86f4	mov	x0, x19
00000000001f86f8	bl	__ZN16MacFileReferenceaSERKS_
00000000001f86fc	add	x8, sp, #0x10
00000000001f8700	add	x0, x8, #0x8
00000000001f8704	bl	__ZN5boost6detail12shared_countD2Ev
00000000001f8708	mov	x8, sp
00000000001f870c	add	x0, x8, #0x8
00000000001f8710	bl	__ZN5boost6detail12shared_countD2Ev
00000000001f8714	ldp	x29, x30, [sp, #0x30]
00000000001f8718	ldp	x20, x19, [sp, #0x20]
00000000001f871c	add	sp, sp, #0x40
00000000001f8720	ret
00000000001f8724	mov	x19, x0
00000000001f8728	add	x8, sp, #0x10
00000000001f872c	add	x0, x8, #0x8
00000000001f8730	bl	__ZN5boost6detail12shared_countD2Ev
00000000001f8734	b	0x1f873c
00000000001f8738	mov	x19, x0
00000000001f873c	mov	x8, sp
00000000001f8740	add	x0, x8, #0x8
00000000001f8744	bl	__ZN5boost6detail12shared_countD2Ev
00000000001f8748	mov	x0, x19
00000000001f874c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CwFile::WriteToFileReference(void const*, unsigned long)`

- **符号原名**：`__ZN6CwFile20WriteToFileReferenceEPKvm`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：35 行

```asm
00000000001f9c14	stp	x22, x21, [sp, #-0x30]!
00000000001f9c18	stp	x20, x19, [sp, #0x10]
00000000001f9c1c	stp	x29, x30, [sp, #0x20]
00000000001f9c20	add	x29, sp, #0x20
00000000001f9c24	mov	x20, x2
00000000001f9c28	mov	x21, x1
00000000001f9c2c	mov	x19, x0
00000000001f9c30	bl	__ZNK13FileInterface6IsOpenEv
00000000001f9c34	cbz	w0, 0x1f9c74
00000000001f9c38	adrp	x8, 1231 ; 0x6c8000
00000000001f9c3c	ldr	x0, [x8, #0x7f0] ; Objc class ref: bad class ref
00000000001f9c40	mov	x2, x21
00000000001f9c44	mov	x3, x20
00000000001f9c48	bl	"_objc_msgSend$dataWithBytes:length:"
00000000001f9c4c	mov	x29, x29
00000000001f9c50	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000001f9c54	mov	x20, x0
00000000001f9c58	ldr	x0, [x19, #0xb0]
00000000001f9c5c	mov	x2, x20
00000000001f9c60	bl	"_objc_msgSend$writeData:"
00000000001f9c64	mov	x0, x20
00000000001f9c68	bl	0x575fd4 ; symbol stub for: _objc_release
00000000001f9c6c	mov	w8, #0x0
00000000001f9c70	b	0x1f9c78
00000000001f9c74	mov	w8, #0xffda
00000000001f9c78	sxth	w0, w8
00000000001f9c7c	ldp	x29, x30, [sp, #0x20]
00000000001f9c80	ldp	x20, x19, [sp, #0x10]
00000000001f9c84	ldp	x22, x21, [sp], #0x30
00000000001f9c88	ret
00000000001f9c8c	mov	x19, x0
00000000001f9c90	mov	x0, x20
00000000001f9c94	bl	0x575fd4 ; symbol stub for: _objc_release
00000000001f9c98	mov	x0, x19
00000000001f9c9c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CwFile::MakeStationery(bool)`

- **符号原名**：`__ZN6CwFile14MakeStationeryEb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：34 行

```asm
00000000001f845c	stp	x20, x19, [sp, #-0x20]!
00000000001f8460	stp	x29, x30, [sp, #0x10]
00000000001f8464	add	x29, sp, #0x10
00000000001f8468	mov	x20, x1
00000000001f846c	mov	x19, x0
00000000001f8470	bl	__ZNK13FileInterface11GetFileTypeEv
00000000001f8474	cbz	w20, 0x1f849c
00000000001f8478	mov	w1, #0x4d53
00000000001f847c	movk	w1, #0x7348, lsl #16
00000000001f8480	mov	w8, #0x4d54
00000000001f8484	movk	w8, #0x4348, lsl #16
00000000001f8488	cmp	w0, w8
00000000001f848c	b.eq	0x1f84c8
00000000001f8490	mov	w8, #0x4d53
00000000001f8494	movk	w8, #0x4348, lsl #16
00000000001f8498	b	0x1f84bc
00000000001f849c	mov	w1, #0x4d53
00000000001f84a0	movk	w1, #0x4348, lsl #16
00000000001f84a4	mov	w8, #0x4d54
00000000001f84a8	movk	w8, #0x7348, lsl #16
00000000001f84ac	cmp	w0, w8
00000000001f84b0	b.eq	0x1f84c8
00000000001f84b4	mov	w8, #0x4d53
00000000001f84b8	movk	w8, #0x7348, lsl #16
00000000001f84bc	cmp	w0, w8
00000000001f84c0	b.eq	0x1f84cc
00000000001f84c4	b	0x1f84d4
00000000001f84c8	add	w1, w1, #0x1
00000000001f84cc	mov	x0, x19
00000000001f84d0	bl	__ZN13FileInterface11SetFileTypeE14FinderFileType
00000000001f84d4	mov	w0, #0x0
00000000001f84d8	ldp	x29, x30, [sp, #0x10]
00000000001f84dc	ldp	x20, x19, [sp], #0x20
00000000001f84e0	ret
```

### `CwFile::SetPosRaw(long, FileSetPosMode)`

- **符号原名**：`__ZN6CwFile9SetPosRawEl14FileSetPosMode`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：34 行

```asm
00000000001f9d68	stp	x22, x21, [sp, #-0x30]!
00000000001f9d6c	stp	x20, x19, [sp, #0x10]
00000000001f9d70	stp	x29, x30, [sp, #0x20]
00000000001f9d74	add	x29, sp, #0x20
00000000001f9d78	mov	x21, x2
00000000001f9d7c	mov	x19, x1
00000000001f9d80	mov	x20, x0
00000000001f9d84	bl	__ZNK13FileInterface6IsOpenEv
00000000001f9d88	cbz	w0, 0x1f9dac
00000000001f9d8c	cmp	w21, #0x2
00000000001f9d90	b.eq	0x1f9db4
00000000001f9d94	cmp	w21, #0x1
00000000001f9d98	b.eq	0x1f9dc0
00000000001f9d9c	cbnz	w21, 0x1f9dd8
00000000001f9da0	ldr	x0, [x20, #0xb0]
00000000001f9da4	mov	x2, x19
00000000001f9da8	b	0x1f9dd4
00000000001f9dac	mov	w8, #0xffda
00000000001f9db0	b	0x1f9ddc
00000000001f9db4	ldr	x0, [x20, #0xb0]
00000000001f9db8	bl	_objc_msgSend$seekToEndOfFile
00000000001f9dbc	b	0x1f9dc8
00000000001f9dc0	ldr	x0, [x20, #0xb0]
00000000001f9dc4	bl	_objc_msgSend$offsetInFile
00000000001f9dc8	ldr	x8, [x20, #0xb0]
00000000001f9dcc	add	x2, x0, x19
00000000001f9dd0	mov	x0, x8
00000000001f9dd4	bl	"_objc_msgSend$seekToFileOffset:"
00000000001f9dd8	mov	w8, #0x0
00000000001f9ddc	sxth	w0, w8
00000000001f9de0	ldp	x29, x30, [sp, #0x20]
00000000001f9de4	ldp	x20, x19, [sp, #0x10]
00000000001f9de8	ldp	x22, x21, [sp], #0x30
00000000001f9dec	ret
```

### `CwFile::ReadFromFileReference(void*, unsigned long)`

- **符号原名**：`__ZN6CwFile21ReadFromFileReferenceEPvm`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：33 行

```asm
00000000001f9ca0	stp	x22, x21, [sp, #-0x30]!
00000000001f9ca4	stp	x20, x19, [sp, #0x10]
00000000001f9ca8	stp	x29, x30, [sp, #0x20]
00000000001f9cac	add	x29, sp, #0x20
00000000001f9cb0	mov	x19, x2
00000000001f9cb4	mov	x20, x1
00000000001f9cb8	mov	x21, x0
00000000001f9cbc	bl	__ZNK13FileInterface6IsOpenEv
00000000001f9cc0	cbz	w0, 0x1f9cf8
00000000001f9cc4	ldr	x0, [x21, #0xb0]
00000000001f9cc8	mov	x2, x19
00000000001f9ccc	bl	"_objc_msgSend$readDataOfLength:"
00000000001f9cd0	mov	x29, x29
00000000001f9cd4	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000001f9cd8	mov	x21, x0
00000000001f9cdc	mov	x2, x20
00000000001f9ce0	mov	x3, x19
00000000001f9ce4	bl	"_objc_msgSend$getBytes:length:"
00000000001f9ce8	mov	x0, x21
00000000001f9cec	bl	0x575fd4 ; symbol stub for: _objc_release
00000000001f9cf0	mov	w8, #0x0
00000000001f9cf4	b	0x1f9cfc
00000000001f9cf8	mov	w8, #0xffda
00000000001f9cfc	sxth	w0, w8
00000000001f9d00	ldp	x29, x30, [sp, #0x20]
00000000001f9d04	ldp	x20, x19, [sp, #0x10]
00000000001f9d08	ldp	x22, x21, [sp], #0x30
00000000001f9d0c	ret
00000000001f9d10	mov	x19, x0
00000000001f9d14	mov	x0, x21
00000000001f9d18	bl	0x575fd4 ; symbol stub for: _objc_release
00000000001f9d1c	mov	x0, x19
00000000001f9d20	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CwFile::GetEOFFromFileReference(long&) const`

- **符号原名**：`__ZNK6CwFile23GetEOFFromFileReferenceERl`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：32 行

```asm
00000000001f8880	stp	x22, x21, [sp, #-0x30]!
00000000001f8884	stp	x20, x19, [sp, #0x10]
00000000001f8888	stp	x29, x30, [sp, #0x20]
00000000001f888c	add	x29, sp, #0x20
00000000001f8890	mov	x20, x1
00000000001f8894	add	x0, x0, #0x48
00000000001f8898	adrp	x8, 1152 ; 0x678000
00000000001f889c	ldr	x8, [x8, #0x7c0] ; literal pool symbol address: _NSURLFileSizeKey
00000000001f88a0	ldr	x1, [x8]
00000000001f88a4	bl	__ZNK16MacFileReference16GetResourceValueEP8NSString
00000000001f88a8	mov	x29, x29
00000000001f88ac	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000001f88b0	mov	x19, x0
00000000001f88b4	cbz	x0, 0x1f88cc
00000000001f88b8	mov	x0, x19
00000000001f88bc	bl	_objc_msgSend$longValue
00000000001f88c0	mov	w21, #0x0
00000000001f88c4	str	x0, [x20]
00000000001f88c8	b	0x1f88d0
00000000001f88cc	mov	w21, #0xffd5
00000000001f88d0	mov	x0, x19
00000000001f88d4	bl	0x575fd4 ; symbol stub for: _objc_release
00000000001f88d8	sxth	w0, w21
00000000001f88dc	ldp	x29, x30, [sp, #0x20]
00000000001f88e0	ldp	x20, x19, [sp, #0x10]
00000000001f88e4	ldp	x22, x21, [sp], #0x30
00000000001f88e8	ret
00000000001f88ec	mov	x20, x0
00000000001f88f0	mov	x0, x19
00000000001f88f4	bl	0x575fd4 ; symbol stub for: _objc_release
00000000001f88f8	mov	x0, x20
00000000001f88fc	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CwFile::GetModTime(TimeRec*) const`

- **符号原名**：`__ZNK6CwFile10GetModTimeEP7TimeRec`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：32 行

```asm
00000000001f8920	stp	x22, x21, [sp, #-0x30]!
00000000001f8924	stp	x20, x19, [sp, #0x10]
00000000001f8928	stp	x29, x30, [sp, #0x20]
00000000001f892c	add	x29, sp, #0x20
00000000001f8930	mov	x20, x1
00000000001f8934	add	x0, x0, #0x48
00000000001f8938	adrp	x8, 1152 ; 0x678000
00000000001f893c	ldr	x8, [x8, #0x7b8] ; literal pool symbol address: _NSURLContentModificationDateKey
00000000001f8940	ldr	x1, [x8]
00000000001f8944	bl	__ZNK16MacFileReference16GetResourceValueEP8NSString
00000000001f8948	mov	x29, x29
00000000001f894c	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000001f8950	mov	x19, x0
00000000001f8954	cbz	x0, 0x1f896c
00000000001f8958	mov	x0, x19
00000000001f895c	bl	0x57283c ; symbol stub for: _CFDateGetAbsoluteTime
00000000001f8960	mov	w21, #0x0
00000000001f8964	str	d0, [x20]
00000000001f8968	b	0x1f8970
00000000001f896c	mov	w21, #0xffd5
00000000001f8970	mov	x0, x19
00000000001f8974	bl	0x575fd4 ; symbol stub for: _objc_release
00000000001f8978	sxth	w0, w21
00000000001f897c	ldp	x29, x30, [sp, #0x20]
00000000001f8980	ldp	x20, x19, [sp, #0x10]
00000000001f8984	ldp	x22, x21, [sp], #0x30
00000000001f8988	ret
00000000001f898c	mov	x20, x0
00000000001f8990	mov	x0, x19
00000000001f8994	bl	0x575fd4 ; symbol stub for: _objc_release
00000000001f8998	mov	x0, x20
00000000001f899c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CwFile::IsNetworkPath() const`

- **符号原名**：`__ZNK6CwFile13IsNetworkPathEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：28 行

```asm
00000000001f8bd0	stp	x20, x19, [sp, #-0x20]!
00000000001f8bd4	stp	x29, x30, [sp, #0x10]
00000000001f8bd8	add	x29, sp, #0x10
00000000001f8bdc	add	x0, x0, #0x48
00000000001f8be0	adrp	x8, 1152 ; 0x678000
00000000001f8be4	ldr	x8, [x8, #0x7e8] ; literal pool symbol address: _NSURLVolumeIsLocalKey
00000000001f8be8	ldr	x1, [x8]
00000000001f8bec	bl	__ZNK16MacFileReference16GetResourceValueEP8NSString
00000000001f8bf0	mov	x29, x29
00000000001f8bf4	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000001f8bf8	mov	x19, x0
00000000001f8bfc	cbz	x0, 0x1f8c10
00000000001f8c00	mov	x0, x19
00000000001f8c04	bl	_objc_msgSend$boolValue
00000000001f8c08	eor	w20, w0, #0x1
00000000001f8c0c	b	0x1f8c14
00000000001f8c10	mov	w20, #0x0
00000000001f8c14	mov	x0, x19
00000000001f8c18	bl	0x575fd4 ; symbol stub for: _objc_release
00000000001f8c1c	mov	x0, x20
00000000001f8c20	ldp	x29, x30, [sp, #0x10]
00000000001f8c24	ldp	x20, x19, [sp], #0x20
00000000001f8c28	ret
00000000001f8c2c	mov	x20, x0
00000000001f8c30	mov	x0, x19
00000000001f8c34	bl	0x575fd4 ; symbol stub for: _objc_release
00000000001f8c38	mov	x0, x20
00000000001f8c3c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CwFile::GetReference() const`

- **符号原名**：`__ZNK6CwFile12GetReferenceEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：22 行

```asm
00000000001f8750	stp	x22, x21, [sp, #-0x30]!
00000000001f8754	stp	x20, x19, [sp, #0x10]
00000000001f8758	stp	x29, x30, [sp, #0x20]
00000000001f875c	add	x29, sp, #0x20
00000000001f8760	mov	x21, x0
00000000001f8764	mov	x19, x8
00000000001f8768	mov	w0, #0x68
00000000001f876c	bl	0x5759bc ; symbol stub for: __Znwm
00000000001f8770	mov	x20, x0
00000000001f8774	add	x1, x21, #0x48
00000000001f8778	bl	__ZN16MacFileReferenceC1ERKS_
00000000001f877c	mov	x0, x19
00000000001f8780	mov	x1, x20
00000000001f8784	ldp	x29, x30, [sp, #0x20]
00000000001f8788	ldp	x20, x19, [sp, #0x10]
00000000001f878c	ldp	x22, x21, [sp], #0x30
00000000001f8790	b	__ZN5boost10shared_ptrI16MacFileReferenceEC2IS1_EEPT_
00000000001f8794	mov	x19, x0
00000000001f8798	mov	x0, x20
00000000001f879c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001f87a0	mov	x0, x19
00000000001f87a4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CwFile::CwFile(CwFile const&)`

- **符号原名**：`__ZN6CwFileC2ERKS_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：21 行

```asm
00000000001f810c	stp	x20, x19, [sp, #-0x20]!
00000000001f8110	stp	x29, x30, [sp, #0x10]
00000000001f8114	add	x29, sp, #0x10
00000000001f8118	mov	x20, x1
00000000001f811c	mov	x19, x0
00000000001f8120	bl	__ZN13FileInterfaceC2ERKS_
00000000001f8124	adrp	x8, 1179 ; 0x693000
00000000001f8128	add	x8, x8, #0x98
00000000001f812c	str	x8, [x0], #0x48
00000000001f8130	add	x1, x20, #0x48
00000000001f8134	bl	__ZN16MacFileReferenceC1ERKS_
00000000001f8138	str	xzr, [x19, #0xb0]
00000000001f813c	mov	x0, x19
00000000001f8140	ldp	x29, x30, [sp, #0x10]
00000000001f8144	ldp	x20, x19, [sp], #0x20
00000000001f8148	ret
00000000001f814c	mov	x20, x0
00000000001f8150	mov	x0, x19
00000000001f8154	bl	__ZN13FileInterfaceD2Ev
00000000001f8158	mov	x0, x20
00000000001f815c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CwFile::CwFile(boost::shared_ptr<MacFileReference> const&)`

- **符号原名**：`__ZN6CwFileC2ERKN5boost10shared_ptrI16MacFileReferenceEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：21 行

```asm
00000000001f8290	stp	x20, x19, [sp, #-0x20]!
00000000001f8294	stp	x29, x30, [sp, #0x10]
00000000001f8298	add	x29, sp, #0x10
00000000001f829c	mov	x20, x1
00000000001f82a0	mov	x19, x0
00000000001f82a4	bl	__ZN13FileInterfaceC2Ev
00000000001f82a8	adrp	x8, 1179 ; 0x693000
00000000001f82ac	add	x8, x8, #0x98
00000000001f82b0	str	x8, [x0], #0x48
00000000001f82b4	ldr	x1, [x20]
00000000001f82b8	bl	__ZN16MacFileReferenceC1ERKS_
00000000001f82bc	str	xzr, [x19, #0xb0]
00000000001f82c0	mov	x0, x19
00000000001f82c4	ldp	x29, x30, [sp, #0x10]
00000000001f82c8	ldp	x20, x19, [sp], #0x20
00000000001f82cc	ret
00000000001f82d0	mov	x20, x0
00000000001f82d4	mov	x0, x19
00000000001f82d8	bl	__ZN13FileInterfaceD2Ev
00000000001f82dc	mov	x0, x20
00000000001f82e0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CwFile::CwFile()`

- **符号原名**：`__ZN6CwFileC2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：19 行

```asm
00000000001f806c	stp	x20, x19, [sp, #-0x20]!
00000000001f8070	stp	x29, x30, [sp, #0x10]
00000000001f8074	add	x29, sp, #0x10
00000000001f8078	mov	x19, x0
00000000001f807c	bl	__ZN13FileInterfaceC2Ev
00000000001f8080	adrp	x8, 1179 ; 0x693000
00000000001f8084	add	x8, x8, #0x98
00000000001f8088	str	x8, [x0], #0x48
00000000001f808c	bl	__ZN16MacFileReferenceC1Ev
00000000001f8090	str	xzr, [x19, #0xb0]
00000000001f8094	mov	x0, x19
00000000001f8098	ldp	x29, x30, [sp, #0x10]
00000000001f809c	ldp	x20, x19, [sp], #0x20
00000000001f80a0	ret
00000000001f80a4	mov	x20, x0
00000000001f80a8	mov	x0, x19
00000000001f80ac	bl	__ZN13FileInterfaceD2Ev
00000000001f80b0	mov	x0, x20
00000000001f80b4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CwFile::CwFile(boost::shared_ptr<WebDAVClientProtocol> const&)`

- **符号原名**：`__ZN6CwFileC2ERKN5boost10shared_ptrI20WebDAVClientProtocolEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：19 行

```asm
00000000001f80bc	stp	x20, x19, [sp, #-0x20]!
00000000001f80c0	stp	x29, x30, [sp, #0x10]
00000000001f80c4	add	x29, sp, #0x10
00000000001f80c8	mov	x19, x0
00000000001f80cc	bl	__ZN13FileInterfaceC2ERKN5boost10shared_ptrI20WebDAVClientProtocolEE
00000000001f80d0	adrp	x8, 1179 ; 0x693000
00000000001f80d4	add	x8, x8, #0x98
00000000001f80d8	str	x8, [x0], #0x48
00000000001f80dc	bl	__ZN16MacFileReferenceC1Ev
00000000001f80e0	str	xzr, [x19, #0xb0]
00000000001f80e4	mov	x0, x19
00000000001f80e8	ldp	x29, x30, [sp, #0x10]
00000000001f80ec	ldp	x20, x19, [sp], #0x20
00000000001f80f0	ret
00000000001f80f4	mov	x20, x0
00000000001f80f8	mov	x0, x19
00000000001f80fc	bl	__ZN13FileInterfaceD2Ev
00000000001f8100	mov	x0, x20
00000000001f8104	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CwFile::operator=(CwFile const&)`

- **符号原名**：`__ZN6CwFileaSERKS_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：19 行

```asm
00000000001f84e4	stp	x20, x19, [sp, #-0x20]!
00000000001f84e8	stp	x29, x30, [sp, #0x10]
00000000001f84ec	add	x29, sp, #0x10
00000000001f84f0	mov	x19, x0
00000000001f84f4	cmp	x0, x1
00000000001f84f8	b.eq	0x1f8520
00000000001f84fc	mov	x20, x1
00000000001f8500	mov	x0, x19
00000000001f8504	bl	__ZN13FileInterfaceaSERKS_
00000000001f8508	add	x1, x20, #0x48
00000000001f850c	add	x0, x19, #0x48
00000000001f8510	bl	__ZN16MacFileReferenceaSERKS_
00000000001f8514	ldr	x0, [x19, #0xb0]
00000000001f8518	str	xzr, [x19, #0xb0]
00000000001f851c	bl	0x575fd4 ; symbol stub for: _objc_release
00000000001f8520	mov	x0, x19
00000000001f8524	ldp	x29, x30, [sp, #0x10]
00000000001f8528	ldp	x20, x19, [sp], #0x20
00000000001f852c	ret
```

### `CwFile::operator!=(CwFile const&) const`

- **符号原名**：`__ZNK6CwFileneERKS_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：19 行

```asm
00000000001f8574	stp	x20, x19, [sp, #-0x20]!
00000000001f8578	stp	x29, x30, [sp, #0x10]
00000000001f857c	add	x29, sp, #0x10
00000000001f8580	mov	x19, x1
00000000001f8584	mov	x20, x0
00000000001f8588	bl	__ZNK13FileInterface16IsWebDAVLocationEv
00000000001f858c	cbz	w0, 0x1f85a4
00000000001f8590	mov	x0, x20
00000000001f8594	mov	x1, x19
00000000001f8598	ldp	x29, x30, [sp, #0x10]
00000000001f859c	ldp	x20, x19, [sp], #0x20
00000000001f85a0	b	__ZNK13FileInterfaceneERKS_
00000000001f85a4	add	x0, x20, #0x48
00000000001f85a8	add	x1, x19, #0x48
00000000001f85ac	bl	__ZNK16MacFileReferenceeqERKS_
00000000001f85b0	eor	w0, w0, #0x1
00000000001f85b4	ldp	x29, x30, [sp, #0x10]
00000000001f85b8	ldp	x20, x19, [sp], #0x20
00000000001f85bc	ret
```

### `CwFile::CloseFileReference()`

- **符号原名**：`__ZN6CwFile18CloseFileReferenceEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：18 行

```asm
00000000001f9bcc	stp	x20, x19, [sp, #-0x20]!
00000000001f9bd0	stp	x29, x30, [sp, #0x10]
00000000001f9bd4	add	x29, sp, #0x10
00000000001f9bd8	mov	x19, x0
00000000001f9bdc	ldr	x0, [x0, #0xb0]
00000000001f9be0	bl	_objc_msgSend$closeFile
00000000001f9be4	ldr	x0, [x19, #0xb0]
00000000001f9be8	str	xzr, [x19, #0xb0]
00000000001f9bec	bl	0x575fd4 ; symbol stub for: _objc_release
00000000001f9bf0	mov	x0, x19
00000000001f9bf4	bl	__ZNK13FileInterface11GetWritableEv
00000000001f9bf8	cbz	w0, 0x1f9c04
00000000001f9bfc	add	x0, x19, #0x48
00000000001f9c00	bl	__ZN16MacFileReference29RemoveAllCachedResourceValuesEv
00000000001f9c04	mov	w0, #0x0
00000000001f9c08	ldp	x29, x30, [sp, #0x10]
00000000001f9c0c	ldp	x20, x19, [sp], #0x20
00000000001f9c10	ret
```

### `CwFile::operator==(CwFile const&) const`

- **符号原名**：`__ZNK6CwFileeqERKS_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：17 行

```asm
00000000001f8530	stp	x20, x19, [sp, #-0x20]!
00000000001f8534	stp	x29, x30, [sp, #0x10]
00000000001f8538	add	x29, sp, #0x10
00000000001f853c	mov	x19, x1
00000000001f8540	mov	x20, x0
00000000001f8544	bl	__ZNK13FileInterface16IsWebDAVLocationEv
00000000001f8548	cbz	w0, 0x1f8560
00000000001f854c	mov	x0, x20
00000000001f8550	mov	x1, x19
00000000001f8554	ldp	x29, x30, [sp, #0x10]
00000000001f8558	ldp	x20, x19, [sp], #0x20
00000000001f855c	b	__ZNK13FileInterfaceeqERKS_
00000000001f8560	add	x0, x20, #0x48
00000000001f8564	add	x1, x19, #0x48
00000000001f8568	ldp	x29, x30, [sp, #0x10]
00000000001f856c	ldp	x20, x19, [sp], #0x20
00000000001f8570	b	__ZNK16MacFileReferenceeqERKS_
```

### `CwFile::GetPosRaw(unsigned long*) const`

- **符号原名**：`__ZNK6CwFile9GetPosRawEPm`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：17 行

```asm
00000000001f9d24	stp	x20, x19, [sp, #-0x20]!
00000000001f9d28	stp	x29, x30, [sp, #0x10]
00000000001f9d2c	add	x29, sp, #0x10
00000000001f9d30	mov	x19, x1
00000000001f9d34	mov	x20, x0
00000000001f9d38	bl	__ZNK13FileInterface6IsOpenEv
00000000001f9d3c	cbz	w0, 0x1f9d54
00000000001f9d40	ldr	x0, [x20, #0xb0]
00000000001f9d44	bl	_objc_msgSend$offsetInFile
00000000001f9d48	mov	w8, #0x0
00000000001f9d4c	str	x0, [x19]
00000000001f9d50	b	0x1f9d58
00000000001f9d54	mov	w8, #0xffda
00000000001f9d58	sxth	w0, w8
00000000001f9d5c	ldp	x29, x30, [sp, #0x10]
00000000001f9d60	ldp	x20, x19, [sp], #0x20
00000000001f9d64	ret
```

### `CwFile::~CwFile()`

- **符号原名**：`__ZN6CwFileD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：16 行

```asm
00000000001f9f78	stp	x20, x19, [sp, #-0x20]!
00000000001f9f7c	stp	x29, x30, [sp, #0x10]
00000000001f9f80	add	x29, sp, #0x10
00000000001f9f84	mov	x19, x0
00000000001f9f88	adrp	x8, 1178 ; 0x693000
00000000001f9f8c	add	x8, x8, #0x98
00000000001f9f90	str	x8, [x0]
00000000001f9f94	ldr	x0, [x0, #0xb0]
00000000001f9f98	bl	0x575fd4 ; symbol stub for: _objc_release
00000000001f9f9c	add	x0, x19, #0x48
00000000001f9fa0	bl	__ZN16MacFileReferenceD1Ev
00000000001f9fa4	mov	x0, x19
00000000001f9fa8	bl	__ZN13FileInterfaceD2Ev
00000000001f9fac	ldp	x29, x30, [sp, #0x10]
00000000001f9fb0	ldp	x20, x19, [sp], #0x20
00000000001f9fb4	b	0x5759a4 ; symbol stub for: __ZdlPv
```

### `CwFile::TestExistFileReference() const`

- **符号原名**：`__ZNK6CwFile22TestExistFileReferenceEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：9 行

```asm
00000000001f8c40	stp	x29, x30, [sp, #-0x10]!
00000000001f8c44	mov	x29, sp
00000000001f8c48	add	x0, x0, #0x48
00000000001f8c4c	bl	__ZNK16MacFileReference14ActuallyExistsEv
00000000001f8c50	mov	w8, #-0x2b
00000000001f8c54	cmp	w0, #0x0
00000000001f8c58	csel	w0, wzr, w8, ne
00000000001f8c5c	ldp	x29, x30, [sp], #0x10
00000000001f8c60	ret
```

### `CwFile::SetEOFForFileReference(long)`

- **符号原名**：`__ZN6CwFile22SetEOFForFileReferenceEl`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：8 行

```asm
00000000001f8900	stp	x29, x30, [sp, #-0x10]!
00000000001f8904	mov	x29, sp
00000000001f8908	ldr	x0, [x0, #0xb0]
00000000001f890c	mov	x2, x1
00000000001f8910	bl	"_objc_msgSend$truncateFileAtOffset:"
00000000001f8914	mov	w0, #0x0
00000000001f8918	ldp	x29, x30, [sp], #0x10
00000000001f891c	ret
```

