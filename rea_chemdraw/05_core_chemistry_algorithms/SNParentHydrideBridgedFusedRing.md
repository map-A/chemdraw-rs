# 类反汇编规范：`SNParentHydrideBridgedFusedRing`

- **所属子系统**：`05_core_chemistry_algorithms`
- **二进制来源**：`CoreChemistry`
- **方法总数**：77

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `SNParentHydrideBridgedFusedRing::BFRS_BRIDGE::IsCyclicBridge() const` | 2 | Trivial/Inline |
| `SNParentHydrideBridgedFusedRing::Compare2BridgesForCitation(SNParentHydrideBridgedFusedRing::BFRS_BRIDGE const&, SNParentHydrideBridgedFusedRing::BFRS_BRIDGE const&)` | 622 | Complex |
| `SNParentHydrideBridgedFusedRing::BFRS_BRIDGE::GetName() const` | 59 | Complex |
| `SNParentHydrideBridgedFusedRing::SNParentHydrideBridgedFusedRing(SNNamedObject const*, ccSet const&, molecularBaseType)` | 61 | Complex |
| `SNParentHydrideBridgedFusedRing::SNParentHydrideBridgedFusedRing(SNNamedObject const*, ccSet const&, molecularBaseType)` | 1 | Trivial/Inline |
| `SNParentHydrideBridgedFusedRing::~SNParentHydrideBridgedFusedRing()` | 140 | Complex |
| `SNParentHydrideBridgedFusedRing::~SNParentHydrideBridgedFusedRing()` | 1 | Trivial/Inline |
| `SNParentHydrideBridgedFusedRing::~SNParentHydrideBridgedFusedRing()` | 5 | Medium |
| `SNParentHydrideBridgedFusedRing::RemoveDeprecatedNumChoices() const` | 164 | Complex |
| `SNParentHydrideBridgedFusedRing::GetChainBridgeAtoms() const` | 63 | Complex |
| `SNParentHydrideBridgedFusedRing::GetBaseFRS() const` | 16 | Medium |
| `SNParentHydrideBridgedFusedRing::GetBridgeAtoms() const` | 38 | Complex |
| `SNParentHydrideBridgedFusedRing::GetBridgeheadAtoms() const` | 38 | Complex |
| `SNParentHydrideBridgedFusedRing::GetInteriorAtoms() const` | 97 | Complex |
| `SNParentHydrideBridgedFusedRing::GetFusionAtoms() const` | 97 | Complex |
| `SNParentHydrideBridgedFusedRing::GetChainBridgeAtoms(SNHydrideNumberingChoice const*) const` | 210 | Complex |
| `SNParentHydrideBridgedFusedRing::GetBridgeheadAtoms(SNHydrideNumberingChoice const*) const` | 194 | Complex |
| `SNParentHydrideBridgedFusedRing::GetFusionAtoms(SNHydrideNumberingChoice const*) const` | 202 | Complex |
| `SNParentHydrideBridgedFusedRing::GetInteriorAtoms(SNHydrideNumberingChoice const*) const` | 202 | Complex |
| `SNParentHydrideBridgedFusedRing::GetBaseRingSet(SNHydrideNumberingChoice const*) const` | 70 | Complex |
| `SNParentHydrideBridgedFusedRing::GetPossibleChains() const` | 4167 | Complex |
| `SNParentHydrideBridgedFusedRing::UseIndicatedHydrogen() const` | 9 | Medium |
| `SNParentHydrideBridgedFusedRing::UseSkeletalReplacement() const` | 35 | Complex |
| `SNParentHydrideBridgedFusedRing::IsBridgeBivalent(ccSet const&) const` | 41 | Complex |
| `SNParentHydrideBridgedFusedRing::GetAtomGroups(ccSet const&, ccSet const&, std::__1::vector<ccSet, std::__1::allocator<ccSet>>&) const` | 2 | Trivial/Inline |
| `SNParentHydrideBridgedFusedRing::BEST_DEPENDENT::operator()(SNParentHydrideBridgedFusedRing::BFRS_BRIDGE const&, SNParentHydrideBridgedFusedRing::BFRS_BRIDGE const&) const` | 9 | Medium |
| `SNParentHydrideBridgedFusedRing::Compare2BridgeCombis(SNParentHydrideBridgedFusedRing::BFRS_BRIDGE const&, SNParentHydrideBridgedFusedRing::BFRS_BRIDGE const&)` | 310 | Complex |
| `SNParentHydrideBridgedFusedRing::BEST_ATT_LOCANTS::operator()(SNParentHydrideBridgedFusedRing::FRS_AND_BRIDGES const&, SNParentHydrideBridgedFusedRing::FRS_AND_BRIDGES const&) const` | 11 | Medium |
| `SNParentHydrideBridgedFusedRing::CompareAttLocants(SNParentHydrideBridgedFusedRing::FRS_AND_BRIDGES const&, SNParentHydrideBridgedFusedRing::FRS_AND_BRIDGES const&)` | 13 | Medium |
| `SNParentHydrideBridgedFusedRing::BEST_ATT_LOCANTS3::operator()(SNParentHydrideBridgedFusedRing::BFRS_BRIDGE const&, SNParentHydrideBridgedFusedRing::BFRS_BRIDGE const&) const` | 9 | Medium |
| `SNParentHydrideBridgedFusedRing::CompareAttLocants3(SNParentHydrideBridgedFusedRing::BFRS_BRIDGE const&, SNParentHydrideBridgedFusedRing::BFRS_BRIDGE const&)` | 73 | Complex |
| `SNParentHydrideBridgedFusedRing::GREATER_ATT_LOCANTS::operator()(SNParentHydrideBridgedFusedRing::BFRS_BRIDGE const&, SNParentHydrideBridgedFusedRing::BFRS_BRIDGE const&) const` | 9 | Medium |
| `SNParentHydrideBridgedFusedRing::CompareAttLocants2(SNParentHydrideBridgedFusedRing::BFRS_BRIDGE const&, SNParentHydrideBridgedFusedRing::BFRS_BRIDGE const&)` | 50 | Complex |
| `SNParentHydrideBridgedFusedRing::COMPOSITE_MEMBERS_CHAIN::operator()(SNParentHydrideBridgedFusedRing::BFRS_BRIDGE const&, SNParentHydrideBridgedFusedRing::BFRS_BRIDGE const&) const` | 5 | Medium |
| `SNParentHydrideBridgedFusedRing::CompareAllBridges(SNParentHydrideBridgedFusedRing::FRS_AND_BRIDGES const&, SNParentHydrideBridgedFusedRing::FRS_AND_BRIDGES const&)` | 184 | Complex |
| `SNParentHydrideBridgedFusedRing::FRS_AND_BRIDGES::operator<(SNParentHydrideBridgedFusedRing::FRS_AND_BRIDGES const&) const` | 7 | Medium |
| `SNParentHydrideBridgedFusedRing::FRS_AND_BRIDGES::operator==(SNParentHydrideBridgedFusedRing::FRS_AND_BRIDGES const&) const` | 7 | Medium |
| `SNParentHydrideBridgedFusedRing::DissectChainByFragments(SNParentHydrideBridgedFusedRing::BFRS_BRIDGE&, ccSet const&, bool) const` | 518 | Complex |
| `SNParentHydrideBridgedFusedRing::AnalyzeBridge(SNParentHydrideBridgedFusedRing::BFRS_BRIDGE&, bool) const` | 118 | Complex |
| `SNParentHydrideBridgedFusedRing::ParseBranches(ccSet const&, SNParentHydrideBridgedFusedRing::BFRS_BRIDGE&, std::__1::vector<SNParentHydrideBridgedFusedRing::BFRS_BRIDGE, std::__1::allocator<SNParentHydrideBridgedFusedRing::BFRS_BRIDGE>>&, int, bool) const` | 496 | Complex |
| `SNParentHydrideBridgedFusedRing::ReleaseMemoryAndThrowException(std::__1::vector<COMPONENT_CANDIDATE*, std::__1::allocator<COMPONENT_CANDIDATE*>>&, int)` | 35 | Complex |
| `SNParentHydrideBridgedFusedRing::UpdateChainData()` | 3989 | Complex |
| `SNParentHydrideBridgedFusedRing::FRS_AND_BRIDGES::~FRS_AND_BRIDGES()` | 32 | Medium |
| `SNParentHydrideBridgedFusedRing::MakeCorrectBridgeName(SNParentHydrideBridgedFusedRing::BFRS_BRIDGE const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, bool, bool, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&, bool&) const` | 766 | Complex |
| `SNParentHydrideBridgedFusedRing::GetName(bool&, bool&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&)` | 997 | Complex |
| `SNParentHydrideBridgedFusedRing::Initialize()` | 11 | Medium |
| `SNParentHydrideBridgedFusedRing::IsTypeDetectedRight()` | 2 | Trivial/Inline |
| `SNParentHydrideBridgedFusedRing::BFRS_BRIDGE::BFRS_BRIDGE()` | 114 | Complex |
| `SNParentHydrideBridgedFusedRing::BFRS_BRIDGE::~BFRS_BRIDGE()` | 67 | Complex |
| `SNParentHydrideBridgedFusedRing::FRS_AND_BRIDGES::FRS_AND_BRIDGES()` | 58 | Complex |
| `SNParentHydrideBridgedFusedRing::BFRS_BRIDGE* std::__1::__partition_with_equals_on_left[abi:ue170006]<std::__1::_ClassicAlgPolicy, SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*, SNParentHydrideBridgedFusedRing::GREATER_ATT_LOCANTS&>(SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*, SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*, SNParentHydrideBridgedFusedRing::GREATER_ATT_LOCANTS&)` | 91 | Complex |
| `SNParentHydrideBridgedFusedRing::BFRS_BRIDGE::operator=(SNParentHydrideBridgedFusedRing::BFRS_BRIDGE&&)` | 122 | Complex |
| `SNParentHydrideBridgedFusedRing::BFRS_BRIDGE::BFRS_BRIDGE(SNParentHydrideBridgedFusedRing::BFRS_BRIDGE&&)` | 227 | Complex |
| `SNParentHydrideBridgedFusedRing::BFRS_BRIDGE* std::__1::__partial_sort_impl[abi:ue170006]<std::__1::_ClassicAlgPolicy, SNParentHydrideBridgedFusedRing::GREATER_ATT_LOCANTS&, SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*, SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*>(SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*, SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*, SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*, SNParentHydrideBridgedFusedRing::GREATER_ATT_LOCANTS&)` | 72 | Complex |
| `SNParentHydrideBridgedFusedRing::BFRS_BRIDGE* std::__1::__floyd_sift_down[abi:ue170006]<std::__1::_ClassicAlgPolicy, SNParentHydrideBridgedFusedRing::GREATER_ATT_LOCANTS&, SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*>(SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*, SNParentHydrideBridgedFusedRing::GREATER_ATT_LOCANTS&, std::__1::iterator_traits<SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*>::difference_type)` | 44 | Complex |
| `SNParentHydrideBridgedFusedRing::FRS_AND_BRIDGES* std::__1::__partition_with_equals_on_left[abi:ue170006]<std::__1::_ClassicAlgPolicy, SNParentHydrideBridgedFusedRing::FRS_AND_BRIDGES*, SNParentHydrideBridgedFusedRing::BEST_ATT_LOCANTS&>(SNParentHydrideBridgedFusedRing::FRS_AND_BRIDGES*, SNParentHydrideBridgedFusedRing::FRS_AND_BRIDGES*, SNParentHydrideBridgedFusedRing::BEST_ATT_LOCANTS&)` | 258 | Complex |
| `SNParentHydrideBridgedFusedRing::FRS_AND_BRIDGES::FRS_AND_BRIDGES(SNParentHydrideBridgedFusedRing::FRS_AND_BRIDGES&&)` | 103 | Complex |
| `SNParentHydrideBridgedFusedRing::FRS_AND_BRIDGES* std::__1::__partial_sort_impl[abi:ue170006]<std::__1::_ClassicAlgPolicy, SNParentHydrideBridgedFusedRing::BEST_ATT_LOCANTS&, SNParentHydrideBridgedFusedRing::FRS_AND_BRIDGES*, SNParentHydrideBridgedFusedRing::FRS_AND_BRIDGES*>(SNParentHydrideBridgedFusedRing::FRS_AND_BRIDGES*, SNParentHydrideBridgedFusedRing::FRS_AND_BRIDGES*, SNParentHydrideBridgedFusedRing::FRS_AND_BRIDGES*, SNParentHydrideBridgedFusedRing::BEST_ATT_LOCANTS&)` | 85 | Complex |
| `SNParentHydrideBridgedFusedRing::FRS_AND_BRIDGES* std::__1::__floyd_sift_down[abi:ue170006]<std::__1::_ClassicAlgPolicy, SNParentHydrideBridgedFusedRing::BEST_ATT_LOCANTS&, SNParentHydrideBridgedFusedRing::FRS_AND_BRIDGES*>(SNParentHydrideBridgedFusedRing::FRS_AND_BRIDGES*, SNParentHydrideBridgedFusedRing::BEST_ATT_LOCANTS&, std::__1::iterator_traits<SNParentHydrideBridgedFusedRing::FRS_AND_BRIDGES*>::difference_type)` | 89 | Complex |
| `SNParentHydrideBridgedFusedRing::FRS_AND_BRIDGES* std::__1::__uninitialized_allocator_copy_impl[abi:ue170006]<std::__1::allocator<SNParentHydrideBridgedFusedRing::FRS_AND_BRIDGES>, SNParentHydrideBridgedFusedRing::FRS_AND_BRIDGES*, SNParentHydrideBridgedFusedRing::FRS_AND_BRIDGES*, SNParentHydrideBridgedFusedRing::FRS_AND_BRIDGES*>(std::__1::allocator<SNParentHydrideBridgedFusedRing::FRS_AND_BRIDGES>&, SNParentHydrideBridgedFusedRing::FRS_AND_BRIDGES*, SNParentHydrideBridgedFusedRing::FRS_AND_BRIDGES*, SNParentHydrideBridgedFusedRing::FRS_AND_BRIDGES*)` | 40 | Complex |
| `SNParentHydrideBridgedFusedRing::FRS_AND_BRIDGES::FRS_AND_BRIDGES(SNParentHydrideBridgedFusedRing::FRS_AND_BRIDGES const&)` | 101 | Complex |
| `SNParentHydrideBridgedFusedRing::BFRS_BRIDGE* std::__1::__uninitialized_allocator_copy_impl[abi:ue170006]<std::__1::allocator<SNParentHydrideBridgedFusedRing::BFRS_BRIDGE>, SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*, SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*, SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*>(std::__1::allocator<SNParentHydrideBridgedFusedRing::BFRS_BRIDGE>&, SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*, SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*, SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*)` | 32 | Medium |
| `SNParentHydrideBridgedFusedRing::BFRS_BRIDGE::BFRS_BRIDGE(SNParentHydrideBridgedFusedRing::BFRS_BRIDGE const&)` | 255 | Complex |
| `SNParentHydrideBridgedFusedRing::BFRS_BRIDGE* std::__1::__partition_with_equals_on_left[abi:ue170006]<std::__1::_ClassicAlgPolicy, SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*, SNParentHydrideBridgedFusedRing::BEST_ATT_LOCANTS3&>(SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*, SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*, SNParentHydrideBridgedFusedRing::BEST_ATT_LOCANTS3&)` | 91 | Complex |
| `SNParentHydrideBridgedFusedRing::BFRS_BRIDGE* std::__1::__partial_sort_impl[abi:ue170006]<std::__1::_ClassicAlgPolicy, SNParentHydrideBridgedFusedRing::BEST_ATT_LOCANTS3&, SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*, SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*>(SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*, SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*, SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*, SNParentHydrideBridgedFusedRing::BEST_ATT_LOCANTS3&)` | 72 | Complex |
| `SNParentHydrideBridgedFusedRing::BFRS_BRIDGE* std::__1::__floyd_sift_down[abi:ue170006]<std::__1::_ClassicAlgPolicy, SNParentHydrideBridgedFusedRing::BEST_ATT_LOCANTS3&, SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*>(SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*, SNParentHydrideBridgedFusedRing::BEST_ATT_LOCANTS3&, std::__1::iterator_traits<SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*>::difference_type)` | 44 | Complex |
| `SNParentHydrideBridgedFusedRing::FRS_AND_BRIDGES::operator=(SNParentHydrideBridgedFusedRing::FRS_AND_BRIDGES const&)` | 67 | Complex |
| `SNParentHydrideBridgedFusedRing::BFRS_BRIDGE::operator=(SNParentHydrideBridgedFusedRing::BFRS_BRIDGE const&)` | 116 | Complex |
| `SNParentHydrideBridgedFusedRing::BFRS_BRIDGE* std::__1::__partition_with_equals_on_left[abi:ue170006]<std::__1::_ClassicAlgPolicy, SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*, SNParentHydrideBridgedFusedRing::BEST_DEPENDENT&>(SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*, SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*, SNParentHydrideBridgedFusedRing::BEST_DEPENDENT&)` | 91 | Complex |
| `SNParentHydrideBridgedFusedRing::BFRS_BRIDGE* std::__1::__partial_sort_impl[abi:ue170006]<std::__1::_ClassicAlgPolicy, SNParentHydrideBridgedFusedRing::BEST_DEPENDENT&, SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*, SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*>(SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*, SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*, SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*, SNParentHydrideBridgedFusedRing::BEST_DEPENDENT&)` | 72 | Complex |
| `SNParentHydrideBridgedFusedRing::BFRS_BRIDGE* std::__1::__floyd_sift_down[abi:ue170006]<std::__1::_ClassicAlgPolicy, SNParentHydrideBridgedFusedRing::BEST_DEPENDENT&, SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*>(SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*, SNParentHydrideBridgedFusedRing::BEST_DEPENDENT&, std::__1::iterator_traits<SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*>::difference_type)` | 44 | Complex |
| `SNParentHydrideBridgedFusedRing::FRS_AND_BRIDGES* std::__1::__partition_with_equals_on_left[abi:ue170006]<std::__1::_ClassicAlgPolicy, SNParentHydrideBridgedFusedRing::FRS_AND_BRIDGES*, std::__1::__less<void, void>&>(SNParentHydrideBridgedFusedRing::FRS_AND_BRIDGES*, SNParentHydrideBridgedFusedRing::FRS_AND_BRIDGES*, std::__1::__less<void, void>&)` | 248 | Complex |
| `SNParentHydrideBridgedFusedRing::FRS_AND_BRIDGES* std::__1::__partial_sort_impl[abi:ue170006]<std::__1::_ClassicAlgPolicy, std::__1::__less<void, void>&, SNParentHydrideBridgedFusedRing::FRS_AND_BRIDGES*, SNParentHydrideBridgedFusedRing::FRS_AND_BRIDGES*>(SNParentHydrideBridgedFusedRing::FRS_AND_BRIDGES*, SNParentHydrideBridgedFusedRing::FRS_AND_BRIDGES*, SNParentHydrideBridgedFusedRing::FRS_AND_BRIDGES*, std::__1::__less<void, void>&)` | 82 | Complex |
| `SNParentHydrideBridgedFusedRing::FRS_AND_BRIDGES* std::__1::__floyd_sift_down[abi:ue170006]<std::__1::_ClassicAlgPolicy, std::__1::__less<void, void>&, SNParentHydrideBridgedFusedRing::FRS_AND_BRIDGES*>(SNParentHydrideBridgedFusedRing::FRS_AND_BRIDGES*, std::__1::__less<void, void>&, std::__1::iterator_traits<SNParentHydrideBridgedFusedRing::FRS_AND_BRIDGES*>::difference_type)` | 84 | Complex |
| `SNParentHydrideBridgedFusedRing::BFRS_BRIDGE* std::__1::__partition_with_equals_on_left[abi:ue170006]<std::__1::_ClassicAlgPolicy, SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*, SNParentHydrideBridgedFusedRing::COMPOSITE_MEMBERS_CHAIN&>(SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*, SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*, SNParentHydrideBridgedFusedRing::COMPOSITE_MEMBERS_CHAIN&)` | 85 | Complex |
| `SNParentHydrideBridgedFusedRing::BFRS_BRIDGE* std::__1::__partial_sort_impl[abi:ue170006]<std::__1::_ClassicAlgPolicy, SNParentHydrideBridgedFusedRing::COMPOSITE_MEMBERS_CHAIN&, SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*, SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*>(SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*, SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*, SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*, SNParentHydrideBridgedFusedRing::COMPOSITE_MEMBERS_CHAIN&)` | 74 | Complex |
| `SNParentHydrideBridgedFusedRing::BFRS_BRIDGE* std::__1::__floyd_sift_down[abi:ue170006]<std::__1::_ClassicAlgPolicy, SNParentHydrideBridgedFusedRing::COMPOSITE_MEMBERS_CHAIN&, SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*>(SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*, SNParentHydrideBridgedFusedRing::COMPOSITE_MEMBERS_CHAIN&, std::__1::iterator_traits<SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*>::difference_type)` | 40 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `SNParentHydrideBridgedFusedRing::GetPossibleChains() const`

- **符号原名**：`__ZNK31SNParentHydrideBridgedFusedRing17GetPossibleChainsEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：4167 行

```asm
00000000005c3270	stp	x28, x27, [sp, #-0x60]!
00000000005c3274	stp	x26, x25, [sp, #0x10]
00000000005c3278	stp	x24, x23, [sp, #0x20]
00000000005c327c	stp	x22, x21, [sp, #0x30]
00000000005c3280	stp	x20, x19, [sp, #0x40]
00000000005c3284	stp	x29, x30, [sp, #0x50]
00000000005c3288	add	x29, sp, #0x50
00000000005c328c	sub	sp, sp, #0xb10
00000000005c3290	mov	x23, x0
00000000005c3294	ldr	x0, [x0, #0x520]
00000000005c3298	str	x23, [sp, #0x60]
00000000005c329c	cbz	x0, 0x5c33f8
00000000005c32a0	ldr	x8, [x0]
00000000005c32a4	ldr	x8, [x8, #0xc8]
00000000005c32a8	blr	x8
00000000005c32ac	cbz	w0, 0x5c33f8
00000000005c32b0	ldr	x0, [x23, #0x520]
00000000005c32b4	ldr	x8, [x0]
00000000005c32b8	ldr	x8, [x8, #0x10]
00000000005c32bc	blr	x8
00000000005c32c0	tbnz	w0, #0x0, 0x5c33f8
00000000005c32c4	ldr	x0, [x23, #0x520]
00000000005c32c8	ldr	x8, [x0]
00000000005c32cc	ldr	x8, [x8, #0xa8]
00000000005c32d0	blr	x8
00000000005c32d4	ldr	x8, [x0, #0xc60]
00000000005c32d8	cbz	x8, 0x5c33f8
00000000005c32dc	ldr	x8, [x0, #0xc50]
00000000005c32e0	ldr	x8, [x8, #0x10]
00000000005c32e4	cbz	x8, 0x5c33f8
00000000005c32e8	ldr	x0, [x23, #0x520]
00000000005c32ec	ldr	x8, [x0]
00000000005c32f0	ldr	x8, [x8, #0xa8]
00000000005c32f4	blr	x8
00000000005c32f8	ldr	x8, [x0, #0xc50]
00000000005c32fc	ldr	x8, [x8, #0x10]
00000000005c3300	ldr	w8, [x8, #0x1c8]
00000000005c3304	cmp	w8, #0x69
00000000005c3308	b.ne	0x5c33f8
00000000005c330c	str	xzr, [sp, #0x5c8]
00000000005c3310	str	xzr, [sp, #0x5c0]
00000000005c3314	add	x19, x23, #0x308
00000000005c3318	str	xzr, [sp, #0x5d0]
00000000005c331c	mov	x0, x19
00000000005c3320	mov	w1, #-0x1
00000000005c3324	bl	__ZNK5ccSet7NextMemEi
00000000005c3328	mov	x20, x0
00000000005c332c	add	x8, sp, #0x5c0
00000000005c3330	add	x21, x8, #0x10
00000000005c3334	mov	x22, #0x7ffffffffffffffc
00000000005c3338	mov	x23, #0x3fffffffffffffff
00000000005c333c	cmn	w20, #0x1
00000000005c3340	b.eq	0x5c6a14
00000000005c3344	ldr	x9, [sp, #0x5c8]
00000000005c3348	ldr	x8, [sp, #0x5d0]
00000000005c334c	cmp	x9, x8
00000000005c3350	b.eq	0x5c3360
00000000005c3354	str	w20, [x9], #0x4
00000000005c3358	str	x9, [sp, #0x5c8]
00000000005c335c	b	0x5c33e4
00000000005c3360	ldr	x0, [sp, #0x5c0]
00000000005c3364	sub	x8, x9, x0
00000000005c3368	asr	x24, x8, #2
00000000005c336c	add	x10, x24, #0x1
00000000005c3370	lsr	x11, x10, #62
00000000005c3374	cbnz	x11, 0x5c6a88
00000000005c3378	asr	x11, x8, #1
00000000005c337c	cmp	x11, x10
00000000005c3380	csel	x10, x11, x10, hi
00000000005c3384	cmp	x8, x22
00000000005c3388	csel	x1, x10, x23, lo
00000000005c338c	cbz	x1, 0x5c33a8
00000000005c3390	mov	x0, x21
00000000005c3394	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIiEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
00000000005c3398	mov	x8, x0
00000000005c339c	ldr	x9, [sp, #0x5c8]
00000000005c33a0	ldr	x0, [sp, #0x5c0]
00000000005c33a4	b	0x5c33ac
00000000005c33a8	mov	x8, #0x0
00000000005c33ac	add	x10, x8, x24, lsl #2
00000000005c33b0	mov	x11, x10
00000000005c33b4	str	w20, [x11], #0x4
00000000005c33b8	cmp	x9, x0
00000000005c33bc	b.eq	0x5c33cc
00000000005c33c0	ldr	w12, [x9, #-0x4]!
00000000005c33c4	str	w12, [x10, #-0x4]!
00000000005c33c8	b	0x5c33b8
00000000005c33cc	add	x8, x8, x1, lsl #2
00000000005c33d0	str	x10, [sp, #0x5c0]
00000000005c33d4	str	x11, [sp, #0x5c8]
00000000005c33d8	str	x8, [sp, #0x5d0]
00000000005c33dc	cbz	x0, 0x5c33e4
00000000005c33e0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005c33e4	mov	x0, x19
00000000005c33e8	mov	x1, x20
00000000005c33ec	bl	__ZNK5ccSet7NextMemEi
00000000005c33f0	mov	x20, x0
00000000005c33f4	b	0x5c333c
00000000005c33f8	ldr	x0, [x23, #0x518]
00000000005c33fc	str	x0, [sp, #0x1d0]
00000000005c3400	mov	w1, #0x0
00000000005c3404	bl	__ZNK10ccMolecule11GetRingInfoEN10ccRingInfo14PerceptionTypeE
00000000005c3408	str	x0, [sp, #0x30]
00000000005c340c	ldr	x8, [x23, #0x828]
00000000005c3410	ldr	x13, [x23, #0x820]
00000000005c3414	cmp	x8, x13
00000000005c3418	b.eq	0x5c60a8
00000000005c341c	mov	x9, #0x0
00000000005c3420	add	x8, sp, #0x1e8
00000000005c3424	add	x19, x8, #0x8
00000000005c3428	add	x8, sp, #0x920
00000000005c342c	add	x22, x8, #0x8
00000000005c3430	add	x8, sp, #0x8f0
00000000005c3434	add	x8, x8, #0x8
00000000005c3438	str	x8, [sp, #0x78]
00000000005c343c	add	x8, sp, #0x8d8
00000000005c3440	add	x8, x8, #0x8
00000000005c3444	str	x8, [sp, #0x40]
00000000005c3448	add	x27, sp, #0x940
00000000005c344c	add	x8, x27, #0x8
00000000005c3450	str	x8, [sp, #0x1e0]
00000000005c3454	add	x8, sp, #0x908
00000000005c3458	add	x10, x8, #0x10
00000000005c345c	add	x11, x27, #0x10
00000000005c3460	add	x8, x27, #0x28
00000000005c3464	stp	x8, x11, [sp, #0xc8]
00000000005c3468	add	x8, sp, #0x890
00000000005c346c	add	x8, x8, #0x8
00000000005c3470	stp	x8, x10, [sp, #0x50]
00000000005c3474	add	x8, sp, #0x878
00000000005c3478	add	x8, x8, #0x8
00000000005c347c	str	x8, [sp, #0xf0]
00000000005c3480	add	x8, sp, #0x7e8
00000000005c3484	add	x8, x8, #0x8
00000000005c3488	str	x8, [sp, #0x180]
00000000005c348c	add	x8, sp, #0x7d0
00000000005c3490	add	x11, x8, #0x8
00000000005c3494	add	x10, sp, #0x2b0
00000000005c3498	add	x8, x10, #0x10
00000000005c349c	str	x8, [sp, #0x160]
00000000005c34a0	add	x8, x10, #0x28
00000000005c34a4	stp	x11, x8, [sp, #0x150]
00000000005c34a8	add	x8, sp, #0x4a8
00000000005c34ac	add	x11, x8, #0x10
00000000005c34b0	str	x11, [sp, #0x188]
00000000005c34b4	add	x11, sp, #0x798
00000000005c34b8	add	x11, x11, #0x10
00000000005c34bc	str	x11, [sp, #0xe8]
00000000005c34c0	add	x11, x23, #0x3b8
00000000005c34c4	str	x11, [sp, #0x88]
00000000005c34c8	add	x11, sp, #0x5a8
00000000005c34cc	add	x14, x11, #0x10
00000000005c34d0	add	x12, sp, #0x590
00000000005c34d4	add	x8, x8, #0x28
00000000005c34d8	str	x8, [sp, #0x178]
00000000005c34dc	add	x8, sp, #0x520
00000000005c34e0	add	x8, x8, #0x10
00000000005c34e4	str	x8, [sp, #0x108]
00000000005c34e8	add	x8, sp, #0x508
00000000005c34ec	add	x8, x8, #0x10
00000000005c34f0	str	x8, [sp, #0x100]
00000000005c34f4	add	x8, sp, #0x780
00000000005c34f8	add	x8, x8, #0x8
00000000005c34fc	str	x8, [sp, #0x68]
00000000005c3500	add	x8, x12, #0x10
00000000005c3504	stp	x8, x14, [sp, #0x138]
00000000005c3508	add	x8, sp, #0x538
00000000005c350c	add	x25, x8, #0x10
00000000005c3510	add	x8, x10, #0x8
00000000005c3514	str	x8, [sp, #0x170]
00000000005c3518	add	x8, x11, #0x8
00000000005c351c	str	x8, [sp, #0x168]
00000000005c3520	add	x8, x12, #0x8
00000000005c3524	str	x8, [sp, #0x1c0]
00000000005c3528	add	x8, x27, #0x18
00000000005c352c	str	x8, [sp, #0x20]
00000000005c3530	mov	w8, #0x198
00000000005c3534	adrp	x21, 993 ; 0x9a4000
00000000005c3538	ldr	x21, [x21, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000005c353c	mov	w26, #0x308
00000000005c3540	mov	w28, #0x18
00000000005c3544	str	x19, [sp, #0x18]
00000000005c3548	str	x22, [sp, #0x8]
00000000005c354c	str	x9, [sp, #0x48]
00000000005c3550	str	x13, [sp, #0x38]
00000000005c3554	madd	x20, x9, x8, x13
00000000005c3558	str	x20, [sp, #0x10]
00000000005c355c	ldr	x8, [x20, #0x18]!
00000000005c3560	ldr	x8, [x8, #0xf8]
00000000005c3564	ldr	x9, [x8, #0x258]
00000000005c3568	add	x8, x8, #0x260
00000000005c356c	cmp	x9, #0x0
00000000005c3570	csel	x0, x8, x9, eq
00000000005c3574	ldr	x8, [x0]
00000000005c3578	ldr	x8, [x8, #0x138]
00000000005c357c	blr	x8
00000000005c3580	mov	x11, x0
00000000005c3584	cbnz	x0, 0x5c3598
00000000005c3588	mov	w0, #0x484
00000000005c358c	mov	x23, x11
00000000005c3590	bl	__Z16ThrowSNExceptioni
00000000005c3594	mov	x11, x23
00000000005c3598	str	xzr, [sp, #0x248]
00000000005c359c	str	xzr, [sp, #0x240]
00000000005c35a0	str	xzr, [sp, #0x250]
00000000005c35a4	stp	xzr, xzr, [x19]
00000000005c35a8	str	x19, [sp, #0x1e8]
00000000005c35ac	stp	xzr, xzr, [x22]
00000000005c35b0	str	x22, [sp, #0x920]
00000000005c35b4	ldr	x12, [x11, #0x8]
00000000005c35b8	cmp	x12, x11
00000000005c35bc	b.eq	0x5c603c
00000000005c35c0	str	xzr, [sp, #0x1b0]
00000000005c35c4	ldr	x8, [sp, #0x48]
00000000005c35c8	mov	w9, #0x198
00000000005c35cc	ldr	x10, [sp, #0x38]
00000000005c35d0	madd	x8, x8, x9, x10
00000000005c35d4	add	x19, x8, #0x20
00000000005c35d8	add	x9, x8, #0x28
00000000005c35dc	str	x9, [sp, #0x110]
00000000005c35e0	add	x9, x8, #0x168
00000000005c35e4	str	x9, [sp, #0x1d8]
00000000005c35e8	add	x9, x8, #0x110
00000000005c35ec	str	x9, [sp, #0xd8]
00000000005c35f0	add	x8, x8, #0x60
00000000005c35f4	str	x8, [sp, #0x90]
00000000005c35f8	str	x19, [sp, #0x1a0]
00000000005c35fc	str	x11, [sp, #0x28]
00000000005c3600	ldr	x8, [x11, #0x8]
00000000005c3604	str	x12, [sp, #0x128]
00000000005c3608	cmp	x12, x8
00000000005c360c	b.eq	0x5c370c
00000000005c3610	ldr	x8, [sp, #0x110]
00000000005c3614	ldr	x8, [x8]
00000000005c3618	ldr	x9, [x19]
00000000005c361c	cmp	x8, x9
00000000005c3620	b.eq	0x5c370c
00000000005c3624	mov	x19, #0x0
00000000005c3628	madd	x11, x19, x26, x9
00000000005c362c	ldr	x12, [x11, #0x2c8]
00000000005c3630	ldr	x10, [x11, #0x2c0]
00000000005c3634	cmp	x12, x10
00000000005c3638	b.eq	0x5c36e4
00000000005c363c	mov	w28, #0x308
00000000005c3640	mov	x22, #0x0
00000000005c3644	add	x24, x11, #0x2c0
00000000005c3648	add	x26, x11, #0x2c8
00000000005c364c	madd	x8, x22, x28, x10
00000000005c3650	add	x23, x8, #0x160
00000000005c3654	mov	x0, x23
; ... (truncated 3917 instructions)
```

### `SNParentHydrideBridgedFusedRing::UpdateChainData()`

- **符号原名**：`__ZN31SNParentHydrideBridgedFusedRing15UpdateChainDataEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：3989 行

```asm
00000000005c9750	stp	x28, x27, [sp, #-0x60]!
00000000005c9754	stp	x26, x25, [sp, #0x10]
00000000005c9758	stp	x24, x23, [sp, #0x20]
00000000005c975c	stp	x22, x21, [sp, #0x30]
00000000005c9760	stp	x20, x19, [sp, #0x40]
00000000005c9764	stp	x29, x30, [sp, #0x50]
00000000005c9768	add	x29, sp, #0x50
00000000005c976c	sub	sp, sp, #0xf10
00000000005c9770	mov	x25, x0
00000000005c9774	ldr	x0, [x0, #0x520]
00000000005c9778	cbz	x0, 0x5c97e8
00000000005c977c	ldr	x8, [x0]
00000000005c9780	ldr	x8, [x8, #0xc8]
00000000005c9784	blr	x8
00000000005c9788	cbz	w0, 0x5c97e8
00000000005c978c	ldr	x0, [x25, #0x520]
00000000005c9790	ldr	x8, [x0]
00000000005c9794	ldr	x8, [x8, #0x10]
00000000005c9798	blr	x8
00000000005c979c	tbnz	w0, #0x0, 0x5c97e8
00000000005c97a0	ldr	x0, [x25, #0x520]
00000000005c97a4	ldr	x8, [x0]
00000000005c97a8	ldr	x8, [x8, #0xa8]
00000000005c97ac	blr	x8
00000000005c97b0	ldr	x8, [x0, #0xc60]
00000000005c97b4	cbz	x8, 0x5c97e8
00000000005c97b8	ldr	x8, [x0, #0xc50]
00000000005c97bc	ldr	x8, [x8, #0x10]
00000000005c97c0	cbz	x8, 0x5c97e8
00000000005c97c4	ldr	x0, [x25, #0x520]
00000000005c97c8	ldr	x8, [x0]
00000000005c97cc	ldr	x8, [x8, #0xa8]
00000000005c97d0	blr	x8
00000000005c97d4	ldr	x8, [x0, #0xc50]
00000000005c97d8	ldr	x8, [x8, #0x10]
00000000005c97dc	ldr	w8, [x8, #0x1c8]
00000000005c97e0	cmp	w8, #0x69
00000000005c97e4	b.eq	0x5ca2ec
00000000005c97e8	ldr	x20, [x25, #0x518]
00000000005c97ec	mov	x0, x20
00000000005c97f0	bl	__Z13ccGetRingInfoRK10ccMolecule
00000000005c97f4	mov	x21, x0
00000000005c97f8	ldr	x8, [x25]
00000000005c97fc	ldr	x8, [x8, #0xe8]
00000000005c9800	mov	x0, x25
00000000005c9804	blr	x8
00000000005c9808	mov	w1, #-0x1
00000000005c980c	bl	__ZNK5ccSet7NextMemEi
00000000005c9810	mov	x19, x0
00000000005c9814	sub	x0, x29, #0xb0
00000000005c9818	mov	w1, #-0x1
00000000005c981c	bl	__ZN5ccSetC1Ei
00000000005c9820	add	x22, x21, #0x5f8
00000000005c9824	mov	x0, x22
00000000005c9828	mov	w1, #-0x1
00000000005c982c	bl	__ZNK5ccSet7NextMemEi
00000000005c9830	mov	x23, x0
00000000005c9834	add	x24, x21, #0x268
00000000005c9838	cmn	w23, #0x1
00000000005c983c	b.eq	0x5c9890
00000000005c9840	ldr	x8, [x21, #0x450]
00000000005c9844	ldr	w8, [x8, w23, sxtw #2]
00000000005c9848	cmp	w8, w19
00000000005c984c	b.ne	0x5c987c
00000000005c9850	sxtw	x8, w23
00000000005c9854	ldr	x9, [x21, #0x420]
00000000005c9858	ldr	x8, [x9, x8, lsl #3]
00000000005c985c	add	x0, x8, #0x58
00000000005c9860	mov	x1, x24
00000000005c9864	bl	__ZNK5ccSet10IntersectsERKS_
00000000005c9868	tbnz	w0, #0x0, 0x5c987c
00000000005c986c	sub	x0, x29, #0xb0
00000000005c9870	mov	x1, x23
00000000005c9874	mov	w2, #0x1
00000000005c9878	bl	__ZN5ccSet6SetMemEib
00000000005c987c	mov	x0, x22
00000000005c9880	mov	x1, x23
00000000005c9884	bl	__ZNK5ccSet7NextMemEi
00000000005c9888	mov	x23, x0
00000000005c988c	b	0x5c9838
00000000005c9890	add	x8, sp, #0x5e0
00000000005c9894	mov	x0, x21
00000000005c9898	mov	x1, x19
00000000005c989c	mov	w2, #0x0
00000000005c98a0	bl	__ZNK10ccRingInfo15GetRBlocksRingsEiNS_8RingTypeE
00000000005c98a4	ldr	w23, [sp, #0x634]
00000000005c98a8	tbz	w23, #0x1f, 0x5c98bc
00000000005c98ac	add	x0, sp, #0x5e0
00000000005c98b0	bl	__ZNK5ccSet14CountTotalBitsEv
00000000005c98b4	mov	x23, x0
00000000005c98b8	str	w0, [sp, #0x634]
00000000005c98bc	add	x0, sp, #0x5e0
00000000005c98c0	bl	__ZN5ccSetD1Ev
00000000005c98c4	ldur	w0, [x29, #-0x5c]
00000000005c98c8	tbz	w0, #0x1f, 0x5c98d8
00000000005c98cc	sub	x0, x29, #0xb0
00000000005c98d0	bl	__ZNK5ccSet14CountTotalBitsEv
00000000005c98d4	stur	w0, [x29, #-0x5c]
00000000005c98d8	sub	w1, w23, w0
00000000005c98dc	cmp	w1, #0x2
00000000005c98e0	b.lt	0x5c990c
00000000005c98e4	strb	wzr, [sp, #0x5e0]
00000000005c98e8	add	x2, sp, #0x5e0
00000000005c98ec	mov	x0, x21
00000000005c98f0	mov	w3, #0x0
00000000005c98f4	mov	w4, #0x0
00000000005c98f8	bl	__ZNK10ccRingInfo22GenerateCompositeRingsEiPbib
00000000005c98fc	ldrb	w8, [sp, #0x5e0]
00000000005c9900	cbz	w8, 0x5c990c
00000000005c9904	mov	w0, #0x4ca
00000000005c9908	bl	__Z16ThrowSNExceptioni
00000000005c990c	str	x20, [sp, #0xb8]
00000000005c9910	ldr	x8, [x21, #0x428]
00000000005c9914	ldr	x9, [x21, #0x420]
00000000005c9918	sub	x8, x8, x9
00000000005c991c	lsr	x1, x8, #3
00000000005c9920	add	x0, sp, #0xe58
00000000005c9924	bl	__ZN5ccSetC1Ei
00000000005c9928	ldr	x8, [x21, #0x428]
00000000005c992c	ldr	x9, [x21, #0x420]
00000000005c9930	sub	x8, x8, x9
00000000005c9934	lsr	x8, x8, #3
00000000005c9938	cmp	w8, #0x1
00000000005c993c	b.lt	0x5c99c0
00000000005c9940	mov	x20, #0x0
00000000005c9944	mov	x23, #0x0
00000000005c9948	ldr	x8, [x21, #0x450]
00000000005c994c	ldr	w8, [x8, x23, lsl #2]
00000000005c9950	cmp	w8, w19
00000000005c9954	b.ne	0x5c99a0
00000000005c9958	mov	x0, x22
00000000005c995c	mov	x1, x23
00000000005c9960	bl	__ZNK5ccSet5IsMemEi
00000000005c9964	tbz	w0, #0x0, 0x5c997c
00000000005c9968	add	x0, sp, #0xe58
00000000005c996c	mov	x1, x23
00000000005c9970	mov	w2, #0x1
00000000005c9974	bl	__ZN5ccSet6SetMemEib
00000000005c9978	b	0x5c99a0
00000000005c997c	add	x0, sp, #0xe58
00000000005c9980	mov	x1, x23
00000000005c9984	bl	__ZNK5ccSet5IsMemEi
00000000005c9988	tbnz	w0, #0x0, 0x5c99a0
00000000005c998c	ldr	x8, [x21, #0x6a8]
00000000005c9990	add	x0, x8, x20
00000000005c9994	sub	x1, x29, #0xb0
00000000005c9998	bl	__ZNK5ccSet10IntersectsERKS_
00000000005c999c	tbz	w0, #0x0, 0x5c9968
00000000005c99a0	add	x23, x23, #0x1
00000000005c99a4	ldr	x8, [x21, #0x428]
00000000005c99a8	ldr	x9, [x21, #0x420]
00000000005c99ac	sub	x8, x8, x9
00000000005c99b0	lsr	x8, x8, #3
00000000005c99b4	add	x20, x20, #0x58
00000000005c99b8	cmp	x23, w8, sxtw
00000000005c99bc	b.lt	0x5c9948
00000000005c99c0	add	x8, sp, #0xe00
00000000005c99c4	add	x1, sp, #0xe58
00000000005c99c8	mov	x0, x21
00000000005c99cc	bl	__ZNK10ccRingInfo8GetAtomsERK5ccSet
00000000005c99d0	add	x8, sp, #0xda8
00000000005c99d4	add	x1, sp, #0xe58
00000000005c99d8	mov	x0, x21
00000000005c99dc	bl	__ZNK10ccRingInfo8GetBondsERK5ccSet
00000000005c99e0	add	x8, sp, #0xd90
00000000005c99e4	str	xzr, [sp, #0xda0]
00000000005c99e8	add	x19, x8, #0x8
00000000005c99ec	str	xzr, [sp, #0xd98]
00000000005c99f0	str	x19, [sp, #0xd90]
00000000005c99f4	mov	x0, x25
00000000005c99f8	bl	__ZNK15SNParentHydride10GetTimeoutEv
00000000005c99fc	mov	x3, x0
00000000005c9a00	add	x0, sp, #0xe58
00000000005c9a04	add	x2, sp, #0xd90
00000000005c9a08	mov	x1, x21
00000000005c9a0c	mov	w4, #0x1
00000000005c9a10	bl	__Z24GetFusedRingCombinationsRK5ccSetRK10ccRingInfoRNSt3__13mapIiNS5_6vectorIS_NS5_9allocatorIS_EEEENS5_4lessIiEENS8_INS5_4pairIKiSA_EEEEEEPK14csTimeout_Baseb
00000000005c9a14	ldr	x8, [sp, #0xda0]
00000000005c9a18	cbnz	x8, 0x5c9a24
00000000005c9a1c	mov	w0, #0x4ca
00000000005c9a20	bl	__Z16ThrowSNExceptioni
00000000005c9a24	ldr	x9, [sp, #0xd98]
00000000005c9a28	cbz	x9, 0x5c9a3c
00000000005c9a2c	mov	x8, x9
00000000005c9a30	ldr	x9, [x9, #0x8]
00000000005c9a34	cbnz	x9, 0x5c9a2c
00000000005c9a38	b	0x5c9a50
00000000005c9a3c	ldr	x8, [x19, #0x10]
00000000005c9a40	ldr	x9, [x8]
00000000005c9a44	cmp	x9, x19
00000000005c9a48	mov	x19, x8
00000000005c9a4c	b.eq	0x5c9a3c
00000000005c9a50	mov	x19, #0x0
00000000005c9a54	ldr	w8, [x8, #0x20]
00000000005c9a58	str	xzr, [sp, #0xd80]
00000000005c9a5c	str	xzr, [sp, #0xd78]
00000000005c9a60	str	xzr, [sp, #0xd88]
00000000005c9a64	str	w8, [sp, #0xd74]
00000000005c9a68	cmp	w8, #0x2
00000000005c9a6c	b.lt	0x5ca2ac
00000000005c9a70	add	x8, sp, #0xd78
00000000005c9a74	add	x8, x8, #0x10
00000000005c9a78	stp	x25, x8, [sp, #0xa8]
00000000005c9a7c	mov	w24, #0x58
00000000005c9a80	mov	w23, #0x7e
00000000005c9a84	adrp	x25, 847 ; 0x918000
00000000005c9a88	add	x25, x25, #0xe77 ; literal pool for: "-"
00000000005c9a8c	ldr	x19, [sp, #0xd78]
00000000005c9a90	ldr	x1, [sp, #0xd80]
00000000005c9a94	cmp	x19, x1
00000000005c9a98	b.ne	0x5ca0bc
00000000005c9a9c	add	x8, sp, #0xd74
00000000005c9aa0	str	x8, [sp, #0x5e0]
00000000005c9aa4	add	x0, sp, #0xd90
00000000005c9aa8	add	x1, sp, #0xd74
00000000005c9aac	add	x3, sp, #0x5e0
00000000005c9ab0	add	x4, sp, #0x148
00000000005c9ab4	adrp	x2, 987 ; 0x9a4000
00000000005c9ab8	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000005c9abc	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_6vectorI5ccSetNS_9allocatorIS3_EEEEEENS_19__map_value_compareIiS7_NS_4lessIiEELb1EEENS4_IS7_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSI_IJEEEEEENS_4pairINS_15__tree_iteratorIS7_PNS_11__tree_nodeIS7_PvEElEEbEERKT_DpOT0_
00000000005c9ac0	mov	x26, x0
00000000005c9ac4	ldp	x27, x8, [x0, #0x28]
00000000005c9ac8	cmp	x8, x27
00000000005c9acc	b.eq	0x5ca09c
00000000005c9ad0	mov	x20, #0x0
00000000005c9ad4	madd	x28, x20, x24, x27
00000000005c9ad8	mov	x0, x28
00000000005c9adc	mov	w1, #-0x1
00000000005c9ae0	bl	__ZNK5ccSet7NextMemEi
00000000005c9ae4	mov	x19, x0
00000000005c9ae8	mov	w23, #0x0
00000000005c9aec	cmn	w19, #0x1
00000000005c9af0	b.eq	0x5c9b2c
00000000005c9af4	ldr	x8, [x21, #0x420]
00000000005c9af8	ldr	x22, [x8, w19, sxtw #3]
00000000005c9afc	ldr	w0, [x22, #0x54]
00000000005c9b00	tbz	w0, #0x1f, 0x5c9b10
00000000005c9b04	mov	x0, x22
00000000005c9b08	bl	__ZNK5ccSet14CountTotalBitsEv
00000000005c9b0c	str	w0, [x22, #0x54]
00000000005c9b10	cmp	w0, #0x4
00000000005c9b14	cinc	w23, w23, gt
00000000005c9b18	mov	x0, x28
00000000005c9b1c	mov	x1, x19
00000000005c9b20	bl	__ZNK5ccSet7NextMemEi
00000000005c9b24	mov	x19, x0
00000000005c9b28	b	0x5c9aec
00000000005c9b2c	cmp	w23, #0x2
00000000005c9b30	b.lo	0x5c9f80
00000000005c9b34	add	x8, sp, #0x5e0
; ... (truncated 3739 instructions)
```

### `SNParentHydrideBridgedFusedRing::GetName(bool&, bool&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&)`

- **符号原名**：`__ZN31SNParentHydrideBridgedFusedRing7GetNameERbS0_RNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEES8_S8_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：997 行

```asm
00000000005ce2a0	stp	x28, x27, [sp, #-0x60]!
00000000005ce2a4	stp	x26, x25, [sp, #0x10]
00000000005ce2a8	stp	x24, x23, [sp, #0x20]
00000000005ce2ac	stp	x22, x21, [sp, #0x30]
00000000005ce2b0	stp	x20, x19, [sp, #0x40]
00000000005ce2b4	stp	x29, x30, [sp, #0x50]
00000000005ce2b8	add	x29, sp, #0x50
00000000005ce2bc	sub	sp, sp, #0x210
00000000005ce2c0	mov	x19, x2
00000000005ce2c4	mov	x20, x0
00000000005ce2c8	ldr	x0, [x0, #0x520]
00000000005ce2cc	cbz	x0, 0x5ce344
00000000005ce2d0	ldr	x8, [x0]
00000000005ce2d4	ldr	x8, [x8, #0xc8]
00000000005ce2d8	blr	x8
00000000005ce2dc	cbz	w0, 0x5ce344
00000000005ce2e0	ldr	x0, [x20, #0x520]
00000000005ce2e4	ldr	x8, [x0]
00000000005ce2e8	ldr	x8, [x8, #0x10]
00000000005ce2ec	blr	x8
00000000005ce2f0	tbnz	w0, #0x0, 0x5ce344
00000000005ce2f4	ldr	x0, [x20, #0x520]
00000000005ce2f8	ldr	x8, [x0]
00000000005ce2fc	ldr	x8, [x8, #0xa8]
00000000005ce300	blr	x8
00000000005ce304	ldr	x8, [x0, #0xc60]
00000000005ce308	cbz	x8, 0x5ce344
00000000005ce30c	ldr	x8, [x0, #0xc50]
00000000005ce310	ldr	x8, [x8, #0x10]
00000000005ce314	cbz	x8, 0x5ce344
00000000005ce318	ldr	x0, [x20, #0x520]
00000000005ce31c	ldr	x8, [x0]
00000000005ce320	ldr	x8, [x8, #0xa8]
00000000005ce324	blr	x8
00000000005ce328	ldr	x8, [x0, #0xc50]
00000000005ce32c	ldr	x8, [x8, #0x10]
00000000005ce330	ldr	w8, [x8, #0x1c8]
00000000005ce334	cmp	w8, #0x69
00000000005ce338	b.ne	0x5ce344
00000000005ce33c	add	x19, x20, #0x8
00000000005ce340	b	0x5cefd0
00000000005ce344	ldr	x8, [x20]
00000000005ce348	ldr	x8, [x8, #0x1c8]
00000000005ce34c	mov	x0, x20
00000000005ce350	blr	x8
00000000005ce354	adrp	x24, 839 ; 0x915000
00000000005ce358	add	x24, x24, #0x2f9 ; literal pool for: ""
00000000005ce35c	sub	x0, x29, #0x70
00000000005ce360	mov	x1, x24
00000000005ce364	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000005ce368	sub	x0, x29, #0x88
00000000005ce36c	mov	x1, x24
00000000005ce370	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000005ce374	ldr	x8, [x20]
00000000005ce378	ldr	x8, [x8, #0xf0]
00000000005ce37c	mov	x0, x20
00000000005ce380	mov	w1, #0x0
00000000005ce384	blr	x8
00000000005ce388	ldr	w8, [x0, #0x50]
00000000005ce38c	str	w8, [sp, #0x24]
00000000005ce390	mov	x0, x20
00000000005ce394	bl	__ZNK31SNParentHydrideBridgedFusedRing26RemoveDeprecatedNumChoicesEv
00000000005ce398	ldr	x8, [x20, #0x820]
00000000005ce39c	ldr	x8, [x8, #0x18]
00000000005ce3a0	ldr	x0, [x8, #0xf8]
00000000005ce3a4	ldr	x8, [x0]
00000000005ce3a8	ldr	x8, [x8, #0x160]
00000000005ce3ac	blr	x8
00000000005ce3b0	mov	x23, x0
00000000005ce3b4	cbz	w0, 0x5ce424
00000000005ce3b8	mov	x0, x20
00000000005ce3bc	bl	__ZNK31SNParentHydrideBridgedFusedRing26RemoveDeprecatedNumChoicesEv
00000000005ce3c0	ldr	x8, [x20, #0x820]
00000000005ce3c4	ldr	x9, [x20, #0x828]
00000000005ce3c8	cmp	x8, x9
00000000005ce3cc	b.eq	0x5ce3dc
00000000005ce3d0	ldr	x8, [x8, #0x18]
00000000005ce3d4	ldr	x0, [x8, #0xf8]
00000000005ce3d8	b	0x5ce3e0
00000000005ce3dc	mov	x0, #0x0
00000000005ce3e0	sub	x8, x29, #0xb8
00000000005ce3e4	bl	__ZNK13SNNamedObject29GetHeteroCycleBaseNameLocantsEv
00000000005ce3e8	ldurb	w8, [x29, #-0xa1]
00000000005ce3ec	sxtb	w9, w8
00000000005ce3f0	ldur	x10, [x29, #-0xb0]
00000000005ce3f4	cmp	w9, #0x0
00000000005ce3f8	csel	x8, x10, x8, lt
00000000005ce3fc	cbz	x8, 0x5ce424
00000000005ce400	mov	x0, x20
00000000005ce404	bl	__ZNK31SNParentHydrideBridgedFusedRing26RemoveDeprecatedNumChoicesEv
00000000005ce408	ldr	x8, [x20, #0x820]
00000000005ce40c	ldr	x9, [x20, #0x828]
00000000005ce410	cmp	x8, x9
00000000005ce414	b.eq	0x5ce438
00000000005ce418	ldr	x8, [x8, #0x18]
00000000005ce41c	ldr	x0, [x8, #0xf8]
00000000005ce420	b	0x5ce43c
00000000005ce424	adrp	x1, 839 ; 0x915000
00000000005ce428	add	x1, x1, #0x2f9 ; literal pool for: ""
00000000005ce42c	add	x0, sp, #0x30
00000000005ce430	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000005ce434	b	0x5ce444
00000000005ce438	mov	x0, #0x0
00000000005ce43c	add	x8, sp, #0x30
00000000005ce440	bl	__ZNK13SNNamedObject29GetHeteroCycleBaseNameLocantsEv
00000000005ce444	mov	x0, x20
00000000005ce448	bl	__ZNK31SNParentHydrideBridgedFusedRing26RemoveDeprecatedNumChoicesEv
00000000005ce44c	str	x19, [sp]
00000000005ce450	ldr	x8, [x20, #0x820]
00000000005ce454	ldr	x9, [x20, #0x828]
00000000005ce458	cmp	x8, x9
00000000005ce45c	b.eq	0x5ce46c
00000000005ce460	ldr	x8, [x8, #0x18]
00000000005ce464	ldr	x19, [x8, #0xf8]
00000000005ce468	b	0x5ce470
00000000005ce46c	mov	x19, #0x0
00000000005ce470	adrp	x1, 842 ; 0x918000
00000000005ce474	add	x1, x1, #0xe77 ; literal pool for: "-"
00000000005ce478	sub	x0, x29, #0xe8
00000000005ce47c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000005ce480	adrp	x1, 842 ; 0x918000
00000000005ce484	add	x1, x1, #0xe77 ; literal pool for: "-"
00000000005ce488	sub	x0, x29, #0x100
00000000005ce48c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000005ce490	sub	x21, x29, #0xd0
00000000005ce494	sub	x8, x29, #0xd0
00000000005ce498	sub	x1, x29, #0xe8
00000000005ce49c	sub	x2, x29, #0x100
00000000005ce4a0	mov	x0, x19
00000000005ce4a4	bl	__ZN13SNNamedObject11GetBaseNameERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_
00000000005ce4a8	ldurb	w8, [x29, #-0xb9]
00000000005ce4ac	sxtb	w9, w8
00000000005ce4b0	ldp	x10, x11, [x29, #-0xd0]
00000000005ce4b4	cmp	w9, #0x0
00000000005ce4b8	csel	x1, x10, x21, lt
00000000005ce4bc	csel	x2, x11, x8, lt
00000000005ce4c0	add	x0, sp, #0x30
00000000005ce4c4	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000005ce4c8	ldr	q0, [x0]
00000000005ce4cc	ldr	x8, [x0, #0x10]
00000000005ce4d0	stur	x8, [x29, #-0x90]
00000000005ce4d4	stur	q0, [x29, #-0xa0]
00000000005ce4d8	stp	xzr, xzr, [x0, #0x8]
00000000005ce4dc	str	xzr, [x0]
00000000005ce4e0	ldursb	w8, [x29, #-0xb9]
00000000005ce4e4	tbz	w8, #0x1f, 0x5ce4f0
00000000005ce4e8	ldur	x0, [x29, #-0xd0]
00000000005ce4ec	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005ce4f0	ldursb	w8, [x29, #-0xe9]
00000000005ce4f4	tbz	w8, #0x1f, 0x5ce500
00000000005ce4f8	ldur	x0, [x29, #-0x100]
00000000005ce4fc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005ce500	ldursb	w8, [x29, #-0xd1]
00000000005ce504	tbz	w8, #0x1f, 0x5ce510
00000000005ce508	ldur	x0, [x29, #-0xe8]
00000000005ce50c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005ce510	ldrsb	w8, [sp, #0x47]
00000000005ce514	tbnz	w8, #0x1f, 0x5ce520
00000000005ce518	cbnz	w23, 0x5ce52c
00000000005ce51c	b	0x5ce53c
00000000005ce520	ldr	x0, [sp, #0x30]
00000000005ce524	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005ce528	cbz	w23, 0x5ce53c
00000000005ce52c	ldursb	w8, [x29, #-0xa1]
00000000005ce530	tbz	w8, #0x1f, 0x5ce53c
00000000005ce534	ldur	x0, [x29, #-0xb8]
00000000005ce538	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005ce53c	mov	x0, x20
00000000005ce540	bl	__ZNK31SNParentHydrideBridgedFusedRing26RemoveDeprecatedNumChoicesEv
00000000005ce544	ldr	x8, [x20, #0x820]
00000000005ce548	ldr	x9, [x20, #0x828]
00000000005ce54c	cmp	x8, x9
00000000005ce550	b.eq	0x5ce560
00000000005ce554	ldr	x8, [x8, #0x18]
00000000005ce558	ldr	x8, [x8, #0xf8]
00000000005ce55c	b	0x5ce564
00000000005ce560	mov	x8, #0x0
00000000005ce564	ldr	x9, [x8, #0x258]
00000000005ce568	add	x8, x8, #0x260
00000000005ce56c	cmp	x9, #0x0
00000000005ce570	csel	x8, x8, x9, eq
00000000005ce574	ldrsb	w9, [x8, #0x7cf]
00000000005ce578	tbnz	w9, #0x1f, 0x5ce594
00000000005ce57c	add	x8, x8, #0x7b8
00000000005ce580	ldr	q0, [x8]
00000000005ce584	stur	q0, [x29, #-0xd0]
00000000005ce588	ldr	x8, [x8, #0x10]
00000000005ce58c	stur	x8, [x29, #-0xc0]
00000000005ce590	b	0x5ce5a4
00000000005ce594	ldr	x1, [x8, #0x7b8]
00000000005ce598	ldr	x2, [x8, #0x7c0]
00000000005ce59c	sub	x0, x29, #0xd0
00000000005ce5a0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000005ce5a4	ldurb	w8, [x29, #-0xb9]
00000000005ce5a8	sxtb	w9, w8
00000000005ce5ac	ldur	x10, [x29, #-0xc8]
00000000005ce5b0	cmp	w9, #0x0
00000000005ce5b4	csel	x2, x10, x8, lt
00000000005ce5b8	ldurb	w8, [x29, #-0x89]
00000000005ce5bc	sxtb	w9, w8
00000000005ce5c0	ldur	x10, [x29, #-0x98]
00000000005ce5c4	cmp	w9, #0x0
00000000005ce5c8	csel	x8, x10, x8, lt
00000000005ce5cc	sub	x3, x8, x2
00000000005ce5d0	sub	x0, x29, #0xe8
00000000005ce5d4	sub	x1, x29, #0xa0
00000000005ce5d8	add	x4, sp, #0x30
00000000005ce5dc	bl	0x888da0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2ERKS5_mmRKS4_
00000000005ce5e0	str	wzr, [sp, #0x15c]
00000000005ce5e4	ldr	x9, [x20, #0x820]
00000000005ce5e8	ldp	x8, x10, [x9, #0x20]
00000000005ce5ec	cmp	x10, x8
00000000005ce5f0	str	x20, [sp, #0x18]
00000000005ce5f4	b.eq	0x5ced98
00000000005ce5f8	mov	x25, #0x0
00000000005ce5fc	str	xzr, [sp, #0x28]
00000000005ce600	adrp	x11, 841 ; 0x917000
00000000005ce604	add	x11, x11, #0x857 ; literal pool for: "]"
00000000005ce608	add	x13, x20, #0x3b8
00000000005ce60c	ldr	w12, [sp, #0x24]
00000000005ce610	cmn	w12, #0x1
00000000005ce614	adrp	x12, 842 ; 0x918000
00000000005ce618	add	x12, x12, #0xe77 ; literal pool for: "-"
00000000005ce61c	csel	x11, x12, x11, eq
00000000005ce620	stp	x11, x13, [sp, #0x8]
00000000005ce624	mov	x22, #0xa3a1
00000000005ce628	movk	x22, #0x5f02, lsl #16
00000000005ce62c	movk	x22, #0xfd5c, lsl #32
00000000005ce630	movk	x22, #0xa3a0, lsl #48
00000000005ce634	mov	x23, #0x8ba3
00000000005ce638	movk	x23, #0xba2e, lsl #16
00000000005ce63c	movk	x23, #0xa2e8, lsl #32
00000000005ce640	movk	x23, #0x2e8b, lsl #48
00000000005ce644	mov	x27, #0xa3a1
00000000005ce648	movk	x27, #0x5f02, lsl #16
00000000005ce64c	movk	x27, #0xfd5c, lsl #32
00000000005ce650	movk	x27, #0xa3a0, lsl #48
00000000005ce654	ldr	w11, [sp, #0x15c]
00000000005ce658	ldr	x12, [sp, #0x28]
00000000005ce65c	sxtw	x12, w12
00000000005ce660	cmp	w11, #0x0
00000000005ce664	ccmp	x25, x12, #0x0, ne
00000000005ce668	b.le	0x5ce758
00000000005ce66c	sub	x9, x10, x8
00000000005ce670	asr	x9, x9, #3
00000000005ce674	mul	x9, x9, x22
00000000005ce678	mov	x21, x25
00000000005ce67c	cmp	x9, x25
00000000005ce680	b.ls	0x5ce73c
00000000005ce684	mov	x21, x25
; ... (truncated 747 instructions)
```

### `SNParentHydrideBridgedFusedRing::MakeCorrectBridgeName(SNParentHydrideBridgedFusedRing::BFRS_BRIDGE const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, bool, bool, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&, bool&) const`

- **符号原名**：`__ZNK31SNParentHydrideBridgedFusedRing21MakeCorrectBridgeNameERKNS_11BFRS_BRIDGEERKNSt3__112basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEEbbRS9_Rb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：766 行

```asm
00000000005cd6a8	sub	sp, sp, #0x1d0
00000000005cd6ac	stp	x28, x27, [sp, #0x170]
00000000005cd6b0	stp	x26, x25, [sp, #0x180]
00000000005cd6b4	stp	x24, x23, [sp, #0x190]
00000000005cd6b8	stp	x22, x21, [sp, #0x1a0]
00000000005cd6bc	stp	x20, x19, [sp, #0x1b0]
00000000005cd6c0	stp	x29, x30, [sp, #0x1c0]
00000000005cd6c4	add	x29, sp, #0x1c0
00000000005cd6c8	mov	x19, x6
00000000005cd6cc	mov	x24, x5
00000000005cd6d0	mov	x21, x4
00000000005cd6d4	mov	x27, x3
00000000005cd6d8	mov	x25, x2
00000000005cd6dc	mov	x22, x1
00000000005cd6e0	mov	x20, x0
00000000005cd6e4	adrp	x8, 983 ; 0x9a4000
00000000005cd6e8	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000005cd6ec	ldr	x8, [x8]
00000000005cd6f0	stur	x8, [x29, #-0x68]
00000000005cd6f4	adrp	x26, 840 ; 0x915000
00000000005cd6f8	add	x26, x26, #0x2f9 ; literal pool for: ""
00000000005cd6fc	sub	x0, x29, #0x90
00000000005cd700	mov	x1, x26
00000000005cd704	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000005cd708	sub	x0, x29, #0xa8
00000000005cd70c	mov	x1, x26
00000000005cd710	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000005cd714	ldr	w0, [x22, #0x1c]
00000000005cd718	bl	__Z14IsBridgeCyclici
00000000005cd71c	cbz	w0, 0x5cd740
00000000005cd720	stp	x20, x19, [sp, #0x8]
00000000005cd724	mov	x19, x27
00000000005cd728	ldrsb	w9, [x25, #0x17]
00000000005cd72c	and	w8, w9, #0xff
00000000005cd730	tbnz	w9, #0x1f, 0x5cd85c
00000000005cd734	mov	x9, x25
00000000005cd738	cbnz	w8, 0x5cd868
00000000005cd73c	b	0x5cda48
00000000005cd740	mov	x0, x24
00000000005cd744	mov	x1, x25
00000000005cd748	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000005cd74c	ldrb	w8, [x24, #0x17]
00000000005cd750	sxtb	w9, w8
00000000005cd754	ldr	x10, [x24, #0x8]
00000000005cd758	cmp	w9, #0x0
00000000005cd75c	csel	x8, x10, x8, lt
00000000005cd760	cbz	x8, 0x5cd840
00000000005cd764	mov	w9, #0x0
00000000005cd768	mov	x10, #0x0
00000000005cd76c	mov	x14, #-0x1
00000000005cd770	mov	w11, #0x5d
00000000005cd774	mov	w12, #0x5b
00000000005cd778	adrp	x13, 983 ; 0x9a4000
00000000005cd77c	ldr	x13, [x13, #0xf8] ; literal pool symbol address: __DefaultRuneLocale
00000000005cd780	ldrsb	w15, [x24, #0x17]
00000000005cd784	tbnz	w15, #0x1f, 0x5cd790
00000000005cd788	ldrb	w16, [x24, x10]
00000000005cd78c	b	0x5cd798
00000000005cd790	ldr	x16, [x24]
00000000005cd794	ldrb	w16, [x16, x10]
00000000005cd798	cmp	w16, #0x2d
00000000005cd79c	b.ne	0x5cd7e8
00000000005cd7a0	cmp	x14, #0x0
00000000005cd7a4	csel	x16, x10, x14, lt
00000000005cd7a8	tbnz	x14, #0x3f, 0x5cd830
00000000005cd7ac	eor	w17, w9, #0x1
00000000005cd7b0	tbnz	w17, #0x0, 0x5cd830
00000000005cd7b4	cbz	x14, 0x5cd7cc
00000000005cd7b8	ldr	x16, [x24]
00000000005cd7bc	cmp	w15, #0x0
00000000005cd7c0	csel	x15, x16, x24, lt
00000000005cd7c4	strb	w12, [x15, x14]
00000000005cd7c8	ldrb	w15, [x24, #0x17]
00000000005cd7cc	sxtb	w14, w15
00000000005cd7d0	ldr	x15, [x24]
00000000005cd7d4	cmp	w14, #0x0
00000000005cd7d8	csel	x14, x15, x24, lt
00000000005cd7dc	strb	w11, [x14, x10]
00000000005cd7e0	mov	x16, #-0x1
00000000005cd7e4	b	0x5cd830
00000000005cd7e8	tbnz	w16, #0x7, 0x5cd7f8
00000000005cd7ec	add	x16, x13, w16, uxtw #2
00000000005cd7f0	ldr	w16, [x16, #0x3c]
00000000005cd7f4	tbnz	w16, #0xa, 0x5cd81c
00000000005cd7f8	ldr	x16, [x24]
00000000005cd7fc	cmp	w15, #0x0
00000000005cd800	csel	x15, x16, x24, lt
00000000005cd804	ldrb	w15, [x15, x10]
00000000005cd808	cmp	w15, #0x2c
00000000005cd80c	cset	w15, eq
00000000005cd810	csinv	x16, x14, xzr, eq
00000000005cd814	and	w9, w15, w9
00000000005cd818	b	0x5cd830
00000000005cd81c	cmp	x10, #0x0
00000000005cd820	csel	x16, xzr, x14, eq
00000000005cd824	cmp	x16, #0x0
00000000005cd828	cset	w14, ge
00000000005cd82c	orr	w9, w14, w9
00000000005cd830	add	x10, x10, #0x1
00000000005cd834	mov	x14, x16
00000000005cd838	cmp	x8, x10
00000000005cd83c	b.ne	0x5cd780
00000000005cd840	tbnz	w21, #0x0, 0x5cdbc0
00000000005cd844	ldrsb	w9, [x24, #0x17]
00000000005cd848	and	x8, x9, #0xff
00000000005cd84c	tbnz	w9, #0x1f, 0x5cdb54
00000000005cd850	cbz	w8, 0x5ce01c
00000000005cd854	add	x9, x8, x24
00000000005cd858	b	0x5cdb64
00000000005cd85c	ldr	x9, [x25, #0x8]
00000000005cd860	cbz	x9, 0x5cda48
00000000005cd864	ldr	x9, [x25]
00000000005cd868	ldrsb	w9, [x9]
00000000005cd86c	tbnz	w9, #0x1f, 0x5cd888
00000000005cd870	and	x9, x9, #0xff
00000000005cd874	adrp	x26, 983 ; 0x9a4000
00000000005cd878	ldr	x26, [x26, #0xf8] ; literal pool symbol address: __DefaultRuneLocale
00000000005cd87c	add	x9, x26, x9, lsl #2
00000000005cd880	ldr	w9, [x9, #0x3c]
00000000005cd884	tbnz	w9, #0xa, 0x5cdacc
00000000005cd888	mov	x20, #0x0
00000000005cd88c	and	x28, x20, #0xffffffff
00000000005cd890	adrp	x20, 983 ; 0x9a4000
00000000005cd894	ldr	x20, [x20, #0xf8] ; literal pool symbol address: __DefaultRuneLocale
00000000005cd898	tbnz	w8, #0x7, 0x5cd8ac
00000000005cd89c	cmp	x28, w8, uxtw
00000000005cd8a0	mov	x8, x25
00000000005cd8a4	b.lo	0x5cd8bc
00000000005cd8a8	b	0x5cd8f0
00000000005cd8ac	ldr	x8, [x25, #0x8]
00000000005cd8b0	cmp	x8, x28
00000000005cd8b4	b.ls	0x5cd8f0
00000000005cd8b8	ldr	x8, [x25]
00000000005cd8bc	ldrsb	w0, [x8, x28]
00000000005cd8c0	tbnz	w0, #0x1f, 0x5cd8d4
00000000005cd8c4	add	x8, x20, w0, uxtw #2
00000000005cd8c8	ldr	w8, [x8, #0x3c]
00000000005cd8cc	and	w0, w8, #0x100
00000000005cd8d0	b	0x5cd8dc
00000000005cd8d4	mov	w1, #0x100
00000000005cd8d8	bl	0x889364 ; symbol stub for: ___maskrune
00000000005cd8dc	cbnz	w0, 0x5cd8f0
00000000005cd8e0	add	x28, x28, #0x1
00000000005cd8e4	ldrb	w8, [x25, #0x17]
00000000005cd8e8	tbz	w8, #0x7, 0x5cd89c
00000000005cd8ec	b	0x5cd8ac
00000000005cd8f0	mov	x23, #0x0
00000000005cd8f4	and	x26, x28, #0xffffffff
00000000005cd8f8	mov	x27, #0x100000000
00000000005cd8fc	ldrsb	w8, [x25, #0x17]
00000000005cd900	tbnz	w8, #0x1f, 0x5cd918
00000000005cd904	and	x9, x8, #0xff
00000000005cd908	mov	x8, x25
00000000005cd90c	cmp	x28, x9
00000000005cd910	b.lo	0x5cd928
00000000005cd914	b	0x5cd958
00000000005cd918	ldr	x8, [x25, #0x8]
00000000005cd91c	cmp	x8, x28
00000000005cd920	b.ls	0x5cd958
00000000005cd924	ldr	x8, [x25]
00000000005cd928	ldrsb	w0, [x8, x28]
00000000005cd92c	tbnz	w0, #0x1f, 0x5cd940
00000000005cd930	add	x8, x20, w0, uxtw #2
00000000005cd934	ldr	w8, [x8, #0x3c]
00000000005cd938	and	w0, w8, #0x100
00000000005cd93c	b	0x5cd948
00000000005cd940	mov	w1, #0x100
00000000005cd944	bl	0x889364 ; symbol stub for: ___maskrune
00000000005cd948	cbz	w0, 0x5cd958
00000000005cd94c	add	x28, x28, #0x1
00000000005cd950	add	x23, x23, x27
00000000005cd954	b	0x5cd8fc
00000000005cd958	asr	x3, x23, #32
00000000005cd95c	add	x0, sp, #0x70
00000000005cd960	add	x4, sp, #0x18
00000000005cd964	mov	x1, x25
00000000005cd968	mov	x2, x26
00000000005cd96c	bl	0x888da0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2ERKS5_mmRKS4_
00000000005cd970	ldursb	w8, [x29, #-0x79]
00000000005cd974	tbz	w8, #0x1f, 0x5cd980
00000000005cd978	ldur	x0, [x29, #-0x90]
00000000005cd97c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005cd980	ldr	q0, [sp, #0x70]
00000000005cd984	add	x8, sp, #0xe0
00000000005cd988	str	q0, [x8, #0x50]
00000000005cd98c	ldr	x8, [sp, #0x80]
00000000005cd990	stur	x8, [x29, #-0x80]
00000000005cd994	ldurb	w8, [x29, #-0x91]
00000000005cd998	sxtb	w9, w8
00000000005cd99c	ldur	x10, [x29, #-0xa0]
00000000005cd9a0	cmp	w9, #0x0
00000000005cd9a4	csel	x8, x10, x8, lt
00000000005cd9a8	cbnz	x8, 0x5cda48
00000000005cd9ac	b	0x5cda30
00000000005cd9b0	ldr	x9, [x25, #0x8]
00000000005cd9b4	cmp	x9, x28
00000000005cd9b8	b.ls	0x5cda48
00000000005cd9bc	ldr	x9, [x25]
00000000005cd9c0	ldrsb	w9, [x9, x28]
00000000005cd9c4	tbnz	w9, #0x1f, 0x5cd9d8
00000000005cd9c8	and	x9, x9, #0xff
00000000005cd9cc	add	x9, x20, x9, lsl #2
00000000005cd9d0	ldr	w9, [x9, #0x3c]
00000000005cd9d4	tbnz	w9, #0xa, 0x5cda10
00000000005cd9d8	sxtb	w8, w8
00000000005cd9dc	ldr	x9, [x25]
00000000005cd9e0	cmp	w8, #0x0
00000000005cd9e4	csel	x8, x9, x25, lt
00000000005cd9e8	ldrb	w9, [x8, x28]
00000000005cd9ec	cmp	w9, #0x2c
00000000005cd9f0	b.eq	0x5cda20
00000000005cd9f4	ldurb	w8, [x29, #-0x91]
00000000005cd9f8	sxtb	w9, w8
00000000005cd9fc	ldur	x10, [x29, #-0xa0]
00000000005cda00	cmp	w9, #0x0
00000000005cda04	csel	x8, x10, x8, lt
00000000005cda08	cbz	x8, 0x5cda2c
00000000005cda0c	b	0x5cda48
00000000005cda10	sxtb	w8, w8
00000000005cda14	ldr	x9, [x25]
00000000005cda18	cmp	w8, #0x0
00000000005cda1c	csel	x8, x9, x25, lt
00000000005cda20	ldrsb	w1, [x8, x28]
00000000005cda24	sub	x0, x29, #0xa8
00000000005cda28	bl	0x888d94 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE9push_backEc
00000000005cda2c	add	x28, x28, #0x1
00000000005cda30	ldrsb	w9, [x25, #0x17]
00000000005cda34	and	x8, x9, #0xff
00000000005cda38	tbnz	w9, #0x1f, 0x5cd9b0
00000000005cda3c	mov	x9, x25
00000000005cda40	cmp	x28, x8
00000000005cda44	b.lo	0x5cd9c0
00000000005cda48	ldurb	w8, [x29, #-0x79]
00000000005cda4c	sxtb	w9, w8
00000000005cda50	cmp	w9, #0x0
00000000005cda54	ldp	x10, x9, [x29, #-0x90]
00000000005cda58	csel	x26, x9, x8, lt
00000000005cda5c	sub	x8, x29, #0x90
00000000005cda60	csel	x20, x10, x8, lt
00000000005cda64	cmp	x26, #0x9
00000000005cda68	add	x28, sp, #0xe0
00000000005cda6c	b.lt	0x5cdce4
00000000005cda70	add	x25, x20, x26
00000000005cda74	mov	x23, #0x6870
00000000005cda78	movk	x23, #0x6e65, lsl #16
00000000005cda7c	movk	x23, #0x6c79, lsl #32
00000000005cda80	movk	x23, #0x6e65, lsl #48
00000000005cda84	mov	w27, #0x65
00000000005cda88	mov	x8, x26
00000000005cda8c	mov	x0, x20
; ... (truncated 516 instructions)
```

### `SNParentHydrideBridgedFusedRing::Compare2BridgesForCitation(SNParentHydrideBridgedFusedRing::BFRS_BRIDGE const&, SNParentHydrideBridgedFusedRing::BFRS_BRIDGE const&)`

- **符号原名**：`__ZN31SNParentHydrideBridgedFusedRing26Compare2BridgesForCitationERKNS_11BFRS_BRIDGEES2_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：622 行

```asm
00000000005bb3d0	stp	x28, x27, [sp, #-0x60]!
00000000005bb3d4	stp	x26, x25, [sp, #0x10]
00000000005bb3d8	stp	x24, x23, [sp, #0x20]
00000000005bb3dc	stp	x22, x21, [sp, #0x30]
00000000005bb3e0	stp	x20, x19, [sp, #0x40]
00000000005bb3e4	stp	x29, x30, [sp, #0x50]
00000000005bb3e8	add	x29, sp, #0x50
00000000005bb3ec	sub	sp, sp, #0x250
00000000005bb3f0	mov	x19, x1
00000000005bb3f4	mov	x20, x0
00000000005bb3f8	stp	xzr, xzr, [x29, #-0x70]
00000000005bb3fc	stur	xzr, [x29, #-0x60]
00000000005bb400	stp	xzr, xzr, [x29, #-0x88]
00000000005bb404	stur	xzr, [x29, #-0x78]
00000000005bb408	bl	__Z36GetRingFusionHeteroatomSeniorityPlusv
00000000005bb40c	mov	x21, x0
00000000005bb410	ldr	x0, [x20, #0xa8]
00000000005bb414	ldr	x8, [x0]
00000000005bb418	ldr	x8, [x8, #0x130]
00000000005bb41c	blr	x8
00000000005bb420	mov	x1, x0
00000000005bb424	sub	x0, x29, #0xe0
00000000005bb428	bl	__ZN5ccSetC1Ei
00000000005bb42c	ldr	x0, [x19, #0xa8]
00000000005bb430	ldr	x8, [x0]
00000000005bb434	ldr	x8, [x8, #0x130]
00000000005bb438	blr	x8
00000000005bb43c	mov	x1, x0
00000000005bb440	add	x0, sp, #0x168
00000000005bb444	bl	__ZN5ccSetC1Ei
00000000005bb448	ldr	x0, [x20, #0xa8]
00000000005bb44c	ldr	x8, [x0]
00000000005bb450	ldr	x8, [x8, #0x130]
00000000005bb454	blr	x8
00000000005bb458	sub	w2, w0, #0x1
00000000005bb45c	sub	x0, x29, #0xe0
00000000005bb460	mov	w1, #0x0
00000000005bb464	bl	__ZN5ccSet9FillRangeEii
00000000005bb468	ldr	x0, [x19, #0xa8]
00000000005bb46c	ldr	x8, [x0]
00000000005bb470	ldr	x8, [x8, #0x130]
00000000005bb474	blr	x8
00000000005bb478	sub	w2, w0, #0x1
00000000005bb47c	add	x0, sp, #0x168
00000000005bb480	mov	w1, #0x0
00000000005bb484	bl	__ZN5ccSet9FillRangeEii
00000000005bb488	ldr	x0, [x20, #0xa8]
00000000005bb48c	add	x8, sp, #0xb8
00000000005bb490	mov	w1, #0x6
00000000005bb494	mov	w2, #0x0
00000000005bb498	bl	__ZNK10ccMolecule14GetAtomsOfTypeEib
00000000005bb49c	add	x8, sp, #0x110
00000000005bb4a0	sub	x0, x29, #0xe0
00000000005bb4a4	add	x1, sp, #0xb8
00000000005bb4a8	bl	__ZNK5ccSetmiERKS_
00000000005bb4ac	ldr	x0, [x20, #0xa8]
00000000005bb4b0	add	x8, sp, #0x8
00000000005bb4b4	mov	w1, #0x6
00000000005bb4b8	mov	w2, #0x0
00000000005bb4bc	bl	__ZNK10ccMolecule14GetAtomsOfTypeEib
00000000005bb4c0	add	x8, sp, #0x60
00000000005bb4c4	sub	x0, x29, #0xe0
00000000005bb4c8	add	x1, sp, #0x8
00000000005bb4cc	bl	__ZNK5ccSetmiERKS_
00000000005bb4d0	add	x0, sp, #0x110
00000000005bb4d4	mov	w1, #-0x1
00000000005bb4d8	bl	__ZNK5ccSet7NextMemEi
00000000005bb4dc	mov	x22, x0
00000000005bb4e0	add	x0, sp, #0x60
00000000005bb4e4	bl	__ZN5ccSetD1Ev
00000000005bb4e8	add	x0, sp, #0x8
00000000005bb4ec	bl	__ZN5ccSetD1Ev
00000000005bb4f0	add	x0, sp, #0x110
00000000005bb4f4	bl	__ZN5ccSetD1Ev
00000000005bb4f8	add	x0, sp, #0xb8
00000000005bb4fc	bl	__ZN5ccSetD1Ev
00000000005bb500	cmn	w22, #0x1
00000000005bb504	b.eq	0x5bb658
00000000005bb508	add	x24, x21, #0x8
00000000005bb50c	sub	x8, x29, #0x70
00000000005bb510	add	x23, x8, #0x10
00000000005bb514	mov	x25, #0x7ffffffffffffffc
00000000005bb518	mov	x26, #0x3fffffffffffffff
00000000005bb51c	ldr	x0, [x20, #0xa8]
00000000005bb520	ldr	x8, [x0]
00000000005bb524	ldr	x8, [x8, #0x190]
00000000005bb528	mov	x1, x22
00000000005bb52c	blr	x8
00000000005bb530	ldr	x9, [x24]
00000000005bb534	cbz	x9, 0x5bb60c
00000000005bb538	ldr	w8, [x0, #0x14]
00000000005bb53c	mov	x27, x24
00000000005bb540	ldr	w10, [x9, #0x1c]
00000000005bb544	add	x11, x9, #0x8
00000000005bb548	cmp	w10, w8
00000000005bb54c	csel	x10, x11, x9, lt
00000000005bb550	csel	x27, x27, x9, lt
00000000005bb554	ldr	x9, [x10]
00000000005bb558	cbnz	x9, 0x5bb540
00000000005bb55c	cmp	x27, x24
00000000005bb560	b.eq	0x5bb60c
00000000005bb564	ldr	w9, [x27, #0x1c]
00000000005bb568	cmp	w8, w9
00000000005bb56c	b.lt	0x5bb60c
00000000005bb570	ldp	x9, x8, [x29, #-0x68]
00000000005bb574	cmp	x9, x8
00000000005bb578	b.eq	0x5bb58c
00000000005bb57c	ldr	w8, [x27, #0x20]
00000000005bb580	str	w8, [x9], #0x4
00000000005bb584	stur	x9, [x29, #-0x68]
00000000005bb588	b	0x5bb60c
00000000005bb58c	ldur	x0, [x29, #-0x70]
00000000005bb590	sub	x8, x9, x0
00000000005bb594	asr	x28, x8, #2
00000000005bb598	add	x10, x28, #0x1
00000000005bb59c	lsr	x11, x10, #62
00000000005bb5a0	cbnz	x11, 0x5bbc80
00000000005bb5a4	asr	x11, x8, #1
00000000005bb5a8	cmp	x11, x10
00000000005bb5ac	csel	x10, x11, x10, hi
00000000005bb5b0	cmp	x8, x25
00000000005bb5b4	csel	x1, x10, x26, lo
00000000005bb5b8	cbz	x1, 0x5bb5d0
00000000005bb5bc	mov	x0, x23
00000000005bb5c0	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIiEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
00000000005bb5c4	mov	x8, x0
00000000005bb5c8	ldp	x0, x9, [x29, #-0x70]
00000000005bb5cc	b	0x5bb5d4
00000000005bb5d0	mov	x8, #0x0
00000000005bb5d4	add	x10, x8, x28, lsl #2
00000000005bb5d8	ldr	w12, [x27, #0x20]
00000000005bb5dc	mov	x11, x10
00000000005bb5e0	str	w12, [x11], #0x4
00000000005bb5e4	cmp	x9, x0
00000000005bb5e8	b.eq	0x5bb5f8
00000000005bb5ec	ldr	w12, [x9, #-0x4]!
00000000005bb5f0	str	w12, [x10, #-0x4]!
00000000005bb5f4	b	0x5bb5e4
00000000005bb5f8	add	x8, x8, x1, lsl #2
00000000005bb5fc	stp	x10, x11, [x29, #-0x70]
00000000005bb600	stur	x8, [x29, #-0x60]
00000000005bb604	cbz	x0, 0x5bb60c
00000000005bb608	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005bb60c	ldr	x0, [x20, #0xa8]
00000000005bb610	add	x8, sp, #0xb8
00000000005bb614	mov	w1, #0x6
00000000005bb618	mov	w2, #0x0
00000000005bb61c	bl	__ZNK10ccMolecule14GetAtomsOfTypeEib
00000000005bb620	add	x8, sp, #0x110
00000000005bb624	sub	x0, x29, #0xe0
00000000005bb628	add	x1, sp, #0xb8
00000000005bb62c	bl	__ZNK5ccSetmiERKS_
00000000005bb630	add	x0, sp, #0x110
00000000005bb634	mov	x1, x22
00000000005bb638	bl	__ZNK5ccSet7NextMemEi
00000000005bb63c	mov	x22, x0
00000000005bb640	add	x0, sp, #0x110
00000000005bb644	bl	__ZN5ccSetD1Ev
00000000005bb648	add	x0, sp, #0xb8
00000000005bb64c	bl	__ZN5ccSetD1Ev
00000000005bb650	cmn	w22, #0x1
00000000005bb654	b.ne	0x5bb51c
00000000005bb658	ldr	x0, [x19, #0xa8]
00000000005bb65c	add	x8, sp, #0xb8
00000000005bb660	mov	w1, #0x6
00000000005bb664	mov	w2, #0x0
00000000005bb668	bl	__ZNK10ccMolecule14GetAtomsOfTypeEib
00000000005bb66c	add	x8, sp, #0x110
00000000005bb670	add	x0, sp, #0x168
00000000005bb674	add	x1, sp, #0xb8
00000000005bb678	bl	__ZNK5ccSetmiERKS_
00000000005bb67c	ldr	x0, [x19, #0xa8]
00000000005bb680	add	x8, sp, #0x8
00000000005bb684	mov	w1, #0x6
00000000005bb688	mov	w2, #0x0
00000000005bb68c	bl	__ZNK10ccMolecule14GetAtomsOfTypeEib
00000000005bb690	add	x8, sp, #0x60
00000000005bb694	add	x0, sp, #0x168
00000000005bb698	add	x1, sp, #0x8
00000000005bb69c	bl	__ZNK5ccSetmiERKS_
00000000005bb6a0	add	x0, sp, #0x110
00000000005bb6a4	mov	w1, #-0x1
00000000005bb6a8	bl	__ZNK5ccSet7NextMemEi
00000000005bb6ac	mov	x22, x0
00000000005bb6b0	add	x0, sp, #0x60
00000000005bb6b4	bl	__ZN5ccSetD1Ev
00000000005bb6b8	add	x0, sp, #0x8
00000000005bb6bc	bl	__ZN5ccSetD1Ev
00000000005bb6c0	add	x0, sp, #0x110
00000000005bb6c4	bl	__ZN5ccSetD1Ev
00000000005bb6c8	add	x0, sp, #0xb8
00000000005bb6cc	bl	__ZN5ccSetD1Ev
00000000005bb6d0	cmn	w22, #0x1
00000000005bb6d4	b.eq	0x5bb828
00000000005bb6d8	add	x23, x21, #0x8
00000000005bb6dc	sub	x8, x29, #0x88
00000000005bb6e0	add	x21, x8, #0x10
00000000005bb6e4	mov	x24, #0x7ffffffffffffffc
00000000005bb6e8	mov	x25, #0x3fffffffffffffff
00000000005bb6ec	ldr	x0, [x19, #0xa8]
00000000005bb6f0	ldr	x8, [x0]
00000000005bb6f4	ldr	x8, [x8, #0x190]
00000000005bb6f8	mov	x1, x22
00000000005bb6fc	blr	x8
00000000005bb700	ldr	x9, [x23]
00000000005bb704	cbz	x9, 0x5bb7dc
00000000005bb708	ldr	w8, [x0, #0x14]
00000000005bb70c	mov	x26, x23
00000000005bb710	ldr	w10, [x9, #0x1c]
00000000005bb714	add	x11, x9, #0x8
00000000005bb718	cmp	w10, w8
00000000005bb71c	csel	x10, x11, x9, lt
00000000005bb720	csel	x26, x26, x9, lt
00000000005bb724	ldr	x9, [x10]
00000000005bb728	cbnz	x9, 0x5bb710
00000000005bb72c	cmp	x26, x23
00000000005bb730	b.eq	0x5bb7dc
00000000005bb734	ldr	w9, [x26, #0x1c]
00000000005bb738	cmp	w8, w9
00000000005bb73c	b.lt	0x5bb7dc
00000000005bb740	ldp	x9, x8, [x29, #-0x80]
00000000005bb744	cmp	x9, x8
00000000005bb748	b.eq	0x5bb75c
00000000005bb74c	ldr	w8, [x26, #0x20]
00000000005bb750	str	w8, [x9], #0x4
00000000005bb754	stur	x9, [x29, #-0x80]
00000000005bb758	b	0x5bb7dc
00000000005bb75c	ldur	x0, [x29, #-0x88]
00000000005bb760	sub	x8, x9, x0
00000000005bb764	asr	x27, x8, #2
00000000005bb768	add	x10, x27, #0x1
00000000005bb76c	lsr	x11, x10, #62
00000000005bb770	cbnz	x11, 0x5bbc8c
00000000005bb774	asr	x11, x8, #1
00000000005bb778	cmp	x11, x10
00000000005bb77c	csel	x10, x11, x10, hi
00000000005bb780	cmp	x8, x24
00000000005bb784	csel	x1, x10, x25, lo
00000000005bb788	cbz	x1, 0x5bb7a0
00000000005bb78c	mov	x0, x21
00000000005bb790	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIiEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
00000000005bb794	mov	x8, x0
00000000005bb798	ldp	x0, x9, [x29, #-0x88]
00000000005bb79c	b	0x5bb7a4
00000000005bb7a0	mov	x8, #0x0
00000000005bb7a4	add	x10, x8, x27, lsl #2
00000000005bb7a8	ldr	w12, [x26, #0x20]
00000000005bb7ac	mov	x11, x10
00000000005bb7b0	str	w12, [x11], #0x4
00000000005bb7b4	cmp	x9, x0
; ... (truncated 372 instructions)
```

### `SNParentHydrideBridgedFusedRing::DissectChainByFragments(SNParentHydrideBridgedFusedRing::BFRS_BRIDGE&, ccSet const&, bool) const`

- **符号原名**：`__ZNK31SNParentHydrideBridgedFusedRing23DissectChainByFragmentsERNS_11BFRS_BRIDGEERK5ccSetb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：518 行

```asm
00000000005c83e4	stp	x28, x27, [sp, #-0x60]!
00000000005c83e8	stp	x26, x25, [sp, #0x10]
00000000005c83ec	stp	x24, x23, [sp, #0x20]
00000000005c83f0	stp	x22, x21, [sp, #0x30]
00000000005c83f4	stp	x20, x19, [sp, #0x40]
00000000005c83f8	stp	x29, x30, [sp, #0x50]
00000000005c83fc	add	x29, sp, #0x50
00000000005c8400	sub	sp, sp, #0x620
00000000005c8404	mov	x19, x3
00000000005c8408	mov	x25, x2
00000000005c840c	str	x1, [sp]
00000000005c8410	add	x24, x1, #0x160
00000000005c8414	str	x0, [sp, #0x28]
00000000005c8418	ldr	x22, [x0, #0x518]
00000000005c841c	add	x8, sp, #0x568
00000000005c8420	mov	x0, x22
00000000005c8424	mov	x1, x2
00000000005c8428	bl	__Z10ccAlpha_ABRK10ccMoleculeRK5ccSet
00000000005c842c	add	x8, sp, #0x510
00000000005c8430	mov	x0, x22
00000000005c8434	mov	x1, x24
00000000005c8438	bl	__Z14ccJoiningBondsRK10ccMoleculeRK5ccSet
00000000005c843c	add	x8, sp, #0x190
00000000005c8440	add	x0, sp, #0x568
00000000005c8444	add	x1, sp, #0x510
00000000005c8448	bl	__ZNK5ccSetmiERKS_
00000000005c844c	ldr	x8, [sp, #0x28]
00000000005c8450	add	x1, x8, #0x360
00000000005c8454	sub	x8, x29, #0xb0
00000000005c8458	add	x0, sp, #0x190
00000000005c845c	str	x1, [sp, #0x20]
00000000005c8460	bl	__ZNK5ccSetanERKS_
00000000005c8464	add	x0, sp, #0x190
00000000005c8468	bl	__ZN5ccSetD1Ev
00000000005c846c	add	x0, sp, #0x510
00000000005c8470	bl	__ZN5ccSetD1Ev
00000000005c8474	add	x0, sp, #0x568
00000000005c8478	bl	__ZN5ccSetD1Ev
00000000005c847c	mov	x0, x25
00000000005c8480	mov	w1, #-0x1
00000000005c8484	bl	__ZNK5ccSet7NextMemEi
00000000005c8488	str	w0, [sp, #0x50c]
00000000005c848c	add	x8, sp, #0x568
00000000005c8490	add	x1, sp, #0x50c
00000000005c8494	mov	x0, x22
00000000005c8498	bl	__Z10ccAlpha_ABRK10ccMoleculeRKi
00000000005c849c	add	x8, sp, #0x510
00000000005c84a0	mov	x0, x22
00000000005c84a4	mov	x1, x24
00000000005c84a8	bl	__Z14ccJoiningBondsRK10ccMoleculeRK5ccSet
00000000005c84ac	add	x8, sp, #0x190
00000000005c84b0	add	x0, sp, #0x568
00000000005c84b4	add	x1, sp, #0x510
00000000005c84b8	bl	__ZNK5ccSetanERKS_
00000000005c84bc	add	x0, sp, #0x190
00000000005c84c0	mov	w1, #-0x1
00000000005c84c4	bl	__ZNK5ccSet7NextMemEi
00000000005c84c8	mov	x26, x0
00000000005c84cc	add	x0, sp, #0x190
00000000005c84d0	bl	__ZN5ccSetD1Ev
00000000005c84d4	add	x0, sp, #0x510
00000000005c84d8	bl	__ZN5ccSetD1Ev
00000000005c84dc	add	x0, sp, #0x568
00000000005c84e0	bl	__ZN5ccSetD1Ev
00000000005c84e4	add	x0, sp, #0x568
00000000005c84e8	mov	x1, x25
00000000005c84ec	bl	__ZN5ccSetC1ERKS_
00000000005c84f0	ldr	w1, [sp, #0x50c]
00000000005c84f4	add	x0, sp, #0x568
00000000005c84f8	mov	w2, #0x0
00000000005c84fc	bl	__ZN5ccSet6SetMemEib
00000000005c8500	add	x0, sp, #0x510
00000000005c8504	mov	w1, #-0x1
00000000005c8508	bl	__ZN5ccSetC1Ei
00000000005c850c	str	xzr, [sp, #0x4f8]
00000000005c8510	str	xzr, [sp, #0x4f0]
00000000005c8514	str	xzr, [sp, #0x500]
00000000005c8518	ldr	x8, [sp]
00000000005c851c	ldr	w0, [x8, #0x1b4]
00000000005c8520	tbz	w0, #0x1f, 0x5c8534
00000000005c8524	mov	x0, x24
00000000005c8528	bl	__ZNK5ccSet14CountTotalBitsEv
00000000005c852c	ldr	x8, [sp]
00000000005c8530	str	w0, [x8, #0x1b4]
00000000005c8534	cmp	w0, #0x1
00000000005c8538	b.ne	0x5c8560
00000000005c853c	ldr	x10, [sp, #0x4f8]
00000000005c8540	ldr	x9, [sp, #0x500]
00000000005c8544	cmp	x10, x9
00000000005c8548	b.hs	0x5c85a4
00000000005c854c	add	x20, x10, #0x18
00000000005c8550	stp	xzr, xzr, [x10, #0x8]
00000000005c8554	str	xzr, [x10]
00000000005c8558	str	x20, [sp, #0x4f8]
00000000005c855c	b	0x5c8648
00000000005c8560	ldr	w23, [sp, #0x50c]
00000000005c8564	add	x8, sp, #0x190
00000000005c8568	mov	x0, x22
00000000005c856c	mov	x1, x24
00000000005c8570	bl	__Z14ccJoiningBondsRK10ccMoleculeRK5ccSet
00000000005c8574	add	x3, sp, #0x568
00000000005c8578	add	x4, sp, #0x190
00000000005c857c	add	x5, sp, #0x510
00000000005c8580	add	x6, sp, #0x4f0
00000000005c8584	mov	x0, x22
00000000005c8588	mov	x1, x23
00000000005c858c	mov	x2, x26
00000000005c8590	mov	x7, #0x0
00000000005c8594	bl	__Z9FindPathBRK10ccMoleculeiiRK5ccSetS4_RS2_PNSt3__16vectorINS7_IiNS6_9allocatorIiEEEENS8_ISA_EEEEPSA_
00000000005c8598	add	x0, sp, #0x190
00000000005c859c	bl	__ZN5ccSetD1Ev
00000000005c85a0	b	0x5c8704
00000000005c85a4	mov	x8, #-0x5555555555555556
00000000005c85a8	movk	x8, #0xaaa, lsl #48
00000000005c85ac	ldr	x11, [sp, #0x4f0]
00000000005c85b0	sub	x10, x10, x11
00000000005c85b4	asr	x10, x10, #3
00000000005c85b8	mov	x12, #-0x5555555555555556
00000000005c85bc	movk	x12, #0xaaab
00000000005c85c0	mul	x20, x10, x12
00000000005c85c4	add	x10, x20, #0x1
00000000005c85c8	cmp	x10, x8
00000000005c85cc	b.hi	0x5c8a98
00000000005c85d0	add	x13, sp, #0x4f0
00000000005c85d4	add	x0, x13, #0x10
00000000005c85d8	sub	x9, x9, x11
00000000005c85dc	asr	x9, x9, #3
00000000005c85e0	mul	x9, x9, x12
00000000005c85e4	lsl	x11, x9, #1
00000000005c85e8	cmp	x11, x10
00000000005c85ec	csel	x10, x11, x10, hi
00000000005c85f0	mov	x11, #0x5555555555555555
00000000005c85f4	movk	x11, #0x555, lsl #48
00000000005c85f8	cmp	x9, x11
00000000005c85fc	csel	x1, x10, x8, lo
00000000005c8600	str	x0, [sp, #0x1b0]
00000000005c8604	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorINS_6vectorIiNS1_IiEEEEEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS8_m
00000000005c8608	mov	w8, #0x18
00000000005c860c	madd	x9, x20, x8, x0
00000000005c8610	stp	x0, x9, [sp, #0x190]
00000000005c8614	madd	x8, x1, x8, x0
00000000005c8618	stp	x9, x8, [sp, #0x1a0]
00000000005c861c	stp	xzr, xzr, [x9, #0x8]
00000000005c8620	str	xzr, [x9]
00000000005c8624	ldr	x8, [sp, #0x1a0]
00000000005c8628	add	x8, x8, #0x18
00000000005c862c	str	x8, [sp, #0x1a0]
00000000005c8630	add	x0, sp, #0x4f0
00000000005c8634	add	x1, sp, #0x190
00000000005c8638	bl	__ZNSt3__16vectorINS0_IiNS_9allocatorIiEEEENS1_IS3_EEE26__swap_out_circular_bufferERNS_14__split_bufferIS3_RS4_EE
00000000005c863c	add	x0, sp, #0x190
00000000005c8640	bl	__ZNSt3__114__split_bufferINS_6vectorIiNS_9allocatorIiEEEERNS2_IS4_EEED2Ev
00000000005c8644	ldr	x20, [sp, #0x4f8]
00000000005c8648	mov	x0, x24
00000000005c864c	mov	w1, #-0x1
00000000005c8650	bl	__ZNK5ccSet7NextMemEi
00000000005c8654	mov	x23, x0
00000000005c8658	mov	x8, x20
00000000005c865c	ldr	x11, [x8, #-0x8]!
00000000005c8660	ldur	x10, [x8, #-0x8]
00000000005c8664	cmp	x10, x11
00000000005c8668	b.hs	0x5c8678
00000000005c866c	str	w23, [x10], #0x4
00000000005c8670	stur	x10, [x20, #-0x10]
00000000005c8674	b	0x5c8704
00000000005c8678	sub	x9, x20, #0x18
00000000005c867c	ldr	x0, [x9]
00000000005c8680	sub	x12, x10, x0
00000000005c8684	asr	x21, x12, #2
00000000005c8688	add	x12, x21, #0x1
00000000005c868c	lsr	x13, x12, #62
00000000005c8690	cbnz	x13, 0x5c8aa4
00000000005c8694	mov	x9, #0x7ffffffffffffffc
00000000005c8698	sub	x11, x11, x0
00000000005c869c	asr	x13, x11, #1
00000000005c86a0	cmp	x13, x12
00000000005c86a4	csel	x12, x13, x12, hi
00000000005c86a8	cmp	x11, x9
00000000005c86ac	mov	x9, #0x3fffffffffffffff
00000000005c86b0	csel	x1, x12, x9, lo
00000000005c86b4	cbz	x1, 0x5c86cc
00000000005c86b8	mov	x0, x8
00000000005c86bc	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIiEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
00000000005c86c0	mov	x8, x0
00000000005c86c4	ldp	x0, x10, [x20, #-0x18]
00000000005c86c8	b	0x5c86d0
00000000005c86cc	mov	x8, #0x0
00000000005c86d0	add	x9, x8, x21, lsl #2
00000000005c86d4	add	x8, x8, x1, lsl #2
00000000005c86d8	mov	x11, x9
00000000005c86dc	str	w23, [x11], #0x4
00000000005c86e0	cmp	x10, x0
00000000005c86e4	b.eq	0x5c86f4
00000000005c86e8	ldr	w12, [x10, #-0x4]!
00000000005c86ec	str	w12, [x9, #-0x4]!
00000000005c86f0	b	0x5c86e0
00000000005c86f4	stp	x9, x11, [x20, #-0x18]
00000000005c86f8	stur	x8, [x20, #-0x8]
00000000005c86fc	cbz	x0, 0x5c8704
00000000005c8700	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005c8704	ldr	x8, [sp, #0x4f0]
00000000005c8708	ldr	x9, [sp, #0x4f8]
00000000005c870c	subs	x9, x9, x8
00000000005c8710	ccmp	x9, #0x18, #0x0, ne
00000000005c8714	b.ne	0x5c8a44
00000000005c8718	ldp	x21, x20, [x8]
00000000005c871c	ldr	x8, [sp]
00000000005c8720	ldr	w0, [x8, #0x1b4]
00000000005c8724	tbz	w0, #0x1f, 0x5c8738
00000000005c8728	mov	x0, x24
00000000005c872c	bl	__ZNK5ccSet14CountTotalBitsEv
00000000005c8730	ldr	x8, [sp]
00000000005c8734	str	w0, [x8, #0x1b4]
00000000005c8738	sub	x8, x20, x21
00000000005c873c	asr	x8, x8, #2
00000000005c8740	cmp	x8, w0, sxtw
00000000005c8744	b.ne	0x5c8a44
00000000005c8748	mov	w25, #0x0
00000000005c874c	ldr	x21, [sp, #0x4f0]
00000000005c8750	add	x8, sp, #0x190
00000000005c8754	add	x24, x8, #0x160
00000000005c8758	add	x10, x8, #0x1b8
00000000005c875c	add	x26, x8, #0x268
00000000005c8760	ldr	x8, [sp]
00000000005c8764	add	x9, x8, #0x2c0
00000000005c8768	stp	x9, x10, [sp, #0x10]
00000000005c876c	add	x8, x8, #0x80
00000000005c8770	str	x8, [sp, #0x8]
00000000005c8774	add	x0, sp, #0x498
00000000005c8778	mov	w1, #-0x1
00000000005c877c	bl	__ZN5ccSetC1Ei
00000000005c8780	sxtw	x20, w25
00000000005c8784	ldp	x8, x9, [x21]
00000000005c8788	sub	x9, x9, x8
00000000005c878c	cmp	x20, x9, asr #2
00000000005c8790	b.hs	0x5c8814
00000000005c8794	ldr	w9, [sp, #0x4e8]
00000000005c8798	cmn	w9, #0x1
00000000005c879c	b.eq	0x5c87ec
00000000005c87a0	tbnz	w19, #0x0, 0x5c87ec
00000000005c87a4	ldr	w1, [x8, x20, lsl #2]
00000000005c87a8	ldr	x8, [x22]
00000000005c87ac	ldr	x8, [x8, #0x198]
00000000005c87b0	mov	x0, x22
00000000005c87b4	blr	x8
00000000005c87b8	ldr	w23, [x0, #0x14]
00000000005c87bc	add	x0, sp, #0x498
00000000005c87c0	mov	w1, #-0x1
00000000005c87c4	bl	__ZNK5ccSet7NextMemEi
00000000005c87c8	mov	x1, x0
; ... (truncated 268 instructions)
```

### `SNParentHydrideBridgedFusedRing::ParseBranches(ccSet const&, SNParentHydrideBridgedFusedRing::BFRS_BRIDGE&, std::__1::vector<SNParentHydrideBridgedFusedRing::BFRS_BRIDGE, std::__1::allocator<SNParentHydrideBridgedFusedRing::BFRS_BRIDGE>>&, int, bool) const`

- **符号原名**：`__ZNK31SNParentHydrideBridgedFusedRing13ParseBranchesERK5ccSetRNS_11BFRS_BRIDGEERNSt3__16vectorIS3_NS5_9allocatorIS3_EEEEib`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：496 行

```asm
00000000005c8f04	stp	x28, x27, [sp, #-0x60]!
00000000005c8f08	stp	x26, x25, [sp, #0x10]
00000000005c8f0c	stp	x24, x23, [sp, #0x20]
00000000005c8f10	stp	x22, x21, [sp, #0x30]
00000000005c8f14	stp	x20, x19, [sp, #0x40]
00000000005c8f18	stp	x29, x30, [sp, #0x50]
00000000005c8f1c	add	x29, sp, #0x50
00000000005c8f20	sub	sp, sp, #0x8c0
00000000005c8f24	mov	x19, x5
00000000005c8f28	mov	x25, x4
00000000005c8f2c	str	x3, [sp, #0x10]
00000000005c8f30	str	x2, [sp]
00000000005c8f34	mov	x22, x1
00000000005c8f38	mov	x21, x0
00000000005c8f3c	ldr	x23, [x0, #0x518]
00000000005c8f40	add	x8, sp, #0x20
00000000005c8f44	mov	x0, x23
00000000005c8f48	bl	__Z10ccAlpha_ABRK10ccMoleculeRK5ccSet
00000000005c8f4c	add	x8, sp, #0x808
00000000005c8f50	mov	x0, x23
00000000005c8f54	mov	x1, x22
00000000005c8f58	bl	__Z14ccJoiningBondsRK10ccMoleculeRK5ccSet
00000000005c8f5c	add	x8, sp, #0x4a0
00000000005c8f60	add	x0, sp, #0x20
00000000005c8f64	add	x1, sp, #0x808
00000000005c8f68	bl	__ZNK5ccSetmiERKS_
00000000005c8f6c	add	x1, x21, #0x360
00000000005c8f70	sub	x8, x29, #0xb0
00000000005c8f74	add	x0, sp, #0x4a0
00000000005c8f78	bl	__ZNK5ccSetanERKS_
00000000005c8f7c	add	x0, sp, #0x4a0
00000000005c8f80	bl	__ZN5ccSetD1Ev
00000000005c8f84	add	x0, sp, #0x808
00000000005c8f88	bl	__ZN5ccSetD1Ev
00000000005c8f8c	add	x0, sp, #0x20
00000000005c8f90	bl	__ZN5ccSetD1Ev
00000000005c8f94	add	x8, sp, #0x4a0
00000000005c8f98	sub	x1, x29, #0xb0
00000000005c8f9c	mov	x0, x23
00000000005c8fa0	bl	__Z10ccAlpha_BARK10ccMoleculeRK5ccSet
00000000005c8fa4	add	x8, sp, #0x808
00000000005c8fa8	add	x0, sp, #0x4a0
00000000005c8fac	mov	x1, x22
00000000005c8fb0	bl	__ZNK5ccSetanERKS_
00000000005c8fb4	add	x0, sp, #0x4a0
00000000005c8fb8	bl	__ZN5ccSetD1Ev
00000000005c8fbc	ldr	w0, [sp, #0x85c]
00000000005c8fc0	tbz	w0, #0x1f, 0x5c8fd0
00000000005c8fc4	add	x0, sp, #0x808
00000000005c8fc8	bl	__ZNK5ccSet14CountTotalBitsEv
00000000005c8fcc	str	w0, [sp, #0x85c]
00000000005c8fd0	cmp	w0, #0x3
00000000005c8fd4	str	x23, [sp, #0x8]
00000000005c8fd8	b.le	0x5c90a8
00000000005c8fdc	add	x0, sp, #0x7b0
00000000005c8fe0	mov	w1, #-0x1
00000000005c8fe4	bl	__ZN5ccSetC1Ei
00000000005c8fe8	add	x0, sp, #0x808
00000000005c8fec	mov	w1, #-0x1
00000000005c8ff0	bl	__ZNK5ccSet7NextMemEi
00000000005c8ff4	mov	w20, w25
00000000005c8ff8	str	w0, [sp, #0x7ac]
00000000005c8ffc	cmn	w0, #0x1
00000000005c9000	b.eq	0x5c9070
00000000005c9004	add	x8, sp, #0x20
00000000005c9008	add	x1, sp, #0x7ac
00000000005c900c	mov	x0, x23
00000000005c9010	bl	__Z10ccAlpha_AARK10ccMoleculeRKi
00000000005c9014	add	x8, sp, #0x4a0
00000000005c9018	add	x0, sp, #0x20
00000000005c901c	mov	x1, x22
00000000005c9020	bl	__ZNK5ccSetanERKS_
00000000005c9024	add	x0, sp, #0x20
00000000005c9028	bl	__ZN5ccSetD1Ev
00000000005c902c	ldr	w0, [sp, #0x4f4]
00000000005c9030	tbz	w0, #0x1f, 0x5c9040
00000000005c9034	add	x0, sp, #0x4a0
00000000005c9038	bl	__ZNK5ccSet14CountTotalBitsEv
00000000005c903c	str	w0, [sp, #0x4f4]
00000000005c9040	cmp	w0, #0x1
00000000005c9044	b.ne	0x5c9058
00000000005c9048	ldr	w1, [sp, #0x7ac]
00000000005c904c	add	x0, sp, #0x7b0
00000000005c9050	mov	w2, #0x1
00000000005c9054	bl	__ZN5ccSet6SetMemEib
00000000005c9058	add	x0, sp, #0x4a0
00000000005c905c	bl	__ZN5ccSetD1Ev
00000000005c9060	ldr	w1, [sp, #0x7ac]
00000000005c9064	add	x0, sp, #0x808
00000000005c9068	bl	__ZNK5ccSet7NextMemEi
00000000005c906c	b	0x5c8ff8
00000000005c9070	ldr	w0, [sp, #0x804]
00000000005c9074	tbz	w0, #0x1f, 0x5c9084
00000000005c9078	add	x0, sp, #0x7b0
00000000005c907c	bl	__ZNK5ccSet14CountTotalBitsEv
00000000005c9080	str	w0, [sp, #0x804]
00000000005c9084	cmp	w0, #0x2
00000000005c9088	b.ne	0x5c90d0
00000000005c908c	add	x0, sp, #0x808
00000000005c9090	add	x1, sp, #0x7b0
00000000005c9094	bl	__ZN5ccSetaSERKS_
00000000005c9098	add	x0, sp, #0x7b0
00000000005c909c	bl	__ZN5ccSetD1Ev
00000000005c90a0	ldr	w0, [sp, #0x85c]
00000000005c90a4	b	0x5c9398
00000000005c90a8	tbz	w0, #0x1f, 0x5c90b8
00000000005c90ac	add	x0, sp, #0x808
00000000005c90b0	bl	__ZNK5ccSet14CountTotalBitsEv
00000000005c90b4	str	w0, [sp, #0x85c]
00000000005c90b8	cmp	w0, #0x3
00000000005c90bc	b.ne	0x5c9398
00000000005c90c0	ldr	w26, [x22, #0x54]
00000000005c90c4	tbnz	w26, #0x1f, 0x5c936c
00000000005c90c8	mov	w0, #0x3
00000000005c90cc	b	0x5c9390
00000000005c90d0	add	x0, sp, #0x7b0
00000000005c90d4	mov	w1, #-0x1
00000000005c90d8	bl	__ZNK5ccSet7NextMemEi
00000000005c90dc	mov	x25, x0
00000000005c90e0	add	x8, sp, #0x4a0
00000000005c90e4	add	x26, x8, #0x160
00000000005c90e8	add	x27, x8, #0x2d8
00000000005c90ec	mov	x24, #0x8ba3
00000000005c90f0	movk	x24, #0xba2e, lsl #16
00000000005c90f4	movk	x24, #0xa2e8, lsl #32
00000000005c90f8	movk	x24, #0x2e8b, lsl #48
00000000005c90fc	cmn	w25, #0x1
00000000005c9100	b.eq	0x5c9098
00000000005c9104	add	x0, sp, #0x7b0
00000000005c9108	mov	w1, #-0x1
00000000005c910c	bl	__ZNK5ccSet7NextMemEi
00000000005c9110	mov	x28, x0
00000000005c9114	str	w25, [sp, #0x1c]
00000000005c9118	cmn	w28, #0x1
00000000005c911c	b.eq	0x5c9358
00000000005c9120	cmp	w28, w25
00000000005c9124	b.le	0x5c9344
00000000005c9128	add	x0, sp, #0x4a0
00000000005c912c	bl	__ZN31SNParentHydrideBridgedFusedRing11BFRS_BRIDGEC2Ev
00000000005c9130	str	xzr, [sp, #0x490]
00000000005c9134	str	xzr, [sp, #0x488]
00000000005c9138	str	xzr, [sp, #0x498]
00000000005c913c	mov	x0, x23
00000000005c9140	mov	w1, #0x20
00000000005c9144	mov	w2, #0x10
00000000005c9148	mov	w3, #0x0
00000000005c914c	mov	x4, #0x0
00000000005c9150	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
00000000005c9154	add	x3, sp, #0x488
00000000005c9158	mov	x1, x25
00000000005c915c	mov	x2, x28
00000000005c9160	mov	x4, #0x0
00000000005c9164	bl	__ZNK5ccAdj11FindPath_AAEiiRNSt3__16vectorIiNS0_9allocatorIiEEEEPK5ccSet
00000000005c9168	mov	x25, x22
00000000005c916c	ldr	x9, [sp, #0x490]
00000000005c9170	ldr	x8, [sp, #0x488]
00000000005c9174	cmp	x9, x8
00000000005c9178	b.eq	0x5c91a8
00000000005c917c	mov	x22, #0x0
00000000005c9180	ldr	w1, [x8, x22, lsl #2]
00000000005c9184	mov	x0, x26
00000000005c9188	mov	w2, #0x1
00000000005c918c	bl	__ZN5ccSet6SetMemEib
00000000005c9190	add	x22, x22, #0x1
00000000005c9194	ldr	x9, [sp, #0x490]
00000000005c9198	ldr	x8, [sp, #0x488]
00000000005c919c	sub	x9, x9, x8
00000000005c91a0	cmp	x22, x9, asr #2
00000000005c91a4	b.lo	0x5c9180
00000000005c91a8	add	x0, sp, #0x430
00000000005c91ac	mov	w1, #-0x1
00000000005c91b0	bl	__ZN5ccSetC1Ei
00000000005c91b4	add	x0, sp, #0x430
00000000005c91b8	ldr	w1, [sp, #0x1c]
00000000005c91bc	mov	w2, #0x1
00000000005c91c0	bl	__ZN5ccSet6SetMemEib
00000000005c91c4	add	x0, sp, #0x430
00000000005c91c8	mov	x1, x28
00000000005c91cc	mov	w2, #0x1
00000000005c91d0	bl	__ZN5ccSet6SetMemEib
00000000005c91d4	add	x1, sp, #0x4a0
00000000005c91d8	add	x2, sp, #0x430
00000000005c91dc	mov	x0, x21
00000000005c91e0	mov	x3, x19
00000000005c91e4	bl	__ZNK31SNParentHydrideBridgedFusedRing23DissectChainByFragmentsERNS_11BFRS_BRIDGEERK5ccSetb
00000000005c91e8	add	x8, sp, #0x3d8
00000000005c91ec	mov	x22, x25
00000000005c91f0	mov	x0, x25
00000000005c91f4	mov	x1, x26
00000000005c91f8	bl	__ZNK5ccSetmiERKS_
00000000005c91fc	add	x8, sp, #0x20
00000000005c9200	mov	x0, x23
00000000005c9204	mov	x1, x22
00000000005c9208	bl	__Z14ccJoiningBondsRK10ccMoleculeRK5ccSet
00000000005c920c	add	x8, sp, #0x328
00000000005c9210	mov	x0, x23
00000000005c9214	mov	x1, x26
00000000005c9218	bl	__Z14ccJoiningBondsRK10ccMoleculeRK5ccSet
00000000005c921c	add	x8, sp, #0x380
00000000005c9220	add	x0, sp, #0x20
00000000005c9224	add	x1, sp, #0x328
00000000005c9228	bl	__ZNK5ccSetmiERKS_
00000000005c922c	add	x0, sp, #0x328
00000000005c9230	bl	__ZN5ccSetD1Ev
00000000005c9234	add	x0, sp, #0x20
00000000005c9238	bl	__ZN5ccSetD1Ev
00000000005c923c	str	xzr, [sp, #0x330]
00000000005c9240	str	xzr, [sp, #0x328]
00000000005c9244	str	xzr, [sp, #0x338]
00000000005c9248	ldr	x0, [x21, #0x518]
00000000005c924c	add	x1, sp, #0x3d8
00000000005c9250	add	x2, sp, #0x380
00000000005c9254	add	x3, sp, #0x328
00000000005c9258	bl	__Z13GetAtomGroupsRK10ccMoleculeRK5ccSetS4_RNSt3__16vectorIS2_NS5_9allocatorIS2_EEEE
00000000005c925c	ldr	x8, [sp, #0x330]
00000000005c9260	ldr	x9, [sp, #0x328]
00000000005c9264	cmp	x8, x9
00000000005c9268	b.eq	0x5c92f4
00000000005c926c	mov	x22, #0x0
00000000005c9270	mov	x23, #0x0
00000000005c9274	add	x0, sp, #0x20
00000000005c9278	bl	__ZN31SNParentHydrideBridgedFusedRing11BFRS_BRIDGEC2Ev
00000000005c927c	ldr	x8, [sp, #0x328]
00000000005c9280	add	x1, x8, x22
00000000005c9284	add	w8, w20, w23
00000000005c9288	add	w4, w8, #0x1
00000000005c928c	add	x2, sp, #0x20
00000000005c9290	mov	x0, x21
00000000005c9294	mov	x3, x27
00000000005c9298	mov	x5, x19
00000000005c929c	bl	__ZNK31SNParentHydrideBridgedFusedRing13ParseBranchesERK5ccSetRNS_11BFRS_BRIDGEERNSt3__16vectorIS3_NS5_9allocatorIS3_EEEEib
00000000005c92a0	ldr	x8, [sp, #0x778]
00000000005c92a4	ldr	x9, [sp, #0x780]
00000000005c92a8	cmp	x8, x9
00000000005c92ac	b.ne	0x5c92bc
00000000005c92b0	add	x1, sp, #0x20
00000000005c92b4	mov	x0, x27
00000000005c92b8	bl	__ZNSt3__16vectorIN31SNParentHydrideBridgedFusedRing11BFRS_BRIDGEENS_9allocatorIS2_EEE9push_backB8ue170006ERKS2_
00000000005c92bc	add	x0, sp, #0x20
00000000005c92c0	bl	__ZN31SNParentHydrideBridgedFusedRing11BFRS_BRIDGED2Ev
00000000005c92c4	add	x23, x23, #0x1
00000000005c92c8	ldr	x8, [sp, #0x330]
00000000005c92cc	ldr	x9, [sp, #0x328]
00000000005c92d0	sub	x8, x8, x9
00000000005c92d4	asr	x8, x8, #3
00000000005c92d8	mul	x8, x8, x24
00000000005c92dc	add	x22, x22, #0x58
00000000005c92e0	cmp	x8, x23
00000000005c92e4	b.hi	0x5c9274
00000000005c92e8	add	w20, w20, w23
; ... (truncated 246 instructions)
```

### `SNParentHydrideBridgedFusedRing::Compare2BridgeCombis(SNParentHydrideBridgedFusedRing::BFRS_BRIDGE const&, SNParentHydrideBridgedFusedRing::BFRS_BRIDGE const&)`

- **符号原名**：`__ZN31SNParentHydrideBridgedFusedRing20Compare2BridgeCombisERKNS_11BFRS_BRIDGEES2_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：310 行

```asm
00000000005c78c8	sub	sp, sp, #0xd0
00000000005c78cc	stp	x28, x27, [sp, #0x70]
00000000005c78d0	stp	x26, x25, [sp, #0x80]
00000000005c78d4	stp	x24, x23, [sp, #0x90]
00000000005c78d8	stp	x22, x21, [sp, #0xa0]
00000000005c78dc	stp	x20, x19, [sp, #0xb0]
00000000005c78e0	stp	x29, x30, [sp, #0xc0]
00000000005c78e4	add	x29, sp, #0xc0
00000000005c78e8	mov	x20, x1
00000000005c78ec	mov	x19, x0
00000000005c78f0	ldr	w22, [x0, #0x78]
00000000005c78f4	add	x1, x0, #0x80
00000000005c78f8	add	x0, sp, #0x50
00000000005c78fc	bl	__ZNSt3__13mapIiNS_6vectorIiNS_9allocatorIiEEEENS_4lessIiEENS2_INS_4pairIKiS4_EEEEEC2B8ue170006ERKSB_
00000000005c7900	add	x1, x20, #0x80
00000000005c7904	add	x0, sp, #0x38
00000000005c7908	bl	__ZNSt3__13mapIiNS_6vectorIiNS_9allocatorIiEEEENS_4lessIiEENS2_INS_4pairIKiS4_EEEEEC2B8ue170006ERKSB_
00000000005c790c	ldr	x8, [x19, #0x2e0]
00000000005c7910	ldr	x27, [x19, #0x2d8]
00000000005c7914	cmp	x8, x27
00000000005c7918	b.eq	0x5c79a8
00000000005c791c	mov	x24, #0x0
00000000005c7920	mov	w23, #0x0
00000000005c7924	mov	w25, #0x1b4
00000000005c7928	mov	x26, #0xa3a1
00000000005c792c	movk	x26, #0x5f02, lsl #16
00000000005c7930	movk	x26, #0xfd5c, lsl #32
00000000005c7934	movk	x26, #0xa3a0, lsl #48
00000000005c7938	add	x8, x27, x25
00000000005c793c	sub	x9, x8, #0x13c
00000000005c7940	ldr	w28, [x9]
00000000005c7944	ldr	w21, [x8]
00000000005c7948	tbz	w21, #0x1f, 0x5c7960
00000000005c794c	sub	x0, x8, #0x54
00000000005c7950	bl	__ZNK5ccSet14CountTotalBitsEv
00000000005c7954	mov	x21, x0
00000000005c7958	str	w0, [x27, x25]
00000000005c795c	ldr	x27, [x19, #0x2d8]
00000000005c7960	add	x8, x27, x25
00000000005c7964	sub	x9, x8, #0x134
00000000005c7968	ldr	x1, [x9]
00000000005c796c	sub	x2, x8, #0x12c
00000000005c7970	add	x0, sp, #0x50
00000000005c7974	bl	__ZNSt3__13mapIiNS_6vectorIiNS_9allocatorIiEEEENS_4lessIiEENS2_INS_4pairIKiS4_EEEEE6insertB8ue170006INS_20__map_const_iteratorINS_21__tree_const_iteratorINS_12__value_typeIiS4_EEPNS_11__tree_nodeISG_PvEElEEEEEEvT_SN_
00000000005c7978	add	w22, w28, w22
00000000005c797c	add	w23, w21, w23
00000000005c7980	add	x24, x24, #0x1
00000000005c7984	ldr	x8, [x19, #0x2e0]
00000000005c7988	ldr	x27, [x19, #0x2d8]
00000000005c798c	sub	x8, x8, x27
00000000005c7990	asr	x8, x8, #3
00000000005c7994	mul	x8, x8, x26
00000000005c7998	add	x25, x25, #0x308
00000000005c799c	cmp	x8, x24
00000000005c79a0	b.hi	0x5c7938
00000000005c79a4	b	0x5c79ac
00000000005c79a8	mov	w23, #0x0
00000000005c79ac	ldr	w25, [x20, #0x78]
00000000005c79b0	ldr	x8, [x20, #0x2e0]
00000000005c79b4	ldr	x26, [x20, #0x2d8]
00000000005c79b8	mov	x9, #0xa3a1
00000000005c79bc	movk	x9, #0x5f02, lsl #16
00000000005c79c0	movk	x9, #0xfd5c, lsl #32
00000000005c79c4	movk	x9, #0xa3a0, lsl #48
00000000005c79c8	subs	x8, x8, x26
00000000005c79cc	b.eq	0x5c7a64
00000000005c79d0	str	x19, [sp]
00000000005c79d4	mov	x27, #0x0
00000000005c79d8	mov	w24, #0x0
00000000005c79dc	mov	w28, #0x1b4
00000000005c79e0	add	x8, x26, x28
00000000005c79e4	sub	x9, x8, #0x13c
00000000005c79e8	ldr	w19, [x9]
00000000005c79ec	ldr	w21, [x8]
00000000005c79f0	tbz	w21, #0x1f, 0x5c7a08
00000000005c79f4	sub	x0, x8, #0x54
00000000005c79f8	bl	__ZNK5ccSet14CountTotalBitsEv
00000000005c79fc	mov	x21, x0
00000000005c7a00	str	w0, [x26, x28]
00000000005c7a04	ldr	x26, [x20, #0x2d8]
00000000005c7a08	add	x8, x26, x28
00000000005c7a0c	sub	x9, x8, #0x134
00000000005c7a10	ldr	x1, [x9]
00000000005c7a14	sub	x2, x8, #0x12c
00000000005c7a18	add	x0, sp, #0x38
00000000005c7a1c	bl	__ZNSt3__13mapIiNS_6vectorIiNS_9allocatorIiEEEENS_4lessIiEENS2_INS_4pairIKiS4_EEEEE6insertB8ue170006INS_20__map_const_iteratorINS_21__tree_const_iteratorINS_12__value_typeIiS4_EEPNS_11__tree_nodeISG_PvEElEEEEEEvT_SN_
00000000005c7a20	add	w25, w19, w25
00000000005c7a24	add	w24, w21, w24
00000000005c7a28	add	x27, x27, #0x1
00000000005c7a2c	ldr	x8, [x20, #0x2e0]
00000000005c7a30	ldr	x26, [x20, #0x2d8]
00000000005c7a34	sub	x8, x8, x26
00000000005c7a38	asr	x8, x8, #3
00000000005c7a3c	mov	x9, #0xa3a1
00000000005c7a40	movk	x9, #0x5f02, lsl #16
00000000005c7a44	movk	x9, #0xfd5c, lsl #32
00000000005c7a48	movk	x9, #0xa3a0, lsl #48
00000000005c7a4c	mul	x8, x8, x9
00000000005c7a50	add	x28, x28, #0x308
00000000005c7a54	cmp	x8, x27
00000000005c7a58	b.hi	0x5c79e0
00000000005c7a5c	ldr	x19, [sp]
00000000005c7a60	b	0x5c7a70
00000000005c7a64	mov	w24, #0x0
00000000005c7a68	asr	x8, x8, #3
00000000005c7a6c	mul	x8, x8, x9
00000000005c7a70	cmp	w22, w25
00000000005c7a74	b.lt	0x5c7ab4
00000000005c7a78	b.gt	0x5c7ac0
00000000005c7a7c	ldr	x9, [x19, #0x2e0]
00000000005c7a80	ldr	x10, [x19, #0x2d8]
00000000005c7a84	sub	x9, x9, x10
00000000005c7a88	asr	x9, x9, #3
00000000005c7a8c	mov	x10, #0xa3a1
00000000005c7a90	movk	x10, #0x5f02, lsl #16
00000000005c7a94	movk	x10, #0xfd5c, lsl #32
00000000005c7a98	movk	x10, #0xa3a0, lsl #48
00000000005c7a9c	mul	x9, x9, x10
00000000005c7aa0	cmp	x9, x8
00000000005c7aa4	b.lo	0x5c7ab4
00000000005c7aa8	b.hi	0x5c7ac0
00000000005c7aac	cmp	w23, w24
00000000005c7ab0	b.ge	0x5c7abc
00000000005c7ab4	mov	w19, #0x0
00000000005c7ab8	b	0x5c7ac4
00000000005c7abc	b.le	0x5c7b00
00000000005c7ac0	mov	w19, #0x1
00000000005c7ac4	ldr	x1, [sp, #0x40]
00000000005c7ac8	add	x0, sp, #0x38
00000000005c7acc	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_6vectorIiNS_9allocatorIiEEEEEENS_19__map_value_compareIiS6_NS_4lessIiEELb1EEENS3_IS6_EEE7destroyEPNS_11__tree_nodeIS6_PvEE
00000000005c7ad0	ldr	x1, [sp, #0x58]
00000000005c7ad4	add	x0, sp, #0x50
00000000005c7ad8	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_6vectorIiNS_9allocatorIiEEEEEENS_19__map_value_compareIiS6_NS_4lessIiEELb1EEENS3_IS6_EEE7destroyEPNS_11__tree_nodeIS6_PvEE
00000000005c7adc	mov	x0, x19
00000000005c7ae0	ldp	x29, x30, [sp, #0xc0]
00000000005c7ae4	ldp	x20, x19, [sp, #0xb0]
00000000005c7ae8	ldp	x22, x21, [sp, #0xa0]
00000000005c7aec	ldp	x24, x23, [sp, #0x90]
00000000005c7af0	ldp	x26, x25, [sp, #0x80]
00000000005c7af4	ldp	x28, x27, [sp, #0x70]
00000000005c7af8	add	sp, sp, #0xd0
00000000005c7afc	ret
00000000005c7b00	ldr	x23, [sp, #0x50]
00000000005c7b04	add	x8, sp, #0x50
00000000005c7b08	add	x20, x8, #0x8
00000000005c7b0c	cmp	x23, x20
00000000005c7b10	b.eq	0x5c7d2c
00000000005c7b14	ldr	x21, [sp, #0x38]
00000000005c7b18	add	x8, sp, #0x38
00000000005c7b1c	add	x22, x8, #0x8
00000000005c7b20	ldr	w8, [x23, #0x20]
00000000005c7b24	ldr	w9, [x21, #0x20]
00000000005c7b28	cmp	w8, w9
00000000005c7b2c	b.lt	0x5c7ab4
00000000005c7b30	b.gt	0x5c7ac0
00000000005c7b34	stp	xzr, xzr, [sp, #0x20]
00000000005c7b38	str	xzr, [sp, #0x30]
00000000005c7b3c	ldp	x1, x2, [x23, #0x28]
00000000005c7b40	sub	x8, x2, x1
00000000005c7b44	asr	x3, x8, #2
00000000005c7b48	add	x0, sp, #0x20
00000000005c7b4c	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE16__init_with_sizeB8ue170006IPiS5_EEvT_T0_m
00000000005c7b50	stp	xzr, xzr, [sp, #0x8]
00000000005c7b54	str	xzr, [sp, #0x18]
00000000005c7b58	ldp	x1, x2, [x21, #0x28]
00000000005c7b5c	sub	x8, x2, x1
00000000005c7b60	asr	x3, x8, #2
00000000005c7b64	add	x0, sp, #0x8
00000000005c7b68	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE16__init_with_sizeB8ue170006IPiS5_EEvT_T0_m
00000000005c7b6c	ldp	x0, x1, [sp, #0x20]
00000000005c7b70	sub	x2, x29, #0x58
00000000005c7b74	bl	0x8890e8 ; symbol stub for: __ZNSt3__16__sortIRNS_6__lessIiiEEPiEEvT0_S5_T_
00000000005c7b78	ldp	x0, x1, [sp, #0x8]
00000000005c7b7c	sub	x2, x29, #0x58
00000000005c7b80	bl	0x8890e8 ; symbol stub for: __ZNSt3__16__sortIRNS_6__lessIiiEEPiEEvT0_S5_T_
00000000005c7b84	ldp	x9, x8, [x23, #0x28]
00000000005c7b88	sub	x8, x8, x9
00000000005c7b8c	asr	x9, x8, #2
00000000005c7b90	ldp	x11, x10, [x21, #0x28]
00000000005c7b94	sub	x10, x10, x11
00000000005c7b98	asr	x10, x10, #2
00000000005c7b9c	cmp	x10, x8, asr #2
00000000005c7ba0	csel	x9, x10, x9, lo
00000000005c7ba4	ldr	x8, [sp, #0x20]
00000000005c7ba8	ldr	x0, [sp, #0x8]
00000000005c7bac	mov	x10, x8
00000000005c7bb0	mov	x11, x0
00000000005c7bb4	cbz	x9, 0x5c7be0
00000000005c7bb8	ldr	w12, [x10]
00000000005c7bbc	ldr	w13, [x11]
00000000005c7bc0	cmp	w12, w13
00000000005c7bc4	b.lt	0x5c7c78
00000000005c7bc8	cmp	w12, w13
00000000005c7bcc	b.gt	0x5c7c84
00000000005c7bd0	add	x11, x11, #0x4
00000000005c7bd4	add	x10, x10, #0x4
00000000005c7bd8	subs	x9, x9, #0x1
00000000005c7bdc	b.ne	0x5c7bb8
00000000005c7be0	ldr	x9, [sp, #0x28]
00000000005c7be4	sub	x9, x9, x8
00000000005c7be8	asr	x9, x9, #2
00000000005c7bec	ldr	x10, [sp, #0x10]
00000000005c7bf0	sub	x10, x10, x0
00000000005c7bf4	cmp	x9, x10, asr #2
00000000005c7bf8	cset	w19, eq
00000000005c7bfc	b.ne	0x5c7c30
00000000005c7c00	ldr	x9, [x21, #0x8]
00000000005c7c04	cbz	x9, 0x5c7c18
00000000005c7c08	mov	x21, x9
00000000005c7c0c	ldr	x9, [x9]
00000000005c7c10	cbnz	x9, 0x5c7c08
00000000005c7c14	b	0x5c7cc8
00000000005c7c18	mov	x9, x21
00000000005c7c1c	ldr	x21, [x21, #0x10]
00000000005c7c20	ldr	x10, [x21]
00000000005c7c24	cmp	x10, x9
00000000005c7c28	b.ne	0x5c7c18
00000000005c7c2c	b	0x5c7cc8
00000000005c7c30	asr	x10, x10, #2
00000000005c7c34	cmp	x9, x10
00000000005c7c38	b.hs	0x5c7c90
00000000005c7c3c	ldr	x10, [sp, #0x58]
00000000005c7c40	mov	x11, x20
00000000005c7c44	cbz	x10, 0x5c7c58
00000000005c7c48	mov	x9, x10
00000000005c7c4c	ldr	x10, [x10, #0x8]
00000000005c7c50	cbnz	x10, 0x5c7c48
00000000005c7c54	b	0x5c7c6c
00000000005c7c58	ldr	x9, [x11, #0x10]
00000000005c7c5c	ldr	x10, [x9]
00000000005c7c60	cmp	x10, x11
00000000005c7c64	mov	x11, x9
00000000005c7c68	b.eq	0x5c7c58
00000000005c7c6c	cmp	x23, x9
00000000005c7c70	cset	w24, ne
00000000005c7c74	b	0x5c7cc8
00000000005c7c78	mov	w24, #0x0
00000000005c7c7c	mov	w19, #0x0
00000000005c7c80	b	0x5c7ccc
00000000005c7c84	mov	w19, #0x0
00000000005c7c88	mov	w24, #0x1
00000000005c7c8c	b	0x5c7ccc
00000000005c7c90	ldr	x10, [sp, #0x40]
00000000005c7c94	mov	x11, x22
00000000005c7c98	cbz	x10, 0x5c7cac
00000000005c7c9c	mov	x9, x10
00000000005c7ca0	ldr	x10, [x10, #0x8]
00000000005c7ca4	cbnz	x10, 0x5c7c9c
00000000005c7ca8	b	0x5c7cc0
00000000005c7cac	ldr	x9, [x11, #0x10]
; ... (truncated 60 instructions)
```

### `SNParentHydrideBridgedFusedRing::FRS_AND_BRIDGES* std::__1::__partition_with_equals_on_left[abi:ue170006]<std::__1::_ClassicAlgPolicy, SNParentHydrideBridgedFusedRing::FRS_AND_BRIDGES*, SNParentHydrideBridgedFusedRing::BEST_ATT_LOCANTS&>(SNParentHydrideBridgedFusedRing::FRS_AND_BRIDGES*, SNParentHydrideBridgedFusedRing::FRS_AND_BRIDGES*, SNParentHydrideBridgedFusedRing::BEST_ATT_LOCANTS&)`

- **符号原名**：`__ZNSt3__131__partition_with_equals_on_leftB8ue170006INS_17_ClassicAlgPolicyEPN31SNParentHydrideBridgedFusedRing15FRS_AND_BRIDGESERNS2_16BEST_ATT_LOCANTSEEET0_S7_S7_T1_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：258 行

```asm
00000000005dee58	stp	x28, x27, [sp, #-0x60]!
00000000005dee5c	stp	x26, x25, [sp, #0x10]
00000000005dee60	stp	x24, x23, [sp, #0x20]
00000000005dee64	stp	x22, x21, [sp, #0x30]
00000000005dee68	stp	x20, x19, [sp, #0x40]
00000000005dee6c	stp	x29, x30, [sp, #0x50]
00000000005dee70	add	x29, sp, #0x50
00000000005dee74	sub	sp, sp, #0x1b0
00000000005dee78	mov	x21, x1
00000000005dee7c	mov	x20, x0
00000000005dee80	add	x22, sp, #0x8
00000000005dee84	add	x0, sp, #0x8
00000000005dee88	mov	x1, x20
00000000005dee8c	bl	__ZN31SNParentHydrideBridgedFusedRing15FRS_AND_BRIDGESC2EOS0_
00000000005dee90	ldp	x0, x1, [sp, #0x188]
00000000005dee94	ldp	x2, x3, [x21, #-0x18]
00000000005dee98	sub	x4, x29, #0x60
00000000005dee9c	bl	__ZNSt3__125__lexicographical_compareB8ue170006IRNS_6__lessIvvEENS_11__wrap_iterIPK8SNLocantEES8_EEbT0_S9_T1_SA_T_
00000000005deea0	tbz	w0, #0x0, 0x5deec8
00000000005deea4	mov	x19, x20
00000000005deea8	ldp	x0, x1, [sp, #0x188]
00000000005deeac	ldr	x2, [x19, #0x318]
00000000005deeb0	ldr	x3, [x19, #0x320]
00000000005deeb4	sub	x4, x29, #0x60
00000000005deeb8	bl	__ZNSt3__125__lexicographical_compareB8ue170006IRNS_6__lessIvvEENS_11__wrap_iterIPK8SNLocantEES8_EEbT0_S9_T1_SA_T_
00000000005deebc	add	x19, x19, #0x198
00000000005deec0	tbz	w0, #0x0, 0x5deea8
00000000005deec4	b	0x5deef0
00000000005deec8	add	x8, x20, #0x198
00000000005deecc	mov	x19, x8
00000000005deed0	cmp	x8, x21
00000000005deed4	b.hs	0x5deef0
00000000005deed8	ldp	x0, x1, [sp, #0x188]
00000000005deedc	ldp	x2, x3, [x19, #0x180]
00000000005deee0	sub	x4, x29, #0x60
00000000005deee4	bl	__ZNSt3__125__lexicographical_compareB8ue170006IRNS_6__lessIvvEENS_11__wrap_iterIPK8SNLocantEES8_EEbT0_S9_T1_SA_T_
00000000005deee8	add	x8, x19, #0x198
00000000005deeec	cbz	w0, 0x5deecc
00000000005deef0	cmp	x19, x21
00000000005deef4	b.hs	0x5def54
00000000005deef8	ldp	x0, x1, [sp, #0x188]
00000000005deefc	ldp	x2, x3, [x21, #-0x18]
00000000005def00	sub	x4, x29, #0x60
00000000005def04	bl	__ZNSt3__125__lexicographical_compareB8ue170006IRNS_6__lessIvvEENS_11__wrap_iterIPK8SNLocantEES8_EEbT0_S9_T1_SA_T_
00000000005def08	sub	x21, x21, #0x198
00000000005def0c	tbnz	w0, #0x0, 0x5deef8
00000000005def10	b	0x5def54
00000000005def14	mov	x0, x19
00000000005def18	mov	x1, x21
00000000005def1c	bl	__ZNSt3__14swapB8ue170006IN31SNParentHydrideBridgedFusedRing15FRS_AND_BRIDGESEEENS_9enable_ifIXaasr21is_move_constructibleIT_EE5valuesr18is_move_assignableIS4_EE5valueEvE4typeERS4_S7_
00000000005def20	ldp	x0, x1, [sp, #0x188]
00000000005def24	ldr	x2, [x19, #0x318]
00000000005def28	ldr	x3, [x19, #0x320]
00000000005def2c	sub	x4, x29, #0x60
00000000005def30	bl	__ZNSt3__125__lexicographical_compareB8ue170006IRNS_6__lessIvvEENS_11__wrap_iterIPK8SNLocantEES8_EEbT0_S9_T1_SA_T_
00000000005def34	add	x19, x19, #0x198
00000000005def38	cbz	w0, 0x5def20
00000000005def3c	ldp	x0, x1, [sp, #0x188]
00000000005def40	ldp	x2, x3, [x21, #-0x18]
00000000005def44	sub	x4, x29, #0x60
00000000005def48	bl	__ZNSt3__125__lexicographical_compareB8ue170006IRNS_6__lessIvvEENS_11__wrap_iterIPK8SNLocantEES8_EEbT0_S9_T1_SA_T_
00000000005def4c	sub	x21, x21, #0x198
00000000005def50	tbnz	w0, #0x0, 0x5def3c
00000000005def54	cmp	x19, x21
00000000005def58	b.lo	0x5def14
00000000005def5c	sub	x21, x19, #0x198
00000000005def60	cmp	x21, x20
00000000005def64	b.eq	0x5df024
00000000005def68	mov	x0, x20
00000000005def6c	bl	__ZNSt3__110__list_impI24SNHydrideNumberingChoiceNS_9allocatorIS1_EEE5clearEv
00000000005def70	mov	x0, x20
00000000005def74	mov	x1, x20
00000000005def78	mov	x2, x21
00000000005def7c	bl	__ZNSt3__14listI24SNHydrideNumberingChoiceNS_9allocatorIS1_EEE6spliceENS_21__list_const_iteratorIS1_PvEERS4_
00000000005def80	ldr	x8, [x21, #0x18]
00000000005def84	str	x8, [x20, #0x18]
00000000005def88	add	x0, x20, #0x20
00000000005def8c	bl	__ZNSt3__16vectorIN31SNParentHydrideBridgedFusedRing11BFRS_BRIDGEENS_9allocatorIS2_EEE13__vdeallocateEv
00000000005def90	ldr	x8, [x21, #0x20]
00000000005def94	str	x8, [x20, #0x20]
00000000005def98	ldr	x8, [x21, #0x28]
00000000005def9c	str	x8, [x20, #0x28]
00000000005defa0	ldr	x8, [x21, #0x30]
00000000005defa4	str	x8, [x20, #0x30]
00000000005defa8	stp	xzr, xzr, [x21, #0x28]
00000000005defac	str	xzr, [x21, #0x20]
00000000005defb0	ldr	x8, [x21, #0x38]
00000000005defb4	ldr	w9, [x21, #0x40]
00000000005defb8	str	w9, [x20, #0x40]
00000000005defbc	str	x8, [x20, #0x38]
00000000005defc0	add	x0, x20, #0x48
00000000005defc4	sub	x1, x19, #0x150
00000000005defc8	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_6vectorIiNS_9allocatorIiEEEEEENS_19__map_value_compareIiS6_NS_4lessIiEELb1EEENS3_IS6_EEE13__move_assignERSC_NS_17integral_constantIbLb1EEE
00000000005defcc	add	x0, x20, #0x60
00000000005defd0	sub	x1, x19, #0x138
00000000005defd4	bl	__ZN5ccSetaSERKS_
00000000005defd8	add	x0, x20, #0xb8
00000000005defdc	sub	x1, x19, #0xe0
00000000005defe0	bl	__ZN5ccSetaSERKS_
00000000005defe4	add	x0, x20, #0x110
00000000005defe8	sub	x1, x19, #0x88
00000000005defec	bl	__ZN5ccSetaSERKS_
00000000005deff0	add	x0, x20, #0x168
00000000005deff4	sub	x1, x19, #0x30
00000000005deff8	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_4pairIiiEEEENS_19__map_value_compareIiS4_NS_4lessIiEELb1EEENS_9allocatorIS4_EEE13__move_assignERSB_NS_17integral_constantIbLb1EEE
00000000005deffc	add	x0, x20, #0x180
00000000005df000	bl	__ZNSt3__16vectorI8SNLocantNS_9allocatorIS1_EEE13__vdeallocateEv
00000000005df004	ldur	x8, [x19, #-0x18]
00000000005df008	str	x8, [x20, #0x180]
00000000005df00c	ldur	x8, [x19, #-0x10]
00000000005df010	str	x8, [x20, #0x188]
00000000005df014	ldur	x8, [x19, #-0x8]
00000000005df018	str	x8, [x20, #0x190]
00000000005df01c	stp	xzr, xzr, [x19, #-0x18]
00000000005df020	stur	xzr, [x19, #-0x8]
00000000005df024	mov	x0, x21
00000000005df028	bl	__ZNSt3__110__list_impI24SNHydrideNumberingChoiceNS_9allocatorIS1_EEE5clearEv
00000000005df02c	ldr	x8, [sp, #0x18]
00000000005df030	cbz	x8, 0x5df074
00000000005df034	ldp	x10, x9, [sp, #0x8]
00000000005df038	ldr	x11, [x10, #0x8]
00000000005df03c	ldr	x12, [x9]
00000000005df040	str	x11, [x12, #0x8]
00000000005df044	ldr	x11, [x10, #0x8]
00000000005df048	str	x12, [x11]
00000000005df04c	ldr	x11, [x21]
00000000005df050	str	x9, [x11, #0x8]
00000000005df054	str	x11, [x9]
00000000005df058	str	x10, [x21]
00000000005df05c	str	x21, [x10, #0x8]
00000000005df060	sub	x9, x19, #0x188
00000000005df064	ldr	x10, [x9]
00000000005df068	add	x8, x10, x8
00000000005df06c	str	x8, [x9]
00000000005df070	str	xzr, [sp, #0x18]
00000000005df074	ldr	x8, [sp, #0x20]
00000000005df078	str	x8, [x21, #0x18]
00000000005df07c	add	x0, x21, #0x20
00000000005df080	add	x24, sp, #0x8
00000000005df084	bl	__ZNSt3__16vectorIN31SNParentHydrideBridgedFusedRing11BFRS_BRIDGEENS_9allocatorIS2_EEE13__vdeallocateEv
00000000005df088	ldr	x8, [sp, #0x28]
00000000005df08c	str	x8, [x21, #0x20]
00000000005df090	ldr	x8, [sp, #0x30]
00000000005df094	str	x8, [x21, #0x28]
00000000005df098	ldr	x8, [sp, #0x38]
00000000005df09c	str	x8, [x21, #0x30]
00000000005df0a0	stp	xzr, xzr, [sp, #0x30]
00000000005df0a4	str	xzr, [sp, #0x28]
00000000005df0a8	ldr	w8, [sp, #0x48]
00000000005df0ac	ldr	x9, [sp, #0x40]
00000000005df0b0	ldr	x1, [x21, #0x50]!
00000000005df0b4	stur	x9, [x21, #-0x18]
00000000005df0b8	stur	w8, [x21, #-0x10]
00000000005df0bc	sub	x20, x21, #0x8
00000000005df0c0	mov	x0, x20
00000000005df0c4	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_6vectorIiNS_9allocatorIiEEEEEENS_19__map_value_compareIiS6_NS_4lessIiEELb1EEENS3_IS6_EEE7destroyEPNS_11__tree_nodeIS6_PvEE
00000000005df0c8	ldr	x8, [sp, #0x50]
00000000005df0cc	stur	x8, [x21, #-0x8]
00000000005df0d0	ldr	x8, [sp, #0x58]
00000000005df0d4	str	x8, [x21]
00000000005df0d8	ldr	x9, [sp, #0x60]
00000000005df0dc	str	x9, [x21, #0x8]
00000000005df0e0	cbz	x9, 0x5df0f8
00000000005df0e4	add	x9, x24, #0x50
00000000005df0e8	str	x21, [x8, #0x10]
00000000005df0ec	str	x9, [sp, #0x50]
00000000005df0f0	stp	xzr, xzr, [x9]
00000000005df0f4	b	0x5df0fc
00000000005df0f8	str	x21, [x20]
00000000005df0fc	sub	x0, x19, #0x138
00000000005df100	add	x21, sp, #0x8
00000000005df104	add	x20, x21, #0x60
00000000005df108	mov	x1, x20
00000000005df10c	bl	__ZN5ccSetaSERKS_
00000000005df110	sub	x0, x19, #0xe0
00000000005df114	add	x21, x21, #0xb8
00000000005df118	mov	x1, x21
00000000005df11c	bl	__ZN5ccSetaSERKS_
00000000005df120	sub	x0, x19, #0x88
00000000005df124	add	x28, sp, #0x8
00000000005df128	add	x23, x28, #0x110
00000000005df12c	mov	x1, x23
00000000005df130	bl	__ZN5ccSetaSERKS_
00000000005df134	add	x27, x22, #0x180
00000000005df138	add	x8, x24, #0x20
00000000005df13c	str	x8, [sp]
00000000005df140	add	x22, x24, #0x48
00000000005df144	mov	x26, x19
00000000005df148	ldr	x1, [x26, #-0x28]!
00000000005df14c	sub	x25, x26, #0x8
00000000005df150	add	x24, x28, #0x168
00000000005df154	mov	x0, x25
00000000005df158	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_4pairIiiEEEENS_19__map_value_compareIiS4_NS_4lessIiEELb1EEENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
00000000005df15c	ldr	x8, [sp, #0x170]
00000000005df160	stur	x8, [x26, #-0x8]
00000000005df164	ldr	x8, [sp, #0x178]
00000000005df168	str	x8, [x26]
00000000005df16c	ldr	x9, [sp, #0x180]
00000000005df170	str	x9, [x26, #0x8]
00000000005df174	cbz	x9, 0x5df18c
00000000005df178	add	x9, x28, #0x170
00000000005df17c	str	x26, [x8, #0x10]
00000000005df180	str	x9, [sp, #0x170]
00000000005df184	stp	xzr, xzr, [x9]
00000000005df188	b	0x5df190
00000000005df18c	str	x26, [x25]
00000000005df190	sub	x0, x19, #0x18
00000000005df194	bl	__ZNSt3__16vectorI8SNLocantNS_9allocatorIS1_EEE13__vdeallocateEv
00000000005df198	ldr	x8, [sp, #0x188]
00000000005df19c	stur	x8, [x19, #-0x18]
00000000005df1a0	ldr	x8, [sp, #0x190]
00000000005df1a4	stur	x8, [x19, #-0x10]
00000000005df1a8	ldr	x8, [sp, #0x198]
00000000005df1ac	stur	x8, [x19, #-0x8]
00000000005df1b0	stp	xzr, xzr, [x27]
00000000005df1b4	str	xzr, [x27, #0x10]
00000000005df1b8	stur	x27, [x29, #-0x60]
00000000005df1bc	sub	x0, x29, #0x60
00000000005df1c0	bl	__ZNSt3__16vectorI8SNLocantNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000005df1c4	ldr	x1, [sp, #0x178]
00000000005df1c8	mov	x0, x24
00000000005df1cc	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_4pairIiiEEEENS_19__map_value_compareIiS4_NS_4lessIiEELb1EEENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
00000000005df1d0	mov	x0, x23
00000000005df1d4	bl	__ZN5ccSetD1Ev
00000000005df1d8	mov	x0, x21
00000000005df1dc	bl	__ZN5ccSetD1Ev
00000000005df1e0	mov	x0, x20
00000000005df1e4	bl	__ZN5ccSetD1Ev
00000000005df1e8	ldr	x1, [sp, #0x58]
00000000005df1ec	mov	x0, x22
00000000005df1f0	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_6vectorIiNS_9allocatorIiEEEEEENS_19__map_value_compareIiS6_NS_4lessIiEELb1EEENS3_IS6_EEE7destroyEPNS_11__tree_nodeIS6_PvEE
00000000005df1f4	ldr	x8, [sp]
00000000005df1f8	stur	x8, [x29, #-0x60]
00000000005df1fc	sub	x0, x29, #0x60
00000000005df200	bl	__ZNSt3__16vectorIN31SNParentHydrideBridgedFusedRing11BFRS_BRIDGEENS_9allocatorIS2_EEE16__destroy_vectorclB8ue170006Ev
00000000005df204	add	x0, sp, #0x8
00000000005df208	bl	__ZNSt3__110__list_impI24SNHydrideNumberingChoiceNS_9allocatorIS1_EEE5clearEv
00000000005df20c	mov	x0, x19
00000000005df210	add	sp, sp, #0x1b0
00000000005df214	ldp	x29, x30, [sp, #0x50]
00000000005df218	ldp	x20, x19, [sp, #0x40]
00000000005df21c	ldp	x22, x21, [sp, #0x30]
00000000005df220	ldp	x24, x23, [sp, #0x20]
00000000005df224	ldp	x26, x25, [sp, #0x10]
00000000005df228	ldp	x28, x27, [sp], #0x60
00000000005df22c	ret
00000000005df230	b	0x5df24c
00000000005df234	b	0x5df24c
00000000005df238	b	0x5df24c
00000000005df23c	b	0x5df24c
; ... (truncated 8 instructions)
```

### `SNParentHydrideBridgedFusedRing::BFRS_BRIDGE::BFRS_BRIDGE(SNParentHydrideBridgedFusedRing::BFRS_BRIDGE const&)`

- **符号原名**：`__ZN31SNParentHydrideBridgedFusedRing11BFRS_BRIDGEC2ERKS0_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：255 行

```asm
00000000005e15f8	sub	sp, sp, #0xb0
00000000005e15fc	stp	x28, x27, [sp, #0x50]
00000000005e1600	stp	x26, x25, [sp, #0x60]
00000000005e1604	stp	x24, x23, [sp, #0x70]
00000000005e1608	stp	x22, x21, [sp, #0x80]
00000000005e160c	stp	x20, x19, [sp, #0x90]
00000000005e1610	stp	x29, x30, [sp, #0xa0]
00000000005e1614	add	x29, sp, #0xa0
00000000005e1618	mov	x27, x1
00000000005e161c	mov	x19, x0
00000000005e1620	ldrsb	w8, [x1, #0x17]
00000000005e1624	tbnz	w8, #0x1f, 0x5e163c
00000000005e1628	ldr	q0, [x27]
00000000005e162c	ldr	x8, [x27, #0x10]
00000000005e1630	str	x8, [x19, #0x10]
00000000005e1634	str	q0, [x19]
00000000005e1638	b	0x5e1648
00000000005e163c	ldp	x1, x2, [x27]
00000000005e1640	mov	x0, x19
00000000005e1644	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000005e1648	ldr	x8, [x27, #0x18]
00000000005e164c	str	x8, [x19, #0x18]
00000000005e1650	add	x21, x19, #0x20
00000000005e1654	add	x1, x27, #0x20
00000000005e1658	mov	x0, x21
00000000005e165c	bl	__ZN5ccSetC1ERKS_
00000000005e1660	ldr	w8, [x27, #0x78]
00000000005e1664	str	w8, [x19, #0x78]
00000000005e1668	add	x26, x19, #0x80
00000000005e166c	add	x1, x27, #0x80
00000000005e1670	mov	x0, x26
00000000005e1674	str	x21, [sp, #0x40]
00000000005e1678	bl	__ZNSt3__13mapIiNS_6vectorIiNS_9allocatorIiEEEENS_4lessIiEENS2_INS_4pairIKiS4_EEEEEC2B8ue170006ERKSB_
00000000005e167c	ldur	q0, [x27, #0x98]
00000000005e1680	ldr	x8, [x27, #0xa8]
00000000005e1684	mov	x22, x19
00000000005e1688	str	xzr, [x22, #0xb0]!
00000000005e168c	stur	x8, [x22, #-0x8]
00000000005e1690	stur	q0, [x22, #-0x18]
00000000005e1694	stp	xzr, xzr, [x22, #0x8]
00000000005e1698	ldp	x1, x2, [x27, #0xb0]
00000000005e169c	sub	x8, x2, x1
00000000005e16a0	asr	x3, x8, #2
00000000005e16a4	mov	x0, x22
00000000005e16a8	str	x26, [sp, #0x38]
00000000005e16ac	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE16__init_with_sizeB8ue170006IPiS5_EEvT_T0_m
00000000005e16b0	mov	x23, x19
00000000005e16b4	str	xzr, [x23, #0xc8]!
00000000005e16b8	stp	xzr, xzr, [x23, #0x8]
00000000005e16bc	ldp	x1, x2, [x27, #0xc8]
00000000005e16c0	sub	x8, x2, x1
00000000005e16c4	asr	x3, x8, #2
00000000005e16c8	mov	x0, x23
00000000005e16cc	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE16__init_with_sizeB8ue170006IPiS5_EEvT_T0_m
00000000005e16d0	mov	x24, x19
00000000005e16d4	str	xzr, [x24, #0xe0]!
00000000005e16d8	stp	xzr, xzr, [x24, #0x8]
00000000005e16dc	ldp	x1, x2, [x27, #0xe0]
00000000005e16e0	sub	x8, x2, x1
00000000005e16e4	asr	x3, x8, #2
00000000005e16e8	mov	x0, x24
00000000005e16ec	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE16__init_with_sizeB8ue170006IPiS5_EEvT_T0_m
00000000005e16f0	mov	x25, x19
00000000005e16f4	str	xzr, [x25, #0xf8]!
00000000005e16f8	stp	xzr, xzr, [x25, #0x8]
00000000005e16fc	ldp	x1, x2, [x27, #0xf8]
00000000005e1700	sub	x8, x2, x1
00000000005e1704	asr	x3, x8, #2
00000000005e1708	mov	x0, x25
00000000005e170c	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE16__init_with_sizeB8ue170006IPiS5_EEvT_T0_m
00000000005e1710	add	x28, x19, #0x110
00000000005e1714	stp	xzr, xzr, [x19, #0x118]
00000000005e1718	str	xzr, [x19, #0x110]
00000000005e171c	ldp	x1, x2, [x27, #0x110]
00000000005e1720	sub	x8, x2, x1
00000000005e1724	asr	x8, x8, #3
00000000005e1728	mov	x20, #0x8ba3
00000000005e172c	movk	x20, #0xba2e, lsl #16
00000000005e1730	movk	x20, #0xa2e8, lsl #32
00000000005e1734	movk	x20, #0x2e8b, lsl #48
00000000005e1738	mul	x3, x8, x20
00000000005e173c	mov	x0, x28
00000000005e1740	bl	__ZNSt3__16vectorI8SNLocantNS_9allocatorIS1_EEE16__init_with_sizeB8ue170006IPS1_S6_EEvT_T0_m
00000000005e1744	add	x0, x19, #0x128
00000000005e1748	stp	xzr, xzr, [x19, #0x130]
00000000005e174c	str	xzr, [x19, #0x128]
00000000005e1750	ldp	x1, x2, [x27, #0x128]
00000000005e1754	sub	x8, x2, x1
00000000005e1758	asr	x8, x8, #3
00000000005e175c	mul	x3, x8, x20
00000000005e1760	stp	x0, x28, [sp, #0x28]
00000000005e1764	bl	__ZNSt3__16vectorI8SNLocantNS_9allocatorIS1_EEE16__init_with_sizeB8ue170006IPS1_S6_EEvT_T0_m
00000000005e1768	add	x20, x19, #0x140
00000000005e176c	ldrsb	w8, [x27, #0x157]
00000000005e1770	tbnz	w8, #0x1f, 0x5e178c
00000000005e1774	add	x8, x27, #0x140
00000000005e1778	ldr	q0, [x8]
00000000005e177c	ldr	x8, [x8, #0x10]
00000000005e1780	str	x8, [x20, #0x10]
00000000005e1784	str	q0, [x20]
00000000005e1788	b	0x5e1798
00000000005e178c	ldp	x1, x2, [x27, #0x140]
00000000005e1790	mov	x0, x20
00000000005e1794	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000005e1798	ldr	w8, [x27, #0x158]
00000000005e179c	str	w8, [x19, #0x158]
00000000005e17a0	add	x0, x19, #0x160
00000000005e17a4	add	x1, x27, #0x160
00000000005e17a8	str	x0, [sp, #0x20]
00000000005e17ac	str	x20, [sp, #0x10]
00000000005e17b0	bl	__ZN5ccSetC1ERKS_
00000000005e17b4	add	x0, x19, #0x1b8
00000000005e17b8	add	x1, x27, #0x1b8
00000000005e17bc	str	x0, [sp, #0x18]
00000000005e17c0	bl	__ZN5ccSetC1ERKS_
00000000005e17c4	add	x0, x19, #0x210
00000000005e17c8	add	x1, x27, #0x210
00000000005e17cc	str	x0, [sp, #0x8]
00000000005e17d0	bl	__ZN5ccSetC1ERKS_
00000000005e17d4	add	x21, x19, #0x268
00000000005e17d8	add	x1, x27, #0x268
00000000005e17dc	mov	x0, x21
00000000005e17e0	bl	__ZN5ccSetC1ERKS_
00000000005e17e4	add	x20, x19, #0x2c0
00000000005e17e8	str	xzr, [x19, #0x2d0]
00000000005e17ec	movi.2d	v0, #0000000000000000
00000000005e17f0	str	q0, [x19, #0x2c0]
00000000005e17f4	ldr	x1, [x27, #0x2c0]
00000000005e17f8	ldr	x2, [x27, #0x2c8]
00000000005e17fc	sub	x8, x2, x1
00000000005e1800	asr	x8, x8, #3
00000000005e1804	mov	x28, #0xa3a1
00000000005e1808	movk	x28, #0x5f02, lsl #16
00000000005e180c	movk	x28, #0xfd5c, lsl #32
00000000005e1810	movk	x28, #0xa3a0, lsl #48
00000000005e1814	mul	x3, x8, x28
00000000005e1818	mov	x0, x20
00000000005e181c	bl	__ZNSt3__16vectorIN31SNParentHydrideBridgedFusedRing11BFRS_BRIDGEENS_9allocatorIS2_EEE16__init_with_sizeB8ue170006IPS2_S7_EEvT_T0_m
00000000005e1820	add	x26, x19, #0x2d8
00000000005e1824	str	xzr, [x19, #0x2e8]
00000000005e1828	movi.2d	v0, #0000000000000000
00000000005e182c	str	q0, [x26]
00000000005e1830	ldr	x1, [x27, #0x2d8]
00000000005e1834	ldr	x2, [x27, #0x2e0]
00000000005e1838	sub	x8, x2, x1
00000000005e183c	asr	x8, x8, #3
00000000005e1840	mul	x3, x8, x28
00000000005e1844	mov	x0, x26
00000000005e1848	bl	__ZNSt3__16vectorIN31SNParentHydrideBridgedFusedRing11BFRS_BRIDGEENS_9allocatorIS2_EEE16__init_with_sizeB8ue170006IPS2_S7_EEvT_T0_m
00000000005e184c	add	x0, x19, #0x2f0
00000000005e1850	str	xzr, [x19, #0x300]
00000000005e1854	movi.2d	v0, #0000000000000000
00000000005e1858	str	q0, [x19, #0x2f0]
00000000005e185c	ldr	x1, [x27, #0x2f0]
00000000005e1860	ldr	x2, [x27, #0x2f8]
00000000005e1864	sub	x8, x2, x1
00000000005e1868	asr	x8, x8, #3
00000000005e186c	mov	x9, #-0x5555555555555556
00000000005e1870	movk	x9, #0xaaab
00000000005e1874	mul	x3, x8, x9
00000000005e1878	bl	__ZNSt3__16vectorINS0_IN31SNParentHydrideBridgedFusedRing11BFRS_BRIDGEENS_9allocatorIS2_EEEENS3_IS5_EEE16__init_with_sizeB8ue170006IPS5_S9_EEvT_T0_m
00000000005e187c	mov	x0, x19
00000000005e1880	ldp	x29, x30, [sp, #0xa0]
00000000005e1884	ldp	x20, x19, [sp, #0x90]
00000000005e1888	ldp	x22, x21, [sp, #0x80]
00000000005e188c	ldp	x24, x23, [sp, #0x70]
00000000005e1890	ldp	x26, x25, [sp, #0x60]
00000000005e1894	ldp	x28, x27, [sp, #0x50]
00000000005e1898	add	sp, sp, #0xb0
00000000005e189c	ret
00000000005e18a0	mov	x27, x0
00000000005e18a4	b	0x5e1910
00000000005e18a8	mov	x27, x0
00000000005e18ac	str	x26, [sp, #0x48]
00000000005e18b0	add	x0, sp, #0x48
00000000005e18b4	bl	__ZNSt3__16vectorIN31SNParentHydrideBridgedFusedRing11BFRS_BRIDGEENS_9allocatorIS2_EEE16__destroy_vectorclB8ue170006Ev
00000000005e18b8	b	0x5e18c0
00000000005e18bc	mov	x27, x0
00000000005e18c0	str	x20, [sp, #0x48]
00000000005e18c4	add	x0, sp, #0x48
00000000005e18c8	bl	__ZNSt3__16vectorIN31SNParentHydrideBridgedFusedRing11BFRS_BRIDGEENS_9allocatorIS2_EEE16__destroy_vectorclB8ue170006Ev
00000000005e18cc	b	0x5e18d4
00000000005e18d0	mov	x27, x0
00000000005e18d4	mov	x0, x21
00000000005e18d8	bl	__ZN5ccSetD1Ev
00000000005e18dc	b	0x5e18e4
00000000005e18e0	mov	x27, x0
00000000005e18e4	ldr	x0, [sp, #0x8]
00000000005e18e8	bl	__ZN5ccSetD1Ev
00000000005e18ec	ldr	x0, [sp, #0x18]
00000000005e18f0	bl	__ZN5ccSetD1Ev
00000000005e18f4	ldr	x0, [sp, #0x20]
00000000005e18f8	bl	__ZN5ccSetD1Ev
00000000005e18fc	ldrsb	w8, [x19, #0x157]
00000000005e1900	tbz	w8, #0x1f, 0x5e1910
00000000005e1904	ldr	x8, [sp, #0x10]
00000000005e1908	ldr	x0, [x8]
00000000005e190c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005e1910	ldr	x8, [sp, #0x28]
00000000005e1914	str	x8, [sp, #0x48]
00000000005e1918	add	x0, sp, #0x48
00000000005e191c	bl	__ZNSt3__16vectorI8SNLocantNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000005e1920	ldr	x8, [sp, #0x30]
00000000005e1924	str	x8, [sp, #0x48]
00000000005e1928	add	x0, sp, #0x48
00000000005e192c	bl	__ZNSt3__16vectorI8SNLocantNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000005e1930	ldr	x0, [x25]
00000000005e1934	cbz	x0, 0x5e1940
00000000005e1938	str	x0, [x19, #0x100]
00000000005e193c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005e1940	ldr	x0, [x24]
00000000005e1944	cbz	x0, 0x5e1950
00000000005e1948	str	x0, [x19, #0xe8]
00000000005e194c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005e1950	ldr	x0, [x23]
00000000005e1954	cbz	x0, 0x5e1960
00000000005e1958	str	x0, [x19, #0xd0]
00000000005e195c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005e1960	ldr	x0, [x22]
00000000005e1964	cbz	x0, 0x5e1970
00000000005e1968	str	x0, [x19, #0xb8]
00000000005e196c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005e1970	ldr	x1, [x19, #0x88]
00000000005e1974	ldr	x0, [sp, #0x38]
00000000005e1978	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_6vectorIiNS_9allocatorIiEEEEEENS_19__map_value_compareIiS6_NS_4lessIiEELb1EEENS3_IS6_EEE7destroyEPNS_11__tree_nodeIS6_PvEE
00000000005e197c	ldr	x0, [sp, #0x40]
00000000005e1980	bl	__ZN5ccSetD1Ev
00000000005e1984	ldrsb	w8, [x19, #0x17]
00000000005e1988	tbz	w8, #0x1f, 0x5e1994
00000000005e198c	ldr	x0, [x19]
00000000005e1990	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005e1994	mov	x0, x27
00000000005e1998	bl	0x888b00 ; symbol stub for: __Unwind_Resume
00000000005e199c	mov	x27, x0
00000000005e19a0	b	0x5e18ec
00000000005e19a4	mov	x27, x0
00000000005e19a8	b	0x5e18f4
00000000005e19ac	mov	x27, x0
00000000005e19b0	b	0x5e18fc
00000000005e19b4	mov	x27, x0
00000000005e19b8	b	0x5e1920
00000000005e19bc	mov	x27, x0
00000000005e19c0	b	0x5e1930
00000000005e19c4	mov	x27, x0
00000000005e19c8	b	0x5e1940
00000000005e19cc	mov	x27, x0
00000000005e19d0	b	0x5e1950
00000000005e19d4	mov	x27, x0
00000000005e19d8	b	0x5e1960
00000000005e19dc	mov	x27, x0
; ... (truncated 5 instructions)
```

### `SNParentHydrideBridgedFusedRing::FRS_AND_BRIDGES* std::__1::__partition_with_equals_on_left[abi:ue170006]<std::__1::_ClassicAlgPolicy, SNParentHydrideBridgedFusedRing::FRS_AND_BRIDGES*, std::__1::__less<void, void>&>(SNParentHydrideBridgedFusedRing::FRS_AND_BRIDGES*, SNParentHydrideBridgedFusedRing::FRS_AND_BRIDGES*, std::__1::__less<void, void>&)`

- **符号原名**：`__ZNSt3__131__partition_with_equals_on_leftB8ue170006INS_17_ClassicAlgPolicyEPN31SNParentHydrideBridgedFusedRing15FRS_AND_BRIDGESERNS_6__lessIvvEEEET0_S8_S8_T1_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：248 行

```asm
00000000005e73e0	stp	x28, x27, [sp, #-0x60]!
00000000005e73e4	stp	x26, x25, [sp, #0x10]
00000000005e73e8	stp	x24, x23, [sp, #0x20]
00000000005e73ec	stp	x22, x21, [sp, #0x30]
00000000005e73f0	stp	x20, x19, [sp, #0x40]
00000000005e73f4	stp	x29, x30, [sp, #0x50]
00000000005e73f8	add	x29, sp, #0x50
00000000005e73fc	sub	sp, sp, #0x1b0
00000000005e7400	mov	x21, x1
00000000005e7404	mov	x20, x0
00000000005e7408	add	x0, sp, #0x8
00000000005e740c	mov	x1, x20
00000000005e7410	bl	__ZN31SNParentHydrideBridgedFusedRing15FRS_AND_BRIDGESC2EOS0_
00000000005e7414	sub	x1, x21, #0x198
00000000005e7418	add	x0, sp, #0x8
00000000005e741c	bl	__ZN31SNParentHydrideBridgedFusedRing17CompareAllBridgesERKNS_15FRS_AND_BRIDGESES2_
00000000005e7420	cbz	w0, 0x5e744c
00000000005e7424	add	x8, x20, #0x198
00000000005e7428	mov	x19, x8
00000000005e742c	cmp	x8, x21
00000000005e7430	b.hs	0x5e7464
00000000005e7434	add	x0, sp, #0x8
00000000005e7438	mov	x1, x19
00000000005e743c	bl	__ZN31SNParentHydrideBridgedFusedRing17CompareAllBridgesERKNS_15FRS_AND_BRIDGESES2_
00000000005e7440	add	x8, x19, #0x198
00000000005e7444	cbnz	w0, 0x5e7428
00000000005e7448	b	0x5e7464
00000000005e744c	mov	x19, x20
00000000005e7450	add	x19, x19, #0x198
00000000005e7454	add	x0, sp, #0x8
00000000005e7458	mov	x1, x19
00000000005e745c	bl	__ZN31SNParentHydrideBridgedFusedRing17CompareAllBridgesERKNS_15FRS_AND_BRIDGESES2_
00000000005e7460	cbnz	w0, 0x5e7450
00000000005e7464	cmp	x19, x21
00000000005e7468	b.hs	0x5e74b8
00000000005e746c	sub	x21, x21, #0x198
00000000005e7470	add	x0, sp, #0x8
00000000005e7474	mov	x1, x21
00000000005e7478	bl	__ZN31SNParentHydrideBridgedFusedRing17CompareAllBridgesERKNS_15FRS_AND_BRIDGESES2_
00000000005e747c	cbz	w0, 0x5e746c
00000000005e7480	b	0x5e74b8
00000000005e7484	mov	x0, x19
00000000005e7488	mov	x1, x21
00000000005e748c	bl	__ZNSt3__14swapB8ue170006IN31SNParentHydrideBridgedFusedRing15FRS_AND_BRIDGESEEENS_9enable_ifIXaasr21is_move_constructibleIT_EE5valuesr18is_move_assignableIS4_EE5valueEvE4typeERS4_S7_
00000000005e7490	add	x19, x19, #0x198
00000000005e7494	add	x0, sp, #0x8
00000000005e7498	mov	x1, x19
00000000005e749c	bl	__ZN31SNParentHydrideBridgedFusedRing17CompareAllBridgesERKNS_15FRS_AND_BRIDGESES2_
00000000005e74a0	cbnz	w0, 0x5e7490
00000000005e74a4	sub	x21, x21, #0x198
00000000005e74a8	add	x0, sp, #0x8
00000000005e74ac	mov	x1, x21
00000000005e74b0	bl	__ZN31SNParentHydrideBridgedFusedRing17CompareAllBridgesERKNS_15FRS_AND_BRIDGESES2_
00000000005e74b4	cbz	w0, 0x5e74a4
00000000005e74b8	cmp	x19, x21
00000000005e74bc	b.lo	0x5e7484
00000000005e74c0	sub	x21, x19, #0x198
00000000005e74c4	cmp	x21, x20
00000000005e74c8	b.eq	0x5e7588
00000000005e74cc	mov	x0, x20
00000000005e74d0	bl	__ZNSt3__110__list_impI24SNHydrideNumberingChoiceNS_9allocatorIS1_EEE5clearEv
00000000005e74d4	mov	x0, x20
00000000005e74d8	mov	x1, x20
00000000005e74dc	mov	x2, x21
00000000005e74e0	bl	__ZNSt3__14listI24SNHydrideNumberingChoiceNS_9allocatorIS1_EEE6spliceENS_21__list_const_iteratorIS1_PvEERS4_
00000000005e74e4	ldr	x8, [x21, #0x18]
00000000005e74e8	str	x8, [x20, #0x18]
00000000005e74ec	add	x0, x20, #0x20
00000000005e74f0	bl	__ZNSt3__16vectorIN31SNParentHydrideBridgedFusedRing11BFRS_BRIDGEENS_9allocatorIS2_EEE13__vdeallocateEv
00000000005e74f4	ldr	x8, [x21, #0x20]
00000000005e74f8	str	x8, [x20, #0x20]
00000000005e74fc	ldr	x8, [x21, #0x28]
00000000005e7500	str	x8, [x20, #0x28]
00000000005e7504	ldr	x8, [x21, #0x30]
00000000005e7508	str	x8, [x20, #0x30]
00000000005e750c	stp	xzr, xzr, [x21, #0x28]
00000000005e7510	str	xzr, [x21, #0x20]
00000000005e7514	ldr	x8, [x21, #0x38]
00000000005e7518	ldr	w9, [x21, #0x40]
00000000005e751c	str	w9, [x20, #0x40]
00000000005e7520	str	x8, [x20, #0x38]
00000000005e7524	add	x0, x20, #0x48
00000000005e7528	sub	x1, x19, #0x150
00000000005e752c	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_6vectorIiNS_9allocatorIiEEEEEENS_19__map_value_compareIiS6_NS_4lessIiEELb1EEENS3_IS6_EEE13__move_assignERSC_NS_17integral_constantIbLb1EEE
00000000005e7530	add	x0, x20, #0x60
00000000005e7534	sub	x1, x19, #0x138
00000000005e7538	bl	__ZN5ccSetaSERKS_
00000000005e753c	add	x0, x20, #0xb8
00000000005e7540	sub	x1, x19, #0xe0
00000000005e7544	bl	__ZN5ccSetaSERKS_
00000000005e7548	add	x0, x20, #0x110
00000000005e754c	sub	x1, x19, #0x88
00000000005e7550	bl	__ZN5ccSetaSERKS_
00000000005e7554	add	x0, x20, #0x168
00000000005e7558	sub	x1, x19, #0x30
00000000005e755c	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_4pairIiiEEEENS_19__map_value_compareIiS4_NS_4lessIiEELb1EEENS_9allocatorIS4_EEE13__move_assignERSB_NS_17integral_constantIbLb1EEE
00000000005e7560	add	x0, x20, #0x180
00000000005e7564	bl	__ZNSt3__16vectorI8SNLocantNS_9allocatorIS1_EEE13__vdeallocateEv
00000000005e7568	ldur	x8, [x19, #-0x18]
00000000005e756c	str	x8, [x20, #0x180]
00000000005e7570	ldur	x8, [x19, #-0x10]
00000000005e7574	str	x8, [x20, #0x188]
00000000005e7578	ldur	x8, [x19, #-0x8]
00000000005e757c	str	x8, [x20, #0x190]
00000000005e7580	stp	xzr, xzr, [x19, #-0x18]
00000000005e7584	stur	xzr, [x19, #-0x8]
00000000005e7588	mov	x0, x21
00000000005e758c	bl	__ZNSt3__110__list_impI24SNHydrideNumberingChoiceNS_9allocatorIS1_EEE5clearEv
00000000005e7590	ldr	x8, [sp, #0x18]
00000000005e7594	cbz	x8, 0x5e75d8
00000000005e7598	ldp	x10, x9, [sp, #0x8]
00000000005e759c	ldr	x11, [x10, #0x8]
00000000005e75a0	ldr	x12, [x9]
00000000005e75a4	str	x11, [x12, #0x8]
00000000005e75a8	ldr	x11, [x10, #0x8]
00000000005e75ac	str	x12, [x11]
00000000005e75b0	ldr	x11, [x21]
00000000005e75b4	str	x9, [x11, #0x8]
00000000005e75b8	str	x11, [x9]
00000000005e75bc	str	x10, [x21]
00000000005e75c0	str	x21, [x10, #0x8]
00000000005e75c4	sub	x9, x19, #0x188
00000000005e75c8	ldr	x10, [x9]
00000000005e75cc	add	x8, x10, x8
00000000005e75d0	str	x8, [x9]
00000000005e75d4	str	xzr, [sp, #0x18]
00000000005e75d8	ldr	x8, [sp, #0x20]
00000000005e75dc	str	x8, [x21, #0x18]
00000000005e75e0	add	x0, x21, #0x20
00000000005e75e4	add	x22, sp, #0x8
00000000005e75e8	bl	__ZNSt3__16vectorIN31SNParentHydrideBridgedFusedRing11BFRS_BRIDGEENS_9allocatorIS2_EEE13__vdeallocateEv
00000000005e75ec	ldr	x8, [sp, #0x28]
00000000005e75f0	str	x8, [x21, #0x20]
00000000005e75f4	ldr	x8, [sp, #0x30]
00000000005e75f8	str	x8, [x21, #0x28]
00000000005e75fc	ldr	x8, [sp, #0x38]
00000000005e7600	str	x8, [x21, #0x30]
00000000005e7604	stp	xzr, xzr, [sp, #0x30]
00000000005e7608	str	xzr, [sp, #0x28]
00000000005e760c	ldr	w8, [sp, #0x48]
00000000005e7610	ldr	x9, [sp, #0x40]
00000000005e7614	ldr	x1, [x21, #0x50]!
00000000005e7618	stur	x9, [x21, #-0x18]
00000000005e761c	stur	w8, [x21, #-0x10]
00000000005e7620	sub	x20, x21, #0x8
00000000005e7624	mov	x0, x20
00000000005e7628	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_6vectorIiNS_9allocatorIiEEEEEENS_19__map_value_compareIiS6_NS_4lessIiEELb1EEENS3_IS6_EEE7destroyEPNS_11__tree_nodeIS6_PvEE
00000000005e762c	ldr	x8, [sp, #0x50]
00000000005e7630	stur	x8, [x21, #-0x8]
00000000005e7634	ldr	x8, [sp, #0x58]
00000000005e7638	str	x8, [x21]
00000000005e763c	ldr	x9, [sp, #0x60]
00000000005e7640	str	x9, [x21, #0x8]
00000000005e7644	cbz	x9, 0x5e765c
00000000005e7648	add	x9, x22, #0x50
00000000005e764c	str	x21, [x8, #0x10]
00000000005e7650	str	x9, [sp, #0x50]
00000000005e7654	stp	xzr, xzr, [x9]
00000000005e7658	b	0x5e7660
00000000005e765c	str	x21, [x20]
00000000005e7660	sub	x0, x19, #0x138
00000000005e7664	add	x21, sp, #0x8
00000000005e7668	add	x20, x21, #0x60
00000000005e766c	mov	x1, x20
00000000005e7670	bl	__ZN5ccSetaSERKS_
00000000005e7674	sub	x0, x19, #0xe0
00000000005e7678	add	x21, x21, #0xb8
00000000005e767c	mov	x1, x21
00000000005e7680	bl	__ZN5ccSetaSERKS_
00000000005e7684	sub	x0, x19, #0x88
00000000005e7688	add	x27, sp, #0x8
00000000005e768c	add	x23, x27, #0x110
00000000005e7690	mov	x1, x23
00000000005e7694	bl	__ZN5ccSetaSERKS_
00000000005e7698	add	x26, x22, #0x20
00000000005e769c	add	x22, x22, #0x48
00000000005e76a0	mov	x28, x19
00000000005e76a4	ldr	x1, [x28, #-0x28]!
00000000005e76a8	sub	x25, x28, #0x8
00000000005e76ac	add	x24, x27, #0x168
00000000005e76b0	mov	x0, x25
00000000005e76b4	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_4pairIiiEEEENS_19__map_value_compareIiS4_NS_4lessIiEELb1EEENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
00000000005e76b8	ldr	x8, [sp, #0x170]
00000000005e76bc	stur	x8, [x28, #-0x8]
00000000005e76c0	ldr	x8, [sp, #0x178]
00000000005e76c4	str	x8, [x28]
00000000005e76c8	ldr	x9, [sp, #0x180]
00000000005e76cc	str	x9, [x28, #0x8]
00000000005e76d0	cbz	x9, 0x5e76e8
00000000005e76d4	add	x9, x27, #0x170
00000000005e76d8	str	x28, [x8, #0x10]
00000000005e76dc	str	x9, [sp, #0x170]
00000000005e76e0	stp	xzr, xzr, [x9]
00000000005e76e4	b	0x5e76ec
00000000005e76e8	str	x28, [x25]
00000000005e76ec	sub	x0, x19, #0x18
00000000005e76f0	add	x8, sp, #0x8
00000000005e76f4	add	x25, x8, #0x180
00000000005e76f8	bl	__ZNSt3__16vectorI8SNLocantNS_9allocatorIS1_EEE13__vdeallocateEv
00000000005e76fc	ldr	x8, [sp, #0x188]
00000000005e7700	stur	x8, [x19, #-0x18]
00000000005e7704	ldr	x8, [sp, #0x190]
00000000005e7708	stur	x8, [x19, #-0x10]
00000000005e770c	ldr	x8, [sp, #0x198]
00000000005e7710	stur	x8, [x19, #-0x8]
00000000005e7714	stp	xzr, xzr, [sp, #0x188]
00000000005e7718	str	xzr, [sp, #0x198]
00000000005e771c	stur	x25, [x29, #-0x60]
00000000005e7720	sub	x0, x29, #0x60
00000000005e7724	bl	__ZNSt3__16vectorI8SNLocantNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000005e7728	ldr	x1, [sp, #0x178]
00000000005e772c	mov	x0, x24
00000000005e7730	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_4pairIiiEEEENS_19__map_value_compareIiS4_NS_4lessIiEELb1EEENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
00000000005e7734	mov	x0, x23
00000000005e7738	bl	__ZN5ccSetD1Ev
00000000005e773c	mov	x0, x21
00000000005e7740	bl	__ZN5ccSetD1Ev
00000000005e7744	mov	x0, x20
00000000005e7748	bl	__ZN5ccSetD1Ev
00000000005e774c	ldr	x1, [sp, #0x58]
00000000005e7750	mov	x0, x22
00000000005e7754	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_6vectorIiNS_9allocatorIiEEEEEENS_19__map_value_compareIiS6_NS_4lessIiEELb1EEENS3_IS6_EEE7destroyEPNS_11__tree_nodeIS6_PvEE
00000000005e7758	stur	x26, [x29, #-0x60]
00000000005e775c	sub	x0, x29, #0x60
00000000005e7760	bl	__ZNSt3__16vectorIN31SNParentHydrideBridgedFusedRing11BFRS_BRIDGEENS_9allocatorIS2_EEE16__destroy_vectorclB8ue170006Ev
00000000005e7764	add	x0, sp, #0x8
00000000005e7768	bl	__ZNSt3__110__list_impI24SNHydrideNumberingChoiceNS_9allocatorIS1_EEE5clearEv
00000000005e776c	mov	x0, x19
00000000005e7770	add	sp, sp, #0x1b0
00000000005e7774	ldp	x29, x30, [sp, #0x50]
00000000005e7778	ldp	x20, x19, [sp, #0x40]
00000000005e777c	ldp	x22, x21, [sp, #0x30]
00000000005e7780	ldp	x24, x23, [sp, #0x20]
00000000005e7784	ldp	x26, x25, [sp, #0x10]
00000000005e7788	ldp	x28, x27, [sp], #0x60
00000000005e778c	ret
00000000005e7790	b	0x5e77ac
00000000005e7794	b	0x5e77ac
00000000005e7798	b	0x5e77ac
00000000005e779c	b	0x5e77ac
00000000005e77a0	b	0x5e77ac
00000000005e77a4	b	0x5e77ac
00000000005e77a8	b	0x5e77ac
00000000005e77ac	mov	x19, x0
00000000005e77b0	add	x0, sp, #0x8
00000000005e77b4	bl	__ZN31SNParentHydrideBridgedFusedRing15FRS_AND_BRIDGESD1Ev
00000000005e77b8	mov	x0, x19
00000000005e77bc	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `SNParentHydrideBridgedFusedRing::BFRS_BRIDGE::BFRS_BRIDGE(SNParentHydrideBridgedFusedRing::BFRS_BRIDGE&&)`

- **符号原名**：`__ZN31SNParentHydrideBridgedFusedRing11BFRS_BRIDGEC2EOS0_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：227 行

```asm
00000000005da7c4	sub	sp, sp, #0x80
00000000005da7c8	stp	x28, x27, [sp, #0x20]
00000000005da7cc	stp	x26, x25, [sp, #0x30]
00000000005da7d0	stp	x24, x23, [sp, #0x40]
00000000005da7d4	stp	x22, x21, [sp, #0x50]
00000000005da7d8	stp	x20, x19, [sp, #0x60]
00000000005da7dc	stp	x29, x30, [sp, #0x70]
00000000005da7e0	add	x29, sp, #0x70
00000000005da7e4	mov	x22, x1
00000000005da7e8	mov	x26, x0
00000000005da7ec	ldr	q0, [x1]
00000000005da7f0	ldr	x8, [x1, #0x10]
00000000005da7f4	str	x8, [x0, #0x10]
00000000005da7f8	str	q0, [x0]
00000000005da7fc	stp	xzr, xzr, [x1, #0x8]
00000000005da800	str	xzr, [x1]
00000000005da804	ldr	x8, [x1, #0x18]
00000000005da808	str	x8, [x0, #0x18]
00000000005da80c	add	x0, x0, #0x20
00000000005da810	add	x1, x1, #0x20
00000000005da814	bl	__ZN5ccSetC1ERKS_
00000000005da818	ldr	w8, [x22, #0x78]
00000000005da81c	str	w8, [x26, #0x78]
00000000005da820	ldr	x8, [x22, #0x80]
00000000005da824	mov	x11, x26
00000000005da828	str	x8, [x11, #0x80]!
00000000005da82c	mov	x8, x22
00000000005da830	ldr	x9, [x8, #0x88]!
00000000005da834	mov	x21, x26
00000000005da838	str	x9, [x21, #0x88]!
00000000005da83c	ldr	x10, [x8, #0x8]
00000000005da840	str	x10, [x21, #0x8]
00000000005da844	stp	x11, x0, [sp, #0x8]
00000000005da848	cbz	x10, 0x5da85c
00000000005da84c	str	x21, [x9, #0x10]
00000000005da850	str	x8, [x22, #0x80]
00000000005da854	stp	xzr, xzr, [x8]
00000000005da858	b	0x5da860
00000000005da85c	str	x21, [x11]
00000000005da860	ldur	q0, [x22, #0x98]
00000000005da864	ldr	x8, [x22, #0xa8]
00000000005da868	str	x8, [x26, #0xa8]
00000000005da86c	stur	q0, [x26, #0x98]
00000000005da870	mov	x27, x26
00000000005da874	str	xzr, [x27, #0xb0]!
00000000005da878	stp	xzr, xzr, [x26, #0xb8]
00000000005da87c	ldr	x8, [x22, #0xb0]
00000000005da880	str	x8, [x27]
00000000005da884	ldr	x8, [x22, #0xb8]
00000000005da888	str	x8, [x26, #0xb8]
00000000005da88c	ldr	x8, [x22, #0xc0]
00000000005da890	str	x8, [x26, #0xc0]
00000000005da894	stp	xzr, xzr, [x22, #0xb8]
00000000005da898	str	xzr, [x22, #0xb0]
00000000005da89c	mov	x28, x26
00000000005da8a0	str	xzr, [x28, #0xc8]!
00000000005da8a4	stp	xzr, xzr, [x26, #0xd0]
00000000005da8a8	ldr	x8, [x22, #0xc8]
00000000005da8ac	str	x8, [x28]
00000000005da8b0	ldr	x8, [x22, #0xd0]
00000000005da8b4	str	x8, [x26, #0xd0]
00000000005da8b8	ldr	x8, [x22, #0xd8]
00000000005da8bc	str	x8, [x26, #0xd8]
00000000005da8c0	stp	xzr, xzr, [x22, #0xd0]
00000000005da8c4	str	xzr, [x22, #0xc8]
00000000005da8c8	mov	x20, x26
00000000005da8cc	str	xzr, [x20, #0xe0]!
00000000005da8d0	stp	xzr, xzr, [x26, #0xe8]
00000000005da8d4	ldr	x8, [x22, #0xe0]
00000000005da8d8	str	x8, [x20]
00000000005da8dc	ldr	x8, [x22, #0xe8]
00000000005da8e0	str	x8, [x26, #0xe8]
00000000005da8e4	ldr	x8, [x22, #0xf0]
00000000005da8e8	str	x8, [x26, #0xf0]
00000000005da8ec	stp	xzr, xzr, [x22, #0xe8]
00000000005da8f0	str	xzr, [x22, #0xe0]
00000000005da8f4	mov	x19, x26
00000000005da8f8	stp	xzr, xzr, [x19, #0xf8]!
00000000005da8fc	str	xzr, [x19, #0x10]
00000000005da900	ldr	x8, [x22, #0xf8]
00000000005da904	str	x8, [x19]
00000000005da908	ldr	x8, [x22, #0x100]
00000000005da90c	str	x8, [x19, #0x8]
00000000005da910	ldr	x8, [x22, #0x108]
00000000005da914	str	x8, [x19, #0x10]
00000000005da918	stp	xzr, xzr, [x22, #0x100]
00000000005da91c	str	xzr, [x22, #0xf8]
00000000005da920	stp	xzr, xzr, [x19, #0x18]
00000000005da924	str	xzr, [x19, #0x28]
00000000005da928	ldr	x8, [x22, #0x110]
00000000005da92c	str	x8, [x19, #0x18]
00000000005da930	ldr	x8, [x22, #0x118]
00000000005da934	str	x8, [x19, #0x20]
00000000005da938	ldr	x8, [x22, #0x120]
00000000005da93c	str	x8, [x19, #0x28]
00000000005da940	stp	xzr, xzr, [x22, #0x118]
00000000005da944	str	xzr, [x22, #0x110]
00000000005da948	stp	xzr, xzr, [x19, #0x30]
00000000005da94c	str	xzr, [x19, #0x40]
00000000005da950	ldr	x8, [x22, #0x128]
00000000005da954	str	x8, [x19, #0x30]
00000000005da958	ldr	x8, [x22, #0x130]
00000000005da95c	str	x8, [x19, #0x38]
00000000005da960	ldr	x8, [x22, #0x138]
00000000005da964	str	x8, [x19, #0x40]
00000000005da968	stp	xzr, xzr, [x22, #0x130]
00000000005da96c	str	xzr, [x22, #0x128]
00000000005da970	ldr	q0, [x22, #0x140]
00000000005da974	ldr	x8, [x22, #0x150]
00000000005da978	str	x8, [x19, #0x58]
00000000005da97c	stur	q0, [x19, #0x48]
00000000005da980	stp	xzr, xzr, [x22, #0x148]
00000000005da984	str	xzr, [x22, #0x140]
00000000005da988	ldr	w8, [x22, #0x158]
00000000005da98c	str	w8, [x19, #0x60]
00000000005da990	add	x23, x19, #0x68
00000000005da994	add	x1, x22, #0x160
00000000005da998	mov	x0, x23
00000000005da99c	bl	__ZN5ccSetC1ERKS_
00000000005da9a0	add	x24, x26, #0x1b8
00000000005da9a4	add	x1, x22, #0x1b8
00000000005da9a8	mov	x0, x24
00000000005da9ac	bl	__ZN5ccSetC1ERKS_
00000000005da9b0	add	x25, x26, #0x210
00000000005da9b4	add	x1, x22, #0x210
00000000005da9b8	mov	x0, x25
00000000005da9bc	bl	__ZN5ccSetC1ERKS_
00000000005da9c0	add	x0, x26, #0x268
00000000005da9c4	add	x1, x22, #0x268
00000000005da9c8	bl	__ZN5ccSetC1ERKS_
00000000005da9cc	str	xzr, [x26, #0x2d0]
00000000005da9d0	movi.2d	v0, #0000000000000000
00000000005da9d4	str	q0, [x26, #0x2c0]
00000000005da9d8	ldr	x8, [x22, #0x2c0]
00000000005da9dc	str	x8, [x26, #0x2c0]
00000000005da9e0	ldr	x8, [x22, #0x2c8]
00000000005da9e4	str	x8, [x26, #0x2c8]
00000000005da9e8	ldr	x8, [x22, #0x2d0]
00000000005da9ec	str	x8, [x26, #0x2d0]
00000000005da9f0	str	xzr, [x22, #0x2d0]
00000000005da9f4	str	q0, [x22, #0x2c0]
00000000005da9f8	add	x8, x26, #0x2d8
00000000005da9fc	add	x9, x22, #0x2d8
00000000005daa00	str	xzr, [x26, #0x2e8]
00000000005daa04	str	q0, [x8]
00000000005daa08	ldr	x8, [x22, #0x2d8]
00000000005daa0c	str	x8, [x26, #0x2d8]
00000000005daa10	ldr	x8, [x22, #0x2e0]
00000000005daa14	str	x8, [x26, #0x2e0]
00000000005daa18	ldr	x8, [x22, #0x2e8]
00000000005daa1c	str	x8, [x26, #0x2e8]
00000000005daa20	str	xzr, [x22, #0x2e8]
00000000005daa24	str	q0, [x9]
00000000005daa28	str	xzr, [x26, #0x300]
00000000005daa2c	str	q0, [x26, #0x2f0]
00000000005daa30	ldr	x8, [x22, #0x2f0]
00000000005daa34	str	x8, [x26, #0x2f0]
00000000005daa38	ldr	x8, [x22, #0x2f8]
00000000005daa3c	str	x8, [x26, #0x2f8]
00000000005daa40	ldr	x8, [x22, #0x300]
00000000005daa44	str	x8, [x26, #0x300]
00000000005daa48	str	xzr, [x22, #0x300]
00000000005daa4c	str	q0, [x22, #0x2f0]
00000000005daa50	mov	x0, x26
00000000005daa54	ldp	x29, x30, [sp, #0x70]
00000000005daa58	ldp	x20, x19, [sp, #0x60]
00000000005daa5c	ldp	x22, x21, [sp, #0x50]
00000000005daa60	ldp	x24, x23, [sp, #0x40]
00000000005daa64	ldp	x26, x25, [sp, #0x30]
00000000005daa68	ldp	x28, x27, [sp, #0x20]
00000000005daa6c	add	sp, sp, #0x80
00000000005daa70	ret
00000000005daa74	mov	x22, x0
00000000005daa78	mov	x0, x25
00000000005daa7c	bl	__ZN5ccSetD1Ev
00000000005daa80	b	0x5daa88
00000000005daa84	mov	x22, x0
00000000005daa88	mov	x0, x24
00000000005daa8c	bl	__ZN5ccSetD1Ev
00000000005daa90	b	0x5daa98
00000000005daa94	mov	x22, x0
00000000005daa98	mov	x0, x23
00000000005daa9c	bl	__ZN5ccSetD1Ev
00000000005daaa0	b	0x5daaa8
00000000005daaa4	mov	x22, x0
00000000005daaa8	add	x23, x19, #0x18
00000000005daaac	add	x24, x19, #0x30
00000000005daab0	ldrsb	w8, [x26, #0x157]
00000000005daab4	tbz	w8, #0x1f, 0x5daac4
00000000005daab8	add	x8, x19, #0x48
00000000005daabc	ldr	x0, [x8]
00000000005daac0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005daac4	str	x24, [sp, #0x18]
00000000005daac8	add	x0, sp, #0x18
00000000005daacc	bl	__ZNSt3__16vectorI8SNLocantNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000005daad0	str	x23, [sp, #0x18]
00000000005daad4	add	x0, sp, #0x18
00000000005daad8	bl	__ZNSt3__16vectorI8SNLocantNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000005daadc	ldr	x0, [x19]
00000000005daae0	cbz	x0, 0x5daaec
00000000005daae4	str	x0, [x26, #0x100]
00000000005daae8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005daaec	ldr	x0, [x20]
00000000005daaf0	cbz	x0, 0x5daafc
00000000005daaf4	str	x0, [x26, #0xe8]
00000000005daaf8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005daafc	ldr	x0, [x28]
00000000005dab00	cbz	x0, 0x5dab0c
00000000005dab04	str	x0, [x26, #0xd0]
00000000005dab08	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005dab0c	ldr	x0, [x27]
00000000005dab10	cbz	x0, 0x5dab1c
00000000005dab14	str	x0, [x26, #0xb8]
00000000005dab18	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005dab1c	ldr	x1, [x21]
00000000005dab20	ldr	x0, [sp, #0x8]
00000000005dab24	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_6vectorIiNS_9allocatorIiEEEEEENS_19__map_value_compareIiS6_NS_4lessIiEELb1EEENS3_IS6_EEE7destroyEPNS_11__tree_nodeIS6_PvEE
00000000005dab28	ldr	x0, [sp, #0x10]
00000000005dab2c	bl	__ZN5ccSetD1Ev
00000000005dab30	b	0x5dab38
00000000005dab34	mov	x22, x0
00000000005dab38	ldrsb	w8, [x26, #0x17]
00000000005dab3c	tbz	w8, #0x1f, 0x5dab48
00000000005dab40	ldr	x0, [x26]
00000000005dab44	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005dab48	mov	x0, x22
00000000005dab4c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `SNParentHydrideBridgedFusedRing::GetChainBridgeAtoms(SNHydrideNumberingChoice const*) const`

- **符号原名**：`__ZNK31SNParentHydrideBridgedFusedRing19GetChainBridgeAtomsEPK24SNHydrideNumberingChoice`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：210 行

```asm
00000000005c24b8	sub	sp, sp, #0x120
00000000005c24bc	stp	x28, x27, [sp, #0xc0]
00000000005c24c0	stp	x26, x25, [sp, #0xd0]
00000000005c24c4	stp	x24, x23, [sp, #0xe0]
00000000005c24c8	stp	x22, x21, [sp, #0xf0]
00000000005c24cc	stp	x20, x19, [sp, #0x100]
00000000005c24d0	stp	x29, x30, [sp, #0x110]
00000000005c24d4	add	x29, sp, #0x110
00000000005c24d8	mov	x20, x0
00000000005c24dc	mov	x19, x8
00000000005c24e0	cbz	x1, 0x5c26a8
00000000005c24e4	mov	x21, x1
00000000005c24e8	add	x0, sp, #0x60
00000000005c24ec	mov	w1, #-0x1
00000000005c24f0	bl	__ZN5ccSetC1Ei
00000000005c24f4	ldr	x8, [x20, #0x828]
00000000005c24f8	ldr	x9, [x20, #0x820]
00000000005c24fc	cmp	x8, x9
00000000005c2500	b.eq	0x5c2698
00000000005c2504	mov	x23, #0x0
00000000005c2508	add	x24, x20, #0x6c0
00000000005c250c	mov	x25, #0xfafb
00000000005c2510	movk	x25, #0xfafa, lsl #16
00000000005c2514	movk	x25, #0xfafa, lsl #32
00000000005c2518	movk	x25, #0xfafa, lsl #48
00000000005c251c	mov	w26, #0x198
00000000005c2520	ldr	x8, [x20]
00000000005c2524	ldr	x8, [x8, #0xc8]
00000000005c2528	mov	x0, x20
00000000005c252c	blr	x8
00000000005c2530	cbz	w0, 0x5c2620
00000000005c2534	ldr	x8, [x20]
00000000005c2538	ldr	x8, [x8, #0xc0]
00000000005c253c	mov	x0, x20
00000000005c2540	blr	x8
00000000005c2544	cmp	w0, #0x2
00000000005c2548	b.lt	0x5c2620
00000000005c254c	ldr	x27, [x20, #0x6c8]
00000000005c2550	cmp	x27, x24
00000000005c2554	b.eq	0x5c2668
00000000005c2558	ldr	x22, [x27, #0x10]
00000000005c255c	ldr	x8, [x22]
00000000005c2560	ldr	x8, [x8, #0x1c8]
00000000005c2564	mov	x0, x22
00000000005c2568	blr	x8
00000000005c256c	add	x8, x22, #0x28
00000000005c2570	ldr	x28, [x8]
00000000005c2574	ldr	x22, [x27, #0x10]
00000000005c2578	ldr	x8, [x22]
00000000005c257c	ldr	x8, [x8, #0x1c8]
00000000005c2580	mov	x0, x22
00000000005c2584	blr	x8
00000000005c2588	add	x8, x22, #0x20
00000000005c258c	cmp	x28, x8
00000000005c2590	b.eq	0x5c268c
00000000005c2594	ldp	x8, x9, [x21, #0x8]
00000000005c2598	cmp	x8, x9
00000000005c259c	b.eq	0x5c25dc
00000000005c25a0	ldp	x10, x11, [x28, #0x18]
00000000005c25a4	cmp	x10, x11
00000000005c25a8	b.eq	0x5c25cc
00000000005c25ac	ldr	w12, [x8]
00000000005c25b0	mov	x13, x10
00000000005c25b4	ldr	w14, [x13]
00000000005c25b8	cmp	w12, w14
00000000005c25bc	b.eq	0x5c25dc
00000000005c25c0	add	x13, x13, #0x4
00000000005c25c4	cmp	x13, x11
00000000005c25c8	b.ne	0x5c25b4
00000000005c25cc	add	x8, x8, #0x4
00000000005c25d0	cmp	x8, x9
00000000005c25d4	b.ne	0x5c25a4
00000000005c25d8	b	0x5c25e4
00000000005c25dc	cmp	x8, x9
00000000005c25e0	b.ne	0x5c25ec
00000000005c25e4	add	x8, x28, #0x8
00000000005c25e8	b	0x5c2570
00000000005c25ec	add	x1, x28, #0x10
00000000005c25f0	ldr	x0, [x27, #0x10]
00000000005c25f4	ldr	x8, [x0]
00000000005c25f8	ldr	x9, [x8, #0x120]
00000000005c25fc	add	x8, sp, #0x8
00000000005c2600	blr	x9
00000000005c2604	add	x0, sp, #0x60
00000000005c2608	add	x1, sp, #0x8
00000000005c260c	bl	__ZN5ccSetpLERKS_
00000000005c2610	add	x0, sp, #0x8
00000000005c2614	bl	__ZN5ccSetD1Ev
00000000005c2618	ldr	x27, [x27, #0x8]
00000000005c261c	b	0x5c2550
00000000005c2620	ldr	x8, [x20, #0x820]
00000000005c2624	madd	x22, x23, x26, x8
00000000005c2628	ldr	x27, [x22, #0x8]
00000000005c262c	cmp	x27, x22
00000000005c2630	b.eq	0x5c265c
00000000005c2634	add	x0, x27, #0x10
00000000005c2638	mov	x1, x21
00000000005c263c	bl	__ZNK24SNHydrideNumberingChoiceeqERKS_
00000000005c2640	tbnz	w0, #0x0, 0x5c2654
00000000005c2644	ldr	x27, [x27, #0x8]
00000000005c2648	cmp	x27, x22
00000000005c264c	b.ne	0x5c2634
00000000005c2650	b	0x5c2658
00000000005c2654	mov	x22, x27
00000000005c2658	ldr	x8, [x20, #0x820]
00000000005c265c	madd	x9, x23, x26, x8
00000000005c2660	cmp	x22, x9
00000000005c2664	b.ne	0x5c26e0
00000000005c2668	add	x23, x23, #0x1
00000000005c266c	ldr	x8, [x20, #0x828]
00000000005c2670	ldr	x9, [x20, #0x820]
00000000005c2674	sub	x8, x8, x9
00000000005c2678	asr	x8, x8, #3
00000000005c267c	mul	x8, x8, x25
00000000005c2680	cmp	x8, x23
00000000005c2684	b.hi	0x5c2520
00000000005c2688	b	0x5c2698
00000000005c268c	add	x0, sp, #0x60
00000000005c2690	bl	__ZN5ccSet5clearEv
00000000005c2694	b	0x5c2668
00000000005c2698	add	x1, x20, #0x140
00000000005c269c	mov	x0, x19
00000000005c26a0	bl	__ZN5ccSetC1ERKS_
00000000005c26a4	b	0x5c2794
00000000005c26a8	ldr	x8, [x20]
00000000005c26ac	ldr	x8, [x8, #0x100]
00000000005c26b0	mov	x0, x20
00000000005c26b4	blr	x8
00000000005c26b8	mov	x1, x0
00000000005c26bc	mov	x0, x19
00000000005c26c0	ldp	x29, x30, [sp, #0x110]
00000000005c26c4	ldp	x20, x19, [sp, #0x100]
00000000005c26c8	ldp	x22, x21, [sp, #0xf0]
00000000005c26cc	ldp	x24, x23, [sp, #0xe0]
00000000005c26d0	ldp	x26, x25, [sp, #0xd0]
00000000005c26d4	ldp	x28, x27, [sp, #0xc0]
00000000005c26d8	add	sp, sp, #0x120
00000000005c26dc	b	__ZN5ccSetC1ERKS_
00000000005c26e0	and	x9, x23, #0xffffffff
00000000005c26e4	mov	w10, #0x198
00000000005c26e8	madd	x20, x9, x10, x8
00000000005c26ec	ldr	x8, [x20, #0x20]!
00000000005c26f0	mov	x21, x20
00000000005c26f4	ldr	x9, [x21, #0x8]!
00000000005c26f8	cmp	x9, x8
00000000005c26fc	b.eq	0x5c2788
00000000005c2700	mov	x22, #0x0
00000000005c2704	mov	w23, #0x308
00000000005c2708	mov	x24, #0xa3a1
00000000005c270c	movk	x24, #0x5f02, lsl #16
00000000005c2710	movk	x24, #0xfd5c, lsl #32
00000000005c2714	movk	x24, #0xa3a0, lsl #48
00000000005c2718	madd	x10, x22, x23, x8
00000000005c271c	ldr	x11, [x10, #0x2c8]
00000000005c2720	ldr	x10, [x10, #0x2c0]
00000000005c2724	cmp	x11, x10
00000000005c2728	b.eq	0x5c2770
00000000005c272c	mov	x25, #0x0
00000000005c2730	mov	w26, #0x160
00000000005c2734	add	x1, x10, x26
00000000005c2738	add	x0, sp, #0x60
00000000005c273c	bl	__ZN5ccSetpLERKS_
00000000005c2740	add	x25, x25, #0x1
00000000005c2744	ldr	x8, [x20]
00000000005c2748	madd	x9, x22, x23, x8
00000000005c274c	ldr	x11, [x9, #0x2c8]
00000000005c2750	ldr	x10, [x9, #0x2c0]
00000000005c2754	sub	x9, x11, x10
00000000005c2758	asr	x9, x9, #3
00000000005c275c	mul	x9, x9, x24
00000000005c2760	add	x26, x26, #0x308
00000000005c2764	cmp	x9, x25
00000000005c2768	b.hi	0x5c2734
00000000005c276c	ldr	x9, [x21]
00000000005c2770	add	x22, x22, #0x1
00000000005c2774	sub	x10, x9, x8
00000000005c2778	asr	x10, x10, #3
00000000005c277c	mul	x10, x10, x24
00000000005c2780	cmp	x10, x22
00000000005c2784	b.hi	0x5c2718
00000000005c2788	add	x1, sp, #0x60
00000000005c278c	mov	x0, x19
00000000005c2790	bl	__ZN5ccSetC1ERKS_
00000000005c2794	add	x0, sp, #0x60
00000000005c2798	bl	__ZN5ccSetD1Ev
00000000005c279c	ldp	x29, x30, [sp, #0x110]
00000000005c27a0	ldp	x20, x19, [sp, #0x100]
00000000005c27a4	ldp	x22, x21, [sp, #0xf0]
00000000005c27a8	ldp	x24, x23, [sp, #0xe0]
00000000005c27ac	ldp	x26, x25, [sp, #0xd0]
00000000005c27b0	ldp	x28, x27, [sp, #0xc0]
00000000005c27b4	add	sp, sp, #0x120
00000000005c27b8	ret
00000000005c27bc	b	0x5c27ec
00000000005c27c0	b	0x5c27ec
00000000005c27c4	mov	x19, x0
00000000005c27c8	add	x0, sp, #0x8
00000000005c27cc	bl	__ZN5ccSetD1Ev
00000000005c27d0	b	0x5c27f0
00000000005c27d4	b	0x5c27ec
00000000005c27d8	b	0x5c27ec
00000000005c27dc	b	0x5c27ec
00000000005c27e0	b	0x5c27ec
00000000005c27e4	b	0x5c27ec
00000000005c27e8	b	0x5c27ec
00000000005c27ec	mov	x19, x0
00000000005c27f0	add	x0, sp, #0x60
00000000005c27f4	bl	__ZN5ccSetD1Ev
00000000005c27f8	mov	x0, x19
00000000005c27fc	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `SNParentHydrideBridgedFusedRing::GetFusionAtoms(SNHydrideNumberingChoice const*) const`

- **符号原名**：`__ZNK31SNParentHydrideBridgedFusedRing14GetFusionAtomsEPK24SNHydrideNumberingChoice`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：202 行

```asm
00000000005c2b08	sub	sp, sp, #0xc0
00000000005c2b0c	stp	x28, x27, [sp, #0x60]
00000000005c2b10	stp	x26, x25, [sp, #0x70]
00000000005c2b14	stp	x24, x23, [sp, #0x80]
00000000005c2b18	stp	x22, x21, [sp, #0x90]
00000000005c2b1c	stp	x20, x19, [sp, #0xa0]
00000000005c2b20	stp	x29, x30, [sp, #0xb0]
00000000005c2b24	add	x29, sp, #0xb0
00000000005c2b28	mov	x20, x0
00000000005c2b2c	mov	x19, x8
00000000005c2b30	cbz	x1, 0x5c2de4
00000000005c2b34	mov	x21, x1
00000000005c2b38	str	x19, [sp]
00000000005c2b3c	add	x22, x20, #0x90
00000000005c2b40	mov	x0, x22
00000000005c2b44	bl	__ZN5ccSet5clearEv
00000000005c2b48	ldr	x8, [x20, #0x828]
00000000005c2b4c	ldr	x9, [x20, #0x820]
00000000005c2b50	cmp	x8, x9
00000000005c2b54	b.eq	0x5c2db8
00000000005c2b58	mov	x24, #0x0
00000000005c2b5c	add	x25, x20, #0x6c0
00000000005c2b60	mov	x26, #0xfafb
00000000005c2b64	movk	x26, #0xfafa, lsl #16
00000000005c2b68	movk	x26, #0xfafa, lsl #32
00000000005c2b6c	movk	x26, #0xfafa, lsl #48
00000000005c2b70	mov	w27, #0x198
00000000005c2b74	ldr	x8, [x20]
00000000005c2b78	ldr	x8, [x8, #0xc8]
00000000005c2b7c	mov	x0, x20
00000000005c2b80	blr	x8
00000000005c2b84	cbz	w0, 0x5c2c6c
00000000005c2b88	ldr	x8, [x20]
00000000005c2b8c	ldr	x8, [x8, #0xc0]
00000000005c2b90	mov	x0, x20
00000000005c2b94	blr	x8
00000000005c2b98	cmp	w0, #0x2
00000000005c2b9c	b.lt	0x5c2c6c
00000000005c2ba0	ldr	x28, [x20, #0x6c8]
00000000005c2ba4	cmp	x28, x25
00000000005c2ba8	b.eq	0x5c2d98
00000000005c2bac	ldr	x23, [x28, #0x10]
00000000005c2bb0	ldr	x8, [x23]
00000000005c2bb4	ldr	x8, [x8, #0x1c8]
00000000005c2bb8	mov	x0, x23
00000000005c2bbc	blr	x8
00000000005c2bc0	ldr	x23, [x23, #0x28]
00000000005c2bc4	ldr	x0, [x28, #0x10]
00000000005c2bc8	mov	x19, x0
00000000005c2bcc	ldr	x8, [x19], #0x20
00000000005c2bd0	ldr	x8, [x8, #0x1c8]
00000000005c2bd4	blr	x8
00000000005c2bd8	cmp	x23, x19
00000000005c2bdc	b.eq	0x5c2d90
00000000005c2be0	ldp	x8, x9, [x21, #0x8]
00000000005c2be4	cmp	x8, x9
00000000005c2be8	b.eq	0x5c2c28
00000000005c2bec	ldp	x10, x11, [x23, #0x18]
00000000005c2bf0	cmp	x10, x11
00000000005c2bf4	b.eq	0x5c2c18
00000000005c2bf8	ldr	w12, [x8]
00000000005c2bfc	mov	x13, x10
00000000005c2c00	ldr	w14, [x13]
00000000005c2c04	cmp	w12, w14
00000000005c2c08	b.eq	0x5c2c28
00000000005c2c0c	add	x13, x13, #0x4
00000000005c2c10	cmp	x13, x11
00000000005c2c14	b.ne	0x5c2c00
00000000005c2c18	add	x8, x8, #0x4
00000000005c2c1c	cmp	x8, x9
00000000005c2c20	b.ne	0x5c2bf0
00000000005c2c24	b	0x5c2c30
00000000005c2c28	cmp	x8, x9
00000000005c2c2c	b.ne	0x5c2c38
00000000005c2c30	ldr	x23, [x23, #0x8]
00000000005c2c34	b	0x5c2bc4
00000000005c2c38	add	x1, x23, #0x10
00000000005c2c3c	ldr	x0, [x28, #0x10]
00000000005c2c40	ldr	x8, [x0]
00000000005c2c44	ldr	x9, [x8, #0x128]
00000000005c2c48	add	x8, sp, #0x8
00000000005c2c4c	blr	x9
00000000005c2c50	add	x1, sp, #0x8
00000000005c2c54	mov	x0, x22
00000000005c2c58	bl	__ZN5ccSetpLERKS_
00000000005c2c5c	add	x0, sp, #0x8
00000000005c2c60	bl	__ZN5ccSetD1Ev
00000000005c2c64	ldr	x28, [x28, #0x8]
00000000005c2c68	b	0x5c2ba4
00000000005c2c6c	ldr	x8, [x20, #0x820]
00000000005c2c70	madd	x23, x24, x27, x8
00000000005c2c74	ldr	x28, [x23, #0x8]
00000000005c2c78	cmp	x28, x23
00000000005c2c7c	b.eq	0x5c2ca8
00000000005c2c80	add	x0, x28, #0x10
00000000005c2c84	mov	x1, x21
00000000005c2c88	bl	__ZNK24SNHydrideNumberingChoiceeqERKS_
00000000005c2c8c	tbnz	w0, #0x0, 0x5c2ca0
00000000005c2c90	ldr	x28, [x28, #0x8]
00000000005c2c94	cmp	x28, x23
00000000005c2c98	b.ne	0x5c2c80
00000000005c2c9c	b	0x5c2ca4
00000000005c2ca0	mov	x23, x28
00000000005c2ca4	ldr	x8, [x20, #0x820]
00000000005c2ca8	madd	x9, x24, x27, x8
00000000005c2cac	cmp	x23, x9
00000000005c2cb0	b.eq	0x5c2d98
00000000005c2cb4	mul	x19, x24, x27
00000000005c2cb8	add	x8, x8, x19
00000000005c2cbc	ldr	x8, [x8, #0x18]
00000000005c2cc0	ldr	x8, [x8, #0xf8]
00000000005c2cc4	ldr	x9, [x8, #0x258]
00000000005c2cc8	add	x8, x8, #0x260
00000000005c2ccc	cmp	x9, #0x0
00000000005c2cd0	csel	x0, x8, x9, eq
00000000005c2cd4	ldr	x8, [x0]
00000000005c2cd8	ldr	x8, [x8, #0x110]
00000000005c2cdc	blr	x8
00000000005c2ce0	mov	x23, x0
00000000005c2ce4	ldr	x8, [x20, #0x820]
00000000005c2ce8	add	x8, x8, x19
00000000005c2cec	ldr	x8, [x8, #0x18]
00000000005c2cf0	ldr	x8, [x8, #0xf8]
00000000005c2cf4	ldr	x9, [x8, #0x258]
00000000005c2cf8	add	x8, x8, #0x260
00000000005c2cfc	cmp	x9, #0x0
00000000005c2d00	csel	x0, x8, x9, eq
00000000005c2d04	ldr	x8, [x0]
00000000005c2d08	ldr	x8, [x8, #0x110]
00000000005c2d0c	blr	x8
00000000005c2d10	mov	x0, x23
00000000005c2d14	mov	w1, #-0x1
00000000005c2d18	bl	__ZNK5ccSet7NextMemEi
00000000005c2d1c	str	w0, [sp, #0x8]
00000000005c2d20	cmn	w0, #0x1
00000000005c2d24	b.eq	0x5c2d98
00000000005c2d28	ldr	x8, [x20, #0x820]
00000000005c2d2c	mul	x19, x24, x27
00000000005c2d30	add	x8, x8, x19
00000000005c2d34	ldr	x8, [x8, #0x18]
00000000005c2d38	ldr	x0, [x8, #0xf8]
00000000005c2d3c	ldr	x8, [x0]
00000000005c2d40	ldr	x8, [x8, #0x58]
00000000005c2d44	add	x1, sp, #0x8
00000000005c2d48	blr	x8
00000000005c2d4c	mov	x1, x0
00000000005c2d50	mov	x0, x22
00000000005c2d54	mov	w2, #0x1
00000000005c2d58	bl	__ZN5ccSet6SetMemEib
00000000005c2d5c	ldr	x8, [x20, #0x820]
00000000005c2d60	add	x8, x8, x19
00000000005c2d64	ldr	x8, [x8, #0x18]
00000000005c2d68	ldr	x8, [x8, #0xf8]
00000000005c2d6c	ldr	x9, [x8, #0x258]
00000000005c2d70	add	x8, x8, #0x260
00000000005c2d74	cmp	x9, #0x0
00000000005c2d78	csel	x0, x8, x9, eq
00000000005c2d7c	ldr	x8, [x0]
00000000005c2d80	ldr	x8, [x8, #0x110]
00000000005c2d84	blr	x8
00000000005c2d88	ldr	w1, [sp, #0x8]
00000000005c2d8c	b	0x5c2d18
00000000005c2d90	mov	x0, x22
00000000005c2d94	bl	__ZN5ccSet5clearEv
00000000005c2d98	add	x24, x24, #0x1
00000000005c2d9c	ldr	x8, [x20, #0x828]
00000000005c2da0	ldr	x9, [x20, #0x820]
00000000005c2da4	sub	x8, x8, x9
00000000005c2da8	asr	x8, x8, #3
00000000005c2dac	mul	x8, x8, x26
00000000005c2db0	cmp	x8, x24
00000000005c2db4	b.hi	0x5c2b74
00000000005c2db8	ldr	x0, [sp]
00000000005c2dbc	mov	x1, x22
00000000005c2dc0	bl	__ZN5ccSetC1ERKS_
00000000005c2dc4	ldp	x29, x30, [sp, #0xb0]
00000000005c2dc8	ldp	x20, x19, [sp, #0xa0]
00000000005c2dcc	ldp	x22, x21, [sp, #0x90]
00000000005c2dd0	ldp	x24, x23, [sp, #0x80]
00000000005c2dd4	ldp	x26, x25, [sp, #0x70]
00000000005c2dd8	ldp	x28, x27, [sp, #0x60]
00000000005c2ddc	add	sp, sp, #0xc0
00000000005c2de0	ret
00000000005c2de4	ldr	x8, [x20]
00000000005c2de8	ldr	x8, [x8, #0x110]
00000000005c2dec	mov	x0, x20
00000000005c2df0	blr	x8
00000000005c2df4	mov	x1, x0
00000000005c2df8	mov	x0, x19
00000000005c2dfc	ldp	x29, x30, [sp, #0xb0]
00000000005c2e00	ldp	x20, x19, [sp, #0xa0]
00000000005c2e04	ldp	x22, x21, [sp, #0x90]
00000000005c2e08	ldp	x24, x23, [sp, #0x80]
00000000005c2e0c	ldp	x26, x25, [sp, #0x70]
00000000005c2e10	ldp	x28, x27, [sp, #0x60]
00000000005c2e14	add	sp, sp, #0xc0
00000000005c2e18	b	__ZN5ccSetC1ERKS_
00000000005c2e1c	mov	x19, x0
00000000005c2e20	add	x0, sp, #0x8
00000000005c2e24	bl	__ZN5ccSetD1Ev
00000000005c2e28	mov	x0, x19
00000000005c2e2c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `SNParentHydrideBridgedFusedRing::GetInteriorAtoms(SNHydrideNumberingChoice const*) const`

- **符号原名**：`__ZNK31SNParentHydrideBridgedFusedRing16GetInteriorAtomsEPK24SNHydrideNumberingChoice`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：202 行

```asm
00000000005c2e30	sub	sp, sp, #0xc0
00000000005c2e34	stp	x28, x27, [sp, #0x60]
00000000005c2e38	stp	x26, x25, [sp, #0x70]
00000000005c2e3c	stp	x24, x23, [sp, #0x80]
00000000005c2e40	stp	x22, x21, [sp, #0x90]
00000000005c2e44	stp	x20, x19, [sp, #0xa0]
00000000005c2e48	stp	x29, x30, [sp, #0xb0]
00000000005c2e4c	add	x29, sp, #0xb0
00000000005c2e50	mov	x20, x0
00000000005c2e54	mov	x19, x8
00000000005c2e58	cbz	x1, 0x5c310c
00000000005c2e5c	mov	x21, x1
00000000005c2e60	str	x19, [sp]
00000000005c2e64	add	x22, x20, #0x38
00000000005c2e68	mov	x0, x22
00000000005c2e6c	bl	__ZN5ccSet5clearEv
00000000005c2e70	ldr	x8, [x20, #0x828]
00000000005c2e74	ldr	x9, [x20, #0x820]
00000000005c2e78	cmp	x8, x9
00000000005c2e7c	b.eq	0x5c30e0
00000000005c2e80	mov	x24, #0x0
00000000005c2e84	add	x25, x20, #0x6c0
00000000005c2e88	mov	x26, #0xfafb
00000000005c2e8c	movk	x26, #0xfafa, lsl #16
00000000005c2e90	movk	x26, #0xfafa, lsl #32
00000000005c2e94	movk	x26, #0xfafa, lsl #48
00000000005c2e98	mov	w27, #0x198
00000000005c2e9c	ldr	x8, [x20]
00000000005c2ea0	ldr	x8, [x8, #0xc8]
00000000005c2ea4	mov	x0, x20
00000000005c2ea8	blr	x8
00000000005c2eac	cbz	w0, 0x5c2f94
00000000005c2eb0	ldr	x8, [x20]
00000000005c2eb4	ldr	x8, [x8, #0xc0]
00000000005c2eb8	mov	x0, x20
00000000005c2ebc	blr	x8
00000000005c2ec0	cmp	w0, #0x2
00000000005c2ec4	b.lt	0x5c2f94
00000000005c2ec8	ldr	x28, [x20, #0x6c8]
00000000005c2ecc	cmp	x28, x25
00000000005c2ed0	b.eq	0x5c30c0
00000000005c2ed4	ldr	x23, [x28, #0x10]
00000000005c2ed8	ldr	x8, [x23]
00000000005c2edc	ldr	x8, [x8, #0x1c8]
00000000005c2ee0	mov	x0, x23
00000000005c2ee4	blr	x8
00000000005c2ee8	ldr	x23, [x23, #0x28]
00000000005c2eec	ldr	x0, [x28, #0x10]
00000000005c2ef0	mov	x19, x0
00000000005c2ef4	ldr	x8, [x19], #0x20
00000000005c2ef8	ldr	x8, [x8, #0x1c8]
00000000005c2efc	blr	x8
00000000005c2f00	cmp	x23, x19
00000000005c2f04	b.eq	0x5c30b8
00000000005c2f08	ldp	x8, x9, [x21, #0x8]
00000000005c2f0c	cmp	x8, x9
00000000005c2f10	b.eq	0x5c2f50
00000000005c2f14	ldp	x10, x11, [x23, #0x18]
00000000005c2f18	cmp	x10, x11
00000000005c2f1c	b.eq	0x5c2f40
00000000005c2f20	ldr	w12, [x8]
00000000005c2f24	mov	x13, x10
00000000005c2f28	ldr	w14, [x13]
00000000005c2f2c	cmp	w12, w14
00000000005c2f30	b.eq	0x5c2f50
00000000005c2f34	add	x13, x13, #0x4
00000000005c2f38	cmp	x13, x11
00000000005c2f3c	b.ne	0x5c2f28
00000000005c2f40	add	x8, x8, #0x4
00000000005c2f44	cmp	x8, x9
00000000005c2f48	b.ne	0x5c2f18
00000000005c2f4c	b	0x5c2f58
00000000005c2f50	cmp	x8, x9
00000000005c2f54	b.ne	0x5c2f60
00000000005c2f58	ldr	x23, [x23, #0x8]
00000000005c2f5c	b	0x5c2eec
00000000005c2f60	add	x1, x23, #0x10
00000000005c2f64	ldr	x0, [x28, #0x10]
00000000005c2f68	ldr	x8, [x0]
00000000005c2f6c	ldr	x9, [x8, #0x130]
00000000005c2f70	add	x8, sp, #0x8
00000000005c2f74	blr	x9
00000000005c2f78	add	x1, sp, #0x8
00000000005c2f7c	mov	x0, x22
00000000005c2f80	bl	__ZN5ccSetpLERKS_
00000000005c2f84	add	x0, sp, #0x8
00000000005c2f88	bl	__ZN5ccSetD1Ev
00000000005c2f8c	ldr	x28, [x28, #0x8]
00000000005c2f90	b	0x5c2ecc
00000000005c2f94	ldr	x8, [x20, #0x820]
00000000005c2f98	madd	x23, x24, x27, x8
00000000005c2f9c	ldr	x28, [x23, #0x8]
00000000005c2fa0	cmp	x28, x23
00000000005c2fa4	b.eq	0x5c2fd0
00000000005c2fa8	add	x0, x28, #0x10
00000000005c2fac	mov	x1, x21
00000000005c2fb0	bl	__ZNK24SNHydrideNumberingChoiceeqERKS_
00000000005c2fb4	tbnz	w0, #0x0, 0x5c2fc8
00000000005c2fb8	ldr	x28, [x28, #0x8]
00000000005c2fbc	cmp	x28, x23
00000000005c2fc0	b.ne	0x5c2fa8
00000000005c2fc4	b	0x5c2fcc
00000000005c2fc8	mov	x23, x28
00000000005c2fcc	ldr	x8, [x20, #0x820]
00000000005c2fd0	madd	x9, x24, x27, x8
00000000005c2fd4	cmp	x23, x9
00000000005c2fd8	b.eq	0x5c30c0
00000000005c2fdc	mul	x19, x24, x27
00000000005c2fe0	add	x8, x8, x19
00000000005c2fe4	ldr	x8, [x8, #0x18]
00000000005c2fe8	ldr	x8, [x8, #0xf8]
00000000005c2fec	ldr	x9, [x8, #0x258]
00000000005c2ff0	add	x8, x8, #0x260
00000000005c2ff4	cmp	x9, #0x0
00000000005c2ff8	csel	x0, x8, x9, eq
00000000005c2ffc	ldr	x8, [x0]
00000000005c3000	ldr	x8, [x8, #0x38]
00000000005c3004	blr	x8
00000000005c3008	mov	x23, x0
00000000005c300c	ldr	x8, [x20, #0x820]
00000000005c3010	add	x8, x8, x19
00000000005c3014	ldr	x8, [x8, #0x18]
00000000005c3018	ldr	x8, [x8, #0xf8]
00000000005c301c	ldr	x9, [x8, #0x258]
00000000005c3020	add	x8, x8, #0x260
00000000005c3024	cmp	x9, #0x0
00000000005c3028	csel	x0, x8, x9, eq
00000000005c302c	ldr	x8, [x0]
00000000005c3030	ldr	x8, [x8, #0x38]
00000000005c3034	blr	x8
00000000005c3038	mov	x0, x23
00000000005c303c	mov	w1, #-0x1
00000000005c3040	bl	__ZNK5ccSet7NextMemEi
00000000005c3044	str	w0, [sp, #0x8]
00000000005c3048	cmn	w0, #0x1
00000000005c304c	b.eq	0x5c30c0
00000000005c3050	ldr	x8, [x20, #0x820]
00000000005c3054	mul	x19, x24, x27
00000000005c3058	add	x8, x8, x19
00000000005c305c	ldr	x8, [x8, #0x18]
00000000005c3060	ldr	x0, [x8, #0xf8]
00000000005c3064	ldr	x8, [x0]
00000000005c3068	ldr	x8, [x8, #0x58]
00000000005c306c	add	x1, sp, #0x8
00000000005c3070	blr	x8
00000000005c3074	mov	x1, x0
00000000005c3078	mov	x0, x22
00000000005c307c	mov	w2, #0x1
00000000005c3080	bl	__ZN5ccSet6SetMemEib
00000000005c3084	ldr	x8, [x20, #0x820]
00000000005c3088	add	x8, x8, x19
00000000005c308c	ldr	x8, [x8, #0x18]
00000000005c3090	ldr	x8, [x8, #0xf8]
00000000005c3094	ldr	x9, [x8, #0x258]
00000000005c3098	add	x8, x8, #0x260
00000000005c309c	cmp	x9, #0x0
00000000005c30a0	csel	x0, x8, x9, eq
00000000005c30a4	ldr	x8, [x0]
00000000005c30a8	ldr	x8, [x8, #0x38]
00000000005c30ac	blr	x8
00000000005c30b0	ldr	w1, [sp, #0x8]
00000000005c30b4	b	0x5c3040
00000000005c30b8	mov	x0, x22
00000000005c30bc	bl	__ZN5ccSet5clearEv
00000000005c30c0	add	x24, x24, #0x1
00000000005c30c4	ldr	x8, [x20, #0x828]
00000000005c30c8	ldr	x9, [x20, #0x820]
00000000005c30cc	sub	x8, x8, x9
00000000005c30d0	asr	x8, x8, #3
00000000005c30d4	mul	x8, x8, x26
00000000005c30d8	cmp	x8, x24
00000000005c30dc	b.hi	0x5c2e9c
00000000005c30e0	ldr	x0, [sp]
00000000005c30e4	mov	x1, x22
00000000005c30e8	bl	__ZN5ccSetC1ERKS_
00000000005c30ec	ldp	x29, x30, [sp, #0xb0]
00000000005c30f0	ldp	x20, x19, [sp, #0xa0]
00000000005c30f4	ldp	x22, x21, [sp, #0x90]
00000000005c30f8	ldp	x24, x23, [sp, #0x80]
00000000005c30fc	ldp	x26, x25, [sp, #0x70]
00000000005c3100	ldp	x28, x27, [sp, #0x60]
00000000005c3104	add	sp, sp, #0xc0
00000000005c3108	ret
00000000005c310c	ldr	x8, [x20]
00000000005c3110	ldr	x8, [x8, #0x38]
00000000005c3114	mov	x0, x20
00000000005c3118	blr	x8
00000000005c311c	mov	x1, x0
00000000005c3120	mov	x0, x19
00000000005c3124	ldp	x29, x30, [sp, #0xb0]
00000000005c3128	ldp	x20, x19, [sp, #0xa0]
00000000005c312c	ldp	x22, x21, [sp, #0x90]
00000000005c3130	ldp	x24, x23, [sp, #0x80]
00000000005c3134	ldp	x26, x25, [sp, #0x70]
00000000005c3138	ldp	x28, x27, [sp, #0x60]
00000000005c313c	add	sp, sp, #0xc0
00000000005c3140	b	__ZN5ccSetC1ERKS_
00000000005c3144	mov	x19, x0
00000000005c3148	add	x0, sp, #0x8
00000000005c314c	bl	__ZN5ccSetD1Ev
00000000005c3150	mov	x0, x19
00000000005c3154	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `SNParentHydrideBridgedFusedRing::GetBridgeheadAtoms(SNHydrideNumberingChoice const*) const`

- **符号原名**：`__ZNK31SNParentHydrideBridgedFusedRing18GetBridgeheadAtomsEPK24SNHydrideNumberingChoice`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：194 行

```asm
00000000005c2800	sub	sp, sp, #0x120
00000000005c2804	stp	x28, x27, [sp, #0xc0]
00000000005c2808	stp	x26, x25, [sp, #0xd0]
00000000005c280c	stp	x24, x23, [sp, #0xe0]
00000000005c2810	stp	x22, x21, [sp, #0xf0]
00000000005c2814	stp	x20, x19, [sp, #0x100]
00000000005c2818	stp	x29, x30, [sp, #0x110]
00000000005c281c	add	x29, sp, #0x110
00000000005c2820	mov	x20, x0
00000000005c2824	mov	x19, x8
00000000005c2828	cbz	x1, 0x5c29f0
00000000005c282c	mov	x21, x1
00000000005c2830	add	x0, sp, #0x60
00000000005c2834	mov	w1, #-0x1
00000000005c2838	bl	__ZN5ccSetC1Ei
00000000005c283c	ldr	x8, [x20, #0x828]
00000000005c2840	ldr	x9, [x20, #0x820]
00000000005c2844	cmp	x8, x9
00000000005c2848	b.eq	0x5c29e0
00000000005c284c	mov	x23, #0x0
00000000005c2850	add	x24, x20, #0x6c0
00000000005c2854	mov	x25, #0xfafb
00000000005c2858	movk	x25, #0xfafa, lsl #16
00000000005c285c	movk	x25, #0xfafa, lsl #32
00000000005c2860	movk	x25, #0xfafa, lsl #48
00000000005c2864	mov	w26, #0x198
00000000005c2868	ldr	x8, [x20]
00000000005c286c	ldr	x8, [x8, #0xc8]
00000000005c2870	mov	x0, x20
00000000005c2874	blr	x8
00000000005c2878	cbz	w0, 0x5c2968
00000000005c287c	ldr	x8, [x20]
00000000005c2880	ldr	x8, [x8, #0xc0]
00000000005c2884	mov	x0, x20
00000000005c2888	blr	x8
00000000005c288c	cmp	w0, #0x2
00000000005c2890	b.lt	0x5c2968
00000000005c2894	ldr	x27, [x20, #0x6c8]
00000000005c2898	cmp	x27, x24
00000000005c289c	b.eq	0x5c29b0
00000000005c28a0	ldr	x22, [x27, #0x10]
00000000005c28a4	ldr	x8, [x22]
00000000005c28a8	ldr	x8, [x8, #0x1c8]
00000000005c28ac	mov	x0, x22
00000000005c28b0	blr	x8
00000000005c28b4	add	x8, x22, #0x28
00000000005c28b8	ldr	x28, [x8]
00000000005c28bc	ldr	x22, [x27, #0x10]
00000000005c28c0	ldr	x8, [x22]
00000000005c28c4	ldr	x8, [x8, #0x1c8]
00000000005c28c8	mov	x0, x22
00000000005c28cc	blr	x8
00000000005c28d0	add	x8, x22, #0x20
00000000005c28d4	cmp	x28, x8
00000000005c28d8	b.eq	0x5c29d4
00000000005c28dc	ldp	x8, x9, [x21, #0x8]
00000000005c28e0	cmp	x8, x9
00000000005c28e4	b.eq	0x5c2924
00000000005c28e8	ldp	x10, x11, [x28, #0x18]
00000000005c28ec	cmp	x10, x11
00000000005c28f0	b.eq	0x5c2914
00000000005c28f4	ldr	w12, [x8]
00000000005c28f8	mov	x13, x10
00000000005c28fc	ldr	w14, [x13]
00000000005c2900	cmp	w12, w14
00000000005c2904	b.eq	0x5c2924
00000000005c2908	add	x13, x13, #0x4
00000000005c290c	cmp	x13, x11
00000000005c2910	b.ne	0x5c28fc
00000000005c2914	add	x8, x8, #0x4
00000000005c2918	cmp	x8, x9
00000000005c291c	b.ne	0x5c28ec
00000000005c2920	b	0x5c292c
00000000005c2924	cmp	x8, x9
00000000005c2928	b.ne	0x5c2934
00000000005c292c	add	x8, x28, #0x8
00000000005c2930	b	0x5c28b8
00000000005c2934	add	x1, x28, #0x10
00000000005c2938	ldr	x0, [x27, #0x10]
00000000005c293c	ldr	x8, [x0]
00000000005c2940	ldr	x9, [x8, #0x120]
00000000005c2944	add	x8, sp, #0x8
00000000005c2948	blr	x9
00000000005c294c	add	x0, sp, #0x60
00000000005c2950	add	x1, sp, #0x8
00000000005c2954	bl	__ZN5ccSetpLERKS_
00000000005c2958	add	x0, sp, #0x8
00000000005c295c	bl	__ZN5ccSetD1Ev
00000000005c2960	ldr	x27, [x27, #0x8]
00000000005c2964	b	0x5c2898
00000000005c2968	ldr	x8, [x20, #0x820]
00000000005c296c	madd	x22, x23, x26, x8
00000000005c2970	ldr	x27, [x22, #0x8]
00000000005c2974	cmp	x27, x22
00000000005c2978	b.eq	0x5c29a4
00000000005c297c	add	x0, x27, #0x10
00000000005c2980	mov	x1, x21
00000000005c2984	bl	__ZNK24SNHydrideNumberingChoiceeqERKS_
00000000005c2988	tbnz	w0, #0x0, 0x5c299c
00000000005c298c	ldr	x27, [x27, #0x8]
00000000005c2990	cmp	x27, x22
00000000005c2994	b.ne	0x5c297c
00000000005c2998	b	0x5c29a0
00000000005c299c	mov	x22, x27
00000000005c29a0	ldr	x8, [x20, #0x820]
00000000005c29a4	madd	x9, x23, x26, x8
00000000005c29a8	cmp	x22, x9
00000000005c29ac	b.ne	0x5c2a28
00000000005c29b0	add	x23, x23, #0x1
00000000005c29b4	ldr	x8, [x20, #0x828]
00000000005c29b8	ldr	x9, [x20, #0x820]
00000000005c29bc	sub	x8, x8, x9
00000000005c29c0	asr	x8, x8, #3
00000000005c29c4	mul	x8, x8, x25
00000000005c29c8	cmp	x8, x23
00000000005c29cc	b.hi	0x5c2868
00000000005c29d0	b	0x5c29e0
00000000005c29d4	add	x0, sp, #0x60
00000000005c29d8	bl	__ZN5ccSet5clearEv
00000000005c29dc	b	0x5c29b0
00000000005c29e0	add	x1, x20, #0x140
00000000005c29e4	mov	x0, x19
00000000005c29e8	bl	__ZN5ccSetC1ERKS_
00000000005c29ec	b	0x5c2a9c
00000000005c29f0	ldr	x8, [x20]
00000000005c29f4	ldr	x8, [x8, #0x108]
00000000005c29f8	mov	x0, x20
00000000005c29fc	blr	x8
00000000005c2a00	mov	x1, x0
00000000005c2a04	mov	x0, x19
00000000005c2a08	ldp	x29, x30, [sp, #0x110]
00000000005c2a0c	ldp	x20, x19, [sp, #0x100]
00000000005c2a10	ldp	x22, x21, [sp, #0xf0]
00000000005c2a14	ldp	x24, x23, [sp, #0xe0]
00000000005c2a18	ldp	x26, x25, [sp, #0xd0]
00000000005c2a1c	ldp	x28, x27, [sp, #0xc0]
00000000005c2a20	add	sp, sp, #0x120
00000000005c2a24	b	__ZN5ccSetC1ERKS_
00000000005c2a28	and	x9, x23, #0xffffffff
00000000005c2a2c	mov	w10, #0x198
00000000005c2a30	madd	x20, x9, x10, x8
00000000005c2a34	ldr	x8, [x20, #0x20]!
00000000005c2a38	mov	x21, x20
00000000005c2a3c	ldr	x9, [x21, #0x8]!
00000000005c2a40	cmp	x9, x8
00000000005c2a44	b.eq	0x5c2a90
00000000005c2a48	mov	x22, #0x0
00000000005c2a4c	mov	w23, #0x210
00000000005c2a50	mov	x24, #0xa3a1
00000000005c2a54	movk	x24, #0x5f02, lsl #16
00000000005c2a58	movk	x24, #0xfd5c, lsl #32
00000000005c2a5c	movk	x24, #0xa3a0, lsl #48
00000000005c2a60	add	x1, x8, x23
00000000005c2a64	add	x0, sp, #0x60
00000000005c2a68	bl	__ZN5ccSetpLERKS_
00000000005c2a6c	add	x22, x22, #0x1
00000000005c2a70	ldr	x9, [x21]
00000000005c2a74	ldr	x8, [x20]
00000000005c2a78	sub	x9, x9, x8
00000000005c2a7c	asr	x9, x9, #3
00000000005c2a80	mul	x9, x9, x24
00000000005c2a84	add	x23, x23, #0x308
00000000005c2a88	cmp	x9, x22
00000000005c2a8c	b.hi	0x5c2a60
00000000005c2a90	add	x1, sp, #0x60
00000000005c2a94	mov	x0, x19
00000000005c2a98	bl	__ZN5ccSetC1ERKS_
00000000005c2a9c	add	x0, sp, #0x60
00000000005c2aa0	bl	__ZN5ccSetD1Ev
00000000005c2aa4	ldp	x29, x30, [sp, #0x110]
00000000005c2aa8	ldp	x20, x19, [sp, #0x100]
00000000005c2aac	ldp	x22, x21, [sp, #0xf0]
00000000005c2ab0	ldp	x24, x23, [sp, #0xe0]
00000000005c2ab4	ldp	x26, x25, [sp, #0xd0]
00000000005c2ab8	ldp	x28, x27, [sp, #0xc0]
00000000005c2abc	add	sp, sp, #0x120
00000000005c2ac0	ret
00000000005c2ac4	b	0x5c2af4
00000000005c2ac8	b	0x5c2af4
00000000005c2acc	mov	x19, x0
00000000005c2ad0	add	x0, sp, #0x8
00000000005c2ad4	bl	__ZN5ccSetD1Ev
00000000005c2ad8	b	0x5c2af8
00000000005c2adc	b	0x5c2af4
00000000005c2ae0	b	0x5c2af4
00000000005c2ae4	b	0x5c2af4
00000000005c2ae8	b	0x5c2af4
00000000005c2aec	b	0x5c2af4
00000000005c2af0	b	0x5c2af4
00000000005c2af4	mov	x19, x0
00000000005c2af8	add	x0, sp, #0x60
00000000005c2afc	bl	__ZN5ccSetD1Ev
00000000005c2b00	mov	x0, x19
00000000005c2b04	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `SNParentHydrideBridgedFusedRing::CompareAllBridges(SNParentHydrideBridgedFusedRing::FRS_AND_BRIDGES const&, SNParentHydrideBridgedFusedRing::FRS_AND_BRIDGES const&)`

- **符号原名**：`__ZN31SNParentHydrideBridgedFusedRing17CompareAllBridgesERKNS_15FRS_AND_BRIDGESES2_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：184 行

```asm
00000000005c80cc	sub	sp, sp, #0x80
00000000005c80d0	stp	x24, x23, [sp, #0x40]
00000000005c80d4	stp	x22, x21, [sp, #0x50]
00000000005c80d8	stp	x20, x19, [sp, #0x60]
00000000005c80dc	stp	x29, x30, [sp, #0x70]
00000000005c80e0	add	x29, sp, #0x70
00000000005c80e4	ldr	w8, [x0, #0x38]
00000000005c80e8	ldr	w9, [x1, #0x38]
00000000005c80ec	cmp	w8, w9
00000000005c80f0	b.lt	0x5c811c
00000000005c80f4	b.gt	0x5c8128
00000000005c80f8	ldr	w8, [x0, #0x3c]
00000000005c80fc	ldr	w9, [x1, #0x3c]
00000000005c8100	cmp	w8, w9
00000000005c8104	b.lt	0x5c811c
00000000005c8108	b.gt	0x5c8128
00000000005c810c	ldr	w8, [x0, #0x40]
00000000005c8110	ldr	w9, [x1, #0x40]
00000000005c8114	cmp	w8, w9
00000000005c8118	b.ge	0x5c8124
00000000005c811c	mov	w0, #0x0
00000000005c8120	b	0x5c812c
00000000005c8124	b.le	0x5c8144
00000000005c8128	mov	w0, #0x1
00000000005c812c	ldp	x29, x30, [sp, #0x70]
00000000005c8130	ldp	x20, x19, [sp, #0x60]
00000000005c8134	ldp	x22, x21, [sp, #0x50]
00000000005c8138	ldp	x24, x23, [sp, #0x40]
00000000005c813c	add	sp, sp, #0x80
00000000005c8140	ret
00000000005c8144	ldr	x22, [x0, #0x48]
00000000005c8148	add	x19, x0, #0x50
00000000005c814c	cmp	x22, x19
00000000005c8150	b.eq	0x5c8368
00000000005c8154	ldr	x21, [x1, #0x48]
00000000005c8158	add	x20, x1, #0x50
00000000005c815c	ldr	w8, [x22, #0x20]
00000000005c8160	ldr	w9, [x21, #0x20]
00000000005c8164	cmp	w8, w9
00000000005c8168	b.lt	0x5c811c
00000000005c816c	b.gt	0x5c8128
00000000005c8170	stp	xzr, xzr, [sp, #0x20]
00000000005c8174	str	xzr, [sp, #0x30]
00000000005c8178	ldp	x1, x2, [x22, #0x28]
00000000005c817c	sub	x8, x2, x1
00000000005c8180	asr	x3, x8, #2
00000000005c8184	add	x0, sp, #0x20
00000000005c8188	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE16__init_with_sizeB8ue170006IPiS5_EEvT_T0_m
00000000005c818c	stp	xzr, xzr, [sp, #0x8]
00000000005c8190	str	xzr, [sp, #0x18]
00000000005c8194	ldp	x1, x2, [x21, #0x28]
00000000005c8198	sub	x8, x2, x1
00000000005c819c	asr	x3, x8, #2
00000000005c81a0	add	x0, sp, #0x8
00000000005c81a4	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE16__init_with_sizeB8ue170006IPiS5_EEvT_T0_m
00000000005c81a8	ldp	x0, x1, [sp, #0x20]
00000000005c81ac	add	x2, sp, #0x38
00000000005c81b0	bl	0x8890e8 ; symbol stub for: __ZNSt3__16__sortIRNS_6__lessIiiEEPiEEvT0_S5_T_
00000000005c81b4	ldp	x0, x1, [sp, #0x8]
00000000005c81b8	add	x2, sp, #0x38
00000000005c81bc	bl	0x8890e8 ; symbol stub for: __ZNSt3__16__sortIRNS_6__lessIiiEEPiEEvT0_S5_T_
00000000005c81c0	ldp	x9, x8, [x22, #0x28]
00000000005c81c4	sub	x8, x8, x9
00000000005c81c8	asr	x9, x8, #2
00000000005c81cc	ldp	x11, x10, [x21, #0x28]
00000000005c81d0	sub	x10, x10, x11
00000000005c81d4	asr	x10, x10, #2
00000000005c81d8	cmp	x10, x8, asr #2
00000000005c81dc	csel	x9, x10, x9, lo
00000000005c81e0	ldr	x8, [sp, #0x20]
00000000005c81e4	ldr	x0, [sp, #0x8]
00000000005c81e8	mov	x10, x8
00000000005c81ec	mov	x11, x0
00000000005c81f0	cbz	x9, 0x5c821c
00000000005c81f4	ldr	w12, [x10]
00000000005c81f8	ldr	w13, [x11]
00000000005c81fc	cmp	w12, w13
00000000005c8200	b.lt	0x5c82b4
00000000005c8204	cmp	w12, w13
00000000005c8208	b.gt	0x5c82c0
00000000005c820c	add	x11, x11, #0x4
00000000005c8210	add	x10, x10, #0x4
00000000005c8214	subs	x9, x9, #0x1
00000000005c8218	b.ne	0x5c81f4
00000000005c821c	ldr	x9, [sp, #0x28]
00000000005c8220	sub	x9, x9, x8
00000000005c8224	asr	x9, x9, #2
00000000005c8228	ldr	x10, [sp, #0x10]
00000000005c822c	sub	x10, x10, x0
00000000005c8230	cmp	x9, x10, asr #2
00000000005c8234	cset	w24, eq
00000000005c8238	b.ne	0x5c826c
00000000005c823c	ldr	x9, [x21, #0x8]
00000000005c8240	cbz	x9, 0x5c8254
00000000005c8244	mov	x21, x9
00000000005c8248	ldr	x9, [x9]
00000000005c824c	cbnz	x9, 0x5c8244
00000000005c8250	b	0x5c8304
00000000005c8254	mov	x9, x21
00000000005c8258	ldr	x21, [x21, #0x10]
00000000005c825c	ldr	x10, [x21]
00000000005c8260	cmp	x10, x9
00000000005c8264	b.ne	0x5c8254
00000000005c8268	b	0x5c8304
00000000005c826c	asr	x10, x10, #2
00000000005c8270	cmp	x9, x10
00000000005c8274	b.hs	0x5c82cc
00000000005c8278	ldr	x10, [x19]
00000000005c827c	mov	x11, x19
00000000005c8280	cbz	x10, 0x5c8294
00000000005c8284	mov	x9, x10
00000000005c8288	ldr	x10, [x10, #0x8]
00000000005c828c	cbnz	x10, 0x5c8284
00000000005c8290	b	0x5c82a8
00000000005c8294	ldr	x9, [x11, #0x10]
00000000005c8298	ldr	x10, [x9]
00000000005c829c	cmp	x10, x11
00000000005c82a0	mov	x11, x9
00000000005c82a4	b.eq	0x5c8294
00000000005c82a8	cmp	x22, x9
00000000005c82ac	cset	w23, ne
00000000005c82b0	b	0x5c8304
00000000005c82b4	mov	w23, #0x0
00000000005c82b8	mov	w24, #0x0
00000000005c82bc	b	0x5c8308
00000000005c82c0	mov	w24, #0x0
00000000005c82c4	mov	w23, #0x1
00000000005c82c8	b	0x5c8308
00000000005c82cc	ldr	x10, [x20]
00000000005c82d0	mov	x11, x20
00000000005c82d4	cbz	x10, 0x5c82e8
00000000005c82d8	mov	x9, x10
00000000005c82dc	ldr	x10, [x10, #0x8]
00000000005c82e0	cbnz	x10, 0x5c82d8
00000000005c82e4	b	0x5c82fc
00000000005c82e8	ldr	x9, [x11, #0x10]
00000000005c82ec	ldr	x10, [x9]
00000000005c82f0	cmp	x10, x11
00000000005c82f4	mov	x11, x9
00000000005c82f8	b.eq	0x5c82e8
00000000005c82fc	cmp	x21, x9
00000000005c8300	cset	w23, eq
00000000005c8304	cbz	x0, 0x5c8314
00000000005c8308	str	x0, [sp, #0x10]
00000000005c830c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005c8310	ldr	x8, [sp, #0x20]
00000000005c8314	cbz	x8, 0x5c8324
00000000005c8318	str	x8, [sp, #0x28]
00000000005c831c	mov	x0, x8
00000000005c8320	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005c8324	cbz	w24, 0x5c8370
00000000005c8328	ldr	x9, [x22, #0x8]
00000000005c832c	cbz	x9, 0x5c8340
00000000005c8330	mov	x8, x9
00000000005c8334	ldr	x9, [x9]
00000000005c8338	cbnz	x9, 0x5c8330
00000000005c833c	b	0x5c8354
00000000005c8340	ldr	x8, [x22, #0x10]
00000000005c8344	ldr	x9, [x8]
00000000005c8348	cmp	x9, x22
00000000005c834c	mov	x22, x8
00000000005c8350	b.ne	0x5c8340
00000000005c8354	mov	w0, #0x2
00000000005c8358	mov	x22, x8
00000000005c835c	cmp	x8, x19
00000000005c8360	b.ne	0x5c815c
00000000005c8364	b	0x5c812c
00000000005c8368	mov	w0, #0x2
00000000005c836c	b	0x5c812c
00000000005c8370	mov	x0, x23
00000000005c8374	b	0x5c812c
00000000005c8378	mov	x19, x0
00000000005c837c	b	0x5c8394
00000000005c8380	mov	x19, x0
00000000005c8384	ldr	x0, [sp, #0x8]
00000000005c8388	cbz	x0, 0x5c8394
00000000005c838c	str	x0, [sp, #0x10]
00000000005c8390	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005c8394	ldr	x0, [sp, #0x20]
00000000005c8398	cbz	x0, 0x5c83a4
00000000005c839c	str	x0, [sp, #0x28]
00000000005c83a0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005c83a4	mov	x0, x19
00000000005c83a8	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `SNParentHydrideBridgedFusedRing::RemoveDeprecatedNumChoices() const`

- **符号原名**：`__ZNK31SNParentHydrideBridgedFusedRing26RemoveDeprecatedNumChoicesEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：164 行

```asm
00000000005c1cb4	sub	sp, sp, #0x70
00000000005c1cb8	stp	x28, x27, [sp, #0x10]
00000000005c1cbc	stp	x26, x25, [sp, #0x20]
00000000005c1cc0	stp	x24, x23, [sp, #0x30]
00000000005c1cc4	stp	x22, x21, [sp, #0x40]
00000000005c1cc8	stp	x20, x19, [sp, #0x50]
00000000005c1ccc	stp	x29, x30, [sp, #0x60]
00000000005c1cd0	add	x29, sp, #0x60
00000000005c1cd4	ldr	x8, [x0, #0x828]
00000000005c1cd8	ldr	x9, [x0, #0x820]
00000000005c1cdc	sub	x8, x8, x9
00000000005c1ce0	cmp	x8, #0x198
00000000005c1ce4	b.eq	0x5c1f24
00000000005c1ce8	mov	x19, x0
00000000005c1cec	ldrsw	x20, [x0, #0x7a0]
00000000005c1cf0	ldr	x8, [x0]
00000000005c1cf4	ldr	x8, [x8, #0x1c8]
00000000005c1cf8	blr	x8
00000000005c1cfc	ldr	x8, [x19, #0x30]
00000000005c1d00	cmp	x8, x20
00000000005c1d04	b.eq	0x5c1f24
00000000005c1d08	ldr	x8, [x19]
00000000005c1d0c	ldr	x8, [x8, #0xc8]
00000000005c1d10	mov	x0, x19
00000000005c1d14	blr	x8
00000000005c1d18	tbnz	w0, #0x0, 0x5c1f24
00000000005c1d1c	ldr	x20, [x19, #0x820]
00000000005c1d20	ldr	x8, [x19, #0x828]
00000000005c1d24	cmp	x20, x8
00000000005c1d28	b.eq	0x5c1f0c
00000000005c1d2c	add	x24, x19, #0x20
00000000005c1d30	add	x21, x19, #0x830
00000000005c1d34	mov	w25, #0x308
00000000005c1d38	mov	x26, #0xa3a1
00000000005c1d3c	movk	x26, #0x5f02, lsl #16
00000000005c1d40	movk	x26, #0xfd5c, lsl #32
00000000005c1d44	movk	x26, #0xa3a0, lsl #48
00000000005c1d48	mov	x23, x20
00000000005c1d4c	ldr	x23, [x23, #0x8]
00000000005c1d50	cmp	x23, x20
00000000005c1d54	b.eq	0x5c1dd4
00000000005c1d58	ldr	x8, [x19]
00000000005c1d5c	ldr	x8, [x8, #0x1c8]
00000000005c1d60	mov	x0, x19
00000000005c1d64	blr	x8
00000000005c1d68	ldr	x28, [x19, #0x28]
00000000005c1d6c	ldr	x8, [x19]
00000000005c1d70	ldr	x8, [x8, #0x1c8]
00000000005c1d74	mov	x0, x19
00000000005c1d78	blr	x8
00000000005c1d7c	mov	x27, x24
00000000005c1d80	cmp	x28, x24
00000000005c1d84	b.eq	0x5c1db0
00000000005c1d88	add	x22, x23, #0x10
00000000005c1d8c	mov	x27, x28
00000000005c1d90	add	x0, x27, #0x10
00000000005c1d94	mov	x1, x22
00000000005c1d98	bl	__ZNK24SNHydrideNumberingChoiceeqERKS_
00000000005c1d9c	tbnz	w0, #0x0, 0x5c1db0
00000000005c1da0	ldr	x27, [x27, #0x8]
00000000005c1da4	cmp	x27, x24
00000000005c1da8	b.ne	0x5c1d90
00000000005c1dac	mov	x27, x24
00000000005c1db0	ldr	x8, [x19]
00000000005c1db4	ldr	x8, [x8, #0x1c8]
00000000005c1db8	mov	x0, x19
00000000005c1dbc	blr	x8
00000000005c1dc0	cmp	x27, x24
00000000005c1dc4	b.eq	0x5c1d4c
00000000005c1dc8	add	x20, x20, #0x198
00000000005c1dcc	ldr	x22, [x19, #0x828]
00000000005c1dd0	b	0x5c1f04
00000000005c1dd4	ldr	x22, [x20, #0x18]
00000000005c1dd8	ldr	x0, [x22, #0xf8]
00000000005c1ddc	cbz	x0, 0x5c1dec
00000000005c1de0	ldr	x8, [x0]
00000000005c1de4	ldr	x8, [x8, #0x8]
00000000005c1de8	blr	x8
00000000005c1dec	str	xzr, [x22, #0xf8]
00000000005c1df0	ldr	x0, [x20, #0x18]
00000000005c1df4	cbz	x0, 0x5c1e04
00000000005c1df8	ldr	x8, [x0]
00000000005c1dfc	ldr	x8, [x8, #0x8]
00000000005c1e00	blr	x8
00000000005c1e04	str	xzr, [x20, #0x18]
00000000005c1e08	ldp	x8, x10, [x20, #0x20]
00000000005c1e0c	cmp	x10, x8
00000000005c1e10	b.eq	0x5c1ec4
00000000005c1e14	mov	x22, #0x0
00000000005c1e18	madd	x9, x22, x25, x8
00000000005c1e1c	ldr	x11, [x9, #0x2c8]
00000000005c1e20	ldr	x9, [x9, #0x2c0]
00000000005c1e24	cmp	x11, x9
00000000005c1e28	b.eq	0x5c1eac
00000000005c1e2c	mov	x23, #0x0
00000000005c1e30	mov	x27, #0x0
00000000005c1e34	add	x28, x9, x23
00000000005c1e38	ldr	x0, [x28, #0xa0]
00000000005c1e3c	cbz	x0, 0x5c1e54
00000000005c1e40	ldr	x8, [x0]
00000000005c1e44	ldr	x8, [x8, #0x8]
00000000005c1e48	blr	x8
00000000005c1e4c	str	xzr, [x28, #0xa0]
00000000005c1e50	ldr	x8, [x20, #0x20]
00000000005c1e54	madd	x9, x22, x25, x8
00000000005c1e58	ldr	x9, [x9, #0x2c0]
00000000005c1e5c	add	x28, x9, x23
00000000005c1e60	ldr	x0, [x28, #0xa8]
00000000005c1e64	cbz	x0, 0x5c1e84
00000000005c1e68	ldr	x8, [x0]
00000000005c1e6c	ldr	x8, [x8, #0x8]
00000000005c1e70	blr	x8
00000000005c1e74	str	xzr, [x28, #0xa8]
00000000005c1e78	ldr	x8, [x20, #0x20]
00000000005c1e7c	madd	x9, x22, x25, x8
00000000005c1e80	ldr	x9, [x9, #0x2c0]
00000000005c1e84	add	x27, x27, #0x1
00000000005c1e88	madd	x10, x22, x25, x8
00000000005c1e8c	ldr	x10, [x10, #0x2c8]
00000000005c1e90	sub	x10, x10, x9
00000000005c1e94	asr	x10, x10, #3
00000000005c1e98	mul	x10, x10, x26
00000000005c1e9c	add	x23, x23, #0x308
00000000005c1ea0	cmp	x10, x27
00000000005c1ea4	b.hi	0x5c1e34
00000000005c1ea8	ldr	x10, [x20, #0x28]
00000000005c1eac	add	x22, x22, #0x1
00000000005c1eb0	sub	x9, x10, x8
00000000005c1eb4	asr	x9, x9, #3
00000000005c1eb8	mul	x9, x9, x26
00000000005c1ebc	cmp	x9, x22
00000000005c1ec0	b.hi	0x5c1e18
00000000005c1ec4	add	x1, x20, #0x198
00000000005c1ec8	ldr	x2, [x19, #0x828]
00000000005c1ecc	add	x0, sp, #0x8
00000000005c1ed0	mov	x3, x20
00000000005c1ed4	bl	__ZNKSt3__111__move_loopINS_17_ClassicAlgPolicyEEclB8ue170006IPN31SNParentHydrideBridgedFusedRing15FRS_AND_BRIDGESES6_S6_EENS_4pairIT_T1_EES8_T0_S9_
00000000005c1ed8	mov	x22, x1
00000000005c1edc	ldr	x23, [x19, #0x828]
00000000005c1ee0	cmp	x23, x1
00000000005c1ee4	b.eq	0x5c1f00
00000000005c1ee8	sub	x23, x23, #0x198
00000000005c1eec	mov	x0, x21
00000000005c1ef0	mov	x1, x23
00000000005c1ef4	bl	__ZNSt3__19allocatorIN31SNParentHydrideBridgedFusedRing15FRS_AND_BRIDGESEE7destroyB8ue170006EPS2_
00000000005c1ef8	cmp	x23, x22
00000000005c1efc	b.ne	0x5c1ee8
00000000005c1f00	str	x22, [x19, #0x828]
00000000005c1f04	cmp	x20, x22
00000000005c1f08	b.ne	0x5c1d48
00000000005c1f0c	ldr	x8, [x19]
00000000005c1f10	ldr	x8, [x8, #0x1c8]
00000000005c1f14	mov	x0, x19
00000000005c1f18	blr	x8
00000000005c1f1c	ldr	x8, [x19, #0x30]
00000000005c1f20	str	w8, [x19, #0x7a0]
00000000005c1f24	ldp	x29, x30, [sp, #0x60]
00000000005c1f28	ldp	x20, x19, [sp, #0x50]
00000000005c1f2c	ldp	x22, x21, [sp, #0x40]
00000000005c1f30	ldp	x24, x23, [sp, #0x30]
00000000005c1f34	ldp	x26, x25, [sp, #0x20]
00000000005c1f38	ldp	x28, x27, [sp, #0x10]
00000000005c1f3c	add	sp, sp, #0x70
00000000005c1f40	ret
```

### `SNParentHydrideBridgedFusedRing::~SNParentHydrideBridgedFusedRing()`

- **符号原名**：`__ZN31SNParentHydrideBridgedFusedRingD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：140 行

```asm
00000000005c183c	sub	sp, sp, #0x70
00000000005c1840	stp	x28, x27, [sp, #0x10]
00000000005c1844	stp	x26, x25, [sp, #0x20]
00000000005c1848	stp	x24, x23, [sp, #0x30]
00000000005c184c	stp	x22, x21, [sp, #0x40]
00000000005c1850	stp	x20, x19, [sp, #0x50]
00000000005c1854	stp	x29, x30, [sp, #0x60]
00000000005c1858	add	x29, sp, #0x60
00000000005c185c	mov	x19, x0
00000000005c1860	adrp	x8, 1035 ; 0x9cc000
00000000005c1864	add	x8, x8, #0xf28
00000000005c1868	str	x8, [x0]
00000000005c186c	add	x22, x0, #0x820
00000000005c1870	ldr	x27, [x0, #0x828]
00000000005c1874	ldr	x8, [x0, #0x820]
00000000005c1878	cmp	x27, x8
00000000005c187c	b.eq	0x5c1a04
00000000005c1880	mov	x21, #0x0
00000000005c1884	mov	w23, #0x198
00000000005c1888	mov	w25, #0x308
00000000005c188c	mov	x26, #0xa3a1
00000000005c1890	movk	x26, #0x5f02, lsl #16
00000000005c1894	movk	x26, #0xfd5c, lsl #32
00000000005c1898	movk	x26, #0xa3a0, lsl #48
00000000005c189c	mov	x27, x8
00000000005c18a0	madd	x8, x21, x23, x27
00000000005c18a4	ldr	x0, [x8, #0x18]
00000000005c18a8	ldr	x8, [x0, #0xf8]
00000000005c18ac	cbz	x8, 0x5c18d0
00000000005c18b0	ldr	x9, [x8]
00000000005c18b4	ldr	x9, [x9, #0x8]
00000000005c18b8	mov	x0, x8
00000000005c18bc	blr	x9
00000000005c18c0	ldr	x27, [x22]
00000000005c18c4	madd	x8, x21, x23, x27
00000000005c18c8	ldr	x0, [x8, #0x18]
00000000005c18cc	cbz	x0, 0x5c18e0
00000000005c18d0	ldr	x8, [x0]
00000000005c18d4	ldr	x8, [x8, #0x8]
00000000005c18d8	blr	x8
00000000005c18dc	ldr	x27, [x22]
00000000005c18e0	madd	x8, x21, x23, x27
00000000005c18e4	ldp	x9, x10, [x8, #0x20]
00000000005c18e8	cmp	x10, x9
00000000005c18ec	b.eq	0x5c19b4
00000000005c18f0	mov	x20, #0x0
00000000005c18f4	madd	x8, x20, x25, x9
00000000005c18f8	ldr	x10, [x8, #0x2c8]
00000000005c18fc	ldr	x8, [x8, #0x2c0]
00000000005c1900	cmp	x10, x8
00000000005c1904	b.eq	0x5c1994
00000000005c1908	mov	x28, #0x0
00000000005c190c	mov	x24, #0x0
00000000005c1910	add	x8, x8, x28
00000000005c1914	ldr	x0, [x8, #0xa0]
00000000005c1918	cbz	x0, 0x5c192c
00000000005c191c	ldr	x8, [x0]
00000000005c1920	ldr	x8, [x8, #0x8]
00000000005c1924	blr	x8
00000000005c1928	ldr	x27, [x22]
00000000005c192c	madd	x8, x21, x23, x27
00000000005c1930	ldr	x9, [x8, #0x20]
00000000005c1934	madd	x8, x20, x25, x9
00000000005c1938	ldr	x8, [x8, #0x2c0]
00000000005c193c	add	x10, x8, x28
00000000005c1940	ldr	x0, [x10, #0xa8]
00000000005c1944	cbz	x0, 0x5c1968
00000000005c1948	ldr	x8, [x0]
00000000005c194c	ldr	x8, [x8, #0x8]
00000000005c1950	blr	x8
00000000005c1954	ldr	x27, [x22]
00000000005c1958	madd	x8, x21, x23, x27
00000000005c195c	ldr	x9, [x8, #0x20]
00000000005c1960	madd	x8, x20, x25, x9
00000000005c1964	ldr	x8, [x8, #0x2c0]
00000000005c1968	add	x24, x24, #0x1
00000000005c196c	madd	x9, x20, x25, x9
00000000005c1970	ldr	x9, [x9, #0x2c8]
00000000005c1974	sub	x9, x9, x8
00000000005c1978	asr	x9, x9, #3
00000000005c197c	mul	x9, x9, x26
00000000005c1980	add	x28, x28, #0x308
00000000005c1984	cmp	x9, x24
00000000005c1988	b.hi	0x5c1910
00000000005c198c	madd	x8, x21, x23, x27
00000000005c1990	ldr	x9, [x8, #0x20]
00000000005c1994	add	x20, x20, #0x1
00000000005c1998	madd	x8, x21, x23, x27
00000000005c199c	ldr	x8, [x8, #0x28]
00000000005c19a0	sub	x8, x8, x9
00000000005c19a4	asr	x8, x8, #3
00000000005c19a8	mul	x8, x8, x26
00000000005c19ac	cmp	x8, x20
00000000005c19b0	b.hi	0x5c18f4
00000000005c19b4	add	x21, x21, #0x1
00000000005c19b8	ldr	x20, [x19, #0x828]
00000000005c19bc	sub	x8, x20, x27
00000000005c19c0	asr	x8, x8, #3
00000000005c19c4	mov	x9, #0xfafb
00000000005c19c8	movk	x9, #0xfafa, lsl #16
00000000005c19cc	movk	x9, #0xfafa, lsl #32
00000000005c19d0	movk	x9, #0xfafa, lsl #48
00000000005c19d4	mul	x8, x8, x9
00000000005c19d8	cmp	x8, x21
00000000005c19dc	b.hi	0x5c18a0
00000000005c19e0	cmp	x20, x27
00000000005c19e4	b.eq	0x5c1a04
00000000005c19e8	add	x21, x19, #0x830
00000000005c19ec	sub	x20, x20, #0x198
00000000005c19f0	mov	x0, x21
00000000005c19f4	mov	x1, x20
00000000005c19f8	bl	__ZNSt3__19allocatorIN31SNParentHydrideBridgedFusedRing15FRS_AND_BRIDGESEE7destroyB8ue170006EPS2_
00000000005c19fc	cmp	x20, x27
00000000005c1a00	b.ne	0x5c19ec
00000000005c1a04	str	x27, [x19, #0x828]
00000000005c1a08	str	x22, [sp, #0x8]
00000000005c1a0c	add	x0, sp, #0x8
00000000005c1a10	bl	__ZNSt3__16vectorIN31SNParentHydrideBridgedFusedRing15FRS_AND_BRIDGESENS_9allocatorIS2_EEE16__destroy_vectorclB8ue170006Ev
00000000005c1a14	add	x0, x19, #0x7c8
00000000005c1a18	bl	__ZN5ccSetD1Ev
00000000005c1a1c	add	x0, x19, #0x7a8
00000000005c1a20	bl	__ZNSt3__110__list_impI5ccSetNS_9allocatorIS1_EEE5clearEv
00000000005c1a24	add	x0, x19, #0x748
00000000005c1a28	bl	__ZN5ccSetD1Ev
00000000005c1a2c	add	x0, x19, #0x6f0
00000000005c1a30	bl	__ZN5ccSetD1Ev
00000000005c1a34	add	x8, x19, #0x6d8
00000000005c1a38	str	x8, [sp, #0x8]
00000000005c1a3c	add	x0, sp, #0x8
00000000005c1a40	bl	__ZNSt3__16vectorIN31SNParentHydrideBridgedFusedRing15FRS_AND_BRIDGESENS_9allocatorIS2_EEE16__destroy_vectorclB8ue170006Ev
00000000005c1a44	mov	x0, x19
00000000005c1a48	bl	__ZN19SNParentHydrideRingD2Ev
00000000005c1a4c	ldp	x29, x30, [sp, #0x60]
00000000005c1a50	ldp	x20, x19, [sp, #0x50]
00000000005c1a54	ldp	x22, x21, [sp, #0x40]
00000000005c1a58	ldp	x24, x23, [sp, #0x30]
00000000005c1a5c	ldp	x26, x25, [sp, #0x20]
00000000005c1a60	ldp	x28, x27, [sp, #0x10]
00000000005c1a64	add	sp, sp, #0x70
00000000005c1a68	ret
```

### `SNParentHydrideBridgedFusedRing::BFRS_BRIDGE::operator=(SNParentHydrideBridgedFusedRing::BFRS_BRIDGE&&)`

- **符号原名**：`__ZN31SNParentHydrideBridgedFusedRing11BFRS_BRIDGEaSEOS0_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：122 行

```asm
00000000005da5dc	stp	x22, x21, [sp, #-0x30]!
00000000005da5e0	stp	x20, x19, [sp, #0x10]
00000000005da5e4	stp	x29, x30, [sp, #0x20]
00000000005da5e8	add	x29, sp, #0x20
00000000005da5ec	mov	x20, x1
00000000005da5f0	mov	x19, x0
00000000005da5f4	ldrsb	w8, [x0, #0x17]
00000000005da5f8	tbz	w8, #0x1f, 0x5da604
00000000005da5fc	ldr	x0, [x19]
00000000005da600	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005da604	ldr	q0, [x20]
00000000005da608	ldr	x8, [x20, #0x10]
00000000005da60c	str	x8, [x19, #0x10]
00000000005da610	str	q0, [x19]
00000000005da614	strb	wzr, [x20, #0x17]
00000000005da618	strb	wzr, [x20]
00000000005da61c	ldr	x8, [x20, #0x18]
00000000005da620	str	x8, [x19, #0x18]
00000000005da624	add	x0, x19, #0x20
00000000005da628	add	x1, x20, #0x20
00000000005da62c	bl	__ZN5ccSetaSERKS_
00000000005da630	ldr	w8, [x20, #0x78]
00000000005da634	str	w8, [x19, #0x78]
00000000005da638	add	x0, x19, #0x80
00000000005da63c	add	x1, x20, #0x80
00000000005da640	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_6vectorIiNS_9allocatorIiEEEEEENS_19__map_value_compareIiS6_NS_4lessIiEELb1EEENS3_IS6_EEE13__move_assignERSC_NS_17integral_constantIbLb1EEE
00000000005da644	ldur	q0, [x20, #0x98]
00000000005da648	ldr	x8, [x20, #0xa8]
00000000005da64c	str	x8, [x19, #0xa8]
00000000005da650	stur	q0, [x19, #0x98]
00000000005da654	add	x0, x19, #0xb0
00000000005da658	add	x1, x20, #0xb0
00000000005da65c	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE13__move_assignERS3_NS_17integral_constantIbLb1EEE
00000000005da660	add	x0, x19, #0xc8
00000000005da664	add	x1, x20, #0xc8
00000000005da668	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE13__move_assignERS3_NS_17integral_constantIbLb1EEE
00000000005da66c	add	x0, x19, #0xe0
00000000005da670	add	x1, x20, #0xe0
00000000005da674	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE13__move_assignERS3_NS_17integral_constantIbLb1EEE
00000000005da678	add	x0, x19, #0xf8
00000000005da67c	add	x1, x20, #0xf8
00000000005da680	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE13__move_assignERS3_NS_17integral_constantIbLb1EEE
00000000005da684	add	x0, x19, #0x110
00000000005da688	bl	__ZNSt3__16vectorI8SNLocantNS_9allocatorIS1_EEE13__vdeallocateEv
00000000005da68c	ldp	x8, x9, [x20, #0x110]
00000000005da690	stp	x8, x9, [x19, #0x110]
00000000005da694	ldr	x8, [x20, #0x120]
00000000005da698	str	x8, [x19, #0x120]
00000000005da69c	stp	xzr, xzr, [x20, #0x110]
00000000005da6a0	str	xzr, [x20, #0x120]
00000000005da6a4	add	x0, x19, #0x128
00000000005da6a8	bl	__ZNSt3__16vectorI8SNLocantNS_9allocatorIS1_EEE13__vdeallocateEv
00000000005da6ac	ldp	x8, x9, [x20, #0x128]
00000000005da6b0	stp	x8, x9, [x19, #0x128]
00000000005da6b4	ldr	x8, [x20, #0x138]
00000000005da6b8	str	x8, [x19, #0x138]
00000000005da6bc	stp	xzr, xzr, [x20, #0x130]
00000000005da6c0	str	xzr, [x20, #0x128]
00000000005da6c4	add	x21, x19, #0x140
00000000005da6c8	ldrsb	w8, [x19, #0x157]
00000000005da6cc	tbz	w8, #0x1f, 0x5da6d8
00000000005da6d0	ldr	x0, [x21]
00000000005da6d4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005da6d8	ldr	q0, [x20, #0x140]
00000000005da6dc	ldr	x8, [x20, #0x150]
00000000005da6e0	str	x8, [x21, #0x10]
00000000005da6e4	str	q0, [x21]
00000000005da6e8	strb	wzr, [x20, #0x157]
00000000005da6ec	strb	wzr, [x20, #0x140]
00000000005da6f0	ldr	w8, [x20, #0x158]
00000000005da6f4	str	w8, [x19, #0x158]
00000000005da6f8	add	x0, x19, #0x160
00000000005da6fc	add	x1, x20, #0x160
00000000005da700	bl	__ZN5ccSetaSERKS_
00000000005da704	add	x0, x19, #0x1b8
00000000005da708	add	x1, x20, #0x1b8
00000000005da70c	bl	__ZN5ccSetaSERKS_
00000000005da710	add	x0, x19, #0x210
00000000005da714	add	x1, x20, #0x210
00000000005da718	bl	__ZN5ccSetaSERKS_
00000000005da71c	add	x0, x19, #0x268
00000000005da720	add	x1, x20, #0x268
00000000005da724	bl	__ZN5ccSetaSERKS_
00000000005da728	add	x0, x19, #0x2c0
00000000005da72c	bl	__ZNSt3__16vectorIN31SNParentHydrideBridgedFusedRing11BFRS_BRIDGEENS_9allocatorIS2_EEE13__vdeallocateEv
00000000005da730	ldr	x8, [x20, #0x2c0]
00000000005da734	str	x8, [x19, #0x2c0]
00000000005da738	ldr	x8, [x20, #0x2c8]
00000000005da73c	str	x8, [x19, #0x2c8]
00000000005da740	ldr	x8, [x20, #0x2d0]
00000000005da744	str	x8, [x19, #0x2d0]
00000000005da748	str	xzr, [x20, #0x2d0]
00000000005da74c	movi.2d	v0, #0000000000000000
00000000005da750	str	q0, [x20, #0x2c0]
00000000005da754	add	x0, x19, #0x2d8
00000000005da758	add	x21, x20, #0x2d8
00000000005da75c	bl	__ZNSt3__16vectorIN31SNParentHydrideBridgedFusedRing11BFRS_BRIDGEENS_9allocatorIS2_EEE13__vdeallocateEv
00000000005da760	ldr	x8, [x20, #0x2d8]
00000000005da764	str	x8, [x19, #0x2d8]
00000000005da768	ldr	x8, [x20, #0x2e0]
00000000005da76c	str	x8, [x19, #0x2e0]
00000000005da770	ldr	x8, [x20, #0x2e8]
00000000005da774	str	x8, [x19, #0x2e8]
00000000005da778	str	xzr, [x20, #0x2e8]
00000000005da77c	movi.2d	v0, #0000000000000000
00000000005da780	str	q0, [x21]
00000000005da784	add	x0, x19, #0x2f0
00000000005da788	bl	__ZNSt3__16vectorINS0_IN31SNParentHydrideBridgedFusedRing11BFRS_BRIDGEENS_9allocatorIS2_EEEENS3_IS5_EEE13__vdeallocateEv
00000000005da78c	ldr	x8, [x20, #0x2f0]
00000000005da790	str	x8, [x19, #0x2f0]
00000000005da794	ldr	x8, [x20, #0x2f8]
00000000005da798	str	x8, [x19, #0x2f8]
00000000005da79c	ldr	x8, [x20, #0x300]
00000000005da7a0	str	x8, [x19, #0x300]
00000000005da7a4	str	xzr, [x20, #0x300]
00000000005da7a8	movi.2d	v0, #0000000000000000
00000000005da7ac	str	q0, [x20, #0x2f0]
00000000005da7b0	mov	x0, x19
00000000005da7b4	ldp	x29, x30, [sp, #0x20]
00000000005da7b8	ldp	x20, x19, [sp, #0x10]
00000000005da7bc	ldp	x22, x21, [sp], #0x30
00000000005da7c0	ret
```

### `SNParentHydrideBridgedFusedRing::AnalyzeBridge(SNParentHydrideBridgedFusedRing::BFRS_BRIDGE&, bool) const`

- **符号原名**：`__ZNK31SNParentHydrideBridgedFusedRing13AnalyzeBridgeERNS_11BFRS_BRIDGEEb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：118 行

```asm
00000000005c8bfc	sub	sp, sp, #0xb0
00000000005c8c00	stp	x26, x25, [sp, #0x60]
00000000005c8c04	stp	x24, x23, [sp, #0x70]
00000000005c8c08	stp	x22, x21, [sp, #0x80]
00000000005c8c0c	stp	x20, x19, [sp, #0x90]
00000000005c8c10	stp	x29, x30, [sp, #0xa0]
00000000005c8c14	add	x29, sp, #0xa0
00000000005c8c18	mov	x22, x2
00000000005c8c1c	mov	x19, x1
00000000005c8c20	mov	x21, x0
00000000005c8c24	ldr	x25, [x0, #0x518]
00000000005c8c28	add	x20, x1, #0x160
00000000005c8c2c	mov	x0, x20
00000000005c8c30	mov	w1, #-0x1
00000000005c8c34	bl	__ZNK5ccSet7NextMemEi
00000000005c8c38	mov	x1, x0
00000000005c8c3c	ldr	x8, [x25]
00000000005c8c40	ldr	x8, [x8, #0x198]
00000000005c8c44	mov	x0, x25
00000000005c8c48	blr	x8
00000000005c8c4c	ldr	w23, [x0, #0x14]
00000000005c8c50	ldr	w0, [x19, #0x1b4]
00000000005c8c54	tbz	w0, #0x1f, 0x5c8c64
00000000005c8c58	mov	x0, x20
00000000005c8c5c	bl	__ZNK5ccSet14CountTotalBitsEv
00000000005c8c60	str	w0, [x19, #0x1b4]
00000000005c8c64	mov	w24, #0x1
00000000005c8c68	cmp	w0, #0x1
00000000005c8c6c	b.eq	0x5c8ca4
00000000005c8c70	tbnz	w22, #0x0, 0x5c8ca4
00000000005c8c74	add	x8, sp, #0x8
00000000005c8c78	mov	x0, x25
00000000005c8c7c	mov	x1, x23
00000000005c8c80	mov	w2, #0x0
00000000005c8c84	bl	__ZNK10ccMolecule14GetAtomsOfTypeEib
00000000005c8c88	add	x0, sp, #0x8
00000000005c8c8c	mov	x1, x20
00000000005c8c90	bl	__ZNK5ccSet8ContainsERKS_
00000000005c8c94	mov	x24, x0
00000000005c8c98	add	x0, sp, #0x8
00000000005c8c9c	bl	__ZN5ccSetD1Ev
00000000005c8ca0	ldr	w0, [x19, #0x1b4]
00000000005c8ca4	tbz	w0, #0x1f, 0x5c8cb4
00000000005c8ca8	mov	x0, x20
00000000005c8cac	bl	__ZNK5ccSet14CountTotalBitsEv
00000000005c8cb0	str	w0, [x19, #0x1b4]
00000000005c8cb4	cmp	w0, #0x1
00000000005c8cb8	b.ne	0x5c8cc8
00000000005c8cbc	ldr	w8, [x19, #0x1c]
00000000005c8cc0	orr	w8, w8, #0x80
00000000005c8cc4	str	w8, [x19, #0x1c]
00000000005c8cc8	add	x1, x19, #0x268
00000000005c8ccc	mov	x0, x21
00000000005c8cd0	bl	__ZNK31SNParentHydrideBridgedFusedRing16IsBridgeBivalentERK5ccSet
00000000005c8cd4	ldr	w8, [x19, #0x1c]
00000000005c8cd8	cbz	w0, 0x5c8d3c
00000000005c8cdc	orr	w8, w8, #0x2
00000000005c8ce0	str	w8, [x19, #0x1c]
00000000005c8ce4	cbz	w24, 0x5c8d70
00000000005c8ce8	mov	w8, #0x6
00000000005c8cec	cmp	w22, #0x0
00000000005c8cf0	csel	w0, w8, w23, ne
00000000005c8cf4	bl	__Z38GetMaximumSimpleHeteroatomBridgeLengthi
00000000005c8cf8	cmp	w0, #0x0
00000000005c8cfc	csinc	w23, w0, wzr, ne
00000000005c8d00	ldr	w0, [x19, #0x1b4]
00000000005c8d04	tbz	w0, #0x1f, 0x5c8d14
00000000005c8d08	mov	x0, x20
00000000005c8d0c	bl	__ZNK5ccSet14CountTotalBitsEv
00000000005c8d10	str	w0, [x19, #0x1b4]
00000000005c8d14	cmp	w0, w23
00000000005c8d18	b.gt	0x5c8d74
00000000005c8d1c	tbnz	w22, #0x0, 0x5c8d94
00000000005c8d20	add	x0, x21, #0x3b8
00000000005c8d24	mov	x1, x20
00000000005c8d28	bl	__ZNK5ccSet8ContainsERKS_
00000000005c8d2c	cbz	w0, 0x5c8d94
00000000005c8d30	ldr	w8, [x19, #0x1c]
00000000005c8d34	orr	w8, w8, #0x4
00000000005c8d38	b	0x5c8d9c
00000000005c8d3c	orr	w8, w8, #0x1
00000000005c8d40	str	w8, [x19, #0x1c]
00000000005c8d44	ldr	w0, [x19, #0x1b4]
00000000005c8d48	tbz	w0, #0x1f, 0x5c8d58
00000000005c8d4c	mov	x0, x20
00000000005c8d50	bl	__ZNK5ccSet14CountTotalBitsEv
00000000005c8d54	str	w0, [x19, #0x1b4]
00000000005c8d58	cmp	w0, #0x2
00000000005c8d5c	b.lt	0x5c8da0
00000000005c8d60	cbz	w24, 0x5c8d8c
00000000005c8d64	ldr	w8, [x19, #0x1c]
00000000005c8d68	orr	w8, w8, #0x100
00000000005c8d6c	b	0x5c8d9c
00000000005c8d70	ldr	w0, [x19, #0x1b4]
00000000005c8d74	tbz	w0, #0x1f, 0x5c8d84
00000000005c8d78	mov	x0, x20
00000000005c8d7c	bl	__ZNK5ccSet14CountTotalBitsEv
00000000005c8d80	str	w0, [x19, #0x1b4]
00000000005c8d84	cmp	w0, #0x2
00000000005c8d88	b.ne	0x5c8da0
00000000005c8d8c	mov	w8, #0x200
00000000005c8d90	b	0x5c8d9c
00000000005c8d94	ldr	w8, [x19, #0x1c]
00000000005c8d98	orr	w8, w8, #0x8
00000000005c8d9c	str	w8, [x19, #0x1c]
00000000005c8da0	mov	w0, #0x0
00000000005c8da4	ldp	x29, x30, [sp, #0xa0]
00000000005c8da8	ldp	x20, x19, [sp, #0x90]
00000000005c8dac	ldp	x22, x21, [sp, #0x80]
00000000005c8db0	ldp	x24, x23, [sp, #0x70]
00000000005c8db4	ldp	x26, x25, [sp, #0x60]
00000000005c8db8	add	sp, sp, #0xb0
00000000005c8dbc	ret
00000000005c8dc0	mov	x19, x0
00000000005c8dc4	add	x0, sp, #0x8
00000000005c8dc8	bl	__ZN5ccSetD1Ev
00000000005c8dcc	mov	x0, x19
00000000005c8dd0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `SNParentHydrideBridgedFusedRing::BFRS_BRIDGE::operator=(SNParentHydrideBridgedFusedRing::BFRS_BRIDGE const&)`

- **符号原名**：`__ZN31SNParentHydrideBridgedFusedRing11BFRS_BRIDGEaSERKS0_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：116 行

```asm
00000000005e351c	stp	x22, x21, [sp, #-0x30]!
00000000005e3520	stp	x20, x19, [sp, #0x10]
00000000005e3524	stp	x29, x30, [sp, #0x20]
00000000005e3528	add	x29, sp, #0x20
00000000005e352c	mov	x20, x1
00000000005e3530	mov	x19, x0
00000000005e3534	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000005e3538	ldr	x8, [x20, #0x18]
00000000005e353c	str	x8, [x19, #0x18]
00000000005e3540	add	x0, x19, #0x20
00000000005e3544	add	x1, x20, #0x20
00000000005e3548	bl	__ZN5ccSetaSERKS_
00000000005e354c	ldr	w8, [x20, #0x78]
00000000005e3550	str	w8, [x19, #0x78]
00000000005e3554	cmp	x19, x20
00000000005e3558	b.eq	0x5e3610
00000000005e355c	add	x0, x19, #0x80
00000000005e3560	ldr	x1, [x20, #0x80]
00000000005e3564	add	x2, x20, #0x88
00000000005e3568	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_6vectorIiNS_9allocatorIiEEEEEENS_19__map_value_compareIiS6_NS_4lessIiEELb1EEENS3_IS6_EEE14__assign_multiINS_21__tree_const_iteratorIS6_PNS_11__tree_nodeIS6_PvEElEEEEvT_SK_
00000000005e356c	ldur	q0, [x20, #0x98]
00000000005e3570	ldr	x8, [x20, #0xa8]
00000000005e3574	str	x8, [x19, #0xa8]
00000000005e3578	stur	q0, [x19, #0x98]
00000000005e357c	add	x0, x19, #0xb0
00000000005e3580	ldp	x1, x2, [x20, #0xb0]
00000000005e3584	sub	x8, x2, x1
00000000005e3588	asr	x3, x8, #2
00000000005e358c	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE18__assign_with_sizeB8ue170006IPiS5_EEvT_T0_l
00000000005e3590	add	x0, x19, #0xc8
00000000005e3594	ldp	x1, x2, [x20, #0xc8]
00000000005e3598	sub	x8, x2, x1
00000000005e359c	asr	x3, x8, #2
00000000005e35a0	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE18__assign_with_sizeB8ue170006IPiS5_EEvT_T0_l
00000000005e35a4	add	x0, x19, #0xe0
00000000005e35a8	ldp	x1, x2, [x20, #0xe0]
00000000005e35ac	sub	x8, x2, x1
00000000005e35b0	asr	x3, x8, #2
00000000005e35b4	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE18__assign_with_sizeB8ue170006IPiS5_EEvT_T0_l
00000000005e35b8	add	x0, x19, #0xf8
00000000005e35bc	ldp	x1, x2, [x20, #0xf8]
00000000005e35c0	sub	x8, x2, x1
00000000005e35c4	asr	x3, x8, #2
00000000005e35c8	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE18__assign_with_sizeB8ue170006IPiS5_EEvT_T0_l
00000000005e35cc	add	x0, x19, #0x110
00000000005e35d0	ldp	x1, x2, [x20, #0x110]
00000000005e35d4	sub	x8, x2, x1
00000000005e35d8	asr	x8, x8, #3
00000000005e35dc	mov	x21, #0x8ba3
00000000005e35e0	movk	x21, #0xba2e, lsl #16
00000000005e35e4	movk	x21, #0xa2e8, lsl #32
00000000005e35e8	movk	x21, #0x2e8b, lsl #48
00000000005e35ec	mul	x3, x8, x21
00000000005e35f0	bl	__ZNSt3__16vectorI8SNLocantNS_9allocatorIS1_EEE18__assign_with_sizeB8ue170006IPS1_S6_EEvT_T0_l
00000000005e35f4	add	x0, x19, #0x128
00000000005e35f8	ldp	x1, x2, [x20, #0x128]
00000000005e35fc	sub	x8, x2, x1
00000000005e3600	asr	x8, x8, #3
00000000005e3604	mul	x3, x8, x21
00000000005e3608	bl	__ZNSt3__16vectorI8SNLocantNS_9allocatorIS1_EEE18__assign_with_sizeB8ue170006IPS1_S6_EEvT_T0_l
00000000005e360c	b	0x5e3620
00000000005e3610	ldur	q0, [x20, #0x98]
00000000005e3614	ldr	x8, [x20, #0xa8]
00000000005e3618	str	x8, [x19, #0xa8]
00000000005e361c	stur	q0, [x19, #0x98]
00000000005e3620	add	x0, x19, #0x140
00000000005e3624	add	x1, x20, #0x140
00000000005e3628	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000005e362c	ldr	w8, [x20, #0x158]
00000000005e3630	str	w8, [x19, #0x158]
00000000005e3634	add	x0, x19, #0x160
00000000005e3638	add	x1, x20, #0x160
00000000005e363c	bl	__ZN5ccSetaSERKS_
00000000005e3640	add	x0, x19, #0x1b8
00000000005e3644	add	x1, x20, #0x1b8
00000000005e3648	bl	__ZN5ccSetaSERKS_
00000000005e364c	add	x0, x19, #0x210
00000000005e3650	add	x1, x20, #0x210
00000000005e3654	bl	__ZN5ccSetaSERKS_
00000000005e3658	add	x0, x19, #0x268
00000000005e365c	add	x1, x20, #0x268
00000000005e3660	bl	__ZN5ccSetaSERKS_
00000000005e3664	cmp	x19, x20
00000000005e3668	b.eq	0x5e36d8
00000000005e366c	add	x0, x19, #0x2c0
00000000005e3670	ldr	x1, [x20, #0x2c0]
00000000005e3674	ldr	x2, [x20, #0x2c8]
00000000005e3678	sub	x8, x2, x1
00000000005e367c	asr	x8, x8, #3
00000000005e3680	mov	x21, #0xa3a1
00000000005e3684	movk	x21, #0x5f02, lsl #16
00000000005e3688	movk	x21, #0xfd5c, lsl #32
00000000005e368c	movk	x21, #0xa3a0, lsl #48
00000000005e3690	mul	x3, x8, x21
00000000005e3694	bl	__ZNSt3__16vectorIN31SNParentHydrideBridgedFusedRing11BFRS_BRIDGEENS_9allocatorIS2_EEE18__assign_with_sizeB8ue170006IPS2_S7_EEvT_T0_l
00000000005e3698	add	x0, x19, #0x2d8
00000000005e369c	ldr	x1, [x20, #0x2d8]
00000000005e36a0	ldr	x2, [x20, #0x2e0]
00000000005e36a4	sub	x8, x2, x1
00000000005e36a8	asr	x8, x8, #3
00000000005e36ac	mul	x3, x8, x21
00000000005e36b0	bl	__ZNSt3__16vectorIN31SNParentHydrideBridgedFusedRing11BFRS_BRIDGEENS_9allocatorIS2_EEE18__assign_with_sizeB8ue170006IPS2_S7_EEvT_T0_l
00000000005e36b4	add	x0, x19, #0x2f0
00000000005e36b8	ldr	x1, [x20, #0x2f0]
00000000005e36bc	ldr	x2, [x20, #0x2f8]
00000000005e36c0	sub	x8, x2, x1
00000000005e36c4	asr	x8, x8, #3
00000000005e36c8	mov	x9, #-0x5555555555555556
00000000005e36cc	movk	x9, #0xaaab
00000000005e36d0	mul	x3, x8, x9
00000000005e36d4	bl	__ZNSt3__16vectorINS0_IN31SNParentHydrideBridgedFusedRing11BFRS_BRIDGEENS_9allocatorIS2_EEEENS3_IS5_EEE18__assign_with_sizeB8ue170006IPS5_S9_EEvT_T0_l
00000000005e36d8	mov	x0, x19
00000000005e36dc	ldp	x29, x30, [sp, #0x20]
00000000005e36e0	ldp	x20, x19, [sp, #0x10]
00000000005e36e4	ldp	x22, x21, [sp], #0x30
00000000005e36e8	ret
```

### `SNParentHydrideBridgedFusedRing::BFRS_BRIDGE::BFRS_BRIDGE()`

- **符号原名**：`__ZN31SNParentHydrideBridgedFusedRing11BFRS_BRIDGEC2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：114 行

```asm
00000000005d0e98	sub	sp, sp, #0x60
00000000005d0e9c	stp	x26, x25, [sp, #0x10]
00000000005d0ea0	stp	x24, x23, [sp, #0x20]
00000000005d0ea4	stp	x22, x21, [sp, #0x30]
00000000005d0ea8	stp	x20, x19, [sp, #0x40]
00000000005d0eac	stp	x29, x30, [sp, #0x50]
00000000005d0eb0	add	x29, sp, #0x50
00000000005d0eb4	mov	x19, x0
00000000005d0eb8	str	wzr, [x0, #0x1c]
00000000005d0ebc	add	x20, x0, #0x20
00000000005d0ec0	stp	xzr, xzr, [x0, #0x8]
00000000005d0ec4	str	xzr, [x0]
00000000005d0ec8	strb	wzr, [x0, #0x18]
00000000005d0ecc	mov	x0, x20
00000000005d0ed0	mov	w1, #-0x1
00000000005d0ed4	bl	__ZN5ccSetC1Ei
00000000005d0ed8	mov	x25, x19
00000000005d0edc	str	xzr, [x25, #0x88]!
00000000005d0ee0	mov	x21, x19
00000000005d0ee4	str	x25, [x21, #0x80]!
00000000005d0ee8	stur	wzr, [x21, #-0x8]
00000000005d0eec	str	xzr, [x21, #0x10]
00000000005d0ef0	strb	wzr, [x21, #0x18]
00000000005d0ef4	movi.2d	v0, #0000000000000000
00000000005d0ef8	mov	x26, x21
00000000005d0efc	str	q0, [x26, #0x90]!
00000000005d0f00	add	x23, x21, #0xe0
00000000005d0f04	stp	q0, q0, [x21, #0x20]
00000000005d0f08	stp	q0, q0, [x21, #0x40]
00000000005d0f0c	stp	q0, q0, [x21, #0x60]
00000000005d0f10	str	q0, [x21, #0x80]
00000000005d0f14	stp	q0, q0, [x21, #0xa0]
00000000005d0f18	str	q0, [x21, #0xc0]
00000000005d0f1c	stur	q0, [x21, #0xcc]
00000000005d0f20	mov	x0, x23
00000000005d0f24	mov	w1, #-0x1
00000000005d0f28	bl	__ZN5ccSetC1Ei
00000000005d0f2c	add	x24, x19, #0x1b8
00000000005d0f30	mov	x0, x24
00000000005d0f34	mov	w1, #-0x1
00000000005d0f38	bl	__ZN5ccSetC1Ei
00000000005d0f3c	add	x22, x19, #0x210
00000000005d0f40	mov	x0, x22
00000000005d0f44	mov	w1, #-0x1
00000000005d0f48	bl	__ZN5ccSetC1Ei
00000000005d0f4c	add	x0, x19, #0x268
00000000005d0f50	mov	w1, #-0x1
00000000005d0f54	bl	__ZN5ccSetC1Ei
00000000005d0f58	str	xzr, [x19, #0x300]
00000000005d0f5c	movi.2d	v0, #0000000000000000
00000000005d0f60	stp	q0, q0, [x19, #0x2e0]
00000000005d0f64	stp	q0, q0, [x19, #0x2c0]
00000000005d0f68	mov	x0, x19
00000000005d0f6c	ldp	x29, x30, [sp, #0x50]
00000000005d0f70	ldp	x20, x19, [sp, #0x40]
00000000005d0f74	ldp	x22, x21, [sp, #0x30]
00000000005d0f78	ldp	x24, x23, [sp, #0x20]
00000000005d0f7c	ldp	x26, x25, [sp, #0x10]
00000000005d0f80	add	sp, sp, #0x60
00000000005d0f84	ret
00000000005d0f88	mov	x8, x22
00000000005d0f8c	mov	x22, x0
00000000005d0f90	mov	x0, x8
00000000005d0f94	bl	__ZN5ccSetD1Ev
00000000005d0f98	b	0x5d0fa0
00000000005d0f9c	mov	x22, x0
00000000005d0fa0	mov	x0, x24
00000000005d0fa4	bl	__ZN5ccSetD1Ev
00000000005d0fa8	b	0x5d0fb0
00000000005d0fac	mov	x22, x0
00000000005d0fb0	mov	x0, x23
00000000005d0fb4	bl	__ZN5ccSetD1Ev
00000000005d0fb8	b	0x5d0fc0
00000000005d0fbc	mov	x22, x0
00000000005d0fc0	add	x23, x21, #0xa8
00000000005d0fc4	ldrsb	w8, [x19, #0x157]
00000000005d0fc8	tbz	w8, #0x1f, 0x5d0fd4
00000000005d0fcc	ldr	x0, [x19, #0x140]
00000000005d0fd0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005d0fd4	str	x23, [sp, #0x8]
00000000005d0fd8	add	x0, sp, #0x8
00000000005d0fdc	bl	__ZNSt3__16vectorI8SNLocantNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000005d0fe0	str	x26, [sp, #0x8]
00000000005d0fe4	add	x0, sp, #0x8
00000000005d0fe8	bl	__ZNSt3__16vectorI8SNLocantNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000005d0fec	ldr	x0, [x19, #0xf8]
00000000005d0ff0	cbz	x0, 0x5d0ffc
00000000005d0ff4	str	x0, [x19, #0x100]
00000000005d0ff8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005d0ffc	ldr	x0, [x19, #0xe0]
00000000005d1000	cbz	x0, 0x5d100c
00000000005d1004	str	x0, [x19, #0xe8]
00000000005d1008	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005d100c	ldr	x0, [x19, #0xc8]
00000000005d1010	cbz	x0, 0x5d101c
00000000005d1014	str	x0, [x19, #0xd0]
00000000005d1018	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005d101c	ldr	x0, [x19, #0xb0]
00000000005d1020	cbz	x0, 0x5d102c
00000000005d1024	str	x0, [x19, #0xb8]
00000000005d1028	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005d102c	ldr	x1, [x25]
00000000005d1030	mov	x0, x21
00000000005d1034	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_6vectorIiNS_9allocatorIiEEEEEENS_19__map_value_compareIiS6_NS_4lessIiEELb1EEENS3_IS6_EEE7destroyEPNS_11__tree_nodeIS6_PvEE
00000000005d1038	mov	x0, x20
00000000005d103c	bl	__ZN5ccSetD1Ev
00000000005d1040	b	0x5d1048
00000000005d1044	mov	x22, x0
00000000005d1048	ldrsb	w8, [x19, #0x17]
00000000005d104c	tbz	w8, #0x1f, 0x5d1058
00000000005d1050	ldr	x0, [x19]
00000000005d1054	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005d1058	mov	x0, x22
00000000005d105c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `SNParentHydrideBridgedFusedRing::FRS_AND_BRIDGES::FRS_AND_BRIDGES(SNParentHydrideBridgedFusedRing::FRS_AND_BRIDGES&&)`

- **符号原名**：`__ZN31SNParentHydrideBridgedFusedRing15FRS_AND_BRIDGESC2EOS0_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：103 行

```asm
00000000005dfe34	sub	sp, sp, #0x50
00000000005dfe38	stp	x24, x23, [sp, #0x10]
00000000005dfe3c	stp	x22, x21, [sp, #0x20]
00000000005dfe40	stp	x20, x19, [sp, #0x30]
00000000005dfe44	stp	x29, x30, [sp, #0x40]
00000000005dfe48	add	x29, sp, #0x40
00000000005dfe4c	mov	x20, x1
00000000005dfe50	mov	x19, x0
00000000005dfe54	stp	x0, x0, [x0]
00000000005dfe58	str	xzr, [x0, #0x10]
00000000005dfe5c	mov	x1, x0
00000000005dfe60	mov	x2, x20
00000000005dfe64	bl	__ZNSt3__14listI24SNHydrideNumberingChoiceNS_9allocatorIS1_EEE6spliceENS_21__list_const_iteratorIS1_PvEERS4_
00000000005dfe68	ldr	x8, [x20, #0x18]
00000000005dfe6c	str	x8, [x19, #0x18]
00000000005dfe70	mov	x24, x19
00000000005dfe74	str	xzr, [x24, #0x20]!
00000000005dfe78	stp	xzr, xzr, [x19, #0x28]
00000000005dfe7c	ldp	x8, x9, [x20, #0x20]
00000000005dfe80	str	x8, [x24]
00000000005dfe84	str	x9, [x19, #0x28]
00000000005dfe88	ldr	x8, [x20, #0x30]
00000000005dfe8c	str	x8, [x19, #0x30]
00000000005dfe90	stp	xzr, xzr, [x20, #0x28]
00000000005dfe94	str	xzr, [x20, #0x20]
00000000005dfe98	ldr	x8, [x20, #0x38]
00000000005dfe9c	ldr	w9, [x20, #0x40]
00000000005dfea0	str	w9, [x19, #0x40]
00000000005dfea4	str	x8, [x19, #0x38]
00000000005dfea8	ldr	x8, [x20, #0x48]
00000000005dfeac	mov	x21, x19
00000000005dfeb0	str	x8, [x21, #0x48]!
00000000005dfeb4	mov	x8, x20
00000000005dfeb8	ldr	x10, [x8, #0x50]!
00000000005dfebc	mov	x9, x19
00000000005dfec0	str	x10, [x9, #0x50]!
00000000005dfec4	ldr	x11, [x8, #0x8]
00000000005dfec8	str	x11, [x9, #0x8]
00000000005dfecc	cbz	x11, 0x5dfee0
00000000005dfed0	str	x9, [x10, #0x10]
00000000005dfed4	str	x8, [x20, #0x48]
00000000005dfed8	stp	xzr, xzr, [x8]
00000000005dfedc	b	0x5dfee4
00000000005dfee0	str	x9, [x21]
00000000005dfee4	add	x22, x19, #0x60
00000000005dfee8	add	x1, x20, #0x60
00000000005dfeec	mov	x0, x22
00000000005dfef0	bl	__ZN5ccSetC1ERKS_
00000000005dfef4	add	x23, x19, #0xb8
00000000005dfef8	add	x1, x20, #0xb8
00000000005dfefc	mov	x0, x23
00000000005dff00	bl	__ZN5ccSetC1ERKS_
00000000005dff04	add	x0, x19, #0x110
00000000005dff08	add	x1, x20, #0x110
00000000005dff0c	bl	__ZN5ccSetC1ERKS_
00000000005dff10	ldr	x8, [x20, #0x168]
00000000005dff14	str	x8, [x19, #0x168]
00000000005dff18	add	x8, x19, #0x170
00000000005dff1c	ldr	x9, [x20, #0x170]
00000000005dff20	str	x9, [x19, #0x170]
00000000005dff24	ldr	x10, [x20, #0x178]
00000000005dff28	str	x10, [x19, #0x178]
00000000005dff2c	cbz	x10, 0x5dff44
00000000005dff30	add	x10, x20, #0x170
00000000005dff34	str	x8, [x9, #0x10]
00000000005dff38	str	x10, [x20, #0x168]
00000000005dff3c	stp	xzr, xzr, [x10]
00000000005dff40	b	0x5dff48
00000000005dff44	str	x8, [x19, #0x168]
00000000005dff48	stp	xzr, xzr, [x19, #0x188]
00000000005dff4c	str	xzr, [x19, #0x180]
00000000005dff50	ldp	x8, x9, [x20, #0x180]
00000000005dff54	stp	x8, x9, [x19, #0x180]
00000000005dff58	ldr	x8, [x20, #0x190]
00000000005dff5c	str	x8, [x19, #0x190]
00000000005dff60	stp	xzr, xzr, [x20, #0x180]
00000000005dff64	str	xzr, [x20, #0x190]
00000000005dff68	mov	x0, x19
00000000005dff6c	ldp	x29, x30, [sp, #0x40]
00000000005dff70	ldp	x20, x19, [sp, #0x30]
00000000005dff74	ldp	x22, x21, [sp, #0x20]
00000000005dff78	ldp	x24, x23, [sp, #0x10]
00000000005dff7c	add	sp, sp, #0x50
00000000005dff80	ret
00000000005dff84	mov	x20, x0
00000000005dff88	mov	x0, x23
00000000005dff8c	bl	__ZN5ccSetD1Ev
00000000005dff90	b	0x5dff98
00000000005dff94	mov	x20, x0
00000000005dff98	mov	x0, x22
00000000005dff9c	bl	__ZN5ccSetD1Ev
00000000005dffa0	b	0x5dffa8
00000000005dffa4	mov	x20, x0
00000000005dffa8	ldr	x1, [x19, #0x50]
00000000005dffac	mov	x0, x21
00000000005dffb0	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_6vectorIiNS_9allocatorIiEEEEEENS_19__map_value_compareIiS6_NS_4lessIiEELb1EEENS3_IS6_EEE7destroyEPNS_11__tree_nodeIS6_PvEE
00000000005dffb4	str	x24, [sp, #0x8]
00000000005dffb8	add	x0, sp, #0x8
00000000005dffbc	bl	__ZNSt3__16vectorIN31SNParentHydrideBridgedFusedRing11BFRS_BRIDGEENS_9allocatorIS2_EEE16__destroy_vectorclB8ue170006Ev
00000000005dffc0	mov	x0, x19
00000000005dffc4	bl	__ZNSt3__110__list_impI24SNHydrideNumberingChoiceNS_9allocatorIS1_EEE5clearEv
00000000005dffc8	mov	x0, x20
00000000005dffcc	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `SNParentHydrideBridgedFusedRing::FRS_AND_BRIDGES::FRS_AND_BRIDGES(SNParentHydrideBridgedFusedRing::FRS_AND_BRIDGES const&)`

- **符号原名**：`__ZN31SNParentHydrideBridgedFusedRing15FRS_AND_BRIDGESC2ERKS0_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：101 行

```asm
00000000005e12b0	sub	sp, sp, #0x60
00000000005e12b4	stp	x26, x25, [sp, #0x10]
00000000005e12b8	stp	x24, x23, [sp, #0x20]
00000000005e12bc	stp	x22, x21, [sp, #0x30]
00000000005e12c0	stp	x20, x19, [sp, #0x40]
00000000005e12c4	stp	x29, x30, [sp, #0x50]
00000000005e12c8	add	x29, sp, #0x50
00000000005e12cc	mov	x23, x1
00000000005e12d0	mov	x19, x0
00000000005e12d4	bl	__ZNSt3__14listI24SNHydrideNumberingChoiceNS_9allocatorIS1_EEEC2ERKS4_
00000000005e12d8	ldr	x8, [x23, #0x18]
00000000005e12dc	mov	x20, x0
00000000005e12e0	str	xzr, [x20, #0x20]!
00000000005e12e4	stur	x8, [x20, #-0x8]
00000000005e12e8	stp	xzr, xzr, [x20, #0x8]
00000000005e12ec	ldp	x1, x2, [x23, #0x20]
00000000005e12f0	sub	x8, x2, x1
00000000005e12f4	asr	x8, x8, #3
00000000005e12f8	mov	x9, #0xa3a1
00000000005e12fc	movk	x9, #0x5f02, lsl #16
00000000005e1300	movk	x9, #0xfd5c, lsl #32
00000000005e1304	movk	x9, #0xa3a0, lsl #48
00000000005e1308	mul	x3, x8, x9
00000000005e130c	mov	x0, x20
00000000005e1310	bl	__ZNSt3__16vectorIN31SNParentHydrideBridgedFusedRing11BFRS_BRIDGEENS_9allocatorIS2_EEE16__init_with_sizeB8ue170006IPS2_S7_EEvT_T0_m
00000000005e1314	ldr	x8, [x23, #0x38]
00000000005e1318	ldr	w9, [x23, #0x40]
00000000005e131c	str	w9, [x19, #0x40]
00000000005e1320	str	x8, [x19, #0x38]
00000000005e1324	add	x21, x19, #0x48
00000000005e1328	add	x1, x23, #0x48
00000000005e132c	mov	x0, x21
00000000005e1330	bl	__ZNSt3__13mapIiNS_6vectorIiNS_9allocatorIiEEEENS_4lessIiEENS2_INS_4pairIKiS4_EEEEEC2B8ue170006ERKSB_
00000000005e1334	add	x22, x19, #0x60
00000000005e1338	add	x1, x23, #0x60
00000000005e133c	mov	x0, x22
00000000005e1340	bl	__ZN5ccSetC1ERKS_
00000000005e1344	add	x24, x19, #0xb8
00000000005e1348	add	x1, x23, #0xb8
00000000005e134c	mov	x0, x24
00000000005e1350	bl	__ZN5ccSetC1ERKS_
00000000005e1354	add	x25, x19, #0x110
00000000005e1358	add	x1, x23, #0x110
00000000005e135c	mov	x0, x25
00000000005e1360	bl	__ZN5ccSetC1ERKS_
00000000005e1364	add	x26, x19, #0x168
00000000005e1368	add	x1, x23, #0x168
00000000005e136c	mov	x0, x26
00000000005e1370	bl	__ZNSt3__13mapIiNS_4pairIiiEENS_4lessIiEENS_9allocatorINS1_IKiS2_EEEEEC2B8ue170006ERKS9_
00000000005e1374	add	x0, x19, #0x180
00000000005e1378	stp	xzr, xzr, [x19, #0x188]
00000000005e137c	str	xzr, [x19, #0x180]
00000000005e1380	ldp	x1, x2, [x23, #0x180]
00000000005e1384	sub	x8, x2, x1
00000000005e1388	asr	x8, x8, #3
00000000005e138c	mov	x9, #0x8ba3
00000000005e1390	movk	x9, #0xba2e, lsl #16
00000000005e1394	movk	x9, #0xa2e8, lsl #32
00000000005e1398	movk	x9, #0x2e8b, lsl #48
00000000005e139c	mul	x3, x8, x9
00000000005e13a0	bl	__ZNSt3__16vectorI8SNLocantNS_9allocatorIS1_EEE16__init_with_sizeB8ue170006IPS1_S6_EEvT_T0_m
00000000005e13a4	mov	x0, x19
00000000005e13a8	ldp	x29, x30, [sp, #0x50]
00000000005e13ac	ldp	x20, x19, [sp, #0x40]
00000000005e13b0	ldp	x22, x21, [sp, #0x30]
00000000005e13b4	ldp	x24, x23, [sp, #0x20]
00000000005e13b8	ldp	x26, x25, [sp, #0x10]
00000000005e13bc	add	sp, sp, #0x60
00000000005e13c0	ret
00000000005e13c4	mov	x23, x0
00000000005e13c8	ldr	x1, [x19, #0x170]
00000000005e13cc	mov	x0, x26
00000000005e13d0	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_4pairIiiEEEENS_19__map_value_compareIiS4_NS_4lessIiEELb1EEENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
00000000005e13d4	b	0x5e13dc
00000000005e13d8	mov	x23, x0
00000000005e13dc	mov	x0, x25
00000000005e13e0	bl	__ZN5ccSetD1Ev
00000000005e13e4	b	0x5e13ec
00000000005e13e8	mov	x23, x0
00000000005e13ec	mov	x0, x24
00000000005e13f0	bl	__ZN5ccSetD1Ev
00000000005e13f4	b	0x5e13fc
00000000005e13f8	mov	x23, x0
00000000005e13fc	mov	x0, x22
00000000005e1400	bl	__ZN5ccSetD1Ev
00000000005e1404	b	0x5e140c
00000000005e1408	mov	x23, x0
00000000005e140c	ldr	x1, [x19, #0x50]
00000000005e1410	mov	x0, x21
00000000005e1414	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_6vectorIiNS_9allocatorIiEEEEEENS_19__map_value_compareIiS6_NS_4lessIiEELb1EEENS3_IS6_EEE7destroyEPNS_11__tree_nodeIS6_PvEE
00000000005e1418	str	x20, [sp, #0x8]
00000000005e141c	add	x0, sp, #0x8
00000000005e1420	bl	__ZNSt3__16vectorIN31SNParentHydrideBridgedFusedRing11BFRS_BRIDGEENS_9allocatorIS2_EEE16__destroy_vectorclB8ue170006Ev
00000000005e1424	mov	x0, x19
00000000005e1428	bl	__ZNSt3__110__list_impI24SNHydrideNumberingChoiceNS_9allocatorIS1_EEE5clearEv
00000000005e142c	mov	x0, x23
00000000005e1430	bl	0x888b00 ; symbol stub for: __Unwind_Resume
00000000005e1434	mov	x23, x0
00000000005e1438	b	0x5e1418
00000000005e143c	mov	x23, x0
00000000005e1440	b	0x5e1424
```

### `SNParentHydrideBridgedFusedRing::GetInteriorAtoms() const`

- **符号原名**：`__ZNK31SNParentHydrideBridgedFusedRing16GetInteriorAtomsEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：97 行

```asm
00000000005c21b0	sub	sp, sp, #0x40
00000000005c21b4	stp	x22, x21, [sp, #0x10]
00000000005c21b8	stp	x20, x19, [sp, #0x20]
00000000005c21bc	stp	x29, x30, [sp, #0x30]
00000000005c21c0	add	x29, sp, #0x30
00000000005c21c4	add	x19, x0, #0x38
00000000005c21c8	ldr	w8, [x0, #0x88]
00000000005c21cc	cmn	w8, #0x1
00000000005c21d0	b.eq	0x5c21ec
00000000005c21d4	mov	x0, x19
00000000005c21d8	ldp	x29, x30, [sp, #0x30]
00000000005c21dc	ldp	x20, x19, [sp, #0x20]
00000000005c21e0	ldp	x22, x21, [sp, #0x10]
00000000005c21e4	add	sp, sp, #0x40
00000000005c21e8	ret
00000000005c21ec	mov	x20, x0
00000000005c21f0	bl	__ZNK31SNParentHydrideBridgedFusedRing26RemoveDeprecatedNumChoicesEv
00000000005c21f4	ldr	x8, [x20, #0x820]
00000000005c21f8	ldr	x9, [x20, #0x828]
00000000005c21fc	cmp	x8, x9
00000000005c2200	b.eq	0x5c21d4
00000000005c2204	ldr	x8, [x8, #0x18]
00000000005c2208	ldr	x8, [x8, #0xf8]
00000000005c220c	cbz	x8, 0x5c21d4
00000000005c2210	mov	x0, x20
00000000005c2214	bl	__ZNK31SNParentHydrideBridgedFusedRing26RemoveDeprecatedNumChoicesEv
00000000005c2218	ldr	x8, [x20, #0x820]
00000000005c221c	ldr	x9, [x20, #0x828]
00000000005c2220	cmp	x8, x9
00000000005c2224	b.eq	0x5c2234
00000000005c2228	ldr	x8, [x8, #0x18]
00000000005c222c	ldr	x8, [x8, #0xf8]
00000000005c2230	b	0x5c2238
00000000005c2234	mov	x8, #0x0
00000000005c2238	ldr	x9, [x8, #0x258]
00000000005c223c	add	x8, x8, #0x260
00000000005c2240	cmp	x9, #0x0
00000000005c2244	csel	x0, x8, x9, eq
00000000005c2248	ldr	x8, [x0]
00000000005c224c	ldr	x8, [x8, #0x38]
00000000005c2250	blr	x8
00000000005c2254	mov	x21, x0
00000000005c2258	mov	x0, x20
00000000005c225c	bl	__ZNK31SNParentHydrideBridgedFusedRing26RemoveDeprecatedNumChoicesEv
00000000005c2260	ldr	x8, [x20, #0x820]
00000000005c2264	ldr	x9, [x20, #0x828]
00000000005c2268	cmp	x8, x9
00000000005c226c	b.eq	0x5c227c
00000000005c2270	ldr	x8, [x8, #0x18]
00000000005c2274	ldr	x8, [x8, #0xf8]
00000000005c2278	b	0x5c2280
00000000005c227c	mov	x8, #0x0
00000000005c2280	ldr	x9, [x8, #0x258]
00000000005c2284	add	x8, x8, #0x260
00000000005c2288	cmp	x9, #0x0
00000000005c228c	csel	x0, x8, x9, eq
00000000005c2290	ldr	x8, [x0]
00000000005c2294	ldr	x8, [x8, #0x38]
00000000005c2298	blr	x8
00000000005c229c	mov	x0, x21
00000000005c22a0	mov	w1, #-0x1
00000000005c22a4	bl	__ZNK5ccSet7NextMemEi
00000000005c22a8	str	w0, [sp, #0xc]
00000000005c22ac	cmn	w0, #0x1
00000000005c22b0	b.eq	0x5c21d4
00000000005c22b4	mov	x0, x20
00000000005c22b8	bl	__ZNK31SNParentHydrideBridgedFusedRing26RemoveDeprecatedNumChoicesEv
00000000005c22bc	ldr	x8, [x20, #0x820]
00000000005c22c0	ldr	x8, [x8, #0x18]
00000000005c22c4	ldr	x0, [x8, #0xf8]
00000000005c22c8	ldr	x8, [x0]
00000000005c22cc	ldr	x8, [x8, #0x58]
00000000005c22d0	add	x1, sp, #0xc
00000000005c22d4	blr	x8
00000000005c22d8	mov	x1, x0
00000000005c22dc	mov	x0, x19
00000000005c22e0	mov	w2, #0x1
00000000005c22e4	bl	__ZN5ccSet6SetMemEib
00000000005c22e8	mov	x0, x20
00000000005c22ec	bl	__ZNK31SNParentHydrideBridgedFusedRing26RemoveDeprecatedNumChoicesEv
00000000005c22f0	ldr	x8, [x20, #0x820]
00000000005c22f4	ldr	x9, [x20, #0x828]
00000000005c22f8	cmp	x8, x9
00000000005c22fc	b.eq	0x5c230c
00000000005c2300	ldr	x8, [x8, #0x18]
00000000005c2304	ldr	x8, [x8, #0xf8]
00000000005c2308	b	0x5c2310
00000000005c230c	mov	x8, #0x0
00000000005c2310	ldr	x9, [x8, #0x258]
00000000005c2314	add	x8, x8, #0x260
00000000005c2318	cmp	x9, #0x0
00000000005c231c	csel	x0, x8, x9, eq
00000000005c2320	ldr	x8, [x0]
00000000005c2324	ldr	x8, [x8, #0x38]
00000000005c2328	blr	x8
00000000005c232c	ldr	w1, [sp, #0xc]
00000000005c2330	b	0x5c22a4
```

### `SNParentHydrideBridgedFusedRing::GetFusionAtoms() const`

- **符号原名**：`__ZNK31SNParentHydrideBridgedFusedRing14GetFusionAtomsEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：97 行

```asm
00000000005c2334	sub	sp, sp, #0x40
00000000005c2338	stp	x22, x21, [sp, #0x10]
00000000005c233c	stp	x20, x19, [sp, #0x20]
00000000005c2340	stp	x29, x30, [sp, #0x30]
00000000005c2344	add	x29, sp, #0x30
00000000005c2348	add	x19, x0, #0x90
00000000005c234c	ldr	w8, [x0, #0xe0]
00000000005c2350	cmn	w8, #0x1
00000000005c2354	b.eq	0x5c2370
00000000005c2358	mov	x0, x19
00000000005c235c	ldp	x29, x30, [sp, #0x30]
00000000005c2360	ldp	x20, x19, [sp, #0x20]
00000000005c2364	ldp	x22, x21, [sp, #0x10]
00000000005c2368	add	sp, sp, #0x40
00000000005c236c	ret
00000000005c2370	mov	x20, x0
00000000005c2374	bl	__ZNK31SNParentHydrideBridgedFusedRing26RemoveDeprecatedNumChoicesEv
00000000005c2378	ldr	x8, [x20, #0x820]
00000000005c237c	ldr	x9, [x20, #0x828]
00000000005c2380	cmp	x8, x9
00000000005c2384	b.eq	0x5c2358
00000000005c2388	ldr	x8, [x8, #0x18]
00000000005c238c	ldr	x8, [x8, #0xf8]
00000000005c2390	cbz	x8, 0x5c2358
00000000005c2394	mov	x0, x20
00000000005c2398	bl	__ZNK31SNParentHydrideBridgedFusedRing26RemoveDeprecatedNumChoicesEv
00000000005c239c	ldr	x8, [x20, #0x820]
00000000005c23a0	ldr	x9, [x20, #0x828]
00000000005c23a4	cmp	x8, x9
00000000005c23a8	b.eq	0x5c23b8
00000000005c23ac	ldr	x8, [x8, #0x18]
00000000005c23b0	ldr	x8, [x8, #0xf8]
00000000005c23b4	b	0x5c23bc
00000000005c23b8	mov	x8, #0x0
00000000005c23bc	ldr	x9, [x8, #0x258]
00000000005c23c0	add	x8, x8, #0x260
00000000005c23c4	cmp	x9, #0x0
00000000005c23c8	csel	x0, x8, x9, eq
00000000005c23cc	ldr	x8, [x0]
00000000005c23d0	ldr	x8, [x8, #0x110]
00000000005c23d4	blr	x8
00000000005c23d8	mov	x21, x0
00000000005c23dc	mov	x0, x20
00000000005c23e0	bl	__ZNK31SNParentHydrideBridgedFusedRing26RemoveDeprecatedNumChoicesEv
00000000005c23e4	ldr	x8, [x20, #0x820]
00000000005c23e8	ldr	x9, [x20, #0x828]
00000000005c23ec	cmp	x8, x9
00000000005c23f0	b.eq	0x5c2400
00000000005c23f4	ldr	x8, [x8, #0x18]
00000000005c23f8	ldr	x8, [x8, #0xf8]
00000000005c23fc	b	0x5c2404
00000000005c2400	mov	x8, #0x0
00000000005c2404	ldr	x9, [x8, #0x258]
00000000005c2408	add	x8, x8, #0x260
00000000005c240c	cmp	x9, #0x0
00000000005c2410	csel	x0, x8, x9, eq
00000000005c2414	ldr	x8, [x0]
00000000005c2418	ldr	x8, [x8, #0x110]
00000000005c241c	blr	x8
00000000005c2420	mov	x0, x21
00000000005c2424	mov	w1, #-0x1
00000000005c2428	bl	__ZNK5ccSet7NextMemEi
00000000005c242c	str	w0, [sp, #0xc]
00000000005c2430	cmn	w0, #0x1
00000000005c2434	b.eq	0x5c2358
00000000005c2438	mov	x0, x20
00000000005c243c	bl	__ZNK31SNParentHydrideBridgedFusedRing26RemoveDeprecatedNumChoicesEv
00000000005c2440	ldr	x8, [x20, #0x820]
00000000005c2444	ldr	x8, [x8, #0x18]
00000000005c2448	ldr	x0, [x8, #0xf8]
00000000005c244c	ldr	x8, [x0]
00000000005c2450	ldr	x8, [x8, #0x58]
00000000005c2454	add	x1, sp, #0xc
00000000005c2458	blr	x8
00000000005c245c	mov	x1, x0
00000000005c2460	mov	x0, x19
00000000005c2464	mov	w2, #0x1
00000000005c2468	bl	__ZN5ccSet6SetMemEib
00000000005c246c	mov	x0, x20
00000000005c2470	bl	__ZNK31SNParentHydrideBridgedFusedRing26RemoveDeprecatedNumChoicesEv
00000000005c2474	ldr	x8, [x20, #0x820]
00000000005c2478	ldr	x9, [x20, #0x828]
00000000005c247c	cmp	x8, x9
00000000005c2480	b.eq	0x5c2490
00000000005c2484	ldr	x8, [x8, #0x18]
00000000005c2488	ldr	x8, [x8, #0xf8]
00000000005c248c	b	0x5c2494
00000000005c2490	mov	x8, #0x0
00000000005c2494	ldr	x9, [x8, #0x258]
00000000005c2498	add	x8, x8, #0x260
00000000005c249c	cmp	x9, #0x0
00000000005c24a0	csel	x0, x8, x9, eq
00000000005c24a4	ldr	x8, [x0]
00000000005c24a8	ldr	x8, [x8, #0x110]
00000000005c24ac	blr	x8
00000000005c24b0	ldr	w1, [sp, #0xc]
00000000005c24b4	b	0x5c2428
```

### `SNParentHydrideBridgedFusedRing::BFRS_BRIDGE* std::__1::__partition_with_equals_on_left[abi:ue170006]<std::__1::_ClassicAlgPolicy, SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*, SNParentHydrideBridgedFusedRing::GREATER_ATT_LOCANTS&>(SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*, SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*, SNParentHydrideBridgedFusedRing::GREATER_ATT_LOCANTS&)`

- **符号原名**：`__ZNSt3__131__partition_with_equals_on_leftB8ue170006INS_17_ClassicAlgPolicyEPN31SNParentHydrideBridgedFusedRing11BFRS_BRIDGEERNS2_19GREATER_ATT_LOCANTSEEET0_S7_S7_T1_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：91 行

```asm
00000000005da110	stp	x22, x21, [sp, #-0x30]!
00000000005da114	stp	x20, x19, [sp, #0x10]
00000000005da118	stp	x29, x30, [sp, #0x20]
00000000005da11c	add	x29, sp, #0x20
00000000005da120	sub	sp, sp, #0x320
00000000005da124	mov	x20, x1
00000000005da128	mov	x19, x0
00000000005da12c	stp	x1, x0, [x29, #-0x30]
00000000005da130	add	x0, sp, #0x8
00000000005da134	mov	x1, x19
00000000005da138	bl	__ZN31SNParentHydrideBridgedFusedRing11BFRS_BRIDGEC2EOS0_
00000000005da13c	sub	x1, x20, #0x308
00000000005da140	add	x0, sp, #0x8
00000000005da144	bl	__ZN31SNParentHydrideBridgedFusedRing18CompareAttLocants2ERKNS_11BFRS_BRIDGEES2_
00000000005da148	cbz	w0, 0x5da178
00000000005da14c	add	x8, x19, #0x308
00000000005da150	mov	x21, x8
00000000005da154	stur	x8, [x29, #-0x28]
00000000005da158	cmp	x8, x20
00000000005da15c	b.hs	0x5da194
00000000005da160	add	x0, sp, #0x8
00000000005da164	mov	x1, x21
00000000005da168	bl	__ZN31SNParentHydrideBridgedFusedRing18CompareAttLocants2ERKNS_11BFRS_BRIDGEES2_
00000000005da16c	add	x8, x21, #0x308
00000000005da170	cbnz	w0, 0x5da150
00000000005da174	b	0x5da194
00000000005da178	mov	x21, x19
00000000005da17c	add	x21, x21, #0x308
00000000005da180	stur	x21, [x29, #-0x28]
00000000005da184	add	x0, sp, #0x8
00000000005da188	mov	x1, x21
00000000005da18c	bl	__ZN31SNParentHydrideBridgedFusedRing18CompareAttLocants2ERKNS_11BFRS_BRIDGEES2_
00000000005da190	cbnz	w0, 0x5da17c
00000000005da194	cmp	x21, x20
00000000005da198	b.hs	0x5da1b4
00000000005da19c	sub	x20, x20, #0x308
00000000005da1a0	stur	x20, [x29, #-0x30]
00000000005da1a4	add	x0, sp, #0x8
00000000005da1a8	mov	x1, x20
00000000005da1ac	bl	__ZN31SNParentHydrideBridgedFusedRing18CompareAttLocants2ERKNS_11BFRS_BRIDGEES2_
00000000005da1b0	cbz	w0, 0x5da19c
00000000005da1b4	cmp	x21, x20
00000000005da1b8	b.hs	0x5da204
00000000005da1bc	sub	x0, x29, #0x28
00000000005da1c0	sub	x1, x29, #0x30
00000000005da1c4	bl	__ZNSt3__18_IterOpsINS_17_ClassicAlgPolicyEE9iter_swapB8ue170006IRPN31SNParentHydrideBridgedFusedRing11BFRS_BRIDGEES7_EEvOT_OT0_
00000000005da1c8	ldur	x8, [x29, #-0x28]
00000000005da1cc	add	x1, x8, #0x308
00000000005da1d0	stur	x1, [x29, #-0x28]
00000000005da1d4	add	x0, sp, #0x8
00000000005da1d8	bl	__ZN31SNParentHydrideBridgedFusedRing18CompareAttLocants2ERKNS_11BFRS_BRIDGEES2_
00000000005da1dc	cbnz	w0, 0x5da1c8
00000000005da1e0	ldur	x8, [x29, #-0x30]
00000000005da1e4	sub	x1, x8, #0x308
00000000005da1e8	stur	x1, [x29, #-0x30]
00000000005da1ec	add	x0, sp, #0x8
00000000005da1f0	bl	__ZN31SNParentHydrideBridgedFusedRing18CompareAttLocants2ERKNS_11BFRS_BRIDGEES2_
00000000005da1f4	cbz	w0, 0x5da1e0
00000000005da1f8	ldp	x8, x21, [x29, #-0x30]
00000000005da1fc	cmp	x21, x8
00000000005da200	b.lo	0x5da1bc
00000000005da204	sub	x20, x21, #0x308
00000000005da208	cmp	x20, x19
00000000005da20c	b.eq	0x5da21c
00000000005da210	mov	x0, x19
00000000005da214	mov	x1, x20
00000000005da218	bl	__ZN31SNParentHydrideBridgedFusedRing11BFRS_BRIDGEaSEOS0_
00000000005da21c	add	x1, sp, #0x8
00000000005da220	mov	x0, x20
00000000005da224	bl	__ZN31SNParentHydrideBridgedFusedRing11BFRS_BRIDGEaSEOS0_
00000000005da228	ldur	x19, [x29, #-0x28]
00000000005da22c	add	x0, sp, #0x8
00000000005da230	bl	__ZN31SNParentHydrideBridgedFusedRing11BFRS_BRIDGED2Ev
00000000005da234	mov	x0, x19
00000000005da238	add	sp, sp, #0x320
00000000005da23c	ldp	x29, x30, [sp, #0x20]
00000000005da240	ldp	x20, x19, [sp, #0x10]
00000000005da244	ldp	x22, x21, [sp], #0x30
00000000005da248	ret
00000000005da24c	b	0x5da268
00000000005da250	b	0x5da268
00000000005da254	b	0x5da268
00000000005da258	b	0x5da268
00000000005da25c	b	0x5da268
00000000005da260	b	0x5da268
00000000005da264	b	0x5da268
00000000005da268	mov	x19, x0
00000000005da26c	add	x0, sp, #0x8
00000000005da270	bl	__ZN31SNParentHydrideBridgedFusedRing11BFRS_BRIDGED2Ev
00000000005da274	mov	x0, x19
00000000005da278	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `SNParentHydrideBridgedFusedRing::BFRS_BRIDGE* std::__1::__partition_with_equals_on_left[abi:ue170006]<std::__1::_ClassicAlgPolicy, SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*, SNParentHydrideBridgedFusedRing::BEST_ATT_LOCANTS3&>(SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*, SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*, SNParentHydrideBridgedFusedRing::BEST_ATT_LOCANTS3&)`

- **符号原名**：`__ZNSt3__131__partition_with_equals_on_leftB8ue170006INS_17_ClassicAlgPolicyEPN31SNParentHydrideBridgedFusedRing11BFRS_BRIDGEERNS2_17BEST_ATT_LOCANTS3EEET0_S7_S7_T1_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：91 行

```asm
00000000005e2490	stp	x22, x21, [sp, #-0x30]!
00000000005e2494	stp	x20, x19, [sp, #0x10]
00000000005e2498	stp	x29, x30, [sp, #0x20]
00000000005e249c	add	x29, sp, #0x20
00000000005e24a0	sub	sp, sp, #0x320
00000000005e24a4	mov	x20, x1
00000000005e24a8	mov	x19, x0
00000000005e24ac	stp	x1, x0, [x29, #-0x30]
00000000005e24b0	add	x0, sp, #0x8
00000000005e24b4	mov	x1, x19
00000000005e24b8	bl	__ZN31SNParentHydrideBridgedFusedRing11BFRS_BRIDGEC2EOS0_
00000000005e24bc	sub	x1, x20, #0x308
00000000005e24c0	add	x0, sp, #0x8
00000000005e24c4	bl	__ZN31SNParentHydrideBridgedFusedRing18CompareAttLocants3ERKNS_11BFRS_BRIDGEES2_
00000000005e24c8	cbz	w0, 0x5e24f8
00000000005e24cc	add	x8, x19, #0x308
00000000005e24d0	mov	x21, x8
00000000005e24d4	stur	x8, [x29, #-0x28]
00000000005e24d8	cmp	x8, x20
00000000005e24dc	b.hs	0x5e2514
00000000005e24e0	add	x0, sp, #0x8
00000000005e24e4	mov	x1, x21
00000000005e24e8	bl	__ZN31SNParentHydrideBridgedFusedRing18CompareAttLocants3ERKNS_11BFRS_BRIDGEES2_
00000000005e24ec	add	x8, x21, #0x308
00000000005e24f0	cbnz	w0, 0x5e24d0
00000000005e24f4	b	0x5e2514
00000000005e24f8	mov	x21, x19
00000000005e24fc	add	x21, x21, #0x308
00000000005e2500	stur	x21, [x29, #-0x28]
00000000005e2504	add	x0, sp, #0x8
00000000005e2508	mov	x1, x21
00000000005e250c	bl	__ZN31SNParentHydrideBridgedFusedRing18CompareAttLocants3ERKNS_11BFRS_BRIDGEES2_
00000000005e2510	cbnz	w0, 0x5e24fc
00000000005e2514	cmp	x21, x20
00000000005e2518	b.hs	0x5e2534
00000000005e251c	sub	x20, x20, #0x308
00000000005e2520	stur	x20, [x29, #-0x30]
00000000005e2524	add	x0, sp, #0x8
00000000005e2528	mov	x1, x20
00000000005e252c	bl	__ZN31SNParentHydrideBridgedFusedRing18CompareAttLocants3ERKNS_11BFRS_BRIDGEES2_
00000000005e2530	cbz	w0, 0x5e251c
00000000005e2534	cmp	x21, x20
00000000005e2538	b.hs	0x5e2584
00000000005e253c	sub	x0, x29, #0x28
00000000005e2540	sub	x1, x29, #0x30
00000000005e2544	bl	__ZNSt3__18_IterOpsINS_17_ClassicAlgPolicyEE9iter_swapB8ue170006IRPN31SNParentHydrideBridgedFusedRing11BFRS_BRIDGEES7_EEvOT_OT0_
00000000005e2548	ldur	x8, [x29, #-0x28]
00000000005e254c	add	x1, x8, #0x308
00000000005e2550	stur	x1, [x29, #-0x28]
00000000005e2554	add	x0, sp, #0x8
00000000005e2558	bl	__ZN31SNParentHydrideBridgedFusedRing18CompareAttLocants3ERKNS_11BFRS_BRIDGEES2_
00000000005e255c	cbnz	w0, 0x5e2548
00000000005e2560	ldur	x8, [x29, #-0x30]
00000000005e2564	sub	x1, x8, #0x308
00000000005e2568	stur	x1, [x29, #-0x30]
00000000005e256c	add	x0, sp, #0x8
00000000005e2570	bl	__ZN31SNParentHydrideBridgedFusedRing18CompareAttLocants3ERKNS_11BFRS_BRIDGEES2_
00000000005e2574	cbz	w0, 0x5e2560
00000000005e2578	ldp	x8, x21, [x29, #-0x30]
00000000005e257c	cmp	x21, x8
00000000005e2580	b.lo	0x5e253c
00000000005e2584	sub	x20, x21, #0x308
00000000005e2588	cmp	x20, x19
00000000005e258c	b.eq	0x5e259c
00000000005e2590	mov	x0, x19
00000000005e2594	mov	x1, x20
00000000005e2598	bl	__ZN31SNParentHydrideBridgedFusedRing11BFRS_BRIDGEaSEOS0_
00000000005e259c	add	x1, sp, #0x8
00000000005e25a0	mov	x0, x20
00000000005e25a4	bl	__ZN31SNParentHydrideBridgedFusedRing11BFRS_BRIDGEaSEOS0_
00000000005e25a8	ldur	x19, [x29, #-0x28]
00000000005e25ac	add	x0, sp, #0x8
00000000005e25b0	bl	__ZN31SNParentHydrideBridgedFusedRing11BFRS_BRIDGED2Ev
00000000005e25b4	mov	x0, x19
00000000005e25b8	add	sp, sp, #0x320
00000000005e25bc	ldp	x29, x30, [sp, #0x20]
00000000005e25c0	ldp	x20, x19, [sp, #0x10]
00000000005e25c4	ldp	x22, x21, [sp], #0x30
00000000005e25c8	ret
00000000005e25cc	b	0x5e25e8
00000000005e25d0	b	0x5e25e8
00000000005e25d4	b	0x5e25e8
00000000005e25d8	b	0x5e25e8
00000000005e25dc	b	0x5e25e8
00000000005e25e0	b	0x5e25e8
00000000005e25e4	b	0x5e25e8
00000000005e25e8	mov	x19, x0
00000000005e25ec	add	x0, sp, #0x8
00000000005e25f0	bl	__ZN31SNParentHydrideBridgedFusedRing11BFRS_BRIDGED2Ev
00000000005e25f4	mov	x0, x19
00000000005e25f8	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `SNParentHydrideBridgedFusedRing::BFRS_BRIDGE* std::__1::__partition_with_equals_on_left[abi:ue170006]<std::__1::_ClassicAlgPolicy, SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*, SNParentHydrideBridgedFusedRing::BEST_DEPENDENT&>(SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*, SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*, SNParentHydrideBridgedFusedRing::BEST_DEPENDENT&)`

- **符号原名**：`__ZNSt3__131__partition_with_equals_on_leftB8ue170006INS_17_ClassicAlgPolicyEPN31SNParentHydrideBridgedFusedRing11BFRS_BRIDGEERNS2_14BEST_DEPENDENTEEET0_S7_S7_T1_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：91 行

```asm
00000000005e59d4	stp	x22, x21, [sp, #-0x30]!
00000000005e59d8	stp	x20, x19, [sp, #0x10]
00000000005e59dc	stp	x29, x30, [sp, #0x20]
00000000005e59e0	add	x29, sp, #0x20
00000000005e59e4	sub	sp, sp, #0x320
00000000005e59e8	mov	x20, x1
00000000005e59ec	mov	x19, x0
00000000005e59f0	stp	x1, x0, [x29, #-0x30]
00000000005e59f4	add	x0, sp, #0x8
00000000005e59f8	mov	x1, x19
00000000005e59fc	bl	__ZN31SNParentHydrideBridgedFusedRing11BFRS_BRIDGEC2EOS0_
00000000005e5a00	sub	x1, x20, #0x308
00000000005e5a04	add	x0, sp, #0x8
00000000005e5a08	bl	__ZN31SNParentHydrideBridgedFusedRing20Compare2BridgeCombisERKNS_11BFRS_BRIDGEES2_
00000000005e5a0c	cbz	w0, 0x5e5a3c
00000000005e5a10	add	x8, x19, #0x308
00000000005e5a14	mov	x21, x8
00000000005e5a18	stur	x8, [x29, #-0x28]
00000000005e5a1c	cmp	x8, x20
00000000005e5a20	b.hs	0x5e5a58
00000000005e5a24	add	x0, sp, #0x8
00000000005e5a28	mov	x1, x21
00000000005e5a2c	bl	__ZN31SNParentHydrideBridgedFusedRing20Compare2BridgeCombisERKNS_11BFRS_BRIDGEES2_
00000000005e5a30	add	x8, x21, #0x308
00000000005e5a34	cbnz	w0, 0x5e5a14
00000000005e5a38	b	0x5e5a58
00000000005e5a3c	mov	x21, x19
00000000005e5a40	add	x21, x21, #0x308
00000000005e5a44	stur	x21, [x29, #-0x28]
00000000005e5a48	add	x0, sp, #0x8
00000000005e5a4c	mov	x1, x21
00000000005e5a50	bl	__ZN31SNParentHydrideBridgedFusedRing20Compare2BridgeCombisERKNS_11BFRS_BRIDGEES2_
00000000005e5a54	cbnz	w0, 0x5e5a40
00000000005e5a58	cmp	x21, x20
00000000005e5a5c	b.hs	0x5e5a78
00000000005e5a60	sub	x20, x20, #0x308
00000000005e5a64	stur	x20, [x29, #-0x30]
00000000005e5a68	add	x0, sp, #0x8
00000000005e5a6c	mov	x1, x20
00000000005e5a70	bl	__ZN31SNParentHydrideBridgedFusedRing20Compare2BridgeCombisERKNS_11BFRS_BRIDGEES2_
00000000005e5a74	cbz	w0, 0x5e5a60
00000000005e5a78	cmp	x21, x20
00000000005e5a7c	b.hs	0x5e5ac8
00000000005e5a80	sub	x0, x29, #0x28
00000000005e5a84	sub	x1, x29, #0x30
00000000005e5a88	bl	__ZNSt3__18_IterOpsINS_17_ClassicAlgPolicyEE9iter_swapB8ue170006IRPN31SNParentHydrideBridgedFusedRing11BFRS_BRIDGEES7_EEvOT_OT0_
00000000005e5a8c	ldur	x8, [x29, #-0x28]
00000000005e5a90	add	x1, x8, #0x308
00000000005e5a94	stur	x1, [x29, #-0x28]
00000000005e5a98	add	x0, sp, #0x8
00000000005e5a9c	bl	__ZN31SNParentHydrideBridgedFusedRing20Compare2BridgeCombisERKNS_11BFRS_BRIDGEES2_
00000000005e5aa0	cbnz	w0, 0x5e5a8c
00000000005e5aa4	ldur	x8, [x29, #-0x30]
00000000005e5aa8	sub	x1, x8, #0x308
00000000005e5aac	stur	x1, [x29, #-0x30]
00000000005e5ab0	add	x0, sp, #0x8
00000000005e5ab4	bl	__ZN31SNParentHydrideBridgedFusedRing20Compare2BridgeCombisERKNS_11BFRS_BRIDGEES2_
00000000005e5ab8	cbz	w0, 0x5e5aa4
00000000005e5abc	ldp	x8, x21, [x29, #-0x30]
00000000005e5ac0	cmp	x21, x8
00000000005e5ac4	b.lo	0x5e5a80
00000000005e5ac8	sub	x20, x21, #0x308
00000000005e5acc	cmp	x20, x19
00000000005e5ad0	b.eq	0x5e5ae0
00000000005e5ad4	mov	x0, x19
00000000005e5ad8	mov	x1, x20
00000000005e5adc	bl	__ZN31SNParentHydrideBridgedFusedRing11BFRS_BRIDGEaSEOS0_
00000000005e5ae0	add	x1, sp, #0x8
00000000005e5ae4	mov	x0, x20
00000000005e5ae8	bl	__ZN31SNParentHydrideBridgedFusedRing11BFRS_BRIDGEaSEOS0_
00000000005e5aec	ldur	x19, [x29, #-0x28]
00000000005e5af0	add	x0, sp, #0x8
00000000005e5af4	bl	__ZN31SNParentHydrideBridgedFusedRing11BFRS_BRIDGED2Ev
00000000005e5af8	mov	x0, x19
00000000005e5afc	add	sp, sp, #0x320
00000000005e5b00	ldp	x29, x30, [sp, #0x20]
00000000005e5b04	ldp	x20, x19, [sp, #0x10]
00000000005e5b08	ldp	x22, x21, [sp], #0x30
00000000005e5b0c	ret
00000000005e5b10	b	0x5e5b2c
00000000005e5b14	b	0x5e5b2c
00000000005e5b18	b	0x5e5b2c
00000000005e5b1c	b	0x5e5b2c
00000000005e5b20	b	0x5e5b2c
00000000005e5b24	b	0x5e5b2c
00000000005e5b28	b	0x5e5b2c
00000000005e5b2c	mov	x19, x0
00000000005e5b30	add	x0, sp, #0x8
00000000005e5b34	bl	__ZN31SNParentHydrideBridgedFusedRing11BFRS_BRIDGED2Ev
00000000005e5b38	mov	x0, x19
00000000005e5b3c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `SNParentHydrideBridgedFusedRing::FRS_AND_BRIDGES* std::__1::__floyd_sift_down[abi:ue170006]<std::__1::_ClassicAlgPolicy, SNParentHydrideBridgedFusedRing::BEST_ATT_LOCANTS&, SNParentHydrideBridgedFusedRing::FRS_AND_BRIDGES*>(SNParentHydrideBridgedFusedRing::FRS_AND_BRIDGES*, SNParentHydrideBridgedFusedRing::BEST_ATT_LOCANTS&, std::__1::iterator_traits<SNParentHydrideBridgedFusedRing::FRS_AND_BRIDGES*>::difference_type)`

- **符号原名**：`__ZNSt3__117__floyd_sift_downB8ue170006INS_17_ClassicAlgPolicyERN31SNParentHydrideBridgedFusedRing16BEST_ATT_LOCANTSEPNS2_15FRS_AND_BRIDGESEEET1_S7_OT0_NS_15iterator_traitsIS7_E15difference_typeE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：89 行

```asm
00000000005e0bb0	sub	sp, sp, #0x60
00000000005e0bb4	stp	x26, x25, [sp, #0x10]
00000000005e0bb8	stp	x24, x23, [sp, #0x20]
00000000005e0bbc	stp	x22, x21, [sp, #0x30]
00000000005e0bc0	stp	x20, x19, [sp, #0x40]
00000000005e0bc4	stp	x29, x30, [sp, #0x50]
00000000005e0bc8	add	x29, sp, #0x50
00000000005e0bcc	mov	x19, x2
00000000005e0bd0	mov	x20, x0
00000000005e0bd4	mov	x8, #0x0
00000000005e0bd8	sub	x9, x2, #0x2
00000000005e0bdc	sub	x10, x2, #0x1
00000000005e0be0	cmp	x9, #0x0
00000000005e0be4	csel	x9, x10, x9, lt
00000000005e0be8	asr	x22, x9, #1
00000000005e0bec	mov	w23, #0x198
00000000005e0bf0	add	x9, x8, #0x1
00000000005e0bf4	madd	x21, x9, x23, x20
00000000005e0bf8	lsl	x10, x8, #1
00000000005e0bfc	mov	w24, #0x1
00000000005e0c00	bfi	x24, x8, #1, #63
00000000005e0c04	add	x25, x10, #0x2
00000000005e0c08	cmp	x25, x19
00000000005e0c0c	b.ge	0x5e0c38
00000000005e0c10	add	x26, x21, #0x198
00000000005e0c14	madd	x8, x9, x23, x20
00000000005e0c18	ldp	x0, x1, [x8, #0x180]
00000000005e0c1c	ldr	x2, [x21, #0x318]
00000000005e0c20	ldr	x3, [x21, #0x320]
00000000005e0c24	add	x4, sp, #0x8
00000000005e0c28	bl	__ZNSt3__125__lexicographical_compareB8ue170006IRNS_6__lessIvvEENS_11__wrap_iterIPK8SNLocantEES8_EEbT0_S9_T1_SA_T_
00000000005e0c2c	cmp	w0, #0x0
00000000005e0c30	csel	x21, x26, x21, ne
00000000005e0c34	csel	x24, x25, x24, ne
00000000005e0c38	mov	x0, x20
00000000005e0c3c	bl	__ZNSt3__110__list_impI24SNHydrideNumberingChoiceNS_9allocatorIS1_EEE5clearEv
00000000005e0c40	mov	x0, x20
00000000005e0c44	mov	x1, x20
00000000005e0c48	mov	x2, x21
00000000005e0c4c	bl	__ZNSt3__14listI24SNHydrideNumberingChoiceNS_9allocatorIS1_EEE6spliceENS_21__list_const_iteratorIS1_PvEERS4_
00000000005e0c50	ldr	x8, [x21, #0x18]
00000000005e0c54	str	x8, [x20, #0x18]
00000000005e0c58	add	x0, x20, #0x20
00000000005e0c5c	bl	__ZNSt3__16vectorIN31SNParentHydrideBridgedFusedRing11BFRS_BRIDGEENS_9allocatorIS2_EEE13__vdeallocateEv
00000000005e0c60	ldp	x8, x9, [x21, #0x20]
00000000005e0c64	stp	x8, x9, [x20, #0x20]
00000000005e0c68	ldr	x8, [x21, #0x30]
00000000005e0c6c	str	x8, [x20, #0x30]
00000000005e0c70	stp	xzr, xzr, [x21, #0x28]
00000000005e0c74	str	xzr, [x21, #0x20]
00000000005e0c78	ldr	x8, [x21, #0x38]
00000000005e0c7c	ldr	w9, [x21, #0x40]
00000000005e0c80	str	w9, [x20, #0x40]
00000000005e0c84	str	x8, [x20, #0x38]
00000000005e0c88	add	x0, x20, #0x48
00000000005e0c8c	add	x1, x21, #0x48
00000000005e0c90	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_6vectorIiNS_9allocatorIiEEEEEENS_19__map_value_compareIiS6_NS_4lessIiEELb1EEENS3_IS6_EEE13__move_assignERSC_NS_17integral_constantIbLb1EEE
00000000005e0c94	add	x0, x20, #0x60
00000000005e0c98	add	x1, x21, #0x60
00000000005e0c9c	bl	__ZN5ccSetaSERKS_
00000000005e0ca0	add	x0, x20, #0xb8
00000000005e0ca4	add	x1, x21, #0xb8
00000000005e0ca8	bl	__ZN5ccSetaSERKS_
00000000005e0cac	add	x0, x20, #0x110
00000000005e0cb0	add	x1, x21, #0x110
00000000005e0cb4	bl	__ZN5ccSetaSERKS_
00000000005e0cb8	add	x0, x20, #0x168
00000000005e0cbc	add	x1, x21, #0x168
00000000005e0cc0	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_4pairIiiEEEENS_19__map_value_compareIiS4_NS_4lessIiEELb1EEENS_9allocatorIS4_EEE13__move_assignERSB_NS_17integral_constantIbLb1EEE
00000000005e0cc4	add	x0, x20, #0x180
00000000005e0cc8	bl	__ZNSt3__16vectorI8SNLocantNS_9allocatorIS1_EEE13__vdeallocateEv
00000000005e0ccc	ldp	x8, x9, [x21, #0x180]
00000000005e0cd0	stp	x8, x9, [x20, #0x180]
00000000005e0cd4	ldr	x8, [x21, #0x190]
00000000005e0cd8	str	x8, [x20, #0x190]
00000000005e0cdc	stp	xzr, xzr, [x21, #0x180]
00000000005e0ce0	str	xzr, [x21, #0x190]
00000000005e0ce4	mov	x20, x21
00000000005e0ce8	mov	x8, x24
00000000005e0cec	cmp	x24, x22
00000000005e0cf0	b.le	0x5e0bf0
00000000005e0cf4	mov	x0, x21
00000000005e0cf8	ldp	x29, x30, [sp, #0x50]
00000000005e0cfc	ldp	x20, x19, [sp, #0x40]
00000000005e0d00	ldp	x22, x21, [sp, #0x30]
00000000005e0d04	ldp	x24, x23, [sp, #0x20]
00000000005e0d08	ldp	x26, x25, [sp, #0x10]
00000000005e0d0c	add	sp, sp, #0x60
00000000005e0d10	ret
```

### `SNParentHydrideBridgedFusedRing::FRS_AND_BRIDGES* std::__1::__partial_sort_impl[abi:ue170006]<std::__1::_ClassicAlgPolicy, SNParentHydrideBridgedFusedRing::BEST_ATT_LOCANTS&, SNParentHydrideBridgedFusedRing::FRS_AND_BRIDGES*, SNParentHydrideBridgedFusedRing::FRS_AND_BRIDGES*>(SNParentHydrideBridgedFusedRing::FRS_AND_BRIDGES*, SNParentHydrideBridgedFusedRing::FRS_AND_BRIDGES*, SNParentHydrideBridgedFusedRing::FRS_AND_BRIDGES*, SNParentHydrideBridgedFusedRing::BEST_ATT_LOCANTS&)`

- **符号原名**：`__ZNSt3__119__partial_sort_implB8ue170006INS_17_ClassicAlgPolicyERN31SNParentHydrideBridgedFusedRing16BEST_ATT_LOCANTSEPNS2_15FRS_AND_BRIDGESES6_EET1_S7_S7_T2_OT0_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：85 行

```asm
00000000005e013c	sub	sp, sp, #0x60
00000000005e0140	stp	x26, x25, [sp, #0x10]
00000000005e0144	stp	x24, x23, [sp, #0x20]
00000000005e0148	stp	x22, x21, [sp, #0x30]
00000000005e014c	stp	x20, x19, [sp, #0x40]
00000000005e0150	stp	x29, x30, [sp, #0x50]
00000000005e0154	add	x29, sp, #0x50
00000000005e0158	mov	x22, x2
00000000005e015c	cmp	x0, x1
00000000005e0160	b.eq	0x5e0270
00000000005e0164	mov	x19, x3
00000000005e0168	mov	x20, x1
00000000005e016c	mov	x21, x0
00000000005e0170	mov	x8, #0xa0a1
00000000005e0174	movk	x8, #0xa0a0, lsl #16
00000000005e0178	movk	x8, #0xa0a0, lsl #32
00000000005e017c	movk	x8, #0xa0a0, lsl #48
00000000005e0180	sub	x25, x1, x0
00000000005e0184	smulh	x8, x25, x8
00000000005e0188	add	x8, x8, x25
00000000005e018c	asr	x9, x8, #8
00000000005e0190	add	x23, x9, x8, lsr #63
00000000005e0194	cmp	x25, #0x199
00000000005e0198	b.lt	0x5e01d0
00000000005e019c	sub	x8, x23, #0x2
00000000005e01a0	lsr	x8, x8, #1
00000000005e01a4	add	x26, x8, #0x1
00000000005e01a8	mov	w9, #0x198
00000000005e01ac	madd	x24, x8, x9, x21
00000000005e01b0	mov	x0, x21
00000000005e01b4	mov	x1, x19
00000000005e01b8	mov	x2, x23
00000000005e01bc	mov	x3, x24
00000000005e01c0	bl	__ZNSt3__111__sift_downB8ue170006INS_17_ClassicAlgPolicyERN31SNParentHydrideBridgedFusedRing16BEST_ATT_LOCANTSEPNS2_15FRS_AND_BRIDGESEEEvT1_OT0_NS_15iterator_traitsIS7_E15difference_typeES7_
00000000005e01c4	sub	x24, x24, #0x198
00000000005e01c8	sub	x26, x26, #0x1
00000000005e01cc	cbnz	x26, 0x5e01b0
00000000005e01d0	mov	x24, x20
00000000005e01d4	cmp	x20, x22
00000000005e01d8	b.eq	0x5e0224
00000000005e01dc	mov	x24, x20
00000000005e01e0	ldp	x0, x1, [x24, #0x180]
00000000005e01e4	ldp	x2, x3, [x21, #0x180]
00000000005e01e8	add	x4, sp, #0x8
00000000005e01ec	bl	__ZNSt3__125__lexicographical_compareB8ue170006IRNS_6__lessIvvEENS_11__wrap_iterIPK8SNLocantEES8_EEbT0_S9_T1_SA_T_
00000000005e01f0	cbz	w0, 0x5e0214
00000000005e01f4	mov	x0, x24
00000000005e01f8	mov	x1, x21
00000000005e01fc	bl	__ZNSt3__14swapB8ue170006IN31SNParentHydrideBridgedFusedRing15FRS_AND_BRIDGESEEENS_9enable_ifIXaasr21is_move_constructibleIT_EE5valuesr18is_move_assignableIS4_EE5valueEvE4typeERS4_S7_
00000000005e0200	mov	x0, x21
00000000005e0204	mov	x1, x19
00000000005e0208	mov	x2, x23
00000000005e020c	mov	x3, x21
00000000005e0210	bl	__ZNSt3__111__sift_downB8ue170006INS_17_ClassicAlgPolicyERN31SNParentHydrideBridgedFusedRing16BEST_ATT_LOCANTSEPNS2_15FRS_AND_BRIDGESEEEvT1_OT0_NS_15iterator_traitsIS7_E15difference_typeES7_
00000000005e0214	add	x24, x24, #0x198
00000000005e0218	cmp	x24, x22
00000000005e021c	b.ne	0x5e01e0
00000000005e0220	mov	x24, x22
00000000005e0224	cmp	x25, #0x199
00000000005e0228	b.lt	0x5e026c
00000000005e022c	mov	x8, #0xa0a1
00000000005e0230	movk	x8, #0xa0a0, lsl #16
00000000005e0234	movk	x8, #0xa0a0, lsl #32
00000000005e0238	movk	x8, #0xa0a0, lsl #48
00000000005e023c	umulh	x8, x25, x8
00000000005e0240	lsr	x22, x8, #8
00000000005e0244	mov	x0, x21
00000000005e0248	mov	x1, x20
00000000005e024c	mov	x2, x19
00000000005e0250	mov	x3, x22
00000000005e0254	bl	__ZNSt3__110__pop_heapB8ue170006INS_17_ClassicAlgPolicyEN31SNParentHydrideBridgedFusedRing16BEST_ATT_LOCANTSEPNS2_15FRS_AND_BRIDGESEEEvT1_S6_RT0_NS_15iterator_traitsIS6_E15difference_typeE
00000000005e0258	sub	x20, x20, #0x198
00000000005e025c	sub	x8, x22, #0x1
00000000005e0260	cmp	x22, #0x2
00000000005e0264	mov	x22, x8
00000000005e0268	b.hi	0x5e0244
00000000005e026c	mov	x22, x24
00000000005e0270	mov	x0, x22
00000000005e0274	ldp	x29, x30, [sp, #0x50]
00000000005e0278	ldp	x20, x19, [sp, #0x40]
00000000005e027c	ldp	x22, x21, [sp, #0x30]
00000000005e0280	ldp	x24, x23, [sp, #0x20]
00000000005e0284	ldp	x26, x25, [sp, #0x10]
00000000005e0288	add	sp, sp, #0x60
00000000005e028c	ret
```

### `SNParentHydrideBridgedFusedRing::BFRS_BRIDGE* std::__1::__partition_with_equals_on_left[abi:ue170006]<std::__1::_ClassicAlgPolicy, SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*, SNParentHydrideBridgedFusedRing::COMPOSITE_MEMBERS_CHAIN&>(SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*, SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*, SNParentHydrideBridgedFusedRing::COMPOSITE_MEMBERS_CHAIN&)`

- **符号原名**：`__ZNSt3__131__partition_with_equals_on_leftB8ue170006INS_17_ClassicAlgPolicyEPN31SNParentHydrideBridgedFusedRing11BFRS_BRIDGEERNS2_23COMPOSITE_MEMBERS_CHAINEEET0_S7_S7_T1_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：85 行

```asm
00000000005e963c	stp	x28, x27, [sp, #-0x30]!
00000000005e9640	stp	x20, x19, [sp, #0x10]
00000000005e9644	stp	x29, x30, [sp, #0x20]
00000000005e9648	add	x29, sp, #0x20
00000000005e964c	sub	sp, sp, #0x320
00000000005e9650	mov	x20, x1
00000000005e9654	mov	x19, x0
00000000005e9658	stur	x1, [x29, #-0x30]
00000000005e965c	add	x0, sp, #0x8
00000000005e9660	mov	x1, x19
00000000005e9664	bl	__ZN31SNParentHydrideBridgedFusedRing11BFRS_BRIDGEC2EOS0_
00000000005e9668	ldr	w9, [sp, #0x160]
00000000005e966c	sub	x8, x20, #0x1b0
00000000005e9670	ldr	w8, [x8]
00000000005e9674	cmp	w9, w8
00000000005e9678	b.ge	0x5e9698
00000000005e967c	mov	x10, x19
00000000005e9680	add	x8, x10, #0x308
00000000005e9684	ldr	w11, [x10, #0x460]
00000000005e9688	mov	x10, x8
00000000005e968c	cmp	w9, w11
00000000005e9690	b.ge	0x5e9680
00000000005e9694	b	0x5e96b8
00000000005e9698	add	x10, x19, #0x308
00000000005e969c	mov	x8, x10
00000000005e96a0	cmp	x10, x20
00000000005e96a4	b.hs	0x5e96b8
00000000005e96a8	ldr	w11, [x8, #0x158]
00000000005e96ac	add	x10, x8, #0x308
00000000005e96b0	cmp	w9, w11
00000000005e96b4	b.ge	0x5e969c
00000000005e96b8	stur	x8, [x29, #-0x28]
00000000005e96bc	cmp	x8, x20
00000000005e96c0	b.hs	0x5e96dc
00000000005e96c4	sub	x10, x20, #0x1b0
00000000005e96c8	sub	x20, x20, #0x308
00000000005e96cc	ldr	w10, [x10]
00000000005e96d0	cmp	w9, w10
00000000005e96d4	b.lt	0x5e96c4
00000000005e96d8	stur	x20, [x29, #-0x30]
00000000005e96dc	cmp	x8, x20
00000000005e96e0	b.hs	0x5e9730
00000000005e96e4	sub	x0, x29, #0x28
00000000005e96e8	sub	x1, x29, #0x30
00000000005e96ec	bl	__ZNSt3__18_IterOpsINS_17_ClassicAlgPolicyEE9iter_swapB8ue170006IRPN31SNParentHydrideBridgedFusedRing11BFRS_BRIDGEES7_EEvOT_OT0_
00000000005e96f0	ldr	w9, [sp, #0x160]
00000000005e96f4	ldur	x8, [x29, #-0x28]
00000000005e96f8	ldr	w10, [x8, #0x460]
00000000005e96fc	add	x8, x8, #0x308
00000000005e9700	cmp	w9, w10
00000000005e9704	b.ge	0x5e96f8
00000000005e9708	stur	x8, [x29, #-0x28]
00000000005e970c	ldur	x10, [x29, #-0x30]
00000000005e9710	sub	x11, x10, #0x1b0
00000000005e9714	sub	x10, x10, #0x308
00000000005e9718	ldr	w11, [x11]
00000000005e971c	cmp	w9, w11
00000000005e9720	b.lt	0x5e9710
00000000005e9724	stur	x10, [x29, #-0x30]
00000000005e9728	cmp	x8, x10
00000000005e972c	b.lo	0x5e96e4
00000000005e9730	sub	x20, x8, #0x308
00000000005e9734	cmp	x20, x19
00000000005e9738	b.eq	0x5e9748
00000000005e973c	mov	x0, x19
00000000005e9740	mov	x1, x20
00000000005e9744	bl	__ZN31SNParentHydrideBridgedFusedRing11BFRS_BRIDGEaSEOS0_
00000000005e9748	add	x1, sp, #0x8
00000000005e974c	mov	x0, x20
00000000005e9750	bl	__ZN31SNParentHydrideBridgedFusedRing11BFRS_BRIDGEaSEOS0_
00000000005e9754	ldur	x19, [x29, #-0x28]
00000000005e9758	add	x0, sp, #0x8
00000000005e975c	bl	__ZN31SNParentHydrideBridgedFusedRing11BFRS_BRIDGED2Ev
00000000005e9760	mov	x0, x19
00000000005e9764	add	sp, sp, #0x320
00000000005e9768	ldp	x29, x30, [sp, #0x20]
00000000005e976c	ldp	x20, x19, [sp, #0x10]
00000000005e9770	ldp	x28, x27, [sp], #0x30
00000000005e9774	ret
00000000005e9778	b	0x5e977c
00000000005e977c	mov	x19, x0
00000000005e9780	add	x0, sp, #0x8
00000000005e9784	bl	__ZN31SNParentHydrideBridgedFusedRing11BFRS_BRIDGED2Ev
00000000005e9788	mov	x0, x19
00000000005e978c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `SNParentHydrideBridgedFusedRing::FRS_AND_BRIDGES* std::__1::__floyd_sift_down[abi:ue170006]<std::__1::_ClassicAlgPolicy, std::__1::__less<void, void>&, SNParentHydrideBridgedFusedRing::FRS_AND_BRIDGES*>(SNParentHydrideBridgedFusedRing::FRS_AND_BRIDGES*, std::__1::__less<void, void>&, std::__1::iterator_traits<SNParentHydrideBridgedFusedRing::FRS_AND_BRIDGES*>::difference_type)`

- **符号原名**：`__ZNSt3__117__floyd_sift_downB8ue170006INS_17_ClassicAlgPolicyERNS_6__lessIvvEEPN31SNParentHydrideBridgedFusedRing15FRS_AND_BRIDGESEEET1_S8_OT0_NS_15iterator_traitsIS8_E15difference_typeE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：84 行

```asm
00000000005e8bf4	stp	x26, x25, [sp, #-0x50]!
00000000005e8bf8	stp	x24, x23, [sp, #0x10]
00000000005e8bfc	stp	x22, x21, [sp, #0x20]
00000000005e8c00	stp	x20, x19, [sp, #0x30]
00000000005e8c04	stp	x29, x30, [sp, #0x40]
00000000005e8c08	add	x29, sp, #0x40
00000000005e8c0c	mov	x19, x2
00000000005e8c10	mov	x20, x0
00000000005e8c14	mov	x8, #0x0
00000000005e8c18	sub	x9, x2, #0x2
00000000005e8c1c	sub	x10, x2, #0x1
00000000005e8c20	cmp	x9, #0x0
00000000005e8c24	csel	x9, x10, x9, lt
00000000005e8c28	asr	x23, x9, #1
00000000005e8c2c	mov	w24, #0x198
00000000005e8c30	madd	x9, x8, x24, x20
00000000005e8c34	add	x21, x9, #0x198
00000000005e8c38	lsl	x9, x8, #1
00000000005e8c3c	mov	w25, #0x1
00000000005e8c40	bfi	x25, x8, #1, #63
00000000005e8c44	add	x26, x9, #0x2
00000000005e8c48	cmp	x26, x19
00000000005e8c4c	b.ge	0x5e8c6c
00000000005e8c50	add	x22, x21, #0x198
00000000005e8c54	mov	x0, x21
00000000005e8c58	mov	x1, x22
00000000005e8c5c	bl	__ZN31SNParentHydrideBridgedFusedRing17CompareAllBridgesERKNS_15FRS_AND_BRIDGESES2_
00000000005e8c60	cmp	w0, #0x0
00000000005e8c64	csel	x21, x22, x21, eq
00000000005e8c68	csel	x25, x26, x25, eq
00000000005e8c6c	mov	x0, x20
00000000005e8c70	bl	__ZNSt3__110__list_impI24SNHydrideNumberingChoiceNS_9allocatorIS1_EEE5clearEv
00000000005e8c74	mov	x0, x20
00000000005e8c78	mov	x1, x20
00000000005e8c7c	mov	x2, x21
00000000005e8c80	bl	__ZNSt3__14listI24SNHydrideNumberingChoiceNS_9allocatorIS1_EEE6spliceENS_21__list_const_iteratorIS1_PvEERS4_
00000000005e8c84	ldr	x8, [x21, #0x18]
00000000005e8c88	str	x8, [x20, #0x18]
00000000005e8c8c	add	x0, x20, #0x20
00000000005e8c90	bl	__ZNSt3__16vectorIN31SNParentHydrideBridgedFusedRing11BFRS_BRIDGEENS_9allocatorIS2_EEE13__vdeallocateEv
00000000005e8c94	ldp	x8, x9, [x21, #0x20]
00000000005e8c98	stp	x8, x9, [x20, #0x20]
00000000005e8c9c	ldr	x8, [x21, #0x30]
00000000005e8ca0	str	x8, [x20, #0x30]
00000000005e8ca4	stp	xzr, xzr, [x21, #0x28]
00000000005e8ca8	str	xzr, [x21, #0x20]
00000000005e8cac	ldr	x8, [x21, #0x38]
00000000005e8cb0	ldr	w9, [x21, #0x40]
00000000005e8cb4	str	w9, [x20, #0x40]
00000000005e8cb8	str	x8, [x20, #0x38]
00000000005e8cbc	add	x0, x20, #0x48
00000000005e8cc0	add	x1, x21, #0x48
00000000005e8cc4	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_6vectorIiNS_9allocatorIiEEEEEENS_19__map_value_compareIiS6_NS_4lessIiEELb1EEENS3_IS6_EEE13__move_assignERSC_NS_17integral_constantIbLb1EEE
00000000005e8cc8	add	x0, x20, #0x60
00000000005e8ccc	add	x1, x21, #0x60
00000000005e8cd0	bl	__ZN5ccSetaSERKS_
00000000005e8cd4	add	x0, x20, #0xb8
00000000005e8cd8	add	x1, x21, #0xb8
00000000005e8cdc	bl	__ZN5ccSetaSERKS_
00000000005e8ce0	add	x0, x20, #0x110
00000000005e8ce4	add	x1, x21, #0x110
00000000005e8ce8	bl	__ZN5ccSetaSERKS_
00000000005e8cec	add	x0, x20, #0x168
00000000005e8cf0	add	x1, x21, #0x168
00000000005e8cf4	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_4pairIiiEEEENS_19__map_value_compareIiS4_NS_4lessIiEELb1EEENS_9allocatorIS4_EEE13__move_assignERSB_NS_17integral_constantIbLb1EEE
00000000005e8cf8	add	x0, x20, #0x180
00000000005e8cfc	bl	__ZNSt3__16vectorI8SNLocantNS_9allocatorIS1_EEE13__vdeallocateEv
00000000005e8d00	ldp	x8, x9, [x21, #0x180]
00000000005e8d04	stp	x8, x9, [x20, #0x180]
00000000005e8d08	ldr	x8, [x21, #0x190]
00000000005e8d0c	str	x8, [x20, #0x190]
00000000005e8d10	stp	xzr, xzr, [x21, #0x180]
00000000005e8d14	str	xzr, [x21, #0x190]
00000000005e8d18	mov	x20, x21
00000000005e8d1c	mov	x8, x25
00000000005e8d20	cmp	x25, x23
00000000005e8d24	b.le	0x5e8c30
00000000005e8d28	mov	x0, x21
00000000005e8d2c	ldp	x29, x30, [sp, #0x40]
00000000005e8d30	ldp	x20, x19, [sp, #0x30]
00000000005e8d34	ldp	x22, x21, [sp, #0x20]
00000000005e8d38	ldp	x24, x23, [sp, #0x10]
00000000005e8d3c	ldp	x26, x25, [sp], #0x50
00000000005e8d40	ret
```

### `SNParentHydrideBridgedFusedRing::FRS_AND_BRIDGES* std::__1::__partial_sort_impl[abi:ue170006]<std::__1::_ClassicAlgPolicy, std::__1::__less<void, void>&, SNParentHydrideBridgedFusedRing::FRS_AND_BRIDGES*, SNParentHydrideBridgedFusedRing::FRS_AND_BRIDGES*>(SNParentHydrideBridgedFusedRing::FRS_AND_BRIDGES*, SNParentHydrideBridgedFusedRing::FRS_AND_BRIDGES*, SNParentHydrideBridgedFusedRing::FRS_AND_BRIDGES*, std::__1::__less<void, void>&)`

- **符号原名**：`__ZNSt3__119__partial_sort_implB8ue170006INS_17_ClassicAlgPolicyERNS_6__lessIvvEEPN31SNParentHydrideBridgedFusedRing15FRS_AND_BRIDGESES7_EET1_S8_S8_T2_OT0_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：82 行

```asm
00000000005e81b4	stp	x26, x25, [sp, #-0x50]!
00000000005e81b8	stp	x24, x23, [sp, #0x10]
00000000005e81bc	stp	x22, x21, [sp, #0x20]
00000000005e81c0	stp	x20, x19, [sp, #0x30]
00000000005e81c4	stp	x29, x30, [sp, #0x40]
00000000005e81c8	add	x29, sp, #0x40
00000000005e81cc	mov	x22, x2
00000000005e81d0	cmp	x0, x1
00000000005e81d4	b.eq	0x5e82e0
00000000005e81d8	mov	x19, x3
00000000005e81dc	mov	x20, x1
00000000005e81e0	mov	x21, x0
00000000005e81e4	mov	x8, #0xa0a1
00000000005e81e8	movk	x8, #0xa0a0, lsl #16
00000000005e81ec	movk	x8, #0xa0a0, lsl #32
00000000005e81f0	movk	x8, #0xa0a0, lsl #48
00000000005e81f4	sub	x25, x1, x0
00000000005e81f8	smulh	x8, x25, x8
00000000005e81fc	add	x8, x8, x25
00000000005e8200	asr	x9, x8, #8
00000000005e8204	add	x23, x9, x8, lsr #63
00000000005e8208	cmp	x25, #0x199
00000000005e820c	b.lt	0x5e8244
00000000005e8210	sub	x8, x23, #0x2
00000000005e8214	lsr	x8, x8, #1
00000000005e8218	add	x26, x8, #0x1
00000000005e821c	mov	w9, #0x198
00000000005e8220	madd	x24, x8, x9, x21
00000000005e8224	mov	x0, x21
00000000005e8228	mov	x1, x19
00000000005e822c	mov	x2, x23
00000000005e8230	mov	x3, x24
00000000005e8234	bl	__ZNSt3__111__sift_downB8ue170006INS_17_ClassicAlgPolicyERNS_6__lessIvvEEPN31SNParentHydrideBridgedFusedRing15FRS_AND_BRIDGESEEEvT1_OT0_NS_15iterator_traitsIS8_E15difference_typeES8_
00000000005e8238	sub	x24, x24, #0x198
00000000005e823c	sub	x26, x26, #0x1
00000000005e8240	cbnz	x26, 0x5e8224
00000000005e8244	mov	x24, x20
00000000005e8248	cmp	x20, x22
00000000005e824c	b.eq	0x5e8294
00000000005e8250	mov	x24, x20
00000000005e8254	mov	x0, x24
00000000005e8258	mov	x1, x21
00000000005e825c	bl	__ZN31SNParentHydrideBridgedFusedRing17CompareAllBridgesERKNS_15FRS_AND_BRIDGESES2_
00000000005e8260	cbnz	w0, 0x5e8284
00000000005e8264	mov	x0, x24
00000000005e8268	mov	x1, x21
00000000005e826c	bl	__ZNSt3__14swapB8ue170006IN31SNParentHydrideBridgedFusedRing15FRS_AND_BRIDGESEEENS_9enable_ifIXaasr21is_move_constructibleIT_EE5valuesr18is_move_assignableIS4_EE5valueEvE4typeERS4_S7_
00000000005e8270	mov	x0, x21
00000000005e8274	mov	x1, x19
00000000005e8278	mov	x2, x23
00000000005e827c	mov	x3, x21
00000000005e8280	bl	__ZNSt3__111__sift_downB8ue170006INS_17_ClassicAlgPolicyERNS_6__lessIvvEEPN31SNParentHydrideBridgedFusedRing15FRS_AND_BRIDGESEEEvT1_OT0_NS_15iterator_traitsIS8_E15difference_typeES8_
00000000005e8284	add	x24, x24, #0x198
00000000005e8288	cmp	x24, x22
00000000005e828c	b.ne	0x5e8254
00000000005e8290	mov	x24, x22
00000000005e8294	cmp	x25, #0x199
00000000005e8298	b.lt	0x5e82dc
00000000005e829c	mov	x8, #0xa0a1
00000000005e82a0	movk	x8, #0xa0a0, lsl #16
00000000005e82a4	movk	x8, #0xa0a0, lsl #32
00000000005e82a8	movk	x8, #0xa0a0, lsl #48
00000000005e82ac	umulh	x8, x25, x8
00000000005e82b0	lsr	x22, x8, #8
00000000005e82b4	mov	x0, x21
00000000005e82b8	mov	x1, x20
00000000005e82bc	mov	x2, x19
00000000005e82c0	mov	x3, x22
00000000005e82c4	bl	__ZNSt3__110__pop_heapB8ue170006INS_17_ClassicAlgPolicyENS_6__lessIvvEEPN31SNParentHydrideBridgedFusedRing15FRS_AND_BRIDGESEEEvT1_S7_RT0_NS_15iterator_traitsIS7_E15difference_typeE
00000000005e82c8	sub	x20, x20, #0x198
00000000005e82cc	sub	x8, x22, #0x1
00000000005e82d0	cmp	x22, #0x2
00000000005e82d4	mov	x22, x8
00000000005e82d8	b.hi	0x5e82b4
00000000005e82dc	mov	x22, x24
00000000005e82e0	mov	x0, x22
00000000005e82e4	ldp	x29, x30, [sp, #0x40]
00000000005e82e8	ldp	x20, x19, [sp, #0x30]
00000000005e82ec	ldp	x22, x21, [sp, #0x20]
00000000005e82f0	ldp	x24, x23, [sp, #0x10]
00000000005e82f4	ldp	x26, x25, [sp], #0x50
00000000005e82f8	ret
```

### `SNParentHydrideBridgedFusedRing::BFRS_BRIDGE* std::__1::__partial_sort_impl[abi:ue170006]<std::__1::_ClassicAlgPolicy, SNParentHydrideBridgedFusedRing::COMPOSITE_MEMBERS_CHAIN&, SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*, SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*>(SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*, SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*, SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*, SNParentHydrideBridgedFusedRing::COMPOSITE_MEMBERS_CHAIN&)`

- **符号原名**：`__ZNSt3__119__partial_sort_implB8ue170006INS_17_ClassicAlgPolicyERN31SNParentHydrideBridgedFusedRing23COMPOSITE_MEMBERS_CHAINEPNS2_11BFRS_BRIDGEES6_EET1_S7_S7_T2_OT0_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：74 行

```asm
00000000005e9c60	sub	sp, sp, #0x60
00000000005e9c64	stp	x26, x25, [sp, #0x10]
00000000005e9c68	stp	x24, x23, [sp, #0x20]
00000000005e9c6c	stp	x22, x21, [sp, #0x30]
00000000005e9c70	stp	x20, x19, [sp, #0x40]
00000000005e9c74	stp	x29, x30, [sp, #0x50]
00000000005e9c78	add	x29, sp, #0x50
00000000005e9c7c	mov	x20, x2
00000000005e9c80	str	x0, [sp, #0x8]
00000000005e9c84	cmp	x0, x1
00000000005e9c88	b.eq	0x5e9d68
00000000005e9c8c	mov	x19, x3
00000000005e9c90	mov	x21, x1
00000000005e9c94	mov	x23, x0
00000000005e9c98	mov	x8, #0xa8e9
00000000005e9c9c	movk	x8, #0x17c0, lsl #16
00000000005e9ca0	movk	x8, #0x3f57, lsl #32
00000000005e9ca4	movk	x8, #0xa8e8, lsl #48
00000000005e9ca8	sub	x9, x1, x0
00000000005e9cac	smulh	x8, x9, x8
00000000005e9cb0	add	x8, x8, x9
00000000005e9cb4	asr	x10, x8, #9
00000000005e9cb8	add	x22, x10, x8, lsr #63
00000000005e9cbc	cmp	x9, #0x309
00000000005e9cc0	b.lt	0x5e9cf8
00000000005e9cc4	sub	x8, x22, #0x2
00000000005e9cc8	lsr	x8, x8, #1
00000000005e9ccc	add	x25, x8, #0x1
00000000005e9cd0	mov	w9, #0x308
00000000005e9cd4	madd	x24, x8, x9, x23
00000000005e9cd8	mov	x0, x23
00000000005e9cdc	mov	x1, x19
00000000005e9ce0	mov	x2, x22
00000000005e9ce4	mov	x3, x24
00000000005e9ce8	bl	__ZNSt3__111__sift_downB8ue170006INS_17_ClassicAlgPolicyERN31SNParentHydrideBridgedFusedRing23COMPOSITE_MEMBERS_CHAINEPNS2_11BFRS_BRIDGEEEEvT1_OT0_NS_15iterator_traitsIS7_E15difference_typeES7_
00000000005e9cec	sub	x24, x24, #0x308
00000000005e9cf0	sub	x25, x25, #0x1
00000000005e9cf4	cbnz	x25, 0x5e9cd8
00000000005e9cf8	str	x21, [sp]
00000000005e9cfc	cmp	x21, x20
00000000005e9d00	b.eq	0x5e9d54
00000000005e9d04	mov	x8, x21
00000000005e9d08	ldr	x9, [sp, #0x8]
00000000005e9d0c	ldr	w10, [x8, #0x158]
00000000005e9d10	ldr	w9, [x9, #0x158]
00000000005e9d14	cmp	w10, w9
00000000005e9d18	b.ge	0x5e9d40
00000000005e9d1c	mov	x0, sp
00000000005e9d20	add	x1, sp, #0x8
00000000005e9d24	bl	__ZNSt3__18_IterOpsINS_17_ClassicAlgPolicyEE9iter_swapB8ue170006IRPN31SNParentHydrideBridgedFusedRing11BFRS_BRIDGEES7_EEvOT_OT0_
00000000005e9d28	ldr	x0, [sp, #0x8]
00000000005e9d2c	mov	x1, x19
00000000005e9d30	mov	x2, x22
00000000005e9d34	mov	x3, x0
00000000005e9d38	bl	__ZNSt3__111__sift_downB8ue170006INS_17_ClassicAlgPolicyERN31SNParentHydrideBridgedFusedRing23COMPOSITE_MEMBERS_CHAINEPNS2_11BFRS_BRIDGEEEEvT1_OT0_NS_15iterator_traitsIS7_E15difference_typeES7_
00000000005e9d3c	ldr	x8, [sp]
00000000005e9d40	add	x8, x8, #0x308
00000000005e9d44	str	x8, [sp]
00000000005e9d48	cmp	x8, x20
00000000005e9d4c	b.ne	0x5e9d08
00000000005e9d50	ldr	x23, [sp, #0x8]
00000000005e9d54	mov	x0, x23
00000000005e9d58	mov	x1, x21
00000000005e9d5c	mov	x2, x19
00000000005e9d60	bl	__ZNSt3__111__sort_heapB8ue170006INS_17_ClassicAlgPolicyERN31SNParentHydrideBridgedFusedRing23COMPOSITE_MEMBERS_CHAINEPNS2_11BFRS_BRIDGEEEEvT1_S7_OT0_
00000000005e9d64	ldr	x20, [sp]
00000000005e9d68	mov	x0, x20
00000000005e9d6c	ldp	x29, x30, [sp, #0x50]
00000000005e9d70	ldp	x20, x19, [sp, #0x40]
00000000005e9d74	ldp	x22, x21, [sp, #0x30]
00000000005e9d78	ldp	x24, x23, [sp, #0x20]
00000000005e9d7c	ldp	x26, x25, [sp, #0x10]
00000000005e9d80	add	sp, sp, #0x60
00000000005e9d84	ret
```

### `SNParentHydrideBridgedFusedRing::CompareAttLocants3(SNParentHydrideBridgedFusedRing::BFRS_BRIDGE const&, SNParentHydrideBridgedFusedRing::BFRS_BRIDGE const&)`

- **符号原名**：`__ZN31SNParentHydrideBridgedFusedRing18CompareAttLocants3ERKNS_11BFRS_BRIDGEES2_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：73 行

```asm
00000000005c7e24	sub	sp, sp, #0x40
00000000005c7e28	stp	x22, x21, [sp, #0x10]
00000000005c7e2c	stp	x20, x19, [sp, #0x20]
00000000005c7e30	stp	x29, x30, [sp, #0x30]
00000000005c7e34	add	x29, sp, #0x30
00000000005c7e38	mov	x20, x1
00000000005c7e3c	mov	x19, x0
00000000005c7e40	bl	__ZNK31SNParentHydrideBridgedFusedRing11BFRS_BRIDGE7GetNameEv
00000000005c7e44	mov	x0, x20
00000000005c7e48	bl	__ZNK31SNParentHydrideBridgedFusedRing11BFRS_BRIDGE7GetNameEv
00000000005c7e4c	ldrb	w8, [x20, #0x17]
00000000005c7e50	sxtb	w9, w8
00000000005c7e54	ldp	x10, x11, [x20]
00000000005c7e58	ldrb	w12, [x19, #0x17]
00000000005c7e5c	sxtb	w13, w12
00000000005c7e60	ldp	x15, x14, [x19]
00000000005c7e64	cmp	w13, #0x0
00000000005c7e68	csel	x21, x14, x12, lt
00000000005c7e6c	csel	x0, x15, x19, lt
00000000005c7e70	cmp	w9, #0x0
00000000005c7e74	csel	x22, x11, x8, lt
00000000005c7e78	csel	x1, x10, x20, lt
00000000005c7e7c	cmp	x22, x21
00000000005c7e80	csel	x2, x22, x21, lo
00000000005c7e84	bl	0x88967c ; symbol stub for: _memcmp
00000000005c7e88	cmp	x21, x22
00000000005c7e8c	cset	w8, lo
00000000005c7e90	cmp	w0, #0x0
00000000005c7e94	cset	w9, lt
00000000005c7e98	csel	w8, w8, w9, eq
00000000005c7e9c	tbnz	w8, #0x0, 0x5c7f18
00000000005c7ea0	mov	x0, x19
00000000005c7ea4	bl	__ZNK31SNParentHydrideBridgedFusedRing11BFRS_BRIDGE7GetNameEv
00000000005c7ea8	mov	x0, x20
00000000005c7eac	bl	__ZNK31SNParentHydrideBridgedFusedRing11BFRS_BRIDGE7GetNameEv
00000000005c7eb0	ldrb	w8, [x19, #0x17]
00000000005c7eb4	sxtb	w9, w8
00000000005c7eb8	ldp	x10, x11, [x19]
00000000005c7ebc	ldrb	w12, [x20, #0x17]
00000000005c7ec0	sxtb	w13, w12
00000000005c7ec4	ldp	x15, x14, [x20]
00000000005c7ec8	cmp	w13, #0x0
00000000005c7ecc	csel	x21, x14, x12, lt
00000000005c7ed0	csel	x0, x15, x20, lt
00000000005c7ed4	cmp	w9, #0x0
00000000005c7ed8	csel	x22, x11, x8, lt
00000000005c7edc	csel	x1, x10, x19, lt
00000000005c7ee0	cmp	x22, x21
00000000005c7ee4	csel	x2, x22, x21, lo
00000000005c7ee8	bl	0x88967c ; symbol stub for: _memcmp
00000000005c7eec	cmp	x21, x22
00000000005c7ef0	cset	w8, lo
00000000005c7ef4	cmp	w0, #0x0
00000000005c7ef8	cset	w9, lt
00000000005c7efc	csel	w8, w8, w9, eq
00000000005c7f00	tbnz	w8, #0x0, 0x5c7f30
00000000005c7f04	ldp	x0, x1, [x19, #0x128]
00000000005c7f08	ldp	x2, x3, [x20, #0x128]
00000000005c7f0c	mov	x4, sp
00000000005c7f10	bl	__ZNSt3__125__lexicographical_compareB8ue170006IRNS_6__lessIvvEENS_11__wrap_iterIPK8SNLocantEES8_EEbT0_S9_T1_SA_T_
00000000005c7f14	tbz	w0, #0x0, 0x5c7f20
00000000005c7f18	mov	w0, #0x0
00000000005c7f1c	b	0x5c7f34
00000000005c7f20	ldp	x0, x1, [x20, #0x128]
00000000005c7f24	ldp	x2, x3, [x19, #0x128]
00000000005c7f28	add	x4, sp, #0x8
00000000005c7f2c	bl	__ZNSt3__125__lexicographical_compareB8ue170006IRNS_6__lessIvvEENS_11__wrap_iterIPK8SNLocantEES8_EEbT0_S9_T1_SA_T_
00000000005c7f30	mov	w0, #0x1
00000000005c7f34	ldp	x29, x30, [sp, #0x30]
00000000005c7f38	ldp	x20, x19, [sp, #0x20]
00000000005c7f3c	ldp	x22, x21, [sp, #0x10]
00000000005c7f40	add	sp, sp, #0x40
00000000005c7f44	ret
```

### `SNParentHydrideBridgedFusedRing::BFRS_BRIDGE* std::__1::__partial_sort_impl[abi:ue170006]<std::__1::_ClassicAlgPolicy, SNParentHydrideBridgedFusedRing::GREATER_ATT_LOCANTS&, SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*, SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*>(SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*, SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*, SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*, SNParentHydrideBridgedFusedRing::GREATER_ATT_LOCANTS&)`

- **符号原名**：`__ZNSt3__119__partial_sort_implB8ue170006INS_17_ClassicAlgPolicyERN31SNParentHydrideBridgedFusedRing19GREATER_ATT_LOCANTSEPNS2_11BFRS_BRIDGEES6_EET1_S7_S7_T2_OT0_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：72 行

```asm
00000000005dad24	sub	sp, sp, #0x60
00000000005dad28	stp	x26, x25, [sp, #0x10]
00000000005dad2c	stp	x24, x23, [sp, #0x20]
00000000005dad30	stp	x22, x21, [sp, #0x30]
00000000005dad34	stp	x20, x19, [sp, #0x40]
00000000005dad38	stp	x29, x30, [sp, #0x50]
00000000005dad3c	add	x29, sp, #0x50
00000000005dad40	mov	x20, x2
00000000005dad44	str	x0, [sp, #0x8]
00000000005dad48	cmp	x0, x1
00000000005dad4c	b.eq	0x5dae24
00000000005dad50	mov	x19, x3
00000000005dad54	mov	x21, x1
00000000005dad58	mov	x23, x0
00000000005dad5c	mov	x8, #0xa8e9
00000000005dad60	movk	x8, #0x17c0, lsl #16
00000000005dad64	movk	x8, #0x3f57, lsl #32
00000000005dad68	movk	x8, #0xa8e8, lsl #48
00000000005dad6c	sub	x9, x1, x0
00000000005dad70	smulh	x8, x9, x8
00000000005dad74	add	x8, x8, x9
00000000005dad78	asr	x10, x8, #9
00000000005dad7c	add	x22, x10, x8, lsr #63
00000000005dad80	cmp	x9, #0x309
00000000005dad84	b.lt	0x5dadbc
00000000005dad88	sub	x8, x22, #0x2
00000000005dad8c	lsr	x8, x8, #1
00000000005dad90	add	x25, x8, #0x1
00000000005dad94	mov	w9, #0x308
00000000005dad98	madd	x24, x8, x9, x23
00000000005dad9c	mov	x0, x23
00000000005dada0	mov	x1, x19
00000000005dada4	mov	x2, x22
00000000005dada8	mov	x3, x24
00000000005dadac	bl	__ZNSt3__111__sift_downB8ue170006INS_17_ClassicAlgPolicyERN31SNParentHydrideBridgedFusedRing19GREATER_ATT_LOCANTSEPNS2_11BFRS_BRIDGEEEEvT1_OT0_NS_15iterator_traitsIS7_E15difference_typeES7_
00000000005dadb0	sub	x24, x24, #0x308
00000000005dadb4	sub	x25, x25, #0x1
00000000005dadb8	cbnz	x25, 0x5dad9c
00000000005dadbc	str	x21, [sp]
00000000005dadc0	cmp	x21, x20
00000000005dadc4	b.eq	0x5dae10
00000000005dadc8	mov	x0, x21
00000000005dadcc	ldr	x1, [sp, #0x8]
00000000005dadd0	bl	__ZN31SNParentHydrideBridgedFusedRing18CompareAttLocants2ERKNS_11BFRS_BRIDGEES2_
00000000005dadd4	cbnz	w0, 0x5dadf8
00000000005dadd8	mov	x0, sp
00000000005daddc	add	x1, sp, #0x8
00000000005dade0	bl	__ZNSt3__18_IterOpsINS_17_ClassicAlgPolicyEE9iter_swapB8ue170006IRPN31SNParentHydrideBridgedFusedRing11BFRS_BRIDGEES7_EEvOT_OT0_
00000000005dade4	ldr	x0, [sp, #0x8]
00000000005dade8	mov	x1, x19
00000000005dadec	mov	x2, x22
00000000005dadf0	mov	x3, x0
00000000005dadf4	bl	__ZNSt3__111__sift_downB8ue170006INS_17_ClassicAlgPolicyERN31SNParentHydrideBridgedFusedRing19GREATER_ATT_LOCANTSEPNS2_11BFRS_BRIDGEEEEvT1_OT0_NS_15iterator_traitsIS7_E15difference_typeES7_
00000000005dadf8	ldr	x8, [sp]
00000000005dadfc	add	x0, x8, #0x308
00000000005dae00	str	x0, [sp]
00000000005dae04	cmp	x0, x20
00000000005dae08	b.ne	0x5dadcc
00000000005dae0c	ldr	x23, [sp, #0x8]
00000000005dae10	mov	x0, x23
00000000005dae14	mov	x1, x21
00000000005dae18	mov	x2, x19
00000000005dae1c	bl	__ZNSt3__111__sort_heapB8ue170006INS_17_ClassicAlgPolicyERN31SNParentHydrideBridgedFusedRing19GREATER_ATT_LOCANTSEPNS2_11BFRS_BRIDGEEEEvT1_S7_OT0_
00000000005dae20	ldr	x20, [sp]
00000000005dae24	mov	x0, x20
00000000005dae28	ldp	x29, x30, [sp, #0x50]
00000000005dae2c	ldp	x20, x19, [sp, #0x40]
00000000005dae30	ldp	x22, x21, [sp, #0x30]
00000000005dae34	ldp	x24, x23, [sp, #0x20]
00000000005dae38	ldp	x26, x25, [sp, #0x10]
00000000005dae3c	add	sp, sp, #0x60
00000000005dae40	ret
```

### `SNParentHydrideBridgedFusedRing::BFRS_BRIDGE* std::__1::__partial_sort_impl[abi:ue170006]<std::__1::_ClassicAlgPolicy, SNParentHydrideBridgedFusedRing::BEST_ATT_LOCANTS3&, SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*, SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*>(SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*, SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*, SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*, SNParentHydrideBridgedFusedRing::BEST_ATT_LOCANTS3&)`

- **符号原名**：`__ZNSt3__119__partial_sort_implB8ue170006INS_17_ClassicAlgPolicyERN31SNParentHydrideBridgedFusedRing17BEST_ATT_LOCANTS3EPNS2_11BFRS_BRIDGEES6_EET1_S7_S7_T2_OT0_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：72 行

```asm
00000000005e2ac0	sub	sp, sp, #0x60
00000000005e2ac4	stp	x26, x25, [sp, #0x10]
00000000005e2ac8	stp	x24, x23, [sp, #0x20]
00000000005e2acc	stp	x22, x21, [sp, #0x30]
00000000005e2ad0	stp	x20, x19, [sp, #0x40]
00000000005e2ad4	stp	x29, x30, [sp, #0x50]
00000000005e2ad8	add	x29, sp, #0x50
00000000005e2adc	mov	x20, x2
00000000005e2ae0	str	x0, [sp, #0x8]
00000000005e2ae4	cmp	x0, x1
00000000005e2ae8	b.eq	0x5e2bc0
00000000005e2aec	mov	x19, x3
00000000005e2af0	mov	x21, x1
00000000005e2af4	mov	x23, x0
00000000005e2af8	mov	x8, #0xa8e9
00000000005e2afc	movk	x8, #0x17c0, lsl #16
00000000005e2b00	movk	x8, #0x3f57, lsl #32
00000000005e2b04	movk	x8, #0xa8e8, lsl #48
00000000005e2b08	sub	x9, x1, x0
00000000005e2b0c	smulh	x8, x9, x8
00000000005e2b10	add	x8, x8, x9
00000000005e2b14	asr	x10, x8, #9
00000000005e2b18	add	x22, x10, x8, lsr #63
00000000005e2b1c	cmp	x9, #0x309
00000000005e2b20	b.lt	0x5e2b58
00000000005e2b24	sub	x8, x22, #0x2
00000000005e2b28	lsr	x8, x8, #1
00000000005e2b2c	add	x25, x8, #0x1
00000000005e2b30	mov	w9, #0x308
00000000005e2b34	madd	x24, x8, x9, x23
00000000005e2b38	mov	x0, x23
00000000005e2b3c	mov	x1, x19
00000000005e2b40	mov	x2, x22
00000000005e2b44	mov	x3, x24
00000000005e2b48	bl	__ZNSt3__111__sift_downB8ue170006INS_17_ClassicAlgPolicyERN31SNParentHydrideBridgedFusedRing17BEST_ATT_LOCANTS3EPNS2_11BFRS_BRIDGEEEEvT1_OT0_NS_15iterator_traitsIS7_E15difference_typeES7_
00000000005e2b4c	sub	x24, x24, #0x308
00000000005e2b50	sub	x25, x25, #0x1
00000000005e2b54	cbnz	x25, 0x5e2b38
00000000005e2b58	str	x21, [sp]
00000000005e2b5c	cmp	x21, x20
00000000005e2b60	b.eq	0x5e2bac
00000000005e2b64	mov	x0, x21
00000000005e2b68	ldr	x1, [sp, #0x8]
00000000005e2b6c	bl	__ZN31SNParentHydrideBridgedFusedRing18CompareAttLocants3ERKNS_11BFRS_BRIDGEES2_
00000000005e2b70	cbnz	w0, 0x5e2b94
00000000005e2b74	mov	x0, sp
00000000005e2b78	add	x1, sp, #0x8
00000000005e2b7c	bl	__ZNSt3__18_IterOpsINS_17_ClassicAlgPolicyEE9iter_swapB8ue170006IRPN31SNParentHydrideBridgedFusedRing11BFRS_BRIDGEES7_EEvOT_OT0_
00000000005e2b80	ldr	x0, [sp, #0x8]
00000000005e2b84	mov	x1, x19
00000000005e2b88	mov	x2, x22
00000000005e2b8c	mov	x3, x0
00000000005e2b90	bl	__ZNSt3__111__sift_downB8ue170006INS_17_ClassicAlgPolicyERN31SNParentHydrideBridgedFusedRing17BEST_ATT_LOCANTS3EPNS2_11BFRS_BRIDGEEEEvT1_OT0_NS_15iterator_traitsIS7_E15difference_typeES7_
00000000005e2b94	ldr	x8, [sp]
00000000005e2b98	add	x0, x8, #0x308
00000000005e2b9c	str	x0, [sp]
00000000005e2ba0	cmp	x0, x20
00000000005e2ba4	b.ne	0x5e2b68
00000000005e2ba8	ldr	x23, [sp, #0x8]
00000000005e2bac	mov	x0, x23
00000000005e2bb0	mov	x1, x21
00000000005e2bb4	mov	x2, x19
00000000005e2bb8	bl	__ZNSt3__111__sort_heapB8ue170006INS_17_ClassicAlgPolicyERN31SNParentHydrideBridgedFusedRing17BEST_ATT_LOCANTS3EPNS2_11BFRS_BRIDGEEEEvT1_S7_OT0_
00000000005e2bbc	ldr	x20, [sp]
00000000005e2bc0	mov	x0, x20
00000000005e2bc4	ldp	x29, x30, [sp, #0x50]
00000000005e2bc8	ldp	x20, x19, [sp, #0x40]
00000000005e2bcc	ldp	x22, x21, [sp, #0x30]
00000000005e2bd0	ldp	x24, x23, [sp, #0x20]
00000000005e2bd4	ldp	x26, x25, [sp, #0x10]
00000000005e2bd8	add	sp, sp, #0x60
00000000005e2bdc	ret
```

### `SNParentHydrideBridgedFusedRing::BFRS_BRIDGE* std::__1::__partial_sort_impl[abi:ue170006]<std::__1::_ClassicAlgPolicy, SNParentHydrideBridgedFusedRing::BEST_DEPENDENT&, SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*, SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*>(SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*, SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*, SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*, SNParentHydrideBridgedFusedRing::BEST_DEPENDENT&)`

- **符号原名**：`__ZNSt3__119__partial_sort_implB8ue170006INS_17_ClassicAlgPolicyERN31SNParentHydrideBridgedFusedRing14BEST_DEPENDENTEPNS2_11BFRS_BRIDGEES6_EET1_S7_S7_T2_OT0_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：72 行

```asm
00000000005e6004	sub	sp, sp, #0x60
00000000005e6008	stp	x26, x25, [sp, #0x10]
00000000005e600c	stp	x24, x23, [sp, #0x20]
00000000005e6010	stp	x22, x21, [sp, #0x30]
00000000005e6014	stp	x20, x19, [sp, #0x40]
00000000005e6018	stp	x29, x30, [sp, #0x50]
00000000005e601c	add	x29, sp, #0x50
00000000005e6020	mov	x20, x2
00000000005e6024	str	x0, [sp, #0x8]
00000000005e6028	cmp	x0, x1
00000000005e602c	b.eq	0x5e6104
00000000005e6030	mov	x19, x3
00000000005e6034	mov	x21, x1
00000000005e6038	mov	x23, x0
00000000005e603c	mov	x8, #0xa8e9
00000000005e6040	movk	x8, #0x17c0, lsl #16
00000000005e6044	movk	x8, #0x3f57, lsl #32
00000000005e6048	movk	x8, #0xa8e8, lsl #48
00000000005e604c	sub	x9, x1, x0
00000000005e6050	smulh	x8, x9, x8
00000000005e6054	add	x8, x8, x9
00000000005e6058	asr	x10, x8, #9
00000000005e605c	add	x22, x10, x8, lsr #63
00000000005e6060	cmp	x9, #0x309
00000000005e6064	b.lt	0x5e609c
00000000005e6068	sub	x8, x22, #0x2
00000000005e606c	lsr	x8, x8, #1
00000000005e6070	add	x25, x8, #0x1
00000000005e6074	mov	w9, #0x308
00000000005e6078	madd	x24, x8, x9, x23
00000000005e607c	mov	x0, x23
00000000005e6080	mov	x1, x19
00000000005e6084	mov	x2, x22
00000000005e6088	mov	x3, x24
00000000005e608c	bl	__ZNSt3__111__sift_downB8ue170006INS_17_ClassicAlgPolicyERN31SNParentHydrideBridgedFusedRing14BEST_DEPENDENTEPNS2_11BFRS_BRIDGEEEEvT1_OT0_NS_15iterator_traitsIS7_E15difference_typeES7_
00000000005e6090	sub	x24, x24, #0x308
00000000005e6094	sub	x25, x25, #0x1
00000000005e6098	cbnz	x25, 0x5e607c
00000000005e609c	str	x21, [sp]
00000000005e60a0	cmp	x21, x20
00000000005e60a4	b.eq	0x5e60f0
00000000005e60a8	mov	x0, x21
00000000005e60ac	ldr	x1, [sp, #0x8]
00000000005e60b0	bl	__ZN31SNParentHydrideBridgedFusedRing20Compare2BridgeCombisERKNS_11BFRS_BRIDGEES2_
00000000005e60b4	cbnz	w0, 0x5e60d8
00000000005e60b8	mov	x0, sp
00000000005e60bc	add	x1, sp, #0x8
00000000005e60c0	bl	__ZNSt3__18_IterOpsINS_17_ClassicAlgPolicyEE9iter_swapB8ue170006IRPN31SNParentHydrideBridgedFusedRing11BFRS_BRIDGEES7_EEvOT_OT0_
00000000005e60c4	ldr	x0, [sp, #0x8]
00000000005e60c8	mov	x1, x19
00000000005e60cc	mov	x2, x22
00000000005e60d0	mov	x3, x0
00000000005e60d4	bl	__ZNSt3__111__sift_downB8ue170006INS_17_ClassicAlgPolicyERN31SNParentHydrideBridgedFusedRing14BEST_DEPENDENTEPNS2_11BFRS_BRIDGEEEEvT1_OT0_NS_15iterator_traitsIS7_E15difference_typeES7_
00000000005e60d8	ldr	x8, [sp]
00000000005e60dc	add	x0, x8, #0x308
00000000005e60e0	str	x0, [sp]
00000000005e60e4	cmp	x0, x20
00000000005e60e8	b.ne	0x5e60ac
00000000005e60ec	ldr	x23, [sp, #0x8]
00000000005e60f0	mov	x0, x23
00000000005e60f4	mov	x1, x21
00000000005e60f8	mov	x2, x19
00000000005e60fc	bl	__ZNSt3__111__sort_heapB8ue170006INS_17_ClassicAlgPolicyERN31SNParentHydrideBridgedFusedRing14BEST_DEPENDENTEPNS2_11BFRS_BRIDGEEEEvT1_S7_OT0_
00000000005e6100	ldr	x20, [sp]
00000000005e6104	mov	x0, x20
00000000005e6108	ldp	x29, x30, [sp, #0x50]
00000000005e610c	ldp	x20, x19, [sp, #0x40]
00000000005e6110	ldp	x22, x21, [sp, #0x30]
00000000005e6114	ldp	x24, x23, [sp, #0x20]
00000000005e6118	ldp	x26, x25, [sp, #0x10]
00000000005e611c	add	sp, sp, #0x60
00000000005e6120	ret
```

