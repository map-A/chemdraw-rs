# 类反汇编规范：`ObjectCleanupHandler`

- **所属子系统**：`03_layout_cleanup`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：21

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ObjectCleanupHandler::CleanUpSequence(CdSelection const&) const` | 34 | Complex |
| `ObjectCleanupHandler::MakeSequenceCleaner()` | 29 | Medium |
| `ObjectCleanupHandler::CleanUpExpandedSequence(CdSelection const&) const` | 34 | Complex |
| `ObjectCleanupHandler::CleanUpStructure(CdSelection const&) const` | 2 | Trivial/Inline |
| `ObjectCleanupHandler::CleanUpStructure(CdSelection const&, unsigned int) const` | 198 | Complex |
| `ObjectCleanupHandler::TidyStructure(CdSelection const&) const` | 2 | Trivial/Inline |
| `ObjectCleanupHandler::RegenerateCoordinatesDenovo(CdSelection const&) const` | 3 | Trivial/Inline |
| `ObjectCleanupHandler::PublicCleanUpStructure(CdSelection const&, unsigned int) const` | 1 | Trivial/Inline |
| `ObjectCleanupHandler::CleanUpReaction(CdSelection const&) const` | 43 | Complex |
| `ObjectCleanupHandler::CleanUpReactionAugmented(CdSelection const&) const` | 43 | Complex |
| `ObjectCleanupHandler::Handle2DAromatics(std::__1::map<CDObject*, CDObjectSet<CDBond>, std::__1::less<CDObject*>, std::__1::allocator<std::__1::pair<CDObject* const, CDObjectSet<CDBond>>>> const&)` | 58 | Complex |
| `ObjectCleanupHandler::Handle3DAromatics(std::__1::map<CDObject*, CDObjectSet<CDBond>, std::__1::less<CDObject*>, std::__1::allocator<std::__1::pair<CDObject* const, CDObjectSet<CDBond>>>> const&)` | 94 | Complex |
| `ObjectCleanupHandler::PerceiveAromatics(CdSelection const&)` | 50 | Complex |
| `ObjectCleanupHandler::Perform3DCleanUp(CdSelection const&) const` | 22 | Medium |
| `ObjectCleanupHandler::Generate3DCoordinates(CdSelection const&) const` | 315 | Complex |
| `ObjectCleanupHandler::SetPreserveBondLength(bool)` | 2 | Trivial/Inline |
| `ObjectCleanupHandler::GetPreserveBondLength() const` | 2 | Trivial/Inline |
| `ObjectCleanupHandler::SetExpandSelection(bool)` | 2 | Trivial/Inline |
| `ObjectCleanupHandler::GetExpandSelection() const` | 2 | Trivial/Inline |
| `ObjectCleanupHandler::SetShowErrors(bool)` | 2 | Trivial/Inline |
| `ObjectCleanupHandler::GetShowErrors() const` | 2 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ObjectCleanupHandler::Generate3DCoordinates(CdSelection const&) const`

- **符号原名**：`__ZNK20ObjectCleanupHandler21Generate3DCoordinatesERK11CdSelection`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：315 行

