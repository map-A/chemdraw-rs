# 类反汇编规范：`SequenceWriter`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：39

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `SequenceWriter::SequenceWriter()` | 6 | Medium |
| `SequenceWriter::SequenceWriter()` | 6 | Medium |
| `SequenceWriter::SetTranslateMoleculeToChemPolymer(bool)` | 2 | Trivial/Inline |
| `SequenceWriter::GetTranslateMoleculeToChemPolymer() const` | 2 | Trivial/Inline |
| `SequenceWriter::SetPutAllSpecialConnectionsIntoCCEBioMolecule(bool)` | 2 | Trivial/Inline |
| `SequenceWriter::GetPutAllSpecialConnectionsIntoCCEBioMolecule() const` | 2 | Trivial/Inline |
| `SequenceWriter::SetIgnoreMonomerTypeCheck(bool)` | 2 | Trivial/Inline |
| `SequenceWriter::GetIgnoreMonomerTypeCheck() const` | 2 | Trivial/Inline |
| `SequenceWriter::GetHeaderInAllLevels(boost::shared_ptr<SequenceWriter::Node> const&, std::__1::set<boost::shared_ptr<SequenceWriter::Node>, std::__1::less<boost::shared_ptr<SequenceWriter::Node>>, std::__1::allocator<boost::shared_ptr<SequenceWriter::Node>>>&) const` | 68 | Complex |
| `SequenceWriter::GetPreviousNode(boost::shared_ptr<SequenceWriter::Node> const&, bool) const` | 130 | Complex |
| `SequenceWriter::GetNextNode(boost::shared_ptr<SequenceWriter::Node> const&, bool) const` | 109 | Complex |
| `SequenceWriter::GetBranchNode(boost::shared_ptr<SequenceWriter::Node> const&, bool) const` | 109 | Complex |
| `SequenceWriter::CreateMonomerTemplateForMolecule(CDObjectSet<CDObject> const&) const` | 354 | Complex |
| `SequenceWriter::GetExternalConnectionBonds(CDObjectSet<CDObject>&) const` | 21 | Medium |
| `SequenceWriter::FindAromaticCircles(CDObjectSet<CDBond> const&) const` | 61 | Complex |
| `SequenceWriter::AnalyseMoleculeConnectedRange(CDAtom&, CDObjectSet<CDObject>&) const` | 84 | Complex |
| `SequenceWriter::IsFragmentaryMonomer(CDObjectSet<CDObject>) const` | 18 | Medium |
| `SequenceWriter::GetExternalConnectionBonds(CDAtom&) const` | 39 | Complex |
| `SequenceWriter::ConstructCCENode(cceGroup*, boost::shared_ptr<SequenceWriter::Node>&, int&, ccePolymerType&, std::__1::vector<boost::shared_ptr<SequenceWriter::Node>, std::__1::allocator<boost::shared_ptr<SequenceWriter::Node>>>&) const` | 266 | Complex |
| `SequenceWriter::TranslateResidueToNode(CDAtom&) const` | 29 | Medium |
| `SequenceWriter::CreateNode(CDAtom const&, std::__1::map<int, std::__1::pair<CDBond*, CDAtom*>, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, std::__1::pair<CDBond*, CDAtom*>>>> const&) const` | 105 | Complex |
| `SequenceWriter::TranslateExpandedResidueToNode(CDAtom&, CDObjectSet<CDObject>&) const` | 122 | Complex |
| `SequenceWriter::TranslateMoleculeToNode(CDObjectSet<CDObject>) const` | 67 | Complex |
| `SequenceWriter::CreateNode(boost::shared_ptr<cceMonomerTemplate>, bool, CDFragment const*, std::__1::map<int, std::__1::pair<CDBond*, CDAtom*>, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, std::__1::pair<CDBond*, CDAtom*>>>> const&) const` | 58 | Complex |
| `SequenceWriter::PrepareNodes(CDObjectSet<CDObject> const&) const` | 418 | Complex |
| `SequenceWriter::AreStructuresMatch(boost::shared_ptr<CDXDocument const>, boost::shared_ptr<CDXDocument const>) const` | 81 | Complex |
| `SequenceWriter::RemoveCappingGroupNodes(std::__1::vector<boost::shared_ptr<SequenceWriter::Node>, std::__1::allocator<boost::shared_ptr<SequenceWriter::Node>>>&) const` | 283 | Complex |
| `SequenceWriter::UpdateAdjacentMatrix(std::__1::vector<boost::shared_ptr<SequenceWriter::Node>, std::__1::allocator<boost::shared_ptr<SequenceWriter::Node>>> const&) const` | 107 | Complex |
| `SequenceWriter::ConstructBioMoleculeNodes(std::__1::vector<boost::shared_ptr<SequenceWriter::Node>, std::__1::allocator<boost::shared_ptr<SequenceWriter::Node>>> const&) const` | 404 | Complex |
| `SequenceWriter::IsSpecialConnection(boost::shared_ptr<SequenceWriter::Node>, boost::shared_ptr<SequenceWriter::Node>, int, int) const` | 137 | Complex |
| `SequenceWriter::GenerateConnectionName(boost::shared_ptr<SequenceWriter::Node>, boost::shared_ptr<SequenceWriter::Node>, int, int) const` | 332 | Complex |
| `SequenceWriter::ConstructBioMoleculeConnections(std::__1::vector<boost::shared_ptr<SequenceWriter::Node>, std::__1::allocator<boost::shared_ptr<SequenceWriter::Node>>> const&)` | 548 | Complex |
| `SequenceWriter::AddHydrogenBondConnections(std::__1::vector<boost::shared_ptr<SequenceWriter::Node>, std::__1::allocator<boost::shared_ptr<SequenceWriter::Node>>> const&)` | 383 | Complex |
| `SequenceWriter::InitializeBioMolecule(CdSelection const&)` | 65 | Complex |
| `SequenceWriter::WriteHELM(CdSelection const&)` | 11 | Medium |
| `SequenceWriter::WriteFASTA(CdSelection const&)` | 11 | Medium |
| `SequenceWriter::WriteComplementaryHELM(CdSelection const&)` | 83 | Complex |
| `SequenceWriter::GetBioMolecule() const` | 7 | Medium |
| `SequenceWriter::IsSinglePeptideOrRNASequenceWithoutCrossConnections() const` | 72 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `SequenceWriter::ConstructBioMoleculeConnections(std::__1::vector<boost::shared_ptr<SequenceWriter::Node>, std::__1::allocator<boost::shared_ptr<SequenceWriter::Node>>> const&)`

