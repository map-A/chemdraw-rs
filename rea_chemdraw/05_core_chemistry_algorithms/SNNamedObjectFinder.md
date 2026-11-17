# 类反汇编规范：`SNNamedObjectFinder`

- **所属子系统**：`05_core_chemistry_algorithms`
- **二进制来源**：`CoreChemistry`
- **方法总数**：70

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `SNNamedObjectFinder::IdentifyBaseGroup(SNNamedObject*, bool&, bool)` | 24 | Medium |
| `SNNamedObjectFinder::FindBaseGroup()` | 3754 | Complex |
| `SNNamedObjectFinder::~SNNamedObjectFinder()` | 1 | Trivial/Inline |
| `SNNamedObjectFinder::FindBetterLocants(SNNamedObject*)` | 44 | Complex |
| `SNNamedObjectFinder::ApplyPriorityRules(std::__1::list<SNParentHydride*, std::__1::allocator<SNParentHydride*>>*)` | 1469 | Complex |
| `SNNamedObjectFinder::~SNNamedObjectFinder()` | 47 | Complex |
| `SNNamedObjectFinder::DisposeAtomicChains(std::__1::list<SNParentHydride*, std::__1::allocator<SNParentHydride*>>&)` | 76 | Complex |
| `SNNamedObjectFinder::~SNNamedObjectFinder()` | 5 | Medium |
| `SNNamedObjectFinder::FindForbiddenSubstituents(ccMolecule const&, ccSet&)` | 651 | Complex |
| `SNNamedObjectFinder::GetAtomicTopology()` | 125 | Complex |
| `SNNamedObjectFinder::FindHeteroAtoms()` | 48 | Complex |
| `SNNamedObjectFinder::RemoveFromConsideration(SNParentHydride*, std::__1::list<SNParentHydride*, std::__1::allocator<SNParentHydride*>>*)` | 77 | Complex |
| `SNNamedObjectFinder::FindFunctionalGroup(std::__1::map<molecularBaseType, std::__1::vector<SNQueryMatch, std::__1::allocator<SNQueryMatch>>, std::__1::less<molecularBaseType>, std::__1::allocator<std::__1::pair<molecularBaseType const, std::__1::vector<SNQueryMatch, std::__1::allocator<SNQueryMatch>>>>>&, molecularBaseType&, std::__1::map<molecularBaseType, int, std::__1::less<molecularBaseType>, std::__1::allocator<std::__1::pair<molecularBaseType const, int>>>&)` | 1523 | Complex |
| `SNNamedObjectFinder::FindAtomicChains(molecularBaseType const&, std::__1::list<SNParentHydride*, std::__1::allocator<SNParentHydride*>>&, ccSet const*)` | 1076 | Complex |
| `SNNamedObjectFinder::GetSymmetricOverrideChain(std::__1::list<SNParentHydride*, std::__1::allocator<SNParentHydride*>> const&, std::__1::list<SNParentHydride*, std::__1::allocator<SNParentHydride*>>&)` | 293 | Complex |
| `SNNamedObjectFinder::GetRequiredBaseAtoms()` | 30 | Medium |
| `SNNamedObjectFinder::GetHighPriorityChain(std::__1::list<SNParentHydride*, std::__1::allocator<SNParentHydride*>>&, bool)` | 1105 | Complex |
| `SNNamedObjectFinder::MaximizeNumberOfSubstituents(std::__1::list<SNParentHydride*, std::__1::allocator<SNParentHydride*>>*)` | 88 | Complex |
| `SNNamedObjectFinder::DebugPrintFunctionalGroupAtoms(SNFunctionalGroup const&, bool const&) const` | 1 | Trivial/Inline |
| `SNNamedObjectFinder::GetFunctionalGroupsByType(ccMolecule const&, std::__1::map<molecularBaseType, std::__1::vector<SNQueryMatch, std::__1::allocator<SNQueryMatch>>, std::__1::less<molecularBaseType>, std::__1::allocator<std::__1::pair<molecularBaseType const, std::__1::vector<SNQueryMatch, std::__1::allocator<SNQueryMatch>>>>>&, ccSet const&, ccSet const&)` | 1037 | Complex |
| `SNNamedObjectFinder::GetAcidMatches(ccMolecule const&, std::__1::map<molecularBaseType, std::__1::vector<SNQueryMatch, std::__1::allocator<SNQueryMatch>>, std::__1::less<molecularBaseType>, std::__1::allocator<std::__1::pair<molecularBaseType const, std::__1::vector<SNQueryMatch, std::__1::allocator<SNQueryMatch>>>>>&)` | 1315 | Complex |
| `SNNamedObjectFinder::GetDoublyBondedChalcogenMatches(ccMolecule const&, std::__1::map<molecularBaseType, std::__1::vector<SNQueryMatch, std::__1::allocator<SNQueryMatch>>, std::__1::less<molecularBaseType>, std::__1::allocator<std::__1::pair<molecularBaseType const, std::__1::vector<SNQueryMatch, std::__1::allocator<SNQueryMatch>>>>>&)` | 1089 | Complex |
| `SNNamedObjectFinder::GetChalcogenMatches(ccMolecule const&, std::__1::map<molecularBaseType, std::__1::vector<SNQueryMatch, std::__1::allocator<SNQueryMatch>>, std::__1::less<molecularBaseType>, std::__1::allocator<std::__1::pair<molecularBaseType const, std::__1::vector<SNQueryMatch, std::__1::allocator<SNQueryMatch>>>>>&)` | 714 | Complex |
| `SNNamedObjectFinder::GetNitrogenMatches(ccMolecule const&, std::__1::map<molecularBaseType, std::__1::vector<SNQueryMatch, std::__1::allocator<SNQueryMatch>>, std::__1::less<molecularBaseType>, std::__1::allocator<std::__1::pair<molecularBaseType const, std::__1::vector<SNQueryMatch, std::__1::allocator<SNQueryMatch>>>>>&)` | 1522 | Complex |
| `SNNamedObjectFinder::GetChargeMatches(ccMolecule const&, std::__1::map<molecularBaseType, std::__1::vector<SNQueryMatch, std::__1::allocator<SNQueryMatch>>, std::__1::less<molecularBaseType>, std::__1::allocator<std::__1::pair<molecularBaseType const, std::__1::vector<SNQueryMatch, std::__1::allocator<SNQueryMatch>>>>>&)` | 269 | Complex |
| `SNNamedObjectFinder::ApplyChainAndPGRestrictions(ccSet const&, ccSet const&, std::__1::map<molecularBaseType, std::__1::vector<SNQueryMatch, std::__1::allocator<SNQueryMatch>>, std::__1::less<molecularBaseType>, std::__1::allocator<std::__1::pair<molecularBaseType const, std::__1::vector<SNQueryMatch, std::__1::allocator<SNQueryMatch>>>>>&)` | 485 | Complex |
| `SNNamedObjectFinder::PrioritizeAtomicChains(std::__1::list<SNParentHydride*, std::__1::allocator<SNParentHydride*>>&, SNFunctionalNameSyntax const*, std::__1::vector<SNQueryMatch, std::__1::allocator<SNQueryMatch>> const&)` | 82 | Complex |
| `SNNamedObjectFinder::GetFunctionalMatchesOnChain(SNFunctionalNameSyntax const*, std::__1::vector<SNQueryMatch, std::__1::allocator<SNQueryMatch>> const&, SNParentHydride*) const` | 762 | Complex |
| `SNNamedObjectFinder::ExcludeFunctionalBaseAtom(int const&, bool const&, unsigned long const&, bool const&) const` | 13 | Medium |
| `SNNamedObjectFinder::IsNeighborInSet(ccSet const&, int, int*) const` | 52 | Complex |
| `SNNamedObjectFinder::IsNeighborFunctional(std::__1::vector<SNQueryMatch, std::__1::allocator<SNQueryMatch>> const&, int) const` | 41 | Complex |
| `SNNamedObjectFinder::ApplyRingPriorityRules(std::__1::list<SNParentHydride*, std::__1::allocator<SNParentHydride*>>*)` | 907 | Complex |
| `SNNamedObjectFinder::GetChainLowAtomLocants(SNParentHydride&, SNParentHydride&, std::__1::map<int, int, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, int>>>&, std::__1::map<int, int, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, int>>>&, std::__1::vector<SNHydrideNumberingChoice, std::__1::allocator<SNHydrideNumberingChoice>>&) const` | 174 | Complex |
| `SNNamedObjectFinder::GetAllHeteroAtomLowestLocants(std::__1::list<SNParentHydride*, std::__1::allocator<SNParentHydride*>>*)` | 260 | Complex |
| `SNNamedObjectFinder::GetPrioritizedHeteroAtomLowestLocants(std::__1::list<SNParentHydride*, std::__1::allocator<SNParentHydride*>>*, std::__1::map<int, int, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, int>>> const&)` | 402 | Complex |
| `SNNamedObjectFinder::MinimizeIndicatedHydrogenLocants(std::__1::list<SNParentHydride*, std::__1::allocator<SNParentHydride*>>*)` | 113 | Complex |
| `SNNamedObjectFinder::MaximizeNumberOfHeteroAtoms(std::__1::list<SNParentHydride*, std::__1::allocator<SNParentHydride*>>*)` | 76 | Complex |
| `SNNamedObjectFinder::MaximizeNumberOfSkeletalAtoms(std::__1::list<SNParentHydride*, std::__1::allocator<SNParentHydride*>>*)` | 59 | Complex |
| `SNNamedObjectFinder::MaximizeNumberOfSeniorAcyclicHeteroatoms(std::__1::list<SNParentHydride*, std::__1::allocator<SNParentHydride*>>*)` | 91 | Complex |
| `SNNamedObjectFinder::MaximizeNumberOfMultipleBonds(std::__1::list<SNParentHydride*, std::__1::allocator<SNParentHydride*>>*)` | 53 | Complex |
| `SNNamedObjectFinder::MaximizeNumberOfDoubleBonds(std::__1::list<SNParentHydride*, std::__1::allocator<SNParentHydride*>>*)` | 44 | Complex |
| `SNNamedObjectFinder::MinimizeRadicalLocants(std::__1::list<SNParentHydride*, std::__1::allocator<SNParentHydride*>>*)` | 193 | Complex |
| `SNNamedObjectFinder::MinimizeAnionLocants(std::__1::list<SNParentHydride*, std::__1::allocator<SNParentHydride*>>*)` | 193 | Complex |
| `SNNamedObjectFinder::MinimizeCationLocants(std::__1::list<SNParentHydride*, std::__1::allocator<SNParentHydride*>>*)` | 195 | Complex |
| `SNNamedObjectFinder::MinimizeAttachmentLocants(std::__1::list<SNParentHydride*, std::__1::allocator<SNParentHydride*>>*)` | 507 | Complex |
| `SNNamedObjectFinder::MinimizePrincipalGroupLocants(std::__1::list<SNParentHydride*, std::__1::allocator<SNParentHydride*>>*)` | 352 | Complex |
| `SNNamedObjectFinder::MinimizeSuffixIndicatedHydrogenLocants(std::__1::list<SNParentHydride*, std::__1::allocator<SNParentHydride*>>*)` | 113 | Complex |
| `SNNamedObjectFinder::MinimizeDehydroLocants(std::__1::list<SNParentHydride*, std::__1::allocator<SNParentHydride*>>*)` | 1 | Trivial/Inline |
| `SNNamedObjectFinder::MinimizeHydroLocants(std::__1::list<SNParentHydride*, std::__1::allocator<SNParentHydride*>>*)` | 113 | Complex |
| `SNNamedObjectFinder::MinimizeMultipleBondLocants(std::__1::list<SNParentHydride*, std::__1::allocator<SNParentHydride*>>*)` | 493 | Complex |
| `SNNamedObjectFinder::MinimizeLocantsOfSubstituents(std::__1::list<SNParentHydride*, std::__1::allocator<SNParentHydride*>>*)` | 109 | Complex |
| `SNNamedObjectFinder::MinimizeAlphabetizationOfSubstituents(std::__1::list<SNParentHydride*, std::__1::allocator<SNParentHydride*>>*)` | 1625 | Complex |
| `SNNamedObjectFinder::MinimizeLocantsOfAlphabeticalSubstituents2(std::__1::list<SNParentHydride*, std::__1::allocator<SNParentHydride*>>*)` | 494 | Complex |
| `SNNamedObjectFinder::MinimizeLocantsOfAlphabeticalSubstituents(std::__1::list<SNParentHydride*, std::__1::allocator<SNParentHydride*>>*)` | 109 | Complex |
| `SNNamedObjectFinder::MaximizeNumberOfAtomsWithNonstandardBondingNumbers(std::__1::list<SNParentHydride*, std::__1::allocator<SNParentHydride*>>*)` | 277 | Complex |
| `SNNamedObjectFinder::MinimizeLocantsOfAtomsWithNonstandardBondingNumbers(std::__1::list<SNParentHydride*, std::__1::allocator<SNParentHydride*>>*)` | 343 | Complex |
| `SNNamedObjectFinder::MaximizeNumberOfIsotopes(std::__1::list<SNParentHydride*, std::__1::allocator<SNParentHydride*>>*)` | 649 | Complex |
| `SNNamedObjectFinder::MinimizeLocantsOfIsotopes(std::__1::list<SNParentHydride*, std::__1::allocator<SNParentHydride*>>*)` | 539 | Complex |
| `SNNamedObjectFinder::MaximizeNumberOfStereoBonds(std::__1::list<SNParentHydride*, std::__1::allocator<SNParentHydride*>>*, ccCIPBondType const&)` | 90 | Complex |
| `SNNamedObjectFinder::MinimizeLocantsOfStereoBonds(std::__1::list<SNParentHydride*, std::__1::allocator<SNParentHydride*>>*, ccCIPBondType const&)` | 320 | Complex |
| `SNNamedObjectFinder::MaximizeNumberOfStereoAtoms(std::__1::list<SNParentHydride*, std::__1::allocator<SNParentHydride*>>*, ccCIPAtomType const&)` | 90 | Complex |
| `SNNamedObjectFinder::MinimizeLocantsOfStereoAtoms(std::__1::list<SNParentHydride*, std::__1::allocator<SNParentHydride*>>*, ccCIPAtomType const&)` | 274 | Complex |
| `SNNamedObjectFinder::FindLongestLocalChain(int const&, int const&, ccSet const&, std::__1::list<std::__1::vector<int, std::__1::allocator<int>>, std::__1::allocator<std::__1::vector<int, std::__1::allocator<int>>>>&)` | 31 | Medium |
| `SNNamedObjectFinder::CleanupChainCandidateList(molecularBaseType const&, std::__1::list<std::__1::vector<int, std::__1::allocator<int>>, std::__1::allocator<std::__1::vector<int, std::__1::allocator<int>>>>&, std::__1::list<SNParentHydride*, std::__1::allocator<SNParentHydride*>>&)` | 9541 | Complex |
| `SNNamedObjectFinder::FindLongestLocalChain(int const&, int const&, ccSet const&, std::__1::list<std::__1::vector<int, std::__1::allocator<int>>, std::__1::allocator<std::__1::vector<int, std::__1::allocator<int>>>>&, std::__1::vector<int, std::__1::allocator<int>>&)` | 669 | Complex |
| `SNNamedObjectFinder::InsertAtomicChain(std::__1::vector<int, std::__1::allocator<int>>&, std::__1::list<std::__1::vector<int, std::__1::allocator<int>>, std::__1::allocator<std::__1::vector<int, std::__1::allocator<int>>>>&)` | 25 | Medium |
| `SNNamedObjectFinder::GetPhosphorusMatches(ccMolecule const&, std::__1::map<molecularBaseType, std::__1::vector<SNQueryMatch, std::__1::allocator<SNQueryMatch>>, std::__1::less<molecularBaseType>, std::__1::allocator<std::__1::pair<molecularBaseType const, std::__1::vector<SNQueryMatch, std::__1::allocator<SNQueryMatch>>>>>&)` | 176 | Complex |
| `SNNamedObjectFinder::GetChainLowBondLocants(SNParentHydride&, SNParentHydride&, ccSet const&, ccSet const&, std::__1::vector<SNHydrideNumberingChoice, std::__1::allocator<SNHydrideNumberingChoice>>&) const` | 142 | Complex |
| `SNNamedObjectFinder::SNNamedObjectFinder(SNNamedObject const*, bool)` | 148 | Complex |
| `SNNamedObjectFinder::FindBaseGroup() (.cold.1)` | 15 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `SNNamedObjectFinder::CleanupChainCandidateList(molecularBaseType const&, std::__1::list<std::__1::vector<int, std::__1::allocator<int>>, std::__1::allocator<std::__1::vector<int, std::__1::allocator<int>>>>&, std::__1::list<SNParentHydride*, std::__1::allocator<SNParentHydride*>>&)`

- **符号原名**：`__ZN19SNNamedObjectFinder25CleanupChainCandidateListERK17molecularBaseTypeRNSt3__14listINS3_6vectorIiNS3_9allocatorIiEEEENS6_IS8_EEEERNS4_IP15SNParentHydrideNS6_ISD_EEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：9541 行

```asm
000000000024ab0c	stp	x28, x27, [sp, #-0x60]!
000000000024ab10	stp	x26, x25, [sp, #0x10]
000000000024ab14	stp	x24, x23, [sp, #0x20]
000000000024ab18	stp	x22, x21, [sp, #0x30]
000000000024ab1c	stp	x20, x19, [sp, #0x40]
000000000024ab20	stp	x29, x30, [sp, #0x50]
000000000024ab24	add	x29, sp, #0x50
000000000024ab28	mov	w9, #0x10b0
000000000024ab2c	adrp	x16, 1882 ; 0x9a4000
000000000024ab30	ldr	x16, [x16, #0xb50] ; literal pool symbol address: ___chkstk_darwin
000000000024ab34	blr	x16
000000000024ab38	sub	sp, sp, #0x1, lsl #12
000000000024ab3c	sub	sp, sp, #0xb0
000000000024ab40	str	x3, [sp, #0xd8]
000000000024ab44	mov	x26, x2
000000000024ab48	str	x1, [sp, #0xb8]
000000000024ab4c	sub	x8, x29, #0x70
000000000024ab50	stp	x8, x8, [x29, #-0x70]
000000000024ab54	stur	xzr, [x29, #-0x60]
000000000024ab58	sub	x8, x29, #0x88
000000000024ab5c	stp	x8, x8, [x29, #-0x88]
000000000024ab60	stur	xzr, [x29, #-0x78]
000000000024ab64	str	x0, [sp, #0x98]
000000000024ab68	ldr	x0, [x0, #0x2c0]
000000000024ab6c	ldr	x8, [x0]
000000000024ab70	ldr	x8, [x8, #0x20]
000000000024ab74	blr	x8
000000000024ab78	mov	x22, x0
000000000024ab7c	sub	x8, x29, #0xe0
000000000024ab80	mov	w1, #0x6
000000000024ab84	mov	w2, #0x0
000000000024ab88	bl	__ZNK10ccMolecule14GetAtomsOfTypeEib
000000000024ab8c	ldr	x8, [sp, #0x98]
000000000024ab90	add	x8, x8, #0x2c0
000000000024ab94	str	x8, [sp, #0xc0]
000000000024ab98	ldr	x0, [x8]
000000000024ab9c	ldr	x8, [x0]
000000000024aba0	ldr	x8, [x8, #0x20]
000000000024aba4	blr	x8
000000000024aba8	bl	__ZN3S2N12CheckTimeoutERK10ccMolecule
000000000024abac	add	x0, sp, #0xfc8
000000000024abb0	mov	w1, #-0x1
000000000024abb4	bl	__ZN5ccSetC1Ei
000000000024abb8	add	x0, sp, #0xf70
000000000024abbc	mov	w1, #-0x1
000000000024abc0	bl	__ZN5ccSetC1Ei
000000000024abc4	str	xzr, [sp, #0xf60]
000000000024abc8	str	xzr, [sp, #0xf58]
000000000024abcc	str	xzr, [sp, #0xf68]
000000000024abd0	ldr	x8, [sp, #0x98]
000000000024abd4	ldr	x21, [x8, #0x298]
000000000024abd8	add	x19, x8, #0x2a0
000000000024abdc	cmp	x21, x19
000000000024abe0	b.eq	0x24ac7c
000000000024abe4	ldr	w8, [x21, #0x20]
000000000024abe8	ldr	x9, [sp, #0xb8]
000000000024abec	ldr	w9, [x9]
000000000024abf0	cmp	w8, w9
000000000024abf4	b.ne	0x24ac44
000000000024abf8	ldp	x20, x8, [x21, #0x28]
000000000024abfc	cmp	x20, x8
000000000024ac00	b.eq	0x24ac44
000000000024ac04	add	x0, sp, #0xf58
000000000024ac08	mov	x1, x20
000000000024ac0c	bl	__ZNSt3__16vectorI12SNQueryMatchNS_9allocatorIS1_EEE9push_backB8ue170006ERKS1_
000000000024ac10	add	x20, x20, #0x10
000000000024ac14	add	x0, sp, #0xfc8
000000000024ac18	mov	x1, x20
000000000024ac1c	bl	__ZN5ccSetpLERKS_
000000000024ac20	ldur	w1, [x20, #-0x4]
000000000024ac24	cmn	w1, #0x1
000000000024ac28	b.eq	0x24ac38
000000000024ac2c	add	x0, sp, #0xf70
000000000024ac30	mov	w2, #0x1
000000000024ac34	bl	__ZN5ccSet6SetMemEib
000000000024ac38	ldr	x8, [x21, #0x30]
000000000024ac3c	add	x20, x20, #0x170
000000000024ac40	b	0x24abfc
000000000024ac44	ldr	x9, [x21, #0x8]
000000000024ac48	cbz	x9, 0x24ac5c
000000000024ac4c	mov	x8, x9
000000000024ac50	ldr	x9, [x9]
000000000024ac54	cbnz	x9, 0x24ac4c
000000000024ac58	b	0x24ac70
000000000024ac5c	ldr	x8, [x21, #0x10]
000000000024ac60	ldr	x9, [x8]
000000000024ac64	cmp	x9, x21
000000000024ac68	mov	x21, x8
000000000024ac6c	b.ne	0x24ac5c
000000000024ac70	mov	x21, x8
000000000024ac74	cmp	x8, x19
000000000024ac78	b.ne	0x24abe4
000000000024ac7c	ldr	x8, [sp, #0xc0]
000000000024ac80	ldr	x0, [x8]
000000000024ac84	ldr	x8, [x0]
000000000024ac88	ldr	x8, [x8, #0x10]
000000000024ac8c	blr	x8
000000000024ac90	cbz	w0, 0x24acc8
000000000024ac94	ldr	x8, [sp, #0xc0]
000000000024ac98	ldr	x0, [x8]
000000000024ac9c	ldr	x8, [x0]
000000000024aca0	ldr	x8, [x8, #0x220]
000000000024aca4	blr	x8
000000000024aca8	mov	x20, x0
000000000024acac	ldr	w0, [x0, #0x54]
000000000024acb0	tbz	w0, #0x1f, 0x24acc0
000000000024acb4	mov	x0, x20
000000000024acb8	bl	__ZNK5ccSet14CountTotalBitsEv
000000000024acbc	str	w0, [x20, #0x54]
000000000024acc0	cmp	w0, #0x2
000000000024acc4	b.lt	0x24ad78
000000000024acc8	bl	__ZN10StructName8InstanceEv
000000000024accc	ldr	x8, [sp, #0xb8]
000000000024acd0	ldr	w1, [x8]
000000000024acd4	bl	__ZN10StructName22GetFunctionalGroupImplE17molecularBaseType
000000000024acd8	ldr	x8, [sp, #0x98]
000000000024acdc	ldr	x21, [x8, #0x298]
000000000024ace0	cmp	x21, x19
000000000024ace4	b.eq	0x24ad64
000000000024ace8	mov	x20, x0
000000000024acec	mov	w0, #0x1
000000000024acf0	ldr	w8, [x21, #0x20]
000000000024acf4	ldr	x9, [sp, #0xb8]
000000000024acf8	ldr	w9, [x9]
000000000024acfc	cmp	w8, w9
000000000024ad00	b.ne	0x24ad20
000000000024ad04	ldr	x8, [sp, #0xc0]
000000000024ad08	ldr	x1, [x8]
000000000024ad0c	add	x2, x21, #0x28
000000000024ad10	ldr	x8, [x20]
000000000024ad14	ldr	x8, [x8, #0x78]
000000000024ad18	mov	x0, x20
000000000024ad1c	blr	x8
000000000024ad20	ldr	x9, [x21, #0x8]
000000000024ad24	cbz	x9, 0x24ad38
000000000024ad28	mov	x8, x9
000000000024ad2c	ldr	x9, [x9]
000000000024ad30	cbnz	x9, 0x24ad28
000000000024ad34	b	0x24ad4c
000000000024ad38	ldr	x8, [x21, #0x10]
000000000024ad3c	ldr	x9, [x8]
000000000024ad40	cmp	x9, x21
000000000024ad44	mov	x21, x8
000000000024ad48	b.ne	0x24ad38
000000000024ad4c	and	w9, w0, #0x1
000000000024ad50	tbz	w0, #0x0, 0x24ad68
000000000024ad54	mov	x21, x8
000000000024ad58	cmp	x8, x19
000000000024ad5c	b.ne	0x24acf0
000000000024ad60	b	0x24ad68
000000000024ad64	mov	w9, #0x1
000000000024ad68	cmp	w9, #0x0
000000000024ad6c	cset	w8, ne
000000000024ad70	str	w8, [sp, #0x60]
000000000024ad74	b	0x24ad7c
000000000024ad78	str	wzr, [sp, #0x60]
000000000024ad7c	ldr	x8, [sp, #0xc0]
000000000024ad80	ldr	x0, [x8]
000000000024ad84	ldr	x8, [x0]
000000000024ad88	ldr	x8, [x8, #0x20]
000000000024ad8c	blr	x8
000000000024ad90	bl	__ZN3S2N12CheckTimeoutERK10ccMolecule
000000000024ad94	add	x8, sp, #0xeb8
000000000024ad98	add	x20, x8, #0x8
000000000024ad9c	str	xzr, [sp, #0xec8]
000000000024ada0	str	xzr, [sp, #0xec0]
000000000024ada4	str	x20, [sp, #0xeb8]
000000000024ada8	ldr	x19, [x26, #0x8]
000000000024adac	cmp	x19, x26
000000000024adb0	b.eq	0x24add0
000000000024adb4	add	x2, x19, #0x10
000000000024adb8	add	x0, sp, #0xeb8
000000000024adbc	mov	x1, x20
000000000024adc0	mov	x3, x2
000000000024adc4	bl	__ZNSt3__16__treeINS_6vectorIiNS_9allocatorIiEEEENS_4lessIS4_EENS2_IS4_EEE30__emplace_hint_unique_key_argsIS4_JRKS4_EEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEENS_21__tree_const_iteratorIS4_SH_lEERKT_DpOT0_
000000000024adc8	ldr	x19, [x19, #0x8]
000000000024adcc	b	0x24adac
000000000024add0	mov	x0, x26
000000000024add4	bl	__ZNSt3__110__list_impINS_6vectorIiNS_9allocatorIiEEEENS2_IS4_EEE5clearEv
000000000024add8	ldr	x1, [x26, #0x8]
000000000024addc	ldr	x2, [sp, #0xeb8]
000000000024ade0	mov	x0, x26
000000000024ade4	mov	x3, x20
000000000024ade8	bl	__ZNSt3__14listINS_6vectorIiNS_9allocatorIiEEEENS2_IS4_EEE22__insert_with_sentinelB8ue170006INS_21__tree_const_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEESD_EENS_15__list_iteratorIS4_SA_EENS_21__list_const_iteratorIS4_SA_EET_T0_
000000000024adec	ldr	x1, [sp, #0xec0]
000000000024adf0	add	x0, sp, #0xeb8
000000000024adf4	bl	__ZNSt3__16__treeINS_6vectorIiNS_9allocatorIiEEEENS_4lessIS4_EENS2_IS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
000000000024adf8	ldr	x8, [sp, #0xc0]
000000000024adfc	ldr	x0, [x8]
000000000024ae00	ldr	x8, [x0]
000000000024ae04	ldr	x8, [x8, #0x20]
000000000024ae08	blr	x8
000000000024ae0c	bl	__ZN3S2N12CheckTimeoutERK10ccMolecule
000000000024ae10	add	x8, sp, #0xf40
000000000024ae14	str	x8, [sp, #0xf40]
000000000024ae18	str	x8, [sp, #0xf48]
000000000024ae1c	str	xzr, [sp, #0xf50]
000000000024ae20	add	x8, sp, #0xf28
000000000024ae24	add	x8, x8, #0x8
000000000024ae28	str	xzr, [sp, #0xf38]
000000000024ae2c	str	xzr, [sp, #0xf30]
000000000024ae30	str	x8, [sp, #0x88]
000000000024ae34	str	x8, [sp, #0xf28]
000000000024ae38	add	x8, sp, #0xf10
000000000024ae3c	add	x8, x8, #0x8
000000000024ae40	str	xzr, [sp, #0xf20]
000000000024ae44	str	xzr, [sp, #0xf18]
000000000024ae48	str	x8, [sp, #0xf10]
000000000024ae4c	ldr	x8, [sp, #0xc0]
000000000024ae50	ldr	x0, [x8]
000000000024ae54	ldr	x8, [x0]
000000000024ae58	ldr	x8, [x8, #0x20]
000000000024ae5c	blr	x8
000000000024ae60	ldr	x8, [x0]
000000000024ae64	ldr	x8, [x8, #0x130]
000000000024ae68	blr	x8
000000000024ae6c	adrp	x8, 1951 ; 0x9e9000
000000000024ae70	ldr	w8, [x8, #0xc20]
000000000024ae74	cmp	w8, w0
000000000024ae78	csel	w8, w8, w0, gt
000000000024ae7c	str	w8, [sp, #0x80]
000000000024ae80	ldr	x8, [x26, #0x8]
000000000024ae84	stp	x8, x26, [sp, #0xc8]
000000000024ae88	cmp	x8, x26
000000000024ae8c	b.eq	0x24c788
000000000024ae90	str	wzr, [sp, #0x5c]
000000000024ae94	add	x8, sp, #0xd58
000000000024ae98	add	x8, x8, #0x8
000000000024ae9c	str	x8, [sp, #0x40]
000000000024aea0	adrp	x21, 1882 ; 0x9a4000
000000000024aea4	ldr	x21, [x21, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000024aea8	mov	w8, #0x1
000000000024aeac	str	w8, [sp, #0xb0]
000000000024aeb0	add	x0, sp, #0xeb8
000000000024aeb4	ldr	w1, [sp, #0x80]
000000000024aeb8	bl	__ZN5ccSetC1Ei
000000000024aebc	ldr	x8, [sp, #0xc8]
000000000024aec0	ldr	x19, [x8, #0x10]!
000000000024aec4	str	x8, [sp, #0x90]
000000000024aec8	ldr	x8, [x8, #0x8]
000000000024aecc	cmp	x19, x8
000000000024aed0	b.eq	0x24aef4
000000000024aed4	ldr	w1, [x19]
000000000024aed8	add	x0, sp, #0xeb8
000000000024aedc	mov	w2, #0x1
000000000024aee0	bl	__ZN5ccSet6SetMemEib
000000000024aee4	add	x19, x19, #0x4
000000000024aee8	ldr	x8, [sp, #0xc8]
000000000024aeec	ldr	x8, [x8, #0x18]
000000000024aef0	b	0x24aecc
; ... (truncated 9291 instructions)
```

### `SNNamedObjectFinder::FindBaseGroup()`

- **符号原名**：`__ZN19SNNamedObjectFinder13FindBaseGroupEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：3754 行

```asm
000000000022fd30	stp	x28, x27, [sp, #-0x60]!
000000000022fd34	stp	x26, x25, [sp, #0x10]
000000000022fd38	stp	x24, x23, [sp, #0x20]
000000000022fd3c	stp	x22, x21, [sp, #0x30]
000000000022fd40	stp	x20, x19, [sp, #0x40]
000000000022fd44	stp	x29, x30, [sp, #0x50]
000000000022fd48	add	x29, sp, #0x50
000000000022fd4c	sub	sp, sp, #0x710
000000000022fd50	mov	x20, x0
000000000022fd54	bl	__ZN19SNNamedObjectFinder17GetAtomicTopologyEv
000000000022fd58	mov	x0, x20
000000000022fd5c	bl	__ZN19SNNamedObjectFinder15FindHeteroAtomsEv
000000000022fd60	adrp	x8, 1937 ; 0x9c0000
000000000022fd64	add	x8, x8, #0xf8
000000000022fd68	add	x8, x8, #0x10
000000000022fd6c	stur	x8, [x29, #-0x80]
000000000022fd70	stur	wzr, [x29, #-0x78]
000000000022fd74	stp	xzr, xzr, [x29, #-0x68]
000000000022fd78	stur	xzr, [x29, #-0x70]
000000000022fd7c	ldr	x0, [x20, #0x2c0]
000000000022fd80	ldr	x8, [x0]
000000000022fd84	ldr	x8, [x8, #0x20]
000000000022fd88	blr	x8
000000000022fd8c	mov	x23, x0
000000000022fd90	add	x28, x20, #0x2c0
000000000022fd94	ldr	x0, [x28]
000000000022fd98	ldr	x8, [x0]
000000000022fd9c	ldr	x8, [x8, #0x1f8]
000000000022fda0	blr	x8
000000000022fda4	mov	x21, x0
000000000022fda8	add	x2, x20, #0x1f8
000000000022fdac	mov	x0, x20
000000000022fdb0	mov	x1, x23
000000000022fdb4	bl	__ZN19SNNamedObjectFinder25FindForbiddenSubstituentsERK10ccMoleculeR5ccSet
000000000022fdb8	mov	w8, #0x6d
000000000022fdbc	stur	w8, [x29, #-0x84]
000000000022fdc0	sub	x8, x29, #0xa0
000000000022fdc4	add	x8, x8, #0x8
000000000022fdc8	stp	xzr, xzr, [x29, #-0x98]
000000000022fdcc	stp	xzr, x8, [x29, #-0xa8]
000000000022fdd0	sub	x8, x29, #0xb8
000000000022fdd4	add	x8, x8, #0x8
000000000022fdd8	stp	x8, xzr, [x29, #-0xb8]
000000000022fddc	bl	__Z9GetMetalsv
000000000022fde0	mov	x1, x0
000000000022fde4	add	x8, sp, #0x650
000000000022fde8	mov	x0, x23
000000000022fdec	mov	w2, #0x0
000000000022fdf0	bl	__ZNK10ccMolecule14GetAtomsOfTypeERK5ccSetb
000000000022fdf4	ldr	w0, [sp, #0x6a4]
000000000022fdf8	tbz	w0, #0x1f, 0x22fe08
000000000022fdfc	add	x0, sp, #0x650
000000000022fe00	bl	__ZNK5ccSet14CountTotalBitsEv
000000000022fe04	str	w0, [sp, #0x6a4]
000000000022fe08	cmp	w0, #0x1
000000000022fe0c	b.ne	0x22ff50
000000000022fe10	add	x0, sp, #0x650
000000000022fe14	mov	w1, #-0x1
000000000022fe18	bl	__ZNK5ccSet7NextMemEi
000000000022fe1c	mov	x1, x0
000000000022fe20	str	w1, [sp, #0x588]
000000000022fe24	ldr	x8, [x23]
000000000022fe28	ldr	x8, [x8, #0x198]
000000000022fe2c	mov	x0, x23
000000000022fe30	blr	x8
000000000022fe34	ldr	w19, [x0, #0x30]
000000000022fe38	add	x1, sp, #0x588
000000000022fe3c	mov	x0, x23
000000000022fe40	mov	w2, #0x2
000000000022fe44	mov	w3, #-0x1
000000000022fe48	bl	__Z24ccHasAttachedBondOfOrderRK10ccMoleculeRKiii
000000000022fe4c	cmp	w19, #0x0
000000000022fe50	ccmn	w0, #0x1, #0x4, eq
000000000022fe54	b.ne	0x22ff84
000000000022fe58	str	xzr, [sp, #0x600]
000000000022fe5c	str	xzr, [sp, #0x5f8]
000000000022fe60	str	xzr, [sp, #0x608]
000000000022fe64	ldr	x1, [x20, #0x2b8]
000000000022fe68	mov	x0, x20
000000000022fe6c	mov	x2, #0x0
000000000022fe70	bl	__ZN19SNNamedObjectFinder23RemoveFromConsiderationEP15SNParentHydridePNSt3__14listIS1_NS2_9allocatorIS1_EEEE
000000000022fe74	add	x0, sp, #0x650
000000000022fe78	mov	w1, #-0x1
000000000022fe7c	bl	__ZNK5ccSet7NextMemEi
000000000022fe80	mov	x19, x0
000000000022fe84	add	x8, sp, #0x5f8
000000000022fe88	add	x22, x8, #0x10
000000000022fe8c	mov	x24, #0x7ffffffffffffffc
000000000022fe90	mov	x25, #0x3fffffffffffffff
000000000022fe94	cmn	w19, #0x1
000000000022fe98	b.eq	0x23004c
000000000022fe9c	ldr	x9, [sp, #0x600]
000000000022fea0	ldr	x8, [sp, #0x608]
000000000022fea4	cmp	x9, x8
000000000022fea8	b.eq	0x22feb8
000000000022feac	str	w19, [x9], #0x4
000000000022feb0	str	x9, [sp, #0x600]
000000000022feb4	b	0x22ff3c
000000000022feb8	ldr	x0, [sp, #0x5f8]
000000000022febc	sub	x8, x9, x0
000000000022fec0	asr	x26, x8, #2
000000000022fec4	add	x10, x26, #0x1
000000000022fec8	lsr	x11, x10, #62
000000000022fecc	cbnz	x11, 0x232d00
000000000022fed0	asr	x11, x8, #1
000000000022fed4	cmp	x11, x10
000000000022fed8	csel	x10, x11, x10, hi
000000000022fedc	cmp	x8, x24
000000000022fee0	csel	x1, x10, x25, lo
000000000022fee4	cbz	x1, 0x22ff00
000000000022fee8	mov	x0, x22
000000000022feec	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIiEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
000000000022fef0	mov	x8, x0
000000000022fef4	ldr	x9, [sp, #0x600]
000000000022fef8	ldr	x0, [sp, #0x5f8]
000000000022fefc	b	0x22ff04
000000000022ff00	mov	x8, #0x0
000000000022ff04	add	x10, x8, x26, lsl #2
000000000022ff08	mov	x11, x10
000000000022ff0c	str	w19, [x11], #0x4
000000000022ff10	cmp	x9, x0
000000000022ff14	b.eq	0x22ff24
000000000022ff18	ldr	w12, [x9, #-0x4]!
000000000022ff1c	str	w12, [x10, #-0x4]!
000000000022ff20	b	0x22ff10
000000000022ff24	add	x8, x8, x1, lsl #2
000000000022ff28	str	x10, [sp, #0x5f8]
000000000022ff2c	str	x11, [sp, #0x600]
000000000022ff30	str	x8, [sp, #0x608]
000000000022ff34	cbz	x0, 0x22ff3c
000000000022ff38	bl	0x889280 ; symbol stub for: __ZdlPv
000000000022ff3c	add	x0, sp, #0x650
000000000022ff40	mov	x1, x19
000000000022ff44	bl	__ZNK5ccSet7NextMemEi
000000000022ff48	mov	x19, x0
000000000022ff4c	b	0x22fe94
000000000022ff50	tbz	w0, #0x1f, 0x22ff60
000000000022ff54	add	x0, sp, #0x650
000000000022ff58	bl	__ZNK5ccSet14CountTotalBitsEv
000000000022ff5c	str	w0, [sp, #0x6a4]
000000000022ff60	cmp	w0, #0x2
000000000022ff64	b.lt	0x230180
000000000022ff68	ldr	x1, [x20, #0x2b8]
000000000022ff6c	mov	x0, x20
000000000022ff70	mov	x2, #0x0
000000000022ff74	bl	__ZN19SNNamedObjectFinder23RemoveFromConsiderationEP15SNParentHydridePNSt3__14listIS1_NS2_9allocatorIS1_EEEE
000000000022ff78	mov	w0, #0x4b6
000000000022ff7c	bl	__Z16ThrowSNExceptioni
000000000022ff80	b	0x230180
000000000022ff84	mov	w24, #0x0
000000000022ff88	str	wzr, [sp, #0x5f8]
000000000022ff8c	mov	w19, #0x1
000000000022ff90	mov	x22, #0x100
000000000022ff94	movk	x22, #0x1, lsl #16
000000000022ff98	movk	x22, #0x4, lsl #32
000000000022ff9c	movk	x22, #0x10, lsl #48
000000000022ffa0	add	x1, sp, #0x588
000000000022ffa4	mov	x0, x23
000000000022ffa8	bl	__Z7ccNatchRK10ccMoleculeRKi
000000000022ffac	cmp	w24, w0
000000000022ffb0	b.ge	0x23005c
000000000022ffb4	add	x1, sp, #0x588
000000000022ffb8	add	x2, sp, #0x5f8
000000000022ffbc	mov	x0, x23
000000000022ffc0	bl	__Z7ccAatchRK10ccMoleculeRKiS3_
000000000022ffc4	mov	x1, x0
000000000022ffc8	ldr	x8, [x23]
000000000022ffcc	ldr	x8, [x8, #0x198]
000000000022ffd0	mov	x0, x23
000000000022ffd4	blr	x8
000000000022ffd8	ldr	w24, [x0, #0x14]
000000000022ffdc	bl	__Z11csGetPTablev
000000000022ffe0	cmp	w24, #0x34
000000000022ffe4	lsl	x8, x19, x24
000000000022ffe8	and	x8, x8, x22
000000000022ffec	ccmp	x8, #0x0, #0x4, ls
000000000022fff0	b.eq	0x230034
000000000022fff4	add	x1, sp, #0x588
000000000022fff8	add	x2, sp, #0x5f8
000000000022fffc	mov	x0, x23
0000000000230000	bl	__Z7ccBatchRK10ccMoleculeRKiS3_
0000000000230004	mov	x1, x0
0000000000230008	ldr	x8, [x23]
000000000023000c	ldr	x8, [x8, #0x1a8]
0000000000230010	mov	x0, x23
0000000000230014	blr	x8
0000000000230018	ldr	w8, [x0, #0x1c]
000000000023001c	ldr	w9, [sp, #0x5f8]
0000000000230020	add	w24, w9, #0x1
0000000000230024	str	w24, [sp, #0x5f8]
0000000000230028	cmp	w8, #0x1
000000000023002c	b.ne	0x22ffa0
0000000000230030	b	0x230178
0000000000230034	cmp	w24, #0x54
0000000000230038	b.eq	0x22fff4
000000000023003c	ldr	w8, [sp, #0x5f8]
0000000000230040	add	w24, w8, #0x1
0000000000230044	str	w24, [sp, #0x5f8]
0000000000230048	b	0x22ffa0
000000000023004c	ldr	x0, [x28]
0000000000230050	add	x1, sp, #0x5f8
0000000000230054	bl	__Z17MakeParentHydridePK13SNNamedObjectRKNSt3__16vectorIiNS2_9allocatorIiEEEE
0000000000230058	b	0x230160
000000000023005c	str	xzr, [sp, #0x600]
0000000000230060	str	xzr, [sp, #0x5f8]
0000000000230064	str	xzr, [sp, #0x608]
0000000000230068	ldr	x1, [x20, #0x2b8]
000000000023006c	mov	x0, x20
0000000000230070	mov	x2, #0x0
0000000000230074	bl	__ZN19SNNamedObjectFinder23RemoveFromConsiderationEP15SNParentHydridePNSt3__14listIS1_NS2_9allocatorIS1_EEEE
0000000000230078	add	x0, sp, #0x650
000000000023007c	mov	w1, #-0x1
0000000000230080	bl	__ZNK5ccSet7NextMemEi
0000000000230084	mov	x19, x0
0000000000230088	add	x8, sp, #0x5f8
000000000023008c	add	x22, x8, #0x10
0000000000230090	mov	x24, #0x7ffffffffffffffc
0000000000230094	mov	x25, #0x3fffffffffffffff
0000000000230098	cmn	w19, #0x1
000000000023009c	b.eq	0x230154
00000000002300a0	ldr	x9, [sp, #0x600]
00000000002300a4	ldr	x8, [sp, #0x608]
00000000002300a8	cmp	x9, x8
00000000002300ac	b.eq	0x2300bc
00000000002300b0	str	w19, [x9], #0x4
00000000002300b4	str	x9, [sp, #0x600]
00000000002300b8	b	0x230140
00000000002300bc	ldr	x0, [sp, #0x5f8]
00000000002300c0	sub	x8, x9, x0
00000000002300c4	asr	x26, x8, #2
00000000002300c8	add	x10, x26, #0x1
00000000002300cc	lsr	x11, x10, #62
00000000002300d0	cbnz	x11, 0x232d0c
00000000002300d4	asr	x11, x8, #1
00000000002300d8	cmp	x11, x10
00000000002300dc	csel	x10, x11, x10, hi
00000000002300e0	cmp	x8, x24
00000000002300e4	csel	x1, x10, x25, lo
00000000002300e8	cbz	x1, 0x230104
00000000002300ec	mov	x0, x22
00000000002300f0	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIiEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
00000000002300f4	mov	x8, x0
00000000002300f8	ldr	x9, [sp, #0x600]
00000000002300fc	ldr	x0, [sp, #0x5f8]
0000000000230100	b	0x230108
0000000000230104	mov	x8, #0x0
0000000000230108	add	x10, x8, x26, lsl #2
000000000023010c	mov	x11, x10
0000000000230110	str	w19, [x11], #0x4
0000000000230114	cmp	x9, x0
; ... (truncated 3504 instructions)
```

### `SNNamedObjectFinder::MinimizeAlphabetizationOfSubstituents(std::__1::list<SNParentHydride*, std::__1::allocator<SNParentHydride*>>*)`

- **符号原名**：`__ZN19SNNamedObjectFinder37MinimizeAlphabetizationOfSubstituentsEPNSt3__14listIP15SNParentHydrideNS0_9allocatorIS3_EEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：1625 行

```asm
0000000000245f68	sub	sp, sp, #0x1c0
0000000000245f6c	stp	x28, x27, [sp, #0x160]
0000000000245f70	stp	x26, x25, [sp, #0x170]
0000000000245f74	stp	x24, x23, [sp, #0x180]
0000000000245f78	stp	x22, x21, [sp, #0x190]
0000000000245f7c	stp	x20, x19, [sp, #0x1a0]
0000000000245f80	stp	x29, x30, [sp, #0x1b0]
0000000000245f84	add	x29, sp, #0x1b0
0000000000245f88	str	x0, [sp, #0x38]
0000000000245f8c	ldr	x8, [x1, #0x10]
0000000000245f90	cbz	x8, 0x247668
0000000000245f94	str	x1, [sp, #0x30]
0000000000245f98	ldr	x8, [x1, #0x8]!
0000000000245f9c	str	x1, [sp, #0x40]
0000000000245fa0	ldr	x0, [x8, #0x10]
0000000000245fa4	stp	xzr, x0, [x29, #-0x98]
0000000000245fa8	stp	xzr, xzr, [x29, #-0xa8]
0000000000245fac	stp	xzr, xzr, [x29, #-0xc0]
0000000000245fb0	stur	xzr, [x29, #-0xb0]
0000000000245fb4	stp	xzr, xzr, [sp, #0xd8]
0000000000245fb8	str	xzr, [sp, #0xe8]
0000000000245fbc	sub	x1, x29, #0xa8
0000000000245fc0	sub	x2, x29, #0xc0
0000000000245fc4	add	x3, sp, #0xd8
0000000000245fc8	bl	__ZN15SNParentHydride42LoadSubstituentsByAlphabeticalCitationNameERNSt3__16vectorINS0_3mapINS0_12basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEENS1_IP24SNNamedObjectSubstituentNS6_ISA_EEEENS0_4lessIS8_EENS6_INS0_4pairIKS8_SC_EEEEEENS6_ISJ_EEEESM_SM_
0000000000245fcc	ldr	x8, [sp, #0x38]
0000000000245fd0	add	x0, x8, #0x280
0000000000245fd4	sub	x8, x29, #0x90
0000000000245fd8	stur	x8, [x29, #-0x80]
0000000000245fdc	adrp	x2, 1887 ; 0x9a4000
0000000000245fe0	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000245fe4	sub	x1, x29, #0x90
0000000000245fe8	sub	x3, x29, #0x80
0000000000245fec	add	x4, sp, #0xa8
0000000000245ff0	str	x0, [sp, #0x18]
0000000000245ff4	bl	__ZNSt3__16__treeINS_12__value_typeIP15SNParentHydrideNS_6vectorINS_3mapINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IP24SNNamedObjectSubstituentNS9_ISD_EEEENS_4lessISB_EENS9_INS_4pairIKSB_SF_EEEEEENS9_ISM_EEEEEENS_19__map_value_compareIS3_SP_NSG_IS3_EELb1EEENS9_ISP_EEE25__emplace_unique_key_argsIS3_JRKNS_21piecewise_construct_tENS_5tupleIJRKS3_EEENSZ_IJEEEEEENSI_INS_15__tree_iteratorISP_PNS_11__tree_nodeISP_PvEElEEbEERKT_DpOT0_
0000000000245ff8	add	x0, x0, #0x28
0000000000245ffc	add	x8, sp, #0xd8
0000000000246000	cmp	x0, x8
0000000000246004	b.eq	0x246024
0000000000246008	ldp	x1, x2, [sp, #0xd8]
000000000024600c	sub	x8, x2, x1
0000000000246010	asr	x8, x8, #3
0000000000246014	mov	x9, #-0x5555555555555556
0000000000246018	movk	x9, #0xaaab
000000000024601c	mul	x3, x8, x9
0000000000246020	bl	__ZNSt3__16vectorINS_3mapINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS0_IP24SNNamedObjectSubstituentNS5_IS9_EEEENS_4lessIS7_EENS5_INS_4pairIKS7_SB_EEEEEENS5_ISI_EEE18__assign_with_sizeB8ue170006IPSI_SM_EEvT_T0_l
0000000000246024	ldr	x8, [sp, #0x38]
0000000000246028	add	x0, x8, #0x268
000000000024602c	sub	x8, x29, #0x90
0000000000246030	stur	x8, [x29, #-0x80]
0000000000246034	adrp	x2, 1886 ; 0x9a4000
0000000000246038	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000024603c	sub	x1, x29, #0x90
0000000000246040	sub	x3, x29, #0x80
0000000000246044	add	x4, sp, #0xa8
0000000000246048	str	x0, [sp, #0x10]
000000000024604c	bl	__ZNSt3__16__treeINS_12__value_typeIP15SNParentHydrideNS_6vectorINS_3mapINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IP24SNNamedObjectSubstituentNS9_ISD_EEEENS_4lessISB_EENS9_INS_4pairIKSB_SF_EEEEEENS9_ISM_EEEEEENS_19__map_value_compareIS3_SP_NSG_IS3_EELb1EEENS9_ISP_EEE25__emplace_unique_key_argsIS3_JRKNS_21piecewise_construct_tENS_5tupleIJRKS3_EEENSZ_IJEEEEEENSI_INS_15__tree_iteratorISP_PNS_11__tree_nodeISP_PvEElEEbEERKT_DpOT0_
0000000000246050	add	x0, x0, #0x28
0000000000246054	sub	x8, x29, #0xc0
0000000000246058	cmp	x0, x8
000000000024605c	b.eq	0x24607c
0000000000246060	ldp	x1, x2, [x29, #-0xc0]
0000000000246064	sub	x8, x2, x1
0000000000246068	asr	x8, x8, #3
000000000024606c	mov	x9, #-0x5555555555555556
0000000000246070	movk	x9, #0xaaab
0000000000246074	mul	x3, x8, x9
0000000000246078	bl	__ZNSt3__16vectorINS_3mapINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS0_IP24SNNamedObjectSubstituentNS5_IS9_EEEENS_4lessIS7_EENS5_INS_4pairIKS7_SB_EEEEEENS5_ISI_EEE18__assign_with_sizeB8ue170006IPSI_SM_EEvT_T0_l
000000000024607c	ldr	x8, [sp, #0x38]
0000000000246080	add	x0, x8, #0x250
0000000000246084	sub	x8, x29, #0x90
0000000000246088	stur	x8, [x29, #-0x80]
000000000024608c	adrp	x2, 1886 ; 0x9a4000
0000000000246090	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000246094	sub	x1, x29, #0x90
0000000000246098	sub	x3, x29, #0x80
000000000024609c	add	x4, sp, #0xa8
00000000002460a0	str	x0, [sp, #0x8]
00000000002460a4	bl	__ZNSt3__16__treeINS_12__value_typeIP15SNParentHydrideNS_6vectorINS_3mapINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IP24SNNamedObjectSubstituentNS9_ISD_EEEENS_4lessISB_EENS9_INS_4pairIKSB_SF_EEEEEENS9_ISM_EEEEEENS_19__map_value_compareIS3_SP_NSG_IS3_EELb1EEENS9_ISP_EEE25__emplace_unique_key_argsIS3_JRKNS_21piecewise_construct_tENS_5tupleIJRKS3_EEENSZ_IJEEEEEENSI_INS_15__tree_iteratorISP_PNS_11__tree_nodeISP_PvEElEEbEERKT_DpOT0_
00000000002460a8	add	x0, x0, #0x28
00000000002460ac	sub	x8, x29, #0xa8
00000000002460b0	cmp	x0, x8
00000000002460b4	b.eq	0x2460d4
00000000002460b8	ldp	x1, x2, [x29, #-0xa8]
00000000002460bc	sub	x8, x2, x1
00000000002460c0	asr	x8, x8, #3
00000000002460c4	mov	x9, #-0x5555555555555556
00000000002460c8	movk	x9, #0xaaab
00000000002460cc	mul	x3, x8, x9
00000000002460d0	bl	__ZNSt3__16vectorINS_3mapINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS0_IP24SNNamedObjectSubstituentNS5_IS9_EEEENS_4lessIS7_EENS5_INS_4pairIKS7_SB_EEEEEENS5_ISI_EEE18__assign_with_sizeB8ue170006IPSI_SM_EEvT_T0_l
00000000002460d4	mov	x20, #-0x5555555555555556
00000000002460d8	movk	x20, #0xaaa, lsl #48
00000000002460dc	mov	x25, #0x5555555555555555
00000000002460e0	movk	x25, #0x555, lsl #48
00000000002460e4	stp	xzr, xzr, [sp, #0xc0]
00000000002460e8	str	xzr, [sp, #0xd0]
00000000002460ec	ldp	x19, x8, [sp, #0xd8]
00000000002460f0	cmp	x19, x8
00000000002460f4	b.eq	0x246254
00000000002460f8	add	x9, sp, #0xc0
00000000002460fc	add	x24, x9, #0x10
0000000000246100	mov	x21, #-0x5555555555555556
0000000000246104	movk	x21, #0xaaab
0000000000246108	mov	w22, #0x18
000000000024610c	mov	x23, x19
0000000000246110	ldr	x26, [x23], #0x8
0000000000246114	cmp	x26, x23
0000000000246118	b.eq	0x246248
000000000024611c	ldr	x27, [x26, #0x38]
0000000000246120	ldr	x8, [x26, #0x40]
0000000000246124	cmp	x27, x8
0000000000246128	b.eq	0x24620c
000000000024612c	ldr	x0, [x27]
0000000000246130	add	x8, sp, #0xa8
0000000000246134	bl	__ZN13SNNamedObject22GetAlphabetizationNameEv
0000000000246138	ldp	x9, x8, [sp, #0xc8]
000000000024613c	cmp	x9, x8
0000000000246140	b.hs	0x246160
0000000000246144	ldur	q0, [sp, #0xa8]
0000000000246148	ldr	x8, [sp, #0xb8]
000000000024614c	str	x8, [x9, #0x10]
0000000000246150	str	q0, [x9]
0000000000246154	add	x8, x9, #0x18
0000000000246158	str	x8, [sp, #0xc8]
000000000024615c	b	0x246204
0000000000246160	ldr	x10, [sp, #0xc0]
0000000000246164	sub	x9, x9, x10
0000000000246168	asr	x9, x9, #3
000000000024616c	mul	x28, x9, x21
0000000000246170	add	x9, x28, #0x1
0000000000246174	cmp	x9, x20
0000000000246178	b.hi	0x2476d0
000000000024617c	sub	x8, x8, x10
0000000000246180	asr	x8, x8, #3
0000000000246184	mul	x8, x8, x21
0000000000246188	lsl	x10, x8, #1
000000000024618c	cmp	x10, x9
0000000000246190	csel	x9, x10, x9, hi
0000000000246194	cmp	x8, x25
0000000000246198	csel	x1, x9, x20, lo
000000000024619c	stur	x24, [x29, #-0x60]
00000000002461a0	cbz	x1, 0x2461b0
00000000002461a4	mov	x0, x24
00000000002461a8	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorINS_12basic_stringIcNS_11char_traitsIcEENS1_IcEEEEEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERSA_m
00000000002461ac	b	0x2461b4
00000000002461b0	mov	x0, #0x0
00000000002461b4	madd	x8, x28, x22, x0
00000000002461b8	stp	x0, x8, [x29, #-0x80]
00000000002461bc	madd	x9, x1, x22, x0
00000000002461c0	stur	x9, [x29, #-0x68]
00000000002461c4	ldur	q0, [sp, #0xa8]
00000000002461c8	ldr	x9, [sp, #0xb8]
00000000002461cc	str	x9, [x8, #0x10]
00000000002461d0	str	q0, [x8], #0x18
00000000002461d4	stp	xzr, xzr, [sp, #0xb0]
00000000002461d8	str	xzr, [sp, #0xa8]
00000000002461dc	stur	x8, [x29, #-0x70]
00000000002461e0	add	x0, sp, #0xc0
00000000002461e4	sub	x1, x29, #0x80
00000000002461e8	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE26__swap_out_circular_bufferERNS_14__split_bufferIS6_RS7_EE
00000000002461ec	sub	x0, x29, #0x80
00000000002461f0	bl	__ZNSt3__114__split_bufferINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEERNS4_IS6_EEED2Ev
00000000002461f4	ldrsb	w8, [sp, #0xbf]
00000000002461f8	tbz	w8, #0x1f, 0x246204
00000000002461fc	ldr	x0, [sp, #0xa8]
0000000000246200	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000246204	add	x27, x27, #0x8
0000000000246208	b	0x246120
000000000024620c	ldr	x9, [x26, #0x8]
0000000000246210	cbz	x9, 0x246224
0000000000246214	mov	x8, x9
0000000000246218	ldr	x9, [x9]
000000000024621c	cbnz	x9, 0x246214
0000000000246220	b	0x246238
0000000000246224	ldr	x8, [x26, #0x10]
0000000000246228	ldr	x9, [x8]
000000000024622c	cmp	x9, x26
0000000000246230	mov	x26, x8
0000000000246234	b.ne	0x246224
0000000000246238	mov	x26, x8
000000000024623c	cmp	x8, x23
0000000000246240	b.ne	0x24611c
0000000000246244	ldr	x8, [sp, #0xe0]
0000000000246248	add	x19, x19, #0x18
000000000024624c	cmp	x19, x8
0000000000246250	b.ne	0x24610c
0000000000246254	ldp	x19, x8, [x29, #-0xc0]
0000000000246258	cmp	x19, x8
000000000024625c	b.eq	0x2463bc
0000000000246260	add	x9, sp, #0xc0
0000000000246264	add	x24, x9, #0x10
0000000000246268	mov	x21, #-0x5555555555555556
000000000024626c	movk	x21, #0xaaab
0000000000246270	mov	w22, #0x18
0000000000246274	mov	x23, x19
0000000000246278	ldr	x26, [x23], #0x8
000000000024627c	cmp	x26, x23
0000000000246280	b.eq	0x2463b0
0000000000246284	ldr	x27, [x26, #0x38]
0000000000246288	ldr	x8, [x26, #0x40]
000000000024628c	cmp	x27, x8
0000000000246290	b.eq	0x246374
0000000000246294	ldr	x0, [x27]
0000000000246298	add	x8, sp, #0xa8
000000000024629c	bl	__ZN13SNNamedObject22GetAlphabetizationNameEv
00000000002462a0	ldp	x9, x8, [sp, #0xc8]
00000000002462a4	cmp	x9, x8
00000000002462a8	b.hs	0x2462c8
00000000002462ac	ldur	q0, [sp, #0xa8]
00000000002462b0	ldr	x8, [sp, #0xb8]
00000000002462b4	str	x8, [x9, #0x10]
00000000002462b8	str	q0, [x9]
00000000002462bc	add	x8, x9, #0x18
00000000002462c0	str	x8, [sp, #0xc8]
00000000002462c4	b	0x24636c
00000000002462c8	ldr	x10, [sp, #0xc0]
00000000002462cc	sub	x9, x9, x10
00000000002462d0	asr	x9, x9, #3
00000000002462d4	mul	x28, x9, x21
00000000002462d8	add	x9, x28, #0x1
00000000002462dc	cmp	x9, x20
00000000002462e0	b.hi	0x2476dc
00000000002462e4	sub	x8, x8, x10
00000000002462e8	asr	x8, x8, #3
00000000002462ec	mul	x8, x8, x21
00000000002462f0	lsl	x10, x8, #1
00000000002462f4	cmp	x10, x9
00000000002462f8	csel	x9, x10, x9, hi
00000000002462fc	cmp	x8, x25
0000000000246300	csel	x1, x9, x20, lo
0000000000246304	stur	x24, [x29, #-0x60]
0000000000246308	cbz	x1, 0x246318
000000000024630c	mov	x0, x24
0000000000246310	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorINS_12basic_stringIcNS_11char_traitsIcEENS1_IcEEEEEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERSA_m
0000000000246314	b	0x24631c
0000000000246318	mov	x0, #0x0
000000000024631c	madd	x8, x28, x22, x0
0000000000246320	stp	x0, x8, [x29, #-0x80]
0000000000246324	madd	x9, x1, x22, x0
0000000000246328	stur	x9, [x29, #-0x68]
000000000024632c	ldur	q0, [sp, #0xa8]
0000000000246330	ldr	x9, [sp, #0xb8]
0000000000246334	str	x9, [x8, #0x10]
0000000000246338	str	q0, [x8], #0x18
000000000024633c	stp	xzr, xzr, [sp, #0xb0]
0000000000246340	str	xzr, [sp, #0xa8]
0000000000246344	stur	x8, [x29, #-0x70]
0000000000246348	add	x0, sp, #0xc0
000000000024634c	sub	x1, x29, #0x80
; ... (truncated 1375 instructions)
```

### `SNNamedObjectFinder::FindFunctionalGroup(std::__1::map<molecularBaseType, std::__1::vector<SNQueryMatch, std::__1::allocator<SNQueryMatch>>, std::__1::less<molecularBaseType>, std::__1::allocator<std::__1::pair<molecularBaseType const, std::__1::vector<SNQueryMatch, std::__1::allocator<SNQueryMatch>>>>>&, molecularBaseType&, std::__1::map<molecularBaseType, int, std::__1::less<molecularBaseType>, std::__1::allocator<std::__1::pair<molecularBaseType const, int>>>&)`

- **符号原名**：`__ZN19SNNamedObjectFinder19FindFunctionalGroupERNSt3__13mapI17molecularBaseTypeNS0_6vectorI12SNQueryMatchNS0_9allocatorIS4_EEEENS0_4lessIS2_EENS5_INS0_4pairIKS2_S7_EEEEEERS2_RNS1_IS2_iS9_NS5_INSA_ISB_iEEEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：1523 行

```asm
0000000000235f94	stp	x28, x27, [sp, #-0x60]!
0000000000235f98	stp	x26, x25, [sp, #0x10]
0000000000235f9c	stp	x24, x23, [sp, #0x20]
0000000000235fa0	stp	x22, x21, [sp, #0x30]
0000000000235fa4	stp	x20, x19, [sp, #0x40]
0000000000235fa8	stp	x29, x30, [sp, #0x50]
0000000000235fac	add	x29, sp, #0x50
0000000000235fb0	sub	sp, sp, #0x2e0
0000000000235fb4	str	x2, [sp, #0x60]
0000000000235fb8	mov	x24, x1
0000000000235fbc	mov	x21, x0
0000000000235fc0	ldr	x0, [x0, #0x2c0]
0000000000235fc4	ldr	x8, [x0]
0000000000235fc8	ldr	x8, [x8, #0x10]
0000000000235fcc	blr	x8
0000000000235fd0	str	w0, [sp, #0x44]
0000000000235fd4	ldr	x0, [x21, #0x2c0]
0000000000235fd8	ldr	x8, [x0]
0000000000235fdc	ldr	x8, [x8, #0x20]
0000000000235fe0	blr	x8
0000000000235fe4	mov	x23, x0
0000000000235fe8	add	x0, sp, #0x68
0000000000235fec	mov	w1, #-0x1
0000000000235ff0	bl	__ZN5ccSetC1Ei
0000000000235ff4	sub	x0, x29, #0xb0
0000000000235ff8	mov	w1, #-0x1
0000000000235ffc	bl	__ZN5ccSetC1Ei
0000000000236000	add	x3, sp, #0x68
0000000000236004	sub	x4, x29, #0xb0
0000000000236008	mov	x0, x21
000000000023600c	mov	x1, x23
0000000000236010	mov	x2, x24
0000000000236014	bl	__ZN19SNNamedObjectFinder25GetFunctionalGroupsByTypeERK10ccMoleculeRNSt3__13mapI17molecularBaseTypeNS3_6vectorI12SNQueryMatchNS3_9allocatorIS7_EEEENS3_4lessIS5_EENS8_INS3_4pairIKS5_SA_EEEEEERK5ccSetSL_
0000000000236018	sub	x0, x29, #0xb0
000000000023601c	bl	__ZN5ccSetD1Ev
0000000000236020	add	x19, sp, #0x68
0000000000236024	add	x0, sp, #0x68
0000000000236028	bl	__ZN5ccSetD1Ev
000000000023602c	ldr	x8, [x24, #0x10]
0000000000236030	cbz	x8, 0x236290
0000000000236034	mov	w8, #0x6d
0000000000236038	stur	w8, [x29, #-0xd0]
000000000023603c	sub	x8, x29, #0xd0
0000000000236040	add	x8, x8, #0x8
0000000000236044	str	x8, [sp, #0x58]
0000000000236048	stp	xzr, xzr, [x29, #-0xc0]
000000000023604c	stur	xzr, [x29, #-0xc8]
0000000000236050	stp	xzr, xzr, [sp, #0x70]
0000000000236054	str	xzr, [sp, #0x68]
0000000000236058	stur	x19, [x29, #-0xb0]
000000000023605c	sub	x0, x29, #0xb0
0000000000236060	bl	__ZNSt3__16vectorI12SNQueryMatchNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
0000000000236064	mov	x0, x21
0000000000236068	bl	__ZN19SNNamedObjectFinder20GetRequiredBaseAtomsEv
000000000023606c	ldr	w8, [x0, #0x50]
0000000000236070	cmn	w8, #0x1
0000000000236074	b.eq	0x236298
0000000000236078	ldr	x0, [x21, #0x2c0]
000000000023607c	ldr	x8, [x0]
0000000000236080	ldr	x8, [x8, #0x220]
0000000000236084	blr	x8
0000000000236088	mov	x1, x0
000000000023608c	add	x0, sp, #0x68
0000000000236090	bl	__ZN5ccSetC1ERKS_
0000000000236094	sub	x8, x29, #0xb0
0000000000236098	add	x8, x8, #0x8
000000000023609c	stp	xzr, xzr, [x29, #-0xa8]
00000000002360a0	stur	x8, [x29, #-0xb0]
00000000002360a4	mov	x19, x24
00000000002360a8	ldr	x20, [x19], #0x8
00000000002360ac	cmp	x20, x19
00000000002360b0	b.eq	0x236278
00000000002360b4	adrp	x22, 1902 ; 0x9a4000
00000000002360b8	ldr	x22, [x22, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000002360bc	bl	__ZN10StructName8InstanceEv
00000000002360c0	mov	x25, x20
00000000002360c4	ldr	w1, [x25, #0x20]!
00000000002360c8	bl	__ZN10StructName22GetFunctionalGroupImplE17molecularBaseType
00000000002360cc	ldr	x8, [x0]
00000000002360d0	ldr	x8, [x8, #0x58]
00000000002360d4	blr	x8
00000000002360d8	ldp	x8, x9, [x20, #0x28]
00000000002360dc	cmp	x8, x9
00000000002360e0	b.eq	0x236170
00000000002360e4	mov	x26, x0
00000000002360e8	add	x27, x8, #0x10
00000000002360ec	add	x1, sp, #0x68
00000000002360f0	mov	x0, x27
00000000002360f4	bl	__ZNK5ccSet8ContainsERKS_
00000000002360f8	cbz	w0, 0x236128
00000000002360fc	str	x25, [sp, #0x1f0]
0000000000236100	sub	x0, x29, #0xb0
0000000000236104	add	x3, sp, #0x1f0
0000000000236108	add	x4, sp, #0x198
000000000023610c	mov	x1, x25
0000000000236110	mov	x2, x22
0000000000236114	bl	__ZNSt3__16__treeINS_12__value_typeI17molecularBaseTypeNS_6vectorI12SNQueryMatchNS_9allocatorIS4_EEEEEENS_19__map_value_compareIS2_S8_NS_4lessIS2_EELb1EEENS5_IS8_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSJ_IJEEEEEENS_4pairINS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
0000000000236118	sub	x1, x27, #0x10
000000000023611c	add	x0, x0, #0x28
0000000000236120	bl	__ZNSt3__16vectorI12SNQueryMatchNS_9allocatorIS1_EEE9push_backB8ue170006ERKS1_
0000000000236124	b	0x23615c
0000000000236128	cbz	w26, 0x23615c
000000000023612c	ldur	w1, [x27, #-0x4]
0000000000236130	add	x0, sp, #0x68
0000000000236134	bl	__ZNK5ccSet5IsMemEi
0000000000236138	cbz	w0, 0x23615c
000000000023613c	str	x25, [sp, #0x1f0]
0000000000236140	sub	x0, x29, #0xb0
0000000000236144	add	x3, sp, #0x1f0
0000000000236148	add	x4, sp, #0x198
000000000023614c	mov	x1, x25
0000000000236150	mov	x2, x22
0000000000236154	bl	__ZNSt3__16__treeINS_12__value_typeI17molecularBaseTypeNS_6vectorI12SNQueryMatchNS_9allocatorIS4_EEEEEENS_19__map_value_compareIS2_S8_NS_4lessIS2_EELb1EEENS5_IS8_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSJ_IJEEEEEENS_4pairINS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
0000000000236158	b	0x236118
000000000023615c	ldr	x8, [x20, #0x30]
0000000000236160	add	x9, x27, #0x170
0000000000236164	add	x27, x27, #0x180
0000000000236168	cmp	x9, x8
000000000023616c	b.ne	0x2360ec
0000000000236170	ldr	x9, [x20, #0x8]
0000000000236174	cbz	x9, 0x236188
0000000000236178	mov	x8, x9
000000000023617c	ldr	x9, [x9]
0000000000236180	cbnz	x9, 0x236178
0000000000236184	b	0x23619c
0000000000236188	ldr	x8, [x20, #0x10]
000000000023618c	ldr	x9, [x8]
0000000000236190	cmp	x9, x20
0000000000236194	mov	x20, x8
0000000000236198	b.ne	0x236188
000000000023619c	mov	x20, x8
00000000002361a0	cmp	x8, x19
00000000002361a4	b.ne	0x2360bc
00000000002361a8	ldur	x8, [x29, #-0xa0]
00000000002361ac	cbz	x8, 0x236278
00000000002361b0	ldur	x8, [x29, #-0xb0]
00000000002361b4	ldr	w9, [x8, #0x20]
00000000002361b8	stur	w9, [x29, #-0xd0]
00000000002361bc	add	x9, x8, #0x28
00000000002361c0	ldr	x0, [sp, #0x58]
00000000002361c4	cmp	x0, x9
00000000002361c8	b.eq	0x2361e8
00000000002361cc	ldp	x1, x2, [x8, #0x28]
00000000002361d0	sub	x8, x2, x1
00000000002361d4	asr	x8, x8, #7
00000000002361d8	mov	x9, #-0x5555555555555556
00000000002361dc	movk	x9, #0xaaab
00000000002361e0	mul	x3, x8, x9
00000000002361e4	bl	__ZNSt3__16vectorI12SNQueryMatchNS_9allocatorIS1_EEE18__assign_with_sizeB8ue170006IPS1_S6_EEvT_T0_l
00000000002361e8	ldp	x9, x8, [x29, #-0xc8]
00000000002361ec	sub	x8, x8, x9
00000000002361f0	asr	x8, x8, #7
00000000002361f4	mov	x9, #-0x5555555555555556
00000000002361f8	movk	x9, #0xaaab
00000000002361fc	mul	x8, x8, x9
0000000000236200	cmp	x8, #0x2
0000000000236204	b.lo	0x236278
0000000000236208	bl	__ZN10StructName8InstanceEv
000000000023620c	ldur	w1, [x29, #-0xd0]
0000000000236210	bl	__ZN10StructName22GetFunctionalGroupImplE17molecularBaseType
0000000000236214	ldr	x8, [x0]
0000000000236218	ldr	x9, [x8, #0x120]
000000000023621c	add	x8, sp, #0x1f0
0000000000236220	mov	x1, x23
0000000000236224	ldr	x19, [sp, #0x58]
0000000000236228	mov	x2, x19
000000000023622c	blr	x9
0000000000236230	ldr	x8, [sp, #0x1f0]
0000000000236234	cmp	x19, x8
0000000000236238	b.eq	0x236268
000000000023623c	ldr	x9, [sp, #0x1f8]
0000000000236240	cmp	x8, x9
0000000000236244	b.eq	0x236268
0000000000236248	ldp	x1, x2, [x8]
000000000023624c	sub	x8, x2, x1
0000000000236250	asr	x8, x8, #7
0000000000236254	mov	x9, #-0x5555555555555556
0000000000236258	movk	x9, #0xaaab
000000000023625c	mul	x3, x8, x9
0000000000236260	ldr	x0, [sp, #0x58]
0000000000236264	bl	__ZNSt3__16vectorI12SNQueryMatchNS_9allocatorIS1_EEE18__assign_with_sizeB8ue170006IPS1_S6_EEvT_T0_l
0000000000236268	add	x8, sp, #0x1f0
000000000023626c	str	x8, [sp, #0x198]
0000000000236270	add	x0, sp, #0x198
0000000000236274	bl	__ZNSt3__16vectorINS0_I12SNQueryMatchNS_9allocatorIS1_EEEENS2_IS4_EEE16__destroy_vectorclB8ue170006Ev
0000000000236278	ldur	x1, [x29, #-0xa8]
000000000023627c	sub	x0, x29, #0xb0
0000000000236280	bl	__ZNSt3__16__treeINS_12__value_typeI17molecularBaseTypeNS_6vectorI12SNQueryMatchNS_9allocatorIS4_EEEEEENS_19__map_value_compareIS2_S8_NS_4lessIS2_EELb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
0000000000236284	add	x0, sp, #0x68
0000000000236288	bl	__ZN5ccSetD1Ev
000000000023628c	b	0x23667c
0000000000236290	mov	w21, #0x0
0000000000236294	b	0x2373b0
0000000000236298	mov	w22, #0x0
000000000023629c	add	x25, x21, #0x1f8
00000000002362a0	mov	w26, #0x1
00000000002362a4	ldr	x8, [x23]
00000000002362a8	ldr	x8, [x8, #0x130]
00000000002362ac	mov	x0, x23
00000000002362b0	blr	x8
00000000002362b4	cmp	w22, w0
00000000002362b8	b.ge	0x2365ac
00000000002362bc	ldr	x8, [x23]
00000000002362c0	ldr	x8, [x8, #0x198]
00000000002362c4	mov	x0, x23
00000000002362c8	mov	x1, x22
00000000002362cc	blr	x8
00000000002362d0	ldr	w8, [x0, #0x30]
00000000002362d4	cbz	w8, 0x2363ac
00000000002362d8	mov	x0, x25
00000000002362dc	mov	x1, x22
00000000002362e0	bl	__ZNK5ccSet5IsMemEi
00000000002362e4	tbnz	w0, #0x0, 0x2363ac
00000000002362e8	mov	x0, x23
00000000002362ec	mov	x1, x22
00000000002362f0	mov	x2, #0x0
00000000002362f4	bl	__Z15IsNitrogenOxideRK10ccMoleculeiPi
00000000002362f8	tbnz	w0, #0x0, 0x2363ac
00000000002362fc	ldr	x8, [x23]
0000000000236300	ldr	x8, [x8, #0x198]
0000000000236304	mov	x0, x23
0000000000236308	mov	x1, x22
000000000023630c	blr	x8
0000000000236310	ldr	w8, [x0, #0x30]
0000000000236314	cmn	w8, #0x1
0000000000236318	b.ne	0x2363b8
000000000023631c	ldr	x8, [x23]
0000000000236320	ldr	x8, [x8, #0x130]
0000000000236324	mov	x0, x23
0000000000236328	blr	x8
000000000023632c	cmp	w0, #0x2
0000000000236330	b.ne	0x2363b8
0000000000236334	ldr	x8, [x23]
0000000000236338	ldr	x8, [x8, #0x138]
000000000023633c	mov	x0, x23
0000000000236340	blr	x8
0000000000236344	cmp	w0, #0x1
0000000000236348	b.ne	0x2363b8
000000000023634c	ldr	x8, [x23]
0000000000236350	ldr	x8, [x8, #0x198]
0000000000236354	mov	x0, x23
0000000000236358	mov	x1, x22
000000000023635c	blr	x8
0000000000236360	ldr	w8, [x0, #0x14]
0000000000236364	cmp	w8, #0x6
0000000000236368	b.ne	0x2363b8
000000000023636c	ldr	x8, [x23]
0000000000236370	ldr	x8, [x8, #0x198]
0000000000236374	mov	x0, x23
0000000000236378	mov	x1, x26
; ... (truncated 1273 instructions)
```

### `SNNamedObjectFinder::GetNitrogenMatches(ccMolecule const&, std::__1::map<molecularBaseType, std::__1::vector<SNQueryMatch, std::__1::allocator<SNQueryMatch>>, std::__1::less<molecularBaseType>, std::__1::allocator<std::__1::pair<molecularBaseType const, std::__1::vector<SNQueryMatch, std::__1::allocator<SNQueryMatch>>>>>&)`

- **符号原名**：`__ZN19SNNamedObjectFinder18GetNitrogenMatchesERK10ccMoleculeRNSt3__13mapI17molecularBaseTypeNS3_6vectorI12SNQueryMatchNS3_9allocatorIS7_EEEENS3_4lessIS5_EENS8_INS3_4pairIKS5_SA_EEEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：1522 行

```asm
000000000023e248	stp	x28, x27, [sp, #-0x60]!
000000000023e24c	stp	x26, x25, [sp, #0x10]
000000000023e250	stp	x24, x23, [sp, #0x20]
000000000023e254	stp	x22, x21, [sp, #0x30]
000000000023e258	stp	x20, x19, [sp, #0x40]
000000000023e25c	stp	x29, x30, [sp, #0x50]
000000000023e260	add	x29, sp, #0x50
000000000023e264	sub	sp, sp, #0x3f0
000000000023e268	str	x2, [sp, #0x20]
000000000023e26c	mov	x21, x1
000000000023e270	mov	x22, x0
000000000023e274	stp	xzr, xzr, [x29, #-0x78]
000000000023e278	stur	xzr, [x29, #-0x68]
000000000023e27c	sub	x0, x29, #0xd0
000000000023e280	mov	w1, #-0x1
000000000023e284	bl	__ZN5ccSetC1Ei
000000000023e288	stp	xzr, xzr, [x29, #-0x100]
000000000023e28c	sub	x20, x29, #0x100
000000000023e290	add	x8, x20, #0x20
000000000023e294	stp	xzr, xzr, [x29, #-0xe0]
000000000023e298	stp	xzr, x8, [x29, #-0xf0]
000000000023e29c	ldr	x0, [x22, #0x2c0]
000000000023e2a0	ldr	x8, [x0]
000000000023e2a4	ldr	x8, [x8, #0x10]
000000000023e2a8	blr	x8
000000000023e2ac	cbz	w0, 0x23e2d0
000000000023e2b0	ldr	x0, [x22, #0x2c0]
000000000023e2b4	ldr	x8, [x0]
000000000023e2b8	ldr	x8, [x8, #0x220]
000000000023e2bc	blr	x8
000000000023e2c0	mov	x1, x0
000000000023e2c4	add	x0, sp, #0x2e8
000000000023e2c8	bl	__ZN5ccSetC1ERKS_
000000000023e2cc	b	0x23e2dc
000000000023e2d0	add	x0, sp, #0x2e8
000000000023e2d4	mov	w1, #-0x1
000000000023e2d8	bl	__ZN5ccSetC1Ei
000000000023e2dc	mov	w19, #0x0
000000000023e2e0	add	x9, x20, #0x18
000000000023e2e4	add	x23, x22, #0x1f8
000000000023e2e8	ldr	x8, [sp, #0x20]
000000000023e2ec	add	x8, x8, #0x8
000000000023e2f0	stp	x9, x8, [sp, #0x8]
000000000023e2f4	str	w19, [sp, #0x2e4]
000000000023e2f8	ldr	x8, [x21]
000000000023e2fc	ldr	x8, [x8, #0x130]
000000000023e300	mov	x0, x21
000000000023e304	blr	x8
000000000023e308	cmp	w19, w0
000000000023e30c	b.ge	0x23f634
000000000023e310	ldr	w1, [sp, #0x2e4]
000000000023e314	ldr	x8, [x21]
000000000023e318	ldr	x8, [x8, #0x198]
000000000023e31c	mov	x0, x21
000000000023e320	blr	x8
000000000023e324	ldr	w8, [x0, #0x14]
000000000023e328	cmp	w8, #0x7
000000000023e32c	b.ne	0x23f588
000000000023e330	add	x1, sp, #0x2e4
000000000023e334	mov	x0, x21
000000000023e338	bl	__Z14ccIsAtomInRingRK10ccMoleculeRKi
000000000023e33c	tbnz	w0, #0x0, 0x23f588
000000000023e340	ldr	w1, [sp, #0x2e4]
000000000023e344	mov	x0, x23
000000000023e348	bl	__ZNK5ccSet5IsMemEi
000000000023e34c	tbnz	w0, #0x0, 0x23f588
000000000023e350	ldr	w1, [sp, #0x2e4]
000000000023e354	add	x0, sp, #0x2e8
000000000023e358	bl	__ZNK5ccSet5IsMemEi
000000000023e35c	cbz	w0, 0x23e37c
000000000023e360	ldr	x0, [x22, #0x2c0]
000000000023e364	ldr	w1, [sp, #0x2e4]
000000000023e368	ldr	x8, [x0]
000000000023e36c	ldr	x8, [x8, #0x188]
000000000023e370	blr	x8
000000000023e374	mov	x27, x0
000000000023e378	b	0x23e380
000000000023e37c	mov	w27, #0x0
000000000023e380	ldr	w8, [sp, #0x338]
000000000023e384	cmn	w8, #0x1
000000000023e388	b.eq	0x23e39c
000000000023e38c	ldr	w1, [sp, #0x2e4]
000000000023e390	add	x0, sp, #0x2e8
000000000023e394	bl	__ZNK5ccSet5IsMemEi
000000000023e398	tbz	w0, #0x0, 0x23e5fc
000000000023e39c	add	x1, sp, #0x2e4
000000000023e3a0	mov	x0, x21
000000000023e3a4	bl	__Z7ccNatchRK10ccMoleculeRKi
000000000023e3a8	mov	x26, x0
000000000023e3ac	ldr	w1, [sp, #0x2e4]
000000000023e3b0	ldr	x8, [x21]
000000000023e3b4	ldr	x8, [x8, #0x198]
000000000023e3b8	mov	x0, x21
000000000023e3bc	blr	x8
000000000023e3c0	ldr	w24, [x0, #0x30]
000000000023e3c4	mov	x0, x21
000000000023e3c8	bl	__ZNK10ccMolecule14GetValenceInfoEv
000000000023e3cc	ldr	x0, [x22, #0x2c0]
000000000023e3d0	ldr	x8, [x0]
000000000023e3d4	ldr	x8, [x8, #0x1f8]
000000000023e3d8	blr	x8
000000000023e3dc	mov	x25, x0
000000000023e3e0	ldr	x0, [x22, #0x2c0]
000000000023e3e4	ldr	x8, [x0]
000000000023e3e8	ldr	x8, [x8, #0x178]
000000000023e3ec	add	x1, sp, #0x2e4
000000000023e3f0	blr	x8
000000000023e3f4	str	w0, [sp, #0xf8]
000000000023e3f8	add	x1, sp, #0xf8
000000000023e3fc	mov	x0, x25
000000000023e400	bl	__Z9ccValenceRK10ccMoleculeRKi
000000000023e404	mov	x20, x0
000000000023e408	mov	w8, #0x7
000000000023e40c	str	w8, [sp, #0x288]
000000000023e410	add	x0, sp, #0x288
000000000023e414	bl	__Z34GetHeteroatomStandardBondingNumberRKi
000000000023e418	cmp	w20, w0
000000000023e41c	b.eq	0x23e464
000000000023e420	ldr	x0, [x22, #0x2c0]
000000000023e424	ldr	x8, [x0]
000000000023e428	ldr	x8, [x8, #0x1f8]
000000000023e42c	blr	x8
000000000023e430	mov	x25, x0
000000000023e434	ldr	x0, [x22, #0x2c0]
000000000023e438	ldr	x8, [x0]
000000000023e43c	ldr	x8, [x8, #0x178]
000000000023e440	add	x1, sp, #0x2e4
000000000023e444	blr	x8
000000000023e448	mov	x1, x0
000000000023e44c	ldr	x8, [x25]
000000000023e450	ldr	x8, [x8, #0x198]
000000000023e454	mov	x0, x25
000000000023e458	blr	x8
000000000023e45c	ldr	w8, [x0, #0x30]
000000000023e460	cbz	w8, 0x23f588
000000000023e464	add	x0, sp, #0x288
000000000023e468	mov	w1, #-0x1
000000000023e46c	bl	__ZN5ccSetC1Ei
000000000023e470	ldr	w1, [sp, #0x2e4]
000000000023e474	add	x0, sp, #0x288
000000000023e478	mov	w2, #0x1
000000000023e47c	bl	__ZN5ccSet6SetMemEib
000000000023e480	mov	w8, #0x6d
000000000023e484	str	w8, [sp, #0x280]
000000000023e488	str	wzr, [sp, #0x284]
000000000023e48c	cmp	w26, #0x1
000000000023e490	b.lt	0x23e51c
000000000023e494	mov	w19, #0x0
000000000023e498	add	x1, sp, #0x2e4
000000000023e49c	add	x2, sp, #0x284
000000000023e4a0	mov	x0, x21
000000000023e4a4	bl	__Z7ccAatchRK10ccMoleculeRKiS3_
000000000023e4a8	str	w0, [sp, #0x38]
000000000023e4ac	add	x1, sp, #0x38
000000000023e4b0	mov	x0, x21
000000000023e4b4	bl	__Z14ccIsAtomInRingRK10ccMoleculeRKi
000000000023e4b8	tbnz	w0, #0x0, 0x23e500
000000000023e4bc	ldr	w1, [sp, #0x38]
000000000023e4c0	ldr	x8, [x21]
000000000023e4c4	ldr	x8, [x8, #0x198]
000000000023e4c8	mov	x0, x21
000000000023e4cc	blr	x8
000000000023e4d0	ldr	w8, [x0, #0x14]
000000000023e4d4	cmp	w8, #0x7
000000000023e4d8	b.ne	0x23e500
000000000023e4dc	ldr	w1, [sp, #0x38]
000000000023e4e0	mov	x0, x23
000000000023e4e4	bl	__ZNK5ccSet5IsMemEi
000000000023e4e8	cmp	w24, #0x1
000000000023e4ec	cset	w8, ne
000000000023e4f0	orr	w8, w0, w8
000000000023e4f4	tbz	w8, #0x0, 0x23ea8c
000000000023e4f8	eor	w8, w0, #0x1
000000000023e4fc	orr	w19, w8, w19
000000000023e500	ldr	w8, [sp, #0x284]
000000000023e504	add	w8, w8, #0x1
000000000023e508	str	w8, [sp, #0x284]
000000000023e50c	tbnz	w19, #0x0, 0x23e518
000000000023e510	cmp	w8, w26
000000000023e514	b.lt	0x23e498
000000000023e518	tbnz	w19, #0x0, 0x23f580
000000000023e51c	mov	w8, #-0x1
000000000023e520	str	w8, [sp, #0x27c]
000000000023e524	ldr	w1, [sp, #0x2e4]
000000000023e528	add	x2, sp, #0x27c
000000000023e52c	mov	x0, x21
000000000023e530	bl	__Z15IsNitrogenOxideRK10ccMoleculeiPi
000000000023e534	ldr	w8, [sp, #0x338]
000000000023e538	cbz	w0, 0x23e67c
000000000023e53c	cmn	w8, #0x1
000000000023e540	b.ne	0x23f580
000000000023e544	ldr	w1, [sp, #0x27c]
000000000023e548	add	x0, sp, #0x288
000000000023e54c	mov	w2, #0x1
000000000023e550	bl	__ZN5ccSet6SetMemEib
000000000023e554	add	x8, sp, #0xf8
000000000023e558	add	x1, sp, #0x2e4
000000000023e55c	mov	x0, x21
000000000023e560	bl	__Z10ccAlpha_ABRK10ccMoleculeRKi
000000000023e564	add	x8, sp, #0x98
000000000023e568	add	x1, sp, #0x2e4
000000000023e56c	mov	x0, x21
000000000023e570	bl	__Z10ccAlpha_ABRK10ccMoleculeRKi
000000000023e574	add	x0, sp, #0xf8
000000000023e578	mov	w1, #-0x1
000000000023e57c	bl	__ZNK5ccSet7NextMemEi
000000000023e580	str	w0, [sp, #0x284]
000000000023e584	add	x0, sp, #0x98
000000000023e588	bl	__ZN5ccSetD1Ev
000000000023e58c	add	x0, sp, #0xf8
000000000023e590	bl	__ZN5ccSetD1Ev
000000000023e594	ldr	w1, [sp, #0x284]
000000000023e598	cmn	w1, #0x1
000000000023e59c	b.eq	0x23f280
000000000023e5a0	ldr	x8, [x21]
000000000023e5a4	ldr	x8, [x8, #0x1a8]
000000000023e5a8	mov	x0, x21
000000000023e5ac	blr	x8
000000000023e5b0	ldr	w19, [x0, #0x1c]
000000000023e5b4	cmp	w19, #0x2
000000000023e5b8	b.eq	0x23e5f0
000000000023e5bc	add	x8, sp, #0xf8
000000000023e5c0	add	x1, sp, #0x2e4
000000000023e5c4	mov	x0, x21
000000000023e5c8	bl	__Z10ccAlpha_ABRK10ccMoleculeRKi
000000000023e5cc	ldr	w1, [sp, #0x284]
000000000023e5d0	add	x0, sp, #0xf8
000000000023e5d4	bl	__ZNK5ccSet7NextMemEi
000000000023e5d8	str	w0, [sp, #0x284]
000000000023e5dc	add	x0, sp, #0xf8
000000000023e5e0	bl	__ZN5ccSetD1Ev
000000000023e5e4	ldr	w1, [sp, #0x284]
000000000023e5e8	cmn	w1, #0x1
000000000023e5ec	b.ne	0x23e5a0
000000000023e5f0	cmp	w19, #0x2
000000000023e5f4	cset	w8, ne
000000000023e5f8	b	0x23f284
000000000023e5fc	add	x1, sp, #0x2e4
000000000023e600	mov	x0, x21
000000000023e604	bl	__Z7ccNatchRK10ccMoleculeRKi
000000000023e608	cmp	w0, #0x1
000000000023e60c	b.ne	0x23f588
000000000023e610	str	wzr, [sp, #0x288]
000000000023e614	add	x1, sp, #0x2e4
000000000023e618	add	x2, sp, #0x288
000000000023e61c	mov	x0, x21
000000000023e620	bl	__Z7ccBatchRK10ccMoleculeRKiS3_
000000000023e624	mov	x1, x0
000000000023e628	ldr	x8, [x21]
000000000023e62c	ldr	x8, [x8, #0x1a8]
; ... (truncated 1272 instructions)
```

### `SNNamedObjectFinder::ApplyPriorityRules(std::__1::list<SNParentHydride*, std::__1::allocator<SNParentHydride*>>*)`

- **符号原名**：`__ZN19SNNamedObjectFinder18ApplyPriorityRulesEPNSt3__14listIP15SNParentHydrideNS0_9allocatorIS3_EEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：1469 行

```asm
000000000023388c	stp	x28, x27, [sp, #-0x60]!
0000000000233890	stp	x26, x25, [sp, #0x10]
0000000000233894	stp	x24, x23, [sp, #0x20]
0000000000233898	stp	x22, x21, [sp, #0x30]
000000000023389c	stp	x20, x19, [sp, #0x40]
00000000002338a0	stp	x29, x30, [sp, #0x50]
00000000002338a4	add	x29, sp, #0x50
00000000002338a8	sub	sp, sp, #0x2c0
00000000002338ac	ldr	x8, [x1, #0x10]
00000000002338b0	cbz	x8, 0x234d1c
00000000002338b4	mov	x19, x1
00000000002338b8	mov	x26, x0
00000000002338bc	ldr	x0, [x0, #0x2c0]
00000000002338c0	ldr	x8, [x0]
00000000002338c4	ldr	x8, [x8, #0x20]
00000000002338c8	blr	x8
00000000002338cc	mov	x23, x0
00000000002338d0	mov	x27, x19
00000000002338d4	ldr	x8, [x27, #0x8]!
00000000002338d8	ldr	x0, [x8, #0x10]
00000000002338dc	ldr	x8, [x0]
00000000002338e0	ldr	x8, [x8, #0x30]
00000000002338e4	blr	x8
00000000002338e8	mov	x28, x0
00000000002338ec	str	x26, [sp, #0x10]
00000000002338f0	cbz	w0, 0x233970
00000000002338f4	ldr	x8, [x27]
00000000002338f8	ldr	x0, [x8, #0x10]
00000000002338fc	ldr	x8, [x0]
0000000000233900	ldr	x8, [x8, #0xc8]
0000000000233904	blr	x8
0000000000233908	mov	x21, x0
000000000023390c	mov	x0, x23
0000000000233910	mov	w1, #0x0
0000000000233914	bl	__ZNK10ccMolecule11GetRingInfoEN10ccRingInfo14PerceptionTypeE
0000000000233918	add	x0, x0, #0x318
000000000023391c	ldr	x8, [x27]
0000000000233920	ldr	x8, [x8, #0x10]
0000000000233924	add	x1, x8, #0x308
0000000000233928	sub	x8, x29, #0xb0
000000000023392c	bl	__ZNK5ccSetanERKS_
0000000000233930	ldur	w20, [x29, #-0x60]
0000000000233934	cmn	w20, #0x1
0000000000233938	cset	w22, ne
000000000023393c	sub	x0, x29, #0xb0
0000000000233940	bl	__ZN5ccSetD1Ev
0000000000233944	str	w21, [sp, #0x8]
0000000000233948	cbz	w21, 0x233b38
000000000023394c	add	x8, sp, #0x120
0000000000233950	stp	xzr, xzr, [sp, #0x128]
0000000000233954	add	x21, x8, #0x8
0000000000233958	str	x21, [sp, #0x120]
000000000023395c	cmn	w20, #0x1
0000000000233960	b.eq	0x23399c
0000000000233964	mov	x1, #0x0
0000000000233968	mov	w21, #0x1
000000000023396c	b	0x233b2c
0000000000233970	mov	x0, x26
0000000000233974	mov	x1, x19
0000000000233978	bl	__ZN19SNNamedObjectFinder27MaximizeNumberOfHeteroAtomsEPNSt3__14listIP15SNParentHydrideNS0_9allocatorIS3_EEEE
000000000023397c	mov	x0, x26
0000000000233980	mov	x1, x19
0000000000233984	bl	__ZN19SNNamedObjectFinder29MaximizeNumberOfSkeletalAtomsEPNSt3__14listIP15SNParentHydrideNS0_9allocatorIS3_EEEE
0000000000233988	mov	x0, x26
000000000023398c	mov	x1, x19
0000000000233990	bl	__ZN19SNNamedObjectFinder40MaximizeNumberOfSeniorAcyclicHeteroatomsEPNSt3__14listIP15SNParentHydrideNS0_9allocatorIS3_EEEE
0000000000233994	mov	w20, #0x0
0000000000233998	b	0x2342bc
000000000023399c	str	w28, [sp, #0x4]
00000000002339a0	ldr	x8, [x27]
00000000002339a4	ldr	x8, [x8, #0x10]
00000000002339a8	add	x0, x8, #0x308
00000000002339ac	mov	w1, #-0x1
00000000002339b0	bl	__ZNK5ccSet7NextMemEi
00000000002339b4	mov	x24, x0
00000000002339b8	mov	w26, #0x0
00000000002339bc	mov	w28, #0x0
00000000002339c0	adrp	x25, 1905 ; 0x9a4000
00000000002339c4	ldr	x25, [x25, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000002339c8	cmn	w24, #0x1
00000000002339cc	b.eq	0x233b1c
00000000002339d0	mov	x0, x23
00000000002339d4	mov	w1, #0x0
00000000002339d8	bl	__ZNK10ccMolecule11GetRingInfoEN10ccRingInfo14PerceptionTypeE
00000000002339dc	mov	x1, x24
00000000002339e0	bl	__ZNK10ccRingInfo14GetAtomsRBlockEi
00000000002339e4	str	w0, [sp, #0xc8]
00000000002339e8	ldr	x11, [sp, #0x128]
00000000002339ec	cbz	x11, 0x233a34
00000000002339f0	mov	x12, x21
00000000002339f4	mov	x8, x11
00000000002339f8	mov	x9, x12
00000000002339fc	ldr	w10, [x11, #0x1c]
0000000000233a00	add	x11, x11, #0x8
0000000000233a04	cmp	w10, w0
0000000000233a08	csel	x11, x11, x8, lt
0000000000233a0c	csel	x12, x12, x8, lt
0000000000233a10	ldr	x11, [x11]
0000000000233a14	cbnz	x11, 0x2339f4
0000000000233a18	cmp	x12, x21
0000000000233a1c	b.eq	0x233a34
0000000000233a20	cmp	w10, w0
0000000000233a24	csel	x8, x9, x8, lt
0000000000233a28	ldr	w8, [x8, #0x1c]
0000000000233a2c	cmp	w0, w8
0000000000233a30	b.ge	0x233ad0
0000000000233a34	mov	x0, x23
0000000000233a38	mov	w1, #0x0
0000000000233a3c	bl	__ZNK10ccMolecule11GetRingInfoEN10ccRingInfo14PerceptionTypeE
0000000000233a40	ldr	w1, [sp, #0xc8]
0000000000233a44	sub	x8, x29, #0xb0
0000000000233a48	bl	__ZNK10ccRingInfo15GetRBlocksAtomsEi
0000000000233a4c	ldr	x8, [x27]
0000000000233a50	ldr	x8, [x8, #0x10]
0000000000233a54	add	x1, x8, #0x3b8
0000000000233a58	add	x0, sp, #0x208
0000000000233a5c	bl	__ZN5ccSetC1ERKS_
0000000000233a60	tbnz	w28, #0x0, 0x233a88
0000000000233a64	add	x8, sp, #0x1b0
0000000000233a68	add	x0, sp, #0x208
0000000000233a6c	sub	x1, x29, #0xb0
0000000000233a70	bl	__ZNK5ccSetanERKS_
0000000000233a74	ldr	w20, [sp, #0x200]
0000000000233a78	add	x0, sp, #0x1b0
0000000000233a7c	bl	__ZN5ccSetD1Ev
0000000000233a80	cmn	w20, #0x1
0000000000233a84	b.eq	0x233aec
0000000000233a88	ldur	w0, [x29, #-0x5c]
0000000000233a8c	tbz	w0, #0x1f, 0x233a9c
0000000000233a90	sub	x0, x29, #0xb0
0000000000233a94	bl	__ZNK5ccSet14CountTotalBitsEv
0000000000233a98	stur	w0, [x29, #-0x5c]
0000000000233a9c	mov	w22, #0x0
0000000000233aa0	cmp	w0, #0xa
0000000000233aa4	cset	w26, gt
0000000000233aa8	mov	w28, #0x1
0000000000233aac	add	x0, sp, #0x208
0000000000233ab0	bl	__ZN5ccSetD1Ev
0000000000233ab4	sub	x0, x29, #0xb0
0000000000233ab8	bl	__ZN5ccSetD1Ev
0000000000233abc	tbz	w28, #0x0, 0x233acc
0000000000233ac0	mov	w28, #0x1
0000000000233ac4	cbnz	w22, 0x233ad0
0000000000233ac8	b	0x233b1c
0000000000233acc	mov	w28, #0x0
0000000000233ad0	ldr	x8, [x27]
0000000000233ad4	ldr	x8, [x8, #0x10]
0000000000233ad8	add	x0, x8, #0x308
0000000000233adc	mov	x1, x24
0000000000233ae0	bl	__ZNK5ccSet7NextMemEi
0000000000233ae4	mov	x24, x0
0000000000233ae8	b	0x2339c8
0000000000233aec	add	x8, sp, #0xc8
0000000000233af0	str	x8, [sp, #0x1b0]
0000000000233af4	add	x0, sp, #0x120
0000000000233af8	add	x1, sp, #0xc8
0000000000233afc	add	x3, sp, #0x1b0
0000000000233b00	add	x4, sp, #0x70
0000000000233b04	mov	x2, x25
0000000000233b08	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
0000000000233b0c	mov	w28, #0x0
0000000000233b10	mov	w22, #0x1
0000000000233b14	str	w22, [x0, #0x20]
0000000000233b18	b	0x233aac
0000000000233b1c	and	w21, w28, w26
0000000000233b20	ldr	x1, [sp, #0x128]
0000000000233b24	ldr	x26, [sp, #0x10]
0000000000233b28	ldr	w28, [sp, #0x4]
0000000000233b2c	add	x0, sp, #0x120
0000000000233b30	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000233b34	mov	x22, x21
0000000000233b38	ldr	x0, [x26, #0x2c0]
0000000000233b3c	ldr	x8, [x0]
0000000000233b40	ldr	x8, [x8, #0xc8]
0000000000233b44	blr	x8
0000000000233b48	cbz	w0, 0x233b60
0000000000233b4c	ldr	x0, [x26, #0x2c0]
0000000000233b50	ldr	x8, [x0]
0000000000233b54	ldr	x8, [x8, #0x10]
0000000000233b58	blr	x8
0000000000233b5c	tbz	w0, #0x0, 0x233b68
0000000000233b60	mov	w20, #0x0
0000000000233b64	b	0x233b84
0000000000233b68	ldr	x0, [x26, #0x2c0]
0000000000233b6c	ldr	x8, [x0]
0000000000233b70	ldr	x8, [x8, #0x210]
0000000000233b74	blr	x8
0000000000233b78	ldr	w8, [x0, #0x50]
0000000000233b7c	cmn	w8, #0x1
0000000000233b80	cset	w20, ne
0000000000233b84	stp	w20, w22, [sp]
0000000000233b88	tbnz	w21, #0x0, 0x233bc8
0000000000233b8c	cbz	w20, 0x233ba8
0000000000233b90	ldr	x8, [x27]
0000000000233b94	ldr	x0, [x8, #0x10]
0000000000233b98	ldr	x8, [x0]
0000000000233b9c	ldr	x8, [x8, #0x40]
0000000000233ba0	blr	x8
0000000000233ba4	tbnz	w0, #0x0, 0x233bcc
0000000000233ba8	mov	x0, x26
0000000000233bac	mov	x1, x19
0000000000233bb0	bl	__ZN19SNNamedObjectFinder29GetAllHeteroAtomLowestLocantsEPNSt3__14listIP15SNParentHydrideNS0_9allocatorIS3_EEEE
0000000000233bb4	bl	__Z32GetHeterocycleHeteroatomPriorityv
0000000000233bb8	mov	x2, x0
0000000000233bbc	mov	x0, x26
0000000000233bc0	mov	x1, x19
0000000000233bc4	bl	__ZN19SNNamedObjectFinder37GetPrioritizedHeteroAtomLowestLocantsEPNSt3__14listIP15SNParentHydrideNS0_9allocatorIS3_EEEERKNS0_3mapIiiNS0_4lessIiEENS4_INS0_4pairIKiiEEEEEE
0000000000233bc8	cbz	w20, 0x233edc
0000000000233bcc	sub	x0, x29, #0xb0
0000000000233bd0	mov	w1, #-0x1
0000000000233bd4	bl	__ZN5ccSetC1Ei
0000000000233bd8	ldr	x0, [x26, #0x2c0]
0000000000233bdc	ldr	x8, [x0]
0000000000233be0	ldr	x8, [x8, #0x210]
0000000000233be4	blr	x8
0000000000233be8	mov	x24, x0
0000000000233bec	ldr	x0, [x26, #0x2c0]
0000000000233bf0	ldr	x8, [x0]
0000000000233bf4	ldr	x8, [x8, #0x210]
0000000000233bf8	blr	x8
0000000000233bfc	mov	x0, x24
0000000000233c00	mov	w1, #-0x1
0000000000233c04	bl	__ZNK5ccSet7NextMemEi
0000000000233c08	str	w0, [sp, #0xc8]
0000000000233c0c	cmn	w0, #0x1
0000000000233c10	b.eq	0x233c6c
0000000000233c14	ldr	x0, [x26, #0x2c0]
0000000000233c18	ldr	x8, [x0]
0000000000233c1c	ldr	x8, [x8, #0x20]
0000000000233c20	blr	x8
0000000000233c24	ldr	w21, [sp, #0xc8]
0000000000233c28	tbnz	w21, #0x1f, 0x233c50
0000000000233c2c	ldr	x8, [x0]
0000000000233c30	ldr	x8, [x8, #0x130]
0000000000233c34	blr	x8
0000000000233c38	cmp	w0, w21
0000000000233c3c	b.le	0x233c50
0000000000233c40	ldr	w1, [sp, #0xc8]
0000000000233c44	sub	x0, x29, #0xb0
0000000000233c48	mov	w2, #0x1
0000000000233c4c	bl	__ZN5ccSet6SetMemEib
0000000000233c50	ldr	x0, [x26, #0x2c0]
0000000000233c54	ldr	x8, [x0]
0000000000233c58	ldr	x8, [x8, #0x210]
0000000000233c5c	blr	x8
0000000000233c60	ldr	w1, [sp, #0xc8]
0000000000233c64	bl	__ZNK5ccSet7NextMemEi
0000000000233c68	b	0x233c08
0000000000233c6c	add	x8, sp, #0x120
0000000000233c70	add	x21, x8, #0x8
; ... (truncated 1219 instructions)
```

### `SNNamedObjectFinder::GetAcidMatches(ccMolecule const&, std::__1::map<molecularBaseType, std::__1::vector<SNQueryMatch, std::__1::allocator<SNQueryMatch>>, std::__1::less<molecularBaseType>, std::__1::allocator<std::__1::pair<molecularBaseType const, std::__1::vector<SNQueryMatch, std::__1::allocator<SNQueryMatch>>>>>&)`

- **符号原名**：`__ZN19SNNamedObjectFinder14GetAcidMatchesERK10ccMoleculeRNSt3__13mapI17molecularBaseTypeNS3_6vectorI12SNQueryMatchNS3_9allocatorIS7_EEEENS3_4lessIS5_EENS8_INS3_4pairIKS5_SA_EEEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：1315 行

```asm
000000000023b190	stp	x28, x27, [sp, #-0x60]!
000000000023b194	stp	x26, x25, [sp, #0x10]
000000000023b198	stp	x24, x23, [sp, #0x20]
000000000023b19c	stp	x22, x21, [sp, #0x30]
000000000023b1a0	stp	x20, x19, [sp, #0x40]
000000000023b1a4	stp	x29, x30, [sp, #0x50]
000000000023b1a8	add	x29, sp, #0x50
000000000023b1ac	sub	sp, sp, #0x700
000000000023b1b0	str	x2, [sp, #0x90]
000000000023b1b4	mov	x21, x1
000000000023b1b8	mov	x22, x0
000000000023b1bc	add	x23, sp, #0x118
000000000023b1c0	str	xzr, [x23, #0x5c8]
000000000023b1c4	str	xzr, [x23, #0x5c0]
000000000023b1c8	str	xzr, [x23, #0x5d0]
000000000023b1cc	ldr	x0, [x0, #0x2c0]
000000000023b1d0	ldr	x8, [x0]
000000000023b1d4	ldr	x8, [x8, #0x10]
000000000023b1d8	blr	x8
000000000023b1dc	cbz	w0, 0x23b200
000000000023b1e0	ldr	x0, [x22, #0x2c0]
000000000023b1e4	ldr	x8, [x0]
000000000023b1e8	ldr	x8, [x8, #0x208]
000000000023b1ec	blr	x8
000000000023b1f0	mov	x1, x0
000000000023b1f4	sub	x0, x29, #0xd0
000000000023b1f8	bl	__ZN5ccSetC1ERKS_
000000000023b1fc	b	0x23b20c
000000000023b200	sub	x0, x29, #0xd0
000000000023b204	mov	w1, #-0x1
000000000023b208	bl	__ZN5ccSetC1Ei
000000000023b20c	ldr	x0, [x22, #0x2c0]
000000000023b210	ldr	x8, [x0]
000000000023b214	ldr	x8, [x8, #0x10]
000000000023b218	blr	x8
000000000023b21c	cbz	w0, 0x23b240
000000000023b220	ldr	x0, [x22, #0x2c0]
000000000023b224	ldr	x8, [x0]
000000000023b228	ldr	x8, [x8, #0x220]
000000000023b22c	blr	x8
000000000023b230	mov	x1, x0
000000000023b234	add	x0, sp, #0x628
000000000023b238	bl	__ZN5ccSetC1ERKS_
000000000023b23c	b	0x23b24c
000000000023b240	add	x0, sp, #0x628
000000000023b244	mov	w1, #-0x1
000000000023b248	bl	__ZN5ccSetC1Ei
000000000023b24c	add	x0, sp, #0x5d0
000000000023b250	mov	w1, #-0x1
000000000023b254	bl	__ZN5ccSetC1Ei
000000000023b258	add	x0, sp, #0x578
000000000023b25c	mov	w1, #-0x1
000000000023b260	bl	__ZN5ccSetC1Ei
000000000023b264	mov	w19, #0x0
000000000023b268	add	x8, sp, #0x548
000000000023b26c	str	xzr, [x23, #0x438]
000000000023b270	add	x9, x8, #0x18
000000000023b274	str	x9, [sp, #0x30]
000000000023b278	add	x8, x8, #0x20
000000000023b27c	str	xzr, [x23, #0x430]
000000000023b280	add	x24, x22, #0x1f8
000000000023b284	add	x9, sp, #0x320
000000000023b288	str	xzr, [x23, #0x440]
000000000023b28c	add	x25, x9, #0x138
000000000023b290	add	x10, sp, #0x118
000000000023b294	str	xzr, [x23, #0x458]
000000000023b298	add	x11, x10, #0x8
000000000023b29c	str	x11, [sp, #0x28]
000000000023b2a0	add	x11, x10, #0x20
000000000023b2a4	str	x11, [sp, #0x20]
000000000023b2a8	str	xzr, [x23, #0x450]
000000000023b2ac	add	x11, x9, #0x1bc
000000000023b2b0	str	x11, [sp, #0x38]
000000000023b2b4	add	x11, x9, #0xc
000000000023b2b8	str	x11, [sp, #0x18]
000000000023b2bc	str	x8, [x23, #0x448]
000000000023b2c0	add	x26, x10, #0x150
000000000023b2c4	str	xzr, [x23, #0x420]
000000000023b2c8	add	x8, sp, #0xa8
000000000023b2cc	add	x11, x8, #0x8
000000000023b2d0	str	x11, [sp, #0x78]
000000000023b2d4	str	xzr, [x23, #0x418]
000000000023b2d8	add	x20, x8, #0x20
000000000023b2dc	add	x11, x10, #0x138
000000000023b2e0	str	xzr, [x23, #0x428]
000000000023b2e4	add	x8, x10, #0x1bc
000000000023b2e8	stp	x11, x8, [sp, #0x58]
000000000023b2ec	add	x11, x10, #0xc8
000000000023b2f0	add	x8, x10, #0x70
000000000023b2f4	stp	x8, x11, [sp, #0x48]
000000000023b2f8	add	x8, x10, #0x18
000000000023b2fc	str	x8, [sp, #0x40]
000000000023b300	add	x28, x9, #0x150
000000000023b304	add	x8, x9, #0x10
000000000023b308	str	x8, [sp, #0x10]
000000000023b30c	add	x8, x9, #0xc8
000000000023b310	str	x8, [sp, #0x98]
000000000023b314	add	x10, x9, #0x70
000000000023b318	add	x8, x9, #0x18
000000000023b31c	stp	x8, x10, [sp, #0x80]
000000000023b320	stp	x28, x24, [sp, #0x68]
000000000023b324	str	w19, [sp, #0x52c]
000000000023b328	ldr	x8, [x21]
000000000023b32c	ldr	x8, [x8, #0x130]
000000000023b330	mov	x0, x21
000000000023b334	blr	x8
000000000023b338	cmp	w19, w0
000000000023b33c	b.ge	0x23bbc4
000000000023b340	add	x1, sp, #0x52c
000000000023b344	mov	x0, x21
000000000023b348	bl	__Z14ccIsAtomInRingRK10ccMoleculeRKi
000000000023b34c	tbnz	w0, #0x0, 0x23b864
000000000023b350	ldr	w1, [sp, #0x52c]
000000000023b354	ldr	x8, [x21]
000000000023b358	ldr	x8, [x8, #0x198]
000000000023b35c	mov	x0, x21
000000000023b360	blr	x8
000000000023b364	ldr	w8, [x0, #0x14]
000000000023b368	cmp	w8, #0xe
000000000023b36c	b.eq	0x23b4bc
000000000023b370	bl	__Z11csGetPTablev
000000000023b374	ldr	w1, [sp, #0x52c]
000000000023b378	ldr	x8, [x21]
000000000023b37c	ldr	x8, [x8, #0x198]
000000000023b380	mov	x0, x21
000000000023b384	blr	x8
000000000023b388	ldr	w8, [x0, #0x14]
000000000023b38c	cmp	w8, #0x34
000000000023b390	mov	w9, #0x1
000000000023b394	lsl	x9, x9, x8
000000000023b398	mov	x10, #0x100
000000000023b39c	movk	x10, #0x1, lsl #16
000000000023b3a0	movk	x10, #0x4, lsl #32
000000000023b3a4	movk	x10, #0x10, lsl #48
000000000023b3a8	and	x9, x9, x10
000000000023b3ac	ccmp	x9, #0x0, #0x4, ls
000000000023b3b0	b.ne	0x23b3bc
000000000023b3b4	cmp	w8, #0x54
000000000023b3b8	b.ne	0x23b43c
000000000023b3bc	ldr	x0, [x22, #0x2c0]
000000000023b3c0	ldr	x8, [x0]
000000000023b3c4	ldr	x8, [x8, #0x1f8]
000000000023b3c8	blr	x8
000000000023b3cc	mov	x27, x0
000000000023b3d0	ldr	x0, [x22, #0x2c0]
000000000023b3d4	ldr	x8, [x0]
000000000023b3d8	ldr	x8, [x8, #0x178]
000000000023b3dc	add	x1, sp, #0x52c
000000000023b3e0	blr	x8
000000000023b3e4	str	w0, [sp, #0x118]
000000000023b3e8	add	x1, sp, #0x118
000000000023b3ec	mov	x0, x27
000000000023b3f0	bl	__Z9ccValenceRK10ccMoleculeRKi
000000000023b3f4	cmp	w0, #0x4
000000000023b3f8	b.eq	0x23b43c
000000000023b3fc	ldr	x0, [x22, #0x2c0]
000000000023b400	ldr	x8, [x0]
000000000023b404	ldr	x8, [x8, #0x1f8]
000000000023b408	blr	x8
000000000023b40c	mov	x27, x0
000000000023b410	ldr	x0, [x22, #0x2c0]
000000000023b414	ldr	x8, [x0]
000000000023b418	ldr	x8, [x8, #0x178]
000000000023b41c	add	x1, sp, #0x52c
000000000023b420	blr	x8
000000000023b424	str	w0, [sp, #0xa8]
000000000023b428	add	x1, sp, #0xa8
000000000023b42c	mov	x0, x27
000000000023b430	bl	__Z9ccValenceRK10ccMoleculeRKi
000000000023b434	cmp	w0, #0x6
000000000023b438	b.ne	0x23b4bc
000000000023b43c	bl	__Z11csGetPTablev
000000000023b440	ldr	w1, [sp, #0x52c]
000000000023b444	ldr	x8, [x21]
000000000023b448	ldr	x8, [x8, #0x198]
000000000023b44c	mov	x0, x21
000000000023b450	blr	x8
000000000023b454	ldr	w8, [x0, #0x14]
000000000023b458	cmp	w8, #0x33
000000000023b45c	mov	w9, #0x1
000000000023b460	lsl	x9, x9, x8
000000000023b464	mov	x10, #0x8080
000000000023b468	movk	x10, #0x2, lsl #32
000000000023b46c	movk	x10, #0x8, lsl #48
000000000023b470	and	x9, x9, x10
000000000023b474	ccmp	x9, #0x0, #0x4, ls
000000000023b478	b.eq	0x23b7a4
000000000023b47c	ldr	x0, [x22, #0x2c0]
000000000023b480	ldr	x8, [x0]
000000000023b484	ldr	x8, [x8, #0x1f8]
000000000023b488	blr	x8
000000000023b48c	mov	x27, x0
000000000023b490	ldr	x0, [x22, #0x2c0]
000000000023b494	ldr	x8, [x0]
000000000023b498	ldr	x8, [x8, #0x178]
000000000023b49c	add	x1, sp, #0x52c
000000000023b4a0	blr	x8
000000000023b4a4	str	w0, [sp, #0x100]
000000000023b4a8	add	x1, sp, #0x100
000000000023b4ac	mov	x0, x27
000000000023b4b0	bl	__Z9ccValenceRK10ccMoleculeRKi
000000000023b4b4	cmp	w0, #0x5
000000000023b4b8	b.eq	0x23b504
000000000023b4bc	ldr	x0, [x22, #0x2c0]
000000000023b4c0	ldr	x8, [x0]
000000000023b4c4	ldr	x8, [x8, #0x1f8]
000000000023b4c8	blr	x8
000000000023b4cc	add	x8, sp, #0x320
000000000023b4d0	bl	__Z29ccAtomsWithNonStandardValenceRK10ccMolecule
000000000023b4d4	ldr	x0, [x22, #0x2c0]
000000000023b4d8	ldr	x8, [x0]
000000000023b4dc	ldr	x8, [x8, #0x178]
000000000023b4e0	add	x1, sp, #0x52c
000000000023b4e4	blr	x8
000000000023b4e8	mov	x1, x0
000000000023b4ec	add	x0, sp, #0x320
000000000023b4f0	bl	__ZNK5ccSet5IsMemEi
000000000023b4f4	mov	x27, x0
000000000023b4f8	add	x0, sp, #0x320
000000000023b4fc	bl	__ZN5ccSetD1Ev
000000000023b500	tbnz	w27, #0x0, 0x23b864
000000000023b504	ldr	w1, [sp, #0x52c]
000000000023b508	add	x0, sp, #0x628
000000000023b50c	bl	__ZNK5ccSet5IsMemEi
000000000023b510	cbz	w0, 0x23b530
000000000023b514	ldr	x0, [x22, #0x2c0]
000000000023b518	ldr	w1, [sp, #0x52c]
000000000023b51c	ldr	x8, [x0]
000000000023b520	ldr	x8, [x8, #0x188]
000000000023b524	blr	x8
000000000023b528	mov	x5, x0
000000000023b52c	b	0x23b534
000000000023b530	mov	w5, #0x0
000000000023b534	ldr	w2, [sp, #0x52c]
000000000023b538	ldr	x6, [x22, #0x2c0]
000000000023b53c	add	x0, sp, #0x320
000000000023b540	add	x3, sp, #0x628
000000000023b544	sub	x4, x29, #0xd0
000000000023b548	mov	x1, x21
000000000023b54c	mov	x7, x24
000000000023b550	bl	__ZN12PossibleAcidC2EPK10ccMoleculeiRK5ccSetS5_iPK13SNNamedObjectPS4_
000000000023b554	ldrb	w8, [sp, #0x4c8]
000000000023b558	cbz	w8, 0x23b838
000000000023b55c	add	x0, sp, #0x320
000000000023b560	bl	__ZN12PossibleAcid13DetermineArmsEv
000000000023b564	add	x0, sp, #0x320
000000000023b568	bl	__ZN12PossibleAcid9CountArmsEv
000000000023b56c	ldrb	w8, [sp, #0x4c8]
000000000023b570	cbz	w8, 0x23b838
000000000023b574	ldr	w8, [sp, #0x678]
; ... (truncated 1065 instructions)
```

### `SNNamedObjectFinder::GetHighPriorityChain(std::__1::list<SNParentHydride*, std::__1::allocator<SNParentHydride*>>&, bool)`

- **符号原名**：`__ZN19SNNamedObjectFinder20GetHighPriorityChainERNSt3__14listIP15SNParentHydrideNS0_9allocatorIS3_EEEEb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：1105 行

```asm
0000000000238d3c	stp	x28, x27, [sp, #-0x60]!
0000000000238d40	stp	x26, x25, [sp, #0x10]
0000000000238d44	stp	x24, x23, [sp, #0x20]
0000000000238d48	stp	x22, x21, [sp, #0x30]
0000000000238d4c	stp	x20, x19, [sp, #0x40]
0000000000238d50	stp	x29, x30, [sp, #0x50]
0000000000238d54	add	x29, sp, #0x50
0000000000238d58	sub	sp, sp, #0x1e0
0000000000238d5c	mov	x22, x2
0000000000238d60	mov	x28, x1
0000000000238d64	mov	x20, x0
0000000000238d68	ldr	x8, [x1, #0x10]
0000000000238d6c	cbnz	x8, 0x238d88
0000000000238d70	ldr	x1, [x20, #0x2b8]
0000000000238d74	mov	x0, x20
0000000000238d78	mov	x2, #0x0
0000000000238d7c	bl	__ZN19SNNamedObjectFinder23RemoveFromConsiderationEP15SNParentHydridePNSt3__14listIS1_NS2_9allocatorIS1_EEEE
0000000000238d80	mov	w0, #0x416
0000000000238d84	bl	__Z16ThrowSNExceptioni
0000000000238d88	ldr	x0, [x20, #0x2c0]
0000000000238d8c	ldr	x8, [x0]
0000000000238d90	ldr	x8, [x8, #0x20]
0000000000238d94	blr	x8
0000000000238d98	stp	x0, x20, [sp, #0x20]
0000000000238d9c	ldr	x8, [x28, #0x10]
0000000000238da0	cmp	x8, #0x2
0000000000238da4	ccmp	w22, #0x0, #0x4, hs
0000000000238da8	b.eq	0x238eb8
0000000000238dac	mov	x19, x28
0000000000238db0	ldr	x21, [x19, #0x8]!
0000000000238db4	cmp	x21, x28
0000000000238db8	b.eq	0x238ec0
0000000000238dbc	mov	w22, #0x0
0000000000238dc0	mov	w23, #0x0
0000000000238dc4	ldr	x0, [x21, #0x10]
0000000000238dc8	bl	__ZNK15SNParentHydride4rankEv
0000000000238dcc	ldr	x1, [x21, #0x10]
0000000000238dd0	cmp	w0, w22
0000000000238dd4	b.ge	0x238df8
0000000000238dd8	mov	x0, x20
0000000000238ddc	mov	x2, x28
0000000000238de0	bl	__ZN19SNNamedObjectFinder23RemoveFromConsiderationEP15SNParentHydridePNSt3__14listIS1_NS2_9allocatorIS1_EEEE
0000000000238de4	mov	x8, x19
0000000000238de8	ldr	x21, [x8]
0000000000238dec	cmp	x21, x28
0000000000238df0	b.ne	0x238dc4
0000000000238df4	b	0x238eb4
0000000000238df8	mov	x0, x1
0000000000238dfc	bl	__ZNK15SNParentHydride4rankEv
0000000000238e00	ldr	x1, [x21, #0x10]
0000000000238e04	cmp	w0, w22
0000000000238e08	b.ne	0x238e28
0000000000238e0c	ldr	x8, [x1, #0x558]
0000000000238e10	ldr	x9, [x1, #0x550]
0000000000238e14	sub	x8, x8, x9
0000000000238e18	lsr	x8, x8, #3
0000000000238e1c	add	w8, w8, #0x1
0000000000238e20	cmp	w8, w23
0000000000238e24	b.lt	0x238dd8
0000000000238e28	mov	x0, x1
0000000000238e2c	bl	__ZNK15SNParentHydride4rankEv
0000000000238e30	mov	x8, x0
0000000000238e34	ldr	x0, [x21, #0x10]
0000000000238e38	cmp	w8, w22
0000000000238e3c	b.le	0x238e84
0000000000238e40	bl	__ZNK15SNParentHydride4rankEv
0000000000238e44	mov	x22, x0
0000000000238e48	ldr	x8, [x21, #0x10]
0000000000238e4c	ldr	x9, [x8, #0x558]
0000000000238e50	ldr	x8, [x8, #0x550]
0000000000238e54	sub	x8, x9, x8
0000000000238e58	lsr	x8, x8, #3
0000000000238e5c	add	w23, w8, #0x1
0000000000238e60	ldr	x8, [x19]
0000000000238e64	cmp	x8, x21
0000000000238e68	b.eq	0x238dec
0000000000238e6c	ldr	x1, [x8, #0x10]
0000000000238e70	mov	x0, x20
0000000000238e74	mov	x2, x28
0000000000238e78	bl	__ZN19SNNamedObjectFinder23RemoveFromConsiderationEP15SNParentHydridePNSt3__14listIS1_NS2_9allocatorIS1_EEEE
0000000000238e7c	ldr	x8, [x28, #0x8]
0000000000238e80	b	0x238e64
0000000000238e84	bl	__ZNK15SNParentHydride4rankEv
0000000000238e88	cmp	w0, w22
0000000000238e8c	b.ne	0x238eac
0000000000238e90	ldr	x0, [x21, #0x10]
0000000000238e94	ldr	x8, [x0, #0x558]
0000000000238e98	ldr	x9, [x0, #0x550]
0000000000238e9c	sub	x8, x8, x9
0000000000238ea0	lsr	x8, x8, #3
0000000000238ea4	cmp	w23, w8
0000000000238ea8	b.le	0x238e40
0000000000238eac	add	x8, x21, #0x8
0000000000238eb0	b	0x238de8
0000000000238eb4	ldr	x8, [x28, #0x10]
0000000000238eb8	cmp	x8, #0x1
0000000000238ebc	b.ls	0x239798
0000000000238ec0	sub	x8, x29, #0x70
0000000000238ec4	add	x19, x8, #0x8
0000000000238ec8	stp	xzr, xzr, [x29, #-0x68]
0000000000238ecc	stur	x19, [x29, #-0x70]
0000000000238ed0	ldr	x0, [x20, #0x2c0]
0000000000238ed4	ldr	x8, [x0]
0000000000238ed8	ldr	x8, [x8, #0x118]
0000000000238edc	blr	x8
0000000000238ee0	sub	x8, x29, #0x88
0000000000238ee4	add	x8, x8, #0x8
0000000000238ee8	stp	xzr, xzr, [x29, #-0x80]
0000000000238eec	str	x8, [sp, #0x10]
0000000000238ef0	stur	x8, [x29, #-0x88]
0000000000238ef4	mov	x8, x28
0000000000238ef8	ldr	x24, [x8, #0x8]!
0000000000238efc	str	x8, [sp, #0x18]
0000000000238f00	mov	x20, x28
0000000000238f04	cmp	x24, x28
0000000000238f08	b.eq	0x239490
0000000000238f0c	mov	x22, x0
0000000000238f10	sub	x21, x29, #0xe0
0000000000238f14	adrp	x23, 1900 ; 0x9a4000
0000000000238f18	ldr	x23, [x23, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000238f1c	mov	x28, #0x1fffffffffffffff
0000000000238f20	sub	x0, x29, #0xe0
0000000000238f24	mov	w1, #-0x1
0000000000238f28	bl	__ZN5ccSetC1Ei
0000000000238f2c	ldr	x8, [x24, #0x10]
0000000000238f30	add	x0, x8, #0x410
0000000000238f34	mov	w1, #-0x1
0000000000238f38	bl	__ZNK5ccSet7NextMemEi
0000000000238f3c	mov	x25, x0
0000000000238f40	cmn	w25, #0x1
0000000000238f44	b.eq	0x238f7c
0000000000238f48	mov	x0, x22
0000000000238f4c	mov	x1, x25
0000000000238f50	bl	__ZNK10ccSymmetry16AtomsOrbitNumberEi
0000000000238f54	mov	x1, x0
0000000000238f58	sub	x0, x29, #0xe0
0000000000238f5c	mov	w2, #0x1
0000000000238f60	bl	__ZN5ccSet6SetMemEib
0000000000238f64	ldr	x8, [x24, #0x10]
0000000000238f68	add	x0, x8, #0x410
0000000000238f6c	mov	x1, x25
0000000000238f70	bl	__ZNK5ccSet7NextMemEi
0000000000238f74	mov	x25, x0
0000000000238f78	b	0x238f40
0000000000238f7c	sub	x0, x29, #0x70
0000000000238f80	sub	x1, x29, #0xe0
0000000000238f84	bl	__ZNSt3__16__treeINS_12__value_typeI5ccSetP15SNParentHydrideEENS_19__map_value_compareIS2_S5_NS_4lessIS2_EELb1EEENS_9allocatorIS5_EEE4findIS2_EENS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEERKT_
0000000000238f88	mov	x1, x0
0000000000238f8c	cmp	x19, x1
0000000000238f90	b.eq	0x238fe0
0000000000238f94	ldr	x25, [x1, #0x78]!
0000000000238f98	ldr	x8, [x24, #0x10]
0000000000238f9c	cmp	x25, x8
0000000000238fa0	b.eq	0x238fe4
0000000000238fa4	str	x1, [sp, #0xf8]
0000000000238fa8	sub	x0, x29, #0x88
0000000000238fac	add	x3, sp, #0xf8
0000000000238fb0	add	x4, sp, #0x88
0000000000238fb4	mov	x2, x23
0000000000238fb8	bl	__ZNSt3__16__treeINS_12__value_typeIP15SNParentHydrideNS_6vectorIS3_NS_9allocatorIS3_EEEEEENS_19__map_value_compareIS3_S8_NS_4lessIS3_EELb1EEENS5_IS8_EEE25__emplace_unique_key_argsIS3_JRKNS_21piecewise_construct_tENS_5tupleIJRKS3_EEENSJ_IJEEEEEENS_4pairINS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
0000000000238fbc	mov	x25, x0
0000000000238fc0	ldr	x8, [x0, #0x30]
0000000000238fc4	ldr	x9, [x0, #0x38]!
0000000000238fc8	cmp	x8, x9
0000000000238fcc	b.eq	0x239010
0000000000238fd0	ldr	x9, [x24, #0x10]
0000000000238fd4	str	x9, [x8], #0x8
0000000000238fd8	str	x8, [x25, #0x30]
0000000000238fdc	b	0x23909c
0000000000238fe0	ldr	x25, [x24, #0x10]
0000000000238fe4	str	x21, [sp, #0xf8]
0000000000238fe8	sub	x0, x29, #0x70
0000000000238fec	sub	x1, x29, #0xe0
0000000000238ff0	add	x3, sp, #0xf8
0000000000238ff4	add	x4, sp, #0x88
0000000000238ff8	mov	x2, x23
0000000000238ffc	bl	__ZNSt3__16__treeINS_12__value_typeI5ccSetP15SNParentHydrideEENS_19__map_value_compareIS2_S5_NS_4lessIS2_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
0000000000239000	str	x25, [x0, #0x78]
0000000000239004	ldr	x25, [x24, #0x8]
0000000000239008	mov	x26, x20
000000000023900c	b	0x2390c4
0000000000239010	add	x26, x25, #0x28
0000000000239014	ldr	x9, [x26]
0000000000239018	sub	x8, x8, x9
000000000023901c	asr	x27, x8, #3
0000000000239020	add	x9, x27, #0x1
0000000000239024	lsr	x10, x9, #61
0000000000239028	cbnz	x10, 0x239c94
000000000023902c	asr	x10, x8, #2
0000000000239030	cmp	x10, x9
0000000000239034	csel	x9, x10, x9, hi
0000000000239038	mov	x10, #0x7ffffffffffffff8
000000000023903c	cmp	x8, x10
0000000000239040	csel	x1, x9, x28, lo
0000000000239044	cbz	x1, 0x239050
0000000000239048	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP15SNParentHydrideEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
000000000023904c	b	0x239054
0000000000239050	mov	x0, #0x0
0000000000239054	add	x9, x0, x27, lsl #3
0000000000239058	ldr	x8, [x24, #0x10]
000000000023905c	mov	x10, x9
0000000000239060	str	x8, [x10], #0x8
0000000000239064	ldp	x11, x8, [x25, #0x28]
0000000000239068	cmp	x8, x11
000000000023906c	b.eq	0x239084
0000000000239070	ldr	x12, [x8, #-0x8]!
0000000000239074	str	x12, [x9, #-0x8]!
0000000000239078	cmp	x8, x11
000000000023907c	b.ne	0x239070
0000000000239080	ldr	x8, [x26]
0000000000239084	add	x11, x0, x1, lsl #3
0000000000239088	stp	x9, x10, [x25, #0x28]
000000000023908c	str	x11, [x25, #0x38]
0000000000239090	cbz	x8, 0x23909c
0000000000239094	mov	x0, x8
0000000000239098	bl	0x889280 ; symbol stub for: __ZdlPv
000000000023909c	ldp	x8, x25, [x24]
00000000002390a0	str	x25, [x8, #0x8]
00000000002390a4	ldr	x9, [x24, #0x8]
00000000002390a8	str	x8, [x9]
00000000002390ac	mov	x26, x20
00000000002390b0	ldr	x8, [x20, #0x10]
00000000002390b4	sub	x8, x8, #0x1
00000000002390b8	str	x8, [x20, #0x10]
00000000002390bc	mov	x0, x24
00000000002390c0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002390c4	sub	x0, x29, #0xe0
00000000002390c8	bl	__ZN5ccSetD1Ev
00000000002390cc	mov	x24, x25
00000000002390d0	cmp	x25, x26
00000000002390d4	b.ne	0x238f20
00000000002390d8	ldur	x28, [x29, #-0x88]
00000000002390dc	ldr	x8, [sp, #0x10]
00000000002390e0	cmp	x28, x8
00000000002390e4	b.eq	0x239490
00000000002390e8	mov	x22, x28
00000000002390ec	ldp	x1, x8, [x22, #0x28]!
00000000002390f0	cmp	x1, x8
00000000002390f4	b.eq	0x239454
00000000002390f8	add	x2, x28, #0x20
00000000002390fc	mov	x0, x22
0000000000239100	bl	__ZNSt3__16vectorIP15SNParentHydrideNS_9allocatorIS2_EEE6insertENS_11__wrap_iterIPKS2_EERS7_
0000000000239104	ldp	x23, x8, [x28, #0x28]
0000000000239108	cmp	x8, x23
000000000023910c	b.eq	0x239454
0000000000239110	mov	x19, #0x0
0000000000239114	mov	x27, x19
0000000000239118	add	x19, x19, #0x1
000000000023911c	sub	x9, x8, x23
0000000000239120	asr	x10, x9, #3
; ... (truncated 855 instructions)
```

### `SNNamedObjectFinder::GetDoublyBondedChalcogenMatches(ccMolecule const&, std::__1::map<molecularBaseType, std::__1::vector<SNQueryMatch, std::__1::allocator<SNQueryMatch>>, std::__1::less<molecularBaseType>, std::__1::allocator<std::__1::pair<molecularBaseType const, std::__1::vector<SNQueryMatch, std::__1::allocator<SNQueryMatch>>>>>&)`

- **符号原名**：`__ZN19SNNamedObjectFinder31GetDoublyBondedChalcogenMatchesERK10ccMoleculeRNSt3__13mapI17molecularBaseTypeNS3_6vectorI12SNQueryMatchNS3_9allocatorIS7_EEEENS3_4lessIS5_EENS8_INS3_4pairIKS5_SA_EEEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：1089 行

```asm
000000000023c61c	stp	x28, x27, [sp, #-0x60]!
000000000023c620	stp	x26, x25, [sp, #0x10]
000000000023c624	stp	x24, x23, [sp, #0x20]
000000000023c628	stp	x22, x21, [sp, #0x30]
000000000023c62c	stp	x20, x19, [sp, #0x40]
000000000023c630	stp	x29, x30, [sp, #0x50]
000000000023c634	add	x29, sp, #0x50
000000000023c638	sub	sp, sp, #0x620
000000000023c63c	mov	x19, x2
000000000023c640	mov	x22, x1
000000000023c644	mov	x21, x0
000000000023c648	stp	xzr, xzr, [x29, #-0x70]
000000000023c64c	stur	xzr, [x29, #-0x60]
000000000023c650	sub	x0, x29, #0xc8
000000000023c654	mov	w1, #-0x1
000000000023c658	bl	__ZN5ccSetC1Ei
000000000023c65c	stp	xzr, xzr, [x29, #-0xf8]
000000000023c660	sub	x23, x29, #0xf8
000000000023c664	add	x8, x23, #0x20
000000000023c668	stp	xzr, xzr, [x29, #-0xd8]
000000000023c66c	stp	xzr, x8, [x29, #-0xe8]
000000000023c670	ldr	x0, [x21, #0x2c0]
000000000023c674	ldr	x8, [x0]
000000000023c678	ldr	x8, [x8, #0x10]
000000000023c67c	blr	x8
000000000023c680	cbz	w0, 0x23c6a4
000000000023c684	ldr	x0, [x21, #0x2c0]
000000000023c688	ldr	x8, [x0]
000000000023c68c	ldr	x8, [x8, #0x220]
000000000023c690	blr	x8
000000000023c694	mov	x1, x0
000000000023c698	add	x0, sp, #0x520
000000000023c69c	bl	__ZN5ccSetC1ERKS_
000000000023c6a0	b	0x23c6b0
000000000023c6a4	add	x0, sp, #0x520
000000000023c6a8	mov	w1, #-0x1
000000000023c6ac	bl	__ZN5ccSetC1Ei
000000000023c6b0	mov	w20, #0x0
000000000023c6b4	str	wzr, [sp, #0xc]
000000000023c6b8	add	x8, x23, #0x18
000000000023c6bc	str	x8, [sp, #0x10]
000000000023c6c0	add	x23, x21, #0x1f8
000000000023c6c4	mov	w28, #0x1
000000000023c6c8	mov	x27, #0x100
000000000023c6cc	movk	x27, #0x1, lsl #16
000000000023c6d0	movk	x27, #0x4, lsl #32
000000000023c6d4	movk	x27, #0x10, lsl #48
000000000023c6d8	str	w20, [sp, #0x51c]
000000000023c6dc	ldr	x8, [x22]
000000000023c6e0	ldr	x8, [x8, #0x130]
000000000023c6e4	mov	x0, x22
000000000023c6e8	blr	x8
000000000023c6ec	cmp	w20, w0
000000000023c6f0	b.ge	0x23d2e0
000000000023c6f4	ldr	w1, [sp, #0x51c]
000000000023c6f8	ldr	x8, [x22]
000000000023c6fc	ldr	x8, [x8, #0x198]
000000000023c700	mov	x0, x22
000000000023c704	blr	x8
000000000023c708	ldr	w20, [x0, #0x14]
000000000023c70c	bl	__Z11csGetPTablev
000000000023c710	cmp	w20, #0x34
000000000023c714	lsl	x8, x28, x20
000000000023c718	and	x8, x8, x27
000000000023c71c	ccmp	x8, #0x0, #0x4, ls
000000000023c720	b.eq	0x23c7d8
000000000023c724	add	x1, sp, #0x51c
000000000023c728	mov	x0, x22
000000000023c72c	bl	__Z14ccIsAtomInRingRK10ccMoleculeRKi
000000000023c730	tbnz	w0, #0x0, 0x23c7e0
000000000023c734	ldr	w1, [sp, #0x51c]
000000000023c738	mov	x0, x23
000000000023c73c	bl	__ZNK5ccSet5IsMemEi
000000000023c740	tbnz	w0, #0x0, 0x23c7e0
000000000023c744	ldr	w1, [sp, #0x51c]
000000000023c748	ldr	x8, [x22]
000000000023c74c	ldr	x8, [x8, #0x198]
000000000023c750	mov	x0, x22
000000000023c754	blr	x8
000000000023c758	ldr	w26, [x0, #0x30]
000000000023c75c	add	x1, sp, #0x51c
000000000023c760	mov	x0, x22
000000000023c764	bl	__Z7ccNatchRK10ccMoleculeRKi
000000000023c768	mov	x25, x0
000000000023c76c	mov	x0, x22
000000000023c770	bl	__ZNK10ccMolecule14GetValenceInfoEv
000000000023c774	ldrsw	x1, [sp, #0x51c]
000000000023c778	ldr	x8, [x0, #0x60]
000000000023c77c	ldrb	w20, [x8, x1]
000000000023c780	add	x0, sp, #0x520
000000000023c784	bl	__ZNK5ccSet5IsMemEi
000000000023c788	and	w8, w20, #0xf
000000000023c78c	add	w20, w8, w20, lsr #4
000000000023c790	cbz	w0, 0x23c7ec
000000000023c794	ldr	x0, [x21, #0x2c0]
000000000023c798	ldr	w1, [sp, #0x51c]
000000000023c79c	ldr	x8, [x0]
000000000023c7a0	ldr	x8, [x8, #0x188]
000000000023c7a4	blr	x8
000000000023c7a8	tst	w0, #0xfffffffd
000000000023c7ac	b.ne	0x23c7e0
000000000023c7b0	cmp	w0, #0x2
000000000023c7b4	cset	w24, eq
000000000023c7b8	b.ne	0x23c7f0
000000000023c7bc	cbnz	w25, 0x23c7f0
000000000023c7c0	cbnz	w20, 0x23c7f0
000000000023c7c4	mov	w0, #0x40f
000000000023c7c8	bl	__Z16ThrowSNExceptioni
000000000023c7cc	mov	w0, #0x2
000000000023c7d0	mov	w24, #0x1
000000000023c7d4	b	0x23c7f0
000000000023c7d8	cmp	w20, #0x54
000000000023c7dc	b.eq	0x23c724
000000000023c7e0	ldr	w8, [sp, #0x51c]
000000000023c7e4	add	w20, w8, #0x1
000000000023c7e8	b	0x23c6d8
000000000023c7ec	mov	w24, #0x0
000000000023c7f0	cmp	w25, #0x0
000000000023c7f4	cset	w8, ne
000000000023c7f8	cmp	w0, w20
000000000023c7fc	b.ne	0x23c7e0
000000000023c800	and	w8, w24, w8
000000000023c804	tbnz	w8, #0x0, 0x23c7e0
000000000023c808	cmp	w25, #0x1
000000000023c80c	ccmp	w20, #0x0, #0x0, ne
000000000023c810	b.eq	0x23c7e0
000000000023c814	cbnz	w26, 0x23c7e0
000000000023c818	add	x0, sp, #0x4c0
000000000023c81c	mov	w1, #-0x1
000000000023c820	bl	__ZN5ccSetC1Ei
000000000023c824	ldr	w1, [sp, #0x51c]
000000000023c828	add	x0, sp, #0x4c0
000000000023c82c	mov	w2, #0x1
000000000023c830	bl	__ZN5ccSet6SetMemEib
000000000023c834	cbz	w24, 0x23c8d4
000000000023c838	ldr	x0, [x21, #0x2c0]
000000000023c83c	ldr	x8, [x0]
000000000023c840	ldr	x8, [x8, #0x208]
000000000023c844	blr	x8
000000000023c848	mov	w1, #-0x1
000000000023c84c	bl	__ZNK5ccSet7NextMemEi
000000000023c850	str	w0, [sp, #0xc8]
000000000023c854	ldr	x0, [x21, #0x2c0]
000000000023c858	ldr	x8, [x0]
000000000023c85c	ldr	x8, [x8, #0xa8]
000000000023c860	blr	x8
000000000023c864	ldr	x8, [x0]
000000000023c868	ldr	x8, [x8, #0x20]
000000000023c86c	blr	x8
000000000023c870	ldr	w1, [sp, #0xc8]
000000000023c874	ldr	x8, [x0]
000000000023c878	ldr	x8, [x8, #0x198]
000000000023c87c	blr	x8
000000000023c880	ldr	w20, [x0, #0x14]
000000000023c884	ldr	x0, [x21, #0x2c0]
000000000023c888	ldr	x8, [x0]
000000000023c88c	ldr	x8, [x8, #0xa8]
000000000023c890	blr	x8
000000000023c894	ldr	x8, [x0]
000000000023c898	ldr	x8, [x8, #0x20]
000000000023c89c	blr	x8
000000000023c8a0	add	x1, sp, #0xc8
000000000023c8a4	bl	__Z14ccIsAtomInRingRK10ccMoleculeRKi
000000000023c8a8	cbz	w0, 0x23cb14
000000000023c8ac	bl	__Z11csGetPTablev
000000000023c8b0	cmp	w20, #0x21
000000000023c8b4	b.le	0x23cae0
000000000023c8b8	cmp	w20, #0x22
000000000023c8bc	b.eq	0x23cdb4
000000000023c8c0	cmp	w20, #0x34
000000000023c8c4	b.eq	0x23cdb4
000000000023c8c8	cmp	w20, #0x54
000000000023c8cc	b.eq	0x23cdb4
000000000023c8d0	b	0x23caf0
000000000023c8d4	str	wzr, [sp, #0x340]
000000000023c8d8	add	x1, sp, #0x51c
000000000023c8dc	add	x2, sp, #0x340
000000000023c8e0	mov	x0, x22
000000000023c8e4	bl	__Z7ccBatchRK10ccMoleculeRKiS3_
000000000023c8e8	mov	x1, x0
000000000023c8ec	ldr	x8, [x22]
000000000023c8f0	ldr	x8, [x8, #0x1a8]
000000000023c8f4	mov	x0, x22
000000000023c8f8	blr	x8
000000000023c8fc	ldr	w8, [x0, #0x1c]
000000000023c900	cmp	w8, #0x2
000000000023c904	b.ne	0x23ce24
000000000023c908	str	wzr, [sp, #0x340]
000000000023c90c	add	x1, sp, #0x51c
000000000023c910	add	x2, sp, #0x340
000000000023c914	mov	x0, x22
000000000023c918	bl	__Z7ccAatchRK10ccMoleculeRKiS3_
000000000023c91c	str	w0, [sp, #0x2e4]
000000000023c920	mov	x0, x22
000000000023c924	bl	__ZNK10ccMolecule14GetValenceInfoEv
000000000023c928	ldrsw	x1, [sp, #0x2e4]
000000000023c92c	ldr	x8, [x0, #0x60]
000000000023c930	ldrb	w24, [x8, x1]
000000000023c934	ldr	x8, [x22]
000000000023c938	ldr	x8, [x8, #0x198]
000000000023c93c	mov	x0, x22
000000000023c940	blr	x8
000000000023c944	ldr	w26, [x0, #0x14]
000000000023c948	ldr	w8, [sp, #0x570]
000000000023c94c	cmn	w8, #0x1
000000000023c950	b.eq	0x23c974
000000000023c954	ldr	w1, [sp, #0x51c]
000000000023c958	add	x0, sp, #0x520
000000000023c95c	bl	__ZNK5ccSet5IsMemEi
000000000023c960	tbnz	w0, #0x0, 0x23c974
000000000023c964	ldr	w1, [sp, #0x2e4]
000000000023c968	add	x0, sp, #0x520
000000000023c96c	bl	__ZNK5ccSet5IsMemEi
000000000023c970	tbz	w0, #0x0, 0x23ce24
000000000023c974	bl	__Z11csGetPTablev
000000000023c978	cmp	w26, #0x32
000000000023c97c	b.hi	0x23c998
000000000023c980	lsl	x8, x28, x26
000000000023c984	mov	x9, #0x4040
000000000023c988	movk	x9, #0x1, lsl #32
000000000023c98c	movk	x9, #0x4, lsl #48
000000000023c990	tst	x8, x9
000000000023c994	b.ne	0x23c9a0
000000000023c998	cmp	w26, #0x52
000000000023c99c	b.ne	0x23ce30
000000000023c9a0	cmp	w26, #0x6
000000000023c9a4	b.ne	0x23c9c0
000000000023c9a8	lsr	w8, w24, #4
000000000023c9ac	and	w9, w24, #0xf
000000000023c9b0	cmn	w8, w9
000000000023c9b4	b.ne	0x23ccec
000000000023c9b8	cmp	w20, #0x1
000000000023c9bc	b.eq	0x23ccec
000000000023c9c0	mov	w8, #0x59
000000000023c9c4	str	w8, [sp, #0x120]
000000000023c9c8	ldr	w8, [sp, #0x570]
000000000023c9cc	cmn	w8, #0x1
000000000023c9d0	b.ne	0x23ccf4
000000000023c9d4	add	x1, sp, #0x2e4
000000000023c9d8	mov	x0, x22
000000000023c9dc	bl	__Z14ccIsAtomInRingRK10ccMoleculeRKi
000000000023c9e0	tbnz	w0, #0x0, 0x23ccf4
000000000023c9e4	mov	w20, #0x0
000000000023c9e8	str	w20, [sp, #0x340]
000000000023c9ec	add	x1, sp, #0x2e4
000000000023c9f0	mov	x0, x22
000000000023c9f4	bl	__Z7ccNatchRK10ccMoleculeRKi
000000000023c9f8	cmp	w20, w0
000000000023c9fc	b.ge	0x23ccf4
000000000023ca00	add	x1, sp, #0x2e4
; ... (truncated 839 instructions)
```

### `SNNamedObjectFinder::FindAtomicChains(molecularBaseType const&, std::__1::list<SNParentHydride*, std::__1::allocator<SNParentHydride*>>&, ccSet const*)`

- **符号原名**：`__ZN19SNNamedObjectFinder16FindAtomicChainsERK17molecularBaseTypeRNSt3__14listIP15SNParentHydrideNS3_9allocatorIS6_EEEEPK5ccSet`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：1076 行

```asm
0000000000237760	stp	x28, x27, [sp, #-0x60]!
0000000000237764	stp	x26, x25, [sp, #0x10]
0000000000237768	stp	x24, x23, [sp, #0x20]
000000000023776c	stp	x22, x21, [sp, #0x30]
0000000000237770	stp	x20, x19, [sp, #0x40]
0000000000237774	stp	x29, x30, [sp, #0x50]
0000000000237778	add	x29, sp, #0x50
000000000023777c	sub	sp, sp, #0x250
0000000000237780	mov	x23, x3
0000000000237784	str	x1, [sp, #0x8]
0000000000237788	mov	x22, x0
000000000023778c	ldr	x8, [x0, #0x2b8]
0000000000237790	str	x8, [sp, #0x18]
0000000000237794	cbz	x8, 0x2377d0
0000000000237798	add	x8, x22, #0x28
000000000023779c	ldr	x9, [x22, #0x30]
00000000002377a0	cmp	x9, x8
00000000002377a4	b.eq	0x2377d4
00000000002377a8	ldr	x11, [sp, #0x18]
00000000002377ac	ldr	x10, [x9, #0x10]
00000000002377b0	cmp	x10, x11
00000000002377b4	b.eq	0x2377c8
00000000002377b8	ldr	x9, [x9, #0x8]
00000000002377bc	cmp	x9, x8
00000000002377c0	b.ne	0x2377ac
00000000002377c4	b	0x2377d4
00000000002377c8	cmp	x9, x8
00000000002377cc	b.eq	0x2377d4
00000000002377d0	str	xzr, [sp, #0x18]
00000000002377d4	mov	x0, x22
00000000002377d8	str	x2, [sp, #0x10]
00000000002377dc	mov	x1, x2
00000000002377e0	bl	__ZN19SNNamedObjectFinder19DisposeAtomicChainsERNSt3__14listIP15SNParentHydrideNS0_9allocatorIS3_EEEE
00000000002377e4	add	x0, x22, #0x1f8
00000000002377e8	add	x1, x22, #0x1a0
00000000002377ec	sub	x8, x29, #0xb8
00000000002377f0	bl	__ZNK5ccSetplERKS_
00000000002377f4	cbz	x23, 0x237804
00000000002377f8	sub	x0, x29, #0xb8
00000000002377fc	mov	x1, x23
0000000000237800	bl	__ZN5ccSetpLERKS_
0000000000237804	ldr	x0, [x22, #0x2c0]
0000000000237808	ldr	x8, [x0]
000000000023780c	ldr	x8, [x8, #0x20]
0000000000237810	blr	x8
0000000000237814	mov	x23, x0
0000000000237818	bl	__Z13ccGetRingInfoRK10ccMolecule
000000000023781c	mov	x25, x0
0000000000237820	ldr	x0, [x22, #0x2c0]
0000000000237824	ldr	x8, [x0]
0000000000237828	ldr	x8, [x8, #0x118]
000000000023782c	blr	x8
0000000000237830	mov	x24, x0
0000000000237834	ldr	x19, [x25, #0x440]
0000000000237838	ldr	x21, [x25, #0x438]
000000000023783c	sub	x8, x29, #0xd0
0000000000237840	stp	x8, x8, [x29, #-0xd0]
0000000000237844	stur	xzr, [x29, #-0xc0]
0000000000237848	sub	x8, x29, #0xe8
000000000023784c	add	x8, x8, #0x8
0000000000237850	stp	xzr, xzr, [x29, #-0xe0]
0000000000237854	stur	x8, [x29, #-0xe8]
0000000000237858	mov	x0, x22
000000000023785c	bl	__ZN19SNNamedObjectFinder20GetRequiredBaseAtomsEv
0000000000237860	ldr	w8, [x0, #0x50]
0000000000237864	cmn	w8, #0x1
0000000000237868	b.eq	0x237c00
000000000023786c	mov	x0, x22
0000000000237870	bl	__ZN19SNNamedObjectFinder20GetRequiredBaseAtomsEv
0000000000237874	mov	x26, x0
0000000000237878	bl	__Z25StructureToName_GetConfigv
000000000023787c	mov	x27, x0
0000000000237880	ldr	w0, [x26, #0x54]
0000000000237884	tbz	w0, #0x1f, 0x237894
0000000000237888	mov	x0, x26
000000000023788c	bl	__ZNK5ccSet14CountTotalBitsEv
0000000000237890	str	w0, [x26, #0x54]
0000000000237894	str	x0, [sp]
0000000000237898	adrp	x1, 1766 ; 0x91d000
000000000023789c	add	x1, x1, #0xb2e ; literal pool for: "Finding local chains originating from %d attachment points.\n"
00000000002378a0	mov	x0, x27
00000000002378a4	bl	__Z10DebugPrintPK8SNConfigPKcz
00000000002378a8	stp	x21, x19, [sp, #0x20]
00000000002378ac	mov	x0, x26
00000000002378b0	mov	w1, #-0x1
00000000002378b4	bl	__ZNK5ccSet7NextMemEi
00000000002378b8	mov	w20, #0x0
00000000002378bc	add	x8, sp, #0x140
00000000002378c0	add	x27, x8, #0x10
00000000002378c4	adrp	x28, 1901 ; 0x9a4000
00000000002378c8	ldr	x28, [x28, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000002378cc	sub	x19, x29, #0xf0
00000000002378d0	str	w0, [sp, #0xe8]
00000000002378d4	cmn	w0, #0x1
00000000002378d8	b.eq	0x237bf4
00000000002378dc	add	x1, sp, #0xe8
00000000002378e0	mov	x0, x23
00000000002378e4	bl	__Z7ccNatchRK10ccMoleculeRKi
00000000002378e8	cbz	w0, 0x237b5c
00000000002378ec	add	x1, sp, #0xe8
00000000002378f0	mov	x0, x23
00000000002378f4	bl	__Z7ccNatchRK10ccMoleculeRKi
00000000002378f8	cmp	w0, #0x1
00000000002378fc	b.ne	0x237bd0
0000000000237900	add	x8, sp, #0xe8
0000000000237904	str	x8, [sp, #0x140]
0000000000237908	sub	x0, x29, #0xe8
000000000023790c	add	x1, sp, #0xe8
0000000000237910	add	x3, sp, #0x140
0000000000237914	add	x4, sp, #0x90
0000000000237918	mov	x2, x28
000000000023791c	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_3mapIiiNS_4lessIiEENS_9allocatorINS_4pairIKiiEEEEEEEENS_19__map_value_compareIiSB_S4_Lb1EEENS5_ISB_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRS7_EEENSK_IJEEEEEENS6_INS_15__tree_iteratorISB_PNS_11__tree_nodeISB_PvEElEEbEERKT_DpOT0_
0000000000237920	mov	x21, x0
0000000000237924	ldr	w1, [sp, #0xe8]
0000000000237928	mov	x0, x24
000000000023792c	bl	__ZNK10ccSymmetry16AtomsOrbitNumberEi
0000000000237930	add	x8, x21, #0x28
0000000000237934	str	w0, [sp, #0x90]
0000000000237938	add	x9, sp, #0x90
000000000023793c	str	x9, [sp, #0x140]
0000000000237940	add	x1, sp, #0x90
0000000000237944	add	x3, sp, #0x140
0000000000237948	add	x4, sp, #0x38
000000000023794c	mov	x0, x8
0000000000237950	mov	x2, x28
0000000000237954	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJOiEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
0000000000237958	ldr	w8, [x0, #0x20]
000000000023795c	add	w9, w8, #0x1
0000000000237960	str	w9, [x0, #0x20]
0000000000237964	cbnz	w8, 0x237980
0000000000237968	add	x1, sp, #0xe8
000000000023796c	add	x2, sp, #0xe8
0000000000237970	sub	x3, x29, #0xb8
0000000000237974	sub	x4, x29, #0xd0
0000000000237978	mov	x0, x22
000000000023797c	bl	__ZN19SNNamedObjectFinder21FindLongestLocalChainERKiS1_RK5ccSetRNSt3__14listINS5_6vectorIiNS5_9allocatorIiEEEENS8_ISA_EEEE
0000000000237980	ldr	w1, [sp, #0xe8]
0000000000237984	ldr	x8, [x23]
0000000000237988	ldr	x8, [x8, #0x198]
000000000023798c	mov	x0, x23
0000000000237990	blr	x8
0000000000237994	ldr	w8, [x0, #0x14]
0000000000237998	cmp	w8, #0x7
000000000023799c	b.ne	0x237be4
00000000002379a0	str	wzr, [sp, #0x140]
00000000002379a4	add	x1, sp, #0xe8
00000000002379a8	add	x2, sp, #0x140
00000000002379ac	mov	x0, x23
00000000002379b0	bl	__Z7ccAatchRK10ccMoleculeRKiS3_
00000000002379b4	str	w0, [sp, #0x90]
00000000002379b8	add	x1, sp, #0x90
00000000002379bc	mov	x0, x23
00000000002379c0	bl	__Z7ccNatchRK10ccMoleculeRKi
00000000002379c4	cmp	w0, #0x2
00000000002379c8	b.lt	0x237be4
00000000002379cc	add	x1, sp, #0x90
00000000002379d0	mov	x0, x23
00000000002379d4	mov	w2, #0x2
00000000002379d8	mov	w3, #-0x1
00000000002379dc	bl	__Z24ccHasAttachedBondOfOrderRK10ccMoleculeRKiii
00000000002379e0	cmn	w0, #0x1
00000000002379e4	b.eq	0x237be4
00000000002379e8	add	x8, sp, #0x90
00000000002379ec	str	x8, [sp, #0x140]
00000000002379f0	sub	x0, x29, #0xe8
00000000002379f4	add	x1, sp, #0x90
00000000002379f8	add	x3, sp, #0x140
00000000002379fc	add	x4, sp, #0x38
0000000000237a00	mov	x2, x28
0000000000237a04	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_3mapIiiNS_4lessIiEENS_9allocatorINS_4pairIKiiEEEEEEEENS_19__map_value_compareIiSB_S4_Lb1EEENS5_ISB_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRS7_EEENSK_IJEEEEEENS6_INS_15__tree_iteratorISB_PNS_11__tree_nodeISB_PvEElEEbEERKT_DpOT0_
0000000000237a08	mov	x21, x0
0000000000237a0c	ldr	w1, [sp, #0xe8]
0000000000237a10	mov	x0, x24
0000000000237a14	bl	__ZNK10ccSymmetry16AtomsOrbitNumberEi
0000000000237a18	add	x8, x21, #0x28
0000000000237a1c	str	w0, [sp, #0x38]
0000000000237a20	add	x9, sp, #0x38
0000000000237a24	str	x9, [sp, #0x140]
0000000000237a28	add	x1, sp, #0x38
0000000000237a2c	add	x3, sp, #0x140
0000000000237a30	add	x4, sp, #0x198
0000000000237a34	mov	x0, x8
0000000000237a38	mov	x2, x28
0000000000237a3c	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJOiEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
0000000000237a40	ldr	w8, [x0, #0x20]
0000000000237a44	add	w9, w8, #0x1
0000000000237a48	str	w9, [x0, #0x20]
0000000000237a4c	cbnz	w8, 0x237a68
0000000000237a50	add	x1, sp, #0x90
0000000000237a54	add	x2, sp, #0xe8
0000000000237a58	sub	x3, x29, #0xb8
0000000000237a5c	sub	x4, x29, #0xd0
0000000000237a60	mov	x0, x22
0000000000237a64	bl	__ZN19SNNamedObjectFinder21FindLongestLocalChainERKiS1_RK5ccSetRNSt3__14listINS5_6vectorIiNS5_9allocatorIiEEEENS8_ISA_EEEE
0000000000237a68	mov	w21, #0x0
0000000000237a6c	str	w21, [sp, #0x38]
0000000000237a70	add	x1, sp, #0x90
0000000000237a74	mov	x0, x23
0000000000237a78	bl	__Z7ccNatchRK10ccMoleculeRKi
0000000000237a7c	cmp	w21, w0
0000000000237a80	b.ge	0x237be4
0000000000237a84	add	x1, sp, #0x90
0000000000237a88	add	x2, sp, #0x38
0000000000237a8c	mov	x0, x23
0000000000237a90	bl	__Z7ccAatchRK10ccMoleculeRKiS3_
0000000000237a94	str	w0, [sp, #0x198]
0000000000237a98	ldr	w8, [sp, #0xe8]
0000000000237a9c	cmp	w0, w8
0000000000237aa0	b.eq	0x237b50
0000000000237aa4	add	x1, sp, #0x90
0000000000237aa8	add	x2, sp, #0x38
0000000000237aac	mov	x0, x23
0000000000237ab0	bl	__Z7ccBatchRK10ccMoleculeRKiS3_
0000000000237ab4	mov	x1, x0
0000000000237ab8	ldr	x8, [x23]
0000000000237abc	ldr	x8, [x8, #0x1a8]
0000000000237ac0	mov	x0, x23
0000000000237ac4	blr	x8
0000000000237ac8	ldr	w8, [x0, #0x1c]
0000000000237acc	cmp	w8, #0x1
0000000000237ad0	b.ne	0x237b50
0000000000237ad4	add	x8, sp, #0x198
0000000000237ad8	str	x8, [sp, #0x140]
0000000000237adc	sub	x0, x29, #0xe8
0000000000237ae0	add	x1, sp, #0x198
0000000000237ae4	add	x3, sp, #0x140
0000000000237ae8	sub	x4, x29, #0xf0
0000000000237aec	mov	x2, x28
0000000000237af0	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_3mapIiiNS_4lessIiEENS_9allocatorINS_4pairIKiiEEEEEEEENS_19__map_value_compareIiSB_S4_Lb1EEENS5_ISB_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRS7_EEENSK_IJEEEEEENS6_INS_15__tree_iteratorISB_PNS_11__tree_nodeISB_PvEElEEbEERKT_DpOT0_
0000000000237af4	mov	x21, x0
0000000000237af8	ldr	w1, [sp, #0x90]
0000000000237afc	mov	x0, x24
0000000000237b00	bl	__ZNK10ccSymmetry16AtomsOrbitNumberEi
0000000000237b04	add	x8, x21, #0x28
0000000000237b08	stur	w0, [x29, #-0xf0]
0000000000237b0c	str	x19, [sp, #0x140]
0000000000237b10	sub	x1, x29, #0xf0
0000000000237b14	add	x3, sp, #0x140
0000000000237b18	add	x4, sp, #0x30
0000000000237b1c	mov	x0, x8
0000000000237b20	mov	x2, x28
0000000000237b24	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJOiEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
0000000000237b28	ldr	w8, [x0, #0x20]
0000000000237b2c	add	w9, w8, #0x1
0000000000237b30	str	w9, [x0, #0x20]
0000000000237b34	cbnz	w8, 0x237b50
0000000000237b38	add	x1, sp, #0x198
0000000000237b3c	add	x2, sp, #0x90
0000000000237b40	sub	x3, x29, #0xb8
0000000000237b44	sub	x4, x29, #0xd0
; ... (truncated 826 instructions)
```

### `SNNamedObjectFinder::GetFunctionalGroupsByType(ccMolecule const&, std::__1::map<molecularBaseType, std::__1::vector<SNQueryMatch, std::__1::allocator<SNQueryMatch>>, std::__1::less<molecularBaseType>, std::__1::allocator<std::__1::pair<molecularBaseType const, std::__1::vector<SNQueryMatch, std::__1::allocator<SNQueryMatch>>>>>&, ccSet const&, ccSet const&)`

- **符号原名**：`__ZN19SNNamedObjectFinder25GetFunctionalGroupsByTypeERK10ccMoleculeRNSt3__13mapI17molecularBaseTypeNS3_6vectorI12SNQueryMatchNS3_9allocatorIS7_EEEENS3_4lessIS5_EENS8_INS3_4pairIKS5_SA_EEEEEERK5ccSetSL_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：1037 行

```asm
000000000023a15c	stp	x28, x27, [sp, #-0x60]!
000000000023a160	stp	x26, x25, [sp, #0x10]
000000000023a164	stp	x24, x23, [sp, #0x20]
000000000023a168	stp	x22, x21, [sp, #0x30]
000000000023a16c	stp	x20, x19, [sp, #0x40]
000000000023a170	stp	x29, x30, [sp, #0x50]
000000000023a174	add	x29, sp, #0x50
000000000023a178	sub	sp, sp, #0x560
000000000023a17c	mov	x22, x4
000000000023a180	mov	x26, x3
000000000023a184	mov	x20, x2
000000000023a188	mov	x24, x1
000000000023a18c	mov	x23, x0
000000000023a190	mov	x19, x2
000000000023a194	ldr	x1, [x19, #0x8]!
000000000023a198	mov	x0, x2
000000000023a19c	bl	__ZNSt3__16__treeINS_12__value_typeI17molecularBaseTypeNS_6vectorI12SNQueryMatchNS_9allocatorIS4_EEEEEENS_19__map_value_compareIS2_S8_NS_4lessIS2_EELb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
000000000023a1a0	str	x19, [x20]
000000000023a1a4	str	x20, [sp, #0x40]
000000000023a1a8	str	xzr, [x20, #0x10]
000000000023a1ac	str	xzr, [x19]
000000000023a1b0	ldrb	w8, [x23, #0x2b0]
000000000023a1b4	cbnz	w8, 0x23ac7c
000000000023a1b8	add	x21, x23, #0x298
000000000023a1bc	mov	x0, x23
000000000023a1c0	mov	x1, x24
000000000023a1c4	mov	x2, x21
000000000023a1c8	bl	__ZN19SNNamedObjectFinder14GetAcidMatchesERK10ccMoleculeRNSt3__13mapI17molecularBaseTypeNS3_6vectorI12SNQueryMatchNS3_9allocatorIS7_EEEENS3_4lessIS5_EENS8_INS3_4pairIKS5_SA_EEEEEE
000000000023a1cc	mov	x0, x23
000000000023a1d0	mov	x1, x24
000000000023a1d4	mov	x2, x21
000000000023a1d8	bl	__ZN19SNNamedObjectFinder31GetDoublyBondedChalcogenMatchesERK10ccMoleculeRNSt3__13mapI17molecularBaseTypeNS3_6vectorI12SNQueryMatchNS3_9allocatorIS7_EEEENS3_4lessIS5_EENS8_INS3_4pairIKS5_SA_EEEEEE
000000000023a1dc	ldr	x0, [x23, #0x2c0]
000000000023a1e0	ldr	x8, [x0]
000000000023a1e4	ldr	x8, [x8, #0x10]
000000000023a1e8	blr	x8
000000000023a1ec	str	x24, [sp, #0x38]
000000000023a1f0	cbz	w0, 0x23a4ac
000000000023a1f4	ldr	x0, [x23, #0x2c0]
000000000023a1f8	ldr	x8, [x0]
000000000023a1fc	ldr	x8, [x8, #0x208]
000000000023a200	blr	x8
000000000023a204	mov	x25, x0
000000000023a208	ldr	w0, [x0, #0x54]
000000000023a20c	tbz	w0, #0x1f, 0x23a21c
000000000023a210	mov	x0, x25
000000000023a214	bl	__ZNK5ccSet14CountTotalBitsEv
000000000023a218	str	w0, [x25, #0x54]
000000000023a21c	cmp	w0, #0x2
000000000023a220	b.lt	0x23a4ac
000000000023a224	ldr	x8, [x23, #0x2a0]
000000000023a228	cbz	x8, 0x23a4ac
000000000023a22c	add	x9, x23, #0x2a0
000000000023a230	mov	x25, x9
000000000023a234	ldr	w10, [x8, #0x20]
000000000023a238	add	x11, x8, #0x8
000000000023a23c	cmp	w10, #0x57
000000000023a240	csel	x10, x11, x8, lt
000000000023a244	csel	x25, x25, x8, lt
000000000023a248	ldr	x8, [x10]
000000000023a24c	cbnz	x8, 0x23a234
000000000023a250	cmp	x25, x9
000000000023a254	b.eq	0x23a4ac
000000000023a258	ldr	w8, [x25, #0x20]
000000000023a25c	cmp	w8, #0x57
000000000023a260	b.gt	0x23a4ac
000000000023a264	stp	x22, x26, [sp, #0x20]
000000000023a268	sub	x8, x29, #0xd0
000000000023a26c	stp	x8, x8, [x29, #-0xd0]
000000000023a270	stur	xzr, [x29, #-0xc0]
000000000023a274	ldr	x0, [x23, #0x2c0]
000000000023a278	ldr	x8, [x0]
000000000023a27c	ldr	x8, [x8, #0x220]
000000000023a280	blr	x8
000000000023a284	mov	x26, x0
000000000023a288	ldr	x0, [x23, #0x2c0]
000000000023a28c	ldr	x8, [x0]
000000000023a290	ldr	x8, [x8, #0x220]
000000000023a294	blr	x8
000000000023a298	mov	x0, x26
000000000023a29c	mov	w1, #-0x1
000000000023a2a0	bl	__ZNK5ccSet7NextMemEi
000000000023a2a4	mov	x26, x0
000000000023a2a8	str	x21, [sp, #0x18]
000000000023a2ac	mov	x27, #-0x5555555555555556
000000000023a2b0	movk	x27, #0xaaab
000000000023a2b4	sub	x21, x29, #0xd0
000000000023a2b8	str	x23, [sp, #0x30]
000000000023a2bc	cmn	w26, #0x1
000000000023a2c0	b.eq	0x23a358
000000000023a2c4	ldp	x23, x8, [x25, #0x28]
000000000023a2c8	cmp	x23, x8
000000000023a2cc	b.eq	0x23a330
000000000023a2d0	ldur	x22, [x29, #-0xc0]
000000000023a2d4	ldur	x24, [x29, #-0xd0]
000000000023a2d8	mov	x28, x23
000000000023a2dc	ldr	w9, [x28, #0xc]
000000000023a2e0	cmp	w9, w26
000000000023a2e4	b.ne	0x23a320
000000000023a2e8	ldr	x20, [x25, #0x28]
000000000023a2ec	mov	w0, #0x18
000000000023a2f0	bl	0x889298 ; symbol stub for: __Znwm
000000000023a2f4	sub	x8, x23, x20
000000000023a2f8	asr	x8, x8, #7
000000000023a2fc	mul	x8, x8, x27
000000000023a300	stp	x21, x8, [x0, #0x8]
000000000023a304	str	x24, [x0]
000000000023a308	str	x0, [x24, #0x8]
000000000023a30c	add	x22, x22, #0x1
000000000023a310	stur	x0, [x29, #-0xd0]
000000000023a314	stur	x22, [x29, #-0xc0]
000000000023a318	ldr	x8, [x25, #0x30]
000000000023a31c	mov	x24, x0
000000000023a320	add	x28, x28, #0x180
000000000023a324	add	x23, x23, #0x180
000000000023a328	cmp	x28, x8
000000000023a32c	b.ne	0x23a2dc
000000000023a330	ldr	x23, [sp, #0x30]
000000000023a334	ldr	x0, [x23, #0x2c0]
000000000023a338	ldr	x8, [x0]
000000000023a33c	ldr	x8, [x8, #0x220]
000000000023a340	blr	x8
000000000023a344	ldr	x24, [sp, #0x38]
000000000023a348	mov	x1, x26
000000000023a34c	bl	__ZNK5ccSet7NextMemEi
000000000023a350	mov	x26, x0
000000000023a354	b	0x23a2bc
000000000023a358	ldur	x8, [x29, #-0xc0]
000000000023a35c	cmp	x8, #0x2
000000000023a360	b.lo	0x23a484
000000000023a364	mov	x20, x23
000000000023a368	add	x0, sp, #0x48
000000000023a36c	mov	w1, #-0x1
000000000023a370	bl	__ZN5ccSetC1Ei
000000000023a374	ldur	x21, [x29, #-0xc8]
000000000023a378	sub	x22, x29, #0xd0
000000000023a37c	cmp	x21, x22
000000000023a380	b.eq	0x23a3d0
000000000023a384	mov	w23, #0x180
000000000023a388	ldr	x8, [x25, #0x28]
000000000023a38c	ldr	x9, [x21, #0x10]
000000000023a390	madd	x8, x9, x23, x8
000000000023a394	add	x0, x8, #0x10
000000000023a398	mov	w1, #-0x1
000000000023a39c	bl	__ZNK5ccSet7NextMemEi
000000000023a3a0	mov	x1, x0
000000000023a3a4	ldr	x8, [x24]
000000000023a3a8	ldr	x8, [x8, #0x198]
000000000023a3ac	mov	x0, x24
000000000023a3b0	blr	x8
000000000023a3b4	ldr	w1, [x0, #0x14]
000000000023a3b8	add	x0, sp, #0x48
000000000023a3bc	mov	w2, #0x1
000000000023a3c0	bl	__ZN5ccSet6SetMemEib
000000000023a3c4	ldr	x21, [x21, #0x8]
000000000023a3c8	cmp	x21, x22
000000000023a3cc	b.ne	0x23a388
000000000023a3d0	ldr	w0, [sp, #0x9c]
000000000023a3d4	mov	x23, x20
000000000023a3d8	tbz	w0, #0x1f, 0x23a3e8
000000000023a3dc	add	x0, sp, #0x48
000000000023a3e0	bl	__ZNK5ccSet14CountTotalBitsEv
000000000023a3e4	str	w0, [sp, #0x9c]
000000000023a3e8	cmp	w0, #0x2
000000000023a3ec	b.lt	0x23a47c
000000000023a3f0	ldp	x0, x2, [x29, #-0xc8]
000000000023a3f4	sub	x20, x29, #0xd0
000000000023a3f8	sub	x1, x29, #0xd0
000000000023a3fc	add	x3, sp, #0x430
000000000023a400	bl	__ZNSt3__14listImNS_9allocatorImEEE6__sortINS_6__lessIvvEEEENS_15__list_iteratorImPvEES9_S9_mRT_
000000000023a404	mov	x28, #0x0
000000000023a408	ldur	x22, [x29, #-0xc8]
000000000023a40c	ldr	x26, [x25, #0x30]
000000000023a410	mov	w21, #0x180
000000000023a414	ldr	x8, [x25, #0x28]
000000000023a418	ldr	x9, [x22, #0x10]
000000000023a41c	madd	x8, x9, x21, x8
000000000023a420	mneg	x9, x28, x21
000000000023a424	add	x2, x8, x9
000000000023a428	add	x0, x2, #0x180
000000000023a42c	mov	x1, x26
000000000023a430	bl	__ZNSt3__121__unwrap_and_dispatchB8ue170006INS_10__overloadINS_11__move_loopINS_17_ClassicAlgPolicyEEENS_14__move_trivialEEEP12SNQueryMatchS8_S8_Li0EEENS_4pairIT0_T2_EESA_T1_SB_
000000000023a434	mov	x26, x1
000000000023a438	ldr	x8, [x25, #0x30]
000000000023a43c	cmp	x8, x1
000000000023a440	b.eq	0x23a468
000000000023a444	sub	x27, x8, #0x180
000000000023a448	ldr	x8, [x27]
000000000023a44c	ldr	x8, [x8]
000000000023a450	mov	x0, x27
000000000023a454	blr	x8
000000000023a458	sub	x8, x27, #0x180
000000000023a45c	cmp	x27, x26
000000000023a460	mov	x27, x8
000000000023a464	b.ne	0x23a448
000000000023a468	add	x28, x28, #0x1
000000000023a46c	str	x26, [x25, #0x30]
000000000023a470	ldr	x22, [x22, #0x8]
000000000023a474	cmp	x22, x20
000000000023a478	b.ne	0x23a414
000000000023a47c	add	x0, sp, #0x48
000000000023a480	bl	__ZN5ccSetD1Ev
000000000023a484	ldp	x8, x9, [x25, #0x28]
000000000023a488	cmp	x8, x9
000000000023a48c	ldr	x21, [sp, #0x18]
000000000023a490	b.ne	0x23a4a0
000000000023a494	mov	x0, x21
000000000023a498	mov	x1, x25
000000000023a49c	bl	__ZNSt3__16__treeINS_12__value_typeI17molecularBaseTypeNS_6vectorI12SNQueryMatchNS_9allocatorIS4_EEEEEENS_19__map_value_compareIS2_S8_NS_4lessIS2_EELb1EEENS5_IS8_EEE5eraseENS_21__tree_const_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEE
000000000023a4a0	sub	x0, x29, #0xd0
000000000023a4a4	bl	__ZNSt3__110__list_impImNS_9allocatorImEEE5clearEv
000000000023a4a8	ldp	x22, x26, [sp, #0x20]
000000000023a4ac	mov	x0, x23
000000000023a4b0	mov	x1, x24
000000000023a4b4	mov	x2, x21
000000000023a4b8	bl	__ZN19SNNamedObjectFinder19GetChalcogenMatchesERK10ccMoleculeRNSt3__13mapI17molecularBaseTypeNS3_6vectorI12SNQueryMatchNS3_9allocatorIS7_EEEENS3_4lessIS5_EENS8_INS3_4pairIKS5_SA_EEEEEE
000000000023a4bc	mov	x0, x23
000000000023a4c0	mov	x1, x24
000000000023a4c4	mov	x2, x21
000000000023a4c8	bl	__ZN19SNNamedObjectFinder18GetNitrogenMatchesERK10ccMoleculeRNSt3__13mapI17molecularBaseTypeNS3_6vectorI12SNQueryMatchNS3_9allocatorIS7_EEEENS3_4lessIS5_EENS8_INS3_4pairIKS5_SA_EEEEEE
000000000023a4cc	mov	x0, x23
000000000023a4d0	mov	x1, x24
000000000023a4d4	mov	x2, x21
000000000023a4d8	bl	__ZN19SNNamedObjectFinder16GetChargeMatchesERK10ccMoleculeRNSt3__13mapI17molecularBaseTypeNS3_6vectorI12SNQueryMatchNS3_9allocatorIS7_EEEENS3_4lessIS5_EENS8_INS3_4pairIKS5_SA_EEEEEE
000000000023a4dc	ldr	x0, [x23, #0x2c0]
000000000023a4e0	ldr	x8, [x0]
000000000023a4e4	ldr	x8, [x8, #0x10]
000000000023a4e8	blr	x8
000000000023a4ec	tbnz	w0, #0x0, 0x23ac7c
000000000023a4f0	ldr	x8, [x23, #0x2a8]
000000000023a4f4	cmp	x8, #0x2
000000000023a4f8	b.lo	0x23ac7c
000000000023a4fc	sub	x8, x29, #0x70
000000000023a500	add	x25, x8, #0x8
000000000023a504	stp	xzr, xzr, [x29, #-0x68]
000000000023a508	stur	x25, [x29, #-0x70]
000000000023a50c	ldr	x8, [x23, #0x2a0]
000000000023a510	cbz	x8, 0x23ac04
000000000023a514	add	x27, x23, #0x2a0
000000000023a518	mov	x9, x27
000000000023a51c	mov	x10, x8
000000000023a520	ldr	w11, [x10, #0x20]
000000000023a524	add	x12, x10, #0x8
000000000023a528	cmp	w11, #0x56
000000000023a52c	csel	x11, x12, x10, lt
000000000023a530	csel	x9, x9, x10, lt
000000000023a534	ldr	x10, [x11]
000000000023a538	cbnz	x10, 0x23a520
000000000023a53c	cmp	x9, x27
000000000023a540	b.eq	0x23a5ec
; ... (truncated 787 instructions)
```

### `SNNamedObjectFinder::ApplyRingPriorityRules(std::__1::list<SNParentHydride*, std::__1::allocator<SNParentHydride*>>*)`

- **符号原名**：`__ZN19SNNamedObjectFinder22ApplyRingPriorityRulesEPNSt3__14listIP15SNParentHydrideNS0_9allocatorIS3_EEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：907 行

```asm
00000000002419ac	stp	x28, x27, [sp, #-0x60]!
00000000002419b0	stp	x26, x25, [sp, #0x10]
00000000002419b4	stp	x24, x23, [sp, #0x20]
00000000002419b8	stp	x22, x21, [sp, #0x30]
00000000002419bc	stp	x20, x19, [sp, #0x40]
00000000002419c0	stp	x29, x30, [sp, #0x50]
00000000002419c4	add	x29, sp, #0x50
00000000002419c8	sub	sp, sp, #0x280
00000000002419cc	mov	x19, x1
00000000002419d0	mov	x20, x0
00000000002419d4	ldr	x0, [x0, #0x2c0]
00000000002419d8	ldr	x8, [x0]
00000000002419dc	ldr	x8, [x8, #0x20]
00000000002419e0	blr	x8
00000000002419e4	mov	x21, x0
00000000002419e8	sub	x8, x29, #0xb0
00000000002419ec	mov	w1, #0x6
00000000002419f0	mov	w2, #0x0
00000000002419f4	bl	__ZNK10ccMolecule14GetAtomsOfTypeEib
00000000002419f8	mov	x24, x19
00000000002419fc	ldr	x23, [x24, #0x8]!
0000000000241a00	cmp	x23, x19
0000000000241a04	b.eq	0x241b24
0000000000241a08	mov	w22, #0x0
0000000000241a0c	mov	x25, x23
0000000000241a10	ldr	x1, [x25, #0x10]
0000000000241a14	ldr	w26, [x1, #0x408]
0000000000241a18	cmn	w26, #0x1
0000000000241a1c	b.eq	0x241a44
0000000000241a20	tbnz	w22, #0x0, 0x241a44
0000000000241a24	ldr	x8, [x24]
0000000000241a28	cmp	x8, x25
0000000000241a2c	b.eq	0x241a6c
0000000000241a30	ldr	x1, [x8, #0x10]
0000000000241a34	mov	x0, x20
0000000000241a38	mov	x2, x19
0000000000241a3c	bl	__ZN19SNNamedObjectFinder23RemoveFromConsiderationEP15SNParentHydridePNSt3__14listIS1_NS2_9allocatorIS1_EEEE
0000000000241a40	b	0x241a24
0000000000241a44	cmn	w26, #0x1
0000000000241a48	b.ne	0x241a74
0000000000241a4c	eor	w8, w22, #0x1
0000000000241a50	tbnz	w8, #0x0, 0x241a74
0000000000241a54	mov	x0, x20
0000000000241a58	mov	x2, x19
0000000000241a5c	bl	__ZN19SNNamedObjectFinder23RemoveFromConsiderationEP15SNParentHydridePNSt3__14listIS1_NS2_9allocatorIS1_EEEE
0000000000241a60	ldr	x23, [x24]
0000000000241a64	mov	x25, x23
0000000000241a68	b	0x241a78
0000000000241a6c	mov	x23, x25
0000000000241a70	b	0x241a78
0000000000241a74	ldr	x25, [x25, #0x8]
0000000000241a78	cmn	w26, #0x1
0000000000241a7c	cset	w8, ne
0000000000241a80	orr	w22, w22, w8
0000000000241a84	cmp	x25, x19
0000000000241a88	b.ne	0x241a10
0000000000241a8c	cmp	x23, x19
0000000000241a90	b.eq	0x241b24
0000000000241a94	mov	w25, #0x0
0000000000241a98	add	x8, sp, #0x1c8
0000000000241a9c	mov	x0, x21
0000000000241aa0	mov	w1, #0x7
0000000000241aa4	mov	w2, #0x0
0000000000241aa8	bl	__ZNK10ccMolecule14GetAtomsOfTypeEib
0000000000241aac	ldr	x8, [x23, #0x10]
0000000000241ab0	add	x1, x8, #0x410
0000000000241ab4	add	x0, sp, #0x1c8
0000000000241ab8	bl	__ZNK5ccSet10IntersectsERKS_
0000000000241abc	mov	x22, x0
0000000000241ac0	add	x0, sp, #0x1c8
0000000000241ac4	bl	__ZN5ccSetD1Ev
0000000000241ac8	orn	w8, w25, w22
0000000000241acc	tbz	w8, #0x0, 0x241ae0
0000000000241ad0	orn	w8, w22, w25
0000000000241ad4	tbz	w8, #0x0, 0x241b00
0000000000241ad8	add	x8, x23, #0x8
0000000000241adc	b	0x241b14
0000000000241ae0	ldr	x8, [x24]
0000000000241ae4	cmp	x8, x23
0000000000241ae8	b.eq	0x241b18
0000000000241aec	ldr	x1, [x8, #0x10]
0000000000241af0	mov	x0, x20
0000000000241af4	mov	x2, x19
0000000000241af8	bl	__ZN19SNNamedObjectFinder23RemoveFromConsiderationEP15SNParentHydridePNSt3__14listIS1_NS2_9allocatorIS1_EEEE
0000000000241afc	b	0x241ae0
0000000000241b00	ldr	x1, [x23, #0x10]
0000000000241b04	mov	x0, x20
0000000000241b08	mov	x2, x19
0000000000241b0c	bl	__ZN19SNNamedObjectFinder23RemoveFromConsiderationEP15SNParentHydridePNSt3__14listIS1_NS2_9allocatorIS1_EEEE
0000000000241b10	mov	x8, x24
0000000000241b14	ldr	x23, [x8]
0000000000241b18	orr	w25, w25, w22
0000000000241b1c	cmp	x23, x19
0000000000241b20	b.ne	0x241a98
0000000000241b24	bl	__Z32GetHeterocycleHeteroatomPriorityv
0000000000241b28	ldr	x23, [x0]
0000000000241b2c	bl	__Z32GetHeterocycleHeteroatomPriorityv
0000000000241b30	add	x8, x0, #0x8
0000000000241b34	cmp	x23, x8
0000000000241b38	b.eq	0x241c20
0000000000241b3c	ldr	w1, [x23, #0x20]
0000000000241b40	add	x8, sp, #0x1c8
0000000000241b44	mov	x0, x21
0000000000241b48	mov	w2, #0x0
0000000000241b4c	bl	__ZNK10ccMolecule14GetAtomsOfTypeEib
0000000000241b50	ldr	x26, [x19, #0x8]
0000000000241b54	cmp	x26, x19
0000000000241b58	b.eq	0x241be0
0000000000241b5c	mov	w25, #0x0
0000000000241b60	ldr	x8, [x26, #0x10]
0000000000241b64	add	x1, x8, #0x410
0000000000241b68	add	x0, sp, #0x1c8
0000000000241b6c	bl	__ZNK5ccSet10IntersectsERKS_
0000000000241b70	mov	x22, x0
0000000000241b74	orn	w8, w25, w0
0000000000241b78	tbz	w8, #0x0, 0x241b8c
0000000000241b7c	orn	w8, w22, w25
0000000000241b80	tbz	w8, #0x0, 0x241bac
0000000000241b84	add	x8, x26, #0x8
0000000000241b88	b	0x241bc0
0000000000241b8c	ldr	x8, [x24]
0000000000241b90	cmp	x8, x26
0000000000241b94	b.eq	0x241bc4
0000000000241b98	ldr	x1, [x8, #0x10]
0000000000241b9c	mov	x0, x20
0000000000241ba0	mov	x2, x19
0000000000241ba4	bl	__ZN19SNNamedObjectFinder23RemoveFromConsiderationEP15SNParentHydridePNSt3__14listIS1_NS2_9allocatorIS1_EEEE
0000000000241ba8	b	0x241b8c
0000000000241bac	ldr	x1, [x26, #0x10]
0000000000241bb0	mov	x0, x20
0000000000241bb4	mov	x2, x19
0000000000241bb8	bl	__ZN19SNNamedObjectFinder23RemoveFromConsiderationEP15SNParentHydridePNSt3__14listIS1_NS2_9allocatorIS1_EEEE
0000000000241bbc	mov	x8, x24
0000000000241bc0	ldr	x26, [x8]
0000000000241bc4	orr	w25, w25, w22
0000000000241bc8	cmp	x26, x19
0000000000241bcc	b.ne	0x241b60
0000000000241bd0	add	x0, sp, #0x1c8
0000000000241bd4	bl	__ZN5ccSetD1Ev
0000000000241bd8	tbz	w25, #0x0, 0x241be8
0000000000241bdc	b	0x241c20
0000000000241be0	add	x0, sp, #0x1c8
0000000000241be4	bl	__ZN5ccSetD1Ev
0000000000241be8	ldr	x8, [x23, #0x8]
0000000000241bec	mov	x9, x23
0000000000241bf0	cbz	x8, 0x241c08
0000000000241bf4	ldr	x9, [x8]
0000000000241bf8	mov	x23, x8
0000000000241bfc	mov	x8, x9
0000000000241c00	cbnz	x9, 0x241bf4
0000000000241c04	b	0x241b2c
0000000000241c08	ldr	x23, [x9, #0x10]
0000000000241c0c	ldr	x8, [x23]
0000000000241c10	cmp	x8, x9
0000000000241c14	mov	x9, x23
0000000000241c18	b.ne	0x241c08
0000000000241c1c	b	0x241b2c
0000000000241c20	ldr	x26, [x19, #0x8]
0000000000241c24	cmp	x26, x19
0000000000241c28	b.eq	0x241f94
0000000000241c2c	mov	w25, #0x0
0000000000241c30	add	x0, sp, #0x1c8
0000000000241c34	mov	w1, #-0x1
0000000000241c38	bl	__ZN5ccSetC1Ei
0000000000241c3c	ldr	x0, [x26, #0x10]
0000000000241c40	ldr	x8, [x0]
0000000000241c44	ldr	x8, [x8, #0xf0]
0000000000241c48	mov	w1, #0x1
0000000000241c4c	blr	x8
0000000000241c50	ldr	w8, [x0, #0x50]
0000000000241c54	cmn	w8, #0x1
0000000000241c58	b.eq	0x241cc4
0000000000241c5c	ldr	x0, [x26, #0x10]
0000000000241c60	ldr	x8, [x0]
0000000000241c64	ldr	x8, [x8, #0xf0]
0000000000241c68	mov	w1, #0x1
0000000000241c6c	blr	x8
0000000000241c70	mov	x1, x0
0000000000241c74	add	x8, sp, #0x118
0000000000241c78	mov	x0, x21
0000000000241c7c	bl	__Z10ccAlpha_AARK10ccMoleculeRK5ccSet
0000000000241c80	ldr	x0, [x26, #0x10]
0000000000241c84	ldr	x8, [x0]
0000000000241c88	ldr	x8, [x8, #0xf0]
0000000000241c8c	mov	w1, #0x1
0000000000241c90	blr	x8
0000000000241c94	mov	x1, x0
0000000000241c98	add	x8, sp, #0x170
0000000000241c9c	add	x0, sp, #0x118
0000000000241ca0	bl	__ZNK5ccSetmiERKS_
0000000000241ca4	add	x0, sp, #0x1c8
0000000000241ca8	add	x1, sp, #0x170
0000000000241cac	bl	__ZN5ccSetaSERKS_
0000000000241cb0	add	x0, sp, #0x170
0000000000241cb4	bl	__ZN5ccSetD1Ev
0000000000241cb8	add	x0, sp, #0x118
0000000000241cbc	bl	__ZN5ccSetD1Ev
0000000000241cc0	b	0x241ce4
0000000000241cc4	ldr	x8, [x26, #0x10]
0000000000241cc8	add	x0, x8, #0x308
0000000000241ccc	mov	w1, #-0x1
0000000000241cd0	bl	__ZNK5ccSet7NextMemEi
0000000000241cd4	mov	x1, x0
0000000000241cd8	add	x0, sp, #0x1c8
0000000000241cdc	mov	w2, #0x1
0000000000241ce0	bl	__ZN5ccSet6SetMemEib
0000000000241ce4	add	x0, sp, #0x170
0000000000241ce8	mov	w1, #-0x1
0000000000241cec	bl	__ZN5ccSetC1Ei
0000000000241cf0	add	x0, sp, #0x1c8
0000000000241cf4	mov	w1, #-0x1
0000000000241cf8	bl	__ZNK5ccSet7NextMemEi
0000000000241cfc	mov	x22, x0
0000000000241d00	cmn	w22, #0x1
0000000000241d04	b.eq	0x241d40
0000000000241d08	mov	x0, x21
0000000000241d0c	mov	w1, #0x0
0000000000241d10	bl	__ZNK10ccMolecule11GetRingInfoEN10ccRingInfo14PerceptionTypeE
0000000000241d14	mov	x1, x22
0000000000241d18	bl	__ZNK10ccRingInfo14GetAtomsRBlockEi
0000000000241d1c	mov	x1, x0
0000000000241d20	add	x0, sp, #0x170
0000000000241d24	mov	w2, #0x1
0000000000241d28	bl	__ZN5ccSet6SetMemEib
0000000000241d2c	add	x0, sp, #0x1c8
0000000000241d30	mov	x1, x22
0000000000241d34	bl	__ZNK5ccSet7NextMemEi
0000000000241d38	mov	x22, x0
0000000000241d3c	b	0x241d00
0000000000241d40	add	x0, sp, #0x170
0000000000241d44	mov	w1, #-0x1
0000000000241d48	bl	__ZNK5ccSet7NextMemEi
0000000000241d4c	mov	x22, x0
0000000000241d50	cmn	w0, #0x1
0000000000241d54	b.eq	0x241db8
0000000000241d58	mov	w27, #0x0
0000000000241d5c	mov	x0, x21
0000000000241d60	mov	w1, #0x0
0000000000241d64	bl	__ZNK10ccMolecule11GetRingInfoEN10ccRingInfo14PerceptionTypeE
0000000000241d68	add	x8, sp, #0x118
0000000000241d6c	mov	x1, x22
0000000000241d70	mov	w2, #0x1
0000000000241d74	bl	__ZNK10ccRingInfo15GetRBlocksRingsEiNS_8RingTypeE
0000000000241d78	ldr	w23, [sp, #0x16c]
0000000000241d7c	tbz	w23, #0x1f, 0x241d90
0000000000241d80	add	x0, sp, #0x118
0000000000241d84	bl	__ZNK5ccSet14CountTotalBitsEv
0000000000241d88	mov	x23, x0
0000000000241d8c	str	w0, [sp, #0x16c]
0000000000241d90	add	x0, sp, #0x118
; ... (truncated 657 instructions)
```

### `SNNamedObjectFinder::GetFunctionalMatchesOnChain(SNFunctionalNameSyntax const*, std::__1::vector<SNQueryMatch, std::__1::allocator<SNQueryMatch>> const&, SNParentHydride*) const`

- **符号原名**：`__ZNK19SNNamedObjectFinder27GetFunctionalMatchesOnChainEPK22SNFunctionalNameSyntaxRKNSt3__16vectorI12SNQueryMatchNS3_9allocatorIS5_EEEEP15SNParentHydride`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：762 行

```asm
000000000024095c	stp	x28, x27, [sp, #-0x60]!
0000000000240960	stp	x26, x25, [sp, #0x10]
0000000000240964	stp	x24, x23, [sp, #0x20]
0000000000240968	stp	x22, x21, [sp, #0x30]
000000000024096c	stp	x20, x19, [sp, #0x40]
0000000000240970	stp	x29, x30, [sp, #0x50]
0000000000240974	add	x29, sp, #0x50
0000000000240978	sub	sp, sp, #0x270
000000000024097c	mov	x19, x3
0000000000240980	mov	x26, x2
0000000000240984	str	x1, [sp, #0x38]
0000000000240988	str	x0, [sp, #0x10]
000000000024098c	ldr	x0, [x0, #0x2c0]
0000000000240990	ldr	x8, [x0]
0000000000240994	ldr	x8, [x8, #0x20]
0000000000240998	blr	x8
000000000024099c	mov	x22, x0
00000000002409a0	stp	xzr, xzr, [x29, #-0x80]
00000000002409a4	add	x1, x19, #0x410
00000000002409a8	stur	xzr, [x29, #-0x70]
00000000002409ac	sub	x0, x29, #0xd8
00000000002409b0	str	x1, [sp, #0x28]
00000000002409b4	bl	__ZN5ccSetC1ERKS_
00000000002409b8	ldr	w23, [x19, #0x35c]
00000000002409bc	tbz	w23, #0x1f, 0x2409d0
00000000002409c0	add	x0, x19, #0x308
00000000002409c4	bl	__ZNK5ccSet14CountTotalBitsEv
00000000002409c8	mov	x23, x0
00000000002409cc	str	w0, [x19, #0x35c]
00000000002409d0	ldr	x0, [sp, #0x38]
00000000002409d4	ldr	x8, [x0]
00000000002409d8	ldr	x8, [x8, #0x58]
00000000002409dc	blr	x8
00000000002409e0	str	w0, [sp, #0x34]
00000000002409e4	mov	x0, x19
00000000002409e8	bl	__ZN15SNParentHydride19ClearPrincipalGroupEv
00000000002409ec	ldr	x20, [x19, #0x550]
00000000002409f0	ldr	x8, [x19, #0x558]
00000000002409f4	cmp	x20, x8
00000000002409f8	b.eq	0x240a0c
00000000002409fc	ldr	x0, [x20]
0000000000240a00	bl	__ZN15SNParentHydride19ClearPrincipalGroupEv
0000000000240a04	add	x20, x20, #0x8
0000000000240a08	b	0x2409f0
0000000000240a0c	ldp	x8, x9, [x26]
0000000000240a10	cmp	x8, x9
0000000000240a14	b.eq	0x240aec
0000000000240a18	ldr	x9, [sp, #0x10]
0000000000240a1c	add	x27, x9, #0x1f8
0000000000240a20	add	x28, x8, #0x10
0000000000240a24	ldur	w20, [x28, #-0x4]
0000000000240a28	str	w20, [sp, #0x178]
0000000000240a2c	tbnz	w20, #0x1f, 0x240a5c
0000000000240a30	ldr	x8, [x22]
0000000000240a34	ldr	x8, [x8, #0x130]
0000000000240a38	mov	x0, x22
0000000000240a3c	blr	x8
0000000000240a40	cmp	w0, w20
0000000000240a44	ccmp	w23, #0x0, #0x4, gt
0000000000240a48	b.eq	0x240a5c
0000000000240a4c	ldr	w1, [sp, #0x178]
0000000000240a50	sub	x0, x29, #0xd8
0000000000240a54	bl	__ZNK5ccSet5IsMemEi
0000000000240a58	tbz	w0, #0x0, 0x240a80
0000000000240a5c	sub	x1, x28, #0x10
0000000000240a60	sub	x0, x29, #0x80
0000000000240a64	bl	__ZNSt3__16vectorI12SNQueryMatchNS_9allocatorIS1_EEE9push_backB8ue170006ERKS1_
0000000000240a68	ldr	x8, [x26, #0x8]
0000000000240a6c	add	x9, x28, #0x170
0000000000240a70	add	x28, x28, #0x180
0000000000240a74	cmp	x9, x8
0000000000240a78	b.ne	0x240a24
0000000000240a7c	b	0x240ae8
0000000000240a80	ldr	w8, [sp, #0x34]
0000000000240a84	tbz	w8, #0x0, 0x240a68
0000000000240a88	ldr	w1, [sp, #0x178]
0000000000240a8c	mov	x0, x27
0000000000240a90	bl	__ZNK5ccSet5IsMemEi
0000000000240a94	tbnz	w0, #0x0, 0x240a68
0000000000240a98	add	x8, sp, #0x40
0000000000240a9c	add	x1, sp, #0x178
0000000000240aa0	mov	x0, x22
0000000000240aa4	bl	__Z10ccAlpha_AARK10ccMoleculeRKi
0000000000240aa8	sub	x0, x29, #0xd8
0000000000240aac	add	x1, sp, #0x40
0000000000240ab0	bl	__ZNK5ccSet16IntersectionSizeERKS_
0000000000240ab4	cbz	w0, 0x240adc
0000000000240ab8	sub	x0, x29, #0xd8
0000000000240abc	mov	x1, x28
0000000000240ac0	bl	__ZNK5ccSet16IntersectionSizeERKS_
0000000000240ac4	mov	x21, x0
0000000000240ac8	add	x0, sp, #0x40
0000000000240acc	bl	__ZN5ccSetD1Ev
0000000000240ad0	cmp	w21, #0x0
0000000000240ad4	b.gt	0x240a68
0000000000240ad8	b	0x240a5c
0000000000240adc	add	x0, sp, #0x40
0000000000240ae0	bl	__ZN5ccSetD1Ev
0000000000240ae4	b	0x240a68
0000000000240ae8	ldr	x20, [x19, #0x558]
0000000000240aec	str	w23, [sp, #0xc]
0000000000240af0	stp	xzr, xzr, [x29, #-0xf0]
0000000000240af4	stur	xzr, [x29, #-0xe0]
0000000000240af8	ldp	x24, x23, [x29, #-0x80]
0000000000240afc	ldr	x21, [x19, #0x550]
0000000000240b00	ldr	x0, [sp, #0x38]
0000000000240b04	ldr	x8, [x0]
0000000000240b08	ldr	x8, [x8, #0x68]
0000000000240b0c	blr	x8
0000000000240b10	ldp	x8, x9, [x29, #-0x80]
0000000000240b14	cmp	x8, x9
0000000000240b18	b.eq	0x240cd4
0000000000240b1c	mov	x26, x0
0000000000240b20	sub	x9, x23, x24
0000000000240b24	asr	x9, x9, #7
0000000000240b28	mov	x10, #-0x5555555555555556
0000000000240b2c	movk	x10, #0xaaab
0000000000240b30	mul	x9, x9, x10
0000000000240b34	sub	x10, x20, x21
0000000000240b38	mov	x11, #0x100000000
0000000000240b3c	add	x10, x11, x10, lsl #29
0000000000240b40	asr	x10, x10, #32
0000000000240b44	ldr	w23, [x19, #0x1c8]
0000000000240b48	ldr	w11, [sp, #0x34]
0000000000240b4c	eor	w24, w11, #0x1
0000000000240b50	add	x27, x8, #0x68
0000000000240b54	udiv	x8, x9, x10
0000000000240b58	str	x8, [sp, #0x20]
0000000000240b5c	ldur	w28, [x27, #-0x5c]
0000000000240b60	tbnz	w28, #0x1f, 0x240b9c
0000000000240b64	ldr	x8, [x22]
0000000000240b68	ldr	x8, [x8, #0x130]
0000000000240b6c	mov	x0, x22
0000000000240b70	blr	x8
0000000000240b74	cmp	w0, w28
0000000000240b78	b.le	0x240b9c
0000000000240b7c	ldr	x8, [x22]
0000000000240b80	ldr	x8, [x8, #0x198]
0000000000240b84	mov	x0, x22
0000000000240b88	mov	x1, x28
0000000000240b8c	blr	x8
0000000000240b90	ldr	w25, [x0, #0x14]
0000000000240b94	mov	w20, #0x1
0000000000240b98	b	0x240ba4
0000000000240b9c	mov	w20, #0x0
0000000000240ba0	mov	w25, #0x0
0000000000240ba4	ldr	x0, [sp, #0x38]
0000000000240ba8	ldr	x8, [x0]
0000000000240bac	ldr	x8, [x8, #0x58]
0000000000240bb0	blr	x8
0000000000240bb4	tbnz	w0, #0x0, 0x240c28
0000000000240bb8	sub	x21, x27, #0x58
0000000000240bbc	ldur	w0, [x27, #-0x4]
0000000000240bc0	tbz	w0, #0x1f, 0x240bd0
0000000000240bc4	mov	x0, x21
0000000000240bc8	bl	__ZNK5ccSet14CountTotalBitsEv
0000000000240bcc	stur	w0, [x27, #-0x4]
0000000000240bd0	cmp	w0, #0x1
0000000000240bd4	b.ne	0x240c28
0000000000240bd8	add	x8, sp, #0x40
0000000000240bdc	mov	x0, x22
0000000000240be0	mov	x1, x21
0000000000240be4	bl	__Z10ccAlpha_AARK10ccMoleculeRK5ccSet
0000000000240be8	add	x8, sp, #0x178
0000000000240bec	add	x0, sp, #0x40
0000000000240bf0	ldr	x1, [sp, #0x28]
0000000000240bf4	bl	__ZNK5ccSetanERKS_
0000000000240bf8	ldr	w21, [sp, #0x1cc]
0000000000240bfc	tbz	w21, #0x1f, 0x240c10
0000000000240c00	add	x0, sp, #0x178
0000000000240c04	bl	__ZNK5ccSet14CountTotalBitsEv
0000000000240c08	mov	x21, x0
0000000000240c0c	str	w0, [sp, #0x1cc]
0000000000240c10	add	x0, sp, #0x178
0000000000240c14	bl	__ZN5ccSetD1Ev
0000000000240c18	add	x0, sp, #0x40
0000000000240c1c	bl	__ZN5ccSetD1Ev
0000000000240c20	cmp	w21, #0x1
0000000000240c24	b.gt	0x240cc0
0000000000240c28	ldr	x8, [x19]
0000000000240c2c	ldr	x8, [x8, #0x30]
0000000000240c30	mov	x0, x19
0000000000240c34	blr	x8
0000000000240c38	cmp	w23, #0x6b
0000000000240c3c	cset	w8, eq
0000000000240c40	orr	w8, w0, w8
0000000000240c44	orr	w8, w8, w24
0000000000240c48	orr	w8, w8, w26
0000000000240c4c	tbnz	w8, #0x0, 0x240cb4
0000000000240c50	cbz	w20, 0x240c74
0000000000240c54	sub	x0, x29, #0xd8
0000000000240c58	mov	x1, x28
0000000000240c5c	bl	__ZNK5ccSet5IsMemEi
0000000000240c60	cbz	w0, 0x240c7c
0000000000240c64	ldr	x8, [sp, #0x20]
0000000000240c68	cmp	x8, #0x2
0000000000240c6c	b.ls	0x240cb4
0000000000240c70	b	0x240cc0
0000000000240c74	mov	w0, #0x0
0000000000240c78	b	0x240c88
0000000000240c7c	mov	x0, x27
0000000000240c80	mov	x1, x28
0000000000240c84	bl	__ZNK5ccSet5IsMemEi
0000000000240c88	ldp	x9, x8, [x29, #-0x80]
0000000000240c8c	sub	x8, x8, x9
0000000000240c90	asr	x8, x8, #7
0000000000240c94	mov	x9, #-0x5555555555555556
0000000000240c98	movk	x9, #0xaaab
0000000000240c9c	mul	x8, x8, x9
0000000000240ca0	cmp	x8, #0x2
0000000000240ca4	b.hi	0x240cb4
0000000000240ca8	tbnz	w0, #0x0, 0x240cc0
0000000000240cac	cmp	w25, #0x6
0000000000240cb0	b.eq	0x240cc0
0000000000240cb4	sub	x1, x27, #0x68
0000000000240cb8	sub	x0, x29, #0xf0
0000000000240cbc	bl	__ZNSt3__16vectorI12SNQueryMatchNS_9allocatorIS1_EEE9push_backB8ue170006ERKS1_
0000000000240cc0	ldur	x8, [x29, #-0x78]
0000000000240cc4	add	x9, x27, #0x118
0000000000240cc8	add	x27, x27, #0x180
0000000000240ccc	cmp	x9, x8
0000000000240cd0	b.ne	0x240b5c
0000000000240cd4	ldp	x25, x23, [x29, #-0xf0]
0000000000240cd8	ldr	x20, [x19, #0x558]
0000000000240cdc	ldr	x21, [x19, #0x550]
0000000000240ce0	add	x8, sp, #0x160
0000000000240ce4	add	x24, x8, #0x8
0000000000240ce8	stp	xzr, xzr, [sp, #0x168]
0000000000240cec	str	x24, [sp, #0x160]
0000000000240cf0	ldr	x8, [sp, #0x10]
0000000000240cf4	ldr	x1, [x8, #0x2c0]
0000000000240cf8	ldr	x0, [sp, #0x38]
0000000000240cfc	ldr	x8, [x0]
0000000000240d00	ldr	x8, [x8, #0x78]
0000000000240d04	sub	x2, x29, #0xf0
0000000000240d08	blr	x8
0000000000240d0c	ldp	x26, x8, [x29, #-0xf0]
0000000000240d10	cmp	x26, x8
0000000000240d14	b.eq	0x24127c
0000000000240d18	sub	x8, x23, x25
0000000000240d1c	asr	x8, x8, #7
0000000000240d20	mov	x9, #-0x5555555555555556
0000000000240d24	movk	x9, #0xaaab
0000000000240d28	mul	x8, x8, x9
0000000000240d2c	sub	x9, x20, x21
0000000000240d30	mov	x10, #0x100000000
0000000000240d34	add	x9, x10, x9, lsl #29
0000000000240d38	asr	x9, x9, #32
0000000000240d3c	ldr	w10, [sp, #0x34]
0000000000240d40	and	w10, w10, w0
; ... (truncated 512 instructions)
```

### `SNNamedObjectFinder::GetChalcogenMatches(ccMolecule const&, std::__1::map<molecularBaseType, std::__1::vector<SNQueryMatch, std::__1::allocator<SNQueryMatch>>, std::__1::less<molecularBaseType>, std::__1::allocator<std::__1::pair<molecularBaseType const, std::__1::vector<SNQueryMatch, std::__1::allocator<SNQueryMatch>>>>>&)`

- **符号原名**：`__ZN19SNNamedObjectFinder19GetChalcogenMatchesERK10ccMoleculeRNSt3__13mapI17molecularBaseTypeNS3_6vectorI12SNQueryMatchNS3_9allocatorIS7_EEEENS3_4lessIS5_EENS8_INS3_4pairIKS5_SA_EEEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：714 行

```asm
000000000023d720	stp	x28, x27, [sp, #-0x60]!
000000000023d724	stp	x26, x25, [sp, #0x10]
000000000023d728	stp	x24, x23, [sp, #0x20]
000000000023d72c	stp	x22, x21, [sp, #0x30]
000000000023d730	stp	x20, x19, [sp, #0x40]
000000000023d734	stp	x29, x30, [sp, #0x50]
000000000023d738	add	x29, sp, #0x50
000000000023d73c	sub	sp, sp, #0x480
000000000023d740	str	x2, [sp, #0x18]
000000000023d744	mov	x20, x1
000000000023d748	mov	x21, x0
000000000023d74c	stp	xzr, xzr, [x29, #-0x70]
000000000023d750	stur	xzr, [x29, #-0x60]
000000000023d754	sub	x0, x29, #0xc8
000000000023d758	mov	w1, #-0x1
000000000023d75c	bl	__ZN5ccSetC1Ei
000000000023d760	stp	xzr, xzr, [x29, #-0xf8]
000000000023d764	sub	x19, x29, #0xf8
000000000023d768	add	x8, x19, #0x20
000000000023d76c	stp	xzr, xzr, [x29, #-0xd8]
000000000023d770	stp	xzr, x8, [x29, #-0xe8]
000000000023d774	ldr	x0, [x21, #0x2c0]
000000000023d778	ldr	x8, [x0]
000000000023d77c	ldr	x8, [x8, #0x10]
000000000023d780	blr	x8
000000000023d784	cbz	w0, 0x23d7a8
000000000023d788	ldr	x0, [x21, #0x2c0]
000000000023d78c	ldr	x8, [x0]
000000000023d790	ldr	x8, [x8, #0x220]
000000000023d794	blr	x8
000000000023d798	mov	x1, x0
000000000023d79c	add	x0, sp, #0x380
000000000023d7a0	bl	__ZN5ccSetC1ERKS_
000000000023d7a4	b	0x23d7b4
000000000023d7a8	add	x0, sp, #0x380
000000000023d7ac	mov	w1, #-0x1
000000000023d7b0	bl	__ZN5ccSetC1Ei
000000000023d7b4	ldr	w8, [sp, #0x3d0]
000000000023d7b8	cmn	w8, #0x1
000000000023d7bc	b.eq	0x23d7ec
000000000023d7c0	ldr	x22, [x21, #0x2c0]
000000000023d7c4	add	x0, sp, #0x380
000000000023d7c8	mov	w1, #-0x1
000000000023d7cc	bl	__ZNK5ccSet7NextMemEi
000000000023d7d0	mov	x1, x0
000000000023d7d4	ldr	x8, [x22]
000000000023d7d8	ldr	x8, [x8, #0x188]
000000000023d7dc	mov	x0, x22
000000000023d7e0	blr	x8
000000000023d7e4	str	w0, [sp, #0x24]
000000000023d7e8	b	0x23d7f0
000000000023d7ec	str	wzr, [sp, #0x24]
000000000023d7f0	mov	w22, #0x0
000000000023d7f4	add	x8, x19, #0x18
000000000023d7f8	str	x8, [sp, #0x10]
000000000023d7fc	add	x8, x21, #0x1f8
000000000023d800	str	x8, [sp, #0x28]
000000000023d804	mov	w26, #0x1
000000000023d808	mov	x25, #0x100
000000000023d80c	movk	x25, #0x1, lsl #16
000000000023d810	movk	x25, #0x4, lsl #32
000000000023d814	movk	x25, #0x10, lsl #48
000000000023d818	ldr	w19, [sp, #0x24]
000000000023d81c	str	w22, [sp, #0x37c]
000000000023d820	ldr	x8, [x20]
000000000023d824	ldr	x8, [x8, #0x130]
000000000023d828	mov	x0, x20
000000000023d82c	blr	x8
000000000023d830	cmp	w22, w0
000000000023d834	b.ge	0x23e098
000000000023d838	ldr	w1, [sp, #0x37c]
000000000023d83c	ldr	x8, [x20]
000000000023d840	ldr	x8, [x8, #0x198]
000000000023d844	mov	x0, x20
000000000023d848	blr	x8
000000000023d84c	ldr	w23, [x0, #0x14]
000000000023d850	bl	__Z11csGetPTablev
000000000023d854	cmp	w23, #0x34
000000000023d858	lsl	x8, x26, x23
000000000023d85c	and	x8, x8, x25
000000000023d860	ccmp	x8, #0x0, #0x4, ls
000000000023d864	b.eq	0x23d988
000000000023d868	ldr	x0, [x21, #0x2c0]
000000000023d86c	ldr	x8, [x0]
000000000023d870	ldr	x8, [x8, #0x1f8]
000000000023d874	blr	x8
000000000023d878	add	x8, sp, #0x140
000000000023d87c	bl	__Z29ccAtomsWithNonStandardValenceRK10ccMolecule
000000000023d880	ldr	x0, [x21, #0x2c0]
000000000023d884	ldr	x8, [x0]
000000000023d888	ldr	x8, [x8, #0x178]
000000000023d88c	add	x1, sp, #0x37c
000000000023d890	blr	x8
000000000023d894	mov	x1, x0
000000000023d898	add	x0, sp, #0x140
000000000023d89c	bl	__ZNK5ccSet5IsMemEi
000000000023d8a0	mov	x27, x0
000000000023d8a4	add	x0, sp, #0x140
000000000023d8a8	bl	__ZN5ccSetD1Ev
000000000023d8ac	tbnz	w27, #0x0, 0x23deb4
000000000023d8b0	add	x1, sp, #0x37c
000000000023d8b4	mov	x0, x20
000000000023d8b8	bl	__Z14ccIsAtomInRingRK10ccMoleculeRKi
000000000023d8bc	tbnz	w0, #0x0, 0x23deb4
000000000023d8c0	ldr	w1, [sp, #0x37c]
000000000023d8c4	ldr	x0, [sp, #0x28]
000000000023d8c8	bl	__ZNK5ccSet5IsMemEi
000000000023d8cc	tbnz	w0, #0x0, 0x23deb4
000000000023d8d0	add	x8, sp, #0x140
000000000023d8d4	add	x1, sp, #0x37c
000000000023d8d8	mov	x0, x20
000000000023d8dc	bl	__Z10ccAlpha_AARK10ccMoleculeRKi
000000000023d8e0	add	x8, sp, #0x2c8
000000000023d8e4	mov	x0, x20
000000000023d8e8	mov	w1, #0x1
000000000023d8ec	bl	__Z22GetNonStandardIsotopesRK10ccMoleculei
000000000023d8f0	add	x8, sp, #0x320
000000000023d8f4	add	x0, sp, #0x140
000000000023d8f8	add	x1, sp, #0x2c8
000000000023d8fc	bl	__ZNK5ccSetmiERKS_
000000000023d900	add	x0, sp, #0x2c8
000000000023d904	bl	__ZN5ccSetD1Ev
000000000023d908	add	x0, sp, #0x140
000000000023d90c	bl	__ZN5ccSetD1Ev
000000000023d910	ldr	w27, [sp, #0x374]
000000000023d914	tbz	w27, #0x1f, 0x23d928
000000000023d918	add	x0, sp, #0x320
000000000023d91c	bl	__ZNK5ccSet14CountTotalBitsEv
000000000023d920	mov	x27, x0
000000000023d924	str	w0, [sp, #0x374]
000000000023d928	cmp	w27, #0x1
000000000023d92c	b.lt	0x23deac
000000000023d930	cbz	w19, 0x23d994
000000000023d934	cmp	w19, #0x1
000000000023d938	b.lt	0x23d9d4
000000000023d93c	ldr	w28, [sp, #0x37c]
000000000023d940	add	x0, sp, #0x320
000000000023d944	mov	w1, #-0x1
000000000023d948	bl	__ZNK5ccSet7NextMemEi
000000000023d94c	mov	x2, x0
000000000023d950	mov	x0, x20
000000000023d954	mov	x1, x28
000000000023d958	bl	__Z10ccFindBondRK10ccMoleculeii
000000000023d95c	mov	x1, x0
000000000023d960	ldr	x8, [x20]
000000000023d964	ldr	x8, [x8, #0x1a8]
000000000023d968	mov	x0, x20
000000000023d96c	blr	x8
000000000023d970	ldr	w8, [x0, #0x1c]
000000000023d974	add	w8, w8, w19
000000000023d978	cmp	w8, #0x2
000000000023d97c	b.gt	0x23deac
000000000023d980	mov	w22, #0x1
000000000023d984	b	0x23d9d8
000000000023d988	cmp	w23, #0x54
000000000023d98c	b.eq	0x23d868
000000000023d990	b	0x23deb4
000000000023d994	ldr	w28, [sp, #0x37c]
000000000023d998	add	x0, sp, #0x320
000000000023d99c	mov	w1, #-0x1
000000000023d9a0	bl	__ZNK5ccSet7NextMemEi
000000000023d9a4	mov	x2, x0
000000000023d9a8	mov	x0, x20
000000000023d9ac	mov	x1, x28
000000000023d9b0	bl	__Z10ccFindBondRK10ccMoleculeii
000000000023d9b4	mov	x1, x0
000000000023d9b8	ldr	x8, [x20]
000000000023d9bc	ldr	x8, [x8, #0x1a8]
000000000023d9c0	mov	x0, x20
000000000023d9c4	blr	x8
000000000023d9c8	ldr	w8, [x0, #0x1c]
000000000023d9cc	cmp	w8, #0x1
000000000023d9d0	b.ne	0x23deac
000000000023d9d4	mov	w22, #0x0
000000000023d9d8	add	x1, sp, #0x37c
000000000023d9dc	mov	x0, x20
000000000023d9e0	bl	__Z23ccSumOfBondOrdersToAtomRK10ccMoleculeRKi
000000000023d9e4	cmp	w0, #0x2
000000000023d9e8	b.gt	0x23deac
000000000023d9ec	ldr	w1, [sp, #0x37c]
000000000023d9f0	ldr	x8, [x20]
000000000023d9f4	ldr	x8, [x8, #0x198]
000000000023d9f8	mov	x0, x20
000000000023d9fc	blr	x8
000000000023da00	ldr	w19, [x0, #0x30]
000000000023da04	mov	x0, x20
000000000023da08	bl	__ZNK10ccMolecule14GetValenceInfoEv
000000000023da0c	add	x0, sp, #0x2c8
000000000023da10	mov	w1, #-0x1
000000000023da14	bl	__ZN5ccSetC1Ei
000000000023da18	ldr	w1, [sp, #0x37c]
000000000023da1c	add	x0, sp, #0x2c8
000000000023da20	mov	w2, #0x1
000000000023da24	bl	__ZN5ccSet6SetMemEib
000000000023da28	add	x0, sp, #0x320
000000000023da2c	mov	w1, #-0x1
000000000023da30	bl	__ZNK5ccSet7NextMemEi
000000000023da34	mov	x1, x0
000000000023da38	str	w1, [sp, #0x2c4]
000000000023da3c	ldr	x8, [x20]
000000000023da40	ldr	x8, [x8, #0x198]
000000000023da44	mov	x0, x20
000000000023da48	blr	x8
000000000023da4c	ldr	w8, [x0, #0x14]
000000000023da50	str	x8, [sp, #0x8]
000000000023da54	ldr	w1, [sp, #0x2c4]
000000000023da58	ldr	x8, [x20]
000000000023da5c	ldr	x8, [x8, #0x198]
000000000023da60	mov	x0, x20
000000000023da64	blr	x8
000000000023da68	ldr	w24, [x0, #0x30]
000000000023da6c	add	x1, sp, #0x2c4
000000000023da70	mov	x0, x20
000000000023da74	bl	__Z14ccIsAtomInRingRK10ccMoleculeRKi
000000000023da78	mov	x28, x0
000000000023da7c	mov	w8, #0x6d
000000000023da80	str	w8, [sp, #0x2c0]
000000000023da84	cbz	w19, 0x23daf8
000000000023da88	cmn	w19, #0x1
000000000023da8c	ldr	w19, [sp, #0x24]
000000000023da90	b.ne	0x23dea4
000000000023da94	cmp	w27, #0x1
000000000023da98	ldr	x27, [sp, #0x8]
000000000023da9c	b.eq	0x23daa8
000000000023daa0	mov	w0, #0x3f5
000000000023daa4	bl	__Z16ThrowSNExceptioni
000000000023daa8	cmp	w27, #0x7
000000000023daac	b.ne	0x23dc28
000000000023dab0	cmp	w24, #0x1
000000000023dab4	b.ne	0x23dc28
000000000023dab8	add	x1, sp, #0x2c4
000000000023dabc	mov	x0, x20
000000000023dac0	mov	w2, #0x3
000000000023dac4	mov	w3, #-0x1
000000000023dac8	bl	__Z24ccHasAttachedBondOfOrderRK10ccMoleculeRKiii
000000000023dacc	cmn	w0, #0x1
000000000023dad0	b.ne	0x23dc44
000000000023dad4	add	x1, sp, #0x2c4
000000000023dad8	mov	x0, x20
000000000023dadc	mov	w2, #0x2
000000000023dae0	mov	w3, #-0x1
000000000023dae4	bl	__Z24ccHasAttachedBondOfOrderRK10ccMoleculeRKiii
000000000023dae8	cmn	w0, #0x1
000000000023daec	b.eq	0x23ddf4
000000000023daf0	mov	w8, #0x10
000000000023daf4	b	0x23ddf8
000000000023daf8	mov	w24, #0x0
000000000023dafc	mov	w8, #-0x1
000000000023db00	str	w8, [sp, #0xe8]
000000000023db04	str	wzr, [sp, #0x140]
; ... (truncated 464 instructions)
```

### `SNNamedObjectFinder::FindLongestLocalChain(int const&, int const&, ccSet const&, std::__1::list<std::__1::vector<int, std::__1::allocator<int>>, std::__1::allocator<std::__1::vector<int, std::__1::allocator<int>>>>&, std::__1::vector<int, std::__1::allocator<int>>&)`

- **符号原名**：`__ZN19SNNamedObjectFinder21FindLongestLocalChainERKiS1_RK5ccSetRNSt3__14listINS5_6vectorIiNS5_9allocatorIiEEEENS8_ISA_EEEERSA_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：669 行

```asm
0000000000254020	sub	sp, sp, #0x140
0000000000254024	stp	x28, x27, [sp, #0xe0]
0000000000254028	stp	x26, x25, [sp, #0xf0]
000000000025402c	stp	x24, x23, [sp, #0x100]
0000000000254030	stp	x22, x21, [sp, #0x110]
0000000000254034	stp	x20, x19, [sp, #0x120]
0000000000254038	stp	x29, x30, [sp, #0x130]
000000000025403c	add	x29, sp, #0x130
0000000000254040	mov	x21, x5
0000000000254044	mov	x19, x4
0000000000254048	mov	x20, x3
000000000025404c	mov	x23, x2
0000000000254050	mov	x24, x1
0000000000254054	mov	x22, x0
0000000000254058	ldr	w8, [x1]
000000000025405c	ldr	w9, [x2]
0000000000254060	bfi	x8, x9, #32, #32
0000000000254064	stur	x8, [x29, #-0x60]
0000000000254068	add	x25, x0, #0x2c8
000000000025406c	sub	x1, x29, #0x60
0000000000254070	mov	x0, x25
0000000000254074	bl	__ZNSt3__16__treeINS_4pairIiiEENS_4lessIS2_EENS_9allocatorIS2_EEE4findIS2_EENS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEERKT_
0000000000254078	add	x8, x22, #0x2d0
000000000025407c	cmp	x8, x0
0000000000254080	b.eq	0x2540a4
0000000000254084	ldp	x29, x30, [sp, #0x130]
0000000000254088	ldp	x20, x19, [sp, #0x120]
000000000025408c	ldp	x22, x21, [sp, #0x110]
0000000000254090	ldp	x24, x23, [sp, #0x100]
0000000000254094	ldp	x26, x25, [sp, #0xf0]
0000000000254098	ldp	x28, x27, [sp, #0xe0]
000000000025409c	add	sp, sp, #0x140
00000000002540a0	ret
00000000002540a4	sub	x1, x29, #0x60
00000000002540a8	sub	x2, x29, #0x60
00000000002540ac	mov	x0, x25
00000000002540b0	bl	__ZNSt3__16__treeINS_4pairIiiEENS_4lessIS2_EENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS1_INS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
00000000002540b4	ldr	w9, [x24]
00000000002540b8	ldr	w8, [x23]
00000000002540bc	stp	w8, w9, [x29, #-0x68]
00000000002540c0	ldr	x0, [x22, #0x2c0]
00000000002540c4	ldr	x8, [x0]
00000000002540c8	ldr	x8, [x8, #0x20]
00000000002540cc	blr	x8
00000000002540d0	mov	x23, x0
00000000002540d4	ldr	x0, [x22, #0x2c0]
00000000002540d8	ldr	x8, [x0]
00000000002540dc	ldr	x8, [x8, #0x20]
00000000002540e0	blr	x8
00000000002540e4	bl	__ZN3S2N12CheckTimeoutERK10ccMolecule
00000000002540e8	ldr	x0, [x22, #0x2c0]
00000000002540ec	ldr	x8, [x0]
00000000002540f0	ldr	x8, [x8, #0x10]
00000000002540f4	blr	x8
00000000002540f8	tbnz	w0, #0x0, 0x2541dc
00000000002540fc	ldr	x8, [x23]
0000000000254100	ldr	x8, [x8, #0x130]
0000000000254104	mov	x0, x23
0000000000254108	blr	x8
000000000025410c	cmp	w0, #0x3
0000000000254110	b.lt	0x2541dc
0000000000254114	ldr	w1, [x24]
0000000000254118	ldr	x8, [x23]
000000000025411c	ldr	x8, [x8, #0x198]
0000000000254120	mov	x0, x23
0000000000254124	blr	x8
0000000000254128	ldr	w8, [x0, #0x14]
000000000025412c	cmp	w8, #0x7
0000000000254130	b.ne	0x2541dc
0000000000254134	mov	x0, x23
0000000000254138	mov	x1, x24
000000000025413c	bl	__Z7ccNatchRK10ccMoleculeRKi
0000000000254140	cmp	w0, #0x1
0000000000254144	b.ne	0x2541dc
0000000000254148	bl	__Z11csGetPTablev
000000000025414c	str	wzr, [sp, #0x70]
0000000000254150	add	x2, sp, #0x70
0000000000254154	mov	x0, x23
0000000000254158	mov	x1, x24
000000000025415c	bl	__Z7ccAatchRK10ccMoleculeRKiS3_
0000000000254160	mov	x1, x0
0000000000254164	ldr	x8, [x23]
0000000000254168	ldr	x8, [x8, #0x198]
000000000025416c	mov	x0, x23
0000000000254170	blr	x8
0000000000254174	ldr	w8, [x0, #0x14]
0000000000254178	cmp	w8, #0x34
000000000025417c	mov	w9, #0x1
0000000000254180	lsl	x9, x9, x8
0000000000254184	mov	x10, #0x100
0000000000254188	movk	x10, #0x1, lsl #16
000000000025418c	movk	x10, #0x4, lsl #32
0000000000254190	movk	x10, #0x10, lsl #48
0000000000254194	and	x9, x9, x10
0000000000254198	ccmp	x9, #0x0, #0x4, ls
000000000025419c	b.ne	0x2541a8
00000000002541a0	cmp	w8, #0x54
00000000002541a4	b.ne	0x2541dc
00000000002541a8	str	wzr, [sp, #0x18]
00000000002541ac	add	x2, sp, #0x18
00000000002541b0	mov	x0, x23
00000000002541b4	mov	x1, x24
00000000002541b8	bl	__Z7ccBatchRK10ccMoleculeRKiS3_
00000000002541bc	mov	x1, x0
00000000002541c0	ldr	x8, [x23]
00000000002541c4	ldr	x8, [x8, #0x1a8]
00000000002541c8	mov	x0, x23
00000000002541cc	blr	x8
00000000002541d0	ldr	w8, [x0, #0x1c]
00000000002541d4	cmp	w8, #0x2
00000000002541d8	b.eq	0x254084
00000000002541dc	str	x19, [sp, #0x8]
00000000002541e0	ldur	w1, [x29, #-0x64]
00000000002541e4	ldr	x8, [x23]
00000000002541e8	ldr	x8, [x8, #0x198]
00000000002541ec	mov	x0, x23
00000000002541f0	blr	x8
00000000002541f4	ldr	w28, [x0, #0x14]
00000000002541f8	ldur	w1, [x29, #-0x68]
00000000002541fc	ldr	x8, [x23]
0000000000254200	ldr	x8, [x8, #0x198]
0000000000254204	mov	x0, x23
0000000000254208	blr	x8
000000000025420c	ldr	w8, [x0, #0x14]
0000000000254210	str	w8, [sp, #0x10]
0000000000254214	sub	x1, x29, #0x68
0000000000254218	mov	x0, x23
000000000025421c	bl	__Z14ccIsAtomInRingRK10ccMoleculeRKi
0000000000254220	mov	x26, x0
0000000000254224	mov	w24, #0x0
0000000000254228	add	x8, x21, #0x10
000000000025422c	str	x8, [sp]
0000000000254230	ldur	w1, [x29, #-0x64]
0000000000254234	mov	x0, x20
0000000000254238	bl	__ZNK5ccSet5IsMemEi
000000000025423c	cbz	w0, 0x25424c
0000000000254240	ldp	x8, x9, [x21]
0000000000254244	cmp	x8, x9
0000000000254248	b.ne	0x2546c4
000000000025424c	sub	x1, x29, #0x64
0000000000254250	mov	x0, x23
0000000000254254	bl	__Z14ccIsAtomInRingRK10ccMoleculeRKi
0000000000254258	mov	x25, x0
000000000025425c	mov	x0, x23
0000000000254260	mov	w1, #0x0
0000000000254264	bl	__ZNK10ccMolecule11GetRingInfoEN10ccRingInfo14PerceptionTypeE
0000000000254268	ldur	w1, [x29, #-0x64]
000000000025426c	bl	__ZNK5ccSet5IsMemEi
0000000000254270	cbz	w25, 0x25428c
0000000000254274	orn	w8, w0, w26
0000000000254278	tbnz	w8, #0x0, 0x2546c4
000000000025427c	ldur	w1, [x29, #-0x64]
0000000000254280	mov	x0, x20
0000000000254284	bl	__ZNK5ccSet5IsMemEi
0000000000254288	tbnz	w0, #0x0, 0x2546c4
000000000025428c	cmp	w28, #0x1
0000000000254290	b.eq	0x254400
0000000000254294	ldur	w1, [x29, #-0x64]
0000000000254298	mov	x0, x20
000000000025429c	bl	__ZNK5ccSet5IsMemEi
00000000002542a0	tbnz	w0, #0x0, 0x254400
00000000002542a4	ldr	w8, [sp, #0x10]
00000000002542a8	cmp	w28, w8
00000000002542ac	ldr	x19, [sp, #0x8]
00000000002542b0	b.eq	0x25435c
00000000002542b4	ldp	x8, x9, [x21]
00000000002542b8	cmp	x8, x9
00000000002542bc	b.eq	0x25435c
00000000002542c0	mov	x1, x21
00000000002542c4	mov	x2, x19
00000000002542c8	bl	__ZN19SNNamedObjectFinder17InsertAtomicChainERNSt3__16vectorIiNS0_9allocatorIiEEEERNS0_4listIS4_NS2_IS4_EEEE
00000000002542cc	tbnz	w25, #0x0, 0x25435c
00000000002542d0	ldp	x9, x8, [x21]
00000000002542d4	sub	x10, x8, x9
00000000002542d8	cmp	x10, #0x5
00000000002542dc	b.lo	0x25435c
00000000002542e0	cmp	x9, x8
00000000002542e4	b.eq	0x254318
00000000002542e8	sub	x8, x8, #0x4
00000000002542ec	cmp	x8, x9
00000000002542f0	b.ls	0x254318
00000000002542f4	add	x9, x9, #0x4
00000000002542f8	ldur	w10, [x9, #-0x4]
00000000002542fc	ldr	w11, [x8]
0000000000254300	stur	w11, [x9, #-0x4]
0000000000254304	str	w10, [x8], #-0x4
0000000000254308	add	x10, x9, #0x4
000000000025430c	cmp	x9, x8
0000000000254310	mov	x9, x10
0000000000254314	b.lo	0x2542f8
0000000000254318	mov	x1, x21
000000000025431c	mov	x2, x19
0000000000254320	bl	__ZN19SNNamedObjectFinder17InsertAtomicChainERNSt3__16vectorIiNS0_9allocatorIiEEEERNS0_4listIS4_NS2_IS4_EEEE
0000000000254324	ldp	x9, x10, [x21]
0000000000254328	sub	x8, x10, #0x4
000000000025432c	cmp	x9, x10
0000000000254330	ccmp	x8, x9, #0x0, ne
0000000000254334	b.ls	0x25435c
0000000000254338	add	x9, x9, #0x4
000000000025433c	ldur	w10, [x9, #-0x4]
0000000000254340	ldr	w11, [x8]
0000000000254344	stur	w11, [x9, #-0x4]
0000000000254348	str	w10, [x8], #-0x4
000000000025434c	add	x10, x9, #0x4
0000000000254350	cmp	x9, x8
0000000000254354	mov	x9, x10
0000000000254358	b.lo	0x25433c
000000000025435c	ldp	x9, x8, [x21, #0x8]
0000000000254360	cmp	x9, x8
0000000000254364	b.eq	0x254378
0000000000254368	ldur	w8, [x29, #-0x64]
000000000025436c	str	w8, [x9], #0x4
0000000000254370	str	x9, [x21, #0x8]
0000000000254374	b	0x254400
0000000000254378	ldr	x0, [x21]
000000000025437c	sub	x8, x9, x0
0000000000254380	asr	x19, x8, #2
0000000000254384	add	x10, x19, #0x1
0000000000254388	lsr	x11, x10, #62
000000000025438c	cbnz	x11, 0x254a20
0000000000254390	asr	x11, x8, #1
0000000000254394	cmp	x11, x10
0000000000254398	csel	x10, x11, x10, hi
000000000025439c	mov	x11, #0x7ffffffffffffffc
00000000002543a0	cmp	x8, x11
00000000002543a4	mov	x8, #0x3fffffffffffffff
00000000002543a8	csel	x1, x10, x8, lo
00000000002543ac	cbz	x1, 0x2543c4
00000000002543b0	ldr	x0, [sp]
00000000002543b4	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIiEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
00000000002543b8	mov	x8, x0
00000000002543bc	ldp	x0, x9, [x21]
00000000002543c0	b	0x2543c8
00000000002543c4	mov	x8, #0x0
00000000002543c8	add	x10, x8, x19, lsl #2
00000000002543cc	ldur	w12, [x29, #-0x64]
00000000002543d0	mov	x11, x10
00000000002543d4	str	w12, [x11], #0x4
00000000002543d8	cmp	x9, x0
00000000002543dc	b.eq	0x2543ec
00000000002543e0	ldr	w12, [x9, #-0x4]!
00000000002543e4	str	w12, [x10, #-0x4]!
00000000002543e8	b	0x2543d8
00000000002543ec	add	x8, x8, x1, lsl #2
00000000002543f0	stp	x10, x11, [x21]
00000000002543f4	str	x8, [x21, #0x10]
00000000002543f8	cbz	x0, 0x254400
00000000002543fc	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000254400	tbz	w25, #0x0, 0x25442c
0000000000254404	ldr	x8, [x21]
; ... (truncated 419 instructions)
```

### `SNNamedObjectFinder::FindForbiddenSubstituents(ccMolecule const&, ccSet&)`

- **符号原名**：`__ZN19SNNamedObjectFinder25FindForbiddenSubstituentsERK10ccMoleculeR5ccSet`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：651 行

```asm
0000000000235180	sub	sp, sp, #0x180
0000000000235184	stp	x28, x27, [sp, #0x120]
0000000000235188	stp	x26, x25, [sp, #0x130]
000000000023518c	stp	x24, x23, [sp, #0x140]
0000000000235190	stp	x22, x21, [sp, #0x150]
0000000000235194	stp	x20, x19, [sp, #0x160]
0000000000235198	stp	x29, x30, [sp, #0x170]
000000000023519c	add	x29, sp, #0x170
00000000002351a0	mov	x19, x2
00000000002351a4	mov	x20, x1
00000000002351a8	mov	x21, x0
00000000002351ac	stur	wzr, [x29, #-0x54]
00000000002351b0	ldr	x8, [x1]
00000000002351b4	ldr	x8, [x8, #0x130]
00000000002351b8	mov	x0, x1
00000000002351bc	blr	x8
00000000002351c0	cmp	w0, #0x1
00000000002351c4	b.lt	0x235b54
00000000002351c8	mov	w23, #0x1
00000000002351cc	mov	x24, #0x100
00000000002351d0	movk	x24, #0x1, lsl #16
00000000002351d4	movk	x24, #0x4, lsl #32
00000000002351d8	movk	x24, #0x10, lsl #48
00000000002351dc	mov	x25, #0x200
00000000002351e0	movk	x25, #0x2, lsl #16
00000000002351e4	movk	x25, #0x8, lsl #32
00000000002351e8	movk	x25, #0x20, lsl #48
00000000002351ec	mov	w26, #-0x1
00000000002351f0	ldur	w1, [x29, #-0x54]
00000000002351f4	ldr	x8, [x20]
00000000002351f8	ldr	x8, [x8, #0x198]
00000000002351fc	mov	x0, x20
0000000000235200	blr	x8
0000000000235204	ldr	w27, [x0, #0x14]
0000000000235208	sub	x1, x29, #0x54
000000000023520c	mov	x0, x20
0000000000235210	bl	__Z7ccNatchRK10ccMoleculeRKi
0000000000235214	mov	x22, x0
0000000000235218	cmp	w0, #0x2
000000000023521c	b.lt	0x235228
0000000000235220	bl	__Z11csGetPTablev
0000000000235224	tbnz	w27, #0x0, 0x2353b4
0000000000235228	cmp	w27, #0x7
000000000023522c	b.ne	0x235930
0000000000235230	ldur	w1, [x29, #-0x54]
0000000000235234	ldr	x8, [x20]
0000000000235238	ldr	x8, [x8, #0x198]
000000000023523c	mov	x0, x20
0000000000235240	blr	x8
0000000000235244	ldr	w8, [x0, #0x30]
0000000000235248	cmp	w8, #0x1
000000000023524c	b.eq	0x235480
0000000000235250	cbz	w8, 0x23569c
0000000000235254	cmn	w8, #0x1
0000000000235258	b.ne	0x235930
000000000023525c	cmp	w22, #0x1
0000000000235260	b.ne	0x235930
0000000000235264	stur	wzr, [x29, #-0xb0]
0000000000235268	sub	x1, x29, #0x54
000000000023526c	sub	x2, x29, #0xb0
0000000000235270	mov	x0, x20
0000000000235274	bl	__Z7ccBatchRK10ccMoleculeRKiS3_
0000000000235278	mov	x1, x0
000000000023527c	ldr	x8, [x20]
0000000000235280	ldr	x8, [x8, #0x1a8]
0000000000235284	mov	x0, x20
0000000000235288	blr	x8
000000000023528c	ldr	w8, [x0, #0x1c]
0000000000235290	cmp	w8, #0x2
0000000000235294	b.ne	0x235930
0000000000235298	stur	wzr, [x29, #-0xb0]
000000000023529c	sub	x1, x29, #0x54
00000000002352a0	sub	x2, x29, #0xb0
00000000002352a4	mov	x0, x20
00000000002352a8	bl	__Z7ccAatchRK10ccMoleculeRKiS3_
00000000002352ac	mov	x1, x0
00000000002352b0	stur	w0, [x29, #-0xb0]
00000000002352b4	ldr	x8, [x20]
00000000002352b8	ldr	x8, [x8, #0x198]
00000000002352bc	mov	x0, x20
00000000002352c0	blr	x8
00000000002352c4	ldr	w8, [x0, #0x14]
00000000002352c8	cmp	w8, #0x7
00000000002352cc	b.ne	0x235930
00000000002352d0	ldur	w1, [x29, #-0xb0]
00000000002352d4	ldr	x8, [x20]
00000000002352d8	ldr	x8, [x8, #0x198]
00000000002352dc	mov	x0, x20
00000000002352e0	blr	x8
00000000002352e4	ldr	w8, [x0, #0x30]
00000000002352e8	cmp	w8, #0x1
00000000002352ec	b.ne	0x235930
00000000002352f0	sub	x1, x29, #0xb0
00000000002352f4	mov	x0, x20
00000000002352f8	bl	__Z7ccNatchRK10ccMoleculeRKi
00000000002352fc	cmp	w0, #0x2
0000000000235300	b.ne	0x235930
0000000000235304	sub	x1, x29, #0xb0
0000000000235308	sub	x2, x29, #0x54
000000000023530c	mov	x0, x20
0000000000235310	mov	x3, #0x0
0000000000235314	bl	__Z11ccOtherAtomRK10ccMoleculeRKiS3_PK5ccSet
0000000000235318	mov	x22, x0
000000000023531c	ldur	w1, [x29, #-0xb0]
0000000000235320	mov	x0, x20
0000000000235324	mov	x2, x22
0000000000235328	bl	__Z10ccFindBondRK10ccMoleculeii
000000000023532c	mov	x1, x0
0000000000235330	ldr	x8, [x20]
0000000000235334	ldr	x8, [x8, #0x1a8]
0000000000235338	mov	x0, x20
000000000023533c	blr	x8
0000000000235340	ldr	w8, [x0, #0x1c]
0000000000235344	cmp	w8, #0x2
0000000000235348	b.ne	0x235930
000000000023534c	ldur	w1, [x29, #-0x54]
0000000000235350	mov	x0, x19
0000000000235354	mov	w2, #0x1
0000000000235358	bl	__ZN5ccSet6SetMemEib
000000000023535c	ldur	w1, [x29, #-0xb0]
0000000000235360	mov	x0, x19
0000000000235364	mov	w2, #0x1
0000000000235368	bl	__ZN5ccSet6SetMemEib
000000000023536c	ldr	x8, [x20]
0000000000235370	ldr	x8, [x8, #0x198]
0000000000235374	mov	x0, x20
0000000000235378	mov	x1, x22
000000000023537c	blr	x8
0000000000235380	ldr	w8, [x0, #0x14]
0000000000235384	cmp	w8, #0x7
0000000000235388	b.ne	0x235930
000000000023538c	ldr	x8, [x20]
0000000000235390	ldr	x8, [x8, #0x198]
0000000000235394	mov	x0, x20
0000000000235398	mov	x1, x22
000000000023539c	blr	x8
00000000002353a0	ldr	w8, [x0, #0x30]
00000000002353a4	cbnz	w8, 0x235930
00000000002353a8	mov	x0, x19
00000000002353ac	mov	x1, x22
00000000002353b0	b	0x235474
00000000002353b4	cmp	w27, #0x35
00000000002353b8	b.hi	0x235850
00000000002353bc	lsl	x8, x23, x27
00000000002353c0	tst	x8, x25
00000000002353c4	b.eq	0x235848
00000000002353c8	mov	w27, #0x0
00000000002353cc	stur	wzr, [x29, #-0xb0]
00000000002353d0	sub	x1, x29, #0x54
00000000002353d4	sub	x2, x29, #0xb0
00000000002353d8	mov	x0, x20
00000000002353dc	bl	__Z7ccBatchRK10ccMoleculeRKiS3_
00000000002353e0	mov	x1, x0
00000000002353e4	ldr	x8, [x20]
00000000002353e8	ldr	x8, [x8, #0x1a8]
00000000002353ec	mov	x0, x20
00000000002353f0	blr	x8
00000000002353f4	ldr	w8, [x0, #0x1c]
00000000002353f8	cmp	w8, #0x2
00000000002353fc	b.ne	0x23544c
0000000000235400	bl	__Z11csGetPTablev
0000000000235404	sub	x1, x29, #0x54
0000000000235408	sub	x2, x29, #0xb0
000000000023540c	mov	x0, x20
0000000000235410	bl	__Z7ccAatchRK10ccMoleculeRKiS3_
0000000000235414	mov	x1, x0
0000000000235418	ldr	x8, [x20]
000000000023541c	ldr	x8, [x8, #0x198]
0000000000235420	mov	x0, x20
0000000000235424	blr	x8
0000000000235428	ldr	w8, [x0, #0x14]
000000000023542c	cmp	w8, #0x34
0000000000235430	lsl	x9, x23, x8
0000000000235434	and	x9, x9, x24
0000000000235438	ccmp	x9, #0x0, #0x4, ls
000000000023543c	b.ne	0x235448
0000000000235440	cmp	w8, #0x54
0000000000235444	b.ne	0x23544c
0000000000235448	add	w27, w27, #0x1
000000000023544c	ldur	w8, [x29, #-0xb0]
0000000000235450	add	w8, w8, #0x1
0000000000235454	stur	w8, [x29, #-0xb0]
0000000000235458	cmp	w8, w22
000000000023545c	b.lt	0x2353d0
0000000000235460	sub	w8, w22, #0x1
0000000000235464	cmp	w27, w8
0000000000235468	b.ne	0x235930
000000000023546c	ldur	w1, [x29, #-0x54]
0000000000235470	mov	x0, x19
0000000000235474	mov	w2, #0x1
0000000000235478	bl	__ZN5ccSet6SetMemEib
000000000023547c	b	0x235930
0000000000235480	sub	x0, x29, #0xb0
0000000000235484	mov	w1, #-0x1
0000000000235488	bl	__ZN5ccSetC1Ei
000000000023548c	add	x0, sp, #0x68
0000000000235490	mov	w1, #-0x1
0000000000235494	bl	__ZN5ccSetC1Ei
0000000000235498	add	x0, sp, #0x10
000000000023549c	mov	w1, #-0x1
00000000002354a0	bl	__ZN5ccSetC1Ei
00000000002354a4	str	wzr, [sp, #0xc]
00000000002354a8	cmp	w22, #0x1
00000000002354ac	b.lt	0x235660
00000000002354b0	sub	x1, x29, #0x54
00000000002354b4	add	x2, sp, #0xc
00000000002354b8	mov	x0, x20
00000000002354bc	bl	__Z7ccAatchRK10ccMoleculeRKiS3_
00000000002354c0	str	w0, [sp, #0x8]
00000000002354c4	sub	x1, x29, #0x54
00000000002354c8	add	x2, sp, #0xc
00000000002354cc	mov	x0, x20
00000000002354d0	bl	__Z7ccBatchRK10ccMoleculeRKiS3_
00000000002354d4	mov	x1, x0
00000000002354d8	ldr	x8, [x20]
00000000002354dc	ldr	x8, [x8, #0x1a8]
00000000002354e0	mov	x0, x20
00000000002354e4	blr	x8
00000000002354e8	ldr	w8, [x0, #0x1c]
00000000002354ec	cmp	w8, #0x1
00000000002354f0	b.eq	0x235560
00000000002354f4	cmp	w8, #0x2
00000000002354f8	b.eq	0x2355d4
00000000002354fc	cmp	w8, #0x3
0000000000235500	b.ne	0x23564c
0000000000235504	ldr	w1, [sp, #0x8]
0000000000235508	ldr	x8, [x20]
000000000023550c	ldr	x8, [x8, #0x198]
0000000000235510	mov	x0, x20
0000000000235514	blr	x8
0000000000235518	ldr	w8, [x0, #0x14]
000000000023551c	cmp	w8, #0x6
0000000000235520	b.ne	0x23564c
0000000000235524	ldr	w1, [sp, #0x8]
0000000000235528	ldr	x8, [x20]
000000000023552c	ldr	x8, [x8, #0x198]
0000000000235530	mov	x0, x20
0000000000235534	blr	x8
0000000000235538	ldr	w8, [x0, #0x30]
000000000023553c	cmn	w8, #0x1
0000000000235540	b.ne	0x23564c
0000000000235544	add	x1, sp, #0x8
0000000000235548	mov	x0, x20
000000000023554c	bl	__Z7ccNatchRK10ccMoleculeRKi
0000000000235550	cmp	w0, #0x1
0000000000235554	b.ne	0x23564c
0000000000235558	add	x0, sp, #0x10
000000000023555c	b	0x235640
0000000000235560	bl	__Z11csGetPTablev
0000000000235564	ldr	w1, [sp, #0x8]
; ... (truncated 401 instructions)
```

### `SNNamedObjectFinder::MaximizeNumberOfIsotopes(std::__1::list<SNParentHydride*, std::__1::allocator<SNParentHydride*>>*)`

- **符号原名**：`__ZN19SNNamedObjectFinder24MaximizeNumberOfIsotopesEPNSt3__14listIP15SNParentHydrideNS0_9allocatorIS3_EEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：649 行

```asm
0000000000248be8	stp	x28, x27, [sp, #-0x60]!
0000000000248bec	stp	x26, x25, [sp, #0x10]
0000000000248bf0	stp	x24, x23, [sp, #0x20]
0000000000248bf4	stp	x22, x21, [sp, #0x30]
0000000000248bf8	stp	x20, x19, [sp, #0x40]
0000000000248bfc	stp	x29, x30, [sp, #0x50]
0000000000248c00	add	x29, sp, #0x50
0000000000248c04	sub	sp, sp, #0x1d0
0000000000248c08	cbz	x1, 0x249498
0000000000248c0c	mov	x19, x1
0000000000248c10	ldr	x8, [x1, #0x10]
0000000000248c14	cmp	x8, #0x2
0000000000248c18	b.lo	0x249498
0000000000248c1c	mov	x20, x0
0000000000248c20	ldr	x8, [x0, #0x2c0]
0000000000248c24	ldr	w8, [x8, #0x1d0]
0000000000248c28	cmn	w8, #0x1
0000000000248c2c	b.eq	0x249498
0000000000248c30	sub	x8, x29, #0x78
0000000000248c34	add	x8, x8, #0x8
0000000000248c38	stp	xzr, xzr, [x29, #-0x70]
0000000000248c3c	stp	xzr, x8, [x29, #-0x80]
0000000000248c40	sub	x8, x29, #0x90
0000000000248c44	add	x8, x8, #0x8
0000000000248c48	stp	x8, xzr, [x29, #-0x90]
0000000000248c4c	str	x8, [sp, #0x18]
0000000000248c50	sub	x8, x29, #0xa8
0000000000248c54	add	x8, x8, #0x8
0000000000248c58	stp	xzr, xzr, [x29, #-0xa0]
0000000000248c5c	str	x8, [sp, #0x10]
0000000000248c60	stur	x8, [x29, #-0xa8]
0000000000248c64	mov	x27, x19
0000000000248c68	ldr	x24, [x27, #0x8]!
0000000000248c6c	cmp	x24, x19
0000000000248c70	b.eq	0x249474
0000000000248c74	add	x25, sp, #0x40
0000000000248c78	adrp	x21, 1884 ; 0x9a4000
0000000000248c7c	ldr	x21, [x21, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000248c80	ldr	x0, [x20, #0x2c0]
0000000000248c84	ldr	x8, [x0]
0000000000248c88	ldr	x8, [x8, #0x20]
0000000000248c8c	blr	x8
0000000000248c90	mov	x22, x24
0000000000248c94	ldr	x8, [x22, #0x10]!
0000000000248c98	add	x1, x8, #0x308
0000000000248c9c	add	x8, sp, #0xc8
0000000000248ca0	bl	__Z10ccAlpha_AARK10ccMoleculeRK5ccSet
0000000000248ca4	ldr	x0, [x20, #0x2c0]
0000000000248ca8	ldr	x8, [x0]
0000000000248cac	ldr	x8, [x8, #0x20]
0000000000248cb0	blr	x8
0000000000248cb4	add	x8, sp, #0x70
0000000000248cb8	mov	w1, #0x1
0000000000248cbc	mov	w2, #0x0
0000000000248cc0	bl	__ZNK10ccMolecule14GetAtomsOfTypeEib
0000000000248cc4	sub	x8, x29, #0x100
0000000000248cc8	add	x0, sp, #0xc8
0000000000248ccc	add	x1, sp, #0x70
0000000000248cd0	bl	__ZNK5ccSetanERKS_
0000000000248cd4	add	x0, sp, #0x70
0000000000248cd8	bl	__ZN5ccSetD1Ev
0000000000248cdc	add	x0, sp, #0xc8
0000000000248ce0	bl	__ZN5ccSetD1Ev
0000000000248ce4	ldr	x8, [x22]
0000000000248ce8	add	x0, x8, #0x308
0000000000248cec	ldr	x8, [x20, #0x2c0]
0000000000248cf0	add	x1, x8, #0x180
0000000000248cf4	add	x8, sp, #0xc8
0000000000248cf8	bl	__ZNK5ccSetanERKS_
0000000000248cfc	ldur	w8, [x29, #-0xb0]
0000000000248d00	cmn	w8, #0x1
0000000000248d04	b.ne	0x248d14
0000000000248d08	ldr	w8, [sp, #0x118]
0000000000248d0c	cmn	w8, #0x1
0000000000248d10	b.eq	0x248df8
0000000000248d14	add	x8, sp, #0x70
0000000000248d18	sub	x0, x29, #0x100
0000000000248d1c	add	x1, sp, #0xc8
0000000000248d20	bl	__ZNK5ccSetplERKS_
0000000000248d24	ldr	w0, [sp, #0xc4]
0000000000248d28	tbz	w0, #0x1f, 0x248d38
0000000000248d2c	add	x0, sp, #0x70
0000000000248d30	bl	__ZNK5ccSet14CountTotalBitsEv
0000000000248d34	str	w0, [sp, #0xc4]
0000000000248d38	str	w0, [sp, #0x40]
0000000000248d3c	str	x25, [sp, #0x58]
0000000000248d40	sub	x0, x29, #0x78
0000000000248d44	add	x1, sp, #0x40
0000000000248d48	add	x3, sp, #0x58
0000000000248d4c	add	x4, sp, #0x20
0000000000248d50	mov	x2, x21
0000000000248d54	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_4listIP15SNParentHydrideNS_9allocatorIS4_EEEEEENS_19__map_value_compareIiS8_NS_7greaterIiEELb1EEENS5_IS8_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJOiEEENSJ_IJEEEEEENS_4pairINS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
0000000000248d58	mov	x23, x0
0000000000248d5c	mov	w0, #0x18
0000000000248d60	bl	0x889298 ; symbol stub for: __Znwm
0000000000248d64	ldr	x8, [x22]
0000000000248d68	str	x8, [x0, #0x10]
0000000000248d6c	ldr	x8, [x23, #0x28]!
0000000000248d70	stp	x8, x23, [x0]
0000000000248d74	str	x0, [x8, #0x8]
0000000000248d78	str	x0, [x23]
0000000000248d7c	ldr	x8, [x23, #0x10]
0000000000248d80	add	x8, x8, #0x1
0000000000248d84	str	x8, [x23, #0x10]
0000000000248d88	add	x0, sp, #0x70
0000000000248d8c	bl	__ZN5ccSetD1Ev
0000000000248d90	ldur	w8, [x29, #-0xb0]
0000000000248d94	cmn	w8, #0x1
0000000000248d98	b.eq	0x248dc4
0000000000248d9c	str	x22, [sp, #0x70]
0000000000248da0	sub	x0, x29, #0x90
0000000000248da4	add	x3, sp, #0x70
0000000000248da8	add	x4, sp, #0x58
0000000000248dac	mov	x1, x22
0000000000248db0	mov	x2, x21
0000000000248db4	bl	__ZNSt3__16__treeINS_12__value_typeIP15SNParentHydride5ccSetEENS_19__map_value_compareIS3_S5_NS_4lessIS3_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS3_JRKNS_21piecewise_construct_tENS_5tupleIJRKS3_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
0000000000248db8	add	x0, x0, #0x28
0000000000248dbc	sub	x1, x29, #0x100
0000000000248dc0	bl	__ZN5ccSetaSERKS_
0000000000248dc4	ldr	w8, [sp, #0x118]
0000000000248dc8	cmn	w8, #0x1
0000000000248dcc	b.eq	0x248df8
0000000000248dd0	str	x22, [sp, #0x70]
0000000000248dd4	sub	x0, x29, #0xa8
0000000000248dd8	add	x3, sp, #0x70
0000000000248ddc	add	x4, sp, #0x58
0000000000248de0	mov	x1, x22
0000000000248de4	mov	x2, x21
0000000000248de8	bl	__ZNSt3__16__treeINS_12__value_typeIP15SNParentHydride5ccSetEENS_19__map_value_compareIS3_S5_NS_4lessIS3_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS3_JRKNS_21piecewise_construct_tENS_5tupleIJRKS3_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
0000000000248dec	add	x0, x0, #0x28
0000000000248df0	add	x1, sp, #0xc8
0000000000248df4	bl	__ZN5ccSetaSERKS_
0000000000248df8	add	x0, sp, #0xc8
0000000000248dfc	bl	__ZN5ccSetD1Ev
0000000000248e00	sub	x0, x29, #0x100
0000000000248e04	bl	__ZN5ccSetD1Ev
0000000000248e08	ldr	x24, [x24, #0x8]
0000000000248e0c	cmp	x24, x19
0000000000248e10	b.ne	0x248c80
0000000000248e14	ldur	x8, [x29, #-0x68]
0000000000248e18	cbz	x8, 0x249474
0000000000248e1c	ldur	x22, [x29, #-0x78]
0000000000248e20	add	x21, x22, #0x28
0000000000248e24	ldr	x8, [x22, #0x38]
0000000000248e28	cmp	x8, #0x2
0000000000248e2c	b.lo	0x249410
0000000000248e30	add	x8, sp, #0x58
0000000000248e34	add	x8, x8, #0x8
0000000000248e38	stp	xzr, xzr, [sp, #0x60]
0000000000248e3c	stp	xzr, x8, [sp, #0x50]
0000000000248e40	add	x8, sp, #0x40
0000000000248e44	add	x23, x8, #0x8
0000000000248e48	stp	x23, xzr, [sp, #0x40]
0000000000248e4c	str	x22, [sp, #0x8]
0000000000248e50	ldr	x28, [x22, #0x30]
0000000000248e54	cmp	x28, x21
0000000000248e58	b.eq	0x249150
0000000000248e5c	adrp	x22, 1884 ; 0x9a4000
0000000000248e60	ldr	x22, [x22, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000248e64	add	x26, sp, #0x38
0000000000248e68	add	x23, x28, #0x10
0000000000248e6c	ldur	x12, [x29, #-0x88]
0000000000248e70	cbz	x12, 0x248f24
0000000000248e74	ldr	x8, [x23]
0000000000248e78	ldr	x13, [sp, #0x18]
0000000000248e7c	mov	x9, x12
0000000000248e80	mov	x10, x13
0000000000248e84	ldr	x11, [x12, #0x20]
0000000000248e88	add	x12, x12, #0x8
0000000000248e8c	cmp	x11, x8
0000000000248e90	csel	x12, x12, x9, lo
0000000000248e94	csel	x13, x13, x9, lo
0000000000248e98	ldr	x12, [x12]
0000000000248e9c	cbnz	x12, 0x248e7c
0000000000248ea0	ldr	x12, [sp, #0x18]
0000000000248ea4	cmp	x13, x12
0000000000248ea8	b.eq	0x248f24
0000000000248eac	cmp	x11, x8
0000000000248eb0	csel	x9, x10, x9, lo
0000000000248eb4	ldr	x9, [x9, #0x20]
0000000000248eb8	cmp	x8, x9
0000000000248ebc	b.lo	0x248f24
0000000000248ec0	stur	x23, [x29, #-0x100]
0000000000248ec4	sub	x0, x29, #0x90
0000000000248ec8	sub	x3, x29, #0x100
0000000000248ecc	add	x4, sp, #0xc8
0000000000248ed0	mov	x1, x23
0000000000248ed4	mov	x2, x22
0000000000248ed8	bl	__ZNSt3__16__treeINS_12__value_typeIP15SNParentHydride5ccSetEENS_19__map_value_compareIS3_S5_NS_4lessIS3_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS3_JRKNS_21piecewise_construct_tENS_5tupleIJRKS3_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
0000000000248edc	mov	x25, x0
0000000000248ee0	ldr	w24, [x0, #0x7c]
0000000000248ee4	tbz	w24, #0x1f, 0x248ef8
0000000000248ee8	add	x0, x25, #0x28
0000000000248eec	bl	__ZNK5ccSet14CountTotalBitsEv
0000000000248ef0	mov	x24, x0
0000000000248ef4	str	w0, [x25, #0x7c]
0000000000248ef8	mov	w8, #0x1
0000000000248efc	str	w8, [sp, #0xc8]
0000000000248f00	add	x8, sp, #0xc8
0000000000248f04	stur	x8, [x29, #-0x100]
0000000000248f08	add	x0, sp, #0x58
0000000000248f0c	add	x1, sp, #0xc8
0000000000248f10	sub	x3, x29, #0x100
0000000000248f14	add	x4, sp, #0x70
0000000000248f18	mov	x2, x22
0000000000248f1c	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_7greaterIiEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJOiEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
0000000000248f20	str	w24, [x0, #0x20]
0000000000248f24	ldur	x12, [x29, #-0xa0]
0000000000248f28	cbz	x12, 0x2490e8
0000000000248f2c	ldr	x8, [x23]
0000000000248f30	ldr	x13, [sp, #0x10]
0000000000248f34	mov	x9, x12
0000000000248f38	mov	x10, x13
0000000000248f3c	ldr	x11, [x12, #0x20]
0000000000248f40	add	x12, x12, #0x8
0000000000248f44	cmp	x11, x8
0000000000248f48	csel	x12, x12, x9, lo
0000000000248f4c	csel	x13, x13, x9, lo
0000000000248f50	ldr	x12, [x12]
0000000000248f54	cbnz	x12, 0x248f34
0000000000248f58	ldr	x12, [sp, #0x10]
0000000000248f5c	cmp	x13, x12
0000000000248f60	b.eq	0x2490e8
0000000000248f64	cmp	x11, x8
0000000000248f68	csel	x9, x10, x9, lo
0000000000248f6c	ldr	x9, [x9, #0x20]
0000000000248f70	cmp	x8, x9
0000000000248f74	b.lo	0x2490e8
0000000000248f78	sub	x0, x29, #0x100
0000000000248f7c	mov	w1, #-0x1
0000000000248f80	bl	__ZN5ccSetC1Ei
0000000000248f84	str	x23, [sp, #0xc8]
0000000000248f88	sub	x0, x29, #0xa8
0000000000248f8c	add	x3, sp, #0xc8
0000000000248f90	add	x4, sp, #0x70
0000000000248f94	mov	x1, x23
0000000000248f98	mov	x2, x22
0000000000248f9c	bl	__ZNSt3__16__treeINS_12__value_typeIP15SNParentHydride5ccSetEENS_19__map_value_compareIS3_S5_NS_4lessIS3_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS3_JRKNS_21piecewise_construct_tENS_5tupleIJRKS3_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
0000000000248fa0	mov	x24, x0
0000000000248fa4	str	x23, [sp, #0xc8]
0000000000248fa8	sub	x0, x29, #0xa8
0000000000248fac	add	x3, sp, #0xc8
0000000000248fb0	add	x4, sp, #0x70
0000000000248fb4	mov	x1, x23
0000000000248fb8	mov	x2, x22
0000000000248fbc	bl	__ZNSt3__16__treeINS_12__value_typeIP15SNParentHydride5ccSetEENS_19__map_value_compareIS3_S5_NS_4lessIS3_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS3_JRKNS_21piecewise_construct_tENS_5tupleIJRKS3_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
0000000000248fc0	add	x0, x24, #0x28
0000000000248fc4	mov	w1, #-0x1
0000000000248fc8	bl	__ZNK5ccSet7NextMemEi
0000000000248fcc	mov	x24, x0
; ... (truncated 399 instructions)
```

### `SNNamedObjectFinder::MinimizeLocantsOfIsotopes(std::__1::list<SNParentHydride*, std::__1::allocator<SNParentHydride*>>*)`

- **符号原名**：`__ZN19SNNamedObjectFinder25MinimizeLocantsOfIsotopesEPNSt3__14listIP15SNParentHydrideNS0_9allocatorIS3_EEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：539 行

```asm
000000000024960c	stp	x28, x27, [sp, #-0x60]!
0000000000249610	stp	x26, x25, [sp, #0x10]
0000000000249614	stp	x24, x23, [sp, #0x20]
0000000000249618	stp	x22, x21, [sp, #0x30]
000000000024961c	stp	x20, x19, [sp, #0x40]
0000000000249620	stp	x29, x30, [sp, #0x50]
0000000000249624	add	x29, sp, #0x50
0000000000249628	sub	sp, sp, #0x270
000000000024962c	cbz	x1, 0x249d18
0000000000249630	mov	x24, x1
0000000000249634	ldr	x8, [x1, #0x10]
0000000000249638	cbz	x8, 0x249d18
000000000024963c	mov	x20, x0
0000000000249640	ldr	x8, [x0, #0x2c0]
0000000000249644	ldr	w8, [x8, #0x1d0]
0000000000249648	cmn	w8, #0x1
000000000024964c	b.eq	0x249d18
0000000000249650	ldr	x23, [x24, #0x8]
0000000000249654	cmp	x23, x24
0000000000249658	b.eq	0x249d18
000000000024965c	add	x8, sp, #0x80
0000000000249660	add	x26, x8, #0x8
0000000000249664	add	x8, sp, #0x68
0000000000249668	add	x9, x8, #0x8
000000000024966c	add	x8, sp, #0x50
0000000000249670	add	x8, x8, #0x8
0000000000249674	stp	x9, x8, [sp, #0x18]
0000000000249678	add	x8, sp, #0x38
000000000024967c	add	x27, x8, #0x8
0000000000249680	add	x8, sp, #0xf8
0000000000249684	add	x9, x8, #0x8
0000000000249688	add	x8, sp, #0xa0
000000000024968c	add	x28, sp, #0xa0
0000000000249690	add	x8, x8, #0x8
0000000000249694	stp	x8, x9, [sp, #0x28]
0000000000249698	mov	w25, #0x1
000000000024969c	adrp	x21, 1883 ; 0x9a4000
00000000002496a0	ldr	x21, [x21, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000002496a4	add	x19, sp, #0x9c
00000000002496a8	stp	x26, x24, [sp, #0x8]
00000000002496ac	ldr	x0, [x20, #0x2c0]
00000000002496b0	ldr	x8, [x0]
00000000002496b4	ldr	x8, [x8, #0x20]
00000000002496b8	blr	x8
00000000002496bc	ldr	x8, [x23, #0x10]
00000000002496c0	add	x1, x8, #0x308
00000000002496c4	add	x8, sp, #0x1a8
00000000002496c8	bl	__Z10ccAlpha_AARK10ccMoleculeRK5ccSet
00000000002496cc	ldr	x0, [x20, #0x2c0]
00000000002496d0	ldr	x8, [x0]
00000000002496d4	ldr	x8, [x8, #0x20]
00000000002496d8	blr	x8
00000000002496dc	add	x8, sp, #0x150
00000000002496e0	mov	w1, #0x1
00000000002496e4	mov	w2, #0x0
00000000002496e8	bl	__ZNK10ccMolecule14GetAtomsOfTypeEib
00000000002496ec	sub	x8, x29, #0xc0
00000000002496f0	add	x0, sp, #0x1a8
00000000002496f4	add	x1, sp, #0x150
00000000002496f8	bl	__ZNK5ccSetanERKS_
00000000002496fc	add	x0, sp, #0x150
0000000000249700	bl	__ZN5ccSetD1Ev
0000000000249704	add	x0, sp, #0x1a8
0000000000249708	bl	__ZN5ccSetD1Ev
000000000024970c	ldr	x8, [x23, #0x10]
0000000000249710	add	x0, x8, #0x308
0000000000249714	ldr	x8, [x20, #0x2c0]
0000000000249718	add	x1, x8, #0x180
000000000024971c	add	x8, sp, #0x1a8
0000000000249720	bl	__ZNK5ccSetanERKS_
0000000000249724	ldr	x0, [x20, #0x2c0]
0000000000249728	ldr	x8, [x0]
000000000024972c	ldr	x8, [x8, #0x20]
0000000000249730	blr	x8
0000000000249734	add	x8, sp, #0xa0
0000000000249738	sub	x1, x29, #0xc0
000000000024973c	bl	__Z10ccAlpha_AARK10ccMoleculeRK5ccSet
0000000000249740	add	x8, sp, #0xf8
0000000000249744	add	x0, sp, #0x1a8
0000000000249748	add	x1, sp, #0xa0
000000000024974c	bl	__ZNK5ccSetplERKS_
0000000000249750	ldr	x8, [x23, #0x10]
0000000000249754	add	x1, x8, #0x308
0000000000249758	add	x8, sp, #0x150
000000000024975c	add	x0, sp, #0xf8
0000000000249760	bl	__ZNK5ccSetanERKS_
0000000000249764	add	x0, sp, #0xf8
0000000000249768	bl	__ZN5ccSetD1Ev
000000000024976c	add	x0, sp, #0xa0
0000000000249770	bl	__ZN5ccSetD1Ev
0000000000249774	ldr	w8, [sp, #0x1a0]
0000000000249778	cmn	w8, #0x1
000000000024977c	b.eq	0x249cf4
0000000000249780	stp	xzr, xzr, [x26]
0000000000249784	str	x26, [sp, #0x80]
0000000000249788	add	x0, sp, #0x150
000000000024978c	mov	w1, #-0x1
0000000000249790	bl	__ZNK5ccSet7NextMemEi
0000000000249794	str	w0, [sp, #0x9c]
0000000000249798	cmn	w0, #0x1
000000000024979c	b.eq	0x2497d0
00000000002497a0	str	x19, [sp, #0xf8]
00000000002497a4	add	x0, sp, #0x80
00000000002497a8	add	x1, sp, #0x9c
00000000002497ac	add	x3, sp, #0xf8
00000000002497b0	add	x4, sp, #0xa0
00000000002497b4	mov	x2, x21
00000000002497b8	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
00000000002497bc	str	w25, [x0, #0x20]
00000000002497c0	ldr	w1, [sp, #0x9c]
00000000002497c4	add	x0, sp, #0x150
00000000002497c8	bl	__ZNK5ccSet7NextMemEi
00000000002497cc	b	0x249794
00000000002497d0	ldr	x0, [x23, #0x10]
00000000002497d4	add	x1, sp, #0x80
00000000002497d8	mov	w2, #0x0
00000000002497dc	bl	__ZNK15SNParentHydride21FindLowestAtomLocantsERKNSt3__13mapIiiNS0_4lessIiEENS0_9allocatorINS0_4pairIKiiEEEEEEb
00000000002497e0	ldr	x22, [x23, #0x10]
00000000002497e4	ldr	x8, [x22]
00000000002497e8	ldr	x8, [x8, #0x1c8]
00000000002497ec	mov	x0, x22
00000000002497f0	blr	x8
00000000002497f4	ldr	x8, [x22, #0x30]
00000000002497f8	cmp	x8, #0x2
00000000002497fc	b.lo	0x249ce8
0000000000249800	ldr	x8, [sp, #0x18]
0000000000249804	stp	xzr, xzr, [x8]
0000000000249808	str	x8, [sp, #0x68]
000000000024980c	add	x8, sp, #0xf8
0000000000249810	add	x0, sp, #0x1a8
0000000000249814	sub	x1, x29, #0xc0
0000000000249818	bl	__ZNK5ccSetplERKS_
000000000024981c	add	x8, sp, #0xa0
0000000000249820	add	x0, sp, #0x1a8
0000000000249824	sub	x1, x29, #0xc0
0000000000249828	bl	__ZNK5ccSetplERKS_
000000000024982c	add	x0, sp, #0xf8
0000000000249830	mov	w1, #-0x1
0000000000249834	bl	__ZNK5ccSet7NextMemEi
0000000000249838	str	w0, [sp, #0x9c]
000000000024983c	add	x0, sp, #0xa0
0000000000249840	bl	__ZN5ccSetD1Ev
0000000000249844	add	x0, sp, #0xf8
0000000000249848	bl	__ZN5ccSetD1Ev
000000000024984c	ldr	w8, [sp, #0x9c]
0000000000249850	cmn	w8, #0x1
0000000000249854	b.eq	0x2498d0
0000000000249858	ldr	x0, [x20, #0x2c0]
000000000024985c	ldr	x8, [x0]
0000000000249860	ldr	x8, [x8, #0x20]
0000000000249864	blr	x8
0000000000249868	ldr	w1, [sp, #0x9c]
000000000024986c	ldr	x8, [x0]
0000000000249870	ldr	x8, [x8, #0x198]
0000000000249874	blr	x8
0000000000249878	ldr	w8, [x0, #0x14]
000000000024987c	str	w8, [sp, #0xa0]
0000000000249880	str	x28, [sp, #0xf8]
0000000000249884	add	x0, sp, #0x68
0000000000249888	add	x1, sp, #0xa0
000000000024988c	add	x3, sp, #0xf8
0000000000249890	add	x4, sp, #0x50
0000000000249894	mov	x2, x21
0000000000249898	bl	__ZNSt3__16__treeINS_12__value_typeIi5ccSetEENS_19__map_value_compareIiS3_NS_7greaterIiEELb1EEENS_9allocatorIS3_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJOiEEENSF_IJEEEEEENS_4pairINS_15__tree_iteratorIS3_PNS_11__tree_nodeIS3_PvEElEEbEERKT_DpOT0_
000000000024989c	add	x0, x0, #0x28
00000000002498a0	ldr	w1, [sp, #0x9c]
00000000002498a4	mov	w2, #0x1
00000000002498a8	bl	__ZN5ccSet6SetMemEib
00000000002498ac	add	x8, sp, #0xf8
00000000002498b0	add	x0, sp, #0x1a8
00000000002498b4	sub	x1, x29, #0xc0
00000000002498b8	bl	__ZNK5ccSetplERKS_
00000000002498bc	ldr	w1, [sp, #0x9c]
00000000002498c0	add	x0, sp, #0xf8
00000000002498c4	bl	__ZNK5ccSet7NextMemEi
00000000002498c8	str	w0, [sp, #0x9c]
00000000002498cc	b	0x249844
00000000002498d0	ldr	x28, [sp, #0x68]
00000000002498d4	ldp	x8, x24, [sp, #0x18]
00000000002498d8	cmp	x28, x8
00000000002498dc	add	x26, sp, #0xa0
00000000002498e0	b.eq	0x249cd4
00000000002498e4	stp	xzr, xzr, [x24]
00000000002498e8	add	x22, x28, #0x28
00000000002498ec	str	x24, [sp, #0x50]
00000000002498f0	mov	x0, x22
00000000002498f4	mov	w1, #-0x1
00000000002498f8	bl	__ZNK5ccSet7NextMemEi
00000000002498fc	str	w0, [sp, #0x9c]
0000000000249900	cmn	w0, #0x1
0000000000249904	b.eq	0x24996c
0000000000249908	ldr	x0, [x20, #0x2c0]
000000000024990c	ldr	x8, [x0]
0000000000249910	ldr	x8, [x8, #0x20]
0000000000249914	blr	x8
0000000000249918	ldr	w1, [sp, #0x9c]
000000000024991c	ldr	x8, [x0]
0000000000249920	ldr	x8, [x8, #0x198]
0000000000249924	blr	x8
0000000000249928	ldrh	w8, [x0, #0x38]
000000000024992c	str	w8, [sp, #0xa0]
0000000000249930	str	x26, [sp, #0xf8]
0000000000249934	add	x0, sp, #0x50
0000000000249938	add	x1, sp, #0xa0
000000000024993c	add	x3, sp, #0xf8
0000000000249940	add	x4, sp, #0x38
0000000000249944	mov	x2, x21
0000000000249948	bl	__ZNSt3__16__treeINS_12__value_typeIi5ccSetEENS_19__map_value_compareIiS3_NS_7greaterIiEELb1EEENS_9allocatorIS3_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJOiEEENSF_IJEEEEEENS_4pairINS_15__tree_iteratorIS3_PNS_11__tree_nodeIS3_PvEElEEbEERKT_DpOT0_
000000000024994c	add	x0, x0, #0x28
0000000000249950	ldr	w1, [sp, #0x9c]
0000000000249954	mov	w2, #0x1
0000000000249958	bl	__ZN5ccSet6SetMemEib
000000000024995c	ldr	w1, [sp, #0x9c]
0000000000249960	mov	x0, x22
0000000000249964	bl	__ZNK5ccSet7NextMemEi
0000000000249968	b	0x2498fc
000000000024996c	ldr	x26, [sp, #0x50]
0000000000249970	cmp	x26, x24
0000000000249974	b.eq	0x249c68
0000000000249978	stp	xzr, xzr, [x27]
000000000024997c	str	x27, [sp, #0x38]
0000000000249980	ldr	w8, [x28, #0x20]
0000000000249984	add	x22, x26, #0x28
0000000000249988	cmp	w8, #0x1
000000000024998c	b.ne	0x249a40
0000000000249990	mov	x0, x22
0000000000249994	mov	w1, #-0x1
0000000000249998	bl	__ZNK5ccSet7NextMemEi
000000000024999c	str	w0, [sp, #0x9c]
00000000002499a0	cmn	w0, #0x1
00000000002499a4	b.eq	0x249a9c
00000000002499a8	ldr	x0, [x20, #0x2c0]
00000000002499ac	ldr	x8, [x0]
00000000002499b0	ldr	x8, [x8, #0x20]
00000000002499b4	blr	x8
00000000002499b8	add	x8, sp, #0xa0
00000000002499bc	add	x1, sp, #0x9c
00000000002499c0	bl	__Z10ccAlpha_AARK10ccMoleculeRKi
00000000002499c4	ldr	x8, [x23, #0x10]
00000000002499c8	add	x1, x8, #0x308
00000000002499cc	add	x8, sp, #0xf8
00000000002499d0	add	x0, sp, #0xa0
00000000002499d4	bl	__ZNK5ccSetanERKS_
00000000002499d8	add	x0, sp, #0xa0
00000000002499dc	bl	__ZN5ccSetD1Ev
00000000002499e0	ldr	w8, [sp, #0x148]
00000000002499e4	cmn	w8, #0x1
00000000002499e8	b.eq	0x249a28
00000000002499ec	add	x0, sp, #0xf8
00000000002499f0	mov	w1, #-0x1
; ... (truncated 289 instructions)
```

### `SNNamedObjectFinder::MinimizeAttachmentLocants(std::__1::list<SNParentHydride*, std::__1::allocator<SNParentHydride*>>*)`

- **符号原名**：`__ZN19SNNamedObjectFinder25MinimizeAttachmentLocantsEPNSt3__14listIP15SNParentHydrideNS0_9allocatorIS3_EEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：507 行

```asm
0000000000244508	sub	sp, sp, #0x140
000000000024450c	stp	x28, x27, [sp, #0xe0]
0000000000244510	stp	x26, x25, [sp, #0xf0]
0000000000244514	stp	x24, x23, [sp, #0x100]
0000000000244518	stp	x22, x21, [sp, #0x110]
000000000024451c	stp	x20, x19, [sp, #0x120]
0000000000244520	stp	x29, x30, [sp, #0x130]
0000000000244524	add	x29, sp, #0x130
0000000000244528	ldr	x8, [x1, #0x10]
000000000024452c	cbz	x8, 0x244be8
0000000000244530	mov	x19, x1
0000000000244534	mov	x20, x0
0000000000244538	ldr	x0, [x0, #0x2c0]
000000000024453c	ldr	x8, [x0]
0000000000244540	ldr	x8, [x8, #0x10]
0000000000244544	blr	x8
0000000000244548	cbz	w0, 0x244be8
000000000024454c	ldr	x0, [x20, #0x2c0]
0000000000244550	ldr	x8, [x0]
0000000000244554	ldr	x8, [x8, #0x20]
0000000000244558	blr	x8
000000000024455c	sub	x8, x29, #0x80
0000000000244560	add	x8, x8, #0x8
0000000000244564	stp	xzr, xzr, [x29, #-0x78]
0000000000244568	stur	x8, [x29, #-0x80]
000000000024456c	ldr	x0, [x20, #0x2c0]
0000000000244570	ldr	x8, [x0]
0000000000244574	ldr	x8, [x8, #0x220]
0000000000244578	blr	x8
000000000024457c	mov	x21, x0
0000000000244580	ldr	x0, [x20, #0x2c0]
0000000000244584	ldr	x8, [x0]
0000000000244588	ldr	x8, [x8, #0x220]
000000000024458c	blr	x8
0000000000244590	mov	x0, x21
0000000000244594	mov	w1, #-0x1
0000000000244598	bl	__ZNK5ccSet7NextMemEi
000000000024459c	adrp	x21, 1918 ; 0x9c2000
00000000002445a0	add	x21, x21, #0x770
00000000002445a4	adrp	x22, 1914 ; 0x9be000
00000000002445a8	add	x22, x22, #0x6a8
00000000002445ac	sub	x26, x29, #0x64
00000000002445b0	adrp	x23, 1888 ; 0x9a4000
00000000002445b4	ldr	x23, [x23, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000002445b8	stur	w0, [x29, #-0x64]
00000000002445bc	cmn	w0, #0x1
00000000002445c0	b.eq	0x244748
00000000002445c4	ldr	x25, [x20, #0x2c0]
00000000002445c8	cbz	x25, 0x24470c
00000000002445cc	mov	x0, x25
00000000002445d0	mov	x1, x21
00000000002445d4	mov	x2, x22
00000000002445d8	mov	x3, #0x0
00000000002445dc	bl	0x889340 ; symbol stub for: ___dynamic_cast
00000000002445e0	cbz	x0, 0x24470c
00000000002445e4	mov	x24, x0
00000000002445e8	ldr	x8, [x25]
00000000002445ec	ldr	x8, [x8, #0xa8]
00000000002445f0	mov	x0, x25
00000000002445f4	blr	x8
00000000002445f8	ldr	x8, [x0]
00000000002445fc	ldr	x8, [x8, #0x20]
0000000000244600	blr	x8
0000000000244604	mov	x25, x0
0000000000244608	ldr	x8, [x24]
000000000024460c	ldr	x8, [x8, #0x58]
0000000000244610	sub	x1, x29, #0x64
0000000000244614	mov	x0, x24
0000000000244618	blr	x8
000000000024461c	stur	w0, [x29, #-0x58]
0000000000244620	mov	x8, sp
0000000000244624	sub	x1, x29, #0x58
0000000000244628	mov	x0, x25
000000000024462c	bl	__Z10ccAlpha_AARK10ccMoleculeRKi
0000000000244630	ldr	x0, [x20, #0x2c0]
0000000000244634	ldr	x8, [x0]
0000000000244638	ldr	x8, [x8, #0x208]
000000000024463c	blr	x8
0000000000244640	mov	x1, x0
0000000000244644	add	x8, sp, #0x58
0000000000244648	mov	x0, sp
000000000024464c	bl	__ZNK5ccSetanERKS_
0000000000244650	ldr	w24, [sp, #0xac]
0000000000244654	tbz	w24, #0x1f, 0x244668
0000000000244658	add	x0, sp, #0x58
000000000024465c	bl	__ZNK5ccSet14CountTotalBitsEv
0000000000244660	mov	x24, x0
0000000000244664	str	w0, [sp, #0xac]
0000000000244668	add	x0, sp, #0x58
000000000024466c	bl	__ZN5ccSetD1Ev
0000000000244670	mov	x0, sp
0000000000244674	bl	__ZN5ccSetD1Ev
0000000000244678	ldr	x8, [x19, #0x8]
000000000024467c	ldr	x0, [x8, #0x10]
0000000000244680	ldr	x8, [x0, #0x528]
0000000000244684	cbz	x8, 0x2446ec
0000000000244688	add	x8, sp, #0x58
000000000024468c	bl	__ZNK15SNParentHydride20GetAllPrincipalAtomsEv
0000000000244690	ldur	w1, [x29, #-0x64]
0000000000244694	add	x0, sp, #0x58
0000000000244698	bl	__ZNK5ccSet5IsMemEi
000000000024469c	mov	x25, x0
00000000002446a0	add	x0, sp, #0x58
00000000002446a4	bl	__ZN5ccSetD1Ev
00000000002446a8	cbz	w25, 0x2446ec
00000000002446ac	ldr	x8, [x19, #0x8]
00000000002446b0	ldr	x8, [x8, #0x10]
00000000002446b4	ldr	x8, [x8, #0x528]
00000000002446b8	ldr	x25, [x8, #0x238]
00000000002446bc	ldr	x8, [x8, #0x240]
00000000002446c0	cmp	x25, x8
00000000002446c4	b.eq	0x24470c
00000000002446c8	add	x0, x25, #0x10
00000000002446cc	ldur	w1, [x29, #-0x64]
00000000002446d0	bl	__ZNK5ccSet5IsMemEi
00000000002446d4	cbnz	w0, 0x244728
00000000002446d8	add	x25, x25, #0x68
00000000002446dc	ldr	x8, [x19, #0x8]
00000000002446e0	ldr	x8, [x8, #0x10]
00000000002446e4	ldr	x8, [x8, #0x528]
00000000002446e8	b	0x2446bc
00000000002446ec	str	x26, [sp, #0x58]
00000000002446f0	sub	x0, x29, #0x80
00000000002446f4	sub	x1, x29, #0x64
00000000002446f8	add	x3, sp, #0x58
00000000002446fc	mov	x4, sp
0000000000244700	mov	x2, x23
0000000000244704	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
0000000000244708	str	w24, [x0, #0x20]
000000000024470c	ldr	x0, [x20, #0x2c0]
0000000000244710	ldr	x8, [x0]
0000000000244714	ldr	x8, [x8, #0x220]
0000000000244718	blr	x8
000000000024471c	ldur	w1, [x29, #-0x64]
0000000000244720	bl	__ZNK5ccSet7NextMemEi
0000000000244724	b	0x2445b8
0000000000244728	add	x1, x25, #0xc
000000000024472c	str	x1, [sp, #0x58]
0000000000244730	sub	x0, x29, #0x80
0000000000244734	add	x3, sp, #0x58
0000000000244738	mov	x4, sp
000000000024473c	mov	x2, x23
0000000000244740	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
0000000000244744	b	0x244708
0000000000244748	ldr	x22, [x19, #0x8]
000000000024474c	ldr	x8, [x22, #0x10]
0000000000244750	ldr	x9, [x8, #0x558]
0000000000244754	ldr	x8, [x8, #0x550]
0000000000244758	sub	x8, x9, x8
000000000024475c	lsr	x8, x8, #3
0000000000244760	cmp	w8, #0x1
0000000000244764	b.lt	0x2448f0
0000000000244768	add	x0, sp, #0x58
000000000024476c	mov	w1, #-0x1
0000000000244770	bl	__ZN5ccSetC1Ei
0000000000244774	mov	x8, sp
0000000000244778	add	x8, x8, #0x8
000000000024477c	stp	xzr, xzr, [sp, #0x8]
0000000000244780	str	x8, [sp]
0000000000244784	ldr	x8, [x19, #0x8]
0000000000244788	ldr	x21, [x8, #0x10]
000000000024478c	ldrb	w8, [x21, #0x531]
0000000000244790	cbnz	w8, 0x24479c
0000000000244794	mov	x0, x21
0000000000244798	bl	__ZNK15SNParentHydride16FindSubstituentsEv
000000000024479c	ldr	x23, [x21, #0x538]
00000000002447a0	add	x22, x21, #0x540
00000000002447a4	cmp	x23, x22
00000000002447a8	b.eq	0x2448a4
00000000002447ac	ldr	x24, [x23, #0x28]
00000000002447b0	ldr	x8, [x23, #0x30]
00000000002447b4	cmp	x24, x8
00000000002447b8	b.eq	0x244860
00000000002447bc	ldr	x0, [x24]
00000000002447c0	ldr	x8, [x0]
00000000002447c4	ldr	x8, [x8, #0x208]
00000000002447c8	blr	x8
00000000002447cc	mov	x21, x0
00000000002447d0	ldr	w0, [x0, #0x54]
00000000002447d4	tbz	w0, #0x1f, 0x2447e4
00000000002447d8	mov	x0, x21
00000000002447dc	bl	__ZNK5ccSet14CountTotalBitsEv
00000000002447e0	str	w0, [x21, #0x54]
00000000002447e4	cmp	w0, #0x2
00000000002447e8	b.ge	0x2447f4
00000000002447ec	add	x24, x24, #0x8
00000000002447f0	b	0x2447b0
00000000002447f4	ldr	x0, [x24]
00000000002447f8	ldr	x8, [x0]
00000000002447fc	ldr	x8, [x8, #0x208]
0000000000244800	blr	x8
0000000000244804	mov	x21, x0
0000000000244808	ldr	x0, [x24]
000000000024480c	ldr	x8, [x0]
0000000000244810	ldr	x8, [x8, #0x208]
0000000000244814	blr	x8
0000000000244818	mov	x0, x21
000000000024481c	mov	w1, #-0x1
0000000000244820	bl	__ZNK5ccSet7NextMemEi
0000000000244824	mov	x21, x0
0000000000244828	cmn	w21, #0x1
000000000024482c	b.eq	0x244860
0000000000244830	add	x0, sp, #0x58
0000000000244834	mov	x1, x21
0000000000244838	mov	w2, #0x1
000000000024483c	bl	__ZN5ccSet6SetMemEib
0000000000244840	ldr	x0, [x24]
0000000000244844	ldr	x8, [x0]
0000000000244848	ldr	x8, [x8, #0x208]
000000000024484c	blr	x8
0000000000244850	mov	x1, x21
0000000000244854	bl	__ZNK5ccSet7NextMemEi
0000000000244858	mov	x21, x0
000000000024485c	b	0x244828
0000000000244860	ldr	w8, [sp, #0xa8]
0000000000244864	cmn	w8, #0x1
0000000000244868	b.ne	0x2448a4
000000000024486c	ldr	x9, [x23, #0x8]
0000000000244870	cbz	x9, 0x244884
0000000000244874	mov	x8, x9
0000000000244878	ldr	x9, [x9]
000000000024487c	cbnz	x9, 0x244874
0000000000244880	b	0x244898
0000000000244884	ldr	x8, [x23, #0x10]
0000000000244888	ldr	x9, [x8]
000000000024488c	cmp	x9, x23
0000000000244890	mov	x23, x8
0000000000244894	b.ne	0x244884
0000000000244898	mov	x23, x8
000000000024489c	cmp	x8, x22
00000000002448a0	b.ne	0x2447ac
00000000002448a4	add	x0, sp, #0x58
00000000002448a8	mov	w1, #-0x1
00000000002448ac	bl	__ZNK5ccSet7NextMemEi
00000000002448b0	stur	w0, [x29, #-0x58]
00000000002448b4	cmn	w0, #0x1
00000000002448b8	b.eq	0x2448d8
00000000002448bc	sub	x0, x29, #0x80
00000000002448c0	sub	x1, x29, #0x58
00000000002448c4	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE14__erase_uniqueIiEEmRKT_
00000000002448c8	ldur	w1, [x29, #-0x58]
00000000002448cc	add	x0, sp, #0x58
00000000002448d0	bl	__ZNK5ccSet7NextMemEi
00000000002448d4	b	0x2448b0
00000000002448d8	ldr	x1, [sp, #0x8]
00000000002448dc	mov	x0, sp
00000000002448e0	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000002448e4	add	x0, sp, #0x58
00000000002448e8	bl	__ZN5ccSetD1Ev
00000000002448ec	ldr	x22, [x19, #0x8]
; ... (truncated 257 instructions)
```

### `SNNamedObjectFinder::MinimizeLocantsOfAlphabeticalSubstituents2(std::__1::list<SNParentHydride*, std::__1::allocator<SNParentHydride*>>*)`

- **符号原名**：`__ZN19SNNamedObjectFinder42MinimizeLocantsOfAlphabeticalSubstituents2EPNSt3__14listIP15SNParentHydrideNS0_9allocatorIS3_EEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：494 行

```asm
00000000002478cc	sub	sp, sp, #0x1e0
00000000002478d0	stp	x28, x27, [sp, #0x180]
00000000002478d4	stp	x26, x25, [sp, #0x190]
00000000002478d8	stp	x24, x23, [sp, #0x1a0]
00000000002478dc	stp	x22, x21, [sp, #0x1b0]
00000000002478e0	stp	x20, x19, [sp, #0x1c0]
00000000002478e4	stp	x29, x30, [sp, #0x1d0]
00000000002478e8	add	x29, sp, #0x1d0
00000000002478ec	cbz	x1, 0x247efc
00000000002478f0	mov	x9, x1
00000000002478f4	ldr	x8, [x1, #0x10]
00000000002478f8	cmp	x8, #0x2
00000000002478fc	b.lo	0x247efc
0000000000247900	sub	x8, x29, #0x70
0000000000247904	add	x8, x8, #0x8
0000000000247908	stp	xzr, xzr, [x29, #-0x68]
000000000024790c	stur	x8, [x29, #-0x70]
0000000000247910	ldr	x22, [x9, #0x8]
0000000000247914	cmp	x22, x9
0000000000247918	b.eq	0x247ed8
000000000024791c	mov	x20, x0
0000000000247920	add	x0, x0, #0x280
0000000000247924	add	x8, x20, #0x250
0000000000247928	str	x8, [sp, #0x20]
000000000024792c	sub	x8, x29, #0x88
0000000000247930	add	x23, x8, #0x10
0000000000247934	add	x8, sp, #0xe8
0000000000247938	add	x10, x8, #0x10
000000000024793c	str	x10, [sp, #0x48]
0000000000247940	add	x21, x8, #0x20
0000000000247944	adrp	x25, 1885 ; 0x9a4000
0000000000247948	ldr	x25, [x25, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000024794c	add	x24, x8, #0x28
0000000000247950	adrp	x28, 1749 ; 0x91c000
0000000000247954	add	x28, x28, #0x8e ; literal pool for: "</i>"
0000000000247958	stp	x0, x9, [sp, #0x8]
000000000024795c	stp	xzr, xzr, [x29, #-0x88]
0000000000247960	stur	xzr, [x29, #-0x78]
0000000000247964	str	x22, [sp, #0x18]
0000000000247968	add	x22, x22, #0x10
000000000024796c	str	x22, [sp, #0x90]
0000000000247970	add	x3, sp, #0x90
0000000000247974	add	x4, sp, #0x70
0000000000247978	mov	x1, x22
000000000024797c	mov	x2, x25
0000000000247980	bl	__ZNSt3__16__treeINS_12__value_typeIP15SNParentHydrideNS_6vectorINS_3mapINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IP24SNNamedObjectSubstituentNS9_ISD_EEEENS_4lessISB_EENS9_INS_4pairIKSB_SF_EEEEEENS9_ISM_EEEEEENS_19__map_value_compareIS3_SP_NSG_IS3_EELb1EEENS9_ISP_EEE25__emplace_unique_key_argsIS3_JRKNS_21piecewise_construct_tENS_5tupleIJRKS3_EEENSZ_IJEEEEEENSI_INS_15__tree_iteratorISP_PNS_11__tree_nodeISP_PvEElEEbEERKT_DpOT0_
0000000000247984	mov	x19, x0
0000000000247988	ldp	x25, x8, [x0, #0x28]
000000000024798c	cmp	x25, x8
0000000000247990	b.eq	0x247a04
0000000000247994	mov	x26, x25
0000000000247998	ldr	x27, [x26], #0x8
000000000024799c	cmp	x27, x26
00000000002479a0	b.eq	0x2479fc
00000000002479a4	ldr	x8, [x22]
00000000002479a8	ldr	x0, [x8, #0x528]
00000000002479ac	ldr	x1, [x20, #0x2c0]
00000000002479b0	add	x2, x27, #0x38
00000000002479b4	sub	x3, x29, #0x88
00000000002479b8	mov	w4, #0x1
00000000002479bc	bl	__ZNK17SNFunctionalGroup9GetLocantEPK13SNNamedObjectRKNSt3__16vectorIP24SNNamedObjectSubstituentNS3_9allocatorIS6_EEEERNS4_I8SNLocantNS7_ISC_EEEEb
00000000002479c0	ldr	x9, [x27, #0x8]
00000000002479c4	cbz	x9, 0x2479d8
00000000002479c8	mov	x8, x9
00000000002479cc	ldr	x9, [x9]
00000000002479d0	cbnz	x9, 0x2479c8
00000000002479d4	b	0x2479ec
00000000002479d8	ldr	x8, [x27, #0x10]
00000000002479dc	ldr	x9, [x8]
00000000002479e0	cmp	x9, x27
00000000002479e4	mov	x27, x8
00000000002479e8	b.ne	0x2479d8
00000000002479ec	mov	x27, x8
00000000002479f0	cmp	x8, x26
00000000002479f4	b.ne	0x2479a4
00000000002479f8	ldr	x8, [x19, #0x30]
00000000002479fc	add	x25, x25, #0x18
0000000000247a00	b	0x24798c
0000000000247a04	str	x22, [sp, #0x90]
0000000000247a08	add	x3, sp, #0x90
0000000000247a0c	add	x4, sp, #0x70
0000000000247a10	ldr	x0, [sp, #0x20]
0000000000247a14	mov	x1, x22
0000000000247a18	adrp	x2, 1885 ; 0x9a4000
0000000000247a1c	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000247a20	bl	__ZNSt3__16__treeINS_12__value_typeIP15SNParentHydrideNS_6vectorINS_3mapINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IP24SNNamedObjectSubstituentNS9_ISD_EEEENS_4lessISB_EENS9_INS_4pairIKSB_SF_EEEEEENS9_ISM_EEEEEENS_19__map_value_compareIS3_SP_NSG_IS3_EELb1EEENS9_ISP_EEE25__emplace_unique_key_argsIS3_JRKNS_21piecewise_construct_tENS_5tupleIJRKS3_EEENSZ_IJEEEEEENSI_INS_15__tree_iteratorISP_PNS_11__tree_nodeISP_PvEElEEbEERKT_DpOT0_
0000000000247a24	ldp	x9, x8, [x0, #0x28]
0000000000247a28	str	x0, [sp, #0x28]
0000000000247a2c	cmp	x9, x8
0000000000247a30	b.eq	0x247e58
0000000000247a34	str	x9, [sp, #0x30]
0000000000247a38	ldr	x10, [x9], #0x8
0000000000247a3c	str	x9, [sp, #0x38]
0000000000247a40	cmp	x10, x9
0000000000247a44	b.eq	0x247e4c
0000000000247a48	ldp	x26, x8, [x10, #0x38]
0000000000247a4c	cmp	x26, x8
0000000000247a50	str	x10, [sp, #0x40]
0000000000247a54	b.eq	0x247e08
0000000000247a58	ldr	x0, [x26]
0000000000247a5c	ldr	x8, [x0]
0000000000247a60	ldr	x8, [x8, #0x208]
0000000000247a64	blr	x8
0000000000247a68	mov	x19, x0
0000000000247a6c	ldr	x0, [x26]
0000000000247a70	ldr	x8, [x0]
0000000000247a74	ldr	x8, [x8, #0x208]
0000000000247a78	blr	x8
0000000000247a7c	mov	x0, x19
0000000000247a80	mov	w1, #-0x1
0000000000247a84	bl	__ZNK5ccSet7NextMemEi
0000000000247a88	stur	w0, [x29, #-0x8c]
0000000000247a8c	cmn	w0, #0x1
0000000000247a90	b.eq	0x247df4
0000000000247a94	ldr	x0, [x22]
0000000000247a98	add	x8, sp, #0xe8
0000000000247a9c	bl	__ZNK15SNParentHydride20GetAllPrincipalAtomsEv
0000000000247aa0	ldr	x0, [x26]
0000000000247aa4	ldr	x8, [x0]
0000000000247aa8	ldr	x8, [x8, #0x208]
0000000000247aac	blr	x8
0000000000247ab0	mov	x1, x0
0000000000247ab4	add	x0, sp, #0xe8
0000000000247ab8	bl	__ZNK5ccSet16IntersectionSizeERKS_
0000000000247abc	mov	x19, x0
0000000000247ac0	add	x0, sp, #0xe8
0000000000247ac4	bl	__ZN5ccSetD1Ev
0000000000247ac8	cmp	w19, #0x1
0000000000247acc	b.lt	0x247bb4
0000000000247ad0	ldr	x0, [x20, #0x2c0]
0000000000247ad4	ldr	x8, [x0]
0000000000247ad8	ldr	x8, [x8, #0x20]
0000000000247adc	blr	x8
0000000000247ae0	add	x8, sp, #0xe8
0000000000247ae4	sub	x1, x29, #0x8c
0000000000247ae8	bl	__Z10ccAlpha_AARK10ccMoleculeRKi
0000000000247aec	ldr	x0, [x22]
0000000000247af0	add	x8, sp, #0x90
0000000000247af4	bl	__ZNK15SNParentHydride20GetAllPrincipalAtomsEv
0000000000247af8	add	x0, sp, #0xe8
0000000000247afc	add	x1, sp, #0x90
0000000000247b00	bl	__ZNK5ccSet16IntersectionSizeERKS_
0000000000247b04	mov	x19, x0
0000000000247b08	add	x0, sp, #0x90
0000000000247b0c	bl	__ZN5ccSetD1Ev
0000000000247b10	add	x0, sp, #0xe8
0000000000247b14	bl	__ZN5ccSetD1Ev
0000000000247b18	cmp	w19, #0x2
0000000000247b1c	b.ne	0x247bf4
0000000000247b20	add	x0, sp, #0x70
0000000000247b24	adrp	x1, 1749 ; 0x91c000
0000000000247b28	add	x1, x1, #0x8a ; literal pool for: "<i>"
0000000000247b2c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000247b30	add	x0, sp, #0x70
0000000000247b34	adrp	x1, 1743 ; 0x916000
0000000000247b38	add	x1, x1, #0x4bd ; literal pool for: "N"
0000000000247b3c	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
0000000000247b40	ldr	q0, [x0]
0000000000247b44	ldr	x8, [x0, #0x10]
0000000000247b48	str	x8, [sp, #0xa0]
0000000000247b4c	str	q0, [sp, #0x90]
0000000000247b50	stp	xzr, xzr, [x0, #0x8]
0000000000247b54	str	xzr, [x0]
0000000000247b58	add	x0, sp, #0x90
0000000000247b5c	mov	x1, x28
0000000000247b60	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
0000000000247b64	ldp	x19, x2, [x0]
0000000000247b68	ldr	w8, [x0, #0x10]
0000000000247b6c	str	w8, [sp, #0x88]
0000000000247b70	ldur	w8, [x0, #0x13]
0000000000247b74	stur	w8, [sp, #0x8b]
0000000000247b78	ldrsb	w27, [x0, #0x17]
0000000000247b7c	stp	xzr, xzr, [x0, #0x8]
0000000000247b80	str	xzr, [x0]
0000000000247b84	movi.2d	v0, #0xffffffffffffffff
0000000000247b88	str	d0, [sp, #0xe8]
0000000000247b8c	mov	w8, #-0x1
0000000000247b90	str	w8, [sp, #0xf0]
0000000000247b94	tbnz	w27, #0x1f, 0x247cc8
0000000000247b98	stp	x19, x2, [sp, #0xf8]
0000000000247b9c	ldr	w8, [sp, #0x88]
0000000000247ba0	str	w8, [x21]
0000000000247ba4	ldur	w8, [sp, #0x8b]
0000000000247ba8	stur	w8, [x21, #0x3]
0000000000247bac	strb	w27, [sp, #0x10f]
0000000000247bb0	b	0x247cd4
0000000000247bb4	ldr	x0, [x22]
0000000000247bb8	ldr	x8, [x0]
0000000000247bbc	ldr	x9, [x8, #0x80]
0000000000247bc0	add	x8, sp, #0xe8
0000000000247bc4	sub	x1, x29, #0x8c
0000000000247bc8	blr	x9
0000000000247bcc	ldp	x19, x8, [x29, #-0x80]
0000000000247bd0	cmp	x19, x8
0000000000247bd4	b.hs	0x247cb0
0000000000247bd8	add	x2, sp, #0xe8
0000000000247bdc	mov	x0, x23
0000000000247be0	mov	x1, x19
0000000000247be4	bl	__ZNSt3__19allocatorI8SNLocantE9constructB8ue170006IS1_JS1_EEEvPT_DpOT0_
0000000000247be8	add	x8, x19, #0x58
0000000000247bec	stur	x8, [x29, #-0x80]
0000000000247bf0	b	0x247cbc
0000000000247bf4	add	x0, sp, #0x50
0000000000247bf8	adrp	x1, 1749 ; 0x91c000
0000000000247bfc	add	x1, x1, #0x8a ; literal pool for: "<i>"
0000000000247c00	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000247c04	add	x0, sp, #0x50
0000000000247c08	adrp	x1, 1743 ; 0x916000
0000000000247c0c	add	x1, x1, #0x4bd ; literal pool for: "N"
0000000000247c10	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
0000000000247c14	ldr	q0, [x0]
0000000000247c18	ldr	x8, [x0, #0x10]
0000000000247c1c	str	x8, [sp, #0x80]
0000000000247c20	str	q0, [sp, #0x70]
0000000000247c24	stp	xzr, xzr, [x0, #0x8]
0000000000247c28	str	xzr, [x0]
0000000000247c2c	add	x0, sp, #0x70
0000000000247c30	mov	x1, x28
0000000000247c34	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
0000000000247c38	ldr	q0, [x0]
0000000000247c3c	ldr	x8, [x0, #0x10]
0000000000247c40	str	x8, [sp, #0xa0]
0000000000247c44	str	q0, [sp, #0x90]
0000000000247c48	stp	xzr, xzr, [x0, #0x8]
0000000000247c4c	str	xzr, [x0]
0000000000247c50	add	x0, sp, #0x90
0000000000247c54	adrp	x1, 1742 ; 0x915000
0000000000247c58	add	x1, x1, #0x4b1 ; literal pool for: "'"
0000000000247c5c	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
0000000000247c60	ldp	x19, x2, [x0]
0000000000247c64	ldr	w8, [x0, #0x10]
0000000000247c68	str	w8, [sp, #0x68]
0000000000247c6c	ldur	w8, [x0, #0x13]
0000000000247c70	stur	w8, [sp, #0x6b]
0000000000247c74	ldrsb	w27, [x0, #0x17]
0000000000247c78	stp	xzr, xzr, [x0, #0x8]
0000000000247c7c	str	xzr, [x0]
0000000000247c80	movi.2d	v0, #0xffffffffffffffff
0000000000247c84	str	d0, [sp, #0xe8]
0000000000247c88	mov	w8, #-0x1
0000000000247c8c	str	w8, [sp, #0xf0]
0000000000247c90	tbnz	w27, #0x1f, 0x247d48
0000000000247c94	stp	x19, x2, [sp, #0xf8]
0000000000247c98	ldr	w8, [sp, #0x68]
0000000000247c9c	str	w8, [x21]
0000000000247ca0	ldur	w8, [sp, #0x6b]
0000000000247ca4	stur	w8, [x21, #0x3]
0000000000247ca8	strb	w27, [sp, #0x10f]
0000000000247cac	b	0x247d54
0000000000247cb0	sub	x0, x29, #0x88
; ... (truncated 244 instructions)
```

### `SNNamedObjectFinder::MinimizeMultipleBondLocants(std::__1::list<SNParentHydride*, std::__1::allocator<SNParentHydride*>>*)`

- **符号原名**：`__ZN19SNNamedObjectFinder27MinimizeMultipleBondLocantsEPNSt3__14listIP15SNParentHydrideNS0_9allocatorIS3_EEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：493 行

```asm
0000000000245600	sub	sp, sp, #0x140
0000000000245604	stp	x28, x27, [sp, #0xe0]
0000000000245608	stp	x26, x25, [sp, #0xf0]
000000000024560c	stp	x24, x23, [sp, #0x100]
0000000000245610	stp	x22, x21, [sp, #0x110]
0000000000245614	stp	x20, x19, [sp, #0x120]
0000000000245618	stp	x29, x30, [sp, #0x130]
000000000024561c	add	x29, sp, #0x130
0000000000245620	ldr	x8, [x1, #0x10]
0000000000245624	cbz	x8, 0x245cc4
0000000000245628	mov	x19, x1
000000000024562c	mov	x20, x0
0000000000245630	mov	x23, x1
0000000000245634	ldr	x8, [x23, #0x8]!
0000000000245638	ldr	x0, [x8, #0x10]
000000000024563c	ldr	x8, [x0]
0000000000245640	ldr	x8, [x8, #0x48]
0000000000245644	blr	x8
0000000000245648	cbz	w0, 0x245cc4
000000000024564c	ldr	x0, [x20, #0x2c0]
0000000000245650	ldr	x8, [x0]
0000000000245654	ldr	x8, [x8, #0x20]
0000000000245658	blr	x8
000000000024565c	mov	x21, x0
0000000000245660	add	x0, sp, #0x80
0000000000245664	mov	w1, #-0x1
0000000000245668	bl	__ZN5ccSetC1Ei
000000000024566c	ldr	x8, [x21]
0000000000245670	ldr	x8, [x8, #0x138]
0000000000245674	mov	x0, x21
0000000000245678	blr	x8
000000000024567c	cmp	w0, #0x1
0000000000245680	b.lt	0x2456c8
0000000000245684	add	w24, w0, #0x1
0000000000245688	sub	w22, w24, #0x2
000000000024568c	ldr	x8, [x21]
0000000000245690	ldr	x8, [x8, #0x1a8]
0000000000245694	mov	x0, x21
0000000000245698	mov	x1, x22
000000000024569c	blr	x8
00000000002456a0	ldr	w8, [x0, #0x1c]
00000000002456a4	cmp	w8, #0x1
00000000002456a8	b.eq	0x2456bc
00000000002456ac	add	x0, sp, #0x80
00000000002456b0	mov	x1, x22
00000000002456b4	mov	w2, #0x1
00000000002456b8	bl	__ZN5ccSet6SetMemEib
00000000002456bc	sub	w24, w24, #0x1
00000000002456c0	cmp	w24, #0x1
00000000002456c4	b.hi	0x245688
00000000002456c8	ldr	w8, [sp, #0xd0]
00000000002456cc	cmn	w8, #0x1
00000000002456d0	b.eq	0x245cbc
00000000002456d4	ldr	x24, [x19, #0x8]
00000000002456d8	cmp	x24, x19
00000000002456dc	b.eq	0x24576c
00000000002456e0	add	x0, sp, #0x28
00000000002456e4	mov	w1, #-0x1
00000000002456e8	bl	__ZN5ccSetC1Ei
00000000002456ec	ldr	x0, [x24, #0x10]
00000000002456f0	ldr	x8, [x0]
00000000002456f4	ldr	x8, [x8, #0x70]
00000000002456f8	blr	x8
00000000002456fc	mov	x22, x0
0000000000245700	ldr	x25, [x22], #0x8
0000000000245704	cmp	x25, x22
0000000000245708	b.eq	0x245750
000000000024570c	add	x1, x25, #0x28
0000000000245710	add	x0, sp, #0x28
0000000000245714	bl	__ZN5ccSetpLERKS_
0000000000245718	ldr	x9, [x25, #0x8]
000000000024571c	cbz	x9, 0x245730
0000000000245720	mov	x8, x9
0000000000245724	ldr	x9, [x9]
0000000000245728	cbnz	x9, 0x245720
000000000024572c	b	0x245744
0000000000245730	ldr	x8, [x25, #0x10]
0000000000245734	ldr	x9, [x8]
0000000000245738	cmp	x9, x25
000000000024573c	mov	x25, x8
0000000000245740	b.ne	0x245730
0000000000245744	mov	x25, x8
0000000000245748	cmp	x8, x22
000000000024574c	b.ne	0x24570c
0000000000245750	ldr	x0, [x24, #0x10]
0000000000245754	add	x1, sp, #0x28
0000000000245758	bl	__ZN15SNParentHydride21FindLowestBondLocantsERK5ccSet
000000000024575c	add	x0, sp, #0x28
0000000000245760	bl	__ZN5ccSetD1Ev
0000000000245764	ldr	x24, [x24, #0x8]
0000000000245768	b	0x2456d8
000000000024576c	ldr	x8, [x19, #0x10]
0000000000245770	cmp	x8, #0x2
0000000000245774	b.lo	0x2459d4
0000000000245778	stp	xzr, xzr, [sp, #0x30]
000000000024577c	str	xzr, [sp, #0x28]
0000000000245780	ldr	x8, [x23]
0000000000245784	ldr	x22, [x8, #0x10]
0000000000245788	mov	x0, x22
000000000024578c	bl	__ZNK15SNParentHydride17GetNumberingOrderEv
0000000000245790	ldr	x8, [x0, #0x8]
0000000000245794	add	x24, x8, #0x4
0000000000245798	mov	x0, x22
000000000024579c	bl	__ZNK15SNParentHydride17GetNumberingOrderEv
00000000002457a0	sub	x8, x24, #0x4
00000000002457a4	ldr	x9, [x0, #0x10]
00000000002457a8	cmp	x8, x9
00000000002457ac	b.eq	0x245824
00000000002457b0	mov	x0, x22
00000000002457b4	bl	__ZNK15SNParentHydride17GetNumberingOrderEv
00000000002457b8	ldr	x8, [x0, #0x10]
00000000002457bc	cmp	x24, x8
00000000002457c0	b.eq	0x24581c
00000000002457c4	ldp	w1, w2, [x24, #-0x4]
00000000002457c8	mov	x0, x21
00000000002457cc	bl	__Z10ccFindBondRK10ccMoleculeii
00000000002457d0	mov	x1, x0
00000000002457d4	cmn	w1, #0x1
00000000002457d8	b.eq	0x24580c
00000000002457dc	ldr	x8, [x21]
00000000002457e0	ldr	x8, [x8, #0x1a8]
00000000002457e4	mov	x0, x21
00000000002457e8	blr	x8
00000000002457ec	ldr	w8, [x0, #0x1c]
00000000002457f0	cmp	w8, #0x1
00000000002457f4	cset	w8, gt
00000000002457f8	strb	w8, [sp, #0x10]
00000000002457fc	add	x0, sp, #0x28
0000000000245800	add	x1, sp, #0x10
0000000000245804	bl	__ZNSt3__16vectorIbNS_9allocatorIbEEE9push_backERKb
0000000000245808	b	0x24581c
000000000024580c	strb	wzr, [sp, #0x10]
0000000000245810	add	x0, sp, #0x28
0000000000245814	add	x1, sp, #0x10
0000000000245818	bl	__ZNSt3__16vectorIbNS_9allocatorIbEEE9push_backERKb
000000000024581c	add	x24, x24, #0x4
0000000000245820	b	0x245798
0000000000245824	ldr	x24, [x19, #0x8]
0000000000245828	cmp	x24, x19
000000000024582c	b.eq	0x2459c8
0000000000245830	sub	x22, x29, #0x58
0000000000245834	ldr	x8, [x23]
0000000000245838	cmp	x24, x8
000000000024583c	b.eq	0x245940
0000000000245840	stp	xzr, xzr, [sp, #0x18]
0000000000245844	str	xzr, [sp, #0x10]
0000000000245848	ldr	x0, [x24, #0x10]
000000000024584c	bl	__ZNK15SNParentHydride17GetNumberingOrderEv
0000000000245850	ldr	x8, [x0, #0x8]
0000000000245854	add	x25, x8, #0x4
0000000000245858	ldr	x0, [x24, #0x10]
000000000024585c	bl	__ZNK15SNParentHydride17GetNumberingOrderEv
0000000000245860	sub	x8, x25, #0x4
0000000000245864	ldr	x9, [x0, #0x10]
0000000000245868	cmp	x8, x9
000000000024586c	b.eq	0x2458e4
0000000000245870	ldr	x0, [x24, #0x10]
0000000000245874	bl	__ZNK15SNParentHydride17GetNumberingOrderEv
0000000000245878	ldr	x8, [x0, #0x10]
000000000024587c	cmp	x25, x8
0000000000245880	b.eq	0x2458dc
0000000000245884	ldp	w1, w2, [x25, #-0x4]
0000000000245888	mov	x0, x21
000000000024588c	bl	__Z10ccFindBondRK10ccMoleculeii
0000000000245890	mov	x1, x0
0000000000245894	cmn	w1, #0x1
0000000000245898	b.eq	0x2458cc
000000000024589c	ldr	x8, [x21]
00000000002458a0	ldr	x8, [x8, #0x1a8]
00000000002458a4	mov	x0, x21
00000000002458a8	blr	x8
00000000002458ac	ldr	w8, [x0, #0x1c]
00000000002458b0	cmp	w8, #0x1
00000000002458b4	cset	w8, gt
00000000002458b8	sturb	w8, [x29, #-0x58]
00000000002458bc	add	x0, sp, #0x10
00000000002458c0	sub	x1, x29, #0x58
00000000002458c4	bl	__ZNSt3__16vectorIbNS_9allocatorIbEEE9push_backERKb
00000000002458c8	b	0x2458dc
00000000002458cc	sturb	wzr, [x29, #-0x58]
00000000002458d0	add	x0, sp, #0x10
00000000002458d4	sub	x1, x29, #0x58
00000000002458d8	bl	__ZNSt3__16vectorIbNS_9allocatorIbEEE9push_backERKb
00000000002458dc	add	x25, x25, #0x4
00000000002458e0	b	0x245858
00000000002458e4	ldp	x0, x8, [sp, #0x28]
00000000002458e8	lsr	x9, x8, #3
00000000002458ec	and	x9, x9, #0x1ffffffffffffff8
00000000002458f0	add	x2, x0, x9
00000000002458f4	and	x3, x8, #0x3f
00000000002458f8	ldp	x4, x8, [sp, #0x10]
00000000002458fc	lsr	x9, x8, #3
0000000000245900	and	x9, x9, #0x1ffffffffffffff8
0000000000245904	add	x6, x4, x9
0000000000245908	and	x7, x8, #0x3f
000000000024590c	str	x22, [sp]
0000000000245910	mov	x1, #0x0
0000000000245914	mov	x5, #0x0
0000000000245918	bl	__ZNSt3__125__lexicographical_compareB8ue170006IRNS_6__lessIvvEENS_14__bit_iteratorINS_6vectorIbNS_9allocatorIbEEEELb1ELm0EEES9_EEbT0_SA_T1_SB_T_
000000000024591c	cbz	w0, 0x245948
0000000000245920	ldr	x8, [x23]
0000000000245924	cmp	x8, x24
0000000000245928	b.eq	0x24599c
000000000024592c	ldr	x1, [x8, #0x10]
0000000000245930	mov	x0, x20
0000000000245934	mov	x2, x19
0000000000245938	bl	__ZN19SNNamedObjectFinder23RemoveFromConsiderationEP15SNParentHydridePNSt3__14listIS1_NS2_9allocatorIS1_EEEE
000000000024593c	b	0x245920
0000000000245940	ldr	x24, [x24, #0x8]
0000000000245944	b	0x2459c0
0000000000245948	ldp	x0, x8, [sp, #0x10]
000000000024594c	lsr	x9, x8, #3
0000000000245950	and	x9, x9, #0x1ffffffffffffff8
0000000000245954	add	x2, x0, x9
0000000000245958	and	x3, x8, #0x3f
000000000024595c	ldp	x4, x8, [sp, #0x28]
0000000000245960	lsr	x9, x8, #3
0000000000245964	and	x9, x9, #0x1ffffffffffffff8
0000000000245968	add	x6, x4, x9
000000000024596c	and	x7, x8, #0x3f
0000000000245970	str	x22, [sp]
0000000000245974	mov	x1, #0x0
0000000000245978	mov	x5, #0x0
000000000024597c	bl	__ZNSt3__125__lexicographical_compareB8ue170006IRNS_6__lessIvvEENS_14__bit_iteratorINS_6vectorIbNS_9allocatorIbEEEELb1ELm0EEES9_EEbT0_SA_T1_SB_T_
0000000000245980	cbz	w0, 0x2459ac
0000000000245984	ldr	x1, [x24, #0x10]
0000000000245988	mov	x0, x20
000000000024598c	mov	x2, x19
0000000000245990	bl	__ZN19SNNamedObjectFinder23RemoveFromConsiderationEP15SNParentHydridePNSt3__14listIS1_NS2_9allocatorIS1_EEEE
0000000000245994	mov	x8, x23
0000000000245998	b	0x2459b0
000000000024599c	add	x0, sp, #0x28
00000000002459a0	add	x1, sp, #0x10
00000000002459a4	bl	__ZNSt3__16vectorIbNS_9allocatorIbEEEaSERKS3_
00000000002459a8	b	0x2459b4
00000000002459ac	add	x8, x24, #0x8
00000000002459b0	ldr	x24, [x8]
00000000002459b4	ldr	x0, [sp, #0x10]
00000000002459b8	cbz	x0, 0x2459c0
00000000002459bc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002459c0	cmp	x24, x19
00000000002459c4	b.ne	0x245834
00000000002459c8	ldr	x0, [sp, #0x28]
00000000002459cc	cbz	x0, 0x2459d4
00000000002459d0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002459d4	ldr	x22, [x19, #0x8]
00000000002459d8	cmp	x22, x19
00000000002459dc	b.eq	0x245a4c
00000000002459e0	ldr	x0, [x22, #0x10]
00000000002459e4	ldr	x8, [x0]
; ... (truncated 243 instructions)
```

### `SNNamedObjectFinder::ApplyChainAndPGRestrictions(ccSet const&, ccSet const&, std::__1::map<molecularBaseType, std::__1::vector<SNQueryMatch, std::__1::allocator<SNQueryMatch>>, std::__1::less<molecularBaseType>, std::__1::allocator<std::__1::pair<molecularBaseType const, std::__1::vector<SNQueryMatch, std::__1::allocator<SNQueryMatch>>>>>&)`

- **符号原名**：`__ZN19SNNamedObjectFinder27ApplyChainAndPGRestrictionsERK5ccSetS2_RNSt3__13mapI17molecularBaseTypeNS3_6vectorI12SNQueryMatchNS3_9allocatorIS7_EEEENS3_4lessIS5_EENS8_INS3_4pairIKS5_SA_EEEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：485 行

```asm
000000000023fe44	stp	x28, x27, [sp, #-0x60]!
000000000023fe48	stp	x26, x25, [sp, #0x10]
000000000023fe4c	stp	x24, x23, [sp, #0x20]
000000000023fe50	stp	x22, x21, [sp, #0x30]
000000000023fe54	stp	x20, x19, [sp, #0x40]
000000000023fe58	stp	x29, x30, [sp, #0x50]
000000000023fe5c	add	x29, sp, #0x50
000000000023fe60	sub	sp, sp, #0x570
000000000023fe64	mov	x22, x3
000000000023fe68	mov	x20, x2
000000000023fe6c	mov	x21, x1
000000000023fe70	mov	x23, x0
000000000023fe74	mov	x19, x3
000000000023fe78	ldr	x1, [x19, #0x8]!
000000000023fe7c	mov	x0, x3
000000000023fe80	bl	__ZNSt3__16__treeINS_12__value_typeI17molecularBaseTypeNS_6vectorI12SNQueryMatchNS_9allocatorIS4_EEEEEENS_19__map_value_compareIS2_S8_NS_4lessIS2_EELb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
000000000023fe84	str	x19, [x22]
000000000023fe88	str	xzr, [x22, #0x10]
000000000023fe8c	str	xzr, [x19]
000000000023fe90	ldr	x0, [x23, #0x2c0]
000000000023fe94	ldr	x8, [x0]
000000000023fe98	ldr	x8, [x8, #0x20]
000000000023fe9c	blr	x8
000000000023fea0	mov	x24, x0
000000000023fea4	sub	x8, x29, #0x70
000000000023fea8	add	x8, x8, #0x8
000000000023feac	stp	xzr, xzr, [x29, #-0x68]
000000000023feb0	str	x8, [sp, #0x8]
000000000023feb4	stur	x8, [x29, #-0x70]
000000000023feb8	str	x23, [sp, #0x80]
000000000023febc	ldr	x0, [x23, #0x2c0]
000000000023fec0	ldr	x8, [x0]
000000000023fec4	ldr	x8, [x8, #0x1f8]
000000000023fec8	blr	x8
000000000023fecc	str	x0, [sp, #0x78]
000000000023fed0	ldr	x8, [x22, #0x10]
000000000023fed4	cbnz	x8, 0x240494
000000000023fed8	ldr	x8, [sp, #0x80]
000000000023fedc	ldr	x23, [x8, #0x298]
000000000023fee0	add	x8, x8, #0x2a0
000000000023fee4	str	x8, [sp, #0x40]
000000000023fee8	cmp	x23, x8
000000000023feec	b.eq	0x240494
000000000023fef0	add	x8, sp, #0x3d0
000000000023fef4	add	x26, x8, #0x10
000000000023fef8	add	x10, x8, #0xc
000000000023fefc	add	x9, x8, #0x68
000000000023ff00	stp	x9, x10, [sp, #0x68]
000000000023ff04	add	x10, x8, #0xc0
000000000023ff08	add	x9, x8, #0xf0
000000000023ff0c	stp	x9, x10, [sp, #0x58]
000000000023ff10	add	x9, x8, #0x120
000000000023ff14	add	x8, x8, #0x150
000000000023ff18	stp	x8, x9, [sp, #0x48]
000000000023ff1c	adrp	x8, 1818 ; 0x959000
000000000023ff20	ldr	q0, [x8, #0x420]
000000000023ff24	str	q0, [sp, #0x20]
000000000023ff28	adrp	x8, 1818 ; 0x959000
000000000023ff2c	ldr	q0, [x8, #0x430]
000000000023ff30	str	q0, [sp, #0x10]
000000000023ff34	str	x22, [sp, #0x38]
000000000023ff38	ldp	x27, x8, [x23, #0x28]
000000000023ff3c	cmp	x27, x8
000000000023ff40	b.eq	0x24044c
000000000023ff44	ldr	w25, [x23, #0x20]
000000000023ff48	add	x0, sp, #0x3d0
000000000023ff4c	mov	x1, x27
000000000023ff50	bl	__ZN12SNQueryMatchC2ERKS_
000000000023ff54	str	w25, [sp, #0x3cc]
000000000023ff58	add	x0, sp, #0x370
000000000023ff5c	mov	w1, #-0x1
000000000023ff60	bl	__ZN5ccSetC1Ei
000000000023ff64	add	x0, sp, #0x318
000000000023ff68	mov	w1, #-0x1
000000000023ff6c	bl	__ZN5ccSetC1Ei
000000000023ff70	bl	__ZN10StructName8InstanceEv
000000000023ff74	ldr	w1, [sp, #0x3cc]
000000000023ff78	bl	__ZN10StructName22GetFunctionalGroupImplE17molecularBaseType
000000000023ff7c	mov	x28, x0
000000000023ff80	ldr	w8, [x20, #0x50]
000000000023ff84	cmn	w8, #0x1
000000000023ff88	b.eq	0x23ffb0
000000000023ff8c	mov	x0, x26
000000000023ff90	mov	x1, x20
000000000023ff94	bl	__ZNK5ccSet10IntersectsERKS_
000000000023ff98	ldr	w8, [sp, #0x3cc]
000000000023ff9c	cmp	w8, #0x6d
000000000023ffa0	cset	w8, eq
000000000023ffa4	orr	w8, w0, w8
000000000023ffa8	tbz	w8, #0x0, 0x23ffbc
000000000023ffac	b	0x240424
000000000023ffb0	ldr	w8, [sp, #0x3cc]
000000000023ffb4	cmp	w8, #0x6d
000000000023ffb8	b.eq	0x240424
000000000023ffbc	ldr	w8, [sp, #0x3dc]
000000000023ffc0	str	w8, [sp, #0x314]
000000000023ffc4	ldr	x8, [sp, #0x80]
000000000023ffc8	ldr	x0, [x8, #0x2c0]
000000000023ffcc	ldr	x8, [x0]
000000000023ffd0	ldr	x8, [x8, #0x10]
000000000023ffd4	blr	x8
000000000023ffd8	cbz	w0, 0x240000
000000000023ffdc	ldr	x8, [sp, #0x80]
000000000023ffe0	ldr	x0, [x8, #0x2c0]
000000000023ffe4	ldr	x8, [x0]
000000000023ffe8	ldr	x8, [x8, #0x220]
000000000023ffec	blr	x8
000000000023fff0	mov	x1, x0
000000000023fff4	add	x0, sp, #0x2b8
000000000023fff8	bl	__ZN5ccSetC1ERKS_
000000000023fffc	b	0x24000c
0000000000240000	add	x0, sp, #0x2b8
0000000000240004	mov	w1, #-0x1
0000000000240008	bl	__ZN5ccSetC1Ei
000000000024000c	ldr	w8, [x21, #0x50]
0000000000240010	cmn	w8, #0x1
0000000000240014	b.eq	0x24022c
0000000000240018	ldr	x8, [x28]
000000000024001c	ldr	x8, [x8, #0x58]
0000000000240020	mov	x0, x28
0000000000240024	blr	x8
0000000000240028	mov	x28, x0
000000000024002c	mov	x0, x21
0000000000240030	mov	w1, #-0x1
0000000000240034	bl	__ZNK5ccSet7NextMemEi
0000000000240038	str	w0, [sp, #0x88]
000000000024003c	add	x1, sp, #0x88
0000000000240040	mov	x0, x24
0000000000240044	bl	__Z14ccIsAtomInRingRK10ccMoleculeRKi
0000000000240048	and	w8, w28, w0
000000000024004c	cmp	w8, #0x1
0000000000240050	b.ne	0x240084
0000000000240054	add	x8, sp, #0x88
0000000000240058	add	x1, sp, #0x314
000000000024005c	mov	x0, x24
0000000000240060	bl	__Z10ccAlpha_AARK10ccMoleculeRKi
0000000000240064	add	x1, sp, #0x88
0000000000240068	mov	x0, x21
000000000024006c	bl	__ZNK5ccSet10IntersectsERKS_
0000000000240070	mov	x19, x0
0000000000240074	add	x0, sp, #0x88
0000000000240078	bl	__ZN5ccSetD1Ev
000000000024007c	tbnz	w19, #0x0, 0x24021c
0000000000240080	b	0x24041c
0000000000240084	ldr	w8, [x20, #0x50]
0000000000240088	cmn	w8, #0x1
000000000024008c	cset	w8, eq
0000000000240090	orr	w8, w8, w28
0000000000240094	tbnz	w8, #0x0, 0x2400c8
0000000000240098	ldr	w19, [sp, #0x314]
000000000024009c	tbnz	w19, #0x1f, 0x2400c8
00000000002400a0	ldr	x8, [x24]
00000000002400a4	ldr	x8, [x8, #0x130]
00000000002400a8	mov	x0, x24
00000000002400ac	blr	x8
00000000002400b0	cmp	w0, w19
00000000002400b4	b.le	0x2400c8
00000000002400b8	ldr	w1, [sp, #0x314]
00000000002400bc	mov	x0, x21
00000000002400c0	bl	__ZNK5ccSet5IsMemEi
00000000002400c4	tbz	w0, #0x0, 0x24041c
00000000002400c8	eor	w19, w28, #0x1
00000000002400cc	ldr	w8, [x20, #0x50]
00000000002400d0	cmn	w8, #0x1
00000000002400d4	cset	w9, eq
00000000002400d8	orr	w9, w9, w19
00000000002400dc	tbnz	w9, #0x0, 0x240124
00000000002400e0	ldr	w22, [sp, #0x314]
00000000002400e4	tbnz	w22, #0x1f, 0x240180
00000000002400e8	ldr	x8, [x24]
00000000002400ec	ldr	x8, [x8, #0x130]
00000000002400f0	mov	x0, x24
00000000002400f4	blr	x8
00000000002400f8	cmp	w0, w22
00000000002400fc	b.le	0x240120
0000000000240100	add	x8, sp, #0x88
0000000000240104	add	x1, sp, #0x314
0000000000240108	mov	x0, x24
000000000024010c	bl	__Z10ccAlpha_AARK10ccMoleculeRKi
0000000000240110	add	x0, sp, #0x88
0000000000240114	mov	x1, x21
0000000000240118	bl	__ZNK5ccSet10IntersectsERKS_
000000000024011c	b	0x240070
0000000000240120	ldr	w8, [x20, #0x50]
0000000000240124	cmn	w8, #0x1
0000000000240128	cset	w8, ne
000000000024012c	orr	w8, w8, w19
0000000000240130	tbnz	w8, #0x0, 0x240180
0000000000240134	ldr	w19, [sp, #0x314]
0000000000240138	tbnz	w19, #0x1f, 0x240180
000000000024013c	ldr	x8, [x24]
0000000000240140	ldr	x8, [x8, #0x130]
0000000000240144	mov	x0, x24
0000000000240148	blr	x8
000000000024014c	cmp	w0, w19
0000000000240150	b.le	0x240180
0000000000240154	add	x8, sp, #0x88
0000000000240158	add	x1, sp, #0x314
000000000024015c	mov	x0, x24
0000000000240160	bl	__Z10ccAlpha_AARK10ccMoleculeRKi
0000000000240164	add	x1, sp, #0x88
0000000000240168	mov	x0, x21
000000000024016c	bl	__ZNK5ccSet10IntersectsERKS_
0000000000240170	mov	x19, x0
0000000000240174	add	x0, sp, #0x88
0000000000240178	bl	__ZN5ccSetD1Ev
000000000024017c	tbz	w19, #0x0, 0x24041c
0000000000240180	ldr	w8, [x20, #0x50]
0000000000240184	cmn	w8, #0x1
0000000000240188	cset	w8, ne
000000000024018c	orr	w8, w8, w28
0000000000240190	tbnz	w8, #0x0, 0x2401c4
0000000000240194	ldr	w19, [sp, #0x314]
0000000000240198	tbnz	w19, #0x1f, 0x2401c4
000000000024019c	ldr	x8, [x24]
00000000002401a0	ldr	x8, [x8, #0x130]
00000000002401a4	mov	x0, x24
00000000002401a8	blr	x8
00000000002401ac	cmp	w0, w19
00000000002401b0	b.le	0x2401c4
00000000002401b4	ldr	w1, [sp, #0x314]
00000000002401b8	mov	x0, x21
00000000002401bc	bl	__ZNK5ccSet5IsMemEi
00000000002401c0	cbz	w0, 0x24041c
00000000002401c4	ldr	w0, [sp, #0x434]
00000000002401c8	tbz	w0, #0x1f, 0x2401d8
00000000002401cc	mov	x0, x26
00000000002401d0	bl	__ZNK5ccSet14CountTotalBitsEv
00000000002401d4	str	w0, [sp, #0x434]
00000000002401d8	cmp	w0, #0x1
00000000002401dc	b.ne	0x240218
00000000002401e0	add	x8, sp, #0x88
00000000002401e4	mov	x0, x24
00000000002401e8	mov	x1, x26
00000000002401ec	bl	__Z10ccAlpha_ABRK10ccMoleculeRK5ccSet
00000000002401f0	ldr	w19, [sp, #0xdc]
00000000002401f4	tbz	w19, #0x1f, 0x240208
00000000002401f8	add	x0, sp, #0x88
00000000002401fc	bl	__ZNK5ccSet14CountTotalBitsEv
0000000000240200	mov	x19, x0
0000000000240204	str	w0, [sp, #0xdc]
0000000000240208	add	x0, sp, #0x88
000000000024020c	bl	__ZN5ccSetD1Ev
0000000000240210	cmp	w19, #0x1
0000000000240214	b.gt	0x24041c
0000000000240218	tbz	w28, #0x0, 0x24022c
000000000024021c	ldr	w1, [sp, #0x314]
0000000000240220	add	x0, sp, #0x370
0000000000240224	mov	w2, #0x1
0000000000240228	bl	__ZN5ccSet6SetMemEib
; ... (truncated 235 instructions)
```

### `SNNamedObjectFinder::GetPrioritizedHeteroAtomLowestLocants(std::__1::list<SNParentHydride*, std::__1::allocator<SNParentHydride*>>*, std::__1::map<int, int, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, int>>> const&)`

- **符号原名**：`__ZN19SNNamedObjectFinder37GetPrioritizedHeteroAtomLowestLocantsEPNSt3__14listIP15SNParentHydrideNS0_9allocatorIS3_EEEERKNS0_3mapIiiNS0_4lessIiEENS4_INS0_4pairIKiiEEEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：402 行

```asm
0000000000242edc	stp	x28, x27, [sp, #-0x60]!
0000000000242ee0	stp	x26, x25, [sp, #0x10]
0000000000242ee4	stp	x24, x23, [sp, #0x20]
0000000000242ee8	stp	x22, x21, [sp, #0x30]
0000000000242eec	stp	x20, x19, [sp, #0x40]
0000000000242ef0	stp	x29, x30, [sp, #0x50]
0000000000242ef4	add	x29, sp, #0x50
0000000000242ef8	sub	sp, sp, #0x1d0
0000000000242efc	ldr	x8, [x1, #0x10]
0000000000242f00	cbz	x8, 0x2433e4
0000000000242f04	mov	x20, x2
0000000000242f08	mov	x19, x1
0000000000242f0c	sub	x8, x29, #0x70
0000000000242f10	stp	x8, x8, [x29, #-0x70]
0000000000242f14	stur	xzr, [x29, #-0x60]
0000000000242f18	str	x0, [sp]
0000000000242f1c	ldr	x0, [x0, #0x2c0]
0000000000242f20	ldr	x8, [x0]
0000000000242f24	ldr	x8, [x8, #0x20]
0000000000242f28	blr	x8
0000000000242f2c	ldr	x28, [x20], #0x8
0000000000242f30	str	x20, [sp, #0x10]
0000000000242f34	cmp	x28, x20
0000000000242f38	b.eq	0x2433dc
0000000000242f3c	mov	x22, x0
0000000000242f40	add	x8, sp, #0xe0
0000000000242f44	add	x8, x8, #0x8
0000000000242f48	str	x8, [sp, #0x8]
0000000000242f4c	add	x8, sp, #0x18
0000000000242f50	add	x23, x8, #0x8
0000000000242f54	sub	x21, x29, #0x70
0000000000242f58	add	x27, sp, #0xfc
0000000000242f5c	adrp	x24, 1890 ; 0x9a4000
0000000000242f60	ldr	x24, [x24, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000242f64	mov	w20, #0x1
0000000000242f68	ldr	x25, [x19, #0x8]
0000000000242f6c	cmp	x25, x19
0000000000242f70	b.eq	0x243004
0000000000242f74	ldr	x26, [x25, #0x10]
0000000000242f78	ldr	w1, [x28, #0x20]
0000000000242f7c	add	x8, sp, #0x100
0000000000242f80	mov	x0, x22
0000000000242f84	mov	w2, #0x0
0000000000242f88	bl	__ZNK10ccMolecule14GetAtomsOfTypeEib
0000000000242f8c	add	x0, x26, #0x410
0000000000242f90	sub	x8, x29, #0xc8
0000000000242f94	add	x1, sp, #0x100
0000000000242f98	bl	__ZNK5ccSetanERKS_
0000000000242f9c	add	x0, sp, #0x100
0000000000242fa0	bl	__ZN5ccSetD1Ev
0000000000242fa4	ldr	x8, [x25, #0x10]
0000000000242fa8	add	x1, x8, #0x410
0000000000242fac	sub	x0, x29, #0xc8
0000000000242fb0	bl	__ZNK5ccSeteqERKS_
0000000000242fb4	ldur	w8, [x29, #-0x78]
0000000000242fb8	cmn	w8, #0x1
0000000000242fbc	cset	w8, eq
0000000000242fc0	orr	w8, w0, w8
0000000000242fc4	tbnz	w8, #0x0, 0x242ff4
0000000000242fc8	mov	w0, #0x18
0000000000242fcc	bl	0x889298 ; symbol stub for: __Znwm
0000000000242fd0	ldr	x8, [x25, #0x10]
0000000000242fd4	stp	x21, x8, [x0, #0x8]
0000000000242fd8	ldur	x8, [x29, #-0x70]
0000000000242fdc	str	x8, [x0]
0000000000242fe0	str	x0, [x8, #0x8]
0000000000242fe4	ldur	x8, [x29, #-0x60]
0000000000242fe8	add	x8, x8, #0x1
0000000000242fec	stur	x0, [x29, #-0x70]
0000000000242ff0	stur	x8, [x29, #-0x60]
0000000000242ff4	sub	x0, x29, #0xc8
0000000000242ff8	bl	__ZN5ccSetD1Ev
0000000000242ffc	ldr	x25, [x25, #0x8]
0000000000243000	b	0x242f6c
0000000000243004	ldur	x8, [x29, #-0x60]
0000000000243008	cbz	x8, 0x243328
000000000024300c	ldr	x8, [sp, #0x8]
0000000000243010	stp	xzr, xzr, [x8]
0000000000243014	str	x8, [sp, #0xe0]
0000000000243018	ldur	x8, [x29, #-0x68]
000000000024301c	ldr	x25, [x8, #0x10]
0000000000243020	ldr	w1, [x28, #0x20]
0000000000243024	add	x8, sp, #0x100
0000000000243028	mov	x0, x22
000000000024302c	mov	w2, #0x0
0000000000243030	bl	__ZNK10ccMolecule14GetAtomsOfTypeEib
0000000000243034	add	x0, x25, #0x410
0000000000243038	sub	x8, x29, #0xc8
000000000024303c	add	x1, sp, #0x100
0000000000243040	bl	__ZNK5ccSetanERKS_
0000000000243044	ldur	x8, [x29, #-0x68]
0000000000243048	ldr	x25, [x8, #0x10]
000000000024304c	ldr	w1, [x28, #0x20]
0000000000243050	add	x8, sp, #0x30
0000000000243054	mov	x0, x22
0000000000243058	mov	w2, #0x0
000000000024305c	bl	__ZNK10ccMolecule14GetAtomsOfTypeEib
0000000000243060	add	x0, x25, #0x410
0000000000243064	add	x8, sp, #0x88
0000000000243068	add	x1, sp, #0x30
000000000024306c	bl	__ZNK5ccSetanERKS_
0000000000243070	sub	x0, x29, #0xc8
0000000000243074	mov	w1, #-0x1
0000000000243078	bl	__ZNK5ccSet7NextMemEi
000000000024307c	str	w0, [sp, #0xfc]
0000000000243080	add	x0, sp, #0x88
0000000000243084	bl	__ZN5ccSetD1Ev
0000000000243088	add	x0, sp, #0x30
000000000024308c	bl	__ZN5ccSetD1Ev
0000000000243090	sub	x0, x29, #0xc8
0000000000243094	bl	__ZN5ccSetD1Ev
0000000000243098	add	x0, sp, #0x100
000000000024309c	bl	__ZN5ccSetD1Ev
00000000002430a0	ldr	w8, [sp, #0xfc]
00000000002430a4	cmn	w8, #0x1
00000000002430a8	b.eq	0x24310c
00000000002430ac	stur	x27, [x29, #-0xc8]
00000000002430b0	add	x0, sp, #0xe0
00000000002430b4	add	x1, sp, #0xfc
00000000002430b8	sub	x3, x29, #0xc8
00000000002430bc	add	x4, sp, #0x100
00000000002430c0	mov	x2, x24
00000000002430c4	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
00000000002430c8	str	w20, [x0, #0x20]
00000000002430cc	ldur	x8, [x29, #-0x68]
00000000002430d0	ldr	x25, [x8, #0x10]
00000000002430d4	ldr	w1, [x28, #0x20]
00000000002430d8	add	x8, sp, #0x100
00000000002430dc	mov	x0, x22
00000000002430e0	mov	w2, #0x0
00000000002430e4	bl	__ZNK10ccMolecule14GetAtomsOfTypeEib
00000000002430e8	add	x0, x25, #0x410
00000000002430ec	sub	x8, x29, #0xc8
00000000002430f0	add	x1, sp, #0x100
00000000002430f4	bl	__ZNK5ccSetanERKS_
00000000002430f8	ldr	w1, [sp, #0xfc]
00000000002430fc	sub	x0, x29, #0xc8
0000000000243100	bl	__ZNK5ccSet7NextMemEi
0000000000243104	str	w0, [sp, #0xfc]
0000000000243108	b	0x243090
000000000024310c	ldur	x8, [x29, #-0x68]
0000000000243110	ldr	x0, [x8, #0x10]
0000000000243114	add	x1, sp, #0xe0
0000000000243118	mov	w2, #0x0
000000000024311c	bl	__ZNK15SNParentHydride21FindLowestAtomLocantsERKNSt3__13mapIiiNS0_4lessIiEENS0_9allocatorINS0_4pairIKiiEEEEEEb
0000000000243120	ldur	x25, [x29, #-0x68]
0000000000243124	cmp	x25, x21
0000000000243128	b.eq	0x243314
000000000024312c	ldur	x8, [x29, #-0x68]
0000000000243130	cmp	x25, x8
0000000000243134	b.eq	0x24330c
0000000000243138	stp	xzr, xzr, [x23]
000000000024313c	str	x23, [sp, #0x18]
0000000000243140	ldr	x26, [x25, #0x10]
0000000000243144	ldr	w1, [x28, #0x20]
0000000000243148	add	x8, sp, #0x100
000000000024314c	mov	x0, x22
0000000000243150	mov	w2, #0x0
0000000000243154	bl	__ZNK10ccMolecule14GetAtomsOfTypeEib
0000000000243158	add	x0, x26, #0x410
000000000024315c	sub	x8, x29, #0xc8
0000000000243160	add	x1, sp, #0x100
0000000000243164	bl	__ZNK5ccSetanERKS_
0000000000243168	ldr	x26, [x25, #0x10]
000000000024316c	ldr	w1, [x28, #0x20]
0000000000243170	add	x8, sp, #0x30
0000000000243174	mov	x0, x22
0000000000243178	mov	w2, #0x0
000000000024317c	bl	__ZNK10ccMolecule14GetAtomsOfTypeEib
0000000000243180	add	x0, x26, #0x410
0000000000243184	add	x8, sp, #0x88
0000000000243188	add	x1, sp, #0x30
000000000024318c	bl	__ZNK5ccSetanERKS_
0000000000243190	sub	x0, x29, #0xc8
0000000000243194	mov	w1, #-0x1
0000000000243198	bl	__ZNK5ccSet7NextMemEi
000000000024319c	str	w0, [sp, #0xfc]
00000000002431a0	add	x0, sp, #0x88
00000000002431a4	bl	__ZN5ccSetD1Ev
00000000002431a8	add	x0, sp, #0x30
00000000002431ac	bl	__ZN5ccSetD1Ev
00000000002431b0	sub	x0, x29, #0xc8
00000000002431b4	bl	__ZN5ccSetD1Ev
00000000002431b8	add	x0, sp, #0x100
00000000002431bc	bl	__ZN5ccSetD1Ev
00000000002431c0	ldr	w8, [sp, #0xfc]
00000000002431c4	cmn	w8, #0x1
00000000002431c8	b.eq	0x243228
00000000002431cc	stur	x27, [x29, #-0xc8]
00000000002431d0	add	x0, sp, #0x18
00000000002431d4	add	x1, sp, #0xfc
00000000002431d8	sub	x3, x29, #0xc8
00000000002431dc	add	x4, sp, #0x100
00000000002431e0	mov	x2, x24
00000000002431e4	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
00000000002431e8	str	w20, [x0, #0x20]
00000000002431ec	ldr	x26, [x25, #0x10]
00000000002431f0	ldr	w1, [x28, #0x20]
00000000002431f4	add	x8, sp, #0x100
00000000002431f8	mov	x0, x22
00000000002431fc	mov	w2, #0x0
0000000000243200	bl	__ZNK10ccMolecule14GetAtomsOfTypeEib
0000000000243204	add	x0, x26, #0x410
0000000000243208	sub	x8, x29, #0xc8
000000000024320c	add	x1, sp, #0x100
0000000000243210	bl	__ZNK5ccSetanERKS_
0000000000243214	ldr	w1, [sp, #0xfc]
0000000000243218	sub	x0, x29, #0xc8
000000000024321c	bl	__ZNK5ccSet7NextMemEi
0000000000243220	str	w0, [sp, #0xfc]
0000000000243224	b	0x2431b0
0000000000243228	ldr	x0, [x25, #0x10]
000000000024322c	add	x1, sp, #0x18
0000000000243230	mov	w2, #0x0
0000000000243234	bl	__ZNK15SNParentHydride21FindLowestAtomLocantsERKNSt3__13mapIiiNS0_4lessIiEENS0_9allocatorINS0_4pairIKiiEEEEEEb
0000000000243238	stp	xzr, xzr, [x29, #-0xc0]
000000000024323c	stur	xzr, [x29, #-0xc8]
0000000000243240	ldur	x8, [x29, #-0x68]
0000000000243244	ldr	x1, [x8, #0x10]
0000000000243248	ldr	x2, [x25, #0x10]
000000000024324c	add	x3, sp, #0xe0
0000000000243250	add	x4, sp, #0x18
0000000000243254	sub	x5, x29, #0xc8
0000000000243258	bl	__ZNK19SNNamedObjectFinder22GetChainLowAtomLocantsER15SNParentHydrideS1_RNSt3__13mapIiiNS2_4lessIiEENS2_9allocatorINS2_4pairIKiiEEEEEESC_RNS2_6vectorI24SNHydrideNumberingChoiceNS6_ISE_EEEE
000000000024325c	ldp	x26, x8, [x29, #-0xc8]
0000000000243260	sub	x8, x8, x26
0000000000243264	cmp	x8, #0x1c0
0000000000243268	b.ne	0x2432f0
000000000024326c	ldr	x0, [x25, #0x10]
0000000000243270	bl	__ZNK15SNParentHydride17GetNumberingOrderEv
0000000000243274	mov	x1, x0
0000000000243278	mov	x0, x26
000000000024327c	bl	__ZNK24SNHydrideNumberingChoiceeqERKS_
0000000000243280	cbz	w0, 0x2432b4
0000000000243284	ldur	x0, [x29, #-0x68]
0000000000243288	cmp	x25, x0
000000000024328c	b.eq	0x2432e0
0000000000243290	ldp	x9, x8, [x0]
0000000000243294	str	x8, [x9, #0x8]
0000000000243298	ldr	x8, [x0, #0x8]
000000000024329c	str	x9, [x8]
00000000002432a0	ldur	x8, [x29, #-0x60]
00000000002432a4	sub	x8, x8, #0x1
00000000002432a8	stur	x8, [x29, #-0x60]
00000000002432ac	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002432b0	b	0x243284
00000000002432b4	ldp	x26, x8, [x25]
00000000002432b8	str	x8, [x26, #0x8]
00000000002432bc	ldr	x8, [x25, #0x8]
00000000002432c0	str	x26, [x8]
; ... (truncated 152 instructions)
```

### `SNNamedObjectFinder::MinimizePrincipalGroupLocants(std::__1::list<SNParentHydride*, std::__1::allocator<SNParentHydride*>>*)`

- **符号原名**：`__ZN19SNNamedObjectFinder29MinimizePrincipalGroupLocantsEPNSt3__14listIP15SNParentHydrideNS0_9allocatorIS3_EEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：352 行

```asm
0000000000244cf4	sub	sp, sp, #0xb0
0000000000244cf8	stp	x28, x27, [sp, #0x50]
0000000000244cfc	stp	x26, x25, [sp, #0x60]
0000000000244d00	stp	x24, x23, [sp, #0x70]
0000000000244d04	stp	x22, x21, [sp, #0x80]
0000000000244d08	stp	x20, x19, [sp, #0x90]
0000000000244d0c	stp	x29, x30, [sp, #0xa0]
0000000000244d10	add	x29, sp, #0xa0
0000000000244d14	ldr	x8, [x1, #0x10]
0000000000244d18	cbz	x8, 0x2451fc
0000000000244d1c	mov	x19, x1
0000000000244d20	mov	x25, x1
0000000000244d24	ldr	x8, [x25, #0x8]!
0000000000244d28	ldr	x8, [x8, #0x10]
0000000000244d2c	ldr	x8, [x8, #0x528]
0000000000244d30	cbz	x8, 0x2451fc
0000000000244d34	mov	x20, x0
0000000000244d38	add	x8, sp, #0x30
0000000000244d3c	add	x23, x8, #0x8
0000000000244d40	stp	xzr, xzr, [sp, #0x38]
0000000000244d44	str	x23, [sp, #0x30]
0000000000244d48	ldr	x0, [x0, #0x2c0]
0000000000244d4c	ldr	x8, [x0]
0000000000244d50	ldr	x8, [x8, #0x20]
0000000000244d54	blr	x8
0000000000244d58	ldr	x8, [x25]
0000000000244d5c	ldr	x21, [x8, #0x10]
0000000000244d60	ldr	x8, [x21, #0x528]
0000000000244d64	ldr	x24, [x8, #0x238]
0000000000244d68	ldr	x8, [x8, #0x240]
0000000000244d6c	cmp	x24, x8
0000000000244d70	b.eq	0x244e30
0000000000244d74	adrp	x22, 1888 ; 0x9a4000
0000000000244d78	ldr	x22, [x22, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000244d7c	mov	w26, #0x1
0000000000244d80	add	x1, x24, #0xc
0000000000244d84	ldr	x12, [sp, #0x38]
0000000000244d88	cbz	x12, 0x244dd4
0000000000244d8c	ldr	w8, [x1]
0000000000244d90	mov	x13, x23
0000000000244d94	mov	x9, x12
0000000000244d98	mov	x10, x13
0000000000244d9c	ldr	w11, [x12, #0x1c]
0000000000244da0	add	x12, x12, #0x8
0000000000244da4	cmp	w11, w8
0000000000244da8	csel	x12, x12, x9, lt
0000000000244dac	csel	x13, x13, x9, lt
0000000000244db0	ldr	x12, [x12]
0000000000244db4	cbnz	x12, 0x244d94
0000000000244db8	cmp	x13, x23
0000000000244dbc	b.eq	0x244dd4
0000000000244dc0	cmp	w11, w8
0000000000244dc4	csel	x9, x10, x9, lt
0000000000244dc8	ldr	w9, [x9, #0x1c]
0000000000244dcc	cmp	w8, w9
0000000000244dd0	b.ge	0x244e08
0000000000244dd4	str	x1, [sp, #0x18]
0000000000244dd8	add	x0, sp, #0x30
0000000000244ddc	add	x3, sp, #0x18
0000000000244de0	mov	x4, sp
0000000000244de4	mov	x2, x22
0000000000244de8	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
0000000000244dec	str	w26, [x0, #0x20]
0000000000244df0	add	x24, x24, #0x68
0000000000244df4	ldr	x8, [x21, #0x528]
0000000000244df8	ldr	x8, [x8, #0x240]
0000000000244dfc	cmp	x24, x8
0000000000244e00	b.ne	0x244d80
0000000000244e04	b	0x244e30
0000000000244e08	str	x1, [sp, #0x18]
0000000000244e0c	add	x0, sp, #0x30
0000000000244e10	add	x3, sp, #0x18
0000000000244e14	mov	x4, sp
0000000000244e18	mov	x2, x22
0000000000244e1c	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
0000000000244e20	ldr	w8, [x0, #0x20]
0000000000244e24	add	w8, w8, #0x1
0000000000244e28	str	w8, [x0, #0x20]
0000000000244e2c	b	0x244df0
0000000000244e30	ldr	x24, [x21, #0x550]
0000000000244e34	ldr	x8, [x21, #0x558]
0000000000244e38	cmp	x24, x8
0000000000244e3c	b.eq	0x244f2c
0000000000244e40	adrp	x22, 1888 ; 0x9a4000
0000000000244e44	ldr	x22, [x22, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000244e48	mov	w26, #0x1
0000000000244e4c	ldr	x9, [x24]
0000000000244e50	ldr	x9, [x9, #0x528]
0000000000244e54	cbz	x9, 0x244f20
0000000000244e58	ldr	x27, [x9, #0x238]
0000000000244e5c	ldr	x9, [x9, #0x240]
0000000000244e60	cmp	x27, x9
0000000000244e64	b.eq	0x244f20
0000000000244e68	add	x1, x27, #0xc
0000000000244e6c	ldr	x12, [sp, #0x38]
0000000000244e70	cbz	x12, 0x244ebc
0000000000244e74	ldr	w8, [x1]
0000000000244e78	mov	x13, x23
0000000000244e7c	mov	x9, x12
0000000000244e80	mov	x10, x13
0000000000244e84	ldr	w11, [x12, #0x1c]
0000000000244e88	add	x12, x12, #0x8
0000000000244e8c	cmp	w11, w8
0000000000244e90	csel	x12, x12, x9, lt
0000000000244e94	csel	x13, x13, x9, lt
0000000000244e98	ldr	x12, [x12]
0000000000244e9c	cbnz	x12, 0x244e7c
0000000000244ea0	cmp	x13, x23
0000000000244ea4	b.eq	0x244ebc
0000000000244ea8	cmp	w11, w8
0000000000244eac	csel	x9, x10, x9, lt
0000000000244eb0	ldr	w9, [x9, #0x1c]
0000000000244eb4	cmp	w8, w9
0000000000244eb8	b.ge	0x244ef4
0000000000244ebc	str	x1, [sp, #0x18]
0000000000244ec0	add	x0, sp, #0x30
0000000000244ec4	add	x3, sp, #0x18
0000000000244ec8	mov	x4, sp
0000000000244ecc	mov	x2, x22
0000000000244ed0	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
0000000000244ed4	str	w26, [x0, #0x20]
0000000000244ed8	add	x27, x27, #0x68
0000000000244edc	ldr	x8, [x24]
0000000000244ee0	ldr	x8, [x8, #0x528]
0000000000244ee4	ldr	x8, [x8, #0x240]
0000000000244ee8	cmp	x27, x8
0000000000244eec	b.ne	0x244e68
0000000000244ef0	b	0x244f1c
0000000000244ef4	str	x1, [sp, #0x18]
0000000000244ef8	add	x0, sp, #0x30
0000000000244efc	add	x3, sp, #0x18
0000000000244f00	mov	x4, sp
0000000000244f04	mov	x2, x22
0000000000244f08	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
0000000000244f0c	ldr	w8, [x0, #0x20]
0000000000244f10	add	w8, w8, #0x1
0000000000244f14	str	w8, [x0, #0x20]
0000000000244f18	b	0x244ed8
0000000000244f1c	ldr	x8, [x21, #0x558]
0000000000244f20	add	x24, x24, #0x8
0000000000244f24	cmp	x24, x8
0000000000244f28	b.ne	0x244e4c
0000000000244f2c	add	x1, sp, #0x30
0000000000244f30	mov	x0, x21
0000000000244f34	mov	w2, #0x0
0000000000244f38	bl	__ZNK15SNParentHydride21FindLowestAtomLocantsERKNSt3__13mapIiiNS0_4lessIiEENS0_9allocatorINS0_4pairIKiiEEEEEEb
0000000000244f3c	ldr	x28, [x19, #0x8]
0000000000244f40	cmp	x28, x19
0000000000244f44	b.eq	0x2451f0
0000000000244f48	add	x8, sp, #0x18
0000000000244f4c	add	x22, x8, #0x8
0000000000244f50	adrp	x23, 1888 ; 0x9a4000
0000000000244f54	ldr	x23, [x23, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000244f58	mov	w27, #0x1
0000000000244f5c	ldr	x8, [x25]
0000000000244f60	cmp	x28, x8
0000000000244f64	b.ne	0x244f78
0000000000244f68	ldr	x28, [x8, #0x8]
0000000000244f6c	cmp	x28, x19
0000000000244f70	b.ne	0x244f60
0000000000244f74	b	0x2451f0
0000000000244f78	stp	xzr, xzr, [x22]
0000000000244f7c	str	x22, [sp, #0x18]
0000000000244f80	ldr	x8, [x28, #0x10]
0000000000244f84	ldr	x9, [x8, #0x528]
0000000000244f88	ldr	x24, [x9, #0x238]
0000000000244f8c	ldr	x9, [x9, #0x240]
0000000000244f90	cmp	x24, x9
0000000000244f94	b.eq	0x245040
0000000000244f98	add	x1, x24, #0xc
0000000000244f9c	ldr	x12, [sp, #0x20]
0000000000244fa0	cbz	x12, 0x244fec
0000000000244fa4	ldr	w8, [x1]
0000000000244fa8	mov	x13, x22
0000000000244fac	mov	x9, x12
0000000000244fb0	mov	x10, x13
0000000000244fb4	ldr	w11, [x12, #0x1c]
0000000000244fb8	add	x12, x12, #0x8
0000000000244fbc	cmp	w11, w8
0000000000244fc0	csel	x12, x12, x9, lt
0000000000244fc4	csel	x13, x13, x9, lt
0000000000244fc8	ldr	x12, [x12]
0000000000244fcc	cbnz	x12, 0x244fac
0000000000244fd0	cmp	x13, x22
0000000000244fd4	b.eq	0x244fec
0000000000244fd8	cmp	w11, w8
0000000000244fdc	csel	x9, x10, x9, lt
0000000000244fe0	ldr	w9, [x9, #0x1c]
0000000000244fe4	cmp	w8, w9
0000000000244fe8	b.ge	0x245018
0000000000244fec	str	x1, [sp]
0000000000244ff0	add	x0, sp, #0x18
0000000000244ff4	mov	x3, sp
0000000000244ff8	add	x4, sp, #0x48
0000000000244ffc	mov	x2, x23
0000000000245000	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
0000000000245004	str	w27, [x0, #0x20]
0000000000245008	add	x24, x24, #0x68
000000000024500c	ldr	x8, [x28, #0x10]
0000000000245010	ldr	x9, [x8, #0x528]
0000000000245014	b	0x244f8c
0000000000245018	str	x1, [sp]
000000000024501c	add	x0, sp, #0x18
0000000000245020	mov	x3, sp
0000000000245024	add	x4, sp, #0x48
0000000000245028	mov	x2, x23
000000000024502c	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
0000000000245030	ldr	w8, [x0, #0x20]
0000000000245034	add	w8, w8, #0x1
0000000000245038	str	w8, [x0, #0x20]
000000000024503c	b	0x245008
0000000000245040	ldr	x24, [x8, #0x550]
0000000000245044	ldr	x9, [x8, #0x558]
0000000000245048	cmp	x24, x9
000000000024504c	b.eq	0x245128
0000000000245050	ldr	x9, [x24]
0000000000245054	ldr	x9, [x9, #0x528]
0000000000245058	ldr	x26, [x9, #0x238]
000000000024505c	ldr	x9, [x9, #0x240]
0000000000245060	cmp	x26, x9
0000000000245064	b.eq	0x245120
0000000000245068	add	x1, x26, #0xc
000000000024506c	ldr	x12, [sp, #0x20]
0000000000245070	cbz	x12, 0x2450bc
0000000000245074	ldr	w8, [x1]
0000000000245078	mov	x13, x22
000000000024507c	mov	x9, x12
0000000000245080	mov	x10, x13
0000000000245084	ldr	w11, [x12, #0x1c]
0000000000245088	add	x12, x12, #0x8
000000000024508c	cmp	w11, w8
0000000000245090	csel	x12, x12, x9, lt
0000000000245094	csel	x13, x13, x9, lt
0000000000245098	ldr	x12, [x12]
000000000024509c	cbnz	x12, 0x24507c
00000000002450a0	cmp	x13, x22
00000000002450a4	b.eq	0x2450bc
00000000002450a8	cmp	w11, w8
00000000002450ac	csel	x9, x10, x9, lt
00000000002450b0	ldr	w9, [x9, #0x1c]
00000000002450b4	cmp	w8, w9
00000000002450b8	b.ge	0x2450f4
00000000002450bc	str	x1, [sp]
00000000002450c0	add	x0, sp, #0x18
00000000002450c4	mov	x3, sp
00000000002450c8	add	x4, sp, #0x48
00000000002450cc	mov	x2, x23
00000000002450d0	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
00000000002450d4	str	w27, [x0, #0x20]
00000000002450d8	add	x26, x26, #0x68
; ... (truncated 102 instructions)
```

### `SNNamedObjectFinder::MinimizeLocantsOfAtomsWithNonstandardBondingNumbers(std::__1::list<SNParentHydride*, std::__1::allocator<SNParentHydride*>>*)`

- **符号原名**：`__ZN19SNNamedObjectFinder51MinimizeLocantsOfAtomsWithNonstandardBondingNumbersEPNSt3__14listIP15SNParentHydrideNS0_9allocatorIS3_EEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：343 行

```asm
000000000024868c	stp	x28, x27, [sp, #-0x60]!
0000000000248690	stp	x26, x25, [sp, #0x10]
0000000000248694	stp	x24, x23, [sp, #0x20]
0000000000248698	stp	x22, x21, [sp, #0x30]
000000000024869c	stp	x20, x19, [sp, #0x40]
00000000002486a0	stp	x29, x30, [sp, #0x50]
00000000002486a4	add	x29, sp, #0x50
00000000002486a8	sub	sp, sp, #0x250
00000000002486ac	str	x1, [sp, #0x8]
00000000002486b0	ldr	x8, [x1, #0x10]
00000000002486b4	cbz	x8, 0x248b1c
00000000002486b8	mov	x25, x0
00000000002486bc	ldr	x0, [x0, #0x2c0]
00000000002486c0	ldr	x8, [x0]
00000000002486c4	ldr	x8, [x8, #0x1f8]
00000000002486c8	blr	x8
00000000002486cc	mov	x21, x0
00000000002486d0	ldr	x8, [x0]
00000000002486d4	ldr	x8, [x8, #0x130]
00000000002486d8	blr	x8
00000000002486dc	mov	x1, x0
00000000002486e0	sub	x0, x29, #0xc0
00000000002486e4	bl	__ZN5ccSetC1Ei
00000000002486e8	ldr	x8, [x21]
00000000002486ec	ldr	x8, [x8, #0x130]
00000000002486f0	mov	x0, x21
00000000002486f4	blr	x8
00000000002486f8	mov	x1, x0
00000000002486fc	add	x0, sp, #0x188
0000000000248700	bl	__ZN5ccSetC1Ei
0000000000248704	add	x8, sp, #0x170
0000000000248708	add	x8, x8, #0x8
000000000024870c	stp	xzr, xzr, [sp, #0x178]
0000000000248710	str	x8, [sp, #0x38]
0000000000248714	stp	xzr, x8, [sp, #0x168]
0000000000248718	add	x8, sp, #0x158
000000000024871c	add	x8, x8, #0x8
0000000000248720	stp	x8, xzr, [sp, #0x158]
0000000000248724	ldr	x8, [sp, #0x8]
0000000000248728	ldr	x26, [x8, #0x8]
000000000024872c	cmp	x26, x8
0000000000248730	b.eq	0x248af4
0000000000248734	add	x8, sp, #0xf0
0000000000248738	add	x27, x8, #0x8
000000000024873c	add	x28, sp, #0x40
0000000000248740	adrp	x22, 1884 ; 0x9a4000
0000000000248744	ldr	x22, [x22, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000248748	mov	w19, #0x1
000000000024874c	adrp	x8, 1809 ; 0x959000
0000000000248750	ldr	q0, [x8, #0x420]
0000000000248754	str	q0, [sp, #0x20]
0000000000248758	adrp	x8, 1809 ; 0x959000
000000000024875c	ldr	q0, [x8, #0x430]
0000000000248760	str	q0, [sp, #0x10]
0000000000248764	str	x25, [sp]
0000000000248768	ldr	x8, [x26, #0x10]
000000000024876c	add	x0, x8, #0x308
0000000000248770	mov	w1, #-0x1
0000000000248774	bl	__ZNK5ccSet7NextMemEi
0000000000248778	stur	w0, [x29, #-0x64]
000000000024877c	cmn	w0, #0x1
0000000000248780	b.eq	0x2489d8
0000000000248784	ldr	x0, [x25, #0x2c0]
0000000000248788	ldr	x8, [x0]
000000000024878c	ldr	x8, [x8, #0x178]
0000000000248790	sub	x1, x29, #0x64
0000000000248794	blr	x8
0000000000248798	mov	x23, x0
000000000024879c	str	w0, [sp, #0x150]
00000000002487a0	tbnz	w0, #0x1f, 0x2489c4
00000000002487a4	ldr	x8, [x21]
00000000002487a8	ldr	x8, [x8, #0x130]
00000000002487ac	mov	x0, x21
00000000002487b0	blr	x8
00000000002487b4	cmp	w0, w23
00000000002487b8	b.le	0x2489c4
00000000002487bc	ldr	w1, [sp, #0x150]
00000000002487c0	sub	x0, x29, #0xc0
00000000002487c4	bl	__ZNK5ccSet5IsMemEi
00000000002487c8	tbnz	w0, #0x0, 0x2489c4
00000000002487cc	ldr	w1, [sp, #0x150]
00000000002487d0	add	x0, sp, #0x188
00000000002487d4	bl	__ZNK5ccSet5IsMemEi
00000000002487d8	tbnz	w0, #0x0, 0x2489c4
00000000002487dc	ldr	w1, [sp, #0x150]
00000000002487e0	ldr	x8, [x21]
00000000002487e4	ldr	x8, [x8, #0x198]
00000000002487e8	mov	x0, x21
00000000002487ec	blr	x8
00000000002487f0	ldr	w8, [x0, #0x14]
00000000002487f4	str	w8, [sp, #0x14c]
00000000002487f8	ldr	w1, [sp, #0x150]
00000000002487fc	ldr	x8, [x21]
0000000000248800	ldr	x8, [x8, #0x198]
0000000000248804	mov	x0, x21
0000000000248808	blr	x8
000000000024880c	ldr	w20, [x0, #0x30]
0000000000248810	cbz	w20, 0x248848
0000000000248814	bl	__Z11csGetPTablev
0000000000248818	ldr	w8, [sp, #0x14c]
000000000024881c	dup.4s	v0, w8
0000000000248820	ldr	q1, [sp, #0x20]
0000000000248824	add.4s	v0, v0, v1
0000000000248828	ldr	q1, [sp, #0x10]
000000000024882c	cmhi.4s	v0, v1, v0
0000000000248830	xtn.4h	v0, v0
0000000000248834	umaxv.4h	h0, v0
0000000000248838	fmov	w9, s0
000000000024883c	tbnz	w9, #0x0, 0x248848
0000000000248840	sub	w8, w8, w20
0000000000248844	str	w8, [sp, #0x14c]
0000000000248848	add	x0, sp, #0x14c
000000000024884c	bl	__Z34GetHeteroatomStandardBondingNumberRKi
0000000000248850	mov	x23, x0
0000000000248854	add	x1, sp, #0x150
0000000000248858	mov	x0, x21
000000000024885c	bl	__Z9ccValenceRK10ccMoleculeRKi
0000000000248860	str	w0, [sp, #0x148]
0000000000248864	cmp	w23, w0
0000000000248868	b.ne	0x248880
000000000024886c	ldr	w1, [sp, #0x150]
0000000000248870	sub	x0, x29, #0xc0
0000000000248874	mov	w2, #0x1
0000000000248878	bl	__ZN5ccSet6SetMemEib
000000000024887c	b	0x2489c4
0000000000248880	add	x8, sp, #0x98
0000000000248884	add	x1, sp, #0x150
0000000000248888	mov	x0, x21
000000000024888c	bl	__Z10ccAlpha_AARK10ccMoleculeRKi
0000000000248890	bl	__Z15GetChalcogenSetv
0000000000248894	mov	x1, x0
0000000000248898	add	x8, sp, #0x40
000000000024889c	mov	x0, x21
00000000002488a0	mov	w2, #0x0
00000000002488a4	bl	__ZNK10ccMolecule14GetAtomsOfTypeERK5ccSetb
00000000002488a8	add	x8, sp, #0xf0
00000000002488ac	add	x0, sp, #0x98
00000000002488b0	add	x1, sp, #0x40
00000000002488b4	bl	__ZNK5ccSetanERKS_
00000000002488b8	add	x0, sp, #0x40
00000000002488bc	bl	__ZN5ccSetD1Ev
00000000002488c0	add	x0, sp, #0x98
00000000002488c4	bl	__ZN5ccSetD1Ev
00000000002488c8	add	x0, sp, #0xf0
00000000002488cc	mov	w1, #-0x1
00000000002488d0	bl	__ZNK5ccSet7NextMemEi
00000000002488d4	mov	x24, x0
00000000002488d8	mov	w20, #0x0
00000000002488dc	cmn	w24, #0x1
00000000002488e0	b.eq	0x248934
00000000002488e4	ldr	w1, [sp, #0x150]
00000000002488e8	mov	x0, x21
00000000002488ec	mov	x2, x24
00000000002488f0	bl	__Z10ccFindBondRK10ccMoleculeii
00000000002488f4	mov	x1, x0
00000000002488f8	cmn	w1, #0x1
00000000002488fc	b.eq	0x248920
0000000000248900	ldr	x8, [x21]
0000000000248904	ldr	x8, [x8, #0x1a8]
0000000000248908	mov	x0, x21
000000000024890c	blr	x8
0000000000248910	cbz	x0, 0x248920
0000000000248914	ldr	w8, [x0, #0x1c]
0000000000248918	cmp	w8, #0x2
000000000024891c	cinc	w20, w20, eq
0000000000248920	add	x0, sp, #0xf0
0000000000248924	mov	x1, x24
0000000000248928	bl	__ZNK5ccSet7NextMemEi
000000000024892c	mov	x24, x0
0000000000248930	b	0x2488dc
0000000000248934	ldr	w8, [sp, #0x148]
0000000000248938	sub	w8, w8, w20, lsl #1
000000000024893c	ldr	w1, [sp, #0x150]
0000000000248940	cmp	w8, w23
0000000000248944	b.ne	0x248958
0000000000248948	sub	x0, x29, #0xc0
000000000024894c	mov	w2, #0x1
0000000000248950	bl	__ZN5ccSet6SetMemEib
0000000000248954	b	0x2489bc
0000000000248958	add	x0, sp, #0x188
000000000024895c	mov	w2, #0x1
0000000000248960	bl	__ZN5ccSet6SetMemEib
0000000000248964	ldr	w0, [sp, #0x14c]
0000000000248968	bl	__Z33GetHeterocycleHeteroatomSeniorityi
000000000024896c	str	w0, [sp, #0x40]
0000000000248970	str	x28, [sp, #0x98]
0000000000248974	add	x0, sp, #0x170
0000000000248978	add	x1, sp, #0x40
000000000024897c	add	x3, sp, #0x98
0000000000248980	sub	x4, x29, #0x60
0000000000248984	mov	x2, x22
0000000000248988	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_3mapIi5ccSetNS_4lessIiEENS_9allocatorINS_4pairIKiS3_EEEEEEEENS_19__map_value_compareIiSC_S5_Lb1EEENS6_ISC_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJOiEEENSL_IJEEEEEENS7_INS_15__tree_iteratorISC_PNS_11__tree_nodeISC_PvEElEEbEERKT_DpOT0_
000000000024898c	add	x0, x0, #0x28
0000000000248990	add	x8, sp, #0x148
0000000000248994	str	x8, [sp, #0x98]
0000000000248998	add	x1, sp, #0x148
000000000024899c	add	x3, sp, #0x98
00000000002489a0	sub	x4, x29, #0x60
00000000002489a4	mov	x2, x22
00000000002489a8	bl	__ZNSt3__16__treeINS_12__value_typeIi5ccSetEENS_19__map_value_compareIiS3_NS_4lessIiEELb1EEENS_9allocatorIS3_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSF_IJEEEEEENS_4pairINS_15__tree_iteratorIS3_PNS_11__tree_nodeIS3_PvEElEEbEERKT_DpOT0_
00000000002489ac	add	x0, x0, #0x28
00000000002489b0	ldur	w1, [x29, #-0x64]
00000000002489b4	mov	w2, #0x1
00000000002489b8	bl	__ZN5ccSet6SetMemEib
00000000002489bc	add	x0, sp, #0xf0
00000000002489c0	bl	__ZN5ccSetD1Ev
00000000002489c4	ldr	x8, [x26, #0x10]
00000000002489c8	add	x0, x8, #0x308
00000000002489cc	ldur	w1, [x29, #-0x64]
00000000002489d0	bl	__ZNK5ccSet7NextMemEi
00000000002489d4	b	0x248778
00000000002489d8	ldr	x24, [sp, #0x170]
00000000002489dc	ldr	x8, [sp, #0x38]
00000000002489e0	cmp	x24, x8
00000000002489e4	b.eq	0x248adc
00000000002489e8	ldr	x20, [x24, #0x28]
00000000002489ec	add	x25, x24, #0x30
00000000002489f0	cmp	x20, x25
00000000002489f4	b.eq	0x248aa0
00000000002489f8	stp	xzr, xzr, [x27]
00000000002489fc	add	x23, x20, #0x28
0000000000248a00	str	x27, [sp, #0xf0]
0000000000248a04	mov	x0, x23
0000000000248a08	mov	w1, #-0x1
0000000000248a0c	bl	__ZNK5ccSet7NextMemEi
0000000000248a10	str	w0, [sp, #0x40]
0000000000248a14	cmn	w0, #0x1
0000000000248a18	b.eq	0x248a4c
0000000000248a1c	str	x28, [sp, #0x98]
0000000000248a20	add	x0, sp, #0xf0
0000000000248a24	add	x1, sp, #0x40
0000000000248a28	add	x3, sp, #0x98
0000000000248a2c	add	x4, sp, #0x150
0000000000248a30	mov	x2, x22
0000000000248a34	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
0000000000248a38	str	w19, [x0, #0x20]
0000000000248a3c	ldr	w1, [sp, #0x40]
0000000000248a40	mov	x0, x23
0000000000248a44	bl	__ZNK5ccSet7NextMemEi
0000000000248a48	b	0x248a10
0000000000248a4c	ldr	x0, [x26, #0x10]
0000000000248a50	add	x1, sp, #0xf0
0000000000248a54	mov	w2, #0x0
0000000000248a58	bl	__ZNK15SNParentHydride21FindLowestAtomLocantsERKNSt3__13mapIiiNS0_4lessIiEENS0_9allocatorINS0_4pairIKiiEEEEEEb
0000000000248a5c	ldr	x1, [sp, #0xf8]
0000000000248a60	add	x0, sp, #0xf0
0000000000248a64	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000248a68	ldr	x9, [x20, #0x8]
0000000000248a6c	cbz	x9, 0x248a80
0000000000248a70	mov	x8, x9
; ... (truncated 93 instructions)
```

### `SNNamedObjectFinder::MinimizeLocantsOfStereoBonds(std::__1::list<SNParentHydride*, std::__1::allocator<SNParentHydride*>>*, ccCIPBondType const&)`

- **符号原名**：`__ZN19SNNamedObjectFinder28MinimizeLocantsOfStereoBondsEPNSt3__14listIP15SNParentHydrideNS0_9allocatorIS3_EEEERK13ccCIPBondType`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：320 行

```asm
0000000000249fe0	sub	sp, sp, #0x1f0
0000000000249fe4	stp	x28, x27, [sp, #0x190]
0000000000249fe8	stp	x26, x25, [sp, #0x1a0]
0000000000249fec	stp	x24, x23, [sp, #0x1b0]
0000000000249ff0	stp	x22, x21, [sp, #0x1c0]
0000000000249ff4	stp	x20, x19, [sp, #0x1d0]
0000000000249ff8	stp	x29, x30, [sp, #0x1e0]
0000000000249ffc	add	x29, sp, #0x1e0
000000000024a000	ldr	x8, [x1, #0x10]
000000000024a004	cbz	x8, 0x24a408
000000000024a008	mov	x19, x2
000000000024a00c	mov	x20, x1
000000000024a010	mov	x21, x0
000000000024a014	sub	x0, x29, #0xc0
000000000024a018	mov	w1, #-0x1
000000000024a01c	bl	__ZN5ccSetC1Ei
000000000024a020	ldr	x0, [x21, #0x2c0]
000000000024a024	ldr	x8, [x0]
000000000024a028	ldr	x8, [x8, #0x20]
000000000024a02c	blr	x8
000000000024a030	mov	x27, x0
000000000024a034	mov	x26, x20
000000000024a038	ldr	x8, [x26, #0x8]!
000000000024a03c	ldr	x23, [x8, #0x10]
000000000024a040	ldr	x8, [x23]
000000000024a044	ldr	x8, [x8, #0xb0]
000000000024a048	mov	x0, x23
000000000024a04c	blr	x8
000000000024a050	ldr	x22, [x0]
000000000024a054	ldr	x8, [x23]
000000000024a058	ldr	x8, [x8, #0xb0]
000000000024a05c	mov	x0, x23
000000000024a060	blr	x8
000000000024a064	add	x8, x0, #0x8
000000000024a068	cmp	x22, x8
000000000024a06c	b.eq	0x24a0c8
000000000024a070	ldr	w8, [x22, #0x20]
000000000024a074	ldr	w9, [x19]
000000000024a078	cmp	w8, w9
000000000024a07c	b.ne	0x24a090
000000000024a080	ldr	w1, [x22, #0x1c]
000000000024a084	sub	x0, x29, #0xc0
000000000024a088	mov	w2, #0x1
000000000024a08c	bl	__ZN5ccSet6SetMemEib
000000000024a090	ldr	x8, [x22, #0x8]
000000000024a094	mov	x9, x22
000000000024a098	cbz	x8, 0x24a0b0
000000000024a09c	ldr	x9, [x8]
000000000024a0a0	mov	x22, x8
000000000024a0a4	mov	x8, x9
000000000024a0a8	cbnz	x9, 0x24a09c
000000000024a0ac	b	0x24a054
000000000024a0b0	ldr	x22, [x9, #0x10]
000000000024a0b4	ldr	x8, [x22]
000000000024a0b8	cmp	x8, x9
000000000024a0bc	mov	x9, x22
000000000024a0c0	b.ne	0x24a0b0
000000000024a0c4	b	0x24a054
000000000024a0c8	add	x0, x23, #0x360
000000000024a0cc	sub	x1, x29, #0xc0
000000000024a0d0	bl	__ZNK5ccSet10IntersectsERKS_
000000000024a0d4	tbz	w0, #0x0, 0x24a0e8
000000000024a0d8	sub	x1, x29, #0xc0
000000000024a0dc	mov	x0, x23
000000000024a0e0	bl	__ZN15SNParentHydride21FindLowestBondLocantsERK5ccSet
000000000024a0e4	b	0x24a19c
000000000024a0e8	add	x8, sp, #0x70
000000000024a0ec	sub	x1, x29, #0xc0
000000000024a0f0	mov	x0, x27
000000000024a0f4	bl	__Z10ccAlpha_BARK10ccMoleculeRK5ccSet
000000000024a0f8	add	x1, x23, #0x308
000000000024a0fc	add	x8, sp, #0xc8
000000000024a100	add	x0, sp, #0x70
000000000024a104	bl	__ZNK5ccSetanERKS_
000000000024a108	add	x22, sp, #0x70
000000000024a10c	add	x0, sp, #0x70
000000000024a110	bl	__ZN5ccSetD1Ev
000000000024a114	add	x8, x22, #0x8
000000000024a118	stp	xzr, xzr, [sp, #0x78]
000000000024a11c	str	x8, [sp, #0x70]
000000000024a120	add	x0, sp, #0xc8
000000000024a124	mov	w1, #-0x1
000000000024a128	bl	__ZNK5ccSet7NextMemEi
000000000024a12c	sub	x22, x29, #0x60
000000000024a130	adrp	x24, 1882 ; 0x9a4000
000000000024a134	ldr	x24, [x24, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000024a138	mov	w25, #0x1
000000000024a13c	stur	w0, [x29, #-0x60]
000000000024a140	cmn	w0, #0x1
000000000024a144	b.eq	0x24a178
000000000024a148	str	x22, [sp, #0x18]
000000000024a14c	add	x0, sp, #0x70
000000000024a150	sub	x1, x29, #0x60
000000000024a154	add	x3, sp, #0x18
000000000024a158	add	x4, sp, #0x10
000000000024a15c	mov	x2, x24
000000000024a160	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000024a164	str	w25, [x0, #0x20]
000000000024a168	ldur	w1, [x29, #-0x60]
000000000024a16c	add	x0, sp, #0xc8
000000000024a170	bl	__ZNK5ccSet7NextMemEi
000000000024a174	b	0x24a13c
000000000024a178	add	x1, sp, #0x70
000000000024a17c	mov	x0, x23
000000000024a180	mov	w2, #0x0
000000000024a184	bl	__ZNK15SNParentHydride21FindLowestAtomLocantsERKNSt3__13mapIiiNS0_4lessIiEENS0_9allocatorINS0_4pairIKiiEEEEEEb
000000000024a188	ldr	x1, [sp, #0x78]
000000000024a18c	add	x0, sp, #0x70
000000000024a190	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000024a194	add	x0, sp, #0xc8
000000000024a198	bl	__ZN5ccSetD1Ev
000000000024a19c	str	x27, [sp, #0x8]
000000000024a1a0	ldr	x27, [x20, #0x8]
000000000024a1a4	cmp	x27, x20
000000000024a1a8	b.eq	0x24a400
000000000024a1ac	add	x8, sp, #0x18
000000000024a1b0	add	x8, x8, #0x8
000000000024a1b4	str	x8, [sp]
000000000024a1b8	add	x28, sp, #0x10
000000000024a1bc	adrp	x24, 1882 ; 0x9a4000
000000000024a1c0	ldr	x24, [x24, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000024a1c4	mov	w22, #0x1
000000000024a1c8	ldr	x8, [x26]
000000000024a1cc	cmp	x27, x8
000000000024a1d0	b.ne	0x24a1e4
000000000024a1d4	ldr	x27, [x8, #0x8]
000000000024a1d8	cmp	x27, x20
000000000024a1dc	b.ne	0x24a1cc
000000000024a1e0	b	0x24a400
000000000024a1e4	add	x0, sp, #0xc8
000000000024a1e8	mov	w1, #-0x1
000000000024a1ec	bl	__ZN5ccSetC1Ei
000000000024a1f0	ldr	x0, [x27, #0x10]
000000000024a1f4	ldr	x8, [x0]
000000000024a1f8	ldr	x8, [x8, #0xb0]
000000000024a1fc	blr	x8
000000000024a200	ldr	x25, [x0]
000000000024a204	ldr	x0, [x27, #0x10]
000000000024a208	ldr	x8, [x0]
000000000024a20c	ldr	x8, [x8, #0xb0]
000000000024a210	blr	x8
000000000024a214	add	x8, x0, #0x8
000000000024a218	cmp	x25, x8
000000000024a21c	b.eq	0x24a278
000000000024a220	ldr	w8, [x25, #0x20]
000000000024a224	ldr	w9, [x19]
000000000024a228	cmp	w8, w9
000000000024a22c	b.ne	0x24a240
000000000024a230	ldr	w1, [x25, #0x1c]
000000000024a234	add	x0, sp, #0xc8
000000000024a238	mov	w2, #0x1
000000000024a23c	bl	__ZN5ccSet6SetMemEib
000000000024a240	ldr	x8, [x25, #0x8]
000000000024a244	mov	x9, x25
000000000024a248	cbz	x8, 0x24a260
000000000024a24c	ldr	x9, [x8]
000000000024a250	mov	x25, x8
000000000024a254	mov	x8, x9
000000000024a258	cbnz	x9, 0x24a24c
000000000024a25c	b	0x24a204
000000000024a260	ldr	x25, [x9, #0x10]
000000000024a264	ldr	x8, [x25]
000000000024a268	cmp	x8, x9
000000000024a26c	mov	x9, x25
000000000024a270	b.ne	0x24a260
000000000024a274	b	0x24a204
000000000024a278	ldr	x8, [x27, #0x10]
000000000024a27c	add	x0, x8, #0x360
000000000024a280	add	x1, sp, #0xc8
000000000024a284	bl	__ZNK5ccSet10IntersectsERKS_
000000000024a288	tbz	w0, #0x0, 0x24a29c
000000000024a28c	ldr	x0, [x27, #0x10]
000000000024a290	add	x1, sp, #0xc8
000000000024a294	bl	__ZN15SNParentHydride21FindLowestBondLocantsERK5ccSet
000000000024a298	b	0x24a340
000000000024a29c	add	x8, sp, #0x18
000000000024a2a0	sub	x1, x29, #0xc0
000000000024a2a4	ldr	x0, [sp, #0x8]
000000000024a2a8	bl	__Z10ccAlpha_BARK10ccMoleculeRK5ccSet
000000000024a2ac	ldr	x8, [x27, #0x10]
000000000024a2b0	add	x1, x8, #0x308
000000000024a2b4	add	x8, sp, #0x70
000000000024a2b8	add	x0, sp, #0x18
000000000024a2bc	bl	__ZNK5ccSetanERKS_
000000000024a2c0	add	x0, sp, #0x18
000000000024a2c4	bl	__ZN5ccSetD1Ev
000000000024a2c8	ldr	x8, [sp]
000000000024a2cc	stp	xzr, xzr, [x8]
000000000024a2d0	str	x8, [sp, #0x18]
000000000024a2d4	add	x0, sp, #0x70
000000000024a2d8	mov	w1, #-0x1
000000000024a2dc	bl	__ZNK5ccSet7NextMemEi
000000000024a2e0	str	w0, [sp, #0x10]
000000000024a2e4	cmn	w0, #0x1
000000000024a2e8	b.eq	0x24a31c
000000000024a2ec	stur	x28, [x29, #-0x60]
000000000024a2f0	add	x0, sp, #0x18
000000000024a2f4	add	x1, sp, #0x10
000000000024a2f8	sub	x3, x29, #0x60
000000000024a2fc	sub	x4, x29, #0x68
000000000024a300	mov	x2, x24
000000000024a304	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000024a308	str	w22, [x0, #0x20]
000000000024a30c	ldr	w1, [sp, #0x10]
000000000024a310	add	x0, sp, #0x70
000000000024a314	bl	__ZNK5ccSet7NextMemEi
000000000024a318	b	0x24a2e0
000000000024a31c	ldr	x0, [x27, #0x10]
000000000024a320	add	x1, sp, #0x18
000000000024a324	mov	w2, #0x0
000000000024a328	bl	__ZNK15SNParentHydride21FindLowestAtomLocantsERKNSt3__13mapIiiNS0_4lessIiEENS0_9allocatorINS0_4pairIKiiEEEEEEb
000000000024a32c	ldr	x1, [sp, #0x20]
000000000024a330	add	x0, sp, #0x18
000000000024a334	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000024a338	add	x0, sp, #0x70
000000000024a33c	bl	__ZN5ccSetD1Ev
000000000024a340	stp	xzr, xzr, [sp, #0x78]
000000000024a344	str	xzr, [sp, #0x70]
000000000024a348	ldr	x2, [x27, #0x10]
000000000024a34c	sub	x3, x29, #0xc0
000000000024a350	add	x4, sp, #0xc8
000000000024a354	add	x5, sp, #0x70
000000000024a358	mov	x1, x23
000000000024a35c	bl	__ZNK19SNNamedObjectFinder22GetChainLowBondLocantsER15SNParentHydrideS1_RK5ccSetS4_RNSt3__16vectorI24SNHydrideNumberingChoiceNS5_9allocatorIS7_EEEE
000000000024a360	ldp	x25, x8, [sp, #0x70]
000000000024a364	sub	x8, x8, x25
000000000024a368	cmp	x8, #0x1c0
000000000024a36c	b.ne	0x24a3b8
000000000024a370	ldr	x0, [x27, #0x10]
000000000024a374	bl	__ZNK15SNParentHydride17GetNumberingOrderEv
000000000024a378	mov	x1, x0
000000000024a37c	mov	x0, x25
000000000024a380	bl	__ZNK24SNHydrideNumberingChoiceeqERKS_
000000000024a384	ldr	x25, [x27, #0x10]
000000000024a388	cbz	w0, 0x24a3c0
000000000024a38c	sub	x0, x29, #0xc0
000000000024a390	add	x1, sp, #0xc8
000000000024a394	bl	__ZN5ccSetaSERKS_
000000000024a398	ldr	x8, [x26]
000000000024a39c	cmp	x27, x8
000000000024a3a0	b.eq	0x24a3dc
000000000024a3a4	ldr	x1, [x8, #0x10]
000000000024a3a8	mov	x0, x21
000000000024a3ac	mov	x2, x20
000000000024a3b0	bl	__ZN19SNNamedObjectFinder23RemoveFromConsiderationEP15SNParentHydridePNSt3__14listIS1_NS2_9allocatorIS1_EEEE
000000000024a3b4	b	0x24a398
000000000024a3b8	add	x8, x27, #0x8
000000000024a3bc	b	0x24a3d4
000000000024a3c0	mov	x0, x21
000000000024a3c4	mov	x1, x25
; ... (truncated 70 instructions)
```

### `SNNamedObjectFinder::GetSymmetricOverrideChain(std::__1::list<SNParentHydride*, std::__1::allocator<SNParentHydride*>> const&, std::__1::list<SNParentHydride*, std::__1::allocator<SNParentHydride*>>&)`

- **符号原名**：`__ZN19SNNamedObjectFinder25GetSymmetricOverrideChainERKNSt3__14listIP15SNParentHydrideNS0_9allocatorIS3_EEEERS6_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：293 行

```asm
0000000000238830	stp	x28, x27, [sp, #-0x60]!
0000000000238834	stp	x26, x25, [sp, #0x10]
0000000000238838	stp	x24, x23, [sp, #0x20]
000000000023883c	stp	x22, x21, [sp, #0x30]
0000000000238840	stp	x20, x19, [sp, #0x40]
0000000000238844	stp	x29, x30, [sp, #0x50]
0000000000238848	add	x29, sp, #0x50
000000000023884c	sub	sp, sp, #0x220
0000000000238850	ldr	x8, [x1, #0x10]
0000000000238854	cbz	x8, 0x238c28
0000000000238858	mov	x19, x2
000000000023885c	mov	x20, x1
0000000000238860	mov	x21, x0
0000000000238864	ldr	x0, [x0, #0x2c0]
0000000000238868	ldr	x8, [x0]
000000000023886c	ldr	x8, [x8, #0x20]
0000000000238870	blr	x8
0000000000238874	mov	x22, x0
0000000000238878	ldr	x0, [x21, #0x2c0]
000000000023887c	ldr	x8, [x0]
0000000000238880	ldr	x8, [x8, #0x120]
0000000000238884	blr	x8
0000000000238888	bl	__ZNK10ccSymmetry15EquivalentAtomsEv
000000000023888c	mov	x23, x0
0000000000238890	ldr	x0, [x21, #0x2c0]
0000000000238894	ldr	x8, [x0]
0000000000238898	ldr	x8, [x8, #0x120]
000000000023889c	blr	x8
00000000002388a0	sub	x8, x29, #0xa8
00000000002388a4	bl	__ZNK10ccSymmetry11UniqueAtomsEv
00000000002388a8	ldur	w0, [x29, #-0x54]
00000000002388ac	tbz	w0, #0x1f, 0x2388bc
00000000002388b0	sub	x0, x29, #0xa8
00000000002388b4	bl	__ZNK5ccSet14CountTotalBitsEv
00000000002388b8	stur	w0, [x29, #-0x54]
00000000002388bc	cmp	w0, #0x2
00000000002388c0	b.lt	0x2388cc
00000000002388c4	sub	x0, x29, #0xa8
00000000002388c8	bl	__ZN5ccSet5clearEv
00000000002388cc	ldr	x26, [x20, #0x8]
00000000002388d0	cmp	x26, x20
00000000002388d4	b.eq	0x238c10
00000000002388d8	ldr	x24, [x26, #0x10]
00000000002388dc	mov	x0, x21
00000000002388e0	bl	__ZN19SNNamedObjectFinder20GetRequiredBaseAtomsEv
00000000002388e4	add	x24, x24, #0x308
00000000002388e8	ldr	w8, [x0, #0x50]
00000000002388ec	cmn	w8, #0x1
00000000002388f0	b.eq	0x23890c
00000000002388f4	mov	x0, x21
00000000002388f8	bl	__ZN19SNNamedObjectFinder20GetRequiredBaseAtomsEv
00000000002388fc	mov	x1, x0
0000000000238900	mov	x0, x24
0000000000238904	bl	__ZNK5ccSet8ContainsERKS_
0000000000238908	tbz	w0, #0x0, 0x238c08
000000000023890c	ldr	x25, [x26, #0x10]
0000000000238910	ldr	w0, [x25, #0x35c]
0000000000238914	tbz	w0, #0x1f, 0x238924
0000000000238918	add	x0, x25, #0x308
000000000023891c	bl	__ZNK5ccSet14CountTotalBitsEv
0000000000238920	str	w0, [x25, #0x35c]
0000000000238924	cmp	w0, #0x1
0000000000238928	b.ne	0x23894c
000000000023892c	mov	x0, x24
0000000000238930	mov	w1, #-0x1
0000000000238934	bl	__ZNK5ccSet7NextMemEi
0000000000238938	mov	x1, x0
000000000023893c	sub	x0, x29, #0xa8
0000000000238940	bl	__ZNK5ccSet5IsMemEi
0000000000238944	tbnz	w0, #0x0, 0x238974
0000000000238948	b	0x238c08
000000000023894c	ldr	w25, [x23, #0x30]
0000000000238950	subs	w25, w25, #0x1
0000000000238954	b.lt	0x238c08
0000000000238958	mov	x0, x23
000000000023895c	mov	x1, x25
0000000000238960	bl	__ZNK10ccSetArrayixEi
0000000000238964	mov	x1, x0
0000000000238968	mov	x0, x24
000000000023896c	bl	__ZNK5ccSet10IntersectsERKS_
0000000000238970	tbz	w0, #0x0, 0x238950
0000000000238974	sub	x0, x29, #0x100
0000000000238978	mov	w1, #-0x1
000000000023897c	bl	__ZN5ccSetC1Ei
0000000000238980	add	x0, sp, #0x118
0000000000238984	mov	w1, #-0x1
0000000000238988	bl	__ZN5ccSetC1Ei
000000000023898c	add	x0, sp, #0xc0
0000000000238990	mov	w1, #-0x1
0000000000238994	bl	__ZN5ccSetC1Ei
0000000000238998	mov	x0, x24
000000000023899c	mov	w1, #-0x1
00000000002389a0	bl	__ZNK5ccSet7NextMemEi
00000000002389a4	str	w0, [sp, #0xbc]
00000000002389a8	cmn	w0, #0x1
00000000002389ac	b.eq	0x238a48
00000000002389b0	ldr	x0, [x21, #0x2c0]
00000000002389b4	ldr	x8, [x0]
00000000002389b8	ldr	x8, [x8, #0x120]
00000000002389bc	blr	x8
00000000002389c0	ldr	w1, [sp, #0xbc]
00000000002389c4	bl	__ZNK10ccSymmetry16AtomsOrbitNumberEi
00000000002389c8	mov	x25, x0
00000000002389cc	sub	x0, x29, #0x100
00000000002389d0	mov	x1, x25
00000000002389d4	mov	w2, #0x1
00000000002389d8	bl	__ZN5ccSet6SetMemEib
00000000002389dc	add	x8, sp, #0x8
00000000002389e0	add	x1, sp, #0xbc
00000000002389e4	mov	x0, x22
00000000002389e8	bl	__Z10ccAlpha_AARK10ccMoleculeRKi
00000000002389ec	add	x8, sp, #0x60
00000000002389f0	add	x0, sp, #0x8
00000000002389f4	mov	x1, x24
00000000002389f8	bl	__ZNK5ccSetmiERKS_
00000000002389fc	ldr	w27, [sp, #0xb0]
0000000000238a00	add	x0, sp, #0x60
0000000000238a04	bl	__ZN5ccSetD1Ev
0000000000238a08	add	x0, sp, #0x8
0000000000238a0c	bl	__ZN5ccSetD1Ev
0000000000238a10	cmn	w27, #0x1
0000000000238a14	b.eq	0x238a38
0000000000238a18	ldr	w1, [sp, #0xbc]
0000000000238a1c	add	x0, sp, #0xc0
0000000000238a20	mov	w2, #0x1
0000000000238a24	bl	__ZN5ccSet6SetMemEib
0000000000238a28	add	x0, sp, #0x118
0000000000238a2c	mov	x1, x25
0000000000238a30	mov	w2, #0x1
0000000000238a34	bl	__ZN5ccSet6SetMemEib
0000000000238a38	ldr	w1, [sp, #0xbc]
0000000000238a3c	mov	x0, x24
0000000000238a40	bl	__ZNK5ccSet7NextMemEi
0000000000238a44	b	0x2389a4
0000000000238a48	ldr	w8, [sp, #0x168]
0000000000238a4c	cmn	w8, #0x1
0000000000238a50	b.eq	0x238bf0
0000000000238a54	ldr	w0, [sp, #0x16c]
0000000000238a58	tbz	w0, #0x1f, 0x238a68
0000000000238a5c	add	x0, sp, #0x118
0000000000238a60	bl	__ZNK5ccSet14CountTotalBitsEv
0000000000238a64	str	w0, [sp, #0x16c]
0000000000238a68	cmp	w0, #0x1
0000000000238a6c	b.gt	0x238bf0
0000000000238a70	ldr	x24, [x26, #0x10]
0000000000238a74	ldr	w0, [x24, #0x35c]
0000000000238a78	tbz	w0, #0x1f, 0x238a88
0000000000238a7c	add	x0, x24, #0x308
0000000000238a80	bl	__ZNK5ccSet14CountTotalBitsEv
0000000000238a84	str	w0, [x24, #0x35c]
0000000000238a88	cmp	w0, #0x2
0000000000238a8c	b.lt	0x238ab8
0000000000238a90	ldr	w8, [sp, #0x110]
0000000000238a94	cmn	w8, #0x1
0000000000238a98	b.eq	0x238bf0
0000000000238a9c	ldr	w0, [sp, #0x114]
0000000000238aa0	tbz	w0, #0x1f, 0x238ab0
0000000000238aa4	add	x0, sp, #0xc0
0000000000238aa8	bl	__ZNK5ccSet14CountTotalBitsEv
0000000000238aac	str	w0, [sp, #0x114]
0000000000238ab0	cmp	w0, #0x1
0000000000238ab4	b.eq	0x238bf0
0000000000238ab8	ldr	x0, [x26, #0x10]
0000000000238abc	ldr	x8, [x0]
0000000000238ac0	ldr	x8, [x8, #0x30]
0000000000238ac4	blr	x8
0000000000238ac8	tbnz	w0, #0x0, 0x238bc4
0000000000238acc	ldr	x24, [x26, #0x10]
0000000000238ad0	ldr	w0, [x24, #0x35c]
0000000000238ad4	tbz	w0, #0x1f, 0x238ae4
0000000000238ad8	add	x0, x24, #0x308
0000000000238adc	bl	__ZNK5ccSet14CountTotalBitsEv
0000000000238ae0	str	w0, [x24, #0x35c]
0000000000238ae4	cmp	w0, #0x2
0000000000238ae8	b.lt	0x238bc4
0000000000238aec	ldr	x25, [x26, #0x10]
0000000000238af0	ldr	w24, [x25, #0x35c]
0000000000238af4	tbz	w24, #0x1f, 0x238b08
0000000000238af8	add	x0, x25, #0x308
0000000000238afc	bl	__ZNK5ccSet14CountTotalBitsEv
0000000000238b00	mov	x24, x0
0000000000238b04	str	w0, [x25, #0x35c]
0000000000238b08	ldur	w25, [x29, #-0xac]
0000000000238b0c	tbz	w25, #0x1f, 0x238b20
0000000000238b10	sub	x0, x29, #0x100
0000000000238b14	bl	__ZNK5ccSet14CountTotalBitsEv
0000000000238b18	mov	x25, x0
0000000000238b1c	stur	w0, [x29, #-0xac]
0000000000238b20	mov	x0, x24
0000000000238b24	mov	w1, #0x2
0000000000238b28	bl	0x8894c0 ; symbol stub for: _div
0000000000238b2c	lsr	x8, x0, #32
0000000000238b30	cmp	x8, #0x0
0000000000238b34	ccmp	w0, #0x1, #0x8, eq
0000000000238b38	cinc	w8, w0, lt
0000000000238b3c	cmp	w25, w8
0000000000238b40	b.ne	0x238bf0
0000000000238b44	ldr	w0, [sp, #0x114]
0000000000238b48	tbz	w0, #0x1f, 0x238b58
0000000000238b4c	add	x0, sp, #0xc0
0000000000238b50	bl	__ZNK5ccSet14CountTotalBitsEv
0000000000238b54	str	w0, [sp, #0x114]
0000000000238b58	cmp	w0, #0x2
0000000000238b5c	b.ne	0x238bf0
0000000000238b60	add	x0, sp, #0xc0
0000000000238b64	mov	w1, #-0x1
0000000000238b68	bl	__ZNK5ccSet7NextMemEi
0000000000238b6c	mov	x24, x0
0000000000238b70	str	w24, [sp, #0xbc]
0000000000238b74	cmn	w24, #0x1
0000000000238b78	b.eq	0x238bc4
0000000000238b7c	ldr	x0, [x26, #0x10]
0000000000238b80	bl	__ZNK15SNParentHydride17GetNumberingOrderEv
0000000000238b84	ldr	x8, [x0, #0x8]
0000000000238b88	ldr	w8, [x8]
0000000000238b8c	cmp	w24, w8
0000000000238b90	b.eq	0x238bb0
0000000000238b94	ldr	w24, [sp, #0xbc]
0000000000238b98	ldr	x0, [x26, #0x10]
0000000000238b9c	bl	__ZNK15SNParentHydride17GetNumberingOrderEv
0000000000238ba0	ldr	x8, [x0, #0x10]
0000000000238ba4	ldur	w8, [x8, #-0x4]
0000000000238ba8	cmp	w24, w8
0000000000238bac	b.ne	0x238bf0
0000000000238bb0	ldr	w1, [sp, #0xbc]
0000000000238bb4	add	x0, sp, #0xc0
0000000000238bb8	bl	__ZNK5ccSet7NextMemEi
0000000000238bbc	mov	x24, x0
0000000000238bc0	b	0x238b70
0000000000238bc4	mov	w0, #0x18
0000000000238bc8	bl	0x889298 ; symbol stub for: __Znwm
0000000000238bcc	ldr	x8, [x26, #0x10]
0000000000238bd0	stp	x19, x8, [x0, #0x8]
0000000000238bd4	ldr	x8, [x19]
0000000000238bd8	str	x8, [x0]
0000000000238bdc	str	x0, [x8, #0x8]
0000000000238be0	str	x0, [x19]
0000000000238be4	ldr	x8, [x19, #0x10]
0000000000238be8	add	x8, x8, #0x1
0000000000238bec	str	x8, [x19, #0x10]
0000000000238bf0	add	x0, sp, #0xc0
0000000000238bf4	bl	__ZN5ccSetD1Ev
0000000000238bf8	add	x0, sp, #0x118
0000000000238bfc	bl	__ZN5ccSetD1Ev
0000000000238c00	sub	x0, x29, #0x100
0000000000238c04	bl	__ZN5ccSetD1Ev
0000000000238c08	ldr	x26, [x26, #0x8]
0000000000238c0c	b	0x2388d0
0000000000238c10	ldr	x8, [x19, #0x10]
0000000000238c14	cbz	x8, 0x238c20
; ... (truncated 43 instructions)
```

### `SNNamedObjectFinder::MaximizeNumberOfAtomsWithNonstandardBondingNumbers(std::__1::list<SNParentHydride*, std::__1::allocator<SNParentHydride*>>*)`

- **符号原名**：`__ZN19SNNamedObjectFinder50MaximizeNumberOfAtomsWithNonstandardBondingNumbersEPNSt3__14listIP15SNParentHydrideNS0_9allocatorIS3_EEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：277 行

```asm
0000000000248238	stp	x28, x27, [sp, #-0x60]!
000000000024823c	stp	x26, x25, [sp, #0x10]
0000000000248240	stp	x24, x23, [sp, #0x20]
0000000000248244	stp	x22, x21, [sp, #0x30]
0000000000248248	stp	x20, x19, [sp, #0x40]
000000000024824c	stp	x29, x30, [sp, #0x50]
0000000000248250	add	x29, sp, #0x50
0000000000248254	sub	sp, sp, #0x220
0000000000248258	str	x1, [sp, #0x30]
000000000024825c	ldr	x8, [x1, #0x10]
0000000000248260	cmp	x8, #0x2
0000000000248264	b.lo	0x2485e4
0000000000248268	mov	x20, x0
000000000024826c	ldr	x0, [x0, #0x2c0]
0000000000248270	ldr	x8, [x0]
0000000000248274	ldr	x8, [x8, #0x1f8]
0000000000248278	blr	x8
000000000024827c	mov	x21, x0
0000000000248280	ldr	x8, [x0]
0000000000248284	ldr	x8, [x8, #0x130]
0000000000248288	blr	x8
000000000024828c	mov	x1, x0
0000000000248290	sub	x0, x29, #0xb8
0000000000248294	bl	__ZN5ccSetC1Ei
0000000000248298	ldr	x8, [x21]
000000000024829c	ldr	x8, [x8, #0x130]
00000000002482a0	mov	x0, x21
00000000002482a4	blr	x8
00000000002482a8	mov	x1, x0
00000000002482ac	add	x0, sp, #0x160
00000000002482b0	bl	__ZN5ccSetC1Ei
00000000002482b4	add	x8, sp, #0x148
00000000002482b8	add	x8, x8, #0x8
00000000002482bc	stp	xzr, xzr, [sp, #0x150]
00000000002482c0	str	x8, [sp, #0x148]
00000000002482c4	ldr	x8, [sp, #0x30]
00000000002482c8	mov	x9, x8
00000000002482cc	ldr	x27, [x9, #0x8]!
00000000002482d0	cmp	x27, x8
00000000002482d4	b.eq	0x2485c8
00000000002482d8	str	x9, [sp, #0x8]
00000000002482dc	mov	w28, #0x0
00000000002482e0	adrp	x8, 1809 ; 0x959000
00000000002482e4	ldr	q0, [x8, #0x420]
00000000002482e8	str	q0, [sp, #0x20]
00000000002482ec	adrp	x8, 1809 ; 0x959000
00000000002482f0	ldr	q0, [x8, #0x430]
00000000002482f4	str	q0, [sp, #0x10]
00000000002482f8	mov	x23, x27
00000000002482fc	ldr	x8, [x23, #0x10]!
0000000000248300	add	x0, x8, #0x308
0000000000248304	mov	w1, #-0x1
0000000000248308	bl	__ZNK5ccSet7NextMemEi
000000000024830c	mov	w22, #0x0
0000000000248310	stur	w0, [x29, #-0x5c]
0000000000248314	cmn	w0, #0x1
0000000000248318	b.eq	0x248510
000000000024831c	ldr	x0, [x20, #0x2c0]
0000000000248320	ldr	x8, [x0]
0000000000248324	ldr	x8, [x8, #0x178]
0000000000248328	sub	x1, x29, #0x5c
000000000024832c	blr	x8
0000000000248330	mov	x24, x0
0000000000248334	str	w0, [sp, #0x144]
0000000000248338	tbnz	w0, #0x1f, 0x2484fc
000000000024833c	ldr	x8, [x21]
0000000000248340	ldr	x8, [x8, #0x130]
0000000000248344	mov	x0, x21
0000000000248348	blr	x8
000000000024834c	cmp	w0, w24
0000000000248350	b.le	0x2484fc
0000000000248354	ldr	w1, [sp, #0x144]
0000000000248358	sub	x0, x29, #0xb8
000000000024835c	bl	__ZNK5ccSet5IsMemEi
0000000000248360	tbnz	w0, #0x0, 0x2484fc
0000000000248364	ldr	w1, [sp, #0x144]
0000000000248368	add	x0, sp, #0x160
000000000024836c	bl	__ZNK5ccSet5IsMemEi
0000000000248370	cbz	w0, 0x24837c
0000000000248374	add	w22, w22, #0x1
0000000000248378	b	0x2484fc
000000000024837c	ldr	w1, [sp, #0x144]
0000000000248380	ldr	x8, [x21]
0000000000248384	ldr	x8, [x8, #0x198]
0000000000248388	mov	x0, x21
000000000024838c	blr	x8
0000000000248390	ldr	w8, [x0, #0x14]
0000000000248394	str	w8, [sp, #0x140]
0000000000248398	ldr	w1, [sp, #0x144]
000000000024839c	ldr	x8, [x21]
00000000002483a0	ldr	x8, [x8, #0x198]
00000000002483a4	mov	x0, x21
00000000002483a8	blr	x8
00000000002483ac	ldr	w19, [x0, #0x30]
00000000002483b0	cbz	w19, 0x2483e8
00000000002483b4	bl	__Z11csGetPTablev
00000000002483b8	ldr	w8, [sp, #0x140]
00000000002483bc	dup.4s	v0, w8
00000000002483c0	ldr	q1, [sp, #0x20]
00000000002483c4	add.4s	v0, v0, v1
00000000002483c8	ldr	q1, [sp, #0x10]
00000000002483cc	cmhi.4s	v0, v1, v0
00000000002483d0	xtn.4h	v0, v0
00000000002483d4	umaxv.4h	h0, v0
00000000002483d8	fmov	w9, s0
00000000002483dc	tbnz	w9, #0x0, 0x2483e8
00000000002483e0	sub	w8, w8, w19
00000000002483e4	str	w8, [sp, #0x140]
00000000002483e8	add	x0, sp, #0x140
00000000002483ec	bl	__Z34GetHeteroatomStandardBondingNumberRKi
00000000002483f0	mov	x24, x0
00000000002483f4	add	x1, sp, #0x144
00000000002483f8	mov	x0, x21
00000000002483fc	bl	__Z9ccValenceRK10ccMoleculeRKi
0000000000248400	mov	x25, x0
0000000000248404	cmp	w24, w0
0000000000248408	b.ne	0x248420
000000000024840c	ldr	w1, [sp, #0x144]
0000000000248410	sub	x0, x29, #0xb8
0000000000248414	mov	w2, #0x1
0000000000248418	bl	__ZN5ccSet6SetMemEib
000000000024841c	b	0x2484fc
0000000000248420	add	x8, sp, #0x90
0000000000248424	add	x1, sp, #0x144
0000000000248428	mov	x0, x21
000000000024842c	bl	__Z10ccAlpha_AARK10ccMoleculeRKi
0000000000248430	bl	__Z15GetChalcogenSetv
0000000000248434	mov	x1, x0
0000000000248438	add	x8, sp, #0x38
000000000024843c	mov	x0, x21
0000000000248440	mov	w2, #0x0
0000000000248444	bl	__ZNK10ccMolecule14GetAtomsOfTypeERK5ccSetb
0000000000248448	add	x8, sp, #0xe8
000000000024844c	add	x0, sp, #0x90
0000000000248450	add	x1, sp, #0x38
0000000000248454	bl	__ZNK5ccSetanERKS_
0000000000248458	add	x0, sp, #0x38
000000000024845c	bl	__ZN5ccSetD1Ev
0000000000248460	add	x0, sp, #0x90
0000000000248464	bl	__ZN5ccSetD1Ev
0000000000248468	add	x0, sp, #0xe8
000000000024846c	mov	w1, #-0x1
0000000000248470	bl	__ZNK5ccSet7NextMemEi
0000000000248474	mov	x26, x0
0000000000248478	mov	w19, #0x0
000000000024847c	cmn	w26, #0x1
0000000000248480	b.eq	0x2484d4
0000000000248484	ldr	w1, [sp, #0x144]
0000000000248488	mov	x0, x21
000000000024848c	mov	x2, x26
0000000000248490	bl	__Z10ccFindBondRK10ccMoleculeii
0000000000248494	mov	x1, x0
0000000000248498	cmn	w1, #0x1
000000000024849c	b.eq	0x2484c0
00000000002484a0	ldr	x8, [x21]
00000000002484a4	ldr	x8, [x8, #0x1a8]
00000000002484a8	mov	x0, x21
00000000002484ac	blr	x8
00000000002484b0	cbz	x0, 0x2484c0
00000000002484b4	ldr	w8, [x0, #0x1c]
00000000002484b8	cmp	w8, #0x2
00000000002484bc	cinc	w19, w19, eq
00000000002484c0	add	x0, sp, #0xe8
00000000002484c4	mov	x1, x26
00000000002484c8	bl	__ZNK5ccSet7NextMemEi
00000000002484cc	mov	x26, x0
00000000002484d0	b	0x24847c
00000000002484d4	sub	w8, w25, w19, lsl #1
00000000002484d8	cmp	w8, w24
00000000002484dc	b.eq	0x2484f4
00000000002484e0	ldr	w1, [sp, #0x144]
00000000002484e4	add	x0, sp, #0x160
00000000002484e8	mov	w2, #0x1
00000000002484ec	bl	__ZN5ccSet6SetMemEib
00000000002484f0	add	w22, w22, #0x1
00000000002484f4	add	x0, sp, #0xe8
00000000002484f8	bl	__ZN5ccSetD1Ev
00000000002484fc	ldr	x8, [x23]
0000000000248500	add	x0, x8, #0x308
0000000000248504	ldur	w1, [x29, #-0x5c]
0000000000248508	bl	__ZNK5ccSet7NextMemEi
000000000024850c	b	0x248310
0000000000248510	str	x23, [sp, #0xe8]
0000000000248514	add	x0, sp, #0x148
0000000000248518	add	x3, sp, #0xe8
000000000024851c	add	x4, sp, #0x90
0000000000248520	mov	x1, x23
0000000000248524	adrp	x2, 1884 ; 0x9a4000
0000000000248528	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000024852c	bl	__ZNSt3__16__treeINS_12__value_typeIP15SNParentHydrideiEENS_19__map_value_compareIS3_S4_NS_4lessIS3_EELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIS3_JRKNS_21piecewise_construct_tENS_5tupleIJRKS3_EEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
0000000000248530	cmp	w28, w22
0000000000248534	csel	w28, w28, w22, gt
0000000000248538	str	w22, [x0, #0x28]
000000000024853c	ldr	x27, [x27, #0x8]
0000000000248540	ldr	x8, [sp, #0x30]
0000000000248544	cmp	x27, x8
0000000000248548	b.ne	0x2482f8
000000000024854c	cmp	w28, #0x1
0000000000248550	ldr	x23, [sp, #0x8]
0000000000248554	b.lt	0x2485c8
0000000000248558	ldr	x8, [sp, #0x30]
000000000024855c	ldr	x19, [x8, #0x8]
0000000000248560	cmp	x19, x8
0000000000248564	b.eq	0x2485c8
0000000000248568	adrp	x21, 1884 ; 0x9a4000
000000000024856c	ldr	x21, [x21, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000248570	add	x22, x19, #0x10
0000000000248574	str	x22, [sp, #0xe8]
0000000000248578	add	x0, sp, #0x148
000000000024857c	add	x3, sp, #0xe8
0000000000248580	add	x4, sp, #0x90
0000000000248584	mov	x1, x22
0000000000248588	mov	x2, x21
000000000024858c	bl	__ZNSt3__16__treeINS_12__value_typeIP15SNParentHydrideiEENS_19__map_value_compareIS3_S4_NS_4lessIS3_EELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIS3_JRKNS_21piecewise_construct_tENS_5tupleIJRKS3_EEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
0000000000248590	ldr	w8, [x0, #0x28]
0000000000248594	cmp	w8, w28
0000000000248598	b.ge	0x2485b4
000000000024859c	ldr	x1, [x22]
00000000002485a0	mov	x0, x20
00000000002485a4	ldr	x2, [sp, #0x30]
00000000002485a8	bl	__ZN19SNNamedObjectFinder23RemoveFromConsiderationEP15SNParentHydridePNSt3__14listIS1_NS2_9allocatorIS1_EEEE
00000000002485ac	mov	x8, x23
00000000002485b0	b	0x2485b8
00000000002485b4	add	x8, x19, #0x8
00000000002485b8	ldr	x19, [x8]
00000000002485bc	ldr	x8, [sp, #0x30]
00000000002485c0	cmp	x19, x8
00000000002485c4	b.ne	0x248570
00000000002485c8	ldr	x1, [sp, #0x150]
00000000002485cc	add	x0, sp, #0x148
00000000002485d0	bl	__ZNSt3__16__treeINS_12__value_typeIP15SNParentHydrideiEENS_19__map_value_compareIS3_S4_NS_4lessIS3_EELb1EEENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
00000000002485d4	add	x0, sp, #0x160
00000000002485d8	bl	__ZN5ccSetD1Ev
00000000002485dc	sub	x0, x29, #0xb8
00000000002485e0	bl	__ZN5ccSetD1Ev
00000000002485e4	add	sp, sp, #0x220
00000000002485e8	ldp	x29, x30, [sp, #0x50]
00000000002485ec	ldp	x20, x19, [sp, #0x40]
00000000002485f0	ldp	x22, x21, [sp, #0x30]
00000000002485f4	ldp	x24, x23, [sp, #0x20]
00000000002485f8	ldp	x26, x25, [sp, #0x10]
00000000002485fc	ldp	x28, x27, [sp], #0x60
0000000000248600	ret
0000000000248604	mov	x19, x0
0000000000248608	b	0x24867c
000000000024860c	b	0x248664
0000000000248610	mov	x19, x0
0000000000248614	add	x0, sp, #0x38
0000000000248618	bl	__ZN5ccSetD1Ev
000000000024861c	b	0x248630
; ... (truncated 27 instructions)
```

### `SNNamedObjectFinder::MinimizeLocantsOfStereoAtoms(std::__1::list<SNParentHydride*, std::__1::allocator<SNParentHydride*>>*, ccCIPAtomType const&)`

- **符号原名**：`__ZN19SNNamedObjectFinder28MinimizeLocantsOfStereoAtomsEPNSt3__14listIP15SNParentHydrideNS0_9allocatorIS3_EEEERK13ccCIPAtomType`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：274 行

```asm
000000000024a648	sub	sp, sp, #0xb0
000000000024a64c	stp	x28, x27, [sp, #0x50]
000000000024a650	stp	x26, x25, [sp, #0x60]
000000000024a654	stp	x24, x23, [sp, #0x70]
000000000024a658	stp	x22, x21, [sp, #0x80]
000000000024a65c	stp	x20, x19, [sp, #0x90]
000000000024a660	stp	x29, x30, [sp, #0xa0]
000000000024a664	add	x29, sp, #0xa0
000000000024a668	ldr	x8, [x1, #0x10]
000000000024a66c	cbz	x8, 0x24aa0c
000000000024a670	mov	x19, x2
000000000024a674	mov	x20, x1
000000000024a678	mov	x21, x0
000000000024a67c	add	x8, sp, #0x30
000000000024a680	add	x24, x8, #0x8
000000000024a684	stp	xzr, xzr, [sp, #0x38]
000000000024a688	str	x24, [sp, #0x30]
000000000024a68c	ldr	x0, [x0, #0x2c0]
000000000024a690	ldr	x8, [x0]
000000000024a694	ldr	x8, [x8, #0x20]
000000000024a698	blr	x8
000000000024a69c	mov	x26, x20
000000000024a6a0	ldr	x8, [x26, #0x8]!
000000000024a6a4	ldr	x22, [x8, #0x10]
000000000024a6a8	ldr	x8, [x22]
000000000024a6ac	ldr	x8, [x8, #0xa8]
000000000024a6b0	mov	x0, x22
000000000024a6b4	blr	x8
000000000024a6b8	ldr	x27, [x0]
000000000024a6bc	adrp	x23, 1882 ; 0x9a4000
000000000024a6c0	ldr	x23, [x23, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000024a6c4	mov	w25, #0x1
000000000024a6c8	ldr	x8, [x22]
000000000024a6cc	ldr	x8, [x8, #0xa8]
000000000024a6d0	mov	x0, x22
000000000024a6d4	blr	x8
000000000024a6d8	add	x8, x0, #0x8
000000000024a6dc	cmp	x27, x8
000000000024a6e0	b.eq	0x24a7c4
000000000024a6e4	ldr	w8, [x27, #0x20]
000000000024a6e8	ldr	w9, [x19]
000000000024a6ec	cmp	w8, w9
000000000024a6f0	b.ne	0x24a764
000000000024a6f4	add	x1, x27, #0x1c
000000000024a6f8	ldr	x12, [sp, #0x38]
000000000024a6fc	cbz	x12, 0x24a748
000000000024a700	ldr	w8, [x1]
000000000024a704	mov	x13, x24
000000000024a708	mov	x9, x12
000000000024a70c	mov	x10, x13
000000000024a710	ldr	w11, [x12, #0x1c]
000000000024a714	add	x12, x12, #0x8
000000000024a718	cmp	w11, w8
000000000024a71c	csel	x12, x12, x9, lt
000000000024a720	csel	x13, x13, x9, lt
000000000024a724	ldr	x12, [x12]
000000000024a728	cbnz	x12, 0x24a708
000000000024a72c	cmp	x13, x24
000000000024a730	b.eq	0x24a748
000000000024a734	cmp	w11, w8
000000000024a738	csel	x9, x10, x9, lt
000000000024a73c	ldr	w9, [x9, #0x1c]
000000000024a740	cmp	w8, w9
000000000024a744	b.ge	0x24a79c
000000000024a748	str	x1, [sp, #0x18]
000000000024a74c	add	x0, sp, #0x30
000000000024a750	add	x3, sp, #0x18
000000000024a754	mov	x4, sp
000000000024a758	mov	x2, x23
000000000024a75c	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000024a760	str	w25, [x0, #0x20]
000000000024a764	ldr	x8, [x27, #0x8]
000000000024a768	mov	x9, x27
000000000024a76c	cbz	x8, 0x24a784
000000000024a770	ldr	x9, [x8]
000000000024a774	mov	x27, x8
000000000024a778	mov	x8, x9
000000000024a77c	cbnz	x9, 0x24a770
000000000024a780	b	0x24a6c8
000000000024a784	ldr	x27, [x9, #0x10]
000000000024a788	ldr	x8, [x27]
000000000024a78c	cmp	x8, x9
000000000024a790	mov	x9, x27
000000000024a794	b.ne	0x24a784
000000000024a798	b	0x24a6c8
000000000024a79c	str	x1, [sp, #0x18]
000000000024a7a0	add	x0, sp, #0x30
000000000024a7a4	add	x3, sp, #0x18
000000000024a7a8	mov	x4, sp
000000000024a7ac	mov	x2, x23
000000000024a7b0	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000024a7b4	ldr	w8, [x0, #0x20]
000000000024a7b8	add	w8, w8, #0x1
000000000024a7bc	str	w8, [x0, #0x20]
000000000024a7c0	b	0x24a764
000000000024a7c4	add	x1, sp, #0x30
000000000024a7c8	mov	x0, x22
000000000024a7cc	mov	w2, #0x0
000000000024a7d0	bl	__ZNK15SNParentHydride21FindLowestAtomLocantsERKNSt3__13mapIiiNS0_4lessIiEENS0_9allocatorINS0_4pairIKiiEEEEEEb
000000000024a7d4	ldr	x27, [x20, #0x8]
000000000024a7d8	cmp	x27, x20
000000000024a7dc	b.eq	0x24aa00
000000000024a7e0	add	x8, sp, #0x18
000000000024a7e4	add	x23, x8, #0x8
000000000024a7e8	adrp	x24, 1882 ; 0x9a4000
000000000024a7ec	ldr	x24, [x24, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000024a7f0	mov	w28, #0x1
000000000024a7f4	ldr	x8, [x26]
000000000024a7f8	cmp	x27, x8
000000000024a7fc	b.ne	0x24a810
000000000024a800	ldr	x27, [x8, #0x8]
000000000024a804	cmp	x27, x20
000000000024a808	b.ne	0x24a7f8
000000000024a80c	b	0x24aa00
000000000024a810	stp	xzr, xzr, [x23]
000000000024a814	str	x23, [sp, #0x18]
000000000024a818	ldr	x0, [x27, #0x10]
000000000024a81c	ldr	x8, [x0]
000000000024a820	ldr	x8, [x8, #0xa8]
000000000024a824	blr	x8
000000000024a828	ldr	x25, [x0]
000000000024a82c	ldr	x0, [x27, #0x10]
000000000024a830	ldr	x8, [x0]
000000000024a834	ldr	x8, [x8, #0xa8]
000000000024a838	blr	x8
000000000024a83c	add	x8, x0, #0x8
000000000024a840	cmp	x25, x8
000000000024a844	b.eq	0x24a928
000000000024a848	ldr	w8, [x25, #0x20]
000000000024a84c	ldr	w9, [x19]
000000000024a850	cmp	w8, w9
000000000024a854	b.ne	0x24a8c8
000000000024a858	add	x1, x25, #0x1c
000000000024a85c	ldr	x12, [sp, #0x20]
000000000024a860	cbz	x12, 0x24a8ac
000000000024a864	ldr	w8, [x1]
000000000024a868	mov	x13, x23
000000000024a86c	mov	x9, x12
000000000024a870	mov	x10, x13
000000000024a874	ldr	w11, [x12, #0x1c]
000000000024a878	add	x12, x12, #0x8
000000000024a87c	cmp	w11, w8
000000000024a880	csel	x12, x12, x9, lt
000000000024a884	csel	x13, x13, x9, lt
000000000024a888	ldr	x12, [x12]
000000000024a88c	cbnz	x12, 0x24a86c
000000000024a890	cmp	x13, x23
000000000024a894	b.eq	0x24a8ac
000000000024a898	cmp	w11, w8
000000000024a89c	csel	x9, x10, x9, lt
000000000024a8a0	ldr	w9, [x9, #0x1c]
000000000024a8a4	cmp	w8, w9
000000000024a8a8	b.ge	0x24a900
000000000024a8ac	str	x1, [sp]
000000000024a8b0	add	x0, sp, #0x18
000000000024a8b4	mov	x3, sp
000000000024a8b8	add	x4, sp, #0x48
000000000024a8bc	mov	x2, x24
000000000024a8c0	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000024a8c4	str	w28, [x0, #0x20]
000000000024a8c8	ldr	x8, [x25, #0x8]
000000000024a8cc	mov	x9, x25
000000000024a8d0	cbz	x8, 0x24a8e8
000000000024a8d4	ldr	x9, [x8]
000000000024a8d8	mov	x25, x8
000000000024a8dc	mov	x8, x9
000000000024a8e0	cbnz	x9, 0x24a8d4
000000000024a8e4	b	0x24a82c
000000000024a8e8	ldr	x25, [x9, #0x10]
000000000024a8ec	ldr	x8, [x25]
000000000024a8f0	cmp	x8, x9
000000000024a8f4	mov	x9, x25
000000000024a8f8	b.ne	0x24a8e8
000000000024a8fc	b	0x24a82c
000000000024a900	str	x1, [sp]
000000000024a904	add	x0, sp, #0x18
000000000024a908	mov	x3, sp
000000000024a90c	add	x4, sp, #0x48
000000000024a910	mov	x2, x24
000000000024a914	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000024a918	ldr	w8, [x0, #0x20]
000000000024a91c	add	w8, w8, #0x1
000000000024a920	str	w8, [x0, #0x20]
000000000024a924	b	0x24a8c8
000000000024a928	ldr	x0, [x27, #0x10]
000000000024a92c	add	x1, sp, #0x18
000000000024a930	mov	w2, #0x0
000000000024a934	bl	__ZNK15SNParentHydride21FindLowestAtomLocantsERKNSt3__13mapIiiNS0_4lessIiEENS0_9allocatorINS0_4pairIKiiEEEEEEb
000000000024a938	stp	xzr, xzr, [sp, #0x8]
000000000024a93c	str	xzr, [sp]
000000000024a940	ldr	x2, [x27, #0x10]
000000000024a944	add	x3, sp, #0x30
000000000024a948	add	x4, sp, #0x18
000000000024a94c	mov	x5, sp
000000000024a950	mov	x1, x22
000000000024a954	bl	__ZNK19SNNamedObjectFinder22GetChainLowAtomLocantsER15SNParentHydrideS1_RNSt3__13mapIiiNS2_4lessIiEENS2_9allocatorINS2_4pairIKiiEEEEEESC_RNS2_6vectorI24SNHydrideNumberingChoiceNS6_ISE_EEEE
000000000024a958	ldp	x25, x8, [sp]
000000000024a95c	sub	x8, x8, x25
000000000024a960	cmp	x8, #0x1c0
000000000024a964	b.ne	0x24a9b4
000000000024a968	ldr	x0, [x27, #0x10]
000000000024a96c	bl	__ZNK15SNParentHydride17GetNumberingOrderEv
000000000024a970	mov	x1, x0
000000000024a974	mov	x0, x25
000000000024a978	bl	__ZNK24SNHydrideNumberingChoiceeqERKS_
000000000024a97c	ldr	x25, [x27, #0x10]
000000000024a980	cbz	w0, 0x24a9bc
000000000024a984	ldr	x1, [sp, #0x18]
000000000024a988	add	x0, sp, #0x30
000000000024a98c	mov	x2, x23
000000000024a990	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE14__assign_multiINS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEEEvT_SH_
000000000024a994	ldr	x8, [x26]
000000000024a998	cmp	x27, x8
000000000024a99c	b.eq	0x24a9d8
000000000024a9a0	ldr	x1, [x8, #0x10]
000000000024a9a4	mov	x0, x21
000000000024a9a8	mov	x2, x20
000000000024a9ac	bl	__ZN19SNNamedObjectFinder23RemoveFromConsiderationEP15SNParentHydridePNSt3__14listIS1_NS2_9allocatorIS1_EEEE
000000000024a9b0	b	0x24a994
000000000024a9b4	add	x8, x27, #0x8
000000000024a9b8	b	0x24a9d0
000000000024a9bc	mov	x0, x21
000000000024a9c0	mov	x1, x25
000000000024a9c4	mov	x2, x20
000000000024a9c8	bl	__ZN19SNNamedObjectFinder23RemoveFromConsiderationEP15SNParentHydridePNSt3__14listIS1_NS2_9allocatorIS1_EEEE
000000000024a9cc	mov	x8, x26
000000000024a9d0	ldr	x27, [x8]
000000000024a9d4	b	0x24a9dc
000000000024a9d8	mov	x22, x25
000000000024a9dc	mov	x8, sp
000000000024a9e0	str	x8, [sp, #0x48]
000000000024a9e4	add	x0, sp, #0x48
000000000024a9e8	bl	__ZNSt3__16vectorI24SNHydrideNumberingChoiceNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
000000000024a9ec	ldr	x1, [sp, #0x20]
000000000024a9f0	add	x0, sp, #0x18
000000000024a9f4	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000024a9f8	cmp	x27, x20
000000000024a9fc	b.ne	0x24a7f4
000000000024aa00	ldr	x1, [sp, #0x38]
000000000024aa04	add	x0, sp, #0x30
000000000024aa08	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000024aa0c	ldp	x29, x30, [sp, #0xa0]
000000000024aa10	ldp	x20, x19, [sp, #0x90]
000000000024aa14	ldp	x22, x21, [sp, #0x80]
000000000024aa18	ldp	x24, x23, [sp, #0x70]
000000000024aa1c	ldp	x26, x25, [sp, #0x60]
000000000024aa20	ldp	x28, x27, [sp, #0x50]
000000000024aa24	add	sp, sp, #0xb0
000000000024aa28	ret
000000000024aa2c	b	0x24aa64
; ... (truncated 24 instructions)
```

### `SNNamedObjectFinder::GetChargeMatches(ccMolecule const&, std::__1::map<molecularBaseType, std::__1::vector<SNQueryMatch, std::__1::allocator<SNQueryMatch>>, std::__1::less<molecularBaseType>, std::__1::allocator<std::__1::pair<molecularBaseType const, std::__1::vector<SNQueryMatch, std::__1::allocator<SNQueryMatch>>>>>&)`

- **符号原名**：`__ZN19SNNamedObjectFinder16GetChargeMatchesERK10ccMoleculeRNSt3__13mapI17molecularBaseTypeNS3_6vectorI12SNQueryMatchNS3_9allocatorIS7_EEEENS3_4lessIS5_EENS8_INS3_4pairIKS5_SA_EEEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：269 行

```asm
000000000023fa10	stp	x28, x27, [sp, #-0x60]!
000000000023fa14	stp	x26, x25, [sp, #0x10]
000000000023fa18	stp	x24, x23, [sp, #0x20]
000000000023fa1c	stp	x22, x21, [sp, #0x30]
000000000023fa20	stp	x20, x19, [sp, #0x40]
000000000023fa24	stp	x29, x30, [sp, #0x50]
000000000023fa28	add	x29, sp, #0x50
000000000023fa2c	sub	sp, sp, #0x390
000000000023fa30	str	x2, [sp, #0x28]
000000000023fa34	mov	x20, x1
000000000023fa38	mov	x21, x0
000000000023fa3c	sub	x0, x29, #0xb8
000000000023fa40	mov	w1, #-0x1
000000000023fa44	bl	__ZN5ccSetC1Ei
000000000023fa48	add	x8, sp, #0x148
000000000023fa4c	mov	x0, x20
000000000023fa50	mov	w1, #0x7
000000000023fa54	mov	w2, #0x0
000000000023fa58	bl	__ZNK10ccMolecule14GetAtomsOfTypeEib
000000000023fa5c	add	x8, sp, #0x2d0
000000000023fa60	mov	x0, x20
000000000023fa64	mov	w1, #0x7
000000000023fa68	mov	w2, #0x0
000000000023fa6c	bl	__ZNK10ccMolecule14GetAtomsOfTypeEib
000000000023fa70	add	x0, sp, #0x148
000000000023fa74	mov	w1, #-0x1
000000000023fa78	bl	__ZNK5ccSet7NextMemEi
000000000023fa7c	stur	w0, [x29, #-0x5c]
000000000023fa80	add	x0, sp, #0x2d0
000000000023fa84	bl	__ZN5ccSetD1Ev
000000000023fa88	add	x0, sp, #0x148
000000000023fa8c	bl	__ZN5ccSetD1Ev
000000000023fa90	ldur	w1, [x29, #-0x5c]
000000000023fa94	cmn	w1, #0x1
000000000023fa98	b.eq	0x23faf4
000000000023fa9c	add	x2, sp, #0x148
000000000023faa0	mov	x0, x20
000000000023faa4	bl	__Z15IsNitrogenOxideRK10ccMoleculeiPi
000000000023faa8	cbz	w0, 0x23facc
000000000023faac	ldur	w1, [x29, #-0x5c]
000000000023fab0	sub	x0, x29, #0xb8
000000000023fab4	mov	w2, #0x1
000000000023fab8	bl	__ZN5ccSet6SetMemEib
000000000023fabc	ldr	w1, [sp, #0x148]
000000000023fac0	sub	x0, x29, #0xb8
000000000023fac4	mov	w2, #0x1
000000000023fac8	bl	__ZN5ccSet6SetMemEib
000000000023facc	add	x8, sp, #0x148
000000000023fad0	mov	x0, x20
000000000023fad4	mov	w1, #0x7
000000000023fad8	mov	w2, #0x0
000000000023fadc	bl	__ZNK10ccMolecule14GetAtomsOfTypeEib
000000000023fae0	ldur	w1, [x29, #-0x5c]
000000000023fae4	add	x0, sp, #0x148
000000000023fae8	bl	__ZNK5ccSet7NextMemEi
000000000023faec	stur	w0, [x29, #-0x5c]
000000000023faf0	b	0x23fa88
000000000023faf4	ldr	x8, [x20]
000000000023faf8	ldr	x8, [x8, #0x130]
000000000023fafc	mov	x0, x20
000000000023fb00	blr	x8
000000000023fb04	subs	w1, w0, #0x1
000000000023fb08	stur	w1, [x29, #-0x5c]
000000000023fb0c	b.lt	0x23fd7c
000000000023fb10	add	x21, x21, #0x1f8
000000000023fb14	ldr	x8, [sp, #0x28]
000000000023fb18	add	x28, x8, #0x8
000000000023fb1c	add	x8, sp, #0xc0
000000000023fb20	add	x10, x8, #0x18
000000000023fb24	add	x26, x8, #0x20
000000000023fb28	add	x8, sp, #0x90
000000000023fb2c	add	x9, x8, #0x18
000000000023fb30	stp	x9, x10, [sp, #0x18]
000000000023fb34	add	x22, x8, #0x20
000000000023fb38	add	x8, sp, #0x60
000000000023fb3c	add	x10, x8, #0x18
000000000023fb40	add	x23, x8, #0x20
000000000023fb44	add	x8, sp, #0x30
000000000023fb48	add	x9, x8, #0x18
000000000023fb4c	stp	x9, x10, [sp, #0x8]
000000000023fb50	add	x24, x8, #0x20
000000000023fb54	mov	x0, x21
000000000023fb58	bl	__ZNK5ccSet5IsMemEi
000000000023fb5c	tbnz	w0, #0x0, 0x23fd68
000000000023fb60	ldur	w1, [x29, #-0x5c]
000000000023fb64	sub	x0, x29, #0xb8
000000000023fb68	bl	__ZNK5ccSet5IsMemEi
000000000023fb6c	tbnz	w0, #0x0, 0x23fd68
000000000023fb70	ldur	w1, [x29, #-0x5c]
000000000023fb74	ldr	x8, [x20]
000000000023fb78	ldr	x8, [x8, #0x198]
000000000023fb7c	mov	x0, x20
000000000023fb80	blr	x8
000000000023fb84	ldr	w25, [x0, #0x30]
000000000023fb88	cbz	w25, 0x23fd68
000000000023fb8c	ldr	x8, [sp, #0x28]
000000000023fb90	ldr	x19, [x8]
000000000023fb94	cmp	x19, x28
000000000023fb98	b.eq	0x23fc34
000000000023fb9c	ldp	x8, x9, [x19, #0x28]
000000000023fba0	cmp	x8, x9
000000000023fba4	b.eq	0x23fbfc
000000000023fba8	add	x27, x8, #0x10
000000000023fbac	ldur	w1, [x29, #-0x5c]
000000000023fbb0	mov	x0, x27
000000000023fbb4	bl	__ZNK5ccSet5IsMemEi
000000000023fbb8	tbnz	w0, #0x0, 0x23fd68
000000000023fbbc	mov	x0, x20
000000000023fbc0	mov	w1, #0x0
000000000023fbc4	bl	__ZNK10ccMolecule11GetRingInfoEN10ccRingInfo14PerceptionTypeE
000000000023fbc8	ldur	w1, [x29, #-0x5c]
000000000023fbcc	add	x0, x0, #0x468
000000000023fbd0	bl	__ZNK5ccSet5IsMemEi
000000000023fbd4	tbnz	w0, #0x0, 0x23fbe8
000000000023fbd8	ldur	w9, [x27, #-0x4]
000000000023fbdc	ldur	w8, [x29, #-0x5c]
000000000023fbe0	cmp	w9, w8
000000000023fbe4	b.eq	0x23fd6c
000000000023fbe8	ldr	x8, [x19, #0x30]
000000000023fbec	add	x9, x27, #0x170
000000000023fbf0	add	x27, x27, #0x180
000000000023fbf4	cmp	x9, x8
000000000023fbf8	b.ne	0x23fbac
000000000023fbfc	ldr	x9, [x19, #0x8]
000000000023fc00	cbz	x9, 0x23fc14
000000000023fc04	mov	x8, x9
000000000023fc08	ldr	x9, [x9]
000000000023fc0c	cbnz	x9, 0x23fc04
000000000023fc10	b	0x23fc28
000000000023fc14	ldr	x8, [x19, #0x10]
000000000023fc18	ldr	x9, [x8]
000000000023fc1c	cmp	x9, x19
000000000023fc20	mov	x19, x8
000000000023fc24	b.ne	0x23fc14
000000000023fc28	mov	x19, x8
000000000023fc2c	cmp	x8, x28
000000000023fc30	b.ne	0x23fb9c
000000000023fc34	cmp	w25, #0x1
000000000023fc38	mov	w8, #0x12
000000000023fc3c	csinc	w8, w8, wzr, ge
000000000023fc40	str	w8, [sp, #0x2cc]
000000000023fc44	add	x0, sp, #0x2d0
000000000023fc48	mov	w1, #-0x1
000000000023fc4c	bl	__ZN5ccSetC1Ei
000000000023fc50	add	x0, sp, #0xf0
000000000023fc54	mov	w1, #-0x1
000000000023fc58	bl	__ZN5ccSetC1Ei
000000000023fc5c	stp	xzr, xzr, [sp, #0xc0]
000000000023fc60	stp	xzr, xzr, [x26]
000000000023fc64	stp	xzr, x26, [sp, #0xd0]
000000000023fc68	stp	xzr, xzr, [sp, #0x90]
000000000023fc6c	stp	xzr, xzr, [x22]
000000000023fc70	stp	xzr, x22, [sp, #0xa0]
000000000023fc74	stp	xzr, xzr, [sp, #0x60]
000000000023fc78	stp	xzr, xzr, [x23]
000000000023fc7c	stp	xzr, x23, [sp, #0x70]
000000000023fc80	stp	xzr, xzr, [sp, #0x30]
000000000023fc84	stp	xzr, xzr, [x24]
000000000023fc88	stp	xzr, x24, [sp, #0x40]
000000000023fc8c	add	x0, sp, #0x148
000000000023fc90	sub	x1, x29, #0x5c
000000000023fc94	add	x2, sp, #0x2d0
000000000023fc98	add	x3, sp, #0xf0
000000000023fc9c	add	x4, sp, #0xc0
000000000023fca0	add	x5, sp, #0x90
000000000023fca4	add	x6, sp, #0x60
000000000023fca8	add	x7, sp, #0x30
000000000023fcac	bl	__ZN12SNQueryMatchC2ERKiRK5ccSetS4_RKN10AbasHitMap3MapES8_S8_S8_
000000000023fcb0	ldr	x1, [sp, #0x50]
000000000023fcb4	ldr	x0, [sp, #0x8]
000000000023fcb8	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_4pairI5ccSetS3_EEEENS_19__map_value_compareIiS5_NS_4lessIiEELb1EEENS_9allocatorIS5_EEE7destroyEPNS_11__tree_nodeIS5_PvEE
000000000023fcbc	ldr	x0, [sp, #0x30]
000000000023fcc0	cbz	x0, 0x23fccc
000000000023fcc4	str	x0, [sp, #0x38]
000000000023fcc8	bl	0x889280 ; symbol stub for: __ZdlPv
000000000023fccc	ldr	x1, [sp, #0x80]
000000000023fcd0	ldr	x0, [sp, #0x10]
000000000023fcd4	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_4pairI5ccSetS3_EEEENS_19__map_value_compareIiS5_NS_4lessIiEELb1EEENS_9allocatorIS5_EEE7destroyEPNS_11__tree_nodeIS5_PvEE
000000000023fcd8	ldr	x0, [sp, #0x60]
000000000023fcdc	cbz	x0, 0x23fce8
000000000023fce0	str	x0, [sp, #0x68]
000000000023fce4	bl	0x889280 ; symbol stub for: __ZdlPv
000000000023fce8	ldr	x1, [sp, #0xb0]
000000000023fcec	ldr	x0, [sp, #0x18]
000000000023fcf0	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_4pairI5ccSetS3_EEEENS_19__map_value_compareIiS5_NS_4lessIiEELb1EEENS_9allocatorIS5_EEE7destroyEPNS_11__tree_nodeIS5_PvEE
000000000023fcf4	ldr	x0, [sp, #0x90]
000000000023fcf8	cbz	x0, 0x23fd04
000000000023fcfc	str	x0, [sp, #0x98]
000000000023fd00	bl	0x889280 ; symbol stub for: __ZdlPv
000000000023fd04	ldr	x1, [sp, #0xe0]
000000000023fd08	ldr	x0, [sp, #0x20]
000000000023fd0c	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_4pairI5ccSetS3_EEEENS_19__map_value_compareIiS5_NS_4lessIiEELb1EEENS_9allocatorIS5_EEE7destroyEPNS_11__tree_nodeIS5_PvEE
000000000023fd10	ldr	x0, [sp, #0xc0]
000000000023fd14	cbz	x0, 0x23fd20
000000000023fd18	str	x0, [sp, #0xc8]
000000000023fd1c	bl	0x889280 ; symbol stub for: __ZdlPv
000000000023fd20	add	x0, sp, #0xf0
000000000023fd24	bl	__ZN5ccSetD1Ev
000000000023fd28	add	x0, sp, #0x2d0
000000000023fd2c	bl	__ZN5ccSetD1Ev
000000000023fd30	add	x8, sp, #0x2cc
000000000023fd34	str	x8, [sp, #0x2d0]
000000000023fd38	add	x1, sp, #0x2cc
000000000023fd3c	add	x3, sp, #0x2d0
000000000023fd40	add	x4, sp, #0xf0
000000000023fd44	ldr	x0, [sp, #0x28]
000000000023fd48	adrp	x2, 1893 ; 0x9a4000
000000000023fd4c	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000023fd50	bl	__ZNSt3__16__treeINS_12__value_typeI17molecularBaseTypeNS_6vectorI12SNQueryMatchNS_9allocatorIS4_EEEEEENS_19__map_value_compareIS2_S8_NS_4lessIS2_EELb1EEENS5_IS8_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSJ_IJEEEEEENS_4pairINS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
000000000023fd54	add	x0, x0, #0x28
000000000023fd58	add	x1, sp, #0x148
000000000023fd5c	bl	__ZNSt3__16vectorI12SNQueryMatchNS_9allocatorIS1_EEE9push_backB8ue170006ERKS1_
000000000023fd60	add	x0, sp, #0x148
000000000023fd64	bl	__ZN12SNQueryMatchD2Ev
000000000023fd68	ldur	w8, [x29, #-0x5c]
000000000023fd6c	sub	w1, w8, #0x1
000000000023fd70	stur	w1, [x29, #-0x5c]
000000000023fd74	cmp	w8, #0x0
000000000023fd78	b.gt	0x23fb54
000000000023fd7c	sub	x0, x29, #0xb8
000000000023fd80	bl	__ZN5ccSetD1Ev
000000000023fd84	add	sp, sp, #0x390
000000000023fd88	ldp	x29, x30, [sp, #0x50]
000000000023fd8c	ldp	x20, x19, [sp, #0x40]
000000000023fd90	ldp	x22, x21, [sp, #0x30]
000000000023fd94	ldp	x24, x23, [sp, #0x20]
000000000023fd98	ldp	x26, x25, [sp, #0x10]
000000000023fd9c	ldp	x28, x27, [sp], #0x60
000000000023fda0	ret
000000000023fda4	b	0x23fe30
000000000023fda8	mov	x19, x0
000000000023fdac	add	x0, sp, #0x2d0
000000000023fdb0	bl	__ZN5ccSetD1Ev
000000000023fdb4	b	0x23fe18
000000000023fdb8	b	0x23fe14
000000000023fdbc	b	0x23fe30
000000000023fdc0	mov	x19, x0
000000000023fdc4	add	x0, sp, #0x30
000000000023fdc8	bl	__ZN10AbasHitMap3MapD1Ev
000000000023fdcc	add	x0, sp, #0x60
000000000023fdd0	bl	__ZN10AbasHitMap3MapD1Ev
000000000023fdd4	add	x0, sp, #0x90
000000000023fdd8	bl	__ZN10AbasHitMap3MapD1Ev
000000000023fddc	add	x0, sp, #0xc0
000000000023fde0	bl	__ZN10AbasHitMap3MapD1Ev
000000000023fde4	add	x0, sp, #0xf0
000000000023fde8	bl	__ZN5ccSetD1Ev
000000000023fdec	b	0x23fdf4
000000000023fdf0	mov	x19, x0
000000000023fdf4	add	x0, sp, #0x2d0
; ... (truncated 19 instructions)
```

### `SNNamedObjectFinder::GetAllHeteroAtomLowestLocants(std::__1::list<SNParentHydride*, std::__1::allocator<SNParentHydride*>>*)`

- **符号原名**：`__ZN19SNNamedObjectFinder29GetAllHeteroAtomLowestLocantsEPNSt3__14listIP15SNParentHydrideNS0_9allocatorIS3_EEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：260 行

```asm
0000000000242acc	sub	sp, sp, #0x1b0
0000000000242ad0	stp	x28, x27, [sp, #0x150]
0000000000242ad4	stp	x26, x25, [sp, #0x160]
0000000000242ad8	stp	x24, x23, [sp, #0x170]
0000000000242adc	stp	x22, x21, [sp, #0x180]
0000000000242ae0	stp	x20, x19, [sp, #0x190]
0000000000242ae4	stp	x29, x30, [sp, #0x1a0]
0000000000242ae8	add	x29, sp, #0x1a0
0000000000242aec	ldr	x8, [x1, #0x10]
0000000000242af0	cbz	x8, 0x242dfc
0000000000242af4	mov	x19, x1
0000000000242af8	mov	x20, x0
0000000000242afc	ldr	x0, [x0, #0x2c0]
0000000000242b00	ldr	x8, [x0]
0000000000242b04	ldr	x8, [x8, #0x20]
0000000000242b08	blr	x8
0000000000242b0c	sub	x8, x29, #0xc0
0000000000242b10	mov	w1, #0x6
0000000000242b14	mov	w2, #0x0
0000000000242b18	bl	__ZNK10ccMolecule14GetAtomsOfTypeEib
0000000000242b1c	add	x8, sp, #0xc8
0000000000242b20	add	x8, x8, #0x8
0000000000242b24	stp	xzr, xzr, [sp, #0xd0]
0000000000242b28	str	x8, [sp, #0xc8]
0000000000242b2c	mov	x25, x19
0000000000242b30	ldr	x8, [x25, #0x8]!
0000000000242b34	ldr	x21, [x8, #0x10]
0000000000242b38	add	x22, x21, #0x410
0000000000242b3c	add	x8, sp, #0x70
0000000000242b40	sub	x1, x29, #0xc0
0000000000242b44	mov	x0, x22
0000000000242b48	bl	__ZNK5ccSetmiERKS_
0000000000242b4c	add	x8, sp, #0x18
0000000000242b50	sub	x1, x29, #0xc0
0000000000242b54	mov	x0, x22
0000000000242b58	bl	__ZNK5ccSetmiERKS_
0000000000242b5c	add	x0, sp, #0x70
0000000000242b60	mov	w1, #-0x1
0000000000242b64	bl	__ZNK5ccSet7NextMemEi
0000000000242b68	stur	w0, [x29, #-0x64]
0000000000242b6c	add	x0, sp, #0x18
0000000000242b70	bl	__ZN5ccSetD1Ev
0000000000242b74	add	x0, sp, #0x70
0000000000242b78	bl	__ZN5ccSetD1Ev
0000000000242b7c	ldur	w8, [x29, #-0x64]
0000000000242b80	cmn	w8, #0x1
0000000000242b84	b.eq	0x242bec
0000000000242b88	sub	x24, x29, #0x64
0000000000242b8c	adrp	x23, 1890 ; 0x9a4000
0000000000242b90	ldr	x23, [x23, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000242b94	mov	w26, #0x1
0000000000242b98	str	x24, [sp, #0x70]
0000000000242b9c	add	x0, sp, #0xc8
0000000000242ba0	sub	x1, x29, #0x64
0000000000242ba4	add	x3, sp, #0x70
0000000000242ba8	add	x4, sp, #0x18
0000000000242bac	mov	x2, x23
0000000000242bb0	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
0000000000242bb4	str	w26, [x0, #0x20]
0000000000242bb8	add	x8, sp, #0x70
0000000000242bbc	sub	x1, x29, #0xc0
0000000000242bc0	mov	x0, x22
0000000000242bc4	bl	__ZNK5ccSetmiERKS_
0000000000242bc8	ldur	w1, [x29, #-0x64]
0000000000242bcc	add	x0, sp, #0x70
0000000000242bd0	bl	__ZNK5ccSet7NextMemEi
0000000000242bd4	stur	w0, [x29, #-0x64]
0000000000242bd8	add	x0, sp, #0x70
0000000000242bdc	bl	__ZN5ccSetD1Ev
0000000000242be0	ldur	w8, [x29, #-0x64]
0000000000242be4	cmn	w8, #0x1
0000000000242be8	b.ne	0x242b98
0000000000242bec	add	x1, sp, #0xc8
0000000000242bf0	mov	x0, x21
0000000000242bf4	mov	w2, #0x0
0000000000242bf8	bl	__ZNK15SNParentHydride21FindLowestAtomLocantsERKNSt3__13mapIiiNS0_4lessIiEENS0_9allocatorINS0_4pairIKiiEEEEEEb
0000000000242bfc	ldr	x27, [x19, #0x8]
0000000000242c00	cmp	x27, x19
0000000000242c04	b.eq	0x242de8
0000000000242c08	mov	x8, sp
0000000000242c0c	add	x22, x8, #0x8
0000000000242c10	sub	x28, x29, #0x64
0000000000242c14	adrp	x23, 1890 ; 0x9a4000
0000000000242c18	ldr	x23, [x23, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000242c1c	mov	w26, #0x1
0000000000242c20	ldr	x8, [x25]
0000000000242c24	ldr	x9, [sp, #0xd8]
0000000000242c28	cmp	x27, x8
0000000000242c2c	b.eq	0x242c44
0000000000242c30	ldr	x10, [x27, #0x10]
0000000000242c34	ldr	w10, [x10, #0x408]
0000000000242c38	cmn	w10, #0x1
0000000000242c3c	ccmp	x9, #0x0, #0x0, eq
0000000000242c40	b.ne	0x242c54
0000000000242c44	ldr	x27, [x27, #0x8]
0000000000242c48	cmp	x27, x19
0000000000242c4c	b.ne	0x242c28
0000000000242c50	b	0x242de8
0000000000242c54	stp	xzr, xzr, [x22]
0000000000242c58	str	x22, [sp]
0000000000242c5c	ldr	x8, [x27, #0x10]
0000000000242c60	add	x0, x8, #0x410
0000000000242c64	add	x8, sp, #0x70
0000000000242c68	sub	x1, x29, #0xc0
0000000000242c6c	bl	__ZNK5ccSetmiERKS_
0000000000242c70	ldr	x8, [x27, #0x10]
0000000000242c74	add	x0, x8, #0x410
0000000000242c78	add	x8, sp, #0x18
0000000000242c7c	sub	x1, x29, #0xc0
0000000000242c80	bl	__ZNK5ccSetmiERKS_
0000000000242c84	add	x0, sp, #0x70
0000000000242c88	mov	w1, #-0x1
0000000000242c8c	bl	__ZNK5ccSet7NextMemEi
0000000000242c90	stur	w0, [x29, #-0x64]
0000000000242c94	add	x0, sp, #0x18
0000000000242c98	bl	__ZN5ccSetD1Ev
0000000000242c9c	add	x0, sp, #0x70
0000000000242ca0	bl	__ZN5ccSetD1Ev
0000000000242ca4	ldur	w8, [x29, #-0x64]
0000000000242ca8	cmn	w8, #0x1
0000000000242cac	b.eq	0x242cf8
0000000000242cb0	str	x28, [sp, #0x70]
0000000000242cb4	mov	x0, sp
0000000000242cb8	sub	x1, x29, #0x64
0000000000242cbc	add	x3, sp, #0x70
0000000000242cc0	add	x4, sp, #0x18
0000000000242cc4	mov	x2, x23
0000000000242cc8	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
0000000000242ccc	str	w26, [x0, #0x20]
0000000000242cd0	ldr	x8, [x27, #0x10]
0000000000242cd4	add	x0, x8, #0x410
0000000000242cd8	add	x8, sp, #0x70
0000000000242cdc	sub	x1, x29, #0xc0
0000000000242ce0	bl	__ZNK5ccSetmiERKS_
0000000000242ce4	ldur	w1, [x29, #-0x64]
0000000000242ce8	add	x0, sp, #0x70
0000000000242cec	bl	__ZNK5ccSet7NextMemEi
0000000000242cf0	stur	w0, [x29, #-0x64]
0000000000242cf4	b	0x242c9c
0000000000242cf8	ldr	x0, [x27, #0x10]
0000000000242cfc	mov	x1, sp
0000000000242d00	mov	w2, #0x0
0000000000242d04	bl	__ZNK15SNParentHydride21FindLowestAtomLocantsERKNSt3__13mapIiiNS0_4lessIiEENS0_9allocatorINS0_4pairIKiiEEEEEEb
0000000000242d08	stp	xzr, xzr, [sp, #0x70]
0000000000242d0c	str	xzr, [sp, #0x80]
0000000000242d10	stp	xzr, xzr, [sp, #0x20]
0000000000242d14	str	xzr, [sp, #0x18]
0000000000242d18	ldr	x2, [x27, #0x10]
0000000000242d1c	add	x3, sp, #0xc8
0000000000242d20	mov	x4, sp
0000000000242d24	add	x5, sp, #0x18
0000000000242d28	mov	x1, x21
0000000000242d2c	bl	__ZNK19SNNamedObjectFinder22GetChainLowAtomLocantsER15SNParentHydrideS1_RNSt3__13mapIiiNS2_4lessIiEENS2_9allocatorINS2_4pairIKiiEEEEEESC_RNS2_6vectorI24SNHydrideNumberingChoiceNS6_ISE_EEEE
0000000000242d30	ldp	x24, x8, [sp, #0x18]
0000000000242d34	sub	x8, x8, x24
0000000000242d38	cmp	x8, #0x1c0
0000000000242d3c	b.ne	0x242d78
0000000000242d40	ldr	x0, [x27, #0x10]
0000000000242d44	bl	__ZNK15SNParentHydride17GetNumberingOrderEv
0000000000242d48	mov	x1, x0
0000000000242d4c	mov	x0, x24
0000000000242d50	bl	__ZNK24SNHydrideNumberingChoiceeqERKS_
0000000000242d54	cbz	w0, 0x242d80
0000000000242d58	ldr	x8, [x25]
0000000000242d5c	cmp	x27, x8
0000000000242d60	b.eq	0x242d98
0000000000242d64	ldr	x1, [x8, #0x10]
0000000000242d68	mov	x0, x20
0000000000242d6c	mov	x2, x19
0000000000242d70	bl	__ZN19SNNamedObjectFinder23RemoveFromConsiderationEP15SNParentHydridePNSt3__14listIS1_NS2_9allocatorIS1_EEEE
0000000000242d74	b	0x242d58
0000000000242d78	add	x8, x27, #0x8
0000000000242d7c	b	0x242db0
0000000000242d80	ldr	x1, [x27, #0x10]
0000000000242d84	mov	x0, x20
0000000000242d88	mov	x2, x19
0000000000242d8c	bl	__ZN19SNNamedObjectFinder23RemoveFromConsiderationEP15SNParentHydridePNSt3__14listIS1_NS2_9allocatorIS1_EEEE
0000000000242d90	mov	x8, x25
0000000000242d94	b	0x242db0
0000000000242d98	ldr	x1, [sp]
0000000000242d9c	add	x0, sp, #0xc8
0000000000242da0	mov	x2, x22
0000000000242da4	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE14__assign_multiINS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEEEvT_SH_
0000000000242da8	ldr	x21, [x27, #0x10]
0000000000242dac	mov	x8, x25
0000000000242db0	ldr	x27, [x8]
0000000000242db4	add	x8, sp, #0x18
0000000000242db8	stur	x8, [x29, #-0x60]
0000000000242dbc	sub	x0, x29, #0x60
0000000000242dc0	bl	__ZNSt3__16vectorI24SNHydrideNumberingChoiceNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
0000000000242dc4	add	x8, sp, #0x70
0000000000242dc8	str	x8, [sp, #0x18]
0000000000242dcc	add	x0, sp, #0x18
0000000000242dd0	bl	__ZNSt3__16vectorI24SNHydrideNumberingChoiceNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
0000000000242dd4	ldr	x1, [sp, #0x8]
0000000000242dd8	mov	x0, sp
0000000000242ddc	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000242de0	cmp	x27, x19
0000000000242de4	b.ne	0x242c20
0000000000242de8	ldr	x1, [sp, #0xd0]
0000000000242dec	add	x0, sp, #0xc8
0000000000242df0	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000242df4	sub	x0, x29, #0xc0
0000000000242df8	bl	__ZN5ccSetD1Ev
0000000000242dfc	ldp	x29, x30, [sp, #0x1a0]
0000000000242e00	ldp	x20, x19, [sp, #0x190]
0000000000242e04	ldp	x22, x21, [sp, #0x180]
0000000000242e08	ldp	x24, x23, [sp, #0x170]
0000000000242e0c	ldp	x26, x25, [sp, #0x160]
0000000000242e10	ldp	x28, x27, [sp, #0x150]
0000000000242e14	add	sp, sp, #0x1b0
0000000000242e18	ret
0000000000242e1c	b	0x242e94
0000000000242e20	mov	x19, x0
0000000000242e24	add	x0, sp, #0x18
0000000000242e28	bl	__ZN5ccSetD1Ev
0000000000242e2c	b	0x242e84
0000000000242e30	b	0x242e80
0000000000242e34	b	0x242e94
0000000000242e38	b	0x242e58
0000000000242e3c	b	0x242ebc
0000000000242e40	mov	x19, x0
0000000000242e44	add	x0, sp, #0x18
0000000000242e48	bl	__ZN5ccSetD1Ev
0000000000242e4c	b	0x242eac
0000000000242e50	b	0x242ea8
0000000000242e54	b	0x242ebc
0000000000242e58	mov	x19, x0
0000000000242e5c	add	x8, sp, #0x18
0000000000242e60	stur	x8, [x29, #-0x60]
0000000000242e64	sub	x0, x29, #0x60
0000000000242e68	bl	__ZNSt3__16vectorI24SNHydrideNumberingChoiceNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
0000000000242e6c	add	x8, sp, #0x70
0000000000242e70	str	x8, [sp, #0x18]
0000000000242e74	add	x0, sp, #0x18
0000000000242e78	bl	__ZNSt3__16vectorI24SNHydrideNumberingChoiceNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
0000000000242e7c	b	0x242e98
0000000000242e80	mov	x19, x0
0000000000242e84	add	x0, sp, #0x70
0000000000242e88	bl	__ZN5ccSetD1Ev
0000000000242e8c	b	0x242e98
0000000000242e90	b	0x242e94
0000000000242e94	mov	x19, x0
0000000000242e98	ldr	x1, [sp, #0x8]
0000000000242e9c	mov	x0, sp
0000000000242ea0	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000242ea4	b	0x242ec0
0000000000242ea8	mov	x19, x0
0000000000242eac	add	x0, sp, #0x70
0000000000242eb0	bl	__ZN5ccSetD1Ev
; ... (truncated 10 instructions)
```

### `SNNamedObjectFinder::MinimizeCationLocants(std::__1::list<SNParentHydride*, std::__1::allocator<SNParentHydride*>>*)`

- **符号原名**：`__ZN19SNNamedObjectFinder21MinimizeCationLocantsEPNSt3__14listIP15SNParentHydrideNS0_9allocatorIS3_EEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：195 行

```asm
00000000002441fc	sub	sp, sp, #0xc0
0000000000244200	stp	x28, x27, [sp, #0x60]
0000000000244204	stp	x26, x25, [sp, #0x70]
0000000000244208	stp	x24, x23, [sp, #0x80]
000000000024420c	stp	x22, x21, [sp, #0x90]
0000000000244210	stp	x20, x19, [sp, #0xa0]
0000000000244214	stp	x29, x30, [sp, #0xb0]
0000000000244218	add	x29, sp, #0xb0
000000000024421c	ldr	x8, [x1, #0x10]
0000000000244220	cbz	x8, 0x244490
0000000000244224	mov	x19, x1
0000000000244228	mov	x20, x0
000000000024422c	add	x8, sp, #0x40
0000000000244230	add	x8, x8, #0x8
0000000000244234	stp	xzr, xzr, [sp, #0x48]
0000000000244238	str	x8, [sp, #0x40]
000000000024423c	ldr	x0, [x0, #0x2c0]
0000000000244240	ldr	x8, [x0]
0000000000244244	ldr	x8, [x8, #0x20]
0000000000244248	blr	x8
000000000024424c	mov	x21, x0
0000000000244250	ldr	x8, [x19, #0x8]
0000000000244254	ldr	x22, [x8, #0x10]
0000000000244258	add	x23, x22, #0x308
000000000024425c	mov	x0, x23
0000000000244260	mov	w1, #-0x1
0000000000244264	bl	__ZNK5ccSet7NextMemEi
0000000000244268	mov	x1, x0
000000000024426c	add	x25, sp, #0x3c
0000000000244270	adrp	x24, 1888 ; 0x9a4000
0000000000244274	ldr	x24, [x24, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000244278	mov	w26, #0x1
000000000024427c	str	w1, [sp, #0x3c]
0000000000244280	cmn	w1, #0x1
0000000000244284	b.eq	0x2442d8
0000000000244288	ldr	x8, [x21]
000000000024428c	ldr	x8, [x8, #0x198]
0000000000244290	mov	x0, x21
0000000000244294	blr	x8
0000000000244298	ldr	w8, [x0, #0x30]
000000000024429c	cmp	w8, #0x1
00000000002442a0	b.lt	0x2442c4
00000000002442a4	str	x25, [sp, #0x20]
00000000002442a8	add	x0, sp, #0x40
00000000002442ac	add	x1, sp, #0x3c
00000000002442b0	add	x3, sp, #0x20
00000000002442b4	add	x4, sp, #0x8
00000000002442b8	mov	x2, x24
00000000002442bc	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
00000000002442c0	str	w26, [x0, #0x20]
00000000002442c4	ldr	w1, [sp, #0x3c]
00000000002442c8	mov	x0, x23
00000000002442cc	bl	__ZNK5ccSet7NextMemEi
00000000002442d0	mov	x1, x0
00000000002442d4	b	0x24427c
00000000002442d8	add	x1, sp, #0x40
00000000002442dc	mov	x0, x22
00000000002442e0	mov	w2, #0x0
00000000002442e4	bl	__ZNK15SNParentHydride21FindLowestAtomLocantsERKNSt3__13mapIiiNS0_4lessIiEENS0_9allocatorINS0_4pairIKiiEEEEEEb
00000000002442e8	ldr	x26, [x19, #0x8]
00000000002442ec	cmp	x26, x19
00000000002442f0	b.eq	0x244484
00000000002442f4	add	x8, sp, #0x20
00000000002442f8	add	x23, x8, #0x8
00000000002442fc	add	x28, sp, #0x3c
0000000000244300	adrp	x24, 1888 ; 0x9a4000
0000000000244304	ldr	x24, [x24, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000244308	mov	w27, #0x1
000000000024430c	ldr	x8, [x19, #0x8]
0000000000244310	cmp	x26, x8
0000000000244314	b.ne	0x244328
0000000000244318	ldr	x26, [x8, #0x8]
000000000024431c	cmp	x26, x19
0000000000244320	b.ne	0x244310
0000000000244324	b	0x244484
0000000000244328	stp	xzr, xzr, [x23]
000000000024432c	str	x23, [sp, #0x20]
0000000000244330	ldr	x8, [x26, #0x10]
0000000000244334	add	x0, x8, #0x308
0000000000244338	mov	w1, #-0x1
000000000024433c	bl	__ZNK5ccSet7NextMemEi
0000000000244340	mov	x1, x0
0000000000244344	str	w1, [sp, #0x3c]
0000000000244348	cmn	w1, #0x1
000000000024434c	b.eq	0x2443a4
0000000000244350	ldr	x8, [x21]
0000000000244354	ldr	x8, [x8, #0x198]
0000000000244358	mov	x0, x21
000000000024435c	blr	x8
0000000000244360	ldr	w8, [x0, #0x30]
0000000000244364	cmp	w8, #0x1
0000000000244368	b.lt	0x24438c
000000000024436c	str	x28, [sp, #0x8]
0000000000244370	add	x0, sp, #0x20
0000000000244374	add	x1, sp, #0x3c
0000000000244378	add	x3, sp, #0x8
000000000024437c	add	x4, sp, #0x58
0000000000244380	mov	x2, x24
0000000000244384	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
0000000000244388	str	w27, [x0, #0x20]
000000000024438c	ldr	x8, [x26, #0x10]
0000000000244390	add	x0, x8, #0x308
0000000000244394	ldr	w1, [sp, #0x3c]
0000000000244398	bl	__ZNK5ccSet7NextMemEi
000000000024439c	mov	x1, x0
00000000002443a0	b	0x244344
00000000002443a4	ldr	x0, [x26, #0x10]
00000000002443a8	add	x1, sp, #0x20
00000000002443ac	mov	w2, #0x0
00000000002443b0	bl	__ZNK15SNParentHydride21FindLowestAtomLocantsERKNSt3__13mapIiiNS0_4lessIiEENS0_9allocatorINS0_4pairIKiiEEEEEEb
00000000002443b4	ldr	x8, [x19, #0x8]
00000000002443b8	cmp	x26, x8
00000000002443bc	b.eq	0x244470
00000000002443c0	stp	xzr, xzr, [sp, #0x10]
00000000002443c4	str	xzr, [sp, #0x8]
00000000002443c8	ldr	x2, [x26, #0x10]
00000000002443cc	add	x3, sp, #0x40
00000000002443d0	add	x4, sp, #0x20
00000000002443d4	add	x5, sp, #0x8
00000000002443d8	mov	x1, x22
00000000002443dc	bl	__ZNK19SNNamedObjectFinder22GetChainLowAtomLocantsER15SNParentHydrideS1_RNSt3__13mapIiiNS2_4lessIiEENS2_9allocatorINS2_4pairIKiiEEEEEESC_RNS2_6vectorI24SNHydrideNumberingChoiceNS6_ISE_EEEE
00000000002443e0	ldp	x25, x8, [sp, #0x8]
00000000002443e4	sub	x8, x8, x25
00000000002443e8	cmp	x8, #0x1c0
00000000002443ec	b.ne	0x24443c
00000000002443f0	ldr	x0, [x26, #0x10]
00000000002443f4	bl	__ZNK15SNParentHydride17GetNumberingOrderEv
00000000002443f8	mov	x1, x0
00000000002443fc	mov	x0, x25
0000000000244400	bl	__ZNK24SNHydrideNumberingChoiceeqERKS_
0000000000244404	ldr	x25, [x26, #0x10]
0000000000244408	cbz	w0, 0x244444
000000000024440c	ldr	x1, [sp, #0x20]
0000000000244410	add	x0, sp, #0x40
0000000000244414	mov	x2, x23
0000000000244418	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE14__assign_multiINS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEEEvT_SH_
000000000024441c	ldr	x8, [x19, #0x8]
0000000000244420	cmp	x26, x8
0000000000244424	b.eq	0x24445c
0000000000244428	ldr	x1, [x8, #0x10]
000000000024442c	mov	x0, x20
0000000000244430	mov	x2, x19
0000000000244434	bl	__ZN19SNNamedObjectFinder23RemoveFromConsiderationEP15SNParentHydridePNSt3__14listIS1_NS2_9allocatorIS1_EEEE
0000000000244438	b	0x24441c
000000000024443c	ldr	x26, [x26, #0x8]
0000000000244440	b	0x244460
0000000000244444	ldr	x26, [x26]
0000000000244448	mov	x0, x20
000000000024444c	mov	x1, x25
0000000000244450	mov	x2, x19
0000000000244454	bl	__ZN19SNNamedObjectFinder23RemoveFromConsiderationEP15SNParentHydridePNSt3__14listIS1_NS2_9allocatorIS1_EEEE
0000000000244458	b	0x244460
000000000024445c	mov	x22, x25
0000000000244460	add	x8, sp, #0x8
0000000000244464	str	x8, [sp, #0x58]
0000000000244468	add	x0, sp, #0x58
000000000024446c	bl	__ZNSt3__16vectorI24SNHydrideNumberingChoiceNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
0000000000244470	ldr	x1, [sp, #0x28]
0000000000244474	add	x0, sp, #0x20
0000000000244478	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000024447c	cmp	x26, x19
0000000000244480	b.ne	0x24430c
0000000000244484	ldr	x1, [sp, #0x48]
0000000000244488	add	x0, sp, #0x40
000000000024448c	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000244490	ldp	x29, x30, [sp, #0xb0]
0000000000244494	ldp	x20, x19, [sp, #0xa0]
0000000000244498	ldp	x22, x21, [sp, #0x90]
000000000024449c	ldp	x24, x23, [sp, #0x80]
00000000002444a0	ldp	x26, x25, [sp, #0x70]
00000000002444a4	ldp	x28, x27, [sp, #0x60]
00000000002444a8	add	sp, sp, #0xc0
00000000002444ac	ret
00000000002444b0	b	0x2444c4
00000000002444b4	b	0x2444c4
00000000002444b8	b	0x2444f0
00000000002444bc	b	0x2444dc
00000000002444c0	b	0x2444f0
00000000002444c4	mov	x19, x0
00000000002444c8	add	x8, sp, #0x8
00000000002444cc	str	x8, [sp, #0x58]
00000000002444d0	add	x0, sp, #0x58
00000000002444d4	bl	__ZNSt3__16vectorI24SNHydrideNumberingChoiceNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000002444d8	b	0x2444e0
00000000002444dc	mov	x19, x0
00000000002444e0	ldr	x1, [sp, #0x28]
00000000002444e4	add	x0, sp, #0x20
00000000002444e8	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000002444ec	b	0x2444f4
00000000002444f0	mov	x19, x0
00000000002444f4	ldr	x1, [sp, #0x48]
00000000002444f8	add	x0, sp, #0x40
00000000002444fc	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000244500	mov	x0, x19
0000000000244504	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `SNNamedObjectFinder::MinimizeRadicalLocants(std::__1::list<SNParentHydride*, std::__1::allocator<SNParentHydride*>>*)`

- **符号原名**：`__ZN19SNNamedObjectFinder22MinimizeRadicalLocantsEPNSt3__14listIP15SNParentHydrideNS0_9allocatorIS3_EEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：193 行

```asm
0000000000243bf4	sub	sp, sp, #0xc0
0000000000243bf8	stp	x28, x27, [sp, #0x60]
0000000000243bfc	stp	x26, x25, [sp, #0x70]
0000000000243c00	stp	x24, x23, [sp, #0x80]
0000000000243c04	stp	x22, x21, [sp, #0x90]
0000000000243c08	stp	x20, x19, [sp, #0xa0]
0000000000243c0c	stp	x29, x30, [sp, #0xb0]
0000000000243c10	add	x29, sp, #0xb0
0000000000243c14	ldr	x8, [x1, #0x10]
0000000000243c18	cbz	x8, 0x243e80
0000000000243c1c	mov	x19, x1
0000000000243c20	mov	x20, x0
0000000000243c24	add	x8, sp, #0x40
0000000000243c28	add	x8, x8, #0x8
0000000000243c2c	stp	xzr, xzr, [sp, #0x48]
0000000000243c30	str	x8, [sp, #0x40]
0000000000243c34	ldr	x0, [x0, #0x2c0]
0000000000243c38	ldr	x8, [x0]
0000000000243c3c	ldr	x8, [x8, #0x20]
0000000000243c40	blr	x8
0000000000243c44	mov	x21, x0
0000000000243c48	ldr	x8, [x19, #0x8]
0000000000243c4c	ldr	x22, [x8, #0x10]
0000000000243c50	add	x23, x22, #0x308
0000000000243c54	mov	x0, x23
0000000000243c58	mov	w1, #-0x1
0000000000243c5c	bl	__ZNK5ccSet7NextMemEi
0000000000243c60	mov	x1, x0
0000000000243c64	add	x25, sp, #0x3c
0000000000243c68	adrp	x24, 1889 ; 0x9a4000
0000000000243c6c	ldr	x24, [x24, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000243c70	mov	w26, #0x1
0000000000243c74	str	w1, [sp, #0x3c]
0000000000243c78	cmn	w1, #0x1
0000000000243c7c	b.eq	0x243ccc
0000000000243c80	ldr	x8, [x21]
0000000000243c84	ldr	x8, [x8, #0x198]
0000000000243c88	mov	x0, x21
0000000000243c8c	blr	x8
0000000000243c90	ldr	w8, [x0, #0x34]
0000000000243c94	cbz	w8, 0x243cb8
0000000000243c98	str	x25, [sp, #0x20]
0000000000243c9c	add	x0, sp, #0x40
0000000000243ca0	add	x1, sp, #0x3c
0000000000243ca4	add	x3, sp, #0x20
0000000000243ca8	add	x4, sp, #0x8
0000000000243cac	mov	x2, x24
0000000000243cb0	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
0000000000243cb4	str	w26, [x0, #0x20]
0000000000243cb8	ldr	w1, [sp, #0x3c]
0000000000243cbc	mov	x0, x23
0000000000243cc0	bl	__ZNK5ccSet7NextMemEi
0000000000243cc4	mov	x1, x0
0000000000243cc8	b	0x243c74
0000000000243ccc	add	x1, sp, #0x40
0000000000243cd0	mov	x0, x22
0000000000243cd4	mov	w2, #0x0
0000000000243cd8	bl	__ZNK15SNParentHydride21FindLowestAtomLocantsERKNSt3__13mapIiiNS0_4lessIiEENS0_9allocatorINS0_4pairIKiiEEEEEEb
0000000000243cdc	ldr	x26, [x19, #0x8]
0000000000243ce0	cmp	x26, x19
0000000000243ce4	b.eq	0x243e74
0000000000243ce8	add	x8, sp, #0x20
0000000000243cec	add	x23, x8, #0x8
0000000000243cf0	add	x28, sp, #0x3c
0000000000243cf4	adrp	x24, 1889 ; 0x9a4000
0000000000243cf8	ldr	x24, [x24, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000243cfc	mov	w27, #0x1
0000000000243d00	ldr	x8, [x19, #0x8]
0000000000243d04	cmp	x26, x8
0000000000243d08	b.ne	0x243d1c
0000000000243d0c	ldr	x26, [x8, #0x8]
0000000000243d10	cmp	x26, x19
0000000000243d14	b.ne	0x243d04
0000000000243d18	b	0x243e74
0000000000243d1c	stp	xzr, xzr, [x23]
0000000000243d20	str	x23, [sp, #0x20]
0000000000243d24	ldr	x8, [x26, #0x10]
0000000000243d28	add	x0, x8, #0x308
0000000000243d2c	mov	w1, #-0x1
0000000000243d30	bl	__ZNK5ccSet7NextMemEi
0000000000243d34	mov	x1, x0
0000000000243d38	str	w1, [sp, #0x3c]
0000000000243d3c	cmn	w1, #0x1
0000000000243d40	b.eq	0x243d94
0000000000243d44	ldr	x8, [x21]
0000000000243d48	ldr	x8, [x8, #0x198]
0000000000243d4c	mov	x0, x21
0000000000243d50	blr	x8
0000000000243d54	ldr	w8, [x0, #0x34]
0000000000243d58	cbz	w8, 0x243d7c
0000000000243d5c	str	x28, [sp, #0x8]
0000000000243d60	add	x0, sp, #0x20
0000000000243d64	add	x1, sp, #0x3c
0000000000243d68	add	x3, sp, #0x8
0000000000243d6c	add	x4, sp, #0x58
0000000000243d70	mov	x2, x24
0000000000243d74	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
0000000000243d78	str	w27, [x0, #0x20]
0000000000243d7c	ldr	x8, [x26, #0x10]
0000000000243d80	add	x0, x8, #0x308
0000000000243d84	ldr	w1, [sp, #0x3c]
0000000000243d88	bl	__ZNK5ccSet7NextMemEi
0000000000243d8c	mov	x1, x0
0000000000243d90	b	0x243d38
0000000000243d94	ldr	x0, [x26, #0x10]
0000000000243d98	add	x1, sp, #0x20
0000000000243d9c	mov	w2, #0x0
0000000000243da0	bl	__ZNK15SNParentHydride21FindLowestAtomLocantsERKNSt3__13mapIiiNS0_4lessIiEENS0_9allocatorINS0_4pairIKiiEEEEEEb
0000000000243da4	ldr	x8, [x19, #0x8]
0000000000243da8	cmp	x26, x8
0000000000243dac	b.eq	0x243e60
0000000000243db0	stp	xzr, xzr, [sp, #0x10]
0000000000243db4	str	xzr, [sp, #0x8]
0000000000243db8	ldr	x2, [x26, #0x10]
0000000000243dbc	add	x3, sp, #0x40
0000000000243dc0	add	x4, sp, #0x20
0000000000243dc4	add	x5, sp, #0x8
0000000000243dc8	mov	x1, x22
0000000000243dcc	bl	__ZNK19SNNamedObjectFinder22GetChainLowAtomLocantsER15SNParentHydrideS1_RNSt3__13mapIiiNS2_4lessIiEENS2_9allocatorINS2_4pairIKiiEEEEEESC_RNS2_6vectorI24SNHydrideNumberingChoiceNS6_ISE_EEEE
0000000000243dd0	ldp	x25, x8, [sp, #0x8]
0000000000243dd4	sub	x8, x8, x25
0000000000243dd8	cmp	x8, #0x1c0
0000000000243ddc	b.ne	0x243e2c
0000000000243de0	ldr	x0, [x26, #0x10]
0000000000243de4	bl	__ZNK15SNParentHydride17GetNumberingOrderEv
0000000000243de8	mov	x1, x0
0000000000243dec	mov	x0, x25
0000000000243df0	bl	__ZNK24SNHydrideNumberingChoiceeqERKS_
0000000000243df4	ldr	x25, [x26, #0x10]
0000000000243df8	cbz	w0, 0x243e34
0000000000243dfc	ldr	x1, [sp, #0x20]
0000000000243e00	add	x0, sp, #0x40
0000000000243e04	mov	x2, x23
0000000000243e08	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE14__assign_multiINS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEEEvT_SH_
0000000000243e0c	ldr	x8, [x19, #0x8]
0000000000243e10	cmp	x26, x8
0000000000243e14	b.eq	0x243e4c
0000000000243e18	ldr	x1, [x8, #0x10]
0000000000243e1c	mov	x0, x20
0000000000243e20	mov	x2, x19
0000000000243e24	bl	__ZN19SNNamedObjectFinder23RemoveFromConsiderationEP15SNParentHydridePNSt3__14listIS1_NS2_9allocatorIS1_EEEE
0000000000243e28	b	0x243e0c
0000000000243e2c	ldr	x26, [x26, #0x8]
0000000000243e30	b	0x243e50
0000000000243e34	ldr	x26, [x26]
0000000000243e38	mov	x0, x20
0000000000243e3c	mov	x1, x25
0000000000243e40	mov	x2, x19
0000000000243e44	bl	__ZN19SNNamedObjectFinder23RemoveFromConsiderationEP15SNParentHydridePNSt3__14listIS1_NS2_9allocatorIS1_EEEE
0000000000243e48	b	0x243e50
0000000000243e4c	mov	x22, x25
0000000000243e50	add	x8, sp, #0x8
0000000000243e54	str	x8, [sp, #0x58]
0000000000243e58	add	x0, sp, #0x58
0000000000243e5c	bl	__ZNSt3__16vectorI24SNHydrideNumberingChoiceNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
0000000000243e60	ldr	x1, [sp, #0x28]
0000000000243e64	add	x0, sp, #0x20
0000000000243e68	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000243e6c	cmp	x26, x19
0000000000243e70	b.ne	0x243d00
0000000000243e74	ldr	x1, [sp, #0x48]
0000000000243e78	add	x0, sp, #0x40
0000000000243e7c	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000243e80	ldp	x29, x30, [sp, #0xb0]
0000000000243e84	ldp	x20, x19, [sp, #0xa0]
0000000000243e88	ldp	x22, x21, [sp, #0x90]
0000000000243e8c	ldp	x24, x23, [sp, #0x80]
0000000000243e90	ldp	x26, x25, [sp, #0x70]
0000000000243e94	ldp	x28, x27, [sp, #0x60]
0000000000243e98	add	sp, sp, #0xc0
0000000000243e9c	ret
0000000000243ea0	b	0x243eb4
0000000000243ea4	b	0x243eb4
0000000000243ea8	b	0x243ee0
0000000000243eac	b	0x243ecc
0000000000243eb0	b	0x243ee0
0000000000243eb4	mov	x19, x0
0000000000243eb8	add	x8, sp, #0x8
0000000000243ebc	str	x8, [sp, #0x58]
0000000000243ec0	add	x0, sp, #0x58
0000000000243ec4	bl	__ZNSt3__16vectorI24SNHydrideNumberingChoiceNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
0000000000243ec8	b	0x243ed0
0000000000243ecc	mov	x19, x0
0000000000243ed0	ldr	x1, [sp, #0x28]
0000000000243ed4	add	x0, sp, #0x20
0000000000243ed8	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000243edc	b	0x243ee4
0000000000243ee0	mov	x19, x0
0000000000243ee4	ldr	x1, [sp, #0x48]
0000000000243ee8	add	x0, sp, #0x40
0000000000243eec	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000243ef0	mov	x0, x19
0000000000243ef4	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `SNNamedObjectFinder::MinimizeAnionLocants(std::__1::list<SNParentHydride*, std::__1::allocator<SNParentHydride*>>*)`

- **符号原名**：`__ZN19SNNamedObjectFinder20MinimizeAnionLocantsEPNSt3__14listIP15SNParentHydrideNS0_9allocatorIS3_EEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：193 行

```asm
0000000000243ef8	sub	sp, sp, #0xc0
0000000000243efc	stp	x28, x27, [sp, #0x60]
0000000000243f00	stp	x26, x25, [sp, #0x70]
0000000000243f04	stp	x24, x23, [sp, #0x80]
0000000000243f08	stp	x22, x21, [sp, #0x90]
0000000000243f0c	stp	x20, x19, [sp, #0xa0]
0000000000243f10	stp	x29, x30, [sp, #0xb0]
0000000000243f14	add	x29, sp, #0xb0
0000000000243f18	ldr	x8, [x1, #0x10]
0000000000243f1c	cbz	x8, 0x244184
0000000000243f20	mov	x19, x1
0000000000243f24	mov	x20, x0
0000000000243f28	add	x8, sp, #0x40
0000000000243f2c	add	x8, x8, #0x8
0000000000243f30	stp	xzr, xzr, [sp, #0x48]
0000000000243f34	str	x8, [sp, #0x40]
0000000000243f38	ldr	x0, [x0, #0x2c0]
0000000000243f3c	ldr	x8, [x0]
0000000000243f40	ldr	x8, [x8, #0x20]
0000000000243f44	blr	x8
0000000000243f48	mov	x21, x0
0000000000243f4c	ldr	x8, [x19, #0x8]
0000000000243f50	ldr	x22, [x8, #0x10]
0000000000243f54	add	x23, x22, #0x308
0000000000243f58	mov	x0, x23
0000000000243f5c	mov	w1, #-0x1
0000000000243f60	bl	__ZNK5ccSet7NextMemEi
0000000000243f64	mov	x1, x0
0000000000243f68	add	x25, sp, #0x3c
0000000000243f6c	adrp	x24, 1889 ; 0x9a4000
0000000000243f70	ldr	x24, [x24, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000243f74	mov	w26, #0x1
0000000000243f78	str	w1, [sp, #0x3c]
0000000000243f7c	cmn	w1, #0x1
0000000000243f80	b.eq	0x243fd0
0000000000243f84	ldr	x8, [x21]
0000000000243f88	ldr	x8, [x8, #0x198]
0000000000243f8c	mov	x0, x21
0000000000243f90	blr	x8
0000000000243f94	ldr	w8, [x0, #0x30]
0000000000243f98	tbz	w8, #0x1f, 0x243fbc
0000000000243f9c	str	x25, [sp, #0x20]
0000000000243fa0	add	x0, sp, #0x40
0000000000243fa4	add	x1, sp, #0x3c
0000000000243fa8	add	x3, sp, #0x20
0000000000243fac	add	x4, sp, #0x8
0000000000243fb0	mov	x2, x24
0000000000243fb4	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
0000000000243fb8	str	w26, [x0, #0x20]
0000000000243fbc	ldr	w1, [sp, #0x3c]
0000000000243fc0	mov	x0, x23
0000000000243fc4	bl	__ZNK5ccSet7NextMemEi
0000000000243fc8	mov	x1, x0
0000000000243fcc	b	0x243f78
0000000000243fd0	add	x1, sp, #0x40
0000000000243fd4	mov	x0, x22
0000000000243fd8	mov	w2, #0x0
0000000000243fdc	bl	__ZNK15SNParentHydride21FindLowestAtomLocantsERKNSt3__13mapIiiNS0_4lessIiEENS0_9allocatorINS0_4pairIKiiEEEEEEb
0000000000243fe0	ldr	x26, [x19, #0x8]
0000000000243fe4	cmp	x26, x19
0000000000243fe8	b.eq	0x244178
0000000000243fec	add	x8, sp, #0x20
0000000000243ff0	add	x23, x8, #0x8
0000000000243ff4	add	x28, sp, #0x3c
0000000000243ff8	adrp	x24, 1889 ; 0x9a4000
0000000000243ffc	ldr	x24, [x24, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000244000	mov	w27, #0x1
0000000000244004	ldr	x8, [x19, #0x8]
0000000000244008	cmp	x26, x8
000000000024400c	b.ne	0x244020
0000000000244010	ldr	x26, [x8, #0x8]
0000000000244014	cmp	x26, x19
0000000000244018	b.ne	0x244008
000000000024401c	b	0x244178
0000000000244020	stp	xzr, xzr, [x23]
0000000000244024	str	x23, [sp, #0x20]
0000000000244028	ldr	x8, [x26, #0x10]
000000000024402c	add	x0, x8, #0x308
0000000000244030	mov	w1, #-0x1
0000000000244034	bl	__ZNK5ccSet7NextMemEi
0000000000244038	mov	x1, x0
000000000024403c	str	w1, [sp, #0x3c]
0000000000244040	cmn	w1, #0x1
0000000000244044	b.eq	0x244098
0000000000244048	ldr	x8, [x21]
000000000024404c	ldr	x8, [x8, #0x198]
0000000000244050	mov	x0, x21
0000000000244054	blr	x8
0000000000244058	ldr	w8, [x0, #0x30]
000000000024405c	tbz	w8, #0x1f, 0x244080
0000000000244060	str	x28, [sp, #0x8]
0000000000244064	add	x0, sp, #0x20
0000000000244068	add	x1, sp, #0x3c
000000000024406c	add	x3, sp, #0x8
0000000000244070	add	x4, sp, #0x58
0000000000244074	mov	x2, x24
0000000000244078	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000024407c	str	w27, [x0, #0x20]
0000000000244080	ldr	x8, [x26, #0x10]
0000000000244084	add	x0, x8, #0x308
0000000000244088	ldr	w1, [sp, #0x3c]
000000000024408c	bl	__ZNK5ccSet7NextMemEi
0000000000244090	mov	x1, x0
0000000000244094	b	0x24403c
0000000000244098	ldr	x0, [x26, #0x10]
000000000024409c	add	x1, sp, #0x20
00000000002440a0	mov	w2, #0x0
00000000002440a4	bl	__ZNK15SNParentHydride21FindLowestAtomLocantsERKNSt3__13mapIiiNS0_4lessIiEENS0_9allocatorINS0_4pairIKiiEEEEEEb
00000000002440a8	ldr	x8, [x19, #0x8]
00000000002440ac	cmp	x26, x8
00000000002440b0	b.eq	0x244164
00000000002440b4	stp	xzr, xzr, [sp, #0x10]
00000000002440b8	str	xzr, [sp, #0x8]
00000000002440bc	ldr	x2, [x26, #0x10]
00000000002440c0	add	x3, sp, #0x40
00000000002440c4	add	x4, sp, #0x20
00000000002440c8	add	x5, sp, #0x8
00000000002440cc	mov	x1, x22
00000000002440d0	bl	__ZNK19SNNamedObjectFinder22GetChainLowAtomLocantsER15SNParentHydrideS1_RNSt3__13mapIiiNS2_4lessIiEENS2_9allocatorINS2_4pairIKiiEEEEEESC_RNS2_6vectorI24SNHydrideNumberingChoiceNS6_ISE_EEEE
00000000002440d4	ldp	x25, x8, [sp, #0x8]
00000000002440d8	sub	x8, x8, x25
00000000002440dc	cmp	x8, #0x1c0
00000000002440e0	b.ne	0x244130
00000000002440e4	ldr	x0, [x26, #0x10]
00000000002440e8	bl	__ZNK15SNParentHydride17GetNumberingOrderEv
00000000002440ec	mov	x1, x0
00000000002440f0	mov	x0, x25
00000000002440f4	bl	__ZNK24SNHydrideNumberingChoiceeqERKS_
00000000002440f8	ldr	x25, [x26, #0x10]
00000000002440fc	cbz	w0, 0x244138
0000000000244100	ldr	x1, [sp, #0x20]
0000000000244104	add	x0, sp, #0x40
0000000000244108	mov	x2, x23
000000000024410c	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE14__assign_multiINS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEEEvT_SH_
0000000000244110	ldr	x8, [x19, #0x8]
0000000000244114	cmp	x26, x8
0000000000244118	b.eq	0x244150
000000000024411c	ldr	x1, [x8, #0x10]
0000000000244120	mov	x0, x20
0000000000244124	mov	x2, x19
0000000000244128	bl	__ZN19SNNamedObjectFinder23RemoveFromConsiderationEP15SNParentHydridePNSt3__14listIS1_NS2_9allocatorIS1_EEEE
000000000024412c	b	0x244110
0000000000244130	ldr	x26, [x26, #0x8]
0000000000244134	b	0x244154
0000000000244138	ldr	x26, [x26]
000000000024413c	mov	x0, x20
0000000000244140	mov	x1, x25
0000000000244144	mov	x2, x19
0000000000244148	bl	__ZN19SNNamedObjectFinder23RemoveFromConsiderationEP15SNParentHydridePNSt3__14listIS1_NS2_9allocatorIS1_EEEE
000000000024414c	b	0x244154
0000000000244150	mov	x22, x25
0000000000244154	add	x8, sp, #0x8
0000000000244158	str	x8, [sp, #0x58]
000000000024415c	add	x0, sp, #0x58
0000000000244160	bl	__ZNSt3__16vectorI24SNHydrideNumberingChoiceNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
0000000000244164	ldr	x1, [sp, #0x28]
0000000000244168	add	x0, sp, #0x20
000000000024416c	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000244170	cmp	x26, x19
0000000000244174	b.ne	0x244004
0000000000244178	ldr	x1, [sp, #0x48]
000000000024417c	add	x0, sp, #0x40
0000000000244180	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000244184	ldp	x29, x30, [sp, #0xb0]
0000000000244188	ldp	x20, x19, [sp, #0xa0]
000000000024418c	ldp	x22, x21, [sp, #0x90]
0000000000244190	ldp	x24, x23, [sp, #0x80]
0000000000244194	ldp	x26, x25, [sp, #0x70]
0000000000244198	ldp	x28, x27, [sp, #0x60]
000000000024419c	add	sp, sp, #0xc0
00000000002441a0	ret
00000000002441a4	b	0x2441b8
00000000002441a8	b	0x2441b8
00000000002441ac	b	0x2441e4
00000000002441b0	b	0x2441d0
00000000002441b4	b	0x2441e4
00000000002441b8	mov	x19, x0
00000000002441bc	add	x8, sp, #0x8
00000000002441c0	str	x8, [sp, #0x58]
00000000002441c4	add	x0, sp, #0x58
00000000002441c8	bl	__ZNSt3__16vectorI24SNHydrideNumberingChoiceNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000002441cc	b	0x2441d4
00000000002441d0	mov	x19, x0
00000000002441d4	ldr	x1, [sp, #0x28]
00000000002441d8	add	x0, sp, #0x20
00000000002441dc	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000002441e0	b	0x2441e8
00000000002441e4	mov	x19, x0
00000000002441e8	ldr	x1, [sp, #0x48]
00000000002441ec	add	x0, sp, #0x40
00000000002441f0	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000002441f4	mov	x0, x19
00000000002441f8	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `SNNamedObjectFinder::GetPhosphorusMatches(ccMolecule const&, std::__1::map<molecularBaseType, std::__1::vector<SNQueryMatch, std::__1::allocator<SNQueryMatch>>, std::__1::less<molecularBaseType>, std::__1::allocator<std::__1::pair<molecularBaseType const, std::__1::vector<SNQueryMatch, std::__1::allocator<SNQueryMatch>>>>>&)`

- **符号原名**：`__ZN19SNNamedObjectFinder20GetPhosphorusMatchesERK10ccMoleculeRNSt3__13mapI17molecularBaseTypeNS3_6vectorI12SNQueryMatchNS3_9allocatorIS7_EEEENS3_4lessIS5_EENS8_INS3_4pairIKS5_SA_EEEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：176 行

```asm
0000000000259bf0	stp	x28, x27, [sp, #-0x60]!
0000000000259bf4	stp	x26, x25, [sp, #0x10]
0000000000259bf8	stp	x24, x23, [sp, #0x20]
0000000000259bfc	stp	x22, x21, [sp, #0x30]
0000000000259c00	stp	x20, x19, [sp, #0x40]
0000000000259c04	stp	x29, x30, [sp, #0x50]
0000000000259c08	add	x29, sp, #0x50
0000000000259c0c	sub	sp, sp, #0x2e0
0000000000259c10	mov	x19, x2
0000000000259c14	mov	x20, x1
0000000000259c18	mov	x22, x0
0000000000259c1c	sub	x0, x29, #0xb0
0000000000259c20	mov	w1, #-0x1
0000000000259c24	bl	__ZN5ccSetC1Ei
0000000000259c28	stp	xzr, xzr, [x29, #-0xe0]
0000000000259c2c	sub	x21, x29, #0xe0
0000000000259c30	add	x8, x21, #0x20
0000000000259c34	stp	xzr, xzr, [x29, #-0xc0]
0000000000259c38	stp	xzr, x8, [x29, #-0xd0]
0000000000259c3c	ldr	x0, [x22, #0x2c0]
0000000000259c40	ldr	x8, [x0]
0000000000259c44	ldr	x8, [x8, #0x10]
0000000000259c48	blr	x8
0000000000259c4c	cbz	w0, 0x259c70
0000000000259c50	ldr	x0, [x22, #0x2c0]
0000000000259c54	ldr	x8, [x0]
0000000000259c58	ldr	x8, [x8, #0x220]
0000000000259c5c	blr	x8
0000000000259c60	mov	x1, x0
0000000000259c64	add	x0, sp, #0x1f8
0000000000259c68	bl	__ZN5ccSetC1ERKS_
0000000000259c6c	b	0x259c7c
0000000000259c70	add	x0, sp, #0x1f8
0000000000259c74	mov	w1, #-0x1
0000000000259c78	bl	__ZN5ccSetC1Ei
0000000000259c7c	mov	w24, #0x0
0000000000259c80	add	x21, x21, #0x18
0000000000259c84	add	x22, x22, #0x1f8
0000000000259c88	mov	w25, #0x1
0000000000259c8c	mov	x26, #0x4000000040000
0000000000259c90	movk	x26, #0x1
0000000000259c94	mov	w28, #0x64
0000000000259c98	add	x27, sp, #0x194
0000000000259c9c	adrp	x23, 1867 ; 0x9a4000
0000000000259ca0	ldr	x23, [x23, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000259ca4	str	w24, [sp, #0x1f4]
0000000000259ca8	ldr	x8, [x20]
0000000000259cac	ldr	x8, [x8, #0x130]
0000000000259cb0	mov	x0, x20
0000000000259cb4	blr	x8
0000000000259cb8	cmp	w24, w0
0000000000259cbc	b.ge	0x259e04
0000000000259cc0	ldr	w1, [sp, #0x1f4]
0000000000259cc4	mov	x0, x22
0000000000259cc8	bl	__ZNK5ccSet5IsMemEi
0000000000259ccc	tbnz	w0, #0x0, 0x259df8
0000000000259cd0	ldr	w1, [sp, #0x1f4]
0000000000259cd4	ldr	x8, [x20]
0000000000259cd8	ldr	x8, [x8, #0x198]
0000000000259cdc	mov	x0, x20
0000000000259ce0	blr	x8
0000000000259ce4	ldr	w24, [x0, #0x14]
0000000000259ce8	cmp	w24, #0x7
0000000000259cec	b.eq	0x259df8
0000000000259cf0	bl	__Z11csGetPTablev
0000000000259cf4	sub	w8, w24, #0x21
0000000000259cf8	cmp	w8, #0x32
0000000000259cfc	lsl	x8, x25, x8
0000000000259d00	and	x8, x8, x26
0000000000259d04	ccmp	x8, #0x0, #0x4, ls
0000000000259d08	ccmp	w24, #0xf, #0x4, eq
0000000000259d0c	b.ne	0x259df8
0000000000259d10	add	x1, sp, #0x1f4
0000000000259d14	mov	x0, x20
0000000000259d18	bl	__Z14ccIsAtomInRingRK10ccMoleculeRKi
0000000000259d1c	tbnz	w0, #0x0, 0x259df8
0000000000259d20	add	x1, sp, #0x1f4
0000000000259d24	mov	x0, x20
0000000000259d28	bl	__Z7ccNatchRK10ccMoleculeRKi
0000000000259d2c	mov	x24, x0
0000000000259d30	ldr	x8, [x20]
0000000000259d34	ldr	x8, [x8, #0x130]
0000000000259d38	mov	x0, x20
0000000000259d3c	blr	x8
0000000000259d40	sub	w8, w0, #0x1
0000000000259d44	cmp	w24, w8
0000000000259d48	b.ne	0x259d58
0000000000259d4c	ldr	w8, [sp, #0x248]
0000000000259d50	cmn	w8, #0x1
0000000000259d54	b.eq	0x259df8
0000000000259d58	add	x1, sp, #0x1f4
0000000000259d5c	mov	x0, x20
0000000000259d60	bl	__Z9ccValenceRK10ccMoleculeRKi
0000000000259d64	mov	x24, x0
0000000000259d68	add	x0, sp, #0x198
0000000000259d6c	mov	w1, #-0x1
0000000000259d70	bl	__ZN5ccSetC1Ei
0000000000259d74	ldr	w1, [sp, #0x1f4]
0000000000259d78	add	x0, sp, #0x198
0000000000259d7c	mov	w2, #0x1
0000000000259d80	bl	__ZN5ccSet6SetMemEib
0000000000259d84	cmp	w24, #0x5
0000000000259d88	b.ne	0x259df0
0000000000259d8c	str	w28, [sp, #0x194]
0000000000259d90	str	x27, [sp, #0x10]
0000000000259d94	add	x1, sp, #0x194
0000000000259d98	add	x3, sp, #0x10
0000000000259d9c	add	x4, sp, #0x8
0000000000259da0	mov	x0, x19
0000000000259da4	mov	x2, x23
0000000000259da8	bl	__ZNSt3__16__treeINS_12__value_typeI17molecularBaseTypeNS_6vectorI12SNQueryMatchNS_9allocatorIS4_EEEEEENS_19__map_value_compareIS2_S8_NS_4lessIS2_EELb1EEENS5_IS8_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJOS2_EEENSJ_IJEEEEEENS_4pairINS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
0000000000259dac	mov	x24, x0
0000000000259db0	mov	w8, #-0x1
0000000000259db4	str	w8, [sp, #0x8]
0000000000259db8	add	x0, sp, #0x10
0000000000259dbc	add	x1, sp, #0x8
0000000000259dc0	add	x2, sp, #0x198
0000000000259dc4	sub	x3, x29, #0xb0
0000000000259dc8	sub	x4, x29, #0xe0
0000000000259dcc	sub	x5, x29, #0xe0
0000000000259dd0	sub	x6, x29, #0xe0
0000000000259dd4	sub	x7, x29, #0xe0
0000000000259dd8	bl	__ZN12SNQueryMatchC2ERKiRK5ccSetS4_RKN10AbasHitMap3MapES8_S8_S8_
0000000000259ddc	add	x0, x24, #0x28
0000000000259de0	add	x1, sp, #0x10
0000000000259de4	bl	__ZNSt3__16vectorI12SNQueryMatchNS_9allocatorIS1_EEE9push_backB8ue170006EOS1_
0000000000259de8	add	x0, sp, #0x10
0000000000259dec	bl	__ZN12SNQueryMatchD2Ev
0000000000259df0	add	x0, sp, #0x198
0000000000259df4	bl	__ZN5ccSetD1Ev
0000000000259df8	ldr	w8, [sp, #0x1f4]
0000000000259dfc	add	w24, w8, #0x1
0000000000259e00	b	0x259ca4
0000000000259e04	add	x0, sp, #0x1f8
0000000000259e08	bl	__ZN5ccSetD1Ev
0000000000259e0c	ldur	x1, [x29, #-0xc0]
0000000000259e10	mov	x0, x21
0000000000259e14	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_4pairI5ccSetS3_EEEENS_19__map_value_compareIiS5_NS_4lessIiEELb1EEENS_9allocatorIS5_EEE7destroyEPNS_11__tree_nodeIS5_PvEE
0000000000259e18	ldur	x0, [x29, #-0xe0]
0000000000259e1c	cbz	x0, 0x259e28
0000000000259e20	stur	x0, [x29, #-0xd8]
0000000000259e24	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000259e28	sub	x0, x29, #0xb0
0000000000259e2c	bl	__ZN5ccSetD1Ev
0000000000259e30	add	sp, sp, #0x2e0
0000000000259e34	ldp	x29, x30, [sp, #0x50]
0000000000259e38	ldp	x20, x19, [sp, #0x40]
0000000000259e3c	ldp	x22, x21, [sp, #0x30]
0000000000259e40	ldp	x24, x23, [sp, #0x20]
0000000000259e44	ldp	x26, x25, [sp, #0x10]
0000000000259e48	ldp	x28, x27, [sp], #0x60
0000000000259e4c	ret
0000000000259e50	mov	x19, x0
0000000000259e54	add	x0, sp, #0x10
0000000000259e58	bl	__ZN12SNQueryMatchD2Ev
0000000000259e5c	b	0x259e6c
0000000000259e60	b	0x259e68
0000000000259e64	b	0x259e68
0000000000259e68	mov	x19, x0
0000000000259e6c	add	x0, sp, #0x198
0000000000259e70	bl	__ZN5ccSetD1Ev
0000000000259e74	b	0x259e90
0000000000259e78	b	0x259e8c
0000000000259e7c	b	0x259e8c
0000000000259e80	mov	x19, x0
0000000000259e84	b	0x259e98
0000000000259e88	b	0x259e8c
0000000000259e8c	mov	x19, x0
0000000000259e90	add	x0, sp, #0x1f8
0000000000259e94	bl	__ZN5ccSetD1Ev
0000000000259e98	sub	x0, x29, #0xe0
0000000000259e9c	bl	__ZN10AbasHitMap3MapD1Ev
0000000000259ea0	sub	x0, x29, #0xb0
0000000000259ea4	bl	__ZN5ccSetD1Ev
0000000000259ea8	mov	x0, x19
0000000000259eac	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `SNNamedObjectFinder::GetChainLowAtomLocants(SNParentHydride&, SNParentHydride&, std::__1::map<int, int, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, int>>>&, std::__1::map<int, int, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, int>>>&, std::__1::vector<SNHydrideNumberingChoice, std::__1::allocator<SNHydrideNumberingChoice>>&) const`

- **符号原名**：`__ZNK19SNNamedObjectFinder22GetChainLowAtomLocantsER15SNParentHydrideS1_RNSt3__13mapIiiNS2_4lessIiEENS2_9allocatorINS2_4pairIKiiEEEEEESC_RNS2_6vectorI24SNHydrideNumberingChoiceNS6_ISE_EEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：174 行

```asm
00000000002427d8	sub	sp, sp, #0xe0
00000000002427dc	stp	x26, x25, [sp, #0x90]
00000000002427e0	stp	x24, x23, [sp, #0xa0]
00000000002427e4	stp	x22, x21, [sp, #0xb0]
00000000002427e8	stp	x20, x19, [sp, #0xc0]
00000000002427ec	stp	x29, x30, [sp, #0xd0]
00000000002427f0	add	x29, sp, #0xd0
00000000002427f4	mov	x19, x5
00000000002427f8	mov	x22, x4
00000000002427fc	mov	x23, x3
0000000000242800	mov	x20, x2
0000000000242804	mov	x21, x1
0000000000242808	mov	x0, x1
000000000024280c	mov	x1, x3
0000000000242810	mov	w2, #0x0
0000000000242814	bl	__ZNK15SNParentHydride21FindLowestAtomLocantsERKNSt3__13mapIiiNS0_4lessIiEENS0_9allocatorINS0_4pairIKiiEEEEEEb
0000000000242818	mov	x0, x20
000000000024281c	mov	x1, x22
0000000000242820	mov	w2, #0x0
0000000000242824	bl	__ZNK15SNParentHydride21FindLowestAtomLocantsERKNSt3__13mapIiiNS0_4lessIiEENS0_9allocatorINS0_4pairIKiiEEEEEEb
0000000000242828	sub	x8, x29, #0x58
000000000024282c	stp	x8, x8, [x29, #-0x58]
0000000000242830	stur	xzr, [x29, #-0x48]
0000000000242834	ldr	x8, [x21]
0000000000242838	ldr	x8, [x8, #0x1c8]
000000000024283c	mov	x0, x21
0000000000242840	blr	x8
0000000000242844	ldr	x8, [x21, #0x30]
0000000000242848	cbz	x8, 0x2428dc
000000000024284c	ldr	x25, [x23], #0x8
0000000000242850	cmp	x25, x23
0000000000242854	b.eq	0x2428dc
0000000000242858	ldr	w8, [x25, #0x20]
000000000024285c	cmp	w8, #0x1
0000000000242860	b.lt	0x2428a4
0000000000242864	add	x24, x25, #0x1c
0000000000242868	add	w26, w8, #0x1
000000000024286c	ldr	x8, [x21]
0000000000242870	ldr	x9, [x8, #0x80]
0000000000242874	add	x8, sp, #0x20
0000000000242878	mov	x0, x21
000000000024287c	mov	x1, x24
0000000000242880	blr	x9
0000000000242884	sub	x0, x29, #0x58
0000000000242888	add	x1, sp, #0x20
000000000024288c	bl	__ZNSt3__14listI8SNLocantNS_9allocatorIS1_EEE9push_backEOS1_
0000000000242890	add	x0, sp, #0x20
0000000000242894	bl	__ZN8SNLocantD2Ev
0000000000242898	sub	w26, w26, #0x1
000000000024289c	cmp	w26, #0x1
00000000002428a0	b.gt	0x24286c
00000000002428a4	ldr	x9, [x25, #0x8]
00000000002428a8	cbz	x9, 0x2428bc
00000000002428ac	mov	x8, x9
00000000002428b0	ldr	x9, [x9]
00000000002428b4	cbnz	x9, 0x2428ac
00000000002428b8	b	0x2428d0
00000000002428bc	ldr	x8, [x25, #0x10]
00000000002428c0	ldr	x9, [x8]
00000000002428c4	cmp	x9, x25
00000000002428c8	mov	x25, x8
00000000002428cc	b.ne	0x2428bc
00000000002428d0	mov	x25, x8
00000000002428d4	cmp	x8, x23
00000000002428d8	b.ne	0x242858
00000000002428dc	add	x8, sp, #0x8
00000000002428e0	stp	x8, x8, [sp, #0x8]
00000000002428e4	str	xzr, [sp, #0x18]
00000000002428e8	ldr	x8, [x20]
00000000002428ec	ldr	x8, [x8, #0x1c8]
00000000002428f0	mov	x0, x20
00000000002428f4	blr	x8
00000000002428f8	ldr	x8, [x20, #0x30]
00000000002428fc	cbz	x8, 0x242990
0000000000242900	ldr	x24, [x22], #0x8
0000000000242904	cmp	x24, x22
0000000000242908	b.eq	0x242990
000000000024290c	ldr	w8, [x24, #0x20]
0000000000242910	cmp	w8, #0x1
0000000000242914	b.lt	0x242958
0000000000242918	add	x23, x24, #0x1c
000000000024291c	add	w25, w8, #0x1
0000000000242920	ldr	x8, [x20]
0000000000242924	ldr	x9, [x8, #0x80]
0000000000242928	add	x8, sp, #0x20
000000000024292c	mov	x0, x20
0000000000242930	mov	x1, x23
0000000000242934	blr	x9
0000000000242938	add	x0, sp, #0x8
000000000024293c	add	x1, sp, #0x20
0000000000242940	bl	__ZNSt3__14listI8SNLocantNS_9allocatorIS1_EEE9push_backEOS1_
0000000000242944	add	x0, sp, #0x20
0000000000242948	bl	__ZN8SNLocantD2Ev
000000000024294c	sub	w25, w25, #0x1
0000000000242950	cmp	w25, #0x1
0000000000242954	b.gt	0x242920
0000000000242958	ldr	x9, [x24, #0x8]
000000000024295c	cbz	x9, 0x242970
0000000000242960	mov	x8, x9
0000000000242964	ldr	x9, [x9]
0000000000242968	cbnz	x9, 0x242960
000000000024296c	b	0x242984
0000000000242970	ldr	x8, [x24, #0x10]
0000000000242974	ldr	x9, [x8]
0000000000242978	cmp	x9, x24
000000000024297c	mov	x24, x8
0000000000242980	b.ne	0x242970
0000000000242984	mov	x24, x8
0000000000242988	cmp	x8, x22
000000000024298c	b.ne	0x24290c
0000000000242990	ldp	x0, x2, [x29, #-0x50]
0000000000242994	sub	x1, x29, #0x58
0000000000242998	add	x3, sp, #0x20
000000000024299c	bl	__ZNSt3__14listI8SNLocantNS_9allocatorIS1_EEE6__sortINS_6__lessIvvEEEENS_15__list_iteratorIS1_PvEESA_SA_mRT_
00000000002429a0	ldp	x0, x2, [sp, #0x10]
00000000002429a4	add	x1, sp, #0x8
00000000002429a8	add	x3, sp, #0x20
00000000002429ac	bl	__ZNSt3__14listI8SNLocantNS_9allocatorIS1_EEE6__sortINS_6__lessIvvEEEENS_15__list_iteratorIS1_PvEESA_SA_mRT_
00000000002429b0	ldur	x0, [x29, #-0x50]
00000000002429b4	ldr	x2, [sp, #0x10]
00000000002429b8	sub	x1, x29, #0x58
00000000002429bc	add	x3, sp, #0x8
00000000002429c0	add	x4, sp, #0x20
00000000002429c4	bl	__ZNSt3__125__lexicographical_compareB8ue170006IRNS_6__lessIvvEENS_21__list_const_iteratorI8SNLocantPvEES7_EEbT0_S8_T1_S9_T_
00000000002429c8	tbz	w0, #0x0, 0x2429d4
00000000002429cc	mov	x20, x21
00000000002429d0	b	0x242a04
00000000002429d4	ldr	x0, [sp, #0x10]
00000000002429d8	ldur	x2, [x29, #-0x50]
00000000002429dc	add	x1, sp, #0x8
00000000002429e0	sub	x3, x29, #0x58
00000000002429e4	add	x4, sp, #0x20
00000000002429e8	bl	__ZNSt3__125__lexicographical_compareB8ue170006IRNS_6__lessIvvEENS_21__list_const_iteratorI8SNLocantPvEES7_EEbT0_S8_T1_S9_T_
00000000002429ec	tbnz	w0, #0x0, 0x242a04
00000000002429f0	mov	x0, x21
00000000002429f4	bl	__ZNK15SNParentHydride17GetNumberingOrderEv
00000000002429f8	mov	x1, x0
00000000002429fc	mov	x0, x19
0000000000242a00	bl	__ZNSt3__16vectorI24SNHydrideNumberingChoiceNS_9allocatorIS1_EEE9push_backB8ue170006ERKS1_
0000000000242a04	mov	x0, x20
0000000000242a08	bl	__ZNK15SNParentHydride17GetNumberingOrderEv
0000000000242a0c	mov	x1, x0
0000000000242a10	mov	x0, x19
0000000000242a14	bl	__ZNSt3__16vectorI24SNHydrideNumberingChoiceNS_9allocatorIS1_EEE9push_backB8ue170006ERKS1_
0000000000242a18	add	x0, sp, #0x8
0000000000242a1c	bl	__ZNSt3__110__list_impI8SNLocantNS_9allocatorIS1_EEE5clearEv
0000000000242a20	sub	x0, x29, #0x58
0000000000242a24	bl	__ZNSt3__110__list_impI8SNLocantNS_9allocatorIS1_EEE5clearEv
0000000000242a28	ldp	x29, x30, [sp, #0xd0]
0000000000242a2c	ldp	x20, x19, [sp, #0xc0]
0000000000242a30	ldp	x22, x21, [sp, #0xb0]
0000000000242a34	ldp	x24, x23, [sp, #0xa0]
0000000000242a38	ldp	x26, x25, [sp, #0x90]
0000000000242a3c	add	sp, sp, #0xe0
0000000000242a40	ret
0000000000242a44	b	0x242a7c
0000000000242a48	b	0x242a5c
0000000000242a4c	mov	x19, x0
0000000000242a50	add	x0, sp, #0x20
0000000000242a54	bl	__ZN8SNLocantD2Ev
0000000000242a58	b	0x242a60
0000000000242a5c	mov	x19, x0
0000000000242a60	add	x0, sp, #0x8
0000000000242a64	bl	__ZNSt3__110__list_impI8SNLocantNS_9allocatorIS1_EEE5clearEv
0000000000242a68	b	0x242a80
0000000000242a6c	mov	x19, x0
0000000000242a70	add	x0, sp, #0x20
0000000000242a74	bl	__ZN8SNLocantD2Ev
0000000000242a78	b	0x242a80
0000000000242a7c	mov	x19, x0
0000000000242a80	sub	x0, x29, #0x58
0000000000242a84	bl	__ZNSt3__110__list_impI8SNLocantNS_9allocatorIS1_EEE5clearEv
0000000000242a88	mov	x0, x19
0000000000242a8c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `SNNamedObjectFinder::SNNamedObjectFinder(SNNamedObject const*, bool)`

- **符号原名**：`__ZN19SNNamedObjectFinderC2EPK13SNNamedObjectb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：148 行

```asm
000000000025a2a8	sub	sp, sp, #0xb0
000000000025a2ac	stp	x28, x27, [sp, #0x50]
000000000025a2b0	stp	x26, x25, [sp, #0x60]
000000000025a2b4	stp	x24, x23, [sp, #0x70]
000000000025a2b8	stp	x22, x21, [sp, #0x80]
000000000025a2bc	stp	x20, x19, [sp, #0x90]
000000000025a2c0	stp	x29, x30, [sp, #0xa0]
000000000025a2c4	add	x29, sp, #0xa0
000000000025a2c8	mov	x27, x1
000000000025a2cc	mov	x24, x0
000000000025a2d0	adrp	x8, 1896 ; 0x9c2000
000000000025a2d4	add	x8, x8, #0xe60
000000000025a2d8	str	x8, [x0]
000000000025a2dc	strb	w2, [x0, #0x8]
000000000025a2e0	mov	x22, x0
000000000025a2e4	str	xzr, [x22, #0x18]!
000000000025a2e8	mov	x8, x0
000000000025a2ec	str	x22, [x8, #0x10]!
000000000025a2f0	str	x8, [sp, #0x48]
000000000025a2f4	add	x8, x0, #0x28
000000000025a2f8	stp	xzr, x8, [x0, #0x20]
000000000025a2fc	str	x8, [sp, #0x40]
000000000025a300	stp	x8, xzr, [x0, #0x30]
000000000025a304	add	x19, x0, #0x40
000000000025a308	mov	x0, x19
000000000025a30c	mov	w1, #-0x1
000000000025a310	bl	__ZN5ccSetC1Ei
000000000025a314	add	x20, x24, #0x98
000000000025a318	mov	x0, x20
000000000025a31c	mov	w1, #-0x1
000000000025a320	str	x19, [sp, #0x38]
000000000025a324	bl	__ZN5ccSetC1Ei
000000000025a328	add	x21, x24, #0xf0
000000000025a32c	mov	x0, x21
000000000025a330	mov	w1, #-0x1
000000000025a334	str	x20, [sp, #0x30]
000000000025a338	bl	__ZN5ccSetC1Ei
000000000025a33c	add	x23, x24, #0x148
000000000025a340	mov	x0, x23
000000000025a344	mov	w1, #-0x1
000000000025a348	str	x21, [sp, #0x28]
000000000025a34c	bl	__ZN5ccSetC1Ei
000000000025a350	add	x26, x24, #0x1a0
000000000025a354	mov	x0, x26
000000000025a358	mov	w1, #-0x1
000000000025a35c	str	x23, [sp, #0x20]
000000000025a360	bl	__ZN5ccSetC1Ei
000000000025a364	add	x28, x24, #0x1f8
000000000025a368	mov	x0, x28
000000000025a36c	mov	w1, #-0x1
000000000025a370	bl	__ZN5ccSetC1Ei
000000000025a374	add	x9, x24, #0x250
000000000025a378	str	xzr, [x24, #0x260]
000000000025a37c	add	x25, x24, #0x258
000000000025a380	str	xzr, [x24, #0x258]
000000000025a384	str	x25, [x24, #0x250]
000000000025a388	add	x8, x24, #0x268
000000000025a38c	stp	x8, x9, [sp, #0x10]
000000000025a390	add	x21, x24, #0x270
000000000025a394	str	xzr, [x24, #0x278]
000000000025a398	str	xzr, [x24, #0x270]
000000000025a39c	str	x21, [x24, #0x268]
000000000025a3a0	add	x9, x24, #0x280
000000000025a3a4	add	x19, x24, #0x288
000000000025a3a8	str	xzr, [x24, #0x290]
000000000025a3ac	str	xzr, [x24, #0x288]
000000000025a3b0	str	x19, [x24, #0x280]
000000000025a3b4	add	x8, x24, #0x298
000000000025a3b8	stp	x8, x9, [sp]
000000000025a3bc	add	x20, x24, #0x2a0
000000000025a3c0	str	xzr, [x24, #0x2a8]
000000000025a3c4	str	xzr, [x24, #0x2a0]
000000000025a3c8	str	x20, [x24, #0x298]
000000000025a3cc	strb	wzr, [x24, #0x2b0]
000000000025a3d0	str	xzr, [x24, #0x2b8]
000000000025a3d4	str	x27, [x24, #0x2c0]
000000000025a3d8	add	x27, x24, #0x2c8
000000000025a3dc	add	x23, x24, #0x2d0
000000000025a3e0	str	xzr, [x24, #0x2d8]
000000000025a3e4	str	xzr, [x24, #0x2d0]
000000000025a3e8	str	x23, [x24, #0x2c8]
000000000025a3ec	mov	x0, x28
000000000025a3f0	bl	__ZN5ccSet5clearEv
000000000025a3f4	mov	x0, x26
000000000025a3f8	bl	__ZN5ccSet5clearEv
000000000025a3fc	ldr	x1, [x24, #0x18]
000000000025a400	ldr	x0, [sp, #0x48]
000000000025a404	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000025a408	stp	xzr, xzr, [x24, #0x18]
000000000025a40c	str	x22, [x24, #0x10]
000000000025a410	ldr	x0, [sp, #0x40]
000000000025a414	bl	__ZNSt3__110__list_impIP15SNParentHydrideNS_9allocatorIS2_EEE5clearEv
000000000025a418	mov	x0, x24
000000000025a41c	ldp	x29, x30, [sp, #0xa0]
000000000025a420	ldp	x20, x19, [sp, #0x90]
000000000025a424	ldp	x22, x21, [sp, #0x80]
000000000025a428	ldp	x24, x23, [sp, #0x70]
000000000025a42c	ldp	x26, x25, [sp, #0x60]
000000000025a430	ldp	x28, x27, [sp, #0x50]
000000000025a434	add	sp, sp, #0xb0
000000000025a438	ret
000000000025a43c	mov	x24, x0
000000000025a440	b	0x25a4b4
000000000025a444	mov	x24, x0
000000000025a448	b	0x25a4bc
000000000025a44c	mov	x24, x0
000000000025a450	b	0x25a4c4
000000000025a454	mov	x24, x0
000000000025a458	b	0x25a4cc
000000000025a45c	mov	x24, x0
000000000025a460	b	0x25a4d4
000000000025a464	mov	x24, x0
000000000025a468	b	0x25a4dc
000000000025a46c	mov	x24, x0
000000000025a470	ldr	x1, [x23]
000000000025a474	mov	x0, x27
000000000025a478	bl	__ZNSt3__16__treeINS_4pairIiiEENS_4lessIS2_EENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000025a47c	ldr	x1, [x20]
000000000025a480	ldr	x0, [sp]
000000000025a484	bl	__ZNSt3__16__treeINS_12__value_typeI17molecularBaseTypeNS_6vectorI12SNQueryMatchNS_9allocatorIS4_EEEEEENS_19__map_value_compareIS2_S8_NS_4lessIS2_EELb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
000000000025a488	ldr	x1, [x19]
000000000025a48c	ldr	x0, [sp, #0x8]
000000000025a490	bl	__ZNSt3__16__treeINS_12__value_typeIP15SNParentHydrideNS_6vectorINS_3mapINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IP24SNNamedObjectSubstituentNS9_ISD_EEEENS_4lessISB_EENS9_INS_4pairIKSB_SF_EEEEEENS9_ISM_EEEEEENS_19__map_value_compareIS3_SP_NSG_IS3_EELb1EEENS9_ISP_EEE7destroyEPNS_11__tree_nodeISP_PvEE
000000000025a494	ldr	x1, [x21]
000000000025a498	ldr	x0, [sp, #0x10]
000000000025a49c	bl	__ZNSt3__16__treeINS_12__value_typeIP15SNParentHydrideNS_6vectorINS_3mapINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IP24SNNamedObjectSubstituentNS9_ISD_EEEENS_4lessISB_EENS9_INS_4pairIKSB_SF_EEEEEENS9_ISM_EEEEEENS_19__map_value_compareIS3_SP_NSG_IS3_EELb1EEENS9_ISP_EEE7destroyEPNS_11__tree_nodeISP_PvEE
000000000025a4a0	ldr	x1, [x25]
000000000025a4a4	ldr	x0, [sp, #0x18]
000000000025a4a8	bl	__ZNSt3__16__treeINS_12__value_typeIP15SNParentHydrideNS_6vectorINS_3mapINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IP24SNNamedObjectSubstituentNS9_ISD_EEEENS_4lessISB_EENS9_INS_4pairIKSB_SF_EEEEEENS9_ISM_EEEEEENS_19__map_value_compareIS3_SP_NSG_IS3_EELb1EEENS9_ISP_EEE7destroyEPNS_11__tree_nodeISP_PvEE
000000000025a4ac	mov	x0, x28
000000000025a4b0	bl	__ZN5ccSetD1Ev
000000000025a4b4	mov	x0, x26
000000000025a4b8	bl	__ZN5ccSetD1Ev
000000000025a4bc	ldr	x0, [sp, #0x20]
000000000025a4c0	bl	__ZN5ccSetD1Ev
000000000025a4c4	ldr	x0, [sp, #0x28]
000000000025a4c8	bl	__ZN5ccSetD1Ev
000000000025a4cc	ldr	x0, [sp, #0x30]
000000000025a4d0	bl	__ZN5ccSetD1Ev
000000000025a4d4	ldr	x0, [sp, #0x38]
000000000025a4d8	bl	__ZN5ccSetD1Ev
000000000025a4dc	ldr	x0, [sp, #0x40]
000000000025a4e0	bl	__ZNSt3__110__list_impIP15SNParentHydrideNS_9allocatorIS2_EEE5clearEv
000000000025a4e4	ldr	x1, [x22]
000000000025a4e8	ldr	x0, [sp, #0x48]
000000000025a4ec	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000025a4f0	mov	x0, x24
000000000025a4f4	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `SNNamedObjectFinder::GetChainLowBondLocants(SNParentHydride&, SNParentHydride&, ccSet const&, ccSet const&, std::__1::vector<SNHydrideNumberingChoice, std::__1::allocator<SNHydrideNumberingChoice>>&) const`

- **符号原名**：`__ZNK19SNNamedObjectFinder22GetChainLowBondLocantsER15SNParentHydrideS1_RK5ccSetS4_RNSt3__16vectorI24SNHydrideNumberingChoiceNS5_9allocatorIS7_EEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：142 行

```asm
0000000000259fe0	sub	sp, sp, #0xd0
0000000000259fe4	stp	x24, x23, [sp, #0x90]
0000000000259fe8	stp	x22, x21, [sp, #0xa0]
0000000000259fec	stp	x20, x19, [sp, #0xb0]
0000000000259ff0	stp	x29, x30, [sp, #0xc0]
0000000000259ff4	add	x29, sp, #0xc0
0000000000259ff8	mov	x19, x5
0000000000259ffc	mov	x22, x4
000000000025a000	mov	x23, x3
000000000025a004	mov	x20, x2
000000000025a008	mov	x21, x1
000000000025a00c	mov	x0, x1
000000000025a010	mov	x1, x3
000000000025a014	bl	__ZN15SNParentHydride21FindLowestBondLocantsERK5ccSet
000000000025a018	mov	x0, x20
000000000025a01c	mov	x1, x22
000000000025a020	bl	__ZN15SNParentHydride21FindLowestBondLocantsERK5ccSet
000000000025a024	sub	x8, x29, #0x50
000000000025a028	stp	x8, x8, [x29, #-0x50]
000000000025a02c	stur	xzr, [x29, #-0x40]
000000000025a030	ldr	x8, [x21]
000000000025a034	ldr	x8, [x8, #0x1c8]
000000000025a038	mov	x0, x21
000000000025a03c	blr	x8
000000000025a040	ldr	x8, [x21, #0x30]
000000000025a044	cbz	x8, 0x25a09c
000000000025a048	mov	x0, x23
000000000025a04c	mov	w1, #-0x1
000000000025a050	bl	__ZNK5ccSet7NextMemEi
000000000025a054	stur	w0, [x29, #-0x34]
000000000025a058	cmn	w0, #0x1
000000000025a05c	b.eq	0x25a09c
000000000025a060	ldr	x8, [x21]
000000000025a064	ldr	x9, [x8, #0x88]
000000000025a068	add	x8, sp, #0x18
000000000025a06c	sub	x1, x29, #0x34
000000000025a070	mov	x0, x21
000000000025a074	blr	x9
000000000025a078	sub	x0, x29, #0x50
000000000025a07c	add	x1, sp, #0x18
000000000025a080	bl	__ZNSt3__14listI8SNLocantNS_9allocatorIS1_EEE9push_backEOS1_
000000000025a084	add	x0, sp, #0x18
000000000025a088	bl	__ZN8SNLocantD2Ev
000000000025a08c	ldur	w1, [x29, #-0x34]
000000000025a090	mov	x0, x23
000000000025a094	bl	__ZNK5ccSet7NextMemEi
000000000025a098	b	0x25a054
000000000025a09c	mov	x8, sp
000000000025a0a0	stp	x8, x8, [sp]
000000000025a0a4	str	xzr, [sp, #0x10]
000000000025a0a8	ldr	x8, [x20]
000000000025a0ac	ldr	x8, [x8, #0x1c8]
000000000025a0b0	mov	x0, x20
000000000025a0b4	blr	x8
000000000025a0b8	ldr	x8, [x20, #0x30]
000000000025a0bc	cbz	x8, 0x25a114
000000000025a0c0	mov	x0, x22
000000000025a0c4	mov	w1, #-0x1
000000000025a0c8	bl	__ZNK5ccSet7NextMemEi
000000000025a0cc	stur	w0, [x29, #-0x34]
000000000025a0d0	cmn	w0, #0x1
000000000025a0d4	b.eq	0x25a114
000000000025a0d8	ldr	x8, [x20]
000000000025a0dc	ldr	x9, [x8, #0x88]
000000000025a0e0	add	x8, sp, #0x18
000000000025a0e4	sub	x1, x29, #0x34
000000000025a0e8	mov	x0, x20
000000000025a0ec	blr	x9
000000000025a0f0	sub	x0, x29, #0x50
000000000025a0f4	add	x1, sp, #0x18
000000000025a0f8	bl	__ZNSt3__14listI8SNLocantNS_9allocatorIS1_EEE9push_backEOS1_
000000000025a0fc	add	x0, sp, #0x18
000000000025a100	bl	__ZN8SNLocantD2Ev
000000000025a104	ldur	w1, [x29, #-0x34]
000000000025a108	mov	x0, x22
000000000025a10c	bl	__ZNK5ccSet7NextMemEi
000000000025a110	b	0x25a0cc
000000000025a114	ldp	x0, x2, [x29, #-0x48]
000000000025a118	sub	x1, x29, #0x50
000000000025a11c	add	x3, sp, #0x18
000000000025a120	bl	__ZNSt3__14listI8SNLocantNS_9allocatorIS1_EEE6__sortINS_6__lessIvvEEEENS_15__list_iteratorIS1_PvEESA_SA_mRT_
000000000025a124	ldp	x0, x2, [sp, #0x8]
000000000025a128	mov	x1, sp
000000000025a12c	add	x3, sp, #0x18
000000000025a130	bl	__ZNSt3__14listI8SNLocantNS_9allocatorIS1_EEE6__sortINS_6__lessIvvEEEENS_15__list_iteratorIS1_PvEESA_SA_mRT_
000000000025a134	ldur	x0, [x29, #-0x48]
000000000025a138	ldr	x2, [sp, #0x8]
000000000025a13c	sub	x1, x29, #0x50
000000000025a140	mov	x3, sp
000000000025a144	add	x4, sp, #0x18
000000000025a148	bl	__ZNSt3__125__lexicographical_compareB8ue170006IRNS_6__lessIvvEENS_21__list_const_iteratorI8SNLocantPvEES7_EEbT0_S8_T1_S9_T_
000000000025a14c	cbz	w0, 0x25a158
000000000025a150	mov	x20, x21
000000000025a154	b	0x25a188
000000000025a158	ldr	x0, [sp, #0x8]
000000000025a15c	ldur	x2, [x29, #-0x48]
000000000025a160	mov	x1, sp
000000000025a164	sub	x3, x29, #0x50
000000000025a168	add	x4, sp, #0x18
000000000025a16c	bl	__ZNSt3__125__lexicographical_compareB8ue170006IRNS_6__lessIvvEENS_21__list_const_iteratorI8SNLocantPvEES7_EEbT0_S8_T1_S9_T_
000000000025a170	tbnz	w0, #0x0, 0x25a188
000000000025a174	mov	x0, x21
000000000025a178	bl	__ZNK15SNParentHydride17GetNumberingOrderEv
000000000025a17c	mov	x1, x0
000000000025a180	mov	x0, x19
000000000025a184	bl	__ZNSt3__16vectorI24SNHydrideNumberingChoiceNS_9allocatorIS1_EEE9push_backB8ue170006ERKS1_
000000000025a188	mov	x0, x20
000000000025a18c	bl	__ZNK15SNParentHydride17GetNumberingOrderEv
000000000025a190	mov	x1, x0
000000000025a194	mov	x0, x19
000000000025a198	bl	__ZNSt3__16vectorI24SNHydrideNumberingChoiceNS_9allocatorIS1_EEE9push_backB8ue170006ERKS1_
000000000025a19c	mov	x0, sp
000000000025a1a0	bl	__ZNSt3__110__list_impI8SNLocantNS_9allocatorIS1_EEE5clearEv
000000000025a1a4	sub	x0, x29, #0x50
000000000025a1a8	bl	__ZNSt3__110__list_impI8SNLocantNS_9allocatorIS1_EEE5clearEv
000000000025a1ac	ldp	x29, x30, [sp, #0xc0]
000000000025a1b0	ldp	x20, x19, [sp, #0xb0]
000000000025a1b4	ldp	x22, x21, [sp, #0xa0]
000000000025a1b8	ldp	x24, x23, [sp, #0x90]
000000000025a1bc	add	sp, sp, #0xd0
000000000025a1c0	ret
000000000025a1c4	b	0x25a204
000000000025a1c8	b	0x25a1e0
000000000025a1cc	b	0x25a1e0
000000000025a1d0	mov	x19, x0
000000000025a1d4	add	x0, sp, #0x18
000000000025a1d8	bl	__ZN8SNLocantD2Ev
000000000025a1dc	b	0x25a1e4
000000000025a1e0	mov	x19, x0
000000000025a1e4	mov	x0, sp
000000000025a1e8	bl	__ZNSt3__110__list_impI8SNLocantNS_9allocatorIS1_EEE5clearEv
000000000025a1ec	b	0x25a208
000000000025a1f0	b	0x25a204
000000000025a1f4	mov	x19, x0
000000000025a1f8	add	x0, sp, #0x18
000000000025a1fc	bl	__ZN8SNLocantD2Ev
000000000025a200	b	0x25a208
000000000025a204	mov	x19, x0
000000000025a208	sub	x0, x29, #0x50
000000000025a20c	bl	__ZNSt3__110__list_impI8SNLocantNS_9allocatorIS1_EEE5clearEv
000000000025a210	mov	x0, x19
000000000025a214	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `SNNamedObjectFinder::GetAtomicTopology()`

- **符号原名**：`__ZN19SNNamedObjectFinder17GetAtomicTopologyEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：125 行

```asm
0000000000235bac	sub	sp, sp, #0x120
0000000000235bb0	stp	x26, x25, [sp, #0xd0]
0000000000235bb4	stp	x24, x23, [sp, #0xe0]
0000000000235bb8	stp	x22, x21, [sp, #0xf0]
0000000000235bbc	stp	x20, x19, [sp, #0x100]
0000000000235bc0	stp	x29, x30, [sp, #0x110]
0000000000235bc4	add	x29, sp, #0x110
0000000000235bc8	mov	x21, x0
0000000000235bcc	ldr	x0, [x0, #0x2c0]
0000000000235bd0	ldr	x8, [x0]
0000000000235bd4	ldr	x8, [x8, #0x20]
0000000000235bd8	blr	x8
0000000000235bdc	mov	x19, x0
0000000000235be0	bl	__ZNK10ccMolecule14GetValenceInfoEv
0000000000235be4	bl	__ZNK5ccVal24FeaturelessHydrogenAtomsEv
0000000000235be8	mov	x20, x0
0000000000235bec	ldr	x8, [x19]
0000000000235bf0	ldr	x8, [x8, #0x130]
0000000000235bf4	mov	x0, x19
0000000000235bf8	blr	x8
0000000000235bfc	subs	w1, w0, #0x1
0000000000235c00	stur	w1, [x29, #-0x54]
0000000000235c04	b.lt	0x235d60
0000000000235c08	add	x21, x21, #0x10
0000000000235c0c	sub	x24, x29, #0x54
0000000000235c10	adrp	x22, 1903 ; 0x9a4000
0000000000235c14	ldr	x22, [x22, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000235c18	adrp	x23, 1768 ; 0x91d000
0000000000235c1c	add	x23, x23, #0xb09 ; literal pool for: "Found an endpoint at atom number %d\n"
0000000000235c20	mov	x0, x20
0000000000235c24	bl	__ZNK5ccSet5IsMemEi
0000000000235c28	tbnz	w0, #0x0, 0x235ce8
0000000000235c2c	add	x8, sp, #0x60
0000000000235c30	sub	x1, x29, #0x54
0000000000235c34	mov	x0, x19
0000000000235c38	bl	__Z10ccAlpha_ABRK10ccMoleculeRKi
0000000000235c3c	add	x8, sp, #0x8
0000000000235c40	sub	x1, x29, #0x54
0000000000235c44	mov	x0, x19
0000000000235c48	bl	__Z10ccAlpha_AARK10ccMoleculeRKi
0000000000235c4c	ldr	w0, [sp, #0xb4]
0000000000235c50	tbz	w0, #0x1f, 0x235c60
0000000000235c54	add	x0, sp, #0x60
0000000000235c58	bl	__ZNK5ccSet14CountTotalBitsEv
0000000000235c5c	str	w0, [sp, #0xb4]
0000000000235c60	cmp	w0, #0x1
0000000000235c64	b.eq	0x235ca0
0000000000235c68	tbnz	w0, #0x1f, 0x235c74
0000000000235c6c	cbnz	w0, 0x235c84
0000000000235c70	b	0x235ca0
0000000000235c74	add	x0, sp, #0x60
0000000000235c78	bl	__ZNK5ccSet14CountTotalBitsEv
0000000000235c7c	str	w0, [sp, #0xb4]
0000000000235c80	cbz	w0, 0x235ca0
0000000000235c84	ldur	w1, [x29, #-0x54]
0000000000235c88	ldr	x8, [x19]
0000000000235c8c	ldr	x8, [x8, #0x198]
0000000000235c90	mov	x0, x19
0000000000235c94	blr	x8
0000000000235c98	ldr	w8, [x0, #0x34]
0000000000235c9c	cbz	w8, 0x235d00
0000000000235ca0	bl	__Z25StructureToName_GetConfigv
0000000000235ca4	ldur	w8, [x29, #-0x54]
0000000000235ca8	str	x8, [sp]
0000000000235cac	mov	x1, x23
0000000000235cb0	bl	__Z10DebugPrintPK8SNConfigPKcz
0000000000235cb4	ldur	w25, [x29, #-0x54]
0000000000235cb8	stur	x24, [x29, #-0x48]
0000000000235cbc	sub	x1, x29, #0x54
0000000000235cc0	sub	x3, x29, #0x48
0000000000235cc4	sub	x4, x29, #0x50
0000000000235cc8	mov	x0, x21
0000000000235ccc	mov	x2, x22
0000000000235cd0	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
0000000000235cd4	str	w25, [x0, #0x20]
0000000000235cd8	add	x0, sp, #0x8
0000000000235cdc	bl	__ZN5ccSetD1Ev
0000000000235ce0	add	x0, sp, #0x60
0000000000235ce4	bl	__ZN5ccSetD1Ev
0000000000235ce8	ldur	w8, [x29, #-0x54]
0000000000235cec	sub	w1, w8, #0x1
0000000000235cf0	stur	w1, [x29, #-0x54]
0000000000235cf4	cmp	w8, #0x0
0000000000235cf8	b.gt	0x235c20
0000000000235cfc	b	0x235d60
0000000000235d00	add	x0, sp, #0x8
0000000000235d04	mov	x1, x20
0000000000235d08	bl	__ZN5ccSetmIERKS_
0000000000235d0c	ldr	w0, [sp, #0x5c]
0000000000235d10	tbz	w0, #0x1f, 0x235d20
0000000000235d14	add	x0, sp, #0x8
0000000000235d18	bl	__ZNK5ccSet14CountTotalBitsEv
0000000000235d1c	str	w0, [sp, #0x5c]
0000000000235d20	cmp	w0, #0x1
0000000000235d24	b.ne	0x235cd8
0000000000235d28	bl	__Z25StructureToName_GetConfigv
0000000000235d2c	ldur	w8, [x29, #-0x54]
0000000000235d30	str	x8, [sp]
0000000000235d34	mov	x1, x23
0000000000235d38	bl	__Z10DebugPrintPK8SNConfigPKcz
0000000000235d3c	ldur	w25, [x29, #-0x54]
0000000000235d40	stur	x24, [x29, #-0x48]
0000000000235d44	sub	x1, x29, #0x54
0000000000235d48	sub	x3, x29, #0x48
0000000000235d4c	sub	x4, x29, #0x50
0000000000235d50	mov	x0, x21
0000000000235d54	mov	x2, x22
0000000000235d58	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
0000000000235d5c	b	0x235cd4
0000000000235d60	ldp	x29, x30, [sp, #0x110]
0000000000235d64	ldp	x20, x19, [sp, #0x100]
0000000000235d68	ldp	x22, x21, [sp, #0xf0]
0000000000235d6c	ldp	x24, x23, [sp, #0xe0]
0000000000235d70	ldp	x26, x25, [sp, #0xd0]
0000000000235d74	add	sp, sp, #0x120
0000000000235d78	ret
0000000000235d7c	mov	x19, x0
0000000000235d80	b	0x235d90
0000000000235d84	mov	x19, x0
0000000000235d88	add	x0, sp, #0x8
0000000000235d8c	bl	__ZN5ccSetD1Ev
0000000000235d90	add	x0, sp, #0x60
0000000000235d94	bl	__ZN5ccSetD1Ev
0000000000235d98	mov	x0, x19
0000000000235d9c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `SNNamedObjectFinder::MinimizeIndicatedHydrogenLocants(std::__1::list<SNParentHydride*, std::__1::allocator<SNParentHydride*>>*)`

- **符号原名**：`__ZN19SNNamedObjectFinder32MinimizeIndicatedHydrogenLocantsEPNSt3__14listIP15SNParentHydrideNS0_9allocatorIS3_EEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：113 行

```asm
0000000000243524	sub	sp, sp, #0x90
0000000000243528	stp	x26, x25, [sp, #0x40]
000000000024352c	stp	x24, x23, [sp, #0x50]
0000000000243530	stp	x22, x21, [sp, #0x60]
0000000000243534	stp	x20, x19, [sp, #0x70]
0000000000243538	stp	x29, x30, [sp, #0x80]
000000000024353c	add	x29, sp, #0x80
0000000000243540	ldr	x8, [x1, #0x10]
0000000000243544	cbz	x8, 0x24369c
0000000000243548	mov	x19, x1
000000000024354c	mov	x20, x0
0000000000243550	add	x8, sp, #0x20
0000000000243554	stp	x8, x8, [sp, #0x20]
0000000000243558	str	xzr, [sp, #0x30]
000000000024355c	ldr	x0, [x0, #0x2c0]
0000000000243560	ldr	x8, [x0]
0000000000243564	ldr	x8, [x8, #0x20]
0000000000243568	blr	x8
000000000024356c	mov	x21, x19
0000000000243570	ldr	x8, [x21, #0x8]!
0000000000243574	ldr	x0, [x8, #0x10]
0000000000243578	ldr	x8, [x0]
000000000024357c	ldr	x8, [x8, #0x98]
0000000000243580	add	x1, sp, #0x20
0000000000243584	blr	x8
0000000000243588	ldr	x24, [x19, #0x8]
000000000024358c	cmp	x24, x19
0000000000243590	b.eq	0x243694
0000000000243594	add	x22, sp, #0x8
0000000000243598	add	x23, sp, #0x20
000000000024359c	ldr	x8, [x21]
00000000002435a0	cmp	x24, x8
00000000002435a4	b.eq	0x24365c
00000000002435a8	stp	x22, x22, [sp, #0x8]
00000000002435ac	str	xzr, [sp, #0x18]
00000000002435b0	ldr	x0, [x24, #0x10]
00000000002435b4	ldr	x8, [x0]
00000000002435b8	ldr	x8, [x8, #0x98]
00000000002435bc	add	x1, sp, #0x8
00000000002435c0	blr	x8
00000000002435c4	ldr	x8, [sp, #0x30]
00000000002435c8	ldr	x9, [sp, #0x18]
00000000002435cc	cmp	x8, x9
00000000002435d0	b.ne	0x24360c
00000000002435d4	ldr	x25, [sp, #0x28]
00000000002435d8	cmp	x25, x23
00000000002435dc	b.eq	0x243604
00000000002435e0	add	x26, sp, #0x8
00000000002435e4	ldr	x26, [x26, #0x8]
00000000002435e8	add	x0, x25, #0x10
00000000002435ec	add	x1, x26, #0x10
00000000002435f0	bl	__ZNK8SNLocanteqERKS_
00000000002435f4	cbz	w0, 0x24360c
00000000002435f8	ldr	x25, [x25, #0x8]
00000000002435fc	cmp	x25, x23
0000000000243600	b.ne	0x2435e4
0000000000243604	add	x8, x24, #0x8
0000000000243608	b	0x243680
000000000024360c	ldr	x0, [sp, #0x10]
0000000000243610	ldr	x2, [sp, #0x28]
0000000000243614	add	x1, sp, #0x8
0000000000243618	add	x3, sp, #0x20
000000000024361c	add	x4, sp, #0x38
0000000000243620	bl	__ZNSt3__125__lexicographical_compareB8ue170006IRNS_6__lessIvvEENS_21__list_const_iteratorI8SNLocantPvEES7_EEbT0_S8_T1_S9_T_
0000000000243624	cbz	w0, 0x243664
0000000000243628	ldr	x1, [sp, #0x10]
000000000024362c	add	x0, sp, #0x20
0000000000243630	add	x2, sp, #0x8
0000000000243634	bl	__ZNSt3__14listI8SNLocantNS_9allocatorIS1_EEE22__assign_with_sentinelB8ue170006INS_21__list_const_iteratorIS1_PvEES8_EEvT_T0_
0000000000243638	ldr	x8, [x21]
000000000024363c	ldr	x1, [x8, #0x10]
0000000000243640	ldr	x8, [x24, #0x10]
0000000000243644	cmp	x1, x8
0000000000243648	b.eq	0x24367c
000000000024364c	mov	x0, x20
0000000000243650	mov	x2, x19
0000000000243654	bl	__ZN19SNNamedObjectFinder23RemoveFromConsiderationEP15SNParentHydridePNSt3__14listIS1_NS2_9allocatorIS1_EEEE
0000000000243658	b	0x243638
000000000024365c	ldr	x24, [x24, #0x8]
0000000000243660	b	0x24368c
0000000000243664	ldr	x1, [x24, #0x10]
0000000000243668	mov	x0, x20
000000000024366c	mov	x2, x19
0000000000243670	bl	__ZN19SNNamedObjectFinder23RemoveFromConsiderationEP15SNParentHydridePNSt3__14listIS1_NS2_9allocatorIS1_EEEE
0000000000243674	mov	x8, x21
0000000000243678	b	0x243680
000000000024367c	mov	x8, x21
0000000000243680	ldr	x24, [x8]
0000000000243684	add	x0, sp, #0x8
0000000000243688	bl	__ZNSt3__110__list_impI8SNLocantNS_9allocatorIS1_EEE5clearEv
000000000024368c	cmp	x24, x19
0000000000243690	b.ne	0x24359c
0000000000243694	add	x0, sp, #0x20
0000000000243698	bl	__ZNSt3__110__list_impI8SNLocantNS_9allocatorIS1_EEE5clearEv
000000000024369c	ldp	x29, x30, [sp, #0x80]
00000000002436a0	ldp	x20, x19, [sp, #0x70]
00000000002436a4	ldp	x22, x21, [sp, #0x60]
00000000002436a8	ldp	x24, x23, [sp, #0x50]
00000000002436ac	ldp	x26, x25, [sp, #0x40]
00000000002436b0	add	sp, sp, #0x90
00000000002436b4	ret
00000000002436b8	b	0x2436bc
00000000002436bc	mov	x19, x0
00000000002436c0	b	0x2436d8
00000000002436c4	b	0x2436cc
00000000002436c8	b	0x2436cc
00000000002436cc	mov	x19, x0
00000000002436d0	add	x0, sp, #0x8
00000000002436d4	bl	__ZNSt3__110__list_impI8SNLocantNS_9allocatorIS1_EEE5clearEv
00000000002436d8	add	x0, sp, #0x20
00000000002436dc	bl	__ZNSt3__110__list_impI8SNLocantNS_9allocatorIS1_EEE5clearEv
00000000002436e0	mov	x0, x19
00000000002436e4	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

