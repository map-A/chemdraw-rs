# 类反汇编规范：`cceMonomerLibrary`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：33

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `cceMonomerLibrary::cceMonomerLibrary(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 67 | Complex |
| `cceMonomerLibrary::cceMonomerLibrary(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 1 | Trivial/Inline |
| `cceMonomerLibrary::~cceMonomerLibrary()` | 33 | Complex |
| `cceMonomerLibrary::~cceMonomerLibrary()` | 1 | Trivial/Inline |
| `cceMonomerLibrary::~cceMonomerLibrary()` | 5 | Medium |
| `cceMonomerLibrary::WillRemoveFromLibraryCollection()` | 35 | Complex |
| `cceMonomerLibrary::GetMonomers() const` | 2 | Trivial/Inline |
| `cceMonomerLibrary::GetNamespace() const` | 2 | Trivial/Inline |
| `cceMonomerLibrary::SetNamespace(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 21 | Medium |
| `cceMonomerLibrary::NotifyChange(cceMonomerLibrary::ChangeType)` | 31 | Medium |
| `cceMonomerLibrary::GetSourceLocation() const` | 2 | Trivial/Inline |
| `cceMonomerLibrary::SetSourceLocation(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 2 | Trivial/Inline |
| `cceMonomerLibrary::SetMonomers(std::__1::vector<boost::shared_ptr<cceMonomerTemplate>, std::__1::allocator<boost::shared_ptr<cceMonomerTemplate>>> const&)` | 17 | Medium |
| `cceMonomerLibrary::GetAccessMode() const` | 2 | Trivial/Inline |
| `cceMonomerLibrary::Load()` | 52 | Complex |
| `cceMonomerLibrary::LoadFromStream(std::__1::basic_istream<char, std::__1::char_traits<char>>&)` | 249 | Complex |
| `cceMonomerLibrary::IsMemoryLibrary() const` | 8 | Medium |
| `cceMonomerLibrary::GetVersion() const` | 2 | Trivial/Inline |
| `cceMonomerLibrary::RemoveOldVersionMonomers()` | 33 | Complex |
| `cceMonomerLibrary::LoadMonomer(boost::shared_ptr<cceMonomerTemplate>)` | 75 | Complex |
| `cceMonomerLibrary::Save()` | 1 | Trivial/Inline |
| `cceMonomerLibrary::SaveToStream(std::__1::basic_ostream<char, std::__1::char_traits<char>>&, bool)` | 121 | Complex |
| `cceMonomerLibrary::GetMonomer(cceMonomerIdentifier const&, cceMonomerLibrary::DeprecationMode) const` | 26 | Medium |
| `cceMonomerLibrary::SetMonomerDeprecated(cceMonomerIdentifier const&, bool)` | 56 | Complex |
| `cceMonomerLibrary::ThrowIfReadOnly()` | 27 | Medium |
| `cceMonomerLibrary::AddMonomerTemplate(cceMonomerTemplate const&)` | 188 | Complex |
| `cceMonomerLibrary::GetNextVersionForMonomerTemplate(cceMonomerIdentifier) const` | 42 | Complex |
| `cceMonomerLibrary::RemoveMonomer(cceMonomerIdentifier const&)` | 62 | Complex |
| `cceMonomerLibrary::GetNaturalAnalogs(ccePolymerType, cceMonomerType, std::__1::set<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::less<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>, std::__1::allocator<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>>&) const` | 42 | Complex |
| `cceMonomerLibrary::FilterMonomers(cceMonomerANDQuery const&, bool) const` | 154 | Complex |
| `cceMonomerLibrary::GetMonomerTemplates(ccePolymerType, cceMonomerType, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 63 | Complex |
| `cceMonomerLibrary::ConnectLibraryChangedSignal(boost::signals2::slot<void (cceMonomerLibrary::ChangeType, boost::shared_ptr<cceMonomerLibrary>), boost::function<void (cceMonomerLibrary::ChangeType, boost::shared_ptr<cceMonomerLibrary>)>> const&)` | 3 | Trivial/Inline |
| `cceMonomerLibrary::ContainsMonomer(cceMonomerTemplate const&) const` | 119 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `cceMonomerLibrary::LoadFromStream(std::__1::basic_istream<char, std::__1::char_traits<char>>&)`

- **符号原名**：`__ZN17cceMonomerLibrary14LoadFromStreamERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：249 行

```asm
00000000003cd248	sub	sp, sp, #0x130
00000000003cd24c	stp	x26, x25, [sp, #0xe0]
00000000003cd250	stp	x24, x23, [sp, #0xf0]
00000000003cd254	stp	x22, x21, [sp, #0x100]
00000000003cd258	stp	x20, x19, [sp, #0x110]
00000000003cd25c	stp	x29, x30, [sp, #0x120]
00000000003cd260	add	x29, sp, #0x120
00000000003cd264	mov	x20, x1
00000000003cd268	mov	x19, x0
00000000003cd26c	adrp	x8, 1495 ; 0x9a4000
00000000003cd270	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000003cd274	ldr	x8, [x8]
00000000003cd278	stur	x8, [x29, #-0x48]
00000000003cd27c	ldur	q0, [x0, #0x68]
00000000003cd280	stp	xzr, xzr, [x0, #0x68]
00000000003cd284	stur	q0, [sp, #0x58]
00000000003cd288	ldr	x8, [x0, #0x78]
00000000003cd28c	str	xzr, [x0, #0x78]
00000000003cd290	str	x8, [sp, #0x68]
00000000003cd294	adrp	x1, 1371 ; 0x928000
00000000003cd298	add	x1, x1, #0x453 ; literal pool for: "The specified file is not a valid monomer library"
00000000003cd29c	add	x0, sp, #0x40
00000000003cd2a0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003cd2a4	ldr	x8, [x20]
00000000003cd2a8	ldur	x8, [x8, #-0x18]
00000000003cd2ac	add	x8, x20, x8
00000000003cd2b0	ldr	w8, [x8, #0x20]
00000000003cd2b4	cbnz	w8, 0x3cd4e4
00000000003cd2b8	mov	x0, x20
00000000003cd2bc	bl	0x888e0c ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEE4peekEv
00000000003cd2c0	cmn	w0, #0x1
00000000003cd2c4	b.eq	0x3cd46c
00000000003cd2c8	stp	x20, xzr, [sp, #0x28]
00000000003cd2cc	str	wzr, [sp, #0x38]
00000000003cd2d0	add	x0, sp, #0x70
00000000003cd2d4	mov	x1, #0x0
00000000003cd2d8	mov	w2, #0x400
00000000003cd2dc	mov	x3, #0x0
00000000003cd2e0	bl	__ZN9rapidjson15GenericDocumentINS_4UTF8IcEENS_19MemoryPoolAllocatorINS_12CrtAllocatorEEES4_EC2EPS5_mPS4_
00000000003cd2e4	add	x0, sp, #0x70
00000000003cd2e8	add	x1, sp, #0x28
00000000003cd2ec	bl	__ZN9rapidjson15GenericDocumentINS_4UTF8IcEENS_19MemoryPoolAllocatorINS_12CrtAllocatorEEES4_E11ParseStreamILj0ES2_NS_19BasicIStreamWrapperINSt3__113basic_istreamIcNS9_11char_traitsIcEEEEEEEERS6_RT1_
00000000003cd2f0	ldr	w8, [sp, #0xc8]
00000000003cd2f4	cbnz	w8, 0x3cd518
00000000003cd2f8	ldrh	w8, [sp, #0x86]
00000000003cd2fc	cmp	w8, #0x4
00000000003cd300	b.ne	0x3cd518
00000000003cd304	stp	xzr, xzr, [sp, #0x10]
00000000003cd308	str	xzr, [sp, #0x20]
00000000003cd30c	ldr	w8, [sp, #0x70]
00000000003cd310	cbz	w8, 0x3cd430
00000000003cd314	add	x21, x19, #0x18
00000000003cd318	mov	x10, sp
00000000003cd31c	ldr	x9, [sp, #0x78]
00000000003cd320	add	x20, x10, #0x8
00000000003cd324	mov	w24, #0x1
00000000003cd328	mov	w25, #0x18
00000000003cd32c	mov	x22, x9
00000000003cd330	ldrh	w10, [x22, #0x16]
00000000003cd334	cmp	w10, #0x3
00000000003cd338	b.ne	0x3cd420
00000000003cd33c	mov	w0, #0x1e8
00000000003cd340	bl	0x889298 ; symbol stub for: __Znwm
00000000003cd344	mov	x23, x0
00000000003cd348	bl	__ZN18cceMonomerTemplateC1Ev
00000000003cd34c	mov	x0, sp
00000000003cd350	mov	x1, x23
00000000003cd354	bl	__ZN5boost10shared_ptrI18cceMonomerTemplateEC2IS1_EEPT_
00000000003cd358	ldr	x0, [sp]
00000000003cd35c	mov	x1, x22
00000000003cd360	bl	__ZN18cceMonomerTemplate30DeserializeFromRapidJsonObjectERKN9rapidjson12GenericValueINS0_4UTF8IcEENS0_19MemoryPoolAllocatorINS0_12CrtAllocatorEEEEE
00000000003cd364	ldr	x0, [sp]
00000000003cd368	bl	__ZNK18cceMonomerTemplate7IsValidEv
00000000003cd36c	cbz	w0, 0x3cd410
00000000003cd370	ldr	x0, [sp]
00000000003cd374	mov	x1, x21
00000000003cd378	bl	__ZN18cceMonomerTemplate12SetNamespaceERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000003cd37c	ldrsb	w8, [x19, #0x47]
00000000003cd380	tbnz	w8, #0x1f, 0x3cd38c
00000000003cd384	and	x8, x8, #0xff
00000000003cd388	b	0x3cd390
00000000003cd38c	ldr	x8, [x19, #0x38]
00000000003cd390	ldr	x0, [sp]
00000000003cd394	cmp	x8, #0x0
00000000003cd398	cset	w1, ne
00000000003cd39c	bl	__ZN18cceMonomerTemplate26SetResolvedToSharedLibraryEb
00000000003cd3a0	ldp	x8, x9, [sp, #0x18]
00000000003cd3a4	cmp	x8, x9
00000000003cd3a8	b.eq	0x3cd3d4
00000000003cd3ac	ldr	x9, [sp]
00000000003cd3b0	str	x9, [x8]
00000000003cd3b4	ldr	x9, [sp, #0x8]
00000000003cd3b8	str	x9, [x8, #0x8]
00000000003cd3bc	cbz	x9, 0x3cd3c8
00000000003cd3c0	add	x9, x9, #0x8
00000000003cd3c4	ldadd	w24, w9, [x9]
00000000003cd3c8	add	x8, x8, #0x10
00000000003cd3cc	str	x8, [sp, #0x18]
00000000003cd3d0	b	0x3cd3e0
00000000003cd3d4	add	x0, sp, #0x10
00000000003cd3d8	mov	x1, sp
00000000003cd3dc	bl	__ZNSt3__16vectorIN5boost10shared_ptrI18cceMonomerTemplateEENS_9allocatorIS4_EEE21__push_back_slow_pathIRKS4_EEvOT_
00000000003cd3e0	ldr	x0, [sp]
00000000003cd3e4	bl	__ZNK18cceMonomerTemplate5GetIdEv
00000000003cd3e8	ldr	w8, [x19, #0x80]
00000000003cd3ec	cmp	w0, w8
00000000003cd3f0	b.ls	0x3cd400
00000000003cd3f4	ldr	x0, [sp]
00000000003cd3f8	bl	__ZNK18cceMonomerTemplate5GetIdEv
00000000003cd3fc	str	w0, [x19, #0x80]
00000000003cd400	ldr	x0, [sp]
00000000003cd404	bl	__ZNK18cceMonomerTemplate15GetStreamFormatEv
00000000003cd408	cbnz	w0, 0x3cd410
00000000003cd40c	str	x24, [x19, #0x88]
00000000003cd410	mov	x0, x20
00000000003cd414	bl	__ZN5boost6detail12shared_countD2Ev
00000000003cd418	ldr	x9, [sp, #0x78]
00000000003cd41c	ldr	w8, [sp, #0x70]
00000000003cd420	add	x22, x22, #0x18
00000000003cd424	madd	x10, x8, x25, x9
00000000003cd428	cmp	x22, x10
00000000003cd42c	b.ne	0x3cd330
00000000003cd430	add	x1, sp, #0x10
00000000003cd434	mov	x0, x19
00000000003cd438	bl	__ZN17cceMonomerLibrary11SetMonomersERKNSt3__16vectorIN5boost10shared_ptrI18cceMonomerTemplateEENS0_9allocatorIS5_EEEE
00000000003cd43c	ldr	x8, [x19, #0x88]
00000000003cd440	cmp	x8, #0x1
00000000003cd444	b.hi	0x3cd450
00000000003cd448	mov	x0, x19
00000000003cd44c	bl	__ZN17cceMonomerLibrary24RemoveOldVersionMonomersEv
00000000003cd450	add	x8, sp, #0x10
00000000003cd454	str	x8, [sp]
00000000003cd458	mov	x0, sp
00000000003cd45c	bl	__ZNSt3__16vectorIN5boost10shared_ptrI18cceMonomerTemplateEENS_9allocatorIS4_EEE16__destroy_vectorclB8ue170006Ev
00000000003cd460	add	x0, sp, #0x70
00000000003cd464	bl	__ZN9rapidjson15GenericDocumentINS_4UTF8IcEENS_19MemoryPoolAllocatorINS_12CrtAllocatorEEES4_ED2Ev
00000000003cd468	b	0x3cd490
00000000003cd46c	stp	xzr, xzr, [sp, #0x70]
00000000003cd470	str	xzr, [sp, #0x80]
00000000003cd474	add	x20, sp, #0x70
00000000003cd478	add	x1, sp, #0x70
00000000003cd47c	mov	x0, x19
00000000003cd480	bl	__ZN17cceMonomerLibrary11SetMonomersERKNSt3__16vectorIN5boost10shared_ptrI18cceMonomerTemplateEENS0_9allocatorIS5_EEEE
00000000003cd484	str	x20, [sp, #0x28]
00000000003cd488	add	x0, sp, #0x28
00000000003cd48c	bl	__ZNSt3__16vectorIN5boost10shared_ptrI18cceMonomerTemplateEENS_9allocatorIS4_EEE16__destroy_vectorclB8ue170006Ev
00000000003cd490	ldrsb	w8, [sp, #0x57]
00000000003cd494	tbz	w8, #0x1f, 0x3cd4a0
00000000003cd498	ldr	x0, [sp, #0x40]
00000000003cd49c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003cd4a0	add	x8, sp, #0x58
00000000003cd4a4	str	x8, [sp, #0x70]
00000000003cd4a8	add	x0, sp, #0x70
00000000003cd4ac	bl	__ZNSt3__16vectorIN5boost10shared_ptrI18cceMonomerTemplateEENS_9allocatorIS4_EEE16__destroy_vectorclB8ue170006Ev
00000000003cd4b0	ldur	x8, [x29, #-0x48]
00000000003cd4b4	adrp	x9, 1495 ; 0x9a4000
00000000003cd4b8	ldr	x9, [x9, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000003cd4bc	ldr	x9, [x9]
00000000003cd4c0	cmp	x9, x8
00000000003cd4c4	b.ne	0x3cd514
00000000003cd4c8	ldp	x29, x30, [sp, #0x120]
00000000003cd4cc	ldp	x20, x19, [sp, #0x110]
00000000003cd4d0	ldp	x22, x21, [sp, #0x100]
00000000003cd4d4	ldp	x24, x23, [sp, #0xf0]
00000000003cd4d8	ldp	x26, x25, [sp, #0xe0]
00000000003cd4dc	add	sp, sp, #0x130
00000000003cd4e0	ret
00000000003cd4e4	mov	w0, #0x48
00000000003cd4e8	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
00000000003cd4ec	mov	x20, x0
00000000003cd4f0	add	x1, sp, #0x40
00000000003cd4f4	bl	__ZN26cceMonomerLibraryExceptionC2ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000003cd4f8	adrp	x1, 1530 ; 0x9c7000
00000000003cd4fc	add	x1, x1, #0xf28
00000000003cd500	adrp	x2, 0 ; 0x3cd000
00000000003cd504	add	x2, x2, #0x654
00000000003cd508	mov	x0, x20
00000000003cd50c	bl	0x889334 ; symbol stub for: ___cxa_throw
00000000003cd510	b	0x3cd604
00000000003cd514	bl	0x8893a0 ; symbol stub for: ___stack_chk_fail
00000000003cd518	mov	w0, #0x48
00000000003cd51c	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
00000000003cd520	mov	x20, x0
00000000003cd524	add	x1, sp, #0x40
00000000003cd528	bl	__ZN26cceMonomerLibraryExceptionC2ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000003cd52c	adrp	x1, 1530 ; 0x9c7000
00000000003cd530	add	x1, x1, #0xf28
00000000003cd534	adrp	x2, 0 ; 0x3cd000
00000000003cd538	add	x2, x2, #0x654
00000000003cd53c	mov	x0, x20
00000000003cd540	bl	0x889334 ; symbol stub for: ___cxa_throw
00000000003cd544	b	0x3cd604
00000000003cd548	mov	x21, x0
00000000003cd54c	mov	x0, x20
00000000003cd550	bl	0x8892ec ; symbol stub for: ___cxa_free_exception
00000000003cd554	b	0x3cd5d4
00000000003cd558	mov	x21, x0
00000000003cd55c	str	x20, [sp, #0x28]
00000000003cd560	add	x0, sp, #0x28
00000000003cd564	bl	__ZNSt3__16vectorIN5boost10shared_ptrI18cceMonomerTemplateEENS_9allocatorIS4_EEE16__destroy_vectorclB8ue170006Ev
00000000003cd568	b	0x3cd5dc
00000000003cd56c	b	0x3cd590
00000000003cd570	mov	x21, x0
00000000003cd574	mov	x0, x20
00000000003cd578	bl	0x8892ec ; symbol stub for: ___cxa_free_exception
00000000003cd57c	b	0x3cd5dc
00000000003cd580	b	0x3cd590
00000000003cd584	b	0x3cd5b0
00000000003cd588	mov	x21, x0
00000000003cd58c	b	0x3cd5d4
00000000003cd590	mov	x21, x0
00000000003cd594	b	0x3cd5dc
00000000003cd598	mov	x21, x0
00000000003cd59c	b	0x3cd5ec
00000000003cd5a0	mov	x21, x0
00000000003cd5a4	mov	x0, x23
00000000003cd5a8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003cd5ac	b	0x3cd5c4
00000000003cd5b0	mov	x21, x0
00000000003cd5b4	b	0x3cd5c4
00000000003cd5b8	mov	x21, x0
00000000003cd5bc	mov	x0, x20
00000000003cd5c0	bl	__ZN5boost6detail12shared_countD2Ev
00000000003cd5c4	add	x8, sp, #0x10
00000000003cd5c8	str	x8, [sp]
00000000003cd5cc	mov	x0, sp
00000000003cd5d0	bl	__ZNSt3__16vectorIN5boost10shared_ptrI18cceMonomerTemplateEENS_9allocatorIS4_EEE16__destroy_vectorclB8ue170006Ev
00000000003cd5d4	add	x0, sp, #0x70
00000000003cd5d8	bl	__ZN9rapidjson15GenericDocumentINS_4UTF8IcEENS_19MemoryPoolAllocatorINS_12CrtAllocatorEEES4_ED2Ev
00000000003cd5dc	ldrsb	w8, [sp, #0x57]
00000000003cd5e0	tbz	w8, #0x1f, 0x3cd5ec
00000000003cd5e4	ldr	x0, [sp, #0x40]
00000000003cd5e8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003cd5ec	mov	x0, x21
00000000003cd5f0	bl	0x8892d4 ; symbol stub for: ___cxa_begin_catch
00000000003cd5f4	add	x1, sp, #0x58
00000000003cd5f8	mov	x0, x19
00000000003cd5fc	bl	__ZN17cceMonomerLibrary11SetMonomersERKNSt3__16vectorIN5boost10shared_ptrI18cceMonomerTemplateEENS0_9allocatorIS5_EEEE
00000000003cd600	bl	0x889328 ; symbol stub for: ___cxa_rethrow
00000000003cd604	brk	#0x1
00000000003cd608	mov	x19, x0
00000000003cd60c	bl	0x8892e0 ; symbol stub for: ___cxa_end_catch
00000000003cd610	add	x8, sp, #0x58
00000000003cd614	str	x8, [sp, #0x70]
00000000003cd618	add	x0, sp, #0x70
00000000003cd61c	bl	__ZNSt3__16vectorIN5boost10shared_ptrI18cceMonomerTemplateEENS_9allocatorIS4_EEE16__destroy_vectorclB8ue170006Ev
00000000003cd620	mov	x0, x19
00000000003cd624	bl	0x888b00 ; symbol stub for: __Unwind_Resume
00000000003cd628	bl	___clang_call_terminate
```

### `cceMonomerLibrary::AddMonomerTemplate(cceMonomerTemplate const&)`

- **符号原名**：`__ZN17cceMonomerLibrary18AddMonomerTemplateERK18cceMonomerTemplate`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：188 行

```asm
00000000003ce52c	sub	sp, sp, #0x120
00000000003ce530	stp	x28, x27, [sp, #0xe0]
00000000003ce534	stp	x22, x21, [sp, #0xf0]
00000000003ce538	stp	x20, x19, [sp, #0x100]
00000000003ce53c	stp	x29, x30, [sp, #0x110]
00000000003ce540	add	x29, sp, #0x110
00000000003ce544	mov	x21, x1
00000000003ce548	mov	x20, x0
00000000003ce54c	mov	x19, x8
00000000003ce550	bl	__ZN17cceMonomerLibrary15ThrowIfReadOnlyEv
00000000003ce554	mov	x8, x19
00000000003ce558	mov	x0, x21
00000000003ce55c	bl	__ZN5boost11make_sharedI18cceMonomerTemplateJRKS1_EEENS_6detail15sp_if_not_arrayIT_E4typeEDpOT0_
00000000003ce560	ldr	x0, [x19]
00000000003ce564	add	x1, x20, #0x18
00000000003ce568	bl	__ZN18cceMonomerTemplate12SetNamespaceERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000003ce56c	ldr	x0, [x19]
00000000003ce570	ldrsb	w8, [x20, #0x47]
00000000003ce574	tbnz	w8, #0x1f, 0x3ce580
00000000003ce578	and	x8, x8, #0xff
00000000003ce57c	b	0x3ce584
00000000003ce580	ldr	x8, [x20, #0x38]
00000000003ce584	cmp	x8, #0x0
00000000003ce588	cset	w1, ne
00000000003ce58c	bl	__ZN18cceMonomerTemplate26SetResolvedToSharedLibraryEb
00000000003ce590	ldr	x22, [x19]
00000000003ce594	add	x8, sp, #0x80
00000000003ce598	mov	x0, x21
00000000003ce59c	bl	__ZNK18cceMonomerTemplate19GetUniqueIdentifierEv
00000000003ce5a0	add	x1, sp, #0x80
00000000003ce5a4	mov	x0, x20
00000000003ce5a8	bl	__ZNK17cceMonomerLibrary32GetNextVersionForMonomerTemplateE20cceMonomerIdentifier
00000000003ce5ac	str	w0, [sp, #0x60]
00000000003ce5b0	add	x1, sp, #0x60
00000000003ce5b4	mov	x0, x22
00000000003ce5b8	bl	__ZN18cceMonomerTemplate10SetVersionERKj
00000000003ce5bc	ldrsb	w8, [sp, #0xd7]
00000000003ce5c0	tbz	w8, #0x1f, 0x3ce5cc
00000000003ce5c4	ldr	x0, [sp, #0xc0]
00000000003ce5c8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003ce5cc	ldrsb	w8, [sp, #0xaf]
00000000003ce5d0	tbz	w8, #0x1f, 0x3ce5dc
00000000003ce5d4	ldr	x0, [sp, #0x98]
00000000003ce5d8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003ce5dc	ldrsb	w8, [sp, #0x97]
00000000003ce5e0	tbz	w8, #0x1f, 0x3ce5ec
00000000003ce5e4	ldr	x0, [sp, #0x80]
00000000003ce5e8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003ce5ec	ldr	w8, [x20, #0x80]
00000000003ce5f0	add	w1, w8, #0x1
00000000003ce5f4	str	w1, [x20, #0x80]
00000000003ce5f8	ldr	x0, [x19]
00000000003ce5fc	bl	__ZN18cceMonomerTemplate5SetIdEj
00000000003ce600	ldrsb	w8, [x20, #0x47]
00000000003ce604	tbnz	w8, #0x1f, 0x3ce614
00000000003ce608	and	x8, x8, #0xff
00000000003ce60c	cbnz	x8, 0x3ce61c
00000000003ce610	b	0x3ce64c
00000000003ce614	ldr	x8, [x20, #0x38]
00000000003ce618	cbz	x8, 0x3ce64c
00000000003ce61c	add	x0, sp, #0x60
00000000003ce620	bl	__ZN27cceMonomerTemplateValidatorC1Ev
00000000003ce624	ldr	x1, [x19]
00000000003ce628	add	x0, sp, #0x60
00000000003ce62c	mov	x2, x20
00000000003ce630	bl	__ZN27cceMonomerTemplateValidator15CanAddToLibraryERK18cceMonomerTemplateRK17cceMonomerLibrary
00000000003ce634	tbz	w0, #0x0, 0x3ce6c4
00000000003ce638	add	x8, sp, #0x60
00000000003ce63c	add	x8, x8, #0x8
00000000003ce640	str	x8, [sp, #0x48]
00000000003ce644	add	x0, sp, #0x48
00000000003ce648	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
00000000003ce64c	ldp	x8, x9, [x20, #0x70]
00000000003ce650	cmp	x8, x9
00000000003ce654	b.eq	0x3ce684
00000000003ce658	ldr	x9, [x19]
00000000003ce65c	str	x9, [x8]
00000000003ce660	ldr	x9, [x19, #0x8]
00000000003ce664	str	x9, [x8, #0x8]
00000000003ce668	cbz	x9, 0x3ce678
00000000003ce66c	add	x9, x9, #0x8
00000000003ce670	mov	w10, #0x1
00000000003ce674	ldadd	w10, w9, [x9]
00000000003ce678	add	x8, x8, #0x10
00000000003ce67c	str	x8, [x20, #0x70]
00000000003ce680	b	0x3ce690
00000000003ce684	add	x0, x20, #0x68
00000000003ce688	mov	x1, x19
00000000003ce68c	bl	__ZNSt3__16vectorIN5boost10shared_ptrI18cceMonomerTemplateEENS_9allocatorIS4_EEE21__push_back_slow_pathIRKS4_EEvOT_
00000000003ce690	ldr	x8, [x20]
00000000003ce694	ldr	x8, [x8, #0x48]
00000000003ce698	mov	x0, x20
00000000003ce69c	blr	x8
00000000003ce6a0	mov	x0, x20
00000000003ce6a4	mov	w1, #0x4
00000000003ce6a8	bl	__ZN17cceMonomerLibrary12NotifyChangeENS_10ChangeTypeE
00000000003ce6ac	ldp	x29, x30, [sp, #0x110]
00000000003ce6b0	ldp	x20, x19, [sp, #0x100]
00000000003ce6b4	ldp	x22, x21, [sp, #0xf0]
00000000003ce6b8	ldp	x28, x27, [sp, #0xe0]
00000000003ce6bc	add	sp, sp, #0x120
00000000003ce6c0	ret
00000000003ce6c4	adrp	x1, 1370 ; 0x928000
00000000003ce6c8	add	x1, x1, #0x53e ; literal pool for: "Monomer could not be saved\n"
00000000003ce6cc	add	x0, sp, #0x48
00000000003ce6d0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003ce6d4	mov	w0, #0x10
00000000003ce6d8	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
00000000003ce6dc	mov	x20, x0
00000000003ce6e0	mov	x8, sp
00000000003ce6e4	add	x0, sp, #0x60
00000000003ce6e8	bl	__ZNK27cceMonomerTemplateValidator19GetValidationErrorsEv
00000000003ce6ec	mov	x22, sp
00000000003ce6f0	add	x8, sp, #0x18
00000000003ce6f4	mov	x0, sp
00000000003ce6f8	bl	__ZN27cceMonomerTemplateValidator24FormatValidationMessagesERKNSt3__16vectorINS0_12basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEENS5_IS7_EEEE
00000000003ce6fc	add	x8, sp, #0x30
00000000003ce700	add	x0, sp, #0x48
00000000003ce704	add	x1, sp, #0x18
00000000003ce708	bl	__ZNSt3__1plB8ue170006IcNS_11char_traitsIcEENS_9allocatorIcEEEENS_12basic_stringIT_T0_T1_EERKS9_OS9_
00000000003ce70c	mov	w22, #0x1
00000000003ce710	add	x1, sp, #0x30
00000000003ce714	mov	x0, x20
00000000003ce718	bl	0x888c38 ; symbol stub for: __ZNSt13runtime_errorC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000003ce71c	mov	w22, #0x0
00000000003ce720	adrp	x1, 1494 ; 0x9a4000
00000000003ce724	ldr	x1, [x1, #0x9c8] ; literal pool symbol address: __ZTISt13runtime_error
00000000003ce728	adrp	x2, 1494 ; 0x9a4000
00000000003ce72c	ldr	x2, [x2, #0x460] ; literal pool symbol address: __ZNSt13runtime_errorD1Ev
00000000003ce730	mov	x0, x20
00000000003ce734	bl	0x889334 ; symbol stub for: ___cxa_throw
00000000003ce738	brk	#0x1
00000000003ce73c	mov	x21, x0
00000000003ce740	ldrsb	w8, [sp, #0x47]
00000000003ce744	tbz	w8, #0x1f, 0x3ce75c
00000000003ce748	ldr	x0, [sp, #0x30]
00000000003ce74c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003ce750	b	0x3ce75c
00000000003ce754	mov	x21, x0
00000000003ce758	mov	w22, #0x1
00000000003ce75c	ldrsb	w8, [sp, #0x2f]
00000000003ce760	tbz	w8, #0x1f, 0x3ce784
00000000003ce764	ldr	x0, [sp, #0x18]
00000000003ce768	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003ce76c	mov	x8, sp
00000000003ce770	stur	x8, [x29, #-0x38]
00000000003ce774	sub	x0, x29, #0x38
00000000003ce778	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
00000000003ce77c	tbnz	w22, #0x0, 0x3ce7b4
00000000003ce780	b	0x3ce7bc
00000000003ce784	mov	x8, sp
00000000003ce788	stur	x8, [x29, #-0x38]
00000000003ce78c	sub	x0, x29, #0x38
00000000003ce790	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
00000000003ce794	cbnz	w22, 0x3ce7b4
00000000003ce798	b	0x3ce7bc
00000000003ce79c	mov	x21, x0
00000000003ce7a0	stur	x22, [x29, #-0x38]
00000000003ce7a4	sub	x0, x29, #0x38
00000000003ce7a8	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
00000000003ce7ac	b	0x3ce7b4
00000000003ce7b0	mov	x21, x0
00000000003ce7b4	mov	x0, x20
00000000003ce7b8	bl	0x8892ec ; symbol stub for: ___cxa_free_exception
00000000003ce7bc	ldrsb	w8, [sp, #0x5f]
00000000003ce7c0	tbz	w8, #0x1f, 0x3ce7d8
00000000003ce7c4	ldr	x0, [sp, #0x48]
00000000003ce7c8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003ce7cc	b	0x3ce7d8
00000000003ce7d0	b	0x3ce7d4
00000000003ce7d4	mov	x21, x0
00000000003ce7d8	add	x8, sp, #0x60
00000000003ce7dc	add	x8, x8, #0x8
00000000003ce7e0	str	x8, [sp, #0x48]
00000000003ce7e4	add	x0, sp, #0x48
00000000003ce7e8	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
00000000003ce7ec	b	0x3ce80c
00000000003ce7f0	b	0x3ce808
00000000003ce7f4	b	0x3ce808
00000000003ce7f8	mov	x21, x0
00000000003ce7fc	add	x0, sp, #0x80
00000000003ce800	bl	__ZN20cceMonomerIdentifierD1Ev
00000000003ce804	b	0x3ce80c
00000000003ce808	mov	x21, x0
00000000003ce80c	add	x0, x19, #0x8
00000000003ce810	bl	__ZN5boost6detail12shared_countD2Ev
00000000003ce814	mov	x0, x21
00000000003ce818	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cceMonomerLibrary::FilterMonomers(cceMonomerANDQuery const&, bool) const`

- **符号原名**：`__ZNK17cceMonomerLibrary14FilterMonomersERK18cceMonomerANDQueryb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：154 行

```asm
00000000003ceb14	sub	sp, sp, #0x90
00000000003ceb18	stp	x26, x25, [sp, #0x40]
00000000003ceb1c	stp	x24, x23, [sp, #0x50]
00000000003ceb20	stp	x22, x21, [sp, #0x60]
00000000003ceb24	stp	x20, x19, [sp, #0x70]
00000000003ceb28	stp	x29, x30, [sp, #0x80]
00000000003ceb2c	add	x29, sp, #0x80
00000000003ceb30	mov	x20, x2
00000000003ceb34	mov	x21, x1
00000000003ceb38	mov	x19, x8
00000000003ceb3c	stp	xzr, xzr, [sp, #0x18]
00000000003ceb40	str	xzr, [sp, #0x28]
00000000003ceb44	ldp	x1, x2, [x0, #0x68]
00000000003ceb48	sub	x8, x2, x1
00000000003ceb4c	asr	x3, x8, #4
00000000003ceb50	add	x0, sp, #0x18
00000000003ceb54	bl	__ZNSt3__16vectorIN5boost10shared_ptrI18cceMonomerTemplateEENS_9allocatorIS4_EEE16__init_with_sizeB8ue170006IPS4_S9_EEvT_T0_m
00000000003ceb58	ldr	w8, [x21, #0x4]
00000000003ceb5c	cmp	w8, #0x1
00000000003ceb60	b.ne	0x3cec48
00000000003ceb64	stp	xzr, xzr, [sp]
00000000003ceb68	str	xzr, [sp, #0x10]
00000000003ceb6c	ldp	x1, x2, [sp, #0x18]
00000000003ceb70	sub	x8, x2, x1
00000000003ceb74	asr	x3, x8, #4
00000000003ceb78	mov	x0, sp
00000000003ceb7c	bl	__ZNSt3__16vectorIN5boost10shared_ptrI18cceMonomerTemplateEENS_9allocatorIS4_EEE16__init_with_sizeB8ue170006IPS4_S9_EEvT_T0_m
00000000003ceb80	ldp	x26, x24, [sp]
00000000003ceb84	cmp	x26, x24
00000000003ceb88	b.eq	0x3cec08
00000000003ceb8c	mov	x22, x24
00000000003ceb90	ldr	x0, [x26]
00000000003ceb94	bl	__ZNK18cceMonomerTemplate12IsDeprecatedEv
00000000003ceb98	tbnz	w0, #0x0, 0x3cebac
00000000003ceb9c	add	x26, x26, #0x10
00000000003ceba0	cmp	x26, x24
00000000003ceba4	b.ne	0x3ceb90
00000000003ceba8	b	0x3cec0c
00000000003cebac	cmp	x26, x24
00000000003cebb0	b.eq	0x3cec0c
00000000003cebb4	add	x25, x26, #0x10
00000000003cebb8	cmp	x25, x24
00000000003cebbc	b.eq	0x3cec08
00000000003cebc0	add	x8, sp, #0x30
00000000003cebc4	add	x23, x8, #0x8
00000000003cebc8	mov	x22, x26
00000000003cebcc	ldr	x0, [x25]
00000000003cebd0	bl	__ZNK18cceMonomerTemplate12IsDeprecatedEv
00000000003cebd4	tbnz	w0, #0x0, 0x3cebf8
00000000003cebd8	ldp	x8, x9, [x25]
00000000003cebdc	stp	xzr, xzr, [x25]
00000000003cebe0	ldp	x10, x11, [x22]
00000000003cebe4	str	x10, [sp, #0x30]
00000000003cebe8	stp	x8, x9, [x22], #0x10
00000000003cebec	str	x11, [sp, #0x38]
00000000003cebf0	mov	x0, x23
00000000003cebf4	bl	__ZN5boost6detail12shared_countD2Ev
00000000003cebf8	add	x25, x25, #0x10
00000000003cebfc	cmp	x25, x24
00000000003cec00	b.ne	0x3cebcc
00000000003cec04	b	0x3cec0c
00000000003cec08	mov	x22, x26
00000000003cec0c	ldr	x2, [sp, #0x8]
00000000003cec10	mov	x23, sp
00000000003cec14	mov	x0, sp
00000000003cec18	mov	x1, x22
00000000003cec1c	bl	__ZNSt3__16vectorIN5boost10shared_ptrI18cceMonomerTemplateEENS_9allocatorIS4_EEE5eraseENS_11__wrap_iterIPKS4_EESB_
00000000003cec20	add	x0, sp, #0x18
00000000003cec24	bl	__ZNSt3__16vectorIN5boost10shared_ptrI18cceMonomerTemplateEENS_9allocatorIS4_EEE13__vdeallocateEv
00000000003cec28	ldr	q0, [sp]
00000000003cec2c	stur	q0, [sp, #0x18]
00000000003cec30	ldr	x8, [sp, #0x10]
00000000003cec34	stp	x8, x23, [sp, #0x28]
00000000003cec38	stp	xzr, xzr, [sp]
00000000003cec3c	str	xzr, [sp, #0x10]
00000000003cec40	add	x0, sp, #0x30
00000000003cec44	bl	__ZNSt3__16vectorIN5boost10shared_ptrI18cceMonomerTemplateEENS_9allocatorIS4_EEE16__destroy_vectorclB8ue170006Ev
00000000003cec48	ldr	w8, [x21]
00000000003cec4c	cbnz	w8, 0x3cec88
00000000003cec50	mov	x22, sp
00000000003cec54	mov	x8, sp
00000000003cec58	add	x0, sp, #0x18
00000000003cec5c	bl	__ZN12_GLOBAL__N_132GetUniqueMonomersOfLatestVersionERKNSt3__16vectorIN5boost10shared_ptrI18cceMonomerTemplateEENS0_9allocatorIS5_EEEE
00000000003cec60	add	x0, sp, #0x18
00000000003cec64	bl	__ZNSt3__16vectorIN5boost10shared_ptrI18cceMonomerTemplateEENS_9allocatorIS4_EEE13__vdeallocateEv
00000000003cec68	ldr	q0, [sp]
00000000003cec6c	stur	q0, [sp, #0x18]
00000000003cec70	ldr	x8, [sp, #0x10]
00000000003cec74	stp	x8, x22, [sp, #0x28]
00000000003cec78	stp	xzr, xzr, [sp]
00000000003cec7c	str	xzr, [sp, #0x10]
00000000003cec80	add	x0, sp, #0x30
00000000003cec84	bl	__ZNSt3__16vectorIN5boost10shared_ptrI18cceMonomerTemplateEENS_9allocatorIS4_EEE16__destroy_vectorclB8ue170006Ev
00000000003cec88	stp	xzr, xzr, [x19]
00000000003cec8c	str	xzr, [x19, #0x10]
00000000003cec90	ldp	x22, x23, [sp, #0x18]
00000000003cec94	cmp	x22, x23
00000000003cec98	b.eq	0x3ced00
00000000003cec9c	mov	w24, #0x1
00000000003ceca0	ldr	x1, [x22]
00000000003ceca4	mov	x0, x21
00000000003ceca8	mov	x2, x20
00000000003cecac	bl	__ZNK18cceMonomerANDQuery5IsHitERK18cceMonomerTemplateb
00000000003cecb0	cbz	w0, 0x3cecf4
00000000003cecb4	ldp	x8, x9, [x19, #0x8]
00000000003cecb8	cmp	x8, x9
00000000003cecbc	b.eq	0x3cece8
00000000003cecc0	ldr	x9, [x22]
00000000003cecc4	str	x9, [x8]
00000000003cecc8	ldr	x9, [x22, #0x8]
00000000003ceccc	str	x9, [x8, #0x8]
00000000003cecd0	cbz	x9, 0x3cecdc
00000000003cecd4	add	x9, x9, #0x8
00000000003cecd8	ldadd	w24, w9, [x9]
00000000003cecdc	add	x8, x8, #0x10
00000000003cece0	str	x8, [x19, #0x8]
00000000003cece4	b	0x3cecf4
00000000003cece8	mov	x0, x19
00000000003cecec	mov	x1, x22
00000000003cecf0	bl	__ZNSt3__16vectorIN5boost10shared_ptrI18cceMonomerTemplateEENS_9allocatorIS4_EEE21__push_back_slow_pathIRKS4_EEvOT_
00000000003cecf4	add	x22, x22, #0x10
00000000003cecf8	cmp	x22, x23
00000000003cecfc	b.ne	0x3ceca0
00000000003ced00	add	x8, sp, #0x18
00000000003ced04	str	x8, [sp]
00000000003ced08	mov	x0, sp
00000000003ced0c	bl	__ZNSt3__16vectorIN5boost10shared_ptrI18cceMonomerTemplateEENS_9allocatorIS4_EEE16__destroy_vectorclB8ue170006Ev
00000000003ced10	ldp	x29, x30, [sp, #0x80]
00000000003ced14	ldp	x20, x19, [sp, #0x70]
00000000003ced18	ldp	x22, x21, [sp, #0x60]
00000000003ced1c	ldp	x24, x23, [sp, #0x50]
00000000003ced20	ldp	x26, x25, [sp, #0x40]
00000000003ced24	add	sp, sp, #0x90
00000000003ced28	ret
00000000003ced2c	b	0x3ced34
00000000003ced30	b	0x3ced40
00000000003ced34	mov	x20, x0
00000000003ced38	b	0x3ced64
00000000003ced3c	b	0x3ced40
00000000003ced40	mov	x20, x0
00000000003ced44	mov	x8, sp
00000000003ced48	str	x8, [sp, #0x30]
00000000003ced4c	add	x0, sp, #0x30
00000000003ced50	b	0x3ced60
00000000003ced54	mov	x20, x0
00000000003ced58	str	x19, [sp]
00000000003ced5c	mov	x0, sp
00000000003ced60	bl	__ZNSt3__16vectorIN5boost10shared_ptrI18cceMonomerTemplateEENS_9allocatorIS4_EEE16__destroy_vectorclB8ue170006Ev
00000000003ced64	add	x8, sp, #0x18
00000000003ced68	str	x8, [sp]
00000000003ced6c	mov	x0, sp
00000000003ced70	bl	__ZNSt3__16vectorIN5boost10shared_ptrI18cceMonomerTemplateEENS_9allocatorIS4_EEE16__destroy_vectorclB8ue170006Ev
00000000003ced74	mov	x0, x20
00000000003ced78	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cceMonomerLibrary::SaveToStream(std::__1::basic_ostream<char, std::__1::char_traits<char>>&, bool)`

- **符号原名**：`__ZN17cceMonomerLibrary12SaveToStreamERNSt3__113basic_ostreamIcNS0_11char_traitsIcEEEEb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：121 行

```asm
00000000003cd948	sub	sp, sp, #0x110
00000000003cd94c	stp	x26, x25, [sp, #0xc0]
00000000003cd950	stp	x24, x23, [sp, #0xd0]
00000000003cd954	stp	x22, x21, [sp, #0xe0]
00000000003cd958	stp	x20, x19, [sp, #0xf0]
00000000003cd95c	stp	x29, x30, [sp, #0x100]
00000000003cd960	add	x29, sp, #0x100
00000000003cd964	mov	x20, x2
00000000003cd968	mov	x21, x1
00000000003cd96c	mov	x19, x0
00000000003cd970	adrp	x8, 1495 ; 0x9a4000
00000000003cd974	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000003cd978	ldr	x8, [x8]
00000000003cd97c	stur	x8, [x29, #-0x48]
00000000003cd980	add	x0, sp, #0x50
00000000003cd984	mov	w1, #0x3
00000000003cd988	mov	x2, #0x0
00000000003cd98c	mov	w3, #0x400
00000000003cd990	mov	x4, #0x0
00000000003cd994	bl	__ZN9rapidjson15GenericDocumentINS_4UTF8IcEENS_19MemoryPoolAllocatorINS_12CrtAllocatorEEES4_EC2ENS_4TypeEPS5_mPS4_
00000000003cd998	stp	xzr, xzr, [sp, #0x58]
00000000003cd99c	str	xzr, [sp, #0x50]
00000000003cd9a0	mov	w8, #0x4
00000000003cd9a4	strh	w8, [sp, #0x66]
00000000003cd9a8	ldp	x24, x25, [x19, #0x68]
00000000003cd9ac	cmp	x24, x25
00000000003cd9b0	b.eq	0x3cd9f4
00000000003cd9b4	ldr	x23, [sp, #0x68]
00000000003cd9b8	mov	x8, sp
00000000003cd9bc	add	x22, x8, #0x8
00000000003cd9c0	ldr	x0, [x24]
00000000003cd9c4	mov	x8, sp
00000000003cd9c8	mov	x1, x23
00000000003cd9cc	bl	__ZNK18cceMonomerTemplate26SerializeToRapidJsonObjectERN9rapidjson19MemoryPoolAllocatorINS0_12CrtAllocatorEEE
00000000003cd9d0	ldr	x1, [sp]
00000000003cd9d4	add	x0, sp, #0x50
00000000003cd9d8	mov	x2, x23
00000000003cd9dc	bl	__ZN9rapidjson12GenericValueINS_4UTF8IcEENS_19MemoryPoolAllocatorINS_12CrtAllocatorEEEE8PushBackERS6_RS5_
00000000003cd9e0	mov	x0, x22
00000000003cd9e4	bl	__ZN5boost6detail12shared_countD2Ev
00000000003cd9e8	add	x24, x24, #0x10
00000000003cd9ec	cmp	x24, x25
00000000003cd9f0	b.ne	0x3cd9c0
00000000003cd9f4	str	x21, [sp, #0x48]
00000000003cd9f8	add	x8, sp, #0x48
00000000003cd9fc	cbz	w20, 0x3cda4c
00000000003cda00	str	x8, [sp]
00000000003cda04	mov	x8, sp
00000000003cda08	add	x20, x8, #0x8
00000000003cda0c	movi.2d	v0, #0000000000000000
00000000003cda10	stur	q0, [sp, #0x8]
00000000003cda14	stur	q0, [sp, #0x18]
00000000003cda18	mov	w8, #0x200
00000000003cda1c	stp	xzr, x8, [sp, #0x28]
00000000003cda20	mov	w8, #0x144
00000000003cda24	str	w8, [sp, #0x38]
00000000003cda28	mov	w8, #0x2000
00000000003cda2c	strh	w8, [sp, #0x3c]
00000000003cda30	adrp	x8, 1422 ; 0x95b000
00000000003cda34	ldr	d0, [x8, #0xc08]
00000000003cda38	str	d0, [sp, #0x40]
00000000003cda3c	add	x0, sp, #0x50
00000000003cda40	mov	x1, sp
00000000003cda44	bl	__ZNK9rapidjson12GenericValueINS_4UTF8IcEENS_19MemoryPoolAllocatorINS_12CrtAllocatorEEEE6AcceptINS_12PrettyWriterINS_19BasicOStreamWrapperINSt3__113basic_ostreamIcNSA_11char_traitsIcEEEEEES2_S2_S4_Lj0EEEEEbRT_
00000000003cda48	b	0x3cda84
00000000003cda4c	str	x8, [sp]
00000000003cda50	mov	x8, sp
00000000003cda54	movi.2d	v0, #0000000000000000
00000000003cda58	stur	q0, [sp, #0x8]
00000000003cda5c	add	x20, x8, #0x8
00000000003cda60	stur	q0, [sp, #0x18]
00000000003cda64	mov	w8, #0x200
00000000003cda68	stp	xzr, x8, [sp, #0x28]
00000000003cda6c	mov	w8, #0x144
00000000003cda70	str	w8, [sp, #0x38]
00000000003cda74	strb	wzr, [sp, #0x3c]
00000000003cda78	add	x0, sp, #0x50
00000000003cda7c	mov	x1, sp
00000000003cda80	bl	__ZNK9rapidjson12GenericValueINS_4UTF8IcEENS_19MemoryPoolAllocatorINS_12CrtAllocatorEEEE6AcceptINS_6WriterINS_19BasicOStreamWrapperINSt3__113basic_ostreamIcNSA_11char_traitsIcEEEEEES2_S2_S4_Lj0EEEEEbRT_
00000000003cda84	ldr	x0, [sp, #0x18]
00000000003cda88	bl	0x889574 ; symbol stub for: _free
00000000003cda8c	ldr	x0, [sp, #0x10]
00000000003cda90	cbz	x0, 0x3cda98
00000000003cda94	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003cda98	mov	w8, #0x2
00000000003cda9c	str	x8, [x19, #0x88]
00000000003cdaa0	add	x0, sp, #0x50
00000000003cdaa4	bl	__ZN9rapidjson15GenericDocumentINS_4UTF8IcEENS_19MemoryPoolAllocatorINS_12CrtAllocatorEEES4_ED2Ev
00000000003cdaa8	ldur	x8, [x29, #-0x48]
00000000003cdaac	adrp	x9, 1495 ; 0x9a4000
00000000003cdab0	ldr	x9, [x9, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000003cdab4	ldr	x9, [x9]
00000000003cdab8	cmp	x9, x8
00000000003cdabc	b.ne	0x3cdadc
00000000003cdac0	ldp	x29, x30, [sp, #0x100]
00000000003cdac4	ldp	x20, x19, [sp, #0xf0]
00000000003cdac8	ldp	x22, x21, [sp, #0xe0]
00000000003cdacc	ldp	x24, x23, [sp, #0xd0]
00000000003cdad0	ldp	x26, x25, [sp, #0xc0]
00000000003cdad4	add	sp, sp, #0x110
00000000003cdad8	ret
00000000003cdadc	bl	0x8893a0 ; symbol stub for: ___stack_chk_fail
00000000003cdae0	mov	x19, x0
00000000003cdae4	mov	x0, x20
00000000003cdae8	bl	__ZN9rapidjson8internal5StackINS_12CrtAllocatorEE7DestroyEv
00000000003cdaec	b	0x3cdb1c
00000000003cdaf0	bl	___clang_call_terminate
00000000003cdaf4	mov	x19, x0
00000000003cdaf8	mov	x0, x20
00000000003cdafc	bl	__ZN9rapidjson8internal5StackINS_12CrtAllocatorEE7DestroyEv
00000000003cdb00	b	0x3cdb1c
00000000003cdb04	bl	___clang_call_terminate
00000000003cdb08	mov	x19, x0
00000000003cdb0c	mov	x0, x22
00000000003cdb10	bl	__ZN5boost6detail12shared_countD2Ev
00000000003cdb14	b	0x3cdb1c
00000000003cdb18	mov	x19, x0
00000000003cdb1c	add	x0, sp, #0x50
00000000003cdb20	bl	__ZN9rapidjson15GenericDocumentINS_4UTF8IcEENS_19MemoryPoolAllocatorINS_12CrtAllocatorEEES4_ED2Ev
00000000003cdb24	mov	x0, x19
00000000003cdb28	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cceMonomerLibrary::ContainsMonomer(cceMonomerTemplate const&) const`

- **符号原名**：`__ZNK17cceMonomerLibrary15ContainsMonomerERK18cceMonomerTemplate`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：119 行

```asm
00000000003cee84	sub	sp, sp, #0xd0
00000000003cee88	stp	x22, x21, [sp, #0xa0]
00000000003cee8c	stp	x20, x19, [sp, #0xb0]
00000000003cee90	stp	x29, x30, [sp, #0xc0]
00000000003cee94	add	x29, sp, #0xc0
00000000003cee98	mov	x19, x1
00000000003cee9c	mov	x20, x0
00000000003ceea0	adrp	x8, 1494 ; 0x9a4000
00000000003ceea4	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000003ceea8	ldr	x8, [x8]
00000000003ceeac	stur	x8, [x29, #-0x28]
00000000003ceeb0	add	x8, sp, #0x20
00000000003ceeb4	mov	x0, x1
00000000003ceeb8	bl	__ZNK18cceMonomerTemplate19GetUniqueIdentifierEv
00000000003ceebc	add	x1, x20, #0x68
00000000003ceec0	add	x0, sp, #0x20
00000000003ceec4	mov	w2, #0x1
00000000003ceec8	bl	__ZN12_GLOBAL__N_132GetMonomerIteratorFromCollectionERK20cceMonomerIdentifierRKNSt3__16vectorIN5boost10shared_ptrI18cceMonomerTemplateEENS3_9allocatorIS8_EEEEN17cceMonomerLibrary15DeprecationModeE
00000000003ceecc	mov	x21, x0
00000000003ceed0	ldrsb	w8, [sp, #0x77]
00000000003ceed4	tbz	w8, #0x1f, 0x3ceee0
00000000003ceed8	ldr	x0, [sp, #0x60]
00000000003ceedc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003ceee0	ldrsb	w8, [sp, #0x4f]
00000000003ceee4	tbz	w8, #0x1f, 0x3ceef0
00000000003ceee8	ldr	x0, [sp, #0x38]
00000000003ceeec	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003ceef0	ldrsb	w8, [sp, #0x37]
00000000003ceef4	tbz	w8, #0x1f, 0x3cef00
00000000003ceef8	ldr	x0, [sp, #0x20]
00000000003ceefc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003cef00	ldr	x8, [x20, #0x70]
00000000003cef04	cmp	x8, x21
00000000003cef08	b.eq	0x3cefd0
00000000003cef0c	sub	x8, x29, #0x40
00000000003cef10	add	x20, x8, #0x8
00000000003cef14	ldp	x22, x8, [x21]
00000000003cef18	stp	x22, x8, [x29, #-0x40]
00000000003cef1c	cbz	x8, 0x3cef2c
00000000003cef20	add	x8, x8, #0x8
00000000003cef24	mov	w9, #0x1
00000000003cef28	ldadd	w9, w8, [x8]
00000000003cef2c	stp	xzr, xzr, [sp, #0x8]
00000000003cef30	add	x8, sp, #0x8
00000000003cef34	stp	xzr, x8, [sp, #0x18]
00000000003cef38	strb	wzr, [sp, #0x28]
00000000003cef3c	mov	w0, #0x10
00000000003cef40	bl	0x889298 ; symbol stub for: __Znwm
00000000003cef44	stp	x0, x0, [sp, #0x8]
00000000003cef48	add	x8, x0, #0x10
00000000003cef4c	str	x8, [sp, #0x18]
00000000003cef50	ldur	x9, [x29, #-0x38]
00000000003cef54	stp	x22, x9, [x0]
00000000003cef58	cbz	x9, 0x3cef68
00000000003cef5c	add	x9, x9, #0x8
00000000003cef60	mov	w10, #0x1
00000000003cef64	ldadd	w10, w9, [x9]
00000000003cef68	str	x8, [sp, #0x10]
00000000003cef6c	mov	x0, x20
00000000003cef70	bl	__ZN5boost6detail12shared_countD2Ev
00000000003cef74	add	x0, sp, #0x20
00000000003cef78	add	x1, sp, #0x8
00000000003cef7c	bl	__ZN33cceMonomerTemplateDuplicateFinderC1ERKNSt3__16vectorIN5boost10shared_ptrI18cceMonomerTemplateEENS0_9allocatorIS5_EEEE
00000000003cef80	sub	x21, x29, #0x40
00000000003cef84	add	x20, sp, #0x20
00000000003cef88	sub	x8, x29, #0x40
00000000003cef8c	add	x0, sp, #0x20
00000000003cef90	mov	x1, x19
00000000003cef94	bl	__ZN33cceMonomerTemplateDuplicateFinder13GetDuplicatesERK18cceMonomerTemplate
00000000003cef98	ldp	x9, x8, [x29, #-0x40]
00000000003cef9c	cmp	x8, x9
00000000003cefa0	cset	w19, ne
00000000003cefa4	stur	x21, [x29, #-0x48]
00000000003cefa8	sub	x0, x29, #0x48
00000000003cefac	bl	__ZNSt3__16vectorIN5boost10shared_ptrI18cceMonomerTemplateEENS_9allocatorIS4_EEE16__destroy_vectorclB8ue170006Ev
00000000003cefb0	stur	x20, [x29, #-0x40]
00000000003cefb4	sub	x0, x29, #0x40
00000000003cefb8	bl	__ZNSt3__16vectorIN5boost10shared_ptrI18cceMonomerTemplateEENS_9allocatorIS4_EEE16__destroy_vectorclB8ue170006Ev
00000000003cefbc	add	x8, sp, #0x8
00000000003cefc0	str	x8, [sp, #0x20]
00000000003cefc4	add	x0, sp, #0x20
00000000003cefc8	bl	__ZNSt3__16vectorIN5boost10shared_ptrI18cceMonomerTemplateEENS_9allocatorIS4_EEE16__destroy_vectorclB8ue170006Ev
00000000003cefcc	b	0x3cefd4
00000000003cefd0	mov	w19, #0x0
00000000003cefd4	ldur	x8, [x29, #-0x28]
00000000003cefd8	adrp	x9, 1494 ; 0x9a4000
00000000003cefdc	ldr	x9, [x9, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000003cefe0	ldr	x9, [x9]
00000000003cefe4	cmp	x9, x8
00000000003cefe8	b.ne	0x3cf004
00000000003cefec	mov	x0, x19
00000000003ceff0	ldp	x29, x30, [sp, #0xc0]
00000000003ceff4	ldp	x20, x19, [sp, #0xb0]
00000000003ceff8	ldp	x22, x21, [sp, #0xa0]
00000000003ceffc	add	sp, sp, #0xd0
00000000003cf000	ret
00000000003cf004	bl	0x8893a0 ; symbol stub for: ___stack_chk_fail
00000000003cf008	mov	x19, x0
00000000003cf00c	stur	x20, [x29, #-0x40]
00000000003cf010	sub	x0, x29, #0x40
00000000003cf014	bl	__ZNSt3__16vectorIN5boost10shared_ptrI18cceMonomerTemplateEENS_9allocatorIS4_EEE16__destroy_vectorclB8ue170006Ev
00000000003cf018	b	0x3cf020
00000000003cf01c	mov	x19, x0
00000000003cf020	add	x8, sp, #0x8
00000000003cf024	str	x8, [sp, #0x20]
00000000003cf028	add	x0, sp, #0x20
00000000003cf02c	bl	__ZNSt3__16vectorIN5boost10shared_ptrI18cceMonomerTemplateEENS_9allocatorIS4_EEE16__destroy_vectorclB8ue170006Ev
00000000003cf030	b	0x3cf058
00000000003cf034	mov	x19, x0
00000000003cf038	add	x0, sp, #0x20
00000000003cf03c	bl	__ZNSt3__16vectorIN5boost10shared_ptrI18cceMonomerTemplateEENS_9allocatorIS4_EEE16__destroy_vectorclB8ue170006Ev
00000000003cf040	mov	x0, x20
00000000003cf044	bl	__ZN5boost6detail12shared_countD2Ev
00000000003cf048	b	0x3cf058
00000000003cf04c	mov	x19, x0
00000000003cf050	add	x0, sp, #0x20
00000000003cf054	bl	__ZN20cceMonomerIdentifierD1Ev
00000000003cf058	mov	x0, x19
00000000003cf05c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cceMonomerLibrary::LoadMonomer(boost::shared_ptr<cceMonomerTemplate>)`

- **符号原名**：`__ZN17cceMonomerLibrary11LoadMonomerEN5boost10shared_ptrI18cceMonomerTemplateEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：75 行

```asm
00000000003cd6dc	stp	x20, x19, [sp, #-0x20]!
00000000003cd6e0	stp	x29, x30, [sp, #0x10]
00000000003cd6e4	add	x29, sp, #0x10
00000000003cd6e8	mov	x20, x1
00000000003cd6ec	mov	x19, x0
00000000003cd6f0	ldr	x0, [x1]
00000000003cd6f4	bl	__ZNK18cceMonomerTemplate7IsValidEv
00000000003cd6f8	tbz	w0, #0x0, 0x3cd7a4
00000000003cd6fc	ldr	x0, [x20]
00000000003cd700	bl	__ZNK18cceMonomerTemplate15GetStreamFormatEv
00000000003cd704	cbz	w0, 0x3cd7c0
00000000003cd708	ldr	x0, [x20]
00000000003cd70c	add	x1, x19, #0x18
00000000003cd710	bl	__ZN18cceMonomerTemplate12SetNamespaceERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000003cd714	ldr	x0, [x20]
00000000003cd718	ldrsb	w8, [x19, #0x47]
00000000003cd71c	tbnz	w8, #0x1f, 0x3cd728
00000000003cd720	and	x8, x8, #0xff
00000000003cd724	b	0x3cd72c
00000000003cd728	ldr	x8, [x19, #0x38]
00000000003cd72c	cmp	x8, #0x0
00000000003cd730	cset	w1, ne
00000000003cd734	bl	__ZN18cceMonomerTemplate26SetResolvedToSharedLibraryEb
00000000003cd738	ldr	x0, [x20]
00000000003cd73c	bl	__ZNK18cceMonomerTemplate5GetIdEv
00000000003cd740	ldr	w8, [x19, #0x80]
00000000003cd744	cmp	w0, w8
00000000003cd748	b.ls	0x3cd758
00000000003cd74c	ldr	x0, [x20]
00000000003cd750	bl	__ZNK18cceMonomerTemplate5GetIdEv
00000000003cd754	str	w0, [x19, #0x80]
00000000003cd758	ldp	x8, x9, [x19, #0x70]
00000000003cd75c	cmp	x8, x9
00000000003cd760	b.eq	0x3cd790
00000000003cd764	ldp	x10, x9, [x20]
00000000003cd768	stp	x10, x9, [x8]
00000000003cd76c	cbz	x9, 0x3cd77c
00000000003cd770	add	x9, x9, #0x8
00000000003cd774	mov	w10, #0x1
00000000003cd778	ldadd	w10, w9, [x9]
00000000003cd77c	add	x8, x8, #0x10
00000000003cd780	str	x8, [x19, #0x70]
00000000003cd784	ldp	x29, x30, [sp, #0x10]
00000000003cd788	ldp	x20, x19, [sp], #0x20
00000000003cd78c	ret
00000000003cd790	add	x0, x19, #0x68
00000000003cd794	mov	x1, x20
00000000003cd798	ldp	x29, x30, [sp, #0x10]
00000000003cd79c	ldp	x20, x19, [sp], #0x20
00000000003cd7a0	b	__ZNSt3__16vectorIN5boost10shared_ptrI18cceMonomerTemplateEENS_9allocatorIS4_EEE21__push_back_slow_pathIRKS4_EEvOT_
00000000003cd7a4	mov	w0, #0x10
00000000003cd7a8	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
00000000003cd7ac	mov	x19, x0
00000000003cd7b0	adrp	x1, 1371 ; 0x928000
00000000003cd7b4	add	x1, x1, #0x485 ; literal pool for: "Incomplete monomer templates cannot be added to a monomer library"
00000000003cd7b8	bl	0x888c2c ; symbol stub for: __ZNSt13runtime_errorC1EPKc
00000000003cd7bc	b	0x3cd7d8
00000000003cd7c0	mov	w0, #0x10
00000000003cd7c4	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
00000000003cd7c8	mov	x19, x0
00000000003cd7cc	adrp	x1, 1371 ; 0x928000
00000000003cd7d0	add	x1, x1, #0x4c7 ; literal pool for: "Version 1 monomer librarys are not supported"
00000000003cd7d4	bl	0x888c2c ; symbol stub for: __ZNSt13runtime_errorC1EPKc
00000000003cd7d8	adrp	x1, 1495 ; 0x9a4000
00000000003cd7dc	ldr	x1, [x1, #0x9c8] ; literal pool symbol address: __ZTISt13runtime_error
00000000003cd7e0	adrp	x2, 1495 ; 0x9a4000
00000000003cd7e4	ldr	x2, [x2, #0x460] ; literal pool symbol address: __ZNSt13runtime_errorD1Ev
00000000003cd7e8	mov	x0, x19
00000000003cd7ec	bl	0x889334 ; symbol stub for: ___cxa_throw
00000000003cd7f0	b	0x3cd7f4
00000000003cd7f4	mov	x20, x0
00000000003cd7f8	mov	x0, x19
00000000003cd7fc	bl	0x8892ec ; symbol stub for: ___cxa_free_exception
00000000003cd800	mov	x0, x20
00000000003cd804	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cceMonomerLibrary::cceMonomerLibrary(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN17cceMonomerLibraryC2ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：67 行

```asm
00000000003ccd68	sub	sp, sp, #0x40
00000000003ccd6c	stp	x22, x21, [sp, #0x10]
00000000003ccd70	stp	x20, x19, [sp, #0x20]
00000000003ccd74	stp	x29, x30, [sp, #0x30]
00000000003ccd78	add	x29, sp, #0x30
00000000003ccd7c	mov	x21, x2
00000000003ccd80	mov	x19, x0
00000000003ccd84	stp	xzr, xzr, [x0, #0x8]
00000000003ccd88	adrp	x8, 1531 ; 0x9c7000
00000000003ccd8c	add	x8, x8, #0xed8
00000000003ccd90	str	x8, [x0]
00000000003ccd94	add	x20, x0, #0x18
00000000003ccd98	ldrsb	w8, [x1, #0x17]
00000000003ccd9c	tbnz	w8, #0x1f, 0x3ccdb4
00000000003ccda0	ldr	q0, [x1]
00000000003ccda4	ldr	x8, [x1, #0x10]
00000000003ccda8	str	x8, [x20, #0x10]
00000000003ccdac	str	q0, [x20]
00000000003ccdb0	b	0x3ccdc4
00000000003ccdb4	ldp	x8, x2, [x1]
00000000003ccdb8	mov	x0, x20
00000000003ccdbc	mov	x1, x8
00000000003ccdc0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000003ccdc4	add	x22, x19, #0x30
00000000003ccdc8	ldrsb	w8, [x21, #0x17]
00000000003ccdcc	tbnz	w8, #0x1f, 0x3ccde4
00000000003ccdd0	ldr	q0, [x21]
00000000003ccdd4	ldr	x8, [x21, #0x10]
00000000003ccdd8	str	x8, [x22, #0x10]
00000000003ccddc	str	q0, [x22]
00000000003ccde0	b	0x3ccdf0
00000000003ccde4	ldp	x1, x2, [x21]
00000000003ccde8	mov	x0, x22
00000000003ccdec	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000003ccdf0	add	x0, x19, #0x48
00000000003ccdf4	add	x1, sp, #0x8
00000000003ccdf8	mov	x2, sp
00000000003ccdfc	bl	__ZN5boost8signals26signalIFvN17cceMonomerLibrary10ChangeTypeENS_10shared_ptrIS2_EEENS0_19optional_last_valueIvEEiNSt3__14lessIiEENS_8functionIS6_EENSC_IFvRKNS0_10connectionES3_S5_EEENS0_5mutexEEC2ERKS8_RKSB_
00000000003cce00	strb	wzr, [x19, #0x60]
00000000003cce04	stp	xzr, xzr, [x19, #0x70]
00000000003cce08	str	xzr, [x19, #0x68]
00000000003cce0c	str	wzr, [x19, #0x80]
00000000003cce10	mov	w8, #0x2
00000000003cce14	str	x8, [x19, #0x88]
00000000003cce18	mov	x0, x19
00000000003cce1c	ldp	x29, x30, [sp, #0x30]
00000000003cce20	ldp	x20, x19, [sp, #0x20]
00000000003cce24	ldp	x22, x21, [sp, #0x10]
00000000003cce28	add	sp, sp, #0x40
00000000003cce2c	ret
00000000003cce30	mov	x21, x0
00000000003cce34	b	0x3cce54
00000000003cce38	mov	x21, x0
00000000003cce3c	b	0x3cce64
00000000003cce40	mov	x21, x0
00000000003cce44	ldrsb	w8, [x19, #0x47]
00000000003cce48	tbz	w8, #0x1f, 0x3cce54
00000000003cce4c	ldr	x0, [x22]
00000000003cce50	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003cce54	ldrsb	w8, [x19, #0x2f]
00000000003cce58	tbz	w8, #0x1f, 0x3cce64
00000000003cce5c	ldr	x0, [x20]
00000000003cce60	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003cce64	add	x0, x19, #0x10
00000000003cce68	bl	__ZN5boost6detail10weak_countD2Ev
00000000003cce6c	mov	x0, x21
00000000003cce70	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cceMonomerLibrary::GetMonomerTemplates(ccePolymerType, cceMonomerType, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN17cceMonomerLibrary19GetMonomerTemplatesE14ccePolymerType14cceMonomerTypeRKNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：63 行

```asm
00000000003ced7c	sub	sp, sp, #0xa0
00000000003ced80	stp	x24, x23, [sp, #0x60]
00000000003ced84	stp	x22, x21, [sp, #0x70]
00000000003ced88	stp	x20, x19, [sp, #0x80]
00000000003ced8c	stp	x29, x30, [sp, #0x90]
00000000003ced90	add	x29, sp, #0x90
00000000003ced94	mov	x23, x3
00000000003ced98	mov	x21, x2
00000000003ced9c	mov	x22, x1
00000000003ceda0	mov	x20, x0
00000000003ceda4	mov	x19, x8
00000000003ceda8	stp	xzr, xzr, [x8]
00000000003cedac	str	xzr, [x8, #0x10]
00000000003cedb0	add	x0, sp, #0x8
00000000003cedb4	bl	__ZN20cceMonomerIdentifierC1Ev
00000000003cedb8	add	x0, sp, #0x8
00000000003cedbc	mov	x1, x23
00000000003cedc0	bl	__ZN20cceMonomerIdentifier9SetSymbolERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000003cedc4	add	x0, sp, #0x8
00000000003cedc8	mov	x1, x22
00000000003cedcc	bl	__ZN20cceMonomerIdentifier14SetPolymerTypeE14ccePolymerType
00000000003cedd0	add	x0, sp, #0x8
00000000003cedd4	mov	x1, x21
00000000003cedd8	bl	__ZN20cceMonomerIdentifier14SetMonomerTypeE14cceMonomerType
00000000003ceddc	add	x1, x20, #0x68
00000000003cede0	add	x0, sp, #0x8
00000000003cede4	mov	w2, #0x1
00000000003cede8	bl	__ZN12_GLOBAL__N_132GetMonomerIteratorFromCollectionERK20cceMonomerIdentifierRKNSt3__16vectorIN5boost10shared_ptrI18cceMonomerTemplateEENS3_9allocatorIS8_EEEEN17cceMonomerLibrary15DeprecationModeE
00000000003cedec	mov	x1, x0
00000000003cedf0	ldr	x8, [x20, #0x70]
00000000003cedf4	cmp	x8, x1
00000000003cedf8	b.eq	0x3cee04
00000000003cedfc	mov	x0, x19
00000000003cee00	bl	__ZNSt3__16vectorIN5boost10shared_ptrI18cceMonomerTemplateEENS_9allocatorIS4_EEE21__push_back_slow_pathIRKS4_EEvOT_
00000000003cee04	ldrsb	w8, [sp, #0x5f]
00000000003cee08	tbz	w8, #0x1f, 0x3cee14
00000000003cee0c	ldr	x0, [sp, #0x48]
00000000003cee10	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003cee14	ldrsb	w8, [sp, #0x37]
00000000003cee18	tbz	w8, #0x1f, 0x3cee24
00000000003cee1c	ldr	x0, [sp, #0x20]
00000000003cee20	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003cee24	ldrsb	w8, [sp, #0x1f]
00000000003cee28	tbz	w8, #0x1f, 0x3cee34
00000000003cee2c	ldr	x0, [sp, #0x8]
00000000003cee30	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003cee34	ldp	x29, x30, [sp, #0x90]
00000000003cee38	ldp	x20, x19, [sp, #0x80]
00000000003cee3c	ldp	x22, x21, [sp, #0x70]
00000000003cee40	ldp	x24, x23, [sp, #0x60]
00000000003cee44	add	sp, sp, #0xa0
00000000003cee48	ret
00000000003cee4c	mov	x20, x0
00000000003cee50	b	0x3cee64
00000000003cee54	b	0x3cee58
00000000003cee58	mov	x20, x0
00000000003cee5c	add	x0, sp, #0x8
00000000003cee60	bl	__ZN20cceMonomerIdentifierD1Ev
00000000003cee64	str	x19, [sp, #0x8]
00000000003cee68	add	x0, sp, #0x8
00000000003cee6c	bl	__ZNSt3__16vectorIN5boost10shared_ptrI18cceMonomerTemplateEENS_9allocatorIS4_EEE16__destroy_vectorclB8ue170006Ev
00000000003cee70	mov	x0, x20
00000000003cee74	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cceMonomerLibrary::RemoveMonomer(cceMonomerIdentifier const&)`

- **符号原名**：`__ZN17cceMonomerLibrary13RemoveMonomerERK20cceMonomerIdentifier`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：62 行

```asm
00000000003ce974	sub	sp, sp, #0x60
00000000003ce978	stp	x24, x23, [sp, #0x20]
00000000003ce97c	stp	x22, x21, [sp, #0x30]
00000000003ce980	stp	x20, x19, [sp, #0x40]
00000000003ce984	stp	x29, x30, [sp, #0x50]
00000000003ce988	add	x29, sp, #0x50
00000000003ce98c	mov	x20, x1
00000000003ce990	mov	x19, x0
00000000003ce994	bl	__ZN17cceMonomerLibrary15ThrowIfReadOnlyEv
00000000003ce998	add	x1, x19, #0x68
00000000003ce99c	mov	x0, x20
00000000003ce9a0	mov	w2, #0x1
00000000003ce9a4	bl	__ZN12_GLOBAL__N_132GetMonomerIteratorFromCollectionERK20cceMonomerIdentifierRKNSt3__16vectorIN5boost10shared_ptrI18cceMonomerTemplateEENS3_9allocatorIS8_EEEEN17cceMonomerLibrary15DeprecationModeE
00000000003ce9a8	ldr	x2, [x19, #0x70]
00000000003ce9ac	cmp	x2, x0
00000000003ce9b0	b.eq	0x3cea40
00000000003ce9b4	mov	x3, x0
00000000003ce9b8	add	x8, sp, #0x8
00000000003ce9bc	add	x20, x8, #0x8
00000000003ce9c0	ldp	x21, x8, [x0]
00000000003ce9c4	stp	x21, x8, [sp, #0x8]
00000000003ce9c8	cbz	x8, 0x3ce9dc
00000000003ce9cc	add	x8, x8, #0x8
00000000003ce9d0	mov	w9, #0x1
00000000003ce9d4	ldadd	w9, w8, [x8]
00000000003ce9d8	ldr	x2, [x19, #0x70]
00000000003ce9dc	add	x1, x3, #0x10
00000000003ce9e0	add	x0, sp, #0x18
00000000003ce9e4	bl	__ZNKSt3__111__move_loopINS_17_ClassicAlgPolicyEEclB8ue170006IPN5boost10shared_ptrI18cceMonomerTemplateEES8_S8_EENS_4pairIT_T1_EESA_T0_SB_
00000000003ce9e8	mov	x22, x1
00000000003ce9ec	ldr	x8, [x19, #0x70]
00000000003ce9f0	cmp	x8, x1
00000000003ce9f4	b.eq	0x3cea10
00000000003ce9f8	sub	x23, x8, #0x10
00000000003ce9fc	sub	x0, x8, #0x8
00000000003cea00	bl	__ZN5boost6detail12shared_countD2Ev
00000000003cea04	mov	x8, x23
00000000003cea08	cmp	x23, x22
00000000003cea0c	b.ne	0x3ce9f8
00000000003cea10	str	x22, [x19, #0x70]
00000000003cea14	ldr	x8, [x19]
00000000003cea18	ldr	x8, [x8, #0x48]
00000000003cea1c	mov	x0, x19
00000000003cea20	blr	x8
00000000003cea24	mov	x0, x21
00000000003cea28	bl	__ZNK18cceMonomerTemplate32NotifyTemplateRemovedFromLibraryEv
00000000003cea2c	mov	x0, x19
00000000003cea30	mov	w1, #0x4
00000000003cea34	bl	__ZN17cceMonomerLibrary12NotifyChangeENS_10ChangeTypeE
00000000003cea38	mov	x0, x20
00000000003cea3c	bl	__ZN5boost6detail12shared_countD2Ev
00000000003cea40	ldp	x29, x30, [sp, #0x50]
00000000003cea44	ldp	x20, x19, [sp, #0x40]
00000000003cea48	ldp	x22, x21, [sp, #0x30]
00000000003cea4c	ldp	x24, x23, [sp, #0x20]
00000000003cea50	add	sp, sp, #0x60
00000000003cea54	ret
00000000003cea58	mov	x19, x0
00000000003cea5c	mov	x0, x20
00000000003cea60	bl	__ZN5boost6detail12shared_countD2Ev
00000000003cea64	mov	x0, x19
00000000003cea68	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cceMonomerLibrary::SetMonomerDeprecated(cceMonomerIdentifier const&, bool)`

- **符号原名**：`__ZN17cceMonomerLibrary20SetMonomerDeprecatedERK20cceMonomerIdentifierb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：56 行

```asm
00000000003ce3e0	sub	sp, sp, #0x40
00000000003ce3e4	stp	x22, x21, [sp, #0x10]
00000000003ce3e8	stp	x20, x19, [sp, #0x20]
00000000003ce3ec	stp	x29, x30, [sp, #0x30]
00000000003ce3f0	add	x29, sp, #0x30
00000000003ce3f4	mov	x20, x2
00000000003ce3f8	mov	x21, x1
00000000003ce3fc	mov	x19, x0
00000000003ce400	bl	__ZN17cceMonomerLibrary15ThrowIfReadOnlyEv
00000000003ce404	mov	x8, sp
00000000003ce408	mov	x0, x19
00000000003ce40c	mov	x1, x21
00000000003ce410	mov	w2, #0x1
00000000003ce414	bl	__ZNK17cceMonomerLibrary10GetMonomerERK20cceMonomerIdentifierNS_15DeprecationModeE
00000000003ce418	ldr	x0, [sp]
00000000003ce41c	cbz	x0, 0x3ce464
00000000003ce420	mov	x1, x20
00000000003ce424	bl	__ZN18cceMonomerTemplate13SetDeprecatedEb
00000000003ce428	ldr	x8, [x19]
00000000003ce42c	ldr	x8, [x8, #0x48]
00000000003ce430	mov	x0, x19
00000000003ce434	blr	x8
00000000003ce438	mov	x0, x19
00000000003ce43c	mov	w1, #0x4
00000000003ce440	bl	__ZN17cceMonomerLibrary12NotifyChangeENS_10ChangeTypeE
00000000003ce444	mov	x8, sp
00000000003ce448	add	x0, x8, #0x8
00000000003ce44c	bl	__ZN5boost6detail12shared_countD2Ev
00000000003ce450	ldp	x29, x30, [sp, #0x30]
00000000003ce454	ldp	x20, x19, [sp, #0x20]
00000000003ce458	ldp	x22, x21, [sp, #0x10]
00000000003ce45c	add	sp, sp, #0x40
00000000003ce460	ret
00000000003ce464	mov	w0, #0x10
00000000003ce468	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
00000000003ce46c	mov	x19, x0
00000000003ce470	adrp	x1, 1370 ; 0x928000
00000000003ce474	add	x1, x1, #0x4f4 ; literal pool for: "The monomer cannot be deprecated because it doesn't exist in this library"
00000000003ce478	bl	0x888c2c ; symbol stub for: __ZNSt13runtime_errorC1EPKc
00000000003ce47c	adrp	x1, 1494 ; 0x9a4000
00000000003ce480	ldr	x1, [x1, #0x9c8] ; literal pool symbol address: __ZTISt13runtime_error
00000000003ce484	adrp	x2, 1494 ; 0x9a4000
00000000003ce488	ldr	x2, [x2, #0x460] ; literal pool symbol address: __ZNSt13runtime_errorD1Ev
00000000003ce48c	mov	x0, x19
00000000003ce490	bl	0x889334 ; symbol stub for: ___cxa_throw
00000000003ce494	brk	#0x1
00000000003ce498	mov	x20, x0
00000000003ce49c	mov	x0, x19
00000000003ce4a0	bl	0x8892ec ; symbol stub for: ___cxa_free_exception
00000000003ce4a4	b	0x3ce4ac
00000000003ce4a8	mov	x20, x0
00000000003ce4ac	mov	x8, sp
00000000003ce4b0	add	x0, x8, #0x8
00000000003ce4b4	bl	__ZN5boost6detail12shared_countD2Ev
00000000003ce4b8	mov	x0, x20
00000000003ce4bc	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cceMonomerLibrary::Load()`

- **符号原名**：`__ZN17cceMonomerLibrary4LoadEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：52 行

```asm
00000000003cd178	stp	x28, x27, [sp, #-0x30]!
00000000003cd17c	stp	x20, x19, [sp, #0x10]
00000000003cd180	stp	x29, x30, [sp, #0x20]
00000000003cd184	add	x29, sp, #0x20
00000000003cd188	sub	sp, sp, #0x250
00000000003cd18c	mov	x19, x0
00000000003cd190	adrp	x8, 1495 ; 0x9a4000
00000000003cd194	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000003cd198	ldr	x8, [x8]
00000000003cd19c	stur	x8, [x29, #-0x28]
00000000003cd1a0	add	x1, x0, #0x30
00000000003cd1a4	ldrsb	w8, [x0, #0x47]
00000000003cd1a8	tbz	w8, #0x1f, 0x3cd1b0
00000000003cd1ac	ldr	x1, [x1]
00000000003cd1b0	add	x20, sp, #0x8
00000000003cd1b4	add	x0, sp, #0x8
00000000003cd1b8	mov	w2, #0x8
00000000003cd1bc	bl	__ZNSt3__114basic_ifstreamIcNS_11char_traitsIcEEEC1EPKcj
00000000003cd1c0	add	x1, sp, #0x8
00000000003cd1c4	mov	x0, x19
00000000003cd1c8	bl	__ZN17cceMonomerLibrary14LoadFromStreamERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
00000000003cd1cc	adrp	x19, 1495 ; 0x9a4000
00000000003cd1d0	ldr	x19, [x19, #0x9f8] ; literal pool symbol address: __ZTTNSt3__114basic_ifstreamIcNS_11char_traitsIcEEEE
00000000003cd1d4	ldr	x8, [x19]
00000000003cd1d8	str	x8, [sp, #0x8]
00000000003cd1dc	ldr	x9, [x19, #0x18]
00000000003cd1e0	ldur	x8, [x8, #-0x18]
00000000003cd1e4	str	x9, [x20, x8]
00000000003cd1e8	add	x0, x20, #0x10
00000000003cd1ec	bl	0x888df4 ; symbol stub for: __ZNSt3__113basic_filebufIcNS_11char_traitsIcEEED1Ev
00000000003cd1f0	add	x1, x19, #0x8
00000000003cd1f4	add	x0, sp, #0x8
00000000003cd1f8	bl	0x888e84 ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEED2Ev
00000000003cd1fc	add	x0, x20, #0x1a8
00000000003cd200	bl	0x8891c0 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
00000000003cd204	ldur	x8, [x29, #-0x28]
00000000003cd208	adrp	x9, 1495 ; 0x9a4000
00000000003cd20c	ldr	x9, [x9, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000003cd210	ldr	x9, [x9]
00000000003cd214	cmp	x9, x8
00000000003cd218	b.ne	0x3cd230
00000000003cd21c	add	sp, sp, #0x250
00000000003cd220	ldp	x29, x30, [sp, #0x20]
00000000003cd224	ldp	x20, x19, [sp, #0x10]
00000000003cd228	ldp	x28, x27, [sp], #0x30
00000000003cd22c	ret
00000000003cd230	bl	0x8893a0 ; symbol stub for: ___stack_chk_fail
00000000003cd234	mov	x19, x0
00000000003cd238	add	x0, sp, #0x8
00000000003cd23c	bl	__ZNSt3__114basic_ifstreamIcNS_11char_traitsIcEEED1Ev
00000000003cd240	mov	x0, x19
00000000003cd244	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cceMonomerLibrary::GetNextVersionForMonomerTemplate(cceMonomerIdentifier) const`

- **符号原名**：`__ZNK17cceMonomerLibrary32GetNextVersionForMonomerTemplateE20cceMonomerIdentifier`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：42 行

```asm
00000000003ce8cc	sub	sp, sp, #0x40
00000000003ce8d0	stp	x22, x21, [sp, #0x10]
00000000003ce8d4	stp	x20, x19, [sp, #0x20]
00000000003ce8d8	stp	x29, x30, [sp, #0x30]
00000000003ce8dc	add	x29, sp, #0x30
00000000003ce8e0	mov	x20, x1
00000000003ce8e4	mov	x21, x0
00000000003ce8e8	mov	x0, x1
00000000003ce8ec	bl	__ZNK20cceMonomerIdentifier14GetPolymerTypeEv
00000000003ce8f0	cmp	w0, #0x20
00000000003ce8f4	b.ne	0x3ce900
00000000003ce8f8	mov	w19, #0x1
00000000003ce8fc	b	0x3ce944
00000000003ce900	mov	x0, x20
00000000003ce904	mov	w1, #0x0
00000000003ce908	bl	__ZN20cceMonomerIdentifier10SetVersionEj
00000000003ce90c	mov	x22, sp
00000000003ce910	mov	w19, #0x1
00000000003ce914	mov	x8, sp
00000000003ce918	mov	x0, x21
00000000003ce91c	mov	x1, x20
00000000003ce920	mov	w2, #0x1
00000000003ce924	bl	__ZNK17cceMonomerLibrary10GetMonomerERK20cceMonomerIdentifierNS_15DeprecationModeE
00000000003ce928	ldr	x0, [sp]
00000000003ce92c	cbz	x0, 0x3ce93c
00000000003ce930	bl	__ZNK18cceMonomerTemplate10GetVersionEv
00000000003ce934	ldr	w8, [x0]
00000000003ce938	add	w19, w8, #0x1
00000000003ce93c	add	x0, x22, #0x8
00000000003ce940	bl	__ZN5boost6detail12shared_countD2Ev
00000000003ce944	mov	x0, x19
00000000003ce948	ldp	x29, x30, [sp, #0x30]
00000000003ce94c	ldp	x20, x19, [sp, #0x20]
00000000003ce950	ldp	x22, x21, [sp, #0x10]
00000000003ce954	add	sp, sp, #0x40
00000000003ce958	ret
00000000003ce95c	mov	x19, x0
00000000003ce960	mov	x8, sp
00000000003ce964	add	x0, x8, #0x8
00000000003ce968	bl	__ZN5boost6detail12shared_countD2Ev
00000000003ce96c	mov	x0, x19
00000000003ce970	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cceMonomerLibrary::GetNaturalAnalogs(ccePolymerType, cceMonomerType, std::__1::set<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::less<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>, std::__1::allocator<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>>&) const`

- **符号原名**：`__ZNK17cceMonomerLibrary17GetNaturalAnalogsE14ccePolymerType14cceMonomerTypeRNSt3__13setINS2_12basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEENS2_4lessIS9_EENS7_IS9_EEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：42 行

```asm
00000000003cea6c	stp	x24, x23, [sp, #-0x40]!
00000000003cea70	stp	x22, x21, [sp, #0x10]
00000000003cea74	stp	x20, x19, [sp, #0x20]
00000000003cea78	stp	x29, x30, [sp, #0x30]
00000000003cea7c	add	x29, sp, #0x30
00000000003cea80	ldp	x23, x24, [x0, #0x68]
00000000003cea84	cmp	x23, x24
00000000003cea88	b.eq	0x3ceb00
00000000003cea8c	mov	x19, x3
00000000003cea90	mov	x20, x2
00000000003cea94	mov	x21, x1
00000000003cea98	ldr	x0, [x23]
00000000003cea9c	bl	__ZNK18cceMonomerTemplate14GetPolymerTypeEv
00000000003ceaa0	tst	w0, w21
00000000003ceaa4	b.eq	0x3ceaf4
00000000003ceaa8	ldr	x0, [x23]
00000000003ceaac	bl	__ZNK18cceMonomerTemplate14GetMonomerTypeEv
00000000003ceab0	tst	w0, w20
00000000003ceab4	b.eq	0x3ceaf4
00000000003ceab8	ldr	x0, [x23]
00000000003ceabc	bl	__ZNK18cceMonomerTemplate16GetNaturalAnalogEv
00000000003ceac0	ldrb	w8, [x0, #0x17]
00000000003ceac4	sxtb	w9, w8
00000000003ceac8	ldr	x10, [x0, #0x8]
00000000003ceacc	cmp	w9, #0x0
00000000003cead0	csel	x8, x10, x8, lt
00000000003cead4	cbz	x8, 0x3ceaf4
00000000003cead8	mov	x22, x0
00000000003ceadc	bl	__ZN2cs7IsAlphaERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000003ceae0	cbz	w0, 0x3ceaf4
00000000003ceae4	mov	x0, x19
00000000003ceae8	mov	x1, x22
00000000003ceaec	mov	x2, x22
00000000003ceaf0	bl	__ZNSt3__16__treeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_4lessIS6_EENS4_IS6_EEE25__emplace_unique_key_argsIS6_JRKS6_EEENS_4pairINS_15__tree_iteratorIS6_PNS_11__tree_nodeIS6_PvEElEEbEERKT_DpOT0_
00000000003ceaf4	add	x23, x23, #0x10
00000000003ceaf8	cmp	x23, x24
00000000003ceafc	b.ne	0x3cea98
00000000003ceb00	ldp	x29, x30, [sp, #0x30]
00000000003ceb04	ldp	x20, x19, [sp, #0x20]
00000000003ceb08	ldp	x22, x21, [sp, #0x10]
00000000003ceb0c	ldp	x24, x23, [sp], #0x40
00000000003ceb10	ret
```

### `cceMonomerLibrary::WillRemoveFromLibraryCollection()`

- **符号原名**：`__ZN17cceMonomerLibrary31WillRemoveFromLibraryCollectionEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：35 行

```asm
00000000003ccf48	sub	sp, sp, #0x40
00000000003ccf4c	stp	x22, x21, [sp, #0x10]
00000000003ccf50	stp	x20, x19, [sp, #0x20]
00000000003ccf54	stp	x29, x30, [sp, #0x30]
00000000003ccf58	add	x29, sp, #0x30
00000000003ccf5c	ldp	x20, x21, [x0, #0x68]
00000000003ccf60	cmp	x20, x21
00000000003ccf64	b.eq	0x3ccfac
00000000003ccf68	mov	x8, sp
00000000003ccf6c	add	x19, x8, #0x8
00000000003ccf70	mov	w22, #0x1
00000000003ccf74	ldr	x0, [x20]
00000000003ccf78	str	x0, [sp]
00000000003ccf7c	ldr	x8, [x20, #0x8]
00000000003ccf80	str	x8, [sp, #0x8]
00000000003ccf84	cbz	x8, 0x3ccf90
00000000003ccf88	add	x8, x8, #0x8
00000000003ccf8c	ldadd	w22, w8, [x8]
00000000003ccf90	mov	w1, #0x0
00000000003ccf94	bl	__ZN18cceMonomerTemplate26SetResolvedToSharedLibraryEb
00000000003ccf98	mov	x0, x19
00000000003ccf9c	bl	__ZN5boost6detail12shared_countD2Ev
00000000003ccfa0	add	x20, x20, #0x10
00000000003ccfa4	cmp	x20, x21
00000000003ccfa8	b.ne	0x3ccf74
00000000003ccfac	ldp	x29, x30, [sp, #0x30]
00000000003ccfb0	ldp	x20, x19, [sp, #0x20]
00000000003ccfb4	ldp	x22, x21, [sp, #0x10]
00000000003ccfb8	add	sp, sp, #0x40
00000000003ccfbc	ret
00000000003ccfc0	mov	x20, x0
00000000003ccfc4	mov	x0, x19
00000000003ccfc8	bl	__ZN5boost6detail12shared_countD2Ev
00000000003ccfcc	mov	x0, x20
00000000003ccfd0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cceMonomerLibrary::~cceMonomerLibrary()`

- **符号原名**：`__ZN17cceMonomerLibraryD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：33 行

```asm
00000000003cce78	sub	sp, sp, #0x30
00000000003cce7c	stp	x20, x19, [sp, #0x10]
00000000003cce80	stp	x29, x30, [sp, #0x20]
00000000003cce84	add	x29, sp, #0x20
00000000003cce88	mov	x19, x0
00000000003cce8c	adrp	x8, 1531 ; 0x9c7000
00000000003cce90	add	x8, x8, #0xed8
00000000003cce94	str	x8, [x0]
00000000003cce98	add	x8, x0, #0x68
00000000003cce9c	str	x8, [sp, #0x8]
00000000003ccea0	add	x0, sp, #0x8
00000000003ccea4	bl	__ZNSt3__16vectorIN5boost10shared_ptrI18cceMonomerTemplateEENS_9allocatorIS4_EEE16__destroy_vectorclB8ue170006Ev
00000000003ccea8	adrp	x8, 1531 ; 0x9c7000
00000000003cceac	add	x8, x8, #0xfa0
00000000003cceb0	add	x8, x8, #0x10
00000000003cceb4	str	x8, [x19, #0x48]
00000000003cceb8	add	x0, x19, #0x58
00000000003ccebc	bl	__ZN5boost6detail12shared_countD2Ev
00000000003ccec0	ldrsb	w8, [x19, #0x47]
00000000003ccec4	tbz	w8, #0x1f, 0x3cced0
00000000003ccec8	ldr	x0, [x19, #0x30]
00000000003ccecc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003cced0	ldrsb	w8, [x19, #0x2f]
00000000003cced4	tbz	w8, #0x1f, 0x3ccee0
00000000003cced8	ldr	x0, [x19, #0x18]
00000000003ccedc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003ccee0	add	x0, x19, #0x10
00000000003ccee4	bl	__ZN5boost6detail10weak_countD2Ev
00000000003ccee8	mov	x0, x19
00000000003cceec	ldp	x29, x30, [sp, #0x20]
00000000003ccef0	ldp	x20, x19, [sp, #0x10]
00000000003ccef4	add	sp, sp, #0x30
00000000003ccef8	ret
```

### `cceMonomerLibrary::RemoveOldVersionMonomers()`

- **符号原名**：`__ZN17cceMonomerLibrary24RemoveOldVersionMonomersEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：33 行

```asm
00000000003cd658	sub	sp, sp, #0x40
00000000003cd65c	stp	x20, x19, [sp, #0x20]
00000000003cd660	stp	x29, x30, [sp, #0x30]
00000000003cd664	add	x29, sp, #0x30
00000000003cd668	mov	x19, x0
00000000003cd66c	add	x0, x0, #0x68
00000000003cd670	mov	x20, sp
00000000003cd674	mov	x8, sp
00000000003cd678	bl	__ZN12_GLOBAL__N_132GetUniqueMonomersOfLatestVersionERKNSt3__16vectorIN5boost10shared_ptrI18cceMonomerTemplateEENS0_9allocatorIS5_EEEE
00000000003cd67c	ldur	q0, [x19, #0x68]
00000000003cd680	ldr	q1, [sp]
00000000003cd684	stur	q1, [x19, #0x68]
00000000003cd688	str	q0, [sp]
00000000003cd68c	ldr	x8, [x19, #0x78]
00000000003cd690	ldr	x9, [sp, #0x10]
00000000003cd694	str	x9, [x19, #0x78]
00000000003cd698	str	x8, [sp, #0x10]
00000000003cd69c	mov	x0, x19
00000000003cd6a0	mov	w1, #0x4
00000000003cd6a4	bl	__ZN17cceMonomerLibrary12NotifyChangeENS_10ChangeTypeE
00000000003cd6a8	str	x20, [sp, #0x18]
00000000003cd6ac	add	x0, sp, #0x18
00000000003cd6b0	bl	__ZNSt3__16vectorIN5boost10shared_ptrI18cceMonomerTemplateEENS_9allocatorIS4_EEE16__destroy_vectorclB8ue170006Ev
00000000003cd6b4	ldp	x29, x30, [sp, #0x30]
00000000003cd6b8	ldp	x20, x19, [sp, #0x20]
00000000003cd6bc	add	sp, sp, #0x40
00000000003cd6c0	ret
00000000003cd6c4	mov	x19, x0
00000000003cd6c8	str	x20, [sp, #0x18]
00000000003cd6cc	add	x0, sp, #0x18
00000000003cd6d0	bl	__ZNSt3__16vectorIN5boost10shared_ptrI18cceMonomerTemplateEENS_9allocatorIS4_EEE16__destroy_vectorclB8ue170006Ev
00000000003cd6d4	mov	x0, x19
00000000003cd6d8	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cceMonomerLibrary::NotifyChange(cceMonomerLibrary::ChangeType)`

- **符号原名**：`__ZN17cceMonomerLibrary12NotifyChangeENS_10ChangeTypeE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：31 行

```asm
00000000003cd038	sub	sp, sp, #0x40
00000000003cd03c	stp	x22, x21, [sp, #0x10]
00000000003cd040	stp	x20, x19, [sp, #0x20]
00000000003cd044	stp	x29, x30, [sp, #0x30]
00000000003cd048	add	x29, sp, #0x30
00000000003cd04c	mov	x19, x1
00000000003cd050	mov	x20, x0
00000000003cd054	ldr	x0, [x0, #0x50]
00000000003cd058	bl	__ZNK5boost8signals26detail11signal_implIFvN17cceMonomerLibrary10ChangeTypeENS_10shared_ptrIS3_EEENS0_19optional_last_valueIvEEiNSt3__14lessIiEENS_8functionIS7_EENSD_IFvRKNS0_10connectionES4_S6_EEENS0_5mutexEE5emptyEv
00000000003cd05c	tbnz	w0, #0x0, 0x3cd08c
00000000003cd060	add	x21, x20, #0x48
00000000003cd064	add	x1, x20, #0x8
00000000003cd068	mov	x20, sp
00000000003cd06c	mov	x0, sp
00000000003cd070	bl	__ZN5boost10shared_ptrI17cceMonomerLibraryEC2IS1_EERKNS_8weak_ptrIT_EE
00000000003cd074	mov	x2, sp
00000000003cd078	mov	x0, x21
00000000003cd07c	mov	x1, x19
00000000003cd080	bl	__ZN5boost8signals26signalIFvN17cceMonomerLibrary10ChangeTypeENS_10shared_ptrIS2_EEENS0_19optional_last_valueIvEEiNSt3__14lessIiEENS_8functionIS6_EENSC_IFvRKNS0_10connectionES3_S5_EEENS0_5mutexEEclES3_S5_
00000000003cd084	add	x0, x20, #0x8
00000000003cd088	bl	__ZN5boost6detail12shared_countD2Ev
00000000003cd08c	ldp	x29, x30, [sp, #0x30]
00000000003cd090	ldp	x20, x19, [sp, #0x20]
00000000003cd094	ldp	x22, x21, [sp, #0x10]
00000000003cd098	add	sp, sp, #0x40
00000000003cd09c	ret
00000000003cd0a0	mov	x19, x0
00000000003cd0a4	add	x0, x20, #0x8
00000000003cd0a8	bl	__ZN5boost6detail12shared_countD2Ev
00000000003cd0ac	mov	x0, x19
00000000003cd0b0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cceMonomerLibrary::ThrowIfReadOnly()`

- **符号原名**：`__ZN17cceMonomerLibrary15ThrowIfReadOnlyEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：27 行

```asm
00000000003ce4c0	stp	x20, x19, [sp, #-0x20]!
00000000003ce4c4	stp	x29, x30, [sp, #0x10]
00000000003ce4c8	add	x29, sp, #0x10
00000000003ce4cc	ldr	x8, [x0]
00000000003ce4d0	ldr	x8, [x8, #0x20]
00000000003ce4d4	blr	x8
00000000003ce4d8	cbnz	w0, 0x3ce4e8
00000000003ce4dc	ldp	x29, x30, [sp, #0x10]
00000000003ce4e0	ldp	x20, x19, [sp], #0x20
00000000003ce4e4	ret
00000000003ce4e8	mov	w0, #0x10
00000000003ce4ec	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
00000000003ce4f0	mov	x19, x0
00000000003ce4f4	adrp	x1, 1370 ; 0x928000
00000000003ce4f8	add	x1, x1, #0x55a ; literal pool for: "Modifying a read-only library is not supported"
00000000003ce4fc	bl	0x888c2c ; symbol stub for: __ZNSt13runtime_errorC1EPKc
00000000003ce500	adrp	x1, 1494 ; 0x9a4000
00000000003ce504	ldr	x1, [x1, #0x9c8] ; literal pool symbol address: __ZTISt13runtime_error
00000000003ce508	adrp	x2, 1494 ; 0x9a4000
00000000003ce50c	ldr	x2, [x2, #0x460] ; literal pool symbol address: __ZNSt13runtime_errorD1Ev
00000000003ce510	mov	x0, x19
00000000003ce514	bl	0x889334 ; symbol stub for: ___cxa_throw
00000000003ce518	mov	x20, x0
00000000003ce51c	mov	x0, x19
00000000003ce520	bl	0x8892ec ; symbol stub for: ___cxa_free_exception
00000000003ce524	mov	x0, x20
00000000003ce528	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cceMonomerLibrary::GetMonomer(cceMonomerIdentifier const&, cceMonomerLibrary::DeprecationMode) const`

- **符号原名**：`__ZNK17cceMonomerLibrary10GetMonomerERK20cceMonomerIdentifierNS_15DeprecationModeE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：26 行

```asm
00000000003ce0ec	stp	x20, x19, [sp, #-0x20]!
00000000003ce0f0	stp	x29, x30, [sp, #0x10]
00000000003ce0f4	add	x29, sp, #0x10
00000000003ce0f8	mov	x9, x1
00000000003ce0fc	mov	x20, x0
00000000003ce100	mov	x19, x8
00000000003ce104	stp	xzr, xzr, [x8]
00000000003ce108	add	x1, x0, #0x68
00000000003ce10c	mov	x0, x9
00000000003ce110	bl	__ZN12_GLOBAL__N_132GetMonomerIteratorFromCollectionERK20cceMonomerIdentifierRKNSt3__16vectorIN5boost10shared_ptrI18cceMonomerTemplateEENS3_9allocatorIS8_EEEEN17cceMonomerLibrary15DeprecationModeE
00000000003ce114	mov	x1, x0
00000000003ce118	ldr	x8, [x20, #0x70]
00000000003ce11c	cmp	x8, x1
00000000003ce120	b.eq	0x3ce134
00000000003ce124	mov	x0, x19
00000000003ce128	ldp	x29, x30, [sp, #0x10]
00000000003ce12c	ldp	x20, x19, [sp], #0x20
00000000003ce130	b	__ZN5boost10shared_ptrI18cceMonomerTemplateEaSERKS2_
00000000003ce134	ldp	x29, x30, [sp, #0x10]
00000000003ce138	ldp	x20, x19, [sp], #0x20
00000000003ce13c	ret
00000000003ce140	mov	x20, x0
00000000003ce144	add	x0, x19, #0x8
00000000003ce148	bl	__ZN5boost6detail12shared_countD2Ev
00000000003ce14c	mov	x0, x20
00000000003ce150	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cceMonomerLibrary::SetNamespace(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN17cceMonomerLibrary12SetNamespaceERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：21 行

```asm
00000000003ccfe4	stp	x22, x21, [sp, #-0x30]!
00000000003ccfe8	stp	x20, x19, [sp, #0x10]
00000000003ccfec	stp	x29, x30, [sp, #0x20]
00000000003ccff0	add	x29, sp, #0x20
00000000003ccff4	mov	x19, x0
00000000003ccff8	add	x20, x0, #0x18
00000000003ccffc	mov	x0, x20
00000000003cd000	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000003cd004	ldp	x21, x22, [x19, #0x68]
00000000003cd008	cmp	x21, x22
00000000003cd00c	b.eq	0x3cd020
00000000003cd010	ldr	x0, [x21], #0x10
00000000003cd014	mov	x1, x20
00000000003cd018	bl	__ZN18cceMonomerTemplate12SetNamespaceERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000003cd01c	b	0x3cd008
00000000003cd020	mov	x0, x19
00000000003cd024	mov	w1, #0x3
00000000003cd028	ldp	x29, x30, [sp, #0x20]
00000000003cd02c	ldp	x20, x19, [sp, #0x10]
00000000003cd030	ldp	x22, x21, [sp], #0x30
00000000003cd034	b	__ZN17cceMonomerLibrary12NotifyChangeENS_10ChangeTypeE
```

### `cceMonomerLibrary::SetMonomers(std::__1::vector<boost::shared_ptr<cceMonomerTemplate>, std::__1::allocator<boost::shared_ptr<cceMonomerTemplate>>> const&)`

- **符号原名**：`__ZN17cceMonomerLibrary11SetMonomersERKNSt3__16vectorIN5boost10shared_ptrI18cceMonomerTemplateEENS0_9allocatorIS5_EEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：17 行

```asm
00000000003cd12c	stp	x20, x19, [sp, #-0x20]!
00000000003cd130	stp	x29, x30, [sp, #0x10]
00000000003cd134	add	x29, sp, #0x10
00000000003cd138	mov	x19, x0
00000000003cd13c	add	x0, x0, #0x68
00000000003cd140	cmp	x0, x1
00000000003cd144	b.eq	0x3cd15c
00000000003cd148	ldp	x8, x2, [x1]
00000000003cd14c	sub	x9, x2, x8
00000000003cd150	asr	x3, x9, #4
00000000003cd154	mov	x1, x8
00000000003cd158	bl	__ZNSt3__16vectorIN5boost10shared_ptrI18cceMonomerTemplateEENS_9allocatorIS4_EEE18__assign_with_sizeB8ue170006IPS4_S9_EEvT_T0_l
00000000003cd15c	mov	x0, x19
00000000003cd160	mov	w1, #0x4
00000000003cd164	ldp	x29, x30, [sp, #0x10]
00000000003cd168	ldp	x20, x19, [sp], #0x20
00000000003cd16c	b	__ZN17cceMonomerLibrary12NotifyChangeENS_10ChangeTypeE
```

### `cceMonomerLibrary::IsMemoryLibrary() const`

- **符号原名**：`__ZNK17cceMonomerLibrary15IsMemoryLibraryEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：8 行

```asm
00000000003cd62c	ldrsb	w8, [x0, #0x47]
00000000003cd630	tbnz	w8, #0x1f, 0x3cd63c
00000000003cd634	and	x8, x8, #0xff
00000000003cd638	b	0x3cd640
00000000003cd63c	ldr	x8, [x0, #0x38]
00000000003cd640	cmp	x8, #0x0
00000000003cd644	cset	w0, eq
00000000003cd648	ret
```

### `cceMonomerLibrary::~cceMonomerLibrary()`

- **符号原名**：`__ZN17cceMonomerLibraryD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
00000000003ccf34	stp	x29, x30, [sp, #-0x10]!
00000000003ccf38	mov	x29, sp
00000000003ccf3c	bl	__ZN17cceMonomerLibraryD2Ev
00000000003ccf40	ldp	x29, x30, [sp], #0x10
00000000003ccf44	b	0x889280 ; symbol stub for: __ZdlPv
```

