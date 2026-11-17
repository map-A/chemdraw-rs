# 类反汇编规范：`MonomerHandler`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：27

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `MonomerHandler::MonomerHandler()` | 1 | Trivial/Inline |
| `MonomerHandler::MonomerHandler()` | 1 | Trivial/Inline |
| `MonomerHandler::GetInstance()` | 18 | Medium |
| `MonomerHandler::GetMonomerTemplate(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, ccePolymerType, cceMonomerType, std::__1::vector<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::allocator<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>> const*)` | 108 | Complex |
| `MonomerHandler::GetMonomerDocument(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, ccePolymerType, cceMonomerType, std::__1::vector<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::allocator<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>> const*)` | 40 | Complex |
| `MonomerHandler::GetMonomerAttachments(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, ccePolymerType, cceMonomerType, std::__1::vector<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::allocator<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>> const*)` | 37 | Complex |
| `MonomerHandler::PolymerTypeToAtomType(ccePolymerType)` | 8 | Medium |
| `MonomerHandler::AtomTypeToPolymerType(AtomType)` | 9 | Medium |
| `MonomerHandler::ConnectionTypeToPolymerType(CDXExternalConnectionType)` | 31 | Medium |
| `MonomerHandler::PolymerTypeToConnectionType(ccePolymerType)` | 33 | Complex |
| `MonomerHandler::GetMonomerPolymerType(cceMonomer const&)` | 57 | Complex |
| `MonomerHandler::IsInlineMonomer(CDAtom const&)` | 36 | Complex |
| `MonomerHandler::GetMonomerTag(CDAtom const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>)` | 23 | Medium |
| `MonomerHandler::GetMonomerConnectionType(CDAtom const&)` | 15 | Medium |
| `MonomerHandler::GetMonomerAtomLabel(CDAtom const&)` | 17 | Medium |
| `MonomerHandler::GetUniqueNameForInlineMonomerInSequence(CDAtom const&)` | 202 | Complex |
| `MonomerHandler::FindNextMonomerName(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, ccePolymerType, cceMonomerType, DocumentBase&, std::__1::vector<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::allocator<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>>*)` | 116 | Complex |
| `MonomerHandler::HandleMonomerChange(DocumentMac&)` | 306 | Complex |
| `MonomerHandler::RenameMonomer(CDAtom&)` | 108 | Complex |
| `MonomerHandler::RenameMonomerWithMessage(CDAtom&)` | 145 | Complex |
| `MonomerHandler::SetInlineFlagForMonomer(CDAtom const&, bool)` | 51 | Complex |
| `MonomerHandler::GetMonomerChangeWarningMessage()` | 4 | Trivial/Inline |
| `MonomerHandler::GetLeavingGroup(CDAtom const&, unsigned long)` | 126 | Complex |
| `MonomerHandler::AddAttachmentToContractedMonomer(CDAtom&, CDAtom&, unsigned long)` | 166 | Complex |
| `MonomerHandler::CalcAttachmentPointAtomType(CDAtom&, unsigned long)` | 73 | Complex |
| `MonomerHandler::RemoveInnerAtomsFromExpandedMonomer(CDAtom&, CDBond&, CDAtom&)` | 155 | Complex |
| `MonomerHandler::IsMonomerNameInUse(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, ccePolymerType, cceMonomerType, std::__1::vector<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::allocator<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>>*)` | 31 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `MonomerHandler::HandleMonomerChange(DocumentMac&)`

- **符号原名**：`__ZN14MonomerHandler19HandleMonomerChangeER11DocumentMac`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：306 行

```asm
00000000000d2b20	sub	sp, sp, #0x130
00000000000d2b24	stp	x28, x27, [sp, #0xd0]
00000000000d2b28	stp	x26, x25, [sp, #0xe0]
00000000000d2b2c	stp	x24, x23, [sp, #0xf0]
00000000000d2b30	stp	x22, x21, [sp, #0x100]
00000000000d2b34	stp	x20, x19, [sp, #0x110]
00000000000d2b38	stp	x29, x30, [sp, #0x120]
00000000000d2b3c	add	x29, sp, #0x120
00000000000d2b40	adrp	x8, 1448 ; 0x67a000
00000000000d2b44	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
00000000000d2b48	ldr	x8, [x8]
00000000000d2b4c	stur	x8, [x29, #-0x60]
00000000000d2b50	adrp	x27, 1594 ; 0x70c000
00000000000d2b54	ldrb	w8, [x27, #0x8b8]
00000000000d2b58	ldrb	w9, [x0, #0x278]
00000000000d2b5c	orr	w8, w8, w9
00000000000d2b60	cbnz	w8, 0xd2edc
00000000000d2b64	mov	x19, x0
00000000000d2b68	bl	__ZN12DocumentBase14IsEditingTitleEv
00000000000d2b6c	tbnz	w0, #0x0, 0xd2edc
00000000000d2b70	ldrb	w25, [x27, #0x8b8]
00000000000d2b74	mov	w8, #0x1
00000000000d2b78	strb	w8, [x27, #0x8b8]
00000000000d2b7c	mov	x0, x19
00000000000d2b80	str	w25, [sp, #0x4]
00000000000d2b84	bl	__ZN12DocumentBase11GetMainPageEv
00000000000d2b88	add	x8, sp, #0x88
00000000000d2b8c	stp	xzr, xzr, [sp, #0x90]
00000000000d2b90	add	x8, x8, #0x8
00000000000d2b94	str	x8, [sp, #0x88]
00000000000d2b98	add	x1, x0, #0xd98
00000000000d2b9c	add	x20, sp, #0x70
00000000000d2ba0	add	x0, sp, #0x70
00000000000d2ba4	bl	__ZNSt3__13setIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEEC2B8ue170006ERKS7_
00000000000d2ba8	ldr	x24, [sp, #0x70]
00000000000d2bac	add	x23, x20, #0x8
00000000000d2bb0	cmp	x24, x23
00000000000d2bb4	b.eq	0xd2c58
00000000000d2bb8	adrp	x20, 1473 ; 0x693000
00000000000d2bbc	add	x20, x20, #0x818
00000000000d2bc0	adrp	x21, 1478 ; 0x698000
00000000000d2bc4	add	x21, x21, #0x948
00000000000d2bc8	ldr	x0, [x24, #0x20]
00000000000d2bcc	cbz	x0, 0xd2c20
00000000000d2bd0	mov	x1, x20
00000000000d2bd4	mov	x2, x21
00000000000d2bd8	mov	x3, #0x0
00000000000d2bdc	bl	0x575a64 ; symbol stub for: ___dynamic_cast
00000000000d2be0	cbz	x0, 0xd2c20
00000000000d2be4	mov	x22, x0
00000000000d2be8	bl	__ZNK6CDBond14IsHydrogenBondEv
00000000000d2bec	cbz	w0, 0xd2c20
00000000000d2bf0	ldr	x8, [x22, #0xf0]
00000000000d2bf4	str	x8, [sp, #0x58]
00000000000d2bf8	add	x0, sp, #0x88
00000000000d2bfc	add	x1, sp, #0x58
00000000000d2c00	add	x2, sp, #0x58
00000000000d2c04	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
00000000000d2c08	ldr	x8, [x22, #0xf8]
00000000000d2c0c	str	x8, [sp, #0x58]
00000000000d2c10	add	x0, sp, #0x88
00000000000d2c14	add	x1, sp, #0x58
00000000000d2c18	add	x2, sp, #0x58
00000000000d2c1c	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
00000000000d2c20	ldr	x9, [x24, #0x8]
00000000000d2c24	cbz	x9, 0xd2c38
00000000000d2c28	mov	x8, x9
00000000000d2c2c	ldr	x9, [x9]
00000000000d2c30	cbnz	x9, 0xd2c28
00000000000d2c34	b	0xd2c4c
00000000000d2c38	ldr	x8, [x24, #0x10]
00000000000d2c3c	ldr	x9, [x8]
00000000000d2c40	cmp	x9, x24
00000000000d2c44	mov	x24, x8
00000000000d2c48	b.ne	0xd2c38
00000000000d2c4c	mov	x24, x8
00000000000d2c50	cmp	x8, x23
00000000000d2c54	b.ne	0xd2bc8
00000000000d2c58	add	x0, sp, #0x70
00000000000d2c5c	add	x1, sp, #0x88
00000000000d2c60	bl	0x573688 ; symbol stub for: __ZN11CDObjectSetI8CDObjectE8SubtractERKS1_
00000000000d2c64	bl	__ZN17LocatableServiceTI17cceMonomerManagerE10GetServiceEv
00000000000d2c68	add	x8, sp, #0x58
00000000000d2c6c	bl	0x574de0 ; symbol stub for: __ZNK17cceMonomerManager33GetSharedMonomerLibraryNamespacesEv
00000000000d2c70	add	x1, x19, #0x330
00000000000d2c74	ldp	x20, x8, [sp, #0x60]
00000000000d2c78	cmp	x20, x8
00000000000d2c7c	b.eq	0xd2c9c
00000000000d2c80	ldrsb	w8, [x19, #0x347]
00000000000d2c84	tbnz	w8, #0x1f, 0xd2ca8
00000000000d2c88	ldr	q0, [x1]
00000000000d2c8c	ldr	x8, [x1, #0x10]
00000000000d2c90	str	x8, [x20, #0x10]
00000000000d2c94	str	q0, [x20]
00000000000d2c98	b	0xd2cb8
00000000000d2c9c	add	x0, sp, #0x58
00000000000d2ca0	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE21__push_back_slow_pathIRKS6_EEvOT_
00000000000d2ca4	b	0xd2cc0
00000000000d2ca8	ldr	x1, [x19, #0x330]
00000000000d2cac	ldr	x2, [x19, #0x338]
00000000000d2cb0	mov	x0, x20
00000000000d2cb4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000000d2cb8	add	x8, x20, #0x18
00000000000d2cbc	str	x8, [sp, #0x60]
00000000000d2cc0	ldr	x8, [sp, #0x80]
00000000000d2cc4	cbz	x8, 0xd2eac
00000000000d2cc8	mov	w20, #0x0
00000000000d2ccc	add	x28, sp, #0x40
00000000000d2cd0	add	x22, x28, #0x8
00000000000d2cd4	sub	x8, x29, #0x70
00000000000d2cd8	add	x9, x8, #0x8
00000000000d2cdc	add	x8, sp, #0x30
00000000000d2ce0	add	x19, x8, #0x8
00000000000d2ce4	add	x8, sp, #0x18
00000000000d2ce8	add	x8, x8, #0x8
00000000000d2cec	stp	x8, x9, [sp, #0x8]
00000000000d2cf0	adrp	x23, 1473 ; 0x693000
00000000000d2cf4	add	x23, x23, #0x818
00000000000d2cf8	adrp	x24, 1475 ; 0x695000
00000000000d2cfc	add	x24, x24, #0xa68
00000000000d2d00	ldr	x8, [sp, #0x70]
00000000000d2d04	ldr	x26, [x8, #0x20]
00000000000d2d08	cbz	x26, 0xd2d28
00000000000d2d0c	mov	x0, x26
00000000000d2d10	mov	x1, x23
00000000000d2d14	mov	x2, x24
00000000000d2d18	mov	x3, #0x0
00000000000d2d1c	bl	0x575a64 ; symbol stub for: ___dynamic_cast
00000000000d2d20	mov	x25, x0
00000000000d2d24	b	0xd2d2c
00000000000d2d28	mov	x25, #0x0
00000000000d2d2c	add	x0, sp, #0x70
00000000000d2d30	mov	x1, x26
00000000000d2d34	bl	__ZN5CDSetI8CDObject16CDInstanceIDLessIS0_EE6removeEPS0_
00000000000d2d38	cbz	x25, 0xd2ea4
00000000000d2d3c	mov	x0, x25
00000000000d2d40	bl	__ZNK6CDAtom13IsBlobMonomerEv
00000000000d2d44	tbnz	w0, #0x0, 0xd2ea4
00000000000d2d48	mov	x0, x25
00000000000d2d4c	bl	__ZNK6CDAtom23IsInExpandedHELMMonomerEv
00000000000d2d50	tbnz	w0, #0x0, 0xd2d70
00000000000d2d54	add	x8, sp, #0x40
00000000000d2d58	mov	x0, x25
00000000000d2d5c	bl	__ZNK6CDAtom18GetMonomerTemplateEv
00000000000d2d60	ldr	x21, [sp, #0x40]
00000000000d2d64	mov	x0, x22
00000000000d2d68	bl	__ZN5boost6detail12shared_countD2Ev
00000000000d2d6c	cbz	x21, 0xd2ea4
00000000000d2d70	mov	x0, x25
00000000000d2d74	bl	__ZNK6CDAtom23IsInExpandedHELMMonomerEv
00000000000d2d78	cbz	w0, 0xd2d90
00000000000d2d7c	mov	x0, x25
00000000000d2d80	bl	__ZNK6CDAtom18GetExpandedResidueEv
00000000000d2d84	add	x1, x0, #0x10
00000000000d2d88	add	x0, sp, #0x70
00000000000d2d8c	bl	0x573688 ; symbol stub for: __ZN11CDObjectSetI8CDObjectE8SubtractERKS1_
00000000000d2d90	add	x8, sp, #0x40
00000000000d2d94	mov	x0, x25
00000000000d2d98	bl	__ZNK6CDAtom17GetResidueObjectsEv
00000000000d2d9c	ldp	x1, x21, [sp, #0x48]
00000000000d2da0	add	x0, sp, #0x40
00000000000d2da4	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000d2da8	cbz	x21, 0xd2ea4
00000000000d2dac	add	x8, sp, #0x30
00000000000d2db0	mov	x0, x25
00000000000d2db4	bl	__ZNK6CDAtom21CreateMonomerTemplateEv
00000000000d2db8	ldr	x0, [sp, #0x30]
00000000000d2dbc	bl	0x574ef4 ; symbol stub for: __ZNK18cceMonomerTemplate7IsValidEv
00000000000d2dc0	cbz	w0, 0xd2e9c
00000000000d2dc4	bl	__ZN17LocatableServiceTI17cceMonomerManagerE10GetServiceEv
00000000000d2dc8	str	x0, [sp, #0x28]
00000000000d2dcc	add	x8, sp, #0x18
00000000000d2dd0	mov	x0, x25
00000000000d2dd4	bl	__ZNK6CDAtom18GetMonomerTemplateEv
00000000000d2dd8	ldr	x26, [sp, #0x18]
00000000000d2ddc	ldp	x21, x8, [sp, #0x30]
00000000000d2de0	stp	x21, x8, [x29, #-0x70]
00000000000d2de4	cbz	x8, 0xd2df4
00000000000d2de8	add	x8, x8, #0x8
00000000000d2dec	mov	w9, #0x1
00000000000d2df0	ldadd	w9, w8, [x8]
00000000000d2df4	stp	xzr, xzr, [sp, #0x40]
00000000000d2df8	str	xzr, [sp, #0x50]
00000000000d2dfc	stur	x28, [x29, #-0x80]
00000000000d2e00	sturb	wzr, [x29, #-0x78]
00000000000d2e04	mov	w0, #0x10
00000000000d2e08	bl	0x5759bc ; symbol stub for: __Znwm
00000000000d2e0c	stp	x0, x0, [sp, #0x40]
00000000000d2e10	add	x8, x0, #0x10
00000000000d2e14	str	x8, [sp, #0x50]
00000000000d2e18	ldur	x9, [x29, #-0x68]
00000000000d2e1c	stp	x21, x9, [x0]
00000000000d2e20	cbz	x9, 0xd2e30
00000000000d2e24	add	x9, x9, #0x8
00000000000d2e28	mov	w10, #0x1
00000000000d2e2c	ldadd	w10, w9, [x9]
00000000000d2e30	str	x8, [sp, #0x48]
00000000000d2e34	add	x0, sp, #0x28
00000000000d2e38	add	x2, sp, #0x40
00000000000d2e3c	mov	x1, x26
00000000000d2e40	mov	w3, #0x4
00000000000d2e44	bl	0x57442c ; symbol stub for: __ZN34cceMonomerTemplateDuplicateChecker11IsDuplicateERK18cceMonomerTemplateRKNSt3__16vectorIN5boost10shared_ptrIS0_EENS3_9allocatorIS7_EEEEN33cceMonomerTemplateDuplicateFinder13SearchOptionsE
00000000000d2e48	mov	x26, x0
00000000000d2e4c	stur	x28, [x29, #-0x80]
00000000000d2e50	sub	x0, x29, #0x80
00000000000d2e54	bl	__ZNSt3__16vectorIN5boost10shared_ptrI18cceMonomerTemplateEENS_9allocatorIS4_EEE16__destroy_vectorclB8ue170006Ev
00000000000d2e58	ldr	x0, [sp, #0x10]
00000000000d2e5c	bl	__ZN5boost6detail12shared_countD2Ev
00000000000d2e60	ldr	x0, [sp, #0x8]
00000000000d2e64	bl	__ZN5boost6detail12shared_countD2Ev
00000000000d2e68	tbnz	w26, #0x0, 0xd2e9c
00000000000d2e6c	tbz	w20, #0x0, 0xd2e88
00000000000d2e70	mov	x0, x25
00000000000d2e74	bl	__ZN14MonomerHandler13RenameMonomerER6CDAtom
00000000000d2e78	cbnz	w0, 0xd2e98
00000000000d2e7c	mov	x0, x25
00000000000d2e80	bl	__ZN6CDAtom23AddMonomerToImportedSetEv
00000000000d2e84	b	0xd2e98
00000000000d2e88	mov	x0, x25
00000000000d2e8c	bl	__ZN14MonomerHandler24RenameMonomerWithMessageER6CDAtom
00000000000d2e90	cmn	w0, #0x80
00000000000d2e94	b.eq	0xd2f14
00000000000d2e98	mov	w20, #0x1
00000000000d2e9c	mov	x0, x19
00000000000d2ea0	bl	__ZN5boost6detail12shared_countD2Ev
00000000000d2ea4	ldr	x8, [sp, #0x80]
00000000000d2ea8	cbnz	x8, 0xd2d00
00000000000d2eac	add	x8, sp, #0x58
00000000000d2eb0	str	x8, [sp, #0x40]
00000000000d2eb4	add	x0, sp, #0x40
00000000000d2eb8	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
00000000000d2ebc	ldr	x1, [sp, #0x78]
00000000000d2ec0	add	x0, sp, #0x70
00000000000d2ec4	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000d2ec8	ldr	x1, [sp, #0x90]
00000000000d2ecc	add	x0, sp, #0x88
00000000000d2ed0	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000d2ed4	ldr	w8, [sp, #0x4]
00000000000d2ed8	strb	w8, [x27, #0x8b8]
00000000000d2edc	ldur	x8, [x29, #-0x60]
00000000000d2ee0	adrp	x9, 1448 ; 0x67a000
00000000000d2ee4	ldr	x9, [x9, #0xd70] ; literal pool symbol address: ___stack_chk_guard
00000000000d2ee8	ldr	x9, [x9]
00000000000d2eec	cmp	x9, x8
00000000000d2ef0	b.ne	0xd2f20
00000000000d2ef4	ldp	x29, x30, [sp, #0x120]
00000000000d2ef8	ldp	x20, x19, [sp, #0x110]
00000000000d2efc	ldp	x22, x21, [sp, #0x100]
00000000000d2f00	ldp	x24, x23, [sp, #0xf0]
00000000000d2f04	ldp	x26, x25, [sp, #0xe0]
; ... (truncated 56 instructions)
```

