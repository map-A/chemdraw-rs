# 类反汇编规范：`SNParentHydrideFusedRing`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：32

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `SNParentHydrideFusedRing::SNParentHydrideFusedRing(SNNamedObject const*, ccSet const&, molecularBaseType)` | 123 | Complex |
| `SNParentHydrideFusedRing::SNParentHydrideFusedRing(SNNamedObject const*, ccSet const&, molecularBaseType)` | 1 | Trivial/Inline |
| `SNParentHydrideFusedRing::SNParentHydrideFusedRing(SNNamedObject const*, std::__1::vector<std::__1::vector<int, std::__1::allocator<int>>, std::__1::allocator<std::__1::vector<int, std::__1::allocator<int>>>> const&, molecularBaseType)` | 123 | Complex |
| `SNParentHydrideFusedRing::SNParentHydrideFusedRing(SNNamedObject const*, std::__1::vector<std::__1::vector<int, std::__1::allocator<int>>, std::__1::allocator<std::__1::vector<int, std::__1::allocator<int>>>> const&, molecularBaseType)` | 1 | Trivial/Inline |
| `SNParentHydrideFusedRing::GetInteriorAtoms() const` | 136 | Complex |
| `SNParentHydrideFusedRing::GetBaseRingSet(SNHydrideNumberingChoice const*) const` | 44 | Complex |
| `SNParentHydrideFusedRing::GetMaxMembersInHzRow(ccSet const&) const` | 138 | Complex |
| `SNParentHydrideFusedRing::CheckForSpecialNumberingCases() const` | 3382 | Complex |
| `SNParentHydrideFusedRing::GetPossibleChains() const` | 599 | Complex |
| `SNParentHydrideFusedRing::GetName(bool&, bool&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&)` | 4281 | Complex |
| `SNParentHydrideFusedRing::CleanupSecondaryRingSystems()` | 69 | Complex |
| `SNParentHydrideFusedRing::GetTrivialRingFusionName(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, int, int) const` | 101 | Complex |
| `SNParentHydrideFusedRing::GetParentRingSet(ccSet const&, std::__1::vector<std::__1::pair<ccSet, int>, std::__1::allocator<std::__1::pair<ccSet, int>>>&) const` | 789 | Complex |
| `SNParentHydrideFusedRing::FindBestFusionLocants(std::__1::vector<COMPONENT_CANDIDATE*, std::__1::allocator<COMPONENT_CANDIDATE*>> const&, std::__1::vector<BEST_FUSION_LOCANTS, std::__1::allocator<BEST_FUSION_LOCANTS>>&, ccSet const&, std::__1::vector<COMPONENT_CANDIDATE*, std::__1::allocator<COMPONENT_CANDIDATE*>>&, std::__1::vector<ccSet, std::__1::allocator<ccSet>> const&, bool, int)` | 2860 | Complex |
| `SNParentHydrideFusedRing::ConstructName(BEST_FUSION_LOCANTS const&, bool)` | 1140 | Complex |
| `SNParentHydrideFusedRing::FindAllAttachedComponents(int, std::__1::vector<std::__1::vector<COMPONENT_CANDIDATE*, std::__1::allocator<COMPONENT_CANDIDATE*>>, std::__1::allocator<std::__1::vector<COMPONENT_CANDIDATE*, std::__1::allocator<COMPONENT_CANDIDATE*>>>>&, std::__1::vector<COMPONENT_CANDIDATE*, std::__1::allocator<COMPONENT_CANDIDATE*>> const&, std::__1::vector<BEST_FUSION_LOCANTS, std::__1::allocator<BEST_FUSION_LOCANTS>>&)` | 686 | Complex |
| `SNParentHydrideFusedRing::BuildAllLocantsCombinations(std::__1::vector<BEST_FUSION_LOCANTS, std::__1::allocator<BEST_FUSION_LOCANTS>>&, std::__1::vector<std::__1::vector<COMPONENT_CANDIDATE*, std::__1::allocator<COMPONENT_CANDIDATE*>>, std::__1::allocator<std::__1::vector<COMPONENT_CANDIDATE*, std::__1::allocator<COMPONENT_CANDIDATE*>>>>&)` | 2489 | Complex |
| `SNParentHydrideFusedRing::ReplaceBenzoringsWithBenzohets(std::__1::vector<COMPONENT_CANDIDATE*, std::__1::allocator<COMPONENT_CANDIDATE*>> const&, ccSet const&, std::__1::vector<COMPONENT_CANDIDATE*, std::__1::allocator<COMPONENT_CANDIDATE*>>&, COMPONENT_CANDIDATE*) const` | 195 | Complex |
| `SNParentHydrideFusedRing::GetBenzoHeterocycleFusionName(SNNamedObject&, bool)` | 167 | Complex |
| `SNParentHydrideFusedRing::GetHeterocycleFusionName(SNNamedObject&, ccSet const&, bool)` | 762 | Complex |
| `SNParentHydrideFusedRing::FindFusionLocants(COMPONENT_CANDIDATE const&, SNHydrideNumberingChoice const&, COMPONENT_CANDIDATE const&, SNHydrideNumberingChoice const&, int, bool) const` | 1658 | Complex |
| `SNParentHydrideFusedRing::FindSameOrderCompCombinations(std::__1::vector<COMPONENT_CANDIDATE*, std::__1::allocator<COMPONENT_CANDIDATE*>> const&, ccSet const&, std::__1::vector<std::__1::vector<COMPONENT_CANDIDATE*, std::__1::allocator<COMPONENT_CANDIDATE*>>, std::__1::allocator<std::__1::vector<COMPONENT_CANDIDATE*, std::__1::allocator<COMPONENT_CANDIDATE*>>>> const&, std::__1::vector<std::__1::vector<COMPONENT_CANDIDATE*, std::__1::allocator<COMPONENT_CANDIDATE*>>, std::__1::allocator<std::__1::vector<COMPONENT_CANDIDATE*, std::__1::allocator<COMPONENT_CANDIDATE*>>>>&) const` | 687 | Complex |
| `SNParentHydrideFusedRing::GenerateTextForLocants(std::__1::vector<std::__1::pair<std::__1::list<SNLocant, std::__1::allocator<SNLocant>>, std::__1::list<SNLocant, std::__1::allocator<SNLocant>>>, std::__1::allocator<std::__1::pair<std::__1::list<SNLocant, std::__1::allocator<SNLocant>>, std::__1::list<SNLocant, std::__1::allocator<SNLocant>>>>> const&, int, int, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&)` | 398 | Complex |
| `SNParentHydrideFusedRing::UseIndicatedHydrogen() const` | 9 | Medium |
| `SNParentHydrideFusedRing::UseKisMultiplicityPrefix()` | 12 | Medium |
| `SNParentHydrideFusedRing::~SNParentHydrideFusedRing()` | 1 | Trivial/Inline |
| `SNParentHydrideFusedRing::~SNParentHydrideFusedRing()` | 5 | Medium |
| `SNParentHydrideFusedRing::MinimizeUnsaturationLocants() const` | 2 | Trivial/Inline |
| `SNParentHydrideFusedRing::GetFusionAtoms() const` | 2 | Trivial/Inline |
| `SNParentHydrideFusedRing::GetInitialNumberingOrder() const` | 2 | Trivial/Inline |
| `SNParentHydrideFusedRing::IsBenzoHeterocycleNotTrivial() const` | 2 | Trivial/Inline |
| `SNParentHydrideFusedRing::~SNParentHydrideFusedRing()` | 44 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `SNParentHydrideFusedRing::GetName(bool&, bool&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&)`