```asm
0000000000279ac4	stp	x28, x27, [sp, #-0x60]!
0000000000279ac8	stp	x26, x25, [sp, #0x10]
0000000000279acc	stp	x24, x23, [sp, #0x20]
0000000000279ad0	stp	x22, x21, [sp, #0x30]
0000000000279ad4	stp	x20, x19, [sp, #0x40]
0000000000279ad8	stp	x29, x30, [sp, #0x50]
0000000000279adc	add	x29, sp, #0x50
0000000000279ae0	sub	sp, sp, #0x2f0
0000000000279ae4	mov	x19, x1
0000000000279ae8	mov	x20, x0
0000000000279aec	adrp	x0, 943 ; 0x628000
0000000000279af0	add	x0, x0, #0x20d ; literal pool for: "3DCleanAtomLimit"
0000000000279af4	bl	__Z14GetPrefIntegerPKc
0000000000279af8	mov	x21, x0
0000000000279afc	mov	x0, x19
0000000000279b00	mov	x1, #0x0
0000000000279b04	bl	__ZNK11CdSelection13GetCcMoleculeEP20DerivedAtomBondTable
0000000000279b08	cbz	x0, 0x279d34
0000000000279b0c	bl	0x574a44 ; symbol stub for: __ZNK10ccMolecule17GetTotalAtomCountEv
0000000000279b10	cmp	w0, w21
0000000000279b14	b.gt	0x279d64
0000000000279b18	mov	x0, x19
0000000000279b1c	bl	__ZNK11CdSelection22RefreshCachedFragmentsEv
0000000000279b20	ldr	x8, [x19, #0xa0]
0000000000279b24	ldr	x8, [x8, #0x10]
0000000000279b28	cmp	x8, #0x1
0000000000279b2c	b.ne	0x279b44
0000000000279b30	mov	x0, x19
0000000000279b34	bl	__ZNK11CdSelection29RefreshCachedPartialFragmentsEv
0000000000279b38	ldr	x8, [x19, #0xf0]
0000000000279b3c	ldr	x8, [x8, #0x10]
0000000000279b40	cbz	x8, 0x279d20
0000000000279b44	mov	x0, x19
0000000000279b48	bl	__ZNK11CdSelection22RefreshCachedFragmentsEv
0000000000279b4c	ldr	x1, [x19, #0xa0]
0000000000279b50	sub	x0, x29, #0x70
0000000000279b54	bl	__ZNSt3__13setIP10CDFragment16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEEC2B8ue170006ERKS7_
0000000000279b58	mov	x0, x19
0000000000279b5c	bl	__ZNK11CdSelection29RefreshCachedPartialFragmentsEv
0000000000279b60	ldr	x1, [x19, #0xf0]
0000000000279b64	sub	x0, x29, #0x90
0000000000279b68	bl	__ZNSt3__13mapIP10CDFragment11CDObjectSetI8CDObjectENS_4lessIS2_EENS_9allocatorINS_4pairIKS2_S5_EEEEEC2B8ue170006ERKSD_
0000000000279b6c	ldur	x25, [x29, #-0x70]
0000000000279b70	sub	x8, x29, #0x70
0000000000279b74	add	x23, x8, #0x8
0000000000279b78	adrp	x22, 1030 ; 0x67f000
0000000000279b7c	add	x22, x22, #0x120
0000000000279b80	cmp	x25, x23
0000000000279b84	b.eq	0x279c30
0000000000279b88	sub	x8, x29, #0xb0
0000000000279b8c	add	x24, x8, #0x8
0000000000279b90	mov	x8, sp
0000000000279b94	add	x21, x8, #0x238
0000000000279b98	add	x26, x22, #0x10
0000000000279b9c	stp	xzr, xzr, [x24]
0000000000279ba0	stur	x24, [x29, #-0xb0]
0000000000279ba4	ldr	x0, [x25, #0x20]
0000000000279ba8	sub	x1, x29, #0xb0
0000000000279bac	bl	__ZNK16CDGroupLikeThing22GetAllContainedObjectsEP11CDObjectSetI8CDObjectE
0000000000279bb0	ldr	x1, [x19, #0x10]
0000000000279bb4	mov	x0, sp
0000000000279bb8	sub	x2, x29, #0xb0
0000000000279bbc	mov	w3, #0x0
0000000000279bc0	bl	__ZN14CdSetSelectionC2EPK4PageRK11CDObjectSetI8CDObjectEb
0000000000279bc4	mov	x1, sp
0000000000279bc8	mov	x0, x20
0000000000279bcc	mov	w2, #0x40000000
0000000000279bd0	bl	__ZNK20ObjectCleanupHandler16CleanUpStructureERK11CdSelectionj
0000000000279bd4	str	x26, [sp]
0000000000279bd8	ldr	x1, [sp, #0x240]
0000000000279bdc	mov	x0, x21
0000000000279be0	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000279be4	mov	x0, sp
0000000000279be8	bl	__ZN11CdSelectionD2Ev
0000000000279bec	ldur	x1, [x29, #-0xa8]
0000000000279bf0	sub	x0, x29, #0xb0
0000000000279bf4	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000279bf8	ldr	x9, [x25, #0x8]
0000000000279bfc	cbz	x9, 0x279c10
0000000000279c00	mov	x8, x9
0000000000279c04	ldr	x9, [x9]
0000000000279c08	cbnz	x9, 0x279c00
0000000000279c0c	b	0x279c24
0000000000279c10	ldr	x8, [x25, #0x10]
0000000000279c14	ldr	x9, [x8]
0000000000279c18	cmp	x9, x25
0000000000279c1c	mov	x25, x8
0000000000279c20	b.ne	0x279c10
0000000000279c24	mov	x25, x8
0000000000279c28	cmp	x8, x23
0000000000279c2c	b.ne	0x279b9c
0000000000279c30	ldur	x24, [x29, #-0x90]
0000000000279c34	sub	x8, x29, #0x90
0000000000279c38	add	x23, x8, #0x8
0000000000279c3c	cmp	x24, x23
0000000000279c40	b.eq	0x279cc4
0000000000279c44	mov	x8, sp
0000000000279c48	add	x21, x8, #0x238
0000000000279c4c	add	x22, x22, #0x10
0000000000279c50	ldr	x1, [x19, #0x10]
0000000000279c54	add	x2, x24, #0x28
0000000000279c58	mov	x0, sp
0000000000279c5c	mov	w3, #0x0
0000000000279c60	bl	__ZN14CdSetSelectionC2EPK4PageRK11CDObjectSetI8CDObjectEb
0000000000279c64	mov	x1, sp
0000000000279c68	mov	x0, x20
0000000000279c6c	mov	w2, #0x40000000
0000000000279c70	bl	__ZNK20ObjectCleanupHandler16CleanUpStructureERK11CdSelectionj
0000000000279c74	str	x22, [sp]
0000000000279c78	ldr	x1, [sp, #0x240]
0000000000279c7c	mov	x0, x21
0000000000279c80	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000279c84	mov	x0, sp
0000000000279c88	bl	__ZN11CdSelectionD2Ev
0000000000279c8c	ldr	x9, [x24, #0x8]
0000000000279c90	cbz	x9, 0x279ca4
0000000000279c94	mov	x8, x9
0000000000279c98	ldr	x9, [x9]
0000000000279c9c	cbnz	x9, 0x279c94
0000000000279ca0	b	0x279cb8
0000000000279ca4	ldr	x8, [x24, #0x10]
0000000000279ca8	ldr	x9, [x8]
0000000000279cac	cmp	x9, x24
0000000000279cb0	mov	x24, x8
0000000000279cb4	b.ne	0x279ca4
0000000000279cb8	mov	x24, x8
0000000000279cbc	cmp	x8, x23
0000000000279cc0	b.ne	0x279c50
0000000000279cc4	ldur	x1, [x29, #-0x88]
0000000000279cc8	sub	x0, x29, #0x90
0000000000279ccc	bl	__ZNSt3__16__treeINS_12__value_typeIP10CDFragment11CDObjectSetI8CDObjectEEENS_19__map_value_compareIS3_S7_NS_4lessIS3_EELb1EEENS_9allocatorIS7_EEE7destroyEPNS_11__tree_nodeIS7_PvEE
0000000000279cd0	ldur	x1, [x29, #-0x68]
0000000000279cd4	sub	x0, x29, #0x70
0000000000279cd8	bl	__ZNSt3__16__treeIP10CDFragment16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000279cdc	ldr	x8, [x19, #0x10]
0000000000279ce0	ldr	x0, [x8, #0x8]
0000000000279ce4	ldr	x8, [x0]
0000000000279ce8	ldr	x8, [x8, #0xa8]
0000000000279cec	mov	w1, #0x125
0000000000279cf0	blr	x8
0000000000279cf4	ldr	x8, [x19, #0x10]
0000000000279cf8	ldr	x0, [x8, #0x8]
0000000000279cfc	bl	__ZN12DocumentBase8SaveUndoEv
0000000000279d00	add	sp, sp, #0x2f0
0000000000279d04	ldp	x29, x30, [sp, #0x50]
0000000000279d08	ldp	x20, x19, [sp, #0x40]
0000000000279d0c	ldp	x22, x21, [sp, #0x30]
0000000000279d10	ldp	x24, x23, [sp, #0x20]
0000000000279d14	ldp	x26, x25, [sp, #0x10]
0000000000279d18	ldp	x28, x27, [sp], #0x60
0000000000279d1c	ret
0000000000279d20	mov	x0, x20
0000000000279d24	mov	x1, x19
0000000000279d28	mov	w2, #0x40000000
0000000000279d2c	bl	__ZNK20ObjectCleanupHandler16CleanUpStructureERK11CdSelectionj
0000000000279d30	b	0x279cdc
0000000000279d34	mov	w0, #0x10
0000000000279d38	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
0000000000279d3c	mov	x19, x0
0000000000279d40	adrp	x1, 943 ; 0x628000
0000000000279d44	add	x1, x1, #0x21e ; literal pool for: "3D Clean Up could not be performed on this selection."
0000000000279d48	bl	0x5753ec ; symbol stub for: __ZNSt13runtime_errorC1EPKc
0000000000279d4c	adrp	x1, 1025 ; 0x67a000
0000000000279d50	ldr	x1, [x1, #0x968] ; literal pool symbol address: __ZTISt13runtime_error
0000000000279d54	adrp	x2, 1025 ; 0x67a000
0000000000279d58	ldr	x2, [x2, #0x2e8] ; literal pool symbol address: __ZNSt13runtime_errorD1Ev
0000000000279d5c	mov	x0, x19
0000000000279d60	bl	0x575a58 ; symbol stub for: ___cxa_throw
0000000000279d64	mov	x20, x0
0000000000279d68	mov	w0, #0x10
0000000000279d6c	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
0000000000279d70	mov	x19, x0
0000000000279d74	sub	x8, x29, #0xc8
0000000000279d78	mov	x0, x20
0000000000279d7c	mov	x1, #0x0
0000000000279d80	bl	0x5743d8 ; symbol stub for: __ZN2cs8NumToStrEiPKc
0000000000279d84	adrp	x2, 943 ; 0x628000
0000000000279d88	add	x2, x2, #0x254 ; literal pool for: "There are "
0000000000279d8c	sub	x0, x29, #0xc8
0000000000279d90	mov	x1, #0x0
0000000000279d94	bl	0x5754dc ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6insertEmPKc
0000000000279d98	ldr	q0, [x0]
0000000000279d9c	ldr	x8, [x0, #0x10]
0000000000279da0	stur	x8, [x29, #-0xa0]
0000000000279da4	stur	q0, [x29, #-0xb0]
0000000000279da8	stp	xzr, xzr, [x0, #0x8]
0000000000279dac	str	xzr, [x0]
0000000000279db0	adrp	x1, 943 ; 0x628000
0000000000279db4	add	x1, x1, #0x25f ; literal pool for: " atoms selected (including implicit hydrogens) and 3D Clean Up supports no more than "
0000000000279db8	sub	x0, x29, #0xb0
0000000000279dbc	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
0000000000279dc0	ldr	q0, [x0]
0000000000279dc4	ldr	x8, [x0, #0x10]
0000000000279dc8	stur	x8, [x29, #-0x80]
0000000000279dcc	stur	q0, [x29, #-0x90]
0000000000279dd0	stp	xzr, xzr, [x0, #0x8]
0000000000279dd4	str	xzr, [x0]
0000000000279dd8	sub	x20, x29, #0xe0
0000000000279ddc	sub	x8, x29, #0xe0
0000000000279de0	mov	x0, x21
0000000000279de4	mov	x1, #0x0
0000000000279de8	bl	0x5743d8 ; symbol stub for: __ZN2cs8NumToStrEiPKc
0000000000279dec	ldurb	w8, [x29, #-0xc9]
0000000000279df0	sxtb	w9, w8
0000000000279df4	ldp	x10, x11, [x29, #-0xe0]
0000000000279df8	cmp	w9, #0x0
0000000000279dfc	csel	x1, x10, x20, lt
0000000000279e00	csel	x2, x11, x8, lt
0000000000279e04	sub	x0, x29, #0x90
0000000000279e08	bl	0x575494 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
0000000000279e0c	ldr	q0, [x0]
0000000000279e10	ldr	x8, [x0, #0x10]
0000000000279e14	stur	x8, [x29, #-0x60]
0000000000279e18	stur	q0, [x29, #-0x70]
0000000000279e1c	stp	xzr, xzr, [x0, #0x8]
0000000000279e20	str	xzr, [x0]
0000000000279e24	adrp	x1, 943 ; 0x628000
0000000000279e28	add	x1, x1, #0x2b5 ; literal pool for: " total atoms."
0000000000279e2c	sub	x0, x29, #0x70
0000000000279e30	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
0000000000279e34	ldr	q0, [x0]
0000000000279e38	ldr	x8, [x0, #0x10]
0000000000279e3c	str	x8, [sp, #0x10]
0000000000279e40	str	q0, [sp]
0000000000279e44	stp	xzr, xzr, [x0, #0x8]
0000000000279e48	str	xzr, [x0]
0000000000279e4c	mov	w21, #0x1
0000000000279e50	mov	x1, sp
0000000000279e54	mov	x0, x19
0000000000279e58	bl	0x5753f8 ; symbol stub for: __ZNSt13runtime_errorC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000279e5c	mov	w21, #0x0
0000000000279e60	adrp	x1, 1025 ; 0x67a000
0000000000279e64	ldr	x1, [x1, #0x968] ; literal pool symbol address: __ZTISt13runtime_error
0000000000279e68	adrp	x2, 1025 ; 0x67a000
0000000000279e6c	ldr	x2, [x2, #0x2e8] ; literal pool symbol address: __ZNSt13runtime_errorD1Ev
0000000000279e70	mov	x0, x19
0000000000279e74	bl	0x575a58 ; symbol stub for: ___cxa_throw
0000000000279e78	brk	#0x1
0000000000279e7c	mov	x20, x0
0000000000279e80	ldrsb	w8, [sp, #0x17]
0000000000279e84	tbz	w8, #0x1f, 0x279e9c
0000000000279e88	ldr	x0, [sp]
0000000000279e8c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000279e90	b	0x279e9c
0000000000279e94	mov	x20, x0
0000000000279e98	mov	w21, #0x1
0000000000279e9c	ldursb	w8, [x29, #-0x59]
0000000000279ea0	tbz	w8, #0x1f, 0x279eb8
0000000000279ea4	ldur	x0, [x29, #-0x70]
0000000000279ea8	bl	0x5759a4 ; symbol stub for: __ZdlPv
; ... (truncated 65 instructions)
```

