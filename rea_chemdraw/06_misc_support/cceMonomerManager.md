# 类反汇编规范：`cceMonomerManager`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：39

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `cceMonomerManager::AddLibrary(boost::shared_ptr<cceMonomerLibrary> const&)` | 11 | Medium |
| `cceMonomerManager::AddAndSubscribeLibrary(boost::shared_ptr<cceMonomerLibrary> const&)` | 74 | Complex |
| `cceMonomerManager::NotifyLibraryAdded(boost::shared_ptr<cceMonomerLibrary> const&) const` | 27 | Medium |
| `cceMonomerManager::HandleLibraryChanged(cceMonomerLibrary::ChangeType, boost::shared_ptr<cceMonomerLibrary>)` | 26 | Medium |
| `cceMonomerManager::SaveState()` | 1 | Trivial/Inline |
| `cceMonomerManager::AddMonomerTemplate(cceMonomerTemplate const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const*)` | 117 | Complex |
| `cceMonomerManager::GetUserLibrary() const` | 29 | Medium |
| `cceMonomerManager::GetLibrary(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 23 | Medium |
| `cceMonomerManager::GetMonomerTemplate(cceMonomerIdentifier const&, std::__1::vector<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::allocator<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>> const*) const` | 151 | Complex |
| `cceMonomerManager::GetOrderedMonomerLibraries() const` | 44 | Complex |
| `cceMonomerManager::FindTemplateMatchingTemplate(cceMonomerTemplate const&, std::__1::vector<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::allocator<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>> const*) const` | 131 | Complex |
| `cceMonomerManager::FilterMonomers(cceMonomerANDQuery&, bool, std::__1::vector<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::allocator<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>> const*, cceFilterMode) const` | 163 | Complex |
| `cceMonomerManager::GetSharedMonomerLibraries() const` | 59 | Complex |
| `cceMonomerManager::GetInMemoryLibraries() const` | 59 | Complex |
| `cceMonomerManager::GetSystemLibraries() const` | 58 | Complex |
| `cceMonomerManager::GetLibrariesByNames(std::__1::vector<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::allocator<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>> const&) const` | 58 | Complex |
| `cceMonomerManager::MakeEmptyMonomerTemplate(cceMonomerIdentifier const&)` | 40 | Complex |
| `cceMonomerManager::CreateMonomer(cceMonomerIdentifier const&, cceMonomerStatus, std::__1::vector<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::allocator<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>> const*)` | 173 | Complex |
| `cceMonomerManager::CreateMonomer(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 145 | Complex |
| `cceMonomerManager::FilterMonomers(std::__1::vector<boost::shared_ptr<cceMonomerTemplate>, std::__1::allocator<boost::shared_ptr<cceMonomerTemplate>>> const&, cceMonomerANDQuery&, cceFilterMode, bool)` | 75 | Complex |
| `cceMonomerManager::GetNaturalAnalogs(ccePolymerType, cceMonomerType, std::__1::vector<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::allocator<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>> const*) const` | 95 | Complex |
| `cceMonomerManager::CreateLibrary(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>)` | 184 | Complex |
| `cceMonomerManager::RemoveLibrary(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 77 | Complex |
| `cceMonomerManager::GetLibraryIterator(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 65 | Complex |
| `cceMonomerManager::RemoveAllLibraries()` | 20 | Medium |
| `cceMonomerManager::SetContextualInMemoryLibrary(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 23 | Medium |
| `cceMonomerManager::GetOrderedMonomerLibraryNamespaces() const` | 24 | Medium |
| `cceMonomerManager::GetSharedMonomerLibraryNamespaces() const` | 24 | Medium |
| `cceMonomerManager::GetMonomerTemplates(ccePolymerType, cceMonomerType, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::vector<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::allocator<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>> const*)` | 86 | Complex |
| `cceMonomerManager::CreateMonomer(boost::shared_ptr<cceMonomerTemplate const> const&)` | 60 | Complex |
| `cceMonomerManager::LibraryExists(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 17 | Medium |
| `cceMonomerManager::IsReservedLibraryName(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 62 | Complex |
| `cceMonomerManager::ConnectLibrariesChangedSignal(boost::signals2::slot<void (cceMonomerLibrary::ChangeType, boost::shared_ptr<cceMonomerLibrary>), boost::function<void (cceMonomerLibrary::ChangeType, boost::shared_ptr<cceMonomerLibrary>)>> const&)` | 3 | Trivial/Inline |
| `cceMonomerManager::ConnectNotifyMessageSignal(boost::signals2::slot<void (std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>), boost::function<void (std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>)>> const&)` | 3 | Trivial/Inline |
| `cceMonomerManager::RemoveMatchingMonomersFromInMemoryLibraries(cceMonomerLibrary const&)` | 221 | Complex |
| `cceMonomerManager::ChangeSharedLibraryOrderByIndex(unsigned long, unsigned long)` | 121 | Complex |
| `cceMonomerManager::GetLibrariesContainingMonomer(cceMonomerTemplate const&) const` | 92 | Complex |
| `cceMonomerManager::~cceMonomerManager()` | 31 | Medium |
| `cceMonomerManager::~cceMonomerManager()` | 32 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `cceMonomerManager::RemoveMatchingMonomersFromInMemoryLibraries(cceMonomerLibrary const&)`

- **符号原名**：`__ZN17cceMonomerManager43RemoveMatchingMonomersFromInMemoryLibrariesERK17cceMonomerLibrary`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：221 行

```asm
0000000000491b8c	sub	sp, sp, #0x150
0000000000491b90	stp	x28, x27, [sp, #0xf0]
0000000000491b94	stp	x26, x25, [sp, #0x100]
0000000000491b98	stp	x24, x23, [sp, #0x110]
0000000000491b9c	stp	x22, x21, [sp, #0x120]
0000000000491ba0	stp	x20, x19, [sp, #0x130]
0000000000491ba4	stp	x29, x30, [sp, #0x140]
0000000000491ba8	add	x29, sp, #0x140
0000000000491bac	mov	x20, x1
0000000000491bb0	mov	x21, x0
0000000000491bb4	adrp	x8, 1299 ; 0x9a4000
0000000000491bb8	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
0000000000491bbc	ldr	x8, [x8]
0000000000491bc0	stur	x8, [x29, #-0x60]
0000000000491bc4	add	x8, sp, #0x68
0000000000491bc8	bl	__ZNK17cceMonomerManager20GetInMemoryLibrariesEv
0000000000491bcc	ldp	x26, x8, [sp, #0x68]
0000000000491bd0	str	x8, [sp]
0000000000491bd4	cmp	x26, x8
0000000000491bd8	b.eq	0x491e08
0000000000491bdc	add	x28, sp, #0x30
0000000000491be0	add	x22, x28, #0x10
0000000000491be4	add	x8, sp, #0x80
0000000000491be8	add	x23, x8, #0x18
0000000000491bec	add	x8, sp, #0x8
0000000000491bf0	add	x19, x8, #0x8
0000000000491bf4	ldr	x0, [x26]
0000000000491bf8	bl	__ZNK17cceMonomerLibrary11GetMonomersEv
0000000000491bfc	stp	xzr, xzr, [sp, #0x58]
0000000000491c00	str	xzr, [sp, #0x50]
0000000000491c04	ldp	x1, x2, [x0]
0000000000491c08	sub	x8, x2, x1
0000000000491c0c	asr	x3, x8, #4
0000000000491c10	add	x0, sp, #0x50
0000000000491c14	bl	__ZNSt3__16vectorIN5boost10shared_ptrI18cceMonomerTemplateEENS_9allocatorIS4_EEE16__init_with_sizeB8ue170006IPS4_S9_EEvT_T0_m
0000000000491c18	ldp	x27, x25, [sp, #0x50]
0000000000491c1c	cmp	x27, x25
0000000000491c20	b.eq	0x491de8
0000000000491c24	str	x21, [sp, #0x48]
0000000000491c28	mov	x0, x20
0000000000491c2c	bl	__ZNK17cceMonomerLibrary12GetNamespaceEv
0000000000491c30	ldrsb	w8, [x0, #0x17]
0000000000491c34	tbnz	w8, #0x1f, 0x491c4c
0000000000491c38	ldr	q0, [x0]
0000000000491c3c	ldr	x8, [x0, #0x10]
0000000000491c40	str	x8, [sp, #0x90]
0000000000491c44	str	q0, [sp, #0x80]
0000000000491c48	b	0x491c58
0000000000491c4c	ldp	x1, x2, [x0]
0000000000491c50	add	x0, sp, #0x80
0000000000491c54	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
0000000000491c58	stp	xzr, xzr, [sp, #0x30]
0000000000491c5c	str	xzr, [sp, #0x40]
0000000000491c60	str	x28, [sp, #0x18]
0000000000491c64	strb	wzr, [sp, #0x20]
0000000000491c68	mov	w0, #0x18
0000000000491c6c	bl	0x889298 ; symbol stub for: __Znwm
0000000000491c70	mov	x24, x0
0000000000491c74	stp	x0, x0, [sp, #0x30]
0000000000491c78	add	x8, x0, #0x18
0000000000491c7c	str	x8, [sp, #0x40]
0000000000491c80	add	x1, sp, #0x80
0000000000491c84	mov	x0, x22
0000000000491c88	mov	x2, x23
0000000000491c8c	mov	x3, x24
0000000000491c90	bl	__ZNSt3__135__uninitialized_allocator_copy_implB8ue170006INS_9allocatorINS_12basic_stringIcNS_11char_traitsIcEENS1_IcEEEEEEPKS6_S9_PS6_EET2_RT_T0_T1_SB_
0000000000491c94	str	x0, [sp, #0x38]
0000000000491c98	ldrsb	w8, [sp, #0x97]
0000000000491c9c	tbz	w8, #0x1f, 0x491ca8
0000000000491ca0	ldr	x0, [sp, #0x80]
0000000000491ca4	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000491ca8	ldr	x1, [x27]
0000000000491cac	add	x8, sp, #0x18
0000000000491cb0	add	x0, sp, #0x48
0000000000491cb4	add	x3, sp, #0x30
0000000000491cb8	mov	w2, #0x6
0000000000491cbc	bl	__ZN34cceMonomerTemplateDuplicateChecker13GetDuplicatesERK18cceMonomerTemplateN33cceMonomerTemplateDuplicateFinder13SearchOptionsEPNSt3__16vectorINS5_12basic_stringIcNS5_11char_traitsIcEENS5_9allocatorIcEEEENSA_ISC_EEEE
0000000000491cc0	ldp	x8, x9, [sp, #0x18]
0000000000491cc4	cmp	x8, x9
0000000000491cc8	b.eq	0x491dc4
0000000000491ccc	ldp	x0, x8, [x8]
0000000000491cd0	stp	x0, x8, [sp, #0x8]
0000000000491cd4	cbz	x8, 0x491ce4
0000000000491cd8	add	x8, x8, #0x8
0000000000491cdc	mov	w9, #0x1
0000000000491ce0	ldadd	w9, w8, [x8]
0000000000491ce4	bl	__ZNK18cceMonomerTemplate9GetSymbolEv
0000000000491ce8	mov	x24, x0
0000000000491cec	ldr	x0, [x27]
0000000000491cf0	bl	__ZNK18cceMonomerTemplate9GetSymbolEv
0000000000491cf4	ldrb	w8, [x24, #0x17]
0000000000491cf8	sxtb	w9, w8
0000000000491cfc	ldr	x10, [x24, #0x8]
0000000000491d00	cmp	w9, #0x0
0000000000491d04	csel	x2, x10, x8, lt
0000000000491d08	ldrb	w10, [x0, #0x17]
0000000000491d0c	sxtb	w9, w10
0000000000491d10	ldr	x11, [x0, #0x8]
0000000000491d14	cmp	w9, #0x0
0000000000491d18	csel	x10, x11, x10, lt
0000000000491d1c	cmp	x2, x10
0000000000491d20	b.ne	0x491dbc
0000000000491d24	ldr	x10, [x0]
0000000000491d28	cmp	w9, #0x0
0000000000491d2c	csel	x1, x10, x0, lt
0000000000491d30	tbnz	w8, #0x7, 0x491d5c
0000000000491d34	cbz	x2, 0x491d68
0000000000491d38	ldrb	w9, [x24]
0000000000491d3c	ldrb	w10, [x1]
0000000000491d40	cmp	w9, w10
0000000000491d44	b.ne	0x491dbc
0000000000491d48	add	x24, x24, #0x1
0000000000491d4c	add	x1, x1, #0x1
0000000000491d50	subs	x8, x8, #0x1
0000000000491d54	b.ne	0x491d38
0000000000491d58	b	0x491d68
0000000000491d5c	ldr	x0, [x24]
0000000000491d60	bl	0x88967c ; symbol stub for: _memcmp
0000000000491d64	cbnz	w0, 0x491dbc
0000000000491d68	ldr	x24, [x26]
0000000000491d6c	ldr	x0, [x27]
0000000000491d70	add	x8, sp, #0x80
0000000000491d74	bl	__ZNK18cceMonomerTemplate19GetUniqueIdentifierEv
0000000000491d78	ldr	x8, [x24]
0000000000491d7c	ldr	x8, [x8, #0x40]
0000000000491d80	add	x1, sp, #0x80
0000000000491d84	mov	x0, x24
0000000000491d88	blr	x8
0000000000491d8c	ldrsb	w8, [sp, #0xd7]
0000000000491d90	tbz	w8, #0x1f, 0x491d9c
0000000000491d94	ldr	x0, [sp, #0xc0]
0000000000491d98	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000491d9c	ldrsb	w8, [sp, #0xaf]
0000000000491da0	tbz	w8, #0x1f, 0x491dac
0000000000491da4	ldr	x0, [sp, #0x98]
0000000000491da8	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000491dac	ldrsb	w8, [sp, #0x97]
0000000000491db0	tbz	w8, #0x1f, 0x491dbc
0000000000491db4	ldr	x0, [sp, #0x80]
0000000000491db8	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000491dbc	mov	x0, x19
0000000000491dc0	bl	__ZN5boost6detail12shared_countD2Ev
0000000000491dc4	add	x8, sp, #0x18
0000000000491dc8	str	x8, [sp, #0x80]
0000000000491dcc	add	x0, sp, #0x80
0000000000491dd0	bl	__ZNSt3__16vectorIN5boost10shared_ptrI18cceMonomerTemplateEENS_9allocatorIS4_EEE16__destroy_vectorclB8ue170006Ev
0000000000491dd4	str	x28, [sp, #0x80]
0000000000491dd8	add	x0, sp, #0x80
0000000000491ddc	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
0000000000491de0	add	x27, x27, #0x10
0000000000491de4	b	0x491c1c
0000000000491de8	add	x8, sp, #0x50
0000000000491dec	str	x8, [sp, #0x80]
0000000000491df0	add	x0, sp, #0x80
0000000000491df4	bl	__ZNSt3__16vectorIN5boost10shared_ptrI18cceMonomerTemplateEENS_9allocatorIS4_EEE16__destroy_vectorclB8ue170006Ev
0000000000491df8	add	x26, x26, #0x10
0000000000491dfc	ldr	x8, [sp]
0000000000491e00	cmp	x26, x8
0000000000491e04	b.ne	0x491bf4
0000000000491e08	add	x8, sp, #0x68
0000000000491e0c	str	x8, [sp, #0x80]
0000000000491e10	add	x0, sp, #0x80
0000000000491e14	bl	__ZNSt3__16vectorIN5boost10shared_ptrI17cceMonomerLibraryEENS_9allocatorIS4_EEE16__destroy_vectorclB8ue170006Ev
0000000000491e18	ldur	x8, [x29, #-0x60]
0000000000491e1c	adrp	x9, 1299 ; 0x9a4000
0000000000491e20	ldr	x9, [x9, #0xc18] ; literal pool symbol address: ___stack_chk_guard
0000000000491e24	ldr	x9, [x9]
0000000000491e28	cmp	x9, x8
0000000000491e2c	b.ne	0x491e50
0000000000491e30	ldp	x29, x30, [sp, #0x140]
0000000000491e34	ldp	x20, x19, [sp, #0x130]
0000000000491e38	ldp	x22, x21, [sp, #0x120]
0000000000491e3c	ldp	x24, x23, [sp, #0x110]
0000000000491e40	ldp	x26, x25, [sp, #0x100]
0000000000491e44	ldp	x28, x27, [sp, #0xf0]
0000000000491e48	add	sp, sp, #0x150
0000000000491e4c	ret
0000000000491e50	bl	0x8893a0 ; symbol stub for: ___stack_chk_fail
0000000000491e54	mov	x20, x0
0000000000491e58	b	0x491ee8
0000000000491e5c	mov	x20, x0
0000000000491e60	add	x0, sp, #0x80
0000000000491e64	bl	__ZN20cceMonomerIdentifierD1Ev
0000000000491e68	b	0x491ea8
0000000000491e6c	b	0x491ea4
0000000000491e70	mov	x20, x0
0000000000491e74	b	0x491ec0
0000000000491e78	mov	x20, x0
0000000000491e7c	str	x24, [sp, #0x38]
0000000000491e80	b	0x491e88
0000000000491e84	mov	x20, x0
0000000000491e88	add	x0, sp, #0x18
0000000000491e8c	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
0000000000491e90	ldrsb	w8, [sp, #0x97]
0000000000491e94	tbz	w8, #0x1f, 0x491ed8
0000000000491e98	ldr	x0, [sp, #0x80]
0000000000491e9c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000491ea0	b	0x491ed8
0000000000491ea4	mov	x20, x0
0000000000491ea8	mov	x0, x19
0000000000491eac	bl	__ZN5boost6detail12shared_countD2Ev
0000000000491eb0	add	x8, sp, #0x18
0000000000491eb4	str	x8, [sp, #0x80]
0000000000491eb8	add	x0, sp, #0x80
0000000000491ebc	bl	__ZNSt3__16vectorIN5boost10shared_ptrI18cceMonomerTemplateEENS_9allocatorIS4_EEE16__destroy_vectorclB8ue170006Ev
0000000000491ec0	add	x8, sp, #0x30
0000000000491ec4	str	x8, [sp, #0x80]
0000000000491ec8	add	x0, sp, #0x80
0000000000491ecc	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
0000000000491ed0	b	0x491ed8
0000000000491ed4	mov	x20, x0
0000000000491ed8	add	x8, sp, #0x50
0000000000491edc	str	x8, [sp, #0x80]
0000000000491ee0	add	x0, sp, #0x80
0000000000491ee4	bl	__ZNSt3__16vectorIN5boost10shared_ptrI18cceMonomerTemplateEENS_9allocatorIS4_EEE16__destroy_vectorclB8ue170006Ev
0000000000491ee8	add	x8, sp, #0x68
0000000000491eec	str	x8, [sp, #0x80]
0000000000491ef0	add	x0, sp, #0x80
0000000000491ef4	bl	__ZNSt3__16vectorIN5boost10shared_ptrI17cceMonomerLibraryEENS_9allocatorIS4_EEE16__destroy_vectorclB8ue170006Ev
0000000000491ef8	mov	x0, x20
0000000000491efc	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cceMonomerManager::CreateLibrary(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>)`

- **符号原名**：`__ZN17cceMonomerManager13CreateLibraryENSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：184 行

```asm
0000000000490f68	sub	sp, sp, #0x90
0000000000490f6c	stp	x24, x23, [sp, #0x50]
0000000000490f70	stp	x22, x21, [sp, #0x60]
0000000000490f74	stp	x20, x19, [sp, #0x70]
0000000000490f78	stp	x29, x30, [sp, #0x80]
0000000000490f7c	add	x29, sp, #0x80
0000000000490f80	mov	x21, x1
0000000000490f84	mov	x20, x0
0000000000490f88	mov	x19, x8
0000000000490f8c	adrp	x8, 1300 ; 0x9a4000
0000000000490f90	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
0000000000490f94	ldr	x8, [x8]
0000000000490f98	stur	x8, [x29, #-0x38]
0000000000490f9c	ldrsb	w8, [x1, #0x17]
0000000000490fa0	tbnz	w8, #0x1f, 0x490fb0
0000000000490fa4	and	x8, x8, #0xff
0000000000490fa8	cbnz	x8, 0x491010
0000000000490fac	b	0x490fb8
0000000000490fb0	ldr	x8, [x21, #0x8]
0000000000490fb4	cbnz	x8, 0x491010
0000000000490fb8	str	wzr, [sp, #0x20]
0000000000490fbc	add	x0, sp, #0x20
0000000000490fc0	bl	__ZN5boost5uuids6detail20random_provider_baseC2Ev
0000000000490fc4	add	x0, sp, #0x20
0000000000490fc8	bl	__ZN5boost5uuids21random_generator_pureclEv
0000000000490fcc	stp	x0, x1, [sp, #0x38]
0000000000490fd0	add	x0, sp, #0x20
0000000000490fd4	bl	__ZN5boost5uuids6detail20random_provider_base7destroyEv
0000000000490fd8	stp	xzr, xzr, [sp, #0x8]
0000000000490fdc	str	xzr, [sp, #0x18]
0000000000490fe0	add	x0, sp, #0x38
0000000000490fe4	add	x1, sp, #0x8
0000000000490fe8	bl	__ZN5boost10conversion6detail19try_lexical_convertINSt3__112basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEENS_5uuids4uuidEEEbRKT0_RT_
0000000000490fec	tbz	w0, #0x0, 0x491130
0000000000490ff0	ldrsb	w8, [x21, #0x17]
0000000000490ff4	tbz	w8, #0x1f, 0x491000
0000000000490ff8	ldr	x0, [x21]
0000000000490ffc	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000491000	ldur	q0, [sp, #0x8]
0000000000491004	str	q0, [x21]
0000000000491008	ldr	x8, [sp, #0x18]
000000000049100c	str	x8, [x21, #0x10]
0000000000491010	add	x8, sp, #0x38
0000000000491014	mov	x0, x20
0000000000491018	mov	x1, x21
000000000049101c	bl	__ZNK17cceMonomerManager10GetLibraryERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000491020	ldr	x8, [sp, #0x38]
0000000000491024	cbnz	x8, 0x4910b4
0000000000491028	mov	w0, #0x90
000000000049102c	bl	0x889298 ; symbol stub for: __Znwm
0000000000491030	mov	x22, x0
0000000000491034	stp	xzr, xzr, [sp, #0x20]
0000000000491038	mov	w23, #0x1
000000000049103c	str	xzr, [sp, #0x30]
0000000000491040	add	x2, sp, #0x20
0000000000491044	mov	x1, x21
0000000000491048	bl	__ZN17cceMonomerLibraryC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_
000000000049104c	mov	w23, #0x0
0000000000491050	mov	x0, x19
0000000000491054	mov	x1, x22
0000000000491058	bl	__ZN5boost10shared_ptrI17cceMonomerLibraryEC2IS1_EEPT_
000000000049105c	ldrsb	w8, [sp, #0x37]
0000000000491060	tbz	w8, #0x1f, 0x49106c
0000000000491064	ldr	x0, [sp, #0x20]
0000000000491068	bl	0x889280 ; symbol stub for: __ZdlPv
000000000049106c	mov	x0, x20
0000000000491070	mov	x1, x19
0000000000491074	bl	__ZN17cceMonomerManager22AddAndSubscribeLibraryERKN5boost10shared_ptrI17cceMonomerLibraryEE
0000000000491078	add	x8, sp, #0x38
000000000049107c	add	x0, x8, #0x8
0000000000491080	bl	__ZN5boost6detail12shared_countD2Ev
0000000000491084	ldur	x8, [x29, #-0x38]
0000000000491088	adrp	x9, 1299 ; 0x9a4000
000000000049108c	ldr	x9, [x9, #0xc18] ; literal pool symbol address: ___stack_chk_guard
0000000000491090	ldr	x9, [x9]
0000000000491094	cmp	x9, x8
0000000000491098	b.ne	0x49112c
000000000049109c	ldp	x29, x30, [sp, #0x80]
00000000004910a0	ldp	x20, x19, [sp, #0x70]
00000000004910a4	ldp	x22, x21, [sp, #0x60]
00000000004910a8	ldp	x24, x23, [sp, #0x50]
00000000004910ac	add	sp, sp, #0x90
00000000004910b0	ret
00000000004910b4	mov	w0, #0x48
00000000004910b8	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
00000000004910bc	mov	x19, x0
00000000004910c0	adrp	x0, 1177 ; 0x92a000
00000000004910c4	add	x0, x0, #0x6b3 ; literal pool for: "Monomer library ["
00000000004910c8	add	x8, sp, #0x8
00000000004910cc	mov	x1, x21
00000000004910d0	bl	0x8891e4 ; symbol stub for: __ZNSt3__1plIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_12basic_stringIT_T0_T1_EEPKS6_RKS9_
00000000004910d4	adrp	x1, 1177 ; 0x92a000
00000000004910d8	add	x1, x1, #0x6c5 ; literal pool for: "] already existed"
00000000004910dc	add	x0, sp, #0x8
00000000004910e0	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000004910e4	ldr	q0, [x0]
00000000004910e8	ldr	x8, [x0, #0x10]
00000000004910ec	str	x8, [sp, #0x30]
00000000004910f0	str	q0, [sp, #0x20]
00000000004910f4	stp	xzr, xzr, [x0, #0x8]
00000000004910f8	str	xzr, [x0]
00000000004910fc	mov	w21, #0x1
0000000000491100	add	x1, sp, #0x20
0000000000491104	mov	x0, x19
0000000000491108	bl	__ZN26cceMonomerLibraryExceptionC2ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000049110c	mov	w21, #0x0
0000000000491110	adrp	x1, 1334 ; 0x9c7000
0000000000491114	add	x1, x1, #0xf28
0000000000491118	adrp	x2, -196 ; 0x3cd000
000000000049111c	add	x2, x2, #0x654
0000000000491120	mov	x0, x19
0000000000491124	bl	0x889334 ; symbol stub for: ___cxa_throw
0000000000491128	b	0x491164
000000000049112c	bl	0x8893a0 ; symbol stub for: ___stack_chk_fail
0000000000491130	add	x0, sp, #0x20
0000000000491134	bl	0x8891f0 ; symbol stub for: __ZNSt8bad_castC2Ev
0000000000491138	adrp	x8, 1336 ; 0x9c9000
000000000049113c	add	x8, x8, #0xcd0
0000000000491140	adrp	x9, 1336 ; 0x9c9000
0000000000491144	add	x9, x9, #0xbe8
0000000000491148	add	x8, x8, #0x10
000000000049114c	stp	x8, x9, [sp, #0x20]
0000000000491150	adrp	x8, 1332 ; 0x9c5000
0000000000491154	add	x8, x8, #0x9c0
0000000000491158	str	x8, [sp, #0x30]
000000000049115c	add	x0, sp, #0x20
0000000000491160	bl	__ZN5boost15throw_exceptionINS_16bad_lexical_castEEEvRKT_
0000000000491164	brk	#0x1
0000000000491168	mov	x20, x0
000000000049116c	ldrsb	w8, [sp, #0x37]
0000000000491170	tbz	w8, #0x1f, 0x49117c
0000000000491174	ldr	x0, [sp, #0x20]
0000000000491178	bl	0x889280 ; symbol stub for: __ZdlPv
000000000049117c	ldrsb	w8, [sp, #0x1f]
0000000000491180	tbz	w8, #0x1f, 0x491194
0000000000491184	ldr	x0, [sp, #0x8]
0000000000491188	bl	0x889280 ; symbol stub for: __ZdlPv
000000000049118c	tbnz	w21, #0x0, 0x4911f0
0000000000491190	b	0x491234
0000000000491194	cbnz	w21, 0x4911f0
0000000000491198	b	0x491234
000000000049119c	mov	x20, x0
00000000004911a0	ldrsb	w8, [sp, #0x1f]
00000000004911a4	tbz	w8, #0x1f, 0x4911f0
00000000004911a8	ldr	x0, [sp, #0x8]
00000000004911ac	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004911b0	b	0x4911f0
00000000004911b4	mov	x20, x0
00000000004911b8	add	x0, sp, #0x20
00000000004911bc	bl	0x8891fc ; symbol stub for: __ZNSt8bad_castD2Ev
00000000004911c0	b	0x4911c8
00000000004911c4	mov	x20, x0
00000000004911c8	ldrsb	w8, [sp, #0x1f]
00000000004911cc	tbz	w8, #0x1f, 0x491240
00000000004911d0	ldr	x0, [sp, #0x8]
00000000004911d4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004911d8	b	0x491240
00000000004911dc	mov	x20, x0
00000000004911e0	add	x0, sp, #0x20
00000000004911e4	bl	__ZN5boost5uuids6detail20random_provider_base7destroyEv
00000000004911e8	b	0x491240
00000000004911ec	mov	x20, x0
00000000004911f0	mov	x0, x19
00000000004911f4	bl	0x8892ec ; symbol stub for: ___cxa_free_exception
00000000004911f8	b	0x491234
00000000004911fc	mov	x20, x0
0000000000491200	add	x0, x19, #0x8
0000000000491204	bl	__ZN5boost6detail12shared_countD2Ev
0000000000491208	b	0x491234
000000000049120c	mov	x20, x0
0000000000491210	b	0x491234
0000000000491214	mov	x20, x0
0000000000491218	ldrsb	w8, [sp, #0x37]
000000000049121c	tbz	w8, #0x1f, 0x491228
0000000000491220	ldr	x0, [sp, #0x20]
0000000000491224	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000491228	cbz	w23, 0x491234
000000000049122c	mov	x0, x22
0000000000491230	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000491234	add	x8, sp, #0x38
0000000000491238	add	x0, x8, #0x8
000000000049123c	bl	__ZN5boost6detail12shared_countD2Ev
0000000000491240	mov	x0, x20
0000000000491244	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cceMonomerManager::CreateMonomer(cceMonomerIdentifier const&, cceMonomerStatus, std::__1::vector<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::allocator<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>> const*)`

- **符号原名**：`__ZN17cceMonomerManager13CreateMonomerERK20cceMonomerIdentifier16cceMonomerStatusPKNSt3__16vectorINS4_12basic_stringIcNS4_11char_traitsIcEENS4_9allocatorIcEEEENS9_ISB_EEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：173 行

```asm
000000000048fc4c	sub	sp, sp, #0xa0
000000000048fc50	stp	x24, x23, [sp, #0x60]
000000000048fc54	stp	x22, x21, [sp, #0x70]
000000000048fc58	stp	x20, x19, [sp, #0x80]
000000000048fc5c	stp	x29, x30, [sp, #0x90]
000000000048fc60	add	x29, sp, #0x90
000000000048fc64	mov	x22, x3
000000000048fc68	mov	x23, x2
000000000048fc6c	mov	x20, x1
000000000048fc70	mov	x21, x0
000000000048fc74	mov	w0, #0xe8
000000000048fc78	bl	0x889298 ; symbol stub for: __Znwm
000000000048fc7c	mov	x19, x0
000000000048fc80	mov	w24, #0x1
000000000048fc84	mov	w1, #0x1
000000000048fc88	mov	w2, #0x1
000000000048fc8c	bl	__ZN8cceGroupC2Ebb
000000000048fc90	adrp	x8, 1328 ; 0x9bf000
000000000048fc94	add	x8, x8, #0x8f8
000000000048fc98	add	x8, x8, #0x10
000000000048fc9c	stp	x8, xzr, [x19, #0x98]
000000000048fca0	stp	xzr, xzr, [x19, #0xa8]
000000000048fca4	adrp	x8, 1328 ; 0x9bf000
000000000048fca8	add	x8, x8, #0x698
000000000048fcac	add	x8, x8, #0x10
000000000048fcb0	str	x8, [x19]
000000000048fcb4	movi.2d	v0, #0000000000000000
000000000048fcb8	stur	q0, [x19, #0xb8]
000000000048fcbc	stur	q0, [x19, #0xc8]
000000000048fcc0	str	xzr, [x19, #0xd8]
000000000048fcc4	str	w24, [x19, #0xe0]
000000000048fcc8	stp	xzr, xzr, [sp, #0x40]
000000000048fccc	cmp	w23, #0x2
000000000048fcd0	b.ne	0x48fd10
000000000048fcd4	sub	x21, x29, #0x40
000000000048fcd8	sub	x8, x29, #0x40
000000000048fcdc	mov	x0, x20
000000000048fce0	bl	__ZN17cceMonomerManager24MakeEmptyMonomerTemplateERK20cceMonomerIdentifier
000000000048fce4	add	x8, sp, #0x28
000000000048fce8	add	x0, x8, #0x8
000000000048fcec	add	x20, x21, #0x8
000000000048fcf0	ldp	x21, x23, [x29, #-0x40]
000000000048fcf4	stp	xzr, xzr, [x29, #-0x40]
000000000048fcf8	stp	xzr, xzr, [sp, #0x28]
000000000048fcfc	stp	x21, x23, [sp, #0x40]
000000000048fd00	bl	__ZN5boost6detail12shared_countD2Ev
000000000048fd04	mov	x0, x20
000000000048fd08	bl	__ZN5boost6detail12shared_countD2Ev
000000000048fd0c	b	0x48fe24
000000000048fd10	mov	x0, x20
000000000048fd14	bl	__ZNK20cceMonomerIdentifier12GetNamespaceEv
000000000048fd18	ldrb	w8, [x0, #0x17]
000000000048fd1c	sxtb	w9, w8
000000000048fd20	ldr	x10, [x0, #0x8]
000000000048fd24	cmp	w9, #0x0
000000000048fd28	csel	x8, x10, x8, lt
000000000048fd2c	cbz	x8, 0x48fda4
000000000048fd30	stp	xzr, xzr, [sp, #0x28]
000000000048fd34	str	xzr, [sp, #0x38]
000000000048fd38	mov	x0, x20
000000000048fd3c	bl	__ZNK20cceMonomerIdentifier12GetNamespaceEv
000000000048fd40	mov	x1, x0
000000000048fd44	add	x0, sp, #0x28
000000000048fd48	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE21__push_back_slow_pathIRKS6_EEvOT_
000000000048fd4c	add	x22, sp, #0x18
000000000048fd50	add	x24, sp, #0x28
000000000048fd54	add	x8, sp, #0x18
000000000048fd58	add	x2, sp, #0x28
000000000048fd5c	mov	x0, x21
000000000048fd60	mov	x1, x20
000000000048fd64	bl	__ZNK17cceMonomerManager18GetMonomerTemplateERK20cceMonomerIdentifierPKNSt3__16vectorINS3_12basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEENS8_ISA_EEEE
000000000048fd68	sub	x8, x29, #0x40
000000000048fd6c	add	x0, x8, #0x8
000000000048fd70	add	x22, x22, #0x8
000000000048fd74	ldp	x21, x23, [sp, #0x18]
000000000048fd78	stp	xzr, xzr, [sp, #0x18]
000000000048fd7c	stp	xzr, xzr, [x29, #-0x40]
000000000048fd80	stp	x21, x23, [sp, #0x40]
000000000048fd84	bl	__ZN5boost6detail12shared_countD2Ev
000000000048fd88	mov	x0, x22
000000000048fd8c	bl	__ZN5boost6detail12shared_countD2Ev
000000000048fd90	stur	x24, [x29, #-0x40]
000000000048fd94	sub	x0, x29, #0x40
000000000048fd98	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
000000000048fd9c	cbnz	x21, 0x48fe24
000000000048fda0	b	0x48fde8
000000000048fda4	sub	x23, x29, #0x40
000000000048fda8	sub	x8, x29, #0x40
000000000048fdac	mov	x0, x21
000000000048fdb0	mov	x1, x20
000000000048fdb4	mov	x2, x22
000000000048fdb8	bl	__ZNK17cceMonomerManager18GetMonomerTemplateERK20cceMonomerIdentifierPKNSt3__16vectorINS3_12basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEENS8_ISA_EEEE
000000000048fdbc	add	x8, sp, #0x28
000000000048fdc0	add	x0, x8, #0x8
000000000048fdc4	add	x22, x23, #0x8
000000000048fdc8	ldp	x21, x23, [x29, #-0x40]
000000000048fdcc	stp	xzr, xzr, [x29, #-0x40]
000000000048fdd0	stp	xzr, xzr, [sp, #0x28]
000000000048fdd4	stp	x21, x23, [sp, #0x40]
000000000048fdd8	bl	__ZN5boost6detail12shared_countD2Ev
000000000048fddc	mov	x0, x22
000000000048fde0	bl	__ZN5boost6detail12shared_countD2Ev
000000000048fde4	cbnz	x21, 0x48fe24
000000000048fde8	sub	x21, x29, #0x40
000000000048fdec	sub	x8, x29, #0x40
000000000048fdf0	mov	x0, x20
000000000048fdf4	bl	__ZN17cceMonomerManager24MakeEmptyMonomerTemplateERK20cceMonomerIdentifier
000000000048fdf8	add	x8, sp, #0x28
000000000048fdfc	add	x0, x8, #0x8
000000000048fe00	add	x20, x21, #0x8
000000000048fe04	ldp	x21, x22, [x29, #-0x40]
000000000048fe08	stp	xzr, xzr, [x29, #-0x40]
000000000048fe0c	stp	x21, x22, [sp, #0x40]
000000000048fe10	stp	xzr, x23, [sp, #0x28]
000000000048fe14	bl	__ZN5boost6detail12shared_countD2Ev
000000000048fe18	mov	x0, x20
000000000048fe1c	bl	__ZN5boost6detail12shared_countD2Ev
000000000048fe20	mov	x23, x22
000000000048fe24	add	x8, sp, #0x8
000000000048fe28	add	x22, x8, #0x8
000000000048fe2c	stp	x21, x23, [sp, #0x8]
000000000048fe30	cbz	x23, 0x48fe40
000000000048fe34	add	x8, x23, #0x8
000000000048fe38	mov	w9, #0x1
000000000048fe3c	ldadd	w9, w8, [x8]
000000000048fe40	add	x1, sp, #0x8
000000000048fe44	mov	x0, x19
000000000048fe48	bl	__ZN10cceMonomer18SetMonomerTemplateEN5boost10shared_ptrIK18cceMonomerTemplateEE
000000000048fe4c	mov	x0, x22
000000000048fe50	bl	__ZN5boost6detail12shared_countD2Ev
000000000048fe54	mov	x0, x21
000000000048fe58	bl	__ZNK18cceMonomerTemplate9GetSymbolEv
000000000048fe5c	mov	x1, x0
000000000048fe60	add	x0, x19, #0x8
000000000048fe64	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
000000000048fe68	add	x8, sp, #0x40
000000000048fe6c	add	x0, x8, #0x8
000000000048fe70	bl	__ZN5boost6detail12shared_countD2Ev
000000000048fe74	mov	x0, x19
000000000048fe78	ldp	x29, x30, [sp, #0x90]
000000000048fe7c	ldp	x20, x19, [sp, #0x80]
000000000048fe80	ldp	x22, x21, [sp, #0x70]
000000000048fe84	ldp	x24, x23, [sp, #0x60]
000000000048fe88	add	sp, sp, #0xa0
000000000048fe8c	ret
000000000048fe90	b	0x48fed8
000000000048fe94	b	0x48fed8
000000000048fe98	b	0x48fea0
000000000048fe9c	b	0x48fed8
000000000048fea0	mov	x20, x0
000000000048fea4	add	x8, sp, #0x28
000000000048fea8	stur	x8, [x29, #-0x40]
000000000048feac	sub	x0, x29, #0x40
000000000048feb0	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
000000000048feb4	b	0x48fedc
000000000048feb8	mov	x20, x0
000000000048febc	mov	x0, x22
000000000048fec0	bl	__ZN5boost6detail12shared_countD2Ev
000000000048fec4	b	0x48fedc
000000000048fec8	mov	x20, x0
000000000048fecc	mov	x0, x19
000000000048fed0	bl	0x889280 ; symbol stub for: __ZdlPv
000000000048fed4	b	0x48fef8
000000000048fed8	mov	x20, x0
000000000048fedc	add	x8, sp, #0x40
000000000048fee0	add	x0, x8, #0x8
000000000048fee4	bl	__ZN5boost6detail12shared_countD2Ev
000000000048fee8	ldr	x8, [x19]
000000000048feec	ldr	x8, [x8, #0x8]
000000000048fef0	mov	x0, x19
000000000048fef4	blr	x8
000000000048fef8	mov	x0, x20
000000000048fefc	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cceMonomerManager::FilterMonomers(cceMonomerANDQuery&, bool, std::__1::vector<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::allocator<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>> const*, cceFilterMode) const`

- **符号原名**：`__ZNK17cceMonomerManager14FilterMonomersER18cceMonomerANDQuerybPKNSt3__16vectorINS2_12basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEENS7_IS9_EEEE13cceFilterMode`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：163 行

```asm
000000000048f4d0	sub	sp, sp, #0x90
000000000048f4d4	stp	x26, x25, [sp, #0x40]
000000000048f4d8	stp	x24, x23, [sp, #0x50]
000000000048f4dc	stp	x22, x21, [sp, #0x60]
000000000048f4e0	stp	x20, x19, [sp, #0x70]
000000000048f4e4	stp	x29, x30, [sp, #0x80]
000000000048f4e8	add	x29, sp, #0x80
000000000048f4ec	mov	x22, x4
000000000048f4f0	mov	x24, x3
000000000048f4f4	mov	x20, x2
000000000048f4f8	mov	x21, x1
000000000048f4fc	mov	x23, x0
000000000048f500	mov	x19, x8
000000000048f504	stp	xzr, xzr, [x8]
000000000048f508	str	xzr, [x8, #0x10]
000000000048f50c	add	x8, sp, #0x18
000000000048f510	add	x0, x8, #0x8
000000000048f514	ldp	x25, x8, [x1, #0x60]
000000000048f518	stp	x25, x8, [sp, #0x18]
000000000048f51c	cbz	x8, 0x48f52c
000000000048f520	add	x8, x8, #0x8
000000000048f524	mov	w9, #0x1
000000000048f528	ldadd	w9, w8, [x8]
000000000048f52c	bl	__ZN5boost6detail12shared_countD2Ev
000000000048f530	cbz	x25, 0x48f5b4
000000000048f534	stp	xzr, xzr, [sp, #0x18]
000000000048f538	stp	xzr, xzr, [sp]
000000000048f53c	add	x8, sp, #0x30
000000000048f540	add	x25, x8, #0x8
000000000048f544	ldp	x9, x8, [x21, #0x60]
000000000048f548	stp	x9, x8, [sp, #0x30]
000000000048f54c	cbz	x8, 0x48f55c
000000000048f550	add	x8, x8, #0x8
000000000048f554	mov	w9, #0x1
000000000048f558	ldadd	w9, w8, [x8]
000000000048f55c	add	x0, sp, #0x30
000000000048f560	add	x3, sp, #0x18
000000000048f564	mov	x4, sp
000000000048f568	mov	w1, #0x1
000000000048f56c	mov	w2, #0x0
000000000048f570	bl	__ZN18cceMonomerTemplate34GenerateScreenAndAbasSearchObjectsERKN5boost10shared_ptrIK11CDXDocumentEEbbRNS1_IK8ccScreenEERNS1_I11ccAbasQueryEE
000000000048f574	mov	x26, x0
000000000048f578	mov	x0, x25
000000000048f57c	bl	__ZN5boost6detail12shared_countD2Ev
000000000048f580	tbz	w26, #0x0, 0x48f5f0
000000000048f584	add	x1, sp, #0x18
000000000048f588	mov	x0, x21
000000000048f58c	bl	__ZN18cceMonomerANDQuery27SetMolRxnSubstructureScreenERKN5boost10shared_ptrIK8ccScreenEE
000000000048f590	mov	x25, sp
000000000048f594	mov	x1, sp
000000000048f598	mov	x0, x21
000000000048f59c	bl	__ZN18cceMonomerANDQuery30SetMolRxnSubstructureAbasQueryERKN5boost10shared_ptrI11ccAbasQueryEE
000000000048f5a0	add	x0, x25, #0x8
000000000048f5a4	bl	__ZN5boost6detail12shared_countD2Ev
000000000048f5a8	add	x8, sp, #0x18
000000000048f5ac	add	x0, x8, #0x8
000000000048f5b0	bl	__ZN5boost6detail12shared_countD2Ev
000000000048f5b4	stp	xzr, xzr, [sp, #0x18]
000000000048f5b8	str	xzr, [sp, #0x28]
000000000048f5bc	cbz	x24, 0x48f60c
000000000048f5c0	mov	x25, sp
000000000048f5c4	mov	x8, sp
000000000048f5c8	mov	x0, x23
000000000048f5cc	mov	x1, x24
000000000048f5d0	bl	__ZNK17cceMonomerManager19GetLibrariesByNamesERKNSt3__16vectorINS0_12basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEENS5_IS7_EEEE
000000000048f5d4	add	x0, sp, #0x18
000000000048f5d8	bl	__ZNSt3__16vectorIN5boost10shared_ptrI17cceMonomerLibraryEENS_9allocatorIS4_EEE13__vdeallocateEv
000000000048f5dc	ldr	q0, [sp]
000000000048f5e0	stur	q0, [sp, #0x18]
000000000048f5e4	ldr	x8, [sp, #0x10]
000000000048f5e8	stp	x8, x25, [sp, #0x28]
000000000048f5ec	b	0x48f634
000000000048f5f0	mov	x8, sp
000000000048f5f4	add	x0, x8, #0x8
000000000048f5f8	bl	__ZN5boost6detail12shared_countD2Ev
000000000048f5fc	add	x8, sp, #0x18
000000000048f600	add	x0, x8, #0x8
000000000048f604	bl	__ZN5boost6detail12shared_countD2Ev
000000000048f608	b	0x48f6c4
000000000048f60c	mov	x24, sp
000000000048f610	mov	x8, sp
000000000048f614	mov	x0, x23
000000000048f618	bl	__ZNK17cceMonomerManager25GetSharedMonomerLibrariesEv
000000000048f61c	add	x0, sp, #0x18
000000000048f620	bl	__ZNSt3__16vectorIN5boost10shared_ptrI17cceMonomerLibraryEENS_9allocatorIS4_EEE13__vdeallocateEv
000000000048f624	ldr	q0, [sp]
000000000048f628	stur	q0, [sp, #0x18]
000000000048f62c	ldr	x8, [sp, #0x10]
000000000048f630	stp	x8, x24, [sp, #0x28]
000000000048f634	stp	xzr, xzr, [sp]
000000000048f638	str	xzr, [sp, #0x10]
000000000048f63c	add	x0, sp, #0x30
000000000048f640	bl	__ZNSt3__16vectorIN5boost10shared_ptrI17cceMonomerLibraryEENS_9allocatorIS4_EEE16__destroy_vectorclB8ue170006Ev
000000000048f644	ldp	x23, x24, [sp, #0x18]
000000000048f648	cmp	x23, x24
000000000048f64c	b.eq	0x48f698
000000000048f650	mov	x25, sp
000000000048f654	ldr	x0, [x23]
000000000048f658	mov	x8, sp
000000000048f65c	mov	x1, x21
000000000048f660	mov	x2, x20
000000000048f664	bl	__ZNK17cceMonomerLibrary14FilterMonomersERK18cceMonomerANDQueryb
000000000048f668	ldr	x1, [x19, #0x8]
000000000048f66c	ldp	x2, x3, [sp]
000000000048f670	sub	x8, x3, x2
000000000048f674	asr	x4, x8, #4
000000000048f678	mov	x0, x19
000000000048f67c	bl	__ZNSt3__16vectorIN5boost10shared_ptrI18cceMonomerTemplateEENS_9allocatorIS4_EEE18__insert_with_sizeB8ue170006INS_11__wrap_iterIPKS4_EESC_EENS9_IPS4_EESC_T_T0_l
000000000048f680	str	x25, [sp, #0x30]
000000000048f684	add	x0, sp, #0x30
000000000048f688	bl	__ZNSt3__16vectorIN5boost10shared_ptrI18cceMonomerTemplateEENS_9allocatorIS4_EEE16__destroy_vectorclB8ue170006Ev
000000000048f68c	add	x23, x23, #0x10
000000000048f690	cmp	x23, x24
000000000048f694	b.ne	0x48f654
000000000048f698	cmp	w22, #0x2
000000000048f69c	b.ne	0x48f6b4
000000000048f6a0	add	x1, x21, #0x18
000000000048f6a4	add	x2, x21, #0x30
000000000048f6a8	mov	x0, x19
000000000048f6ac	mov	x3, x20
000000000048f6b0	bl	__ZN12_GLOBAL__N_146SortMonomerCollectionByDistanceToStartOfStringERNSt3__16vectorIN5boost10shared_ptrI18cceMonomerTemplateEENS0_9allocatorIS5_EEEERKNS0_12basic_stringIcNS0_11char_traitsIcEENS6_IcEEEESG_b
000000000048f6b4	add	x8, sp, #0x18
000000000048f6b8	str	x8, [sp]
000000000048f6bc	mov	x0, sp
000000000048f6c0	bl	__ZNSt3__16vectorIN5boost10shared_ptrI17cceMonomerLibraryEENS_9allocatorIS4_EEE16__destroy_vectorclB8ue170006Ev
000000000048f6c4	ldp	x29, x30, [sp, #0x80]
000000000048f6c8	ldp	x20, x19, [sp, #0x70]
000000000048f6cc	ldp	x22, x21, [sp, #0x60]
000000000048f6d0	ldp	x24, x23, [sp, #0x50]
000000000048f6d4	ldp	x26, x25, [sp, #0x40]
000000000048f6d8	add	sp, sp, #0x90
000000000048f6dc	ret
000000000048f6e0	b	0x48f734
000000000048f6e4	b	0x48f734
000000000048f6e8	b	0x48f734
000000000048f6ec	mov	x20, x0
000000000048f6f0	b	0x48f700
000000000048f6f4	mov	x20, x0
000000000048f6f8	mov	x0, x25
000000000048f6fc	bl	__ZN5boost6detail12shared_countD2Ev
000000000048f700	mov	x8, sp
000000000048f704	add	x0, x8, #0x8
000000000048f708	bl	__ZN5boost6detail12shared_countD2Ev
000000000048f70c	add	x8, sp, #0x18
000000000048f710	add	x0, x8, #0x8
000000000048f714	bl	__ZN5boost6detail12shared_countD2Ev
000000000048f718	b	0x48f748
000000000048f71c	mov	x20, x0
000000000048f720	mov	x8, sp
000000000048f724	str	x8, [sp, #0x30]
000000000048f728	add	x0, sp, #0x30
000000000048f72c	bl	__ZNSt3__16vectorIN5boost10shared_ptrI18cceMonomerTemplateEENS_9allocatorIS4_EEE16__destroy_vectorclB8ue170006Ev
000000000048f730	b	0x48f738
000000000048f734	mov	x20, x0
000000000048f738	add	x8, sp, #0x18
000000000048f73c	str	x8, [sp]
000000000048f740	mov	x0, sp
000000000048f744	bl	__ZNSt3__16vectorIN5boost10shared_ptrI17cceMonomerLibraryEENS_9allocatorIS4_EEE16__destroy_vectorclB8ue170006Ev
000000000048f748	str	x19, [sp, #0x18]
000000000048f74c	add	x0, sp, #0x18
000000000048f750	bl	__ZNSt3__16vectorIN5boost10shared_ptrI18cceMonomerTemplateEENS_9allocatorIS4_EEE16__destroy_vectorclB8ue170006Ev
000000000048f754	mov	x0, x20
000000000048f758	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cceMonomerManager::GetMonomerTemplate(cceMonomerIdentifier const&, std::__1::vector<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::allocator<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>> const*) const`

- **符号原名**：`__ZNK17cceMonomerManager18GetMonomerTemplateERK20cceMonomerIdentifierPKNSt3__16vectorINS3_12basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEENS8_ISA_EEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：151 行

```asm
000000000048efb8	sub	sp, sp, #0xa0
000000000048efbc	stp	x26, x25, [sp, #0x50]
000000000048efc0	stp	x24, x23, [sp, #0x60]
000000000048efc4	stp	x22, x21, [sp, #0x70]
000000000048efc8	stp	x20, x19, [sp, #0x80]
000000000048efcc	stp	x29, x30, [sp, #0x90]
000000000048efd0	add	x29, sp, #0x90
000000000048efd4	mov	x20, x1
000000000048efd8	mov	x21, x0
000000000048efdc	mov	x19, x8
000000000048efe0	stp	xzr, xzr, [sp, #0x40]
000000000048efe4	stp	xzr, xzr, [sp, #0x28]
000000000048efe8	str	xzr, [sp, #0x38]
000000000048efec	cbz	x2, 0x48f074
000000000048eff0	ldp	x22, x24, [x2]
000000000048eff4	cmp	x22, x24
000000000048eff8	b.eq	0x48f0b0
000000000048effc	add	x8, sp, #0x10
000000000048f000	add	x23, x8, #0x8
000000000048f004	mov	w25, #0x1
000000000048f008	add	x8, sp, #0x10
000000000048f00c	mov	x0, x21
000000000048f010	mov	x1, x22
000000000048f014	bl	__ZNK17cceMonomerManager10GetLibraryERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000048f018	ldr	x9, [sp, #0x10]
000000000048f01c	cbz	x9, 0x48f05c
000000000048f020	ldp	x8, x10, [sp, #0x30]
000000000048f024	cmp	x8, x10
000000000048f028	b.eq	0x48f050
000000000048f02c	str	x9, [x8]
000000000048f030	ldr	x9, [sp, #0x18]
000000000048f034	str	x9, [x8, #0x8]
000000000048f038	cbz	x9, 0x48f044
000000000048f03c	add	x9, x9, #0x8
000000000048f040	ldadd	w25, w9, [x9]
000000000048f044	add	x8, x8, #0x10
000000000048f048	str	x8, [sp, #0x30]
000000000048f04c	b	0x48f05c
000000000048f050	add	x0, sp, #0x28
000000000048f054	add	x1, sp, #0x10
000000000048f058	bl	__ZNSt3__16vectorIN5boost10shared_ptrI17cceMonomerLibraryEENS_9allocatorIS4_EEE21__push_back_slow_pathIRKS4_EEvOT_
000000000048f05c	mov	x0, x23
000000000048f060	bl	__ZN5boost6detail12shared_countD2Ev
000000000048f064	add	x22, x22, #0x18
000000000048f068	cmp	x22, x24
000000000048f06c	b.ne	0x48f008
000000000048f070	b	0x48f0b0
000000000048f074	add	x22, sp, #0x10
000000000048f078	add	x8, sp, #0x10
000000000048f07c	mov	x0, x21
000000000048f080	bl	__ZNK17cceMonomerManager26GetOrderedMonomerLibrariesEv
000000000048f084	add	x0, sp, #0x28
000000000048f088	bl	__ZNSt3__16vectorIN5boost10shared_ptrI17cceMonomerLibraryEENS_9allocatorIS4_EEE13__vdeallocateEv
000000000048f08c	ldr	q0, [sp, #0x10]
000000000048f090	stur	q0, [sp, #0x28]
000000000048f094	ldr	x8, [sp, #0x20]
000000000048f098	str	x8, [sp, #0x38]
000000000048f09c	stp	xzr, xzr, [sp, #0x10]
000000000048f0a0	str	xzr, [sp, #0x20]
000000000048f0a4	str	x22, [sp]
000000000048f0a8	mov	x0, sp
000000000048f0ac	bl	__ZNSt3__16vectorIN5boost10shared_ptrI17cceMonomerLibraryEENS_9allocatorIS4_EEE16__destroy_vectorclB8ue170006Ev
000000000048f0b0	ldp	x24, x25, [sp, #0x28]
000000000048f0b4	cmp	x24, x25
000000000048f0b8	b.eq	0x48f118
000000000048f0bc	add	x8, sp, #0x10
000000000048f0c0	add	x21, x8, #0x8
000000000048f0c4	mov	x8, sp
000000000048f0c8	add	x22, x8, #0x8
000000000048f0cc	ldr	x0, [x24]
000000000048f0d0	mov	x8, sp
000000000048f0d4	mov	x1, x20
000000000048f0d8	mov	w2, #0x0
000000000048f0dc	bl	__ZNK17cceMonomerLibrary10GetMonomerERK20cceMonomerIdentifierNS_15DeprecationModeE
000000000048f0e0	ldp	x23, x8, [sp]
000000000048f0e4	stp	xzr, xzr, [sp]
000000000048f0e8	ldp	x9, x10, [sp, #0x40]
000000000048f0ec	stp	x23, x8, [sp, #0x40]
000000000048f0f0	stp	x9, x10, [sp, #0x10]
000000000048f0f4	mov	x0, x21
000000000048f0f8	bl	__ZN5boost6detail12shared_countD2Ev
000000000048f0fc	mov	x0, x22
000000000048f100	bl	__ZN5boost6detail12shared_countD2Ev
000000000048f104	cbnz	x23, 0x48f188
000000000048f108	add	x24, x24, #0x10
000000000048f10c	cmp	x24, x25
000000000048f110	b.ne	0x48f0cc
000000000048f114	b	0x48f120
000000000048f118	ldr	x23, [sp, #0x40]
000000000048f11c	cbnz	x23, 0x48f188
000000000048f120	ldp	x24, x25, [sp, #0x28]
000000000048f124	cmp	x24, x25
000000000048f128	b.eq	0x48f184
000000000048f12c	add	x8, sp, #0x10
000000000048f130	add	x21, x8, #0x8
000000000048f134	mov	x8, sp
000000000048f138	add	x22, x8, #0x8
000000000048f13c	ldr	x0, [x24]
000000000048f140	mov	x8, sp
000000000048f144	mov	x1, x20
000000000048f148	mov	w2, #0x1
000000000048f14c	bl	__ZNK17cceMonomerLibrary10GetMonomerERK20cceMonomerIdentifierNS_15DeprecationModeE
000000000048f150	ldp	x23, x8, [sp]
000000000048f154	stp	xzr, xzr, [sp]
000000000048f158	ldr	x9, [sp, #0x48]
000000000048f15c	stp	x23, x8, [sp, #0x40]
000000000048f160	stp	xzr, x9, [sp, #0x10]
000000000048f164	mov	x0, x21
000000000048f168	bl	__ZN5boost6detail12shared_countD2Ev
000000000048f16c	mov	x0, x22
000000000048f170	bl	__ZN5boost6detail12shared_countD2Ev
000000000048f174	cbnz	x23, 0x48f188
000000000048f178	add	x24, x24, #0x10
000000000048f17c	cmp	x24, x25
000000000048f180	b.ne	0x48f13c
000000000048f184	mov	x23, #0x0
000000000048f188	add	x8, sp, #0x40
000000000048f18c	ldr	x9, [sp, #0x48]
000000000048f190	add	x20, x8, #0x8
000000000048f194	stp	x23, x9, [x19]
000000000048f198	stp	xzr, xzr, [sp, #0x40]
000000000048f19c	add	x8, sp, #0x28
000000000048f1a0	str	x8, [sp, #0x10]
000000000048f1a4	add	x0, sp, #0x10
000000000048f1a8	bl	__ZNSt3__16vectorIN5boost10shared_ptrI17cceMonomerLibraryEENS_9allocatorIS4_EEE16__destroy_vectorclB8ue170006Ev
000000000048f1ac	mov	x0, x20
000000000048f1b0	bl	__ZN5boost6detail12shared_countD2Ev
000000000048f1b4	ldp	x29, x30, [sp, #0x90]
000000000048f1b8	ldp	x20, x19, [sp, #0x80]
000000000048f1bc	ldp	x22, x21, [sp, #0x70]
000000000048f1c0	ldp	x24, x23, [sp, #0x60]
000000000048f1c4	ldp	x26, x25, [sp, #0x50]
000000000048f1c8	add	sp, sp, #0xa0
000000000048f1cc	ret
000000000048f1d0	b	0x48f1ec
000000000048f1d4	mov	x19, x0
000000000048f1d8	mov	x0, x23
000000000048f1dc	bl	__ZN5boost6detail12shared_countD2Ev
000000000048f1e0	b	0x48f1f0
000000000048f1e4	b	0x48f1ec
000000000048f1e8	b	0x48f1ec
000000000048f1ec	mov	x19, x0
000000000048f1f0	add	x8, sp, #0x28
000000000048f1f4	str	x8, [sp, #0x10]
000000000048f1f8	add	x0, sp, #0x10
000000000048f1fc	bl	__ZNSt3__16vectorIN5boost10shared_ptrI17cceMonomerLibraryEENS_9allocatorIS4_EEE16__destroy_vectorclB8ue170006Ev
000000000048f200	add	x8, sp, #0x40
000000000048f204	add	x0, x8, #0x8
000000000048f208	bl	__ZN5boost6detail12shared_countD2Ev
000000000048f20c	mov	x0, x19
000000000048f210	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cceMonomerManager::CreateMonomer(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN17cceMonomerManager13CreateMonomerERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：145 行

```asm
000000000048ff00	sub	sp, sp, #0x60
000000000048ff04	stp	x22, x21, [sp, #0x30]
000000000048ff08	stp	x20, x19, [sp, #0x40]
000000000048ff0c	stp	x29, x30, [sp, #0x50]
000000000048ff10	add	x29, sp, #0x50
000000000048ff14	mov	x20, x0
000000000048ff18	mov	w1, #0x10
000000000048ff1c	mov	x2, #0x0
000000000048ff20	mov	x3, #0x0
000000000048ff24	mov	x4, #0x0
000000000048ff28	bl	__Z13ccSmilesToMolRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEjPiS8_PP5ccErr
000000000048ff2c	cbz	x0, 0x490090
000000000048ff30	adrp	x1, 1331 ; 0x9c2000
000000000048ff34	add	x1, x1, #0x98
000000000048ff38	adrp	x2, 1350 ; 0x9d5000
000000000048ff3c	add	x2, x2, #0xc68
000000000048ff40	mov	x3, #0x0
000000000048ff44	bl	0x889340 ; symbol stub for: ___dynamic_cast
000000000048ff48	cbz	x0, 0x490090
000000000048ff4c	mov	x19, x0
000000000048ff50	movi	d0, #0000000000000000
000000000048ff54	mov	w1, #0x600
000000000048ff58	mov	x2, #0x0
000000000048ff5c	mov	x3, #0x0
000000000048ff60	mov	x4, #0x0
000000000048ff64	mov	x5, #0x0
000000000048ff68	mov	x6, #0x0
000000000048ff6c	bl	__Z11SDG_CleanUpP10ccMoleculejPK5ccSetS3_dP9SdgStylesP14csTimeout_BaseP12sdgException
000000000048ff70	mov	w0, #0x1e8
000000000048ff74	bl	0x889298 ; symbol stub for: __Znwm
000000000048ff78	mov	x21, x0
000000000048ff7c	bl	__ZN18cceMonomerTemplateC1Ev
000000000048ff80	add	x0, sp, #0x20
000000000048ff84	mov	x1, x21
000000000048ff88	bl	__ZN5boost10shared_ptrI18cceMonomerTemplateEC2IS1_EEPT_
000000000048ff8c	ldr	x0, [sp, #0x20]
000000000048ff90	mov	x1, x20
000000000048ff94	bl	__ZN18cceMonomerTemplate11SetFullNameERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000048ff98	mov	x0, x19
000000000048ff9c	mov	x1, #0x0
000000000048ffa0	mov	x2, #0x0
000000000048ffa4	mov	x3, #0x0
000000000048ffa8	mov	w4, #0x0
000000000048ffac	mov	w5, #0x0
000000000048ffb0	mov	x6, #0x0
000000000048ffb4	mov	x7, #0x0
000000000048ffb8	bl	__Z15CcMoleculeToCdxRK20ccMoleculeOrReactionPKcPNSt3__13mapIPK10ccMoleculeNS4_6vectorIiNS4_9allocatorIiEEEENS4_4lessIS8_EENSA_INS4_4pairIKS8_SC_EEEEEESK_jbPK8ccRect2DPK17ccDrawingSettings
000000000048ffbc	mov	x1, x0
000000000048ffc0	add	x0, sp, #0x10
000000000048ffc4	bl	__ZN5boost10shared_ptrI11CDXDocumentEC2IS1_EEPT_
000000000048ffc8	ldr	x1, [sp, #0x10]
000000000048ffcc	cbz	x1, 0x48ffd8
000000000048ffd0	ldr	x0, [sp, #0x20]
000000000048ffd4	bl	__ZN18cceMonomerTemplate12SetStructureERK11CDXDocument
000000000048ffd8	mov	w0, #0xe8
000000000048ffdc	bl	0x889298 ; symbol stub for: __Znwm
000000000048ffe0	mov	x20, x0
000000000048ffe4	mov	w21, #0x1
000000000048ffe8	mov	w1, #0x1
000000000048ffec	mov	w2, #0x1
000000000048fff0	bl	__ZN8cceGroupC2Ebb
000000000048fff4	adrp	x8, 1328 ; 0x9bf000
000000000048fff8	add	x8, x8, #0x8f8
000000000048fffc	add	x8, x8, #0x10
0000000000490000	stp	x8, xzr, [x20, #0x98]
0000000000490004	stp	xzr, xzr, [x20, #0xa8]
0000000000490008	adrp	x8, 1327 ; 0x9bf000
000000000049000c	add	x8, x8, #0x698
0000000000490010	add	x8, x8, #0x10
0000000000490014	str	x8, [x20]
0000000000490018	movi.2d	v0, #0000000000000000
000000000049001c	stur	q0, [x20, #0xb8]
0000000000490020	stur	q0, [x20, #0xc8]
0000000000490024	str	xzr, [x20, #0xd8]
0000000000490028	str	w21, [x20, #0xe0]
000000000049002c	mov	x8, sp
0000000000490030	add	x21, x8, #0x8
0000000000490034	ldp	x9, x8, [sp, #0x20]
0000000000490038	stp	x9, x8, [sp]
000000000049003c	cbz	x8, 0x49004c
0000000000490040	add	x8, x8, #0x8
0000000000490044	mov	w9, #0x1
0000000000490048	ldadd	w9, w8, [x8]
000000000049004c	mov	x1, sp
0000000000490050	mov	x0, x20
0000000000490054	bl	__ZN10cceMonomer18SetMonomerTemplateEN5boost10shared_ptrIK18cceMonomerTemplateEE
0000000000490058	add	x8, sp, #0x20
000000000049005c	add	x22, x8, #0x8
0000000000490060	mov	x0, x21
0000000000490064	bl	__ZN5boost6detail12shared_countD2Ev
0000000000490068	add	x8, sp, #0x10
000000000049006c	add	x0, x8, #0x8
0000000000490070	bl	__ZN5boost6detail12shared_countD2Ev
0000000000490074	mov	x0, x22
0000000000490078	bl	__ZN5boost6detail12shared_countD2Ev
000000000049007c	ldr	x8, [x19]
0000000000490080	ldr	x8, [x8, #0x8]
0000000000490084	mov	x0, x19
0000000000490088	blr	x8
000000000049008c	b	0x490094
0000000000490090	mov	x20, #0x0
0000000000490094	mov	x0, x20
0000000000490098	ldp	x29, x30, [sp, #0x50]
000000000049009c	ldp	x20, x19, [sp, #0x40]
00000000004900a0	ldp	x22, x21, [sp, #0x30]
00000000004900a4	add	sp, sp, #0x60
00000000004900a8	ret
00000000004900ac	b	0x4900e4
00000000004900b0	mov	x8, x21
00000000004900b4	mov	x21, x0
00000000004900b8	mov	x0, x8
00000000004900bc	bl	__ZN5boost6detail12shared_countD2Ev
00000000004900c0	ldr	x8, [x20]
00000000004900c4	ldr	x8, [x8, #0x8]
00000000004900c8	mov	x0, x20
00000000004900cc	blr	x8
00000000004900d0	b	0x4900e8
00000000004900d4	mov	x21, x0
00000000004900d8	mov	x0, x20
00000000004900dc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004900e0	b	0x4900e8
00000000004900e4	mov	x21, x0
00000000004900e8	add	x8, sp, #0x10
00000000004900ec	add	x0, x8, #0x8
00000000004900f0	bl	__ZN5boost6detail12shared_countD2Ev
00000000004900f4	b	0x490118
00000000004900f8	b	0x490114
00000000004900fc	mov	x1, x21
0000000000490100	mov	x21, x0
0000000000490104	mov	x0, x1
0000000000490108	bl	0x889280 ; symbol stub for: __ZdlPv
000000000049010c	b	0x49012c
0000000000490110	b	0x490128
0000000000490114	mov	x21, x0
0000000000490118	add	x8, sp, #0x20
000000000049011c	add	x0, x8, #0x8
0000000000490120	bl	__ZN5boost6detail12shared_countD2Ev
0000000000490124	b	0x49012c
0000000000490128	mov	x21, x0
000000000049012c	ldr	x8, [x19]
0000000000490130	ldr	x8, [x8, #0x8]
0000000000490134	mov	x0, x19
0000000000490138	blr	x8
000000000049013c	mov	x0, x21
0000000000490140	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cceMonomerManager::FindTemplateMatchingTemplate(cceMonomerTemplate const&, std::__1::vector<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::allocator<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>> const*) const`

- **符号原名**：`__ZNK17cceMonomerManager28FindTemplateMatchingTemplateERK18cceMonomerTemplatePKNSt3__16vectorINS3_12basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEENS8_ISA_EEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：131 行

```asm
000000000048f2c4	sub	sp, sp, #0x140
000000000048f2c8	stp	x28, x27, [sp, #0x100]
000000000048f2cc	stp	x22, x21, [sp, #0x110]
000000000048f2d0	stp	x20, x19, [sp, #0x120]
000000000048f2d4	stp	x29, x30, [sp, #0x130]
000000000048f2d8	add	x29, sp, #0x130
000000000048f2dc	mov	x21, x2
000000000048f2e0	mov	x20, x1
000000000048f2e4	mov	x22, x0
000000000048f2e8	mov	x19, x8
000000000048f2ec	add	x0, sp, #0x50
000000000048f2f0	bl	__ZN18cceMonomerANDQueryC1Ev
000000000048f2f4	adrp	x8, 1228 ; 0x95b000
000000000048f2f8	ldr	d0, [x8, #0xc60]
000000000048f2fc	str	d0, [sp, #0x50]
000000000048f300	mov	x0, x20
000000000048f304	bl	__ZNK18cceMonomerTemplate14GetPolymerTypeEv
000000000048f308	str	w0, [sp, #0x58]
000000000048f30c	mov	x0, x20
000000000048f310	bl	__ZNK18cceMonomerTemplate14GetMonomerTypeEv
000000000048f314	str	w0, [sp, #0x5c]
000000000048f318	mov	x0, x20
000000000048f31c	bl	__ZNK18cceMonomerTemplate9GetSymbolEv
000000000048f320	mov	x1, x0
000000000048f324	add	x8, sp, #0x50
000000000048f328	add	x0, x8, #0x18
000000000048f32c	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
000000000048f330	add	x8, sp, #0x38
000000000048f334	add	x1, sp, #0x50
000000000048f338	mov	x0, x22
000000000048f33c	mov	w2, #0x1
000000000048f340	mov	x3, x21
000000000048f344	mov	w4, #0x0
000000000048f348	bl	__ZNK17cceMonomerManager14FilterMonomersER18cceMonomerANDQuerybPKNSt3__16vectorINS2_12basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEENS7_IS9_EEEE13cceFilterMode
000000000048f34c	ldp	x8, x9, [sp, #0x38]
000000000048f350	cmp	x8, x9
000000000048f354	b.eq	0x48f388
000000000048f358	mov	x0, x20
000000000048f35c	bl	__ZNK18cceMonomerTemplate14GetPolymerTypeEv
000000000048f360	cmp	w0, #0x20
000000000048f364	b.ne	0x48f390
000000000048f368	ldr	x8, [sp, #0x38]
000000000048f36c	ldp	x9, x8, [x8]
000000000048f370	stp	x9, x8, [x19]
000000000048f374	cbz	x8, 0x48f404
000000000048f378	add	x8, x8, #0x8
000000000048f37c	mov	w9, #0x1
000000000048f380	ldadd	w9, w8, [x8]
000000000048f384	b	0x48f404
000000000048f388	stp	xzr, xzr, [x19]
000000000048f38c	b	0x48f404
000000000048f390	add	x0, sp, #0x18
000000000048f394	add	x1, sp, #0x38
000000000048f398	bl	__ZN33cceMonomerTemplateDuplicateFinderC1ERKNSt3__16vectorIN5boost10shared_ptrI18cceMonomerTemplateEENS0_9allocatorIS5_EEEE
000000000048f39c	add	x0, sp, #0x18
000000000048f3a0	mov	w1, #0x4
000000000048f3a4	bl	__ZN33cceMonomerTemplateDuplicateFinder16SetSearchOptionsENS_13SearchOptionsE
000000000048f3a8	mov	x8, sp
000000000048f3ac	add	x0, sp, #0x18
000000000048f3b0	mov	x1, x20
000000000048f3b4	bl	__ZN33cceMonomerTemplateDuplicateFinder13GetDuplicatesERK18cceMonomerTemplate
000000000048f3b8	ldp	x8, x9, [sp]
000000000048f3bc	cmp	x8, x9
000000000048f3c0	b.eq	0x48f3e0
000000000048f3c4	ldp	x9, x8, [x8]
000000000048f3c8	stp	x9, x8, [x19]
000000000048f3cc	cbz	x8, 0x48f3e4
000000000048f3d0	add	x8, x8, #0x8
000000000048f3d4	mov	w9, #0x1
000000000048f3d8	ldadd	w9, w8, [x8]
000000000048f3dc	b	0x48f3e4
000000000048f3e0	stp	xzr, xzr, [x19]
000000000048f3e4	mov	x8, sp
000000000048f3e8	stur	x8, [x29, #-0x38]
000000000048f3ec	sub	x0, x29, #0x38
000000000048f3f0	bl	__ZNSt3__16vectorIN5boost10shared_ptrI18cceMonomerTemplateEENS_9allocatorIS4_EEE16__destroy_vectorclB8ue170006Ev
000000000048f3f4	add	x8, sp, #0x18
000000000048f3f8	str	x8, [sp]
000000000048f3fc	mov	x0, sp
000000000048f400	bl	__ZNSt3__16vectorIN5boost10shared_ptrI18cceMonomerTemplateEENS_9allocatorIS4_EEE16__destroy_vectorclB8ue170006Ev
000000000048f404	add	x8, sp, #0x38
000000000048f408	str	x8, [sp, #0x18]
000000000048f40c	add	x0, sp, #0x18
000000000048f410	bl	__ZNSt3__16vectorIN5boost10shared_ptrI18cceMonomerTemplateEENS_9allocatorIS4_EEE16__destroy_vectorclB8ue170006Ev
000000000048f414	add	x19, sp, #0x50
000000000048f418	add	x0, x19, #0xa0
000000000048f41c	bl	__ZN5boost6detail12shared_countD2Ev
000000000048f420	add	x0, x19, #0x90
000000000048f424	bl	__ZN5boost6detail12shared_countD2Ev
000000000048f428	add	x0, x19, #0x80
000000000048f42c	bl	__ZN5boost6detail12shared_countD2Ev
000000000048f430	add	x0, x19, #0x68
000000000048f434	bl	__ZN5boost6detail12shared_countD2Ev
000000000048f438	add	x8, x19, #0x48
000000000048f43c	str	x8, [sp, #0x18]
000000000048f440	add	x0, sp, #0x18
000000000048f444	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
000000000048f448	ldrsb	w8, [sp, #0x97]
000000000048f44c	tbz	w8, #0x1f, 0x48f458
000000000048f450	ldr	x0, [sp, #0x80]
000000000048f454	bl	0x889280 ; symbol stub for: __ZdlPv
000000000048f458	ldrsb	w8, [sp, #0x7f]
000000000048f45c	tbz	w8, #0x1f, 0x48f468
000000000048f460	ldr	x0, [sp, #0x68]
000000000048f464	bl	0x889280 ; symbol stub for: __ZdlPv
000000000048f468	ldp	x29, x30, [sp, #0x130]
000000000048f46c	ldp	x20, x19, [sp, #0x120]
000000000048f470	ldp	x22, x21, [sp, #0x110]
000000000048f474	ldp	x28, x27, [sp, #0x100]
000000000048f478	add	sp, sp, #0x140
000000000048f47c	ret
000000000048f480	b	0x48f484
000000000048f484	mov	x19, x0
000000000048f488	add	x8, sp, #0x18
000000000048f48c	str	x8, [sp]
000000000048f490	mov	x0, sp
000000000048f494	bl	__ZNSt3__16vectorIN5boost10shared_ptrI18cceMonomerTemplateEENS_9allocatorIS4_EEE16__destroy_vectorclB8ue170006Ev
000000000048f498	b	0x48f4a4
000000000048f49c	b	0x48f4a0
000000000048f4a0	mov	x19, x0
000000000048f4a4	add	x8, sp, #0x38
000000000048f4a8	str	x8, [sp, #0x18]
000000000048f4ac	add	x0, sp, #0x18
000000000048f4b0	bl	__ZNSt3__16vectorIN5boost10shared_ptrI18cceMonomerTemplateEENS_9allocatorIS4_EEE16__destroy_vectorclB8ue170006Ev
000000000048f4b4	b	0x48f4c0
000000000048f4b8	b	0x48f4bc
000000000048f4bc	mov	x19, x0
000000000048f4c0	add	x0, sp, #0x50
000000000048f4c4	bl	__ZN18cceMonomerANDQueryD1Ev
000000000048f4c8	mov	x0, x19
000000000048f4cc	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cceMonomerManager::ChangeSharedLibraryOrderByIndex(unsigned long, unsigned long)`

- **符号原名**：`__ZN17cceMonomerManager31ChangeSharedLibraryOrderByIndexEmm`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：121 行

```asm
0000000000491f00	sub	sp, sp, #0xa0
0000000000491f04	stp	x24, x23, [sp, #0x60]
0000000000491f08	stp	x22, x21, [sp, #0x70]
0000000000491f0c	stp	x20, x19, [sp, #0x80]
0000000000491f10	stp	x29, x30, [sp, #0x90]
0000000000491f14	add	x29, sp, #0x90
0000000000491f18	mov	x21, x2
0000000000491f1c	mov	x19, x1
0000000000491f20	mov	x20, x0
0000000000491f24	add	x8, sp, #0x40
0000000000491f28	bl	__ZNK17cceMonomerManager25GetSharedMonomerLibrariesEv
0000000000491f2c	ldr	x8, [sp, #0x40]
0000000000491f30	add	x3, x8, x19, lsl #4
0000000000491f34	ldr	x8, [x3]
0000000000491f38	str	x8, [sp, #0x30]
0000000000491f3c	add	x8, sp, #0x30
0000000000491f40	add	x19, x8, #0x8
0000000000491f44	ldr	x8, [x3, #0x8]
0000000000491f48	str	x8, [sp, #0x38]
0000000000491f4c	cbz	x8, 0x491f5c
0000000000491f50	add	x8, x8, #0x8
0000000000491f54	mov	w9, #0x1
0000000000491f58	ldadd	w9, w8, [x8]
0000000000491f5c	add	x1, x3, #0x10
0000000000491f60	ldr	x2, [sp, #0x48]
0000000000491f64	sub	x0, x29, #0x38
0000000000491f68	bl	__ZNKSt3__111__move_loopINS_17_ClassicAlgPolicyEEclB8ue170006IPN5boost10shared_ptrI17cceMonomerLibraryEES8_S8_EENS_4pairIT_T1_EESA_T0_SB_
0000000000491f6c	mov	x22, x1
0000000000491f70	ldr	x8, [sp, #0x48]
0000000000491f74	cmp	x8, x1
0000000000491f78	b.eq	0x491f94
0000000000491f7c	sub	x23, x8, #0x10
0000000000491f80	sub	x0, x8, #0x8
0000000000491f84	bl	__ZN5boost6detail12shared_countD2Ev
0000000000491f88	mov	x8, x23
0000000000491f8c	cmp	x23, x22
0000000000491f90	b.ne	0x491f7c
0000000000491f94	str	x22, [sp, #0x48]
0000000000491f98	ldr	x8, [sp, #0x40]
0000000000491f9c	add	x1, x8, x21, lsl #4
0000000000491fa0	add	x0, sp, #0x40
0000000000491fa4	add	x2, sp, #0x30
0000000000491fa8	bl	__ZNSt3__16vectorIN5boost10shared_ptrI17cceMonomerLibraryEENS_9allocatorIS4_EEE6insertENS_11__wrap_iterIPKS4_EERS9_
0000000000491fac	add	x8, sp, #0x18
0000000000491fb0	mov	x0, x20
0000000000491fb4	bl	__ZNK17cceMonomerManager20GetInMemoryLibrariesEv
0000000000491fb8	mov	x21, x20
0000000000491fbc	ldp	x22, x8, [x21, #0x20]!
0000000000491fc0	cmp	x8, x22
0000000000491fc4	b.eq	0x491fe0
0000000000491fc8	sub	x23, x8, #0x10
0000000000491fcc	sub	x0, x8, #0x8
0000000000491fd0	bl	__ZN5boost6detail12shared_countD2Ev
0000000000491fd4	mov	x8, x23
0000000000491fd8	cmp	x23, x22
0000000000491fdc	b.ne	0x491fc8
0000000000491fe0	str	x22, [x20, #0x28]
0000000000491fe4	ldp	x2, x3, [sp, #0x40]
0000000000491fe8	sub	x8, x3, x2
0000000000491fec	asr	x4, x8, #4
0000000000491ff0	mov	x0, x21
0000000000491ff4	mov	x1, x22
0000000000491ff8	bl	__ZNSt3__16vectorIN5boost10shared_ptrI17cceMonomerLibraryEENS_9allocatorIS4_EEE18__insert_with_sizeB8ue170006INS_11__wrap_iterIPS4_EESB_EESB_NS9_IPKS4_EET_T0_l
0000000000491ffc	ldr	x1, [x20, #0x28]
0000000000492000	ldp	x2, x3, [sp, #0x18]
0000000000492004	sub	x8, x3, x2
0000000000492008	asr	x4, x8, #4
000000000049200c	mov	x0, x21
0000000000492010	bl	__ZNSt3__16vectorIN5boost10shared_ptrI17cceMonomerLibraryEENS_9allocatorIS4_EEE18__insert_with_sizeB8ue170006INS_11__wrap_iterIPS4_EESB_EESB_NS9_IPKS4_EET_T0_l
0000000000492014	add	x0, x20, #0x48
0000000000492018	add	x8, sp, #0x8
000000000049201c	add	x21, x8, #0x8
0000000000492020	ldp	x9, x8, [sp, #0x30]
0000000000492024	stp	x9, x8, [sp, #0x8]
0000000000492028	cbz	x8, 0x492038
000000000049202c	add	x8, x8, #0x8
0000000000492030	mov	w9, #0x1
0000000000492034	ldadd	w9, w8, [x8]
0000000000492038	add	x2, sp, #0x8
000000000049203c	mov	w1, #0x2
0000000000492040	bl	__ZN5boost8signals26signalIFvN17cceMonomerLibrary10ChangeTypeENS_10shared_ptrIS2_EEENS0_19optional_last_valueIvEEiNSt3__14lessIiEENS_8functionIS6_EENSC_IFvRKNS0_10connectionES3_S5_EEENS0_5mutexEEclES3_S5_
0000000000492044	mov	x0, x21
0000000000492048	bl	__ZN5boost6detail12shared_countD2Ev
000000000049204c	add	x8, sp, #0x18
0000000000492050	stur	x8, [x29, #-0x38]
0000000000492054	sub	x0, x29, #0x38
0000000000492058	bl	__ZNSt3__16vectorIN5boost10shared_ptrI17cceMonomerLibraryEENS_9allocatorIS4_EEE16__destroy_vectorclB8ue170006Ev
000000000049205c	mov	x0, x19
0000000000492060	bl	__ZN5boost6detail12shared_countD2Ev
0000000000492064	add	x8, sp, #0x40
0000000000492068	str	x8, [sp, #0x18]
000000000049206c	add	x0, sp, #0x18
0000000000492070	bl	__ZNSt3__16vectorIN5boost10shared_ptrI17cceMonomerLibraryEENS_9allocatorIS4_EEE16__destroy_vectorclB8ue170006Ev
0000000000492074	ldp	x29, x30, [sp, #0x90]
0000000000492078	ldp	x20, x19, [sp, #0x80]
000000000049207c	ldp	x22, x21, [sp, #0x70]
0000000000492080	ldp	x24, x23, [sp, #0x60]
0000000000492084	add	sp, sp, #0xa0
0000000000492088	ret
000000000049208c	mov	x20, x0
0000000000492090	mov	x0, x21
0000000000492094	bl	__ZN5boost6detail12shared_countD2Ev
0000000000492098	b	0x4920a4
000000000049209c	b	0x4920a0
00000000004920a0	mov	x20, x0
00000000004920a4	add	x8, sp, #0x18
00000000004920a8	stur	x8, [x29, #-0x38]
00000000004920ac	sub	x0, x29, #0x38
00000000004920b0	bl	__ZNSt3__16vectorIN5boost10shared_ptrI17cceMonomerLibraryEENS_9allocatorIS4_EEE16__destroy_vectorclB8ue170006Ev
00000000004920b4	b	0x4920c4
00000000004920b8	b	0x4920c0
00000000004920bc	b	0x4920c0
00000000004920c0	mov	x20, x0
00000000004920c4	mov	x0, x19
00000000004920c8	bl	__ZN5boost6detail12shared_countD2Ev
00000000004920cc	add	x8, sp, #0x40
00000000004920d0	str	x8, [sp, #0x18]
00000000004920d4	add	x0, sp, #0x18
00000000004920d8	bl	__ZNSt3__16vectorIN5boost10shared_ptrI17cceMonomerLibraryEENS_9allocatorIS4_EEE16__destroy_vectorclB8ue170006Ev
00000000004920dc	mov	x0, x20
00000000004920e0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cceMonomerManager::AddMonomerTemplate(cceMonomerTemplate const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const*)`

- **符号原名**：`__ZN17cceMonomerManager18AddMonomerTemplateERK18cceMonomerTemplatePKNSt3__112basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：117 行

```asm
000000000048ed14	sub	sp, sp, #0x80
000000000048ed18	stp	x22, x21, [sp, #0x50]
000000000048ed1c	stp	x20, x19, [sp, #0x60]
000000000048ed20	stp	x29, x30, [sp, #0x70]
000000000048ed24	add	x29, sp, #0x70
000000000048ed28	mov	x19, x1
000000000048ed2c	mov	x21, x0
000000000048ed30	mov	x20, x8
000000000048ed34	stp	xzr, xzr, [sp, #0x30]
000000000048ed38	cbz	x2, 0x48ed58
000000000048ed3c	ldrsb	w8, [x2, #0x17]
000000000048ed40	tbnz	w8, #0x1f, 0x48ed94
000000000048ed44	ldr	q0, [x2]
000000000048ed48	str	q0, [sp, #0x10]
000000000048ed4c	ldr	x8, [x2, #0x10]
000000000048ed50	str	x8, [sp, #0x20]
000000000048ed54	b	0x48eda0
000000000048ed58	sub	x22, x29, #0x30
000000000048ed5c	sub	x8, x29, #0x30
000000000048ed60	mov	x0, x21
000000000048ed64	bl	__ZNK17cceMonomerManager14GetUserLibraryEv
000000000048ed68	add	x8, sp, #0x10
000000000048ed6c	add	x0, x8, #0x8
000000000048ed70	add	x22, x22, #0x8
000000000048ed74	ldp	x21, x8, [x29, #-0x30]
000000000048ed78	stp	xzr, xzr, [x29, #-0x30]
000000000048ed7c	stp	xzr, xzr, [sp, #0x10]
000000000048ed80	stp	x21, x8, [sp, #0x30]
000000000048ed84	bl	__ZN5boost6detail12shared_countD2Ev
000000000048ed88	mov	x0, x22
000000000048ed8c	bl	__ZN5boost6detail12shared_countD2Ev
000000000048ed90	b	0x48edf8
000000000048ed94	ldp	x1, x2, [x2]
000000000048ed98	add	x0, sp, #0x10
000000000048ed9c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
000000000048eda0	mov	x22, sp
000000000048eda4	mov	x8, sp
000000000048eda8	add	x1, sp, #0x10
000000000048edac	mov	x0, x21
000000000048edb0	bl	__ZNK17cceMonomerManager10GetLibraryERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000048edb4	sub	x8, x29, #0x30
000000000048edb8	add	x0, x8, #0x8
000000000048edbc	add	x22, x22, #0x8
000000000048edc0	ldp	x21, x8, [sp]
000000000048edc4	stp	xzr, xzr, [sp]
000000000048edc8	stp	xzr, xzr, [x29, #-0x30]
000000000048edcc	stp	x21, x8, [sp, #0x30]
000000000048edd0	bl	__ZN5boost6detail12shared_countD2Ev
000000000048edd4	mov	x0, x22
000000000048edd8	bl	__ZN5boost6detail12shared_countD2Ev
000000000048eddc	cbz	x21, 0x48ede8
000000000048ede0	ldrb	w8, [x21, #0x60]
000000000048ede4	cbnz	w8, 0x48ee5c
000000000048ede8	ldrsb	w8, [sp, #0x27]
000000000048edec	tbz	w8, #0x1f, 0x48edf8
000000000048edf0	ldr	x0, [sp, #0x10]
000000000048edf4	bl	0x889280 ; symbol stub for: __ZdlPv
000000000048edf8	cbz	x21, 0x48ee2c
000000000048edfc	mov	x8, x20
000000000048ee00	mov	x0, x21
000000000048ee04	mov	x1, x19
000000000048ee08	bl	__ZN17cceMonomerLibrary18AddMonomerTemplateERK18cceMonomerTemplate
000000000048ee0c	add	x8, sp, #0x30
000000000048ee10	add	x0, x8, #0x8
000000000048ee14	bl	__ZN5boost6detail12shared_countD2Ev
000000000048ee18	ldp	x29, x30, [sp, #0x70]
000000000048ee1c	ldp	x20, x19, [sp, #0x60]
000000000048ee20	ldp	x22, x21, [sp, #0x50]
000000000048ee24	add	sp, sp, #0x80
000000000048ee28	ret
000000000048ee2c	mov	w0, #0x18
000000000048ee30	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
000000000048ee34	mov	x20, x0
000000000048ee38	mov	w1, #0x9
000000000048ee3c	bl	__ZN12cceExceptionC2E12cceErrorCode
000000000048ee40	adrp	x1, 1329 ; 0x9bf000
000000000048ee44	add	x1, x1, #0x668
000000000048ee48	adrp	x2, -922 ; 0xf4000
000000000048ee4c	add	x2, x2, #0x5b4
000000000048ee50	mov	x0, x20
000000000048ee54	bl	0x889334 ; symbol stub for: ___cxa_throw
000000000048ee58	b	0x48ee88
000000000048ee5c	mov	w0, #0x18
000000000048ee60	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
000000000048ee64	mov	x20, x0
000000000048ee68	mov	w1, #0x9
000000000048ee6c	bl	__ZN12cceExceptionC2E12cceErrorCode
000000000048ee70	adrp	x1, 1329 ; 0x9bf000
000000000048ee74	add	x1, x1, #0x668
000000000048ee78	adrp	x2, -922 ; 0xf4000
000000000048ee7c	add	x2, x2, #0x5b4
000000000048ee80	mov	x0, x20
000000000048ee84	bl	0x889334 ; symbol stub for: ___cxa_throw
000000000048ee88	brk	#0x1
000000000048ee8c	b	0x48eeb8
000000000048ee90	mov	x19, x0
000000000048ee94	mov	x0, x20
000000000048ee98	bl	0x8892ec ; symbol stub for: ___cxa_free_exception
000000000048ee9c	b	0x48eebc
000000000048eea0	b	0x48eed0
000000000048eea4	b	0x48eed0
000000000048eea8	mov	x19, x0
000000000048eeac	mov	x0, x20
000000000048eeb0	bl	0x8892ec ; symbol stub for: ___cxa_free_exception
000000000048eeb4	b	0x48eed4
000000000048eeb8	mov	x19, x0
000000000048eebc	ldrsb	w8, [sp, #0x27]
000000000048eec0	tbz	w8, #0x1f, 0x48eed4
000000000048eec4	ldr	x0, [sp, #0x10]
000000000048eec8	bl	0x889280 ; symbol stub for: __ZdlPv
000000000048eecc	b	0x48eed4
000000000048eed0	mov	x19, x0
000000000048eed4	add	x8, sp, #0x30
000000000048eed8	add	x0, x8, #0x8
000000000048eedc	bl	__ZN5boost6detail12shared_countD2Ev
000000000048eee0	mov	x0, x19
000000000048eee4	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cceMonomerManager::GetNaturalAnalogs(ccePolymerType, cceMonomerType, std::__1::vector<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::allocator<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>> const*) const`

- **符号原名**：`__ZNK17cceMonomerManager17GetNaturalAnalogsE14ccePolymerType14cceMonomerTypePKNSt3__16vectorINS2_12basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEENS7_IS9_EEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：95 行

```asm
0000000000490dec	sub	sp, sp, #0x80
0000000000490df0	stp	x24, x23, [sp, #0x40]
0000000000490df4	stp	x22, x21, [sp, #0x50]
0000000000490df8	stp	x20, x19, [sp, #0x60]
0000000000490dfc	stp	x29, x30, [sp, #0x70]
0000000000490e00	add	x29, sp, #0x70
0000000000490e04	mov	x20, x2
0000000000490e08	mov	x21, x1
0000000000490e0c	mov	x19, x8
0000000000490e10	stp	xzr, xzr, [sp, #0x20]
0000000000490e14	str	xzr, [sp, #0x30]
0000000000490e18	cbz	x3, 0x490e30
0000000000490e1c	add	x22, sp, #0x8
0000000000490e20	add	x8, sp, #0x8
0000000000490e24	mov	x1, x3
0000000000490e28	bl	__ZNK17cceMonomerManager19GetLibrariesByNamesERKNSt3__16vectorINS0_12basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEENS5_IS7_EEEE
0000000000490e2c	b	0x490e3c
0000000000490e30	add	x22, sp, #0x8
0000000000490e34	add	x8, sp, #0x8
0000000000490e38	bl	__ZNK17cceMonomerManager25GetSharedMonomerLibrariesEv
0000000000490e3c	add	x0, sp, #0x20
0000000000490e40	bl	__ZNSt3__16vectorIN5boost10shared_ptrI17cceMonomerLibraryEENS_9allocatorIS4_EEE13__vdeallocateEv
0000000000490e44	ldur	q0, [sp, #0x8]
0000000000490e48	str	q0, [sp, #0x20]
0000000000490e4c	ldr	x8, [sp, #0x18]
0000000000490e50	stp	x8, x22, [sp, #0x30]
0000000000490e54	stp	xzr, xzr, [sp, #0x8]
0000000000490e58	str	xzr, [sp, #0x18]
0000000000490e5c	add	x0, sp, #0x38
0000000000490e60	bl	__ZNSt3__16vectorIN5boost10shared_ptrI17cceMonomerLibraryEENS_9allocatorIS4_EEE16__destroy_vectorclB8ue170006Ev
0000000000490e64	add	x8, sp, #0x8
0000000000490e68	add	x22, x8, #0x8
0000000000490e6c	stp	xzr, xzr, [sp, #0x10]
0000000000490e70	str	x22, [sp, #0x8]
0000000000490e74	ldp	x23, x24, [sp, #0x20]
0000000000490e78	mov	x1, x22
0000000000490e7c	cmp	x23, x24
0000000000490e80	b.eq	0x490ea8
0000000000490e84	ldr	x0, [x23]
0000000000490e88	add	x3, sp, #0x8
0000000000490e8c	mov	x1, x21
0000000000490e90	mov	x2, x20
0000000000490e94	bl	__ZNK17cceMonomerLibrary17GetNaturalAnalogsE14ccePolymerType14cceMonomerTypeRNSt3__13setINS2_12basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEENS2_4lessIS9_EENS7_IS9_EEEE
0000000000490e98	add	x23, x23, #0x10
0000000000490e9c	cmp	x23, x24
0000000000490ea0	b.ne	0x490e84
0000000000490ea4	ldr	x1, [sp, #0x8]
0000000000490ea8	mov	x0, x19
0000000000490eac	mov	x2, x22
0000000000490eb0	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEEC2INS_21__tree_const_iteratorIS6_PNS_11__tree_nodeIS6_PvEElEELi0EEET_SG_
0000000000490eb4	ldp	x0, x1, [x19]
0000000000490eb8	subs	x8, x1, x0
0000000000490ebc	asr	x8, x8, #3
0000000000490ec0	mov	x9, #-0x5555555555555556
0000000000490ec4	movk	x9, #0xaaab
0000000000490ec8	mul	x8, x8, x9
0000000000490ecc	clz	x8, x8
0000000000490ed0	mov	w9, #0x7e
0000000000490ed4	sub	x8, x9, x8, lsl #1
0000000000490ed8	cmp	x1, x0
0000000000490edc	csel	x2, xzr, x8, eq
0000000000490ee0	mov	w3, #0x1
0000000000490ee4	bl	__ZNSt3__111__introsortINS_17_ClassicAlgPolicyERZNK17cceMonomerManager17GetNaturalAnalogsE14ccePolymerType14cceMonomerTypePKNS_6vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS9_ISB_EEEEE3$_0PSB_Lb0EEEvT1_SJ_T0_NS_15iterator_traitsISJ_E15difference_typeEb
0000000000490ee8	ldr	x1, [sp, #0x10]
0000000000490eec	add	x0, sp, #0x8
0000000000490ef0	bl	__ZNSt3__16__treeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_4lessIS6_EENS4_IS6_EEE7destroyEPNS_11__tree_nodeIS6_PvEE
0000000000490ef4	add	x8, sp, #0x20
0000000000490ef8	str	x8, [sp, #0x8]
0000000000490efc	add	x0, sp, #0x8
0000000000490f00	bl	__ZNSt3__16vectorIN5boost10shared_ptrI17cceMonomerLibraryEENS_9allocatorIS4_EEE16__destroy_vectorclB8ue170006Ev
0000000000490f04	ldp	x29, x30, [sp, #0x70]
0000000000490f08	ldp	x20, x19, [sp, #0x60]
0000000000490f0c	ldp	x22, x21, [sp, #0x50]
0000000000490f10	ldp	x24, x23, [sp, #0x40]
0000000000490f14	add	sp, sp, #0x80
0000000000490f18	ret
0000000000490f1c	b	0x490f20
0000000000490f20	mov	x20, x0
0000000000490f24	b	0x490f50
0000000000490f28	mov	x20, x0
0000000000490f2c	str	x19, [sp, #0x38]
0000000000490f30	add	x0, sp, #0x38
0000000000490f34	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
0000000000490f38	b	0x490f44
0000000000490f3c	b	0x490f40
0000000000490f40	mov	x20, x0
0000000000490f44	ldr	x1, [sp, #0x10]
0000000000490f48	add	x0, sp, #0x8
0000000000490f4c	bl	__ZNSt3__16__treeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_4lessIS6_EENS4_IS6_EEE7destroyEPNS_11__tree_nodeIS6_PvEE
0000000000490f50	add	x8, sp, #0x20
0000000000490f54	str	x8, [sp, #0x8]
0000000000490f58	add	x0, sp, #0x8
0000000000490f5c	bl	__ZNSt3__16vectorIN5boost10shared_ptrI17cceMonomerLibraryEENS_9allocatorIS4_EEE16__destroy_vectorclB8ue170006Ev
0000000000490f60	mov	x0, x20
0000000000490f64	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cceMonomerManager::GetLibrariesContainingMonomer(cceMonomerTemplate const&) const`

- **符号原名**：`__ZNK17cceMonomerManager29GetLibrariesContainingMonomerERK18cceMonomerTemplate`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：92 行

```asm
0000000000492318	sub	sp, sp, #0x70
000000000049231c	stp	x24, x23, [sp, #0x30]
0000000000492320	stp	x22, x21, [sp, #0x40]
0000000000492324	stp	x20, x19, [sp, #0x50]
0000000000492328	stp	x29, x30, [sp, #0x60]
000000000049232c	add	x29, sp, #0x60
0000000000492330	mov	x20, x1
0000000000492334	mov	x21, x0
0000000000492338	mov	x19, x8
000000000049233c	stp	xzr, xzr, [x8]
0000000000492340	str	xzr, [x8, #0x10]
0000000000492344	mov	x0, x1
0000000000492348	bl	__ZNK18cceMonomerTemplate12GetNamespaceEv
000000000049234c	mov	x1, x0
0000000000492350	add	x8, sp, #0x18
0000000000492354	mov	x0, x21
0000000000492358	bl	__ZNK17cceMonomerManager10GetLibraryERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000049235c	ldr	x8, [sp, #0x18]
0000000000492360	cbz	x8, 0x492370
0000000000492364	add	x1, sp, #0x18
0000000000492368	mov	x0, x19
000000000049236c	bl	__ZNSt3__16vectorIN5boost10shared_ptrI17cceMonomerLibraryEENS_9allocatorIS4_EEE21__push_back_slow_pathIRKS4_EEvOT_
0000000000492370	mov	x8, sp
0000000000492374	mov	x0, x21
0000000000492378	bl	__ZNK17cceMonomerManager25GetSharedMonomerLibrariesEv
000000000049237c	ldp	x0, x1, [sp]
0000000000492380	add	x2, sp, #0x18
0000000000492384	bl	__ZNSt3__16removeB8ue170006INS_11__wrap_iterIPN5boost10shared_ptrI17cceMonomerLibraryEEEES5_EET_S8_S8_RKT0_
0000000000492388	mov	x1, x0
000000000049238c	ldr	x2, [sp, #0x8]
0000000000492390	mov	x0, sp
0000000000492394	bl	__ZNSt3__16vectorIN5boost10shared_ptrI17cceMonomerLibraryEENS_9allocatorIS4_EEE5eraseENS_11__wrap_iterIPKS4_EESB_
0000000000492398	ldp	x21, x22, [sp]
000000000049239c	cmp	x21, x22
00000000004923a0	b.eq	0x492404
00000000004923a4	mov	w23, #0x1
00000000004923a8	ldr	x0, [x21]
00000000004923ac	mov	x1, x20
00000000004923b0	bl	__ZNK17cceMonomerLibrary15ContainsMonomerERK18cceMonomerTemplate
00000000004923b4	cbz	w0, 0x4923f8
00000000004923b8	ldp	x8, x9, [x19, #0x8]
00000000004923bc	cmp	x8, x9
00000000004923c0	b.eq	0x4923ec
00000000004923c4	ldr	x9, [x21]
00000000004923c8	str	x9, [x8]
00000000004923cc	ldr	x9, [x21, #0x8]
00000000004923d0	str	x9, [x8, #0x8]
00000000004923d4	cbz	x9, 0x4923e0
00000000004923d8	add	x9, x9, #0x8
00000000004923dc	ldadd	w23, w9, [x9]
00000000004923e0	add	x8, x8, #0x10
00000000004923e4	str	x8, [x19, #0x8]
00000000004923e8	b	0x4923f8
00000000004923ec	mov	x0, x19
00000000004923f0	mov	x1, x21
00000000004923f4	bl	__ZNSt3__16vectorIN5boost10shared_ptrI17cceMonomerLibraryEENS_9allocatorIS4_EEE21__push_back_slow_pathIRKS4_EEvOT_
00000000004923f8	add	x21, x21, #0x10
00000000004923fc	cmp	x21, x22
0000000000492400	b.ne	0x4923a8
0000000000492404	mov	x8, sp
0000000000492408	str	x8, [sp, #0x28]
000000000049240c	add	x0, sp, #0x28
0000000000492410	bl	__ZNSt3__16vectorIN5boost10shared_ptrI17cceMonomerLibraryEENS_9allocatorIS4_EEE16__destroy_vectorclB8ue170006Ev
0000000000492414	add	x8, sp, #0x18
0000000000492418	add	x0, x8, #0x8
000000000049241c	bl	__ZN5boost6detail12shared_countD2Ev
0000000000492420	ldp	x29, x30, [sp, #0x60]
0000000000492424	ldp	x20, x19, [sp, #0x50]
0000000000492428	ldp	x22, x21, [sp, #0x40]
000000000049242c	ldp	x24, x23, [sp, #0x30]
0000000000492430	add	sp, sp, #0x70
0000000000492434	ret
0000000000492438	b	0x492444
000000000049243c	b	0x492454
0000000000492440	b	0x492454
0000000000492444	mov	x20, x0
0000000000492448	b	0x492468
000000000049244c	mov	x20, x0
0000000000492450	b	0x492474
0000000000492454	mov	x20, x0
0000000000492458	mov	x8, sp
000000000049245c	str	x8, [sp, #0x28]
0000000000492460	add	x0, sp, #0x28
0000000000492464	bl	__ZNSt3__16vectorIN5boost10shared_ptrI17cceMonomerLibraryEENS_9allocatorIS4_EEE16__destroy_vectorclB8ue170006Ev
0000000000492468	add	x8, sp, #0x18
000000000049246c	add	x0, x8, #0x8
0000000000492470	bl	__ZN5boost6detail12shared_countD2Ev
0000000000492474	str	x19, [sp]
0000000000492478	mov	x0, sp
000000000049247c	bl	__ZNSt3__16vectorIN5boost10shared_ptrI17cceMonomerLibraryEENS_9allocatorIS4_EEE16__destroy_vectorclB8ue170006Ev
0000000000492480	mov	x0, x20
0000000000492484	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cceMonomerManager::GetMonomerTemplates(ccePolymerType, cceMonomerType, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::vector<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::allocator<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>> const*)`

- **符号原名**：`__ZN17cceMonomerManager19GetMonomerTemplatesE14ccePolymerType14cceMonomerTypeRKNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEEPKNS2_6vectorIS8_NS6_IS8_EEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：86 行

```asm
00000000004917f0	sub	sp, sp, #0x90
00000000004917f4	stp	x26, x25, [sp, #0x40]
00000000004917f8	stp	x24, x23, [sp, #0x50]
00000000004917fc	stp	x22, x21, [sp, #0x60]
0000000000491800	stp	x20, x19, [sp, #0x70]
0000000000491804	stp	x29, x30, [sp, #0x80]
0000000000491808	add	x29, sp, #0x80
000000000049180c	mov	x20, x3
0000000000491810	mov	x21, x2
0000000000491814	mov	x22, x1
0000000000491818	mov	x19, x8
000000000049181c	stp	xzr, xzr, [sp, #0x20]
0000000000491820	str	xzr, [sp, #0x30]
0000000000491824	cbz	x4, 0x49183c
0000000000491828	add	x23, sp, #0x8
000000000049182c	add	x8, sp, #0x8
0000000000491830	mov	x1, x4
0000000000491834	bl	__ZNK17cceMonomerManager19GetLibrariesByNamesERKNSt3__16vectorINS0_12basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEENS5_IS7_EEEE
0000000000491838	b	0x491848
000000000049183c	add	x23, sp, #0x8
0000000000491840	add	x8, sp, #0x8
0000000000491844	bl	__ZNK17cceMonomerManager25GetSharedMonomerLibrariesEv
0000000000491848	add	x0, sp, #0x20
000000000049184c	bl	__ZNSt3__16vectorIN5boost10shared_ptrI17cceMonomerLibraryEENS_9allocatorIS4_EEE13__vdeallocateEv
0000000000491850	ldur	q0, [sp, #0x8]
0000000000491854	str	q0, [sp, #0x20]
0000000000491858	ldr	x8, [sp, #0x18]
000000000049185c	stp	x8, x23, [sp, #0x30]
0000000000491860	stp	xzr, xzr, [sp, #0x8]
0000000000491864	str	xzr, [sp, #0x18]
0000000000491868	add	x0, sp, #0x38
000000000049186c	bl	__ZNSt3__16vectorIN5boost10shared_ptrI17cceMonomerLibraryEENS_9allocatorIS4_EEE16__destroy_vectorclB8ue170006Ev
0000000000491870	stp	xzr, xzr, [x19]
0000000000491874	str	xzr, [x19, #0x10]
0000000000491878	ldp	x23, x24, [sp, #0x20]
000000000049187c	cmp	x23, x24
0000000000491880	b.eq	0x4918d0
0000000000491884	add	x25, sp, #0x8
0000000000491888	ldr	x0, [x23]
000000000049188c	add	x8, sp, #0x8
0000000000491890	mov	x1, x22
0000000000491894	mov	x2, x21
0000000000491898	mov	x3, x20
000000000049189c	bl	__ZN17cceMonomerLibrary19GetMonomerTemplatesE14ccePolymerType14cceMonomerTypeRKNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEE
00000000004918a0	ldr	x1, [x19, #0x8]
00000000004918a4	ldp	x2, x3, [sp, #0x8]
00000000004918a8	sub	x8, x3, x2
00000000004918ac	asr	x4, x8, #4
00000000004918b0	mov	x0, x19
00000000004918b4	bl	__ZNSt3__16vectorIN5boost10shared_ptrI18cceMonomerTemplateEENS_9allocatorIS4_EEE18__insert_with_sizeB8ue170006INS_11__wrap_iterIPKS4_EESC_EENS9_IPS4_EESC_T_T0_l
00000000004918b8	str	x25, [sp, #0x38]
00000000004918bc	add	x0, sp, #0x38
00000000004918c0	bl	__ZNSt3__16vectorIN5boost10shared_ptrI18cceMonomerTemplateEENS_9allocatorIS4_EEE16__destroy_vectorclB8ue170006Ev
00000000004918c4	add	x23, x23, #0x10
00000000004918c8	cmp	x23, x24
00000000004918cc	b.ne	0x491888
00000000004918d0	add	x8, sp, #0x20
00000000004918d4	str	x8, [sp, #0x8]
00000000004918d8	add	x0, sp, #0x8
00000000004918dc	bl	__ZNSt3__16vectorIN5boost10shared_ptrI17cceMonomerLibraryEENS_9allocatorIS4_EEE16__destroy_vectorclB8ue170006Ev
00000000004918e0	ldp	x29, x30, [sp, #0x80]
00000000004918e4	ldp	x20, x19, [sp, #0x70]
00000000004918e8	ldp	x22, x21, [sp, #0x60]
00000000004918ec	ldp	x24, x23, [sp, #0x50]
00000000004918f0	ldp	x26, x25, [sp, #0x40]
00000000004918f4	add	sp, sp, #0x90
00000000004918f8	ret
00000000004918fc	b	0x491900
0000000000491900	mov	x20, x0
0000000000491904	b	0x491930
0000000000491908	mov	x20, x0
000000000049190c	add	x8, sp, #0x8
0000000000491910	str	x8, [sp, #0x38]
0000000000491914	add	x0, sp, #0x38
0000000000491918	bl	__ZNSt3__16vectorIN5boost10shared_ptrI18cceMonomerTemplateEENS_9allocatorIS4_EEE16__destroy_vectorclB8ue170006Ev
000000000049191c	b	0x491924
0000000000491920	mov	x20, x0
0000000000491924	str	x19, [sp, #0x8]
0000000000491928	add	x0, sp, #0x8
000000000049192c	bl	__ZNSt3__16vectorIN5boost10shared_ptrI18cceMonomerTemplateEENS_9allocatorIS4_EEE16__destroy_vectorclB8ue170006Ev
0000000000491930	add	x8, sp, #0x20
0000000000491934	str	x8, [sp, #0x8]
0000000000491938	add	x0, sp, #0x8
000000000049193c	bl	__ZNSt3__16vectorIN5boost10shared_ptrI17cceMonomerLibraryEENS_9allocatorIS4_EEE16__destroy_vectorclB8ue170006Ev
0000000000491940	mov	x0, x20
0000000000491944	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cceMonomerManager::RemoveLibrary(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN17cceMonomerManager13RemoveLibraryERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：77 行

```asm
0000000000491324	sub	sp, sp, #0x70
0000000000491328	stp	x24, x23, [sp, #0x30]
000000000049132c	stp	x22, x21, [sp, #0x40]
0000000000491330	stp	x20, x19, [sp, #0x50]
0000000000491334	stp	x29, x30, [sp, #0x60]
0000000000491338	add	x29, sp, #0x60
000000000049133c	mov	x20, x0
0000000000491340	bl	__ZNK17cceMonomerManager18GetLibraryIteratorERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000491344	mov	x22, x0
0000000000491348	add	x8, sp, #0x10
000000000049134c	add	x19, x8, #0x8
0000000000491350	ldp	x21, x8, [x0]
0000000000491354	stp	x21, x8, [sp, #0x10]
0000000000491358	cbz	x8, 0x491368
000000000049135c	add	x8, x8, #0x8
0000000000491360	mov	w9, #0x1
0000000000491364	ldadd	w9, w8, [x8]
0000000000491368	ldr	x8, [x21]
000000000049136c	ldr	x8, [x8, #0x38]
0000000000491370	mov	x0, x21
0000000000491374	blr	x8
0000000000491378	add	x1, x22, #0x10
000000000049137c	ldr	x2, [x20, #0x28]
0000000000491380	add	x0, sp, #0x20
0000000000491384	mov	x3, x22
0000000000491388	bl	__ZNKSt3__111__move_loopINS_17_ClassicAlgPolicyEEclB8ue170006IPN5boost10shared_ptrI17cceMonomerLibraryEES8_S8_EENS_4pairIT_T1_EESA_T0_SB_
000000000049138c	mov	x22, x1
0000000000491390	ldr	x8, [x20, #0x28]
0000000000491394	cmp	x8, x1
0000000000491398	b.eq	0x4913b4
000000000049139c	sub	x23, x8, #0x10
00000000004913a0	sub	x0, x8, #0x8
00000000004913a4	bl	__ZN5boost6detail12shared_countD2Ev
00000000004913a8	mov	x8, x23
00000000004913ac	cmp	x23, x22
00000000004913b0	b.ne	0x49139c
00000000004913b4	str	x22, [x20, #0x28]
00000000004913b8	ldr	x8, [x20, #0x38]
00000000004913bc	cmp	x21, x8
00000000004913c0	b.ne	0x4913dc
00000000004913c4	ldr	x8, [x20, #0x40]
00000000004913c8	stp	xzr, xzr, [x20, #0x38]
00000000004913cc	add	x9, sp, #0x20
00000000004913d0	add	x0, x9, #0x8
00000000004913d4	stp	x21, x8, [sp, #0x20]
00000000004913d8	bl	__ZN5boost6detail12shared_countD2Ev
00000000004913dc	add	x0, x20, #0x48
00000000004913e0	ldr	x8, [sp, #0x18]
00000000004913e4	mov	x9, sp
00000000004913e8	add	x20, x9, #0x8
00000000004913ec	stp	x21, x8, [sp]
00000000004913f0	cbz	x8, 0x491400
00000000004913f4	add	x8, x8, #0x8
00000000004913f8	mov	w9, #0x1
00000000004913fc	ldadd	w9, w8, [x8]
0000000000491400	mov	x2, sp
0000000000491404	mov	w1, #0x1
0000000000491408	bl	__ZN5boost8signals26signalIFvN17cceMonomerLibrary10ChangeTypeENS_10shared_ptrIS2_EEENS0_19optional_last_valueIvEEiNSt3__14lessIiEENS_8functionIS6_EENSC_IFvRKNS0_10connectionES3_S5_EEENS0_5mutexEEclES3_S5_
000000000049140c	mov	x0, x20
0000000000491410	bl	__ZN5boost6detail12shared_countD2Ev
0000000000491414	mov	x0, x19
0000000000491418	bl	__ZN5boost6detail12shared_countD2Ev
000000000049141c	ldp	x29, x30, [sp, #0x60]
0000000000491420	ldp	x20, x19, [sp, #0x50]
0000000000491424	ldp	x22, x21, [sp, #0x40]
0000000000491428	ldp	x24, x23, [sp, #0x30]
000000000049142c	add	sp, sp, #0x70
0000000000491430	ret
0000000000491434	mov	x21, x0
0000000000491438	mov	x0, x20
000000000049143c	bl	__ZN5boost6detail12shared_countD2Ev
0000000000491440	b	0x491448
0000000000491444	mov	x21, x0
0000000000491448	mov	x0, x19
000000000049144c	bl	__ZN5boost6detail12shared_countD2Ev
0000000000491450	mov	x0, x21
0000000000491454	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cceMonomerManager::FilterMonomers(std::__1::vector<boost::shared_ptr<cceMonomerTemplate>, std::__1::allocator<boost::shared_ptr<cceMonomerTemplate>>> const&, cceMonomerANDQuery&, cceFilterMode, bool)`

- **符号原名**：`__ZN17cceMonomerManager14FilterMonomersERKNSt3__16vectorIN5boost10shared_ptrI18cceMonomerTemplateEENS0_9allocatorIS5_EEEER18cceMonomerANDQuery13cceFilterModeb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：75 行

```asm
0000000000490144	sub	sp, sp, #0x60
0000000000490148	stp	x26, x25, [sp, #0x10]
000000000049014c	stp	x24, x23, [sp, #0x20]
0000000000490150	stp	x22, x21, [sp, #0x30]
0000000000490154	stp	x20, x19, [sp, #0x40]
0000000000490158	stp	x29, x30, [sp, #0x50]
000000000049015c	add	x29, sp, #0x50
0000000000490160	mov	x20, x3
0000000000490164	mov	x22, x2
0000000000490168	mov	x21, x1
000000000049016c	mov	x19, x8
0000000000490170	stp	xzr, xzr, [x8]
0000000000490174	str	xzr, [x8, #0x10]
0000000000490178	ldp	x24, x25, [x0]
000000000049017c	cmp	x24, x25
0000000000490180	b.eq	0x490210
0000000000490184	mov	x8, sp
0000000000490188	add	x23, x8, #0x8
000000000049018c	mov	w26, #0x1
0000000000490190	ldr	x1, [x24]
0000000000490194	str	x1, [sp]
0000000000490198	ldr	x8, [x24, #0x8]
000000000049019c	str	x8, [sp, #0x8]
00000000004901a0	cbz	x8, 0x4901ac
00000000004901a4	add	x8, x8, #0x8
00000000004901a8	ldadd	w26, w8, [x8]
00000000004901ac	mov	x0, x21
00000000004901b0	mov	x2, x20
00000000004901b4	bl	__ZNK18cceMonomerANDQuery5IsHitERK18cceMonomerTemplateb
00000000004901b8	cbz	w0, 0x4901fc
00000000004901bc	ldp	x8, x9, [x19, #0x8]
00000000004901c0	cmp	x8, x9
00000000004901c4	b.eq	0x4901f0
00000000004901c8	ldr	x9, [sp]
00000000004901cc	str	x9, [x8]
00000000004901d0	ldr	x9, [sp, #0x8]
00000000004901d4	str	x9, [x8, #0x8]
00000000004901d8	cbz	x9, 0x4901e4
00000000004901dc	add	x9, x9, #0x8
00000000004901e0	ldadd	w26, w9, [x9]
00000000004901e4	add	x8, x8, #0x10
00000000004901e8	str	x8, [x19, #0x8]
00000000004901ec	b	0x4901fc
00000000004901f0	mov	x1, sp
00000000004901f4	mov	x0, x19
00000000004901f8	bl	__ZNSt3__16vectorIN5boost10shared_ptrI18cceMonomerTemplateEENS_9allocatorIS4_EEE21__push_back_slow_pathIRKS4_EEvOT_
00000000004901fc	mov	x0, x23
0000000000490200	bl	__ZN5boost6detail12shared_countD2Ev
0000000000490204	add	x24, x24, #0x10
0000000000490208	cmp	x24, x25
000000000049020c	b.ne	0x490190
0000000000490210	cmp	w22, #0x2
0000000000490214	b.ne	0x49022c
0000000000490218	add	x1, x21, #0x18
000000000049021c	add	x2, x21, #0x30
0000000000490220	mov	x0, x19
0000000000490224	mov	x3, x20
0000000000490228	bl	__ZN12_GLOBAL__N_146SortMonomerCollectionByDistanceToStartOfStringERNSt3__16vectorIN5boost10shared_ptrI18cceMonomerTemplateEENS0_9allocatorIS5_EEEERKNS0_12basic_stringIcNS0_11char_traitsIcEENS6_IcEEEESG_b
000000000049022c	ldp	x29, x30, [sp, #0x50]
0000000000490230	ldp	x20, x19, [sp, #0x40]
0000000000490234	ldp	x22, x21, [sp, #0x30]
0000000000490238	ldp	x24, x23, [sp, #0x20]
000000000049023c	ldp	x26, x25, [sp, #0x10]
0000000000490240	add	sp, sp, #0x60
0000000000490244	ret
0000000000490248	mov	x20, x0
000000000049024c	b	0x49025c
0000000000490250	mov	x20, x0
0000000000490254	mov	x0, x23
0000000000490258	bl	__ZN5boost6detail12shared_countD2Ev
000000000049025c	str	x19, [sp]
0000000000490260	mov	x0, sp
0000000000490264	bl	__ZNSt3__16vectorIN5boost10shared_ptrI18cceMonomerTemplateEENS_9allocatorIS4_EEE16__destroy_vectorclB8ue170006Ev
0000000000490268	mov	x0, x20
000000000049026c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cceMonomerManager::AddAndSubscribeLibrary(boost::shared_ptr<cceMonomerLibrary> const&)`

- **符号原名**：`__ZN17cceMonomerManager22AddAndSubscribeLibraryERKN5boost10shared_ptrI17cceMonomerLibraryEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：74 行

```asm
000000000048ea3c	sub	sp, sp, #0x90
000000000048ea40	stp	x22, x21, [sp, #0x60]
000000000048ea44	stp	x20, x19, [sp, #0x70]
000000000048ea48	stp	x29, x30, [sp, #0x80]
000000000048ea4c	add	x29, sp, #0x80
000000000048ea50	mov	x19, x1
000000000048ea54	mov	x20, x0
000000000048ea58	ldp	x8, x9, [x0, #0x28]
000000000048ea5c	cmp	x8, x9
000000000048ea60	b.eq	0x48ea90
000000000048ea64	ldr	x9, [x19]
000000000048ea68	str	x9, [x8]
000000000048ea6c	ldr	x9, [x19, #0x8]
000000000048ea70	str	x9, [x8, #0x8]
000000000048ea74	cbz	x9, 0x48ea84
000000000048ea78	add	x9, x9, #0x8
000000000048ea7c	mov	w10, #0x1
000000000048ea80	ldadd	w10, w9, [x9]
000000000048ea84	add	x8, x8, #0x10
000000000048ea88	str	x8, [x20, #0x28]
000000000048ea8c	b	0x48ea9c
000000000048ea90	add	x0, x20, #0x20
000000000048ea94	mov	x1, x19
000000000048ea98	bl	__ZNSt3__16vectorIN5boost10shared_ptrI17cceMonomerLibraryEENS_9allocatorIS4_EEE21__push_back_slow_pathIRKS4_EEvOT_
000000000048ea9c	adrp	x8, 0 ; 0x48e000
000000000048eaa0	add	x8, x8, #0xbd0
000000000048eaa4	stp	x8, xzr, [sp, #0x18]
000000000048eaa8	str	x20, [sp, #0x10]
000000000048eaac	adrp	x3, 1302 ; 0x9a4000
000000000048eab0	ldr	x3, [x3, #0x200] ; literal pool symbol address: __ZN5boost12placeholders2_1E
000000000048eab4	adrp	x4, 1302 ; 0x9a4000
000000000048eab8	ldr	x4, [x4, #0x208] ; literal pool symbol address: __ZN5boost12placeholders2_2E
000000000048eabc	add	x20, sp, #0x18
000000000048eac0	add	x0, sp, #0x28
000000000048eac4	add	x1, sp, #0x18
000000000048eac8	add	x2, sp, #0x10
000000000048eacc	bl	__ZN5boost8signals24slotIFvN17cceMonomerLibrary10ChangeTypeENS_10shared_ptrIS2_EEENS_8functionIS6_EEEC2IM17cceMonomerManagerFvS3_S5_EPSB_JNS_3argILi1EEENSF_ILi2EEEEEERKT_RKT0_DpRKT1_
000000000048ead0	add	x20, x20, #0x8
000000000048ead4	ldp	x21, x8, [x19]
000000000048ead8	stp	x21, x8, [sp, #0x18]
000000000048eadc	cbz	x8, 0x48eaec
000000000048eae0	add	x8, x8, #0xc
000000000048eae4	mov	w9, #0x1
000000000048eae8	ldadd	w9, w8, [x8]
000000000048eaec	add	x0, sp, #0x28
000000000048eaf0	add	x1, sp, #0x18
000000000048eaf4	bl	__ZN5boost8signals24slotIFvN17cceMonomerLibrary10ChangeTypeENS_10shared_ptrIS2_EEENS_8functionIS6_EEE5trackERKNS_8weak_ptrIvEE
000000000048eaf8	mov	x1, x0
000000000048eafc	mov	x19, sp
000000000048eb00	mov	x8, sp
000000000048eb04	mov	x0, x21
000000000048eb08	bl	__ZN17cceMonomerLibrary27ConnectLibraryChangedSignalERKN5boost8signals24slotIFvNS_10ChangeTypeENS0_10shared_ptrIS_EEENS0_8functionIS6_EEEE
000000000048eb0c	add	x0, x19, #0x8
000000000048eb10	bl	__ZN5boost6detail10weak_countD2Ev
000000000048eb14	mov	x0, x20
000000000048eb18	bl	__ZN5boost6detail10weak_countD2Ev
000000000048eb1c	add	x19, sp, #0x28
000000000048eb20	add	x0, x19, #0x18
000000000048eb24	bl	__ZN5boost10function_nIvJN17cceMonomerLibrary10ChangeTypeENS_10shared_ptrIS1_EEEED2Ev
000000000048eb28	str	x19, [sp, #0x18]
000000000048eb2c	add	x0, sp, #0x18
000000000048eb30	bl	__ZNSt3__16vectorIN5boost7variantINS1_8weak_ptrINS1_8signals26detail17trackable_pointeeEEEJNS3_IvEENS5_21foreign_void_weak_ptrEEEENS_9allocatorISA_EEE16__destroy_vectorclB8ue170006Ev
000000000048eb34	ldp	x29, x30, [sp, #0x80]
000000000048eb38	ldp	x20, x19, [sp, #0x70]
000000000048eb3c	ldp	x22, x21, [sp, #0x60]
000000000048eb40	add	sp, sp, #0x90
000000000048eb44	ret
000000000048eb48	mov	x19, x0
000000000048eb4c	mov	x0, x20
000000000048eb50	bl	__ZN5boost6detail10weak_countD2Ev
000000000048eb54	add	x0, sp, #0x28
000000000048eb58	bl	__ZN5boost8signals24slotIFvN17cceMonomerLibrary10ChangeTypeENS_10shared_ptrIS2_EEENS_8functionIS6_EEED1Ev
000000000048eb5c	mov	x0, x19
000000000048eb60	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cceMonomerManager::GetLibraryIterator(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const`

- **符号原名**：`__ZNK17cceMonomerManager18GetLibraryIteratorERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：65 行

```asm
0000000000491458	sub	sp, sp, #0x90
000000000049145c	stp	x22, x21, [sp, #0x60]
0000000000491460	stp	x20, x19, [sp, #0x70]
0000000000491464	stp	x29, x30, [sp, #0x80]
0000000000491468	add	x29, sp, #0x80
000000000049146c	ldp	x19, x21, [x0, #0x20]
0000000000491470	ldrsb	w8, [x1, #0x17]
0000000000491474	tbnz	w8, #0x1f, 0x49148c
0000000000491478	ldr	q0, [x1]
000000000049147c	str	q0, [sp]
0000000000491480	ldr	x8, [x1, #0x10]
0000000000491484	str	x8, [sp, #0x10]
0000000000491488	b	0x49149c
000000000049148c	ldp	x8, x2, [x1]
0000000000491490	mov	x0, sp
0000000000491494	mov	x1, x8
0000000000491498	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
000000000049149c	cmp	x19, x21
00000000004914a0	b.eq	0x4914f8
00000000004914a4	add	x0, sp, #0x40
00000000004914a8	mov	x1, sp
00000000004914ac	bl	__ZN10UTF8StringC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000004914b0	ldr	x0, [x19]
00000000004914b4	bl	__ZNK17cceMonomerLibrary12GetNamespaceEv
00000000004914b8	mov	x1, x0
00000000004914bc	add	x0, sp, #0x20
00000000004914c0	bl	__ZN10UTF8StringC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000004914c4	add	x0, sp, #0x40
00000000004914c8	add	x1, sp, #0x20
00000000004914cc	bl	__ZNK10UTF8String16EqualsIgnoreCaseERK14UTF8StringBase
00000000004914d0	mov	x20, x0
00000000004914d4	add	x0, sp, #0x20
00000000004914d8	bl	__ZN14UTF8StringBaseD2Ev
00000000004914dc	add	x0, sp, #0x40
00000000004914e0	bl	__ZN14UTF8StringBaseD2Ev
00000000004914e4	tbnz	w20, #0x0, 0x4914f8
00000000004914e8	add	x19, x19, #0x10
00000000004914ec	cmp	x19, x21
00000000004914f0	b.ne	0x4914a4
00000000004914f4	mov	x19, x21
00000000004914f8	ldrsb	w8, [sp, #0x17]
00000000004914fc	tbz	w8, #0x1f, 0x491508
0000000000491500	ldr	x0, [sp]
0000000000491504	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000491508	mov	x0, x19
000000000049150c	ldp	x29, x30, [sp, #0x80]
0000000000491510	ldp	x20, x19, [sp, #0x70]
0000000000491514	ldp	x22, x21, [sp, #0x60]
0000000000491518	add	sp, sp, #0x90
000000000049151c	ret
0000000000491520	mov	x19, x0
0000000000491524	add	x0, sp, #0x20
0000000000491528	bl	__ZN14UTF8StringBaseD2Ev
000000000049152c	b	0x49153c
0000000000491530	mov	x19, x0
0000000000491534	b	0x491544
0000000000491538	mov	x19, x0
000000000049153c	add	x0, sp, #0x40
0000000000491540	bl	__ZN14UTF8StringBaseD2Ev
0000000000491544	ldrsb	w8, [sp, #0x17]
0000000000491548	tbz	w8, #0x1f, 0x491554
000000000049154c	ldr	x0, [sp]
0000000000491550	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000491554	mov	x0, x19
0000000000491558	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cceMonomerManager::IsReservedLibraryName(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const`

- **符号原名**：`__ZNK17cceMonomerManager21IsReservedLibraryNameERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：62 行

```asm
0000000000491a7c	sub	sp, sp, #0xa0
0000000000491a80	stp	x24, x23, [sp, #0x60]
0000000000491a84	stp	x22, x21, [sp, #0x70]
0000000000491a88	stp	x20, x19, [sp, #0x80]
0000000000491a8c	stp	x29, x30, [sp, #0x90]
0000000000491a90	add	x29, sp, #0x90
0000000000491a94	mov	x19, x1
0000000000491a98	add	x21, sp, #0x48
0000000000491a9c	add	x8, sp, #0x48
0000000000491aa0	bl	__ZNK17cceMonomerManager18GetSystemLibrariesEv
0000000000491aa4	ldp	x8, x22, [sp, #0x48]
0000000000491aa8	cmp	x8, x22
0000000000491aac	b.eq	0x491b0c
0000000000491ab0	add	x23, x8, #0x10
0000000000491ab4	add	x0, sp, #0x28
0000000000491ab8	mov	x1, x19
0000000000491abc	bl	__ZN10UTF8StringC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000491ac0	ldur	x0, [x23, #-0x10]
0000000000491ac4	bl	__ZNK17cceMonomerLibrary12GetNamespaceEv
0000000000491ac8	mov	x1, x0
0000000000491acc	add	x0, sp, #0x8
0000000000491ad0	bl	__ZN10UTF8StringC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000491ad4	add	x0, sp, #0x28
0000000000491ad8	add	x1, sp, #0x8
0000000000491adc	bl	__ZNK10UTF8String16EqualsIgnoreCaseERK14UTF8StringBase
0000000000491ae0	mov	x20, x0
0000000000491ae4	add	x0, sp, #0x8
0000000000491ae8	bl	__ZN14UTF8StringBaseD2Ev
0000000000491aec	add	x0, sp, #0x28
0000000000491af0	bl	__ZN14UTF8StringBaseD2Ev
0000000000491af4	cmp	x23, x22
0000000000491af8	cset	w8, eq
0000000000491afc	orr	w8, w20, w8
0000000000491b00	add	x23, x23, #0x10
0000000000491b04	tbz	w8, #0x0, 0x491ab4
0000000000491b08	b	0x491b10
0000000000491b0c	mov	w20, #0x0
0000000000491b10	str	x21, [sp, #0x28]
0000000000491b14	add	x0, sp, #0x28
0000000000491b18	bl	__ZNSt3__16vectorIN5boost10shared_ptrI17cceMonomerLibraryEENS_9allocatorIS4_EEE16__destroy_vectorclB8ue170006Ev
0000000000491b1c	mov	x0, x20
0000000000491b20	ldp	x29, x30, [sp, #0x90]
0000000000491b24	ldp	x20, x19, [sp, #0x80]
0000000000491b28	ldp	x22, x21, [sp, #0x70]
0000000000491b2c	ldp	x24, x23, [sp, #0x60]
0000000000491b30	add	sp, sp, #0xa0
0000000000491b34	ret
0000000000491b38	mov	x19, x0
0000000000491b3c	add	x0, sp, #0x8
0000000000491b40	bl	__ZN14UTF8StringBaseD2Ev
0000000000491b44	b	0x491b54
0000000000491b48	mov	x19, x0
0000000000491b4c	b	0x491b5c
0000000000491b50	mov	x19, x0
0000000000491b54	add	x0, sp, #0x28
0000000000491b58	bl	__ZN14UTF8StringBaseD2Ev
0000000000491b5c	add	x8, sp, #0x48
0000000000491b60	str	x8, [sp, #0x28]
0000000000491b64	add	x0, sp, #0x28
0000000000491b68	bl	__ZNSt3__16vectorIN5boost10shared_ptrI17cceMonomerLibraryEENS_9allocatorIS4_EEE16__destroy_vectorclB8ue170006Ev
0000000000491b6c	mov	x0, x19
0000000000491b70	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cceMonomerManager::CreateMonomer(boost::shared_ptr<cceMonomerTemplate const> const&)`

- **符号原名**：`__ZN17cceMonomerManager13CreateMonomerERKN5boost10shared_ptrIK18cceMonomerTemplateEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：60 行

```asm
0000000000491948	sub	sp, sp, #0x40
000000000049194c	stp	x22, x21, [sp, #0x10]
0000000000491950	stp	x20, x19, [sp, #0x20]
0000000000491954	stp	x29, x30, [sp, #0x30]
0000000000491958	add	x29, sp, #0x30
000000000049195c	mov	x20, x0
0000000000491960	mov	w0, #0xe8
0000000000491964	bl	0x889298 ; symbol stub for: __Znwm
0000000000491968	mov	x19, x0
000000000049196c	mov	w21, #0x1
0000000000491970	mov	w1, #0x1
0000000000491974	mov	w2, #0x1
0000000000491978	bl	__ZN8cceGroupC2Ebb
000000000049197c	adrp	x8, 1326 ; 0x9bf000
0000000000491980	add	x8, x8, #0x8f8
0000000000491984	add	x8, x8, #0x10
0000000000491988	stp	x8, xzr, [x19, #0x98]
000000000049198c	stp	xzr, xzr, [x19, #0xa8]
0000000000491990	adrp	x8, 1326 ; 0x9bf000
0000000000491994	add	x8, x8, #0x698
0000000000491998	add	x8, x8, #0x10
000000000049199c	str	x8, [x19]
00000000004919a0	movi.2d	v0, #0000000000000000
00000000004919a4	stur	q0, [x19, #0xb8]
00000000004919a8	stur	q0, [x19, #0xc8]
00000000004919ac	str	xzr, [x19, #0xd8]
00000000004919b0	str	w21, [x19, #0xe0]
00000000004919b4	mov	x8, sp
00000000004919b8	add	x21, x8, #0x8
00000000004919bc	ldp	x9, x8, [x20]
00000000004919c0	stp	x9, x8, [sp]
00000000004919c4	cbz	x8, 0x4919d4
00000000004919c8	add	x8, x8, #0x8
00000000004919cc	mov	w9, #0x1
00000000004919d0	ldadd	w9, w8, [x8]
00000000004919d4	mov	x1, sp
00000000004919d8	mov	x0, x19
00000000004919dc	bl	__ZN10cceMonomer18SetMonomerTemplateEN5boost10shared_ptrIK18cceMonomerTemplateEE
00000000004919e0	mov	x0, x21
00000000004919e4	bl	__ZN5boost6detail12shared_countD2Ev
00000000004919e8	ldr	x0, [x20]
00000000004919ec	bl	__ZNK18cceMonomerTemplate9GetSymbolEv
00000000004919f0	mov	x1, x0
00000000004919f4	add	x0, x19, #0x8
00000000004919f8	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000004919fc	mov	x0, x19
0000000000491a00	ldp	x29, x30, [sp, #0x30]
0000000000491a04	ldp	x20, x19, [sp, #0x20]
0000000000491a08	ldp	x22, x21, [sp, #0x10]
0000000000491a0c	add	sp, sp, #0x40
0000000000491a10	ret
0000000000491a14	mov	x20, x0
0000000000491a18	mov	x0, x21
0000000000491a1c	bl	__ZN5boost6detail12shared_countD2Ev
0000000000491a20	b	0x491a30
0000000000491a24	mov	x20, x0
0000000000491a28	mov	x0, x19
0000000000491a2c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000491a30	mov	x0, x20
0000000000491a34	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cceMonomerManager::GetSharedMonomerLibraries() const`

- **符号原名**：`__ZNK17cceMonomerManager25GetSharedMonomerLibrariesEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：59 行

```asm
000000000048f75c	sub	sp, sp, #0x50
000000000048f760	stp	x24, x23, [sp, #0x10]
000000000048f764	stp	x22, x21, [sp, #0x20]
000000000048f768	stp	x20, x19, [sp, #0x30]
000000000048f76c	stp	x29, x30, [sp, #0x40]
000000000048f770	add	x29, sp, #0x40
000000000048f774	stp	xzr, xzr, [x8]
000000000048f778	str	xzr, [x8, #0x10]
000000000048f77c	ldp	x21, x22, [x0, #0x20]
000000000048f780	cmp	x21, x22
000000000048f784	b.eq	0x48f810
000000000048f788	mov	x19, x8
000000000048f78c	mov	x8, sp
000000000048f790	add	x20, x8, #0x8
000000000048f794	mov	w23, #0x1
000000000048f798	ldr	x0, [x21]
000000000048f79c	str	x0, [sp]
000000000048f7a0	ldr	x8, [x21, #0x8]
000000000048f7a4	str	x8, [sp, #0x8]
000000000048f7a8	cbz	x8, 0x48f7b4
000000000048f7ac	add	x8, x8, #0x8
000000000048f7b0	ldadd	w23, w8, [x8]
000000000048f7b4	bl	__ZNK17cceMonomerLibrary15IsMemoryLibraryEv
000000000048f7b8	tbnz	w0, #0x0, 0x48f7fc
000000000048f7bc	ldp	x8, x9, [x19, #0x8]
000000000048f7c0	cmp	x8, x9
000000000048f7c4	b.eq	0x48f7f0
000000000048f7c8	ldr	x9, [sp]
000000000048f7cc	str	x9, [x8]
000000000048f7d0	ldr	x9, [sp, #0x8]
000000000048f7d4	str	x9, [x8, #0x8]
000000000048f7d8	cbz	x9, 0x48f7e4
000000000048f7dc	add	x9, x9, #0x8
000000000048f7e0	ldadd	w23, w9, [x9]
000000000048f7e4	add	x8, x8, #0x10
000000000048f7e8	str	x8, [x19, #0x8]
000000000048f7ec	b	0x48f7fc
000000000048f7f0	mov	x1, sp
000000000048f7f4	mov	x0, x19
000000000048f7f8	bl	__ZNSt3__16vectorIN5boost10shared_ptrI17cceMonomerLibraryEENS_9allocatorIS4_EEE21__push_back_slow_pathIRKS4_EEvOT_
000000000048f7fc	mov	x0, x20
000000000048f800	bl	__ZN5boost6detail12shared_countD2Ev
000000000048f804	add	x21, x21, #0x10
000000000048f808	cmp	x21, x22
000000000048f80c	b.ne	0x48f798
000000000048f810	ldp	x29, x30, [sp, #0x40]
000000000048f814	ldp	x20, x19, [sp, #0x30]
000000000048f818	ldp	x22, x21, [sp, #0x20]
000000000048f81c	ldp	x24, x23, [sp, #0x10]
000000000048f820	add	sp, sp, #0x50
000000000048f824	ret
000000000048f828	mov	x21, x0
000000000048f82c	mov	x0, x20
000000000048f830	bl	__ZN5boost6detail12shared_countD2Ev
000000000048f834	str	x19, [sp]
000000000048f838	mov	x0, sp
000000000048f83c	bl	__ZNSt3__16vectorIN5boost10shared_ptrI17cceMonomerLibraryEENS_9allocatorIS4_EEE16__destroy_vectorclB8ue170006Ev
000000000048f840	mov	x0, x21
000000000048f844	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cceMonomerManager::GetInMemoryLibraries() const`

- **符号原名**：`__ZNK17cceMonomerManager20GetInMemoryLibrariesEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：59 行

```asm
000000000048f848	sub	sp, sp, #0x50
000000000048f84c	stp	x24, x23, [sp, #0x10]
000000000048f850	stp	x22, x21, [sp, #0x20]
000000000048f854	stp	x20, x19, [sp, #0x30]
000000000048f858	stp	x29, x30, [sp, #0x40]
000000000048f85c	add	x29, sp, #0x40
000000000048f860	stp	xzr, xzr, [x8]
000000000048f864	str	xzr, [x8, #0x10]
000000000048f868	ldp	x21, x22, [x0, #0x20]
000000000048f86c	cmp	x21, x22
000000000048f870	b.eq	0x48f8fc
000000000048f874	mov	x19, x8
000000000048f878	mov	x8, sp
000000000048f87c	add	x20, x8, #0x8
000000000048f880	mov	w23, #0x1
000000000048f884	ldr	x0, [x21]
000000000048f888	str	x0, [sp]
000000000048f88c	ldr	x8, [x21, #0x8]
000000000048f890	str	x8, [sp, #0x8]
000000000048f894	cbz	x8, 0x48f8a0
000000000048f898	add	x8, x8, #0x8
000000000048f89c	ldadd	w23, w8, [x8]
000000000048f8a0	bl	__ZNK17cceMonomerLibrary15IsMemoryLibraryEv
000000000048f8a4	cbz	w0, 0x48f8e8
000000000048f8a8	ldp	x8, x9, [x19, #0x8]
000000000048f8ac	cmp	x8, x9
000000000048f8b0	b.eq	0x48f8dc
000000000048f8b4	ldr	x9, [sp]
000000000048f8b8	str	x9, [x8]
000000000048f8bc	ldr	x9, [sp, #0x8]
000000000048f8c0	str	x9, [x8, #0x8]
000000000048f8c4	cbz	x9, 0x48f8d0
000000000048f8c8	add	x9, x9, #0x8
000000000048f8cc	ldadd	w23, w9, [x9]
000000000048f8d0	add	x8, x8, #0x10
000000000048f8d4	str	x8, [x19, #0x8]
000000000048f8d8	b	0x48f8e8
000000000048f8dc	mov	x1, sp
000000000048f8e0	mov	x0, x19
000000000048f8e4	bl	__ZNSt3__16vectorIN5boost10shared_ptrI17cceMonomerLibraryEENS_9allocatorIS4_EEE21__push_back_slow_pathIRKS4_EEvOT_
000000000048f8e8	mov	x0, x20
000000000048f8ec	bl	__ZN5boost6detail12shared_countD2Ev
000000000048f8f0	add	x21, x21, #0x10
000000000048f8f4	cmp	x21, x22
000000000048f8f8	b.ne	0x48f884
000000000048f8fc	ldp	x29, x30, [sp, #0x40]
000000000048f900	ldp	x20, x19, [sp, #0x30]
000000000048f904	ldp	x22, x21, [sp, #0x20]
000000000048f908	ldp	x24, x23, [sp, #0x10]
000000000048f90c	add	sp, sp, #0x50
000000000048f910	ret
000000000048f914	mov	x21, x0
000000000048f918	mov	x0, x20
000000000048f91c	bl	__ZN5boost6detail12shared_countD2Ev
000000000048f920	str	x19, [sp]
000000000048f924	mov	x0, sp
000000000048f928	bl	__ZNSt3__16vectorIN5boost10shared_ptrI17cceMonomerLibraryEENS_9allocatorIS4_EEE16__destroy_vectorclB8ue170006Ev
000000000048f92c	mov	x0, x21
000000000048f930	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cceMonomerManager::GetSystemLibraries() const`

- **符号原名**：`__ZNK17cceMonomerManager18GetSystemLibrariesEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：58 行

```asm
000000000048f934	sub	sp, sp, #0x50
000000000048f938	stp	x24, x23, [sp, #0x10]
000000000048f93c	stp	x22, x21, [sp, #0x20]
000000000048f940	stp	x20, x19, [sp, #0x30]
000000000048f944	stp	x29, x30, [sp, #0x40]
000000000048f948	add	x29, sp, #0x40
000000000048f94c	stp	xzr, xzr, [x8]
000000000048f950	str	xzr, [x8, #0x10]
000000000048f954	ldp	x21, x22, [x0, #0x20]
000000000048f958	cmp	x21, x22
000000000048f95c	b.eq	0x48f9e4
000000000048f960	mov	x19, x8
000000000048f964	mov	x8, sp
000000000048f968	add	x20, x8, #0x8
000000000048f96c	mov	w23, #0x1
000000000048f970	ldr	x8, [x21]
000000000048f974	str	x8, [sp]
000000000048f978	ldr	x9, [x21, #0x8]
000000000048f97c	str	x9, [sp, #0x8]
000000000048f980	cbz	x9, 0x48f98c
000000000048f984	add	x9, x9, #0x8
000000000048f988	ldadd	w23, w9, [x9]
000000000048f98c	ldrb	w9, [x8, #0x60]
000000000048f990	cbz	w9, 0x48f9d0
000000000048f994	ldp	x9, x10, [x19, #0x8]
000000000048f998	cmp	x9, x10
000000000048f99c	b.eq	0x48f9c4
000000000048f9a0	str	x8, [x9]
000000000048f9a4	ldr	x8, [sp, #0x8]
000000000048f9a8	str	x8, [x9, #0x8]
000000000048f9ac	cbz	x8, 0x48f9b8
000000000048f9b0	add	x8, x8, #0x8
000000000048f9b4	ldadd	w23, w8, [x8]
000000000048f9b8	add	x8, x9, #0x10
000000000048f9bc	str	x8, [x19, #0x8]
000000000048f9c0	b	0x48f9d0
000000000048f9c4	mov	x1, sp
000000000048f9c8	mov	x0, x19
000000000048f9cc	bl	__ZNSt3__16vectorIN5boost10shared_ptrI17cceMonomerLibraryEENS_9allocatorIS4_EEE21__push_back_slow_pathIRKS4_EEvOT_
000000000048f9d0	mov	x0, x20
000000000048f9d4	bl	__ZN5boost6detail12shared_countD2Ev
000000000048f9d8	add	x21, x21, #0x10
000000000048f9dc	cmp	x21, x22
000000000048f9e0	b.ne	0x48f970
000000000048f9e4	ldp	x29, x30, [sp, #0x40]
000000000048f9e8	ldp	x20, x19, [sp, #0x30]
000000000048f9ec	ldp	x22, x21, [sp, #0x20]
000000000048f9f0	ldp	x24, x23, [sp, #0x10]
000000000048f9f4	add	sp, sp, #0x50
000000000048f9f8	ret
000000000048f9fc	mov	x21, x0
000000000048fa00	mov	x0, x20
000000000048fa04	bl	__ZN5boost6detail12shared_countD2Ev
000000000048fa08	str	x19, [sp]
000000000048fa0c	mov	x0, sp
000000000048fa10	bl	__ZNSt3__16vectorIN5boost10shared_ptrI17cceMonomerLibraryEENS_9allocatorIS4_EEE16__destroy_vectorclB8ue170006Ev
000000000048fa14	mov	x0, x21
000000000048fa18	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cceMonomerManager::GetLibrariesByNames(std::__1::vector<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::allocator<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>> const&) const`

- **符号原名**：`__ZNK17cceMonomerManager19GetLibrariesByNamesERKNSt3__16vectorINS0_12basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEENS5_IS7_EEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：58 行

```asm
000000000048fa1c	sub	sp, sp, #0x50
000000000048fa20	stp	x24, x23, [sp, #0x10]
000000000048fa24	stp	x22, x21, [sp, #0x20]
000000000048fa28	stp	x20, x19, [sp, #0x30]
000000000048fa2c	stp	x29, x30, [sp, #0x40]
000000000048fa30	add	x29, sp, #0x40
000000000048fa34	stp	xzr, xzr, [x8]
000000000048fa38	str	xzr, [x8, #0x10]
000000000048fa3c	ldp	x21, x23, [x1]
000000000048fa40	cmp	x21, x23
000000000048fa44	b.eq	0x48fac4
000000000048fa48	mov	x20, x0
000000000048fa4c	mov	x19, x8
000000000048fa50	mov	x8, sp
000000000048fa54	add	x22, x8, #0x8
000000000048fa58	mov	w24, #0x1
000000000048fa5c	mov	x8, sp
000000000048fa60	mov	x0, x20
000000000048fa64	mov	x1, x21
000000000048fa68	bl	__ZNK17cceMonomerManager10GetLibraryERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000048fa6c	ldr	x9, [sp]
000000000048fa70	cbz	x9, 0x48fab0
000000000048fa74	ldp	x8, x10, [x19, #0x8]
000000000048fa78	cmp	x8, x10
000000000048fa7c	b.eq	0x48faa4
000000000048fa80	str	x9, [x8]
000000000048fa84	ldr	x9, [sp, #0x8]
000000000048fa88	str	x9, [x8, #0x8]
000000000048fa8c	cbz	x9, 0x48fa98
000000000048fa90	add	x9, x9, #0x8
000000000048fa94	ldadd	w24, w9, [x9]
000000000048fa98	add	x8, x8, #0x10
000000000048fa9c	str	x8, [x19, #0x8]
000000000048faa0	b	0x48fab0
000000000048faa4	mov	x1, sp
000000000048faa8	mov	x0, x19
000000000048faac	bl	__ZNSt3__16vectorIN5boost10shared_ptrI17cceMonomerLibraryEENS_9allocatorIS4_EEE21__push_back_slow_pathIRKS4_EEvOT_
000000000048fab0	mov	x0, x22
000000000048fab4	bl	__ZN5boost6detail12shared_countD2Ev
000000000048fab8	add	x21, x21, #0x18
000000000048fabc	cmp	x21, x23
000000000048fac0	b.ne	0x48fa5c
000000000048fac4	ldp	x29, x30, [sp, #0x40]
000000000048fac8	ldp	x20, x19, [sp, #0x30]
000000000048facc	ldp	x22, x21, [sp, #0x20]
000000000048fad0	ldp	x24, x23, [sp, #0x10]
000000000048fad4	add	sp, sp, #0x50
000000000048fad8	ret
000000000048fadc	mov	x20, x0
000000000048fae0	mov	x0, x22
000000000048fae4	bl	__ZN5boost6detail12shared_countD2Ev
000000000048fae8	b	0x48faf0
000000000048faec	mov	x20, x0
000000000048faf0	str	x19, [sp]
000000000048faf4	mov	x0, sp
000000000048faf8	bl	__ZNSt3__16vectorIN5boost10shared_ptrI17cceMonomerLibraryEENS_9allocatorIS4_EEE16__destroy_vectorclB8ue170006Ev
000000000048fafc	mov	x0, x20
000000000048fb00	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cceMonomerManager::GetOrderedMonomerLibraries() const`

- **符号原名**：`__ZNK17cceMonomerManager26GetOrderedMonomerLibrariesEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：44 行

```asm
000000000048f214	sub	sp, sp, #0x40
000000000048f218	stp	x20, x19, [sp, #0x20]
000000000048f21c	stp	x29, x30, [sp, #0x30]
000000000048f220	add	x29, sp, #0x30
000000000048f224	mov	x20, x0
000000000048f228	mov	x19, x8
000000000048f22c	stp	xzr, xzr, [x8]
000000000048f230	str	xzr, [x8, #0x10]
000000000048f234	mov	x8, sp
000000000048f238	bl	__ZNK17cceMonomerManager25GetSharedMonomerLibrariesEv
000000000048f23c	ldr	x8, [x20, #0x38]!
000000000048f240	cbz	x8, 0x48f258
000000000048f244	mov	x0, x19
000000000048f248	mov	x1, x20
000000000048f24c	bl	__ZNSt3__16vectorIN5boost10shared_ptrI17cceMonomerLibraryEENS_9allocatorIS4_EEE21__push_back_slow_pathIRKS4_EEvOT_
000000000048f250	ldr	x1, [x19, #0x8]
000000000048f254	b	0x48f25c
000000000048f258	mov	x1, #0x0
000000000048f25c	ldp	x2, x3, [sp]
000000000048f260	sub	x8, x3, x2
000000000048f264	asr	x4, x8, #4
000000000048f268	mov	x0, x19
000000000048f26c	bl	__ZNSt3__16vectorIN5boost10shared_ptrI17cceMonomerLibraryEENS_9allocatorIS4_EEE18__insert_with_sizeB8ue170006INS_11__wrap_iterIPS4_EESB_EESB_NS9_IPKS4_EET_T0_l
000000000048f270	mov	x8, sp
000000000048f274	str	x8, [sp, #0x18]
000000000048f278	add	x0, sp, #0x18
000000000048f27c	bl	__ZNSt3__16vectorIN5boost10shared_ptrI17cceMonomerLibraryEENS_9allocatorIS4_EEE16__destroy_vectorclB8ue170006Ev
000000000048f280	ldp	x29, x30, [sp, #0x30]
000000000048f284	ldp	x20, x19, [sp, #0x20]
000000000048f288	add	sp, sp, #0x40
000000000048f28c	ret
000000000048f290	b	0x48f294
000000000048f294	mov	x20, x0
000000000048f298	mov	x8, sp
000000000048f29c	str	x8, [sp, #0x18]
000000000048f2a0	add	x0, sp, #0x18
000000000048f2a4	bl	__ZNSt3__16vectorIN5boost10shared_ptrI17cceMonomerLibraryEENS_9allocatorIS4_EEE16__destroy_vectorclB8ue170006Ev
000000000048f2a8	b	0x48f2b0
000000000048f2ac	mov	x20, x0
000000000048f2b0	str	x19, [sp]
000000000048f2b4	mov	x0, sp
000000000048f2b8	bl	__ZNSt3__16vectorIN5boost10shared_ptrI17cceMonomerLibraryEENS_9allocatorIS4_EEE16__destroy_vectorclB8ue170006Ev
000000000048f2bc	mov	x0, x20
000000000048f2c0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cceMonomerManager::MakeEmptyMonomerTemplate(cceMonomerIdentifier const&)`

- **符号原名**：`__ZN17cceMonomerManager24MakeEmptyMonomerTemplateERK20cceMonomerIdentifier`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：40 行

```asm
000000000048fb04	stp	x22, x21, [sp, #-0x30]!
000000000048fb08	stp	x20, x19, [sp, #0x10]
000000000048fb0c	stp	x29, x30, [sp, #0x20]
000000000048fb10	add	x29, sp, #0x20
000000000048fb14	mov	x20, x0
000000000048fb18	mov	x19, x8
000000000048fb1c	bl	__ZN5boost11make_sharedI18cceMonomerTemplateJEEENS_6detail15sp_if_not_arrayIT_E4typeEDpOT0_
000000000048fb20	ldr	x21, [x19]
000000000048fb24	mov	x0, x20
000000000048fb28	bl	__ZNK20cceMonomerIdentifier9GetSymbolEv
000000000048fb2c	mov	x1, x0
000000000048fb30	mov	x0, x21
000000000048fb34	bl	__ZN18cceMonomerTemplate9SetSymbolERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000048fb38	ldr	x21, [x19]
000000000048fb3c	mov	x0, x20
000000000048fb40	bl	__ZNK20cceMonomerIdentifier14GetPolymerTypeEv
000000000048fb44	mov	x1, x0
000000000048fb48	mov	x0, x21
000000000048fb4c	bl	__ZN18cceMonomerTemplate14SetPolymerTypeE14ccePolymerType
000000000048fb50	ldr	x21, [x19]
000000000048fb54	mov	x0, x20
000000000048fb58	bl	__ZNK20cceMonomerIdentifier14GetMonomerTypeEv
000000000048fb5c	mov	x1, x0
000000000048fb60	mov	x0, x21
000000000048fb64	bl	__ZN18cceMonomerTemplate14SetMonomerTypeE14cceMonomerType
000000000048fb68	ldr	x21, [x19]
000000000048fb6c	mov	x0, x20
000000000048fb70	bl	__ZNK20cceMonomerIdentifier12GetNamespaceEv
000000000048fb74	mov	x1, x0
000000000048fb78	mov	x0, x21
000000000048fb7c	bl	__ZN18cceMonomerTemplate12SetNamespaceERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000048fb80	ldp	x29, x30, [sp, #0x20]
000000000048fb84	ldp	x20, x19, [sp, #0x10]
000000000048fb88	ldp	x22, x21, [sp], #0x30
000000000048fb8c	ret
000000000048fb90	mov	x20, x0
000000000048fb94	add	x0, x19, #0x8
000000000048fb98	bl	__ZN5boost6detail12shared_countD2Ev
000000000048fb9c	mov	x0, x20
000000000048fba0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cceMonomerManager::~cceMonomerManager()`

- **符号原名**：`__ZN17cceMonomerManagerD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：32 行

```asm
0000000000492640	sub	sp, sp, #0x30
0000000000492644	stp	x20, x19, [sp, #0x10]
0000000000492648	stp	x29, x30, [sp, #0x20]
000000000049264c	add	x29, sp, #0x20
0000000000492650	mov	x19, x0
0000000000492654	adrp	x8, 1335 ; 0x9c9000
0000000000492658	add	x8, x8, #0x930
000000000049265c	str	x8, [x0]
0000000000492660	adrp	x8, 1333 ; 0x9c7000
0000000000492664	add	x8, x8, #0xfa0
0000000000492668	add	x8, x8, #0x10
000000000049266c	str	x8, [x0, #0x48]
0000000000492670	add	x0, x0, #0x58
0000000000492674	bl	__ZN5boost6detail12shared_countD2Ev
0000000000492678	add	x0, x19, #0x40
000000000049267c	bl	__ZN5boost6detail12shared_countD2Ev
0000000000492680	add	x8, x19, #0x20
0000000000492684	str	x8, [sp, #0x8]
0000000000492688	add	x0, sp, #0x8
000000000049268c	bl	__ZNSt3__16vectorIN5boost10shared_ptrI17cceMonomerLibraryEENS_9allocatorIS4_EEE16__destroy_vectorclB8ue170006Ev
0000000000492690	adrp	x8, 1335 ; 0x9c9000
0000000000492694	add	x8, x8, #0xaa8
0000000000492698	add	x8, x8, #0x10
000000000049269c	str	x8, [x19, #0x8]
00000000004926a0	add	x0, x19, #0x18
00000000004926a4	bl	__ZN5boost6detail12shared_countD2Ev
00000000004926a8	mov	x0, x19
00000000004926ac	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004926b0	ldp	x29, x30, [sp, #0x20]
00000000004926b4	ldp	x20, x19, [sp, #0x10]
00000000004926b8	add	sp, sp, #0x30
00000000004926bc	ret
```

### `cceMonomerManager::~cceMonomerManager()`

- **符号原名**：`__ZN17cceMonomerManagerD1Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：31 行

```asm
00000000004925c4	sub	sp, sp, #0x30
00000000004925c8	stp	x20, x19, [sp, #0x10]
00000000004925cc	stp	x29, x30, [sp, #0x20]
00000000004925d0	add	x29, sp, #0x20
00000000004925d4	mov	x19, x0
00000000004925d8	adrp	x8, 1335 ; 0x9c9000
00000000004925dc	add	x8, x8, #0x930
00000000004925e0	str	x8, [x0]
00000000004925e4	adrp	x8, 1333 ; 0x9c7000
00000000004925e8	add	x8, x8, #0xfa0
00000000004925ec	add	x8, x8, #0x10
00000000004925f0	str	x8, [x0, #0x48]
00000000004925f4	add	x0, x0, #0x58
00000000004925f8	bl	__ZN5boost6detail12shared_countD2Ev
00000000004925fc	add	x0, x19, #0x40
0000000000492600	bl	__ZN5boost6detail12shared_countD2Ev
0000000000492604	add	x8, x19, #0x20
0000000000492608	str	x8, [sp, #0x8]
000000000049260c	add	x0, sp, #0x8
0000000000492610	bl	__ZNSt3__16vectorIN5boost10shared_ptrI17cceMonomerLibraryEENS_9allocatorIS4_EEE16__destroy_vectorclB8ue170006Ev
0000000000492614	adrp	x8, 1335 ; 0x9c9000
0000000000492618	add	x8, x8, #0xaa8
000000000049261c	add	x8, x8, #0x10
0000000000492620	str	x8, [x19, #0x8]
0000000000492624	add	x0, x19, #0x18
0000000000492628	bl	__ZN5boost6detail12shared_countD2Ev
000000000049262c	mov	x0, x19
0000000000492630	ldp	x29, x30, [sp, #0x20]
0000000000492634	ldp	x20, x19, [sp, #0x10]
0000000000492638	add	sp, sp, #0x30
000000000049263c	ret
```

### `cceMonomerManager::GetUserLibrary() const`

- **符号原名**：`__ZNK17cceMonomerManager14GetUserLibraryEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：29 行

```asm
000000000048eee8	sub	sp, sp, #0x40
000000000048eeec	stp	x20, x19, [sp, #0x20]
000000000048eef0	stp	x29, x30, [sp, #0x30]
000000000048eef4	add	x29, sp, #0x30
000000000048eef8	mov	x19, x0
000000000048eefc	mov	x20, x8
000000000048ef00	adrp	x1, 1180 ; 0x92a000
000000000048ef04	add	x1, x1, #0x6d7 ; literal pool for: "User"
000000000048ef08	add	x0, sp, #0x8
000000000048ef0c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000048ef10	add	x1, sp, #0x8
000000000048ef14	mov	x8, x20
000000000048ef18	mov	x0, x19
000000000048ef1c	bl	__ZNK17cceMonomerManager10GetLibraryERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000048ef20	ldrsb	w8, [sp, #0x1f]
000000000048ef24	tbz	w8, #0x1f, 0x48ef30
000000000048ef28	ldr	x0, [sp, #0x8]
000000000048ef2c	bl	0x889280 ; symbol stub for: __ZdlPv
000000000048ef30	ldp	x29, x30, [sp, #0x30]
000000000048ef34	ldp	x20, x19, [sp, #0x20]
000000000048ef38	add	sp, sp, #0x40
000000000048ef3c	ret
000000000048ef40	mov	x19, x0
000000000048ef44	ldrsb	w8, [sp, #0x1f]
000000000048ef48	tbz	w8, #0x1f, 0x48ef54
000000000048ef4c	ldr	x0, [sp, #0x8]
000000000048ef50	bl	0x889280 ; symbol stub for: __ZdlPv
000000000048ef54	mov	x0, x19
000000000048ef58	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cceMonomerManager::NotifyLibraryAdded(boost::shared_ptr<cceMonomerLibrary> const&) const`

- **符号原名**：`__ZNK17cceMonomerManager18NotifyLibraryAddedERKN5boost10shared_ptrI17cceMonomerLibraryEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：27 行

```asm
000000000048eb64	sub	sp, sp, #0x30
000000000048eb68	stp	x20, x19, [sp, #0x10]
000000000048eb6c	stp	x29, x30, [sp, #0x20]
000000000048eb70	add	x29, sp, #0x20
000000000048eb74	add	x0, x0, #0x48
000000000048eb78	ldp	x9, x8, [x1]
000000000048eb7c	mov	x10, sp
000000000048eb80	add	x19, x10, #0x8
000000000048eb84	stp	x9, x8, [sp]
000000000048eb88	cbz	x8, 0x48eb98
000000000048eb8c	add	x8, x8, #0x8
000000000048eb90	mov	w9, #0x1
000000000048eb94	ldadd	w9, w8, [x8]
000000000048eb98	mov	x2, sp
000000000048eb9c	mov	w1, #0x0
000000000048eba0	bl	__ZNK5boost8signals26signalIFvN17cceMonomerLibrary10ChangeTypeENS_10shared_ptrIS2_EEENS0_19optional_last_valueIvEEiNSt3__14lessIiEENS_8functionIS6_EENSC_IFvRKNS0_10connectionES3_S5_EEENS0_5mutexEEclES3_S5_
000000000048eba4	mov	x0, x19
000000000048eba8	bl	__ZN5boost6detail12shared_countD2Ev
000000000048ebac	ldp	x29, x30, [sp, #0x20]
000000000048ebb0	ldp	x20, x19, [sp, #0x10]
000000000048ebb4	add	sp, sp, #0x30
000000000048ebb8	ret
000000000048ebbc	mov	x20, x0
000000000048ebc0	mov	x0, x19
000000000048ebc4	bl	__ZN5boost6detail12shared_countD2Ev
000000000048ebc8	mov	x0, x20
000000000048ebcc	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cceMonomerManager::HandleLibraryChanged(cceMonomerLibrary::ChangeType, boost::shared_ptr<cceMonomerLibrary>)`

- **符号原名**：`__ZN17cceMonomerManager20HandleLibraryChangedEN17cceMonomerLibrary10ChangeTypeEN5boost10shared_ptrIS0_EE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：26 行

```asm
000000000048ebd0	sub	sp, sp, #0x30
000000000048ebd4	stp	x20, x19, [sp, #0x10]
000000000048ebd8	stp	x29, x30, [sp, #0x20]
000000000048ebdc	add	x29, sp, #0x20
000000000048ebe0	add	x0, x0, #0x48
000000000048ebe4	ldp	x9, x8, [x2]
000000000048ebe8	mov	x10, sp
000000000048ebec	add	x19, x10, #0x8
000000000048ebf0	stp	x9, x8, [sp]
000000000048ebf4	cbz	x8, 0x48ec04
000000000048ebf8	add	x8, x8, #0x8
000000000048ebfc	mov	w9, #0x1
000000000048ec00	ldadd	w9, w8, [x8]
000000000048ec04	mov	x2, sp
000000000048ec08	bl	__ZN5boost8signals26signalIFvN17cceMonomerLibrary10ChangeTypeENS_10shared_ptrIS2_EEENS0_19optional_last_valueIvEEiNSt3__14lessIiEENS_8functionIS6_EENSC_IFvRKNS0_10connectionES3_S5_EEENS0_5mutexEEclES3_S5_
000000000048ec0c	mov	x0, x19
000000000048ec10	bl	__ZN5boost6detail12shared_countD2Ev
000000000048ec14	ldp	x29, x30, [sp, #0x20]
000000000048ec18	ldp	x20, x19, [sp, #0x10]
000000000048ec1c	add	sp, sp, #0x30
000000000048ec20	ret
000000000048ec24	mov	x20, x0
000000000048ec28	mov	x0, x19
000000000048ec2c	bl	__ZN5boost6detail12shared_countD2Ev
000000000048ec30	mov	x0, x20
000000000048ec34	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cceMonomerManager::GetOrderedMonomerLibraryNamespaces() const`

- **符号原名**：`__ZNK17cceMonomerManager34GetOrderedMonomerLibraryNamespacesEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：24 行

```asm
0000000000491664	sub	sp, sp, #0x40
0000000000491668	stp	x20, x19, [sp, #0x20]
000000000049166c	stp	x29, x30, [sp, #0x30]
0000000000491670	add	x29, sp, #0x30
0000000000491674	mov	x19, x8
0000000000491678	mov	x20, sp
000000000049167c	mov	x8, sp
0000000000491680	bl	__ZNK17cceMonomerManager26GetOrderedMonomerLibrariesEv
0000000000491684	mov	x0, sp
0000000000491688	mov	x8, x19
000000000049168c	bl	__ZN12_GLOBAL__N_125GetNamespacesForLibrariesERKNSt3__16vectorIN5boost10shared_ptrI17cceMonomerLibraryEENS0_9allocatorIS5_EEEE
0000000000491690	str	x20, [sp, #0x18]
0000000000491694	add	x0, sp, #0x18
0000000000491698	bl	__ZNSt3__16vectorIN5boost10shared_ptrI17cceMonomerLibraryEENS_9allocatorIS4_EEE16__destroy_vectorclB8ue170006Ev
000000000049169c	ldp	x29, x30, [sp, #0x30]
00000000004916a0	ldp	x20, x19, [sp, #0x20]
00000000004916a4	add	sp, sp, #0x40
00000000004916a8	ret
00000000004916ac	mov	x19, x0
00000000004916b0	str	x20, [sp, #0x18]
00000000004916b4	add	x0, sp, #0x18
00000000004916b8	bl	__ZNSt3__16vectorIN5boost10shared_ptrI17cceMonomerLibraryEENS_9allocatorIS4_EEE16__destroy_vectorclB8ue170006Ev
00000000004916bc	mov	x0, x19
00000000004916c0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cceMonomerManager::GetSharedMonomerLibraryNamespaces() const`

- **符号原名**：`__ZNK17cceMonomerManager33GetSharedMonomerLibraryNamespacesEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：24 行

```asm
0000000000491790	sub	sp, sp, #0x40
0000000000491794	stp	x20, x19, [sp, #0x20]
0000000000491798	stp	x29, x30, [sp, #0x30]
000000000049179c	add	x29, sp, #0x30
00000000004917a0	mov	x19, x8
00000000004917a4	mov	x20, sp
00000000004917a8	mov	x8, sp
00000000004917ac	bl	__ZNK17cceMonomerManager25GetSharedMonomerLibrariesEv
00000000004917b0	mov	x0, sp
00000000004917b4	mov	x8, x19
00000000004917b8	bl	__ZN12_GLOBAL__N_125GetNamespacesForLibrariesERKNSt3__16vectorIN5boost10shared_ptrI17cceMonomerLibraryEENS0_9allocatorIS5_EEEE
00000000004917bc	str	x20, [sp, #0x18]
00000000004917c0	add	x0, sp, #0x18
00000000004917c4	bl	__ZNSt3__16vectorIN5boost10shared_ptrI17cceMonomerLibraryEENS_9allocatorIS4_EEE16__destroy_vectorclB8ue170006Ev
00000000004917c8	ldp	x29, x30, [sp, #0x30]
00000000004917cc	ldp	x20, x19, [sp, #0x20]
00000000004917d0	add	sp, sp, #0x40
00000000004917d4	ret
00000000004917d8	mov	x19, x0
00000000004917dc	str	x20, [sp, #0x18]
00000000004917e0	add	x0, sp, #0x18
00000000004917e4	bl	__ZNSt3__16vectorIN5boost10shared_ptrI17cceMonomerLibraryEENS_9allocatorIS4_EEE16__destroy_vectorclB8ue170006Ev
00000000004917e8	mov	x0, x19
00000000004917ec	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cceMonomerManager::GetLibrary(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const`

- **符号原名**：`__ZNK17cceMonomerManager10GetLibraryERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：23 行

```asm
000000000048ef5c	stp	x20, x19, [sp, #-0x20]!
000000000048ef60	stp	x29, x30, [sp, #0x10]
000000000048ef64	add	x29, sp, #0x10
000000000048ef68	mov	x20, x0
000000000048ef6c	mov	x19, x8
000000000048ef70	stp	xzr, xzr, [x8]
000000000048ef74	bl	__ZNK17cceMonomerManager18GetLibraryIteratorERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000048ef78	mov	x1, x0
000000000048ef7c	ldr	x8, [x20, #0x28]
000000000048ef80	cmp	x8, x1
000000000048ef84	b.eq	0x48ef98
000000000048ef88	mov	x0, x19
000000000048ef8c	ldp	x29, x30, [sp, #0x10]
000000000048ef90	ldp	x20, x19, [sp], #0x20
000000000048ef94	b	__ZN5boost10shared_ptrI17cceMonomerLibraryEaSERKS2_
000000000048ef98	ldp	x29, x30, [sp, #0x10]
000000000048ef9c	ldp	x20, x19, [sp], #0x20
000000000048efa0	ret
000000000048efa4	mov	x20, x0
000000000048efa8	add	x0, x19, #0x8
000000000048efac	bl	__ZN5boost6detail12shared_countD2Ev
000000000048efb0	mov	x0, x20
000000000048efb4	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cceMonomerManager::SetContextualInMemoryLibrary(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN17cceMonomerManager28SetContextualInMemoryLibraryERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：23 行

```asm
00000000004915ac	sub	sp, sp, #0x40
00000000004915b0	stp	x20, x19, [sp, #0x20]
00000000004915b4	stp	x29, x30, [sp, #0x30]
00000000004915b8	add	x29, sp, #0x30
00000000004915bc	mov	x19, x0
00000000004915c0	mov	x20, sp
00000000004915c4	mov	x8, sp
00000000004915c8	bl	__ZNK17cceMonomerManager10GetLibraryERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000004915cc	add	x8, sp, #0x10
00000000004915d0	add	x0, x8, #0x8
00000000004915d4	add	x20, x20, #0x8
00000000004915d8	ldp	x8, x9, [sp]
00000000004915dc	stp	xzr, xzr, [sp]
00000000004915e0	ldp	x10, x11, [x19, #0x38]
00000000004915e4	stp	x8, x9, [x19, #0x38]
00000000004915e8	stp	x10, x11, [sp, #0x10]
00000000004915ec	bl	__ZN5boost6detail12shared_countD2Ev
00000000004915f0	mov	x0, x20
00000000004915f4	bl	__ZN5boost6detail12shared_countD2Ev
00000000004915f8	ldp	x29, x30, [sp, #0x30]
00000000004915fc	ldp	x20, x19, [sp, #0x20]
0000000000491600	add	sp, sp, #0x40
0000000000491604	ret
```

### `cceMonomerManager::RemoveAllLibraries()`

- **符号原名**：`__ZN17cceMonomerManager18RemoveAllLibrariesEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：20 行

```asm
000000000049155c	stp	x20, x19, [sp, #-0x20]!
0000000000491560	stp	x29, x30, [sp, #0x10]
0000000000491564	add	x29, sp, #0x10
0000000000491568	ldp	x8, x9, [x0, #0x20]
000000000049156c	cmp	x8, x9
0000000000491570	b.eq	0x4915a0
0000000000491574	mov	x19, x0
0000000000491578	ldr	x0, [x8]
000000000049157c	bl	__ZNK17cceMonomerLibrary12GetNamespaceEv
0000000000491580	mov	x1, x0
0000000000491584	ldr	x8, [x19]
0000000000491588	ldr	x8, [x8, #0x28]
000000000049158c	mov	x0, x19
0000000000491590	blr	x8
0000000000491594	ldp	x8, x9, [x19, #0x20]
0000000000491598	cmp	x8, x9
000000000049159c	b.ne	0x491578
00000000004915a0	ldp	x29, x30, [sp, #0x10]
00000000004915a4	ldp	x20, x19, [sp], #0x20
00000000004915a8	ret
```

### `cceMonomerManager::LibraryExists(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const`

- **符号原名**：`__ZNK17cceMonomerManager13LibraryExistsERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：17 行

```asm
0000000000491a38	sub	sp, sp, #0x30
0000000000491a3c	stp	x20, x19, [sp, #0x10]
0000000000491a40	stp	x29, x30, [sp, #0x20]
0000000000491a44	add	x29, sp, #0x20
0000000000491a48	mov	x20, sp
0000000000491a4c	mov	x8, sp
0000000000491a50	bl	__ZNK17cceMonomerManager10GetLibraryERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000491a54	ldr	x8, [sp]
0000000000491a58	cmp	x8, #0x0
0000000000491a5c	cset	w19, ne
0000000000491a60	add	x0, x20, #0x8
0000000000491a64	bl	__ZN5boost6detail12shared_countD2Ev
0000000000491a68	mov	x0, x19
0000000000491a6c	ldp	x29, x30, [sp, #0x20]
0000000000491a70	ldp	x20, x19, [sp, #0x10]
0000000000491a74	add	sp, sp, #0x30
0000000000491a78	ret
```

### `cceMonomerManager::AddLibrary(boost::shared_ptr<cceMonomerLibrary> const&)`

- **符号原名**：`__ZN17cceMonomerManager10AddLibraryERKN5boost10shared_ptrI17cceMonomerLibraryEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：11 行

```asm
000000000048ea10	stp	x20, x19, [sp, #-0x20]!
000000000048ea14	stp	x29, x30, [sp, #0x10]
000000000048ea18	add	x29, sp, #0x10
000000000048ea1c	mov	x19, x1
000000000048ea20	mov	x20, x0
000000000048ea24	bl	__ZN17cceMonomerManager22AddAndSubscribeLibraryERKN5boost10shared_ptrI17cceMonomerLibraryEE
000000000048ea28	mov	x0, x20
000000000048ea2c	mov	x1, x19
000000000048ea30	ldp	x29, x30, [sp, #0x10]
000000000048ea34	ldp	x20, x19, [sp], #0x20
000000000048ea38	b	__ZNK17cceMonomerManager18NotifyLibraryAddedERKN5boost10shared_ptrI17cceMonomerLibraryEE
```