- **符号原名**：`__ZN24SNParentHydrideFusedRing7GetNameERbS0_RNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEES8_S8_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：4281 行

```asm
000000000056b5f8	stp	x28, x27, [sp, #-0x60]!
000000000056b5fc	stp	x26, x25, [sp, #0x10]
000000000056b600	stp	x24, x23, [sp, #0x20]
000000000056b604	stp	x22, x21, [sp, #0x30]
000000000056b608	stp	x20, x19, [sp, #0x40]
000000000056b60c	stp	x29, x30, [sp, #0x50]
000000000056b610	add	x29, sp, #0x50
000000000056b614	sub	sp, sp, #0x900
000000000056b618	mov	x22, x5
000000000056b61c	mov	x25, x4
000000000056b620	mov	x21, x2
000000000056b624	mov	x27, x1
000000000056b628	mov	x23, x0
000000000056b62c	adrp	x8, 1081 ; 0x9a4000
000000000056b630	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
000000000056b634	ldr	x8, [x8]
000000000056b638	stur	x8, [x29, #-0x68]
000000000056b63c	ldrsb	w8, [x0, #0x1f]
000000000056b640	tbnz	w8, #0x1f, 0x56b64c
000000000056b644	and	x8, x8, #0xff
000000000056b648	b	0x56b650
000000000056b64c	ldr	x8, [x23, #0x10]
000000000056b650	add	x9, x23, #0x8
000000000056b654	str	x9, [sp, #0x60]
000000000056b658	cbnz	x8, 0x56eea8
000000000056b65c	str	x3, [sp, #0x58]
000000000056b660	mov	x0, x23
000000000056b664	bl	__ZN24SNParentHydrideFusedRing27CleanupSecondaryRingSystemsEv
000000000056b668	ldr	x24, [x23, #0x518]
000000000056b66c	mov	x0, x24
000000000056b670	bl	__Z13ccGetRingInfoRK10ccMolecule
000000000056b674	mov	x19, x0
000000000056b678	ldr	x8, [x23]
000000000056b67c	ldr	x8, [x8, #0xe8]
000000000056b680	mov	x0, x23
000000000056b684	blr	x8
000000000056b688	mov	w1, #-0x1
000000000056b68c	bl	__ZNK5ccSet7NextMemEi
000000000056b690	mov	x20, x0
000000000056b694	sub	x8, x29, #0xd0
000000000056b698	mov	x0, x19
000000000056b69c	mov	x1, x20
000000000056b6a0	bl	__ZNK10ccRingInfo15GetRBlocksAtomsEi
000000000056b6a4	add	x8, sp, #0x828
000000000056b6a8	mov	x0, x19
000000000056b6ac	mov	x1, x20
000000000056b6b0	bl	__ZNK10ccRingInfo15GetRBlocksBondsEi
000000000056b6b4	add	x8, sp, #0xa0
000000000056b6b8	str	x19, [sp, #0x50]
000000000056b6bc	mov	x0, x19
000000000056b6c0	bl	__ZNK10ccRingInfo11FusionAtomsEv
000000000056b6c4	add	x8, sp, #0x7d0
000000000056b6c8	add	x0, sp, #0xa0
000000000056b6cc	sub	x1, x29, #0xd0
000000000056b6d0	bl	__ZNK5ccSetanERKS_
000000000056b6d4	add	x0, sp, #0xa0
000000000056b6d8	bl	__ZN5ccSetD1Ev
000000000056b6dc	add	x8, sp, #0xa0
000000000056b6e0	mov	x0, x24
000000000056b6e4	mov	w1, #0x6
000000000056b6e8	mov	w2, #0x0
000000000056b6ec	bl	__ZNK10ccMolecule14GetAtomsOfTypeEib
000000000056b6f0	add	x8, sp, #0x778
000000000056b6f4	sub	x0, x29, #0xd0
000000000056b6f8	add	x1, sp, #0xa0
000000000056b6fc	bl	__ZNK5ccSetmiERKS_
000000000056b700	add	x0, sp, #0xa0
000000000056b704	bl	__ZN5ccSetD1Ev
000000000056b708	add	x0, sp, #0x718
000000000056b70c	mov	w1, #-0x1
000000000056b710	bl	__ZN5ccSetC1Ei
000000000056b714	add	x0, sp, #0x6c0
000000000056b718	mov	w1, #-0x1
000000000056b71c	bl	__ZN5ccSetC1Ei
000000000056b720	add	x0, sp, #0x828
000000000056b724	mov	w1, #-0x1
000000000056b728	bl	__ZNK5ccSet7NextMemEi
000000000056b72c	mov	x1, x0
000000000056b730	str	w1, [sp, #0x774]
000000000056b734	cmn	w1, #0x1
000000000056b738	b.eq	0x56b858
000000000056b73c	ldr	x8, [x24]
000000000056b740	ldr	x8, [x8, #0x1a8]
000000000056b744	mov	x0, x24
000000000056b748	blr	x8
000000000056b74c	ldr	w19, [x0, #0x1c]
000000000056b750	cmp	w19, #0x2
000000000056b754	b.lt	0x56b844
000000000056b758	add	x8, sp, #0x660
000000000056b75c	add	x1, sp, #0x774
000000000056b760	mov	x0, x24
000000000056b764	bl	__Z10ccAlpha_BARK10ccMoleculeRKi
000000000056b768	add	x8, sp, #0xa0
000000000056b76c	sub	x0, x29, #0xd0
000000000056b770	add	x1, sp, #0x660
000000000056b774	bl	__ZNK5ccSetanERKS_
000000000056b778	add	x0, sp, #0x660
000000000056b77c	bl	__ZN5ccSetD1Ev
000000000056b780	add	x8, sp, #0x608
000000000056b784	add	x1, sp, #0xa0
000000000056b788	mov	x0, x24
000000000056b78c	bl	__Z10ccAlpha_ABRK10ccMoleculeRK5ccSet
000000000056b790	add	x8, sp, #0x660
000000000056b794	add	x0, sp, #0x828
000000000056b798	add	x1, sp, #0x608
000000000056b79c	bl	__ZNK5ccSetanERKS_
000000000056b7a0	add	x0, sp, #0x608
000000000056b7a4	bl	__ZN5ccSetD1Ev
000000000056b7a8	ldr	w1, [sp, #0x774]
000000000056b7ac	add	x0, sp, #0x660
000000000056b7b0	mov	w2, #0x0
000000000056b7b4	bl	__ZN5ccSet6SetMemEib
000000000056b7b8	add	x0, sp, #0x660
000000000056b7bc	mov	w1, #-0x1
000000000056b7c0	bl	__ZNK5ccSet7NextMemEi
000000000056b7c4	mov	x20, x0
000000000056b7c8	cmn	w20, #0x1
000000000056b7cc	b.eq	0x56b80c
000000000056b7d0	ldr	x8, [x24]
000000000056b7d4	ldr	x8, [x8, #0x1a8]
000000000056b7d8	mov	x0, x24
000000000056b7dc	mov	x1, x20
000000000056b7e0	blr	x8
000000000056b7e4	ldr	w8, [x0, #0x1c]
000000000056b7e8	cmp	w8, #0x2
000000000056b7ec	b.lt	0x56b7f8
000000000056b7f0	mov	w0, #0x456
000000000056b7f4	bl	__Z16ThrowSNExceptioni
000000000056b7f8	add	x0, sp, #0x660
000000000056b7fc	mov	x1, x20
000000000056b800	bl	__ZNK5ccSet7NextMemEi
000000000056b804	mov	x20, x0
000000000056b808	b	0x56b7c8
000000000056b80c	cmp	w19, #0x3
000000000056b810	b.eq	0x56b824
000000000056b814	cmp	w19, #0x2
000000000056b818	b.ne	0x56b834
000000000056b81c	add	x0, sp, #0x718
000000000056b820	b	0x56b828
000000000056b824	add	x0, sp, #0x6c0
000000000056b828	ldr	w1, [sp, #0x774]
000000000056b82c	mov	w2, #0x1
000000000056b830	bl	__ZN5ccSet6SetMemEib
000000000056b834	add	x0, sp, #0x660
000000000056b838	bl	__ZN5ccSetD1Ev
000000000056b83c	add	x0, sp, #0xa0
000000000056b840	bl	__ZN5ccSetD1Ev
000000000056b844	ldr	w1, [sp, #0x774]
000000000056b848	add	x0, sp, #0x828
000000000056b84c	bl	__ZNK5ccSet7NextMemEi
000000000056b850	mov	x1, x0
000000000056b854	b	0x56b730
000000000056b858	ldr	w8, [sp, #0x710]
000000000056b85c	cmn	w8, #0x1
000000000056b860	b.eq	0x56b86c
000000000056b864	mov	w0, #0x455
000000000056b868	bl	__Z16ThrowSNExceptioni
000000000056b86c	stp	x25, x22, [sp, #0x40]
000000000056b870	str	x21, [sp, #0x28]
000000000056b874	add	x8, sp, #0x5f0
000000000056b878	str	xzr, [sp, #0x600]
000000000056b87c	add	x26, x8, #0x8
000000000056b880	str	xzr, [sp, #0x5f8]
000000000056b884	str	x26, [sp, #0x5f0]
000000000056b888	mov	x0, x23
000000000056b88c	bl	__ZNK15SNParentHydride17GetNumberingOrderEv
000000000056b890	ldr	x20, [x0, #0x8]
000000000056b894	mov	w19, #0xaf8b
000000000056b898	movk	w19, #0x8af8, lsl #16
000000000056b89c	mov	w21, #0x118
000000000056b8a0	add	x22, sp, #0xa0
000000000056b8a4	adrp	x28, 1081 ; 0x9a4000
000000000056b8a8	ldr	x28, [x28, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000056b8ac	str	x23, [sp, #0x68]
000000000056b8b0	mov	x0, x23
000000000056b8b4	bl	__ZNK15SNParentHydride17GetNumberingOrderEv
000000000056b8b8	ldr	x8, [x0, #0x10]
000000000056b8bc	cmp	x20, x8
000000000056b8c0	b.eq	0x56b970
000000000056b8c4	ldr	w1, [x20]
000000000056b8c8	sub	x0, x29, #0xd0
000000000056b8cc	bl	__ZNK5ccSet5IsMemEi
000000000056b8d0	cbz	w0, 0x56b968
000000000056b8d4	bl	__Z11csGetPTablev
000000000056b8d8	mov	x25, x0
000000000056b8dc	ldr	w1, [x20]
000000000056b8e0	ldr	x8, [x24]
000000000056b8e4	ldr	x8, [x8, #0x198]
000000000056b8e8	mov	x0, x24
000000000056b8ec	blr	x8
000000000056b8f0	ldr	w8, [x0, #0x14]
000000000056b8f4	cmp	w8, #0x1
000000000056b8f8	b.lt	0x56b91c
000000000056b8fc	ldp	x9, x10, [x25, #0x8]
000000000056b900	sub	x10, x10, x9
000000000056b904	lsr	x10, x10, #3
000000000056b908	mul	w10, w10, w19
000000000056b90c	cmp	w8, w10
000000000056b910	b.ge	0x56b91c
000000000056b914	madd	x23, x8, x21, x9
000000000056b918	b	0x56b920
000000000056b91c	mov	x23, #0x0
000000000056b920	add	x8, sp, #0xa0
000000000056b924	ldr	x0, [sp, #0x68]
000000000056b928	mov	x1, x20
000000000056b92c	mov	w2, #0x1
000000000056b930	bl	__ZNK15SNParentHydride19GetParentAtomLocantERKib
000000000056b934	str	x22, [sp, #0x660]
000000000056b938	add	x0, sp, #0x5f0
000000000056b93c	add	x1, sp, #0xa0
000000000056b940	add	x3, sp, #0x660
000000000056b944	add	x4, sp, #0x608
000000000056b948	mov	x2, x28
000000000056b94c	bl	__ZNSt3__16__treeINS_12__value_typeI8SNLocantNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEEENS_19__map_value_compareIS2_S9_NS_4lessIS2_EELb1EEENS6_IS9_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJOS2_EEENSK_IJEEEEEENS_4pairINS_15__tree_iteratorIS9_PNS_11__tree_nodeIS9_PvEElEEbEERKT_DpOT0_
000000000056b950	add	x1, x23, #0x38
000000000056b954	add	x0, x0, #0x78
000000000056b958	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
000000000056b95c	add	x0, sp, #0xa0
000000000056b960	bl	__ZN8SNLocantD2Ev
000000000056b964	ldr	x23, [sp, #0x68]
000000000056b968	add	x20, x20, #0x4
000000000056b96c	b	0x56b8b0
000000000056b970	str	xzr, [sp, #0x5e0]
000000000056b974	str	xzr, [sp, #0x5d8]
000000000056b978	str	xzr, [sp, #0x5e8]
000000000056b97c	str	xzr, [sp, #0x5c8]
000000000056b980	str	xzr, [sp, #0x5c0]
000000000056b984	str	xzr, [sp, #0x5d0]
000000000056b988	ldr	x8, [x23]
000000000056b98c	ldr	x8, [x8, #0xc8]
000000000056b990	mov	x0, x23
000000000056b994	blr	x8
000000000056b998	mov	w19, #0x733c
000000000056b99c	movk	w19, #0x7075, lsl #16
000000000056b9a0	ldr	x22, [sp, #0x5f0]
000000000056b9a4	cmp	w0, #0x0
000000000056b9a8	mov	w20, #0x0
000000000056b9ac	ccmp	x22, x26, #0x4, ne
000000000056b9b0	b.eq	0x56ba74
000000000056b9b4	add	x0, x22, #0x20
000000000056b9b8	bl	__ZNK8SNLocant3GetEv
000000000056b9bc	ldrb	w8, [x0, #0x17]
000000000056b9c0	sxtb	w9, w8
000000000056b9c4	cmp	w9, #0x0
000000000056b9c8	ldp	x10, x9, [x0]
000000000056b9cc	csel	x8, x9, x8, lt
000000000056b9d0	csel	x21, x10, x0, lt
000000000056b9d4	cmp	x8, #0x5
000000000056b9d8	b.lt	0x56ba38
000000000056b9dc	add	x23, x21, x8
; ... (truncated 4031 instructions)
```

### `SNParentHydrideFusedRing::CheckForSpecialNumberingCases() const`

- **符号原名**：`__ZNK24SNParentHydrideFusedRing29CheckForSpecialNumberingCasesEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：3382 行

```asm
00000000005677c4	stp	d15, d14, [sp, #-0xa0]!
00000000005677c8	stp	d13, d12, [sp, #0x10]
00000000005677cc	stp	d11, d10, [sp, #0x20]
00000000005677d0	stp	d9, d8, [sp, #0x30]
00000000005677d4	stp	x28, x27, [sp, #0x40]
00000000005677d8	stp	x26, x25, [sp, #0x50]
00000000005677dc	stp	x24, x23, [sp, #0x60]
00000000005677e0	stp	x22, x21, [sp, #0x70]
00000000005677e4	stp	x20, x19, [sp, #0x80]
00000000005677e8	stp	x29, x30, [sp, #0x90]
00000000005677ec	add	x29, sp, #0x90
00000000005677f0	sub	sp, sp, #0x990
00000000005677f4	mov	x19, x0
00000000005677f8	ldr	x8, [x0]
00000000005677fc	ldr	x8, [x8, #0xe8]
0000000000567800	blr	x8
0000000000567804	mov	w1, #-0x1
0000000000567808	bl	__ZNK5ccSet7NextMemEi
000000000056780c	mov	x22, x0
0000000000567810	ldr	x20, [x19, #0x518]
0000000000567814	mov	x0, x20
0000000000567818	mov	w1, #0x0
000000000056781c	bl	__ZNK10ccMolecule11GetRingInfoEN10ccRingInfo14PerceptionTypeE
0000000000567820	mov	x21, x0
0000000000567824	sub	x8, x29, #0xf8
0000000000567828	mov	x1, x22
000000000056782c	bl	__ZNK10ccRingInfo15GetRBlocksAtomsEi
0000000000567830	add	x8, sp, #0x8d0
0000000000567834	mov	x0, x21
0000000000567838	mov	x1, x22
000000000056783c	bl	__ZNK10ccRingInfo15GetRBlocksBondsEi
0000000000567840	ldr	w8, [x19, #0x408]
0000000000567844	cmn	w8, #0x1
0000000000567848	b.eq	0x567d18
000000000056784c	ldur	w0, [x29, #-0xa4]
0000000000567850	tbz	w0, #0x1f, 0x567860
0000000000567854	sub	x0, x29, #0xf8
0000000000567858	bl	__ZNK5ccSet14CountTotalBitsEv
000000000056785c	stur	w0, [x29, #-0xa4]
0000000000567860	cmp	w0, #0x9
0000000000567864	b.ne	0x567d0c
0000000000567868	ldr	w0, [sp, #0x924]
000000000056786c	tbz	w0, #0x1f, 0x56787c
0000000000567870	add	x0, sp, #0x8d0
0000000000567874	bl	__ZNK5ccSet14CountTotalBitsEv
0000000000567878	str	w0, [sp, #0x924]
000000000056787c	cmp	w0, #0xa
0000000000567880	b.ne	0x567d0c
0000000000567884	add	x8, sp, #0x878
0000000000567888	mov	x0, x21
000000000056788c	mov	x1, x22
0000000000567890	mov	w2, #0x0
0000000000567894	bl	__ZNK10ccRingInfo15GetRBlocksRingsEiNS_8RingTypeE
0000000000567898	ldr	w0, [sp, #0x8cc]
000000000056789c	tbz	w0, #0x1f, 0x5678ac
00000000005678a0	add	x0, sp, #0x878
00000000005678a4	bl	__ZNK5ccSet14CountTotalBitsEv
00000000005678a8	str	w0, [sp, #0x8cc]
00000000005678ac	cmp	w0, #0x2
00000000005678b0	b.ne	0x567d04
00000000005678b4	add	x8, sp, #0x820
00000000005678b8	mov	x0, x21
00000000005678bc	bl	__ZNK10ccRingInfo11FusionAtomsEv
00000000005678c0	add	x8, sp, #0x3e0
00000000005678c4	add	x0, sp, #0x820
00000000005678c8	sub	x1, x29, #0xf8
00000000005678cc	bl	__ZNK5ccSetanERKS_
00000000005678d0	ldr	w23, [sp, #0x434]
00000000005678d4	tbz	w23, #0x1f, 0x5678e8
00000000005678d8	add	x0, sp, #0x3e0
00000000005678dc	bl	__ZNK5ccSet14CountTotalBitsEv
00000000005678e0	mov	x23, x0
00000000005678e4	str	w0, [sp, #0x434]
00000000005678e8	add	x0, sp, #0x3e0
00000000005678ec	bl	__ZN5ccSetD1Ev
00000000005678f0	add	x0, sp, #0x820
00000000005678f4	bl	__ZN5ccSetD1Ev
00000000005678f8	cmp	w23, #0x2
00000000005678fc	b.ne	0x567d04
0000000000567900	add	x8, sp, #0x3e0
0000000000567904	mov	x0, x20
0000000000567908	mov	w1, #0x6
000000000056790c	mov	w2, #0x0
0000000000567910	bl	__ZNK10ccMolecule14GetAtomsOfTypeEib
0000000000567914	add	x8, sp, #0x820
0000000000567918	add	x0, sp, #0x3e0
000000000056791c	sub	x1, x29, #0xf8
0000000000567920	bl	__ZNK5ccSetanERKS_
0000000000567924	add	x0, sp, #0x3e0
0000000000567928	bl	__ZN5ccSetD1Ev
000000000056792c	ldr	w0, [sp, #0x874]
0000000000567930	tbz	w0, #0x1f, 0x567940
0000000000567934	add	x0, sp, #0x820
0000000000567938	bl	__ZNK5ccSet14CountTotalBitsEv
000000000056793c	str	w0, [sp, #0x874]
0000000000567940	cmp	w0, #0x5
0000000000567944	b.ne	0x567e90
0000000000567948	add	x8, sp, #0x3e0
000000000056794c	mov	x0, x20
0000000000567950	mov	w1, #0x7
0000000000567954	mov	w2, #0x0
0000000000567958	bl	__ZNK10ccMolecule14GetAtomsOfTypeEib
000000000056795c	add	x8, sp, #0x7c8
0000000000567960	add	x0, sp, #0x3e0
0000000000567964	sub	x1, x29, #0xf8
0000000000567968	bl	__ZNK5ccSetanERKS_
000000000056796c	add	x0, sp, #0x3e0
0000000000567970	bl	__ZN5ccSetD1Ev
0000000000567974	ldr	w0, [sp, #0x81c]
0000000000567978	tbz	w0, #0x1f, 0x567988
000000000056797c	add	x0, sp, #0x7c8
0000000000567980	bl	__ZNK5ccSet14CountTotalBitsEv
0000000000567984	str	w0, [sp, #0x81c]
0000000000567988	cmp	w0, #0x4
000000000056798c	b.ne	0x567e98
0000000000567990	add	x0, sp, #0x878
0000000000567994	mov	w1, #-0x1
0000000000567998	bl	__ZNK5ccSet7NextMemEi
000000000056799c	mov	x23, x0
00000000005679a0	add	x0, sp, #0x878
00000000005679a4	bl	__ZNK5ccSet7LastMemEv
00000000005679a8	mov	x24, x0
00000000005679ac	ldr	x8, [x21, #0x420]
00000000005679b0	ldr	x26, [x8, w23, sxtw #3]
00000000005679b4	ldr	w25, [x26, #0x54]
00000000005679b8	tbz	w25, #0x1f, 0x5679d0
00000000005679bc	mov	x0, x26
00000000005679c0	bl	__ZNK5ccSet14CountTotalBitsEv
00000000005679c4	mov	x25, x0
00000000005679c8	str	w0, [x26, #0x54]
00000000005679cc	ldr	x8, [x21, #0x420]
00000000005679d0	ldr	x26, [x8, w24, sxtw #3]
00000000005679d4	ldr	w0, [x26, #0x54]
00000000005679d8	tbz	w0, #0x1f, 0x5679ec
00000000005679dc	mov	x0, x26
00000000005679e0	bl	__ZNK5ccSet14CountTotalBitsEv
00000000005679e4	str	w0, [x26, #0x54]
00000000005679e8	ldr	x8, [x21, #0x420]
00000000005679ec	cmp	w25, w0
00000000005679f0	csel	w25, w23, w24, gt
00000000005679f4	csel	w24, w24, w23, gt
00000000005679f8	ldr	x23, [x8, w24, sxtw #3]
00000000005679fc	ldr	w0, [x23, #0x54]
0000000000567a00	tbz	w0, #0x1f, 0x567a10
0000000000567a04	mov	x0, x23
0000000000567a08	bl	__ZNK5ccSet14CountTotalBitsEv
0000000000567a0c	str	w0, [x23, #0x54]
0000000000567a10	cmp	w0, #0x5
0000000000567a14	b.ne	0x567e98
0000000000567a18	ldr	x8, [x21, #0x420]
0000000000567a1c	ldr	x23, [x8, w25, sxtw #3]
0000000000567a20	ldr	w0, [x23, #0x54]
0000000000567a24	tbz	w0, #0x1f, 0x567a34
0000000000567a28	mov	x0, x23
0000000000567a2c	bl	__ZNK5ccSet14CountTotalBitsEv
0000000000567a30	str	w0, [x23, #0x54]
0000000000567a34	cmp	w0, #0x6
0000000000567a38	b.ne	0x567e98
0000000000567a3c	sxtw	x9, w25
0000000000567a40	ldr	x8, [x21, #0x420]
0000000000567a44	str	x9, [sp, #0x68]
0000000000567a48	ldr	x1, [x8, x9, lsl #3]
0000000000567a4c	add	x8, sp, #0x770
0000000000567a50	add	x0, sp, #0x7c8
0000000000567a54	bl	__ZNK5ccSetanERKS_
0000000000567a58	ldr	w0, [sp, #0x7c4]
0000000000567a5c	tbz	w0, #0x1f, 0x567a6c
0000000000567a60	add	x0, sp, #0x770
0000000000567a64	bl	__ZNK5ccSet14CountTotalBitsEv
0000000000567a68	str	w0, [sp, #0x7c4]
0000000000567a6c	cmp	w0, #0x2
0000000000567a70	b.ne	0x5680e4
0000000000567a74	sxtw	x23, w24
0000000000567a78	ldr	x8, [x21, #0x420]
0000000000567a7c	ldr	x1, [x8, x23, lsl #3]
0000000000567a80	add	x0, sp, #0x7c8
0000000000567a84	bl	__ZNK5ccSet16IntersectionSizeERKS_
0000000000567a88	cmp	w0, #0x2
0000000000567a8c	b.ne	0x5680e4
0000000000567a90	add	x8, sp, #0x668
0000000000567a94	mov	x0, x21
0000000000567a98	bl	__ZNK10ccRingInfo11FusionAtomsEv
0000000000567a9c	add	x8, sp, #0x6c0
0000000000567aa0	add	x1, sp, #0x668
0000000000567aa4	mov	x0, x20
0000000000567aa8	bl	__Z10ccAlpha_AARK10ccMoleculeRK5ccSet
0000000000567aac	add	x8, sp, #0x718
0000000000567ab0	add	x0, sp, #0x7c8
0000000000567ab4	add	x1, sp, #0x6c0
0000000000567ab8	bl	__ZNK5ccSetanERKS_
0000000000567abc	ldr	x8, [x21, #0x420]
0000000000567ac0	ldr	x1, [x8, x23, lsl #3]
0000000000567ac4	add	x8, sp, #0x3e0
0000000000567ac8	add	x0, sp, #0x718
0000000000567acc	bl	__ZNK5ccSetanERKS_
0000000000567ad0	ldr	w23, [sp, #0x434]
0000000000567ad4	tbz	w23, #0x1f, 0x567ae8
0000000000567ad8	add	x0, sp, #0x3e0
0000000000567adc	bl	__ZNK5ccSet14CountTotalBitsEv
0000000000567ae0	mov	x23, x0
0000000000567ae4	str	w0, [sp, #0x434]
0000000000567ae8	add	x0, sp, #0x3e0
0000000000567aec	bl	__ZN5ccSetD1Ev
0000000000567af0	add	x0, sp, #0x718
0000000000567af4	bl	__ZN5ccSetD1Ev
0000000000567af8	add	x0, sp, #0x6c0
0000000000567afc	bl	__ZN5ccSetD1Ev
0000000000567b00	add	x0, sp, #0x668
0000000000567b04	bl	__ZN5ccSetD1Ev
0000000000567b08	cmp	w23, #0x2
0000000000567b0c	b.ne	0x5680e4
0000000000567b10	add	x8, sp, #0x6c0
0000000000567b14	mov	x0, x21
0000000000567b18	bl	__ZNK10ccRingInfo11FusionAtomsEv
0000000000567b1c	add	x8, sp, #0x3e0
0000000000567b20	add	x1, sp, #0x6c0
0000000000567b24	mov	x0, x20
0000000000567b28	bl	__Z10ccAlpha_AARK10ccMoleculeRK5ccSet
0000000000567b2c	ldr	x8, [x21, #0x420]
0000000000567b30	ldr	x9, [sp, #0x68]
0000000000567b34	ldr	x1, [x8, x9, lsl #3]
0000000000567b38	add	x8, sp, #0x718
0000000000567b3c	add	x0, sp, #0x3e0
0000000000567b40	bl	__ZNK5ccSetanERKS_
0000000000567b44	add	x0, sp, #0x3e0
0000000000567b48	bl	__ZN5ccSetD1Ev
0000000000567b4c	add	x0, sp, #0x6c0
0000000000567b50	bl	__ZN5ccSetD1Ev
0000000000567b54	add	x8, sp, #0x6c0
0000000000567b58	add	x0, sp, #0x7c8
0000000000567b5c	add	x1, sp, #0x718
0000000000567b60	bl	__ZNK5ccSetanERKS_
0000000000567b64	ldr	w0, [sp, #0x714]
0000000000567b68	tbz	w0, #0x1f, 0x567b78
0000000000567b6c	add	x0, sp, #0x6c0
0000000000567b70	bl	__ZNK5ccSet14CountTotalBitsEv
0000000000567b74	str	w0, [sp, #0x714]
0000000000567b78	cmp	w0, #0x1
0000000000567b7c	b.ne	0x5680fc
0000000000567b80	add	x0, sp, #0x770
0000000000567b84	mov	w1, #-0x1
0000000000567b88	bl	__ZNK5ccSet7NextMemEi
0000000000567b8c	str	w0, [sp, #0x668]
0000000000567b90	add	x8, sp, #0x3e0
0000000000567b94	add	x1, sp, #0x668
0000000000567b98	mov	x0, x20
0000000000567b9c	bl	__Z10ccAlpha_AARK10ccMoleculeRKi
0000000000567ba0	add	x0, sp, #0x770
0000000000567ba4	bl	__ZNK5ccSet7LastMemEv
0000000000567ba8	mov	x1, x0
; ... (truncated 3132 instructions)
```

### `SNParentHydrideFusedRing::FindBestFusionLocants(std::__1::vector<COMPONENT_CANDIDATE*, std::__1::allocator<COMPONENT_CANDIDATE*>> const&, std::__1::vector<BEST_FUSION_LOCANTS, std::__1::allocator<BEST_FUSION_LOCANTS>>&, ccSet const&, std::__1::vector<COMPONENT_CANDIDATE*, std::__1::allocator<COMPONENT_CANDIDATE*>>&, std::__1::vector<ccSet, std::__1::allocator<ccSet>> const&, bool, int)`

- **符号原名**：`__ZN24SNParentHydrideFusedRing21FindBestFusionLocantsERKNSt3__16vectorIP19COMPONENT_CANDIDATENS0_9allocatorIS3_EEEERNS1_I19BEST_FUSION_LOCANTSNS4_IS9_EEEERK5ccSetRS6_RKNS1_ISD_NS4_ISD_EEEEbi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：2860 行

```asm
0000000000570860	stp	x28, x27, [sp, #-0x60]!
0000000000570864	stp	x26, x25, [sp, #0x10]
0000000000570868	stp	x24, x23, [sp, #0x20]
000000000057086c	stp	x22, x21, [sp, #0x30]
0000000000570870	stp	x20, x19, [sp, #0x40]
0000000000570874	stp	x29, x30, [sp, #0x50]
0000000000570878	add	x29, sp, #0x50
000000000057087c	mov	w9, #0x14e0
0000000000570880	adrp	x16, 1076 ; 0x9a4000
0000000000570884	ldr	x16, [x16, #0xb50] ; literal pool symbol address: ___chkstk_darwin
0000000000570888	blr	x16
000000000057088c	sub	sp, sp, #0x1, lsl #12
0000000000570890	sub	sp, sp, #0x4e0
0000000000570894	mov	x25, x7
0000000000570898	str	w6, [sp, #0xa4]
000000000057089c	mov	x24, x5
00000000005708a0	mov	x21, x4
00000000005708a4	mov	x19, x3
00000000005708a8	str	x2, [sp, #0xe0]
00000000005708ac	mov	x20, x0
00000000005708b0	stp	xzr, xzr, [x29, #-0x70]
00000000005708b4	stur	xzr, [x29, #-0x60]
00000000005708b8	ldp	x8, x2, [x1]
00000000005708bc	sub	x9, x2, x8
00000000005708c0	asr	x3, x9, #3
00000000005708c4	sub	x0, x29, #0x70
00000000005708c8	mov	x1, x8
00000000005708cc	bl	__ZNSt3__16vectorIP19COMPONENT_CANDIDATENS_9allocatorIS2_EEE16__init_with_sizeB8ue170006IPS2_S7_EEvT_T0_m
00000000005708d0	str	x20, [sp, #0xf8]
00000000005708d4	ldr	x0, [x20, #0x518]
00000000005708d8	str	x0, [sp, #0x78]
00000000005708dc	bl	__Z13ccGetRingInfoRK10ccMolecule
00000000005708e0	mov	x26, x0
00000000005708e4	ldp	x0, x1, [x29, #-0x70]
00000000005708e8	subs	x8, x1, x0
00000000005708ec	asr	x8, x8, #3
00000000005708f0	clz	x8, x8
00000000005708f4	mov	w9, #0x7e
00000000005708f8	sub	x8, x9, x8, lsl #1
00000000005708fc	cmp	x1, x0
0000000000570900	csel	x3, xzr, x8, eq
0000000000570904	add	x2, sp, #0x338
0000000000570908	mov	w4, #0x1
000000000057090c	bl	__ZNSt3__111__introsortINS_17_ClassicAlgPolicyER14Component_SortPP19COMPONENT_CANDIDATELb0EEEvT1_S7_T0_NS_15iterator_traitsIS7_E15difference_typeEb
0000000000570910	ldr	x20, [sp, #0xf8]
0000000000570914	add	x1, x20, #0x3b8
0000000000570918	sub	x0, x29, #0xc8
000000000057091c	bl	__ZN5ccSetC1ERKS_
0000000000570920	mov	w28, #0x0
0000000000570924	add	x10, x20, #0x308
0000000000570928	add	x8, x20, #0x360
000000000057092c	str	x8, [sp, #0x58]
0000000000570930	add	x11, sp, #0x1, lsl #12
0000000000570934	add	x11, x11, #0x2b8
0000000000570938	add	x8, x11, #0x8
000000000057093c	str	x8, [sp, #0xf0]
0000000000570940	add	x8, x20, #0x8
0000000000570944	str	x8, [sp, #0x70]
0000000000570948	add	x8, sp, #0x130
000000000057094c	add	x9, x8, #0x8
0000000000570950	stp	x10, x9, [sp, #0xd0]
0000000000570954	add	x9, sp, #0x338
0000000000570958	add	x10, x9, #0x260
000000000057095c	str	x10, [sp, #0xe8]
0000000000570960	add	x10, sp, #0x308
0000000000570964	add	x10, x10, #0x8
0000000000570968	str	x10, [sp, #0x30]
000000000057096c	add	x10, x8, #0x10
0000000000570970	str	x10, [sp, #0xc0]
0000000000570974	add	x10, x8, #0x28
0000000000570978	add	x8, x8, #0x40
000000000057097c	stp	x8, x10, [sp, #0xb0]
0000000000570980	add	x10, x9, #0x288
0000000000570984	add	x8, sp, #0x2f0
0000000000570988	add	x9, x8, #0x10
000000000057098c	add	x8, x20, #0x20
0000000000570990	stp	x8, x9, [sp, #0x60]
0000000000570994	add	x8, x20, #0x6d8
0000000000570998	stp	x8, x10, [sp, #0x20]
000000000057099c	add	x9, x20, #0x7b8
00000000005709a0	add	x8, sp, #0x1, lsl #12
00000000005709a4	add	x8, x8, #0x228
00000000005709a8	add	x10, x8, #0x10
00000000005709ac	add	x8, x11, #0x10
00000000005709b0	stp	x8, x9, [sp, #0x48]
00000000005709b4	sub	x8, x29, #0x100
00000000005709b8	add	x8, x8, #0x10
00000000005709bc	str	x8, [sp, #0x80]
00000000005709c0	add	x8, sp, #0x1, lsl #12
00000000005709c4	add	x8, x8, #0x1d0
00000000005709c8	add	x8, x8, #0x10
00000000005709cc	stp	x8, x10, [sp, #0x100]
00000000005709d0	sub	x8, x29, #0x70
00000000005709d4	add	x9, x8, #0x10
00000000005709d8	add	x8, sp, #0x1, lsl #12
00000000005709dc	add	x8, x8, #0x260
00000000005709e0	add	x8, x8, #0x10
00000000005709e4	str	x8, [sp, #0x40]
00000000005709e8	add	w8, w25, #0x1
00000000005709ec	str	w8, [sp, #0x3c]
00000000005709f0	sxtw	x8, w25
00000000005709f4	stp	x9, x8, [sp, #0x10]
00000000005709f8	ldp	x8, x9, [x29, #-0x70]
00000000005709fc	adrp	x27, 1076 ; 0x9a4000
0000000000570a00	ldr	x27, [x27, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000570a04	str	x19, [sp, #0x98]
0000000000570a08	mov	x25, x21
0000000000570a0c	str	x24, [sp, #0x88]
0000000000570a10	str	x21, [sp, #0xc8]
0000000000570a14	mov	x10, x28
0000000000570a18	sxtw	x23, w10
0000000000570a1c	ldp	x11, x10, [x25]
0000000000570a20	sub	x10, x10, x11
0000000000570a24	sub	x19, x23, x10, asr #3
0000000000570a28	add	x11, x19, #0x1
0000000000570a2c	sub	x9, x9, x8
0000000000570a30	cmp	x11, x9, asr #3
0000000000570a34	b.hs	0x570a78
0000000000570a38	asr	x9, x10, #3
0000000000570a3c	lsl	x10, x23, #3
0000000000570a40	sub	x21, x10, x9, lsl #3
0000000000570a44	mov	w20, #0x1
0000000000570a48	ldr	x0, [x8, x19, lsl #3]
0000000000570a4c	add	x8, x8, x21
0000000000570a50	ldr	x1, [x8, x20, lsl #3]
0000000000570a54	bl	__ZNK19COMPONENT_CANDIDATEeqERKS_
0000000000570a58	tbz	w0, #0x0, 0x570a84
0000000000570a5c	add	x20, x20, #0x1
0000000000570a60	ldp	x8, x9, [x29, #-0x70]
0000000000570a64	sub	x9, x9, x8
0000000000570a68	add	x10, x19, x20
0000000000570a6c	cmp	x10, x9, asr #3
0000000000570a70	b.lo	0x570a48
0000000000570a74	b	0x570a88
0000000000570a78	mov	x22, x25
0000000000570a7c	mov	w25, #0x1
0000000000570a80	b	0x570a90
0000000000570a84	ldur	x8, [x29, #-0x70]
0000000000570a88	mov	x22, x25
0000000000570a8c	and	x25, x20, #0xffffffff
0000000000570a90	stp	xzr, xzr, [x29, #-0xe0]
0000000000570a94	stur	xzr, [x29, #-0xd0]
0000000000570a98	add	x1, x8, x19, lsl #3
0000000000570a9c	add	x2, x1, x25, lsl #3
0000000000570aa0	sub	x0, x29, #0xe0
0000000000570aa4	mov	x3, x25
0000000000570aa8	bl	__ZNSt3__16vectorIP19COMPONENT_CANDIDATENS_9allocatorIS2_EEE18__assign_with_sizeB8ue170006INS_11__wrap_iterIPS2_EES9_EEvT_T0_l
0000000000570aac	ldp	x8, x9, [x29, #-0x70]
0000000000570ab0	add	x20, x8, x19, lsl #3
0000000000570ab4	add	x1, x20, x25, lsl #3
0000000000570ab8	subs	x21, x9, x1
0000000000570abc	b.eq	0x570acc
0000000000570ac0	mov	x0, x20
0000000000570ac4	mov	x2, x21
0000000000570ac8	bl	0x889694 ; symbol stub for: _memmove
0000000000570acc	add	x8, x20, x21
0000000000570ad0	stur	x8, [x29, #-0x68]
0000000000570ad4	ldp	x2, x3, [x22]
0000000000570ad8	cmp	x2, x3
0000000000570adc	b.eq	0x570af8
0000000000570ae0	ldur	x8, [x29, #-0x70]
0000000000570ae4	add	x1, x8, x19, lsl #3
0000000000570ae8	sub	x8, x3, x2
0000000000570aec	asr	x4, x8, #3
0000000000570af0	sub	x0, x29, #0x70
0000000000570af4	bl	__ZNSt3__16vectorIP19COMPONENT_CANDIDATENS_9allocatorIS2_EEE18__insert_with_sizeB8ue170006INS_11__wrap_iterIPS2_EES9_EES9_NS7_IPKS2_EET_T0_l
0000000000570af8	ldur	w8, [x29, #-0x78]
0000000000570afc	cmn	w8, #0x1
0000000000570b00	b.eq	0x570cfc
0000000000570b04	add	x8, sp, #0x338
0000000000570b08	ldr	x0, [sp, #0x78]
0000000000570b0c	mov	w1, #0x6
0000000000570b10	mov	w2, #0x0
0000000000570b14	bl	__ZNK10ccMolecule14GetAtomsOfTypeEib
0000000000570b18	ldur	x8, [x29, #-0xe0]
0000000000570b1c	ldr	x8, [x8]
0000000000570b20	add	x1, x8, #0xa0
0000000000570b24	add	x8, sp, #0x130
0000000000570b28	mov	x0, x26
0000000000570b2c	bl	__ZNK10ccRingInfo8GetAtomsERK5ccSet
0000000000570b30	add	x0, sp, #0x338
0000000000570b34	add	x1, sp, #0x130
0000000000570b38	bl	__ZNK5ccSet8ContainsERKS_
0000000000570b3c	ldr	w8, [sp, #0xa4]
0000000000570b40	orr	w19, w0, w8
0000000000570b44	add	x0, sp, #0x130
0000000000570b48	bl	__ZN5ccSetD1Ev
0000000000570b4c	add	x0, sp, #0x338
0000000000570b50	bl	__ZN5ccSetD1Ev
0000000000570b54	cmp	w19, #0x1
0000000000570b58	b.ne	0x570cfc
0000000000570b5c	ldr	w8, [sp, #0xa4]
0000000000570b60	tbz	w8, #0x0, 0x571524
0000000000570b64	stp	xzr, xzr, [x29, #-0x100]
0000000000570b68	stur	xzr, [x29, #-0xf0]
0000000000570b6c	str	xzr, [sp, #0x1420]
0000000000570b70	str	xzr, [sp, #0x1418]
0000000000570b74	str	xzr, [sp, #0x1428]
0000000000570b78	str	xzr, [sp, #0x1408]
0000000000570b7c	str	xzr, [sp, #0x1400]
0000000000570b80	str	xzr, [sp, #0x1410]
0000000000570b84	str	xzr, [sp, #0x13f0]
0000000000570b88	str	xzr, [sp, #0x13e8]
0000000000570b8c	str	xzr, [sp, #0x13f8]
0000000000570b90	mov	w0, #0x118
0000000000570b94	bl	0x889298 ; symbol stub for: __Znwm
0000000000570b98	mov	x25, x0
0000000000570b9c	ldr	x8, [sp, #0xf8]
0000000000570ba0	ldr	x1, [x8, #0x518]
0000000000570ba4	strb	wzr, [sp]
0000000000570ba8	sub	x4, x29, #0x100
0000000000570bac	add	x5, sp, #0x1, lsl #12
0000000000570bb0	add	x5, x5, #0x400
0000000000570bb4	add	x6, sp, #0x1, lsl #12
0000000000570bb8	add	x6, x6, #0x418
0000000000570bbc	add	x7, sp, #0x1, lsl #12
0000000000570bc0	add	x7, x7, #0x3e8
0000000000570bc4	ldr	x2, [sp, #0xd0]
0000000000570bc8	ldr	x3, [sp, #0x58]
0000000000570bcc	bl	__ZN10ccMoleculeC1ERKS_RK5ccSetPS3_PNSt3__16vectorIiNS6_9allocatorIiEEEESB_SB_SB_b
0000000000570bd0	add	x0, sp, #0x1, lsl #12
0000000000570bd4	add	x0, x0, #0x2d0
0000000000570bd8	mov	x1, x25
0000000000570bdc	bl	__ZN10ccMoleculeC1ERKS_
0000000000570be0	ldr	x8, [x25]
0000000000570be4	ldr	x8, [x8, #0x28]
0000000000570be8	mov	x0, x25
0000000000570bec	blr	x8
0000000000570bf0	add	x0, sp, #0x1, lsl #12
0000000000570bf4	add	x0, x0, #0x2d0
0000000000570bf8	bl	__ZN10ccMolecule8ModifiedEv
0000000000570bfc	ldr	x8, [sp, #0xf0]
0000000000570c00	stp	xzr, xzr, [x8]
0000000000570c04	str	x8, [sp, #0x12b8]
0000000000570c08	bl	__Z36GetRingFusionHeteroatomSeniorityPlusv
0000000000570c0c	mov	x20, x0
0000000000570c10	add	x0, sp, #0x1, lsl #12
0000000000570c14	add	x0, x0, #0x260
0000000000570c18	mov	w1, #-0x1
0000000000570c1c	bl	__ZN5ccSetC1Ei
0000000000570c20	sub	x0, x29, #0xc8
0000000000570c24	mov	w1, #-0x1
0000000000570c28	bl	__ZNK5ccSet7NextMemEi
0000000000570c2c	add	x19, x20, #0x8
0000000000570c30	stur	w0, [x29, #-0xe4]
0000000000570c34	cmn	w0, #0x1
0000000000570c38	b.eq	0x571534
0000000000570c3c	ldur	x8, [x29, #-0x100]
0000000000570c40	ldr	w21, [x8, w0, sxtw #2]
0000000000570c44	add	x0, sp, #0x1, lsl #12
; ... (truncated 2610 instructions)
```

### `SNParentHydrideFusedRing::BuildAllLocantsCombinations(std::__1::vector<BEST_FUSION_LOCANTS, std::__1::allocator<BEST_FUSION_LOCANTS>>&, std::__1::vector<std::__1::vector<COMPONENT_CANDIDATE*, std::__1::allocator<COMPONENT_CANDIDATE*>>, std::__1::allocator<std::__1::vector<COMPONENT_CANDIDATE*, std::__1::allocator<COMPONENT_CANDIDATE*>>>>&)`

- **符号原名**：`__ZN24SNParentHydrideFusedRing27BuildAllLocantsCombinationsERNSt3__16vectorI19BEST_FUSION_LOCANTSNS0_9allocatorIS2_EEEERNS1_INS1_IP19COMPONENT_CANDIDATENS3_IS8_EEEENS3_ISA_EEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：2489 行

```asm
00000000005769e0	stp	d9, d8, [sp, #-0x70]!
00000000005769e4	stp	x28, x27, [sp, #0x10]
00000000005769e8	stp	x26, x25, [sp, #0x20]
00000000005769ec	stp	x24, x23, [sp, #0x30]
00000000005769f0	stp	x22, x21, [sp, #0x40]
00000000005769f4	stp	x20, x19, [sp, #0x50]
00000000005769f8	stp	x29, x30, [sp, #0x60]
00000000005769fc	add	x29, sp, #0x60
0000000000576a00	sub	sp, sp, #0x400
0000000000576a04	ldp	x8, x9, [x2]
0000000000576a08	sub	x9, x9, x8
0000000000576a0c	cmp	x9, #0x18
0000000000576a10	b.eq	0x578c00
0000000000576a14	mov	x25, x2
0000000000576a18	str	x1, [sp]
0000000000576a1c	ldp	x22, x20, [x8]
0000000000576a20	sub	x8, x29, #0x88
0000000000576a24	add	x8, x8, #0x8
0000000000576a28	stp	xzr, xzr, [x29, #-0x80]
0000000000576a2c	stur	x8, [x29, #-0x88]
0000000000576a30	str	x0, [sp, #0x68]
0000000000576a34	ldr	x0, [x0, #0x518]
0000000000576a38	mov	w1, #0x0
0000000000576a3c	bl	__ZNK10ccMolecule11GetRingInfoEN10ccRingInfo14PerceptionTypeE
0000000000576a40	ldp	x8, x9, [x25]
0000000000576a44	sub	x12, x9, x8
0000000000576a48	asr	x10, x12, #3
0000000000576a4c	mov	x11, #-0x5555555555555556
0000000000576a50	movk	x11, #0xaaab
0000000000576a54	mul	x10, x10, x11
0000000000576a58	stp	xzr, xzr, [x29, #-0xa0]
0000000000576a5c	stur	xzr, [x29, #-0x90]
0000000000576a60	stp	x10, x12, [sp, #0x78]
0000000000576a64	sub	x10, x10, #0x1
0000000000576a68	cmp	x12, #0x19
0000000000576a6c	str	x25, [sp, #0xb0]
0000000000576a70	str	x10, [sp, #0x58]
0000000000576a74	b.lt	0x576d68
0000000000576a78	mov	x19, x0
0000000000576a7c	stp	x22, x20, [sp, #0x98]
0000000000576a80	add	x8, sp, #0x248
0000000000576a84	add	x28, x8, #0x8
0000000000576a88	add	x22, sp, #0x1f0
0000000000576a8c	add	x20, x22, #0x10
0000000000576a90	mov	w25, #0x18
0000000000576a94	adrp	x24, 1070 ; 0x9a4000
0000000000576a98	ldr	x24, [x24, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000576a9c	mov	x23, x10
0000000000576aa0	sub	x26, x23, #0x1
0000000000576aa4	stp	xzr, xzr, [x28]
0000000000576aa8	str	x28, [sp, #0x248]
0000000000576aac	ldr	x8, [sp, #0xb0]
0000000000576ab0	ldr	x8, [x8]
0000000000576ab4	madd	x8, x23, x25, x8
0000000000576ab8	ldp	x21, x8, [x8]
0000000000576abc	cmp	x21, x8
0000000000576ac0	str	x23, [sp, #0xa8]
0000000000576ac4	b.eq	0x576d1c
0000000000576ac8	ldr	x8, [x21]
0000000000576acc	add	x1, x8, #0xa0
0000000000576ad0	add	x8, sp, #0xd0
0000000000576ad4	mov	x0, x19
0000000000576ad8	bl	__ZNK10ccRingInfo8GetBondsERK5ccSet
0000000000576adc	ldr	x8, [sp, #0xb0]
0000000000576ae0	ldr	x8, [x8]
0000000000576ae4	madd	x8, x26, x25, x8
0000000000576ae8	ldr	x23, [x8]
0000000000576aec	ldr	x8, [x8, #0x8]
0000000000576af0	cmp	x23, x8
0000000000576af4	b.eq	0x576cf8
0000000000576af8	ldr	x8, [x23]
0000000000576afc	add	x1, x8, #0xa0
0000000000576b00	sub	x8, x29, #0x100
0000000000576b04	mov	x0, x19
0000000000576b08	bl	__ZNK10ccRingInfo8GetBondsERK5ccSet
0000000000576b0c	sub	x0, x29, #0x100
0000000000576b10	add	x1, sp, #0xd0
0000000000576b14	bl	__ZNK5ccSet10IntersectsERKS_
0000000000576b18	cbz	w0, 0x576c10
0000000000576b1c	ldr	x12, [sp, #0x250]
0000000000576b20	cbz	x12, 0x576b6c
0000000000576b24	ldr	x8, [x23]
0000000000576b28	mov	x27, x28
0000000000576b2c	mov	x9, x12
0000000000576b30	mov	x10, x27
0000000000576b34	ldr	x11, [x12, #0x20]
0000000000576b38	add	x12, x12, #0x8
0000000000576b3c	cmp	x11, x8
0000000000576b40	csel	x12, x12, x9, lo
0000000000576b44	csel	x27, x27, x9, lo
0000000000576b48	ldr	x12, [x12]
0000000000576b4c	cbnz	x12, 0x576b2c
0000000000576b50	cmp	x27, x28
0000000000576b54	b.eq	0x576b6c
0000000000576b58	cmp	x11, x8
0000000000576b5c	csel	x9, x10, x9, lo
0000000000576b60	ldr	x9, [x9, #0x20]
0000000000576b64	cmp	x8, x9
0000000000576b68	b.hs	0x576c2c
0000000000576b6c	stp	xzr, xzr, [sp, #0x1f0]
0000000000576b70	str	xzr, [sp, #0x200]
0000000000576b74	mov	x0, x20
0000000000576b78	mov	w1, #0x1
0000000000576b7c	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP19COMPONENT_CANDIDATEEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
0000000000576b80	ldr	x8, [x21]
0000000000576b84	mov	x9, x0
0000000000576b88	str	x8, [x9], #0x8
0000000000576b8c	ldp	x11, x8, [sp, #0x1f0]
0000000000576b90	mov	x10, x0
0000000000576b94	cmp	x8, x11
0000000000576b98	b.eq	0x576bb0
0000000000576b9c	ldr	x12, [x8, #-0x8]!
0000000000576ba0	str	x12, [x10, #-0x8]!
0000000000576ba4	cmp	x8, x11
0000000000576ba8	b.ne	0x576b9c
0000000000576bac	ldr	x8, [sp, #0x1f0]
0000000000576bb0	add	x11, x0, x1, lsl #3
0000000000576bb4	stp	x10, x9, [sp, #0x1f0]
0000000000576bb8	str	x11, [sp, #0x200]
0000000000576bbc	cbz	x8, 0x576bc8
0000000000576bc0	mov	x0, x8
0000000000576bc4	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000576bc8	str	x23, [sp, #0x348]
0000000000576bcc	add	x0, sp, #0x248
0000000000576bd0	add	x3, sp, #0x348
0000000000576bd4	add	x4, sp, #0x330
0000000000576bd8	mov	x1, x23
0000000000576bdc	mov	x2, x24
0000000000576be0	bl	__ZNSt3__16__treeINS_12__value_typeIP19COMPONENT_CANDIDATENS_6vectorIS3_NS_9allocatorIS3_EEEEEENS_19__map_value_compareIS3_S8_NS_4lessIS3_EELb1EEENS5_IS8_EEE25__emplace_unique_key_argsIS3_JRKNS_21piecewise_construct_tENS_5tupleIJRKS3_EEENSJ_IJEEEEEENS_4pairINS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
0000000000576be4	add	x0, x0, #0x28
0000000000576be8	cmp	x0, x22
0000000000576bec	b.eq	0x576c00
0000000000576bf0	ldp	x1, x2, [sp, #0x1f0]
0000000000576bf4	sub	x8, x2, x1
0000000000576bf8	asr	x3, x8, #3
0000000000576bfc	bl	__ZNSt3__16vectorIP19COMPONENT_CANDIDATENS_9allocatorIS2_EEE18__assign_with_sizeB8ue170006IPS2_S7_EEvT_T0_l
0000000000576c00	ldr	x0, [sp, #0x1f0]
0000000000576c04	cbz	x0, 0x576c10
0000000000576c08	str	x0, [sp, #0x1f8]
0000000000576c0c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000576c10	sub	x0, x29, #0x100
0000000000576c14	bl	__ZN5ccSetD1Ev
0000000000576c18	add	x23, x23, #0x8
0000000000576c1c	ldr	x8, [sp, #0xb0]
0000000000576c20	ldr	x8, [x8]
0000000000576c24	madd	x8, x26, x25, x8
0000000000576c28	b	0x576aec
0000000000576c2c	mov	x0, x27
0000000000576c30	ldr	x9, [x0, #0x38]!
0000000000576c34	ldur	x8, [x0, #-0x8]
0000000000576c38	cmp	x8, x9
0000000000576c3c	b.eq	0x576c50
0000000000576c40	ldr	x9, [x21]
0000000000576c44	str	x9, [x8], #0x8
0000000000576c48	str	x8, [x27, #0x30]
0000000000576c4c	b	0x576c10
0000000000576c50	mov	x25, x20
0000000000576c54	mov	x20, x24
0000000000576c58	sub	x24, x0, #0x10
0000000000576c5c	ldr	x9, [x24]
0000000000576c60	sub	x8, x8, x9
0000000000576c64	asr	x22, x8, #3
0000000000576c68	add	x9, x22, #0x1
0000000000576c6c	lsr	x10, x9, #61
0000000000576c70	cbnz	x10, 0x578c30
0000000000576c74	asr	x10, x8, #2
0000000000576c78	cmp	x10, x9
0000000000576c7c	csel	x9, x10, x9, hi
0000000000576c80	mov	x10, #0x7ffffffffffffff8
0000000000576c84	cmp	x8, x10
0000000000576c88	mov	x8, #0x1fffffffffffffff
0000000000576c8c	csel	x1, x9, x8, lo
0000000000576c90	cbz	x1, 0x576c9c
0000000000576c94	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP19COMPONENT_CANDIDATEEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
0000000000576c98	b	0x576ca0
0000000000576c9c	mov	x0, #0x0
0000000000576ca0	add	x9, x0, x22, lsl #3
0000000000576ca4	ldr	x8, [x21]
0000000000576ca8	mov	x10, x9
0000000000576cac	str	x8, [x10], #0x8
0000000000576cb0	ldp	x11, x8, [x27, #0x28]
0000000000576cb4	add	x22, sp, #0x1f0
0000000000576cb8	cmp	x8, x11
0000000000576cbc	b.eq	0x576cd4
0000000000576cc0	ldr	x12, [x8, #-0x8]!
0000000000576cc4	str	x12, [x9, #-0x8]!
0000000000576cc8	cmp	x8, x11
0000000000576ccc	b.ne	0x576cc0
0000000000576cd0	ldr	x8, [x24]
0000000000576cd4	add	x11, x0, x1, lsl #3
0000000000576cd8	stp	x9, x10, [x27, #0x28]
0000000000576cdc	str	x11, [x27, #0x38]
0000000000576ce0	mov	x24, x20
0000000000576ce4	mov	x20, x25
0000000000576ce8	mov	w25, #0x18
0000000000576cec	cbz	x8, 0x576c10
0000000000576cf0	mov	x0, x8
0000000000576cf4	b	0x576c0c
0000000000576cf8	add	x0, sp, #0xd0
0000000000576cfc	bl	__ZN5ccSetD1Ev
0000000000576d00	add	x21, x21, #0x8
0000000000576d04	ldp	x23, x8, [sp, #0xa8]
0000000000576d08	ldr	x8, [x8]
0000000000576d0c	madd	x8, x23, x25, x8
0000000000576d10	ldr	x8, [x8, #0x8]
0000000000576d14	cmp	x21, x8
0000000000576d18	b.ne	0x576ac8
0000000000576d1c	ldp	x1, x8, [x29, #-0xa0]
0000000000576d20	cmp	x1, x8
0000000000576d24	b.eq	0x576d38
0000000000576d28	sub	x0, x29, #0xa0
0000000000576d2c	add	x2, sp, #0x248
0000000000576d30	bl	__ZNSt3__16vectorINS_3mapIP19COMPONENT_CANDIDATENS0_IS3_NS_9allocatorIS3_EEEENS_4lessIS3_EENS4_INS_4pairIKS3_S6_EEEEEENS4_ISD_EEE6insertENS_11__wrap_iterIPKSD_EERSH_
0000000000576d34	b	0x576d44
0000000000576d38	sub	x0, x29, #0xa0
0000000000576d3c	add	x1, sp, #0x248
0000000000576d40	bl	__ZNSt3__16vectorINS_3mapIP19COMPONENT_CANDIDATENS0_IS3_NS_9allocatorIS3_EEEENS_4lessIS3_EENS4_INS_4pairIKS3_S6_EEEEEENS4_ISD_EEE9push_backB8ue170006ERKSD_
0000000000576d44	ldr	x1, [sp, #0x250]
0000000000576d48	add	x0, sp, #0x248
0000000000576d4c	bl	__ZNSt3__16__treeINS_12__value_typeIP19COMPONENT_CANDIDATENS_6vectorIS3_NS_9allocatorIS3_EEEEEENS_19__map_value_compareIS3_S8_NS_4lessIS3_EELb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
0000000000576d50	cmp	x23, #0x1
0000000000576d54	mov	x23, x26
0000000000576d58	b.gt	0x576aa0
0000000000576d5c	ldr	x25, [sp, #0xb0]
0000000000576d60	ldp	x8, x9, [x25]
0000000000576d64	ldp	x22, x20, [sp, #0x98]
0000000000576d68	str	xzr, [sp, #0x350]
0000000000576d6c	str	xzr, [sp, #0x348]
0000000000576d70	str	xzr, [sp, #0x358]
0000000000576d74	cmp	x9, x8
0000000000576d78	b.eq	0x578b88
0000000000576d7c	mov	x21, #0x0
0000000000576d80	add	x28, sp, #0x2a0
0000000000576d84	sub	x10, x20, x22
0000000000576d88	str	x10, [sp, #0x98]
0000000000576d8c	cmp	x10, #0x9
0000000000576d90	cset	w10, lo
0000000000576d94	str	w10, [sp, #0x54]
0000000000576d98	add	x10, sp, #0xd0
0000000000576d9c	add	x24, x10, #0x8
0000000000576da0	mov	x26, #-0x5555555555555556
0000000000576da4	movk	x26, #0xaaab
0000000000576da8	mov	w10, #0x18
0000000000576dac	madd	x10, x21, x10, x8
0000000000576db0	ldp	x20, x10, [x10]
0000000000576db4	cmp	x20, x10
0000000000576db8	b.eq	0x576fa4
0000000000576dbc	ldr	x8, [x20]
0000000000576dc0	ldr	w19, [x8, #0x1c0]
0000000000576dc4	stur	x20, [x29, #-0x100]
; ... (truncated 2239 instructions)
```

### `SNParentHydrideFusedRing::FindFusionLocants(COMPONENT_CANDIDATE const&, SNHydrideNumberingChoice const&, COMPONENT_CANDIDATE const&, SNHydrideNumberingChoice const&, int, bool) const`

- **符号原名**：`__ZNK24SNParentHydrideFusedRing17FindFusionLocantsERK19COMPONENT_CANDIDATERK24SNHydrideNumberingChoiceS2_S5_ib`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：1658 行

```asm
000000000057d7b0	stp	x28, x27, [sp, #-0x60]!
000000000057d7b4	stp	x26, x25, [sp, #0x10]
000000000057d7b8	stp	x24, x23, [sp, #0x20]
000000000057d7bc	stp	x22, x21, [sp, #0x30]
000000000057d7c0	stp	x20, x19, [sp, #0x40]
000000000057d7c4	stp	x29, x30, [sp, #0x50]
000000000057d7c8	add	x29, sp, #0x50
000000000057d7cc	sub	sp, sp, #0x800
000000000057d7d0	str	w6, [sp, #0xc]
000000000057d7d4	mov	x23, x5
000000000057d7d8	mov	x27, x4
000000000057d7dc	mov	x20, x3
000000000057d7e0	mov	x28, x2
000000000057d7e4	mov	x24, x1
000000000057d7e8	mov	x19, x0
000000000057d7ec	sub	x8, x29, #0x88
000000000057d7f0	stp	x8, x8, [x29, #-0x88]
000000000057d7f4	add	x8, x8, #0x18
000000000057d7f8	stp	xzr, x8, [x29, #-0x78]
000000000057d7fc	str	x8, [sp, #0x40]
000000000057d800	stp	x8, xzr, [x29, #-0x68]
000000000057d804	sub	x8, x29, #0xb8
000000000057d808	stp	x8, x8, [x29, #-0xb8]
000000000057d80c	add	x8, x8, #0x18
000000000057d810	stp	xzr, x8, [x29, #-0xa8]
000000000057d814	str	x8, [sp, #0x48]
000000000057d818	stp	x8, xzr, [x29, #-0x98]
000000000057d81c	ldr	x26, [x0, #0x518]
000000000057d820	mov	x0, x26
000000000057d824	mov	w1, #0x0
000000000057d828	bl	__ZNK10ccMolecule11GetRingInfoEN10ccRingInfo14PerceptionTypeE
000000000057d82c	mov	x22, x0
000000000057d830	ldr	w8, [x24, #0x1c0]
000000000057d834	str	w8, [sp, #0x54]
000000000057d838	add	x21, x24, #0xa0
000000000057d83c	add	x8, sp, #0x740
000000000057d840	mov	x1, x21
000000000057d844	bl	__ZNK10ccRingInfo8GetAtomsERK5ccSet
000000000057d848	str	x24, [sp, #0x58]
000000000057d84c	add	x8, sp, #0x6e8
000000000057d850	mov	x0, x22
000000000057d854	mov	x1, x21
000000000057d858	bl	__ZNK10ccRingInfo8GetBondsERK5ccSet
000000000057d85c	add	x24, x20, #0xa0
000000000057d860	add	x8, sp, #0x690
000000000057d864	mov	x0, x22
000000000057d868	mov	x1, x24
000000000057d86c	bl	__ZNK10ccRingInfo8GetAtomsERK5ccSet
000000000057d870	add	x8, sp, #0x638
000000000057d874	mov	x0, x22
000000000057d878	mov	x1, x24
000000000057d87c	bl	__ZNK10ccRingInfo8GetBondsERK5ccSet
000000000057d880	add	x8, sp, #0x5e0
000000000057d884	add	x0, sp, #0x638
000000000057d888	add	x1, sp, #0x6e8
000000000057d88c	bl	__ZNK5ccSetanERKS_
000000000057d890	add	x8, sp, #0x588
000000000057d894	add	x0, sp, #0x690
000000000057d898	add	x1, sp, #0x740
000000000057d89c	bl	__ZNK5ccSetanERKS_
000000000057d8a0	add	x0, x19, #0x308
000000000057d8a4	add	x8, sp, #0x480
000000000057d8a8	add	x1, sp, #0x690
000000000057d8ac	bl	__ZNK5ccSetmiERKS_
000000000057d8b0	add	x8, sp, #0x4d8
000000000057d8b4	add	x1, sp, #0x480
000000000057d8b8	mov	x0, x26
000000000057d8bc	bl	__Z10ccAlpha_AARK10ccMoleculeRK5ccSet
000000000057d8c0	add	x8, sp, #0x530
000000000057d8c4	add	x0, sp, #0x4d8
000000000057d8c8	add	x1, sp, #0x690
000000000057d8cc	bl	__ZNK5ccSetanERKS_
000000000057d8d0	add	x0, sp, #0x530
000000000057d8d4	add	x1, sp, #0x588
000000000057d8d8	bl	__ZNK5ccSeteqERKS_
000000000057d8dc	str	w0, [sp, #0x34]
000000000057d8e0	add	x0, sp, #0x530
000000000057d8e4	bl	__ZN5ccSetD1Ev
000000000057d8e8	add	x0, sp, #0x4d8
000000000057d8ec	bl	__ZN5ccSetD1Ev
000000000057d8f0	add	x0, sp, #0x480
000000000057d8f4	bl	__ZN5ccSetD1Ev
000000000057d8f8	add	x0, sp, #0x530
000000000057d8fc	mov	w1, #-0x1
000000000057d900	bl	__ZN5ccSetC1Ei
000000000057d904	ldr	w8, [x20, #0x1c0]
000000000057d908	cmp	w8, #0x1
000000000057d90c	cset	w19, eq
000000000057d910	ldr	x9, [sp, #0x58]
000000000057d914	ldrb	w8, [x9, #0x188]
000000000057d918	str	w23, [sp, #0x4]
000000000057d91c	cbz	w8, 0x57d92c
000000000057d920	mov	w8, #0x1
000000000057d924	str	w8, [sp, #0x8]
000000000057d928	b	0x57d9a0
000000000057d92c	ldr	w0, [x9, #0xf4]
000000000057d930	tbz	w0, #0x1f, 0x57d944
000000000057d934	mov	x0, x21
000000000057d938	bl	__ZNK5ccSet14CountTotalBitsEv
000000000057d93c	ldr	x8, [sp, #0x58]
000000000057d940	str	w0, [x8, #0xf4]
000000000057d944	cmp	w0, #0x1
000000000057d948	b.ne	0x57d99c
000000000057d94c	add	x0, sp, #0x740
000000000057d950	mov	w1, #-0x1
000000000057d954	bl	__ZNK5ccSet7NextMemEi
000000000057d958	mov	x1, x0
000000000057d95c	ldr	x8, [x26]
000000000057d960	ldr	x8, [x8, #0x198]
000000000057d964	mov	x0, x26
000000000057d968	blr	x8
000000000057d96c	ldr	w1, [x0, #0x14]
000000000057d970	add	x8, sp, #0x4d8
000000000057d974	mov	x0, x26
000000000057d978	mov	w2, #0x0
000000000057d97c	bl	__ZNK10ccMolecule14GetAtomsOfTypeEib
000000000057d980	add	x0, sp, #0x4d8
000000000057d984	add	x1, sp, #0x740
000000000057d988	bl	__ZNK5ccSet8ContainsERKS_
000000000057d98c	str	w0, [sp, #0x8]
000000000057d990	add	x0, sp, #0x4d8
000000000057d994	bl	__ZN5ccSetD1Ev
000000000057d998	b	0x57d9a0
000000000057d99c	str	wzr, [sp, #0x8]
000000000057d9a0	ldr	w8, [sp, #0x34]
000000000057d9a4	orr	w23, w19, w8
000000000057d9a8	cbz	w23, 0x57da34
000000000057d9ac	add	x0, sp, #0x588
000000000057d9b0	mov	w1, #-0x1
000000000057d9b4	bl	__ZNK5ccSet7NextMemEi
000000000057d9b8	str	w0, [sp, #0x3a8]
000000000057d9bc	cmn	w0, #0x1
000000000057d9c0	b.eq	0x57da34
000000000057d9c4	add	x8, sp, #0x480
000000000057d9c8	add	x1, sp, #0x3a8
000000000057d9cc	mov	x0, x26
000000000057d9d0	bl	__Z10ccAlpha_ABRK10ccMoleculeRKi
000000000057d9d4	add	x8, sp, #0x4d8
000000000057d9d8	add	x0, sp, #0x480
000000000057d9dc	add	x1, sp, #0x5e0
000000000057d9e0	bl	__ZNK5ccSetanERKS_
000000000057d9e4	ldr	w19, [sp, #0x52c]
000000000057d9e8	tbz	w19, #0x1f, 0x57d9fc
000000000057d9ec	add	x0, sp, #0x4d8
000000000057d9f0	bl	__ZNK5ccSet14CountTotalBitsEv
000000000057d9f4	mov	x19, x0
000000000057d9f8	str	w0, [sp, #0x52c]
000000000057d9fc	add	x0, sp, #0x4d8
000000000057da00	bl	__ZN5ccSetD1Ev
000000000057da04	add	x0, sp, #0x480
000000000057da08	bl	__ZN5ccSetD1Ev
000000000057da0c	cmp	w19, #0x1
000000000057da10	b.ne	0x57da24
000000000057da14	ldr	w1, [sp, #0x3a8]
000000000057da18	add	x0, sp, #0x530
000000000057da1c	mov	w2, #0x1
000000000057da20	bl	__ZN5ccSet6SetMemEib
000000000057da24	ldr	w1, [sp, #0x3a8]
000000000057da28	add	x0, sp, #0x588
000000000057da2c	bl	__ZNK5ccSet7NextMemEi
000000000057da30	b	0x57d9b8
000000000057da34	stp	x24, x21, [sp, #0x18]
000000000057da38	str	x22, [sp, #0x38]
000000000057da3c	str	x20, [sp, #0x28]
000000000057da40	ldr	x24, [x20, #0xf8]
000000000057da44	ldr	x8, [sp, #0x58]
000000000057da48	ldr	x22, [x8, #0xf8]
000000000057da4c	add	x8, sp, #0x468
000000000057da50	str	x8, [sp, #0x468]
000000000057da54	str	x8, [sp, #0x470]
000000000057da58	str	xzr, [sp, #0x478]
000000000057da5c	add	x8, sp, #0x450
000000000057da60	str	x8, [sp, #0x450]
000000000057da64	str	x8, [sp, #0x458]
000000000057da68	str	xzr, [sp, #0x460]
000000000057da6c	add	x8, sp, #0x438
000000000057da70	str	x8, [sp, #0x438]
000000000057da74	str	x8, [sp, #0x440]
000000000057da78	str	xzr, [sp, #0x448]
000000000057da7c	add	x8, sp, #0x420
000000000057da80	str	x8, [sp, #0x420]
000000000057da84	str	x8, [sp, #0x428]
000000000057da88	str	xzr, [sp, #0x430]
000000000057da8c	add	x8, sp, #0x408
000000000057da90	str	x8, [sp, #0x408]
000000000057da94	str	x8, [sp, #0x410]
000000000057da98	str	xzr, [sp, #0x418]
000000000057da9c	add	x0, sp, #0x4d8
000000000057daa0	mov	w1, #-0x1
000000000057daa4	bl	__ZN5ccSetC1Ei
000000000057daa8	ldr	x8, [x24, #0x258]
000000000057daac	add	x21, x24, #0x260
000000000057dab0	cmp	x8, #0x0
000000000057dab4	csel	x8, x21, x8, eq
000000000057dab8	add	x0, x8, #0x410
000000000057dabc	mov	w1, #-0x1
000000000057dac0	bl	__ZNK5ccSet7NextMemEi
000000000057dac4	str	w0, [sp, #0x404]
000000000057dac8	cmn	w0, #0x1
000000000057dacc	b.eq	0x57db10
000000000057dad0	ldr	x8, [x24]
000000000057dad4	ldr	x8, [x8, #0x58]
000000000057dad8	add	x1, sp, #0x404
000000000057dadc	mov	x0, x24
000000000057dae0	blr	x8
000000000057dae4	mov	x1, x0
000000000057dae8	add	x0, sp, #0x4d8
000000000057daec	mov	w2, #0x1
000000000057daf0	bl	__ZN5ccSet6SetMemEib
000000000057daf4	ldr	x8, [x24, #0x258]
000000000057daf8	cmp	x8, #0x0
000000000057dafc	csel	x8, x21, x8, eq
000000000057db00	add	x0, x8, #0x410
000000000057db04	ldr	w1, [sp, #0x404]
000000000057db08	bl	__ZNK5ccSet7NextMemEi
000000000057db0c	b	0x57dac4
000000000057db10	ldr	w0, [sp, #0x634]
000000000057db14	tbz	w0, #0x1f, 0x57db24
000000000057db18	add	x0, sp, #0x5e0
000000000057db1c	bl	__ZNK5ccSet14CountTotalBitsEv
000000000057db20	str	w0, [sp, #0x634]
000000000057db24	cmp	w0, #0x1
000000000057db28	b.ne	0x57db40
000000000057db2c	add	x0, sp, #0x5e0
000000000057db30	mov	w1, #-0x1
000000000057db34	bl	__ZNK5ccSet7NextMemEi
000000000057db38	mov	x25, x0
000000000057db3c	b	0x57dfe0
000000000057db40	add	x0, sp, #0x480
000000000057db44	mov	w1, #-0x1
000000000057db48	bl	__ZN5ccSetC1Ei
000000000057db4c	add	x0, sp, #0x5e0
000000000057db50	mov	w1, #-0x1
000000000057db54	bl	__ZNK5ccSet7NextMemEi
000000000057db58	str	w0, [sp, #0x404]
000000000057db5c	cmn	w0, #0x1
000000000057db60	b.eq	0x57dc10
000000000057db64	add	x8, sp, #0x350
000000000057db68	add	x1, sp, #0x404
000000000057db6c	mov	x0, x26
000000000057db70	bl	__Z10ccAlpha_BARK10ccMoleculeRKi
000000000057db74	add	x8, sp, #0x3a8
000000000057db78	add	x0, sp, #0x350
000000000057db7c	add	x1, sp, #0x588
000000000057db80	bl	__ZNK5ccSetanERKS_
000000000057db84	add	x0, sp, #0x350
000000000057db88	bl	__ZN5ccSetD1Ev
000000000057db8c	add	x8, sp, #0x2f8
000000000057db90	add	x1, sp, #0x3a8
000000000057db94	mov	x0, x26
; ... (truncated 1408 instructions)
```

### `SNParentHydrideFusedRing::ConstructName(BEST_FUSION_LOCANTS const&, bool)`

- **符号原名**：`__ZN24SNParentHydrideFusedRing13ConstructNameERK19BEST_FUSION_LOCANTSb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：1140 行

```asm
000000000057355c	stp	x28, x27, [sp, #-0x60]!
0000000000573560	stp	x26, x25, [sp, #0x10]
0000000000573564	stp	x24, x23, [sp, #0x20]
0000000000573568	stp	x22, x21, [sp, #0x30]
000000000057356c	stp	x20, x19, [sp, #0x40]
0000000000573570	stp	x29, x30, [sp, #0x50]
0000000000573574	add	x29, sp, #0x50
0000000000573578	sub	sp, sp, #0x210
000000000057357c	mov	x22, x2
0000000000573580	mov	x19, x1
0000000000573584	mov	x21, x0
0000000000573588	mov	x25, x8
000000000057358c	adrp	x1, 930 ; 0x915000
0000000000573590	add	x1, x1, #0x2f9 ; literal pool for: ""
0000000000573594	mov	x0, x8
0000000000573598	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000057359c	sub	x8, x29, #0x70
00000000005735a0	add	x26, x8, #0x8
00000000005735a4	stp	xzr, xzr, [x29, #-0x68]
00000000005735a8	stur	x26, [x29, #-0x70]
00000000005735ac	ldr	x24, [x19, #0x78]
00000000005735b0	str	x19, [sp, #0x30]
00000000005735b4	add	x20, x19, #0x80
00000000005735b8	cmp	x24, x20
00000000005735bc	b.eq	0x573638
00000000005735c0	mov	w23, #0x1
00000000005735c4	ldp	x8, x9, [x24, #0x28]
00000000005735c8	cmp	x9, x8
00000000005735cc	b.eq	0x573600
00000000005735d0	mov	x19, #0x0
00000000005735d4	ldr	x8, [x8, x19, lsl #3]
00000000005735d8	stp	x8, x23, [x29, #-0x100]
00000000005735dc	sub	x0, x29, #0x70
00000000005735e0	sub	x1, x29, #0x100
00000000005735e4	sub	x2, x29, #0x100
00000000005735e8	bl	__ZNSt3__16__treeINS_12__value_typeIP19COMPONENT_CANDIDATEbEENS_19__map_value_compareIS3_S4_NS_4lessIS3_EELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIS3_JNS_4pairIS3_bEEEEENSD_INS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
00000000005735ec	add	x19, x19, #0x1
00000000005735f0	ldp	x8, x9, [x24, #0x28]
00000000005735f4	sub	x9, x9, x8
00000000005735f8	cmp	x19, x9, asr #3
00000000005735fc	b.lo	0x5735d4
0000000000573600	ldr	x9, [x24, #0x8]
0000000000573604	cbz	x9, 0x573618
0000000000573608	mov	x8, x9
000000000057360c	ldr	x9, [x9]
0000000000573610	cbnz	x9, 0x573608
0000000000573614	b	0x57362c
0000000000573618	ldr	x8, [x24, #0x10]
000000000057361c	ldr	x9, [x8]
0000000000573620	cmp	x9, x24
0000000000573624	mov	x24, x8
0000000000573628	b.ne	0x573618
000000000057362c	mov	x24, x8
0000000000573630	cmp	x8, x20
0000000000573634	b.ne	0x5735c4
0000000000573638	sub	x8, x29, #0x88
000000000057363c	add	x28, x8, #0x8
0000000000573640	stp	xzr, xzr, [x29, #-0x80]
0000000000573644	stur	x28, [x29, #-0x88]
0000000000573648	ldr	x8, [sp, #0x30]
000000000057364c	add	x23, x8, #0x18
0000000000573650	ldr	x19, [x8, #0x20]
0000000000573654	cmp	x19, x23
0000000000573658	b.eq	0x573680
000000000057365c	add	x8, x19, #0x10
0000000000573660	ldr	x9, [x19, #0x28]
0000000000573664	stp	x9, x8, [x29, #-0x100]
0000000000573668	sub	x0, x29, #0x88
000000000057366c	sub	x1, x29, #0x100
0000000000573670	sub	x2, x29, #0x100
0000000000573674	bl	__ZNSt3__16__treeINS_12__value_typeIP19COMPONENT_CANDIDATEPK13FUSIONLOCANTSEENS_19__map_value_compareIS3_S7_NS_4lessIS3_EELb1EEENS_9allocatorIS7_EEE25__emplace_unique_key_argsIS3_JNS_4pairIS3_S6_EEEEENSG_INS_15__tree_iteratorIS7_PNS_11__tree_nodeIS7_PvEElEEbEERKT_DpOT0_
0000000000573678	ldr	x19, [x19, #0x8]
000000000057367c	b	0x573654
0000000000573680	str	x23, [sp, #0x38]
0000000000573684	stp	x26, x25, [sp, #0x18]
0000000000573688	tbz	w22, #0x0, 0x573798
000000000057368c	ldr	x8, [sp, #0x30]
0000000000573690	ldr	x27, [x8, #0x48]
0000000000573694	add	x24, x8, #0x50
0000000000573698	cmp	x27, x24
000000000057369c	b.eq	0x573798
00000000005736a0	add	x22, x21, #0x7a0
00000000005736a4	add	x23, x21, #0x7b0
00000000005736a8	mov	x25, #0x7ffffffffffffff8
00000000005736ac	mov	x26, #0x1fffffffffffffff
00000000005736b0	ldr	x8, [x21, #0x7a8]
00000000005736b4	ldr	x9, [x21, #0x7b0]
00000000005736b8	cmp	x8, x9
00000000005736bc	b.eq	0x5736d0
00000000005736c0	ldr	x9, [x27, #0x20]
00000000005736c4	str	x9, [x8], #0x8
00000000005736c8	str	x8, [x21, #0x7a8]
00000000005736cc	b	0x573760
00000000005736d0	ldr	x9, [x22]
00000000005736d4	sub	x8, x8, x9
00000000005736d8	asr	x19, x8, #3
00000000005736dc	add	x9, x19, #0x1
00000000005736e0	lsr	x10, x9, #61
00000000005736e4	cbnz	x10, 0x5745b8
00000000005736e8	asr	x10, x8, #2
00000000005736ec	cmp	x10, x9
00000000005736f0	csel	x9, x10, x9, hi
00000000005736f4	cmp	x8, x25
00000000005736f8	csel	x1, x9, x26, lo
00000000005736fc	cbz	x1, 0x57370c
0000000000573700	mov	x0, x23
0000000000573704	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP19COMPONENT_CANDIDATEEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
0000000000573708	b	0x573710
000000000057370c	mov	x0, #0x0
0000000000573710	add	x9, x0, x19, lsl #3
0000000000573714	ldr	x8, [x27, #0x20]
0000000000573718	mov	x10, x9
000000000057371c	str	x8, [x10], #0x8
0000000000573720	ldr	x8, [x21, #0x7a8]
0000000000573724	ldr	x11, [x21, #0x7a0]
0000000000573728	cmp	x8, x11
000000000057372c	b.eq	0x573744
0000000000573730	ldr	x12, [x8, #-0x8]!
0000000000573734	str	x12, [x9, #-0x8]!
0000000000573738	cmp	x8, x11
000000000057373c	b.ne	0x573730
0000000000573740	ldr	x8, [x22]
0000000000573744	str	x9, [x21, #0x7a0]
0000000000573748	add	x9, x0, x1, lsl #3
000000000057374c	str	x10, [x21, #0x7a8]
0000000000573750	str	x9, [x21, #0x7b0]
0000000000573754	cbz	x8, 0x573760
0000000000573758	mov	x0, x8
000000000057375c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000573760	ldr	x9, [x27, #0x8]
0000000000573764	cbz	x9, 0x573778
0000000000573768	mov	x8, x9
000000000057376c	ldr	x9, [x9]
0000000000573770	cbnz	x9, 0x573768
0000000000573774	b	0x57378c
0000000000573778	ldr	x8, [x27, #0x10]
000000000057377c	ldr	x9, [x8]
0000000000573780	cmp	x9, x27
0000000000573784	mov	x27, x8
0000000000573788	b.ne	0x573778
000000000057378c	mov	x27, x8
0000000000573790	cmp	x8, x24
0000000000573794	b.ne	0x5736b0
0000000000573798	ldr	x9, [sp, #0x30]
000000000057379c	ldp	x9, x8, [x9]
00000000005737a0	sub	x8, x8, x9
00000000005737a4	asr	x10, x8, #3
00000000005737a8	mov	x8, #-0x5555555555555556
00000000005737ac	movk	x8, #0xaaab
00000000005737b0	mul	x10, x10, x8
00000000005737b4	cmp	x10, #0x2
00000000005737b8	b.lo	0x5737f0
00000000005737bc	ldr	x9, [x9, #0x20]
00000000005737c0	ldp	x9, x10, [x9, #0x10]
00000000005737c4	sub	x10, x10, x9
00000000005737c8	asr	x10, x10, #4
00000000005737cc	mul	x8, x10, x8
00000000005737d0	cmp	x8, #0x2
00000000005737d4	ldr	x19, [sp, #0x38]
00000000005737d8	b.lo	0x573800
00000000005737dc	ldr	x8, [x9, #0x28]
00000000005737e0	cmp	x8, #0x0
00000000005737e4	cset	w8, ne
00000000005737e8	str	w8, [sp, #0x14]
00000000005737ec	b	0x573804
00000000005737f0	str	wzr, [sp, #0x14]
00000000005737f4	ldp	x24, x25, [sp, #0x18]
00000000005737f8	ldr	x19, [sp, #0x38]
00000000005737fc	b	0x573808
0000000000573800	str	wzr, [sp, #0x14]
0000000000573804	ldp	x24, x25, [sp, #0x18]
0000000000573808	ldr	x8, [sp, #0x30]
000000000057380c	ldr	x22, [x8, #0x20]
0000000000573810	cmp	x22, x19
0000000000573814	b.eq	0x574580
0000000000573818	ldr	x8, [sp, #0x30]
000000000057381c	add	x26, x8, #0x50
0000000000573820	add	x23, x8, #0x98
0000000000573824	add	x8, x8, #0xb0
0000000000573828	str	x8, [sp, #0x28]
000000000057382c	str	x26, [sp, #0x8]
0000000000573830	str	x23, [sp, #0x40]
0000000000573834	ldur	x12, [x29, #-0x68]
0000000000573838	cbz	x12, 0x573884
000000000057383c	ldr	x8, [x22, #0x28]
0000000000573840	mov	x13, x24
0000000000573844	mov	x9, x12
0000000000573848	mov	x10, x13
000000000057384c	ldr	x11, [x12, #0x20]
0000000000573850	add	x12, x12, #0x8
0000000000573854	cmp	x11, x8
0000000000573858	csel	x12, x12, x9, lo
000000000057385c	csel	x13, x13, x9, lo
0000000000573860	ldr	x12, [x12]
0000000000573864	cbnz	x12, 0x573844
0000000000573868	cmp	x13, x24
000000000057386c	b.eq	0x573884
0000000000573870	cmp	x11, x8
0000000000573874	csel	x9, x10, x9, lo
0000000000573878	ldr	x9, [x9, #0x20]
000000000057387c	cmp	x8, x9
0000000000573880	b.hs	0x574524
0000000000573884	ldr	x10, [x26]
0000000000573888	cbz	x10, 0x5738c4
000000000057388c	ldr	x9, [x22, #0x28]
0000000000573890	mov	x8, x26
0000000000573894	ldr	x11, [x10, #0x20]
0000000000573898	add	x12, x10, #0x8
000000000057389c	cmp	x11, x9
00000000005738a0	csel	x11, x12, x10, lo
00000000005738a4	csel	x8, x8, x10, lo
00000000005738a8	ldr	x10, [x11]
00000000005738ac	cbnz	x10, 0x573894
00000000005738b0	cmp	x8, x26
00000000005738b4	b.eq	0x5738c4
00000000005738b8	ldr	x10, [x8, #0x20]
00000000005738bc	cmp	x9, x10
00000000005738c0	b.hs	0x5739d0
00000000005738c4	mov	w27, #0x1
00000000005738c8	add	x8, x22, #0x10
00000000005738cc	str	x8, [sp, #0x48]
00000000005738d0	ldr	x9, [x20]
00000000005738d4	cbz	x9, 0x573910
00000000005738d8	ldr	x8, [x22, #0x28]
00000000005738dc	mov	x21, x20
00000000005738e0	ldr	x10, [x9, #0x20]
00000000005738e4	add	x11, x9, #0x8
00000000005738e8	cmp	x10, x8
00000000005738ec	csel	x10, x11, x9, lo
00000000005738f0	csel	x21, x21, x9, lo
00000000005738f4	ldr	x9, [x10]
00000000005738f8	cbnz	x9, 0x5738e0
00000000005738fc	cmp	x21, x20
0000000000573900	b.eq	0x573910
0000000000573904	ldr	x9, [x21, #0x20]
0000000000573908	cmp	x8, x9
000000000057390c	b.hs	0x5739d8
0000000000573910	cbz	w27, 0x573980
0000000000573914	ldr	x10, [x23]
0000000000573918	cbz	x10, 0x573954
000000000057391c	ldr	x9, [x22, #0x28]
0000000000573920	mov	x8, x23
0000000000573924	ldr	x11, [x10, #0x20]
0000000000573928	add	x12, x10, #0x8
000000000057392c	cmp	x11, x9
0000000000573930	csel	x11, x12, x10, lo
0000000000573934	csel	x8, x8, x10, lo
0000000000573938	ldr	x10, [x11]
000000000057393c	cbnz	x10, 0x573924
0000000000573940	cmp	x8, x23
; ... (truncated 890 instructions)
```

### `SNParentHydrideFusedRing::GetParentRingSet(ccSet const&, std::__1::vector<std::__1::pair<ccSet, int>, std::__1::allocator<std::__1::pair<ccSet, int>>>&) const`

- **符号原名**：`__ZNK24SNParentHydrideFusedRing16GetParentRingSetERK5ccSetRNSt3__16vectorINS3_4pairIS0_iEENS3_9allocatorIS6_EEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：789 行

```asm
000000000056fb84	stp	x28, x27, [sp, #-0x60]!
000000000056fb88	stp	x26, x25, [sp, #0x10]
000000000056fb8c	stp	x24, x23, [sp, #0x20]
000000000056fb90	stp	x22, x21, [sp, #0x30]
000000000056fb94	stp	x20, x19, [sp, #0x40]
000000000056fb98	stp	x29, x30, [sp, #0x50]
000000000056fb9c	add	x29, sp, #0x50
000000000056fba0	sub	sp, sp, #0xb60
000000000056fba4	stp	x2, x0, [sp, #0x8]
000000000056fba8	mov	x19, x1
000000000056fbac	stp	xzr, xzr, [x29, #-0x70]
000000000056fbb0	stur	xzr, [x29, #-0x60]
000000000056fbb4	ldr	x22, [x0, #0x518]
000000000056fbb8	mov	x0, x22
000000000056fbbc	bl	__Z13ccGetRingInfoRK10ccMolecule
000000000056fbc0	mov	x23, x0
000000000056fbc4	sub	x0, x29, #0xc8
000000000056fbc8	mov	w1, #-0x1
000000000056fbcc	bl	__ZN5ccSetC1Ei
000000000056fbd0	add	x8, sp, #0xa90
000000000056fbd4	mov	x0, x23
000000000056fbd8	mov	x1, x19
000000000056fbdc	bl	__ZNK10ccRingInfo8GetAtomsERK5ccSet
000000000056fbe0	add	x8, sp, #0xa38
000000000056fbe4	mov	x0, x23
000000000056fbe8	mov	x1, x19
000000000056fbec	bl	__ZNK10ccRingInfo8GetBondsERK5ccSet
000000000056fbf0	bl	__ZN10StructName8InstanceEv
000000000056fbf4	bl	__ZN10StructName35GetRingFusionParentStructureQueriesEv
000000000056fbf8	str	x0, [sp, #0x20]
000000000056fbfc	mov	w0, #0x118
000000000056fc00	bl	0x889298 ; symbol stub for: __Znwm
000000000056fc04	mov	x19, x0
000000000056fc08	strb	wzr, [sp]
000000000056fc0c	add	x2, sp, #0xa90
000000000056fc10	add	x3, sp, #0xa38
000000000056fc14	sub	x6, x29, #0x70
000000000056fc18	mov	x1, x22
000000000056fc1c	mov	x4, #0x0
000000000056fc20	mov	x5, #0x0
000000000056fc24	mov	x7, #0x0
000000000056fc28	bl	__ZN10ccMoleculeC1ERKS_RK5ccSetPS3_PNSt3__16vectorIiNS6_9allocatorIiEEEESB_SB_SB_b
000000000056fc2c	ldr	x8, [x19]
000000000056fc30	ldr	x8, [x8, #0x130]
000000000056fc34	str	x19, [sp, #0x48]
000000000056fc38	mov	x0, x19
000000000056fc3c	blr	x8
000000000056fc40	cmp	w0, #0x1
000000000056fc44	b.lt	0x56fc90
000000000056fc48	add	w19, w0, #0x1
000000000056fc4c	ldr	x20, [sp, #0x48]
000000000056fc50	sub	w22, w19, #0x2
000000000056fc54	ldr	x8, [x20]
000000000056fc58	ldr	x8, [x8, #0x190]
000000000056fc5c	mov	x0, x20
000000000056fc60	mov	x1, x22
000000000056fc64	blr	x8
000000000056fc68	str	wzr, [x0, #0x30]
000000000056fc6c	ldr	x8, [x20]
000000000056fc70	ldr	x8, [x8, #0x190]
000000000056fc74	mov	x0, x20
000000000056fc78	mov	x1, x22
000000000056fc7c	blr	x8
000000000056fc80	str	wzr, [x0, #0x3c]
000000000056fc84	sub	w19, w19, #0x1
000000000056fc88	cmp	w19, #0x1
000000000056fc8c	b.hi	0x56fc50
000000000056fc90	ldr	x0, [sp, #0x48]
000000000056fc94	ldr	x8, [x0]
000000000056fc98	ldr	x8, [x8, #0x138]
000000000056fc9c	blr	x8
000000000056fca0	cmp	w0, #0x1
000000000056fca4	ldr	x22, [sp, #0x10]
000000000056fca8	b.lt	0x56fcd8
000000000056fcac	add	w19, w0, #0x1
000000000056fcb0	mov	w20, #0x1
000000000056fcb4	sub	w1, w19, #0x2
000000000056fcb8	ldr	x0, [sp, #0x48]
000000000056fcbc	ldr	x8, [x0]
000000000056fcc0	ldr	x8, [x8, #0x1a0]
000000000056fcc4	blr	x8
000000000056fcc8	str	w20, [x0, #0x1c]
000000000056fccc	sub	w19, w19, #0x1
000000000056fcd0	cmp	w19, #0x1
000000000056fcd4	b.hi	0x56fcb4
000000000056fcd8	ldr	x0, [sp, #0x48]
000000000056fcdc	ldr	x8, [x0]
000000000056fce0	ldr	x8, [x8, #0x28]
000000000056fce4	blr	x8
000000000056fce8	ldr	x8, [sp, #0x20]
000000000056fcec	ldp	x19, x8, [x8]
000000000056fcf0	cmp	x19, x8
000000000056fcf4	b.eq	0x570550
000000000056fcf8	str	wzr, [sp, #0x28]
000000000056fcfc	add	x8, sp, #0x268
000000000056fd00	add	x9, x8, #0x8
000000000056fd04	add	x8, sp, #0x280
000000000056fd08	add	x8, x8, #0x698
000000000056fd0c	stp	x8, x9, [sp, #0x38]
000000000056fd10	add	x21, sp, #0x1b8
000000000056fd14	add	x25, sp, #0xa8
000000000056fd18	mov	x0, x22
000000000056fd1c	bl	__ZNK15SNParentHydride10GetTimeoutEv
000000000056fd20	bl	__ZN3S2N12CheckTimeoutEPK14csTimeout_Base
000000000056fd24	ldr	x0, [x19]
000000000056fd28	ldr	x1, [sp, #0x48]
000000000056fd2c	mov	w2, #0x0
000000000056fd30	bl	__ZNK18SNQueryGroupConfig18QualifiesForSearchERK10ccMoleculeb
000000000056fd34	tbz	w0, #0x0, 0x570530
000000000056fd38	ldr	x1, [x19]
000000000056fd3c	add	x0, sp, #0x280
000000000056fd40	bl	__ZN12SNQueryGroupC1ERK18SNQueryGroupConfig
000000000056fd44	str	x19, [sp, #0x18]
000000000056fd48	add	x0, sp, #0x280
000000000056fd4c	ldr	x1, [sp, #0x48]
000000000056fd50	mov	x2, #0x0
000000000056fd54	mov	x3, #0x0
000000000056fd58	mov	x4, #0x0
000000000056fd5c	mov	x5, #0x0
000000000056fd60	bl	__ZN12SNQueryGroup12MatchesQueryERK10ccMoleculePK5ccSetS5_PKiS5_
000000000056fd64	cbz	w0, 0x570524
000000000056fd68	ldr	x8, [sp, #0x40]
000000000056fd6c	stp	xzr, xzr, [x8]
000000000056fd70	str	x8, [sp, #0x268]
000000000056fd74	ldr	x26, [sp, #0x910]
000000000056fd78	ldr	x8, [sp, #0x38]
000000000056fd7c	cmp	x26, x8
000000000056fd80	b.eq	0x570230
000000000056fd84	str	wzr, [sp, #0x2c]
000000000056fd88	mov	x22, #0x0
000000000056fd8c	stp	xzr, xzr, [sp, #0x100]
000000000056fd90	str	xzr, [sp, #0x110]
000000000056fd94	ldp	x27, x8, [x26, #0x28]
000000000056fd98	cmp	x27, x8
000000000056fd9c	b.eq	0x570194
000000000056fda0	add	x8, x26, #0x20
000000000056fda4	str	x8, [sp, #0x30]
000000000056fda8	add	x1, x27, #0x10
000000000056fdac	add	x0, sp, #0x158
000000000056fdb0	bl	__ZN5ccSetC1ERKS_
000000000056fdb4	ldp	x8, x9, [x27, #0xf0]
000000000056fdb8	cmp	x8, x9
000000000056fdbc	b.eq	0x56fdd0
000000000056fdc0	ldr	w1, [x27, #0x8]
000000000056fdc4	add	x0, sp, #0x158
000000000056fdc8	mov	w2, #0x1
000000000056fdcc	bl	__ZN5ccSet6SetMemEib
000000000056fdd0	ldp	x24, x8, [sp, #0x100]
000000000056fdd4	cmp	x24, x8
000000000056fdd8	b.eq	0x570048
000000000056fddc	mov	w19, #0x1
000000000056fde0	add	x1, x24, #0x10
000000000056fde4	add	x0, sp, #0x210
000000000056fde8	bl	__ZN5ccSetC1ERKS_
000000000056fdec	ldp	x8, x9, [x24, #0xf0]
000000000056fdf0	cmp	x8, x9
000000000056fdf4	b.eq	0x56fe08
000000000056fdf8	ldr	w1, [x24, #0x8]
000000000056fdfc	add	x0, sp, #0x210
000000000056fe00	mov	w2, #0x1
000000000056fe04	bl	__ZN5ccSet6SetMemEib
000000000056fe08	add	x0, sp, #0x210
000000000056fe0c	add	x1, sp, #0x158
000000000056fe10	bl	__ZNK5ccSeteqERKS_
000000000056fe14	cbnz	w0, 0x570100
000000000056fe18	add	x8, sp, #0x1b8
000000000056fe1c	add	x0, sp, #0x210
000000000056fe20	add	x1, sp, #0x158
000000000056fe24	bl	__ZNK5ccSetanERKS_
000000000056fe28	ldr	w28, [sp, #0x20c]
000000000056fe2c	tbz	w28, #0x1f, 0x56fe40
000000000056fe30	add	x0, sp, #0x1b8
000000000056fe34	bl	__ZNK5ccSet14CountTotalBitsEv
000000000056fe38	mov	x28, x0
000000000056fe3c	str	w0, [sp, #0x20c]
000000000056fe40	add	x0, sp, #0x1b8
000000000056fe44	bl	__ZN5ccSetD1Ev
000000000056fe48	cmp	w28, #0x2
000000000056fe4c	b.lt	0x57002c
000000000056fe50	cbnz	x22, 0x56fea4
000000000056fe54	mov	w0, #0x20
000000000056fe58	bl	0x889298 ; symbol stub for: __Znwm
000000000056fe5c	mov	x28, x0
000000000056fe60	str	wzr, [sp, #0x1b8]
000000000056fe64	add	x2, sp, #0x1b8
000000000056fe68	ldr	x1, [sp, #0x48]
000000000056fe6c	mov	x3, #0x0
000000000056fe70	mov	x4, #0x0
000000000056fe74	mov	w5, #0x0
000000000056fe78	mov	x6, #0x0
000000000056fe7c	mov	x7, #0x0
000000000056fe80	bl	__ZN10ccSymmetryC1ERK10ccMoleculeRKjPK5ccSetS7_tPK14ccColoringDataSA_
000000000056fe84	mov	x22, x28
000000000056fe88	mov	x0, x28
000000000056fe8c	mov	w1, #0x0
000000000056fe90	bl	__ZNK10ccSymmetry8PerceiveEb
000000000056fe94	ldr	x8, [sp, #0x48]
000000000056fe98	ldr	x0, [x8, #0x48]
000000000056fe9c	mov	x22, x28
000000000056fea0	bl	__ZN3S2N12CheckTimeoutEPK14csTimeout_Base
000000000056fea4	stp	x21, x21, [sp, #0x1b8]
000000000056fea8	str	xzr, [sp, #0x1c8]
000000000056feac	stp	x25, x25, [sp, #0xa8]
000000000056feb0	str	xzr, [sp, #0xb8]
000000000056feb4	add	x0, sp, #0x210
000000000056feb8	mov	w1, #-0x1
000000000056febc	bl	__ZNK5ccSet7NextMemEi
000000000056fec0	mov	x28, x0
000000000056fec4	cmn	w28, #0x1
000000000056fec8	b.eq	0x56ff18
000000000056fecc	mov	x0, x22
000000000056fed0	mov	x1, x28
000000000056fed4	bl	__ZNK10ccSymmetry16AtomsOrbitNumberEi
000000000056fed8	mov	x20, x0
000000000056fedc	mov	w0, #0x18
000000000056fee0	bl	0x889298 ; symbol stub for: __Znwm
000000000056fee4	str	w20, [x0, #0x10]
000000000056fee8	ldr	x8, [sp, #0x1b8]
000000000056feec	stp	x8, x21, [x0]
000000000056fef0	str	x0, [x8, #0x8]
000000000056fef4	ldr	x8, [sp, #0x1c8]
000000000056fef8	add	x8, x8, #0x1
000000000056fefc	str	x0, [sp, #0x1b8]
000000000056ff00	str	x8, [sp, #0x1c8]
000000000056ff04	add	x0, sp, #0x210
000000000056ff08	mov	x1, x28
000000000056ff0c	bl	__ZNK5ccSet7NextMemEi
000000000056ff10	mov	x28, x0
000000000056ff14	b	0x56fec4
000000000056ff18	add	x0, sp, #0x158
000000000056ff1c	mov	w1, #-0x1
000000000056ff20	bl	__ZNK5ccSet7NextMemEi
000000000056ff24	mov	x28, x0
000000000056ff28	cmn	w28, #0x1
000000000056ff2c	b.eq	0x56ff7c
000000000056ff30	mov	x0, x22
000000000056ff34	mov	x1, x28
000000000056ff38	bl	__ZNK10ccSymmetry16AtomsOrbitNumberEi
000000000056ff3c	mov	x20, x0
000000000056ff40	mov	w0, #0x18
000000000056ff44	bl	0x889298 ; symbol stub for: __Znwm
000000000056ff48	str	w20, [x0, #0x10]
000000000056ff4c	ldr	x8, [sp, #0xa8]
000000000056ff50	stp	x8, x25, [x0]
000000000056ff54	str	x0, [x8, #0x8]
000000000056ff58	ldr	x8, [sp, #0xb8]
000000000056ff5c	add	x8, x8, #0x1
000000000056ff60	str	x0, [sp, #0xa8]
000000000056ff64	str	x8, [sp, #0xb8]
000000000056ff68	add	x0, sp, #0x158
; ... (truncated 539 instructions)
```

### `SNParentHydrideFusedRing::GetHeterocycleFusionName(SNNamedObject&, ccSet const&, bool)`

- **符号原名**：`__ZN24SNParentHydrideFusedRing24GetHeterocycleFusionNameER13SNNamedObjectRK5ccSetb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：762 行

```asm
000000000057966c	sub	sp, sp, #0x180
0000000000579670	stp	x28, x27, [sp, #0x120]
0000000000579674	stp	x26, x25, [sp, #0x130]
0000000000579678	stp	x24, x23, [sp, #0x140]
000000000057967c	stp	x22, x21, [sp, #0x150]
0000000000579680	stp	x20, x19, [sp, #0x160]
0000000000579684	stp	x29, x30, [sp, #0x170]
0000000000579688	add	x29, sp, #0x170
000000000057968c	mov	x20, x3
0000000000579690	mov	x22, x2
0000000000579694	mov	x21, x1
0000000000579698	mov	x19, x8
000000000057969c	adrp	x8, 1067 ; 0x9a4000
00000000005796a0	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000005796a4	ldr	x8, [x8]
00000000005796a8	stur	x8, [x29, #-0x68]
00000000005796ac	adrp	x23, 927 ; 0x918000
00000000005796b0	add	x23, x23, #0xe77 ; literal pool for: "-"
00000000005796b4	add	x0, sp, #0x48
00000000005796b8	mov	x1, x23
00000000005796bc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000005796c0	sub	x0, x29, #0xb0
00000000005796c4	mov	x1, x23
00000000005796c8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000005796cc	add	x27, sp, #0xa0
00000000005796d0	add	x1, sp, #0x48
00000000005796d4	sub	x2, x29, #0xb0
00000000005796d8	mov	x8, x19
00000000005796dc	mov	x0, x21
00000000005796e0	bl	__ZN13SNNamedObject11GetBaseNameERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_
00000000005796e4	ldursb	w8, [x29, #-0x99]
00000000005796e8	tbz	w8, #0x1f, 0x5796f4
00000000005796ec	ldr	x0, [x27, #0x20]
00000000005796f0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005796f4	ldrsb	w8, [sp, #0x5f]
00000000005796f8	tbz	w8, #0x1f, 0x579704
00000000005796fc	ldr	x0, [sp, #0x48]
0000000000579700	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000579704	ldr	x8, [x21, #0x258]
0000000000579708	add	x28, x21, #0x260
000000000057970c	cmp	x8, #0x0
0000000000579710	csel	x8, x28, x8, eq
0000000000579714	ldr	w8, [x8, #0x1c8]
0000000000579718	cmp	w8, #0x68
000000000057971c	b.ne	0x579728
0000000000579720	mov	w0, #0x486
0000000000579724	bl	__Z16ThrowSNExceptioni
0000000000579728	ldr	w0, [x22, #0x54]
000000000057972c	tbz	w0, #0x1f, 0x57973c
0000000000579730	mov	x0, x22
0000000000579734	bl	__ZNK5ccSet14CountTotalBitsEv
0000000000579738	str	w0, [x22, #0x54]
000000000057973c	cmp	w0, #0xb
0000000000579740	b.lt	0x579b3c
0000000000579744	ldrsb	w8, [x19, #0x17]
0000000000579748	tbnz	w8, #0x1f, 0x57975c
000000000057974c	and	x8, x8, #0xff
0000000000579750	cmp	w8, #0x2
0000000000579754	b.hi	0x579768
0000000000579758	b	0x579b3c
000000000057975c	ldr	x8, [x19, #0x8]
0000000000579760	cmp	x8, #0x2
0000000000579764	b.ls	0x579b3c
0000000000579768	sub	x2, x8, #0x3
000000000057976c	add	x0, sp, #0x48
0000000000579770	sub	x4, x29, #0xb0
0000000000579774	mov	x1, x19
0000000000579778	mov	x3, #-0x1
000000000057977c	bl	0x888da0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2ERKS5_mmRKS4_
0000000000579780	ldrsb	w8, [sp, #0x5f]
0000000000579784	tbnz	w8, #0x1f, 0x5797b4
0000000000579788	cmp	w8, #0x3
000000000057978c	b.ne	0x579b3c
0000000000579790	ldrh	w8, [sp, #0x48]
0000000000579794	mov	w9, #0x6e61
0000000000579798	eor	w8, w8, w9
000000000057979c	ldrb	w9, [sp, #0x4a]
00000000005797a0	mov	w10, #0x65
00000000005797a4	eor	w9, w9, w10
00000000005797a8	orr	w8, w8, w9
00000000005797ac	cbnz	w8, 0x579b3c
00000000005797b0	b	0x5797e4
00000000005797b4	ldp	x0, x8, [sp, #0x48]
00000000005797b8	cmp	x8, #0x3
00000000005797bc	b.ne	0x579b38
00000000005797c0	ldrh	w8, [x0]
00000000005797c4	mov	w9, #0x6e61
00000000005797c8	eor	w8, w8, w9
00000000005797cc	ldrb	w9, [x0, #0x2]
00000000005797d0	mov	w10, #0x65
00000000005797d4	eor	w9, w9, w10
00000000005797d8	orr	w22, w8, w9
00000000005797dc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005797e0	cbnz	w22, 0x579b3c
00000000005797e4	mov	w8, #0x1
00000000005797e8	sturb	w8, [x29, #-0xb1]
00000000005797ec	stp	xzr, xzr, [x27, #0x20]
00000000005797f0	str	xzr, [x27, #0x30]
00000000005797f4	stp	xzr, xzr, [x27]
00000000005797f8	str	xzr, [x27, #0x10]
00000000005797fc	ldr	x8, [x21]
0000000000579800	ldr	x9, [x8, #0x88]
0000000000579804	add	x8, sp, #0x48
0000000000579808	mov	x0, x21
000000000057980c	blr	x9
0000000000579810	add	x8, sp, #0x30
0000000000579814	add	x1, sp, #0x48
0000000000579818	sub	x4, x29, #0xb1
000000000057981c	mov	x0, x21
0000000000579820	mov	w2, #0x1
0000000000579824	mov	w5, #0x0
0000000000579828	mov	w3, #0x1
000000000057982c	bl	__ZNK13SNNamedObject15NameHeteroatomsER5ccSetbbRbb
0000000000579830	adrp	x1, 924 ; 0x915000
0000000000579834	add	x1, x1, #0x2f9 ; literal pool for: ""
0000000000579838	sub	x0, x29, #0x80
000000000057983c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000579840	mov	x26, #0x0
0000000000579844	adrp	x23, 924 ; 0x915000
0000000000579848	add	x23, x23, #0x2f9 ; literal pool for: ""
000000000057984c	add	x24, sp, #0x30
0000000000579850	adrp	x25, 1067 ; 0x9a4000
0000000000579854	ldr	x25, [x25, #0xf8] ; literal pool symbol address: __DefaultRuneLocale
0000000000579858	ldrsb	w8, [sp, #0x47]
000000000057985c	tbnz	w8, #0x1f, 0x579874
0000000000579860	and	x8, x8, #0xff
0000000000579864	cmp	x26, x8
0000000000579868	b.hs	0x579f80
000000000057986c	add	x8, sp, #0x30
0000000000579870	b	0x579884
0000000000579874	ldr	x8, [sp, #0x38]
0000000000579878	cmp	x8, x26
000000000057987c	b.ls	0x579f80
0000000000579880	ldr	x8, [sp, #0x30]
0000000000579884	ldrsb	w0, [x8, x26]
0000000000579888	tbnz	w0, #0x1f, 0x57989c
000000000057988c	add	x8, x25, w0, uxtw #2
0000000000579890	ldr	w8, [x8, #0x3c]
0000000000579894	and	w0, w8, #0x100
0000000000579898	b	0x5798a4
000000000057989c	mov	w1, #0x100
00000000005798a0	bl	0x889364 ; symbol stub for: ___maskrune
00000000005798a4	cbz	w0, 0x5798c4
00000000005798a8	ldrsb	w8, [sp, #0x47]
00000000005798ac	ldr	x9, [sp, #0x30]
00000000005798b0	cmp	w8, #0x0
00000000005798b4	csel	x8, x9, x24, lt
00000000005798b8	ldrsb	w1, [x8, x26]
00000000005798bc	add	x0, sp, #0xa0
00000000005798c0	bl	0x888d94 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE9push_backEc
00000000005798c4	ldrsb	w9, [sp, #0x47]
00000000005798c8	tbnz	w9, #0x1f, 0x5798e0
00000000005798cc	ldrb	w8, [x24, x26]
00000000005798d0	cmp	w8, #0x2d
00000000005798d4	b.eq	0x579918
00000000005798d8	and	x9, x9, #0xff
00000000005798dc	b	0x5798f4
00000000005798e0	ldr	x8, [sp, #0x30]
00000000005798e4	ldrb	w8, [x8, x26]
00000000005798e8	cmp	w8, #0x2d
00000000005798ec	b.eq	0x579918
00000000005798f0	ldr	x9, [sp, #0x38]
00000000005798f4	sub	x9, x9, #0x1
00000000005798f8	cmp	x26, x9
00000000005798fc	b.eq	0x579918
0000000000579900	sxtb	w0, w8
0000000000579904	tbnz	w8, #0x7, 0x579a6c
0000000000579908	add	x8, x25, w0, uxtw #2
000000000057990c	ldr	w8, [x8, #0x3c]
0000000000579910	and	w0, w8, #0x100
0000000000579914	b	0x579a74
0000000000579918	ldrb	w8, [sp, #0xb7]
000000000057991c	sxtb	w9, w8
0000000000579920	ldr	x10, [x27, #0x8]
0000000000579924	cmp	w9, #0x0
0000000000579928	csel	x8, x10, x8, lt
000000000057992c	cbz	x8, 0x579b30
0000000000579930	ldurb	w8, [x29, #-0x99]
0000000000579934	sxtb	w10, w8
0000000000579938	ldr	x9, [x27, #0x28]
000000000057993c	cmp	w10, #0x0
0000000000579940	csel	x11, x9, x8, lt
0000000000579944	cbnz	x11, 0x57997c
0000000000579948	ldr	x11, [x21, #0x258]
000000000057994c	cmp	x11, #0x0
0000000000579950	csel	x11, x28, x11, eq
0000000000579954	ldr	w11, [x11, #0x408]
0000000000579958	cmn	w11, #0x1
000000000057995c	b.eq	0x57997c
0000000000579960	sub	x0, x29, #0xb0
0000000000579964	adrp	x1, 926 ; 0x917000
0000000000579968	add	x1, x1, #0x987 ; literal pool for: "1"
000000000057996c	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
0000000000579970	ldurb	w8, [x29, #-0x99]
0000000000579974	ldr	x9, [x27, #0x28]
0000000000579978	mov	x10, x8
000000000057997c	sxtb	w10, w10
0000000000579980	cmp	w10, #0x0
0000000000579984	csel	x8, x9, x8, lt
0000000000579988	cbz	x8, 0x579a0c
000000000057998c	sub	x8, x29, #0x98
0000000000579990	sub	x1, x29, #0xb0
0000000000579994	adrp	x0, 926 ; 0x917000
0000000000579998	add	x0, x0, #0x84f ; literal pool for: "["
000000000057999c	bl	0x8891e4 ; symbol stub for: __ZNSt3__1plIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_12basic_stringIT_T0_T1_EEPKS6_RKS9_
00000000005799a0	sub	x0, x29, #0x98
00000000005799a4	adrp	x1, 926 ; 0x917000
00000000005799a8	add	x1, x1, #0x857 ; literal pool for: "]"
00000000005799ac	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000005799b0	ldr	q0, [x0]
00000000005799b4	ldr	x8, [x0, #0x10]
00000000005799b8	str	x8, [sp, #0x20]
00000000005799bc	str	q0, [sp, #0x10]
00000000005799c0	stp	xzr, xzr, [x0, #0x8]
00000000005799c4	str	xzr, [x0]
00000000005799c8	ldrb	w8, [sp, #0x27]
00000000005799cc	sxtb	w9, w8
00000000005799d0	ldp	x10, x11, [sp, #0x10]
00000000005799d4	cmp	w9, #0x0
00000000005799d8	add	x9, sp, #0x10
00000000005799dc	csel	x1, x10, x9, lt
00000000005799e0	csel	x2, x11, x8, lt
00000000005799e4	sub	x0, x29, #0x80
00000000005799e8	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000005799ec	ldrsb	w8, [sp, #0x27]
00000000005799f0	tbz	w8, #0x1f, 0x5799fc
00000000005799f4	ldr	x0, [sp, #0x10]
00000000005799f8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005799fc	ldursb	w8, [x29, #-0x81]
0000000000579a00	tbz	w8, #0x1f, 0x579a0c
0000000000579a04	ldr	x0, [x27, #0x38]
0000000000579a08	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000579a0c	ldrb	w8, [sp, #0xb7]
0000000000579a10	sxtb	w9, w8
0000000000579a14	ldp	x10, x11, [x27]
0000000000579a18	cmp	w9, #0x0
0000000000579a1c	add	x9, sp, #0xa0
0000000000579a20	csel	x1, x10, x9, lt
0000000000579a24	csel	x2, x11, x8, lt
0000000000579a28	sub	x0, x29, #0x80
0000000000579a2c	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
0000000000579a30	ldrb	w8, [sp, #0x47]
0000000000579a34	sxtb	w9, w8
0000000000579a38	ldr	x10, [sp, #0x38]
0000000000579a3c	cmp	w9, #0x0
0000000000579a40	csel	x8, x10, x8, lt
0000000000579a44	sub	x8, x8, #0x1
0000000000579a48	cmp	x26, x8
0000000000579a4c	b.eq	0x579b30
0000000000579a50	sub	x0, x29, #0xb0
; ... (truncated 512 instructions)
```

### `SNParentHydrideFusedRing::FindSameOrderCompCombinations(std::__1::vector<COMPONENT_CANDIDATE*, std::__1::allocator<COMPONENT_CANDIDATE*>> const&, ccSet const&, std::__1::vector<std::__1::vector<COMPONENT_CANDIDATE*, std::__1::allocator<COMPONENT_CANDIDATE*>>, std::__1::allocator<std::__1::vector<COMPONENT_CANDIDATE*, std::__1::allocator<COMPONENT_CANDIDATE*>>>> const&, std::__1::vector<std::__1::vector<COMPONENT_CANDIDATE*, std::__1::allocator<COMPONENT_CANDIDATE*>>, std::__1::allocator<std::__1::vector<COMPONENT_CANDIDATE*, std::__1::allocator<COMPONENT_CANDIDATE*>>>>&) const`

- **符号原名**：`__ZNK24SNParentHydrideFusedRing29FindSameOrderCompCombinationsERKNSt3__16vectorIP19COMPONENT_CANDIDATENS0_9allocatorIS3_EEEERK5ccSetRKNS1_IS6_NS4_IS6_EEEERSD_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：687 行

```asm
000000000057f544	sub	sp, sp, #0x1a0
000000000057f548	stp	x28, x27, [sp, #0x140]
000000000057f54c	stp	x26, x25, [sp, #0x150]
000000000057f550	stp	x24, x23, [sp, #0x160]
000000000057f554	stp	x22, x21, [sp, #0x170]
000000000057f558	stp	x20, x19, [sp, #0x180]
000000000057f55c	stp	x29, x30, [sp, #0x190]
000000000057f560	add	x29, sp, #0x190
000000000057f564	str	x4, [sp, #0x10]
000000000057f568	str	x3, [sp]
000000000057f56c	str	x2, [sp, #0x20]
000000000057f570	sub	x20, x29, #0x98
000000000057f574	stp	xzr, xzr, [x20, #0x18]
000000000057f578	str	xzr, [x20, #0x28]
000000000057f57c	ldp	x8, x2, [x1]
000000000057f580	sub	x9, x2, x8
000000000057f584	asr	x3, x9, #3
000000000057f588	sub	x0, x29, #0x80
000000000057f58c	mov	x1, x8
000000000057f590	bl	__ZNSt3__16vectorIP19COMPONENT_CANDIDATENS_9allocatorIS2_EEE16__init_with_sizeB8ue170006IPS2_S7_EEvT_T0_m
000000000057f594	add	x19, x20, #0x8
000000000057f598	stp	xzr, xzr, [x20, #0x8]
000000000057f59c	str	x19, [x20]
000000000057f5a0	ldp	x28, x8, [x20, #0x18]
000000000057f5a4	sub	x22, x29, #0x98
000000000057f5a8	cmp	x28, x8
000000000057f5ac	b.eq	0x57f830
000000000057f5b0	add	x8, sp, #0x88
000000000057f5b4	add	x23, x8, #0x10
000000000057f5b8	add	x8, sp, #0x68
000000000057f5bc	add	x24, x8, #0x8
000000000057f5c0	add	x21, sp, #0x50
000000000057f5c4	adrp	x25, 1061 ; 0x9a4000
000000000057f5c8	ldr	x25, [x25, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000057f5cc	ldr	x8, [x28]
000000000057f5d0	add	x0, x8, #0xa0
000000000057f5d4	add	x8, sp, #0xa0
000000000057f5d8	ldr	x1, [sp, #0x20]
000000000057f5dc	bl	__ZNK5ccSetanERKS_
000000000057f5e0	ldr	w8, [sp, #0xf0]
000000000057f5e4	cmn	w8, #0x1
000000000057f5e8	b.eq	0x57f7f0
000000000057f5ec	add	x0, sp, #0xa0
000000000057f5f0	mov	w1, #-0x1
000000000057f5f4	bl	__ZNK5ccSet7NextMemEi
000000000057f5f8	str	w0, [sp, #0x50]
000000000057f5fc	cmn	w0, #0x1
000000000057f600	b.eq	0x57f7e4
000000000057f604	ldr	x11, [x22, #0x8]
000000000057f608	cbz	x11, 0x57f650
000000000057f60c	mov	x12, x19
000000000057f610	mov	x8, x11
000000000057f614	mov	x9, x12
000000000057f618	ldr	w10, [x11, #0x20]
000000000057f61c	add	x11, x11, #0x8
000000000057f620	cmp	w10, w0
000000000057f624	csel	x11, x11, x8, lt
000000000057f628	csel	x12, x12, x8, lt
000000000057f62c	ldr	x11, [x11]
000000000057f630	cbnz	x11, 0x57f610
000000000057f634	cmp	x12, x19
000000000057f638	b.eq	0x57f650
000000000057f63c	cmp	w10, w0
000000000057f640	csel	x8, x9, x8, lt
000000000057f644	ldr	w8, [x8, #0x20]
000000000057f648	cmp	w0, w8
000000000057f64c	b.ge	0x57f714
000000000057f650	stp	xzr, xzr, [sp, #0x88]
000000000057f654	str	xzr, [sp, #0x98]
000000000057f658	mov	x0, x23
000000000057f65c	mov	w1, #0x1
000000000057f660	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP19COMPONENT_CANDIDATEEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
000000000057f664	mov	x8, x0
000000000057f668	mov	x9, x1
000000000057f66c	ldr	x10, [x28]
000000000057f670	mov	x2, x0
000000000057f674	str	x10, [x2], #0x8
000000000057f678	ldp	x10, x0, [sp, #0x88]
000000000057f67c	mov	x1, x8
000000000057f680	cmp	x0, x10
000000000057f684	b.eq	0x57f69c
000000000057f688	ldr	x11, [x0, #-0x8]!
000000000057f68c	str	x11, [x1, #-0x8]!
000000000057f690	cmp	x0, x10
000000000057f694	b.ne	0x57f688
000000000057f698	ldr	x0, [sp, #0x88]
000000000057f69c	add	x8, x8, x9, lsl #3
000000000057f6a0	stp	x1, x2, [sp, #0x88]
000000000057f6a4	str	x8, [sp, #0x98]
000000000057f6a8	cbz	x0, 0x57f6b4
000000000057f6ac	bl	0x889280 ; symbol stub for: __ZdlPv
000000000057f6b0	ldp	x1, x2, [sp, #0x88]
000000000057f6b4	ldr	w8, [sp, #0x50]
000000000057f6b8	str	w8, [sp, #0x68]
000000000057f6bc	stp	xzr, xzr, [x24, #0x8]
000000000057f6c0	str	xzr, [x24]
000000000057f6c4	sub	x8, x2, x1
000000000057f6c8	asr	x3, x8, #3
000000000057f6cc	mov	x0, x24
000000000057f6d0	bl	__ZNSt3__16vectorIP19COMPONENT_CANDIDATENS_9allocatorIS2_EEE16__init_with_sizeB8ue170006IPS2_S7_EEvT_T0_m
000000000057f6d4	sub	x0, x29, #0x98
000000000057f6d8	add	x1, sp, #0x68
000000000057f6dc	add	x2, sp, #0x68
000000000057f6e0	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_6vectorIP19COMPONENT_CANDIDATENS_9allocatorIS4_EEEEEENS_19__map_value_compareIiS8_NS_4lessIiEELb1EEENS5_IS8_EEE25__emplace_unique_key_argsIiJNS_4pairIiS7_EEEEENSG_INS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
000000000057f6e4	ldr	x0, [sp, #0x70]
000000000057f6e8	cbz	x0, 0x57f6f4
000000000057f6ec	str	x0, [sp, #0x78]
000000000057f6f0	bl	0x889280 ; symbol stub for: __ZdlPv
000000000057f6f4	ldr	x0, [sp, #0x88]
000000000057f6f8	cbz	x0, 0x57f704
000000000057f6fc	str	x0, [sp, #0x90]
000000000057f700	bl	0x889280 ; symbol stub for: __ZdlPv
000000000057f704	ldr	w1, [sp, #0x50]
000000000057f708	add	x0, sp, #0xa0
000000000057f70c	bl	__ZNK5ccSet7NextMemEi
000000000057f710	b	0x57f5f8
000000000057f714	str	x21, [sp, #0x68]
000000000057f718	sub	x0, x29, #0x98
000000000057f71c	add	x1, sp, #0x50
000000000057f720	add	x3, sp, #0x68
000000000057f724	add	x4, sp, #0x88
000000000057f728	mov	x2, x25
000000000057f72c	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_6vectorIP19COMPONENT_CANDIDATENS_9allocatorIS4_EEEEEENS_19__map_value_compareIiS8_NS_4lessIiEELb1EEENS5_IS8_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSJ_IJEEEEEENS_4pairINS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
000000000057f730	mov	x26, x0
000000000057f734	ldr	x8, [x0, #0x30]
000000000057f738	ldr	x9, [x0, #0x38]!
000000000057f73c	cmp	x8, x9
000000000057f740	b.eq	0x57f754
000000000057f744	ldr	x9, [x28]
000000000057f748	str	x9, [x8], #0x8
000000000057f74c	str	x8, [x26, #0x30]
000000000057f750	b	0x57f704
000000000057f754	add	x27, x26, #0x28
000000000057f758	ldr	x9, [x27]
000000000057f75c	sub	x8, x8, x9
000000000057f760	asr	x20, x8, #3
000000000057f764	add	x9, x20, #0x1
000000000057f768	lsr	x10, x9, #61
000000000057f76c	cbnz	x10, 0x57fee0
000000000057f770	asr	x10, x8, #2
000000000057f774	cmp	x10, x9
000000000057f778	csel	x9, x10, x9, hi
000000000057f77c	mov	x10, #0x7ffffffffffffff8
000000000057f780	cmp	x8, x10
000000000057f784	mov	x8, #0x1fffffffffffffff
000000000057f788	csel	x1, x9, x8, lo
000000000057f78c	cbz	x1, 0x57f798
000000000057f790	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP19COMPONENT_CANDIDATEEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
000000000057f794	b	0x57f79c
000000000057f798	mov	x0, #0x0
000000000057f79c	add	x9, x0, x20, lsl #3
000000000057f7a0	ldr	x8, [x28]
000000000057f7a4	mov	x10, x9
000000000057f7a8	str	x8, [x10], #0x8
000000000057f7ac	ldp	x11, x8, [x26, #0x28]
000000000057f7b0	cmp	x8, x11
000000000057f7b4	b.eq	0x57f7cc
000000000057f7b8	ldr	x12, [x8, #-0x8]!
000000000057f7bc	str	x12, [x9, #-0x8]!
000000000057f7c0	cmp	x8, x11
000000000057f7c4	b.ne	0x57f7b8
000000000057f7c8	ldr	x8, [x27]
000000000057f7cc	add	x11, x0, x1, lsl #3
000000000057f7d0	stp	x9, x10, [x26, #0x28]
000000000057f7d4	str	x11, [x26, #0x38]
000000000057f7d8	cbz	x8, 0x57f704
000000000057f7dc	mov	x0, x8
000000000057f7e0	b	0x57f700
000000000057f7e4	add	x28, x28, #0x8
000000000057f7e8	sub	x20, x29, #0x98
000000000057f7ec	b	0x57f818
000000000057f7f0	add	x1, x28, #0x8
000000000057f7f4	ldr	x8, [x22, #0x20]
000000000057f7f8	subs	x26, x8, x1
000000000057f7fc	b.eq	0x57f80c
000000000057f800	mov	x0, x28
000000000057f804	mov	x2, x26
000000000057f808	bl	0x889694 ; symbol stub for: _memmove
000000000057f80c	add	x8, x28, x26
000000000057f810	sub	x20, x29, #0x98
000000000057f814	str	x8, [x20, #0x20]
000000000057f818	add	x0, sp, #0xa0
000000000057f81c	bl	__ZN5ccSetD1Ev
000000000057f820	sub	x22, x29, #0x98
000000000057f824	ldr	x8, [x20, #0x20]
000000000057f828	cmp	x28, x8
000000000057f82c	b.ne	0x57f5cc
000000000057f830	stp	xzr, xzr, [sp, #0x68]
000000000057f834	str	xzr, [sp, #0x78]
000000000057f838	stp	xzr, xzr, [sp, #0x88]
000000000057f83c	str	xzr, [sp, #0x98]
000000000057f840	stp	xzr, xzr, [sp, #0x50]
000000000057f844	str	xzr, [sp, #0x60]
000000000057f848	stp	xzr, xzr, [sp, #0x38]
000000000057f84c	str	xzr, [sp, #0x48]
000000000057f850	ldr	x0, [sp, #0x20]
000000000057f854	mov	w1, #-0x1
000000000057f858	bl	__ZNK5ccSet7NextMemEi
000000000057f85c	add	x8, sp, #0xa0
000000000057f860	add	x8, x8, #0x10
000000000057f864	str	x8, [sp, #0x8]
000000000057f868	add	x19, sp, #0x68
000000000057f86c	add	x24, sp, #0x88
000000000057f870	add	x25, sp, #0x50
000000000057f874	add	x20, sp, #0x38
000000000057f878	adrp	x27, 1061 ; 0x9a4000
000000000057f87c	ldr	x27, [x27, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000057f880	str	w0, [sp, #0x34]
000000000057f884	cmn	w0, #0x1
000000000057f888	b.eq	0x57fdb4
000000000057f88c	str	x20, [sp, #0x18]
000000000057f890	ldp	x8, x9, [x19]
000000000057f894	cmp	x8, x9
000000000057f898	str	x19, [sp, #0x28]
000000000057f89c	mov	x19, #0x0
000000000057f8a0	b.eq	0x57fbe4
000000000057f8a4	mov	x23, #0x0
000000000057f8a8	mov	w21, #0x0
000000000057f8ac	add	x8, sp, #0x34
000000000057f8b0	str	x8, [x22, #0x38]
000000000057f8b4	sub	x0, x29, #0x98
000000000057f8b8	add	x1, sp, #0x34
000000000057f8bc	sub	x3, x29, #0x60
000000000057f8c0	sub	x4, x29, #0x68
000000000057f8c4	mov	x2, x27
000000000057f8c8	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_6vectorIP19COMPONENT_CANDIDATENS_9allocatorIS4_EEEEEENS_19__map_value_compareIiS8_NS_4lessIiEELb1EEENS5_IS8_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSJ_IJEEEEEENS_4pairINS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
000000000057f8cc	ldp	x9, x8, [x0, #0x28]
000000000057f8d0	sub	x8, x8, x9
000000000057f8d4	cmp	x23, x8, asr #3
000000000057f8d8	b.hs	0x57fb24
000000000057f8dc	ldr	x20, [x25]
000000000057f8e0	add	x8, sp, #0x34
000000000057f8e4	str	x8, [x22, #0x38]
000000000057f8e8	sub	x0, x29, #0x98
000000000057f8ec	add	x1, sp, #0x34
000000000057f8f0	sub	x3, x29, #0x60
000000000057f8f4	sub	x4, x29, #0x68
000000000057f8f8	mov	x2, x27
000000000057f8fc	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_6vectorIP19COMPONENT_CANDIDATENS_9allocatorIS4_EEEEEENS_19__map_value_compareIiS8_NS_4lessIiEELb1EEENS5_IS8_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSJ_IJEEEEEENS_4pairINS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
000000000057f900	mov	w8, #0x58
000000000057f904	madd	x8, x19, x8, x20
000000000057f908	ldr	x9, [x0, #0x28]
000000000057f90c	ldr	x9, [x9, x23, lsl #3]
000000000057f910	add	x1, x9, #0xa0
000000000057f914	mov	x0, x8
000000000057f918	bl	__ZNK5ccSet10IntersectsERKS_
000000000057f91c	tbnz	w0, #0x0, 0x57fb1c
000000000057f920	ldr	x8, [sp, #0x28]
000000000057f924	ldr	x8, [x8]
000000000057f928	mov	w9, #0x18
; ... (truncated 437 instructions)
```

### `SNParentHydrideFusedRing::FindAllAttachedComponents(int, std::__1::vector<std::__1::vector<COMPONENT_CANDIDATE*, std::__1::allocator<COMPONENT_CANDIDATE*>>, std::__1::allocator<std::__1::vector<COMPONENT_CANDIDATE*, std::__1::allocator<COMPONENT_CANDIDATE*>>>>&, std::__1::vector<COMPONENT_CANDIDATE*, std::__1::allocator<COMPONENT_CANDIDATE*>> const&, std::__1::vector<BEST_FUSION_LOCANTS, std::__1::allocator<BEST_FUSION_LOCANTS>>&)`

- **符号原名**：`__ZN24SNParentHydrideFusedRing25FindAllAttachedComponentsEiRNSt3__16vectorINS1_IP19COMPONENT_CANDIDATENS0_9allocatorIS3_EEEENS4_IS6_EEEERKS6_RNS1_I19BEST_FUSION_LOCANTSNS4_ISC_EEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：686 行

```asm
000000000057598c	stp	x28, x27, [sp, #-0x60]!
0000000000575990	stp	x26, x25, [sp, #0x10]
0000000000575994	stp	x24, x23, [sp, #0x20]
0000000000575998	stp	x22, x21, [sp, #0x30]
000000000057599c	stp	x20, x19, [sp, #0x40]
00000000005759a0	stp	x29, x30, [sp, #0x50]
00000000005759a4	add	x29, sp, #0x50
00000000005759a8	sub	sp, sp, #0x3c0
00000000005759ac	mov	x19, x4
00000000005759b0	mov	x20, x2
00000000005759b4	mov	x22, x1
00000000005759b8	mov	x21, x0
00000000005759bc	stp	xzr, xzr, [x29, #-0x70]
00000000005759c0	stur	xzr, [x29, #-0x60]
00000000005759c4	stp	xzr, xzr, [x29, #-0x88]
00000000005759c8	stur	xzr, [x29, #-0x78]
00000000005759cc	ldp	x1, x2, [x3]
00000000005759d0	sub	x8, x2, x1
00000000005759d4	asr	x3, x8, #3
00000000005759d8	sub	x0, x29, #0x70
00000000005759dc	bl	__ZNSt3__16vectorIP19COMPONENT_CANDIDATENS_9allocatorIS2_EEE18__assign_with_sizeB8ue170006INS_11__wrap_iterIPKS2_EESA_EEvT_T0_l
00000000005759e0	sub	x0, x29, #0xe0
00000000005759e4	mov	w1, #-0x1
00000000005759e8	bl	__ZN5ccSetC1Ei
00000000005759ec	add	x0, sp, #0x2d8
00000000005759f0	mov	w1, #-0x1
00000000005759f4	bl	__ZN5ccSetC1Ei
00000000005759f8	add	x0, sp, #0x280
00000000005759fc	mov	w1, #-0x1
0000000000575a00	bl	__ZN5ccSetC1Ei
0000000000575a04	add	x0, sp, #0x228
0000000000575a08	mov	w1, #-0x1
0000000000575a0c	bl	__ZN5ccSetC1Ei
0000000000575a10	str	x22, [sp, #0x10]
0000000000575a14	sxtw	x8, w22
0000000000575a18	sub	x28, x8, #0x1
0000000000575a1c	ldp	x8, x9, [x20]
0000000000575a20	cmp	x9, x8
0000000000575a24	b.eq	0x575b04
0000000000575a28	mov	x22, #0x0
0000000000575a2c	mov	w23, #0x18
0000000000575a30	mov	x24, #-0x5555555555555556
0000000000575a34	movk	x24, #0xaaab
0000000000575a38	mov	w25, w28
0000000000575a3c	madd	x10, x22, x23, x8
0000000000575a40	ldp	x10, x11, [x10]
0000000000575a44	cmp	x11, x10
0000000000575a48	b.eq	0x575aec
0000000000575a4c	mov	x26, #0x0
0000000000575a50	ldr	x0, [x21, #0x518]
0000000000575a54	mov	w1, #0x0
0000000000575a58	bl	__ZNK10ccMolecule11GetRingInfoEN10ccRingInfo14PerceptionTypeE
0000000000575a5c	ldr	x8, [x20]
0000000000575a60	mul	x9, x22, x23
0000000000575a64	ldr	x8, [x8, x9]
0000000000575a68	ldr	x8, [x8, x26, lsl #3]
0000000000575a6c	add	x1, x8, #0xa0
0000000000575a70	add	x8, sp, #0x1d0
0000000000575a74	bl	__ZNK10ccRingInfo8GetBondsERK5ccSet
0000000000575a78	cmp	x22, x25
0000000000575a7c	b.ne	0x575a98
0000000000575a80	sub	x0, x29, #0xe0
0000000000575a84	add	x1, sp, #0x1d0
0000000000575a88	bl	__ZN5ccSetpLERKS_
0000000000575a8c	add	x0, sp, #0x280
0000000000575a90	mov	x8, x25
0000000000575a94	b	0x575aac
0000000000575a98	add	x0, sp, #0x2d8
0000000000575a9c	add	x1, sp, #0x1d0
0000000000575aa0	bl	__ZN5ccSetpLERKS_
0000000000575aa4	add	x0, sp, #0x228
0000000000575aa8	mov	x8, x22
0000000000575aac	ldr	x9, [x20]
0000000000575ab0	mul	x8, x8, x23
0000000000575ab4	ldr	x8, [x9, x8]
0000000000575ab8	ldr	x8, [x8, x26, lsl #3]
0000000000575abc	add	x1, x8, #0xa0
0000000000575ac0	bl	__ZN5ccSetpLERKS_
0000000000575ac4	add	x0, sp, #0x1d0
0000000000575ac8	bl	__ZN5ccSetD1Ev
0000000000575acc	add	x26, x26, #0x1
0000000000575ad0	ldr	x8, [x20]
0000000000575ad4	madd	x9, x22, x23, x8
0000000000575ad8	ldp	x9, x10, [x9]
0000000000575adc	sub	x9, x10, x9
0000000000575ae0	cmp	x26, x9, asr #3
0000000000575ae4	b.lo	0x575a50
0000000000575ae8	ldr	x9, [x20, #0x8]
0000000000575aec	add	x22, x22, #0x1
0000000000575af0	sub	x10, x9, x8
0000000000575af4	asr	x10, x10, #3
0000000000575af8	mul	x10, x10, x24
0000000000575afc	cmp	x10, x22
0000000000575b00	b.hi	0x575a3c
0000000000575b04	ldr	x0, [x21, #0x518]
0000000000575b08	mov	w1, #0x0
0000000000575b0c	bl	__ZNK10ccMolecule11GetRingInfoEN10ccRingInfo14PerceptionTypeE
0000000000575b10	mov	x23, x0
0000000000575b14	add	x0, sp, #0x1d0
0000000000575b18	mov	w1, #-0x1
0000000000575b1c	bl	__ZN5ccSetC1Ei
0000000000575b20	ldp	x25, x8, [x29, #-0x70]
0000000000575b24	cmp	x25, x8
0000000000575b28	b.eq	0x575ef4
0000000000575b2c	sub	x8, x29, #0x88
0000000000575b30	add	x8, x8, #0x10
0000000000575b34	str	x8, [sp, #0x8]
0000000000575b38	mov	w22, #0x18
0000000000575b3c	ldr	x8, [x25]
0000000000575b40	add	x1, x8, #0xa0
0000000000575b44	add	x8, sp, #0x178
0000000000575b48	mov	x0, x23
0000000000575b4c	bl	__ZNK10ccRingInfo8GetBondsERK5ccSet
0000000000575b50	ldr	x8, [x25]
0000000000575b54	add	x1, x8, #0xa0
0000000000575b58	add	x0, sp, #0x280
0000000000575b5c	bl	__ZNK5ccSet10IntersectsERKS_
0000000000575b60	tbnz	w0, #0x0, 0x575d7c
0000000000575b64	add	x0, sp, #0x178
0000000000575b68	add	x1, sp, #0x2d8
0000000000575b6c	bl	__ZNK5ccSet10IntersectsERKS_
0000000000575b70	cbnz	w0, 0x575d7c
0000000000575b74	add	x0, sp, #0x178
0000000000575b78	sub	x1, x29, #0xe0
0000000000575b7c	bl	__ZNK5ccSet10IntersectsERKS_
0000000000575b80	tbz	w0, #0x0, 0x575c6c
0000000000575b84	add	x8, sp, #0x120
0000000000575b88	add	x0, sp, #0x178
0000000000575b8c	sub	x1, x29, #0xe0
0000000000575b90	bl	__ZNK5ccSetanERKS_
0000000000575b94	add	x8, sp, #0x70
0000000000575b98	add	x1, sp, #0x120
0000000000575b9c	mov	x0, x23
0000000000575ba0	mov	w2, #0x0
0000000000575ba4	mov	w3, #0x0
0000000000575ba8	bl	__ZNK10ccRingInfo13GetBondsRingsERK5ccSetNS_16FindRingBondTypeENS_8RingTypeE
0000000000575bac	ldr	x8, [x25]
0000000000575bb0	add	x1, x8, #0xa0
0000000000575bb4	add	x8, sp, #0xc8
0000000000575bb8	add	x0, sp, #0x70
0000000000575bbc	bl	__ZNK5ccSetmiERKS_
0000000000575bc0	add	x0, sp, #0x70
0000000000575bc4	bl	__ZN5ccSetD1Ev
0000000000575bc8	add	x0, sp, #0xc8
0000000000575bcc	mov	w1, #-0x1
0000000000575bd0	bl	__ZNK5ccSet7NextMemEi
0000000000575bd4	mov	x26, x0
0000000000575bd8	cmn	w26, #0x1
0000000000575bdc	b.eq	0x575dc0
0000000000575be0	ldr	x8, [x25]
0000000000575be4	add	x0, x8, #0xa0
0000000000575be8	mov	w1, #-0x1
0000000000575bec	bl	__ZNK5ccSet7NextMemEi
0000000000575bf0	mov	x27, x0
0000000000575bf4	sxtw	x24, w26
0000000000575bf8	cmn	w27, #0x1
0000000000575bfc	b.eq	0x575c58
0000000000575c00	ldr	x8, [x23, #0x420]
0000000000575c04	ldr	x9, [x8, x24, lsl #3]
0000000000575c08	add	x0, x9, #0x58
0000000000575c0c	ldr	x8, [x8, w27, sxtw #3]
0000000000575c10	add	x1, x8, #0x58
0000000000575c14	add	x8, sp, #0x70
0000000000575c18	bl	__ZNK5ccSetanERKS_
0000000000575c1c	ldr	w0, [sp, #0xc4]
0000000000575c20	tbz	w0, #0x1f, 0x575c30
0000000000575c24	add	x0, sp, #0x70
0000000000575c28	bl	__ZNK5ccSet14CountTotalBitsEv
0000000000575c2c	str	w0, [sp, #0xc4]
0000000000575c30	cmp	w0, #0x2
0000000000575c34	b.ge	0x575c88
0000000000575c38	add	x0, sp, #0x70
0000000000575c3c	bl	__ZN5ccSetD1Ev
0000000000575c40	ldr	x8, [x25]
0000000000575c44	add	x0, x8, #0xa0
0000000000575c48	mov	x1, x27
0000000000575c4c	bl	__ZNK5ccSet7NextMemEi
0000000000575c50	mov	x27, x0
0000000000575c54	b	0x575bf8
0000000000575c58	add	x0, sp, #0xc8
0000000000575c5c	mov	x1, x26
0000000000575c60	bl	__ZNK5ccSet7NextMemEi
0000000000575c64	mov	x26, x0
0000000000575c68	b	0x575bd8
0000000000575c6c	ldp	x8, x9, [x29, #-0x80]
0000000000575c70	cmp	x8, x9
0000000000575c74	b.eq	0x575cec
0000000000575c78	ldr	x9, [x25]
0000000000575c7c	str	x9, [x8], #0x8
0000000000575c80	stur	x8, [x29, #-0x80]
0000000000575c84	b	0x575d7c
0000000000575c88	add	x26, x25, #0x8
0000000000575c8c	ldur	x8, [x29, #-0x68]
0000000000575c90	subs	x27, x8, x26
0000000000575c94	b.eq	0x575ca8
0000000000575c98	mov	x0, x25
0000000000575c9c	mov	x1, x26
0000000000575ca0	mov	x2, x27
0000000000575ca4	bl	0x889694 ; symbol stub for: _memmove
0000000000575ca8	add	x8, x25, x27
0000000000575cac	stur	x8, [x29, #-0x68]
0000000000575cb0	add	x0, sp, #0x70
0000000000575cb4	bl	__ZN5ccSetD1Ev
0000000000575cb8	mov	w27, #0x0
0000000000575cbc	mov	w24, #0x8
0000000000575cc0	add	x0, sp, #0xc8
0000000000575cc4	bl	__ZN5ccSetD1Ev
0000000000575cc8	add	x0, sp, #0x120
0000000000575ccc	bl	__ZN5ccSetD1Ev
0000000000575cd0	tbnz	w27, #0x0, 0x575da4
0000000000575cd4	add	x0, sp, #0x178
0000000000575cd8	bl	__ZN5ccSetD1Ev
0000000000575cdc	orr	w8, w24, #0x8
0000000000575ce0	cmp	w8, #0x8
0000000000575ce4	b.eq	0x575dac
0000000000575ce8	b	0x576244
0000000000575cec	ldur	x9, [x29, #-0x88]
0000000000575cf0	sub	x8, x8, x9
0000000000575cf4	asr	x24, x8, #3
0000000000575cf8	add	x9, x24, #0x1
0000000000575cfc	lsr	x10, x9, #61
0000000000575d00	cbnz	x10, 0x5762ac
0000000000575d04	asr	x10, x8, #2
0000000000575d08	cmp	x10, x9
0000000000575d0c	csel	x9, x10, x9, hi
0000000000575d10	mov	x10, #0x7ffffffffffffff8
0000000000575d14	cmp	x8, x10
0000000000575d18	mov	x8, #0x1fffffffffffffff
0000000000575d1c	csel	x1, x9, x8, lo
0000000000575d20	cbz	x1, 0x575d30
0000000000575d24	ldr	x0, [sp, #0x8]
0000000000575d28	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP19COMPONENT_CANDIDATEEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
0000000000575d2c	b	0x575d34
0000000000575d30	mov	x0, #0x0
0000000000575d34	add	x9, x0, x24, lsl #3
0000000000575d38	ldr	x8, [x25]
0000000000575d3c	mov	x10, x9
0000000000575d40	str	x8, [x10], #0x8
0000000000575d44	ldp	x11, x8, [x29, #-0x88]
0000000000575d48	cmp	x8, x11
0000000000575d4c	b.eq	0x575d64
0000000000575d50	ldr	x12, [x8, #-0x8]!
0000000000575d54	str	x12, [x9, #-0x8]!
0000000000575d58	cmp	x8, x11
0000000000575d5c	b.ne	0x575d50
0000000000575d60	ldur	x8, [x29, #-0x88]
0000000000575d64	add	x11, x0, x1, lsl #3
0000000000575d68	stp	x9, x10, [x29, #-0x88]
0000000000575d6c	stur	x11, [x29, #-0x78]
0000000000575d70	cbz	x8, 0x575d7c
; ... (truncated 436 instructions)
```

### `SNParentHydrideFusedRing::GetPossibleChains() const`

- **符号原名**：`__ZNK24SNParentHydrideFusedRing17GetPossibleChainsEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：599 行

```asm
000000000056ac9c	stp	x28, x27, [sp, #-0x60]!
000000000056aca0	stp	x26, x25, [sp, #0x10]
000000000056aca4	stp	x24, x23, [sp, #0x20]
000000000056aca8	stp	x22, x21, [sp, #0x30]
000000000056acac	stp	x20, x19, [sp, #0x40]
000000000056acb0	stp	x29, x30, [sp, #0x50]
000000000056acb4	add	x29, sp, #0x50
000000000056acb8	sub	sp, sp, #0x580
000000000056acbc	mov	x19, x0
000000000056acc0	ldr	x8, [x0]
000000000056acc4	ldr	x8, [x8, #0xc8]
000000000056acc8	blr	x8
000000000056accc	cbz	w0, 0x56ad0c
000000000056acd0	ldr	x8, [x19]
000000000056acd4	ldr	x8, [x8, #0xc0]
000000000056acd8	mov	x0, x19
000000000056acdc	blr	x8
000000000056ace0	cmp	w0, #0x2
000000000056ace4	b.lt	0x56ad0c
000000000056ace8	mov	x0, x19
000000000056acec	add	sp, sp, #0x580
000000000056acf0	ldp	x29, x30, [sp, #0x50]
000000000056acf4	ldp	x20, x19, [sp, #0x40]
000000000056acf8	ldp	x22, x21, [sp, #0x30]
000000000056acfc	ldp	x24, x23, [sp, #0x20]
000000000056ad00	ldp	x26, x25, [sp, #0x10]
000000000056ad04	ldp	x28, x27, [sp], #0x60
000000000056ad08	b	__ZNK19SNParentHydrideRing29GetPossibleRingAssemblyChainsEv
000000000056ad0c	mov	x0, x19
000000000056ad10	bl	__ZNK24SNParentHydrideFusedRing29CheckForSpecialNumberingCasesEv
000000000056ad14	cbz	w0, 0x56ad44
000000000056ad18	add	x0, x19, #0x6d8
000000000056ad1c	add	x2, x19, #0x20
000000000056ad20	ldr	x1, [x19, #0x28]
000000000056ad24	add	sp, sp, #0x580
000000000056ad28	ldp	x29, x30, [sp, #0x50]
000000000056ad2c	ldp	x20, x19, [sp, #0x40]
000000000056ad30	ldp	x22, x21, [sp, #0x30]
000000000056ad34	ldp	x24, x23, [sp, #0x20]
000000000056ad38	ldp	x26, x25, [sp, #0x10]
000000000056ad3c	ldp	x28, x27, [sp], #0x60
000000000056ad40	b	__ZNSt3__14listI24SNHydrideNumberingChoiceNS_9allocatorIS1_EEE22__assign_with_sentinelB8ue170006INS_15__list_iteratorIS1_PvEES8_EEvT_T0_
000000000056ad44	ldr	x8, [x19]
000000000056ad48	ldr	x8, [x8, #0xe8]
000000000056ad4c	mov	x0, x19
000000000056ad50	blr	x8
000000000056ad54	mov	w1, #-0x1
000000000056ad58	bl	__ZNK5ccSet7NextMemEi
000000000056ad5c	stur	w0, [x29, #-0x5c]
000000000056ad60	ldr	x20, [x19, #0x518]
000000000056ad64	mov	x0, x20
000000000056ad68	mov	w1, #0x0
000000000056ad6c	bl	__ZNK10ccMolecule11GetRingInfoEN10ccRingInfo14PerceptionTypeE
000000000056ad70	mov	x21, x0
000000000056ad74	stp	xzr, xzr, [x29, #-0x78]
000000000056ad78	stur	xzr, [x29, #-0x68]
000000000056ad7c	add	x0, sp, #0x460
000000000056ad80	sub	x2, x29, #0x5c
000000000056ad84	mov	x1, x20
000000000056ad88	bl	__ZN19SNRingFusionLocantsC1ERK10ccMoleculeRKi
000000000056ad8c	add	x8, sp, #0x448
000000000056ad90	str	x8, [sp, #0x448]
000000000056ad94	str	x8, [sp, #0x450]
000000000056ad98	str	xzr, [sp, #0x458]
000000000056ad9c	add	x0, sp, #0x460
000000000056ada0	bl	__ZN19SNRingFusionLocants28NumberAtomsOfOrthoPeriSystemEv
000000000056ada4	str	x19, [sp, #0x8]
000000000056ada8	ldp	x27, x8, [x0, #0x118]
000000000056adac	cmp	x27, x8
000000000056adb0	b.eq	0x56b3e4
000000000056adb4	add	x8, sp, #0x418
000000000056adb8	add	x9, x8, #0x8
000000000056adbc	add	x8, sp, #0x430
000000000056adc0	add	x8, x8, #0x10
000000000056adc4	str	x8, [sp, #0x28]
000000000056adc8	add	x8, sp, #0x3a8
000000000056adcc	add	x8, x8, #0x10
000000000056add0	stp	x9, x8, [sp, #0x18]
000000000056add4	add	x19, sp, #0x2a0
000000000056add8	adrp	x25, 1082 ; 0x9a4000
000000000056addc	ldr	x25, [x25, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000056ade0	str	x0, [sp, #0x10]
000000000056ade4	str	xzr, [sp, #0x438]
000000000056ade8	str	xzr, [sp, #0x430]
000000000056adec	str	xzr, [sp, #0x440]
000000000056adf0	ldr	x8, [sp, #0x18]
000000000056adf4	stp	xzr, xzr, [x8]
000000000056adf8	str	x8, [sp, #0x418]
000000000056adfc	add	x0, sp, #0x3c0
000000000056ae00	mov	w1, #-0x1
000000000056ae04	bl	__ZN5ccSetC1Ei
000000000056ae08	ldr	x22, [x27]
000000000056ae0c	ldr	x8, [x27, #0x8]
000000000056ae10	cmp	x22, x8
000000000056ae14	b.eq	0x56af1c
000000000056ae18	ldrsw	x26, [x22]
000000000056ae1c	ldr	x28, [sp, #0x540]
000000000056ae20	ldr	x9, [sp, #0x438]
000000000056ae24	ldr	x8, [sp, #0x440]
000000000056ae28	cmp	x9, x8
000000000056ae2c	b.eq	0x56ae40
000000000056ae30	ldr	w8, [x28, x26, lsl #2]
000000000056ae34	str	w8, [x9], #0x4
000000000056ae38	str	x9, [sp, #0x438]
000000000056ae3c	b	0x56aed0
000000000056ae40	ldr	x0, [sp, #0x430]
000000000056ae44	sub	x8, x9, x0
000000000056ae48	asr	x24, x8, #2
000000000056ae4c	add	x10, x24, #0x1
000000000056ae50	lsr	x11, x10, #62
000000000056ae54	cbnz	x11, 0x56b460
000000000056ae58	asr	x11, x8, #1
000000000056ae5c	cmp	x11, x10
000000000056ae60	csel	x10, x11, x10, hi
000000000056ae64	mov	x11, #0x7ffffffffffffffc
000000000056ae68	cmp	x8, x11
000000000056ae6c	mov	x8, #0x3fffffffffffffff
000000000056ae70	csel	x1, x10, x8, lo
000000000056ae74	cbz	x1, 0x56ae90
000000000056ae78	ldr	x0, [sp, #0x28]
000000000056ae7c	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIiEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
000000000056ae80	mov	x8, x0
000000000056ae84	ldr	x9, [sp, #0x438]
000000000056ae88	ldr	x0, [sp, #0x430]
000000000056ae8c	b	0x56ae94
000000000056ae90	mov	x8, #0x0
000000000056ae94	add	x10, x8, x24, lsl #2
000000000056ae98	ldr	w12, [x28, x26, lsl #2]
000000000056ae9c	mov	x11, x10
000000000056aea0	str	w12, [x11], #0x4
000000000056aea4	cmp	x9, x0
000000000056aea8	b.eq	0x56aeb8
000000000056aeac	ldr	w12, [x9, #-0x4]!
000000000056aeb0	str	w12, [x10, #-0x4]!
000000000056aeb4	b	0x56aea4
000000000056aeb8	add	x8, x8, x1, lsl #2
000000000056aebc	str	x10, [sp, #0x430]
000000000056aec0	str	x11, [sp, #0x438]
000000000056aec4	str	x8, [sp, #0x440]
000000000056aec8	cbz	x0, 0x56aed0
000000000056aecc	bl	0x889280 ; symbol stub for: __ZdlPv
000000000056aed0	ldrsw	x8, [x22]
000000000056aed4	ldr	x9, [sp, #0x540]
000000000056aed8	ldr	w1, [x9, x8, lsl #2]
000000000056aedc	add	x0, sp, #0x3c0
000000000056aee0	mov	w2, #0x1
000000000056aee4	bl	__ZN5ccSet6SetMemEib
000000000056aee8	ldrsw	x8, [x22]
000000000056aeec	ldr	x9, [sp, #0x540]
000000000056aef0	ldr	x10, [x27]
000000000056aef4	sub	x10, x22, x10
000000000056aef8	lsr	x10, x10, #2
000000000056aefc	ldr	w8, [x9, x8, lsl #2]
000000000056af00	stp	w8, w10, [sp, #0x30]
000000000056af04	add	x0, sp, #0x418
000000000056af08	add	x1, sp, #0x30
000000000056af0c	add	x2, sp, #0x30
000000000056af10	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIiJNS_4pairIKiiEEEEENSB_INS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000056af14	add	x22, x22, #0x4
000000000056af18	b	0x56ae0c
000000000056af1c	str	xzr, [sp, #0x3b0]
000000000056af20	str	xzr, [sp, #0x3a8]
000000000056af24	str	xzr, [sp, #0x3b8]
000000000056af28	ldur	w1, [x29, #-0x5c]
000000000056af2c	add	x8, sp, #0x350
000000000056af30	mov	x0, x21
000000000056af34	bl	__ZNK10ccRingInfo15GetRBlocksAtomsEi
000000000056af38	add	x8, sp, #0x2f8
000000000056af3c	mov	x0, x21
000000000056af40	bl	__ZNK10ccRingInfo11FusionAtomsEv
000000000056af44	add	x8, sp, #0x30
000000000056af48	add	x0, sp, #0x350
000000000056af4c	add	x1, sp, #0x2f8
000000000056af50	bl	__ZNK5ccSetanERKS_
000000000056af54	ldur	w1, [x29, #-0x5c]
000000000056af58	add	x8, sp, #0x248
000000000056af5c	mov	x0, x21
000000000056af60	bl	__ZNK10ccRingInfo15GetRBlocksAtomsEi
000000000056af64	add	x8, sp, #0x1f0
000000000056af68	mov	x0, x21
000000000056af6c	bl	__ZNK10ccRingInfo11FusionAtomsEv
000000000056af70	add	x8, sp, #0x2a0
000000000056af74	add	x0, sp, #0x248
000000000056af78	add	x1, sp, #0x1f0
000000000056af7c	bl	__ZNK5ccSetanERKS_
000000000056af80	add	x0, sp, #0x30
000000000056af84	mov	w1, #-0x1
000000000056af88	bl	__ZNK5ccSet7NextMemEi
000000000056af8c	mov	x26, x0
000000000056af90	add	x0, sp, #0x2a0
000000000056af94	bl	__ZN5ccSetD1Ev
000000000056af98	add	x0, sp, #0x1f0
000000000056af9c	bl	__ZN5ccSetD1Ev
000000000056afa0	add	x0, sp, #0x248
000000000056afa4	bl	__ZN5ccSetD1Ev
000000000056afa8	add	x0, sp, #0x30
000000000056afac	bl	__ZN5ccSetD1Ev
000000000056afb0	add	x0, sp, #0x2f8
000000000056afb4	bl	__ZN5ccSetD1Ev
000000000056afb8	add	x0, sp, #0x350
000000000056afbc	bl	__ZN5ccSetD1Ev
000000000056afc0	cmn	w26, #0x1
000000000056afc4	b.eq	0x56b234
000000000056afc8	add	x0, sp, #0x3c0
000000000056afcc	mov	x1, x26
000000000056afd0	bl	__ZNK5ccSet5IsMemEi
000000000056afd4	tbnz	w0, #0x0, 0x56b1f4
000000000056afd8	add	x0, sp, #0x30
000000000056afdc	mov	w1, #-0x1
000000000056afe0	bl	__ZN5ccSetC1Ei
000000000056afe4	add	x0, sp, #0x30
000000000056afe8	mov	x1, x26
000000000056afec	mov	w2, #0x1
000000000056aff0	bl	__ZN5ccSet6SetMemEib
000000000056aff4	mov	w28, #0x0
000000000056aff8	add	x8, sp, #0x350
000000000056affc	add	x1, sp, #0x30
000000000056b000	mov	x0, x20
000000000056b004	bl	__Z10ccAlpha_AARK10ccMoleculeRK5ccSet
000000000056b008	add	x0, sp, #0x30
000000000056b00c	add	x1, sp, #0x350
000000000056b010	bl	__ZN5ccSetaSERKS_
000000000056b014	add	x0, sp, #0x350
000000000056b018	bl	__ZN5ccSetD1Ev
000000000056b01c	add	x0, sp, #0x30
000000000056b020	add	x1, sp, #0x3c0
000000000056b024	bl	__ZNK5ccSet10IntersectsERKS_
000000000056b028	add	w28, w28, #0x1
000000000056b02c	cbz	w0, 0x56aff8
000000000056b030	add	x8, sp, #0x350
000000000056b034	add	x0, sp, #0x30
000000000056b038	add	x1, sp, #0x3c0
000000000056b03c	bl	__ZNK5ccSetanERKS_
000000000056b040	add	x8, sp, #0x2f8
000000000056b044	add	x0, sp, #0x30
000000000056b048	add	x1, sp, #0x3c0
000000000056b04c	bl	__ZNK5ccSetanERKS_
000000000056b050	add	x0, sp, #0x350
000000000056b054	mov	w1, #-0x1
000000000056b058	bl	__ZNK5ccSet7NextMemEi
000000000056b05c	str	w0, [sp, #0x2a0]
000000000056b060	add	x0, sp, #0x2f8
000000000056b064	bl	__ZN5ccSetD1Ev
000000000056b068	add	x0, sp, #0x350
000000000056b06c	bl	__ZN5ccSetD1Ev
000000000056b070	ldr	w8, [sp, #0x2a0]
000000000056b074	mov	w22, #0x4240
000000000056b078	movk	w22, #0xf, lsl #16
000000000056b07c	cmn	w8, #0x1
000000000056b080	b.eq	0x56b108
; ... (truncated 349 instructions)
```

### `SNParentHydrideFusedRing::GenerateTextForLocants(std::__1::vector<std::__1::pair<std::__1::list<SNLocant, std::__1::allocator<SNLocant>>, std::__1::list<SNLocant, std::__1::allocator<SNLocant>>>, std::__1::allocator<std::__1::pair<std::__1::list<SNLocant, std::__1::allocator<SNLocant>>, std::__1::list<SNLocant, std::__1::allocator<SNLocant>>>>> const&, int, int, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&)`

- **符号原名**：`__ZN24SNParentHydrideFusedRing22GenerateTextForLocantsERKNSt3__16vectorINS0_4pairINS0_4listI8SNLocantNS0_9allocatorIS4_EEEES7_EENS5_IS8_EEEEiiRNS0_12basic_stringIcNS0_11char_traitsIcEENS5_IcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：398 行

```asm
000000000058007c	sub	sp, sp, #0xb0
0000000000580080	stp	x28, x27, [sp, #0x50]
0000000000580084	stp	x26, x25, [sp, #0x60]
0000000000580088	stp	x24, x23, [sp, #0x70]
000000000058008c	stp	x22, x21, [sp, #0x80]
0000000000580090	stp	x20, x19, [sp, #0x90]
0000000000580094	stp	x29, x30, [sp, #0xa0]
0000000000580098	add	x29, sp, #0xa0
000000000058009c	mov	x19, x4
00000000005800a0	mov	x22, x3
00000000005800a4	mov	x20, x1
00000000005800a8	cmp	w2, #0x1
00000000005800ac	b.ne	0x580374
00000000005800b0	ldp	x25, x8, [x20]
00000000005800b4	cmp	x25, x8
00000000005800b8	b.eq	0x5805f4
00000000005800bc	sxtw	x21, w22
00000000005800c0	adrp	x27, 917 ; 0x915000
00000000005800c4	add	x27, x27, #0x2f9 ; literal pool for: ""
00000000005800c8	mov	x23, #-0x5555555555555556
00000000005800cc	movk	x23, #0xaaab
00000000005800d0	add	x24, sp, #0x20
00000000005800d4	adrp	x26, 919 ; 0x917000
00000000005800d8	add	x26, x26, #0x859 ; literal pool for: ","
00000000005800dc	str	x19, [sp]
00000000005800e0	ldr	x8, [x20]
00000000005800e4	cmp	x25, x8
00000000005800e8	b.eq	0x58010c
00000000005800ec	ldr	x8, [x25, #0x28]
00000000005800f0	cbnz	x8, 0x5800fc
00000000005800f4	ldr	x8, [x25, #0x10]
00000000005800f8	cbz	x8, 0x58010c
00000000005800fc	mov	x0, x19
0000000000580100	adrp	x1, 920 ; 0x918000
0000000000580104	add	x1, x1, #0x660 ; literal pool for: ":"
0000000000580108	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
000000000058010c	add	x0, sp, #0x38
0000000000580110	mov	x19, x27
0000000000580114	mov	x1, x27
0000000000580118	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000058011c	add	x27, x25, #0x18
0000000000580120	ldr	x22, [x25, #0x20]
0000000000580124	cmp	x22, x27
0000000000580128	b.eq	0x5801f0
000000000058012c	ldrb	w8, [sp, #0x4f]
0000000000580130	sxtb	w9, w8
0000000000580134	ldr	x10, [sp, #0x40]
0000000000580138	cmp	w9, #0x0
000000000058013c	csel	x8, x10, x8, lt
0000000000580140	cbz	x8, 0x580150
0000000000580144	add	x0, sp, #0x38
0000000000580148	mov	x1, x26
000000000058014c	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
0000000000580150	add	x0, x22, #0x10
0000000000580154	bl	__ZNK8SNLocant3GetEv
0000000000580158	mov	x28, x0
000000000058015c	add	x0, sp, #0x8
0000000000580160	mov	x1, x21
0000000000580164	mov	w2, #0x27
0000000000580168	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006Emc
000000000058016c	ldrb	w8, [x28, #0x17]
0000000000580170	sxtb	w9, w8
0000000000580174	ldp	x10, x11, [x28]
0000000000580178	cmp	w9, #0x0
000000000058017c	csel	x2, x10, x28, lt
0000000000580180	csel	x3, x11, x8, lt
0000000000580184	add	x0, sp, #0x8
0000000000580188	mov	x1, #0x0
000000000058018c	bl	0x888d34 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6insertEmPKcm
0000000000580190	ldr	q0, [x0]
0000000000580194	ldr	x8, [x0, #0x10]
0000000000580198	str	x8, [sp, #0x30]
000000000058019c	str	q0, [sp, #0x20]
00000000005801a0	stp	xzr, xzr, [x0, #0x8]
00000000005801a4	str	xzr, [x0]
00000000005801a8	ldrb	w8, [sp, #0x37]
00000000005801ac	sxtb	w9, w8
00000000005801b0	ldp	x10, x11, [sp, #0x20]
00000000005801b4	cmp	w9, #0x0
00000000005801b8	csel	x1, x10, x24, lt
00000000005801bc	csel	x2, x11, x8, lt
00000000005801c0	add	x0, sp, #0x38
00000000005801c4	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000005801c8	ldrsb	w8, [sp, #0x37]
00000000005801cc	tbz	w8, #0x1f, 0x5801d8
00000000005801d0	ldr	x0, [sp, #0x20]
00000000005801d4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005801d8	ldrsb	w8, [sp, #0x1f]
00000000005801dc	tbz	w8, #0x1f, 0x5801e8
00000000005801e0	ldr	x0, [sp, #0x8]
00000000005801e4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005801e8	ldr	x22, [x22, #0x8]
00000000005801ec	b	0x580124
00000000005801f0	ldr	x8, [x25, #0x10]
00000000005801f4	mov	x27, x19
00000000005801f8	ldr	x19, [sp]
00000000005801fc	cbz	x8, 0x580218
0000000000580200	ldr	x8, [x25, #0x28]
0000000000580204	cbz	x8, 0x580218
0000000000580208	add	x0, sp, #0x38
000000000058020c	adrp	x1, 920 ; 0x918000
0000000000580210	add	x1, x1, #0xe77 ; literal pool for: "-"
0000000000580214	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
0000000000580218	ldrb	w8, [sp, #0x4f]
000000000058021c	sxtb	w9, w8
0000000000580220	ldp	x10, x11, [sp, #0x38]
0000000000580224	cmp	w9, #0x0
0000000000580228	add	x9, sp, #0x38
000000000058022c	csel	x1, x10, x9, lt
0000000000580230	csel	x2, x11, x8, lt
0000000000580234	mov	x0, x19
0000000000580238	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
000000000058023c	add	x0, sp, #0x38
0000000000580240	mov	x1, x27
0000000000580244	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
0000000000580248	ldr	x22, [x25, #0x8]
000000000058024c	cmp	x22, x25
0000000000580250	b.eq	0x5802d4
0000000000580254	add	x0, x22, #0x10
0000000000580258	bl	__ZNK8SNLocant3GetEv
000000000058025c	ldrb	w8, [x0, #0x17]
0000000000580260	sxtb	w9, w8
0000000000580264	ldp	x10, x11, [x0]
0000000000580268	cmp	w9, #0x0
000000000058026c	csel	x1, x10, x0, lt
0000000000580270	csel	x2, x11, x8, lt
0000000000580274	add	x0, sp, #0x38
0000000000580278	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
000000000058027c	ldr	x8, [x20]
0000000000580280	subs	x8, x25, x8
0000000000580284	b.eq	0x5802cc
0000000000580288	asr	x8, x8, #4
000000000058028c	mul	x1, x8, x23
0000000000580290	add	x0, sp, #0x20
0000000000580294	mov	w2, #0x27
0000000000580298	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006Emc
000000000058029c	ldrb	w8, [sp, #0x37]
00000000005802a0	sxtb	w9, w8
00000000005802a4	ldp	x10, x11, [sp, #0x20]
00000000005802a8	cmp	w9, #0x0
00000000005802ac	csel	x1, x10, x24, lt
00000000005802b0	csel	x2, x11, x8, lt
00000000005802b4	add	x0, sp, #0x38
00000000005802b8	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000005802bc	ldrsb	w8, [sp, #0x37]
00000000005802c0	tbz	w8, #0x1f, 0x5802cc
00000000005802c4	ldr	x0, [sp, #0x20]
00000000005802c8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005802cc	ldr	x22, [x22, #0x8]
00000000005802d0	b	0x58024c
00000000005802d4	ldrb	w8, [sp, #0x4f]
00000000005802d8	sxtb	w10, w8
00000000005802dc	ldr	x9, [sp, #0x40]
00000000005802e0	cmp	w10, #0x0
00000000005802e4	csel	x11, x9, x8, lt
00000000005802e8	cbz	x11, 0x580308
00000000005802ec	mov	x0, x19
00000000005802f0	adrp	x1, 924 ; 0x91c000
00000000005802f4	add	x1, x1, #0x8a ; literal pool for: "<i>"
00000000005802f8	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000005802fc	ldrb	w8, [sp, #0x4f]
0000000000580300	ldr	x9, [sp, #0x40]
0000000000580304	mov	x10, x8
0000000000580308	sxtb	w10, w10
000000000058030c	ldr	x11, [sp, #0x38]
0000000000580310	cmp	w10, #0x0
0000000000580314	add	x10, sp, #0x38
0000000000580318	csel	x1, x11, x10, lt
000000000058031c	csel	x2, x9, x8, lt
0000000000580320	mov	x0, x19
0000000000580324	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
0000000000580328	ldrb	w9, [sp, #0x4f]
000000000058032c	sxtb	w8, w9
0000000000580330	ldr	x10, [sp, #0x40]
0000000000580334	cmp	w8, #0x0
0000000000580338	csel	x9, x10, x9, lt
000000000058033c	cbz	x9, 0x580354
0000000000580340	mov	x0, x19
0000000000580344	adrp	x1, 924 ; 0x91c000
0000000000580348	add	x1, x1, #0x8e ; literal pool for: "</i>"
000000000058034c	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
0000000000580350	ldrb	w8, [sp, #0x4f]
0000000000580354	tbz	w8, #0x7, 0x580360
0000000000580358	ldr	x0, [sp, #0x38]
000000000058035c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000580360	add	x25, x25, #0x30
0000000000580364	ldr	x8, [x20, #0x8]
0000000000580368	cmp	x25, x8
000000000058036c	b.ne	0x5800e0
0000000000580370	b	0x5805f4
0000000000580374	mov	x21, x2
0000000000580378	adrp	x1, 917 ; 0x915000
000000000058037c	add	x1, x1, #0x2f9 ; literal pool for: ""
0000000000580380	add	x0, sp, #0x38
0000000000580384	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000580388	ldr	x8, [x20]
000000000058038c	add	x9, x8, #0x18
0000000000580390	ldr	x25, [x8, #0x20]
0000000000580394	cmp	x25, x9
0000000000580398	b.eq	0x580484
000000000058039c	add	w8, w21, w22
00000000005803a0	sub	w8, w8, #0x1
00000000005803a4	sxtw	x22, w8
00000000005803a8	add	x26, sp, #0x20
00000000005803ac	adrp	x23, 919 ; 0x917000
00000000005803b0	add	x23, x23, #0x859 ; literal pool for: ","
00000000005803b4	ldrb	w8, [sp, #0x4f]
00000000005803b8	sxtb	w9, w8
00000000005803bc	ldr	x10, [sp, #0x40]
00000000005803c0	cmp	w9, #0x0
00000000005803c4	csel	x8, x10, x8, lt
00000000005803c8	cbz	x8, 0x5803d8
00000000005803cc	add	x0, sp, #0x38
00000000005803d0	mov	x1, x23
00000000005803d4	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000005803d8	add	x0, x25, #0x10
00000000005803dc	bl	__ZNK8SNLocant3GetEv
00000000005803e0	mov	x24, x0
00000000005803e4	add	x0, sp, #0x8
00000000005803e8	mov	x1, x22
00000000005803ec	mov	w2, #0x27
00000000005803f0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006Emc
00000000005803f4	ldrb	w8, [x24, #0x17]
00000000005803f8	sxtb	w9, w8
00000000005803fc	ldp	x10, x11, [x24]
0000000000580400	cmp	w9, #0x0
0000000000580404	csel	x2, x10, x24, lt
0000000000580408	csel	x3, x11, x8, lt
000000000058040c	add	x0, sp, #0x8
0000000000580410	mov	x1, #0x0
0000000000580414	bl	0x888d34 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6insertEmPKcm
0000000000580418	ldr	q0, [x0]
000000000058041c	ldr	x8, [x0, #0x10]
0000000000580420	str	x8, [sp, #0x30]
0000000000580424	str	q0, [sp, #0x20]
0000000000580428	stp	xzr, xzr, [x0, #0x8]
000000000058042c	str	xzr, [x0]
0000000000580430	ldrb	w8, [sp, #0x37]
0000000000580434	sxtb	w9, w8
0000000000580438	ldp	x10, x11, [sp, #0x20]
000000000058043c	cmp	w9, #0x0
0000000000580440	csel	x1, x10, x26, lt
0000000000580444	csel	x2, x11, x8, lt
0000000000580448	add	x0, sp, #0x38
000000000058044c	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
0000000000580450	ldrsb	w8, [sp, #0x37]
0000000000580454	tbz	w8, #0x1f, 0x580460
0000000000580458	ldr	x0, [sp, #0x20]
000000000058045c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000580460	ldrsb	w8, [sp, #0x1f]
; ... (truncated 148 instructions)
```

### `SNParentHydrideFusedRing::ReplaceBenzoringsWithBenzohets(std::__1::vector<COMPONENT_CANDIDATE*, std::__1::allocator<COMPONENT_CANDIDATE*>> const&, ccSet const&, std::__1::vector<COMPONENT_CANDIDATE*, std::__1::allocator<COMPONENT_CANDIDATE*>>&, COMPONENT_CANDIDATE*) const`

- **符号原名**：`__ZNK24SNParentHydrideFusedRing30ReplaceBenzoringsWithBenzohetsERKNSt3__16vectorIP19COMPONENT_CANDIDATENS0_9allocatorIS3_EEEERK5ccSetRS6_S3_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：195 行

```asm
00000000005790c4	sub	sp, sp, #0xc0
00000000005790c8	stp	x28, x27, [sp, #0x60]
00000000005790cc	stp	x26, x25, [sp, #0x70]
00000000005790d0	stp	x24, x23, [sp, #0x80]
00000000005790d4	stp	x22, x21, [sp, #0x90]
00000000005790d8	stp	x20, x19, [sp, #0xa0]
00000000005790dc	stp	x29, x30, [sp, #0xb0]
00000000005790e0	add	x29, sp, #0xb0
00000000005790e4	mov	x21, x4
00000000005790e8	mov	x19, x3
00000000005790ec	mov	x22, x1
00000000005790f0	mov	x23, x0
00000000005790f4	ldp	x9, x8, [x1]
00000000005790f8	cmp	x9, x8
00000000005790fc	b.eq	0x57911c
0000000000579100	ldr	x10, [x9]
0000000000579104	cmp	x10, x21
0000000000579108	b.eq	0x57911c
000000000057910c	add	x9, x9, #0x8
0000000000579110	cmp	x9, x8
0000000000579114	b.ne	0x579100
0000000000579118	mov	x9, x8
000000000057911c	cmp	x9, x8
0000000000579120	b.ne	0x57937c
0000000000579124	str	x2, [sp]
0000000000579128	ldr	x0, [x23, #0x518]
000000000057912c	bl	__Z13ccGetRingInfoRK10ccMolecule
0000000000579130	add	x0, sp, #0x8
0000000000579134	mov	w1, #-0x1
0000000000579138	bl	__ZN5ccSetC1Ei
000000000057913c	ldp	x8, x9, [x22]
0000000000579140	cmp	x9, x8
0000000000579144	b.eq	0x5792a4
0000000000579148	mov	x26, #0x0
000000000057914c	add	x24, x21, #0xa0
0000000000579150	add	x25, x19, #0x10
0000000000579154	mov	x28, #0x1fffffffffffffff
0000000000579158	ldr	x20, [x8, x26, lsl #3]
000000000057915c	ldr	w0, [x20, #0xf4]
0000000000579160	tbz	w0, #0x1f, 0x579170
0000000000579164	add	x0, x20, #0xa0
0000000000579168	bl	__ZNK5ccSet14CountTotalBitsEv
000000000057916c	str	w0, [x20, #0xf4]
0000000000579170	cmp	w0, #0x2
0000000000579174	b.lt	0x5791d0
0000000000579178	ldr	x8, [x22]
000000000057917c	ldr	x8, [x8, x26, lsl #3]
0000000000579180	add	x0, x8, #0xa0
0000000000579184	mov	x1, x24
0000000000579188	bl	__ZNK5ccSet10IntersectsERKS_
000000000057918c	cbz	w0, 0x5791d0
0000000000579190	ldr	x9, [x23, #0x728]
0000000000579194	ldr	x8, [x23, #0x730]
0000000000579198	cmp	x9, x8
000000000057919c	b.eq	0x5791c4
00000000005791a0	ldr	x10, [x22]
00000000005791a4	ldr	x10, [x10, x26, lsl #3]
00000000005791a8	ldr	x11, [x9]
00000000005791ac	cmp	x11, x10
00000000005791b0	b.eq	0x5791c4
00000000005791b4	add	x9, x9, #0x8
00000000005791b8	cmp	x9, x8
00000000005791bc	b.ne	0x5791a8
00000000005791c0	mov	x9, x8
00000000005791c4	cmp	x9, x8
00000000005791c8	b.eq	0x579290
00000000005791cc	b	0x57936c
00000000005791d0	ldr	x20, [x22]
00000000005791d4	ldp	x8, x9, [x19, #0x8]
00000000005791d8	cmp	x8, x9
00000000005791dc	b.eq	0x5791f0
00000000005791e0	ldr	x9, [x20, x26, lsl #3]
00000000005791e4	str	x9, [x8], #0x8
00000000005791e8	str	x8, [x19, #0x8]
00000000005791ec	b	0x57927c
00000000005791f0	ldr	x9, [x19]
00000000005791f4	sub	x8, x8, x9
00000000005791f8	asr	x27, x8, #3
00000000005791fc	add	x9, x27, #0x1
0000000000579200	lsr	x10, x9, #61
0000000000579204	cbnz	x10, 0x57939c
0000000000579208	asr	x10, x8, #2
000000000057920c	cmp	x10, x9
0000000000579210	csel	x9, x10, x9, hi
0000000000579214	mov	x10, #0x7ffffffffffffff8
0000000000579218	cmp	x8, x10
000000000057921c	csel	x1, x9, x28, lo
0000000000579220	cbz	x1, 0x579230
0000000000579224	mov	x0, x25
0000000000579228	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP19COMPONENT_CANDIDATEEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
000000000057922c	b	0x579234
0000000000579230	mov	x0, #0x0
0000000000579234	add	x9, x0, x27, lsl #3
0000000000579238	ldr	x8, [x20, x26, lsl #3]
000000000057923c	mov	x10, x9
0000000000579240	str	x8, [x10], #0x8
0000000000579244	ldp	x11, x8, [x19]
0000000000579248	cmp	x8, x11
000000000057924c	b.eq	0x579264
0000000000579250	ldr	x12, [x8, #-0x8]!
0000000000579254	str	x12, [x9, #-0x8]!
0000000000579258	cmp	x8, x11
000000000057925c	b.ne	0x579250
0000000000579260	ldr	x8, [x19]
0000000000579264	add	x11, x0, x1, lsl #3
0000000000579268	stp	x9, x10, [x19]
000000000057926c	str	x11, [x19, #0x10]
0000000000579270	cbz	x8, 0x57927c
0000000000579274	mov	x0, x8
0000000000579278	bl	0x889280 ; symbol stub for: __ZdlPv
000000000057927c	ldr	x8, [x22]
0000000000579280	ldr	x8, [x8, x26, lsl #3]
0000000000579284	add	x1, x8, #0xa0
0000000000579288	add	x0, sp, #0x8
000000000057928c	bl	__ZN5ccSetpLERKS_
0000000000579290	add	x26, x26, #0x1
0000000000579294	ldp	x8, x9, [x22]
0000000000579298	sub	x9, x9, x8
000000000057929c	cmp	x26, x9, asr #3
00000000005792a0	b.lo	0x579158
00000000005792a4	mov	x0, x19
00000000005792a8	ldr	x9, [x0, #0x10]!
00000000005792ac	ldur	x8, [x0, #-0x8]
00000000005792b0	cmp	x8, x9
00000000005792b4	b.eq	0x5792c8
00000000005792b8	str	x21, [x8], #0x8
00000000005792bc	str	x8, [x19, #0x8]
00000000005792c0	ldr	x22, [sp]
00000000005792c4	b	0x579350
00000000005792c8	ldr	x9, [x19]
00000000005792cc	sub	x8, x8, x9
00000000005792d0	asr	x20, x8, #3
00000000005792d4	add	x9, x20, #0x1
00000000005792d8	lsr	x10, x9, #61
00000000005792dc	ldr	x22, [sp]
00000000005792e0	cbnz	x10, 0x5793a8
00000000005792e4	asr	x10, x8, #2
00000000005792e8	cmp	x10, x9
00000000005792ec	csel	x9, x10, x9, hi
00000000005792f0	mov	x10, #0x7ffffffffffffff8
00000000005792f4	mov	x11, #0x1fffffffffffffff
00000000005792f8	cmp	x8, x10
00000000005792fc	csel	x1, x9, x11, lo
0000000000579300	cbz	x1, 0x57930c
0000000000579304	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP19COMPONENT_CANDIDATEEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
0000000000579308	b	0x579310
000000000057930c	mov	x0, #0x0
0000000000579310	add	x9, x0, x20, lsl #3
0000000000579314	add	x8, x0, x1, lsl #3
0000000000579318	mov	x10, x9
000000000057931c	str	x21, [x10], #0x8
0000000000579320	ldp	x11, x0, [x19]
0000000000579324	cmp	x0, x11
0000000000579328	b.eq	0x579340
000000000057932c	ldr	x12, [x0, #-0x8]!
0000000000579330	str	x12, [x9, #-0x8]!
0000000000579334	cmp	x0, x11
0000000000579338	b.ne	0x57932c
000000000057933c	ldr	x0, [x19]
0000000000579340	stp	x9, x10, [x19]
0000000000579344	str	x8, [x19, #0x10]
0000000000579348	cbz	x0, 0x579350
000000000057934c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000579350	add	x1, x21, #0xa0
0000000000579354	add	x0, sp, #0x8
0000000000579358	bl	__ZN5ccSetpLERKS_
000000000057935c	add	x0, sp, #0x8
0000000000579360	mov	x1, x22
0000000000579364	bl	__ZNK5ccSeteqERKS_
0000000000579368	tbnz	w0, #0x0, 0x579374
000000000057936c	ldr	x8, [x19]
0000000000579370	str	x8, [x19, #0x8]
0000000000579374	add	x0, sp, #0x8
0000000000579378	bl	__ZN5ccSetD1Ev
000000000057937c	ldp	x29, x30, [sp, #0xb0]
0000000000579380	ldp	x20, x19, [sp, #0xa0]
0000000000579384	ldp	x22, x21, [sp, #0x90]
0000000000579388	ldp	x24, x23, [sp, #0x80]
000000000057938c	ldp	x26, x25, [sp, #0x70]
0000000000579390	ldp	x28, x27, [sp, #0x60]
0000000000579394	add	sp, sp, #0xc0
0000000000579398	ret
000000000057939c	mov	x0, x19
00000000005793a0	bl	__ZNKSt3__16vectorIP19COMPONENT_CANDIDATENS_9allocatorIS2_EEE20__throw_length_errorB8ue170006Ev
00000000005793a4	b	0x5793b0
00000000005793a8	mov	x0, x19
00000000005793ac	bl	__ZNKSt3__16vectorIP19COMPONENT_CANDIDATENS_9allocatorIS2_EEE20__throw_length_errorB8ue170006Ev
00000000005793b0	brk	#0x1
00000000005793b4	b	0x5793bc
00000000005793b8	b	0x5793bc
00000000005793bc	mov	x19, x0
00000000005793c0	add	x0, sp, #0x8
00000000005793c4	bl	__ZN5ccSetD1Ev
00000000005793c8	mov	x0, x19
00000000005793cc	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `SNParentHydrideFusedRing::GetBenzoHeterocycleFusionName(SNNamedObject&, bool)`

- **符号原名**：`__ZN24SNParentHydrideFusedRing29GetBenzoHeterocycleFusionNameER13SNNamedObjectb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：167 行

```asm
00000000005793d0	sub	sp, sp, #0xa0
00000000005793d4	stp	x22, x21, [sp, #0x70]
00000000005793d8	stp	x20, x19, [sp, #0x80]
00000000005793dc	stp	x29, x30, [sp, #0x90]
00000000005793e0	add	x29, sp, #0x90
00000000005793e4	mov	x20, x2
00000000005793e8	mov	x21, x1
00000000005793ec	mov	x19, x8
00000000005793f0	adrp	x8, 1067 ; 0x9a4000
00000000005793f4	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000005793f8	ldr	x8, [x8]
00000000005793fc	stur	x8, [x29, #-0x28]
0000000000579400	adrp	x22, 927 ; 0x918000
0000000000579404	add	x22, x22, #0xe77 ; literal pool for: "-"
0000000000579408	add	x0, sp, #0x38
000000000057940c	mov	x1, x22
0000000000579410	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000579414	add	x0, sp, #0x20
0000000000579418	mov	x1, x22
000000000057941c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000579420	add	x1, sp, #0x38
0000000000579424	add	x2, sp, #0x20
0000000000579428	mov	x8, x19
000000000057942c	mov	x0, x21
0000000000579430	bl	__ZN13SNNamedObject11GetBaseNameERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_
0000000000579434	ldrsb	w8, [sp, #0x37]
0000000000579438	tbz	w8, #0x1f, 0x579444
000000000057943c	ldr	x0, [sp, #0x20]
0000000000579440	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000579444	ldrsb	w8, [sp, #0x4f]
0000000000579448	tbz	w8, #0x1f, 0x579454
000000000057944c	ldr	x0, [sp, #0x38]
0000000000579450	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000579454	ldr	x8, [x21, #0x258]
0000000000579458	add	x9, x21, #0x260
000000000057945c	cmp	x8, #0x0
0000000000579460	csel	x8, x9, x8, eq
0000000000579464	ldr	w8, [x8, #0x1c8]
0000000000579468	cmp	w8, #0x68
000000000057946c	b.ne	0x579478
0000000000579470	mov	w0, #0x486
0000000000579474	bl	__Z16ThrowSNExceptioni
0000000000579478	add	x8, sp, #0x38
000000000057947c	mov	x0, x21
0000000000579480	bl	__ZNK13SNNamedObject29GetHeteroCycleBaseNameLocantsEv
0000000000579484	ldrsb	w8, [sp, #0x4f]
0000000000579488	tbnz	w8, #0x1f, 0x579498
000000000057948c	and	x8, x8, #0xff
0000000000579490	cbnz	w8, 0x5794a0
0000000000579494	b	0x579554
0000000000579498	ldr	x8, [sp, #0x40]
000000000057949c	cbz	x8, 0x579554
00000000005794a0	sub	x3, x8, #0x1
00000000005794a4	add	x0, sp, #0x8
00000000005794a8	add	x1, sp, #0x38
00000000005794ac	sub	x4, x29, #0x40
00000000005794b0	mov	x2, #0x0
00000000005794b4	bl	0x888da0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2ERKS5_mmRKS4_
00000000005794b8	adrp	x2, 926 ; 0x917000
00000000005794bc	add	x2, x2, #0x84f ; literal pool for: "["
00000000005794c0	add	x0, sp, #0x8
00000000005794c4	mov	x1, #0x0
00000000005794c8	bl	0x888d28 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6insertEmPKc
00000000005794cc	ldr	q0, [x0]
00000000005794d0	ldr	x8, [x0, #0x10]
00000000005794d4	str	x8, [sp, #0x30]
00000000005794d8	str	q0, [sp, #0x20]
00000000005794dc	stp	xzr, xzr, [x0, #0x8]
00000000005794e0	str	xzr, [x0]
00000000005794e4	adrp	x1, 926 ; 0x917000
00000000005794e8	add	x1, x1, #0x857 ; literal pool for: "]"
00000000005794ec	add	x0, sp, #0x20
00000000005794f0	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000005794f4	ldp	x21, x8, [x0]
00000000005794f8	stur	x8, [x29, #-0x38]
00000000005794fc	ldur	x8, [x0, #0xf]
0000000000579500	stur	x8, [x29, #-0x31]
0000000000579504	ldrb	w22, [x0, #0x17]
0000000000579508	stp	xzr, xzr, [x0, #0x8]
000000000057950c	str	xzr, [x0]
0000000000579510	ldrsb	w8, [sp, #0x4f]
0000000000579514	tbz	w8, #0x1f, 0x579520
0000000000579518	ldr	x0, [sp, #0x38]
000000000057951c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000579520	ldur	x8, [x29, #-0x38]
0000000000579524	stp	x21, x8, [sp, #0x38]
0000000000579528	ldur	x8, [x29, #-0x31]
000000000057952c	stur	x8, [sp, #0x47]
0000000000579530	strb	w22, [sp, #0x4f]
0000000000579534	ldrsb	w8, [sp, #0x37]
0000000000579538	tbz	w8, #0x1f, 0x579544
000000000057953c	ldr	x0, [sp, #0x20]
0000000000579540	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000579544	ldrsb	w8, [sp, #0x1f]
0000000000579548	tbz	w8, #0x1f, 0x579554
000000000057954c	ldr	x0, [sp, #0x8]
0000000000579550	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000579554	add	x8, sp, #0x20
0000000000579558	add	x0, sp, #0x38
000000000057955c	mov	x1, x19
0000000000579560	bl	__ZNSt3__1plB8ue170006IcNS_11char_traitsIcEENS_9allocatorIcEEEENS_12basic_stringIT_T0_T1_EERKS9_SB_
0000000000579564	ldrsb	w8, [x19, #0x17]
0000000000579568	tbz	w8, #0x1f, 0x579574
000000000057956c	ldr	x0, [x19]
0000000000579570	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000579574	ldr	q0, [sp, #0x20]
0000000000579578	str	q0, [x19]
000000000057957c	ldr	x8, [sp, #0x30]
0000000000579580	str	x8, [x19, #0x10]
0000000000579584	tbnz	w20, #0x0, 0x579590
0000000000579588	mov	x0, x19
000000000057958c	bl	__Z23PrefixizeRingNameEndingRNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE
0000000000579590	ldrsb	w8, [sp, #0x4f]
0000000000579594	tbz	w8, #0x1f, 0x5795a0
0000000000579598	ldr	x0, [sp, #0x38]
000000000057959c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005795a0	ldur	x8, [x29, #-0x28]
00000000005795a4	adrp	x9, 1067 ; 0x9a4000
00000000005795a8	ldr	x9, [x9, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000005795ac	ldr	x9, [x9]
00000000005795b0	cmp	x9, x8
00000000005795b4	b.ne	0x5795cc
00000000005795b8	ldp	x29, x30, [sp, #0x90]
00000000005795bc	ldp	x20, x19, [sp, #0x80]
00000000005795c0	ldp	x22, x21, [sp, #0x70]
00000000005795c4	add	sp, sp, #0xa0
00000000005795c8	ret
00000000005795cc	bl	0x8893a0 ; symbol stub for: ___stack_chk_fail
00000000005795d0	b	0x57960c
00000000005795d4	b	0x579624
00000000005795d8	mov	x20, x0
00000000005795dc	ldrsb	w8, [sp, #0x37]
00000000005795e0	tbz	w8, #0x1f, 0x5795f4
00000000005795e4	ldr	x0, [sp, #0x20]
00000000005795e8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005795ec	b	0x5795f4
00000000005795f0	mov	x20, x0
00000000005795f4	ldrsb	w8, [sp, #0x1f]
00000000005795f8	tbz	w8, #0x1f, 0x579610
00000000005795fc	ldr	x0, [sp, #0x8]
0000000000579600	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000579604	b	0x579610
0000000000579608	b	0x57960c
000000000057960c	mov	x20, x0
0000000000579610	ldrsb	w8, [sp, #0x4f]
0000000000579614	tbz	w8, #0x1f, 0x579628
0000000000579618	ldr	x0, [sp, #0x38]
000000000057961c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000579620	b	0x579628
0000000000579624	mov	x20, x0
0000000000579628	ldrsb	w8, [x19, #0x17]
000000000057962c	tbz	w8, #0x1f, 0x579664
0000000000579630	ldr	x0, [x19]
0000000000579634	b	0x579660
0000000000579638	mov	x20, x0
000000000057963c	ldrsb	w8, [sp, #0x37]
0000000000579640	tbz	w8, #0x1f, 0x579654
0000000000579644	ldr	x0, [sp, #0x20]
0000000000579648	bl	0x889280 ; symbol stub for: __ZdlPv
000000000057964c	b	0x579654
0000000000579650	mov	x20, x0
0000000000579654	ldrsb	w8, [sp, #0x4f]
0000000000579658	tbz	w8, #0x1f, 0x579664
000000000057965c	ldr	x0, [sp, #0x38]
0000000000579660	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000579664	mov	x0, x20
0000000000579668	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `SNParentHydrideFusedRing::GetMaxMembersInHzRow(ccSet const&) const`

- **符号原名**：`__ZNK24SNParentHydrideFusedRing20GetMaxMembersInHzRowERK5ccSet`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：138 行

```asm
000000000056759c	sub	sp, sp, #0x170
00000000005675a0	stp	x22, x21, [sp, #0x140]
00000000005675a4	stp	x20, x19, [sp, #0x150]
00000000005675a8	stp	x29, x30, [sp, #0x160]
00000000005675ac	add	x29, sp, #0x160
00000000005675b0	mov	x20, x0
00000000005675b4	sub	x21, x29, #0x90
00000000005675b8	sub	x0, x29, #0x90
00000000005675bc	bl	__ZN5ccSetC1ERKS_
00000000005675c0	ldur	w8, [x29, #-0x40]
00000000005675c4	cmn	w8, #0x1
00000000005675c8	b.ne	0x56761c
00000000005675cc	ldr	x0, [x20, #0x518]
00000000005675d0	mov	w1, #0x0
00000000005675d4	bl	__ZNK10ccMolecule11GetRingInfoEN10ccRingInfo14PerceptionTypeE
00000000005675d8	mov	x19, x0
00000000005675dc	ldr	x8, [x20]
00000000005675e0	ldr	x8, [x8, #0xe8]
00000000005675e4	mov	x0, x20
00000000005675e8	blr	x8
00000000005675ec	mov	w1, #-0x1
00000000005675f0	bl	__ZNK5ccSet7NextMemEi
00000000005675f4	mov	x1, x0
00000000005675f8	add	x8, sp, #0x78
00000000005675fc	mov	x0, x19
0000000000567600	mov	w2, #0x1
0000000000567604	bl	__ZNK10ccRingInfo15GetRBlocksRingsEiNS_8RingTypeE
0000000000567608	sub	x0, x29, #0x90
000000000056760c	add	x1, sp, #0x78
0000000000567610	bl	__ZN5ccSetaSERKS_
0000000000567614	add	x0, sp, #0x78
0000000000567618	bl	__ZN5ccSetD1Ev
000000000056761c	add	x19, x20, #0x758
0000000000567620	str	x21, [sp, #0x78]
0000000000567624	adrp	x2, 1085 ; 0x9a4000
0000000000567628	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000056762c	sub	x1, x29, #0x90
0000000000567630	add	x3, sp, #0x78
0000000000567634	add	x4, sp, #0x20
0000000000567638	mov	x0, x19
000000000056763c	bl	__ZNSt3__16__treeINS_12__value_typeI5ccSetiEENS_19__map_value_compareIS2_S3_NS_4lessIS2_EELb1EEENS_9allocatorIS3_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSF_IJEEEEEENS_4pairINS_15__tree_iteratorIS3_PNS_11__tree_nodeIS3_PvEElEEbEERKT_DpOT0_
0000000000567640	ldr	w8, [x0, #0x78]
0000000000567644	cbnz	w8, 0x567728
0000000000567648	add	x0, sp, #0x78
000000000056764c	mov	w1, #-0x1
0000000000567650	bl	__ZN5ccSetC1Ei
0000000000567654	add	x0, sp, #0x20
0000000000567658	mov	w1, #-0x1
000000000056765c	bl	__ZN5ccSetC1Ei
0000000000567660	stp	xzr, xzr, [sp, #0x8]
0000000000567664	str	xzr, [sp, #0x18]
0000000000567668	ldr	x0, [x20, #0x518]
000000000056766c	sub	x1, x29, #0x90
0000000000567670	add	x2, sp, #0x78
0000000000567674	add	x3, sp, #0x20
0000000000567678	add	x4, sp, #0x8
000000000056767c	bl	__Z24ccGetLongestChainOfRingsRK10ccMoleculeRK5ccSetRS2_S5_RNSt3__16vectorINS7_IiNS6_9allocatorIiEEEENS8_ISA_EEEE
0000000000567680	ldp	x10, x8, [sp, #0x8]
0000000000567684	subs	x9, x8, x10
0000000000567688	b.eq	0x5676dc
000000000056768c	mov	w8, #0x0
0000000000567690	mov	x11, #-0x5555555555555556
0000000000567694	movk	x11, #0xaaab
0000000000567698	movk	x11, #0x2aaa, lsl #48
000000000056769c	smulh	x9, x9, x11
00000000005676a0	asr	x11, x9, #2
00000000005676a4	add	x9, x11, x9, lsr #63
00000000005676a8	cmp	x9, #0x1
00000000005676ac	csinc	x9, x9, xzr, hi
00000000005676b0	add	x10, x10, #0x8
00000000005676b4	ldp	x12, x11, [x10, #-0x8]
00000000005676b8	sub	x11, x11, x12
00000000005676bc	asr	x11, x11, #2
00000000005676c0	cmp	x11, w8, sxtw
00000000005676c4	csel	w8, w11, w8, hi
00000000005676c8	add	x10, x10, #0x18
00000000005676cc	subs	x9, x9, #0x1
00000000005676d0	b.ne	0x5676b4
00000000005676d4	add	w20, w8, #0x1
00000000005676d8	b	0x5676e0
00000000005676dc	mov	w20, #0x1
00000000005676e0	sub	x8, x29, #0x90
00000000005676e4	stur	x8, [x29, #-0x30]
00000000005676e8	adrp	x2, 1085 ; 0x9a4000
00000000005676ec	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000005676f0	sub	x1, x29, #0x90
00000000005676f4	sub	x3, x29, #0x30
00000000005676f8	sub	x4, x29, #0x38
00000000005676fc	mov	x0, x19
0000000000567700	bl	__ZNSt3__16__treeINS_12__value_typeI5ccSetiEENS_19__map_value_compareIS2_S3_NS_4lessIS2_EELb1EEENS_9allocatorIS3_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSF_IJEEEEEENS_4pairINS_15__tree_iteratorIS3_PNS_11__tree_nodeIS3_PvEElEEbEERKT_DpOT0_
0000000000567704	str	w20, [x0, #0x78]
0000000000567708	add	x8, sp, #0x8
000000000056770c	stur	x8, [x29, #-0x28]
0000000000567710	sub	x0, x29, #0x28
0000000000567714	bl	__ZNSt3__16vectorINS0_IiNS_9allocatorIiEEEENS1_IS3_EEE16__destroy_vectorclB8ue170006Ev
0000000000567718	add	x0, sp, #0x20
000000000056771c	bl	__ZN5ccSetD1Ev
0000000000567720	add	x0, sp, #0x78
0000000000567724	bl	__ZN5ccSetD1Ev
0000000000567728	sub	x8, x29, #0x90
000000000056772c	str	x8, [sp, #0x78]
0000000000567730	adrp	x2, 1085 ; 0x9a4000
0000000000567734	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000567738	sub	x1, x29, #0x90
000000000056773c	add	x3, sp, #0x78
0000000000567740	add	x4, sp, #0x20
0000000000567744	mov	x0, x19
0000000000567748	bl	__ZNSt3__16__treeINS_12__value_typeI5ccSetiEENS_19__map_value_compareIS2_S3_NS_4lessIS2_EELb1EEENS_9allocatorIS3_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSF_IJEEEEEENS_4pairINS_15__tree_iteratorIS3_PNS_11__tree_nodeIS3_PvEElEEbEERKT_DpOT0_
000000000056774c	ldr	w19, [x0, #0x78]
0000000000567750	sub	x0, x29, #0x90
0000000000567754	bl	__ZN5ccSetD1Ev
0000000000567758	mov	x0, x19
000000000056775c	ldp	x29, x30, [sp, #0x160]
0000000000567760	ldp	x20, x19, [sp, #0x150]
0000000000567764	ldp	x22, x21, [sp, #0x140]
0000000000567768	add	sp, sp, #0x170
000000000056776c	ret
0000000000567770	b	0x567774
0000000000567774	mov	x19, x0
0000000000567778	add	x8, sp, #0x8
000000000056777c	stur	x8, [x29, #-0x28]
0000000000567780	sub	x0, x29, #0x28
0000000000567784	bl	__ZNSt3__16vectorINS0_IiNS_9allocatorIiEEEENS1_IS3_EEE16__destroy_vectorclB8ue170006Ev
0000000000567788	add	x0, sp, #0x20
000000000056778c	bl	__ZN5ccSetD1Ev
0000000000567790	b	0x5677a0
0000000000567794	b	0x56779c
0000000000567798	b	0x5677b0
000000000056779c	mov	x19, x0
00000000005677a0	add	x0, sp, #0x78
00000000005677a4	bl	__ZN5ccSetD1Ev
00000000005677a8	b	0x5677b4
00000000005677ac	b	0x5677b0
00000000005677b0	mov	x19, x0
00000000005677b4	sub	x0, x29, #0x90
00000000005677b8	bl	__ZN5ccSetD1Ev
00000000005677bc	mov	x0, x19
00000000005677c0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `SNParentHydrideFusedRing::GetInteriorAtoms() const`

- **符号原名**：`__ZNK24SNParentHydrideFusedRing16GetInteriorAtomsEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：136 行

```asm
00000000005672cc	sub	sp, sp, #0x1c0
00000000005672d0	stp	x28, x27, [sp, #0x170]
00000000005672d4	stp	x24, x23, [sp, #0x180]
00000000005672d8	stp	x22, x21, [sp, #0x190]
00000000005672dc	stp	x20, x19, [sp, #0x1a0]
00000000005672e0	stp	x29, x30, [sp, #0x1b0]
00000000005672e4	add	x29, sp, #0x1b0
00000000005672e8	add	x19, x0, #0x38
00000000005672ec	ldr	w8, [x0, #0x88]
00000000005672f0	cmn	w8, #0x1
00000000005672f4	b.ne	0x567460
00000000005672f8	mov	x20, x0
00000000005672fc	ldr	x21, [x0, #0x518]
0000000000567300	mov	x0, x21
0000000000567304	mov	w1, #0x0
0000000000567308	bl	__ZNK10ccMolecule11GetRingInfoEN10ccRingInfo14PerceptionTypeE
000000000056730c	mov	x22, x0
0000000000567310	sub	x0, x29, #0xa0
0000000000567314	mov	w1, #-0x1
0000000000567318	bl	__ZN5ccSetC1Ei
000000000056731c	ldr	x8, [x20]
0000000000567320	ldr	x8, [x8, #0xe8]
0000000000567324	mov	x0, x20
0000000000567328	blr	x8
000000000056732c	mov	x23, x0
0000000000567330	ldr	x8, [x20]
0000000000567334	ldr	x8, [x8, #0xe8]
0000000000567338	mov	x0, x20
000000000056733c	blr	x8
0000000000567340	mov	x0, x23
0000000000567344	mov	w1, #-0x1
0000000000567348	bl	__ZNK5ccSet7NextMemEi
000000000056734c	mov	x23, x0
0000000000567350	cmn	w23, #0x1
0000000000567354	b.eq	0x567458
0000000000567358	add	x8, sp, #0xb8
000000000056735c	mov	x0, x22
0000000000567360	mov	x1, x23
0000000000567364	bl	__ZNK10ccRingInfo15GetRBlocksBondsEi
0000000000567368	add	x0, sp, #0xb8
000000000056736c	mov	w1, #-0x1
0000000000567370	bl	__ZNK5ccSet7NextMemEi
0000000000567374	mov	x1, x0
0000000000567378	stur	w1, [x29, #-0x44]
000000000056737c	cmn	w1, #0x1
0000000000567380	b.eq	0x5673f4
0000000000567384	add	x8, sp, #0x60
0000000000567388	mov	x0, x22
000000000056738c	mov	w2, #0x0
0000000000567390	bl	__ZNK10ccRingInfo13GetBondsRingsEiNS_8RingTypeE
0000000000567394	ldr	w24, [sp, #0xb4]
0000000000567398	tbz	w24, #0x1f, 0x5673ac
000000000056739c	add	x0, sp, #0x60
00000000005673a0	bl	__ZNK5ccSet14CountTotalBitsEv
00000000005673a4	mov	x24, x0
00000000005673a8	str	w0, [sp, #0xb4]
00000000005673ac	add	x0, sp, #0x60
00000000005673b0	bl	__ZN5ccSetD1Ev
00000000005673b4	cmp	w24, #0x1
00000000005673b8	b.ne	0x5673e0
00000000005673bc	add	x8, sp, #0x60
00000000005673c0	sub	x1, x29, #0x44
00000000005673c4	mov	x0, x21
00000000005673c8	bl	__Z10ccAlpha_BARK10ccMoleculeRKi
00000000005673cc	sub	x0, x29, #0xa0
00000000005673d0	add	x1, sp, #0x60
00000000005673d4	bl	__ZN5ccSetpLERKS_
00000000005673d8	add	x0, sp, #0x60
00000000005673dc	bl	__ZN5ccSetD1Ev
00000000005673e0	ldur	w1, [x29, #-0x44]
00000000005673e4	add	x0, sp, #0xb8
00000000005673e8	bl	__ZNK5ccSet7NextMemEi
00000000005673ec	mov	x1, x0
00000000005673f0	b	0x567378
00000000005673f4	add	x8, sp, #0x8
00000000005673f8	mov	x0, x22
00000000005673fc	mov	x1, x23
0000000000567400	bl	__ZNK10ccRingInfo15GetRBlocksAtomsEi
0000000000567404	add	x8, sp, #0x60
0000000000567408	add	x0, sp, #0x8
000000000056740c	sub	x1, x29, #0xa0
0000000000567410	bl	__ZNK5ccSetmiERKS_
0000000000567414	add	x1, sp, #0x60
0000000000567418	mov	x0, x19
000000000056741c	bl	__ZN5ccSetpLERKS_
0000000000567420	add	x0, sp, #0x60
0000000000567424	bl	__ZN5ccSetD1Ev
0000000000567428	add	x0, sp, #0x8
000000000056742c	bl	__ZN5ccSetD1Ev
0000000000567430	add	x0, sp, #0xb8
0000000000567434	bl	__ZN5ccSetD1Ev
0000000000567438	ldr	x8, [x20]
000000000056743c	ldr	x8, [x8, #0xe8]
0000000000567440	mov	x0, x20
0000000000567444	blr	x8
0000000000567448	mov	x1, x23
000000000056744c	bl	__ZNK5ccSet7NextMemEi
0000000000567450	mov	x23, x0
0000000000567454	b	0x567350
0000000000567458	sub	x0, x29, #0xa0
000000000056745c	bl	__ZN5ccSetD1Ev
0000000000567460	mov	x0, x19
0000000000567464	ldp	x29, x30, [sp, #0x1b0]
0000000000567468	ldp	x20, x19, [sp, #0x1a0]
000000000056746c	ldp	x22, x21, [sp, #0x190]
0000000000567470	ldp	x24, x23, [sp, #0x180]
0000000000567474	ldp	x28, x27, [sp, #0x170]
0000000000567478	add	sp, sp, #0x1c0
000000000056747c	ret
0000000000567480	b	0x5674ac
0000000000567484	mov	x19, x0
0000000000567488	add	x0, sp, #0x60
000000000056748c	bl	__ZN5ccSetD1Ev
0000000000567490	b	0x567498
0000000000567494	mov	x19, x0
0000000000567498	add	x0, sp, #0x8
000000000056749c	b	0x5674c4
00000000005674a0	b	0x5674d0
00000000005674a4	b	0x5674d0
00000000005674a8	b	0x5674ac
00000000005674ac	mov	x19, x0
00000000005674b0	b	0x5674dc
00000000005674b4	b	0x5674bc
00000000005674b8	b	0x5674d0
00000000005674bc	mov	x19, x0
00000000005674c0	add	x0, sp, #0x60
00000000005674c4	bl	__ZN5ccSetD1Ev
00000000005674c8	b	0x5674d4
00000000005674cc	b	0x5674d0
00000000005674d0	mov	x19, x0
00000000005674d4	add	x0, sp, #0xb8
00000000005674d8	bl	__ZN5ccSetD1Ev
00000000005674dc	sub	x0, x29, #0xa0
00000000005674e0	bl	__ZN5ccSetD1Ev
00000000005674e4	mov	x0, x19
00000000005674e8	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `SNParentHydrideFusedRing::SNParentHydrideFusedRing(SNNamedObject const*, ccSet const&, molecularBaseType)`

- **符号原名**：`__ZN24SNParentHydrideFusedRingC2EPK13SNNamedObjectRK5ccSet17molecularBaseType`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：123 行

```asm
0000000000566eec	sub	sp, sp, #0x120
0000000000566ef0	stp	x28, x27, [sp, #0xc0]
0000000000566ef4	stp	x26, x25, [sp, #0xd0]
0000000000566ef8	stp	x24, x23, [sp, #0xe0]
0000000000566efc	stp	x22, x21, [sp, #0xf0]
0000000000566f00	stp	x20, x19, [sp, #0x100]
0000000000566f04	stp	x29, x30, [sp, #0x110]
0000000000566f08	add	x29, sp, #0x110
0000000000566f0c	mov	x19, x0
0000000000566f10	bl	__ZN19SNParentHydrideRingC2EPK13SNNamedObjectRK5ccSet17molecularBaseType
0000000000566f14	adrp	x8, 1125 ; 0x9cb000
0000000000566f18	add	x8, x8, #0x410
0000000000566f1c	str	x8, [x0]
0000000000566f20	add	x20, x0, #0x6d8
0000000000566f24	str	x20, [x0, #0x6d8]
0000000000566f28	str	x20, [x0, #0x6e0]
0000000000566f2c	movi.2d	v0, #0000000000000000
0000000000566f30	stp	q0, q0, [x20, #0x10]
0000000000566f34	mov	w8, #0x100
0000000000566f38	strh	w8, [x0, #0x708]
0000000000566f3c	add	x8, x0, #0x718
0000000000566f40	str	xzr, [x0, #0x718]
0000000000566f44	str	xzr, [x0, #0x728]
0000000000566f48	str	xzr, [x0, #0x720]
0000000000566f4c	str	x8, [x0, #0x710]
0000000000566f50	str	xzr, [x0, #0x738]
0000000000566f54	str	xzr, [x0, #0x730]
0000000000566f58	add	x23, x0, #0x748
0000000000566f5c	str	xzr, [x0, #0x750]
0000000000566f60	str	xzr, [x0, #0x748]
0000000000566f64	str	x23, [x0, #0x740]
0000000000566f68	add	x27, x0, #0x760
0000000000566f6c	str	xzr, [x0, #0x768]
0000000000566f70	str	xzr, [x0, #0x760]
0000000000566f74	str	x27, [x0, #0x758]
0000000000566f78	add	x21, x0, #0x770
0000000000566f7c	str	x21, [x0, #0x770]
0000000000566f80	str	x21, [x0, #0x778]
0000000000566f84	str	xzr, [x0, #0x780]
0000000000566f88	add	x22, x0, #0x788
0000000000566f8c	str	x22, [x0, #0x788]
0000000000566f90	str	x22, [x0, #0x790]
0000000000566f94	add	x24, x0, #0x7b8
0000000000566f98	stp	q0, q0, [x22, #0x10]
0000000000566f9c	adrp	x1, 943 ; 0x915000
0000000000566fa0	add	x1, x1, #0x2f9 ; literal pool for: ""
0000000000566fa4	mov	x0, x24
0000000000566fa8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000566fac	ldr	x0, [x19, #0x518]
0000000000566fb0	mov	w1, #0x0
0000000000566fb4	bl	__ZNK10ccMolecule11GetRingInfoEN10ccRingInfo14PerceptionTypeE
0000000000566fb8	add	x8, sp, #0x8
0000000000566fbc	bl	__ZNK10ccRingInfo11FusionAtomsEv
0000000000566fc0	add	x1, x19, #0x308
0000000000566fc4	add	x8, sp, #0x60
0000000000566fc8	add	x0, sp, #0x8
0000000000566fcc	bl	__ZNK5ccSetanERKS_
0000000000566fd0	add	x0, x19, #0x90
0000000000566fd4	add	x1, sp, #0x60
0000000000566fd8	bl	__ZN5ccSetaSERKS_
0000000000566fdc	add	x0, sp, #0x60
0000000000566fe0	bl	__ZN5ccSetD1Ev
0000000000566fe4	add	x0, sp, #0x8
0000000000566fe8	bl	__ZN5ccSetD1Ev
0000000000566fec	mov	x0, x19
0000000000566ff0	ldp	x29, x30, [sp, #0x110]
0000000000566ff4	ldp	x20, x19, [sp, #0x100]
0000000000566ff8	ldp	x22, x21, [sp, #0xf0]
0000000000566ffc	ldp	x24, x23, [sp, #0xe0]
0000000000567000	ldp	x26, x25, [sp, #0xd0]
0000000000567004	ldp	x28, x27, [sp, #0xc0]
0000000000567008	add	sp, sp, #0x120
000000000056700c	ret
0000000000567010	str	x0, [sp]
0000000000567014	add	x0, sp, #0x60
0000000000567018	bl	__ZN5ccSetD1Ev
000000000056701c	b	0x567024
0000000000567020	str	x0, [sp]
0000000000567024	add	x0, sp, #0x8
0000000000567028	bl	__ZN5ccSetD1Ev
000000000056702c	b	0x56703c
0000000000567030	str	x0, [sp]
0000000000567034	b	0x56704c
0000000000567038	str	x0, [sp]
000000000056703c	ldrsb	w8, [x19, #0x7cf]
0000000000567040	tbz	w8, #0x1f, 0x56704c
0000000000567044	ldr	x0, [x24]
0000000000567048	bl	0x889280 ; symbol stub for: __ZdlPv
000000000056704c	add	x24, x19, #0x710
0000000000567050	add	x28, x19, #0x728
0000000000567054	add	x25, x19, #0x740
0000000000567058	add	x26, x19, #0x758
000000000056705c	ldr	x0, [x19, #0x7a0]
0000000000567060	cbz	x0, 0x56706c
0000000000567064	str	x0, [x19, #0x7a8]
0000000000567068	bl	0x889280 ; symbol stub for: __ZdlPv
000000000056706c	mov	x0, x22
0000000000567070	bl	__ZNSt3__110__list_impI8SNLocantNS_9allocatorIS1_EEE5clearEv
0000000000567074	mov	x0, x21
0000000000567078	bl	__ZNSt3__110__list_impI8SNLocantNS_9allocatorIS1_EEE5clearEv
000000000056707c	ldr	x1, [x27]
0000000000567080	mov	x0, x26
0000000000567084	bl	__ZNSt3__16__treeINS_12__value_typeI5ccSetiEENS_19__map_value_compareIS2_S3_NS_4lessIS2_EELb1EEENS_9allocatorIS3_EEE7destroyEPNS_11__tree_nodeIS3_PvEE
0000000000567088	ldr	x1, [x23]
000000000056708c	mov	x0, x25
0000000000567090	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_6vectorI5ccSetNS_9allocatorIS3_EEEEEENS_19__map_value_compareIiS7_NS_4lessIiEELb1EEENS4_IS7_EEE7destroyEPNS_11__tree_nodeIS7_PvEE
0000000000567094	ldr	x0, [x28]
0000000000567098	cbz	x0, 0x5670a4
000000000056709c	str	x0, [x19, #0x730]
00000000005670a0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005670a4	ldr	x1, [x19, #0x718]
00000000005670a8	mov	x0, x24
00000000005670ac	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_6vectorIP19SNNamedObjectSubsetNS5_ISA_EEEEEENS_19__map_value_compareIS7_SD_NS_4lessIS7_EELb1EEENS5_ISD_EEE7destroyEPNS_11__tree_nodeISD_PvEE
00000000005670b0	ldr	x0, [x19, #0x6f0]
00000000005670b4	cbz	x0, 0x5670c0
00000000005670b8	str	x0, [x19, #0x6f8]
00000000005670bc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005670c0	mov	x0, x20
00000000005670c4	bl	__ZNSt3__110__list_impI24SNHydrideNumberingChoiceNS_9allocatorIS1_EEE5clearEv
00000000005670c8	mov	x0, x19
00000000005670cc	bl	__ZN19SNParentHydrideRingD2Ev
00000000005670d0	ldr	x0, [sp]
00000000005670d4	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `SNParentHydrideFusedRing::SNParentHydrideFusedRing(SNNamedObject const*, std::__1::vector<std::__1::vector<int, std::__1::allocator<int>>, std::__1::allocator<std::__1::vector<int, std::__1::allocator<int>>>> const&, molecularBaseType)`

- **符号原名**：`__ZN24SNParentHydrideFusedRingC2EPK13SNNamedObjectRKNSt3__16vectorINS4_IiNS3_9allocatorIiEEEENS5_IS7_EEEE17molecularBaseType`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：123 行

```asm
00000000005670dc	sub	sp, sp, #0x120
00000000005670e0	stp	x28, x27, [sp, #0xc0]
00000000005670e4	stp	x26, x25, [sp, #0xd0]
00000000005670e8	stp	x24, x23, [sp, #0xe0]
00000000005670ec	stp	x22, x21, [sp, #0xf0]
00000000005670f0	stp	x20, x19, [sp, #0x100]
00000000005670f4	stp	x29, x30, [sp, #0x110]
00000000005670f8	add	x29, sp, #0x110
00000000005670fc	mov	x19, x0
0000000000567100	bl	__ZN19SNParentHydrideRingC2EPK13SNNamedObjectRKNSt3__16vectorINS4_IiNS3_9allocatorIiEEEENS5_IS7_EEEE17molecularBaseType
0000000000567104	adrp	x8, 1124 ; 0x9cb000
0000000000567108	add	x8, x8, #0x410
000000000056710c	str	x8, [x0]
0000000000567110	add	x20, x0, #0x6d8
0000000000567114	str	x20, [x0, #0x6d8]
0000000000567118	str	x20, [x0, #0x6e0]
000000000056711c	movi.2d	v0, #0000000000000000
0000000000567120	stp	q0, q0, [x20, #0x10]
0000000000567124	mov	w8, #0x100
0000000000567128	strh	w8, [x0, #0x708]
000000000056712c	add	x8, x0, #0x718
0000000000567130	str	xzr, [x0, #0x718]
0000000000567134	str	xzr, [x0, #0x728]
0000000000567138	str	xzr, [x0, #0x720]
000000000056713c	str	x8, [x0, #0x710]
0000000000567140	str	xzr, [x0, #0x738]
0000000000567144	str	xzr, [x0, #0x730]
0000000000567148	add	x23, x0, #0x748
000000000056714c	str	xzr, [x0, #0x750]
0000000000567150	str	xzr, [x0, #0x748]
0000000000567154	str	x23, [x0, #0x740]
0000000000567158	add	x27, x0, #0x760
000000000056715c	str	xzr, [x0, #0x768]
0000000000567160	str	xzr, [x0, #0x760]
0000000000567164	str	x27, [x0, #0x758]
0000000000567168	add	x21, x0, #0x770
000000000056716c	str	x21, [x0, #0x770]
0000000000567170	str	x21, [x0, #0x778]
0000000000567174	str	xzr, [x0, #0x780]
0000000000567178	add	x22, x0, #0x788
000000000056717c	str	x22, [x0, #0x788]
0000000000567180	str	x22, [x0, #0x790]
0000000000567184	add	x24, x0, #0x7b8
0000000000567188	stp	q0, q0, [x22, #0x10]
000000000056718c	adrp	x1, 942 ; 0x915000
0000000000567190	add	x1, x1, #0x2f9 ; literal pool for: ""
0000000000567194	mov	x0, x24
0000000000567198	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000056719c	ldr	x0, [x19, #0x518]
00000000005671a0	mov	w1, #0x0
00000000005671a4	bl	__ZNK10ccMolecule11GetRingInfoEN10ccRingInfo14PerceptionTypeE
00000000005671a8	add	x8, sp, #0x8
00000000005671ac	bl	__ZNK10ccRingInfo11FusionAtomsEv
00000000005671b0	add	x1, x19, #0x308
00000000005671b4	add	x8, sp, #0x60
00000000005671b8	add	x0, sp, #0x8
00000000005671bc	bl	__ZNK5ccSetanERKS_
00000000005671c0	add	x0, x19, #0x90
00000000005671c4	add	x1, sp, #0x60
00000000005671c8	bl	__ZN5ccSetaSERKS_
00000000005671cc	add	x0, sp, #0x60
00000000005671d0	bl	__ZN5ccSetD1Ev
00000000005671d4	add	x0, sp, #0x8
00000000005671d8	bl	__ZN5ccSetD1Ev
00000000005671dc	mov	x0, x19
00000000005671e0	ldp	x29, x30, [sp, #0x110]
00000000005671e4	ldp	x20, x19, [sp, #0x100]
00000000005671e8	ldp	x22, x21, [sp, #0xf0]
00000000005671ec	ldp	x24, x23, [sp, #0xe0]
00000000005671f0	ldp	x26, x25, [sp, #0xd0]
00000000005671f4	ldp	x28, x27, [sp, #0xc0]
00000000005671f8	add	sp, sp, #0x120
00000000005671fc	ret
0000000000567200	str	x0, [sp]
0000000000567204	add	x0, sp, #0x60
0000000000567208	bl	__ZN5ccSetD1Ev
000000000056720c	b	0x567214
0000000000567210	str	x0, [sp]
0000000000567214	add	x0, sp, #0x8
0000000000567218	bl	__ZN5ccSetD1Ev
000000000056721c	b	0x56722c
0000000000567220	str	x0, [sp]
0000000000567224	b	0x56723c
0000000000567228	str	x0, [sp]
000000000056722c	ldrsb	w8, [x19, #0x7cf]
0000000000567230	tbz	w8, #0x1f, 0x56723c
0000000000567234	ldr	x0, [x24]
0000000000567238	bl	0x889280 ; symbol stub for: __ZdlPv
000000000056723c	add	x24, x19, #0x710
0000000000567240	add	x28, x19, #0x728
0000000000567244	add	x25, x19, #0x740
0000000000567248	add	x26, x19, #0x758
000000000056724c	ldr	x0, [x19, #0x7a0]
0000000000567250	cbz	x0, 0x56725c
0000000000567254	str	x0, [x19, #0x7a8]
0000000000567258	bl	0x889280 ; symbol stub for: __ZdlPv
000000000056725c	mov	x0, x22
0000000000567260	bl	__ZNSt3__110__list_impI8SNLocantNS_9allocatorIS1_EEE5clearEv
0000000000567264	mov	x0, x21
0000000000567268	bl	__ZNSt3__110__list_impI8SNLocantNS_9allocatorIS1_EEE5clearEv
000000000056726c	ldr	x1, [x27]
0000000000567270	mov	x0, x26
0000000000567274	bl	__ZNSt3__16__treeINS_12__value_typeI5ccSetiEENS_19__map_value_compareIS2_S3_NS_4lessIS2_EELb1EEENS_9allocatorIS3_EEE7destroyEPNS_11__tree_nodeIS3_PvEE
0000000000567278	ldr	x1, [x23]
000000000056727c	mov	x0, x25
0000000000567280	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_6vectorI5ccSetNS_9allocatorIS3_EEEEEENS_19__map_value_compareIiS7_NS_4lessIiEELb1EEENS4_IS7_EEE7destroyEPNS_11__tree_nodeIS7_PvEE
0000000000567284	ldr	x0, [x28]
0000000000567288	cbz	x0, 0x567294
000000000056728c	str	x0, [x19, #0x730]
0000000000567290	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000567294	ldr	x1, [x19, #0x718]
0000000000567298	mov	x0, x24
000000000056729c	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_6vectorIP19SNNamedObjectSubsetNS5_ISA_EEEEEENS_19__map_value_compareIS7_SD_NS_4lessIS7_EELb1EEENS5_ISD_EEE7destroyEPNS_11__tree_nodeISD_PvEE
00000000005672a0	ldr	x0, [x19, #0x6f0]
00000000005672a4	cbz	x0, 0x5672b0
00000000005672a8	str	x0, [x19, #0x6f8]
00000000005672ac	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005672b0	mov	x0, x20
00000000005672b4	bl	__ZNSt3__110__list_impI24SNHydrideNumberingChoiceNS_9allocatorIS1_EEE5clearEv
00000000005672b8	mov	x0, x19
00000000005672bc	bl	__ZN19SNParentHydrideRingD2Ev
00000000005672c0	ldr	x0, [sp]
00000000005672c4	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `SNParentHydrideFusedRing::GetTrivialRingFusionName(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, int, int) const`

- **符号原名**：`__ZNK24SNParentHydrideFusedRing24GetTrivialRingFusionNameERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_ii`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：101 行

```asm
000000000056f9f0	sub	sp, sp, #0x80
000000000056f9f4	stp	x28, x27, [sp, #0x20]
000000000056f9f8	stp	x26, x25, [sp, #0x30]
000000000056f9fc	stp	x24, x23, [sp, #0x40]
000000000056fa00	stp	x22, x21, [sp, #0x50]
000000000056fa04	stp	x20, x19, [sp, #0x60]
000000000056fa08	stp	x29, x30, [sp, #0x70]
000000000056fa0c	add	x29, sp, #0x70
000000000056fa10	str	w4, [sp, #0x4]
000000000056fa14	str	w3, [sp, #0x14]
000000000056fa18	mov	x20, x2
000000000056fa1c	mov	x21, x1
000000000056fa20	str	x8, [sp, #0x8]
000000000056fa24	ldrb	w25, [x2, #0x17]
000000000056fa28	ldp	x28, x26, [x2]
000000000056fa2c	ldrb	w22, [x1, #0x17]
000000000056fa30	mov	x27, #-0x11e0
000000000056fa34	adrp	x19, 1116 ; 0x9cb000
000000000056fa38	add	x19, x19, #0x620
000000000056fa3c	ldp	x8, x23, [x1]
000000000056fa40	str	x8, [sp, #0x18]
000000000056fa44	add	x8, x19, x27
000000000056fa48	ldr	x24, [x8, #0x11e0]
000000000056fa4c	mov	x0, x24
000000000056fa50	bl	0x889ba4 ; symbol stub for: _strlen
000000000056fa54	mov	x2, x0
000000000056fa58	tbnz	w25, #0x7, 0x56fa6c
000000000056fa5c	mov	x0, x20
000000000056fa60	cmp	x2, x25
000000000056fa64	b.eq	0x56fa80
000000000056fa68	b	0x56fa8c
000000000056fa6c	cmp	x2, x26
000000000056fa70	b.ne	0x56fa8c
000000000056fa74	mov	x0, x28
000000000056fa78	cmn	x26, #0x1
000000000056fa7c	b.eq	0x56fb64
000000000056fa80	mov	x1, x24
000000000056fa84	bl	0x88967c ; symbol stub for: _memcmp
000000000056fa88	cbz	w0, 0x56fa98
000000000056fa8c	adds	x27, x27, #0x20
000000000056fa90	b.ne	0x56fa44
000000000056fa94	b	0x56fb2c
000000000056fa98	add	x8, x19, x27
000000000056fa9c	ldr	x24, [x8, #0x11e8]
000000000056faa0	mov	x0, x24
000000000056faa4	bl	0x889ba4 ; symbol stub for: _strlen
000000000056faa8	mov	x2, x0
000000000056faac	tbnz	w22, #0x7, 0x56fac0
000000000056fab0	mov	x0, x21
000000000056fab4	cmp	x2, x22
000000000056fab8	b.ne	0x56fa8c
000000000056fabc	b	0x56fad4
000000000056fac0	cmp	x2, x23
000000000056fac4	b.ne	0x56fa8c
000000000056fac8	ldr	x0, [sp, #0x18]
000000000056facc	cmn	x23, #0x1
000000000056fad0	b.eq	0x56fb70
000000000056fad4	mov	x1, x24
000000000056fad8	bl	0x88967c ; symbol stub for: _memcmp
000000000056fadc	cbnz	w0, 0x56fa8c
000000000056fae0	add	x8, x19, x27
000000000056fae4	ldr	w9, [x8, #0x11f8]
000000000056fae8	ldr	w10, [sp, #0x14]
000000000056faec	cmp	w9, w10
000000000056faf0	b.ne	0x56fa8c
000000000056faf4	ldr	w8, [x8, #0x11fc]
000000000056faf8	ldr	w9, [sp, #0x4]
000000000056fafc	cmp	w8, w9
000000000056fb00	b.ne	0x56fa8c
000000000056fb04	bl	__Z25StructureToName_GetConfigv
000000000056fb08	ldrb	w8, [x0, #0x2f]
000000000056fb0c	add	x9, x19, x27
000000000056fb10	ldr	x20, [x9, #0x11f0]
000000000056fb14	cbz	w8, 0x56fb58
000000000056fb18	adrp	x1, 962 ; 0x931000
000000000056fb1c	add	x1, x1, #0x535 ; literal pool for: "benzofuran"
000000000056fb20	mov	x0, x20
000000000056fb24	bl	0x889bf8 ; symbol stub for: _strstr
000000000056fb28	cbz	x0, 0x56fb58
000000000056fb2c	adrp	x1, 934 ; 0x915000
000000000056fb30	add	x1, x1, #0x2f9 ; literal pool for: ""
000000000056fb34	ldr	x0, [sp, #0x8]
000000000056fb38	ldp	x29, x30, [sp, #0x70]
000000000056fb3c	ldp	x20, x19, [sp, #0x60]
000000000056fb40	ldp	x22, x21, [sp, #0x50]
000000000056fb44	ldp	x24, x23, [sp, #0x40]
000000000056fb48	ldp	x26, x25, [sp, #0x30]
000000000056fb4c	ldp	x28, x27, [sp, #0x20]
000000000056fb50	add	sp, sp, #0x80
000000000056fb54	b	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000056fb58	ldr	x0, [sp, #0x8]
000000000056fb5c	mov	x1, x20
000000000056fb60	b	0x56fb38
000000000056fb64	mov	x0, x20
000000000056fb68	bl	__ZNKSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE20__throw_out_of_rangeB8ue170006Ev
000000000056fb6c	b	0x56fb78
000000000056fb70	mov	x0, x21
000000000056fb74	bl	__ZNKSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE20__throw_out_of_rangeB8ue170006Ev
000000000056fb78	brk	#0x1
000000000056fb7c	bl	___clang_call_terminate
000000000056fb80	bl	___clang_call_terminate
```

### `SNParentHydrideFusedRing::CleanupSecondaryRingSystems()`

- **符号原名**：`__ZN24SNParentHydrideFusedRing27CleanupSecondaryRingSystemsEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：69 行

```asm
000000000056f8dc	stp	x22, x21, [sp, #-0x30]!
000000000056f8e0	stp	x20, x19, [sp, #0x10]
000000000056f8e4	stp	x29, x30, [sp, #0x20]
000000000056f8e8	add	x29, sp, #0x20
000000000056f8ec	mov	x19, x0
000000000056f8f0	ldr	x21, [x0, #0x710]
000000000056f8f4	add	x20, x0, #0x718
000000000056f8f8	cmp	x21, x20
000000000056f8fc	b.eq	0x56f970
000000000056f900	ldp	x22, x8, [x21, #0x38]
000000000056f904	cmp	x22, x8
000000000056f908	b.eq	0x56f934
000000000056f90c	ldr	x0, [x22]
000000000056f910	cbz	x0, 0x56f924
000000000056f914	ldr	x8, [x0]
000000000056f918	ldr	x8, [x8, #0x8]
000000000056f91c	blr	x8
000000000056f920	ldr	x8, [x21, #0x40]
000000000056f924	add	x22, x22, #0x8
000000000056f928	cmp	x22, x8
000000000056f92c	b.ne	0x56f90c
000000000056f930	ldr	x22, [x21, #0x38]
000000000056f934	str	x22, [x21, #0x40]
000000000056f938	ldr	x9, [x21, #0x8]
000000000056f93c	cbz	x9, 0x56f950
000000000056f940	mov	x8, x9
000000000056f944	ldr	x9, [x9]
000000000056f948	cbnz	x9, 0x56f940
000000000056f94c	b	0x56f964
000000000056f950	ldr	x8, [x21, #0x10]
000000000056f954	ldr	x9, [x8]
000000000056f958	cmp	x9, x21
000000000056f95c	mov	x21, x8
000000000056f960	b.ne	0x56f950
000000000056f964	mov	x21, x8
000000000056f968	cmp	x8, x20
000000000056f96c	b.ne	0x56f900
000000000056f970	ldr	x8, [x19, #0x6f8]
000000000056f974	ldr	x9, [x19, #0x6f0]
000000000056f978	cmp	x8, x9
000000000056f97c	b.eq	0x56f9d4
000000000056f980	mov	x20, #0x0
000000000056f984	mov	x8, x9
000000000056f988	ldr	x0, [x8, x20, lsl #3]
000000000056f98c	ldr	x8, [x0, #0xf8]
000000000056f990	cbz	x8, 0x56f9b0
000000000056f994	ldr	x9, [x8]
000000000056f998	ldr	x9, [x9, #0x8]
000000000056f99c	mov	x0, x8
000000000056f9a0	blr	x9
000000000056f9a4	ldr	x8, [x19, #0x6f0]
000000000056f9a8	ldr	x0, [x8, x20, lsl #3]
000000000056f9ac	cbz	x0, 0x56f9c0
000000000056f9b0	ldr	x8, [x0]
000000000056f9b4	ldr	x8, [x8, #0x8]
000000000056f9b8	blr	x8
000000000056f9bc	ldr	x8, [x19, #0x6f0]
000000000056f9c0	add	x20, x20, #0x1
000000000056f9c4	ldr	x9, [x19, #0x6f8]
000000000056f9c8	sub	x9, x9, x8
000000000056f9cc	cmp	x20, x9, asr #3
000000000056f9d0	b.lo	0x56f988
000000000056f9d4	str	x8, [x19, #0x6f8]
000000000056f9d8	ldr	x8, [x19, #0x7a0]
000000000056f9dc	str	x8, [x19, #0x7a8]
000000000056f9e0	ldp	x29, x30, [sp, #0x20]
000000000056f9e4	ldp	x20, x19, [sp, #0x10]
000000000056f9e8	ldp	x22, x21, [sp], #0x30
000000000056f9ec	ret
```

### `SNParentHydrideFusedRing::GetBaseRingSet(SNHydrideNumberingChoice const*) const`

- **符号原名**：`__ZNK24SNParentHydrideFusedRing14GetBaseRingSetEPK24SNHydrideNumberingChoice`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：44 行

```asm
00000000005674ec	sub	sp, sp, #0x90
00000000005674f0	stp	x22, x21, [sp, #0x60]
00000000005674f4	stp	x20, x19, [sp, #0x70]
00000000005674f8	stp	x29, x30, [sp, #0x80]
00000000005674fc	add	x29, sp, #0x80
0000000000567500	add	x19, x0, #0x598
0000000000567504	ldr	w8, [x0, #0x5e8]
0000000000567508	cmn	w8, #0x1
000000000056750c	b.ne	0x567570
0000000000567510	mov	x20, x0
0000000000567514	ldr	x0, [x0, #0x518]
0000000000567518	mov	w1, #0x0
000000000056751c	bl	__ZNK10ccMolecule11GetRingInfoEN10ccRingInfo14PerceptionTypeE
0000000000567520	mov	x21, x0
0000000000567524	add	x0, x20, #0x308
0000000000567528	mov	w1, #-0x1
000000000056752c	bl	__ZNK5ccSet7NextMemEi
0000000000567530	mov	x1, x0
0000000000567534	mov	x0, x21
0000000000567538	bl	__ZNK10ccRingInfo14GetAtomsRBlockEi
000000000056753c	mov	x21, x0
0000000000567540	ldr	x0, [x20, #0x518]
0000000000567544	mov	w1, #0x0
0000000000567548	bl	__ZNK10ccMolecule11GetRingInfoEN10ccRingInfo14PerceptionTypeE
000000000056754c	add	x8, sp, #0x8
0000000000567550	mov	x1, x21
0000000000567554	mov	w2, #0x1
0000000000567558	bl	__ZNK10ccRingInfo15GetRBlocksRingsEiNS_8RingTypeE
000000000056755c	add	x1, sp, #0x8
0000000000567560	mov	x0, x19
0000000000567564	bl	__ZN5ccSetaSERKS_
0000000000567568	add	x0, sp, #0x8
000000000056756c	bl	__ZN5ccSetD1Ev
0000000000567570	mov	x0, x19
0000000000567574	ldp	x29, x30, [sp, #0x80]
0000000000567578	ldp	x20, x19, [sp, #0x70]
000000000056757c	ldp	x22, x21, [sp, #0x60]
0000000000567580	add	sp, sp, #0x90
0000000000567584	ret
0000000000567588	mov	x19, x0
000000000056758c	add	x0, sp, #0x8
0000000000567590	bl	__ZN5ccSetD1Ev
0000000000567594	mov	x0, x19
0000000000567598	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `SNParentHydrideFusedRing::~SNParentHydrideFusedRing()`

- **符号原名**：`__ZN24SNParentHydrideFusedRingD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：44 行

```asm
0000000000584238	stp	x20, x19, [sp, #-0x20]!
000000000058423c	stp	x29, x30, [sp, #0x10]
0000000000584240	add	x29, sp, #0x10
0000000000584244	mov	x19, x0
0000000000584248	adrp	x8, 1095 ; 0x9cb000
000000000058424c	add	x8, x8, #0x410
0000000000584250	str	x8, [x0]
0000000000584254	bl	__ZN24SNParentHydrideFusedRing27CleanupSecondaryRingSystemsEv
0000000000584258	ldrsb	w8, [x19, #0x7cf]
000000000058425c	tbz	w8, #0x1f, 0x584268
0000000000584260	ldr	x0, [x19, #0x7b8]
0000000000584264	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000584268	ldr	x0, [x19, #0x7a0]
000000000058426c	cbz	x0, 0x584278
0000000000584270	str	x0, [x19, #0x7a8]
0000000000584274	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000584278	add	x0, x19, #0x788
000000000058427c	bl	__ZNSt3__110__list_impI8SNLocantNS_9allocatorIS1_EEE5clearEv
0000000000584280	add	x0, x19, #0x770
0000000000584284	bl	__ZNSt3__110__list_impI8SNLocantNS_9allocatorIS1_EEE5clearEv
0000000000584288	add	x0, x19, #0x758
000000000058428c	ldr	x1, [x19, #0x760]
0000000000584290	bl	__ZNSt3__16__treeINS_12__value_typeI5ccSetiEENS_19__map_value_compareIS2_S3_NS_4lessIS2_EELb1EEENS_9allocatorIS3_EEE7destroyEPNS_11__tree_nodeIS3_PvEE
0000000000584294	add	x0, x19, #0x740
0000000000584298	ldr	x1, [x19, #0x748]
000000000058429c	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_6vectorI5ccSetNS_9allocatorIS3_EEEEEENS_19__map_value_compareIiS7_NS_4lessIiEELb1EEENS4_IS7_EEE7destroyEPNS_11__tree_nodeIS7_PvEE
00000000005842a0	ldr	x0, [x19, #0x728]
00000000005842a4	cbz	x0, 0x5842b0
00000000005842a8	str	x0, [x19, #0x730]
00000000005842ac	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005842b0	add	x0, x19, #0x710
00000000005842b4	ldr	x1, [x19, #0x718]
00000000005842b8	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_6vectorIP19SNNamedObjectSubsetNS5_ISA_EEEEEENS_19__map_value_compareIS7_SD_NS_4lessIS7_EELb1EEENS5_ISD_EEE7destroyEPNS_11__tree_nodeISD_PvEE
00000000005842bc	ldr	x0, [x19, #0x6f0]
00000000005842c0	cbz	x0, 0x5842cc
00000000005842c4	str	x0, [x19, #0x6f8]
00000000005842c8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005842cc	add	x0, x19, #0x6d8
00000000005842d0	bl	__ZNSt3__110__list_impI24SNHydrideNumberingChoiceNS_9allocatorIS1_EEE5clearEv
00000000005842d4	mov	x0, x19
00000000005842d8	ldp	x29, x30, [sp, #0x10]
00000000005842dc	ldp	x20, x19, [sp], #0x20
00000000005842e0	b	__ZN19SNParentHydrideRingD2Ev
00000000005842e4	bl	___clang_call_terminate
```

### `SNParentHydrideFusedRing::UseKisMultiplicityPrefix()`

- **符号原名**：`__ZN24SNParentHydrideFusedRing24UseKisMultiplicityPrefixEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：12 行

```asm
0000000000581580	ldr	x8, [x0, #0x720]
0000000000581584	cmp	x8, #0x1
0000000000581588	b.hi	0x5815a4
000000000058158c	cbz	x8, 0x5815ac
0000000000581590	ldr	x8, [x0, #0x710]
0000000000581594	ldp	x8, x9, [x8, #0x38]
0000000000581598	sub	x8, x9, x8
000000000058159c	cmp	x8, #0x8
00000000005815a0	b.ls	0x5815ac
00000000005815a4	mov	w0, #0x1
00000000005815a8	ret
00000000005815ac	b	__ZN19SNParentHydrideRing24UseKisMultiplicityPrefixEv
```

### `SNParentHydrideFusedRing::UseIndicatedHydrogen() const`

- **符号原名**：`__ZNK24SNParentHydrideFusedRing20UseIndicatedHydrogenEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：9 行

```asm
0000000000580f20	ldrb	w8, [x0, #0x709]
0000000000580f24	cbz	w8, 0x580f3c
0000000000580f28	ldr	x8, [x0, #0x520]
0000000000580f2c	ldrb	w8, [x8, #0xb55]
0000000000580f30	cmp	w8, #0x0
0000000000580f34	cset	w0, eq
0000000000580f38	ret
0000000000580f3c	mov	w0, #0x0
0000000000580f40	ret
```

### `SNParentHydrideFusedRing::~SNParentHydrideFusedRing()`

- **符号原名**：`__ZN24SNParentHydrideFusedRingD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
00000000005815b4	stp	x29, x30, [sp, #-0x10]!
00000000005815b8	mov	x29, sp
00000000005815bc	bl	__ZN24SNParentHydrideFusedRingD2Ev
00000000005815c0	ldp	x29, x30, [sp], #0x10
00000000005815c4	b	0x889280 ; symbol stub for: __ZdlPv
```