### `ObjectCleanupHandler::CleanUpStructure(CdSelection const&, unsigned int) const`

- **符号原名**：`__ZNK20ObjectCleanupHandler16CleanUpStructureERK11CdSelectionj`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：198 行

```asm
00000000002792bc	sub	sp, sp, #0xd0
00000000002792c0	stp	x26, x25, [sp, #0x80]
00000000002792c4	stp	x24, x23, [sp, #0x90]
00000000002792c8	stp	x22, x21, [sp, #0xa0]
00000000002792cc	stp	x20, x19, [sp, #0xb0]
00000000002792d0	stp	x29, x30, [sp, #0xc0]
00000000002792d4	add	x29, sp, #0xc0
00000000002792d8	mov	x21, x2
00000000002792dc	mov	x19, x1
00000000002792e0	mov	x20, x0
00000000002792e4	ldr	x8, [x1, #0x10]
00000000002792e8	ldr	x0, [x8, #0x8]
00000000002792ec	ldr	x8, [x0]
00000000002792f0	ldr	x8, [x8, #0xd8]
00000000002792f4	blr	x8
00000000002792f8	cbz	w0, 0x279368
00000000002792fc	ldrb	w22, [x20]
0000000000279300	ldr	x8, [x19]
0000000000279304	ldr	x8, [x8, #0x10]
0000000000279308	mov	x0, x19
000000000027930c	blr	x8
0000000000279310	mov	x1, x0
0000000000279314	add	x0, sp, #0x48
0000000000279318	bl	__ZNSt3__13setIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEEC2B8ue170006ERKS7_
000000000027931c	add	x8, sp, #0x30
0000000000279320	add	x8, x8, #0x8
0000000000279324	stp	xzr, xzr, [sp, #0x38]
0000000000279328	str	x8, [sp, #0x30]
000000000027932c	ldrb	w8, [x20, #0x1]
0000000000279330	cbz	w8, 0x279370
0000000000279334	add	x23, sp, #0x60
0000000000279338	add	x8, sp, #0x60
000000000027933c	add	x0, sp, #0x48
0000000000279340	mov	x1, #0x0
0000000000279344	mov	w2, #0x0
0000000000279348	bl	__Z22StructureSetContainingRK11CDObjectSetI8CDObjectEPS_I6CDAtomEb
000000000027934c	ldr	x1, [sp, #0x60]
0000000000279350	add	x2, x23, #0x8
0000000000279354	add	x0, sp, #0x30
0000000000279358	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE14__assign_multiINS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEEEvT_SF_
000000000027935c	ldr	x1, [sp, #0x68]
0000000000279360	add	x0, sp, #0x60
0000000000279364	b	0x2794e0
0000000000279368	mov	w19, #0x0
000000000027936c	b	0x279524
0000000000279370	mov	x0, sp
0000000000279374	add	x1, sp, #0x48
0000000000279378	bl	__ZNSt3__13setIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEEC2B8ue170006ERKS7_
000000000027937c	add	x23, sp, #0x60
0000000000279380	add	x8, sp, #0x60
0000000000279384	mov	x0, sp
0000000000279388	bl	__ZNK11CDObjectSetI8CDObjectE6FilterI6CDAtomEES_IT_Ev
000000000027938c	ldr	x24, [sp, #0x60]
0000000000279390	add	x23, x23, #0x8
0000000000279394	cmp	x24, x23
0000000000279398	b.eq	0x279408
000000000027939c	ldr	x0, [x24, #0x20]
00000000002793a0	bl	__ZNK6CDAtom16GetChemicalBondsEv
00000000002793a4	ldp	x25, x26, [x0]
00000000002793a8	cmp	x25, x26
00000000002793ac	b.eq	0x2793d0
00000000002793b0	ldr	x8, [x25]
00000000002793b4	stur	x8, [x29, #-0x48]
00000000002793b8	mov	x0, sp
00000000002793bc	sub	x1, x29, #0x48
00000000002793c0	sub	x2, x29, #0x48
00000000002793c4	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
00000000002793c8	add	x25, x25, #0x8
00000000002793cc	b	0x2793a8
00000000002793d0	ldr	x9, [x24, #0x8]
00000000002793d4	cbz	x9, 0x2793e8
00000000002793d8	mov	x8, x9
00000000002793dc	ldr	x9, [x9]
00000000002793e0	cbnz	x9, 0x2793d8
00000000002793e4	b	0x2793fc
00000000002793e8	ldr	x8, [x24, #0x10]
00000000002793ec	ldr	x9, [x8]
00000000002793f0	cmp	x9, x24
00000000002793f4	mov	x24, x8
00000000002793f8	b.ne	0x2793e8
00000000002793fc	mov	x24, x8
0000000000279400	cmp	x8, x23
0000000000279404	b.ne	0x27939c
0000000000279408	ldr	x1, [sp, #0x68]
000000000027940c	add	x0, sp, #0x60
0000000000279410	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000279414	add	x23, sp, #0x60
0000000000279418	add	x8, sp, #0x60
000000000027941c	mov	x0, sp
0000000000279420	bl	__ZNK11CDObjectSetI8CDObjectE6FilterI6CDBondEES_IT_Ev
0000000000279424	ldr	x24, [sp, #0x60]
0000000000279428	add	x23, x23, #0x8
000000000027942c	cmp	x24, x23
0000000000279430	b.eq	0x2794a0
0000000000279434	ldr	x25, [x24, #0x20]
0000000000279438	ldr	x8, [x25, #0xf0]
000000000027943c	stur	x8, [x29, #-0x48]
0000000000279440	mov	x0, sp
0000000000279444	sub	x1, x29, #0x48
0000000000279448	sub	x2, x29, #0x48
000000000027944c	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
0000000000279450	ldr	x8, [x25, #0xf8]
0000000000279454	stur	x8, [x29, #-0x48]
0000000000279458	mov	x0, sp
000000000027945c	sub	x1, x29, #0x48
0000000000279460	sub	x2, x29, #0x48
0000000000279464	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
0000000000279468	ldr	x9, [x24, #0x8]
000000000027946c	cbz	x9, 0x279480
0000000000279470	mov	x8, x9
0000000000279474	ldr	x9, [x9]
0000000000279478	cbnz	x9, 0x279470
000000000027947c	b	0x279494
0000000000279480	ldr	x8, [x24, #0x10]
0000000000279484	ldr	x9, [x8]
0000000000279488	cmp	x9, x24
000000000027948c	mov	x24, x8
0000000000279490	b.ne	0x279480
0000000000279494	mov	x24, x8
0000000000279498	cmp	x8, x23
000000000027949c	b.ne	0x279434
00000000002794a0	ldr	x1, [sp, #0x68]
00000000002794a4	add	x0, sp, #0x60
00000000002794a8	bl	__ZNSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000002794ac	add	x23, sp, #0x18
00000000002794b0	add	x0, sp, #0x18
00000000002794b4	mov	x1, sp
00000000002794b8	bl	__ZNSt3__13setIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEEC2B8ue170006ERKS7_
00000000002794bc	ldr	x1, [sp, #0x18]
00000000002794c0	add	x2, x23, #0x8
00000000002794c4	add	x0, sp, #0x30
00000000002794c8	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE14__assign_multiINS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEEEvT_SF_
00000000002794cc	ldr	x1, [sp, #0x20]
00000000002794d0	add	x0, sp, #0x18
00000000002794d4	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000002794d8	ldr	x1, [sp, #0x8]
00000000002794dc	mov	x0, sp
00000000002794e0	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000002794e4	orr	w2, w22, w21
00000000002794e8	ldrb	w3, [x20, #0x2]
00000000002794ec	add	x1, sp, #0x30
00000000002794f0	mov	x0, x19
00000000002794f4	mov	x4, #0x0
00000000002794f8	mov	x5, #0x0
00000000002794fc	mov	w6, #0x1
0000000000279500	bl	__Z7CleanUpRK11CdSelectionRK11CDObjectSetI8CDObjectEjbPKNSt3__13mapIP6CDAtomiNS7_4lessISA_EENS7_9allocatorINS7_4pairIKSA_iEEEEEEPKNS8_IP6CDBondiNSB_ISM_EENSD_INSE_IKSM_iEEEEEEb
0000000000279504	cmp	w0, #0x0
0000000000279508	cset	w19, eq
000000000027950c	ldr	x1, [sp, #0x38]
0000000000279510	add	x0, sp, #0x30
0000000000279514	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000279518	ldr	x1, [sp, #0x50]
000000000027951c	add	x0, sp, #0x48
0000000000279520	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000279524	mov	x0, x19
0000000000279528	ldp	x29, x30, [sp, #0xc0]
000000000027952c	ldp	x20, x19, [sp, #0xb0]
0000000000279530	ldp	x22, x21, [sp, #0xa0]
0000000000279534	ldp	x24, x23, [sp, #0x90]
0000000000279538	ldp	x26, x25, [sp, #0x80]
000000000027953c	add	sp, sp, #0xd0
0000000000279540	ret
0000000000279544	mov	x19, x0
0000000000279548	ldr	x1, [sp, #0x20]
000000000027954c	add	x0, sp, #0x18
0000000000279550	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000279554	b	0x2795a8
0000000000279558	b	0x279570
000000000027955c	mov	x19, x0
0000000000279560	ldr	x1, [sp, #0x68]
0000000000279564	add	x0, sp, #0x60
0000000000279568	b	0x2795b0
000000000027956c	b	0x279570
0000000000279570	mov	x19, x0
0000000000279574	b	0x2795b4
0000000000279578	mov	x19, x0
000000000027957c	b	0x2795a8
0000000000279580	b	0x279598
0000000000279584	mov	x19, x0
0000000000279588	ldr	x1, [sp, #0x68]
000000000027958c	add	x0, sp, #0x60
0000000000279590	bl	__ZNSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000279594	b	0x2795a8
0000000000279598	mov	x19, x0
000000000027959c	ldr	x1, [sp, #0x68]
00000000002795a0	add	x0, sp, #0x60
00000000002795a4	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000002795a8	ldr	x1, [sp, #0x8]
00000000002795ac	mov	x0, sp
00000000002795b0	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000002795b4	ldr	x1, [sp, #0x38]
00000000002795b8	add	x0, sp, #0x30
00000000002795bc	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000002795c0	ldr	x1, [sp, #0x50]
00000000002795c4	add	x0, sp, #0x48
00000000002795c8	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000002795cc	mov	x0, x19
00000000002795d0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `ObjectCleanupHandler::Handle3DAromatics(std::__1::map<CDObject*, CDObjectSet<CDBond>, std::__1::less<CDObject*>, std::__1::allocator<std::__1::pair<CDObject* const, CDObjectSet<CDBond>>>> const&)`

- **符号原名**：`__ZN20ObjectCleanupHandler17Handle3DAromaticsERKNSt3__13mapIP8CDObject11CDObjectSetI6CDBondENS0_4lessIS3_EENS0_9allocatorINS0_4pairIKS3_S6_EEEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：94 行

