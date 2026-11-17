# 类反汇编规范：`SNParentHydride`

- **所属子系统**：`05_core_chemistry_algorithms`
- **二进制来源**：`CoreChemistry`
- **方法总数**：103

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `SNParentHydride::IsTypeDetectedRight()` | 2 | Trivial/Inline |
| `SNParentHydride::GetInteriorAtoms() const` | 2 | Trivial/Inline |
| `SNParentHydride::StereoHandled()` | 3 | Trivial/Inline |
| `SNParentHydride::GetName(bool&, bool&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&)` | 2 | Trivial/Inline |
| `SNParentHydride::GetPotentialStereoAtoms() const` | 2 | Trivial/Inline |
| `SNParentHydride::GetPotentialStereoBonds() const` | 2 | Trivial/Inline |
| `SNParentHydride::GetUnsaturatedBonds() const` | 12 | Medium |
| `SNParentHydride::GetDehydroPrefix() const` | 4 | Trivial/Inline |
| `SNParentHydride::GetStereoAtoms() const` | 2 | Trivial/Inline |
| `SNParentHydride::GetStereoBonds() const` | 2 | Trivial/Inline |
| `SNParentHydride::GetBridgeAtoms() const` | 2 | Trivial/Inline |
| `SNParentHydride::GetChainBridgeAtoms() const` | 2 | Trivial/Inline |
| `SNParentHydride::GetBridgeheadAtoms() const` | 2 | Trivial/Inline |
| `SNParentHydride::GetFusionAtoms() const` | 2 | Trivial/Inline |
| `SNParentHydride::GetChainBridgeAtoms(SNHydrideNumberingChoice const*) const` | 12 | Medium |
| `SNParentHydride::GetBridgeheadAtoms(SNHydrideNumberingChoice const*) const` | 12 | Medium |
| `SNParentHydride::GetFusionAtoms(SNHydrideNumberingChoice const*) const` | 12 | Medium |
| `SNParentHydride::GetInteriorAtoms(SNHydrideNumberingChoice const*) const` | 12 | Medium |
| `SNParentHydride::GetInitialNumberingOrder() const` | 2 | Trivial/Inline |
| `SNParentHydride::GetBridgeSegments() const` | 2 | Trivial/Inline |
| `SNParentHydride::UseIndicatedHydrogenInRingBlock(int const&) const` | 3 | Trivial/Inline |
| `SNParentHydride::GetSpiroSegments() const` | 2 | Trivial/Inline |
| `SNParentHydride::GetUniqueSpiroSegNamesCount() const` | 2 | Trivial/Inline |
| `SNParentHydride::FigureOutIndicatedHydrogens()` | 1 | Trivial/Inline |
| `SNParentHydride::DetermineChainType(ccMolecule const&, ccSet const&)` | 321 | Complex |
| `SNParentHydride::GetSpiroAtoms(bool) const` | 98 | Complex |
| `SNParentHydride::CleanupSubstituents() const` | 53 | Complex |
| `SNParentHydride::~SNParentHydride()` | 103 | Complex |
| `SNParentHydride::~SNParentHydride()` | 1 | Trivial/Inline |
| `SNParentHydride::~SNParentHydride()` | 5 | Medium |
| `SNParentHydride::SNParentHydride(SNNamedObject const*)` | 275 | Complex |
| `SNParentHydride::SNParentHydride(SNNamedObject const*)` | 1 | Trivial/Inline |
| `SNParentHydride::SNParentHydride(SNNamedObject const*, ccSet const&, molecularBaseType)` | 294 | Complex |
| `SNParentHydride::GetAllChainAtoms(ccSet&) const` | 22 | Medium |
| `SNParentHydride::GetAllChainBonds(ccSet&) const` | 22 | Medium |
| `SNParentHydride::SNParentHydride(SNNamedObject const*, ccSet const&, molecularBaseType)` | 1 | Trivial/Inline |
| `SNParentHydride::SNParentHydride(SNNamedObject const*, std::__1::vector<std::__1::vector<int, std::__1::allocator<int>>, std::__1::allocator<std::__1::vector<int, std::__1::allocator<int>>>> const&, molecularBaseType)` | 333 | Complex |
| `SNParentHydride::SNParentHydride(SNNamedObject const*, std::__1::vector<std::__1::vector<int, std::__1::allocator<int>>, std::__1::allocator<std::__1::vector<int, std::__1::allocator<int>>>> const&, molecularBaseType)` | 1 | Trivial/Inline |
| `SNParentHydride::UseSkeletalReplacement() const` | 2 | Trivial/Inline |
| `SNParentHydride::GetTimeout() const` | 8 | Medium |
| `SNParentHydride::GetMultiplicativeEquivalentAtoms(int) const` | 44 | Complex |
| `SNParentHydride::GetSilentMultiplicativeEquivalentAtoms(int) const` | 35 | Complex |
| `SNParentHydride::rank() const` | 12 | Medium |
| `SNParentHydride::operator>(SNParentHydride const&) const` | 107 | Complex |
| `SNParentHydride::operator<(SNParentHydride const&) const` | 96 | Complex |
| `SNParentHydride::AddPrincipalGroup(SNFunctionalGroup*)` | 21 | Medium |
| `SNParentHydride::GetAllPrincipalAtoms(ccSet&) const` | 44 | Complex |
| `SNParentHydride::ClearPrincipalGroup()` | 23 | Medium |
| `SNParentHydride::AddDuplicateChain(SNParentHydride*)` | 117 | Complex |
| `SNParentHydride::GetNumberingOrder() const` | 47 | Complex |
| `SNParentHydride::AddDuplicateChain(SNParentHydride*, std::__1::list<std::__1::pair<int, int>, std::__1::allocator<std::__1::pair<int, int>>> const&)` | 110 | Complex |
| `SNParentHydride::AddDuplicateChain(SNParentHydride*, ccSymmetry const&)` | 216 | Complex |
| `SNParentHydride::FindLowestAtomLocants(std::__1::map<int, int, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, int>>> const&, bool) const` | 322 | Complex |
| `SNParentHydride::FindLowestSubstituentLocants(std::__1::list<SNLocant, std::__1::allocator<SNLocant>>*)` | 338 | Complex |
| `SNParentHydride::FindLowestAlphabeticalSubstituentLocants(std::__1::list<SNLocant, std::__1::allocator<SNLocant>>*)` | 968 | Complex |
| `SNParentHydride::LoadLocantsAlphabeticallyBySubstituentName(std::__1::map<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::multimap<int, int, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, int>>>, std::__1::less<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>, std::__1::allocator<std::__1::pair<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const, std::__1::multimap<int, int, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, int>>>>>>&, bool)` | 267 | Complex |
| `SNParentHydride::LoadSubstituentsByAlphabeticalCitationName(std::__1::vector<std::__1::map<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::vector<SNNamedObjectSubstituent*, std::__1::allocator<SNNamedObjectSubstituent*>>, std::__1::less<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>, std::__1::allocator<std::__1::pair<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const, std::__1::vector<SNNamedObjectSubstituent*, std::__1::allocator<SNNamedObjectSubstituent*>>>>>, std::__1::allocator<std::__1::map<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::vector<SNNamedObjectSubstituent*, std::__1::allocator<SNNamedObjectSubstituent*>>, std::__1::less<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>, std::__1::allocator<std::__1::pair<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const, std::__1::vector<SNNamedObjectSubstituent*, std::__1::allocator<SNNamedObjectSubstituent*>>>>>>>&, std::__1::vector<std::__1::map<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::vector<SNNamedObjectSubstituent*, std::__1::allocator<SNNamedObjectSubstituent*>>, std::__1::less<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>, std::__1::allocator<std::__1::pair<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const, std::__1::vector<SNNamedObjectSubstituent*, std::__1::allocator<SNNamedObjectSubstituent*>>>>>, std::__1::allocator<std::__1::map<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::vector<SNNamedObjectSubstituent*, std::__1::allocator<SNNamedObjectSubstituent*>>, std::__1::less<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>, std::__1::allocator<std::__1::pair<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const, std::__1::vector<SNNamedObjectSubstituent*, std::__1::allocator<SNNamedObjectSubstituent*>>>>>>>&, std::__1::vector<std::__1::map<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::vector<SNNamedObjectSubstituent*, std::__1::allocator<SNNamedObjectSubstituent*>>, std::__1::less<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>, std::__1::allocator<std::__1::pair<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const, std::__1::vector<SNNamedObjectSubstituent*, std::__1::allocator<SNNamedObjectSubstituent*>>>>>, std::__1::allocator<std::__1::map<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::vector<SNNamedObjectSubstituent*, std::__1::allocator<SNNamedObjectSubstituent*>>, std::__1::less<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>, std::__1::allocator<std::__1::pair<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const, std::__1::vector<SNNamedObjectSubstituent*, std::__1::allocator<SNNamedObjectSubstituent*>>>>>>>&)` | 1480 | Complex |
| `SNParentHydride::GetAllPrincipalAtoms() const` | 56 | Complex |
| `SNParentHydride::RemoveUnwantedNumberingChoices(std::__1::map<std::__1::list<SNLocant, std::__1::allocator<SNLocant>>, std::__1::vector<std::__1::vector<int, std::__1::allocator<int>>, std::__1::allocator<std::__1::vector<int, std::__1::allocator<int>>>>, std::__1::less<std::__1::list<SNLocant, std::__1::allocator<SNLocant>>>, std::__1::allocator<std::__1::pair<std::__1::list<SNLocant, std::__1::allocator<SNLocant>> const, std::__1::vector<std::__1::vector<int, std::__1::allocator<int>>, std::__1::allocator<std::__1::vector<int, std::__1::allocator<int>>>>>>> const&) const` | 49 | Complex |
| `SNParentHydride::FindLowestBondLocants(ccSet const&)` | 859 | Complex |
| `SNParentHydride::FindLowestGlobalLocants()` | 197 | Complex |
| `SNParentHydride::UpdateChainData()` | 82 | Complex |
| `SNParentHydride::RegenerateNumberingChoices()` | 19 | Medium |
| `SNParentHydride::AddNeighborsToRBChain(std::__1::vector<std::__1::vector<int, std::__1::allocator<int>>, std::__1::allocator<std::__1::vector<int, std::__1::allocator<int>>>>&, std::__1::vector<std::__1::vector<int, std::__1::allocator<int>>, std::__1::allocator<std::__1::vector<int, std::__1::allocator<int>>>> const&, int, int) const` | 266 | Complex |
| `SNParentHydride::GetLongestRBChainsHydrides(SNNamedObject const*, std::__1::list<SNParentHydride*, std::__1::allocator<SNParentHydride*>>&) const` | 132 | Complex |
| `SNParentHydride::GetGroupsOfRingBlocks(std::__1::vector<ccSet, std::__1::allocator<ccSet>>&) const` | 350 | Complex |
| `SNParentHydride::GenerateRingBlocksChainNumChoices() const` | 915 | Complex |
| `SNParentHydride::GenerateNumberingChoices() const` | 25 | Medium |
| `SNParentHydride::GetPossibleChains() const` | 110 | Complex |
| `SNParentHydride::AddAtomsForTrivialName(ccSet const&) const` | 24 | Medium |
| `SNParentHydride::FindSubstituents() const` | 193 | Complex |
| `SNParentHydride::BuildSubstituentFromAtom(SNNamedObject const*, int const&, ccSet const&, int const&)` | 255 | Complex |
| `SNParentHydride::FindUnsaturatedBonds() const` | 63 | Complex |
| `SNParentHydride::GetStereochemicalInfo() const` | 50 | Complex |
| `SNParentHydride::GetAtomLocant(int const&) const` | 65 | Complex |
| `SNParentHydride::GetBondLocant(int const&) const` | 65 | Complex |
| `SNParentHydride::GetParentAtomLocant(int const&, bool) const` | 348 | Complex |
| `SNParentHydride::SetFixedLocants(SNFixedLocants&) const` | 42 | Complex |
| `SNParentHydride::UseKisMultiplicityPrefix()` | 1 | Trivial/Inline |
| `SNParentHydride::HasSubstituents() const` | 49 | Complex |
| `SNParentHydride::GetNumRingAssemblyBlocks() const` | 92 | Complex |
| `SNParentHydride::IsSimpleMonocyclicRing() const` | 37 | Complex |
| `SNParentHydride::Initialize()` | 1 | Trivial/Inline |
| `SNParentHydride::IsSaturated()` | 2 | Trivial/Inline |
| `SNParentHydride::IsRing() const` | 2 | Trivial/Inline |
| `SNParentHydride::MinimizeUnsaturationLocants() const` | 18 | Medium |
| `SNParentHydride::FindLowestHydroLocants(std::__1::list<SNLocant, std::__1::allocator<SNLocant>>*)` | 1 | Trivial/Inline |
| `SNParentHydride::FindLowestIndicatedHydrogenLocants(std::__1::list<SNLocant, std::__1::allocator<SNLocant>>*)` | 1 | Trivial/Inline |
| `SNParentHydride::FindLowestSuffixIndicatedHydrogenLocants(std::__1::list<SNLocant, std::__1::allocator<SNLocant>>*)` | 1 | Trivial/Inline |
| `SNParentHydride::IsBenzene() const` | 2 | Trivial/Inline |
| `SNParentHydride::GetNumRingBlocks() const` | 2 | Trivial/Inline |
| `SNParentHydride::IsRingAssembly() const` | 2 | Trivial/Inline |
| `SNParentHydride::IsBenzeneAssembly() const` | 2 | Trivial/Inline |
| `SNParentHydride::UseIndicatedHydrogen() const` | 2 | Trivial/Inline |
| `SNParentHydride::GetRingBlocks() const` | 2 | Trivial/Inline |
| `SNParentHydride::GetBaseRingSet(SNHydrideNumberingChoice const*) const` | 2 | Trivial/Inline |
| `SNParentHydride::GetAssemblyEndpointRings() const` | 2 | Trivial/Inline |
| `SNParentHydride::GetPrefixIndicatedHydrogenAtoms() const` | 2 | Trivial/Inline |
| `SNParentHydride::GetSuffixIndicatedHydrogenAtoms() const` | 2 | Trivial/Inline |
| `SNParentHydride::GetAssemblyEquivalentAtoms(int) const` | 2 | Trivial/Inline |
| `SNParentHydride::SetIsRingAssembly(bool)` | 1 | Trivial/Inline |
| `SNParentHydride::AssignIndicatedHydrogens()` | 1 | Trivial/Inline |
| `SNParentHydride::ReassignIndicatedHydrogens()` | 1 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `SNParentHydride::LoadSubstituentsByAlphabeticalCitationName(std::__1::vector<std::__1::map<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::vector<SNNamedObjectSubstituent*, std::__1::allocator<SNNamedObjectSubstituent*>>, std::__1::less<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>, std::__1::allocator<std::__1::pair<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const, std::__1::vector<SNNamedObjectSubstituent*, std::__1::allocator<SNNamedObjectSubstituent*>>>>>, std::__1::allocator<std::__1::map<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::vector<SNNamedObjectSubstituent*, std::__1::allocator<SNNamedObjectSubstituent*>>, std::__1::less<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>, std::__1::allocator<std::__1::pair<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const, std::__1::vector<SNNamedObjectSubstituent*, std::__1::allocator<SNNamedObjectSubstituent*>>>>>>>&, std::__1::vector<std::__1::map<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::vector<SNNamedObjectSubstituent*, std::__1::allocator<SNNamedObjectSubstituent*>>, std::__1::less<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>, std::__1::allocator<std::__1::pair<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const, std::__1::vector<SNNamedObjectSubstituent*, std::__1::allocator<SNNamedObjectSubstituent*>>>>>, std::__1::allocator<std::__1::map<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::vector<SNNamedObjectSubstituent*, std::__1::allocator<SNNamedObjectSubstituent*>>, std::__1::less<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>, std::__1::allocator<std::__1::pair<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const, std::__1::vector<SNNamedObjectSubstituent*, std::__1::allocator<SNNamedObjectSubstituent*>>>>>>>&, std::__1::vector<std::__1::map<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::vector<SNNamedObjectSubstituent*, std::__1::allocator<SNNamedObjectSubstituent*>>, std::__1::less<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>, std::__1::allocator<std::__1::pair<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const, std::__1::vector<SNNamedObjectSubstituent*, std::__1::allocator<SNNamedObjectSubstituent*>>>>>, std::__1::allocator<std::__1::map<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::vector<SNNamedObjectSubstituent*, std::__1::allocator<SNNamedObjectSubstituent*>>, std::__1::less<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>, std::__1::allocator<std::__1::pair<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const, std::__1::vector<SNNamedObjectSubstituent*, std::__1::allocator<SNNamedObjectSubstituent*>>>>>>>&)`

- **符号原名**：`__ZN15SNParentHydride42LoadSubstituentsByAlphabeticalCitationNameERNSt3__16vectorINS0_3mapINS0_12basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEENS1_IP24SNNamedObjectSubstituentNS6_ISA_EEEENS0_4lessIS8_EENS6_INS0_4pairIKS8_SC_EEEEEENS6_ISJ_EEEESM_SM_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：1480 行

```asm
0000000000319a98	sub	sp, sp, #0x1b0
0000000000319a9c	stp	x28, x27, [sp, #0x150]
0000000000319aa0	stp	x26, x25, [sp, #0x160]
0000000000319aa4	stp	x24, x23, [sp, #0x170]
0000000000319aa8	stp	x22, x21, [sp, #0x180]
0000000000319aac	stp	x20, x19, [sp, #0x190]
0000000000319ab0	stp	x29, x30, [sp, #0x1a0]
0000000000319ab4	add	x29, sp, #0x1a0
0000000000319ab8	stp	x3, x2, [sp, #0x28]
0000000000319abc	mov	x26, x0
0000000000319ac0	ldp	x19, x8, [x1]
0000000000319ac4	str	x1, [sp, #0x40]
0000000000319ac8	cmp	x8, x19
0000000000319acc	b.eq	0x319aec
0000000000319ad0	sub	x23, x8, #0x18
0000000000319ad4	ldur	x1, [x8, #-0x10]
0000000000319ad8	mov	x0, x23
0000000000319adc	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_6vectorIP24SNNamedObjectSubstituentNS5_ISA_EEEEEENS_19__map_value_compareIS7_SD_NS_4lessIS7_EELb1EEENS5_ISD_EEE7destroyEPNS_11__tree_nodeISD_PvEE
0000000000319ae0	mov	x8, x23
0000000000319ae4	cmp	x23, x19
0000000000319ae8	b.ne	0x319ad0
0000000000319aec	ldr	x8, [sp, #0x40]
0000000000319af0	str	x19, [x8, #0x8]
0000000000319af4	ldr	x9, [sp, #0x28]
0000000000319af8	ldp	x19, x8, [x9]
0000000000319afc	cmp	x8, x19
0000000000319b00	b.eq	0x319b20
0000000000319b04	sub	x23, x8, #0x18
0000000000319b08	ldur	x1, [x8, #-0x10]
0000000000319b0c	mov	x0, x23
0000000000319b10	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_6vectorIP24SNNamedObjectSubstituentNS5_ISA_EEEEEENS_19__map_value_compareIS7_SD_NS_4lessIS7_EELb1EEENS5_ISD_EEE7destroyEPNS_11__tree_nodeISD_PvEE
0000000000319b14	mov	x8, x23
0000000000319b18	cmp	x23, x19
0000000000319b1c	b.ne	0x319b04
0000000000319b20	ldp	x8, x9, [sp, #0x28]
0000000000319b24	str	x19, [x8, #0x8]
0000000000319b28	ldp	x19, x8, [x9]
0000000000319b2c	cmp	x8, x19
0000000000319b30	b.eq	0x319b50
0000000000319b34	sub	x23, x8, #0x18
0000000000319b38	ldur	x1, [x8, #-0x10]
0000000000319b3c	mov	x0, x23
0000000000319b40	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_6vectorIP24SNNamedObjectSubstituentNS5_ISA_EEEEEENS_19__map_value_compareIS7_SD_NS_4lessIS7_EELb1EEENS5_ISD_EEE7destroyEPNS_11__tree_nodeISD_PvEE
0000000000319b44	mov	x8, x23
0000000000319b48	cmp	x23, x19
0000000000319b4c	b.ne	0x319b34
0000000000319b50	ldr	x8, [sp, #0x30]
0000000000319b54	str	x19, [x8, #0x8]
0000000000319b58	sub	x8, x29, #0x80
0000000000319b5c	add	x8, x8, #0x8
0000000000319b60	stp	xzr, xzr, [x29, #-0x78]
0000000000319b64	str	x8, [sp, #0x20]
0000000000319b68	stp	xzr, x8, [x29, #-0x88]
0000000000319b6c	sub	x8, x29, #0x98
0000000000319b70	add	x8, x8, #0x8
0000000000319b74	stp	x8, xzr, [x29, #-0x98]
0000000000319b78	str	x8, [sp]
0000000000319b7c	sub	x8, x29, #0xb0
0000000000319b80	add	x8, x8, #0x8
0000000000319b84	stp	xzr, xzr, [x29, #-0xa8]
0000000000319b88	str	x8, [sp, #0x8]
0000000000319b8c	stp	xzr, x8, [x29, #-0xb8]
0000000000319b90	sub	x8, x29, #0xc8
0000000000319b94	add	x8, x8, #0x8
0000000000319b98	stp	x8, xzr, [x29, #-0xc8]
0000000000319b9c	str	x8, [sp, #0x18]
0000000000319ba0	add	x8, sp, #0xc0
0000000000319ba4	add	x8, x8, #0x8
0000000000319ba8	stp	xzr, xzr, [sp, #0xc8]
0000000000319bac	str	x8, [sp, #0x10]
0000000000319bb0	str	x8, [sp, #0xc0]
0000000000319bb4	bl	__Z15GetChalcogenSetv
0000000000319bb8	mov	x23, x0
0000000000319bbc	ldr	x8, [x26, #0x528]
0000000000319bc0	str	x26, [sp, #0x48]
0000000000319bc4	cbz	x8, 0x31a0dc
0000000000319bc8	ldr	x0, [x8, #0x298]
0000000000319bcc	ldr	x8, [x0]
0000000000319bd0	ldr	x8, [x8, #0x50]
0000000000319bd4	blr	x8
0000000000319bd8	mov	x24, x0
0000000000319bdc	ldr	x25, [x26, #0x528]
0000000000319be0	cbz	x25, 0x31a0e0
0000000000319be4	mov	x0, x25
0000000000319be8	mov	x1, x26
0000000000319bec	bl	__ZNK17SNFunctionalGroup16FindSubstituentsERK15SNParentHydride
0000000000319bf0	ldr	x26, [x25, #0x250]
0000000000319bf4	ldr	x8, [x25, #0x258]
0000000000319bf8	cmp	x26, x8
0000000000319bfc	b.eq	0x31a0d4
0000000000319c00	add	x20, sp, #0xa8
0000000000319c04	mov	x21, #0x7968
0000000000319c08	movk	x21, #0x7264, lsl #16
0000000000319c0c	movk	x21, #0x676f, lsl #32
0000000000319c10	movk	x21, #0x6e65, lsl #48
0000000000319c14	adrp	x22, 1675 ; 0x9a4000
0000000000319c18	ldr	x22, [x22, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000319c1c	ldr	x8, [sp, #0x48]
0000000000319c20	ldr	x8, [x8, #0x528]
0000000000319c24	ldr	x0, [x8, #0x298]
0000000000319c28	ldr	x8, [x0]
0000000000319c2c	ldr	x8, [x8, #0x10]
0000000000319c30	blr	x8
0000000000319c34	tbnz	w0, #0x0, 0x319cb0
0000000000319c38	ldr	x0, [x26]
0000000000319c3c	ldr	x8, [x0]
0000000000319c40	ldr	x8, [x8, #0x20]
0000000000319c44	blr	x8
0000000000319c48	ldr	x8, [x0]
0000000000319c4c	ldr	x8, [x8, #0x130]
0000000000319c50	blr	x8
0000000000319c54	cmp	w0, #0x1
0000000000319c58	b.ne	0x319cb0
0000000000319c5c	ldr	x0, [x26]
0000000000319c60	ldr	x8, [x0]
0000000000319c64	ldr	x8, [x8, #0x20]
0000000000319c68	blr	x8
0000000000319c6c	ldr	x8, [x0]
0000000000319c70	ldr	x8, [x8, #0x198]
0000000000319c74	mov	w1, #0x0
0000000000319c78	blr	x8
0000000000319c7c	ldr	w8, [x0, #0x14]
0000000000319c80	cmp	w8, #0x1
0000000000319c84	b.ne	0x319cb0
0000000000319c88	ldr	x0, [x26]
0000000000319c8c	ldr	x8, [x0]
0000000000319c90	ldr	x8, [x8, #0x20]
0000000000319c94	blr	x8
0000000000319c98	ldr	x8, [x0]
0000000000319c9c	ldr	x8, [x8, #0x198]
0000000000319ca0	mov	w1, #0x0
0000000000319ca4	blr	x8
0000000000319ca8	ldrh	w8, [x0, #0x38]
0000000000319cac	cbnz	w8, 0x31a08c
0000000000319cb0	ldr	x0, [x26]
0000000000319cb4	add	x8, sp, #0xa8
0000000000319cb8	bl	__ZN13SNNamedObject22GetAlphabetizationNameEv
0000000000319cbc	ldrb	w8, [sp, #0xbf]
0000000000319cc0	sxtb	w9, w8
0000000000319cc4	ldr	x10, [sp, #0xb0]
0000000000319cc8	cmp	w9, #0x0
0000000000319ccc	csel	x8, x10, x8, lt
0000000000319cd0	cbnz	x8, 0x319cdc
0000000000319cd4	mov	w0, #0x4a2
0000000000319cd8	bl	__Z16ThrowSNExceptioni
0000000000319cdc	add	x0, sp, #0x50
0000000000319ce0	mov	w1, #-0x1
0000000000319ce4	bl	__ZN5ccSetC1Ei
0000000000319ce8	ldr	x0, [x26]
0000000000319cec	ldr	x8, [x0]
0000000000319cf0	ldr	x8, [x8, #0x220]
0000000000319cf4	blr	x8
0000000000319cf8	mov	x27, x0
0000000000319cfc	ldr	x0, [x26]
0000000000319d00	ldr	x8, [x0]
0000000000319d04	ldr	x8, [x8, #0x220]
0000000000319d08	blr	x8
0000000000319d0c	mov	x0, x27
0000000000319d10	mov	w1, #-0x1
0000000000319d14	bl	__ZNK5ccSet7NextMemEi
0000000000319d18	mov	x27, x0
0000000000319d1c	cmn	w27, #0x1
0000000000319d20	b.eq	0x319d68
0000000000319d24	ldr	x0, [x26]
0000000000319d28	ldr	x8, [x0]
0000000000319d2c	ldr	x8, [x8, #0x2c8]
0000000000319d30	mov	x1, x27
0000000000319d34	blr	x8
0000000000319d38	mov	x1, x0
0000000000319d3c	add	x0, sp, #0x50
0000000000319d40	mov	w2, #0x1
0000000000319d44	bl	__ZN5ccSet6SetMemEib
0000000000319d48	ldr	x0, [x26]
0000000000319d4c	ldr	x8, [x0]
0000000000319d50	ldr	x8, [x8, #0x220]
0000000000319d54	blr	x8
0000000000319d58	mov	x1, x27
0000000000319d5c	bl	__ZNK5ccSet7NextMemEi
0000000000319d60	mov	x27, x0
0000000000319d64	b	0x319d1c
0000000000319d68	cbz	w24, 0x319d94
0000000000319d6c	add	x1, sp, #0x50
0000000000319d70	mov	x0, x23
0000000000319d74	bl	__ZNK5ccSet8ContainsERKS_
0000000000319d78	cbz	w0, 0x319d94
0000000000319d7c	ldrsb	w8, [sp, #0xbf]
0000000000319d80	tbnz	w8, #0x1f, 0x319eac
0000000000319d84	cmp	w8, #0x8
0000000000319d88	b.ne	0x319ec8
0000000000319d8c	add	x8, sp, #0xa8
0000000000319d90	b	0x319ebc
0000000000319d94	ldr	x0, [x26]
0000000000319d98	ldr	x8, [x0]
0000000000319d9c	ldr	x8, [x8, #0x208]
0000000000319da0	blr	x8
0000000000319da4	mov	x27, x0
0000000000319da8	ldr	w0, [x0, #0x54]
0000000000319dac	tbz	w0, #0x1f, 0x319dbc
0000000000319db0	mov	x0, x27
0000000000319db4	bl	__ZNK5ccSet14CountTotalBitsEv
0000000000319db8	str	w0, [x27, #0x54]
0000000000319dbc	cmp	w0, #0x2
0000000000319dc0	b.lt	0x319e38
0000000000319dc4	stur	x20, [x29, #-0x60]
0000000000319dc8	sub	x0, x29, #0x80
0000000000319dcc	add	x1, sp, #0xa8
0000000000319dd0	sub	x3, x29, #0x60
0000000000319dd4	sub	x4, x29, #0x68
0000000000319dd8	mov	x2, x22
0000000000319ddc	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_6vectorIP24SNNamedObjectSubstituentNS5_ISA_EEEEEENS_19__map_value_compareIS7_SD_NS_4lessIS7_EELb1EEENS5_ISD_EEE25__emplace_unique_key_argsIS7_JRKNS_21piecewise_construct_tENS_5tupleIJRKS7_EEENSO_IJEEEEEENS_4pairINS_15__tree_iteratorISD_PNS_11__tree_nodeISD_PvEElEEbEERKT_DpOT0_
0000000000319de0	mov	x28, x0
0000000000319de4	ldr	x8, [x0, #0x40]
0000000000319de8	ldr	x9, [x0, #0x48]!
0000000000319dec	cmp	x8, x9
0000000000319df0	b.ne	0x319ef8
0000000000319df4	add	x27, x28, #0x38
0000000000319df8	ldr	x9, [x27]
0000000000319dfc	sub	x8, x8, x9
0000000000319e00	asr	x19, x8, #3
0000000000319e04	add	x9, x19, #0x1
0000000000319e08	lsr	x10, x9, #61
0000000000319e0c	cbnz	x10, 0x31b064
0000000000319e10	asr	x10, x8, #2
0000000000319e14	cmp	x10, x9
0000000000319e18	csel	x9, x10, x9, hi
0000000000319e1c	mov	x10, #0x7ffffffffffffff8
0000000000319e20	cmp	x8, x10
0000000000319e24	mov	x8, #0x1fffffffffffffff
0000000000319e28	csel	x1, x9, x8, lo
0000000000319e2c	cbz	x1, 0x319f4c
0000000000319e30	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP24SNNamedObjectSubstituentEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
0000000000319e34	b	0x319f50
0000000000319e38	stur	x20, [x29, #-0x60]
0000000000319e3c	sub	x0, x29, #0xb0
0000000000319e40	add	x1, sp, #0xa8
0000000000319e44	sub	x3, x29, #0x60
0000000000319e48	sub	x4, x29, #0x68
0000000000319e4c	mov	x2, x22
0000000000319e50	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_6vectorIP24SNNamedObjectSubstituentNS5_ISA_EEEEEENS_19__map_value_compareIS7_SD_NS_4lessIS7_EELb1EEENS5_ISD_EEE25__emplace_unique_key_argsIS7_JRKNS_21piecewise_construct_tENS_5tupleIJRKS7_EEENSO_IJEEEEEENS_4pairINS_15__tree_iteratorISD_PNS_11__tree_nodeISD_PvEElEEbEERKT_DpOT0_
0000000000319e54	mov	x28, x0
0000000000319e58	ldr	x8, [x0, #0x40]
0000000000319e5c	ldr	x9, [x0, #0x48]!
0000000000319e60	cmp	x8, x9
0000000000319e64	b.ne	0x319ef8
0000000000319e68	add	x27, x28, #0x38
0000000000319e6c	ldr	x9, [x27]
0000000000319e70	sub	x8, x8, x9
0000000000319e74	asr	x19, x8, #3
0000000000319e78	add	x9, x19, #0x1
0000000000319e7c	lsr	x10, x9, #61
; ... (truncated 1230 instructions)
```

### `SNParentHydride::FindLowestAlphabeticalSubstituentLocants(std::__1::list<SNLocant, std::__1::allocator<SNLocant>>*)`

- **符号原名**：`__ZN15SNParentHydride40FindLowestAlphabeticalSubstituentLocantsEPNSt3__14listI8SNLocantNS0_9allocatorIS2_EEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：968 行

```asm
000000000031874c	sub	sp, sp, #0x1c0
0000000000318750	stp	x28, x27, [sp, #0x160]
0000000000318754	stp	x26, x25, [sp, #0x170]
0000000000318758	stp	x24, x23, [sp, #0x180]
000000000031875c	stp	x22, x21, [sp, #0x190]
0000000000318760	stp	x20, x19, [sp, #0x1a0]
0000000000318764	stp	x29, x30, [sp, #0x1b0]
0000000000318768	add	x29, sp, #0x1b0
000000000031876c	str	x1, [sp, #0x8]
0000000000318770	mov	x20, x0
0000000000318774	sub	x8, x29, #0x70
0000000000318778	add	x21, x8, #0x8
000000000031877c	stp	xzr, xzr, [x29, #-0x68]
0000000000318780	stur	x21, [x29, #-0x70]
0000000000318784	ldr	x8, [x0]
0000000000318788	ldr	x8, [x8, #0x1c8]
000000000031878c	blr	x8
0000000000318790	add	x24, x20, #0x20
0000000000318794	ldr	x8, [x20, #0x30]
0000000000318798	cmp	x8, #0x2
000000000031879c	b.lo	0x3189b4
00000000003187a0	ldr	x8, [x20, #0x558]
00000000003187a4	ldr	x9, [x20, #0x550]
00000000003187a8	sub	x8, x8, x9
00000000003187ac	lsr	x8, x8, #3
00000000003187b0	cmp	w8, #0x1
00000000003187b4	b.lt	0x3189b4
00000000003187b8	ldur	x1, [x29, #-0x68]
00000000003187bc	sub	x0, x29, #0x70
00000000003187c0	bl	__ZNSt3__16__treeINS_12__value_typeINS_4listI8SNLocantNS_9allocatorIS3_EEEENS_6vectorINS7_IiNS4_IiEEEENS4_IS9_EEEEEENS_19__map_value_compareIS6_SC_NS_4lessIS6_EELb1EEENS4_ISC_EEE7destroyEPNS_11__tree_nodeISC_PvEE
00000000003187c4	stp	xzr, xzr, [x29, #-0x68]
00000000003187c8	stur	x21, [x29, #-0x70]
00000000003187cc	add	x8, sp, #0x18
00000000003187d0	add	x19, x8, #0x8
00000000003187d4	stp	xzr, xzr, [sp, #0x20]
00000000003187d8	str	x19, [sp, #0x18]
00000000003187dc	add	x1, sp, #0x18
00000000003187e0	mov	x0, x20
00000000003187e4	mov	w2, #0x1
00000000003187e8	bl	__ZN15SNParentHydride42LoadLocantsAlphabeticallyBySubstituentNameERNSt3__13mapINS0_12basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEENS0_8multimapIiiNS0_4lessIiEENS5_INS0_4pairIKiiEEEEEENS9_IS7_EENS5_INSB_IKS7_SF_EEEEEEb
00000000003187ec	str	x21, [sp, #0x10]
00000000003187f0	ldr	x8, [x20]
00000000003187f4	ldr	x8, [x8, #0x1c8]
00000000003187f8	mov	x0, x20
00000000003187fc	blr	x8
0000000000318800	add	x8, x20, #0x28
0000000000318804	sub	x25, x29, #0x88
0000000000318808	sub	x26, x29, #0xa0
000000000031880c	ldr	x27, [x8]
0000000000318810	ldr	x8, [x20]
0000000000318814	ldr	x8, [x8, #0x1c8]
0000000000318818	mov	x0, x20
000000000031881c	blr	x8
0000000000318820	cmp	x27, x24
0000000000318824	b.eq	0x318990
0000000000318828	stp	x25, x25, [x29, #-0x88]
000000000031882c	stur	xzr, [x29, #-0x78]
0000000000318830	ldr	x28, [sp, #0x18]
0000000000318834	cmp	x28, x19
0000000000318838	b.eq	0x318980
000000000031883c	add	x22, x27, #0x10
0000000000318840	sub	x0, x29, #0xa0
0000000000318844	stp	x0, x0, [x29, #-0xa0]
0000000000318848	stur	xzr, [x29, #-0x90]
000000000031884c	ldr	x21, [x28, #0x38]
0000000000318850	add	x23, x28, #0x40
0000000000318854	cmp	x21, x23
0000000000318858	b.eq	0x3188c4
000000000031885c	ldr	w2, [x21, #0x1c]
0000000000318860	add	x8, sp, #0xb8
0000000000318864	mov	x0, x22
0000000000318868	mov	x1, x20
000000000031886c	bl	__ZNK24SNHydrideNumberingChoice13GetAtomLocantEPK15SNParentHydridei
0000000000318870	sub	x0, x29, #0xa0
0000000000318874	add	x1, sp, #0xb8
0000000000318878	bl	__ZNSt3__14listI8SNLocantNS_9allocatorIS1_EEE9push_backEOS1_
000000000031887c	add	x0, sp, #0xb8
0000000000318880	bl	__ZN8SNLocantD2Ev
0000000000318884	ldr	x9, [x21, #0x8]
0000000000318888	cbz	x9, 0x31889c
000000000031888c	mov	x8, x9
0000000000318890	ldr	x9, [x9]
0000000000318894	cbnz	x9, 0x31888c
0000000000318898	b	0x3188b0
000000000031889c	ldr	x8, [x21, #0x10]
00000000003188a0	ldr	x9, [x8]
00000000003188a4	cmp	x9, x21
00000000003188a8	mov	x21, x8
00000000003188ac	b.ne	0x31889c
00000000003188b0	mov	x21, x8
00000000003188b4	cmp	x8, x23
00000000003188b8	b.ne	0x31885c
00000000003188bc	ldp	x0, x2, [x29, #-0x98]
00000000003188c0	b	0x3188c8
00000000003188c4	mov	x2, #0x0
00000000003188c8	sub	x1, x29, #0xa0
00000000003188cc	add	x3, sp, #0xb8
00000000003188d0	bl	__ZNSt3__14listI8SNLocantNS_9allocatorIS1_EEE6__sortINS_6__lessIvvEEEENS_15__list_iteratorIS1_PvEESA_SA_mRT_
00000000003188d4	ldur	x21, [x29, #-0x98]
00000000003188d8	cmp	x21, x26
00000000003188dc	b.eq	0x3188f4
00000000003188e0	add	x1, x21, #0x10
00000000003188e4	sub	x0, x29, #0x88
00000000003188e8	bl	__ZNSt3__14listI8SNLocantNS_9allocatorIS1_EEE9push_backERKS1_
00000000003188ec	ldr	x21, [x21, #0x8]
00000000003188f0	b	0x3188d8
00000000003188f4	sub	x0, x29, #0xa0
00000000003188f8	bl	__ZNSt3__110__list_impI8SNLocantNS_9allocatorIS1_EEE5clearEv
00000000003188fc	ldr	x9, [x28, #0x8]
0000000000318900	cbz	x9, 0x318914
0000000000318904	mov	x8, x9
0000000000318908	ldr	x9, [x9]
000000000031890c	cbnz	x9, 0x318904
0000000000318910	b	0x318928
0000000000318914	ldr	x8, [x28, #0x10]
0000000000318918	ldr	x9, [x8]
000000000031891c	cmp	x9, x28
0000000000318920	mov	x28, x8
0000000000318924	b.ne	0x318914
0000000000318928	mov	x28, x8
000000000031892c	cmp	x8, x19
0000000000318930	b.ne	0x318840
0000000000318934	ldur	x8, [x29, #-0x78]
0000000000318938	cbz	x8, 0x318980
000000000031893c	str	x25, [sp, #0xb8]
0000000000318940	sub	x0, x29, #0x70
0000000000318944	sub	x1, x29, #0x88
0000000000318948	add	x3, sp, #0xb8
000000000031894c	sub	x4, x29, #0xa0
0000000000318950	adrp	x2, 1676 ; 0x9a4000
0000000000318954	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000318958	bl	__ZNSt3__16__treeINS_12__value_typeINS_4listI8SNLocantNS_9allocatorIS3_EEEENS_6vectorINS7_IiNS4_IiEEEENS4_IS9_EEEEEENS_19__map_value_compareIS6_SC_NS_4lessIS6_EELb1EEENS4_ISC_EEE25__emplace_unique_key_argsIS6_JRKNS_21piecewise_construct_tENS_5tupleIJRKS6_EEENSN_IJEEEEEENS_4pairINS_15__tree_iteratorISC_PNS_11__tree_nodeISC_PvEElEEbEERKT_DpOT0_
000000000031895c	mov	x8, x0
0000000000318960	add	x0, x0, #0x38
0000000000318964	add	x1, x27, #0x18
0000000000318968	ldp	x9, x8, [x8, #0x40]
000000000031896c	cmp	x9, x8
0000000000318970	b.eq	0x31897c
0000000000318974	bl	__ZNSt3__16vectorINS0_IiNS_9allocatorIiEEEENS1_IS3_EEE22__construct_one_at_endB8ue170006IJRKS3_EEEvDpOT_
0000000000318978	b	0x318980
000000000031897c	bl	__ZNSt3__16vectorINS0_IiNS_9allocatorIiEEEENS1_IS3_EEE21__push_back_slow_pathIRKS3_EEvOT_
0000000000318980	sub	x0, x29, #0x88
0000000000318984	bl	__ZNSt3__110__list_impI8SNLocantNS_9allocatorIS1_EEE5clearEv
0000000000318988	add	x8, x27, #0x8
000000000031898c	b	0x31880c
0000000000318990	ldr	x8, [x20]
0000000000318994	ldr	x8, [x8, #0x1d8]
0000000000318998	sub	x1, x29, #0x70
000000000031899c	mov	x0, x20
00000000003189a0	blr	x8
00000000003189a4	ldr	x21, [sp, #0x10]
00000000003189a8	ldr	x1, [sp, #0x20]
00000000003189ac	add	x0, sp, #0x18
00000000003189b0	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_8multimapIiiNS_4lessIiEENS5_INS_4pairIKiiEEEEEEEENS_19__map_value_compareIS7_SG_NS9_IS7_EELb1EEENS5_ISG_EEE7destroyEPNS_11__tree_nodeISG_PvEE
00000000003189b4	ldr	x8, [x20]
00000000003189b8	ldr	x8, [x8, #0x1c8]
00000000003189bc	mov	x0, x20
00000000003189c0	blr	x8
00000000003189c4	ldr	x8, [x20, #0x30]
00000000003189c8	cmp	x8, #0x2
00000000003189cc	b.lo	0x318bcc
00000000003189d0	ldur	x1, [x29, #-0x68]
00000000003189d4	sub	x0, x29, #0x70
00000000003189d8	bl	__ZNSt3__16__treeINS_12__value_typeINS_4listI8SNLocantNS_9allocatorIS3_EEEENS_6vectorINS7_IiNS4_IiEEEENS4_IS9_EEEEEENS_19__map_value_compareIS6_SC_NS_4lessIS6_EELb1EEENS4_ISC_EEE7destroyEPNS_11__tree_nodeISC_PvEE
00000000003189dc	stp	xzr, xzr, [x29, #-0x68]
00000000003189e0	stur	x21, [x29, #-0x70]
00000000003189e4	add	x8, sp, #0x18
00000000003189e8	add	x19, x8, #0x8
00000000003189ec	stp	xzr, xzr, [sp, #0x20]
00000000003189f0	str	x19, [sp, #0x18]
00000000003189f4	add	x1, sp, #0x18
00000000003189f8	mov	x0, x20
00000000003189fc	mov	w2, #0x0
0000000000318a00	bl	__ZN15SNParentHydride42LoadLocantsAlphabeticallyBySubstituentNameERNSt3__13mapINS0_12basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEENS0_8multimapIiiNS0_4lessIiEENS5_INS0_4pairIKiiEEEEEENS9_IS7_EENS5_INSB_IKS7_SF_EEEEEEb
0000000000318a04	str	x21, [sp, #0x10]
0000000000318a08	ldr	x8, [x20]
0000000000318a0c	ldr	x8, [x8, #0x1c8]
0000000000318a10	mov	x0, x20
0000000000318a14	blr	x8
0000000000318a18	add	x8, x20, #0x28
0000000000318a1c	sub	x25, x29, #0x88
0000000000318a20	sub	x26, x29, #0xa0
0000000000318a24	ldr	x27, [x8]
0000000000318a28	ldr	x8, [x20]
0000000000318a2c	ldr	x8, [x8, #0x1c8]
0000000000318a30	mov	x0, x20
0000000000318a34	blr	x8
0000000000318a38	cmp	x27, x24
0000000000318a3c	b.eq	0x318ba8
0000000000318a40	stp	x25, x25, [x29, #-0x88]
0000000000318a44	stur	xzr, [x29, #-0x78]
0000000000318a48	ldr	x28, [sp, #0x18]
0000000000318a4c	cmp	x28, x19
0000000000318a50	b.eq	0x318b98
0000000000318a54	add	x22, x27, #0x10
0000000000318a58	sub	x0, x29, #0xa0
0000000000318a5c	stp	x0, x0, [x29, #-0xa0]
0000000000318a60	stur	xzr, [x29, #-0x90]
0000000000318a64	ldr	x21, [x28, #0x38]
0000000000318a68	add	x23, x28, #0x40
0000000000318a6c	cmp	x21, x23
0000000000318a70	b.eq	0x318adc
0000000000318a74	ldr	w2, [x21, #0x1c]
0000000000318a78	add	x8, sp, #0xb8
0000000000318a7c	mov	x0, x22
0000000000318a80	mov	x1, x20
0000000000318a84	bl	__ZNK24SNHydrideNumberingChoice13GetAtomLocantEPK15SNParentHydridei
0000000000318a88	sub	x0, x29, #0xa0
0000000000318a8c	add	x1, sp, #0xb8
0000000000318a90	bl	__ZNSt3__14listI8SNLocantNS_9allocatorIS1_EEE9push_backEOS1_
0000000000318a94	add	x0, sp, #0xb8
0000000000318a98	bl	__ZN8SNLocantD2Ev
0000000000318a9c	ldr	x9, [x21, #0x8]
0000000000318aa0	cbz	x9, 0x318ab4
0000000000318aa4	mov	x8, x9
0000000000318aa8	ldr	x9, [x9]
0000000000318aac	cbnz	x9, 0x318aa4
0000000000318ab0	b	0x318ac8
0000000000318ab4	ldr	x8, [x21, #0x10]
0000000000318ab8	ldr	x9, [x8]
0000000000318abc	cmp	x9, x21
0000000000318ac0	mov	x21, x8
0000000000318ac4	b.ne	0x318ab4
0000000000318ac8	mov	x21, x8
0000000000318acc	cmp	x8, x23
0000000000318ad0	b.ne	0x318a74
0000000000318ad4	ldp	x0, x2, [x29, #-0x98]
0000000000318ad8	b	0x318ae0
0000000000318adc	mov	x2, #0x0
0000000000318ae0	sub	x1, x29, #0xa0
0000000000318ae4	add	x3, sp, #0xb8
0000000000318ae8	bl	__ZNSt3__14listI8SNLocantNS_9allocatorIS1_EEE6__sortINS_6__lessIvvEEEENS_15__list_iteratorIS1_PvEESA_SA_mRT_
0000000000318aec	ldur	x21, [x29, #-0x98]
0000000000318af0	cmp	x21, x26
0000000000318af4	b.eq	0x318b0c
0000000000318af8	add	x1, x21, #0x10
0000000000318afc	sub	x0, x29, #0x88
0000000000318b00	bl	__ZNSt3__14listI8SNLocantNS_9allocatorIS1_EEE9push_backERKS1_
0000000000318b04	ldr	x21, [x21, #0x8]
0000000000318b08	b	0x318af0
0000000000318b0c	sub	x0, x29, #0xa0
0000000000318b10	bl	__ZNSt3__110__list_impI8SNLocantNS_9allocatorIS1_EEE5clearEv
0000000000318b14	ldr	x9, [x28, #0x8]
0000000000318b18	cbz	x9, 0x318b2c
0000000000318b1c	mov	x8, x9
0000000000318b20	ldr	x9, [x9]
0000000000318b24	cbnz	x9, 0x318b1c
0000000000318b28	b	0x318b40
0000000000318b2c	ldr	x8, [x28, #0x10]
0000000000318b30	ldr	x9, [x8]
; ... (truncated 718 instructions)
```

### `SNParentHydride::GenerateRingBlocksChainNumChoices() const`

- **符号原名**：`__ZNK15SNParentHydride33GenerateRingBlocksChainNumChoicesEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：915 行

```asm
000000000031f550	stp	x28, x27, [sp, #-0x60]!
000000000031f554	stp	x26, x25, [sp, #0x10]
000000000031f558	stp	x24, x23, [sp, #0x20]
000000000031f55c	stp	x22, x21, [sp, #0x30]
000000000031f560	stp	x20, x19, [sp, #0x40]
000000000031f564	stp	x29, x30, [sp, #0x50]
000000000031f568	add	x29, sp, #0x50
000000000031f56c	sub	sp, sp, #0x240
000000000031f570	mov	x22, x0
000000000031f574	ldr	x8, [x0]
000000000031f578	ldr	x8, [x8, #0xc8]
000000000031f57c	blr	x8
000000000031f580	tbnz	w0, #0x0, 0x31f5a4
000000000031f584	ldr	x8, [x22]
000000000031f588	ldr	x8, [x8, #0xf0]
000000000031f58c	mov	x0, x22
000000000031f590	mov	w1, #0x1
000000000031f594	blr	x8
000000000031f598	ldr	w8, [x0, #0x50]
000000000031f59c	cmn	w8, #0x1
000000000031f5a0	b.eq	0x3201cc
000000000031f5a4	ldr	x8, [x22, #0x2e8]
000000000031f5a8	ldr	x9, [x22, #0x2f0]
000000000031f5ac	cmp	x8, x9
000000000031f5b0	b.ne	0x3201cc
000000000031f5b4	add	x19, sp, #0xd8
000000000031f5b8	ldr	x0, [x22, #0x518]
000000000031f5bc	mov	w1, #0x0
000000000031f5c0	bl	__ZNK10ccMolecule11GetRingInfoEN10ccRingInfo14PerceptionTypeE
000000000031f5c4	mov	x20, x0
000000000031f5c8	sub	x0, x29, #0xb8
000000000031f5cc	mov	w1, #-0x1
000000000031f5d0	bl	__ZN5ccSetC1Ei
000000000031f5d4	sub	x8, x29, #0xd0
000000000031f5d8	add	x8, x8, #0x8
000000000031f5dc	stp	xzr, xzr, [x19, #0xf0]
000000000031f5e0	stp	xzr, xzr, [x19, #0xd0]
000000000031f5e4	stp	xzr, x8, [x19, #0xe0]
000000000031f5e8	ldr	x8, [x20, #0x440]
000000000031f5ec	ldr	x9, [x20, #0x438]
000000000031f5f0	sub	x8, x8, x9
000000000031f5f4	lsr	x8, x8, #3
000000000031f5f8	mov	w9, #0x8ba3
000000000031f5fc	movk	w9, #0xba2e, lsl #16
000000000031f600	mul	w8, w8, w9
000000000031f604	sxtw	x1, w8
000000000031f608	sub	x0, x29, #0xe8
000000000031f60c	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE7reserveEm
000000000031f610	ldr	x8, [x20, #0x440]
000000000031f614	stp	x20, x22, [sp, #0x10]
000000000031f618	ldr	x9, [x20, #0x438]
000000000031f61c	sub	x8, x8, x9
000000000031f620	asr	x8, x8, #3
000000000031f624	mov	x19, #0x8ba3
000000000031f628	movk	x19, #0xba2e, lsl #16
000000000031f62c	movk	x19, #0xa2e8, lsl #32
000000000031f630	movk	x19, #0x2e8b, lsl #48
000000000031f634	mul	x8, x8, x19
000000000031f638	cmp	w8, #0x1
000000000031f63c	b.lt	0x31f7b0
000000000031f640	mov	w20, #0x0
000000000031f644	add	x22, x22, #0x308
000000000031f648	sub	x8, x29, #0xe8
000000000031f64c	add	x25, x8, #0x10
000000000031f650	mov	x23, #0x7ffffffffffffffc
000000000031f654	mov	x26, #0x3fffffffffffffff
000000000031f658	sub	x27, x29, #0xec
000000000031f65c	adrp	x24, 1669 ; 0x9a4000
000000000031f660	ldr	x24, [x24, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000031f664	ldr	x0, [sp, #0x10]
000000000031f668	add	x8, sp, #0x148
000000000031f66c	mov	x1, x20
000000000031f670	bl	__ZNK10ccRingInfo15GetRBlocksAtomsEi
000000000031f674	add	x1, sp, #0x148
000000000031f678	mov	x0, x22
000000000031f67c	bl	__ZNK5ccSet8ContainsERKS_
000000000031f680	tbz	w0, #0x0, 0x31f780
000000000031f684	add	x10, sp, #0xd8
000000000031f688	ldp	x9, x8, [x10, #0xd8]
000000000031f68c	cmp	x9, x8
000000000031f690	b.eq	0x31f6a4
000000000031f694	str	w20, [x9], #0x4
000000000031f698	add	x21, sp, #0xd8
000000000031f69c	str	x9, [x10, #0xd8]
000000000031f6a0	b	0x31f72c
000000000031f6a4	ldr	x0, [x10, #0xd0]
000000000031f6a8	sub	x8, x9, x0
000000000031f6ac	asr	x28, x8, #2
000000000031f6b0	add	x10, x28, #0x1
000000000031f6b4	lsr	x11, x10, #62
000000000031f6b8	cbnz	x11, 0x32021c
000000000031f6bc	asr	x11, x8, #1
000000000031f6c0	cmp	x11, x10
000000000031f6c4	csel	x10, x11, x10, hi
000000000031f6c8	cmp	x8, x23
000000000031f6cc	csel	x1, x10, x26, lo
000000000031f6d0	cbz	x1, 0x31f6ec
000000000031f6d4	mov	x0, x25
000000000031f6d8	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIiEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
000000000031f6dc	mov	x8, x0
000000000031f6e0	add	x10, sp, #0xd8
000000000031f6e4	ldp	x0, x9, [x10, #0xd0]
000000000031f6e8	b	0x31f6f0
000000000031f6ec	mov	x8, #0x0
000000000031f6f0	add	x10, x8, x28, lsl #2
000000000031f6f4	mov	x11, x10
000000000031f6f8	str	w20, [x11], #0x4
000000000031f6fc	cmp	x9, x0
000000000031f700	b.eq	0x31f710
000000000031f704	ldr	w12, [x9, #-0x4]!
000000000031f708	str	w12, [x10, #-0x4]!
000000000031f70c	b	0x31f6fc
000000000031f710	add	x8, x8, x1, lsl #2
000000000031f714	add	x9, sp, #0xd8
000000000031f718	stp	x10, x11, [x9, #0xd0]
000000000031f71c	add	x21, sp, #0xd8
000000000031f720	str	x8, [x9, #0xe0]
000000000031f724	cbz	x0, 0x31f72c
000000000031f728	bl	0x889280 ; symbol stub for: __ZdlPv
000000000031f72c	sub	x0, x29, #0xb8
000000000031f730	add	x1, sp, #0x148
000000000031f734	bl	__ZN5ccSetpLERKS_
000000000031f738	add	x0, sp, #0x148
000000000031f73c	mov	w1, #-0x1
000000000031f740	bl	__ZNK5ccSet7NextMemEi
000000000031f744	stur	w0, [x29, #-0xec]
000000000031f748	cmn	w0, #0x1
000000000031f74c	b.eq	0x31f780
000000000031f750	str	x27, [x21]
000000000031f754	sub	x0, x29, #0xd0
000000000031f758	sub	x1, x29, #0xec
000000000031f75c	add	x3, sp, #0xd8
000000000031f760	add	x4, sp, #0x80
000000000031f764	mov	x2, x24
000000000031f768	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000031f76c	str	w20, [x0, #0x20]
000000000031f770	ldur	w1, [x29, #-0xec]
000000000031f774	add	x0, sp, #0x148
000000000031f778	bl	__ZNK5ccSet7NextMemEi
000000000031f77c	b	0x31f744
000000000031f780	add	x0, sp, #0x148
000000000031f784	bl	__ZN5ccSetD1Ev
000000000031f788	add	w20, w20, #0x1
000000000031f78c	ldr	x0, [sp, #0x10]
000000000031f790	ldr	x8, [x0, #0x440]
000000000031f794	ldr	x9, [x0, #0x438]
000000000031f798	sub	x8, x8, x9
000000000031f79c	asr	x8, x8, #3
000000000031f7a0	mul	x8, x8, x19
000000000031f7a4	cmp	w20, w8
000000000031f7a8	b.lt	0x31f668
000000000031f7ac	ldr	x22, [sp, #0x18]
000000000031f7b0	add	x9, x22, #0x2e8
000000000031f7b4	str	x9, [sp, #0x8]
000000000031f7b8	add	x21, sp, #0xd8
000000000031f7bc	ldp	x10, x9, [x21, #0xd0]
000000000031f7c0	sub	x9, x9, x10
000000000031f7c4	cmp	x9, #0x8
000000000031f7c8	b.ne	0x31fa54
000000000031f7cc	add	x28, sp, #0xd8
000000000031f7d0	mov	x26, #0x0
000000000031f7d4	add	x24, x22, #0x2f8
000000000031f7d8	mov	w8, #0x1
000000000031f7dc	mov	w25, #0x18
000000000031f7e0	mov	x20, x8
000000000031f7e4	ldr	x9, [x22, #0x2f0]
000000000031f7e8	ldr	x8, [x22, #0x2f8]
000000000031f7ec	cmp	x9, x8
000000000031f7f0	b.hs	0x31f808
000000000031f7f4	add	x8, x9, #0x18
000000000031f7f8	stp	xzr, xzr, [x9, #0x8]
000000000031f7fc	str	xzr, [x9]
000000000031f800	str	x8, [x22, #0x2f0]
000000000031f804	b	0x31f8ac
000000000031f808	ldr	x10, [sp, #0x8]
000000000031f80c	ldr	x10, [x10]
000000000031f810	sub	x9, x9, x10
000000000031f814	asr	x9, x9, #3
000000000031f818	mov	x12, #-0x5555555555555556
000000000031f81c	movk	x12, #0xaaab
000000000031f820	mul	x19, x9, x12
000000000031f824	add	x9, x19, #0x1
000000000031f828	mov	x11, #-0x5555555555555556
000000000031f82c	movk	x11, #0xaaa, lsl #48
000000000031f830	cmp	x9, x11
000000000031f834	b.hi	0x320210
000000000031f838	sub	x8, x8, x10
000000000031f83c	asr	x8, x8, #3
000000000031f840	mul	x8, x8, x12
000000000031f844	lsl	x10, x8, #1
000000000031f848	cmp	x10, x9
000000000031f84c	csel	x9, x10, x9, hi
000000000031f850	mov	x10, #0x5555555555555555
000000000031f854	movk	x10, #0x555, lsl #48
000000000031f858	cmp	x8, x10
000000000031f85c	csel	x1, x9, x11, lo
000000000031f860	add	x21, sp, #0xd8
000000000031f864	str	x24, [x21, #0x90]
000000000031f868	mov	x0, x24
000000000031f86c	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorINS_6vectorIiNS1_IiEEEEEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS8_m
000000000031f870	madd	x8, x19, x25, x0
000000000031f874	stp	x0, x8, [x21, #0x70]
000000000031f878	madd	x9, x1, x25, x0
000000000031f87c	stp	x8, x9, [x21, #0x80]
000000000031f880	stp	xzr, xzr, [x8, #0x8]
000000000031f884	str	xzr, [x8]
000000000031f888	ldr	x8, [x21, #0x80]
000000000031f88c	add	x8, x8, #0x18
000000000031f890	add	x28, sp, #0xd8
000000000031f894	str	x8, [x21, #0x80]
000000000031f898	add	x1, sp, #0x148
000000000031f89c	ldr	x0, [sp, #0x8]
000000000031f8a0	bl	__ZNSt3__16vectorINS0_IiNS_9allocatorIiEEEENS1_IS3_EEE26__swap_out_circular_bufferERNS_14__split_bufferIS3_RS4_EE
000000000031f8a4	add	x0, sp, #0x148
000000000031f8a8	bl	__ZNSt3__114__split_bufferINS_6vectorIiNS_9allocatorIiEEEERNS2_IS4_EEED2Ev
000000000031f8ac	ldr	x8, [sp, #0x8]
000000000031f8b0	ldr	x8, [x8]
000000000031f8b4	madd	x22, x26, x25, x8
000000000031f8b8	ldr	x19, [x28, #0xd0]
000000000031f8bc	mov	x27, x22
000000000031f8c0	ldr	x9, [x27, #0x8]!
000000000031f8c4	mov	x23, x22
000000000031f8c8	ldr	x8, [x23, #0x10]!
000000000031f8cc	cmp	x9, x8
000000000031f8d0	b.eq	0x31f8e4
000000000031f8d4	ldr	w8, [x19, x26, lsl #2]
000000000031f8d8	str	w8, [x9], #0x4
000000000031f8dc	str	x9, [x27]
000000000031f8e0	b	0x31f974
000000000031f8e4	ldr	x0, [x22]
000000000031f8e8	sub	x8, x9, x0
000000000031f8ec	asr	x21, x8, #2
000000000031f8f0	add	x10, x21, #0x1
000000000031f8f4	lsr	x11, x10, #62
000000000031f8f8	cbnz	x11, 0x320204
000000000031f8fc	asr	x11, x8, #1
000000000031f900	cmp	x11, x10
000000000031f904	csel	x10, x11, x10, hi
000000000031f908	mov	x11, #0x7ffffffffffffffc
000000000031f90c	cmp	x8, x11
000000000031f910	mov	x8, #0x3fffffffffffffff
000000000031f914	csel	x1, x10, x8, lo
000000000031f918	cbz	x1, 0x31f934
000000000031f91c	mov	x0, x23
000000000031f920	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIiEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
000000000031f924	mov	x8, x0
000000000031f928	ldr	x9, [x27]
000000000031f92c	ldr	x0, [x22]
000000000031f930	b	0x31f938
000000000031f934	mov	x8, #0x0
; ... (truncated 665 instructions)
```

### `SNParentHydride::FindLowestBondLocants(ccSet const&)`

- **符号原名**：`__ZN15SNParentHydride21FindLowestBondLocantsERK5ccSet`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：859 行

```asm
000000000031b35c	stp	x28, x27, [sp, #-0x60]!
000000000031b360	stp	x26, x25, [sp, #0x10]
000000000031b364	stp	x24, x23, [sp, #0x20]
000000000031b368	stp	x22, x21, [sp, #0x30]
000000000031b36c	stp	x20, x19, [sp, #0x40]
000000000031b370	stp	x29, x30, [sp, #0x50]
000000000031b374	add	x29, sp, #0x50
000000000031b378	sub	sp, sp, #0x290
000000000031b37c	mov	x20, x1
000000000031b380	mov	x19, x0
000000000031b384	ldr	x8, [x0]
000000000031b388	ldr	x8, [x8, #0x1c8]
000000000031b38c	blr	x8
000000000031b390	ldr	x8, [x19, #0x30]
000000000031b394	ldr	w9, [x20, #0x50]
000000000031b398	cmp	x8, #0x2
000000000031b39c	ccmn	w9, #0x1, #0x4, hs
000000000031b3a0	b.eq	0x31bdac
000000000031b3a4	add	x8, x19, #0x20
000000000031b3a8	str	x8, [sp, #0x20]
000000000031b3ac	ldr	x21, [x19, #0x518]
000000000031b3b0	ldr	x8, [x19]
000000000031b3b4	ldr	x8, [x8, #0x30]
000000000031b3b8	mov	x0, x19
000000000031b3bc	blr	x8
000000000031b3c0	cbz	w0, 0x31b3e4
000000000031b3c4	ldr	x8, [x19]
000000000031b3c8	ldr	x8, [x8, #0xc8]
000000000031b3cc	mov	x0, x19
000000000031b3d0	blr	x8
000000000031b3d4	tbnz	w0, #0x0, 0x31b3e4
000000000031b3d8	ldr	w8, [x19, #0x1c8]
000000000031b3dc	cmp	w8, #0x68
000000000031b3e0	b.ne	0x31bdcc
000000000031b3e4	stp	xzr, xzr, [x29, #-0xc8]
000000000031b3e8	stur	xzr, [x29, #-0xb8]
000000000031b3ec	ldr	x8, [x19]
000000000031b3f0	ldr	x8, [x8, #0x1c8]
000000000031b3f4	mov	x0, x19
000000000031b3f8	blr	x8
000000000031b3fc	add	x9, x19, #0x28
000000000031b400	sub	x8, x29, #0xe0
000000000031b404	add	x10, x8, #0x10
000000000031b408	add	x8, x19, #0x308
000000000031b40c	stp	x10, x8, [sp, #0x30]
000000000031b410	add	x8, sp, #0x148
000000000031b414	add	x8, x8, #0x18
000000000031b418	stp	x8, x9, [sp, #0x8]
000000000031b41c	mov	x8, x9
000000000031b420	mov	x9, #-0x1
000000000031b424	str	x9, [sp, #0x18]
000000000031b428	ldr	x24, [x8]
000000000031b42c	ldr	x8, [x19]
000000000031b430	ldr	x8, [x8, #0x1c8]
000000000031b434	mov	x0, x19
000000000031b438	blr	x8
000000000031b43c	ldr	x8, [sp, #0x20]
000000000031b440	cmp	x24, x8
000000000031b444	b.eq	0x31badc
000000000031b448	stp	xzr, xzr, [x29, #-0xe0]
000000000031b44c	stur	xzr, [x29, #-0xd0]
000000000031b450	sub	x0, x29, #0xb0
000000000031b454	mov	w1, #-0x1
000000000031b458	bl	__ZN5ccSetC1Ei
000000000031b45c	add	x0, sp, #0x1a8
000000000031b460	mov	w1, #-0x1
000000000031b464	bl	__ZN5ccSetC1Ei
000000000031b468	mov	x22, x24
000000000031b46c	ldp	x28, x8, [x22, #0x18]!
000000000031b470	cmp	x28, x8
000000000031b474	b.eq	0x31b9e4
000000000031b478	mov	x23, #0x0
000000000031b47c	str	wzr, [sp, #0x2c]
000000000031b480	mov	w25, #-0x1
000000000031b484	ldr	w1, [x28]
000000000031b488	sub	x0, x29, #0xb0
000000000031b48c	mov	w2, #0x1
000000000031b490	bl	__ZN5ccSet6SetMemEib
000000000031b494	ldr	w8, [x28]
000000000031b498	str	w8, [sp, #0x1a4]
000000000031b49c	cmn	w25, #0x1
000000000031b4a0	b.eq	0x31b4fc
000000000031b4a4	ldr	w8, [x19, #0x1c8]
000000000031b4a8	cmp	w8, #0x68
000000000031b4ac	b.ne	0x31b6c4
000000000031b4b0	ldr	x8, [x19]
000000000031b4b4	ldr	x8, [x8, #0xf8]
000000000031b4b8	mov	x0, x19
000000000031b4bc	blr	x8
000000000031b4c0	ldr	w1, [sp, #0x1a4]
000000000031b4c4	bl	__ZNK5ccSet5IsMemEi
000000000031b4c8	cbz	w0, 0x31b6c4
000000000031b4cc	ldr	x8, [x19]
000000000031b4d0	ldr	x8, [x8, #0xf8]
000000000031b4d4	mov	x0, x19
000000000031b4d8	blr	x8
000000000031b4dc	mov	x1, x25
000000000031b4e0	bl	__ZNK5ccSet5IsMemEi
000000000031b4e4	tbnz	w0, #0x0, 0x31b6c4
000000000031b4e8	ldr	w8, [sp, #0x2c]
000000000031b4ec	tbz	w8, #0x0, 0x31b6ac
000000000031b4f0	ldr	x8, [x22]
000000000031b4f4	ldr	w25, [x8]
000000000031b4f8	b	0x31b6bc
000000000031b4fc	ldr	x8, [x19]
000000000031b500	ldr	x8, [x8, #0xc8]
000000000031b504	mov	x0, x19
000000000031b508	blr	x8
000000000031b50c	cbz	w0, 0x31b9d0
000000000031b510	ldr	x0, [x19, #0x518]
000000000031b514	add	x8, sp, #0x98
000000000031b518	add	x1, sp, #0x1a4
000000000031b51c	bl	__Z10ccAlpha_AARK10ccMoleculeRKi
000000000031b520	add	x8, sp, #0xf0
000000000031b524	add	x0, sp, #0x98
000000000031b528	ldr	x1, [sp, #0x38]
000000000031b52c	bl	__ZNK5ccSetanERKS_
000000000031b530	ldr	x0, [x19, #0x518]
000000000031b534	mov	w1, #0x0
000000000031b538	bl	__ZNK10ccMolecule11GetRingInfoEN10ccRingInfo14PerceptionTypeE
000000000031b53c	mov	x25, x0
000000000031b540	ldr	x0, [x19, #0x518]
000000000031b544	mov	w1, #0x0
000000000031b548	bl	__ZNK10ccMolecule11GetRingInfoEN10ccRingInfo14PerceptionTypeE
000000000031b54c	ldr	w1, [sp, #0x1a4]
000000000031b550	bl	__ZNK10ccRingInfo14GetAtomsRBlockEi
000000000031b554	mov	x1, x0
000000000031b558	add	x8, sp, #0x40
000000000031b55c	mov	x0, x25
000000000031b560	bl	__ZNK10ccRingInfo15GetRBlocksAtomsEi
000000000031b564	add	x8, sp, #0x148
000000000031b568	add	x0, sp, #0xf0
000000000031b56c	add	x1, sp, #0x40
000000000031b570	bl	__ZNK5ccSetmiERKS_
000000000031b574	add	x0, sp, #0x40
000000000031b578	bl	__ZN5ccSetD1Ev
000000000031b57c	add	x0, sp, #0xf0
000000000031b580	bl	__ZN5ccSetD1Ev
000000000031b584	add	x0, sp, #0x98
000000000031b588	bl	__ZN5ccSetD1Ev
000000000031b58c	ldr	w8, [sp, #0x198]
000000000031b590	cmn	w8, #0x1
000000000031b594	b.eq	0x31b9c8
000000000031b598	add	x0, sp, #0x148
000000000031b59c	mov	w1, #-0x1
000000000031b5a0	bl	__ZNK5ccSet7NextMemEi
000000000031b5a4	mov	x25, x0
000000000031b5a8	cmn	w25, #0x1
000000000031b5ac	b.eq	0x31b9c8
000000000031b5b0	ldr	x0, [x19, #0x518]
000000000031b5b4	ldr	w1, [sp, #0x1a4]
000000000031b5b8	mov	x2, x25
000000000031b5bc	bl	__Z10ccFindBondRK10ccMoleculeii
000000000031b5c0	mov	x26, x0
000000000031b5c4	cmn	w0, #0x1
000000000031b5c8	b.eq	0x31b698
000000000031b5cc	add	x0, sp, #0x1a8
000000000031b5d0	mov	x1, x26
000000000031b5d4	bl	__ZNK5ccSet5IsMemEi
000000000031b5d8	tbnz	w0, #0x0, 0x31b698
000000000031b5dc	mov	x0, x20
000000000031b5e0	mov	x1, x26
000000000031b5e4	bl	__ZNK5ccSet5IsMemEi
000000000031b5e8	cbz	w0, 0x31b698
000000000031b5ec	ldp	x9, x8, [x29, #-0xd8]
000000000031b5f0	cmp	x9, x8
000000000031b5f4	b.eq	0x31b604
000000000031b5f8	str	w23, [x9], #0x4
000000000031b5fc	stur	x9, [x29, #-0xd8]
000000000031b600	b	0x31b688
000000000031b604	ldur	x0, [x29, #-0xe0]
000000000031b608	sub	x8, x9, x0
000000000031b60c	asr	x27, x8, #2
000000000031b610	add	x10, x27, #0x1
000000000031b614	lsr	x11, x10, #62
000000000031b618	cbnz	x11, 0x31bf04
000000000031b61c	asr	x11, x8, #1
000000000031b620	cmp	x11, x10
000000000031b624	csel	x10, x11, x10, hi
000000000031b628	mov	x11, #0x7ffffffffffffffc
000000000031b62c	cmp	x8, x11
000000000031b630	mov	x8, #0x3fffffffffffffff
000000000031b634	csel	x1, x10, x8, lo
000000000031b638	cbz	x1, 0x31b650
000000000031b63c	ldr	x0, [sp, #0x30]
000000000031b640	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIiEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
000000000031b644	mov	x8, x0
000000000031b648	ldp	x0, x9, [x29, #-0xe0]
000000000031b64c	b	0x31b654
000000000031b650	mov	x8, #0x0
000000000031b654	add	x10, x8, x27, lsl #2
000000000031b658	mov	x11, x10
000000000031b65c	str	w23, [x11], #0x4
000000000031b660	cmp	x9, x0
000000000031b664	b.eq	0x31b674
000000000031b668	ldr	w12, [x9, #-0x4]!
000000000031b66c	str	w12, [x10, #-0x4]!
000000000031b670	b	0x31b660
000000000031b674	add	x8, x8, x1, lsl #2
000000000031b678	stp	x10, x11, [x29, #-0xe0]
000000000031b67c	stur	x8, [x29, #-0xd0]
000000000031b680	cbz	x0, 0x31b688
000000000031b684	bl	0x889280 ; symbol stub for: __ZdlPv
000000000031b688	add	x0, sp, #0x1a8
000000000031b68c	mov	x1, x26
000000000031b690	mov	w2, #0x1
000000000031b694	bl	__ZN5ccSet6SetMemEib
000000000031b698	add	x0, sp, #0x148
000000000031b69c	mov	x1, x25
000000000031b6a0	bl	__ZNK5ccSet7NextMemEi
000000000031b6a4	mov	x25, x0
000000000031b6a8	b	0x31b5a8
000000000031b6ac	sub	x28, x28, #0x4
000000000031b6b0	ldr	x8, [x22]
000000000031b6b4	ldr	w8, [x8]
000000000031b6b8	str	w8, [sp, #0x1a4]
000000000031b6bc	mov	w8, #0x1
000000000031b6c0	str	w8, [sp, #0x2c]
000000000031b6c4	ldr	w2, [sp, #0x1a4]
000000000031b6c8	mov	x0, x21
000000000031b6cc	mov	x1, x25
000000000031b6d0	bl	__Z10ccFindBondRK10ccMoleculeii
000000000031b6d4	mov	x26, x0
000000000031b6d8	cmn	w0, #0x1
000000000031b6dc	b.eq	0x31b79c
000000000031b6e0	add	x0, sp, #0x1a8
000000000031b6e4	mov	x1, x26
000000000031b6e8	mov	w2, #0x1
000000000031b6ec	bl	__ZN5ccSet6SetMemEib
000000000031b6f0	mov	x0, x20
000000000031b6f4	mov	x1, x26
000000000031b6f8	bl	__ZNK5ccSet5IsMemEi
000000000031b6fc	tbz	w0, #0x0, 0x31b79c
000000000031b700	ldp	x9, x8, [x29, #-0xd8]
000000000031b704	cmp	x9, x8
000000000031b708	b.eq	0x31b718
000000000031b70c	str	w23, [x9], #0x4
000000000031b710	stur	x9, [x29, #-0xd8]
000000000031b714	b	0x31b79c
000000000031b718	ldur	x0, [x29, #-0xe0]
000000000031b71c	sub	x8, x9, x0
000000000031b720	asr	x26, x8, #2
000000000031b724	add	x10, x26, #0x1
000000000031b728	lsr	x11, x10, #62
000000000031b72c	cbnz	x11, 0x31bf10
000000000031b730	asr	x11, x8, #1
000000000031b734	cmp	x11, x10
000000000031b738	csel	x10, x11, x10, hi
000000000031b73c	mov	x11, #0x7ffffffffffffffc
000000000031b740	cmp	x8, x11
; ... (truncated 609 instructions)
```

### `SNParentHydride::GetGroupsOfRingBlocks(std::__1::vector<ccSet, std::__1::allocator<ccSet>>&) const`

- **符号原名**：`__ZNK15SNParentHydride21GetGroupsOfRingBlocksERNSt3__16vectorI5ccSetNS0_9allocatorIS2_EEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：350 行

```asm
000000000031efd8	stp	x28, x27, [sp, #-0x60]!
000000000031efdc	stp	x26, x25, [sp, #0x10]
000000000031efe0	stp	x24, x23, [sp, #0x20]
000000000031efe4	stp	x22, x21, [sp, #0x30]
000000000031efe8	stp	x20, x19, [sp, #0x40]
000000000031efec	stp	x29, x30, [sp, #0x50]
000000000031eff0	add	x29, sp, #0x50
000000000031eff4	sub	sp, sp, #0x230
000000000031eff8	mov	x20, x1
000000000031effc	mov	x23, x0
000000000031f000	ldr	x0, [x0, #0x518]
000000000031f004	str	x0, [sp, #0x18]
000000000031f008	mov	w1, #0x0
000000000031f00c	bl	__ZNK10ccMolecule11GetRingInfoEN10ccRingInfo14PerceptionTypeE
000000000031f010	mov	x21, x0
000000000031f014	sub	x0, x29, #0xc0
000000000031f018	mov	w1, #-0x1
000000000031f01c	bl	__ZN5ccSetC1Ei
000000000031f020	ldr	x8, [x21, #0x440]
000000000031f024	ldr	x9, [x21, #0x438]
000000000031f028	sub	x8, x8, x9
000000000031f02c	lsr	x8, x8, #3
000000000031f030	mov	w19, #0x8ba3
000000000031f034	movk	w19, #0xba2e, lsl #16
000000000031f038	mul	w8, w8, w19
000000000031f03c	cmp	w8, #0x1
000000000031f040	b.lt	0x31f0bc
000000000031f044	mov	w22, #0x0
000000000031f048	add	x24, x23, #0x360
000000000031f04c	add	x8, sp, #0x168
000000000031f050	mov	x0, x21
000000000031f054	mov	x1, x22
000000000031f058	bl	__ZNK10ccRingInfo15GetRBlocksBondsEi
000000000031f05c	add	x1, sp, #0x168
000000000031f060	mov	x0, x24
000000000031f064	bl	__ZNK5ccSet8ContainsERKS_
000000000031f068	mov	x25, x0
000000000031f06c	add	x0, sp, #0x168
000000000031f070	bl	__ZN5ccSetD1Ev
000000000031f074	cbz	w25, 0x31f09c
000000000031f078	add	x8, sp, #0x168
000000000031f07c	mov	x0, x21
000000000031f080	mov	x1, x22
000000000031f084	bl	__ZNK10ccRingInfo15GetRBlocksBondsEi
000000000031f088	sub	x0, x29, #0xc0
000000000031f08c	add	x1, sp, #0x168
000000000031f090	bl	__ZN5ccSetpLERKS_
000000000031f094	add	x0, sp, #0x168
000000000031f098	bl	__ZN5ccSetD1Ev
000000000031f09c	add	w22, w22, #0x1
000000000031f0a0	ldr	x8, [x21, #0x440]
000000000031f0a4	ldr	x9, [x21, #0x438]
000000000031f0a8	sub	x8, x8, x9
000000000031f0ac	lsr	x8, x8, #3
000000000031f0b0	mul	w8, w8, w19
000000000031f0b4	cmp	w22, w8
000000000031f0b8	b.lt	0x31f04c
000000000031f0bc	str	x20, [sp]
000000000031f0c0	add	x22, x23, #0x360
000000000031f0c4	sub	x0, x29, #0xc0
000000000031f0c8	mov	x1, x22
000000000031f0cc	bl	__ZN5ccSetaNERKS_
000000000031f0d0	add	x26, sp, #0xd8
000000000031f0d4	add	x8, sp, #0x150
000000000031f0d8	stp	xzr, xzr, [x26, #0x80]
000000000031f0dc	add	x20, x8, #0x8
000000000031f0e0	str	x20, [x26, #0x78]
000000000031f0e4	add	x23, x23, #0x308
000000000031f0e8	mov	x0, x23
000000000031f0ec	mov	w1, #-0x1
000000000031f0f0	bl	__ZNK5ccSet7NextMemEi
000000000031f0f4	mov	x24, x0
000000000031f0f8	add	x19, sp, #0x80
000000000031f0fc	adrp	x25, 1669 ; 0x9a4000
000000000031f100	ldr	x25, [x25, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000031f104	cmn	w24, #0x1
000000000031f108	b.eq	0x31f188
000000000031f10c	add	x8, sp, #0x168
000000000031f110	mov	x0, x21
000000000031f114	mov	x1, x24
000000000031f118	bl	__ZNK10ccRingInfo15GetAtomsRBlocksEi
000000000031f11c	add	x0, sp, #0x168
000000000031f120	mov	w1, #-0x1
000000000031f124	bl	__ZNK5ccSet7NextMemEi
000000000031f128	str	w0, [sp, #0x80]
000000000031f12c	cmn	w0, #0x1
000000000031f130	b.eq	0x31f16c
000000000031f134	str	x19, [x26]
000000000031f138	add	x0, sp, #0x150
000000000031f13c	add	x1, sp, #0x80
000000000031f140	add	x3, sp, #0xd8
000000000031f144	add	x4, sp, #0x28
000000000031f148	mov	x2, x25
000000000031f14c	bl	__ZNSt3__16__treeINS_12__value_typeIi5ccSetEENS_19__map_value_compareIiS3_NS_4lessIiEELb1EEENS_9allocatorIS3_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSF_IJEEEEEENS_4pairINS_15__tree_iteratorIS3_PNS_11__tree_nodeIS3_PvEElEEbEERKT_DpOT0_
000000000031f150	add	x0, x0, #0x28
000000000031f154	add	x1, sp, #0x168
000000000031f158	bl	__ZN5ccSetpLERKS_
000000000031f15c	ldr	w1, [sp, #0x80]
000000000031f160	add	x0, sp, #0x168
000000000031f164	bl	__ZNK5ccSet7NextMemEi
000000000031f168	b	0x31f128
000000000031f16c	add	x0, sp, #0x168
000000000031f170	bl	__ZN5ccSetD1Ev
000000000031f174	mov	x0, x23
000000000031f178	mov	x1, x24
000000000031f17c	bl	__ZNK5ccSet7NextMemEi
000000000031f180	mov	x24, x0
000000000031f184	b	0x31f104
000000000031f188	add	x8, sp, #0x168
000000000031f18c	sub	x1, x29, #0xc0
000000000031f190	mov	x0, x22
000000000031f194	bl	__ZNK5ccSetmiERKS_
000000000031f198	stp	xzr, xzr, [x26, #0x58]
000000000031f19c	str	xzr, [x26, #0x68]
000000000031f1a0	add	x0, sp, #0x168
000000000031f1a4	mov	w1, #-0x1
000000000031f1a8	bl	__ZNK5ccSet7NextMemEi
000000000031f1ac	adrp	x22, 1669 ; 0x9a4000
000000000031f1b0	ldr	x22, [x22, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000031f1b4	stp	x20, x21, [sp, #0x8]
000000000031f1b8	str	w0, [sp, #0x14c]
000000000031f1bc	cmn	w0, #0x1
000000000031f1c0	b.eq	0x31f414
000000000031f1c4	add	x8, sp, #0xd8
000000000031f1c8	add	x1, sp, #0x14c
000000000031f1cc	ldr	x0, [sp, #0x18]
000000000031f1d0	bl	__Z10ccAlpha_BARK10ccMoleculeRKi
000000000031f1d4	add	x0, sp, #0xd8
000000000031f1d8	mov	w1, #-0x1
000000000031f1dc	bl	__ZNK5ccSet7NextMemEi
000000000031f1e0	mov	x1, x0
000000000031f1e4	add	x8, sp, #0x80
000000000031f1e8	mov	x0, x21
000000000031f1ec	bl	__ZNK10ccRingInfo15GetAtomsRBlocksEi
000000000031f1f0	add	x0, sp, #0xd8
000000000031f1f4	bl	__ZNK5ccSet7LastMemEv
000000000031f1f8	mov	x1, x0
000000000031f1fc	add	x8, sp, #0x28
000000000031f200	mov	x0, x21
000000000031f204	bl	__ZNK10ccRingInfo15GetAtomsRBlocksEi
000000000031f208	add	x0, sp, #0x80
000000000031f20c	mov	w1, #-0x1
000000000031f210	bl	__ZNK5ccSet7NextMemEi
000000000031f214	ldr	x11, [x26, #0x80]
000000000031f218	cbz	x11, 0x31f260
000000000031f21c	mov	x27, x20
000000000031f220	mov	x8, x11
000000000031f224	mov	x9, x27
000000000031f228	ldr	w10, [x11, #0x20]
000000000031f22c	add	x11, x11, #0x8
000000000031f230	cmp	w10, w0
000000000031f234	csel	x11, x11, x8, lt
000000000031f238	csel	x27, x27, x8, lt
000000000031f23c	ldr	x11, [x11]
000000000031f240	cbnz	x11, 0x31f220
000000000031f244	cmp	x27, x20
000000000031f248	b.eq	0x31f260
000000000031f24c	cmp	w10, w0
000000000031f250	csel	x8, x9, x8, lt
000000000031f254	ldr	w8, [x8, #0x20]
000000000031f258	cmp	w0, w8
000000000031f25c	b.ge	0x31f264
000000000031f260	mov	x27, x20
000000000031f264	add	x0, sp, #0x28
000000000031f268	mov	w1, #-0x1
000000000031f26c	bl	__ZNK5ccSet7NextMemEi
000000000031f270	ldr	x11, [x26, #0x80]
000000000031f274	cbz	x11, 0x31f2bc
000000000031f278	mov	x19, x20
000000000031f27c	mov	x8, x11
000000000031f280	mov	x9, x19
000000000031f284	ldr	w10, [x11, #0x20]
000000000031f288	add	x11, x11, #0x8
000000000031f28c	cmp	w10, w0
000000000031f290	csel	x11, x11, x8, lt
000000000031f294	csel	x19, x19, x8, lt
000000000031f298	ldr	x11, [x11]
000000000031f29c	cbnz	x11, 0x31f27c
000000000031f2a0	cmp	x19, x20
000000000031f2a4	b.eq	0x31f2bc
000000000031f2a8	cmp	w10, w0
000000000031f2ac	csel	x8, x9, x8, lt
000000000031f2b0	ldr	w8, [x8, #0x20]
000000000031f2b4	cmp	w0, w8
000000000031f2b8	b.ge	0x31f2c0
000000000031f2bc	mov	x19, x20
000000000031f2c0	ldp	x8, x9, [x26, #0x58]
000000000031f2c4	cmp	x9, x8
000000000031f2c8	b.eq	0x31f3cc
000000000031f2cc	mov	x20, #0x0
000000000031f2d0	mov	x21, #0x0
000000000031f2d4	mov	w25, #0x0
000000000031f2d8	mov	w28, #0x0
000000000031f2dc	add	x23, x27, #0x28
000000000031f2e0	add	x24, x19, #0x28
000000000031f2e4	add	x0, x8, x20
000000000031f2e8	mov	x1, x23
000000000031f2ec	bl	__ZNK5ccSet10IntersectsERKS_
000000000031f2f0	cbz	w0, 0x31f338
000000000031f2f4	add	x0, sp, #0x80
000000000031f2f8	mov	w1, #-0x1
000000000031f2fc	bl	__ZNK5ccSet7NextMemEi
000000000031f300	str	w0, [sp, #0x24]
000000000031f304	add	x8, sp, #0x24
000000000031f308	str	x8, [x26, #0x148]
000000000031f30c	add	x0, sp, #0x150
000000000031f310	add	x1, sp, #0x24
000000000031f314	sub	x3, x29, #0x60
000000000031f318	sub	x4, x29, #0x68
000000000031f31c	mov	x2, x22
000000000031f320	bl	__ZNSt3__16__treeINS_12__value_typeIi5ccSetEENS_19__map_value_compareIiS3_NS_4lessIiEELb1EEENS_9allocatorIS3_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJOiEEENSF_IJEEEEEENS_4pairINS_15__tree_iteratorIS3_PNS_11__tree_nodeIS3_PvEElEEbEERKT_DpOT0_
000000000031f324	add	x1, x0, #0x28
000000000031f328	ldr	x8, [x26, #0x58]
000000000031f32c	add	x0, x8, x20
000000000031f330	bl	__ZN5ccSetpLERKS_
000000000031f334	mov	w28, #0x1
000000000031f338	ldr	x8, [x26, #0x58]
000000000031f33c	add	x0, x8, x20
000000000031f340	mov	x1, x24
000000000031f344	bl	__ZNK5ccSet10IntersectsERKS_
000000000031f348	cbz	w0, 0x31f390
000000000031f34c	add	x0, sp, #0x28
000000000031f350	mov	w1, #-0x1
000000000031f354	bl	__ZNK5ccSet7NextMemEi
000000000031f358	str	w0, [sp, #0x24]
000000000031f35c	add	x8, sp, #0x24
000000000031f360	str	x8, [x26, #0x148]
000000000031f364	add	x0, sp, #0x150
000000000031f368	add	x1, sp, #0x24
000000000031f36c	sub	x3, x29, #0x60
000000000031f370	sub	x4, x29, #0x68
000000000031f374	mov	x2, x22
000000000031f378	bl	__ZNSt3__16__treeINS_12__value_typeIi5ccSetEENS_19__map_value_compareIiS3_NS_4lessIiEELb1EEENS_9allocatorIS3_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJOiEEENSF_IJEEEEEENS_4pairINS_15__tree_iteratorIS3_PNS_11__tree_nodeIS3_PvEElEEbEERKT_DpOT0_
000000000031f37c	add	x1, x0, #0x28
000000000031f380	ldr	x8, [x26, #0x58]
000000000031f384	add	x0, x8, x20
000000000031f388	bl	__ZN5ccSetpLERKS_
000000000031f38c	mov	w25, #0x1
000000000031f390	add	x21, x21, #0x1
000000000031f394	ldp	x8, x9, [x26, #0x58]
000000000031f398	sub	x9, x9, x8
000000000031f39c	asr	x9, x9, #3
000000000031f3a0	mov	x10, #0x8ba3
000000000031f3a4	movk	x10, #0xba2e, lsl #16
000000000031f3a8	movk	x10, #0xa2e8, lsl #32
000000000031f3ac	movk	x10, #0x2e8b, lsl #48
000000000031f3b0	mul	x9, x9, x10
000000000031f3b4	add	x20, x20, #0x58
000000000031f3b8	cmp	x9, x21
000000000031f3bc	b.hi	0x31f2e4
; ... (truncated 100 instructions)
```

### `SNParentHydride::GetParentAtomLocant(int const&, bool) const`

- **符号原名**：`__ZNK15SNParentHydride19GetParentAtomLocantERKib`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：348 行

```asm
0000000000321178	sub	sp, sp, #0x130
000000000032117c	stp	x28, x27, [sp, #0xe0]
0000000000321180	stp	x24, x23, [sp, #0xf0]
0000000000321184	stp	x22, x21, [sp, #0x100]
0000000000321188	stp	x20, x19, [sp, #0x110]
000000000032118c	stp	x29, x30, [sp, #0x120]
0000000000321190	add	x29, sp, #0x120
0000000000321194	mov	x22, x2
0000000000321198	mov	x21, x1
000000000032119c	mov	x20, x0
00000000003211a0	mov	x19, x8
00000000003211a4	ldr	x8, [x0]
00000000003211a8	ldr	x8, [x8, #0x1c8]
00000000003211ac	blr	x8
00000000003211b0	ldr	x8, [x20, #0x30]
00000000003211b4	cbz	x8, 0x3212a4
00000000003211b8	mov	x0, x20
00000000003211bc	bl	__ZNK15SNParentHydride17GetNumberingOrderEv
00000000003211c0	ldr	w2, [x21]
00000000003211c4	add	x8, sp, #0x70
00000000003211c8	mov	x1, x20
00000000003211cc	bl	__ZNK24SNHydrideNumberingChoice13GetAtomLocantEPK15SNParentHydridei
00000000003211d0	add	x8, sp, #0x58
00000000003211d4	stp	x8, x8, [sp, #0x58]
00000000003211d8	str	xzr, [sp, #0x68]
00000000003211dc	add	x0, sp, #0x58
00000000003211e0	add	x1, sp, #0x70
00000000003211e4	bl	__ZNSt3__14listI8SNLocantNS_9allocatorIS1_EEE9push_backERKS1_
00000000003211e8	ldrb	w8, [sp, #0x97]
00000000003211ec	sxtb	w9, w8
00000000003211f0	ldr	x10, [sp, #0x88]
00000000003211f4	cmp	w9, #0x0
00000000003211f8	csel	x8, x10, x8, lt
00000000003211fc	cbz	x8, 0x32157c
0000000000321200	ldr	w8, [sp, #0x78]
0000000000321204	tbz	w8, #0x1f, 0x32157c
0000000000321208	ldr	x8, [x20, #0x558]
000000000032120c	ldr	x9, [x20, #0x550]
0000000000321210	sub	x8, x8, x9
0000000000321214	lsr	x8, x8, #3
0000000000321218	cmp	w8, #0x1
000000000032121c	b.lt	0x321320
0000000000321220	ldr	w1, [x21]
0000000000321224	mov	x0, x20
0000000000321228	bl	__ZNK15SNParentHydride32GetMultiplicativeEquivalentAtomsEi
000000000032122c	mov	x21, x0
0000000000321230	ldr	x22, [x21], #0x8
0000000000321234	cmp	x22, x21
0000000000321238	b.eq	0x32157c
000000000032123c	mov	x0, x20
0000000000321240	bl	__ZNK15SNParentHydride17GetNumberingOrderEv
0000000000321244	ldr	w2, [x22, #0x1c]
0000000000321248	mov	x8, sp
000000000032124c	mov	x1, x20
0000000000321250	bl	__ZNK24SNHydrideNumberingChoice13GetAtomLocantEPK15SNParentHydridei
0000000000321254	add	x0, sp, #0x58
0000000000321258	mov	x1, sp
000000000032125c	bl	__ZNSt3__14listI8SNLocantNS_9allocatorIS1_EEE9push_backEOS1_
0000000000321260	mov	x0, sp
0000000000321264	bl	__ZN8SNLocantD2Ev
0000000000321268	ldr	x9, [x22, #0x8]
000000000032126c	cbz	x9, 0x321280
0000000000321270	mov	x8, x9
0000000000321274	ldr	x9, [x9]
0000000000321278	cbnz	x9, 0x321270
000000000032127c	b	0x321294
0000000000321280	ldr	x8, [x22, #0x10]
0000000000321284	ldr	x9, [x8]
0000000000321288	cmp	x9, x22
000000000032128c	mov	x22, x8
0000000000321290	b.ne	0x321280
0000000000321294	mov	x22, x8
0000000000321298	cmp	x8, x21
000000000032129c	b.ne	0x32123c
00000000003212a0	b	0x32157c
00000000003212a4	adrp	x1, 1524 ; 0x915000
00000000003212a8	add	x1, x1, #0x2f9 ; literal pool for: ""
00000000003212ac	sub	x0, x29, #0x58
00000000003212b0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003212b4	movi.2d	v0, #0xffffffffffffffff
00000000003212b8	str	d0, [x19]
00000000003212bc	mov	w8, #-0x1
00000000003212c0	str	w8, [x19, #0x8]
00000000003212c4	add	x0, x19, #0x10
00000000003212c8	ldursb	w8, [x29, #-0x41]
00000000003212cc	tbnz	w8, #0x1f, 0x3212f4
00000000003212d0	ldur	q0, [x29, #-0x58]
00000000003212d4	str	q0, [x0]
00000000003212d8	ldur	x8, [x29, #-0x48]
00000000003212dc	str	x8, [x0, #0x10]
00000000003212e0	movi.2d	v0, #0000000000000000
00000000003212e4	stur	q0, [x19, #0x28]
00000000003212e8	stur	q0, [x19, #0x38]
00000000003212ec	stur	q0, [x19, #0x48]
00000000003212f0	b	0x32163c
00000000003212f4	ldp	x1, x2, [x29, #-0x58]
00000000003212f8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000003212fc	ldursb	w8, [x29, #-0x41]
0000000000321300	movi.2d	v0, #0000000000000000
0000000000321304	stur	q0, [x19, #0x28]
0000000000321308	stur	q0, [x19, #0x38]
000000000032130c	stur	q0, [x19, #0x48]
0000000000321310	tbz	w8, #0x1f, 0x32163c
0000000000321314	ldur	x0, [x29, #-0x58]
0000000000321318	bl	0x889280 ; symbol stub for: __ZdlPv
000000000032131c	b	0x32163c
0000000000321320	ldr	x8, [x20]
0000000000321324	ldr	x8, [x8, #0xc8]
0000000000321328	mov	x0, x20
000000000032132c	blr	x8
0000000000321330	and	w8, w0, w22
0000000000321334	cmp	w8, #0x1
0000000000321338	b.ne	0x32157c
000000000032133c	ldr	w1, [x21]
0000000000321340	ldr	x8, [x20]
0000000000321344	ldr	x8, [x8, #0x160]
0000000000321348	mov	x0, x20
000000000032134c	blr	x8
0000000000321350	mov	x22, x0
0000000000321354	ldr	w1, [x21]
0000000000321358	ldr	x8, [x20]
000000000032135c	ldr	x8, [x8, #0x160]
0000000000321360	mov	x0, x20
0000000000321364	blr	x8
0000000000321368	mov	x0, x22
000000000032136c	mov	w1, #-0x1
0000000000321370	bl	__ZNK5ccSet7NextMemEi
0000000000321374	mov	x22, x0
0000000000321378	cmn	w22, #0x1
000000000032137c	b.eq	0x32157c
0000000000321380	ldr	w8, [x21]
0000000000321384	mov	x1, x22
0000000000321388	cmp	w22, w8
000000000032138c	b.eq	0x321548
0000000000321390	mov	x0, x20
0000000000321394	bl	__ZNK15SNParentHydride17GetNumberingOrderEv
0000000000321398	mov	x8, sp
000000000032139c	mov	x1, x20
00000000003213a0	mov	x2, x22
00000000003213a4	bl	__ZNK24SNHydrideNumberingChoice13GetAtomLocantEPK15SNParentHydridei
00000000003213a8	mov	x0, sp
00000000003213ac	bl	__ZNK8SNLocant3GetEv
00000000003213b0	ldrb	w8, [x0, #0x17]
00000000003213b4	sxtb	w9, w8
00000000003213b8	cmp	w9, #0x0
00000000003213bc	ldp	x10, x9, [x0]
00000000003213c0	csel	x2, x9, x8, lt
00000000003213c4	csel	x23, x10, x0, lt
00000000003213c8	cmp	x2, #0x1
00000000003213cc	b.lt	0x321418
00000000003213d0	add	x24, x23, x2
00000000003213d4	mov	x0, x23
00000000003213d8	mov	w1, #0x27
00000000003213dc	bl	0x889670 ; symbol stub for: _memchr
00000000003213e0	cbz	x0, 0x321418
00000000003213e4	ldrb	w8, [x0]
00000000003213e8	cmp	w8, #0x27
00000000003213ec	b.eq	0x321404
00000000003213f0	add	x0, x0, #0x1
00000000003213f4	sub	x2, x24, x0
00000000003213f8	cmp	x2, #0x1
00000000003213fc	b.ge	0x3213d8
0000000000321400	b	0x321418
0000000000321404	cmp	x0, x24
0000000000321408	b.eq	0x321418
000000000032140c	sub	x8, x0, x23
0000000000321410	cmn	x8, #0x1
0000000000321414	b.ne	0x32153c
0000000000321418	mov	x0, sp
000000000032141c	bl	__ZNK8SNLocant3GetEv
0000000000321420	mov	x23, x0
0000000000321424	add	x0, sp, #0x70
0000000000321428	bl	__ZNK8SNLocant3GetEv
000000000032142c	ldrb	w8, [x23, #0x17]
0000000000321430	sxtb	w9, w8
0000000000321434	ldr	x10, [x23, #0x8]
0000000000321438	cmp	w9, #0x0
000000000032143c	csel	x2, x10, x8, lt
0000000000321440	ldrb	w10, [x0, #0x17]
0000000000321444	sxtb	w9, w10
0000000000321448	ldr	x11, [x0, #0x8]
000000000032144c	cmp	w9, #0x0
0000000000321450	csel	x10, x11, x10, lt
0000000000321454	cmp	x2, x10
0000000000321458	b.ne	0x3214a4
000000000032145c	ldr	x10, [x0]
0000000000321460	cmp	w9, #0x0
0000000000321464	csel	x1, x10, x0, lt
0000000000321468	tbnz	w8, #0x7, 0x321498
000000000032146c	cbz	x2, 0x32153c
0000000000321470	sub	x8, x8, #0x1
0000000000321474	ldrb	w9, [x23], #0x1
0000000000321478	ldrb	w10, [x1], #0x1
000000000032147c	cmp	w9, w10
0000000000321480	ccmp	x8, #0x0, #0x4, eq
0000000000321484	sub	x8, x8, #0x1
0000000000321488	b.ne	0x321474
000000000032148c	cmp	w9, w10
0000000000321490	b.ne	0x3214a4
0000000000321494	b	0x32153c
0000000000321498	ldr	x0, [x23]
000000000032149c	bl	0x88967c ; symbol stub for: _memcmp
00000000003214a0	cbz	w0, 0x32153c
00000000003214a4	ldr	w8, [sp]
00000000003214a8	ldr	w9, [sp, #0x70]
00000000003214ac	cmp	w8, w9
00000000003214b0	b.ne	0x32153c
00000000003214b4	mov	x0, sp
00000000003214b8	bl	__ZNK8SNLocant21GetPrimelessAppendageEv
00000000003214bc	mov	x23, x0
00000000003214c0	add	x0, sp, #0x70
00000000003214c4	bl	__ZNK8SNLocant21GetPrimelessAppendageEv
00000000003214c8	ldrb	w8, [x23, #0x17]
00000000003214cc	sxtb	w9, w8
00000000003214d0	ldr	x10, [x23, #0x8]
00000000003214d4	cmp	w9, #0x0
00000000003214d8	csel	x2, x10, x8, lt
00000000003214dc	ldrb	w10, [x0, #0x17]
00000000003214e0	sxtb	w9, w10
00000000003214e4	ldr	x11, [x0, #0x8]
00000000003214e8	cmp	w9, #0x0
00000000003214ec	csel	x10, x11, x10, lt
00000000003214f0	cmp	x2, x10
00000000003214f4	b.ne	0x32153c
00000000003214f8	ldr	x10, [x0]
00000000003214fc	cmp	w9, #0x0
0000000000321500	csel	x1, x10, x0, lt
0000000000321504	tbnz	w8, #0x7, 0x321530
0000000000321508	cbz	x2, 0x321568
000000000032150c	ldrb	w9, [x23]
0000000000321510	ldrb	w10, [x1]
0000000000321514	cmp	w9, w10
0000000000321518	b.ne	0x32153c
000000000032151c	add	x23, x23, #0x1
0000000000321520	add	x1, x1, #0x1
0000000000321524	subs	x8, x8, #0x1
0000000000321528	b.ne	0x32150c
000000000032152c	b	0x321568
0000000000321530	ldr	x0, [x23]
0000000000321534	bl	0x88967c ; symbol stub for: _memcmp
0000000000321538	cbz	w0, 0x321568
000000000032153c	mov	x0, sp
0000000000321540	bl	__ZN8SNLocantD2Ev
0000000000321544	ldr	w1, [x21]
0000000000321548	ldr	x8, [x20]
000000000032154c	ldr	x8, [x8, #0x160]
0000000000321550	mov	x0, x20
0000000000321554	blr	x8
0000000000321558	mov	x1, x22
000000000032155c	bl	__ZNK5ccSet7NextMemEi
; ... (truncated 98 instructions)
```

### `SNParentHydride::FindLowestSubstituentLocants(std::__1::list<SNLocant, std::__1::allocator<SNLocant>>*)`

- **符号原名**：`__ZN15SNParentHydride28FindLowestSubstituentLocantsEPNSt3__14listI8SNLocantNS0_9allocatorIS2_EEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：338 行

```asm
0000000000318204	sub	sp, sp, #0x100
0000000000318208	stp	x28, x27, [sp, #0xa0]
000000000031820c	stp	x26, x25, [sp, #0xb0]
0000000000318210	stp	x24, x23, [sp, #0xc0]
0000000000318214	stp	x22, x21, [sp, #0xd0]
0000000000318218	stp	x20, x19, [sp, #0xe0]
000000000031821c	stp	x29, x30, [sp, #0xf0]
0000000000318220	add	x29, sp, #0xf0
0000000000318224	mov	x19, x1
0000000000318228	mov	x20, x0
000000000031822c	ldr	x8, [x0]
0000000000318230	ldr	x8, [x8, #0x1c8]
0000000000318234	blr	x8
0000000000318238	ldr	x8, [x20, #0x30]
000000000031823c	cmp	x8, #0x1
0000000000318240	b.eq	0x318680
0000000000318244	ldrb	w8, [x20, #0x531]
0000000000318248	cbnz	w8, 0x318254
000000000031824c	mov	x0, x20
0000000000318250	bl	__ZNK15SNParentHydride16FindSubstituentsEv
0000000000318254	ldr	x8, [x20, #0x548]
0000000000318258	cbz	x8, 0x3186a0
000000000031825c	str	x19, [sp]
0000000000318260	add	x8, sp, #0x78
0000000000318264	add	x8, x8, #0x8
0000000000318268	stp	xzr, xzr, [sp, #0x80]
000000000031826c	str	x8, [sp, #0x78]
0000000000318270	ldr	x8, [x20]
0000000000318274	ldr	x8, [x8, #0x1c8]
0000000000318278	mov	x0, x20
000000000031827c	blr	x8
0000000000318280	add	x25, x20, #0x20
0000000000318284	add	x8, x20, #0x28
0000000000318288	add	x26, x20, #0x540
000000000031828c	add	x27, sp, #0x60
0000000000318290	adrp	x21, 1676 ; 0x9a4000
0000000000318294	ldr	x21, [x21, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000318298	ldr	x28, [x8]
000000000031829c	ldr	x8, [x20]
00000000003182a0	ldr	x8, [x8, #0x1c8]
00000000003182a4	mov	x0, x20
00000000003182a8	blr	x8
00000000003182ac	cmp	x28, x25
00000000003182b0	b.eq	0x318638
00000000003182b4	ldr	x8, [x20, #0x518]
00000000003182b8	ldr	x0, [x8, #0x48]
00000000003182bc	cbnz	x0, 0x3182cc
00000000003182c0	ldr	x0, [x20, #0x520]
00000000003182c4	cbz	x0, 0x3182cc
00000000003182c8	bl	__ZNK13SNNamedObject10GetTimeoutEv
00000000003182cc	bl	__ZN3S2N12CheckTimeoutEPK14csTimeout_Base
00000000003182d0	stp	x27, x27, [sp, #0x60]
00000000003182d4	str	xzr, [sp, #0x70]
00000000003182d8	ldrb	w8, [x20, #0x531]
00000000003182dc	cbnz	w8, 0x3182e8
00000000003182e0	mov	x0, x20
00000000003182e4	bl	__ZNK15SNParentHydride16FindSubstituentsEv
00000000003182e8	ldr	x24, [x20, #0x538]
00000000003182ec	add	x22, x28, #0x10
00000000003182f0	ldrb	w8, [x20, #0x531]
00000000003182f4	cbnz	w8, 0x318300
00000000003182f8	mov	x0, x20
00000000003182fc	bl	__ZNK15SNParentHydride16FindSubstituentsEv
0000000000318300	cmp	x24, x26
0000000000318304	b.eq	0x3184c8
0000000000318308	ldr	x19, [x24, #0x28]
000000000031830c	ldr	x8, [x24, #0x30]
0000000000318310	cmp	x19, x8
0000000000318314	b.eq	0x318490
0000000000318318	ldr	x0, [x19]
000000000031831c	ldr	x8, [x0]
0000000000318320	ldr	x8, [x8, #0x20]
0000000000318324	blr	x8
0000000000318328	ldr	x8, [x0]
000000000031832c	ldr	x8, [x8, #0x130]
0000000000318330	blr	x8
0000000000318334	cmp	w0, #0x1
0000000000318338	b.ne	0x318390
000000000031833c	ldr	x0, [x19]
0000000000318340	ldr	x8, [x0]
0000000000318344	ldr	x8, [x8, #0x20]
0000000000318348	blr	x8
000000000031834c	ldr	x8, [x0]
0000000000318350	ldr	x8, [x8, #0x198]
0000000000318354	mov	w1, #0x0
0000000000318358	blr	x8
000000000031835c	ldr	w8, [x0, #0x14]
0000000000318360	cmp	w8, #0x1
0000000000318364	b.ne	0x318390
0000000000318368	ldr	x0, [x19]
000000000031836c	ldr	x8, [x0]
0000000000318370	ldr	x8, [x8, #0x20]
0000000000318374	blr	x8
0000000000318378	ldr	x8, [x0]
000000000031837c	ldr	x8, [x8, #0x198]
0000000000318380	mov	w1, #0x0
0000000000318384	blr	x8
0000000000318388	ldrh	w8, [x0, #0x38]
000000000031838c	cbnz	w8, 0x318488
0000000000318390	ldr	x0, [x19]
0000000000318394	ldr	x8, [x0]
0000000000318398	ldr	x8, [x8, #0x208]
000000000031839c	blr	x8
00000000003183a0	mov	x23, x0
00000000003183a4	ldr	w0, [x0, #0x54]
00000000003183a8	tbz	w0, #0x1f, 0x3183b8
00000000003183ac	mov	x0, x23
00000000003183b0	bl	__ZNK5ccSet14CountTotalBitsEv
00000000003183b4	str	w0, [x23, #0x54]
00000000003183b8	cmp	w0, #0x1
00000000003183bc	b.ne	0x318488
00000000003183c0	ldr	w2, [x24, #0x20]
00000000003183c4	add	x8, sp, #0x8
00000000003183c8	mov	x0, x22
00000000003183cc	mov	x1, x20
00000000003183d0	bl	__ZNK24SNHydrideNumberingChoice13GetAtomLocantEPK15SNParentHydridei
00000000003183d4	add	x0, sp, #0x60
00000000003183d8	add	x1, sp, #0x8
00000000003183dc	bl	__ZNSt3__14listI8SNLocantNS_9allocatorIS1_EEE9push_backEOS1_
00000000003183e0	add	x0, sp, #0x8
00000000003183e4	bl	__ZN8SNLocantD2Ev
00000000003183e8	ldr	x8, [x20, #0x558]
00000000003183ec	ldr	x9, [x20, #0x550]
00000000003183f0	sub	x8, x8, x9
00000000003183f4	lsr	x8, x8, #3
00000000003183f8	cmp	w8, #0x1
00000000003183fc	b.lt	0x318488
0000000000318400	ldr	w1, [x24, #0x20]
0000000000318404	mov	x0, x20
0000000000318408	bl	__ZNK15SNParentHydride32GetMultiplicativeEquivalentAtomsEi
000000000031840c	ldr	x23, [x0]
0000000000318410	ldr	w1, [x24, #0x20]
0000000000318414	mov	x0, x20
0000000000318418	bl	__ZNK15SNParentHydride32GetMultiplicativeEquivalentAtomsEi
000000000031841c	add	x8, x0, #0x8
0000000000318420	cmp	x23, x8
0000000000318424	b.eq	0x318488
0000000000318428	ldr	w2, [x23, #0x1c]
000000000031842c	add	x8, sp, #0x8
0000000000318430	mov	x0, x22
0000000000318434	mov	x1, x20
0000000000318438	bl	__ZNK24SNHydrideNumberingChoice13GetAtomLocantEPK15SNParentHydridei
000000000031843c	add	x0, sp, #0x60
0000000000318440	add	x1, sp, #0x8
0000000000318444	bl	__ZNSt3__14listI8SNLocantNS_9allocatorIS1_EEE9push_backEOS1_
0000000000318448	add	x0, sp, #0x8
000000000031844c	bl	__ZN8SNLocantD2Ev
0000000000318450	ldr	x8, [x23, #0x8]
0000000000318454	mov	x9, x23
0000000000318458	cbz	x8, 0x318470
000000000031845c	ldr	x9, [x8]
0000000000318460	mov	x23, x8
0000000000318464	mov	x8, x9
0000000000318468	cbnz	x9, 0x31845c
000000000031846c	b	0x318410
0000000000318470	ldr	x23, [x9, #0x10]
0000000000318474	ldr	x8, [x23]
0000000000318478	cmp	x8, x9
000000000031847c	mov	x9, x23
0000000000318480	b.ne	0x318470
0000000000318484	b	0x318410
0000000000318488	add	x19, x19, #0x8
000000000031848c	b	0x31830c
0000000000318490	ldr	x8, [x24, #0x8]
0000000000318494	mov	x9, x24
0000000000318498	cbz	x8, 0x3184b0
000000000031849c	ldr	x9, [x8]
00000000003184a0	mov	x24, x8
00000000003184a4	mov	x8, x9
00000000003184a8	cbnz	x9, 0x31849c
00000000003184ac	b	0x3182f0
00000000003184b0	ldr	x24, [x9, #0x10]
00000000003184b4	ldr	x8, [x24]
00000000003184b8	cmp	x8, x9
00000000003184bc	mov	x9, x24
00000000003184c0	b.ne	0x3184b0
00000000003184c4	b	0x3182f0
00000000003184c8	ldr	x0, [x20, #0x528]
00000000003184cc	cbz	x0, 0x3185d0
00000000003184d0	bl	__ZNK17SNFunctionalGroup15HasSubstituentsEv
00000000003184d4	cbz	w0, 0x3185d0
00000000003184d8	ldr	x0, [x20, #0x528]
00000000003184dc	ldr	x23, [x0, #0x238]
00000000003184e0	ldr	x8, [x0, #0x240]
00000000003184e4	cmp	x23, x8
00000000003184e8	b.eq	0x3185d0
00000000003184ec	mov	x1, x23
00000000003184f0	bl	__ZNK17SNFunctionalGroup18GroupIsSubstitutedERK22SNFunctionalGroupMatch
00000000003184f4	cbz	w0, 0x3185c4
00000000003184f8	ldr	w24, [x23, #0xc]
00000000003184fc	add	x8, sp, #0x8
0000000000318500	mov	x0, x22
0000000000318504	mov	x1, x20
0000000000318508	mov	x2, x24
000000000031850c	bl	__ZNK24SNHydrideNumberingChoice13GetAtomLocantEPK15SNParentHydridei
0000000000318510	add	x0, sp, #0x60
0000000000318514	add	x1, sp, #0x8
0000000000318518	bl	__ZNSt3__14listI8SNLocantNS_9allocatorIS1_EEE9push_backEOS1_
000000000031851c	add	x0, sp, #0x8
0000000000318520	bl	__ZN8SNLocantD2Ev
0000000000318524	ldr	x8, [x20, #0x558]
0000000000318528	ldr	x9, [x20, #0x550]
000000000031852c	sub	x8, x8, x9
0000000000318530	lsr	x8, x8, #3
0000000000318534	cmp	w8, #0x1
0000000000318538	b.lt	0x3185c4
000000000031853c	mov	x0, x20
0000000000318540	mov	x1, x24
0000000000318544	bl	__ZNK15SNParentHydride32GetMultiplicativeEquivalentAtomsEi
0000000000318548	ldr	x19, [x0]
000000000031854c	mov	x0, x20
0000000000318550	mov	x1, x24
0000000000318554	bl	__ZNK15SNParentHydride32GetMultiplicativeEquivalentAtomsEi
0000000000318558	add	x8, x0, #0x8
000000000031855c	cmp	x19, x8
0000000000318560	b.eq	0x3185c4
0000000000318564	ldr	w2, [x19, #0x1c]
0000000000318568	add	x8, sp, #0x8
000000000031856c	mov	x0, x22
0000000000318570	mov	x1, x20
0000000000318574	bl	__ZNK24SNHydrideNumberingChoice13GetAtomLocantEPK15SNParentHydridei
0000000000318578	add	x0, sp, #0x60
000000000031857c	add	x1, sp, #0x8
0000000000318580	bl	__ZNSt3__14listI8SNLocantNS_9allocatorIS1_EEE9push_backEOS1_
0000000000318584	add	x0, sp, #0x8
0000000000318588	bl	__ZN8SNLocantD2Ev
000000000031858c	ldr	x8, [x19, #0x8]
0000000000318590	mov	x9, x19
0000000000318594	cbz	x8, 0x3185ac
0000000000318598	ldr	x9, [x8]
000000000031859c	mov	x19, x8
00000000003185a0	mov	x8, x9
00000000003185a4	cbnz	x9, 0x318598
00000000003185a8	b	0x31854c
00000000003185ac	ldr	x19, [x9, #0x10]
00000000003185b0	ldr	x8, [x19]
00000000003185b4	cmp	x8, x9
00000000003185b8	mov	x9, x19
00000000003185bc	b.ne	0x3185ac
00000000003185c0	b	0x31854c
00000000003185c4	add	x23, x23, #0x68
00000000003185c8	ldr	x0, [x20, #0x528]
00000000003185cc	b	0x3184e0
00000000003185d0	ldr	x2, [sp, #0x70]
00000000003185d4	cbz	x2, 0x318628
00000000003185d8	ldr	x0, [sp, #0x68]
00000000003185dc	add	x1, sp, #0x60
00000000003185e0	add	x3, sp, #0x8
00000000003185e4	bl	__ZNSt3__14listI8SNLocantNS_9allocatorIS1_EEE6__sortINS_6__lessIvvEEEENS_15__list_iteratorIS1_PvEESA_SA_mRT_
00000000003185e8	str	x27, [sp, #0x8]
; ... (truncated 88 instructions)
```

### `SNParentHydride::SNParentHydride(SNNamedObject const*, std::__1::vector<std::__1::vector<int, std::__1::allocator<int>>, std::__1::allocator<std::__1::vector<int, std::__1::allocator<int>>>> const&, molecularBaseType)`

- **符号原名**：`__ZN15SNParentHydrideC2EPK13SNNamedObjectRKNSt3__16vectorINS4_IiNS3_9allocatorIiEEEENS5_IS7_EEEE17molecularBaseType`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：333 行

```asm
00000000003169fc	stp	x28, x27, [sp, #-0x60]!
0000000000316a00	stp	x26, x25, [sp, #0x10]
0000000000316a04	stp	x24, x23, [sp, #0x20]
0000000000316a08	stp	x22, x21, [sp, #0x30]
0000000000316a0c	stp	x20, x19, [sp, #0x40]
0000000000316a10	stp	x29, x30, [sp, #0x50]
0000000000316a14	add	x29, sp, #0x50
0000000000316a18	sub	sp, sp, #0x240
0000000000316a1c	mov	x21, x3
0000000000316a20	mov	x26, x2
0000000000316a24	mov	x28, x1
0000000000316a28	mov	x19, x0
0000000000316a2c	adrp	x8, 1711 ; 0x9c5000
0000000000316a30	add	x8, x8, #0xff0
0000000000316a34	str	x8, [x0]
0000000000316a38	mov	x23, x0
0000000000316a3c	str	xzr, [x23, #0x8]!
0000000000316a40	stp	xzr, xzr, [x0, #0x10]
0000000000316a44	add	x20, x0, #0x20
0000000000316a48	stp	x20, x20, [x0, #0x20]
0000000000316a4c	add	x24, x0, #0x38
0000000000316a50	str	xzr, [x0, #0x30]
0000000000316a54	mov	x0, x24
0000000000316a58	mov	w1, #-0x1
0000000000316a5c	str	x23, [sp]
0000000000316a60	bl	__ZN5ccSetC1Ei
0000000000316a64	add	x25, x19, #0x90
0000000000316a68	mov	x0, x25
0000000000316a6c	mov	w1, #-0x1
0000000000316a70	str	x24, [sp, #0x68]
0000000000316a74	bl	__ZN5ccSetC1Ei
0000000000316a78	add	x22, x19, #0xe8
0000000000316a7c	mov	x0, x22
0000000000316a80	mov	w1, #-0x1
0000000000316a84	str	x25, [sp, #0x60]
0000000000316a88	bl	__ZN5ccSetC1Ei
0000000000316a8c	add	x0, x19, #0x140
0000000000316a90	stp	x0, x22, [sp, #0x50]
0000000000316a94	mov	w1, #-0x1
0000000000316a98	bl	__ZN5ccSetC1Ei
0000000000316a9c	add	x8, x19, #0x1a0
0000000000316aa0	stp	x8, xzr, [x19, #0x198]
0000000000316aa4	str	x8, [sp, #0x48]
0000000000316aa8	stp	xzr, xzr, [x19, #0x1a8]
0000000000316aac	stp	xzr, xzr, [x19, #0x1b8]
0000000000316ab0	str	w21, [x19, #0x1c8]
0000000000316ab4	str	wzr, [x19, #0x1cc]
0000000000316ab8	mov	w8, #0x1
0000000000316abc	add	x21, x19, #0x1d8
0000000000316ac0	strh	w8, [x19, #0x1d0]
0000000000316ac4	mov	x0, x21
0000000000316ac8	mov	w1, #-0x1
0000000000316acc	bl	__ZN5ccSetC1Ei
0000000000316ad0	add	x0, x19, #0x230
0000000000316ad4	stp	x0, x21, [sp, #0x38]
0000000000316ad8	mov	w1, #-0x1
0000000000316adc	bl	__ZN5ccSetC1Ei
0000000000316ae0	add	x8, x19, #0x290
0000000000316ae4	str	xzr, [x19, #0x298]
0000000000316ae8	str	xzr, [x19, #0x290]
0000000000316aec	str	x8, [sp, #0x30]
0000000000316af0	str	x8, [x19, #0x288]
0000000000316af4	add	x8, x19, #0x2a8
0000000000316af8	str	xzr, [x19, #0x2a8]
0000000000316afc	str	xzr, [x19, #0x2b8]
0000000000316b00	str	xzr, [x19, #0x2b0]
0000000000316b04	str	x8, [sp, #0x28]
0000000000316b08	str	x8, [x19, #0x2a0]
0000000000316b0c	add	x8, x19, #0x2d0
0000000000316b10	str	xzr, [x19, #0x2d8]
0000000000316b14	str	xzr, [x19, #0x2d0]
0000000000316b18	strb	wzr, [x19, #0x2c0]
0000000000316b1c	str	x8, [sp, #0x20]
0000000000316b20	str	x8, [x19, #0x2c8]
0000000000316b24	strh	wzr, [x19, #0x2e0]
0000000000316b28	str	xzr, [x19, #0x2e8]
0000000000316b2c	str	xzr, [x19, #0x2f8]
0000000000316b30	str	xzr, [x19, #0x2f0]
0000000000316b34	cbz	x28, 0x316b4c
0000000000316b38	ldr	x8, [x28]
0000000000316b3c	ldr	x8, [x8, #0x230]
0000000000316b40	mov	x0, x28
0000000000316b44	blr	x8
0000000000316b48	b	0x316b50
0000000000316b4c	mov	w0, #0x0
0000000000316b50	strb	w0, [x19, #0x300]
0000000000316b54	ldr	x8, [x28]
0000000000316b58	ldr	x8, [x8, #0x20]
0000000000316b5c	mov	x0, x28
0000000000316b60	blr	x8
0000000000316b64	ldr	x8, [x0]
0000000000316b68	ldr	x8, [x8, #0x130]
0000000000316b6c	blr	x8
0000000000316b70	mov	x1, x0
0000000000316b74	add	x27, x19, #0x308
0000000000316b78	mov	x0, x27
0000000000316b7c	bl	__ZN5ccSetC1Ei
0000000000316b80	add	x0, x19, #0x360
0000000000316b84	str	x0, [sp, #0x70]
0000000000316b88	mov	w1, #-0x1
0000000000316b8c	bl	__ZN5ccSetC1Ei
0000000000316b90	add	x22, x19, #0x3b8
0000000000316b94	mov	x0, x22
0000000000316b98	mov	w1, #-0x1
0000000000316b9c	bl	__ZN5ccSetC1Ei
0000000000316ba0	add	x23, x19, #0x410
0000000000316ba4	mov	x0, x23
0000000000316ba8	mov	w1, #-0x1
0000000000316bac	bl	__ZN5ccSetC1Ei
0000000000316bb0	add	x24, x19, #0x468
0000000000316bb4	mov	x0, x24
0000000000316bb8	mov	w1, #-0x1
0000000000316bbc	bl	__ZN5ccSetC1Ei
0000000000316bc0	add	x0, x19, #0x4c0
0000000000316bc4	str	x0, [sp, #0x18]
0000000000316bc8	mov	w1, #-0x1
0000000000316bcc	bl	__ZN5ccSetC1Ei
0000000000316bd0	ldr	x8, [x28]
0000000000316bd4	ldr	x8, [x8, #0x20]
0000000000316bd8	mov	x0, x28
0000000000316bdc	blr	x8
0000000000316be0	str	x0, [x19, #0x518]
0000000000316be4	str	x28, [x19, #0x520]
0000000000316be8	str	xzr, [x19, #0x528]
0000000000316bec	strh	wzr, [x19, #0x530]
0000000000316bf0	add	x8, x19, #0x540
0000000000316bf4	str	xzr, [x19, #0x540]
0000000000316bf8	str	xzr, [x19, #0x550]
0000000000316bfc	str	xzr, [x19, #0x548]
0000000000316c00	str	x8, [sp, #0x10]
0000000000316c04	str	x8, [x19, #0x538]
0000000000316c08	str	xzr, [x19, #0x560]
0000000000316c0c	str	xzr, [x19, #0x558]
0000000000316c10	add	x8, x19, #0x570
0000000000316c14	str	xzr, [x19, #0x578]
0000000000316c18	str	xzr, [x19, #0x570]
0000000000316c1c	str	x8, [sp, #0x8]
0000000000316c20	str	x8, [x19, #0x568]
0000000000316c24	ldp	x25, x8, [x26]
0000000000316c28	cmp	x25, x8
0000000000316c2c	b.eq	0x316c64
0000000000316c30	add	x0, sp, #0x78
0000000000316c34	mov	x1, x25
0000000000316c38	bl	__ZN24SNHydrideNumberingChoiceC1ERKNSt3__16vectorIiNS0_9allocatorIiEEEE
0000000000316c3c	add	x1, sp, #0x78
0000000000316c40	mov	x0, x20
0000000000316c44	bl	__ZNSt3__14listI24SNHydrideNumberingChoiceNS_9allocatorIS1_EEE9push_backEOS1_
0000000000316c48	add	x0, sp, #0x78
0000000000316c4c	bl	__ZN24SNHydrideNumberingChoiceD2Ev
0000000000316c50	add	x25, x25, #0x18
0000000000316c54	ldr	x8, [x26, #0x8]
0000000000316c58	cmp	x25, x8
0000000000316c5c	b.ne	0x316c30
0000000000316c60	ldr	x25, [x26]
0000000000316c64	ldp	x21, x8, [x25]
0000000000316c68	cmp	x21, x8
0000000000316c6c	b.eq	0x316c90
0000000000316c70	ldr	w1, [x21]
0000000000316c74	mov	x0, x27
0000000000316c78	mov	w2, #0x1
0000000000316c7c	bl	__ZN5ccSet6SetMemEib
0000000000316c80	add	x21, x21, #0x4
0000000000316c84	ldr	x8, [x26]
0000000000316c88	ldr	x8, [x8, #0x8]
0000000000316c8c	b	0x316c68
0000000000316c90	ldr	x0, [x19, #0x518]
0000000000316c94	mov	w1, #0x20
0000000000316c98	mov	w2, #0x10
0000000000316c9c	mov	w3, #0x0
0000000000316ca0	mov	x4, #0x0
0000000000316ca4	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
0000000000316ca8	add	x8, sp, #0x78
0000000000316cac	mov	x1, x27
0000000000316cb0	bl	__ZNK5ccAdj12JoiningBondsERK5ccSet
0000000000316cb4	add	x1, sp, #0x78
0000000000316cb8	ldr	x0, [sp, #0x70]
0000000000316cbc	bl	__ZN5ccSetaSERKS_
0000000000316cc0	add	x0, sp, #0x78
0000000000316cc4	bl	__ZN5ccSetD1Ev
0000000000316cc8	mov	x0, x22
0000000000316ccc	bl	__ZN5ccSet5clearEv
0000000000316cd0	mov	x0, x23
0000000000316cd4	bl	__ZN5ccSet5clearEv
0000000000316cd8	mov	x0, x24
0000000000316cdc	bl	__ZN5ccSet5clearEv
0000000000316ce0	ldr	x8, [x19]
0000000000316ce4	ldr	x8, [x8, #0x1a8]
0000000000316ce8	mov	x0, x19
0000000000316cec	blr	x8
0000000000316cf0	mov	x0, x19
0000000000316cf4	mov	x1, x23
0000000000316cf8	bl	__ZNK15SNParentHydride16GetAllChainAtomsER5ccSet
0000000000316cfc	mov	x0, x19
0000000000316d00	mov	x1, x24
0000000000316d04	bl	__ZNK15SNParentHydride16GetAllChainBondsER5ccSet
0000000000316d08	mov	w0, #0x18
0000000000316d0c	bl	0x889298 ; symbol stub for: __Znwm
0000000000316d10	add	x8, x28, #0xc50
0000000000316d14	stp	x8, x19, [x0, #0x8]
0000000000316d18	ldr	x9, [x28, #0xc50]
0000000000316d1c	str	x9, [x0]
0000000000316d20	str	x0, [x9, #0x8]
0000000000316d24	str	x0, [x28, #0xc50]
0000000000316d28	ldr	x8, [x28, #0xc60]
0000000000316d2c	add	x8, x8, #0x1
0000000000316d30	str	x8, [x28, #0xc60]
0000000000316d34	ldr	x8, [x19]
0000000000316d38	ldr	x8, [x8, #0x1b8]
0000000000316d3c	mov	x0, x19
0000000000316d40	blr	x8
0000000000316d44	mov	x0, x19
0000000000316d48	add	sp, sp, #0x240
0000000000316d4c	ldp	x29, x30, [sp, #0x50]
0000000000316d50	ldp	x20, x19, [sp, #0x40]
0000000000316d54	ldp	x22, x21, [sp, #0x30]
0000000000316d58	ldp	x24, x23, [sp, #0x20]
0000000000316d5c	ldp	x26, x25, [sp, #0x10]
0000000000316d60	ldp	x28, x27, [sp], #0x60
0000000000316d64	ret
0000000000316d68	mov	x26, x0
0000000000316d6c	add	x0, sp, #0x78
0000000000316d70	bl	__ZN5ccSetD1Ev
0000000000316d74	b	0x316e00
0000000000316d78	mov	x26, x0
0000000000316d7c	b	0x316e38
0000000000316d80	mov	x26, x0
0000000000316d84	b	0x316e40
0000000000316d88	mov	x26, x0
0000000000316d8c	b	0x316e48
0000000000316d90	mov	x26, x0
0000000000316d94	b	0x316e50
0000000000316d98	mov	x26, x0
0000000000316d9c	b	0x316e58
0000000000316da0	mov	x26, x0
0000000000316da4	b	0x316e60
0000000000316da8	mov	x26, x0
0000000000316dac	b	0x316ebc
0000000000316db0	mov	x26, x0
0000000000316db4	b	0x316ec4
0000000000316db8	mov	x26, x0
0000000000316dbc	b	0x316ef4
0000000000316dc0	mov	x26, x0
0000000000316dc4	b	0x316efc
0000000000316dc8	mov	x26, x0
0000000000316dcc	b	0x316f04
0000000000316dd0	mov	x26, x0
0000000000316dd4	b	0x316f0c
0000000000316dd8	b	0x316dfc
0000000000316ddc	mov	x26, x0
0000000000316de0	b	0x316e68
; ... (truncated 83 instructions)
```

### `SNParentHydride::FindLowestAtomLocants(std::__1::map<int, int, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, int>>> const&, bool) const`

- **符号原名**：`__ZNK15SNParentHydride21FindLowestAtomLocantsERKNSt3__13mapIiiNS0_4lessIiEENS0_9allocatorINS0_4pairIKiiEEEEEEb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：322 行

```asm
0000000000317cfc	sub	sp, sp, #0x140
0000000000317d00	stp	x28, x27, [sp, #0xe0]
0000000000317d04	stp	x26, x25, [sp, #0xf0]
0000000000317d08	stp	x24, x23, [sp, #0x100]
0000000000317d0c	stp	x22, x21, [sp, #0x110]
0000000000317d10	stp	x20, x19, [sp, #0x120]
0000000000317d14	stp	x29, x30, [sp, #0x130]
0000000000317d18	add	x29, sp, #0x130
0000000000317d1c	str	w2, [sp, #0x24]
0000000000317d20	ldr	x8, [x0, #0x30]
0000000000317d24	str	x1, [sp, #0x10]
0000000000317d28	ldr	x9, [x1, #0x10]
0000000000317d2c	cmp	x8, #0x1
0000000000317d30	ccmp	x9, #0x0, #0x4, ne
0000000000317d34	b.eq	0x318158
0000000000317d38	mov	x19, x0
0000000000317d3c	sub	x8, x29, #0x80
0000000000317d40	add	x8, x8, #0x8
0000000000317d44	stp	xzr, xzr, [x29, #-0x78]
0000000000317d48	stur	x8, [x29, #-0x80]
0000000000317d4c	add	x8, sp, #0x98
0000000000317d50	add	x8, x8, #0x8
0000000000317d54	stp	xzr, xzr, [sp, #0xa0]
0000000000317d58	str	x8, [sp, #0x98]
0000000000317d5c	ldr	x8, [x0]
0000000000317d60	ldr	x8, [x8, #0x1c8]
0000000000317d64	blr	x8
0000000000317d68	add	x8, x19, #0x20
0000000000317d6c	str	x8, [sp, #0x8]
0000000000317d70	add	x8, x19, #0x28
0000000000317d74	ldr	x9, [sp, #0x10]
0000000000317d78	add	x28, x9, #0x8
0000000000317d7c	add	x9, sp, #0x80
0000000000317d80	add	x22, x9, #0x10
0000000000317d84	add	x21, sp, #0x28
0000000000317d88	adrp	x23, 1677 ; 0x9a4000
0000000000317d8c	ldr	x23, [x23, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000317d90	ldr	x20, [x8]
0000000000317d94	ldr	x8, [x19]
0000000000317d98	ldr	x8, [x8, #0x1c8]
0000000000317d9c	mov	x0, x19
0000000000317da0	blr	x8
0000000000317da4	ldr	x8, [sp, #0x8]
0000000000317da8	cmp	x20, x8
0000000000317dac	b.eq	0x31812c
0000000000317db0	str	x20, [sp, #0x18]
0000000000317db4	ldr	x8, [x19, #0x518]
0000000000317db8	ldr	x0, [x8, #0x48]
0000000000317dbc	cbnz	x0, 0x317dcc
0000000000317dc0	ldr	x0, [x19, #0x520]
0000000000317dc4	cbz	x0, 0x317dcc
0000000000317dc8	bl	__ZNK13SNNamedObject10GetTimeoutEv
0000000000317dcc	bl	__ZN3S2N12CheckTimeoutEPK14csTimeout_Base
0000000000317dd0	stp	xzr, xzr, [sp, #0x80]
0000000000317dd4	str	xzr, [sp, #0x90]
0000000000317dd8	ldr	x8, [sp, #0x10]
0000000000317ddc	ldr	x20, [x8]
0000000000317de0	cmp	x20, x28
0000000000317de4	b.eq	0x318110
0000000000317de8	ldr	x8, [sp, #0x18]
0000000000317dec	add	x24, x8, #0x10
0000000000317df0	ldr	w8, [x20, #0x20]
0000000000317df4	cmp	w8, #0x1
0000000000317df8	b.lt	0x317e80
0000000000317dfc	add	w26, w8, #0x1
0000000000317e00	ldr	w2, [x20, #0x1c]
0000000000317e04	add	x8, sp, #0x28
0000000000317e08	mov	x0, x24
0000000000317e0c	mov	x1, x19
0000000000317e10	bl	__ZNK24SNHydrideNumberingChoice13GetAtomLocantEPK15SNParentHydridei
0000000000317e14	ldp	x25, x8, [sp, #0x88]
0000000000317e18	cmp	x25, x8
0000000000317e1c	b.eq	0x317e3c
0000000000317e20	add	x2, sp, #0x28
0000000000317e24	mov	x0, x22
0000000000317e28	mov	x1, x25
0000000000317e2c	bl	__ZNSt3__19allocatorI8SNLocantE9constructB8ue170006IS1_JRKS1_EEEvPT_DpOT0_
0000000000317e30	add	x8, x25, #0x58
0000000000317e34	str	x8, [sp, #0x88]
0000000000317e38	b	0x317e48
0000000000317e3c	add	x0, sp, #0x80
0000000000317e40	add	x1, sp, #0x28
0000000000317e44	bl	__ZNSt3__16vectorI8SNLocantNS_9allocatorIS1_EEE21__push_back_slow_pathIRKS1_EEvOT_
0000000000317e48	ldr	w25, [x20, #0x1c]
0000000000317e4c	stur	x21, [x29, #-0x60]
0000000000317e50	add	x0, sp, #0x98
0000000000317e54	add	x1, sp, #0x28
0000000000317e58	sub	x3, x29, #0x60
0000000000317e5c	sub	x4, x29, #0x68
0000000000317e60	mov	x2, x23
0000000000317e64	bl	__ZNSt3__16__treeINS_12__value_typeI8SNLocantiEENS_19__map_value_compareIS2_S3_NS_4lessIS2_EELb1EEENS_9allocatorIS3_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSF_IJEEEEEENS_4pairINS_15__tree_iteratorIS3_PNS_11__tree_nodeIS3_PvEElEEbEERKT_DpOT0_
0000000000317e68	str	w25, [x0, #0x78]
0000000000317e6c	add	x0, sp, #0x28
0000000000317e70	bl	__ZN8SNLocantD2Ev
0000000000317e74	sub	w26, w26, #0x1
0000000000317e78	cmp	w26, #0x1
0000000000317e7c	b.gt	0x317e00
0000000000317e80	ldr	x9, [x20, #0x8]
0000000000317e84	cbz	x9, 0x317e98
0000000000317e88	mov	x8, x9
0000000000317e8c	ldr	x9, [x9]
0000000000317e90	cbnz	x9, 0x317e88
0000000000317e94	b	0x317eac
0000000000317e98	ldr	x8, [x20, #0x10]
0000000000317e9c	ldr	x9, [x8]
0000000000317ea0	cmp	x9, x20
0000000000317ea4	mov	x20, x8
0000000000317ea8	b.ne	0x317e98
0000000000317eac	mov	x20, x8
0000000000317eb0	cmp	x8, x28
0000000000317eb4	b.ne	0x317df0
0000000000317eb8	ldp	x8, x9, [sp, #0x80]
0000000000317ebc	cmp	x8, x9
0000000000317ec0	b.eq	0x318110
0000000000317ec4	stp	x21, x21, [sp, #0x28]
0000000000317ec8	str	xzr, [sp, #0x38]
0000000000317ecc	ldr	x8, [x19, #0x518]
0000000000317ed0	ldr	x0, [x8, #0x48]
0000000000317ed4	cbnz	x0, 0x317ee4
0000000000317ed8	ldr	x0, [x19, #0x520]
0000000000317edc	cbz	x0, 0x317ee4
0000000000317ee0	bl	__ZNK13SNNamedObject10GetTimeoutEv
0000000000317ee4	bl	__ZN3S2N12CheckTimeoutEPK14csTimeout_Base
0000000000317ee8	ldr	w8, [sp, #0x24]
0000000000317eec	cbz	w8, 0x3180a8
0000000000317ef0	bl	__Z25StructureToName_GetConfigv
0000000000317ef4	mov	x8, x0
0000000000317ef8	ldp	x0, x1, [sp, #0x80]
0000000000317efc	subs	x9, x1, x0
0000000000317f00	asr	x9, x9, #3
0000000000317f04	mov	x10, #0x8ba3
0000000000317f08	movk	x10, #0xba2e, lsl #16
0000000000317f0c	movk	x10, #0xa2e8, lsl #32
0000000000317f10	movk	x10, #0x2e8b, lsl #48
0000000000317f14	mul	x9, x9, x10
0000000000317f18	clz	x9, x9
0000000000317f1c	mov	w10, #0x7e
0000000000317f20	sub	x9, x10, x9, lsl #1
0000000000317f24	ldrb	w8, [x8, #0x2e]
0000000000317f28	cmp	x1, x0
0000000000317f2c	csel	x3, xzr, x9, eq
0000000000317f30	cbz	w8, 0x317f44
0000000000317f34	sub	x2, x29, #0x60
0000000000317f38	mov	w4, #0x1
0000000000317f3c	bl	__ZNSt3__111__introsortINS_17_ClassicAlgPolicyERNS_4lessI8SNLocantEEPS3_Lb0EEEvT1_S7_T0_NS_15iterator_traitsIS7_E15difference_typeEb
0000000000317f40	b	0x317f50
0000000000317f44	sub	x2, x29, #0x60
0000000000317f48	mov	w4, #0x1
0000000000317f4c	bl	__ZNSt3__111__introsortINS_17_ClassicAlgPolicyER26SortLocantsForRingAssemblyP8SNLocantLb0EEEvT1_S6_T0_NS_15iterator_traitsIS6_E15difference_typeEb
0000000000317f50	ldr	x1, [sp, #0x80]
0000000000317f54	stur	x1, [x29, #-0x60]
0000000000317f58	add	x0, sp, #0x98
0000000000317f5c	sub	x3, x29, #0x60
0000000000317f60	sub	x4, x29, #0x68
0000000000317f64	mov	x2, x23
0000000000317f68	bl	__ZNSt3__16__treeINS_12__value_typeI8SNLocantiEENS_19__map_value_compareIS2_S3_NS_4lessIS2_EELb1EEENS_9allocatorIS3_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSF_IJEEEEEENS_4pairINS_15__tree_iteratorIS3_PNS_11__tree_nodeIS3_PvEElEEbEERKT_DpOT0_
0000000000317f6c	ldp	x24, x8, [sp, #0x80]
0000000000317f70	cmp	x24, x8
0000000000317f74	b.eq	0x318098
0000000000317f78	ldr	w25, [x0, #0x78]
0000000000317f7c	neg	x20, x24
0000000000317f80	ldr	x1, [sp, #0x80]
0000000000317f84	mov	x0, x24
0000000000317f88	bl	__ZNK8SNLocanteqERKS_
0000000000317f8c	tbnz	w0, #0x0, 0x317ffc
0000000000317f90	stur	x24, [x29, #-0x60]
0000000000317f94	add	x0, sp, #0x98
0000000000317f98	sub	x3, x29, #0x60
0000000000317f9c	sub	x4, x29, #0x68
0000000000317fa0	mov	x1, x24
0000000000317fa4	mov	x2, x23
0000000000317fa8	bl	__ZNSt3__16__treeINS_12__value_typeI8SNLocantiEENS_19__map_value_compareIS2_S3_NS_4lessIS2_EELb1EEENS_9allocatorIS3_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSF_IJEEEEEENS_4pairINS_15__tree_iteratorIS3_PNS_11__tree_nodeIS3_PvEElEEbEERKT_DpOT0_
0000000000317fac	ldr	w26, [x0, #0x78]
0000000000317fb0	ldr	x0, [x19, #0x518]
0000000000317fb4	mov	x1, x25
0000000000317fb8	mov	x2, x26
0000000000317fbc	bl	__Z10ccFindBondRK10ccMoleculeii
0000000000317fc0	cmn	w0, #0x1
0000000000317fc4	b.eq	0x317ffc
0000000000317fc8	ldr	x0, [x19, #0x518]
0000000000317fcc	mov	w1, #0x0
0000000000317fd0	bl	__ZNK10ccMolecule11GetRingInfoEN10ccRingInfo14PerceptionTypeE
0000000000317fd4	mov	x1, x25
0000000000317fd8	bl	__ZNK10ccRingInfo14GetAtomsRBlockEi
0000000000317fdc	mov	x27, x0
0000000000317fe0	ldr	x0, [x19, #0x518]
0000000000317fe4	mov	w1, #0x0
0000000000317fe8	bl	__ZNK10ccMolecule11GetRingInfoEN10ccRingInfo14PerceptionTypeE
0000000000317fec	mov	x1, x26
0000000000317ff0	bl	__ZNK10ccRingInfo14GetAtomsRBlockEi
0000000000317ff4	cmp	w27, w0
0000000000317ff8	b.ne	0x318014
0000000000317ffc	add	x24, x24, #0x58
0000000000318000	ldr	x8, [sp, #0x88]
0000000000318004	sub	x20, x20, #0x58
0000000000318008	cmp	x24, x8
000000000031800c	b.ne	0x317f80
0000000000318010	b	0x318098
0000000000318014	ldr	x1, [sp, #0x80]
0000000000318018	add	x0, sp, #0x28
000000000031801c	bl	__ZNSt3__14listI8SNLocantNS_9allocatorIS1_EEE9push_backERKS1_
0000000000318020	add	x0, sp, #0x28
0000000000318024	mov	x1, x24
0000000000318028	bl	__ZNSt3__14listI8SNLocantNS_9allocatorIS1_EEE9push_backERKS1_
000000000031802c	ldp	x8, x2, [sp, #0x80]
0000000000318030	add	x9, x8, x20
0000000000318034	sub	x3, x8, x9
0000000000318038	add	x1, x3, #0x58
000000000031803c	sub	x0, x29, #0x60
0000000000318040	bl	__ZNKSt3__111__move_loopINS_17_ClassicAlgPolicyEEclB8ue170006IP8SNLocantS5_S5_EENS_4pairIT_T1_EES7_T0_S8_
0000000000318044	mov	x24, x1
0000000000318048	ldr	x0, [sp, #0x88]
000000000031804c	cmp	x0, x24
0000000000318050	b.eq	0x318060
0000000000318054	sub	x0, x0, #0x58
0000000000318058	bl	__ZN8SNLocantD2Ev
000000000031805c	b	0x31804c
0000000000318060	str	x24, [sp, #0x88]
0000000000318064	ldr	x3, [sp, #0x80]
0000000000318068	add	x1, x3, #0x58
000000000031806c	sub	x0, x29, #0x60
0000000000318070	mov	x2, x24
0000000000318074	bl	__ZNKSt3__111__move_loopINS_17_ClassicAlgPolicyEEclB8ue170006IP8SNLocantS5_S5_EENS_4pairIT_T1_EES7_T0_S8_
0000000000318078	mov	x24, x1
000000000031807c	ldr	x0, [sp, #0x88]
0000000000318080	cmp	x0, x24
0000000000318084	b.eq	0x318094
0000000000318088	sub	x0, x0, #0x58
000000000031808c	bl	__ZN8SNLocantD2Ev
0000000000318090	b	0x318080
0000000000318094	str	x24, [sp, #0x88]
0000000000318098	ldr	x8, [sp, #0x80]
000000000031809c	cmp	x8, x24
00000000003180a0	b.ne	0x317ecc
00000000003180a4	b	0x3180c4
00000000003180a8	ldp	x1, x2, [sp, #0x80]
00000000003180ac	add	x0, sp, #0x28
00000000003180b0	bl	__ZNSt3__14listI8SNLocantNS_9allocatorIS1_EEE22__assign_with_sentinelB8ue170006INS_11__wrap_iterIPS1_EES8_EEvT_T0_
00000000003180b4	ldp	x0, x2, [sp, #0x30]
00000000003180b8	add	x1, sp, #0x28
00000000003180bc	sub	x3, x29, #0x60
00000000003180c0	bl	__ZNSt3__14listI8SNLocantNS_9allocatorIS1_EEE6__sortINS_6__lessIvvEEEENS_15__list_iteratorIS1_PvEESA_SA_mRT_
00000000003180c4	stur	x21, [x29, #-0x60]
00000000003180c8	sub	x0, x29, #0x80
00000000003180cc	add	x1, sp, #0x28
00000000003180d0	sub	x3, x29, #0x60
00000000003180d4	sub	x4, x29, #0x68
00000000003180d8	mov	x2, x23
00000000003180dc	bl	__ZNSt3__16__treeINS_12__value_typeINS_4listI8SNLocantNS_9allocatorIS3_EEEENS_6vectorINS7_IiNS4_IiEEEENS4_IS9_EEEEEENS_19__map_value_compareIS6_SC_NS_4lessIS6_EELb1EEENS4_ISC_EEE25__emplace_unique_key_argsIS6_JRKNS_21piecewise_construct_tENS_5tupleIJRKS6_EEENSN_IJEEEEEENS_4pairINS_15__tree_iteratorISC_PNS_11__tree_nodeISC_PvEElEEbEERKT_DpOT0_
00000000003180e0	mov	x8, x0
; ... (truncated 72 instructions)
```

### `SNParentHydride::DetermineChainType(ccMolecule const&, ccSet const&)`

- **符号原名**：`__ZN15SNParentHydride18DetermineChainTypeERK10ccMoleculeRK5ccSet`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：321 行

```asm
000000000031535c	stp	x28, x27, [sp, #-0x60]!
0000000000315360	stp	x26, x25, [sp, #0x10]
0000000000315364	stp	x24, x23, [sp, #0x20]
0000000000315368	stp	x22, x21, [sp, #0x30]
000000000031536c	stp	x20, x19, [sp, #0x40]
0000000000315370	stp	x29, x30, [sp, #0x50]
0000000000315374	add	x29, sp, #0x50
0000000000315378	sub	sp, sp, #0x220
000000000031537c	mov	x19, x1
0000000000315380	mov	x21, x0
0000000000315384	mov	w1, #0x0
0000000000315388	bl	__ZNK10ccMolecule11GetRingInfoEN10ccRingInfo14PerceptionTypeE
000000000031538c	mov	x20, x0
0000000000315390	sub	x8, x29, #0xa8
0000000000315394	mov	x1, x19
0000000000315398	bl	__ZNK5ccSetanERKS_
000000000031539c	mov	x0, x19
00000000003153a0	mov	w1, #-0x1
00000000003153a4	bl	__ZNK5ccSet7NextMemEi
00000000003153a8	mov	x1, x0
00000000003153ac	add	x0, x20, #0x468
00000000003153b0	bl	__ZNK5ccSet5IsMemEi
00000000003153b4	mov	x22, x0
00000000003153b8	mov	x0, x21
00000000003153bc	mov	x1, x19
00000000003153c0	bl	__Z13DetectPhanes2RK10ccMoleculeRK5ccSet
00000000003153c4	cmp	w0, #0x2
00000000003153c8	b.ne	0x3153d4
00000000003153cc	mov	w19, #0x65
00000000003153d0	b	0x315768
00000000003153d4	ldur	w8, [x29, #-0x58]
00000000003153d8	cmn	w8, #0x1
00000000003153dc	b.eq	0x315464
00000000003153e0	ldur	w0, [x29, #-0x54]
00000000003153e4	tbz	w0, #0x1f, 0x3153f4
00000000003153e8	sub	x0, x29, #0xa8
00000000003153ec	bl	__ZNK5ccSet14CountTotalBitsEv
00000000003153f0	stur	w0, [x29, #-0x54]
00000000003153f4	cmp	w0, #0x2
00000000003153f8	b.ge	0x31545c
00000000003153fc	sub	x0, x29, #0xa8
0000000000315400	mov	w1, #-0x1
0000000000315404	bl	__ZNK5ccSet7NextMemEi
0000000000315408	str	w0, [sp, #0xc0]
000000000031540c	add	x8, sp, #0x118
0000000000315410	add	x1, sp, #0xc0
0000000000315414	mov	x0, x21
0000000000315418	bl	__Z10ccAlpha_AARK10ccMoleculeRKi
000000000031541c	sub	x8, x29, #0x100
0000000000315420	add	x0, sp, #0x118
0000000000315424	mov	x1, x19
0000000000315428	bl	__ZNK5ccSetanERKS_
000000000031542c	ldur	w23, [x29, #-0xac]
0000000000315430	tbz	w23, #0x1f, 0x315444
0000000000315434	sub	x0, x29, #0x100
0000000000315438	bl	__ZNK5ccSet14CountTotalBitsEv
000000000031543c	mov	x23, x0
0000000000315440	stur	w0, [x29, #-0xac]
0000000000315444	sub	x0, x29, #0x100
0000000000315448	bl	__ZN5ccSetD1Ev
000000000031544c	add	x0, sp, #0x118
0000000000315450	bl	__ZN5ccSetD1Ev
0000000000315454	cmp	w23, #0x2
0000000000315458	b.le	0x315464
000000000031545c	mov	w19, #0x66
0000000000315460	b	0x315768
0000000000315464	add	x1, x20, #0x318
0000000000315468	sub	x8, x29, #0x100
000000000031546c	mov	x0, x19
0000000000315470	bl	__ZNK5ccSetanERKS_
0000000000315474	ldur	w24, [x29, #-0xb0]
0000000000315478	sub	x0, x29, #0x100
000000000031547c	bl	__ZN5ccSetD1Ev
0000000000315480	sub	x8, x29, #0x100
0000000000315484	mov	x0, x20
0000000000315488	bl	__ZNK10ccRingInfo11FusionAtomsEv
000000000031548c	sub	x1, x29, #0x100
0000000000315490	mov	x0, x19
0000000000315494	bl	__ZNK5ccSet10IntersectsERKS_
0000000000315498	mov	x23, x0
000000000031549c	sub	x0, x29, #0x100
00000000003154a0	bl	__ZN5ccSetD1Ev
00000000003154a4	cbz	w23, 0x315574
00000000003154a8	sub	x8, x29, #0x100
00000000003154ac	mov	x0, x19
00000000003154b0	mov	x1, x20
00000000003154b4	bl	__ZNK5ccSetmiERKS_
00000000003154b8	sub	x0, x29, #0x100
00000000003154bc	mov	w1, #-0x1
00000000003154c0	bl	__ZNK5ccSet7NextMemEi
00000000003154c4	mov	x1, x0
00000000003154c8	mov	x0, x20
00000000003154cc	bl	__ZNK10ccRingInfo14GetAtomsRBlockEi
00000000003154d0	mov	x22, x0
00000000003154d4	sub	x0, x29, #0x100
00000000003154d8	bl	__ZN5ccSetD1Ev
00000000003154dc	sub	x8, x29, #0x100
00000000003154e0	mov	x0, x20
00000000003154e4	mov	x1, x22
00000000003154e8	mov	w2, #0x1
00000000003154ec	bl	__ZNK10ccRingInfo15GetRBlocksRingsEiNS_8RingTypeE
00000000003154f0	add	x0, sp, #0x118
00000000003154f4	mov	w1, #-0x1
00000000003154f8	bl	__ZN5ccSetC1Ei
00000000003154fc	add	x8, sp, #0xc0
0000000000315500	sub	x1, x29, #0x100
0000000000315504	mov	x0, x20
0000000000315508	bl	__ZNK10ccRingInfo8GetAtomsERK5ccSet
000000000031550c	add	x0, sp, #0xc0
0000000000315510	mov	w1, #-0x1
0000000000315514	bl	__ZNK5ccSet7NextMemEi
0000000000315518	str	w0, [sp, #0xbc]
000000000031551c	cmn	w0, #0x1
0000000000315520	b.eq	0x315584
0000000000315524	add	x8, sp, #0x60
0000000000315528	add	x1, sp, #0xbc
000000000031552c	mov	x0, x21
0000000000315530	bl	__Z10ccAlpha_AARK10ccMoleculeRKi
0000000000315534	add	x0, sp, #0x60
0000000000315538	add	x1, sp, #0xc0
000000000031553c	bl	__ZNK5ccSet16IntersectionSizeERKS_
0000000000315540	mov	x22, x0
0000000000315544	add	x0, sp, #0x60
0000000000315548	bl	__ZN5ccSetD1Ev
000000000031554c	cmp	w22, #0x2
0000000000315550	b.ne	0x315564
0000000000315554	ldr	w1, [sp, #0xbc]
0000000000315558	add	x0, sp, #0x118
000000000031555c	mov	w2, #0x1
0000000000315560	bl	__ZN5ccSet6SetMemEib
0000000000315564	ldr	w1, [sp, #0xbc]
0000000000315568	add	x0, sp, #0xc0
000000000031556c	bl	__ZNK5ccSet7NextMemEi
0000000000315570	b	0x315518
0000000000315574	cmn	w24, #0x1
0000000000315578	b.eq	0x315704
000000000031557c	mov	w19, #0x68
0000000000315580	b	0x315768
0000000000315584	ldr	w8, [sp, #0x168]
0000000000315588	cmn	w8, #0x1
000000000031558c	b.eq	0x31574c
0000000000315590	sub	x0, x29, #0x100
0000000000315594	mov	w1, #-0x1
0000000000315598	bl	__ZNK5ccSet7NextMemEi
000000000031559c	mov	x21, x0
00000000003155a0	mov	w23, #0x0
00000000003155a4	mov	w24, #0x0
00000000003155a8	cmn	w21, #0x1
00000000003155ac	b.eq	0x3156e4
00000000003155b0	ldr	x8, [x20, #0x420]
00000000003155b4	ldr	x22, [x8, w21, sxtw #3]
00000000003155b8	mov	x0, x19
00000000003155bc	mov	x1, x22
00000000003155c0	bl	__ZNK5ccSet8ContainsERKS_
00000000003155c4	tbz	w0, #0x0, 0x3155ec
00000000003155c8	ldr	w0, [x22, #0x54]
00000000003155cc	tbz	w0, #0x1f, 0x3155dc
00000000003155d0	mov	x0, x22
00000000003155d4	bl	__ZNK5ccSet14CountTotalBitsEv
00000000003155d8	str	w0, [x22, #0x54]
00000000003155dc	cmp	w0, #0x4
00000000003155e0	cinc	w23, w23, gt
00000000003155e4	tbz	w24, #0x0, 0x315600
00000000003155e8	mov	w24, #0x1
00000000003155ec	sub	x0, x29, #0x100
00000000003155f0	mov	x1, x21
00000000003155f4	bl	__ZNK5ccSet7NextMemEi
00000000003155f8	mov	x21, x0
00000000003155fc	b	0x3155a8
0000000000315600	sub	x0, x29, #0x100
0000000000315604	mov	w1, #-0x1
0000000000315608	bl	__ZNK5ccSet7NextMemEi
000000000031560c	mov	x22, x0
0000000000315610	mov	w24, #0x0
0000000000315614	sxtw	x25, w21
0000000000315618	cmn	w22, #0x1
000000000031561c	b.eq	0x3155ec
0000000000315620	cmp	w22, w21
0000000000315624	b.le	0x3156d0
0000000000315628	ldr	x8, [x20, #0x420]
000000000031562c	ldr	x9, [x8, x25, lsl #3]
0000000000315630	add	x0, x9, #0x58
0000000000315634	ldr	x8, [x8, w22, sxtw #3]
0000000000315638	add	x1, x8, #0x58
000000000031563c	bl	__ZNK5ccSet10IntersectsERKS_
0000000000315640	cbz	w0, 0x3156d0
0000000000315644	sxtw	x8, w22
0000000000315648	ldr	x9, [x20, #0x420]
000000000031564c	ldr	x10, [x9, x25, lsl #3]
0000000000315650	add	x0, x10, #0x58
0000000000315654	ldr	x8, [x9, x8, lsl #3]
0000000000315658	add	x1, x8, #0x58
000000000031565c	add	x8, sp, #0x60
0000000000315660	bl	__ZNK5ccSetanERKS_
0000000000315664	ldr	w0, [sp, #0xb4]
0000000000315668	tbz	w0, #0x1f, 0x315678
000000000031566c	add	x0, sp, #0x60
0000000000315670	bl	__ZNK5ccSet14CountTotalBitsEv
0000000000315674	str	w0, [sp, #0xb4]
0000000000315678	cmp	w0, #0x1
000000000031567c	b.le	0x315688
0000000000315680	mov	w26, #0x1
0000000000315684	b	0x3156c4
0000000000315688	add	x8, sp, #0x8
000000000031568c	add	x1, sp, #0x60
0000000000315690	mov	x0, x20
0000000000315694	mov	w2, #0x0
0000000000315698	mov	w3, #0x0
000000000031569c	bl	__ZNK10ccRingInfo13GetBondsRingsERK5ccSetNS_16FindRingBondTypeENS_8RingTypeE
00000000003156a0	ldr	w0, [sp, #0x5c]
00000000003156a4	tbz	w0, #0x1f, 0x3156b4
00000000003156a8	add	x0, sp, #0x8
00000000003156ac	bl	__ZNK5ccSet14CountTotalBitsEv
00000000003156b0	str	w0, [sp, #0x5c]
00000000003156b4	cmp	w0, #0x2
00000000003156b8	cset	w26, gt
00000000003156bc	add	x0, sp, #0x8
00000000003156c0	bl	__ZN5ccSetD1Ev
00000000003156c4	orr	w24, w26, w24
00000000003156c8	add	x0, sp, #0x60
00000000003156cc	bl	__ZN5ccSetD1Ev
00000000003156d0	sub	x0, x29, #0x100
00000000003156d4	mov	x1, x22
00000000003156d8	bl	__ZNK5ccSet7NextMemEi
00000000003156dc	mov	x22, x0
00000000003156e0	b	0x315618
00000000003156e4	tst	w24, #0x1
00000000003156e8	mov	w8, #0x67
00000000003156ec	mov	w9, #0x69
00000000003156f0	csel	w8, w9, w8, ne
00000000003156f4	mov	w9, #0x68
00000000003156f8	cmp	w23, #0x1
00000000003156fc	csel	w19, w8, w9, gt
0000000000315700	b	0x315750
0000000000315704	sub	x8, x29, #0x100
0000000000315708	mov	x0, x21
000000000031570c	mov	w1, #0x6
0000000000315710	mov	w2, #0x0
0000000000315714	bl	__ZNK10ccMolecule14GetAtomsOfTypeEib
0000000000315718	sub	x0, x29, #0x100
000000000031571c	mov	x1, x19
0000000000315720	bl	__ZNK5ccSet8ContainsERKS_
0000000000315724	mov	x19, x0
0000000000315728	sub	x0, x29, #0x100
000000000031572c	bl	__ZN5ccSetD1Ev
0000000000315730	cmp	w22, #0x0
0000000000315734	mov	w8, #0x6a
0000000000315738	cinc	w8, w8, eq
000000000031573c	mov	w9, #0x6c
0000000000315740	cmp	w19, #0x0
; ... (truncated 71 instructions)
```

### `SNParentHydride::SNParentHydride(SNNamedObject const*, ccSet const&, molecularBaseType)`

- **符号原名**：`__ZN15SNParentHydrideC2EPK13SNNamedObjectRK5ccSet17molecularBaseType`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：294 行

```asm
00000000003164b0	sub	sp, sp, #0x130
00000000003164b4	stp	x28, x27, [sp, #0xd0]
00000000003164b8	stp	x26, x25, [sp, #0xe0]
00000000003164bc	stp	x24, x23, [sp, #0xf0]
00000000003164c0	stp	x22, x21, [sp, #0x100]
00000000003164c4	stp	x20, x19, [sp, #0x110]
00000000003164c8	stp	x29, x30, [sp, #0x120]
00000000003164cc	add	x29, sp, #0x120
00000000003164d0	mov	x22, x3
00000000003164d4	mov	x21, x2
00000000003164d8	mov	x28, x1
00000000003164dc	mov	x19, x0
00000000003164e0	adrp	x8, 1711 ; 0x9c5000
00000000003164e4	add	x8, x8, #0xff0
00000000003164e8	str	x8, [x0]
00000000003164ec	mov	x8, x0
00000000003164f0	str	xzr, [x8, #0x8]!
00000000003164f4	str	x8, [sp, #0x10]
00000000003164f8	stp	xzr, xzr, [x0, #0x10]
00000000003164fc	add	x8, x0, #0x20
0000000000316500	stp	x8, x8, [x0, #0x20]
0000000000316504	str	x8, [sp, #0x68]
0000000000316508	add	x20, x0, #0x38
000000000031650c	str	xzr, [x0, #0x30]
0000000000316510	mov	x0, x20
0000000000316514	mov	w1, #-0x1
0000000000316518	bl	__ZN5ccSetC1Ei
000000000031651c	add	x23, x19, #0x90
0000000000316520	mov	x0, x23
0000000000316524	mov	w1, #-0x1
0000000000316528	str	x20, [sp, #0x60]
000000000031652c	bl	__ZN5ccSetC1Ei
0000000000316530	add	x24, x19, #0xe8
0000000000316534	mov	x0, x24
0000000000316538	mov	w1, #-0x1
000000000031653c	str	x23, [sp, #0x58]
0000000000316540	bl	__ZN5ccSetC1Ei
0000000000316544	add	x25, x19, #0x140
0000000000316548	mov	x0, x25
000000000031654c	mov	w1, #-0x1
0000000000316550	str	x24, [sp, #0x50]
0000000000316554	bl	__ZN5ccSetC1Ei
0000000000316558	add	x8, x19, #0x1a0
000000000031655c	stp	x8, xzr, [x19, #0x198]
0000000000316560	stp	x8, x25, [sp, #0x40]
0000000000316564	stp	xzr, xzr, [x19, #0x1a8]
0000000000316568	stp	xzr, xzr, [x19, #0x1b8]
000000000031656c	str	w22, [x19, #0x1c8]
0000000000316570	str	wzr, [x19, #0x1cc]
0000000000316574	mov	w8, #0x1
0000000000316578	add	x22, x19, #0x1d8
000000000031657c	strh	w8, [x19, #0x1d0]
0000000000316580	mov	x0, x22
0000000000316584	mov	w1, #-0x1
0000000000316588	bl	__ZN5ccSetC1Ei
000000000031658c	add	x26, x19, #0x230
0000000000316590	mov	x0, x26
0000000000316594	mov	w1, #-0x1
0000000000316598	str	x22, [sp, #0x38]
000000000031659c	bl	__ZN5ccSetC1Ei
00000000003165a0	add	x8, x19, #0x290
00000000003165a4	str	xzr, [x19, #0x298]
00000000003165a8	str	xzr, [x19, #0x290]
00000000003165ac	stp	x8, x26, [sp, #0x28]
00000000003165b0	str	x8, [x19, #0x288]
00000000003165b4	add	x8, x19, #0x2a8
00000000003165b8	str	xzr, [x19, #0x2a8]
00000000003165bc	str	xzr, [x19, #0x2b8]
00000000003165c0	str	xzr, [x19, #0x2b0]
00000000003165c4	str	x8, [sp, #0x20]
00000000003165c8	str	x8, [x19, #0x2a0]
00000000003165cc	add	x8, x19, #0x2d0
00000000003165d0	str	xzr, [x19, #0x2d8]
00000000003165d4	str	xzr, [x19, #0x2d0]
00000000003165d8	strb	wzr, [x19, #0x2c0]
00000000003165dc	str	x8, [sp, #0x18]
00000000003165e0	str	x8, [x19, #0x2c8]
00000000003165e4	mov	w8, #0x1
00000000003165e8	strh	w8, [x19, #0x2e0]
00000000003165ec	str	xzr, [x19, #0x2e8]
00000000003165f0	str	xzr, [x19, #0x2f8]
00000000003165f4	str	xzr, [x19, #0x2f0]
00000000003165f8	cbz	x28, 0x316610
00000000003165fc	ldr	x8, [x28]
0000000000316600	ldr	x8, [x8, #0x230]
0000000000316604	mov	x0, x28
0000000000316608	blr	x8
000000000031660c	b	0x316614
0000000000316610	mov	w0, #0x0
0000000000316614	strb	w0, [x19, #0x300]
0000000000316618	add	x27, x19, #0x308
000000000031661c	mov	x0, x27
0000000000316620	mov	x1, x21
0000000000316624	bl	__ZN5ccSetC1ERKS_
0000000000316628	add	x21, x19, #0x360
000000000031662c	mov	x0, x21
0000000000316630	mov	w1, #-0x1
0000000000316634	bl	__ZN5ccSetC1Ei
0000000000316638	add	x22, x19, #0x3b8
000000000031663c	mov	x0, x22
0000000000316640	mov	w1, #-0x1
0000000000316644	bl	__ZN5ccSetC1Ei
0000000000316648	add	x23, x19, #0x410
000000000031664c	mov	x0, x23
0000000000316650	mov	w1, #-0x1
0000000000316654	bl	__ZN5ccSetC1Ei
0000000000316658	add	x24, x19, #0x468
000000000031665c	mov	x0, x24
0000000000316660	mov	w1, #-0x1
0000000000316664	bl	__ZN5ccSetC1Ei
0000000000316668	add	x25, x19, #0x4c0
000000000031666c	mov	x0, x25
0000000000316670	mov	w1, #-0x1
0000000000316674	bl	__ZN5ccSetC1Ei
0000000000316678	ldr	x8, [x28]
000000000031667c	ldr	x8, [x8, #0x20]
0000000000316680	mov	x0, x28
0000000000316684	blr	x8
0000000000316688	str	x0, [x19, #0x518]
000000000031668c	str	x28, [x19, #0x520]
0000000000316690	str	xzr, [x19, #0x528]
0000000000316694	strh	wzr, [x19, #0x530]
0000000000316698	add	x26, x19, #0x540
000000000031669c	str	xzr, [x19, #0x540]
00000000003166a0	str	xzr, [x19, #0x550]
00000000003166a4	str	xzr, [x19, #0x548]
00000000003166a8	str	x26, [x19, #0x538]
00000000003166ac	str	xzr, [x19, #0x560]
00000000003166b0	str	xzr, [x19, #0x558]
00000000003166b4	add	x20, x19, #0x570
00000000003166b8	str	xzr, [x19, #0x578]
00000000003166bc	str	xzr, [x19, #0x570]
00000000003166c0	str	x20, [x19, #0x568]
00000000003166c4	mov	x0, x23
00000000003166c8	bl	__ZN5ccSet5clearEv
00000000003166cc	mov	x0, x24
00000000003166d0	bl	__ZN5ccSet5clearEv
00000000003166d4	mov	x0, x22
00000000003166d8	bl	__ZN5ccSet5clearEv
00000000003166dc	ldr	x0, [x19, #0x518]
00000000003166e0	mov	w1, #0x20
00000000003166e4	mov	w2, #0x10
00000000003166e8	mov	w3, #0x0
00000000003166ec	mov	x4, #0x0
00000000003166f0	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
00000000003166f4	add	x8, sp, #0x70
00000000003166f8	mov	x1, x27
00000000003166fc	bl	__ZNK5ccAdj12JoiningBondsERK5ccSet
0000000000316700	add	x1, sp, #0x70
0000000000316704	mov	x0, x21
0000000000316708	bl	__ZN5ccSetaSERKS_
000000000031670c	add	x0, sp, #0x70
0000000000316710	bl	__ZN5ccSetD1Ev
0000000000316714	ldr	x8, [x19]
0000000000316718	ldr	x8, [x8, #0x1a8]
000000000031671c	mov	x0, x19
0000000000316720	blr	x8
0000000000316724	mov	x0, x19
0000000000316728	mov	x1, x23
000000000031672c	bl	__ZNK15SNParentHydride16GetAllChainAtomsER5ccSet
0000000000316730	mov	x0, x19
0000000000316734	mov	x1, x24
0000000000316738	bl	__ZNK15SNParentHydride16GetAllChainBondsER5ccSet
000000000031673c	mov	w0, #0x18
0000000000316740	bl	0x889298 ; symbol stub for: __Znwm
0000000000316744	add	x8, x28, #0xc50
0000000000316748	stp	x8, x19, [x0, #0x8]
000000000031674c	ldr	x9, [x28, #0xc50]
0000000000316750	str	x9, [x0]
0000000000316754	str	x0, [x9, #0x8]
0000000000316758	str	x0, [x28, #0xc50]
000000000031675c	ldr	x8, [x28, #0xc60]
0000000000316760	add	x8, x8, #0x1
0000000000316764	str	x8, [x28, #0xc60]
0000000000316768	ldr	x8, [x19]
000000000031676c	ldr	x8, [x8, #0x1b8]
0000000000316770	mov	x0, x19
0000000000316774	blr	x8
0000000000316778	mov	x0, x19
000000000031677c	ldp	x29, x30, [sp, #0x120]
0000000000316780	ldp	x20, x19, [sp, #0x110]
0000000000316784	ldp	x22, x21, [sp, #0x100]
0000000000316788	ldp	x24, x23, [sp, #0xf0]
000000000031678c	ldp	x26, x25, [sp, #0xe0]
0000000000316790	ldp	x28, x27, [sp, #0xd0]
0000000000316794	add	sp, sp, #0x130
0000000000316798	ret
000000000031679c	str	x0, [sp, #0x8]
00000000003167a0	add	x0, sp, #0x70
00000000003167a4	bl	__ZN5ccSetD1Ev
00000000003167a8	b	0x31681c
00000000003167ac	str	x0, [sp, #0x8]
00000000003167b0	b	0x316850
00000000003167b4	str	x0, [sp, #0x8]
00000000003167b8	b	0x316858
00000000003167bc	str	x0, [sp, #0x8]
00000000003167c0	b	0x316860
00000000003167c4	str	x0, [sp, #0x8]
00000000003167c8	b	0x316868
00000000003167cc	str	x0, [sp, #0x8]
00000000003167d0	b	0x316870
00000000003167d4	str	x0, [sp, #0x8]
00000000003167d8	b	0x316878
00000000003167dc	str	x0, [sp, #0x8]
00000000003167e0	b	0x3168d4
00000000003167e4	str	x0, [sp, #0x8]
00000000003167e8	b	0x3168dc
00000000003167ec	str	x0, [sp, #0x8]
00000000003167f0	b	0x31690c
00000000003167f4	str	x0, [sp, #0x8]
00000000003167f8	b	0x316914
00000000003167fc	str	x0, [sp, #0x8]
0000000000316800	b	0x31691c
0000000000316804	str	x0, [sp, #0x8]
0000000000316808	b	0x316924
000000000031680c	str	x0, [sp, #0x8]
0000000000316810	b	0x316880
0000000000316814	b	0x316818
0000000000316818	str	x0, [sp, #0x8]
000000000031681c	add	x8, x19, #0x538
0000000000316820	str	x8, [sp]
0000000000316824	add	x28, x19, #0x550
0000000000316828	add	x0, x19, #0x568
000000000031682c	ldr	x1, [x20]
0000000000316830	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_3setIiNS_4lessIiEENS_9allocatorIiEEEEEENS_19__map_value_compareIiS8_S4_Lb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
0000000000316834	ldr	x0, [x28]
0000000000316838	cbz	x0, 0x316844
000000000031683c	str	x0, [x19, #0x558]
0000000000316840	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000316844	ldr	x1, [x26]
0000000000316848	ldr	x0, [sp]
000000000031684c	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_6vectorIP24SNNamedObjectSubstituentNS_9allocatorIS4_EEEEEENS_19__map_value_compareIiS8_NS_4lessIiEELb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
0000000000316850	mov	x0, x25
0000000000316854	bl	__ZN5ccSetD1Ev
0000000000316858	mov	x0, x24
000000000031685c	bl	__ZN5ccSetD1Ev
0000000000316860	mov	x0, x23
0000000000316864	bl	__ZN5ccSetD1Ev
0000000000316868	mov	x0, x22
000000000031686c	bl	__ZN5ccSetD1Ev
0000000000316870	mov	x0, x21
0000000000316874	bl	__ZN5ccSetD1Ev
0000000000316878	mov	x0, x27
000000000031687c	bl	__ZN5ccSetD1Ev
0000000000316880	add	x21, x19, #0x288
0000000000316884	add	x22, x19, #0x2a0
0000000000316888	add	x23, x19, #0x2c8
000000000031688c	add	x8, x19, #0x2e8
0000000000316890	str	x8, [sp, #0x70]
0000000000316894	add	x0, sp, #0x70
; ... (truncated 44 instructions)
```

### `SNParentHydride::SNParentHydride(SNNamedObject const*)`

- **符号原名**：`__ZN15SNParentHydrideC2EPK13SNNamedObject`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：275 行

```asm
0000000000316060	sub	sp, sp, #0xe0
0000000000316064	stp	x28, x27, [sp, #0x80]
0000000000316068	stp	x26, x25, [sp, #0x90]
000000000031606c	stp	x24, x23, [sp, #0xa0]
0000000000316070	stp	x22, x21, [sp, #0xb0]
0000000000316074	stp	x20, x19, [sp, #0xc0]
0000000000316078	stp	x29, x30, [sp, #0xd0]
000000000031607c	add	x29, sp, #0xd0
0000000000316080	mov	x27, x1
0000000000316084	mov	x19, x0
0000000000316088	adrp	x8, 1711 ; 0x9c5000
000000000031608c	add	x8, x8, #0xff0
0000000000316090	str	x8, [x0]
0000000000316094	mov	x20, x0
0000000000316098	str	xzr, [x20, #0x8]!
000000000031609c	stp	xzr, xzr, [x0, #0x10]
00000000003160a0	add	x21, x0, #0x20
00000000003160a4	stp	x21, x21, [x0, #0x20]
00000000003160a8	add	x26, x0, #0x38
00000000003160ac	str	xzr, [x0, #0x30]
00000000003160b0	mov	x0, x26
00000000003160b4	mov	w1, #-0x1
00000000003160b8	str	x20, [sp, #0x38]
00000000003160bc	str	x21, [sp, #0x68]
00000000003160c0	bl	__ZN5ccSetC1Ei
00000000003160c4	add	x28, x19, #0x90
00000000003160c8	mov	x0, x28
00000000003160cc	mov	w1, #-0x1
00000000003160d0	str	x26, [sp, #0x60]
00000000003160d4	bl	__ZN5ccSetC1Ei
00000000003160d8	add	x24, x19, #0xe8
00000000003160dc	mov	x0, x24
00000000003160e0	mov	w1, #-0x1
00000000003160e4	str	x28, [sp, #0x58]
00000000003160e8	bl	__ZN5ccSetC1Ei
00000000003160ec	add	x25, x19, #0x140
00000000003160f0	mov	x0, x25
00000000003160f4	mov	w1, #-0x1
00000000003160f8	str	x24, [sp, #0x50]
00000000003160fc	bl	__ZN5ccSetC1Ei
0000000000316100	add	x22, x19, #0x1a0
0000000000316104	stp	x22, xzr, [x19, #0x198]
0000000000316108	stp	xzr, xzr, [x19, #0x1a8]
000000000031610c	stp	xzr, xzr, [x19, #0x1b8]
0000000000316110	adrp	x8, 1612 ; 0x962000
0000000000316114	ldr	d0, [x8, #0x1f0]
0000000000316118	str	d0, [x19, #0x1c8]
000000000031611c	mov	w8, #0x1
0000000000316120	strh	w8, [x19, #0x1d0]
0000000000316124	add	x23, x19, #0x1d8
0000000000316128	mov	x0, x23
000000000031612c	mov	w1, #-0x1
0000000000316130	stp	x22, x25, [sp, #0x40]
0000000000316134	bl	__ZN5ccSetC1Ei
0000000000316138	add	x0, x19, #0x230
000000000031613c	stp	x0, x23, [sp, #0x28]
0000000000316140	mov	w1, #-0x1
0000000000316144	bl	__ZN5ccSetC1Ei
0000000000316148	add	x8, x19, #0x290
000000000031614c	str	xzr, [x19, #0x298]
0000000000316150	str	xzr, [x19, #0x290]
0000000000316154	str	x8, [sp, #0x20]
0000000000316158	str	x8, [x19, #0x288]
000000000031615c	add	x8, x19, #0x2a8
0000000000316160	str	xzr, [x19, #0x2a8]
0000000000316164	str	xzr, [x19, #0x2b8]
0000000000316168	str	xzr, [x19, #0x2b0]
000000000031616c	str	x8, [sp, #0x18]
0000000000316170	str	x8, [x19, #0x2a0]
0000000000316174	add	x8, x19, #0x2d0
0000000000316178	str	xzr, [x19, #0x2d8]
000000000031617c	str	xzr, [x19, #0x2d0]
0000000000316180	strb	wzr, [x19, #0x2c0]
0000000000316184	str	x8, [sp, #0x10]
0000000000316188	str	x8, [x19, #0x2c8]
000000000031618c	mov	w8, #0x1
0000000000316190	strh	w8, [x19, #0x2e0]
0000000000316194	str	xzr, [x19, #0x2e8]
0000000000316198	str	xzr, [x19, #0x2f8]
000000000031619c	str	xzr, [x19, #0x2f0]
00000000003161a0	cbz	x27, 0x3161dc
00000000003161a4	ldr	x8, [x27]
00000000003161a8	ldr	x8, [x8, #0x230]
00000000003161ac	mov	x0, x27
00000000003161b0	blr	x8
00000000003161b4	strb	w0, [x19, #0x300]
00000000003161b8	ldr	x8, [x27]
00000000003161bc	ldr	x8, [x8, #0x20]
00000000003161c0	mov	x0, x27
00000000003161c4	blr	x8
00000000003161c8	ldr	x8, [x0]
00000000003161cc	ldr	x8, [x8, #0x130]
00000000003161d0	blr	x8
00000000003161d4	mov	x1, x0
00000000003161d8	b	0x3161e4
00000000003161dc	strb	wzr, [x19, #0x300]
00000000003161e0	mov	w1, #-0x1
00000000003161e4	add	x0, x19, #0x308
00000000003161e8	stur	x0, [x29, #-0x60]
00000000003161ec	bl	__ZN5ccSetC1Ei
00000000003161f0	add	x0, x19, #0x360
00000000003161f4	str	x0, [sp, #0x8]
00000000003161f8	mov	w1, #-0x1
00000000003161fc	bl	__ZN5ccSetC1Ei
0000000000316200	add	x22, x19, #0x3b8
0000000000316204	mov	x0, x22
0000000000316208	mov	w1, #-0x1
000000000031620c	bl	__ZN5ccSetC1Ei
0000000000316210	add	x23, x19, #0x410
0000000000316214	mov	x0, x23
0000000000316218	mov	w1, #-0x1
000000000031621c	bl	__ZN5ccSetC1Ei
0000000000316220	add	x24, x19, #0x468
0000000000316224	mov	x0, x24
0000000000316228	mov	w1, #-0x1
000000000031622c	bl	__ZN5ccSetC1Ei
0000000000316230	add	x25, x19, #0x4c0
0000000000316234	mov	x0, x25
0000000000316238	mov	w1, #-0x1
000000000031623c	bl	__ZN5ccSetC1Ei
0000000000316240	cbz	x27, 0x316258
0000000000316244	ldr	x8, [x27]
0000000000316248	ldr	x8, [x8, #0x20]
000000000031624c	mov	x0, x27
0000000000316250	blr	x8
0000000000316254	b	0x316260
0000000000316258	adrp	x0, 1759 ; 0x9f5000
000000000031625c	add	x0, x0, #0xea8
0000000000316260	str	x0, [x19, #0x518]
0000000000316264	str	x27, [x19, #0x520]
0000000000316268	str	xzr, [x19, #0x528]
000000000031626c	strh	wzr, [x19, #0x530]
0000000000316270	add	x8, x19, #0x538
0000000000316274	str	x8, [sp]
0000000000316278	add	x21, x19, #0x540
000000000031627c	str	xzr, [x19, #0x540]
0000000000316280	str	xzr, [x19, #0x550]
0000000000316284	str	xzr, [x19, #0x548]
0000000000316288	str	x21, [x19, #0x538]
000000000031628c	add	x26, x19, #0x550
0000000000316290	str	xzr, [x19, #0x560]
0000000000316294	str	xzr, [x19, #0x558]
0000000000316298	add	x20, x19, #0x568
000000000031629c	add	x28, x19, #0x570
00000000003162a0	str	xzr, [x19, #0x578]
00000000003162a4	str	xzr, [x19, #0x570]
00000000003162a8	str	x28, [x19, #0x568]
00000000003162ac	mov	x0, x23
00000000003162b0	bl	__ZN5ccSet5clearEv
00000000003162b4	mov	x0, x24
00000000003162b8	bl	__ZN5ccSet5clearEv
00000000003162bc	mov	x0, x22
00000000003162c0	bl	__ZN5ccSet5clearEv
00000000003162c4	ldur	x0, [x29, #-0x60]
00000000003162c8	bl	__ZN5ccSet5clearEv
00000000003162cc	cbz	x27, 0x3162fc
00000000003162d0	mov	w0, #0x18
00000000003162d4	bl	0x889298 ; symbol stub for: __Znwm
00000000003162d8	add	x8, x27, #0xc50
00000000003162dc	stp	x8, x19, [x0, #0x8]
00000000003162e0	ldr	x9, [x27, #0xc50]
00000000003162e4	str	x9, [x0]
00000000003162e8	str	x0, [x9, #0x8]
00000000003162ec	str	x0, [x27, #0xc50]
00000000003162f0	ldr	x8, [x27, #0xc60]
00000000003162f4	add	x8, x8, #0x1
00000000003162f8	str	x8, [x27, #0xc60]
00000000003162fc	mov	x0, x19
0000000000316300	ldp	x29, x30, [sp, #0xd0]
0000000000316304	ldp	x20, x19, [sp, #0xc0]
0000000000316308	ldp	x22, x21, [sp, #0xb0]
000000000031630c	ldp	x24, x23, [sp, #0xa0]
0000000000316310	ldp	x26, x25, [sp, #0x90]
0000000000316314	ldp	x28, x27, [sp, #0x80]
0000000000316318	add	sp, sp, #0xe0
000000000031631c	ret
0000000000316320	mov	x27, x0
0000000000316324	b	0x3163b4
0000000000316328	mov	x27, x0
000000000031632c	b	0x3163bc
0000000000316330	mov	x27, x0
0000000000316334	b	0x3163c4
0000000000316338	mov	x27, x0
000000000031633c	b	0x3163cc
0000000000316340	mov	x27, x0
0000000000316344	b	0x3163d4
0000000000316348	mov	x27, x0
000000000031634c	b	0x3163dc
0000000000316350	mov	x27, x0
0000000000316354	b	0x316438
0000000000316358	mov	x27, x0
000000000031635c	b	0x316440
0000000000316360	mov	x27, x0
0000000000316364	b	0x316470
0000000000316368	mov	x27, x0
000000000031636c	b	0x316478
0000000000316370	mov	x27, x0
0000000000316374	b	0x316480
0000000000316378	mov	x27, x0
000000000031637c	b	0x316488
0000000000316380	mov	x27, x0
0000000000316384	b	0x3163e4
0000000000316388	mov	x27, x0
000000000031638c	ldr	x1, [x28]
0000000000316390	mov	x0, x20
0000000000316394	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_3setIiNS_4lessIiEENS_9allocatorIiEEEEEENS_19__map_value_compareIiS8_S4_Lb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
0000000000316398	ldr	x0, [x26]
000000000031639c	cbz	x0, 0x3163a8
00000000003163a0	str	x0, [x19, #0x558]
00000000003163a4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003163a8	ldr	x1, [x21]
00000000003163ac	ldr	x0, [sp]
00000000003163b0	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_6vectorIP24SNNamedObjectSubstituentNS_9allocatorIS4_EEEEEENS_19__map_value_compareIiS8_NS_4lessIiEELb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
00000000003163b4	mov	x0, x25
00000000003163b8	bl	__ZN5ccSetD1Ev
00000000003163bc	mov	x0, x24
00000000003163c0	bl	__ZN5ccSetD1Ev
00000000003163c4	mov	x0, x23
00000000003163c8	bl	__ZN5ccSetD1Ev
00000000003163cc	mov	x0, x22
00000000003163d0	bl	__ZN5ccSetD1Ev
00000000003163d4	ldr	x0, [sp, #0x8]
00000000003163d8	bl	__ZN5ccSetD1Ev
00000000003163dc	ldur	x0, [x29, #-0x60]
00000000003163e0	bl	__ZN5ccSetD1Ev
00000000003163e4	add	x20, x19, #0x288
00000000003163e8	add	x21, x19, #0x2a0
00000000003163ec	add	x22, x19, #0x2c8
00000000003163f0	add	x8, x19, #0x2e8
00000000003163f4	stur	x8, [x29, #-0x58]
00000000003163f8	sub	x0, x29, #0x58
00000000003163fc	bl	__ZNSt3__16vectorINS0_IiNS_9allocatorIiEEEENS1_IS3_EEE16__destroy_vectorclB8ue170006Ev
0000000000316400	ldr	x8, [sp, #0x10]
0000000000316404	ldr	x1, [x8]
0000000000316408	mov	x0, x22
000000000031640c	bl	__ZNSt3__16__treeINS_12__value_typeIi5ccSetEENS_19__map_value_compareIiS3_NS_4lessIiEELb1EEENS_9allocatorIS3_EEE7destroyEPNS_11__tree_nodeIS3_PvEE
0000000000316410	ldr	x8, [sp, #0x18]
0000000000316414	ldr	x1, [x8]
0000000000316418	mov	x0, x21
000000000031641c	bl	__ZNSt3__16__treeINS_12__value_typeIi13ccCIPBondTypeEENS_19__map_value_compareIiS3_NS_4lessIiEELb1EEENS_9allocatorIS3_EEE7destroyEPNS_11__tree_nodeIS3_PvEE
0000000000316420	ldr	x8, [sp, #0x20]
0000000000316424	ldr	x1, [x8]
0000000000316428	mov	x0, x20
000000000031642c	bl	__ZNSt3__16__treeINS_12__value_typeIi13ccCIPAtomTypeEENS_19__map_value_compareIiS3_NS_4lessIiEELb1EEENS_9allocatorIS3_EEE7destroyEPNS_11__tree_nodeIS3_PvEE
0000000000316430	ldr	x0, [sp, #0x28]
0000000000316434	bl	__ZN5ccSetD1Ev
0000000000316438	ldr	x0, [sp, #0x30]
000000000031643c	bl	__ZN5ccSetD1Ev
0000000000316440	add	x20, x19, #0x198
0000000000316444	add	x8, x19, #0x1b0
; ... (truncated 25 instructions)
```

### `SNParentHydride::LoadLocantsAlphabeticallyBySubstituentName(std::__1::map<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::multimap<int, int, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, int>>>, std::__1::less<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>, std::__1::allocator<std::__1::pair<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const, std::__1::multimap<int, int, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, int>>>>>>&, bool)`

- **符号原名**：`__ZN15SNParentHydride42LoadLocantsAlphabeticallyBySubstituentNameERNSt3__13mapINS0_12basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEENS0_8multimapIiiNS0_4lessIiEENS5_INS0_4pairIKiiEEEEEENS9_IS7_EENS5_INSB_IKS7_SF_EEEEEEb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：267 行

```asm
000000000031966c	sub	sp, sp, #0x140
0000000000319670	stp	x28, x27, [sp, #0xe0]
0000000000319674	stp	x26, x25, [sp, #0xf0]
0000000000319678	stp	x24, x23, [sp, #0x100]
000000000031967c	stp	x22, x21, [sp, #0x110]
0000000000319680	stp	x20, x19, [sp, #0x120]
0000000000319684	stp	x29, x30, [sp, #0x130]
0000000000319688	add	x29, sp, #0x130
000000000031968c	mov	x19, x2
0000000000319690	mov	x20, x1
0000000000319694	mov	x21, x0
0000000000319698	ldrb	w8, [x0, #0x531]
000000000031969c	cbnz	w8, 0x3196a8
00000000003196a0	mov	x0, x21
00000000003196a4	bl	__ZNK15SNParentHydride16FindSubstituentsEv
00000000003196a8	ldr	x27, [x21, #0x538]
00000000003196ac	add	x25, x21, #0x540
00000000003196b0	add	x22, x21, #0x308
00000000003196b4	add	x26, sp, #0x18
00000000003196b8	adrp	x23, 1675 ; 0x9a4000
00000000003196bc	ldr	x23, [x23, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000003196c0	ldrb	w8, [x21, #0x531]
00000000003196c4	cbnz	w8, 0x3196d0
00000000003196c8	mov	x0, x21
00000000003196cc	bl	__ZNK15SNParentHydride16FindSubstituentsEv
00000000003196d0	cmp	x27, x25
00000000003196d4	b.eq	0x319898
00000000003196d8	ldr	x28, [x27, #0x28]
00000000003196dc	ldr	x8, [x27, #0x30]
00000000003196e0	cmp	x28, x8
00000000003196e4	b.eq	0x319860
00000000003196e8	ldr	x0, [x28]
00000000003196ec	ldr	x8, [x0]
00000000003196f0	ldr	x8, [x8, #0x208]
00000000003196f4	blr	x8
00000000003196f8	mov	x1, x0
00000000003196fc	add	x0, sp, #0x70
0000000000319700	bl	__ZN5ccSetC1ERKS_
0000000000319704	cbz	w19, 0x319724
0000000000319708	ldr	w0, [sp, #0xc4]
000000000031970c	tbz	w0, #0x1f, 0x31971c
0000000000319710	add	x0, sp, #0x70
0000000000319714	bl	__ZNK5ccSet14CountTotalBitsEv
0000000000319718	str	w0, [sp, #0xc4]
000000000031971c	cmp	w0, #0x1
0000000000319720	b.eq	0x3197dc
0000000000319724	ldr	w8, [sp, #0xc0]
0000000000319728	cmn	w8, #0x1
000000000031972c	b.eq	0x31975c
0000000000319730	add	x1, sp, #0x70
0000000000319734	mov	x0, x22
0000000000319738	bl	__ZNK5ccSet10IntersectsERKS_
000000000031973c	tbnz	w0, #0x0, 0x319764
0000000000319740	ldr	x8, [x21]
0000000000319744	ldr	x8, [x8, #0xf8]
0000000000319748	mov	x0, x21
000000000031974c	blr	x8
0000000000319750	add	x1, sp, #0x70
0000000000319754	bl	__ZNK5ccSet10IntersectsERKS_
0000000000319758	tbnz	w0, #0x0, 0x319764
000000000031975c	mov	w0, #0x41a
0000000000319760	bl	__Z16ThrowSNExceptioni
0000000000319764	ldr	x0, [x28]
0000000000319768	ldr	x8, [x0]
000000000031976c	ldr	x8, [x8, #0x20]
0000000000319770	blr	x8
0000000000319774	ldr	x8, [x0]
0000000000319778	ldr	x8, [x8, #0x130]
000000000031977c	blr	x8
0000000000319780	cmp	w0, #0x1
0000000000319784	b.ne	0x3197ec
0000000000319788	ldr	x0, [x28]
000000000031978c	ldr	x8, [x0]
0000000000319790	ldr	x8, [x8, #0x20]
0000000000319794	blr	x8
0000000000319798	ldr	x8, [x0]
000000000031979c	ldr	x8, [x8, #0x198]
00000000003197a0	mov	w1, #0x0
00000000003197a4	blr	x8
00000000003197a8	ldr	w8, [x0, #0x14]
00000000003197ac	cmp	w8, #0x1
00000000003197b0	b.ne	0x3197ec
00000000003197b4	ldr	x0, [x28]
00000000003197b8	ldr	x8, [x0]
00000000003197bc	ldr	x8, [x8, #0x20]
00000000003197c0	blr	x8
00000000003197c4	ldr	x8, [x0]
00000000003197c8	ldr	x8, [x8, #0x198]
00000000003197cc	mov	w1, #0x0
00000000003197d0	blr	x8
00000000003197d4	ldrh	w8, [x0, #0x38]
00000000003197d8	cbz	w8, 0x3197ec
00000000003197dc	add	x0, sp, #0x70
00000000003197e0	bl	__ZN5ccSetD1Ev
00000000003197e4	add	x28, x28, #0x8
00000000003197e8	b	0x3196dc
00000000003197ec	add	x0, sp, #0x70
00000000003197f0	mov	w1, #-0x1
00000000003197f4	bl	__ZNK5ccSet7NextMemEi
00000000003197f8	mov	x24, x0
00000000003197fc	cmn	w24, #0x1
0000000000319800	b.eq	0x3197dc
0000000000319804	ldr	x0, [x28]
0000000000319808	add	x8, sp, #0x18
000000000031980c	bl	__ZN13SNNamedObject22GetAlphabetizationNameEv
0000000000319810	str	x26, [sp]
0000000000319814	add	x1, sp, #0x18
0000000000319818	mov	x3, sp
000000000031981c	sub	x4, x29, #0x60
0000000000319820	mov	x0, x20
0000000000319824	mov	x2, x23
0000000000319828	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_8multimapIiiNS_4lessIiEENS5_INS_4pairIKiiEEEEEEEENS_19__map_value_compareIS7_SG_NS9_IS7_EELb1EEENS5_ISG_EEE25__emplace_unique_key_argsIS7_JRKNS_21piecewise_construct_tENS_5tupleIJOS7_EEENSQ_IJEEEEEENSB_INS_15__tree_iteratorISG_PNS_11__tree_nodeISG_PvEElEEbEERKT_DpOT0_
000000000031982c	add	x0, x0, #0x38
0000000000319830	stp	w24, w24, [sp]
0000000000319834	mov	x1, sp
0000000000319838	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE15__emplace_multiIJNS_4pairIKiiEEEEENS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEDpOT_
000000000031983c	ldrsb	w8, [sp, #0x2f]
0000000000319840	tbz	w8, #0x1f, 0x31984c
0000000000319844	ldr	x0, [sp, #0x18]
0000000000319848	bl	0x889280 ; symbol stub for: __ZdlPv
000000000031984c	add	x0, sp, #0x70
0000000000319850	mov	x1, x24
0000000000319854	bl	__ZNK5ccSet7NextMemEi
0000000000319858	mov	x24, x0
000000000031985c	b	0x3197fc
0000000000319860	ldr	x8, [x27, #0x8]
0000000000319864	mov	x9, x27
0000000000319868	cbz	x8, 0x319880
000000000031986c	ldr	x9, [x8]
0000000000319870	mov	x27, x8
0000000000319874	mov	x8, x9
0000000000319878	cbnz	x9, 0x31986c
000000000031987c	b	0x3196c0
0000000000319880	ldr	x27, [x9, #0x10]
0000000000319884	ldr	x8, [x27]
0000000000319888	cmp	x8, x9
000000000031988c	mov	x9, x27
0000000000319890	b.ne	0x319880
0000000000319894	b	0x3196c0
0000000000319898	ldr	x22, [x21, #0x528]
000000000031989c	cbz	x22, 0x3199f8
00000000003198a0	mov	x0, x22
00000000003198a4	mov	x1, x21
00000000003198a8	bl	__ZNK17SNFunctionalGroup16FindSubstituentsERK15SNParentHydride
00000000003198ac	ldr	x25, [x22, #0x250]
00000000003198b0	ldr	x8, [x22, #0x258]
00000000003198b4	cmp	x25, x8
00000000003198b8	b.eq	0x3199f8
00000000003198bc	mov	x26, sp
00000000003198c0	adrp	x23, 1675 ; 0x9a4000
00000000003198c4	ldr	x23, [x23, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000003198c8	ldr	x0, [x25]
00000000003198cc	ldr	x8, [x0]
00000000003198d0	ldr	x8, [x8, #0x208]
00000000003198d4	blr	x8
00000000003198d8	mov	x1, x0
00000000003198dc	add	x0, sp, #0x70
00000000003198e0	bl	__ZN5ccSetC1ERKS_
00000000003198e4	cbz	w19, 0x319904
00000000003198e8	ldr	w0, [sp, #0xc4]
00000000003198ec	tbz	w0, #0x1f, 0x3198fc
00000000003198f0	add	x0, sp, #0x70
00000000003198f4	bl	__ZNK5ccSet14CountTotalBitsEv
00000000003198f8	str	w0, [sp, #0xc4]
00000000003198fc	cmp	w0, #0x1
0000000000319900	b.eq	0x3199e0
0000000000319904	add	x0, sp, #0x18
0000000000319908	mov	w1, #-0x1
000000000031990c	bl	__ZN5ccSetC1Ei
0000000000319910	ldr	x9, [x21, #0x528]
0000000000319914	ldr	x8, [x9, #0x238]
0000000000319918	ldr	x9, [x9, #0x240]
000000000031991c	cmp	x8, x9
0000000000319920	b.eq	0x319964
0000000000319924	add	x24, x8, #0x10
0000000000319928	add	x1, sp, #0x70
000000000031992c	mov	x0, x24
0000000000319930	bl	__ZNK5ccSet10IntersectsERKS_
0000000000319934	cbnz	w0, 0x319954
0000000000319938	ldr	x8, [x21, #0x528]
000000000031993c	ldr	x8, [x8, #0x240]
0000000000319940	add	x9, x24, #0x58
0000000000319944	add	x24, x24, #0x68
0000000000319948	cmp	x9, x8
000000000031994c	b.ne	0x319928
0000000000319950	b	0x319964
0000000000319954	ldur	w1, [x24, #-0x4]
0000000000319958	add	x0, sp, #0x18
000000000031995c	mov	w2, #0x1
0000000000319960	bl	__ZN5ccSet6SetMemEib
0000000000319964	add	x0, sp, #0x18
0000000000319968	mov	w1, #-0x1
000000000031996c	bl	__ZNK5ccSet7NextMemEi
0000000000319970	mov	x24, x0
0000000000319974	cmn	w24, #0x1
0000000000319978	b.eq	0x3199d8
000000000031997c	ldr	x0, [x25]
0000000000319980	mov	x8, sp
0000000000319984	bl	__ZN13SNNamedObject22GetAlphabetizationNameEv
0000000000319988	stur	x26, [x29, #-0x60]
000000000031998c	mov	x1, sp
0000000000319990	sub	x3, x29, #0x60
0000000000319994	sub	x4, x29, #0x68
0000000000319998	mov	x0, x20
000000000031999c	mov	x2, x23
00000000003199a0	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_8multimapIiiNS_4lessIiEENS5_INS_4pairIKiiEEEEEEEENS_19__map_value_compareIS7_SG_NS9_IS7_EELb1EEENS5_ISG_EEE25__emplace_unique_key_argsIS7_JRKNS_21piecewise_construct_tENS_5tupleIJOS7_EEENSQ_IJEEEEEENSB_INS_15__tree_iteratorISG_PNS_11__tree_nodeISG_PvEElEEbEERKT_DpOT0_
00000000003199a4	add	x0, x0, #0x38
00000000003199a8	stp	w24, w24, [x29, #-0x60]
00000000003199ac	sub	x1, x29, #0x60
00000000003199b0	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE15__emplace_multiIJNS_4pairIKiiEEEEENS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEDpOT_
00000000003199b4	ldrsb	w8, [sp, #0x17]
00000000003199b8	tbz	w8, #0x1f, 0x3199c4
00000000003199bc	ldr	x0, [sp]
00000000003199c0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003199c4	add	x0, sp, #0x18
00000000003199c8	mov	x1, x24
00000000003199cc	bl	__ZNK5ccSet7NextMemEi
00000000003199d0	mov	x24, x0
00000000003199d4	b	0x319974
00000000003199d8	add	x0, sp, #0x18
00000000003199dc	bl	__ZN5ccSetD1Ev
00000000003199e0	add	x0, sp, #0x70
00000000003199e4	bl	__ZN5ccSetD1Ev
00000000003199e8	add	x25, x25, #0x8
00000000003199ec	ldr	x8, [x22, #0x258]
00000000003199f0	cmp	x25, x8
00000000003199f4	b.ne	0x3198c8
00000000003199f8	ldp	x29, x30, [sp, #0x130]
00000000003199fc	ldp	x20, x19, [sp, #0x120]
0000000000319a00	ldp	x22, x21, [sp, #0x110]
0000000000319a04	ldp	x24, x23, [sp, #0x100]
0000000000319a08	ldp	x26, x25, [sp, #0xf0]
0000000000319a0c	ldp	x28, x27, [sp, #0xe0]
0000000000319a10	add	sp, sp, #0x140
0000000000319a14	ret
0000000000319a18	b	0x319a6c
0000000000319a1c	b	0x319a4c
0000000000319a20	b	0x319a4c
0000000000319a24	b	0x319a6c
0000000000319a28	b	0x319a4c
0000000000319a2c	b	0x319a4c
0000000000319a30	b	0x319a34
0000000000319a34	mov	x19, x0
0000000000319a38	ldrsb	w8, [sp, #0x17]
0000000000319a3c	tbz	w8, #0x1f, 0x319a50
0000000000319a40	ldr	x0, [sp]
0000000000319a44	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000319a48	b	0x319a50
0000000000319a4c	mov	x19, x0
0000000000319a50	add	x0, sp, #0x18
; ... (truncated 17 instructions)
```

### `SNParentHydride::AddNeighborsToRBChain(std::__1::vector<std::__1::vector<int, std::__1::allocator<int>>, std::__1::allocator<std::__1::vector<int, std::__1::allocator<int>>>>&, std::__1::vector<std::__1::vector<int, std::__1::allocator<int>>, std::__1::allocator<std::__1::vector<int, std::__1::allocator<int>>>> const&, int, int) const`

- **符号原名**：`__ZNK15SNParentHydride21AddNeighborsToRBChainERNSt3__16vectorINS1_IiNS0_9allocatorIiEEEENS2_IS4_EEEERKS6_ii`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：266 行

```asm
000000000031e7bc	sub	sp, sp, #0xa0
000000000031e7c0	stp	x28, x27, [sp, #0x40]
000000000031e7c4	stp	x26, x25, [sp, #0x50]
000000000031e7c8	stp	x24, x23, [sp, #0x60]
000000000031e7cc	stp	x22, x21, [sp, #0x70]
000000000031e7d0	stp	x20, x19, [sp, #0x80]
000000000031e7d4	stp	x29, x30, [sp, #0x90]
000000000031e7d8	add	x29, sp, #0x90
000000000031e7dc	mov	x20, x4
000000000031e7e0	mov	x23, x3
000000000031e7e4	mov	x21, x2
000000000031e7e8	mov	x19, x1
000000000031e7ec	mov	x22, x0
000000000031e7f0	ldp	x8, x26, [x1]
000000000031e7f4	cmp	x8, x26
000000000031e7f8	b.ne	0x31e89c
000000000031e7fc	mov	x0, x19
000000000031e800	ldr	x9, [x0, #0x10]!
000000000031e804	cmp	x8, x9
000000000031e808	b.hs	0x31e820
000000000031e80c	add	x26, x8, #0x18
000000000031e810	stp	xzr, xzr, [x8, #0x8]
000000000031e814	str	xzr, [x8]
000000000031e818	str	x26, [x19, #0x8]
000000000031e81c	b	0x31e89c
000000000031e820	sub	x8, x9, x8
000000000031e824	asr	x8, x8, #3
000000000031e828	mov	x9, #-0x5555555555555556
000000000031e82c	movk	x9, #0xaaab
000000000031e830	mul	x8, x8, x9
000000000031e834	lsl	x9, x8, #1
000000000031e838	cmp	x9, #0x1
000000000031e83c	csinc	x9, x9, xzr, hi
000000000031e840	mov	x10, #0x5555555555555555
000000000031e844	movk	x10, #0x555, lsl #48
000000000031e848	mov	x11, #-0x5555555555555556
000000000031e84c	movk	x11, #0xaaa, lsl #48
000000000031e850	cmp	x8, x10
000000000031e854	csel	x1, x9, x11, lo
000000000031e858	str	x0, [sp, #0x38]
000000000031e85c	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorINS_6vectorIiNS1_IiEEEEEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS8_m
000000000031e860	stp	x0, x0, [sp, #0x18]
000000000031e864	mov	w8, #0x18
000000000031e868	madd	x8, x1, x8, x0
000000000031e86c	stp	x0, x8, [sp, #0x28]
000000000031e870	stp	xzr, xzr, [x0]
000000000031e874	str	xzr, [x0, #0x10]
000000000031e878	ldr	x8, [sp, #0x28]
000000000031e87c	add	x8, x8, #0x18
000000000031e880	str	x8, [sp, #0x28]
000000000031e884	add	x1, sp, #0x18
000000000031e888	mov	x0, x19
000000000031e88c	bl	__ZNSt3__16vectorINS0_IiNS_9allocatorIiEEEENS1_IS3_EEE26__swap_out_circular_bufferERNS_14__split_bufferIS3_RS4_EE
000000000031e890	add	x0, sp, #0x18
000000000031e894	bl	__ZNSt3__114__split_bufferINS_6vectorIiNS_9allocatorIiEEEERNS2_IS4_EEED2Ev
000000000031e898	ldr	x26, [x19, #0x8]
000000000031e89c	ldr	x9, [x26, #-0x10]!
000000000031e8a0	mov	x24, x26
000000000031e8a4	ldr	x8, [x24, #0x8]!
000000000031e8a8	cmp	x9, x8
000000000031e8ac	b.eq	0x31e8bc
000000000031e8b0	str	w23, [x9], #0x4
000000000031e8b4	str	x9, [x26]
000000000031e8b8	b	0x31e94c
000000000031e8bc	sub	x25, x26, #0x8
000000000031e8c0	ldr	x0, [x25]
000000000031e8c4	sub	x8, x9, x0
000000000031e8c8	asr	x27, x8, #2
000000000031e8cc	add	x10, x27, #0x1
000000000031e8d0	lsr	x11, x10, #62
000000000031e8d4	cbnz	x11, 0x31eb90
000000000031e8d8	asr	x11, x8, #1
000000000031e8dc	cmp	x11, x10
000000000031e8e0	csel	x10, x11, x10, hi
000000000031e8e4	mov	x11, #0x7ffffffffffffffc
000000000031e8e8	mov	x12, #0x3fffffffffffffff
000000000031e8ec	cmp	x8, x11
000000000031e8f0	csel	x1, x10, x12, lo
000000000031e8f4	cbz	x1, 0x31e910
000000000031e8f8	mov	x0, x24
000000000031e8fc	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIiEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
000000000031e900	mov	x8, x0
000000000031e904	ldr	x9, [x26]
000000000031e908	ldr	x0, [x25]
000000000031e90c	b	0x31e914
000000000031e910	mov	x8, #0x0
000000000031e914	add	x10, x8, x27, lsl #2
000000000031e918	add	x8, x8, x1, lsl #2
000000000031e91c	mov	x11, x10
000000000031e920	str	w23, [x11], #0x4
000000000031e924	cmp	x9, x0
000000000031e928	b.eq	0x31e938
000000000031e92c	ldr	w12, [x9, #-0x4]!
000000000031e930	str	w12, [x10, #-0x4]!
000000000031e934	b	0x31e924
000000000031e938	str	x10, [x25]
000000000031e93c	str	x11, [x26]
000000000031e940	str	x8, [x24]
000000000031e944	cbz	x0, 0x31e94c
000000000031e948	bl	0x889280 ; symbol stub for: __ZdlPv
000000000031e94c	ldr	x8, [x19, #0x8]
000000000031e950	stp	xzr, xzr, [sp, #0x20]
000000000031e954	str	xzr, [sp, #0x18]
000000000031e958	ldp	x1, x2, [x8, #-0x18]
000000000031e95c	sub	x8, x2, x1
000000000031e960	asr	x3, x8, #2
000000000031e964	add	x0, sp, #0x18
000000000031e968	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE16__init_with_sizeB8ue170006IPiS5_EEvT_T0_m
000000000031e96c	ldr	x8, [x21]
000000000031e970	mov	w9, #0x18
000000000031e974	smaddl	x9, w23, w9, x8
000000000031e978	ldp	x10, x8, [x9]
000000000031e97c	sub	x9, x8, x10
000000000031e980	cmp	x9, #0x4
000000000031e984	b.ne	0x31e9ac
000000000031e988	ldp	x11, x12, [sp, #0x18]
000000000031e98c	sub	x12, x12, x11
000000000031e990	cmp	x12, #0x5
000000000031e994	b.lo	0x31e9ac
000000000031e998	ldr	w13, [x10]
000000000031e99c	add	x11, x12, x11
000000000031e9a0	ldur	w11, [x11, #-0x8]
000000000031e9a4	cmp	w13, w11
000000000031e9a8	b.eq	0x31eb60
000000000031e9ac	cmp	x8, x10
000000000031e9b0	b.eq	0x31eb1c
000000000031e9b4	mov	x24, #0x0
000000000031e9b8	mov	w8, #0x0
000000000031e9bc	sxtw	x23, w23
000000000031e9c0	asr	x9, x9, #2
000000000031e9c4	cmp	x9, #0x1
000000000031e9c8	csinc	x25, x9, xzr, hi
000000000031e9cc	mov	w26, #0x18
000000000031e9d0	ldp	x10, x9, [x19]
000000000031e9d4	cmp	x10, x9
000000000031e9d8	b.eq	0x31ea1c
000000000031e9dc	ldp	x11, x10, [x9, #-0x18]
000000000031e9e0	cmp	x11, x10
000000000031e9e4	b.eq	0x31ea14
000000000031e9e8	ldr	x12, [x21]
000000000031e9ec	smull	x13, w23, w26
000000000031e9f0	ldr	x12, [x12, x13]
000000000031e9f4	ldr	w12, [x12, x24, lsl #2]
000000000031e9f8	ldr	w13, [x11]
000000000031e9fc	cmp	w13, w12
000000000031ea00	b.eq	0x31ea14
000000000031ea04	add	x11, x11, #0x4
000000000031ea08	cmp	x11, x10
000000000031ea0c	b.ne	0x31e9f8
000000000031ea10	mov	x11, x10
000000000031ea14	cmp	x11, x10
000000000031ea18	b.ne	0x31eb0c
000000000031ea1c	tbz	w8, #0x0, 0x31ea48
000000000031ea20	ldr	x8, [x19, #0x10]
000000000031ea24	cmp	x9, x8
000000000031ea28	b.eq	0x31ea3c
000000000031ea2c	add	x1, sp, #0x18
000000000031ea30	mov	x0, x19
000000000031ea34	bl	__ZNSt3__16vectorINS0_IiNS_9allocatorIiEEEENS1_IS3_EEE22__construct_one_at_endB8ue170006IJRKS3_EEEvDpOT_
000000000031ea38	b	0x31ea48
000000000031ea3c	add	x1, sp, #0x18
000000000031ea40	mov	x0, x19
000000000031ea44	bl	__ZNSt3__16vectorINS0_IiNS_9allocatorIiEEEENS1_IS3_EEE21__push_back_slow_pathIRKS3_EEvOT_
000000000031ea48	ldr	x8, [x21]
000000000031ea4c	smull	x9, w23, w26
000000000031ea50	ldr	x8, [x8, x9]
000000000031ea54	ldr	w3, [x8, x24, lsl #2]
000000000031ea58	add	w20, w20, #0x1
000000000031ea5c	mov	x0, x22
000000000031ea60	mov	x1, x19
000000000031ea64	mov	x2, x21
000000000031ea68	mov	x4, x20
000000000031ea6c	bl	__ZNK15SNParentHydride21AddNeighborsToRBChainERNSt3__16vectorINS1_IiNS0_9allocatorIiEEEENS2_IS4_EEEERKS6_ii
000000000031ea70	ldp	x8, x9, [x19]
000000000031ea74	cmp	x8, x9
000000000031ea78	b.ne	0x31ea88
000000000031ea7c	mov	w0, #0x4dc
000000000031ea80	bl	__Z16ThrowSNExceptioni
000000000031ea84	ldp	x8, x9, [x19]
000000000031ea88	ldp	x11, x10, [x9, #-0x18]
000000000031ea8c	sub	x11, x10, x11
000000000031ea90	asr	x11, x11, #2
000000000031ea94	ldp	x8, x12, [x8]
000000000031ea98	sub	x8, x12, x8
000000000031ea9c	cmp	x11, x8, asr #2
000000000031eaa0	b.hs	0x31eac0
000000000031eaa4	sub	x10, x10, #0x4
000000000031eaa8	mov	w8, #0x0
000000000031eaac	stur	x10, [x9, #-0x10]
000000000031eab0	add	x24, x24, #0x1
000000000031eab4	cmp	x24, x25
000000000031eab8	b.ne	0x31e9d0
000000000031eabc	b	0x31eb1c
000000000031eac0	asr	x8, x8, #2
000000000031eac4	cmp	x11, x8
000000000031eac8	b.ls	0x31eb08
000000000031eacc	stp	xzr, xzr, [sp, #0x8]
000000000031ead0	str	xzr, [sp]
000000000031ead4	ldp	x1, x2, [x9, #-0x18]
000000000031ead8	sub	x8, x2, x1
000000000031eadc	asr	x3, x8, #2
000000000031eae0	mov	x0, sp
000000000031eae4	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE16__init_with_sizeB8ue170006IPiS5_EEvT_T0_m
000000000031eae8	mov	x2, sp
000000000031eaec	mov	x0, x19
000000000031eaf0	mov	w1, #0x1
000000000031eaf4	bl	__ZNSt3__16vectorINS0_IiNS_9allocatorIiEEEENS1_IS3_EEE6assignEmRKS3_
000000000031eaf8	ldr	x0, [sp]
000000000031eafc	cbz	x0, 0x31eb08
000000000031eb00	str	x0, [sp, #0x8]
000000000031eb04	bl	0x889280 ; symbol stub for: __ZdlPv
000000000031eb08	mov	w8, #0x1
000000000031eb0c	add	x24, x24, #0x1
000000000031eb10	cmp	x24, x25
000000000031eb14	b.ne	0x31e9d0
000000000031eb18	tbnz	w8, #0x0, 0x31eb60
000000000031eb1c	ldr	x0, [x19, #0x8]
000000000031eb20	sub	x2, x0, #0x18
000000000031eb24	mov	x1, x0
000000000031eb28	bl	__ZNSt3__121__unwrap_and_dispatchB8ue170006INS_10__overloadINS_11__move_loopINS_17_ClassicAlgPolicyEEENS_14__move_trivialEEEPNS_6vectorIiNS_9allocatorIiEEEESB_SB_Li0EEENS_4pairIT0_T2_EESD_T1_SE_
000000000031eb2c	mov	x20, x1
000000000031eb30	ldr	x8, [x19, #0x8]
000000000031eb34	cmp	x8, x1
000000000031eb38	b.eq	0x31eb5c
000000000031eb3c	mov	x21, x8
000000000031eb40	ldr	x0, [x21, #-0x18]!
000000000031eb44	cbz	x0, 0x31eb50
000000000031eb48	stur	x0, [x8, #-0x10]
000000000031eb4c	bl	0x889280 ; symbol stub for: __ZdlPv
000000000031eb50	mov	x8, x21
000000000031eb54	cmp	x21, x20
000000000031eb58	b.ne	0x31eb40
000000000031eb5c	str	x20, [x19, #0x8]
000000000031eb60	ldr	x0, [sp, #0x18]
000000000031eb64	cbz	x0, 0x31eb70
000000000031eb68	str	x0, [sp, #0x20]
000000000031eb6c	bl	0x889280 ; symbol stub for: __ZdlPv
000000000031eb70	ldp	x29, x30, [sp, #0x90]
000000000031eb74	ldp	x20, x19, [sp, #0x80]
000000000031eb78	ldp	x22, x21, [sp, #0x70]
000000000031eb7c	ldp	x24, x23, [sp, #0x60]
000000000031eb80	ldp	x26, x25, [sp, #0x50]
000000000031eb84	ldp	x28, x27, [sp, #0x40]
000000000031eb88	add	sp, sp, #0xa0
000000000031eb8c	ret
000000000031eb90	mov	x0, x25
000000000031eb94	bl	__ZNKSt3__16vectorIiNS_9allocatorIiEEE20__throw_length_errorB8ue170006Ev
000000000031eb98	mov	x19, x0
000000000031eb9c	add	x0, sp, #0x18
000000000031eba0	bl	__ZNSt3__114__split_bufferINS_6vectorIiNS_9allocatorIiEEEERNS2_IS4_EEED2Ev
; ... (truncated 16 instructions)
```

### `SNParentHydride::BuildSubstituentFromAtom(SNNamedObject const*, int const&, ccSet const&, int const&)`

- **符号原名**：`__ZN15SNParentHydride24BuildSubstituentFromAtomEPK13SNNamedObjectRKiRK5ccSetS4_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：255 行

```asm
00000000003209b0	stp	x28, x27, [sp, #-0x50]!
00000000003209b4	stp	x24, x23, [sp, #0x10]
00000000003209b8	stp	x22, x21, [sp, #0x20]
00000000003209bc	stp	x20, x19, [sp, #0x30]
00000000003209c0	stp	x29, x30, [sp, #0x40]
00000000003209c4	add	x29, sp, #0x40
00000000003209c8	sub	sp, sp, #0x330
00000000003209cc	mov	x21, x3
00000000003209d0	mov	x19, x2
00000000003209d4	mov	x23, x1
00000000003209d8	mov	x20, x0
00000000003209dc	ldr	x8, [x0]
00000000003209e0	ldr	x8, [x8, #0x20]
00000000003209e4	blr	x8
00000000003209e8	mov	x22, x0
00000000003209ec	ldr	w24, [x23]
00000000003209f0	tbnz	w24, #0x1f, 0x320a0c
00000000003209f4	ldr	x8, [x22]
00000000003209f8	ldr	x8, [x8, #0x130]
00000000003209fc	mov	x0, x22
0000000000320a00	blr	x8
0000000000320a04	cmp	w0, w24
0000000000320a08	b.gt	0x320a14
0000000000320a0c	mov	w0, #0x420
0000000000320a10	bl	__Z16ThrowSNExceptioni
0000000000320a14	sub	x8, x29, #0x98
0000000000320a18	mov	x0, x22
0000000000320a1c	mov	x1, x23
0000000000320a20	mov	x2, x19
0000000000320a24	bl	__Z9ccPath_AARK10ccMoleculeRKiRK5ccSet
0000000000320a28	sub	x8, x29, #0xf0
0000000000320a2c	sub	x1, x29, #0x98
0000000000320a30	mov	x0, x22
0000000000320a34	bl	__Z14ccJoiningBondsRK10ccMoleculeRK5ccSet
0000000000320a38	add	x8, sp, #0x1d0
0000000000320a3c	sub	x1, x29, #0x98
0000000000320a40	mov	x0, x22
0000000000320a44	bl	__Z10ccAlpha_AARK10ccMoleculeRK5ccSet
0000000000320a48	add	x8, sp, #0x228
0000000000320a4c	add	x0, sp, #0x1d0
0000000000320a50	mov	x1, x19
0000000000320a54	bl	__ZNK5ccSetanERKS_
0000000000320a58	add	x0, sp, #0x1d0
0000000000320a5c	bl	__ZN5ccSetD1Ev
0000000000320a60	stp	xzr, xzr, [sp, #0x1b8]
0000000000320a64	str	xzr, [sp, #0x1c8]
0000000000320a68	stp	xzr, xzr, [sp, #0x1a0]
0000000000320a6c	str	xzr, [sp, #0x1b0]
0000000000320a70	stp	xzr, xzr, [sp, #0x188]
0000000000320a74	str	xzr, [sp, #0x198]
0000000000320a78	stp	xzr, xzr, [sp, #0x170]
0000000000320a7c	str	xzr, [sp, #0x180]
0000000000320a80	mov	w0, #0x118
0000000000320a84	bl	0x889298 ; symbol stub for: __Znwm
0000000000320a88	mov	x19, x0
0000000000320a8c	strb	wzr, [sp]
0000000000320a90	sub	x2, x29, #0x98
0000000000320a94	sub	x3, x29, #0xf0
0000000000320a98	add	x4, sp, #0x1b8
0000000000320a9c	add	x5, sp, #0x188
0000000000320aa0	add	x6, sp, #0x1a0
0000000000320aa4	add	x7, sp, #0x170
0000000000320aa8	mov	x1, x22
0000000000320aac	bl	__ZN10ccMoleculeC1ERKS_RK5ccSetPS3_PNSt3__16vectorIiNS6_9allocatorIiEEEESB_SB_SB_b
0000000000320ab0	add	x0, sp, #0x1d0
0000000000320ab4	mov	w1, #-0x1
0000000000320ab8	bl	__ZN5ccSetC1Ei
0000000000320abc	add	x8, sp, #0xc0
0000000000320ac0	add	x1, sp, #0x228
0000000000320ac4	mov	x0, x22
0000000000320ac8	bl	__Z10ccAlpha_AARK10ccMoleculeRK5ccSet
0000000000320acc	add	x8, sp, #0x118
0000000000320ad0	add	x0, sp, #0xc0
0000000000320ad4	sub	x1, x29, #0x98
0000000000320ad8	bl	__ZNK5ccSetanERKS_
0000000000320adc	add	x8, sp, #0x10
0000000000320ae0	add	x1, sp, #0x228
0000000000320ae4	mov	x0, x22
0000000000320ae8	bl	__Z10ccAlpha_AARK10ccMoleculeRK5ccSet
0000000000320aec	add	x8, sp, #0x68
0000000000320af0	add	x0, sp, #0x10
0000000000320af4	sub	x1, x29, #0x98
0000000000320af8	bl	__ZNK5ccSetanERKS_
0000000000320afc	add	x0, sp, #0x118
0000000000320b00	mov	w1, #-0x1
0000000000320b04	bl	__ZNK5ccSet7NextMemEi
0000000000320b08	mov	x24, x0
0000000000320b0c	add	x0, sp, #0x68
0000000000320b10	bl	__ZN5ccSetD1Ev
0000000000320b14	add	x0, sp, #0x10
0000000000320b18	bl	__ZN5ccSetD1Ev
0000000000320b1c	add	x0, sp, #0x118
0000000000320b20	bl	__ZN5ccSetD1Ev
0000000000320b24	add	x0, sp, #0xc0
0000000000320b28	bl	__ZN5ccSetD1Ev
0000000000320b2c	cmn	w24, #0x1
0000000000320b30	b.eq	0x320b7c
0000000000320b34	ldr	x8, [sp, #0x1b8]
0000000000320b38	ldr	w1, [x8, w24, sxtw #2]
0000000000320b3c	add	x0, sp, #0x1d0
0000000000320b40	mov	w2, #0x1
0000000000320b44	bl	__ZN5ccSet6SetMemEib
0000000000320b48	add	x8, sp, #0xc0
0000000000320b4c	add	x1, sp, #0x228
0000000000320b50	mov	x0, x22
0000000000320b54	bl	__Z10ccAlpha_AARK10ccMoleculeRK5ccSet
0000000000320b58	add	x8, sp, #0x118
0000000000320b5c	add	x0, sp, #0xc0
0000000000320b60	sub	x1, x29, #0x98
0000000000320b64	bl	__ZNK5ccSetanERKS_
0000000000320b68	add	x0, sp, #0x118
0000000000320b6c	mov	x1, x24
0000000000320b70	bl	__ZNK5ccSet7NextMemEi
0000000000320b74	mov	x24, x0
0000000000320b78	b	0x320b1c
0000000000320b7c	ldr	w23, [x23]
0000000000320b80	tbnz	w23, #0x1f, 0x320bf4
0000000000320b84	ldr	x8, [x22]
0000000000320b88	ldr	x8, [x8, #0x130]
0000000000320b8c	mov	x0, x22
0000000000320b90	blr	x8
0000000000320b94	cmp	w0, w23
0000000000320b98	b.le	0x320bf4
0000000000320b9c	ldr	w21, [x21]
0000000000320ba0	tbnz	w21, #0x1f, 0x320bf4
0000000000320ba4	ldr	x8, [x22]
0000000000320ba8	ldr	x8, [x8, #0x138]
0000000000320bac	mov	x0, x22
0000000000320bb0	blr	x8
0000000000320bb4	cmp	w0, w21
0000000000320bb8	b.le	0x320bf4
0000000000320bbc	mov	w0, #0xea0
0000000000320bc0	bl	0x889298 ; symbol stub for: __Znwm
0000000000320bc4	mov	x21, x0
0000000000320bc8	add	x8, sp, #0x188
0000000000320bcc	str	x8, [sp]
0000000000320bd0	add	x3, sp, #0x1d0
0000000000320bd4	add	x4, sp, #0x228
0000000000320bd8	add	x5, sp, #0x1a0
0000000000320bdc	add	x6, sp, #0x170
0000000000320be0	add	x7, sp, #0x1b8
0000000000320be4	mov	x1, x19
0000000000320be8	mov	x2, x20
0000000000320bec	bl	__ZN24SNNamedObjectSubstituentC1EPK10ccMoleculePK13SNNamedObjectRK5ccSetS8_RKNSt3__16vectorIiNS9_9allocatorIiEEEESF_SF_SF_
0000000000320bf0	b	0x320c00
0000000000320bf4	mov	w0, #0x420
0000000000320bf8	bl	__Z16ThrowSNExceptioni
0000000000320bfc	mov	x21, #0x0
0000000000320c00	add	x0, sp, #0x1d0
0000000000320c04	bl	__ZN5ccSetD1Ev
0000000000320c08	ldr	x8, [x19]
0000000000320c0c	ldr	x8, [x8, #0x8]
0000000000320c10	mov	x0, x19
0000000000320c14	blr	x8
0000000000320c18	ldr	x0, [sp, #0x170]
0000000000320c1c	cbz	x0, 0x320c28
0000000000320c20	str	x0, [sp, #0x178]
0000000000320c24	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000320c28	ldr	x0, [sp, #0x188]
0000000000320c2c	cbz	x0, 0x320c38
0000000000320c30	str	x0, [sp, #0x190]
0000000000320c34	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000320c38	ldr	x0, [sp, #0x1a0]
0000000000320c3c	cbz	x0, 0x320c48
0000000000320c40	str	x0, [sp, #0x1a8]
0000000000320c44	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000320c48	ldr	x0, [sp, #0x1b8]
0000000000320c4c	cbz	x0, 0x320c58
0000000000320c50	str	x0, [sp, #0x1c0]
0000000000320c54	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000320c58	add	x0, sp, #0x228
0000000000320c5c	bl	__ZN5ccSetD1Ev
0000000000320c60	sub	x0, x29, #0xf0
0000000000320c64	bl	__ZN5ccSetD1Ev
0000000000320c68	sub	x0, x29, #0x98
0000000000320c6c	bl	__ZN5ccSetD1Ev
0000000000320c70	mov	x0, x21
0000000000320c74	add	sp, sp, #0x330
0000000000320c78	ldp	x29, x30, [sp, #0x40]
0000000000320c7c	ldp	x20, x19, [sp, #0x30]
0000000000320c80	ldp	x22, x21, [sp, #0x20]
0000000000320c84	ldp	x24, x23, [sp, #0x10]
0000000000320c88	ldp	x28, x27, [sp], #0x50
0000000000320c8c	ret
0000000000320c90	mov	x20, x0
0000000000320c94	mov	x0, x21
0000000000320c98	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000320c9c	b	0x320d34
0000000000320ca0	mov	x20, x0
0000000000320ca4	add	x0, sp, #0x68
0000000000320ca8	bl	__ZN5ccSetD1Ev
0000000000320cac	b	0x320cb4
0000000000320cb0	mov	x20, x0
0000000000320cb4	add	x0, sp, #0x10
0000000000320cb8	bl	__ZN5ccSetD1Ev
0000000000320cbc	b	0x320d10
0000000000320cc0	b	0x320d0c
0000000000320cc4	b	0x320d1c
0000000000320cc8	b	0x320d30
0000000000320ccc	mov	x20, x0
0000000000320cd0	b	0x320d3c
0000000000320cd4	mov	x20, x0
0000000000320cd8	mov	x0, x19
0000000000320cdc	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000320ce0	b	0x320d4c
0000000000320ce4	mov	x20, x0
0000000000320ce8	b	0x320d4c
0000000000320cec	mov	x20, x0
0000000000320cf0	add	x0, sp, #0x1d0
0000000000320cf4	b	0x320d90
0000000000320cf8	mov	x20, x0
0000000000320cfc	b	0x320d94
0000000000320d00	mov	x20, x0
0000000000320d04	b	0x320d9c
0000000000320d08	b	0x320d30
0000000000320d0c	mov	x20, x0
0000000000320d10	add	x0, sp, #0x118
0000000000320d14	bl	__ZN5ccSetD1Ev
0000000000320d18	b	0x320d20
0000000000320d1c	mov	x20, x0
0000000000320d20	add	x0, sp, #0xc0
0000000000320d24	bl	__ZN5ccSetD1Ev
0000000000320d28	b	0x320d34
0000000000320d2c	b	0x320d30
0000000000320d30	mov	x20, x0
0000000000320d34	add	x0, sp, #0x1d0
0000000000320d38	bl	__ZN5ccSetD1Ev
0000000000320d3c	ldr	x8, [x19]
0000000000320d40	ldr	x8, [x8, #0x8]
0000000000320d44	mov	x0, x19
0000000000320d48	blr	x8
0000000000320d4c	ldr	x0, [sp, #0x170]
0000000000320d50	cbz	x0, 0x320d5c
0000000000320d54	str	x0, [sp, #0x178]
0000000000320d58	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000320d5c	ldr	x0, [sp, #0x188]
0000000000320d60	cbz	x0, 0x320d6c
0000000000320d64	str	x0, [sp, #0x190]
0000000000320d68	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000320d6c	ldr	x0, [sp, #0x1a0]
0000000000320d70	cbz	x0, 0x320d7c
0000000000320d74	str	x0, [sp, #0x1a8]
0000000000320d78	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000320d7c	ldr	x0, [sp, #0x1b8]
0000000000320d80	cbz	x0, 0x320d8c
0000000000320d84	str	x0, [sp, #0x1c0]
0000000000320d88	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000320d8c	add	x0, sp, #0x228
0000000000320d90	bl	__ZN5ccSetD1Ev
0000000000320d94	sub	x0, x29, #0xf0
; ... (truncated 5 instructions)
```

### `SNParentHydride::AddDuplicateChain(SNParentHydride*, ccSymmetry const&)`

- **符号原名**：`__ZN15SNParentHydride17AddDuplicateChainEPS_RK10ccSymmetry`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：216 行

```asm
000000000031799c	sub	sp, sp, #0x130
00000000003179a0	stp	x28, x27, [sp, #0xd0]
00000000003179a4	stp	x26, x25, [sp, #0xe0]
00000000003179a8	stp	x24, x23, [sp, #0xf0]
00000000003179ac	stp	x22, x21, [sp, #0x100]
00000000003179b0	stp	x20, x19, [sp, #0x110]
00000000003179b4	stp	x29, x30, [sp, #0x120]
00000000003179b8	add	x29, sp, #0x120
00000000003179bc	mov	x20, x2
00000000003179c0	mov	x21, x1
00000000003179c4	mov	x19, x0
00000000003179c8	ldr	x8, [x0, #0x558]
00000000003179cc	ldr	x9, [x0, #0x560]
00000000003179d0	cmp	x8, x9
00000000003179d4	b.eq	0x3179e4
00000000003179d8	str	x21, [x8], #0x8
00000000003179dc	str	x8, [x19, #0x558]
00000000003179e0	b	0x317a78
00000000003179e4	add	x22, x19, #0x550
00000000003179e8	ldr	x9, [x22]
00000000003179ec	sub	x8, x8, x9
00000000003179f0	asr	x23, x8, #3
00000000003179f4	add	x9, x23, #0x1
00000000003179f8	lsr	x10, x9, #61
00000000003179fc	cbnz	x10, 0x317cbc
0000000000317a00	asr	x10, x8, #2
0000000000317a04	cmp	x10, x9
0000000000317a08	csel	x9, x10, x9, hi
0000000000317a0c	mov	x10, #0x7ffffffffffffff8
0000000000317a10	mov	x11, #0x1fffffffffffffff
0000000000317a14	cmp	x8, x10
0000000000317a18	csel	x1, x9, x11, lo
0000000000317a1c	cbz	x1, 0x317a2c
0000000000317a20	add	x0, x19, #0x560
0000000000317a24	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP15SNParentHydrideEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
0000000000317a28	b	0x317a30
0000000000317a2c	mov	x0, #0x0
0000000000317a30	add	x9, x0, x23, lsl #3
0000000000317a34	add	x8, x0, x1, lsl #3
0000000000317a38	mov	x10, x9
0000000000317a3c	str	x21, [x10], #0x8
0000000000317a40	ldr	x0, [x19, #0x558]
0000000000317a44	ldr	x11, [x19, #0x550]
0000000000317a48	cmp	x0, x11
0000000000317a4c	b.eq	0x317a64
0000000000317a50	ldr	x12, [x0, #-0x8]!
0000000000317a54	str	x12, [x9, #-0x8]!
0000000000317a58	cmp	x0, x11
0000000000317a5c	b.ne	0x317a50
0000000000317a60	ldr	x0, [x22]
0000000000317a64	str	x9, [x19, #0x550]
0000000000317a68	str	x10, [x19, #0x558]
0000000000317a6c	str	x8, [x19, #0x560]
0000000000317a70	cbz	x0, 0x317a78
0000000000317a74	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000317a78	ldr	w8, [x19, #0x358]
0000000000317a7c	cmn	w8, #0x1
0000000000317a80	b.eq	0x317a8c
0000000000317a84	add	x1, x19, #0x308
0000000000317a88	b	0x317a98
0000000000317a8c	ldr	x8, [x19, #0x528]
0000000000317a90	ldr	x8, [x8, #0x238]
0000000000317a94	add	x1, x8, #0x10
0000000000317a98	add	x0, sp, #0x68
0000000000317a9c	bl	__ZN5ccSetC1ERKS_
0000000000317aa0	ldr	w8, [x21, #0x358]
0000000000317aa4	cmn	w8, #0x1
0000000000317aa8	b.eq	0x317ab4
0000000000317aac	add	x1, x21, #0x308
0000000000317ab0	b	0x317ac0
0000000000317ab4	ldr	x8, [x21, #0x528]
0000000000317ab8	ldr	x8, [x8, #0x238]
0000000000317abc	add	x1, x8, #0x10
0000000000317ac0	add	x0, sp, #0x10
0000000000317ac4	bl	__ZN5ccSetC1ERKS_
0000000000317ac8	add	x0, sp, #0x68
0000000000317acc	mov	w1, #-0x1
0000000000317ad0	bl	__ZNK5ccSet7NextMemEi
0000000000317ad4	mov	x1, x0
0000000000317ad8	add	x21, x19, #0x568
0000000000317adc	add	x24, x19, #0x570
0000000000317ae0	add	x25, sp, #0xc
0000000000317ae4	adrp	x22, 1677 ; 0x9a4000
0000000000317ae8	ldr	x22, [x22, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000317aec	add	x26, sp, #0x8
0000000000317af0	str	w1, [sp, #0xc]
0000000000317af4	cmn	w1, #0x1
0000000000317af8	b.eq	0x317c54
0000000000317afc	mov	x0, x20
0000000000317b00	bl	__ZNK10ccSymmetry16AtomsOrbitNumberEi
0000000000317b04	mov	x23, x0
0000000000317b08	add	x0, sp, #0x10
0000000000317b0c	mov	w1, #-0x1
0000000000317b10	bl	__ZNK5ccSet7NextMemEi
0000000000317b14	mov	x1, x0
0000000000317b18	str	w1, [sp, #0x8]
0000000000317b1c	cmn	w1, #0x1
0000000000317b20	b.eq	0x317c40
0000000000317b24	mov	x0, x20
0000000000317b28	bl	__ZNK10ccSymmetry16AtomsOrbitNumberEi
0000000000317b2c	cmp	w0, w23
0000000000317b30	b.ne	0x317bd4
0000000000317b34	ldr	x27, [x21]
0000000000317b38	cmp	x27, x24
0000000000317b3c	b.eq	0x317be8
0000000000317b40	ldr	w1, [x27, #0x20]
0000000000317b44	mov	x0, x20
0000000000317b48	bl	__ZNK10ccSymmetry16AtomsOrbitNumberEi
0000000000317b4c	cmp	w0, w23
0000000000317b50	b.ne	0x317b98
0000000000317b54	mov	x8, x27
0000000000317b58	ldr	x9, [x8, #0x30]!
0000000000317b5c	cbz	x9, 0x317b98
0000000000317b60	ldr	w1, [sp, #0x8]
0000000000317b64	mov	x10, x8
0000000000317b68	ldr	w11, [x9, #0x1c]
0000000000317b6c	add	x12, x9, #0x8
0000000000317b70	cmp	w11, w1
0000000000317b74	csel	x11, x12, x9, lt
0000000000317b78	csel	x10, x10, x9, lt
0000000000317b7c	ldr	x9, [x11]
0000000000317b80	cbnz	x9, 0x317b68
0000000000317b84	cmp	x10, x8
0000000000317b88	b.eq	0x317b98
0000000000317b8c	ldr	w8, [x10, #0x1c]
0000000000317b90	cmp	w1, w8
0000000000317b94	b.ge	0x317bd8
0000000000317b98	ldr	x9, [x27, #0x8]
0000000000317b9c	cbz	x9, 0x317bb0
0000000000317ba0	mov	x8, x9
0000000000317ba4	ldr	x9, [x9]
0000000000317ba8	cbnz	x9, 0x317ba0
0000000000317bac	b	0x317bc4
0000000000317bb0	ldr	x8, [x27, #0x10]
0000000000317bb4	ldr	x9, [x8]
0000000000317bb8	cmp	x9, x27
0000000000317bbc	mov	x27, x8
0000000000317bc0	b.ne	0x317bb0
0000000000317bc4	mov	x27, x8
0000000000317bc8	cmp	x8, x24
0000000000317bcc	b.ne	0x317b40
0000000000317bd0	b	0x317be8
0000000000317bd4	ldr	w1, [sp, #0x8]
0000000000317bd8	add	x0, sp, #0x10
0000000000317bdc	bl	__ZNK5ccSet7NextMemEi
0000000000317be0	mov	x1, x0
0000000000317be4	b	0x317b18
0000000000317be8	stur	x25, [x29, #-0x58]
0000000000317bec	add	x1, sp, #0xc
0000000000317bf0	sub	x3, x29, #0x58
0000000000317bf4	sub	x4, x29, #0x60
0000000000317bf8	mov	x0, x21
0000000000317bfc	mov	x2, x22
0000000000317c00	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_3setIiNS_4lessIiEENS_9allocatorIiEEEEEENS_19__map_value_compareIiS8_S4_Lb1EEENS5_IS8_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
0000000000317c04	add	x0, x0, #0x28
0000000000317c08	add	x1, sp, #0x8
0000000000317c0c	add	x2, sp, #0x8
0000000000317c10	bl	__ZNSt3__16__treeIiNS_4lessIiEENS_9allocatorIiEEE25__emplace_unique_key_argsIiJRKiEEENS_4pairINS_15__tree_iteratorIiPNS_11__tree_nodeIiPvEElEEbEERKT_DpOT0_
0000000000317c14	stur	x26, [x29, #-0x58]
0000000000317c18	add	x1, sp, #0x8
0000000000317c1c	sub	x3, x29, #0x58
0000000000317c20	sub	x4, x29, #0x60
0000000000317c24	mov	x0, x21
0000000000317c28	mov	x2, x22
0000000000317c2c	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_3setIiNS_4lessIiEENS_9allocatorIiEEEEEENS_19__map_value_compareIiS8_S4_Lb1EEENS5_IS8_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
0000000000317c30	add	x0, x0, #0x28
0000000000317c34	add	x1, sp, #0xc
0000000000317c38	add	x2, sp, #0xc
0000000000317c3c	bl	__ZNSt3__16__treeIiNS_4lessIiEENS_9allocatorIiEEE25__emplace_unique_key_argsIiJRKiEEENS_4pairINS_15__tree_iteratorIiPNS_11__tree_nodeIiPvEElEEbEERKT_DpOT0_
0000000000317c40	ldr	w1, [sp, #0xc]
0000000000317c44	add	x0, sp, #0x68
0000000000317c48	bl	__ZNK5ccSet7NextMemEi
0000000000317c4c	mov	x1, x0
0000000000317c50	b	0x317af0
0000000000317c54	add	x1, x19, #0x410
0000000000317c58	mov	x0, x19
0000000000317c5c	bl	__ZNK15SNParentHydride16GetAllChainAtomsER5ccSet
0000000000317c60	add	x1, x19, #0x468
0000000000317c64	mov	x0, x19
0000000000317c68	bl	__ZNK15SNParentHydride16GetAllChainBondsER5ccSet
0000000000317c6c	ldr	x8, [x19]
0000000000317c70	ldr	x8, [x8, #0x1b0]
0000000000317c74	mov	x0, x19
0000000000317c78	blr	x8
0000000000317c7c	ldr	x8, [x19]
0000000000317c80	ldr	x8, [x8, #0x1b8]
0000000000317c84	mov	x0, x19
0000000000317c88	blr	x8
0000000000317c8c	add	x0, sp, #0x10
0000000000317c90	bl	__ZN5ccSetD1Ev
0000000000317c94	add	x0, sp, #0x68
0000000000317c98	bl	__ZN5ccSetD1Ev
0000000000317c9c	ldp	x29, x30, [sp, #0x120]
0000000000317ca0	ldp	x20, x19, [sp, #0x110]
0000000000317ca4	ldp	x22, x21, [sp, #0x100]
0000000000317ca8	ldp	x24, x23, [sp, #0xf0]
0000000000317cac	ldp	x26, x25, [sp, #0xe0]
0000000000317cb0	ldp	x28, x27, [sp, #0xd0]
0000000000317cb4	add	sp, sp, #0x130
0000000000317cb8	ret
0000000000317cbc	mov	x0, x22
0000000000317cc0	bl	__ZNKSt3__16vectorIP15SNParentHydrideNS_9allocatorIS2_EEE20__throw_length_errorB8ue170006Ev
0000000000317cc4	mov	x19, x0
0000000000317cc8	b	0x317cec
0000000000317ccc	b	0x317ce0
0000000000317cd0	b	0x317ce0
0000000000317cd4	b	0x317ce0
0000000000317cd8	b	0x317ce0
0000000000317cdc	b	0x317ce0
0000000000317ce0	mov	x19, x0
0000000000317ce4	add	x0, sp, #0x10
0000000000317ce8	bl	__ZN5ccSetD1Ev
0000000000317cec	add	x0, sp, #0x68
0000000000317cf0	bl	__ZN5ccSetD1Ev
0000000000317cf4	mov	x0, x19
0000000000317cf8	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `SNParentHydride::FindLowestGlobalLocants()`

- **符号原名**：`__ZN15SNParentHydride23FindLowestGlobalLocantsEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：197 行

```asm
000000000031c220	sub	sp, sp, #0x80
000000000031c224	stp	x26, x25, [sp, #0x30]
000000000031c228	stp	x24, x23, [sp, #0x40]
000000000031c22c	stp	x22, x21, [sp, #0x50]
000000000031c230	stp	x20, x19, [sp, #0x60]
000000000031c234	stp	x29, x30, [sp, #0x70]
000000000031c238	add	x29, sp, #0x70
000000000031c23c	mov	x19, x0
000000000031c240	ldr	x8, [x0]
000000000031c244	ldr	x8, [x8, #0x1c8]
000000000031c248	blr	x8
000000000031c24c	ldr	x8, [x19, #0x30]
000000000031c250	cmp	x8, #0x2
000000000031c254	b.lo	0x31c4ec
000000000031c258	add	x8, sp, #0x8
000000000031c25c	add	x24, x8, #0x8
000000000031c260	stp	xzr, xzr, [sp, #0x10]
000000000031c264	str	x24, [sp, #0x8]
000000000031c268	ldrb	w8, [x19, #0x531]
000000000031c26c	cbnz	w8, 0x31c278
000000000031c270	mov	x0, x19
000000000031c274	bl	__ZNK15SNParentHydride16FindSubstituentsEv
000000000031c278	ldr	x22, [x19, #0x538]
000000000031c27c	add	x21, x19, #0x540
000000000031c280	adrp	x20, 1672 ; 0x9a4000
000000000031c284	ldr	x20, [x20, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000031c288	ldrb	w8, [x19, #0x531]
000000000031c28c	cbnz	w8, 0x31c298
000000000031c290	mov	x0, x19
000000000031c294	bl	__ZNK15SNParentHydride16FindSubstituentsEv
000000000031c298	cmp	x22, x21
000000000031c29c	b.eq	0x31c388
000000000031c2a0	add	x1, x22, #0x20
000000000031c2a4	ldr	x12, [sp, #0x10]
000000000031c2a8	cbz	x12, 0x31c2f4
000000000031c2ac	ldr	w8, [x1]
000000000031c2b0	mov	x13, x24
000000000031c2b4	mov	x9, x12
000000000031c2b8	mov	x10, x13
000000000031c2bc	ldr	w11, [x12, #0x1c]
000000000031c2c0	add	x12, x12, #0x8
000000000031c2c4	cmp	w11, w8
000000000031c2c8	csel	x12, x12, x9, lt
000000000031c2cc	csel	x13, x13, x9, lt
000000000031c2d0	ldr	x12, [x12]
000000000031c2d4	cbnz	x12, 0x31c2b4
000000000031c2d8	cmp	x13, x24
000000000031c2dc	b.eq	0x31c2f4
000000000031c2e0	cmp	w11, w8
000000000031c2e4	csel	x9, x10, x9, lt
000000000031c2e8	ldr	w9, [x9, #0x1c]
000000000031c2ec	cmp	w8, w9
000000000031c2f0	b.ge	0x31c354
000000000031c2f4	ldp	x25, x23, [x22, #0x28]
000000000031c2f8	str	x1, [sp, #0x28]
000000000031c2fc	add	x0, sp, #0x8
000000000031c300	add	x3, sp, #0x28
000000000031c304	add	x4, sp, #0x20
000000000031c308	mov	x2, x20
000000000031c30c	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000031c310	sub	x8, x23, x25
000000000031c314	lsr	x8, x8, #3
000000000031c318	str	w8, [x0, #0x20]
000000000031c31c	ldr	x8, [x22, #0x8]
000000000031c320	mov	x9, x22
000000000031c324	cbz	x8, 0x31c33c
000000000031c328	ldr	x9, [x8]
000000000031c32c	mov	x22, x8
000000000031c330	mov	x8, x9
000000000031c334	cbnz	x9, 0x31c328
000000000031c338	b	0x31c288
000000000031c33c	ldr	x22, [x9, #0x10]
000000000031c340	ldr	x8, [x22]
000000000031c344	cmp	x8, x9
000000000031c348	mov	x9, x22
000000000031c34c	b.ne	0x31c33c
000000000031c350	b	0x31c288
000000000031c354	ldp	x25, x23, [x22, #0x28]
000000000031c358	str	x1, [sp, #0x28]
000000000031c35c	add	x0, sp, #0x8
000000000031c360	add	x3, sp, #0x28
000000000031c364	add	x4, sp, #0x20
000000000031c368	mov	x2, x20
000000000031c36c	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000031c370	sub	x8, x23, x25
000000000031c374	lsr	x8, x8, #3
000000000031c378	ldr	w9, [x0, #0x20]
000000000031c37c	add	w8, w9, w8
000000000031c380	str	w8, [x0, #0x20]
000000000031c384	b	0x31c31c
000000000031c388	ldr	x8, [x19]
000000000031c38c	ldr	x8, [x8, #0x48]
000000000031c390	mov	x0, x19
000000000031c394	blr	x8
000000000031c398	cbz	w0, 0x31c4d0
000000000031c39c	ldr	x8, [x19]
000000000031c3a0	ldr	x8, [x8, #0x70]
000000000031c3a4	mov	x0, x19
000000000031c3a8	blr	x8
000000000031c3ac	mov	x20, x0
000000000031c3b0	ldr	x25, [x20], #0x8
000000000031c3b4	cmp	x25, x20
000000000031c3b8	b.eq	0x31c4d0
000000000031c3bc	adrp	x21, 1672 ; 0x9a4000
000000000031c3c0	ldr	x21, [x21, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000031c3c4	add	x22, x25, #0x20
000000000031c3c8	ldr	x12, [sp, #0x10]
000000000031c3cc	cbz	x12, 0x31c418
000000000031c3d0	ldr	w8, [x22]
000000000031c3d4	mov	x13, x24
000000000031c3d8	mov	x9, x12
000000000031c3dc	mov	x10, x13
000000000031c3e0	ldr	w11, [x12, #0x1c]
000000000031c3e4	add	x12, x12, #0x8
000000000031c3e8	cmp	w11, w8
000000000031c3ec	csel	x12, x12, x9, lt
000000000031c3f0	csel	x13, x13, x9, lt
000000000031c3f4	ldr	x12, [x12]
000000000031c3f8	cbnz	x12, 0x31c3d8
000000000031c3fc	cmp	x13, x24
000000000031c400	b.eq	0x31c418
000000000031c404	cmp	w11, w8
000000000031c408	csel	x9, x10, x9, lt
000000000031c40c	ldr	w9, [x9, #0x1c]
000000000031c410	cmp	w8, w9
000000000031c414	b.ge	0x31c48c
000000000031c418	ldr	w23, [x25, #0x7c]
000000000031c41c	tbz	w23, #0x1f, 0x31c430
000000000031c420	add	x0, x25, #0x28
000000000031c424	bl	__ZNK5ccSet14CountTotalBitsEv
000000000031c428	mov	x23, x0
000000000031c42c	str	w0, [x25, #0x7c]
000000000031c430	str	x22, [sp, #0x28]
000000000031c434	add	x0, sp, #0x8
000000000031c438	add	x3, sp, #0x28
000000000031c43c	add	x4, sp, #0x20
000000000031c440	mov	x1, x22
000000000031c444	mov	x2, x21
000000000031c448	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000031c44c	str	w23, [x0, #0x20]
000000000031c450	ldr	x9, [x25, #0x8]
000000000031c454	cbz	x9, 0x31c468
000000000031c458	mov	x8, x9
000000000031c45c	ldr	x9, [x9]
000000000031c460	cbnz	x9, 0x31c458
000000000031c464	b	0x31c47c
000000000031c468	ldr	x8, [x25, #0x10]
000000000031c46c	ldr	x9, [x8]
000000000031c470	cmp	x9, x25
000000000031c474	mov	x25, x8
000000000031c478	b.ne	0x31c468
000000000031c47c	mov	x25, x8
000000000031c480	cmp	x8, x20
000000000031c484	b.ne	0x31c3c4
000000000031c488	b	0x31c4d0
000000000031c48c	ldr	w23, [x25, #0x7c]
000000000031c490	tbz	w23, #0x1f, 0x31c4a4
000000000031c494	add	x0, x25, #0x28
000000000031c498	bl	__ZNK5ccSet14CountTotalBitsEv
000000000031c49c	mov	x23, x0
000000000031c4a0	str	w0, [x25, #0x7c]
000000000031c4a4	str	x22, [sp, #0x28]
000000000031c4a8	add	x0, sp, #0x8
000000000031c4ac	add	x3, sp, #0x28
000000000031c4b0	add	x4, sp, #0x20
000000000031c4b4	mov	x1, x22
000000000031c4b8	mov	x2, x21
000000000031c4bc	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000031c4c0	ldr	w8, [x0, #0x20]
000000000031c4c4	add	w8, w8, w23
000000000031c4c8	str	w8, [x0, #0x20]
000000000031c4cc	b	0x31c450
000000000031c4d0	add	x1, sp, #0x8
000000000031c4d4	mov	x0, x19
000000000031c4d8	mov	w2, #0x0
000000000031c4dc	bl	__ZNK15SNParentHydride21FindLowestAtomLocantsERKNSt3__13mapIiiNS0_4lessIiEENS0_9allocatorINS0_4pairIKiiEEEEEEb
000000000031c4e0	ldr	x1, [sp, #0x10]
000000000031c4e4	add	x0, sp, #0x8
000000000031c4e8	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000031c4ec	ldp	x29, x30, [sp, #0x70]
000000000031c4f0	ldp	x20, x19, [sp, #0x60]
000000000031c4f4	ldp	x22, x21, [sp, #0x50]
000000000031c4f8	ldp	x24, x23, [sp, #0x40]
000000000031c4fc	ldp	x26, x25, [sp, #0x30]
000000000031c500	add	sp, sp, #0x80
000000000031c504	ret
000000000031c508	b	0x31c51c
000000000031c50c	b	0x31c51c
000000000031c510	b	0x31c51c
000000000031c514	b	0x31c51c
000000000031c518	b	0x31c51c
000000000031c51c	mov	x19, x0
000000000031c520	ldr	x1, [sp, #0x10]
000000000031c524	add	x0, sp, #0x8
000000000031c528	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000031c52c	mov	x0, x19
000000000031c530	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `SNParentHydride::FindSubstituents() const`

- **符号原名**：`__ZNK15SNParentHydride16FindSubstituentsEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：193 行

```asm
00000000003206ac	sub	sp, sp, #0x1a0
00000000003206b0	stp	x28, x27, [sp, #0x140]
00000000003206b4	stp	x26, x25, [sp, #0x150]
00000000003206b8	stp	x24, x23, [sp, #0x160]
00000000003206bc	stp	x22, x21, [sp, #0x170]
00000000003206c0	stp	x20, x19, [sp, #0x180]
00000000003206c4	stp	x29, x30, [sp, #0x190]
00000000003206c8	add	x29, sp, #0x190
00000000003206cc	ldr	x8, [x0, #0x520]
00000000003206d0	cbz	x8, 0x320914
00000000003206d4	mov	x19, x0
00000000003206d8	ldrb	w8, [x0, #0x531]
00000000003206dc	cbnz	w8, 0x320914
00000000003206e0	mov	w8, #0x1
00000000003206e4	strb	w8, [x19, #0x531]
00000000003206e8	ldr	x20, [x19, #0x518]
00000000003206ec	mov	x0, x20
00000000003206f0	bl	__ZNK10ccMolecule14GetValenceInfoEv
00000000003206f4	bl	__ZNK5ccVal24FeaturelessHydrogenAtomsEv
00000000003206f8	mov	x21, x0
00000000003206fc	add	x8, sp, #0xc8
0000000000320700	mov	x0, x19
0000000000320704	bl	__ZNK15SNParentHydride20GetAllPrincipalAtomsEv
0000000000320708	add	x22, x19, #0x308
000000000032070c	mov	x0, x22
0000000000320710	mov	w1, #-0x1
0000000000320714	bl	__ZNK5ccSet7NextMemEi
0000000000320718	add	x23, x19, #0x410
000000000032071c	add	x24, x19, #0x538
0000000000320720	sub	x25, x29, #0x6c
0000000000320724	adrp	x28, 1668 ; 0x9a4000
0000000000320728	ldr	x28, [x28, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000032072c	str	x21, [sp, #0x8]
0000000000320730	stur	w0, [x29, #-0x6c]
0000000000320734	cmn	w0, #0x1
0000000000320738	b.eq	0x32090c
000000000032073c	add	x8, sp, #0x70
0000000000320740	sub	x1, x29, #0x6c
0000000000320744	mov	x0, x20
0000000000320748	bl	__Z10ccAlpha_AARK10ccMoleculeRKi
000000000032074c	add	x0, sp, #0x70
0000000000320750	mov	w1, #-0x1
0000000000320754	bl	__ZNK5ccSet7NextMemEi
0000000000320758	mov	x1, x0
000000000032075c	str	w1, [sp, #0x6c]
0000000000320760	cmn	w1, #0x1
0000000000320764	b.eq	0x3208f4
0000000000320768	mov	x0, x22
000000000032076c	bl	__ZNK5ccSet5IsMemEi
0000000000320770	tbnz	w0, #0x0, 0x3208e0
0000000000320774	ldr	w1, [sp, #0x6c]
0000000000320778	add	x0, sp, #0xc8
000000000032077c	bl	__ZNK5ccSet5IsMemEi
0000000000320780	tbnz	w0, #0x0, 0x3208e0
0000000000320784	ldr	w1, [sp, #0x6c]
0000000000320788	mov	x0, x21
000000000032078c	bl	__ZNK5ccSet5IsMemEi
0000000000320790	tbnz	w0, #0x0, 0x3208e0
0000000000320794	ldur	w1, [x29, #-0x6c]
0000000000320798	ldr	w2, [sp, #0x6c]
000000000032079c	mov	x0, x20
00000000003207a0	bl	__Z10ccFindBondRK10ccMoleculeii
00000000003207a4	str	w0, [sp, #0x68]
00000000003207a8	add	x0, sp, #0x10
00000000003207ac	mov	x1, x23
00000000003207b0	bl	__ZN5ccSetC1ERKS_
00000000003207b4	ldr	w1, [sp, #0x6c]
00000000003207b8	add	x0, sp, #0x10
00000000003207bc	mov	w2, #0x0
00000000003207c0	bl	__ZN5ccSet6SetMemEib
00000000003207c4	ldr	x0, [x19, #0x520]
00000000003207c8	add	x1, sp, #0x6c
00000000003207cc	add	x2, sp, #0x10
00000000003207d0	add	x3, sp, #0x68
00000000003207d4	bl	__ZN15SNParentHydride24BuildSubstituentFromAtomEPK13SNNamedObjectRKiRK5ccSetS4_
00000000003207d8	mov	x27, x0
00000000003207dc	stur	x25, [x29, #-0x60]
00000000003207e0	sub	x1, x29, #0x6c
00000000003207e4	sub	x3, x29, #0x60
00000000003207e8	sub	x4, x29, #0x68
00000000003207ec	mov	x0, x24
00000000003207f0	mov	x2, x28
00000000003207f4	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_6vectorIP24SNNamedObjectSubstituentNS_9allocatorIS4_EEEEEENS_19__map_value_compareIiS8_NS_4lessIiEELb1EEENS5_IS8_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSJ_IJEEEEEENS_4pairINS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
00000000003207f8	mov	x26, x0
00000000003207fc	ldr	x9, [x0, #0x30]
0000000000320800	ldr	x8, [x0, #0x38]!
0000000000320804	cmp	x9, x8
0000000000320808	b.hs	0x320818
000000000032080c	str	x27, [x9], #0x8
0000000000320810	str	x9, [x26, #0x30]
0000000000320814	b	0x3208d8
0000000000320818	mov	x21, x20
000000000032081c	mov	x20, x24
0000000000320820	mov	x24, x19
0000000000320824	mov	x19, x23
0000000000320828	mov	x23, x28
000000000032082c	add	x28, x26, #0x28
0000000000320830	ldr	x10, [x28]
0000000000320834	sub	x9, x9, x10
0000000000320838	asr	x25, x9, #3
000000000032083c	add	x9, x25, #0x1
0000000000320840	lsr	x11, x9, #61
0000000000320844	cbnz	x11, 0x320934
0000000000320848	sub	x8, x8, x10
000000000032084c	asr	x10, x8, #2
0000000000320850	cmp	x10, x9
0000000000320854	csel	x9, x10, x9, hi
0000000000320858	mov	x10, #0x7ffffffffffffff8
000000000032085c	cmp	x8, x10
0000000000320860	mov	x8, #0x1fffffffffffffff
0000000000320864	csel	x1, x9, x8, lo
0000000000320868	cbz	x1, 0x320874
000000000032086c	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP24SNNamedObjectSubstituentEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
0000000000320870	b	0x320878
0000000000320874	mov	x0, #0x0
0000000000320878	add	x9, x0, x25, lsl #3
000000000032087c	mov	x10, x9
0000000000320880	str	x27, [x10], #0x8
0000000000320884	ldp	x11, x8, [x26, #0x28]
0000000000320888	sub	x25, x29, #0x6c
000000000032088c	cmp	x8, x11
0000000000320890	b.eq	0x3208a8
0000000000320894	ldr	x12, [x8, #-0x8]!
0000000000320898	str	x12, [x9, #-0x8]!
000000000032089c	cmp	x8, x11
00000000003208a0	b.ne	0x320894
00000000003208a4	ldr	x8, [x28]
00000000003208a8	add	x11, x0, x1, lsl #3
00000000003208ac	stp	x9, x10, [x26, #0x28]
00000000003208b0	str	x11, [x26, #0x38]
00000000003208b4	mov	x28, x23
00000000003208b8	mov	x23, x19
00000000003208bc	mov	x19, x24
00000000003208c0	mov	x24, x20
00000000003208c4	mov	x20, x21
00000000003208c8	ldr	x21, [sp, #0x8]
00000000003208cc	cbz	x8, 0x3208d8
00000000003208d0	mov	x0, x8
00000000003208d4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003208d8	add	x0, sp, #0x10
00000000003208dc	bl	__ZN5ccSetD1Ev
00000000003208e0	ldr	w1, [sp, #0x6c]
00000000003208e4	add	x0, sp, #0x70
00000000003208e8	bl	__ZNK5ccSet7NextMemEi
00000000003208ec	mov	x1, x0
00000000003208f0	b	0x32075c
00000000003208f4	add	x0, sp, #0x70
00000000003208f8	bl	__ZN5ccSetD1Ev
00000000003208fc	ldur	w1, [x29, #-0x6c]
0000000000320900	mov	x0, x22
0000000000320904	bl	__ZNK5ccSet7NextMemEi
0000000000320908	b	0x320730
000000000032090c	add	x0, sp, #0xc8
0000000000320910	bl	__ZN5ccSetD1Ev
0000000000320914	ldp	x29, x30, [sp, #0x190]
0000000000320918	ldp	x20, x19, [sp, #0x180]
000000000032091c	ldp	x22, x21, [sp, #0x170]
0000000000320920	ldp	x24, x23, [sp, #0x160]
0000000000320924	ldp	x26, x25, [sp, #0x150]
0000000000320928	ldp	x28, x27, [sp, #0x140]
000000000032092c	add	sp, sp, #0x1a0
0000000000320930	ret
0000000000320934	mov	x0, x28
0000000000320938	bl	__ZNKSt3__16vectorIP24SNNamedObjectSubstituentNS_9allocatorIS2_EEE20__throw_length_errorB8ue170006Ev
000000000032093c	brk	#0x1
0000000000320940	b	0x320948
0000000000320944	b	0x320948
0000000000320948	mov	x19, x0
000000000032094c	b	0x3209a0
0000000000320950	b	0x320994
0000000000320954	b	0x32097c
0000000000320958	b	0x32097c
000000000032095c	mov	x19, x0
0000000000320960	cbz	x27, 0x320980
0000000000320964	ldr	x8, [x27]
0000000000320968	ldr	x8, [x8, #0x8]
000000000032096c	mov	x0, x27
0000000000320970	blr	x8
0000000000320974	b	0x320980
0000000000320978	b	0x32097c
000000000032097c	mov	x19, x0
0000000000320980	add	x0, sp, #0x10
0000000000320984	bl	__ZN5ccSetD1Ev
0000000000320988	b	0x320998
000000000032098c	b	0x320994
0000000000320990	b	0x320994
0000000000320994	mov	x19, x0
0000000000320998	add	x0, sp, #0x70
000000000032099c	bl	__ZN5ccSetD1Ev
00000000003209a0	add	x0, sp, #0xc8
00000000003209a4	bl	__ZN5ccSetD1Ev
00000000003209a8	mov	x0, x19
00000000003209ac	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `SNParentHydride::GetLongestRBChainsHydrides(SNNamedObject const*, std::__1::list<SNParentHydride*, std::__1::allocator<SNParentHydride*>>&) const`

- **符号原名**：`__ZNK15SNParentHydride26GetLongestRBChainsHydridesEPK13SNNamedObjectRNSt3__14listIPS_NS3_9allocatorIS5_EEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：132 行

```asm
000000000031edc8	sub	sp, sp, #0x130
000000000031edcc	stp	x28, x27, [sp, #0xd0]
000000000031edd0	stp	x26, x25, [sp, #0xe0]
000000000031edd4	stp	x24, x23, [sp, #0xf0]
000000000031edd8	stp	x22, x21, [sp, #0x100]
000000000031eddc	stp	x20, x19, [sp, #0x110]
000000000031ede0	stp	x29, x30, [sp, #0x120]
000000000031ede4	add	x29, sp, #0x120
000000000031ede8	mov	x19, x2
000000000031edec	mov	x20, x1
000000000031edf0	mov	x21, x0
000000000031edf4	ldr	x8, [x0]
000000000031edf8	ldr	x8, [x8, #0xc8]
000000000031edfc	blr	x8
000000000031ee00	cbz	w0, 0x31ef64
000000000031ee04	ldr	x8, [x21]
000000000031ee08	ldr	x8, [x8, #0x1d0]
000000000031ee0c	mov	x0, x21
000000000031ee10	blr	x8
000000000031ee14	stp	xzr, xzr, [x29, #-0x68]
000000000031ee18	stur	xzr, [x29, #-0x58]
000000000031ee1c	sub	x1, x29, #0x68
000000000031ee20	mov	x0, x21
000000000031ee24	bl	__ZNK15SNParentHydride21GetGroupsOfRingBlocksERNSt3__16vectorI5ccSetNS0_9allocatorIS2_EEEE
000000000031ee28	ldr	x0, [x21, #0x518]
000000000031ee2c	bl	__Z13ccGetRingInfoRK10ccMolecule
000000000031ee30	ldr	x25, [x21, #0x2e8]
000000000031ee34	ldr	x8, [x21, #0x2f0]
000000000031ee38	cmp	x25, x8
000000000031ee3c	b.eq	0x31ef54
000000000031ee40	mov	x22, x0
000000000031ee44	ldr	x0, [x21, #0x518]
000000000031ee48	ldr	x8, [x0]
000000000031ee4c	ldr	x8, [x8, #0x130]
000000000031ee50	blr	x8
000000000031ee54	mov	x1, x0
000000000031ee58	add	x0, sp, #0x60
000000000031ee5c	bl	__ZN5ccSetC1Ei
000000000031ee60	ldp	x26, x8, [x25]
000000000031ee64	cmp	x26, x8
000000000031ee68	b.eq	0x31ef00
000000000031ee6c	ldur	x9, [x29, #-0x60]
000000000031ee70	ldur	x23, [x29, #-0x68]
000000000031ee74	cmp	x23, x9
000000000031ee78	b.eq	0x31eef4
000000000031ee7c	ldr	w1, [x26]
000000000031ee80	mov	x0, x23
000000000031ee84	bl	__ZNK5ccSet5IsMemEi
000000000031ee88	cbz	w0, 0x31eedc
000000000031ee8c	mov	x0, x23
000000000031ee90	mov	w1, #-0x1
000000000031ee94	bl	__ZNK5ccSet7NextMemEi
000000000031ee98	mov	x24, x0
000000000031ee9c	cmn	w24, #0x1
000000000031eea0	b.eq	0x31eedc
000000000031eea4	add	x8, sp, #0x8
000000000031eea8	mov	x0, x22
000000000031eeac	mov	x1, x24
000000000031eeb0	bl	__ZNK10ccRingInfo15GetRBlocksAtomsEi
000000000031eeb4	add	x0, sp, #0x60
000000000031eeb8	add	x1, sp, #0x8
000000000031eebc	bl	__ZN5ccSetpLERKS_
000000000031eec0	add	x0, sp, #0x8
000000000031eec4	bl	__ZN5ccSetD1Ev
000000000031eec8	mov	x0, x23
000000000031eecc	mov	x1, x24
000000000031eed0	bl	__ZNK5ccSet7NextMemEi
000000000031eed4	mov	x24, x0
000000000031eed8	b	0x31ee9c
000000000031eedc	add	x23, x23, #0x58
000000000031eee0	ldur	x8, [x29, #-0x60]
000000000031eee4	cmp	x23, x8
000000000031eee8	b.ne	0x31ee7c
000000000031eeec	ldr	x8, [x25, #0x8]
000000000031eef0	mov	x9, x23
000000000031eef4	add	x26, x26, #0x4
000000000031eef8	cmp	x26, x8
000000000031eefc	b.ne	0x31ee70
000000000031ef00	add	x1, sp, #0x60
000000000031ef04	mov	x0, x20
000000000031ef08	mov	w2, #0x6d
000000000031ef0c	bl	__Z17MakeParentHydridePK13SNNamedObjectRK5ccSet17molecularBaseType
000000000031ef10	mov	x23, x0
000000000031ef14	mov	w0, #0x18
000000000031ef18	bl	0x889298 ; symbol stub for: __Znwm
000000000031ef1c	stp	x19, x23, [x0, #0x8]
000000000031ef20	ldr	x8, [x19]
000000000031ef24	str	x8, [x0]
000000000031ef28	str	x0, [x8, #0x8]
000000000031ef2c	str	x0, [x19]
000000000031ef30	ldr	x8, [x19, #0x10]
000000000031ef34	add	x8, x8, #0x1
000000000031ef38	str	x8, [x19, #0x10]
000000000031ef3c	add	x0, sp, #0x60
000000000031ef40	bl	__ZN5ccSetD1Ev
000000000031ef44	add	x25, x25, #0x18
000000000031ef48	ldr	x8, [x21, #0x2f0]
000000000031ef4c	cmp	x25, x8
000000000031ef50	b.ne	0x31ee44
000000000031ef54	sub	x8, x29, #0x68
000000000031ef58	str	x8, [sp, #0x60]
000000000031ef5c	add	x0, sp, #0x60
000000000031ef60	bl	__ZNSt3__16vectorI5ccSetNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
000000000031ef64	ldp	x29, x30, [sp, #0x120]
000000000031ef68	ldp	x20, x19, [sp, #0x110]
000000000031ef6c	ldp	x22, x21, [sp, #0x100]
000000000031ef70	ldp	x24, x23, [sp, #0xf0]
000000000031ef74	ldp	x26, x25, [sp, #0xe0]
000000000031ef78	ldp	x28, x27, [sp, #0xd0]
000000000031ef7c	add	sp, sp, #0x130
000000000031ef80	ret
000000000031ef84	b	0x31ef90
000000000031ef88	b	0x31ef90
000000000031ef8c	b	0x31efb4
000000000031ef90	mov	x19, x0
000000000031ef94	b	0x31efc0
000000000031ef98	b	0x31efb4
000000000031ef9c	b	0x31efb4
000000000031efa0	b	0x31efb4
000000000031efa4	mov	x19, x0
000000000031efa8	add	x0, sp, #0x8
000000000031efac	bl	__ZN5ccSetD1Ev
000000000031efb0	b	0x31efb8
000000000031efb4	mov	x19, x0
000000000031efb8	add	x0, sp, #0x60
000000000031efbc	bl	__ZN5ccSetD1Ev
000000000031efc0	sub	x8, x29, #0x68
000000000031efc4	str	x8, [sp, #0x60]
000000000031efc8	add	x0, sp, #0x60
000000000031efcc	bl	__ZNSt3__16vectorI5ccSetNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
000000000031efd0	mov	x0, x19
000000000031efd4	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `SNParentHydride::AddDuplicateChain(SNParentHydride*)`

- **符号原名**：`__ZN15SNParentHydride17AddDuplicateChainEPS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：117 行

```asm
0000000000317554	sub	sp, sp, #0x50
0000000000317558	stp	x24, x23, [sp, #0x10]
000000000031755c	stp	x22, x21, [sp, #0x20]
0000000000317560	stp	x20, x19, [sp, #0x30]
0000000000317564	stp	x29, x30, [sp, #0x40]
0000000000317568	add	x29, sp, #0x40
000000000031756c	mov	x20, x1
0000000000317570	mov	x19, x0
0000000000317574	ldr	x8, [x0, #0x558]
0000000000317578	ldr	x9, [x0, #0x560]
000000000031757c	cmp	x8, x9
0000000000317580	b.eq	0x317590
0000000000317584	str	x20, [x8], #0x8
0000000000317588	str	x8, [x19, #0x558]
000000000031758c	b	0x317624
0000000000317590	add	x21, x19, #0x550
0000000000317594	ldr	x9, [x21]
0000000000317598	sub	x8, x8, x9
000000000031759c	asr	x22, x8, #3
00000000003175a0	add	x9, x22, #0x1
00000000003175a4	lsr	x10, x9, #61
00000000003175a8	cbnz	x10, 0x317720
00000000003175ac	asr	x10, x8, #2
00000000003175b0	cmp	x10, x9
00000000003175b4	csel	x9, x10, x9, hi
00000000003175b8	mov	x10, #0x7ffffffffffffff8
00000000003175bc	mov	x11, #0x1fffffffffffffff
00000000003175c0	cmp	x8, x10
00000000003175c4	csel	x1, x9, x11, lo
00000000003175c8	cbz	x1, 0x3175d8
00000000003175cc	add	x0, x19, #0x560
00000000003175d0	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP15SNParentHydrideEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
00000000003175d4	b	0x3175dc
00000000003175d8	mov	x0, #0x0
00000000003175dc	add	x9, x0, x22, lsl #3
00000000003175e0	add	x8, x0, x1, lsl #3
00000000003175e4	mov	x10, x9
00000000003175e8	str	x20, [x10], #0x8
00000000003175ec	ldr	x0, [x19, #0x558]
00000000003175f0	ldr	x11, [x19, #0x550]
00000000003175f4	cmp	x0, x11
00000000003175f8	b.eq	0x317610
00000000003175fc	ldr	x12, [x0, #-0x8]!
0000000000317600	str	x12, [x9, #-0x8]!
0000000000317604	cmp	x0, x11
0000000000317608	b.ne	0x3175fc
000000000031760c	ldr	x0, [x21]
0000000000317610	str	x9, [x19, #0x550]
0000000000317614	str	x10, [x19, #0x558]
0000000000317618	str	x8, [x19, #0x560]
000000000031761c	cbz	x0, 0x317624
0000000000317620	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000317624	mov	x0, x19
0000000000317628	bl	__ZNK15SNParentHydride17GetNumberingOrderEv
000000000031762c	ldr	x21, [x0, #0x8]
0000000000317630	mov	x0, x20
0000000000317634	bl	__ZNK15SNParentHydride17GetNumberingOrderEv
0000000000317638	ldr	x20, [x0, #0x8]
000000000031763c	mov	x0, x19
0000000000317640	bl	__ZNK15SNParentHydride17GetNumberingOrderEv
0000000000317644	ldr	x8, [x0, #0x10]
0000000000317648	cmp	x21, x8
000000000031764c	b.eq	0x3176d0
0000000000317650	add	x22, x19, #0x568
0000000000317654	adrp	x23, 1677 ; 0x9a4000
0000000000317658	ldr	x23, [x23, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000031765c	str	x21, [sp, #0x8]
0000000000317660	add	x3, sp, #0x8
0000000000317664	mov	x4, sp
0000000000317668	mov	x0, x22
000000000031766c	mov	x1, x21
0000000000317670	mov	x2, x23
0000000000317674	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_3setIiNS_4lessIiEENS_9allocatorIiEEEEEENS_19__map_value_compareIiS8_S4_Lb1EEENS5_IS8_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
0000000000317678	add	x0, x0, #0x28
000000000031767c	mov	x1, x20
0000000000317680	mov	x2, x20
0000000000317684	bl	__ZNSt3__16__treeIiNS_4lessIiEENS_9allocatorIiEEE25__emplace_unique_key_argsIiJRKiEEENS_4pairINS_15__tree_iteratorIiPNS_11__tree_nodeIiPvEElEEbEERKT_DpOT0_
0000000000317688	str	x20, [sp, #0x8]
000000000031768c	add	x3, sp, #0x8
0000000000317690	mov	x4, sp
0000000000317694	mov	x0, x22
0000000000317698	mov	x1, x20
000000000031769c	mov	x2, x23
00000000003176a0	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_3setIiNS_4lessIiEENS_9allocatorIiEEEEEENS_19__map_value_compareIiS8_S4_Lb1EEENS5_IS8_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
00000000003176a4	add	x0, x0, #0x28
00000000003176a8	mov	x1, x21
00000000003176ac	mov	x2, x21
00000000003176b0	bl	__ZNSt3__16__treeIiNS_4lessIiEENS_9allocatorIiEEE25__emplace_unique_key_argsIiJRKiEEENS_4pairINS_15__tree_iteratorIiPNS_11__tree_nodeIiPvEElEEbEERKT_DpOT0_
00000000003176b4	add	x21, x21, #0x4
00000000003176b8	add	x20, x20, #0x4
00000000003176bc	mov	x0, x19
00000000003176c0	bl	__ZNK15SNParentHydride17GetNumberingOrderEv
00000000003176c4	ldr	x8, [x0, #0x10]
00000000003176c8	cmp	x21, x8
00000000003176cc	b.ne	0x31765c
00000000003176d0	add	x1, x19, #0x410
00000000003176d4	mov	x0, x19
00000000003176d8	bl	__ZNK15SNParentHydride16GetAllChainAtomsER5ccSet
00000000003176dc	add	x1, x19, #0x468
00000000003176e0	mov	x0, x19
00000000003176e4	bl	__ZNK15SNParentHydride16GetAllChainBondsER5ccSet
00000000003176e8	ldr	x8, [x19]
00000000003176ec	ldr	x8, [x8, #0x1b0]
00000000003176f0	mov	x0, x19
00000000003176f4	blr	x8
00000000003176f8	ldr	x8, [x19]
00000000003176fc	ldr	x8, [x8, #0x1b8]
0000000000317700	mov	x0, x19
0000000000317704	blr	x8
0000000000317708	ldp	x29, x30, [sp, #0x40]
000000000031770c	ldp	x20, x19, [sp, #0x30]
0000000000317710	ldp	x22, x21, [sp, #0x20]
0000000000317714	ldp	x24, x23, [sp, #0x10]
0000000000317718	add	sp, sp, #0x50
000000000031771c	ret
0000000000317720	mov	x0, x21
0000000000317724	bl	__ZNKSt3__16vectorIP15SNParentHydrideNS_9allocatorIS2_EEE20__throw_length_errorB8ue170006Ev
```

### `SNParentHydride::AddDuplicateChain(SNParentHydride*, std::__1::list<std::__1::pair<int, int>, std::__1::allocator<std::__1::pair<int, int>>> const&)`

- **符号原名**：`__ZN15SNParentHydride17AddDuplicateChainEPS_RKNSt3__14listINS1_4pairIiiEENS1_9allocatorIS4_EEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：110 行

```asm
00000000003177e4	sub	sp, sp, #0x60
00000000003177e8	stp	x26, x25, [sp, #0x10]
00000000003177ec	stp	x24, x23, [sp, #0x20]
00000000003177f0	stp	x22, x21, [sp, #0x30]
00000000003177f4	stp	x20, x19, [sp, #0x40]
00000000003177f8	stp	x29, x30, [sp, #0x50]
00000000003177fc	add	x29, sp, #0x50
0000000000317800	mov	x20, x2
0000000000317804	mov	x22, x1
0000000000317808	mov	x19, x0
000000000031780c	ldr	x8, [x0, #0x558]
0000000000317810	ldr	x9, [x0, #0x560]
0000000000317814	cmp	x8, x9
0000000000317818	b.eq	0x317828
000000000031781c	str	x22, [x8], #0x8
0000000000317820	str	x8, [x19, #0x558]
0000000000317824	b	0x3178bc
0000000000317828	add	x21, x19, #0x550
000000000031782c	ldr	x9, [x21]
0000000000317830	sub	x8, x8, x9
0000000000317834	asr	x23, x8, #3
0000000000317838	add	x9, x23, #0x1
000000000031783c	lsr	x10, x9, #61
0000000000317840	cbnz	x10, 0x317994
0000000000317844	asr	x10, x8, #2
0000000000317848	cmp	x10, x9
000000000031784c	csel	x9, x10, x9, hi
0000000000317850	mov	x10, #0x7ffffffffffffff8
0000000000317854	mov	x11, #0x1fffffffffffffff
0000000000317858	cmp	x8, x10
000000000031785c	csel	x1, x9, x11, lo
0000000000317860	cbz	x1, 0x317870
0000000000317864	add	x0, x19, #0x560
0000000000317868	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP15SNParentHydrideEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
000000000031786c	b	0x317874
0000000000317870	mov	x0, #0x0
0000000000317874	add	x9, x0, x23, lsl #3
0000000000317878	add	x8, x0, x1, lsl #3
000000000031787c	mov	x10, x9
0000000000317880	str	x22, [x10], #0x8
0000000000317884	ldr	x0, [x19, #0x558]
0000000000317888	ldr	x11, [x19, #0x550]
000000000031788c	cmp	x0, x11
0000000000317890	b.eq	0x3178a8
0000000000317894	ldr	x12, [x0, #-0x8]!
0000000000317898	str	x12, [x9, #-0x8]!
000000000031789c	cmp	x0, x11
00000000003178a0	b.ne	0x317894
00000000003178a4	ldr	x0, [x21]
00000000003178a8	str	x9, [x19, #0x550]
00000000003178ac	str	x10, [x19, #0x558]
00000000003178b0	str	x8, [x19, #0x560]
00000000003178b4	cbz	x0, 0x3178bc
00000000003178b8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003178bc	ldr	x25, [x20, #0x8]
00000000003178c0	cmp	x25, x20
00000000003178c4	b.eq	0x317940
00000000003178c8	add	x21, x19, #0x568
00000000003178cc	adrp	x22, 1677 ; 0x9a4000
00000000003178d0	ldr	x22, [x22, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000003178d4	add	x23, x25, #0x10
00000000003178d8	str	x23, [sp, #0x8]
00000000003178dc	add	x3, sp, #0x8
00000000003178e0	mov	x4, sp
00000000003178e4	mov	x0, x21
00000000003178e8	mov	x1, x23
00000000003178ec	mov	x2, x22
00000000003178f0	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_3setIiNS_4lessIiEENS_9allocatorIiEEEEEENS_19__map_value_compareIiS8_S4_Lb1EEENS5_IS8_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
00000000003178f4	add	x0, x0, #0x28
00000000003178f8	add	x24, x25, #0x14
00000000003178fc	mov	x1, x24
0000000000317900	mov	x2, x24
0000000000317904	bl	__ZNSt3__16__treeIiNS_4lessIiEENS_9allocatorIiEEE25__emplace_unique_key_argsIiJRKiEEENS_4pairINS_15__tree_iteratorIiPNS_11__tree_nodeIiPvEElEEbEERKT_DpOT0_
0000000000317908	str	x24, [sp, #0x8]
000000000031790c	add	x3, sp, #0x8
0000000000317910	mov	x4, sp
0000000000317914	mov	x0, x21
0000000000317918	mov	x1, x24
000000000031791c	mov	x2, x22
0000000000317920	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_3setIiNS_4lessIiEENS_9allocatorIiEEEEEENS_19__map_value_compareIiS8_S4_Lb1EEENS5_IS8_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
0000000000317924	add	x0, x0, #0x28
0000000000317928	mov	x1, x23
000000000031792c	mov	x2, x23
0000000000317930	bl	__ZNSt3__16__treeIiNS_4lessIiEENS_9allocatorIiEEE25__emplace_unique_key_argsIiJRKiEEENS_4pairINS_15__tree_iteratorIiPNS_11__tree_nodeIiPvEElEEbEERKT_DpOT0_
0000000000317934	ldr	x25, [x25, #0x8]
0000000000317938	cmp	x25, x20
000000000031793c	b.ne	0x3178d4
0000000000317940	add	x1, x19, #0x410
0000000000317944	mov	x0, x19
0000000000317948	bl	__ZNK15SNParentHydride16GetAllChainAtomsER5ccSet
000000000031794c	add	x1, x19, #0x468
0000000000317950	mov	x0, x19
0000000000317954	bl	__ZNK15SNParentHydride16GetAllChainBondsER5ccSet
0000000000317958	ldr	x8, [x19]
000000000031795c	ldr	x8, [x8, #0x1b0]
0000000000317960	mov	x0, x19
0000000000317964	blr	x8
0000000000317968	ldr	x8, [x19]
000000000031796c	ldr	x8, [x8, #0x1b8]
0000000000317970	mov	x0, x19
0000000000317974	blr	x8
0000000000317978	ldp	x29, x30, [sp, #0x50]
000000000031797c	ldp	x20, x19, [sp, #0x40]
0000000000317980	ldp	x22, x21, [sp, #0x30]
0000000000317984	ldp	x24, x23, [sp, #0x20]
0000000000317988	ldp	x26, x25, [sp, #0x10]
000000000031798c	add	sp, sp, #0x60
0000000000317990	ret
0000000000317994	mov	x0, x21
0000000000317998	bl	__ZNKSt3__16vectorIP15SNParentHydrideNS_9allocatorIS2_EEE20__throw_length_errorB8ue170006Ev
```

### `SNParentHydride::GetPossibleChains() const`

- **符号原名**：`__ZNK15SNParentHydride17GetPossibleChainsEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：110 行

```asm
0000000000320494	stp	x26, x25, [sp, #-0x50]!
0000000000320498	stp	x24, x23, [sp, #0x10]
000000000032049c	stp	x22, x21, [sp, #0x20]
00000000003204a0	stp	x20, x19, [sp, #0x30]
00000000003204a4	stp	x29, x30, [sp, #0x40]
00000000003204a8	add	x29, sp, #0x40
00000000003204ac	sub	sp, sp, #0x1e0
00000000003204b0	mov	x19, x0
00000000003204b4	ldr	x8, [x0]
00000000003204b8	ldr	x8, [x8, #0x1c8]
00000000003204bc	blr	x8
00000000003204c0	ldr	x8, [x19, #0x30]
00000000003204c4	cmp	x8, #0x1
00000000003204c8	b.ne	0x3205ec
00000000003204cc	stp	xzr, xzr, [x29, #-0x58]
00000000003204d0	stur	xzr, [x29, #-0x48]
00000000003204d4	mov	x0, x19
00000000003204d8	bl	__ZNK15SNParentHydride17GetNumberingOrderEv
00000000003204dc	add	x20, x19, #0x20
00000000003204e0	ldr	x22, [x0, #0x10]
00000000003204e4	sub	x8, x29, #0x58
00000000003204e8	add	x21, x8, #0x10
00000000003204ec	mov	x23, #0x7ffffffffffffffc
00000000003204f0	mov	x24, #0x3fffffffffffffff
00000000003204f4	mov	x0, x19
00000000003204f8	bl	__ZNK15SNParentHydride17GetNumberingOrderEv
00000000003204fc	ldr	x8, [x0, #0x8]
0000000000320500	ldur	x9, [x29, #-0x50]
0000000000320504	cmp	x22, x8
0000000000320508	b.eq	0x3205b0
000000000032050c	sub	x22, x22, #0x4
0000000000320510	ldur	x8, [x29, #-0x48]
0000000000320514	cmp	x9, x8
0000000000320518	b.eq	0x32052c
000000000032051c	ldr	w8, [x22]
0000000000320520	str	w8, [x9], #0x4
0000000000320524	stur	x9, [x29, #-0x50]
0000000000320528	b	0x3204f4
000000000032052c	ldur	x0, [x29, #-0x58]
0000000000320530	sub	x8, x9, x0
0000000000320534	asr	x25, x8, #2
0000000000320538	add	x10, x25, #0x1
000000000032053c	lsr	x11, x10, #62
0000000000320540	cbnz	x11, 0x320608
0000000000320544	asr	x11, x8, #1
0000000000320548	cmp	x11, x10
000000000032054c	csel	x10, x11, x10, hi
0000000000320550	cmp	x8, x23
0000000000320554	csel	x1, x10, x24, lo
0000000000320558	cbz	x1, 0x320570
000000000032055c	mov	x0, x21
0000000000320560	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIiEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
0000000000320564	mov	x8, x0
0000000000320568	ldp	x0, x9, [x29, #-0x58]
000000000032056c	b	0x320574
0000000000320570	mov	x8, #0x0
0000000000320574	add	x10, x8, x25, lsl #2
0000000000320578	ldr	w12, [x22]
000000000032057c	mov	x11, x10
0000000000320580	str	w12, [x11], #0x4
0000000000320584	cmp	x9, x0
0000000000320588	b.eq	0x320598
000000000032058c	ldr	w12, [x9, #-0x4]!
0000000000320590	str	w12, [x10, #-0x4]!
0000000000320594	b	0x320584
0000000000320598	add	x8, x8, x1, lsl #2
000000000032059c	stp	x10, x11, [x29, #-0x58]
00000000003205a0	stur	x8, [x29, #-0x48]
00000000003205a4	cbz	x0, 0x3204f4
00000000003205a8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003205ac	b	0x3204f4
00000000003205b0	ldur	x0, [x29, #-0x58]
00000000003205b4	cmp	x0, x9
00000000003205b8	b.eq	0x3205e0
00000000003205bc	add	x0, sp, #0x8
00000000003205c0	sub	x1, x29, #0x58
00000000003205c4	bl	__ZN24SNHydrideNumberingChoiceC1ERKNSt3__16vectorIiNS0_9allocatorIiEEEE
00000000003205c8	add	x1, sp, #0x8
00000000003205cc	mov	x0, x20
00000000003205d0	bl	__ZNSt3__14listI24SNHydrideNumberingChoiceNS_9allocatorIS1_EEE9push_backEOS1_
00000000003205d4	add	x0, sp, #0x8
00000000003205d8	bl	__ZN24SNHydrideNumberingChoiceD2Ev
00000000003205dc	ldur	x0, [x29, #-0x58]
00000000003205e0	cbz	x0, 0x3205ec
00000000003205e4	stur	x0, [x29, #-0x50]
00000000003205e8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003205ec	add	sp, sp, #0x1e0
00000000003205f0	ldp	x29, x30, [sp, #0x40]
00000000003205f4	ldp	x20, x19, [sp, #0x30]
00000000003205f8	ldp	x22, x21, [sp, #0x20]
00000000003205fc	ldp	x24, x23, [sp, #0x10]
0000000000320600	ldp	x26, x25, [sp], #0x50
0000000000320604	ret
0000000000320608	sub	x0, x29, #0x58
000000000032060c	bl	__ZNKSt3__16vectorIiNS_9allocatorIiEEE20__throw_length_errorB8ue170006Ev
0000000000320610	brk	#0x1
0000000000320614	mov	x19, x0
0000000000320618	add	x0, sp, #0x8
000000000032061c	bl	__ZN24SNHydrideNumberingChoiceD2Ev
0000000000320620	b	0x320634
0000000000320624	b	0x320630
0000000000320628	b	0x320630
000000000032062c	b	0x320630
0000000000320630	mov	x19, x0
0000000000320634	ldur	x0, [x29, #-0x58]
0000000000320638	cbz	x0, 0x320644
000000000032063c	stur	x0, [x29, #-0x50]
0000000000320640	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000320644	mov	x0, x19
0000000000320648	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `SNParentHydride::operator>(SNParentHydride const&) const`

- **符号原名**：`__ZNK15SNParentHydridegtERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：107 行

```asm
00000000003170c8	stp	x22, x21, [sp, #-0x30]!
00000000003170cc	stp	x20, x19, [sp, #0x10]
00000000003170d0	stp	x29, x30, [sp, #0x20]
00000000003170d4	add	x29, sp, #0x20
00000000003170d8	mov	x19, x1
00000000003170dc	mov	x20, x0
00000000003170e0	ldr	x8, [x0, #0x528]
00000000003170e4	cbz	x8, 0x317140
00000000003170e8	ldr	x9, [x8, #0x240]
00000000003170ec	ldr	x10, [x8, #0x238]
00000000003170f0	sub	x9, x9, x10
00000000003170f4	asr	x9, x9, #3
00000000003170f8	mov	x10, #0x4ec5
00000000003170fc	movk	x10, #0xc4ec, lsl #16
0000000000317100	movk	x10, #0xec4e, lsl #32
0000000000317104	movk	x10, #0x4ec4, lsl #48
0000000000317108	mul	x9, x9, x10
000000000031710c	cmp	w9, #0x1
0000000000317110	b.lt	0x31713c
0000000000317114	ldr	x10, [x19, #0x528]
0000000000317118	cbz	x10, 0x317254
000000000031711c	ldr	x11, [x10, #0x240]
0000000000317120	ldr	x10, [x10, #0x238]
0000000000317124	sub	x10, x11, x10
0000000000317128	lsr	x10, x10, #3
000000000031712c	mov	w11, #0x4ec5
0000000000317130	movk	w11, #0xc4ec, lsl #16
0000000000317134	mul	w10, w10, w11
0000000000317138	cbz	w10, 0x317254
000000000031713c	cbnz	w9, 0x317198
0000000000317140	ldr	x9, [x19, #0x528]
0000000000317144	cbz	x9, 0x31716c
0000000000317148	ldr	x10, [x9, #0x240]
000000000031714c	ldr	x9, [x9, #0x238]
0000000000317150	sub	x9, x10, x9
0000000000317154	lsr	x9, x9, #3
0000000000317158	mov	w10, #0x4ec5
000000000031715c	movk	w10, #0xc4ec, lsl #16
0000000000317160	mul	w9, w9, w10
0000000000317164	cmp	w9, #0x0
0000000000317168	b.gt	0x317208
000000000031716c	cbz	x8, 0x3171d0
0000000000317170	ldr	x9, [x8, #0x240]
0000000000317174	ldr	x8, [x8, #0x238]
0000000000317178	sub	x8, x9, x8
000000000031717c	asr	x8, x8, #3
0000000000317180	mov	x9, #0x4ec5
0000000000317184	movk	x9, #0xc4ec, lsl #16
0000000000317188	movk	x9, #0xec4e, lsl #32
000000000031718c	movk	x9, #0x4ec4, lsl #48
0000000000317190	mul	x9, x8, x9
0000000000317194	cbz	w9, 0x3171d0
0000000000317198	ldr	x8, [x19, #0x528]
000000000031719c	cbz	x8, 0x3171d0
00000000003171a0	ldr	x10, [x8, #0x240]
00000000003171a4	ldr	x8, [x8, #0x238]
00000000003171a8	sub	x8, x10, x8
00000000003171ac	asr	x8, x8, #3
00000000003171b0	mov	x10, #0x4ec5
00000000003171b4	movk	x10, #0xc4ec, lsl #16
00000000003171b8	movk	x10, #0xec4e, lsl #32
00000000003171bc	movk	x10, #0x4ec4, lsl #48
00000000003171c0	mul	x8, x8, x10
00000000003171c4	cmp	w8, #0x0
00000000003171c8	ccmp	w9, w8, #0x4, ne
00000000003171cc	b.ne	0x31725c
00000000003171d0	ldr	x8, [x20, #0x558]
00000000003171d4	ldr	x9, [x20, #0x550]
00000000003171d8	sub	x8, x8, x9
00000000003171dc	lsr	x8, x8, #3
00000000003171e0	ldr	x9, [x19, #0x558]
00000000003171e4	ldr	x10, [x19, #0x550]
00000000003171e8	sub	x10, x9, x10
00000000003171ec	lsr	x9, x10, #3
00000000003171f0	cbz	w8, 0x317200
00000000003171f4	cbz	w9, 0x317210
00000000003171f8	cmp	w8, w9
00000000003171fc	b	0x317260
0000000000317200	cmp	w9, #0x0
0000000000317204	b.le	0x317220
0000000000317208	mov	w0, #0x0
000000000031720c	b	0x317264
0000000000317210	and	x9, x10, #0x7fffffff8
0000000000317214	cmp	w8, #0x1
0000000000317218	ccmp	x9, #0x0, #0x0, ge
000000000031721c	b.eq	0x317254
0000000000317220	ldr	w21, [x20, #0x35c]
0000000000317224	tbz	w21, #0x1f, 0x317238
0000000000317228	add	x0, x20, #0x308
000000000031722c	bl	__ZNK5ccSet14CountTotalBitsEv
0000000000317230	mov	x21, x0
0000000000317234	str	w0, [x20, #0x35c]
0000000000317238	ldr	w0, [x19, #0x35c]
000000000031723c	tbz	w0, #0x1f, 0x31724c
0000000000317240	add	x0, x19, #0x308
0000000000317244	bl	__ZNK5ccSet14CountTotalBitsEv
0000000000317248	str	w0, [x19, #0x35c]
000000000031724c	cmp	w21, w0
0000000000317250	b	0x317260
0000000000317254	mov	w0, #0x1
0000000000317258	b	0x317264
000000000031725c	cmp	w9, w8
0000000000317260	cset	w0, gt
0000000000317264	ldp	x29, x30, [sp, #0x20]
0000000000317268	ldp	x20, x19, [sp, #0x10]
000000000031726c	ldp	x22, x21, [sp], #0x30
0000000000317270	ret
```

### `SNParentHydride::~SNParentHydride()`

- **符号原名**：`__ZN15SNParentHydrideD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：103 行

```asm
0000000000315e58	sub	sp, sp, #0x30
0000000000315e5c	stp	x20, x19, [sp, #0x10]
0000000000315e60	stp	x29, x30, [sp, #0x20]
0000000000315e64	add	x29, sp, #0x20
0000000000315e68	mov	x19, x0
0000000000315e6c	adrp	x8, 1712 ; 0x9c5000
0000000000315e70	add	x8, x8, #0xff0
0000000000315e74	str	x8, [x0]
0000000000315e78	ldr	x0, [x0, #0x520]
0000000000315e7c	cbz	x0, 0x315e8c
0000000000315e80	mov	x1, x19
0000000000315e84	bl	__ZNK13SNNamedObject13RemoveSiblingEP15SNParentHydride
0000000000315e88	ldr	x8, [x19]
0000000000315e8c	ldr	x8, [x8, #0x1b0]
0000000000315e90	mov	x0, x19
0000000000315e94	blr	x8
0000000000315e98	ldr	x0, [x19, #0x528]
0000000000315e9c	cbz	x0, 0x315eac
0000000000315ea0	ldr	x8, [x0]
0000000000315ea4	ldr	x8, [x8, #0x8]
0000000000315ea8	blr	x8
0000000000315eac	str	xzr, [x19, #0x528]
0000000000315eb0	ldr	x20, [x19, #0x550]
0000000000315eb4	ldr	x8, [x19, #0x558]
0000000000315eb8	cmp	x20, x8
0000000000315ebc	b.eq	0x315ee8
0000000000315ec0	ldr	x0, [x20]
0000000000315ec4	cbz	x0, 0x315ed8
0000000000315ec8	ldr	x8, [x0]
0000000000315ecc	ldr	x8, [x8, #0x8]
0000000000315ed0	blr	x8
0000000000315ed4	ldr	x8, [x19, #0x558]
0000000000315ed8	add	x20, x20, #0x8
0000000000315edc	cmp	x20, x8
0000000000315ee0	b.ne	0x315ec0
0000000000315ee4	ldr	x20, [x19, #0x550]
0000000000315ee8	str	x20, [x19, #0x558]
0000000000315eec	add	x0, x19, #0x568
0000000000315ef0	ldr	x1, [x19, #0x570]
0000000000315ef4	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_3setIiNS_4lessIiEENS_9allocatorIiEEEEEENS_19__map_value_compareIiS8_S4_Lb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
0000000000315ef8	ldr	x0, [x19, #0x550]
0000000000315efc	cbz	x0, 0x315f08
0000000000315f00	str	x0, [x19, #0x558]
0000000000315f04	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000315f08	add	x0, x19, #0x538
0000000000315f0c	ldr	x1, [x19, #0x540]
0000000000315f10	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_6vectorIP24SNNamedObjectSubstituentNS_9allocatorIS4_EEEEEENS_19__map_value_compareIiS8_NS_4lessIiEELb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
0000000000315f14	add	x0, x19, #0x4c0
0000000000315f18	bl	__ZN5ccSetD1Ev
0000000000315f1c	add	x0, x19, #0x468
0000000000315f20	bl	__ZN5ccSetD1Ev
0000000000315f24	add	x0, x19, #0x410
0000000000315f28	bl	__ZN5ccSetD1Ev
0000000000315f2c	add	x0, x19, #0x3b8
0000000000315f30	bl	__ZN5ccSetD1Ev
0000000000315f34	add	x0, x19, #0x360
0000000000315f38	bl	__ZN5ccSetD1Ev
0000000000315f3c	add	x0, x19, #0x308
0000000000315f40	bl	__ZN5ccSetD1Ev
0000000000315f44	add	x8, x19, #0x2e8
0000000000315f48	str	x8, [sp, #0x8]
0000000000315f4c	add	x0, sp, #0x8
0000000000315f50	bl	__ZNSt3__16vectorINS0_IiNS_9allocatorIiEEEENS1_IS3_EEE16__destroy_vectorclB8ue170006Ev
0000000000315f54	add	x0, x19, #0x2c8
0000000000315f58	ldr	x1, [x19, #0x2d0]
0000000000315f5c	bl	__ZNSt3__16__treeINS_12__value_typeIi5ccSetEENS_19__map_value_compareIiS3_NS_4lessIiEELb1EEENS_9allocatorIS3_EEE7destroyEPNS_11__tree_nodeIS3_PvEE
0000000000315f60	add	x0, x19, #0x2a0
0000000000315f64	ldr	x1, [x19, #0x2a8]
0000000000315f68	bl	__ZNSt3__16__treeINS_12__value_typeIi13ccCIPBondTypeEENS_19__map_value_compareIiS3_NS_4lessIiEELb1EEENS_9allocatorIS3_EEE7destroyEPNS_11__tree_nodeIS3_PvEE
0000000000315f6c	add	x0, x19, #0x288
0000000000315f70	ldr	x1, [x19, #0x290]
0000000000315f74	bl	__ZNSt3__16__treeINS_12__value_typeIi13ccCIPAtomTypeEENS_19__map_value_compareIiS3_NS_4lessIiEELb1EEENS_9allocatorIS3_EEE7destroyEPNS_11__tree_nodeIS3_PvEE
0000000000315f78	add	x0, x19, #0x230
0000000000315f7c	bl	__ZN5ccSetD1Ev
0000000000315f80	add	x0, x19, #0x1d8
0000000000315f84	bl	__ZN5ccSetD1Ev
0000000000315f88	ldr	x0, [x19, #0x1b0]
0000000000315f8c	cbz	x0, 0x315f98
0000000000315f90	str	x0, [x19, #0x1b8]
0000000000315f94	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000315f98	add	x0, x19, #0x198
0000000000315f9c	ldr	x1, [x19, #0x1a0]
0000000000315fa0	bl	__ZNSt3__16__treeINS_12__value_typeIi5ccSetEENS_19__map_value_compareIiS3_NS_4lessIiEELb1EEENS_9allocatorIS3_EEE7destroyEPNS_11__tree_nodeIS3_PvEE
0000000000315fa4	add	x0, x19, #0x140
0000000000315fa8	bl	__ZN5ccSetD1Ev
0000000000315fac	add	x0, x19, #0xe8
0000000000315fb0	bl	__ZN5ccSetD1Ev
0000000000315fb4	add	x0, x19, #0x90
0000000000315fb8	bl	__ZN5ccSetD1Ev
0000000000315fbc	add	x0, x19, #0x38
0000000000315fc0	bl	__ZN5ccSetD1Ev
0000000000315fc4	add	x0, x19, #0x20
0000000000315fc8	bl	__ZNSt3__110__list_impI24SNHydrideNumberingChoiceNS_9allocatorIS1_EEE5clearEv
0000000000315fcc	ldrsb	w8, [x19, #0x1f]
0000000000315fd0	tbz	w8, #0x1f, 0x315fdc
0000000000315fd4	ldr	x0, [x19, #0x8]
0000000000315fd8	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000315fdc	mov	x0, x19
0000000000315fe0	ldp	x29, x30, [sp, #0x20]
0000000000315fe4	ldp	x20, x19, [sp, #0x10]
0000000000315fe8	add	sp, sp, #0x30
0000000000315fec	ret
0000000000315ff0	bl	___clang_call_terminate
```

### `SNParentHydride::GetSpiroAtoms(bool) const`

- **符号原名**：`__ZNK15SNParentHydride13GetSpiroAtomsEb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：98 行

```asm
0000000000315bfc	sub	sp, sp, #0x40
0000000000315c00	stp	x22, x21, [sp, #0x10]
0000000000315c04	stp	x20, x19, [sp, #0x20]
0000000000315c08	stp	x29, x30, [sp, #0x30]
0000000000315c0c	add	x29, sp, #0x30
0000000000315c10	mov	x19, x0
0000000000315c14	tbnz	w1, #0x0, 0x315d6c
0000000000315c18	ldr	x0, [x19, #0x520]
0000000000315c1c	cbz	x0, 0x315d6c
0000000000315c20	ldr	x8, [x0]
0000000000315c24	ldr	x8, [x8, #0xc8]
0000000000315c28	blr	x8
0000000000315c2c	cbz	w0, 0x315d6c
0000000000315c30	ldr	x0, [x19, #0x520]
0000000000315c34	ldr	x8, [x0]
0000000000315c38	ldr	x8, [x8, #0xa8]
0000000000315c3c	blr	x8
0000000000315c40	cbz	x0, 0x315d6c
0000000000315c44	ldr	x0, [x19, #0x520]
0000000000315c48	ldr	x8, [x0]
0000000000315c4c	ldr	x8, [x8, #0xa8]
0000000000315c50	blr	x8
0000000000315c54	ldr	x8, [x0]
0000000000315c58	ldr	x8, [x8, #0x20]
0000000000315c5c	blr	x8
0000000000315c60	mov	w1, #0x0
0000000000315c64	bl	__ZNK10ccMolecule11GetRingInfoEN10ccRingInfo14PerceptionTypeE
0000000000315c68	ldr	w8, [x0, #0x50]
0000000000315c6c	cmn	w8, #0x1
0000000000315c70	b.eq	0x315d6c
0000000000315c74	ldr	x21, [x19, #0x520]
0000000000315c78	cbz	x21, 0x315d64
0000000000315c7c	adrp	x1, 1709 ; 0x9c2000
0000000000315c80	add	x1, x1, #0x770
0000000000315c84	adrp	x2, 1730 ; 0x9d7000
0000000000315c88	add	x2, x2, #0x1d8
0000000000315c8c	mov	x0, x21
0000000000315c90	mov	x3, #0x0
0000000000315c94	bl	0x889340 ; symbol stub for: ___dynamic_cast
0000000000315c98	cbz	x0, 0x315d64
0000000000315c9c	mov	x20, x0
0000000000315ca0	ldr	x8, [x21]
0000000000315ca4	ldr	x8, [x8, #0xa8]
0000000000315ca8	mov	x0, x21
0000000000315cac	blr	x8
0000000000315cb0	ldr	x8, [x0]
0000000000315cb4	ldr	x8, [x8, #0x20]
0000000000315cb8	blr	x8
0000000000315cbc	mov	w1, #0x0
0000000000315cc0	bl	__ZNK10ccMolecule11GetRingInfoEN10ccRingInfo14PerceptionTypeE
0000000000315cc4	mov	x21, x0
0000000000315cc8	ldr	x0, [x19, #0x520]
0000000000315ccc	ldr	x8, [x0]
0000000000315cd0	ldr	x8, [x8, #0xa8]
0000000000315cd4	blr	x8
0000000000315cd8	ldr	x8, [x0]
0000000000315cdc	ldr	x8, [x8, #0x20]
0000000000315ce0	blr	x8
0000000000315ce4	mov	w1, #0x0
0000000000315ce8	bl	__ZNK10ccMolecule11GetRingInfoEN10ccRingInfo14PerceptionTypeE
0000000000315cec	mov	x0, x21
0000000000315cf0	mov	w1, #-0x1
0000000000315cf4	bl	__ZNK5ccSet7NextMemEi
0000000000315cf8	str	w0, [sp, #0xc]
0000000000315cfc	cmn	w0, #0x1
0000000000315d00	b.eq	0x315d64
0000000000315d04	add	x21, x19, #0xe8
0000000000315d08	ldr	x8, [x20]
0000000000315d0c	ldr	x8, [x8, #0x2a8]
0000000000315d10	add	x1, sp, #0xc
0000000000315d14	mov	x0, x20
0000000000315d18	blr	x8
0000000000315d1c	mov	x1, x0
0000000000315d20	mov	x0, x21
0000000000315d24	mov	w2, #0x1
0000000000315d28	bl	__ZN5ccSet6SetMemEib
0000000000315d2c	ldr	x0, [x19, #0x520]
0000000000315d30	ldr	x8, [x0]
0000000000315d34	ldr	x8, [x8, #0xa8]
0000000000315d38	blr	x8
0000000000315d3c	ldr	x8, [x0]
0000000000315d40	ldr	x8, [x8, #0x20]
0000000000315d44	blr	x8
0000000000315d48	mov	w1, #0x0
0000000000315d4c	bl	__ZNK10ccMolecule11GetRingInfoEN10ccRingInfo14PerceptionTypeE
0000000000315d50	ldr	w1, [sp, #0xc]
0000000000315d54	bl	__ZNK5ccSet7NextMemEi
0000000000315d58	str	w0, [sp, #0xc]
0000000000315d5c	cmn	w0, #0x1
0000000000315d60	b.ne	0x315d08
0000000000315d64	add	x0, x19, #0xe8
0000000000315d68	b	0x315d70
0000000000315d6c	add	x0, x19, #0x140
0000000000315d70	ldp	x29, x30, [sp, #0x30]
0000000000315d74	ldp	x20, x19, [sp, #0x20]
0000000000315d78	ldp	x22, x21, [sp, #0x10]
0000000000315d7c	add	sp, sp, #0x40
0000000000315d80	ret
```

### `SNParentHydride::operator<(SNParentHydride const&) const`

- **符号原名**：`__ZNK15SNParentHydrideltERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：96 行

```asm
0000000000317274	stp	x22, x21, [sp, #-0x30]!
0000000000317278	stp	x20, x19, [sp, #0x10]
000000000031727c	stp	x29, x30, [sp, #0x20]
0000000000317280	add	x29, sp, #0x20
0000000000317284	mov	x19, x1
0000000000317288	mov	x20, x0
000000000031728c	ldr	x8, [x0, #0x528]
0000000000317290	cbz	x8, 0x31732c
0000000000317294	ldr	x9, [x8, #0x240]
0000000000317298	ldr	x8, [x8, #0x238]
000000000031729c	sub	x8, x9, x8
00000000003172a0	asr	x8, x8, #3
00000000003172a4	mov	x9, #0x4ec5
00000000003172a8	movk	x9, #0xc4ec, lsl #16
00000000003172ac	movk	x9, #0xec4e, lsl #32
00000000003172b0	movk	x9, #0x4ec4, lsl #48
00000000003172b4	mul	x9, x8, x9
00000000003172b8	ands	x8, x9, #0xffffffff
00000000003172bc	b.eq	0x3172f8
00000000003172c0	ldr	x10, [x19, #0x528]
00000000003172c4	cbz	x10, 0x3172f8
00000000003172c8	ldr	x11, [x10, #0x240]
00000000003172cc	ldr	x10, [x10, #0x238]
00000000003172d0	sub	x10, x11, x10
00000000003172d4	asr	x10, x10, #3
00000000003172d8	mov	x11, #0x4ec5
00000000003172dc	movk	x11, #0xc4ec, lsl #16
00000000003172e0	movk	x11, #0xec4e, lsl #32
00000000003172e4	movk	x11, #0x4ec4, lsl #48
00000000003172e8	mul	x10, x10, x11
00000000003172ec	cbz	w10, 0x3172f8
00000000003172f0	cmp	w9, w10
00000000003172f4	b	0x3173d8
00000000003172f8	cmp	w9, #0x1
00000000003172fc	b.lt	0x317328
0000000000317300	ldr	x9, [x19, #0x528]
0000000000317304	cbz	x9, 0x3173e0
0000000000317308	ldr	x10, [x9, #0x240]
000000000031730c	ldr	x9, [x9, #0x238]
0000000000317310	sub	x9, x10, x9
0000000000317314	lsr	x9, x9, #3
0000000000317318	mov	w10, #0x4ec5
000000000031731c	movk	w10, #0xc4ec, lsl #16
0000000000317320	mul	w9, w9, w10
0000000000317324	cbz	w9, 0x3173e0
0000000000317328	cbnz	x8, 0x317358
000000000031732c	ldr	x8, [x19, #0x528]
0000000000317330	cbz	x8, 0x317358
0000000000317334	ldr	x9, [x8, #0x240]
0000000000317338	ldr	x8, [x8, #0x238]
000000000031733c	sub	x8, x9, x8
0000000000317340	lsr	x8, x8, #3
0000000000317344	mov	w9, #0x4ec5
0000000000317348	movk	w9, #0xc4ec, lsl #16
000000000031734c	mul	w8, w8, w9
0000000000317350	cmp	w8, #0x0
0000000000317354	b.gt	0x317390
0000000000317358	ldr	x8, [x20, #0x558]
000000000031735c	ldr	x9, [x20, #0x550]
0000000000317360	sub	x8, x8, x9
0000000000317364	lsr	x8, x8, #3
0000000000317368	ldr	x9, [x19, #0x558]
000000000031736c	ldr	x10, [x19, #0x550]
0000000000317370	sub	x10, x9, x10
0000000000317374	lsr	x9, x10, #3
0000000000317378	cbz	w8, 0x317388
000000000031737c	cbz	w9, 0x317398
0000000000317380	cmp	w8, w9
0000000000317384	b	0x3173d8
0000000000317388	cmp	w9, #0x0
000000000031738c	b.le	0x3173a8
0000000000317390	mov	w0, #0x1
0000000000317394	b	0x3173e4
0000000000317398	and	x9, x10, #0x7fffffff8
000000000031739c	cmp	w8, #0x1
00000000003173a0	ccmp	x9, #0x0, #0x0, ge
00000000003173a4	b.eq	0x3173e0
00000000003173a8	ldr	w21, [x20, #0x35c]
00000000003173ac	tbz	w21, #0x1f, 0x3173c0
00000000003173b0	add	x0, x20, #0x308
00000000003173b4	bl	__ZNK5ccSet14CountTotalBitsEv
00000000003173b8	mov	x21, x0
00000000003173bc	str	w0, [x20, #0x35c]
00000000003173c0	ldr	w0, [x19, #0x35c]
00000000003173c4	tbz	w0, #0x1f, 0x3173d4
00000000003173c8	add	x0, x19, #0x308
00000000003173cc	bl	__ZNK5ccSet14CountTotalBitsEv
00000000003173d0	str	w0, [x19, #0x35c]
00000000003173d4	cmp	w21, w0
00000000003173d8	cset	w0, lt
00000000003173dc	b	0x3173e4
00000000003173e0	mov	w0, #0x0
00000000003173e4	ldp	x29, x30, [sp, #0x20]
00000000003173e8	ldp	x20, x19, [sp, #0x10]
00000000003173ec	ldp	x22, x21, [sp], #0x30
00000000003173f0	ret
```

### `SNParentHydride::GetNumRingAssemblyBlocks() const`

- **符号原名**：`__ZNK15SNParentHydride24GetNumRingAssemblyBlocksEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：92 行

```asm
0000000000321858	sub	sp, sp, #0xe0
000000000032185c	stp	x22, x21, [sp, #0xb0]
0000000000321860	stp	x20, x19, [sp, #0xc0]
0000000000321864	stp	x29, x30, [sp, #0xd0]
0000000000321868	add	x29, sp, #0xd0
000000000032186c	mov	x19, x0
0000000000321870	ldr	x8, [x0]
0000000000321874	ldr	x8, [x8, #0xc8]
0000000000321878	blr	x8
000000000032187c	cbz	w0, 0x321914
0000000000321880	ldr	x8, [x19]
0000000000321884	ldr	x8, [x8, #0xf0]
0000000000321888	mov	x0, x19
000000000032188c	mov	w1, #0x1
0000000000321890	blr	x8
0000000000321894	ldr	w8, [x0, #0x50]
0000000000321898	cmn	w8, #0x1
000000000032189c	b.eq	0x321914
00000000003218a0	add	x0, sp, #0x58
00000000003218a4	mov	w1, #-0x1
00000000003218a8	bl	__ZN5ccSetC1Ei
00000000003218ac	mov	w20, #0x0
00000000003218b0	mov	w21, #0x8ba3
00000000003218b4	movk	w21, #0xba2e, lsl #16
00000000003218b8	ldr	x0, [x19, #0x518]
00000000003218bc	mov	w1, #0x0
00000000003218c0	bl	__ZNK10ccMolecule11GetRingInfoEN10ccRingInfo14PerceptionTypeE
00000000003218c4	ldr	x8, [x0, #0x440]
00000000003218c8	ldr	x9, [x0, #0x438]
00000000003218cc	sub	x8, x8, x9
00000000003218d0	lsr	x8, x8, #3
00000000003218d4	mul	w8, w8, w21
00000000003218d8	cmp	w20, w8
00000000003218dc	b.ge	0x321934
00000000003218e0	ldr	x0, [x19, #0x518]
00000000003218e4	mov	w1, #0x0
00000000003218e8	bl	__ZNK10ccMolecule11GetRingInfoEN10ccRingInfo14PerceptionTypeE
00000000003218ec	mov	x8, sp
00000000003218f0	mov	x1, x20
00000000003218f4	bl	__ZNK10ccRingInfo15GetRBlocksBondsEi
00000000003218f8	add	x0, sp, #0x58
00000000003218fc	mov	x1, sp
0000000000321900	bl	__ZN5ccSetpLERKS_
0000000000321904	mov	x0, sp
0000000000321908	bl	__ZN5ccSetD1Ev
000000000032190c	add	w20, w20, #0x1
0000000000321910	b	0x3218b8
0000000000321914	ldr	x8, [x19]
0000000000321918	ldr	x1, [x8, #0xc0]
000000000032191c	mov	x0, x19
0000000000321920	ldp	x29, x30, [sp, #0xd0]
0000000000321924	ldp	x20, x19, [sp, #0xc0]
0000000000321928	ldp	x22, x21, [sp, #0xb0]
000000000032192c	add	sp, sp, #0xe0
0000000000321930	br	x1
0000000000321934	add	x19, x19, #0x360
0000000000321938	add	x0, sp, #0x58
000000000032193c	mov	x1, x19
0000000000321940	bl	__ZN5ccSetaNERKS_
0000000000321944	mov	x8, sp
0000000000321948	add	x1, sp, #0x58
000000000032194c	mov	x0, x19
0000000000321950	bl	__ZNK5ccSetmiERKS_
0000000000321954	ldr	w0, [sp, #0x54]
0000000000321958	tbz	w0, #0x1f, 0x321968
000000000032195c	mov	x0, sp
0000000000321960	bl	__ZNK5ccSet14CountTotalBitsEv
0000000000321964	str	w0, [sp, #0x54]
0000000000321968	add	w19, w0, #0x1
000000000032196c	mov	x0, sp
0000000000321970	bl	__ZN5ccSetD1Ev
0000000000321974	add	x0, sp, #0x58
0000000000321978	bl	__ZN5ccSetD1Ev
000000000032197c	mov	x0, x19
0000000000321980	ldp	x29, x30, [sp, #0xd0]
0000000000321984	ldp	x20, x19, [sp, #0xc0]
0000000000321988	ldp	x22, x21, [sp, #0xb0]
000000000032198c	add	sp, sp, #0xe0
0000000000321990	ret
0000000000321994	b	0x3219a0
0000000000321998	b	0x3219b4
000000000032199c	b	0x3219b4
00000000003219a0	mov	x19, x0
00000000003219a4	mov	x0, sp
00000000003219a8	bl	__ZN5ccSetD1Ev
00000000003219ac	b	0x3219b8
00000000003219b0	b	0x3219b4
00000000003219b4	mov	x19, x0
00000000003219b8	add	x0, sp, #0x58
00000000003219bc	bl	__ZN5ccSetD1Ev
00000000003219c0	mov	x0, x19
00000000003219c4	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `SNParentHydride::UpdateChainData()`

- **符号原名**：`__ZN15SNParentHydride15UpdateChainDataEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：82 行

```asm
000000000031e628	stp	x24, x23, [sp, #-0x40]!
000000000031e62c	stp	x22, x21, [sp, #0x10]
000000000031e630	stp	x20, x19, [sp, #0x20]
000000000031e634	stp	x29, x30, [sp, #0x30]
000000000031e638	add	x29, sp, #0x30
000000000031e63c	ldr	w8, [x0, #0x358]
000000000031e640	cmn	w8, #0x1
000000000031e644	b.eq	0x31e75c
000000000031e648	mov	x19, x0
000000000031e64c	add	x21, x0, #0x308
000000000031e650	ldr	x20, [x0, #0x518]
000000000031e654	mov	x0, x21
000000000031e658	mov	w1, #-0x1
000000000031e65c	bl	__ZNK5ccSet7NextMemEi
000000000031e660	cmn	w0, #0x1
000000000031e664	b.eq	0x31e6e4
000000000031e668	mov	x22, x0
000000000031e66c	add	x23, x19, #0x3b8
000000000031e670	mov	w24, #0x1
000000000031e674	ldr	x8, [x20]
000000000031e678	ldr	x8, [x8, #0x198]
000000000031e67c	mov	x0, x20
000000000031e680	mov	x1, x22
000000000031e684	blr	x8
000000000031e688	ldr	w8, [x0, #0x34]
000000000031e68c	cbz	w8, 0x31e694
000000000031e690	strb	w24, [x19, #0x1cf]
000000000031e694	ldr	w8, [x0, #0x30]
000000000031e698	cmp	w8, #0x1
000000000031e69c	b.lt	0x31e6a8
000000000031e6a0	strb	w24, [x19, #0x1cd]
000000000031e6a4	b	0x31e6b0
000000000031e6a8	tbz	w8, #0x1f, 0x31e6b0
000000000031e6ac	strb	w24, [x19, #0x1cc]
000000000031e6b0	ldr	w8, [x0, #0x14]
000000000031e6b4	cmp	w8, #0x6
000000000031e6b8	b.eq	0x31e6cc
000000000031e6bc	mov	x0, x23
000000000031e6c0	mov	x1, x22
000000000031e6c4	mov	w2, #0x1
000000000031e6c8	bl	__ZN5ccSet6SetMemEib
000000000031e6cc	mov	x0, x21
000000000031e6d0	mov	x1, x22
000000000031e6d4	bl	__ZNK5ccSet7NextMemEi
000000000031e6d8	mov	x22, x0
000000000031e6dc	cmn	w0, #0x1
000000000031e6e0	b.ne	0x31e674
000000000031e6e4	add	x21, x19, #0x360
000000000031e6e8	mov	x0, x21
000000000031e6ec	mov	w1, #-0x1
000000000031e6f0	bl	__ZNK5ccSet7NextMemEi
000000000031e6f4	cmn	w0, #0x1
000000000031e6f8	b.eq	0x31e75c
000000000031e6fc	mov	x22, x0
000000000031e700	ldr	x8, [x20]
000000000031e704	ldr	x8, [x8, #0x1a8]
000000000031e708	mov	x0, x20
000000000031e70c	mov	x1, x22
000000000031e710	blr	x8
000000000031e714	ldr	w8, [x0, #0x1c]
000000000031e718	cmp	w8, #0x3
000000000031e71c	b.eq	0x31e738
000000000031e720	cmp	w8, #0x2
000000000031e724	b.ne	0x31e744
000000000031e728	ldr	w8, [x19, #0x2b8]
000000000031e72c	add	w8, w8, #0x1
000000000031e730	str	w8, [x19, #0x2b8]
000000000031e734	b	0x31e744
000000000031e738	ldr	w8, [x19, #0x2bc]
000000000031e73c	add	w8, w8, #0x1
000000000031e740	str	w8, [x19, #0x2bc]
000000000031e744	mov	x0, x21
000000000031e748	mov	x1, x22
000000000031e74c	bl	__ZNK5ccSet7NextMemEi
000000000031e750	mov	x22, x0
000000000031e754	cmn	w0, #0x1
000000000031e758	b.ne	0x31e700
000000000031e75c	ldp	x29, x30, [sp, #0x30]
000000000031e760	ldp	x20, x19, [sp, #0x20]
000000000031e764	ldp	x22, x21, [sp, #0x10]
000000000031e768	ldp	x24, x23, [sp], #0x40
000000000031e76c	ret
```

### `SNParentHydride::GetAtomLocant(int const&) const`

- **符号原名**：`__ZNK15SNParentHydride13GetAtomLocantERKi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：65 行

```asm
0000000000320f70	sub	sp, sp, #0x50
0000000000320f74	stp	x22, x21, [sp, #0x20]
0000000000320f78	stp	x20, x19, [sp, #0x30]
0000000000320f7c	stp	x29, x30, [sp, #0x40]
0000000000320f80	add	x29, sp, #0x40
0000000000320f84	mov	x21, x1
0000000000320f88	mov	x20, x0
0000000000320f8c	mov	x19, x8
0000000000320f90	ldr	x8, [x0]
0000000000320f94	ldr	x8, [x8, #0x1c8]
0000000000320f98	blr	x8
0000000000320f9c	ldr	x8, [x20, #0x30]
0000000000320fa0	cbz	x8, 0x320fcc
0000000000320fa4	mov	x0, x20
0000000000320fa8	bl	__ZNK15SNParentHydride17GetNumberingOrderEv
0000000000320fac	ldr	w2, [x21]
0000000000320fb0	mov	x8, x19
0000000000320fb4	mov	x1, x20
0000000000320fb8	ldp	x29, x30, [sp, #0x40]
0000000000320fbc	ldp	x20, x19, [sp, #0x30]
0000000000320fc0	ldp	x22, x21, [sp, #0x20]
0000000000320fc4	add	sp, sp, #0x50
0000000000320fc8	b	__ZNK24SNHydrideNumberingChoice13GetAtomLocantEPK15SNParentHydridei
0000000000320fcc	adrp	x1, 1525 ; 0x915000
0000000000320fd0	add	x1, x1, #0x2f9 ; literal pool for: ""
0000000000320fd4	add	x0, sp, #0x8
0000000000320fd8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000320fdc	movi.2d	v0, #0xffffffffffffffff
0000000000320fe0	str	d0, [x19]
0000000000320fe4	mov	w8, #-0x1
0000000000320fe8	str	w8, [x19, #0x8]
0000000000320fec	add	x0, x19, #0x10
0000000000320ff0	ldrsb	w8, [sp, #0x1f]
0000000000320ff4	tbnz	w8, #0x1f, 0x32101c
0000000000320ff8	ldur	q0, [sp, #0x8]
0000000000320ffc	str	q0, [x0]
0000000000321000	ldr	x8, [sp, #0x18]
0000000000321004	str	x8, [x0, #0x10]
0000000000321008	movi.2d	v0, #0000000000000000
000000000032100c	stur	q0, [x19, #0x28]
0000000000321010	stur	q0, [x19, #0x38]
0000000000321014	stur	q0, [x19, #0x48]
0000000000321018	b	0x321044
000000000032101c	ldp	x1, x2, [sp, #0x8]
0000000000321020	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
0000000000321024	ldrsb	w8, [sp, #0x1f]
0000000000321028	movi.2d	v0, #0000000000000000
000000000032102c	stur	q0, [x19, #0x28]
0000000000321030	stur	q0, [x19, #0x38]
0000000000321034	stur	q0, [x19, #0x48]
0000000000321038	tbz	w8, #0x1f, 0x321044
000000000032103c	ldr	x0, [sp, #0x8]
0000000000321040	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000321044	ldp	x29, x30, [sp, #0x40]
0000000000321048	ldp	x20, x19, [sp, #0x30]
000000000032104c	ldp	x22, x21, [sp, #0x20]
0000000000321050	add	sp, sp, #0x50
0000000000321054	ret
0000000000321058	mov	x19, x0
000000000032105c	ldrsb	w8, [sp, #0x1f]
0000000000321060	tbz	w8, #0x1f, 0x32106c
0000000000321064	ldr	x0, [sp, #0x8]
0000000000321068	bl	0x889280 ; symbol stub for: __ZdlPv
000000000032106c	mov	x0, x19
0000000000321070	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `SNParentHydride::GetBondLocant(int const&) const`

- **符号原名**：`__ZNK15SNParentHydride13GetBondLocantERKi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：65 行

```asm
0000000000321074	sub	sp, sp, #0x50
0000000000321078	stp	x22, x21, [sp, #0x20]
000000000032107c	stp	x20, x19, [sp, #0x30]
0000000000321080	stp	x29, x30, [sp, #0x40]
0000000000321084	add	x29, sp, #0x40
0000000000321088	mov	x20, x1
000000000032108c	mov	x21, x0
0000000000321090	mov	x19, x8
0000000000321094	ldr	x8, [x0]
0000000000321098	ldr	x8, [x8, #0x1c8]
000000000032109c	blr	x8
00000000003210a0	ldr	x8, [x21, #0x30]
00000000003210a4	cbz	x8, 0x3210d0
00000000003210a8	mov	x0, x21
00000000003210ac	bl	__ZNK15SNParentHydride17GetNumberingOrderEv
00000000003210b0	mov	x8, x19
00000000003210b4	mov	x1, x21
00000000003210b8	mov	x2, x20
00000000003210bc	ldp	x29, x30, [sp, #0x40]
00000000003210c0	ldp	x20, x19, [sp, #0x30]
00000000003210c4	ldp	x22, x21, [sp, #0x20]
00000000003210c8	add	sp, sp, #0x50
00000000003210cc	b	__ZNK24SNHydrideNumberingChoice13GetBondLocantEPK15SNParentHydrideRKi
00000000003210d0	adrp	x1, 1524 ; 0x915000
00000000003210d4	add	x1, x1, #0x2f9 ; literal pool for: ""
00000000003210d8	add	x0, sp, #0x8
00000000003210dc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003210e0	movi.2d	v0, #0xffffffffffffffff
00000000003210e4	str	d0, [x19]
00000000003210e8	mov	w8, #-0x1
00000000003210ec	str	w8, [x19, #0x8]
00000000003210f0	add	x0, x19, #0x10
00000000003210f4	ldrsb	w8, [sp, #0x1f]
00000000003210f8	tbnz	w8, #0x1f, 0x321120
00000000003210fc	ldur	q0, [sp, #0x8]
0000000000321100	str	q0, [x0]
0000000000321104	ldr	x8, [sp, #0x18]
0000000000321108	str	x8, [x0, #0x10]
000000000032110c	movi.2d	v0, #0000000000000000
0000000000321110	stur	q0, [x19, #0x28]
0000000000321114	stur	q0, [x19, #0x38]
0000000000321118	stur	q0, [x19, #0x48]
000000000032111c	b	0x321148
0000000000321120	ldp	x1, x2, [sp, #0x8]
0000000000321124	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
0000000000321128	ldrsb	w8, [sp, #0x1f]
000000000032112c	movi.2d	v0, #0000000000000000
0000000000321130	stur	q0, [x19, #0x28]
0000000000321134	stur	q0, [x19, #0x38]
0000000000321138	stur	q0, [x19, #0x48]
000000000032113c	tbz	w8, #0x1f, 0x321148
0000000000321140	ldr	x0, [sp, #0x8]
0000000000321144	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000321148	ldp	x29, x30, [sp, #0x40]
000000000032114c	ldp	x20, x19, [sp, #0x30]
0000000000321150	ldp	x22, x21, [sp, #0x20]
0000000000321154	add	sp, sp, #0x50
0000000000321158	ret
000000000032115c	mov	x19, x0
0000000000321160	ldrsb	w8, [sp, #0x1f]
0000000000321164	tbz	w8, #0x1f, 0x321170
0000000000321168	ldr	x0, [sp, #0x8]
000000000032116c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000321170	mov	x0, x19
0000000000321174	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `SNParentHydride::FindUnsaturatedBonds() const`

- **符号原名**：`__ZNK15SNParentHydride20FindUnsaturatedBondsEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：63 行

```asm
0000000000320dac	sub	sp, sp, #0x60
0000000000320db0	stp	x24, x23, [sp, #0x20]
0000000000320db4	stp	x22, x21, [sp, #0x30]
0000000000320db8	stp	x20, x19, [sp, #0x40]
0000000000320dbc	stp	x29, x30, [sp, #0x50]
0000000000320dc0	add	x29, sp, #0x50
0000000000320dc4	ldr	x8, [x0, #0x520]
0000000000320dc8	cbz	x8, 0x320e90
0000000000320dcc	mov	x22, x0
0000000000320dd0	ldrb	w8, [x0, #0x2c0]
0000000000320dd4	cbnz	w8, 0x320e90
0000000000320dd8	mov	w8, #0x1
0000000000320ddc	strb	w8, [x22, #0x2c0]
0000000000320de0	ldr	x19, [x22, #0x518]
0000000000320de4	add	x20, x22, #0x360
0000000000320de8	mov	x0, x20
0000000000320dec	mov	w1, #-0x1
0000000000320df0	bl	__ZNK5ccSet7NextMemEi
0000000000320df4	cmn	w0, #0x1
0000000000320df8	b.eq	0x320e90
0000000000320dfc	mov	x21, x0
0000000000320e00	add	x22, x22, #0x2c8
0000000000320e04	add	x24, sp, #0xc
0000000000320e08	adrp	x23, 1668 ; 0x9a4000
0000000000320e0c	ldr	x23, [x23, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000320e10	ldr	x8, [x19]
0000000000320e14	ldr	x8, [x8, #0x1a8]
0000000000320e18	mov	x0, x19
0000000000320e1c	mov	x1, x21
0000000000320e20	blr	x8
0000000000320e24	ldr	w8, [x0, #0x1c]
0000000000320e28	cmp	w8, #0x2
0000000000320e2c	b.lt	0x320e78
0000000000320e30	ldr	x8, [x19]
0000000000320e34	ldr	x8, [x8, #0x1a8]
0000000000320e38	mov	x0, x19
0000000000320e3c	mov	x1, x21
0000000000320e40	blr	x8
0000000000320e44	ldr	w8, [x0, #0x1c]
0000000000320e48	str	w8, [sp, #0xc]
0000000000320e4c	str	x24, [sp, #0x18]
0000000000320e50	add	x1, sp, #0xc
0000000000320e54	add	x3, sp, #0x18
0000000000320e58	add	x4, sp, #0x10
0000000000320e5c	mov	x0, x22
0000000000320e60	mov	x2, x23
0000000000320e64	bl	__ZNSt3__16__treeINS_12__value_typeIi5ccSetEENS_19__map_value_compareIiS3_NS_4lessIiEELb1EEENS_9allocatorIS3_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJOiEEENSF_IJEEEEEENS_4pairINS_15__tree_iteratorIS3_PNS_11__tree_nodeIS3_PvEElEEbEERKT_DpOT0_
0000000000320e68	add	x0, x0, #0x28
0000000000320e6c	mov	x1, x21
0000000000320e70	mov	w2, #0x1
0000000000320e74	bl	__ZN5ccSet6SetMemEib
0000000000320e78	mov	x0, x20
0000000000320e7c	mov	x1, x21
0000000000320e80	bl	__ZNK5ccSet7NextMemEi
0000000000320e84	mov	x21, x0
0000000000320e88	cmn	w0, #0x1
0000000000320e8c	b.ne	0x320e10
0000000000320e90	ldp	x29, x30, [sp, #0x50]
0000000000320e94	ldp	x20, x19, [sp, #0x40]
0000000000320e98	ldp	x22, x21, [sp, #0x30]
0000000000320e9c	ldp	x24, x23, [sp, #0x20]
0000000000320ea0	add	sp, sp, #0x60
0000000000320ea4	ret
```

### `SNParentHydride::GetAllPrincipalAtoms() const`

- **符号原名**：`__ZNK15SNParentHydride20GetAllPrincipalAtomsEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：56 行

```asm
000000000031b1b8	sub	sp, sp, #0x90
000000000031b1bc	stp	x22, x21, [sp, #0x60]
000000000031b1c0	stp	x20, x19, [sp, #0x70]
000000000031b1c4	stp	x29, x30, [sp, #0x80]
000000000031b1c8	add	x29, sp, #0x80
000000000031b1cc	mov	x20, x0
000000000031b1d0	mov	x19, x8
000000000031b1d4	ldr	x0, [x0, #0x518]
000000000031b1d8	ldr	x8, [x0]
000000000031b1dc	ldr	x8, [x8, #0x130]
000000000031b1e0	blr	x8
000000000031b1e4	mov	x1, x0
000000000031b1e8	mov	x0, x19
000000000031b1ec	bl	__ZN5ccSetC1Ei
000000000031b1f0	ldr	x0, [x20, #0x528]
000000000031b1f4	cbz	x0, 0x31b214
000000000031b1f8	add	x8, sp, #0x8
000000000031b1fc	bl	__ZNK17SNFunctionalGroup14GetMemberAtomsEv
000000000031b200	add	x1, sp, #0x8
000000000031b204	mov	x0, x19
000000000031b208	bl	__ZN5ccSetaSERKS_
000000000031b20c	add	x0, sp, #0x8
000000000031b210	bl	__ZN5ccSetD1Ev
000000000031b214	ldr	x21, [x20, #0x550]
000000000031b218	ldr	x8, [x20, #0x558]
000000000031b21c	cmp	x21, x8
000000000031b220	b.eq	0x31b258
000000000031b224	ldr	x9, [x21]
000000000031b228	ldr	x0, [x9, #0x528]
000000000031b22c	cbz	x0, 0x31b250
000000000031b230	add	x8, sp, #0x8
000000000031b234	bl	__ZNK17SNFunctionalGroup14GetMemberAtomsEv
000000000031b238	add	x1, sp, #0x8
000000000031b23c	mov	x0, x19
000000000031b240	bl	__ZN5ccSetpLERKS_
000000000031b244	add	x0, sp, #0x8
000000000031b248	bl	__ZN5ccSetD1Ev
000000000031b24c	ldr	x8, [x20, #0x558]
000000000031b250	add	x21, x21, #0x8
000000000031b254	b	0x31b21c
000000000031b258	ldp	x29, x30, [sp, #0x80]
000000000031b25c	ldp	x20, x19, [sp, #0x70]
000000000031b260	ldp	x22, x21, [sp, #0x60]
000000000031b264	add	sp, sp, #0x90
000000000031b268	ret
000000000031b26c	b	0x31b274
000000000031b270	b	0x31b284
000000000031b274	mov	x20, x0
000000000031b278	add	x0, sp, #0x8
000000000031b27c	bl	__ZN5ccSetD1Ev
000000000031b280	b	0x31b288
000000000031b284	mov	x20, x0
000000000031b288	mov	x0, x19
000000000031b28c	bl	__ZN5ccSetD1Ev
000000000031b290	mov	x0, x20
000000000031b294	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `SNParentHydride::CleanupSubstituents() const`

- **符号原名**：`__ZNK15SNParentHydride19CleanupSubstituentsEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：53 行

```asm
0000000000315d84	stp	x24, x23, [sp, #-0x40]!
0000000000315d88	stp	x22, x21, [sp, #0x10]
0000000000315d8c	stp	x20, x19, [sp, #0x20]
0000000000315d90	stp	x29, x30, [sp, #0x30]
0000000000315d94	add	x29, sp, #0x30
0000000000315d98	ldrb	w8, [x0, #0x531]
0000000000315d9c	cbz	w8, 0x315e44
0000000000315da0	mov	x19, x0
0000000000315da4	add	x20, x0, #0x538
0000000000315da8	ldr	x22, [x0, #0x538]
0000000000315dac	add	x21, x0, #0x540
0000000000315db0	cmp	x22, x21
0000000000315db4	b.eq	0x315e28
0000000000315db8	ldp	x23, x8, [x22, #0x28]
0000000000315dbc	cmp	x23, x8
0000000000315dc0	b.eq	0x315dec
0000000000315dc4	ldr	x0, [x23]
0000000000315dc8	cbz	x0, 0x315ddc
0000000000315dcc	ldr	x8, [x0]
0000000000315dd0	ldr	x8, [x8, #0x8]
0000000000315dd4	blr	x8
0000000000315dd8	ldr	x8, [x22, #0x30]
0000000000315ddc	add	x23, x23, #0x8
0000000000315de0	cmp	x23, x8
0000000000315de4	b.ne	0x315dc4
0000000000315de8	ldr	x23, [x22, #0x28]
0000000000315dec	str	x23, [x22, #0x30]
0000000000315df0	ldr	x9, [x22, #0x8]
0000000000315df4	cbz	x9, 0x315e08
0000000000315df8	mov	x8, x9
0000000000315dfc	ldr	x9, [x9]
0000000000315e00	cbnz	x9, 0x315df8
0000000000315e04	b	0x315e1c
0000000000315e08	ldr	x8, [x22, #0x10]
0000000000315e0c	ldr	x9, [x8]
0000000000315e10	cmp	x9, x22
0000000000315e14	mov	x22, x8
0000000000315e18	b.ne	0x315e08
0000000000315e1c	mov	x22, x8
0000000000315e20	cmp	x8, x21
0000000000315e24	b.ne	0x315db8
0000000000315e28	ldr	x1, [x19, #0x540]
0000000000315e2c	mov	x0, x20
0000000000315e30	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_6vectorIP24SNNamedObjectSubstituentNS_9allocatorIS4_EEEEEENS_19__map_value_compareIiS8_NS_4lessIiEELb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
0000000000315e34	str	x21, [x19, #0x538]
0000000000315e38	movi.2d	v0, #0000000000000000
0000000000315e3c	str	q0, [x19, #0x540]
0000000000315e40	strb	wzr, [x19, #0x531]
0000000000315e44	ldp	x29, x30, [sp, #0x30]
0000000000315e48	ldp	x20, x19, [sp, #0x20]
0000000000315e4c	ldp	x22, x21, [sp, #0x10]
0000000000315e50	ldp	x24, x23, [sp], #0x40
0000000000315e54	ret
```

### `SNParentHydride::GetStereochemicalInfo() const`

- **符号原名**：`__ZNK15SNParentHydride21GetStereochemicalInfoEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：50 行

```asm
0000000000320ea8	stp	x24, x23, [sp, #-0x40]!
0000000000320eac	stp	x22, x21, [sp, #0x10]
0000000000320eb0	stp	x20, x19, [sp, #0x20]
0000000000320eb4	stp	x29, x30, [sp, #0x30]
0000000000320eb8	add	x29, sp, #0x30
0000000000320ebc	ldr	x8, [x0, #0x520]
0000000000320ec0	cbz	x8, 0x320f5c
0000000000320ec4	mov	x19, x0
0000000000320ec8	ldrb	w8, [x0, #0x1d1]
0000000000320ecc	cbnz	w8, 0x320f5c
0000000000320ed0	mov	w8, #0x1
0000000000320ed4	strb	w8, [x19, #0x1d0]
0000000000320ed8	add	x20, x19, #0x2a0
0000000000320edc	add	x21, x19, #0x2a8
0000000000320ee0	ldr	x1, [x19, #0x2a8]
0000000000320ee4	mov	x0, x20
0000000000320ee8	bl	__ZNSt3__16__treeINS_12__value_typeIi13ccCIPBondTypeEENS_19__map_value_compareIiS3_NS_4lessIiEELb1EEENS_9allocatorIS3_EEE7destroyEPNS_11__tree_nodeIS3_PvEE
0000000000320eec	str	x21, [x19, #0x2a0]
0000000000320ef0	str	xzr, [x19, #0x2b0]
0000000000320ef4	str	xzr, [x19, #0x2a8]
0000000000320ef8	add	x21, x19, #0x288
0000000000320efc	add	x22, x19, #0x290
0000000000320f00	ldr	x1, [x19, #0x290]
0000000000320f04	mov	x0, x21
0000000000320f08	bl	__ZNSt3__16__treeINS_12__value_typeIi13ccCIPAtomTypeEENS_19__map_value_compareIiS3_NS_4lessIiEELb1EEENS_9allocatorIS3_EEE7destroyEPNS_11__tree_nodeIS3_PvEE
0000000000320f0c	str	x22, [x19, #0x288]
0000000000320f10	str	xzr, [x19, #0x298]
0000000000320f14	add	x22, x19, #0x230
0000000000320f18	str	xzr, [x19, #0x290]
0000000000320f1c	mov	x0, x22
0000000000320f20	bl	__ZN5ccSet5clearEv
0000000000320f24	add	x23, x19, #0x1d8
0000000000320f28	mov	x0, x23
0000000000320f2c	bl	__ZN5ccSet5clearEv
0000000000320f30	ldr	x0, [x19, #0x520]
0000000000320f34	mov	x1, x21
0000000000320f38	mov	x2, x20
0000000000320f3c	mov	x3, x23
0000000000320f40	mov	x4, x22
0000000000320f44	bl	__ZNK13SNNamedObject21GetStereoChemicalInfoERNSt3__13mapIi13ccCIPAtomTypeNS0_4lessIiEENS0_9allocatorINS0_4pairIKiS2_EEEEEERNS1_Ii13ccCIPBondTypeS4_NS5_INS6_IS7_SC_EEEEEER5ccSetSI_
0000000000320f48	ldr	x8, [x19, #0x298]
0000000000320f4c	cbnz	x8, 0x320f5c
0000000000320f50	ldr	x8, [x19, #0x2b0]
0000000000320f54	cbnz	x8, 0x320f5c
0000000000320f58	strb	wzr, [x19, #0x1d0]
0000000000320f5c	ldp	x29, x30, [sp, #0x30]
0000000000320f60	ldp	x20, x19, [sp, #0x20]
0000000000320f64	ldp	x22, x21, [sp, #0x10]
0000000000320f68	ldp	x24, x23, [sp], #0x40
0000000000320f6c	ret
```

### `SNParentHydride::RemoveUnwantedNumberingChoices(std::__1::map<std::__1::list<SNLocant, std::__1::allocator<SNLocant>>, std::__1::vector<std::__1::vector<int, std::__1::allocator<int>>, std::__1::allocator<std::__1::vector<int, std::__1::allocator<int>>>>, std::__1::less<std::__1::list<SNLocant, std::__1::allocator<SNLocant>>>, std::__1::allocator<std::__1::pair<std::__1::list<SNLocant, std::__1::allocator<SNLocant>> const, std::__1::vector<std::__1::vector<int, std::__1::allocator<int>>, std::__1::allocator<std::__1::vector<int, std::__1::allocator<int>>>>>>> const&) const`

- **符号原名**：`__ZNK15SNParentHydride30RemoveUnwantedNumberingChoicesERKNSt3__13mapINS0_4listI8SNLocantNS0_9allocatorIS3_EEEENS0_6vectorINS7_IiNS4_IiEEEENS4_IS9_EEEENS0_4lessIS6_EENS4_INS0_4pairIKS6_SB_EEEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：49 行

```asm
000000000031b298	sub	sp, sp, #0x50
000000000031b29c	stp	x24, x23, [sp, #0x10]
000000000031b2a0	stp	x22, x21, [sp, #0x20]
000000000031b2a4	stp	x20, x19, [sp, #0x30]
000000000031b2a8	stp	x29, x30, [sp, #0x40]
000000000031b2ac	add	x29, sp, #0x40
000000000031b2b0	ldr	x8, [x1, #0x10]
000000000031b2b4	cbz	x8, 0x31b344
000000000031b2b8	mov	x20, x0
000000000031b2bc	mov	x22, x0
000000000031b2c0	ldr	x21, [x22, #0x28]!
000000000031b2c4	sub	x23, x22, #0x8
000000000031b2c8	cmp	x21, x23
000000000031b2cc	b.eq	0x31b344
000000000031b2d0	mov	x19, x1
000000000031b2d4	ldr	x8, [x19]
000000000031b2d8	ldp	x0, x1, [x8, #0x38]
000000000031b2dc	add	x2, x21, #0x18
000000000031b2e0	add	x3, sp, #0x8
000000000031b2e4	bl	__ZNSt3__111__find_implB8ue170006IPKNS_6vectorIiNS_9allocatorIiEEEES6_S4_NS_10__identityEEET_S8_T0_RKT1_RT2_
000000000031b2e8	ldr	x8, [x19]
000000000031b2ec	ldr	x8, [x8, #0x40]
000000000031b2f0	cmp	x0, x8
000000000031b2f4	b.eq	0x31b300
000000000031b2f8	add	x8, x21, #0x8
000000000031b2fc	b	0x31b338
000000000031b300	ldp	x9, x8, [x21]
000000000031b304	str	x8, [x9, #0x8]
000000000031b308	ldr	x8, [x21, #0x8]
000000000031b30c	str	x9, [x8]
000000000031b310	ldr	x8, [x20, #0x30]
000000000031b314	sub	x8, x8, #0x1
000000000031b318	str	x8, [x20, #0x30]
000000000031b31c	mov	x0, x21
000000000031b320	ldr	x8, [x0, #0x10]!
000000000031b324	ldr	x8, [x8]
000000000031b328	blr	x8
000000000031b32c	mov	x0, x21
000000000031b330	bl	0x889280 ; symbol stub for: __ZdlPv
000000000031b334	mov	x8, x22
000000000031b338	ldr	x21, [x8]
000000000031b33c	cmp	x21, x23
000000000031b340	b.ne	0x31b2d4
000000000031b344	ldp	x29, x30, [sp, #0x40]
000000000031b348	ldp	x20, x19, [sp, #0x30]
000000000031b34c	ldp	x22, x21, [sp, #0x20]
000000000031b350	ldp	x24, x23, [sp, #0x10]
000000000031b354	add	sp, sp, #0x50
000000000031b358	ret
```

### `SNParentHydride::HasSubstituents() const`

- **符号原名**：`__ZNK15SNParentHydride15HasSubstituentsEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：49 行

```asm
0000000000321794	sub	sp, sp, #0x80
0000000000321798	stp	x20, x19, [sp, #0x60]
000000000032179c	stp	x29, x30, [sp, #0x70]
00000000003217a0	add	x29, sp, #0x70
00000000003217a4	ldrb	w8, [x0, #0x530]
00000000003217a8	cbnz	w8, 0x3217c8
00000000003217ac	mov	x19, x0
00000000003217b0	ldrb	w8, [x0, #0x531]
00000000003217b4	cbnz	w8, 0x3217c0
00000000003217b8	mov	x0, x19
00000000003217bc	bl	__ZNK15SNParentHydride16FindSubstituentsEv
00000000003217c0	ldr	x8, [x19, #0x548]
00000000003217c4	cbz	x8, 0x3217dc
00000000003217c8	mov	w0, #0x1
00000000003217cc	ldp	x29, x30, [sp, #0x70]
00000000003217d0	ldp	x20, x19, [sp, #0x60]
00000000003217d4	add	sp, sp, #0x80
00000000003217d8	ret
00000000003217dc	ldr	x0, [x19, #0x520]
00000000003217e0	cbz	x0, 0x3217cc
00000000003217e4	ldr	x8, [x0]
00000000003217e8	ldr	x8, [x8, #0x10]
00000000003217ec	blr	x8
00000000003217f0	cbz	w0, 0x3217cc
00000000003217f4	add	x8, sp, #0x8
00000000003217f8	mov	x0, x19
00000000003217fc	bl	__ZNK15SNParentHydride20GetAllPrincipalAtomsEv
0000000000321800	ldr	x0, [x19, #0x520]
0000000000321804	ldr	x8, [x0]
0000000000321808	ldr	x8, [x8, #0x220]
000000000032180c	blr	x8
0000000000321810	mov	x1, x0
0000000000321814	add	x0, sp, #0x8
0000000000321818	bl	__ZNK5ccSet10IntersectsERKS_
000000000032181c	mov	x20, x0
0000000000321820	add	x0, sp, #0x8
0000000000321824	bl	__ZN5ccSetD1Ev
0000000000321828	cbz	w20, 0x32183c
000000000032182c	ldr	x0, [x19, #0x528]
0000000000321830	cbz	x0, 0x3217cc
0000000000321834	bl	__ZNK17SNFunctionalGroup15HasSubstituentsEv
0000000000321838	b	0x3217cc
000000000032183c	mov	w0, #0x0
0000000000321840	b	0x3217cc
0000000000321844	mov	x19, x0
0000000000321848	add	x0, sp, #0x8
000000000032184c	bl	__ZN5ccSetD1Ev
0000000000321850	mov	x0, x19
0000000000321854	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `SNParentHydride::GetNumberingOrder() const`

- **符号原名**：`__ZNK15SNParentHydride17GetNumberingOrderEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：47 行

```asm
0000000000317728	stp	x20, x19, [sp, #-0x20]!
000000000031772c	stp	x29, x30, [sp, #0x10]
0000000000317730	add	x29, sp, #0x10
0000000000317734	mov	x19, x0
0000000000317738	ldr	x8, [x0]
000000000031773c	ldr	x8, [x8, #0x1c8]
0000000000317740	blr	x8
0000000000317744	ldr	x8, [x19, #0x30]
0000000000317748	cbz	x8, 0x317758
000000000031774c	ldr	x8, [x19, #0x28]
0000000000317750	add	x0, x8, #0x10
0000000000317754	b	0x317770
0000000000317758	adrp	x8, 1747 ; 0x9ea000
000000000031775c	add	x8, x8, #0x468
0000000000317760	ldaprb	w8, [x8]
0000000000317764	tbz	w8, #0x0, 0x31777c
0000000000317768	adrp	x0, 1747 ; 0x9ea000
000000000031776c	add	x0, x0, #0x2a8
0000000000317770	ldp	x29, x30, [sp, #0x10]
0000000000317774	ldp	x20, x19, [sp], #0x20
0000000000317778	ret
000000000031777c	adrp	x0, 1747 ; 0x9ea000
0000000000317780	add	x0, x0, #0x468
0000000000317784	bl	0x889310 ; symbol stub for: ___cxa_guard_acquire
0000000000317788	cbz	w0, 0x317768
000000000031778c	adrp	x0, 1747 ; 0x9ea000
0000000000317790	add	x0, x0, #0x2a8
0000000000317794	bl	__ZN24SNHydrideNumberingChoiceC2Ev
0000000000317798	adrp	x0, -246 ; 0x221000
000000000031779c	add	x0, x0, #0xc5c
00000000003177a0	adrp	x19, 1747 ; 0x9ea000
00000000003177a4	add	x19, x19, #0x2a8
00000000003177a8	adrp	x2, -791 ; 0x0
00000000003177ac	add	x2, x2, #0x0
00000000003177b0	mov	x1, x19
00000000003177b4	bl	0x8892bc ; symbol stub for: ___cxa_atexit
00000000003177b8	adrp	x0, 1747 ; 0x9ea000
00000000003177bc	add	x0, x0, #0x468
00000000003177c0	bl	0x88931c ; symbol stub for: ___cxa_guard_release
00000000003177c4	mov	x0, x19
00000000003177c8	b	0x317770
00000000003177cc	mov	x19, x0
00000000003177d0	adrp	x0, 1747 ; 0x9ea000
00000000003177d4	add	x0, x0, #0x468
00000000003177d8	bl	0x889304 ; symbol stub for: ___cxa_guard_abort
00000000003177dc	mov	x0, x19
00000000003177e0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `SNParentHydride::GetMultiplicativeEquivalentAtoms(int) const`

- **符号原名**：`__ZNK15SNParentHydride32GetMultiplicativeEquivalentAtomsEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：44 行

```asm
0000000000316f5c	stp	x20, x19, [sp, #-0x20]!
0000000000316f60	stp	x29, x30, [sp, #0x10]
0000000000316f64	add	x29, sp, #0x10
0000000000316f68	mov	x19, x1
0000000000316f6c	add	x20, x0, #0x570
0000000000316f70	ldr	x8, [x0, #0x570]
0000000000316f74	cbz	x8, 0x316fb0
0000000000316f78	mov	x9, x20
0000000000316f7c	mov	x10, x8
0000000000316f80	ldr	w11, [x10, #0x20]
0000000000316f84	add	x12, x10, #0x8
0000000000316f88	cmp	w11, w19
0000000000316f8c	csel	x11, x12, x10, lt
0000000000316f90	csel	x9, x9, x10, lt
0000000000316f94	ldr	x10, [x11]
0000000000316f98	cbnz	x10, 0x316f80
0000000000316f9c	cmp	x9, x20
0000000000316fa0	b.eq	0x316fb0
0000000000316fa4	ldr	w9, [x9, #0x20]
0000000000316fa8	cmp	w9, w19
0000000000316fac	b.le	0x316fc0
0000000000316fb0	adrp	x0, 1550 ; 0x924000
0000000000316fb4	add	x0, x0, #0xb8b ; literal pool for: "This atom is not a member of this chain."
0000000000316fb8	bl	__Z16ThrowSNExceptionPKc
0000000000316fbc	ldr	x8, [x20]
0000000000316fc0	cbz	x8, 0x316ff8
0000000000316fc4	mov	x9, x20
0000000000316fc8	ldr	w10, [x8, #0x20]
0000000000316fcc	add	x11, x8, #0x8
0000000000316fd0	cmp	w10, w19
0000000000316fd4	csel	x10, x11, x8, lt
0000000000316fd8	csel	x9, x9, x8, lt
0000000000316fdc	ldr	x8, [x10]
0000000000316fe0	cbnz	x8, 0x316fc8
0000000000316fe4	cmp	x9, x20
0000000000316fe8	b.eq	0x316ff8
0000000000316fec	ldr	w8, [x9, #0x20]
0000000000316ff0	cmp	w8, w19
0000000000316ff4	b.le	0x316ffc
0000000000316ff8	mov	x9, x20
0000000000316ffc	add	x0, x9, #0x28
0000000000317000	ldp	x29, x30, [sp, #0x10]
0000000000317004	ldp	x20, x19, [sp], #0x20
0000000000317008	ret
```

### `SNParentHydride::GetAllPrincipalAtoms(ccSet&) const`

- **符号原名**：`__ZNK15SNParentHydride20GetAllPrincipalAtomsER5ccSet`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：44 行

```asm
0000000000317448	sub	sp, sp, #0x90
000000000031744c	stp	x22, x21, [sp, #0x60]
0000000000317450	stp	x20, x19, [sp, #0x70]
0000000000317454	stp	x29, x30, [sp, #0x80]
0000000000317458	add	x29, sp, #0x80
000000000031745c	mov	x19, x1
0000000000317460	mov	x20, x0
0000000000317464	ldr	x0, [x0, #0x528]
0000000000317468	cbz	x0, 0x317488
000000000031746c	add	x8, sp, #0x8
0000000000317470	bl	__ZNK17SNFunctionalGroup14GetMemberAtomsEv
0000000000317474	add	x1, sp, #0x8
0000000000317478	mov	x0, x19
000000000031747c	bl	__ZN5ccSetpLERKS_
0000000000317480	add	x0, sp, #0x8
0000000000317484	bl	__ZN5ccSetD1Ev
0000000000317488	ldr	x21, [x20, #0x550]
000000000031748c	ldr	x8, [x20, #0x558]
0000000000317490	cmp	x21, x8
0000000000317494	b.eq	0x3174cc
0000000000317498	ldr	x9, [x21]
000000000031749c	ldr	x0, [x9, #0x528]
00000000003174a0	cbz	x0, 0x3174c4
00000000003174a4	add	x8, sp, #0x8
00000000003174a8	bl	__ZNK17SNFunctionalGroup14GetMemberAtomsEv
00000000003174ac	add	x1, sp, #0x8
00000000003174b0	mov	x0, x19
00000000003174b4	bl	__ZN5ccSetpLERKS_
00000000003174b8	add	x0, sp, #0x8
00000000003174bc	bl	__ZN5ccSetD1Ev
00000000003174c0	ldr	x8, [x20, #0x558]
00000000003174c4	add	x21, x21, #0x8
00000000003174c8	b	0x317490
00000000003174cc	ldp	x29, x30, [sp, #0x80]
00000000003174d0	ldp	x20, x19, [sp, #0x70]
00000000003174d4	ldp	x22, x21, [sp, #0x60]
00000000003174d8	add	sp, sp, #0x90
00000000003174dc	ret
00000000003174e0	b	0x3174e4
00000000003174e4	mov	x19, x0
00000000003174e8	add	x0, sp, #0x8
00000000003174ec	bl	__ZN5ccSetD1Ev
00000000003174f0	mov	x0, x19
00000000003174f4	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `SNParentHydride::SetFixedLocants(SNFixedLocants&) const`

- **符号原名**：`__ZNK15SNParentHydride15SetFixedLocantsER14SNFixedLocants`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：42 行

```asm
00000000003216e8	sub	sp, sp, #0x1f0
00000000003216ec	stp	x22, x21, [sp, #0x1c0]
00000000003216f0	stp	x20, x19, [sp, #0x1d0]
00000000003216f4	stp	x29, x30, [sp, #0x1e0]
00000000003216f8	add	x29, sp, #0x1e0
00000000003216fc	mov	x20, x1
0000000000321700	mov	x19, x0
0000000000321704	ldr	x8, [x0]
0000000000321708	ldr	x8, [x8, #0xc8]
000000000032170c	blr	x8
0000000000321710	cbz	w0, 0x32171c
0000000000321714	mov	w0, #0x3f4
0000000000321718	bl	__Z16ThrowSNExceptioni
000000000032171c	add	x21, x19, #0x20
0000000000321720	mov	x0, x21
0000000000321724	bl	__ZNSt3__110__list_impI24SNHydrideNumberingChoiceNS_9allocatorIS1_EEE5clearEv
0000000000321728	mov	x0, sp
000000000032172c	mov	x1, x20
0000000000321730	bl	__ZN24SNHydrideNumberingChoiceC1ER14SNFixedLocants
0000000000321734	mov	x1, sp
0000000000321738	mov	x0, x21
000000000032173c	bl	__ZNSt3__14listI24SNHydrideNumberingChoiceNS_9allocatorIS1_EEE9push_backEOS1_
0000000000321740	mov	x0, sp
0000000000321744	bl	__ZN24SNHydrideNumberingChoiceD2Ev
0000000000321748	ldr	x0, [x19, #0x28]
000000000032174c	ldr	x8, [x0, #0x10]!
0000000000321750	ldr	x8, [x8, #0x20]
0000000000321754	mov	x1, x19
0000000000321758	mov	w2, #0x0
000000000032175c	blr	x8
0000000000321760	ldr	x8, [x19, #0x28]
0000000000321764	strb	wzr, [x8, #0x30]
0000000000321768	ldp	x29, x30, [sp, #0x1e0]
000000000032176c	ldp	x20, x19, [sp, #0x1d0]
0000000000321770	ldp	x22, x21, [sp, #0x1c0]
0000000000321774	add	sp, sp, #0x1f0
0000000000321778	ret
000000000032177c	mov	x19, x0
0000000000321780	mov	x0, sp
0000000000321784	bl	__ZN24SNHydrideNumberingChoiceD2Ev
0000000000321788	mov	x0, x19
000000000032178c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