- **符号原名**：`__ZN14SequenceWriter31ConstructBioMoleculeConnectionsERKNSt3__16vectorIN5boost10shared_ptrINS_4NodeEEENS0_9allocatorIS5_EEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：548 行

```asm
000000000003e1c0	sub	sp, sp, #0x1c0
000000000003e1c4	stp	x28, x27, [sp, #0x160]
000000000003e1c8	stp	x26, x25, [sp, #0x170]
000000000003e1cc	stp	x24, x23, [sp, #0x180]
000000000003e1d0	stp	x22, x21, [sp, #0x190]
000000000003e1d4	stp	x20, x19, [sp, #0x1a0]
000000000003e1d8	stp	x29, x30, [sp, #0x1b0]
000000000003e1dc	add	x29, sp, #0x1b0
000000000003e1e0	str	x0, [sp, #0x18]
000000000003e1e4	ldr	x8, [x0, #0x18]
000000000003e1e8	cbz	x8, 0x3e830
000000000003e1ec	sub	x8, x29, #0x80
000000000003e1f0	add	x19, x8, #0x8
000000000003e1f4	stp	xzr, xzr, [x29, #-0x78]
000000000003e1f8	stur	x19, [x29, #-0x80]
000000000003e1fc	ldp	x9, x8, [x1]
000000000003e200	cmp	x9, x8
000000000003e204	b.eq	0x3e7fc
000000000003e208	sub	x8, x29, #0xa8
000000000003e20c	add	x8, x8, #0x8
000000000003e210	str	x8, [sp, #0x8]
000000000003e214	sub	x8, x29, #0x98
000000000003e218	add	x24, x8, #0x10
000000000003e21c	add	x8, sp, #0xc8
000000000003e220	add	x10, x8, #0x8
000000000003e224	add	x8, sp, #0xd8
000000000003e228	add	x8, x8, #0x10
000000000003e22c	stp	x8, x10, [sp, #0x48]
000000000003e230	add	x8, sp, #0x88
000000000003e234	add	x10, x8, #0x8
000000000003e238	add	x8, sp, #0x78
000000000003e23c	add	x8, x8, #0x8
000000000003e240	stp	x8, x10, [sp, #0x30]
000000000003e244	add	x8, sp, #0x68
000000000003e248	add	x10, x8, #0x8
000000000003e24c	add	x8, sp, #0x58
000000000003e250	add	x8, x8, #0x8
000000000003e254	stp	x8, x10, [sp, #0x20]
000000000003e258	adrp	x20, 1495 ; 0x615000
000000000003e25c	add	x20, x20, #0xaac ; literal pool for: "R"
000000000003e260	adrp	x8, 1596 ; 0x67a000
000000000003e264	ldr	x8, [x8, #0xa18] ; literal pool symbol address: __ZTV13cceConnection
000000000003e268	add	x8, x8, #0x10
000000000003e26c	str	x8, [sp, #0x40]
000000000003e270	str	x1, [sp]
000000000003e274	str	x9, [sp, #0x10]
000000000003e278	ldp	x8, x9, [x9]
000000000003e27c	stp	x8, x9, [x29, #-0xa8]
000000000003e280	cbz	x9, 0x3e290
000000000003e284	add	x9, x9, #0x8
000000000003e288	mov	w10, #0x1
000000000003e28c	ldadd	w10, w9, [x9]
000000000003e290	ldr	x22, [x8], #0x8
000000000003e294	cmp	x22, x8
000000000003e298	b.eq	0x3e7dc
000000000003e29c	mov	x21, x22
000000000003e2a0	ldr	x8, [x21, #0x20]!
000000000003e2a4	stur	x8, [x29, #-0x98]
000000000003e2a8	cbz	x8, 0x3e2c4
000000000003e2ac	sub	x0, x29, #0x80
000000000003e2b0	sub	x1, x29, #0x98
000000000003e2b4	bl	__ZNKSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE4findIPKS1_EENS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEERKT_
000000000003e2b8	cmp	x19, x0
000000000003e2bc	b.ne	0x3e47c
000000000003e2c0	ldr	x8, [x21]
000000000003e2c4	stur	x8, [x29, #-0x98]
000000000003e2c8	sub	x0, x29, #0x80
000000000003e2cc	sub	x1, x29, #0x98
000000000003e2d0	sub	x2, x29, #0x98
000000000003e2d4	bl	__ZNSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000003e2d8	stp	xzr, xzr, [x29, #-0x98]
000000000003e2dc	stur	xzr, [x29, #-0x88]
000000000003e2e0	ldur	x23, [x29, #-0xa8]
000000000003e2e4	mov	x0, x24
000000000003e2e8	mov	w1, #0x1
000000000003e2ec	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIjEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
000000000003e2f0	mov	x8, x0
000000000003e2f4	ldp	x0, x10, [x29, #-0x98]
000000000003e2f8	ldr	w11, [x23, #0x78]
000000000003e2fc	mov	x9, x8
000000000003e300	str	w11, [x9], #0x4
000000000003e304	mov	x11, x8
000000000003e308	cmp	x10, x0
000000000003e30c	b.eq	0x3e31c
000000000003e310	ldr	w12, [x10, #-0x4]!
000000000003e314	str	w12, [x11, #-0x4]!
000000000003e318	b	0x3e308
000000000003e31c	add	x8, x8, x1, lsl #2
000000000003e320	stp	x11, x9, [x29, #-0x98]
000000000003e324	stur	x8, [x29, #-0x88]
000000000003e328	cbz	x0, 0x3e330
000000000003e32c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000003e330	mov	x23, x22
000000000003e334	ldr	w0, [x23, #0x28]!
000000000003e338	add	x8, sp, #0xd8
000000000003e33c	mov	x1, #0x0
000000000003e340	bl	0x5743d8 ; symbol stub for: __ZN2cs8NumToStrEiPKc
000000000003e344	add	x0, sp, #0xd8
000000000003e348	mov	x1, #0x0
000000000003e34c	mov	x2, x20
000000000003e350	bl	0x5754dc ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6insertEmPKc
000000000003e354	ldr	q0, [x0]
000000000003e358	ldr	x8, [x0, #0x10]
000000000003e35c	stur	x8, [x29, #-0xb0]
000000000003e360	stur	q0, [x29, #-0xc0]
000000000003e364	stp	xzr, xzr, [x0, #0x8]
000000000003e368	str	xzr, [x0]
000000000003e36c	ldrsb	w8, [sp, #0xef]
000000000003e370	tbz	w8, #0x1f, 0x3e37c
000000000003e374	ldr	x0, [sp, #0xd8]
000000000003e378	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000003e37c	mov	w0, #0x48
000000000003e380	bl	0x5759bc ; symbol stub for: __Znwm
000000000003e384	mov	x25, x0
000000000003e388	ldur	x8, [x29, #-0xa8]
000000000003e38c	ldr	x1, [x8, #0x80]
000000000003e390	sub	x2, x29, #0xc0
000000000003e394	sub	x3, x29, #0x98
000000000003e398	mov	w4, #0x0
000000000003e39c	bl	__ZN13cceConnection10DataWithIDC2EP7cceNodeRKNSt3__112basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEERKNS3_6vectorIjNS7_IjEEEENS_25cceMonomerAttachmentTypesE
000000000003e3a0	ldur	x8, [x29, #-0xa8]
000000000003e3a4	add	x0, x8, #0x18
000000000003e3a8	str	x23, [sp, #0xd8]
000000000003e3ac	add	x3, sp, #0xd8
000000000003e3b0	add	x4, sp, #0xb0
000000000003e3b4	mov	x1, x23
000000000003e3b8	adrp	x2, 1596 ; 0x67a000
000000000003e3bc	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000003e3c0	bl	__ZNSt3__16__treeINS_12__value_typeIiN5boost8weak_ptrIN14SequenceWriter4NodeEEEEENS_19__map_value_compareIiS7_NS_4lessIiEELb1EEENS_9allocatorIS7_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSJ_IJEEEEEENS_4pairINS_15__tree_iteratorIS7_PNS_11__tree_nodeIS7_PvEElEEbEERKT_DpOT0_
000000000003e3c4	ldr	x8, [x0, #0x30]
000000000003e3c8	stp	xzr, x8, [sp, #0xc8]
000000000003e3cc	cbz	x8, 0x3e444
000000000003e3d0	ldr	w9, [x8, #0x8]
000000000003e3d4	cbz	w9, 0x3e440
000000000003e3d8	add	w10, w9, #0x1
000000000003e3dc	add	x11, x8, #0x8
000000000003e3e0	mov	x12, x9
000000000003e3e4	cas	w12, w10, [x11]
000000000003e3e8	cmp	w12, w9
000000000003e3ec	mov	x9, x12
000000000003e3f0	b.ne	0x3e3d4
000000000003e3f4	ldr	x26, [x0, #0x28]
000000000003e3f8	str	x26, [sp, #0xc8]
000000000003e3fc	cbz	x26, 0x3e444
000000000003e400	stp	xzr, xzr, [sp, #0xd8]
000000000003e404	str	xzr, [sp, #0xe8]
000000000003e408	ldr	x0, [sp, #0x48]
000000000003e40c	mov	w1, #0x1
000000000003e410	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIjEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
000000000003e414	mov	x8, x0
000000000003e418	ldp	x0, x10, [sp, #0xd8]
000000000003e41c	ldr	w11, [x26, #0x78]
000000000003e420	mov	x9, x8
000000000003e424	str	w11, [x9], #0x4
000000000003e428	mov	x11, x8
000000000003e42c	cmp	x10, x0
000000000003e430	b.eq	0x3e4c0
000000000003e434	ldr	w12, [x10, #-0x4]!
000000000003e438	str	w12, [x11, #-0x4]!
000000000003e43c	b	0x3e42c
000000000003e440	str	xzr, [sp, #0xd0]
000000000003e444	ldr	x0, [sp, #0x50]
000000000003e448	bl	__ZN5boost6detail12shared_countD2Ev
000000000003e44c	ldr	x8, [x25]
000000000003e450	ldr	x8, [x8, #0x8]
000000000003e454	mov	x0, x25
000000000003e458	blr	x8
000000000003e45c	ldursb	w8, [x29, #-0xa9]
000000000003e460	tbz	w8, #0x1f, 0x3e46c
000000000003e464	ldur	x0, [x29, #-0xc0]
000000000003e468	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000003e46c	ldur	x0, [x29, #-0x98]
000000000003e470	cbz	x0, 0x3e47c
000000000003e474	stur	x0, [x29, #-0x90]
000000000003e478	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000003e47c	ldr	x9, [x22, #0x8]
000000000003e480	cbz	x9, 0x3e494
000000000003e484	mov	x8, x9
000000000003e488	ldr	x9, [x9]
000000000003e48c	cbnz	x9, 0x3e484
000000000003e490	b	0x3e4a8
000000000003e494	ldr	x8, [x22, #0x10]
000000000003e498	ldr	x9, [x8]
000000000003e49c	cmp	x9, x22
000000000003e4a0	mov	x22, x8
000000000003e4a4	b.ne	0x3e494
000000000003e4a8	ldur	x9, [x29, #-0xa8]
000000000003e4ac	add	x9, x9, #0x8
000000000003e4b0	mov	x22, x8
000000000003e4b4	cmp	x8, x9
000000000003e4b8	b.ne	0x3e29c
000000000003e4bc	b	0x3e7dc
000000000003e4c0	add	x8, x8, x1, lsl #2
000000000003e4c4	stp	x11, x9, [sp, #0xd8]
000000000003e4c8	str	x8, [sp, #0xe8]
000000000003e4cc	cbz	x0, 0x3e4d4
000000000003e4d0	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000003e4d4	ldr	x0, [sp, #0xc8]
000000000003e4d8	stur	x21, [x29, #-0x60]
000000000003e4dc	sub	x3, x29, #0x60
000000000003e4e0	sub	x4, x29, #0x68
000000000003e4e4	mov	x1, x21
000000000003e4e8	adrp	x2, 1596 ; 0x67a000
000000000003e4ec	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000003e4f0	bl	__ZNSt3__16__treeINS_12__value_typeIP6CDBondiEENS_19__map_value_compareIS3_S4_NS_4lessIS3_EELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIS3_JRKNS_21piecewise_construct_tENS_5tupleIJRKS3_EEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
000000000003e4f4	ldr	w0, [x0, #0x28]
000000000003e4f8	add	x8, sp, #0x98
000000000003e4fc	mov	x1, #0x0
000000000003e500	bl	0x5743d8 ; symbol stub for: __ZN2cs8NumToStrEiPKc
000000000003e504	add	x0, sp, #0x98
000000000003e508	mov	x1, #0x0
000000000003e50c	mov	x2, x20
000000000003e510	bl	0x5754dc ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6insertEmPKc
000000000003e514	ldr	q0, [x0]
000000000003e518	ldr	x8, [x0, #0x10]
000000000003e51c	str	x8, [sp, #0xc0]
000000000003e520	str	q0, [sp, #0xb0]
000000000003e524	stp	xzr, xzr, [x0, #0x8]
000000000003e528	str	xzr, [x0]
000000000003e52c	ldrsb	w8, [sp, #0xaf]
000000000003e530	tbz	w8, #0x1f, 0x3e53c
000000000003e534	ldr	x0, [sp, #0x98]
000000000003e538	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000003e53c	mov	w0, #0x48
000000000003e540	bl	0x5759bc ; symbol stub for: __Znwm
000000000003e544	mov	x28, x0
000000000003e548	ldr	x8, [sp, #0xc8]
000000000003e54c	ldr	x1, [x8, #0x80]
000000000003e550	add	x2, sp, #0xb0
000000000003e554	add	x3, sp, #0xd8
000000000003e558	mov	w4, #0x0
000000000003e55c	bl	__ZN13cceConnection10DataWithIDC2EP7cceNodeRKNSt3__112basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEERKNS3_6vectorIjNS7_IjEEEENS_25cceMonomerAttachmentTypesE
000000000003e560	mov	w0, #0x48
000000000003e564	bl	0x5759bc ; symbol stub for: __Znwm
000000000003e568	mov	x26, x0
000000000003e56c	ldp	x9, x8, [x29, #-0xa8]
000000000003e570	ldr	x10, [x9, #0x88]
000000000003e574	ldr	x0, [sp, #0xc8]
000000000003e578	ldr	x11, [x0, #0x88]
000000000003e57c	mov	x27, x26
000000000003e580	movi.2d	v0, #0000000000000000
000000000003e584	str	q0, [x27, #0x8]!
000000000003e588	stur	q0, [x26, #0x18]
000000000003e58c	stp	x10, x11, [x26, #0x28]
000000000003e590	ldr	x10, [sp, #0x40]
000000000003e594	str	x10, [x26]
000000000003e598	stp	x25, x28, [x26, #0x38]
000000000003e59c	stp	x9, x8, [sp, #0x88]
000000000003e5a0	cbz	x8, 0x3e5b0
000000000003e5a4	add	x8, x8, #0x8
; ... (truncated 298 instructions)
```

### `SequenceWriter::PrepareNodes(CDObjectSet<CDObject> const&) const`

- **符号原名**：`__ZNK14SequenceWriter12PrepareNodesERK11CDObjectSetI8CDObjectE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：418 行

```asm
000000000003c408	sub	sp, sp, #0x160
000000000003c40c	stp	x28, x27, [sp, #0x100]
000000000003c410	stp	x26, x25, [sp, #0x110]
000000000003c414	stp	x24, x23, [sp, #0x120]
000000000003c418	stp	x22, x21, [sp, #0x130]
000000000003c41c	stp	x20, x19, [sp, #0x140]
000000000003c420	stp	x29, x30, [sp, #0x150]
000000000003c424	add	x29, sp, #0x150
000000000003c428	stp	x8, x0, [sp, #0x18]
000000000003c42c	stp	xzr, xzr, [x8]
000000000003c430	str	xzr, [x8, #0x10]
000000000003c434	sub	x8, x29, #0x70
000000000003c438	add	x8, x8, #0x8
000000000003c43c	stp	xzr, xzr, [x29, #-0x68]
000000000003c440	stur	x8, [x29, #-0x70]
000000000003c444	sub	x0, x29, #0x70
000000000003c448	bl	__ZN11CDObjectSetI6CDAtomE5UnionERKS_I8CDObjectE
000000000003c44c	stp	xzr, xzr, [x29, #-0x88]
000000000003c450	stur	xzr, [x29, #-0x78]
000000000003c454	sub	x8, x29, #0xa0
000000000003c458	add	x8, x8, #0x8
000000000003c45c	stp	xzr, xzr, [x29, #-0x98]
000000000003c460	stur	x8, [x29, #-0xa0]
000000000003c464	ldur	x8, [x29, #-0x60]
000000000003c468	cbz	x8, 0x3c948
000000000003c46c	add	x8, sp, #0x88
000000000003c470	add	x10, x8, #0x8
000000000003c474	add	x8, sp, #0x40
000000000003c478	add	x23, x8, #0x8
000000000003c47c	add	x8, sp, #0x28
000000000003c480	add	x9, x8, #0x8
000000000003c484	stp	x9, x10, [sp]
000000000003c488	add	x9, sp, #0xa0
000000000003c48c	add	x9, x9, #0x8
000000000003c490	str	x9, [sp, #0x10]
000000000003c494	sub	x9, x29, #0x88
000000000003c498	add	x25, x9, #0x10
000000000003c49c	add	x24, x8, #0x10
000000000003c4a0	mov	w27, #0x1
000000000003c4a4	ldur	x8, [x29, #-0x70]
000000000003c4a8	ldr	x26, [x8, #0x20]
000000000003c4ac	stp	xzr, xzr, [sp, #0xa0]
000000000003c4b0	ldr	x8, [sp, #0x8]
000000000003c4b4	stp	xzr, xzr, [x8]
000000000003c4b8	str	x8, [sp, #0x88]
000000000003c4bc	mov	x0, x26
000000000003c4c0	bl	__ZNK6CDAtom9IsResidueEv
000000000003c4c4	cbz	w0, 0x3c514
000000000003c4c8	str	x26, [sp, #0x40]
000000000003c4cc	add	x0, sp, #0x88
000000000003c4d0	add	x1, sp, #0x40
000000000003c4d4	add	x2, sp, #0x40
000000000003c4d8	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000003c4dc	add	x8, sp, #0x28
000000000003c4e0	ldr	x0, [sp, #0x20]
000000000003c4e4	mov	x1, x26
000000000003c4e8	bl	__ZNK14SequenceWriter22TranslateResidueToNodeER6CDAtom
000000000003c4ec	ldp	x8, x9, [sp, #0x28]
000000000003c4f0	stp	xzr, xzr, [sp, #0x28]
000000000003c4f4	ldp	x10, x11, [sp, #0xa0]
000000000003c4f8	stp	x8, x9, [sp, #0xa0]
000000000003c4fc	stp	x10, x11, [sp, #0x40]
000000000003c500	mov	x0, x23
000000000003c504	bl	__ZN5boost6detail12shared_countD2Ev
000000000003c508	ldr	x0, [sp]
000000000003c50c	bl	__ZN5boost6detail12shared_countD2Ev
000000000003c510	b	0x3c618
000000000003c514	mov	x0, x26
000000000003c518	bl	__ZNK6CDAtom18GetExpandedResidueEv
000000000003c51c	cbz	x0, 0x3c5bc
000000000003c520	mov	x0, x26
000000000003c524	bl	__ZNK6CDAtom18GetExpandedResidueEv
000000000003c528	bl	__ZNK18CDChemicalProperty17GetConnectionTypeEv
000000000003c52c	cmp	w0, #0x9
000000000003c530	b.eq	0x3c548
000000000003c534	mov	x0, x26
000000000003c538	bl	__ZNK6CDAtom18GetExpandedResidueEv
000000000003c53c	bl	__ZNK18CDChemicalProperty17GetConnectionTypeEv
000000000003c540	cmp	w0, #0xc
000000000003c544	b.ne	0x3c808
000000000003c548	mov	x0, x26
000000000003c54c	bl	__ZNK6CDAtom18GetExpandedResidueEv
000000000003c550	add	x8, x0, #0x10
000000000003c554	add	x9, sp, #0x88
000000000003c558	cmp	x9, x8
000000000003c55c	b.eq	0x3c570
000000000003c560	ldr	x1, [x0, #0x10]
000000000003c564	add	x2, x0, #0x18
000000000003c568	add	x0, sp, #0x88
000000000003c56c	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE14__assign_multiINS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEEEvT_SF_
000000000003c570	add	x0, sp, #0x70
000000000003c574	add	x1, sp, #0x88
000000000003c578	bl	__ZNSt3__13setIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEEC2B8ue170006ERKS7_
000000000003c57c	add	x8, sp, #0x28
000000000003c580	add	x1, sp, #0x70
000000000003c584	ldr	x0, [sp, #0x20]
000000000003c588	bl	__ZNK14SequenceWriter23TranslateMoleculeToNodeE11CDObjectSetI8CDObjectE
000000000003c58c	ldp	x8, x9, [sp, #0x28]
000000000003c590	stp	xzr, xzr, [sp, #0x28]
000000000003c594	ldp	x10, x11, [sp, #0xa0]
000000000003c598	stp	x8, x9, [sp, #0xa0]
000000000003c59c	stp	x10, x11, [sp, #0x40]
000000000003c5a0	mov	x0, x23
000000000003c5a4	bl	__ZN5boost6detail12shared_countD2Ev
000000000003c5a8	ldr	x0, [sp]
000000000003c5ac	bl	__ZN5boost6detail12shared_countD2Ev
000000000003c5b0	ldr	x1, [sp, #0x78]
000000000003c5b4	add	x0, sp, #0x70
000000000003c5b8	b	0x3c614
000000000003c5bc	add	x2, sp, #0x88
000000000003c5c0	ldr	x0, [sp, #0x20]
000000000003c5c4	mov	x1, x26
000000000003c5c8	bl	__ZNK14SequenceWriter29AnalyseMoleculeConnectedRangeER6CDAtomR11CDObjectSetI8CDObjectE
000000000003c5cc	add	x0, sp, #0x58
000000000003c5d0	add	x1, sp, #0x88
000000000003c5d4	bl	__ZNSt3__13setIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEEC2B8ue170006ERKS7_
000000000003c5d8	add	x8, sp, #0x28
000000000003c5dc	add	x1, sp, #0x58
000000000003c5e0	ldr	x0, [sp, #0x20]
000000000003c5e4	bl	__ZNK14SequenceWriter23TranslateMoleculeToNodeE11CDObjectSetI8CDObjectE
000000000003c5e8	ldp	x8, x9, [sp, #0x28]
000000000003c5ec	stp	xzr, xzr, [sp, #0x28]
000000000003c5f0	ldp	x10, x11, [sp, #0xa0]
000000000003c5f4	stp	x8, x9, [sp, #0xa0]
000000000003c5f8	stp	x10, x11, [sp, #0x40]
000000000003c5fc	mov	x0, x23
000000000003c600	bl	__ZN5boost6detail12shared_countD2Ev
000000000003c604	ldr	x0, [sp]
000000000003c608	bl	__ZN5boost6detail12shared_countD2Ev
000000000003c60c	ldr	x1, [sp, #0x60]
000000000003c610	add	x0, sp, #0x58
000000000003c614	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000003c618	sub	x0, x29, #0x70
000000000003c61c	add	x1, sp, #0x88
000000000003c620	bl	__ZN11CDObjectSetI6CDAtomE8SubtractERKS_I8CDObjectE
000000000003c624	ldr	x0, [sp, #0x18]
000000000003c628	ldp	x8, x9, [x0, #0x8]
000000000003c62c	cmp	x8, x9
000000000003c630	b.eq	0x3c65c
000000000003c634	ldr	x9, [sp, #0xa0]
000000000003c638	str	x9, [x8]
000000000003c63c	ldr	x9, [sp, #0xa8]
000000000003c640	str	x9, [x8, #0x8]
000000000003c644	cbz	x9, 0x3c650
000000000003c648	add	x9, x9, #0x8
000000000003c64c	ldadd	w27, w9, [x9]
000000000003c650	add	x8, x8, #0x10
000000000003c654	str	x8, [x0, #0x8]
000000000003c658	b	0x3c664
000000000003c65c	add	x1, sp, #0xa0
000000000003c660	bl	__ZNSt3__16vectorIN5boost10shared_ptrIN14SequenceWriter4NodeEEENS_9allocatorIS5_EEE21__push_back_slow_pathIRKS5_EEvOT_
000000000003c664	stp	xzr, xzr, [x23]
000000000003c668	str	x23, [sp, #0x40]
000000000003c66c	add	x0, sp, #0x40
000000000003c670	add	x1, sp, #0x88
000000000003c674	bl	__ZN11CDObjectSetI6CDAtomE5UnionERKS_I8CDObjectE
000000000003c678	ldr	x21, [sp, #0x40]
000000000003c67c	cmp	x21, x23
000000000003c680	b.eq	0x3c7dc
000000000003c684	ldr	x26, [x21, #0x20]
000000000003c688	mov	x0, x26
000000000003c68c	bl	__ZNK6CDAtom16GetHydrogenBondsEv
000000000003c690	ldp	x19, x28, [x0]
000000000003c694	cmp	x19, x28
000000000003c698	b.eq	0x3c7a4
000000000003c69c	ldr	x8, [x19]
000000000003c6a0	ldp	x9, x8, [x8, #0xf0]
000000000003c6a4	cmp	x8, x26
000000000003c6a8	csel	x10, x9, xzr, eq
000000000003c6ac	cmp	x9, x26
000000000003c6b0	csel	x22, x8, x10, eq
000000000003c6b4	ldp	x9, x8, [x29, #-0x80]
000000000003c6b8	cmp	x9, x8
000000000003c6bc	b.hs	0x3c6d0
000000000003c6c0	stp	x26, x22, [x9]
000000000003c6c4	add	x8, x9, #0x10
000000000003c6c8	stur	x8, [x29, #-0x80]
000000000003c6cc	b	0x3c770
000000000003c6d0	ldur	x10, [x29, #-0x88]
000000000003c6d4	sub	x9, x9, x10
000000000003c6d8	asr	x20, x9, #4
000000000003c6dc	add	x9, x20, #0x1
000000000003c6e0	lsr	x11, x9, #60
000000000003c6e4	cbnz	x11, 0x3c990
000000000003c6e8	sub	x8, x8, x10
000000000003c6ec	asr	x10, x8, #3
000000000003c6f0	cmp	x10, x9
000000000003c6f4	csel	x9, x10, x9, hi
000000000003c6f8	mov	x10, #0x7ffffffffffffff0
000000000003c6fc	cmp	x8, x10
000000000003c700	mov	x8, #0xfffffffffffffff
000000000003c704	csel	x1, x9, x8, lo
000000000003c708	cbz	x1, 0x3c718
000000000003c70c	mov	x0, x25
000000000003c710	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorINS_4pairIPK6CDAtomS5_EEEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERSA_m
000000000003c714	b	0x3c71c
000000000003c718	mov	x0, #0x0
000000000003c71c	add	x9, x0, x20, lsl #4
000000000003c720	stp	x26, x22, [x9]
000000000003c724	ldp	x11, x8, [x29, #-0x88]
000000000003c728	mov	x10, x9
000000000003c72c	cmp	x8, x11
000000000003c730	b.eq	0x3c754
000000000003c734	ldur	q0, [x8, #-0x10]
000000000003c738	stur	q0, [x10, #-0x10]
000000000003c73c	sub	x10, x10, #0x10
000000000003c740	sub	x12, x8, #0x10
000000000003c744	mov	x8, x12
000000000003c748	cmp	x12, x11
000000000003c74c	b.ne	0x3c734
000000000003c750	ldur	x8, [x29, #-0x88]
000000000003c754	add	x11, x0, x1, lsl #4
000000000003c758	add	x9, x9, #0x10
000000000003c75c	stp	x10, x9, [x29, #-0x88]
000000000003c760	stur	x11, [x29, #-0x78]
000000000003c764	cbz	x8, 0x3c770
000000000003c768	mov	x0, x8
000000000003c76c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000003c770	ldp	x9, x8, [sp, #0xa0]
000000000003c774	stp	x26, x9, [sp, #0x28]
000000000003c778	str	x8, [sp, #0x38]
000000000003c77c	cbz	x8, 0x3c788
000000000003c780	add	x8, x8, #0x8
000000000003c784	ldadd	w27, w8, [x8]
000000000003c788	sub	x0, x29, #0xa0
000000000003c78c	add	x1, sp, #0x28
000000000003c790	bl	__ZNSt3__16__treeINS_12__value_typeIPK6CDAtomN5boost10shared_ptrIN14SequenceWriter4NodeEEEEENS_19__map_value_compareIS4_SA_NS_4lessIS4_EELb1EEENS_9allocatorISA_EEE21__emplace_unique_implIJNS_4pairIPS2_S9_EEEEENSJ_INS_15__tree_iteratorISA_PNS_11__tree_nodeISA_PvEElEEbEEDpOT_
000000000003c794	mov	x0, x24
000000000003c798	bl	__ZN5boost6detail12shared_countD2Ev
000000000003c79c	add	x19, x19, #0x8
000000000003c7a0	b	0x3c694
000000000003c7a4	ldr	x9, [x21, #0x8]
000000000003c7a8	cbz	x9, 0x3c7bc
000000000003c7ac	mov	x8, x9
000000000003c7b0	ldr	x9, [x9]
000000000003c7b4	cbnz	x9, 0x3c7ac
000000000003c7b8	b	0x3c7d0
000000000003c7bc	ldr	x8, [x21, #0x10]
000000000003c7c0	ldr	x9, [x8]
000000000003c7c4	cmp	x9, x21
000000000003c7c8	mov	x21, x8
000000000003c7cc	b.ne	0x3c7bc
000000000003c7d0	mov	x21, x8
000000000003c7d4	cmp	x8, x23
000000000003c7d8	b.ne	0x3c684
000000000003c7dc	ldr	x1, [sp, #0x48]
000000000003c7e0	add	x0, sp, #0x40
000000000003c7e4	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000003c7e8	ldr	x1, [sp, #0x90]
000000000003c7ec	add	x0, sp, #0x88
; ... (truncated 168 instructions)
```

### `SequenceWriter::ConstructBioMoleculeNodes(std::__1::vector<boost::shared_ptr<SequenceWriter::Node>, std::__1::allocator<boost::shared_ptr<SequenceWriter::Node>>> const&) const`

- **符号原名**：`__ZNK14SequenceWriter25ConstructBioMoleculeNodesERKNSt3__16vectorIN5boost10shared_ptrINS_4NodeEEENS0_9allocatorIS5_EEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：404 行

```asm
000000000003d41c	sub	sp, sp, #0x190
000000000003d420	stp	x28, x27, [sp, #0x130]
000000000003d424	stp	x26, x25, [sp, #0x140]
000000000003d428	stp	x24, x23, [sp, #0x150]
000000000003d42c	stp	x22, x21, [sp, #0x160]
000000000003d430	stp	x20, x19, [sp, #0x170]
000000000003d434	stp	x29, x30, [sp, #0x180]
000000000003d438	add	x29, sp, #0x180
000000000003d43c	mov	x21, x1
000000000003d440	mov	x22, x0
000000000003d444	mov	x19, x8
000000000003d448	adrp	x8, 1597 ; 0x67a000
000000000003d44c	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
000000000003d450	ldr	x8, [x8]
000000000003d454	stur	x8, [x29, #-0x60]
000000000003d458	mov	w0, #0xd8
000000000003d45c	bl	0x5759bc ; symbol stub for: __Znwm
000000000003d460	mov	x20, x0
000000000003d464	mov	w1, #0x1
000000000003d468	mov	w2, #0x1
000000000003d46c	bl	__ZN8cceGroupC2Ebb
000000000003d470	adrp	x8, 1597 ; 0x67a000
000000000003d474	ldr	x8, [x8, #0xa20] ; literal pool symbol address: __ZTV14cceBioMolecule
000000000003d478	add	x8, x8, #0x10
000000000003d47c	str	x8, [x20]
000000000003d480	adrp	x8, 1600 ; 0x67d000
000000000003d484	add	x8, x8, #0x3e8
000000000003d488	add	x8, x8, #0x10
000000000003d48c	mov	x9, x20
000000000003d490	str	xzr, [x9, #0xa8]!
000000000003d494	stp	x8, x9, [x20, #0x98]
000000000003d498	adrp	x8, 1600 ; 0x67d000
000000000003d49c	add	x8, x8, #0x470
000000000003d4a0	add	x8, x8, #0x10
000000000003d4a4	stp	xzr, x8, [x20, #0xb0]
000000000003d4a8	str	xzr, [x20, #0xd0]
000000000003d4ac	mov	x8, x20
000000000003d4b0	str	xzr, [x8, #0xc8]!
000000000003d4b4	str	x8, [x20, #0xc0]
000000000003d4b8	str	x19, [sp]
000000000003d4bc	mov	x0, x19
000000000003d4c0	mov	x1, x20
000000000003d4c4	bl	__ZN5boost10shared_ptrI14cceBioMoleculeEC2IS1_EEPT_
000000000003d4c8	add	x8, sp, #0xc0
000000000003d4cc	add	x8, x8, #0x8
000000000003d4d0	stp	xzr, xzr, [sp, #0xc8]
000000000003d4d4	stp	xzr, x8, [sp, #0xb8]
000000000003d4d8	add	x8, sp, #0xa8
000000000003d4dc	add	x8, x8, #0x8
000000000003d4e0	stp	x8, xzr, [sp, #0xa8]
000000000003d4e4	stp	xzr, xzr, [sp, #0x90]
000000000003d4e8	str	xzr, [sp, #0xa0]
000000000003d4ec	ldp	x1, x2, [x21]
000000000003d4f0	sub	x8, x2, x1
000000000003d4f4	asr	x3, x8, #4
000000000003d4f8	add	x0, sp, #0x90
000000000003d4fc	bl	__ZNSt3__16vectorIN5boost10shared_ptrIN14SequenceWriter4NodeEEENS_9allocatorIS5_EEE16__init_with_sizeB8ue170006IPS5_SA_EEvT_T0_m
000000000003d500	add	x8, sp, #0x78
000000000003d504	add	x8, x8, #0x8
000000000003d508	stp	xzr, xzr, [sp, #0x80]
000000000003d50c	stp	xzr, x8, [sp, #0x70]
000000000003d510	add	x8, sp, #0x60
000000000003d514	add	x8, x8, #0x8
000000000003d518	stp	x8, xzr, [sp, #0x60]
000000000003d51c	ldp	x1, x8, [sp, #0x90]
000000000003d520	cmp	x1, x8
000000000003d524	b.eq	0x3d880
000000000003d528	add	x8, sp, #0x48
000000000003d52c	add	x25, x8, #0x8
000000000003d530	mov	w24, #0x1
000000000003d534	add	x8, sp, #0x38
000000000003d538	add	x20, x8, #0x8
000000000003d53c	adrp	x8, 1600 ; 0x67d000
000000000003d540	add	x8, x8, #0x358
000000000003d544	adrp	x9, 1597 ; 0x67a000
000000000003d548	ldr	x9, [x9, #0xa10] ; literal pool symbol address: __ZTV10ccePolymer
000000000003d54c	add	x23, x8, #0x10
000000000003d550	add	x19, x9, #0x10
000000000003d554	stp	xzr, xzr, [x25]
000000000003d558	str	x25, [sp, #0x48]
000000000003d55c	add	x8, sp, #0x38
000000000003d560	add	x2, sp, #0x48
000000000003d564	mov	x0, x22
000000000003d568	bl	__ZNK14SequenceWriter20GetHeaderInAllLevelsERKN5boost10shared_ptrINS_4NodeEEERNSt3__13setIS3_NS6_4lessIS3_EENS6_9allocatorIS3_EEEE
000000000003d56c	mov	w0, #0xc8
000000000003d570	bl	0x5759bc ; symbol stub for: __Znwm
000000000003d574	mov	x26, x0
000000000003d578	mov	w1, #0x1
000000000003d57c	mov	w2, #0x1
000000000003d580	bl	__ZN8cceGroupC2Ebb
000000000003d584	stp	x23, xzr, [x26, #0x98]
000000000003d588	stp	xzr, xzr, [x26, #0xa8]
000000000003d58c	str	x19, [x26]
000000000003d590	str	w24, [x26, #0xb8]
000000000003d594	mov	x8, #-0x1
000000000003d598	str	x8, [x26, #0xc0]
000000000003d59c	ldr	x8, [sp, #0x38]
000000000003d5a0	ldr	x8, [x8, #0x58]
000000000003d5a4	str	x8, [sp, #0x30]
000000000003d5a8	stp	w24, wzr, [sp, #0x28]
000000000003d5ac	ldr	x8, [sp, #0x38]
000000000003d5b0	str	x26, [x8, #0x80]
000000000003d5b4	add	x2, sp, #0x38
000000000003d5b8	add	x3, sp, #0x2c
000000000003d5bc	add	x4, sp, #0x28
000000000003d5c0	add	x5, sp, #0x90
000000000003d5c4	mov	x0, x22
000000000003d5c8	mov	x1, x26
000000000003d5cc	bl	__ZNK14SequenceWriter16ConstructCCENodeEP8cceGroupRN5boost10shared_ptrINS_4NodeEEERiR14ccePolymerTypeRNSt3__16vectorIS5_NSA_9allocatorIS5_EEEE
000000000003d5d0	tbnz	w0, #0x0, 0x3d5ac
000000000003d5d4	ldr	w8, [sp, #0x28]
000000000003d5d8	cmp	w8, #0x1
000000000003d5dc	mov	w9, #0x10
000000000003d5e0	csel	w8, w9, w8, eq
000000000003d5e4	str	w8, [sp, #0x28]
000000000003d5e8	str	w8, [x26, #0xb8]
000000000003d5ec	stur	w8, [x29, #-0xa8]
000000000003d5f0	sub	x8, x29, #0xa8
000000000003d5f4	stur	x8, [x29, #-0x90]
000000000003d5f8	add	x0, sp, #0xc0
000000000003d5fc	sub	x1, x29, #0xa8
000000000003d600	sub	x3, x29, #0x90
000000000003d604	add	x4, sp, #0x8
000000000003d608	adrp	x2, 1597 ; 0x67a000
000000000003d60c	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000003d610	bl	__ZNSt3__16__treeINS_12__value_typeI14ccePolymerTypeiEENS_19__map_value_compareIS2_S3_NS_4lessIS2_EELb1EEENS_9allocatorIS3_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJOS2_EEENSF_IJEEEEEENS_4pairINS_15__tree_iteratorIS3_PNS_11__tree_nodeIS3_PvEElEEbEERKT_DpOT0_
000000000003d614	ldr	w8, [x0, #0x20]
000000000003d618	add	w27, w8, #0x1
000000000003d61c	str	w27, [x0, #0x20]
000000000003d620	ldr	w8, [x26, #0xb8]
000000000003d624	str	w8, [sp, #0x24]
000000000003d628	sub	x8, x29, #0xa8
000000000003d62c	add	x0, sp, #0x24
000000000003d630	bl	0x573328 ; symbol stub for: __Z20GetPolymerTypeStringRK14ccePolymerType
000000000003d634	add	x8, sp, #0x8
000000000003d638	mov	x0, x27
000000000003d63c	mov	x1, #0x0
000000000003d640	bl	0x5743d8 ; symbol stub for: __ZN2cs8NumToStrEiPKc
000000000003d644	ldrb	w8, [sp, #0x1f]
000000000003d648	sxtb	w9, w8
000000000003d64c	ldp	x10, x11, [sp, #0x8]
000000000003d650	cmp	w9, #0x0
000000000003d654	add	x9, sp, #0x8
000000000003d658	csel	x1, x10, x9, lt
000000000003d65c	csel	x2, x11, x8, lt
000000000003d660	sub	x0, x29, #0xa8
000000000003d664	bl	0x575494 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
000000000003d668	ldr	q0, [x0]
000000000003d66c	ldr	x8, [x0, #0x10]
000000000003d670	stur	x8, [x29, #-0x80]
000000000003d674	stur	q0, [x29, #-0x90]
000000000003d678	stp	xzr, xzr, [x0, #0x8]
000000000003d67c	str	xzr, [x0]
000000000003d680	add	x27, x26, #0x8
000000000003d684	sub	x1, x29, #0x90
000000000003d688	mov	x0, x27
000000000003d68c	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
000000000003d690	ldursb	w8, [x29, #-0x79]
000000000003d694	tbz	w8, #0x1f, 0x3d6a0
000000000003d698	ldur	x0, [x29, #-0x90]
000000000003d69c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000003d6a0	ldrsb	w8, [sp, #0x1f]
000000000003d6a4	tbz	w8, #0x1f, 0x3d6b0
000000000003d6a8	ldr	x0, [sp, #0x8]
000000000003d6ac	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000003d6b0	ldursb	w8, [x29, #-0x91]
000000000003d6b4	tbz	w8, #0x1f, 0x3d6c0
000000000003d6b8	ldur	x0, [x29, #-0xa8]
000000000003d6bc	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000003d6c0	ldr	x8, [sp, #0x80]
000000000003d6c4	ldr	x28, [sp, #0x30]
000000000003d6c8	cbz	x8, 0x3d6ec
000000000003d6cc	ldr	x9, [x8, #0x20]
000000000003d6d0	cmp	x28, x9
000000000003d6d4	b.lo	0x3d6e4
000000000003d6d8	cmp	x9, x28
000000000003d6dc	b.hs	0x3d754
000000000003d6e0	add	x8, x8, #0x8
000000000003d6e4	ldr	x8, [x8]
000000000003d6e8	cbnz	x8, 0x3d6cc
000000000003d6ec	sub	x0, x29, #0x90
000000000003d6f0	adrp	x1, 1496 ; 0x615000
000000000003d6f4	add	x1, x1, #0xc28 ; literal pool for: "sequenceAnnotation"
000000000003d6f8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000003d6fc	sub	x1, x29, #0x90
000000000003d700	mov	x0, x28
000000000003d704	bl	__ZNK8CDObject6GetTagERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000003d708	mov	x28, x0
000000000003d70c	ldursb	w8, [x29, #-0x79]
000000000003d710	tbnz	w8, #0x1f, 0x3d71c
000000000003d714	cbnz	x28, 0x3d728
000000000003d718	b	0x3d744
000000000003d71c	ldur	x0, [x29, #-0x90]
000000000003d720	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000003d724	cbz	x28, 0x3d744
000000000003d728	mov	x0, x28
000000000003d72c	bl	__ZNK11CDObjectTag14GetStringValueEv
000000000003d730	mov	x1, x0
000000000003d734	ldr	x8, [x26]
000000000003d738	ldr	x8, [x8, #0x38]
000000000003d73c	mov	x0, x26
000000000003d740	blr	x8
000000000003d744	add	x0, sp, #0x78
000000000003d748	add	x1, sp, #0x30
000000000003d74c	add	x2, sp, #0x30
000000000003d750	bl	__ZNSt3__16__treeIPK10CDFragmentNS_4lessIS3_EENS_9allocatorIS3_EEE25__emplace_unique_key_argsIS3_JRKS3_EEENS_4pairINS_15__tree_iteratorIS3_PNS_11__tree_nodeIS3_PvEElEEbEERKT_DpOT0_
000000000003d754	ldr	x8, [sp, #0x68]
000000000003d758	cbz	x8, 0x3d780
000000000003d75c	ldr	x9, [sp, #0x30]
000000000003d760	ldr	x10, [x8, #0x20]
000000000003d764	cmp	x9, x10
000000000003d768	b.lo	0x3d778
000000000003d76c	cmp	x10, x9
000000000003d770	b.hs	0x3d848
000000000003d774	add	x8, x8, #0x8
000000000003d778	ldr	x8, [x8]
000000000003d77c	cbnz	x8, 0x3d760
000000000003d780	ldr	w8, [x26, #0xb8]
000000000003d784	cmp	w8, #0x8
000000000003d788	b.ne	0x3d848
000000000003d78c	ldr	x28, [sp, #0x30]
000000000003d790	sub	x0, x29, #0x90
000000000003d794	adrp	x1, 1496 ; 0x615000
000000000003d798	add	x1, x1, #0xc3b ; literal pool for: "strandtype"
000000000003d79c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000003d7a0	sub	x1, x29, #0x90
000000000003d7a4	mov	x0, x28
000000000003d7a8	bl	__ZNK8CDObject6GetTagERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000003d7ac	mov	x28, x0
000000000003d7b0	ldursb	w8, [x29, #-0x79]
000000000003d7b4	tbnz	w8, #0x1f, 0x3d7c0
000000000003d7b8	cbnz	x28, 0x3d7cc
000000000003d7bc	b	0x3d838
000000000003d7c0	ldur	x0, [x29, #-0x90]
000000000003d7c4	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000003d7c8	cbz	x28, 0x3d838
000000000003d7cc	mov	x0, x28
000000000003d7d0	bl	__ZNK11CDObjectTag14GetStringValueEv
000000000003d7d4	mov	x2, x0
000000000003d7d8	add	x1, x28, #0x248
000000000003d7dc	sub	x0, x29, #0x90
000000000003d7e0	bl	__ZNSt3__14pairIKNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES6_EC2B8ue170006ILb1ELPv0EEERS7_SB_
000000000003d7e4	sub	x0, x29, #0xa8
000000000003d7e8	sub	x1, x29, #0x90
000000000003d7ec	add	x3, sp, #0x8
000000000003d7f0	mov	w2, #0x1
000000000003d7f4	bl	__ZNSt3__13mapINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES6_25CaseInsensitiveComparatorNS4_INS_4pairIKS6_S6_EEEEEC2B8ue170006ESt16initializer_listISA_ERKS7_
000000000003d7f8	ldr	x8, [x26]
000000000003d7fc	ldr	x8, [x8, #0x80]
000000000003d800	sub	x1, x29, #0xa8
; ... (truncated 154 instructions)
```

### `SequenceWriter::AddHydrogenBondConnections(std::__1::vector<boost::shared_ptr<SequenceWriter::Node>, std::__1::allocator<boost::shared_ptr<SequenceWriter::Node>>> const&)`

- **符号原名**：`__ZN14SequenceWriter26AddHydrogenBondConnectionsERKNSt3__16vectorIN5boost10shared_ptrINS_4NodeEEENS0_9allocatorIS5_EEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：383 行

```asm
000000000003ea50	sub	sp, sp, #0x1d0
000000000003ea54	stp	x28, x27, [sp, #0x170]
000000000003ea58	stp	x26, x25, [sp, #0x180]
000000000003ea5c	stp	x24, x23, [sp, #0x190]
000000000003ea60	stp	x22, x21, [sp, #0x1a0]
000000000003ea64	stp	x20, x19, [sp, #0x1b0]
000000000003ea68	stp	x29, x30, [sp, #0x1c0]
000000000003ea6c	add	x29, sp, #0x1c0
000000000003ea70	adrp	x8, 1596 ; 0x67a000
000000000003ea74	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
000000000003ea78	ldr	x8, [x8]
000000000003ea7c	stur	x8, [x29, #-0x60]
000000000003ea80	str	x0, [sp, #0x30]
000000000003ea84	ldr	x8, [x0, #0x18]
000000000003ea88	cbz	x8, 0x3ee84
000000000003ea8c	add	x8, sp, #0x68
000000000003ea90	add	x8, x8, #0x8
000000000003ea94	stp	xzr, xzr, [sp, #0x70]
000000000003ea98	str	x8, [sp, #0x68]
000000000003ea9c	ldp	x21, x8, [x1]
000000000003eaa0	str	x8, [sp, #0x8]
000000000003eaa4	cmp	x21, x8
000000000003eaa8	b.eq	0x3ee40
000000000003eaac	add	x8, sp, #0x58
000000000003eab0	add	x8, x8, #0x8
000000000003eab4	str	x8, [sp, #0x28]
000000000003eab8	add	x8, sp, #0x98
000000000003eabc	add	x9, x8, #0xc0
000000000003eac0	add	x8, x8, #0x60
000000000003eac4	stp	x9, x8, [sp, #0x10]
000000000003eac8	adrp	x28, 1495 ; 0x615000
000000000003eacc	add	x28, x28, #0xb2b ; literal pool for: "pair"
000000000003ead0	adrp	x8, 1596 ; 0x67a000
000000000003ead4	ldr	x8, [x8, #0xa18] ; literal pool symbol address: __ZTV13cceConnection
000000000003ead8	add	x8, x8, #0x10
000000000003eadc	str	x8, [sp, #0x20]
000000000003eae0	adrp	x25, 1595 ; 0x679000
000000000003eae4	ldr	x25, [x25, #0x808] ; literal pool symbol address: __ZN5boost2io6detail13call_put_headIcNSt3__111char_traitsIcEEKNS3_12basic_stringIcS5_NS3_9allocatorIcEEEEEEvRNS3_13basic_ostreamIT_T0_EEPKv
000000000003eae8	adrp	x23, 1595 ; 0x679000
000000000003eaec	ldr	x23, [x23, #0x838] ; literal pool symbol address: __ZN5boost2io6detail13call_put_lastIcNSt3__111char_traitsIcEEKNS3_12basic_stringIcS5_NS3_9allocatorIcEEEEEEvRNS3_13basic_ostreamIT_T0_EEPKv
000000000003eaf0	adrp	x22, 1595 ; 0x679000
000000000003eaf4	ldr	x22, [x22, #0x830] ; literal pool symbol address: __ZN5boost2io6detail13call_put_headIcNSt3__111char_traitsIcEEjEEvRNS3_13basic_ostreamIT_T0_EEPKv
000000000003eaf8	ldr	x8, [sp, #0x70]
000000000003eafc	cbz	x8, 0x3eb24
000000000003eb00	ldr	x9, [x21, #0x8]
000000000003eb04	ldr	x10, [x8, #0x28]
000000000003eb08	cmp	x9, x10
000000000003eb0c	b.lo	0x3eb1c
000000000003eb10	cmp	x10, x9
000000000003eb14	b.hs	0x3ee28
000000000003eb18	add	x8, x8, #0x8
000000000003eb1c	ldr	x8, [x8]
000000000003eb20	cbnz	x8, 0x3eb04
000000000003eb24	add	x0, sp, #0x68
000000000003eb28	mov	x1, x21
000000000003eb2c	mov	x2, x21
000000000003eb30	bl	__ZNSt3__16__treeIN5boost10shared_ptrIN14SequenceWriter4NodeEEENS_4lessIS5_EENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS5_JRKS5_EEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
000000000003eb34	ldr	x8, [x21]
000000000003eb38	ldr	x19, [x8, #0x30]
000000000003eb3c	add	x8, x8, #0x38
000000000003eb40	str	x8, [sp, #0x38]
000000000003eb44	cmp	x19, x8
000000000003eb48	b.eq	0x3ee28
000000000003eb4c	ldr	x8, [x19, #0x28]
000000000003eb50	stp	xzr, x8, [sp, #0x58]
000000000003eb54	cbz	x8, 0x3eb8c
000000000003eb58	ldr	w9, [x8, #0x8]
000000000003eb5c	cbz	w9, 0x3eb88
000000000003eb60	add	w10, w9, #0x1
000000000003eb64	add	x11, x8, #0x8
000000000003eb68	mov	x12, x9
000000000003eb6c	cas	w12, w10, [x11]
000000000003eb70	cmp	w12, w9
000000000003eb74	mov	x9, x12
000000000003eb78	b.ne	0x3eb5c
000000000003eb7c	ldr	x8, [x19, #0x20]
000000000003eb80	str	x8, [sp, #0x58]
000000000003eb84	b	0x3eb8c
000000000003eb88	str	xzr, [sp, #0x60]
000000000003eb8c	add	x0, sp, #0x68
000000000003eb90	add	x1, sp, #0x58
000000000003eb94	add	x2, sp, #0x58
000000000003eb98	bl	__ZNSt3__16__treeIN5boost10shared_ptrIN14SequenceWriter4NodeEEENS_4lessIS5_EENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS5_JRKS5_EEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
000000000003eb9c	mov	w0, #0x48
000000000003eba0	bl	0x5759bc ; symbol stub for: __Znwm
000000000003eba4	mov	x26, x0
000000000003eba8	mov	x24, x23
000000000003ebac	mov	x23, x25
000000000003ebb0	ldr	x8, [x21]
000000000003ebb4	ldr	x25, [x8, #0x80]
000000000003ebb8	add	x0, sp, #0x98
000000000003ebbc	mov	x1, x28
000000000003ebc0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000003ebc4	ldr	x8, [x21]
000000000003ebc8	ldr	w27, [x8, #0x78]
000000000003ebcc	mov	w0, #0x4
000000000003ebd0	bl	0x5759bc ; symbol stub for: __Znwm
000000000003ebd4	str	x0, [sp, #0x80]
000000000003ebd8	str	w27, [x0], #0x4
000000000003ebdc	stp	x0, x0, [sp, #0x88]
000000000003ebe0	add	x2, sp, #0x98
000000000003ebe4	add	x3, sp, #0x80
000000000003ebe8	mov	x0, x26
000000000003ebec	mov	x1, x25
000000000003ebf0	mov	w4, #0x0
000000000003ebf4	bl	__ZN13cceConnection10DataWithIDC2EP7cceNodeRKNSt3__112basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEERKNS3_6vectorIjNS7_IjEEEENS_25cceMonomerAttachmentTypesE
000000000003ebf8	ldr	x0, [sp, #0x80]
000000000003ebfc	cbz	x0, 0x3ec08
000000000003ec00	str	x0, [sp, #0x88]
000000000003ec04	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000003ec08	ldrsb	w8, [sp, #0xaf]
000000000003ec0c	tbz	w8, #0x1f, 0x3ec18
000000000003ec10	ldr	x0, [sp, #0x98]
000000000003ec14	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000003ec18	mov	w0, #0x48
000000000003ec1c	bl	0x5759bc ; symbol stub for: __Znwm
000000000003ec20	mov	x25, x0
000000000003ec24	ldr	x8, [sp, #0x58]
000000000003ec28	ldr	x27, [x8, #0x80]
000000000003ec2c	add	x0, sp, #0x98
000000000003ec30	mov	x1, x28
000000000003ec34	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000003ec38	ldr	x8, [sp, #0x58]
000000000003ec3c	ldr	w28, [x8, #0x78]
000000000003ec40	mov	w0, #0x4
000000000003ec44	bl	0x5759bc ; symbol stub for: __Znwm
000000000003ec48	str	x0, [sp, #0x80]
000000000003ec4c	str	w28, [x0], #0x4
000000000003ec50	stp	x0, x0, [sp, #0x88]
000000000003ec54	add	x2, sp, #0x98
000000000003ec58	add	x3, sp, #0x80
000000000003ec5c	mov	x0, x25
000000000003ec60	mov	x1, x27
000000000003ec64	mov	w4, #0x0
000000000003ec68	bl	__ZN13cceConnection10DataWithIDC2EP7cceNodeRKNSt3__112basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEERKNS3_6vectorIjNS7_IjEEEENS_25cceMonomerAttachmentTypesE
000000000003ec6c	ldr	x0, [sp, #0x80]
000000000003ec70	cbz	x0, 0x3ec7c
000000000003ec74	str	x0, [sp, #0x88]
000000000003ec78	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000003ec7c	ldrsb	w8, [sp, #0xaf]
000000000003ec80	tbz	w8, #0x1f, 0x3ec8c
000000000003ec84	ldr	x0, [sp, #0x98]
000000000003ec88	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000003ec8c	mov	w0, #0x48
000000000003ec90	bl	0x5759bc ; symbol stub for: __Znwm
000000000003ec94	mov	x27, x0
000000000003ec98	mov	x20, x21
000000000003ec9c	ldr	x8, [x21]
000000000003eca0	ldr	x8, [x8, #0x88]
000000000003eca4	ldr	x9, [sp, #0x58]
000000000003eca8	ldr	x9, [x9, #0x88]
000000000003ecac	mov	x28, x0
000000000003ecb0	movi.2d	v0, #0000000000000000
000000000003ecb4	str	q0, [x28, #0x8]!
000000000003ecb8	stur	q0, [x0, #0x18]
000000000003ecbc	stp	x8, x9, [x0, #0x28]
000000000003ecc0	ldr	x8, [sp, #0x20]
000000000003ecc4	str	x8, [x0]
000000000003ecc8	stp	x26, x25, [x0, #0x38]
000000000003eccc	add	x0, sp, #0x98
000000000003ecd0	adrp	x1, 1495 ; 0x615000
000000000003ecd4	add	x1, x1, #0xb30 ; literal pool for: "%1%,%2%,%3%:pair-%4%:pair"
000000000003ecd8	bl	__ZN5boost12basic_formatIcNSt3__111char_traitsIcEENS1_9allocatorIcEEEC2EPKc
000000000003ecdc	ldr	x8, [x20]
000000000003ece0	ldr	x8, [x8, #0x80]
000000000003ece4	add	x8, x8, #0x8
000000000003ece8	stp	x8, x23, [sp, #0x80]
000000000003ecec	mov	x25, x23
000000000003ecf0	mov	x23, x24
000000000003ecf4	str	x24, [sp, #0x90]
000000000003ecf8	add	x0, sp, #0x98
000000000003ecfc	add	x1, sp, #0x80
000000000003ed00	bl	__ZN5boost2io6detail9feed_implIcNSt3__111char_traitsIcEENS3_9allocatorIcEERKNS1_10put_holderIcS5_EEEERNS_12basic_formatIT_T0_T1_EESH_T2_
000000000003ed04	adrp	x20, 1595 ; 0x679000
000000000003ed08	ldr	x20, [x20, #0x860] ; literal pool symbol address: __ZN5boost2io6detail13call_put_lastIcNSt3__111char_traitsIcEEjEEvRNS3_13basic_ostreamIT_T0_EEPKv
000000000003ed0c	ldr	x8, [sp, #0x58]
000000000003ed10	ldr	x8, [x8, #0x80]
000000000003ed14	add	x8, x8, #0x8
000000000003ed18	stp	x8, x25, [sp, #0x80]
000000000003ed1c	str	x23, [sp, #0x90]
000000000003ed20	add	x1, sp, #0x80
000000000003ed24	bl	__ZN5boost2io6detail9feed_implIcNSt3__111char_traitsIcEENS3_9allocatorIcEERKNS1_10put_holderIcS5_EEEERNS_12basic_formatIT_T0_T1_EESH_T2_
000000000003ed28	ldr	x8, [x21]
000000000003ed2c	add	x8, x8, #0x78
000000000003ed30	stp	x8, x22, [sp, #0x80]
000000000003ed34	str	x20, [sp, #0x90]
000000000003ed38	add	x1, sp, #0x80
000000000003ed3c	bl	__ZN5boost2io6detail9feed_implIcNSt3__111char_traitsIcEENS3_9allocatorIcEERKNS1_10put_holderIcS5_EEEERNS_12basic_formatIT_T0_T1_EESH_T2_
000000000003ed40	ldr	x8, [sp, #0x58]
000000000003ed44	add	x8, x8, #0x78
000000000003ed48	stp	x8, x22, [sp, #0x80]
000000000003ed4c	str	x20, [sp, #0x90]
000000000003ed50	add	x1, sp, #0x80
000000000003ed54	bl	__ZN5boost2io6detail9feed_implIcNSt3__111char_traitsIcEENS3_9allocatorIcEERKNS1_10put_holderIcS5_EEEERNS_12basic_formatIT_T0_T1_EESH_T2_
000000000003ed58	add	x8, sp, #0x40
000000000003ed5c	bl	__ZNK5boost12basic_formatIcNSt3__111char_traitsIcEENS1_9allocatorIcEEE3strEv
000000000003ed60	ldrb	w8, [sp, #0x150]
000000000003ed64	cbz	w8, 0x3ed74
000000000003ed68	ldr	x0, [sp, #0x10]
000000000003ed6c	bl	0x575884 ; symbol stub for: __ZNSt3__16localeD1Ev
000000000003ed70	strb	wzr, [sp, #0x150]
000000000003ed74	ldr	x0, [sp, #0x18]
000000000003ed78	bl	__ZN5boost2io18basic_altstringbufIcNSt3__111char_traitsIcEENS2_9allocatorIcEEED2Ev
000000000003ed7c	ldrsb	w8, [sp, #0xef]
000000000003ed80	tbz	w8, #0x1f, 0x3ed8c
000000000003ed84	ldr	x0, [sp, #0xd8]
000000000003ed88	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000003ed8c	ldr	x0, [sp, #0xb0]
000000000003ed90	cbz	x0, 0x3ed98
000000000003ed94	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000003ed98	add	x8, sp, #0x98
000000000003ed9c	str	x8, [sp, #0x80]
000000000003eda0	add	x0, sp, #0x80
000000000003eda4	bl	__ZNSt3__16vectorIN5boost2io6detail11format_itemIcNS_11char_traitsIcEENS_9allocatorIcEEEENS7_IS9_EEE16__destroy_vectorclB8ue170006Ev
000000000003eda8	add	x1, sp, #0x40
000000000003edac	mov	x0, x28
000000000003edb0	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
000000000003edb4	ldr	x8, [sp, #0x30]
000000000003edb8	ldr	x8, [x8, #0x18]
000000000003edbc	add	x0, x8, #0xb8
000000000003edc0	mov	x1, x28
000000000003edc4	mov	x2, x27
000000000003edc8	bl	__ZN29cceOwnerRandomAccessContainerINSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE13cceConnectionE3SetERKS6_PS7_
000000000003edcc	ldrsb	w8, [sp, #0x57]
000000000003edd0	tbz	w8, #0x1f, 0x3eddc
000000000003edd4	ldr	x0, [sp, #0x40]
000000000003edd8	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000003eddc	ldr	x0, [sp, #0x28]
000000000003ede0	bl	__ZN5boost6detail12shared_countD2Ev
000000000003ede4	ldr	x9, [x19, #0x8]
000000000003ede8	adrp	x28, 1495 ; 0x615000
000000000003edec	add	x28, x28, #0xb2b ; literal pool for: "pair"
000000000003edf0	cbz	x9, 0x3ee04
000000000003edf4	mov	x8, x9
000000000003edf8	ldr	x9, [x9]
000000000003edfc	cbnz	x9, 0x3edf4
000000000003ee00	b	0x3ee18
000000000003ee04	ldr	x8, [x19, #0x10]
000000000003ee08	ldr	x9, [x8]
000000000003ee0c	cmp	x9, x19
000000000003ee10	mov	x19, x8
000000000003ee14	b.ne	0x3ee04
000000000003ee18	mov	x19, x8
000000000003ee1c	ldr	x9, [sp, #0x38]
000000000003ee20	cmp	x8, x9
000000000003ee24	b.ne	0x3eb4c
000000000003ee28	add	x21, x21, #0x10
000000000003ee2c	ldr	x8, [sp, #0x8]
000000000003ee30	cmp	x21, x8
000000000003ee34	b.ne	0x3eaf8
; ... (truncated 133 instructions)
```

### `SequenceWriter::CreateMonomerTemplateForMolecule(CDObjectSet<CDObject> const&) const`

- **符号原名**：`__ZNK14SequenceWriter32CreateMonomerTemplateForMoleculeERK11CDObjectSetI8CDObjectE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：354 行

```asm
000000000003ad6c	stp	x26, x25, [sp, #-0x50]!
000000000003ad70	stp	x24, x23, [sp, #0x10]
000000000003ad74	stp	x22, x21, [sp, #0x20]
000000000003ad78	stp	x20, x19, [sp, #0x30]
000000000003ad7c	stp	x29, x30, [sp, #0x40]
000000000003ad80	add	x29, sp, #0x40
000000000003ad84	sub	sp, sp, #0x560
000000000003ad88	mov	x20, x0
000000000003ad8c	mov	x19, x8
000000000003ad90	sub	x0, x29, #0x58
000000000003ad94	bl	__ZNSt3__13setIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEEC2B8ue170006ERKS7_
000000000003ad98	ldr	x0, [x20, #0x8]
000000000003ad9c	ldr	x8, [x0]
000000000003ada0	ldr	x8, [x8, #0x10]
000000000003ada4	blr	x8
000000000003ada8	mov	x1, x0
000000000003adac	sub	x0, x29, #0x58
000000000003adb0	bl	0x573664 ; symbol stub for: __ZN11CDObjectSetI8CDObjectE12IntersectionEPKS1_
000000000003adb4	add	x0, x20, #0x10
000000000003adb8	sub	x22, x29, #0x70
000000000003adbc	sub	x8, x29, #0x70
000000000003adc0	sub	x1, x29, #0x58
000000000003adc4	bl	__ZNK19HELMCDModelAnalysis30AnalyseExternalConnectionBondsERK11CDObjectSetI8CDObjectE
000000000003adc8	ldur	x21, [x29, #-0x70]
000000000003adcc	add	x22, x22, #0x8
000000000003add0	cmp	x21, x22
000000000003add4	b.eq	0x3ae50
000000000003add8	ldp	x24, x23, [x21, #0x28]
000000000003addc	str	x24, [sp, #0x2a8]
000000000003ade0	sub	x0, x29, #0x58
000000000003ade4	add	x1, sp, #0x2a8
000000000003ade8	add	x2, sp, #0x2a8
000000000003adec	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000003adf0	ldp	x8, x9, [x24, #0xf0]
000000000003adf4	cmp	x9, x23
000000000003adf8	csel	x10, x8, xzr, eq
000000000003adfc	cmp	x8, x23
000000000003ae00	csel	x8, x9, x10, eq
000000000003ae04	str	x8, [sp, #0x2a8]
000000000003ae08	sub	x0, x29, #0x58
000000000003ae0c	add	x1, sp, #0x2a8
000000000003ae10	add	x2, sp, #0x2a8
000000000003ae14	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000003ae18	ldr	x9, [x21, #0x8]
000000000003ae1c	cbz	x9, 0x3ae30
000000000003ae20	mov	x8, x9
000000000003ae24	ldr	x9, [x9]
000000000003ae28	cbnz	x9, 0x3ae20
000000000003ae2c	b	0x3ae44
000000000003ae30	ldr	x8, [x21, #0x10]
000000000003ae34	ldr	x9, [x8]
000000000003ae38	cmp	x9, x21
000000000003ae3c	mov	x21, x8
000000000003ae40	b.ne	0x3ae30
000000000003ae44	mov	x21, x8
000000000003ae48	cmp	x8, x22
000000000003ae4c	b.ne	0x3add8
000000000003ae50	sub	x8, x29, #0x88
000000000003ae54	stp	xzr, xzr, [x29, #-0x80]
000000000003ae58	add	x8, x8, #0x8
000000000003ae5c	stur	x8, [x29, #-0x88]
000000000003ae60	sub	x0, x29, #0x88
000000000003ae64	sub	x1, x29, #0x58
000000000003ae68	bl	__ZN11CDObjectSetI6CDBondE5UnionERKS_I8CDObjectE
000000000003ae6c	sub	x8, x29, #0xa0
000000000003ae70	sub	x1, x29, #0x88
000000000003ae74	mov	x0, x20
000000000003ae78	bl	__ZNK14SequenceWriter19FindAromaticCirclesERK11CDObjectSetI6CDBondE
000000000003ae7c	sub	x0, x29, #0x58
000000000003ae80	sub	x1, x29, #0xa0
000000000003ae84	bl	0x57367c ; symbol stub for: __ZN11CDObjectSetI8CDObjectE5UnionERKS1_
000000000003ae88	ldr	x8, [x20, #0x8]
000000000003ae8c	ldr	x1, [x8, #0x10]
000000000003ae90	add	x0, sp, #0x2a8
000000000003ae94	sub	x2, x29, #0x58
000000000003ae98	mov	w3, #0x0
000000000003ae9c	bl	__ZN14CdSetSelectionC2EPK4PageRK11CDObjectSetI8CDObjectEb
000000000003aea0	add	x8, sp, #0x290
000000000003aea4	str	xzr, [sp, #0x2a0]
000000000003aea8	add	x23, x8, #0x8
000000000003aeac	str	xzr, [sp, #0x298]
000000000003aeb0	str	x23, [sp, #0x290]
000000000003aeb4	bl	__ZN15DocumentFactory16GetSharedFactoryEv
000000000003aeb8	ldr	x8, [x20, #0x8]
000000000003aebc	ldr	x8, [x8, #0x10]
000000000003aec0	ldr	x1, [x8, #0x8]
000000000003aec4	ldr	x8, [x0]
000000000003aec8	ldr	x9, [x8, #0x10]
000000000003aecc	add	x8, sp, #0x288
000000000003aed0	mov	x2, #0x0
000000000003aed4	blr	x9
000000000003aed8	ldr	x0, [sp, #0x288]
000000000003aedc	bl	__ZN12DocumentBase11GetMainPageEv
000000000003aee0	mov	x20, x0
000000000003aee4	add	x0, sp, #0x2a8
000000000003aee8	bl	__ZNK11CdSelection20GetCDXDocumentObjectEv
000000000003aeec	mov	x21, x0
000000000003aef0	stp	xzr, xzr, [sp, #0x18]
000000000003aef4	str	xzr, [sp, #0x28]
000000000003aef8	adrp	x1, 1498 ; 0x614000
000000000003aefc	add	x1, x1, #0xcff ; literal pool for: ""
000000000003af00	add	x0, sp, #0x270
000000000003af04	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000003af08	add	x4, sp, #0x290
000000000003af0c	add	x5, sp, #0x18
000000000003af10	add	x7, sp, #0x270
000000000003af14	mov	x0, x20
000000000003af18	mov	x1, x21
000000000003af1c	mov	w2, #0x1
000000000003af20	mov	w3, #0x1
000000000003af24	mov	x6, #0x0
000000000003af28	bl	__Z7ReadCDXP4PagePK11CDXDocument11CDXReadType15PastePreferencePNSt3__13mapIiP6CDAtomNS6_4lessIiEENS6_9allocatorINS6_4pairIKiS9_EEEEEERKN2cs15PointTemplate3DIdEEPbRKNS6_12basic_stringIcNS6_11char_traitsIcEENSC_IcEEEE
000000000003af2c	ldrsb	w8, [sp, #0x287]
000000000003af30	tbz	w8, #0x1f, 0x3af3c
000000000003af34	ldr	x0, [sp, #0x270]
000000000003af38	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000003af3c	ldur	x25, [x29, #-0x70]
000000000003af40	cmp	x25, x22
000000000003af44	b.eq	0x3b070
000000000003af48	add	x24, sp, #0x270
000000000003af4c	adrp	x20, 1600 ; 0x67a000
000000000003af50	ldr	x20, [x20, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000003af54	ldp	x8, x9, [x25, #0x28]
000000000003af58	ldp	x10, x8, [x8, #0xf0]
000000000003af5c	cmp	x8, x9
000000000003af60	csel	x11, x10, xzr, eq
000000000003af64	cmp	x10, x9
000000000003af68	csel	x8, x8, x11, eq
000000000003af6c	ldr	w8, [x8, #0x2c]
000000000003af70	str	w8, [sp, #0x270]
000000000003af74	ldr	x12, [sp, #0x298]
000000000003af78	cbz	x12, 0x3b038
000000000003af7c	mov	x13, x23
000000000003af80	mov	x9, x12
000000000003af84	mov	x10, x13
000000000003af88	ldr	w11, [x12, #0x20]
000000000003af8c	add	x12, x12, #0x8
000000000003af90	cmp	w11, w8
000000000003af94	csel	x12, x12, x9, lt
000000000003af98	csel	x13, x13, x9, lt
000000000003af9c	ldr	x12, [x12]
000000000003afa0	cbnz	x12, 0x3af80
000000000003afa4	cmp	x13, x23
000000000003afa8	b.eq	0x3b038
000000000003afac	cmp	w11, w8
000000000003afb0	csel	x9, x10, x9, lt
000000000003afb4	ldr	w9, [x9, #0x20]
000000000003afb8	cmp	w8, w9
000000000003afbc	b.lt	0x3b038
000000000003afc0	str	x24, [sp, #0x18]
000000000003afc4	add	x0, sp, #0x290
000000000003afc8	add	x1, sp, #0x270
000000000003afcc	add	x3, sp, #0x18
000000000003afd0	mov	x4, sp
000000000003afd4	mov	x2, x20
000000000003afd8	bl	__ZNSt3__16__treeINS_12__value_typeIiP6CDAtomEENS_19__map_value_compareIiS4_NS_4lessIiEELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
000000000003afdc	ldr	x21, [x0, #0x28]
000000000003afe0	mov	x0, x21
000000000003afe4	mov	w1, #0x10
000000000003afe8	mov	w2, #0x0
000000000003afec	bl	__ZN6CDAtom7SetTypeE8AtomType25CDXExternalConnectionType
000000000003aff0	ldr	w8, [x25, #0x20]
000000000003aff4	str	w8, [x21, #0x13c]
000000000003aff8	mov	x0, x21
000000000003affc	bl	__ZNK6CDAtom16GetChemicalBondsEv
000000000003b000	ldr	x8, [x0]
000000000003b004	ldr	x8, [x8]
000000000003b008	str	wzr, [x8, #0x118]
000000000003b00c	mov	x0, x21
000000000003b010	bl	__ZNK6CDAtom16GetChemicalBondsEv
000000000003b014	ldr	x8, [x0]
000000000003b018	ldr	x8, [x8]
000000000003b01c	str	wzr, [x8, #0x11c]
000000000003b020	mov	x0, x21
000000000003b024	bl	__ZNK6CDAtom16GetChemicalBondsEv
000000000003b028	ldr	x8, [x0]
000000000003b02c	ldr	x0, [x8]
000000000003b030	mov	w1, #0x0
000000000003b034	bl	__ZN6CDBond15SetConnectivityE15CDXConnectivity
000000000003b038	ldr	x9, [x25, #0x8]
000000000003b03c	cbz	x9, 0x3b050
000000000003b040	mov	x8, x9
000000000003b044	ldr	x9, [x9]
000000000003b048	cbnz	x9, 0x3b040
000000000003b04c	b	0x3b064
000000000003b050	ldr	x8, [x25, #0x10]
000000000003b054	ldr	x9, [x8]
000000000003b058	cmp	x9, x25
000000000003b05c	mov	x25, x8
000000000003b060	b.ne	0x3b050
000000000003b064	mov	x25, x8
000000000003b068	cmp	x8, x22
000000000003b06c	b.ne	0x3af54
000000000003b070	ldr	x0, [sp, #0x288]
000000000003b074	bl	__ZN12DocumentBase11GetMainPageEv
000000000003b078	mov	x20, x0
000000000003b07c	add	x0, x0, #0x518
000000000003b080	ldr	x8, [x20, #0x518]
000000000003b084	ldr	x8, [x8, #0xf8]
000000000003b088	blr	x8
000000000003b08c	ldr	x1, [x20, #0x570]
000000000003b090	add	x0, sp, #0x270
000000000003b094	bl	__ZNSt3__13setIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEEC2B8ue170006ERKS7_
000000000003b098	ldr	x0, [sp, #0x288]
000000000003b09c	bl	__ZN12DocumentBase11GetMainPageEv
000000000003b0a0	mov	x1, x0
000000000003b0a4	add	x0, sp, #0x18
000000000003b0a8	add	x2, sp, #0x270
000000000003b0ac	mov	w3, #0x0
000000000003b0b0	bl	__ZN14CdSetSelectionC2EPK4PageRK11CDObjectSetI8CDObjectEb
000000000003b0b4	mov	w0, #0x1e8
000000000003b0b8	bl	0x5759bc ; symbol stub for: __Znwm
000000000003b0bc	mov	x21, x0
000000000003b0c0	bl	0x573e8c ; symbol stub for: __ZN18cceMonomerTemplateC1Ev
000000000003b0c4	mov	x0, x19
000000000003b0c8	mov	x1, x21
000000000003b0cc	bl	__ZN5boost10shared_ptrI18cceMonomerTemplateEC2IS1_EEPT_
000000000003b0d0	ldr	x0, [x19]
000000000003b0d4	mov	w1, #0x1
000000000003b0d8	bl	0x573dfc ; symbol stub for: __ZN18cceMonomerTemplate14SetPolymerTypeE14ccePolymerType
000000000003b0dc	ldr	x0, [x19]
000000000003b0e0	mov	w1, #0x1
000000000003b0e4	bl	0x573df0 ; symbol stub for: __ZN18cceMonomerTemplate14SetMonomerTypeE14cceMonomerType
000000000003b0e8	ldr	x20, [x19]
000000000003b0ec	add	x0, sp, #0x18
000000000003b0f0	bl	__ZNK11CdSelection20GetCDXDocumentObjectEv
000000000003b0f4	mov	x8, sp
000000000003b0f8	bl	0x573274 ; symbol stub for: __Z14GetCDXMLStringRK11CDXDocument
000000000003b0fc	mov	x1, sp
000000000003b100	mov	x0, x20
000000000003b104	bl	0x573e68 ; symbol stub for: __ZN18cceMonomerTemplate8SetCDXMLERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000003b108	ldrsb	w8, [sp, #0x17]
000000000003b10c	tbz	w8, #0x1f, 0x3b118
000000000003b110	ldr	x0, [sp]
000000000003b114	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000003b118	adrp	x8, 1604 ; 0x67f000
000000000003b11c	add	x8, x8, #0x120
000000000003b120	add	x19, x8, #0x10
000000000003b124	str	x19, [sp, #0x18]
000000000003b128	add	x8, sp, #0x18
000000000003b12c	add	x0, x8, #0x238
000000000003b130	ldr	x1, [sp, #0x258]
000000000003b134	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000003b138	add	x0, sp, #0x18
000000000003b13c	bl	__ZN11CdSelectionD2Ev
000000000003b140	ldr	x1, [sp, #0x278]
000000000003b144	add	x0, sp, #0x270
000000000003b148	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000003b14c	ldr	x0, [sp, #0x288]
000000000003b150	str	xzr, [sp, #0x288]
; ... (truncated 104 instructions)
```

### `SequenceWriter::GenerateConnectionName(boost::shared_ptr<SequenceWriter::Node>, boost::shared_ptr<SequenceWriter::Node>, int, int) const`

- **符号原名**：`__ZNK14SequenceWriter22GenerateConnectionNameEN5boost10shared_ptrINS_4NodeEEES3_ii`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：332 行

```asm
000000000003dc90	sub	sp, sp, #0x110
000000000003dc94	stp	x28, x27, [sp, #0xc0]
000000000003dc98	stp	x24, x23, [sp, #0xd0]
000000000003dc9c	stp	x22, x21, [sp, #0xe0]
000000000003dca0	stp	x20, x19, [sp, #0xf0]
000000000003dca4	stp	x29, x30, [sp, #0x100]
000000000003dca8	add	x29, sp, #0x100
000000000003dcac	mov	x22, x4
000000000003dcb0	mov	x0, x3
000000000003dcb4	mov	x20, x2
000000000003dcb8	mov	x21, x1
000000000003dcbc	mov	x19, x8
000000000003dcc0	stp	xzr, xzr, [x8]
000000000003dcc4	str	xzr, [x8, #0x10]
000000000003dcc8	add	x8, sp, #0x80
000000000003dccc	mov	x1, #0x0
000000000003dcd0	bl	0x5743d8 ; symbol stub for: __ZN2cs8NumToStrEiPKc
000000000003dcd4	adrp	x2, 1496 ; 0x615000
000000000003dcd8	add	x2, x2, #0xaac ; literal pool for: "R"
000000000003dcdc	add	x0, sp, #0x80
000000000003dce0	mov	x1, #0x0
000000000003dce4	bl	0x5754dc ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6insertEmPKc
000000000003dce8	ldr	q0, [x0]
000000000003dcec	ldr	x8, [x0, #0x10]
000000000003dcf0	stur	x8, [x29, #-0x50]
000000000003dcf4	stur	q0, [x29, #-0x60]
000000000003dcf8	stp	xzr, xzr, [x0, #0x8]
000000000003dcfc	str	xzr, [x0]
000000000003dd00	ldrsb	w8, [sp, #0x97]
000000000003dd04	tbz	w8, #0x1f, 0x3dd10
000000000003dd08	ldr	x0, [sp, #0x80]
000000000003dd0c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000003dd10	add	x8, sp, #0x60
000000000003dd14	mov	x0, x22
000000000003dd18	mov	x1, #0x0
000000000003dd1c	bl	0x5743d8 ; symbol stub for: __ZN2cs8NumToStrEiPKc
000000000003dd20	adrp	x2, 1496 ; 0x615000
000000000003dd24	add	x2, x2, #0xaac ; literal pool for: "R"
000000000003dd28	add	x0, sp, #0x60
000000000003dd2c	mov	x1, #0x0
000000000003dd30	bl	0x5754dc ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6insertEmPKc
000000000003dd34	ldr	q0, [x0]
000000000003dd38	ldr	x8, [x0, #0x10]
000000000003dd3c	str	x8, [sp, #0x90]
000000000003dd40	str	q0, [sp, #0x80]
000000000003dd44	stp	xzr, xzr, [x0, #0x8]
000000000003dd48	str	xzr, [x0]
000000000003dd4c	ldrsb	w8, [sp, #0x77]
000000000003dd50	tbz	w8, #0x1f, 0x3dd5c
000000000003dd54	ldr	x0, [sp, #0x60]
000000000003dd58	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000003dd5c	ldr	x8, [x21]
000000000003dd60	ldr	x24, [x8, #0x80]
000000000003dd64	ldrb	w8, [x24, #0x1f]
000000000003dd68	sxtb	w9, w8
000000000003dd6c	ldr	x10, [x24, #0x10]
000000000003dd70	cmp	w9, #0x0
000000000003dd74	csel	x22, x10, x8, lt
000000000003dd78	add	x1, x22, #0x1
000000000003dd7c	add	x23, sp, #0x20
000000000003dd80	add	x0, sp, #0x20
000000000003dd84	add	x2, sp, #0x8
000000000003dd88	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ENS_24__uninitialized_size_tagEmRKS4_
000000000003dd8c	ldrsb	w8, [sp, #0x37]
000000000003dd90	ldr	x9, [sp, #0x20]
000000000003dd94	cmp	w8, #0x0
000000000003dd98	csel	x23, x9, x23, lt
000000000003dd9c	cbz	x22, 0x3ddc0
000000000003dda0	add	x8, x24, #0x8
000000000003dda4	ldrsb	w9, [x24, #0x1f]
000000000003dda8	ldr	x10, [x24, #0x8]
000000000003ddac	cmp	w9, #0x0
000000000003ddb0	csel	x1, x10, x8, lt
000000000003ddb4	mov	x0, x23
000000000003ddb8	mov	x2, x22
000000000003ddbc	bl	0x575e9c ; symbol stub for: _memmove
000000000003ddc0	mov	w8, #0x2c
000000000003ddc4	strh	w8, [x23, x22]
000000000003ddc8	ldr	x8, [x20]
000000000003ddcc	ldr	x8, [x8, #0x80]
000000000003ddd0	ldr	x9, [x8, #0x8]!
000000000003ddd4	ldrb	w10, [x8, #0x17]
000000000003ddd8	sxtb	w11, w10
000000000003dddc	ldr	x12, [x8, #0x8]
000000000003dde0	cmp	w11, #0x0
000000000003dde4	csel	x1, x9, x8, lt
000000000003dde8	csel	x2, x12, x10, lt
000000000003ddec	add	x0, sp, #0x20
000000000003ddf0	bl	0x575494 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
000000000003ddf4	ldr	q0, [x0]
000000000003ddf8	ldr	x8, [x0, #0x10]
000000000003ddfc	str	x8, [sp, #0x50]
000000000003de00	str	q0, [sp, #0x40]
000000000003de04	stp	xzr, xzr, [x0, #0x8]
000000000003de08	str	xzr, [x0]
000000000003de0c	adrp	x1, 1496 ; 0x615000
000000000003de10	add	x1, x1, #0x776 ; literal pool for: ","
000000000003de14	add	x0, sp, #0x40
000000000003de18	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
000000000003de1c	ldr	q0, [x0]
000000000003de20	ldr	x8, [x0, #0x10]
000000000003de24	str	x8, [sp, #0x70]
000000000003de28	str	q0, [sp, #0x60]
000000000003de2c	stp	xzr, xzr, [x0, #0x8]
000000000003de30	str	xzr, [x0]
000000000003de34	ldrb	w8, [sp, #0x77]
000000000003de38	sxtb	w9, w8
000000000003de3c	ldp	x10, x11, [sp, #0x60]
000000000003de40	cmp	w9, #0x0
000000000003de44	add	x9, sp, #0x60
000000000003de48	csel	x1, x10, x9, lt
000000000003de4c	csel	x2, x11, x8, lt
000000000003de50	mov	x0, x19
000000000003de54	bl	0x575494 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
000000000003de58	ldrsb	w8, [sp, #0x77]
000000000003de5c	tbz	w8, #0x1f, 0x3de68
000000000003de60	ldr	x0, [sp, #0x60]
000000000003de64	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000003de68	ldrsb	w8, [sp, #0x57]
000000000003de6c	tbz	w8, #0x1f, 0x3de78
000000000003de70	ldr	x0, [sp, #0x40]
000000000003de74	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000003de78	ldrsb	w8, [sp, #0x37]
000000000003de7c	tbz	w8, #0x1f, 0x3de88
000000000003de80	ldr	x0, [sp, #0x20]
000000000003de84	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000003de88	ldr	x8, [x21]
000000000003de8c	ldr	w0, [x8, #0x78]
000000000003de90	add	x8, sp, #0x8
000000000003de94	mov	x1, #0x0
000000000003de98	bl	0x5743e4 ; symbol stub for: __ZN2cs8NumToStrEjPKc
000000000003de9c	adrp	x1, 1496 ; 0x615000
000000000003dea0	add	x1, x1, #0x8fd ; literal pool for: ":"
000000000003dea4	add	x0, sp, #0x8
000000000003dea8	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
000000000003deac	ldr	q0, [x0]
000000000003deb0	ldr	x8, [x0, #0x10]
000000000003deb4	str	x8, [sp, #0x30]
000000000003deb8	str	q0, [sp, #0x20]
000000000003debc	stp	xzr, xzr, [x0, #0x8]
000000000003dec0	str	xzr, [x0]
000000000003dec4	ldurb	w8, [x29, #-0x49]
000000000003dec8	sxtb	w9, w8
000000000003decc	ldp	x10, x11, [x29, #-0x60]
000000000003ded0	cmp	w9, #0x0
000000000003ded4	sub	x9, x29, #0x60
000000000003ded8	csel	x1, x10, x9, lt
000000000003dedc	csel	x2, x11, x8, lt
000000000003dee0	add	x0, sp, #0x20
000000000003dee4	bl	0x575494 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
000000000003dee8	ldr	q0, [x0]
000000000003deec	ldr	x8, [x0, #0x10]
000000000003def0	str	x8, [sp, #0x50]
000000000003def4	str	q0, [sp, #0x40]
000000000003def8	stp	xzr, xzr, [x0, #0x8]
000000000003defc	str	xzr, [x0]
000000000003df00	adrp	x1, 1496 ; 0x615000
000000000003df04	add	x1, x1, #0x8fb ; literal pool for: "-"
000000000003df08	add	x0, sp, #0x40
000000000003df0c	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
000000000003df10	ldr	q0, [x0]
000000000003df14	ldr	x8, [x0, #0x10]
000000000003df18	str	x8, [sp, #0x70]
000000000003df1c	str	q0, [sp, #0x60]
000000000003df20	stp	xzr, xzr, [x0, #0x8]
000000000003df24	str	xzr, [x0]
000000000003df28	ldrb	w8, [sp, #0x77]
000000000003df2c	sxtb	w9, w8
000000000003df30	ldp	x10, x11, [sp, #0x60]
000000000003df34	cmp	w9, #0x0
000000000003df38	add	x9, sp, #0x60
000000000003df3c	csel	x1, x10, x9, lt
000000000003df40	csel	x2, x11, x8, lt
000000000003df44	mov	x0, x19
000000000003df48	bl	0x575494 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
000000000003df4c	ldrsb	w8, [sp, #0x77]
000000000003df50	tbz	w8, #0x1f, 0x3df5c
000000000003df54	ldr	x0, [sp, #0x60]
000000000003df58	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000003df5c	ldrsb	w8, [sp, #0x57]
000000000003df60	tbz	w8, #0x1f, 0x3df6c
000000000003df64	ldr	x0, [sp, #0x40]
000000000003df68	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000003df6c	ldrsb	w8, [sp, #0x37]
000000000003df70	tbz	w8, #0x1f, 0x3df7c
000000000003df74	ldr	x0, [sp, #0x20]
000000000003df78	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000003df7c	ldrsb	w8, [sp, #0x1f]
000000000003df80	tbz	w8, #0x1f, 0x3df8c
000000000003df84	ldr	x0, [sp, #0x8]
000000000003df88	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000003df8c	ldr	x8, [x20]
000000000003df90	ldr	w0, [x8, #0x78]
000000000003df94	add	x8, sp, #0x20
000000000003df98	mov	x1, #0x0
000000000003df9c	bl	0x5743e4 ; symbol stub for: __ZN2cs8NumToStrEjPKc
000000000003dfa0	adrp	x1, 1496 ; 0x615000
000000000003dfa4	add	x1, x1, #0x8fd ; literal pool for: ":"
000000000003dfa8	add	x0, sp, #0x20
000000000003dfac	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
000000000003dfb0	ldr	q0, [x0]
000000000003dfb4	ldr	x8, [x0, #0x10]
000000000003dfb8	str	x8, [sp, #0x50]
000000000003dfbc	str	q0, [sp, #0x40]
000000000003dfc0	stp	xzr, xzr, [x0, #0x8]
000000000003dfc4	str	xzr, [x0]
000000000003dfc8	ldrb	w8, [sp, #0x97]
000000000003dfcc	sxtb	w9, w8
000000000003dfd0	ldp	x10, x11, [sp, #0x80]
000000000003dfd4	cmp	w9, #0x0
000000000003dfd8	add	x9, sp, #0x80
000000000003dfdc	csel	x1, x10, x9, lt
000000000003dfe0	csel	x2, x11, x8, lt
000000000003dfe4	add	x0, sp, #0x40
000000000003dfe8	bl	0x575494 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
000000000003dfec	ldr	q0, [x0]
000000000003dff0	ldr	x8, [x0, #0x10]
000000000003dff4	str	x8, [sp, #0x70]
000000000003dff8	str	q0, [sp, #0x60]
000000000003dffc	stp	xzr, xzr, [x0, #0x8]
000000000003e000	str	xzr, [x0]
000000000003e004	ldrb	w8, [sp, #0x77]
000000000003e008	sxtb	w9, w8
000000000003e00c	ldp	x10, x11, [sp, #0x60]
000000000003e010	cmp	w9, #0x0
000000000003e014	add	x9, sp, #0x60
000000000003e018	csel	x1, x10, x9, lt
000000000003e01c	csel	x2, x11, x8, lt
000000000003e020	mov	x0, x19
000000000003e024	bl	0x575494 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
000000000003e028	ldrsb	w8, [sp, #0x77]
000000000003e02c	tbz	w8, #0x1f, 0x3e038
000000000003e030	ldr	x0, [sp, #0x60]
000000000003e034	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000003e038	ldrsb	w8, [sp, #0x57]
000000000003e03c	tbz	w8, #0x1f, 0x3e048
000000000003e040	ldr	x0, [sp, #0x40]
000000000003e044	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000003e048	ldrsb	w8, [sp, #0x37]
000000000003e04c	tbz	w8, #0x1f, 0x3e058
000000000003e050	ldr	x0, [sp, #0x20]
000000000003e054	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000003e058	ldrsb	w8, [sp, #0x97]
000000000003e05c	tbz	w8, #0x1f, 0x3e068
000000000003e060	ldr	x0, [sp, #0x80]
000000000003e064	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000003e068	ldursb	w8, [x29, #-0x49]
000000000003e06c	tbz	w8, #0x1f, 0x3e078
000000000003e070	ldur	x0, [x29, #-0x60]
000000000003e074	bl	0x5759a4 ; symbol stub for: __ZdlPv
; ... (truncated 82 instructions)
```

### `SequenceWriter::RemoveCappingGroupNodes(std::__1::vector<boost::shared_ptr<SequenceWriter::Node>, std::__1::allocator<boost::shared_ptr<SequenceWriter::Node>>>&) const`

- **符号原名**：`__ZNK14SequenceWriter23RemoveCappingGroupNodesERNSt3__16vectorIN5boost10shared_ptrINS_4NodeEEENS0_9allocatorIS5_EEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：283 行

```asm
000000000003cd8c	sub	sp, sp, #0x1e0
000000000003cd90	stp	x28, x27, [sp, #0x180]
000000000003cd94	stp	x26, x25, [sp, #0x190]
000000000003cd98	stp	x24, x23, [sp, #0x1a0]
000000000003cd9c	stp	x22, x21, [sp, #0x1b0]
000000000003cda0	stp	x20, x19, [sp, #0x1c0]
000000000003cda4	stp	x29, x30, [sp, #0x1d0]
000000000003cda8	add	x29, sp, #0x1d0
000000000003cdac	ldp	x24, x8, [x1]
000000000003cdb0	cmp	x24, x8
000000000003cdb4	b.eq	0x3d140
000000000003cdb8	mov	x23, x1
000000000003cdbc	sub	x8, x29, #0x68
000000000003cdc0	add	x21, x8, #0x8
000000000003cdc4	sub	x8, x29, #0x78
000000000003cdc8	add	x20, x8, #0x8
000000000003cdcc	sub	x8, x29, #0x88
000000000003cdd0	add	x10, x8, #0x8
000000000003cdd4	add	x8, sp, #0x90
000000000003cdd8	add	x25, x8, #0x10
000000000003cddc	add	x9, sp, #0x70
000000000003cde0	add	x27, x9, #0x8
000000000003cde4	add	x9, x8, #0x98
000000000003cde8	add	x8, sp, #0x38
000000000003cdec	add	x8, x8, #0x8
000000000003cdf0	stp	x8, x9, [sp, #0x10]
000000000003cdf4	sub	x8, x29, #0xa0
000000000003cdf8	add	x8, x8, #0x8
000000000003cdfc	stp	x8, x10, [sp, #0x20]
000000000003ce00	add	x8, sp, #0x48
000000000003ce04	add	x8, x8, #0x8
000000000003ce08	str	x8, [sp, #0x8]
000000000003ce0c	mov	w26, #0x1
000000000003ce10	str	x21, [sp, #0x30]
000000000003ce14	ldp	x8, x9, [x24]
000000000003ce18	stp	x8, x9, [x29, #-0x68]
000000000003ce1c	cbz	x9, 0x3ce28
000000000003ce20	add	x9, x9, #0x8
000000000003ce24	ldadd	w26, w9, [x9]
000000000003ce28	ldp	x0, x8, [x8, #0x48]
000000000003ce2c	stp	x0, x8, [x29, #-0x78]
000000000003ce30	cbz	x8, 0x3ce3c
000000000003ce34	add	x8, x8, #0x8
000000000003ce38	ldadd	w26, w8, [x8]
000000000003ce3c	bl	0x574e28 ; symbol stub for: __ZNK18cceMonomerTemplate12IsCollectionEv
000000000003ce40	cbnz	w0, 0x3d120
000000000003ce44	ldur	x0, [x29, #-0x78]
000000000003ce48	bl	0x574e94 ; symbol stub for: __ZNK18cceMonomerTemplate19GetAttachmentPointsEv
000000000003ce4c	ldr	x8, [x0, #0x10]
000000000003ce50	cmp	x8, #0x1
000000000003ce54	b.ne	0x3d120
000000000003ce58	ldur	x8, [x29, #-0x68]
000000000003ce5c	ldr	x9, [x8, #0x28]
000000000003ce60	cmp	x9, #0x1
000000000003ce64	b.ne	0x3d120
000000000003ce68	ldr	x8, [x8, #0x18]
000000000003ce6c	ldr	x9, [x8, #0x30]
000000000003ce70	stp	xzr, x9, [x29, #-0x88]
000000000003ce74	ldr	w11, [x9, #0x8]
000000000003ce78	mov	x10, x11
000000000003ce7c	add	w12, w11, #0x1
000000000003ce80	add	x13, x9, #0x8
000000000003ce84	cas	w10, w12, [x13]
000000000003ce88	cmp	w10, w11
000000000003ce8c	mov	x11, x10
000000000003ce90	b.ne	0x3ce7c
000000000003ce94	ldr	x8, [x8, #0x28]
000000000003ce98	stur	x8, [x29, #-0x88]
000000000003ce9c	stur	wzr, [x29, #-0x8c]
000000000003cea0	ldr	x28, [x8, #0x18]
000000000003cea4	add	x22, x8, #0x20
000000000003cea8	cmp	x28, x22
000000000003ceac	b.eq	0x3cf8c
000000000003ceb0	ldr	w8, [x28, #0x20]
000000000003ceb4	str	w8, [sp, #0x90]
000000000003ceb8	ldp	x9, x8, [x28, #0x28]
000000000003cebc	stp	x9, x8, [sp, #0x98]
000000000003cec0	cbz	x8, 0x3cf08
000000000003cec4	add	x8, x8, #0xc
000000000003cec8	ldadd	w26, w8, [x8]
000000000003cecc	ldr	x8, [sp, #0xa0]
000000000003ced0	stp	xzr, x8, [sp, #0x70]
000000000003ced4	cbz	x8, 0x3cf14
000000000003ced8	ldr	w9, [x8, #0x8]
000000000003cedc	cbz	w9, 0x3cf1c
000000000003cee0	add	w10, w9, #0x1
000000000003cee4	add	x11, x8, #0x8
000000000003cee8	mov	x12, x9
000000000003ceec	cas	w12, w10, [x11]
000000000003cef0	cmp	w12, w9
000000000003cef4	mov	x9, x12
000000000003cef8	b.ne	0x3cedc
000000000003cefc	ldr	x21, [sp, #0x98]
000000000003cf00	str	x21, [sp, #0x70]
000000000003cf04	b	0x3cf24
000000000003cf08	mov	x21, #0x0
000000000003cf0c	stp	xzr, xzr, [sp, #0x70]
000000000003cf10	b	0x3cf24
000000000003cf14	mov	x21, #0x0
000000000003cf18	b	0x3cf24
000000000003cf1c	mov	x21, #0x0
000000000003cf20	str	xzr, [sp, #0x78]
000000000003cf24	ldur	x19, [x29, #-0x68]
000000000003cf28	mov	x0, x27
000000000003cf2c	bl	__ZN5boost6detail12shared_countD2Ev
000000000003cf30	cmp	x21, x19
000000000003cf34	b.eq	0x3cf7c
000000000003cf38	mov	x0, x25
000000000003cf3c	bl	__ZN5boost6detail10weak_countD2Ev
000000000003cf40	ldr	x9, [x28, #0x8]
000000000003cf44	cbz	x9, 0x3cf58
000000000003cf48	mov	x8, x9
000000000003cf4c	ldr	x9, [x9]
000000000003cf50	cbnz	x9, 0x3cf48
000000000003cf54	b	0x3cf6c
000000000003cf58	ldr	x8, [x28, #0x10]
000000000003cf5c	ldr	x9, [x8]
000000000003cf60	cmp	x9, x28
000000000003cf64	mov	x28, x8
000000000003cf68	b.ne	0x3cf58
000000000003cf6c	mov	x28, x8
000000000003cf70	cmp	x8, x22
000000000003cf74	b.ne	0x3ceb0
000000000003cf78	b	0x3cf8c
000000000003cf7c	ldr	w8, [sp, #0x90]
000000000003cf80	stur	w8, [x29, #-0x8c]
000000000003cf84	mov	x0, x25
000000000003cf88	bl	__ZN5boost6detail10weak_countD2Ev
000000000003cf8c	ldur	x8, [x29, #-0x88]
000000000003cf90	ldr	x22, [x8, #0x48]
000000000003cf94	ldur	w0, [x29, #-0x8c]
000000000003cf98	add	x8, sp, #0x58
000000000003cf9c	mov	x1, #0x0
000000000003cfa0	bl	0x5743d8 ; symbol stub for: __ZN2cs8NumToStrEiPKc
000000000003cfa4	add	x0, sp, #0x58
000000000003cfa8	mov	x1, #0x0
000000000003cfac	adrp	x2, 1497 ; 0x615000
000000000003cfb0	add	x2, x2, #0xaac ; literal pool for: "R"
000000000003cfb4	ldr	x21, [sp, #0x30]
000000000003cfb8	bl	0x5754dc ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6insertEmPKc
000000000003cfbc	ldr	q0, [x0]
000000000003cfc0	ldr	x8, [x0, #0x10]
000000000003cfc4	str	x8, [sp, #0x80]
000000000003cfc8	str	q0, [sp, #0x70]
000000000003cfcc	stp	xzr, xzr, [x0, #0x8]
000000000003cfd0	str	xzr, [x0]
000000000003cfd4	add	x8, sp, #0x90
000000000003cfd8	add	x1, sp, #0x70
000000000003cfdc	mov	x0, x22
000000000003cfe0	bl	0x574e7c ; symbol stub for: __ZNK18cceMonomerTemplate18GetAttachmentPointERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000003cfe4	sub	x8, x29, #0xa0
000000000003cfe8	add	x0, sp, #0x90
000000000003cfec	bl	0x574fd8 ; symbol stub for: __ZNK28cceMonomerTemplateAttachment12GetStructureEv
000000000003cff0	ldr	x0, [sp, #0x18]
000000000003cff4	bl	__ZN5boost6detail12shared_countD2Ev
000000000003cff8	ldrsb	w8, [sp, #0x11f]
000000000003cffc	tbz	w8, #0x1f, 0x3d008
000000000003d000	ldr	x0, [sp, #0x108]
000000000003d004	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000003d008	ldrsb	w8, [sp, #0xf7]
000000000003d00c	tbz	w8, #0x1f, 0x3d018
000000000003d010	ldr	x0, [sp, #0xe0]
000000000003d014	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000003d018	ldrsb	w8, [sp, #0xdf]
000000000003d01c	tbz	w8, #0x1f, 0x3d028
000000000003d020	ldr	x0, [sp, #0xc8]
000000000003d024	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000003d028	ldrsb	w8, [sp, #0xc7]
000000000003d02c	tbz	w8, #0x1f, 0x3d038
000000000003d030	ldr	x0, [sp, #0xb0]
000000000003d034	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000003d038	ldrsb	w8, [sp, #0xaf]
000000000003d03c	tbz	w8, #0x1f, 0x3d048
000000000003d040	ldr	x0, [sp, #0x98]
000000000003d044	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000003d048	ldrsb	w8, [sp, #0x87]
000000000003d04c	tbz	w8, #0x1f, 0x3d058
000000000003d050	ldr	x0, [sp, #0x70]
000000000003d054	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000003d058	ldrsb	w8, [sp, #0x6f]
000000000003d05c	tbz	w8, #0x1f, 0x3d068
000000000003d060	ldr	x0, [sp, #0x58]
000000000003d064	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000003d068	ldur	x0, [x29, #-0x78]
000000000003d06c	add	x8, sp, #0x48
000000000003d070	bl	0x574e1c ; symbol stub for: __ZNK18cceMonomerTemplate12GetStructureEv
000000000003d074	ldp	x9, x8, [x29, #-0xa0]
000000000003d078	stp	x9, x8, [sp, #0x38]
000000000003d07c	cbz	x8, 0x3d088
000000000003d080	add	x8, x8, #0x8
000000000003d084	ldadd	w26, w8, [x8]
000000000003d088	add	x1, sp, #0x48
000000000003d08c	add	x2, sp, #0x38
000000000003d090	bl	__ZNK14SequenceWriter18AreStructuresMatchEN5boost10shared_ptrIK11CDXDocumentEES4_
000000000003d094	mov	x22, x0
000000000003d098	ldr	x0, [sp, #0x10]
000000000003d09c	bl	__ZN5boost6detail12shared_countD2Ev
000000000003d0a0	ldr	x0, [sp, #0x8]
000000000003d0a4	bl	__ZN5boost6detail12shared_countD2Ev
000000000003d0a8	cbz	w22, 0x3d110
000000000003d0ac	add	x1, x24, #0x10
000000000003d0b0	ldr	x2, [x23, #0x8]
000000000003d0b4	add	x0, sp, #0x90
000000000003d0b8	mov	x3, x24
000000000003d0bc	bl	__ZNKSt3__111__move_loopINS_17_ClassicAlgPolicyEEclB8ue170006IPN5boost10shared_ptrIN14SequenceWriter4NodeEEES9_S9_EENS_4pairIT_T1_EESB_T0_SC_
000000000003d0c0	mov	x22, x1
000000000003d0c4	ldr	x8, [x23, #0x8]
000000000003d0c8	cmp	x8, x1
000000000003d0cc	b.eq	0x3d0e8
000000000003d0d0	sub	x19, x8, #0x10
000000000003d0d4	sub	x0, x8, #0x8
000000000003d0d8	bl	__ZN5boost6detail12shared_countD2Ev
000000000003d0dc	mov	x8, x19
000000000003d0e0	cmp	x19, x22
000000000003d0e4	b.ne	0x3d0d0
000000000003d0e8	str	x22, [x23, #0x8]
000000000003d0ec	ldur	x8, [x29, #-0x88]
000000000003d0f0	add	x0, x8, #0x18
000000000003d0f4	sub	x1, x29, #0x8c
000000000003d0f8	bl	__ZNSt3__16__treeINS_12__value_typeIiN5boost8weak_ptrIN14SequenceWriter4NodeEEEEENS_19__map_value_compareIiS7_NS_4lessIiEELb1EEENS_9allocatorIS7_EEE14__erase_uniqueIiEEmRKT_
000000000003d0fc	ldr	x0, [sp, #0x20]
000000000003d100	bl	__ZN5boost6detail12shared_countD2Ev
000000000003d104	ldr	x0, [sp, #0x28]
000000000003d108	bl	__ZN5boost6detail12shared_countD2Ev
000000000003d10c	b	0x3d124
000000000003d110	ldr	x0, [sp, #0x20]
000000000003d114	bl	__ZN5boost6detail12shared_countD2Ev
000000000003d118	ldr	x0, [sp, #0x28]
000000000003d11c	bl	__ZN5boost6detail12shared_countD2Ev
000000000003d120	add	x24, x24, #0x10
000000000003d124	mov	x0, x20
000000000003d128	bl	__ZN5boost6detail12shared_countD2Ev
000000000003d12c	mov	x0, x21
000000000003d130	bl	__ZN5boost6detail12shared_countD2Ev
000000000003d134	ldr	x8, [x23, #0x8]
000000000003d138	cmp	x24, x8
000000000003d13c	b.ne	0x3ce14
000000000003d140	ldp	x29, x30, [sp, #0x1d0]
000000000003d144	ldp	x20, x19, [sp, #0x1c0]
000000000003d148	ldp	x22, x21, [sp, #0x1b0]
000000000003d14c	ldp	x24, x23, [sp, #0x1a0]
000000000003d150	ldp	x26, x25, [sp, #0x190]
000000000003d154	ldp	x28, x27, [sp, #0x180]
000000000003d158	add	sp, sp, #0x1e0
000000000003d15c	ret
000000000003d160	b	0x3d1c4
000000000003d164	mov	x21, x0
000000000003d168	ldr	x0, [sp, #0x10]
000000000003d16c	bl	__ZN5boost6detail12shared_countD2Ev
000000000003d170	ldr	x0, [sp, #0x8]
; ... (truncated 33 instructions)
```

### `SequenceWriter::ConstructCCENode(cceGroup*, boost::shared_ptr<SequenceWriter::Node>&, int&, ccePolymerType&, std::__1::vector<boost::shared_ptr<SequenceWriter::Node>, std::__1::allocator<boost::shared_ptr<SequenceWriter::Node>>>&) const`

- **符号原名**：`__ZNK14SequenceWriter16ConstructCCENodeEP8cceGroupRN5boost10shared_ptrINS_4NodeEEERiR14ccePolymerTypeRNSt3__16vectorIS5_NSA_9allocatorIS5_EEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：266 行

```asm
000000000003b72c	sub	sp, sp, #0xb0
000000000003b730	stp	x28, x27, [sp, #0x50]
000000000003b734	stp	x26, x25, [sp, #0x60]
000000000003b738	stp	x24, x23, [sp, #0x70]
000000000003b73c	stp	x22, x21, [sp, #0x80]
000000000003b740	stp	x20, x19, [sp, #0x90]
000000000003b744	stp	x29, x30, [sp, #0xa0]
000000000003b748	add	x29, sp, #0xa0
000000000003b74c	mov	x20, x5
000000000003b750	mov	x23, x4
000000000003b754	mov	x24, x3
000000000003b758	mov	x19, x2
000000000003b75c	mov	x22, x1
000000000003b760	mov	x21, x0
000000000003b764	ldr	x8, [x2]
000000000003b768	ldr	x27, [x8, #0x80]
000000000003b76c	ldr	w9, [x3]
000000000003b770	add	w10, w9, #0x1
000000000003b774	str	w10, [x3]
000000000003b778	str	w9, [x8, #0x78]
000000000003b77c	mov	w0, #0xe8
000000000003b780	bl	0x5759bc ; symbol stub for: __Znwm
000000000003b784	mov	x25, x0
000000000003b788	mov	w26, #0x1
000000000003b78c	mov	w1, #0x1
000000000003b790	mov	w2, #0x1
000000000003b794	bl	__ZN8cceGroupC2Ebb
000000000003b798	adrp	x28, 1602 ; 0x67d000
000000000003b79c	add	x28, x28, #0x358
000000000003b7a0	add	x8, x28, #0x10
000000000003b7a4	stp	x8, xzr, [x25, #0x98]
000000000003b7a8	stp	xzr, xzr, [x25, #0xa8]
000000000003b7ac	adrp	x8, 1599 ; 0x67a000
000000000003b7b0	ldr	x8, [x8, #0xa08] ; literal pool symbol address: __ZTV10cceMonomer
000000000003b7b4	add	x8, x8, #0x10
000000000003b7b8	str	x8, [x25]
000000000003b7bc	movi.2d	v0, #0000000000000000
000000000003b7c0	stur	q0, [x25, #0xb8]
000000000003b7c4	stur	q0, [x25, #0xc8]
000000000003b7c8	str	xzr, [x25, #0xd8]
000000000003b7cc	str	w26, [x25, #0xe0]
000000000003b7d0	ldr	x8, [x19]
000000000003b7d4	ldr	x0, [x8, #0x48]
000000000003b7d8	bl	0x574f00 ; symbol stub for: __ZNK18cceMonomerTemplate9GetSymbolEv
000000000003b7dc	mov	x1, x0
000000000003b7e0	add	x0, x25, #0x8
000000000003b7e4	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
000000000003b7e8	ldr	x8, [x19]
000000000003b7ec	add	x9, sp, #0x30
000000000003b7f0	add	x26, x9, #0x8
000000000003b7f4	ldp	x9, x8, [x8, #0x48]
000000000003b7f8	stp	x9, x8, [sp, #0x30]
000000000003b7fc	cbz	x8, 0x3b80c
000000000003b800	add	x8, x8, #0x8
000000000003b804	mov	w9, #0x1
000000000003b808	ldadd	w9, w8, [x8]
000000000003b80c	add	x1, sp, #0x30
000000000003b810	mov	x0, x25
000000000003b814	bl	0x57364c ; symbol stub for: __ZN10cceMonomer18SetMonomerTemplateEN5boost10shared_ptrIK18cceMonomerTemplateEE
000000000003b818	mov	x0, x26
000000000003b81c	bl	__ZN5boost6detail12shared_countD2Ev
000000000003b820	ldr	x8, [x19]
000000000003b824	add	x1, x8, #0x60
000000000003b828	ldr	x8, [x25]
000000000003b82c	ldr	x8, [x8, #0x38]
000000000003b830	mov	x0, x25
000000000003b834	blr	x8
000000000003b838	ldr	x8, [x19]
000000000003b83c	ldrb	w9, [x8, #0x90]
000000000003b840	cbz	w9, 0x3b84c
000000000003b844	mov	w9, #0x1
000000000003b848	strb	w9, [x25, #0xe3]
000000000003b84c	ldr	w9, [x23]
000000000003b850	cmp	w9, #0x1
000000000003b854	b.ne	0x3b868
000000000003b858	ldr	x0, [x8, #0x48]
000000000003b85c	bl	0x574e64 ; symbol stub for: __ZNK18cceMonomerTemplate14GetPolymerTypeEv
000000000003b860	str	w0, [x23]
000000000003b864	ldr	x8, [x19]
000000000003b868	str	x25, [x8, #0x88]
000000000003b86c	ldr	x0, [x22, #0x68]
000000000003b870	ldr	x8, [x0]
000000000003b874	ldr	x8, [x8, #0x50]
000000000003b878	mov	x1, x25
000000000003b87c	blr	x8
000000000003b880	cbz	w0, 0x3b888
000000000003b884	str	x22, [x25, #0x20]
000000000003b888	ldr	x8, [x22, #0x60]
000000000003b88c	add	x8, x8, #0x1
000000000003b890	str	x8, [x25, #0x60]
000000000003b894	ldr	x8, [x25]
000000000003b898	ldr	x8, [x8, #0x50]
000000000003b89c	mov	x0, x25
000000000003b8a0	blr	x8
000000000003b8a4	ldp	x0, x1, [x20]
000000000003b8a8	mov	x2, x19
000000000003b8ac	bl	__ZNSt3__16removeB8ue170006INS_11__wrap_iterIPN5boost10shared_ptrIN14SequenceWriter4NodeEEEEES6_EET_S9_S9_RKT0_
000000000003b8b0	mov	x1, x0
000000000003b8b4	ldr	x2, [x20, #0x8]
000000000003b8b8	mov	x0, x20
000000000003b8bc	bl	__ZNSt3__16vectorIN5boost10shared_ptrIN14SequenceWriter4NodeEEENS_9allocatorIS5_EEE5eraseENS_11__wrap_iterIPKS5_EESC_
000000000003b8c0	add	x8, sp, #0x20
000000000003b8c4	mov	x0, x21
000000000003b8c8	mov	x1, x19
000000000003b8cc	mov	w2, #0x1
000000000003b8d0	bl	__ZNK14SequenceWriter13GetBranchNodeERKN5boost10shared_ptrINS_4NodeEEEb
000000000003b8d4	ldr	x8, [sp, #0x20]
000000000003b8d8	cbz	x8, 0x3ba08
000000000003b8dc	ldp	x10, x9, [x20]
000000000003b8e0	cmp	x10, x9
000000000003b8e4	b.eq	0x3b904
000000000003b8e8	ldr	x11, [x10]
000000000003b8ec	cmp	x11, x8
000000000003b8f0	b.eq	0x3b904
000000000003b8f4	add	x10, x10, #0x10
000000000003b8f8	cmp	x10, x9
000000000003b8fc	b.ne	0x3b8e8
000000000003b900	mov	x10, x9
000000000003b904	cmp	x10, x9
000000000003b908	b.eq	0x3b9dc
000000000003b90c	ldr	x9, [x19]
000000000003b910	str	x8, [x9, #0xb8]
000000000003b914	add	x8, sp, #0x20
000000000003b918	add	x1, x8, #0x8
000000000003b91c	add	x0, x9, #0xc0
000000000003b920	bl	__ZN5boost6detail10weak_countaSERKNS0_12shared_countE
000000000003b924	ldr	x8, [sp, #0x20]
000000000003b928	mov	x1, x19
000000000003b92c	ldr	x9, [x1], #0x8
000000000003b930	str	x9, [x8, #0x98]
000000000003b934	add	x0, x8, #0xa0
000000000003b938	bl	__ZN5boost6detail10weak_countaSERKNS0_12shared_countE
000000000003b93c	ldr	x8, [sp, #0x20]
000000000003b940	str	x27, [x8, #0x80]
000000000003b944	mov	w0, #0xb8
000000000003b948	bl	0x5759bc ; symbol stub for: __Znwm
000000000003b94c	mov	x25, x0
000000000003b950	mov	w1, #0x1
000000000003b954	mov	w2, #0x1
000000000003b958	bl	__ZN8cceGroupC2Ebb
000000000003b95c	adrp	x8, 1599 ; 0x67a000
000000000003b960	ldr	x8, [x8, #0xa60] ; literal pool symbol address: __ZTV8cceGraph
000000000003b964	add	x8, x8, #0x10
000000000003b968	str	x8, [x25]
000000000003b96c	add	x8, x28, #0x10
000000000003b970	stp	x8, xzr, [x25, #0x98]
000000000003b974	stp	xzr, xzr, [x25, #0xa8]
000000000003b978	ldr	x8, [sp, #0x20]
000000000003b97c	str	x27, [x8, #0x80]
000000000003b980	add	x2, sp, #0x20
000000000003b984	mov	x0, x21
000000000003b988	mov	x1, x25
000000000003b98c	mov	x3, x24
000000000003b990	mov	x4, x23
000000000003b994	mov	x5, x20
000000000003b998	bl	__ZNK14SequenceWriter16ConstructCCENodeEP8cceGroupRN5boost10shared_ptrINS_4NodeEEERiR14ccePolymerTypeRNSt3__16vectorIS5_NSA_9allocatorIS5_EEEE
000000000003b99c	tbnz	w0, #0x0, 0x3b978
000000000003b9a0	ldr	x0, [x22, #0x68]
000000000003b9a4	ldr	x8, [x0]
000000000003b9a8	ldr	x8, [x8, #0x50]
000000000003b9ac	mov	x1, x25
000000000003b9b0	blr	x8
000000000003b9b4	cbz	w0, 0x3b9bc
000000000003b9b8	str	x22, [x25, #0x20]
000000000003b9bc	ldr	x8, [x22, #0x60]
000000000003b9c0	add	x8, x8, #0x1
000000000003b9c4	str	x8, [x25, #0x60]
000000000003b9c8	ldr	x8, [x25]
000000000003b9cc	ldr	x8, [x8, #0x50]
000000000003b9d0	mov	x0, x25
000000000003b9d4	blr	x8
000000000003b9d8	b	0x3ba08
000000000003b9dc	add	x9, sp, #0x40
000000000003b9e0	add	x0, x9, #0x8
000000000003b9e4	add	x9, sp, #0x10
000000000003b9e8	add	x22, x9, #0x8
000000000003b9ec	stp	xzr, xzr, [sp, #0x10]
000000000003b9f0	ldr	x9, [sp, #0x28]
000000000003b9f4	stp	xzr, xzr, [sp, #0x20]
000000000003b9f8	stp	x8, x9, [sp, #0x40]
000000000003b9fc	bl	__ZN5boost6detail12shared_countD2Ev
000000000003ba00	mov	x0, x22
000000000003ba04	bl	__ZN5boost6detail12shared_countD2Ev
000000000003ba08	add	x8, sp, #0x10
000000000003ba0c	mov	x0, x21
000000000003ba10	mov	x1, x19
000000000003ba14	mov	w2, #0x1
000000000003ba18	bl	__ZNK14SequenceWriter11GetNextNodeERKN5boost10shared_ptrINS_4NodeEEEb
000000000003ba1c	ldr	x8, [sp, #0x10]
000000000003ba20	cbz	x8, 0x3bab4
000000000003ba24	ldp	x10, x9, [x20]
000000000003ba28	cmp	x10, x9
000000000003ba2c	b.eq	0x3ba4c
000000000003ba30	ldr	x11, [x10]
000000000003ba34	cmp	x11, x8
000000000003ba38	b.eq	0x3ba4c
000000000003ba3c	add	x10, x10, #0x10
000000000003ba40	cmp	x10, x9
000000000003ba44	b.ne	0x3ba30
000000000003ba48	mov	x10, x9
000000000003ba4c	cmp	x10, x9
000000000003ba50	b.eq	0x3ba88
000000000003ba54	ldr	x9, [x19]
000000000003ba58	str	x8, [x9, #0xa8]
000000000003ba5c	add	x8, sp, #0x10
000000000003ba60	add	x1, x8, #0x8
000000000003ba64	add	x0, x9, #0xb0
000000000003ba68	bl	__ZN5boost6detail10weak_countaSERKNS0_12shared_countE
000000000003ba6c	ldr	x8, [sp, #0x10]
000000000003ba70	mov	x1, x19
000000000003ba74	ldr	x9, [x1], #0x8
000000000003ba78	str	x9, [x8, #0x98]
000000000003ba7c	add	x0, x8, #0xa0
000000000003ba80	bl	__ZN5boost6detail10weak_countaSERKNS0_12shared_countE
000000000003ba84	b	0x3bab4
000000000003ba88	add	x9, sp, #0x40
000000000003ba8c	add	x0, x9, #0x8
000000000003ba90	mov	x9, sp
000000000003ba94	add	x20, x9, #0x8
000000000003ba98	stp	xzr, xzr, [sp]
000000000003ba9c	ldr	x9, [sp, #0x18]
000000000003baa0	stp	xzr, xzr, [sp, #0x10]
000000000003baa4	stp	x8, x9, [sp, #0x40]
000000000003baa8	bl	__ZN5boost6detail12shared_countD2Ev
000000000003baac	mov	x0, x20
000000000003bab0	bl	__ZN5boost6detail12shared_countD2Ev
000000000003bab4	add	x20, sp, #0x10
000000000003bab8	add	x1, sp, #0x10
000000000003babc	mov	x0, x19
000000000003bac0	bl	__ZN5boost10shared_ptrIN14SequenceWriter4NodeEEaSERKS3_
000000000003bac4	ldr	x8, [x19]
000000000003bac8	cmp	x8, #0x0
000000000003bacc	cset	w19, ne
000000000003bad0	add	x0, x20, #0x8
000000000003bad4	bl	__ZN5boost6detail12shared_countD2Ev
000000000003bad8	add	x8, sp, #0x20
000000000003badc	add	x0, x8, #0x8
000000000003bae0	bl	__ZN5boost6detail12shared_countD2Ev
000000000003bae4	mov	x0, x19
000000000003bae8	ldp	x29, x30, [sp, #0xa0]
000000000003baec	ldp	x20, x19, [sp, #0x90]
000000000003baf0	ldp	x22, x21, [sp, #0x80]
000000000003baf4	ldp	x24, x23, [sp, #0x70]
000000000003baf8	ldp	x26, x25, [sp, #0x60]
000000000003bafc	ldp	x28, x27, [sp, #0x50]
000000000003bb00	add	sp, sp, #0xb0
000000000003bb04	ret
000000000003bb08	mov	x19, x0
000000000003bb0c	mov	x0, x25
000000000003bb10	bl	0x5759a4 ; symbol stub for: __ZdlPv
; ... (truncated 16 instructions)
```

### `SequenceWriter::IsSpecialConnection(boost::shared_ptr<SequenceWriter::Node>, boost::shared_ptr<SequenceWriter::Node>, int, int) const`

- **符号原名**：`__ZNK14SequenceWriter19IsSpecialConnectionEN5boost10shared_ptrINS_4NodeEEES3_ii`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：137 行

```asm
000000000003da6c	sub	sp, sp, #0x50
000000000003da70	stp	x24, x23, [sp, #0x10]
000000000003da74	stp	x22, x21, [sp, #0x20]
000000000003da78	stp	x20, x19, [sp, #0x30]
000000000003da7c	stp	x29, x30, [sp, #0x40]
000000000003da80	add	x29, sp, #0x40
000000000003da84	mov	x19, x4
000000000003da88	mov	x20, x3
000000000003da8c	mov	x22, x2
000000000003da90	mov	x21, x1
000000000003da94	ldr	x8, [x1]
000000000003da98	ldr	x9, [x8, #0xb0]
000000000003da9c	mov	x10, sp
000000000003daa0	add	x0, x10, #0x8
000000000003daa4	stp	xzr, x9, [sp]
000000000003daa8	cbz	x9, 0x3dadc
000000000003daac	ldr	w10, [x9, #0x8]
000000000003dab0	cbz	w10, 0x3dae4
000000000003dab4	add	w11, w10, #0x1
000000000003dab8	add	x12, x9, #0x8
000000000003dabc	mov	x13, x10
000000000003dac0	cas	w13, w11, [x12]
000000000003dac4	cmp	w13, w10
000000000003dac8	mov	x10, x13
000000000003dacc	b.ne	0x3dab0
000000000003dad0	ldr	x23, [x8, #0xa8]
000000000003dad4	str	x23, [sp]
000000000003dad8	b	0x3daec
000000000003dadc	mov	x23, #0x0
000000000003dae0	b	0x3daec
000000000003dae4	mov	x23, #0x0
000000000003dae8	str	xzr, [sp, #0x8]
000000000003daec	ldr	x24, [x22]
000000000003daf0	bl	__ZN5boost6detail12shared_countD2Ev
000000000003daf4	cmp	x23, x24
000000000003daf8	b.eq	0x3db44
000000000003dafc	ldr	x8, [x21]
000000000003db00	mov	x9, sp
000000000003db04	add	x0, x9, #0x8
000000000003db08	ldr	x9, [x8, #0xc0]
000000000003db0c	stp	xzr, x9, [sp]
000000000003db10	cbz	x9, 0x3db50
000000000003db14	ldr	w10, [x9, #0x8]
000000000003db18	cbz	w10, 0x3db58
000000000003db1c	add	w11, w10, #0x1
000000000003db20	add	x12, x9, #0x8
000000000003db24	mov	x13, x10
000000000003db28	cas	w13, w11, [x12]
000000000003db2c	cmp	w13, w10
000000000003db30	mov	x10, x13
000000000003db34	b.ne	0x3db18
000000000003db38	ldr	x23, [x8, #0xb8]
000000000003db3c	str	x23, [sp]
000000000003db40	b	0x3db60
000000000003db44	cmp	w20, #0x2
000000000003db48	b.eq	0x3dbc0
000000000003db4c	b	0x3dc74
000000000003db50	mov	x23, #0x0
000000000003db54	b	0x3db60
000000000003db58	mov	x23, #0x0
000000000003db5c	str	xzr, [sp, #0x8]
000000000003db60	ldr	x24, [x22]
000000000003db64	bl	__ZN5boost6detail12shared_countD2Ev
000000000003db68	cmp	x23, x24
000000000003db6c	b.eq	0x3dbb8
000000000003db70	ldr	x8, [x22]
000000000003db74	mov	x9, sp
000000000003db78	add	x0, x9, #0x8
000000000003db7c	ldr	x9, [x8, #0xb0]
000000000003db80	stp	xzr, x9, [sp]
000000000003db84	cbz	x9, 0x3dbd0
000000000003db88	ldr	w10, [x9, #0x8]
000000000003db8c	cbz	w10, 0x3dbd8
000000000003db90	add	w11, w10, #0x1
000000000003db94	add	x12, x9, #0x8
000000000003db98	mov	x13, x10
000000000003db9c	cas	w13, w11, [x12]
000000000003dba0	cmp	w13, w10
000000000003dba4	mov	x10, x13
000000000003dba8	b.ne	0x3db8c
000000000003dbac	ldr	x23, [x8, #0xa8]
000000000003dbb0	str	x23, [sp]
000000000003dbb4	b	0x3dbe0
000000000003dbb8	cmp	w20, #0x3
000000000003dbbc	b.ne	0x3dc74
000000000003dbc0	cmp	w19, #0x1
000000000003dbc4	b.ne	0x3dc74
000000000003dbc8	mov	w0, #0x0
000000000003dbcc	b	0x3dc78
000000000003dbd0	mov	x23, #0x0
000000000003dbd4	b	0x3dbe0
000000000003dbd8	mov	x23, #0x0
000000000003dbdc	str	xzr, [sp, #0x8]
000000000003dbe0	ldr	x24, [x21]
000000000003dbe4	bl	__ZN5boost6detail12shared_countD2Ev
000000000003dbe8	cmp	x23, x24
000000000003dbec	b.eq	0x3dc38
000000000003dbf0	ldr	x8, [x22]
000000000003dbf4	mov	x9, sp
000000000003dbf8	add	x0, x9, #0x8
000000000003dbfc	ldr	x9, [x8, #0xc0]
000000000003dc00	stp	xzr, x9, [sp]
000000000003dc04	cbz	x9, 0x3dc4c
000000000003dc08	ldr	w10, [x9, #0x8]
000000000003dc0c	cbz	w10, 0x3dc54
000000000003dc10	add	w11, w10, #0x1
000000000003dc14	add	x12, x9, #0x8
000000000003dc18	mov	x13, x10
000000000003dc1c	cas	w13, w11, [x12]
000000000003dc20	cmp	w13, w10
000000000003dc24	mov	x10, x13
000000000003dc28	b.ne	0x3dc0c
000000000003dc2c	ldr	x22, [x8, #0xb8]
000000000003dc30	str	x22, [sp]
000000000003dc34	b	0x3dc5c
000000000003dc38	cmp	w20, #0x1
000000000003dc3c	b.ne	0x3dc74
000000000003dc40	cmp	w19, #0x2
000000000003dc44	b.eq	0x3dbc8
000000000003dc48	b	0x3dc74
000000000003dc4c	mov	x22, #0x0
000000000003dc50	b	0x3dc5c
000000000003dc54	mov	x22, #0x0
000000000003dc58	str	xzr, [sp, #0x8]
000000000003dc5c	ldr	x21, [x21]
000000000003dc60	bl	__ZN5boost6detail12shared_countD2Ev
000000000003dc64	cmp	x22, x21
000000000003dc68	ccmp	w20, #0x1, #0x0, eq
000000000003dc6c	ccmp	w19, #0x3, #0x0, eq
000000000003dc70	b.eq	0x3dbc8
000000000003dc74	mov	w0, #0x1
000000000003dc78	ldp	x29, x30, [sp, #0x40]
000000000003dc7c	ldp	x20, x19, [sp, #0x30]
000000000003dc80	ldp	x22, x21, [sp, #0x20]
000000000003dc84	ldp	x24, x23, [sp, #0x10]
000000000003dc88	add	sp, sp, #0x50
000000000003dc8c	ret
```

### `SequenceWriter::GetPreviousNode(boost::shared_ptr<SequenceWriter::Node> const&, bool) const`

- **符号原名**：`__ZNK14SequenceWriter15GetPreviousNodeERKN5boost10shared_ptrINS_4NodeEEEb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：130 行

```asm
000000000003a7fc	sub	sp, sp, #0x70
000000000003a800	stp	x26, x25, [sp, #0x20]
000000000003a804	stp	x24, x23, [sp, #0x30]
000000000003a808	stp	x22, x21, [sp, #0x40]
000000000003a80c	stp	x20, x19, [sp, #0x50]
000000000003a810	stp	x29, x30, [sp, #0x60]
000000000003a814	add	x29, sp, #0x60
000000000003a818	mov	x19, x8
000000000003a81c	ldr	x8, [x1]
000000000003a820	mov	x9, x8
000000000003a824	ldr	x10, [x9, #0x20]!
000000000003a828	cbz	x10, 0x3a924
000000000003a82c	mov	x23, x2
000000000003a830	mov	x20, x1
000000000003a834	mov	x21, x0
000000000003a838	mov	x24, x9
000000000003a83c	ldr	w11, [x10, #0x20]
000000000003a840	add	x12, x10, #0x8
000000000003a844	cmp	w11, #0x1
000000000003a848	csel	x11, x12, x10, lt
000000000003a84c	csel	x24, x24, x10, lt
000000000003a850	ldr	x10, [x11]
000000000003a854	cbnz	x10, 0x3a83c
000000000003a858	cmp	x24, x9
000000000003a85c	b.eq	0x3a924
000000000003a860	ldr	w9, [x24, #0x20]
000000000003a864	cmp	w9, #0x1
000000000003a868	b.gt	0x3a924
000000000003a86c	ldr	x0, [x8, #0x48]
000000000003a870	bl	0x574e64 ; symbol stub for: __ZNK18cceMonomerTemplate14GetPolymerTypeEv
000000000003a874	mvn	w25, w0
000000000003a878	ldrb	w8, [x21]
000000000003a87c	cbz	w8, 0x3a888
000000000003a880	mov	w8, #-0x3
000000000003a884	b	0x3a8ac
000000000003a888	ldr	x8, [x20]
000000000003a88c	ldr	x0, [x8, #0x48]
000000000003a890	bl	0x574e64 ; symbol stub for: __ZNK18cceMonomerTemplate14GetPolymerTypeEv
000000000003a894	mov	w8, #-0xe
000000000003a898	and	w8, w25, w8
000000000003a89c	cmp	w0, #0x1
000000000003a8a0	csel	w8, w8, w25, eq
000000000003a8a4	and	w25, w8, #0xfffffffe
000000000003a8a8	mov	w8, #-0x4
000000000003a8ac	ldrb	w9, [x21, #0x2]
000000000003a8b0	cmp	w9, #0x0
000000000003a8b4	csel	w26, w8, wzr, eq
000000000003a8b8	str	xzr, [x19]
000000000003a8bc	ldr	x8, [x24, #0x30]
000000000003a8c0	mov	x22, x19
000000000003a8c4	str	x8, [x22, #0x8]!
000000000003a8c8	cbz	x8, 0x3a8fc
000000000003a8cc	ldr	w9, [x8, #0x8]
000000000003a8d0	cbz	w9, 0x3a904
000000000003a8d4	add	w10, w9, #0x1
000000000003a8d8	add	x11, x8, #0x8
000000000003a8dc	mov	x12, x9
000000000003a8e0	cas	w12, w10, [x11]
000000000003a8e4	cmp	w12, w9
000000000003a8e8	mov	x9, x12
000000000003a8ec	b.ne	0x3a8d0
000000000003a8f0	ldr	x24, [x24, #0x28]
000000000003a8f4	str	x24, [x19]
000000000003a8f8	b	0x3a90c
000000000003a8fc	mov	x24, #0x0
000000000003a900	b	0x3a90c
000000000003a904	str	xzr, [x19, #0x8]
000000000003a908	ldr	x24, [x19]
000000000003a90c	ldr	x0, [x24, #0x48]
000000000003a910	bl	0x574e64 ; symbol stub for: __ZNK18cceMonomerTemplate14GetPolymerTypeEv
000000000003a914	tst	w0, w25
000000000003a918	b.eq	0x3a944
000000000003a91c	mov	x0, x22
000000000003a920	bl	__ZN5boost6detail12shared_countD2Ev
000000000003a924	stp	xzr, xzr, [x19]
000000000003a928	ldp	x29, x30, [sp, #0x60]
000000000003a92c	ldp	x20, x19, [sp, #0x50]
000000000003a930	ldp	x22, x21, [sp, #0x40]
000000000003a934	ldp	x24, x23, [sp, #0x30]
000000000003a938	ldp	x26, x25, [sp, #0x20]
000000000003a93c	add	sp, sp, #0x70
000000000003a940	ret
000000000003a944	ldr	x0, [x24, #0x48]
000000000003a948	bl	0x574e58 ; symbol stub for: __ZNK18cceMonomerTemplate14GetMonomerTypeEv
000000000003a94c	and	w8, w0, w26
000000000003a950	cmp	w8, #0x0
000000000003a954	ccmp	w23, #0x0, #0x4, eq
000000000003a958	b.ne	0x3a964
000000000003a95c	cbnz	w8, 0x3a91c
000000000003a960	b	0x3a928
000000000003a964	add	x8, sp, #0x10
000000000003a968	mov	x0, x21
000000000003a96c	mov	x1, x19
000000000003a970	mov	w2, #0x0
000000000003a974	bl	__ZNK14SequenceWriter11GetNextNodeERKN5boost10shared_ptrINS_4NodeEEEb
000000000003a978	ldr	x8, [sp, #0x10]
000000000003a97c	ldr	x9, [x20]
000000000003a980	cmp	x8, x9
000000000003a984	b.eq	0x3a9c8
000000000003a988	mov	x23, sp
000000000003a98c	mov	x8, sp
000000000003a990	mov	x0, x21
000000000003a994	mov	x1, x19
000000000003a998	mov	w2, #0x0
000000000003a99c	bl	__ZNK14SequenceWriter13GetBranchNodeERKN5boost10shared_ptrINS_4NodeEEEb
000000000003a9a0	ldr	x21, [sp]
000000000003a9a4	ldr	x20, [x20]
000000000003a9a8	add	x0, x23, #0x8
000000000003a9ac	bl	__ZN5boost6detail12shared_countD2Ev
000000000003a9b0	add	x8, sp, #0x10
000000000003a9b4	add	x0, x8, #0x8
000000000003a9b8	bl	__ZN5boost6detail12shared_countD2Ev
000000000003a9bc	cmp	x21, x20
000000000003a9c0	b.ne	0x3a91c
000000000003a9c4	b	0x3a928
000000000003a9c8	add	x8, sp, #0x10
000000000003a9cc	add	x0, x8, #0x8
000000000003a9d0	bl	__ZN5boost6detail12shared_countD2Ev
000000000003a9d4	b	0x3a928
000000000003a9d8	mov	x19, x0
000000000003a9dc	add	x8, sp, #0x10
000000000003a9e0	add	x0, x8, #0x8
000000000003a9e4	bl	__ZN5boost6detail12shared_countD2Ev
000000000003a9e8	b	0x3a9f4
000000000003a9ec	b	0x3a9f0
000000000003a9f0	mov	x19, x0
000000000003a9f4	mov	x0, x22
000000000003a9f8	bl	__ZN5boost6detail12shared_countD2Ev
000000000003a9fc	mov	x0, x19
000000000003aa00	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `SequenceWriter::TranslateExpandedResidueToNode(CDAtom&, CDObjectSet<CDObject>&) const`

- **符号原名**：`__ZNK14SequenceWriter30TranslateExpandedResidueToNodeER6CDAtomR11CDObjectSetI8CDObjectE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：122 行

```asm
000000000003bf04	sub	sp, sp, #0xb0
000000000003bf08	stp	x24, x23, [sp, #0x70]
000000000003bf0c	stp	x22, x21, [sp, #0x80]
000000000003bf10	stp	x20, x19, [sp, #0x90]
000000000003bf14	stp	x29, x30, [sp, #0xa0]
000000000003bf18	add	x29, sp, #0xa0
000000000003bf1c	mov	x21, x2
000000000003bf20	mov	x22, x1
000000000003bf24	mov	x20, x0
000000000003bf28	mov	x19, x8
000000000003bf2c	stp	xzr, xzr, [x8]
000000000003bf30	mov	x0, x1
000000000003bf34	bl	__ZNK6CDAtom18GetExpandedResidueEv
000000000003bf38	add	x8, x0, #0x10
000000000003bf3c	cmp	x8, x21
000000000003bf40	b.eq	0x3bf54
000000000003bf44	ldr	x1, [x0, #0x10]
000000000003bf48	add	x2, x0, #0x18
000000000003bf4c	mov	x0, x21
000000000003bf50	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE14__assign_multiINS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEEEvT_SF_
000000000003bf54	add	x0, sp, #0x48
000000000003bf58	mov	x1, x21
000000000003bf5c	bl	__ZNSt3__13setIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEEC2B8ue170006ERKS7_
000000000003bf60	ldr	x23, [sp, #0x58]
000000000003bf64	ldr	x0, [x20, #0x8]
000000000003bf68	ldr	x8, [x0]
000000000003bf6c	ldr	x8, [x8, #0x10]
000000000003bf70	blr	x8
000000000003bf74	mov	x1, x0
000000000003bf78	add	x0, sp, #0x48
000000000003bf7c	bl	0x573664 ; symbol stub for: __ZN11CDObjectSetI8CDObjectE12IntersectionEPKS1_
000000000003bf80	ldp	x1, x24, [sp, #0x50]
000000000003bf84	add	x0, sp, #0x48
000000000003bf88	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000003bf8c	cmp	x23, x24
000000000003bf90	b.ne	0x3c010
000000000003bf94	ldr	x0, [x20, #0x8]
000000000003bf98	ldr	x8, [x0]
000000000003bf9c	ldr	x8, [x8, #0x10]
000000000003bfa0	blr	x8
000000000003bfa4	mov	x1, x0
000000000003bfa8	mov	x0, x21
000000000003bfac	bl	0x573664 ; symbol stub for: __ZN11CDObjectSetI8CDObjectE12IntersectionEPKS1_
000000000003bfb0	add	x0, x20, #0x10
000000000003bfb4	add	x8, sp, #0x18
000000000003bfb8	mov	x1, x21
000000000003bfbc	bl	__ZNK19HELMCDModelAnalysis30AnalyseExternalConnectionBondsERK11CDObjectSetI8CDObjectE
000000000003bfc0	add	x21, sp, #0x8
000000000003bfc4	add	x8, sp, #0x8
000000000003bfc8	add	x2, sp, #0x18
000000000003bfcc	mov	x0, x20
000000000003bfd0	mov	x1, x22
000000000003bfd4	bl	__ZNK14SequenceWriter10CreateNodeERK6CDAtomRKNSt3__13mapIiNS3_4pairIP6CDBondPS0_EENS3_4lessIiEENS3_9allocatorINS5_IKiS9_EEEEEE
000000000003bfd8	sub	x8, x29, #0x40
000000000003bfdc	add	x0, x8, #0x8
000000000003bfe0	add	x20, x21, #0x8
000000000003bfe4	ldp	x8, x9, [sp, #0x8]
000000000003bfe8	stp	xzr, xzr, [sp, #0x8]
000000000003bfec	stp	xzr, xzr, [x29, #-0x40]
000000000003bff0	stp	x8, x9, [x19]
000000000003bff4	bl	__ZN5boost6detail12shared_countD2Ev
000000000003bff8	mov	x0, x20
000000000003bffc	bl	__ZN5boost6detail12shared_countD2Ev
000000000003c000	ldr	x1, [sp, #0x20]
000000000003c004	add	x0, sp, #0x18
000000000003c008	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_4pairIP6CDBondP6CDAtomEEEENS_19__map_value_compareIiS8_NS_4lessIiEELb1EEENS_9allocatorIS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
000000000003c00c	b	0x3c080
000000000003c010	ldr	x0, [x20, #0x8]
000000000003c014	ldr	x8, [x0]
000000000003c018	ldr	x8, [x8, #0x10]
000000000003c01c	blr	x8
000000000003c020	mov	x1, x0
000000000003c024	mov	x0, x21
000000000003c028	bl	0x573664 ; symbol stub for: __ZN11CDObjectSetI8CDObjectE12IntersectionEPKS1_
000000000003c02c	add	x0, sp, #0x30
000000000003c030	mov	x1, x21
000000000003c034	bl	__ZNSt3__13setIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEEC2B8ue170006ERKS7_
000000000003c038	sub	x21, x29, #0x40
000000000003c03c	sub	x8, x29, #0x40
000000000003c040	add	x1, sp, #0x30
000000000003c044	mov	x0, x20
000000000003c048	bl	__ZNK14SequenceWriter23TranslateMoleculeToNodeE11CDObjectSetI8CDObjectE
000000000003c04c	add	x8, sp, #0x18
000000000003c050	add	x0, x8, #0x8
000000000003c054	add	x20, x21, #0x8
000000000003c058	ldp	x8, x9, [x29, #-0x40]
000000000003c05c	stp	xzr, xzr, [x29, #-0x40]
000000000003c060	stp	xzr, xzr, [sp, #0x18]
000000000003c064	stp	x8, x9, [x19]
000000000003c068	bl	__ZN5boost6detail12shared_countD2Ev
000000000003c06c	mov	x0, x20
000000000003c070	bl	__ZN5boost6detail12shared_countD2Ev
000000000003c074	ldr	x1, [sp, #0x38]
000000000003c078	add	x0, sp, #0x30
000000000003c07c	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000003c080	ldp	x29, x30, [sp, #0xa0]
000000000003c084	ldp	x20, x19, [sp, #0x90]
000000000003c088	ldp	x22, x21, [sp, #0x80]
000000000003c08c	ldp	x24, x23, [sp, #0x70]
000000000003c090	add	sp, sp, #0xb0
000000000003c094	ret
000000000003c098	mov	x20, x0
000000000003c09c	ldr	x1, [sp, #0x38]
000000000003c0a0	add	x0, sp, #0x30
000000000003c0a4	b	0x3c0d0
000000000003c0a8	b	0x3c0d8
000000000003c0ac	mov	x20, x0
000000000003c0b0	ldr	x1, [sp, #0x20]
000000000003c0b4	add	x0, sp, #0x18
000000000003c0b8	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_4pairIP6CDBondP6CDAtomEEEENS_19__map_value_compareIiS8_NS_4lessIiEELb1EEENS_9allocatorIS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
000000000003c0bc	b	0x3c0dc
000000000003c0c0	b	0x3c0d8
000000000003c0c4	mov	x20, x0
000000000003c0c8	ldr	x1, [sp, #0x50]
000000000003c0cc	add	x0, sp, #0x48
000000000003c0d0	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000003c0d4	b	0x3c0dc
000000000003c0d8	mov	x20, x0
000000000003c0dc	add	x0, x19, #0x8
000000000003c0e0	bl	__ZN5boost6detail12shared_countD2Ev
000000000003c0e4	mov	x0, x20
000000000003c0e8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `SequenceWriter::GetNextNode(boost::shared_ptr<SequenceWriter::Node> const&, bool) const`

- **符号原名**：`__ZNK14SequenceWriter11GetNextNodeERKN5boost10shared_ptrINS_4NodeEEEb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：109 行

```asm
000000000003aa04	sub	sp, sp, #0x60
000000000003aa08	stp	x26, x25, [sp, #0x10]
000000000003aa0c	stp	x24, x23, [sp, #0x20]
000000000003aa10	stp	x22, x21, [sp, #0x30]
000000000003aa14	stp	x20, x19, [sp, #0x40]
000000000003aa18	stp	x29, x30, [sp, #0x50]
000000000003aa1c	add	x29, sp, #0x50
000000000003aa20	mov	x19, x8
000000000003aa24	ldr	x8, [x1]
000000000003aa28	mov	x9, x8
000000000003aa2c	ldr	x10, [x9, #0x20]!
000000000003aa30	cbz	x10, 0x3ab2c
000000000003aa34	mov	x22, x2
000000000003aa38	mov	x20, x1
000000000003aa3c	mov	x21, x0
000000000003aa40	mov	x24, x9
000000000003aa44	ldr	w11, [x10, #0x20]
000000000003aa48	add	x12, x10, #0x8
000000000003aa4c	cmp	w11, #0x2
000000000003aa50	csel	x11, x12, x10, lt
000000000003aa54	csel	x24, x24, x10, lt
000000000003aa58	ldr	x10, [x11]
000000000003aa5c	cbnz	x10, 0x3aa44
000000000003aa60	cmp	x24, x9
000000000003aa64	b.eq	0x3ab2c
000000000003aa68	ldr	w9, [x24, #0x20]
000000000003aa6c	cmp	w9, #0x2
000000000003aa70	b.gt	0x3ab2c
000000000003aa74	ldr	x0, [x8, #0x48]
000000000003aa78	bl	0x574e64 ; symbol stub for: __ZNK18cceMonomerTemplate14GetPolymerTypeEv
000000000003aa7c	mvn	w25, w0
000000000003aa80	ldrb	w8, [x21]
000000000003aa84	cbz	w8, 0x3aa90
000000000003aa88	mov	w8, #-0x3
000000000003aa8c	b	0x3aab4
000000000003aa90	ldr	x8, [x20]
000000000003aa94	ldr	x0, [x8, #0x48]
000000000003aa98	bl	0x574e64 ; symbol stub for: __ZNK18cceMonomerTemplate14GetPolymerTypeEv
000000000003aa9c	mov	w8, #-0xe
000000000003aaa0	and	w8, w25, w8
000000000003aaa4	cmp	w0, #0x1
000000000003aaa8	csel	w8, w8, w25, eq
000000000003aaac	and	w25, w8, #0xfffffffe
000000000003aab0	mov	w8, #-0x4
000000000003aab4	ldrb	w9, [x21, #0x2]
000000000003aab8	cmp	w9, #0x0
000000000003aabc	csel	w26, w8, wzr, eq
000000000003aac0	str	xzr, [x19]
000000000003aac4	ldr	x8, [x24, #0x30]
000000000003aac8	mov	x23, x19
000000000003aacc	str	x8, [x23, #0x8]!
000000000003aad0	cbz	x8, 0x3ab04
000000000003aad4	ldr	w9, [x8, #0x8]
000000000003aad8	cbz	w9, 0x3ab0c
000000000003aadc	add	w10, w9, #0x1
000000000003aae0	add	x11, x8, #0x8
000000000003aae4	mov	x12, x9
000000000003aae8	cas	w12, w10, [x11]
000000000003aaec	cmp	w12, w9
000000000003aaf0	mov	x9, x12
000000000003aaf4	b.ne	0x3aad8
000000000003aaf8	ldr	x24, [x24, #0x28]
000000000003aafc	str	x24, [x19]
000000000003ab00	b	0x3ab14
000000000003ab04	mov	x24, #0x0
000000000003ab08	b	0x3ab14
000000000003ab0c	str	xzr, [x19, #0x8]
000000000003ab10	ldr	x24, [x19]
000000000003ab14	ldr	x0, [x24, #0x48]
000000000003ab18	bl	0x574e64 ; symbol stub for: __ZNK18cceMonomerTemplate14GetPolymerTypeEv
000000000003ab1c	tst	w0, w25
000000000003ab20	b.eq	0x3ab4c
000000000003ab24	mov	x0, x23
000000000003ab28	bl	__ZN5boost6detail12shared_countD2Ev
000000000003ab2c	stp	xzr, xzr, [x19]
000000000003ab30	ldp	x29, x30, [sp, #0x50]
000000000003ab34	ldp	x20, x19, [sp, #0x40]
000000000003ab38	ldp	x22, x21, [sp, #0x30]
000000000003ab3c	ldp	x24, x23, [sp, #0x20]
000000000003ab40	ldp	x26, x25, [sp, #0x10]
000000000003ab44	add	sp, sp, #0x60
000000000003ab48	ret
000000000003ab4c	ldr	x0, [x24, #0x48]
000000000003ab50	bl	0x574e58 ; symbol stub for: __ZNK18cceMonomerTemplate14GetMonomerTypeEv
000000000003ab54	and	w8, w0, w26
000000000003ab58	cmp	w8, #0x0
000000000003ab5c	ccmp	w22, #0x0, #0x4, eq
000000000003ab60	b.ne	0x3ab6c
000000000003ab64	cbnz	w8, 0x3ab24
000000000003ab68	b	0x3ab30
000000000003ab6c	mov	x22, sp
000000000003ab70	mov	x8, sp
000000000003ab74	mov	x0, x21
000000000003ab78	mov	x1, x19
000000000003ab7c	mov	w2, #0x0
000000000003ab80	bl	__ZNK14SequenceWriter15GetPreviousNodeERKN5boost10shared_ptrINS_4NodeEEEb
000000000003ab84	ldr	x21, [sp]
000000000003ab88	ldr	x20, [x20]
000000000003ab8c	add	x0, x22, #0x8
000000000003ab90	bl	__ZN5boost6detail12shared_countD2Ev
000000000003ab94	cmp	x21, x20
000000000003ab98	b.ne	0x3ab24
000000000003ab9c	b	0x3ab30
000000000003aba0	b	0x3aba4
000000000003aba4	mov	x19, x0
000000000003aba8	mov	x0, x23
000000000003abac	bl	__ZN5boost6detail12shared_countD2Ev
000000000003abb0	mov	x0, x19
000000000003abb4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `SequenceWriter::GetBranchNode(boost::shared_ptr<SequenceWriter::Node> const&, bool) const`

- **符号原名**：`__ZNK14SequenceWriter13GetBranchNodeERKN5boost10shared_ptrINS_4NodeEEEb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：109 行

```asm
000000000003abb8	sub	sp, sp, #0x60
000000000003abbc	stp	x26, x25, [sp, #0x10]
000000000003abc0	stp	x24, x23, [sp, #0x20]
000000000003abc4	stp	x22, x21, [sp, #0x30]
000000000003abc8	stp	x20, x19, [sp, #0x40]
000000000003abcc	stp	x29, x30, [sp, #0x50]
000000000003abd0	add	x29, sp, #0x50
000000000003abd4	mov	x19, x8
000000000003abd8	ldr	x8, [x1]
000000000003abdc	mov	x9, x8
000000000003abe0	ldr	x10, [x9, #0x20]!
000000000003abe4	cbz	x10, 0x3ace0
000000000003abe8	mov	x22, x2
000000000003abec	mov	x20, x1
000000000003abf0	mov	x21, x0
000000000003abf4	mov	x24, x9
000000000003abf8	ldr	w11, [x10, #0x20]
000000000003abfc	add	x12, x10, #0x8
000000000003ac00	cmp	w11, #0x3
000000000003ac04	csel	x11, x12, x10, lt
000000000003ac08	csel	x24, x24, x10, lt
000000000003ac0c	ldr	x10, [x11]
000000000003ac10	cbnz	x10, 0x3abf8
000000000003ac14	cmp	x24, x9
000000000003ac18	b.eq	0x3ace0
000000000003ac1c	ldr	w9, [x24, #0x20]
000000000003ac20	cmp	w9, #0x3
000000000003ac24	b.gt	0x3ace0
000000000003ac28	ldr	x0, [x8, #0x48]
000000000003ac2c	bl	0x574e64 ; symbol stub for: __ZNK18cceMonomerTemplate14GetPolymerTypeEv
000000000003ac30	mvn	w25, w0
000000000003ac34	ldrb	w8, [x21]
000000000003ac38	cbz	w8, 0x3ac44
000000000003ac3c	mov	w8, #-0x5
000000000003ac40	b	0x3ac68
000000000003ac44	ldr	x8, [x20]
000000000003ac48	ldr	x0, [x8, #0x48]
000000000003ac4c	bl	0x574e64 ; symbol stub for: __ZNK18cceMonomerTemplate14GetPolymerTypeEv
000000000003ac50	mov	w8, #-0xe
000000000003ac54	and	w8, w25, w8
000000000003ac58	cmp	w0, #0x1
000000000003ac5c	csel	w8, w8, w25, eq
000000000003ac60	and	w25, w8, #0xfffffffe
000000000003ac64	mov	w8, #-0x6
000000000003ac68	ldrb	w9, [x21, #0x2]
000000000003ac6c	cmp	w9, #0x0
000000000003ac70	csel	w26, w8, wzr, eq
000000000003ac74	str	xzr, [x19]
000000000003ac78	ldr	x8, [x24, #0x30]
000000000003ac7c	mov	x23, x19
000000000003ac80	str	x8, [x23, #0x8]!
000000000003ac84	cbz	x8, 0x3acb8
000000000003ac88	ldr	w9, [x8, #0x8]
000000000003ac8c	cbz	w9, 0x3acc0
000000000003ac90	add	w10, w9, #0x1
000000000003ac94	add	x11, x8, #0x8
000000000003ac98	mov	x12, x9
000000000003ac9c	cas	w12, w10, [x11]
000000000003aca0	cmp	w12, w9
000000000003aca4	mov	x9, x12
000000000003aca8	b.ne	0x3ac8c
000000000003acac	ldr	x24, [x24, #0x28]
000000000003acb0	str	x24, [x19]
000000000003acb4	b	0x3acc8
000000000003acb8	mov	x24, #0x0
000000000003acbc	b	0x3acc8
000000000003acc0	str	xzr, [x19, #0x8]
000000000003acc4	ldr	x24, [x19]
000000000003acc8	ldr	x0, [x24, #0x48]
000000000003accc	bl	0x574e64 ; symbol stub for: __ZNK18cceMonomerTemplate14GetPolymerTypeEv
000000000003acd0	tst	w0, w25
000000000003acd4	b.eq	0x3ad00
000000000003acd8	mov	x0, x23
000000000003acdc	bl	__ZN5boost6detail12shared_countD2Ev
000000000003ace0	stp	xzr, xzr, [x19]
000000000003ace4	ldp	x29, x30, [sp, #0x50]
000000000003ace8	ldp	x20, x19, [sp, #0x40]
000000000003acec	ldp	x22, x21, [sp, #0x30]
000000000003acf0	ldp	x24, x23, [sp, #0x20]
000000000003acf4	ldp	x26, x25, [sp, #0x10]
000000000003acf8	add	sp, sp, #0x60
000000000003acfc	ret
000000000003ad00	ldr	x0, [x24, #0x48]
000000000003ad04	bl	0x574e58 ; symbol stub for: __ZNK18cceMonomerTemplate14GetMonomerTypeEv
000000000003ad08	and	w8, w0, w26
000000000003ad0c	cmp	w8, #0x0
000000000003ad10	ccmp	w22, #0x0, #0x4, eq
000000000003ad14	b.ne	0x3ad20
000000000003ad18	cbnz	w8, 0x3acd8
000000000003ad1c	b	0x3ace4
000000000003ad20	mov	x22, sp
000000000003ad24	mov	x8, sp
000000000003ad28	mov	x0, x21
000000000003ad2c	mov	x1, x19
000000000003ad30	mov	w2, #0x0
000000000003ad34	bl	__ZNK14SequenceWriter15GetPreviousNodeERKN5boost10shared_ptrINS_4NodeEEEb
000000000003ad38	ldr	x21, [sp]
000000000003ad3c	ldr	x20, [x20]
000000000003ad40	add	x0, x22, #0x8
000000000003ad44	bl	__ZN5boost6detail12shared_countD2Ev
000000000003ad48	cmp	x21, x20
000000000003ad4c	b.ne	0x3acd8
000000000003ad50	b	0x3ace4
000000000003ad54	b	0x3ad58
000000000003ad58	mov	x19, x0
000000000003ad5c	mov	x0, x23
000000000003ad60	bl	__ZN5boost6detail12shared_countD2Ev
000000000003ad64	mov	x0, x19
000000000003ad68	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `SequenceWriter::UpdateAdjacentMatrix(std::__1::vector<boost::shared_ptr<SequenceWriter::Node>, std::__1::allocator<boost::shared_ptr<SequenceWriter::Node>>> const&) const`

- **符号原名**：`__ZNK14SequenceWriter20UpdateAdjacentMatrixERKNSt3__16vectorIN5boost10shared_ptrINS_4NodeEEENS0_9allocatorIS5_EEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：107 行

```asm
000000000003d270	sub	sp, sp, #0x70
000000000003d274	stp	x28, x27, [sp, #0x10]
000000000003d278	stp	x26, x25, [sp, #0x20]
000000000003d27c	stp	x24, x23, [sp, #0x30]
000000000003d280	stp	x22, x21, [sp, #0x40]
000000000003d284	stp	x20, x19, [sp, #0x50]
000000000003d288	stp	x29, x30, [sp, #0x60]
000000000003d28c	add	x29, sp, #0x60
000000000003d290	ldp	x24, x8, [x1]
000000000003d294	cmp	x24, x8
000000000003d298	b.eq	0x3d3fc
000000000003d29c	mov	x19, x1
000000000003d2a0	mov	x20, x0
000000000003d2a4	adrp	x21, 1597 ; 0x67a000
000000000003d2a8	ldr	x21, [x21, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000003d2ac	ldr	x9, [x24]
000000000003d2b0	ldr	x25, [x9], #0x8
000000000003d2b4	cmp	x25, x9
000000000003d2b8	b.eq	0x3d3f0
000000000003d2bc	add	x22, x24, #0x8
000000000003d2c0	ldr	x0, [x20, #0x8]
000000000003d2c4	ldr	x1, [x25, #0x20]
000000000003d2c8	ldr	x8, [x0]
000000000003d2cc	ldr	x8, [x8, #0x68]
000000000003d2d0	blr	x8
000000000003d2d4	cbz	w0, 0x3d3ac
000000000003d2d8	ldp	x26, x8, [x19]
000000000003d2dc	cmp	x26, x8
000000000003d2e0	b.eq	0x3d3ac
000000000003d2e4	add	x23, x25, #0x28
000000000003d2e8	ldr	x9, [x24]
000000000003d2ec	ldr	x10, [x26]
000000000003d2f0	cmp	x9, x10
000000000003d2f4	b.eq	0x3d3a0
000000000003d2f8	ldr	x12, [x10, #0x8]!
000000000003d2fc	cbz	x12, 0x3d3a0
000000000003d300	ldr	x11, [x25, #0x20]
000000000003d304	mov	x27, x10
000000000003d308	ldr	x13, [x12, #0x20]
000000000003d30c	add	x14, x12, #0x8
000000000003d310	cmp	x13, x11
000000000003d314	csel	x13, x14, x12, lo
000000000003d318	csel	x27, x27, x12, lo
000000000003d31c	ldr	x12, [x13]
000000000003d320	cbnz	x12, 0x3d308
000000000003d324	cmp	x27, x10
000000000003d328	b.eq	0x3d3a0
000000000003d32c	ldr	x10, [x27, #0x20]
000000000003d330	cmp	x11, x10
000000000003d334	b.lo	0x3d3a0
000000000003d338	add	x0, x9, #0x18
000000000003d33c	str	x23, [sp, #0x8]
000000000003d340	add	x3, sp, #0x8
000000000003d344	mov	x4, sp
000000000003d348	mov	x1, x23
000000000003d34c	mov	x2, x21
000000000003d350	bl	__ZNSt3__16__treeINS_12__value_typeIiN5boost8weak_ptrIN14SequenceWriter4NodeEEEEENS_19__map_value_compareIiS7_NS_4lessIiEELb1EEENS_9allocatorIS7_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSJ_IJEEEEEENS_4pairINS_15__tree_iteratorIS7_PNS_11__tree_nodeIS7_PvEElEEbEERKT_DpOT0_
000000000003d354	ldr	x8, [x26]
000000000003d358	str	x8, [x0, #0x28]
000000000003d35c	add	x1, x26, #0x8
000000000003d360	add	x0, x0, #0x30
000000000003d364	bl	__ZN5boost6detail10weak_countaSERKNS0_12shared_countE
000000000003d368	ldr	x8, [x26]
000000000003d36c	add	x0, x8, #0x18
000000000003d370	add	x1, x27, #0x28
000000000003d374	str	x1, [sp, #0x8]
000000000003d378	add	x3, sp, #0x8
000000000003d37c	mov	x4, sp
000000000003d380	mov	x2, x21
000000000003d384	bl	__ZNSt3__16__treeINS_12__value_typeIiN5boost8weak_ptrIN14SequenceWriter4NodeEEEEENS_19__map_value_compareIiS7_NS_4lessIiEELb1EEENS_9allocatorIS7_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSJ_IJEEEEEENS_4pairINS_15__tree_iteratorIS7_PNS_11__tree_nodeIS7_PvEElEEbEERKT_DpOT0_
000000000003d388	ldr	x8, [x24]
000000000003d38c	str	x8, [x0, #0x28]
000000000003d390	add	x0, x0, #0x30
000000000003d394	mov	x1, x22
000000000003d398	bl	__ZN5boost6detail10weak_countaSERKNS0_12shared_countE
000000000003d39c	ldr	x8, [x19, #0x8]
000000000003d3a0	add	x26, x26, #0x10
000000000003d3a4	cmp	x26, x8
000000000003d3a8	b.ne	0x3d2e8
000000000003d3ac	ldr	x9, [x25, #0x8]
000000000003d3b0	cbz	x9, 0x3d3c4
000000000003d3b4	mov	x8, x9
000000000003d3b8	ldr	x9, [x9]
000000000003d3bc	cbnz	x9, 0x3d3b4
000000000003d3c0	b	0x3d3d8
000000000003d3c4	ldr	x8, [x25, #0x10]
000000000003d3c8	ldr	x9, [x8]
000000000003d3cc	cmp	x9, x25
000000000003d3d0	mov	x25, x8
000000000003d3d4	b.ne	0x3d3c4
000000000003d3d8	ldr	x9, [x24]
000000000003d3dc	add	x9, x9, #0x8
000000000003d3e0	mov	x25, x8
000000000003d3e4	cmp	x8, x9
000000000003d3e8	b.ne	0x3d2c0
000000000003d3ec	ldr	x8, [x19, #0x8]
000000000003d3f0	add	x24, x24, #0x10
000000000003d3f4	cmp	x24, x8
000000000003d3f8	b.ne	0x3d2ac
000000000003d3fc	ldp	x29, x30, [sp, #0x60]
000000000003d400	ldp	x20, x19, [sp, #0x50]
000000000003d404	ldp	x22, x21, [sp, #0x40]
000000000003d408	ldp	x24, x23, [sp, #0x30]
000000000003d40c	ldp	x26, x25, [sp, #0x20]
000000000003d410	ldp	x28, x27, [sp, #0x10]
000000000003d414	add	sp, sp, #0x70
000000000003d418	ret
```

### `SequenceWriter::CreateNode(CDAtom const&, std::__1::map<int, std::__1::pair<CDBond*, CDAtom*>, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, std::__1::pair<CDBond*, CDAtom*>>>> const&) const`

- **符号原名**：`__ZNK14SequenceWriter10CreateNodeERK6CDAtomRKNSt3__13mapIiNS3_4pairIP6CDBondPS0_EENS3_4lessIiEENS3_9allocatorINS5_IKiS9_EEEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：105 行

```asm
000000000003bd60	sub	sp, sp, #0x80
000000000003bd64	stp	x24, x23, [sp, #0x40]
000000000003bd68	stp	x22, x21, [sp, #0x50]
000000000003bd6c	stp	x20, x19, [sp, #0x60]
000000000003bd70	stp	x29, x30, [sp, #0x70]
000000000003bd74	add	x29, sp, #0x70
000000000003bd78	mov	x21, x2
000000000003bd7c	mov	x20, x1
000000000003bd80	mov	x19, x8
000000000003bd84	add	x8, sp, #0x30
000000000003bd88	mov	x0, x1
000000000003bd8c	bl	__ZNK6CDAtom21CreateMonomerTemplateEv
000000000003bd90	ldr	x0, [sp, #0x30]
000000000003bd94	bl	0x574f00 ; symbol stub for: __ZNK18cceMonomerTemplate9GetSymbolEv
000000000003bd98	ldrb	w8, [x0, #0x17]
000000000003bd9c	sxtb	w9, w8
000000000003bda0	ldr	x10, [x0, #0x8]
000000000003bda4	cmp	w9, #0x0
000000000003bda8	csel	x8, x10, x8, lt
000000000003bdac	cbz	x8, 0x3bdc0
000000000003bdb0	mov	x0, x20
000000000003bdb4	bl	__ZN14MonomerHandler15IsInlineMonomerERK6CDAtom
000000000003bdb8	mov	x22, x0
000000000003bdbc	b	0x3bdc4
000000000003bdc0	mov	w22, #0x1
000000000003bdc4	mov	x0, x20
000000000003bdc8	bl	__ZNK8CDObject11GetFragmentEv
000000000003bdcc	add	x8, sp, #0x20
000000000003bdd0	add	x23, x8, #0x8
000000000003bdd4	ldp	x9, x8, [sp, #0x30]
000000000003bdd8	stp	x9, x8, [sp, #0x20]
000000000003bddc	cbz	x8, 0x3bdec
000000000003bde0	add	x8, x8, #0x8
000000000003bde4	mov	w9, #0x1
000000000003bde8	ldadd	w9, w8, [x8]
000000000003bdec	add	x1, sp, #0x20
000000000003bdf0	mov	x8, x19
000000000003bdf4	mov	x2, x22
000000000003bdf8	mov	x3, x0
000000000003bdfc	mov	x4, x21
000000000003be00	bl	__ZNK14SequenceWriter10CreateNodeEN5boost10shared_ptrI18cceMonomerTemplateEEbPK10CDFragmentRKNSt3__13mapIiNS7_4pairIP6CDBondP6CDAtomEENS7_4lessIiEENS7_9allocatorINS9_IKiSE_EEEEEE
000000000003be04	mov	x0, x23
000000000003be08	bl	__ZN5boost6detail12shared_countD2Ev
000000000003be0c	adrp	x1, 1498 ; 0x615000
000000000003be10	add	x1, x1, #0xa9a ; literal pool for: "monomerAnnotation"
000000000003be14	add	x0, sp, #0x8
000000000003be18	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000003be1c	add	x1, sp, #0x8
000000000003be20	mov	x0, x20
000000000003be24	bl	__ZNK8CDObject6GetTagERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000003be28	mov	x21, x0
000000000003be2c	ldrsb	w8, [sp, #0x1f]
000000000003be30	tbnz	w8, #0x1f, 0x3be3c
000000000003be34	cbnz	x21, 0x3be48
000000000003be38	b	0x3be88
000000000003be3c	ldr	x0, [sp, #0x8]
000000000003be40	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000003be44	cbz	x21, 0x3be88
000000000003be48	adrp	x1, 1498 ; 0x615000
000000000003be4c	add	x1, x1, #0xa9a ; literal pool for: "monomerAnnotation"
000000000003be50	add	x0, sp, #0x8
000000000003be54	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000003be58	add	x1, sp, #0x8
000000000003be5c	mov	x0, x20
000000000003be60	bl	__ZNK8CDObject6GetTagERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000003be64	bl	__ZNK11CDObjectTag14GetStringValueEv
000000000003be68	mov	x1, x0
000000000003be6c	ldr	x8, [x19]
000000000003be70	add	x0, x8, #0x60
000000000003be74	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
000000000003be78	ldrsb	w8, [sp, #0x1f]
000000000003be7c	tbz	w8, #0x1f, 0x3be88
000000000003be80	ldr	x0, [sp, #0x8]
000000000003be84	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000003be88	add	x8, sp, #0x30
000000000003be8c	add	x0, x8, #0x8
000000000003be90	bl	__ZN5boost6detail12shared_countD2Ev
000000000003be94	ldp	x29, x30, [sp, #0x70]
000000000003be98	ldp	x20, x19, [sp, #0x60]
000000000003be9c	ldp	x22, x21, [sp, #0x50]
000000000003bea0	ldp	x24, x23, [sp, #0x40]
000000000003bea4	add	sp, sp, #0x80
000000000003bea8	ret
000000000003beac	b	0x3beb4
000000000003beb0	b	0x3bed4
000000000003beb4	mov	x20, x0
000000000003beb8	b	0x3bee8
000000000003bebc	mov	x20, x0
000000000003bec0	mov	x0, x23
000000000003bec4	b	0x3beec
000000000003bec8	b	0x3becc
000000000003becc	mov	x20, x0
000000000003bed0	b	0x3bef0
000000000003bed4	mov	x20, x0
000000000003bed8	ldrsb	w8, [sp, #0x1f]
000000000003bedc	tbz	w8, #0x1f, 0x3bee8
000000000003bee0	ldr	x0, [sp, #0x8]
000000000003bee4	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000003bee8	add	x0, x19, #0x8
000000000003beec	bl	__ZN5boost6detail12shared_countD2Ev
000000000003bef0	add	x8, sp, #0x30
000000000003bef4	add	x0, x8, #0x8
000000000003bef8	bl	__ZN5boost6detail12shared_countD2Ev
000000000003befc	mov	x0, x20
000000000003bf00	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `SequenceWriter::AnalyseMoleculeConnectedRange(CDAtom&, CDObjectSet<CDObject>&) const`

- **符号原名**：`__ZNK14SequenceWriter29AnalyseMoleculeConnectedRangeER6CDAtomR11CDObjectSetI8CDObjectE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：84 行

```asm
000000000003b4f8	sub	sp, sp, #0x50
000000000003b4fc	stp	x24, x23, [sp, #0x10]
000000000003b500	stp	x22, x21, [sp, #0x20]
000000000003b504	stp	x20, x19, [sp, #0x30]
000000000003b508	stp	x29, x30, [sp, #0x40]
000000000003b50c	add	x29, sp, #0x40
000000000003b510	mov	x19, x2
000000000003b514	mov	x20, x1
000000000003b518	mov	x21, x0
000000000003b51c	str	x1, [sp, #0x8]
000000000003b520	add	x1, sp, #0x8
000000000003b524	add	x2, sp, #0x8
000000000003b528	mov	x0, x19
000000000003b52c	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000003b530	mov	x0, x20
000000000003b534	bl	__ZNK6CDAtom16GetChemicalBondsEv
000000000003b538	ldr	x23, [x0]
000000000003b53c	mov	x0, x20
000000000003b540	bl	__ZNK6CDAtom16GetChemicalBondsEv
000000000003b544	ldr	x8, [x0, #0x8]
000000000003b548	cmp	x23, x8
000000000003b54c	b.eq	0x3b630
000000000003b550	add	x24, x19, #0x8
000000000003b554	ldr	x8, [x23]
000000000003b558	str	x8, [sp, #0x8]
000000000003b55c	cbz	x8, 0x3b574
000000000003b560	add	x1, sp, #0x8
000000000003b564	mov	x0, x19
000000000003b568	bl	__ZNKSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE4findIPKS1_EENS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEERKT_
000000000003b56c	cmp	x24, x0
000000000003b570	b.ne	0x3b618
000000000003b574	ldr	x0, [x21, #0x8]
000000000003b578	ldr	x1, [x23]
000000000003b57c	ldr	x8, [x0]
000000000003b580	ldr	x8, [x8, #0x68]
000000000003b584	blr	x8
000000000003b588	cbz	w0, 0x3b618
000000000003b58c	ldr	x8, [x23]
000000000003b590	str	x8, [sp, #0x8]
000000000003b594	add	x1, sp, #0x8
000000000003b598	add	x2, sp, #0x8
000000000003b59c	mov	x0, x19
000000000003b5a0	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000003b5a4	ldr	x8, [x23]
000000000003b5a8	ldp	x9, x8, [x8, #0xf0]
000000000003b5ac	cmp	x8, x20
000000000003b5b0	csel	x10, x9, xzr, eq
000000000003b5b4	cmp	x9, x20
000000000003b5b8	csel	x22, x8, x10, eq
000000000003b5bc	cbz	x22, 0x3b618
000000000003b5c0	str	x22, [sp, #0x8]
000000000003b5c4	add	x1, sp, #0x8
000000000003b5c8	mov	x0, x19
000000000003b5cc	bl	__ZNKSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE4findIPKS1_EENS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEERKT_
000000000003b5d0	cmp	x24, x0
000000000003b5d4	b.ne	0x3b618
000000000003b5d8	ldr	x0, [x21, #0x8]
000000000003b5dc	ldr	x8, [x0]
000000000003b5e0	ldr	x8, [x8, #0x68]
000000000003b5e4	mov	x1, x22
000000000003b5e8	blr	x8
000000000003b5ec	cbz	w0, 0x3b618
000000000003b5f0	mov	x0, x22
000000000003b5f4	bl	__ZNK6CDAtom9IsResidueEv
000000000003b5f8	tbnz	w0, #0x0, 0x3b618
000000000003b5fc	mov	x0, x22
000000000003b600	bl	__ZNK6CDAtom18GetExpandedResidueEv
000000000003b604	cbnz	x0, 0x3b618
000000000003b608	mov	x0, x21
000000000003b60c	mov	x1, x22
000000000003b610	mov	x2, x19
000000000003b614	bl	__ZNK14SequenceWriter29AnalyseMoleculeConnectedRangeER6CDAtomR11CDObjectSetI8CDObjectE
000000000003b618	add	x23, x23, #0x8
000000000003b61c	mov	x0, x20
000000000003b620	bl	__ZNK6CDAtom16GetChemicalBondsEv
000000000003b624	ldr	x8, [x0, #0x8]
000000000003b628	cmp	x23, x8
000000000003b62c	b.ne	0x3b554
000000000003b630	ldp	x29, x30, [sp, #0x40]
000000000003b634	ldp	x20, x19, [sp, #0x30]
000000000003b638	ldp	x22, x21, [sp, #0x20]
000000000003b63c	ldp	x24, x23, [sp, #0x10]
000000000003b640	add	sp, sp, #0x50
000000000003b644	ret
```

### `SequenceWriter::WriteComplementaryHELM(CdSelection const&)`

- **符号原名**：`__ZN14SequenceWriter22WriteComplementaryHELMERK11CdSelection`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：83 行

```asm
000000000003f1a8	sub	sp, sp, #0x60
000000000003f1ac	stp	x22, x21, [sp, #0x30]
000000000003f1b0	stp	x20, x19, [sp, #0x40]
000000000003f1b4	stp	x29, x30, [sp, #0x50]
000000000003f1b8	add	x29, sp, #0x50
000000000003f1bc	mov	x20, x0
000000000003f1c0	mov	x19, x8
000000000003f1c4	bl	__ZN14SequenceWriter21InitializeBioMoleculeERK11CdSelection
000000000003f1c8	ldr	x0, [x20, #0x18]
000000000003f1cc	cbz	x0, 0x3f21c
000000000003f1d0	add	x9, sp, #0x18
000000000003f1d4	ldr	x8, [x20, #0x20]
000000000003f1d8	add	x20, x9, #0x8
000000000003f1dc	stp	x0, x8, [sp, #0x18]
000000000003f1e0	cbz	x8, 0x3f1f0
000000000003f1e4	add	x8, x8, #0x8
000000000003f1e8	mov	w9, #0x1
000000000003f1ec	ldadd	w9, w8, [x8]
000000000003f1f0	ldr	x8, [x0]
000000000003f1f4	ldr	x9, [x8, #0x40]
000000000003f1f8	mov	x8, x19
000000000003f1fc	blr	x9
000000000003f200	mov	x0, x20
000000000003f204	bl	__ZN5boost6detail12shared_countD2Ev
000000000003f208	ldp	x29, x30, [sp, #0x50]
000000000003f20c	ldp	x20, x19, [sp, #0x40]
000000000003f210	ldp	x22, x21, [sp, #0x30]
000000000003f214	add	sp, sp, #0x60
000000000003f218	ret
000000000003f21c	mov	w0, #0x20
000000000003f220	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
000000000003f224	mov	x19, x0
000000000003f228	adrp	x1, 1494 ; 0x615000
000000000003f22c	add	x1, x1, #0xaae ; literal pool for: "bioMolecule"
000000000003f230	add	x0, sp, #0x18
000000000003f234	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000003f238	adrp	x1, 1494 ; 0x615000
000000000003f23c	add	x1, x1, #0xaba ; literal pool for: "/Users/jenkins/workspace/DSK/develop/ChemDrawMac/source/ChemDraw/DLLs/ChemDrawBase/X-Platform/SequenceWriter.cpp"
000000000003f240	mov	x0, sp
000000000003f244	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000003f248	mov	w21, #0x1
000000000003f24c	add	x1, sp, #0x18
000000000003f250	mov	x2, sp
000000000003f254	mov	x0, x19
000000000003f258	mov	w3, #0x44a
000000000003f25c	bl	0x574060 ; symbol stub for: __ZN22InternalErrorExceptionC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_i
000000000003f260	mov	w21, #0x0
000000000003f264	adrp	x1, 1595 ; 0x67a000
000000000003f268	ldr	x1, [x1, #0x878] ; literal pool symbol address: __ZTI22InternalErrorException
000000000003f26c	adrp	x2, 1594 ; 0x679000
000000000003f270	ldr	x2, [x2, #0x3a0] ; literal pool symbol address: __ZN22InternalErrorExceptionD1Ev
000000000003f274	mov	x0, x19
000000000003f278	bl	0x575a58 ; symbol stub for: ___cxa_throw
000000000003f27c	brk	#0x1
000000000003f280	mov	x20, x0
000000000003f284	ldrsb	w8, [sp, #0x17]
000000000003f288	tbz	w8, #0x1f, 0x3f294
000000000003f28c	ldr	x0, [sp]
000000000003f290	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000003f294	ldrsb	w8, [sp, #0x2f]
000000000003f298	tbz	w8, #0x1f, 0x3f2ac
000000000003f29c	ldr	x0, [sp, #0x18]
000000000003f2a0	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000003f2a4	tbnz	w21, #0x0, 0x3f2d0
000000000003f2a8	b	0x3f2ec
000000000003f2ac	cbnz	w21, 0x3f2d0
000000000003f2b0	b	0x3f2ec
000000000003f2b4	mov	x20, x0
000000000003f2b8	ldrsb	w8, [sp, #0x2f]
000000000003f2bc	tbz	w8, #0x1f, 0x3f2d0
000000000003f2c0	ldr	x0, [sp, #0x18]
000000000003f2c4	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000003f2c8	b	0x3f2d0
000000000003f2cc	mov	x20, x0
000000000003f2d0	mov	x0, x19
000000000003f2d4	bl	0x575a10 ; symbol stub for: ___cxa_free_exception
000000000003f2d8	b	0x3f2ec
000000000003f2dc	mov	x8, x20
000000000003f2e0	mov	x20, x0
000000000003f2e4	mov	x0, x8
000000000003f2e8	bl	__ZN5boost6detail12shared_countD2Ev
000000000003f2ec	mov	x0, x20
000000000003f2f0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `SequenceWriter::AreStructuresMatch(boost::shared_ptr<CDXDocument const>, boost::shared_ptr<CDXDocument const>) const`

- **符号原名**：`__ZNK14SequenceWriter18AreStructuresMatchEN5boost10shared_ptrIK11CDXDocumentEES4_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：81 行

```asm
000000000003cc48	sub	sp, sp, #0x40
000000000003cc4c	stp	x20, x19, [sp, #0x20]
000000000003cc50	stp	x29, x30, [sp, #0x30]
000000000003cc54	add	x29, sp, #0x30
000000000003cc58	mov	x19, x2
000000000003cc5c	ldr	x0, [x1]
000000000003cc60	add	x8, sp, #0x18
000000000003cc64	mov	x1, #0x0
000000000003cc68	mov	x2, #0x0
000000000003cc6c	mov	w3, #0x4
000000000003cc70	mov	x4, #0x0
000000000003cc74	mov	x5, #0x0
000000000003cc78	bl	0x57328c ; symbol stub for: __Z15CdxToCcMoleculePK11CDXDocumentPNSt3__18multimapIi15ccComponentAtomNS2_4lessIiEENS2_9allocatorINS2_4pairIKiS4_EEEEEEPNS3_Ii15ccComponentBondS6_NS7_INS8_IS9_SE_EEEEEEjPNS2_6vectorINS2_12basic_stringIcNS2_11char_traitsIcEENS7_IcEEEENS7_ISO_EEEEPP5ccErr
000000000003cc7c	ldr	x0, [x19]
000000000003cc80	add	x8, sp, #0x10
000000000003cc84	mov	x1, #0x0
000000000003cc88	mov	x2, #0x0
000000000003cc8c	mov	w3, #0x4
000000000003cc90	mov	x4, #0x0
000000000003cc94	mov	x5, #0x0
000000000003cc98	bl	0x57328c ; symbol stub for: __Z15CdxToCcMoleculePK11CDXDocumentPNSt3__18multimapIi15ccComponentAtomNS2_4lessIiEENS2_9allocatorINS2_4pairIKiS4_EEEEEEPNS3_Ii15ccComponentBondS6_NS7_INS8_IS9_SE_EEEEEEjPNS2_6vectorINS2_12basic_stringIcNS2_11char_traitsIcEENS7_IcEEEENS7_ISO_EEEEPP5ccErr
000000000003cc9c	ldr	x0, [sp, #0x18]
000000000003cca0	cbz	x0, 0x3cce4
000000000003cca4	ldr	x8, [sp, #0x10]
000000000003cca8	cbz	x8, 0x3cd04
000000000003ccac	mov	x8, sp
000000000003ccb0	mov	w1, #0x1
000000000003ccb4	mov	w2, #0x1
000000000003ccb8	bl	0x573634 ; symbol stub for: __ZN10cceMonomer12GetAbasQueryERK20ccMoleculeOrReactionbb
000000000003ccbc	ldr	x0, [sp]
000000000003ccc0	ldr	x1, [sp, #0x10]
000000000003ccc4	mov	w2, #0x0
000000000003ccc8	mov	w3, #0x1
000000000003cccc	bl	0x573754 ; symbol stub for: __ZN11ccAbasQuery13TargetMatchesEPK20ccMoleculeOrReaction17TransferOwnershipb
000000000003ccd0	mov	x19, x0
000000000003ccd4	mov	x8, sp
000000000003ccd8	add	x0, x8, #0x8
000000000003ccdc	bl	__ZN5boost6detail12shared_countD2Ev
000000000003cce0	b	0x3cce8
000000000003cce4	mov	w19, #0x0
000000000003cce8	ldr	x0, [sp, #0x10]
000000000003ccec	str	xzr, [sp, #0x10]
000000000003ccf0	cbz	x0, 0x3cd08
000000000003ccf4	ldr	x8, [x0]
000000000003ccf8	ldr	x8, [x8, #0x8]
000000000003ccfc	blr	x8
000000000003cd00	b	0x3cd08
000000000003cd04	mov	w19, #0x0
000000000003cd08	ldr	x0, [sp, #0x18]
000000000003cd0c	str	xzr, [sp, #0x18]
000000000003cd10	cbz	x0, 0x3cd20
000000000003cd14	ldr	x8, [x0]
000000000003cd18	ldr	x8, [x8, #0x8]
000000000003cd1c	blr	x8
000000000003cd20	mov	x0, x19
000000000003cd24	ldp	x29, x30, [sp, #0x30]
000000000003cd28	ldp	x20, x19, [sp, #0x20]
000000000003cd2c	add	sp, sp, #0x40
000000000003cd30	ret
000000000003cd34	mov	x19, x0
000000000003cd38	mov	x8, sp
000000000003cd3c	add	x0, x8, #0x8
000000000003cd40	bl	__ZN5boost6detail12shared_countD2Ev
000000000003cd44	b	0x3cd4c
000000000003cd48	mov	x19, x0
000000000003cd4c	ldr	x0, [sp, #0x10]
000000000003cd50	str	xzr, [sp, #0x10]
000000000003cd54	cbz	x0, 0x3cd6c
000000000003cd58	ldr	x8, [x0]
000000000003cd5c	ldr	x8, [x8, #0x8]
000000000003cd60	blr	x8
000000000003cd64	b	0x3cd6c
000000000003cd68	mov	x19, x0
000000000003cd6c	ldr	x0, [sp, #0x18]
000000000003cd70	str	xzr, [sp, #0x18]
000000000003cd74	cbz	x0, 0x3cd84
000000000003cd78	ldr	x8, [x0]
000000000003cd7c	ldr	x8, [x8, #0x8]
000000000003cd80	blr	x8
000000000003cd84	mov	x0, x19
000000000003cd88	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `SequenceWriter::IsSinglePeptideOrRNASequenceWithoutCrossConnections() const`

- **符号原名**：`__ZNK14SequenceWriter51IsSinglePeptideOrRNASequenceWithoutCrossConnectionsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：72 行

```asm
000000000003f310	sub	sp, sp, #0x50
000000000003f314	stp	x22, x21, [sp, #0x20]
000000000003f318	stp	x20, x19, [sp, #0x30]
000000000003f31c	stp	x29, x30, [sp, #0x40]
000000000003f320	add	x29, sp, #0x40
000000000003f324	ldr	x20, [x0, #0x18]
000000000003f328	cbz	x20, 0x3f3d4
000000000003f32c	ldr	x8, [x20, #0xd0]
000000000003f330	cbnz	x8, 0x3f3d0
000000000003f334	ldr	x8, [x20, #0xb0]
000000000003f338	cmp	x8, #0x1
000000000003f33c	b.ne	0x3f3d0
000000000003f340	add	x21, x20, #0x98
000000000003f344	mov	w0, #0x10
000000000003f348	bl	0x5759bc ; symbol stub for: __Znwm
000000000003f34c	mov	x19, x0
000000000003f350	str	x21, [x0]
000000000003f354	ldr	x8, [x20, #0xa0]
000000000003f358	str	x8, [x0, #0x8]
000000000003f35c	add	x9, x20, #0xa8
000000000003f360	cmp	x8, x9
000000000003f364	b.eq	0x3f3fc
000000000003f368	stp	xzr, xzr, [sp, #0x8]
000000000003f36c	str	xzr, [sp, #0x18]
000000000003f370	add	x1, sp, #0x8
000000000003f374	mov	x2, sp
000000000003f378	mov	x0, x19
000000000003f37c	bl	__ZN39cceOwnerRandomAccessContainerEnumeratorINSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE7cceNodeE4NextERS6_RPS7_
000000000003f380	cbz	w0, 0x3f3ec
000000000003f384	ldr	x0, [sp]
000000000003f388	cbz	x0, 0x3f3ec
000000000003f38c	adrp	x1, 1595 ; 0x67a000
000000000003f390	ldr	x1, [x1, #0x8b0] ; literal pool symbol address: __ZTI7cceNode
000000000003f394	adrp	x2, 1595 ; 0x67a000
000000000003f398	ldr	x2, [x2, #0x738] ; literal pool symbol address: __ZTI10ccePolymer
000000000003f39c	mov	x3, #0x0
000000000003f3a0	bl	0x575a64 ; symbol stub for: ___dynamic_cast
000000000003f3a4	cbz	x0, 0x3f3ec
000000000003f3a8	ldr	w8, [x0, #0xb8]
000000000003f3ac	cmp	w8, #0x4
000000000003f3b0	ccmp	w8, #0x8, #0x4, ne
000000000003f3b4	b.ne	0x3f3ec
000000000003f3b8	ldrsb	w8, [sp, #0x1f]
000000000003f3bc	tbz	w8, #0x1f, 0x3f3c8
000000000003f3c0	ldr	x0, [sp, #0x8]
000000000003f3c4	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000003f3c8	mov	w20, #0x1
000000000003f3cc	b	0x3f400
000000000003f3d0	mov	w20, #0x0
000000000003f3d4	mov	x0, x20
000000000003f3d8	ldp	x29, x30, [sp, #0x40]
000000000003f3dc	ldp	x20, x19, [sp, #0x30]
000000000003f3e0	ldp	x22, x21, [sp, #0x20]
000000000003f3e4	add	sp, sp, #0x50
000000000003f3e8	ret
000000000003f3ec	ldrsb	w8, [sp, #0x1f]
000000000003f3f0	tbz	w8, #0x1f, 0x3f3fc
000000000003f3f4	ldr	x0, [sp, #0x8]
000000000003f3f8	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000003f3fc	mov	w20, #0x0
000000000003f400	mov	x0, x19
000000000003f404	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000003f408	b	0x3f3d4
000000000003f40c	mov	x20, x0
000000000003f410	ldrsb	w8, [sp, #0x1f]
000000000003f414	tbz	w8, #0x1f, 0x3f420
000000000003f418	ldr	x0, [sp, #0x8]
000000000003f41c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000003f420	mov	x0, x19
000000000003f424	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000003f428	mov	x0, x20
000000000003f42c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `SequenceWriter::GetHeaderInAllLevels(boost::shared_ptr<SequenceWriter::Node> const&, std::__1::set<boost::shared_ptr<SequenceWriter::Node>, std::__1::less<boost::shared_ptr<SequenceWriter::Node>>, std::__1::allocator<boost::shared_ptr<SequenceWriter::Node>>>&) const`

- **符号原名**：`__ZNK14SequenceWriter20GetHeaderInAllLevelsERKN5boost10shared_ptrINS_4NodeEEERNSt3__13setIS3_NS6_4lessIS3_EENS6_9allocatorIS3_EEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：68 行

```asm
000000000003a6ec	sub	sp, sp, #0x50
000000000003a6f0	stp	x24, x23, [sp, #0x10]
000000000003a6f4	stp	x22, x21, [sp, #0x20]
000000000003a6f8	stp	x20, x19, [sp, #0x30]
000000000003a6fc	stp	x29, x30, [sp, #0x40]
000000000003a700	add	x29, sp, #0x40
000000000003a704	mov	x21, x2
000000000003a708	mov	x20, x1
000000000003a70c	mov	x22, x0
000000000003a710	mov	x19, x8
000000000003a714	mov	x9, x2
000000000003a718	ldr	x10, [x9, #0x8]!
000000000003a71c	cbz	x10, 0x3a758
000000000003a720	ldr	x8, [x20, #0x8]
000000000003a724	mov	x11, x9
000000000003a728	ldr	x12, [x10, #0x28]
000000000003a72c	add	x13, x10, #0x8
000000000003a730	cmp	x12, x8
000000000003a734	csel	x12, x13, x10, lo
000000000003a738	csel	x11, x11, x10, lo
000000000003a73c	ldr	x10, [x12]
000000000003a740	cbnz	x10, 0x3a728
000000000003a744	cmp	x11, x9
000000000003a748	b.eq	0x3a758
000000000003a74c	ldr	x9, [x11, #0x28]
000000000003a750	cmp	x8, x9
000000000003a754	b.hs	0x3a7b8
000000000003a758	mov	x0, x21
000000000003a75c	mov	x1, x20
000000000003a760	mov	x2, x20
000000000003a764	bl	__ZNSt3__16__treeIN5boost10shared_ptrIN14SequenceWriter4NodeEEENS_4lessIS5_EENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS5_JRKS5_EEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
000000000003a768	mov	x23, sp
000000000003a76c	mov	x8, sp
000000000003a770	mov	x0, x22
000000000003a774	mov	x1, x20
000000000003a778	mov	w2, #0x1
000000000003a77c	bl	__ZNK14SequenceWriter15GetPreviousNodeERKN5boost10shared_ptrINS_4NodeEEEb
000000000003a780	ldr	x8, [sp]
000000000003a784	cbz	x8, 0x3a7ac
000000000003a788	mov	x20, sp
000000000003a78c	mov	x1, sp
000000000003a790	mov	x8, x19
000000000003a794	mov	x0, x22
000000000003a798	mov	x2, x21
000000000003a79c	bl	__ZNK14SequenceWriter20GetHeaderInAllLevelsERKN5boost10shared_ptrINS_4NodeEEERNSt3__13setIS3_NS6_4lessIS3_EENS6_9allocatorIS3_EEEE
000000000003a7a0	add	x0, x20, #0x8
000000000003a7a4	bl	__ZN5boost6detail12shared_countD2Ev
000000000003a7a8	b	0x3a7d0
000000000003a7ac	add	x0, x23, #0x8
000000000003a7b0	bl	__ZN5boost6detail12shared_countD2Ev
000000000003a7b4	ldr	x8, [x20, #0x8]
000000000003a7b8	ldr	x9, [x20]
000000000003a7bc	stp	x9, x8, [x19]
000000000003a7c0	cbz	x8, 0x3a7d0
000000000003a7c4	add	x8, x8, #0x8
000000000003a7c8	mov	w9, #0x1
000000000003a7cc	ldadd	w9, w8, [x8]
000000000003a7d0	ldp	x29, x30, [sp, #0x40]
000000000003a7d4	ldp	x20, x19, [sp, #0x30]
000000000003a7d8	ldp	x22, x21, [sp, #0x20]
000000000003a7dc	ldp	x24, x23, [sp, #0x10]
000000000003a7e0	add	sp, sp, #0x50
000000000003a7e4	ret
000000000003a7e8	mov	x19, x0
000000000003a7ec	add	x0, x20, #0x8
000000000003a7f0	bl	__ZN5boost6detail12shared_countD2Ev
000000000003a7f4	mov	x0, x19
000000000003a7f8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `SequenceWriter::TranslateMoleculeToNode(CDObjectSet<CDObject>) const`

- **符号原名**：`__ZNK14SequenceWriter23TranslateMoleculeToNodeE11CDObjectSetI8CDObjectE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：67 行

```asm
000000000003c0ec	sub	sp, sp, #0x70
000000000003c0f0	stp	x22, x21, [sp, #0x40]
000000000003c0f4	stp	x20, x19, [sp, #0x50]
000000000003c0f8	stp	x29, x30, [sp, #0x60]
000000000003c0fc	add	x29, sp, #0x60
000000000003c100	mov	x21, x1
000000000003c104	mov	x22, x0
000000000003c108	mov	x19, x8
000000000003c10c	add	x8, sp, #0x30
000000000003c110	bl	__ZNK14SequenceWriter32CreateMonomerTemplateForMoleculeERK11CDObjectSetI8CDObjectE
000000000003c114	ldr	x8, [x21]
000000000003c118	ldr	x0, [x8, #0x20]
000000000003c11c	bl	__ZNK8CDObject11GetFragmentEv
000000000003c120	mov	x20, x0
000000000003c124	ldr	x0, [x22, #0x8]
000000000003c128	ldr	x8, [x0]
000000000003c12c	ldr	x8, [x8, #0x10]
000000000003c130	blr	x8
000000000003c134	mov	x1, x0
000000000003c138	mov	x0, x21
000000000003c13c	bl	0x573664 ; symbol stub for: __ZN11CDObjectSetI8CDObjectE12IntersectionEPKS1_
000000000003c140	add	x0, x22, #0x10
000000000003c144	add	x8, sp, #0x18
000000000003c148	mov	x1, x21
000000000003c14c	bl	__ZNK19HELMCDModelAnalysis30AnalyseExternalConnectionBondsERK11CDObjectSetI8CDObjectE
000000000003c150	add	x8, sp, #0x8
000000000003c154	add	x21, x8, #0x8
000000000003c158	ldp	x9, x8, [sp, #0x30]
000000000003c15c	stp	x9, x8, [sp, #0x8]
000000000003c160	cbz	x8, 0x3c170
000000000003c164	add	x8, x8, #0x8
000000000003c168	mov	w9, #0x1
000000000003c16c	ldadd	w9, w8, [x8]
000000000003c170	add	x1, sp, #0x8
000000000003c174	add	x4, sp, #0x18
000000000003c178	mov	x8, x19
000000000003c17c	mov	w2, #0x1
000000000003c180	mov	x3, x20
000000000003c184	bl	__ZNK14SequenceWriter10CreateNodeEN5boost10shared_ptrI18cceMonomerTemplateEEbPK10CDFragmentRKNSt3__13mapIiNS7_4pairIP6CDBondP6CDAtomEENS7_4lessIiEENS7_9allocatorINS9_IKiSE_EEEEEE
000000000003c188	add	x8, sp, #0x30
000000000003c18c	add	x19, x8, #0x8
000000000003c190	mov	x0, x21
000000000003c194	bl	__ZN5boost6detail12shared_countD2Ev
000000000003c198	ldr	x1, [sp, #0x20]
000000000003c19c	add	x0, sp, #0x18
000000000003c1a0	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_4pairIP6CDBondP6CDAtomEEEENS_19__map_value_compareIiS8_NS_4lessIiEELb1EEENS_9allocatorIS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
000000000003c1a4	mov	x0, x19
000000000003c1a8	bl	__ZN5boost6detail12shared_countD2Ev
000000000003c1ac	ldp	x29, x30, [sp, #0x60]
000000000003c1b0	ldp	x20, x19, [sp, #0x50]
000000000003c1b4	ldp	x22, x21, [sp, #0x40]
000000000003c1b8	add	sp, sp, #0x70
000000000003c1bc	ret
000000000003c1c0	mov	x19, x0
000000000003c1c4	mov	x0, x21
000000000003c1c8	bl	__ZN5boost6detail12shared_countD2Ev
000000000003c1cc	ldr	x1, [sp, #0x20]
000000000003c1d0	add	x0, sp, #0x18
000000000003c1d4	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_4pairIP6CDBondP6CDAtomEEEENS_19__map_value_compareIiS8_NS_4lessIiEELb1EEENS_9allocatorIS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
000000000003c1d8	b	0x3c1e4
000000000003c1dc	b	0x3c1e0
000000000003c1e0	mov	x19, x0
000000000003c1e4	add	x8, sp, #0x30
000000000003c1e8	add	x0, x8, #0x8
000000000003c1ec	bl	__ZN5boost6detail12shared_countD2Ev
000000000003c1f0	mov	x0, x19
000000000003c1f4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `SequenceWriter::InitializeBioMolecule(CdSelection const&)`

- **符号原名**：`__ZN14SequenceWriter21InitializeBioMoleculeERK11CdSelection`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：65 行

```asm
000000000003f04c	sub	sp, sp, #0x70
000000000003f050	stp	x20, x19, [sp, #0x50]
000000000003f054	stp	x29, x30, [sp, #0x60]
000000000003f058	add	x29, sp, #0x60
000000000003f05c	mov	x19, x0
000000000003f060	str	x1, [x0, #0x8]
000000000003f064	ldr	x8, [x1]
000000000003f068	ldr	x8, [x8, #0x10]
000000000003f06c	mov	x0, x1
000000000003f070	blr	x8
000000000003f074	mov	x1, x0
000000000003f078	add	x0, sp, #0x28
000000000003f07c	bl	__ZNSt3__13setIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEEC2B8ue170006ERKS7_
000000000003f080	add	x8, sp, #0x10
000000000003f084	add	x1, sp, #0x28
000000000003f088	mov	x0, x19
000000000003f08c	bl	__ZNK14SequenceWriter12PrepareNodesERK11CDObjectSetI8CDObjectE
000000000003f090	add	x1, sp, #0x10
000000000003f094	mov	x0, x19
000000000003f098	bl	__ZNK14SequenceWriter20UpdateAdjacentMatrixERKNSt3__16vectorIN5boost10shared_ptrINS_4NodeEEENS0_9allocatorIS5_EEEE
000000000003f09c	add	x1, sp, #0x10
000000000003f0a0	bl	__ZNK14SequenceWriter23RemoveCappingGroupNodesERNSt3__16vectorIN5boost10shared_ptrINS_4NodeEEENS0_9allocatorIS5_EEEE
000000000003f0a4	mov	x20, sp
000000000003f0a8	mov	x8, sp
000000000003f0ac	add	x1, sp, #0x10
000000000003f0b0	mov	x0, x19
000000000003f0b4	bl	__ZNK14SequenceWriter25ConstructBioMoleculeNodesERKNSt3__16vectorIN5boost10shared_ptrINS_4NodeEEENS0_9allocatorIS5_EEEE
000000000003f0b8	sub	x8, x29, #0x20
000000000003f0bc	add	x0, x8, #0x8
000000000003f0c0	add	x20, x20, #0x8
000000000003f0c4	ldp	x8, x9, [sp]
000000000003f0c8	stp	xzr, xzr, [sp]
000000000003f0cc	ldp	x10, x11, [x19, #0x18]
000000000003f0d0	stp	x8, x9, [x19, #0x18]
000000000003f0d4	stp	x10, x11, [x29, #-0x20]
000000000003f0d8	bl	__ZN5boost6detail12shared_countD2Ev
000000000003f0dc	mov	x0, x20
000000000003f0e0	bl	__ZN5boost6detail12shared_countD2Ev
000000000003f0e4	add	x20, sp, #0x10
000000000003f0e8	add	x1, sp, #0x10
000000000003f0ec	mov	x0, x19
000000000003f0f0	bl	__ZN14SequenceWriter31ConstructBioMoleculeConnectionsERKNSt3__16vectorIN5boost10shared_ptrINS_4NodeEEENS0_9allocatorIS5_EEEE
000000000003f0f4	stur	x20, [x29, #-0x20]
000000000003f0f8	sub	x0, x29, #0x20
000000000003f0fc	bl	__ZNSt3__16vectorIN5boost10shared_ptrIN14SequenceWriter4NodeEEENS_9allocatorIS5_EEE16__destroy_vectorclB8ue170006Ev
000000000003f100	ldr	x1, [sp, #0x30]
000000000003f104	add	x0, sp, #0x28
000000000003f108	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000003f10c	ldp	x29, x30, [sp, #0x60]
000000000003f110	ldp	x20, x19, [sp, #0x50]
000000000003f114	add	sp, sp, #0x70
000000000003f118	ret
000000000003f11c	b	0x3f128
000000000003f120	mov	x19, x0
000000000003f124	b	0x3f13c
000000000003f128	mov	x19, x0
000000000003f12c	add	x8, sp, #0x10
000000000003f130	stur	x8, [x29, #-0x20]
000000000003f134	sub	x0, x29, #0x20
000000000003f138	bl	__ZNSt3__16vectorIN5boost10shared_ptrIN14SequenceWriter4NodeEEENS_9allocatorIS5_EEE16__destroy_vectorclB8ue170006Ev
000000000003f13c	ldr	x1, [sp, #0x30]
000000000003f140	add	x0, sp, #0x28
000000000003f144	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000003f148	mov	x0, x19
000000000003f14c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `SequenceWriter::FindAromaticCircles(CDObjectSet<CDBond> const&) const`

- **符号原名**：`__ZNK14SequenceWriter19FindAromaticCirclesERK11CDObjectSetI6CDBondE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：61 行

```asm
000000000003b404	sub	sp, sp, #0x50
000000000003b408	stp	x22, x21, [sp, #0x20]
000000000003b40c	stp	x20, x19, [sp, #0x30]
000000000003b410	stp	x29, x30, [sp, #0x40]
000000000003b414	add	x29, sp, #0x40
000000000003b418	mov	x20, x1
000000000003b41c	mov	x19, x8
000000000003b420	str	xzr, [x8, #0x10]
000000000003b424	str	xzr, [x8, #0x8]!
000000000003b428	str	x8, [x19]
000000000003b42c	ldr	x0, [x0, #0x8]
000000000003b430	mov	x21, sp
000000000003b434	mov	x8, sp
000000000003b438	bl	__Z17PerceiveAromaticsRK11CdSelection
000000000003b43c	ldr	x22, [sp]
000000000003b440	add	x21, x21, #0x8
000000000003b444	cmp	x22, x21
000000000003b448	b.eq	0x3b4ac
000000000003b44c	add	x1, x22, #0x28
000000000003b450	mov	x0, x20
000000000003b454	bl	__ZNK5CDSetI6CDBond16CDInstanceIDLessIS0_EE8ContainsERKS3_
000000000003b458	cbz	w0, 0x3b474
000000000003b45c	ldr	x8, [x22, #0x20]
000000000003b460	str	x8, [sp, #0x18]
000000000003b464	add	x1, sp, #0x18
000000000003b468	add	x2, sp, #0x18
000000000003b46c	mov	x0, x19
000000000003b470	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000003b474	ldr	x9, [x22, #0x8]
000000000003b478	cbz	x9, 0x3b48c
000000000003b47c	mov	x8, x9
000000000003b480	ldr	x9, [x9]
000000000003b484	cbnz	x9, 0x3b47c
000000000003b488	b	0x3b4a0
000000000003b48c	ldr	x8, [x22, #0x10]
000000000003b490	ldr	x9, [x8]
000000000003b494	cmp	x9, x22
000000000003b498	mov	x22, x8
000000000003b49c	b.ne	0x3b48c
000000000003b4a0	mov	x22, x8
000000000003b4a4	cmp	x8, x21
000000000003b4a8	b.ne	0x3b44c
000000000003b4ac	ldr	x1, [sp, #0x8]
000000000003b4b0	mov	x0, sp
000000000003b4b4	bl	__ZNSt3__16__treeINS_12__value_typeIP8CDObject11CDObjectSetI6CDBondEEENS_19__map_value_compareIS3_S7_NS_4lessIS3_EELb1EEENS_9allocatorIS7_EEE7destroyEPNS_11__tree_nodeIS7_PvEE
000000000003b4b8	ldp	x29, x30, [sp, #0x40]
000000000003b4bc	ldp	x20, x19, [sp, #0x30]
000000000003b4c0	ldp	x22, x21, [sp, #0x20]
000000000003b4c4	add	sp, sp, #0x50
000000000003b4c8	ret
000000000003b4cc	mov	x20, x0
000000000003b4d0	b	0x3b4e4
000000000003b4d4	mov	x20, x0
000000000003b4d8	ldr	x1, [sp, #0x8]
000000000003b4dc	mov	x0, sp
000000000003b4e0	bl	__ZNSt3__16__treeINS_12__value_typeIP8CDObject11CDObjectSetI6CDBondEEENS_19__map_value_compareIS3_S7_NS_4lessIS3_EELb1EEENS_9allocatorIS7_EEE7destroyEPNS_11__tree_nodeIS7_PvEE
000000000003b4e4	ldr	x1, [x19, #0x8]
000000000003b4e8	mov	x0, x19
000000000003b4ec	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000003b4f0	mov	x0, x20
000000000003b4f4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `SequenceWriter::CreateNode(boost::shared_ptr<cceMonomerTemplate>, bool, CDFragment const*, std::__1::map<int, std::__1::pair<CDBond*, CDAtom*>, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, std::__1::pair<CDBond*, CDAtom*>>>> const&) const`

- **符号原名**：`__ZNK14SequenceWriter10CreateNodeEN5boost10shared_ptrI18cceMonomerTemplateEEbPK10CDFragmentRKNSt3__13mapIiNS7_4pairIP6CDBondP6CDAtomEENS7_4lessIiEENS7_9allocatorINS9_IKiSE_EEEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：58 行

```asm
000000000003c1f8	sub	sp, sp, #0x50
000000000003c1fc	stp	x24, x23, [sp, #0x10]
000000000003c200	stp	x22, x21, [sp, #0x20]
000000000003c204	stp	x20, x19, [sp, #0x30]
000000000003c208	stp	x29, x30, [sp, #0x40]
000000000003c20c	add	x29, sp, #0x40
000000000003c210	mov	x19, x4
000000000003c214	mov	x21, x3
000000000003c218	mov	x22, x2
000000000003c21c	mov	x23, x1
000000000003c220	mov	x20, x8
000000000003c224	bl	__ZN5boost11make_sharedIN14SequenceWriter4NodeEJEEENS_6detail15sp_if_not_arrayIT_E4typeEDpOT0_
000000000003c228	ldr	x8, [x20]
000000000003c22c	add	x0, x8, #0x48
000000000003c230	mov	x1, x23
000000000003c234	bl	__ZN5boost10shared_ptrI18cceMonomerTemplateEaSERKS2_
000000000003c238	ldr	x8, [x20]
000000000003c23c	strb	w22, [x8, #0x90]
000000000003c240	str	x21, [x8, #0x58]
000000000003c244	ldr	x22, [x19], #0x8
000000000003c248	cmp	x22, x19
000000000003c24c	b.eq	0x3c2b4
000000000003c250	adrp	x21, 1598 ; 0x67a000
000000000003c254	ldr	x21, [x21, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000003c258	ldr	w23, [x22, #0x20]
000000000003c25c	ldr	x0, [x20]
000000000003c260	add	x1, x22, #0x28
000000000003c264	str	x1, [sp, #0x8]
000000000003c268	add	x3, sp, #0x8
000000000003c26c	mov	x4, sp
000000000003c270	mov	x2, x21
000000000003c274	bl	__ZNSt3__16__treeINS_12__value_typeIP6CDBondiEENS_19__map_value_compareIS3_S4_NS_4lessIS3_EELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIS3_JRKNS_21piecewise_construct_tENS_5tupleIJRKS3_EEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
000000000003c278	str	w23, [x0, #0x28]
000000000003c27c	ldr	x9, [x22, #0x8]
000000000003c280	cbz	x9, 0x3c294
000000000003c284	mov	x8, x9
000000000003c288	ldr	x9, [x9]
000000000003c28c	cbnz	x9, 0x3c284
000000000003c290	b	0x3c2a8
000000000003c294	ldr	x8, [x22, #0x10]
000000000003c298	ldr	x9, [x8]
000000000003c29c	cmp	x9, x22
000000000003c2a0	mov	x22, x8
000000000003c2a4	b.ne	0x3c294
000000000003c2a8	mov	x22, x8
000000000003c2ac	cmp	x8, x19
000000000003c2b0	b.ne	0x3c258
000000000003c2b4	ldp	x29, x30, [sp, #0x40]
000000000003c2b8	ldp	x20, x19, [sp, #0x30]
000000000003c2bc	ldp	x22, x21, [sp, #0x20]
000000000003c2c0	ldp	x24, x23, [sp, #0x10]
000000000003c2c4	add	sp, sp, #0x50
000000000003c2c8	ret
000000000003c2cc	mov	x19, x0
000000000003c2d0	add	x0, x20, #0x8
000000000003c2d4	bl	__ZN5boost6detail12shared_countD2Ev
000000000003c2d8	mov	x0, x19
000000000003c2dc	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `SequenceWriter::GetExternalConnectionBonds(CDAtom&) const`

- **符号原名**：`__ZNK14SequenceWriter26GetExternalConnectionBondsER6CDAtom`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：39 行

```asm
000000000003b690	sub	sp, sp, #0x40
000000000003b694	stp	x20, x19, [sp, #0x20]
000000000003b698	stp	x29, x30, [sp, #0x30]
000000000003b69c	add	x29, sp, #0x30
000000000003b6a0	mov	x20, x0
000000000003b6a4	mov	x19, x8
000000000003b6a8	mov	x8, sp
000000000003b6ac	stp	xzr, xzr, [sp, #0x8]
000000000003b6b0	add	x8, x8, #0x8
000000000003b6b4	str	x8, [sp]
000000000003b6b8	str	x1, [sp, #0x18]
000000000003b6bc	mov	x0, sp
000000000003b6c0	add	x1, sp, #0x18
000000000003b6c4	add	x2, sp, #0x18
000000000003b6c8	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000003b6cc	ldr	x0, [x20, #0x8]
000000000003b6d0	ldr	x8, [x0]
000000000003b6d4	ldr	x8, [x8, #0x10]
000000000003b6d8	blr	x8
000000000003b6dc	mov	x1, x0
000000000003b6e0	mov	x0, sp
000000000003b6e4	bl	0x573664 ; symbol stub for: __ZN11CDObjectSetI8CDObjectE12IntersectionEPKS1_
000000000003b6e8	add	x0, x20, #0x10
000000000003b6ec	mov	x1, sp
000000000003b6f0	mov	x8, x19
000000000003b6f4	bl	__ZNK19HELMCDModelAnalysis30AnalyseExternalConnectionBondsERK11CDObjectSetI8CDObjectE
000000000003b6f8	ldr	x1, [sp, #0x8]
000000000003b6fc	mov	x0, sp
000000000003b700	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000003b704	ldp	x29, x30, [sp, #0x30]
000000000003b708	ldp	x20, x19, [sp, #0x20]
000000000003b70c	add	sp, sp, #0x40
000000000003b710	ret
000000000003b714	mov	x19, x0
000000000003b718	ldr	x1, [sp, #0x8]
000000000003b71c	mov	x0, sp
000000000003b720	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000003b724	mov	x0, x19
000000000003b728	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `SequenceWriter::TranslateResidueToNode(CDAtom&) const`

- **符号原名**：`__ZNK14SequenceWriter22TranslateResidueToNodeER6CDAtom`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：29 行

```asm
000000000003bcec	sub	sp, sp, #0x50
000000000003bcf0	stp	x22, x21, [sp, #0x20]
000000000003bcf4	stp	x20, x19, [sp, #0x30]
000000000003bcf8	stp	x29, x30, [sp, #0x40]
000000000003bcfc	add	x29, sp, #0x40
000000000003bd00	mov	x19, x1
000000000003bd04	mov	x20, x0
000000000003bd08	mov	x21, x8
000000000003bd0c	add	x8, sp, #0x8
000000000003bd10	bl	__ZNK14SequenceWriter26GetExternalConnectionBondsER6CDAtom
000000000003bd14	add	x2, sp, #0x8
000000000003bd18	mov	x8, x21
000000000003bd1c	mov	x0, x20
000000000003bd20	mov	x1, x19
000000000003bd24	bl	__ZNK14SequenceWriter10CreateNodeERK6CDAtomRKNSt3__13mapIiNS3_4pairIP6CDBondPS0_EENS3_4lessIiEENS3_9allocatorINS5_IKiS9_EEEEEE
000000000003bd28	ldr	x1, [sp, #0x10]
000000000003bd2c	add	x0, sp, #0x8
000000000003bd30	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_4pairIP6CDBondP6CDAtomEEEENS_19__map_value_compareIiS8_NS_4lessIiEELb1EEENS_9allocatorIS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
000000000003bd34	ldp	x29, x30, [sp, #0x40]
000000000003bd38	ldp	x20, x19, [sp, #0x30]
000000000003bd3c	ldp	x22, x21, [sp, #0x20]
000000000003bd40	add	sp, sp, #0x50
000000000003bd44	ret
000000000003bd48	mov	x19, x0
000000000003bd4c	ldr	x1, [sp, #0x10]
000000000003bd50	add	x0, sp, #0x8
000000000003bd54	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_4pairIP6CDBondP6CDAtomEEEENS_19__map_value_compareIiS8_NS_4lessIiEELb1EEENS_9allocatorIS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
000000000003bd58	mov	x0, x19
000000000003bd5c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `SequenceWriter::GetExternalConnectionBonds(CDObjectSet<CDObject>&) const`

- **符号原名**：`__ZNK14SequenceWriter26GetExternalConnectionBondsER11CDObjectSetI8CDObjectE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：21 行

```asm
000000000003b2f4	stp	x22, x21, [sp, #-0x30]!
000000000003b2f8	stp	x20, x19, [sp, #0x10]
000000000003b2fc	stp	x29, x30, [sp, #0x20]
000000000003b300	add	x29, sp, #0x20
000000000003b304	mov	x19, x1
000000000003b308	mov	x20, x0
000000000003b30c	mov	x21, x8
000000000003b310	ldr	x0, [x0, #0x8]
000000000003b314	ldr	x8, [x0]
000000000003b318	ldr	x8, [x8, #0x10]
000000000003b31c	blr	x8
000000000003b320	mov	x1, x0
000000000003b324	mov	x0, x19
000000000003b328	bl	0x573664 ; symbol stub for: __ZN11CDObjectSetI8CDObjectE12IntersectionEPKS1_
000000000003b32c	add	x0, x20, #0x10
000000000003b330	mov	x8, x21
000000000003b334	mov	x1, x19
000000000003b338	ldp	x29, x30, [sp, #0x20]
000000000003b33c	ldp	x20, x19, [sp, #0x10]
000000000003b340	ldp	x22, x21, [sp], #0x30
000000000003b344	b	__ZNK19HELMCDModelAnalysis30AnalyseExternalConnectionBondsERK11CDObjectSetI8CDObjectE
```

### `SequenceWriter::IsFragmentaryMonomer(CDObjectSet<CDObject>) const`

- **符号原名**：`__ZNK14SequenceWriter20IsFragmentaryMonomerE11CDObjectSetI8CDObjectE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：18 行

```asm
000000000003b648	stp	x20, x19, [sp, #-0x20]!
000000000003b64c	stp	x29, x30, [sp, #0x10]
000000000003b650	add	x29, sp, #0x10
000000000003b654	mov	x19, x1
000000000003b658	ldr	x20, [x1, #0x10]
000000000003b65c	ldr	x0, [x0, #0x8]
000000000003b660	ldr	x8, [x0]
000000000003b664	ldr	x8, [x8, #0x10]
000000000003b668	blr	x8
000000000003b66c	mov	x1, x0
000000000003b670	mov	x0, x19
000000000003b674	bl	0x573664 ; symbol stub for: __ZN11CDObjectSetI8CDObjectE12IntersectionEPKS1_
000000000003b678	ldr	x8, [x19, #0x10]
000000000003b67c	cmp	x20, x8
000000000003b680	cset	w0, ne
000000000003b684	ldp	x29, x30, [sp, #0x10]
000000000003b688	ldp	x20, x19, [sp], #0x20
000000000003b68c	ret
```

### `SequenceWriter::WriteHELM(CdSelection const&)`

- **符号原名**：`__ZN14SequenceWriter9WriteHELMERK11CdSelection`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：11 行

```asm
000000000003f150	stp	x20, x19, [sp, #-0x20]!
000000000003f154	stp	x29, x30, [sp, #0x10]
000000000003f158	add	x29, sp, #0x10
000000000003f15c	mov	x19, x0
000000000003f160	mov	x20, x8
000000000003f164	bl	__ZN14SequenceWriter21InitializeBioMoleculeERK11CdSelection
000000000003f168	ldr	x0, [x19, #0x18]
000000000003f16c	mov	x8, x20
000000000003f170	ldp	x29, x30, [sp, #0x10]
000000000003f174	ldp	x20, x19, [sp], #0x20
000000000003f178	b	0x574c30 ; symbol stub for: __ZNK14cceBioMolecule18GenerateHELMStringEv
```

### `SequenceWriter::WriteFASTA(CdSelection const&)`

- **符号原名**：`__ZN14SequenceWriter10WriteFASTAERK11CdSelection`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：11 行

```asm
000000000003f17c	stp	x20, x19, [sp, #-0x20]!
000000000003f180	stp	x29, x30, [sp, #0x10]
000000000003f184	add	x29, sp, #0x10
000000000003f188	mov	x19, x0
000000000003f18c	mov	x20, x8
000000000003f190	bl	__ZN14SequenceWriter21InitializeBioMoleculeERK11CdSelection
000000000003f194	ldr	x0, [x19, #0x18]
000000000003f198	mov	x8, x20
000000000003f19c	ldp	x29, x30, [sp, #0x10]
000000000003f1a0	ldp	x20, x19, [sp], #0x20
000000000003f1a4	b	0x574c3c ; symbol stub for: __ZNK14cceBioMolecule19GenerateFASTAStringEv
```

### `SequenceWriter::GetBioMolecule() const`

- **符号原名**：`__ZNK14SequenceWriter14GetBioMoleculeEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：7 行

```asm
000000000003f2f4	ldp	x10, x9, [x0, #0x18]
000000000003f2f8	stp	x10, x9, [x8]
000000000003f2fc	cbz	x9, 0x3f30c
000000000003f300	add	x8, x9, #0x8
000000000003f304	mov	w9, #0x1
000000000003f308	ldadd	w9, w8, [x8]
000000000003f30c	ret
```

### `SequenceWriter::SequenceWriter()`

- **符号原名**：`__ZN14SequenceWriterC2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：6 行

```asm
000000000003a68c	mov	w8, #0x101
000000000003a690	strh	w8, [x0]
000000000003a694	strb	wzr, [x0, #0x2]
000000000003a698	str	xzr, [x0, #0x8]
000000000003a69c	stp	xzr, xzr, [x0, #0x18]
000000000003a6a0	ret
```

### `SequenceWriter::SequenceWriter()`

- **符号原名**：`__ZN14SequenceWriterC1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：6 行

```asm
000000000003a6a4	mov	w8, #0x101
000000000003a6a8	strh	w8, [x0]
000000000003a6ac	strb	wzr, [x0, #0x2]
000000000003a6b0	str	xzr, [x0, #0x8]
000000000003a6b4	stp	xzr, xzr, [x0, #0x18]
000000000003a6b8	ret
```