```asm
000000000027982c	stp	x28, x27, [sp, #-0x60]!
0000000000279830	stp	x26, x25, [sp, #0x10]
0000000000279834	stp	x24, x23, [sp, #0x20]
0000000000279838	stp	x22, x21, [sp, #0x30]
000000000027983c	stp	x20, x19, [sp, #0x40]
0000000000279840	stp	x29, x30, [sp, #0x50]
0000000000279844	add	x29, sp, #0x50
0000000000279848	mov	x19, x0
000000000027984c	ldr	x27, [x19], #0x8
0000000000279850	cmp	x27, x19
0000000000279854	b.eq	0x279988
0000000000279858	adrp	x8, 791 ; 0x590000
000000000027985c	add	x8, x8, #0xd94
0000000000279860	ldr	w20, [x8]
0000000000279864	adrp	x21, 1050 ; 0x693000
0000000000279868	add	x21, x21, #0x818
000000000027986c	adrp	x22, 1056 ; 0x699000
0000000000279870	add	x22, x22, #0xfa8
0000000000279874	adrp	x23, 1063 ; 0x6a0000
0000000000279878	add	x23, x23, #0x230
000000000027987c	ldr	x24, [x27, #0x20]
0000000000279880	cbz	x24, 0x2798c4
0000000000279884	mov	x0, x24
0000000000279888	mov	x1, x21
000000000027988c	mov	x2, x22
0000000000279890	mov	x3, #0x0
0000000000279894	bl	0x575a64 ; symbol stub for: ___dynamic_cast
0000000000279898	mov	x25, x0
000000000027989c	mov	x0, x24
00000000002798a0	mov	x1, x21
00000000002798a4	mov	x2, x23
00000000002798a8	mov	x3, #0x0
00000000002798ac	bl	0x575a64 ; symbol stub for: ___dynamic_cast
00000000002798b0	cbz	x25, 0x279900
00000000002798b4	add	x1, x27, #0x28
00000000002798b8	mov	x0, x25
00000000002798bc	mov	x2, x1
00000000002798c0	bl	__Z22RelocateAromaticCircleP9CDGraphicPK11CDObjectSetI6CDBondERS4_
00000000002798c4	ldr	x9, [x27, #0x8]
00000000002798c8	cbz	x9, 0x2798dc
00000000002798cc	mov	x8, x9
00000000002798d0	ldr	x9, [x9]
00000000002798d4	cbnz	x9, 0x2798cc
00000000002798d8	b	0x2798f0
00000000002798dc	ldr	x8, [x27, #0x10]
00000000002798e0	ldr	x9, [x8]
00000000002798e4	cmp	x9, x27
00000000002798e8	mov	x27, x8
00000000002798ec	b.ne	0x2798dc
00000000002798f0	mov	x27, x8
00000000002798f4	cmp	x8, x19
00000000002798f8	b.ne	0x27987c
00000000002798fc	b	0x279988
0000000000279900	mov	x24, x0
0000000000279904	cbz	x0, 0x2798c4
0000000000279908	ldr	x8, [x27, #0x38]
000000000027990c	cbz	x8, 0x2798c4
0000000000279910	add	x26, x27, #0x28
0000000000279914	ldr	x8, [x26]
0000000000279918	ldr	x8, [x8, #0x20]
000000000027991c	ldr	x0, [x8, #0x70]
0000000000279920	cbz	x0, 0x2798c4
0000000000279924	mov	x1, x20
0000000000279928	bl	__ZN4Page13MakeCDEllipseEi
000000000027992c	mov	x25, x0
0000000000279930	mov	x1, x26
0000000000279934	mov	x2, x26
0000000000279938	bl	__Z22RelocateAromaticCircleP9CDGraphicPK11CDObjectSetI6CDBondERS4_
000000000027993c	ldr	x8, [x24, #0x18]
0000000000279940	cbz	x8, 0x27994c
0000000000279944	mov	w1, #0x1
0000000000279948	b	0x279958
000000000027994c	ldrb	w8, [x24, #0x20]
0000000000279950	cmp	w8, #0x0
0000000000279954	cset	w1, ne
0000000000279958	ldr	x8, [x25]
000000000027995c	ldr	x8, [x8, #0x10]
0000000000279960	mov	x0, x25
0000000000279964	blr	x8
0000000000279968	mov	x0, x25
000000000027996c	mov	w1, #0x1
0000000000279970	bl	__ZN8CDObject15SetIgnoreErrorsEb
0000000000279974	ldr	x8, [x24]
0000000000279978	ldr	x8, [x8, #0x270]
000000000027997c	mov	x0, x24
0000000000279980	blr	x8
0000000000279984	b	0x2798c4
0000000000279988	ldp	x29, x30, [sp, #0x50]
000000000027998c	ldp	x20, x19, [sp, #0x40]
0000000000279990	ldp	x22, x21, [sp, #0x30]
0000000000279994	ldp	x24, x23, [sp, #0x20]
0000000000279998	ldp	x26, x25, [sp, #0x10]
000000000027999c	ldp	x28, x27, [sp], #0x60
00000000002799a0	ret
```

