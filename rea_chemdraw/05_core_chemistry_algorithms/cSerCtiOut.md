# 类反汇编规范：`cSerCtiOut`

- **所属子系统**：`05_core_chemistry_algorithms`
- **二进制来源**：`CoreChemistry`
- **方法总数**：81

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `cSerCtiOut::SetStructure(ccMoleculeOrReaction const&, std::__1::map<ccMolecule const*, ccSetArray, std::__1::less<ccMolecule const*>, std::__1::allocator<std::__1::pair<ccMolecule const* const, ccSetArray>>> const*)` | 146 | Complex |
| `cSerCtiOut::operator==(cSerCtiOut const&) const` | 15 | Medium |
| `cSerCtiOut::CodeForNthFrag(int) const` | 4 | Trivial/Inline |
| `cSerCtiOut::Dump() const` | 554 | Complex |
| `cSerCtiOut::FromFragment::operator<(cSerCtiOut::FromFragment const&) const` | 197 | Complex |
| `cSerCtiOut::MI_DefineHeaderInfo(ccMoleculeOrReaction const&)` | 53 | Complex |
| `cSerCtiOut::Reinitialize()` | 34 | Complex |
| `cSerCtiOut::MI_Struct_to_Intermed(ccMoleculeOrReaction const&, ccErr**)` | 79 | Complex |
| `cSerCtiOut::GenerateFromMol(ccMolecule const*, ccSetArray const*)` | 38 | Complex |
| `cSerCtiOut::NumFragments() const` | 18 | Medium |
| `cSerCtiOut::MI_GenerateFragments(ccMoleculeOrReaction const&)` | 31 | Medium |
| `cSerCtiOut::MI_Write_LeadGlob(ccMoleculeOrReaction const&) const` | 285 | Complex |
| `cSerCtiOut::MI_Struct_to_Intermed_Fragments(ccMoleculeOrReaction const&)` | 88 | Complex |
| `cSerCtiOut::MI_Write_TrailGlob(ccMoleculeOrReaction const&)` | 92 | Complex |
| `cSerCtiOut::MI_CanonicalizeFragmentOrder(std::__1::vector<cSerCtiOut::FromFragment, std::__1::allocator<cSerCtiOut::FromFragment>>&)` | 108 | Complex |
| `cSerCtiOut::FromFragment::SetCanonicalBits(cSerCtiOut*)` | 119 | Complex |
| `cSerCtiOut::MI_GetFragsOfOneUnit(cSerCtiOut::FromUnit&, std::__1::vector<ccMolecule*, std::__1::allocator<ccMolecule*>> const&)` | 97 | Complex |
| `cSerCtiOut::MI_GenerateFragmentsOfComponent(ccMolecule const*, std::__1::vector<cSerCtiOut::FromFragment, std::__1::allocator<cSerCtiOut::FromFragment>>&)` | 613 | Complex |
| `cSerCtiOut::MI_GenerateFragmentsOfReaction(ccReaction const*)` | 1166 | Complex |
| `cSerCtiOut::MI_GenerateFragmentsOfMolecule(ccMolecule const*)` | 50 | Complex |
| `cSerCtiOut::MI_EncodeFragment(cSerCtiOut::FromFragment const&, int, ccStreamPacker&)` | 880 | Complex |
| `cSerCtiOut::MI_PerceiveAtom(ccMolecule const&, int, AtomInfo&)` | 212 | Complex |
| `cSerCtiOut::MI_TraceCanonicalPath_F(cSerCtiOut::FromFragment const&, ccPathThroughStructure&)` | 1019 | Complex |
| `cSerCtiOut::MI_WriteOriginalAbNum_NonCanonical(cSerCtiOut::FromMol const&, ccStreamPacker&, ccPathThroughStructure const&, int, int)` | 129 | Complex |
| `cSerCtiOut::MI_WriteBond(ccMolecule const&, ccStreamPacker&, int)` | 157 | Complex |
| `cSerCtiOut::MI_WriteAtom(cSerCtiOut::FromMol const&, ccStreamPacker&, int, bool, ccPathThroughStructure*)` | 583 | Complex |
| `cSerCtiOut::MI_WriteTautomericInfo(cSerCtiOut::FromMol const&, ccPathThroughStructure const&, int, int, ccSet const&, ccStreamPacker&)` | 606 | Complex |
| `cSerCtiOut::MI_WriteCoordinates(cSerCtiOut::FromMol const&, ccPathThroughStructure const&, int, ccStreamPacker&)` | 79 | Complex |
| `cSerCtiOut::MI_Write_CrossFragmentProperties(ccMoleculeOrReaction const&, ccStreamPacker&, ccPathThroughStructure*)` | 625 | Complex |
| `cSerCtiOut::FromFragment::IsFullFrag() const` | 40 | Complex |
| `cSerCtiOut::MI_SortNeighborAtoms(ccSet const&, std::__1::vector<int, std::__1::allocator<int>> const&, std::__1::vector<int, std::__1::allocator<int>>&)` | 195 | Complex |
| `cSerCtiOut::DumpBitStream(ccStreamPacker const&, char const*)` | 63 | Complex |
| `cSerCtiOut::MI_ComponentAtom_to_CanonicalIndex_W_or_F(ccMolecule const*, int, ccPathThroughStructure*, bool) const` | 47 | Complex |
| `cSerCtiOut::MI_ComponentAtom_to_CanonicalIndex_W_or_F(ccMolecule const*, ccSet const&, ccPathThroughStructure*) const` | 45 | Complex |
| `cSerCtiOut::MI_ComponentBond_to_CanonicalIndex_W_or_F(ccMolecule const*, int, ccPathThroughStructure*, bool) const` | 32 | Medium |
| `cSerCtiOut::MI_ComponentBond_to_CanonicalIndex_W_or_F(ccMolecule const*, ccSet const&, ccPathThroughStructure*) const` | 48 | Complex |
| `cSerCtiOut::MI_AtomsHCountCanBeOmitted(ccMolecule const&, int) const` | 121 | Complex |
| `cSerCtiOut::MI_Write_ReactionInfo(ccStreamPacker&, ccReaction const*)` | 949 | Complex |
| `cSerCtiOut::MI_ComponentBond_to_CanonicalIndex_W(ccMolecule const*, int, bool) const` | 25 | Medium |
| `cSerCtiOut::MI_WriteSuperatom(ccStreamPacker&, ccMolecule const*, ccSuperatom const&, ccPathThroughStructure*)` | 163 | Complex |
| `cSerCtiOut::MI_WriteBondOrder(ccStreamPacker&, ccBondCode) const` | 33 | Complex |
| `cSerCtiOut::MI_WriteGeom3d(ccStreamPacker&, ccMolecule const*, ccGeom3d const&, ccPathThroughStructure*)` | 124 | Complex |
| `cSerCtiOut::MI_WriteOneConstraint(ccStreamPacker&, ccMolecule const*, ccConstraint const&, ccPathThroughStructure*)` | 159 | Complex |
| `cSerCtiOut::MI_WriteOneMoleculeProperty(ccStreamPacker&, ccMolecule const*, ccMoleculeProperty const*, ccPathThroughStructure*)` | 423 | Complex |
| `cSerCtiOut::MI_WriteRGroupTable(ccStreamPacker&, ccRGroupTable const&)` | 122 | Complex |
| `cSerCtiOut::MI_WriteRGroup(ccStreamPacker&, ccRGroup const&)` | 64 | Complex |
| `cSerCtiOut::~cSerCtiOut()` | 1 | Trivial/Inline |
| `cSerCtiOut::~cSerCtiOut()` | 5 | Medium |
| `cSerCtiOut::SetStructure(ccMolecule const&, ccSet const&, ccSet const&, std::__1::vector<int, std::__1::allocator<int>> const&, std::__1::vector<int, std::__1::allocator<int>> const&, ccSetArray const*)` | 1 | Trivial/Inline |
| `cSerCtiOut::FromMol::SetNumAtomsEarlier(int)` | 1 | Trivial/Inline |
| `cSerCtiOut::FromMol::SetNumBondsEarlier(int)` | 1 | Trivial/Inline |
| `cSerCtiOut::FromMol::GetNumAtomsEarlier() const` | 2 | Trivial/Inline |
| `cSerCtiOut::FromMol::GetNumBondsEarlier() const` | 2 | Trivial/Inline |
| `cSerCtiOut::cSerCtiOut(unsigned short, unsigned int, bool, bool)` | 47 | Complex |
| `cSerCtiOut::FromMol::FromMol(ccMolecule const*, ccSet const&, ccSet const&)` | 27 | Medium |
| `cSerCtiOut::FromMol::~FromMol()` | 17 | Medium |
| `cSerCtiOut::FromMol::~FromMol()` | 17 | Medium |
| `cSerCtiOut::FromMol::OrderAtomsCanonically() const` | 2 | Trivial/Inline |
| `cSerCtiOut::FromMol::HighestPriorityAtomOf(ccSet const&) const` | 3 | Trivial/Inline |
| `cSerCtiOut::FromMol::HighestPriorityBondOf(ccSet const&) const` | 3 | Trivial/Inline |
| `cSerCtiOut::FromMol::SortAtomsByPriority(ccSet const&, std::__1::vector<int, std::__1::allocator<int>>&) const` | 1 | Trivial/Inline |
| `cSerCtiOut::FromMol::FragmentPriorityCompare(ccSet const&, ccSet const&) const` | 2 | Trivial/Inline |
| `cSerCtiOut::FromMol::FromMol(ccMolecule const*)` | 46 | Complex |
| `cSerCtiOut::FromMolNonCanonical::~FromMolNonCanonical()` | 17 | Medium |
| `cSerCtiOut::FromMolNonCanonical::~FromMolNonCanonical()` | 17 | Medium |
| `cSerCtiOut::FromMolNonCanonical::SetNumAtomsEarlier(int)` | 2 | Trivial/Inline |
| `cSerCtiOut::FromMolNonCanonical::SetNumBondsEarlier(int)` | 2 | Trivial/Inline |
| `cSerCtiOut::FromMolNonCanonical::GetNumAtomsEarlier() const` | 2 | Trivial/Inline |
| `cSerCtiOut::FromMolNonCanonical::GetNumBondsEarlier() const` | 2 | Trivial/Inline |
| `cSerCtiOut::FromFragment::FromFragment(cSerCtiOut::FromMol*, ccSet const&, ccSet const&)` | 61 | Complex |
| `cSerCtiOut::FromFragment::~FromFragment()` | 22 | Medium |
| `cSerCtiOut::~cSerCtiOut()` | 60 | Complex |
| `cSerCtiOut::FromFragment* std::__1::__partition_with_equals_on_left[abi:ue170006]<std::__1::_ClassicAlgPolicy, cSerCtiOut::FromFragment*, std::__1::__less<void, void>&>(cSerCtiOut::FromFragment*, cSerCtiOut::FromFragment*, std::__1::__less<void, void>&)` | 91 | Complex |
| `cSerCtiOut::FromFragment::operator=(cSerCtiOut::FromFragment const&)` | 72 | Complex |
| `cSerCtiOut::FromFragment::FromFragment(cSerCtiOut::FromFragment const&)` | 43 | Complex |
| `cSerCtiOut::FromFragment* std::__1::__partial_sort_impl[abi:ue170006]<std::__1::_ClassicAlgPolicy, std::__1::__less<void, void>&, cSerCtiOut::FromFragment*, cSerCtiOut::FromFragment*>(cSerCtiOut::FromFragment*, cSerCtiOut::FromFragment*, cSerCtiOut::FromFragment*, std::__1::__less<void, void>&)` | 64 | Complex |
| `cSerCtiOut::FromFragment* std::__1::__floyd_sift_down[abi:ue170006]<std::__1::_ClassicAlgPolicy, std::__1::__less<void, void>&, cSerCtiOut::FromFragment*>(cSerCtiOut::FromFragment*, std::__1::__less<void, void>&, std::__1::iterator_traits<cSerCtiOut::FromFragment*>::difference_type)` | 43 | Complex |
| `cSerCtiOut::FromFragment* std::__1::__uninitialized_allocator_copy_impl[abi:ue170006]<std::__1::allocator<cSerCtiOut::FromFragment>, cSerCtiOut::FromFragment*, cSerCtiOut::FromFragment*, cSerCtiOut::FromFragment*>(std::__1::allocator<cSerCtiOut::FromFragment>&, cSerCtiOut::FromFragment*, cSerCtiOut::FromFragment*, cSerCtiOut::FromFragment*)` | 32 | Medium |
| `cSerCtiOut::FromUnit* std::__1::__partition_with_equals_on_left[abi:ue170006]<std::__1::_ClassicAlgPolicy, cSerCtiOut::FromUnit*, std::__1::__less<void, void>&>(cSerCtiOut::FromUnit*, cSerCtiOut::FromUnit*, std::__1::__less<void, void>&)` | 133 | Complex |
| `cSerCtiOut::FromUnit* std::__1::__partial_sort_impl[abi:ue170006]<std::__1::_ClassicAlgPolicy, std::__1::__less<void, void>&, cSerCtiOut::FromUnit*, cSerCtiOut::FromUnit*>(cSerCtiOut::FromUnit*, cSerCtiOut::FromUnit*, cSerCtiOut::FromUnit*, std::__1::__less<void, void>&)` | 79 | Complex |
| `cSerCtiOut::FromUnit* std::__1::__floyd_sift_down[abi:ue170006]<std::__1::_ClassicAlgPolicy, std::__1::__less<void, void>&, cSerCtiOut::FromUnit*>(cSerCtiOut::FromUnit*, std::__1::__less<void, void>&, std::__1::iterator_traits<cSerCtiOut::FromUnit*>::difference_type)` | 54 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `cSerCtiOut::MI_GenerateFragmentsOfReaction(ccReaction const*)`

- **符号原名**：`__ZN10cSerCtiOut30MI_GenerateFragmentsOfReactionEPK10ccReaction`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：1166 行

```asm
000000000005e4e8	sub	sp, sp, #0x120
000000000005e4ec	stp	x28, x27, [sp, #0xc0]
000000000005e4f0	stp	x26, x25, [sp, #0xd0]
000000000005e4f4	stp	x24, x23, [sp, #0xe0]
000000000005e4f8	stp	x22, x21, [sp, #0xf0]
000000000005e4fc	stp	x20, x19, [sp, #0x100]
000000000005e500	stp	x29, x30, [sp, #0x110]
000000000005e504	add	x29, sp, #0x110
000000000005e508	mov	x20, x1
000000000005e50c	mov	x19, x0
000000000005e510	ldr	x22, [x0, #0x2b0]
000000000005e514	ldr	x21, [x0, #0x2a8]
000000000005e518	cmp	x22, x21
000000000005e51c	b.eq	0x5e534
000000000005e520	sub	x22, x22, #0x18
000000000005e524	str	x22, [sp, #0x70]
000000000005e528	add	x0, sp, #0x70
000000000005e52c	bl	__ZNSt3__16vectorIN10cSerCtiOut12FromFragmentENS_9allocatorIS2_EEE16__destroy_vectorclB8ue170006Ev
000000000005e530	b	0x5e518
000000000005e534	str	x21, [x19, #0x2b0]
000000000005e538	stp	xzr, xzr, [x29, #-0x80]
000000000005e53c	stur	xzr, [x29, #-0x70]
000000000005e540	ldp	x22, x8, [x20, #0xd0]
000000000005e544	cmp	x22, x8
000000000005e548	b.eq	0x5e608
000000000005e54c	add	x23, sp, #0x70
000000000005e550	mov	x24, #-0x5555555555555556
000000000005e554	movk	x24, #0xaaab
000000000005e558	mov	x25, x22
000000000005e55c	ldr	x8, [x20, #0xd0]
000000000005e560	sub	x8, x22, x8
000000000005e564	lsr	x8, x8, #3
000000000005e568	stp	xzr, xzr, [sp, #0x78]
000000000005e56c	str	xzr, [sp, #0x70]
000000000005e570	str	w8, [sp, #0x88]
000000000005e574	ldr	x2, [x25]
000000000005e578	add	x1, sp, #0x70
000000000005e57c	mov	x0, x19
000000000005e580	bl	__ZN10cSerCtiOut20MI_GetFragsOfOneUnitERNS_8FromUnitERKNSt3__16vectorIP10ccMoleculeNS2_9allocatorIS5_EEEE
000000000005e584	ldp	x21, x8, [x29, #-0x78]
000000000005e588	cmp	x21, x8
000000000005e58c	b.eq	0x5e5c4
000000000005e590	stp	xzr, xzr, [x21, #0x8]
000000000005e594	str	xzr, [x21]
000000000005e598	ldp	x1, x2, [sp, #0x70]
000000000005e59c	sub	x8, x2, x1
000000000005e5a0	asr	x8, x8, #3
000000000005e5a4	mul	x3, x8, x24
000000000005e5a8	mov	x0, x21
000000000005e5ac	bl	__ZNSt3__16vectorINS0_IN10cSerCtiOut12FromFragmentENS_9allocatorIS2_EEEENS3_IS5_EEE16__init_with_sizeB8ue170006IPS5_S9_EEvT_T0_m
000000000005e5b0	ldr	w8, [sp, #0x88]
000000000005e5b4	str	w8, [x21, #0x18]
000000000005e5b8	add	x8, x21, #0x20
000000000005e5bc	stur	x8, [x29, #-0x78]
000000000005e5c0	b	0x5e5d0
000000000005e5c4	sub	x0, x29, #0x80
000000000005e5c8	add	x1, sp, #0x70
000000000005e5cc	bl	__ZNSt3__16vectorIN10cSerCtiOut8FromUnitENS_9allocatorIS2_EEE21__push_back_slow_pathIRKS2_EEvOT_
000000000005e5d0	ldr	x8, [x25], #0x8
000000000005e5d4	ldp	x8, x9, [x8]
000000000005e5d8	sub	x8, x9, x8
000000000005e5dc	lsr	x8, x8, #3
000000000005e5e0	ldr	w9, [x19, #0xb8]
000000000005e5e4	add	w8, w9, w8
000000000005e5e8	str	w8, [x19, #0xb8]
000000000005e5ec	str	x23, [sp, #0x58]
000000000005e5f0	add	x0, sp, #0x58
000000000005e5f4	bl	__ZNSt3__16vectorINS0_IN10cSerCtiOut12FromFragmentENS_9allocatorIS2_EEEENS3_IS5_EEE16__destroy_vectorclB8ue170006Ev
000000000005e5f8	ldr	x8, [x20, #0xd8]
000000000005e5fc	add	x22, x22, #0x8
000000000005e600	cmp	x25, x8
000000000005e604	b.ne	0x5e55c
000000000005e608	ldrb	w8, [x19, #0x9]
000000000005e60c	cbz	w8, 0x5e61c
000000000005e610	mov	x0, x20
000000000005e614	bl	__ZNK10ccReaction16IsLinearReactionEv
000000000005e618	tbz	w0, #0x0, 0x5e624
000000000005e61c	mov	w25, #0x0
000000000005e620	b	0x5e654
000000000005e624	ldp	x0, x1, [x29, #-0x80]
000000000005e628	subs	x8, x1, x0
000000000005e62c	asr	x8, x8, #5
000000000005e630	clz	x8, x8
000000000005e634	mov	w9, #0x7e
000000000005e638	sub	x8, x9, x8, lsl #1
000000000005e63c	cmp	x1, x0
000000000005e640	csel	x3, xzr, x8, eq
000000000005e644	add	x2, sp, #0x58
000000000005e648	mov	w4, #0x1
000000000005e64c	bl	__ZNSt3__111__introsortINS_17_ClassicAlgPolicyERNS_6__lessIvvEEPN10cSerCtiOut8FromUnitELb0EEEvT1_S8_T0_NS_15iterator_traitsIS8_E15difference_typeEb
000000000005e650	mov	w25, #0x1
000000000005e654	ldp	x9, x8, [x29, #-0x80]
000000000005e658	sub	x8, x8, x9
000000000005e65c	asr	x8, x8, #5
000000000005e660	add	x1, x8, #0x1
000000000005e664	add	x0, sp, #0x58
000000000005e668	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEEC2Em
000000000005e66c	add	x21, x19, #0x2a8
000000000005e670	ldp	x23, x8, [x29, #-0x80]
000000000005e674	cmp	x23, x8
000000000005e678	b.eq	0x5e7f4
000000000005e67c	mov	w24, #0x4
000000000005e680	ldrsw	x8, [x23, #0x18]
000000000005e684	ldur	x9, [x29, #-0x80]
000000000005e688	cbz	w25, 0x5e69c
000000000005e68c	sub	x10, x23, x9
000000000005e690	lsr	x10, x10, #5
000000000005e694	ldr	x11, [sp, #0x58]
000000000005e698	str	w10, [x11, x8, lsl #2]
000000000005e69c	cmp	x23, x9
000000000005e6a0	b.eq	0x5e6ac
000000000005e6a4	mov	w8, #0x0
000000000005e6a8	b	0x5e6c8
000000000005e6ac	ldr	x9, [x20, #0xd0]
000000000005e6b0	ldr	x8, [x9, x8, lsl #3]
000000000005e6b4	ldr	x9, [x20, #0xe8]
000000000005e6b8	ldr	x9, [x9]
000000000005e6bc	ldr	x9, [x9]
000000000005e6c0	cmp	x8, x9
000000000005e6c4	cset	w8, eq
000000000005e6c8	ldp	x22, x1, [x23]
000000000005e6cc	cmp	x22, x1
000000000005e6d0	b.eq	0x5e7d4
000000000005e6d4	mov	w26, #0x0
000000000005e6d8	ldp	x27, x9, [x22]
000000000005e6dc	cmp	x27, x9
000000000005e6e0	b.eq	0x5e7bc
000000000005e6e4	mov	w9, #0x0
000000000005e6e8	tbz	w8, #0x0, 0x5e734
000000000005e6ec	ldrh	w8, [x19, #0xc]
000000000005e6f0	cmp	w8, #0x1c
000000000005e6f4	b.lo	0x5e72c
000000000005e6f8	ldr	x8, [x27]
000000000005e6fc	ldr	x1, [x8, #0x8]
000000000005e700	mov	x0, x20
000000000005e704	bl	__ZNK10ccReaction12IsAboveArrowEPK10ccMolecule
000000000005e708	tbnz	w0, #0x0, 0x5e764
000000000005e70c	ldrh	w8, [x19, #0xc]
000000000005e710	cmp	w8, #0x1c
000000000005e714	b.lo	0x5e72c
000000000005e718	ldr	x8, [x27]
000000000005e71c	ldr	x1, [x8, #0x8]
000000000005e720	mov	x0, x20
000000000005e724	bl	__ZNK10ccReaction12IsBelowArrowEPK10ccMolecule
000000000005e728	tbnz	w0, #0x0, 0x5e78c
000000000005e72c	mov	w9, #0x0
000000000005e730	b	0x5e798
000000000005e734	orr	w8, w9, w26
000000000005e738	tst	w9, #0x1
000000000005e73c	csel	w9, wzr, w24, ne
000000000005e740	tbnz	w8, #0x0, 0x5e798
000000000005e744	ldrh	w8, [x19, #0xc]
000000000005e748	cmp	w8, #0x1c
000000000005e74c	b.lo	0x5e794
000000000005e750	ldr	x8, [x27]
000000000005e754	ldr	x1, [x8, #0x8]
000000000005e758	mov	x0, x20
000000000005e75c	bl	__ZNK10ccReaction12IsAboveArrowEPK10ccMolecule
000000000005e760	tbz	w0, #0x0, 0x5e76c
000000000005e764	mov	w9, #0x2
000000000005e768	b	0x5e798
000000000005e76c	ldrh	w8, [x19, #0xc]
000000000005e770	cmp	w8, #0x1c
000000000005e774	b.lo	0x5e794
000000000005e778	ldr	x8, [x27]
000000000005e77c	ldr	x1, [x8, #0x8]
000000000005e780	mov	x0, x20
000000000005e784	bl	__ZNK10ccReaction12IsBelowArrowEPK10ccMolecule
000000000005e788	tbz	w0, #0x0, 0x5e794
000000000005e78c	mov	w9, #0x3
000000000005e790	b	0x5e798
000000000005e794	mov	w9, #0x1
000000000005e798	mov	w8, #0x0
000000000005e79c	str	w9, [x27, #0xbc]
000000000005e7a0	add	x27, x27, #0x100
000000000005e7a4	ldr	x10, [x22, #0x8]
000000000005e7a8	mov	w9, #0x1
000000000005e7ac	cmp	x27, x10
000000000005e7b0	b.ne	0x5e6e8
000000000005e7b4	mov	w8, #0x0
000000000005e7b8	ldr	x1, [x23, #0x8]
000000000005e7bc	add	x22, x22, #0x18
000000000005e7c0	mov	w26, #0x1
000000000005e7c4	cmp	x22, x1
000000000005e7c8	b.ne	0x5e6d8
000000000005e7cc	ldr	x22, [x23]
000000000005e7d0	b	0x5e7d8
000000000005e7d4	mov	x1, x22
000000000005e7d8	mov	x0, x22
000000000005e7dc	mov	x2, x21
000000000005e7e0	bl	__ZNSt3__121__unwrap_and_dispatchB8ue170006INS_10__overloadINS_11__copy_loopINS_17_ClassicAlgPolicyEEENS_14__copy_trivialEEENS_11__wrap_iterIPNS_6vectorIN10cSerCtiOut12FromFragmentENS_9allocatorISA_EEEEEESF_NS_20back_insert_iteratorINS8_ISD_NSB_ISD_EEEEEELi0EEENS_4pairIT0_T2_EESL_T1_SM_
000000000005e7e4	add	x23, x23, #0x20
000000000005e7e8	ldur	x8, [x29, #-0x78]
000000000005e7ec	cmp	x23, x8
000000000005e7f0	b.ne	0x5e680
000000000005e7f4	ldrh	w8, [x19, #0xc]
000000000005e7f8	cmp	w8, #0x1c
000000000005e7fc	b.ls	0x5e8c8
000000000005e800	mov	x0, x20
000000000005e804	bl	__ZNK10ccReaction16IsLinearReactionEv
000000000005e808	tbnz	w0, #0x0, 0x5e8c8
000000000005e80c	add	x8, sp, #0x40
000000000005e810	mov	x0, x20
000000000005e814	bl	__ZNK10ccReaction23GetComponentsNotInUnitsEv
000000000005e818	ldp	x0, x8, [sp, #0x40]
000000000005e81c	cmp	x0, x8
000000000005e820	b.eq	0x5e8bc
000000000005e824	stp	xzr, xzr, [sp, #0x70]
000000000005e828	str	xzr, [sp, #0x80]
000000000005e82c	mov	w8, #-0x1
000000000005e830	str	w8, [sp, #0x88]
000000000005e834	add	x22, sp, #0x70
000000000005e838	add	x1, sp, #0x70
000000000005e83c	add	x2, sp, #0x40
000000000005e840	mov	x0, x19
000000000005e844	bl	__ZN10cSerCtiOut20MI_GetFragsOfOneUnitERNS_8FromUnitERKNSt3__16vectorIP10ccMoleculeNS2_9allocatorIS5_EEEE
000000000005e848	ldp	x9, x8, [sp, #0x40]
000000000005e84c	sub	x8, x8, x9
000000000005e850	lsr	x8, x8, #3
000000000005e854	ldr	w9, [x19, #0xb8]
000000000005e858	add	w8, w9, w8
000000000005e85c	str	w8, [x19, #0xb8]
000000000005e860	ldp	x0, x1, [sp, #0x70]
000000000005e864	cmp	x0, x1
000000000005e868	b.eq	0x5e8a0
000000000005e86c	mov	x8, x0
000000000005e870	ldp	x9, x10, [x8]
000000000005e874	cmp	x9, x10
000000000005e878	b.eq	0x5e894
000000000005e87c	mov	w11, #0x5
000000000005e880	str	w11, [x9, #0xbc]
000000000005e884	mov	w11, #0x0
000000000005e888	add	x9, x9, #0x100
000000000005e88c	cmp	x9, x10
000000000005e890	b.ne	0x5e880
000000000005e894	add	x8, x8, #0x18
000000000005e898	cmp	x8, x1
000000000005e89c	b.ne	0x5e870
000000000005e8a0	mov	x2, x21
000000000005e8a4	bl	__ZNSt3__121__unwrap_and_dispatchB8ue170006INS_10__overloadINS_11__copy_loopINS_17_ClassicAlgPolicyEEENS_14__copy_trivialEEENS_11__wrap_iterIPNS_6vectorIN10cSerCtiOut12FromFragmentENS_9allocatorISA_EEEEEESF_NS_20back_insert_iteratorINS8_ISD_NSB_ISD_EEEEEELi0EEENS_4pairIT0_T2_EESL_T1_SM_
000000000005e8a8	add	x8, sp, #0x70
000000000005e8ac	str	x8, [sp, #0x28]
000000000005e8b0	add	x0, sp, #0x28
000000000005e8b4	bl	__ZNSt3__16vectorINS0_IN10cSerCtiOut12FromFragmentENS_9allocatorIS2_EEEENS3_IS5_EEE16__destroy_vectorclB8ue170006Ev
000000000005e8b8	ldr	x0, [sp, #0x40]
000000000005e8bc	cbz	x0, 0x5e8c8
000000000005e8c0	str	x0, [sp, #0x48]
000000000005e8c4	bl	0x889280 ; symbol stub for: __ZdlPv
000000000005e8c8	ldp	x9, x8, [x20, #0xe8]
000000000005e8cc	cmp	x9, x8
; ... (truncated 916 instructions)
```

### `cSerCtiOut::MI_TraceCanonicalPath_F(cSerCtiOut::FromFragment const&, ccPathThroughStructure&)`

- **符号原名**：`__ZN10cSerCtiOut23MI_TraceCanonicalPath_FERKNS_12FromFragmentER22ccPathThroughStructure`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：1019 行

```asm
0000000000060f84	stp	x28, x27, [sp, #-0x60]!
0000000000060f88	stp	x26, x25, [sp, #0x10]
0000000000060f8c	stp	x24, x23, [sp, #0x20]
0000000000060f90	stp	x22, x21, [sp, #0x30]
0000000000060f94	stp	x20, x19, [sp, #0x40]
0000000000060f98	stp	x29, x30, [sp, #0x50]
0000000000060f9c	add	x29, sp, #0x50
0000000000060fa0	sub	sp, sp, #0x220
0000000000060fa4	mov	x20, x2
0000000000060fa8	mov	x22, x1
0000000000060fac	mov	x21, x0
0000000000060fb0	sub	x19, x29, #0xb0
0000000000060fb4	mov	x10, x2
0000000000060fb8	ldr	x8, [x10, #0x10]!
0000000000060fbc	str	x8, [x10, #0x8]
0000000000060fc0	mov	x9, x10
0000000000060fc4	ldr	x8, [x9, #0x18]!
0000000000060fc8	str	x9, [sp, #0x58]
0000000000060fcc	str	x10, [sp, #0x40]
0000000000060fd0	str	x8, [x10, #0x20]
0000000000060fd4	ldr	x8, [x1]
0000000000060fd8	ldr	x0, [x8, #0x8]
0000000000060fdc	str	x0, [sp, #0x90]
0000000000060fe0	mov	w1, #0x20
0000000000060fe4	mov	w2, #0x10
0000000000060fe8	mov	w3, #0x0
0000000000060fec	mov	x4, #0x0
0000000000060ff0	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
0000000000060ff4	stp	x22, x0, [sp, #0x70]
0000000000060ff8	stp	xzr, xzr, [x29, #-0x80]
0000000000060ffc	stur	xzr, [x29, #-0x70]
0000000000061000	movi.2d	v0, #0000000000000000
0000000000061004	stp	q0, q0, [x19, #0x10]
0000000000061008	str	q0, [x19]
000000000006100c	ldr	x0, [x22], #0x8
0000000000061010	ldr	x8, [x0]
0000000000061014	ldr	x8, [x8, #0x38]
0000000000061018	str	x22, [sp, #0x28]
000000000006101c	mov	x1, x22
0000000000061020	blr	x8
0000000000061024	mov	x19, x0
0000000000061028	stp	xzr, xzr, [x29, #-0xc8]
000000000006102c	stur	xzr, [x29, #-0xb8]
0000000000061030	cmn	w0, #0x1
0000000000061034	b.eq	0x61080
0000000000061038	sub	x8, x29, #0xc8
000000000006103c	add	x0, x8, #0x10
0000000000061040	mov	w1, #0x1
0000000000061044	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIiEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
0000000000061048	ldp	x8, x11, [x29, #-0xc8]
000000000006104c	add	x9, x0, x1, lsl #2
0000000000061050	mov	x10, x0
0000000000061054	str	w19, [x10], #0x4
0000000000061058	cmp	x11, x8
000000000006105c	b.eq	0x6106c
0000000000061060	ldr	w12, [x11, #-0x4]!
0000000000061064	str	w12, [x0, #-0x4]!
0000000000061068	b	0x61058
000000000006106c	stp	x0, x10, [x29, #-0xc8]
0000000000061070	stur	x9, [x29, #-0xb8]
0000000000061074	cbz	x8, 0x61080
0000000000061078	mov	x0, x8
000000000006107c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000061080	ldr	x0, [sp, #0x90]
0000000000061084	ldr	x8, [x0]
0000000000061088	ldr	x8, [x8, #0x130]
000000000006108c	blr	x8
0000000000061090	mov	x1, x0
0000000000061094	add	x0, sp, #0x150
0000000000061098	bl	__ZN5ccSetC1Ei
000000000006109c	ldr	x0, [sp, #0x70]
00000000000610a0	bl	__ZNK10cSerCtiOut12FromFragment10IsFullFragEv
00000000000610a4	str	w0, [sp, #0x6c]
00000000000610a8	ldr	x0, [sp, #0x90]
00000000000610ac	str	x0, [x20]
00000000000610b0	ldr	w8, [x21, #0x10]
00000000000610b4	ldr	x9, [sp, #0x70]
00000000000610b8	ldr	d0, [x9, #0xc0]
00000000000610bc	tst	w8, #0x80000
00000000000610c0	fmov	d1, #1.00000000
00000000000610c4	fcsel	d0, d0, d1, eq
00000000000610c8	str	d0, [x20, #0x8]
00000000000610cc	mov	x9, x20
00000000000610d0	ldr	x8, [x9, #0x40]!
00000000000610d4	str	x9, [sp, #0x80]
00000000000610d8	str	x8, [x20, #0x48]
00000000000610dc	mov	x9, x20
00000000000610e0	ldr	x8, [x9, #0x58]!
00000000000610e4	str	x9, [sp, #0x48]
00000000000610e8	str	x8, [x20, #0x60]
00000000000610ec	ldr	x8, [x0]
00000000000610f0	ldr	x8, [x8, #0x130]
00000000000610f4	blr	x8
00000000000610f8	sxtw	x1, w0
00000000000610fc	ldr	x0, [sp, #0x80]
0000000000061100	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE7reserveEm
0000000000061104	ldr	x0, [sp, #0x90]
0000000000061108	ldr	x8, [x0]
000000000006110c	ldr	x8, [x8, #0x138]
0000000000061110	blr	x8
0000000000061114	sxtw	x1, w0
0000000000061118	ldr	x0, [sp, #0x48]
000000000006111c	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE7reserveEm
0000000000061120	ldr	x0, [sp, #0x90]
0000000000061124	ldr	x8, [x0]
0000000000061128	ldr	x8, [x8, #0x130]
000000000006112c	blr	x8
0000000000061130	sxtw	x1, w0
0000000000061134	ldr	x0, [sp, #0x40]
0000000000061138	bl	__ZNSt3__16vectorIN22ccPathThroughStructure14PlacementEntryENS_9allocatorIS2_EEE7reserveEm
000000000006113c	ldr	w25, [x21, #0x284]
0000000000061140	ldp	x9, x8, [x29, #-0xc8]
0000000000061144	cmp	x9, x8
0000000000061148	str	x21, [sp]
000000000006114c	b.eq	0x61b10
0000000000061150	str	xzr, [sp, #0x88]
0000000000061154	ldr	w27, [x21, #0x280]
0000000000061158	add	x10, x20, #0x50
000000000006115c	add	x9, x21, #0x1f0
0000000000061160	str	x9, [sp, #0x60]
0000000000061164	ldr	w9, [sp, #0x6c]
0000000000061168	eor	w9, w9, #0x1
000000000006116c	str	w9, [sp, #0x3c]
0000000000061170	ldr	x9, [sp, #0x70]
0000000000061174	add	x9, x9, #0x60
0000000000061178	stp	x10, x9, [sp, #0x18]
000000000006117c	add	x10, x20, #0x68
0000000000061180	add	x9, x21, #0x208
0000000000061184	str	x9, [sp, #0x30]
0000000000061188	add	x9, x20, #0x20
000000000006118c	stp	x10, x9, [sp, #0x8]
0000000000061190	sub	x9, x29, #0xc8
0000000000061194	add	x9, x9, #0x10
0000000000061198	str	x9, [sp, #0x50]
000000000006119c	mov	w24, #-0x1
00000000000611a0	mov	w21, #-0x1
00000000000611a4	mov	w23, #-0x1
00000000000611a8	ldr	w28, [x8, #-0x4]!
00000000000611ac	stur	x8, [x29, #-0xc0]
00000000000611b0	add	x0, sp, #0x150
00000000000611b4	mov	x1, x28
00000000000611b8	mov	w2, #0x1
00000000000611bc	bl	__ZN5ccSet6SetMemEib
00000000000611c0	ldp	x9, x8, [x20, #0x48]
00000000000611c4	cmp	x9, x8
00000000000611c8	b.eq	0x611d8
00000000000611cc	str	w28, [x9], #0x4
00000000000611d0	str	x9, [x20, #0x48]
00000000000611d4	b	0x61260
00000000000611d8	ldr	x8, [sp, #0x80]
00000000000611dc	ldr	x0, [x8]
00000000000611e0	sub	x8, x9, x0
00000000000611e4	asr	x19, x8, #2
00000000000611e8	add	x10, x19, #0x1
00000000000611ec	lsr	x11, x10, #62
00000000000611f0	cbnz	x11, 0x61df4
00000000000611f4	asr	x11, x8, #1
00000000000611f8	cmp	x11, x10
00000000000611fc	csel	x10, x11, x10, hi
0000000000061200	mov	x11, #0x7ffffffffffffffc
0000000000061204	cmp	x8, x11
0000000000061208	mov	x8, #0x3fffffffffffffff
000000000006120c	csel	x1, x10, x8, lo
0000000000061210	cbz	x1, 0x61228
0000000000061214	ldr	x0, [sp, #0x18]
0000000000061218	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIiEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
000000000006121c	mov	x8, x0
0000000000061220	ldp	x0, x9, [x20, #0x40]
0000000000061224	b	0x6122c
0000000000061228	mov	x8, #0x0
000000000006122c	add	x10, x8, x19, lsl #2
0000000000061230	mov	x11, x10
0000000000061234	str	w28, [x11], #0x4
0000000000061238	cmp	x9, x0
000000000006123c	b.eq	0x6124c
0000000000061240	ldr	w12, [x9, #-0x4]!
0000000000061244	str	w12, [x10, #-0x4]!
0000000000061248	b	0x61238
000000000006124c	add	x8, x8, x1, lsl #2
0000000000061250	stp	x10, x11, [x20, #0x40]
0000000000061254	str	x8, [x20, #0x50]
0000000000061258	cbz	x0, 0x61260
000000000006125c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000061260	ldr	x8, [sp, #0x90]
0000000000061264	str	x8, [sp, #0x98]
0000000000061268	add	x8, sp, #0x98
000000000006126c	str	x8, [sp, #0xf8]
0000000000061270	add	x1, sp, #0x98
0000000000061274	add	x3, sp, #0xf8
0000000000061278	add	x4, sp, #0xf0
000000000006127c	ldr	x0, [sp, #0x60]
0000000000061280	adrp	x2, 2371 ; 0x9a4000
0000000000061284	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000061288	bl	__ZNSt3__16__treeINS_12__value_typeIPK10ccMoleculeNS_6vectorIiNS_9allocatorIiEEEEEENS_19__map_value_compareIS4_S9_NS_4lessIS4_EELb1EEENS6_IS9_EEE25__emplace_unique_key_argsIS4_JRKNS_21piecewise_construct_tENS_5tupleIJOS4_EEENSK_IJEEEEEENS_4pairINS_15__tree_iteratorIS9_PNS_11__tree_nodeIS9_PvEElEEbEERKT_DpOT0_
000000000006128c	sxtw	x8, w28
0000000000061290	ldr	x9, [x0, #0x28]
0000000000061294	str	w27, [x9, x8, lsl #2]
0000000000061298	ldr	w8, [sp, #0x6c]
000000000006129c	cbz	w8, 0x612c0
00000000000612a0	ldr	x0, [sp, #0x90]
00000000000612a4	bl	__ZNK10ccMolecule12GetAlphaSetsEv
00000000000612a8	add	x0, x0, #0x38
00000000000612ac	mov	x1, x28
00000000000612b0	bl	__ZNK10ccSetArrayixEi
00000000000612b4	mov	x22, x0
00000000000612b8	ldr	x26, [sp, #0x88]
00000000000612bc	b	0x61340
00000000000612c0	ldp	x19, x0, [sp, #0x88]
00000000000612c4	mov	x26, x19
00000000000612c8	bl	__ZNK10ccMolecule12GetAlphaSetsEv
00000000000612cc	mov	x22, x0
00000000000612d0	mov	x26, x19
00000000000612d4	mov	w0, #0x58
00000000000612d8	bl	0x889298 ; symbol stub for: __Znwm
00000000000612dc	mov	x26, x0
00000000000612e0	add	x0, x22, #0x70
00000000000612e4	mov	x1, x28
00000000000612e8	bl	__ZNK10ccSetArrayixEi
00000000000612ec	ldr	x8, [sp, #0x70]
00000000000612f0	ldr	x8, [x8]
00000000000612f4	add	x1, x8, #0x68
00000000000612f8	add	x8, sp, #0xf8
00000000000612fc	bl	__ZNK5ccSetanERKS_
0000000000061300	add	x1, sp, #0xf8
0000000000061304	mov	x8, x26
0000000000061308	mov	x0, x22
000000000006130c	bl	__ZNK5ccAlf8Alpha_BAERK5ccSet
0000000000061310	ldr	x0, [sp, #0x88]
0000000000061314	cbz	x0, 0x61324
0000000000061318	ldr	x8, [x0]
000000000006131c	ldr	x8, [x8, #0x8]
0000000000061320	blr	x8
0000000000061324	add	x0, sp, #0xf8
0000000000061328	bl	__ZN5ccSetD1Ev
000000000006132c	mov	x0, x26
0000000000061330	mov	x1, x28
0000000000061334	mov	w2, #0x0
0000000000061338	bl	__ZN5ccSet6SetMemEib
000000000006133c	mov	x22, x26
0000000000061340	str	x26, [sp, #0x88]
0000000000061344	cmn	w24, #0x1
0000000000061348	b.eq	0x61594
000000000006134c	add	x8, sp, #0xf8
0000000000061350	add	x1, sp, #0x150
0000000000061354	mov	x0, x22
0000000000061358	bl	__ZNK5ccSetanERKS_
000000000006135c	add	x1, sp, #0xf8
0000000000061360	sub	x3, x29, #0x80
0000000000061364	ldr	x2, [sp, #0x80]
0000000000061368	bl	__ZN10cSerCtiOut20MI_SortNeighborAtomsERK5ccSetRKNSt3__16vectorIiNS3_9allocatorIiEEEERS7_
; ... (truncated 769 instructions)
```

### `cSerCtiOut::MI_Write_ReactionInfo(ccStreamPacker&, ccReaction const*)`

- **符号原名**：`__ZN10cSerCtiOut21MI_Write_ReactionInfoER14ccStreamPackerPK10ccReaction`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：949 行

```asm
0000000000068590	stp	x28, x27, [sp, #-0x60]!
0000000000068594	stp	x26, x25, [sp, #0x10]
0000000000068598	stp	x24, x23, [sp, #0x20]
000000000006859c	stp	x22, x21, [sp, #0x30]
00000000000685a0	stp	x20, x19, [sp, #0x40]
00000000000685a4	stp	x29, x30, [sp, #0x50]
00000000000685a8	add	x29, sp, #0x50
00000000000685ac	sub	sp, sp, #0x1d0
00000000000685b0	cbz	x2, 0x692bc
00000000000685b4	mov	x20, x0
00000000000685b8	ldrb	w8, [x0, #0x9]
00000000000685bc	cbnz	w8, 0x692bc
00000000000685c0	mov	x28, x2
00000000000685c4	mov	x19, x1
00000000000685c8	ldrh	w8, [x20, #0xc]
00000000000685cc	cmp	w8, #0x1d
00000000000685d0	b.lo	0x6864c
00000000000685d4	add	x8, sp, #0x68
00000000000685d8	stp	xzr, xzr, [sp, #0x70]
00000000000685dc	add	x21, x8, #0x8
00000000000685e0	str	x21, [sp, #0x68]
00000000000685e4	add	x1, sp, #0x68
00000000000685e8	mov	x0, x28
00000000000685ec	mov	w2, #0x0
00000000000685f0	bl	__ZNK10ccReaction35GetAllReactantProductComponentPairsERNSt3__13mapIP10ccMoleculeNS0_3setINS_14ProductAndNoGoENS0_4lessIS5_EENS0_9allocatorIS5_EEEENS6_IS3_EENS8_INS0_4pairIKS3_SA_EEEEEEb
00000000000685f4	ldr	x8, [sp, #0x68]
00000000000685f8	cmp	x8, x21
00000000000685fc	b.eq	0x68894
0000000000068600	mov	w1, #0x0
0000000000068604	ldr	x10, [x8, #0x8]
0000000000068608	mov	x11, x8
000000000006860c	cbz	x10, 0x68620
0000000000068610	mov	x9, x10
0000000000068614	ldr	x10, [x10]
0000000000068618	cbnz	x10, 0x68610
000000000006861c	b	0x68634
0000000000068620	ldr	x9, [x11, #0x10]
0000000000068624	ldr	x10, [x9]
0000000000068628	cmp	x10, x11
000000000006862c	mov	x11, x9
0000000000068630	b.ne	0x68620
0000000000068634	ldr	w8, [x8, #0x38]
0000000000068638	add	w1, w1, w8
000000000006863c	mov	x8, x9
0000000000068640	cmp	x9, x21
0000000000068644	b.ne	0x68604
0000000000068648	b	0x68898
000000000006864c	cmp	w8, #0x13
0000000000068650	b.ne	0x68664
0000000000068654	ldrb	w1, [x28, #0xa8]
0000000000068658	mov	x0, x19
000000000006865c	bl	__ZN14ccStreamPacker8_BooleanEb
0000000000068660	cbz	w0, 0x690f8
0000000000068664	sub	x0, x29, #0xe8
0000000000068668	mov	w1, #-0x1
000000000006866c	bl	__ZN5ccSetC1Ei
0000000000068670	add	x0, sp, #0xe0
0000000000068674	mov	w1, #-0x1
0000000000068678	bl	__ZN5ccSetC1Ei
000000000006867c	sub	x21, x29, #0x80
0000000000068680	sub	x8, x29, #0x80
0000000000068684	mov	x0, x28
0000000000068688	bl	__ZNK10ccReaction14GetRxnCtrAtomsEv
000000000006868c	ldur	x24, [x29, #-0x80]
0000000000068690	add	x21, x21, #0x8
0000000000068694	cmp	x24, x21
0000000000068698	b.eq	0x68764
000000000006869c	ldr	x1, [x24, #0x20]
00000000000686a0	mov	x0, x28
00000000000686a4	bl	__ZNK10ccReaction10IsReactantEPK10ccMolecule
00000000000686a8	mov	x22, x0
00000000000686ac	ldr	x1, [x24, #0x20]
00000000000686b0	mov	x0, x28
00000000000686b4	bl	__ZNK10ccReaction9IsProductEPK10ccMolecule
00000000000686b8	mov	x23, x0
00000000000686bc	eor	w8, w22, #0x1
00000000000686c0	orr	w8, w8, w0
00000000000686c4	tbnz	w8, #0x0, 0x686f4
00000000000686c8	ldr	x1, [x24, #0x20]
00000000000686cc	add	x2, x24, #0x28
00000000000686d0	add	x8, sp, #0x68
00000000000686d4	mov	x0, x20
00000000000686d8	mov	x3, #0x0
00000000000686dc	bl	__ZNK10cSerCtiOut41MI_ComponentAtom_to_CanonicalIndex_W_or_FEPK10ccMoleculeRK5ccSetP22ccPathThroughStructure
00000000000686e0	sub	x0, x29, #0xe8
00000000000686e4	add	x1, sp, #0x68
00000000000686e8	bl	__ZN5ccSetpLERKS_
00000000000686ec	add	x0, sp, #0x68
00000000000686f0	bl	__ZN5ccSetD1Ev
00000000000686f4	eor	w8, w23, #0x1
00000000000686f8	orr	w8, w22, w8
00000000000686fc	tbnz	w8, #0x0, 0x6872c
0000000000068700	ldr	x1, [x24, #0x20]
0000000000068704	add	x2, x24, #0x28
0000000000068708	add	x8, sp, #0x68
000000000006870c	mov	x0, x20
0000000000068710	mov	x3, #0x0
0000000000068714	bl	__ZNK10cSerCtiOut41MI_ComponentAtom_to_CanonicalIndex_W_or_FEPK10ccMoleculeRK5ccSetP22ccPathThroughStructure
0000000000068718	add	x0, sp, #0xe0
000000000006871c	add	x1, sp, #0x68
0000000000068720	bl	__ZN5ccSetpLERKS_
0000000000068724	add	x0, sp, #0x68
0000000000068728	bl	__ZN5ccSetD1Ev
000000000006872c	ldr	x9, [x24, #0x8]
0000000000068730	cbz	x9, 0x68744
0000000000068734	mov	x8, x9
0000000000068738	ldr	x9, [x9]
000000000006873c	cbnz	x9, 0x68734
0000000000068740	b	0x68758
0000000000068744	ldr	x8, [x24, #0x10]
0000000000068748	ldr	x9, [x8]
000000000006874c	cmp	x9, x24
0000000000068750	mov	x24, x8
0000000000068754	b.ne	0x68744
0000000000068758	mov	x24, x8
000000000006875c	cmp	x8, x21
0000000000068760	b.ne	0x6869c
0000000000068764	ldr	x8, [x28]
0000000000068768	ldr	x8, [x8, #0x130]
000000000006876c	mov	x0, x28
0000000000068770	blr	x8
0000000000068774	mov	x2, x0
0000000000068778	sub	x1, x29, #0xe8
000000000006877c	mov	x0, x19
0000000000068780	bl	__Z9ccPackSetR14ccStreamPackerRK5ccSeti
0000000000068784	ldr	x8, [x28]
0000000000068788	ldr	x8, [x8, #0x130]
000000000006878c	mov	x0, x28
0000000000068790	blr	x8
0000000000068794	mov	x2, x0
0000000000068798	add	x1, sp, #0xe0
000000000006879c	mov	x0, x19
00000000000687a0	bl	__Z9ccPackSetR14ccStreamPackerRK5ccSeti
00000000000687a4	ldrh	w8, [x20, #0xc]
00000000000687a8	cmp	w8, #0x1c
00000000000687ac	b.hi	0x68874
00000000000687b0	add	x8, sp, #0xc8
00000000000687b4	mov	x0, x28
00000000000687b8	bl	__ZNK10ccReaction14GetRxnCtrBondsEv
00000000000687bc	add	x0, sp, #0x68
00000000000687c0	mov	w1, #-0x1
00000000000687c4	bl	__ZN5ccSetC1Ei
00000000000687c8	ldr	x22, [sp, #0xc8]
00000000000687cc	add	x8, sp, #0xc8
00000000000687d0	add	x21, x8, #0x8
00000000000687d4	cmp	x22, x21
00000000000687d8	b.eq	0x68840
00000000000687dc	ldr	x1, [x22, #0x20]
00000000000687e0	add	x2, x22, #0x28
00000000000687e4	add	x8, sp, #0x10
00000000000687e8	mov	x0, x20
00000000000687ec	mov	x3, #0x0
00000000000687f0	bl	__ZNK10cSerCtiOut41MI_ComponentBond_to_CanonicalIndex_W_or_FEPK10ccMoleculeRK5ccSetP22ccPathThroughStructure
00000000000687f4	add	x0, sp, #0x68
00000000000687f8	add	x1, sp, #0x10
00000000000687fc	bl	__ZN5ccSetpLERKS_
0000000000068800	add	x0, sp, #0x10
0000000000068804	bl	__ZN5ccSetD1Ev
0000000000068808	ldr	x9, [x22, #0x8]
000000000006880c	cbz	x9, 0x68820
0000000000068810	mov	x8, x9
0000000000068814	ldr	x9, [x9]
0000000000068818	cbnz	x9, 0x68810
000000000006881c	b	0x68834
0000000000068820	ldr	x8, [x22, #0x10]
0000000000068824	ldr	x9, [x8]
0000000000068828	cmp	x9, x22
000000000006882c	mov	x22, x8
0000000000068830	b.ne	0x68820
0000000000068834	mov	x22, x8
0000000000068838	cmp	x8, x21
000000000006883c	b.ne	0x687dc
0000000000068840	ldr	x8, [x28]
0000000000068844	ldr	x8, [x8, #0x138]
0000000000068848	mov	x0, x28
000000000006884c	blr	x8
0000000000068850	mov	x2, x0
0000000000068854	add	x1, sp, #0x68
0000000000068858	mov	x0, x19
000000000006885c	bl	__Z9ccPackSetR14ccStreamPackerRK5ccSeti
0000000000068860	add	x0, sp, #0x68
0000000000068864	bl	__ZN5ccSetD1Ev
0000000000068868	ldr	x1, [sp, #0xd0]
000000000006886c	add	x0, sp, #0xc8
0000000000068870	bl	__ZNSt3__16__treeINS_12__value_typeIP10ccMolecule5ccSetEENS_19__map_value_compareIS3_S5_NS_4lessIS3_EELb1EEENS_9allocatorIS5_EEE7destroyEPNS_11__tree_nodeIS5_PvEE
0000000000068874	ldur	x1, [x29, #-0x78]
0000000000068878	sub	x0, x29, #0x80
000000000006887c	bl	__ZNSt3__16__treeINS_12__value_typeIP10ccMolecule5ccSetEENS_19__map_value_compareIS3_S5_NS_4lessIS3_EELb1EEENS_9allocatorIS5_EEE7destroyEPNS_11__tree_nodeIS5_PvEE
0000000000068880	add	x0, sp, #0xe0
0000000000068884	bl	__ZN5ccSetD1Ev
0000000000068888	sub	x0, x29, #0xe8
000000000006888c	bl	__ZN5ccSetD1Ev
0000000000068890	b	0x690f8
0000000000068894	mov	w1, #0x0
0000000000068898	ldr	w2, [x20, #0xb8]
000000000006889c	mov	x0, x19
00000000000688a0	mov	w3, #0x3
00000000000688a4	bl	__ZN14ccStreamPacker10_CompactlyEjji
00000000000688a8	str	x21, [sp]
00000000000688ac	add	x8, sp, #0x10
00000000000688b0	stp	xzr, xzr, [sp, #0x18]
00000000000688b4	add	x8, x8, #0x8
00000000000688b8	str	x8, [sp, #0x10]
00000000000688bc	str	xzr, [sp, #0xe0]
00000000000688c0	add	x8, sp, #0xe0
00000000000688c4	stur	x8, [x29, #-0xe8]
00000000000688c8	adrp	x2, 2364 ; 0x9a4000
00000000000688cc	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000000688d0	add	x0, sp, #0x10
00000000000688d4	add	x1, sp, #0xe0
00000000000688d8	sub	x3, x29, #0xe8
00000000000688dc	sub	x4, x29, #0x80
00000000000688e0	bl	__ZNSt3__16__treeINS_12__value_typeIPK10ccMoleculeiEENS_19__map_value_compareIS4_S5_NS_4lessIS4_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS4_JRKNS_21piecewise_construct_tENS_5tupleIJOS4_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
00000000000688e4	str	wzr, [x0, #0x28]
00000000000688e8	ldr	x21, [x20, #0x2a8]
00000000000688ec	ldr	x9, [x20, #0x2b0]
00000000000688f0	cmp	x21, x9
00000000000688f4	b.eq	0x68978
00000000000688f8	adrp	x22, 2364 ; 0x9a4000
00000000000688fc	ldr	x22, [x22, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000068900	ldp	x23, x8, [x21]
0000000000068904	cmp	x23, x8
0000000000068908	b.eq	0x6896c
000000000006890c	mov	x9, #0x0
0000000000068910	ldr	x1, [x23]
0000000000068914	ldr	x10, [x1, #0x8]!
0000000000068918	cmp	x10, x9
000000000006891c	b.eq	0x6895c
0000000000068920	ldr	w11, [x23, #0xb8]
0000000000068924	mov	x9, x10
0000000000068928	cmn	w11, #0x1
000000000006892c	b.ne	0x6895c
0000000000068930	ldr	x24, [sp, #0x20]
0000000000068934	stur	x1, [x29, #-0xe8]
0000000000068938	add	x0, sp, #0x10
000000000006893c	sub	x3, x29, #0xe8
0000000000068940	add	x4, sp, #0xe0
0000000000068944	mov	x2, x22
0000000000068948	bl	__ZNSt3__16__treeINS_12__value_typeIPK10ccMoleculeiEENS_19__map_value_compareIS4_S5_NS_4lessIS4_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS4_JRKNS_21piecewise_construct_tENS_5tupleIJRKS4_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
000000000006894c	str	w24, [x0, #0x28]
0000000000068950	ldr	x8, [x23]
0000000000068954	ldr	x9, [x8, #0x8]
0000000000068958	ldr	x8, [x21, #0x8]
000000000006895c	add	x23, x23, #0x100
0000000000068960	cmp	x23, x8
0000000000068964	b.ne	0x68910
0000000000068968	ldr	x9, [x20, #0x2b0]
000000000006896c	add	x21, x21, #0x18
0000000000068970	cmp	x21, x9
0000000000068974	b.ne	0x68900
; ... (truncated 699 instructions)
```

### `cSerCtiOut::MI_EncodeFragment(cSerCtiOut::FromFragment const&, int, ccStreamPacker&)`

- **符号原名**：`__ZN10cSerCtiOut17MI_EncodeFragmentERKNS_12FromFragmentEiR14ccStreamPacker`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：880 行

```asm
000000000005fbd8	stp	x28, x27, [sp, #-0x60]!
000000000005fbdc	stp	x26, x25, [sp, #0x10]
000000000005fbe0	stp	x24, x23, [sp, #0x20]
000000000005fbe4	stp	x22, x21, [sp, #0x30]
000000000005fbe8	stp	x20, x19, [sp, #0x40]
000000000005fbec	stp	x29, x30, [sp, #0x50]
000000000005fbf0	add	x29, sp, #0x50
000000000005fbf4	sub	sp, sp, #0x270
000000000005fbf8	mov	x19, x3
000000000005fbfc	mov	x21, x2
000000000005fc00	mov	x22, x1
000000000005fc04	mov	x20, x0
000000000005fc08	ldrh	w8, [x0, #0xc]
000000000005fc0c	cmp	w8, #0x1d
000000000005fc10	b.lo	0x5fc64
000000000005fc14	ldrb	w8, [x20, #0x15]
000000000005fc18	cbz	w8, 0x5fc64
000000000005fc1c	ldr	w8, [x22, #0xb8]
000000000005fc20	cmn	w8, #0x1
000000000005fc24	cset	w1, ne
000000000005fc28	mov	x0, x19
000000000005fc2c	bl	__ZN14ccStreamPacker8_BooleanEb
000000000005fc30	cbz	w0, 0x5fc64
000000000005fc34	ldr	w1, [x22, #0xb8]
000000000005fc38	mov	x0, x19
000000000005fc3c	mov	x2, x21
000000000005fc40	mov	w3, #0x3
000000000005fc44	add	sp, sp, #0x270
000000000005fc48	ldp	x29, x30, [sp, #0x50]
000000000005fc4c	ldp	x20, x19, [sp, #0x40]
000000000005fc50	ldp	x22, x21, [sp, #0x30]
000000000005fc54	ldp	x24, x23, [sp, #0x20]
000000000005fc58	ldp	x26, x25, [sp, #0x10]
000000000005fc5c	ldp	x28, x27, [sp], #0x60
000000000005fc60	b	__ZN14ccStreamPacker10_CompactlyEjji
000000000005fc64	str	w21, [sp, #0x30]
000000000005fc68	ldr	x8, [x22]
000000000005fc6c	ldr	x21, [x8, #0x8]
000000000005fc70	mov	x0, x21
000000000005fc74	mov	w1, #0x20
000000000005fc78	mov	w2, #0x10
000000000005fc7c	mov	w3, #0x0
000000000005fc80	mov	x4, #0x0
000000000005fc84	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
000000000005fc88	mov	x0, x21
000000000005fc8c	bl	__ZNK10ccMolecule12GetAlphaSetsEv
000000000005fc90	add	x26, x22, #0x8
000000000005fc94	ldr	w23, [x22, #0x5c]
000000000005fc98	tbz	w23, #0x1f, 0x5fcac
000000000005fc9c	mov	x0, x26
000000000005fca0	bl	__ZNK5ccSet14CountTotalBitsEv
000000000005fca4	mov	x23, x0
000000000005fca8	str	w0, [x22, #0x5c]
000000000005fcac	add	x8, x22, #0x60
000000000005fcb0	str	x8, [sp]
000000000005fcb4	ldr	w8, [x22, #0xb4]
000000000005fcb8	str	w8, [sp, #0xc]
000000000005fcbc	tbz	w8, #0x1f, 0x5fcd0
000000000005fcc0	ldr	x0, [sp]
000000000005fcc4	bl	__ZNK5ccSet14CountTotalBitsEv
000000000005fcc8	str	w0, [sp, #0xc]
000000000005fccc	str	w0, [x22, #0xb4]
000000000005fcd0	str	w23, [sp, #0x8]
000000000005fcd4	str	x22, [sp, #0x28]
000000000005fcd8	sub	x24, x29, #0xd0
000000000005fcdc	add	x25, x20, #0x220
000000000005fce0	mov	x0, x26
000000000005fce4	bl	__ZNK5ccSet7LastMemEv
000000000005fce8	add	w8, w0, #0x1
000000000005fcec	sxtw	x1, w8
000000000005fcf0	mov	x0, x25
000000000005fcf4	bl	__ZNSt3__16vectorI8AtomInfoNS_9allocatorIS1_EEE6resizeEm
000000000005fcf8	mov	x0, x26
000000000005fcfc	mov	w1, #-0x1
000000000005fd00	bl	__ZNK5ccSet7NextMemEi
000000000005fd04	cmn	w0, #0x1
000000000005fd08	str	x26, [sp, #0x10]
000000000005fd0c	b.eq	0x5fe40
000000000005fd10	mov	x22, x0
000000000005fd14	mov	w28, #0x1
000000000005fd18	mov	w27, #0x2c
000000000005fd1c	sxtw	x23, w22
000000000005fd20	ldr	x8, [x20, #0x220]
000000000005fd24	smaddl	x3, w22, w27, x8
000000000005fd28	mov	x0, x20
000000000005fd2c	mov	x1, x21
000000000005fd30	mov	x2, x22
000000000005fd34	bl	__ZN10cSerCtiOut15MI_PerceiveAtomERK10ccMoleculeiR8AtomInfo
000000000005fd38	ldr	x8, [x20, #0x220]
000000000005fd3c	smaddl	x9, w22, w27, x8
000000000005fd40	ldr	w9, [x9, #0x8]
000000000005fd44	cbnz	w9, 0x5fd54
000000000005fd48	smaddl	x0, w23, w27, x8
000000000005fd4c	bl	__ZNK8AtomInfo28IsFeaturelessOtherThanChargeEv
000000000005fd50	tbnz	w0, #0x0, 0x5fe08
000000000005fd54	ldrh	w8, [x20, #0xc]
000000000005fd58	cmp	w8, #0x17
000000000005fd5c	b.lo	0x5fe04
000000000005fd60	ldrb	w8, [x20, #0x12]
000000000005fd64	tbz	w8, #0x0, 0x5fe04
000000000005fd68	ldr	x8, [x25]
000000000005fd6c	smaddl	x9, w23, w27, x8
000000000005fd70	ldr	w9, [x9, #0x8]
000000000005fd74	cbnz	w9, 0x5fd84
000000000005fd78	smaddl	x8, w23, w27, x8
000000000005fd7c	ldr	w8, [x8, #0xc]
000000000005fd80	cbz	w8, 0x5fe04
000000000005fd84	mov	x0, x21
000000000005fd88	mov	w1, #0x0
000000000005fd8c	bl	__ZNK10ccMolecule19GetTautomerAnalysisEb
000000000005fd90	bl	__ZNK18ccTautomerAnalysis20GetTautomericRegionsEv
000000000005fd94	ldp	x26, x8, [x0]
000000000005fd98	cmp	x26, x8
000000000005fd9c	b.eq	0x5fdec
000000000005fda0	mov	x22, x0
000000000005fda4	add	x0, x26, #0x108
000000000005fda8	mov	x1, x23
000000000005fdac	bl	__ZNK5ccSet5IsMemEi
000000000005fdb0	cbz	w0, 0x5fdc0
000000000005fdb4	ldr	x8, [x25]
000000000005fdb8	smaddl	x8, w23, w27, x8
000000000005fdbc	str	wzr, [x8, #0x8]
000000000005fdc0	add	x0, x26, #0xb0
000000000005fdc4	mov	x1, x23
000000000005fdc8	bl	__ZNK5ccSet5IsMemEi
000000000005fdcc	cbz	w0, 0x5fddc
000000000005fdd0	ldr	x8, [x25]
000000000005fdd4	smaddl	x8, w23, w27, x8
000000000005fdd8	str	wzr, [x8, #0xc]
000000000005fddc	add	x26, x26, #0x278
000000000005fde0	ldr	x8, [x22, #0x8]
000000000005fde4	cmp	x26, x8
000000000005fde8	b.ne	0x5fda4
000000000005fdec	tbz	w28, #0x0, 0x5fe24
000000000005fdf0	ldr	x8, [x25]
000000000005fdf4	smaddl	x9, w23, w27, x8
000000000005fdf8	ldr	w9, [x9, #0x8]
000000000005fdfc	ldr	x26, [sp, #0x10]
000000000005fe00	cbz	w9, 0x5fe30
000000000005fe04	mov	w28, #0x0
000000000005fe08	mov	x0, x26
000000000005fe0c	mov	x1, x23
000000000005fe10	bl	__ZNK5ccSet7NextMemEi
000000000005fe14	mov	x22, x0
000000000005fe18	cmn	w0, #0x1
000000000005fe1c	b.ne	0x5fd1c
000000000005fe20	b	0x5fe44
000000000005fe24	mov	w28, #0x0
000000000005fe28	ldr	x26, [sp, #0x10]
000000000005fe2c	b	0x5fe08
000000000005fe30	smaddl	x0, w23, w27, x8
000000000005fe34	bl	__ZNK8AtomInfo28IsFeaturelessOtherThanChargeEv
000000000005fe38	mov	x28, x0
000000000005fe3c	b	0x5fe08
000000000005fe40	mov	w28, #0x1
000000000005fe44	mov	x8, #0x3ff0000000000000
000000000005fe48	stp	xzr, x8, [x29, #-0xd0]
000000000005fe4c	movi.2d	v0, #0000000000000000
000000000005fe50	stp	q0, q0, [x24, #0x10]
000000000005fe54	stp	q0, q0, [x24, #0x30]
000000000005fe58	stp	q0, q0, [x24, #0x50]
000000000005fe5c	sub	x2, x29, #0xd0
000000000005fe60	mov	x0, x20
000000000005fe64	ldr	x22, [sp, #0x28]
000000000005fe68	mov	x1, x22
000000000005fe6c	bl	__ZN10cSerCtiOut23MI_TraceCanonicalPath_FERKNS_12FromFragmentER22ccPathThroughStructure
000000000005fe70	ldr	w23, [sp, #0x8]
000000000005fe74	and	w1, w28, #0x1
000000000005fe78	mov	x0, x19
000000000005fe7c	bl	__ZN14ccStreamPacker8_BooleanEb
000000000005fe80	ldrb	w8, [x20, #0x9]
000000000005fe84	cbnz	w8, 0x5fea8
000000000005fe88	ldr	x8, [x20]
000000000005fe8c	ldr	x8, [x8, #0x10]
000000000005fe90	mov	x0, x20
000000000005fe94	blr	x8
000000000005fe98	sub	w8, w0, #0x1
000000000005fe9c	ldr	w9, [sp, #0x30]
000000000005fea0	cmp	w8, w9
000000000005fea4	b.le	0x5feb8
000000000005fea8	mov	x0, x19
000000000005feac	mov	x1, x23
000000000005feb0	ldr	w2, [sp, #0xc]
000000000005feb4	bl	__Z25ccSerializeAtomBondCountsR14ccStreamPackerii
000000000005feb8	ldrb	w8, [x20, #0x9]
000000000005febc	cbnz	w8, 0x5fed8
000000000005fec0	ldr	x1, [x22]
000000000005fec4	sub	x3, x29, #0xd0
000000000005fec8	mov	x0, x20
000000000005fecc	mov	x2, x19
000000000005fed0	mov	x4, x23
000000000005fed4	bl	__ZN10cSerCtiOut34MI_WriteOriginalAbNum_NonCanonicalERKNS_7FromMolER14ccStreamPackerRK22ccPathThroughStructureii
000000000005fed8	str	x21, [sp, #0x30]
000000000005fedc	add	x0, sp, #0x198
000000000005fee0	ldr	w1, [sp, #0xc]
000000000005fee4	bl	__ZN5ccSetC1Ei
000000000005fee8	sub	w8, w23, #0x1
000000000005feec	str	w8, [sp, #0x24]
000000000005fef0	ldp	x26, x8, [x29, #-0xc0]
000000000005fef4	cmp	x8, x26
000000000005fef8	b.eq	0x5ffc0
000000000005fefc	mov	x24, #0x0
000000000005ff00	mov	x25, #0x0
000000000005ff04	mov	x27, #-0x5555555555555556
000000000005ff08	movk	x27, #0xaaab
000000000005ff0c	cbz	x25, 0x5ff7c
000000000005ff10	add	x8, x26, x24
000000000005ff14	ldp	w21, w22, [x8]
000000000005ff18	cmn	w22, #0x1
000000000005ff1c	mov	w8, #-0x1
000000000005ff20	ccmp	w21, w8, #0x0, ne
000000000005ff24	cset	w23, ne
000000000005ff28	mov	x0, x19
000000000005ff2c	mov	x1, x23
000000000005ff30	bl	__ZN14ccStreamPacker8_BooleanEb
000000000005ff34	cbz	w23, 0x5ff54
000000000005ff38	cmn	w22, #0x1
000000000005ff3c	csel	w1, w25, w21, eq
000000000005ff40	mov	x0, x19
000000000005ff44	ldr	w2, [sp, #0x24]
000000000005ff48	bl	__ZN14ccStreamPacker13_KnownCeilingEjj
000000000005ff4c	cmn	w22, #0x1
000000000005ff50	b.eq	0x5ff7c
000000000005ff54	mov	x0, x20
000000000005ff58	ldr	x1, [sp, #0x30]
000000000005ff5c	mov	x2, x19
000000000005ff60	mov	x3, x22
000000000005ff64	bl	__ZN10cSerCtiOut12MI_WriteBondERK10ccMoleculeR14ccStreamPackeri
000000000005ff68	cbz	w0, 0x5ff7c
000000000005ff6c	add	x0, sp, #0x198
000000000005ff70	mov	x1, x22
000000000005ff74	mov	w2, #0x1
000000000005ff78	bl	__ZN5ccSet6SetMemEib
000000000005ff7c	ldr	x8, [sp, #0x28]
000000000005ff80	ldr	x1, [x8]
000000000005ff84	add	x8, x26, x24
000000000005ff88	ldr	w3, [x8, #0x8]
000000000005ff8c	and	w4, w28, #0x1
000000000005ff90	sub	x5, x29, #0xd0
000000000005ff94	mov	x0, x20
000000000005ff98	mov	x2, x19
000000000005ff9c	bl	__ZN10cSerCtiOut12MI_WriteAtomERKNS_7FromMolER14ccStreamPackeribP22ccPathThroughStructure
000000000005ffa0	add	x25, x25, #0x1
000000000005ffa4	ldp	x26, x8, [x29, #-0xc0]
000000000005ffa8	sub	x8, x8, x26
000000000005ffac	asr	x8, x8, #2
000000000005ffb0	mul	x8, x8, x27
000000000005ffb4	add	x24, x24, #0xc
000000000005ffb8	cmp	x8, x25
000000000005ffbc	b.hi	0x5ff0c
; ... (truncated 630 instructions)
```

### `cSerCtiOut::MI_Write_CrossFragmentProperties(ccMoleculeOrReaction const&, ccStreamPacker&, ccPathThroughStructure*)`

- **符号原名**：`__ZN10cSerCtiOut32MI_Write_CrossFragmentPropertiesERK20ccMoleculeOrReactionR14ccStreamPackerP22ccPathThroughStructure`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：625 行

```asm
0000000000063950	sub	sp, sp, #0x1a0
0000000000063954	stp	x28, x27, [sp, #0x140]
0000000000063958	stp	x26, x25, [sp, #0x150]
000000000006395c	stp	x24, x23, [sp, #0x160]
0000000000063960	stp	x22, x21, [sp, #0x170]
0000000000063964	stp	x20, x19, [sp, #0x180]
0000000000063968	stp	x29, x30, [sp, #0x190]
000000000006396c	add	x29, sp, #0x190
0000000000063970	mov	x20, x3
0000000000063974	mov	x19, x2
0000000000063978	mov	x22, x1
000000000006397c	mov	x21, x0
0000000000063980	ldr	x8, [x0, #0x290]
0000000000063984	cbz	x8, 0x63a68
0000000000063988	add	x23, x21, #0x290
000000000006398c	ldrb	w9, [x21, #0x9]
0000000000063990	cbz	w9, 0x639c8
0000000000063994	ldp	x0, x1, [x8]
0000000000063998	subs	x8, x1, x0
000000000006399c	asr	x8, x8, #4
00000000000639a0	clz	x8, x8
00000000000639a4	mov	w9, #0x7e
00000000000639a8	sub	x8, x9, x8, lsl #1
00000000000639ac	stp	x21, x20, [sp]
00000000000639b0	cmp	x1, x0
00000000000639b4	csel	x3, xzr, x8, eq
00000000000639b8	mov	x2, sp
00000000000639bc	mov	w4, #0x1
00000000000639c0	bl	__ZNSt3__111__introsortINS_17_ClassicAlgPolicyER21CanonicalIndexCompareP15ccComponentAtomLb0EEEvT1_S6_T0_NS_15iterator_traitsIS6_E15difference_typeEb
00000000000639c4	ldr	x8, [x21, #0x290]
00000000000639c8	ldp	x24, x9, [x8]
00000000000639cc	cmp	x24, x9
00000000000639d0	b.eq	0x63a60
00000000000639d4	mov	x25, #-0x5555555555555556
00000000000639d8	movk	x25, #0xaaab
00000000000639dc	cbz	x20, 0x63a2c
00000000000639e0	ldp	x11, x9, [x20, #0x10]
00000000000639e4	sub	x9, x9, x11
00000000000639e8	asr	x9, x9, #2
00000000000639ec	mul	x10, x9, x25
00000000000639f0	cmp	w10, #0x1
00000000000639f4	b.lt	0x63a50
00000000000639f8	ldr	w9, [x24, #0x8]
00000000000639fc	and	x10, x10, #0xffffffff
0000000000063a00	add	x11, x11, #0x8
0000000000063a04	mov	w12, #-0x1
0000000000063a08	ldr	w13, [x11]
0000000000063a0c	cmp	w13, w9
0000000000063a10	b.eq	0x63a28
0000000000063a14	sub	x12, x12, #0x1
0000000000063a18	add	x11, x11, #0xc
0000000000063a1c	subs	x10, x10, #0x1
0000000000063a20	b.ne	0x63a08
0000000000063a24	b	0x63a50
0000000000063a28	cbz	x12, 0x63a50
0000000000063a2c	mov	x0, x24
0000000000063a30	bl	__ZNK15ccComponentAtom7GetAtomEv
0000000000063a34	mov	x3, x0
0000000000063a38	ldr	x2, [x24]
0000000000063a3c	mov	x0, x21
0000000000063a40	mov	x1, x19
0000000000063a44	mov	x4, x20
0000000000063a48	bl	__ZN10cSerCtiOut14MI_WriteGeom3dER14ccStreamPackerPK10ccMoleculeRK8ccGeom3dP22ccPathThroughStructure
0000000000063a4c	ldr	x8, [x21, #0x290]
0000000000063a50	add	x24, x24, #0x10
0000000000063a54	ldr	x9, [x8, #0x8]
0000000000063a58	cmp	x24, x9
0000000000063a5c	b.ne	0x639dc
0000000000063a60	mov	x0, x23
0000000000063a64	bl	__Z13DeleteAndNullINSt3__16vectorI15ccComponentAtomNS0_9allocatorIS2_EEEEEvRPT_
0000000000063a68	ldr	x8, [x21, #0x298]
0000000000063a6c	cbz	x8, 0x63bac
0000000000063a70	ldrb	w9, [x21, #0x9]
0000000000063a74	cbz	w9, 0x63aac
0000000000063a78	ldp	x0, x1, [x8]
0000000000063a7c	subs	x8, x1, x0
0000000000063a80	asr	x8, x8, #4
0000000000063a84	clz	x8, x8
0000000000063a88	mov	w9, #0x7e
0000000000063a8c	sub	x8, x9, x8, lsl #1
0000000000063a90	stp	x21, x20, [sp]
0000000000063a94	cmp	x1, x0
0000000000063a98	csel	x3, xzr, x8, eq
0000000000063a9c	mov	x2, sp
0000000000063aa0	mov	w4, #0x1
0000000000063aa4	bl	__ZNSt3__111__introsortINS_17_ClassicAlgPolicyER21CanonicalIndexCompareP15ccComponentAtomLb0EEEvT1_S6_T0_NS_15iterator_traitsIS6_E15difference_typeEb
0000000000063aa8	ldr	x8, [x21, #0x298]
0000000000063aac	add	x23, x21, #0x298
0000000000063ab0	ldp	x24, x8, [x8]
0000000000063ab4	cmp	x24, x8
0000000000063ab8	b.eq	0x63ba4
0000000000063abc	mov	x27, #-0x5555555555555556
0000000000063ac0	movk	x27, #0xaaab
0000000000063ac4	mov	w28, #0xaaab
0000000000063ac8	movk	w28, #0xaaaa, lsl #16
0000000000063acc	cbz	x20, 0x63b1c
0000000000063ad0	ldp	x10, x8, [x20, #0x10]
0000000000063ad4	sub	x8, x8, x10
0000000000063ad8	asr	x8, x8, #2
0000000000063adc	mul	x9, x8, x27
0000000000063ae0	cmp	w9, #0x1
0000000000063ae4	b.lt	0x63b90
0000000000063ae8	ldr	w8, [x24, #0x8]
0000000000063aec	and	x9, x9, #0xffffffff
0000000000063af0	add	x10, x10, #0x8
0000000000063af4	mov	w11, #-0x1
0000000000063af8	ldr	w12, [x10]
0000000000063afc	cmp	w12, w8
0000000000063b00	b.eq	0x63b18
0000000000063b04	sub	x11, x11, #0x1
0000000000063b08	add	x10, x10, #0xc
0000000000063b0c	subs	x9, x9, #0x1
0000000000063b10	b.ne	0x63af8
0000000000063b14	b	0x63b90
0000000000063b18	cbz	x11, 0x63b90
0000000000063b1c	mov	x0, x24
0000000000063b20	bl	__ZNK15ccComponentAtom7GetAtomEv
0000000000063b24	mov	x25, x0
0000000000063b28	ldr	x8, [x0]
0000000000063b2c	ldr	x8, [x8, #0x48]
0000000000063b30	blr	x8
0000000000063b34	cbz	w0, 0x63b90
0000000000063b38	cbz	x20, 0x63b5c
0000000000063b3c	ldrh	w8, [x21, #0xc]
0000000000063b40	cmp	w8, #0x1f
0000000000063b44	b.lo	0x63b5c
0000000000063b48	ldp	x9, x8, [x20, #0x10]
0000000000063b4c	sub	x8, x8, x9
0000000000063b50	lsr	x8, x8, #2
0000000000063b54	mul	w26, w8, w28
0000000000063b58	b	0x63b60
0000000000063b5c	ldr	w26, [x21, #0x188]
0000000000063b60	add	x2, x25, #0x60
0000000000063b64	ldr	x1, [x24]
0000000000063b68	mov	x8, sp
0000000000063b6c	mov	x0, x21
0000000000063b70	mov	x3, x20
0000000000063b74	bl	__ZNK10cSerCtiOut41MI_ComponentAtom_to_CanonicalIndex_W_or_FEPK10ccMoleculeRK5ccSetP22ccPathThroughStructure
0000000000063b78	mov	x1, sp
0000000000063b7c	mov	x0, x19
0000000000063b80	mov	x2, x26
0000000000063b84	bl	__Z9ccPackSetR14ccStreamPackerRK5ccSeti
0000000000063b88	mov	x0, sp
0000000000063b8c	bl	__ZN5ccSetD1Ev
0000000000063b90	add	x24, x24, #0x10
0000000000063b94	ldr	x8, [x23]
0000000000063b98	ldr	x8, [x8, #0x8]
0000000000063b9c	cmp	x24, x8
0000000000063ba0	b.ne	0x63acc
0000000000063ba4	mov	x0, x23
0000000000063ba8	bl	__Z13DeleteAndNullINSt3__16vectorI15ccComponentAtomNS0_9allocatorIS2_EEEEEvRPT_
0000000000063bac	ldr	x8, [x21, #0x2a0]
0000000000063bb0	cbz	x8, 0x63cf8
0000000000063bb4	ldrb	w9, [x21, #0x9]
0000000000063bb8	cbz	w9, 0x63bf0
0000000000063bbc	ldp	x0, x1, [x8]
0000000000063bc0	subs	x8, x1, x0
0000000000063bc4	asr	x8, x8, #4
0000000000063bc8	clz	x8, x8
0000000000063bcc	mov	w9, #0x7e
0000000000063bd0	sub	x8, x9, x8, lsl #1
0000000000063bd4	stp	x21, x20, [sp]
0000000000063bd8	cmp	x1, x0
0000000000063bdc	csel	x3, xzr, x8, eq
0000000000063be0	mov	x2, sp
0000000000063be4	mov	w4, #0x1
0000000000063be8	bl	__ZNSt3__111__introsortINS_17_ClassicAlgPolicyER21CanonicalIndexCompareP15ccComponentAtomLb0EEEvT1_S6_T0_NS_15iterator_traitsIS6_E15difference_typeEb
0000000000063bec	ldr	x8, [x21, #0x2a0]
0000000000063bf0	add	x23, x21, #0x2a0
0000000000063bf4	ldp	x24, x9, [x8]
0000000000063bf8	cmp	x24, x9
0000000000063bfc	b.eq	0x63cf0
0000000000063c00	mov	x26, #-0x5555555555555556
0000000000063c04	movk	x26, #0xaaab
0000000000063c08	mov	w27, #0xaaab
0000000000063c0c	movk	w27, #0xaaaa, lsl #16
0000000000063c10	cbz	x20, 0x63c60
0000000000063c14	ldp	x11, x9, [x20, #0x10]
0000000000063c18	sub	x9, x9, x11
0000000000063c1c	asr	x9, x9, #2
0000000000063c20	mul	x10, x9, x26
0000000000063c24	cmp	w10, #0x1
0000000000063c28	b.lt	0x63ce0
0000000000063c2c	ldr	w9, [x24, #0x8]
0000000000063c30	and	x10, x10, #0xffffffff
0000000000063c34	add	x11, x11, #0x8
0000000000063c38	mov	w12, #-0x1
0000000000063c3c	ldr	w13, [x11]
0000000000063c40	cmp	w13, w9
0000000000063c44	b.eq	0x63c5c
0000000000063c48	sub	x12, x12, #0x1
0000000000063c4c	add	x11, x11, #0xc
0000000000063c50	subs	x10, x10, #0x1
0000000000063c54	b.ne	0x63c3c
0000000000063c58	b	0x63ce0
0000000000063c5c	cbz	x12, 0x63ce0
0000000000063c60	mov	x0, x24
0000000000063c64	bl	__ZNK15ccComponentAtom7GetAtomEv
0000000000063c68	cbz	x20, 0x63ca8
0000000000063c6c	ldrh	w8, [x21, #0xc]
0000000000063c70	cmp	w8, #0x1f
0000000000063c74	b.lo	0x63ca8
0000000000063c78	ldp	x9, x8, [x20, #0x10]
0000000000063c7c	sub	x8, x8, x9
0000000000063c80	lsr	x8, x8, #2
0000000000063c84	mul	w8, w8, w27
0000000000063c88	cmp	w8, #0x1
0000000000063c8c	csinc	w8, w8, wzr, gt
0000000000063c90	ldp	x10, x9, [x20, #0x28]
0000000000063c94	sub	x9, x9, x10
0000000000063c98	lsr	x9, x9, #2
0000000000063c9c	madd	w8, w9, w27, w8
0000000000063ca0	sub	w25, w8, #0x1
0000000000063ca4	b	0x63cac
0000000000063ca8	ldr	w25, [x21, #0x18c]
0000000000063cac	add	x2, x0, #0x60
0000000000063cb0	ldr	x1, [x24]
0000000000063cb4	mov	x8, sp
0000000000063cb8	mov	x0, x21
0000000000063cbc	mov	x3, x20
0000000000063cc0	bl	__ZNK10cSerCtiOut41MI_ComponentBond_to_CanonicalIndex_W_or_FEPK10ccMoleculeRK5ccSetP22ccPathThroughStructure
0000000000063cc4	mov	x1, sp
0000000000063cc8	mov	x0, x19
0000000000063ccc	mov	x2, x25
0000000000063cd0	bl	__Z9ccPackSetR14ccStreamPackerRK5ccSeti
0000000000063cd4	mov	x0, sp
0000000000063cd8	bl	__ZN5ccSetD1Ev
0000000000063cdc	ldr	x8, [x23]
0000000000063ce0	add	x24, x24, #0x10
0000000000063ce4	ldr	x9, [x8, #0x8]
0000000000063ce8	cmp	x24, x9
0000000000063cec	b.ne	0x63c10
0000000000063cf0	mov	x0, x23
0000000000063cf4	bl	__Z13DeleteAndNullINSt3__16vectorI15ccComponentAtomNS0_9allocatorIS2_EEEEEvRPT_
0000000000063cf8	stp	xzr, xzr, [x29, #-0x78]
0000000000063cfc	stur	xzr, [x29, #-0x68]
0000000000063d00	ldr	x8, [x22]
0000000000063d04	ldr	x8, [x8, #0xd0]
0000000000063d08	mov	x0, x22
0000000000063d0c	mov	x1, #0x0
0000000000063d10	blr	x8
0000000000063d14	mov	x23, x0
0000000000063d18	mov	x26, #-0x3333333333333334
0000000000063d1c	movk	x26, #0xcccd
0000000000063d20	mov	x25, #0x1
0000000000063d24	mov	x27, #-0x5555555555555556
0000000000063d28	movk	x27, #0xaaab
0000000000063d2c	cbz	x23, 0x63e40
0000000000063d30	cbz	x20, 0x63d5c
0000000000063d34	ldr	x8, [x20]
; ... (truncated 375 instructions)
```

### `cSerCtiOut::MI_GenerateFragmentsOfComponent(ccMolecule const*, std::__1::vector<cSerCtiOut::FromFragment, std::__1::allocator<cSerCtiOut::FromFragment>>&)`

- **符号原名**：`__ZN10cSerCtiOut31MI_GenerateFragmentsOfComponentEPK10ccMoleculeRNSt3__16vectorINS_12FromFragmentENS3_9allocatorIS5_EEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：613 行

```asm
000000000005db54	stp	x28, x27, [sp, #-0x60]!
000000000005db58	stp	x26, x25, [sp, #0x10]
000000000005db5c	stp	x24, x23, [sp, #0x20]
000000000005db60	stp	x22, x21, [sp, #0x30]
000000000005db64	stp	x20, x19, [sp, #0x40]
000000000005db68	stp	x29, x30, [sp, #0x50]
000000000005db6c	add	x29, sp, #0x50
000000000005db70	sub	sp, sp, #0x290
000000000005db74	stur	x1, [x29, #-0x60]
000000000005db78	cbz	x1, 0x5e418
000000000005db7c	mov	x19, x2
000000000005db80	mov	x22, x1
000000000005db84	ldr	x8, [x2, #0x8]
000000000005db88	stp	x8, x0, [sp, #0x10]
000000000005db8c	ldr	x8, [x2]
000000000005db90	str	x8, [sp, #0x8]
000000000005db94	mov	x0, x1
000000000005db98	mov	w1, #0x20
000000000005db9c	mov	w2, #0x10
000000000005dba0	mov	w3, #0x0
000000000005dba4	mov	x4, #0x0
000000000005dba8	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
000000000005dbac	mov	x21, x0
000000000005dbb0	mov	x0, x22
000000000005dbb4	bl	__ZNK10ccMolecule12GetAlphaSetsEv
000000000005dbb8	mov	x22, x0
000000000005dbbc	mov	x0, x21
000000000005dbc0	bl	__ZNK5ccAdj11GetFragInfoEv
000000000005dbc4	ldr	w8, [x0, #0x48]
000000000005dbc8	cmp	w8, #0x1
000000000005dbcc	b.lt	0x5de80
000000000005dbd0	mov	w23, #0x0
000000000005dbd4	ldr	x8, [sp, #0x18]
000000000005dbd8	add	x24, x8, #0x1d8
000000000005dbdc	sub	x20, x29, #0x60
000000000005dbe0	adrp	x25, 2375 ; 0x9a4000
000000000005dbe4	ldr	x25, [x25, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000005dbe8	adrp	x26, 2456 ; 0x9f5000
000000000005dbec	add	x26, x26, #0xca0
000000000005dbf0	str	x20, [sp, #0x180]
000000000005dbf4	sub	x1, x29, #0x60
000000000005dbf8	add	x3, sp, #0x180
000000000005dbfc	add	x4, sp, #0x128
000000000005dc00	mov	x0, x24
000000000005dc04	mov	x2, x25
000000000005dc08	bl	__ZNSt3__16__treeINS_12__value_typeIPK10ccMoleculePN10cSerCtiOut7FromMolEEENS_19__map_value_compareIS4_S8_NS_4lessIS4_EELb1EEENS_9allocatorIS8_EEE25__emplace_unique_key_argsIS4_JRKNS_21piecewise_construct_tENS_5tupleIJRKS4_EEENSK_IJEEEEEENS_4pairINS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
000000000005dc0c	ldr	x27, [x0, #0x28]
000000000005dc10	cbz	x27, 0x5de68
000000000005dc14	add	x28, x27, #0x10
000000000005dc18	mov	x0, x21
000000000005dc1c	bl	__ZNK5ccAdj11GetFragInfoEv
000000000005dc20	add	x0, x0, #0x18
000000000005dc24	mov	x1, x23
000000000005dc28	bl	__ZNK10ccSetArrayixEi
000000000005dc2c	mov	x1, x0
000000000005dc30	mov	x0, x28
000000000005dc34	bl	__ZNK5ccSet8ContainsERKS_
000000000005dc38	cbz	w0, 0x5dce4
000000000005dc3c	mov	x0, x21
000000000005dc40	bl	__ZNK5ccAdj11GetFragInfoEv
000000000005dc44	add	x0, x0, #0x50
000000000005dc48	mov	x1, x23
000000000005dc4c	bl	__ZNK10ccSetArrayixEi
000000000005dc50	ldr	w8, [x0, #0x50]
000000000005dc54	cmn	w8, #0x1
000000000005dc58	b.eq	0x5dc88
000000000005dc5c	add	x20, x27, #0x68
000000000005dc60	mov	x0, x21
000000000005dc64	bl	__ZNK5ccAdj11GetFragInfoEv
000000000005dc68	add	x0, x0, #0x50
000000000005dc6c	mov	x1, x23
000000000005dc70	bl	__ZNK10ccSetArrayixEi
000000000005dc74	mov	x1, x0
000000000005dc78	mov	x0, x20
000000000005dc7c	sub	x20, x29, #0x60
000000000005dc80	bl	__ZNK5ccSet8ContainsERKS_
000000000005dc84	cbz	w0, 0x5dce4
000000000005dc88	mov	x0, x21
000000000005dc8c	bl	__ZNK5ccAdj11GetFragInfoEv
000000000005dc90	add	x0, x0, #0x18
000000000005dc94	mov	x1, x23
000000000005dc98	bl	__ZNK10ccSetArrayixEi
000000000005dc9c	mov	x20, x0
000000000005dca0	mov	x0, x21
000000000005dca4	bl	__ZNK5ccAdj11GetFragInfoEv
000000000005dca8	add	x0, x0, #0x50
000000000005dcac	mov	x1, x23
000000000005dcb0	bl	__ZNK10ccSetArrayixEi
000000000005dcb4	mov	x3, x0
000000000005dcb8	add	x0, sp, #0x180
000000000005dcbc	mov	x1, x27
000000000005dcc0	mov	x2, x20
000000000005dcc4	bl	__ZN10cSerCtiOut12FromFragmentC2EPNS_7FromMolERK5ccSetS5_
000000000005dcc8	add	x1, sp, #0x180
000000000005dccc	mov	x0, x19
000000000005dcd0	bl	__ZNSt3__16vectorIN10cSerCtiOut12FromFragmentENS_9allocatorIS2_EEE9push_backB8ue170006EOS2_
000000000005dcd4	add	x0, sp, #0x180
000000000005dcd8	bl	__ZN10cSerCtiOut12FromFragmentD2Ev
000000000005dcdc	sub	x20, x29, #0x60
000000000005dce0	b	0x5de68
000000000005dce4	mov	x0, x21
000000000005dce8	bl	__ZNK5ccAdj11GetFragInfoEv
000000000005dcec	add	x0, x0, #0x18
000000000005dcf0	mov	x1, x23
000000000005dcf4	bl	__ZNK10ccSetArrayixEi
000000000005dcf8	add	x8, sp, #0x128
000000000005dcfc	mov	x1, x28
000000000005dd00	bl	__ZNK5ccSetanERKS_
000000000005dd04	mov	x0, x21
000000000005dd08	bl	__ZNK5ccAdj11GetFragInfoEv
000000000005dd0c	add	x0, x0, #0x50
000000000005dd10	mov	x1, x23
000000000005dd14	bl	__ZNK10ccSetArrayixEi
000000000005dd18	mov	x1, x0
000000000005dd1c	add	x0, x27, #0x68
000000000005dd20	add	x8, sp, #0xd0
000000000005dd24	bl	__ZNK5ccSetanERKS_
000000000005dd28	ldr	w8, [sp, #0x120]
000000000005dd2c	cmn	w8, #0x1
000000000005dd30	b.eq	0x5ddd0
000000000005dd34	add	x0, sp, #0xd0
000000000005dd38	mov	w1, #-0x1
000000000005dd3c	bl	__ZNK5ccSet7NextMemEi
000000000005dd40	mov	x28, x0
000000000005dd44	add	x8, sp, #0x180
000000000005dd48	add	x0, sp, #0xd0
000000000005dd4c	bl	__ZNK5ccSetcoEv
000000000005dd50	add	x8, sp, #0x78
000000000005dd54	add	x2, sp, #0x180
000000000005dd58	mov	x0, x21
000000000005dd5c	mov	x1, x28
000000000005dd60	bl	__ZNK5ccAdj7Path_BBEiRK5ccSet
000000000005dd64	add	x0, sp, #0x180
000000000005dd68	bl	__ZN5ccSetD1Ev
000000000005dd6c	add	x8, sp, #0x20
000000000005dd70	add	x1, sp, #0x78
000000000005dd74	mov	x0, x22
000000000005dd78	bl	__ZNK5ccAlf8Alpha_BAERK5ccSet
000000000005dd7c	add	x0, sp, #0x180
000000000005dd80	add	x2, sp, #0x20
000000000005dd84	add	x3, sp, #0x78
000000000005dd88	mov	x1, x27
000000000005dd8c	bl	__ZN10cSerCtiOut12FromFragmentC2EPNS_7FromMolERK5ccSetS5_
000000000005dd90	add	x1, sp, #0x180
000000000005dd94	mov	x0, x19
000000000005dd98	bl	__ZNSt3__16vectorIN10cSerCtiOut12FromFragmentENS_9allocatorIS2_EEE9push_backB8ue170006EOS2_
000000000005dd9c	add	x0, sp, #0x180
000000000005dda0	bl	__ZN10cSerCtiOut12FromFragmentD2Ev
000000000005dda4	add	x0, sp, #0x128
000000000005dda8	add	x1, sp, #0x20
000000000005ddac	bl	__ZN5ccSetmIERKS_
000000000005ddb0	add	x0, sp, #0xd0
000000000005ddb4	add	x1, sp, #0x78
000000000005ddb8	bl	__ZN5ccSetmIERKS_
000000000005ddbc	add	x0, sp, #0x20
000000000005ddc0	bl	__ZN5ccSetD1Ev
000000000005ddc4	add	x0, sp, #0x78
000000000005ddc8	bl	__ZN5ccSetD1Ev
000000000005ddcc	b	0x5dd28
000000000005ddd0	add	x0, sp, #0x128
000000000005ddd4	mov	w1, #-0x1
000000000005ddd8	bl	__ZNK5ccSet7NextMemEi
000000000005dddc	mov	x28, x0
000000000005dde0	cmn	w28, #0x1
000000000005dde4	b.eq	0x5de58
000000000005dde8	ldur	x0, [x29, #-0x60]
000000000005ddec	ldr	x8, [x0]
000000000005ddf0	ldr	x8, [x8, #0x130]
000000000005ddf4	blr	x8
000000000005ddf8	mov	x1, x0
000000000005ddfc	add	x0, sp, #0x78
000000000005de00	bl	__ZN5ccSetC1Ei
000000000005de04	add	x0, sp, #0x78
000000000005de08	mov	x1, x28
000000000005de0c	mov	w2, #0x1
000000000005de10	bl	__ZN5ccSet6SetMemEib
000000000005de14	add	x0, sp, #0x180
000000000005de18	add	x2, sp, #0x78
000000000005de1c	mov	x1, x27
000000000005de20	mov	x3, x26
000000000005de24	bl	__ZN10cSerCtiOut12FromFragmentC2EPNS_7FromMolERK5ccSetS5_
000000000005de28	add	x1, sp, #0x180
000000000005de2c	mov	x0, x19
000000000005de30	bl	__ZNSt3__16vectorIN10cSerCtiOut12FromFragmentENS_9allocatorIS2_EEE9push_backB8ue170006EOS2_
000000000005de34	add	x0, sp, #0x180
000000000005de38	bl	__ZN10cSerCtiOut12FromFragmentD2Ev
000000000005de3c	add	x0, sp, #0x78
000000000005de40	bl	__ZN5ccSetD1Ev
000000000005de44	add	x0, sp, #0x128
000000000005de48	mov	x1, x28
000000000005de4c	bl	__ZNK5ccSet7NextMemEi
000000000005de50	mov	x28, x0
000000000005de54	b	0x5dde0
000000000005de58	add	x0, sp, #0xd0
000000000005de5c	bl	__ZN5ccSetD1Ev
000000000005de60	add	x0, sp, #0x128
000000000005de64	bl	__ZN5ccSetD1Ev
000000000005de68	add	w23, w23, #0x1
000000000005de6c	mov	x0, x21
000000000005de70	bl	__ZNK5ccAdj11GetFragInfoEv
000000000005de74	ldr	w8, [x0, #0x48]
000000000005de78	cmp	w23, w8
000000000005de7c	b.lt	0x5dbf0
000000000005de80	mov	x0, x21
000000000005de84	bl	__ZNK5ccAdj11GetFragInfoEv
000000000005de88	ldr	w8, [x0, #0x48]
000000000005de8c	ldr	x20, [sp, #0x18]
000000000005de90	cbnz	w8, 0x5dee8
000000000005de94	add	x0, x20, #0x1d8
000000000005de98	sub	x8, x29, #0x60
000000000005de9c	str	x8, [sp, #0x180]
000000000005dea0	adrp	x2, 2375 ; 0x9a4000
000000000005dea4	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000005dea8	sub	x1, x29, #0x60
000000000005deac	add	x3, sp, #0x180
000000000005deb0	add	x4, sp, #0x128
000000000005deb4	bl	__ZNSt3__16__treeINS_12__value_typeIPK10ccMoleculePN10cSerCtiOut7FromMolEEENS_19__map_value_compareIS4_S8_NS_4lessIS4_EELb1EEENS_9allocatorIS8_EEE25__emplace_unique_key_argsIS4_JRKNS_21piecewise_construct_tENS_5tupleIJRKS4_EEENSK_IJEEEEEENS_4pairINS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
000000000005deb8	ldr	x1, [x0, #0x28]
000000000005debc	cbz	x1, 0x5dee8
000000000005dec0	adrp	x2, 2456 ; 0x9f5000
000000000005dec4	add	x2, x2, #0xca0
000000000005dec8	add	x0, sp, #0x180
000000000005decc	mov	x3, x2
000000000005ded0	bl	__ZN10cSerCtiOut12FromFragmentC2EPNS_7FromMolERK5ccSetS5_
000000000005ded4	add	x1, sp, #0x180
000000000005ded8	mov	x0, x19
000000000005dedc	bl	__ZNSt3__16vectorIN10cSerCtiOut12FromFragmentENS_9allocatorIS2_EEE9push_backB8ue170006EOS2_
000000000005dee0	add	x0, sp, #0x180
000000000005dee4	bl	__ZN10cSerCtiOut12FromFragmentD2Ev
000000000005dee8	ldrh	w8, [x20, #0xc]
000000000005deec	cmp	w8, #0x1f
000000000005def0	b.lo	0x5e418
000000000005def4	ldrb	w8, [x20, #0x9]
000000000005def8	cbz	w8, 0x5e418
000000000005defc	ldrb	w8, [x20, #0x17]
000000000005df00	cbz	w8, 0x5e418
000000000005df04	ldp	x9, x8, [sp, #0x8]
000000000005df08	sub	x8, x8, x9
000000000005df0c	ldp	x10, x9, [x19]
000000000005df10	sub	x9, x9, x10
000000000005df14	asr	x9, x9, #8
000000000005df18	mov	x10, #0x100000000
000000000005df1c	add	x10, x10, x8, lsl #24
000000000005df20	cmp	x9, x10, asr #32
000000000005df24	b.ls	0x5e418
000000000005df28	lsr	x10, x8, #8
000000000005df2c	sub	w9, w9, #0x2
000000000005df30	cmp	w9, w10
000000000005df34	b.lt	0x5e418
000000000005df38	lsl	x8, x8, #24
; ... (truncated 363 instructions)
```

### `cSerCtiOut::MI_WriteTautomericInfo(cSerCtiOut::FromMol const&, ccPathThroughStructure const&, int, int, ccSet const&, ccStreamPacker&)`

- **符号原名**：`__ZN10cSerCtiOut22MI_WriteTautomericInfoERKNS_7FromMolERK22ccPathThroughStructureiiRK5ccSetR14ccStreamPacker`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：606 行

```asm
0000000000062e9c	sub	sp, sp, #0x1e0
0000000000062ea0	stp	x28, x27, [sp, #0x180]
0000000000062ea4	stp	x26, x25, [sp, #0x190]
0000000000062ea8	stp	x24, x23, [sp, #0x1a0]
0000000000062eac	stp	x22, x21, [sp, #0x1b0]
0000000000062eb0	stp	x20, x19, [sp, #0x1c0]
0000000000062eb4	stp	x29, x30, [sp, #0x1d0]
0000000000062eb8	add	x29, sp, #0x1d0
0000000000062ebc	ldrh	w8, [x0, #0xc]
0000000000062ec0	cmp	w8, #0x17
0000000000062ec4	b.lo	0x63758
0000000000062ec8	ldrb	w8, [x0, #0x12]
0000000000062ecc	tbz	w8, #0x0, 0x63758
0000000000062ed0	mov	x26, x6
0000000000062ed4	mov	x22, x5
0000000000062ed8	mov	x27, x4
0000000000062edc	mov	x28, x3
0000000000062ee0	mov	x19, x2
0000000000062ee4	mov	x24, x1
0000000000062ee8	ldr	x0, [x1, #0x8]
0000000000062eec	mov	w1, #0x0
0000000000062ef0	bl	__ZNK10ccMolecule19GetTautomerAnalysisEb
0000000000062ef4	bl	__ZNK18ccTautomerAnalysis20GetTautomericRegionsEv
0000000000062ef8	stp	xzr, xzr, [x29, #-0x78]
0000000000062efc	sub	x8, x29, #0x80
0000000000062f00	add	x8, x8, #0x8
0000000000062f04	str	x8, [sp, #0x58]
0000000000062f08	stp	xzr, x8, [x29, #-0x88]
0000000000062f0c	sub	x8, x29, #0x98
0000000000062f10	add	x9, x8, #0x8
0000000000062f14	stp	x9, xzr, [x29, #-0x98]
0000000000062f18	sub	x8, x29, #0xb0
0000000000062f1c	add	x8, x8, #0x8
0000000000062f20	stp	xzr, xzr, [x29, #-0xa8]
0000000000062f24	str	x8, [sp, #0x48]
0000000000062f28	stp	xzr, x8, [x29, #-0xb8]
0000000000062f2c	sub	x8, x29, #0xc8
0000000000062f30	add	x8, x8, #0x8
0000000000062f34	stp	x8, xzr, [x29, #-0xc8]
0000000000062f38	stp	x8, x9, [sp, #0x28]
0000000000062f3c	sub	x8, x29, #0xe0
0000000000062f40	add	x8, x8, #0x8
0000000000062f44	stp	xzr, xzr, [x29, #-0xd8]
0000000000062f48	str	x8, [sp, #0x20]
0000000000062f4c	stur	x8, [x29, #-0xe0]
0000000000062f50	add	x8, sp, #0xd8
0000000000062f54	add	x8, x8, #0x8
0000000000062f58	stp	xzr, xzr, [sp, #0xe0]
0000000000062f5c	str	x8, [sp, #0x18]
0000000000062f60	str	x8, [sp, #0xd8]
0000000000062f64	ldp	x25, x8, [x0]
0000000000062f68	cmp	x25, x8
0000000000062f6c	str	x19, [sp, #0x60]
0000000000062f70	b.eq	0x632a0
0000000000062f74	mov	x23, x0
0000000000062f78	stp	w28, w27, [sp, #0x8]
0000000000062f7c	str	x26, [sp, #0x10]
0000000000062f80	mov	w20, #0x38
0000000000062f84	stp	x0, x22, [sp, #0x38]
0000000000062f88	add	x28, x25, #0x58
0000000000062f8c	mov	x0, x28
0000000000062f90	mov	x1, x22
0000000000062f94	bl	__ZNK5ccSet10IntersectsERKS_
0000000000062f98	cbz	w0, 0x63270
0000000000062f9c	ldr	x0, [x24, #0x8]
0000000000062fa0	bl	__ZNK10ccMolecule14GetValenceInfoEv
0000000000062fa4	str	x0, [sp, #0x68]
0000000000062fa8	add	x0, sp, #0x80
0000000000062fac	mov	w1, #-0x1
0000000000062fb0	bl	__ZN5ccSetC1Ei
0000000000062fb4	mov	x0, x28
0000000000062fb8	mov	w1, #-0x1
0000000000062fbc	bl	__ZNK5ccSet7NextMemEi
0000000000062fc0	mov	x21, x0
0000000000062fc4	cmn	w21, #0x1
0000000000062fc8	b.eq	0x63044
0000000000062fcc	ldp	x10, x8, [x19, #0x10]
0000000000062fd0	sub	x8, x8, x10
0000000000062fd4	asr	x8, x8, #2
0000000000062fd8	mov	x9, #-0x5555555555555556
0000000000062fdc	movk	x9, #0xaaab
0000000000062fe0	mul	x9, x8, x9
0000000000062fe4	cmp	w9, #0x1
0000000000062fe8	b.lt	0x63030
0000000000062fec	mov	x8, #0x0
0000000000062ff0	sub	x9, x8, w9, uxtw
0000000000062ff4	add	x10, x10, #0x8
0000000000062ff8	ldr	w11, [x10]
0000000000062ffc	cmp	w11, w21
0000000000063000	b.eq	0x63018
0000000000063004	sub	x8, x8, #0x1
0000000000063008	add	x10, x10, #0xc
000000000006300c	cmp	x9, x8
0000000000063010	b.ne	0x62ff8
0000000000063014	b	0x63030
0000000000063018	cmp	w8, #0x1
000000000006301c	b.eq	0x63030
0000000000063020	neg	x1, x8
0000000000063024	add	x0, sp, #0x80
0000000000063028	mov	w2, #0x1
000000000006302c	bl	__ZN5ccSet6SetMemEib
0000000000063030	mov	x0, x28
0000000000063034	mov	x1, x21
0000000000063038	bl	__ZNK5ccSet7NextMemEi
000000000006303c	mov	x21, x0
0000000000063040	b	0x62fc4
0000000000063044	ldr	w8, [sp, #0xd0]
0000000000063048	cmn	w8, #0x1
000000000006304c	b.eq	0x63268
0000000000063050	str	x25, [sp, #0x78]
0000000000063054	add	x8, sp, #0x80
0000000000063058	stur	x8, [x29, #-0x60]
000000000006305c	sub	x0, x29, #0x80
0000000000063060	add	x1, sp, #0x80
0000000000063064	sub	x3, x29, #0x60
0000000000063068	sub	x4, x29, #0x68
000000000006306c	adrp	x2, 2369 ; 0x9a4000
0000000000063070	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000063074	bl	__ZNSt3__16__treeINS_12__value_typeI5ccSetPK18ccTautomericRegionEENS_19__map_value_compareIS2_S6_NS_4lessIS2_EELb1EEENS_9allocatorIS6_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSI_IJEEEEEENS_4pairINS_15__tree_iteratorIS6_PNS_11__tree_nodeIS6_PvEElEEbEERKT_DpOT0_
0000000000063078	str	x25, [x0, #0x78]
000000000006307c	ldr	x8, [sp, #0x78]
0000000000063080	add	x0, x8, #0x108
0000000000063084	mov	x1, x22
0000000000063088	bl	__ZNK5ccSet10IntersectsERKS_
000000000006308c	cbz	w0, 0x630a0
0000000000063090	sub	x0, x29, #0x98
0000000000063094	add	x1, sp, #0x78
0000000000063098	add	x2, sp, #0x78
000000000006309c	bl	__ZNSt3__16__treeIPK18ccTautomericRegionNS_4lessIS3_EENS_9allocatorIS3_EEE25__emplace_unique_key_argsIS3_JRKS3_EEENS_4pairINS_15__tree_iteratorIS3_PNS_11__tree_nodeIS3_PvEElEEbEERKT_DpOT0_
00000000000630a0	str	x25, [sp, #0x50]
00000000000630a4	ldr	x8, [sp, #0x78]
00000000000630a8	add	x0, x8, #0x58
00000000000630ac	mov	w1, #-0x1
00000000000630b0	bl	__ZNK5ccSet7NextMemEi
00000000000630b4	mov	x28, x0
00000000000630b8	mov	w25, #0x0
00000000000630bc	mov	w23, #0x0
00000000000630c0	mov	w19, #0x0
00000000000630c4	cmn	w28, #0x1
00000000000630c8	b.eq	0x6319c
00000000000630cc	ldr	x8, [sp, #0x68]
00000000000630d0	ldr	x8, [x8, #0x60]
00000000000630d4	ldrb	w26, [x8, w28, sxtw]
00000000000630d8	ands	w22, w26, #0xf
00000000000630dc	str	w22, [sp, #0x74]
00000000000630e0	b.eq	0x63178
00000000000630e4	ldr	x0, [x24, #0x8]
00000000000630e8	mov	w1, #0x20
00000000000630ec	mov	w2, #0x10
00000000000630f0	mov	w3, #0x0
00000000000630f4	mov	x4, #0x0
00000000000630f8	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
00000000000630fc	mov	x21, x0
0000000000063100	sxtw	x27, w28
0000000000063104	ldr	x8, [x0, #0x38]
0000000000063108	smull	x9, w27, w20
000000000006310c	ldr	w9, [x8, x9]
0000000000063110	cmp	w9, #0x1
0000000000063114	b.lt	0x63178
0000000000063118	mov	x22, #0x0
000000000006311c	ldr	x0, [x24, #0x8]
0000000000063120	smaddl	x8, w27, w20, x8
0000000000063124	ldr	x8, [x8, #0x28]
0000000000063128	ldr	w1, [x8, x22, lsl #2]
000000000006312c	ldr	x8, [x0]
0000000000063130	ldr	x8, [x8, #0x198]
0000000000063134	blr	x8
0000000000063138	ldr	w8, [x0, #0x14]
000000000006313c	cmp	w8, #0x1
0000000000063140	b.ne	0x63160
0000000000063144	ldrh	w8, [x0, #0x38]
0000000000063148	cmp	w8, #0x2
000000000006314c	b.ne	0x63158
0000000000063150	add	w23, w23, #0x1
0000000000063154	b	0x63160
0000000000063158	cmp	w8, #0x3
000000000006315c	cinc	w25, w25, eq
0000000000063160	add	x22, x22, #0x1
0000000000063164	ldr	x8, [x21, #0x38]
0000000000063168	smull	x9, w27, w20
000000000006316c	ldrsw	x9, [x8, x9]
0000000000063170	cmp	x22, x9
0000000000063174	b.lt	0x6311c
0000000000063178	ldr	w8, [sp, #0x74]
000000000006317c	add	w8, w8, w26, lsr #4
0000000000063180	add	w19, w19, w8
0000000000063184	ldr	x8, [sp, #0x78]
0000000000063188	add	x0, x8, #0x58
000000000006318c	mov	x1, x28
0000000000063190	bl	__ZNK5ccSet7NextMemEi
0000000000063194	mov	x28, x0
0000000000063198	b	0x630c4
000000000006319c	cmp	w19, #0x1
00000000000631a0	b.eq	0x631dc
00000000000631a4	add	x8, sp, #0x78
00000000000631a8	stur	x8, [x29, #-0x60]
00000000000631ac	sub	x0, x29, #0xc8
00000000000631b0	add	x1, sp, #0x78
00000000000631b4	sub	x3, x29, #0x60
00000000000631b8	sub	x4, x29, #0x68
00000000000631bc	adrp	x2, 2369 ; 0x9a4000
00000000000631c0	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000000631c4	bl	__ZNSt3__16__treeINS_12__value_typeIPK18ccTautomericRegioniEENS_19__map_value_compareIS4_S5_NS_4lessIS4_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS4_JRKNS_21piecewise_construct_tENS_5tupleIJRKS4_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
00000000000631c8	str	w19, [x0, #0x28]
00000000000631cc	sub	x0, x29, #0xb0
00000000000631d0	add	x1, sp, #0x78
00000000000631d4	add	x2, sp, #0x78
00000000000631d8	bl	__ZNSt3__16__treeIPK18ccTautomericRegionNS_4lessIS3_EENS_9allocatorIS3_EEE25__emplace_unique_key_argsIS3_JRKS3_EEENS_4pairINS_15__tree_iteratorIS3_PNS_11__tree_nodeIS3_PvEElEEbEERKT_DpOT0_
00000000000631dc	cmp	w23, #0x1
00000000000631e0	b.lt	0x6321c
00000000000631e4	add	x8, sp, #0x78
00000000000631e8	stur	x8, [x29, #-0x60]
00000000000631ec	sub	x0, x29, #0xe0
00000000000631f0	add	x1, sp, #0x78
00000000000631f4	sub	x3, x29, #0x60
00000000000631f8	sub	x4, x29, #0x68
00000000000631fc	adrp	x2, 2369 ; 0x9a4000
0000000000063200	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000063204	bl	__ZNSt3__16__treeINS_12__value_typeIPK18ccTautomericRegioniEENS_19__map_value_compareIS4_S5_NS_4lessIS4_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS4_JRKNS_21piecewise_construct_tENS_5tupleIJRKS4_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
0000000000063208	str	w23, [x0, #0x28]
000000000006320c	sub	x0, x29, #0xb0
0000000000063210	add	x1, sp, #0x78
0000000000063214	add	x2, sp, #0x78
0000000000063218	bl	__ZNSt3__16__treeIPK18ccTautomericRegionNS_4lessIS3_EENS_9allocatorIS3_EEE25__emplace_unique_key_argsIS3_JRKS3_EEENS_4pairINS_15__tree_iteratorIS3_PNS_11__tree_nodeIS3_PvEElEEbEERKT_DpOT0_
000000000006321c	cmp	w25, #0x1
0000000000063220	b.lt	0x6325c
0000000000063224	add	x8, sp, #0x78
0000000000063228	stur	x8, [x29, #-0x60]
000000000006322c	add	x0, sp, #0xd8
0000000000063230	add	x1, sp, #0x78
0000000000063234	sub	x3, x29, #0x60
0000000000063238	sub	x4, x29, #0x68
000000000006323c	adrp	x2, 2369 ; 0x9a4000
0000000000063240	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000063244	bl	__ZNSt3__16__treeINS_12__value_typeIPK18ccTautomericRegioniEENS_19__map_value_compareIS4_S5_NS_4lessIS4_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS4_JRKNS_21piecewise_construct_tENS_5tupleIJRKS4_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
0000000000063248	str	w25, [x0, #0x28]
000000000006324c	sub	x0, x29, #0xb0
0000000000063250	add	x1, sp, #0x78
0000000000063254	add	x2, sp, #0x78
0000000000063258	bl	__ZNSt3__16__treeIPK18ccTautomericRegionNS_4lessIS3_EENS_9allocatorIS3_EEE25__emplace_unique_key_argsIS3_JRKS3_EEENS_4pairINS_15__tree_iteratorIS3_PNS_11__tree_nodeIS3_PvEElEEbEERKT_DpOT0_
000000000006325c	ldr	x19, [sp, #0x60]
0000000000063260	ldp	x23, x22, [sp, #0x38]
0000000000063264	ldr	x25, [sp, #0x50]
0000000000063268	add	x0, sp, #0x80
000000000006326c	bl	__ZN5ccSetD1Ev
0000000000063270	add	x25, x25, #0x278
0000000000063274	ldr	x8, [x23, #0x8]
0000000000063278	cmp	x25, x8
000000000006327c	b.ne	0x62f88
0000000000063280	ldur	x8, [x29, #-0x88]
; ... (truncated 356 instructions)
```

### `cSerCtiOut::MI_WriteAtom(cSerCtiOut::FromMol const&, ccStreamPacker&, int, bool, ccPathThroughStructure*)`

- **符号原名**：`__ZN10cSerCtiOut12MI_WriteAtomERKNS_7FromMolER14ccStreamPackeribP22ccPathThroughStructure`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：583 行

```asm
00000000000623e8	sub	sp, sp, #0x160
00000000000623ec	stp	x28, x27, [sp, #0x100]
00000000000623f0	stp	x26, x25, [sp, #0x110]
00000000000623f4	stp	x24, x23, [sp, #0x120]
00000000000623f8	stp	x22, x21, [sp, #0x130]
00000000000623fc	stp	x20, x19, [sp, #0x140]
0000000000062400	stp	x29, x30, [sp, #0x150]
0000000000062404	add	x29, sp, #0x150
0000000000062408	cmn	w3, #0x1
000000000006240c	b.eq	0x62bcc
0000000000062410	mov	x20, x5
0000000000062414	mov	x26, x4
0000000000062418	mov	x23, x3
000000000006241c	mov	x19, x2
0000000000062420	mov	x28, x1
0000000000062424	mov	x21, x0
0000000000062428	ldr	x22, [x1, #0x8]
000000000006242c	ldr	x8, [x22]
0000000000062430	ldr	x8, [x8, #0x198]
0000000000062434	mov	x0, x22
0000000000062438	mov	x1, x3
000000000006243c	blr	x8
0000000000062440	ldr	x8, [x21, #0x228]
0000000000062444	ldr	x25, [x21, #0x220]
0000000000062448	sub	x8, x8, x25
000000000006244c	asr	x8, x8, #2
0000000000062450	mov	x9, #0x8ba3
0000000000062454	movk	x9, #0xba2e, lsl #16
0000000000062458	movk	x9, #0xa2e8, lsl #32
000000000006245c	movk	x9, #0x2e8b, lsl #48
0000000000062460	mul	x8, x8, x9
0000000000062464	cmp	x8, w23, sxtw
0000000000062468	b.ls	0x62bcc
000000000006246c	str	x20, [sp, #0x18]
0000000000062470	sxtw	x9, w23
0000000000062474	mov	w8, #0x2c
0000000000062478	stp	x0, x9, [sp, #0x38]
000000000006247c	smaddl	x0, w9, w8, x25
0000000000062480	ldrb	w24, [x21, #0x9]
0000000000062484	mov	x20, x0
0000000000062488	ldr	w8, [x20, #0x8]!
000000000006248c	str	x0, [sp, #0x28]
0000000000062490	cbz	w8, 0x6249c
0000000000062494	str	wzr, [sp, #0x34]
0000000000062498	b	0x624a4
000000000006249c	bl	__ZNK8AtomInfo28IsFeaturelessOtherThanChargeEv
00000000000624a0	str	w0, [sp, #0x34]
00000000000624a4	ldr	w8, [x21, #0x280]
00000000000624a8	add	w8, w8, #0x1
00000000000624ac	str	w8, [x21, #0x280]
00000000000624b0	adrp	x9, 2439 ; 0x9e9000
00000000000624b4	add	x9, x9, #0x810
00000000000624b8	ldp	x8, x9, [x9]
00000000000624bc	mov	w10, #0x2c
00000000000624c0	ldr	x11, [sp, #0x40]
00000000000624c4	smaddl	x10, w11, w10, x25
00000000000624c8	add	x27, x10, #0x4
00000000000624cc	cmp	x8, x9
00000000000624d0	b.eq	0x624fc
00000000000624d4	ldr	w11, [x27]
00000000000624d8	mov	x10, x8
00000000000624dc	ldr	w12, [x10]
00000000000624e0	cmp	w12, w11
00000000000624e4	b.eq	0x62500
00000000000624e8	add	x10, x10, #0x4
00000000000624ec	cmp	x10, x9
00000000000624f0	b.ne	0x624dc
00000000000624f4	mov	x10, x9
00000000000624f8	b	0x62500
00000000000624fc	mov	x10, x8
0000000000062500	cmp	x10, x9
0000000000062504	str	w24, [sp, #0x24]
0000000000062508	b.eq	0x62524
000000000006250c	sub	x8, x10, x8
0000000000062510	ubfx	w2, w8, #2, #8
0000000000062514	mov	x0, x19
0000000000062518	mov	w1, #0x2
000000000006251c	bl	__ZN14ccStreamPacker11Append_WordEih
0000000000062520	b	0x625d8
0000000000062524	mov	x0, x19
0000000000062528	mov	w1, #0x2
000000000006252c	mov	w2, #0x3
0000000000062530	bl	__ZN14ccStreamPacker11Append_WordEih
0000000000062534	ldrb	w2, [x27]
0000000000062538	mov	x0, x19
000000000006253c	mov	w1, #0x8
0000000000062540	bl	__ZN14ccStreamPacker11Append_WordEih
0000000000062544	ldr	w8, [x27]
0000000000062548	cmp	w8, #0xe5
000000000006254c	ccmp	w24, #0x0, #0x4, eq
0000000000062550	b.eq	0x625d8
0000000000062554	str	x25, [sp, #0x10]
0000000000062558	add	x25, x21, #0x238
000000000006255c	ldr	x8, [x21, #0x248]
0000000000062560	str	x8, [sp, #0x8]
0000000000062564	ldr	x24, [sp, #0x38]
0000000000062568	mov	x0, x24
000000000006256c	bl	__ZNK6ccAtom8GetLabelEv
0000000000062570	mov	x1, x0
0000000000062574	str	x25, [sp]
0000000000062578	mov	x0, x25
000000000006257c	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEiEENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE4findIS7_EENS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEERKT_
0000000000062580	add	x8, x21, #0x240
0000000000062584	cmp	x8, x0
0000000000062588	b.eq	0x62594
000000000006258c	ldr	w1, [x0, #0x38]
0000000000062590	b	0x625c4
0000000000062594	mov	x0, x24
0000000000062598	bl	__ZNK6ccAtom8GetLabelEv
000000000006259c	mov	x1, x0
00000000000625a0	str	x0, [sp, #0xa0]
00000000000625a4	adrp	x2, 2370 ; 0x9a4000
00000000000625a8	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000000625ac	add	x3, sp, #0xa0
00000000000625b0	add	x4, sp, #0x48
00000000000625b4	ldr	x0, [sp]
00000000000625b8	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEiEENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE25__emplace_unique_key_argsIS7_JRKNS_21piecewise_construct_tENS_5tupleIJRKS7_EEENSJ_IJEEEEEENS_4pairINS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
00000000000625bc	ldr	x1, [sp, #0x8]
00000000000625c0	str	w1, [x0, #0x38]
00000000000625c4	mov	x0, x19
00000000000625c8	mov	w2, #0x3
00000000000625cc	mov	w3, #0x2
00000000000625d0	bl	__ZN14ccStreamPacker10_CompactlyEjji
00000000000625d4	ldr	x25, [sp, #0x10]
00000000000625d8	ldr	w8, [x27]
00000000000625dc	sub	w9, w8, #0x1
00000000000625e0	sub	w8, w8, #0xe1
00000000000625e4	cmp	w9, #0x76
00000000000625e8	ccmp	w8, #0x1, #0x0, hs
00000000000625ec	mov	x27, x22
00000000000625f0	b.hi	0x62728
00000000000625f4	ldrb	w8, [x21, #0x10]
00000000000625f8	tbnz	w8, #0x0, 0x62728
00000000000625fc	mov	x0, x27
0000000000062600	bl	__ZNK10ccMolecule14GetValenceInfoEv
0000000000062604	mov	x22, x0
0000000000062608	mov	x1, x27
000000000006260c	mov	x2, x23
0000000000062610	bl	__ZNK10cSerCtiOut26MI_AtomsHCountCanBeOmittedERK10ccMoleculei
0000000000062614	mov	x24, x0
0000000000062618	eor	w1, w0, #0x1
000000000006261c	mov	x0, x19
0000000000062620	bl	__ZN14ccStreamPacker8_BooleanEb
0000000000062624	tbnz	w24, #0x0, 0x62728
0000000000062628	mov	x0, x22
000000000006262c	bl	__ZNK5ccVal13HydrogenAtomsEv
0000000000062630	ldr	w8, [x0, #0x50]
0000000000062634	cmn	w8, #0x1
0000000000062638	b.eq	0x626bc
000000000006263c	add	x8, x28, #0x10
0000000000062640	str	x8, [sp, #0x10]
0000000000062644	ldr	w24, [x28, #0x64]
0000000000062648	tbz	w24, #0x1f, 0x6265c
000000000006264c	ldr	x0, [sp, #0x10]
0000000000062650	bl	__ZNK5ccSet14CountTotalBitsEv
0000000000062654	mov	x24, x0
0000000000062658	str	w0, [x28, #0x64]
000000000006265c	ldr	x0, [x28, #0x8]
0000000000062660	ldr	x8, [x0]
0000000000062664	ldr	x8, [x8, #0x130]
0000000000062668	blr	x8
000000000006266c	cmp	w24, w0
0000000000062670	b.ge	0x626bc
0000000000062674	mov	x0, x27
0000000000062678	bl	__ZNK10ccMolecule12GetAlphaSetsEv
000000000006267c	add	x0, x0, #0x38
0000000000062680	mov	x1, x23
0000000000062684	bl	__ZNK10ccSetArrayixEi
0000000000062688	mov	x24, x0
000000000006268c	mov	x0, x22
0000000000062690	bl	__ZNK5ccVal13HydrogenAtomsEv
0000000000062694	add	x8, sp, #0xa0
0000000000062698	ldr	x1, [sp, #0x10]
000000000006269c	bl	__ZNK5ccSetmiERKS_
00000000000626a0	add	x1, sp, #0xa0
00000000000626a4	mov	x0, x24
00000000000626a8	bl	__ZNK5ccSet16IntersectionSizeERKS_
00000000000626ac	mov	x28, x0
00000000000626b0	add	x0, sp, #0xa0
00000000000626b4	bl	__ZN5ccSetD1Ev
00000000000626b8	b	0x626c0
00000000000626bc	mov	w28, #0x0
00000000000626c0	mov	x0, x22
00000000000626c4	mov	x1, x23
00000000000626c8	bl	__ZNK5ccVal27AtomHasIndeterminateValenceEi
00000000000626cc	tbz	w0, #0x0, 0x626d8
00000000000626d0	mov	w8, #0x0
00000000000626d4	b	0x626e8
00000000000626d8	ldr	x8, [x22, #0x60]
00000000000626dc	ldr	x9, [sp, #0x40]
00000000000626e0	ldrb	w8, [x8, x9]
00000000000626e4	lsr	w8, w8, #4
00000000000626e8	add	w1, w8, w28
00000000000626ec	ldrh	w8, [x21, #0xc]
00000000000626f0	cmp	w8, #0xf
00000000000626f4	b.lo	0x6270c
00000000000626f8	mov	x0, x19
00000000000626fc	mov	w2, #0x3
0000000000062700	mov	w3, #0x1
0000000000062704	bl	__ZN14ccStreamPacker10_CompactlyEjji
0000000000062708	b	0x62728
000000000006270c	mov	w8, #0x7
0000000000062710	cmp	w1, #0x7
0000000000062714	csel	w8, w1, w8, lt
0000000000062718	and	w2, w8, #0xff
000000000006271c	mov	x0, x19
0000000000062720	mov	w1, #0x3
0000000000062724	bl	__ZN14ccStreamPacker11Append_WordEih
0000000000062728	ldr	w22, [sp, #0x34]
000000000006272c	tbnz	w26, #0x0, 0x6273c
0000000000062730	eor	w1, w22, #0x1
0000000000062734	mov	x0, x19
0000000000062738	bl	__ZN14ccStreamPacker8_BooleanEb
000000000006273c	tbnz	w22, #0x0, 0x62bc0
0000000000062740	ldr	w22, [x20]
0000000000062744	cmp	w22, #0x0
0000000000062748	cset	w1, ne
000000000006274c	mov	x0, x19
0000000000062750	bl	__ZN14ccStreamPacker8_BooleanEb
0000000000062754	cbz	w22, 0x62780
0000000000062758	ldr	w0, [x20]
000000000006275c	mov	x1, x19
0000000000062760	bl	__ZL11WriteChargeiR14ccStreamPackert
0000000000062764	ldr	x0, [sp, #0x28]
0000000000062768	bl	__ZNK8AtomInfo28IsFeaturelessOtherThanChargeEv
000000000006276c	mov	x22, x0
0000000000062770	mov	x0, x19
0000000000062774	mov	x1, x22
0000000000062778	bl	__ZN14ccStreamPacker8_BooleanEb
000000000006277c	tbnz	w22, #0x0, 0x62bc0
0000000000062780	mov	w8, #0x2c
0000000000062784	ldr	x9, [sp, #0x40]
0000000000062788	smaddl	x20, w9, w8, x25
000000000006278c	ldrb	w2, [x20, #0xc]
0000000000062790	mov	x0, x19
0000000000062794	mov	w1, #0x2
0000000000062798	bl	__ZN14ccStreamPacker11Append_WordEih
000000000006279c	ldr	w8, [x20, #0x10]!
00000000000627a0	mov	x22, x20
00000000000627a4	ldrb	w9, [x22, #0x4]!
00000000000627a8	orr	w24, w8, w9
00000000000627ac	cmp	w24, #0x0
00000000000627b0	cset	w1, ne
00000000000627b4	mov	x0, x19
00000000000627b8	bl	__ZN14ccStreamPacker8_BooleanEb
00000000000627bc	cbz	w24, 0x627f4
00000000000627c0	ldrb	w2, [x20]
00000000000627c4	mov	x0, x19
00000000000627c8	mov	w1, #0x8
00000000000627cc	bl	__ZN14ccStreamPacker11Append_WordEih
; ... (truncated 333 instructions)
```

### `cSerCtiOut::Dump() const`

- **符号原名**：`__ZNK10cSerCtiOut4DumpEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：554 行

```asm
000000000005854c	sub	sp, sp, #0xa0
0000000000058550	stp	x28, x27, [sp, #0x40]
0000000000058554	stp	x26, x25, [sp, #0x50]
0000000000058558	stp	x24, x23, [sp, #0x60]
000000000005855c	stp	x22, x21, [sp, #0x70]
0000000000058560	stp	x20, x19, [sp, #0x80]
0000000000058564	stp	x29, x30, [sp, #0x90]
0000000000058568	add	x29, sp, #0x90
000000000005856c	mov	x19, x0
0000000000058570	adrp	x21, 2461 ; 0x9f5000
0000000000058574	add	x21, x21, #0x968
0000000000058578	ldr	w8, [x21, #0x74]
000000000005857c	cbnz	w8, 0x585dc
0000000000058580	mov	x8, x21
0000000000058584	ldr	x9, [x8, #0x78]!
0000000000058588	ldur	x9, [x9, #-0x18]
000000000005858c	add	x0, x8, x9
0000000000058590	add	x8, sp, #0x10
0000000000058594	bl	0x888b84 ; symbol stub for: __ZNKSt3__18ios_base6getlocEv
0000000000058598	adrp	x1, 2380 ; 0x9a4000
000000000005859c	ldr	x1, [x1, #0x768] ; literal pool symbol address: __ZNSt3__15ctypeIcE2idE
00000000000585a0	add	x0, sp, #0x10
00000000000585a4	bl	0x888b78 ; symbol stub for: __ZNKSt3__16locale9use_facetERNS0_2idE
00000000000585a8	ldr	x8, [x0]
00000000000585ac	ldr	x8, [x8, #0x38]
00000000000585b0	mov	w1, #0xa
00000000000585b4	blr	x8
00000000000585b8	mov	x20, x0
00000000000585bc	add	x0, sp, #0x10
00000000000585c0	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
00000000000585c4	add	x21, x21, #0x78
00000000000585c8	mov	x0, x21
00000000000585cc	mov	x1, x20
00000000000585d0	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
00000000000585d4	mov	x0, x21
00000000000585d8	bl	0x888f08 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5flushEv
00000000000585dc	adrp	x0, 2461 ; 0x9f5000
00000000000585e0	add	x0, x0, #0x968
00000000000585e4	adrp	x1, 2239 ; 0x917000
00000000000585e8	add	x1, x1, #0x1f1 ; literal pool for: "------ Ser Ct ------"
00000000000585ec	bl	__ZN8ccOutputlsEPKc
00000000000585f0	ldr	w8, [x0, #0x74]
00000000000585f4	cbnz	w8, 0x58650
00000000000585f8	mov	x20, x0
00000000000585fc	ldr	x8, [x20, #0x78]!
0000000000058600	ldur	x8, [x8, #-0x18]
0000000000058604	add	x0, x20, x8
0000000000058608	add	x8, sp, #0x10
000000000005860c	bl	0x888b84 ; symbol stub for: __ZNKSt3__18ios_base6getlocEv
0000000000058610	adrp	x1, 2380 ; 0x9a4000
0000000000058614	ldr	x1, [x1, #0x768] ; literal pool symbol address: __ZNSt3__15ctypeIcE2idE
0000000000058618	add	x0, sp, #0x10
000000000005861c	bl	0x888b78 ; symbol stub for: __ZNKSt3__16locale9use_facetERNS0_2idE
0000000000058620	ldr	x8, [x0]
0000000000058624	ldr	x8, [x8, #0x38]
0000000000058628	mov	w1, #0xa
000000000005862c	blr	x8
0000000000058630	mov	x21, x0
0000000000058634	add	x0, sp, #0x10
0000000000058638	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
000000000005863c	mov	x0, x20
0000000000058640	mov	x1, x21
0000000000058644	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
0000000000058648	mov	x0, x20
000000000005864c	bl	0x888f08 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5flushEv
0000000000058650	mov	x0, x19
0000000000058654	bl	__ZNK11cSerCtiBase4DumpEv
0000000000058658	adrp	x0, 2461 ; 0x9f5000
000000000005865c	add	x0, x0, #0x968
0000000000058660	adrp	x1, 2239 ; 0x917000
0000000000058664	add	x1, x1, #0x206 ; literal pool for: "Binary: "
0000000000058668	bl	__ZN8ccOutputlsEPKc
000000000005866c	ldp	x0, x8, [x19, #0x190]
0000000000058670	cmp	x0, x8
0000000000058674	b.eq	0x58794
0000000000058678	sub	w8, w8, w0
000000000005867c	lsl	w1, w8, #3
0000000000058680	adrp	x3, 2239 ; 0x917000
0000000000058684	add	x3, x3, #0xc3 ; literal pool for: "<>"
0000000000058688	add	x20, sp, #0x10
000000000005868c	add	x8, sp, #0x10
0000000000058690	mov	w2, #0x0
0000000000058694	mov	w4, #0x40
0000000000058698	mov	w5, #0x1
000000000005869c	mov	w6, #-0x1
00000000000586a0	bl	__Z17ccBitStreamToTextPKvibPKcibi
00000000000586a4	ldrsb	w8, [sp, #0x27]
00000000000586a8	ldr	x9, [sp, #0x10]
00000000000586ac	cmp	w8, #0x0
00000000000586b0	csel	x1, x9, x20, lt
00000000000586b4	adrp	x0, 2461 ; 0x9f5000
00000000000586b8	add	x0, x0, #0x968
00000000000586bc	bl	__ZN8ccOutputlsEPKc
00000000000586c0	mov	x21, x0
00000000000586c4	ldr	w8, [x0, #0x74]
00000000000586c8	cbnz	w8, 0x58780
00000000000586cc	mov	x20, x21
00000000000586d0	ldr	x8, [x20, #0x78]!
00000000000586d4	ldur	x8, [x8, #-0x18]
00000000000586d8	add	x0, x20, x8
00000000000586dc	add	x8, sp, #0x38
00000000000586e0	bl	0x888b84 ; symbol stub for: __ZNKSt3__18ios_base6getlocEv
00000000000586e4	adrp	x1, 2380 ; 0x9a4000
00000000000586e8	ldr	x1, [x1, #0x768] ; literal pool symbol address: __ZNSt3__15ctypeIcE2idE
00000000000586ec	add	x0, sp, #0x38
00000000000586f0	bl	0x888b78 ; symbol stub for: __ZNKSt3__16locale9use_facetERNS0_2idE
00000000000586f4	ldr	x8, [x0]
00000000000586f8	ldr	x8, [x8, #0x38]
00000000000586fc	mov	w1, #0xa
0000000000058700	blr	x8
0000000000058704	mov	x22, x0
0000000000058708	add	x0, sp, #0x38
000000000005870c	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
0000000000058710	mov	x0, x20
0000000000058714	mov	x1, x22
0000000000058718	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
000000000005871c	mov	x0, x20
0000000000058720	bl	0x888f08 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5flushEv
0000000000058724	ldr	w8, [x21, #0x74]
0000000000058728	cbnz	w8, 0x58780
000000000005872c	ldr	x8, [x20]
0000000000058730	ldur	x8, [x8, #-0x18]
0000000000058734	add	x0, x20, x8
0000000000058738	add	x8, sp, #0x38
000000000005873c	bl	0x888b84 ; symbol stub for: __ZNKSt3__18ios_base6getlocEv
0000000000058740	adrp	x1, 2380 ; 0x9a4000
0000000000058744	ldr	x1, [x1, #0x768] ; literal pool symbol address: __ZNSt3__15ctypeIcE2idE
0000000000058748	add	x0, sp, #0x38
000000000005874c	bl	0x888b78 ; symbol stub for: __ZNKSt3__16locale9use_facetERNS0_2idE
0000000000058750	ldr	x8, [x0]
0000000000058754	ldr	x8, [x8, #0x38]
0000000000058758	mov	w1, #0xa
000000000005875c	blr	x8
0000000000058760	mov	x21, x0
0000000000058764	add	x0, sp, #0x38
0000000000058768	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
000000000005876c	mov	x0, x20
0000000000058770	mov	x1, x21
0000000000058774	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
0000000000058778	mov	x0, x20
000000000005877c	bl	0x888f08 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5flushEv
0000000000058780	ldrsb	w8, [sp, #0x27]
0000000000058784	tbz	w8, #0x1f, 0x58868
0000000000058788	ldr	x0, [sp, #0x10]
000000000005878c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000058790	b	0x58868
0000000000058794	adrp	x0, 2461 ; 0x9f5000
0000000000058798	add	x0, x0, #0x968
000000000005879c	adrp	x1, 2239 ; 0x917000
00000000000587a0	add	x1, x1, #0x20f ; literal pool for: "(empty)"
00000000000587a4	bl	__ZN8ccOutputlsEPKc
00000000000587a8	ldr	w8, [x0, #0x74]
00000000000587ac	cbnz	w8, 0x58868
00000000000587b0	mov	x21, x0
00000000000587b4	mov	x20, x0
00000000000587b8	ldr	x8, [x20, #0x78]!
00000000000587bc	ldur	x8, [x8, #-0x18]
00000000000587c0	add	x0, x20, x8
00000000000587c4	add	x8, sp, #0x10
00000000000587c8	bl	0x888b84 ; symbol stub for: __ZNKSt3__18ios_base6getlocEv
00000000000587cc	adrp	x1, 2380 ; 0x9a4000
00000000000587d0	ldr	x1, [x1, #0x768] ; literal pool symbol address: __ZNSt3__15ctypeIcE2idE
00000000000587d4	add	x0, sp, #0x10
00000000000587d8	bl	0x888b78 ; symbol stub for: __ZNKSt3__16locale9use_facetERNS0_2idE
00000000000587dc	ldr	x8, [x0]
00000000000587e0	ldr	x8, [x8, #0x38]
00000000000587e4	mov	w1, #0xa
00000000000587e8	blr	x8
00000000000587ec	mov	x22, x0
00000000000587f0	add	x0, sp, #0x10
00000000000587f4	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
00000000000587f8	mov	x0, x20
00000000000587fc	mov	x1, x22
0000000000058800	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
0000000000058804	mov	x0, x20
0000000000058808	bl	0x888f08 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5flushEv
000000000005880c	ldr	w8, [x21, #0x74]
0000000000058810	cbnz	w8, 0x58868
0000000000058814	ldr	x8, [x20]
0000000000058818	ldur	x8, [x8, #-0x18]
000000000005881c	add	x0, x20, x8
0000000000058820	add	x8, sp, #0x10
0000000000058824	bl	0x888b84 ; symbol stub for: __ZNKSt3__18ios_base6getlocEv
0000000000058828	adrp	x1, 2380 ; 0x9a4000
000000000005882c	ldr	x1, [x1, #0x768] ; literal pool symbol address: __ZNSt3__15ctypeIcE2idE
0000000000058830	add	x0, sp, #0x10
0000000000058834	bl	0x888b78 ; symbol stub for: __ZNKSt3__16locale9use_facetERNS0_2idE
0000000000058838	ldr	x8, [x0]
000000000005883c	ldr	x8, [x8, #0x38]
0000000000058840	mov	w1, #0xa
0000000000058844	blr	x8
0000000000058848	mov	x21, x0
000000000005884c	add	x0, sp, #0x10
0000000000058850	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
0000000000058854	mov	x0, x20
0000000000058858	mov	x1, x21
000000000005885c	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
0000000000058860	mov	x0, x20
0000000000058864	bl	0x888f08 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5flushEv
0000000000058868	add	x0, x19, #0x88
000000000005886c	bl	__ZNK11cSerCtiBase11BinaryIndex4DumpEv
0000000000058870	add	x0, x19, #0x18
0000000000058874	bl	__ZNK11cSerCtiBase12Intermediary4DumpEv
0000000000058878	adrp	x20, 2461 ; 0x9f5000
000000000005887c	add	x20, x20, #0x968
0000000000058880	adrp	x1, 2239 ; 0x917000
0000000000058884	add	x1, x1, #0x217 ; literal pool for: "Text: "
0000000000058888	mov	x0, x20
000000000005888c	bl	__ZN8ccOutputlsEPKc
0000000000058890	ldrsb	w8, [x19, #0x87]
0000000000058894	tbnz	w8, #0x1f, 0x588b8
0000000000058898	cbz	w8, 0x588c0
000000000005889c	add	x9, x19, #0x70
00000000000588a0	ldr	x10, [x9]
00000000000588a4	cmp	w8, #0x0
00000000000588a8	csel	x1, x10, x9, lt
00000000000588ac	adrp	x0, 2461 ; 0x9f5000
00000000000588b0	add	x0, x0, #0x968
00000000000588b4	b	0x588d0
00000000000588b8	ldr	x9, [x19, #0x78]
00000000000588bc	cbnz	x9, 0x5889c
00000000000588c0	adrp	x0, 2461 ; 0x9f5000
00000000000588c4	add	x0, x0, #0x968
00000000000588c8	adrp	x1, 2239 ; 0x917000
00000000000588cc	add	x1, x1, #0x21e ; literal pool for: " <undefined>"
00000000000588d0	bl	__ZN8ccOutputlsEPKc
00000000000588d4	ldr	w8, [x20, #0x74]
00000000000588d8	cbnz	w8, 0x58938
00000000000588dc	mov	x8, x20
00000000000588e0	ldr	x9, [x8, #0x78]!
00000000000588e4	ldur	x9, [x9, #-0x18]
00000000000588e8	add	x0, x8, x9
00000000000588ec	add	x8, sp, #0x10
00000000000588f0	bl	0x888b84 ; symbol stub for: __ZNKSt3__18ios_base6getlocEv
00000000000588f4	adrp	x1, 2380 ; 0x9a4000
00000000000588f8	ldr	x1, [x1, #0x768] ; literal pool symbol address: __ZNSt3__15ctypeIcE2idE
00000000000588fc	add	x0, sp, #0x10
0000000000058900	bl	0x888b78 ; symbol stub for: __ZNKSt3__16locale9use_facetERNS0_2idE
0000000000058904	ldr	x8, [x0]
0000000000058908	ldr	x8, [x8, #0x38]
000000000005890c	mov	w1, #0xa
0000000000058910	blr	x8
0000000000058914	mov	x21, x0
0000000000058918	add	x0, sp, #0x10
000000000005891c	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
0000000000058920	add	x20, x20, #0x78
0000000000058924	mov	x0, x20
0000000000058928	mov	x1, x21
000000000005892c	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
0000000000058930	mov	x0, x20
; ... (truncated 304 instructions)
```

### `cSerCtiOut::MI_WriteOneMoleculeProperty(ccStreamPacker&, ccMolecule const*, ccMoleculeProperty const*, ccPathThroughStructure*)`

- **符号原名**：`__ZN10cSerCtiOut27MI_WriteOneMoleculePropertyER14ccStreamPackerPK10ccMoleculePK18ccMoleculePropertyP22ccPathThroughStructure`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：423 行

```asm
000000000006b1fc	sub	sp, sp, #0xe0
000000000006b200	stp	x28, x27, [sp, #0x80]
000000000006b204	stp	x26, x25, [sp, #0x90]
000000000006b208	stp	x24, x23, [sp, #0xa0]
000000000006b20c	stp	x22, x21, [sp, #0xb0]
000000000006b210	stp	x20, x19, [sp, #0xc0]
000000000006b214	stp	x29, x30, [sp, #0xd0]
000000000006b218	add	x29, sp, #0xd0
000000000006b21c	mov	x20, x4
000000000006b220	mov	x21, x3
000000000006b224	mov	x22, x2
000000000006b228	mov	x19, x1
000000000006b22c	mov	x23, x0
000000000006b230	ldrb	w2, [x3, #0x8]
000000000006b234	mov	x0, x1
000000000006b238	mov	w1, #0x5
000000000006b23c	bl	__ZN14ccStreamPacker11Append_WordEih
000000000006b240	cbz	x20, 0x6b2d4
000000000006b244	ldr	w0, [x21, #0x64]
000000000006b248	tbz	w0, #0x1f, 0x6b258
000000000006b24c	add	x0, x21, #0x10
000000000006b250	bl	__ZNK5ccSet14CountTotalBitsEv
000000000006b254	str	w0, [x21, #0x64]
000000000006b258	ldp	x9, x8, [x20, #0x10]
000000000006b25c	sub	x8, x8, x9
000000000006b260	lsr	x8, x8, #2
000000000006b264	mov	w9, #0xaaab
000000000006b268	movk	w9, #0xaaaa, lsl #16
000000000006b26c	mul	w8, w8, w9
000000000006b270	cmp	w0, w8
000000000006b274	b.ne	0x6b2d4
000000000006b278	ldr	w0, [x21, #0xbc]
000000000006b27c	tbz	w0, #0x1f, 0x6b2a4
000000000006b280	add	x0, x21, #0x68
000000000006b284	bl	__ZNK5ccSet14CountTotalBitsEv
000000000006b288	str	w0, [x21, #0xbc]
000000000006b28c	ldp	x9, x8, [x20, #0x10]
000000000006b290	sub	x8, x8, x9
000000000006b294	lsr	x8, x8, #2
000000000006b298	mov	w9, #0xaaab
000000000006b29c	movk	w9, #0xaaaa, lsl #16
000000000006b2a0	mul	w8, w8, w9
000000000006b2a4	cmp	w8, #0x1
000000000006b2a8	csinc	w8, w8, wzr, gt
000000000006b2ac	ldp	x10, x9, [x20, #0x28]
000000000006b2b0	sub	x9, x9, x10
000000000006b2b4	lsr	x9, x9, #2
000000000006b2b8	mov	w10, #0xaaab
000000000006b2bc	movk	w10, #0xaaaa, lsl #16
000000000006b2c0	madd	w8, w9, w10, w8
000000000006b2c4	sub	w8, w8, #0x1
000000000006b2c8	cmp	w0, w8
000000000006b2cc	cset	w1, eq
000000000006b2d0	b	0x6b2d8
000000000006b2d4	mov	w1, #0x0
000000000006b2d8	mov	x0, x19
000000000006b2dc	bl	__ZN14ccStreamPacker8_BooleanEb
000000000006b2e0	tbnz	w0, #0x0, 0x6b3c0
000000000006b2e4	cbz	x20, 0x6b310
000000000006b2e8	ldrh	w8, [x23, #0xc]
000000000006b2ec	cmp	w8, #0x1f
000000000006b2f0	b.lo	0x6b310
000000000006b2f4	ldp	x9, x8, [x20, #0x10]
000000000006b2f8	sub	x8, x8, x9
000000000006b2fc	lsr	x8, x8, #2
000000000006b300	mov	w9, #0xaaab
000000000006b304	movk	w9, #0xaaaa, lsl #16
000000000006b308	mul	w24, w8, w9
000000000006b30c	b	0x6b314
000000000006b310	ldr	w24, [x23, #0x188]
000000000006b314	add	x2, x21, #0x10
000000000006b318	add	x8, sp, #0x20
000000000006b31c	mov	x0, x23
000000000006b320	mov	x1, x22
000000000006b324	mov	x3, x20
000000000006b328	bl	__ZNK10cSerCtiOut41MI_ComponentAtom_to_CanonicalIndex_W_or_FEPK10ccMoleculeRK5ccSetP22ccPathThroughStructure
000000000006b32c	add	x1, sp, #0x20
000000000006b330	mov	x0, x19
000000000006b334	mov	x2, x24
000000000006b338	bl	__Z9ccPackSetR14ccStreamPackerRK5ccSeti
000000000006b33c	add	x0, sp, #0x20
000000000006b340	bl	__ZN5ccSetD1Ev
000000000006b344	cbz	x20, 0x6b38c
000000000006b348	ldrh	w8, [x23, #0xc]
000000000006b34c	cmp	w8, #0x1f
000000000006b350	b.lo	0x6b38c
000000000006b354	ldp	x9, x8, [x20, #0x10]
000000000006b358	sub	x8, x8, x9
000000000006b35c	lsr	x8, x8, #2
000000000006b360	mov	w9, #0xaaab
000000000006b364	movk	w9, #0xaaaa, lsl #16
000000000006b368	mul	w8, w8, w9
000000000006b36c	cmp	w8, #0x1
000000000006b370	csinc	w8, w8, wzr, gt
000000000006b374	ldp	x11, x10, [x20, #0x28]
000000000006b378	sub	x10, x10, x11
000000000006b37c	lsr	x10, x10, #2
000000000006b380	madd	w8, w10, w9, w8
000000000006b384	sub	w24, w8, #0x1
000000000006b388	b	0x6b390
000000000006b38c	ldr	w24, [x23, #0x18c]
000000000006b390	add	x2, x21, #0x68
000000000006b394	add	x8, sp, #0x20
000000000006b398	mov	x0, x23
000000000006b39c	mov	x1, x22
000000000006b3a0	mov	x3, x20
000000000006b3a4	bl	__ZNK10cSerCtiOut41MI_ComponentBond_to_CanonicalIndex_W_or_FEPK10ccMoleculeRK5ccSetP22ccPathThroughStructure
000000000006b3a8	add	x1, sp, #0x20
000000000006b3ac	mov	x0, x19
000000000006b3b0	mov	x2, x24
000000000006b3b4	bl	__Z9ccPackSetR14ccStreamPackerRK5ccSeti
000000000006b3b8	add	x0, sp, #0x20
000000000006b3bc	bl	__ZN5ccSetD1Ev
000000000006b3c0	ldr	w8, [x21, #0x8]
000000000006b3c4	cmp	w8, #0xc
000000000006b3c8	b.gt	0x6b410
000000000006b3cc	cmp	w8, #0x1
000000000006b3d0	b.eq	0x6b45c
000000000006b3d4	cmp	w8, #0x3
000000000006b3d8	b.ne	0x6b5c0
000000000006b3dc	ldrb	w8, [x23, #0x9]
000000000006b3e0	cbz	w8, 0x6b4cc
000000000006b3e4	add	x25, x23, #0x268
000000000006b3e8	ldr	x24, [x23, #0x278]
000000000006b3ec	add	x26, x21, #0xe0
000000000006b3f0	mov	x0, x25
000000000006b3f4	mov	x1, x26
000000000006b3f8	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEiEENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE4findIS7_EENS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEERKT_
000000000006b3fc	add	x8, x23, #0x270
000000000006b400	cmp	x8, x0
000000000006b404	b.eq	0x6b500
000000000006b408	ldr	w24, [x0, #0x38]
000000000006b40c	b	0x6b524
000000000006b410	cmp	w8, #0xd
000000000006b414	b.eq	0x6b49c
000000000006b418	cmp	w8, #0x10
000000000006b41c	b.ne	0x6b5c0
000000000006b420	ldr	d0, [x21, #0xd8]
000000000006b424	fcvtzs	w8, d0
000000000006b428	scvtf	d1, w8
000000000006b42c	fcmp	d0, d1
000000000006b430	cset	w1, ne
000000000006b434	mov	x0, x19
000000000006b438	bl	__ZN14ccStreamPacker8_BooleanEb
000000000006b43c	cbz	w0, 0x6b4b0
000000000006b440	ldr	d0, [x21, #0xd8]
000000000006b444	fcvt	s0, d0
000000000006b448	str	s0, [sp, #0x20]
000000000006b44c	add	x1, sp, #0x20
000000000006b450	mov	x0, x19
000000000006b454	bl	__ZN14ccStreamPacker9_Float_32ERKf
000000000006b458	b	0x6b5c0
000000000006b45c	add	x24, sp, #0x20
000000000006b460	add	x8, sp, #0x20
000000000006b464	mov	x0, x21
000000000006b468	bl	__ZNK18ccMoleculeProperty14GetDisplayTextEv
000000000006b46c	ldrsb	w8, [sp, #0x37]
000000000006b470	ldr	x9, [sp, #0x20]
000000000006b474	ldr	w10, [sp, #0x28]
000000000006b478	and	w11, w8, #0xff
000000000006b47c	cmp	w8, #0x0
000000000006b480	csel	w2, w10, w11, lt
000000000006b484	csel	x1, x9, x24, lt
000000000006b488	mov	x0, x19
000000000006b48c	mov	w3, #0x4
000000000006b490	mov	w4, #0x2
000000000006b494	bl	__ZN14ccStreamPacker12_AsciiStringEPKciii
000000000006b498	b	0x6b5b0
000000000006b49c	ldr	w1, [x21, #0xf8]
000000000006b4a0	mov	x0, x19
000000000006b4a4	mov	w2, #0x6
000000000006b4a8	mov	w3, #0x1
000000000006b4ac	b	0x6b4c4
000000000006b4b0	ldr	d0, [x21, #0xd8]
000000000006b4b4	fcvtzs	w1, d0
000000000006b4b8	mov	x0, x19
000000000006b4bc	mov	w2, #0xe
000000000006b4c0	mov	w3, #0x5
000000000006b4c4	bl	__ZN14ccStreamPacker10_CompactlyEjji
000000000006b4c8	b	0x6b5c0
000000000006b4cc	mov	x8, x21
000000000006b4d0	ldr	x9, [x8, #0xe0]!
000000000006b4d4	ldrsb	w10, [x8, #0x17]
000000000006b4d8	ldr	w11, [x8, #0x8]
000000000006b4dc	and	w12, w10, #0xff
000000000006b4e0	cmp	w10, #0x0
000000000006b4e4	csel	w2, w11, w12, lt
000000000006b4e8	csel	x1, x9, x8, lt
000000000006b4ec	mov	x0, x19
000000000006b4f0	mov	w3, #0x2
000000000006b4f4	mov	w4, #0x2
000000000006b4f8	bl	__ZN14ccStreamPacker12_AsciiStringEPKciii
000000000006b4fc	b	0x6b5c0
000000000006b500	str	x26, [sp, #0x20]
000000000006b504	adrp	x2, 2361 ; 0x9a4000
000000000006b508	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000006b50c	add	x3, sp, #0x20
000000000006b510	add	x4, sp, #0x8
000000000006b514	mov	x0, x25
000000000006b518	mov	x1, x26
000000000006b51c	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEiEENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE25__emplace_unique_key_argsIS7_JRKNS_21piecewise_construct_tENS_5tupleIJRKS7_EEENSJ_IJEEEEEENS_4pairINS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
000000000006b520	str	w24, [x0, #0x38]
000000000006b524	adrp	x1, 2219 ; 0x916000
000000000006b528	add	x1, x1, #0x255 ; literal pool for: "n"
000000000006b52c	add	x25, sp, #0x20
000000000006b530	add	x0, sp, #0x20
000000000006b534	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000006b538	cmp	w24, #0x1
000000000006b53c	b.lt	0x6b584
000000000006b540	add	x26, sp, #0x8
000000000006b544	add	x8, sp, #0x8
000000000006b548	mov	x0, x24
000000000006b54c	mov	x1, #0x0
000000000006b550	bl	__ZN2cs8NumToStrEiPKc
000000000006b554	ldrb	w8, [sp, #0x1f]
000000000006b558	sxtb	w9, w8
000000000006b55c	ldp	x10, x11, [sp, #0x8]
000000000006b560	cmp	w9, #0x0
000000000006b564	csel	x1, x10, x26, lt
000000000006b568	csel	x2, x11, x8, lt
000000000006b56c	add	x0, sp, #0x20
000000000006b570	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
000000000006b574	ldrsb	w8, [sp, #0x1f]
000000000006b578	tbz	w8, #0x1f, 0x6b584
000000000006b57c	ldr	x0, [sp, #0x8]
000000000006b580	bl	0x889280 ; symbol stub for: __ZdlPv
000000000006b584	ldrsb	w8, [sp, #0x37]
000000000006b588	ldr	x9, [sp, #0x20]
000000000006b58c	ldr	w10, [sp, #0x28]
000000000006b590	and	w11, w8, #0xff
000000000006b594	cmp	w8, #0x0
000000000006b598	csel	w2, w10, w11, lt
000000000006b59c	csel	x1, x9, x25, lt
000000000006b5a0	mov	x0, x19
000000000006b5a4	mov	w3, #0x2
000000000006b5a8	mov	w4, #0x2
000000000006b5ac	bl	__ZN14ccStreamPacker12_AsciiStringEPKciii
000000000006b5b0	ldrsb	w8, [sp, #0x37]
000000000006b5b4	tbz	w8, #0x1f, 0x6b5c0
000000000006b5b8	ldr	x0, [sp, #0x20]
000000000006b5bc	bl	0x889280 ; symbol stub for: __ZdlPv
000000000006b5c0	ldp	x24, x8, [x21, #0xc0]
000000000006b5c4	cmp	x24, x8
000000000006b5c8	b.eq	0x6b7e4
000000000006b5cc	stp	xzr, xzr, [sp, #0x20]
000000000006b5d0	mov	w25, #0xaaab
000000000006b5d4	movk	w25, #0xaaaa, lsl #16
000000000006b5d8	mov	x27, #0x1
000000000006b5dc	mov	x28, #-0x5555555555555556
000000000006b5e0	movk	x28, #0xaaab
; ... (truncated 173 instructions)
```

### `cSerCtiOut::MI_Write_LeadGlob(ccMoleculeOrReaction const&) const`

- **符号原名**：`__ZNK10cSerCtiOut17MI_Write_LeadGlobERK20ccMoleculeOrReaction`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：285 行

```asm
000000000005bf44	sub	sp, sp, #0xa0
000000000005bf48	stp	x26, x25, [sp, #0x50]
000000000005bf4c	stp	x24, x23, [sp, #0x60]
000000000005bf50	stp	x22, x21, [sp, #0x70]
000000000005bf54	stp	x20, x19, [sp, #0x80]
000000000005bf58	stp	x29, x30, [sp, #0x90]
000000000005bf5c	add	x29, sp, #0x90
000000000005bf60	mov	x20, x1
000000000005bf64	mov	x19, x0
000000000005bf68	mov	x0, sp
000000000005bf6c	bl	__ZN14ccStreamPackerC1Ev
000000000005bf70	ldrh	w8, [x19, #0xc]
000000000005bf74	ldr	w1, [x19, #0x188]
000000000005bf78	cmp	w8, #0xf
000000000005bf7c	b.lo	0x5bf90
000000000005bf80	ldr	w2, [x19, #0x18c]
000000000005bf84	mov	x0, sp
000000000005bf88	bl	__Z25ccSerializeAtomBondCountsR14ccStreamPackerii
000000000005bf8c	b	0x5bfb8
000000000005bf90	mov	x0, sp
000000000005bf94	mov	w2, #0x1f
000000000005bf98	mov	w3, #0x2
000000000005bf9c	bl	__ZN14ccStreamPacker10_CompactlyEjji
000000000005bfa0	ldr	w1, [x19, #0x18c]
000000000005bfa4	ldr	w8, [x19, #0x188]
000000000005bfa8	add	w2, w8, #0xc
000000000005bfac	mov	x0, sp
000000000005bfb0	mov	w3, #0x1
000000000005bfb4	bl	__ZN14ccStreamPacker10_CompactlyEjji
000000000005bfb8	ldrb	w8, [x19, #0x14]
000000000005bfbc	cbz	w8, 0x5c118
000000000005bfc0	ldr	x22, [x19, #0x2a8]
000000000005bfc4	ldr	x8, [x19, #0x2b0]
000000000005bfc8	cmp	x22, x8
000000000005bfcc	b.eq	0x5c08c
000000000005bfd0	mov	w25, #0x0
000000000005bfd4	mov	w23, #0x1
000000000005bfd8	mov	w24, #0x2e
000000000005bfdc	ldp	x26, x9, [x22]
000000000005bfe0	cmp	x26, x9
000000000005bfe4	b.eq	0x5c07c
000000000005bfe8	ldr	w21, [x26, #0xbc]
000000000005bfec	ldrh	w8, [x19, #0xc]
000000000005bff0	cmp	w8, #0x1c
000000000005bff4	b.lo	0x5c000
000000000005bff8	ldrb	w8, [x19, #0x9]
000000000005bffc	cbz	w8, 0x5c040
000000000005c000	cmp	w21, #0x1
000000000005c004	cset	w1, eq
000000000005c008	mov	x0, sp
000000000005c00c	bl	__ZN14ccStreamPacker8_BooleanEb
000000000005c010	tbz	w25, #0x0, 0x5c028
000000000005c014	cmp	w21, #0x5
000000000005c018	lsl	w8, w23, w21
000000000005c01c	and	w8, w8, w24
000000000005c020	ccmp	w8, #0x0, #0x4, ls
000000000005c024	b.eq	0x5c058
000000000005c028	add	x26, x26, #0x100
000000000005c02c	ldr	x8, [x22, #0x8]
000000000005c030	mov	w25, #0x1
000000000005c034	cmp	x26, x8
000000000005c038	b.ne	0x5bfe8
000000000005c03c	b	0x5c074
000000000005c040	mov	x0, sp
000000000005c044	mov	x1, x21
000000000005c048	mov	w2, #0x3
000000000005c04c	mov	w3, #0x1
000000000005c050	bl	__ZN14ccStreamPacker10_CompactlyEjji
000000000005c054	b	0x5c010
000000000005c058	ldrb	w8, [x19, #0x9]
000000000005c05c	cbnz	w8, 0x5c028
000000000005c060	cmp	w21, #0x4
000000000005c064	cset	w1, eq
000000000005c068	mov	x0, sp
000000000005c06c	bl	__ZN14ccStreamPacker8_BooleanEb
000000000005c070	b	0x5c028
000000000005c074	ldr	x8, [x19, #0x2b0]
000000000005c078	mov	w25, #0x1
000000000005c07c	add	x22, x22, #0x18
000000000005c080	cmp	x22, x8
000000000005c084	b.ne	0x5bfdc
000000000005c088	b	0x5c090
000000000005c08c	mov	x8, x22
000000000005c090	ldp	x9, x8, [x8, #-0x18]
000000000005c094	cmp	x9, x8
000000000005c098	cset	w1, eq
000000000005c09c	mov	x0, sp
000000000005c0a0	bl	__ZN14ccStreamPacker8_BooleanEb
000000000005c0a4	ldrh	w8, [x19, #0xc]
000000000005c0a8	cmp	w8, #0x1d
000000000005c0ac	b.lo	0x5c118
000000000005c0b0	ldrb	w1, [x19, #0x15]
000000000005c0b4	mov	x0, sp
000000000005c0b8	bl	__ZN14ccStreamPacker8_BooleanEb
000000000005c0bc	cbz	w0, 0x5c0c8
000000000005c0c0	ldrb	w8, [x19, #0x9]
000000000005c0c4	cbz	w8, 0x5c288
000000000005c0c8	ldr	w8, [x19, #0x128]
000000000005c0cc	cmn	w8, #0x1
000000000005c0d0	cset	w1, ne
000000000005c0d4	mov	x0, sp
000000000005c0d8	bl	__ZN14ccStreamPacker8_BooleanEb
000000000005c0dc	cbz	w0, 0x5c0f0
000000000005c0e0	add	x1, x19, #0xd8
000000000005c0e4	mov	x0, sp
000000000005c0e8	mov	w2, #-0x2
000000000005c0ec	bl	__Z9ccPackSetR14ccStreamPackerRK5ccSeti
000000000005c0f0	ldr	w8, [x19, #0x180]
000000000005c0f4	cmn	w8, #0x1
000000000005c0f8	cset	w1, ne
000000000005c0fc	mov	x0, sp
000000000005c100	bl	__ZN14ccStreamPacker8_BooleanEb
000000000005c104	cbz	w0, 0x5c118
000000000005c108	add	x1, x19, #0x130
000000000005c10c	mov	x0, sp
000000000005c110	mov	w2, #-0x2
000000000005c114	bl	__Z9ccPackSetR14ccStreamPackerRK5ccSeti
000000000005c118	ldrb	w8, [x19, #0x9]
000000000005c11c	cbz	w8, 0x5c16c
000000000005c120	add	x1, x19, #0x18
000000000005c124	mov	x0, sp
000000000005c128	mov	w2, #0x1
000000000005c12c	bl	__ZNK14ccStreamPacker24DataAsVectorWithBitCountER17ccVecWithBitCount17TransferOwnership
000000000005c130	adrp	x8, 2401 ; 0x9bd000
000000000005c134	add	x8, x8, #0x818
000000000005c138	add	x8, x8, #0x10
000000000005c13c	str	x8, [sp]
000000000005c140	ldr	x0, [sp, #0x20]
000000000005c144	cbz	x0, 0x5c150
000000000005c148	str	x0, [sp, #0x28]
000000000005c14c	bl	0x889280 ; symbol stub for: __ZdlPv
000000000005c150	ldp	x29, x30, [sp, #0x90]
000000000005c154	ldp	x20, x19, [sp, #0x80]
000000000005c158	ldp	x22, x21, [sp, #0x70]
000000000005c15c	ldp	x24, x23, [sp, #0x60]
000000000005c160	ldp	x26, x25, [sp, #0x50]
000000000005c164	add	sp, sp, #0xa0
000000000005c168	ret
000000000005c16c	ldrb	w8, [x19, #0x8]
000000000005c170	cbz	w8, 0x5c120
000000000005c174	ldrh	w2, [x20, #0x30]
000000000005c178	mov	x0, sp
000000000005c17c	mov	w1, #0x10
000000000005c180	bl	__ZN14ccStreamPacker9Append_16Eit
000000000005c184	ldrb	w8, [x19, #0x14]
000000000005c188	cbz	w8, 0x5c22c
000000000005c18c	ldrh	w8, [x19, #0xc]
000000000005c190	cmp	w8, #0x11
000000000005c194	b.lo	0x5c22c
000000000005c198	ldr	x21, [x19, #0x2a8]
000000000005c19c	ldr	x8, [x19, #0x2b0]
000000000005c1a0	cmp	x21, x8
000000000005c1a4	b.eq	0x5c22c
000000000005c1a8	ldp	x22, x9, [x21]
000000000005c1ac	cmp	x22, x9
000000000005c1b0	b.eq	0x5c224
000000000005c1b4	ldr	x9, [x21]
000000000005c1b8	ldr	x8, [x22]
000000000005c1bc	ldr	x8, [x8, #0x8]
000000000005c1c0	cmp	x22, x9
000000000005c1c4	b.eq	0x5c1d8
000000000005c1c8	ldur	x9, [x22, #-0x100]
000000000005c1cc	ldr	x9, [x9, #0x8]
000000000005c1d0	cmp	x8, x9
000000000005c1d4	b.eq	0x5c210
000000000005c1d8	ldr	w23, [x8, #0x30]
000000000005c1dc	ldr	w24, [x20, #0x30]
000000000005c1e0	cmp	w23, w24
000000000005c1e4	cset	w1, ne
000000000005c1e8	mov	x0, sp
000000000005c1ec	bl	__ZN14ccStreamPacker8_BooleanEb
000000000005c1f0	cmp	w23, w24
000000000005c1f4	b.eq	0x5c210
000000000005c1f8	ldr	x8, [x22]
000000000005c1fc	ldr	x8, [x8, #0x8]
000000000005c200	ldrh	w2, [x8, #0x30]
000000000005c204	mov	x0, sp
000000000005c208	mov	w1, #0x10
000000000005c20c	bl	__ZN14ccStreamPacker9Append_16Eit
000000000005c210	add	x22, x22, #0x100
000000000005c214	ldr	x8, [x21, #0x8]
000000000005c218	cmp	x22, x8
000000000005c21c	b.ne	0x5c1b4
000000000005c220	ldr	x8, [x19, #0x2b0]
000000000005c224	add	x21, x21, #0x18
000000000005c228	b	0x5c1a0
000000000005c22c	ldrb	w8, [x20, #0x2f]
000000000005c230	sxtb	w9, w8
000000000005c234	ldr	x10, [x20, #0x20]
000000000005c238	cmp	w9, #0x0
000000000005c23c	csel	x21, x10, x8, lt
000000000005c240	cmp	x21, #0x0
000000000005c244	cset	w1, ne
000000000005c248	mov	x0, sp
000000000005c24c	bl	__ZN14ccStreamPacker8_BooleanEb
000000000005c250	cbz	x21, 0x5c120
000000000005c254	add	x8, x20, #0x18
000000000005c258	ldrsb	w9, [x20, #0x2f]
000000000005c25c	ldr	x10, [x20, #0x18]
000000000005c260	ldr	w11, [x20, #0x20]
000000000005c264	and	w12, w9, #0xff
000000000005c268	cmp	w9, #0x0
000000000005c26c	csel	w2, w11, w12, lt
000000000005c270	csel	x1, x10, x8, lt
000000000005c274	mov	x0, sp
000000000005c278	mov	w3, #0x1f
000000000005c27c	mov	w4, #0x2
000000000005c280	bl	__ZN14ccStreamPacker12_AsciiStringEPKciii
000000000005c284	b	0x5c120
000000000005c288	ldrb	w8, [x19, #0x8]
000000000005c28c	cbz	w8, 0x5c0c8
000000000005c290	ldp	x9, x8, [x19, #0xc0]
000000000005c294	sub	x8, x8, x9
000000000005c298	lsr	x22, x8, #2
000000000005c29c	add	w8, w22, #0x3
000000000005c2a0	cmp	w22, #0x0
000000000005c2a4	csel	w8, w8, w22, lt
000000000005c2a8	asr	w21, w8, #2
000000000005c2ac	mov	x0, sp
000000000005c2b0	mov	x1, x21
000000000005c2b4	mov	w2, #0x7
000000000005c2b8	mov	w3, #0x2
000000000005c2bc	bl	__ZN14ccStreamPacker10_CompactlyEjji
000000000005c2c0	ldp	x23, x8, [x19, #0xc0]
000000000005c2c4	mov	x9, x23
000000000005c2c8	cmp	x23, x8
000000000005c2cc	b.eq	0x5c308
000000000005c2d0	add	x10, x23, #0x4
000000000005c2d4	mov	x9, x23
000000000005c2d8	cmp	x10, x8
000000000005c2dc	b.eq	0x5c308
000000000005c2e0	ldr	w11, [x23]
000000000005c2e4	mov	x9, x23
000000000005c2e8	mov	x12, x10
000000000005c2ec	ldr	w13, [x12], #0x4
000000000005c2f0	cmp	w11, w13
000000000005c2f4	csel	w11, w11, w13, gt
000000000005c2f8	csel	x9, x10, x9, lt
000000000005c2fc	mov	x10, x12
000000000005c300	cmp	x12, x8
000000000005c304	b.ne	0x5c2ec
000000000005c308	cmp	w22, #0x4
000000000005c30c	b.lt	0x5c0c8
000000000005c310	ldr	w22, [x9]
000000000005c314	ldr	w1, [x23]
000000000005c318	mov	x0, sp
000000000005c31c	mov	x2, x22
000000000005c320	mov	w3, #0x2
000000000005c324	bl	__ZN14ccStreamPacker10_CompactlyEjji
000000000005c328	ldr	w1, [x23, #0x4]
; ... (truncated 35 instructions)
```

### `cSerCtiOut::MI_PerceiveAtom(ccMolecule const&, int, AtomInfo&)`

- **符号原名**：`__ZN10cSerCtiOut15MI_PerceiveAtomERK10ccMoleculeiR8AtomInfo`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：212 行

```asm
0000000000060c34	sub	sp, sp, #0x60
0000000000060c38	stp	x26, x25, [sp, #0x10]
0000000000060c3c	stp	x24, x23, [sp, #0x20]
0000000000060c40	stp	x22, x21, [sp, #0x30]
0000000000060c44	stp	x20, x19, [sp, #0x40]
0000000000060c48	stp	x29, x30, [sp, #0x50]
0000000000060c4c	add	x29, sp, #0x50
0000000000060c50	mov	x19, x3
0000000000060c54	mov	x22, x2
0000000000060c58	mov	x23, x1
0000000000060c5c	mov	x21, x0
0000000000060c60	ldr	x8, [x1]
0000000000060c64	ldr	x8, [x8, #0x198]
0000000000060c68	mov	x0, x1
0000000000060c6c	mov	x1, x2
0000000000060c70	blr	x8
0000000000060c74	mov	x20, x0
0000000000060c78	ldr	x8, [x0]
0000000000060c7c	ldr	x8, [x8, #0x18]
0000000000060c80	blr	x8
0000000000060c84	str	w0, [x19]
0000000000060c88	ldr	w8, [x21, #0x10]
0000000000060c8c	tbnz	w8, #0x0, 0x60c98
0000000000060c90	ldr	w9, [x20, #0x14]
0000000000060c94	b	0x60c9c
0000000000060c98	mov	w9, #0x6
0000000000060c9c	str	w9, [x19, #0x4]
0000000000060ca0	tbnz	w8, #0x1, 0x60cac
0000000000060ca4	ldr	w9, [x20, #0x30]
0000000000060ca8	b	0x60cb0
0000000000060cac	mov	w9, #0x0
0000000000060cb0	str	w9, [x19, #0x8]
0000000000060cb4	tbnz	w8, #0x2, 0x60cc0
0000000000060cb8	ldr	w9, [x20, #0x34]
0000000000060cbc	b	0x60cc4
0000000000060cc0	mov	w9, #0x0
0000000000060cc4	str	w9, [x19, #0xc]
0000000000060cc8	ldr	w9, [x20, #0x38]
0000000000060ccc	and	w10, w9, #0xffff
0000000000060cd0	tst	w8, #0x8
0000000000060cd4	csel	w10, w10, wzr, eq
0000000000060cd8	str	w10, [x19, #0x10]
0000000000060cdc	tst	w9, #0xffff0000
0000000000060ce0	cset	w9, ne
0000000000060ce4	strb	w9, [x19, #0x14]
0000000000060ce8	tbnz	w8, #0x6, 0x60cf8
0000000000060cec	ldrh	w8, [x21, #0xc]
0000000000060cf0	cmp	w8, #0xf
0000000000060cf4	b.hi	0x60e24
0000000000060cf8	str	xzr, [x19, #0x18]
0000000000060cfc	ldrb	w8, [x21, #0x9]
0000000000060d00	cbz	w8, 0x60d40
0000000000060d04	ldr	w8, [x19, #0x4]
0000000000060d08	cmp	w8, #0x1
0000000000060d0c	b.ne	0x60d68
0000000000060d10	ldr	w8, [x19, #0x10]
0000000000060d14	and	w9, w8, #0xfffffffe
0000000000060d18	cmp	w9, #0x2
0000000000060d1c	b.ne	0x60d68
0000000000060d20	ldrb	w9, [x19, #0x14]
0000000000060d24	cbnz	w9, 0x60d68
0000000000060d28	cmp	w8, #0x2
0000000000060d2c	mov	w8, #0xe1
0000000000060d30	cinc	w8, w8, ne
0000000000060d34	str	w8, [x19, #0x4]
0000000000060d38	str	wzr, [x19, #0x10]
0000000000060d3c	b	0x60d68
0000000000060d40	ldrb	w8, [x21, #0x8]
0000000000060d44	cbnz	w8, 0x60d68
0000000000060d48	ldr	w8, [x19, #0x4]
0000000000060d4c	sub	w9, w8, #0xe1
0000000000060d50	cmp	w9, #0x1
0000000000060d54	b.hi	0x60d68
0000000000060d58	sub	w8, w8, #0xdf
0000000000060d5c	str	w8, [x19, #0x10]
0000000000060d60	mov	w8, #0x1
0000000000060d64	str	w8, [x19, #0x4]
0000000000060d68	strb	wzr, [x19, #0x28]
0000000000060d6c	ldr	x8, [x23]
0000000000060d70	ldr	x8, [x8, #0x20]
0000000000060d74	mov	x0, x23
0000000000060d78	blr	x8
0000000000060d7c	cbz	w0, 0x60d98
0000000000060d80	ldr	w8, [x20, #0x48]
0000000000060d84	mov	w9, #0x3
0000000000060d88	ands	w8, w9, w8, lsr #14
0000000000060d8c	str	w8, [x19, #0x24]
0000000000060d90	cset	w8, ne
0000000000060d94	strb	w8, [x19, #0x28]
0000000000060d98	ldr	x8, [x21, #0x288]
0000000000060d9c	cbz	x8, 0x60df8
0000000000060da0	ldr	x9, [x8, #0x10]
0000000000060da4	cbz	x9, 0x60df8
0000000000060da8	ldr	x10, [x8, #0x8]!
0000000000060dac	cbz	x10, 0x60df8
0000000000060db0	mov	x9, x8
0000000000060db4	ldr	x11, [x10, #0x20]
0000000000060db8	add	x12, x10, #0x8
0000000000060dbc	cmp	x11, x23
0000000000060dc0	csel	x11, x12, x10, lo
0000000000060dc4	csel	x9, x9, x10, lo
0000000000060dc8	ldr	x10, [x11]
0000000000060dcc	cbnz	x10, 0x60db4
0000000000060dd0	cmp	x9, x8
0000000000060dd4	b.eq	0x60df8
0000000000060dd8	ldr	x8, [x9, #0x20]
0000000000060ddc	cmp	x8, x23
0000000000060de0	b.hi	0x60df8
0000000000060de4	add	x0, x9, #0x28
0000000000060de8	mov	x1, x22
0000000000060dec	bl	__ZNK10ccSetArray13LocateElementEi
0000000000060df0	add	w8, w0, #0x1
0000000000060df4	str	w8, [x19, #0x20]
0000000000060df8	mov	w8, #0x1
0000000000060dfc	strb	w8, [x19, #0x2a]
0000000000060e00	ldrb	w8, [x21, #0x9]
0000000000060e04	cbnz	w8, 0x60f68
0000000000060e08	ldr	w8, [x20, #0x3c]
0000000000060e0c	cmp	w8, #0x0
0000000000060e10	cset	w9, ne
0000000000060e14	strb	w9, [x19, #0x29]
0000000000060e18	cbz	w8, 0x60f1c
0000000000060e1c	mov	w8, #0x0
0000000000060e20	b	0x60f64
0000000000060e24	ldrb	w8, [x21, #0x9]
0000000000060e28	cbz	w8, 0x60f3c
0000000000060e2c	mov	x0, x23
0000000000060e30	mov	x1, x22
0000000000060e34	mov	w2, #0x0
0000000000060e38	mov	w3, #0x0
0000000000060e3c	bl	__Z26ccGetRelativeStereoForAtomRK10ccMoleculei8TristateS2_
0000000000060e40	mov	x1, x19
0000000000060e44	str	w0, [x1, #0x18]!
0000000000060e48	sub	w8, w0, #0x3
0000000000060e4c	cmp	w8, #0x2
0000000000060e50	b.hs	0x60f34
0000000000060e54	ldr	w8, [x20, #0x44]
0000000000060e58	mov	x24, x19
0000000000060e5c	str	w8, [x24, #0x1c]!
0000000000060e60	add	x0, x21, #0x250
0000000000060e64	str	x1, [sp, #0x8]
0000000000060e68	adrp	x2, 2372 ; 0x9a4000
0000000000060e6c	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000060e70	add	x3, sp, #0x8
0000000000060e74	mov	x4, sp
0000000000060e78	bl	__ZNSt3__16__treeINS_12__value_typeI20ccEnhancedStereoTypeNS_3mapIiiNS_4lessIiEENS_9allocatorINS_4pairIKiiEEEEEEEENS_19__map_value_compareIS2_SC_NS4_IS2_EELb1EEENS6_ISC_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSM_IJEEEEEENS7_INS_15__tree_iteratorISC_PNS_11__tree_nodeISC_PvEElEEbEERKT_DpOT0_
0000000000060e7c	add	x25, x0, #0x28
0000000000060e80	mov	x8, x0
0000000000060e84	ldr	x11, [x8, #0x30]!
0000000000060e88	cbz	x11, 0x60ec4
0000000000060e8c	ldr	w9, [x24]
0000000000060e90	mov	x10, x8
0000000000060e94	ldr	w12, [x11, #0x1c]
0000000000060e98	add	x13, x11, #0x8
0000000000060e9c	cmp	w12, w9
0000000000060ea0	csel	x12, x13, x11, lt
0000000000060ea4	csel	x10, x10, x11, lt
0000000000060ea8	ldr	x11, [x12]
0000000000060eac	cbnz	x11, 0x60e94
0000000000060eb0	cmp	x10, x8
0000000000060eb4	b.eq	0x60ec4
0000000000060eb8	ldr	w8, [x10, #0x1c]
0000000000060ebc	cmp	w9, w8
0000000000060ec0	b.ge	0x60ef0
0000000000060ec4	ldr	w8, [x0, #0x38]
0000000000060ec8	add	w26, w8, #0x1
0000000000060ecc	str	x24, [sp, #0x8]
0000000000060ed0	adrp	x2, 2372 ; 0x9a4000
0000000000060ed4	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000060ed8	add	x3, sp, #0x8
0000000000060edc	mov	x4, sp
0000000000060ee0	mov	x0, x25
0000000000060ee4	mov	x1, x24
0000000000060ee8	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
0000000000060eec	str	w26, [x0, #0x20]
0000000000060ef0	str	x24, [sp, #0x8]
0000000000060ef4	adrp	x2, 2372 ; 0x9a4000
0000000000060ef8	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000060efc	add	x3, sp, #0x8
0000000000060f00	mov	x4, sp
0000000000060f04	mov	x0, x25
0000000000060f08	mov	x1, x24
0000000000060f0c	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
0000000000060f10	ldr	w8, [x0, #0x20]
0000000000060f14	str	w8, [x24]
0000000000060f18	b	0x60cfc
0000000000060f1c	ldr	x8, [x20, #0x50]
0000000000060f20	cbz	x8, 0x60f50
0000000000060f24	ldrsb	w9, [x8, #0x17]
0000000000060f28	tbnz	w9, #0x1f, 0x60f58
0000000000060f2c	and	x8, x9, #0xff
0000000000060f30	b	0x60f5c
0000000000060f34	str	xzr, [x1]
0000000000060f38	b	0x60cfc
0000000000060f3c	ldrb	w8, [x21, #0x8]
0000000000060f40	cbz	w8, 0x60e2c
0000000000060f44	ldr	d0, [x20, #0x40]
0000000000060f48	str	d0, [x19, #0x18]
0000000000060f4c	b	0x60cfc
0000000000060f50	mov	w8, #0x1
0000000000060f54	b	0x60f64
0000000000060f58	ldr	x8, [x8, #0x8]
0000000000060f5c	cmp	x8, #0x0
0000000000060f60	cset	w8, eq
0000000000060f64	strb	w8, [x19, #0x2a]
0000000000060f68	ldp	x29, x30, [sp, #0x50]
0000000000060f6c	ldp	x20, x19, [sp, #0x40]
0000000000060f70	ldp	x22, x21, [sp, #0x30]
0000000000060f74	ldp	x24, x23, [sp, #0x20]
0000000000060f78	ldp	x26, x25, [sp, #0x10]
0000000000060f7c	add	sp, sp, #0x60
0000000000060f80	ret
```

### `cSerCtiOut::FromFragment::operator<(cSerCtiOut::FromFragment const&) const`

- **符号原名**：`__ZNK10cSerCtiOut12FromFragmentltERKS0_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：197 行

```asm
000000000005a6b8	sub	sp, sp, #0x60
000000000005a6bc	stp	x24, x23, [sp, #0x20]
000000000005a6c0	stp	x22, x21, [sp, #0x30]
000000000005a6c4	stp	x20, x19, [sp, #0x40]
000000000005a6c8	stp	x29, x30, [sp, #0x50]
000000000005a6cc	add	x29, sp, #0x50
000000000005a6d0	mov	x19, x1
000000000005a6d4	mov	x20, x0
000000000005a6d8	add	x21, x0, #0x8
000000000005a6dc	ldr	w23, [x0, #0x5c]
000000000005a6e0	tbz	w23, #0x1f, 0x5a6f4
000000000005a6e4	mov	x0, x21
000000000005a6e8	bl	__ZNK5ccSet14CountTotalBitsEv
000000000005a6ec	mov	x23, x0
000000000005a6f0	str	w0, [x20, #0x5c]
000000000005a6f4	add	x22, x19, #0x8
000000000005a6f8	ldr	w0, [x19, #0x5c]
000000000005a6fc	tbz	w0, #0x1f, 0x5a70c
000000000005a700	mov	x0, x22
000000000005a704	bl	__ZNK5ccSet14CountTotalBitsEv
000000000005a708	str	w0, [x19, #0x5c]
000000000005a70c	cmp	w23, w0
000000000005a710	b.ne	0x5a7b8
000000000005a714	add	x21, x20, #0x60
000000000005a718	ldr	w23, [x20, #0xb4]
000000000005a71c	tbz	w23, #0x1f, 0x5a730
000000000005a720	mov	x0, x21
000000000005a724	bl	__ZNK5ccSet14CountTotalBitsEv
000000000005a728	mov	x23, x0
000000000005a72c	str	w0, [x20, #0xb4]
000000000005a730	add	x22, x19, #0x60
000000000005a734	ldr	w0, [x19, #0xb4]
000000000005a738	tbz	w0, #0x1f, 0x5a748
000000000005a73c	mov	x0, x22
000000000005a740	bl	__ZNK5ccSet14CountTotalBitsEv
000000000005a744	str	w0, [x19, #0xb4]
000000000005a748	cmp	w23, w0
000000000005a74c	b.ne	0x5a7c8
000000000005a750	ldp	x21, x23, [x20, #0xc8]
000000000005a754	sub	x2, x23, x21
000000000005a758	ldp	x22, x24, [x19, #0xc8]
000000000005a75c	sub	x8, x24, x22
000000000005a760	cmp	x2, x8
000000000005a764	b.ne	0x5a778
000000000005a768	mov	x0, x21
000000000005a76c	mov	x1, x22
000000000005a770	bl	0x88967c ; symbol stub for: _memcmp
000000000005a774	cbz	w0, 0x5a84c
000000000005a778	cmp	x22, x24
000000000005a77c	b.eq	0x5a7b0
000000000005a780	add	x8, x22, #0x1
000000000005a784	cmp	x21, x23
000000000005a788	b.eq	0x5a844
000000000005a78c	ldrb	w9, [x21]
000000000005a790	ldurb	w10, [x8, #-0x1]
000000000005a794	cmp	w9, w10
000000000005a798	b.lo	0x5a844
000000000005a79c	add	x21, x21, #0x1
000000000005a7a0	cmp	w10, w9
000000000005a7a4	ccmp	x8, x24, #0x4, hs
000000000005a7a8	add	x8, x8, #0x1
000000000005a7ac	b.ne	0x5a784
000000000005a7b0	mov	w0, #0x0
000000000005a7b4	b	0x5a82c
000000000005a7b8	ldr	w23, [x20, #0x5c]
000000000005a7bc	tbnz	w23, #0x1f, 0x5a7d8
000000000005a7c0	tbz	w0, #0x1f, 0x5a824
000000000005a7c4	b	0x5a7f0
000000000005a7c8	ldr	w23, [x20, #0xb4]
000000000005a7cc	tbnz	w23, #0x1f, 0x5a800
000000000005a7d0	tbz	w0, #0x1f, 0x5a824
000000000005a7d4	b	0x5a818
000000000005a7d8	mov	x0, x21
000000000005a7dc	bl	__ZNK5ccSet14CountTotalBitsEv
000000000005a7e0	mov	x23, x0
000000000005a7e4	str	w0, [x20, #0x5c]
000000000005a7e8	ldr	w0, [x19, #0x5c]
000000000005a7ec	tbz	w0, #0x1f, 0x5a824
000000000005a7f0	mov	x0, x22
000000000005a7f4	bl	__ZNK5ccSet14CountTotalBitsEv
000000000005a7f8	str	w0, [x19, #0x5c]
000000000005a7fc	b	0x5a824
000000000005a800	mov	x0, x21
000000000005a804	bl	__ZNK5ccSet14CountTotalBitsEv
000000000005a808	mov	x23, x0
000000000005a80c	str	w0, [x20, #0xb4]
000000000005a810	ldr	w0, [x19, #0xb4]
000000000005a814	tbz	w0, #0x1f, 0x5a824
000000000005a818	mov	x0, x22
000000000005a81c	bl	__ZNK5ccSet14CountTotalBitsEv
000000000005a820	str	w0, [x19, #0xb4]
000000000005a824	cmp	w23, w0
000000000005a828	cset	w0, gt
000000000005a82c	ldp	x29, x30, [sp, #0x50]
000000000005a830	ldp	x20, x19, [sp, #0x40]
000000000005a834	ldp	x22, x21, [sp, #0x30]
000000000005a838	ldp	x24, x23, [sp, #0x20]
000000000005a83c	add	sp, sp, #0x60
000000000005a840	ret
000000000005a844	mov	w0, #0x1
000000000005a848	b	0x5a82c
000000000005a84c	ldr	x21, [x20, #0xe8]
000000000005a850	cmp	x21, #0x0
000000000005a854	cset	w0, eq
000000000005a858	ldr	x8, [x19, #0xe8]
000000000005a85c	cmp	x8, #0x0
000000000005a860	cset	w9, ne
000000000005a864	cmp	w0, w9
000000000005a868	b.eq	0x5a82c
000000000005a86c	cbz	x21, 0x5a910
000000000005a870	cbz	x8, 0x5a910
000000000005a874	ldr	x9, [x21, #0x10]
000000000005a878	ldr	x10, [x8, #0x10]
000000000005a87c	cmp	x9, x10
000000000005a880	b.ne	0x5a960
000000000005a884	ldr	x22, [x21], #0x8
000000000005a888	cmp	x22, x21
000000000005a88c	b.eq	0x5a910
000000000005a890	ldr	x23, [x8]
000000000005a894	add	x1, x22, #0x20
000000000005a898	add	x2, x23, #0x20
000000000005a89c	mov	x0, sp
000000000005a8a0	bl	__ZNKSt3__110__equal_toclB8ue170006INS_4pairIKNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEiEESA_EEbRKT_RKT0_
000000000005a8a4	tbz	w0, #0x0, 0x5a960
000000000005a8a8	ldr	x8, [x22, #0x8]
000000000005a8ac	mov	x9, x22
000000000005a8b0	cbz	x8, 0x5a8c4
000000000005a8b4	mov	x22, x8
000000000005a8b8	ldr	x8, [x8]
000000000005a8bc	cbnz	x8, 0x5a8b4
000000000005a8c0	b	0x5a8d8
000000000005a8c4	ldr	x22, [x9, #0x10]
000000000005a8c8	ldr	x8, [x22]
000000000005a8cc	cmp	x8, x9
000000000005a8d0	mov	x9, x22
000000000005a8d4	b.ne	0x5a8c4
000000000005a8d8	ldr	x9, [x23, #0x8]
000000000005a8dc	cbz	x9, 0x5a8f0
000000000005a8e0	mov	x8, x9
000000000005a8e4	ldr	x9, [x9]
000000000005a8e8	cbnz	x9, 0x5a8e0
000000000005a8ec	b	0x5a904
000000000005a8f0	ldr	x8, [x23, #0x10]
000000000005a8f4	ldr	x9, [x8]
000000000005a8f8	cmp	x9, x23
000000000005a8fc	mov	x23, x8
000000000005a900	b.ne	0x5a8f0
000000000005a904	mov	x23, x8
000000000005a908	cmp	x22, x21
000000000005a90c	b.ne	0x5a894
000000000005a910	ldr	x8, [x20, #0xf8]
000000000005a914	cmp	x8, #0x0
000000000005a918	cset	w0, eq
000000000005a91c	ldr	x1, [x19, #0xf8]
000000000005a920	cmp	x1, #0x0
000000000005a924	cset	w9, ne
000000000005a928	cmp	w0, w9
000000000005a92c	b.eq	0x5a82c
000000000005a930	cbz	x8, 0x5a97c
000000000005a934	cbz	x1, 0x5a97c
000000000005a938	mov	x0, x8
000000000005a93c	bl	__ZNSt3__1neB8ue170006I20ccEnhancedStereoTypeNS_3mapIiiNS_4lessIiEENS_9allocatorINS_4pairIKiiEEEEEENS3_IS1_EENS5_INS6_IKS1_SA_EEEEEEbRKNS2_IT_T0_T1_T2_EESL_
000000000005a940	cbz	w0, 0x5a97c
000000000005a944	ldr	x1, [x20, #0xf8]
000000000005a948	ldr	x3, [x19, #0xf8]
000000000005a94c	ldr	x0, [x1], #0x8
000000000005a950	ldr	x2, [x3], #0x8
000000000005a954	add	x4, sp, #0x10
000000000005a958	bl	__ZNSt3__125__lexicographical_compareB8ue170006IRNS_6__lessIvvEENS_20__map_const_iteratorINS_21__tree_const_iteratorINS_12__value_typeI20ccEnhancedStereoTypeNS_3mapIiiNS_4lessIiEENS_9allocatorINS_4pairIKiiEEEEEEEEPNS_11__tree_nodeISH_PvEElEEEESN_EEbT0_SO_T1_SP_T_
000000000005a95c	b	0x5a82c
000000000005a960	ldr	x1, [x20, #0xe8]
000000000005a964	ldr	x3, [x19, #0xe8]
000000000005a968	ldr	x0, [x1], #0x8
000000000005a96c	ldr	x2, [x3], #0x8
000000000005a970	add	x4, sp, #0x8
000000000005a974	bl	__ZNSt3__125__lexicographical_compareB8ue170006IRNS_6__lessIvvEENS_20__map_const_iteratorINS_21__tree_const_iteratorINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEiEEPNS_11__tree_nodeISD_PvEElEEEESJ_EEbT0_SK_T1_SL_T_
000000000005a978	b	0x5a82c
000000000005a97c	ldr	x8, [x20, #0xf0]
000000000005a980	cmp	x8, #0x0
000000000005a984	cset	w0, eq
000000000005a988	ldr	x1, [x19, #0xf0]
000000000005a98c	cmp	x1, #0x0
000000000005a990	cset	w9, ne
000000000005a994	cmp	w0, w9
000000000005a998	b.eq	0x5a82c
000000000005a99c	mov	w0, #0x0
000000000005a9a0	cbz	x8, 0x5a82c
000000000005a9a4	cbz	x1, 0x5a82c
000000000005a9a8	mov	x0, x8
000000000005a9ac	bl	__ZNSt3__1neB8ue170006INS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEiNS_4lessIS6_EENS4_INS_4pairIKS6_iEEEEEEbRKNS_3mapIT_T0_T1_T2_EESK_
000000000005a9b0	cbz	w0, 0x5a82c
000000000005a9b4	ldr	x1, [x20, #0xf0]
000000000005a9b8	ldr	x3, [x19, #0xf0]
000000000005a9bc	ldr	x0, [x1], #0x8
000000000005a9c0	ldr	x2, [x3], #0x8
000000000005a9c4	add	x4, sp, #0x18
000000000005a9c8	b	0x5a974
```

### `cSerCtiOut::MI_SortNeighborAtoms(ccSet const&, std::__1::vector<int, std::__1::allocator<int>> const&, std::__1::vector<int, std::__1::allocator<int>>&)`

- **符号原名**：`__ZN10cSerCtiOut20MI_SortNeighborAtomsERK5ccSetRKNSt3__16vectorIiNS3_9allocatorIiEEEERS7_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：195 行

```asm
0000000000066afc	sub	sp, sp, #0xb0
0000000000066b00	stp	x26, x25, [sp, #0x60]
0000000000066b04	stp	x24, x23, [sp, #0x70]
0000000000066b08	stp	x22, x21, [sp, #0x80]
0000000000066b0c	stp	x20, x19, [sp, #0x90]
0000000000066b10	stp	x29, x30, [sp, #0xa0]
0000000000066b14	add	x29, sp, #0xa0
0000000000066b18	mov	x19, x3
0000000000066b1c	mov	x20, x2
0000000000066b20	mov	x21, x1
0000000000066b24	ldr	x8, [x3]
0000000000066b28	str	x8, [x3, #0x8]
0000000000066b2c	ldr	w22, [x1, #0x54]
0000000000066b30	tbz	w22, #0x1f, 0x66b44
0000000000066b34	mov	x0, x21
0000000000066b38	bl	__ZNK5ccSet14CountTotalBitsEv
0000000000066b3c	mov	x22, x0
0000000000066b40	str	w0, [x21, #0x54]
0000000000066b44	cmp	w22, #0x1
0000000000066b48	b.ne	0x66bb4
0000000000066b4c	mov	x0, x21
0000000000066b50	mov	w1, #-0x1
0000000000066b54	bl	__ZNK5ccSet7NextMemEi
0000000000066b58	ldp	x9, x8, [x20]
0000000000066b5c	mov	x10, x9
0000000000066b60	cmp	x9, x8
0000000000066b64	b.eq	0x66b84
0000000000066b68	ldr	w11, [x10]
0000000000066b6c	cmp	w11, w0
0000000000066b70	b.eq	0x66b84
0000000000066b74	add	x10, x10, #0x4
0000000000066b78	cmp	x10, x8
0000000000066b7c	b.ne	0x66b68
0000000000066b80	mov	x10, x8
0000000000066b84	sub	x9, x10, x9
0000000000066b88	lsr	x9, x9, #2
0000000000066b8c	cmp	x10, x8
0000000000066b90	csinv	w20, w9, wzr, ne
0000000000066b94	mov	x8, x19
0000000000066b98	ldr	x10, [x8, #0x10]!
0000000000066b9c	ldur	x9, [x8, #-0x8]
0000000000066ba0	cmp	x9, x10
0000000000066ba4	b.eq	0x66d1c
0000000000066ba8	str	w20, [x9], #0x4
0000000000066bac	str	x9, [x19, #0x8]
0000000000066bb0	b	0x66db8
0000000000066bb4	cmp	w22, #0x2
0000000000066bb8	b.lt	0x66db8
0000000000066bbc	add	x0, sp, #0x8
0000000000066bc0	mov	x1, x21
0000000000066bc4	bl	__ZN5ccSetC1ERKS_
0000000000066bc8	mov	w1, w22
0000000000066bcc	mov	x0, x19
0000000000066bd0	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE7reserveEm
0000000000066bd4	add	x21, x19, #0x10
0000000000066bd8	mov	w22, #-0x1
0000000000066bdc	mov	x23, #0x7ffffffffffffffc
0000000000066be0	mov	x24, #0x3fffffffffffffff
0000000000066be4	ldr	w8, [sp, #0x58]
0000000000066be8	cmn	w8, #0x1
0000000000066bec	b.eq	0x66d10
0000000000066bf0	add	x0, sp, #0x8
0000000000066bf4	mov	w1, #-0x1
0000000000066bf8	bl	__ZNK5ccSet7NextMemEi
0000000000066bfc	mov	x1, x0
0000000000066c00	mov	w25, #-0x1
0000000000066c04	cmn	w1, #0x1
0000000000066c08	b.eq	0x66c64
0000000000066c0c	ldp	x9, x8, [x20]
0000000000066c10	mov	x10, x9
0000000000066c14	cmp	x9, x8
0000000000066c18	b.eq	0x66c38
0000000000066c1c	ldr	w11, [x10]
0000000000066c20	cmp	w11, w1
0000000000066c24	b.eq	0x66c38
0000000000066c28	add	x10, x10, #0x4
0000000000066c2c	cmp	x10, x8
0000000000066c30	b.ne	0x66c1c
0000000000066c34	mov	x10, x8
0000000000066c38	sub	x9, x10, x9
0000000000066c3c	lsr	x9, x9, #2
0000000000066c40	cmp	x10, x8
0000000000066c44	csinv	w8, w9, wzr, ne
0000000000066c48	cmp	w8, w25
0000000000066c4c	ccmp	w25, w22, #0x4, ge
0000000000066c50	csel	w25, w8, w25, eq
0000000000066c54	add	x0, sp, #0x8
0000000000066c58	bl	__ZNK5ccSet7NextMemEi
0000000000066c5c	mov	x1, x0
0000000000066c60	b	0x66c04
0000000000066c64	ldp	x9, x8, [x19, #0x8]
0000000000066c68	cmp	x9, x8
0000000000066c6c	b.eq	0x66c7c
0000000000066c70	str	w25, [x9], #0x4
0000000000066c74	str	x9, [x19, #0x8]
0000000000066c78	b	0x66cf8
0000000000066c7c	ldr	x0, [x19]
0000000000066c80	sub	x8, x9, x0
0000000000066c84	asr	x26, x8, #2
0000000000066c88	add	x10, x26, #0x1
0000000000066c8c	lsr	x11, x10, #62
0000000000066c90	cbnz	x11, 0x66dd4
0000000000066c94	asr	x11, x8, #1
0000000000066c98	cmp	x11, x10
0000000000066c9c	csel	x10, x11, x10, hi
0000000000066ca0	cmp	x8, x23
0000000000066ca4	csel	x1, x10, x24, lo
0000000000066ca8	cbz	x1, 0x66cc0
0000000000066cac	mov	x0, x21
0000000000066cb0	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIiEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
0000000000066cb4	mov	x8, x0
0000000000066cb8	ldp	x0, x9, [x19]
0000000000066cbc	b	0x66cc4
0000000000066cc0	mov	x8, #0x0
0000000000066cc4	add	x10, x8, x26, lsl #2
0000000000066cc8	mov	x11, x10
0000000000066ccc	str	w25, [x11], #0x4
0000000000066cd0	cmp	x9, x0
0000000000066cd4	b.eq	0x66ce4
0000000000066cd8	ldr	w12, [x9, #-0x4]!
0000000000066cdc	str	w12, [x10, #-0x4]!
0000000000066ce0	b	0x66cd0
0000000000066ce4	add	x8, x8, x1, lsl #2
0000000000066ce8	stp	x10, x11, [x19]
0000000000066cec	str	x8, [x19, #0x10]
0000000000066cf0	cbz	x0, 0x66cf8
0000000000066cf4	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000066cf8	ldr	x8, [x20]
0000000000066cfc	ldr	w1, [x8, w25, sxtw #2]
0000000000066d00	add	x0, sp, #0x8
0000000000066d04	mov	w2, #0x0
0000000000066d08	bl	__ZN5ccSet6SetMemEib
0000000000066d0c	b	0x66be4
0000000000066d10	add	x0, sp, #0x8
0000000000066d14	bl	__ZN5ccSetD1Ev
0000000000066d18	b	0x66db8
0000000000066d1c	ldr	x0, [x19]
0000000000066d20	sub	x10, x9, x0
0000000000066d24	asr	x21, x10, #2
0000000000066d28	add	x11, x21, #0x1
0000000000066d2c	lsr	x12, x11, #62
0000000000066d30	cbnz	x12, 0x66de0
0000000000066d34	asr	x12, x10, #1
0000000000066d38	cmp	x12, x11
0000000000066d3c	csel	x11, x12, x11, hi
0000000000066d40	mov	x12, #0x7ffffffffffffffc
0000000000066d44	mov	x13, #0x3fffffffffffffff
0000000000066d48	cmp	x10, x12
0000000000066d4c	csel	x1, x11, x13, lo
0000000000066d50	cbz	x1, 0x66d68
0000000000066d54	mov	x0, x8
0000000000066d58	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIiEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
0000000000066d5c	mov	x8, x0
0000000000066d60	ldp	x0, x9, [x19]
0000000000066d64	b	0x66d6c
0000000000066d68	mov	x8, #0x0
0000000000066d6c	add	x10, x8, x21, lsl #2
0000000000066d70	add	x8, x8, x1, lsl #2
0000000000066d74	mov	x11, x10
0000000000066d78	str	w20, [x11], #0x4
0000000000066d7c	cmp	x9, x0
0000000000066d80	b.eq	0x66d90
0000000000066d84	ldr	w12, [x9, #-0x4]!
0000000000066d88	str	w12, [x10, #-0x4]!
0000000000066d8c	b	0x66d7c
0000000000066d90	stp	x10, x11, [x19]
0000000000066d94	str	x8, [x19, #0x10]
0000000000066d98	cbz	x0, 0x66db8
0000000000066d9c	ldp	x29, x30, [sp, #0xa0]
0000000000066da0	ldp	x20, x19, [sp, #0x90]
0000000000066da4	ldp	x22, x21, [sp, #0x80]
0000000000066da8	ldp	x24, x23, [sp, #0x70]
0000000000066dac	ldp	x26, x25, [sp, #0x60]
0000000000066db0	add	sp, sp, #0xb0
0000000000066db4	b	0x889280 ; symbol stub for: __ZdlPv
0000000000066db8	ldp	x29, x30, [sp, #0xa0]
0000000000066dbc	ldp	x20, x19, [sp, #0x90]
0000000000066dc0	ldp	x22, x21, [sp, #0x80]
0000000000066dc4	ldp	x24, x23, [sp, #0x70]
0000000000066dc8	ldp	x26, x25, [sp, #0x60]
0000000000066dcc	add	sp, sp, #0xb0
0000000000066dd0	ret
0000000000066dd4	mov	x0, x19
0000000000066dd8	bl	__ZNKSt3__16vectorIiNS_9allocatorIiEEE20__throw_length_errorB8ue170006Ev
0000000000066ddc	brk	#0x1
0000000000066de0	mov	x0, x19
0000000000066de4	bl	__ZNKSt3__16vectorIiNS_9allocatorIiEEE20__throw_length_errorB8ue170006Ev
0000000000066de8	b	0x66df4
0000000000066dec	b	0x66df4
0000000000066df0	b	0x66df4
0000000000066df4	mov	x19, x0
0000000000066df8	add	x0, sp, #0x8
0000000000066dfc	bl	__ZN5ccSetD1Ev
0000000000066e00	mov	x0, x19
0000000000066e04	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cSerCtiOut::MI_WriteSuperatom(ccStreamPacker&, ccMolecule const*, ccSuperatom const&, ccPathThroughStructure*)`

- **符号原名**：`__ZN10cSerCtiOut17MI_WriteSuperatomER14ccStreamPackerPK10ccMoleculeRK11ccSuperatomP22ccPathThroughStructure`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：163 行

```asm
000000000006a3b0	sub	sp, sp, #0x70
000000000006a3b4	stp	x28, x27, [sp, #0x10]
000000000006a3b8	stp	x26, x25, [sp, #0x20]
000000000006a3bc	stp	x24, x23, [sp, #0x30]
000000000006a3c0	stp	x22, x21, [sp, #0x40]
000000000006a3c4	stp	x20, x19, [sp, #0x50]
000000000006a3c8	stp	x29, x30, [sp, #0x60]
000000000006a3cc	add	x29, sp, #0x60
000000000006a3d0	mov	x19, x4
000000000006a3d4	mov	x20, x3
000000000006a3d8	str	x2, [sp, #0x8]
000000000006a3dc	mov	x22, x1
000000000006a3e0	mov	x23, x0
000000000006a3e4	ldp	x9, x8, [x3, #0x180]
000000000006a3e8	sub	x8, x8, x9
000000000006a3ec	lsr	x8, x8, #2
000000000006a3f0	mov	w9, #0xaaab
000000000006a3f4	movk	w9, #0xaaaa, lsl #16
000000000006a3f8	mul	w1, w8, w9
000000000006a3fc	mov	x0, x22
000000000006a400	mov	w2, #0x3
000000000006a404	mov	w3, #0x1
000000000006a408	bl	__ZN14ccStreamPacker10_CompactlyEjji
000000000006a40c	cbz	x19, 0x6a438
000000000006a410	ldrh	w8, [x23, #0xc]
000000000006a414	cmp	w8, #0x1f
000000000006a418	b.lo	0x6a438
000000000006a41c	ldp	x9, x8, [x19, #0x10]
000000000006a420	sub	x8, x8, x9
000000000006a424	lsr	x8, x8, #2
000000000006a428	mov	w9, #0xaaab
000000000006a42c	movk	w9, #0xaaaa, lsl #16
000000000006a430	mul	w8, w8, w9
000000000006a434	b	0x6a43c
000000000006a438	ldr	w8, [x23, #0x188]
000000000006a43c	str	w8, [sp, #0x4]
000000000006a440	ldr	w2, [x20, #0x178]
000000000006a444	mov	x0, x23
000000000006a448	ldr	x1, [sp, #0x8]
000000000006a44c	mov	x3, x19
000000000006a450	mov	w4, #0x0
000000000006a454	bl	__ZNK10cSerCtiOut41MI_ComponentAtom_to_CanonicalIndex_W_or_FEPK10ccMoleculeiP22ccPathThroughStructureb
000000000006a458	mov	x25, x0
000000000006a45c	ldrh	w8, [x23, #0xc]
000000000006a460	cmp	w8, #0x1e
000000000006a464	b.lo	0x6a47c
000000000006a468	cmn	w25, #0x1
000000000006a46c	cset	w1, ne
000000000006a470	mov	x0, x22
000000000006a474	bl	__ZN14ccStreamPacker8_BooleanEb
000000000006a478	cbz	w0, 0x6a48c
000000000006a47c	mov	x0, x22
000000000006a480	mov	x1, x25
000000000006a484	ldr	w2, [sp, #0x4]
000000000006a488	bl	__ZN14ccStreamPacker13_KnownCeilingEjj
000000000006a48c	ldrb	w21, [x23, #0x9]
000000000006a490	mov	w0, #0x2c0
000000000006a494	bl	0x889298 ; symbol stub for: __Znwm
000000000006a498	mov	x25, x0
000000000006a49c	ldrh	w1, [x23, #0xc]
000000000006a4a0	ldr	w2, [x23, #0x10]
000000000006a4a4	ldrb	w8, [x23, #0xa]
000000000006a4a8	cmp	w8, #0x0
000000000006a4ac	cset	w3, ne
000000000006a4b0	cbz	w21, 0x6a4d8
000000000006a4b4	mov	x0, x25
000000000006a4b8	mov	w4, #0x0
000000000006a4bc	bl	__ZN10cSerCtiOutC2Etjbb
000000000006a4c0	adrp	x8, 2387 ; 0x9bd000
000000000006a4c4	add	x8, x8, #0x5b0
000000000006a4c8	str	x8, [x25]
000000000006a4cc	mov	w8, #0x1
000000000006a4d0	strb	w8, [x25, #0x9]
000000000006a4d4	b	0x6a4e4
000000000006a4d8	ldrb	w4, [x23, #0x8]
000000000006a4dc	mov	x0, x25
000000000006a4e0	bl	__ZN10cSerCtiOutC2Etjbb
000000000006a4e4	add	x1, x20, #0x60
000000000006a4e8	mov	x0, x25
000000000006a4ec	mov	x2, #0x0
000000000006a4f0	bl	__ZN10cSerCtiOut12SetStructureERK20ccMoleculeOrReactionPKNSt3__13mapIPK10ccMolecule10ccSetArrayNS3_4lessIS7_EENS3_9allocatorINS3_4pairIKS7_S8_EEEEEE
000000000006a4f4	ldp	x8, x9, [x25, #0x190]
000000000006a4f8	cmp	x8, x9
000000000006a4fc	csel	x1, xzr, x8, eq
000000000006a500	sub	w2, w9, w8
000000000006a504	mov	x0, x22
000000000006a508	mov	w3, #0x0
000000000006a50c	mov	w4, #0x0
000000000006a510	bl	__ZN14ccStreamPacker19Append_BinaryStringEPKviii
000000000006a514	ldr	x8, [x25]
000000000006a518	ldr	x8, [x8, #0x8]
000000000006a51c	mov	x0, x25
000000000006a520	blr	x8
000000000006a524	ldp	x8, x9, [x20, #0x180]
000000000006a528	sub	x9, x9, x8
000000000006a52c	lsr	x9, x9, #2
000000000006a530	mov	w28, #0xaaab
000000000006a534	movk	w28, #0xaaaa, lsl #16
000000000006a538	mul	w9, w9, w28
000000000006a53c	cmp	w9, #0x1
000000000006a540	b.lt	0x6a5e8
000000000006a544	mov	x24, #0x0
000000000006a548	mov	x21, #0x0
000000000006a54c	add	x8, x8, x24
000000000006a550	ldp	w2, w26, [x8]
000000000006a554	ldr	w25, [x8, #0x8]
000000000006a558	mov	x0, x23
000000000006a55c	ldr	x1, [sp, #0x8]
000000000006a560	mov	x3, x19
000000000006a564	mov	w4, #0x0
000000000006a568	bl	__ZNK10cSerCtiOut41MI_ComponentAtom_to_CanonicalIndex_W_or_FEPK10ccMoleculeiP22ccPathThroughStructureb
000000000006a56c	mov	x27, x0
000000000006a570	ldrh	w8, [x23, #0xc]
000000000006a574	cmp	w8, #0x1e
000000000006a578	b.lo	0x6a590
000000000006a57c	cmn	w27, #0x1
000000000006a580	cset	w1, ne
000000000006a584	mov	x0, x22
000000000006a588	bl	__ZN14ccStreamPacker8_BooleanEb
000000000006a58c	cbz	w0, 0x6a5a0
000000000006a590	mov	x0, x22
000000000006a594	mov	x1, x27
000000000006a598	ldr	w2, [sp, #0x4]
000000000006a59c	bl	__ZN14ccStreamPacker13_KnownCeilingEjj
000000000006a5a0	mov	x0, x22
000000000006a5a4	mov	x1, x26
000000000006a5a8	mov	w2, #0x1f
000000000006a5ac	mov	w3, #0x2
000000000006a5b0	bl	__ZN14ccStreamPacker10_CompactlyEjji
000000000006a5b4	mov	x0, x22
000000000006a5b8	mov	x1, x25
000000000006a5bc	mov	w2, #0x1f
000000000006a5c0	mov	w3, #0x2
000000000006a5c4	bl	__ZN14ccStreamPacker10_CompactlyEjji
000000000006a5c8	add	x21, x21, #0x1
000000000006a5cc	ldp	x8, x9, [x20, #0x180]
000000000006a5d0	sub	x9, x9, x8
000000000006a5d4	lsr	x9, x9, #2
000000000006a5d8	mul	w9, w9, w28
000000000006a5dc	add	x24, x24, #0xc
000000000006a5e0	cmp	x21, w9, sxtw
000000000006a5e4	b.lt	0x6a54c
000000000006a5e8	ldp	x29, x30, [sp, #0x60]
000000000006a5ec	ldp	x20, x19, [sp, #0x50]
000000000006a5f0	ldp	x22, x21, [sp, #0x40]
000000000006a5f4	ldp	x24, x23, [sp, #0x30]
000000000006a5f8	ldp	x26, x25, [sp, #0x20]
000000000006a5fc	ldp	x28, x27, [sp, #0x10]
000000000006a600	add	sp, sp, #0x70
000000000006a604	ret
000000000006a608	b	0x6a60c
000000000006a60c	mov	x19, x0
000000000006a610	mov	x0, x25
000000000006a614	bl	0x889280 ; symbol stub for: __ZdlPv
000000000006a618	b	0x6a634
000000000006a61c	b	0x6a620
000000000006a620	mov	x19, x0
000000000006a624	ldr	x8, [x25]
000000000006a628	ldr	x8, [x8, #0x8]
000000000006a62c	mov	x0, x25
000000000006a630	blr	x8
000000000006a634	mov	x0, x19
000000000006a638	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cSerCtiOut::MI_WriteOneConstraint(ccStreamPacker&, ccMolecule const*, ccConstraint const&, ccPathThroughStructure*)`

- **符号原名**：`__ZN10cSerCtiOut21MI_WriteOneConstraintER14ccStreamPackerPK10ccMoleculeRK12ccConstraintP22ccPathThroughStructure`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：159 行

```asm
000000000006af20	sub	sp, sp, #0xc0
000000000006af24	stp	x28, x27, [sp, #0x60]
000000000006af28	stp	x26, x25, [sp, #0x70]
000000000006af2c	stp	x24, x23, [sp, #0x80]
000000000006af30	stp	x22, x21, [sp, #0x90]
000000000006af34	stp	x20, x19, [sp, #0xa0]
000000000006af38	stp	x29, x30, [sp, #0xb0]
000000000006af3c	add	x29, sp, #0xb0
000000000006af40	mov	x20, x4
000000000006af44	mov	x23, x3
000000000006af48	mov	x21, x2
000000000006af4c	mov	x19, x1
000000000006af50	mov	x22, x0
000000000006af54	cbz	x4, 0x6af80
000000000006af58	ldrh	w8, [x22, #0xc]
000000000006af5c	cmp	w8, #0x1f
000000000006af60	b.lo	0x6af80
000000000006af64	ldp	x9, x8, [x20, #0x10]
000000000006af68	sub	x8, x8, x9
000000000006af6c	lsr	x8, x8, #2
000000000006af70	mov	w9, #0xaaab
000000000006af74	movk	w9, #0xaaaa, lsl #16
000000000006af78	mul	w8, w8, w9
000000000006af7c	b	0x6af84
000000000006af80	ldr	w8, [x22, #0x188]
000000000006af84	str	w8, [sp, #0x4]
000000000006af88	ldr	w26, [x23, #0x14]
000000000006af8c	mov	x0, x26
000000000006af90	bl	__ZN12ccConstraint15NumAtomsDefinedENS_14ConstraintTypeE
000000000006af94	mov	x25, x0
000000000006af98	ldr	w2, [x23, #0x28]
000000000006af9c	mov	x0, x22
000000000006afa0	mov	x1, x21
000000000006afa4	mov	x3, x20
000000000006afa8	mov	w4, #0x0
000000000006afac	bl	__ZNK10cSerCtiOut41MI_ComponentAtom_to_CanonicalIndex_W_or_FEPK10ccMoleculeiP22ccPathThroughStructureb
000000000006afb0	mov	x28, x0
000000000006afb4	ldr	w2, [x23, #0x2c]
000000000006afb8	mov	x0, x22
000000000006afbc	mov	x1, x21
000000000006afc0	mov	x3, x20
000000000006afc4	mov	w4, #0x0
000000000006afc8	bl	__ZNK10cSerCtiOut41MI_ComponentAtom_to_CanonicalIndex_W_or_FEPK10ccMoleculeiP22ccPathThroughStructureb
000000000006afcc	mov	x24, x0
000000000006afd0	ldr	w2, [x23, #0x30]
000000000006afd4	mov	x0, x22
000000000006afd8	mov	x1, x21
000000000006afdc	mov	x3, x20
000000000006afe0	mov	w4, #0x0
000000000006afe4	bl	__ZNK10cSerCtiOut41MI_ComponentAtom_to_CanonicalIndex_W_or_FEPK10ccMoleculeiP22ccPathThroughStructureb
000000000006afe8	mov	x27, x0
000000000006afec	ldr	w2, [x23, #0x34]
000000000006aff0	mov	x0, x22
000000000006aff4	mov	x1, x21
000000000006aff8	mov	x3, x20
000000000006affc	mov	w4, #0x0
000000000006b000	bl	__ZNK10cSerCtiOut41MI_ComponentAtom_to_CanonicalIndex_W_or_FEPK10ccMoleculeiP22ccPathThroughStructureb
000000000006b004	ldr	w8, [x23, #0x14]
000000000006b008	add	w8, w8, #0xf
000000000006b00c	cmp	w8, #0x6
000000000006b010	b.hi	0x6b06c
000000000006b014	adrp	x9, 2285 ; 0x958000
000000000006b018	add	x9, x9, #0xba3
000000000006b01c	adr	x10, #16
000000000006b020	ldrb	w11, [x9, x8]
000000000006b024	add	x10, x10, x11, lsl #2
000000000006b028	br	x10
000000000006b02c	cmp	w28, w24
000000000006b030	csel	w8, w28, w24, lt
000000000006b034	csel	w24, w28, w24, gt
000000000006b038	b	0x6b068
000000000006b03c	cmp	w28, w0
000000000006b040	csel	w8, w28, w0, le
000000000006b044	csel	w9, w24, w27, le
000000000006b048	csel	w27, w27, w24, le
000000000006b04c	csel	w0, w0, w28, le
000000000006b050	mov	x28, x8
000000000006b054	mov	x24, x9
000000000006b058	b	0x6b06c
000000000006b05c	cmp	w28, w27
000000000006b060	csel	w8, w28, w27, lt
000000000006b064	csel	w27, w28, w27, gt
000000000006b068	mov	x28, x8
000000000006b06c	str	w0, [sp]
000000000006b070	add	w8, w26, #0x10
000000000006b074	and	w2, w8, #0xff
000000000006b078	mov	x0, x19
000000000006b07c	mov	w1, #0x3
000000000006b080	bl	__ZN14ccStreamPacker11Append_WordEih
000000000006b084	cmp	w25, #0x1
000000000006b088	ldr	w26, [sp, #0x4]
000000000006b08c	b.lt	0x6b0e8
000000000006b090	mov	x0, x19
000000000006b094	mov	x1, x28
000000000006b098	mov	x2, x26
000000000006b09c	bl	__ZN14ccStreamPacker13_KnownCeilingEjj
000000000006b0a0	cmp	w25, #0x1
000000000006b0a4	b.eq	0x6b0e8
000000000006b0a8	mov	x0, x19
000000000006b0ac	mov	x1, x24
000000000006b0b0	mov	x2, x26
000000000006b0b4	bl	__ZN14ccStreamPacker13_KnownCeilingEjj
000000000006b0b8	cmp	w25, #0x3
000000000006b0bc	b.lo	0x6b0e8
000000000006b0c0	mov	x0, x19
000000000006b0c4	mov	x1, x27
000000000006b0c8	mov	x2, x26
000000000006b0cc	bl	__ZN14ccStreamPacker13_KnownCeilingEjj
000000000006b0d0	cmp	w25, #0x3
000000000006b0d4	b.eq	0x6b0e8
000000000006b0d8	mov	x0, x19
000000000006b0dc	ldr	w1, [sp]
000000000006b0e0	mov	x2, x26
000000000006b0e4	bl	__ZN14ccStreamPacker13_KnownCeilingEjj
000000000006b0e8	ldr	d0, [x23, #0x18]
000000000006b0ec	fcvt	s0, d0
000000000006b0f0	str	s0, [sp, #0x8]
000000000006b0f4	add	x1, sp, #0x8
000000000006b0f8	mov	x0, x19
000000000006b0fc	bl	__ZN14ccStreamPacker9_Float_32ERKf
000000000006b100	ldr	d0, [x23, #0x20]
000000000006b104	fcvt	s0, d0
000000000006b108	str	s0, [sp, #0x8]
000000000006b10c	add	x1, sp, #0x8
000000000006b110	mov	x0, x19
000000000006b114	bl	__ZN14ccStreamPacker9_Float_32ERKf
000000000006b118	ldr	w8, [x23, #0x14]
000000000006b11c	cmn	w8, #0x10
000000000006b120	b.ne	0x6b160
000000000006b124	ldrb	w1, [x23, #0xa8]
000000000006b128	mov	x0, x19
000000000006b12c	bl	__ZN14ccStreamPacker8_BooleanEb
000000000006b130	add	x2, x23, #0x38
000000000006b134	add	x8, sp, #0x8
000000000006b138	mov	x0, x22
000000000006b13c	mov	x1, x21
000000000006b140	mov	x3, x20
000000000006b144	bl	__ZNK10cSerCtiOut41MI_ComponentAtom_to_CanonicalIndex_W_or_FEPK10ccMoleculeRK5ccSetP22ccPathThroughStructure
000000000006b148	add	x1, sp, #0x8
000000000006b14c	mov	x0, x19
000000000006b150	mov	x2, x26
000000000006b154	bl	__Z9ccPackSetR14ccStreamPackerRK5ccSeti
000000000006b158	add	x0, sp, #0x8
000000000006b15c	bl	__ZN5ccSetD1Ev
000000000006b160	mov	x0, x19
000000000006b164	bl	__ZN14ccStreamPacker11DoneWritingEv
000000000006b168	ldp	x29, x30, [sp, #0xb0]
000000000006b16c	ldp	x20, x19, [sp, #0xa0]
000000000006b170	ldp	x22, x21, [sp, #0x90]
000000000006b174	ldp	x24, x23, [sp, #0x80]
000000000006b178	ldp	x26, x25, [sp, #0x70]
000000000006b17c	ldp	x28, x27, [sp, #0x60]
000000000006b180	add	sp, sp, #0xc0
000000000006b184	ret
000000000006b188	mov	x19, x0
000000000006b18c	add	x0, sp, #0x8
000000000006b190	bl	__ZN5ccSetD1Ev
000000000006b194	mov	x0, x19
000000000006b198	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cSerCtiOut::MI_WriteBond(ccMolecule const&, ccStreamPacker&, int)`

- **符号原名**：`__ZN10cSerCtiOut12MI_WriteBondERK10ccMoleculeR14ccStreamPackeri`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：157 行

```asm
0000000000062174	stp	x26, x25, [sp, #-0x50]!
0000000000062178	stp	x24, x23, [sp, #0x10]
000000000006217c	stp	x22, x21, [sp, #0x20]
0000000000062180	stp	x20, x19, [sp, #0x30]
0000000000062184	stp	x29, x30, [sp, #0x40]
0000000000062188	add	x29, sp, #0x40
000000000006218c	mov	x24, x3
0000000000062190	mov	x19, x2
0000000000062194	mov	x25, x1
0000000000062198	mov	x21, x0
000000000006219c	ldr	x8, [x1]
00000000000621a0	ldr	x8, [x8, #0x1a8]
00000000000621a4	mov	x0, x1
00000000000621a8	mov	x1, x3
00000000000621ac	blr	x8
00000000000621b0	mov	x22, x0
00000000000621b4	ldr	w26, [x0, #0x1c]
00000000000621b8	ldr	x8, [x0]
00000000000621bc	ldr	x8, [x8, #0x28]
00000000000621c0	blr	x8
00000000000621c4	mov	x23, x0
00000000000621c8	ldrb	w8, [x21, #0x12]
00000000000621cc	tbnz	w8, #0x0, 0x621d8
00000000000621d0	mov	w20, #0x0
00000000000621d4	b	0x621f0
00000000000621d8	mov	x0, x25
00000000000621dc	mov	w1, #0x0
00000000000621e0	bl	__ZNK10ccMolecule19GetTautomerAnalysisEb
00000000000621e4	mov	x1, x24
00000000000621e8	bl	__ZNK18ccTautomerAnalysis12IsBondSmearyEi
00000000000621ec	mov	x20, x0
00000000000621f0	cmp	w26, #0x3
00000000000621f4	b.eq	0x6221c
00000000000621f8	ldrb	w8, [x21, #0x9]
00000000000621fc	cbz	w8, 0x62214
0000000000062200	mov	x0, x25
0000000000062204	mov	x1, x24
0000000000062208	bl	__ZNK10ccMolecule27IsBondCyclicallyAlternatingEi
000000000006220c	orr	w20, w20, w0
0000000000062210	b	0x6221c
0000000000062214	ldrb	w8, [x21, #0x8]
0000000000062218	cbz	w8, 0x62200
000000000006221c	mov	w8, #0x6
0000000000062220	cmp	w20, #0x0
0000000000062224	csel	w25, w8, w26, ne
0000000000062228	mov	w8, #0x7
000000000006222c	cmp	w23, #0x0
0000000000062230	csel	w24, w8, w25, ne
0000000000062234	ldr	w8, [x21, #0x284]
0000000000062238	add	w8, w8, #0x1
000000000006223c	str	w8, [x21, #0x284]
0000000000062240	mov	x1, x19
0000000000062244	mov	x2, x24
0000000000062248	bl	__ZNK10cSerCtiOut17MI_WriteBondOrderER14ccStreamPacker10ccBondCode
000000000006224c	cmp	w24, #0x7
0000000000062250	b.ne	0x62294
0000000000062254	and	w2, w25, #0xff
0000000000062258	mov	x0, x19
000000000006225c	mov	w1, #0x3
0000000000062260	bl	__ZN14ccStreamPacker11Append_WordEih
0000000000062264	mov	x0, x19
0000000000062268	mov	x1, x23
000000000006226c	bl	__ZN14ccStreamPacker8_BooleanEb
0000000000062270	cbz	w23, 0x62294
0000000000062274	add	x1, x22, #0x30
0000000000062278	mov	x0, x19
000000000006227c	mov	w2, #0x8
0000000000062280	bl	__Z9ccPackSetR14ccStreamPackerRK5ccSeti
0000000000062284	ldrb	w2, [x22, #0x88]
0000000000062288	mov	x0, x19
000000000006228c	mov	w1, #0x2
0000000000062290	bl	__ZN14ccStreamPacker11Append_WordEih
0000000000062294	ldrb	w8, [x21, #0x14]
0000000000062298	cbz	w8, 0x622e8
000000000006229c	ldrb	w8, [x21, #0x12]
00000000000622a0	tbnz	w8, #0x1, 0x622e8
00000000000622a4	ldr	w24, [x22, #0x24]
00000000000622a8	cbz	w24, 0x622bc
00000000000622ac	cmp	w24, #0x7
00000000000622b0	b.ne	0x622cc
00000000000622b4	ldrb	w8, [x21, #0x9]
00000000000622b8	cbz	w8, 0x623a8
00000000000622bc	mov	x0, x19
00000000000622c0	mov	w1, #0x0
00000000000622c4	bl	__ZN14ccStreamPacker8_BooleanEb
00000000000622c8	b	0x622e8
00000000000622cc	mov	x0, x19
00000000000622d0	mov	w1, #0x1
00000000000622d4	bl	__ZN14ccStreamPacker8_BooleanEb
00000000000622d8	and	w2, w24, #0xff
00000000000622dc	mov	x0, x19
00000000000622e0	mov	w1, #0x3
00000000000622e4	bl	__ZN14ccStreamPacker11Append_WordEih
00000000000622e8	ldrb	w8, [x21, #0x9]
00000000000622ec	cbnz	w8, 0x6233c
00000000000622f0	ldp	w8, w9, [x22, #0x14]
00000000000622f4	cmp	w8, w9
00000000000622f8	cset	w1, gt
00000000000622fc	mov	x0, x19
0000000000062300	bl	__ZN14ccStreamPacker8_BooleanEb
0000000000062304	ldrb	w8, [x21, #0x9]
0000000000062308	cbnz	w8, 0x6233c
000000000006230c	ldr	w23, [x22, #0x20]
0000000000062310	cmp	w23, #0x0
0000000000062314	cset	w1, ne
0000000000062318	mov	x0, x19
000000000006231c	bl	__ZN14ccStreamPacker8_BooleanEb
0000000000062320	cbz	w23, 0x62334
0000000000062324	mov	x0, x19
0000000000062328	mov	x1, x23
000000000006232c	mov	w2, #0x9
0000000000062330	bl	__ZN14ccStreamPacker13_KnownCeilingEjj
0000000000062334	ldrb	w8, [x21, #0x9]
0000000000062338	cbz	w8, 0x62358
000000000006233c	mov	x0, x20
0000000000062340	ldp	x29, x30, [sp, #0x40]
0000000000062344	ldp	x20, x19, [sp, #0x30]
0000000000062348	ldp	x22, x21, [sp, #0x20]
000000000006234c	ldp	x24, x23, [sp, #0x10]
0000000000062350	ldp	x26, x25, [sp], #0x50
0000000000062354	ret
0000000000062358	ldrb	w8, [x21, #0x8]
000000000006235c	cbz	w8, 0x6233c
0000000000062360	ldrh	w8, [x21, #0xc]
0000000000062364	ldrh	w21, [x22, #0x28]
0000000000062368	cmp	w8, #0xf
000000000006236c	b.lo	0x623c0
0000000000062370	mov	w8, #0x82
0000000000062374	tst	w21, w8
0000000000062378	cset	w1, ne
000000000006237c	mov	x0, x19
0000000000062380	bl	__ZN14ccStreamPacker8_BooleanEb
0000000000062384	cbz	w0, 0x6233c
0000000000062388	ubfx	w1, w21, #7, #1
000000000006238c	mov	x0, x19
0000000000062390	bl	__ZN14ccStreamPacker8_BooleanEb
0000000000062394	tbz	w21, #0x7, 0x6233c
0000000000062398	ubfx	w1, w21, #1, #1
000000000006239c	mov	x0, x19
00000000000623a0	bl	__ZN14ccStreamPacker8_BooleanEb
00000000000623a4	b	0x6233c
00000000000623a8	ldrb	w23, [x21, #0x8]
00000000000623ac	mov	x0, x19
00000000000623b0	mov	x1, x23
00000000000623b4	bl	__ZN14ccStreamPacker8_BooleanEb
00000000000623b8	cbnz	w23, 0x622d8
00000000000623bc	b	0x622e8
00000000000623c0	cmp	w21, #0x0
00000000000623c4	cset	w1, ne
00000000000623c8	mov	x0, x19
00000000000623cc	bl	__ZN14ccStreamPacker8_BooleanEb
00000000000623d0	cbz	w21, 0x6233c
00000000000623d4	mov	x0, x19
00000000000623d8	mov	w1, #0x10
00000000000623dc	mov	x2, x21
00000000000623e0	bl	__ZN14ccStreamPacker9Append_16Eit
00000000000623e4	b	0x6233c
```

### `cSerCtiOut::SetStructure(ccMoleculeOrReaction const&, std::__1::map<ccMolecule const*, ccSetArray, std::__1::less<ccMolecule const*>, std::__1::allocator<std::__1::pair<ccMolecule const* const, ccSetArray>>> const*)`

- **符号原名**：`__ZN10cSerCtiOut12SetStructureERK20ccMoleculeOrReactionPKNSt3__13mapIPK10ccMolecule10ccSetArrayNS3_4lessIS7_EENS3_9allocatorINS3_4pairIKS7_S8_EEEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：146 行

```asm
000000000005810c	sub	sp, sp, #0x80
0000000000058110	stp	x28, x27, [sp, #0x20]
0000000000058114	stp	x26, x25, [sp, #0x30]
0000000000058118	stp	x24, x23, [sp, #0x40]
000000000005811c	stp	x22, x21, [sp, #0x50]
0000000000058120	stp	x20, x19, [sp, #0x60]
0000000000058124	stp	x29, x30, [sp, #0x70]
0000000000058128	add	x29, sp, #0x70
000000000005812c	str	x2, [sp]
0000000000058130	mov	x20, x1
0000000000058134	mov	x19, x0
0000000000058138	ldrh	w8, [x0, #0xc]
000000000005813c	cbnz	w8, 0x58150
0000000000058140	adrp	x8, 2312 ; 0x960000
0000000000058144	add	x8, x8, #0x31a
0000000000058148	ldrh	w8, [x8]
000000000005814c	strh	w8, [x19, #0xc]
0000000000058150	mov	x0, x19
0000000000058154	bl	__ZN10cSerCtiOut12ReinitializeEv
0000000000058158	ldr	x8, [x20]
000000000005815c	ldr	x8, [x8, #0xd0]
0000000000058160	mov	x0, x20
0000000000058164	mov	x1, #0x0
0000000000058168	blr	x8
000000000005816c	str	x0, [sp, #0x8]
0000000000058170	cbz	x0, 0x58308
0000000000058174	add	x22, x19, #0x1f0
0000000000058178	add	x23, x19, #0x208
000000000005817c	ldr	x8, [sp]
0000000000058180	add	x27, x8, #0x8
0000000000058184	add	x24, x19, #0x1d8
0000000000058188	add	x28, sp, #0x8
000000000005818c	adrp	x25, 2380 ; 0x9a4000
0000000000058190	ldr	x25, [x25, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000058194	mov	w21, #-0x1
0000000000058198	str	x28, [sp, #0x18]
000000000005819c	add	x1, sp, #0x8
00000000000581a0	add	x3, sp, #0x18
00000000000581a4	add	x4, sp, #0x10
00000000000581a8	mov	x0, x22
00000000000581ac	mov	x2, x25
00000000000581b0	bl	__ZNSt3__16__treeINS_12__value_typeIPK10ccMoleculeNS_6vectorIiNS_9allocatorIiEEEEEENS_19__map_value_compareIS4_S9_NS_4lessIS4_EELb1EEENS6_IS9_EEE25__emplace_unique_key_argsIS4_JRKNS_21piecewise_construct_tENS_5tupleIJRKS4_EEENSK_IJEEEEEENS_4pairINS_15__tree_iteratorIS9_PNS_11__tree_nodeIS9_PvEElEEbEERKT_DpOT0_
00000000000581b4	add	x26, x0, #0x28
00000000000581b8	ldr	x0, [sp, #0x8]
00000000000581bc	ldr	x8, [x0]
00000000000581c0	ldr	x8, [x8, #0x130]
00000000000581c4	blr	x8
00000000000581c8	sxtw	x1, w0
00000000000581cc	str	w21, [sp, #0x18]
00000000000581d0	add	x2, sp, #0x18
00000000000581d4	mov	x0, x26
00000000000581d8	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE6resizeEmRKi
00000000000581dc	str	x28, [sp, #0x18]
00000000000581e0	add	x1, sp, #0x8
00000000000581e4	add	x3, sp, #0x18
00000000000581e8	add	x4, sp, #0x10
00000000000581ec	mov	x0, x23
00000000000581f0	mov	x2, x25
00000000000581f4	bl	__ZNSt3__16__treeINS_12__value_typeIPK10ccMoleculeNS_6vectorIiNS_9allocatorIiEEEEEENS_19__map_value_compareIS4_S9_NS_4lessIS4_EELb1EEENS6_IS9_EEE25__emplace_unique_key_argsIS4_JRKNS_21piecewise_construct_tENS_5tupleIJRKS4_EEENSK_IJEEEEEENS_4pairINS_15__tree_iteratorIS9_PNS_11__tree_nodeIS9_PvEElEEbEERKT_DpOT0_
00000000000581f8	add	x26, x0, #0x28
00000000000581fc	ldr	x0, [sp, #0x8]
0000000000058200	ldr	x8, [x0]
0000000000058204	ldr	x8, [x8, #0x138]
0000000000058208	blr	x8
000000000005820c	sxtw	x1, w0
0000000000058210	str	w21, [sp, #0x18]
0000000000058214	add	x2, sp, #0x18
0000000000058218	mov	x0, x26
000000000005821c	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE6resizeEmRKi
0000000000058220	ldr	x8, [sp]
0000000000058224	cbz	x8, 0x5826c
0000000000058228	ldr	x9, [x27]
000000000005822c	cbz	x9, 0x5826c
0000000000058230	ldr	x8, [sp, #0x8]
0000000000058234	mov	x10, x27
0000000000058238	mov	x11, x9
000000000005823c	ldr	x12, [x11, #0x20]
0000000000058240	add	x13, x11, #0x8
0000000000058244	cmp	x12, x8
0000000000058248	csel	x12, x13, x11, lo
000000000005824c	csel	x10, x10, x11, lo
0000000000058250	ldr	x11, [x12]
0000000000058254	cbnz	x11, 0x5823c
0000000000058258	cmp	x10, x27
000000000005825c	b.eq	0x5826c
0000000000058260	ldr	x10, [x10, #0x20]
0000000000058264	cmp	x8, x10
0000000000058268	b.hs	0x582c8
000000000005826c	mov	x2, #0x0
0000000000058270	ldr	x1, [sp, #0x8]
0000000000058274	ldr	x8, [x19]
0000000000058278	ldr	x8, [x8, #0x28]
000000000005827c	mov	x0, x19
0000000000058280	blr	x8
0000000000058284	mov	x26, x0
0000000000058288	str	x28, [sp, #0x18]
000000000005828c	add	x1, sp, #0x8
0000000000058290	add	x3, sp, #0x18
0000000000058294	add	x4, sp, #0x10
0000000000058298	mov	x0, x24
000000000005829c	mov	x2, x25
00000000000582a0	bl	__ZNSt3__16__treeINS_12__value_typeIPK10ccMoleculePN10cSerCtiOut7FromMolEEENS_19__map_value_compareIS4_S8_NS_4lessIS4_EELb1EEENS_9allocatorIS8_EEE25__emplace_unique_key_argsIS4_JRKNS_21piecewise_construct_tENS_5tupleIJRKS4_EEENSK_IJEEEEEENS_4pairINS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
00000000000582a4	str	x26, [x0, #0x28]
00000000000582a8	ldr	x1, [sp, #0x8]
00000000000582ac	ldr	x8, [x20]
00000000000582b0	ldr	x8, [x8, #0xd0]
00000000000582b4	mov	x0, x20
00000000000582b8	blr	x8
00000000000582bc	str	x0, [sp, #0x8]
00000000000582c0	cbnz	x0, 0x58198
00000000000582c4	b	0x58308
00000000000582c8	mov	x10, x27
00000000000582cc	ldr	x11, [x9, #0x20]
00000000000582d0	add	x12, x9, #0x8
00000000000582d4	cmp	x11, x8
00000000000582d8	csel	x11, x12, x9, lo
00000000000582dc	csel	x10, x10, x9, lo
00000000000582e0	ldr	x9, [x11]
00000000000582e4	cbnz	x9, 0x582cc
00000000000582e8	cmp	x10, x27
00000000000582ec	b.eq	0x582fc
00000000000582f0	ldr	x9, [x10, #0x20]
00000000000582f4	cmp	x8, x9
00000000000582f8	b.hs	0x58300
00000000000582fc	mov	x10, x27
0000000000058300	add	x2, x10, #0x28
0000000000058304	b	0x58270
0000000000058308	ldr	x8, [sp]
000000000005830c	str	x8, [x19, #0x288]
0000000000058310	mov	x0, x19
0000000000058314	mov	x1, x20
0000000000058318	bl	__ZN10cSerCtiOut19MI_DefineHeaderInfoERK20ccMoleculeOrReaction
000000000005831c	mov	x0, x19
0000000000058320	mov	x1, x20
0000000000058324	bl	__ZN10cSerCtiOut21MI_Struct_to_IntermedERK20ccMoleculeOrReactionPP5ccErr
0000000000058328	add	x1, x19, #0x190
000000000005832c	mov	x0, x19
0000000000058330	bl	__ZN11cSerCtiBase25IB_Intermediary_to_BinaryERNSt3__16vectorIhNS0_9allocatorIhEEEE
0000000000058334	ldp	x29, x30, [sp, #0x70]
0000000000058338	ldp	x20, x19, [sp, #0x60]
000000000005833c	ldp	x22, x21, [sp, #0x50]
0000000000058340	ldp	x24, x23, [sp, #0x40]
0000000000058344	ldp	x26, x25, [sp, #0x30]
0000000000058348	ldp	x28, x27, [sp, #0x20]
000000000005834c	add	sp, sp, #0x80
0000000000058350	ret
```

### `cSerCtiOut::FromUnit* std::__1::__partition_with_equals_on_left[abi:ue170006]<std::__1::_ClassicAlgPolicy, cSerCtiOut::FromUnit*, std::__1::__less<void, void>&>(cSerCtiOut::FromUnit*, cSerCtiOut::FromUnit*, std::__1::__less<void, void>&)`

- **符号原名**：`__ZNSt3__131__partition_with_equals_on_leftB8ue170006INS_17_ClassicAlgPolicyEPN10cSerCtiOut8FromUnitERNS_6__lessIvvEEEET0_S8_S8_T1_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：133 行

```asm
00000000000769f0	sub	sp, sp, #0x80
00000000000769f4	stp	x24, x23, [sp, #0x40]
00000000000769f8	stp	x22, x21, [sp, #0x50]
00000000000769fc	stp	x20, x19, [sp, #0x60]
0000000000076a00	stp	x29, x30, [sp, #0x70]
0000000000076a04	add	x29, sp, #0x70
0000000000076a08	mov	x22, x1
0000000000076a0c	mov	x21, x0
0000000000076a10	stp	x1, x0, [sp, #0x20]
0000000000076a14	ldp	x19, x20, [x0]
0000000000076a18	stp	x19, x20, [sp]
0000000000076a1c	ldr	x8, [x0, #0x10]
0000000000076a20	str	x8, [sp, #0x10]
0000000000076a24	stp	xzr, xzr, [x0, #0x8]
0000000000076a28	str	xzr, [x0]
0000000000076a2c	ldr	w23, [x0, #0x18]
0000000000076a30	str	w23, [sp, #0x18]
0000000000076a34	ldp	x2, x3, [x1, #-0x20]
0000000000076a38	add	x4, sp, #0x30
0000000000076a3c	mov	x0, x19
0000000000076a40	mov	x1, x20
0000000000076a44	bl	__ZNSt3__125__lexicographical_compareB8ue170006IRNS_6__lessIvvEENS_11__wrap_iterIPKNS_6vectorIN10cSerCtiOut12FromFragmentENS_9allocatorIS7_EEEEEESD_EEbT0_SE_T1_SF_T_
0000000000076a48	tbz	w0, #0x0, 0x76a78
0000000000076a4c	add	x24, x21, #0x20
0000000000076a50	str	x24, [sp, #0x28]
0000000000076a54	ldp	x2, x3, [x24]
0000000000076a58	add	x4, sp, #0x30
0000000000076a5c	mov	x0, x19
0000000000076a60	mov	x1, x20
0000000000076a64	bl	__ZNSt3__125__lexicographical_compareB8ue170006IRNS_6__lessIvvEENS_11__wrap_iterIPKNS_6vectorIN10cSerCtiOut12FromFragmentENS_9allocatorIS7_EEEEEESD_EEbT0_SE_T1_SF_T_
0000000000076a68	add	x24, x24, #0x20
0000000000076a6c	tbz	w0, #0x0, 0x76a50
0000000000076a70	sub	x24, x24, #0x20
0000000000076a74	b	0x76aa8
0000000000076a78	add	x8, x21, #0x20
0000000000076a7c	mov	x24, x8
0000000000076a80	str	x8, [sp, #0x28]
0000000000076a84	cmp	x8, x22
0000000000076a88	b.hs	0x76aa8
0000000000076a8c	ldp	x2, x3, [x24]
0000000000076a90	add	x4, sp, #0x30
0000000000076a94	mov	x0, x19
0000000000076a98	mov	x1, x20
0000000000076a9c	bl	__ZNSt3__125__lexicographical_compareB8ue170006IRNS_6__lessIvvEENS_11__wrap_iterIPKNS_6vectorIN10cSerCtiOut12FromFragmentENS_9allocatorIS7_EEEEEESD_EEbT0_SE_T1_SF_T_
0000000000076aa0	add	x8, x24, #0x20
0000000000076aa4	tbz	w0, #0x0, 0x76a7c
0000000000076aa8	cmp	x24, x22
0000000000076aac	b.hs	0x76ad8
0000000000076ab0	sub	x22, x22, #0x20
0000000000076ab4	str	x22, [sp, #0x20]
0000000000076ab8	ldp	x2, x3, [x22]
0000000000076abc	add	x4, sp, #0x30
0000000000076ac0	mov	x0, x19
0000000000076ac4	mov	x1, x20
0000000000076ac8	bl	__ZNSt3__125__lexicographical_compareB8ue170006IRNS_6__lessIvvEENS_11__wrap_iterIPKNS_6vectorIN10cSerCtiOut12FromFragmentENS_9allocatorIS7_EEEEEESD_EEbT0_SE_T1_SF_T_
0000000000076acc	sub	x22, x22, #0x20
0000000000076ad0	tbnz	w0, #0x0, 0x76ab4
0000000000076ad4	add	x22, x22, #0x20
0000000000076ad8	cmp	x24, x22
0000000000076adc	b.hs	0x76b40
0000000000076ae0	add	x0, sp, #0x28
0000000000076ae4	add	x1, sp, #0x20
0000000000076ae8	bl	__ZNSt3__18_IterOpsINS_17_ClassicAlgPolicyEE9iter_swapB8ue170006IRPN10cSerCtiOut8FromUnitES7_EEvOT_OT0_
0000000000076aec	ldr	x8, [sp, #0x28]
0000000000076af0	ldr	x2, [x8, #0x20]!
0000000000076af4	str	x8, [sp, #0x28]
0000000000076af8	ldr	x3, [x8, #0x8]
0000000000076afc	add	x4, sp, #0x30
0000000000076b00	mov	x0, x19
0000000000076b04	mov	x1, x20
0000000000076b08	bl	__ZNSt3__125__lexicographical_compareB8ue170006IRNS_6__lessIvvEENS_11__wrap_iterIPKNS_6vectorIN10cSerCtiOut12FromFragmentENS_9allocatorIS7_EEEEEESD_EEbT0_SE_T1_SF_T_
0000000000076b0c	cbz	w0, 0x76aec
0000000000076b10	ldr	x8, [sp, #0x20]
0000000000076b14	sub	x9, x8, #0x20
0000000000076b18	str	x9, [sp, #0x20]
0000000000076b1c	ldp	x2, x3, [x8, #-0x20]
0000000000076b20	add	x4, sp, #0x30
0000000000076b24	mov	x0, x19
0000000000076b28	mov	x1, x20
0000000000076b2c	bl	__ZNSt3__125__lexicographical_compareB8ue170006IRNS_6__lessIvvEENS_11__wrap_iterIPKNS_6vectorIN10cSerCtiOut12FromFragmentENS_9allocatorIS7_EEEEEESD_EEbT0_SE_T1_SF_T_
0000000000076b30	tbnz	w0, #0x0, 0x76b10
0000000000076b34	ldp	x8, x24, [sp, #0x20]
0000000000076b38	cmp	x24, x8
0000000000076b3c	b.lo	0x76ae0
0000000000076b40	sub	x22, x24, #0x20
0000000000076b44	cmp	x22, x21
0000000000076b48	b.eq	0x76b84
0000000000076b4c	mov	x0, x21
0000000000076b50	bl	__ZNSt3__16vectorINS0_IN10cSerCtiOut12FromFragmentENS_9allocatorIS2_EEEENS3_IS5_EEE13__vdeallocateEv
0000000000076b54	ldur	x8, [x24, #-0x20]
0000000000076b58	str	x8, [x21]
0000000000076b5c	ldur	x8, [x24, #-0x18]
0000000000076b60	str	x8, [x21, #0x8]
0000000000076b64	ldur	x8, [x24, #-0x10]
0000000000076b68	str	x8, [x21, #0x10]
0000000000076b6c	stp	xzr, xzr, [x22, #0x8]
0000000000076b70	str	xzr, [x22]
0000000000076b74	ldur	w8, [x24, #-0x8]
0000000000076b78	str	w8, [x21, #0x18]
0000000000076b7c	ldp	x19, x20, [sp]
0000000000076b80	ldr	w23, [sp, #0x18]
0000000000076b84	mov	x0, x22
0000000000076b88	bl	__ZNSt3__16vectorINS0_IN10cSerCtiOut12FromFragmentENS_9allocatorIS2_EEEENS3_IS5_EEE13__vdeallocateEv
0000000000076b8c	stp	x19, x20, [x24, #-0x20]
0000000000076b90	ldr	x8, [sp, #0x10]
0000000000076b94	stur	x8, [x24, #-0x10]
0000000000076b98	stp	xzr, xzr, [sp, #0x8]
0000000000076b9c	str	xzr, [sp]
0000000000076ba0	stur	w23, [x24, #-0x8]
0000000000076ba4	ldr	x19, [sp, #0x28]
0000000000076ba8	mov	x8, sp
0000000000076bac	str	x8, [sp, #0x38]
0000000000076bb0	add	x0, sp, #0x38
0000000000076bb4	bl	__ZNSt3__16vectorINS0_IN10cSerCtiOut12FromFragmentENS_9allocatorIS2_EEEENS3_IS5_EEE16__destroy_vectorclB8ue170006Ev
0000000000076bb8	mov	x0, x19
0000000000076bbc	ldp	x29, x30, [sp, #0x70]
0000000000076bc0	ldp	x20, x19, [sp, #0x60]
0000000000076bc4	ldp	x22, x21, [sp, #0x50]
0000000000076bc8	ldp	x24, x23, [sp, #0x40]
0000000000076bcc	add	sp, sp, #0x80
0000000000076bd0	ret
0000000000076bd4	b	0x76be8
0000000000076bd8	b	0x76be8
0000000000076bdc	b	0x76be8
0000000000076be0	b	0x76be8
0000000000076be4	b	0x76be8
0000000000076be8	mov	x19, x0
0000000000076bec	mov	x8, sp
0000000000076bf0	str	x8, [sp, #0x38]
0000000000076bf4	add	x0, sp, #0x38
0000000000076bf8	bl	__ZNSt3__16vectorINS0_IN10cSerCtiOut12FromFragmentENS_9allocatorIS2_EEEENS3_IS5_EEE16__destroy_vectorclB8ue170006Ev
0000000000076bfc	mov	x0, x19
0000000000076c00	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cSerCtiOut::MI_WriteOriginalAbNum_NonCanonical(cSerCtiOut::FromMol const&, ccStreamPacker&, ccPathThroughStructure const&, int, int)`

- **符号原名**：`__ZN10cSerCtiOut34MI_WriteOriginalAbNum_NonCanonicalERKNS_7FromMolER14ccStreamPackerRK22ccPathThroughStructureii`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：129 行

```asm
0000000000061f70	sub	sp, sp, #0x70
0000000000061f74	stp	x28, x27, [sp, #0x10]
0000000000061f78	stp	x26, x25, [sp, #0x20]
0000000000061f7c	stp	x24, x23, [sp, #0x30]
0000000000061f80	stp	x22, x21, [sp, #0x40]
0000000000061f84	stp	x20, x19, [sp, #0x50]
0000000000061f88	stp	x29, x30, [sp, #0x60]
0000000000061f8c	add	x29, sp, #0x60
0000000000061f90	cbz	w4, 0x62154
0000000000061f94	mov	x22, x0
0000000000061f98	ldrb	w8, [x0, #0x9]
0000000000061f9c	cbnz	w8, 0x62154
0000000000061fa0	mov	x19, x3
0000000000061fa4	mov	x20, x2
0000000000061fa8	mov	x21, x1
0000000000061fac	ldr	x8, [x3, #0x10]
0000000000061fb0	ldr	w23, [x8, #0x8]
0000000000061fb4	ldr	x8, [x1]
0000000000061fb8	ldr	x8, [x8, #0x28]
0000000000061fbc	mov	x0, x1
0000000000061fc0	blr	x8
0000000000061fc4	add	w23, w0, w23
0000000000061fc8	ldr	w8, [x22, #0x188]
0000000000061fcc	sub	w2, w8, #0x1
0000000000061fd0	mov	x0, x20
0000000000061fd4	mov	x1, x23
0000000000061fd8	bl	__ZN14ccStreamPacker13_KnownCeilingEjj
0000000000061fdc	ldp	x25, x8, [x19, #0x10]
0000000000061fe0	sub	x8, x8, x25
0000000000061fe4	asr	x8, x8, #2
0000000000061fe8	mov	x9, #-0x5555555555555556
0000000000061fec	movk	x9, #0xaaab
0000000000061ff0	mul	x8, x8, x9
0000000000061ff4	cmp	x8, #0x2
0000000000061ff8	b.lo	0x62104
0000000000061ffc	mov	x27, #0x0
0000000000062000	mov	w26, #-0x1
0000000000062004	mov	w28, #0x1
0000000000062008	str	x22, [sp, #0x8]
000000000006200c	add	x8, x25, x27
0000000000062010	ldr	w24, [x8, #0x14]
0000000000062014	cmn	w24, #0x1
0000000000062018	b.eq	0x62030
000000000006201c	ldr	x8, [x21]
0000000000062020	ldr	x8, [x8, #0x28]
0000000000062024	mov	x0, x21
0000000000062028	blr	x8
000000000006202c	b	0x62034
0000000000062030	mov	w0, #0x0
0000000000062034	add	w22, w23, #0x1
0000000000062038	add	w24, w0, w24
000000000006203c	cmp	w24, w22
0000000000062040	cset	w1, eq
0000000000062044	mov	x0, x20
0000000000062048	bl	__ZN14ccStreamPacker8_BooleanEb
000000000006204c	mov	x23, x24
0000000000062050	cmp	w24, w22
0000000000062054	ldr	x22, [sp, #0x8]
0000000000062058	b.eq	0x62070
000000000006205c	ldr	w8, [x22, #0x188]
0000000000062060	sub	w2, w8, #0x1
0000000000062064	mov	x0, x20
0000000000062068	mov	x1, x23
000000000006206c	bl	__ZN14ccStreamPacker13_KnownCeilingEjj
0000000000062070	add	x8, x25, x27
0000000000062074	ldr	w24, [x8, #0x10]
0000000000062078	cmn	w24, #0x1
000000000006207c	b.eq	0x62094
0000000000062080	ldr	x8, [x21]
0000000000062084	ldr	x8, [x8, #0x30]
0000000000062088	mov	x0, x21
000000000006208c	blr	x8
0000000000062090	b	0x62098
0000000000062094	mov	w0, #0x0
0000000000062098	add	w24, w0, w24
000000000006209c	cmp	x28, #0x1
00000000000620a0	add	w8, w26, #0x1
00000000000620a4	ccmp	w24, w8, #0x0, hi
00000000000620a8	cset	w25, eq
00000000000620ac	cmp	x28, #0x2
00000000000620b0	b.lo	0x620c0
00000000000620b4	mov	x0, x20
00000000000620b8	mov	x1, x25
00000000000620bc	bl	__ZN14ccStreamPacker8_BooleanEb
00000000000620c0	tbnz	w25, #0x0, 0x620d8
00000000000620c4	ldr	w8, [x22, #0x18c]
00000000000620c8	sub	w2, w8, #0x1
00000000000620cc	mov	x0, x20
00000000000620d0	mov	x1, x24
00000000000620d4	bl	__ZN14ccStreamPacker13_KnownCeilingEjj
00000000000620d8	add	x28, x28, #0x1
00000000000620dc	ldp	x25, x8, [x19, #0x10]
00000000000620e0	sub	x8, x8, x25
00000000000620e4	asr	x8, x8, #2
00000000000620e8	mov	x9, #-0x5555555555555556
00000000000620ec	movk	x9, #0xaaab
00000000000620f0	mul	x8, x8, x9
00000000000620f4	add	x27, x27, #0xc
00000000000620f8	mov	x26, x24
00000000000620fc	cmp	x8, x28
0000000000062100	b.hi	0x6200c
0000000000062104	ldr	x23, [x19, #0x28]
0000000000062108	ldr	x8, [x19, #0x30]
000000000006210c	cmp	x23, x8
0000000000062110	b.eq	0x62154
0000000000062114	ldr	w24, [x23]
0000000000062118	cmn	w24, #0x1
000000000006211c	b.eq	0x62134
0000000000062120	ldr	x8, [x21]
0000000000062124	ldr	x8, [x8, #0x30]
0000000000062128	mov	x0, x21
000000000006212c	blr	x8
0000000000062130	b	0x62138
0000000000062134	mov	w0, #0x0
0000000000062138	add	w1, w0, w24
000000000006213c	ldr	w8, [x22, #0x18c]
0000000000062140	sub	w2, w8, #0x1
0000000000062144	mov	x0, x20
0000000000062148	bl	__ZN14ccStreamPacker13_KnownCeilingEjj
000000000006214c	add	x23, x23, #0xc
0000000000062150	b	0x62108
0000000000062154	ldp	x29, x30, [sp, #0x60]
0000000000062158	ldp	x20, x19, [sp, #0x50]
000000000006215c	ldp	x22, x21, [sp, #0x40]
0000000000062160	ldp	x24, x23, [sp, #0x30]
0000000000062164	ldp	x26, x25, [sp, #0x20]
0000000000062168	ldp	x28, x27, [sp, #0x10]
000000000006216c	add	sp, sp, #0x70
0000000000062170	ret
```

### `cSerCtiOut::MI_WriteGeom3d(ccStreamPacker&, ccMolecule const*, ccGeom3d const&, ccPathThroughStructure*)`

- **符号原名**：`__ZN10cSerCtiOut14MI_WriteGeom3dER14ccStreamPackerPK10ccMoleculeRK8ccGeom3dP22ccPathThroughStructure`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：124 行

```asm
000000000006ac98	sub	sp, sp, #0xc0
000000000006ac9c	stp	x28, x27, [sp, #0x60]
000000000006aca0	stp	x26, x25, [sp, #0x70]
000000000006aca4	stp	x24, x23, [sp, #0x80]
000000000006aca8	stp	x22, x21, [sp, #0x90]
000000000006acac	stp	x20, x19, [sp, #0xa0]
000000000006acb0	stp	x29, x30, [sp, #0xb0]
000000000006acb4	add	x29, sp, #0xb0
000000000006acb8	mov	x20, x4
000000000006acbc	mov	x23, x3
000000000006acc0	mov	x21, x2
000000000006acc4	mov	x19, x1
000000000006acc8	mov	x22, x0
000000000006accc	ldr	w28, [x3, #0x60]
000000000006acd0	add	w8, w28, #0x8
000000000006acd4	and	w2, w8, #0xff
000000000006acd8	mov	x0, x1
000000000006acdc	mov	w1, #0x3
000000000006ace0	bl	__ZN14ccStreamPacker11Append_WordEih
000000000006ace4	ldrh	w8, [x22, #0xc]
000000000006ace8	cbz	x20, 0x6ad10
000000000006acec	cmp	w8, #0x1f
000000000006acf0	b.lo	0x6ad10
000000000006acf4	ldp	x10, x9, [x20, #0x10]
000000000006acf8	sub	x9, x9, x10
000000000006acfc	lsr	x9, x9, #2
000000000006ad00	mov	w10, #0xaaab
000000000006ad04	movk	w10, #0xaaaa, lsl #16
000000000006ad08	mul	w24, w9, w10
000000000006ad0c	b	0x6ad14
000000000006ad10	ldr	w24, [x22, #0x188]
000000000006ad14	add	w9, w28, #0x8
000000000006ad18	cmp	w9, #0x7
000000000006ad1c	mov	w10, #0x1
000000000006ad20	lsl	w9, w10, w9
000000000006ad24	mov	w10, #0xe5
000000000006ad28	and	w9, w9, w10
000000000006ad2c	ccmp	w9, #0x0, #0x4, ls
000000000006ad30	b.eq	0x6ad94
000000000006ad34	ldr	w2, [x23, #0x64]
000000000006ad38	mov	x0, x22
000000000006ad3c	mov	x1, x21
000000000006ad40	mov	x3, x20
000000000006ad44	mov	w4, #0x0
000000000006ad48	bl	__ZNK10cSerCtiOut41MI_ComponentAtom_to_CanonicalIndex_W_or_FEPK10ccMoleculeiP22ccPathThroughStructureb
000000000006ad4c	mov	x25, x0
000000000006ad50	ldr	w2, [x23, #0x68]
000000000006ad54	mov	x0, x22
000000000006ad58	mov	x1, x21
000000000006ad5c	mov	x3, x20
000000000006ad60	mov	w4, #0x0
000000000006ad64	bl	__ZNK10cSerCtiOut41MI_ComponentAtom_to_CanonicalIndex_W_or_FEPK10ccMoleculeiP22ccPathThroughStructureb
000000000006ad68	mov	x26, x0
000000000006ad6c	sub	w27, w24, #0x1
000000000006ad70	mov	x0, x19
000000000006ad74	mov	x1, x25
000000000006ad78	mov	x2, x27
000000000006ad7c	bl	__ZN14ccStreamPacker13_KnownCeilingEjj
000000000006ad80	mov	x0, x19
000000000006ad84	mov	x1, x26
000000000006ad88	mov	x2, x27
000000000006ad8c	bl	__ZN14ccStreamPacker13_KnownCeilingEjj
000000000006ad90	ldrh	w8, [x22, #0xc]
000000000006ad94	cmp	w8, #0x11
000000000006ad98	b.hi	0x6ada8
000000000006ad9c	tbz	w28, #0x1f, 0x6ada8
000000000006ada0	cmn	w28, #0x4
000000000006ada4	b.gt	0x6adbc
000000000006ada8	cmp	w8, #0x12
000000000006adac	b.lo	0x6add4
000000000006adb0	add	w8, w28, #0x5
000000000006adb4	cmp	w8, #0x5
000000000006adb8	b.hs	0x6ae64
000000000006adbc	ldr	d0, [x23, #0x70]
000000000006adc0	fcvt	s0, d0
000000000006adc4	str	s0, [sp, #0x8]
000000000006adc8	add	x1, sp, #0x8
000000000006adcc	mov	x0, x19
000000000006add0	bl	__ZN14ccStreamPacker9_Float_32ERKf
000000000006add4	cmn	w28, #0x7
000000000006add8	b.ne	0x6ae08
000000000006addc	add	x2, x23, #0x130
000000000006ade0	add	x8, sp, #0x8
000000000006ade4	mov	x0, x22
000000000006ade8	mov	x1, x21
000000000006adec	mov	x3, x20
000000000006adf0	bl	__ZNK10cSerCtiOut41MI_ComponentAtom_to_CanonicalIndex_W_or_FEPK10ccMoleculeRK5ccSetP22ccPathThroughStructure
000000000006adf4	add	x1, sp, #0x8
000000000006adf8	mov	x0, x19
000000000006adfc	mov	x2, x24
000000000006ae00	bl	__Z9ccPackSetR14ccStreamPackerRK5ccSeti
000000000006ae04	b	0x6ae3c
000000000006ae08	add	w8, w28, #0x5
000000000006ae0c	cmp	w8, #0x1
000000000006ae10	b.hi	0x6ae44
000000000006ae14	add	x2, x23, #0x78
000000000006ae18	add	x8, sp, #0x8
000000000006ae1c	mov	x0, x22
000000000006ae20	mov	x1, x21
000000000006ae24	mov	x3, x20
000000000006ae28	bl	__ZNK10cSerCtiOut41MI_ComponentAtom_to_CanonicalIndex_W_or_FEPK10ccMoleculeRK5ccSetP22ccPathThroughStructure
000000000006ae2c	add	x1, sp, #0x8
000000000006ae30	mov	x0, x19
000000000006ae34	mov	x2, x24
000000000006ae38	bl	__Z9ccPackSetR14ccStreamPackerRK5ccSeti
000000000006ae3c	add	x0, sp, #0x8
000000000006ae40	bl	__ZN5ccSetD1Ev
000000000006ae44	ldp	x29, x30, [sp, #0xb0]
000000000006ae48	ldp	x20, x19, [sp, #0xa0]
000000000006ae4c	ldp	x22, x21, [sp, #0x90]
000000000006ae50	ldp	x24, x23, [sp, #0x80]
000000000006ae54	ldp	x26, x25, [sp, #0x70]
000000000006ae58	ldp	x28, x27, [sp, #0x60]
000000000006ae5c	add	sp, sp, #0xc0
000000000006ae60	ret
000000000006ae64	cmn	w28, #0x7
000000000006ae68	b.eq	0x6adbc
000000000006ae6c	b	0x6ae44
000000000006ae70	b	0x6ae74
000000000006ae74	mov	x19, x0
000000000006ae78	add	x0, sp, #0x8
000000000006ae7c	bl	__ZN5ccSetD1Ev
000000000006ae80	mov	x0, x19
000000000006ae84	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cSerCtiOut::MI_WriteRGroupTable(ccStreamPacker&, ccRGroupTable const&)`

- **符号原名**：`__ZN10cSerCtiOut19MI_WriteRGroupTableER14ccStreamPackerRK13ccRGroupTable`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：122 行

```asm
000000000006b898	sub	sp, sp, #0x80
000000000006b89c	stp	x24, x23, [sp, #0x40]
000000000006b8a0	stp	x22, x21, [sp, #0x50]
000000000006b8a4	stp	x20, x19, [sp, #0x60]
000000000006b8a8	stp	x29, x30, [sp, #0x70]
000000000006b8ac	add	x29, sp, #0x70
000000000006b8b0	mov	x20, x2
000000000006b8b4	mov	x19, x1
000000000006b8b8	ldrh	w8, [x0, #0xc]
000000000006b8bc	cmp	w8, #0x1e
000000000006b8c0	b.lo	0x6b9c4
000000000006b8c4	mov	x21, x0
000000000006b8c8	ldp	x9, x8, [x20]
000000000006b8cc	sub	x8, x8, x9
000000000006b8d0	asr	x8, x8, #4
000000000006b8d4	mov	x9, #-0x3333333333333334
000000000006b8d8	movk	x9, #0xcccd
000000000006b8dc	mul	x22, x8, x9
000000000006b8e0	mov	x0, x19
000000000006b8e4	mov	x1, x22
000000000006b8e8	mov	w2, #0x3
000000000006b8ec	mov	w3, #0x1
000000000006b8f0	bl	__ZN14ccStreamPacker10_CompactlyEjji
000000000006b8f4	cmp	w22, #0x1
000000000006b8f8	b.lt	0x6b930
000000000006b8fc	mov	x23, #0x0
000000000006b900	and	x8, x22, #0xffffffff
000000000006b904	lsl	x8, x8, #2
000000000006b908	add	x8, x8, w22, uxtw
000000000006b90c	lsl	x24, x8, #4
000000000006b910	ldr	x8, [x20]
000000000006b914	add	x2, x8, x23
000000000006b918	mov	x0, x21
000000000006b91c	mov	x1, x19
000000000006b920	bl	__ZN10cSerCtiOut14MI_WriteRGroupER14ccStreamPackerRK8ccRGroup
000000000006b924	add	x23, x23, #0x50
000000000006b928	cmp	x24, x23
000000000006b92c	b.ne	0x6b910
000000000006b930	ldr	w21, [x20, #0x28]
000000000006b934	mov	x0, x19
000000000006b938	mov	x1, x21
000000000006b93c	mov	x2, x22
000000000006b940	mov	w3, #0x1
000000000006b944	bl	__ZN14ccStreamPacker10_CompactlyEjji
000000000006b948	cbz	w21, 0x6ba50
000000000006b94c	mov	w22, #0x0
000000000006b950	ldr	x20, [x20, #0x18]
000000000006b954	mov	x23, x20
000000000006b958	ldr	x8, [x23, #0x28]!
000000000006b95c	ldrsb	w9, [x23, #0x17]
000000000006b960	ldr	w10, [x23, #0x8]
000000000006b964	and	w11, w9, #0xff
000000000006b968	cmp	w9, #0x0
000000000006b96c	csel	w2, w10, w11, lt
000000000006b970	csel	x1, x8, x23, lt
000000000006b974	mov	x0, x19
000000000006b978	mov	w3, #0x3
000000000006b97c	mov	w4, #0x2
000000000006b980	bl	__ZN14ccStreamPacker12_AsciiStringEPKciii
000000000006b984	ldur	x9, [x23, #-0x20]
000000000006b988	cbz	x9, 0x6b99c
000000000006b98c	mov	x8, x9
000000000006b990	ldr	x9, [x9]
000000000006b994	cbnz	x9, 0x6b98c
000000000006b998	b	0x6b9b0
000000000006b99c	ldr	x8, [x20, #0x10]
000000000006b9a0	ldr	x9, [x8]
000000000006b9a4	cmp	x9, x20
000000000006b9a8	mov	x20, x8
000000000006b9ac	b.ne	0x6b99c
000000000006b9b0	add	w22, w22, #0x1
000000000006b9b4	mov	x20, x8
000000000006b9b8	cmp	w22, w21
000000000006b9bc	b.ne	0x6b954
000000000006b9c0	b	0x6ba50
000000000006b9c4	mov	x21, sp
000000000006b9c8	mov	w8, #0x2
000000000006b9cc	str	w8, [sp, #0x10]
000000000006b9d0	strb	wzr, [sp, #0x14]
000000000006b9d4	movi.2d	v0, #0000000000000000
000000000006b9d8	stur	q0, [sp, #0x18]
000000000006b9dc	stur	q0, [sp, #0x28]
000000000006b9e0	str	xzr, [sp, #0x38]
000000000006b9e4	adrp	x8, 2386 ; 0x9bd000
000000000006b9e8	add	x8, x8, #0x880
000000000006b9ec	add	x8, x8, #0x10
000000000006b9f0	stp	x8, xzr, [sp]
000000000006b9f4	mov	x1, sp
000000000006b9f8	mov	x0, x20
000000000006b9fc	bl	__Z22ccSerializeRGroupTableR13ccRGroupTableR14csBinaryStream
000000000006ba00	ldr	w8, [sp, #0x30]
000000000006ba04	ldr	x1, [sp, #0x28]
000000000006ba08	sub	w2, w8, w1
000000000006ba0c	mov	x0, x19
000000000006ba10	mov	w3, #0xff
000000000006ba14	mov	w4, #0x3
000000000006ba18	bl	__ZN14ccStreamPacker19Append_BinaryStringEPKviii
000000000006ba1c	add	x19, x21, #0x8
000000000006ba20	add	x0, x21, #0x20
000000000006ba24	adrp	x8, 2386 ; 0x9bd000
000000000006ba28	add	x8, x8, #0x948
000000000006ba2c	add	x8, x8, #0x10
000000000006ba30	str	x8, [sp]
000000000006ba34	bl	__Z13DeleteAndNullINSt3__16vectorIcNS0_9allocatorIcEEEEEvRPT_
000000000006ba38	adrp	x8, 2386 ; 0x9bd000
000000000006ba3c	add	x8, x8, #0x9b8
000000000006ba40	add	x8, x8, #0x10
000000000006ba44	str	x8, [sp]
000000000006ba48	mov	x0, x19
000000000006ba4c	bl	__Z13DeleteAndNullINSt3__13mapINS0_12basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEiNS0_4lessIS7_EENS5_INS0_4pairIKS7_iEEEEEEEvRPT_
000000000006ba50	ldp	x29, x30, [sp, #0x70]
000000000006ba54	ldp	x20, x19, [sp, #0x60]
000000000006ba58	ldp	x22, x21, [sp, #0x50]
000000000006ba5c	ldp	x24, x23, [sp, #0x40]
000000000006ba60	add	sp, sp, #0x80
000000000006ba64	ret
000000000006ba68	b	0x6ba6c
000000000006ba6c	mov	x19, x0
000000000006ba70	mov	x0, sp
000000000006ba74	bl	__ZN23csBinaryStream_OnBufferD1Ev
000000000006ba78	mov	x0, x19
000000000006ba7c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cSerCtiOut::MI_AtomsHCountCanBeOmitted(ccMolecule const&, int) const`

- **符号原名**：`__ZNK10cSerCtiOut26MI_AtomsHCountCanBeOmittedERK10ccMoleculei`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：121 行

```asm
00000000000682d4	stp	x28, x27, [sp, #-0x60]!
00000000000682d8	stp	x26, x25, [sp, #0x10]
00000000000682dc	stp	x24, x23, [sp, #0x20]
00000000000682e0	stp	x22, x21, [sp, #0x30]
00000000000682e4	stp	x20, x19, [sp, #0x40]
00000000000682e8	stp	x29, x30, [sp, #0x50]
00000000000682ec	add	x29, sp, #0x50
00000000000682f0	mov	x19, x2
00000000000682f4	mov	x21, x1
00000000000682f8	ldr	x8, [x1]
00000000000682fc	ldr	x8, [x8, #0x198]
0000000000068300	mov	x0, x1
0000000000068304	mov	x1, x2
0000000000068308	blr	x8
000000000006830c	mov	x22, x0
0000000000068310	ldr	w23, [x0, #0x14]
0000000000068314	mov	x0, x21
0000000000068318	bl	__ZNK10ccMolecule14GetValenceInfoEv
000000000006831c	mov	x20, x0
0000000000068320	sub	w24, w23, #0x1
0000000000068324	cmp	w24, #0x75
0000000000068328	b.hi	0x68344
000000000006832c	cmp	w23, #0xa
0000000000068330	b.hi	0x6834c
0000000000068334	sub	w8, w23, #0x3
0000000000068338	cmp	w8, #0x2
000000000006833c	cset	w28, lo
0000000000068340	b	0x68378
0000000000068344	mov	w28, #0x0
0000000000068348	b	0x68378
000000000006834c	sub	w8, w23, #0x13
0000000000068350	sub	w9, w23, #0x25
0000000000068354	mov	w10, #0x1
0000000000068358	sub	w11, w23, #0x37
000000000006835c	cmp	w23, #0x56
0000000000068360	ccmp	w11, #0x1e, #0x0, ls
0000000000068364	cset	w11, lo
0000000000068368	cmp	w9, #0xf
000000000006836c	ccmp	w23, #0xe, #0x0, hs
0000000000068370	ccmp	w8, #0xe, #0x0, hs
0000000000068374	csel	w28, w10, w11, lo
0000000000068378	mov	x0, x22
000000000006837c	bl	__ZNK6ccAtom10AsLinkNodeEv
0000000000068380	cbz	x0, 0x6838c
0000000000068384	mov	w0, #0x1
0000000000068388	b	0x68468
000000000006838c	cmp	w24, #0x75
0000000000068390	cset	w25, hi
0000000000068394	ldr	x8, [x20, #0x60]
0000000000068398	ldrb	w8, [x8, w19, sxtw]
000000000006839c	lsr	w26, w8, #4
00000000000683a0	and	w27, w8, #0xf
00000000000683a4	cbz	w28, 0x683f4
00000000000683a8	mov	x0, x23
00000000000683ac	bl	__ZN2cs15csPeriodicTable13IsAlkaliMetalEi
00000000000683b0	tbnz	w0, #0x0, 0x683fc
00000000000683b4	mov	x0, x23
00000000000683b8	bl	__ZN2cs15csPeriodicTable20IsAlkalineEarthMetalEi
00000000000683bc	tbnz	w0, #0x0, 0x683fc
00000000000683c0	cmn	w26, w27
00000000000683c4	cset	w0, eq
00000000000683c8	cset	w8, ne
00000000000683cc	orr	w8, w8, w25
00000000000683d0	tbnz	w8, #0x0, 0x68468
00000000000683d4	ldr	w8, [x22, #0x3c]
00000000000683d8	cbz	w8, 0x68384
00000000000683dc	mov	x0, x20
00000000000683e0	bl	__ZNK5ccVal27AtomsWithNonStandardValenceEv
00000000000683e4	mov	x1, x19
00000000000683e8	bl	__ZNK5ccSet5IsMemEi
00000000000683ec	tbz	w0, #0x0, 0x68384
00000000000683f0	b	0x68458
00000000000683f4	cmp	w24, #0x76
00000000000683f8	b.hs	0x68460
00000000000683fc	mov	x0, x20
0000000000068400	bl	__ZNK5ccVal21GetIndeterminateAtomsEv
0000000000068404	mov	x1, x19
0000000000068408	bl	__ZNK5ccSet5IsMemEi
000000000006840c	tbnz	w0, #0x0, 0x68458
0000000000068410	ldrb	w8, [x21, #0x30]
0000000000068414	tbnz	w8, #0x2, 0x68458
0000000000068418	mov	x0, x20
000000000006841c	bl	__ZNK5ccVal27AtomsWithNonStandardValenceEv
0000000000068420	mov	x1, x19
0000000000068424	bl	__ZNK5ccSet5IsMemEi
0000000000068428	tbnz	w0, #0x0, 0x68458
000000000006842c	mov	x0, x20
0000000000068430	mov	x1, x19
0000000000068434	mov	x2, #0x0
0000000000068438	mov	x3, #0x0
000000000006843c	bl	__ZNK5ccVal16GetIsovalentTypeEiPiS0_
0000000000068440	tbnz	w0, #0x1f, 0x68458
0000000000068444	mov	x21, x0
0000000000068448	mov	x0, x20
000000000006844c	mov	x1, x19
0000000000068450	bl	__ZNK5ccVal39AtomIsHeteroWithAdjacentDelocalizedBondEi
0000000000068454	tbz	w0, #0x0, 0x68484
0000000000068458	mov	w0, #0x0
000000000006845c	b	0x68468
0000000000068460	cmn	w26, w27
0000000000068464	cset	w0, eq
0000000000068468	ldp	x29, x30, [sp, #0x50]
000000000006846c	ldp	x20, x19, [sp, #0x40]
0000000000068470	ldp	x22, x21, [sp, #0x30]
0000000000068474	ldp	x24, x23, [sp, #0x20]
0000000000068478	ldp	x26, x25, [sp, #0x10]
000000000006847c	ldp	x28, x27, [sp], #0x60
0000000000068480	ret
0000000000068484	sxtw	x8, w19
0000000000068488	ldr	x9, [x20, #0x48]
000000000006848c	lsl	x8, x8, #2
0000000000068490	ldrsb	w8, [x9, x8]
0000000000068494	adds	w0, w8, w21
0000000000068498	b.eq	0x68384
000000000006849c	ldp	x29, x30, [sp, #0x50]
00000000000684a0	ldp	x20, x19, [sp, #0x40]
00000000000684a4	ldp	x22, x21, [sp, #0x30]
00000000000684a8	ldp	x24, x23, [sp, #0x20]
00000000000684ac	ldp	x26, x25, [sp, #0x10]
00000000000684b0	ldp	x28, x27, [sp], #0x60
00000000000684b4	b	__ZN2cs15csPeriodicTable10IsNobleGasEi
```

### `cSerCtiOut::FromFragment::SetCanonicalBits(cSerCtiOut*)`

- **符号原名**：`__ZN10cSerCtiOut12FromFragment16SetCanonicalBitsEPS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：119 行

```asm
000000000005d79c	sub	sp, sp, #0xa0
000000000005d7a0	stp	d9, d8, [sp, #0x50]
000000000005d7a4	stp	x24, x23, [sp, #0x60]
000000000005d7a8	stp	x22, x21, [sp, #0x70]
000000000005d7ac	stp	x20, x19, [sp, #0x80]
000000000005d7b0	stp	x29, x30, [sp, #0x90]
000000000005d7b4	add	x29, sp, #0x90
000000000005d7b8	mov	x20, x1
000000000005d7bc	mov	x19, x0
000000000005d7c0	ldr	d8, [x0, #0xc0]
000000000005d7c4	mov	x8, #0x3ff0000000000000
000000000005d7c8	str	x8, [x0, #0xc0]
000000000005d7cc	mov	x0, sp
000000000005d7d0	bl	__ZN14ccStreamPackerC1Ev
000000000005d7d4	mov	x3, sp
000000000005d7d8	mov	x0, x20
000000000005d7dc	mov	x1, x19
000000000005d7e0	mov	w2, #0x0
000000000005d7e4	bl	__ZN10cSerCtiOut17MI_EncodeFragmentERKNS_12FromFragmentEiR14ccStreamPacker
000000000005d7e8	mov	x0, sp
000000000005d7ec	bl	__ZN14ccStreamPacker11DoneWritingEv
000000000005d7f0	add	x1, x19, #0xc8
000000000005d7f4	mov	x0, sp
000000000005d7f8	mov	w2, #0x1
000000000005d7fc	bl	__ZNK14ccStreamPacker24DataAsVectorWithBitCountER17ccVecWithBitCount17TransferOwnership
000000000005d800	ldr	x8, [x20, #0x248]
000000000005d804	cbz	x8, 0x5d84c
000000000005d808	add	x21, x19, #0xe8
000000000005d80c	mov	x0, x21
000000000005d810	bl	__Z13DeleteAndNullINSt3__13mapINS0_12basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEiNS0_4lessIS7_EENS5_INS0_4pairIKS7_iEEEEEEEvRPT_
000000000005d814	mov	w0, #0x18
000000000005d818	bl	0x889298 ; symbol stub for: __Znwm
000000000005d81c	mov	x22, x0
000000000005d820	add	x23, x20, #0x238
000000000005d824	mov	x1, x23
000000000005d828	bl	__ZNSt3__13mapINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEiNS_4lessIS6_EENS4_INS_4pairIKS6_iEEEEEC2B8ue170006ERKSD_
000000000005d82c	str	x22, [x21]
000000000005d830	add	x21, x20, #0x240
000000000005d834	ldr	x1, [x20, #0x240]
000000000005d838	mov	x0, x23
000000000005d83c	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEiEENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
000000000005d840	str	x21, [x20, #0x238]
000000000005d844	str	xzr, [x20, #0x248]
000000000005d848	str	xzr, [x20, #0x240]
000000000005d84c	ldr	x8, [x20, #0x260]
000000000005d850	cbz	x8, 0x5d898
000000000005d854	add	x21, x19, #0xf8
000000000005d858	mov	x0, x21
000000000005d85c	bl	__Z13DeleteAndNullINSt3__13mapI20ccEnhancedStereoTypeNS1_IiiNS0_4lessIiEENS0_9allocatorINS0_4pairIKiiEEEEEENS3_IS2_EENS5_INS6_IKS2_SA_EEEEEEEvRPT_
000000000005d860	mov	w0, #0x18
000000000005d864	bl	0x889298 ; symbol stub for: __Znwm
000000000005d868	mov	x22, x0
000000000005d86c	add	x23, x20, #0x250
000000000005d870	mov	x1, x23
000000000005d874	bl	__ZNSt3__13mapI20ccEnhancedStereoTypeNS0_IiiNS_4lessIiEENS_9allocatorINS_4pairIKiiEEEEEENS2_IS1_EENS4_INS5_IKS1_S9_EEEEEC2B8ue170006ERKSE_
000000000005d878	str	x22, [x21]
000000000005d87c	add	x21, x20, #0x258
000000000005d880	ldr	x1, [x20, #0x258]
000000000005d884	mov	x0, x23
000000000005d888	bl	__ZNSt3__16__treeINS_12__value_typeI20ccEnhancedStereoTypeNS_3mapIiiNS_4lessIiEENS_9allocatorINS_4pairIKiiEEEEEEEENS_19__map_value_compareIS2_SC_NS4_IS2_EELb1EEENS6_ISC_EEE7destroyEPNS_11__tree_nodeISC_PvEE
000000000005d88c	str	x21, [x20, #0x250]
000000000005d890	str	xzr, [x20, #0x260]
000000000005d894	str	xzr, [x20, #0x258]
000000000005d898	ldr	x8, [x20, #0x278]
000000000005d89c	cbz	x8, 0x5d8e0
000000000005d8a0	add	x0, x19, #0xf0
000000000005d8a4	bl	__Z13DeleteAndNullINSt3__13mapINS0_12basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEiNS0_4lessIS7_EENS5_INS0_4pairIKS7_iEEEEEEEvRPT_
000000000005d8a8	mov	w0, #0x18
000000000005d8ac	bl	0x889298 ; symbol stub for: __Znwm
000000000005d8b0	mov	x21, x0
000000000005d8b4	add	x22, x20, #0x268
000000000005d8b8	mov	x1, x22
000000000005d8bc	bl	__ZNSt3__13mapINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEiNS_4lessIS6_EENS4_INS_4pairIKS6_iEEEEEC2B8ue170006ERKSD_
000000000005d8c0	str	x21, [x19, #0xe8]
000000000005d8c4	add	x21, x20, #0x270
000000000005d8c8	ldr	x1, [x20, #0x270]
000000000005d8cc	mov	x0, x22
000000000005d8d0	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEiEENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
000000000005d8d4	str	x21, [x20, #0x268]
000000000005d8d8	str	xzr, [x20, #0x278]
000000000005d8dc	str	xzr, [x20, #0x270]
000000000005d8e0	adrp	x8, 2400 ; 0x9bd000
000000000005d8e4	add	x8, x8, #0x818
000000000005d8e8	add	x8, x8, #0x10
000000000005d8ec	str	x8, [sp]
000000000005d8f0	ldr	x0, [sp, #0x20]
000000000005d8f4	cbz	x0, 0x5d900
000000000005d8f8	str	x0, [sp, #0x28]
000000000005d8fc	bl	0x889280 ; symbol stub for: __ZdlPv
000000000005d900	str	d8, [x19, #0xc0]
000000000005d904	ldp	x29, x30, [sp, #0x90]
000000000005d908	ldp	x20, x19, [sp, #0x80]
000000000005d90c	ldp	x22, x21, [sp, #0x70]
000000000005d910	ldp	x24, x23, [sp, #0x60]
000000000005d914	ldp	d9, d8, [sp, #0x50]
000000000005d918	add	sp, sp, #0xa0
000000000005d91c	ret
000000000005d920	mov	x20, x0
000000000005d924	mov	x0, x21
000000000005d928	b	0x5d938
000000000005d92c	b	0x5d930
000000000005d930	mov	x20, x0
000000000005d934	mov	x0, x22
000000000005d938	bl	0x889280 ; symbol stub for: __ZdlPv
000000000005d93c	b	0x5d94c
000000000005d940	mov	x20, x0
000000000005d944	b	0x5d96c
000000000005d948	mov	x20, x0
000000000005d94c	adrp	x8, 2400 ; 0x9bd000
000000000005d950	add	x8, x8, #0x818
000000000005d954	add	x8, x8, #0x10
000000000005d958	str	x8, [sp]
000000000005d95c	ldr	x0, [sp, #0x20]
000000000005d960	cbz	x0, 0x5d96c
000000000005d964	str	x0, [sp, #0x28]
000000000005d968	bl	0x889280 ; symbol stub for: __ZdlPv
000000000005d96c	str	d8, [x19, #0xc0]
000000000005d970	mov	x0, x20
000000000005d974	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cSerCtiOut::MI_CanonicalizeFragmentOrder(std::__1::vector<cSerCtiOut::FromFragment, std::__1::allocator<cSerCtiOut::FromFragment>>&)`

- **符号原名**：`__ZN10cSerCtiOut28MI_CanonicalizeFragmentOrderERNSt3__16vectorINS_12FromFragmentENS0_9allocatorIS2_EEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：108 行

```asm
000000000005d5ec	sub	sp, sp, #0x70
000000000005d5f0	stp	x28, x27, [sp, #0x10]
000000000005d5f4	stp	x26, x25, [sp, #0x20]
000000000005d5f8	stp	x24, x23, [sp, #0x30]
000000000005d5fc	stp	x22, x21, [sp, #0x40]
000000000005d600	stp	x20, x19, [sp, #0x50]
000000000005d604	stp	x29, x30, [sp, #0x60]
000000000005d608	add	x29, sp, #0x60
000000000005d60c	ldrb	w8, [x0, #0x9]
000000000005d610	cbz	w8, 0x5d77c
000000000005d614	mov	x19, x1
000000000005d618	mov	x20, x0
000000000005d61c	ldp	x21, x8, [x1]
000000000005d620	cmp	x21, x8
000000000005d624	b.eq	0x5d64c
000000000005d628	mov	x0, x21
000000000005d62c	mov	x1, x20
000000000005d630	bl	__ZN10cSerCtiOut12FromFragment16SetCanonicalBitsEPS_
000000000005d634	add	x21, x21, #0x100
000000000005d638	ldr	x8, [x19, #0x8]
000000000005d63c	cmp	x21, x8
000000000005d640	b.ne	0x5d628
000000000005d644	ldr	x0, [x19]
000000000005d648	b	0x5d650
000000000005d64c	mov	x0, x21
000000000005d650	subs	x8, x21, x0
000000000005d654	asr	x8, x8, #8
000000000005d658	clz	x8, x8
000000000005d65c	mov	w9, #0x7e
000000000005d660	sub	x8, x9, x8, lsl #1
000000000005d664	cmp	x21, x0
000000000005d668	csel	x3, xzr, x8, eq
000000000005d66c	add	x2, sp, #0x8
000000000005d670	mov	x1, x21
000000000005d674	mov	w4, #0x1
000000000005d678	bl	__ZNSt3__111__introsortINS_17_ClassicAlgPolicyERNS_6__lessIvvEEPN10cSerCtiOut12FromFragmentELb0EEEvT1_S8_T0_NS_15iterator_traitsIS8_E15difference_typeEb
000000000005d67c	ldrh	w8, [x20, #0xc]
000000000005d680	cmp	w8, #0x1e
000000000005d684	b.ls	0x5d77c
000000000005d688	ldp	x9, x8, [x19]
000000000005d68c	sub	x8, x8, x9
000000000005d690	lsr	x8, x8, #8
000000000005d694	cmp	w8, #0x2
000000000005d698	b.lt	0x5d77c
000000000005d69c	sub	w23, w8, #0x2
000000000005d6a0	mov	w24, #0x1
000000000005d6a4	ldp	x9, x8, [x19]
000000000005d6a8	sub	x8, x8, x9
000000000005d6ac	lsr	x8, x8, #8
000000000005d6b0	sub	w21, w8, #0x1
000000000005d6b4	cmp	x23, w21, sxtw
000000000005d6b8	b.ge	0x5d76c
000000000005d6bc	mov	w25, w21
000000000005d6c0	ldr	x8, [x19]
000000000005d6c4	add	x9, x8, x23, lsl #8
000000000005d6c8	add	x0, x9, #0xc8
000000000005d6cc	add	x8, x8, x25, lsl #8
000000000005d6d0	add	x1, x8, #0xc8
000000000005d6d4	bl	__ZNK17ccVecWithBitCounteqERKS_
000000000005d6d8	cbz	w0, 0x5d764
000000000005d6dc	ldr	x8, [x19]
000000000005d6e0	ldrb	w9, [x20, #0x12]
000000000005d6e4	tbnz	w9, #0x3, 0x5d704
000000000005d6e8	add	x9, x8, x25, lsl #8
000000000005d6ec	ldr	d0, [x9, #0xc0]
000000000005d6f0	add	x9, x8, x23, lsl #8
000000000005d6f4	ldr	d1, [x9, #0xc0]
000000000005d6f8	fadd	d0, d0, d1
000000000005d6fc	str	d0, [x9, #0xc0]
000000000005d700	strb	w24, [x20, #0x17]
000000000005d704	add	x26, x8, x25, lsl #8
000000000005d708	add	x0, x26, #0x100
000000000005d70c	ldr	x27, [x19, #0x8]
000000000005d710	cmp	x0, x27
000000000005d714	b.eq	0x5d758
000000000005d718	ubfiz	x9, x21, #8, #32
000000000005d71c	mov	x21, x26
000000000005d720	add	x26, x8, x9
000000000005d724	add	x22, x21, #0x100
000000000005d728	mov	x0, x21
000000000005d72c	mov	x1, x22
000000000005d730	bl	__ZN10cSerCtiOut12FromFragmentaSERKS0_
000000000005d734	add	x26, x26, #0x100
000000000005d738	add	x8, x21, #0x200
000000000005d73c	mov	x21, x22
000000000005d740	cmp	x8, x27
000000000005d744	b.ne	0x5d724
000000000005d748	ldr	x0, [x19, #0x8]
000000000005d74c	b	0x5d758
000000000005d750	sub	x0, x0, #0x100
000000000005d754	bl	__ZN10cSerCtiOut12FromFragmentD2Ev
000000000005d758	cmp	x0, x26
000000000005d75c	b.ne	0x5d750
000000000005d760	str	x26, [x19, #0x8]
000000000005d764	sub	w21, w25, #0x1
000000000005d768	b	0x5d6b4
000000000005d76c	sub	x8, x23, #0x1
000000000005d770	cmp	x23, #0x0
000000000005d774	mov	x23, x8
000000000005d778	b.gt	0x5d6a4
000000000005d77c	ldp	x29, x30, [sp, #0x60]
000000000005d780	ldp	x20, x19, [sp, #0x50]
000000000005d784	ldp	x22, x21, [sp, #0x40]
000000000005d788	ldp	x24, x23, [sp, #0x30]
000000000005d78c	ldp	x26, x25, [sp, #0x20]
000000000005d790	ldp	x28, x27, [sp, #0x10]
000000000005d794	add	sp, sp, #0x70
000000000005d798	ret
```

### `cSerCtiOut::MI_GetFragsOfOneUnit(cSerCtiOut::FromUnit&, std::__1::vector<ccMolecule*, std::__1::allocator<ccMolecule*>> const&)`

- **符号原名**：`__ZN10cSerCtiOut20MI_GetFragsOfOneUnitERNS_8FromUnitERKNSt3__16vectorIP10ccMoleculeNS2_9allocatorIS5_EEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：97 行

```asm
000000000005d9d0	sub	sp, sp, #0x70
000000000005d9d4	stp	x24, x23, [sp, #0x30]
000000000005d9d8	stp	x22, x21, [sp, #0x40]
000000000005d9dc	stp	x20, x19, [sp, #0x50]
000000000005d9e0	stp	x29, x30, [sp, #0x60]
000000000005d9e4	add	x29, sp, #0x60
000000000005d9e8	mov	x21, x2
000000000005d9ec	mov	x19, x1
000000000005d9f0	mov	x20, x0
000000000005d9f4	ldrb	w8, [x0, #0x9]
000000000005d9f8	cbz	w8, 0x5da54
000000000005d9fc	stp	xzr, xzr, [sp, #0x8]
000000000005da00	str	xzr, [sp, #0x18]
000000000005da04	ldr	x22, [x21]
000000000005da08	ldr	x8, [x21, #0x8]
000000000005da0c	cmp	x22, x8
000000000005da10	b.eq	0x5da2c
000000000005da14	ldr	x1, [x22]
000000000005da18	add	x2, sp, #0x8
000000000005da1c	mov	x0, x20
000000000005da20	bl	__ZN10cSerCtiOut31MI_GenerateFragmentsOfComponentEPK10ccMoleculeRNSt3__16vectorINS_12FromFragmentENS3_9allocatorIS5_EEEE
000000000005da24	add	x22, x22, #0x8
000000000005da28	b	0x5da08
000000000005da2c	add	x1, sp, #0x8
000000000005da30	mov	x0, x20
000000000005da34	bl	__ZN10cSerCtiOut28MI_CanonicalizeFragmentOrderERNSt3__16vectorINS_12FromFragmentENS0_9allocatorIS2_EEEE
000000000005da38	ldp	x8, x9, [x19, #0x8]
000000000005da3c	cmp	x8, x9
000000000005da40	b.eq	0x5dac4
000000000005da44	add	x1, sp, #0x8
000000000005da48	mov	x0, x19
000000000005da4c	bl	__ZNSt3__16vectorINS0_IN10cSerCtiOut12FromFragmentENS_9allocatorIS2_EEEENS3_IS5_EEE22__construct_one_at_endB8ue170006IJRKS5_EEEvDpOT_
000000000005da50	b	0x5dad0
000000000005da54	ldp	x22, x8, [x21]
000000000005da58	cmp	x22, x8
000000000005da5c	b.eq	0x5db18
000000000005da60	add	x23, sp, #0x8
000000000005da64	stp	xzr, xzr, [sp, #0x10]
000000000005da68	str	xzr, [sp, #0x8]
000000000005da6c	ldr	x1, [x22]
000000000005da70	add	x2, sp, #0x8
000000000005da74	mov	x0, x20
000000000005da78	bl	__ZN10cSerCtiOut31MI_GenerateFragmentsOfComponentEPK10ccMoleculeRNSt3__16vectorINS_12FromFragmentENS3_9allocatorIS5_EEEE
000000000005da7c	ldp	x8, x9, [x19, #0x8]
000000000005da80	cmp	x8, x9
000000000005da84	b.eq	0x5da98
000000000005da88	add	x1, sp, #0x8
000000000005da8c	mov	x0, x19
000000000005da90	bl	__ZNSt3__16vectorINS0_IN10cSerCtiOut12FromFragmentENS_9allocatorIS2_EEEENS3_IS5_EEE22__construct_one_at_endB8ue170006IJRKS5_EEEvDpOT_
000000000005da94	b	0x5daa4
000000000005da98	add	x1, sp, #0x8
000000000005da9c	mov	x0, x19
000000000005daa0	bl	__ZNSt3__16vectorINS0_IN10cSerCtiOut12FromFragmentENS_9allocatorIS2_EEEENS3_IS5_EEE21__push_back_slow_pathIRKS5_EEvOT_
000000000005daa4	str	x23, [sp, #0x28]
000000000005daa8	add	x0, sp, #0x28
000000000005daac	bl	__ZNSt3__16vectorIN10cSerCtiOut12FromFragmentENS_9allocatorIS2_EEE16__destroy_vectorclB8ue170006Ev
000000000005dab0	add	x22, x22, #0x8
000000000005dab4	ldr	x8, [x21, #0x8]
000000000005dab8	cmp	x22, x8
000000000005dabc	b.ne	0x5da64
000000000005dac0	b	0x5db18
000000000005dac4	add	x1, sp, #0x8
000000000005dac8	mov	x0, x19
000000000005dacc	bl	__ZNSt3__16vectorINS0_IN10cSerCtiOut12FromFragmentENS_9allocatorIS2_EEEENS3_IS5_EEE21__push_back_slow_pathIRKS5_EEvOT_
000000000005dad0	ldp	x0, x1, [x19]
000000000005dad4	subs	x8, x1, x0
000000000005dad8	asr	x8, x8, #3
000000000005dadc	mov	x9, #-0x5555555555555556
000000000005dae0	movk	x9, #0xaaab
000000000005dae4	mul	x8, x8, x9
000000000005dae8	clz	x8, x8
000000000005daec	mov	w9, #0x7e
000000000005daf0	sub	x8, x9, x8, lsl #1
000000000005daf4	cmp	x1, x0
000000000005daf8	csel	x3, xzr, x8, eq
000000000005dafc	add	x2, sp, #0x20
000000000005db00	mov	w4, #0x1
000000000005db04	bl	__ZNSt3__111__introsortINS_17_ClassicAlgPolicyERNS_6__lessIvvEEPNS_6vectorIN10cSerCtiOut12FromFragmentENS_9allocatorIS7_EEEELb0EEEvT1_SC_T0_NS_15iterator_traitsISC_E15difference_typeEb
000000000005db08	add	x8, sp, #0x8
000000000005db0c	str	x8, [sp, #0x28]
000000000005db10	add	x0, sp, #0x28
000000000005db14	bl	__ZNSt3__16vectorIN10cSerCtiOut12FromFragmentENS_9allocatorIS2_EEE16__destroy_vectorclB8ue170006Ev
000000000005db18	ldp	x29, x30, [sp, #0x60]
000000000005db1c	ldp	x20, x19, [sp, #0x50]
000000000005db20	ldp	x22, x21, [sp, #0x40]
000000000005db24	ldp	x24, x23, [sp, #0x30]
000000000005db28	add	sp, sp, #0x70
000000000005db2c	ret
000000000005db30	b	0x5db38
000000000005db34	b	0x5db38
000000000005db38	mov	x19, x0
000000000005db3c	add	x8, sp, #0x8
000000000005db40	str	x8, [sp, #0x28]
000000000005db44	add	x0, sp, #0x28
000000000005db48	bl	__ZNSt3__16vectorIN10cSerCtiOut12FromFragmentENS_9allocatorIS2_EEE16__destroy_vectorclB8ue170006Ev
000000000005db4c	mov	x0, x19
000000000005db50	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cSerCtiOut::MI_Write_TrailGlob(ccMoleculeOrReaction const&)`

- **符号原名**：`__ZN10cSerCtiOut18MI_Write_TrailGlobERK20ccMoleculeOrReaction`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：92 行

```asm
000000000005c518	sub	sp, sp, #0x70
000000000005c51c	stp	x20, x19, [sp, #0x50]
000000000005c520	stp	x29, x30, [sp, #0x60]
000000000005c524	add	x29, sp, #0x60
000000000005c528	mov	x20, x1
000000000005c52c	mov	x19, x0
000000000005c530	mov	x0, sp
000000000005c534	bl	__ZN14ccStreamPackerC1Ev
000000000005c538	adrp	x1, 2406 ; 0x9c2000
000000000005c53c	add	x1, x1, #0x98
000000000005c540	adrp	x2, 2408 ; 0x9c4000
000000000005c544	add	x2, x2, #0x78
000000000005c548	mov	x0, x20
000000000005c54c	mov	x3, #0x0
000000000005c550	bl	0x889340 ; symbol stub for: ___dynamic_cast
000000000005c554	mov	x2, x0
000000000005c558	mov	x1, sp
000000000005c55c	mov	x0, x19
000000000005c560	bl	__ZN10cSerCtiOut21MI_Write_ReactionInfoER14ccStreamPackerPK10ccReaction
000000000005c564	ldrh	w8, [x19, #0xc]
000000000005c568	cmp	w8, #0x1f
000000000005c56c	b.hs	0x5c588
000000000005c570	mov	x2, sp
000000000005c574	mov	x0, x19
000000000005c578	mov	x1, x20
000000000005c57c	mov	x3, #0x0
000000000005c580	bl	__ZN10cSerCtiOut32MI_Write_CrossFragmentPropertiesERK20ccMoleculeOrReactionR14ccStreamPackerP22ccPathThroughStructure
000000000005c584	b	0x5c590
000000000005c588	ldrb	w8, [x19, #0x9]
000000000005c58c	cbz	w8, 0x5c5d8
000000000005c590	mov	x0, x20
000000000005c594	mov	w1, #0xe5
000000000005c598	mov	w2, #0x0
000000000005c59c	bl	__ZNK20ccMoleculeOrReaction19ContainsAtomsOfTypeEib
000000000005c5a0	cbz	w0, 0x5c60c
000000000005c5a4	ldr	x8, [x20, #0x38]
000000000005c5a8	cbz	x8, 0x5c5e4
000000000005c5ac	mov	x0, x20
000000000005c5b0	bl	__ZN20ccMoleculeOrReaction14GetRGroupTableEv
000000000005c5b4	ldp	x9, x8, [x0]
000000000005c5b8	sub	x8, x8, x9
000000000005c5bc	lsr	x8, x8, #4
000000000005c5c0	mov	w9, #0xcccd
000000000005c5c4	movk	w9, #0xcccc, lsl #16
000000000005c5c8	mul	w8, w8, w9
000000000005c5cc	cmp	w8, #0x0
000000000005c5d0	cset	w1, ne
000000000005c5d4	b	0x5c5e8
000000000005c5d8	ldrb	w8, [x19, #0x17]
000000000005c5dc	cbnz	w8, 0x5c570
000000000005c5e0	b	0x5c590
000000000005c5e4	mov	w1, #0x0
000000000005c5e8	mov	x0, sp
000000000005c5ec	bl	__ZN14ccStreamPacker8_BooleanEb
000000000005c5f0	cbz	w0, 0x5c60c
000000000005c5f4	mov	x0, x20
000000000005c5f8	bl	__ZN20ccMoleculeOrReaction14GetRGroupTableEv
000000000005c5fc	mov	x2, x0
000000000005c600	mov	x1, sp
000000000005c604	mov	x0, x19
000000000005c608	bl	__ZN10cSerCtiOut19MI_WriteRGroupTableER14ccStreamPackerRK13ccRGroupTable
000000000005c60c	mov	x0, sp
000000000005c610	bl	__ZN14ccStreamPacker11DoneWritingEv
000000000005c614	add	x1, x19, #0x50
000000000005c618	mov	x0, sp
000000000005c61c	mov	w2, #0x1
000000000005c620	bl	__ZNK14ccStreamPacker24DataAsVectorWithBitCountER17ccVecWithBitCount17TransferOwnership
000000000005c624	adrp	x8, 2401 ; 0x9bd000
000000000005c628	add	x8, x8, #0x818
000000000005c62c	add	x8, x8, #0x10
000000000005c630	str	x8, [sp]
000000000005c634	ldr	x0, [sp, #0x20]
000000000005c638	cbz	x0, 0x5c644
000000000005c63c	str	x0, [sp, #0x28]
000000000005c640	bl	0x889280 ; symbol stub for: __ZdlPv
000000000005c644	ldp	x29, x30, [sp, #0x60]
000000000005c648	ldp	x20, x19, [sp, #0x50]
000000000005c64c	add	sp, sp, #0x70
000000000005c650	ret
000000000005c654	b	0x5c65c
000000000005c658	b	0x5c65c
000000000005c65c	mov	x19, x0
000000000005c660	adrp	x8, 2401 ; 0x9bd000
000000000005c664	add	x8, x8, #0x818
000000000005c668	add	x8, x8, #0x10
000000000005c66c	str	x8, [sp]
000000000005c670	ldr	x0, [sp, #0x20]
000000000005c674	cbz	x0, 0x5c680
000000000005c678	str	x0, [sp, #0x28]
000000000005c67c	bl	0x889280 ; symbol stub for: __ZdlPv
000000000005c680	mov	x0, x19
000000000005c684	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cSerCtiOut::FromFragment* std::__1::__partition_with_equals_on_left[abi:ue170006]<std::__1::_ClassicAlgPolicy, cSerCtiOut::FromFragment*, std::__1::__less<void, void>&>(cSerCtiOut::FromFragment*, cSerCtiOut::FromFragment*, std::__1::__less<void, void>&)`

- **符号原名**：`__ZNSt3__131__partition_with_equals_on_leftB8ue170006INS_17_ClassicAlgPolicyEPN10cSerCtiOut12FromFragmentERNS_6__lessIvvEEEET0_S8_S8_T1_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：91 行

```asm
0000000000073068	sub	sp, sp, #0x140
000000000007306c	stp	x22, x21, [sp, #0x110]
0000000000073070	stp	x20, x19, [sp, #0x120]
0000000000073074	stp	x29, x30, [sp, #0x130]
0000000000073078	add	x29, sp, #0x130
000000000007307c	mov	x20, x1
0000000000073080	mov	x19, x0
0000000000073084	stp	x1, x0, [x29, #-0x30]
0000000000073088	mov	x0, sp
000000000007308c	mov	x1, x19
0000000000073090	bl	__ZN10cSerCtiOut12FromFragmentC2ERKS0_
0000000000073094	sub	x1, x20, #0x100
0000000000073098	mov	x0, sp
000000000007309c	bl	__ZNK10cSerCtiOut12FromFragmentltERKS0_
00000000000730a0	tbz	w0, #0x0, 0x730c4
00000000000730a4	mov	x21, x19
00000000000730a8	add	x21, x21, #0x100
00000000000730ac	stur	x21, [x29, #-0x28]
00000000000730b0	mov	x0, sp
00000000000730b4	mov	x1, x21
00000000000730b8	bl	__ZNK10cSerCtiOut12FromFragmentltERKS0_
00000000000730bc	tbz	w0, #0x0, 0x730a8
00000000000730c0	b	0x730ec
00000000000730c4	add	x8, x19, #0x100
00000000000730c8	mov	x21, x8
00000000000730cc	stur	x8, [x29, #-0x28]
00000000000730d0	cmp	x8, x20
00000000000730d4	b.hs	0x730ec
00000000000730d8	mov	x0, sp
00000000000730dc	mov	x1, x21
00000000000730e0	bl	__ZNK10cSerCtiOut12FromFragmentltERKS0_
00000000000730e4	add	x8, x21, #0x100
00000000000730e8	cbz	w0, 0x730c8
00000000000730ec	cmp	x21, x20
00000000000730f0	b.hs	0x7310c
00000000000730f4	sub	x20, x20, #0x100
00000000000730f8	stur	x20, [x29, #-0x30]
00000000000730fc	mov	x0, sp
0000000000073100	mov	x1, x20
0000000000073104	bl	__ZNK10cSerCtiOut12FromFragmentltERKS0_
0000000000073108	tbnz	w0, #0x0, 0x730f4
000000000007310c	cmp	x21, x20
0000000000073110	b.hs	0x7315c
0000000000073114	sub	x0, x29, #0x28
0000000000073118	sub	x1, x29, #0x30
000000000007311c	bl	__ZNSt3__18_IterOpsINS_17_ClassicAlgPolicyEE9iter_swapB8ue170006IRPN10cSerCtiOut12FromFragmentES7_EEvOT_OT0_
0000000000073120	ldur	x8, [x29, #-0x28]
0000000000073124	add	x1, x8, #0x100
0000000000073128	stur	x1, [x29, #-0x28]
000000000007312c	mov	x0, sp
0000000000073130	bl	__ZNK10cSerCtiOut12FromFragmentltERKS0_
0000000000073134	cbz	w0, 0x73120
0000000000073138	ldur	x8, [x29, #-0x30]
000000000007313c	sub	x1, x8, #0x100
0000000000073140	stur	x1, [x29, #-0x30]
0000000000073144	mov	x0, sp
0000000000073148	bl	__ZNK10cSerCtiOut12FromFragmentltERKS0_
000000000007314c	tbnz	w0, #0x0, 0x73138
0000000000073150	ldp	x8, x21, [x29, #-0x30]
0000000000073154	cmp	x21, x8
0000000000073158	b.lo	0x73114
000000000007315c	sub	x20, x21, #0x100
0000000000073160	cmp	x20, x19
0000000000073164	b.eq	0x73174
0000000000073168	mov	x0, x19
000000000007316c	mov	x1, x20
0000000000073170	bl	__ZN10cSerCtiOut12FromFragmentaSERKS0_
0000000000073174	mov	x1, sp
0000000000073178	mov	x0, x20
000000000007317c	bl	__ZN10cSerCtiOut12FromFragmentaSERKS0_
0000000000073180	ldur	x19, [x29, #-0x28]
0000000000073184	mov	x0, sp
0000000000073188	bl	__ZN10cSerCtiOut12FromFragmentD2Ev
000000000007318c	mov	x0, x19
0000000000073190	ldp	x29, x30, [sp, #0x130]
0000000000073194	ldp	x20, x19, [sp, #0x120]
0000000000073198	ldp	x22, x21, [sp, #0x110]
000000000007319c	add	sp, sp, #0x140
00000000000731a0	ret
00000000000731a4	b	0x731c0
00000000000731a8	b	0x731c0
00000000000731ac	b	0x731c0
00000000000731b0	b	0x731c0
00000000000731b4	b	0x731c0
00000000000731b8	b	0x731c0
00000000000731bc	b	0x731c0
00000000000731c0	mov	x19, x0
00000000000731c4	mov	x0, sp
00000000000731c8	bl	__ZN10cSerCtiOut12FromFragmentD2Ev
00000000000731cc	mov	x0, x19
00000000000731d0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cSerCtiOut::MI_Struct_to_Intermed_Fragments(ccMoleculeOrReaction const&)`

- **符号原名**：`__ZN10cSerCtiOut31MI_Struct_to_Intermed_FragmentsERK20ccMoleculeOrReaction`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：88 行

```asm
000000000005c3b8	sub	sp, sp, #0xa0
000000000005c3bc	stp	x26, x25, [sp, #0x50]
000000000005c3c0	stp	x24, x23, [sp, #0x60]
000000000005c3c4	stp	x22, x21, [sp, #0x70]
000000000005c3c8	stp	x20, x19, [sp, #0x80]
000000000005c3cc	stp	x29, x30, [sp, #0x90]
000000000005c3d0	add	x29, sp, #0x90
000000000005c3d4	mov	x19, x0
000000000005c3d8	movi.2d	v0, #0000000000000000
000000000005c3dc	str	d0, [x0, #0x280]
000000000005c3e0	add	x0, x0, #0x290
000000000005c3e4	bl	__Z13DeleteAndNullINSt3__16vectorI15ccComponentAtomNS0_9allocatorIS2_EEEEEvRPT_
000000000005c3e8	add	x0, x19, #0x298
000000000005c3ec	bl	__Z13DeleteAndNullINSt3__16vectorI15ccComponentAtomNS0_9allocatorIS2_EEEEEvRPT_
000000000005c3f0	add	x0, x19, #0x2a0
000000000005c3f4	bl	__Z13DeleteAndNullINSt3__16vectorI15ccComponentAtomNS0_9allocatorIS2_EEEEEvRPT_
000000000005c3f8	ldr	x23, [x19, #0x2a8]
000000000005c3fc	ldr	x8, [x19, #0x2b0]
000000000005c400	cmp	x23, x8
000000000005c404	b.eq	0x5c4d8
000000000005c408	mov	w20, #0x0
000000000005c40c	add	x21, x19, #0x38
000000000005c410	adrp	x24, 2401 ; 0x9bd000
000000000005c414	add	x24, x24, #0x818
000000000005c418	add	x25, x24, #0x10
000000000005c41c	ldp	x9, x8, [x19, #0x38]
000000000005c420	sub	x8, x8, x9
000000000005c424	ldp	x10, x9, [x23]
000000000005c428	sub	x9, x9, x10
000000000005c42c	asr	x9, x9, #8
000000000005c430	add	x1, x9, x8, asr #5
000000000005c434	mov	x0, x21
000000000005c438	bl	__ZNSt3__16vectorI17ccVecWithBitCountNS_9allocatorIS1_EEE7reserveEm
000000000005c43c	ldp	x22, x8, [x23]
000000000005c440	cmp	x22, x8
000000000005c444	b.eq	0x5c4c8
000000000005c448	ldr	x9, [x22]
000000000005c44c	ldr	x9, [x9, #0x8]
000000000005c450	cbz	x9, 0x5c4c0
000000000005c454	mov	x0, sp
000000000005c458	bl	__ZN14ccStreamPackerC1Ev
000000000005c45c	mov	x3, sp
000000000005c460	mov	x0, x19
000000000005c464	mov	x1, x22
000000000005c468	mov	x2, x20
000000000005c46c	bl	__ZN10cSerCtiOut17MI_EncodeFragmentERKNS_12FromFragmentEiR14ccStreamPacker
000000000005c470	mov	x0, sp
000000000005c474	bl	__ZN14ccStreamPacker11DoneWritingEv
000000000005c478	ldp	x9, x8, [x19, #0x38]
000000000005c47c	sub	x8, x8, x9
000000000005c480	asr	x8, x8, #5
000000000005c484	add	x1, x8, #0x1
000000000005c488	mov	x0, x21
000000000005c48c	bl	__ZNSt3__16vectorI17ccVecWithBitCountNS_9allocatorIS1_EEE6resizeEm
000000000005c490	ldr	x8, [x19, #0x40]
000000000005c494	sub	x1, x8, #0x20
000000000005c498	mov	x0, sp
000000000005c49c	mov	w2, #0x1
000000000005c4a0	bl	__ZNK14ccStreamPacker24DataAsVectorWithBitCountER17ccVecWithBitCount17TransferOwnership
000000000005c4a4	str	x25, [sp]
000000000005c4a8	ldr	x0, [sp, #0x20]
000000000005c4ac	cbz	x0, 0x5c4b8
000000000005c4b0	str	x0, [sp, #0x28]
000000000005c4b4	bl	0x889280 ; symbol stub for: __ZdlPv
000000000005c4b8	add	w20, w20, #0x1
000000000005c4bc	ldr	x8, [x23, #0x8]
000000000005c4c0	add	x22, x22, #0x100
000000000005c4c4	b	0x5c440
000000000005c4c8	add	x23, x23, #0x18
000000000005c4cc	ldr	x8, [x19, #0x2b0]
000000000005c4d0	cmp	x23, x8
000000000005c4d4	b.ne	0x5c41c
000000000005c4d8	ldp	x29, x30, [sp, #0x90]
000000000005c4dc	ldp	x20, x19, [sp, #0x80]
000000000005c4e0	ldp	x22, x21, [sp, #0x70]
000000000005c4e4	ldp	x24, x23, [sp, #0x60]
000000000005c4e8	ldp	x26, x25, [sp, #0x50]
000000000005c4ec	add	sp, sp, #0xa0
000000000005c4f0	ret
000000000005c4f4	mov	x19, x0
000000000005c4f8	add	x8, x24, #0x10
000000000005c4fc	str	x8, [sp]
000000000005c500	ldr	x0, [sp, #0x20]
000000000005c504	cbz	x0, 0x5c510
000000000005c508	str	x0, [sp, #0x28]
000000000005c50c	bl	0x889280 ; symbol stub for: __ZdlPv
000000000005c510	mov	x0, x19
000000000005c514	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cSerCtiOut::MI_Struct_to_Intermed(ccMoleculeOrReaction const&, ccErr**)`

- **符号原名**：`__ZN10cSerCtiOut21MI_Struct_to_IntermedERK20ccMoleculeOrReactionPP5ccErr`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：79 行

```asm
000000000005ba64	stp	d11, d10, [sp, #-0x60]!
000000000005ba68	stp	d9, d8, [sp, #0x10]
000000000005ba6c	stp	x24, x23, [sp, #0x20]
000000000005ba70	stp	x22, x21, [sp, #0x30]
000000000005ba74	stp	x20, x19, [sp, #0x40]
000000000005ba78	stp	x29, x30, [sp, #0x50]
000000000005ba7c	add	x29, sp, #0x50
000000000005ba80	mov	x19, x1
000000000005ba84	mov	x20, x0
000000000005ba88	bl	__ZN10cSerCtiOut20MI_GenerateFragmentsERK20ccMoleculeOrReaction
000000000005ba8c	ldr	x22, [x20, #0x2a8]
000000000005ba90	ldr	x8, [x20, #0x2b0]
000000000005ba94	cmp	x22, x8
000000000005ba98	b.eq	0x5bb3c
000000000005ba9c	movi	d9, #0000000000000000
000000000005baa0	movi	d8, #0000000000000000
000000000005baa4	ldp	x10, x9, [x22]
000000000005baa8	cmp	x10, x9
000000000005baac	b.eq	0x5bb2c
000000000005bab0	add	x23, x10, #0xc0
000000000005bab4	ldur	w8, [x23, #-0x8]
000000000005bab8	cmn	w8, #0x1
000000000005babc	b.ne	0x5bb18
000000000005bac0	ldrb	w8, [x20, #0x9]
000000000005bac4	fmov	d10, #1.00000000
000000000005bac8	cbz	w8, 0x5bad8
000000000005bacc	ldrb	w8, [x20, #0x12]
000000000005bad0	tbnz	w8, #0x3, 0x5bad8
000000000005bad4	ldr	d10, [x23]
000000000005bad8	ldur	w21, [x23, #-0x64]
000000000005badc	tbz	w21, #0x1f, 0x5baf0
000000000005bae0	sub	x0, x23, #0xb8
000000000005bae4	bl	__ZNK5ccSet14CountTotalBitsEv
000000000005bae8	mov	x21, x0
000000000005baec	stur	w0, [x23, #-0x64]
000000000005baf0	ldur	w0, [x23, #-0xc]
000000000005baf4	tbz	w0, #0x1f, 0x5bb04
000000000005baf8	sub	x0, x23, #0x60
000000000005bafc	bl	__ZNK5ccSet14CountTotalBitsEv
000000000005bb00	stur	w0, [x23, #-0xc]
000000000005bb04	scvtf	d0, w21
000000000005bb08	fmadd	d9, d0, d10, d9
000000000005bb0c	scvtf	d0, w0
000000000005bb10	fmadd	d8, d0, d10, d8
000000000005bb14	ldr	x9, [x22, #0x8]
000000000005bb18	add	x8, x23, #0x40
000000000005bb1c	add	x23, x23, #0x100
000000000005bb20	cmp	x8, x9
000000000005bb24	b.ne	0x5bab4
000000000005bb28	ldr	x8, [x20, #0x2b0]
000000000005bb2c	add	x22, x22, #0x18
000000000005bb30	cmp	x22, x8
000000000005bb34	b.ne	0x5baa4
000000000005bb38	b	0x5bb44
000000000005bb3c	movi	d8, #0000000000000000
000000000005bb40	movi	d9, #0000000000000000
000000000005bb44	fmov	d0, #0.50000000
000000000005bb48	fadd	d1, d9, d0
000000000005bb4c	fcvtzs	w8, d1
000000000005bb50	str	w8, [x20, #0x188]
000000000005bb54	fadd	d0, d8, d0
000000000005bb58	fcvtzs	w8, d0
000000000005bb5c	str	w8, [x20, #0x18c]
000000000005bb60	mov	x0, x20
000000000005bb64	mov	x1, x19
000000000005bb68	bl	__ZNK10cSerCtiOut17MI_Write_LeadGlobERK20ccMoleculeOrReaction
000000000005bb6c	mov	x0, x20
000000000005bb70	bl	__ZN10cSerCtiOut31MI_Struct_to_Intermed_FragmentsERK20ccMoleculeOrReaction
000000000005bb74	mov	x0, x20
000000000005bb78	mov	x1, x19
000000000005bb7c	bl	__ZN10cSerCtiOut18MI_Write_TrailGlobERK20ccMoleculeOrReaction
000000000005bb80	mov	w0, #0x1
000000000005bb84	ldp	x29, x30, [sp, #0x50]
000000000005bb88	ldp	x20, x19, [sp, #0x40]
000000000005bb8c	ldp	x22, x21, [sp, #0x30]
000000000005bb90	ldp	x24, x23, [sp, #0x20]
000000000005bb94	ldp	d9, d8, [sp, #0x10]
000000000005bb98	ldp	d11, d10, [sp], #0x60
000000000005bb9c	ret
```

### `cSerCtiOut::MI_WriteCoordinates(cSerCtiOut::FromMol const&, ccPathThroughStructure const&, int, ccStreamPacker&)`

- **符号原名**：`__ZN10cSerCtiOut19MI_WriteCoordinatesERKNS_7FromMolERK22ccPathThroughStructureiR14ccStreamPacker`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：79 行

```asm
0000000000063814	sub	sp, sp, #0x60
0000000000063818	stp	x26, x25, [sp, #0x10]
000000000006381c	stp	x24, x23, [sp, #0x20]
0000000000063820	stp	x22, x21, [sp, #0x30]
0000000000063824	stp	x20, x19, [sp, #0x40]
0000000000063828	stp	x29, x30, [sp, #0x50]
000000000006382c	add	x29, sp, #0x50
0000000000063830	mov	x19, x4
0000000000063834	mov	x23, x3
0000000000063838	mov	x20, x2
000000000006383c	mov	x24, x0
0000000000063840	ldr	x21, [x1, #0x8]
0000000000063844	mov	x0, x21
0000000000063848	mov	w1, #0x20
000000000006384c	mov	w2, #0x10
0000000000063850	mov	w3, #0x0
0000000000063854	mov	x4, #0x0
0000000000063858	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
000000000006385c	bl	__ZNK5ccAdj15HasZCoordinatesEv
0000000000063860	ldrb	w8, [x24, #0x9]
0000000000063864	cbnz	w8, 0x63934
0000000000063868	mov	x22, x0
000000000006386c	ldrb	w8, [x24, #0x8]
0000000000063870	cmp	w8, #0x0
0000000000063874	cset	w8, ne
0000000000063878	orr	w24, w8, w0
000000000006387c	mov	x0, x19
0000000000063880	mov	x1, x22
0000000000063884	bl	__ZN14ccStreamPacker8_BooleanEb
0000000000063888	cmp	w24, #0x1
000000000006388c	b.ne	0x63934
0000000000063890	add	x1, sp, #0x8
0000000000063894	mov	x0, x21
0000000000063898	bl	__Z32ccComputeCoordinateScalingFactorRK20ccMoleculeOrReactionRd
000000000006389c	cmp	w23, #0x1
00000000000638a0	b.lt	0x63934
00000000000638a4	mov	x24, #0x0
00000000000638a8	mov	w8, #0xc
00000000000638ac	umull	x25, w23, w8
00000000000638b0	ldr	x8, [x20, #0x10]
00000000000638b4	add	x8, x8, x24
00000000000638b8	ldr	w1, [x8, #0x8]
00000000000638bc	ldr	x8, [x21]
00000000000638c0	ldr	x8, [x8, #0x198]
00000000000638c4	mov	x0, x21
00000000000638c8	blr	x8
00000000000638cc	mov	x23, x0
00000000000638d0	ldr	d0, [x0, #0x18]
00000000000638d4	ldr	d1, [sp, #0x8]
00000000000638d8	fmul	d0, d0, d1
00000000000638dc	fcvtzs	w2, d0
00000000000638e0	mov	x0, x19
00000000000638e4	mov	w1, #0x20
00000000000638e8	bl	__ZN14ccStreamPacker9Append_32Eij
00000000000638ec	ldr	d0, [x23, #0x20]
00000000000638f0	ldr	d1, [sp, #0x8]
00000000000638f4	fmul	d0, d0, d1
00000000000638f8	fcvtzs	w2, d0
00000000000638fc	mov	x0, x19
0000000000063900	mov	w1, #0x20
0000000000063904	bl	__ZN14ccStreamPacker9Append_32Eij
0000000000063908	cbz	w22, 0x63928
000000000006390c	ldr	d0, [x23, #0x28]
0000000000063910	ldr	d1, [sp, #0x8]
0000000000063914	fmul	d0, d0, d1
0000000000063918	fcvtzs	w2, d0
000000000006391c	mov	x0, x19
0000000000063920	mov	w1, #0x20
0000000000063924	bl	__ZN14ccStreamPacker9Append_32Eij
0000000000063928	add	x24, x24, #0xc
000000000006392c	cmp	x25, x24
0000000000063930	b.ne	0x638b0
0000000000063934	ldp	x29, x30, [sp, #0x50]
0000000000063938	ldp	x20, x19, [sp, #0x40]
000000000006393c	ldp	x22, x21, [sp, #0x30]
0000000000063940	ldp	x24, x23, [sp, #0x20]
0000000000063944	ldp	x26, x25, [sp, #0x10]
0000000000063948	add	sp, sp, #0x60
000000000006394c	ret
```

### `cSerCtiOut::FromUnit* std::__1::__partial_sort_impl[abi:ue170006]<std::__1::_ClassicAlgPolicy, std::__1::__less<void, void>&, cSerCtiOut::FromUnit*, cSerCtiOut::FromUnit*>(cSerCtiOut::FromUnit*, cSerCtiOut::FromUnit*, cSerCtiOut::FromUnit*, std::__1::__less<void, void>&)`

- **符号原名**：`__ZNSt3__119__partial_sort_implB8ue170006INS_17_ClassicAlgPolicyERNS_6__lessIvvEEPN10cSerCtiOut8FromUnitES7_EET1_S8_S8_T2_OT0_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：79 行

```asm
00000000000772f0	sub	sp, sp, #0x70
00000000000772f4	stp	x26, x25, [sp, #0x20]
00000000000772f8	stp	x24, x23, [sp, #0x30]
00000000000772fc	stp	x22, x21, [sp, #0x40]
0000000000077300	stp	x20, x19, [sp, #0x50]
0000000000077304	stp	x29, x30, [sp, #0x60]
0000000000077308	add	x29, sp, #0x60
000000000007730c	mov	x21, x2
0000000000077310	str	x0, [sp, #0x10]
0000000000077314	cmp	x0, x1
0000000000077318	b.eq	0x7740c
000000000007731c	mov	x19, x3
0000000000077320	mov	x20, x1
0000000000077324	mov	x22, x0
0000000000077328	sub	x25, x1, x0
000000000007732c	asr	x23, x25, #5
0000000000077330	cmp	x25, #0x21
0000000000077334	b.lt	0x77368
0000000000077338	sub	x8, x23, #0x2
000000000007733c	lsr	x8, x8, #1
0000000000077340	add	x26, x8, #0x1
0000000000077344	add	x24, x22, x8, lsl #5
0000000000077348	mov	x0, x22
000000000007734c	mov	x1, x19
0000000000077350	mov	x2, x23
0000000000077354	mov	x3, x24
0000000000077358	bl	__ZNSt3__111__sift_downB8ue170006INS_17_ClassicAlgPolicyERNS_6__lessIvvEEPN10cSerCtiOut8FromUnitEEEvT1_OT0_NS_15iterator_traitsIS8_E15difference_typeES8_
000000000007735c	sub	x24, x24, #0x20
0000000000077360	sub	x26, x26, #0x1
0000000000077364	cbnz	x26, 0x77348
0000000000077368	str	x20, [sp, #0x8]
000000000007736c	cmp	x20, x21
0000000000077370	b.eq	0x773d0
0000000000077374	mov	x8, x20
0000000000077378	ldr	x9, [sp, #0x10]
000000000007737c	ldp	x0, x1, [x8]
0000000000077380	ldp	x2, x3, [x9]
0000000000077384	add	x4, sp, #0x18
0000000000077388	bl	__ZNSt3__125__lexicographical_compareB8ue170006IRNS_6__lessIvvEENS_11__wrap_iterIPKNS_6vectorIN10cSerCtiOut12FromFragmentENS_9allocatorIS7_EEEEEESD_EEbT0_SE_T1_SF_T_
000000000007738c	cbz	w0, 0x773b0
0000000000077390	add	x0, sp, #0x8
0000000000077394	add	x1, sp, #0x10
0000000000077398	bl	__ZNSt3__18_IterOpsINS_17_ClassicAlgPolicyEE9iter_swapB8ue170006IRPN10cSerCtiOut8FromUnitES7_EEvOT_OT0_
000000000007739c	ldr	x0, [sp, #0x10]
00000000000773a0	mov	x1, x19
00000000000773a4	mov	x2, x23
00000000000773a8	mov	x3, x0
00000000000773ac	bl	__ZNSt3__111__sift_downB8ue170006INS_17_ClassicAlgPolicyERNS_6__lessIvvEEPN10cSerCtiOut8FromUnitEEEvT1_OT0_NS_15iterator_traitsIS8_E15difference_typeES8_
00000000000773b0	ldr	x8, [sp, #0x8]
00000000000773b4	add	x8, x8, #0x20
00000000000773b8	str	x8, [sp, #0x8]
00000000000773bc	cmp	x8, x21
00000000000773c0	b.ne	0x77378
00000000000773c4	ldr	x22, [sp, #0x10]
00000000000773c8	sub	x25, x20, x22
00000000000773cc	b	0x773d4
00000000000773d0	mov	x21, x20
00000000000773d4	cmp	x25, #0x21
00000000000773d8	b.lt	0x7740c
00000000000773dc	lsr	x21, x25, #5
00000000000773e0	mov	x0, x22
00000000000773e4	mov	x1, x20
00000000000773e8	mov	x2, x19
00000000000773ec	mov	x3, x21
00000000000773f0	bl	__ZNSt3__110__pop_heapB8ue170006INS_17_ClassicAlgPolicyENS_6__lessIvvEEPN10cSerCtiOut8FromUnitEEEvT1_S7_RT0_NS_15iterator_traitsIS7_E15difference_typeE
00000000000773f4	sub	x20, x20, #0x20
00000000000773f8	sub	x8, x21, #0x1
00000000000773fc	cmp	x21, #0x2
0000000000077400	mov	x21, x8
0000000000077404	b.hi	0x773e0
0000000000077408	ldr	x21, [sp, #0x8]
000000000007740c	mov	x0, x21
0000000000077410	ldp	x29, x30, [sp, #0x60]
0000000000077414	ldp	x20, x19, [sp, #0x50]
0000000000077418	ldp	x22, x21, [sp, #0x40]
000000000007741c	ldp	x24, x23, [sp, #0x30]
0000000000077420	ldp	x26, x25, [sp, #0x20]
0000000000077424	add	sp, sp, #0x70
0000000000077428	ret
```

### `cSerCtiOut::FromFragment::operator=(cSerCtiOut::FromFragment const&)`

- **符号原名**：`__ZN10cSerCtiOut12FromFragmentaSERKS0_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：72 行

```asm
0000000000073520	stp	x22, x21, [sp, #-0x30]!
0000000000073524	stp	x20, x19, [sp, #0x10]
0000000000073528	stp	x29, x30, [sp, #0x20]
000000000007352c	add	x29, sp, #0x20
0000000000073530	mov	x20, x1
0000000000073534	mov	x19, x0
0000000000073538	ldr	x8, [x1], #0x8
000000000007353c	str	x8, [x0], #0x8
0000000000073540	bl	__ZN5ccSetaSERKS_
0000000000073544	add	x1, x20, #0x60
0000000000073548	add	x0, x19, #0x60
000000000007354c	bl	__ZN5ccSetaSERKS_
0000000000073550	ldr	d0, [x20, #0xb8]
0000000000073554	str	d0, [x19, #0xb8]
0000000000073558	ldr	d0, [x20, #0xc0]
000000000007355c	str	d0, [x19, #0xc0]
0000000000073560	cmp	x19, x20
0000000000073564	b.eq	0x73578
0000000000073568	add	x0, x19, #0xc8
000000000007356c	ldp	x1, x2, [x20, #0xc8]
0000000000073570	sub	x3, x2, x1
0000000000073574	bl	__ZNSt3__16vectorIhNS_9allocatorIhEEE18__assign_with_sizeB8ue170006IPhS5_EEvT_T0_l
0000000000073578	ldr	w8, [x20, #0xe0]
000000000007357c	str	w8, [x19, #0xe0]
0000000000073580	add	x0, x19, #0xe8
0000000000073584	bl	__Z13DeleteAndNullINSt3__13mapINS0_12basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEiNS0_4lessIS7_EENS5_INS0_4pairIKS7_iEEEEEEEvRPT_
0000000000073588	ldr	x22, [x20, #0xe8]
000000000007358c	cbz	x22, 0x735a8
0000000000073590	mov	w0, #0x18
0000000000073594	bl	0x889298 ; symbol stub for: __Znwm
0000000000073598	mov	x21, x0
000000000007359c	mov	x1, x22
00000000000735a0	bl	__ZNSt3__13mapINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEiNS_4lessIS6_EENS4_INS_4pairIKS6_iEEEEEC2B8ue170006ERKSD_
00000000000735a4	b	0x735ac
00000000000735a8	mov	x21, #0x0
00000000000735ac	str	x21, [x19, #0xe8]
00000000000735b0	add	x0, x19, #0xf0
00000000000735b4	bl	__Z13DeleteAndNullINSt3__13mapINS0_12basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEiNS0_4lessIS7_EENS5_INS0_4pairIKS7_iEEEEEEEvRPT_
00000000000735b8	ldr	x22, [x20, #0xf0]
00000000000735bc	cbz	x22, 0x735d8
00000000000735c0	mov	w0, #0x18
00000000000735c4	bl	0x889298 ; symbol stub for: __Znwm
00000000000735c8	mov	x21, x0
00000000000735cc	mov	x1, x22
00000000000735d0	bl	__ZNSt3__13mapINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEiNS_4lessIS6_EENS4_INS_4pairIKS6_iEEEEEC2B8ue170006ERKSD_
00000000000735d4	b	0x735dc
00000000000735d8	mov	x21, #0x0
00000000000735dc	str	x21, [x19, #0xf0]
00000000000735e0	add	x0, x19, #0xf8
00000000000735e4	bl	__Z13DeleteAndNullINSt3__13mapI20ccEnhancedStereoTypeNS1_IiiNS0_4lessIiEENS0_9allocatorINS0_4pairIKiiEEEEEENS3_IS2_EENS5_INS6_IKS2_SA_EEEEEEEvRPT_
00000000000735e8	ldr	x20, [x20, #0xf8]
00000000000735ec	cbz	x20, 0x73608
00000000000735f0	mov	w0, #0x18
00000000000735f4	bl	0x889298 ; symbol stub for: __Znwm
00000000000735f8	mov	x21, x0
00000000000735fc	mov	x1, x20
0000000000073600	bl	__ZNSt3__13mapI20ccEnhancedStereoTypeNS0_IiiNS_4lessIiEENS_9allocatorINS_4pairIKiiEEEEEENS2_IS1_EENS4_INS5_IKS1_S9_EEEEEC2B8ue170006ERKSE_
0000000000073604	b	0x7360c
0000000000073608	mov	x21, #0x0
000000000007360c	str	x21, [x19, #0xf8]
0000000000073610	mov	x0, x19
0000000000073614	ldp	x29, x30, [sp, #0x20]
0000000000073618	ldp	x20, x19, [sp, #0x10]
000000000007361c	ldp	x22, x21, [sp], #0x30
0000000000073620	ret
0000000000073624	b	0x7362c
0000000000073628	b	0x7362c
000000000007362c	mov	x19, x0
0000000000073630	mov	x0, x21
0000000000073634	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000073638	mov	x0, x19
000000000007363c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cSerCtiOut::MI_WriteRGroup(ccStreamPacker&, ccRGroup const&)`

- **符号原名**：`__ZN10cSerCtiOut14MI_WriteRGroupER14ccStreamPackerRK8ccRGroup`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：64 行

```asm
000000000006c9c8	stp	x26, x25, [sp, #-0x50]!
000000000006c9cc	stp	x24, x23, [sp, #0x10]
000000000006c9d0	stp	x22, x21, [sp, #0x20]
000000000006c9d4	stp	x20, x19, [sp, #0x30]
000000000006c9d8	stp	x29, x30, [sp, #0x40]
000000000006c9dc	add	x29, sp, #0x40
000000000006c9e0	mov	x19, x2
000000000006c9e4	mov	x20, x1
000000000006c9e8	mov	x21, x0
000000000006c9ec	ldr	w1, [x2]
000000000006c9f0	mov	x0, x20
000000000006c9f4	mov	w2, #0x3
000000000006c9f8	mov	w3, #0x1
000000000006c9fc	bl	__ZN14ccStreamPacker10_CompactlyEjji
000000000006ca00	ldp	x9, x8, [x19, #0x8]
000000000006ca04	sub	x8, x8, x9
000000000006ca08	asr	x8, x8, #3
000000000006ca0c	mov	x9, #0xfafb
000000000006ca10	movk	x9, #0xfafa, lsl #16
000000000006ca14	movk	x9, #0xfafa, lsl #32
000000000006ca18	movk	x9, #0xfafa, lsl #48
000000000006ca1c	mul	x22, x8, x9
000000000006ca20	mov	x0, x20
000000000006ca24	mov	x1, x22
000000000006ca28	mov	w2, #0xf
000000000006ca2c	mov	w3, #0x3
000000000006ca30	bl	__ZN14ccStreamPacker10_CompactlyEjji
000000000006ca34	cmp	w22, #0x1
000000000006ca38	b.lt	0x6cab0
000000000006ca3c	mov	x23, #0x0
000000000006ca40	and	x24, x22, #0xffffffff
000000000006ca44	mov	w25, #0xfafb
000000000006ca48	movk	w25, #0xfafa, lsl #16
000000000006ca4c	mov	w26, #0x198
000000000006ca50	ldp	x9, x8, [x19, #0x8]
000000000006ca54	sub	x8, x8, x9
000000000006ca58	lsr	x8, x8, #3
000000000006ca5c	mul	w8, w8, w25
000000000006ca60	cmp	x23, w8, sxtw
000000000006ca64	b.ge	0x6ca74
000000000006ca68	ldr	x8, [x19, #0x20]
000000000006ca6c	ldr	w1, [x8, x23, lsl #2]
000000000006ca70	b	0x6ca78
000000000006ca74	mov	w1, #-0x1
000000000006ca78	mov	x0, x20
000000000006ca7c	mov	x2, x22
000000000006ca80	mov	w3, #0x3
000000000006ca84	bl	__ZN14ccStreamPacker10_CompactlyEjji
000000000006ca88	ldr	x8, [x19, #0x8]
000000000006ca8c	madd	x3, x23, x26, x8
000000000006ca90	mov	x0, x21
000000000006ca94	mov	x1, x20
000000000006ca98	mov	x2, #0x0
000000000006ca9c	mov	x4, #0x0
000000000006caa0	bl	__ZN10cSerCtiOut17MI_WriteSuperatomER14ccStreamPackerPK10ccMoleculeRK11ccSuperatomP22ccPathThroughStructure
000000000006caa4	add	x23, x23, #0x1
000000000006caa8	cmp	x23, x24
000000000006caac	b.ne	0x6ca50
000000000006cab0	ldp	x29, x30, [sp, #0x40]
000000000006cab4	ldp	x20, x19, [sp, #0x30]
000000000006cab8	ldp	x22, x21, [sp, #0x20]
000000000006cabc	ldp	x24, x23, [sp, #0x10]
000000000006cac0	ldp	x26, x25, [sp], #0x50
000000000006cac4	ret
```

### `cSerCtiOut::FromFragment* std::__1::__partial_sort_impl[abi:ue170006]<std::__1::_ClassicAlgPolicy, std::__1::__less<void, void>&, cSerCtiOut::FromFragment*, cSerCtiOut::FromFragment*>(cSerCtiOut::FromFragment*, cSerCtiOut::FromFragment*, cSerCtiOut::FromFragment*, std::__1::__less<void, void>&)`

- **符号原名**：`__ZNSt3__119__partial_sort_implB8ue170006INS_17_ClassicAlgPolicyERNS_6__lessIvvEEPN10cSerCtiOut12FromFragmentES7_EET1_S8_S8_T2_OT0_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：64 行

```asm
0000000000073850	sub	sp, sp, #0x60
0000000000073854	stp	x26, x25, [sp, #0x10]
0000000000073858	stp	x24, x23, [sp, #0x20]
000000000007385c	stp	x22, x21, [sp, #0x30]
0000000000073860	stp	x20, x19, [sp, #0x40]
0000000000073864	stp	x29, x30, [sp, #0x50]
0000000000073868	add	x29, sp, #0x50
000000000007386c	mov	x20, x2
0000000000073870	str	x0, [sp, #0x8]
0000000000073874	cmp	x0, x1
0000000000073878	b.eq	0x73930
000000000007387c	mov	x19, x3
0000000000073880	mov	x21, x1
0000000000073884	mov	x23, x0
0000000000073888	sub	x8, x1, x0
000000000007388c	asr	x22, x8, #8
0000000000073890	cmp	x8, #0x101
0000000000073894	b.lt	0x738c8
0000000000073898	sub	x8, x22, #0x2
000000000007389c	lsr	x8, x8, #1
00000000000738a0	add	x25, x8, #0x1
00000000000738a4	add	x24, x23, x8, lsl #8
00000000000738a8	mov	x0, x23
00000000000738ac	mov	x1, x19
00000000000738b0	mov	x2, x22
00000000000738b4	mov	x3, x24
00000000000738b8	bl	__ZNSt3__111__sift_downB8ue170006INS_17_ClassicAlgPolicyERNS_6__lessIvvEEPN10cSerCtiOut12FromFragmentEEEvT1_OT0_NS_15iterator_traitsIS8_E15difference_typeES8_
00000000000738bc	sub	x24, x24, #0x100
00000000000738c0	sub	x25, x25, #0x1
00000000000738c4	cbnz	x25, 0x738a8
00000000000738c8	str	x21, [sp]
00000000000738cc	cmp	x21, x20
00000000000738d0	b.eq	0x7391c
00000000000738d4	mov	x0, x21
00000000000738d8	ldr	x1, [sp, #0x8]
00000000000738dc	bl	__ZNK10cSerCtiOut12FromFragmentltERKS0_
00000000000738e0	cbz	w0, 0x73904
00000000000738e4	mov	x0, sp
00000000000738e8	add	x1, sp, #0x8
00000000000738ec	bl	__ZNSt3__18_IterOpsINS_17_ClassicAlgPolicyEE9iter_swapB8ue170006IRPN10cSerCtiOut12FromFragmentES7_EEvOT_OT0_
00000000000738f0	ldr	x0, [sp, #0x8]
00000000000738f4	mov	x1, x19
00000000000738f8	mov	x2, x22
00000000000738fc	mov	x3, x0
0000000000073900	bl	__ZNSt3__111__sift_downB8ue170006INS_17_ClassicAlgPolicyERNS_6__lessIvvEEPN10cSerCtiOut12FromFragmentEEEvT1_OT0_NS_15iterator_traitsIS8_E15difference_typeES8_
0000000000073904	ldr	x8, [sp]
0000000000073908	add	x0, x8, #0x100
000000000007390c	str	x0, [sp]
0000000000073910	cmp	x0, x20
0000000000073914	b.ne	0x738d8
0000000000073918	ldr	x23, [sp, #0x8]
000000000007391c	mov	x0, x23
0000000000073920	mov	x1, x21
0000000000073924	mov	x2, x19
0000000000073928	bl	__ZNSt3__111__sort_heapB8ue170006INS_17_ClassicAlgPolicyERNS_6__lessIvvEEPN10cSerCtiOut12FromFragmentEEEvT1_S8_OT0_
000000000007392c	ldr	x20, [sp]
0000000000073930	mov	x0, x20
0000000000073934	ldp	x29, x30, [sp, #0x50]
0000000000073938	ldp	x20, x19, [sp, #0x40]
000000000007393c	ldp	x22, x21, [sp, #0x30]
0000000000073940	ldp	x24, x23, [sp, #0x20]
0000000000073944	ldp	x26, x25, [sp, #0x10]
0000000000073948	add	sp, sp, #0x60
000000000007394c	ret
```

### `cSerCtiOut::DumpBitStream(ccStreamPacker const&, char const*)`

- **符号原名**：`__ZN10cSerCtiOut13DumpBitStreamERK14ccStreamPackerPKc`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：63 行

```asm
0000000000067af8	sub	sp, sp, #0x40
0000000000067afc	stp	x20, x19, [sp, #0x20]
0000000000067b00	stp	x29, x30, [sp, #0x30]
0000000000067b04	add	x29, sp, #0x30
0000000000067b08	mov	x2, x1
0000000000067b0c	mov	x19, sp
0000000000067b10	mov	x8, sp
0000000000067b14	mov	w1, #0x0
0000000000067b18	mov	w3, #0x10
0000000000067b1c	mov	w4, #0x1
0000000000067b20	mov	w5, #0x0
0000000000067b24	mov	w6, #0x0
0000000000067b28	bl	__Z24ccBitStreamToText_streamRK14ccStreamPackerbPKcibbb
0000000000067b2c	ldrsb	w8, [sp, #0x17]
0000000000067b30	ldr	x9, [sp]
0000000000067b34	cmp	w8, #0x0
0000000000067b38	csel	x1, x9, x19, lt
0000000000067b3c	adrp	x0, 2446 ; 0x9f5000
0000000000067b40	add	x0, x0, #0x968
0000000000067b44	bl	__ZN8ccOutputlsEPKc
0000000000067b48	mov	x19, x0
0000000000067b4c	ldr	w8, [x0, #0x74]
0000000000067b50	cbnz	w8, 0x67ba8
0000000000067b54	ldr	x8, [x19, #0x78]!
0000000000067b58	ldur	x8, [x8, #-0x18]
0000000000067b5c	add	x0, x19, x8
0000000000067b60	add	x8, sp, #0x18
0000000000067b64	bl	0x888b84 ; symbol stub for: __ZNKSt3__18ios_base6getlocEv
0000000000067b68	adrp	x1, 2365 ; 0x9a4000
0000000000067b6c	ldr	x1, [x1, #0x768] ; literal pool symbol address: __ZNSt3__15ctypeIcE2idE
0000000000067b70	add	x0, sp, #0x18
0000000000067b74	bl	0x888b78 ; symbol stub for: __ZNKSt3__16locale9use_facetERNS0_2idE
0000000000067b78	ldr	x8, [x0]
0000000000067b7c	ldr	x8, [x8, #0x38]
0000000000067b80	mov	w1, #0xa
0000000000067b84	blr	x8
0000000000067b88	mov	x20, x0
0000000000067b8c	add	x0, sp, #0x18
0000000000067b90	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
0000000000067b94	mov	x0, x19
0000000000067b98	mov	x1, x20
0000000000067b9c	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
0000000000067ba0	mov	x0, x19
0000000000067ba4	bl	0x888f08 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5flushEv
0000000000067ba8	ldrsb	w8, [sp, #0x17]
0000000000067bac	tbz	w8, #0x1f, 0x67bb8
0000000000067bb0	ldr	x0, [sp]
0000000000067bb4	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000067bb8	ldp	x29, x30, [sp, #0x30]
0000000000067bbc	ldp	x20, x19, [sp, #0x20]
0000000000067bc0	add	sp, sp, #0x40
0000000000067bc4	ret
0000000000067bc8	mov	x19, x0
0000000000067bcc	add	x0, sp, #0x18
0000000000067bd0	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
0000000000067bd4	b	0x67bdc
0000000000067bd8	mov	x19, x0
0000000000067bdc	ldrsb	w8, [sp, #0x17]
0000000000067be0	tbz	w8, #0x1f, 0x67bec
0000000000067be4	ldr	x0, [sp]
0000000000067be8	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000067bec	mov	x0, x19
0000000000067bf0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cSerCtiOut::FromFragment::FromFragment(cSerCtiOut::FromMol*, ccSet const&, ccSet const&)`

- **符号原名**：`__ZN10cSerCtiOut12FromFragmentC2EPNS_7FromMolERK5ccSetS5_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：61 行

```asm
000000000006f758	stp	x24, x23, [sp, #-0x40]!
000000000006f75c	stp	x22, x21, [sp, #0x10]
000000000006f760	stp	x20, x19, [sp, #0x20]
000000000006f764	stp	x29, x30, [sp, #0x30]
000000000006f768	add	x29, sp, #0x30
000000000006f76c	mov	x23, x3
000000000006f770	mov	x22, x2
000000000006f774	mov	x19, x0
000000000006f778	mov	x21, x0
000000000006f77c	str	x1, [x21], #0x60
000000000006f780	add	x20, x0, #0x8
000000000006f784	mov	x0, x20
000000000006f788	mov	x1, x2
000000000006f78c	bl	__ZN5ccSetC1ERKS_
000000000006f790	mov	x0, x21
000000000006f794	mov	x1, x23
000000000006f798	bl	__ZN5ccSetC1ERKS_
000000000006f79c	movi	d0, #0x000000ffffffff
000000000006f7a0	str	d0, [x19, #0xb8]
000000000006f7a4	ldr	w8, [x22, #0x50]
000000000006f7a8	cmn	w8, #0x1
000000000006f7ac	b.eq	0x6f7f4
000000000006f7b0	ldr	x8, [x19]
000000000006f7b4	ldr	x0, [x8, #0x8]
000000000006f7b8	mov	w1, #0x20
000000000006f7bc	mov	w2, #0x10
000000000006f7c0	mov	w3, #0x0
000000000006f7c4	mov	x4, #0x0
000000000006f7c8	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
000000000006f7cc	mov	x23, x0
000000000006f7d0	mov	x0, x22
000000000006f7d4	mov	w1, #-0x1
000000000006f7d8	bl	__ZNK5ccSet7NextMemEi
000000000006f7dc	mov	x22, x0
000000000006f7e0	mov	x0, x23
000000000006f7e4	bl	__ZNK5ccAdj11GetFragInfoEv
000000000006f7e8	mov	x1, x22
000000000006f7ec	bl	__ZNK10ccFragInfo21GetAtomsStoichiometryEi
000000000006f7f0	b	0x6f7f8
000000000006f7f4	fmov	d0, #1.00000000
000000000006f7f8	str	d0, [x19, #0xc0]
000000000006f7fc	stp	xzr, xzr, [x19, #0xd0]
000000000006f800	str	xzr, [x19, #0xc8]
000000000006f804	str	wzr, [x19, #0xe0]
000000000006f808	stp	xzr, xzr, [x19, #0xf0]
000000000006f80c	str	xzr, [x19, #0xe8]
000000000006f810	mov	x0, x19
000000000006f814	ldp	x29, x30, [sp, #0x30]
000000000006f818	ldp	x20, x19, [sp, #0x20]
000000000006f81c	ldp	x22, x21, [sp, #0x10]
000000000006f820	ldp	x24, x23, [sp], #0x40
000000000006f824	ret
000000000006f828	mov	x19, x0
000000000006f82c	b	0x6f83c
000000000006f830	mov	x19, x0
000000000006f834	mov	x0, x21
000000000006f838	bl	__ZN5ccSetD1Ev
000000000006f83c	mov	x0, x20
000000000006f840	bl	__ZN5ccSetD1Ev
000000000006f844	mov	x0, x19
000000000006f848	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cSerCtiOut::~cSerCtiOut()`

- **符号原名**：`__ZN10cSerCtiOutD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：60 行

```asm
0000000000071158	sub	sp, sp, #0x30
000000000007115c	stp	x20, x19, [sp, #0x10]
0000000000071160	stp	x29, x30, [sp, #0x20]
0000000000071164	add	x29, sp, #0x20
0000000000071168	mov	x19, x0
000000000007116c	adrp	x8, 2380 ; 0x9bd000
0000000000071170	add	x8, x8, #0x548
0000000000071174	str	x8, [x0]
0000000000071178	add	x20, x0, #0x1d8
000000000007117c	mov	x0, x20
0000000000071180	bl	__Z20csEraseMapOfPointersINSt3__13mapIPK10ccMoleculePN10cSerCtiOut7FromMolENS0_4lessIS4_EENS0_9allocatorINS0_4pairIKS4_S7_EEEEEEEvRT_
0000000000071184	add	x0, x19, #0x290
0000000000071188	bl	__Z13DeleteAndNullINSt3__16vectorI15ccComponentAtomNS0_9allocatorIS2_EEEEEvRPT_
000000000007118c	add	x0, x19, #0x298
0000000000071190	bl	__Z13DeleteAndNullINSt3__16vectorI15ccComponentAtomNS0_9allocatorIS2_EEEEEvRPT_
0000000000071194	add	x0, x19, #0x2a0
0000000000071198	bl	__Z13DeleteAndNullINSt3__16vectorI15ccComponentAtomNS0_9allocatorIS2_EEEEEvRPT_
000000000007119c	add	x8, x19, #0x2a8
00000000000711a0	str	x8, [sp, #0x8]
00000000000711a4	add	x0, sp, #0x8
00000000000711a8	bl	__ZNSt3__16vectorINS0_IN10cSerCtiOut12FromFragmentENS_9allocatorIS2_EEEENS3_IS5_EEE16__destroy_vectorclB8ue170006Ev
00000000000711ac	add	x0, x19, #0x268
00000000000711b0	ldr	x1, [x19, #0x270]
00000000000711b4	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEiEENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
00000000000711b8	add	x0, x19, #0x250
00000000000711bc	ldr	x1, [x19, #0x258]
00000000000711c0	bl	__ZNSt3__16__treeINS_12__value_typeI20ccEnhancedStereoTypeNS_3mapIiiNS_4lessIiEENS_9allocatorINS_4pairIKiiEEEEEEEENS_19__map_value_compareIS2_SC_NS4_IS2_EELb1EEENS6_ISC_EEE7destroyEPNS_11__tree_nodeISC_PvEE
00000000000711c4	add	x0, x19, #0x238
00000000000711c8	ldr	x1, [x19, #0x240]
00000000000711cc	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEiEENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
00000000000711d0	ldr	x0, [x19, #0x220]
00000000000711d4	cbz	x0, 0x711e0
00000000000711d8	str	x0, [x19, #0x228]
00000000000711dc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000711e0	add	x0, x19, #0x208
00000000000711e4	ldr	x1, [x19, #0x210]
00000000000711e8	bl	__ZNSt3__16__treeINS_12__value_typeIPK10ccMoleculeNS_6vectorIiNS_9allocatorIiEEEEEENS_19__map_value_compareIS4_S9_NS_4lessIS4_EELb1EEENS6_IS9_EEE7destroyEPNS_11__tree_nodeIS9_PvEE
00000000000711ec	add	x0, x19, #0x1f0
00000000000711f0	ldr	x1, [x19, #0x1f8]
00000000000711f4	bl	__ZNSt3__16__treeINS_12__value_typeIPK10ccMoleculeNS_6vectorIiNS_9allocatorIiEEEEEENS_19__map_value_compareIS4_S9_NS_4lessIS4_EELb1EEENS6_IS9_EEE7destroyEPNS_11__tree_nodeIS9_PvEE
00000000000711f8	ldr	x1, [x19, #0x1e0]
00000000000711fc	mov	x0, x20
0000000000071200	bl	__ZNSt3__16__treeINS_12__value_typeIPK10ccMoleculePN10cSerCtiOut7FromMolEEENS_19__map_value_compareIS4_S8_NS_4lessIS4_EELb1EEENS_9allocatorIS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
0000000000071204	add	x0, x19, #0x1c0
0000000000071208	ldr	x1, [x19, #0x1c8]
000000000007120c	bl	__ZNSt3__16__treeINS_12__value_typeIPK10ccMolecule5ccSetEENS_19__map_value_compareIS4_S6_NS_4lessIS4_EELb1EEENS_9allocatorIS6_EEE7destroyEPNS_11__tree_nodeIS6_PvEE
0000000000071210	add	x0, x19, #0x1a8
0000000000071214	ldr	x1, [x19, #0x1b0]
0000000000071218	bl	__ZNSt3__16__treeINS_12__value_typeIPK10ccMolecule5ccSetEENS_19__map_value_compareIS4_S6_NS_4lessIS4_EELb1EEENS_9allocatorIS6_EEE7destroyEPNS_11__tree_nodeIS6_PvEE
000000000007121c	ldr	x0, [x19, #0x190]
0000000000071220	cbz	x0, 0x7122c
0000000000071224	str	x0, [x19, #0x198]
0000000000071228	bl	0x889280 ; symbol stub for: __ZdlPv
000000000007122c	mov	x0, x19
0000000000071230	bl	__ZN11cSerCtiBaseD2Ev
0000000000071234	ldp	x29, x30, [sp, #0x20]
0000000000071238	ldp	x20, x19, [sp, #0x10]
000000000007123c	add	sp, sp, #0x30
0000000000071240	ret
0000000000071244	bl	___clang_call_terminate
```

### `cSerCtiOut::FromUnit* std::__1::__floyd_sift_down[abi:ue170006]<std::__1::_ClassicAlgPolicy, std::__1::__less<void, void>&, cSerCtiOut::FromUnit*>(cSerCtiOut::FromUnit*, std::__1::__less<void, void>&, std::__1::iterator_traits<cSerCtiOut::FromUnit*>::difference_type)`

- **符号原名**：`__ZNSt3__117__floyd_sift_downB8ue170006INS_17_ClassicAlgPolicyERNS_6__lessIvvEEPN10cSerCtiOut8FromUnitEEET1_S8_OT0_NS_15iterator_traitsIS8_E15difference_typeE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：54 行

```asm
000000000007773c	sub	sp, sp, #0x60
0000000000077740	stp	x26, x25, [sp, #0x10]
0000000000077744	stp	x24, x23, [sp, #0x20]
0000000000077748	stp	x22, x21, [sp, #0x30]
000000000007774c	stp	x20, x19, [sp, #0x40]
0000000000077750	stp	x29, x30, [sp, #0x50]
0000000000077754	add	x29, sp, #0x50
0000000000077758	mov	x19, x2
000000000007775c	mov	x20, x0
0000000000077760	mov	x8, #0x0
0000000000077764	sub	x9, x2, #0x2
0000000000077768	sub	x10, x2, #0x1
000000000007776c	cmp	x9, #0x0
0000000000077770	csel	x9, x10, x9, lt
0000000000077774	asr	x22, x9, #1
0000000000077778	add	x9, x20, x8, lsl #5
000000000007777c	add	x21, x9, #0x20
0000000000077780	lsl	x9, x8, #1
0000000000077784	mov	w23, #0x1
0000000000077788	bfi	x23, x8, #1, #63
000000000007778c	add	x24, x9, #0x2
0000000000077790	cmp	x24, x19
0000000000077794	b.ge	0x777bc
0000000000077798	ldp	x0, x1, [x21]
000000000007779c	mov	x25, x21
00000000000777a0	ldr	x2, [x25, #0x20]!
00000000000777a4	ldr	x3, [x21, #0x28]
00000000000777a8	add	x4, sp, #0x8
00000000000777ac	bl	__ZNSt3__125__lexicographical_compareB8ue170006IRNS_6__lessIvvEENS_11__wrap_iterIPKNS_6vectorIN10cSerCtiOut12FromFragmentENS_9allocatorIS7_EEEEEESD_EEbT0_SE_T1_SF_T_
00000000000777b0	cmp	w0, #0x0
00000000000777b4	csel	x21, x25, x21, ne
00000000000777b8	csel	x23, x24, x23, ne
00000000000777bc	mov	x0, x20
00000000000777c0	bl	__ZNSt3__16vectorINS0_IN10cSerCtiOut12FromFragmentENS_9allocatorIS2_EEEENS3_IS5_EEE13__vdeallocateEv
00000000000777c4	ldp	x8, x9, [x21]
00000000000777c8	stp	x8, x9, [x20]
00000000000777cc	ldr	x8, [x21, #0x10]
00000000000777d0	str	x8, [x20, #0x10]
00000000000777d4	stp	xzr, xzr, [x21, #0x8]
00000000000777d8	str	xzr, [x21]
00000000000777dc	ldr	w8, [x21, #0x18]
00000000000777e0	str	w8, [x20, #0x18]
00000000000777e4	mov	x20, x21
00000000000777e8	mov	x8, x23
00000000000777ec	cmp	x23, x22
00000000000777f0	b.le	0x77778
00000000000777f4	mov	x0, x21
00000000000777f8	ldp	x29, x30, [sp, #0x50]
00000000000777fc	ldp	x20, x19, [sp, #0x40]
0000000000077800	ldp	x22, x21, [sp, #0x30]
0000000000077804	ldp	x24, x23, [sp, #0x20]
0000000000077808	ldp	x26, x25, [sp, #0x10]
000000000007780c	add	sp, sp, #0x60
0000000000077810	ret
```

### `cSerCtiOut::MI_DefineHeaderInfo(ccMoleculeOrReaction const&)`

- **符号原名**：`__ZN10cSerCtiOut19MI_DefineHeaderInfoERK20ccMoleculeOrReaction`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：53 行

```asm
000000000005b6dc	stp	x22, x21, [sp, #-0x30]!
000000000005b6e0	stp	x20, x19, [sp, #0x10]
000000000005b6e4	stp	x29, x30, [sp, #0x20]
000000000005b6e8	add	x29, sp, #0x20
000000000005b6ec	mov	x19, x1
000000000005b6f0	mov	x20, x0
000000000005b6f4	ldrb	w8, [x1, #0x30]
000000000005b6f8	ubfx	w8, w8, #2, #1
000000000005b6fc	strb	w8, [x0, #0x16]
000000000005b700	ldr	x8, [x1]
000000000005b704	ldr	x8, [x8, #0x20]
000000000005b708	mov	x0, x1
000000000005b70c	blr	x8
000000000005b710	strb	w0, [x20, #0x14]
000000000005b714	ldr	x8, [x19]
000000000005b718	ldr	x8, [x8, #0xd0]
000000000005b71c	mov	x0, x19
000000000005b720	mov	x1, #0x0
000000000005b724	blr	x8
000000000005b728	cbz	x0, 0x5b7a0
000000000005b72c	mov	x21, x0
000000000005b730	ldrb	w8, [x20, #0x17]
000000000005b734	cbnz	w8, 0x5b7a0
000000000005b738	ldp	x8, x9, [x21, #0xa8]
000000000005b73c	cmp	x8, x9
000000000005b740	b.ne	0x5b750
000000000005b744	ldp	x8, x9, [x21, #0x90]
000000000005b748	cmp	x8, x9
000000000005b74c	b.eq	0x5b778
000000000005b750	mov	w8, #0x1
000000000005b754	strb	w8, [x20, #0x17]
000000000005b758	ldr	x8, [x19]
000000000005b75c	ldr	x8, [x8, #0xd0]
000000000005b760	mov	x0, x19
000000000005b764	mov	x1, x21
000000000005b768	blr	x8
000000000005b76c	mov	x21, x0
000000000005b770	cbnz	x0, 0x5b730
000000000005b774	b	0x5b7a0
000000000005b778	mov	x0, x21
000000000005b77c	mov	w1, #0x20
000000000005b780	mov	w2, #0x10
000000000005b784	mov	w3, #0x0
000000000005b788	mov	x4, #0x0
000000000005b78c	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
000000000005b790	ldr	w8, [x0, #0xa8]
000000000005b794	cmn	w8, #0x1
000000000005b798	cset	w8, ne
000000000005b79c	b	0x5b754
000000000005b7a0	ldp	x29, x30, [sp, #0x20]
000000000005b7a4	ldp	x20, x19, [sp, #0x10]
000000000005b7a8	ldp	x22, x21, [sp], #0x30
000000000005b7ac	ret
```

