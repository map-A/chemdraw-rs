# 类反汇编规范：`MonomerImporter`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：11

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `MonomerImporter::MonomerImporter(DocumentBase&)` | 4 | Trivial/Inline |
| `MonomerImporter::MonomerImporter(DocumentBase&)` | 4 | Trivial/Inline |
| `MonomerImporter::Import()` | 56 | Complex |
| `MonomerImporter::ImportFromPolymers(std::__1::vector<CDGroupLikeThing*, std::__1::allocator<CDGroupLikeThing*>> const&)` | 244 | Complex |
| `MonomerImporter::GetPolymersFromObjectSet(CDObjectSet<CDObject> const&)` | 43 | Complex |
| `MonomerImporter::GetMonomersFromPolymers(std::__1::vector<CDGroupLikeThing*, std::__1::allocator<CDGroupLikeThing*>> const&)` | 50 | Complex |
| `MonomerImporter::CreateInMemoryMonomerLibrary()` | 70 | Complex |
| `MonomerImporter::ImportTemplateToDocumentLibrary(CDAtom const&, cceMonomerTemplate&, bool&)` | 557 | Complex |
| `MonomerImporter::GetPolymersFromGroups(std::__1::vector<CDGroupLikeThing*, std::__1::allocator<CDGroupLikeThing*>> const&)` | 22 | Medium |
| `MonomerImporter::DeleteInMemoryMonomerLibrary()` | 67 | Complex |
| `MonomerImporter::CheckAllDocumentsForOrphanMonomers()` | 57 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `MonomerImporter::ImportTemplateToDocumentLibrary(CDAtom const&, cceMonomerTemplate&, bool&)`