### `ObjectCleanupHandler::Handle2DAromatics(std::__1::map<CDObject*, CDObjectSet<CDBond>, std::__1::less<CDObject*>, std::__1::allocator<std::__1::pair<CDObject* const, CDObjectSet<CDBond>>>> const&)`

- **符号原名**：`__ZN20ObjectCleanupHandler17Handle2DAromaticsERKNSt3__13mapIP8CDObject11CDObjectSetI6CDBondENS0_4lessIS3_EENS0_9allocatorINS0_4pairIKS3_S6_EEEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：58 行

```asm
0000000000279744	stp	x26, x25, [sp, #-0x50]!
0000000000279748	stp	x24, x23, [sp, #0x10]
000000000027974c	stp	x22, x21, [sp, #0x20]
0000000000279750	stp	x20, x19, [sp, #0x30]
0000000000279754	stp	x29, x30, [sp, #0x40]
0000000000279758	add	x29, sp, #0x40
000000000027975c	mov	x19, x0
0000000000279760	ldr	x25, [x19], #0x8
0000000000279764	cmp	x25, x19
0000000000279768	b.eq	0x279814
000000000027976c	adrp	x20, 1050 ; 0x693000
0000000000279770	add	x20, x20, #0x818
0000000000279774	adrp	x21, 1056 ; 0x699000
0000000000279778	add	x21, x21, #0xfa8
000000000027977c	adrp	x22, 1063 ; 0x6a0000
0000000000279780	add	x22, x22, #0x230
0000000000279784	ldr	x23, [x25, #0x20]
0000000000279788	cbz	x23, 0x2797dc
000000000027978c	mov	x0, x23
0000000000279790	mov	x1, x20
0000000000279794	mov	x2, x21
0000000000279798	mov	x3, #0x0
000000000027979c	bl	0x575a64 ; symbol stub for: ___dynamic_cast
00000000002797a0	mov	x24, x0
00000000002797a4	mov	x0, x23
00000000002797a8	mov	x1, x20
00000000002797ac	mov	x2, x22
00000000002797b0	mov	x3, #0x0
00000000002797b4	bl	0x575a64 ; symbol stub for: ___dynamic_cast
00000000002797b8	cbz	x24, 0x2797d0
00000000002797bc	add	x1, x25, #0x28
00000000002797c0	mov	x0, x24
00000000002797c4	mov	x2, x1
00000000002797c8	bl	__Z22RelocateAromaticCircleP9CDGraphicPK11CDObjectSetI6CDBondERS4_
00000000002797cc	b	0x2797dc
00000000002797d0	cbz	x0, 0x2797dc
00000000002797d4	add	x1, x25, #0x28
00000000002797d8	bl	__Z22RelocateAromaticSplineP8CDSplineRK11CDObjectSetI6CDBondE
00000000002797dc	ldr	x9, [x25, #0x8]
00000000002797e0	cbz	x9, 0x2797f4
00000000002797e4	mov	x8, x9
00000000002797e8	ldr	x9, [x9]
00000000002797ec	cbnz	x9, 0x2797e4
00000000002797f0	b	0x279808
00000000002797f4	ldr	x8, [x25, #0x10]
00000000002797f8	ldr	x9, [x8]
00000000002797fc	cmp	x9, x25
0000000000279800	mov	x25, x8
0000000000279804	b.ne	0x2797f4
0000000000279808	mov	x25, x8
000000000027980c	cmp	x8, x19
0000000000279810	b.ne	0x279784
0000000000279814	ldp	x29, x30, [sp, #0x40]
0000000000279818	ldp	x20, x19, [sp, #0x30]
000000000027981c	ldp	x22, x21, [sp, #0x20]
0000000000279820	ldp	x24, x23, [sp, #0x10]
0000000000279824	ldp	x26, x25, [sp], #0x50
0000000000279828	ret
```

### `ObjectCleanupHandler::PerceiveAromatics(CdSelection const&)`

- **符号原名**：`__ZN20ObjectCleanupHandler17PerceiveAromaticsERK11CdSelection`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：50 行

```asm
00000000002799a4	sub	sp, sp, #0x50
00000000002799a8	stp	x22, x21, [sp, #0x20]
00000000002799ac	stp	x20, x19, [sp, #0x30]
00000000002799b0	stp	x29, x30, [sp, #0x40]
00000000002799b4	add	x29, sp, #0x40
00000000002799b8	mov	x20, x0
00000000002799bc	mov	x19, x8
00000000002799c0	mov	x21, x8
00000000002799c4	str	xzr, [x21, #0x8]!
00000000002799c8	str	xzr, [x8, #0x10]
00000000002799cc	str	x21, [x8]
00000000002799d0	ldr	x8, [x0, #0x10]
00000000002799d4	ldr	x0, [x8, #0x8]
00000000002799d8	ldr	x8, [x0]
00000000002799dc	ldr	x8, [x8, #0xd8]
00000000002799e0	blr	x8
00000000002799e4	cbz	w0, 0x279a3c
00000000002799e8	add	x22, sp, #0x8
00000000002799ec	add	x8, sp, #0x8
00000000002799f0	mov	x0, x20
00000000002799f4	bl	__Z17PerceiveAromaticsRK11CdSelection
00000000002799f8	ldr	x1, [x19, #0x8]
00000000002799fc	mov	x0, x19
0000000000279a00	bl	__ZNSt3__16__treeINS_12__value_typeIP8CDObject11CDObjectSetI6CDBondEEENS_19__map_value_compareIS3_S7_NS_4lessIS3_EELb1EEENS_9allocatorIS7_EEE7destroyEPNS_11__tree_nodeIS7_PvEE
0000000000279a04	ldp	x8, x1, [sp, #0x8]
0000000000279a08	stp	x8, x1, [x19]
0000000000279a0c	ldr	x8, [sp, #0x18]
0000000000279a10	str	x8, [x19, #0x10]
0000000000279a14	cbz	x8, 0x279a30
0000000000279a18	add	x8, x22, #0x8
0000000000279a1c	str	x21, [x1, #0x10]
0000000000279a20	str	x8, [sp, #0x8]
0000000000279a24	stp	xzr, xzr, [x8]
0000000000279a28	mov	x1, #0x0
0000000000279a2c	b	0x279a34
0000000000279a30	str	x21, [x19]
0000000000279a34	add	x0, sp, #0x8
0000000000279a38	bl	__ZNSt3__16__treeINS_12__value_typeIP8CDObject11CDObjectSetI6CDBondEEENS_19__map_value_compareIS3_S7_NS_4lessIS3_EELb1EEENS_9allocatorIS7_EEE7destroyEPNS_11__tree_nodeIS7_PvEE
0000000000279a3c	ldp	x29, x30, [sp, #0x40]
0000000000279a40	ldp	x20, x19, [sp, #0x30]
0000000000279a44	ldp	x22, x21, [sp, #0x20]
0000000000279a48	add	sp, sp, #0x50
0000000000279a4c	ret
0000000000279a50	b	0x279a54
0000000000279a54	mov	x20, x0
0000000000279a58	ldr	x1, [x19, #0x8]
0000000000279a5c	mov	x0, x19
0000000000279a60	bl	__ZNSt3__16__treeINS_12__value_typeIP8CDObject11CDObjectSetI6CDBondEEENS_19__map_value_compareIS3_S7_NS_4lessIS3_EELb1EEENS_9allocatorIS7_EEE7destroyEPNS_11__tree_nodeIS7_PvEE
0000000000279a64	mov	x0, x20
0000000000279a68	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `ObjectCleanupHandler::CleanUpReaction(CdSelection const&) const`

- **符号原名**：`__ZNK20ObjectCleanupHandler15CleanUpReactionERK11CdSelection`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：43 行

```asm
00000000002795ec	sub	sp, sp, #0xd0
00000000002795f0	stp	x20, x19, [sp, #0xb0]
00000000002795f4	stp	x29, x30, [sp, #0xc0]
00000000002795f8	add	x29, sp, #0xc0
00000000002795fc	mov	x19, x1
0000000000279600	ldr	x8, [x1, #0x10]
0000000000279604	ldr	x0, [x8, #0x8]
0000000000279608	ldr	x8, [x0]
000000000027960c	ldr	x8, [x8, #0xd8]
0000000000279610	blr	x8
0000000000279614	cbz	w0, 0x279674
0000000000279618	mov	x20, sp
000000000027961c	mov	x0, sp
0000000000279620	bl	__ZN16ReactionNeatenerC1Ev
0000000000279624	mov	x0, sp
0000000000279628	mov	x1, x19
000000000027962c	bl	__ZN16ReactionNeatener6NeatenERK11CdSelection
0000000000279630	add	x0, x20, #0x70
0000000000279634	ldr	x1, [sp, #0x78]
0000000000279638	bl	__ZNSt3__16__treeINS_12__value_typeIP6CDTextN2cs15PointTemplate3DIdEEEENS_19__map_value_compareIS3_S7_NS_4lessIS3_EELb1EEENS_9allocatorIS7_EEE7destroyEPNS_11__tree_nodeIS7_PvEE
000000000027963c	add	x0, x20, #0x58
0000000000279640	ldr	x1, [sp, #0x60]
0000000000279644	bl	__ZNSt3__16__treeINS_12__value_typeIP6CDTextP8CDObjectEENS_19__map_value_compareIS3_S6_NS_4lessIS3_EELb1EEENS_9allocatorIS6_EEE7destroyEPNS_11__tree_nodeIS6_PvEE
0000000000279648	add	x0, x20, #0x40
000000000027964c	ldr	x1, [sp, #0x48]
0000000000279650	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000279654	add	x8, x20, #0x28
0000000000279658	stur	x8, [x29, #-0x18]
000000000027965c	sub	x0, x29, #0x18
0000000000279660	bl	__ZNSt3__16vectorIN16ReactionNeatener7RxnPartENS_9allocatorIS2_EEE16__destroy_vectorclB8ue170006Ev
0000000000279664	add	x8, x20, #0x10
0000000000279668	stur	x8, [x29, #-0x18]
000000000027966c	sub	x0, x29, #0x18
0000000000279670	bl	__ZNSt3__16vectorI9RxnSchemeNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
0000000000279674	ldp	x29, x30, [sp, #0xc0]
0000000000279678	ldp	x20, x19, [sp, #0xb0]
000000000027967c	add	sp, sp, #0xd0
0000000000279680	ret
0000000000279684	mov	x19, x0
0000000000279688	mov	x0, sp
000000000027968c	bl	__ZN16ReactionNeatenerD1Ev
0000000000279690	mov	x0, x19
0000000000279694	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `ObjectCleanupHandler::CleanUpReactionAugmented(CdSelection const&) const`

- **符号原名**：`__ZNK20ObjectCleanupHandler24CleanUpReactionAugmentedERK11CdSelection`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：43 行

```asm
0000000000279698	sub	sp, sp, #0xd0
000000000027969c	stp	x20, x19, [sp, #0xb0]
00000000002796a0	stp	x29, x30, [sp, #0xc0]
00000000002796a4	add	x29, sp, #0xc0
00000000002796a8	mov	x19, x1
00000000002796ac	ldr	x8, [x1, #0x10]
00000000002796b0	ldr	x0, [x8, #0x8]
00000000002796b4	ldr	x8, [x0]
00000000002796b8	ldr	x8, [x8, #0xd8]
00000000002796bc	blr	x8
00000000002796c0	cbz	w0, 0x279720
00000000002796c4	mov	x20, sp
00000000002796c8	mov	x0, sp
00000000002796cc	bl	__ZN16ReactionNeatenerC1Ev
00000000002796d0	mov	x0, sp
00000000002796d4	mov	x1, x19
00000000002796d8	bl	__ZN16ReactionNeatener15NeatenByMappingERK11CdSelection
00000000002796dc	add	x0, x20, #0x70
00000000002796e0	ldr	x1, [sp, #0x78]
00000000002796e4	bl	__ZNSt3__16__treeINS_12__value_typeIP6CDTextN2cs15PointTemplate3DIdEEEENS_19__map_value_compareIS3_S7_NS_4lessIS3_EELb1EEENS_9allocatorIS7_EEE7destroyEPNS_11__tree_nodeIS7_PvEE
00000000002796e8	add	x0, x20, #0x58
00000000002796ec	ldr	x1, [sp, #0x60]
00000000002796f0	bl	__ZNSt3__16__treeINS_12__value_typeIP6CDTextP8CDObjectEENS_19__map_value_compareIS3_S6_NS_4lessIS3_EELb1EEENS_9allocatorIS6_EEE7destroyEPNS_11__tree_nodeIS6_PvEE
00000000002796f4	add	x0, x20, #0x40
00000000002796f8	ldr	x1, [sp, #0x48]
00000000002796fc	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000279700	add	x8, x20, #0x28
0000000000279704	stur	x8, [x29, #-0x18]
0000000000279708	sub	x0, x29, #0x18
000000000027970c	bl	__ZNSt3__16vectorIN16ReactionNeatener7RxnPartENS_9allocatorIS2_EEE16__destroy_vectorclB8ue170006Ev
0000000000279710	add	x8, x20, #0x10
0000000000279714	stur	x8, [x29, #-0x18]
0000000000279718	sub	x0, x29, #0x18
000000000027971c	bl	__ZNSt3__16vectorI9RxnSchemeNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
0000000000279720	ldp	x29, x30, [sp, #0xc0]
0000000000279724	ldp	x20, x19, [sp, #0xb0]
0000000000279728	add	sp, sp, #0xd0
000000000027972c	ret
0000000000279730	mov	x19, x0
0000000000279734	mov	x0, sp
0000000000279738	bl	__ZN16ReactionNeatenerD1Ev
000000000027973c	mov	x0, x19
0000000000279740	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `ObjectCleanupHandler::CleanUpSequence(CdSelection const&) const`

- **符号原名**：`__ZNK20ObjectCleanupHandler15CleanUpSequenceERK11CdSelection`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：34 行

```asm
0000000000279130	sub	sp, sp, #0x30
0000000000279134	stp	x20, x19, [sp, #0x10]
0000000000279138	stp	x29, x30, [sp, #0x20]
000000000027913c	add	x29, sp, #0x20
0000000000279140	mov	x20, x1
0000000000279144	ldr	x8, [x1, #0x10]
0000000000279148	ldr	x0, [x8, #0x8]
000000000027914c	ldr	x8, [x0]
0000000000279150	ldr	x8, [x8, #0xd8]
0000000000279154	blr	x8
0000000000279158	cbz	w0, 0x279188
000000000027915c	add	x8, sp, #0x8
0000000000279160	bl	__ZN20ObjectCleanupHandler19MakeSequenceCleanerEv
0000000000279164	ldr	x19, [sp, #0x8]
0000000000279168	mov	x0, x19
000000000027916c	mov	x1, x20
0000000000279170	bl	__ZN15SequenceCleaner7CleanUpERK11CdSelection
0000000000279174	cbz	x19, 0x279188
0000000000279178	ldr	x8, [x19]
000000000027917c	ldr	x8, [x8, #0x8]
0000000000279180	mov	x0, x19
0000000000279184	blr	x8
0000000000279188	ldp	x29, x30, [sp, #0x20]
000000000027918c	ldp	x20, x19, [sp, #0x10]
0000000000279190	add	sp, sp, #0x30
0000000000279194	ret
0000000000279198	mov	x20, x0
000000000027919c	cbz	x19, 0x2791b0
00000000002791a0	ldr	x8, [x19]
00000000002791a4	ldr	x8, [x8, #0x8]
00000000002791a8	mov	x0, x19
00000000002791ac	blr	x8
00000000002791b0	mov	x0, x20
00000000002791b4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `ObjectCleanupHandler::CleanUpExpandedSequence(CdSelection const&) const`

- **符号原名**：`__ZNK20ObjectCleanupHandler23CleanUpExpandedSequenceERK11CdSelection`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：34 行

```asm
000000000027922c	sub	sp, sp, #0x30
0000000000279230	stp	x20, x19, [sp, #0x10]
0000000000279234	stp	x29, x30, [sp, #0x20]
0000000000279238	add	x29, sp, #0x20
000000000027923c	mov	x19, x1
0000000000279240	ldr	x8, [x1, #0x10]
0000000000279244	ldr	x0, [x8, #0x8]
0000000000279248	ldr	x8, [x0]
000000000027924c	ldr	x8, [x8, #0xd8]
0000000000279250	blr	x8
0000000000279254	cbz	w0, 0x279288
0000000000279258	add	x8, sp, #0x8
000000000027925c	bl	__ZN20ObjectCleanupHandler19MakeSequenceCleanerEv
0000000000279260	ldr	x20, [sp, #0x8]
0000000000279264	mov	w8, #0x1
0000000000279268	strb	w8, [x20, #0x8]
000000000027926c	mov	x0, x20
0000000000279270	mov	x1, x19
0000000000279274	bl	__ZN15SequenceCleaner7CleanUpERK11CdSelection
0000000000279278	ldr	x8, [x20]
000000000027927c	ldr	x8, [x8, #0x8]
0000000000279280	mov	x0, x20
0000000000279284	blr	x8
0000000000279288	ldp	x29, x30, [sp, #0x20]
000000000027928c	ldp	x20, x19, [sp, #0x10]
0000000000279290	add	sp, sp, #0x30
0000000000279294	ret
0000000000279298	mov	x19, x0
000000000027929c	ldr	x8, [x20]
00000000002792a0	ldr	x8, [x8, #0x8]
00000000002792a4	mov	x0, x20
00000000002792a8	blr	x8
00000000002792ac	mov	x0, x19
00000000002792b0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `ObjectCleanupHandler::MakeSequenceCleaner()`

- **符号原名**：`__ZN20ObjectCleanupHandler19MakeSequenceCleanerEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：29 行

```asm
00000000002791b8	stp	x20, x19, [sp, #-0x20]!
00000000002791bc	stp	x29, x30, [sp, #0x10]
00000000002791c0	add	x29, sp, #0x10
00000000002791c4	mov	x19, x8
00000000002791c8	bl	__ZN17LocatableServiceTI11FeatureInfoE10GetServiceEv
00000000002791cc	ldr	x8, [x0]
00000000002791d0	ldr	x8, [x8, #0x20]
00000000002791d4	mov	w1, #0x60
00000000002791d8	blr	x8
00000000002791dc	tbz	w0, #0x0, 0x2791f4
00000000002791e0	mov	w0, #0x70
00000000002791e4	bl	0x5759bc ; symbol stub for: __Znwm
00000000002791e8	mov	x20, x0
00000000002791ec	bl	__ZN21LegacySequenceCleanerC1Ev
00000000002791f0	b	0x279204
00000000002791f4	mov	w0, #0x78
00000000002791f8	bl	0x5759bc ; symbol stub for: __Znwm
00000000002791fc	mov	x20, x0
0000000000279200	bl	__ZN21BetterSequenceCleanerC1Ev
0000000000279204	str	x20, [x19]
0000000000279208	ldp	x29, x30, [sp, #0x10]
000000000027920c	ldp	x20, x19, [sp], #0x20
0000000000279210	ret
0000000000279214	b	0x279218
0000000000279218	mov	x19, x0
000000000027921c	mov	x0, x20
0000000000279220	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000279224	mov	x0, x19
0000000000279228	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `ObjectCleanupHandler::Perform3DCleanUp(CdSelection const&) const`

- **符号原名**：`__ZNK20ObjectCleanupHandler16Perform3DCleanUpERK11CdSelection`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：22 行

```asm
0000000000279a6c	stp	x20, x19, [sp, #-0x20]!
0000000000279a70	stp	x29, x30, [sp, #0x10]
0000000000279a74	add	x29, sp, #0x10
0000000000279a78	mov	x19, x1
0000000000279a7c	mov	x20, x0
0000000000279a80	mov	w0, #0x53
0000000000279a84	bl	__Z18IsFeatureAvailable7Feature
0000000000279a88	cbz	w0, 0x279ab8
0000000000279a8c	ldr	x8, [x19, #0x10]
0000000000279a90	ldr	x0, [x8, #0x8]
0000000000279a94	ldr	x8, [x0]
0000000000279a98	ldr	x8, [x8, #0xd8]
0000000000279a9c	blr	x8
0000000000279aa0	cbz	w0, 0x279ab8
0000000000279aa4	mov	x0, x20
0000000000279aa8	mov	x1, x19
0000000000279aac	ldp	x29, x30, [sp, #0x10]
0000000000279ab0	ldp	x20, x19, [sp], #0x20
0000000000279ab4	b	__ZNK20ObjectCleanupHandler21Generate3DCoordinatesERK11CdSelection
0000000000279ab8	ldp	x29, x30, [sp, #0x10]
0000000000279abc	ldp	x20, x19, [sp], #0x20
0000000000279ac0	ret
```