### `MonomerHandler::GetUniqueNameForInlineMonomerInSequence(CDAtom const&)`

- **符号原名**：`__ZN14MonomerHandler39GetUniqueNameForInlineMonomerInSequenceERK6CDAtom`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：202 行

```asm
00000000000d2628	sub	sp, sp, #0xd0
00000000000d262c	stp	x24, x23, [sp, #0x90]
00000000000d2630	stp	x22, x21, [sp, #0xa0]
00000000000d2634	stp	x20, x19, [sp, #0xb0]
00000000000d2638	stp	x29, x30, [sp, #0xc0]
00000000000d263c	add	x29, sp, #0xc0
00000000000d2640	mov	x20, x0
00000000000d2644	mov	x19, x8
00000000000d2648	ldr	x0, [x0, #0x30]
00000000000d264c	cbz	x0, 0xd2668
00000000000d2650	adrp	x1, 1489 ; 0x6a3000
00000000000d2654	add	x1, x1, #0xc78
00000000000d2658	adrp	x2, 1455 ; 0x681000
00000000000d265c	add	x2, x2, #0x400
00000000000d2660	mov	x3, #0x0
00000000000d2664	bl	0x575a64 ; symbol stub for: ___dynamic_cast
00000000000d2668	add	x8, sp, #0x50
00000000000d266c	stp	xzr, xzr, [sp, #0x58]
00000000000d2670	add	x8, x8, #0x8
00000000000d2674	str	x8, [sp, #0x50]
00000000000d2678	add	x1, x0, #0xf0
00000000000d267c	add	x0, sp, #0x50
00000000000d2680	bl	__ZN11CDObjectSetI6CDAtomE5UnionERKS_I8CDObjectE
00000000000d2684	mov	x0, x20
00000000000d2688	bl	__ZN14MonomerHandler24GetMonomerConnectionTypeERK6CDAtom
00000000000d268c	bl	__ZN14MonomerHandler27ConnectionTypeToPolymerTypeE25CDXExternalConnectionType
00000000000d2690	mov	x21, x0
00000000000d2694	add	x8, sp, #0x38
00000000000d2698	bl	0x573658 ; symbol stub for: __ZN10ccePolymer22GetInlineMonomerPrefixE14ccePolymerType
00000000000d269c	stp	xzr, xzr, [sp, #0x28]
00000000000d26a0	str	xzr, [sp, #0x20]
00000000000d26a4	add	x23, sp, #0x20
00000000000d26a8	ldr	x8, [x20, #0x70]
00000000000d26ac	ldr	x8, [x8, #0x8]
00000000000d26b0	add	x1, x8, #0x330
00000000000d26b4	add	x0, sp, #0x20
00000000000d26b8	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE21__push_back_slow_pathIRKS6_EEvOT_
00000000000d26bc	adrp	x1, 1349 ; 0x617000
00000000000d26c0	add	x1, x1, #0xc29 ; literal pool for: "User"
00000000000d26c4	add	x0, sp, #0x8
00000000000d26c8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000000d26cc	ldp	x10, x9, [sp, #0x28]
00000000000d26d0	cmp	x10, x9
00000000000d26d4	b.hs	0xd26f4
00000000000d26d8	ldur	q0, [sp, #0x8]
00000000000d26dc	ldr	x8, [sp, #0x18]
00000000000d26e0	str	x8, [x10, #0x10]
00000000000d26e4	str	q0, [x10]
00000000000d26e8	add	x8, x10, #0x18
00000000000d26ec	str	x8, [sp, #0x28]
00000000000d26f0	b	0xd27b8
00000000000d26f4	mov	x8, #-0x5555555555555556
00000000000d26f8	movk	x8, #0xaaa, lsl #48
00000000000d26fc	ldr	x11, [sp, #0x20]
00000000000d2700	sub	x10, x10, x11
00000000000d2704	asr	x10, x10, #3
00000000000d2708	mov	x12, #-0x5555555555555556
00000000000d270c	movk	x12, #0xaaab
00000000000d2710	mul	x22, x10, x12
00000000000d2714	add	x10, x22, #0x1
00000000000d2718	cmp	x10, x8
00000000000d271c	b.hi	0xd28a4
00000000000d2720	add	x0, x23, #0x10
00000000000d2724	sub	x9, x9, x11
00000000000d2728	asr	x9, x9, #3
00000000000d272c	mul	x9, x9, x12
00000000000d2730	lsl	x11, x9, #1
00000000000d2734	cmp	x11, x10
00000000000d2738	csel	x10, x11, x10, hi
00000000000d273c	mov	x11, #0x5555555555555555
00000000000d2740	movk	x11, #0x555, lsl #48
00000000000d2744	cmp	x9, x11
00000000000d2748	csel	x1, x10, x8, lo
00000000000d274c	stur	x0, [x29, #-0x38]
00000000000d2750	cbz	x1, 0xd275c
00000000000d2754	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorINS_12basic_stringIcNS_11char_traitsIcEENS1_IcEEEEEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERSA_m
00000000000d2758	b	0xd2760
00000000000d275c	mov	x0, #0x0
00000000000d2760	mov	w8, #0x18
00000000000d2764	madd	x9, x22, x8, x0
00000000000d2768	stp	x0, x9, [x29, #-0x58]
00000000000d276c	madd	x8, x1, x8, x0
00000000000d2770	stur	x8, [x29, #-0x40]
00000000000d2774	ldur	q0, [sp, #0x8]
00000000000d2778	ldr	x8, [sp, #0x18]
00000000000d277c	str	x8, [x9, #0x10]
00000000000d2780	str	q0, [x9]
00000000000d2784	stp	xzr, xzr, [sp, #0x10]
00000000000d2788	str	xzr, [sp, #0x8]
00000000000d278c	add	x8, x9, #0x18
00000000000d2790	stur	x8, [x29, #-0x48]
00000000000d2794	add	x0, sp, #0x20
00000000000d2798	sub	x1, x29, #0x58
00000000000d279c	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE26__swap_out_circular_bufferERNS_14__split_bufferIS6_RS7_EE
00000000000d27a0	sub	x0, x29, #0x58
00000000000d27a4	bl	__ZNSt3__114__split_bufferINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEERNS4_IS6_EEED2Ev
00000000000d27a8	ldrsb	w8, [sp, #0x1f]
00000000000d27ac	tbz	w8, #0x1f, 0xd27b8
00000000000d27b0	ldr	x0, [sp, #0x8]
00000000000d27b4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000d27b8	bl	__ZN17LocatableServiceTI17cceMonomerManagerE10GetServiceEv
00000000000d27bc	sub	x8, x29, #0x58
00000000000d27c0	bl	0x574d98 ; symbol stub for: __ZNK17cceMonomerManager18GetSystemLibrariesEv
00000000000d27c4	ldp	x23, x24, [x29, #-0x58]
00000000000d27c8	cmp	x23, x24
00000000000d27cc	b.eq	0xd2830
00000000000d27d0	ldr	x0, [x23]
00000000000d27d4	bl	0x574d20 ; symbol stub for: __ZNK17cceMonomerLibrary12GetNamespaceEv
00000000000d27d8	mov	x8, x0
00000000000d27dc	ldp	x22, x9, [sp, #0x28]
00000000000d27e0	cmp	x22, x9
00000000000d27e4	b.eq	0xd2804
00000000000d27e8	ldrsb	w9, [x8, #0x17]
00000000000d27ec	tbnz	w9, #0x1f, 0xd2814
00000000000d27f0	ldr	q0, [x8]
00000000000d27f4	ldr	x8, [x8, #0x10]
00000000000d27f8	str	x8, [x22, #0x10]
00000000000d27fc	str	q0, [x22]
00000000000d2800	b	0xd2820
00000000000d2804	add	x0, sp, #0x20
00000000000d2808	mov	x1, x8
00000000000d280c	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE21__push_back_slow_pathIRKS6_EEvOT_
00000000000d2810	b	0xd2828
00000000000d2814	ldp	x1, x2, [x8]
00000000000d2818	mov	x0, x22
00000000000d281c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000000d2820	add	x8, x22, #0x18
00000000000d2824	str	x8, [sp, #0x28]
00000000000d2828	add	x23, x23, #0x10
00000000000d282c	b	0xd27c8
00000000000d2830	ldr	x8, [x20, #0x70]
00000000000d2834	ldr	x3, [x8, #0x8]
00000000000d2838	add	x20, sp, #0x20
00000000000d283c	add	x0, sp, #0x38
00000000000d2840	add	x4, sp, #0x20
00000000000d2844	mov	x8, x19
00000000000d2848	mov	x1, x21
00000000000d284c	mov	w2, #0x7
00000000000d2850	bl	__ZN14MonomerHandler19FindNextMonomerNameERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE14ccePolymerType14cceMonomerTypeR12DocumentBasePNS0_6vectorIS6_NS4_IS6_EEEE
00000000000d2854	sub	x8, x29, #0x58
00000000000d2858	str	x8, [sp, #0x8]
00000000000d285c	add	x0, sp, #0x8
00000000000d2860	bl	__ZNSt3__16vectorIN5boost10shared_ptrI17cceMonomerLibraryEENS_9allocatorIS4_EEE16__destroy_vectorclB8ue170006Ev
00000000000d2864	stur	x20, [x29, #-0x58]
00000000000d2868	sub	x0, x29, #0x58
00000000000d286c	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
00000000000d2870	ldrsb	w8, [sp, #0x4f]
00000000000d2874	tbz	w8, #0x1f, 0xd2880
00000000000d2878	ldr	x0, [sp, #0x38]
00000000000d287c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000d2880	ldr	x1, [sp, #0x58]
00000000000d2884	add	x0, sp, #0x50
00000000000d2888	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000d288c	ldp	x29, x30, [sp, #0xc0]
00000000000d2890	ldp	x20, x19, [sp, #0xb0]
00000000000d2894	ldp	x22, x21, [sp, #0xa0]
00000000000d2898	ldp	x24, x23, [sp, #0x90]
00000000000d289c	add	sp, sp, #0xd0
00000000000d28a0	ret
00000000000d28a4	add	x0, sp, #0x20
00000000000d28a8	bl	__ZNKSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE20__throw_length_errorB8ue170006Ev
00000000000d28ac	brk	#0x1
00000000000d28b0	mov	x19, x0
00000000000d28b4	sub	x0, x29, #0x58
00000000000d28b8	bl	__ZNSt3__114__split_bufferINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEERNS4_IS6_EEED2Ev
00000000000d28bc	b	0xd28c4
00000000000d28c0	mov	x19, x0
00000000000d28c4	ldrsb	w8, [sp, #0x1f]
00000000000d28c8	tbz	w8, #0x1f, 0xd291c
00000000000d28cc	ldr	x0, [sp, #0x8]
00000000000d28d0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000d28d4	b	0xd291c
00000000000d28d8	b	0xd2908
00000000000d28dc	b	0xd28ec
00000000000d28e0	b	0xd28ec
00000000000d28e4	b	0xd28f4
00000000000d28e8	b	0xd28f4
00000000000d28ec	mov	x19, x0
00000000000d28f0	b	0xd291c
00000000000d28f4	mov	x19, x0
00000000000d28f8	b	0xd293c
00000000000d28fc	mov	x19, x0
00000000000d2900	str	x22, [sp, #0x28]
00000000000d2904	b	0xd290c
00000000000d2908	mov	x19, x0
00000000000d290c	sub	x8, x29, #0x58
00000000000d2910	str	x8, [sp, #0x8]
00000000000d2914	add	x0, sp, #0x8
00000000000d2918	bl	__ZNSt3__16vectorIN5boost10shared_ptrI17cceMonomerLibraryEENS_9allocatorIS4_EEE16__destroy_vectorclB8ue170006Ev
00000000000d291c	add	x8, sp, #0x20
00000000000d2920	str	x8, [sp, #0x8]
00000000000d2924	add	x0, sp, #0x8
00000000000d2928	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
00000000000d292c	ldrsb	w8, [sp, #0x4f]
00000000000d2930	tbz	w8, #0x1f, 0xd293c
00000000000d2934	ldr	x0, [sp, #0x38]
00000000000d2938	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000d293c	ldr	x1, [sp, #0x58]
00000000000d2940	add	x0, sp, #0x50
00000000000d2944	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000d2948	mov	x0, x19
00000000000d294c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `MonomerHandler::AddAttachmentToContractedMonomer(CDAtom&, CDAtom&, unsigned long)`

- **符号原名**：`__ZN14MonomerHandler32AddAttachmentToContractedMonomerER6CDAtomS1_m`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：166 行

```asm
00000000000d36b0	sub	sp, sp, #0xb0
00000000000d36b4	stp	d9, d8, [sp, #0x60]
00000000000d36b8	stp	x24, x23, [sp, #0x70]
00000000000d36bc	stp	x22, x21, [sp, #0x80]
00000000000d36c0	stp	x20, x19, [sp, #0x90]
00000000000d36c4	stp	x29, x30, [sp, #0xa0]
00000000000d36c8	add	x29, sp, #0xa0
00000000000d36cc	mov	x19, x2
00000000000d36d0	mov	x22, x1
00000000000d36d4	mov	x20, x0
00000000000d36d8	add	x21, sp, #0x48
00000000000d36dc	add	x8, sp, #0x48
00000000000d36e0	bl	__ZNK6CDAtom18GetMonomerTemplateEv
00000000000d36e4	ldr	x23, [sp, #0x48]
00000000000d36e8	add	x0, x21, #0x8
00000000000d36ec	bl	__ZN5boost6detail12shared_countD2Ev
00000000000d36f0	cbz	x23, 0xd38e4
00000000000d36f4	ldr	x8, [x20, #0xf8]
00000000000d36f8	cbz	x8, 0xd38e4
00000000000d36fc	ldr	x0, [x8, #0x1b0]
00000000000d3700	cbz	x0, 0xd38e4
00000000000d3704	adrp	x1, 1481 ; 0x69c000
00000000000d3708	add	x1, x1, #0x570
00000000000d370c	adrp	x2, 1481 ; 0x69c000
00000000000d3710	add	x2, x2, #0x628
00000000000d3714	mov	x3, #0x0
00000000000d3718	bl	0x575a64 ; symbol stub for: ___dynamic_cast
00000000000d371c	cbz	x0, 0xd38e4
00000000000d3720	mov	x21, x0
00000000000d3724	add	x8, sp, #0x48
00000000000d3728	bl	__ZNK21LabelParserContracted10GetObjectsEv
00000000000d372c	ldr	x0, [x22, #0x70]
00000000000d3730	mov	w1, #0x805
00000000000d3734	bl	__ZNK4Page14GetDrawSettingE10CDXDatumID
00000000000d3738	bl	__ZNK9CDVariant8AsDoubleEv
00000000000d373c	fmov	d8, d0
00000000000d3740	stp	xzr, xzr, [sp, #0x30]
00000000000d3744	str	xzr, [sp, #0x40]
00000000000d3748	mov	w8, #0xff
00000000000d374c	strb	w8, [sp, #0x2f]
00000000000d3750	ldr	x8, [x22]
00000000000d3754	ldr	x9, [x8, #0x1f8]
00000000000d3758	add	x8, sp, #0x10
00000000000d375c	mov	x0, x22
00000000000d3760	blr	x9
00000000000d3764	add	x1, sp, #0x10
00000000000d3768	add	x2, sp, #0x2f
00000000000d376c	add	x3, sp, #0x30
00000000000d3770	mov	x0, x22
00000000000d3774	fmov	d0, d8
00000000000d3778	mov	x5, #0x0
00000000000d377c	mov	w4, #0x1
00000000000d3780	bl	__ZNK6CDAtom16CalcBestPositionERKN2cs15PointTemplate3DIdEEdPaPS2_iPNSt3__16vectorIdNS7_9allocatorIdEEEE
00000000000d3784	ldr	x0, [x22, #0x70]
00000000000d3788	ldr	x2, [x22, #0x30]
00000000000d378c	adrp	x8, 1213 ; 0x590000
00000000000d3790	add	x8, x8, #0xd94
00000000000d3794	ldr	w3, [x8]
00000000000d3798	add	x1, sp, #0x30
00000000000d379c	bl	__ZN4Page10MakeCDAtomERKN2cs15PointTemplate3DIdEEP16CDGroupLikeThingi
00000000000d37a0	mov	x23, x0
00000000000d37a4	str	x0, [sp, #0x8]
00000000000d37a8	add	x1, x22, #0x98
00000000000d37ac	bl	__ZN8CDObject15SetDrawSettingsERKNSt3__13mapI10CDXDatumID9CDVariantNS0_4lessIS2_EENS0_9allocatorINS0_4pairIKS2_S3_EEEEEE
00000000000d37b0	mov	w8, #0x10
00000000000d37b4	str	w8, [x23, #0xf0]
00000000000d37b8	str	w19, [x23, #0x13c]
00000000000d37bc	mov	x0, x23
00000000000d37c0	mov	x1, x22
00000000000d37c4	mov	w2, #-0x1
00000000000d37c8	mov	w3, #-0x1
00000000000d37cc	mov	w4, #0x1
00000000000d37d0	mov	w5, #0x1
00000000000d37d4	bl	__Z20DropBondBetweenAtomsP6CDAtomS0_aaia
00000000000d37d8	mov	x22, x0
00000000000d37dc	str	x0, [sp, #0x10]
00000000000d37e0	add	x0, sp, #0x48
00000000000d37e4	add	x1, sp, #0x10
00000000000d37e8	add	x2, sp, #0x10
00000000000d37ec	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
00000000000d37f0	str	x23, [sp, #0x10]
00000000000d37f4	add	x0, sp, #0x48
00000000000d37f8	add	x1, sp, #0x10
00000000000d37fc	add	x2, sp, #0x10
00000000000d3800	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
00000000000d3804	add	x1, sp, #0x48
00000000000d3808	mov	x0, x21
00000000000d380c	mov	w2, #0x1
00000000000d3810	mov	w3, #0x1
00000000000d3814	bl	__ZN21LabelParserContracted10SetObjectsERK11CDObjectSetI8CDObjectEbb
00000000000d3818	mov	x0, x22
00000000000d381c	mov	x1, x20
00000000000d3820	bl	__ZN8CDObject9SetParentEPS_
00000000000d3824	mov	x0, x23
00000000000d3828	mov	x1, x20
00000000000d382c	bl	__ZN8CDObject9SetParentEPS_
00000000000d3830	ldr	x0, [x20, #0x70]
00000000000d3834	mov	x1, x22
00000000000d3838	bl	__ZN4Page12RemoveObjectEP8CDObject
00000000000d383c	ldr	x0, [x20, #0x70]
00000000000d3840	mov	x1, x23
00000000000d3844	bl	__ZN4Page12RemoveObjectEP8CDObject
00000000000d3848	cbz	x19, 0xd38d8
00000000000d384c	add	x8, sp, #0x10
00000000000d3850	mov	x0, x21
00000000000d3854	bl	__ZNK21LabelParserContracted19GetAttachmentPointsEv
00000000000d3858	ldp	x0, x1, [sp, #0x10]
00000000000d385c	add	x2, sp, #0x8
00000000000d3860	bl	__ZNSt3__16removeB8ue170006INS_11__wrap_iterIPP6CDAtomEES3_EET_S6_S6_RKT0_
00000000000d3864	mov	x20, x0
00000000000d3868	add	x1, x0, #0x8
00000000000d386c	ldr	x8, [sp, #0x18]
00000000000d3870	subs	x21, x8, x1
00000000000d3874	b.eq	0xd3884
00000000000d3878	mov	x0, x20
00000000000d387c	mov	x2, x21
00000000000d3880	bl	0x575e9c ; symbol stub for: _memmove
00000000000d3884	ldr	x22, [sp, #0x10]
00000000000d3888	add	x8, x20, x21
00000000000d388c	sub	x9, x8, x22
00000000000d3890	str	x8, [sp, #0x18]
00000000000d3894	cmp	x19, x9, asr #3
00000000000d3898	b.hs	0xd38c8
00000000000d389c	ldr	x0, [sp, #0x8]
00000000000d38a0	bl	__ZN8CDObject12BringToFrontEv
00000000000d38a4	add	x8, x22, x19, lsl #3
00000000000d38a8	sub	x19, x8, #0x8
00000000000d38ac	ldr	x8, [sp, #0x18]
00000000000d38b0	cmp	x19, x8
00000000000d38b4	b.eq	0xd38c8
00000000000d38b8	ldr	x0, [x19]
00000000000d38bc	bl	__ZN8CDObject12BringToFrontEv
00000000000d38c0	add	x19, x19, #0x8
00000000000d38c4	b	0xd38ac
00000000000d38c8	ldr	x0, [sp, #0x10]
00000000000d38cc	cbz	x0, 0xd38d8
00000000000d38d0	str	x0, [sp, #0x18]
00000000000d38d4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000d38d8	ldr	x1, [sp, #0x50]
00000000000d38dc	add	x0, sp, #0x48
00000000000d38e0	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000d38e4	ldp	x29, x30, [sp, #0xa0]
00000000000d38e8	ldp	x20, x19, [sp, #0x90]
00000000000d38ec	ldp	x22, x21, [sp, #0x80]
00000000000d38f0	ldp	x24, x23, [sp, #0x70]
00000000000d38f4	ldp	d9, d8, [sp, #0x60]
00000000000d38f8	add	sp, sp, #0xb0
00000000000d38fc	ret
00000000000d3900	b	0xd3918
00000000000d3904	b	0xd3918
00000000000d3908	b	0xd3930
00000000000d390c	b	0xd3930
00000000000d3910	b	0xd3930
00000000000d3914	b	0xd3930
00000000000d3918	mov	x19, x0
00000000000d391c	ldr	x0, [sp, #0x10]
00000000000d3920	cbz	x0, 0xd3934
00000000000d3924	str	x0, [sp, #0x18]
00000000000d3928	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000d392c	b	0xd3934
00000000000d3930	mov	x19, x0
00000000000d3934	ldr	x1, [sp, #0x50]
00000000000d3938	add	x0, sp, #0x48
00000000000d393c	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000d3940	mov	x0, x19
00000000000d3944	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `MonomerHandler::RemoveInnerAtomsFromExpandedMonomer(CDAtom&, CDBond&, CDAtom&)`

- **符号原名**：`__ZN14MonomerHandler35RemoveInnerAtomsFromExpandedMonomerER6CDAtomR6CDBondS1_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：155 行

```asm
00000000000d3ac8	sub	sp, sp, #0xb0
00000000000d3acc	stp	x24, x23, [sp, #0x70]
00000000000d3ad0	stp	x22, x21, [sp, #0x80]
00000000000d3ad4	stp	x20, x19, [sp, #0x90]
00000000000d3ad8	stp	x29, x30, [sp, #0xa0]
00000000000d3adc	add	x29, sp, #0xa0
00000000000d3ae0	mov	x20, x2
00000000000d3ae4	mov	x21, x1
00000000000d3ae8	mov	x19, x0
00000000000d3aec	bl	__ZNK6CDAtom23IsInExpandedHELMMonomerEv
00000000000d3af0	cbz	w0, 0xd3b8c
00000000000d3af4	add	x8, sp, #0x48
00000000000d3af8	stp	xzr, xzr, [sp, #0x50]
00000000000d3afc	add	x22, x8, #0x8
00000000000d3b00	str	x22, [sp, #0x48]
00000000000d3b04	str	x20, [sp, #0x30]
00000000000d3b08	add	x23, sp, #0x30
00000000000d3b0c	add	x0, sp, #0x48
00000000000d3b10	add	x1, sp, #0x30
00000000000d3b14	add	x2, sp, #0x30
00000000000d3b18	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
00000000000d3b1c	add	x8, x23, #0x8
00000000000d3b20	stp	xzr, xzr, [sp, #0x38]
00000000000d3b24	str	x8, [sp, #0x30]
00000000000d3b28	str	x21, [sp, #0x18]
00000000000d3b2c	add	x0, sp, #0x30
00000000000d3b30	add	x1, sp, #0x18
00000000000d3b34	add	x2, sp, #0x18
00000000000d3b38	bl	__ZNSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
00000000000d3b3c	add	x1, sp, #0x48
00000000000d3b40	add	x3, sp, #0x30
00000000000d3b44	mov	x0, x20
00000000000d3b48	mov	x2, #0x0
00000000000d3b4c	mov	w4, #0x1
00000000000d3b50	bl	__ZNK6CDAtom19GetAtomsConnectedToEP11CDObjectSetIS_EPKS1_PKS0_I6CDBondEb
00000000000d3b54	ldp	x8, x9, [x21, #0xf0]
00000000000d3b58	cmp	x9, x20
00000000000d3b5c	csel	x10, x8, xzr, eq
00000000000d3b60	cmp	x8, x20
00000000000d3b64	csel	x8, x9, x10, eq
00000000000d3b68	str	x8, [sp, #0x18]
00000000000d3b6c	cbz	x8, 0xd3b94
00000000000d3b70	add	x0, sp, #0x48
00000000000d3b74	add	x1, sp, #0x18
00000000000d3b78	bl	__ZNKSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE4findIPKS1_EENS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEERKT_
00000000000d3b7c	cmp	x22, x0
00000000000d3b80	b.eq	0xd3b94
00000000000d3b84	mov	w19, #0x0
00000000000d3b88	b	0xd3c9c
00000000000d3b8c	mov	w19, #0x0
00000000000d3b90	b	0xd3cb4
00000000000d3b94	add	x21, sp, #0x18
00000000000d3b98	add	x8, x21, #0x8
00000000000d3b9c	stp	xzr, xzr, [sp, #0x20]
00000000000d3ba0	str	x8, [sp, #0x18]
00000000000d3ba4	ldr	x23, [sp, #0x48]
00000000000d3ba8	cmp	x23, x22
00000000000d3bac	b.eq	0xd3c74
00000000000d3bb0	ldr	x8, [x23, #0x20]
00000000000d3bb4	str	x8, [sp]
00000000000d3bb8	add	x0, sp, #0x18
00000000000d3bbc	mov	x1, sp
00000000000d3bc0	mov	x2, sp
00000000000d3bc4	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
00000000000d3bc8	ldr	x0, [x23, #0x20]
00000000000d3bcc	bl	__ZNK6CDAtom16GetChemicalBondsEv
00000000000d3bd0	ldr	x20, [x0]
00000000000d3bd4	ldr	x0, [x23, #0x20]
00000000000d3bd8	bl	__ZNK6CDAtom16GetChemicalBondsEv
00000000000d3bdc	ldr	x2, [x0, #0x8]
00000000000d3be0	sub	x8, x2, x20
00000000000d3be4	asr	x3, x8, #3
00000000000d3be8	stp	xzr, xzr, [sp]
00000000000d3bec	str	xzr, [sp, #0x10]
00000000000d3bf0	mov	x0, sp
00000000000d3bf4	mov	x1, x20
00000000000d3bf8	bl	__ZNSt3__16vectorIP8CDObjectNS_9allocatorIS2_EEE16__init_with_sizeB8ue170006INS_11__wrap_iterIPKP6CDBondEESC_EEvT_T0_m
00000000000d3bfc	ldp	x20, x24, [sp]
00000000000d3c00	ldr	x8, [sp, #0x18]
00000000000d3c04	stp	x21, x8, [x29, #-0x40]
00000000000d3c08	cmp	x20, x24
00000000000d3c0c	b.eq	0xd3c2c
00000000000d3c10	sub	x0, x29, #0x40
00000000000d3c14	mov	x1, x20
00000000000d3c18	bl	__ZNSt3__115insert_iteratorINS_3setIP8CDObject16CDInstanceIDLessIS2_ENS_9allocatorIS3_EEEEEaSB8ue170006ERKS3_
00000000000d3c1c	add	x20, x20, #0x8
00000000000d3c20	cmp	x20, x24
00000000000d3c24	b.ne	0xd3c10
00000000000d3c28	ldr	x20, [sp]
00000000000d3c2c	cbz	x20, 0xd3c3c
00000000000d3c30	str	x20, [sp, #0x8]
00000000000d3c34	mov	x0, x20
00000000000d3c38	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000d3c3c	ldr	x9, [x23, #0x8]
00000000000d3c40	cbz	x9, 0xd3c54
00000000000d3c44	mov	x8, x9
00000000000d3c48	ldr	x9, [x9]
00000000000d3c4c	cbnz	x9, 0xd3c44
00000000000d3c50	b	0xd3c68
00000000000d3c54	ldr	x8, [x23, #0x10]
00000000000d3c58	ldr	x9, [x8]
00000000000d3c5c	cmp	x9, x23
00000000000d3c60	mov	x23, x8
00000000000d3c64	b.ne	0xd3c54
00000000000d3c68	mov	x23, x8
00000000000d3c6c	cmp	x8, x22
00000000000d3c70	b.ne	0xd3bb0
00000000000d3c74	mov	x0, x19
00000000000d3c78	bl	__ZNK6CDAtom18GetExpandedResidueEv
00000000000d3c7c	ldr	x8, [x0]
00000000000d3c80	ldr	x8, [x8, #0x78]
00000000000d3c84	add	x1, sp, #0x18
00000000000d3c88	blr	x8
00000000000d3c8c	ldr	x1, [sp, #0x20]
00000000000d3c90	add	x0, sp, #0x18
00000000000d3c94	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000d3c98	mov	w19, #0x1
00000000000d3c9c	ldr	x1, [sp, #0x38]
00000000000d3ca0	add	x0, sp, #0x30
00000000000d3ca4	bl	__ZNSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000d3ca8	ldr	x1, [sp, #0x50]
00000000000d3cac	add	x0, sp, #0x48
00000000000d3cb0	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000d3cb4	mov	x0, x19
00000000000d3cb8	ldp	x29, x30, [sp, #0xa0]
00000000000d3cbc	ldp	x20, x19, [sp, #0x90]
00000000000d3cc0	ldp	x22, x21, [sp, #0x80]
00000000000d3cc4	ldp	x24, x23, [sp, #0x70]
00000000000d3cc8	add	sp, sp, #0xb0
00000000000d3ccc	ret
00000000000d3cd0	b	0xd3ce0
00000000000d3cd4	mov	x19, x0
00000000000d3cd8	b	0xd3d20
00000000000d3cdc	b	0xd3cec
00000000000d3ce0	mov	x19, x0
00000000000d3ce4	b	0xd3d14
00000000000d3ce8	b	0xd3cec
00000000000d3cec	mov	x19, x0
00000000000d3cf0	b	0xd3d08
00000000000d3cf4	mov	x19, x0
00000000000d3cf8	ldr	x0, [sp]
00000000000d3cfc	cbz	x0, 0xd3d08
00000000000d3d00	str	x0, [sp, #0x8]
00000000000d3d04	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000d3d08	ldr	x1, [sp, #0x20]
00000000000d3d0c	add	x0, sp, #0x18
00000000000d3d10	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000d3d14	ldr	x1, [sp, #0x38]
00000000000d3d18	add	x0, sp, #0x30
00000000000d3d1c	bl	__ZNSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000d3d20	ldr	x1, [sp, #0x50]
00000000000d3d24	add	x0, sp, #0x48
00000000000d3d28	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000d3d2c	mov	x0, x19
00000000000d3d30	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `MonomerHandler::RenameMonomerWithMessage(CDAtom&)`

- **符号原名**：`__ZN14MonomerHandler24RenameMonomerWithMessageER6CDAtom`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：145 行

```asm
00000000000d3198	sub	sp, sp, #0x70
00000000000d319c	stp	x20, x19, [sp, #0x50]
00000000000d31a0	stp	x29, x30, [sp, #0x60]
00000000000d31a4	add	x29, sp, #0x60
00000000000d31a8	mov	x19, x0
00000000000d31ac	add	x20, sp, #0x20
00000000000d31b0	add	x8, sp, #0x20
00000000000d31b4	bl	__ZNK6CDAtom18GetMonomerTemplateEv
00000000000d31b8	ldr	x8, [sp, #0x20]
00000000000d31bc	cbz	x8, 0xd31cc
00000000000d31c0	add	x0, x20, #0x8
00000000000d31c4	bl	__ZN5boost6detail12shared_countD2Ev
00000000000d31c8	b	0xd31e8
00000000000d31cc	mov	x0, x19
00000000000d31d0	bl	__ZNK6CDAtom23IsInExpandedHELMMonomerEv
00000000000d31d4	mov	x20, x0
00000000000d31d8	add	x8, sp, #0x20
00000000000d31dc	add	x0, x8, #0x8
00000000000d31e0	bl	__ZN5boost6detail12shared_countD2Ev
00000000000d31e4	tbz	w20, #0x0, 0xd3294
00000000000d31e8	mov	x0, x19
00000000000d31ec	bl	__ZN14MonomerHandler15IsInlineMonomerERK6CDAtom
00000000000d31f0	cbz	w0, 0xd329c
00000000000d31f4	add	x8, sp, #0x20
00000000000d31f8	mov	x0, x19
00000000000d31fc	bl	__ZNK6CDAtom21CreateMonomerTemplateEv
00000000000d3200	add	x8, sp, #0x8
00000000000d3204	mov	x0, x19
00000000000d3208	bl	__ZNK6CDAtom18GetMonomerTemplateEv
00000000000d320c	ldr	x20, [sp, #0x20]
00000000000d3210	ldr	x0, [sp, #0x8]
00000000000d3214	bl	0x574f00 ; symbol stub for: __ZNK18cceMonomerTemplate9GetSymbolEv
00000000000d3218	mov	x1, x0
00000000000d321c	mov	x0, x20
00000000000d3220	bl	0x573e74 ; symbol stub for: __ZN18cceMonomerTemplate9SetSymbolERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000000d3224	ldr	x20, [sp, #0x20]
00000000000d3228	ldr	x0, [sp, #0x8]
00000000000d322c	bl	0x574e04 ; symbol stub for: __ZNK18cceMonomerTemplate11GetFullNameEv
00000000000d3230	mov	x1, x0
00000000000d3234	mov	x0, x20
00000000000d3238	bl	0x573dc0 ; symbol stub for: __ZN18cceMonomerTemplate11SetFullNameERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000000d323c	sub	x8, x29, #0x20
00000000000d3240	add	x20, x8, #0x8
00000000000d3244	ldp	x9, x8, [sp, #0x20]
00000000000d3248	stp	x9, x8, [x29, #-0x20]
00000000000d324c	cbz	x8, 0xd325c
00000000000d3250	add	x8, x8, #0x8
00000000000d3254	mov	w9, #0x1
00000000000d3258	ldadd	w9, w8, [x8]
00000000000d325c	sub	x1, x29, #0x20
00000000000d3260	mov	x0, x19
00000000000d3264	bl	__ZN6CDAtom18SetMonomerTemplateEN5boost10shared_ptrIK18cceMonomerTemplateEE
00000000000d3268	mov	x0, x20
00000000000d326c	bl	__ZN5boost6detail12shared_countD2Ev
00000000000d3270	mov	x0, x19
00000000000d3274	bl	__ZN6CDAtom23AddMonomerToImportedSetEv
00000000000d3278	add	x8, sp, #0x20
00000000000d327c	add	x19, x8, #0x8
00000000000d3280	add	x8, sp, #0x8
00000000000d3284	add	x0, x8, #0x8
00000000000d3288	bl	__ZN5boost6detail12shared_countD2Ev
00000000000d328c	mov	x0, x19
00000000000d3290	bl	__ZN5boost6detail12shared_countD2Ev
00000000000d3294	mov	w20, #0x0
00000000000d3298	b	0xd3358
00000000000d329c	adrp	x1, 1348 ; 0x617000
00000000000d32a0	add	x1, x1, #0xc2e ; literal pool for: "Any modification to this monomer will convert it to an inline representation"
00000000000d32a4	add	x0, sp, #0x8
00000000000d32a8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000000d32ac	adrp	x1, 1207 ; 0x58a000
00000000000d32b0	add	x1, x1, #0xeef
00000000000d32b4	add	x0, sp, #0x8
00000000000d32b8	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000000d32bc	ldr	q0, [x0]
00000000000d32c0	ldr	x8, [x0, #0x10]
00000000000d32c4	str	x8, [sp, #0x30]
00000000000d32c8	str	q0, [sp, #0x20]
00000000000d32cc	stp	xzr, xzr, [x0, #0x8]
00000000000d32d0	str	xzr, [x0]
00000000000d32d4	ldrsb	w8, [sp, #0x1f]
00000000000d32d8	tbz	w8, #0x1f, 0xd32e4
00000000000d32dc	ldr	x0, [sp, #0x8]
00000000000d32e0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000d32e4	ldr	x8, [x19, #0x70]
00000000000d32e8	ldr	x2, [x8, #0x8]
00000000000d32ec	add	x1, sp, #0x20
00000000000d32f0	mov	w0, #0x2
00000000000d32f4	bl	__Z11StringAlertsRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEPK12DocumentBase
00000000000d32f8	cmp	w0, #0x1
00000000000d32fc	b.ne	0xd3320
00000000000d3300	mov	x0, x19
00000000000d3304	bl	__ZN14MonomerHandler13RenameMonomerER6CDAtom
00000000000d3308	mov	x20, x0
00000000000d330c	cbnz	w0, 0xd3348
00000000000d3310	mov	x0, x19
00000000000d3314	bl	__ZN6CDAtom23AddMonomerToImportedSetEv
00000000000d3318	mov	w20, #0x0
00000000000d331c	b	0xd3348
00000000000d3320	ldr	x8, [x19, #0x70]
00000000000d3324	ldr	x0, [x8, #0x8]
00000000000d3328	bl	__ZN12DocumentBase11PerformUndoEv
00000000000d332c	ldr	x0, [x19, #0x70]
00000000000d3330	bl	__ZNK4Page14IsEditingTitleEv
00000000000d3334	cbz	w0, 0xd3344
00000000000d3338	ldr	x8, [x19, #0x70]
00000000000d333c	ldr	x0, [x8, #0x8]
00000000000d3340	bl	__ZN12DocumentBase11PerformUndoEv
00000000000d3344	mov	w20, #0xff80
00000000000d3348	ldrsb	w8, [sp, #0x37]
00000000000d334c	tbz	w8, #0x1f, 0xd3358
00000000000d3350	ldr	x0, [sp, #0x20]
00000000000d3354	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000d3358	sxth	w0, w20
00000000000d335c	ldp	x29, x30, [sp, #0x60]
00000000000d3360	ldp	x20, x19, [sp, #0x50]
00000000000d3364	add	sp, sp, #0x70
00000000000d3368	ret
00000000000d336c	b	0xd33a0
00000000000d3370	b	0xd3398
00000000000d3374	mov	x19, x0
00000000000d3378	mov	x0, x20
00000000000d337c	bl	__ZN5boost6detail12shared_countD2Ev
00000000000d3380	b	0xd33bc
00000000000d3384	mov	x19, x0
00000000000d3388	ldrsb	w8, [sp, #0x1f]
00000000000d338c	tbz	w8, #0x1f, 0xd33d4
00000000000d3390	ldr	x0, [sp, #0x8]
00000000000d3394	b	0xd33b0
00000000000d3398	mov	x19, x0
00000000000d339c	b	0xd33c8
00000000000d33a0	mov	x19, x0
00000000000d33a4	ldrsb	w8, [sp, #0x37]
00000000000d33a8	tbz	w8, #0x1f, 0xd33d4
00000000000d33ac	ldr	x0, [sp, #0x20]
00000000000d33b0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000d33b4	b	0xd33d4
00000000000d33b8	mov	x19, x0
00000000000d33bc	add	x8, sp, #0x8
00000000000d33c0	add	x0, x8, #0x8
00000000000d33c4	bl	__ZN5boost6detail12shared_countD2Ev
00000000000d33c8	add	x8, sp, #0x20
00000000000d33cc	add	x0, x8, #0x8
00000000000d33d0	bl	__ZN5boost6detail12shared_countD2Ev
00000000000d33d4	mov	x0, x19
00000000000d33d8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `MonomerHandler::GetLeavingGroup(CDAtom const&, unsigned long)`

- **符号原名**：`__ZN14MonomerHandler15GetLeavingGroupERK6CDAtomm`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：126 行

```asm
00000000000d34b8	sub	sp, sp, #0xb0
00000000000d34bc	stp	x22, x21, [sp, #0x80]
00000000000d34c0	stp	x20, x19, [sp, #0x90]
00000000000d34c4	stp	x29, x30, [sp, #0xa0]
00000000000d34c8	add	x29, sp, #0xa0
00000000000d34cc	mov	x21, x1
00000000000d34d0	mov	x19, x8
00000000000d34d4	stp	xzr, xzr, [x29, #-0x38]
00000000000d34d8	stur	xzr, [x29, #-0x28]
00000000000d34dc	stp	xzr, xzr, [x29, #-0x48]
00000000000d34e0	add	x8, sp, #0x48
00000000000d34e4	bl	__ZNK6CDAtom18GetMonomerTemplateEv
00000000000d34e8	ldr	x0, [sp, #0x48]
00000000000d34ec	bl	0x574e94 ; symbol stub for: __ZNK18cceMonomerTemplate19GetAttachmentPointsEv
00000000000d34f0	mov	x20, x0
00000000000d34f4	add	x8, sp, #0x18
00000000000d34f8	mov	x0, x21
00000000000d34fc	mov	x1, #0x0
00000000000d3500	bl	0x5743e4 ; symbol stub for: __ZN2cs8NumToStrEjPKc
00000000000d3504	adrp	x2, 1346 ; 0x615000
00000000000d3508	add	x2, x2, #0xaac ; literal pool for: "R"
00000000000d350c	add	x0, sp, #0x18
00000000000d3510	mov	x1, #0x0
00000000000d3514	bl	0x5754dc ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6insertEmPKc
00000000000d3518	ldr	q0, [x0]
00000000000d351c	ldr	x8, [x0, #0x10]
00000000000d3520	str	x8, [sp, #0x40]
00000000000d3524	str	q0, [sp, #0x30]
00000000000d3528	stp	xzr, xzr, [x0, #0x8]
00000000000d352c	str	xzr, [x0]
00000000000d3530	ldrsb	w8, [sp, #0x2f]
00000000000d3534	tbz	w8, #0x1f, 0xd3540
00000000000d3538	ldr	x0, [sp, #0x18]
00000000000d353c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000d3540	add	x1, sp, #0x30
00000000000d3544	mov	x0, x20
00000000000d3548	bl	__ZNKSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE28cceMonomerTemplateAttachmentEENS_19__map_value_compareIS7_S9_22cceRGroupNumStringLessLb1EEENS5_IS9_EEE4findIS7_EENS_21__tree_const_iteratorIS9_PNS_11__tree_nodeIS9_PvEElEERKT_
00000000000d354c	add	x8, x20, #0x8
00000000000d3550	cmp	x8, x0
00000000000d3554	b.eq	0xd35ac
00000000000d3558	add	x20, x0, #0x38
00000000000d355c	mov	x0, x20
00000000000d3560	bl	0x574fe4 ; symbol stub for: __ZNK28cceMonomerTemplateAttachment15GetCapGroupNameEv
00000000000d3564	mov	x1, x0
00000000000d3568	sub	x0, x29, #0x38
00000000000d356c	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000000d3570	add	x21, sp, #0x8
00000000000d3574	add	x8, sp, #0x8
00000000000d3578	mov	x0, x20
00000000000d357c	bl	0x574fd8 ; symbol stub for: __ZNK28cceMonomerTemplateAttachment12GetStructureEv
00000000000d3580	add	x8, sp, #0x18
00000000000d3584	add	x0, x8, #0x8
00000000000d3588	add	x20, x21, #0x8
00000000000d358c	ldp	x22, x21, [sp, #0x8]
00000000000d3590	stp	xzr, xzr, [sp, #0x8]
00000000000d3594	stp	xzr, xzr, [sp, #0x18]
00000000000d3598	stp	x22, x21, [x29, #-0x48]
00000000000d359c	bl	__ZN5boost6detail12shared_countD2Ev
00000000000d35a0	mov	x0, x20
00000000000d35a4	bl	__ZN5boost6detail12shared_countD2Ev
00000000000d35a8	b	0xd35b4
00000000000d35ac	mov	x21, #0x0
00000000000d35b0	mov	x22, #0x0
00000000000d35b4	ldursb	w8, [x29, #-0x21]
00000000000d35b8	tbnz	w8, #0x1f, 0xd35d0
00000000000d35bc	ldur	q0, [x29, #-0x38]
00000000000d35c0	str	q0, [x19]
00000000000d35c4	ldur	x8, [x29, #-0x28]
00000000000d35c8	str	x8, [x19, #0x10]
00000000000d35cc	b	0xd35dc
00000000000d35d0	ldp	x1, x2, [x29, #-0x38]
00000000000d35d4	mov	x0, x19
00000000000d35d8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000000d35dc	sub	x8, x29, #0x48
00000000000d35e0	add	x20, x8, #0x8
00000000000d35e4	stp	x22, x21, [x19, #0x18]
00000000000d35e8	cbz	x21, 0xd35f8
00000000000d35ec	add	x8, x21, #0x8
00000000000d35f0	mov	w9, #0x1
00000000000d35f4	ldadd	w9, w8, [x8]
00000000000d35f8	ldrsb	w8, [sp, #0x47]
00000000000d35fc	tbz	w8, #0x1f, 0xd3608
00000000000d3600	ldr	x0, [sp, #0x30]
00000000000d3604	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000d3608	add	x8, sp, #0x48
00000000000d360c	add	x0, x8, #0x8
00000000000d3610	bl	__ZN5boost6detail12shared_countD2Ev
00000000000d3614	mov	x0, x20
00000000000d3618	bl	__ZN5boost6detail12shared_countD2Ev
00000000000d361c	ldursb	w8, [x29, #-0x21]
00000000000d3620	tbz	w8, #0x1f, 0xd362c
00000000000d3624	ldur	x0, [x29, #-0x38]
00000000000d3628	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000d362c	ldp	x29, x30, [sp, #0xa0]
00000000000d3630	ldp	x20, x19, [sp, #0x90]
00000000000d3634	ldp	x22, x21, [sp, #0x80]
00000000000d3638	add	sp, sp, #0xb0
00000000000d363c	ret
00000000000d3640	b	0xd366c
00000000000d3644	mov	x19, x0
00000000000d3648	ldrsb	w8, [sp, #0x2f]
00000000000d364c	tbz	w8, #0x1f, 0xd3680
00000000000d3650	ldr	x0, [sp, #0x18]
00000000000d3654	b	0xd367c
00000000000d3658	b	0xd365c
00000000000d365c	mov	x19, x0
00000000000d3660	b	0xd3680
00000000000d3664	mov	x19, x0
00000000000d3668	b	0xd368c
00000000000d366c	mov	x19, x0
00000000000d3670	ldrsb	w8, [sp, #0x47]
00000000000d3674	tbz	w8, #0x1f, 0xd3680
00000000000d3678	ldr	x0, [sp, #0x30]
00000000000d367c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000d3680	add	x8, sp, #0x48
00000000000d3684	add	x0, x8, #0x8
00000000000d3688	bl	__ZN5boost6detail12shared_countD2Ev
00000000000d368c	sub	x8, x29, #0x48
00000000000d3690	add	x0, x8, #0x8
00000000000d3694	bl	__ZN5boost6detail12shared_countD2Ev
00000000000d3698	ldursb	w8, [x29, #-0x21]
00000000000d369c	tbz	w8, #0x1f, 0xd36a8
00000000000d36a0	ldur	x0, [x29, #-0x38]
00000000000d36a4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000d36a8	mov	x0, x19
00000000000d36ac	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `MonomerHandler::FindNextMonomerName(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, ccePolymerType, cceMonomerType, DocumentBase&, std::__1::vector<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::allocator<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>>*)`

- **符号原名**：`__ZN14MonomerHandler19FindNextMonomerNameERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE14ccePolymerType14cceMonomerTypeR12DocumentBasePNS0_6vectorIS6_NS4_IS6_EEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：116 行

```asm
00000000000d2950	sub	sp, sp, #0xe0
00000000000d2954	stp	x28, x27, [sp, #0x80]
00000000000d2958	stp	x26, x25, [sp, #0x90]
00000000000d295c	stp	x24, x23, [sp, #0xa0]
00000000000d2960	stp	x22, x21, [sp, #0xb0]
00000000000d2964	stp	x20, x19, [sp, #0xc0]
00000000000d2968	stp	x29, x30, [sp, #0xd0]
00000000000d296c	add	x29, sp, #0xd0
00000000000d2970	str	x4, [sp, #0x8]
00000000000d2974	mov	x21, x3
00000000000d2978	mov	x22, x2
00000000000d297c	mov	x23, x1
00000000000d2980	mov	x24, x0
00000000000d2984	mov	x19, x8
00000000000d2988	adrp	x8, 1448 ; 0x67a000
00000000000d298c	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
00000000000d2990	ldr	x8, [x8]
00000000000d2994	stur	x8, [x29, #-0x58]
00000000000d2998	str	xzr, [x19]
00000000000d299c	str	xzr, [x19, #0x10]
00000000000d29a0	mov	x27, x19
00000000000d29a4	str	xzr, [x27, #0x8]!
00000000000d29a8	add	x8, sp, #0x50
00000000000d29ac	add	x25, x8, #0x15
00000000000d29b0	mov	w28, #0x30
00000000000d29b4	mov	x0, x21
00000000000d29b8	mov	x1, x24
00000000000d29bc	bl	__ZN12DocumentBase29GetNextMonomerNumberForPrefixERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000000d29c0	mov	x26, x0
00000000000d29c4	stp	xzr, xzr, [sp, #0x10]
00000000000d29c8	str	xzr, [sp, #0x20]
00000000000d29cc	add	x8, sp, #0x50
00000000000d29d0	stp	x8, x25, [sp, #0x68]
00000000000d29d4	cmp	w0, #0x0
00000000000d29d8	cneg	w8, w0, mi
00000000000d29dc	str	w8, [sp, #0x28]
00000000000d29e0	str	x25, [sp, #0x30]
00000000000d29e4	strb	w28, [sp, #0x38]
00000000000d29e8	str	w28, [sp, #0x3c]
00000000000d29ec	add	x0, sp, #0x28
00000000000d29f0	bl	__ZN5boost6detail18lcast_put_unsignedINSt3__111char_traitsIcEEjcE7convertEv
00000000000d29f4	mov	x1, x0
00000000000d29f8	tbz	w26, #0x1f, 0xd2a04
00000000000d29fc	mov	w8, #0x2d
00000000000d2a00	strb	w8, [x1, #-0x1]!
00000000000d2a04	stp	x1, x25, [sp, #0x68]
00000000000d2a08	sub	x3, x25, x1
00000000000d2a0c	add	x0, sp, #0x10
00000000000d2a10	mov	x2, x25
00000000000d2a14	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE16__assign_trivialB8ue170006IPKcS8_EEvT_T0_m
00000000000d2a18	ldrb	w8, [x24, #0x17]
00000000000d2a1c	sxtb	w9, w8
00000000000d2a20	ldp	x10, x11, [x24]
00000000000d2a24	cmp	w9, #0x0
00000000000d2a28	csel	x2, x10, x24, lt
00000000000d2a2c	csel	x3, x11, x8, lt
00000000000d2a30	add	x0, sp, #0x10
00000000000d2a34	mov	x1, #0x0
00000000000d2a38	bl	0x5754e8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6insertEmPKcm
00000000000d2a3c	ldp	x26, x8, [x0]
00000000000d2a40	str	x8, [sp, #0x40]
00000000000d2a44	ldur	x8, [x0, #0xf]
00000000000d2a48	stur	x8, [sp, #0x47]
00000000000d2a4c	ldrb	w20, [x0, #0x17]
00000000000d2a50	stp	xzr, xzr, [x0, #0x8]
00000000000d2a54	str	xzr, [x0]
00000000000d2a58	ldrsb	w8, [x19, #0x17]
00000000000d2a5c	tbz	w8, #0x1f, 0xd2a68
00000000000d2a60	ldr	x0, [x19]
00000000000d2a64	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000d2a68	str	x26, [x19]
00000000000d2a6c	ldr	x8, [sp, #0x40]
00000000000d2a70	str	x8, [x27]
00000000000d2a74	ldur	x8, [sp, #0x47]
00000000000d2a78	stur	x8, [x27, #0x7]
00000000000d2a7c	strb	w20, [x19, #0x17]
00000000000d2a80	ldrsb	w8, [sp, #0x27]
00000000000d2a84	tbz	w8, #0x1f, 0xd2a90
00000000000d2a88	ldr	x0, [sp, #0x10]
00000000000d2a8c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000d2a90	mov	x0, x19
00000000000d2a94	mov	x1, x23
00000000000d2a98	mov	x2, x22
00000000000d2a9c	ldr	x3, [sp, #0x8]
00000000000d2aa0	bl	__ZN14MonomerHandler18IsMonomerNameInUseERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE14ccePolymerType14cceMonomerTypePNS0_6vectorIS6_NS4_IS6_EEEE
00000000000d2aa4	tbnz	w0, #0x0, 0xd29b4
00000000000d2aa8	ldur	x8, [x29, #-0x58]
00000000000d2aac	adrp	x9, 1448 ; 0x67a000
00000000000d2ab0	ldr	x9, [x9, #0xd70] ; literal pool symbol address: ___stack_chk_guard
00000000000d2ab4	ldr	x9, [x9]
00000000000d2ab8	cmp	x9, x8
00000000000d2abc	b.ne	0xd2ae0
00000000000d2ac0	ldp	x29, x30, [sp, #0xd0]
00000000000d2ac4	ldp	x20, x19, [sp, #0xc0]
00000000000d2ac8	ldp	x22, x21, [sp, #0xb0]
00000000000d2acc	ldp	x24, x23, [sp, #0xa0]
00000000000d2ad0	ldp	x26, x25, [sp, #0x90]
00000000000d2ad4	ldp	x28, x27, [sp, #0x80]
00000000000d2ad8	add	sp, sp, #0xe0
00000000000d2adc	ret
00000000000d2ae0	bl	0x575ac4 ; symbol stub for: ___stack_chk_fail
00000000000d2ae4	b	0xd2aec
00000000000d2ae8	b	0xd2af4
00000000000d2aec	mov	x20, x0
00000000000d2af0	b	0xd2b08
00000000000d2af4	mov	x20, x0
00000000000d2af8	ldrsb	w8, [sp, #0x27]
00000000000d2afc	tbz	w8, #0x1f, 0xd2b08
00000000000d2b00	ldr	x0, [sp, #0x10]
00000000000d2b04	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000d2b08	ldrsb	w8, [x19, #0x17]
00000000000d2b0c	tbz	w8, #0x1f, 0xd2b18
00000000000d2b10	ldr	x0, [x19]
00000000000d2b14	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000d2b18	mov	x0, x20
00000000000d2b1c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `MonomerHandler::GetMonomerTemplate(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, ccePolymerType, cceMonomerType, std::__1::vector<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::allocator<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>> const*)`

- **符号原名**：`__ZN14MonomerHandler18GetMonomerTemplateERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE14ccePolymerType14cceMonomerTypePKNS0_6vectorIS6_NS4_IS6_EEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：108 行

```asm
00000000000d1f88	sub	sp, sp, #0xc0
00000000000d1f8c	stp	x24, x23, [sp, #0x80]
00000000000d1f90	stp	x22, x21, [sp, #0x90]
00000000000d1f94	stp	x20, x19, [sp, #0xa0]
00000000000d1f98	stp	x29, x30, [sp, #0xb0]
00000000000d1f9c	add	x29, sp, #0xb0
00000000000d1fa0	mov	x20, x4
00000000000d1fa4	mov	x21, x3
00000000000d1fa8	mov	x22, x2
00000000000d1fac	mov	x23, x1
00000000000d1fb0	mov	x19, x8
00000000000d1fb4	stp	xzr, xzr, [x8]
00000000000d1fb8	add	x0, sp, #0x18
00000000000d1fbc	bl	0x573fac ; symbol stub for: __ZN20cceMonomerIdentifierC1Ev
00000000000d1fc0	add	x0, sp, #0x18
00000000000d1fc4	mov	x1, x23
00000000000d1fc8	bl	0x573fa0 ; symbol stub for: __ZN20cceMonomerIdentifier9SetSymbolERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000000d1fcc	add	x0, sp, #0x18
00000000000d1fd0	mov	x1, x22
00000000000d1fd4	bl	0x573f94 ; symbol stub for: __ZN20cceMonomerIdentifier14SetPolymerTypeE14ccePolymerType
00000000000d1fd8	add	x0, sp, #0x18
00000000000d1fdc	mov	x1, x21
00000000000d1fe0	bl	0x573f88 ; symbol stub for: __ZN20cceMonomerIdentifier14SetMonomerTypeE14cceMonomerType
00000000000d1fe4	bl	__ZN17LocatableServiceTI17cceMonomerManagerE10GetServiceEv
00000000000d1fe8	add	x21, sp, #0x8
00000000000d1fec	add	x8, sp, #0x8
00000000000d1ff0	add	x1, sp, #0x18
00000000000d1ff4	mov	x2, x20
00000000000d1ff8	bl	0x574d8c ; symbol stub for: __ZNK17cceMonomerManager18GetMonomerTemplateERK20cceMonomerIdentifierPKNSt3__16vectorINS3_12basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEENS8_ISA_EEEE
00000000000d1ffc	sub	x8, x29, #0x40
00000000000d2000	add	x0, x8, #0x8
00000000000d2004	add	x20, x21, #0x8
00000000000d2008	ldp	x8, x9, [sp, #0x8]
00000000000d200c	stp	xzr, xzr, [sp, #0x8]
00000000000d2010	stp	xzr, xzr, [x29, #-0x40]
00000000000d2014	stp	x8, x9, [x19]
00000000000d2018	bl	__ZN5boost6detail12shared_countD2Ev
00000000000d201c	mov	x0, x20
00000000000d2020	bl	__ZN5boost6detail12shared_countD2Ev
00000000000d2024	ldrsb	w8, [sp, #0x6f]
00000000000d2028	tbz	w8, #0x1f, 0xd2034
00000000000d202c	ldr	x0, [sp, #0x58]
00000000000d2030	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000d2034	ldrsb	w8, [sp, #0x47]
00000000000d2038	tbz	w8, #0x1f, 0xd2044
00000000000d203c	ldr	x0, [sp, #0x30]
00000000000d2040	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000d2044	ldrsb	w8, [sp, #0x2f]
00000000000d2048	tbz	w8, #0x1f, 0xd2054
00000000000d204c	ldr	x0, [sp, #0x18]
00000000000d2050	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000d2054	ldp	x29, x30, [sp, #0xb0]
00000000000d2058	ldp	x20, x19, [sp, #0xa0]
00000000000d205c	ldp	x22, x21, [sp, #0x90]
00000000000d2060	ldp	x24, x23, [sp, #0x80]
00000000000d2064	add	sp, sp, #0xc0
00000000000d2068	ret
00000000000d206c	mov	x21, x1
00000000000d2070	mov	x20, x0
00000000000d2074	b	0xd208c
00000000000d2078	b	0xd207c
00000000000d207c	mov	x21, x1
00000000000d2080	mov	x20, x0
00000000000d2084	add	x0, sp, #0x18
00000000000d2088	bl	__ZN20cceMonomerIdentifierD1Ev
00000000000d208c	cmp	w21, #0x2
00000000000d2090	b.ne	0xd20e8
00000000000d2094	mov	x0, x20
00000000000d2098	bl	0x575a1c ; symbol stub for: ___cxa_get_exception_ptr
00000000000d209c	mov	x21, x0
00000000000d20a0	add	x0, sp, #0x18
00000000000d20a4	mov	x1, x21
00000000000d20a8	bl	0x57541c ; symbol stub for: __ZNSt13runtime_errorC2ERKS_
00000000000d20ac	adrp	x8, 1456 ; 0x682000
00000000000d20b0	add	x8, x8, #0x3b0
00000000000d20b4	add	x8, x8, #0x10
00000000000d20b8	str	x8, [sp, #0x18]
00000000000d20bc	ldr	w8, [x21, #0x10]
00000000000d20c0	str	w8, [sp, #0x28]
00000000000d20c4	mov	x0, x20
00000000000d20c8	bl	0x5759f8 ; symbol stub for: ___cxa_begin_catch
00000000000d20cc	ldr	w8, [sp, #0x28]
00000000000d20d0	cmp	w8, #0x9
00000000000d20d4	b.ne	0xd20f8
00000000000d20d8	add	x0, sp, #0x18
00000000000d20dc	bl	0x575434 ; symbol stub for: __ZNSt13runtime_errorD2Ev
00000000000d20e0	bl	0x575a04 ; symbol stub for: ___cxa_end_catch
00000000000d20e4	b	0xd2054
00000000000d20e8	mov	x0, x20
00000000000d20ec	bl	0x5759f8 ; symbol stub for: ___cxa_begin_catch
00000000000d20f0	bl	0x575a4c ; symbol stub for: ___cxa_rethrow
00000000000d20f4	b	0xd20fc
00000000000d20f8	bl	0x575a4c ; symbol stub for: ___cxa_rethrow
00000000000d20fc	brk	#0x1
00000000000d2100	mov	x20, x0
00000000000d2104	b	0xd2124
00000000000d2108	mov	x20, x0
00000000000d210c	add	x0, sp, #0x18
00000000000d2110	bl	0x575434 ; symbol stub for: __ZNSt13runtime_errorD2Ev
00000000000d2114	bl	0x575a04 ; symbol stub for: ___cxa_end_catch
00000000000d2118	b	0xd2124
00000000000d211c	mov	x20, x0
00000000000d2120	bl	0x575a04 ; symbol stub for: ___cxa_end_catch
00000000000d2124	add	x0, x19, #0x8
00000000000d2128	bl	__ZN5boost6detail12shared_countD2Ev
00000000000d212c	mov	x0, x20
00000000000d2130	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
00000000000d2134	bl	___clang_call_terminate
```

### `MonomerHandler::RenameMonomer(CDAtom&)`

- **符号原名**：`__ZN14MonomerHandler13RenameMonomerER6CDAtom`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：108 行

```asm
00000000000d2fe8	sub	sp, sp, #0x80
00000000000d2fec	stp	x22, x21, [sp, #0x50]
00000000000d2ff0	stp	x20, x19, [sp, #0x60]
00000000000d2ff4	stp	x29, x30, [sp, #0x70]
00000000000d2ff8	add	x29, sp, #0x70
00000000000d2ffc	mov	x19, x0
00000000000d3000	bl	__ZN14MonomerHandler15IsInlineMonomerERK6CDAtom
00000000000d3004	tbnz	w0, #0x0, 0xd3110
00000000000d3008	mov	x0, x19
00000000000d300c	bl	__ZN14MonomerHandler19GetMonomerAtomLabelERK6CDAtom
00000000000d3010	cbz	x0, 0xd312c
00000000000d3014	mov	x20, x0
00000000000d3018	ldr	x8, [x19, #0x70]
00000000000d301c	ldr	x1, [x8, #0x8]
00000000000d3020	add	x0, sp, #0x38
00000000000d3024	bl	__ZN12UndoResetterC1EP12DocumentBase
00000000000d3028	mov	w0, #0x38
00000000000d302c	bl	0x5759bc ; symbol stub for: __Znwm
00000000000d3030	mov	x21, x0
00000000000d3034	mov	x1, x20
00000000000d3038	bl	__ZN21UndoChangeMonomerNameC2ER6CDText
00000000000d303c	ldr	x8, [x20]
00000000000d3040	ldr	x8, [x8, #0x1c8]
00000000000d3044	mov	x0, x20
00000000000d3048	mov	x1, x21
00000000000d304c	mov	w2, #0x1
00000000000d3050	blr	x8
00000000000d3054	add	x8, sp, #0x20
00000000000d3058	mov	x0, x19
00000000000d305c	bl	__ZN14MonomerHandler39GetUniqueNameForInlineMonomerInSequenceERK6CDAtom
00000000000d3060	ldr	x8, [x20]
00000000000d3064	ldr	x8, [x8, #0x480]
00000000000d3068	add	x1, sp, #0x20
00000000000d306c	mov	x0, x20
00000000000d3070	mov	w2, #0x0
00000000000d3074	blr	x8
00000000000d3078	ldr	x8, [x20]
00000000000d307c	ldr	x8, [x8, #0xb0]
00000000000d3080	mov	x0, x20
00000000000d3084	blr	x8
00000000000d3088	add	x8, sp, #0x10
00000000000d308c	mov	x0, x19
00000000000d3090	bl	__ZNK6CDAtom21CreateMonomerTemplateEv
00000000000d3094	ldr	x0, [sp, #0x10]
00000000000d3098	add	x1, sp, #0x20
00000000000d309c	bl	0x573e74 ; symbol stub for: __ZN18cceMonomerTemplate9SetSymbolERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000000d30a0	ldr	x0, [sp, #0x10]
00000000000d30a4	add	x1, sp, #0x20
00000000000d30a8	bl	0x573dc0 ; symbol stub for: __ZN18cceMonomerTemplate11SetFullNameERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000000d30ac	mov	x8, sp
00000000000d30b0	add	x20, x8, #0x8
00000000000d30b4	ldp	x9, x8, [sp, #0x10]
00000000000d30b8	stp	x9, x8, [sp]
00000000000d30bc	cbz	x8, 0xd30cc
00000000000d30c0	add	x8, x8, #0x8
00000000000d30c4	mov	w9, #0x1
00000000000d30c8	ldadd	w9, w8, [x8]
00000000000d30cc	mov	x1, sp
00000000000d30d0	mov	x0, x19
00000000000d30d4	bl	__ZN6CDAtom18SetMonomerTemplateEN5boost10shared_ptrIK18cceMonomerTemplateEE
00000000000d30d8	mov	x0, x20
00000000000d30dc	bl	__ZN5boost6detail12shared_countD2Ev
00000000000d30e0	mov	x0, x19
00000000000d30e4	mov	w1, #0x1
00000000000d30e8	bl	__ZN14MonomerHandler23SetInlineFlagForMonomerERK6CDAtomb
00000000000d30ec	add	x8, sp, #0x10
00000000000d30f0	add	x0, x8, #0x8
00000000000d30f4	bl	__ZN5boost6detail12shared_countD2Ev
00000000000d30f8	ldrsb	w8, [sp, #0x37]
00000000000d30fc	tbz	w8, #0x1f, 0xd3108
00000000000d3100	ldr	x0, [sp, #0x20]
00000000000d3104	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000d3108	add	x0, sp, #0x38
00000000000d310c	bl	__ZN12UndoResetterD1Ev
00000000000d3110	mov	w8, #0x0
00000000000d3114	sxth	w0, w8
00000000000d3118	ldp	x29, x30, [sp, #0x70]
00000000000d311c	ldp	x20, x19, [sp, #0x60]
00000000000d3120	ldp	x22, x21, [sp, #0x50]
00000000000d3124	add	sp, sp, #0x80
00000000000d3128	ret
00000000000d312c	mov	w8, #0xffce
00000000000d3130	b	0xd3114
00000000000d3134	mov	x19, x0
00000000000d3138	mov	x0, x20
00000000000d313c	bl	__ZN5boost6detail12shared_countD2Ev
00000000000d3140	b	0xd316c
00000000000d3144	b	0xd3158
00000000000d3148	b	0xd3160
00000000000d314c	mov	x19, x0
00000000000d3150	mov	x0, x21
00000000000d3154	b	0xd3184
00000000000d3158	mov	x19, x0
00000000000d315c	b	0xd3178
00000000000d3160	mov	x19, x0
00000000000d3164	b	0xd3188
00000000000d3168	mov	x19, x0
00000000000d316c	add	x8, sp, #0x10
00000000000d3170	add	x0, x8, #0x8
00000000000d3174	bl	__ZN5boost6detail12shared_countD2Ev
00000000000d3178	ldrsb	w8, [sp, #0x37]
00000000000d317c	tbz	w8, #0x1f, 0xd3188
00000000000d3180	ldr	x0, [sp, #0x20]
00000000000d3184	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000d3188	add	x0, sp, #0x38
00000000000d318c	bl	__ZN12UndoResetterD1Ev
00000000000d3190	mov	x0, x19
00000000000d3194	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `MonomerHandler::CalcAttachmentPointAtomType(CDAtom&, unsigned long)`

- **符号原名**：`__ZN14MonomerHandler27CalcAttachmentPointAtomTypeER6CDAtomm`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：73 行

```asm
00000000000d39a4	sub	sp, sp, #0x60
00000000000d39a8	stp	x22, x21, [sp, #0x30]
00000000000d39ac	stp	x20, x19, [sp, #0x40]
00000000000d39b0	stp	x29, x30, [sp, #0x50]
00000000000d39b4	add	x29, sp, #0x50
00000000000d39b8	mov	x20, x0
00000000000d39bc	sub	x8, x1, #0x1
00000000000d39c0	cmp	x8, #0x2
00000000000d39c4	mov	w8, #0x7f
00000000000d39c8	mov	w9, #0x7c
00000000000d39cc	csel	w19, w9, w8, lo
00000000000d39d0	adrp	x1, 1346 ; 0x615000
00000000000d39d4	add	x1, x1, #0x6f3 ; literal pool for: "monomerPolymerType"
00000000000d39d8	add	x0, sp, #0x18
00000000000d39dc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000000d39e0	add	x1, sp, #0x18
00000000000d39e4	mov	x0, x20
00000000000d39e8	bl	__ZN14MonomerHandler13GetMonomerTagERK6CDAtomNSt3__112basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEE
00000000000d39ec	mov	x21, x0
00000000000d39f0	ldrsb	w8, [sp, #0x2f]
00000000000d39f4	tbnz	w8, #0x1f, 0xd3a0c
00000000000d39f8	cbz	x21, 0xd3a18
00000000000d39fc	mov	x0, x21
00000000000d3a00	bl	__ZNK11CDObjectTag13GetInt32ValueEv
00000000000d3a04	mov	x21, x0
00000000000d3a08	b	0xd3a1c
00000000000d3a0c	ldr	x0, [sp, #0x18]
00000000000d3a10	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000d3a14	cbnz	x21, 0xd39fc
00000000000d3a18	mov	w21, #0x1
00000000000d3a1c	adrp	x1, 1346 ; 0x615000
00000000000d3a20	add	x1, x1, #0x706 ; literal pool for: "monomerType"
00000000000d3a24	mov	x0, sp
00000000000d3a28	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000000d3a2c	mov	x1, sp
00000000000d3a30	mov	x0, x20
00000000000d3a34	bl	__ZN14MonomerHandler13GetMonomerTagERK6CDAtomNSt3__112basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEE
00000000000d3a38	mov	x20, x0
00000000000d3a3c	ldrsb	w8, [sp, #0x17]
00000000000d3a40	tbnz	w8, #0x1f, 0xd3a4c
00000000000d3a44	cbnz	x20, 0xd3a58
00000000000d3a48	b	0xd3a68
00000000000d3a4c	ldr	x0, [sp]
00000000000d3a50	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000d3a54	cbz	x20, 0xd3a68
00000000000d3a58	mov	x0, x20
00000000000d3a5c	bl	__ZNK11CDObjectTag13GetInt32ValueEv
00000000000d3a60	cmp	w0, #0x4
00000000000d3a64	b.eq	0xd3a78
00000000000d3a68	cmp	w21, #0x20
00000000000d3a6c	b.eq	0xd3a78
00000000000d3a70	cmp	w21, #0x10
00000000000d3a74	b.ne	0xd3a7c
00000000000d3a78	mov	w19, #0x7f
00000000000d3a7c	mov	x0, x19
00000000000d3a80	ldp	x29, x30, [sp, #0x50]
00000000000d3a84	ldp	x20, x19, [sp, #0x40]
00000000000d3a88	ldp	x22, x21, [sp, #0x30]
00000000000d3a8c	add	sp, sp, #0x60
00000000000d3a90	ret
00000000000d3a94	mov	x19, x0
00000000000d3a98	ldrsb	w8, [sp, #0x17]
00000000000d3a9c	tbz	w8, #0x1f, 0xd3ac0
00000000000d3aa0	mov	x8, sp
00000000000d3aa4	b	0xd3ab8
00000000000d3aa8	mov	x19, x0
00000000000d3aac	ldrsb	w8, [sp, #0x2f]
00000000000d3ab0	tbz	w8, #0x1f, 0xd3ac0
00000000000d3ab4	add	x8, sp, #0x18
00000000000d3ab8	ldr	x0, [x8]
00000000000d3abc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000d3ac0	mov	x0, x19
00000000000d3ac4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `MonomerHandler::GetMonomerPolymerType(cceMonomer const&)`

- **符号原名**：`__ZN14MonomerHandler21GetMonomerPolymerTypeERK10cceMonomer`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：57 行

```asm
00000000000d23d8	sub	sp, sp, #0x30
00000000000d23dc	stp	x20, x19, [sp, #0x10]
00000000000d23e0	stp	x29, x30, [sp, #0x20]
00000000000d23e4	add	x29, sp, #0x20
00000000000d23e8	mov	x19, x0
00000000000d23ec	mov	x8, sp
00000000000d23f0	add	x0, x8, #0x8
00000000000d23f4	ldp	x20, x8, [x19, #0xd0]
00000000000d23f8	stp	x20, x8, [sp]
00000000000d23fc	cbz	x8, 0xd240c
00000000000d2400	add	x8, x8, #0x8
00000000000d2404	mov	w9, #0x1
00000000000d2408	ldadd	w9, w8, [x8]
00000000000d240c	bl	__ZN5boost6detail12shared_countD2Ev
00000000000d2410	cbz	x20, 0xd2448
00000000000d2414	mov	x8, sp
00000000000d2418	add	x20, x8, #0x8
00000000000d241c	ldp	x0, x8, [x19, #0xd0]
00000000000d2420	stp	x0, x8, [sp]
00000000000d2424	cbz	x8, 0xd2434
00000000000d2428	add	x8, x8, #0x8
00000000000d242c	mov	w9, #0x1
00000000000d2430	ldadd	w9, w8, [x8]
00000000000d2434	bl	0x574e64 ; symbol stub for: __ZNK18cceMonomerTemplate14GetPolymerTypeEv
00000000000d2438	mov	x19, x0
00000000000d243c	mov	x0, x20
00000000000d2440	bl	__ZN5boost6detail12shared_countD2Ev
00000000000d2444	b	0xd2494
00000000000d2448	ldr	x0, [x19, #0x20]
00000000000d244c	cbz	x0, 0xd2490
00000000000d2450	ldr	x8, [x0]
00000000000d2454	ldr	x8, [x8, #0x10]
00000000000d2458	blr	x8
00000000000d245c	cmp	w0, #0x80, lsl #12
00000000000d2460	b.ne	0xd2490
00000000000d2464	ldr	x0, [x19, #0x20]
00000000000d2468	cbz	x0, 0xd2490
00000000000d246c	adrp	x1, 1448 ; 0x67a000
00000000000d2470	ldr	x1, [x1, #0x8f8] ; literal pool symbol address: __ZTI9cceObject
00000000000d2474	adrp	x2, 1448 ; 0x67a000
00000000000d2478	ldr	x2, [x2, #0x738] ; literal pool symbol address: __ZTI10ccePolymer
00000000000d247c	mov	x3, #0x0
00000000000d2480	bl	0x575a64 ; symbol stub for: ___dynamic_cast
00000000000d2484	cbz	x0, 0xd2490
00000000000d2488	ldr	w19, [x0, #0xb8]
00000000000d248c	b	0xd2494
00000000000d2490	mov	w19, #0x1
00000000000d2494	mov	x0, x19
00000000000d2498	ldp	x29, x30, [sp, #0x20]
00000000000d249c	ldp	x20, x19, [sp, #0x10]
00000000000d24a0	add	sp, sp, #0x30
00000000000d24a4	ret
00000000000d24a8	mov	x19, x0
00000000000d24ac	mov	x0, x20
00000000000d24b0	bl	__ZN5boost6detail12shared_countD2Ev
00000000000d24b4	mov	x0, x19
00000000000d24b8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `MonomerHandler::SetInlineFlagForMonomer(CDAtom const&, bool)`

- **符号原名**：`__ZN14MonomerHandler23SetInlineFlagForMonomerERK6CDAtomb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：51 行

```asm
00000000000d33dc	sub	sp, sp, #0x50
00000000000d33e0	stp	x22, x21, [sp, #0x20]
00000000000d33e4	stp	x20, x19, [sp, #0x30]
00000000000d33e8	stp	x29, x30, [sp, #0x40]
00000000000d33ec	add	x29, sp, #0x40
00000000000d33f0	mov	x19, x1
00000000000d33f4	mov	x20, x0
00000000000d33f8	adrp	x1, 1348 ; 0x617000
00000000000d33fc	add	x1, x1, #0xc1b ; literal pool for: "monomerInline"
00000000000d3400	add	x0, sp, #0x8
00000000000d3404	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000000d3408	add	x1, sp, #0x8
00000000000d340c	mov	x0, x20
00000000000d3410	bl	__ZN14MonomerHandler13GetMonomerTagERK6CDAtomNSt3__112basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEE
00000000000d3414	mov	x20, x0
00000000000d3418	ldrsb	w8, [sp, #0x1f]
00000000000d341c	tbnz	w8, #0x1f, 0xd3428
00000000000d3420	cbnz	x20, 0xd3434
00000000000d3424	b	0xd346c
00000000000d3428	ldr	x0, [sp, #0x8]
00000000000d342c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000d3430	cbz	x20, 0xd346c
00000000000d3434	mov	w0, #0x28
00000000000d3438	bl	0x5759bc ; symbol stub for: __Znwm
00000000000d343c	mov	x21, x0
00000000000d3440	mov	x1, x20
00000000000d3444	bl	__ZN13UndoModifyTagC2ER11CDObjectTag
00000000000d3448	ldr	x8, [x20]
00000000000d344c	ldr	x8, [x8, #0x1c8]
00000000000d3450	mov	x0, x20
00000000000d3454	mov	x1, x21
00000000000d3458	mov	w2, #0x1
00000000000d345c	blr	x8
00000000000d3460	mov	x0, x20
00000000000d3464	mov	x1, x19
00000000000d3468	bl	__ZN11CDObjectTag11SetTagValueEi
00000000000d346c	ldp	x29, x30, [sp, #0x40]
00000000000d3470	ldp	x20, x19, [sp, #0x30]
00000000000d3474	ldp	x22, x21, [sp, #0x20]
00000000000d3478	add	sp, sp, #0x50
00000000000d347c	ret
00000000000d3480	mov	x19, x0
00000000000d3484	mov	x0, x21
00000000000d3488	b	0xd349c
00000000000d348c	mov	x19, x0
00000000000d3490	ldrsb	w8, [sp, #0x1f]
00000000000d3494	tbz	w8, #0x1f, 0xd34a0
00000000000d3498	ldr	x0, [sp, #0x8]
00000000000d349c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000d34a0	mov	x0, x19
00000000000d34a4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `MonomerHandler::GetMonomerDocument(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, ccePolymerType, cceMonomerType, std::__1::vector<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::allocator<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>> const*)`

- **符号原名**：`__ZN14MonomerHandler18GetMonomerDocumentERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE14ccePolymerType14cceMonomerTypePKNS0_6vectorIS6_NS4_IS6_EEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：40 行

```asm
00000000000d213c	sub	sp, sp, #0x50
00000000000d2140	stp	x20, x19, [sp, #0x30]
00000000000d2144	stp	x29, x30, [sp, #0x40]
00000000000d2148	add	x29, sp, #0x40
00000000000d214c	mov	x19, x8
00000000000d2150	stp	xzr, xzr, [x8]
00000000000d2154	add	x8, sp, #0x10
00000000000d2158	bl	__ZN14MonomerHandler18GetMonomerTemplateERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE14ccePolymerType14cceMonomerTypePKNS0_6vectorIS6_NS4_IS6_EEEE
00000000000d215c	ldr	x0, [sp, #0x10]
00000000000d2160	cbz	x0, 0xd2198
00000000000d2164	mov	x20, sp
00000000000d2168	mov	x8, sp
00000000000d216c	bl	0x574e1c ; symbol stub for: __ZNK18cceMonomerTemplate12GetStructureEv
00000000000d2170	add	x8, sp, #0x20
00000000000d2174	add	x0, x8, #0x8
00000000000d2178	add	x20, x20, #0x8
00000000000d217c	ldp	x8, x9, [sp]
00000000000d2180	stp	xzr, xzr, [sp]
00000000000d2184	stp	xzr, xzr, [sp, #0x20]
00000000000d2188	stp	x8, x9, [x19]
00000000000d218c	bl	__ZN5boost6detail12shared_countD2Ev
00000000000d2190	mov	x0, x20
00000000000d2194	bl	__ZN5boost6detail12shared_countD2Ev
00000000000d2198	add	x8, sp, #0x10
00000000000d219c	add	x0, x8, #0x8
00000000000d21a0	bl	__ZN5boost6detail12shared_countD2Ev
00000000000d21a4	ldp	x29, x30, [sp, #0x40]
00000000000d21a8	ldp	x20, x19, [sp, #0x30]
00000000000d21ac	add	sp, sp, #0x50
00000000000d21b0	ret
00000000000d21b4	mov	x20, x0
00000000000d21b8	add	x8, sp, #0x10
00000000000d21bc	add	x0, x8, #0x8
00000000000d21c0	bl	__ZN5boost6detail12shared_countD2Ev
00000000000d21c4	b	0xd21cc
00000000000d21c8	mov	x20, x0
00000000000d21cc	add	x0, x19, #0x8
00000000000d21d0	bl	__ZN5boost6detail12shared_countD2Ev
00000000000d21d4	mov	x0, x20
00000000000d21d8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `MonomerHandler::GetMonomerAttachments(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, ccePolymerType, cceMonomerType, std::__1::vector<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::allocator<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>> const*)`

- **符号原名**：`__ZN14MonomerHandler21GetMonomerAttachmentsERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE14ccePolymerType14cceMonomerTypePKNS0_6vectorIS6_NS4_IS6_EEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：37 行

```asm
00000000000d21dc	sub	sp, sp, #0x30
00000000000d21e0	stp	x20, x19, [sp, #0x10]
00000000000d21e4	stp	x29, x30, [sp, #0x20]
00000000000d21e8	add	x29, sp, #0x20
00000000000d21ec	mov	x19, x8
00000000000d21f0	str	xzr, [x8, #0x10]
00000000000d21f4	str	xzr, [x8, #0x8]!
00000000000d21f8	str	x8, [x19]
00000000000d21fc	mov	x8, sp
00000000000d2200	bl	__ZN14MonomerHandler18GetMonomerTemplateERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE14ccePolymerType14cceMonomerTypePKNS0_6vectorIS6_NS4_IS6_EEEE
00000000000d2204	ldr	x0, [sp]
00000000000d2208	cbz	x0, 0xd2228
00000000000d220c	bl	0x574e94 ; symbol stub for: __ZNK18cceMonomerTemplate19GetAttachmentPointsEv
00000000000d2210	mov	x2, x0
00000000000d2214	cmp	x0, x19
00000000000d2218	b.eq	0xd2228
00000000000d221c	ldr	x1, [x2], #0x8
00000000000d2220	mov	x0, x19
00000000000d2224	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE28cceMonomerTemplateAttachmentEENS_19__map_value_compareIS7_S9_22cceRGroupNumStringLessLb1EEENS5_IS9_EEE14__assign_multiINS_21__tree_const_iteratorIS9_PNS_11__tree_nodeIS9_PvEElEEEEvT_SM_
00000000000d2228	mov	x8, sp
00000000000d222c	add	x0, x8, #0x8
00000000000d2230	bl	__ZN5boost6detail12shared_countD2Ev
00000000000d2234	ldp	x29, x30, [sp, #0x20]
00000000000d2238	ldp	x20, x19, [sp, #0x10]
00000000000d223c	add	sp, sp, #0x30
00000000000d2240	ret
00000000000d2244	mov	x20, x0
00000000000d2248	mov	x8, sp
00000000000d224c	add	x0, x8, #0x8
00000000000d2250	bl	__ZN5boost6detail12shared_countD2Ev
00000000000d2254	b	0xd225c
00000000000d2258	mov	x20, x0
00000000000d225c	ldr	x1, [x19, #0x8]
00000000000d2260	mov	x0, x19
00000000000d2264	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE28cceMonomerTemplateAttachmentEENS_19__map_value_compareIS7_S9_22cceRGroupNumStringLessLb1EEENS5_IS9_EEE7destroyEPNS_11__tree_nodeIS9_PvEE
00000000000d2268	mov	x0, x20
00000000000d226c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `MonomerHandler::IsInlineMonomer(CDAtom const&)`

- **符号原名**：`__ZN14MonomerHandler15IsInlineMonomerERK6CDAtom`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：36 行

```asm
00000000000d24bc	sub	sp, sp, #0x40
00000000000d24c0	stp	x20, x19, [sp, #0x20]
00000000000d24c4	stp	x29, x30, [sp, #0x30]
00000000000d24c8	add	x29, sp, #0x30
00000000000d24cc	mov	x19, x0
00000000000d24d0	adrp	x1, 1349 ; 0x617000
00000000000d24d4	add	x1, x1, #0xc1b ; literal pool for: "monomerInline"
00000000000d24d8	add	x0, sp, #0x8
00000000000d24dc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000000d24e0	add	x1, sp, #0x8
00000000000d24e4	mov	x0, x19
00000000000d24e8	bl	__ZN14MonomerHandler13GetMonomerTagERK6CDAtomNSt3__112basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEE
00000000000d24ec	mov	x19, x0
00000000000d24f0	ldrsb	w8, [sp, #0x1f]
00000000000d24f4	tbnz	w8, #0x1f, 0xd2510
00000000000d24f8	cbz	x19, 0xd251c
00000000000d24fc	mov	x0, x19
00000000000d2500	bl	__ZNK11CDObjectTag13GetInt32ValueEv
00000000000d2504	cmp	w0, #0x1
00000000000d2508	cset	w0, eq
00000000000d250c	b	0xd2520
00000000000d2510	ldr	x0, [sp, #0x8]
00000000000d2514	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000d2518	cbnz	x19, 0xd24fc
00000000000d251c	mov	w0, #0x0
00000000000d2520	ldp	x29, x30, [sp, #0x30]
00000000000d2524	ldp	x20, x19, [sp, #0x20]
00000000000d2528	add	sp, sp, #0x40
00000000000d252c	ret
00000000000d2530	mov	x19, x0
00000000000d2534	ldrsb	w8, [sp, #0x1f]
00000000000d2538	tbz	w8, #0x1f, 0xd2544
00000000000d253c	ldr	x0, [sp, #0x8]
00000000000d2540	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000d2544	mov	x0, x19
00000000000d2548	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `MonomerHandler::PolymerTypeToConnectionType(ccePolymerType)`

- **符号原名**：`__ZN14MonomerHandler27PolymerTypeToConnectionTypeE14ccePolymerType`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：33 行

```asm
00000000000d2354	stp	x20, x19, [sp, #-0x20]!
00000000000d2358	stp	x29, x30, [sp, #0x10]
00000000000d235c	add	x29, sp, #0x10
00000000000d2360	sub	w8, w0, #0x4
00000000000d2364	extr	w8, w0, w8, #0x2
00000000000d2368	cmp	w8, #0x8
00000000000d236c	b.hs	0xd2394
00000000000d2370	mov	w9, #0x8b
00000000000d2374	lsr	w9, w9, w8
00000000000d2378	tbz	w9, #0x0, 0xd2394
00000000000d237c	adrp	x9, 1208 ; 0x58a000
00000000000d2380	add	x9, x9, #0xf60
00000000000d2384	ldr	w0, [x9, w8, sxtw #2]
00000000000d2388	ldp	x29, x30, [sp, #0x10]
00000000000d238c	ldp	x20, x19, [sp], #0x20
00000000000d2390	ret
00000000000d2394	mov	w0, #0x10
00000000000d2398	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
00000000000d239c	mov	x19, x0
00000000000d23a0	adrp	x1, 1349 ; 0x617000
00000000000d23a4	add	x1, x1, #0xc00 ; literal pool for: "Invalid polymer type value"
00000000000d23a8	bl	__ZNSt16invalid_argumentC1B8ue170006EPKc
00000000000d23ac	adrp	x1, 1448 ; 0x67a000
00000000000d23b0	ldr	x1, [x1, #0x970] ; literal pool symbol address: __ZTISt16invalid_argument
00000000000d23b4	adrp	x2, 1448 ; 0x67a000
00000000000d23b8	ldr	x2, [x2, #0x2f8] ; literal pool symbol address: __ZNSt16invalid_argumentD1Ev
00000000000d23bc	mov	x0, x19
00000000000d23c0	bl	0x575a58 ; symbol stub for: ___cxa_throw
00000000000d23c4	mov	x20, x0
00000000000d23c8	mov	x0, x19
00000000000d23cc	bl	0x575a10 ; symbol stub for: ___cxa_free_exception
00000000000d23d0	mov	x0, x20
00000000000d23d4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `MonomerHandler::ConnectionTypeToPolymerType(CDXExternalConnectionType)`

- **符号原名**：`__ZN14MonomerHandler27ConnectionTypeToPolymerTypeE25CDXExternalConnectionType`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：31 行

```asm
00000000000d22b4	stp	x20, x19, [sp, #-0x20]!
00000000000d22b8	stp	x29, x30, [sp, #0x10]
00000000000d22bc	add	x29, sp, #0x10
00000000000d22c0	cmp	w0, #0x9
00000000000d22c4	b.hs	0xd22ec
00000000000d22c8	mov	w8, #0x1e1
00000000000d22cc	lsr	w8, w8, w0
00000000000d22d0	tbz	w8, #0x0, 0xd22ec
00000000000d22d4	adrp	x8, 1208 ; 0x58a000
00000000000d22d8	add	x8, x8, #0xf3c
00000000000d22dc	ldr	w0, [x8, w0, sxtw #2]
00000000000d22e0	ldp	x29, x30, [sp, #0x10]
00000000000d22e4	ldp	x20, x19, [sp], #0x20
00000000000d22e8	ret
00000000000d22ec	mov	w0, #0x10
00000000000d22f0	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
00000000000d22f4	mov	x19, x0
00000000000d22f8	adrp	x1, 1349 ; 0x617000
00000000000d22fc	add	x1, x1, #0xbe2 ; literal pool for: "Invalid connection type value"
00000000000d2300	bl	__ZNSt16invalid_argumentC1B8ue170006EPKc
00000000000d2304	adrp	x1, 1448 ; 0x67a000
00000000000d2308	ldr	x1, [x1, #0x970] ; literal pool symbol address: __ZTISt16invalid_argument
00000000000d230c	adrp	x2, 1448 ; 0x67a000
00000000000d2310	ldr	x2, [x2, #0x2f8] ; literal pool symbol address: __ZNSt16invalid_argumentD1Ev
00000000000d2314	mov	x0, x19
00000000000d2318	bl	0x575a58 ; symbol stub for: ___cxa_throw
00000000000d231c	mov	x20, x0
00000000000d2320	mov	x0, x19
00000000000d2324	bl	0x575a10 ; symbol stub for: ___cxa_free_exception
00000000000d2328	mov	x0, x20
00000000000d232c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `MonomerHandler::IsMonomerNameInUse(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, ccePolymerType, cceMonomerType, std::__1::vector<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::allocator<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>>*)`

- **符号原名**：`__ZN14MonomerHandler18IsMonomerNameInUseERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE14ccePolymerType14cceMonomerTypePNS0_6vectorIS6_NS4_IS6_EEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：31 行

```asm
00000000000d3d34	sub	sp, sp, #0x60
00000000000d3d38	stp	x24, x23, [sp, #0x20]
00000000000d3d3c	stp	x22, x21, [sp, #0x30]
00000000000d3d40	stp	x20, x19, [sp, #0x40]
00000000000d3d44	stp	x29, x30, [sp, #0x50]
00000000000d3d48	add	x29, sp, #0x50
00000000000d3d4c	mov	x19, x3
00000000000d3d50	mov	x20, x2
00000000000d3d54	mov	x21, x1
00000000000d3d58	mov	x22, x0
00000000000d3d5c	bl	__ZN17LocatableServiceTI17cceMonomerManagerE10GetServiceEv
00000000000d3d60	mov	x23, sp
00000000000d3d64	mov	x8, sp
00000000000d3d68	mov	x1, x21
00000000000d3d6c	mov	x2, x20
00000000000d3d70	mov	x3, x22
00000000000d3d74	mov	x4, x19
00000000000d3d78	bl	0x573d48 ; symbol stub for: __ZN17cceMonomerManager19GetMonomerTemplatesE14ccePolymerType14cceMonomerTypeRKNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEEPKNS2_6vectorIS8_NS6_IS8_EEEE
00000000000d3d7c	ldp	x8, x9, [sp]
00000000000d3d80	cmp	x8, x9
00000000000d3d84	cset	w19, ne
00000000000d3d88	str	x23, [sp, #0x18]
00000000000d3d8c	add	x0, sp, #0x18
00000000000d3d90	bl	__ZNSt3__16vectorIN5boost10shared_ptrI18cceMonomerTemplateEENS_9allocatorIS4_EEE16__destroy_vectorclB8ue170006Ev
00000000000d3d94	mov	x0, x19
00000000000d3d98	ldp	x29, x30, [sp, #0x50]
00000000000d3d9c	ldp	x20, x19, [sp, #0x40]
00000000000d3da0	ldp	x22, x21, [sp, #0x30]
00000000000d3da4	ldp	x24, x23, [sp, #0x20]
00000000000d3da8	add	sp, sp, #0x60
00000000000d3dac	ret
```

### `MonomerHandler::GetMonomerTag(CDAtom const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>)`

- **符号原名**：`__ZN14MonomerHandler13GetMonomerTagERK6CDAtomNSt3__112basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：23 行

```asm
00000000000d254c	stp	x20, x19, [sp, #-0x20]!
00000000000d2550	stp	x29, x30, [sp, #0x10]
00000000000d2554	add	x29, sp, #0x10
00000000000d2558	mov	x19, x1
00000000000d255c	mov	x20, x0
00000000000d2560	bl	__ZNK6CDAtom13IsHELMMonomerEv
00000000000d2564	tbnz	w0, #0x0, 0xd2584
00000000000d2568	mov	x0, x20
00000000000d256c	bl	__ZNK6CDAtom23IsInExpandedHELMMonomerEv
00000000000d2570	cbz	w0, 0xd2598
00000000000d2574	mov	x0, x20
00000000000d2578	bl	__ZNK6CDAtom18GetExpandedResidueEv
00000000000d257c	ldr	x20, [x0, #0xe0]
00000000000d2580	cbz	x20, 0xd2598
00000000000d2584	mov	x0, x20
00000000000d2588	mov	x1, x19
00000000000d258c	ldp	x29, x30, [sp, #0x10]
00000000000d2590	ldp	x20, x19, [sp], #0x20
00000000000d2594	b	__ZNK8CDObject6GetTagERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000000d2598	mov	x0, #0x0
00000000000d259c	ldp	x29, x30, [sp, #0x10]
00000000000d25a0	ldp	x20, x19, [sp], #0x20
00000000000d25a4	ret
```

### `MonomerHandler::GetInstance()`

- **符号原名**：`__ZN14MonomerHandler11GetInstanceEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：18 行

```asm
00000000000d1f40	stp	x29, x30, [sp, #-0x10]!
00000000000d1f44	mov	x29, sp
00000000000d1f48	adrp	x8, 1534 ; 0x6cf000
00000000000d1f4c	add	x8, x8, #0xef0
00000000000d1f50	ldaprb	w8, [x8]
00000000000d1f54	tbz	w8, #0x0, 0xd1f68
00000000000d1f58	adrp	x0, 1534 ; 0x6cf000
00000000000d1f5c	add	x0, x0, #0xeec
00000000000d1f60	ldp	x29, x30, [sp], #0x10
00000000000d1f64	ret
00000000000d1f68	adrp	x0, 1534 ; 0x6cf000
00000000000d1f6c	add	x0, x0, #0xef0
00000000000d1f70	bl	0x575a34 ; symbol stub for: ___cxa_guard_acquire
00000000000d1f74	cbz	w0, 0xd1f58
00000000000d1f78	adrp	x0, 1534 ; 0x6cf000
00000000000d1f7c	add	x0, x0, #0xef0
00000000000d1f80	bl	0x575a40 ; symbol stub for: ___cxa_guard_release
00000000000d1f84	b	0xd1f58
```

### `MonomerHandler::GetMonomerAtomLabel(CDAtom const&)`

- **符号原名**：`__ZN14MonomerHandler19GetMonomerAtomLabelERK6CDAtom`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：17 行

```asm
00000000000d25e4	stp	x20, x19, [sp, #-0x20]!
00000000000d25e8	stp	x29, x30, [sp, #0x10]
00000000000d25ec	add	x29, sp, #0x10
00000000000d25f0	mov	x19, x0
00000000000d25f4	bl	__ZNK6CDAtom23IsInExpandedHELMMonomerEv
00000000000d25f8	cbz	w0, 0xd2610
00000000000d25fc	mov	x0, x19
00000000000d2600	bl	__ZNK6CDAtom18GetExpandedResidueEv
00000000000d2604	cbz	x0, 0xd2618
00000000000d2608	ldr	x0, [x0, #0xe0]
00000000000d260c	b	0xd261c
00000000000d2610	ldr	x0, [x19, #0xf8]
00000000000d2614	cbnz	x0, 0xd261c
00000000000d2618	mov	x0, #0x0
00000000000d261c	ldp	x29, x30, [sp, #0x10]
00000000000d2620	ldp	x20, x19, [sp], #0x20
00000000000d2624	ret
```

### `MonomerHandler::GetMonomerConnectionType(CDAtom const&)`

- **符号原名**：`__ZN14MonomerHandler24GetMonomerConnectionTypeERK6CDAtom`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：15 行

```asm
00000000000d25a8	stp	x20, x19, [sp, #-0x20]!
00000000000d25ac	stp	x29, x30, [sp, #0x10]
00000000000d25b0	add	x29, sp, #0x10
00000000000d25b4	mov	x19, x0
00000000000d25b8	bl	__ZNK6CDAtom23IsInExpandedHELMMonomerEv
00000000000d25bc	cbz	w0, 0xd25d4
00000000000d25c0	mov	x0, x19
00000000000d25c4	bl	__ZNK6CDAtom18GetExpandedResidueEv
00000000000d25c8	ldp	x29, x30, [sp, #0x10]
00000000000d25cc	ldp	x20, x19, [sp], #0x20
00000000000d25d0	b	__ZNK18CDChemicalProperty17GetConnectionTypeEv
00000000000d25d4	ldr	w0, [x19, #0x138]
00000000000d25d8	ldp	x29, x30, [sp, #0x10]
00000000000d25dc	ldp	x20, x19, [sp], #0x20
00000000000d25e0	ret
```

### `MonomerHandler::AtomTypeToPolymerType(AtomType)`

- **符号原名**：`__ZN14MonomerHandler21AtomTypeToPolymerTypeE8AtomType`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：9 行

```asm
00000000000d2290	sub	w8, w0, #0x78
00000000000d2294	cmp	w8, #0x3
00000000000d2298	b.hi	0xd22ac
00000000000d229c	adrp	x9, 1208 ; 0x58a000
00000000000d22a0	add	x9, x9, #0xf80
00000000000d22a4	ldr	w0, [x9, w8, sxtw #2]
00000000000d22a8	ret
00000000000d22ac	mov	w0, #0x1
00000000000d22b0	ret
```

### `MonomerHandler::PolymerTypeToAtomType(ccePolymerType)`

- **符号原名**：`__ZN14MonomerHandler21PolymerTypeToAtomTypeE14ccePolymerType`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：8 行

```asm
00000000000d2270	mov	w8, #0x78
00000000000d2274	mov	w9, #0x7b
00000000000d2278	cmp	w0, #0x8
00000000000d227c	csel	w8, w9, w8, eq
00000000000d2280	mov	w9, #0x79
00000000000d2284	cmp	w0, #0x4
00000000000d2288	csel	w0, w9, w8, eq
00000000000d228c	ret
```

