# 类反汇编规范：`SNNamedObject`

- **所属子系统**：`05_core_chemistry_algorithms`
- **二进制来源**：`CoreChemistry`
- **方法总数**：134

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `SNNamedObject::GetMolecule() const` | 2 | Trivial/Inline |
| `SNNamedObject::GetBaseType() const` | 10 | Medium |
| `SNNamedObject::SetStereoMarkers(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 2 | Trivial/Inline |
| `SNNamedObject::ClearStereoMarkers()` | 29 | Medium |
| `SNNamedObject::UseAnalogInfix() const` | 2 | Trivial/Inline |
| `SNNamedObject::UseAnalogInfix(bool) const` | 2 | Trivial/Inline |
| `SNNamedObject::GetNumAtoms() const` | 15 | Medium |
| `SNNamedObject::GetNumBonds() const` | 15 | Medium |
| `SNNamedObject::GetAtoms() const` | 7 | Medium |
| `SNNamedObject::GetBonds() const` | 7 | Medium |
| `SNNamedObject::IsMemberAtom(int const&) const` | 11 | Medium |
| `SNNamedObject::IsMemberBond(int const&) const` | 11 | Medium |
| `SNNamedObject::GetParentBaseChain() const` | 5 | Medium |
| `SNNamedObject::IsInitialized() const` | 2 | Trivial/Inline |
| `SNNamedObject::IsCyclic() const` | 7 | Medium |
| `SNNamedObject::IsRadical() const` | 6 | Medium |
| `SNNamedObject::IsBenzene() const` | 7 | Medium |
| `SNNamedObject::HasHantzschWidmanName() const` | 2 | Trivial/Inline |
| `SNNamedObject::IsHeterochain() const` | 8 | Medium |
| `SNNamedObject::HasAnion() const` | 6 | Medium |
| `SNNamedObject::HasCation() const` | 6 | Medium |
| `SNNamedObject::GetPrincipalAtomCount() const` | 28 | Medium |
| `SNNamedObject::HasTrivialName() const` | 2 | Trivial/Inline |
| `SNNamedObject::HasSubstituents() const` | 5 | Medium |
| `SNNamedObject::EmbedStereochemistry() const` | 2 | Trivial/Inline |
| `SNNamedObject::GetIgnoredStereoAtoms() const` | 2 | Trivial/Inline |
| `SNNamedObject::GetIgnoredStereoBonds() const` | 2 | Trivial/Inline |
| `SNNamedObject::GetOutermostMolecule() const` | 2 | Trivial/Inline |
| `SNNamedObject::UseSkeletalReplacement(bool) const` | 2 | Trivial/Inline |
| `SNNamedObject::UseSkeletalReplacement() const` | 2 | Trivial/Inline |
| `SNNamedObject::SetNoNamePrefix(bool const&)` | 3 | Trivial/Inline |
| `SNNamedObject::SetNoAttSuffix(bool const&)` | 3 | Trivial/Inline |
| `SNNamedObject::SNNamedObject(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 352 | Complex |
| `SNNamedObject::SNNamedObject(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 1 | Trivial/Inline |
| `SNNamedObject::SNNamedObject(ccMolecule const&, ccMolecule const*, std::__1::map<int, ccCIPBondType, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, ccCIPBondType>>> const*)` | 399 | Complex |
| `SNNamedObject::SNNamedObject(ccMolecule const&, ccMolecule const*, std::__1::map<int, ccCIPBondType, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, ccCIPBondType>>> const*)` | 1 | Trivial/Inline |
| `SNNamedObject::~SNNamedObject()` | 142 | Complex |
| `SNNamedObject::Destroy(bool)` | 180 | Complex |
| `SNNamedObject::~SNNamedObject()` | 1 | Trivial/Inline |
| `SNNamedObject::~SNNamedObject()` | 5 | Medium |
| `SNNamedObject::GetOrigCIP() const` | 25 | Medium |
| `SNNamedObject::GetSymmetry() const` | 15 | Medium |
| `SNNamedObject::GetSymmetryIgnoringStereo() const` | 36 | Complex |
| `SNNamedObject::GetStructureNameWithEnhancedStereo(bool, ccSetArray const*, ccSetArray const*)` | 584 | Complex |
| `SNNamedObject::GetStructureName(bool, ccSetArray const*, ccSetArray const*, SNFixedLocants*)` | 4454 | Complex |
| `SNNamedObject::AnnotateMoleculeWithStandardLabels()` | 83 | Complex |
| `SNNamedObject::BuildSubTree(std::__1::map<SNNamedObject const*, std::__1::vector<SNNamedObject const*, std::__1::allocator<SNNamedObject const*>>, std::__1::less<SNNamedObject const*>, std::__1::allocator<std::__1::pair<SNNamedObject const* const, std::__1::vector<SNNamedObject const*, std::__1::allocator<SNNamedObject const*>>>>>&, std::__1::map<SNNamedObjectSubstituent const*, ccSet, std::__1::less<SNNamedObjectSubstituent const*>, std::__1::allocator<std::__1::pair<SNNamedObjectSubstituent const* const, ccSet>>>&, ccSet*) const` | 412 | Complex |
| `SNNamedObject::CheckIfMultiplicativeNameCorrect() const` | 543 | Complex |
| `SNNamedObject::FindMiddleOfMultiplicativeStructure(SNNamedObject const&, ccSet const&, std::__1::map<SNNamedObjectSubstituent const*, ccSet, std::__1::less<SNNamedObjectSubstituent const*>, std::__1::allocator<std::__1::pair<SNNamedObjectSubstituent const* const, ccSet>>>&) const` | 562 | Complex |
| `SNNamedObject::GetSaltName()` | 6416 | Complex |
| `SNNamedObject::GetBaseName(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 15459 | Complex |
| `SNNamedObject::GetNamePrefix()` | 2922 | Complex |
| `SNNamedObject::GetTopParent() const` | 13 | Medium |
| `SNNamedObject::GetForwardLocants()` | 27 | Medium |
| `SNNamedObject::GetReplacementPrefix() const` | 12 | Medium |
| `SNNamedObject::GetForwardMultipliers()` | 27 | Medium |
| `SNNamedObject::GetRingAssemblyLocants() const` | 12 | Medium |
| `SNNamedObject::GetRingAssemblyMultiplier() const` | 12 | Medium |
| `SNNamedObject::GetIndicatedHydrogenPrefix()` | 482 | Complex |
| `SNNamedObject::GetHeteroCycleBaseNameLocants() const` | 12 | Medium |
| `SNNamedObject::AllAtomsAccountedFor()` | 20 | Medium |
| `SNNamedObject::RecordStandardLabels() const` | 223 | Complex |
| `SNNamedObject::GetTopParentAtomNum(int) const` | 36 | Complex |
| `SNNamedObject::GetParentAtomLocant(int const&, bool) const` | 5 | Medium |
| `SNNamedObject::GetAtomLocant(int const&) const` | 67 | Complex |
| `SNNamedObject::GetTimeout() const` | 35 | Complex |
| `SNNamedObject::ClearIndicatedHydrogenPrefix()` | 10 | Medium |
| `SNNamedObject::GetIndicatedHydrogenSuffix()` | 332 | Complex |
| `SNNamedObject::GetAtomCount()` | 93 | Complex |
| `SNNamedObject::CountSubstituentAtoms()` | 92 | Complex |
| `SNNamedObject::CountSimpleHydrogens() const` | 116 | Complex |
| `SNNamedObject::CountPrincipalAtoms()` | 91 | Complex |
| `SNNamedObject::IsPrincipalAtom(int const&) const` | 40 | Complex |
| `SNNamedObject::IsSubstituentAtom(int const&) const` | 87 | Complex |
| `SNNamedObject::GetSubstituentCount(bool) const` | 69 | Complex |
| `SNNamedObject::GetStereoChemicalInfo(std::__1::map<int, ccCIPAtomType, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, ccCIPAtomType>>>&, std::__1::map<int, ccCIPBondType, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, ccCIPBondType>>>&, ccSet&, ccSet&) const` | 225 | Complex |
| `SNNamedObject::ArePeptidesFound() const` | 53 | Complex |
| `SNNamedObject::GetAminoAcidCount() const` | 53 | Complex |
| `SNNamedObject::MightPossiblyBeAminoAcidSubstituent() const` | 1194 | Complex |
| `SNNamedObject::Initialize()` | 3181 | Complex |
| `SNNamedObject::GetStereoMarkers()` | 5343 | Complex |
| `SNNamedObject::IsolateBaseGroup()` | 161 | Complex |
| `SNNamedObject::OptimizeLocants()` | 99 | Complex |
| `SNNamedObject::NameHeteroatoms(ccSet&, bool, bool, bool&, bool) const` | 1307 | Complex |
| `SNNamedObject::ForceRecalculationOfLocants()` | 1562 | Complex |
| `SNNamedObject::GetHantzschWidmanName(ccSet const&, bool&)` | 925 | Complex |
| `SNNamedObject::SetFixedLocants(SNFixedLocants&)` | 121 | Complex |
| `SNNamedObject::GetBaseMap(std::__1::map<int, std::__1::map<SNLocant, std::__1::vector<int, std::__1::allocator<int>>, std::__1::less<SNLocant>, std::__1::allocator<std::__1::pair<SNLocant const, std::__1::vector<int, std::__1::allocator<int>>>>>, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, std::__1::map<SNLocant, std::__1::vector<int, std::__1::allocator<int>>, std::__1::less<SNLocant>, std::__1::allocator<std::__1::pair<SNLocant const, std::__1::vector<int, std::__1::allocator<int>>>>>>>>&, std::__1::map<int, std::__1::map<SNLocant, std::__1::vector<int, std::__1::allocator<int>>, std::__1::less<SNLocant>, std::__1::allocator<std::__1::pair<SNLocant const, std::__1::vector<int, std::__1::allocator<int>>>>>, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, std::__1::map<SNLocant, std::__1::vector<int, std::__1::allocator<int>>, std::__1::less<SNLocant>, std::__1::allocator<std::__1::pair<SNLocant const, std::__1::vector<int, std::__1::allocator<int>>>>>>>>&, ccSet&)` | 1191 | Complex |
| `SNNamedObject::GetBondingSuffix()` | 1247 | Complex |
| `SNNamedObject::GetBondOrderSuffix(int const&, bool) const` | 46 | Complex |
| `SNNamedObject::GetBondNumberingString(ccSet const&) const` | 855 | Complex |
| `SNNamedObject::GetBaseNameIsotopeDescriptor()` | 1363 | Complex |
| `SNNamedObject::GetBondLocant(int const&) const` | 68 | Complex |
| `SNNamedObject::GetSubValencesCount() const` | 161 | Complex |
| `SNNamedObject::GetMaxPossibleFreeValencesCount() const` | 445 | Complex |
| `SNNamedObject::GetActualFreeValencesCount() const` | 16 | Medium |
| `SNNamedObject::HasFreeValences() const` | 9 | Medium |
| `SNNamedObject::GetAlphabetizationName()` | 998 | Complex |
| `SNNamedObject::NeedParens(SNNamedObjectSubstituent*, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, bool const&, bool const&, int const&, bool const&) const` | 1541 | Complex |
| `SNNamedObject::GetAtomStereo(int) const` | 99 | Complex |
| `SNNamedObject::GetBondStereo(int) const` | 125 | Complex |
| `SNNamedObject::NameOrderedSubstituentGroup(std::__1::vector<std::__1::map<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::vector<SNNamedObjectSubstituent*, std::__1::allocator<SNNamedObjectSubstituent*>>, std::__1::less<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>, std::__1::allocator<std::__1::pair<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const, std::__1::vector<SNNamedObjectSubstituent*, std::__1::allocator<SNNamedObjectSubstituent*>>>>>, std::__1::allocator<std::__1::map<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::vector<SNNamedObjectSubstituent*, std::__1::allocator<SNNamedObjectSubstituent*>>, std::__1::less<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>, std::__1::allocator<std::__1::pair<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const, std::__1::vector<SNNamedObjectSubstituent*, std::__1::allocator<SNNamedObjectSubstituent*>>>>>>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&, molecularBaseType)` | 3496 | Complex |
| `SNNamedObject::GetSubstituentNumberingString(std::__1::vector<SNNamedObjectSubstituent*, std::__1::allocator<SNNamedObjectSubstituent*>> const&, bool const&) const` | 807 | Complex |
| `SNNamedObject::GetStereoAtoms() const` | 30 | Medium |
| `SNNamedObject::GetStereoBonds() const` | 30 | Medium |
| `SNNamedObject::GetPotentialStereoAtoms() const` | 31 | Medium |
| `SNNamedObject::GetPotentialStereoBonds() const` | 31 | Medium |
| `SNNamedObject::AtomHasStereo(int const&) const` | 35 | Complex |
| `SNNamedObject::BondHasStereo(int const&) const` | 59 | Complex |
| `SNNamedObject::AtomHasPotentialStereo(int const&) const` | 11 | Medium |
| `SNNamedObject::BondHasPotentialStereo(int const&) const` | 11 | Medium |
| `SNNamedObject::GetNameMultiplicity(SNNamedObjectSubstituent*, int const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&) const` | 745 | Complex |
| `SNNamedObject::HasNonPrincipalSubstituents() const` | 75 | Complex |
| `SNNamedObject::PrepareRingFusionMolecule(ccMolecule const&, ccSet const&, bool, bool, std::__1::vector<int, std::__1::allocator<int>>*, std::__1::vector<int, std::__1::allocator<int>>*, std::__1::vector<int, std::__1::allocator<int>>*, std::__1::vector<int, std::__1::allocator<int>>*, ccSet const*)` | 219 | Complex |
| `SNNamedObject::GetMultiplicativeSubstituentBaseAtoms(std::__1::map<int, int, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, int>>>&) const` | 123 | Complex |
| `SNNamedObject::GetSubstituentIgnoredStereoAtomsAsParentAtomNumbers()` | 245 | Complex |
| `SNNamedObject::SetExternalStereoBonds(std::__1::map<int, ccCIPBondType, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, ccCIPBondType>>> const&)` | 18 | Medium |
| `SNNamedObject::GetSubstitutentDepth() const` | 2 | Trivial/Inline |
| `SNNamedObject::GetParentAtomNumber(int const&) const` | 2 | Trivial/Inline |
| `SNNamedObject::GetParent() const` | 1 | Trivial/Inline |
| `SNNamedObject::IsSubset() const` | 2 | Trivial/Inline |
| `SNNamedObject::GetBridgeProperties() const` | 2 | Trivial/Inline |
| `SNNamedObject::GetOrigAtomNumber(int const&) const` | 2 | Trivial/Inline |
| `SNNamedObject::GetOrigBondNumber(int const&) const` | 2 | Trivial/Inline |
| `SNNamedObject::GetBaseBondOrder(int) const` | 2 | Trivial/Inline |
| `SNNamedObject::GetTopLevelBaseGroup() const` | 1 | Trivial/Inline |
| `SNNamedObject::GetOrigMolecule() const` | 3 | Trivial/Inline |
| `SNNamedObject::GetParentAttachmentAtoms() const` | 10 | Medium |
| `SNNamedObject::GetParentSpiroAtoms() const` | 10 | Medium |
| `SNNamedObject::GetParentFusionAtoms() const` | 10 | Medium |
| `SNNamedObject::GetAttachmentAtoms() const` | 10 | Medium |
| `SNNamedObject::ResetBridgedFusedAtoms() const` | 22 | Medium |
| `SNNamedObject::RemoveSibling(SNParentHydride*) const` | 21 | Medium |
| `SNNamedObject::GetSimpleTrivialName() const` | 1077 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `SNNamedObject::GetBaseName(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN13SNNamedObject11GetBaseNameERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：15459 行

```asm
000000000019d7e8	stp	x28, x27, [sp, #-0x60]!
000000000019d7ec	stp	x26, x25, [sp, #0x10]
000000000019d7f0	stp	x24, x23, [sp, #0x20]
000000000019d7f4	stp	x22, x21, [sp, #0x30]
000000000019d7f8	stp	x20, x19, [sp, #0x40]
000000000019d7fc	stp	x29, x30, [sp, #0x50]
000000000019d800	add	x29, sp, #0x50
000000000019d804	sub	sp, sp, #0x810
000000000019d808	stp	x2, x1, [sp, #0x48]
000000000019d80c	mov	x21, x0
000000000019d810	str	x8, [sp, #0x58]
000000000019d814	adrp	x8, 2055 ; 0x9a4000
000000000019d818	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
000000000019d81c	ldr	x8, [x8]
000000000019d820	stur	x8, [x29, #-0x68]
000000000019d824	add	x10, x0, #0x60
000000000019d828	ldrsb	w8, [x0, #0x77]
000000000019d82c	tbnz	w8, #0x1f, 0x19d84c
000000000019d830	cbz	w8, 0x19d894
000000000019d834	ldr	q0, [x10]
000000000019d838	ldr	x9, [sp, #0x58]
000000000019d83c	str	q0, [x9]
000000000019d840	ldr	x8, [x10, #0x10]
000000000019d844	str	x8, [x9, #0x10]
000000000019d848	b	0x1aa270
000000000019d84c	ldr	x2, [x21, #0x68]
000000000019d850	cbz	x2, 0x19d894
000000000019d854	ldr	x1, [x10]
000000000019d858	ldur	x8, [x29, #-0x68]
000000000019d85c	adrp	x9, 2055 ; 0x9a4000
000000000019d860	ldr	x9, [x9, #0xc18] ; literal pool symbol address: ___stack_chk_guard
000000000019d864	ldr	x9, [x9]
000000000019d868	cmp	x9, x8
000000000019d86c	b.ne	0x1aaec4
000000000019d870	ldr	x0, [sp, #0x58]
000000000019d874	add	sp, sp, #0x810
000000000019d878	ldp	x29, x30, [sp, #0x50]
000000000019d87c	ldp	x20, x19, [sp, #0x40]
000000000019d880	ldp	x22, x21, [sp, #0x30]
000000000019d884	ldp	x24, x23, [sp, #0x20]
000000000019d888	ldp	x26, x25, [sp, #0x10]
000000000019d88c	ldp	x28, x27, [sp], #0x60
000000000019d890	b	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
000000000019d894	str	x10, [sp, #0x20]
000000000019d898	ldr	x8, [x21]
000000000019d89c	ldr	x8, [x8, #0x270]
000000000019d8a0	mov	x0, x21
000000000019d8a4	blr	x8
000000000019d8a8	ldr	x8, [x21]
000000000019d8ac	ldr	x8, [x8, #0x30]
000000000019d8b0	mov	x0, x21
000000000019d8b4	blr	x8
000000000019d8b8	mov	x19, x0
000000000019d8bc	add	x8, x21, #0x258
000000000019d8c0	str	x8, [sp, #0x88]
000000000019d8c4	ldr	x8, [x21, #0x258]
000000000019d8c8	add	x20, x21, #0x260
000000000019d8cc	cmp	x8, #0x0
000000000019d8d0	csel	x8, x20, x8, eq
000000000019d8d4	ldr	w8, [x8, #0x1c8]
000000000019d8d8	str	w8, [sp, #0x44]
000000000019d8dc	bl	__ZN10StructName8InstanceEv
000000000019d8e0	mov	x1, x19
000000000019d8e4	bl	__ZN10StructName22GetFunctionalGroupImplE17molecularBaseType
000000000019d8e8	str	x0, [sp, #0x30]
000000000019d8ec	str	xzr, [sp, #0x538]
000000000019d8f0	str	xzr, [sp, #0x530]
000000000019d8f4	str	xzr, [sp, #0x540]
000000000019d8f8	str	xzr, [sp, #0x520]
000000000019d8fc	str	xzr, [sp, #0x518]
000000000019d900	str	xzr, [sp, #0x528]
000000000019d904	str	xzr, [sp, #0x508]
000000000019d908	str	xzr, [sp, #0x500]
000000000019d90c	str	xzr, [sp, #0x510]
000000000019d910	str	xzr, [sp, #0x4f0]
000000000019d914	str	xzr, [sp, #0x4e8]
000000000019d918	str	xzr, [sp, #0x4f8]
000000000019d91c	str	xzr, [sp, #0x4d8]
000000000019d920	str	xzr, [sp, #0x4d0]
000000000019d924	str	xzr, [sp, #0x4e0]
000000000019d928	str	xzr, [sp, #0x4b8]
000000000019d92c	str	xzr, [sp, #0x4b0]
000000000019d930	str	xzr, [sp, #0x4c0]
000000000019d934	str	xzr, [sp, #0x498]
000000000019d938	str	xzr, [sp, #0x490]
000000000019d93c	str	xzr, [sp, #0x4a0]
000000000019d940	str	xzr, [sp, #0x478]
000000000019d944	str	xzr, [sp, #0x470]
000000000019d948	str	xzr, [sp, #0x480]
000000000019d94c	ldr	w8, [x21, #0x44]
000000000019d950	str	w8, [sp, #0x1c]
000000000019d954	add	x8, sp, #0x458
000000000019d958	add	x8, x8, #0x8
000000000019d95c	str	xzr, [sp, #0x468]
000000000019d960	str	xzr, [sp, #0x460]
000000000019d964	str	x8, [sp, #0x10]
000000000019d968	str	x8, [sp, #0x458]
000000000019d96c	ldr	x8, [x21, #0x258]
000000000019d970	cmp	x8, #0x0
000000000019d974	str	x20, [sp, #0x90]
000000000019d978	csel	x8, x20, x8, eq
000000000019d97c	ldr	x24, [x8, #0x528]
000000000019d980	cbz	x24, 0x19e2a0
000000000019d984	ldr	x19, [x24, #0x238]
000000000019d988	ldr	x8, [x24, #0x240]
000000000019d98c	cmp	x19, x8
000000000019d990	b.eq	0x19e2a0
000000000019d994	add	x8, x24, #0x238
000000000019d998	str	x8, [sp, #0x38]
000000000019d99c	add	x8, sp, #0x400
000000000019d9a0	add	x20, x8, #0x10
000000000019d9a4	add	x9, sp, #0x340
000000000019d9a8	add	x10, x9, #0x10
000000000019d9ac	str	x10, [sp, #0x70]
000000000019d9b0	add	x10, x8, #0x28
000000000019d9b4	str	x10, [sp, #0x60]
000000000019d9b8	add	x23, x9, #0x28
000000000019d9bc	add	x27, x8, #0x40
000000000019d9c0	add	x28, x9, #0x40
000000000019d9c4	add	x22, x21, #0xc68
000000000019d9c8	add	x26, x9, #0x68
000000000019d9cc	adrp	x8, 2085 ; 0x9c2000
000000000019d9d0	add	x8, x8, #0x938
000000000019d9d4	add	x25, x8, #0x10
000000000019d9d8	movi.2d	v0, #0xffffffffffffffff
000000000019d9dc	str	d0, [sp, #0x400]
000000000019d9e0	mov	w8, #-0x1
000000000019d9e4	str	w8, [sp, #0x408]
000000000019d9e8	movi.2d	v0, #0000000000000000
000000000019d9ec	stp	q0, q0, [x20]
000000000019d9f0	stp	q0, q0, [x20, #0x20]
000000000019d9f4	str	xzr, [x20, #0x40]
000000000019d9f8	ldp	x8, x9, [sp, #0x88]
000000000019d9fc	ldr	x8, [x8]
000000000019da00	cmp	x8, #0x0
000000000019da04	csel	x0, x9, x8, eq
000000000019da08	ldr	x8, [x0, #0x558]
000000000019da0c	ldr	x9, [x0, #0x550]
000000000019da10	sub	x8, x8, x9
000000000019da14	lsr	x8, x8, #3
000000000019da18	add	x1, x19, #0xc
000000000019da1c	cmp	w8, #0x1
000000000019da20	b.lt	0x19da68
000000000019da24	add	x8, sp, #0x340
000000000019da28	mov	w2, #0x1
000000000019da2c	bl	__ZNK15SNParentHydride19GetParentAtomLocantERKib
000000000019da30	ldr	x8, [sp, #0x340]
000000000019da34	str	x8, [sp, #0x400]
000000000019da38	ldr	w8, [sp, #0x348]
000000000019da3c	str	w8, [sp, #0x408]
000000000019da40	mov	x0, x20
000000000019da44	ldr	x1, [sp, #0x70]
000000000019da48	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
000000000019da4c	ldr	x0, [sp, #0x60]
000000000019da50	mov	x1, x23
000000000019da54	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
000000000019da58	mov	x0, x27
000000000019da5c	mov	x1, x28
000000000019da60	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
000000000019da64	b	0x19daa8
000000000019da68	add	x8, sp, #0x340
000000000019da6c	mov	x0, x21
000000000019da70	bl	__ZNK13SNNamedObject13GetAtomLocantERKi
000000000019da74	ldr	x8, [sp, #0x340]
000000000019da78	str	x8, [sp, #0x400]
000000000019da7c	ldr	w8, [sp, #0x348]
000000000019da80	str	w8, [sp, #0x408]
000000000019da84	mov	x0, x20
000000000019da88	ldr	x1, [sp, #0x70]
000000000019da8c	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
000000000019da90	ldr	x0, [sp, #0x60]
000000000019da94	mov	x1, x23
000000000019da98	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
000000000019da9c	mov	x0, x27
000000000019daa0	mov	x1, x28
000000000019daa4	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
000000000019daa8	add	x0, sp, #0x340
000000000019daac	bl	__ZN8SNLocantD2Ev
000000000019dab0	add	x0, sp, #0x340
000000000019dab4	add	x1, sp, #0x400
000000000019dab8	mov	x2, x19
000000000019dabc	bl	__ZNSt3__14pairIK8SNLocant22SNFunctionalGroupMatchEC2B8ue170006IRS1_RKS3_LPv0EEEOT_OT0_
000000000019dac0	add	x1, sp, #0x340
000000000019dac4	mov	x0, x22
000000000019dac8	bl	__ZNSt3__16__treeINS_12__value_typeI8SNLocant22SNFunctionalGroupMatchEENS_19__map_value_compareIS2_S4_NS_4lessIS2_EELb1EEENS_9allocatorIS4_EEE15__emplace_multiIJNS_4pairIKS2_S3_EEEEENS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEDpOT_
000000000019dacc	str	x25, [sp, #0x398]
000000000019dad0	mov	x0, x26
000000000019dad4	bl	__ZN5ccSetD1Ev
000000000019dad8	add	x0, sp, #0x340
000000000019dadc	bl	__ZN8SNLocantD2Ev
000000000019dae0	add	x0, sp, #0x400
000000000019dae4	bl	__ZN8SNLocantD2Ev
000000000019dae8	add	x19, x19, #0x68
000000000019daec	ldr	x8, [x24, #0x240]
000000000019daf0	cmp	x19, x8
000000000019daf4	b.ne	0x19d9d8
000000000019daf8	add	x0, sp, #0x340
000000000019dafc	mov	w1, #-0x1
000000000019db00	bl	__ZN5ccSetC1Ei
000000000019db04	ldr	x8, [x21, #0x258]
000000000019db08	cmp	x8, #0x0
000000000019db0c	ldr	x19, [sp, #0x90]
000000000019db10	csel	x8, x19, x8, eq
000000000019db14	ldr	x0, [x8, #0x528]
000000000019db18	add	x8, sp, #0x740
000000000019db1c	add	x2, sp, #0x340
000000000019db20	mov	x1, x21
000000000019db24	bl	__ZN17SNFunctionalGroup7GetNameERK13SNNamedObjectP5ccSet
000000000019db28	ldr	x8, [x21, #0x258]
000000000019db2c	cmp	x8, #0x0
000000000019db30	csel	x8, x19, x8, eq
000000000019db34	ldr	x0, [x8, #0x528]
000000000019db38	add	x8, sp, #0x6e0
000000000019db3c	mov	x1, x21
000000000019db40	mov	x2, #0x0
000000000019db44	bl	__ZN17SNFunctionalGroup22GetAlphabetizationNameERK13SNNamedObjectP5ccSet
000000000019db48	ldr	x8, [sp, #0x88]
000000000019db4c	ldr	x8, [x8]
000000000019db50	cmp	x8, #0x0
000000000019db54	csel	x8, x19, x8, eq
000000000019db58	ldr	x8, [x8, #0x528]
000000000019db5c	ldrb	w9, [x8, #0x1c]
000000000019db60	cbz	w9, 0x19dbf8
000000000019db64	mov	w8, #0x1
000000000019db68	strb	w8, [x21, #0xb55]
000000000019db6c	strb	w8, [x21, #0x121]
000000000019db70	ldp	x8, x9, [sp, #0x88]
000000000019db74	ldr	x8, [x8]
000000000019db78	cmp	x8, #0x0
000000000019db7c	csel	x8, x9, x8, eq
000000000019db80	ldr	x19, [x8, #0x550]
000000000019db84	ldr	x8, [x8, #0x558]
000000000019db88	cmp	x19, x8
000000000019db8c	b.eq	0x19dbd4
000000000019db90	ldr	x8, [x19]
000000000019db94	ldr	x0, [x8, #0x528]
000000000019db98	cbz	x0, 0x19dbbc
000000000019db9c	add	x8, sp, #0x328
000000000019dba0	mov	x1, x21
000000000019dba4	mov	x2, #0x0
000000000019dba8	bl	__ZN17SNFunctionalGroup7GetNameERK13SNNamedObjectP5ccSet
000000000019dbac	ldrsb	w8, [sp, #0x33f]
000000000019dbb0	tbz	w8, #0x1f, 0x19dbbc
000000000019dbb4	ldr	x0, [sp, #0x328]
000000000019dbb8	bl	0x889280 ; symbol stub for: __ZdlPv
000000000019dbbc	add	x19, x19, #0x8
000000000019dbc0	ldp	x8, x9, [sp, #0x88]
000000000019dbc4	ldr	x8, [x8]
000000000019dbc8	cmp	x8, #0x0
000000000019dbcc	csel	x8, x9, x8, eq
; ... (truncated 15209 instructions)
```

### `SNNamedObject::GetSaltName()`

- **符号原名**：`__ZN13SNNamedObject11GetSaltNameEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：6416 行

```asm
00000000001973a8	stp	d15, d14, [sp, #-0xa0]!
00000000001973ac	stp	d13, d12, [sp, #0x10]
00000000001973b0	stp	d11, d10, [sp, #0x20]
00000000001973b4	stp	d9, d8, [sp, #0x30]
00000000001973b8	stp	x28, x27, [sp, #0x40]
00000000001973bc	stp	x26, x25, [sp, #0x50]
00000000001973c0	stp	x24, x23, [sp, #0x60]
00000000001973c4	stp	x22, x21, [sp, #0x70]
00000000001973c8	stp	x20, x19, [sp, #0x80]
00000000001973cc	stp	x29, x30, [sp, #0x90]
00000000001973d0	add	x29, sp, #0x90
00000000001973d4	mov	w9, #0x1e40
00000000001973d8	adrp	x16, 2061 ; 0x9a4000
00000000001973dc	ldr	x16, [x16, #0xb50] ; literal pool symbol address: ___chkstk_darwin
00000000001973e0	blr	x16
00000000001973e4	sub	sp, sp, #0x1, lsl #12
00000000001973e8	sub	sp, sp, #0xe40
00000000001973ec	mov	x24, x0
00000000001973f0	mov	x26, x8
00000000001973f4	add	x28, sp, #0xe30
00000000001973f8	adrp	x8, 2061 ; 0x9a4000
00000000001973fc	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
0000000000197400	ldr	x8, [x8]
0000000000197404	stur	x8, [x29, #-0xa8]
0000000000197408	adrp	x19, 1918 ; 0x915000
000000000019740c	add	x19, x19, #0x2f9 ; literal pool for: ""
0000000000197410	add	x0, sp, #0x1, lsl #12
0000000000197414	add	x0, x0, #0xd30
0000000000197418	mov	x1, x19
000000000019741c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000197420	add	x0, sp, #0x1, lsl #12
0000000000197424	add	x0, x0, #0xd10
0000000000197428	mov	x1, x19
000000000019742c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000197430	add	x20, x24, #0x7e0
0000000000197434	str	xzr, [sp, #0x1d08]
0000000000197438	add	x8, sp, #0x1, lsl #12
000000000019743c	add	x8, x8, #0xcf8
0000000000197440	add	x8, x8, #0x8
0000000000197444	str	xzr, [sp, #0x1d00]
0000000000197448	str	x8, [sp, #0x1cf8]
000000000019744c	add	x8, sp, #0x1, lsl #12
0000000000197450	add	x8, x8, #0xce0
0000000000197454	str	x8, [sp, #0x1ce0]
0000000000197458	str	x8, [sp, #0x1ce8]
000000000019745c	str	xzr, [sp, #0x1cf0]
0000000000197460	add	x8, sp, #0x1, lsl #12
0000000000197464	add	x8, x8, #0xcc8
0000000000197468	add	x8, x8, #0x8
000000000019746c	str	xzr, [sp, #0x1cd8]
0000000000197470	str	xzr, [sp, #0x1cd0]
0000000000197474	str	x8, [sp, #0x68]
0000000000197478	str	x8, [sp, #0x1cc8]
000000000019747c	mov	x0, x20
0000000000197480	bl	__ZNK10ccMolecule35HasNonStoichiometryMoleculePropertyEv
0000000000197484	cbz	w0, 0x19763c
0000000000197488	mov	x0, x20
000000000019748c	bl	__Z10ccNumFragsRK10ccMolecule
0000000000197490	cmp	w0, #0x1
0000000000197494	b.ne	0x19768c
0000000000197498	mov	w0, #0x118
000000000019749c	bl	0x889298 ; symbol stub for: __Znwm
00000000001974a0	mov	x19, x0
00000000001974a4	add	x8, sp, #0xeb8
00000000001974a8	mov	x0, x20
00000000001974ac	mov	w1, #0x0
00000000001974b0	bl	__Z16ccGetAtomsInFragRK10ccMoleculei
00000000001974b4	strb	wzr, [sp]
00000000001974b8	add	x2, sp, #0xeb8
00000000001974bc	mov	x0, x19
00000000001974c0	mov	x1, x20
00000000001974c4	mov	x3, #0x0
00000000001974c8	mov	x4, #0x0
00000000001974cc	mov	x5, #0x0
00000000001974d0	mov	x6, #0x0
00000000001974d4	mov	x7, #0x0
00000000001974d8	bl	__ZN10ccMoleculeC1ERKS_RK5ccSetPS3_PNSt3__16vectorIiNS6_9allocatorIiEEEESB_SB_SB_b
00000000001974dc	add	x0, sp, #0xeb8
00000000001974e0	bl	__ZN5ccSetD1Ev
00000000001974e4	ldr	x8, [x19, #0x90]
00000000001974e8	str	x8, [x19, #0x98]
00000000001974ec	mov	w0, #0xcd0
00000000001974f0	bl	0x889298 ; symbol stub for: __Znwm
00000000001974f4	mov	x21, x0
00000000001974f8	mov	x1, x19
00000000001974fc	mov	x2, x20
0000000000197500	mov	x3, #0x0
0000000000197504	bl	__ZN13SNNamedObjectC2ERK10ccMoleculePS1_PKNSt3__13mapIi13ccCIPBondTypeNS4_4lessIiEENS4_9allocatorINS4_4pairIKiS6_EEEEEE
0000000000197508	ldr	x8, [x21]
000000000019750c	ldr	x9, [x8, #0x28]
0000000000197510	add	x8, sp, #0xeb8
0000000000197514	mov	x0, x21
0000000000197518	mov	w1, #0x0
000000000019751c	mov	x2, #0x0
0000000000197520	mov	x3, #0x0
0000000000197524	mov	x4, #0x0
0000000000197528	blr	x9
000000000019752c	add	x0, sp, #0xeb8
0000000000197530	mov	w1, #0x20
0000000000197534	mov	x2, #0x0
0000000000197538	bl	0x888b3c ; symbol stub for: __ZNKSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE4findEcm
000000000019753c	cmn	x0, #0x1
0000000000197540	b.ne	0x197574
0000000000197544	add	x0, sp, #0xeb8
0000000000197548	mov	w1, #0x2d
000000000019754c	mov	x2, #0x0
0000000000197550	bl	0x888b3c ; symbol stub for: __ZNKSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE4findEcm
0000000000197554	cmn	x0, #0x1
0000000000197558	b.ne	0x197574
000000000019755c	add	x0, sp, #0xeb8
0000000000197560	mov	w1, #0x28
0000000000197564	mov	x2, #0x0
0000000000197568	bl	0x888b3c ; symbol stub for: __ZNKSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE4findEcm
000000000019756c	cmn	x0, #0x1
0000000000197570	b.eq	0x1975f4
0000000000197574	adrp	x0, 1923 ; 0x91a000
0000000000197578	add	x0, x0, #0x5df ; literal pool for: "("
000000000019757c	add	x8, sp, #0x130
0000000000197580	add	x1, sp, #0xeb8
0000000000197584	bl	0x8891e4 ; symbol stub for: __ZNSt3__1plIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_12basic_stringIT_T0_T1_EEPKS6_RKS9_
0000000000197588	adrp	x1, 1919 ; 0x916000
000000000019758c	add	x1, x1, #0x395 ; literal pool for: ")"
0000000000197590	add	x0, sp, #0x130
0000000000197594	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
0000000000197598	ldp	x20, x8, [x0]
000000000019759c	stur	x8, [x29, #-0x100]
00000000001975a0	ldur	x8, [x0, #0xf]
00000000001975a4	add	x23, sp, #0x1, lsl #12
00000000001975a8	add	x23, x23, #0xd50
00000000001975ac	stur	x8, [x23, #0x87]
00000000001975b0	ldrb	w22, [x0, #0x17]
00000000001975b4	stp	xzr, xzr, [x0, #0x8]
00000000001975b8	str	xzr, [x0]
00000000001975bc	ldrsb	w8, [sp, #0xecf]
00000000001975c0	tbz	w8, #0x1f, 0x1975cc
00000000001975c4	ldr	x0, [sp, #0xeb8]
00000000001975c8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001975cc	ldur	x8, [x29, #-0x100]
00000000001975d0	str	x20, [sp, #0xeb8]
00000000001975d4	str	x8, [sp, #0xec0]
00000000001975d8	ldur	x8, [x23, #0x87]
00000000001975dc	stur	x8, [x28, #0x97]
00000000001975e0	strb	w22, [sp, #0xecf]
00000000001975e4	ldrsb	w8, [sp, #0x147]
00000000001975e8	tbz	w8, #0x1f, 0x1975f4
00000000001975ec	ldr	x0, [sp, #0x130]
00000000001975f0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001975f4	adrp	x0, 1925 ; 0x91c000
00000000001975f8	add	x0, x0, #0x11d ; literal pool for: "poly"
00000000001975fc	add	x1, sp, #0xeb8
0000000000197600	mov	x8, x26
0000000000197604	bl	0x8891e4 ; symbol stub for: __ZNSt3__1plIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_12basic_stringIT_T0_T1_EEPKS6_RKS9_
0000000000197608	ldrsb	w8, [sp, #0xecf]
000000000019760c	tbz	w8, #0x1f, 0x197618
0000000000197610	ldr	x0, [sp, #0xeb8]
0000000000197614	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000197618	ldr	x8, [x21]
000000000019761c	ldr	x8, [x8, #0x8]
0000000000197620	mov	x0, x21
0000000000197624	blr	x8
0000000000197628	ldr	x8, [x19]
000000000019762c	ldr	x8, [x8, #0x8]
0000000000197630	mov	x0, x19
0000000000197634	blr	x8
0000000000197638	b	0x19ca78
000000000019763c	mov	x0, x20
0000000000197640	bl	__Z10ccNumFragsRK10ccMolecule
0000000000197644	cmp	w0, #0x2
0000000000197648	b.lt	0x19785c
000000000019764c	add	x0, sp, #0xeb8
0000000000197650	mov	w1, #-0x1
0000000000197654	bl	__ZN5ccSetC1Ei
0000000000197658	mov	x0, x20
000000000019765c	bl	__Z10ccNumFragsRK10ccMolecule
0000000000197660	sub	w2, w0, #0x1
0000000000197664	add	x0, sp, #0xeb8
0000000000197668	mov	w1, #0x0
000000000019766c	bl	__ZN5ccSet9FillRangeEii
0000000000197670	add	x0, sp, #0x1, lsl #12
0000000000197674	add	x0, x0, #0xce0
0000000000197678	add	x1, sp, #0xeb8
000000000019767c	bl	__ZNSt3__14listI5ccSetNS_9allocatorIS1_EEE9push_backERKS1_
0000000000197680	add	x0, sp, #0xeb8
0000000000197684	bl	__ZN5ccSetD1Ev
0000000000197688	b	0x19785c
000000000019768c	add	x8, sp, #0x1, lsl #12
0000000000197690	add	x8, x8, #0xd50
0000000000197694	str	xzr, [sp, #0x1d60]
0000000000197698	add	x8, x8, #0x8
000000000019769c	str	xzr, [sp, #0x1d58]
00000000001976a0	str	x8, [sp, #0x1d50]
00000000001976a4	mov	x0, x20
00000000001976a8	bl	__Z10ccNumFragsRK10ccMolecule
00000000001976ac	cmp	w0, #0x1
00000000001976b0	b.lt	0x197710
00000000001976b4	add	w21, w0, #0x1
00000000001976b8	add	x23, sp, #0xeb8
00000000001976bc	adrp	x19, 2061 ; 0x9a4000
00000000001976c0	ldr	x19, [x19, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000001976c4	sub	w22, w21, #0x2
00000000001976c8	add	x8, sp, #0xeb8
00000000001976cc	mov	x0, x20
00000000001976d0	mov	x1, x22
00000000001976d4	bl	__Z16ccGetAtomsInFragRK10ccMoleculei
00000000001976d8	str	x23, [sp, #0x130]
00000000001976dc	add	x0, sp, #0x1, lsl #12
00000000001976e0	add	x0, x0, #0xd50
00000000001976e4	add	x1, sp, #0xeb8
00000000001976e8	add	x3, sp, #0x130
00000000001976ec	sub	x4, x29, #0x100
00000000001976f0	mov	x2, x19
00000000001976f4	bl	__ZNSt3__16__treeINS_12__value_typeI5ccSetiEENS_19__map_value_compareIS2_S3_NS_4lessIS2_EELb1EEENS_9allocatorIS3_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJOS2_EEENSF_IJEEEEEENS_4pairINS_15__tree_iteratorIS3_PNS_11__tree_nodeIS3_PvEElEEbEERKT_DpOT0_
00000000001976f8	str	w22, [x0, #0x78]
00000000001976fc	add	x0, sp, #0xeb8
0000000000197700	bl	__ZN5ccSetD1Ev
0000000000197704	sub	w21, w21, #0x1
0000000000197708	cmp	w21, #0x1
000000000019770c	b.hi	0x1976c4
0000000000197710	add	x1, x24, #0x870
0000000000197714	add	x8, sp, #0xeb8
0000000000197718	add	x2, sp, #0x1, lsl #12
000000000019771c	add	x2, x2, #0xd50
0000000000197720	add	x3, sp, #0x1, lsl #12
0000000000197724	add	x3, x3, #0xce0
0000000000197728	add	x4, sp, #0x1, lsl #12
000000000019772c	add	x4, x4, #0xcc8
0000000000197730	add	x5, sp, #0x1, lsl #12
0000000000197734	add	x5, x5, #0xcf8
0000000000197738	mov	x0, x20
000000000019773c	mov	w6, #0x0
0000000000197740	bl	__Z23GetPolymerHierarchyNameRK10ccMoleculeRKNSt3__16vectorIP18ccMoleculePropertyNS2_9allocatorIS5_EEEERNS2_3mapI5ccSetiNS2_4lessISC_EENS6_INS2_4pairIKSC_iEEEEEERNS2_4listISC_NS6_ISC_EEEERNSB_ISC_NS2_12basic_stringIcNS2_11char_traitsIcEENS6_IcEEEESE_NS6_INSF_ISG_ST_EEEEEERNSB_IiiNSD_IiEENS6_INSF_IKiiEEEEEEi
0000000000197744	ldrsb	w8, [x28, #0xef7]
0000000000197748	tbz	w8, #0x1f, 0x197754
000000000019774c	ldr	x0, [sp, #0x1d10]
0000000000197750	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000197754	add	x8, sp, #0xdb9
0000000000197758	ldur	q0, [x8, #0xff]
000000000019775c	str	q0, [x28, #0xee0]
0000000000197760	ldr	x8, [sp, #0xec8]
0000000000197764	str	x8, [sp, #0x1d20]
0000000000197768	ldr	x8, [x24, #0x870]
000000000019776c	ldr	x9, [x24, #0x878]
0000000000197770	cmp	x8, x9
0000000000197774	b.eq	0x19784c
0000000000197778	ldr	x21, [x8]
000000000019777c	ldr	w19, [x21, #0x64]
0000000000197780	tbz	w19, #0x1f, 0x197794
0000000000197784	add	x0, x21, #0x10
0000000000197788	bl	__ZNK5ccSet14CountTotalBitsEv
000000000019778c	mov	x19, x0
; ... (truncated 6166 instructions)
```

### `SNNamedObject::GetStereoMarkers()`

- **符号原名**：`__ZN13SNNamedObject16GetStereoMarkersEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5343 行

```asm
00000000001b7864	stp	d9, d8, [sp, #-0x70]!
00000000001b7868	stp	x28, x27, [sp, #0x10]
00000000001b786c	stp	x26, x25, [sp, #0x20]
00000000001b7870	stp	x24, x23, [sp, #0x30]
00000000001b7874	stp	x22, x21, [sp, #0x40]
00000000001b7878	stp	x20, x19, [sp, #0x50]
00000000001b787c	stp	x29, x30, [sp, #0x60]
00000000001b7880	add	x29, sp, #0x60
00000000001b7884	sub	sp, sp, #0x890
00000000001b7888	mov	x21, x0
00000000001b788c	str	x8, [sp, #0x60]
00000000001b7890	adrp	x8, 2029 ; 0x9a4000
00000000001b7894	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000001b7898	ldr	x8, [x8]
00000000001b789c	stur	x8, [x29, #-0x78]
00000000001b78a0	add	x19, x0, #0xa20
00000000001b78a4	ldrsb	w8, [x0, #0xa37]
00000000001b78a8	tbnz	w8, #0x1f, 0x1b7900
00000000001b78ac	cbz	w8, 0x1b794c
00000000001b78b0	ldr	q0, [x19]
00000000001b78b4	ldr	x9, [sp, #0x60]
00000000001b78b8	str	q0, [x9]
00000000001b78bc	ldr	x8, [x19, #0x10]
00000000001b78c0	str	x8, [x9, #0x10]
00000000001b78c4	ldur	x8, [x29, #-0x78]
00000000001b78c8	adrp	x9, 2029 ; 0x9a4000
00000000001b78cc	ldr	x9, [x9, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000001b78d0	ldr	x9, [x9]
00000000001b78d4	cmp	x9, x8
00000000001b78d8	b.ne	0x1bc308
00000000001b78dc	add	sp, sp, #0x890
00000000001b78e0	ldp	x29, x30, [sp, #0x60]
00000000001b78e4	ldp	x20, x19, [sp, #0x50]
00000000001b78e8	ldp	x22, x21, [sp, #0x40]
00000000001b78ec	ldp	x24, x23, [sp, #0x30]
00000000001b78f0	ldp	x26, x25, [sp, #0x20]
00000000001b78f4	ldp	x28, x27, [sp, #0x10]
00000000001b78f8	ldp	d9, d8, [sp], #0x70
00000000001b78fc	ret
00000000001b7900	ldr	x2, [x21, #0xa28]
00000000001b7904	cbz	x2, 0x1b794c
00000000001b7908	ldr	x1, [x19]
00000000001b790c	ldur	x8, [x29, #-0x78]
00000000001b7910	adrp	x9, 2029 ; 0x9a4000
00000000001b7914	ldr	x9, [x9, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000001b7918	ldr	x9, [x9]
00000000001b791c	cmp	x9, x8
00000000001b7920	b.ne	0x1bc308
00000000001b7924	ldr	x0, [sp, #0x60]
00000000001b7928	add	sp, sp, #0x890
00000000001b792c	ldp	x29, x30, [sp, #0x60]
00000000001b7930	ldp	x20, x19, [sp, #0x50]
00000000001b7934	ldp	x22, x21, [sp, #0x40]
00000000001b7938	ldp	x24, x23, [sp, #0x30]
00000000001b793c	ldp	x26, x25, [sp, #0x20]
00000000001b7940	ldp	x28, x27, [sp, #0x10]
00000000001b7944	ldp	d9, d8, [sp], #0x70
00000000001b7948	b	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000001b794c	ldr	x8, [x21]
00000000001b7950	ldr	x8, [x8, #0x270]
00000000001b7954	mov	x0, x21
00000000001b7958	blr	x8
00000000001b795c	str	xzr, [sp, #0x7f0]
00000000001b7960	str	xzr, [sp, #0x7e8]
00000000001b7964	str	xzr, [sp, #0x7f8]
00000000001b7968	ldr	x8, [x21]
00000000001b796c	ldr	x8, [x8, #0x1f0]
00000000001b7970	mov	x0, x21
00000000001b7974	blr	x8
00000000001b7978	str	x0, [sp, #0xb8]
00000000001b797c	add	x8, sp, #0x7d0
00000000001b7980	str	xzr, [sp, #0x7e0]
00000000001b7984	add	x8, x8, #0x8
00000000001b7988	str	xzr, [sp, #0x7d8]
00000000001b798c	str	x8, [sp, #0x38]
00000000001b7990	str	x8, [sp, #0x7d0]
00000000001b7994	add	x0, sp, #0x778
00000000001b7998	mov	w1, #-0x1
00000000001b799c	bl	__ZN5ccSetC1Ei
00000000001b79a0	str	x19, [sp, #0x18]
00000000001b79a4	add	x0, sp, #0x720
00000000001b79a8	mov	w1, #-0x1
00000000001b79ac	bl	__ZN5ccSetC1Ei
00000000001b79b0	ldr	x8, [x21]
00000000001b79b4	ldr	x8, [x8, #0x10]
00000000001b79b8	mov	x0, x21
00000000001b79bc	blr	x8
00000000001b79c0	cbz	w0, 0x1b7f50
00000000001b79c4	ldr	x8, [x21]
00000000001b79c8	ldr	x8, [x8, #0xa8]
00000000001b79cc	mov	x0, x21
00000000001b79d0	blr	x8
00000000001b79d4	cbz	x0, 0x1b7f50
00000000001b79d8	ldr	x8, [x21]
00000000001b79dc	ldr	x8, [x8, #0x220]
00000000001b79e0	mov	x0, x21
00000000001b79e4	blr	x8
00000000001b79e8	ldr	w8, [x0, #0x50]
00000000001b79ec	cmn	w8, #0x1
00000000001b79f0	b.eq	0x1b7f50
00000000001b79f4	ldr	x8, [x21]
00000000001b79f8	ldr	x8, [x8, #0x220]
00000000001b79fc	mov	x0, x21
00000000001b7a00	blr	x8
00000000001b7a04	mov	w1, #-0x1
00000000001b7a08	bl	__ZNK5ccSet7NextMemEi
00000000001b7a0c	mov	x1, x0
00000000001b7a10	ldr	x8, [x21]
00000000001b7a14	ldr	x8, [x8, #0x188]
00000000001b7a18	mov	x0, x21
00000000001b7a1c	blr	x8
00000000001b7a20	cmp	w0, #0x2
00000000001b7a24	b.ne	0x1b7f50
00000000001b7a28	ldr	x8, [x21]
00000000001b7a2c	ldr	x8, [x8, #0x160]
00000000001b7a30	mov	x0, x21
00000000001b7a34	blr	x8
00000000001b7a38	tbz	w0, #0x0, 0x1b7d4c
00000000001b7a3c	ldr	x8, [x21]
00000000001b7a40	ldr	x8, [x8, #0x220]
00000000001b7a44	mov	x0, x21
00000000001b7a48	blr	x8
00000000001b7a4c	mov	x19, x0
00000000001b7a50	ldr	x8, [x21]
00000000001b7a54	ldr	x8, [x8, #0x220]
00000000001b7a58	mov	x0, x21
00000000001b7a5c	blr	x8
00000000001b7a60	mov	x0, x19
00000000001b7a64	mov	w1, #-0x1
00000000001b7a68	bl	__ZNK5ccSet7NextMemEi
00000000001b7a6c	add	x8, sp, #0x510
00000000001b7a70	add	x24, x8, #0x8
00000000001b7a74	add	x8, sp, #0x4b0
00000000001b7a78	add	x26, x8, #0x8
00000000001b7a7c	adrp	x19, 2055 ; 0x9be000
00000000001b7a80	add	x19, x19, #0x6a8
00000000001b7a84	add	x27, sp, #0x3a8
00000000001b7a88	adrp	x20, 2029 ; 0x9a4000
00000000001b7a8c	ldr	x20, [x20, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000001b7a90	adrp	x22, 2059 ; 0x9c2000
00000000001b7a94	add	x22, x22, #0x770
00000000001b7a98	str	w0, [sp, #0x400]
00000000001b7a9c	cmn	w0, #0x1
00000000001b7aa0	b.eq	0x1b7f50
00000000001b7aa4	mov	x0, x21
00000000001b7aa8	mov	x1, x22
00000000001b7aac	mov	x2, x19
00000000001b7ab0	mov	x3, #0x0
00000000001b7ab4	bl	0x889340 ; symbol stub for: ___dynamic_cast
00000000001b7ab8	ldr	x8, [x0]
00000000001b7abc	ldr	x8, [x8, #0x58]
00000000001b7ac0	add	x1, sp, #0x400
00000000001b7ac4	blr	x8
00000000001b7ac8	mov	x23, x0
00000000001b7acc	mov	x0, x21
00000000001b7ad0	mov	x1, x22
00000000001b7ad4	mov	x2, x19
00000000001b7ad8	mov	x3, #0x0
00000000001b7adc	bl	0x889340 ; symbol stub for: ___dynamic_cast
00000000001b7ae0	ldr	w1, [sp, #0x400]
00000000001b7ae4	ldr	x8, [x0]
00000000001b7ae8	ldr	x8, [x8, #0x2d0]
00000000001b7aec	blr	x8
00000000001b7af0	mov	x25, x0
00000000001b7af4	add	x0, sp, #0x720
00000000001b7af8	mov	x1, x25
00000000001b7afc	mov	w2, #0x1
00000000001b7b00	bl	__ZN5ccSet6SetMemEib
00000000001b7b04	ldr	x8, [x21]
00000000001b7b08	ldr	x8, [x8, #0xa8]
00000000001b7b0c	mov	x0, x21
00000000001b7b10	blr	x8
00000000001b7b14	ldr	x8, [x0]
00000000001b7b18	ldr	x8, [x8, #0x20]
00000000001b7b1c	blr	x8
00000000001b7b20	mov	x1, x25
00000000001b7b24	mov	x2, x23
00000000001b7b28	bl	__Z10ccFindBondRK10ccMoleculeii
00000000001b7b2c	str	w0, [sp, #0x3a8]
00000000001b7b30	cmn	w0, #0x1
00000000001b7b34	b.ne	0x1b7b40
00000000001b7b38	mov	w0, #0x418
00000000001b7b3c	bl	__Z16ThrowSNExceptioni
00000000001b7b40	ldr	x8, [x21]
00000000001b7b44	ldr	x8, [x8, #0xa8]
00000000001b7b48	mov	x0, x21
00000000001b7b4c	blr	x8
00000000001b7b50	ldr	x8, [x0, #0x258]
00000000001b7b54	cbz	x8, 0x1b7b90
00000000001b7b58	ldr	x8, [x21]
00000000001b7b5c	ldr	x8, [x8, #0xa8]
00000000001b7b60	mov	x0, x21
00000000001b7b64	blr	x8
00000000001b7b68	ldr	x8, [x0]
00000000001b7b6c	ldr	x8, [x8, #0x1b0]
00000000001b7b70	add	x1, sp, #0x3a8
00000000001b7b74	blr	x8
00000000001b7b78	cbz	w0, 0x1b7d30
00000000001b7b7c	ldr	w1, [sp, #0x3a8]
00000000001b7b80	add	x0, sp, #0x778
00000000001b7b84	mov	w2, #0x1
00000000001b7b88	bl	__ZN5ccSet6SetMemEib
00000000001b7b8c	b	0x1b7d30
00000000001b7b90	add	x0, sp, #0x5c0
00000000001b7b94	mov	w1, #-0x1
00000000001b7b98	bl	__ZN5ccSetC1Ei
00000000001b7b9c	add	x0, sp, #0x568
00000000001b7ba0	mov	w1, #-0x1
00000000001b7ba4	bl	__ZN5ccSetC1Ei
00000000001b7ba8	stp	xzr, xzr, [x24]
00000000001b7bac	str	x24, [sp, #0x510]
00000000001b7bb0	stp	xzr, xzr, [x26]
00000000001b7bb4	str	x26, [sp, #0x4b0]
00000000001b7bb8	ldr	x8, [x21]
00000000001b7bbc	ldr	x8, [x8, #0xa8]
00000000001b7bc0	mov	x0, x21
00000000001b7bc4	blr	x8
00000000001b7bc8	add	x1, sp, #0x510
00000000001b7bcc	add	x2, sp, #0x4b0
00000000001b7bd0	add	x3, sp, #0x5c0
00000000001b7bd4	add	x4, sp, #0x568
00000000001b7bd8	bl	__ZNK13SNNamedObject21GetStereoChemicalInfoERNSt3__13mapIi13ccCIPAtomTypeNS0_4lessIiEENS0_9allocatorINS0_4pairIKiS2_EEEEEERNS1_Ii13ccCIPBondTypeS4_NS5_INS6_IS7_SC_EEEEEER5ccSetSI_
00000000001b7bdc	ldr	x11, [sp, #0x4b8]
00000000001b7be0	cbz	x11, 0x1b7d08
00000000001b7be4	ldr	w1, [sp, #0x3a8]
00000000001b7be8	mov	x25, x26
00000000001b7bec	mov	x8, x11
00000000001b7bf0	mov	x9, x25
00000000001b7bf4	ldr	w10, [x11, #0x1c]
00000000001b7bf8	add	x11, x11, #0x8
00000000001b7bfc	cmp	w10, w1
00000000001b7c00	csel	x11, x11, x8, lt
00000000001b7c04	csel	x25, x25, x8, lt
00000000001b7c08	ldr	x11, [x11]
00000000001b7c0c	cbnz	x11, 0x1b7bec
00000000001b7c10	cmp	x25, x26
00000000001b7c14	b.eq	0x1b7d08
00000000001b7c18	cmp	w10, w1
00000000001b7c1c	csel	x8, x9, x8, lt
00000000001b7c20	ldr	w8, [x8, #0x1c]
00000000001b7c24	cmp	w1, w8
00000000001b7c28	b.lt	0x1b7d08
00000000001b7c2c	add	x0, sp, #0x778
00000000001b7c30	mov	w2, #0x1
00000000001b7c34	bl	__ZN5ccSet6SetMemEib
00000000001b7c38	str	x27, [sp, #0x458]
00000000001b7c3c	add	x0, sp, #0x7d0
00000000001b7c40	add	x1, sp, #0x3a8
00000000001b7c44	add	x3, sp, #0x458
00000000001b7c48	add	x4, sp, #0x350
; ... (truncated 5093 instructions)
```

### `SNNamedObject::GetStructureName(bool, ccSetArray const*, ccSetArray const*, SNFixedLocants*)`

- **符号原名**：`__ZN13SNNamedObject16GetStructureNameEbPK10ccSetArrayS2_P14SNFixedLocants`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：4454 行

```asm
00000000001913e0	stp	x28, x27, [sp, #-0x60]!
00000000001913e4	stp	x26, x25, [sp, #0x10]
00000000001913e8	stp	x24, x23, [sp, #0x20]
00000000001913ec	stp	x22, x21, [sp, #0x30]
00000000001913f0	stp	x20, x19, [sp, #0x40]
00000000001913f4	stp	x29, x30, [sp, #0x50]
00000000001913f8	add	x29, sp, #0x50
00000000001913fc	sub	sp, sp, #0x8c0
0000000000191400	mov	x23, x4
0000000000191404	mov	x19, x3
0000000000191408	mov	x20, x2
000000000019140c	mov	x22, x1
0000000000191410	mov	x21, x0
0000000000191414	mov	x28, x8
0000000000191418	adrp	x8, 2067 ; 0x9a4000
000000000019141c	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
0000000000191420	ldr	x8, [x8]
0000000000191424	stur	x8, [x29, #-0x68]
0000000000191428	add	x24, x0, #0x48
000000000019142c	ldrsb	w8, [x0, #0x5f]
0000000000191430	tbnz	w8, #0x1f, 0x19143c
0000000000191434	cbnz	w8, 0x191528
0000000000191438	b	0x191484
000000000019143c	ldr	x2, [x21, #0x50]
0000000000191440	cbz	x2, 0x191484
0000000000191444	ldr	x1, [x24]
0000000000191448	ldur	x8, [x29, #-0x68]
000000000019144c	adrp	x9, 2067 ; 0x9a4000
0000000000191450	ldr	x9, [x9, #0xc18] ; literal pool symbol address: ___stack_chk_guard
0000000000191454	ldr	x9, [x9]
0000000000191458	cmp	x9, x8
000000000019145c	b.ne	0x194f50
0000000000191460	mov	x0, x28
0000000000191464	add	sp, sp, #0x8c0
0000000000191468	ldp	x29, x30, [sp, #0x50]
000000000019146c	ldp	x20, x19, [sp, #0x40]
0000000000191470	ldp	x22, x21, [sp, #0x30]
0000000000191474	ldp	x24, x23, [sp, #0x20]
0000000000191478	ldp	x26, x25, [sp, #0x10]
000000000019147c	ldp	x28, x27, [sp], #0x60
0000000000191480	b	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
0000000000191484	cbz	x20, 0x191494
0000000000191488	add	x0, x21, #0x1e0
000000000019148c	mov	x1, x20
0000000000191490	bl	__ZN10ccSetArrayaSERKS_
0000000000191494	cbz	x19, 0x1914a4
0000000000191498	add	x0, x21, #0x218
000000000019149c	mov	x1, x19
00000000001914a0	bl	__ZN10ccSetArrayaSERKS_
00000000001914a4	cbz	x23, 0x1914ac
00000000001914a8	str	x23, [x21, #0xc48]
00000000001914ac	ldrb	w8, [x21, #0xb55]
00000000001914b0	cmp	w8, #0x0
00000000001914b4	cset	w8, ne
00000000001914b8	orr	w8, w8, w22
00000000001914bc	strb	w8, [x21, #0xb55]
00000000001914c0	add	x8, sp, #0x30
00000000001914c4	mov	x0, x21
00000000001914c8	bl	__ZN13SNNamedObject11GetSaltNameEv
00000000001914cc	ldrsb	w8, [x21, #0x5f]
00000000001914d0	tbz	w8, #0x1f, 0x1914dc
00000000001914d4	ldr	x0, [x24]
00000000001914d8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001914dc	ldr	q0, [sp, #0x30]
00000000001914e0	str	q0, [x24]
00000000001914e4	ldr	x8, [sp, #0x40]
00000000001914e8	str	x8, [x24, #0x10]
00000000001914ec	ldr	x8, [x21]
00000000001914f0	ldr	x9, [x8, #0xb8]
00000000001914f4	add	x8, sp, #0x748
00000000001914f8	mov	x0, x21
00000000001914fc	mov	x1, x22
0000000000191500	mov	x2, x20
0000000000191504	mov	x3, x19
0000000000191508	blr	x9
000000000019150c	ldrsb	w8, [sp, #0x75f]
0000000000191510	tbz	w8, #0x1f, 0x19151c
0000000000191514	ldr	x0, [sp, #0x748]
0000000000191518	bl	0x889280 ; symbol stub for: __ZdlPv
000000000019151c	ldrsb	w8, [x21, #0x5f]
0000000000191520	tbnz	w8, #0x1f, 0x191570
0000000000191524	cbz	w8, 0x191588
0000000000191528	ldr	q0, [x24]
000000000019152c	str	q0, [x28]
0000000000191530	ldr	x8, [x24, #0x10]
0000000000191534	str	x8, [x28, #0x10]
0000000000191538	ldur	x8, [x29, #-0x68]
000000000019153c	adrp	x9, 2067 ; 0x9a4000
0000000000191540	ldr	x9, [x9, #0xc18] ; literal pool symbol address: ___stack_chk_guard
0000000000191544	ldr	x9, [x9]
0000000000191548	cmp	x9, x8
000000000019154c	b.ne	0x194f50
0000000000191550	add	sp, sp, #0x8c0
0000000000191554	ldp	x29, x30, [sp, #0x50]
0000000000191558	ldp	x20, x19, [sp, #0x40]
000000000019155c	ldp	x22, x21, [sp, #0x30]
0000000000191560	ldp	x24, x23, [sp, #0x20]
0000000000191564	ldp	x26, x25, [sp, #0x10]
0000000000191568	ldp	x28, x27, [sp], #0x60
000000000019156c	ret
0000000000191570	ldr	x2, [x21, #0x50]
0000000000191574	cbz	x2, 0x191588
0000000000191578	ldr	x1, [x24]
000000000019157c	mov	x0, x28
0000000000191580	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
0000000000191584	b	0x191538
0000000000191588	ldr	x8, [x21]
000000000019158c	ldr	x8, [x8, #0x270]
0000000000191590	mov	x0, x21
0000000000191594	blr	x8
0000000000191598	ldrsb	w8, [x21, #0x77]
000000000019159c	tbnz	w8, #0x1f, 0x1915b8
00000000001915a0	add	x8, x21, #0x60
00000000001915a4	ldr	q0, [x8]
00000000001915a8	str	q0, [sp, #0x730]
00000000001915ac	ldr	x8, [x8, #0x10]
00000000001915b0	str	x8, [sp, #0x740]
00000000001915b4	b	0x1915c4
00000000001915b8	ldp	x1, x2, [x21, #0x60]
00000000001915bc	add	x0, sp, #0x730
00000000001915c0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000001915c4	adrp	x1, 1927 ; 0x918000
00000000001915c8	add	x1, x1, #0xe77 ; literal pool for: "-"
00000000001915cc	add	x0, sp, #0x30
00000000001915d0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001915d4	adrp	x1, 1927 ; 0x918000
00000000001915d8	add	x1, x1, #0xe77 ; literal pool for: "-"
00000000001915dc	add	x0, sp, #0x598
00000000001915e0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001915e4	add	x8, sp, #0x710
00000000001915e8	add	x1, sp, #0x30
00000000001915ec	add	x2, sp, #0x598
00000000001915f0	mov	x0, x21
00000000001915f4	bl	__ZN13SNNamedObject11GetBaseNameERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_
00000000001915f8	ldrsb	w8, [sp, #0x5af]
00000000001915fc	tbz	w8, #0x1f, 0x191608
0000000000191600	ldr	x0, [sp, #0x598]
0000000000191604	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000191608	ldrsb	w8, [sp, #0x47]
000000000019160c	tbz	w8, #0x1f, 0x191618
0000000000191610	ldr	x0, [sp, #0x30]
0000000000191614	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000191618	ldrb	w8, [sp, #0x727]
000000000019161c	sxtb	w9, w8
0000000000191620	ldr	x10, [sp, #0x718]
0000000000191624	cmp	w9, #0x0
0000000000191628	csel	x8, x10, x8, lt
000000000019162c	cbnz	x8, 0x191758
0000000000191630	ldr	x8, [x21, #0x258]
0000000000191634	add	x19, x21, #0x260
0000000000191638	cmp	x8, #0x0
000000000019163c	csel	x8, x19, x8, eq
0000000000191640	ldr	w8, [x8, #0x1c8]
0000000000191644	cmp	w8, #0x67
0000000000191648	b.ne	0x191758
000000000019164c	ldr	x8, [x21]
0000000000191650	ldr	x8, [x8, #0x10]
0000000000191654	mov	x0, x21
0000000000191658	blr	x8
000000000019165c	tbnz	w0, #0x0, 0x191690
0000000000191660	ldr	x8, [x21]
0000000000191664	ldr	x8, [x8, #0xc8]
0000000000191668	mov	x0, x21
000000000019166c	blr	x8
0000000000191670	cbz	w0, 0x191690
0000000000191674	ldr	x8, [x21]
0000000000191678	ldr	x8, [x8, #0x210]
000000000019167c	mov	x0, x21
0000000000191680	blr	x8
0000000000191684	ldr	w8, [x0, #0x50]
0000000000191688	cmn	w8, #0x1
000000000019168c	b.eq	0x191758
0000000000191690	ldrb	w8, [sp, #0x727]
0000000000191694	sxtb	w9, w8
0000000000191698	ldr	x10, [sp, #0x718]
000000000019169c	cmp	w9, #0x0
00000000001916a0	csel	x8, x10, x8, lt
00000000001916a4	cbnz	x8, 0x191758
00000000001916a8	ldr	x8, [x21, #0x258]
00000000001916ac	cmp	x8, #0x0
00000000001916b0	csel	x8, x19, x8, eq
00000000001916b4	add	x1, x8, #0x308
00000000001916b8	add	x0, x21, #0x900
00000000001916bc	bl	__ZN5ccSetaSERKS_
00000000001916c0	mov	x0, x21
00000000001916c4	mov	w1, #0x1
00000000001916c8	bl	__ZN13SNNamedObject7DestroyEb
00000000001916cc	ldr	x8, [x21]
00000000001916d0	ldr	x8, [x8, #0x270]
00000000001916d4	mov	x0, x21
00000000001916d8	blr	x8
00000000001916dc	adrp	x1, 1927 ; 0x918000
00000000001916e0	add	x1, x1, #0xe77 ; literal pool for: "-"
00000000001916e4	add	x0, sp, #0x598
00000000001916e8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001916ec	adrp	x1, 1927 ; 0x918000
00000000001916f0	add	x1, x1, #0xe77 ; literal pool for: "-"
00000000001916f4	add	x0, sp, #0x508
00000000001916f8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001916fc	add	x8, sp, #0x30
0000000000191700	add	x1, sp, #0x598
0000000000191704	add	x2, sp, #0x508
0000000000191708	mov	x0, x21
000000000019170c	bl	__ZN13SNNamedObject11GetBaseNameERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_
0000000000191710	ldrsb	w8, [sp, #0x727]
0000000000191714	tbz	w8, #0x1f, 0x191720
0000000000191718	ldr	x0, [sp, #0x710]
000000000019171c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000191720	ldr	q0, [sp, #0x30]
0000000000191724	str	q0, [sp, #0x710]
0000000000191728	ldr	x8, [sp, #0x40]
000000000019172c	str	x8, [sp, #0x720]
0000000000191730	strb	wzr, [sp, #0x47]
0000000000191734	strb	wzr, [sp, #0x30]
0000000000191738	ldrsb	w8, [sp, #0x51f]
000000000019173c	tbz	w8, #0x1f, 0x191748
0000000000191740	ldr	x0, [sp, #0x508]
0000000000191744	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000191748	ldrsb	w8, [sp, #0x5af]
000000000019174c	tbz	w8, #0x1f, 0x191758
0000000000191750	ldr	x0, [sp, #0x598]
0000000000191754	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000191758	ldrb	w8, [sp, #0x727]
000000000019175c	sxtb	w9, w8
0000000000191760	ldr	x10, [sp, #0x718]
0000000000191764	cmp	w9, #0x0
0000000000191768	csel	x8, x10, x8, lt
000000000019176c	cbz	x8, 0x1917c0
0000000000191770	ldr	x8, [x21]
0000000000191774	ldr	x8, [x8, #0x10]
0000000000191778	mov	x0, x21
000000000019177c	blr	x8
0000000000191780	tbnz	w0, #0x0, 0x1917c0
0000000000191784	ldr	x8, [x21, #0x258]
0000000000191788	add	x9, x21, #0x260
000000000019178c	cmp	x8, #0x0
0000000000191790	csel	x8, x9, x8, eq
0000000000191794	ldr	x9, [x8, #0x558]
0000000000191798	ldr	x8, [x8, #0x550]
000000000019179c	sub	x8, x9, x8
00000000001917a0	lsr	x8, x8, #3
00000000001917a4	cmp	w8, #0x1
00000000001917a8	b.lt	0x1917c0
00000000001917ac	mov	x0, x21
00000000001917b0	bl	__ZNK13SNNamedObject32CheckIfMultiplicativeNameCorrectEv
00000000001917b4	tbnz	w0, #0x0, 0x1917c0
00000000001917b8	mov	w0, #0x4d8
00000000001917bc	bl	__Z16ThrowSNExceptioni
00000000001917c0	add	x8, sp, #0x6f0
00000000001917c4	mov	x0, x21
; ... (truncated 4204 instructions)
```

### `SNNamedObject::NameOrderedSubstituentGroup(std::__1::vector<std::__1::map<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::vector<SNNamedObjectSubstituent*, std::__1::allocator<SNNamedObjectSubstituent*>>, std::__1::less<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>, std::__1::allocator<std::__1::pair<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const, std::__1::vector<SNNamedObjectSubstituent*, std::__1::allocator<SNNamedObjectSubstituent*>>>>>, std::__1::allocator<std::__1::map<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::vector<SNNamedObjectSubstituent*, std::__1::allocator<SNNamedObjectSubstituent*>>, std::__1::less<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>, std::__1::allocator<std::__1::pair<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const, std::__1::vector<SNNamedObjectSubstituent*, std::__1::allocator<SNNamedObjectSubstituent*>>>>>>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&, molecularBaseType)`

- **符号原名**：`__ZN13SNNamedObject27NameOrderedSubstituentGroupERKNSt3__16vectorINS0_3mapINS0_12basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEENS1_IP24SNNamedObjectSubstituentNS6_ISA_EEEENS0_4lessIS8_EENS6_INS0_4pairIKS8_SC_EEEEEENS6_ISJ_EEEERS8_SO_SO_SO_SO_17molecularBaseType`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：3496 行

```asm
00000000001c9620	stp	x28, x27, [sp, #-0x60]!
00000000001c9624	stp	x26, x25, [sp, #0x10]
00000000001c9628	stp	x24, x23, [sp, #0x20]
00000000001c962c	stp	x22, x21, [sp, #0x30]
00000000001c9630	stp	x20, x19, [sp, #0x40]
00000000001c9634	stp	x29, x30, [sp, #0x50]
00000000001c9638	add	x29, sp, #0x50
00000000001c963c	sub	sp, sp, #0x470
00000000001c9640	mov	x28, x7
00000000001c9644	mov	x20, x6
00000000001c9648	str	x5, [sp, #0x58]
00000000001c964c	str	x4, [sp, #0xc0]
00000000001c9650	str	x3, [sp, #0x80]
00000000001c9654	str	x2, [sp, #0x68]
00000000001c9658	mov	x19, x1
00000000001c965c	mov	x26, x0
00000000001c9660	adrp	x8, 2011 ; 0x9a4000
00000000001c9664	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000001c9668	ldr	x8, [x8]
00000000001c966c	stur	x8, [x29, #-0x68]
00000000001c9670	bl	__Z15GetChalcogenSetv
00000000001c9674	str	x0, [sp, #0x70]
00000000001c9678	bl	__ZN10StructName8InstanceEv
00000000001c967c	mov	x21, x0
00000000001c9680	ldr	x8, [x26]
00000000001c9684	ldr	x8, [x8, #0x30]
00000000001c9688	mov	x0, x26
00000000001c968c	blr	x8
00000000001c9690	mov	x1, x0
00000000001c9694	mov	x0, x21
00000000001c9698	bl	__ZN10StructName22GetFunctionalGroupImplE17molecularBaseType
00000000001c969c	str	x0, [sp, #0xc8]
00000000001c96a0	ldp	x9, x8, [x19]
00000000001c96a4	str	x19, [sp, #0xa8]
00000000001c96a8	cmp	x9, x8
00000000001c96ac	b.eq	0x1cc638
00000000001c96b0	add	x22, x26, #0x260
00000000001c96b4	add	x8, sp, #0x390
00000000001c96b8	add	x27, x8, #0x10
00000000001c96bc	add	x8, sp, #0x3a8
00000000001c96c0	add	x8, x8, #0x10
00000000001c96c4	str	x8, [sp, #0x88]
00000000001c96c8	ldr	x8, [sp, #0xc0]
00000000001c96cc	add	x8, x8, #0x8
00000000001c96d0	str	x8, [sp, #0x30]
00000000001c96d4	ldr	x8, [sp, #0x58]
00000000001c96d8	add	x8, x8, #0x8
00000000001c96dc	str	x8, [sp, #0x48]
00000000001c96e0	add	x8, sp, #0x330
00000000001c96e4	add	x10, x8, #0x8
00000000001c96e8	add	x8, sp, #0xf0
00000000001c96ec	add	x8, x8, #0x8
00000000001c96f0	stp	x8, x10, [sp, #0x18]
00000000001c96f4	add	x8, sp, #0x128
00000000001c96f8	add	x8, x8, #0x8
00000000001c96fc	str	x8, [sp, #0x78]
00000000001c9700	str	w28, [sp, #0x94]
00000000001c9704	str	x27, [sp, #0xb0]
00000000001c9708	mov	x19, x9
00000000001c970c	ldr	x21, [x19], #0x8
00000000001c9710	cmp	x21, x19
00000000001c9714	stp	x9, x19, [sp, #0x98]
00000000001c9718	b.eq	0x1cc620
00000000001c971c	ldr	x8, [x21, #0x38]
00000000001c9720	ldr	x23, [x8]
00000000001c9724	ldr	x8, [x23]
00000000001c9728	ldr	x8, [x8, #0x30]
00000000001c972c	mov	x0, x23
00000000001c9730	blr	x8
00000000001c9734	cmp	w28, #0x6d
00000000001c9738	b.ne	0x1c975c
00000000001c973c	cmp	w0, #0x5a
00000000001c9740	b.ne	0x1c9778
00000000001c9744	ldr	x8, [x26]
00000000001c9748	ldr	x8, [x8, #0x10]
00000000001c974c	mov	x0, x26
00000000001c9750	blr	x8
00000000001c9754	tbnz	w0, #0x0, 0x1c9778
00000000001c9758	b	0x1cae28
00000000001c975c	cmp	w0, w28
00000000001c9760	b.ne	0x1cae28
00000000001c9764	ldr	x8, [x26]
00000000001c9768	ldr	x8, [x8, #0x10]
00000000001c976c	mov	x0, x26
00000000001c9770	blr	x8
00000000001c9774	tbnz	w0, #0x0, 0x1cae28
00000000001c9778	stp	xzr, xzr, [x29, #-0x100]
00000000001c977c	stur	xzr, [x29, #-0xf0]
00000000001c9780	str	xzr, [sp, #0x3b0]
00000000001c9784	str	xzr, [sp, #0x3a8]
00000000001c9788	str	xzr, [sp, #0x3b8]
00000000001c978c	str	xzr, [sp, #0x398]
00000000001c9790	str	xzr, [sp, #0x390]
00000000001c9794	str	xzr, [sp, #0x3a0]
00000000001c9798	ldp	x25, x8, [x21, #0x38]
00000000001c979c	cmp	x25, x8
00000000001c97a0	b.eq	0x1c9a70
00000000001c97a4	ldr	x0, [x25]
00000000001c97a8	ldr	x8, [x0]
00000000001c97ac	ldr	x8, [x8, #0x208]
00000000001c97b0	blr	x8
00000000001c97b4	mov	x1, x0
00000000001c97b8	add	x0, sp, #0x330
00000000001c97bc	bl	__ZN5ccSetC1ERKS_
00000000001c97c0	ldr	x8, [x26, #0xc40]
00000000001c97c4	cbnz	x8, 0x1c9818
00000000001c97c8	ldr	x8, [x26, #0x258]
00000000001c97cc	cmp	x8, #0x0
00000000001c97d0	csel	x0, x22, x8, eq
00000000001c97d4	add	x8, sp, #0x2d8
00000000001c97d8	bl	__ZNK15SNParentHydride20GetAllPrincipalAtomsEv
00000000001c97dc	add	x0, sp, #0x2d8
00000000001c97e0	add	x1, sp, #0x330
00000000001c97e4	bl	__ZNK5ccSet10IntersectsERKS_
00000000001c97e8	mov	x24, x0
00000000001c97ec	add	x0, sp, #0x2d8
00000000001c97f0	bl	__ZN5ccSetD1Ev
00000000001c97f4	cbz	w24, 0x1c9818
00000000001c97f8	ldr	x8, [sp, #0x3b0]
00000000001c97fc	ldr	x9, [sp, #0x3b8]
00000000001c9800	cmp	x8, x9
00000000001c9804	b.eq	0x1c98ec
00000000001c9808	ldr	x9, [x25]
00000000001c980c	str	x9, [x8], #0x8
00000000001c9810	str	x8, [sp, #0x3b0]
00000000001c9814	b	0x1c98d0
00000000001c9818	ldr	x8, [sp, #0x398]
00000000001c981c	ldr	x9, [sp, #0x3a0]
00000000001c9820	cmp	x8, x9
00000000001c9824	b.eq	0x1c9838
00000000001c9828	ldr	x9, [x25]
00000000001c982c	str	x9, [x8], #0x8
00000000001c9830	str	x8, [sp, #0x398]
00000000001c9834	b	0x1c98d0
00000000001c9838	ldr	x9, [sp, #0x390]
00000000001c983c	sub	x8, x8, x9
00000000001c9840	asr	x19, x8, #3
00000000001c9844	add	x9, x19, #0x1
00000000001c9848	lsr	x10, x9, #61
00000000001c984c	cbnz	x10, 0x1cc670
00000000001c9850	asr	x10, x8, #2
00000000001c9854	cmp	x10, x9
00000000001c9858	csel	x9, x10, x9, hi
00000000001c985c	mov	x10, #0x7ffffffffffffff8
00000000001c9860	cmp	x8, x10
00000000001c9864	mov	x8, #0x1fffffffffffffff
00000000001c9868	csel	x1, x9, x8, lo
00000000001c986c	cbz	x1, 0x1c987c
00000000001c9870	mov	x0, x27
00000000001c9874	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP24SNNamedObjectSubstituentEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
00000000001c9878	b	0x1c9880
00000000001c987c	mov	x0, #0x0
00000000001c9880	add	x9, x0, x19, lsl #3
00000000001c9884	ldr	x8, [x25]
00000000001c9888	mov	x10, x9
00000000001c988c	str	x8, [x10], #0x8
00000000001c9890	ldr	x8, [sp, #0x398]
00000000001c9894	ldr	x11, [sp, #0x390]
00000000001c9898	cmp	x8, x11
00000000001c989c	b.eq	0x1c98b4
00000000001c98a0	ldr	x12, [x8, #-0x8]!
00000000001c98a4	str	x12, [x9, #-0x8]!
00000000001c98a8	cmp	x8, x11
00000000001c98ac	b.ne	0x1c98a0
00000000001c98b0	ldr	x8, [sp, #0x390]
00000000001c98b4	add	x11, x0, x1, lsl #3
00000000001c98b8	str	x9, [sp, #0x390]
00000000001c98bc	str	x10, [sp, #0x398]
00000000001c98c0	str	x11, [sp, #0x3a0]
00000000001c98c4	cbz	x8, 0x1c98d0
00000000001c98c8	mov	x0, x8
00000000001c98cc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001c98d0	add	x0, sp, #0x330
00000000001c98d4	bl	__ZN5ccSetD1Ev
00000000001c98d8	add	x25, x25, #0x8
00000000001c98dc	ldr	x8, [x21, #0x40]
00000000001c98e0	cmp	x25, x8
00000000001c98e4	b.ne	0x1c97a4
00000000001c98e8	b	0x1c9980
00000000001c98ec	ldr	x9, [sp, #0x3a8]
00000000001c98f0	sub	x8, x8, x9
00000000001c98f4	asr	x19, x8, #3
00000000001c98f8	add	x9, x19, #0x1
00000000001c98fc	lsr	x10, x9, #61
00000000001c9900	cbnz	x10, 0x1cc67c
00000000001c9904	asr	x10, x8, #2
00000000001c9908	cmp	x10, x9
00000000001c990c	csel	x9, x10, x9, hi
00000000001c9910	mov	x10, #0x7ffffffffffffff8
00000000001c9914	cmp	x8, x10
00000000001c9918	mov	x8, #0x1fffffffffffffff
00000000001c991c	csel	x1, x9, x8, lo
00000000001c9920	cbz	x1, 0x1c9930
00000000001c9924	ldr	x0, [sp, #0x88]
00000000001c9928	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP24SNNamedObjectSubstituentEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
00000000001c992c	b	0x1c9934
00000000001c9930	mov	x0, #0x0
00000000001c9934	add	x9, x0, x19, lsl #3
00000000001c9938	ldr	x8, [x25]
00000000001c993c	mov	x10, x9
00000000001c9940	str	x8, [x10], #0x8
00000000001c9944	ldr	x8, [sp, #0x3b0]
00000000001c9948	ldr	x11, [sp, #0x3a8]
00000000001c994c	cmp	x8, x11
00000000001c9950	b.eq	0x1c9968
00000000001c9954	ldr	x12, [x8, #-0x8]!
00000000001c9958	str	x12, [x9, #-0x8]!
00000000001c995c	cmp	x8, x11
00000000001c9960	b.ne	0x1c9954
00000000001c9964	ldr	x8, [sp, #0x3a8]
00000000001c9968	add	x11, x0, x1, lsl #3
00000000001c996c	str	x9, [sp, #0x3a8]
00000000001c9970	str	x10, [sp, #0x3b0]
00000000001c9974	str	x11, [sp, #0x3b8]
00000000001c9978	cbnz	x8, 0x1c98c8
00000000001c997c	b	0x1c98d0
00000000001c9980	ldr	x8, [sp, #0x3a8]
00000000001c9984	ldr	x9, [sp, #0x3b0]
00000000001c9988	str	xzr, [sp, #0x2c8]
00000000001c998c	str	xzr, [sp, #0x2c0]
00000000001c9990	str	xzr, [sp, #0x2d0]
00000000001c9994	cmp	x8, x9
00000000001c9998	b.eq	0x1c9a7c
00000000001c999c	ldr	x8, [x26, #0x258]
00000000001c99a0	cmp	x8, #0x0
00000000001c99a4	csel	x8, x22, x8, eq
00000000001c99a8	ldr	x24, [x8, #0x528]
00000000001c99ac	ldr	x8, [x23]
00000000001c99b0	ldr	x8, [x8, #0x208]
00000000001c99b4	mov	x0, x23
00000000001c99b8	blr	x8
00000000001c99bc	mov	x25, x0
00000000001c99c0	ldr	w0, [x0, #0x54]
00000000001c99c4	tbz	w0, #0x1f, 0x1c99d4
00000000001c99c8	mov	x0, x25
00000000001c99cc	bl	__ZNK5ccSet14CountTotalBitsEv
00000000001c99d0	str	w0, [x25, #0x54]
00000000001c99d4	cmp	w0, #0x1
00000000001c99d8	cset	w3, ne
00000000001c99dc	add	x8, sp, #0x330
00000000001c99e0	add	x2, sp, #0x3a8
00000000001c99e4	mov	x0, x24
00000000001c99e8	mov	x1, x26
00000000001c99ec	bl	__ZNK17SNFunctionalGroup9GetLocantEPK13SNNamedObjectRKNSt3__16vectorIP24SNNamedObjectSubstituentNS3_9allocatorIS6_EEEEb
00000000001c99f0	ldrsb	w8, [sp, #0x2d7]
00000000001c99f4	tbz	w8, #0x1f, 0x1c9a00
00000000001c99f8	ldr	x0, [sp, #0x2c0]
00000000001c99fc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001c9a00	ldr	q0, [sp, #0x330]
00000000001c9a04	str	q0, [sp, #0x2c0]
; ... (truncated 3246 instructions)
```

### `SNNamedObject::Initialize()`

- **符号原名**：`__ZN13SNNamedObject10InitializeEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：3181 行

```asm
00000000001b46b0	stp	x28, x27, [sp, #-0x60]!
00000000001b46b4	stp	x26, x25, [sp, #0x10]
00000000001b46b8	stp	x24, x23, [sp, #0x20]
00000000001b46bc	stp	x22, x21, [sp, #0x30]
00000000001b46c0	stp	x20, x19, [sp, #0x40]
00000000001b46c4	stp	x29, x30, [sp, #0x50]
00000000001b46c8	add	x29, sp, #0x50
00000000001b46cc	mov	w9, #0x2210
00000000001b46d0	adrp	x16, 2032 ; 0x9a4000
00000000001b46d4	ldr	x16, [x16, #0xb50] ; literal pool symbol address: ___chkstk_darwin
00000000001b46d8	blr	x16
00000000001b46dc	sub	sp, sp, #0x2, lsl #12
00000000001b46e0	sub	sp, sp, #0x210
00000000001b46e4	adrp	x8, 2032 ; 0x9a4000
00000000001b46e8	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000001b46ec	ldr	x8, [x8]
00000000001b46f0	stur	x8, [x29, #-0x68]
00000000001b46f4	ldrb	w8, [x0, #0x120]
00000000001b46f8	cbnz	w8, 0x1b6128
00000000001b46fc	mov	x19, x0
00000000001b4700	add	x25, sp, #0x1, lsl #12
00000000001b4704	add	x25, x25, #0x1c0
00000000001b4708	bl	__ZNK13SNNamedObject10GetTimeoutEv
00000000001b470c	bl	__ZN3S2N12CheckTimeoutEPK14csTimeout_Base
00000000001b4710	ldr	x8, [x19]
00000000001b4714	ldr	x8, [x8, #0x100]
00000000001b4718	mov	x0, x19
00000000001b471c	blr	x8
00000000001b4720	str	w0, [x19, #0x44]
00000000001b4724	ldr	x8, [x19]
00000000001b4728	ldr	x8, [x8, #0x1f8]
00000000001b472c	mov	x0, x19
00000000001b4730	blr	x8
00000000001b4734	add	x20, x19, #0x7e0
00000000001b4738	ldr	x8, [x19, #0x8c8]
00000000001b473c	ldr	x9, [x19, #0x8c0]
00000000001b4740	sub	x8, x8, x9
00000000001b4744	lsr	x8, x8, #3
00000000001b4748	subs	w8, w8, #0x1
00000000001b474c	stur	w8, [x29, #-0xc4]
00000000001b4750	b.lt	0x1b4874
00000000001b4754	mov	x22, x0
00000000001b4758	mov	w21, #0x0
00000000001b475c	mov	w26, #0x0
00000000001b4760	adrp	x8, 1957 ; 0x959000
00000000001b4764	ldr	q0, [x8, #0x420]
00000000001b4768	str	q0, [sp, #0x20]
00000000001b476c	adrp	x8, 1957 ; 0x959000
00000000001b4770	ldr	q0, [x8, #0x430]
00000000001b4774	str	q0, [sp, #0x10]
00000000001b4778	add	x23, x19, #0x180
00000000001b477c	tbz	w21, #0x0, 0x1b4788
00000000001b4780	mov	w21, #0x1
00000000001b4784	b	0x1b4798
00000000001b4788	sub	x1, x29, #0xc4
00000000001b478c	mov	x0, x20
00000000001b4790	bl	__Z13ccIsAtomDelocRK10ccMoleculeRKi
00000000001b4794	mov	x21, x0
00000000001b4798	ldr	x8, [x19]
00000000001b479c	ldr	x8, [x8, #0x178]
00000000001b47a0	sub	x1, x29, #0xc4
00000000001b47a4	mov	x0, x19
00000000001b47a8	blr	x8
00000000001b47ac	mov	x1, x0
00000000001b47b0	str	w0, [sp, #0x1490]
00000000001b47b4	ldr	x8, [x22]
00000000001b47b8	ldr	x8, [x8, #0x198]
00000000001b47bc	mov	x0, x22
00000000001b47c0	blr	x8
00000000001b47c4	cbz	x0, 0x1b485c
00000000001b47c8	mov	x24, x0
00000000001b47cc	ldrh	w8, [x0, #0x38]
00000000001b47d0	cbz	w8, 0x1b47e4
00000000001b47d4	ldur	w1, [x29, #-0xc4]
00000000001b47d8	mov	x0, x23
00000000001b47dc	mov	w2, #0x1
00000000001b47e0	bl	__ZN5ccSet6SetMemEib
00000000001b47e4	ldr	w8, [x24, #0x14]
00000000001b47e8	str	w8, [sp, #0x140]
00000000001b47ec	ldr	w27, [x24, #0x30]
00000000001b47f0	cbz	w27, 0x1b4828
00000000001b47f4	bl	__Z11csGetPTablev
00000000001b47f8	ldr	w8, [sp, #0x140]
00000000001b47fc	dup.4s	v0, w8
00000000001b4800	ldr	q1, [sp, #0x20]
00000000001b4804	add.4s	v0, v0, v1
00000000001b4808	ldr	q1, [sp, #0x10]
00000000001b480c	cmhi.4s	v0, v1, v0
00000000001b4810	xtn.4h	v0, v0
00000000001b4814	umaxv.4h	h0, v0
00000000001b4818	fmov	w9, s0
00000000001b481c	tbnz	w9, #0x0, 0x1b4828
00000000001b4820	sub	w8, w8, w27
00000000001b4824	str	w8, [sp, #0x140]
00000000001b4828	add	x0, sp, #0x140
00000000001b482c	bl	__Z34GetHeteroatomStandardBondingNumberRKi
00000000001b4830	mov	x24, x0
00000000001b4834	add	x1, sp, #0x1, lsl #12
00000000001b4838	add	x1, x1, #0x490
00000000001b483c	mov	x0, x22
00000000001b4840	bl	__Z9ccValenceRK10ccMoleculeRKi
00000000001b4844	cbz	w0, 0x1b485c
00000000001b4848	cmp	w24, #0x0
00000000001b484c	ccmp	w0, w24, #0x4, ne
00000000001b4850	ccmp	w27, #0x0, #0x0, ne
00000000001b4854	cset	w8, eq
00000000001b4858	orr	w26, w8, w26
00000000001b485c	ldur	w8, [x29, #-0xc4]
00000000001b4860	sub	w9, w8, #0x1
00000000001b4864	stur	w9, [x29, #-0xc4]
00000000001b4868	cmp	w8, #0x0
00000000001b486c	b.gt	0x1b477c
00000000001b4870	b	0x1b487c
00000000001b4874	mov	w26, #0x0
00000000001b4878	mov	w21, #0x0
00000000001b487c	mov	w8, #0x1
00000000001b4880	strb	w8, [x19, #0x1d8]
00000000001b4884	ldr	x8, [x19]
00000000001b4888	ldr	x9, [x8, #0xc0]
00000000001b488c	sub	x8, x29, #0xe0
00000000001b4890	mov	x0, x19
00000000001b4894	blr	x9
00000000001b4898	ldrsb	w8, [x25, #0xfd7]
00000000001b489c	tbz	w8, #0x1f, 0x1b48a8
00000000001b48a0	ldur	x0, [x29, #-0xe0]
00000000001b48a4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001b48a8	bl	__ZN10StructName8InstanceEv
00000000001b48ac	ldrb	w8, [x0, #0x33b]
00000000001b48b0	cbz	w8, 0x1b58a0
00000000001b48b4	ldr	x8, [x19]
00000000001b48b8	ldr	x8, [x8, #0x10]
00000000001b48bc	mov	x0, x19
00000000001b48c0	blr	x8
00000000001b48c4	cbz	w0, 0x1b492c
00000000001b48c8	ldr	x8, [x19]
00000000001b48cc	ldr	x8, [x8, #0x208]
00000000001b48d0	mov	x0, x19
00000000001b48d4	blr	x8
00000000001b48d8	mov	x22, x0
00000000001b48dc	ldr	w0, [x0, #0x54]
00000000001b48e0	tbz	w0, #0x1f, 0x1b48f0
00000000001b48e4	mov	x0, x22
00000000001b48e8	bl	__ZNK5ccSet14CountTotalBitsEv
00000000001b48ec	str	w0, [x22, #0x54]
00000000001b48f0	cmp	w0, #0x1
00000000001b48f4	b.ne	0x1b58a0
00000000001b48f8	ldr	x8, [x19]
00000000001b48fc	ldr	x8, [x8, #0x220]
00000000001b4900	mov	x0, x19
00000000001b4904	blr	x8
00000000001b4908	mov	w1, #-0x1
00000000001b490c	bl	__ZNK5ccSet7NextMemEi
00000000001b4910	mov	x1, x0
00000000001b4914	ldr	x8, [x19]
00000000001b4918	ldr	x8, [x8, #0x188]
00000000001b491c	mov	x0, x19
00000000001b4920	blr	x8
00000000001b4924	cmp	w0, #0x1
00000000001b4928	b.ne	0x1b58a0
00000000001b492c	sub	x8, x29, #0x100
00000000001b4930	mov	x0, x19
00000000001b4934	bl	__ZNK13SNNamedObject20GetSimpleTrivialNameEv
00000000001b4938	ldrb	w8, [x25, #0xfb7]
00000000001b493c	sxtb	w9, w8
00000000001b4940	ldur	x10, [x29, #-0xf8]
00000000001b4944	cmp	w9, #0x0
00000000001b4948	csel	x8, x10, x8, lt
00000000001b494c	cbz	x8, 0x1b4984
00000000001b4950	add	x8, sp, #0x1, lsl #12
00000000001b4954	add	x8, x8, #0x490
00000000001b4958	mov	x0, x20
00000000001b495c	mov	w1, #0x1
00000000001b4960	bl	__Z22GetNonStandardIsotopesRK10ccMoleculei
00000000001b4964	ldr	w22, [sp, #0x14e0]
00000000001b4968	add	x0, sp, #0x1, lsl #12
00000000001b496c	add	x0, x0, #0x490
00000000001b4970	bl	__ZN5ccSetD1Ev
00000000001b4974	cmn	w22, #0x1
00000000001b4978	b.eq	0x1b4984
00000000001b497c	mov	w0, #0x409
00000000001b4980	bl	__Z16ThrowSNExceptioni
00000000001b4984	ldrb	w8, [x25, #0xfb7]
00000000001b4988	sxtb	w10, w8
00000000001b498c	ldur	x9, [x29, #-0xf8]
00000000001b4990	cmp	w10, #0x0
00000000001b4994	csel	x11, x9, x8, lt
00000000001b4998	cbnz	x11, 0x1b4c44
00000000001b499c	add	x22, sp, #0xe90
00000000001b49a0	str	x22, [sp, #0xe90]
00000000001b49a4	str	x22, [sp, #0xe98]
00000000001b49a8	str	xzr, [sp, #0xea0]
00000000001b49ac	mov	w0, #0x18
00000000001b49b0	bl	0x889298 ; symbol stub for: __Znwm
00000000001b49b4	mov	x23, x0
00000000001b49b8	mov	w8, #0x4
00000000001b49bc	str	w8, [x0, #0x10]
00000000001b49c0	stp	x22, x22, [x0]
00000000001b49c4	str	x0, [sp, #0xe98]
00000000001b49c8	str	x0, [sp, #0xe90]
00000000001b49cc	mov	w8, #0x1
00000000001b49d0	str	x8, [sp, #0xea0]
00000000001b49d4	mov	w0, #0x18
00000000001b49d8	bl	0x889298 ; symbol stub for: __Znwm
00000000001b49dc	mov	x22, x0
00000000001b49e0	str	wzr, [x0, #0x10]
00000000001b49e4	add	x24, sp, #0xe90
00000000001b49e8	stp	x23, x24, [x0]
00000000001b49ec	str	x0, [x23, #0x8]
00000000001b49f0	mov	w8, #0x2
00000000001b49f4	str	x0, [sp, #0xe90]
00000000001b49f8	str	x8, [sp, #0xea0]
00000000001b49fc	cbz	w21, 0x1b4a28
00000000001b4a00	mov	w0, #0x18
00000000001b4a04	bl	0x889298 ; symbol stub for: __Znwm
00000000001b4a08	mov	w8, #0x5
00000000001b4a0c	str	w8, [x0, #0x10]
00000000001b4a10	add	x8, sp, #0xe90
00000000001b4a14	stp	x22, x8, [x0]
00000000001b4a18	str	x0, [x22, #0x8]
00000000001b4a1c	mov	w8, #0x3
00000000001b4a20	str	x0, [sp, #0xe90]
00000000001b4a24	str	x8, [sp, #0xea0]
00000000001b4a28	bl	__ZN10StructName8InstanceEv
00000000001b4a2c	ldr	w1, [x23, #0x10]
00000000001b4a30	bl	__ZN10StructName23GetTrivialNameGeneratorE15trivialNameType
00000000001b4a34	mov	x21, x0
00000000001b4a38	add	x0, sp, #0x1, lsl #12
00000000001b4a3c	add	x0, x0, #0x490
00000000001b4a40	mov	w1, #-0x1
00000000001b4a44	bl	__ZN5ccSetC1Ei
00000000001b4a48	add	x0, sp, #0x140
00000000001b4a4c	mov	w1, #-0x1
00000000001b4a50	bl	__ZN5ccSetC1Ei
00000000001b4a54	add	x4, sp, #0x1, lsl #12
00000000001b4a58	add	x4, x4, #0x490
00000000001b4a5c	add	x5, sp, #0x140
00000000001b4a60	mov	x0, x21
00000000001b4a64	mov	w1, #0x0
00000000001b4a68	mov	x2, x20
00000000001b4a6c	mov	x3, x20
00000000001b4a70	bl	__ZNK22SNTrivialNameGenerator14GetTrivialNameEbRK10ccMoleculeS2_RK5ccSetS5_
00000000001b4a74	mov	x22, x0
00000000001b4a78	add	x0, sp, #0x140
00000000001b4a7c	bl	__ZN5ccSetD1Ev
00000000001b4a80	add	x0, sp, #0x1, lsl #12
00000000001b4a84	add	x0, x0, #0x490
00000000001b4a88	bl	__ZN5ccSetD1Ev
00000000001b4a8c	cbz	x22, 0x1b4b7c
00000000001b4a90	add	x0, sp, #0x1, lsl #12
00000000001b4a94	add	x0, x0, #0x490
; ... (truncated 2931 instructions)
```

### `SNNamedObject::GetNamePrefix()`

- **符号原名**：`__ZN13SNNamedObject13GetNamePrefixEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：2922 行

```asm
00000000001ac974	stp	x28, x27, [sp, #-0x60]!
00000000001ac978	stp	x26, x25, [sp, #0x10]
00000000001ac97c	stp	x24, x23, [sp, #0x20]
00000000001ac980	stp	x22, x21, [sp, #0x30]
00000000001ac984	stp	x20, x19, [sp, #0x40]
00000000001ac988	stp	x29, x30, [sp, #0x50]
00000000001ac98c	add	x29, sp, #0x50
00000000001ac990	sub	sp, sp, #0x510
00000000001ac994	mov	x20, x0
00000000001ac998	mov	x19, x8
00000000001ac99c	adrp	x8, 2040 ; 0x9a4000
00000000001ac9a0	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000001ac9a4	ldr	x8, [x8]
00000000001ac9a8	stur	x8, [x29, #-0x68]
00000000001ac9ac	ldrb	w8, [x0, #0xcb2]
00000000001ac9b0	cbz	w8, 0x1ac9e8
00000000001ac9b4	ldrb	w8, [x20, #0xb52]
00000000001ac9b8	cbz	w8, 0x1acaa4
00000000001ac9bc	ldr	x8, [x20, #0x258]
00000000001ac9c0	add	x9, x20, #0x260
00000000001ac9c4	cmp	x8, #0x0
00000000001ac9c8	csel	x8, x9, x8, eq
00000000001ac9cc	ldr	x8, [x8, #0x528]
00000000001ac9d0	cbz	x8, 0x1acaa4
00000000001ac9d4	ldr	w8, [x8, #0x218]
00000000001ac9d8	cmp	w8, #0x5b
00000000001ac9dc	b.eq	0x1ac9e8
00000000001ac9e0	cmp	w8, #0x58
00000000001ac9e4	b.ne	0x1acaa4
00000000001ac9e8	ldrb	w8, [x20, #0x122]
00000000001ac9ec	cbnz	w8, 0x1ac9f8
00000000001ac9f0	ldrb	w8, [x20, #0xb52]
00000000001ac9f4	cbz	w8, 0x1aca58
00000000001ac9f8	ldrsb	w8, [x20, #0xa7]
00000000001ac9fc	tbnz	w8, #0x1f, 0x1aca18
00000000001aca00	add	x8, x20, #0x90
00000000001aca04	ldr	q0, [x8]
00000000001aca08	str	q0, [x19]
00000000001aca0c	ldr	x8, [x8, #0x10]
00000000001aca10	str	x8, [x19, #0x10]
00000000001aca14	b	0x1ae2e0
00000000001aca18	ldp	x1, x2, [x20, #0x90]
00000000001aca1c	ldur	x8, [x29, #-0x68]
00000000001aca20	adrp	x9, 2040 ; 0x9a4000
00000000001aca24	ldr	x9, [x9, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000001aca28	ldr	x9, [x9]
00000000001aca2c	cmp	x9, x8
00000000001aca30	b.ne	0x1af124
00000000001aca34	mov	x0, x19
00000000001aca38	add	sp, sp, #0x510
00000000001aca3c	ldp	x29, x30, [sp, #0x50]
00000000001aca40	ldp	x20, x19, [sp, #0x40]
00000000001aca44	ldp	x22, x21, [sp, #0x30]
00000000001aca48	ldp	x24, x23, [sp, #0x20]
00000000001aca4c	ldp	x26, x25, [sp, #0x10]
00000000001aca50	ldp	x28, x27, [sp], #0x60
00000000001aca54	b	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000001aca58	ldrsb	w8, [x20, #0xa7]
00000000001aca5c	tbnz	w8, #0x1f, 0x1aca6c
00000000001aca60	and	x8, x8, #0xff
00000000001aca64	cbnz	x8, 0x1ac9f8
00000000001aca68	b	0x1aca74
00000000001aca6c	ldr	x8, [x20, #0x98]
00000000001aca70	cbnz	x8, 0x1ac9f8
00000000001aca74	ldrsb	w8, [x20, #0xd7]
00000000001aca78	tbnz	w8, #0x1f, 0x1aca84
00000000001aca7c	and	x8, x8, #0xff
00000000001aca80	b	0x1aca88
00000000001aca84	ldr	x8, [x20, #0xc8]
00000000001aca88	cbnz	x8, 0x1ac9f8
00000000001aca8c	ldrsb	w8, [x20, #0xa37]
00000000001aca90	tbnz	w8, #0x1f, 0x1aca9c
00000000001aca94	and	x8, x8, #0xff
00000000001aca98	b	0x1acaa0
00000000001aca9c	ldr	x8, [x20, #0xa28]
00000000001acaa0	cbnz	x8, 0x1ac9f8
00000000001acaa4	strb	wzr, [x20, #0xcb2]
00000000001acaa8	ldr	x8, [x20, #0x258]
00000000001acaac	add	x21, x20, #0x260
00000000001acab0	cmp	x8, #0x0
00000000001acab4	csel	x0, x21, x8, eq
00000000001acab8	ldr	x8, [x0]
00000000001acabc	ldr	x8, [x8, #0x190]
00000000001acac0	blr	x8
00000000001acac4	ldr	x8, [x20, #0x258]
00000000001acac8	cmp	x8, #0x0
00000000001acacc	str	x21, [sp, #0x20]
00000000001acad0	csel	x21, x21, x8, eq
00000000001acad4	ldrb	w8, [x21, #0x531]
00000000001acad8	cbnz	w8, 0x1acae4
00000000001acadc	mov	x0, x21
00000000001acae0	bl	__ZNK15SNParentHydride16FindSubstituentsEv
00000000001acae4	ldr	x8, [x21, #0x548]
00000000001acae8	cbz	x8, 0x1acf44
00000000001acaec	str	x19, [sp, #0x8]
00000000001acaf0	bl	__Z15GetChalcogenSetv
00000000001acaf4	bl	__ZN10StructName8InstanceEv
00000000001acaf8	mov	x21, x0
00000000001acafc	ldr	x8, [x20]
00000000001acb00	ldr	x8, [x8, #0x30]
00000000001acb04	mov	x0, x20
00000000001acb08	blr	x8
00000000001acb0c	mov	x1, x0
00000000001acb10	mov	x0, x21
00000000001acb14	bl	__ZN10StructName22GetFunctionalGroupImplE17molecularBaseType
00000000001acb18	str	xzr, [sp, #0x3d8]
00000000001acb1c	str	xzr, [sp, #0x3d0]
00000000001acb20	str	xzr, [sp, #0x3e0]
00000000001acb24	str	xzr, [sp, #0x3c0]
00000000001acb28	str	xzr, [sp, #0x3b8]
00000000001acb2c	str	xzr, [sp, #0x3c8]
00000000001acb30	str	xzr, [sp, #0x3a8]
00000000001acb34	str	xzr, [sp, #0x3a0]
00000000001acb38	str	xzr, [sp, #0x3b0]
00000000001acb3c	ldr	x8, [x20, #0x258]
00000000001acb40	cmp	x8, #0x0
00000000001acb44	ldr	x9, [sp, #0x20]
00000000001acb48	csel	x0, x9, x8, eq
00000000001acb4c	add	x1, sp, #0x3d0
00000000001acb50	add	x2, sp, #0x3b8
00000000001acb54	add	x3, sp, #0x3a0
00000000001acb58	bl	__ZN15SNParentHydride42LoadSubstituentsByAlphabeticalCitationNameERNSt3__16vectorINS0_3mapINS0_12basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEENS1_IP24SNNamedObjectSubstituentNS6_ISA_EEEENS0_4lessIS8_EENS6_INS0_4pairIKS8_SC_EEEEEENS6_ISJ_EEEESM_SM_
00000000001acb5c	add	x25, sp, #0x3f0
00000000001acb60	ldr	x8, [sp, #0x3d0]
00000000001acb64	ldr	x9, [sp, #0x3d8]
00000000001acb68	cmp	x8, x9
00000000001acb6c	b.eq	0x1acd10
00000000001acb70	mov	w10, #0x0
00000000001acb74	mov	w19, #0x0
00000000001acb78	mov	w21, #0x7968
00000000001acb7c	movk	w21, #0x7264, lsl #16
00000000001acb80	mov	w11, #0x6f
00000000001acb84	mov	x12, x8
00000000001acb88	ldr	x13, [x12], #0x8
00000000001acb8c	cmp	x13, x12
00000000001acb90	b.eq	0x1acc28
00000000001acb94	add	x14, x13, #0x20
00000000001acb98	ldrsb	w15, [x13, #0x37]
00000000001acb9c	tbnz	w15, #0x1f, 0x1acbac
00000000001acba0	cmp	w15, #0x5
00000000001acba4	b.eq	0x1acbbc
00000000001acba8	b	0x1acbd4
00000000001acbac	ldr	x15, [x13, #0x28]
00000000001acbb0	cmp	x15, #0x5
00000000001acbb4	b.ne	0x1acbd4
00000000001acbb8	ldr	x14, [x14]
00000000001acbbc	ldr	w15, [x14]
00000000001acbc0	eor	w15, w15, w21
00000000001acbc4	ldrb	w14, [x14, #0x4]
00000000001acbc8	eor	w14, w14, w11
00000000001acbcc	orr	w14, w15, w14
00000000001acbd0	cbz	w14, 0x1acc14
00000000001acbd4	add	w10, w10, #0x1
00000000001acbd8	ldr	x15, [x13, #0x8]
00000000001acbdc	cbz	x15, 0x1acbf0
00000000001acbe0	mov	x14, x15
00000000001acbe4	ldr	x15, [x15]
00000000001acbe8	cbnz	x15, 0x1acbe0
00000000001acbec	b	0x1acc04
00000000001acbf0	ldr	x14, [x13, #0x10]
00000000001acbf4	ldr	x15, [x14]
00000000001acbf8	cmp	x15, x13
00000000001acbfc	mov	x13, x14
00000000001acc00	b.ne	0x1acbf0
00000000001acc04	mov	x13, x14
00000000001acc08	cmp	x14, x12
00000000001acc0c	b.ne	0x1acb94
00000000001acc10	b	0x1acc28
00000000001acc14	ldp	x15, x14, [x13, #0x38]
00000000001acc18	sub	x14, x14, x15
00000000001acc1c	lsr	x14, x14, #3
00000000001acc20	add	w19, w19, w14
00000000001acc24	b	0x1acbd8
00000000001acc28	add	x8, x8, #0x18
00000000001acc2c	cmp	x8, x9
00000000001acc30	b.ne	0x1acb84
00000000001acc34	cmp	w10, #0x1
00000000001acc38	b.ne	0x1acd10
00000000001acc3c	ldr	x8, [x20]
00000000001acc40	ldr	x8, [x8, #0x140]
00000000001acc44	mov	x0, x20
00000000001acc48	blr	x8
00000000001acc4c	tbnz	w0, #0x0, 0x1acd10
00000000001acc50	ldr	x22, [sp, #0x3d0]
00000000001acc54	ldr	x8, [sp, #0x3d8]
00000000001acc58	cmp	x22, x8
00000000001acc5c	b.eq	0x1acd10
00000000001acc60	mov	w23, #0x6f
00000000001acc64	ldr	x8, [x22]
00000000001acc68	add	x9, x8, #0x20
00000000001acc6c	ldrsb	w10, [x8, #0x37]
00000000001acc70	tbnz	w10, #0x1f, 0x1acc80
00000000001acc74	cmp	w10, #0x5
00000000001acc78	b.eq	0x1acc90
00000000001acc7c	b	0x1acca8
00000000001acc80	ldr	x10, [x8, #0x28]
00000000001acc84	cmp	x10, #0x5
00000000001acc88	b.ne	0x1acca8
00000000001acc8c	ldr	x9, [x9]
00000000001acc90	ldr	w10, [x9]
00000000001acc94	eor	w10, w10, w21
00000000001acc98	ldrb	w9, [x9, #0x4]
00000000001acc9c	eor	w9, w9, w23
00000000001acca0	orr	w9, w10, w9
00000000001acca4	cbz	w9, 0x1acd00
00000000001acca8	ldp	x8, x9, [x8, #0x38]
00000000001accac	sub	x24, x9, x8
00000000001accb0	cmp	x24, #0x19
00000000001accb4	b.lo	0x1acd00
00000000001accb8	ldr	x8, [x20]
00000000001accbc	ldr	x8, [x8, #0x158]
00000000001accc0	mov	x0, x20
00000000001accc4	blr	x8
00000000001accc8	asr	x8, x24, #3
00000000001acccc	cmp	x8, w0, sxtw
00000000001accd0	b.ne	0x1acd00
00000000001accd4	ldr	x8, [x20, #0x258]
00000000001accd8	cmp	x8, #0x0
00000000001accdc	ldr	x9, [sp, #0x20]
00000000001acce0	csel	x0, x9, x8, eq
00000000001acce4	ldr	x8, [x0]
00000000001acce8	ldr	x8, [x8, #0x70]
00000000001accec	blr	x8
00000000001accf0	ldr	x8, [x0, #0x10]
00000000001accf4	cmp	x8, #0x0
00000000001accf8	ccmp	w19, #0x0, #0x4, ne
00000000001accfc	b.eq	0x1ae32c
00000000001acd00	add	x22, x22, #0x18
00000000001acd04	ldr	x8, [sp, #0x3d8]
00000000001acd08	cmp	x22, x8
00000000001acd0c	b.ne	0x1acc64
00000000001acd10	str	xzr, [sp, #0x338]
00000000001acd14	str	xzr, [sp, #0x330]
00000000001acd18	str	xzr, [sp, #0x340]
00000000001acd1c	str	xzr, [sp, #0x320]
00000000001acd20	str	xzr, [sp, #0x318]
00000000001acd24	str	xzr, [sp, #0x328]
00000000001acd28	str	xzr, [sp, #0x308]
00000000001acd2c	str	xzr, [sp, #0x300]
00000000001acd30	str	xzr, [sp, #0x310]
00000000001acd34	str	xzr, [sp, #0x2f0]
00000000001acd38	str	xzr, [sp, #0x2e8]
00000000001acd3c	str	xzr, [sp, #0x2f8]
00000000001acd40	str	xzr, [sp, #0x2d8]
00000000001acd44	str	xzr, [sp, #0x2d0]
00000000001acd48	str	xzr, [sp, #0x2e0]
00000000001acd4c	ldr	x8, [sp, #0x3a0]
00000000001acd50	ldr	x9, [sp, #0x3a8]
00000000001acd54	cmp	x8, x9
00000000001acd58	b.eq	0x1acd80
; ... (truncated 2672 instructions)
```

### `SNNamedObject::ForceRecalculationOfLocants()`

- **符号原名**：`__ZN13SNNamedObject27ForceRecalculationOfLocantsEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：1562 行

```asm
00000000001be718	stp	x28, x27, [sp, #-0x60]!
00000000001be71c	stp	x26, x25, [sp, #0x10]
00000000001be720	stp	x24, x23, [sp, #0x20]
00000000001be724	stp	x22, x21, [sp, #0x30]
00000000001be728	stp	x20, x19, [sp, #0x40]
00000000001be72c	stp	x29, x30, [sp, #0x50]
00000000001be730	add	x29, sp, #0x50
00000000001be734	sub	sp, sp, #0x300
00000000001be738	mov	x19, x0
00000000001be73c	ldr	x0, [x0, #0x258]
00000000001be740	bl	__ZN15SNParentHydride26RegenerateNumberingChoicesEv
00000000001be744	ldr	x8, [x19, #0x258]
00000000001be748	add	x25, x19, #0x260
00000000001be74c	cmp	x8, #0x0
00000000001be750	csel	x20, x25, x8, eq
00000000001be754	ldr	x8, [x20]
00000000001be758	ldr	x8, [x8, #0x1c8]
00000000001be75c	mov	x0, x20
00000000001be760	blr	x8
00000000001be764	ldr	x8, [x20, #0x30]
00000000001be768	cbnz	x8, 0x1be774
00000000001be76c	mov	w0, #0x401
00000000001be770	bl	__Z16ThrowSNExceptioni
00000000001be774	sub	x8, x29, #0x70
00000000001be778	stp	xzr, xzr, [x29, #-0x68]
00000000001be77c	add	x26, x8, #0x8
00000000001be780	stur	x26, [x29, #-0x70]
00000000001be784	bl	__ZN10StructName8InstanceEv
00000000001be788	bl	__ZNK10StructName16GetHeteroAtomSetEv
00000000001be78c	mov	x1, x0
00000000001be790	sub	x0, x29, #0xc8
00000000001be794	bl	__ZN5ccSetC1ERKS_
00000000001be798	add	x24, x19, #0x258
00000000001be79c	ldr	x8, [x24]
00000000001be7a0	cmp	x8, #0x0
00000000001be7a4	csel	x20, x25, x8, eq
00000000001be7a8	ldr	x8, [x20]
00000000001be7ac	ldr	x8, [x8, #0x1c8]
00000000001be7b0	mov	x0, x20
00000000001be7b4	blr	x8
00000000001be7b8	ldr	x8, [x20, #0x30]
00000000001be7bc	cmp	x8, #0x1
00000000001be7c0	b.eq	0x1bfd20
00000000001be7c4	ldr	x8, [x24]
00000000001be7c8	cmp	x8, #0x0
00000000001be7cc	csel	x0, x25, x8, eq
00000000001be7d0	ldr	x8, [x0]
00000000001be7d4	ldr	x8, [x8, #0xc8]
00000000001be7d8	blr	x8
00000000001be7dc	mov	x20, x0
00000000001be7e0	ldr	x8, [x19]
00000000001be7e4	ldr	x8, [x8, #0x20]
00000000001be7e8	mov	x0, x19
00000000001be7ec	blr	x8
00000000001be7f0	mov	w1, #0x0
00000000001be7f4	bl	__ZNK10ccMolecule11GetRingInfoEN10ccRingInfo14PerceptionTypeE
00000000001be7f8	add	x0, x0, #0x318
00000000001be7fc	ldr	x8, [x24]
00000000001be800	cmp	x8, #0x0
00000000001be804	csel	x8, x25, x8, eq
00000000001be808	add	x1, x8, #0x308
00000000001be80c	add	x8, sp, #0x230
00000000001be810	bl	__ZNK5ccSetanERKS_
00000000001be814	ldr	w21, [sp, #0x280]
00000000001be818	add	x0, sp, #0x230
00000000001be81c	bl	__ZN5ccSetD1Ev
00000000001be820	tbz	w20, #0x0, 0x1bea08
00000000001be824	add	x8, sp, #0x120
00000000001be828	stp	xzr, xzr, [sp, #0x128]
00000000001be82c	add	x22, x8, #0x8
00000000001be830	str	x22, [sp, #0x120]
00000000001be834	cmn	w21, #0x1
00000000001be838	b.eq	0x1be84c
00000000001be83c	add	x0, sp, #0x120
00000000001be840	mov	x1, #0x0
00000000001be844	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000001be848	b	0x1bea00
00000000001be84c	ldr	x8, [x24]
00000000001be850	cmp	x8, #0x0
00000000001be854	csel	x8, x25, x8, eq
00000000001be858	add	x0, x8, #0x308
00000000001be85c	mov	w1, #-0x1
00000000001be860	bl	__ZNK5ccSet7NextMemEi
00000000001be864	mov	x20, x0
00000000001be868	mov	w23, #0x0
00000000001be86c	mov	w28, #0x0
00000000001be870	adrp	x21, 2022 ; 0x9a4000
00000000001be874	ldr	x21, [x21, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000001be878	cmn	w20, #0x1
00000000001be87c	b.eq	0x1be9ec
00000000001be880	ldr	x8, [x19]
00000000001be884	ldr	x8, [x8, #0x20]
00000000001be888	mov	x0, x19
00000000001be88c	blr	x8
00000000001be890	mov	w1, #0x0
00000000001be894	bl	__ZNK10ccMolecule11GetRingInfoEN10ccRingInfo14PerceptionTypeE
00000000001be898	mov	x1, x20
00000000001be89c	bl	__ZNK10ccRingInfo14GetAtomsRBlockEi
00000000001be8a0	str	w0, [sp, #0xc0]
00000000001be8a4	ldr	x11, [sp, #0x128]
00000000001be8a8	cbz	x11, 0x1be8f0
00000000001be8ac	mov	x12, x22
00000000001be8b0	mov	x8, x11
00000000001be8b4	mov	x9, x12
00000000001be8b8	ldr	w10, [x11, #0x1c]
00000000001be8bc	add	x11, x11, #0x8
00000000001be8c0	cmp	w10, w0
00000000001be8c4	csel	x11, x11, x8, lt
00000000001be8c8	csel	x12, x12, x8, lt
00000000001be8cc	ldr	x11, [x11]
00000000001be8d0	cbnz	x11, 0x1be8b0
00000000001be8d4	cmp	x12, x22
00000000001be8d8	b.eq	0x1be8f0
00000000001be8dc	cmp	w10, w0
00000000001be8e0	csel	x8, x9, x8, lt
00000000001be8e4	ldr	w8, [x8, #0x1c]
00000000001be8e8	cmp	w0, w8
00000000001be8ec	b.ge	0x1be99c
00000000001be8f0	ldr	x8, [x19]
00000000001be8f4	ldr	x8, [x8, #0x20]
00000000001be8f8	mov	x0, x19
00000000001be8fc	blr	x8
00000000001be900	mov	w1, #0x0
00000000001be904	bl	__ZNK10ccMolecule11GetRingInfoEN10ccRingInfo14PerceptionTypeE
00000000001be908	ldr	w1, [sp, #0xc0]
00000000001be90c	add	x8, sp, #0x230
00000000001be910	bl	__ZNK10ccRingInfo15GetRBlocksAtomsEi
00000000001be914	ldr	x8, [x24]
00000000001be918	cmp	x8, #0x0
00000000001be91c	csel	x8, x25, x8, eq
00000000001be920	add	x1, x8, #0x3b8
00000000001be924	add	x0, sp, #0x1d8
00000000001be928	bl	__ZN5ccSetC1ERKS_
00000000001be92c	tbnz	w28, #0x0, 0x1be954
00000000001be930	add	x8, sp, #0x180
00000000001be934	add	x0, sp, #0x1d8
00000000001be938	add	x1, sp, #0x230
00000000001be93c	bl	__ZNK5ccSetanERKS_
00000000001be940	ldr	w27, [sp, #0x1d0]
00000000001be944	add	x0, sp, #0x180
00000000001be948	bl	__ZN5ccSetD1Ev
00000000001be94c	cmn	w27, #0x1
00000000001be950	b.eq	0x1be9bc
00000000001be954	ldr	w0, [sp, #0x284]
00000000001be958	tbz	w0, #0x1f, 0x1be968
00000000001be95c	add	x0, sp, #0x230
00000000001be960	bl	__ZNK5ccSet14CountTotalBitsEv
00000000001be964	str	w0, [sp, #0x284]
00000000001be968	mov	w27, #0x0
00000000001be96c	cmp	w0, #0xa
00000000001be970	cset	w23, gt
00000000001be974	mov	w28, #0x1
00000000001be978	add	x0, sp, #0x1d8
00000000001be97c	bl	__ZN5ccSetD1Ev
00000000001be980	add	x0, sp, #0x230
00000000001be984	bl	__ZN5ccSetD1Ev
00000000001be988	tbz	w28, #0x0, 0x1be998
00000000001be98c	mov	w28, #0x1
00000000001be990	cbnz	w27, 0x1be99c
00000000001be994	b	0x1be9ec
00000000001be998	mov	w28, #0x0
00000000001be99c	ldr	x8, [x24]
00000000001be9a0	cmp	x8, #0x0
00000000001be9a4	csel	x8, x25, x8, eq
00000000001be9a8	add	x0, x8, #0x308
00000000001be9ac	mov	x1, x20
00000000001be9b0	bl	__ZNK5ccSet7NextMemEi
00000000001be9b4	mov	x20, x0
00000000001be9b8	b	0x1be878
00000000001be9bc	add	x8, sp, #0xc0
00000000001be9c0	str	x8, [sp, #0x180]
00000000001be9c4	add	x0, sp, #0x120
00000000001be9c8	add	x1, sp, #0xc0
00000000001be9cc	add	x3, sp, #0x180
00000000001be9d0	add	x4, sp, #0x68
00000000001be9d4	mov	x2, x21
00000000001be9d8	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
00000000001be9dc	mov	w28, #0x0
00000000001be9e0	mov	w27, #0x1
00000000001be9e4	str	w27, [x0, #0x20]
00000000001be9e8	b	0x1be978
00000000001be9ec	ldr	x1, [sp, #0x128]
00000000001be9f0	add	x0, sp, #0x120
00000000001be9f4	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000001be9f8	tbz	w28, #0x0, 0x1bea08
00000000001be9fc	tbz	w23, #0x0, 0x1bea08
00000000001bea00	mov	w27, #0x0
00000000001bea04	b	0x1bed5c
00000000001bea08	ldr	x8, [x24]
00000000001bea0c	cmp	x8, #0x0
00000000001bea10	csel	x8, x25, x8, eq
00000000001bea14	ldr	w9, [x8, #0x408]
00000000001bea18	cmn	w9, #0x1
00000000001bea1c	b.eq	0x1bed58
00000000001bea20	add	x0, x8, #0x3b8
00000000001bea24	mov	w1, #-0x1
00000000001bea28	bl	__ZNK5ccSet7NextMemEi
00000000001bea2c	add	x21, sp, #0x17c
00000000001bea30	adrp	x20, 2022 ; 0x9a4000
00000000001bea34	ldr	x20, [x20, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000001bea38	mov	w22, #0x1
00000000001bea3c	str	w0, [sp, #0x17c]
00000000001bea40	cmn	w0, #0x1
00000000001bea44	b.eq	0x1beafc
00000000001bea48	ldur	x11, [x29, #-0x68]
00000000001bea4c	cbz	x11, 0x1bea94
00000000001bea50	mov	x12, x26
00000000001bea54	mov	x8, x11
00000000001bea58	mov	x9, x12
00000000001bea5c	ldr	w10, [x11, #0x1c]
00000000001bea60	add	x11, x11, #0x8
00000000001bea64	cmp	w10, w0
00000000001bea68	csel	x11, x11, x8, lt
00000000001bea6c	csel	x12, x12, x8, lt
00000000001bea70	ldr	x11, [x11]
00000000001bea74	cbnz	x11, 0x1bea54
00000000001bea78	cmp	x12, x26
00000000001bea7c	b.eq	0x1bea94
00000000001bea80	cmp	w10, w0
00000000001bea84	csel	x8, x9, x8, lt
00000000001bea88	ldr	w8, [x8, #0x1c]
00000000001bea8c	cmp	w0, w8
00000000001bea90	b.ge	0x1bead0
00000000001bea94	str	x21, [sp, #0x230]
00000000001bea98	sub	x0, x29, #0x70
00000000001bea9c	add	x1, sp, #0x17c
00000000001beaa0	add	x3, sp, #0x230
00000000001beaa4	add	x4, sp, #0x1d8
00000000001beaa8	mov	x2, x20
00000000001beaac	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
00000000001beab0	str	w22, [x0, #0x20]
00000000001beab4	ldr	x8, [x24]
00000000001beab8	cmp	x8, #0x0
00000000001beabc	csel	x8, x25, x8, eq
00000000001beac0	add	x0, x8, #0x3b8
00000000001beac4	ldr	w1, [sp, #0x17c]
00000000001beac8	bl	__ZNK5ccSet7NextMemEi
00000000001beacc	b	0x1bea3c
00000000001bead0	str	x21, [sp, #0x230]
00000000001bead4	sub	x0, x29, #0x70
00000000001bead8	add	x1, sp, #0x17c
00000000001beadc	add	x3, sp, #0x230
00000000001beae0	add	x4, sp, #0x1d8
00000000001beae4	mov	x2, x20
00000000001beae8	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
00000000001beaec	ldr	w8, [x0, #0x20]
00000000001beaf0	add	w8, w8, #0x1
00000000001beaf4	str	w8, [x0, #0x20]
00000000001beaf8	b	0x1beab4
00000000001beafc	ldr	x0, [x24]
; ... (truncated 1312 instructions)
```

### `SNNamedObject::NeedParens(SNNamedObjectSubstituent*, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, bool const&, bool const&, int const&, bool const&) const`

- **符号原名**：`__ZNK13SNNamedObject10NeedParensEP24SNNamedObjectSubstituentRKNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEERKbSC_RKiSC_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：1541 行

```asm
00000000001c78fc	sub	sp, sp, #0x180
00000000001c7900	stp	x28, x27, [sp, #0x120]
00000000001c7904	stp	x26, x25, [sp, #0x130]
00000000001c7908	stp	x24, x23, [sp, #0x140]
00000000001c790c	stp	x22, x21, [sp, #0x150]
00000000001c7910	stp	x20, x19, [sp, #0x160]
00000000001c7914	stp	x29, x30, [sp, #0x170]
00000000001c7918	add	x29, sp, #0x170
00000000001c791c	mov	x26, x6
00000000001c7920	str	x5, [sp, #0x20]
00000000001c7924	mov	x28, x4
00000000001c7928	str	x3, [sp, #0x30]
00000000001c792c	mov	x20, x2
00000000001c7930	mov	x19, x1
00000000001c7934	mov	x27, x0
00000000001c7938	ldr	x8, [x1]
00000000001c793c	ldr	x8, [x8, #0x20]
00000000001c7940	mov	x0, x1
00000000001c7944	blr	x8
00000000001c7948	mov	x24, x0
00000000001c794c	ldr	x8, [x19, #0x258]
00000000001c7950	add	x23, x19, #0x260
00000000001c7954	cmp	x8, #0x0
00000000001c7958	csel	x8, x23, x8, eq
00000000001c795c	ldr	x8, [x8, #0x528]
00000000001c7960	str	x8, [sp, #0x28]
00000000001c7964	adrp	x25, 1873 ; 0x918000
00000000001c7968	add	x25, x25, #0xe77 ; literal pool for: "-"
00000000001c796c	sub	x0, x29, #0x88
00000000001c7970	mov	x1, x25
00000000001c7974	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001c7978	sub	x0, x29, #0xa0
00000000001c797c	mov	x1, x25
00000000001c7980	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001c7984	sub	x8, x29, #0x70
00000000001c7988	sub	x1, x29, #0x88
00000000001c798c	sub	x2, x29, #0xa0
00000000001c7990	mov	x0, x19
00000000001c7994	bl	__ZN13SNNamedObject11GetBaseNameERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_
00000000001c7998	ldursb	w8, [x29, #-0x89]
00000000001c799c	tbz	w8, #0x1f, 0x1c79a8
00000000001c79a0	ldur	x0, [x29, #-0xa0]
00000000001c79a4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001c79a8	ldursb	w8, [x29, #-0x71]
00000000001c79ac	tbz	w8, #0x1f, 0x1c79b8
00000000001c79b0	ldur	x0, [x29, #-0x88]
00000000001c79b4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001c79b8	ldr	x8, [x19]
00000000001c79bc	ldr	x9, [x8, #0x28]
00000000001c79c0	sub	x8, x29, #0x88
00000000001c79c4	mov	x0, x19
00000000001c79c8	mov	w1, #0x0
00000000001c79cc	mov	x2, #0x0
00000000001c79d0	mov	x3, #0x0
00000000001c79d4	mov	x4, #0x0
00000000001c79d8	blr	x9
00000000001c79dc	sub	x8, x29, #0xa0
00000000001c79e0	mov	x0, x19
00000000001c79e4	bl	__ZN13SNNamedObject13GetNamePrefixEv
00000000001c79e8	ldr	x8, [x19]
00000000001c79ec	ldr	x8, [x8, #0x140]
00000000001c79f0	mov	x0, x19
00000000001c79f4	blr	x8
00000000001c79f8	str	w0, [sp, #0x14]
00000000001c79fc	bl	__ZN10StructName8InstanceEv
00000000001c7a00	mov	x25, x0
00000000001c7a04	ldr	x8, [x19]
00000000001c7a08	ldr	x8, [x8, #0x30]
00000000001c7a0c	mov	x0, x19
00000000001c7a10	blr	x8
00000000001c7a14	mov	x1, x0
00000000001c7a18	mov	x0, x25
00000000001c7a1c	bl	__ZN10StructName22GetFunctionalGroupImplE17molecularBaseType
00000000001c7a20	str	x0, [sp, #0x18]
00000000001c7a24	bl	__ZN10StructName8InstanceEv
00000000001c7a28	mov	x25, x0
00000000001c7a2c	ldr	x8, [x19]
00000000001c7a30	ldr	x8, [x8, #0xa8]
00000000001c7a34	mov	x0, x19
00000000001c7a38	blr	x8
00000000001c7a3c	ldr	x8, [x0]
00000000001c7a40	ldr	x8, [x8, #0x30]
00000000001c7a44	blr	x8
00000000001c7a48	mov	x1, x0
00000000001c7a4c	mov	x0, x25
00000000001c7a50	bl	__ZN10StructName22GetFunctionalGroupImplE17molecularBaseType
00000000001c7a54	ldrb	w21, [x28]
00000000001c7a58	cmp	w21, #0x0
00000000001c7a5c	cset	w28, ne
00000000001c7a60	ldr	x8, [sp, #0x30]
00000000001c7a64	ldrb	w8, [x8]
00000000001c7a68	cbz	w8, 0x1c7a9c
00000000001c7a6c	ldr	x8, [x19]
00000000001c7a70	ldr	x8, [x8, #0xf0]
00000000001c7a74	mov	x0, x19
00000000001c7a78	blr	x8
00000000001c7a7c	cmp	w21, #0x0
00000000001c7a80	cset	w8, ne
00000000001c7a84	orr	w28, w0, w8
00000000001c7a88	ldr	x8, [sp, #0x30]
00000000001c7a8c	ldrb	w8, [x8]
00000000001c7a90	cbz	w8, 0x1c7a9c
00000000001c7a94	mov	w11, #0x0
00000000001c7a98	b	0x1c7ab8
00000000001c7a9c	ldrb	w8, [x20, #0x17]
00000000001c7aa0	sxtb	w9, w8
00000000001c7aa4	ldr	x10, [x20, #0x8]
00000000001c7aa8	cmp	w9, #0x0
00000000001c7aac	csel	x8, x10, x8, lt
00000000001c7ab0	cbz	x8, 0x1c7b18
00000000001c7ab4	mov	w11, #0x1
00000000001c7ab8	ldurb	w8, [x29, #-0x71]
00000000001c7abc	sxtb	w9, w8
00000000001c7ac0	cmp	w9, #0x0
00000000001c7ac4	ldp	x10, x9, [x29, #-0x88]
00000000001c7ac8	csel	x25, x9, x8, lt
00000000001c7acc	sub	x8, x29, #0x88
00000000001c7ad0	csel	x21, x10, x8, lt
00000000001c7ad4	cmp	x25, #0x1
00000000001c7ad8	b.lt	0x1c7c0c
00000000001c7adc	str	w11, [sp, #0x8]
00000000001c7ae0	add	x22, x21, x25
00000000001c7ae4	mov	x2, x25
00000000001c7ae8	mov	x0, x21
00000000001c7aec	mov	w1, #0x2d
00000000001c7af0	bl	0x889670 ; symbol stub for: _memchr
00000000001c7af4	cbz	x0, 0x1c7c0c
00000000001c7af8	ldrb	w8, [x0]
00000000001c7afc	cmp	w8, #0x2d
00000000001c7b00	b.eq	0x1c7b84
00000000001c7b04	add	x0, x0, #0x1
00000000001c7b08	sub	x2, x22, x0
00000000001c7b0c	cmp	x2, #0x1
00000000001c7b10	b.ge	0x1c7aec
00000000001c7b14	b	0x1c7c0c
00000000001c7b18	ldr	x8, [x19, #0x258]
00000000001c7b1c	cmp	x8, #0x0
00000000001c7b20	csel	x8, x23, x8, eq
00000000001c7b24	ldr	x8, [x8, #0x528]
00000000001c7b28	cbz	x8, 0x1c7c0c
00000000001c7b2c	ldr	x9, [x8, #0x240]
00000000001c7b30	ldr	x8, [x8, #0x238]
00000000001c7b34	sub	x8, x9, x8
00000000001c7b38	asr	x8, x8, #3
00000000001c7b3c	mov	x9, #0x4ec5
00000000001c7b40	movk	x9, #0xc4ec, lsl #16
00000000001c7b44	movk	x9, #0xec4e, lsl #32
00000000001c7b48	movk	x9, #0x4ec4, lsl #48
00000000001c7b4c	mul	x8, x8, x9
00000000001c7b50	cmp	x8, #0x2
00000000001c7b54	b.lo	0x1c7c0c
00000000001c7b58	ldr	x8, [x27, #0x258]
00000000001c7b5c	add	x9, x27, #0x260
00000000001c7b60	cmp	x8, #0x0
00000000001c7b64	csel	x8, x9, x8, eq
00000000001c7b68	ldr	x9, [x8, #0x558]
00000000001c7b6c	ldr	x8, [x8, #0x550]
00000000001c7b70	sub	x8, x9, x8
00000000001c7b74	lsr	x8, x8, #3
00000000001c7b78	cmp	w8, #0x1
00000000001c7b7c	b.ge	0x1c7ab4
00000000001c7b80	b	0x1c7c0c
00000000001c7b84	sub	x8, x0, x21
00000000001c7b88	cmp	x0, x22
00000000001c7b8c	mov	x9, #-0x1
00000000001c7b90	ccmp	x8, x9, #0x4, ne
00000000001c7b94	cset	w8, eq
00000000001c7b98	ldr	w9, [sp, #0x8]
00000000001c7b9c	orr	w9, w9, w8
00000000001c7ba0	tbz	w9, #0x0, 0x1c7bb0
00000000001c7ba4	eor	w8, w8, #0x1
00000000001c7ba8	orr	w28, w8, w28
00000000001c7bac	b	0x1c7c0c
00000000001c7bb0	mov	x0, x21
00000000001c7bb4	mov	w28, #0x1
00000000001c7bb8	cbz	x25, 0x1c7bec
00000000001c7bbc	mov	w1, #0x3c
00000000001c7bc0	mov	x2, x25
00000000001c7bc4	bl	0x889670 ; symbol stub for: _memchr
00000000001c7bc8	cbz	x0, 0x1c7bec
00000000001c7bcc	ldrb	w8, [x0]
00000000001c7bd0	cmp	w8, #0x3c
00000000001c7bd4	b.eq	0x1c7bf4
00000000001c7bd8	add	x0, x0, #0x1
00000000001c7bdc	sub	x25, x22, x0
00000000001c7be0	cmp	x25, #0x1
00000000001c7be4	b.ge	0x1c7bb8
00000000001c7be8	b	0x1c7c0c
00000000001c7bec	mov	w28, #0x1
00000000001c7bf0	b	0x1c7c0c
00000000001c7bf4	mov	w8, #0x1
00000000001c7bf8	cmp	x0, x21
00000000001c7bfc	cset	w9, eq
00000000001c7c00	eor	w9, w9, #0x1
00000000001c7c04	cmp	x0, x22
00000000001c7c08	csel	w28, w8, w9, eq
00000000001c7c0c	ldr	x8, [sp, #0x28]
00000000001c7c10	cbz	x8, 0x1c7cb0
00000000001c7c14	ldr	x8, [x19, #0x258]
00000000001c7c18	cmp	x8, #0x0
00000000001c7c1c	csel	x8, x23, x8, eq
00000000001c7c20	ldr	x0, [x8, #0x528]
00000000001c7c24	ldr	x8, [x0, #0x240]
00000000001c7c28	ldr	x9, [x0, #0x238]
00000000001c7c2c	sub	x8, x8, x9
00000000001c7c30	cmp	x8, #0x68
00000000001c7c34	b.ne	0x1c7c68
00000000001c7c38	mov	x1, x19
00000000001c7c3c	bl	__ZNK17SNFunctionalGroup26NameBaseGroupAsSubstituentERK13SNNamedObject
00000000001c7c40	tbnz	w0, #0x0, 0x1c7c68
00000000001c7c44	ldr	x8, [x19, #0x258]
00000000001c7c48	cmp	x8, #0x0
00000000001c7c4c	csel	x8, x23, x8, eq
00000000001c7c50	ldr	x8, [x8, #0x528]
00000000001c7c54	ldr	x8, [x8, #0x238]
00000000001c7c58	add	x1, x8, #0x8
00000000001c7c5c	mov	x0, x19
00000000001c7c60	bl	__ZNK13SNNamedObject15IsPrincipalAtomERKi
00000000001c7c64	orr	w28, w0, w28
00000000001c7c68	ldr	x8, [x19, #0x258]
00000000001c7c6c	cmp	x8, #0x0
00000000001c7c70	csel	x8, x23, x8, eq
00000000001c7c74	ldr	x8, [x8, #0x528]
00000000001c7c78	ldrb	w9, [x8, #0x19]
00000000001c7c7c	cbnz	w9, 0x1c7cc8
00000000001c7c80	ldrb	w9, [x20, #0x17]
00000000001c7c84	sxtb	w10, w9
00000000001c7c88	ldr	x11, [x20, #0x8]
00000000001c7c8c	cmp	w10, #0x0
00000000001c7c90	csel	x9, x11, x9, lt
00000000001c7c94	cbz	x9, 0x1c7ca8
00000000001c7c98	ldr	x9, [x8, #0x238]
00000000001c7c9c	ldr	x8, [x8, #0x240]
00000000001c7ca0	cmp	x9, x8
00000000001c7ca4	b.eq	0x1c7cc8
00000000001c7ca8	tbz	w28, #0x0, 0x1c7de4
00000000001c7cac	b	0x1c7fbc
00000000001c7cb0	ldrb	w8, [x20, #0x17]
00000000001c7cb4	sxtb	w9, w8
00000000001c7cb8	ldr	x10, [x20, #0x8]
00000000001c7cbc	cmp	w9, #0x0
00000000001c7cc0	csel	x8, x10, x8, lt
00000000001c7cc4	cbz	x8, 0x1c7ca8
00000000001c7cc8	ldurb	w8, [x29, #-0x59]
00000000001c7ccc	sxtb	w9, w8
00000000001c7cd0	cmp	w9, #0x0
00000000001c7cd4	ldp	x10, x9, [x29, #-0x70]
00000000001c7cd8	csel	x9, x9, x8, lt
00000000001c7cdc	sub	x8, x29, #0x70
00000000001c7ce0	csel	x8, x10, x8, lt
; ... (truncated 1291 instructions)
```

### `SNNamedObject::GetBaseNameIsotopeDescriptor()`

- **符号原名**：`__ZN13SNNamedObject28GetBaseNameIsotopeDescriptorEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：1363 行

```asm
00000000001c4684	stp	x28, x27, [sp, #-0x60]!
00000000001c4688	stp	x26, x25, [sp, #0x10]
00000000001c468c	stp	x24, x23, [sp, #0x20]
00000000001c4690	stp	x22, x21, [sp, #0x30]
00000000001c4694	stp	x20, x19, [sp, #0x40]
00000000001c4698	stp	x29, x30, [sp, #0x50]
00000000001c469c	add	x29, sp, #0x50
00000000001c46a0	mov	w9, #0x11a0
00000000001c46a4	adrp	x16, 2016 ; 0x9a4000
00000000001c46a8	ldr	x16, [x16, #0xb50] ; literal pool symbol address: ___chkstk_darwin
00000000001c46ac	blr	x16
00000000001c46b0	sub	sp, sp, #0x1, lsl #12
00000000001c46b4	sub	sp, sp, #0x1a0
00000000001c46b8	mov	x20, x0
00000000001c46bc	mov	x19, x8
00000000001c46c0	add	x25, x0, #0x108
00000000001c46c4	ldrsb	w8, [x0, #0x11f]
00000000001c46c8	tbnz	w8, #0x1f, 0x1c46d4
00000000001c46cc	cbnz	w8, 0x1c583c
00000000001c46d0	b	0x1c4708
00000000001c46d4	ldr	x2, [x20, #0x110]
00000000001c46d8	cbz	x2, 0x1c4708
00000000001c46dc	ldr	x1, [x25]
00000000001c46e0	mov	x0, x19
00000000001c46e4	add	sp, sp, #0x1, lsl #12
00000000001c46e8	add	sp, sp, #0x1a0
00000000001c46ec	ldp	x29, x30, [sp, #0x50]
00000000001c46f0	ldp	x20, x19, [sp, #0x40]
00000000001c46f4	ldp	x22, x21, [sp, #0x30]
00000000001c46f8	ldp	x24, x23, [sp, #0x20]
00000000001c46fc	ldp	x26, x25, [sp, #0x10]
00000000001c4700	ldp	x28, x27, [sp], #0x60
00000000001c4704	b	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000001c4708	ldr	x8, [x20]
00000000001c470c	ldr	x8, [x8, #0xc8]
00000000001c4710	mov	x0, x20
00000000001c4714	blr	x8
00000000001c4718	cbz	w0, 0x1c4730
00000000001c471c	ldr	x8, [x20]
00000000001c4720	ldr	x8, [x8, #0x10]
00000000001c4724	mov	x0, x20
00000000001c4728	blr	x8
00000000001c472c	cbz	w0, 0x1c5834
00000000001c4730	ldr	w8, [x20, #0x1d0]
00000000001c4734	cmn	w8, #0x1
00000000001c4738	b.eq	0x1c5834
00000000001c473c	ldr	x8, [x20]
00000000001c4740	ldr	x8, [x8, #0x10]
00000000001c4744	mov	x0, x20
00000000001c4748	blr	x8
00000000001c474c	cbz	w0, 0x1c47c8
00000000001c4750	ldr	x8, [x20, #0x258]
00000000001c4754	add	x21, x20, #0x260
00000000001c4758	cmp	x8, #0x0
00000000001c475c	csel	x8, x21, x8, eq
00000000001c4760	ldr	x8, [x8, #0x528]
00000000001c4764	cbz	x8, 0x1c47c8
00000000001c4768	ldr	x8, [x20]
00000000001c476c	ldr	x8, [x8, #0x30]
00000000001c4770	mov	x0, x20
00000000001c4774	blr	x8
00000000001c4778	cmp	w0, #0x5e
00000000001c477c	b.ne	0x1c47c8
00000000001c4780	ldr	x8, [x20, #0x258]
00000000001c4784	cmp	x8, #0x0
00000000001c4788	csel	x0, x21, x8, eq
00000000001c478c	add	x8, sp, #0x2e0
00000000001c4790	bl	__ZNK15SNParentHydride20GetAllPrincipalAtomsEv
00000000001c4794	ldr	x8, [x20]
00000000001c4798	ldr	x8, [x8, #0x20]
00000000001c479c	mov	x0, x20
00000000001c47a0	blr	x8
00000000001c47a4	add	x2, sp, #0x2e0
00000000001c47a8	mov	x8, x19
00000000001c47ac	mov	x1, x20
00000000001c47b0	mov	x3, #0x0
00000000001c47b4	mov	x4, #0x0
00000000001c47b8	bl	__Z16GetIsotopeStringRK10ccMoleculePK13SNNamedObjectPK5ccSetS7_S7_
00000000001c47bc	add	x0, sp, #0x2e0
00000000001c47c0	bl	__ZN5ccSetD1Ev
00000000001c47c4	b	0x1c584c
00000000001c47c8	add	x22, x20, #0x180
00000000001c47cc	add	x21, x20, #0x7e0
00000000001c47d0	add	x8, sp, #0x2e0
00000000001c47d4	mov	x0, x21
00000000001c47d8	mov	w1, #0x1
00000000001c47dc	mov	w2, #0x0
00000000001c47e0	bl	__ZNK10ccMolecule14GetAtomsOfTypeEib
00000000001c47e4	sub	x8, x29, #0xb8
00000000001c47e8	add	x1, sp, #0x2e0
00000000001c47ec	mov	x0, x22
00000000001c47f0	bl	__ZNK5ccSetanERKS_
00000000001c47f4	add	x0, sp, #0x2e0
00000000001c47f8	bl	__ZN5ccSetD1Ev
00000000001c47fc	adrp	x1, 1873 ; 0x915000
00000000001c4800	add	x1, x1, #0x2f9 ; literal pool for: ""
00000000001c4804	sub	x0, x29, #0xd0
00000000001c4808	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001c480c	add	x28, sp, #0x270
00000000001c4810	ldur	w8, [x29, #-0x68]
00000000001c4814	cmn	w8, #0x1
00000000001c4818	b.eq	0x1c4e94
00000000001c481c	add	x0, sp, #0x1, lsl #12
00000000001c4820	add	x0, x0, #0x8
00000000001c4824	mov	x1, x21
00000000001c4828	bl	__ZN10ccMoleculeC1ERKS_
00000000001c482c	add	x8, sp, #0xfb0
00000000001c4830	add	x0, sp, #0x1, lsl #12
00000000001c4834	add	x0, x0, #0x8
00000000001c4838	sub	x1, x29, #0xb8
00000000001c483c	bl	__Z14ccJoiningBondsRK10ccMoleculeRK5ccSet
00000000001c4840	sub	x0, x29, #0xb8
00000000001c4844	mov	w1, #-0x1
00000000001c4848	bl	__ZNK5ccSet7NextMemEi
00000000001c484c	mov	x23, x0
00000000001c4850	cmn	w23, #0x1
00000000001c4854	b.eq	0x1c4890
00000000001c4858	ldr	x8, [sp, #0x1008]
00000000001c485c	ldr	x8, [x8, #0x190]
00000000001c4860	add	x0, sp, #0x1, lsl #12
00000000001c4864	add	x0, x0, #0x8
00000000001c4868	mov	x1, x23
00000000001c486c	blr	x8
00000000001c4870	bl	__ZN6ccAtom6DeleteEv
00000000001c4874	ldr	x8, [sp, #0x10e8]
00000000001c4878	str	xzr, [x8, w23, sxtw #3]
00000000001c487c	sub	x0, x29, #0xb8
00000000001c4880	mov	x1, x23
00000000001c4884	bl	__ZNK5ccSet7NextMemEi
00000000001c4888	mov	x23, x0
00000000001c488c	b	0x1c4850
00000000001c4890	add	x0, sp, #0xfb0
00000000001c4894	mov	w1, #-0x1
00000000001c4898	bl	__ZNK5ccSet7NextMemEi
00000000001c489c	mov	x23, x0
00000000001c48a0	cmn	w23, #0x1
00000000001c48a4	b.eq	0x1c48e0
00000000001c48a8	ldr	x8, [sp, #0x1008]
00000000001c48ac	ldr	x8, [x8, #0x1a0]
00000000001c48b0	add	x0, sp, #0x1, lsl #12
00000000001c48b4	add	x0, x0, #0x8
00000000001c48b8	mov	x1, x23
00000000001c48bc	blr	x8
00000000001c48c0	bl	__ZN6ccBond6DeleteEv
00000000001c48c4	ldr	x8, [sp, #0x1100]
00000000001c48c8	str	xzr, [x8, w23, sxtw #3]
00000000001c48cc	add	x0, sp, #0xfb0
00000000001c48d0	mov	x1, x23
00000000001c48d4	bl	__ZNK5ccSet7NextMemEi
00000000001c48d8	mov	x23, x0
00000000001c48dc	b	0x1c48a0
00000000001c48e0	stp	xzr, xzr, [sp, #0x60]
00000000001c48e4	str	xzr, [sp, #0x70]
00000000001c48e8	stp	xzr, xzr, [sp, #0x8]
00000000001c48ec	str	xzr, [sp, #0x18]
00000000001c48f0	add	x0, sp, #0x1, lsl #12
00000000001c48f4	add	x0, x0, #0x8
00000000001c48f8	add	x1, sp, #0x60
00000000001c48fc	add	x2, sp, #0x8
00000000001c4900	bl	__ZN10ccMolecule8CompressEPNSt3__16vectorIiNS0_9allocatorIiEEEES5_
00000000001c4904	add	x0, sp, #0x2e0
00000000001c4908	add	x1, sp, #0x1, lsl #12
00000000001c490c	add	x1, x1, #0x8
00000000001c4910	mov	x2, #0x0
00000000001c4914	mov	x3, #0x0
00000000001c4918	bl	__ZN13SNNamedObjectC2ERK10ccMoleculePS1_PKNSt3__13mapIi13ccCIPBondTypeNS4_4lessIiEENS4_9allocatorINS4_4pairIKiS6_EEEEEE
00000000001c491c	add	x8, sp, #0x2c8
00000000001c4920	add	x0, sp, #0x2e0
00000000001c4924	mov	w1, #0x0
00000000001c4928	mov	x2, #0x0
00000000001c492c	mov	x3, #0x0
00000000001c4930	mov	x4, #0x0
00000000001c4934	bl	__ZN13SNNamedObject16GetStructureNameEbPK10ccSetArrayS2_P14SNFixedLocants
00000000001c4938	ldrsb	w8, [sp, #0x2df]
00000000001c493c	tbz	w8, #0x1f, 0x1c4948
00000000001c4940	ldr	x0, [sp, #0x2c8]
00000000001c4944	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001c4948	ldrb	w8, [x20, #0x38]
00000000001c494c	cbnz	w8, 0x1c495c
00000000001c4950	add	x0, sp, #0x2e0
00000000001c4954	bl	__ZNK13SNNamedObject16ArePeptidesFoundEv
00000000001c4958	strb	w0, [x20, #0x38]
00000000001c495c	add	x0, sp, #0x2e0
00000000001c4960	bl	__ZNK13SNNamedObject17GetAminoAcidCountEv
00000000001c4964	ldr	w8, [x20, #0x3c]
00000000001c4968	add	w8, w8, w0
00000000001c496c	str	w8, [x20, #0x3c]
00000000001c4970	ldrb	w8, [sp, #0x401]
00000000001c4974	add	x24, sp, #0x270
00000000001c4978	cbz	w8, 0x1c4a50
00000000001c497c	ldr	x8, [sp, #0x538]
00000000001c4980	add	x9, sp, #0x2e0
00000000001c4984	add	x10, x9, #0x6c4
00000000001c4988	add	x11, x8, #0x464
00000000001c498c	cmp	x8, #0x0
00000000001c4990	csel	x23, x10, x11, eq
00000000001c4994	ldr	w0, [x23]
00000000001c4998	tbz	w0, #0x1f, 0x1c49b8
00000000001c499c	add	x10, x8, #0x410
00000000001c49a0	add	x9, x9, #0x670
00000000001c49a4	cmp	x8, #0x0
00000000001c49a8	csel	x0, x9, x10, eq
00000000001c49ac	bl	__ZNK5ccSet14CountTotalBitsEv
00000000001c49b0	str	w0, [x23]
00000000001c49b4	add	x24, sp, #0x270
00000000001c49b8	ldr	x8, [sp, #0x10f0]
00000000001c49bc	ldr	x9, [sp, #0x10e8]
00000000001c49c0	sub	x8, x8, x9
00000000001c49c4	lsr	x8, x8, #3
00000000001c49c8	cmp	w0, w8
00000000001c49cc	b.ne	0x1c4aa8
00000000001c49d0	adrp	x1, 1876 ; 0x918000
00000000001c49d4	add	x1, x1, #0xe77 ; literal pool for: "-"
00000000001c49d8	add	x0, sp, #0x218
00000000001c49dc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001c49e0	adrp	x1, 1876 ; 0x918000
00000000001c49e4	add	x1, x1, #0xe77 ; literal pool for: "-"
00000000001c49e8	add	x0, sp, #0x1c0
00000000001c49ec	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001c49f0	add	x8, sp, #0x270
00000000001c49f4	add	x0, sp, #0x2e0
00000000001c49f8	add	x1, sp, #0x218
00000000001c49fc	add	x2, sp, #0x1c0
00000000001c4a00	bl	__ZN13SNNamedObject11GetBaseNameERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_
00000000001c4a04	ldrsb	w8, [x24, #0xec7]
00000000001c4a08	tbz	w8, #0x1f, 0x1c4a14
00000000001c4a0c	ldur	x0, [x29, #-0xd0]
00000000001c4a10	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001c4a14	ldr	q0, [x24]
00000000001c4a18	str	q0, [x24, #0xeb0]
00000000001c4a1c	ldr	x8, [sp, #0x280]
00000000001c4a20	stur	x8, [x29, #-0xc0]
00000000001c4a24	strb	wzr, [sp, #0x287]
00000000001c4a28	strb	wzr, [sp, #0x270]
00000000001c4a2c	ldrsb	w8, [sp, #0x1d7]
00000000001c4a30	tbz	w8, #0x1f, 0x1c4a3c
00000000001c4a34	ldr	x0, [sp, #0x1c0]
00000000001c4a38	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001c4a3c	ldrsb	w8, [sp, #0x22f]
00000000001c4a40	tbz	w8, #0x1f, 0x1c4aa8
00000000001c4a44	ldr	x0, [sp, #0x218]
00000000001c4a48	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001c4a4c	b	0x1c4aa8
00000000001c4a50	ldr	x8, [sp, #0x538]
00000000001c4a54	add	x9, sp, #0x2e0
00000000001c4a58	add	x9, x9, #0x788
00000000001c4a5c	add	x10, x8, #0x528
00000000001c4a60	cmp	x8, #0x0
00000000001c4a64	csel	x8, x9, x10, eq
00000000001c4a68	ldr	x8, [x8]
; ... (truncated 1113 instructions)
```

### `SNNamedObject::NameHeteroatoms(ccSet&, bool, bool, bool&, bool) const`

- **符号原名**：`__ZNK13SNNamedObject15NameHeteroatomsER5ccSetbbRbb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：1307 行

```asm
00000000001bd2ac	stp	x28, x27, [sp, #-0x60]!
00000000001bd2b0	stp	x26, x25, [sp, #0x10]
00000000001bd2b4	stp	x24, x23, [sp, #0x20]
00000000001bd2b8	stp	x22, x21, [sp, #0x30]
00000000001bd2bc	stp	x20, x19, [sp, #0x40]
00000000001bd2c0	stp	x29, x30, [sp, #0x50]
00000000001bd2c4	add	x29, sp, #0x50
00000000001bd2c8	sub	sp, sp, #0x2b0
00000000001bd2cc	str	w5, [sp, #0x6c]
00000000001bd2d0	str	x4, [sp, #0x8]
00000000001bd2d4	str	w3, [sp, #0x84]
00000000001bd2d8	str	w2, [sp, #0x2c]
00000000001bd2dc	mov	x21, x1
00000000001bd2e0	mov	x22, x0
00000000001bd2e4	mov	x19, x8
00000000001bd2e8	adrp	x8, 2023 ; 0x9a4000
00000000001bd2ec	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000001bd2f0	ldr	x8, [x8]
00000000001bd2f4	stur	x8, [x29, #-0x68]
00000000001bd2f8	sub	x8, x29, #0xd8
00000000001bd2fc	stp	xzr, xzr, [x29, #-0xd0]
00000000001bd300	add	x8, x8, #0x8
00000000001bd304	str	x8, [sp, #0x30]
00000000001bd308	stur	x8, [x29, #-0xd8]
00000000001bd30c	bl	__ZN10StructName8InstanceEv
00000000001bd310	bl	__ZNK10StructName16GetHeteroAtomSetEv
00000000001bd314	mov	x1, x0
00000000001bd318	add	x0, sp, #0x1d0
00000000001bd31c	bl	__ZN5ccSetC1ERKS_
00000000001bd320	ldr	w8, [x21, #0x50]
00000000001bd324	cmn	w8, #0x1
00000000001bd328	b.eq	0x1bd338
00000000001bd32c	add	x1, x22, #0xbe8
00000000001bd330	mov	x0, x21
00000000001bd334	bl	__ZN5ccSetpLERKS_
00000000001bd338	mov	x0, x21
00000000001bd33c	mov	w1, #-0x1
00000000001bd340	bl	__ZNK5ccSet7NextMemEi
00000000001bd344	mov	x1, x0
00000000001bd348	add	x0, x22, #0x7e0
00000000001bd34c	add	x8, x22, #0xbe8
00000000001bd350	str	x8, [sp, #0x70]
00000000001bd354	add	x8, x22, #0x260
00000000001bd358	str	x8, [sp, #0x38]
00000000001bd35c	add	x8, sp, #0xe0
00000000001bd360	add	x9, x8, #0x8
00000000001bd364	str	x9, [sp]
00000000001bd368	add	x10, x8, #0x10
00000000001bd36c	add	x8, sp, #0x150
00000000001bd370	add	x9, x8, #0x10
00000000001bd374	stp	x9, x10, [sp, #0x18]
00000000001bd378	add	x8, x8, #0x28
00000000001bd37c	str	x8, [sp, #0x10]
00000000001bd380	adrp	x26, 2023 ; 0x9a4000
00000000001bd384	ldr	x26, [x26, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000001bd388	adrp	x8, 1948 ; 0x959000
00000000001bd38c	ldr	q0, [x8, #0x420]
00000000001bd390	str	q0, [sp, #0x50]
00000000001bd394	adrp	x8, 1948 ; 0x959000
00000000001bd398	ldr	q0, [x8, #0x430]
00000000001bd39c	str	q0, [sp, #0x40]
00000000001bd3a0	str	x0, [sp, #0x78]
00000000001bd3a4	str	w1, [sp, #0x1cc]
00000000001bd3a8	cmn	w1, #0x1
00000000001bd3ac	b.eq	0x1be130
00000000001bd3b0	ldr	x8, [x22, #0x8c0]
00000000001bd3b4	ldr	x8, [x8, w1, sxtw #3]
00000000001bd3b8	ldr	w9, [x8, #0x14]
00000000001bd3bc	str	w9, [sp, #0x1c8]
00000000001bd3c0	ldr	w20, [x8, #0x30]
00000000001bd3c4	mov	x2, #0x0
00000000001bd3c8	bl	__Z15IsNitrogenOxideRK10ccMoleculeiPi
00000000001bd3cc	cmp	w0, #0x0
00000000001bd3d0	csel	w25, wzr, w20, ne
00000000001bd3d4	ldr	w0, [sp, #0x1c8]
00000000001bd3d8	bl	__Z33GetHeterocycleHeteroatomSeniorityi
00000000001bd3dc	str	w0, [sp, #0x1c4]
00000000001bd3e0	ldr	w1, [sp, #0x1c8]
00000000001bd3e4	add	x0, sp, #0x1d0
00000000001bd3e8	bl	__ZNK5ccSet5IsMemEi
00000000001bd3ec	tbz	w0, #0x0, 0x1bd520
00000000001bd3f0	cmp	w25, #0x0
00000000001bd3f4	ldr	w8, [sp, #0x6c]
00000000001bd3f8	ccmp	w8, #0x0, #0x0, ne
00000000001bd3fc	b.eq	0x1bd544
00000000001bd400	add	x0, sp, #0x1a8
00000000001bd404	adrp	x1, 1880 ; 0x915000
00000000001bd408	add	x1, x1, #0x2f9 ; literal pool for: ""
00000000001bd40c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001bd410	ldr	w1, [sp, #0x1cc]
00000000001bd414	ldr	x0, [sp, #0x70]
00000000001bd418	bl	__ZNK5ccSet5IsMemEi
00000000001bd41c	cbz	w0, 0x1bd4a4
00000000001bd420	ldr	x8, [x22]
00000000001bd424	ldr	x8, [x8, #0xc8]
00000000001bd428	mov	x0, x22
00000000001bd42c	blr	x8
00000000001bd430	cbz	w0, 0x1bd46c
00000000001bd434	ldr	x8, [x22]
00000000001bd438	ldr	x8, [x8, #0x10]
00000000001bd43c	mov	x0, x22
00000000001bd440	blr	x8
00000000001bd444	tbnz	w0, #0x0, 0x1bd46c
00000000001bd448	ldr	x8, [x22]
00000000001bd44c	ldr	x8, [x8, #0x1f8]
00000000001bd450	mov	x0, x22
00000000001bd454	blr	x8
00000000001bd458	mov	w1, #0x0
00000000001bd45c	bl	__ZNK10ccMolecule11GetRingInfoEN10ccRingInfo14PerceptionTypeE
00000000001bd460	ldr	w8, [x0, #0x208]
00000000001bd464	cmn	w8, #0x1
00000000001bd468	b.ne	0x1bd4a4
00000000001bd46c	ldr	x8, [x22]
00000000001bd470	ldr	x8, [x8, #0x178]
00000000001bd474	add	x1, sp, #0x1cc
00000000001bd478	mov	x0, x22
00000000001bd47c	blr	x8
00000000001bd480	str	w0, [sp, #0x150]
00000000001bd484	ldr	x8, [x22]
00000000001bd488	ldr	x8, [x8, #0x1f8]
00000000001bd48c	mov	x0, x22
00000000001bd490	blr	x8
00000000001bd494	add	x1, sp, #0x150
00000000001bd498	bl	__Z9ccValenceRK10ccMoleculeRKi
00000000001bd49c	add	x1, sp, #0x1a8
00000000001bd4a0	bl	__Z9GetLambdaiRNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE
00000000001bd4a4	sub	x8, x29, #0xc0
00000000001bd4a8	add	x1, sp, #0x1cc
00000000001bd4ac	mov	x0, x22
00000000001bd4b0	bl	__ZNK13SNNamedObject13GetAtomLocantERKi
00000000001bd4b4	ldur	w20, [x29, #-0xc0]
00000000001bd4b8	add	x8, sp, #0xe0
00000000001bd4bc	add	x1, sp, #0x1cc
00000000001bd4c0	mov	x0, x22
00000000001bd4c4	bl	__ZNK13SNNamedObject13GetAtomLocantERKi
00000000001bd4c8	add	x8, sp, #0x138
00000000001bd4cc	add	x1, sp, #0x1a8
00000000001bd4d0	ldr	x0, [sp, #0x20]
00000000001bd4d4	bl	__ZNSt3__1plB8ue170006IcNS_11char_traitsIcEENS_9allocatorIcEEEENS_12basic_stringIT_T0_T1_EERKS9_SB_
00000000001bd4d8	add	x8, sp, #0x88
00000000001bd4dc	add	x1, sp, #0x1cc
00000000001bd4e0	mov	x0, x22
00000000001bd4e4	bl	__ZNK13SNNamedObject13GetAtomLocantERKi
00000000001bd4e8	ldr	w8, [sp, #0x90]
00000000001bd4ec	str	w20, [sp, #0x150]
00000000001bd4f0	mov	w9, #-0x1
00000000001bd4f4	str	w9, [sp, #0x154]
00000000001bd4f8	str	w8, [sp, #0x158]
00000000001bd4fc	ldrsb	w8, [sp, #0x14f]
00000000001bd500	tbnz	w8, #0x1f, 0x1bd664
00000000001bd504	add	x8, sp, #0x39
00000000001bd508	ldur	q0, [x8, #0xff]
00000000001bd50c	ldr	x9, [sp, #0x18]
00000000001bd510	str	q0, [x9]
00000000001bd514	ldr	x8, [sp, #0x148]
00000000001bd518	str	x8, [x9, #0x10]
00000000001bd51c	b	0x1bd670
00000000001bd520	ldr	w1, [sp, #0x1cc]
00000000001bd524	ldr	x0, [sp, #0x70]
00000000001bd528	bl	__ZNK5ccSet5IsMemEi
00000000001bd52c	cmp	w25, #0x0
00000000001bd530	cset	w8, eq
00000000001bd534	ldr	w9, [sp, #0x6c]
00000000001bd538	orr	w8, w8, w9
00000000001bd53c	and	w8, w0, w8
00000000001bd540	tbnz	w8, #0x0, 0x1bd400
00000000001bd544	ldr	w8, [sp, #0x1c8]
00000000001bd548	cmp	w8, #0x6
00000000001bd54c	b.eq	0x1bdd04
00000000001bd550	add	x1, sp, #0x1cc
00000000001bd554	ldr	x20, [sp, #0x78]
00000000001bd558	mov	x0, x20
00000000001bd55c	bl	__Z9ccValenceRK10ccMoleculeRKi
00000000001bd560	mov	x24, x0
00000000001bd564	add	x1, sp, #0x1cc
00000000001bd568	mov	x0, x20
00000000001bd56c	bl	__Z23ccSumOfBondOrdersToAtomRK10ccMoleculeRKi
00000000001bd570	mov	x28, x0
00000000001bd574	ldr	x8, [x22]
00000000001bd578	ldr	x8, [x8, #0x10]
00000000001bd57c	mov	x0, x22
00000000001bd580	blr	x8
00000000001bd584	cbz	w0, 0x1bd6f0
00000000001bd588	ldr	x8, [x22]
00000000001bd58c	ldr	x8, [x8, #0x220]
00000000001bd590	mov	x0, x22
00000000001bd594	blr	x8
00000000001bd598	mov	x23, x0
00000000001bd59c	ldr	x8, [x22]
00000000001bd5a0	ldr	x8, [x8, #0x220]
00000000001bd5a4	mov	x0, x22
00000000001bd5a8	blr	x8
00000000001bd5ac	mov	x0, x23
00000000001bd5b0	mov	w1, #-0x1
00000000001bd5b4	bl	__ZNK5ccSet7NextMemEi
00000000001bd5b8	mov	x23, x0
00000000001bd5bc	cmn	w23, #0x1
00000000001bd5c0	b.eq	0x1bd8b8
00000000001bd5c4	ldr	x8, [x22]
00000000001bd5c8	ldr	x8, [x8, #0x188]
00000000001bd5cc	mov	x0, x22
00000000001bd5d0	mov	x1, x23
00000000001bd5d4	blr	x8
00000000001bd5d8	cmp	w0, #0x1
00000000001bd5dc	b.ne	0x1bd63c
00000000001bd5e0	ldr	x8, [x22]
00000000001bd5e4	ldr	x8, [x8, #0x208]
00000000001bd5e8	mov	x0, x22
00000000001bd5ec	blr	x8
00000000001bd5f0	mov	x27, x0
00000000001bd5f4	ldr	w0, [x0, #0x54]
00000000001bd5f8	tbz	w0, #0x1f, 0x1bd608
00000000001bd5fc	mov	x0, x27
00000000001bd600	bl	__ZNK5ccSet14CountTotalBitsEv
00000000001bd604	str	w0, [x27, #0x54]
00000000001bd608	cmp	w0, #0x2
00000000001bd60c	b.lt	0x1bd644
00000000001bd610	bl	__Z11csGetPTablev
00000000001bd614	add	x8, sp, #0x1c8
00000000001bd618	ld1r.4s	{ v0 }, [x8]
00000000001bd61c	ldr	q1, [sp, #0x50]
00000000001bd620	add.4s	v0, v0, v1
00000000001bd624	ldr	q1, [sp, #0x40]
00000000001bd628	cmhi.4s	v0, v1, v0
00000000001bd62c	xtn.4h	v0, v0
00000000001bd630	umaxv.4h	h0, v0
00000000001bd634	fmov	w8, s0
00000000001bd638	tbz	w8, #0x0, 0x1bd644
00000000001bd63c	mov	w0, #0x4b6
00000000001bd640	bl	__Z16ThrowSNExceptioni
00000000001bd644	ldr	x8, [x22]
00000000001bd648	ldr	x8, [x8, #0x220]
00000000001bd64c	mov	x0, x22
00000000001bd650	blr	x8
00000000001bd654	mov	x1, x23
00000000001bd658	bl	__ZNK5ccSet7NextMemEi
00000000001bd65c	mov	x23, x0
00000000001bd660	b	0x1bd5bc
00000000001bd664	ldp	x1, x2, [sp, #0x138]
00000000001bd668	ldr	x0, [sp, #0x18]
00000000001bd66c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000001bd670	ldr	x8, [sp, #0x10]
00000000001bd674	movi.2d	v0, #0000000000000000
00000000001bd678	stp	q0, q0, [x8, #0x10]
00000000001bd67c	str	q0, [x8]
00000000001bd680	add	x0, sp, #0x88
00000000001bd684	bl	__ZN8SNLocantD2Ev
00000000001bd688	ldrsb	w8, [sp, #0x14f]
00000000001bd68c	tbz	w8, #0x1f, 0x1bd698
00000000001bd690	ldr	x0, [sp, #0x138]
; ... (truncated 1057 instructions)
```

### `SNNamedObject::GetBondingSuffix()`

- **符号原名**：`__ZN13SNNamedObject16GetBondingSuffixEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：1247 行

```asm
00000000001c2378	stp	x28, x27, [sp, #-0x60]!
00000000001c237c	stp	x26, x25, [sp, #0x10]
00000000001c2380	stp	x24, x23, [sp, #0x20]
00000000001c2384	stp	x22, x21, [sp, #0x30]
00000000001c2388	stp	x20, x19, [sp, #0x40]
00000000001c238c	stp	x29, x30, [sp, #0x50]
00000000001c2390	add	x29, sp, #0x50
00000000001c2394	sub	sp, sp, #0x3a0
00000000001c2398	mov	x20, x0
00000000001c239c	str	x8, [sp, #0x10]
00000000001c23a0	sub	x8, x29, #0x78
00000000001c23a4	add	x8, x8, #0x8
00000000001c23a8	stp	xzr, xzr, [x29, #-0x70]
00000000001c23ac	stp	xzr, x8, [x29, #-0x80]
00000000001c23b0	sub	x8, x29, #0x90
00000000001c23b4	add	x21, x8, #0x8
00000000001c23b8	stp	x21, xzr, [x29, #-0x90]
00000000001c23bc	sub	x0, x29, #0xe8
00000000001c23c0	mov	w1, #-0x1
00000000001c23c4	bl	__ZN5ccSetC1Ei
00000000001c23c8	sub	x1, x29, #0x78
00000000001c23cc	sub	x2, x29, #0x90
00000000001c23d0	mov	x0, x20
00000000001c23d4	bl	__ZN13SNNamedObject10GetBaseMapERNSt3__13mapIiNS1_I8SNLocantNS0_6vectorIiNS0_9allocatorIiEEEENS0_4lessIS2_EENS4_INS0_4pairIKS2_S6_EEEEEENS7_IiEENS4_INS9_IKiSD_EEEEEESJ_R5ccSet
00000000001c23d8	sub	x8, x29, #0x100
00000000001c23dc	stp	x8, x8, [x29, #-0x100]
00000000001c23e0	stur	xzr, [x29, #-0xf0]
00000000001c23e4	ldur	x8, [x29, #-0x80]
00000000001c23e8	cmp	x8, #0x1
00000000001c23ec	b.ne	0x1c2434
00000000001c23f0	ldur	x8, [x29, #-0x68]
00000000001c23f4	cmp	x8, #0x1
00000000001c23f8	b.ne	0x1c2434
00000000001c23fc	ldur	x8, [x29, #-0x78]
00000000001c2400	ldr	w8, [x8, #0x20]
00000000001c2404	ldur	x1, [x29, #-0x90]
00000000001c2408	ldr	w9, [x1, #0x20]
00000000001c240c	cmp	w8, w9
00000000001c2410	b.eq	0x1c2434
00000000001c2414	sub	x0, x29, #0x78
00000000001c2418	mov	x2, x21
00000000001c241c	bl	__ZNSt3__13mapIiNS0_I8SNLocantNS_6vectorIiNS_9allocatorIiEEEENS_4lessIS1_EENS3_INS_4pairIKS1_S5_EEEEEENS6_IiEENS3_INS8_IKiSC_EEEEE6insertB8ue170006INS_14__map_iteratorINS_15__tree_iteratorINS_12__value_typeIiSC_EEPNS_11__tree_nodeISM_PvEElEEEEEEvT_ST_
00000000001c2420	ldur	x1, [x29, #-0x88]
00000000001c2424	sub	x0, x29, #0x90
00000000001c2428	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_3mapI8SNLocantNS_6vectorIiNS_9allocatorIiEEEENS_4lessIS3_EENS5_INS_4pairIKS3_S7_EEEEEEEENS_19__map_value_compareIiSF_NS8_IiEELb1EEENS5_ISF_EEE7destroyEPNS_11__tree_nodeISF_PvEE
00000000001c242c	stp	xzr, xzr, [x29, #-0x88]
00000000001c2430	stur	x21, [x29, #-0x90]
00000000001c2434	sub	x0, x29, #0x100
00000000001c2438	sub	x1, x29, #0x78
00000000001c243c	bl	__ZNSt3__14listINS_3mapIiNS1_I8SNLocantNS_6vectorIiNS_9allocatorIiEEEENS_4lessIS2_EENS4_INS_4pairIKS2_S6_EEEEEENS7_IiEENS4_INS9_IKiSD_EEEEEENS4_ISI_EEE9push_backERKSI_
00000000001c2440	add	x8, sp, #0x298
00000000001c2444	movi.2d	v0, #0xffffffffffffffff
00000000001c2448	str	d0, [sp, #0x298]
00000000001c244c	mov	w9, #-0x1
00000000001c2450	str	w9, [sp, #0x2a0]
00000000001c2454	movi.2d	v0, #0000000000000000
00000000001c2458	stp	q0, q0, [x8, #0x10]
00000000001c245c	stp	q0, q0, [x8, #0x30]
00000000001c2460	str	xzr, [sp, #0x2e8]
00000000001c2464	ldr	x8, [x20, #0x258]
00000000001c2468	add	x26, x20, #0x260
00000000001c246c	cmp	x8, #0x0
00000000001c2470	csel	x0, x26, x8, eq
00000000001c2474	ldr	x8, [x0]
00000000001c2478	ldr	x8, [x8, #0xc8]
00000000001c247c	blr	x8
00000000001c2480	cbz	w0, 0x1c2924
00000000001c2484	ldr	x8, [x20, #0x258]
00000000001c2488	cmp	x8, #0x0
00000000001c248c	csel	x0, x26, x8, eq
00000000001c2490	ldr	x8, [x0]
00000000001c2494	ldr	x8, [x8, #0xd0]
00000000001c2498	blr	x8
00000000001c249c	cmp	w0, #0x2
00000000001c24a0	b.ne	0x1c2924
00000000001c24a4	add	x21, x20, #0x7e0
00000000001c24a8	mov	x0, x21
00000000001c24ac	mov	w1, #0x0
00000000001c24b0	bl	__ZNK10ccMolecule11GetRingInfoEN10ccRingInfo14PerceptionTypeE
00000000001c24b4	mov	x22, x0
00000000001c24b8	ldr	x8, [x20, #0x258]
00000000001c24bc	cmp	x8, #0x0
00000000001c24c0	csel	x0, x26, x8, eq
00000000001c24c4	ldr	x8, [x0]
00000000001c24c8	ldr	x8, [x8, #0xe8]
00000000001c24cc	blr	x8
00000000001c24d0	mov	w1, #-0x1
00000000001c24d4	bl	__ZNK5ccSet7NextMemEi
00000000001c24d8	mov	x1, x0
00000000001c24dc	add	x8, sp, #0x240
00000000001c24e0	mov	x0, x22
00000000001c24e4	bl	__ZNK10ccRingInfo15GetRBlocksBondsEi
00000000001c24e8	ldr	x8, [x20, #0x258]
00000000001c24ec	cmp	x8, #0x0
00000000001c24f0	csel	x19, x26, x8, eq
00000000001c24f4	mov	x0, x21
00000000001c24f8	mov	w1, #0x0
00000000001c24fc	bl	__ZNK10ccMolecule11GetRingInfoEN10ccRingInfo14PerceptionTypeE
00000000001c2500	mov	x22, x0
00000000001c2504	ldr	x8, [x20, #0x258]
00000000001c2508	cmp	x8, #0x0
00000000001c250c	csel	x0, x26, x8, eq
00000000001c2510	ldr	x8, [x0]
00000000001c2514	ldr	x8, [x8, #0xe8]
00000000001c2518	blr	x8
00000000001c251c	mov	w1, #-0x1
00000000001c2520	bl	__ZNK5ccSet7NextMemEi
00000000001c2524	mov	x1, x0
00000000001c2528	add	x8, sp, #0x130
00000000001c252c	mov	x0, x22
00000000001c2530	bl	__ZNK10ccRingInfo15GetRBlocksBondsEi
00000000001c2534	add	x0, x19, #0x360
00000000001c2538	add	x8, sp, #0x188
00000000001c253c	add	x1, sp, #0x130
00000000001c2540	bl	__ZNK5ccSetmiERKS_
00000000001c2544	mov	x0, x21
00000000001c2548	mov	w1, #0x0
00000000001c254c	bl	__ZNK10ccMolecule11GetRingInfoEN10ccRingInfo14PerceptionTypeE
00000000001c2550	mov	x22, x0
00000000001c2554	ldr	x8, [x20, #0x258]
00000000001c2558	cmp	x8, #0x0
00000000001c255c	csel	x0, x26, x8, eq
00000000001c2560	ldr	x8, [x0]
00000000001c2564	ldr	x8, [x8, #0xe8]
00000000001c2568	blr	x8
00000000001c256c	bl	__ZNK5ccSet7LastMemEv
00000000001c2570	mov	x1, x0
00000000001c2574	add	x8, sp, #0xd0
00000000001c2578	mov	x0, x22
00000000001c257c	bl	__ZNK10ccRingInfo15GetRBlocksBondsEi
00000000001c2580	add	x8, sp, #0x1e0
00000000001c2584	add	x0, sp, #0x188
00000000001c2588	add	x1, sp, #0xd0
00000000001c258c	bl	__ZNK5ccSetmiERKS_
00000000001c2590	add	x0, sp, #0xd0
00000000001c2594	bl	__ZN5ccSetD1Ev
00000000001c2598	add	x0, sp, #0x188
00000000001c259c	bl	__ZN5ccSetD1Ev
00000000001c25a0	add	x0, sp, #0x130
00000000001c25a4	bl	__ZN5ccSetD1Ev
00000000001c25a8	ldr	w0, [sp, #0x234]
00000000001c25ac	tbz	w0, #0x1f, 0x1c25bc
00000000001c25b0	add	x0, sp, #0x1e0
00000000001c25b4	bl	__ZNK5ccSet14CountTotalBitsEv
00000000001c25b8	str	w0, [sp, #0x234]
00000000001c25bc	cmp	w0, #0x1
00000000001c25c0	b.ne	0x1c2914
00000000001c25c4	add	x0, sp, #0x1e0
00000000001c25c8	mov	w1, #-0x1
00000000001c25cc	bl	__ZNK5ccSet7NextMemEi
00000000001c25d0	ldr	x8, [x20, #0x8d8]
00000000001c25d4	ldr	x8, [x8, w0, sxtw #3]
00000000001c25d8	ldr	w8, [x8, #0x1c]
00000000001c25dc	str	w8, [sp, #0x38]
00000000001c25e0	cmp	w8, #0x2
00000000001c25e4	b.lt	0x1c2914
00000000001c25e8	add	x0, sp, #0x1e0
00000000001c25ec	mov	w1, #-0x1
00000000001c25f0	bl	__ZNK5ccSet7NextMemEi
00000000001c25f4	str	w0, [sp, #0x130]
00000000001c25f8	add	x8, sp, #0x188
00000000001c25fc	add	x1, sp, #0x130
00000000001c2600	mov	x0, x21
00000000001c2604	bl	__Z10ccAlpha_BARK10ccMoleculeRKi
00000000001c2608	add	x0, sp, #0x188
00000000001c260c	mov	w1, #-0x1
00000000001c2610	bl	__ZNK5ccSet7NextMemEi
00000000001c2614	str	w0, [sp, #0x50]
00000000001c2618	add	x8, sp, #0xd0
00000000001c261c	add	x1, sp, #0x50
00000000001c2620	mov	x0, x20
00000000001c2624	bl	__ZNK13SNNamedObject13GetAtomLocantERKi
00000000001c2628	add	x0, sp, #0x188
00000000001c262c	bl	__ZNK5ccSet7LastMemEv
00000000001c2630	str	w0, [sp, #0x20]
00000000001c2634	add	x8, sp, #0x70
00000000001c2638	add	x1, sp, #0x20
00000000001c263c	mov	x0, x20
00000000001c2640	bl	__ZNK13SNNamedObject13GetAtomLocantERKi
00000000001c2644	add	x22, sp, #0x70
00000000001c2648	add	x23, sp, #0xd0
00000000001c264c	add	x0, sp, #0x70
00000000001c2650	add	x1, sp, #0xd0
00000000001c2654	bl	__ZNK8SNLocantltERKS_
00000000001c2658	mov	x21, x0
00000000001c265c	cmp	w0, #0x0
00000000001c2660	csel	x19, x22, x23, ne
00000000001c2664	ldr	x8, [x19]
00000000001c2668	str	x8, [sp, #0x130]
00000000001c266c	ldr	w8, [x19, #0x8]
00000000001c2670	str	w8, [sp, #0x138]
00000000001c2674	add	x8, sp, #0x130
00000000001c2678	add	x0, x8, #0x10
00000000001c267c	add	x8, x22, #0x10
00000000001c2680	add	x9, x23, #0x10
00000000001c2684	csel	x8, x8, x9, ne
00000000001c2688	ldrsb	w9, [x19, #0x27]
00000000001c268c	tbnz	w9, #0x1f, 0x1c26a4
00000000001c2690	ldr	q0, [x8]
00000000001c2694	str	q0, [x0]
00000000001c2698	ldr	x8, [x8, #0x10]
00000000001c269c	str	x8, [x0, #0x10]
00000000001c26a0	b	0x1c26c0
00000000001c26a4	ldr	x1, [x19, #0x10]
00000000001c26a8	cmp	w21, #0x0
00000000001c26ac	add	x8, sp, #0xd0
00000000001c26b0	add	x9, sp, #0x70
00000000001c26b4	csel	x8, x9, x8, ne
00000000001c26b8	ldr	x2, [x8, #0x18]
00000000001c26bc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000001c26c0	add	x8, sp, #0x130
00000000001c26c4	add	x0, x8, #0x28
00000000001c26c8	add	x8, sp, #0x70
00000000001c26cc	add	x10, x8, #0x28
00000000001c26d0	add	x9, sp, #0xd0
00000000001c26d4	add	x12, x9, #0x28
00000000001c26d8	cmp	w21, #0x0
00000000001c26dc	csel	x11, x8, x9, ne
00000000001c26e0	csel	x10, x10, x12, ne
00000000001c26e4	ldrsb	w12, [x19, #0x3f]
00000000001c26e8	tbnz	w12, #0x1f, 0x1c2700
00000000001c26ec	ldr	q0, [x10]
00000000001c26f0	str	q0, [x0]
00000000001c26f4	ldr	x8, [x10, #0x10]
00000000001c26f8	str	x8, [x0, #0x10]
00000000001c26fc	b	0x1c2714
00000000001c2700	ldr	x1, [x11, #0x28]
00000000001c2704	cmp	w21, #0x0
00000000001c2708	csel	x8, x8, x9, ne
00000000001c270c	ldr	x2, [x8, #0x30]
00000000001c2710	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000001c2714	add	x8, sp, #0x130
00000000001c2718	add	x0, x8, #0x40
00000000001c271c	add	x8, sp, #0x70
00000000001c2720	add	x10, x8, #0x40
00000000001c2724	add	x9, sp, #0xd0
00000000001c2728	add	x12, x9, #0x40
00000000001c272c	cmp	w21, #0x0
00000000001c2730	csel	x11, x8, x9, ne
00000000001c2734	csel	x10, x10, x12, ne
00000000001c2738	ldrsb	w12, [x19, #0x57]
00000000001c273c	tbnz	w12, #0x1f, 0x1c2754
00000000001c2740	ldr	q0, [x10]
00000000001c2744	str	q0, [x0]
00000000001c2748	ldr	x8, [x10, #0x10]
00000000001c274c	str	x8, [x0, #0x10]
00000000001c2750	b	0x1c2768
00000000001c2754	ldr	x1, [x11, #0x40]
00000000001c2758	cmp	w21, #0x0
00000000001c275c	csel	x8, x8, x9, ne
; ... (truncated 997 instructions)
```

### `SNNamedObject::MightPossiblyBeAminoAcidSubstituent() const`

- **符号原名**：`__ZNK13SNNamedObject35MightPossiblyBeAminoAcidSubstituentEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：1194 行

```asm
00000000001b3408	stp	x24, x23, [sp, #-0x40]!
00000000001b340c	stp	x22, x21, [sp, #0x10]
00000000001b3410	stp	x20, x19, [sp, #0x20]
00000000001b3414	stp	x29, x30, [sp, #0x30]
00000000001b3418	add	x29, sp, #0x30
00000000001b341c	sub	sp, sp, #0x6a0
00000000001b3420	mov	x19, x0
00000000001b3424	ldr	x8, [x0]
00000000001b3428	ldr	x8, [x8, #0x10]
00000000001b342c	blr	x8
00000000001b3430	cbz	w0, 0x1b3868
00000000001b3434	ldr	x8, [x19]
00000000001b3438	ldr	x8, [x8, #0x220]
00000000001b343c	mov	x0, x19
00000000001b3440	blr	x8
00000000001b3444	mov	x20, x0
00000000001b3448	ldr	w0, [x0, #0x54]
00000000001b344c	tbz	w0, #0x1f, 0x1b345c
00000000001b3450	mov	x0, x20
00000000001b3454	bl	__ZNK5ccSet14CountTotalBitsEv
00000000001b3458	str	w0, [x20, #0x54]
00000000001b345c	cmp	w0, #0x1
00000000001b3460	b.ne	0x1b3868
00000000001b3464	ldr	x8, [x19]
00000000001b3468	ldr	x8, [x8, #0x20]
00000000001b346c	mov	x0, x19
00000000001b3470	blr	x8
00000000001b3474	sub	x8, x29, #0x88
00000000001b3478	mov	w1, #0x7
00000000001b347c	mov	w2, #0x0
00000000001b3480	bl	__ZNK10ccMolecule14GetAtomsOfTypeEib
00000000001b3484	ldur	w8, [x29, #-0x38]
00000000001b3488	cmn	w8, #0x1
00000000001b348c	b.eq	0x1b3860
00000000001b3490	ldr	x8, [x19]
00000000001b3494	ldr	x8, [x8, #0x20]
00000000001b3498	mov	x0, x19
00000000001b349c	blr	x8
00000000001b34a0	sub	x8, x29, #0xe0
00000000001b34a4	mov	w1, #0x6
00000000001b34a8	mov	w2, #0x0
00000000001b34ac	bl	__ZNK10ccMolecule14GetAtomsOfTypeEib
00000000001b34b0	ldur	w20, [x29, #-0x8c]
00000000001b34b4	tbz	w20, #0x1f, 0x1b34c8
00000000001b34b8	sub	x0, x29, #0xe0
00000000001b34bc	bl	__ZNK5ccSet14CountTotalBitsEv
00000000001b34c0	mov	x20, x0
00000000001b34c4	stur	w0, [x29, #-0x8c]
00000000001b34c8	sub	x0, x29, #0xe0
00000000001b34cc	bl	__ZN5ccSetD1Ev
00000000001b34d0	sub	x0, x29, #0x88
00000000001b34d4	bl	__ZN5ccSetD1Ev
00000000001b34d8	cmp	w20, #0x2
00000000001b34dc	b.lt	0x1b3868
00000000001b34e0	ldr	x8, [x19]
00000000001b34e4	ldr	x8, [x8, #0x220]
00000000001b34e8	mov	x0, x19
00000000001b34ec	blr	x8
00000000001b34f0	mov	w1, #-0x1
00000000001b34f4	bl	__ZNK5ccSet7NextMemEi
00000000001b34f8	stur	w0, [x29, #-0xe4]
00000000001b34fc	ldr	x8, [x19, #0x8c0]
00000000001b3500	ldr	x8, [x8, w0, sxtw #3]
00000000001b3504	ldr	w8, [x8, #0x14]
00000000001b3508	cmp	w8, #0x6
00000000001b350c	b.eq	0x1b354c
00000000001b3510	cmp	w8, #0x7
00000000001b3514	b.ne	0x1b3868
00000000001b3518	ldr	x8, [x19]
00000000001b351c	ldr	x8, [x8, #0x20]
00000000001b3520	mov	x0, x19
00000000001b3524	blr	x8
00000000001b3528	sub	x1, x29, #0xe4
00000000001b352c	bl	__Z14ccIsAtomInRingRK10ccMoleculeRKi
00000000001b3530	cbz	w0, 0x1b3868
00000000001b3534	ldursw	x8, [x29, #-0xe4]
00000000001b3538	ldr	x9, [x19, #0x8c0]
00000000001b353c	ldr	x8, [x9, x8, lsl #3]
00000000001b3540	ldr	w8, [x8, #0x14]
00000000001b3544	cmp	w8, #0x6
00000000001b3548	b.ne	0x1b3578
00000000001b354c	ldr	x8, [x19]
00000000001b3550	ldr	x8, [x8, #0x20]
00000000001b3554	mov	x0, x19
00000000001b3558	blr	x8
00000000001b355c	sub	x1, x29, #0xe4
00000000001b3560	bl	__Z14ccIsAtomInRingRK10ccMoleculeRKi
00000000001b3564	tbnz	w0, #0x0, 0x1b3868
00000000001b3568	ldursw	x8, [x29, #-0xe4]
00000000001b356c	ldr	x9, [x19, #0x8c0]
00000000001b3570	ldr	x8, [x9, x8, lsl #3]
00000000001b3574	ldr	w8, [x8, #0x14]
00000000001b3578	cmp	w8, #0x7
00000000001b357c	b.ne	0x1b35c8
00000000001b3580	ldr	x8, [x19]
00000000001b3584	ldr	x8, [x8, #0x20]
00000000001b3588	mov	x0, x19
00000000001b358c	blr	x8
00000000001b3590	sub	x8, x29, #0x88
00000000001b3594	mov	w1, #0x7
00000000001b3598	mov	w2, #0x0
00000000001b359c	bl	__ZNK10ccMolecule14GetAtomsOfTypeEib
00000000001b35a0	ldur	w20, [x29, #-0x34]
00000000001b35a4	tbz	w20, #0x1f, 0x1b35b8
00000000001b35a8	sub	x0, x29, #0x88
00000000001b35ac	bl	__ZNK5ccSet14CountTotalBitsEv
00000000001b35b0	mov	x20, x0
00000000001b35b4	stur	w0, [x29, #-0x34]
00000000001b35b8	sub	x0, x29, #0x88
00000000001b35bc	bl	__ZN5ccSetD1Ev
00000000001b35c0	cmp	w20, #0x1
00000000001b35c4	b.eq	0x1b3868
00000000001b35c8	ldr	x8, [x19]
00000000001b35cc	ldr	x8, [x8, #0x20]
00000000001b35d0	mov	x0, x19
00000000001b35d4	blr	x8
00000000001b35d8	mov	w1, #0x0
00000000001b35dc	bl	__ZNK10ccMolecule11GetRingInfoEN10ccRingInfo14PerceptionTypeE
00000000001b35e0	mov	x20, x0
00000000001b35e4	sub	x0, x29, #0x88
00000000001b35e8	mov	w1, #-0x1
00000000001b35ec	bl	__ZN5ccSetC1Ei
00000000001b35f0	ldr	x8, [x19]
00000000001b35f4	ldr	x8, [x8, #0x20]
00000000001b35f8	mov	x0, x19
00000000001b35fc	blr	x8
00000000001b3600	ldr	x8, [x0]
00000000001b3604	ldr	x8, [x8, #0x130]
00000000001b3608	blr	x8
00000000001b360c	sub	w2, w0, #0x1
00000000001b3610	sub	x0, x29, #0x88
00000000001b3614	mov	w1, #0x0
00000000001b3618	bl	__ZN5ccSet9FillRangeEii
00000000001b361c	sub	x8, x29, #0xe0
00000000001b3620	sub	x1, x29, #0x88
00000000001b3624	mov	x0, x20
00000000001b3628	mov	w2, #0x0
00000000001b362c	mov	w3, #0x0
00000000001b3630	bl	__ZNK10ccRingInfo13GetAtomsRingsERK5ccSetNS_16FindRingAtomTypeENS_8RingTypeE
00000000001b3634	add	x8, sp, #0x538
00000000001b3638	sub	x1, x29, #0xe0
00000000001b363c	mov	x0, x20
00000000001b3640	bl	__ZNK10ccRingInfo8GetAtomsERK5ccSet
00000000001b3644	add	x8, sp, #0x590
00000000001b3648	sub	x0, x29, #0x88
00000000001b364c	add	x1, sp, #0x538
00000000001b3650	bl	__ZNK5ccSetmiERKS_
00000000001b3654	add	x0, sp, #0x538
00000000001b3658	bl	__ZN5ccSetD1Ev
00000000001b365c	ldr	x8, [x19]
00000000001b3660	ldr	x8, [x8, #0x20]
00000000001b3664	mov	x0, x19
00000000001b3668	blr	x8
00000000001b366c	add	x8, sp, #0x4e0
00000000001b3670	mov	w1, #0x6
00000000001b3674	mov	w2, #0x0
00000000001b3678	bl	__ZNK10ccMolecule14GetAtomsOfTypeEib
00000000001b367c	add	x8, sp, #0x538
00000000001b3680	add	x0, sp, #0x4e0
00000000001b3684	add	x1, sp, #0x590
00000000001b3688	bl	__ZNK5ccSetanERKS_
00000000001b368c	add	x0, sp, #0x4e0
00000000001b3690	bl	__ZN5ccSetD1Ev
00000000001b3694	ldr	w8, [sp, #0x588]
00000000001b3698	cmn	w8, #0x1
00000000001b369c	b.eq	0x1b3b44
00000000001b36a0	ldr	x8, [x19]
00000000001b36a4	ldr	x8, [x8, #0x20]
00000000001b36a8	mov	x0, x19
00000000001b36ac	blr	x8
00000000001b36b0	add	x8, sp, #0x488
00000000001b36b4	mov	w1, #0x6
00000000001b36b8	mov	w2, #0x0
00000000001b36bc	bl	__ZNK10ccMolecule14GetAtomsOfTypeEib
00000000001b36c0	add	x8, sp, #0x4e0
00000000001b36c4	add	x0, sp, #0x488
00000000001b36c8	add	x1, sp, #0x538
00000000001b36cc	bl	__ZNK5ccSetmiERKS_
00000000001b36d0	add	x0, sp, #0x488
00000000001b36d4	bl	__ZN5ccSetD1Ev
00000000001b36d8	ldr	x8, [x19]
00000000001b36dc	ldr	x8, [x8, #0x20]
00000000001b36e0	mov	x0, x19
00000000001b36e4	blr	x8
00000000001b36e8	mov	x21, x0
00000000001b36ec	ldr	x8, [x19]
00000000001b36f0	ldr	x8, [x8, #0x20]
00000000001b36f4	mov	x0, x19
00000000001b36f8	blr	x8
00000000001b36fc	add	x8, sp, #0x3d8
00000000001b3700	mov	w1, #0x7
00000000001b3704	mov	w2, #0x0
00000000001b3708	bl	__ZNK10ccMolecule14GetAtomsOfTypeEib
00000000001b370c	add	x8, sp, #0x430
00000000001b3710	add	x1, sp, #0x3d8
00000000001b3714	mov	x0, x21
00000000001b3718	bl	__Z10ccAlpha_AARK10ccMoleculeRK5ccSet
00000000001b371c	ldr	x8, [x19]
00000000001b3720	ldr	x8, [x8, #0x20]
00000000001b3724	mov	x0, x19
00000000001b3728	blr	x8
00000000001b372c	add	x8, sp, #0x380
00000000001b3730	mov	w1, #0x6
00000000001b3734	mov	w2, #0x0
00000000001b3738	bl	__ZNK10ccMolecule14GetAtomsOfTypeEib
00000000001b373c	add	x8, sp, #0x488
00000000001b3740	add	x0, sp, #0x430
00000000001b3744	add	x1, sp, #0x380
00000000001b3748	bl	__ZNK5ccSetanERKS_
00000000001b374c	add	x0, sp, #0x380
00000000001b3750	bl	__ZN5ccSetD1Ev
00000000001b3754	add	x0, sp, #0x430
00000000001b3758	bl	__ZN5ccSetD1Ev
00000000001b375c	add	x0, sp, #0x3d8
00000000001b3760	bl	__ZN5ccSetD1Ev
00000000001b3764	ldr	x8, [x19]
00000000001b3768	ldr	x8, [x8, #0x20]
00000000001b376c	mov	x0, x19
00000000001b3770	blr	x8
00000000001b3774	mov	x21, x0
00000000001b3778	ldr	x8, [x19]
00000000001b377c	ldr	x8, [x8, #0x20]
00000000001b3780	mov	x0, x19
00000000001b3784	blr	x8
00000000001b3788	add	x8, sp, #0x380
00000000001b378c	mov	w1, #0x7
00000000001b3790	mov	w2, #0x0
00000000001b3794	bl	__ZNK10ccMolecule14GetAtomsOfTypeEib
00000000001b3798	add	x8, sp, #0x3d8
00000000001b379c	add	x1, sp, #0x380
00000000001b37a0	mov	x0, x21
00000000001b37a4	bl	__Z10ccAlpha_ABRK10ccMoleculeRK5ccSet
00000000001b37a8	ldr	x8, [x19]
00000000001b37ac	ldr	x8, [x8, #0x20]
00000000001b37b0	mov	x0, x19
00000000001b37b4	blr	x8
00000000001b37b8	add	x8, sp, #0x328
00000000001b37bc	add	x1, sp, #0x488
00000000001b37c0	bl	__Z10ccAlpha_ABRK10ccMoleculeRK5ccSet
00000000001b37c4	add	x8, sp, #0x430
00000000001b37c8	add	x0, sp, #0x3d8
00000000001b37cc	add	x1, sp, #0x328
00000000001b37d0	bl	__ZNK5ccSetanERKS_
00000000001b37d4	add	x0, sp, #0x328
00000000001b37d8	bl	__ZN5ccSetD1Ev
00000000001b37dc	add	x0, sp, #0x3d8
00000000001b37e0	bl	__ZN5ccSetD1Ev
00000000001b37e4	add	x0, sp, #0x380
00000000001b37e8	bl	__ZN5ccSetD1Ev
00000000001b37ec	add	x0, sp, #0x3d8
; ... (truncated 944 instructions)
```

### `SNNamedObject::GetBaseMap(std::__1::map<int, std::__1::map<SNLocant, std::__1::vector<int, std::__1::allocator<int>>, std::__1::less<SNLocant>, std::__1::allocator<std::__1::pair<SNLocant const, std::__1::vector<int, std::__1::allocator<int>>>>>, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, std::__1::map<SNLocant, std::__1::vector<int, std::__1::allocator<int>>, std::__1::less<SNLocant>, std::__1::allocator<std::__1::pair<SNLocant const, std::__1::vector<int, std::__1::allocator<int>>>>>>>>&, std::__1::map<int, std::__1::map<SNLocant, std::__1::vector<int, std::__1::allocator<int>>, std::__1::less<SNLocant>, std::__1::allocator<std::__1::pair<SNLocant const, std::__1::vector<int, std::__1::allocator<int>>>>>, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, std::__1::map<SNLocant, std::__1::vector<int, std::__1::allocator<int>>, std::__1::less<SNLocant>, std::__1::allocator<std::__1::pair<SNLocant const, std::__1::vector<int, std::__1::allocator<int>>>>>>>>&, ccSet&)`

- **符号原名**：`__ZN13SNNamedObject10GetBaseMapERNSt3__13mapIiNS1_I8SNLocantNS0_6vectorIiNS0_9allocatorIiEEEENS0_4lessIS2_EENS4_INS0_4pairIKS2_S6_EEEEEENS7_IiEENS4_INS9_IKiSD_EEEEEESJ_R5ccSet`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：1191 行

```asm
00000000001c10dc	stp	x28, x27, [sp, #-0x60]!
00000000001c10e0	stp	x26, x25, [sp, #0x10]
00000000001c10e4	stp	x24, x23, [sp, #0x20]
00000000001c10e8	stp	x22, x21, [sp, #0x30]
00000000001c10ec	stp	x20, x19, [sp, #0x40]
00000000001c10f0	stp	x29, x30, [sp, #0x50]
00000000001c10f4	add	x29, sp, #0x50
00000000001c10f8	sub	sp, sp, #0x310
00000000001c10fc	mov	x23, x2
00000000001c1100	mov	x19, x1
00000000001c1104	mov	x24, x0
00000000001c1108	add	x28, sp, #0xf0
00000000001c110c	ldr	x8, [x0]
00000000001c1110	ldr	x8, [x8, #0x10]
00000000001c1114	blr	x8
00000000001c1118	str	x24, [sp, #0x28]
00000000001c111c	cbz	w0, 0x1c126c
00000000001c1120	ldr	x8, [x24, #0x258]
00000000001c1124	add	x25, x24, #0x260
00000000001c1128	cmp	x8, #0x0
00000000001c112c	csel	x0, x25, x8, eq
00000000001c1130	sub	x8, x29, #0xb8
00000000001c1134	bl	__ZNK15SNParentHydride20GetAllPrincipalAtomsEv
00000000001c1138	ldr	x8, [x24]
00000000001c113c	ldr	x8, [x8, #0x220]
00000000001c1140	mov	x0, x24
00000000001c1144	blr	x8
00000000001c1148	mov	x22, x0
00000000001c114c	ldr	x8, [x24, #0x258]
00000000001c1150	cmp	x8, #0x0
00000000001c1154	csel	x8, x25, x8, eq
00000000001c1158	add	x0, x8, #0x308
00000000001c115c	add	x8, sp, #0x1f8
00000000001c1160	sub	x1, x29, #0xb8
00000000001c1164	bl	__ZNK5ccSetplERKS_
00000000001c1168	add	x8, sp, #0x250
00000000001c116c	add	x1, sp, #0x1f8
00000000001c1170	mov	x0, x22
00000000001c1174	bl	__ZNK5ccSetanERKS_
00000000001c1178	add	x0, sp, #0x1f8
00000000001c117c	bl	__ZN5ccSetD1Ev
00000000001c1180	ldr	x8, [x24, #0x258]
00000000001c1184	cmp	x8, #0x0
00000000001c1188	csel	x8, x25, x8, eq
00000000001c118c	ldr	x9, [x8, #0x558]
00000000001c1190	ldr	x8, [x8, #0x550]
00000000001c1194	sub	x8, x9, x8
00000000001c1198	lsr	x8, x8, #3
00000000001c119c	cmp	w8, #0x1
00000000001c11a0	b.lt	0x1c189c
00000000001c11a4	add	x8, sp, #0x1a0
00000000001c11a8	add	x21, x8, #0x8
00000000001c11ac	stp	xzr, xzr, [x28, #0xb8]
00000000001c11b0	str	x21, [x28, #0xb0]
00000000001c11b4	ldr	x8, [x24]
00000000001c11b8	ldr	x8, [x8, #0x278]
00000000001c11bc	add	x1, sp, #0x1a0
00000000001c11c0	mov	x0, x24
00000000001c11c4	blr	x8
00000000001c11c8	ldr	x20, [x28, #0xb0]
00000000001c11cc	cmp	x20, x21
00000000001c11d0	b.eq	0x1c1890
00000000001c11d4	add	x22, x20, #0x1c
00000000001c11d8	ldr	x8, [x24, #0x258]
00000000001c11dc	cmp	x8, #0x0
00000000001c11e0	csel	x0, x25, x8, eq
00000000001c11e4	add	x8, sp, #0x1f8
00000000001c11e8	mov	x1, x22
00000000001c11ec	mov	w2, #0x1
00000000001c11f0	bl	__ZNK15SNParentHydride19GetParentAtomLocantERKib
00000000001c11f4	add	x1, x20, #0x20
00000000001c11f8	str	x1, [x28, #0x58]
00000000001c11fc	adrp	x2, 2019 ; 0x9a4000
00000000001c1200	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000001c1204	add	x3, sp, #0x148
00000000001c1208	add	x4, sp, #0xf0
00000000001c120c	mov	x0, x23
00000000001c1210	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_3mapI8SNLocantNS_6vectorIiNS_9allocatorIiEEEENS_4lessIS3_EENS5_INS_4pairIKS3_S7_EEEEEEEENS_19__map_value_compareIiSF_NS8_IiEELb1EEENS5_ISF_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSP_IJEEEEEENSA_INS_15__tree_iteratorISF_PNS_11__tree_nodeISF_PvEElEEbEERKT_DpOT0_
00000000001c1214	add	x0, x0, #0x28
00000000001c1218	add	x8, sp, #0x1f8
00000000001c121c	str	x8, [x28, #0x58]
00000000001c1220	adrp	x2, 2019 ; 0x9a4000
00000000001c1224	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000001c1228	add	x1, sp, #0x1f8
00000000001c122c	add	x3, sp, #0x148
00000000001c1230	add	x4, sp, #0xf0
00000000001c1234	bl	__ZNSt3__16__treeINS_12__value_typeI8SNLocantNS_6vectorIiNS_9allocatorIiEEEEEENS_19__map_value_compareIS2_S7_NS_4lessIS2_EELb1EEENS4_IS7_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSI_IJEEEEEENS_4pairINS_15__tree_iteratorIS7_PNS_11__tree_nodeIS7_PvEElEEbEERKT_DpOT0_
00000000001c1238	mov	x23, x0
00000000001c123c	ldrsw	x8, [x22]
00000000001c1240	ldr	x9, [x24, #0x8c0]
00000000001c1244	ldr	x8, [x9, x8, lsl #3]
00000000001c1248	ldr	w20, [x8, #0x14]
00000000001c124c	ldr	x10, [x0, #0x80]
00000000001c1250	mov	x8, x0
00000000001c1254	ldr	x11, [x8, #0x88]!
00000000001c1258	cmp	x10, x11
00000000001c125c	b.hs	0x1c17fc
00000000001c1260	str	w20, [x10], #0x4
00000000001c1264	str	x10, [x23, #0x80]
00000000001c1268	b	0x1c1888
00000000001c126c	add	x8, x28, #0x8
00000000001c1270	stp	xzr, xzr, [x28, #0x8]
00000000001c1274	str	x8, [sp, #0x20]
00000000001c1278	str	x8, [x28]
00000000001c127c	sub	x0, x29, #0xb8
00000000001c1280	mov	w1, #-0x1
00000000001c1284	bl	__ZN5ccSetC1Ei
00000000001c1288	ldr	x8, [x24, #0x258]
00000000001c128c	add	x27, x24, #0x260
00000000001c1290	cmp	x8, #0x0
00000000001c1294	csel	x0, x27, x8, eq
00000000001c1298	add	x8, sp, #0x250
00000000001c129c	bl	__ZNK15SNParentHydride20GetAllPrincipalAtomsEv
00000000001c12a0	ldr	x8, [x24, #0x258]
00000000001c12a4	cmp	x8, #0x0
00000000001c12a8	csel	x0, x27, x8, eq
00000000001c12ac	ldr	x8, [x0]
00000000001c12b0	ldr	x8, [x8, #0xc8]
00000000001c12b4	blr	x8
00000000001c12b8	cbz	w0, 0x1c1380
00000000001c12bc	add	x21, x24, #0x7e0
00000000001c12c0	mov	x0, x21
00000000001c12c4	mov	w1, #0x0
00000000001c12c8	bl	__ZNK10ccMolecule11GetRingInfoEN10ccRingInfo14PerceptionTypeE
00000000001c12cc	mov	x22, x0
00000000001c12d0	ldr	x8, [x24, #0x258]
00000000001c12d4	cmp	x8, #0x0
00000000001c12d8	csel	x0, x27, x8, eq
00000000001c12dc	ldr	x8, [x0]
00000000001c12e0	ldr	x8, [x8, #0xe8]
00000000001c12e4	blr	x8
00000000001c12e8	mov	w1, #-0x1
00000000001c12ec	bl	__ZNK5ccSet7NextMemEi
00000000001c12f0	mov	x1, x0
00000000001c12f4	add	x8, sp, #0x1f8
00000000001c12f8	mov	x0, x22
00000000001c12fc	bl	__ZNK10ccRingInfo15GetRBlocksAtomsEi
00000000001c1300	sub	x0, x29, #0xb8
00000000001c1304	add	x1, sp, #0x1f8
00000000001c1308	bl	__ZN5ccSetaSERKS_
00000000001c130c	add	x0, sp, #0x1f8
00000000001c1310	bl	__ZN5ccSetD1Ev
00000000001c1314	ldr	x8, [x24, #0x258]
00000000001c1318	cmp	x8, #0x0
00000000001c131c	csel	x0, x27, x8, eq
00000000001c1320	ldr	x8, [x0]
00000000001c1324	ldr	x8, [x8, #0xd0]
00000000001c1328	blr	x8
00000000001c132c	cmp	w0, #0x2
00000000001c1330	b.ne	0x1c13a8
00000000001c1334	mov	x0, x21
00000000001c1338	mov	w1, #0x0
00000000001c133c	bl	__ZNK10ccMolecule11GetRingInfoEN10ccRingInfo14PerceptionTypeE
00000000001c1340	mov	x21, x0
00000000001c1344	ldr	x8, [x24, #0x258]
00000000001c1348	cmp	x8, #0x0
00000000001c134c	csel	x0, x27, x8, eq
00000000001c1350	ldr	x8, [x0]
00000000001c1354	ldr	x8, [x8, #0xe8]
00000000001c1358	blr	x8
00000000001c135c	bl	__ZNK5ccSet7LastMemEv
00000000001c1360	mov	x1, x0
00000000001c1364	add	x8, sp, #0x1f8
00000000001c1368	mov	x0, x21
00000000001c136c	bl	__ZNK10ccRingInfo15GetRBlocksAtomsEi
00000000001c1370	add	x0, sp, #0x250
00000000001c1374	add	x1, sp, #0x1f8
00000000001c1378	bl	__ZN5ccSetaSERKS_
00000000001c137c	b	0x1c13a0
00000000001c1380	ldr	x8, [x24]
00000000001c1384	ldr	x9, [x8, #0x88]
00000000001c1388	add	x8, sp, #0x1f8
00000000001c138c	mov	x0, x24
00000000001c1390	blr	x9
00000000001c1394	sub	x0, x29, #0xb8
00000000001c1398	add	x1, sp, #0x1f8
00000000001c139c	bl	__ZN5ccSetaSERKS_
00000000001c13a0	add	x0, sp, #0x1f8
00000000001c13a4	bl	__ZN5ccSetD1Ev
00000000001c13a8	sub	x0, x29, #0xb8
00000000001c13ac	mov	w1, #-0x1
00000000001c13b0	bl	__ZNK5ccSet7NextMemEi
00000000001c13b4	add	x21, x24, #0x7e0
00000000001c13b8	add	x20, sp, #0x38
00000000001c13bc	adrp	x22, 2019 ; 0x9a4000
00000000001c13c0	ldr	x22, [x22, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000001c13c4	str	w0, [sp, #0x38]
00000000001c13c8	cmn	w0, #0x1
00000000001c13cc	b.eq	0x1c1484
00000000001c13d0	add	x8, sp, #0x1f8
00000000001c13d4	add	x1, sp, #0x38
00000000001c13d8	mov	x0, x21
00000000001c13dc	bl	__Z10ccAlpha_AARK10ccMoleculeRKi
00000000001c13e0	add	x0, sp, #0x250
00000000001c13e4	add	x1, sp, #0x1f8
00000000001c13e8	bl	__ZNK5ccSet10IntersectsERKS_
00000000001c13ec	cbz	w0, 0x1c146c
00000000001c13f0	add	x8, sp, #0x1a0
00000000001c13f4	add	x0, sp, #0x250
00000000001c13f8	add	x1, sp, #0x1f8
00000000001c13fc	bl	__ZNK5ccSetanERKS_
00000000001c1400	ldr	w0, [sp, #0x1f4]
00000000001c1404	tbz	w0, #0x1f, 0x1c1414
00000000001c1408	add	x0, sp, #0x1a0
00000000001c140c	bl	__ZNK5ccSet14CountTotalBitsEv
00000000001c1410	str	w0, [sp, #0x1f4]
00000000001c1414	cmp	w0, #0x1
00000000001c1418	b.ne	0x1c1464
00000000001c141c	add	x8, sp, #0x148
00000000001c1420	add	x0, sp, #0x1a0
00000000001c1424	add	x1, sp, #0x1f8
00000000001c1428	bl	__ZNK5ccSetanERKS_
00000000001c142c	add	x0, sp, #0x148
00000000001c1430	mov	w1, #-0x1
00000000001c1434	bl	__ZNK5ccSet7NextMemEi
00000000001c1438	mov	x23, x0
00000000001c143c	str	x20, [sp, #0x98]
00000000001c1440	add	x0, sp, #0xf0
00000000001c1444	add	x1, sp, #0x38
00000000001c1448	add	x3, sp, #0x98
00000000001c144c	sub	x4, x29, #0x60
00000000001c1450	mov	x2, x22
00000000001c1454	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
00000000001c1458	str	w23, [x0, #0x20]
00000000001c145c	add	x0, sp, #0x148
00000000001c1460	bl	__ZN5ccSetD1Ev
00000000001c1464	add	x0, sp, #0x1a0
00000000001c1468	bl	__ZN5ccSetD1Ev
00000000001c146c	add	x0, sp, #0x1f8
00000000001c1470	bl	__ZN5ccSetD1Ev
00000000001c1474	ldr	w1, [sp, #0x38]
00000000001c1478	sub	x0, x29, #0xb8
00000000001c147c	bl	__ZNK5ccSet7NextMemEi
00000000001c1480	b	0x1c13c4
00000000001c1484	ldr	x8, [x28, #0x10]
00000000001c1488	cbnz	x8, 0x1c1494
00000000001c148c	mov	w0, #0x424
00000000001c1490	bl	__Z16ThrowSNExceptioni
00000000001c1494	ldr	x23, [x28]
00000000001c1498	ldr	x8, [sp, #0x20]
00000000001c149c	cmp	x23, x8
00000000001c14a0	b.eq	0x1c17dc
00000000001c14a4	adrp	x22, 2019 ; 0x9a4000
00000000001c14a8	ldr	x22, [x22, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000001c14ac	mov	x26, x23
00000000001c14b0	ldr	w1, [x26, #0x1c]!
00000000001c14b4	mov	x24, x26
00000000001c14b8	ldr	w2, [x24, #0x4]!
00000000001c14bc	mov	x0, x21
00000000001c14c0	bl	__Z10ccFindBondRK10ccMoleculeii
; ... (truncated 941 instructions)
```

### `SNNamedObject::GetSimpleTrivialName() const`

- **符号原名**：`__ZNK13SNNamedObject20GetSimpleTrivialNameEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：1077 行

```asm
00000000005af2ec	sub	sp, sp, #0x1f0
00000000005af2f0	stp	x28, x27, [sp, #0x190]
00000000005af2f4	stp	x26, x25, [sp, #0x1a0]
00000000005af2f8	stp	x24, x23, [sp, #0x1b0]
00000000005af2fc	stp	x22, x21, [sp, #0x1c0]
00000000005af300	stp	x20, x19, [sp, #0x1d0]
00000000005af304	stp	x29, x30, [sp, #0x1e0]
00000000005af308	add	x29, sp, #0x1e0
00000000005af30c	mov	x20, x0
00000000005af310	mov	x19, x8
00000000005af314	ldr	x8, [x0]
00000000005af318	ldr	x8, [x8, #0x10]
00000000005af31c	blr	x8
00000000005af320	cbz	w0, 0x5af330
00000000005af324	stp	xzr, xzr, [x19]
00000000005af328	str	xzr, [x19, #0x10]
00000000005af32c	b	0x5b0260
00000000005af330	ldr	x9, [x20, #0x8c8]
00000000005af334	ldr	x8, [x20, #0x8c0]
00000000005af338	sub	x9, x9, x8
00000000005af33c	lsr	x9, x9, #3
00000000005af340	sub	w9, w9, #0x1
00000000005af344	cmp	w9, #0x3
00000000005af348	b.hi	0x5b000c
00000000005af34c	add	x28, sp, #0xc0
00000000005af350	add	x21, x20, #0x7e0
00000000005af354	adrp	x10, 953 ; 0x968000
00000000005af358	add	x10, x10, #0x7fd
00000000005af35c	adr	x11, #16
00000000005af360	ldrb	w12, [x10, x9]
00000000005af364	add	x11, x11, x12, lsl #2
00000000005af368	br	x11
00000000005af36c	ldr	x8, [x8]
00000000005af370	ldr	w22, [x8, #0x14]
00000000005af374	str	w22, [sp, #0xc0]
00000000005af378	ldr	w23, [x8, #0x30]
00000000005af37c	mov	x0, x21
00000000005af380	bl	__ZNK10ccMolecule14GetValenceInfoEv
00000000005af384	cmp	w23, #0x1
00000000005af388	b.lt	0x5af754
00000000005af38c	cmp	w22, #0x1
00000000005af390	b.ne	0x5af324
00000000005af394	adrp	x1, 900 ; 0x933000
00000000005af398	add	x1, x1, #0xd6f ; literal pool for: "hydrogen cation"
00000000005af39c	b	0x5b0014
00000000005af3a0	str	wzr, [sp, #0xc0]
00000000005af3a4	add	x1, sp, #0xc0
00000000005af3a8	mov	x0, x21
00000000005af3ac	bl	__Z7ccNatchRK10ccMoleculeRKi
00000000005af3b0	cmp	w0, #0x2
00000000005af3b4	b.ne	0x5af3c0
00000000005af3b8	mov	w8, #0x1
00000000005af3bc	str	w8, [sp, #0xc0]
00000000005af3c0	stur	wzr, [x29, #-0xc0]
00000000005af3c4	add	x1, sp, #0xc0
00000000005af3c8	sub	x2, x29, #0xc0
00000000005af3cc	mov	x0, x21
00000000005af3d0	bl	__Z7ccAatchRK10ccMoleculeRKiS3_
00000000005af3d4	str	w0, [sp, #0x68]
00000000005af3d8	add	x1, sp, #0x68
00000000005af3dc	add	x2, sp, #0xc0
00000000005af3e0	mov	x0, x21
00000000005af3e4	mov	x3, #0x0
00000000005af3e8	bl	__Z11ccOtherAtomRK10ccMoleculeRKiS3_PK5ccSet
00000000005af3ec	str	w0, [sp, #0x10]
00000000005af3f0	ldrsw	x8, [sp, #0xc0]
00000000005af3f4	ldr	x9, [x20, #0x8c0]
00000000005af3f8	ldr	x8, [x9, x8, lsl #3]
00000000005af3fc	ldr	w27, [x8, #0x14]
00000000005af400	ldrsw	x10, [sp, #0x68]
00000000005af404	ldr	x10, [x9, x10, lsl #3]
00000000005af408	ldr	x9, [x9, w0, sxtw #3]
00000000005af40c	ldr	w25, [x10, #0x14]
00000000005af410	ldr	w26, [x9, #0x14]
00000000005af414	stur	w26, [x29, #-0x64]
00000000005af418	ldr	w22, [x8, #0x30]
00000000005af41c	ldr	w24, [x10, #0x30]
00000000005af420	ldr	w28, [x9, #0x30]
00000000005af424	mov	x0, x21
00000000005af428	bl	__ZNK10ccMolecule14GetValenceInfoEv
00000000005af42c	ldrsw	x8, [sp, #0xc0]
00000000005af430	ldr	x9, [x0, #0x60]
00000000005af434	ldrb	w8, [x9, x8]
00000000005af438	and	w9, w8, #0xf
00000000005af43c	add	w8, w9, w8, lsr #4
00000000005af440	str	w8, [sp, #0x8]
00000000005af444	mov	x0, x21
00000000005af448	bl	__ZNK10ccMolecule14GetValenceInfoEv
00000000005af44c	mov	x0, x21
00000000005af450	bl	__ZNK10ccMolecule14GetValenceInfoEv
00000000005af454	ldrsw	x9, [sp, #0x10]
00000000005af458	ldr	x8, [x0, #0x60]
00000000005af45c	ldrb	w8, [x8, x9]
00000000005af460	and	w10, w8, #0xf
00000000005af464	add	w8, w10, w8, lsr #4
00000000005af468	cmp	w27, w26
00000000005af46c	b.gt	0x5af634
00000000005af470	ccmp	w22, w28, #0x4, eq
00000000005af474	b.gt	0x5af634
00000000005af478	mov	x23, x26
00000000005af47c	mov	x26, x27
00000000005af480	mov	x27, x22
00000000005af484	mov	x22, x28
00000000005af488	ldr	w9, [sp, #0x8]
00000000005af48c	stp	w9, w8, [sp, #0x4]
00000000005af490	b	0x5af650
00000000005af494	sub	x8, x29, #0xc0
00000000005af498	mov	x0, x21
00000000005af49c	mov	w1, #0x6
00000000005af4a0	mov	w2, #0x0
00000000005af4a4	bl	__ZNK10ccMolecule14GetAtomsOfTypeEib
00000000005af4a8	ldur	w0, [x29, #-0x6c]
00000000005af4ac	tbz	w0, #0x1f, 0x5af4bc
00000000005af4b0	sub	x0, x29, #0xc0
00000000005af4b4	bl	__ZNK5ccSet14CountTotalBitsEv
00000000005af4b8	stur	w0, [x29, #-0x6c]
00000000005af4bc	cmp	w0, #0x1
00000000005af4c0	b.ne	0x5af740
00000000005af4c4	bl	__Z13GetHalogenSetv
00000000005af4c8	mov	x1, x0
00000000005af4cc	add	x8, sp, #0xc0
00000000005af4d0	mov	x0, x21
00000000005af4d4	mov	w2, #0x0
00000000005af4d8	bl	__ZNK10ccMolecule14GetAtomsOfTypeERK5ccSetb
00000000005af4dc	ldr	w8, [sp, #0x110]
00000000005af4e0	cmn	w8, #0x1
00000000005af4e4	b.eq	0x5afffc
00000000005af4e8	add	x0, sp, #0xc0
00000000005af4ec	mov	w1, #-0x1
00000000005af4f0	bl	__ZNK5ccSet7NextMemEi
00000000005af4f4	ldr	x8, [x20, #0x8c0]
00000000005af4f8	ldr	x8, [x8, w0, sxtw #3]
00000000005af4fc	ldr	w22, [x8, #0x14]
00000000005af500	add	x8, sp, #0x68
00000000005af504	mov	x0, x21
00000000005af508	mov	x1, x22
00000000005af50c	mov	w2, #0x0
00000000005af510	bl	__ZNK10ccMolecule14GetAtomsOfTypeEib
00000000005af514	add	x0, sp, #0x68
00000000005af518	add	x1, sp, #0xc0
00000000005af51c	bl	__ZNK5ccSet8ContainsERKS_
00000000005af520	mov	x23, x0
00000000005af524	add	x0, sp, #0x68
00000000005af528	bl	__ZN5ccSetD1Ev
00000000005af52c	tbz	w23, #0x0, 0x5af89c
00000000005af530	sub	x0, x29, #0xc0
00000000005af534	mov	w1, #-0x1
00000000005af538	bl	__ZNK5ccSet7NextMemEi
00000000005af53c	stur	w0, [x29, #-0x64]
00000000005af540	add	x8, sp, #0x68
00000000005af544	sub	x1, x29, #0x64
00000000005af548	mov	x0, x21
00000000005af54c	bl	__Z10ccAlpha_AARK10ccMoleculeRKi
00000000005af550	add	x0, sp, #0x68
00000000005af554	add	x1, sp, #0xc0
00000000005af558	bl	__ZNK5ccSet8ContainsERKS_
00000000005af55c	tbz	w0, #0x0, 0x5af954
00000000005af560	add	x0, sp, #0xc0
00000000005af564	mov	w1, #-0x1
00000000005af568	bl	__ZNK5ccSet7NextMemEi
00000000005af56c	mov	x23, x0
00000000005af570	cmn	w23, #0x1
00000000005af574	b.eq	0x5afb9c
00000000005af578	ldur	w2, [x29, #-0x64]
00000000005af57c	mov	x0, x21
00000000005af580	mov	x1, x23
00000000005af584	bl	__Z10ccFindBondRK10ccMoleculeii
00000000005af588	ldr	x8, [x20, #0x8d8]
00000000005af58c	ldr	x8, [x8, w0, sxtw #3]
00000000005af590	ldr	w8, [x8, #0x1c]
00000000005af594	cmp	w8, #0x1
00000000005af598	b.ne	0x5afbf0
00000000005af59c	add	x0, sp, #0xc0
00000000005af5a0	mov	x1, x23
00000000005af5a4	bl	__ZNK5ccSet7NextMemEi
00000000005af5a8	mov	x23, x0
00000000005af5ac	b	0x5af570
00000000005af5b0	ldr	x9, [x20, #0x8e0]
00000000005af5b4	ldr	x10, [x20, #0x8d8]
00000000005af5b8	sub	x9, x9, x10
00000000005af5bc	and	x9, x9, #0x7fffffff8
00000000005af5c0	cmp	x9, #0x8
00000000005af5c4	b.ne	0x5af324
00000000005af5c8	ldp	x9, x8, [x8]
00000000005af5cc	ldr	w23, [x9, #0x14]
00000000005af5d0	str	w23, [sp, #0x10]
00000000005af5d4	ldr	w22, [x8, #0x14]
00000000005af5d8	stur	w22, [x29, #-0x64]
00000000005af5dc	ldr	w24, [x9, #0x30]
00000000005af5e0	ldr	w26, [x8, #0x30]
00000000005af5e4	mov	x0, x21
00000000005af5e8	bl	__ZNK10ccMolecule14GetValenceInfoEv
00000000005af5ec	ldr	x8, [x0, #0x60]
00000000005af5f0	ldrb	w8, [x8]
00000000005af5f4	and	w9, w8, #0xf
00000000005af5f8	add	w25, w9, w8, lsr #4
00000000005af5fc	mov	x0, x21
00000000005af600	bl	__ZNK10ccMolecule14GetValenceInfoEv
00000000005af604	ldr	x8, [x0, #0x60]
00000000005af608	ldrb	w8, [x8, #0x1]
00000000005af60c	and	w9, w8, #0xf
00000000005af610	add	w8, w9, w8, lsr #4
00000000005af614	cmp	w23, w22
00000000005af618	b.le	0x5af77c
00000000005af61c	str	w22, [sp, #0x10]
00000000005af620	stur	w23, [x29, #-0x64]
00000000005af624	mov	x21, x23
00000000005af628	mov	x27, x26
00000000005af62c	mov	x26, x8
00000000005af630	b	0x5af794
00000000005af634	ldr	w10, [sp, #0xc0]
00000000005af638	str	w9, [sp, #0xc0]
00000000005af63c	str	w10, [sp, #0x10]
00000000005af640	stur	w27, [x29, #-0x64]
00000000005af644	mov	x23, x27
00000000005af648	mov	x27, x28
00000000005af64c	str	w8, [sp, #0x4]
00000000005af650	stur	wzr, [x29, #-0xc0]
00000000005af654	add	x1, sp, #0xc0
00000000005af658	sub	x2, x29, #0xc0
00000000005af65c	mov	x0, x21
00000000005af660	bl	__Z7ccBatchRK10ccMoleculeRKiS3_
00000000005af664	ldr	x8, [x20, #0x8d8]
00000000005af668	ldr	x8, [x8, w0, sxtw #3]
00000000005af66c	ldr	w28, [x8, #0x1c]
00000000005af670	stur	wzr, [x29, #-0xc0]
00000000005af674	add	x1, sp, #0x10
00000000005af678	sub	x2, x29, #0xc0
00000000005af67c	mov	x0, x21
00000000005af680	bl	__Z7ccBatchRK10ccMoleculeRKiS3_
00000000005af684	ldr	x8, [x20, #0x8d8]
00000000005af688	ldr	x8, [x8, w0, sxtw #3]
00000000005af68c	ldr	w20, [x8, #0x1c]
00000000005af690	cmp	w26, #0x6
00000000005af694	b.ne	0x5afce0
00000000005af698	cmp	w25, #0x7
00000000005af69c	b.ne	0x5afce0
00000000005af6a0	bl	__Z11csGetPTablev
00000000005af6a4	cmp	w23, #0x34
00000000005af6a8	b.hi	0x5af6d0
00000000005af6ac	mov	w8, w23
00000000005af6b0	mov	w9, #0x1
00000000005af6b4	lsl	x8, x9, x8
00000000005af6b8	mov	x9, #0x100
00000000005af6bc	movk	x9, #0x1, lsl #16
00000000005af6c0	movk	x9, #0x4, lsl #32
00000000005af6c4	movk	x9, #0x10, lsl #48
00000000005af6c8	tst	x8, x9
00000000005af6cc	b.ne	0x5af6d8
00000000005af6d0	cmp	w23, #0x54
; ... (truncated 827 instructions)
```

### `SNNamedObject::GetAlphabetizationName()`

- **符号原名**：`__ZN13SNNamedObject22GetAlphabetizationNameEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：998 行

```asm
00000000001c6964	sub	sp, sp, #0x1b0
00000000001c6968	stp	x28, x27, [sp, #0x150]
00000000001c696c	stp	x26, x25, [sp, #0x160]
00000000001c6970	stp	x24, x23, [sp, #0x170]
00000000001c6974	stp	x22, x21, [sp, #0x180]
00000000001c6978	stp	x20, x19, [sp, #0x190]
00000000001c697c	stp	x29, x30, [sp, #0x1a0]
00000000001c6980	add	x29, sp, #0x1a0
00000000001c6984	mov	x21, x0
00000000001c6988	mov	x19, x8
00000000001c698c	adrp	x8, 2014 ; 0x9a4000
00000000001c6990	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000001c6994	ldr	x8, [x8]
00000000001c6998	stur	x8, [x29, #-0x68]
00000000001c699c	add	x20, x0, #0x78
00000000001c69a0	ldrsb	w8, [x0, #0x8f]
00000000001c69a4	tbnz	w8, #0x1f, 0x1c69b0
00000000001c69a8	cbnz	w8, 0x1c769c
00000000001c69ac	b	0x1c69f8
00000000001c69b0	ldr	x2, [x21, #0x80]
00000000001c69b4	cbz	x2, 0x1c69f8
00000000001c69b8	ldr	x1, [x20]
00000000001c69bc	ldur	x8, [x29, #-0x68]
00000000001c69c0	adrp	x9, 2014 ; 0x9a4000
00000000001c69c4	ldr	x9, [x9, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000001c69c8	ldr	x9, [x9]
00000000001c69cc	cmp	x9, x8
00000000001c69d0	b.ne	0x1c76f4
00000000001c69d4	mov	x0, x19
00000000001c69d8	ldp	x29, x30, [sp, #0x1a0]
00000000001c69dc	ldp	x20, x19, [sp, #0x190]
00000000001c69e0	ldp	x22, x21, [sp, #0x180]
00000000001c69e4	ldp	x24, x23, [sp, #0x170]
00000000001c69e8	ldp	x26, x25, [sp, #0x160]
00000000001c69ec	ldp	x28, x27, [sp, #0x150]
00000000001c69f0	add	sp, sp, #0x1b0
00000000001c69f4	b	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000001c69f8	ldr	x8, [x21]
00000000001c69fc	ldr	x9, [x8, #0x28]
00000000001c6a00	sub	x8, x29, #0xc8
00000000001c6a04	mov	x0, x21
00000000001c6a08	mov	w1, #0x0
00000000001c6a0c	mov	x2, #0x0
00000000001c6a10	mov	x3, #0x0
00000000001c6a14	mov	x4, #0x0
00000000001c6a18	blr	x9
00000000001c6a1c	ldursb	w8, [x29, #-0xb1]
00000000001c6a20	tbz	w8, #0x1f, 0x1c6a2c
00000000001c6a24	ldur	x0, [x29, #-0xc8]
00000000001c6a28	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001c6a2c	mov	x24, x21
00000000001c6a30	ldr	x9, [x24, #0x98]!
00000000001c6a34	sub	x23, x24, #0x8
00000000001c6a38	sub	x28, x24, #0x38
00000000001c6a3c	ldrb	w8, [x24, #0xf]
00000000001c6a40	sxtb	w25, w8
00000000001c6a44	cmp	w25, #0x0
00000000001c6a48	csel	x2, x9, x8, lt
00000000001c6a4c	ldurb	w10, [x24, #-0x21]
00000000001c6a50	sxtb	w9, w10
00000000001c6a54	ldur	x11, [x24, #-0x30]
00000000001c6a58	cmp	w9, #0x0
00000000001c6a5c	csel	x10, x11, x10, lt
00000000001c6a60	cmp	x2, x10
00000000001c6a64	b.ne	0x1c6ac0
00000000001c6a68	ldr	x10, [x28]
00000000001c6a6c	cmp	w9, #0x0
00000000001c6a70	csel	x1, x10, x28, lt
00000000001c6a74	tbnz	w25, #0x1f, 0x1c6aa4
00000000001c6a78	cbz	x2, 0x1c6ab0
00000000001c6a7c	mov	x9, x23
00000000001c6a80	ldrb	w10, [x9]
00000000001c6a84	ldrb	w11, [x1]
00000000001c6a88	cmp	w10, w11
00000000001c6a8c	b.ne	0x1c6ac0
00000000001c6a90	add	x9, x9, #0x1
00000000001c6a94	add	x1, x1, #0x1
00000000001c6a98	subs	x8, x8, #0x1
00000000001c6a9c	b.ne	0x1c6a80
00000000001c6aa0	b	0x1c6ab0
00000000001c6aa4	ldr	x0, [x23]
00000000001c6aa8	bl	0x88967c ; symbol stub for: _memcmp
00000000001c6aac	cbnz	w0, 0x1c6b94
00000000001c6ab0	ldrsb	w8, [x21, #0xd7]
00000000001c6ab4	tbnz	w8, #0x1f, 0x1c6acc
00000000001c6ab8	and	x8, x8, #0xff
00000000001c6abc	cbz	x8, 0x1c6ad4
00000000001c6ac0	tbnz	w25, #0x7, 0x1c6b94
00000000001c6ac4	and	x8, x25, #0xff
00000000001c6ac8	b	0x1c6b98
00000000001c6acc	ldr	x8, [x21, #0xc8]
00000000001c6ad0	cbnz	x8, 0x1c6ac0
00000000001c6ad4	ldrsb	w8, [x21, #0xb9f]
00000000001c6ad8	tbnz	w8, #0x1f, 0x1c6af4
00000000001c6adc	add	x8, x21, #0xb88
00000000001c6ae0	ldr	q0, [x8]
00000000001c6ae4	str	q0, [sp, #0xc0]
00000000001c6ae8	ldr	x8, [x8, #0x10]
00000000001c6aec	str	x8, [sp, #0xd0]
00000000001c6af0	b	0x1c6b04
00000000001c6af4	ldr	x1, [x21, #0xb88]
00000000001c6af8	ldr	x2, [x21, #0xb90]
00000000001c6afc	add	x0, sp, #0xc0
00000000001c6b00	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000001c6b04	ldrb	w9, [sp, #0xd7]
00000000001c6b08	sxtb	w8, w9
00000000001c6b0c	ldr	x10, [sp, #0xc8]
00000000001c6b10	cmp	w8, #0x0
00000000001c6b14	csel	x9, x10, x9, lt
00000000001c6b18	cbz	x9, 0x1c6b24
00000000001c6b1c	mov	w22, #0x0
00000000001c6b20	b	0x1c6b7c
00000000001c6b24	add	x8, sp, #0xa0
00000000001c6b28	mov	x0, x21
00000000001c6b2c	bl	__ZN13SNNamedObject26GetIndicatedHydrogenPrefixEv
00000000001c6b30	ldrb	w9, [sp, #0xb7]
00000000001c6b34	sxtb	w8, w9
00000000001c6b38	ldr	x10, [sp, #0xa8]
00000000001c6b3c	cmp	w8, #0x0
00000000001c6b40	csel	x9, x10, x9, lt
00000000001c6b44	cbz	x9, 0x1c6b50
00000000001c6b48	mov	w22, #0x0
00000000001c6b4c	b	0x1c6b6c
00000000001c6b50	ldrsb	w9, [x21, #0xbe7]
00000000001c6b54	tbnz	w9, #0x1f, 0x1c6b60
00000000001c6b58	and	x9, x9, #0xff
00000000001c6b5c	b	0x1c6b64
00000000001c6b60	ldr	x9, [x21, #0xbd8]
00000000001c6b64	cmp	x9, #0x0
00000000001c6b68	cset	w22, eq
00000000001c6b6c	tbz	w8, #0x1f, 0x1c6b78
00000000001c6b70	ldr	x0, [sp, #0xa0]
00000000001c6b74	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001c6b78	ldrb	w8, [sp, #0xd7]
00000000001c6b7c	tbz	w8, #0x7, 0x1c6b88
00000000001c6b80	ldr	x0, [sp, #0xc0]
00000000001c6b84	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001c6b88	tbnz	w22, #0x0, 0x1c7688
00000000001c6b8c	ldrb	w25, [x21, #0xa7]
00000000001c6b90	tbz	w25, #0x7, 0x1c6ac4
00000000001c6b94	ldr	x8, [x24]
00000000001c6b98	sub	x25, x29, #0xb0
00000000001c6b9c	cbz	x8, 0x1c6be8
00000000001c6ba0	ldr	x8, [x21]
00000000001c6ba4	ldr	x8, [x8, #0x10]
00000000001c6ba8	mov	x0, x21
00000000001c6bac	blr	x8
00000000001c6bb0	cbz	w0, 0x1c6c38
00000000001c6bb4	ldr	x8, [x21]
00000000001c6bb8	ldr	x8, [x8, #0x168]
00000000001c6bbc	mov	x0, x21
00000000001c6bc0	blr	x8
00000000001c6bc4	tbz	w0, #0x0, 0x1c6c08
00000000001c6bc8	add	x24, x21, #0xb70
00000000001c6bcc	ldrsb	w8, [x21, #0xb87]
00000000001c6bd0	tbnz	w8, #0x1f, 0x1c6f98
00000000001c6bd4	ldr	q0, [x24]
00000000001c6bd8	str	q0, [sp, #0xc0]
00000000001c6bdc	ldr	x8, [x24, #0x10]
00000000001c6be0	str	x8, [sp, #0xd0]
00000000001c6be4	b	0x1c6fa8
00000000001c6be8	add	x26, x21, #0xb88
00000000001c6bec	ldrsb	w8, [x21, #0xb9f]
00000000001c6bf0	tbnz	w8, #0x1f, 0x1c6dc0
00000000001c6bf4	ldr	q0, [x26]
00000000001c6bf8	str	q0, [sp, #0xc0]
00000000001c6bfc	ldr	x8, [x26, #0x10]
00000000001c6c00	str	x8, [sp, #0xd0]
00000000001c6c04	b	0x1c6dd0
00000000001c6c08	ldr	x8, [x21, #0x258]
00000000001c6c0c	add	x9, x21, #0x260
00000000001c6c10	cmp	x8, #0x0
00000000001c6c14	csel	x8, x9, x8, eq
00000000001c6c18	ldr	x0, [x8, #0x528]
00000000001c6c1c	cbz	x0, 0x1c6c38
00000000001c6c20	ldr	x8, [x0, #0x238]
00000000001c6c24	ldr	x9, [x0, #0x240]
00000000001c6c28	cmp	x8, x9
00000000001c6c2c	b.eq	0x1c6c38
00000000001c6c30	bl	__ZNK17SNFunctionalGroup15HasSubstituentsEv
00000000001c6c34	cbnz	w0, 0x1c6bc8
00000000001c6c38	add	x1, x21, #0xb58
00000000001c6c3c	add	x8, sp, #0x60
00000000001c6c40	mov	x0, x23
00000000001c6c44	bl	__ZNSt3__1plB8ue170006IcNS_11char_traitsIcEENS_9allocatorIcEEEENS_12basic_stringIT_T0_T1_EERKS9_SB_
00000000001c6c48	sub	x22, x29, #0x80
00000000001c6c4c	sub	x8, x29, #0x80
00000000001c6c50	mov	x0, x21
00000000001c6c54	bl	__ZN13SNNamedObject26GetIndicatedHydrogenPrefixEv
00000000001c6c58	ldurb	w8, [x29, #-0x69]
00000000001c6c5c	sxtb	w9, w8
00000000001c6c60	ldp	x10, x11, [x29, #-0x80]
00000000001c6c64	cmp	w9, #0x0
00000000001c6c68	csel	x1, x10, x22, lt
00000000001c6c6c	csel	x2, x11, x8, lt
00000000001c6c70	add	x0, sp, #0x60
00000000001c6c74	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000001c6c78	ldr	q0, [x0]
00000000001c6c7c	ldr	x8, [x0, #0x10]
00000000001c6c80	str	x8, [sp, #0x90]
00000000001c6c84	str	q0, [sp, #0x80]
00000000001c6c88	stp	xzr, xzr, [x0, #0x8]
00000000001c6c8c	str	xzr, [x0]
00000000001c6c90	add	x8, x21, #0xb88
00000000001c6c94	ldrb	w9, [x21, #0xb9f]
00000000001c6c98	sxtb	w10, w9
00000000001c6c9c	ldr	x11, [x21, #0xb88]
00000000001c6ca0	ldr	x12, [x21, #0xb90]
00000000001c6ca4	cmp	w10, #0x0
00000000001c6ca8	csel	x1, x11, x8, lt
00000000001c6cac	csel	x2, x12, x9, lt
00000000001c6cb0	add	x0, sp, #0x80
00000000001c6cb4	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000001c6cb8	ldr	q0, [x0]
00000000001c6cbc	ldr	x8, [x0, #0x10]
00000000001c6cc0	str	x8, [sp, #0xb0]
00000000001c6cc4	str	q0, [sp, #0xa0]
00000000001c6cc8	stp	xzr, xzr, [x0, #0x8]
00000000001c6ccc	str	xzr, [x0]
00000000001c6cd0	add	x8, x21, #0xbd0
00000000001c6cd4	ldrb	w9, [x21, #0xbe7]
00000000001c6cd8	sxtb	w10, w9
00000000001c6cdc	ldr	x11, [x21, #0xbd0]
00000000001c6ce0	ldr	x12, [x21, #0xbd8]
00000000001c6ce4	cmp	w10, #0x0
00000000001c6ce8	csel	x1, x11, x8, lt
00000000001c6cec	csel	x2, x12, x9, lt
00000000001c6cf0	add	x0, sp, #0xa0
00000000001c6cf4	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000001c6cf8	ldr	q0, [x0]
00000000001c6cfc	ldr	x8, [x0, #0x10]
00000000001c6d00	str	x8, [sp, #0xd0]
00000000001c6d04	str	q0, [sp, #0xc0]
00000000001c6d08	stp	xzr, xzr, [x0, #0x8]
00000000001c6d0c	str	xzr, [x0]
00000000001c6d10	ldrb	w8, [x21, #0x77]
00000000001c6d14	sxtb	w9, w8
00000000001c6d18	ldp	x10, x11, [x21, #0x60]
00000000001c6d1c	cmp	w9, #0x0
00000000001c6d20	csel	x1, x10, x28, lt
00000000001c6d24	csel	x2, x11, x8, lt
00000000001c6d28	add	x0, sp, #0xc0
00000000001c6d2c	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000001c6d30	ldp	x22, x8, [x0]
00000000001c6d34	stur	x8, [x29, #-0xb0]
00000000001c6d38	ldur	x8, [x0, #0xf]
00000000001c6d3c	stur	x8, [x25, #0x7]
00000000001c6d40	ldrb	w23, [x0, #0x17]
00000000001c6d44	stp	xzr, xzr, [x0, #0x8]
00000000001c6d48	str	xzr, [x0]
; ... (truncated 748 instructions)
```

### `SNNamedObject::GetHantzschWidmanName(ccSet const&, bool&)`

- **符号原名**：`__ZN13SNNamedObject21GetHantzschWidmanNameERK5ccSetRb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：925 行

```asm
00000000001bff80	stp	x28, x27, [sp, #-0x60]!
00000000001bff84	stp	x26, x25, [sp, #0x10]
00000000001bff88	stp	x24, x23, [sp, #0x20]
00000000001bff8c	stp	x22, x21, [sp, #0x30]
00000000001bff90	stp	x20, x19, [sp, #0x40]
00000000001bff94	stp	x29, x30, [sp, #0x50]
00000000001bff98	add	x29, sp, #0x50
00000000001bff9c	sub	sp, sp, #0x2a0
00000000001bffa0	mov	x23, x2
00000000001bffa4	mov	x24, x1
00000000001bffa8	mov	x20, x0
00000000001bffac	mov	x21, x8
00000000001bffb0	stp	xzr, xzr, [x29, #-0x78]
00000000001bffb4	stur	xzr, [x29, #-0x68]
00000000001bffb8	ldr	x8, [x0]
00000000001bffbc	ldr	x8, [x8, #0x78]
00000000001bffc0	blr	x8
00000000001bffc4	mov	x25, x0
00000000001bffc8	ldr	x8, [x20, #0x258]
00000000001bffcc	add	x22, x20, #0x260
00000000001bffd0	cmp	x8, #0x0
00000000001bffd4	csel	x0, x22, x8, eq
00000000001bffd8	ldr	x8, [x0]
00000000001bffdc	ldr	x8, [x8, #0xc8]
00000000001bffe0	blr	x8
00000000001bffe4	cbz	w0, 0x1c001c
00000000001bffe8	ldr	x8, [x20, #0x258]
00000000001bffec	cmp	x8, #0x0
00000000001bfff0	csel	x0, x22, x8, eq
00000000001bfff4	ldr	x8, [x0]
00000000001bfff8	ldr	x8, [x8, #0xe8]
00000000001bfffc	blr	x8
00000000001c0000	mov	x19, x0
00000000001c0004	ldr	w0, [x0, #0x54]
00000000001c0008	tbz	w0, #0x1f, 0x1c0018
00000000001c000c	mov	x0, x19
00000000001c0010	bl	__ZNK5ccSet14CountTotalBitsEv
00000000001c0014	str	w0, [x19, #0x54]
00000000001c0018	sdiv	w25, w25, w0
00000000001c001c	sub	w8, w25, #0x3
00000000001c0020	cmp	w8, #0x7
00000000001c0024	b.hi	0x1c00b8
00000000001c0028	adrp	x9, 1949 ; 0x95d000
00000000001c002c	add	x9, x9, #0x674
00000000001c0030	adr	x10, #16
00000000001c0034	ldrb	w11, [x9, x8]
00000000001c0038	add	x10, x10, x11, lsl #2
00000000001c003c	br	x10
00000000001c0040	add	x0, x20, #0x7e0
00000000001c0044	sub	x8, x29, #0xd0
00000000001c0048	mov	w1, #0x7
00000000001c004c	mov	w2, #0x0
00000000001c0050	bl	__ZNK10ccMolecule14GetAtomsOfTypeEib
00000000001c0054	add	x8, sp, #0x30
00000000001c0058	sub	x1, x29, #0xd0
00000000001c005c	mov	x0, x24
00000000001c0060	bl	__ZNK5ccSetanERKS_
00000000001c0064	sub	x0, x29, #0xd0
00000000001c0068	bl	__ZN5ccSetD1Ev
00000000001c006c	ldr	x8, [x20, #0x258]
00000000001c0070	cmp	x8, #0x0
00000000001c0074	csel	x0, x22, x8, eq
00000000001c0078	ldr	x8, [x0]
00000000001c007c	ldr	x8, [x8, #0x28]
00000000001c0080	blr	x8
00000000001c0084	cbz	w0, 0x1c0ba4
00000000001c0088	ldr	w0, [sp, #0x84]
00000000001c008c	tbz	w0, #0x1f, 0x1c009c
00000000001c0090	add	x0, sp, #0x30
00000000001c0094	bl	__ZNK5ccSet14CountTotalBitsEv
00000000001c0098	str	w0, [sp, #0x84]
00000000001c009c	adrp	x8, 1884 ; 0x91c000
00000000001c00a0	add	x8, x8, #0x7c2 ; literal pool for: "ira"
00000000001c00a4	adrp	x9, 1884 ; 0x91c000
00000000001c00a8	add	x9, x9, #0x7bc ; literal pool for: "iridi"
00000000001c00ac	cmp	w0, #0x0
00000000001c00b0	csel	x1, x9, x8, gt
00000000001c00b4	b	0x1c0be8
00000000001c00b8	mov	w0, #0x450
00000000001c00bc	bl	__Z16ThrowSNExceptioni
00000000001c00c0	b	0x1c0330
00000000001c00c4	ldr	x8, [x20, #0x258]
00000000001c00c8	cmp	x8, #0x0
00000000001c00cc	csel	x0, x22, x8, eq
00000000001c00d0	ldr	x8, [x0]
00000000001c00d4	ldr	x8, [x8, #0x28]
00000000001c00d8	blr	x8
00000000001c00dc	cbz	w0, 0x1c0b78
00000000001c00e0	add	x0, x20, #0x7e0
00000000001c00e4	sub	x8, x29, #0xd0
00000000001c00e8	mov	w1, #0x7
00000000001c00ec	mov	w2, #0x0
00000000001c00f0	bl	__ZNK10ccMolecule14GetAtomsOfTypeEib
00000000001c00f4	add	x8, sp, #0x30
00000000001c00f8	sub	x1, x29, #0xd0
00000000001c00fc	mov	x0, x24
00000000001c0100	bl	__ZNK5ccSetanERKS_
00000000001c0104	ldr	w19, [sp, #0x84]
00000000001c0108	tbz	w19, #0x1f, 0x1c011c
00000000001c010c	add	x0, sp, #0x30
00000000001c0110	bl	__ZNK5ccSet14CountTotalBitsEv
00000000001c0114	mov	x19, x0
00000000001c0118	str	w0, [sp, #0x84]
00000000001c011c	add	x0, sp, #0x30
00000000001c0120	bl	__ZN5ccSetD1Ev
00000000001c0124	sub	x0, x29, #0xd0
00000000001c0128	bl	__ZN5ccSetD1Ev
00000000001c012c	adrp	x8, 1884 ; 0x91c000
00000000001c0130	add	x8, x8, #0x7d4 ; literal pool for: "eta"
00000000001c0134	adrp	x9, 1884 ; 0x91c000
00000000001c0138	add	x9, x9, #0x7ce ; literal pool for: "etidi"
00000000001c013c	b	0x1c01b8
00000000001c0140	ldr	x8, [x20, #0x258]
00000000001c0144	cmp	x8, #0x0
00000000001c0148	csel	x0, x22, x8, eq
00000000001c014c	ldr	x8, [x0]
00000000001c0150	ldr	x8, [x8, #0x28]
00000000001c0154	blr	x8
00000000001c0158	cbz	w0, 0x1c0b8c
00000000001c015c	add	x0, x20, #0x7e0
00000000001c0160	sub	x8, x29, #0xd0
00000000001c0164	mov	w1, #0x7
00000000001c0168	mov	w2, #0x0
00000000001c016c	bl	__ZNK10ccMolecule14GetAtomsOfTypeEib
00000000001c0170	add	x8, sp, #0x30
00000000001c0174	sub	x1, x29, #0xd0
00000000001c0178	mov	x0, x24
00000000001c017c	bl	__ZNK5ccSetanERKS_
00000000001c0180	ldr	w19, [sp, #0x84]
00000000001c0184	tbz	w19, #0x1f, 0x1c0198
00000000001c0188	add	x0, sp, #0x30
00000000001c018c	bl	__ZNK5ccSet14CountTotalBitsEv
00000000001c0190	mov	x19, x0
00000000001c0194	str	w0, [sp, #0x84]
00000000001c0198	add	x0, sp, #0x30
00000000001c019c	bl	__ZN5ccSetD1Ev
00000000001c01a0	sub	x0, x29, #0xd0
00000000001c01a4	bl	__ZN5ccSetD1Ev
00000000001c01a8	adrp	x8, 1884 ; 0x91c000
00000000001c01ac	add	x8, x8, #0x7e2 ; literal pool for: "ola"
00000000001c01b0	adrp	x9, 1884 ; 0x91c000
00000000001c01b4	add	x9, x9, #0x7dc ; literal pool for: "olidi"
00000000001c01b8	cmp	w19, #0x0
00000000001c01bc	csel	x1, x9, x8, gt
00000000001c01c0	b	0x1c0328
00000000001c01c4	ldr	x8, [x20]
00000000001c01c8	ldr	x9, [x8, #0x88]
00000000001c01cc	sub	x8, x29, #0xd0
00000000001c01d0	mov	x0, x20
00000000001c01d4	blr	x9
00000000001c01d8	add	x19, x20, #0x7e0
00000000001c01dc	add	x8, sp, #0x1c8
00000000001c01e0	mov	x0, x19
00000000001c01e4	mov	w1, #0x6
00000000001c01e8	mov	w2, #0x0
00000000001c01ec	bl	__ZNK10ccMolecule14GetAtomsOfTypeEib
00000000001c01f0	add	x8, sp, #0x30
00000000001c01f4	sub	x0, x29, #0xd0
00000000001c01f8	add	x1, sp, #0x1c8
00000000001c01fc	bl	__ZNK5ccSetmiERKS_
00000000001c0200	add	x1, sp, #0x30
00000000001c0204	mov	x0, x19
00000000001c0208	bl	__Z27GetLeastPreferredHeteroatomRK10ccMoleculeRK5ccSet
00000000001c020c	mov	x19, x0
00000000001c0210	add	x0, sp, #0x30
00000000001c0214	bl	__ZN5ccSetD1Ev
00000000001c0218	add	x0, sp, #0x1c8
00000000001c021c	bl	__ZN5ccSetD1Ev
00000000001c0220	sub	x0, x29, #0xd0
00000000001c0224	bl	__ZN5ccSetD1Ev
00000000001c0228	ldr	x8, [x20, #0x8c0]
00000000001c022c	ldr	x8, [x8, w19, sxtw #3]
00000000001c0230	ldr	w19, [x8, #0x14]
00000000001c0234	ldr	x8, [x20, #0x258]
00000000001c0238	cmp	x8, #0x0
00000000001c023c	csel	x0, x22, x8, eq
00000000001c0240	ldr	x8, [x0]
00000000001c0244	ldr	x8, [x8, #0x28]
00000000001c0248	blr	x8
00000000001c024c	cbz	w0, 0x1c0bfc
00000000001c0250	bl	__ZN10StructName8InstanceEv
00000000001c0254	bl	__ZNK10StructName28GetHantzschWidmanClassATypesEv
00000000001c0258	mov	x1, x19
00000000001c025c	bl	__ZNK5ccSet5IsMemEi
00000000001c0260	adrp	x8, 1884 ; 0x91c000
00000000001c0264	add	x8, x8, #0x7e6 ; literal pool for: "ina"
00000000001c0268	adrp	x9, 1877 ; 0x915000
00000000001c026c	add	x9, x9, #0x4ad ; literal pool for: "a"
00000000001c0270	b	0x1c0c1c
00000000001c0274	ldr	x8, [x20, #0x258]
00000000001c0278	cmp	x8, #0x0
00000000001c027c	csel	x0, x22, x8, eq
00000000001c0280	ldr	x8, [x0]
00000000001c0284	ldr	x8, [x8, #0x28]
00000000001c0288	blr	x8
00000000001c028c	adrp	x8, 1884 ; 0x91c000
00000000001c0290	add	x8, x8, #0x7f4 ; literal pool for: "epi"
00000000001c0294	adrp	x9, 1884 ; 0x91c000
00000000001c0298	add	x9, x9, #0x7f0 ; literal pool for: "epa"
00000000001c029c	b	0x1c0320
00000000001c02a0	ldr	x8, [x20, #0x258]
00000000001c02a4	cmp	x8, #0x0
00000000001c02a8	csel	x0, x22, x8, eq
00000000001c02ac	ldr	x8, [x0]
00000000001c02b0	ldr	x8, [x8, #0x28]
00000000001c02b4	blr	x8
00000000001c02b8	adrp	x8, 1884 ; 0x91c000
00000000001c02bc	add	x8, x8, #0x7fc ; literal pool for: "oci"
00000000001c02c0	adrp	x9, 1884 ; 0x91c000
00000000001c02c4	add	x9, x9, #0x7f8 ; literal pool for: "oca"
00000000001c02c8	b	0x1c0320
00000000001c02cc	ldr	x8, [x20, #0x258]
00000000001c02d0	cmp	x8, #0x0
00000000001c02d4	csel	x0, x22, x8, eq
00000000001c02d8	ldr	x8, [x0]
00000000001c02dc	ldr	x8, [x8, #0x28]
00000000001c02e0	blr	x8
00000000001c02e4	adrp	x8, 1884 ; 0x91c000
00000000001c02e8	add	x8, x8, #0x804 ; literal pool for: "oni"
00000000001c02ec	adrp	x9, 1884 ; 0x91c000
00000000001c02f0	add	x9, x9, #0x800 ; literal pool for: "ona"
00000000001c02f4	b	0x1c0320
00000000001c02f8	ldr	x8, [x20, #0x258]
00000000001c02fc	cmp	x8, #0x0
00000000001c0300	csel	x0, x22, x8, eq
00000000001c0304	ldr	x8, [x0]
00000000001c0308	ldr	x8, [x8, #0x28]
00000000001c030c	blr	x8
00000000001c0310	adrp	x8, 1884 ; 0x91c000
00000000001c0314	add	x8, x8, #0x80c ; literal pool for: "eci"
00000000001c0318	adrp	x9, 1884 ; 0x91c000
00000000001c031c	add	x9, x9, #0x808 ; literal pool for: "eca"
00000000001c0320	cmp	w0, #0x0
00000000001c0324	csel	x1, x9, x8, ne
00000000001c0328	sub	x0, x29, #0x78
00000000001c032c	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
00000000001c0330	ldurb	w8, [x29, #-0x61]
00000000001c0334	sxtb	w9, w8
00000000001c0338	ldur	x10, [x29, #-0x70]
00000000001c033c	cmp	w9, #0x0
00000000001c0340	csel	x8, x10, x8, lt
00000000001c0344	cbnz	x8, 0x1c0350
00000000001c0348	mov	w0, #0x450
00000000001c034c	bl	__Z16ThrowSNExceptioni
00000000001c0350	stp	xzr, xzr, [sp, #0x1b0]
00000000001c0354	str	xzr, [sp, #0x1c0]
00000000001c0358	stp	xzr, xzr, [sp, #0x198]
00000000001c035c	str	xzr, [sp, #0x1a8]
00000000001c0360	sub	x0, x29, #0xd0
00000000001c0364	mov	x1, x24
; ... (truncated 675 instructions)
```

### `SNNamedObject::GetBondNumberingString(ccSet const&) const`

- **符号原名**：`__ZNK13SNNamedObject22GetBondNumberingStringERK5ccSet`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：855 行

```asm
00000000001c37ac	stp	x28, x27, [sp, #-0x60]!
00000000001c37b0	stp	x26, x25, [sp, #0x10]
00000000001c37b4	stp	x24, x23, [sp, #0x20]
00000000001c37b8	stp	x22, x21, [sp, #0x30]
00000000001c37bc	stp	x20, x19, [sp, #0x40]
00000000001c37c0	stp	x29, x30, [sp, #0x50]
00000000001c37c4	add	x29, sp, #0x50
00000000001c37c8	sub	sp, sp, #0x280
00000000001c37cc	mov	x22, x1
00000000001c37d0	mov	x20, x0
00000000001c37d4	mov	x19, x8
00000000001c37d8	add	x26, sp, #0x120
00000000001c37dc	adrp	x8, 2017 ; 0x9a4000
00000000001c37e0	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000001c37e4	ldr	x8, [x8]
00000000001c37e8	stur	x8, [x29, #-0x60]
00000000001c37ec	sub	x8, x29, #0xe0
00000000001c37f0	add	x8, x8, #0x8
00000000001c37f4	stp	xzr, xzr, [x26, #0xd8]
00000000001c37f8	str	x8, [sp, #0x50]
00000000001c37fc	str	x8, [x26, #0xd0]
00000000001c3800	ldr	x8, [x0]
00000000001c3804	ldr	x8, [x8, #0x78]
00000000001c3808	blr	x8
00000000001c380c	ldr	w8, [x22, #0x50]
00000000001c3810	cmp	w0, #0x2
00000000001c3814	ccmn	w8, #0x1, #0x4, ne
00000000001c3818	b.ne	0x1c3830
00000000001c381c	adrp	x1, 1874 ; 0x915000
00000000001c3820	add	x1, x1, #0x2f9 ; literal pool for: ""
00000000001c3824	mov	x0, x19
00000000001c3828	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001c382c	b	0x1c42ec
00000000001c3830	str	x19, [sp, #0x58]
00000000001c3834	ldr	x8, [x20, #0x258]
00000000001c3838	add	x19, x20, #0x260
00000000001c383c	cmp	x8, #0x0
00000000001c3840	csel	x0, x19, x8, eq
00000000001c3844	ldr	x8, [x0]
00000000001c3848	ldr	x8, [x8, #0x30]
00000000001c384c	blr	x8
00000000001c3850	cbz	w0, 0x1c38a0
00000000001c3854	ldr	x8, [x20]
00000000001c3858	ldr	x8, [x8, #0x78]
00000000001c385c	mov	x0, x20
00000000001c3860	blr	x8
00000000001c3864	mov	x21, x0
00000000001c3868	ldr	x8, [x20, #0x258]
00000000001c386c	cmp	x8, #0x0
00000000001c3870	csel	x0, x19, x8, eq
00000000001c3874	ldr	x8, [x0]
00000000001c3878	ldr	x8, [x8, #0xe8]
00000000001c387c	blr	x8
00000000001c3880	mov	x23, x0
00000000001c3884	ldr	w0, [x0, #0x54]
00000000001c3888	tbz	w0, #0x1f, 0x1c3898
00000000001c388c	mov	x0, x23
00000000001c3890	bl	__ZNK5ccSet14CountTotalBitsEv
00000000001c3894	str	w0, [x23, #0x54]
00000000001c3898	sdiv	w25, w21, w0
00000000001c389c	b	0x1c38a4
00000000001c38a0	mov	w25, #0x0
00000000001c38a4	ldr	x8, [x20, #0x258]
00000000001c38a8	cmp	x8, #0x0
00000000001c38ac	csel	x0, x19, x8, eq
00000000001c38b0	ldr	x8, [x0]
00000000001c38b4	ldr	x8, [x8, #0xc8]
00000000001c38b8	blr	x8
00000000001c38bc	cbz	w0, 0x1c3938
00000000001c38c0	add	x21, x20, #0x7e0
00000000001c38c4	mov	x0, x21
00000000001c38c8	mov	w1, #0x0
00000000001c38cc	bl	__ZNK10ccMolecule11GetRingInfoEN10ccRingInfo14PerceptionTypeE
00000000001c38d0	mov	x23, x0
00000000001c38d4	mov	x0, x22
00000000001c38d8	mov	w1, #-0x1
00000000001c38dc	bl	__ZNK5ccSet7NextMemEi
00000000001c38e0	mov	x1, x0
00000000001c38e4	mov	x0, x23
00000000001c38e8	bl	__ZNK10ccRingInfo14GetBondsRBlockEi
00000000001c38ec	mov	x24, x0
00000000001c38f0	mov	x0, x22
00000000001c38f4	mov	w1, #-0x1
00000000001c38f8	bl	__ZNK5ccSet7NextMemEi
00000000001c38fc	stur	w0, [x29, #-0xe4]
00000000001c3900	cmn	w0, #0x1
00000000001c3904	cset	w23, eq
00000000001c3908	b.eq	0x1c393c
00000000001c390c	mov	x0, x21
00000000001c3910	mov	w1, #0x0
00000000001c3914	bl	__ZNK10ccMolecule11GetRingInfoEN10ccRingInfo14PerceptionTypeE
00000000001c3918	ldur	w1, [x29, #-0xe4]
00000000001c391c	bl	__ZNK10ccRingInfo14GetBondsRBlockEi
00000000001c3920	cmp	w0, w24
00000000001c3924	b.ne	0x1c393c
00000000001c3928	ldur	w1, [x29, #-0xe4]
00000000001c392c	mov	x0, x22
00000000001c3930	bl	__ZNK5ccSet7NextMemEi
00000000001c3934	b	0x1c38fc
00000000001c3938	mov	w23, #0x1
00000000001c393c	sub	x8, x29, #0x100
00000000001c3940	stp	x8, x8, [x26, #0xb0]
00000000001c3944	str	xzr, [x26, #0xc0]
00000000001c3948	mov	x0, x22
00000000001c394c	mov	w1, #-0x1
00000000001c3950	bl	__ZNK5ccSet7NextMemEi
00000000001c3954	add	x8, x20, #0x7e0
00000000001c3958	str	x8, [sp, #0x60]
00000000001c395c	add	x8, sp, #0x70
00000000001c3960	add	x24, x8, #0x58
00000000001c3964	sub	x21, x29, #0xb8
00000000001c3968	add	x27, sp, #0x120
00000000001c396c	stur	w0, [x29, #-0xe4]
00000000001c3970	cmn	w0, #0x1
00000000001c3974	b.eq	0x1c3bf4
00000000001c3978	add	x8, sp, #0x178
00000000001c397c	sub	x1, x29, #0xe4
00000000001c3980	ldr	x0, [sp, #0x60]
00000000001c3984	bl	__Z10ccAlpha_BARK10ccMoleculeRKi
00000000001c3988	ldr	x8, [x20, #0x258]
00000000001c398c	cmp	x8, #0x0
00000000001c3990	csel	x0, x19, x8, eq
00000000001c3994	ldr	x8, [x0]
00000000001c3998	ldr	x8, [x8, #0xc8]
00000000001c399c	blr	x8
00000000001c39a0	cbz	w0, 0x1c39c4
00000000001c39a4	add	x0, sp, #0x178
00000000001c39a8	bl	__ZNK5ccSet7LastMemEv
00000000001c39ac	str	w0, [sp, #0x70]
00000000001c39b0	sub	x8, x29, #0xb8
00000000001c39b4	add	x1, sp, #0x70
00000000001c39b8	mov	x0, x20
00000000001c39bc	bl	__ZNK13SNNamedObject13GetAtomLocantERKi
00000000001c39c0	b	0x1c39ec
00000000001c39c4	add	x0, sp, #0x178
00000000001c39c8	bl	__ZNK5ccSet7LastMemEv
00000000001c39cc	str	w0, [sp, #0x120]
00000000001c39d0	ldr	x8, [x20, #0x258]
00000000001c39d4	cmp	x8, #0x0
00000000001c39d8	csel	x0, x19, x8, eq
00000000001c39dc	sub	x8, x29, #0xb8
00000000001c39e0	add	x1, sp, #0x120
00000000001c39e4	mov	x2, x23
00000000001c39e8	bl	__ZNK15SNParentHydride19GetParentAtomLocantERKib
00000000001c39ec	ldr	x8, [x20, #0x258]
00000000001c39f0	cmp	x8, #0x0
00000000001c39f4	csel	x0, x19, x8, eq
00000000001c39f8	ldr	x8, [x0]
00000000001c39fc	ldr	x8, [x8, #0xc8]
00000000001c3a00	blr	x8
00000000001c3a04	cbz	w0, 0x1c3a2c
00000000001c3a08	add	x0, sp, #0x178
00000000001c3a0c	mov	w1, #-0x1
00000000001c3a10	bl	__ZNK5ccSet7NextMemEi
00000000001c3a14	str	w0, [sp, #0x70]
00000000001c3a18	add	x8, sp, #0x120
00000000001c3a1c	add	x1, sp, #0x70
00000000001c3a20	mov	x0, x20
00000000001c3a24	bl	__ZNK13SNNamedObject13GetAtomLocantERKi
00000000001c3a28	b	0x1c3a58
00000000001c3a2c	add	x0, sp, #0x178
00000000001c3a30	mov	w1, #-0x1
00000000001c3a34	bl	__ZNK5ccSet7NextMemEi
00000000001c3a38	stur	w0, [x29, #-0xc8]
00000000001c3a3c	ldr	x8, [x20, #0x258]
00000000001c3a40	cmp	x8, #0x0
00000000001c3a44	csel	x0, x19, x8, eq
00000000001c3a48	add	x8, sp, #0x120
00000000001c3a4c	sub	x1, x29, #0xc8
00000000001c3a50	mov	x2, x23
00000000001c3a54	bl	__ZNK15SNParentHydride19GetParentAtomLocantERKib
00000000001c3a58	ldur	w8, [x29, #-0xb8]
00000000001c3a5c	ldr	w9, [sp, #0x120]
00000000001c3a60	subs	w10, w8, w9
00000000001c3a64	cneg	w10, w10, mi
00000000001c3a68	cmp	w10, #0x2
00000000001c3a6c	b.lo	0x1c3ab0
00000000001c3a70	cmp	w8, #0x1
00000000001c3a74	b.eq	0x1c3af0
00000000001c3a78	cmp	w9, #0x1
00000000001c3a7c	b.eq	0x1c3af0
00000000001c3a80	sub	x0, x29, #0xb8
00000000001c3a84	add	x1, sp, #0x120
00000000001c3a88	bl	__ZNK8SNLocantgtERKS_
00000000001c3a8c	cbz	w0, 0x1c3b28
00000000001c3a90	add	x0, sp, #0x70
00000000001c3a94	add	x1, sp, #0x120
00000000001c3a98	add	x2, sp, #0x178
00000000001c3a9c	bl	__ZNSt3__14pairIK8SNLocant5ccSetEC2B8ue170006IRS1_RS3_LPv0EEEOT_OT0_
00000000001c3aa0	sub	x0, x29, #0xe0
00000000001c3aa4	add	x1, sp, #0x70
00000000001c3aa8	bl	__ZNSt3__16__treeINS_12__value_typeI8SNLocant5ccSetEENS_19__map_value_compareIS2_S4_NS_4lessIS2_EELb1EEENS_9allocatorIS4_EEE15__emplace_multiIJNS_4pairIKS2_S3_EEEEENS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEDpOT_
00000000001c3aac	b	0x1c3b44
00000000001c3ab0	sub	x0, x29, #0xb8
00000000001c3ab4	add	x1, sp, #0x120
00000000001c3ab8	bl	__ZNK8SNLocantltERKS_
00000000001c3abc	cmp	w0, #0x0
00000000001c3ac0	csel	x1, x21, x27, ne
00000000001c3ac4	add	x0, sp, #0x70
00000000001c3ac8	add	x2, sp, #0x178
00000000001c3acc	bl	__ZNSt3__14pairIK8SNLocant5ccSetEC2B8ue170006IRS2_RS3_LPv0EEEOT_OT0_
00000000001c3ad0	sub	x0, x29, #0xe0
00000000001c3ad4	add	x1, sp, #0x70
00000000001c3ad8	bl	__ZNSt3__16__treeINS_12__value_typeI8SNLocant5ccSetEENS_19__map_value_compareIS2_S4_NS_4lessIS2_EELb1EEENS_9allocatorIS4_EEE15__emplace_multiIJNS_4pairIKS2_S3_EEEEENS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEDpOT_
00000000001c3adc	mov	x0, x24
00000000001c3ae0	bl	__ZN5ccSetD1Ev
00000000001c3ae4	add	x0, sp, #0x70
00000000001c3ae8	bl	__ZN8SNLocantD2Ev
00000000001c3aec	b	0x1c3b60
00000000001c3af0	ldr	x9, [x20, #0x258]
00000000001c3af4	cmp	x9, #0x0
00000000001c3af8	csel	x9, x19, x9, eq
00000000001c3afc	ldr	w9, [x9, #0x1c8]
00000000001c3b00	sub	w10, w9, #0x6b
00000000001c3b04	cmp	w10, #0x2
00000000001c3b08	b.hs	0x1c3b88
00000000001c3b0c	ldr	x8, [x20]
00000000001c3b10	ldr	x8, [x8, #0xd8]
00000000001c3b14	mov	x0, x20
00000000001c3b18	blr	x8
00000000001c3b1c	cbz	w0, 0x1c3a80
00000000001c3b20	ldur	w8, [x29, #-0xb8]
00000000001c3b24	b	0x1c3b90
00000000001c3b28	add	x0, sp, #0x70
00000000001c3b2c	sub	x1, x29, #0xb8
00000000001c3b30	add	x2, sp, #0x178
00000000001c3b34	bl	__ZNSt3__14pairIK8SNLocant5ccSetEC2B8ue170006IRS1_RS3_LPv0EEEOT_OT0_
00000000001c3b38	sub	x0, x29, #0xe0
00000000001c3b3c	add	x1, sp, #0x70
00000000001c3b40	bl	__ZNSt3__16__treeINS_12__value_typeI8SNLocant5ccSetEENS_19__map_value_compareIS2_S4_NS_4lessIS2_EELb1EEENS_9allocatorIS4_EEE15__emplace_multiIJNS_4pairIKS2_S3_EEEEENS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEDpOT_
00000000001c3b44	mov	x0, x24
00000000001c3b48	bl	__ZN5ccSetD1Ev
00000000001c3b4c	add	x0, sp, #0x70
00000000001c3b50	bl	__ZN8SNLocantD2Ev
00000000001c3b54	sub	x0, x29, #0x100
00000000001c3b58	add	x1, sp, #0x178
00000000001c3b5c	bl	__ZNSt3__14listI5ccSetNS_9allocatorIS1_EEE9push_backERKS1_
00000000001c3b60	add	x0, sp, #0x120
00000000001c3b64	bl	__ZN8SNLocantD2Ev
00000000001c3b68	sub	x0, x29, #0xb8
00000000001c3b6c	bl	__ZN8SNLocantD2Ev
00000000001c3b70	add	x0, sp, #0x178
00000000001c3b74	bl	__ZN5ccSetD1Ev
00000000001c3b78	ldur	w1, [x29, #-0xe4]
00000000001c3b7c	mov	x0, x22
00000000001c3b80	bl	__ZNK5ccSet7NextMemEi
00000000001c3b84	b	0x1c396c
00000000001c3b88	cmp	w9, #0x6a
00000000001c3b8c	b.ne	0x1c3a80
00000000001c3b90	ldr	w9, [sp, #0x120]
; ... (truncated 605 instructions)
```

### `SNNamedObject::GetSubstituentNumberingString(std::__1::vector<SNNamedObjectSubstituent*, std::__1::allocator<SNNamedObjectSubstituent*>> const&, bool const&) const`

- **符号原名**：`__ZNK13SNNamedObject29GetSubstituentNumberingStringERKNSt3__16vectorIP24SNNamedObjectSubstituentNS0_9allocatorIS3_EEEERKb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：807 行

```asm
00000000001ccdd8	sub	sp, sp, #0x160
00000000001ccddc	stp	x28, x27, [sp, #0x100]
00000000001ccde0	stp	x26, x25, [sp, #0x110]
00000000001ccde4	stp	x24, x23, [sp, #0x120]
00000000001ccde8	stp	x22, x21, [sp, #0x130]
00000000001ccdec	stp	x20, x19, [sp, #0x140]
00000000001ccdf0	stp	x29, x30, [sp, #0x150]
00000000001ccdf4	add	x29, sp, #0x150
00000000001ccdf8	mov	x22, x2
00000000001ccdfc	mov	x19, x0
00000000001cce00	mov	x20, x8
00000000001cce04	add	x8, x0, #0x258
00000000001cce08	stp	x1, x8, [sp, #0x10]
00000000001cce0c	ldr	x8, [x0, #0x258]
00000000001cce10	add	x9, x0, #0x260
00000000001cce14	cmp	x8, #0x0
00000000001cce18	str	x9, [sp, #0x20]
00000000001cce1c	csel	x0, x9, x8, eq
00000000001cce20	ldr	w21, [x0, #0x1c8]
00000000001cce24	ldr	x8, [x0]
00000000001cce28	ldr	x8, [x8, #0xc8]
00000000001cce2c	blr	x8
00000000001cce30	tbz	w0, #0x0, 0x1cce3c
00000000001cce34	mov	w9, #0x1
00000000001cce38	b	0x1ccec4
00000000001cce3c	ldr	x8, [x19]
00000000001cce40	ldr	x8, [x8, #0xa8]
00000000001cce44	mov	x0, x19
00000000001cce48	blr	x8
00000000001cce4c	cbz	x0, 0x1cce80
00000000001cce50	ldr	x8, [x19]
00000000001cce54	ldr	x8, [x8, #0xb0]
00000000001cce58	mov	x0, x19
00000000001cce5c	blr	x8
00000000001cce60	ldr	x8, [x0]
00000000001cce64	ldr	x8, [x8, #0xc8]
00000000001cce68	blr	x8
00000000001cce6c	mov	w9, #0x1
00000000001cce70	tbnz	w0, #0x0, 0x1ccec4
00000000001cce74	ldrb	w8, [x22]
00000000001cce78	cbz	w8, 0x1cce88
00000000001cce7c	b	0x1ccec4
00000000001cce80	ldrb	w8, [x22]
00000000001cce84	cbnz	w8, 0x1cce34
00000000001cce88	ldr	x8, [x19]
00000000001cce8c	ldr	x8, [x8, #0x140]
00000000001cce90	mov	x0, x19
00000000001cce94	blr	x8
00000000001cce98	tbnz	w0, #0x0, 0x1ccec0
00000000001cce9c	ldr	x8, [x19]
00000000001ccea0	ldr	x8, [x8, #0x130]
00000000001ccea4	mov	x0, x19
00000000001ccea8	mov	w1, #0x1
00000000001cceac	blr	x8
00000000001cceb0	sub	w8, w21, #0x67
00000000001cceb4	cmp	w0, #0x1
00000000001cceb8	ccmp	w8, #0x4, #0x0, eq
00000000001ccebc	b.hs	0x1cd2cc
00000000001ccec0	mov	w9, #0x0
00000000001ccec4	stp	w21, w9, [sp]
00000000001ccec8	str	x20, [sp, #0x8]
00000000001ccecc	sub	x8, x29, #0x70
00000000001cced0	stp	x8, x8, [x29, #-0x70]
00000000001cced4	stur	xzr, [x29, #-0x60]
00000000001cced8	ldr	x8, [sp, #0x10]
00000000001ccedc	ldp	x21, x8, [x8]
00000000001ccee0	cmp	x21, x8
00000000001ccee4	b.eq	0x1cd0f4
00000000001ccee8	add	x8, sp, #0x80
00000000001cceec	add	x22, x8, #0x10
00000000001ccef0	add	x9, sp, #0x28
00000000001ccef4	add	x23, x9, #0x10
00000000001ccef8	add	x24, x8, #0x28
00000000001ccefc	add	x25, x9, #0x28
00000000001ccf00	add	x26, x8, #0x40
00000000001ccf04	add	x27, x9, #0x40
00000000001ccf08	mov	w20, #0x1
00000000001ccf0c	ldr	x0, [x21]
00000000001ccf10	ldr	x8, [x0]
00000000001ccf14	ldr	x8, [x8, #0x208]
00000000001ccf18	blr	x8
00000000001ccf1c	mov	x28, x0
00000000001ccf20	ldr	x0, [x21]
00000000001ccf24	ldr	x8, [x0]
00000000001ccf28	ldr	x8, [x8, #0x208]
00000000001ccf2c	blr	x8
00000000001ccf30	mov	x0, x28
00000000001ccf34	mov	w1, #-0x1
00000000001ccf38	bl	__ZNK5ccSet7NextMemEi
00000000001ccf3c	stur	w0, [x29, #-0x74]
00000000001ccf40	cmn	w0, #0x1
00000000001ccf44	b.eq	0x1cd0dc
00000000001ccf48	movi.2d	v0, #0xffffffffffffffff
00000000001ccf4c	str	d0, [sp, #0x80]
00000000001ccf50	mov	w8, #-0x1
00000000001ccf54	str	w8, [sp, #0x88]
00000000001ccf58	movi.2d	v0, #0000000000000000
00000000001ccf5c	stp	q0, q0, [x22]
00000000001ccf60	stp	q0, q0, [x22, #0x20]
00000000001ccf64	str	xzr, [x22, #0x40]
00000000001ccf68	ldp	x8, x9, [sp, #0x18]
00000000001ccf6c	ldr	x8, [x8]
00000000001ccf70	cmp	x8, #0x0
00000000001ccf74	csel	x8, x9, x8, eq
00000000001ccf78	ldr	x9, [x8, #0x558]
00000000001ccf7c	ldr	x8, [x8, #0x550]
00000000001ccf80	sub	x8, x9, x8
00000000001ccf84	lsr	x8, x8, #3
00000000001ccf88	cmp	w8, #0x1
00000000001ccf8c	b.lt	0x1cd018
00000000001ccf90	ldr	x0, [x21]
00000000001ccf94	ldr	x8, [x0]
00000000001ccf98	ldr	x8, [x8, #0x208]
00000000001ccf9c	blr	x8
00000000001ccfa0	mov	x28, x0
00000000001ccfa4	ldr	w0, [x0, #0x54]
00000000001ccfa8	tbz	w0, #0x1f, 0x1ccfb8
00000000001ccfac	mov	x0, x28
00000000001ccfb0	bl	__ZNK5ccSet14CountTotalBitsEv
00000000001ccfb4	str	w0, [x28, #0x54]
00000000001ccfb8	cmp	w0, #0x1
00000000001ccfbc	b.ne	0x1cd018
00000000001ccfc0	ldp	x8, x9, [sp, #0x18]
00000000001ccfc4	ldr	x8, [x8]
00000000001ccfc8	cmp	x8, #0x0
00000000001ccfcc	csel	x0, x9, x8, eq
00000000001ccfd0	add	x8, sp, #0x28
00000000001ccfd4	sub	x1, x29, #0x74
00000000001ccfd8	mov	w2, #0x1
00000000001ccfdc	bl	__ZNK15SNParentHydride19GetParentAtomLocantERKib
00000000001ccfe0	ldr	x8, [sp, #0x28]
00000000001ccfe4	str	x8, [sp, #0x80]
00000000001ccfe8	ldr	w8, [sp, #0x30]
00000000001ccfec	str	w8, [sp, #0x88]
00000000001ccff0	mov	x0, x22
00000000001ccff4	mov	x1, x23
00000000001ccff8	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000001ccffc	mov	x0, x24
00000000001cd000	mov	x1, x25
00000000001cd004	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000001cd008	mov	x0, x26
00000000001cd00c	mov	x1, x27
00000000001cd010	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000001cd014	b	0x1cd05c
00000000001cd018	add	x8, sp, #0x28
00000000001cd01c	sub	x1, x29, #0x74
00000000001cd020	mov	x0, x19
00000000001cd024	bl	__ZNK13SNNamedObject13GetAtomLocantERKi
00000000001cd028	ldr	x8, [sp, #0x28]
00000000001cd02c	str	x8, [sp, #0x80]
00000000001cd030	ldr	w8, [sp, #0x30]
00000000001cd034	str	w8, [sp, #0x88]
00000000001cd038	mov	x0, x22
00000000001cd03c	mov	x1, x23
00000000001cd040	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000001cd044	mov	x0, x24
00000000001cd048	mov	x1, x25
00000000001cd04c	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000001cd050	mov	x0, x26
00000000001cd054	mov	x1, x27
00000000001cd058	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000001cd05c	add	x0, sp, #0x28
00000000001cd060	bl	__ZN8SNLocantD2Ev
00000000001cd064	tbz	w20, #0x0, 0x1cd0a8
00000000001cd068	ldr	w8, [sp, #0x80]
00000000001cd06c	cmp	w8, #0x1
00000000001cd070	b.ne	0x1cd0a8
00000000001cd074	ldrsb	w9, [sp, #0xa7]
00000000001cd078	tbnz	w9, #0x1f, 0x1cd088
00000000001cd07c	mov	x8, x22
00000000001cd080	cbnz	w9, 0x1cd094
00000000001cd084	b	0x1cd0a0
00000000001cd088	ldr	x8, [sp, #0x98]
00000000001cd08c	cbz	x8, 0x1cd0a0
00000000001cd090	ldr	x8, [sp, #0x90]
00000000001cd094	ldrb	w8, [x8]
00000000001cd098	cmp	w8, #0x27
00000000001cd09c	b.ne	0x1cd0a8
00000000001cd0a0	mov	w20, #0x1
00000000001cd0a4	b	0x1cd0ac
00000000001cd0a8	mov	w20, #0x0
00000000001cd0ac	sub	x0, x29, #0x70
00000000001cd0b0	add	x1, sp, #0x80
00000000001cd0b4	bl	__ZNSt3__14listI8SNLocantNS_9allocatorIS1_EEE9push_backERKS1_
00000000001cd0b8	add	x0, sp, #0x80
00000000001cd0bc	bl	__ZN8SNLocantD2Ev
00000000001cd0c0	ldr	x0, [x21]
00000000001cd0c4	ldr	x8, [x0]
00000000001cd0c8	ldr	x8, [x8, #0x208]
00000000001cd0cc	blr	x8
00000000001cd0d0	ldur	w1, [x29, #-0x74]
00000000001cd0d4	bl	__ZNK5ccSet7NextMemEi
00000000001cd0d8	b	0x1ccf3c
00000000001cd0dc	add	x21, x21, #0x8
00000000001cd0e0	ldr	x8, [sp, #0x10]
00000000001cd0e4	ldr	x8, [x8, #0x8]
00000000001cd0e8	cmp	x21, x8
00000000001cd0ec	b.ne	0x1ccf0c
00000000001cd0f0	b	0x1cd0f8
00000000001cd0f4	mov	w20, #0x1
00000000001cd0f8	mov	x21, x19
00000000001cd0fc	ldr	x8, [x19]
00000000001cd100	ldr	x8, [x8, #0x10]
00000000001cd104	mov	x0, x19
00000000001cd108	blr	x8
00000000001cd10c	ldr	x25, [sp, #0x8]
00000000001cd110	cbz	w0, 0x1cd374
00000000001cd114	ldp	x8, x9, [sp, #0x18]
00000000001cd118	ldr	x8, [x8]
00000000001cd11c	cmp	x8, #0x0
00000000001cd120	csel	x9, x9, x8, eq
00000000001cd124	ldr	x8, [x9, #0x528]
00000000001cd128	cbnz	x8, 0x1cd374
00000000001cd12c	ldr	x8, [sp, #0x10]
00000000001cd130	ldp	x8, x10, [x8]
00000000001cd134	sub	x10, x10, x8
00000000001cd138	cmp	x10, #0x8
00000000001cd13c	b.ne	0x1cd374
00000000001cd140	ldr	x10, [x9, #0x558]
00000000001cd144	ldr	x9, [x9, #0x550]
00000000001cd148	sub	x9, x10, x9
00000000001cd14c	lsr	x9, x9, #3
00000000001cd150	cmp	w9, #0x1
00000000001cd154	b.lt	0x1cd374
00000000001cd158	ldr	x0, [x8]
00000000001cd15c	ldr	x8, [x0]
00000000001cd160	ldr	x8, [x8, #0x208]
00000000001cd164	blr	x8
00000000001cd168	mov	x22, x0
00000000001cd16c	ldr	w0, [x0, #0x54]
00000000001cd170	tbz	w0, #0x1f, 0x1cd180
00000000001cd174	mov	x0, x22
00000000001cd178	bl	__ZNK5ccSet14CountTotalBitsEv
00000000001cd17c	str	w0, [x22, #0x54]
00000000001cd180	ldp	x8, x9, [sp, #0x18]
00000000001cd184	ldr	x8, [x8]
00000000001cd188	cmp	x8, #0x0
00000000001cd18c	csel	x8, x9, x8, eq
00000000001cd190	ldr	x9, [x8, #0x558]
00000000001cd194	ldr	x10, [x8, #0x550]
00000000001cd198	sub	x9, x9, x10
00000000001cd19c	lsr	x9, x9, #3
00000000001cd1a0	add	w9, w9, #0x1
00000000001cd1a4	cmp	w0, w9
00000000001cd1a8	b.ne	0x1cd374
00000000001cd1ac	ldr	w8, [x8, #0x408]
00000000001cd1b0	cmn	w8, #0x1
00000000001cd1b4	b.eq	0x1cd250
00000000001cd1b8	ldr	x8, [x21]
00000000001cd1bc	ldr	x8, [x8, #0x20]
; ... (truncated 557 instructions)
```

### `SNNamedObject::GetNameMultiplicity(SNNamedObjectSubstituent*, int const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&) const`

- **符号原名**：`__ZNK13SNNamedObject19GetNameMultiplicityEP24SNNamedObjectSubstituentRKiRNSt3__112basic_stringIcNS4_11char_traitsIcEENS4_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：745 行

```asm
00000000001cde2c	stp	x28, x27, [sp, #-0x60]!
00000000001cde30	stp	x26, x25, [sp, #0x10]
00000000001cde34	stp	x24, x23, [sp, #0x20]
00000000001cde38	stp	x22, x21, [sp, #0x30]
00000000001cde3c	stp	x20, x19, [sp, #0x40]
00000000001cde40	stp	x29, x30, [sp, #0x50]
00000000001cde44	add	x29, sp, #0x50
00000000001cde48	sub	sp, sp, #0x1f0
00000000001cde4c	mov	x20, x3
00000000001cde50	ldr	w8, [x2]
00000000001cde54	cmp	w8, #0x1
00000000001cde58	b.ne	0x1cde74
00000000001cde5c	adrp	x1, 1864 ; 0x915000
00000000001cde60	add	x1, x1, #0x2f9 ; literal pool for: ""
00000000001cde64	mov	x0, x20
00000000001cde68	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
00000000001cde6c	mov	w19, #0x0
00000000001cde70	b	0x1ce79c
00000000001cde74	mov	x21, x2
00000000001cde78	mov	x19, x1
00000000001cde7c	mov	x22, x0
00000000001cde80	sub	x25, x29, #0xd0
00000000001cde84	ldr	x8, [x1, #0x258]
00000000001cde88	add	x23, x1, #0x260
00000000001cde8c	cmp	x8, #0x0
00000000001cde90	csel	x0, x23, x8, eq
00000000001cde94	ldr	x8, [x0]
00000000001cde98	ldr	x8, [x8, #0x20]
00000000001cde9c	blr	x8
00000000001cdea0	sub	x8, x29, #0x70
00000000001cdea4	cbz	w0, 0x1cded8
00000000001cdea8	mov	x0, x21
00000000001cdeac	bl	__Z24GetKisMultiplicityPrefixRKi
00000000001cdeb0	ldrsb	w8, [x20, #0x17]
00000000001cdeb4	tbz	w8, #0x1f, 0x1cdec0
00000000001cdeb8	ldr	x0, [x20]
00000000001cdebc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001cdec0	ldr	q0, [x25, #0x60]
00000000001cdec4	str	q0, [x20]
00000000001cdec8	ldur	x8, [x29, #-0x60]
00000000001cdecc	str	x8, [x20, #0x10]
00000000001cded0	mov	w19, #0x1
00000000001cded4	b	0x1ce79c
00000000001cded8	mov	x0, x21
00000000001cdedc	mov	w1, #0x0
00000000001cdee0	bl	__Z21GetMultiplicityPrefixRKib
00000000001cdee4	ldrsb	w8, [x20, #0x17]
00000000001cdee8	tbz	w8, #0x1f, 0x1cdef4
00000000001cdeec	ldr	x0, [x20]
00000000001cdef0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001cdef4	ldr	q0, [x25, #0x60]
00000000001cdef8	str	q0, [x20]
00000000001cdefc	ldur	x8, [x29, #-0x60]
00000000001cdf00	str	x8, [x20, #0x10]
00000000001cdf04	ldr	x8, [x19]
00000000001cdf08	ldr	x9, [x8, #0x28]
00000000001cdf0c	sub	x8, x29, #0x70
00000000001cdf10	mov	x0, x19
00000000001cdf14	mov	w1, #0x0
00000000001cdf18	mov	x2, #0x0
00000000001cdf1c	mov	x3, #0x0
00000000001cdf20	mov	x4, #0x0
00000000001cdf24	blr	x9
00000000001cdf28	sub	x0, x29, #0x90
00000000001cdf2c	sub	x1, x29, #0x70
00000000001cdf30	sub	x4, x29, #0xb0
00000000001cdf34	mov	x2, #0x0
00000000001cdf38	mov	w3, #0xa
00000000001cdf3c	bl	0x888da0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2ERKS5_mmRKS4_
00000000001cdf40	ldursb	w8, [x29, #-0x79]
00000000001cdf44	tbnz	w8, #0x1f, 0x1cdf58
00000000001cdf48	cmp	w8, #0xa
00000000001cdf4c	b.ne	0x1cdf94
00000000001cdf50	sub	x9, x29, #0x90
00000000001cdf54	b	0x1cdf68
00000000001cdf58	ldur	x9, [x29, #-0x88]
00000000001cdf5c	cmp	x9, #0xa
00000000001cdf60	b.ne	0x1cdf94
00000000001cdf64	ldur	x9, [x29, #-0x90]
00000000001cdf68	ldr	x10, [x9]
00000000001cdf6c	mov	x11, #0x6870
00000000001cdf70	movk	x11, #0x736f, lsl #16
00000000001cdf74	movk	x11, #0x6870, lsl #32
00000000001cdf78	movk	x11, #0x6e6f, lsl #48
00000000001cdf7c	eor	x10, x10, x11
00000000001cdf80	ldrh	w9, [x9, #0x8]
00000000001cdf84	mov	w11, #0x7461
00000000001cdf88	eor	x9, x9, x11
00000000001cdf8c	orr	x9, x10, x9
00000000001cdf90	cbz	x9, 0x1ce154
00000000001cdf94	sub	x0, x29, #0xb0
00000000001cdf98	sub	x1, x29, #0x70
00000000001cdf9c	sub	x4, x29, #0xd0
00000000001cdfa0	mov	x2, #0x0
00000000001cdfa4	mov	w3, #0xa
00000000001cdfa8	bl	0x888da0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2ERKS5_mmRKS4_
00000000001cdfac	ldursb	w8, [x29, #-0x99]
00000000001cdfb0	tbnz	w8, #0x1f, 0x1cdfc4
00000000001cdfb4	cmp	w8, #0xa
00000000001cdfb8	b.ne	0x1ce000
00000000001cdfbc	sub	x9, x29, #0xb0
00000000001cdfc0	b	0x1cdfd4
00000000001cdfc4	ldur	x9, [x29, #-0xa8]
00000000001cdfc8	cmp	x9, #0xa
00000000001cdfcc	b.ne	0x1ce000
00000000001cdfd0	ldur	x9, [x29, #-0xb0]
00000000001cdfd4	ldr	x10, [x9]
00000000001cdfd8	mov	x11, #0x6870
00000000001cdfdc	movk	x11, #0x736f, lsl #16
00000000001cdfe0	movk	x11, #0x6870, lsl #32
00000000001cdfe4	movk	x11, #0x6e6f, lsl #48
00000000001cdfe8	eor	x10, x10, x11
00000000001cdfec	ldrh	w9, [x9, #0x8]
00000000001cdff0	mov	w11, #0x7469
00000000001cdff4	eor	x9, x9, x11
00000000001cdff8	orr	x9, x10, x9
00000000001cdffc	cbz	x9, 0x1ce1a4
00000000001ce000	sub	x0, x29, #0xd0
00000000001ce004	sub	x1, x29, #0x70
00000000001ce008	sub	x4, x29, #0xe8
00000000001ce00c	mov	x2, #0x0
00000000001ce010	mov	w3, #0x8
00000000001ce014	bl	0x888da0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2ERKS5_mmRKS4_
00000000001ce018	ldursb	w8, [x29, #-0xb9]
00000000001ce01c	tbnz	w8, #0x1f, 0x1ce030
00000000001ce020	cmp	w8, #0x8
00000000001ce024	b.ne	0x1ce05c
00000000001ce028	sub	x9, x29, #0xd0
00000000001ce02c	b	0x1ce040
00000000001ce030	ldur	x9, [x29, #-0xc8]
00000000001ce034	cmp	x9, #0x8
00000000001ce038	b.ne	0x1ce05c
00000000001ce03c	ldur	x9, [x29, #-0xd0]
00000000001ce040	ldr	x9, [x9]
00000000001ce044	mov	x10, #0x6870
00000000001ce048	movk	x10, #0x736f, lsl #16
00000000001ce04c	movk	x10, #0x6870, lsl #32
00000000001ce050	movk	x10, #0x7461, lsl #48
00000000001ce054	cmp	x9, x10
00000000001ce058	b.eq	0x1ce1b0
00000000001ce05c	sub	x0, x29, #0xe8
00000000001ce060	sub	x1, x29, #0x70
00000000001ce064	sub	x4, x29, #0x100
00000000001ce068	mov	x2, #0x0
00000000001ce06c	mov	w3, #0x8
00000000001ce070	bl	0x888da0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2ERKS5_mmRKS4_
00000000001ce074	ldursb	w8, [x29, #-0xd1]
00000000001ce078	tbnz	w8, #0x1f, 0x1ce08c
00000000001ce07c	cmp	w8, #0x8
00000000001ce080	b.ne	0x1ce0b8
00000000001ce084	sub	x9, x29, #0xe8
00000000001ce088	b	0x1ce09c
00000000001ce08c	ldur	x9, [x29, #-0xe0]
00000000001ce090	cmp	x9, #0x8
00000000001ce094	b.ne	0x1ce0b8
00000000001ce098	ldur	x9, [x29, #-0xe8]
00000000001ce09c	ldr	x9, [x9]
00000000001ce0a0	mov	x10, #0x6870
00000000001ce0a4	movk	x10, #0x736f, lsl #16
00000000001ce0a8	movk	x10, #0x6870, lsl #32
00000000001ce0ac	movk	x10, #0x7469, lsl #48
00000000001ce0b0	cmp	x9, x10
00000000001ce0b4	b.eq	0x1ce22c
00000000001ce0b8	sub	x0, x29, #0x100
00000000001ce0bc	sub	x1, x29, #0x70
00000000001ce0c0	add	x4, sp, #0x128
00000000001ce0c4	mov	x2, #0x0
00000000001ce0c8	mov	w3, #0x6
00000000001ce0cc	bl	0x888da0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2ERKS5_mmRKS4_
00000000001ce0d0	adrp	x1, 1870 ; 0x91c000
00000000001ce0d4	add	x1, x1, #0x715 ; literal pool for: "phosph"
00000000001ce0d8	sub	x0, x29, #0x100
00000000001ce0dc	bl	__ZNSt3__1eqB8ue170006IcNS_11char_traitsIcEENS_9allocatorIcEEEEbRKNS_12basic_stringIT_T0_T1_EEPKS6_
00000000001ce0e0	tbz	w0, #0x0, 0x1ce104
00000000001ce0e4	ldr	x8, [x19, #0x258]
00000000001ce0e8	cmp	x8, #0x0
00000000001ce0ec	csel	x8, x23, x8, eq
00000000001ce0f0	ldr	w8, [x8, #0x1c8]
00000000001ce0f4	cmp	w8, #0x6b
00000000001ce0f8	b.ne	0x1ce1b8
00000000001ce0fc	mov	w24, #0x1
00000000001ce100	b	0x1ce710
00000000001ce104	add	x0, sp, #0x128
00000000001ce108	sub	x1, x29, #0x70
00000000001ce10c	add	x4, sp, #0x110
00000000001ce110	mov	x2, #0x0
00000000001ce114	mov	w3, #0x4
00000000001ce118	bl	0x888da0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2ERKS5_mmRKS4_
00000000001ce11c	adrp	x1, 1870 ; 0x91c000
00000000001ce120	add	x1, x1, #0x7b0 ; literal pool for: "sulf"
00000000001ce124	add	x0, sp, #0x128
00000000001ce128	bl	__ZNSt3__1eqB8ue170006IcNS_11char_traitsIcEENS_9allocatorIcEEEEbRKNS_12basic_stringIT_T0_T1_EEPKS6_
00000000001ce12c	tbz	w0, #0x0, 0x1ce1c0
00000000001ce130	ldr	x8, [x19, #0x258]
00000000001ce134	cmp	x8, #0x0
00000000001ce138	csel	x8, x23, x8, eq
00000000001ce13c	ldr	w8, [x8, #0x1c8]
00000000001ce140	mov	w26, #0x1
00000000001ce144	mov	w24, #0x1
00000000001ce148	cmp	w8, #0x6b
00000000001ce14c	b.ne	0x1ce1c4
00000000001ce150	b	0x1ce700
00000000001ce154	mov	w24, #0x1
00000000001ce158	tbz	w8, #0x7, 0x1ce758
00000000001ce15c	ldur	x0, [x29, #-0x90]
00000000001ce160	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001ce164	cbnz	w24, 0x1ce75c
00000000001ce168	ldrsb	w8, [x22, #0x107]
00000000001ce16c	tbnz	w8, #0x1f, 0x1ce17c
00000000001ce170	and	x8, x8, #0xff
00000000001ce174	cbnz	x8, 0x1ce788
00000000001ce178	b	0x1ce184
00000000001ce17c	ldr	x8, [x22, #0xf8]
00000000001ce180	cbnz	x8, 0x1ce788
00000000001ce184	ldrsb	w8, [x19, #0xb6f]
00000000001ce188	tbnz	w8, #0x1f, 0x1ce234
00000000001ce18c	add	x8, x19, #0xb58
00000000001ce190	ldr	q0, [x8]
00000000001ce194	str	q0, [x25, #0x40]
00000000001ce198	ldr	x8, [x8, #0x10]
00000000001ce19c	stur	x8, [x29, #-0x80]
00000000001ce1a0	b	0x1ce244
00000000001ce1a4	mov	w24, #0x1
00000000001ce1a8	tbz	w8, #0x7, 0x1ce750
00000000001ce1ac	b	0x1ce748
00000000001ce1b0	mov	w24, #0x1
00000000001ce1b4	b	0x1ce734
00000000001ce1b8	eor	w26, w0, #0x1
00000000001ce1bc	b	0x1ce1c4
00000000001ce1c0	mov	w26, #0x1
00000000001ce1c4	add	x0, sp, #0x110
00000000001ce1c8	sub	x1, x29, #0x70
00000000001ce1cc	add	x4, sp, #0xf8
00000000001ce1d0	mov	x2, #0x0
00000000001ce1d4	mov	w3, #0x6
00000000001ce1d8	bl	0x888da0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2ERKS5_mmRKS4_
00000000001ce1dc	adrp	x1, 1870 ; 0x91c000
00000000001ce1e0	add	x1, x1, #0x725 ; literal pool for: "sulfat"
00000000001ce1e4	add	x0, sp, #0x110
00000000001ce1e8	bl	__ZNSt3__1eqB8ue170006IcNS_11char_traitsIcEENS_9allocatorIcEEEEbRKNS_12basic_stringIT_T0_T1_EEPKS6_
00000000001ce1ec	tbz	w0, #0x0, 0x1ce1f8
00000000001ce1f0	mov	w24, #0x1
00000000001ce1f4	b	0x1ce6ec
00000000001ce1f8	add	x0, sp, #0xf8
00000000001ce1fc	sub	x1, x29, #0x70
00000000001ce200	add	x4, sp, #0xe0
00000000001ce204	mov	x2, #0x0
00000000001ce208	mov	w3, #0x6
00000000001ce20c	bl	0x888da0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2ERKS5_mmRKS4_
00000000001ce210	adrp	x1, 1870 ; 0x91c000
; ... (truncated 495 instructions)
```

### `SNNamedObject::GetStructureNameWithEnhancedStereo(bool, ccSetArray const*, ccSetArray const*)`

- **符号原名**：`__ZN13SNNamedObject34GetStructureNameWithEnhancedStereoEbPK10ccSetArrayS2_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：584 行

```asm
0000000000190ac0	stp	x28, x27, [sp, #-0x60]!
0000000000190ac4	stp	x26, x25, [sp, #0x10]
0000000000190ac8	stp	x24, x23, [sp, #0x20]
0000000000190acc	stp	x22, x21, [sp, #0x30]
0000000000190ad0	stp	x20, x19, [sp, #0x40]
0000000000190ad4	stp	x29, x30, [sp, #0x50]
0000000000190ad8	add	x29, sp, #0x50
0000000000190adc	mov	w9, #0x1d00
0000000000190ae0	adrp	x16, 2068 ; 0x9a4000
0000000000190ae4	ldr	x16, [x16, #0xb50] ; literal pool symbol address: ___chkstk_darwin
0000000000190ae8	blr	x16
0000000000190aec	sub	sp, sp, #0x1, lsl #12
0000000000190af0	sub	sp, sp, #0xd00
0000000000190af4	mov	x21, x0
0000000000190af8	mov	x27, x8
0000000000190afc	adrp	x8, 2068 ; 0x9a4000
0000000000190b00	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
0000000000190b04	ldr	x8, [x8]
0000000000190b08	stur	x8, [x29, #-0x68]
0000000000190b0c	add	x20, x0, #0x48
0000000000190b10	ldrsb	w8, [x0, #0x5f]
0000000000190b14	tbnz	w8, #0x1f, 0x190b30
0000000000190b18	cbz	w8, 0x190b7c
0000000000190b1c	ldr	q0, [x20]
0000000000190b20	str	q0, [x27]
0000000000190b24	ldr	x8, [x20, #0x10]
0000000000190b28	str	x8, [x27, #0x10]
0000000000190b2c	b	0x191258
0000000000190b30	ldr	x2, [x21, #0x50]
0000000000190b34	cbz	x2, 0x190b7c
0000000000190b38	ldr	x1, [x20]
0000000000190b3c	ldur	x8, [x29, #-0x68]
0000000000190b40	adrp	x9, 2068 ; 0x9a4000
0000000000190b44	ldr	x9, [x9, #0xc18] ; literal pool symbol address: ___stack_chk_guard
0000000000190b48	ldr	x9, [x9]
0000000000190b4c	cmp	x9, x8
0000000000190b50	b.ne	0x1912a4
0000000000190b54	mov	x0, x27
0000000000190b58	add	sp, sp, #0x1, lsl #12
0000000000190b5c	add	sp, sp, #0xd00
0000000000190b60	ldp	x29, x30, [sp, #0x50]
0000000000190b64	ldp	x20, x19, [sp, #0x40]
0000000000190b68	ldp	x22, x21, [sp, #0x30]
0000000000190b6c	ldp	x24, x23, [sp, #0x20]
0000000000190b70	ldp	x26, x25, [sp, #0x10]
0000000000190b74	ldp	x28, x27, [sp], #0x60
0000000000190b78	b	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
0000000000190b7c	sub	x0, x29, #0xd0
0000000000190b80	mov	w1, #-0x1
0000000000190b84	bl	__ZN5ccSetC1Ei
0000000000190b88	add	x22, x21, #0x7e0
0000000000190b8c	ldr	x8, [x21, #0x8c8]
0000000000190b90	ldr	x9, [x21, #0x8c0]
0000000000190b94	sub	x8, x8, x9
0000000000190b98	lsr	x8, x8, #3
0000000000190b9c	cmp	w8, #0x1
0000000000190ba0	b.lt	0x190bf4
0000000000190ba4	mov	w23, #0x0
0000000000190ba8	mov	x0, x22
0000000000190bac	mov	x1, x23
0000000000190bb0	mov	w2, #0x0
0000000000190bb4	mov	w3, #0x0
0000000000190bb8	bl	__Z26ccGetRelativeStereoForAtomRK10ccMoleculei8TristateS2_
0000000000190bbc	sub	w8, w0, #0x3
0000000000190bc0	cmp	w8, #0x1
0000000000190bc4	b.hi	0x190bd8
0000000000190bc8	sub	x0, x29, #0xd0
0000000000190bcc	mov	x1, x23
0000000000190bd0	mov	w2, #0x1
0000000000190bd4	bl	__ZN5ccSet6SetMemEib
0000000000190bd8	add	w23, w23, #0x1
0000000000190bdc	ldr	x8, [x21, #0x8c8]
0000000000190be0	ldr	x9, [x21, #0x8c0]
0000000000190be4	sub	x8, x8, x9
0000000000190be8	lsr	x8, x8, #3
0000000000190bec	cmp	w23, w8
0000000000190bf0	b.lt	0x190ba8
0000000000190bf4	ldur	w8, [x29, #-0x80]
0000000000190bf8	cmn	w8, #0x1
0000000000190bfc	b.eq	0x19117c
0000000000190c00	mov	x0, x22
0000000000190c04	bl	__ZNK10ccMolecule9GetStereoEv
0000000000190c08	add	x1, x0, #0x38
0000000000190c0c	sub	x0, x29, #0xd0
0000000000190c10	bl	__ZN5ccSetpLERKS_
0000000000190c14	sub	x0, x29, #0xd0
0000000000190c18	mov	w1, #-0x1
0000000000190c1c	bl	__ZNK5ccSet7NextMemEi
0000000000190c20	mov	x1, x0
0000000000190c24	mov	x0, x22
0000000000190c28	mov	w2, #0x0
0000000000190c2c	mov	w3, #0x0
0000000000190c30	bl	__Z26ccGetRelativeStereoForAtomRK10ccMoleculei8TristateS2_
0000000000190c34	mov	x23, x0
0000000000190c38	sub	x0, x29, #0xd0
0000000000190c3c	mov	w1, #-0x1
0000000000190c40	bl	__ZNK5ccSet7NextMemEi
0000000000190c44	mov	x24, x0
0000000000190c48	cmn	w24, #0x1
0000000000190c4c	b.eq	0x190c80
0000000000190c50	mov	x0, x22
0000000000190c54	mov	x1, x24
0000000000190c58	mov	w2, #0x0
0000000000190c5c	mov	w3, #0x0
0000000000190c60	bl	__Z26ccGetRelativeStereoForAtomRK10ccMoleculei8TristateS2_
0000000000190c64	cmp	w0, w23
0000000000190c68	b.ne	0x190c80
0000000000190c6c	sub	x0, x29, #0xd0
0000000000190c70	mov	x1, x24
0000000000190c74	bl	__ZNK5ccSet7NextMemEi
0000000000190c78	mov	x24, x0
0000000000190c7c	b	0x190c48
0000000000190c80	add	x0, sp, #0x1, lsl #12
0000000000190c84	add	x0, x0, #0xb68
0000000000190c88	mov	x1, x22
0000000000190c8c	bl	__ZN10ccMoleculeC1ERKS_
0000000000190c90	sub	x0, x29, #0xd0
0000000000190c94	mov	w1, #-0x1
0000000000190c98	bl	__ZNK5ccSet7NextMemEi
0000000000190c9c	mov	x25, x0
0000000000190ca0	cmn	w24, #0x1
0000000000190ca4	cset	w19, ne
0000000000190ca8	add	x26, x21, #0xb30
0000000000190cac	cmn	w25, #0x1
0000000000190cb0	b.eq	0x190d18
0000000000190cb4	mov	x0, x22
0000000000190cb8	mov	x1, x25
0000000000190cbc	mov	w2, #0x0
0000000000190cc0	mov	w3, #0x0
0000000000190cc4	bl	__Z26ccGetRelativeStereoForAtomRK10ccMoleculei8TristateS2_
0000000000190cc8	sub	w8, w0, #0x3
0000000000190ccc	cmp	w8, #0x2
0000000000190cd0	cset	w8, lo
0000000000190cd4	and	w8, w19, w8
0000000000190cd8	cmp	w8, #0x1
0000000000190cdc	b.ne	0x190cf8
0000000000190ce0	str	w25, [sp, #0xd80]
0000000000190ce4	str	w0, [sp, #0xd84]
0000000000190ce8	add	x1, sp, #0xd80
0000000000190cec	add	x2, sp, #0xd80
0000000000190cf0	mov	x0, x26
0000000000190cf4	bl	__ZNSt3__16__treeINS_12__value_typeIi20ccEnhancedStereoTypeEENS_19__map_value_compareIiS3_NS_4lessIiEELb1EEENS_9allocatorIS3_EEE25__emplace_unique_key_argsIiJNS_4pairIKiS2_EEEEENSC_INS_15__tree_iteratorIS3_PNS_11__tree_nodeIS3_PvEElEEbEERKT_DpOT0_
0000000000190cf8	ldr	x8, [sp, #0x1c48]
0000000000190cfc	ldr	x8, [x8, w25, sxtw #3]
0000000000190d00	str	xzr, [x8, #0x40]
0000000000190d04	sub	x0, x29, #0xd0
0000000000190d08	mov	x1, x25
0000000000190d0c	bl	__ZNK5ccSet7NextMemEi
0000000000190d10	mov	x25, x0
0000000000190d14	b	0x190cac
0000000000190d18	str	x20, [sp, #0x8]
0000000000190d1c	mov	x20, x27
0000000000190d20	add	x0, sp, #0x1, lsl #12
0000000000190d24	add	x0, x0, #0xa50
0000000000190d28	add	x1, sp, #0x1, lsl #12
0000000000190d2c	add	x1, x1, #0xb68
0000000000190d30	bl	__ZN10ccMoleculeC1ERKS_
0000000000190d34	ldr	x9, [sp, #0x1b50]
0000000000190d38	ldr	x8, [sp, #0x1b48]
0000000000190d3c	sub	x9, x9, x8
0000000000190d40	lsr	x9, x9, #3
0000000000190d44	cmp	w9, #0x1
0000000000190d48	b.lt	0x190e10
0000000000190d4c	mov	x28, #0x0
0000000000190d50	mov	w27, #0x1000
0000000000190d54	mov	w19, #0x2000
0000000000190d58	ldr	x25, [x8, x28, lsl #3]
0000000000190d5c	ldr	w1, [x25, #0x14]
0000000000190d60	mov	x0, x22
0000000000190d64	mov	w2, #0x0
0000000000190d68	mov	w3, #0x0
0000000000190d6c	bl	__Z26ccGetRelativeStereoForAtomRK10ccMoleculei8TristateS2_
0000000000190d70	mov	x26, x0
0000000000190d74	ldr	w1, [x25, #0x18]
0000000000190d78	mov	x0, x22
0000000000190d7c	mov	w2, #0x0
0000000000190d80	mov	w3, #0x0
0000000000190d84	bl	__Z26ccGetRelativeStereoForAtomRK10ccMoleculei8TristateS2_
0000000000190d88	sub	w8, w26, #0x3
0000000000190d8c	cmp	w8, #0x2
0000000000190d90	ccmp	w0, #0x4, #0x4, hs
0000000000190d94	ccmp	w0, #0x3, #0x4, ne
0000000000190d98	b.ne	0x190df4
0000000000190d9c	ldr	w8, [x25, #0x28]
0000000000190da0	ubfx	w9, w8, #12, #3
0000000000190da4	sub	w10, w9, #0x1
0000000000190da8	cmp	w10, #0x1
0000000000190dac	b.hi	0x190dc4
0000000000190db0	cmp	w9, #0x1
0000000000190db4	csel	w9, w19, w27, eq
0000000000190db8	and	w8, w8, #0xffff8fff
0000000000190dbc	orr	w8, w9, w8
0000000000190dc0	str	w8, [x25, #0x28]
0000000000190dc4	ldr	w8, [x25, #0x20]
0000000000190dc8	cmp	w8, #0x1
0000000000190dcc	ccmp	w8, #0x6, #0x4, ne
0000000000190dd0	b.ne	0x190ddc
0000000000190dd4	mov	w1, #0x2
0000000000190dd8	b	0x190de8
0000000000190ddc	cmp	w8, #0x2
0000000000190de0	b.ne	0x190df4
0000000000190de4	mov	w1, #0x1
0000000000190de8	mov	x0, x25
0000000000190dec	mov	w2, #-0x1
0000000000190df0	bl	__ZN6ccBond10SetGStereoE13ccGStereoCodei
0000000000190df4	add	x28, x28, #0x1
0000000000190df8	ldr	x9, [sp, #0x1b50]
0000000000190dfc	ldr	x8, [sp, #0x1b48]
0000000000190e00	sub	x9, x9, x8
0000000000190e04	lsr	x9, x9, #3
0000000000190e08	cmp	x28, w9, sxtw
0000000000190e0c	b.lt	0x190d58
0000000000190e10	ldr	x8, [sp, #0x1b38]
0000000000190e14	ldr	x9, [sp, #0x1b30]
0000000000190e18	sub	x8, x8, x9
0000000000190e1c	lsr	x8, x8, #3
0000000000190e20	cmp	w8, #0x1
0000000000190e24	mov	x27, x20
0000000000190e28	ldr	x20, [sp, #0x8]
0000000000190e2c	b.lt	0x190ea4
0000000000190e30	mov	x25, #0x0
0000000000190e34	mov	w19, #0x800
0000000000190e38	mov	w26, #0x1000
0000000000190e3c	mov	x0, x22
0000000000190e40	mov	x1, x25
0000000000190e44	mov	w2, #0x0
0000000000190e48	mov	w3, #0x0
0000000000190e4c	bl	__Z26ccGetRelativeStereoForAtomRK10ccMoleculei8TristateS2_
0000000000190e50	sub	w9, w0, #0x3
0000000000190e54	ldr	x8, [sp, #0x1b30]
0000000000190e58	cmp	w9, #0x1
0000000000190e5c	b.hi	0x190e8c
0000000000190e60	ldr	x9, [x8, x25, lsl #3]
0000000000190e64	ldr	w10, [x9, #0x48]
0000000000190e68	ubfx	w11, w10, #11, #3
0000000000190e6c	sub	w12, w11, #0x1
0000000000190e70	cmp	w12, #0x1
0000000000190e74	b.hi	0x190e8c
0000000000190e78	cmp	w11, #0x1
0000000000190e7c	csel	w11, w26, w19, eq
0000000000190e80	and	w10, w10, #0xffffc7ff
0000000000190e84	orr	w10, w11, w10
0000000000190e88	str	w10, [x9, #0x48]
0000000000190e8c	add	x25, x25, #0x1
0000000000190e90	ldr	x9, [sp, #0x1b38]
0000000000190e94	sub	x8, x9, x8
0000000000190e98	lsr	x8, x8, #3
0000000000190e9c	cmp	x25, w8, sxtw
0000000000190ea0	b.lt	0x190e3c
0000000000190ea4	ldr	w25, [sp, #0x1c40]
; ... (truncated 334 instructions)
```

### `SNNamedObject::FindMiddleOfMultiplicativeStructure(SNNamedObject const&, ccSet const&, std::__1::map<SNNamedObjectSubstituent const*, ccSet, std::__1::less<SNNamedObjectSubstituent const*>, std::__1::allocator<std::__1::pair<SNNamedObjectSubstituent const* const, ccSet>>>&) const`

- **符号原名**：`__ZNK13SNNamedObject35FindMiddleOfMultiplicativeStructureERKS_RK5ccSetRNSt3__13mapIPK24SNNamedObjectSubstituentS2_NS5_4lessIS9_EENS5_9allocatorINS5_4pairIKS9_S2_EEEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：562 行

```asm
0000000000196ae0	stp	x28, x27, [sp, #-0x60]!
0000000000196ae4	stp	x26, x25, [sp, #0x10]
0000000000196ae8	stp	x24, x23, [sp, #0x20]
0000000000196aec	stp	x22, x21, [sp, #0x30]
0000000000196af0	stp	x20, x19, [sp, #0x40]
0000000000196af4	stp	x29, x30, [sp, #0x50]
0000000000196af8	add	x29, sp, #0x50
0000000000196afc	sub	sp, sp, #0x4a0
0000000000196b00	mov	x19, x3
0000000000196b04	mov	x20, x2
0000000000196b08	mov	x21, x1
0000000000196b0c	mov	x22, x0
0000000000196b10	sub	x0, x29, #0xa8
0000000000196b14	mov	w1, #-0x1
0000000000196b18	bl	__ZN5ccSetC1Ei
0000000000196b1c	sub	x0, x29, #0x100
0000000000196b20	mov	w1, #-0x1
0000000000196b24	bl	__ZN5ccSetC1Ei
0000000000196b28	ldr	x8, [x21, #0x258]
0000000000196b2c	add	x26, x21, #0x260
0000000000196b30	cmp	x8, #0x0
0000000000196b34	csel	x0, x26, x8, eq
0000000000196b38	sub	x1, x29, #0xa8
0000000000196b3c	bl	__ZNK15SNParentHydride16GetAllChainAtomsER5ccSet
0000000000196b40	ldr	x8, [x21, #0x258]
0000000000196b44	cmp	x8, #0x0
0000000000196b48	csel	x0, x26, x8, eq
0000000000196b4c	sub	x1, x29, #0xa8
0000000000196b50	bl	__ZNK15SNParentHydride20GetAllPrincipalAtomsER5ccSet
0000000000196b54	sub	x0, x29, #0xa8
0000000000196b58	mov	w1, #-0x1
0000000000196b5c	bl	__ZNK5ccSet7NextMemEi
0000000000196b60	str	w0, [sp, #0x3ec]
0000000000196b64	cmn	w0, #0x1
0000000000196b68	b.eq	0x196ba0
0000000000196b6c	ldr	x8, [x21]
0000000000196b70	ldr	x8, [x8, #0x178]
0000000000196b74	add	x1, sp, #0x3ec
0000000000196b78	mov	x0, x21
0000000000196b7c	blr	x8
0000000000196b80	mov	x1, x0
0000000000196b84	sub	x0, x29, #0x100
0000000000196b88	mov	w2, #0x1
0000000000196b8c	bl	__ZN5ccSet6SetMemEib
0000000000196b90	ldr	w1, [sp, #0x3ec]
0000000000196b94	sub	x0, x29, #0xa8
0000000000196b98	bl	__ZNK5ccSet7NextMemEi
0000000000196b9c	b	0x196b60
0000000000196ba0	ldr	x8, [x22]
0000000000196ba4	ldr	x8, [x8, #0x20]
0000000000196ba8	mov	x0, x22
0000000000196bac	blr	x8
0000000000196bb0	add	x8, sp, #0x2e0
0000000000196bb4	sub	x1, x29, #0x100
0000000000196bb8	bl	__Z10ccAlpha_AARK10ccMoleculeRK5ccSet
0000000000196bbc	add	x8, sp, #0x338
0000000000196bc0	add	x0, sp, #0x2e0
0000000000196bc4	sub	x1, x29, #0x100
0000000000196bc8	bl	__ZNK5ccSetmiERKS_
0000000000196bcc	add	x8, sp, #0x390
0000000000196bd0	add	x0, sp, #0x338
0000000000196bd4	mov	x1, x20
0000000000196bd8	bl	__ZNK5ccSetanERKS_
0000000000196bdc	add	x0, sp, #0x338
0000000000196be0	bl	__ZN5ccSetD1Ev
0000000000196be4	add	x0, sp, #0x2e0
0000000000196be8	bl	__ZN5ccSetD1Ev
0000000000196bec	ldr	x8, [x22]
0000000000196bf0	ldr	x8, [x8, #0x20]
0000000000196bf4	mov	x0, x22
0000000000196bf8	blr	x8
0000000000196bfc	ldr	x8, [x0]
0000000000196c00	ldr	x8, [x8, #0x138]
0000000000196c04	blr	x8
0000000000196c08	mov	x1, x0
0000000000196c0c	add	x0, sp, #0x338
0000000000196c10	bl	__ZN5ccSetC1Ei
0000000000196c14	add	x0, sp, #0x338
0000000000196c18	mov	w1, #-0x1
0000000000196c1c	bl	__ZN5ccSet4FillEi
0000000000196c20	ldr	x8, [x22]
0000000000196c24	ldr	x8, [x8, #0x20]
0000000000196c28	mov	x0, x22
0000000000196c2c	blr	x8
0000000000196c30	add	x8, sp, #0x288
0000000000196c34	sub	x1, x29, #0x100
0000000000196c38	bl	__Z10ccAlpha_ABRK10ccMoleculeRK5ccSet
0000000000196c3c	add	x8, sp, #0x2e0
0000000000196c40	add	x0, sp, #0x338
0000000000196c44	add	x1, sp, #0x288
0000000000196c48	bl	__ZNK5ccSetmiERKS_
0000000000196c4c	add	x0, sp, #0x288
0000000000196c50	bl	__ZN5ccSetD1Ev
0000000000196c54	ldr	x8, [x21, #0x258]
0000000000196c58	cmp	x8, #0x0
0000000000196c5c	csel	x8, x26, x8, eq
0000000000196c60	add	x1, x8, #0x308
0000000000196c64	add	x0, sp, #0x288
0000000000196c68	bl	__ZN5ccSetC1ERKS_
0000000000196c6c	ldr	x8, [x21, #0x258]
0000000000196c70	cmp	x8, #0x0
0000000000196c74	csel	x8, x26, x8, eq
0000000000196c78	ldr	x8, [x8, #0x528]
0000000000196c7c	cbz	x8, 0x196cb4
0000000000196c80	ldr	x23, [x8, #0x238]
0000000000196c84	ldr	x8, [x8, #0x240]
0000000000196c88	cmp	x23, x8
0000000000196c8c	b.eq	0x196cb4
0000000000196c90	add	x1, x23, #0x10
0000000000196c94	add	x0, sp, #0x288
0000000000196c98	bl	__ZN5ccSetpLERKS_
0000000000196c9c	add	x23, x23, #0x68
0000000000196ca0	ldr	x8, [x21, #0x258]
0000000000196ca4	cmp	x8, #0x0
0000000000196ca8	csel	x8, x26, x8, eq
0000000000196cac	ldr	x8, [x8, #0x528]
0000000000196cb0	b	0x196c84
0000000000196cb4	add	x0, sp, #0x230
0000000000196cb8	mov	w1, #-0x1
0000000000196cbc	bl	__ZN5ccSetC1Ei
0000000000196cc0	add	x0, sp, #0x288
0000000000196cc4	mov	w1, #-0x1
0000000000196cc8	bl	__ZNK5ccSet7NextMemEi
0000000000196ccc	str	w0, [sp, #0x3ec]
0000000000196cd0	cmn	w0, #0x1
0000000000196cd4	b.eq	0x196d0c
0000000000196cd8	ldr	x8, [x21]
0000000000196cdc	ldr	x8, [x8, #0x178]
0000000000196ce0	add	x1, sp, #0x3ec
0000000000196ce4	mov	x0, x21
0000000000196ce8	blr	x8
0000000000196cec	mov	x1, x0
0000000000196cf0	add	x0, sp, #0x230
0000000000196cf4	mov	w2, #0x1
0000000000196cf8	bl	__ZN5ccSet6SetMemEib
0000000000196cfc	ldr	w1, [sp, #0x3ec]
0000000000196d00	add	x0, sp, #0x288
0000000000196d04	bl	__ZNK5ccSet7NextMemEi
0000000000196d08	b	0x196ccc
0000000000196d0c	str	xzr, [sp, #0x220]
0000000000196d10	str	xzr, [sp, #0x218]
0000000000196d14	str	xzr, [sp, #0x228]
0000000000196d18	ldr	x8, [x22]
0000000000196d1c	ldr	x8, [x8, #0x20]
0000000000196d20	mov	x0, x22
0000000000196d24	blr	x8
0000000000196d28	add	x1, sp, #0x390
0000000000196d2c	add	x2, sp, #0x2e0
0000000000196d30	add	x3, sp, #0x218
0000000000196d34	bl	__Z13GetAtomGroupsRK10ccMoleculeRK5ccSetS4_RNSt3__16vectorIS2_NS5_9allocatorIS2_EEEE
0000000000196d38	ldr	x23, [sp, #0x218]
0000000000196d3c	ldr	x8, [sp, #0x220]
0000000000196d40	cmp	x23, x8
0000000000196d44	b.eq	0x196f24
0000000000196d48	ldr	x8, [x22]
0000000000196d4c	ldr	x8, [x8, #0x20]
0000000000196d50	mov	x0, x22
0000000000196d54	blr	x8
0000000000196d58	add	x8, sp, #0x1c0
0000000000196d5c	add	x1, sp, #0x230
0000000000196d60	bl	__Z10ccAlpha_AARK10ccMoleculeRK5ccSet
0000000000196d64	add	x0, sp, #0x1c0
0000000000196d68	mov	x1, x23
0000000000196d6c	bl	__ZNK5ccSet10IntersectsERKS_
0000000000196d70	mov	x24, x0
0000000000196d74	add	x0, sp, #0x1c0
0000000000196d78	bl	__ZN5ccSetD1Ev
0000000000196d7c	tbz	w24, #0x0, 0x196e78
0000000000196d80	ldr	x8, [x21, #0x258]
0000000000196d84	cmp	x8, #0x0
0000000000196d88	csel	x8, x26, x8, eq
0000000000196d8c	ldr	x25, [x8, #0x550]
0000000000196d90	ldr	x8, [x8, #0x558]
0000000000196d94	cmp	x25, x8
0000000000196d98	b.eq	0x196ec0
0000000000196d9c	ldr	x24, [x25]
0000000000196da0	add	x8, sp, #0x168
0000000000196da4	mov	x0, x24
0000000000196da8	bl	__ZNK15SNParentHydride20GetAllPrincipalAtomsEv
0000000000196dac	add	x0, x24, #0x410
0000000000196db0	add	x8, sp, #0x1c0
0000000000196db4	add	x1, sp, #0x168
0000000000196db8	bl	__ZNK5ccSetplERKS_
0000000000196dbc	add	x0, sp, #0x168
0000000000196dc0	bl	__ZN5ccSetD1Ev
0000000000196dc4	add	x0, sp, #0x168
0000000000196dc8	mov	w1, #-0x1
0000000000196dcc	bl	__ZN5ccSetC1Ei
0000000000196dd0	add	x0, sp, #0x1c0
0000000000196dd4	mov	w1, #-0x1
0000000000196dd8	bl	__ZNK5ccSet7NextMemEi
0000000000196ddc	str	w0, [sp, #0x3ec]
0000000000196de0	cmn	w0, #0x1
0000000000196de4	b.eq	0x196e1c
0000000000196de8	ldr	x8, [x21]
0000000000196dec	ldr	x8, [x8, #0x178]
0000000000196df0	add	x1, sp, #0x3ec
0000000000196df4	mov	x0, x21
0000000000196df8	blr	x8
0000000000196dfc	mov	x1, x0
0000000000196e00	add	x0, sp, #0x168
0000000000196e04	mov	w2, #0x1
0000000000196e08	bl	__ZN5ccSet6SetMemEib
0000000000196e0c	ldr	w1, [sp, #0x3ec]
0000000000196e10	add	x0, sp, #0x1c0
0000000000196e14	bl	__ZNK5ccSet7NextMemEi
0000000000196e18	b	0x196ddc
0000000000196e1c	ldr	x8, [x22]
0000000000196e20	ldr	x8, [x8, #0x20]
0000000000196e24	mov	x0, x22
0000000000196e28	blr	x8
0000000000196e2c	add	x8, sp, #0x110
0000000000196e30	add	x1, sp, #0x168
0000000000196e34	bl	__Z10ccAlpha_AARK10ccMoleculeRK5ccSet
0000000000196e38	add	x0, sp, #0x110
0000000000196e3c	mov	x1, x23
0000000000196e40	bl	__ZNK5ccSet10IntersectsERKS_
0000000000196e44	mov	x24, x0
0000000000196e48	add	x0, sp, #0x110
0000000000196e4c	bl	__ZN5ccSetD1Ev
0000000000196e50	add	x0, sp, #0x168
0000000000196e54	bl	__ZN5ccSetD1Ev
0000000000196e58	add	x0, sp, #0x1c0
0000000000196e5c	bl	__ZN5ccSetD1Ev
0000000000196e60	tbz	w24, #0x0, 0x196ecc
0000000000196e64	add	x25, x25, #0x8
0000000000196e68	ldr	x8, [x21, #0x258]
0000000000196e6c	cmp	x8, #0x0
0000000000196e70	csel	x8, x26, x8, eq
0000000000196e74	b	0x196d90
0000000000196e78	add	x0, x23, #0x58
0000000000196e7c	ldr	x1, [sp, #0x220]
0000000000196e80	mov	x2, x23
0000000000196e84	bl	__ZNSt3__121__unwrap_and_dispatchB8ue170006INS_10__overloadINS_11__move_loopINS_17_ClassicAlgPolicyEEENS_14__move_trivialEEEP5ccSetS8_S8_Li0EEENS_4pairIT0_T2_EESA_T1_SB_
0000000000196e88	mov	x24, x1
0000000000196e8c	ldr	x8, [sp, #0x220]
0000000000196e90	cmp	x8, x1
0000000000196e94	b.eq	0x196f10
0000000000196e98	sub	x25, x8, #0x58
0000000000196e9c	mov	x27, x25
0000000000196ea0	ldr	x8, [x27], #-0x58
0000000000196ea4	ldr	x8, [x8]
0000000000196ea8	mov	x0, x25
0000000000196eac	blr	x8
0000000000196eb0	cmp	x25, x24
0000000000196eb4	mov	x25, x27
0000000000196eb8	b.ne	0x196ea0
0000000000196ebc	b	0x196f10
0000000000196ec0	add	x23, x23, #0x58
0000000000196ec4	ldr	x24, [sp, #0x220]
; ... (truncated 312 instructions)
```

### `SNNamedObject::CheckIfMultiplicativeNameCorrect() const`

- **符号原名**：`__ZNK13SNNamedObject32CheckIfMultiplicativeNameCorrectEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：543 行

```asm
00000000001961fc	stp	x28, x27, [sp, #-0x60]!
0000000000196200	stp	x26, x25, [sp, #0x10]
0000000000196204	stp	x24, x23, [sp, #0x20]
0000000000196208	stp	x22, x21, [sp, #0x30]
000000000019620c	stp	x20, x19, [sp, #0x40]
0000000000196210	stp	x29, x30, [sp, #0x50]
0000000000196214	add	x29, sp, #0x50
0000000000196218	sub	sp, sp, #0x340
000000000019621c	mov	x19, x0
0000000000196220	sub	x0, x29, #0xb0
0000000000196224	mov	w1, #-0x1
0000000000196228	bl	__ZN5ccSetC1Ei
000000000019622c	ldr	x8, [x19, #0x258]
0000000000196230	add	x25, x19, #0x260
0000000000196234	cmp	x8, #0x0
0000000000196238	csel	x8, x25, x8, eq
000000000019623c	ldr	x9, [x8, #0x528]
0000000000196240	cbz	x9, 0x196278
0000000000196244	ldr	x20, [x9, #0x238]
0000000000196248	ldr	x9, [x9, #0x240]
000000000019624c	cmp	x20, x9
0000000000196250	b.eq	0x196278
0000000000196254	add	x1, x20, #0x10
0000000000196258	sub	x0, x29, #0xb0
000000000019625c	bl	__ZN5ccSetpLERKS_
0000000000196260	add	x20, x20, #0x68
0000000000196264	ldr	x8, [x19, #0x258]
0000000000196268	cmp	x8, #0x0
000000000019626c	csel	x8, x25, x8, eq
0000000000196270	ldr	x9, [x8, #0x528]
0000000000196274	b	0x196248
0000000000196278	add	x1, x8, #0x308
000000000019627c	sub	x0, x29, #0xb0
0000000000196280	bl	__ZN5ccSetpLERKS_
0000000000196284	ldr	x8, [x19]
0000000000196288	ldr	x8, [x8, #0x20]
000000000019628c	mov	x0, x19
0000000000196290	blr	x8
0000000000196294	ldr	x8, [x0]
0000000000196298	ldr	x8, [x8, #0x130]
000000000019629c	blr	x8
00000000001962a0	mov	x1, x0
00000000001962a4	add	x0, sp, #0x288
00000000001962a8	bl	__ZN5ccSetC1Ei
00000000001962ac	ldr	x8, [x19, #0x258]
00000000001962b0	cmp	x8, #0x0
00000000001962b4	csel	x0, x25, x8, eq
00000000001962b8	add	x1, sp, #0x288
00000000001962bc	bl	__ZNK15SNParentHydride16GetAllChainAtomsER5ccSet
00000000001962c0	ldr	x8, [x19, #0x258]
00000000001962c4	cmp	x8, #0x0
00000000001962c8	csel	x0, x25, x8, eq
00000000001962cc	add	x1, sp, #0x288
00000000001962d0	bl	__ZNK15SNParentHydride20GetAllPrincipalAtomsER5ccSet
00000000001962d4	ldr	w20, [sp, #0x2d0]
00000000001962d8	ldr	x8, [x19]
00000000001962dc	ldr	x8, [x8, #0x20]
00000000001962e0	mov	x0, x19
00000000001962e4	blr	x8
00000000001962e8	ldr	x8, [x0]
00000000001962ec	ldr	x8, [x8, #0x130]
00000000001962f0	blr	x8
00000000001962f4	cmp	w20, w0
00000000001962f8	b.eq	0x19632c
00000000001962fc	ldr	x8, [x19]
0000000000196300	ldr	x8, [x8, #0x20]
0000000000196304	mov	x0, x19
0000000000196308	blr	x8
000000000019630c	ldr	x8, [x0]
0000000000196310	ldr	x8, [x8, #0x130]
0000000000196314	blr	x8
0000000000196318	mov	x1, x0
000000000019631c	add	x0, sp, #0x288
0000000000196320	mov	w2, #0x0
0000000000196324	mov	w3, #0x1
0000000000196328	bl	__ZN5ccSet6ResizeEibb
000000000019632c	add	x8, sp, #0x230
0000000000196330	add	x0, sp, #0x288
0000000000196334	bl	__ZNK5ccSetcoEv
0000000000196338	ldr	x8, [x19]
000000000019633c	ldr	x8, [x8, #0x20]
0000000000196340	mov	x0, x19
0000000000196344	blr	x8
0000000000196348	add	x8, sp, #0x1d8
000000000019634c	add	x1, sp, #0x230
0000000000196350	bl	__Z10ccAlpha_ABRK10ccMoleculeRK5ccSet
0000000000196354	stp	xzr, xzr, [sp, #0x1c0]
0000000000196358	str	xzr, [sp, #0x1d0]
000000000019635c	ldr	x8, [x19]
0000000000196360	ldr	x8, [x8, #0x20]
0000000000196364	mov	x0, x19
0000000000196368	blr	x8
000000000019636c	add	x1, sp, #0x230
0000000000196370	add	x2, sp, #0x1d8
0000000000196374	add	x3, sp, #0x1c0
0000000000196378	bl	__Z13GetAtomGroupsRK10ccMoleculeRK5ccSetS4_RNSt3__16vectorIS2_NS5_9allocatorIS2_EEEE
000000000019637c	ldp	x20, x8, [sp, #0x1c0]
0000000000196380	cmp	x20, x8
0000000000196384	b.eq	0x1965c8
0000000000196388	ldr	x8, [x19]
000000000019638c	ldr	x8, [x8, #0x20]
0000000000196390	mov	x0, x19
0000000000196394	blr	x8
0000000000196398	add	x8, sp, #0x168
000000000019639c	sub	x1, x29, #0xb0
00000000001963a0	bl	__Z10ccAlpha_AARK10ccMoleculeRK5ccSet
00000000001963a4	add	x0, sp, #0x168
00000000001963a8	mov	x1, x20
00000000001963ac	bl	__ZNK5ccSet10IntersectsERKS_
00000000001963b0	mov	x21, x0
00000000001963b4	add	x0, sp, #0x168
00000000001963b8	bl	__ZN5ccSetD1Ev
00000000001963bc	tbz	w21, #0x0, 0x196458
00000000001963c0	ldr	x8, [x19, #0x258]
00000000001963c4	cmp	x8, #0x0
00000000001963c8	csel	x8, x25, x8, eq
00000000001963cc	ldr	x22, [x8, #0x550]
00000000001963d0	ldr	x8, [x8, #0x558]
00000000001963d4	cmp	x22, x8
00000000001963d8	b.eq	0x1964a0
00000000001963dc	ldr	x21, [x22]
00000000001963e0	add	x8, sp, #0x110
00000000001963e4	mov	x0, x21
00000000001963e8	bl	__ZNK15SNParentHydride20GetAllPrincipalAtomsEv
00000000001963ec	add	x0, x21, #0x410
00000000001963f0	add	x8, sp, #0x168
00000000001963f4	add	x1, sp, #0x110
00000000001963f8	bl	__ZNK5ccSetplERKS_
00000000001963fc	add	x0, sp, #0x110
0000000000196400	bl	__ZN5ccSetD1Ev
0000000000196404	ldr	x8, [x19]
0000000000196408	ldr	x8, [x8, #0x20]
000000000019640c	mov	x0, x19
0000000000196410	blr	x8
0000000000196414	add	x8, sp, #0x110
0000000000196418	add	x1, sp, #0x168
000000000019641c	bl	__Z10ccAlpha_AARK10ccMoleculeRK5ccSet
0000000000196420	add	x0, sp, #0x110
0000000000196424	mov	x1, x20
0000000000196428	bl	__ZNK5ccSet10IntersectsERKS_
000000000019642c	mov	x21, x0
0000000000196430	add	x0, sp, #0x110
0000000000196434	bl	__ZN5ccSetD1Ev
0000000000196438	add	x0, sp, #0x168
000000000019643c	bl	__ZN5ccSetD1Ev
0000000000196440	tbz	w21, #0x0, 0x1964ac
0000000000196444	add	x22, x22, #0x8
0000000000196448	ldr	x8, [x19, #0x258]
000000000019644c	cmp	x8, #0x0
0000000000196450	csel	x8, x25, x8, eq
0000000000196454	b	0x1963d0
0000000000196458	add	x0, x20, #0x58
000000000019645c	ldr	x1, [sp, #0x1c8]
0000000000196460	mov	x2, x20
0000000000196464	bl	__ZNSt3__121__unwrap_and_dispatchB8ue170006INS_10__overloadINS_11__move_loopINS_17_ClassicAlgPolicyEEENS_14__move_trivialEEEP5ccSetS8_S8_Li0EEENS_4pairIT0_T2_EESA_T1_SB_
0000000000196468	mov	x21, x1
000000000019646c	ldr	x8, [sp, #0x1c8]
0000000000196470	cmp	x8, x1
0000000000196474	b.eq	0x1964f0
0000000000196478	sub	x22, x8, #0x58
000000000019647c	mov	x23, x22
0000000000196480	ldr	x8, [x23], #-0x58
0000000000196484	ldr	x8, [x8]
0000000000196488	mov	x0, x22
000000000019648c	blr	x8
0000000000196490	cmp	x22, x21
0000000000196494	mov	x22, x23
0000000000196498	b.ne	0x196480
000000000019649c	b	0x1964f0
00000000001964a0	add	x20, x20, #0x58
00000000001964a4	ldr	x21, [sp, #0x1c8]
00000000001964a8	b	0x1964f4
00000000001964ac	add	x0, x20, #0x58
00000000001964b0	ldr	x1, [sp, #0x1c8]
00000000001964b4	mov	x2, x20
00000000001964b8	bl	__ZNSt3__121__unwrap_and_dispatchB8ue170006INS_10__overloadINS_11__move_loopINS_17_ClassicAlgPolicyEEENS_14__move_trivialEEEP5ccSetS8_S8_Li0EEENS_4pairIT0_T2_EESA_T1_SB_
00000000001964bc	mov	x21, x1
00000000001964c0	ldr	x8, [sp, #0x1c8]
00000000001964c4	cmp	x8, x1
00000000001964c8	b.eq	0x1964f0
00000000001964cc	sub	x22, x8, #0x58
00000000001964d0	mov	x23, x22
00000000001964d4	ldr	x8, [x23], #-0x58
00000000001964d8	ldr	x8, [x8]
00000000001964dc	mov	x0, x22
00000000001964e0	blr	x8
00000000001964e4	cmp	x22, x21
00000000001964e8	mov	x22, x23
00000000001964ec	b.ne	0x1964d4
00000000001964f0	str	x21, [sp, #0x1c8]
00000000001964f4	cmp	x20, x21
00000000001964f8	b.ne	0x196388
00000000001964fc	ldr	x8, [sp, #0x1c0]
0000000000196500	cmp	x8, x21
0000000000196504	b.eq	0x1965c8
0000000000196508	ldr	x8, [x19]
000000000019650c	ldr	x8, [x8, #0x30]
0000000000196510	mov	x0, x19
0000000000196514	blr	x8
0000000000196518	cmp	w0, #0x2d
000000000019651c	b.ne	0x1965d0
0000000000196520	ldr	x1, [sp, #0x1c0]
0000000000196524	add	x8, sp, #0x168
0000000000196528	add	x0, sp, #0x288
000000000019652c	bl	__ZNK5ccSetplERKS_
0000000000196530	ldr	x8, [x19]
0000000000196534	ldr	x8, [x8, #0x20]
0000000000196538	mov	x0, x19
000000000019653c	blr	x8
0000000000196540	add	x8, sp, #0x110
0000000000196544	add	x1, sp, #0x168
0000000000196548	bl	__Z10ccAlpha_ABRK10ccMoleculeRK5ccSet
000000000019654c	mov	x21, #0x0
0000000000196550	mov	w0, #0x20
0000000000196554	bl	0x889298 ; symbol stub for: __Znwm
0000000000196558	mov	x20, x0
000000000019655c	ldr	x8, [x19]
0000000000196560	ldr	x8, [x8, #0x20]
0000000000196564	mov	x0, x19
0000000000196568	blr	x8
000000000019656c	mov	x1, x0
0000000000196570	mov	w8, #0x2000
0000000000196574	str	w8, [sp, #0xb8]
0000000000196578	add	x2, sp, #0xb8
000000000019657c	add	x3, sp, #0x168
0000000000196580	add	x4, sp, #0x110
0000000000196584	mov	x0, x20
0000000000196588	mov	w5, #0x0
000000000019658c	mov	x6, #0x0
0000000000196590	mov	x7, #0x0
0000000000196594	bl	__ZN10ccSymmetryC1ERK10ccMoleculeRKjPK5ccSetS7_tPK14ccColoringDataSA_
0000000000196598	mov	x21, x20
000000000019659c	mov	x0, x20
00000000001965a0	mov	w1, #0x0
00000000001965a4	bl	__ZNK10ccSymmetry8PerceiveEb
00000000001965a8	ldr	x0, [x19, #0x828]
00000000001965ac	mov	x21, x20
00000000001965b0	bl	__ZN3S2N12CheckTimeoutEPK14csTimeout_Base
00000000001965b4	add	x0, sp, #0x110
00000000001965b8	bl	__ZN5ccSetD1Ev
00000000001965bc	add	x0, sp, #0x168
00000000001965c0	bl	__ZN5ccSetD1Ev
00000000001965c4	b	0x1965d4
00000000001965c8	mov	w19, #0x0
00000000001965cc	b	0x19687c
00000000001965d0	mov	x20, #0x0
00000000001965d4	ldr	x8, [x19]
00000000001965d8	ldr	x8, [x8, #0x30]
00000000001965dc	mov	x0, x19
00000000001965e0	blr	x8
; ... (truncated 293 instructions)
```

### `SNNamedObject::GetIndicatedHydrogenPrefix()`

- **符号原名**：`__ZN13SNNamedObject26GetIndicatedHydrogenPrefixEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：482 行

```asm
00000000001af8b8	sub	sp, sp, #0x1b0
00000000001af8bc	stp	x28, x27, [sp, #0x150]
00000000001af8c0	stp	x26, x25, [sp, #0x160]
00000000001af8c4	stp	x24, x23, [sp, #0x170]
00000000001af8c8	stp	x22, x21, [sp, #0x180]
00000000001af8cc	stp	x20, x19, [sp, #0x190]
00000000001af8d0	stp	x29, x30, [sp, #0x1a0]
00000000001af8d4	add	x29, sp, #0x1a0
00000000001af8d8	mov	x20, x0
00000000001af8dc	mov	x21, x8
00000000001af8e0	adrp	x8, 2037 ; 0x9a4000
00000000001af8e4	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000001af8e8	ldr	x8, [x8]
00000000001af8ec	stur	x8, [x29, #-0x68]
00000000001af8f0	ldrb	w8, [x0, #0xb57]
00000000001af8f4	cbz	w8, 0x1afed4
00000000001af8f8	ldrsb	w8, [x20, #0xbb7]
00000000001af8fc	tbnz	w8, #0x1f, 0x1af90c
00000000001af900	and	x8, x8, #0xff
00000000001af904	cbnz	x8, 0x1afed4
00000000001af908	b	0x1af914
00000000001af90c	ldr	x8, [x20, #0xba8]
00000000001af910	cbnz	x8, 0x1afed4
00000000001af914	ldr	x8, [x20, #0x258]
00000000001af918	add	x28, x20, #0x260
00000000001af91c	cmp	x8, #0x0
00000000001af920	csel	x0, x28, x8, eq
00000000001af924	ldr	x8, [x0]
00000000001af928	ldr	x8, [x8, #0xe0]
00000000001af92c	blr	x8
00000000001af930	cbz	w0, 0x1afed4
00000000001af934	ldr	x8, [x20, #0x258]
00000000001af938	cmp	x8, #0x0
00000000001af93c	csel	x0, x28, x8, eq
00000000001af940	ldr	x8, [x0]
00000000001af944	ldr	x8, [x8, #0x190]
00000000001af948	blr	x8
00000000001af94c	ldr	x8, [x20, #0x258]
00000000001af950	cmp	x8, #0x0
00000000001af954	csel	x0, x28, x8, eq
00000000001af958	ldr	x8, [x0]
00000000001af95c	ldr	x8, [x8, #0x150]
00000000001af960	blr	x8
00000000001af964	ldr	w8, [x0, #0x50]
00000000001af968	cmn	w8, #0x1
00000000001af96c	b.ne	0x1af9b0
00000000001af970	ldr	x8, [x20, #0x258]
00000000001af974	cmp	x8, #0x0
00000000001af978	csel	x0, x28, x8, eq
00000000001af97c	ldr	x8, [x0]
00000000001af980	ldr	x9, [x8, #0x78]
00000000001af984	add	x8, sp, #0xa0
00000000001af988	blr	x9
00000000001af98c	ldrsb	w8, [sp, #0xb7]
00000000001af990	ldr	x9, [sp, #0xa8]
00000000001af994	and	x10, x8, #0xff
00000000001af998	cmp	w8, #0x0
00000000001af99c	csel	x19, x9, x10, lt
00000000001af9a0	tbz	w8, #0x1f, 0x1af9ac
00000000001af9a4	ldr	x0, [sp, #0xa0]
00000000001af9a8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001af9ac	cbz	x19, 0x1afed4
00000000001af9b0	sub	x8, x29, #0xa0
00000000001af9b4	add	x8, x8, #0x8
00000000001af9b8	stp	xzr, xzr, [x29, #-0x98]
00000000001af9bc	stp	x21, x8, [sp]
00000000001af9c0	stur	x8, [x29, #-0xa0]
00000000001af9c4	ldr	x8, [x20, #0x258]
00000000001af9c8	cmp	x8, #0x0
00000000001af9cc	csel	x0, x28, x8, eq
00000000001af9d0	ldr	x8, [x0]
00000000001af9d4	ldr	x8, [x8, #0x150]
00000000001af9d8	blr	x8
00000000001af9dc	mov	x21, x0
00000000001af9e0	ldr	x8, [x20, #0x258]
00000000001af9e4	cmp	x8, #0x0
00000000001af9e8	csel	x0, x28, x8, eq
00000000001af9ec	ldr	x8, [x0]
00000000001af9f0	ldr	x8, [x8, #0x150]
00000000001af9f4	blr	x8
00000000001af9f8	mov	w19, #-0x1
00000000001af9fc	mov	x0, x21
00000000001afa00	mov	w1, #-0x1
00000000001afa04	bl	__ZNK5ccSet7NextMemEi
00000000001afa08	add	x21, x20, #0xba0
00000000001afa0c	add	x8, sp, #0xa0
00000000001afa10	add	x22, x8, #0x10
00000000001afa14	add	x9, sp, #0x40
00000000001afa18	add	x23, x9, #0x10
00000000001afa1c	add	x24, x8, #0x28
00000000001afa20	add	x25, x9, #0x28
00000000001afa24	add	x26, x8, #0x40
00000000001afa28	add	x27, x9, #0x40
00000000001afa2c	stur	w0, [x29, #-0x84]
00000000001afa30	cmn	w0, #0x1
00000000001afa34	b.eq	0x1afb48
00000000001afa38	movi.2d	v0, #0xffffffffffffffff
00000000001afa3c	str	d0, [sp, #0xa0]
00000000001afa40	str	w19, [sp, #0xa8]
00000000001afa44	movi.2d	v0, #0000000000000000
00000000001afa48	stp	q0, q0, [x22]
00000000001afa4c	stp	q0, q0, [x22, #0x20]
00000000001afa50	str	xzr, [x22, #0x40]
00000000001afa54	ldr	x8, [x20, #0x258]
00000000001afa58	cmp	x8, #0x0
00000000001afa5c	csel	x0, x28, x8, eq
00000000001afa60	ldr	x8, [x0, #0x558]
00000000001afa64	ldr	x9, [x0, #0x550]
00000000001afa68	sub	x8, x8, x9
00000000001afa6c	lsr	x8, x8, #3
00000000001afa70	cmp	w8, #0x1
00000000001afa74	b.lt	0x1afac0
00000000001afa78	add	x8, sp, #0x40
00000000001afa7c	sub	x1, x29, #0x84
00000000001afa80	mov	w2, #0x1
00000000001afa84	bl	__ZNK15SNParentHydride19GetParentAtomLocantERKib
00000000001afa88	ldr	x8, [sp, #0x40]
00000000001afa8c	str	x8, [sp, #0xa0]
00000000001afa90	ldr	w8, [sp, #0x48]
00000000001afa94	str	w8, [sp, #0xa8]
00000000001afa98	mov	x0, x22
00000000001afa9c	mov	x1, x23
00000000001afaa0	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000001afaa4	mov	x0, x24
00000000001afaa8	mov	x1, x25
00000000001afaac	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000001afab0	mov	x0, x26
00000000001afab4	mov	x1, x27
00000000001afab8	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000001afabc	b	0x1afb04
00000000001afac0	add	x8, sp, #0x40
00000000001afac4	sub	x1, x29, #0x84
00000000001afac8	mov	x0, x20
00000000001afacc	bl	__ZNK13SNNamedObject13GetAtomLocantERKi
00000000001afad0	ldr	x8, [sp, #0x40]
00000000001afad4	str	x8, [sp, #0xa0]
00000000001afad8	ldr	w8, [sp, #0x48]
00000000001afadc	str	w8, [sp, #0xa8]
00000000001afae0	mov	x0, x22
00000000001afae4	mov	x1, x23
00000000001afae8	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000001afaec	mov	x0, x24
00000000001afaf0	mov	x1, x25
00000000001afaf4	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000001afaf8	mov	x0, x26
00000000001afafc	mov	x1, x27
00000000001afb00	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000001afb04	add	x0, sp, #0x40
00000000001afb08	bl	__ZN8SNLocantD2Ev
00000000001afb0c	sub	x0, x29, #0xa0
00000000001afb10	add	x1, sp, #0xa0
00000000001afb14	add	x2, sp, #0xa0
00000000001afb18	bl	__ZNSt3__16__treeI8SNLocantNS_4lessIS1_EENS_9allocatorIS1_EEE25__emplace_unique_key_argsIS1_JRKS1_EEENS_4pairINS_15__tree_iteratorIS1_PNS_11__tree_nodeIS1_PvEElEEbEERKT_DpOT0_
00000000001afb1c	add	x0, sp, #0xa0
00000000001afb20	bl	__ZN8SNLocantD2Ev
00000000001afb24	ldr	x8, [x20, #0x258]
00000000001afb28	cmp	x8, #0x0
00000000001afb2c	csel	x0, x28, x8, eq
00000000001afb30	ldr	x8, [x0]
00000000001afb34	ldr	x8, [x8, #0x150]
00000000001afb38	blr	x8
00000000001afb3c	ldur	w1, [x29, #-0x84]
00000000001afb40	bl	__ZNK5ccSet7NextMemEi
00000000001afb44	b	0x1afa2c
00000000001afb48	ldur	x22, [x29, #-0xa0]
00000000001afb4c	ldr	x8, [sp, #0x8]
00000000001afb50	cmp	x22, x8
00000000001afb54	b.eq	0x1afd0c
00000000001afb58	adrp	x19, 1901 ; 0x91c000
00000000001afb5c	add	x19, x19, #0x8a ; literal pool for: "<i>"
00000000001afb60	adrp	x23, 1895 ; 0x916000
00000000001afb64	add	x23, x23, #0x415 ; literal pool for: "H"
00000000001afb68	adrp	x24, 1901 ; 0x91c000
00000000001afb6c	add	x24, x24, #0x8e ; literal pool for: "</i>"
00000000001afb70	add	x27, sp, #0x10
00000000001afb74	add	x25, sp, #0xa0
00000000001afb78	ldrsb	w8, [x20, #0xbb7]
00000000001afb7c	tbnz	w8, #0x1f, 0x1afb8c
00000000001afb80	and	x8, x8, #0xff
00000000001afb84	cbnz	x8, 0x1afb94
00000000001afb88	b	0x1afba4
00000000001afb8c	ldr	x8, [x20, #0xba8]
00000000001afb90	cbz	x8, 0x1afba4
00000000001afb94	mov	x0, x21
00000000001afb98	adrp	x1, 1896 ; 0x917000
00000000001afb9c	add	x1, x1, #0x859 ; literal pool for: ","
00000000001afba0	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000001afba4	add	x0, x22, #0x20
00000000001afba8	bl	__ZNK8SNLocant3GetEv
00000000001afbac	mov	x26, x0
00000000001afbb0	add	x0, sp, #0x28
00000000001afbb4	mov	x1, x19
00000000001afbb8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001afbbc	ldrb	w8, [x26, #0x17]
00000000001afbc0	sxtb	w9, w8
00000000001afbc4	ldp	x10, x11, [x26]
00000000001afbc8	cmp	w9, #0x0
00000000001afbcc	csel	x2, x10, x26, lt
00000000001afbd0	csel	x3, x11, x8, lt
00000000001afbd4	add	x0, sp, #0x28
00000000001afbd8	mov	x1, #0x0
00000000001afbdc	bl	0x888d34 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6insertEmPKcm
00000000001afbe0	ldr	q0, [x0]
00000000001afbe4	ldr	x8, [x0, #0x10]
00000000001afbe8	stur	x8, [x29, #-0x70]
00000000001afbec	stur	q0, [x29, #-0x80]
00000000001afbf0	stp	xzr, xzr, [x0, #0x8]
00000000001afbf4	str	xzr, [x0]
00000000001afbf8	sub	x0, x29, #0x80
00000000001afbfc	mov	x1, x23
00000000001afc00	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000001afc04	ldr	q0, [x0]
00000000001afc08	ldr	x8, [x0, #0x10]
00000000001afc0c	str	x8, [sp, #0x50]
00000000001afc10	str	q0, [sp, #0x40]
00000000001afc14	stp	xzr, xzr, [x0, #0x8]
00000000001afc18	str	xzr, [x0]
00000000001afc1c	add	x0, sp, #0x10
00000000001afc20	mov	x1, x24
00000000001afc24	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001afc28	ldrb	w8, [sp, #0x27]
00000000001afc2c	sxtb	w9, w8
00000000001afc30	ldp	x10, x11, [sp, #0x10]
00000000001afc34	cmp	w9, #0x0
00000000001afc38	csel	x1, x10, x27, lt
00000000001afc3c	csel	x2, x11, x8, lt
00000000001afc40	add	x0, sp, #0x40
00000000001afc44	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000001afc48	ldr	q0, [x0]
00000000001afc4c	ldr	x8, [x0, #0x10]
00000000001afc50	str	x8, [sp, #0xb0]
00000000001afc54	str	q0, [sp, #0xa0]
00000000001afc58	stp	xzr, xzr, [x0, #0x8]
00000000001afc5c	str	xzr, [x0]
00000000001afc60	ldrb	w8, [sp, #0xb7]
00000000001afc64	sxtb	w9, w8
00000000001afc68	ldp	x10, x11, [sp, #0xa0]
00000000001afc6c	cmp	w9, #0x0
00000000001afc70	csel	x1, x10, x25, lt
00000000001afc74	csel	x2, x11, x8, lt
00000000001afc78	mov	x0, x21
00000000001afc7c	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000001afc80	ldrsb	w8, [sp, #0xb7]
00000000001afc84	tbz	w8, #0x1f, 0x1afc90
00000000001afc88	ldr	x0, [sp, #0xa0]
00000000001afc8c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001afc90	ldrsb	w8, [sp, #0x27]
00000000001afc94	tbz	w8, #0x1f, 0x1afca0
00000000001afc98	ldr	x0, [sp, #0x10]
00000000001afc9c	bl	0x889280 ; symbol stub for: __ZdlPv
; ... (truncated 232 instructions)
```

### `SNNamedObject::GetMaxPossibleFreeValencesCount() const`

- **符号原名**：`__ZNK13SNNamedObject31GetMaxPossibleFreeValencesCountEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：445 行

```asm
00000000001c620c	sub	sp, sp, #0x160
00000000001c6210	stp	x26, x25, [sp, #0x110]
00000000001c6214	stp	x24, x23, [sp, #0x120]
00000000001c6218	stp	x22, x21, [sp, #0x130]
00000000001c621c	stp	x20, x19, [sp, #0x140]
00000000001c6220	stp	x29, x30, [sp, #0x150]
00000000001c6224	add	x29, sp, #0x150
00000000001c6228	mov	x19, x0
00000000001c622c	stur	wzr, [x29, #-0x44]
00000000001c6230	ldr	x8, [x0]
00000000001c6234	ldr	x8, [x8, #0x20]
00000000001c6238	blr	x8
00000000001c623c	mov	x20, x0
00000000001c6240	ldr	x8, [x19]
00000000001c6244	ldr	x9, [x8, #0x88]
00000000001c6248	sub	x8, x29, #0xa0
00000000001c624c	mov	x0, x19
00000000001c6250	blr	x9
00000000001c6254	ldur	w21, [x29, #-0x50]
00000000001c6258	sub	x0, x29, #0xa0
00000000001c625c	bl	__ZN5ccSetD1Ev
00000000001c6260	ldr	x8, [x19, #0x258]
00000000001c6264	add	x24, x19, #0x260
00000000001c6268	cmp	x8, #0x0
00000000001c626c	csel	x8, x24, x8, eq
00000000001c6270	cmn	w21, #0x1
00000000001c6274	b.eq	0x1c6300
00000000001c6278	add	x0, x8, #0x410
00000000001c627c	mov	w1, #-0x1
00000000001c6280	bl	__ZNK5ccSet7NextMemEi
00000000001c6284	cmn	w0, #0x1
00000000001c6288	b.eq	0x1c643c
00000000001c628c	mov	x21, x0
00000000001c6290	mov	w23, #0x0
00000000001c6294	ldr	x8, [x20]
00000000001c6298	ldr	x8, [x8, #0x198]
00000000001c629c	mov	x0, x20
00000000001c62a0	mov	x1, x21
00000000001c62a4	blr	x8
00000000001c62a8	ldr	w8, [x0, #0x14]
00000000001c62ac	stur	w8, [x29, #-0xa0]
00000000001c62b0	sub	x0, x29, #0xa0
00000000001c62b4	bl	__Z34GetHeteroatomStandardBondingNumberRKi
00000000001c62b8	add	w22, w0, w23
00000000001c62bc	ldr	x8, [x20]
00000000001c62c0	ldr	x8, [x8, #0x198]
00000000001c62c4	mov	x0, x20
00000000001c62c8	mov	x1, x21
00000000001c62cc	blr	x8
00000000001c62d0	ldr	w8, [x0, #0x30]
00000000001c62d4	add	w23, w22, w8
00000000001c62d8	ldr	x8, [x19, #0x258]
00000000001c62dc	cmp	x8, #0x0
00000000001c62e0	csel	x8, x24, x8, eq
00000000001c62e4	add	x0, x8, #0x410
00000000001c62e8	mov	x1, x21
00000000001c62ec	bl	__ZNK5ccSet7NextMemEi
00000000001c62f0	mov	x21, x0
00000000001c62f4	cmn	w0, #0x1
00000000001c62f8	b.ne	0x1c6294
00000000001c62fc	b	0x1c6440
00000000001c6300	ldr	x8, [x8, #0x528]
00000000001c6304	cbz	x8, 0x1c63b8
00000000001c6308	ldr	x25, [x8, #0x238]
00000000001c630c	ldr	x8, [x8, #0x240]
00000000001c6310	cmp	x25, x8
00000000001c6314	b.eq	0x1c643c
00000000001c6318	mov	w23, #0x0
00000000001c631c	add	x21, x25, #0x10
00000000001c6320	mov	x0, x21
00000000001c6324	mov	w1, #-0x1
00000000001c6328	bl	__ZNK5ccSet7NextMemEi
00000000001c632c	cmn	w0, #0x1
00000000001c6330	b.eq	0x1c6394
00000000001c6334	mov	x22, x0
00000000001c6338	ldr	x8, [x20]
00000000001c633c	ldr	x8, [x8, #0x198]
00000000001c6340	mov	x0, x20
00000000001c6344	mov	x1, x22
00000000001c6348	blr	x8
00000000001c634c	ldr	w8, [x0, #0x14]
00000000001c6350	stur	w8, [x29, #-0xa0]
00000000001c6354	sub	x0, x29, #0xa0
00000000001c6358	bl	__Z34GetHeteroatomStandardBondingNumberRKi
00000000001c635c	add	w23, w0, w23
00000000001c6360	ldr	x8, [x20]
00000000001c6364	ldr	x8, [x8, #0x198]
00000000001c6368	mov	x0, x20
00000000001c636c	mov	x1, x22
00000000001c6370	blr	x8
00000000001c6374	ldr	w8, [x0, #0x30]
00000000001c6378	add	w23, w23, w8
00000000001c637c	mov	x0, x21
00000000001c6380	mov	x1, x22
00000000001c6384	bl	__ZNK5ccSet7NextMemEi
00000000001c6388	mov	x22, x0
00000000001c638c	cmn	w0, #0x1
00000000001c6390	b.ne	0x1c6338
00000000001c6394	add	x25, x25, #0x68
00000000001c6398	ldr	x8, [x19, #0x258]
00000000001c639c	cmp	x8, #0x0
00000000001c63a0	csel	x8, x24, x8, eq
00000000001c63a4	ldr	x8, [x8, #0x528]
00000000001c63a8	ldr	x8, [x8, #0x240]
00000000001c63ac	cmp	x25, x8
00000000001c63b0	b.ne	0x1c631c
00000000001c63b4	b	0x1c6440
00000000001c63b8	ldr	x8, [x20]
00000000001c63bc	ldr	x8, [x8, #0x130]
00000000001c63c0	mov	x0, x20
00000000001c63c4	blr	x8
00000000001c63c8	cmp	w0, #0x1
00000000001c63cc	b.lt	0x1c643c
00000000001c63d0	mov	w21, #0x0
00000000001c63d4	mov	w23, #0x0
00000000001c63d8	ldr	x8, [x20]
00000000001c63dc	ldr	x8, [x8, #0x198]
00000000001c63e0	mov	x0, x20
00000000001c63e4	mov	x1, x21
00000000001c63e8	blr	x8
00000000001c63ec	ldr	w8, [x0, #0x14]
00000000001c63f0	stur	w8, [x29, #-0xa0]
00000000001c63f4	sub	x0, x29, #0xa0
00000000001c63f8	bl	__Z34GetHeteroatomStandardBondingNumberRKi
00000000001c63fc	add	w22, w0, w23
00000000001c6400	ldr	x8, [x20]
00000000001c6404	ldr	x8, [x8, #0x198]
00000000001c6408	mov	x0, x20
00000000001c640c	mov	x1, x21
00000000001c6410	blr	x8
00000000001c6414	ldr	w8, [x0, #0x30]
00000000001c6418	add	w23, w22, w8
00000000001c641c	add	w21, w21, #0x1
00000000001c6420	ldr	x8, [x20]
00000000001c6424	ldr	x8, [x8, #0x130]
00000000001c6428	mov	x0, x20
00000000001c642c	blr	x8
00000000001c6430	cmp	w21, w0
00000000001c6434	b.lt	0x1c63d8
00000000001c6438	b	0x1c6440
00000000001c643c	mov	w23, #0x0
00000000001c6440	ldr	x8, [x19]
00000000001c6444	ldr	x9, [x8, #0x90]
00000000001c6448	sub	x8, x29, #0xa0
00000000001c644c	mov	x0, x19
00000000001c6450	blr	x9
00000000001c6454	ldur	w21, [x29, #-0x50]
00000000001c6458	sub	x0, x29, #0xa0
00000000001c645c	bl	__ZN5ccSetD1Ev
00000000001c6460	ldr	x8, [x19, #0x258]
00000000001c6464	cmp	x8, #0x0
00000000001c6468	csel	x8, x24, x8, eq
00000000001c646c	cmn	w21, #0x1
00000000001c6470	b.eq	0x1c64d0
00000000001c6474	add	x0, x8, #0x468
00000000001c6478	mov	w1, #-0x1
00000000001c647c	bl	__ZNK5ccSet7NextMemEi
00000000001c6480	cmn	w0, #0x1
00000000001c6484	b.eq	0x1c66ac
00000000001c6488	mov	x21, x0
00000000001c648c	ldr	x8, [x20]
00000000001c6490	ldr	x8, [x8, #0x1a8]
00000000001c6494	mov	x0, x20
00000000001c6498	mov	x1, x21
00000000001c649c	blr	x8
00000000001c64a0	ldr	w8, [x0, #0x1c]
00000000001c64a4	sub	w23, w23, w8, lsl #1
00000000001c64a8	ldr	x8, [x19, #0x258]
00000000001c64ac	cmp	x8, #0x0
00000000001c64b0	csel	x8, x24, x8, eq
00000000001c64b4	add	x0, x8, #0x468
00000000001c64b8	mov	x1, x21
00000000001c64bc	bl	__ZNK5ccSet7NextMemEi
00000000001c64c0	mov	x21, x0
00000000001c64c4	cmn	w0, #0x1
00000000001c64c8	b.ne	0x1c648c
00000000001c64cc	b	0x1c66ac
00000000001c64d0	ldr	x8, [x8, #0x528]
00000000001c64d4	cbz	x8, 0x1c6584
00000000001c64d8	ldr	x8, [x19]
00000000001c64dc	ldr	x9, [x8, #0x88]
00000000001c64e0	sub	x8, x29, #0xa0
00000000001c64e4	mov	x0, x19
00000000001c64e8	blr	x9
00000000001c64ec	ldur	w21, [x29, #-0x50]
00000000001c64f0	sub	x0, x29, #0xa0
00000000001c64f4	bl	__ZN5ccSetD1Ev
00000000001c64f8	cmn	w21, #0x1
00000000001c64fc	b.eq	0x1c65f4
00000000001c6500	ldr	x8, [x19]
00000000001c6504	ldr	x9, [x8, #0x88]
00000000001c6508	add	x8, sp, #0x58
00000000001c650c	mov	x0, x19
00000000001c6510	blr	x9
00000000001c6514	add	x0, sp, #0x58
00000000001c6518	mov	w1, #-0x1
00000000001c651c	bl	__ZNK5ccSet7NextMemEi
00000000001c6520	str	w0, [sp]
00000000001c6524	sub	x8, x29, #0xa0
00000000001c6528	mov	x1, sp
00000000001c652c	mov	x0, x20
00000000001c6530	bl	__Z10ccAlpha_ABRK10ccMoleculeRKi
00000000001c6534	add	x0, sp, #0x58
00000000001c6538	bl	__ZN5ccSetD1Ev
00000000001c653c	sub	x0, x29, #0xa0
00000000001c6540	mov	w1, #-0x1
00000000001c6544	bl	__ZNK5ccSet7NextMemEi
00000000001c6548	mov	x21, x0
00000000001c654c	cmn	w21, #0x1
00000000001c6550	b.eq	0x1c66a4
00000000001c6554	ldr	x8, [x20]
00000000001c6558	ldr	x8, [x8, #0x1a8]
00000000001c655c	mov	x0, x20
00000000001c6560	mov	x1, x21
00000000001c6564	blr	x8
00000000001c6568	ldr	w22, [x0, #0x1c]
00000000001c656c	sub	x0, x29, #0xa0
00000000001c6570	mov	x1, x21
00000000001c6574	bl	__ZNK5ccSet7NextMemEi
00000000001c6578	mov	x21, x0
00000000001c657c	sub	w23, w23, w22, lsl #1
00000000001c6580	b	0x1c654c
00000000001c6584	ldr	x8, [x19]
00000000001c6588	ldr	x8, [x8, #0x78]
00000000001c658c	mov	x0, x19
00000000001c6590	blr	x8
00000000001c6594	cmp	w0, #0x2
00000000001c6598	b.lt	0x1c66ac
00000000001c659c	ldr	x8, [x20]
00000000001c65a0	ldr	x8, [x8, #0x138]
00000000001c65a4	mov	x0, x20
00000000001c65a8	blr	x8
00000000001c65ac	cmp	w0, #0x1
00000000001c65b0	b.lt	0x1c66ac
00000000001c65b4	mov	w21, #0x0
00000000001c65b8	ldr	x8, [x20]
00000000001c65bc	ldr	x8, [x8, #0x1a8]
00000000001c65c0	mov	x0, x20
00000000001c65c4	mov	x1, x21
00000000001c65c8	blr	x8
00000000001c65cc	ldr	w8, [x0, #0x1c]
00000000001c65d0	sub	w23, w23, w8, lsl #1
00000000001c65d4	add	w21, w21, #0x1
00000000001c65d8	ldr	x8, [x20]
00000000001c65dc	ldr	x8, [x8, #0x138]
00000000001c65e0	mov	x0, x20
00000000001c65e4	blr	x8
00000000001c65e8	cmp	w21, w0
00000000001c65ec	b.lt	0x1c65b8
00000000001c65f0	b	0x1c66ac
; ... (truncated 195 instructions)
```

### `SNNamedObject::BuildSubTree(std::__1::map<SNNamedObject const*, std::__1::vector<SNNamedObject const*, std::__1::allocator<SNNamedObject const*>>, std::__1::less<SNNamedObject const*>, std::__1::allocator<std::__1::pair<SNNamedObject const* const, std::__1::vector<SNNamedObject const*, std::__1::allocator<SNNamedObject const*>>>>>&, std::__1::map<SNNamedObjectSubstituent const*, ccSet, std::__1::less<SNNamedObjectSubstituent const*>, std::__1::allocator<std::__1::pair<SNNamedObjectSubstituent const* const, ccSet>>>&, ccSet*) const`

- **符号原名**：`__ZNK13SNNamedObject12BuildSubTreeERNSt3__13mapIPKS_NS0_6vectorIS3_NS0_9allocatorIS3_EEEENS0_4lessIS3_EENS5_INS0_4pairIKS3_S7_EEEEEERNS1_IPK24SNNamedObjectSubstituent5ccSetNS8_ISI_EENS5_INSA_IKSI_SJ_EEEEEEPSJ_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：412 行

```asm
0000000000195b8c	sub	sp, sp, #0x100
0000000000195b90	stp	x28, x27, [sp, #0xa0]
0000000000195b94	stp	x26, x25, [sp, #0xb0]
0000000000195b98	stp	x24, x23, [sp, #0xc0]
0000000000195b9c	stp	x22, x21, [sp, #0xd0]
0000000000195ba0	stp	x20, x19, [sp, #0xe0]
0000000000195ba4	stp	x29, x30, [sp, #0xf0]
0000000000195ba8	add	x29, sp, #0xf0
0000000000195bac	str	x3, [sp, #0x8]
0000000000195bb0	mov	x20, x2
0000000000195bb4	mov	x22, x1
0000000000195bb8	mov	x21, x0
0000000000195bbc	mov	x8, x1
0000000000195bc0	ldr	x10, [x8, #0x8]!
0000000000195bc4	cbz	x10, 0x195bfc
0000000000195bc8	mov	x9, x8
0000000000195bcc	ldr	x11, [x10, #0x20]
0000000000195bd0	add	x12, x10, #0x8
0000000000195bd4	cmp	x11, x21
0000000000195bd8	csel	x11, x12, x10, lo
0000000000195bdc	csel	x9, x9, x10, lo
0000000000195be0	ldr	x10, [x11]
0000000000195be4	cbnz	x10, 0x195bcc
0000000000195be8	cmp	x9, x8
0000000000195bec	b.eq	0x195bfc
0000000000195bf0	ldr	x8, [x9, #0x20]
0000000000195bf4	cmp	x8, x21
0000000000195bf8	b.ls	0x196160
0000000000195bfc	add	x0, sp, #0x30
0000000000195c00	mov	w1, #-0x1
0000000000195c04	bl	__ZN5ccSetC1Ei
0000000000195c08	ldr	x8, [x21]
0000000000195c0c	ldr	x8, [x8, #0x10]
0000000000195c10	mov	x0, x21
0000000000195c14	blr	x8
0000000000195c18	tbz	w0, #0x0, 0x195c78
0000000000195c1c	mov	w19, #0x0
0000000000195c20	str	w19, [sp, #0x28]
0000000000195c24	ldr	x8, [x21]
0000000000195c28	ldr	x8, [x8, #0x20]
0000000000195c2c	mov	x0, x21
0000000000195c30	blr	x8
0000000000195c34	ldr	x8, [x0]
0000000000195c38	ldr	x8, [x8, #0x130]
0000000000195c3c	blr	x8
0000000000195c40	cmp	w19, w0
0000000000195c44	b.ge	0x195c80
0000000000195c48	ldr	x8, [x21]
0000000000195c4c	ldr	x8, [x8, #0x178]
0000000000195c50	add	x1, sp, #0x28
0000000000195c54	mov	x0, x21
0000000000195c58	blr	x8
0000000000195c5c	mov	x1, x0
0000000000195c60	add	x0, sp, #0x30
0000000000195c64	mov	w2, #0x1
0000000000195c68	bl	__ZN5ccSet6SetMemEib
0000000000195c6c	ldr	w8, [sp, #0x28]
0000000000195c70	add	w19, w8, #0x1
0000000000195c74	b	0x195c20
0000000000195c78	ldr	x8, [x21, #0x258]
0000000000195c7c	b	0x195e10
0000000000195c80	ldr	x8, [x21, #0x258]
0000000000195c84	add	x9, x21, #0x260
0000000000195c88	cmp	x8, #0x0
0000000000195c8c	str	x9, [sp, #0x10]
0000000000195c90	csel	x1, x9, x8, eq
0000000000195c94	ldr	x10, [x1, #0x550]
0000000000195c98	ldr	x9, [x1, #0x558]
0000000000195c9c	cmp	x10, x9
0000000000195ca0	b.eq	0x195e10
0000000000195ca4	add	x23, sp, #0x20
0000000000195ca8	adrp	x28, 2063 ; 0x9a4000
0000000000195cac	ldr	x28, [x28, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000195cb0	str	x10, [sp, #0x18]
0000000000195cb4	ldr	x8, [x10]
0000000000195cb8	ldr	x24, [x8, #0x528]
0000000000195cbc	cbz	x24, 0x195df0
0000000000195cc0	mov	x0, x24
0000000000195cc4	bl	__ZNK17SNFunctionalGroup16FindSubstituentsERK15SNParentHydride
0000000000195cc8	ldr	x8, [x24, #0x258]
0000000000195ccc	ldr	x9, [x24, #0x250]
0000000000195cd0	cmp	x8, x9
0000000000195cd4	b.eq	0x195df0
0000000000195cd8	mov	x27, #0x0
0000000000195cdc	str	x21, [sp, #0x20]
0000000000195ce0	stur	x23, [x29, #-0x60]
0000000000195ce4	add	x1, sp, #0x20
0000000000195ce8	sub	x3, x29, #0x60
0000000000195cec	sub	x4, x29, #0x68
0000000000195cf0	mov	x0, x22
0000000000195cf4	mov	x2, x28
0000000000195cf8	bl	__ZNSt3__16__treeINS_12__value_typeIPK13SNNamedObjectNS_6vectorIS4_NS_9allocatorIS4_EEEEEENS_19__map_value_compareIS4_S9_NS_4lessIS4_EELb1EEENS6_IS9_EEE25__emplace_unique_key_argsIS4_JRKNS_21piecewise_construct_tENS_5tupleIJOS4_EEENSK_IJEEEEEENS_4pairINS_15__tree_iteratorIS9_PNS_11__tree_nodeIS9_PvEElEEbEERKT_DpOT0_
0000000000195cfc	mov	x25, x0
0000000000195d00	ldr	x8, [x24, #0x250]
0000000000195d04	ldr	x19, [x8, x27, lsl #3]
0000000000195d08	ldr	x9, [x0, #0x30]
0000000000195d0c	ldr	x8, [x0, #0x38]!
0000000000195d10	cmp	x9, x8
0000000000195d14	b.hs	0x195d24
0000000000195d18	str	x19, [x9], #0x8
0000000000195d1c	str	x9, [x25, #0x30]
0000000000195d20	b	0x195db8
0000000000195d24	add	x26, x25, #0x28
0000000000195d28	ldr	x10, [x26]
0000000000195d2c	sub	x9, x9, x10
0000000000195d30	asr	x23, x9, #3
0000000000195d34	add	x9, x23, #0x1
0000000000195d38	lsr	x11, x9, #61
0000000000195d3c	cbnz	x11, 0x19618c
0000000000195d40	sub	x8, x8, x10
0000000000195d44	asr	x10, x8, #2
0000000000195d48	cmp	x10, x9
0000000000195d4c	csel	x9, x10, x9, hi
0000000000195d50	mov	x10, #0x7ffffffffffffff8
0000000000195d54	cmp	x8, x10
0000000000195d58	mov	x8, #0x1fffffffffffffff
0000000000195d5c	csel	x1, x9, x8, lo
0000000000195d60	cbz	x1, 0x195d6c
0000000000195d64	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIPK13SNNamedObjectEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS8_m
0000000000195d68	b	0x195d70
0000000000195d6c	mov	x0, #0x0
0000000000195d70	add	x9, x0, x23, lsl #3
0000000000195d74	mov	x10, x9
0000000000195d78	str	x19, [x10], #0x8
0000000000195d7c	ldp	x11, x8, [x25, #0x28]
0000000000195d80	add	x23, sp, #0x20
0000000000195d84	cmp	x8, x11
0000000000195d88	b.eq	0x195da0
0000000000195d8c	ldr	x12, [x8, #-0x8]!
0000000000195d90	str	x12, [x9, #-0x8]!
0000000000195d94	cmp	x8, x11
0000000000195d98	b.ne	0x195d8c
0000000000195d9c	ldr	x8, [x26]
0000000000195da0	add	x11, x0, x1, lsl #3
0000000000195da4	stp	x9, x10, [x25, #0x28]
0000000000195da8	str	x11, [x25, #0x38]
0000000000195dac	cbz	x8, 0x195db8
0000000000195db0	mov	x0, x8
0000000000195db4	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000195db8	ldr	x8, [x24, #0x250]
0000000000195dbc	ldr	x0, [x8, x27, lsl #3]
0000000000195dc0	ldr	x8, [x0]
0000000000195dc4	ldr	x8, [x8, #0x280]
0000000000195dc8	add	x3, sp, #0x30
0000000000195dcc	mov	x1, x22
0000000000195dd0	mov	x2, x20
0000000000195dd4	blr	x8
0000000000195dd8	add	x27, x27, #0x1
0000000000195ddc	ldr	x8, [x24, #0x258]
0000000000195de0	ldr	x9, [x24, #0x250]
0000000000195de4	sub	x8, x8, x9
0000000000195de8	cmp	x27, x8, asr #3
0000000000195dec	b.lo	0x195cdc
0000000000195df0	ldp	x9, x10, [sp, #0x10]
0000000000195df4	add	x10, x10, #0x8
0000000000195df8	ldr	x8, [x21, #0x258]
0000000000195dfc	cmp	x8, #0x0
0000000000195e00	csel	x1, x9, x8, eq
0000000000195e04	ldr	x9, [x1, #0x558]
0000000000195e08	cmp	x10, x9
0000000000195e0c	b.ne	0x195cb0
0000000000195e10	add	x9, x21, #0x260
0000000000195e14	cmp	x8, #0x0
0000000000195e18	str	x9, [sp]
0000000000195e1c	csel	x23, x9, x8, eq
0000000000195e20	ldrb	w8, [x23, #0x531]
0000000000195e24	cbnz	w8, 0x195e30
0000000000195e28	mov	x0, x23
0000000000195e2c	bl	__ZNK15SNParentHydride16FindSubstituentsEv
0000000000195e30	ldr	x26, [x23, #0x538]
0000000000195e34	add	x8, x23, #0x540
0000000000195e38	stp	x8, x20, [sp, #0x10]
0000000000195e3c	cmp	x26, x8
0000000000195e40	b.eq	0x195fb4
0000000000195e44	add	x28, sp, #0x20
0000000000195e48	adrp	x23, 2063 ; 0x9a4000
0000000000195e4c	ldr	x23, [x23, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000195e50	ldp	x9, x8, [x26, #0x28]
0000000000195e54	cmp	x8, x9
0000000000195e58	b.eq	0x195f78
0000000000195e5c	mov	x19, #0x0
0000000000195e60	str	x21, [sp, #0x20]
0000000000195e64	stur	x28, [x29, #-0x60]
0000000000195e68	add	x1, sp, #0x20
0000000000195e6c	sub	x3, x29, #0x60
0000000000195e70	add	x4, sp, #0x28
0000000000195e74	mov	x0, x22
0000000000195e78	mov	x2, x23
0000000000195e7c	bl	__ZNSt3__16__treeINS_12__value_typeIPK13SNNamedObjectNS_6vectorIS4_NS_9allocatorIS4_EEEEEENS_19__map_value_compareIS4_S9_NS_4lessIS4_EELb1EEENS6_IS9_EEE25__emplace_unique_key_argsIS4_JRKNS_21piecewise_construct_tENS_5tupleIJOS4_EEENSK_IJEEEEEENS_4pairINS_15__tree_iteratorIS9_PNS_11__tree_nodeIS9_PvEElEEbEERKT_DpOT0_
0000000000195e80	mov	x24, x0
0000000000195e84	ldr	x8, [x26, #0x28]
0000000000195e88	ldr	x27, [x8, x19, lsl #3]
0000000000195e8c	ldr	x9, [x0, #0x30]
0000000000195e90	ldr	x8, [x0, #0x38]!
0000000000195e94	cmp	x9, x8
0000000000195e98	b.hs	0x195ea8
0000000000195e9c	str	x27, [x9], #0x8
0000000000195ea0	str	x9, [x24, #0x30]
0000000000195ea4	b	0x195f44
0000000000195ea8	add	x25, x24, #0x28
0000000000195eac	ldr	x10, [x25]
0000000000195eb0	sub	x9, x9, x10
0000000000195eb4	asr	x20, x9, #3
0000000000195eb8	add	x9, x20, #0x1
0000000000195ebc	lsr	x11, x9, #61
0000000000195ec0	cbnz	x11, 0x196180
0000000000195ec4	sub	x8, x8, x10
0000000000195ec8	asr	x10, x8, #2
0000000000195ecc	cmp	x10, x9
0000000000195ed0	csel	x9, x10, x9, hi
0000000000195ed4	mov	x10, #0x7ffffffffffffff8
0000000000195ed8	cmp	x8, x10
0000000000195edc	mov	x8, #0x1fffffffffffffff
0000000000195ee0	csel	x1, x9, x8, lo
0000000000195ee4	cbz	x1, 0x195ef0
0000000000195ee8	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIPK13SNNamedObjectEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS8_m
0000000000195eec	b	0x195ef4
0000000000195ef0	mov	x0, #0x0
0000000000195ef4	add	x9, x0, x20, lsl #3
0000000000195ef8	mov	x10, x9
0000000000195efc	str	x27, [x10], #0x8
0000000000195f00	ldp	x11, x8, [x24, #0x28]
0000000000195f04	cmp	x8, x11
0000000000195f08	b.eq	0x195f28
0000000000195f0c	ldr	x20, [sp, #0x18]
0000000000195f10	ldr	x12, [x8, #-0x8]!
0000000000195f14	str	x12, [x9, #-0x8]!
0000000000195f18	cmp	x8, x11
0000000000195f1c	b.ne	0x195f10
0000000000195f20	ldr	x8, [x25]
0000000000195f24	b	0x195f2c
0000000000195f28	ldr	x20, [sp, #0x18]
0000000000195f2c	add	x11, x0, x1, lsl #3
0000000000195f30	stp	x9, x10, [x24, #0x28]
0000000000195f34	str	x11, [x24, #0x38]
0000000000195f38	cbz	x8, 0x195f44
0000000000195f3c	mov	x0, x8
0000000000195f40	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000195f44	ldr	x8, [x26, #0x28]
0000000000195f48	ldr	x0, [x8, x19, lsl #3]
0000000000195f4c	ldr	x8, [x0]
0000000000195f50	ldr	x8, [x8, #0x280]
0000000000195f54	add	x3, sp, #0x30
0000000000195f58	mov	x1, x22
0000000000195f5c	mov	x2, x20
0000000000195f60	blr	x8
0000000000195f64	add	x19, x19, #0x1
0000000000195f68	ldp	x9, x8, [x26, #0x28]
0000000000195f6c	sub	x8, x8, x9
0000000000195f70	cmp	x19, x8, asr #3
; ... (truncated 162 instructions)
```

### `SNNamedObject::SNNamedObject(ccMolecule const&, ccMolecule const*, std::__1::map<int, ccCIPBondType, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, ccCIPBondType>>> const*)`

- **符号原名**：`__ZN13SNNamedObjectC2ERK10ccMoleculePS1_PKNSt3__13mapIi13ccCIPBondTypeNS4_4lessIiEENS4_9allocatorINS4_4pairIKiS6_EEEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：399 行

```asm
000000000018fd6c	sub	sp, sp, #0x140
000000000018fd70	stp	x28, x27, [sp, #0xe0]
000000000018fd74	stp	x26, x25, [sp, #0xf0]
000000000018fd78	stp	x24, x23, [sp, #0x100]
000000000018fd7c	stp	x22, x21, [sp, #0x110]
000000000018fd80	stp	x20, x19, [sp, #0x120]
000000000018fd84	stp	x29, x30, [sp, #0x130]
000000000018fd88	add	x29, sp, #0x130
000000000018fd8c	mov	x22, x3
000000000018fd90	mov	x23, x2
000000000018fd94	mov	x21, x1
000000000018fd98	mov	x20, x0
000000000018fd9c	mov	x19, x0
000000000018fda0	str	xzr, [x19, #0x10]!
000000000018fda4	mov	x24, x0
000000000018fda8	str	x19, [x24, #0x8]!
000000000018fdac	adrp	x8, 2099 ; 0x9c2000
000000000018fdb0	add	x8, x8, #0x4d8
000000000018fdb4	str	x8, [x0]
000000000018fdb8	str	xzr, [x0, #0x18]
000000000018fdbc	mov	x25, x0
000000000018fdc0	str	xzr, [x25, #0x28]!
000000000018fdc4	mov	x26, x0
000000000018fdc8	str	x25, [x26, #0x20]!
000000000018fdcc	str	xzr, [x0, #0x30]
000000000018fdd0	strb	wzr, [x0, #0x38]
000000000018fdd4	str	wzr, [x0, #0x3c]
000000000018fdd8	strb	wzr, [x0, #0x40]
000000000018fddc	add	x27, x0, #0x128
000000000018fde0	movi.2d	v0, #0000000000000000
000000000018fde4	stur	q0, [x0, #0x54]
000000000018fde8	stur	q0, [x0, #0x64]
000000000018fdec	stur	q0, [x0, #0x74]
000000000018fdf0	stur	q0, [x0, #0x84]
000000000018fdf4	stur	q0, [x0, #0x94]
000000000018fdf8	stur	q0, [x0, #0xa4]
000000000018fdfc	stur	q0, [x0, #0xb4]
000000000018fe00	stur	q0, [x0, #0xc4]
000000000018fe04	stur	q0, [x0, #0xd4]
000000000018fe08	stur	q0, [x0, #0xe4]
000000000018fe0c	stur	q0, [x0, #0xf4]
000000000018fe10	mov	x8, x0
000000000018fe14	str	q0, [x8, #0x44]!
000000000018fe18	str	q0, [x8, #0xc0]
000000000018fe1c	stur	q0, [x8, #0xcf]
000000000018fe20	mov	x0, x27
000000000018fe24	mov	w1, #-0x1
000000000018fe28	stp	x24, x19, [x29, #-0x88]
000000000018fe2c	stur	x25, [x29, #-0x90]
000000000018fe30	str	x26, [sp, #0x98]
000000000018fe34	bl	__ZN5ccSetC1Ei
000000000018fe38	add	x28, x20, #0x180
000000000018fe3c	mov	x0, x28
000000000018fe40	mov	w1, #-0x1
000000000018fe44	str	x27, [sp, #0x90]
000000000018fe48	bl	__ZN5ccSetC1Ei
000000000018fe4c	strb	wzr, [x20, #0x1d8]
000000000018fe50	add	x0, x20, #0x1e0
000000000018fe54	stp	x0, x28, [sp, #0x80]
000000000018fe58	bl	__ZN10ccSetArrayC1Ev
000000000018fe5c	add	x0, x20, #0x218
000000000018fe60	str	x0, [sp, #0x78]
000000000018fe64	bl	__ZN10ccSetArrayC1Ev
000000000018fe68	strb	wzr, [x20, #0x250]
000000000018fe6c	str	xzr, [x20, #0x258]
000000000018fe70	add	x0, x20, #0x260
000000000018fe74	str	x0, [sp, #0x70]
000000000018fe78	mov	x1, #0x0
000000000018fe7c	bl	__ZN15SNParentHydrideC1EPK13SNNamedObject
000000000018fe80	add	x0, x20, #0x7e0
000000000018fe84	stur	x0, [x29, #-0x78]
000000000018fe88	mov	x1, x21
000000000018fe8c	bl	__ZN10ccMoleculeC1ERKS_
000000000018fe90	add	x8, x20, #0x8f8
000000000018fe94	stur	x8, [x29, #-0x68]
000000000018fe98	str	xzr, [x20, #0x8f8]
000000000018fe9c	add	x0, x20, #0x900
000000000018fea0	str	x0, [sp, #0x68]
000000000018fea4	mov	w1, #-0x1
000000000018fea8	bl	__ZN5ccSetC1Ei
000000000018feac	str	xzr, [x20, #0x958]
000000000018feb0	add	x0, x20, #0x960
000000000018feb4	str	x0, [sp, #0x60]
000000000018feb8	mov	w1, #-0x1
000000000018febc	bl	__ZN5ccSetC1Ei
000000000018fec0	add	x0, x20, #0x9b8
000000000018fec4	str	x0, [sp, #0x58]
000000000018fec8	mov	w1, #-0x1
000000000018fecc	bl	__ZN5ccSetC1Ei
000000000018fed0	str	xzr, [x20, #0xa10]
000000000018fed4	strb	wzr, [x20, #0xa18]
000000000018fed8	str	xzr, [x20, #0xa20]
000000000018fedc	str	xzr, [x20, #0xa30]
000000000018fee0	add	x0, x20, #0xa38
000000000018fee4	str	xzr, [x20, #0xa28]
000000000018fee8	str	x0, [sp, #0x50]
000000000018feec	mov	w1, #-0x1
000000000018fef0	bl	__ZN5ccSetC1Ei
000000000018fef4	add	x0, x20, #0xa90
000000000018fef8	str	x0, [sp, #0x48]
000000000018fefc	mov	w1, #-0x1
000000000018ff00	bl	__ZN5ccSetC1Ei
000000000018ff04	add	x8, x20, #0xaf0
000000000018ff08	str	xzr, [x20, #0xaf8]
000000000018ff0c	str	xzr, [x20, #0xaf0]
000000000018ff10	str	x8, [sp, #0x40]
000000000018ff14	str	x8, [x20, #0xae8]
000000000018ff18	add	x8, x20, #0xb08
000000000018ff1c	str	xzr, [x20, #0xb10]
000000000018ff20	str	xzr, [x20, #0xb08]
000000000018ff24	str	x8, [sp, #0x38]
000000000018ff28	str	x8, [x20, #0xb00]
000000000018ff2c	add	x8, x20, #0xb18
000000000018ff30	stur	x8, [x29, #-0x70]
000000000018ff34	add	x8, x20, #0xb20
000000000018ff38	str	xzr, [x20, #0xb28]
000000000018ff3c	str	xzr, [x20, #0xb20]
000000000018ff40	str	x8, [sp, #0x30]
000000000018ff44	str	x8, [x20, #0xb18]
000000000018ff48	add	x8, x20, #0xb38
000000000018ff4c	str	xzr, [x20, #0xb40]
000000000018ff50	str	xzr, [x20, #0xb38]
000000000018ff54	str	x8, [sp, #0x28]
000000000018ff58	str	x8, [x20, #0xb30]
000000000018ff5c	str	x23, [x20, #0xb48]
000000000018ff60	add	x8, x20, #0xb50
000000000018ff64	str	wzr, [x20, #0xb50]
000000000018ff68	stur	wzr, [x8, #0x3]
000000000018ff6c	mov	w8, #0x1
000000000018ff70	strb	w8, [x20, #0xb57]
000000000018ff74	add	x28, x20, #0xb58
000000000018ff78	add	x0, x20, #0xbe8
000000000018ff7c	movi.2d	v0, #0000000000000000
000000000018ff80	stp	q0, q0, [x28, #0x70]
000000000018ff84	stp	q0, q0, [x28, #0x50]
000000000018ff88	stp	q0, q0, [x28, #0x30]
000000000018ff8c	stp	q0, q0, [x28, #0x10]
000000000018ff90	str	q0, [x28]
000000000018ff94	str	x0, [sp, #0x20]
000000000018ff98	mov	w1, #-0x1
000000000018ff9c	bl	__ZN5ccSetC1Ei
000000000018ffa0	add	x25, x20, #0xc50
000000000018ffa4	movi.2d	v0, #0000000000000000
000000000018ffa8	str	q0, [x20, #0xc40]
000000000018ffac	str	x25, [x20, #0xc50]
000000000018ffb0	str	x25, [x20, #0xc58]
000000000018ffb4	str	xzr, [x20, #0xc60]
000000000018ffb8	add	x8, x20, #0xc70
000000000018ffbc	str	q0, [x20, #0xc70]
000000000018ffc0	add	x26, x20, #0xc80
000000000018ffc4	stp	x26, x8, [sp, #0x10]
000000000018ffc8	str	q0, [x26, #0x8]!
000000000018ffcc	str	x8, [x20, #0xc68]
000000000018ffd0	str	x26, [x20, #0xc80]
000000000018ffd4	add	x24, x20, #0xca0
000000000018ffd8	str	q0, [x20, #0xca0]
000000000018ffdc	str	x24, [x20, #0xc98]
000000000018ffe0	mov	w8, #0x100
000000000018ffe4	strh	w8, [x20, #0xcb0]
000000000018ffe8	strb	wzr, [x20, #0xcb2]
000000000018ffec	add	x27, x20, #0xcb8
000000000018fff0	str	xzr, [x20, #0xcc8]
000000000018fff4	str	q0, [x27]
000000000018fff8	ldr	x0, [x21, #0x48]
000000000018fffc	cbz	x0, 0x190044
0000000000190000	bl	__ZN3S2N12CheckTimeoutEPK14csTimeout_Base
0000000000190004	mov	w0, #0x18
0000000000190008	bl	0x889298 ; symbol stub for: __Znwm
000000000019000c	mov	x23, x0
0000000000190010	ldr	x2, [x21, #0x48]
0000000000190014	stp	xzr, xzr, [x0]
0000000000190018	strb	wzr, [x0, #0x10]
000000000019001c	ldur	x1, [x29, #-0x78]
0000000000190020	mov	w3, #0x0
0000000000190024	bl	__ZN20ccMoleculeOrReaction14InstallTimeout7InstallERKS_P14csTimeout_Baseb
0000000000190028	ldur	x8, [x29, #-0x68]
000000000019002c	ldr	x1, [x8]
0000000000190030	str	x23, [x8]
0000000000190034	cbz	x1, 0x190088
0000000000190038	ldur	x0, [x29, #-0x68]
000000000019003c	bl	__ZNKSt3__114default_deleteIN20ccMoleculeOrReaction14InstallTimeoutEEclB8ue170006EPS2_
0000000000190040	b	0x190088
0000000000190044	cbz	x23, 0x190088
0000000000190048	ldr	x0, [x23, #0x48]
000000000019004c	cbz	x0, 0x190088
0000000000190050	bl	__ZN3S2N12CheckTimeoutEPK14csTimeout_Base
0000000000190054	mov	w0, #0x18
0000000000190058	bl	0x889298 ; symbol stub for: __Znwm
000000000019005c	mov	x19, x0
0000000000190060	ldr	x2, [x23, #0x48]
0000000000190064	stp	xzr, xzr, [x0]
0000000000190068	strb	wzr, [x0, #0x10]
000000000019006c	ldur	x1, [x29, #-0x78]
0000000000190070	mov	w3, #0x0
0000000000190074	bl	__ZN20ccMoleculeOrReaction14InstallTimeout7InstallERKS_P14csTimeout_Baseb
0000000000190078	ldur	x8, [x29, #-0x68]
000000000019007c	ldr	x1, [x8]
0000000000190080	str	x19, [x8]
0000000000190084	cbnz	x1, 0x190038
0000000000190088	cbz	x22, 0x1900b0
000000000019008c	ldur	x8, [x29, #-0x70]
0000000000190090	cmp	x8, x22
0000000000190094	b.eq	0x1900b0
0000000000190098	ldr	x8, [x22, #0x10]
000000000019009c	cbz	x8, 0x1900b0
00000000001900a0	ldr	x1, [x22], #0x8
00000000001900a4	ldur	x0, [x29, #-0x70]
00000000001900a8	mov	x2, x22
00000000001900ac	bl	__ZNSt3__16__treeINS_12__value_typeIi13ccCIPBondTypeEENS_19__map_value_compareIiS3_NS_4lessIiEELb1EEENS_9allocatorIS3_EEE14__assign_multiINS_21__tree_const_iteratorIS3_PNS_11__tree_nodeIS3_PvEElEEEEvT_SI_
00000000001900b0	ldr	x8, [x21]
00000000001900b4	ldr	x8, [x8, #0x130]
00000000001900b8	mov	x0, x21
00000000001900bc	blr	x8
00000000001900c0	sxtw	x1, w0
00000000001900c4	adrp	x2, 2149 ; 0x9f5000
00000000001900c8	add	x2, x2, #0xd08
00000000001900cc	mov	x0, x27
00000000001900d0	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE6resizeEmRKS6_
00000000001900d4	mov	x0, x20
00000000001900d8	ldp	x29, x30, [sp, #0x130]
00000000001900dc	ldp	x20, x19, [sp, #0x120]
00000000001900e0	ldp	x22, x21, [sp, #0x110]
00000000001900e4	ldp	x24, x23, [sp, #0x100]
00000000001900e8	ldp	x26, x25, [sp, #0xf0]
00000000001900ec	ldp	x28, x27, [sp, #0xe0]
00000000001900f0	add	sp, sp, #0x140
00000000001900f4	ret
00000000001900f8	str	x0, [sp, #0x8]
00000000001900fc	mov	x0, x19
0000000000190100	b	0x19010c
0000000000190104	str	x0, [sp, #0x8]
0000000000190108	mov	x0, x23
000000000019010c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000190110	b	0x190178
0000000000190114	str	x0, [sp, #0x8]
0000000000190118	b	0x1901c4
000000000019011c	str	x0, [sp, #0x8]
0000000000190120	b	0x190278
0000000000190124	str	x0, [sp, #0x8]
0000000000190128	b	0x190280
000000000019012c	str	x0, [sp, #0x8]
0000000000190130	b	0x19029c
0000000000190134	str	x0, [sp, #0x8]
0000000000190138	b	0x1902a4
000000000019013c	str	x0, [sp, #0x8]
0000000000190140	b	0x1902ac
0000000000190144	str	x0, [sp, #0x8]
0000000000190148	b	0x1902cc
000000000019014c	str	x0, [sp, #0x8]
0000000000190150	b	0x1902d4
; ... (truncated 149 instructions)
```

### `SNNamedObject::SNNamedObject(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN13SNNamedObjectC2ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：352 行

```asm
000000000018f7e8	stp	x28, x27, [sp, #-0x60]!
000000000018f7ec	stp	x26, x25, [sp, #0x10]
000000000018f7f0	stp	x24, x23, [sp, #0x20]
000000000018f7f4	stp	x22, x21, [sp, #0x30]
000000000018f7f8	stp	x20, x19, [sp, #0x40]
000000000018f7fc	stp	x29, x30, [sp, #0x50]
000000000018f800	add	x29, sp, #0x50
000000000018f804	sub	sp, sp, #0x1e0
000000000018f808	mov	x19, x1
000000000018f80c	mov	x20, x0
000000000018f810	adrp	x8, 2099 ; 0x9c2000
000000000018f814	add	x8, x8, #0x4d8
000000000018f818	mov	x21, x0
000000000018f81c	str	xzr, [x21, #0x10]!
000000000018f820	str	x8, [x0]
000000000018f824	mov	x22, x0
000000000018f828	str	x21, [x22, #0x8]!
000000000018f82c	str	xzr, [x0, #0x18]
000000000018f830	mov	x23, x0
000000000018f834	str	xzr, [x23, #0x28]!
000000000018f838	mov	x25, x0
000000000018f83c	str	x23, [x25, #0x20]!
000000000018f840	str	xzr, [x0, #0x30]
000000000018f844	strb	wzr, [x0, #0x38]
000000000018f848	str	wzr, [x0, #0x3c]
000000000018f84c	strb	wzr, [x0, #0x40]
000000000018f850	str	wzr, [x0, #0x44]
000000000018f854	add	x26, x0, #0x48
000000000018f858	ldrsb	w8, [x1, #0x17]
000000000018f85c	stp	x22, x21, [sp, #0xa8]
000000000018f860	stp	x25, x23, [sp, #0x98]
000000000018f864	tbnz	w8, #0x1f, 0x18f87c
000000000018f868	ldr	q0, [x19]
000000000018f86c	ldr	x8, [x19, #0x10]
000000000018f870	str	x8, [x26, #0x10]
000000000018f874	str	q0, [x26]
000000000018f878	b	0x18f888
000000000018f87c	ldp	x1, x2, [x19]
000000000018f880	mov	x0, x26
000000000018f884	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
000000000018f888	add	x27, x20, #0x60
000000000018f88c	ldrsb	w8, [x19, #0x17]
000000000018f890	str	x26, [sp, #0x78]
000000000018f894	tbnz	w8, #0x1f, 0x18f8ac
000000000018f898	ldr	q0, [x19]
000000000018f89c	ldr	x8, [x19, #0x10]
000000000018f8a0	str	x8, [x27, #0x10]
000000000018f8a4	str	q0, [x27]
000000000018f8a8	b	0x18f8b8
000000000018f8ac	ldp	x1, x2, [x19]
000000000018f8b0	mov	x0, x27
000000000018f8b4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
000000000018f8b8	movi.2d	v0, #0000000000000000
000000000018f8bc	mov	x24, x20
000000000018f8c0	str	q0, [x24, #0x78]!
000000000018f8c4	str	xzr, [x24, #0xa0]
000000000018f8c8	stp	q0, q0, [x24, #0x80]
000000000018f8cc	stp	q0, q0, [x24, #0x60]
000000000018f8d0	stp	q0, q0, [x24, #0x40]
000000000018f8d4	stp	q0, q0, [x24, #0x20]
000000000018f8d8	mov	w8, #0x1
000000000018f8dc	strh	w8, [x24, #0xa8]
000000000018f8e0	strb	w8, [x24, #0xaa]
000000000018f8e4	add	x28, x24, #0xb0
000000000018f8e8	str	q0, [x24, #0x10]
000000000018f8ec	mov	x0, x28
000000000018f8f0	mov	w1, #-0x1
000000000018f8f4	str	x27, [sp, #0x68]
000000000018f8f8	bl	__ZN5ccSetC1Ei
000000000018f8fc	add	x0, x20, #0x180
000000000018f900	stp	x0, x28, [sp, #0x88]
000000000018f904	mov	w1, #-0x1
000000000018f908	bl	__ZN5ccSetC1Ei
000000000018f90c	strb	wzr, [x20, #0x1d8]
000000000018f910	add	x0, x20, #0x1e0
000000000018f914	str	x0, [sp, #0x80]
000000000018f918	bl	__ZN10ccSetArrayC1Ev
000000000018f91c	add	x0, x20, #0x218
000000000018f920	str	x0, [sp, #0x70]
000000000018f924	bl	__ZN10ccSetArrayC1Ev
000000000018f928	strb	wzr, [x20, #0x250]
000000000018f92c	str	xzr, [x20, #0x258]
000000000018f930	add	x0, x20, #0x260
000000000018f934	str	x0, [sp, #0x60]
000000000018f938	mov	x1, #0x0
000000000018f93c	bl	__ZN15SNParentHydrideC1EPK13SNNamedObject
000000000018f940	add	x0, x20, #0x7e0
000000000018f944	str	x0, [sp, #0x58]
000000000018f948	bl	__ZN10ccMoleculeC1Ev
000000000018f94c	str	xzr, [x20, #0x8f8]
000000000018f950	add	x0, x20, #0x900
000000000018f954	str	x0, [sp, #0x50]
000000000018f958	mov	w1, #-0x1
000000000018f95c	bl	__ZN5ccSetC1Ei
000000000018f960	mov	w0, #0x20
000000000018f964	bl	0x889298 ; symbol stub for: __Znwm
000000000018f968	mov	x19, x0
000000000018f96c	add	x0, sp, #0xc0
000000000018f970	bl	__ZN10ccMoleculeC1Ev
000000000018f974	str	wzr, [sp, #0xbc]
000000000018f978	add	x1, sp, #0xc0
000000000018f97c	add	x2, sp, #0xbc
000000000018f980	mov	x0, x19
000000000018f984	mov	x3, #0x0
000000000018f988	mov	x4, #0x0
000000000018f98c	mov	w5, #0x0
000000000018f990	mov	x6, #0x0
000000000018f994	mov	x7, #0x0
000000000018f998	bl	__ZN10ccSymmetryC1ERK10ccMoleculeRKjPK5ccSetS7_tPK14ccColoringDataSA_
000000000018f99c	add	x0, sp, #0xc0
000000000018f9a0	bl	__ZN10ccMoleculeD1Ev
000000000018f9a4	str	x19, [x20, #0x958]
000000000018f9a8	add	x0, x20, #0x960
000000000018f9ac	mov	w1, #-0x1
000000000018f9b0	bl	__ZN5ccSetC1Ei
000000000018f9b4	str	x0, [sp, #0x48]
000000000018f9b8	add	x23, x20, #0x9b8
000000000018f9bc	mov	x0, x23
000000000018f9c0	mov	w1, #-0x1
000000000018f9c4	bl	__ZN5ccSetC1Ei
000000000018f9c8	str	xzr, [x20, #0xa10]
000000000018f9cc	strb	wzr, [x20, #0xa18]
000000000018f9d0	str	xzr, [x20, #0xa20]
000000000018f9d4	str	xzr, [x20, #0xa30]
000000000018f9d8	add	x0, x20, #0xa38
000000000018f9dc	str	xzr, [x20, #0xa28]
000000000018f9e0	mov	w1, #-0x1
000000000018f9e4	str	x23, [sp, #0x40]
000000000018f9e8	bl	__ZN5ccSetC1Ei
000000000018f9ec	str	x0, [sp, #0x38]
000000000018f9f0	add	x0, x20, #0xa90
000000000018f9f4	str	x0, [sp, #0x30]
000000000018f9f8	mov	w1, #-0x1
000000000018f9fc	bl	__ZN5ccSetC1Ei
000000000018fa00	add	x8, x20, #0xae8
000000000018fa04	str	x8, [sp, #0x28]
000000000018fa08	str	xzr, [x20, #0xaf8]
000000000018fa0c	add	x26, x20, #0xaf0
000000000018fa10	str	xzr, [x20, #0xaf0]
000000000018fa14	str	x26, [x20, #0xae8]
000000000018fa18	add	x19, x20, #0xb00
000000000018fa1c	add	x27, x20, #0xb08
000000000018fa20	str	xzr, [x20, #0xb10]
000000000018fa24	str	xzr, [x20, #0xb08]
000000000018fa28	str	x27, [x20, #0xb00]
000000000018fa2c	add	x21, x20, #0xb18
000000000018fa30	add	x28, x20, #0xb20
000000000018fa34	str	xzr, [x20, #0xb28]
000000000018fa38	str	xzr, [x20, #0xb20]
000000000018fa3c	str	x28, [x20, #0xb18]
000000000018fa40	add	x23, x20, #0xb30
000000000018fa44	add	x25, x20, #0xb38
000000000018fa48	str	xzr, [x20, #0xb38]
000000000018fa4c	str	xzr, [x20, #0xb48]
000000000018fa50	str	xzr, [x20, #0xb40]
000000000018fa54	str	x25, [x20, #0xb30]
000000000018fa58	strh	wzr, [x20, #0xb50]
000000000018fa5c	mov	w8, #0x1
000000000018fa60	strb	w8, [x20, #0xb52]
000000000018fa64	add	x9, x20, #0xb53
000000000018fa68	str	wzr, [x9]
000000000018fa6c	strb	w8, [x20, #0xb57]
000000000018fa70	add	x22, x20, #0xb58
000000000018fa74	add	x0, x20, #0xbe8
000000000018fa78	movi.2d	v0, #0000000000000000
000000000018fa7c	stp	q0, q0, [x22, #0x70]
000000000018fa80	stp	q0, q0, [x22, #0x50]
000000000018fa84	stp	q0, q0, [x22, #0x30]
000000000018fa88	stp	q0, q0, [x22, #0x10]
000000000018fa8c	str	q0, [x22]
000000000018fa90	mov	w1, #-0x1
000000000018fa94	bl	__ZN5ccSetC1Ei
000000000018fa98	add	x8, x20, #0xc50
000000000018fa9c	movi.2d	v0, #0000000000000000
000000000018faa0	str	q0, [x20, #0xc40]
000000000018faa4	str	x8, [x20, #0xc50]
000000000018faa8	str	x8, [x20, #0xc58]
000000000018faac	str	xzr, [x20, #0xc60]
000000000018fab0	add	x8, x20, #0xc70
000000000018fab4	str	x8, [x20, #0xc68]
000000000018fab8	add	x8, x20, #0xc80
000000000018fabc	str	q0, [x8, #0x8]!
000000000018fac0	str	q0, [x20, #0xc70]
000000000018fac4	str	x8, [x20, #0xc80]
000000000018fac8	add	x8, x20, #0xca0
000000000018facc	str	q0, [x20, #0xca0]
000000000018fad0	str	x8, [x20, #0xc98]
000000000018fad4	mov	w8, #0x100
000000000018fad8	strh	w8, [x20, #0xcb0]
000000000018fadc	strb	wzr, [x20, #0xcb2]
000000000018fae0	add	x8, x20, #0xcb8
000000000018fae4	str	xzr, [x20, #0xcc8]
000000000018fae8	str	q0, [x8]
000000000018faec	mov	x0, x20
000000000018faf0	add	sp, sp, #0x1e0
000000000018faf4	ldp	x29, x30, [sp, #0x50]
000000000018faf8	ldp	x20, x19, [sp, #0x40]
000000000018fafc	ldp	x22, x21, [sp, #0x30]
000000000018fb00	ldp	x24, x23, [sp, #0x20]
000000000018fb04	ldp	x26, x25, [sp, #0x10]
000000000018fb08	ldp	x28, x27, [sp], #0x60
000000000018fb0c	ret
000000000018fb10	str	x0, [sp, #0x20]
000000000018fb14	b	0x18fd34
000000000018fb18	str	x0, [sp, #0x20]
000000000018fb1c	b	0x18fd48
000000000018fb20	stp	x23, x21, [sp, #0x8]
000000000018fb24	stp	x19, x0, [sp, #0x18]
000000000018fb28	ldrsb	w8, [x20, #0xbe7]
000000000018fb2c	tbz	w8, #0x1f, 0x18fb38
000000000018fb30	ldr	x0, [x20, #0xbd0]
000000000018fb34	bl	0x889280 ; symbol stub for: __ZdlPv
000000000018fb38	ldrsb	w8, [x20, #0xbcf]
000000000018fb3c	tbz	w8, #0x1f, 0x18fb48
000000000018fb40	ldr	x0, [x20, #0xbb8]
000000000018fb44	bl	0x889280 ; symbol stub for: __ZdlPv
000000000018fb48	ldrsb	w8, [x20, #0xbb7]
000000000018fb4c	tbz	w8, #0x1f, 0x18fb58
000000000018fb50	ldr	x0, [x20, #0xba0]
000000000018fb54	bl	0x889280 ; symbol stub for: __ZdlPv
000000000018fb58	ldrsb	w8, [x20, #0xb9f]
000000000018fb5c	tbz	w8, #0x1f, 0x18fb68
000000000018fb60	ldr	x0, [x20, #0xb88]
000000000018fb64	bl	0x889280 ; symbol stub for: __ZdlPv
000000000018fb68	ldrsb	w8, [x20, #0xb87]
000000000018fb6c	tbz	w8, #0x1f, 0x18fb78
000000000018fb70	ldr	x0, [x20, #0xb70]
000000000018fb74	bl	0x889280 ; symbol stub for: __ZdlPv
000000000018fb78	ldrsb	w8, [x20, #0xb6f]
000000000018fb7c	tbz	w8, #0x1f, 0x18fb88
000000000018fb80	ldr	x0, [x22]
000000000018fb84	bl	0x889280 ; symbol stub for: __ZdlPv
000000000018fb88	ldr	x1, [x25]
000000000018fb8c	ldr	x0, [sp, #0x8]
000000000018fb90	bl	__ZNSt3__16__treeINS_12__value_typeIi20ccEnhancedStereoTypeEENS_19__map_value_compareIiS3_NS_4lessIiEELb1EEENS_9allocatorIS3_EEE7destroyEPNS_11__tree_nodeIS3_PvEE
000000000018fb94	ldr	x1, [x28]
000000000018fb98	ldr	x0, [sp, #0x10]
000000000018fb9c	bl	__ZNSt3__16__treeINS_12__value_typeIi13ccCIPBondTypeEENS_19__map_value_compareIiS3_NS_4lessIiEELb1EEENS_9allocatorIS3_EEE7destroyEPNS_11__tree_nodeIS3_PvEE
000000000018fba0	ldr	x1, [x27]
000000000018fba4	ldr	x0, [sp, #0x18]
000000000018fba8	bl	__ZNSt3__16__treeINS_12__value_typeIi13ccCIPBondTypeEENS_19__map_value_compareIiS3_NS_4lessIiEELb1EEENS_9allocatorIS3_EEE7destroyEPNS_11__tree_nodeIS3_PvEE
000000000018fbac	ldr	x1, [x26]
000000000018fbb0	ldr	x0, [sp, #0x28]
000000000018fbb4	bl	__ZNSt3__16__treeINS_12__value_typeIi13ccCIPAtomTypeEENS_19__map_value_compareIiS3_NS_4lessIiEELb1EEENS_9allocatorIS3_EEE7destroyEPNS_11__tree_nodeIS3_PvEE
000000000018fbb8	ldr	x0, [sp, #0x30]
000000000018fbbc	bl	__ZN5ccSetD1Ev
000000000018fbc0	b	0x18fbc8
000000000018fbc4	str	x0, [sp, #0x20]
000000000018fbc8	ldr	x0, [sp, #0x38]
000000000018fbcc	bl	__ZN5ccSetD1Ev
; ... (truncated 102 instructions)
```

### `SNNamedObject::GetIndicatedHydrogenSuffix()`

- **符号原名**：`__ZN13SNNamedObject26GetIndicatedHydrogenSuffixEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：332 行

```asm
00000000001b2000	sub	sp, sp, #0x1a0
00000000001b2004	stp	x28, x27, [sp, #0x140]
00000000001b2008	stp	x26, x25, [sp, #0x150]
00000000001b200c	stp	x24, x23, [sp, #0x160]
00000000001b2010	stp	x22, x21, [sp, #0x170]
00000000001b2014	stp	x20, x19, [sp, #0x180]
00000000001b2018	stp	x29, x30, [sp, #0x190]
00000000001b201c	add	x29, sp, #0x190
00000000001b2020	mov	x20, x0
00000000001b2024	mov	x19, x8
00000000001b2028	ldrsb	w8, [x0, #0xbcf]
00000000001b202c	tbnz	w8, #0x1f, 0x1b2038
00000000001b2030	and	x8, x8, #0xff
00000000001b2034	b	0x1b203c
00000000001b2038	ldr	x8, [x20, #0xbc0]
00000000001b203c	add	x21, x20, #0xbb8
00000000001b2040	cbnz	x8, 0x1b241c
00000000001b2044	ldr	x8, [x20, #0x258]
00000000001b2048	add	x28, x20, #0x260
00000000001b204c	cmp	x8, #0x0
00000000001b2050	csel	x0, x28, x8, eq
00000000001b2054	ldr	x8, [x0]
00000000001b2058	ldr	x8, [x8, #0xe0]
00000000001b205c	blr	x8
00000000001b2060	cbz	w0, 0x1b241c
00000000001b2064	ldr	x8, [x20, #0x258]
00000000001b2068	cmp	x8, #0x0
00000000001b206c	csel	x0, x28, x8, eq
00000000001b2070	ldr	x8, [x0]
00000000001b2074	ldr	x8, [x8, #0x190]
00000000001b2078	blr	x8
00000000001b207c	ldr	x8, [x20, #0x258]
00000000001b2080	cmp	x8, #0x0
00000000001b2084	csel	x0, x28, x8, eq
00000000001b2088	ldr	x8, [x0]
00000000001b208c	ldr	x8, [x8, #0x158]
00000000001b2090	blr	x8
00000000001b2094	ldr	w8, [x0, #0x50]
00000000001b2098	cmn	w8, #0x1
00000000001b209c	b.eq	0x1b241c
00000000001b20a0	str	x19, [sp, #0x8]
00000000001b20a4	sub	x8, x29, #0x78
00000000001b20a8	stp	x8, x8, [x29, #-0x78]
00000000001b20ac	stur	xzr, [x29, #-0x68]
00000000001b20b0	ldr	x8, [x20, #0x258]
00000000001b20b4	cmp	x8, #0x0
00000000001b20b8	csel	x0, x28, x8, eq
00000000001b20bc	ldr	x8, [x0]
00000000001b20c0	ldr	x8, [x8, #0x158]
00000000001b20c4	blr	x8
00000000001b20c8	mov	x22, x0
00000000001b20cc	ldr	x8, [x20, #0x258]
00000000001b20d0	cmp	x8, #0x0
00000000001b20d4	csel	x0, x28, x8, eq
00000000001b20d8	ldr	x8, [x0]
00000000001b20dc	ldr	x8, [x8, #0x158]
00000000001b20e0	blr	x8
00000000001b20e4	mov	w19, #-0x1
00000000001b20e8	mov	x0, x22
00000000001b20ec	mov	w1, #-0x1
00000000001b20f0	bl	__ZNK5ccSet7NextMemEi
00000000001b20f4	add	x8, sp, #0xc0
00000000001b20f8	add	x22, x8, #0x10
00000000001b20fc	add	x9, sp, #0x60
00000000001b2100	add	x23, x9, #0x10
00000000001b2104	add	x24, x8, #0x28
00000000001b2108	add	x25, x9, #0x28
00000000001b210c	add	x26, x8, #0x40
00000000001b2110	add	x27, x9, #0x40
00000000001b2114	stur	w0, [x29, #-0x5c]
00000000001b2118	cmn	w0, #0x1
00000000001b211c	b.eq	0x1b222c
00000000001b2120	movi.2d	v0, #0xffffffffffffffff
00000000001b2124	str	d0, [sp, #0xc0]
00000000001b2128	str	w19, [sp, #0xc8]
00000000001b212c	movi.2d	v0, #0000000000000000
00000000001b2130	stp	q0, q0, [x22]
00000000001b2134	stp	q0, q0, [x22, #0x20]
00000000001b2138	str	xzr, [x22, #0x40]
00000000001b213c	ldr	x8, [x20, #0x258]
00000000001b2140	cmp	x8, #0x0
00000000001b2144	csel	x0, x28, x8, eq
00000000001b2148	ldr	x8, [x0, #0x558]
00000000001b214c	ldr	x9, [x0, #0x550]
00000000001b2150	sub	x8, x8, x9
00000000001b2154	lsr	x8, x8, #3
00000000001b2158	cmp	w8, #0x1
00000000001b215c	b.lt	0x1b21a8
00000000001b2160	add	x8, sp, #0x60
00000000001b2164	sub	x1, x29, #0x5c
00000000001b2168	mov	w2, #0x1
00000000001b216c	bl	__ZNK15SNParentHydride19GetParentAtomLocantERKib
00000000001b2170	ldr	x8, [sp, #0x60]
00000000001b2174	str	x8, [sp, #0xc0]
00000000001b2178	ldr	w8, [sp, #0x68]
00000000001b217c	str	w8, [sp, #0xc8]
00000000001b2180	mov	x0, x22
00000000001b2184	mov	x1, x23
00000000001b2188	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000001b218c	mov	x0, x24
00000000001b2190	mov	x1, x25
00000000001b2194	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000001b2198	mov	x0, x26
00000000001b219c	mov	x1, x27
00000000001b21a0	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000001b21a4	b	0x1b21ec
00000000001b21a8	add	x8, sp, #0x60
00000000001b21ac	sub	x1, x29, #0x5c
00000000001b21b0	mov	x0, x20
00000000001b21b4	bl	__ZNK13SNNamedObject13GetAtomLocantERKi
00000000001b21b8	ldr	x8, [sp, #0x60]
00000000001b21bc	str	x8, [sp, #0xc0]
00000000001b21c0	ldr	w8, [sp, #0x68]
00000000001b21c4	str	w8, [sp, #0xc8]
00000000001b21c8	mov	x0, x22
00000000001b21cc	mov	x1, x23
00000000001b21d0	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000001b21d4	mov	x0, x24
00000000001b21d8	mov	x1, x25
00000000001b21dc	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000001b21e0	mov	x0, x26
00000000001b21e4	mov	x1, x27
00000000001b21e8	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000001b21ec	add	x0, sp, #0x60
00000000001b21f0	bl	__ZN8SNLocantD2Ev
00000000001b21f4	sub	x0, x29, #0x78
00000000001b21f8	add	x1, sp, #0xc0
00000000001b21fc	bl	__ZNSt3__14listI8SNLocantNS_9allocatorIS1_EEE9push_backERKS1_
00000000001b2200	add	x0, sp, #0xc0
00000000001b2204	bl	__ZN8SNLocantD2Ev
00000000001b2208	ldr	x8, [x20, #0x258]
00000000001b220c	cmp	x8, #0x0
00000000001b2210	csel	x0, x28, x8, eq
00000000001b2214	ldr	x8, [x0]
00000000001b2218	ldr	x8, [x8, #0x158]
00000000001b221c	blr	x8
00000000001b2220	ldur	w1, [x29, #-0x5c]
00000000001b2224	bl	__ZNK5ccSet7NextMemEi
00000000001b2228	b	0x1b2114
00000000001b222c	ldp	x0, x2, [x29, #-0x70]
00000000001b2230	sub	x19, x29, #0x78
00000000001b2234	sub	x1, x29, #0x78
00000000001b2238	add	x3, sp, #0xc0
00000000001b223c	bl	__ZNSt3__14listI8SNLocantNS_9allocatorIS1_EEE6__sortINS_6__lessIvvEEEENS_15__list_iteratorIS1_PvEESA_SA_mRT_
00000000001b2240	ldur	x28, [x29, #-0x70]
00000000001b2244	cmp	x28, x19
00000000001b2248	b.eq	0x1b23e4
00000000001b224c	adrp	x23, 1898 ; 0x91c000
00000000001b2250	add	x23, x23, #0x8a ; literal pool for: "<i>"
00000000001b2254	adrp	x24, 1892 ; 0x916000
00000000001b2258	add	x24, x24, #0x415 ; literal pool for: "H"
00000000001b225c	adrp	x25, 1898 ; 0x91c000
00000000001b2260	add	x25, x25, #0x8e ; literal pool for: "</i>"
00000000001b2264	add	x22, sp, #0x10
00000000001b2268	add	x26, sp, #0xc0
00000000001b226c	sub	x19, x29, #0x78
00000000001b2270	ldrsb	w8, [x20, #0xbcf]
00000000001b2274	tbnz	w8, #0x1f, 0x1b2294
00000000001b2278	and	x8, x8, #0xff
00000000001b227c	cbz	x8, 0x1b229c
00000000001b2280	mov	x0, x21
00000000001b2284	adrp	x1, 1893 ; 0x917000
00000000001b2288	add	x1, x1, #0x859 ; literal pool for: ","
00000000001b228c	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000001b2290	b	0x1b22ac
00000000001b2294	ldr	x8, [x20, #0xbc0]
00000000001b2298	cbnz	x8, 0x1b2280
00000000001b229c	mov	x0, x21
00000000001b22a0	adrp	x1, 1896 ; 0x91a000
00000000001b22a4	add	x1, x1, #0x5df ; literal pool for: "("
00000000001b22a8	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
00000000001b22ac	add	x0, x28, #0x10
00000000001b22b0	bl	__ZNK8SNLocant3GetEv
00000000001b22b4	mov	x27, x0
00000000001b22b8	add	x0, sp, #0x28
00000000001b22bc	mov	x1, x23
00000000001b22c0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001b22c4	ldrb	w8, [x27, #0x17]
00000000001b22c8	sxtb	w9, w8
00000000001b22cc	ldp	x10, x11, [x27]
00000000001b22d0	cmp	w9, #0x0
00000000001b22d4	csel	x2, x10, x27, lt
00000000001b22d8	csel	x3, x11, x8, lt
00000000001b22dc	add	x0, sp, #0x28
00000000001b22e0	mov	x1, #0x0
00000000001b22e4	bl	0x888d34 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6insertEmPKcm
00000000001b22e8	ldr	q0, [x0]
00000000001b22ec	ldr	x8, [x0, #0x10]
00000000001b22f0	str	x8, [sp, #0x50]
00000000001b22f4	str	q0, [sp, #0x40]
00000000001b22f8	stp	xzr, xzr, [x0, #0x8]
00000000001b22fc	str	xzr, [x0]
00000000001b2300	add	x0, sp, #0x40
00000000001b2304	mov	x1, x24
00000000001b2308	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000001b230c	ldr	q0, [x0]
00000000001b2310	ldr	x8, [x0, #0x10]
00000000001b2314	str	x8, [sp, #0x70]
00000000001b2318	str	q0, [sp, #0x60]
00000000001b231c	stp	xzr, xzr, [x0, #0x8]
00000000001b2320	str	xzr, [x0]
00000000001b2324	add	x0, sp, #0x10
00000000001b2328	mov	x1, x25
00000000001b232c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001b2330	ldrb	w8, [sp, #0x27]
00000000001b2334	sxtb	w9, w8
00000000001b2338	ldp	x10, x11, [sp, #0x10]
00000000001b233c	cmp	w9, #0x0
00000000001b2340	csel	x1, x10, x22, lt
00000000001b2344	csel	x2, x11, x8, lt
00000000001b2348	add	x0, sp, #0x60
00000000001b234c	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000001b2350	ldr	q0, [x0]
00000000001b2354	ldr	x8, [x0, #0x10]
00000000001b2358	str	x8, [sp, #0xd0]
00000000001b235c	str	q0, [sp, #0xc0]
00000000001b2360	stp	xzr, xzr, [x0, #0x8]
00000000001b2364	str	xzr, [x0]
00000000001b2368	ldrb	w8, [sp, #0xd7]
00000000001b236c	sxtb	w9, w8
00000000001b2370	ldp	x10, x11, [sp, #0xc0]
00000000001b2374	cmp	w9, #0x0
00000000001b2378	csel	x1, x10, x26, lt
00000000001b237c	csel	x2, x11, x8, lt
00000000001b2380	mov	x0, x21
00000000001b2384	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000001b2388	ldrsb	w8, [sp, #0xd7]
00000000001b238c	tbz	w8, #0x1f, 0x1b2398
00000000001b2390	ldr	x0, [sp, #0xc0]
00000000001b2394	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001b2398	ldrsb	w8, [sp, #0x27]
00000000001b239c	tbz	w8, #0x1f, 0x1b23a8
00000000001b23a0	ldr	x0, [sp, #0x10]
00000000001b23a4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001b23a8	ldrsb	w8, [sp, #0x77]
00000000001b23ac	tbz	w8, #0x1f, 0x1b23b8
00000000001b23b0	ldr	x0, [sp, #0x60]
00000000001b23b4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001b23b8	ldrsb	w8, [sp, #0x57]
00000000001b23bc	tbz	w8, #0x1f, 0x1b23c8
00000000001b23c0	ldr	x0, [sp, #0x40]
00000000001b23c4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001b23c8	ldrsb	w8, [sp, #0x3f]
00000000001b23cc	tbz	w8, #0x1f, 0x1b23d8
00000000001b23d0	ldr	x0, [sp, #0x28]
00000000001b23d4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001b23d8	ldr	x28, [x28, #0x8]
00000000001b23dc	cmp	x28, x19
00000000001b23e0	b.ne	0x1b2270
00000000001b23e4	ldrsb	w8, [x20, #0xbcf]
; ... (truncated 82 instructions)
```

### `SNNamedObject::GetSubstituentIgnoredStereoAtomsAsParentAtomNumbers()`

- **符号原名**：`__ZN13SNNamedObject51GetSubstituentIgnoredStereoAtomsAsParentAtomNumbersEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：245 行

```asm
00000000001cf054	sub	sp, sp, #0x100
00000000001cf058	stp	x24, x23, [sp, #0xc0]
00000000001cf05c	stp	x22, x21, [sp, #0xd0]
00000000001cf060	stp	x20, x19, [sp, #0xe0]
00000000001cf064	stp	x29, x30, [sp, #0xf0]
00000000001cf068	add	x29, sp, #0xf0
00000000001cf06c	mov	x20, x0
00000000001cf070	mov	x19, x8
00000000001cf074	mov	x0, x8
00000000001cf078	mov	w1, #-0x1
00000000001cf07c	bl	__ZN5ccSetC1Ei
00000000001cf080	ldr	x8, [x20, #0x258]
00000000001cf084	add	x22, x20, #0x260
00000000001cf088	cmp	x8, #0x0
00000000001cf08c	csel	x21, x22, x8, eq
00000000001cf090	ldrb	w8, [x21, #0x531]
00000000001cf094	cbnz	w8, 0x1cf0a0
00000000001cf098	mov	x0, x21
00000000001cf09c	bl	__ZNK15SNParentHydride16FindSubstituentsEv
00000000001cf0a0	ldr	x23, [x21, #0x538]
00000000001cf0a4	ldr	x8, [x20, #0x258]
00000000001cf0a8	cmp	x8, #0x0
00000000001cf0ac	csel	x21, x22, x8, eq
00000000001cf0b0	ldrb	w8, [x21, #0x531]
00000000001cf0b4	cbnz	w8, 0x1cf0c0
00000000001cf0b8	mov	x0, x21
00000000001cf0bc	bl	__ZNK15SNParentHydride16FindSubstituentsEv
00000000001cf0c0	add	x8, x21, #0x540
00000000001cf0c4	cmp	x23, x8
00000000001cf0c8	b.eq	0x1cf1bc
00000000001cf0cc	ldr	x21, [x23, #0x28]
00000000001cf0d0	ldr	x8, [x23, #0x30]
00000000001cf0d4	cmp	x21, x8
00000000001cf0d8	b.eq	0x1cf184
00000000001cf0dc	ldr	x0, [x21]
00000000001cf0e0	ldr	x8, [x0]
00000000001cf0e4	ldr	x9, [x8, #0x1e8]
00000000001cf0e8	add	x8, sp, #0x60
00000000001cf0ec	blr	x9
00000000001cf0f0	ldr	x0, [x21]
00000000001cf0f4	ldr	x8, [x0]
00000000001cf0f8	ldr	x9, [x8, #0x1e8]
00000000001cf0fc	add	x8, sp, #0x8
00000000001cf100	blr	x9
00000000001cf104	add	x0, sp, #0x60
00000000001cf108	mov	w1, #-0x1
00000000001cf10c	bl	__ZNK5ccSet7NextMemEi
00000000001cf110	stur	w0, [x29, #-0x34]
00000000001cf114	add	x0, sp, #0x8
00000000001cf118	bl	__ZN5ccSetD1Ev
00000000001cf11c	add	x0, sp, #0x60
00000000001cf120	bl	__ZN5ccSetD1Ev
00000000001cf124	ldur	w8, [x29, #-0x34]
00000000001cf128	cmn	w8, #0x1
00000000001cf12c	b.eq	0x1cf17c
00000000001cf130	ldr	x0, [x21]
00000000001cf134	ldr	x8, [x0]
00000000001cf138	ldr	x8, [x8, #0x58]
00000000001cf13c	sub	x1, x29, #0x34
00000000001cf140	blr	x8
00000000001cf144	mov	x1, x0
00000000001cf148	mov	x0, x19
00000000001cf14c	mov	w2, #0x1
00000000001cf150	bl	__ZN5ccSet6SetMemEib
00000000001cf154	ldr	x0, [x21]
00000000001cf158	ldr	x8, [x0]
00000000001cf15c	ldr	x9, [x8, #0x1e8]
00000000001cf160	add	x8, sp, #0x60
00000000001cf164	blr	x9
00000000001cf168	ldur	w1, [x29, #-0x34]
00000000001cf16c	add	x0, sp, #0x60
00000000001cf170	bl	__ZNK5ccSet7NextMemEi
00000000001cf174	stur	w0, [x29, #-0x34]
00000000001cf178	b	0x1cf11c
00000000001cf17c	add	x21, x21, #0x8
00000000001cf180	b	0x1cf0d0
00000000001cf184	ldr	x8, [x23, #0x8]
00000000001cf188	mov	x9, x23
00000000001cf18c	cbz	x8, 0x1cf1a4
00000000001cf190	ldr	x9, [x8]
00000000001cf194	mov	x23, x8
00000000001cf198	mov	x8, x9
00000000001cf19c	cbnz	x9, 0x1cf190
00000000001cf1a0	b	0x1cf0a4
00000000001cf1a4	ldr	x23, [x9, #0x10]
00000000001cf1a8	ldr	x8, [x23]
00000000001cf1ac	cmp	x8, x9
00000000001cf1b0	mov	x9, x23
00000000001cf1b4	b.ne	0x1cf1a4
00000000001cf1b8	b	0x1cf0a4
00000000001cf1bc	ldr	x8, [x20, #0x258]
00000000001cf1c0	cmp	x8, #0x0
00000000001cf1c4	csel	x1, x22, x8, eq
00000000001cf1c8	ldr	x21, [x1, #0x528]
00000000001cf1cc	cbz	x21, 0x1cf380
00000000001cf1d0	mov	x0, x21
00000000001cf1d4	bl	__ZNK17SNFunctionalGroup16FindSubstituentsERK15SNParentHydride
00000000001cf1d8	ldr	x23, [x21, #0x250]
00000000001cf1dc	ldr	x8, [x20, #0x258]
00000000001cf1e0	cmp	x8, #0x0
00000000001cf1e4	csel	x1, x22, x8, eq
00000000001cf1e8	ldr	x21, [x1, #0x528]
00000000001cf1ec	mov	x0, x21
00000000001cf1f0	bl	__ZNK17SNFunctionalGroup16FindSubstituentsERK15SNParentHydride
00000000001cf1f4	ldr	x8, [x21, #0x258]
00000000001cf1f8	cmp	x23, x8
00000000001cf1fc	b.eq	0x1cf2a8
00000000001cf200	ldr	x0, [x23]
00000000001cf204	ldr	x8, [x0]
00000000001cf208	ldr	x9, [x8, #0x1e8]
00000000001cf20c	add	x8, sp, #0x60
00000000001cf210	blr	x9
00000000001cf214	ldr	x0, [x23]
00000000001cf218	ldr	x8, [x0]
00000000001cf21c	ldr	x9, [x8, #0x1e8]
00000000001cf220	add	x8, sp, #0x8
00000000001cf224	blr	x9
00000000001cf228	add	x0, sp, #0x60
00000000001cf22c	mov	w1, #-0x1
00000000001cf230	bl	__ZNK5ccSet7NextMemEi
00000000001cf234	stur	w0, [x29, #-0x34]
00000000001cf238	add	x0, sp, #0x8
00000000001cf23c	bl	__ZN5ccSetD1Ev
00000000001cf240	add	x0, sp, #0x60
00000000001cf244	bl	__ZN5ccSetD1Ev
00000000001cf248	ldur	w8, [x29, #-0x34]
00000000001cf24c	cmn	w8, #0x1
00000000001cf250	b.eq	0x1cf2a0
00000000001cf254	ldr	x0, [x23]
00000000001cf258	ldr	x8, [x0]
00000000001cf25c	ldr	x8, [x8, #0x58]
00000000001cf260	sub	x1, x29, #0x34
00000000001cf264	blr	x8
00000000001cf268	mov	x1, x0
00000000001cf26c	mov	x0, x19
00000000001cf270	mov	w2, #0x1
00000000001cf274	bl	__ZN5ccSet6SetMemEib
00000000001cf278	ldr	x0, [x23]
00000000001cf27c	ldr	x8, [x0]
00000000001cf280	ldr	x9, [x8, #0x1e8]
00000000001cf284	add	x8, sp, #0x60
00000000001cf288	blr	x9
00000000001cf28c	ldur	w1, [x29, #-0x34]
00000000001cf290	add	x0, sp, #0x60
00000000001cf294	bl	__ZNK5ccSet7NextMemEi
00000000001cf298	stur	w0, [x29, #-0x34]
00000000001cf29c	b	0x1cf240
00000000001cf2a0	add	x23, x23, #0x8
00000000001cf2a4	b	0x1cf1dc
00000000001cf2a8	ldr	x8, [x20, #0x258]
00000000001cf2ac	cmp	x8, #0x0
00000000001cf2b0	csel	x8, x22, x8, eq
00000000001cf2b4	ldr	x8, [x8, #0x528]
00000000001cf2b8	ldr	x21, [x8, #0x280]
00000000001cf2bc	ldr	x8, [x8, #0x288]
00000000001cf2c0	cmp	x21, x8
00000000001cf2c4	b.eq	0x1cf380
00000000001cf2c8	ldr	x0, [x21]
00000000001cf2cc	ldr	x8, [x0]
00000000001cf2d0	ldr	x9, [x8, #0x1e8]
00000000001cf2d4	add	x8, sp, #0x60
00000000001cf2d8	blr	x9
00000000001cf2dc	ldr	x0, [x21]
00000000001cf2e0	ldr	x8, [x0]
00000000001cf2e4	ldr	x9, [x8, #0x1e8]
00000000001cf2e8	add	x8, sp, #0x8
00000000001cf2ec	blr	x9
00000000001cf2f0	add	x0, sp, #0x60
00000000001cf2f4	mov	w1, #-0x1
00000000001cf2f8	bl	__ZNK5ccSet7NextMemEi
00000000001cf2fc	stur	w0, [x29, #-0x34]
00000000001cf300	add	x0, sp, #0x8
00000000001cf304	bl	__ZN5ccSetD1Ev
00000000001cf308	add	x0, sp, #0x60
00000000001cf30c	bl	__ZN5ccSetD1Ev
00000000001cf310	ldur	w8, [x29, #-0x34]
00000000001cf314	cmn	w8, #0x1
00000000001cf318	b.eq	0x1cf368
00000000001cf31c	ldr	x0, [x21]
00000000001cf320	ldr	x8, [x0]
00000000001cf324	ldr	x8, [x8, #0x58]
00000000001cf328	sub	x1, x29, #0x34
00000000001cf32c	blr	x8
00000000001cf330	mov	x1, x0
00000000001cf334	mov	x0, x19
00000000001cf338	mov	w2, #0x1
00000000001cf33c	bl	__ZN5ccSet6SetMemEib
00000000001cf340	ldr	x0, [x21]
00000000001cf344	ldr	x8, [x0]
00000000001cf348	ldr	x9, [x8, #0x1e8]
00000000001cf34c	add	x8, sp, #0x60
00000000001cf350	blr	x9
00000000001cf354	ldur	w1, [x29, #-0x34]
00000000001cf358	add	x0, sp, #0x60
00000000001cf35c	bl	__ZNK5ccSet7NextMemEi
00000000001cf360	stur	w0, [x29, #-0x34]
00000000001cf364	b	0x1cf308
00000000001cf368	add	x21, x21, #0x8
00000000001cf36c	ldr	x8, [x20, #0x258]
00000000001cf370	cmp	x8, #0x0
00000000001cf374	csel	x8, x22, x8, eq
00000000001cf378	ldr	x8, [x8, #0x528]
00000000001cf37c	b	0x1cf2bc
00000000001cf380	add	x1, x20, #0x960
00000000001cf384	mov	x0, x19
00000000001cf388	bl	__ZN5ccSetpLERKS_
00000000001cf38c	ldp	x29, x30, [sp, #0xf0]
00000000001cf390	ldp	x20, x19, [sp, #0xe0]
00000000001cf394	ldp	x22, x21, [sp, #0xd0]
00000000001cf398	ldp	x24, x23, [sp, #0xc0]
00000000001cf39c	add	sp, sp, #0x100
00000000001cf3a0	ret
00000000001cf3a4	b	0x1cf414
00000000001cf3a8	b	0x1cf414
00000000001cf3ac	b	0x1cf414
00000000001cf3b0	b	0x1cf414
00000000001cf3b4	b	0x1cf3e4
00000000001cf3b8	b	0x1cf404
00000000001cf3bc	b	0x1cf414
00000000001cf3c0	b	0x1cf3e4
00000000001cf3c4	b	0x1cf404
00000000001cf3c8	b	0x1cf414
00000000001cf3cc	b	0x1cf414
00000000001cf3d0	b	0x1cf404
00000000001cf3d4	b	0x1cf414
00000000001cf3d8	b	0x1cf404
00000000001cf3dc	b	0x1cf414
00000000001cf3e0	b	0x1cf414
00000000001cf3e4	mov	x20, x0
00000000001cf3e8	add	x0, sp, #0x8
00000000001cf3ec	bl	__ZN5ccSetD1Ev
00000000001cf3f0	b	0x1cf408
00000000001cf3f4	b	0x1cf404
00000000001cf3f8	b	0x1cf414
00000000001cf3fc	b	0x1cf414
00000000001cf400	b	0x1cf414
00000000001cf404	mov	x20, x0
00000000001cf408	add	x0, sp, #0x60
00000000001cf40c	bl	__ZN5ccSetD1Ev
00000000001cf410	b	0x1cf418
00000000001cf414	mov	x20, x0
00000000001cf418	mov	x0, x19
00000000001cf41c	bl	__ZN5ccSetD1Ev
00000000001cf420	mov	x0, x20
00000000001cf424	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `SNNamedObject::GetStereoChemicalInfo(std::__1::map<int, ccCIPAtomType, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, ccCIPAtomType>>>&, std::__1::map<int, ccCIPBondType, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, ccCIPBondType>>>&, ccSet&, ccSet&) const`

- **符号原名**：`__ZNK13SNNamedObject21GetStereoChemicalInfoERNSt3__13mapIi13ccCIPAtomTypeNS0_4lessIiEENS0_9allocatorINS0_4pairIKiS2_EEEEEERNS1_Ii13ccCIPBondTypeS4_NS5_INS6_IS7_SC_EEEEEER5ccSetSI_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：225 行

```asm
00000000001b2edc	sub	sp, sp, #0xd0
00000000001b2ee0	stp	x28, x27, [sp, #0x70]
00000000001b2ee4	stp	x26, x25, [sp, #0x80]
00000000001b2ee8	stp	x24, x23, [sp, #0x90]
00000000001b2eec	stp	x22, x21, [sp, #0xa0]
00000000001b2ef0	stp	x20, x19, [sp, #0xb0]
00000000001b2ef4	stp	x29, x30, [sp, #0xc0]
00000000001b2ef8	add	x29, sp, #0xc0
00000000001b2efc	mov	x19, x4
00000000001b2f00	mov	x24, x3
00000000001b2f04	mov	x20, x2
00000000001b2f08	mov	x25, x1
00000000001b2f0c	mov	x21, x0
00000000001b2f10	ldr	x8, [x0]
00000000001b2f14	ldr	x8, [x8, #0x10]
00000000001b2f18	blr	x8
00000000001b2f1c	cbz	w0, 0x1b2f60
00000000001b2f20	ldr	x8, [x21, #0x258]
00000000001b2f24	add	x9, x21, #0x260
00000000001b2f28	cmp	x8, #0x0
00000000001b2f2c	csel	x8, x9, x8, eq
00000000001b2f30	ldr	x8, [x8, #0x528]
00000000001b2f34	cbz	x8, 0x1b2f40
00000000001b2f38	ldrb	w8, [x8, #0x1c]
00000000001b2f3c	cbnz	w8, 0x1b2f60
00000000001b2f40	ldr	x8, [x21]
00000000001b2f44	ldr	x8, [x8, #0x1f0]
00000000001b2f48	mov	x0, x21
00000000001b2f4c	blr	x8
00000000001b2f50	ldr	x8, [x0]
00000000001b2f54	ldr	x8, [x8, #0x190]
00000000001b2f58	blr	x8
00000000001b2f5c	cbz	w0, 0x1b3228
00000000001b2f60	str	x19, [sp]
00000000001b2f64	ldr	x8, [x21]
00000000001b2f68	ldr	x8, [x8, #0x20]
00000000001b2f6c	mov	x0, x21
00000000001b2f70	blr	x8
00000000001b2f74	bl	__Z13ccGetRingInfoRK10ccMolecule
00000000001b2f78	mov	x22, x0
00000000001b2f7c	ldr	x8, [x21]
00000000001b2f80	ldr	x8, [x8, #0x1a0]
00000000001b2f84	mov	x0, x21
00000000001b2f88	blr	x8
00000000001b2f8c	mov	x23, x0
00000000001b2f90	ldr	x28, [x21, #0xb18]
00000000001b2f94	add	x27, x21, #0xb20
00000000001b2f98	cmp	x28, x27
00000000001b2f9c	b.eq	0x1b3004
00000000001b2fa0	adrp	x26, 2034 ; 0x9a4000
00000000001b2fa4	ldr	x26, [x26, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000001b2fa8	add	x1, x28, #0x1c
00000000001b2fac	ldr	w19, [x28, #0x20]
00000000001b2fb0	str	x1, [sp, #0x8]
00000000001b2fb4	add	x3, sp, #0x8
00000000001b2fb8	sub	x4, x29, #0x58
00000000001b2fbc	mov	x0, x20
00000000001b2fc0	mov	x2, x26
00000000001b2fc4	bl	__ZNSt3__16__treeINS_12__value_typeIi13ccCIPBondTypeEENS_19__map_value_compareIiS3_NS_4lessIiEELb1EEENS_9allocatorIS3_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSF_IJEEEEEENS_4pairINS_15__tree_iteratorIS3_PNS_11__tree_nodeIS3_PvEElEEbEERKT_DpOT0_
00000000001b2fc8	str	w19, [x0, #0x20]
00000000001b2fcc	ldr	x9, [x28, #0x8]
00000000001b2fd0	cbz	x9, 0x1b2fe4
00000000001b2fd4	mov	x8, x9
00000000001b2fd8	ldr	x9, [x9]
00000000001b2fdc	cbnz	x9, 0x1b2fd4
00000000001b2fe0	b	0x1b2ff8
00000000001b2fe4	ldr	x8, [x28, #0x10]
00000000001b2fe8	ldr	x9, [x8]
00000000001b2fec	cmp	x9, x28
00000000001b2ff0	mov	x28, x8
00000000001b2ff4	b.ne	0x1b2fe4
00000000001b2ff8	mov	x28, x8
00000000001b2ffc	cmp	x8, x27
00000000001b3000	b.ne	0x1b2fa8
00000000001b3004	ldr	x8, [x21]
00000000001b3008	ldr	x8, [x8, #0x20]
00000000001b300c	mov	x0, x21
00000000001b3010	blr	x8
00000000001b3014	ldr	x8, [x0]
00000000001b3018	ldr	x8, [x8, #0x130]
00000000001b301c	blr	x8
00000000001b3020	subs	w8, w0, #0x1
00000000001b3024	stur	w8, [x29, #-0x5c]
00000000001b3028	b.lt	0x1b30c0
00000000001b302c	sub	x28, x29, #0x5c
00000000001b3030	adrp	x26, 2033 ; 0x9a4000
00000000001b3034	ldr	x26, [x26, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000001b3038	ldr	x8, [x21]
00000000001b303c	ldr	x8, [x8, #0x178]
00000000001b3040	sub	x1, x29, #0x5c
00000000001b3044	mov	x0, x21
00000000001b3048	blr	x8
00000000001b304c	mov	x1, x0
00000000001b3050	mov	x0, x23
00000000001b3054	mov	w2, #0x1
00000000001b3058	bl	__ZNK11ccStereoCIP13GetAtomStereoEib
00000000001b305c	mov	x27, x0
00000000001b3060	sub	w8, w0, #0x2
00000000001b3064	cmp	w8, #0x3
00000000001b3068	b.hi	0x1b3090
00000000001b306c	str	x28, [sp, #0x8]
00000000001b3070	sub	x1, x29, #0x5c
00000000001b3074	add	x3, sp, #0x8
00000000001b3078	sub	x4, x29, #0x58
00000000001b307c	mov	x0, x25
00000000001b3080	mov	x2, x26
00000000001b3084	bl	__ZNSt3__16__treeINS_12__value_typeIi13ccCIPAtomTypeEENS_19__map_value_compareIiS3_NS_4lessIiEELb1EEENS_9allocatorIS3_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSF_IJEEEEEENS_4pairINS_15__tree_iteratorIS3_PNS_11__tree_nodeIS3_PvEElEEbEERKT_DpOT0_
00000000001b3088	str	w27, [x0, #0x20]
00000000001b308c	b	0x1b30ac
00000000001b3090	and	w8, w27, #0xfffffffe
00000000001b3094	cmp	w8, #0xa
00000000001b3098	b.ne	0x1b30ac
00000000001b309c	ldur	w1, [x29, #-0x5c]
00000000001b30a0	mov	x0, x24
00000000001b30a4	mov	w2, #0x1
00000000001b30a8	bl	__ZN5ccSet6SetMemEib
00000000001b30ac	ldur	w8, [x29, #-0x5c]
00000000001b30b0	sub	w9, w8, #0x1
00000000001b30b4	stur	w9, [x29, #-0x5c]
00000000001b30b8	cmp	w8, #0x0
00000000001b30bc	b.gt	0x1b3038
00000000001b30c0	ldr	x8, [x21]
00000000001b30c4	ldr	x8, [x8, #0x20]
00000000001b30c8	mov	x0, x21
00000000001b30cc	blr	x8
00000000001b30d0	ldr	x8, [x0]
00000000001b30d4	ldr	x8, [x8, #0x138]
00000000001b30d8	blr	x8
00000000001b30dc	subs	w8, w0, #0x1
00000000001b30e0	stur	w8, [x29, #-0x5c]
00000000001b30e4	ldr	x19, [sp]
00000000001b30e8	b.lt	0x1b3228
00000000001b30ec	sub	x27, x29, #0x5c
00000000001b30f0	adrp	x24, 2033 ; 0x9a4000
00000000001b30f4	ldr	x24, [x24, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000001b30f8	ldr	x8, [x21]
00000000001b30fc	ldr	x8, [x8, #0x20]
00000000001b3100	mov	x0, x21
00000000001b3104	blr	x8
00000000001b3108	sub	x1, x29, #0x5c
00000000001b310c	bl	__Z14ccIsBondInRingRK10ccMoleculeRKi
00000000001b3110	cbz	w0, 0x1b31a4
00000000001b3114	ldur	w1, [x29, #-0x5c]
00000000001b3118	add	x8, sp, #0x8
00000000001b311c	mov	x0, x22
00000000001b3120	mov	w2, #0x0
00000000001b3124	bl	__ZNK10ccRingInfo13GetBondsRingsEiNS_8RingTypeE
00000000001b3128	add	x0, sp, #0x8
00000000001b312c	mov	w1, #-0x1
00000000001b3130	bl	__ZNK5ccSet7NextMemEi
00000000001b3134	mov	x25, x0
00000000001b3138	mov	w28, #0x0
00000000001b313c	cmn	w25, #0x1
00000000001b3140	b.eq	0x1b317c
00000000001b3144	ldr	x8, [x22, #0x420]
00000000001b3148	ldr	x26, [x8, w25, sxtw #3]
00000000001b314c	ldr	w0, [x26, #0x54]
00000000001b3150	tbz	w0, #0x1f, 0x1b3160
00000000001b3154	mov	x0, x26
00000000001b3158	bl	__ZNK5ccSet14CountTotalBitsEv
00000000001b315c	str	w0, [x26, #0x54]
00000000001b3160	cmp	w0, #0x8
00000000001b3164	cinc	w28, w28, lt
00000000001b3168	add	x0, sp, #0x8
00000000001b316c	mov	x1, x25
00000000001b3170	bl	__ZNK5ccSet7NextMemEi
00000000001b3174	mov	x25, x0
00000000001b3178	b	0x1b313c
00000000001b317c	ldr	w25, [sp, #0x5c]
00000000001b3180	tbz	w25, #0x1f, 0x1b3194
00000000001b3184	add	x0, sp, #0x8
00000000001b3188	bl	__ZNK5ccSet14CountTotalBitsEv
00000000001b318c	mov	x25, x0
00000000001b3190	str	w0, [sp, #0x5c]
00000000001b3194	add	x0, sp, #0x8
00000000001b3198	bl	__ZN5ccSetD1Ev
00000000001b319c	cmp	w28, w25
00000000001b31a0	b.eq	0x1b3214
00000000001b31a4	ldr	x8, [x21]
00000000001b31a8	ldr	x8, [x8, #0x180]
00000000001b31ac	sub	x1, x29, #0x5c
00000000001b31b0	mov	x0, x21
00000000001b31b4	blr	x8
00000000001b31b8	mov	x1, x0
00000000001b31bc	mov	x0, x23
00000000001b31c0	mov	w2, #0x1
00000000001b31c4	bl	__ZNK11ccStereoCIP13GetBondStereoEib
00000000001b31c8	and	w8, w0, #0xfffffffe
00000000001b31cc	cmp	w8, #0x4
00000000001b31d0	b.eq	0x1b3204
00000000001b31d4	cmp	w8, #0x2
00000000001b31d8	b.ne	0x1b3214
00000000001b31dc	mov	x25, x0
00000000001b31e0	str	x27, [sp, #0x8]
00000000001b31e4	sub	x1, x29, #0x5c
00000000001b31e8	add	x3, sp, #0x8
00000000001b31ec	sub	x4, x29, #0x58
00000000001b31f0	mov	x0, x20
00000000001b31f4	mov	x2, x24
00000000001b31f8	bl	__ZNSt3__16__treeINS_12__value_typeIi13ccCIPBondTypeEENS_19__map_value_compareIiS3_NS_4lessIiEELb1EEENS_9allocatorIS3_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSF_IJEEEEEENS_4pairINS_15__tree_iteratorIS3_PNS_11__tree_nodeIS3_PvEElEEbEERKT_DpOT0_
00000000001b31fc	str	w25, [x0, #0x20]
00000000001b3200	b	0x1b3214
00000000001b3204	ldur	w1, [x29, #-0x5c]
00000000001b3208	mov	x0, x19
00000000001b320c	mov	w2, #0x1
00000000001b3210	bl	__ZN5ccSet6SetMemEib
00000000001b3214	ldur	w8, [x29, #-0x5c]
00000000001b3218	sub	w9, w8, #0x1
00000000001b321c	stur	w9, [x29, #-0x5c]
00000000001b3220	cmp	w8, #0x0
00000000001b3224	b.gt	0x1b30f8
00000000001b3228	ldp	x29, x30, [sp, #0xc0]
00000000001b322c	ldp	x20, x19, [sp, #0xb0]
00000000001b3230	ldp	x22, x21, [sp, #0xa0]
00000000001b3234	ldp	x24, x23, [sp, #0x90]
00000000001b3238	ldp	x26, x25, [sp, #0x80]
00000000001b323c	ldp	x28, x27, [sp, #0x70]
00000000001b3240	add	sp, sp, #0xd0
00000000001b3244	ret
00000000001b3248	b	0x1b324c
00000000001b324c	mov	x19, x0
00000000001b3250	add	x0, sp, #0x8
00000000001b3254	bl	__ZN5ccSetD1Ev
00000000001b3258	mov	x0, x19
00000000001b325c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `SNNamedObject::RecordStandardLabels() const`

- **符号原名**：`__ZNK13SNNamedObject20RecordStandardLabelsEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：223 行

```asm
00000000001b042c	stp	x28, x27, [sp, #-0x60]!
00000000001b0430	stp	x26, x25, [sp, #0x10]
00000000001b0434	stp	x24, x23, [sp, #0x20]
00000000001b0438	stp	x22, x21, [sp, #0x30]
00000000001b043c	stp	x20, x19, [sp, #0x40]
00000000001b0440	stp	x29, x30, [sp, #0x50]
00000000001b0444	add	x29, sp, #0x50
00000000001b0448	sub	sp, sp, #0x1d0
00000000001b044c	mov	x28, x0
00000000001b0450	add	x0, sp, #0xc0
00000000001b0454	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006Ev
00000000001b0458	str	wzr, [sp, #0xbc]
00000000001b045c	ldr	x8, [x28, #0x8c8]
00000000001b0460	ldr	x9, [x28, #0x8c0]
00000000001b0464	sub	x8, x8, x9
00000000001b0468	lsr	x8, x8, #3
00000000001b046c	cmp	w8, #0x1
00000000001b0470	b.lt	0x1b06c4
00000000001b0474	add	x8, sp, #0x60
00000000001b0478	add	x20, x8, #0x10
00000000001b047c	add	x27, x28, #0x260
00000000001b0480	add	x9, sp, #0x8
00000000001b0484	add	x21, x9, #0x10
00000000001b0488	add	x22, x8, #0x28
00000000001b048c	add	x23, x9, #0x28
00000000001b0490	add	x24, x8, #0x40
00000000001b0494	add	x25, x9, #0x40
00000000001b0498	add	x8, sp, #0xc0
00000000001b049c	add	x26, x8, #0x8
00000000001b04a0	add	x8, x8, #0x48
00000000001b04a4	str	x8, [sp]
00000000001b04a8	mov	w19, #-0x1
00000000001b04ac	movi.2d	v0, #0xffffffffffffffff
00000000001b04b0	str	d0, [sp, #0x60]
00000000001b04b4	str	w19, [sp, #0x68]
00000000001b04b8	movi.2d	v0, #0000000000000000
00000000001b04bc	stp	q0, q0, [x20]
00000000001b04c0	stp	q0, q0, [x20, #0x20]
00000000001b04c4	str	xzr, [x20, #0x40]
00000000001b04c8	ldr	x8, [x28, #0x258]
00000000001b04cc	cmp	x8, #0x0
00000000001b04d0	csel	x0, x27, x8, eq
00000000001b04d4	ldr	x8, [x0, #0x558]
00000000001b04d8	ldr	x9, [x0, #0x550]
00000000001b04dc	sub	x8, x8, x9
00000000001b04e0	lsr	x8, x8, #3
00000000001b04e4	cmp	w8, #0x1
00000000001b04e8	b.lt	0x1b0534
00000000001b04ec	add	x8, sp, #0x8
00000000001b04f0	add	x1, sp, #0xbc
00000000001b04f4	mov	w2, #0x1
00000000001b04f8	bl	__ZNK15SNParentHydride19GetParentAtomLocantERKib
00000000001b04fc	ldr	x8, [sp, #0x8]
00000000001b0500	str	x8, [sp, #0x60]
00000000001b0504	ldr	w8, [sp, #0x10]
00000000001b0508	str	w8, [sp, #0x68]
00000000001b050c	mov	x0, x20
00000000001b0510	mov	x1, x21
00000000001b0514	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000001b0518	mov	x0, x22
00000000001b051c	mov	x1, x23
00000000001b0520	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000001b0524	mov	x0, x24
00000000001b0528	mov	x1, x25
00000000001b052c	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000001b0530	b	0x1b0578
00000000001b0534	add	x8, sp, #0x8
00000000001b0538	add	x1, sp, #0xbc
00000000001b053c	mov	x0, x28
00000000001b0540	bl	__ZNK13SNNamedObject13GetAtomLocantERKi
00000000001b0544	ldr	x8, [sp, #0x8]
00000000001b0548	str	x8, [sp, #0x60]
00000000001b054c	ldr	w8, [sp, #0x10]
00000000001b0550	str	w8, [sp, #0x68]
00000000001b0554	mov	x0, x20
00000000001b0558	mov	x1, x21
00000000001b055c	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000001b0560	mov	x0, x22
00000000001b0564	mov	x1, x23
00000000001b0568	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000001b056c	mov	x0, x24
00000000001b0570	mov	x1, x25
00000000001b0574	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000001b0578	add	x0, sp, #0x8
00000000001b057c	bl	__ZN8SNLocantD2Ev
00000000001b0580	ldr	w8, [sp, #0x60]
00000000001b0584	cmn	w8, #0x1
00000000001b0588	b.eq	0x1b0698
00000000001b058c	ldr	x8, [x28, #0x8c8]
00000000001b0590	ldr	x9, [x28, #0x8c0]
00000000001b0594	sub	x8, x8, x9
00000000001b0598	and	x8, x8, #0x7fffffff8
00000000001b059c	cmp	x8, #0x8
00000000001b05a0	b.ne	0x1b05bc
00000000001b05a4	ldr	x8, [x28]
00000000001b05a8	ldr	x8, [x8, #0x18]
00000000001b05ac	mov	x0, x28
00000000001b05b0	blr	x8
00000000001b05b4	cmp	w0, #0x0
00000000001b05b8	b.gt	0x1b0698
00000000001b05bc	add	x0, sp, #0x8
00000000001b05c0	adrp	x1, 1893 ; 0x915000
00000000001b05c4	add	x1, x1, #0x2f9 ; literal pool for: ""
00000000001b05c8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001b05cc	add	x1, sp, #0x8
00000000001b05d0	ldr	x0, [sp]
00000000001b05d4	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000001b05d8	mov	x0, x26
00000000001b05dc	bl	__ZNSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEE15__init_buf_ptrsB8ue170006Ev
00000000001b05e0	ldrsb	w8, [sp, #0x1f]
00000000001b05e4	tbz	w8, #0x1f, 0x1b05f0
00000000001b05e8	ldr	x0, [sp, #0x8]
00000000001b05ec	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001b05f0	ldr	w1, [sp, #0x60]
00000000001b05f4	add	x0, sp, #0xc0
00000000001b05f8	bl	0x888f80 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEi
00000000001b05fc	ldrb	w8, [sp, #0x87]
00000000001b0600	sxtb	w9, w8
00000000001b0604	ldp	x10, x11, [sp, #0x70]
00000000001b0608	cmp	w9, #0x0
00000000001b060c	csel	x1, x10, x20, lt
00000000001b0610	csel	x2, x11, x8, lt
00000000001b0614	add	x0, sp, #0xc0
00000000001b0618	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001b061c	add	x8, sp, #0x8
00000000001b0620	mov	x0, x26
00000000001b0624	bl	__ZNKSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEE3strEv
00000000001b0628	ldr	x8, [x28]
00000000001b062c	ldr	x8, [x8, #0xa8]
00000000001b0630	mov	x0, x28
00000000001b0634	blr	x8
00000000001b0638	mov	x19, x28
00000000001b063c	cmp	x0, x28
00000000001b0640	b.eq	0x1b065c
00000000001b0644	mov	x19, x0
00000000001b0648	ldr	x8, [x0]
00000000001b064c	ldr	x8, [x8, #0xa8]
00000000001b0650	blr	x8
00000000001b0654	cmp	x0, x19
00000000001b0658	b.ne	0x1b0644
00000000001b065c	ldr	w1, [sp, #0xbc]
00000000001b0660	mov	x0, x28
00000000001b0664	bl	__ZNK13SNNamedObject19GetTopParentAtomNumEi
00000000001b0668	ldr	x8, [x19, #0xcb8]
00000000001b066c	mov	w9, #0x18
00000000001b0670	smaddl	x19, w0, w9, x8
00000000001b0674	ldrsb	w8, [x19, #0x17]
00000000001b0678	tbz	w8, #0x1f, 0x1b0684
00000000001b067c	ldr	x0, [x19]
00000000001b0680	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001b0684	ldur	q0, [sp, #0x8]
00000000001b0688	ldr	x8, [sp, #0x18]
00000000001b068c	str	x8, [x19, #0x10]
00000000001b0690	str	q0, [x19]
00000000001b0694	mov	w19, #-0x1
00000000001b0698	add	x0, sp, #0x60
00000000001b069c	bl	__ZN8SNLocantD2Ev
00000000001b06a0	ldr	w8, [sp, #0xbc]
00000000001b06a4	add	w8, w8, #0x1
00000000001b06a8	str	w8, [sp, #0xbc]
00000000001b06ac	ldr	x9, [x28, #0x8c8]
00000000001b06b0	ldr	x10, [x28, #0x8c0]
00000000001b06b4	sub	x9, x9, x10
00000000001b06b8	lsr	x9, x9, #3
00000000001b06bc	cmp	w8, w9
00000000001b06c0	b.lt	0x1b04ac
00000000001b06c4	adrp	x20, 2088 ; 0x9d8000
00000000001b06c8	add	x20, x20, #0x6c8
00000000001b06cc	ldr	x8, [x20]
00000000001b06d0	str	x8, [sp, #0xc0]
00000000001b06d4	ldr	x9, [x20, #0x18]
00000000001b06d8	ldur	x8, [x8, #-0x18]
00000000001b06dc	add	x10, sp, #0xc0
00000000001b06e0	str	x9, [x10, x8]
00000000001b06e4	add	x19, x10, #0x8
00000000001b06e8	adrp	x8, 2088 ; 0x9d8000
00000000001b06ec	add	x8, x8, #0x750
00000000001b06f0	add	x8, x8, #0x10
00000000001b06f4	str	x8, [sp, #0xc8]
00000000001b06f8	ldrsb	w8, [sp, #0x11f]
00000000001b06fc	tbz	w8, #0x1f, 0x1b0708
00000000001b0700	ldr	x0, [sp, #0x108]
00000000001b0704	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001b0708	mov	x0, x19
00000000001b070c	bl	0x88904c ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEED2Ev
00000000001b0710	add	x1, x20, #0x8
00000000001b0714	add	x19, sp, #0xc0
00000000001b0718	add	x0, sp, #0xc0
00000000001b071c	bl	0x888f44 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEED2Ev
00000000001b0720	add	x0, x19, #0x70
00000000001b0724	bl	0x8891c0 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
00000000001b0728	add	sp, sp, #0x1d0
00000000001b072c	ldp	x29, x30, [sp, #0x50]
00000000001b0730	ldp	x20, x19, [sp, #0x40]
00000000001b0734	ldp	x22, x21, [sp, #0x30]
00000000001b0738	ldp	x24, x23, [sp, #0x20]
00000000001b073c	ldp	x26, x25, [sp, #0x10]
00000000001b0740	ldp	x28, x27, [sp], #0x60
00000000001b0744	ret
00000000001b0748	b	0x1b0764
00000000001b074c	b	0x1b0764
00000000001b0750	b	0x1b0764
00000000001b0754	b	0x1b0764
00000000001b0758	b	0x1b077c
00000000001b075c	b	0x1b077c
00000000001b0760	b	0x1b076c
00000000001b0764	mov	x19, x0
00000000001b0768	b	0x1b0790
00000000001b076c	mov	x19, x0
00000000001b0770	add	x0, sp, #0x8
00000000001b0774	bl	__ZN8SNLocantD2Ev
00000000001b0778	b	0x1b0790
00000000001b077c	mov	x19, x0
00000000001b0780	ldrsb	w8, [sp, #0x1f]
00000000001b0784	tbz	w8, #0x1f, 0x1b0790
00000000001b0788	ldr	x0, [sp, #0x8]
00000000001b078c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001b0790	add	x0, sp, #0x60
00000000001b0794	bl	__ZN8SNLocantD2Ev
00000000001b0798	add	x0, sp, #0xc0
00000000001b079c	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEED1Ev
00000000001b07a0	mov	x0, x19
00000000001b07a4	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `SNNamedObject::PrepareRingFusionMolecule(ccMolecule const&, ccSet const&, bool, bool, std::__1::vector<int, std::__1::allocator<int>>*, std::__1::vector<int, std::__1::allocator<int>>*, std::__1::vector<int, std::__1::allocator<int>>*, std::__1::vector<int, std::__1::allocator<int>>*, ccSet const*)`

- **符号原名**：`__ZN13SNNamedObject25PrepareRingFusionMoleculeERK10ccMoleculeRK5ccSetbbPNSt3__16vectorIiNS6_9allocatorIiEEEESB_SB_SB_PS4_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：219 行

```asm
00000000001ceafc	sub	sp, sp, #0x180
00000000001ceb00	stp	x28, x27, [sp, #0x120]
00000000001ceb04	stp	x26, x25, [sp, #0x130]
00000000001ceb08	stp	x24, x23, [sp, #0x140]
00000000001ceb0c	stp	x22, x21, [sp, #0x150]
00000000001ceb10	stp	x20, x19, [sp, #0x160]
00000000001ceb14	stp	x29, x30, [sp, #0x170]
00000000001ceb18	add	x29, sp, #0x170
00000000001ceb1c	mov	x22, x7
00000000001ceb20	mov	x23, x6
00000000001ceb24	mov	x24, x5
00000000001ceb28	mov	x25, x4
00000000001ceb2c	mov	x20, x3
00000000001ceb30	mov	x21, x2
00000000001ceb34	mov	x26, x1
00000000001ceb38	mov	x27, x0
00000000001ceb3c	ldr	x28, [x29, #0x10]
00000000001ceb40	mov	w0, #0x118
00000000001ceb44	bl	0x889298 ; symbol stub for: __Znwm
00000000001ceb48	mov	x19, x0
00000000001ceb4c	strb	wzr, [sp]
00000000001ceb50	mov	x1, x27
00000000001ceb54	mov	x2, x26
00000000001ceb58	mov	x3, x28
00000000001ceb5c	mov	x4, x25
00000000001ceb60	mov	x5, x24
00000000001ceb64	mov	x6, x23
00000000001ceb68	mov	x7, x22
00000000001ceb6c	bl	__ZN10ccMoleculeC1ERKS_RK5ccSetPS3_PNSt3__16vectorIiNS6_9allocatorIiEEEESB_SB_SB_b
00000000001ceb70	ldr	x8, [x19]
00000000001ceb74	ldr	x8, [x8, #0x130]
00000000001ceb78	mov	x0, x19
00000000001ceb7c	blr	x8
00000000001ceb80	cmp	w0, #0x1
00000000001ceb84	b.lt	0x1cebe8
00000000001ceb88	add	w23, w0, #0x1
00000000001ceb8c	sub	w22, w23, #0x2
00000000001ceb90	ldr	x8, [x19]
00000000001ceb94	ldr	x8, [x8, #0x190]
00000000001ceb98	mov	x0, x19
00000000001ceb9c	mov	x1, x22
00000000001ceba0	blr	x8
00000000001ceba4	ldr	w8, [x0, #0x30]
00000000001ceba8	cbz	w8, 0x1cebc4
00000000001cebac	ldr	x8, [x19]
00000000001cebb0	ldr	x8, [x8, #0x190]
00000000001cebb4	mov	x0, x19
00000000001cebb8	mov	x1, x22
00000000001cebbc	blr	x8
00000000001cebc0	str	wzr, [x0, #0x30]
00000000001cebc4	ldr	x8, [x19]
00000000001cebc8	ldr	x8, [x8, #0x190]
00000000001cebcc	mov	x0, x19
00000000001cebd0	mov	x1, x22
00000000001cebd4	blr	x8
00000000001cebd8	str	wzr, [x0, #0x3c]
00000000001cebdc	sub	w23, w23, #0x1
00000000001cebe0	cmp	w23, #0x1
00000000001cebe4	b.hi	0x1ceb8c
00000000001cebe8	tbz	w21, #0x0, 0x1cec34
00000000001cebec	ldr	x8, [x19]
00000000001cebf0	ldr	x8, [x8, #0x138]
00000000001cebf4	mov	x0, x19
00000000001cebf8	blr	x8
00000000001cebfc	cmp	w0, #0x1
00000000001cec00	b.lt	0x1ceda8
00000000001cec04	add	w20, w0, #0x1
00000000001cec08	mov	w21, #0x1
00000000001cec0c	sub	w1, w20, #0x2
00000000001cec10	ldr	x8, [x19]
00000000001cec14	ldr	x8, [x8, #0x1a0]
00000000001cec18	mov	x0, x19
00000000001cec1c	blr	x8
00000000001cec20	str	w21, [x0, #0x1c]
00000000001cec24	sub	w20, w20, #0x1
00000000001cec28	cmp	w20, #0x1
00000000001cec2c	b.hi	0x1cec0c
00000000001cec30	b	0x1ceda8
00000000001cec34	cbz	w20, 0x1ceda8
00000000001cec38	mov	x0, x19
00000000001cec3c	bl	__Z13ccGetRingInfoRK10ccMolecule
00000000001cec40	ldr	x8, [x0, #0x428]
00000000001cec44	ldr	x9, [x0, #0x420]
00000000001cec48	sub	x8, x8, x9
00000000001cec4c	and	x8, x8, #0x7fffffff8
00000000001cec50	cmp	x8, #0x8
00000000001cec54	b.ne	0x1ceda8
00000000001cec58	mov	x0, x19
00000000001cec5c	bl	__Z13ccGetRingInfoRK10ccMolecule
00000000001cec60	ldr	x8, [x0, #0x420]
00000000001cec64	ldr	x8, [x8]
00000000001cec68	add	x1, x8, #0x58
00000000001cec6c	sub	x0, x29, #0xb0
00000000001cec70	bl	__ZN5ccSetC1ERKS_
00000000001cec74	sub	x0, x29, #0xb0
00000000001cec78	mov	w1, #-0x1
00000000001cec7c	bl	__ZNK5ccSet7NextMemEi
00000000001cec80	mov	x20, x0
00000000001cec84	cmn	w20, #0x1
00000000001cec88	b.eq	0x1cecc0
00000000001cec8c	ldr	x8, [x19]
00000000001cec90	ldr	x8, [x8, #0x1a0]
00000000001cec94	mov	x0, x19
00000000001cec98	mov	x1, x20
00000000001cec9c	blr	x8
00000000001ceca0	ldr	w8, [x0, #0x1c]
00000000001ceca4	cmp	w8, #0x2
00000000001ceca8	b.eq	0x1ceda0
00000000001cecac	sub	x0, x29, #0xb0
00000000001cecb0	mov	x1, x20
00000000001cecb4	bl	__ZNK5ccSet7NextMemEi
00000000001cecb8	mov	x20, x0
00000000001cecbc	b	0x1cec84
00000000001cecc0	sub	x0, x29, #0xb0
00000000001cecc4	mov	w1, #-0x1
00000000001cecc8	bl	__ZNK5ccSet7NextMemEi
00000000001ceccc	mov	x20, x0
00000000001cecd0	mov	w22, #0x2
00000000001cecd4	cmn	w20, #0x1
00000000001cecd8	b.eq	0x1ceda0
00000000001cecdc	add	x0, sp, #0x60
00000000001cece0	mov	w1, #-0x1
00000000001cece4	bl	__ZN5ccSetC1Ei
00000000001cece8	add	x0, sp, #0x60
00000000001cecec	mov	x1, x20
00000000001cecf0	mov	w2, #0x1
00000000001cecf4	bl	__ZN5ccSet6SetMemEib
00000000001cecf8	add	x8, sp, #0x8
00000000001cecfc	add	x1, sp, #0x60
00000000001ced00	mov	x0, x19
00000000001ced04	bl	__Z10ccAlpha_BARK10ccMoleculeRK5ccSet
00000000001ced08	add	x0, sp, #0x8
00000000001ced0c	mov	w1, #-0x1
00000000001ced10	bl	__ZNK5ccSet7NextMemEi
00000000001ced14	mov	x21, x0
00000000001ced18	stur	w21, [x29, #-0xb4]
00000000001ced1c	ldr	x8, [x19]
00000000001ced20	cmn	w21, #0x1
00000000001ced24	b.eq	0x1ced60
00000000001ced28	ldr	x8, [x8, #0x190]
00000000001ced2c	mov	x0, x19
00000000001ced30	mov	x1, x21
00000000001ced34	blr	x8
00000000001ced38	sub	x1, x29, #0xb4
00000000001ced3c	mov	x0, x19
00000000001ced40	bl	__Z22ccNumImplicitHydrogensRK10ccMoleculeRKi
00000000001ced44	cmp	w0, #0x1
00000000001ced48	b.lt	0x1ced74
00000000001ced4c	ldur	w1, [x29, #-0xb4]
00000000001ced50	add	x0, sp, #0x8
00000000001ced54	bl	__ZNK5ccSet7NextMemEi
00000000001ced58	mov	x21, x0
00000000001ced5c	b	0x1ced18
00000000001ced60	ldr	x8, [x8, #0x1a0]
00000000001ced64	mov	x0, x19
00000000001ced68	mov	x1, x20
00000000001ced6c	blr	x8
00000000001ced70	str	w22, [x0, #0x1c]
00000000001ced74	add	x0, sp, #0x8
00000000001ced78	bl	__ZN5ccSetD1Ev
00000000001ced7c	add	x0, sp, #0x60
00000000001ced80	bl	__ZN5ccSetD1Ev
00000000001ced84	cmn	w21, #0x1
00000000001ced88	b.eq	0x1ceda0
00000000001ced8c	sub	x0, x29, #0xb0
00000000001ced90	mov	x1, x20
00000000001ced94	bl	__ZNK5ccSet7NextMemEi
00000000001ced98	mov	x20, x0
00000000001ced9c	b	0x1cecd4
00000000001ceda0	sub	x0, x29, #0xb0
00000000001ceda4	bl	__ZN5ccSetD1Ev
00000000001ceda8	ldr	x8, [x19]
00000000001cedac	ldr	x8, [x8, #0x28]
00000000001cedb0	mov	x0, x19
00000000001cedb4	blr	x8
00000000001cedb8	mov	x0, x19
00000000001cedbc	ldp	x29, x30, [sp, #0x170]
00000000001cedc0	ldp	x20, x19, [sp, #0x160]
00000000001cedc4	ldp	x22, x21, [sp, #0x150]
00000000001cedc8	ldp	x24, x23, [sp, #0x140]
00000000001cedcc	ldp	x26, x25, [sp, #0x130]
00000000001cedd0	ldp	x28, x27, [sp, #0x120]
00000000001cedd4	add	sp, sp, #0x180
00000000001cedd8	ret
00000000001ceddc	b	0x1cee1c
00000000001cede0	b	0x1cee4c
00000000001cede4	b	0x1cee4c
00000000001cede8	b	0x1cee4c
00000000001cedec	b	0x1cee1c
00000000001cedf0	b	0x1cee4c
00000000001cedf4	b	0x1cedf8
00000000001cedf8	mov	x20, x0
00000000001cedfc	b	0x1cee38
00000000001cee00	b	0x1cee1c
00000000001cee04	b	0x1cee4c
00000000001cee08	mov	x20, x0
00000000001cee0c	mov	x0, x19
00000000001cee10	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001cee14	b	0x1cee60
00000000001cee18	b	0x1cee2c
00000000001cee1c	mov	x20, x0
00000000001cee20	b	0x1cee40
00000000001cee24	b	0x1cee4c
00000000001cee28	b	0x1cee2c
00000000001cee2c	mov	x20, x0
00000000001cee30	add	x0, sp, #0x8
00000000001cee34	bl	__ZN5ccSetD1Ev
00000000001cee38	add	x0, sp, #0x60
00000000001cee3c	bl	__ZN5ccSetD1Ev
00000000001cee40	sub	x0, x29, #0xb0
00000000001cee44	bl	__ZN5ccSetD1Ev
00000000001cee48	b	0x1cee50
00000000001cee4c	mov	x20, x0
00000000001cee50	ldr	x8, [x19]
00000000001cee54	ldr	x8, [x8, #0x8]
00000000001cee58	mov	x0, x19
00000000001cee5c	blr	x8
00000000001cee60	mov	x0, x20
00000000001cee64	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `SNNamedObject::Destroy(bool)`

- **符号原名**：`__ZN13SNNamedObject7DestroyEb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：180 行

```asm
0000000000190678	stp	x22, x21, [sp, #-0x30]!
000000000019067c	stp	x20, x19, [sp, #0x10]
0000000000190680	stp	x29, x30, [sp, #0x20]
0000000000190684	add	x29, sp, #0x20
0000000000190688	mov	x20, x1
000000000019068c	mov	x19, x0
0000000000190690	ldr	x0, [x0, #0x258]
0000000000190694	cbz	x0, 0x1906a4
0000000000190698	ldr	x8, [x0]
000000000019069c	ldr	x8, [x8, #0x8]
00000000001906a0	blr	x8
00000000001906a4	str	xzr, [x19, #0x258]
00000000001906a8	ldr	x0, [x19, #0xc40]
00000000001906ac	cbz	x0, 0x1906bc
00000000001906b0	ldr	x8, [x0]
00000000001906b4	ldr	x8, [x8, #0x8]
00000000001906b8	blr	x8
00000000001906bc	str	xzr, [x19, #0xc40]
00000000001906c0	add	x0, x19, #0xa10
00000000001906c4	bl	__Z13DeleteAndNullI11ccStereoCIPEvRPT_
00000000001906c8	ldr	x0, [x19, #0x958]
00000000001906cc	cbz	x0, 0x1906dc
00000000001906d0	ldr	x8, [x0]
00000000001906d4	ldr	x8, [x8, #0x8]
00000000001906d8	blr	x8
00000000001906dc	str	xzr, [x19, #0x958]
00000000001906e0	ldr	x0, [x19, #0xc48]
00000000001906e4	cbz	x0, 0x1906f4
00000000001906e8	ldr	x8, [x0]
00000000001906ec	ldr	x8, [x8, #0x8]
00000000001906f0	blr	x8
00000000001906f4	str	xzr, [x19, #0xc48]
00000000001906f8	cbz	w20, 0x190938
00000000001906fc	strb	wzr, [x19, #0xa18]
0000000000190700	strb	wzr, [x19, #0x250]
0000000000190704	strh	wzr, [x19, #0x120]
0000000000190708	strb	wzr, [x19, #0x122]
000000000019070c	strb	wzr, [x19, #0x40]
0000000000190710	mov	x8, #0x100000000000000
0000000000190714	str	x8, [x19, #0xb50]
0000000000190718	mov	w8, #0x100
000000000019071c	strh	w8, [x19, #0xcb0]
0000000000190720	strb	wzr, [x19, #0xcb2]
0000000000190724	strb	wzr, [x19, #0x1d8]
0000000000190728	add	x0, x19, #0x78
000000000019072c	strb	wzr, [x19, #0x38]
0000000000190730	adrp	x20, 1925 ; 0x915000
0000000000190734	add	x20, x20, #0x2f9 ; literal pool for: ""
0000000000190738	mov	x1, x20
000000000019073c	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
0000000000190740	add	x0, x19, #0xb58
0000000000190744	mov	x1, x20
0000000000190748	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
000000000019074c	add	x0, x19, #0xb88
0000000000190750	mov	x1, x20
0000000000190754	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
0000000000190758	add	x0, x19, #0x60
000000000019075c	mov	x1, x20
0000000000190760	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
0000000000190764	add	x0, x19, #0xc0
0000000000190768	mov	x1, x20
000000000019076c	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
0000000000190770	add	x0, x19, #0xd8
0000000000190774	mov	x1, x20
0000000000190778	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
000000000019077c	add	x0, x19, #0xa8
0000000000190780	mov	x1, x20
0000000000190784	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
0000000000190788	add	x0, x19, #0xf0
000000000019078c	mov	x1, x20
0000000000190790	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
0000000000190794	add	x0, x19, #0xbd0
0000000000190798	mov	x1, x20
000000000019079c	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
00000000001907a0	add	x0, x19, #0x48
00000000001907a4	mov	x1, x20
00000000001907a8	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
00000000001907ac	add	x0, x19, #0x90
00000000001907b0	mov	x1, x20
00000000001907b4	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
00000000001907b8	add	x0, x19, #0xba0
00000000001907bc	mov	x1, x20
00000000001907c0	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
00000000001907c4	add	x0, x19, #0xb70
00000000001907c8	mov	x1, x20
00000000001907cc	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
00000000001907d0	add	x0, x19, #0xa20
00000000001907d4	mov	x1, x20
00000000001907d8	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
00000000001907dc	add	x0, x19, #0xbb8
00000000001907e0	mov	x1, x20
00000000001907e4	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
00000000001907e8	add	x0, x19, #0xc98
00000000001907ec	add	x20, x19, #0xca0
00000000001907f0	ldr	x1, [x19, #0xca0]
00000000001907f4	bl	__ZNSt3__16__treeINS_12__value_typeIi5ccSetEENS_19__map_value_compareIiS3_NS_4lessIiEELb1EEENS_9allocatorIS3_EEE7destroyEPNS_11__tree_nodeIS3_PvEE
00000000001907f8	str	x20, [x19, #0xc98]
00000000001907fc	str	xzr, [x19, #0xca8]
0000000000190800	str	xzr, [x19, #0xca0]
0000000000190804	add	x0, x19, #0xc80
0000000000190808	add	x20, x19, #0xc88
000000000019080c	ldr	x1, [x19, #0xc88]
0000000000190810	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000190814	str	x20, [x19, #0xc80]
0000000000190818	str	xzr, [x19, #0xc90]
000000000019081c	str	xzr, [x19, #0xc88]
0000000000190820	add	x0, x19, #0xb18
0000000000190824	add	x20, x19, #0xb20
0000000000190828	ldr	x1, [x19, #0xb20]
000000000019082c	bl	__ZNSt3__16__treeINS_12__value_typeIi13ccCIPBondTypeEENS_19__map_value_compareIiS3_NS_4lessIiEELb1EEENS_9allocatorIS3_EEE7destroyEPNS_11__tree_nodeIS3_PvEE
0000000000190830	str	x20, [x19, #0xb18]
0000000000190834	str	xzr, [x19, #0xb28]
0000000000190838	str	xzr, [x19, #0xb20]
000000000019083c	add	x0, x19, #0xc68
0000000000190840	add	x20, x19, #0xc70
0000000000190844	ldr	x1, [x19, #0xc70]
0000000000190848	bl	__ZNSt3__16__treeINS_12__value_typeI8SNLocant22SNFunctionalGroupMatchEENS_19__map_value_compareIS2_S4_NS_4lessIS2_EELb1EEENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
000000000019084c	str	x20, [x19, #0xc68]
0000000000190850	str	xzr, [x19, #0xc78]
0000000000190854	add	x0, x19, #0x960
0000000000190858	str	xzr, [x19, #0xc70]
000000000019085c	bl	__ZN5ccSet5clearEv
0000000000190860	add	x0, x19, #0x9b8
0000000000190864	bl	__ZN5ccSet5clearEv
0000000000190868	ldr	w8, [x19, #0x210]
000000000019086c	cbz	w8, 0x190898
0000000000190870	ldr	x20, [x19, #0x1f8]
0000000000190874	mov	w21, #0x58
0000000000190878	mov	x0, x20
000000000019087c	bl	__ZN5ccSet5clearEv
0000000000190880	add	x20, x20, #0x58
0000000000190884	ldr	x8, [x19, #0x1f8]
0000000000190888	ldrsw	x9, [x19, #0x210]
000000000019088c	smaddl	x8, w9, w21, x8
0000000000190890	cmp	x20, x8
0000000000190894	b.ne	0x190878
0000000000190898	ldr	w8, [x19, #0x248]
000000000019089c	cbz	w8, 0x1908c8
00000000001908a0	ldr	x20, [x19, #0x230]
00000000001908a4	mov	w21, #0x58
00000000001908a8	mov	x0, x20
00000000001908ac	bl	__ZN5ccSet5clearEv
00000000001908b0	add	x20, x20, #0x58
00000000001908b4	ldr	x8, [x19, #0x230]
00000000001908b8	ldrsw	x9, [x19, #0x248]
00000000001908bc	smaddl	x8, w9, w21, x8
00000000001908c0	cmp	x20, x8
00000000001908c4	b.ne	0x1908a8
00000000001908c8	add	x0, x19, #0xa38
00000000001908cc	bl	__ZN5ccSet5clearEv
00000000001908d0	add	x0, x19, #0xa90
00000000001908d4	bl	__ZN5ccSet5clearEv
00000000001908d8	add	x0, x19, #0xae8
00000000001908dc	add	x20, x19, #0xaf0
00000000001908e0	ldr	x1, [x19, #0xaf0]
00000000001908e4	bl	__ZNSt3__16__treeINS_12__value_typeIi13ccCIPAtomTypeEENS_19__map_value_compareIiS3_NS_4lessIiEELb1EEENS_9allocatorIS3_EEE7destroyEPNS_11__tree_nodeIS3_PvEE
00000000001908e8	str	x20, [x19, #0xae8]
00000000001908ec	str	xzr, [x19, #0xaf8]
00000000001908f0	str	xzr, [x19, #0xaf0]
00000000001908f4	add	x0, x19, #0xb00
00000000001908f8	add	x20, x19, #0xb08
00000000001908fc	ldr	x1, [x19, #0xb08]
0000000000190900	bl	__ZNSt3__16__treeINS_12__value_typeIi13ccCIPBondTypeEENS_19__map_value_compareIiS3_NS_4lessIiEELb1EEENS_9allocatorIS3_EEE7destroyEPNS_11__tree_nodeIS3_PvEE
0000000000190904	str	x20, [x19, #0xb00]
0000000000190908	str	xzr, [x19, #0xb10]
000000000019090c	str	xzr, [x19, #0xb08]
0000000000190910	add	x0, x19, #0xb30
0000000000190914	add	x20, x19, #0xb38
0000000000190918	ldr	x1, [x19, #0xb38]
000000000019091c	bl	__ZNSt3__16__treeINS_12__value_typeIi20ccEnhancedStereoTypeEENS_19__map_value_compareIiS3_NS_4lessIiEELb1EEENS_9allocatorIS3_EEE7destroyEPNS_11__tree_nodeIS3_PvEE
0000000000190920	str	x20, [x19, #0xb30]
0000000000190924	str	xzr, [x19, #0xb40]
0000000000190928	add	x0, x19, #0x128
000000000019092c	str	xzr, [x19, #0xb38]
0000000000190930	bl	__ZN5ccSet5clearEv
0000000000190934	str	wzr, [x19, #0x44]
0000000000190938	ldp	x29, x30, [sp, #0x20]
000000000019093c	ldp	x20, x19, [sp, #0x10]
0000000000190940	ldp	x22, x21, [sp], #0x30
0000000000190944	ret
```

### `SNNamedObject::IsolateBaseGroup()`

- **符号原名**：`__ZN13SNNamedObject16IsolateBaseGroupEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：161 行

```asm
00000000001bce9c	stp	x28, x27, [sp, #-0x40]!
00000000001bcea0	stp	x22, x21, [sp, #0x10]
00000000001bcea4	stp	x20, x19, [sp, #0x20]
00000000001bcea8	stp	x29, x30, [sp, #0x30]
00000000001bceac	add	x29, sp, #0x30
00000000001bceb0	sub	sp, sp, #0x1c0
00000000001bceb4	ldrb	w8, [x0, #0x120]
00000000001bceb8	cbnz	w8, 0x1bd090
00000000001bcebc	mov	x19, x0
00000000001bcec0	ldr	x8, [x0, #0x258]
00000000001bcec4	cbnz	x8, 0x1bd090
00000000001bcec8	add	x1, x19, #0x38
00000000001bcecc	mov	x0, x19
00000000001bced0	mov	w2, #0x0
00000000001bced4	bl	__ZN19SNNamedObjectFinder17IdentifyBaseGroupEP13SNNamedObjectRbb
00000000001bced8	str	x0, [x19, #0x258]
00000000001bcedc	add	x22, x19, #0x260
00000000001bcee0	cmp	x0, #0x0
00000000001bcee4	csel	x0, x22, x0, eq
00000000001bcee8	ldr	x8, [x0]
00000000001bceec	ldr	x8, [x8, #0xc8]
00000000001bcef0	blr	x8
00000000001bcef4	cbz	w0, 0x1bd090
00000000001bcef8	ldr	x8, [x19, #0x258]
00000000001bcefc	cmp	x8, #0x0
00000000001bcf00	csel	x0, x22, x8, eq
00000000001bcf04	ldr	x8, [x0]
00000000001bcf08	ldr	x8, [x8, #0xe8]
00000000001bcf0c	blr	x8
00000000001bcf10	mov	x20, x0
00000000001bcf14	ldr	x8, [x19, #0x258]
00000000001bcf18	cmp	x8, #0x0
00000000001bcf1c	csel	x0, x22, x8, eq
00000000001bcf20	ldr	x8, [x0]
00000000001bcf24	ldr	x8, [x8, #0xe8]
00000000001bcf28	blr	x8
00000000001bcf2c	mov	x0, x20
00000000001bcf30	mov	w1, #-0x1
00000000001bcf34	bl	__ZNK5ccSet7NextMemEi
00000000001bcf38	cmn	w0, #0x1
00000000001bcf3c	b.eq	0x1bd090
00000000001bcf40	mov	x20, x0
00000000001bcf44	add	x21, x19, #0x7e0
00000000001bcf48	mov	x0, x21
00000000001bcf4c	mov	w1, #0x0
00000000001bcf50	bl	__ZNK10ccMolecule11GetRingInfoEN10ccRingInfo14PerceptionTypeE
00000000001bcf54	sub	x8, x29, #0x88
00000000001bcf58	mov	x1, x20
00000000001bcf5c	bl	__ZNK10ccRingInfo15GetRBlocksAtomsEi
00000000001bcf60	ldr	x8, [x19, #0x258]
00000000001bcf64	cmp	x8, #0x0
00000000001bcf68	csel	x8, x22, x8, eq
00000000001bcf6c	add	x0, x8, #0x308
00000000001bcf70	sub	x8, x29, #0xe0
00000000001bcf74	sub	x1, x29, #0x88
00000000001bcf78	bl	__ZNK5ccSetmiERKS_
00000000001bcf7c	add	x8, sp, #0x8
00000000001bcf80	sub	x1, x29, #0x88
00000000001bcf84	mov	x0, x21
00000000001bcf88	bl	__Z10ccAlpha_AARK10ccMoleculeRK5ccSet
00000000001bcf8c	add	x8, sp, #0x60
00000000001bcf90	add	x0, sp, #0x8
00000000001bcf94	sub	x1, x29, #0x88
00000000001bcf98	bl	__ZNK5ccSetmiERKS_
00000000001bcf9c	add	x8, sp, #0xb8
00000000001bcfa0	add	x0, sp, #0x60
00000000001bcfa4	sub	x1, x29, #0xe0
00000000001bcfa8	bl	__ZNK5ccSetanERKS_
00000000001bcfac	add	x0, sp, #0x60
00000000001bcfb0	bl	__ZN5ccSetD1Ev
00000000001bcfb4	add	x0, sp, #0x8
00000000001bcfb8	bl	__ZN5ccSetD1Ev
00000000001bcfbc	add	x0, sp, #0xb8
00000000001bcfc0	mov	w1, #-0x1
00000000001bcfc4	bl	__ZNK5ccSet7NextMemEi
00000000001bcfc8	str	w0, [sp, #0x4]
00000000001bcfcc	cmn	w0, #0x1
00000000001bcfd0	b.eq	0x1bd04c
00000000001bcfd4	add	x8, sp, #0x8
00000000001bcfd8	add	x1, sp, #0x4
00000000001bcfdc	mov	x0, x21
00000000001bcfe0	bl	__Z10ccAlpha_AARK10ccMoleculeRKi
00000000001bcfe4	add	x8, sp, #0x60
00000000001bcfe8	add	x0, sp, #0x8
00000000001bcfec	sub	x1, x29, #0x88
00000000001bcff0	bl	__ZNK5ccSetanERKS_
00000000001bcff4	add	x0, sp, #0x8
00000000001bcff8	bl	__ZN5ccSetD1Ev
00000000001bcffc	ldr	w0, [sp, #0xb4]
00000000001bd000	tbz	w0, #0x1f, 0x1bd010
00000000001bd004	add	x0, sp, #0x60
00000000001bd008	bl	__ZNK5ccSet14CountTotalBitsEv
00000000001bd00c	str	w0, [sp, #0xb4]
00000000001bd010	cmp	w0, #0x1
00000000001bd014	b.ne	0x1bd034
00000000001bd018	add	x0, sp, #0x60
00000000001bd01c	mov	w1, #-0x1
00000000001bd020	bl	__ZNK5ccSet7NextMemEi
00000000001bd024	mov	x1, x0
00000000001bd028	ldr	w2, [sp, #0x4]
00000000001bd02c	mov	x0, x21
00000000001bd030	bl	__Z10ccFindBondRK10ccMoleculeii
00000000001bd034	add	x0, sp, #0x60
00000000001bd038	bl	__ZN5ccSetD1Ev
00000000001bd03c	ldr	w1, [sp, #0x4]
00000000001bd040	add	x0, sp, #0xb8
00000000001bd044	bl	__ZNK5ccSet7NextMemEi
00000000001bd048	b	0x1bcfc8
00000000001bd04c	add	x0, sp, #0xb8
00000000001bd050	bl	__ZN5ccSetD1Ev
00000000001bd054	sub	x0, x29, #0xe0
00000000001bd058	bl	__ZN5ccSetD1Ev
00000000001bd05c	sub	x0, x29, #0x88
00000000001bd060	bl	__ZN5ccSetD1Ev
00000000001bd064	ldr	x8, [x19, #0x258]
00000000001bd068	cmp	x8, #0x0
00000000001bd06c	csel	x0, x22, x8, eq
00000000001bd070	ldr	x8, [x0]
00000000001bd074	ldr	x8, [x8, #0xe8]
00000000001bd078	blr	x8
00000000001bd07c	mov	x1, x20
00000000001bd080	bl	__ZNK5ccSet7NextMemEi
00000000001bd084	mov	x20, x0
00000000001bd088	cmn	w0, #0x1
00000000001bd08c	b.ne	0x1bcf48
00000000001bd090	add	sp, sp, #0x1c0
00000000001bd094	ldp	x29, x30, [sp, #0x30]
00000000001bd098	ldp	x20, x19, [sp, #0x20]
00000000001bd09c	ldp	x22, x21, [sp, #0x10]
00000000001bd0a0	ldp	x28, x27, [sp], #0x40
00000000001bd0a4	ret
00000000001bd0a8	b	0x1bd0fc
00000000001bd0ac	mov	x19, x0
00000000001bd0b0	add	x0, sp, #0x60
00000000001bd0b4	bl	__ZN5ccSetD1Ev
00000000001bd0b8	b	0x1bd0c0
00000000001bd0bc	mov	x19, x0
00000000001bd0c0	add	x0, sp, #0x8
00000000001bd0c4	b	0x1bd104
00000000001bd0c8	mov	x19, x0
00000000001bd0cc	b	0x1bd108
00000000001bd0d0	mov	x19, x0
00000000001bd0d4	b	0x1bd110
00000000001bd0d8	b	0x1bd0e0
00000000001bd0dc	b	0x1bd0fc
00000000001bd0e0	mov	x19, x0
00000000001bd0e4	add	x0, sp, #0x60
00000000001bd0e8	b	0x1bd0f4
00000000001bd0ec	mov	x19, x0
00000000001bd0f0	add	x0, sp, #0x8
00000000001bd0f4	bl	__ZN5ccSetD1Ev
00000000001bd0f8	b	0x1bd100
00000000001bd0fc	mov	x19, x0
00000000001bd100	add	x0, sp, #0xb8
00000000001bd104	bl	__ZN5ccSetD1Ev
00000000001bd108	sub	x0, x29, #0xe0
00000000001bd10c	bl	__ZN5ccSetD1Ev
00000000001bd110	sub	x0, x29, #0x88
00000000001bd114	bl	__ZN5ccSetD1Ev
00000000001bd118	mov	x0, x19
00000000001bd11c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `SNNamedObject::GetSubValencesCount() const`

- **符号原名**：`__ZNK13SNNamedObject19GetSubValencesCountEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：161 行

```asm
00000000001c5f88	sub	sp, sp, #0x160
00000000001c5f8c	stp	x26, x25, [sp, #0x110]
00000000001c5f90	stp	x24, x23, [sp, #0x120]
00000000001c5f94	stp	x22, x21, [sp, #0x130]
00000000001c5f98	stp	x20, x19, [sp, #0x140]
00000000001c5f9c	stp	x29, x30, [sp, #0x150]
00000000001c5fa0	add	x29, sp, #0x150
00000000001c5fa4	mov	x19, x0
00000000001c5fa8	ldr	x8, [x0]
00000000001c5fac	ldr	x8, [x8, #0x20]
00000000001c5fb0	blr	x8
00000000001c5fb4	mov	x20, x0
00000000001c5fb8	ldr	x8, [x19, #0x258]
00000000001c5fbc	add	x23, x19, #0x260
00000000001c5fc0	cmp	x8, #0x0
00000000001c5fc4	csel	x22, x23, x8, eq
00000000001c5fc8	ldrb	w8, [x22, #0x531]
00000000001c5fcc	cbnz	w8, 0x1c5fd8
00000000001c5fd0	mov	x0, x22
00000000001c5fd4	bl	__ZNK15SNParentHydride16FindSubstituentsEv
00000000001c5fd8	mov	w21, #0x0
00000000001c5fdc	ldr	x24, [x22, #0x538]
00000000001c5fe0	ldr	x8, [x19, #0x258]
00000000001c5fe4	cmp	x8, #0x0
00000000001c5fe8	csel	x22, x23, x8, eq
00000000001c5fec	ldrb	w8, [x22, #0x531]
00000000001c5ff0	cbnz	w8, 0x1c5ffc
00000000001c5ff4	mov	x0, x22
00000000001c5ff8	bl	__ZNK15SNParentHydride16FindSubstituentsEv
00000000001c5ffc	add	x8, x22, #0x540
00000000001c6000	cmp	x24, x8
00000000001c6004	b.eq	0x1c619c
00000000001c6008	ldr	x25, [x24, #0x28]
00000000001c600c	ldr	x8, [x24, #0x30]
00000000001c6010	cmp	x25, x8
00000000001c6014	b.eq	0x1c616c
00000000001c6018	sub	x0, x29, #0xa0
00000000001c601c	mov	w1, #-0x1
00000000001c6020	bl	__ZN5ccSetC1Ei
00000000001c6024	ldr	x0, [x25]
00000000001c6028	ldr	x8, [x0]
00000000001c602c	ldr	x8, [x8, #0x220]
00000000001c6030	blr	x8
00000000001c6034	mov	x22, x0
00000000001c6038	ldr	x0, [x25]
00000000001c603c	ldr	x8, [x0]
00000000001c6040	ldr	x8, [x8, #0x220]
00000000001c6044	blr	x8
00000000001c6048	mov	x0, x22
00000000001c604c	mov	w1, #-0x1
00000000001c6050	bl	__ZNK5ccSet7NextMemEi
00000000001c6054	stur	w0, [x29, #-0x44]
00000000001c6058	cmn	w0, #0x1
00000000001c605c	b.eq	0x1c60a0
00000000001c6060	ldr	x0, [x25]
00000000001c6064	ldr	x8, [x0]
00000000001c6068	ldr	x8, [x8, #0x58]
00000000001c606c	sub	x1, x29, #0x44
00000000001c6070	blr	x8
00000000001c6074	mov	x1, x0
00000000001c6078	sub	x0, x29, #0xa0
00000000001c607c	mov	w2, #0x1
00000000001c6080	bl	__ZN5ccSet6SetMemEib
00000000001c6084	ldr	x0, [x25]
00000000001c6088	ldr	x8, [x0]
00000000001c608c	ldr	x8, [x8, #0x220]
00000000001c6090	blr	x8
00000000001c6094	ldur	w1, [x29, #-0x44]
00000000001c6098	bl	__ZNK5ccSet7NextMemEi
00000000001c609c	b	0x1c6054
00000000001c60a0	ldr	x0, [x25]
00000000001c60a4	ldr	x8, [x0]
00000000001c60a8	ldr	x8, [x8, #0x208]
00000000001c60ac	blr	x8
00000000001c60b0	mov	x1, x0
00000000001c60b4	mov	x8, sp
00000000001c60b8	sub	x0, x29, #0xa0
00000000001c60bc	bl	__ZNK5ccSetplERKS_
00000000001c60c0	add	x8, sp, #0x58
00000000001c60c4	mov	x1, sp
00000000001c60c8	mov	x0, x20
00000000001c60cc	bl	__Z14ccJoiningBondsRK10ccMoleculeRK5ccSet
00000000001c60d0	mov	x0, sp
00000000001c60d4	bl	__ZN5ccSetD1Ev
00000000001c60d8	ldr	x0, [x25]
00000000001c60dc	ldr	x8, [x0]
00000000001c60e0	ldr	x8, [x8, #0x208]
00000000001c60e4	blr	x8
00000000001c60e8	mov	x1, x0
00000000001c60ec	mov	x8, sp
00000000001c60f0	mov	x0, x20
00000000001c60f4	bl	__Z10ccAlpha_ABRK10ccMoleculeRK5ccSet
00000000001c60f8	add	x0, sp, #0x58
00000000001c60fc	mov	x1, sp
00000000001c6100	bl	__ZN5ccSetaNERKS_
00000000001c6104	mov	x0, sp
00000000001c6108	bl	__ZN5ccSetD1Ev
00000000001c610c	add	x0, sp, #0x58
00000000001c6110	mov	w1, #-0x1
00000000001c6114	bl	__ZNK5ccSet7NextMemEi
00000000001c6118	mov	x1, x0
00000000001c611c	stur	w1, [x29, #-0x44]
00000000001c6120	cmn	w1, #0x1
00000000001c6124	b.eq	0x1c6154
00000000001c6128	ldr	x8, [x20]
00000000001c612c	ldr	x8, [x8, #0x1a8]
00000000001c6130	mov	x0, x20
00000000001c6134	blr	x8
00000000001c6138	ldr	w22, [x0, #0x1c]
00000000001c613c	ldur	w1, [x29, #-0x44]
00000000001c6140	add	x0, sp, #0x58
00000000001c6144	bl	__ZNK5ccSet7NextMemEi
00000000001c6148	mov	x1, x0
00000000001c614c	add	w21, w22, w21
00000000001c6150	b	0x1c611c
00000000001c6154	add	x0, sp, #0x58
00000000001c6158	bl	__ZN5ccSetD1Ev
00000000001c615c	sub	x0, x29, #0xa0
00000000001c6160	bl	__ZN5ccSetD1Ev
00000000001c6164	add	x25, x25, #0x8
00000000001c6168	b	0x1c600c
00000000001c616c	ldr	x8, [x24, #0x8]
00000000001c6170	cbz	x8, 0x1c6184
00000000001c6174	mov	x24, x8
00000000001c6178	ldr	x8, [x8]
00000000001c617c	cbnz	x8, 0x1c6174
00000000001c6180	b	0x1c5fe0
00000000001c6184	mov	x8, x24
00000000001c6188	ldr	x24, [x24, #0x10]
00000000001c618c	ldr	x9, [x24]
00000000001c6190	cmp	x9, x8
00000000001c6194	b.ne	0x1c6184
00000000001c6198	b	0x1c5fe0
00000000001c619c	mov	x0, x21
00000000001c61a0	ldp	x29, x30, [sp, #0x150]
00000000001c61a4	ldp	x20, x19, [sp, #0x140]
00000000001c61a8	ldp	x22, x21, [sp, #0x130]
00000000001c61ac	ldp	x24, x23, [sp, #0x120]
00000000001c61b0	ldp	x26, x25, [sp, #0x110]
00000000001c61b4	add	sp, sp, #0x160
00000000001c61b8	ret
00000000001c61bc	b	0x1c61e8
00000000001c61c0	mov	x19, x0
00000000001c61c4	mov	x0, sp
00000000001c61c8	bl	__ZN5ccSetD1Ev
00000000001c61cc	b	0x1c61ec
00000000001c61d0	mov	x19, x0
00000000001c61d4	mov	x0, sp
00000000001c61d8	b	0x1c61f0
00000000001c61dc	b	0x1c61e8
00000000001c61e0	b	0x1c61f8
00000000001c61e4	b	0x1c61f8
00000000001c61e8	mov	x19, x0
00000000001c61ec	add	x0, sp, #0x58
00000000001c61f0	bl	__ZN5ccSetD1Ev
00000000001c61f4	b	0x1c61fc
00000000001c61f8	mov	x19, x0
00000000001c61fc	sub	x0, x29, #0xa0
00000000001c6200	bl	__ZN5ccSetD1Ev
00000000001c6204	mov	x0, x19
00000000001c6208	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `SNNamedObject::~SNNamedObject()`

- **符号原名**：`__ZN13SNNamedObjectD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：142 行

```asm
0000000000190440	sub	sp, sp, #0x30
0000000000190444	stp	x20, x19, [sp, #0x10]
0000000000190448	stp	x29, x30, [sp, #0x20]
000000000019044c	add	x29, sp, #0x20
0000000000190450	mov	x19, x0
0000000000190454	adrp	x8, 2098 ; 0x9c2000
0000000000190458	add	x8, x8, #0x4d8
000000000019045c	str	x8, [x0]
0000000000190460	mov	w1, #0x0
0000000000190464	bl	__ZN13SNNamedObject7DestroyEb
0000000000190468	add	x8, x19, #0xcb8
000000000019046c	str	x8, [sp, #0x8]
0000000000190470	add	x0, sp, #0x8
0000000000190474	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
0000000000190478	add	x0, x19, #0xc98
000000000019047c	ldr	x1, [x19, #0xca0]
0000000000190480	bl	__ZNSt3__16__treeINS_12__value_typeIi5ccSetEENS_19__map_value_compareIiS3_NS_4lessIiEELb1EEENS_9allocatorIS3_EEE7destroyEPNS_11__tree_nodeIS3_PvEE
0000000000190484	add	x0, x19, #0xc80
0000000000190488	ldr	x1, [x19, #0xc88]
000000000019048c	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000190490	add	x0, x19, #0xc68
0000000000190494	ldr	x1, [x19, #0xc70]
0000000000190498	bl	__ZNSt3__16__treeINS_12__value_typeI8SNLocant22SNFunctionalGroupMatchEENS_19__map_value_compareIS2_S4_NS_4lessIS2_EELb1EEENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
000000000019049c	add	x0, x19, #0xc50
00000000001904a0	bl	__ZNSt3__110__list_impIP15SNParentHydrideNS_9allocatorIS2_EEE5clearEv
00000000001904a4	add	x0, x19, #0xbe8
00000000001904a8	bl	__ZN5ccSetD1Ev
00000000001904ac	ldrsb	w8, [x19, #0xbe7]
00000000001904b0	tbz	w8, #0x1f, 0x1904bc
00000000001904b4	ldr	x0, [x19, #0xbd0]
00000000001904b8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001904bc	ldrsb	w8, [x19, #0xbcf]
00000000001904c0	tbz	w8, #0x1f, 0x1904cc
00000000001904c4	ldr	x0, [x19, #0xbb8]
00000000001904c8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001904cc	ldrsb	w8, [x19, #0xbb7]
00000000001904d0	tbz	w8, #0x1f, 0x1904dc
00000000001904d4	ldr	x0, [x19, #0xba0]
00000000001904d8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001904dc	ldrsb	w8, [x19, #0xb9f]
00000000001904e0	tbz	w8, #0x1f, 0x1904ec
00000000001904e4	ldr	x0, [x19, #0xb88]
00000000001904e8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001904ec	ldrsb	w8, [x19, #0xb87]
00000000001904f0	tbz	w8, #0x1f, 0x1904fc
00000000001904f4	ldr	x0, [x19, #0xb70]
00000000001904f8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001904fc	ldrsb	w8, [x19, #0xb6f]
0000000000190500	tbz	w8, #0x1f, 0x19050c
0000000000190504	ldr	x0, [x19, #0xb58]
0000000000190508	bl	0x889280 ; symbol stub for: __ZdlPv
000000000019050c	add	x0, x19, #0xb30
0000000000190510	ldr	x1, [x19, #0xb38]
0000000000190514	bl	__ZNSt3__16__treeINS_12__value_typeIi20ccEnhancedStereoTypeEENS_19__map_value_compareIiS3_NS_4lessIiEELb1EEENS_9allocatorIS3_EEE7destroyEPNS_11__tree_nodeIS3_PvEE
0000000000190518	add	x0, x19, #0xb18
000000000019051c	ldr	x1, [x19, #0xb20]
0000000000190520	bl	__ZNSt3__16__treeINS_12__value_typeIi13ccCIPBondTypeEENS_19__map_value_compareIiS3_NS_4lessIiEELb1EEENS_9allocatorIS3_EEE7destroyEPNS_11__tree_nodeIS3_PvEE
0000000000190524	add	x0, x19, #0xb00
0000000000190528	ldr	x1, [x19, #0xb08]
000000000019052c	bl	__ZNSt3__16__treeINS_12__value_typeIi13ccCIPBondTypeEENS_19__map_value_compareIiS3_NS_4lessIiEELb1EEENS_9allocatorIS3_EEE7destroyEPNS_11__tree_nodeIS3_PvEE
0000000000190530	add	x0, x19, #0xae8
0000000000190534	ldr	x1, [x19, #0xaf0]
0000000000190538	bl	__ZNSt3__16__treeINS_12__value_typeIi13ccCIPAtomTypeEENS_19__map_value_compareIiS3_NS_4lessIiEELb1EEENS_9allocatorIS3_EEE7destroyEPNS_11__tree_nodeIS3_PvEE
000000000019053c	add	x0, x19, #0xa90
0000000000190540	bl	__ZN5ccSetD1Ev
0000000000190544	add	x0, x19, #0xa38
0000000000190548	bl	__ZN5ccSetD1Ev
000000000019054c	ldrsb	w8, [x19, #0xa37]
0000000000190550	tbz	w8, #0x1f, 0x19055c
0000000000190554	ldr	x0, [x19, #0xa20]
0000000000190558	bl	0x889280 ; symbol stub for: __ZdlPv
000000000019055c	add	x0, x19, #0x9b8
0000000000190560	bl	__ZN5ccSetD1Ev
0000000000190564	add	x0, x19, #0x960
0000000000190568	bl	__ZN5ccSetD1Ev
000000000019056c	add	x0, x19, #0x900
0000000000190570	bl	__ZN5ccSetD1Ev
0000000000190574	ldr	x1, [x19, #0x8f8]
0000000000190578	str	xzr, [x19, #0x8f8]
000000000019057c	cbz	x1, 0x190588
0000000000190580	add	x0, x19, #0x8f8
0000000000190584	bl	__ZNKSt3__114default_deleteIN20ccMoleculeOrReaction14InstallTimeoutEEclB8ue170006EPS2_
0000000000190588	add	x0, x19, #0x7e0
000000000019058c	bl	__ZN10ccMoleculeD1Ev
0000000000190590	add	x0, x19, #0x260
0000000000190594	bl	__ZN15SNParentHydrideD1Ev
0000000000190598	add	x0, x19, #0x218
000000000019059c	bl	__ZN10ccSetArrayD1Ev
00000000001905a0	add	x0, x19, #0x1e0
00000000001905a4	bl	__ZN10ccSetArrayD1Ev
00000000001905a8	add	x0, x19, #0x180
00000000001905ac	bl	__ZN5ccSetD1Ev
00000000001905b0	add	x0, x19, #0x128
00000000001905b4	bl	__ZN5ccSetD1Ev
00000000001905b8	ldrsb	w8, [x19, #0x11f]
00000000001905bc	tbz	w8, #0x1f, 0x1905c8
00000000001905c0	ldr	x0, [x19, #0x108]
00000000001905c4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001905c8	ldrsb	w8, [x19, #0x107]
00000000001905cc	tbz	w8, #0x1f, 0x1905d8
00000000001905d0	ldr	x0, [x19, #0xf0]
00000000001905d4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001905d8	ldrsb	w8, [x19, #0xef]
00000000001905dc	tbz	w8, #0x1f, 0x1905e8
00000000001905e0	ldr	x0, [x19, #0xd8]
00000000001905e4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001905e8	ldrsb	w8, [x19, #0xd7]
00000000001905ec	tbz	w8, #0x1f, 0x1905f8
00000000001905f0	ldr	x0, [x19, #0xc0]
00000000001905f4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001905f8	ldrsb	w8, [x19, #0xbf]
00000000001905fc	tbz	w8, #0x1f, 0x190608
0000000000190600	ldr	x0, [x19, #0xa8]
0000000000190604	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000190608	ldrsb	w8, [x19, #0xa7]
000000000019060c	tbz	w8, #0x1f, 0x190618
0000000000190610	ldr	x0, [x19, #0x90]
0000000000190614	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000190618	ldrsb	w8, [x19, #0x8f]
000000000019061c	tbz	w8, #0x1f, 0x190628
0000000000190620	ldr	x0, [x19, #0x78]
0000000000190624	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000190628	ldrsb	w8, [x19, #0x77]
000000000019062c	tbz	w8, #0x1f, 0x190638
0000000000190630	ldr	x0, [x19, #0x60]
0000000000190634	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000190638	ldrsb	w8, [x19, #0x5f]
000000000019063c	tbz	w8, #0x1f, 0x190648
0000000000190640	ldr	x0, [x19, #0x48]
0000000000190644	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000190648	add	x0, x19, #0x20
000000000019064c	ldr	x1, [x19, #0x28]
0000000000190650	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000190654	add	x0, x19, #0x8
0000000000190658	ldr	x1, [x19, #0x10]
000000000019065c	bl	__ZNSt3__16__treeINS_12__value_typeI8SNLocantNS_4pairINS_6vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS8_ISA_EEEESC_EEEENS_19__map_value_compareIS2_SE_NS_4lessIS2_EELb1EEENS8_ISE_EEE7destroyEPNS_11__tree_nodeISE_PvEE
0000000000190660	mov	x0, x19
0000000000190664	ldp	x29, x30, [sp, #0x20]
0000000000190668	ldp	x20, x19, [sp, #0x10]
000000000019066c	add	sp, sp, #0x30
0000000000190670	ret
0000000000190674	bl	___clang_call_terminate
```

### `SNNamedObject::GetBondStereo(int) const`

- **符号原名**：`__ZNK13SNNamedObject13GetBondStereoEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：125 行

```asm
00000000001c929c	stp	x22, x21, [sp, #-0x30]!
00000000001c92a0	stp	x20, x19, [sp, #0x10]
00000000001c92a4	stp	x29, x30, [sp, #0x20]
00000000001c92a8	add	x29, sp, #0x20
00000000001c92ac	mov	x19, x1
00000000001c92b0	mov	x20, x0
00000000001c92b4	ldr	x8, [x0, #0x258]
00000000001c92b8	add	x21, x0, #0x260
00000000001c92bc	cmp	x8, #0x0
00000000001c92c0	csel	x0, x21, x8, eq
00000000001c92c4	ldr	x8, [x0]
00000000001c92c8	ldr	x8, [x8, #0xb0]
00000000001c92cc	blr	x8
00000000001c92d0	ldr	x8, [x0, #0x8]!
00000000001c92d4	cbz	x8, 0x1c930c
00000000001c92d8	mov	x22, x0
00000000001c92dc	ldr	w9, [x8, #0x1c]
00000000001c92e0	add	x10, x8, #0x8
00000000001c92e4	cmp	w9, w19
00000000001c92e8	csel	x9, x10, x8, lt
00000000001c92ec	csel	x22, x22, x8, lt
00000000001c92f0	ldr	x8, [x9]
00000000001c92f4	cbnz	x8, 0x1c92dc
00000000001c92f8	cmp	x22, x0
00000000001c92fc	b.eq	0x1c930c
00000000001c9300	ldr	w8, [x22, #0x1c]
00000000001c9304	cmp	w8, w19
00000000001c9308	b.le	0x1c9310
00000000001c930c	mov	x22, x0
00000000001c9310	ldr	x8, [x20, #0x258]
00000000001c9314	cmp	x8, #0x0
00000000001c9318	csel	x0, x21, x8, eq
00000000001c931c	ldr	x8, [x0]
00000000001c9320	ldr	x8, [x8, #0xb0]
00000000001c9324	blr	x8
00000000001c9328	add	x8, x0, #0x8
00000000001c932c	cmp	x22, x8
00000000001c9330	b.eq	0x1c9394
00000000001c9334	ldr	x8, [x20, #0x258]
00000000001c9338	cmp	x8, #0x0
00000000001c933c	csel	x0, x21, x8, eq
00000000001c9340	ldr	x8, [x0]
00000000001c9344	ldr	x8, [x8, #0xb0]
00000000001c9348	blr	x8
00000000001c934c	ldr	x9, [x0, #0x8]!
00000000001c9350	cbz	x9, 0x1c9388
00000000001c9354	mov	x8, x0
00000000001c9358	ldr	w10, [x9, #0x1c]
00000000001c935c	add	x11, x9, #0x8
00000000001c9360	cmp	w10, w19
00000000001c9364	csel	x10, x11, x9, lt
00000000001c9368	csel	x8, x8, x9, lt
00000000001c936c	ldr	x9, [x10]
00000000001c9370	cbnz	x9, 0x1c9358
00000000001c9374	cmp	x8, x0
00000000001c9378	b.eq	0x1c9388
00000000001c937c	ldr	w9, [x8, #0x1c]
00000000001c9380	cmp	w9, w19
00000000001c9384	b.le	0x1c938c
00000000001c9388	mov	x8, x0
00000000001c938c	ldr	w0, [x8, #0x20]
00000000001c9390	b	0x1c9420
00000000001c9394	ldr	x10, [x20, #0xb08]
00000000001c9398	cbz	x10, 0x1c93d8
00000000001c939c	add	x9, x20, #0xb08
00000000001c93a0	mov	x8, x9
00000000001c93a4	mov	x11, x10
00000000001c93a8	ldr	w12, [x11, #0x1c]
00000000001c93ac	add	x13, x11, #0x8
00000000001c93b0	cmp	w12, w19
00000000001c93b4	csel	x12, x13, x11, lt
00000000001c93b8	csel	x8, x8, x11, lt
00000000001c93bc	ldr	x11, [x12]
00000000001c93c0	cbnz	x11, 0x1c93a8
00000000001c93c4	cmp	x8, x9
00000000001c93c8	b.eq	0x1c93d8
00000000001c93cc	ldr	w8, [x8, #0x1c]
00000000001c93d0	cmp	w8, w19
00000000001c93d4	b.le	0x1c9430
00000000001c93d8	ldr	x10, [x20, #0xb20]
00000000001c93dc	cbz	x10, 0x1c941c
00000000001c93e0	add	x9, x20, #0xb20
00000000001c93e4	mov	x8, x9
00000000001c93e8	mov	x11, x10
00000000001c93ec	ldr	w12, [x11, #0x1c]
00000000001c93f0	add	x13, x11, #0x8
00000000001c93f4	cmp	w12, w19
00000000001c93f8	csel	x12, x13, x11, lt
00000000001c93fc	csel	x8, x8, x11, lt
00000000001c9400	ldr	x11, [x12]
00000000001c9404	cbnz	x11, 0x1c93ec
00000000001c9408	cmp	x8, x9
00000000001c940c	b.eq	0x1c941c
00000000001c9410	ldr	w8, [x8, #0x1c]
00000000001c9414	cmp	w8, w19
00000000001c9418	b.le	0x1c9454
00000000001c941c	mov	w0, #0x1
00000000001c9420	ldp	x29, x30, [sp, #0x20]
00000000001c9424	ldp	x20, x19, [sp, #0x10]
00000000001c9428	ldp	x22, x21, [sp], #0x30
00000000001c942c	ret
00000000001c9430	mov	x8, x9
00000000001c9434	ldr	w11, [x10, #0x1c]
00000000001c9438	add	x12, x10, #0x8
00000000001c943c	cmp	w11, w19
00000000001c9440	csel	x11, x12, x10, lt
00000000001c9444	csel	x8, x8, x10, lt
00000000001c9448	ldr	x10, [x11]
00000000001c944c	cbnz	x10, 0x1c9434
00000000001c9450	b	0x1c9474
00000000001c9454	mov	x8, x9
00000000001c9458	ldr	w11, [x10, #0x1c]
00000000001c945c	add	x12, x10, #0x8
00000000001c9460	cmp	w11, w19
00000000001c9464	csel	x11, x12, x10, lt
00000000001c9468	csel	x8, x8, x10, lt
00000000001c946c	ldr	x10, [x11]
00000000001c9470	cbnz	x10, 0x1c9458
00000000001c9474	cmp	x8, x9
00000000001c9478	b.eq	0x1c9488
00000000001c947c	ldr	w10, [x8, #0x1c]
00000000001c9480	cmp	w10, w19
00000000001c9484	b.le	0x1c938c
00000000001c9488	mov	x8, x9
00000000001c948c	b	0x1c938c
```

### `SNNamedObject::GetMultiplicativeSubstituentBaseAtoms(std::__1::map<int, int, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, int>>>&) const`

- **符号原名**：`__ZNK13SNNamedObject37GetMultiplicativeSubstituentBaseAtomsERNSt3__13mapIiiNS0_4lessIiEENS0_9allocatorINS0_4pairIKiiEEEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：123 行

```asm
00000000001cee68	sub	sp, sp, #0x80
00000000001cee6c	stp	x28, x27, [sp, #0x20]
00000000001cee70	stp	x26, x25, [sp, #0x30]
00000000001cee74	stp	x24, x23, [sp, #0x40]
00000000001cee78	stp	x22, x21, [sp, #0x50]
00000000001cee7c	stp	x20, x19, [sp, #0x60]
00000000001cee80	stp	x29, x30, [sp, #0x70]
00000000001cee84	add	x29, sp, #0x70
00000000001cee88	mov	x19, x1
00000000001cee8c	mov	x20, x0
00000000001cee90	ldr	x8, [x0, #0x258]
00000000001cee94	add	x24, x0, #0x260
00000000001cee98	cmp	x8, #0x0
00000000001cee9c	csel	x21, x24, x8, eq
00000000001ceea0	ldrb	w8, [x21, #0x531]
00000000001ceea4	cbnz	w8, 0x1ceeb0
00000000001ceea8	mov	x0, x21
00000000001ceeac	bl	__ZNK15SNParentHydride16FindSubstituentsEv
00000000001ceeb0	ldr	x26, [x21, #0x538]
00000000001ceeb4	add	x25, sp, #0xc
00000000001ceeb8	adrp	x21, 2006 ; 0x9a4000
00000000001ceebc	ldr	x21, [x21, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000001ceec0	ldr	x8, [x20, #0x258]
00000000001ceec4	cmp	x8, #0x0
00000000001ceec8	csel	x22, x24, x8, eq
00000000001ceecc	ldrb	w8, [x22, #0x531]
00000000001ceed0	cbnz	w8, 0x1ceedc
00000000001ceed4	mov	x0, x22
00000000001ceed8	bl	__ZNK15SNParentHydride16FindSubstituentsEv
00000000001ceedc	add	x8, x22, #0x540
00000000001ceee0	cmp	x26, x8
00000000001ceee4	b.eq	0x1cf034
00000000001ceee8	ldr	x27, [x26, #0x28]
00000000001ceeec	ldr	x8, [x26, #0x30]
00000000001ceef0	cmp	x27, x8
00000000001ceef4	b.eq	0x1ceffc
00000000001ceef8	ldr	x0, [x27]
00000000001ceefc	ldr	x8, [x0]
00000000001cef00	ldr	x8, [x8, #0x208]
00000000001cef04	blr	x8
00000000001cef08	mov	x22, x0
00000000001cef0c	ldr	w0, [x0, #0x54]
00000000001cef10	tbz	w0, #0x1f, 0x1cef20
00000000001cef14	mov	x0, x22
00000000001cef18	bl	__ZNK5ccSet14CountTotalBitsEv
00000000001cef1c	str	w0, [x22, #0x54]
00000000001cef20	cmp	w0, #0x2
00000000001cef24	b.lt	0x1ceff4
00000000001cef28	ldr	x0, [x27]
00000000001cef2c	ldr	x8, [x0]
00000000001cef30	ldr	x8, [x8, #0x220]
00000000001cef34	blr	x8
00000000001cef38	mov	x22, x0
00000000001cef3c	ldr	x0, [x27]
00000000001cef40	ldr	x8, [x0]
00000000001cef44	ldr	x8, [x8, #0x220]
00000000001cef48	blr	x8
00000000001cef4c	mov	x0, x22
00000000001cef50	mov	w1, #-0x1
00000000001cef54	bl	__ZNK5ccSet7NextMemEi
00000000001cef58	cmn	w0, #0x1
00000000001cef5c	b.eq	0x1ceff4
00000000001cef60	mov	x22, x0
00000000001cef64	ldr	x0, [x27]
00000000001cef68	ldr	x8, [x0]
00000000001cef6c	ldr	x8, [x8, #0x2d0]
00000000001cef70	mov	x1, x22
00000000001cef74	blr	x8
00000000001cef78	mov	x1, x0
00000000001cef7c	str	w0, [sp, #0xc]
00000000001cef80	ldr	x8, [x20, #0x258]
00000000001cef84	cmp	x8, #0x0
00000000001cef88	csel	x8, x24, x8, eq
00000000001cef8c	add	x0, x8, #0x410
00000000001cef90	bl	__ZNK5ccSet5IsMemEi
00000000001cef94	cbz	w0, 0x1cefd0
00000000001cef98	ldr	x0, [x27]
00000000001cef9c	ldr	x8, [x0]
00000000001cefa0	ldr	x8, [x8, #0x188]
00000000001cefa4	mov	x1, x22
00000000001cefa8	blr	x8
00000000001cefac	mov	x23, x0
00000000001cefb0	str	x25, [sp, #0x18]
00000000001cefb4	add	x1, sp, #0xc
00000000001cefb8	add	x3, sp, #0x18
00000000001cefbc	add	x4, sp, #0x10
00000000001cefc0	mov	x0, x19
00000000001cefc4	mov	x2, x21
00000000001cefc8	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
00000000001cefcc	str	w23, [x0, #0x20]
00000000001cefd0	ldr	x0, [x27]
00000000001cefd4	ldr	x8, [x0]
00000000001cefd8	ldr	x8, [x8, #0x220]
00000000001cefdc	blr	x8
00000000001cefe0	mov	x1, x22
00000000001cefe4	bl	__ZNK5ccSet7NextMemEi
00000000001cefe8	mov	x22, x0
00000000001cefec	cmn	w0, #0x1
00000000001ceff0	b.ne	0x1cef64
00000000001ceff4	add	x27, x27, #0x8
00000000001ceff8	b	0x1ceeec
00000000001ceffc	ldr	x8, [x26, #0x8]
00000000001cf000	mov	x9, x26
00000000001cf004	cbz	x8, 0x1cf01c
00000000001cf008	ldr	x9, [x8]
00000000001cf00c	mov	x26, x8
00000000001cf010	mov	x8, x9
00000000001cf014	cbnz	x9, 0x1cf008
00000000001cf018	b	0x1ceec0
00000000001cf01c	ldr	x26, [x9, #0x10]
00000000001cf020	ldr	x8, [x26]
00000000001cf024	cmp	x8, x9
00000000001cf028	mov	x9, x26
00000000001cf02c	b.ne	0x1cf01c
00000000001cf030	b	0x1ceec0
00000000001cf034	ldp	x29, x30, [sp, #0x70]
00000000001cf038	ldp	x20, x19, [sp, #0x60]
00000000001cf03c	ldp	x22, x21, [sp, #0x50]
00000000001cf040	ldp	x24, x23, [sp, #0x40]
00000000001cf044	ldp	x26, x25, [sp, #0x30]
00000000001cf048	ldp	x28, x27, [sp, #0x20]
00000000001cf04c	add	sp, sp, #0x80
00000000001cf050	ret
```

### `SNNamedObject::SetFixedLocants(SNFixedLocants&)`

- **符号原名**：`__ZN13SNNamedObject15SetFixedLocantsER14SNFixedLocants`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：121 行

```asm
00000000001c0df4	stp	x20, x19, [sp, #-0x20]!
00000000001c0df8	stp	x29, x30, [sp, #0x10]
00000000001c0dfc	add	x29, sp, #0x10
00000000001c0e00	mov	x19, x0
00000000001c0e04	ldr	x0, [x0, #0x258]
00000000001c0e08	bl	__ZNK15SNParentHydride15SetFixedLocantsER14SNFixedLocants
00000000001c0e0c	ldrsb	w8, [x19, #0x5f]
00000000001c0e10	tbnz	w8, #0x1f, 0x1c0e20
00000000001c0e14	strb	wzr, [x19, #0x48]
00000000001c0e18	strb	wzr, [x19, #0x5f]
00000000001c0e1c	b	0x1c0e2c
00000000001c0e20	ldr	x8, [x19, #0x48]
00000000001c0e24	strb	wzr, [x8]
00000000001c0e28	str	xzr, [x19, #0x50]
00000000001c0e2c	ldrsb	w8, [x19, #0x77]
00000000001c0e30	tbnz	w8, #0x1f, 0x1c0e40
00000000001c0e34	strb	wzr, [x19, #0x60]
00000000001c0e38	strb	wzr, [x19, #0x77]
00000000001c0e3c	b	0x1c0e4c
00000000001c0e40	ldr	x8, [x19, #0x60]
00000000001c0e44	strb	wzr, [x8]
00000000001c0e48	str	xzr, [x19, #0x68]
00000000001c0e4c	ldrsb	w8, [x19, #0x8f]
00000000001c0e50	tbnz	w8, #0x1f, 0x1c0e60
00000000001c0e54	strb	wzr, [x19, #0x78]
00000000001c0e58	strb	wzr, [x19, #0x8f]
00000000001c0e5c	b	0x1c0e6c
00000000001c0e60	ldr	x8, [x19, #0x78]
00000000001c0e64	strb	wzr, [x8]
00000000001c0e68	str	xzr, [x19, #0x80]
00000000001c0e6c	ldrsb	w8, [x19, #0xa7]
00000000001c0e70	tbnz	w8, #0x1f, 0x1c0e80
00000000001c0e74	strb	wzr, [x19, #0x90]
00000000001c0e78	strb	wzr, [x19, #0xa7]
00000000001c0e7c	b	0x1c0e8c
00000000001c0e80	ldr	x8, [x19, #0x90]
00000000001c0e84	strb	wzr, [x8]
00000000001c0e88	str	xzr, [x19, #0x98]
00000000001c0e8c	ldrsb	w8, [x19, #0xbf]
00000000001c0e90	tbnz	w8, #0x1f, 0x1c0ea0
00000000001c0e94	strb	wzr, [x19, #0xa8]
00000000001c0e98	strb	wzr, [x19, #0xbf]
00000000001c0e9c	b	0x1c0eac
00000000001c0ea0	ldr	x8, [x19, #0xa8]
00000000001c0ea4	strb	wzr, [x8]
00000000001c0ea8	str	xzr, [x19, #0xb0]
00000000001c0eac	ldrsb	w8, [x19, #0xa37]
00000000001c0eb0	tbnz	w8, #0x1f, 0x1c0ec0
00000000001c0eb4	strb	wzr, [x19, #0xa20]
00000000001c0eb8	strb	wzr, [x19, #0xa37]
00000000001c0ebc	b	0x1c0ecc
00000000001c0ec0	ldr	x8, [x19, #0xa20]
00000000001c0ec4	strb	wzr, [x8]
00000000001c0ec8	str	xzr, [x19, #0xa28]
00000000001c0ecc	ldrsb	w8, [x19, #0xd7]
00000000001c0ed0	tbnz	w8, #0x1f, 0x1c0ee0
00000000001c0ed4	strb	wzr, [x19, #0xc0]
00000000001c0ed8	strb	wzr, [x19, #0xd7]
00000000001c0edc	b	0x1c0eec
00000000001c0ee0	ldr	x8, [x19, #0xc0]
00000000001c0ee4	strb	wzr, [x8]
00000000001c0ee8	str	xzr, [x19, #0xc8]
00000000001c0eec	ldrsb	w8, [x19, #0xb6f]
00000000001c0ef0	tbnz	w8, #0x1f, 0x1c0f00
00000000001c0ef4	strb	wzr, [x19, #0xb58]
00000000001c0ef8	strb	wzr, [x19, #0xb6f]
00000000001c0efc	b	0x1c0f0c
00000000001c0f00	ldr	x8, [x19, #0xb58]
00000000001c0f04	strb	wzr, [x8]
00000000001c0f08	str	xzr, [x19, #0xb60]
00000000001c0f0c	ldrsb	w8, [x19, #0xb87]
00000000001c0f10	tbnz	w8, #0x1f, 0x1c0f20
00000000001c0f14	strb	wzr, [x19, #0xb70]
00000000001c0f18	strb	wzr, [x19, #0xb87]
00000000001c0f1c	b	0x1c0f2c
00000000001c0f20	ldr	x8, [x19, #0xb70]
00000000001c0f24	strb	wzr, [x8]
00000000001c0f28	str	xzr, [x19, #0xb78]
00000000001c0f2c	ldrsb	w8, [x19, #0xef]
00000000001c0f30	tbnz	w8, #0x1f, 0x1c0f40
00000000001c0f34	strb	wzr, [x19, #0xd8]
00000000001c0f38	strb	wzr, [x19, #0xef]
00000000001c0f3c	b	0x1c0f4c
00000000001c0f40	ldr	x8, [x19, #0xd8]
00000000001c0f44	strb	wzr, [x8]
00000000001c0f48	str	xzr, [x19, #0xe0]
00000000001c0f4c	ldrsb	w8, [x19, #0xb9f]
00000000001c0f50	tbnz	w8, #0x1f, 0x1c0f60
00000000001c0f54	strb	wzr, [x19, #0xb88]
00000000001c0f58	strb	wzr, [x19, #0xb9f]
00000000001c0f5c	b	0x1c0f6c
00000000001c0f60	ldr	x8, [x19, #0xb88]
00000000001c0f64	strb	wzr, [x8]
00000000001c0f68	str	xzr, [x19, #0xb90]
00000000001c0f6c	ldrsb	w8, [x19, #0xbb7]
00000000001c0f70	tbnz	w8, #0x1f, 0x1c0f80
00000000001c0f74	strb	wzr, [x19, #0xba0]
00000000001c0f78	strb	wzr, [x19, #0xbb7]
00000000001c0f7c	b	0x1c0f8c
00000000001c0f80	ldr	x8, [x19, #0xba0]
00000000001c0f84	strb	wzr, [x8]
00000000001c0f88	str	xzr, [x19, #0xba8]
00000000001c0f8c	ldrsb	w8, [x19, #0xbcf]
00000000001c0f90	tbnz	w8, #0x1f, 0x1c0fa0
00000000001c0f94	strb	wzr, [x19, #0xbb8]
00000000001c0f98	strb	wzr, [x19, #0xbcf]
00000000001c0f9c	b	0x1c0fac
00000000001c0fa0	ldr	x8, [x19, #0xbb8]
00000000001c0fa4	strb	wzr, [x8]
00000000001c0fa8	str	xzr, [x19, #0xbc0]
00000000001c0fac	ldrsb	w8, [x19, #0xbe7]
00000000001c0fb0	tbnz	w8, #0x1f, 0x1c0fc0
00000000001c0fb4	strb	wzr, [x19, #0xbd0]
00000000001c0fb8	strb	wzr, [x19, #0xbe7]
00000000001c0fbc	b	0x1c0fcc
00000000001c0fc0	ldr	x8, [x19, #0xbd0]
00000000001c0fc4	strb	wzr, [x8]
00000000001c0fc8	str	xzr, [x19, #0xbd8]
00000000001c0fcc	ldp	x29, x30, [sp, #0x10]
00000000001c0fd0	ldp	x20, x19, [sp], #0x20
00000000001c0fd4	ret
```