- **符号原名**：`__ZN15MonomerImporter31ImportTemplateToDocumentLibraryERK6CDAtomR18cceMonomerTemplateRb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：557 行

```asm
0000000000096cb8	sub	sp, sp, #0x170
0000000000096cbc	stp	x28, x27, [sp, #0x110]
0000000000096cc0	stp	x26, x25, [sp, #0x120]
0000000000096cc4	stp	x24, x23, [sp, #0x130]
0000000000096cc8	stp	x22, x21, [sp, #0x140]
0000000000096ccc	stp	x20, x19, [sp, #0x150]
0000000000096cd0	stp	x29, x30, [sp, #0x160]
0000000000096cd4	add	x29, sp, #0x160
0000000000096cd8	mov	x23, x3
0000000000096cdc	mov	x21, x2
0000000000096ce0	mov	x20, x1
0000000000096ce4	mov	x22, x0
0000000000096ce8	mov	x19, x8
0000000000096cec	adrp	x8, 1508 ; 0x67a000
0000000000096cf0	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
0000000000096cf4	ldr	x8, [x8]
0000000000096cf8	stur	x8, [x29, #-0x68]
0000000000096cfc	mov	x0, x2
0000000000096d00	bl	0x574f00 ; symbol stub for: __ZNK18cceMonomerTemplate9GetSymbolEv
0000000000096d04	ldrsb	w8, [x0, #0x17]
0000000000096d08	tbnz	w8, #0x1f, 0x96d20
0000000000096d0c	ldr	q0, [x0]
0000000000096d10	ldr	x8, [x0, #0x10]
0000000000096d14	str	x8, [sp, #0x40]
0000000000096d18	str	q0, [sp, #0x30]
0000000000096d1c	b	0x96d2c
0000000000096d20	ldp	x1, x2, [x0]
0000000000096d24	add	x0, sp, #0x30
0000000000096d28	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
0000000000096d2c	ldr	x24, [x22]
0000000000096d30	add	x0, sp, #0xa0
0000000000096d34	bl	0x573fac ; symbol stub for: __ZN20cceMonomerIdentifierC1Ev
0000000000096d38	mov	x0, x21
0000000000096d3c	bl	0x574e64 ; symbol stub for: __ZNK18cceMonomerTemplate14GetPolymerTypeEv
0000000000096d40	mov	x1, x0
0000000000096d44	add	x0, sp, #0xa0
0000000000096d48	bl	0x573f94 ; symbol stub for: __ZN20cceMonomerIdentifier14SetPolymerTypeE14ccePolymerType
0000000000096d4c	mov	x0, x21
0000000000096d50	bl	0x574e58 ; symbol stub for: __ZNK18cceMonomerTemplate14GetMonomerTypeEv
0000000000096d54	mov	x1, x0
0000000000096d58	add	x0, sp, #0xa0
0000000000096d5c	bl	0x573f88 ; symbol stub for: __ZN20cceMonomerIdentifier14SetMonomerTypeE14cceMonomerType
0000000000096d60	mov	x0, x21
0000000000096d64	bl	0x574f00 ; symbol stub for: __ZNK18cceMonomerTemplate9GetSymbolEv
0000000000096d68	mov	x1, x0
0000000000096d6c	add	x0, sp, #0xa0
0000000000096d70	bl	0x573fa0 ; symbol stub for: __ZN20cceMonomerIdentifier9SetSymbolERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000096d74	ldrsb	w8, [x24, #0x347]
0000000000096d78	tbnz	w8, #0x1f, 0x96d94
0000000000096d7c	add	x8, x24, #0x330
0000000000096d80	ldr	q0, [x8]
0000000000096d84	str	q0, [sp, #0x80]
0000000000096d88	ldr	x8, [x8, #0x10]
0000000000096d8c	str	x8, [sp, #0x90]
0000000000096d90	b	0x96da4
0000000000096d94	ldr	x1, [x24, #0x330]
0000000000096d98	ldr	x2, [x24, #0x338]
0000000000096d9c	add	x0, sp, #0x80
0000000000096da0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
0000000000096da4	stp	xzr, xzr, [sp, #0x60]
0000000000096da8	str	xzr, [sp, #0x70]
0000000000096dac	add	x26, sp, #0x60
0000000000096db0	str	x26, [sp, #0x48]
0000000000096db4	strb	wzr, [sp, #0x50]
0000000000096db8	mov	w0, #0x18
0000000000096dbc	bl	0x5759bc ; symbol stub for: __Znwm
0000000000096dc0	mov	x25, x0
0000000000096dc4	add	x0, x26, #0x10
0000000000096dc8	stp	x25, x25, [sp, #0x60]
0000000000096dcc	add	x8, x25, #0x18
0000000000096dd0	str	x8, [sp, #0x70]
0000000000096dd4	add	x8, sp, #0x80
0000000000096dd8	add	x2, x8, #0x18
0000000000096ddc	add	x1, sp, #0x80
0000000000096de0	mov	x3, x25
0000000000096de4	bl	__ZNSt3__135__uninitialized_allocator_copy_implB8ue170006INS_9allocatorINS_12basic_stringIcNS_11char_traitsIcEENS1_IcEEEEEEPKS6_S9_PS6_EET2_RT_T0_T1_SB_
0000000000096de8	str	x0, [sp, #0x68]
0000000000096dec	ldrsb	w8, [sp, #0x97]
0000000000096df0	tbz	w8, #0x1f, 0x96dfc
0000000000096df4	ldr	x0, [sp, #0x80]
0000000000096df8	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000096dfc	add	x1, sp, #0xa0
0000000000096e00	mov	x0, x24
0000000000096e04	bl	__ZNK12DocumentBase20GetAliasesForMonomerERK20cceMonomerIdentifier
0000000000096e08	mov	x24, x0
0000000000096e0c	mov	x25, x1
0000000000096e10	cmp	x0, x1
0000000000096e14	b.eq	0x96ec8
0000000000096e18	add	x28, sp, #0x48
0000000000096e1c	ldrsb	w8, [x24, #0x7f]
0000000000096e20	tbnz	w8, #0x1f, 0x96e3c
0000000000096e24	add	x8, x24, #0x68
0000000000096e28	ldr	q0, [x8]
0000000000096e2c	str	q0, [sp, #0x80]
0000000000096e30	ldr	x8, [x8, #0x10]
0000000000096e34	str	x8, [sp, #0x90]
0000000000096e38	b	0x96e48
0000000000096e3c	ldp	x1, x2, [x24, #0x68]
0000000000096e40	add	x0, sp, #0x80
0000000000096e44	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
0000000000096e48	bl	__ZN17LocatableServiceTI17cceMonomerManagerE10GetServiceEv
0000000000096e4c	mov	x26, x0
0000000000096e50	mov	x0, x21
0000000000096e54	bl	0x574e64 ; symbol stub for: __ZNK18cceMonomerTemplate14GetPolymerTypeEv
0000000000096e58	mov	x27, x0
0000000000096e5c	mov	x0, x21
0000000000096e60	bl	0x574e58 ; symbol stub for: __ZNK18cceMonomerTemplate14GetMonomerTypeEv
0000000000096e64	mov	x2, x0
0000000000096e68	add	x8, sp, #0x48
0000000000096e6c	add	x3, sp, #0x80
0000000000096e70	add	x4, sp, #0x60
0000000000096e74	mov	x0, x26
0000000000096e78	mov	x1, x27
0000000000096e7c	bl	0x573d48 ; symbol stub for: __ZN17cceMonomerManager19GetMonomerTemplatesE14ccePolymerType14cceMonomerTypeRKNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEEPKNS2_6vectorIS8_NS6_IS8_EEEE
0000000000096e80	bl	__ZN17LocatableServiceTI17cceMonomerManagerE10GetServiceEv
0000000000096e84	str	x0, [sp, #0x18]
0000000000096e88	add	x0, sp, #0x18
0000000000096e8c	add	x2, sp, #0x48
0000000000096e90	mov	x1, x21
0000000000096e94	mov	w3, #0x4
0000000000096e98	bl	0x57442c ; symbol stub for: __ZN34cceMonomerTemplateDuplicateChecker11IsDuplicateERK18cceMonomerTemplateRKNSt3__16vectorIN5boost10shared_ptrIS0_EENS3_9allocatorIS7_EEEEN33cceMonomerTemplateDuplicateFinder13SearchOptionsE
0000000000096e9c	cbnz	w0, 0x96ed0
0000000000096ea0	str	x28, [sp, #0x18]
0000000000096ea4	add	x0, sp, #0x18
0000000000096ea8	bl	__ZNSt3__16vectorIN5boost10shared_ptrI18cceMonomerTemplateEENS_9allocatorIS4_EEE16__destroy_vectorclB8ue170006Ev
0000000000096eac	ldrsb	w8, [sp, #0x97]
0000000000096eb0	tbz	w8, #0x1f, 0x96ebc
0000000000096eb4	ldr	x0, [sp, #0x80]
0000000000096eb8	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000096ebc	ldr	x24, [x24]
0000000000096ec0	cmp	x24, x25
0000000000096ec4	b.ne	0x96e1c
0000000000096ec8	stp	xzr, xzr, [x19]
0000000000096ecc	b	0x96f14
0000000000096ed0	ldr	x8, [sp, #0x48]
0000000000096ed4	ldr	x9, [x8]
0000000000096ed8	str	x9, [x19]
0000000000096edc	ldr	x8, [x8, #0x8]
0000000000096ee0	str	x8, [x19, #0x8]
0000000000096ee4	cbz	x8, 0x96ef4
0000000000096ee8	add	x8, x8, #0x8
0000000000096eec	mov	w9, #0x1
0000000000096ef0	ldadd	w9, w8, [x8]
0000000000096ef4	add	x8, sp, #0x48
0000000000096ef8	str	x8, [sp, #0x18]
0000000000096efc	add	x0, sp, #0x18
0000000000096f00	bl	__ZNSt3__16vectorIN5boost10shared_ptrI18cceMonomerTemplateEENS_9allocatorIS4_EEE16__destroy_vectorclB8ue170006Ev
0000000000096f04	ldrsb	w8, [sp, #0x97]
0000000000096f08	tbz	w8, #0x1f, 0x96f14
0000000000096f0c	ldr	x0, [sp, #0x80]
0000000000096f10	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000096f14	add	x8, sp, #0x60
0000000000096f18	str	x8, [sp, #0x80]
0000000000096f1c	add	x0, sp, #0x80
0000000000096f20	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
0000000000096f24	ldrsb	w8, [sp, #0xf7]
0000000000096f28	tbz	w8, #0x1f, 0x96f34
0000000000096f2c	ldr	x0, [sp, #0xe0]
0000000000096f30	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000096f34	ldrsb	w8, [sp, #0xcf]
0000000000096f38	tbz	w8, #0x1f, 0x96f44
0000000000096f3c	ldr	x0, [sp, #0xb8]
0000000000096f40	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000096f44	ldrsb	w8, [sp, #0xb7]
0000000000096f48	tbz	w8, #0x1f, 0x96f54
0000000000096f4c	ldr	x0, [sp, #0xa0]
0000000000096f50	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000096f54	ldr	x24, [x19]
0000000000096f58	cbnz	x24, 0x97294
0000000000096f5c	mov	x0, x21
0000000000096f60	bl	0x574f00 ; symbol stub for: __ZNK18cceMonomerTemplate9GetSymbolEv
0000000000096f64	ldrsb	w8, [x0, #0x17]
0000000000096f68	tbnz	w8, #0x1f, 0x96f80
0000000000096f6c	ldr	q0, [x0]
0000000000096f70	ldr	x8, [x0, #0x10]
0000000000096f74	str	x8, [sp, #0x70]
0000000000096f78	str	q0, [sp, #0x60]
0000000000096f7c	b	0x96f8c
0000000000096f80	ldp	x1, x2, [x0]
0000000000096f84	add	x0, sp, #0x60
0000000000096f88	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
0000000000096f8c	mov	x0, x21
0000000000096f90	bl	0x574e64 ; symbol stub for: __ZNK18cceMonomerTemplate14GetPolymerTypeEv
0000000000096f94	mov	x24, x0
0000000000096f98	add	x8, sp, #0x80
0000000000096f9c	mov	x0, x22
0000000000096fa0	bl	__ZN15MonomerImporter28CreateInMemoryMonomerLibraryEv
0000000000096fa4	add	x26, sp, #0xa0
0000000000096fa8	ldrsb	w8, [sp, #0x97]
0000000000096fac	tbnz	w8, #0x1f, 0x96fc4
0000000000096fb0	ldr	q0, [sp, #0x80]
0000000000096fb4	str	q0, [x26]
0000000000096fb8	ldr	x8, [sp, #0x90]
0000000000096fbc	str	x8, [sp, #0xb0]
0000000000096fc0	b	0x96fd0
0000000000096fc4	ldp	x1, x2, [sp, #0x80]
0000000000096fc8	add	x0, sp, #0xa0
0000000000096fcc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
0000000000096fd0	stp	xzr, xzr, [sp, #0x48]
0000000000096fd4	str	xzr, [sp, #0x58]
0000000000096fd8	add	x27, sp, #0x48
0000000000096fdc	str	x27, [sp, #0x18]
0000000000096fe0	strb	wzr, [sp, #0x20]
0000000000096fe4	mov	w0, #0x18
0000000000096fe8	bl	0x5759bc ; symbol stub for: __Znwm
0000000000096fec	mov	x25, x0
0000000000096ff0	add	x0, x27, #0x10
0000000000096ff4	stp	x25, x25, [sp, #0x48]
0000000000096ff8	add	x8, x25, #0x18
0000000000096ffc	str	x8, [sp, #0x58]
0000000000097000	add	x8, sp, #0xa0
0000000000097004	add	x2, x8, #0x18
0000000000097008	add	x1, sp, #0xa0
000000000009700c	mov	x3, x25
0000000000097010	bl	__ZNSt3__135__uninitialized_allocator_copy_implB8ue170006INS_9allocatorINS_12basic_stringIcNS_11char_traitsIcEENS1_IcEEEEEEPKS6_S9_PS6_EET2_RT_T0_T1_SB_
0000000000097014	str	x0, [sp, #0x50]
0000000000097018	ldrsb	w8, [sp, #0xb7]
000000000009701c	tbz	w8, #0x1f, 0x97028
0000000000097020	ldr	x0, [sp, #0xa0]
0000000000097024	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000097028	mov	x0, x21
000000000009702c	bl	0x574e58 ; symbol stub for: __ZNK18cceMonomerTemplate14GetMonomerTypeEv
0000000000097030	mov	x2, x0
0000000000097034	add	x0, sp, #0x60
0000000000097038	add	x3, sp, #0x48
000000000009703c	mov	x1, x24
0000000000097040	bl	__ZN14MonomerHandler18IsMonomerNameInUseERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE14ccePolymerType14cceMonomerTypePNS0_6vectorIS6_NS4_IS6_EEEE
0000000000097044	cbz	w0, 0x97158
0000000000097048	ldrsb	w8, [sp, #0x77]
000000000009704c	tbnz	w8, #0x1f, 0x97064
0000000000097050	ldr	q0, [sp, #0x60]
0000000000097054	str	q0, [x26]
0000000000097058	ldr	x8, [sp, #0x70]
000000000009705c	str	x8, [sp, #0xb0]
0000000000097060	b	0x97070
0000000000097064	ldp	x1, x2, [sp, #0x60]
0000000000097068	add	x0, sp, #0xa0
000000000009706c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
0000000000097070	mov	x0, x20
0000000000097074	bl	__ZN14MonomerHandler15IsInlineMonomerERK6CDAtom
0000000000097078	cbz	w0, 0x970ec
000000000009707c	ldrsb	w8, [sp, #0x77]
0000000000097080	cmp	w8, #0x0
0000000000097084	add	x9, sp, #0x60
0000000000097088	ldp	x10, x11, [sp, #0x60]
000000000009708c	csel	x9, x10, x9, lt
0000000000097090	and	x8, x8, #0xff
0000000000097094	csel	x3, x11, x8, lt
0000000000097098	sub	x8, x9, #0x1
000000000009709c	cbz	x3, 0x970ec
; ... (truncated 307 instructions)
```

### `MonomerImporter::ImportFromPolymers(std::__1::vector<CDGroupLikeThing*, std::__1::allocator<CDGroupLikeThing*>> const&)`

- **符号原名**：`__ZN15MonomerImporter18ImportFromPolymersERKNSt3__16vectorIP16CDGroupLikeThingNS0_9allocatorIS3_EEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：244 行

```asm
000000000009665c	stp	x28, x27, [sp, #-0x60]!
0000000000096660	stp	x26, x25, [sp, #0x10]
0000000000096664	stp	x24, x23, [sp, #0x20]
0000000000096668	stp	x22, x21, [sp, #0x30]
000000000009666c	stp	x20, x19, [sp, #0x40]
0000000000096670	stp	x29, x30, [sp, #0x50]
0000000000096674	add	x29, sp, #0x50
0000000000096678	sub	sp, sp, #0x2d0
000000000009667c	mov	x19, x0
0000000000096680	adrp	x8, 1508 ; 0x67a000
0000000000096684	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
0000000000096688	ldr	x8, [x8]
000000000009668c	stur	x8, [x29, #-0x68]
0000000000096690	add	x8, sp, #0xb8
0000000000096694	mov	x0, x1
0000000000096698	bl	__ZN15MonomerImporter23GetMonomersFromPolymersERKNSt3__16vectorIP16CDGroupLikeThingNS0_9allocatorIS3_EEEE
000000000009669c	ldr	x8, [sp, #0xc8]
00000000000966a0	cbz	x8, 0x968f8
00000000000966a4	add	x8, sp, #0xa0
00000000000966a8	mov	x0, x19
00000000000966ac	bl	__ZN15MonomerImporter28CreateInMemoryMonomerLibraryEv
00000000000966b0	bl	__ZN17LocatableServiceTI17cceMonomerManagerE10GetServiceEv
00000000000966b4	add	x1, sp, #0xa0
00000000000966b8	bl	0x573d54 ; symbol stub for: __ZN17cceMonomerManager28SetContextualInMemoryLibraryERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000000966bc	ldrsb	w8, [sp, #0xb7]
00000000000966c0	tbnz	w8, #0x1f, 0x966dc
00000000000966c4	add	x8, sp, #0xa0
00000000000966c8	ldr	q0, [x8]
00000000000966cc	str	q0, [x8, #0x30]
00000000000966d0	ldr	x8, [sp, #0xb0]
00000000000966d4	str	x8, [sp, #0xe0]
00000000000966d8	b	0x966e8
00000000000966dc	ldp	x1, x2, [sp, #0xa0]
00000000000966e0	add	x0, sp, #0xd0
00000000000966e4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000000966e8	stp	xzr, xzr, [sp, #0x88]
00000000000966ec	str	xzr, [sp, #0x98]
00000000000966f0	add	x21, sp, #0x88
00000000000966f4	str	x21, [sp, #0x70]
00000000000966f8	strb	wzr, [sp, #0x78]
00000000000966fc	mov	w0, #0x18
0000000000096700	bl	0x5759bc ; symbol stub for: __Znwm
0000000000096704	mov	x20, x0
0000000000096708	add	x0, x21, #0x10
000000000009670c	stp	x20, x20, [sp, #0x88]
0000000000096710	add	x8, x20, #0x18
0000000000096714	str	x8, [sp, #0x98]
0000000000096718	add	x8, sp, #0xd0
000000000009671c	add	x2, x8, #0x18
0000000000096720	add	x1, sp, #0xd0
0000000000096724	mov	x3, x20
0000000000096728	bl	__ZNSt3__135__uninitialized_allocator_copy_implB8ue170006INS_9allocatorINS_12basic_stringIcNS_11char_traitsIcEENS1_IcEEEEEEPKS6_S9_PS6_EET2_RT_T0_T1_SB_
000000000009672c	str	x0, [sp, #0x90]
0000000000096730	ldrsb	w8, [sp, #0xe7]
0000000000096734	tbz	w8, #0x1f, 0x96740
0000000000096738	ldr	x0, [sp, #0xd0]
000000000009673c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000096740	bl	__ZN17LocatableServiceTI17cceMonomerManagerE10GetServiceEv
0000000000096744	add	x8, sp, #0x70
0000000000096748	bl	0x574de0 ; symbol stub for: __ZNK17cceMonomerManager33GetSharedMonomerLibraryNamespacesEv
000000000009674c	ldr	x23, [sp, #0xb8]
0000000000096750	add	x8, sp, #0xb8
0000000000096754	add	x27, x8, #0x8
0000000000096758	cmp	x23, x27
000000000009675c	b.eq	0x968b8
0000000000096760	mov	x26, #0x0
0000000000096764	mov	x28, #0x0
0000000000096768	add	x8, sp, #0x40
000000000009676c	add	x22, x8, #0x8
0000000000096770	add	x8, sp, #0x50
0000000000096774	add	x21, x8, #0x8
0000000000096778	add	x8, sp, #0x18
000000000009677c	add	x9, x8, #0x8
0000000000096780	add	x8, sp, #0x28
0000000000096784	add	x8, x8, #0x8
0000000000096788	stp	x9, x8, [sp, #0x8]
000000000009678c	add	x8, sp, #0x60
0000000000096790	add	x20, x8, #0x8
0000000000096794	ldr	x25, [x23, #0x20]
0000000000096798	add	x8, sp, #0x60
000000000009679c	mov	x0, x25
00000000000967a0	bl	__ZNK6CDAtom18GetMonomerTemplateEv
00000000000967a4	ldr	x0, [sp, #0x60]
00000000000967a8	bl	0x574edc ; symbol stub for: __ZNK18cceMonomerTemplate25IsResolvedToSharedLibraryEv
00000000000967ac	tbnz	w0, #0x0, 0x96874
00000000000967b0	bl	__ZN17LocatableServiceTI17cceMonomerManagerE10GetServiceEv
00000000000967b4	ldr	x1, [sp, #0x60]
00000000000967b8	add	x8, sp, #0x50
00000000000967bc	add	x2, sp, #0x88
00000000000967c0	bl	0x574dc8 ; symbol stub for: __ZNK17cceMonomerManager28FindTemplateMatchingTemplateERK18cceMonomerTemplatePKNSt3__16vectorINS3_12basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEENS8_ISA_EEEE
00000000000967c4	ldr	x9, [sp, #0x50]
00000000000967c8	cbz	x9, 0x967fc
00000000000967cc	ldr	x8, [sp, #0x58]
00000000000967d0	stp	x9, x8, [sp, #0x40]
00000000000967d4	cbz	x8, 0x967e4
00000000000967d8	add	x8, x8, #0x8
00000000000967dc	mov	w9, #0x1
00000000000967e0	ldadd	w9, w8, [x8]
00000000000967e4	add	x1, sp, #0x40
00000000000967e8	mov	x0, x25
00000000000967ec	bl	__ZN6CDAtom18SetMonomerTemplateEN5boost10shared_ptrIK18cceMonomerTemplateEE
00000000000967f0	mov	x0, x22
00000000000967f4	bl	__ZN5boost6detail12shared_countD2Ev
00000000000967f8	b	0x9686c
00000000000967fc	ldr	x1, [sp, #0x60]
0000000000096800	add	x0, sp, #0xd0
0000000000096804	bl	0x573e80 ; symbol stub for: __ZN18cceMonomerTemplateC1ERKS_
0000000000096808	strb	wzr, [sp, #0x3f]
000000000009680c	add	x8, sp, #0x28
0000000000096810	add	x2, sp, #0xd0
0000000000096814	add	x3, sp, #0x3f
0000000000096818	mov	x0, x19
000000000009681c	mov	x1, x25
0000000000096820	bl	__ZN15MonomerImporter31ImportTemplateToDocumentLibraryERK6CDAtomR18cceMonomerTemplateRb
0000000000096824	ldrb	w24, [sp, #0x3f]
0000000000096828	ldp	x9, x8, [sp, #0x28]
000000000009682c	stp	x9, x8, [sp, #0x18]
0000000000096830	cbz	x8, 0x96840
0000000000096834	add	x8, x8, #0x8
0000000000096838	mov	w9, #0x1
000000000009683c	ldadd	w9, w8, [x8]
0000000000096840	add	x1, sp, #0x18
0000000000096844	mov	x0, x25
0000000000096848	bl	__ZN6CDAtom18SetMonomerTemplateEN5boost10shared_ptrIK18cceMonomerTemplateEE
000000000009684c	add	x26, x26, x24
0000000000096850	ldr	x0, [sp, #0x8]
0000000000096854	bl	__ZN5boost6detail12shared_countD2Ev
0000000000096858	add	x28, x28, #0x1
000000000009685c	ldr	x0, [sp, #0x10]
0000000000096860	bl	__ZN5boost6detail12shared_countD2Ev
0000000000096864	add	x0, sp, #0xd0
0000000000096868	bl	__ZN18cceMonomerTemplateD2Ev
000000000009686c	mov	x0, x21
0000000000096870	bl	__ZN5boost6detail12shared_countD2Ev
0000000000096874	mov	x0, x20
0000000000096878	bl	__ZN5boost6detail12shared_countD2Ev
000000000009687c	ldr	x9, [x23, #0x8]
0000000000096880	cbz	x9, 0x96894
0000000000096884	mov	x8, x9
0000000000096888	ldr	x9, [x9]
000000000009688c	cbnz	x9, 0x96884
0000000000096890	b	0x968a8
0000000000096894	ldr	x8, [x23, #0x10]
0000000000096898	ldr	x9, [x8]
000000000009689c	cmp	x9, x23
00000000000968a0	mov	x23, x8
00000000000968a4	b.ne	0x96894
00000000000968a8	mov	x23, x8
00000000000968ac	cmp	x8, x27
00000000000968b0	b.ne	0x96794
00000000000968b4	b	0x968c0
00000000000968b8	mov	x28, #0x0
00000000000968bc	mov	x26, #0x0
00000000000968c0	sub	x8, x28, x26
00000000000968c4	stp	x8, x26, [x19, #0x10]
00000000000968c8	add	x8, sp, #0x70
00000000000968cc	str	x8, [sp, #0xd0]
00000000000968d0	add	x0, sp, #0xd0
00000000000968d4	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
00000000000968d8	add	x8, sp, #0x88
00000000000968dc	str	x8, [sp, #0xd0]
00000000000968e0	add	x0, sp, #0xd0
00000000000968e4	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
00000000000968e8	ldrsb	w8, [sp, #0xb7]
00000000000968ec	tbz	w8, #0x1f, 0x968f8
00000000000968f0	ldr	x0, [sp, #0xa0]
00000000000968f4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000968f8	ldr	x1, [sp, #0xc0]
00000000000968fc	add	x0, sp, #0xb8
0000000000096900	bl	__ZNSt3__16__treeINS_12__value_typeIP6CDAtom11CDObjectSetI8CDObjectEEENS_19__map_value_compareIS3_S7_NS_4lessIS3_EELb1EEENS_9allocatorIS7_EEE7destroyEPNS_11__tree_nodeIS7_PvEE
0000000000096904	ldur	x8, [x29, #-0x68]
0000000000096908	adrp	x9, 1508 ; 0x67a000
000000000009690c	ldr	x9, [x9, #0xd70] ; literal pool symbol address: ___stack_chk_guard
0000000000096910	ldr	x9, [x9]
0000000000096914	cmp	x9, x8
0000000000096918	b.ne	0x9693c
000000000009691c	add	sp, sp, #0x2d0
0000000000096920	ldp	x29, x30, [sp, #0x50]
0000000000096924	ldp	x20, x19, [sp, #0x40]
0000000000096928	ldp	x22, x21, [sp, #0x30]
000000000009692c	ldp	x24, x23, [sp, #0x20]
0000000000096930	ldp	x26, x25, [sp, #0x10]
0000000000096934	ldp	x28, x27, [sp], #0x60
0000000000096938	ret
000000000009693c	bl	0x575ac4 ; symbol stub for: ___stack_chk_fail
0000000000096940	b	0x96980
0000000000096944	mov	x19, x0
0000000000096948	str	x20, [sp, #0x90]
000000000009694c	b	0x96954
0000000000096950	mov	x19, x0
0000000000096954	add	x0, sp, #0x70
0000000000096958	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
000000000009695c	ldrsb	w8, [sp, #0xe7]
0000000000096960	tbz	w8, #0x1f, 0x96a08
0000000000096964	ldr	x0, [sp, #0xd0]
0000000000096968	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000009696c	b	0x96a08
0000000000096970	mov	x19, x0
0000000000096974	b	0x96a18
0000000000096978	mov	x19, x0
000000000009697c	b	0x969f8
0000000000096980	mov	x19, x0
0000000000096984	b	0x96a08
0000000000096988	mov	x19, x0
000000000009698c	ldr	x0, [sp, #0x8]
0000000000096990	bl	__ZN5boost6detail12shared_countD2Ev
0000000000096994	ldr	x0, [sp, #0x10]
0000000000096998	bl	__ZN5boost6detail12shared_countD2Ev
000000000009699c	b	0x969a4
00000000000969a0	mov	x19, x0
00000000000969a4	add	x0, sp, #0xd0
00000000000969a8	bl	__ZN18cceMonomerTemplateD2Ev
00000000000969ac	b	0x969c4
00000000000969b0	mov	x19, x0
00000000000969b4	b	0x969c4
00000000000969b8	mov	x19, x0
00000000000969bc	mov	x0, x22
00000000000969c0	bl	__ZN5boost6detail12shared_countD2Ev
00000000000969c4	mov	x0, x21
00000000000969c8	bl	__ZN5boost6detail12shared_countD2Ev
00000000000969cc	b	0x969d8
00000000000969d0	b	0x969d4
00000000000969d4	mov	x19, x0
00000000000969d8	mov	x0, x20
00000000000969dc	bl	__ZN5boost6detail12shared_countD2Ev
00000000000969e0	b	0x969e8
00000000000969e4	mov	x19, x0
00000000000969e8	add	x8, sp, #0x70
00000000000969ec	str	x8, [sp, #0xd0]
00000000000969f0	add	x0, sp, #0xd0
00000000000969f4	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
00000000000969f8	add	x8, sp, #0x88
00000000000969fc	str	x8, [sp, #0xd0]
0000000000096a00	add	x0, sp, #0xd0
0000000000096a04	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
0000000000096a08	ldrsb	w8, [sp, #0xb7]
0000000000096a0c	tbz	w8, #0x1f, 0x96a18
0000000000096a10	ldr	x0, [sp, #0xa0]
0000000000096a14	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000096a18	ldr	x1, [sp, #0xc0]
0000000000096a1c	add	x0, sp, #0xb8
0000000000096a20	bl	__ZNSt3__16__treeINS_12__value_typeIP6CDAtom11CDObjectSetI8CDObjectEEENS_19__map_value_compareIS3_S7_NS_4lessIS3_EELb1EEENS_9allocatorIS7_EEE7destroyEPNS_11__tree_nodeIS7_PvEE
0000000000096a24	mov	x0, x19
0000000000096a28	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `MonomerImporter::CreateInMemoryMonomerLibrary()`

- **符号原名**：`__ZN15MonomerImporter28CreateInMemoryMonomerLibraryEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：70 行

```asm
0000000000096ba0	sub	sp, sp, #0x50
0000000000096ba4	stp	x20, x19, [sp, #0x30]
0000000000096ba8	stp	x29, x30, [sp, #0x40]
0000000000096bac	add	x29, sp, #0x40
0000000000096bb0	mov	x20, x0
0000000000096bb4	mov	x19, x8
0000000000096bb8	ldr	x8, [x0]
0000000000096bbc	ldrsb	w9, [x8, #0x347]
0000000000096bc0	tbnz	w9, #0x1f, 0x96bdc
0000000000096bc4	add	x8, x8, #0x330
0000000000096bc8	ldr	q0, [x8]
0000000000096bcc	ldr	x8, [x8, #0x10]
0000000000096bd0	str	x8, [x19, #0x10]
0000000000096bd4	str	q0, [x19]
0000000000096bd8	b	0x96bec
0000000000096bdc	ldr	x1, [x8, #0x330]
0000000000096be0	ldr	x2, [x8, #0x338]
0000000000096be4	mov	x0, x19
0000000000096be8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
0000000000096bec	ldrb	w8, [x19, #0x17]
0000000000096bf0	sxtb	w9, w8
0000000000096bf4	ldr	x10, [x19, #0x8]
0000000000096bf8	cmp	w9, #0x0
0000000000096bfc	csel	x8, x10, x8, lt
0000000000096c00	cbnz	x8, 0x96c5c
0000000000096c04	bl	__ZN17LocatableServiceTI17cceMonomerManagerE10GetServiceEv
0000000000096c08	stp	xzr, xzr, [sp, #0x8]
0000000000096c0c	str	xzr, [sp, #0x18]
0000000000096c10	add	x8, sp, #0x20
0000000000096c14	add	x1, sp, #0x8
0000000000096c18	bl	0x573d00 ; symbol stub for: __ZN17cceMonomerManager13CreateLibraryENSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000096c1c	ldr	x0, [sp, #0x20]
0000000000096c20	bl	0x574d20 ; symbol stub for: __ZNK17cceMonomerLibrary12GetNamespaceEv
0000000000096c24	mov	x1, x0
0000000000096c28	mov	x0, x19
0000000000096c2c	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
0000000000096c30	add	x8, sp, #0x20
0000000000096c34	add	x0, x8, #0x8
0000000000096c38	bl	__ZN5boost6detail12shared_countD2Ev
0000000000096c3c	ldrsb	w8, [sp, #0x1f]
0000000000096c40	tbz	w8, #0x1f, 0x96c4c
0000000000096c44	ldr	x0, [sp, #0x8]
0000000000096c48	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000096c4c	ldr	x8, [x20]
0000000000096c50	add	x0, x8, #0x330
0000000000096c54	mov	x1, x19
0000000000096c58	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
0000000000096c5c	ldp	x29, x30, [sp, #0x40]
0000000000096c60	ldp	x20, x19, [sp, #0x30]
0000000000096c64	add	sp, sp, #0x50
0000000000096c68	ret
0000000000096c6c	b	0x96c78
0000000000096c70	mov	x20, x0
0000000000096c74	b	0x96c90
0000000000096c78	mov	x20, x0
0000000000096c7c	b	0x96ca0
0000000000096c80	mov	x20, x0
0000000000096c84	add	x8, sp, #0x20
0000000000096c88	add	x0, x8, #0x8
0000000000096c8c	bl	__ZN5boost6detail12shared_countD2Ev
0000000000096c90	ldrsb	w8, [sp, #0x1f]
0000000000096c94	tbz	w8, #0x1f, 0x96ca0
0000000000096c98	ldr	x0, [sp, #0x8]
0000000000096c9c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000096ca0	ldrsb	w8, [x19, #0x17]
0000000000096ca4	tbz	w8, #0x1f, 0x96cb0
0000000000096ca8	ldr	x0, [x19]
0000000000096cac	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000096cb0	mov	x0, x20
0000000000096cb4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `MonomerImporter::DeleteInMemoryMonomerLibrary()`

- **符号原名**：`__ZN15MonomerImporter28DeleteInMemoryMonomerLibraryEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：67 行

```asm
000000000009771c	sub	sp, sp, #0x60
0000000000097720	stp	x20, x19, [sp, #0x40]
0000000000097724	stp	x29, x30, [sp, #0x50]
0000000000097728	add	x29, sp, #0x50
000000000009772c	mov	x19, x0
0000000000097730	ldr	x8, [x0]
0000000000097734	ldrsb	w9, [x8, #0x347]
0000000000097738	tbnz	w9, #0x1f, 0x97754
000000000009773c	add	x8, x8, #0x330
0000000000097740	ldr	q0, [x8]
0000000000097744	str	q0, [sp, #0x20]
0000000000097748	ldr	x8, [x8, #0x10]
000000000009774c	str	x8, [sp, #0x30]
0000000000097750	b	0x97764
0000000000097754	ldr	x1, [x8, #0x330]
0000000000097758	ldr	x2, [x8, #0x338]
000000000009775c	add	x0, sp, #0x20
0000000000097760	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
0000000000097764	ldrb	w8, [sp, #0x37]
0000000000097768	sxtb	w9, w8
000000000009776c	ldr	x10, [sp, #0x28]
0000000000097770	cmp	w9, #0x0
0000000000097774	csel	x8, x10, x8, lt
0000000000097778	cbz	x8, 0x977d0
000000000009777c	bl	__ZN17LocatableServiceTI17cceMonomerManagerE10GetServiceEv
0000000000097780	add	x1, sp, #0x20
0000000000097784	bl	0x574d68 ; symbol stub for: __ZNK17cceMonomerManager13LibraryExistsERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000097788	cbz	w0, 0x977d0
000000000009778c	bl	__ZN17LocatableServiceTI17cceMonomerManagerE10GetServiceEv
0000000000097790	ldr	x8, [x0]
0000000000097794	ldr	x8, [x8, #0x28]
0000000000097798	add	x1, sp, #0x20
000000000009779c	blr	x8
00000000000977a0	ldr	x19, [x19]
00000000000977a4	adrp	x1, 1405 ; 0x614000
00000000000977a8	add	x1, x1, #0xcff ; literal pool for: ""
00000000000977ac	add	x0, sp, #0x8
00000000000977b0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000000977b4	add	x0, x19, #0x330
00000000000977b8	add	x1, sp, #0x8
00000000000977bc	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000000977c0	ldrsb	w8, [sp, #0x1f]
00000000000977c4	tbz	w8, #0x1f, 0x977d0
00000000000977c8	ldr	x0, [sp, #0x8]
00000000000977cc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000977d0	ldrsb	w8, [sp, #0x37]
00000000000977d4	tbz	w8, #0x1f, 0x977e0
00000000000977d8	ldr	x0, [sp, #0x20]
00000000000977dc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000977e0	ldp	x29, x30, [sp, #0x50]
00000000000977e4	ldp	x20, x19, [sp, #0x40]
00000000000977e8	add	sp, sp, #0x60
00000000000977ec	ret
00000000000977f0	mov	x19, x0
00000000000977f4	ldrsb	w8, [sp, #0x1f]
00000000000977f8	tbz	w8, #0x1f, 0x97810
00000000000977fc	ldr	x0, [sp, #0x8]
0000000000097800	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000097804	b	0x97810
0000000000097808	b	0x9780c
000000000009780c	mov	x19, x0
0000000000097810	ldrsb	w8, [sp, #0x37]
0000000000097814	tbz	w8, #0x1f, 0x97820
0000000000097818	ldr	x0, [sp, #0x20]
000000000009781c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000097820	mov	x0, x19
0000000000097824	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `MonomerImporter::CheckAllDocumentsForOrphanMonomers()`

- **符号原名**：`__ZN15MonomerImporter34CheckAllDocumentsForOrphanMonomersEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：57 行

```asm
0000000000097828	sub	sp, sp, #0x70
000000000009782c	stp	x22, x21, [sp, #0x40]
0000000000097830	stp	x20, x19, [sp, #0x50]
0000000000097834	stp	x29, x30, [sp, #0x60]
0000000000097838	add	x29, sp, #0x60
000000000009783c	bl	__ZN18DocumentController19GetSharedControllerEv
0000000000097840	add	x19, sp, #0x28
0000000000097844	add	x8, sp, #0x28
0000000000097848	bl	__ZNK18DocumentController12GetDocumentsEv
000000000009784c	ldr	x22, [sp, #0x28]
0000000000097850	add	x19, x19, #0x8
0000000000097854	cmp	x22, x19
0000000000097858	b.eq	0x978cc
000000000009785c	mov	w20, #0x0
0000000000097860	add	x8, sp, #0x8
0000000000097864	add	x21, x8, #0x10
0000000000097868	ldr	x8, [x22, #0x20]
000000000009786c	str	x8, [sp, #0x8]
0000000000097870	str	wzr, [sp, #0x10]
0000000000097874	stp	xzr, xzr, [x21]
0000000000097878	add	x0, sp, #0x8
000000000009787c	bl	__ZN15MonomerImporter6ImportEv
0000000000097880	ldr	x9, [x22, #0x8]
0000000000097884	cbz	x9, 0x97898
0000000000097888	mov	x8, x9
000000000009788c	ldr	x9, [x9]
0000000000097890	cbnz	x9, 0x97888
0000000000097894	b	0x978ac
0000000000097898	ldr	x8, [x22, #0x10]
000000000009789c	ldr	x9, [x8]
00000000000978a0	cmp	x9, x22
00000000000978a4	mov	x22, x8
00000000000978a8	b.ne	0x97898
00000000000978ac	ldr	w9, [sp, #0x20]
00000000000978b0	add	w20, w20, w9
00000000000978b4	mov	x22, x8
00000000000978b8	cmp	x8, x19
00000000000978bc	b.ne	0x97868
00000000000978c0	cmp	w20, #0x0
00000000000978c4	cset	w19, gt
00000000000978c8	b	0x978d0
00000000000978cc	mov	w19, #0x0
00000000000978d0	ldr	x1, [sp, #0x30]
00000000000978d4	add	x0, sp, #0x28
00000000000978d8	bl	__ZNSt3__16__treeIP11DocumentMacNS_4lessIS2_EENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000978dc	mov	x0, x19
00000000000978e0	ldp	x29, x30, [sp, #0x60]
00000000000978e4	ldp	x20, x19, [sp, #0x50]
00000000000978e8	ldp	x22, x21, [sp, #0x40]
00000000000978ec	add	sp, sp, #0x70
00000000000978f0	ret
00000000000978f4	mov	x19, x0
00000000000978f8	ldr	x1, [sp, #0x30]
00000000000978fc	add	x0, sp, #0x28
0000000000097900	bl	__ZNSt3__16__treeIP11DocumentMacNS_4lessIS2_EENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000097904	mov	x0, x19
0000000000097908	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `MonomerImporter::Import()`

- **符号原名**：`__ZN15MonomerImporter6ImportEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：56 行

```asm
000000000009657c	sub	sp, sp, #0x50
0000000000096580	stp	x20, x19, [sp, #0x30]
0000000000096584	stp	x29, x30, [sp, #0x40]
0000000000096588	add	x29, sp, #0x40
000000000009658c	mov	x19, x0
0000000000096590	ldr	w8, [x0, #0x8]
0000000000096594	cbz	w8, 0x965c8
0000000000096598	ldr	x8, [x19]
000000000009659c	add	x0, x8, #0x200
00000000000965a0	add	x8, sp, #0x8
00000000000965a4	bl	__ZN15MonomerImporter24GetPolymersFromObjectSetERK11CDObjectSetI8CDObjectE
00000000000965a8	add	x1, sp, #0x8
00000000000965ac	mov	x0, x19
00000000000965b0	bl	__ZN15MonomerImporter18ImportFromPolymersERKNSt3__16vectorIP16CDGroupLikeThingNS0_9allocatorIS3_EEEE
00000000000965b4	ldr	x0, [sp, #0x8]
00000000000965b8	cbz	x0, 0x96608
00000000000965bc	str	x0, [sp, #0x10]
00000000000965c0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000965c4	b	0x96608
00000000000965c8	ldr	x1, [x19]
00000000000965cc	add	x0, sp, #0x20
00000000000965d0	bl	__ZN12UndoDisablerC1EP12DocumentBase
00000000000965d4	ldr	x0, [x19]
00000000000965d8	bl	__ZN12DocumentBase11GetMainPageEv
00000000000965dc	add	x8, sp, #0x8
00000000000965e0	bl	__ZNK4Page15GetHELMPolymersEv
00000000000965e4	add	x1, sp, #0x8
00000000000965e8	mov	x0, x19
00000000000965ec	bl	__ZN15MonomerImporter18ImportFromPolymersERKNSt3__16vectorIP16CDGroupLikeThingNS0_9allocatorIS3_EEEE
00000000000965f0	ldr	x0, [sp, #0x8]
00000000000965f4	cbz	x0, 0x96600
00000000000965f8	str	x0, [sp, #0x10]
00000000000965fc	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000096600	add	x0, sp, #0x20
0000000000096604	bl	__ZN12UndoDisablerD1Ev
0000000000096608	ldp	x29, x30, [sp, #0x40]
000000000009660c	ldp	x20, x19, [sp, #0x30]
0000000000096610	add	sp, sp, #0x50
0000000000096614	ret
0000000000096618	mov	x19, x0
000000000009661c	ldr	x0, [sp, #0x8]
0000000000096620	cbz	x0, 0x9664c
0000000000096624	str	x0, [sp, #0x10]
0000000000096628	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000009662c	b	0x9664c
0000000000096630	mov	x19, x0
0000000000096634	ldr	x0, [sp, #0x8]
0000000000096638	cbz	x0, 0x96654
000000000009663c	str	x0, [sp, #0x10]
0000000000096640	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000096644	b	0x96654
0000000000096648	mov	x19, x0
000000000009664c	add	x0, sp, #0x20
0000000000096650	bl	__ZN12UndoDisablerD1Ev
0000000000096654	mov	x0, x19
0000000000096658	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `MonomerImporter::GetMonomersFromPolymers(std::__1::vector<CDGroupLikeThing*, std::__1::allocator<CDGroupLikeThing*>> const&)`

- **符号原名**：`__ZN15MonomerImporter23GetMonomersFromPolymersERKNSt3__16vectorIP16CDGroupLikeThingNS0_9allocatorIS3_EEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：50 行

```asm
0000000000096ad8	sub	sp, sp, #0x70
0000000000096adc	stp	x22, x21, [sp, #0x40]
0000000000096ae0	stp	x20, x19, [sp, #0x50]
0000000000096ae4	stp	x29, x30, [sp, #0x60]
0000000000096ae8	add	x29, sp, #0x60
0000000000096aec	mov	x19, x8
0000000000096af0	str	xzr, [x8, #0x10]
0000000000096af4	str	xzr, [x8, #0x8]!
0000000000096af8	str	x8, [x19]
0000000000096afc	ldp	x22, x8, [x0]
0000000000096b00	cmp	x22, x8
0000000000096b04	b.eq	0x96b60
0000000000096b08	mov	x20, x0
0000000000096b0c	add	x8, sp, #0x8
0000000000096b10	add	x21, x8, #0x8
0000000000096b14	ldr	x0, [x22]
0000000000096b18	ldr	x8, [x0]
0000000000096b1c	ldr	x9, [x8, #0x488]
0000000000096b20	add	x8, sp, #0x8
0000000000096b24	blr	x9
0000000000096b28	ldr	x1, [sp, #0x8]
0000000000096b2c	ldr	x4, [x19]
0000000000096b30	add	x8, sp, #0x28
0000000000096b34	add	x0, sp, #0x20
0000000000096b38	mov	x2, x21
0000000000096b3c	mov	x3, x19
0000000000096b40	bl	__ZNKSt3__111__copy_loopINS_17_ClassicAlgPolicyEEclB8ue170006INS_14__map_iteratorINS_15__tree_iteratorINS_12__value_typeIP6CDAtom11CDObjectSetI8CDObjectEEEPNS_11__tree_nodeISC_PvEElEEEESI_NS_15insert_iteratorINS_3mapIS8_SB_NS_4lessIS8_EENS_9allocatorINS_4pairIKS8_SB_EEEEEEEEEENSO_IT_T1_EESU_T0_SV_
0000000000096b44	ldr	x1, [sp, #0x10]
0000000000096b48	add	x0, sp, #0x8
0000000000096b4c	bl	__ZNSt3__16__treeINS_12__value_typeIP6CDAtom11CDObjectSetI8CDObjectEEENS_19__map_value_compareIS3_S7_NS_4lessIS3_EELb1EEENS_9allocatorIS7_EEE7destroyEPNS_11__tree_nodeIS7_PvEE
0000000000096b50	add	x22, x22, #0x8
0000000000096b54	ldr	x8, [x20, #0x8]
0000000000096b58	cmp	x22, x8
0000000000096b5c	b.ne	0x96b14
0000000000096b60	ldp	x29, x30, [sp, #0x60]
0000000000096b64	ldp	x20, x19, [sp, #0x50]
0000000000096b68	ldp	x22, x21, [sp, #0x40]
0000000000096b6c	add	sp, sp, #0x70
0000000000096b70	ret
0000000000096b74	mov	x20, x0
0000000000096b78	ldr	x1, [sp, #0x10]
0000000000096b7c	add	x0, sp, #0x8
0000000000096b80	bl	__ZNSt3__16__treeINS_12__value_typeIP6CDAtom11CDObjectSetI8CDObjectEEENS_19__map_value_compareIS3_S7_NS_4lessIS3_EELb1EEENS_9allocatorIS7_EEE7destroyEPNS_11__tree_nodeIS7_PvEE
0000000000096b84	b	0x96b8c
0000000000096b88	mov	x20, x0
0000000000096b8c	ldr	x1, [x19, #0x8]
0000000000096b90	mov	x0, x19
0000000000096b94	bl	__ZNSt3__16__treeINS_12__value_typeIP6CDAtom11CDObjectSetI8CDObjectEEENS_19__map_value_compareIS3_S7_NS_4lessIS3_EELb1EEENS_9allocatorIS7_EEE7destroyEPNS_11__tree_nodeIS7_PvEE
0000000000096b98	mov	x0, x20
0000000000096b9c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `MonomerImporter::GetPolymersFromObjectSet(CDObjectSet<CDObject> const&)`

- **符号原名**：`__ZN15MonomerImporter24GetPolymersFromObjectSetERK11CDObjectSetI8CDObjectE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：43 行

```asm
0000000000096a2c	sub	sp, sp, #0x50
0000000000096a30	stp	x20, x19, [sp, #0x30]
0000000000096a34	stp	x29, x30, [sp, #0x40]
0000000000096a38	add	x29, sp, #0x40
0000000000096a3c	mov	x1, x0
0000000000096a40	mov	x19, x8
0000000000096a44	add	x8, sp, #0x18
0000000000096a48	stp	xzr, xzr, [sp, #0x20]
0000000000096a4c	add	x20, x8, #0x8
0000000000096a50	str	x20, [sp, #0x18]
0000000000096a54	add	x0, sp, #0x18
0000000000096a58	bl	__ZN11CDObjectSetI16CDGroupLikeThingE5UnionERKS_I8CDObjectE
0000000000096a5c	ldr	x1, [sp, #0x18]
0000000000096a60	mov	x0, sp
0000000000096a64	mov	x2, x20
0000000000096a68	bl	__ZNSt3__16vectorIP16CDGroupLikeThingNS_9allocatorIS2_EEEC2INS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEELi0EEET_SD_
0000000000096a6c	mov	x0, sp
0000000000096a70	mov	x8, x19
0000000000096a74	bl	__ZN15MonomerImporter21GetPolymersFromGroupsERKNSt3__16vectorIP16CDGroupLikeThingNS0_9allocatorIS3_EEEE
0000000000096a78	ldr	x0, [sp]
0000000000096a7c	cbz	x0, 0x96a88
0000000000096a80	str	x0, [sp, #0x8]
0000000000096a84	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000096a88	ldr	x1, [sp, #0x20]
0000000000096a8c	add	x0, sp, #0x18
0000000000096a90	bl	__ZNSt3__16__treeIP16CDGroupLikeThing16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000096a94	ldp	x29, x30, [sp, #0x40]
0000000000096a98	ldp	x20, x19, [sp, #0x30]
0000000000096a9c	add	sp, sp, #0x50
0000000000096aa0	ret
0000000000096aa4	mov	x19, x0
0000000000096aa8	ldr	x0, [sp]
0000000000096aac	cbz	x0, 0x96ac4
0000000000096ab0	str	x0, [sp, #0x8]
0000000000096ab4	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000096ab8	b	0x96ac4
0000000000096abc	b	0x96ac0
0000000000096ac0	mov	x19, x0
0000000000096ac4	ldr	x1, [sp, #0x20]
0000000000096ac8	add	x0, sp, #0x18
0000000000096acc	bl	__ZNSt3__16__treeIP16CDGroupLikeThing16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000096ad0	mov	x0, x19
0000000000096ad4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `MonomerImporter::GetPolymersFromGroups(std::__1::vector<CDGroupLikeThing*, std::__1::allocator<CDGroupLikeThing*>> const&)`

- **符号原名**：`__ZN15MonomerImporter21GetPolymersFromGroupsERKNSt3__16vectorIP16CDGroupLikeThingNS0_9allocatorIS3_EEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：22 行

```asm
000000000009756c	stp	x20, x19, [sp, #-0x20]!
0000000000097570	stp	x29, x30, [sp, #0x10]
0000000000097574	add	x29, sp, #0x10
0000000000097578	mov	x19, x8
000000000009757c	stp	xzr, xzr, [x8]
0000000000097580	str	xzr, [x8, #0x10]
0000000000097584	ldp	x8, x1, [x0]
0000000000097588	mov	x0, x8
000000000009758c	mov	x2, x19
0000000000097590	mov	w3, #0x458
0000000000097594	mov	w4, #0x1
0000000000097598	bl	__ZN5boost9algorithm7copy_ifINSt3__111__wrap_iterIPKP16CDGroupLikeThingEENS2_20back_insert_iteratorINS2_6vectorIS5_NS2_9allocatorIS5_EEEEEENS_4_mfi2mfIMS4_KFbvEbS4_JEEEEET0_T_SL_SK_T1_
000000000009759c	ldp	x29, x30, [sp, #0x10]
00000000000975a0	ldp	x20, x19, [sp], #0x20
00000000000975a4	ret
00000000000975a8	mov	x20, x0
00000000000975ac	ldr	x0, [x19]
00000000000975b0	cbz	x0, 0x975bc
00000000000975b4	str	x0, [x19, #0x8]
00000000000975b8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000975bc	mov	x0, x20
00000000000975c0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

