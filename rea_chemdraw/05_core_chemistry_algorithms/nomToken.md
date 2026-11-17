# 类反汇编规范：`nomToken`

- **所属子系统**：`05_core_chemistry_algorithms`
- **二进制来源**：`CoreChemistry`
- **方法总数**：209

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `nomToken::IsNumericOrdinal() const` | 22 | Medium |
| `nomToken::IsSuffixlike() const` | 30 | Medium |
| `nomToken::Natch(int) const` | 27 | Medium |
| `nomToken::Batch(int, int) const` | 31 | Medium |
| `nomToken::SetAtomStereo(int, ccStereoCodeNG)` | 30 | Medium |
| `nomToken::IsInRing(int) const` | 24 | Medium |
| `nomToken::HasAtomStereo(int) const` | 33 | Complex |
| `nomToken::Aatch(int, int) const` | 31 | Medium |
| `nomToken::HasBondStereo(int) const` | 33 | Complex |
| `nomToken::Alpha_BA(int) const` | 24 | Medium |
| `nomToken::SetBondStereo(int, ccStereoCodeNG)` | 30 | Medium |
| `nomToken::InvertBondStereo(int)` | 48 | Complex |
| `nomToken::FindBond(int, int) const` | 38 | Complex |
| `nomToken::AssignEdgeLocants(OuterAtoms&)` | 777 | Complex |
| `nomToken::AddLocant(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, int)` | 38 | Complex |
| `nomToken::NumberAtomsOfOrthoPeriSystem()` | 141 | Complex |
| `nomToken::DeleteAtom(int, bool)` | 663 | Complex |
| `nomToken::InvertAtomStereo(int)` | 87 | Complex |
| `nomToken::DeleteAtoms(ccSet const&)` | 34 | Complex |
| `nomToken::FuseAtoms(int, int, bool)` | 68 | Complex |
| `nomToken::CreateBond(int, int, short, bool)` | 356 | Complex |
| `nomToken::AtomNumToNumericLocant(int)` | 48 | Complex |
| `nomToken::HoldAlphaBeta(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, int, int)` | 123 | Complex |
| `nomToken::LocantToAtomNum(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, bool, bool, bool*) const` | 1447 | Complex |
| `nomToken::FreeValences(int, bool, bool) const` | 142 | Complex |
| `nomToken::Alpha_AA(int) const` | 24 | Medium |
| `nomToken::TautomerizeToSingle(int)` | 188 | Complex |
| `nomToken::NumRingsOfAtom(int) const` | 55 | Complex |
| `nomToken::HasAttachedAtomtype(int, int, int, int, int) const` | 81 | Complex |
| `nomToken::NumAttachedBondsOfType(int, int) const` | 49 | Complex |
| `nomToken::SumOfBondOrdersToAtom(int) const` | 21 | Medium |
| `nomToken::QuoteNextAtom(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 237 | Complex |
| `nomToken::PreserveValenceAfterCreatingBond(int, int)` | 189 | Complex |
| `nomToken::NumImplicitHydrogens(int) const` | 22 | Medium |
| `nomToken::RemoveExplicitHydrogenFromTetracoordinateStereocenter(int, int*, int*, int, int*)` | 79 | Complex |
| `nomToken::IsBareHydrogen(int) const` | 75 | Complex |
| `nomToken::CreateBond(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, short)` | 199 | Complex |
| `nomToken::IsMetallicElement() const` | 73 | Complex |
| `nomToken::SetAtomCharge(int, int, int)` | 116 | Complex |
| `nomToken::BreakBond(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 24 | Medium |
| `nomToken::BreakBond(int, int)` | 154 | Complex |
| `nomToken::StoreLocant(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, int)` | 17 | Medium |
| `nomToken::ChangeBondOrder(nomToken&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 755 | Complex |
| `nomToken::FindBondChangeCandidate(int const&, int)` | 242 | Complex |
| `nomToken::IsSimpleMonoelementalRing(bool)` | 226 | Complex |
| `nomToken::MergeLigand(nomToken&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, bool, bool, bool, bool)` | 1748 | Complex |
| `nomToken::CreateAttachOut(int, bool, bool)` | 226 | Complex |
| `nomToken::FindHydroxy(int, int const&)` | 85 | Complex |
| `nomToken::FindAllHydroxy(int, int)` | 90 | Complex |
| `nomToken::FindAcids() const` | 149 | Complex |
| `nomToken::ClearAttachIn(bool)` | 28 | Medium |
| `nomToken::LooksLikeAcyl() const` | 90 | Complex |
| `nomToken::FindAttachmentCandidate(int const&, int, int, nomToken*)` | 381 | Complex |
| `nomToken::FindAllAttachmentCandidates(int const&, int, int, nomToken*)` | 78 | Complex |
| `nomToken::FindUnusedTetStereo()` | 56 | Complex |
| `nomToken::MergeLigand(nomToken&, int const&, int const&, short, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, bool, bool, bool)` | 793 | Complex |
| `nomToken::SetBondOrder(int, int)` | 33 | Complex |
| `nomToken::CheckNLocantStatus(nomToken const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 500 | Complex |
| `nomToken::CheckPLocantStatus(nomToken const&)` | 98 | Complex |
| `nomToken::MergeMolecule(nomToken&)` | 32 | Medium |
| `nomToken::TotalNumHydrogens(int) const` | 23 | Medium |
| `nomToken::MergeHeldStereo(nomToken const&, int)` | 38 | Complex |
| `nomToken::MergeLocants(nomToken const&, int)` | 293 | Complex |
| `nomToken::MarkAcidLocants(int, int)` | 162 | Complex |
| `nomToken::MergeAttachIn(nomToken const&, int, int, int, bool)` | 98 | Complex |
| `nomToken::MergeAttachOut(nomToken const&, int, int, int, bool)` | 146 | Complex |
| `nomToken::MergeIon(nomToken&)` | 71 | Complex |
| `nomToken::InsertSugarKeto(nomToken&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, bool)` | 280 | Complex |
| `nomToken::IncrementLocants(int, int)` | 134 | Complex |
| `nomToken::RingAssemble(nomToken&, int, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, int)` | 461 | Complex |
| `nomToken::CanAcceptBond(int const&, int, bool)` | 302 | Complex |
| `nomToken::MergeCounterion(nomToken&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, bool, bool)` | 1641 | Complex |
| `nomToken::IsMetal() const` | 114 | Complex |
| `nomToken::AttachAromHydro(nomToken*)` | 231 | Complex |
| `nomToken::DeriveAcid(nomToken&, ccSet&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 993 | Complex |
| `nomToken::AttachOutToAnion()` | 59 | Complex |
| `nomToken::CheckNumericNLocants(nomToken&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, bool, bool, bool)` | 447 | Complex |
| `nomToken::ChainLigand(nomToken&)` | 122 | Complex |
| `nomToken::AttachBridge(nomToken&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, bool, bool, bool)` | 886 | Complex |
| `nomToken::TotalFreeValences(bool, ccSet*, int) const` | 59 | Complex |
| `nomToken::FindAcidTermini(bool) const` | 420 | Complex |
| `nomToken::AttachSpiro(nomToken&, int const&, int const&)` | 191 | Complex |
| `nomToken::AttachSpiro(nomToken&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 117 | Complex |
| `nomToken::BenzoFuse(nomToken&)` | 193 | Complex |
| `nomToken::DeleteLocant(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 25 | Medium |
| `nomToken::ClearLocants(bool, bool)` | 373 | Complex |
| `nomToken::AssignNumericLocants(int, int, int)` | 85 | Complex |
| `nomToken::OPFuse(nomToken&, std::__1::vector<int, std::__1::allocator<int>>&, std::__1::vector<int, std::__1::allocator<int>>&, std::__1::vector<int, std::__1::allocator<int>>&)` | 398 | Complex |
| `nomToken::MergeAromHydro(nomToken const&, int)` | 28 | Medium |
| `nomToken::TryToAddAcid(nomToken&, ccSet&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, bool)` | 1948 | Complex |
| `nomToken::IcToOus(int)` | 155 | Complex |
| `nomToken::AtomBecomesAttachIn(int, bool)` | 126 | Complex |
| `nomToken::AtomBecomesAttachOut(int, bool)` | 126 | Complex |
| `nomToken::operator=(nomToken const&)` | 73 | Complex |
| `nomToken::HighestNumericLocant()` | 61 | Complex |
| `nomToken::ClearGreekLocants()` | 49 | Complex |
| `nomToken::AssignAlphabeticLocants(int, int, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 327 | Complex |
| `nomToken::ReplaceCarbonyl(nomToken&, int, bool)` | 218 | Complex |
| `nomToken::DoNor(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 146 | Complex |
| `nomToken::DoSeco(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 36 | Complex |
| `nomToken::CleanMol(bool, bool)` | 497 | Complex |
| `nomToken::DoHomo(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 240 | Complex |
| `nomToken::IsLikeSulfur(int) const` | 60 | Complex |
| `nomToken::FindHydroCandidate(int, int) const` | 146 | Complex |
| `nomToken::MakeAcidDoubleOxy(int)` | 111 | Complex |
| `nomToken::CreateAttachIn(int, int, bool)` | 559 | Complex |
| `nomToken::DoAnhydride(nomToken&, ccSet&)` | 279 | Complex |
| `nomToken::DoImide(nomToken&, int, int)` | 104 | Complex |
| `nomToken::PerModifyAcid(nomToken&, ccSet&)` | 277 | Complex |
| `nomToken::SubstituteLigand(nomToken&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, int)` | 351 | Complex |
| `nomToken::AddYls(nomToken&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 242 | Complex |
| `nomToken::TryToDoThio(nomToken&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, int)` | 390 | Complex |
| `nomToken::EraseLocant(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 25 | Medium |
| `nomToken::JoinAdjacentRadicals()` | 166 | Complex |
| `nomToken::MaxAromBonds(int) const` | 9 | Medium |
| `nomToken::MaxValence(int, int)` | 48 | Complex |
| `nomToken::AttachInBecomesOut()` | 40 | Complex |
| `nomToken::AttachOutBecomesIn()` | 40 | Complex |
| `nomToken::AttachOutBecomesRadical(int)` | 248 | Complex |
| `nomToken::TotalAttachOut() const` | 12 | Medium |
| `nomToken::TotalAttachIn() const` | 12 | Medium |
| `nomToken::SplitAttachOuts()` | 52 | Complex |
| `nomToken::ConsolidateAttachOuts(int)` | 155 | Complex |
| `nomToken::NonNitroPrePrep(nomToken&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 166 | Complex |
| `nomToken::FindHetero(int, int const&)` | 46 | Complex |
| `nomToken::PrepForEsters(nomToken&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 397 | Complex |
| `nomToken::PrepForEthers(int, int)` | 93 | Complex |
| `nomToken::FindAllHetero(int)` | 57 | Complex |
| `nomToken::CountHydroxy(int)` | 65 | Complex |
| `nomToken::CountAromAtoms(bool) const` | 90 | Complex |
| `nomToken::FindCarbonyl(int, int const&)` | 81 | Complex |
| `nomToken::HasAttachedAtomtype(int, int, int, int, ccSet const&) const` | 83 | Complex |
| `nomToken::HasAttachedAcid(int) const` | 46 | Complex |
| `nomToken::NukeBareHydrogens()` | 380 | Complex |
| `nomToken::MakeCycloSugar(int, int)` | 297 | Complex |
| `nomToken::FindHydroCandidates() const` | 106 | Complex |
| `nomToken::NumAttach(int, bool) const` | 49 | Complex |
| `nomToken::GetPreferredCharge(int)` | 63 | Complex |
| `nomToken::SetPreferredCharge(int)` | 101 | Complex |
| `nomToken::OxoAcidMaxAnion(int)` | 25 | Medium |
| `nomToken::IcValence(int)` | 25 | Medium |
| `nomToken::OusValence(int)` | 25 | Medium |
| `nomToken::ConfirmValences() const` | 160 | Complex |
| `nomToken::TotalCharge() const` | 38 | Complex |
| `nomToken::ZwitterionCount() const` | 111 | Complex |
| `nomToken::HasAcidTermini(bool) const` | 24 | Medium |
| `nomToken::TotalAttachOutOfOrder(int) const` | 13 | Medium |
| `nomToken::SmallestRingSizeOfAtom(int) const` | 54 | Complex |
| `nomToken::HasRings() const` | 67 | Complex |
| `nomToken::NumRings() const` | 71 | Complex |
| `nomToken::IsSimpleRing(bool)` | 85 | Complex |
| `nomToken::AllAtomsEquivalent(bool)` | 175 | Complex |
| `nomToken::InvertTetStereo()` | 42 | Complex |
| `nomToken::DoubleBondToAttachOuts(int)` | 92 | Complex |
| `nomToken::DoubleBondToAttachOutCandidates(bool)` | 103 | Complex |
| `nomToken::DoubleBondToCation(int, int)` | 119 | Complex |
| `nomToken::AttachInToAnion()` | 32 | Medium |
| `nomToken::AttachOutToCation()` | 59 | Complex |
| `nomToken::AttachInToCation()` | 55 | Complex |
| `nomToken::BondOrder(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 62 | Complex |
| `nomToken::AssignHeteroLocants()` | 210 | Complex |
| `nomToken::MigrateLocants(int, int)` | 191 | Complex |
| `nomToken::ActivateAcidLocants()` | 206 | Complex |
| `nomToken::ClearNonNumericLocants()` | 84 | Complex |
| `nomToken::ClearNumericLocants()` | 51 | Complex |
| `nomToken::AssignOmegaLocants(int)` | 72 | Complex |
| `nomToken::RemoveOmegaLocants()` | 71 | Complex |
| `nomToken::RemoveOrthoLocants()` | 43 | Complex |
| `nomToken::PrimifyLocants()` | 408 | Complex |
| `nomToken::AssignAlternatingElements(int, int, int, int, int)` | 130 | Complex |
| `nomToken::HighestAttachOutOrder() const` | 12 | Medium |
| `nomToken::AromToAlternating(int, int, ccSet&)` | 790 | Complex |
| `nomToken::BreakAromAtAtom(int, ccSet&)` | 336 | Complex |
| `nomToken::Dekek()` | 1751 | Complex |
| `nomToken::Init()` | 20 | Medium |
| `nomToken::nomToken(nomToken const&)` | 162 | Complex |
| `nomToken::nomToken(nomToken const&)` | 1 | Trivial/Inline |
| `nomToken::nomToken(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, nomTokenType, nomTokenSubtype)` | 122 | Complex |
| `nomToken::nomToken(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, nomTokenType, nomTokenSubtype)` | 1 | Trivial/Inline |
| `nomToken::nomToken(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 133 | Complex |
| `nomToken::StringToTokenType(char const*)` | 36 | Complex |
| `nomToken::StringToTokenSubtype(char const*)` | 36 | Complex |
| `nomToken::nomToken(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 1 | Trivial/Inline |
| `nomToken::~nomToken()` | 41 | Complex |
| `nomToken::~nomToken()` | 1 | Trivial/Inline |
| `nomToken::~nomToken()` | 5 | Medium |
| `nomToken::UnPrime() const` | 89 | Complex |
| `nomToken::UnPrimePartial(int, nomToken const*) const` | 285 | Complex |
| `nomToken::NumPrimes() const` | 35 | Complex |
| `nomToken::PurgeHeldStereo()` | 1 | Trivial/Inline |
| `nomToken::HasStashedLocant(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 2 | Trivial/Inline |
| `nomToken::HasSpaceBefore() const` | 2 | Trivial/Inline |
| `nomToken::FirstAttachOutOrder() const` | 8 | Medium |
| `nomToken::MaybeBuildMolFromSmiles(char const*)` | 75 | Complex |
| `nomToken::BuildMolFromSmiles(char const*)` | 853 | Complex |
| `nomToken::StoreFlags(int, int)` | 108 | Complex |
| `nomToken::IsGreek() const` | 95 | Complex |
| `nomToken::SetAsClosed()` | 19 | Medium |
| `nomToken::LooksLikeOrthoMetaPara(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 106 | Complex |
| `nomToken::FindAtomType(int, int, int) const` | 62 | Complex |
| `nomToken::FindAtomType(int) const` | 38 | Complex |
| `nomToken::IsInRing(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 13 | Medium |
| `nomToken::SetAtomType(int, int)` | 27 | Medium |
| `nomToken::CheckIfMergingAmbig(nomToken&, int const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, bool)` | 101 | Complex |
| `nomToken::AtomsAreEquivalent(BondOrderMap const&, int, int)` | 44 | Complex |
| `nomToken::AtomsAreEquivalent(ccSet const&, int, int)` | 375 | Complex |
| `nomToken::GetAtomColorsConsideringAttachOuts()` | 112 | Complex |
| `nomToken::BondsAreEquivalent(ccSet const&, int)` | 105 | Complex |
| `nomToken::IsAmbiguousWithRegardToBondOrderChanging(int, int)` | 245 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `nomToken::TryToAddAcid(nomToken&, ccSet&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, bool)`

- **符号原名**：`__ZN8nomToken12TryToAddAcidERS_R5ccSetRKNSt3__112basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEESB_b`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：1948 行

```asm
000000000020be34	stp	x28, x27, [sp, #-0x60]!
000000000020be38	stp	x26, x25, [sp, #0x10]
000000000020be3c	stp	x24, x23, [sp, #0x20]
000000000020be40	stp	x22, x21, [sp, #0x30]
000000000020be44	stp	x20, x19, [sp, #0x40]
000000000020be48	stp	x29, x30, [sp, #0x50]
000000000020be4c	add	x29, sp, #0x50
000000000020be50	sub	sp, sp, #0x420
000000000020be54	str	w5, [sp, #0xc]
000000000020be58	mov	x26, x4
000000000020be5c	mov	x28, x3
000000000020be60	mov	x23, x2
000000000020be64	mov	x20, x1
000000000020be68	mov	x19, x0
000000000020be6c	adrp	x8, 1945 ; 0x9a4000
000000000020be70	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
000000000020be74	ldr	x8, [x8]
000000000020be78	stur	x8, [x29, #-0x60]
000000000020be7c	ldp	x8, x9, [x1, #0x198]
000000000020be80	cmp	x8, x9
000000000020be84	b.eq	0x20bed4
000000000020be88	mov	w22, #-0x1
000000000020be8c	mov	w25, #-0x1
000000000020be90	mov	w21, #-0x1
000000000020be94	ldrh	w10, [x8, #0x4]
000000000020be98	cmp	w10, #0x3
000000000020be9c	b.eq	0x20bec0
000000000020bea0	cmp	w10, #0x2
000000000020bea4	b.eq	0x20beb8
000000000020bea8	cmp	w10, #0x1
000000000020beac	b.ne	0x20bec4
000000000020beb0	ldr	w25, [x8]
000000000020beb4	b	0x20bec4
000000000020beb8	ldr	w22, [x8]
000000000020bebc	b	0x20bec4
000000000020bec0	ldr	w21, [x8]
000000000020bec4	add	x8, x8, #0x8
000000000020bec8	cmp	x8, x9
000000000020becc	b.ne	0x20be94
000000000020bed0	b	0x20bee0
000000000020bed4	mov	w21, #-0x1
000000000020bed8	mov	w25, #-0x1
000000000020bedc	mov	w22, #-0x1
000000000020bee0	ldr	w8, [x20, #0x34]
000000000020bee4	cmp	w8, #0x81
000000000020bee8	str	w21, [sp, #0x4]
000000000020beec	b.ne	0x20bf70
000000000020bef0	ldrb	w8, [x28, #0x17]
000000000020bef4	sxtb	w9, w8
000000000020bef8	ldr	x10, [x28, #0x8]
000000000020befc	cmp	w9, #0x0
000000000020bf00	csel	x8, x10, x8, lt
000000000020bf04	cbz	x8, 0x20bf70
000000000020bf08	mov	x0, x20
000000000020bf0c	mov	x1, x28
000000000020bf10	mov	w2, #0x1
000000000020bf14	mov	w3, #0x1
000000000020bf18	mov	x4, #0x0
000000000020bf1c	bl	__ZNK8nomToken15LocantToAtomNumERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEbbPb
000000000020bf20	mov	x24, x0
000000000020bf24	cmn	w0, #0x1
000000000020bf28	b.ne	0x20bf68
000000000020bf2c	add	x8, sp, #0xa0
000000000020bf30	mov	x0, x28
000000000020bf34	mov	w1, #0x27
000000000020bf38	bl	__ZNSt3__1plB8ue170006IcNS_11char_traitsIcEENS_9allocatorIcEEEENS_12basic_stringIT_T0_T1_EERKS9_S6_
000000000020bf3c	add	x1, sp, #0xa0
000000000020bf40	mov	x0, x20
000000000020bf44	mov	w2, #0x1
000000000020bf48	mov	w3, #0x1
000000000020bf4c	mov	x4, #0x0
000000000020bf50	bl	__ZNK8nomToken15LocantToAtomNumERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEbbPb
000000000020bf54	mov	x24, x0
000000000020bf58	ldrsb	w8, [sp, #0xb7]
000000000020bf5c	tbz	w8, #0x1f, 0x20bf68
000000000020bf60	ldr	x0, [sp, #0xa0]
000000000020bf64	bl	0x889280 ; symbol stub for: __ZdlPv
000000000020bf68	cmn	w24, #0x1
000000000020bf6c	csel	w25, w25, w24, eq
000000000020bf70	mov	x0, x19
000000000020bf74	mov	x1, x28
000000000020bf78	mov	w2, #0x0
000000000020bf7c	mov	w3, #0x0
000000000020bf80	mov	x4, #0x0
000000000020bf84	bl	__ZNK8nomToken15LocantToAtomNumERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEbbPb
000000000020bf88	str	w0, [sp, #0x9c]
000000000020bf8c	mov	x0, x19
000000000020bf90	str	x26, [sp, #0x10]
000000000020bf94	mov	x1, x26
000000000020bf98	mov	w2, #0x0
000000000020bf9c	mov	w3, #0x0
000000000020bfa0	mov	x4, #0x0
000000000020bfa4	bl	__ZNK8nomToken15LocantToAtomNumERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEbbPb
000000000020bfa8	mov	x24, x0
000000000020bfac	ldr	w26, [sp, #0x9c]
000000000020bfb0	cmn	w26, #0x1
000000000020bfb4	stp	w22, w25, [sp, #0x20]
000000000020bfb8	str	x28, [sp, #0x18]
000000000020bfbc	b.ne	0x20c0c4
000000000020bfc0	add	x0, sp, #0xa0
000000000020bfc4	mov	w1, #-0x1
000000000020bfc8	bl	__ZN5ccSetC1Ei
000000000020bfcc	mov	x0, x23
000000000020bfd0	mov	w1, #-0x1
000000000020bfd4	bl	__ZNK5ccSet7NextMemEi
000000000020bfd8	mov	x26, x0
000000000020bfdc	add	x27, x19, #0x48
000000000020bfe0	cmn	w26, #0x1
000000000020bfe4	b.eq	0x20c074
000000000020bfe8	ldp	x9, x8, [x19, #0x128]
000000000020bfec	sub	x8, x8, x9
000000000020bff0	lsr	x21, x8, #3
000000000020bff4	mov	x0, x23
000000000020bff8	cmp	w26, w21
000000000020bffc	b.ge	0x20c050
000000000020c000	tbnz	w26, #0x1f, 0x20c060
000000000020c004	ldr	x8, [x27]
000000000020c008	ldr	x8, [x8, #0x130]
000000000020c00c	mov	x0, x27
000000000020c010	blr	x8
000000000020c014	cmp	w0, w26
000000000020c018	b.le	0x20c060
000000000020c01c	ldr	x8, [x19, #0x128]
000000000020c020	ldr	x8, [x8, w26, uxtw #3]
000000000020c024	ldr	w8, [x8, #0x14]
000000000020c028	cmp	w8, #0x6
000000000020c02c	b.ne	0x20c060
000000000020c030	mov	x0, x19
000000000020c034	mov	x1, x26
000000000020c038	mov	w2, #0x1
000000000020c03c	mov	w3, #0x1
000000000020c040	bl	__ZNK8nomToken12FreeValencesEibb
000000000020c044	cmp	w0, #0x2
000000000020c048	b.le	0x20c060
000000000020c04c	add	x0, sp, #0xa0
000000000020c050	cmp	w26, w21
000000000020c054	cset	w2, lt
000000000020c058	mov	x1, x26
000000000020c05c	bl	__ZN5ccSet6SetMemEib
000000000020c060	mov	x0, x23
000000000020c064	mov	x1, x26
000000000020c068	bl	__ZNK5ccSet7NextMemEi
000000000020c06c	mov	x26, x0
000000000020c070	b	0x20bfe0
000000000020c074	ldr	w8, [sp, #0xf0]
000000000020c078	cmn	w8, #0x1
000000000020c07c	b.eq	0x20c0b0
000000000020c080	add	x1, sp, #0xa0
000000000020c084	mov	x0, x19
000000000020c088	mov	w2, #0x0
000000000020c08c	mov	w3, #0x1
000000000020c090	bl	__ZN8nomToken18AtomsAreEquivalentERK5ccSetii
000000000020c094	tbnz	w0, #0x0, 0x20c0a0
000000000020c098	mov	w8, #0x1
000000000020c09c	strb	w8, [x19, #0x1d2]
000000000020c0a0	add	x0, sp, #0xa0
000000000020c0a4	mov	w1, #-0x1
000000000020c0a8	bl	__ZNK5ccSet7NextMemEi
000000000020c0ac	str	w0, [sp, #0x9c]
000000000020c0b0	add	x0, sp, #0xa0
000000000020c0b4	bl	__ZN5ccSetD1Ev
000000000020c0b8	ldr	w26, [sp, #0x9c]
000000000020c0bc	cmn	w26, #0x1
000000000020c0c0	b.eq	0x20c3a8
000000000020c0c4	ldr	w8, [x20, #0x34]
000000000020c0c8	cmp	w8, #0x21
000000000020c0cc	b.ne	0x20c114
000000000020c0d0	cmn	w24, #0x1
000000000020c0d4	ldr	x21, [sp, #0x10]
000000000020c0d8	b.eq	0x20c1ac
000000000020c0dc	ldr	w8, [sp, #0x9c]
000000000020c0e0	cmp	w24, w8
000000000020c0e4	b.ne	0x20c2f8
000000000020c0e8	tbnz	w25, #0x1f, 0x20c28c
000000000020c0ec	mov	x0, x20
000000000020c0f0	ldr	x8, [x0, #0x48]!
000000000020c0f4	ldr	x8, [x8, #0x130]
000000000020c0f8	blr	x8
000000000020c0fc	cmp	w0, w25
000000000020c100	b.le	0x20c28c
000000000020c104	ldr	x8, [x20, #0x128]
000000000020c108	ldr	x8, [x8, w25, uxtw #3]
000000000020c10c	ldr	w1, [x8, #0x14]
000000000020c110	b	0x20c290
000000000020c114	add	w8, w26, #0x1
000000000020c118	ldp	x10, x9, [x19, #0x128]
000000000020c11c	sub	x9, x9, x10
000000000020c120	lsr	x9, x9, #3
000000000020c124	cmp	w8, w9
000000000020c128	b.ge	0x20ca1c
000000000020c12c	adrp	x1, 1801 ; 0x915000
000000000020c130	add	x1, x1, #0x406 ; literal pool for: "alpha"
000000000020c134	add	x0, sp, #0xa0
000000000020c138	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000020c13c	add	x1, sp, #0xa0
000000000020c140	mov	x0, x19
000000000020c144	mov	w2, #0x0
000000000020c148	mov	w3, #0x0
000000000020c14c	mov	x4, #0x0
000000000020c150	bl	__ZNK8nomToken15LocantToAtomNumERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEbbPb
000000000020c154	cmn	w0, #0x1
000000000020c158	b.eq	0x20c964
000000000020c15c	ldr	w8, [sp, #0x9c]
000000000020c160	cmp	w0, w8
000000000020c164	b.ne	0x20c96c
000000000020c168	adrp	x1, 1801 ; 0x915000
000000000020c16c	add	x1, x1, #0x40f ; literal pool for: "beta"
000000000020c170	add	x0, sp, #0x40
000000000020c174	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000020c178	add	x1, sp, #0x40
000000000020c17c	mov	x0, x19
000000000020c180	mov	w2, #0x0
000000000020c184	mov	w3, #0x0
000000000020c188	mov	x4, #0x0
000000000020c18c	bl	__ZNK8nomToken15LocantToAtomNumERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEbbPb
000000000020c190	cmn	w0, #0x1
000000000020c194	cset	w21, ne
000000000020c198	ldrsb	w8, [sp, #0x57]
000000000020c19c	tbz	w8, #0x1f, 0x20c970
000000000020c1a0	ldr	x0, [sp, #0x40]
000000000020c1a4	bl	0x889280 ; symbol stub for: __ZdlPv
000000000020c1a8	b	0x20c970
000000000020c1ac	ldrb	w8, [x21, #0x17]
000000000020c1b0	sxtb	w9, w8
000000000020c1b4	ldr	x10, [x21, #0x8]
000000000020c1b8	cmp	w9, #0x0
000000000020c1bc	csel	x8, x10, x8, lt
000000000020c1c0	cbz	x8, 0x20c1e8
000000000020c1c4	mov	x0, x19
000000000020c1c8	mov	x1, x21
000000000020c1cc	mov	w2, #0x0
000000000020c1d0	mov	w3, #0x0
000000000020c1d4	mov	x4, #0x0
000000000020c1d8	bl	__ZNK8nomToken15LocantToAtomNumERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEbbPb
000000000020c1dc	mov	x24, x0
000000000020c1e0	cmn	w0, #0x1
000000000020c1e4	b.ne	0x20c0dc
000000000020c1e8	ldrb	w8, [x28, #0x17]
000000000020c1ec	sxtb	w9, w8
000000000020c1f0	ldr	x10, [x28, #0x8]
000000000020c1f4	cmp	w9, #0x0
000000000020c1f8	csel	x8, x10, x8, lt
000000000020c1fc	cbnz	x8, 0x20c25c
000000000020c200	ldrb	w8, [x21, #0x17]
000000000020c204	sxtb	w9, w8
000000000020c208	ldr	x10, [x21, #0x8]
000000000020c20c	cmp	w9, #0x0
000000000020c210	csel	x8, x10, x8, lt
000000000020c214	cbnz	x8, 0x20c25c
000000000020c218	adrp	x1, 1801 ; 0x915000
; ... (truncated 1698 instructions)
```

### `nomToken::Dekek()`

- **符号原名**：`__ZN8nomToken5DekekEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：1751 行

```asm
0000000000219868	stp	x28, x27, [sp, #-0x60]!
000000000021986c	stp	x26, x25, [sp, #0x10]
0000000000219870	stp	x24, x23, [sp, #0x20]
0000000000219874	stp	x22, x21, [sp, #0x30]
0000000000219878	stp	x20, x19, [sp, #0x40]
000000000021987c	stp	x29, x30, [sp, #0x50]
0000000000219880	add	x29, sp, #0x50
0000000000219884	sub	sp, sp, #0x4c0
0000000000219888	ldp	x9, x8, [x0, #0x128]
000000000021988c	sub	x23, x8, x9
0000000000219890	lsr	x22, x23, #3
0000000000219894	cmp	w22, #0x2
0000000000219898	b.lt	0x21b0cc
000000000021989c	mov	x19, x0
00000000002198a0	sub	x0, x29, #0xb0
00000000002198a4	mov	x1, x22
00000000002198a8	bl	__ZN5ccSetC1Ei
00000000002198ac	ldp	x9, x8, [x19, #0x140]
00000000002198b0	sub	x8, x8, x9
00000000002198b4	lsr	x1, x8, #3
00000000002198b8	add	x0, sp, #0x408
00000000002198bc	bl	__ZN5ccSetC1Ei
00000000002198c0	ldp	x9, x8, [x19, #0x140]
00000000002198c4	sub	x8, x8, x9
00000000002198c8	lsr	x8, x8, #3
00000000002198cc	cmp	w8, #0x1
00000000002198d0	b.lt	0x219950
00000000002198d4	mov	x20, #0x0
00000000002198d8	add	x21, x19, #0x48
00000000002198dc	ldr	x8, [x21]
00000000002198e0	ldr	x8, [x8, #0x138]
00000000002198e4	mov	x0, x21
00000000002198e8	blr	x8
00000000002198ec	cmp	x20, w0, sxtw
00000000002198f0	b.ge	0x219938
00000000002198f4	ldr	x8, [x19, #0x140]
00000000002198f8	ldr	x24, [x8, x20, lsl #3]
00000000002198fc	ldr	w8, [x24, #0x1c]
0000000000219900	cmp	w8, #0x6
0000000000219904	b.ne	0x219938
0000000000219908	ldr	w1, [x24, #0x14]
000000000021990c	sub	x0, x29, #0xb0
0000000000219910	mov	w2, #0x1
0000000000219914	bl	__ZN5ccSet6SetMemEib
0000000000219918	ldr	w1, [x24, #0x18]
000000000021991c	sub	x0, x29, #0xb0
0000000000219920	mov	w2, #0x1
0000000000219924	bl	__ZN5ccSet6SetMemEib
0000000000219928	add	x0, sp, #0x408
000000000021992c	mov	x1, x20
0000000000219930	mov	w2, #0x1
0000000000219934	bl	__ZN5ccSet6SetMemEib
0000000000219938	add	x20, x20, #0x1
000000000021993c	ldp	x9, x8, [x19, #0x140]
0000000000219940	sub	x8, x8, x9
0000000000219944	lsr	x8, x8, #3
0000000000219948	cmp	x20, w8, sxtw
000000000021994c	b.lt	0x2198dc
0000000000219950	ldr	w0, [sp, #0x45c]
0000000000219954	tbnz	w0, #0x1f, 0x219960
0000000000219958	cbnz	w0, 0x219970
000000000021995c	b	0x21b0bc
0000000000219960	add	x0, sp, #0x408
0000000000219964	bl	__ZNK5ccSet14CountTotalBitsEv
0000000000219968	str	w0, [sp, #0x45c]
000000000021996c	cbz	w0, 0x21b0bc
0000000000219970	add	x20, x19, #0x48
0000000000219974	mov	x0, x20
0000000000219978	mov	w1, #0x0
000000000021997c	bl	__ZNK10ccMolecule11GetRingInfoEN10ccRingInfo14PerceptionTypeE
0000000000219980	add	x1, x0, #0x4c0
0000000000219984	add	x0, sp, #0x408
0000000000219988	bl	__ZN5ccSetaNERKS_
000000000021998c	add	x0, sp, #0x3b0
0000000000219990	mov	w1, #-0x1
0000000000219994	bl	__ZN5ccSetC1Ei
0000000000219998	add	x0, sp, #0x358
000000000021999c	mov	x1, x22
00000000002199a0	bl	__ZN5ccSetC1Ei
00000000002199a4	add	x0, sp, #0x300
00000000002199a8	mov	x1, x22
00000000002199ac	bl	__ZN5ccSetC1Ei
00000000002199b0	add	x0, sp, #0x2a8
00000000002199b4	mov	x1, x22
00000000002199b8	bl	__ZN5ccSetC1Ei
00000000002199bc	add	x21, x19, #0x310
00000000002199c0	ldr	w8, [x19, #0x360]
00000000002199c4	cmn	w8, #0x1
00000000002199c8	b.eq	0x2199d8
00000000002199cc	add	x0, sp, #0x2a8
00000000002199d0	mov	x1, x21
00000000002199d4	bl	__ZN5ccSetpLERKS_
00000000002199d8	str	x21, [sp, #0x20]
00000000002199dc	add	x21, x19, #0x128
00000000002199e0	ubfx	x27, x23, #3, #32
00000000002199e4	cmp	w22, #0x1
00000000002199e8	b.lt	0x219d14
00000000002199ec	mov	x23, #0x0
00000000002199f0	mov	x0, x19
00000000002199f4	mov	x1, x23
00000000002199f8	mov	w2, #0x6
00000000002199fc	bl	__ZNK8nomToken22NumAttachedBondsOfTypeEii
0000000000219a00	cmp	w0, #0x1
0000000000219a04	b.lt	0x219c0c
0000000000219a08	ldr	x8, [x20]
0000000000219a0c	ldr	x8, [x8, #0x130]
0000000000219a10	mov	x0, x20
0000000000219a14	blr	x8
0000000000219a18	cmp	x23, w0, sxtw
0000000000219a1c	b.ge	0x219a30
0000000000219a20	ldr	x8, [x21]
0000000000219a24	ldr	x8, [x8, x23, lsl #3]
0000000000219a28	ldr	w26, [x8, #0x14]
0000000000219a2c	b	0x219a34
0000000000219a30	mov	w26, #0x0
0000000000219a34	ldr	x8, [x20]
0000000000219a38	ldr	x8, [x8, #0x130]
0000000000219a3c	mov	x0, x20
0000000000219a40	blr	x8
0000000000219a44	cmp	x23, w0, sxtw
0000000000219a48	b.ge	0x219a5c
0000000000219a4c	ldr	x8, [x21]
0000000000219a50	ldr	x8, [x8, x23, lsl #3]
0000000000219a54	ldr	w28, [x8, #0x30]
0000000000219a58	b	0x219a60
0000000000219a5c	mov	w28, #0x0
0000000000219a60	ldr	x8, [x20]
0000000000219a64	ldr	x8, [x8, #0x130]
0000000000219a68	mov	x0, x20
0000000000219a6c	blr	x8
0000000000219a70	cmp	x23, w0, sxtw
0000000000219a74	b.ge	0x219a8c
0000000000219a78	ldr	x8, [x21]
0000000000219a7c	ldr	x8, [x8, x23, lsl #3]
0000000000219a80	ldr	w8, [x8, #0x3c]
0000000000219a84	str	w8, [sp, #0x1c]
0000000000219a88	b	0x219a90
0000000000219a8c	str	wzr, [sp, #0x1c]
0000000000219a90	mov	x0, x19
0000000000219a94	mov	x1, x23
0000000000219a98	bl	__ZNK8nomToken5NatchEi
0000000000219a9c	mov	x24, x0
0000000000219aa0	ldp	x8, x9, [x19, #0x198]
0000000000219aa4	cmp	x8, x9
0000000000219aa8	b.eq	0x219ac8
0000000000219aac	ldr	w10, [x8]
0000000000219ab0	cmp	x23, x10
0000000000219ab4	b.ne	0x219ac0
0000000000219ab8	ldrsh	w10, [x8, #0x4]
0000000000219abc	add	w24, w24, w10
0000000000219ac0	add	x8, x8, #0x8
0000000000219ac4	b	0x219aa4
0000000000219ac8	mov	x0, x20
0000000000219acc	bl	__ZNK10ccMolecule14GetValenceInfoEv
0000000000219ad0	mov	x1, x23
0000000000219ad4	bl	__ZNK5ccVal18NumDativeBondsFromEi
0000000000219ad8	sub	w8, w24, w0
0000000000219adc	sub	w9, w26, w28
0000000000219ae0	sub	w10, w9, #0x57
0000000000219ae4	cmn	w10, #0x56
0000000000219ae8	b.hs	0x219af4
0000000000219aec	mov	w9, #0x0
0000000000219af0	b	0x219b00
0000000000219af4	adrp	x10, 1862 ; 0x95f000
0000000000219af8	add	x10, x10, #0xea0
0000000000219afc	ldr	w9, [x10, w9, uxtw #2]
0000000000219b00	cmp	w8, w9
0000000000219b04	b.gt	0x219bfc
0000000000219b08	mov	x0, x19
0000000000219b0c	mov	x1, x23
0000000000219b10	mov	w2, #0x2
0000000000219b14	bl	__ZNK8nomToken22NumAttachedBondsOfTypeEii
0000000000219b18	mov	x25, x0
0000000000219b1c	cmp	w24, #0x4
0000000000219b20	b.gt	0x219b40
0000000000219b24	mov	x0, x19
0000000000219b28	mov	x1, x23
0000000000219b2c	bl	__ZNK8nomToken12IsLikeSulfurEi
0000000000219b30	cmp	w0, #0x0
0000000000219b34	mov	w8, #0x1
0000000000219b38	cinc	w8, w8, ne
0000000000219b3c	b	0x219b44
0000000000219b40	mov	w8, #0x2
0000000000219b44	cmp	w25, w8
0000000000219b48	b.ge	0x219bfc
0000000000219b4c	ldr	x8, [x21]
0000000000219b50	ldr	x8, [x8, x23, lsl #3]
0000000000219b54	cbz	x8, 0x219b64
0000000000219b58	ldr	w8, [x8, #0x34]
0000000000219b5c	cmp	w8, #0x3
0000000000219b60	b.eq	0x219bfc
0000000000219b64	cbz	w28, 0x219ba8
0000000000219b68	cmp	w24, #0x3
0000000000219b6c	b.lt	0x219ba8
0000000000219b70	bl	__Z11csGetPTablev
0000000000219b74	cmp	w26, #0x34
0000000000219b78	b.hi	0x219ba0
0000000000219b7c	mov	w8, w26
0000000000219b80	mov	w9, #0x1
0000000000219b84	lsl	x8, x9, x8
0000000000219b88	mov	x9, #0x100
0000000000219b8c	movk	x9, #0x1, lsl #16
0000000000219b90	movk	x9, #0x4, lsl #32
0000000000219b94	movk	x9, #0x10, lsl #48
0000000000219b98	tst	x8, x9
0000000000219b9c	b.ne	0x219bfc
0000000000219ba0	cmp	w26, #0x54
0000000000219ba4	b.eq	0x219bfc
0000000000219ba8	ldr	w8, [sp, #0x1c]
0000000000219bac	cbz	w8, 0x219c48
0000000000219bb0	cmp	w24, #0x3
0000000000219bb4	b.ne	0x219c48
0000000000219bb8	bl	__Z11csGetPTablev
0000000000219bbc	cmp	w26, #0x32
0000000000219bc0	b.hi	0x219be4
0000000000219bc4	mov	w8, w26
0000000000219bc8	mov	w9, #0x1
0000000000219bcc	lsl	x8, x9, x8
0000000000219bd0	mov	x9, #0x4040
0000000000219bd4	movk	x9, #0x1, lsl #32
0000000000219bd8	movk	x9, #0x4, lsl #48
0000000000219bdc	tst	x8, x9
0000000000219be0	b.ne	0x219bec
0000000000219be4	cmp	w26, #0x52
0000000000219be8	b.ne	0x219c0c
0000000000219bec	mov	x0, x19
0000000000219bf0	mov	x1, x23
0000000000219bf4	bl	__ZNK8nomToken17TotalNumHydrogensEi
0000000000219bf8	cbnz	w0, 0x219c0c
0000000000219bfc	add	x0, sp, #0x2a8
0000000000219c00	mov	x1, x23
0000000000219c04	mov	w2, #0x1
0000000000219c08	bl	__ZN5ccSet6SetMemEib
0000000000219c0c	ldr	x8, [x21]
0000000000219c10	ldr	x24, [x8, x23, lsl #3]
0000000000219c14	cbz	x24, 0x219c38
0000000000219c18	ldr	w8, [x24, #0x34]
0000000000219c1c	cmp	w8, #0x1
0000000000219c20	b.ne	0x219c38
0000000000219c24	add	x0, sp, #0x3b0
0000000000219c28	mov	x1, x23
0000000000219c2c	mov	w2, #0x1
0000000000219c30	bl	__ZN5ccSet6SetMemEib
0000000000219c34	str	wzr, [x24, #0x34]
0000000000219c38	add	x23, x23, #0x1
0000000000219c3c	cmp	x23, x27
0000000000219c40	b.ne	0x2199f0
0000000000219c44	b	0x219d14
0000000000219c48	cmp	w24, #0x2
0000000000219c4c	b.ne	0x219c0c
; ... (truncated 1501 instructions)
```

### `nomToken::MergeLigand(nomToken&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, bool, bool, bool, bool)`

- **符号原名**：`__ZN8nomToken11MergeLigandERS_RKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEEbbbb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：1748 行

```asm
00000000001ff690	sub	sp, sp, #0x1c0
00000000001ff694	stp	x28, x27, [sp, #0x160]
00000000001ff698	stp	x26, x25, [sp, #0x170]
00000000001ff69c	stp	x24, x23, [sp, #0x180]
00000000001ff6a0	stp	x22, x21, [sp, #0x190]
00000000001ff6a4	stp	x20, x19, [sp, #0x1a0]
00000000001ff6a8	stp	x29, x30, [sp, #0x1b0]
00000000001ff6ac	add	x29, sp, #0x1b0
00000000001ff6b0	mov	x19, x6
00000000001ff6b4	stp	w4, w5, [sp, #0x20]
00000000001ff6b8	str	w3, [sp, #0x28]
00000000001ff6bc	str	x2, [sp, #0x30]
00000000001ff6c0	mov	x21, x1
00000000001ff6c4	mov	x22, x0
00000000001ff6c8	adrp	x8, 1957 ; 0x9a4000
00000000001ff6cc	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000001ff6d0	ldr	x8, [x8]
00000000001ff6d4	stur	x8, [x29, #-0x68]
00000000001ff6d8	ldp	x8, x9, [x1, #0x198]
00000000001ff6dc	cmp	x8, x9
00000000001ff6e0	b.ne	0x1ff6fc
00000000001ff6e4	mov	x0, x21
00000000001ff6e8	mov	w1, #-0x1
00000000001ff6ec	mov	w2, #0x1
00000000001ff6f0	mov	w3, #0x0
00000000001ff6f4	bl	__ZN8nomToken15CreateAttachOutEibb
00000000001ff6f8	ldp	x8, x9, [x21, #0x198]
00000000001ff6fc	sub	x10, x29, #0xa0
00000000001ff700	sub	x9, x9, #0x8
00000000001ff704	cmp	w19, #0x0
00000000001ff708	csel	x8, x9, x8, ne
00000000001ff70c	ldr	w9, [x8]
00000000001ff710	str	x9, [sp, #0x10]
00000000001ff714	stur	w9, [x29, #-0x84]
00000000001ff718	ldrsh	w8, [x8, #0x4]
00000000001ff71c	str	w8, [sp, #0x2c]
00000000001ff720	ldr	x9, [sp, #0x30]
00000000001ff724	ldrsb	w8, [x9, #0x17]
00000000001ff728	tbnz	w8, #0x1f, 0x1ff74c
00000000001ff72c	and	w8, w8, #0xff
00000000001ff730	ldr	q0, [x9]
00000000001ff734	str	q0, [x10]
00000000001ff738	ldr	x9, [x9, #0x10]
00000000001ff73c	stur	x9, [x29, #-0x90]
00000000001ff740	mov	w9, #-0x1
00000000001ff744	stur	w9, [x29, #-0xa4]
00000000001ff748	b	0x1ff770
00000000001ff74c	ldp	x1, x2, [x9]
00000000001ff750	sub	x0, x29, #0xa0
00000000001ff754	mov	x20, x9
00000000001ff758	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000001ff75c	ldrsb	w9, [x20, #0x17]
00000000001ff760	and	w8, w9, #0xff
00000000001ff764	mov	w10, #-0x1
00000000001ff768	stur	w10, [x29, #-0xa4]
00000000001ff76c	tbnz	w9, #0x1f, 0x1ff8b4
00000000001ff770	mov	w9, #0x0
00000000001ff774	mov	w10, w8
00000000001ff778	str	w19, [sp, #0x1c]
00000000001ff77c	cbz	x10, 0x1ff7b8
00000000001ff780	ldr	w10, [x21, #0x30]
00000000001ff784	cmp	w10, #0x3
00000000001ff788	b.ne	0x1ffca4
00000000001ff78c	ldr	w10, [x21, #0x34]
00000000001ff790	cmp	w10, #0x48
00000000001ff794	b.ne	0x1ffca4
00000000001ff798	cbz	w9, 0x1ff808
00000000001ff79c	ldr	x8, [sp, #0x30]
00000000001ff7a0	ldr	x8, [x8, #0x8]
00000000001ff7a4	cmp	x8, #0x1
00000000001ff7a8	b.ne	0x1ffca4
00000000001ff7ac	ldr	x8, [sp, #0x30]
00000000001ff7b0	ldr	x9, [x8]
00000000001ff7b4	b	0x1ff814
00000000001ff7b8	cbz	x22, 0x1ffa04
00000000001ff7bc	ldr	w8, [x22, #0x30]
00000000001ff7c0	cmp	w8, #0x28
00000000001ff7c4	b.hi	0x1ff8c0
00000000001ff7c8	mov	w9, #0x1
00000000001ff7cc	lsl	x8, x9, x8
00000000001ff7d0	mov	x9, #0x1a000000000
00000000001ff7d4	tst	x8, x9
00000000001ff7d8	b.eq	0x1ff8c0
00000000001ff7dc	ldr	w8, [x21, #0x30]
00000000001ff7e0	cmp	w8, #0x28
00000000001ff7e4	b.hi	0x1ff8d0
00000000001ff7e8	mov	w9, #0x1
00000000001ff7ec	lsl	x9, x9, x8
00000000001ff7f0	mov	x10, #0x1a000000000
00000000001ff7f4	tst	x9, x10
00000000001ff7f8	b.eq	0x1ff8d0
00000000001ff7fc	mov	w9, #0x1
00000000001ff800	cbnz	w9, 0x1ff8e0
00000000001ff804	b	0x1ffa04
00000000001ff808	ldr	x9, [sp, #0x30]
00000000001ff80c	cmp	w8, #0x1
00000000001ff810	b.ne	0x1ffca4
00000000001ff814	cbz	x22, 0x1ffca4
00000000001ff818	ldrb	w8, [x9]
00000000001ff81c	cmp	w8, #0x6e
00000000001ff820	b.ne	0x1ffca4
00000000001ff824	ldr	w8, [x22, #0x30]
00000000001ff828	cmp	w8, #0x28
00000000001ff82c	b.hi	0x1ffc98
00000000001ff830	mov	w9, #0x1
00000000001ff834	lsl	x8, x9, x8
00000000001ff838	mov	x9, #0x1a000000000
00000000001ff83c	tst	x8, x9
00000000001ff840	b.eq	0x1ffc98
00000000001ff844	adrp	x1, 1822 ; 0x91d000
00000000001ff848	add	x1, x1, #0x14e ; literal pool for: "n2"
00000000001ff84c	add	x0, sp, #0xb0
00000000001ff850	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001ff854	add	x1, sp, #0xb0
00000000001ff858	mov	x0, x22
00000000001ff85c	ldr	w2, [sp, #0x28]
00000000001ff860	mov	w3, #0x0
00000000001ff864	mov	x4, #0x0
00000000001ff868	bl	__ZNK8nomToken15LocantToAtomNumERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEbbPb
00000000001ff86c	mov	x28, x0
00000000001ff870	stur	w0, [x29, #-0xa4]
00000000001ff874	ldrsb	w8, [sp, #0xc7]
00000000001ff878	tbz	w8, #0x1f, 0x1ff884
00000000001ff87c	ldr	x0, [sp, #0xb0]
00000000001ff880	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001ff884	cmn	w28, #0x1
00000000001ff888	b.eq	0x1ffca4
00000000001ff88c	mov	x0, x22
00000000001ff890	mov	x1, x28
00000000001ff894	mov	w2, #0x0
00000000001ff898	mov	w3, #0x0
00000000001ff89c	bl	__ZNK8nomToken12FreeValencesEibb
00000000001ff8a0	ldr	w8, [sp, #0x2c]
00000000001ff8a4	cmp	w0, w8
00000000001ff8a8	b.lt	0x1ffca4
00000000001ff8ac	add	x26, x22, #0x180
00000000001ff8b0	b	0x1ffcd0
00000000001ff8b4	ldr	x10, [x20, #0x8]
00000000001ff8b8	mov	w9, #0x1
00000000001ff8bc	b	0x1ff778
00000000001ff8c0	ldr	w8, [x22, #0x34]
00000000001ff8c4	cmp	w8, #0x47
00000000001ff8c8	b.eq	0x1ff7dc
00000000001ff8cc	b	0x1ffa04
00000000001ff8d0	ldr	w9, [x21, #0x34]
00000000001ff8d4	cmp	w9, #0x47
00000000001ff8d8	cset	w9, eq
00000000001ff8dc	cbz	w9, 0x1ffa04
00000000001ff8e0	cmp	w8, #0x5a
00000000001ff8e4	b.eq	0x1ffa04
00000000001ff8e8	adrp	x1, 1822 ; 0x91d000
00000000001ff8ec	add	x1, x1, #0x14e ; literal pool for: "n2"
00000000001ff8f0	add	x23, sp, #0xb0
00000000001ff8f4	add	x0, sp, #0xb0
00000000001ff8f8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001ff8fc	add	x19, x22, #0x168
00000000001ff900	add	x27, x22, #0x170
00000000001ff904	add	x28, sp, #0x50
00000000001ff908	mov	w24, #0x27
00000000001ff90c	adrp	x20, 1814 ; 0x915000
00000000001ff910	add	x20, x20, #0x4b1 ; literal pool for: "'"
00000000001ff914	ldrb	w8, [sp, #0xc7]
00000000001ff918	sxtb	w9, w8
00000000001ff91c	ldr	x10, [sp, #0xb8]
00000000001ff920	cmp	w9, #0x0
00000000001ff924	csel	x26, x10, x8, lt
00000000001ff928	add	x1, x26, #0x1
00000000001ff92c	add	x0, sp, #0x50
00000000001ff930	sub	x2, x29, #0x80
00000000001ff934	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ENS_24__uninitialized_size_tagEmRKS4_
00000000001ff938	ldrsb	w8, [sp, #0x67]
00000000001ff93c	ldr	x9, [sp, #0x50]
00000000001ff940	cmp	w8, #0x0
00000000001ff944	csel	x25, x9, x28, lt
00000000001ff948	cbz	x26, 0x1ff968
00000000001ff94c	ldrsb	w8, [sp, #0xc7]
00000000001ff950	ldr	x9, [sp, #0xb0]
00000000001ff954	cmp	w8, #0x0
00000000001ff958	csel	x1, x9, x23, lt
00000000001ff95c	mov	x0, x25
00000000001ff960	mov	x2, x26
00000000001ff964	bl	0x889694 ; symbol stub for: _memmove
00000000001ff968	strh	w24, [x25, x26]
00000000001ff96c	add	x1, sp, #0x50
00000000001ff970	mov	x0, x19
00000000001ff974	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEiEENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE4findIS7_EENS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEERKT_
00000000001ff978	mov	x25, x0
00000000001ff97c	ldrsb	w8, [sp, #0x67]
00000000001ff980	tbz	w8, #0x1f, 0x1ff98c
00000000001ff984	ldr	x0, [sp, #0x50]
00000000001ff988	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001ff98c	cmp	x27, x25
00000000001ff990	b.eq	0x1ff9a4
00000000001ff994	add	x0, sp, #0xb0
00000000001ff998	mov	x1, x20
00000000001ff99c	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000001ff9a0	b	0x1ff914
00000000001ff9a4	add	x1, sp, #0xb0
00000000001ff9a8	mov	x0, x22
00000000001ff9ac	mov	w2, #0x0
00000000001ff9b0	mov	w3, #0x0
00000000001ff9b4	mov	x4, #0x0
00000000001ff9b8	bl	__ZNK8nomToken15LocantToAtomNumERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEbbPb
00000000001ff9bc	mov	x19, x0
00000000001ff9c0	cmn	w0, #0x1
00000000001ff9c4	b.eq	0x1ff9e8
00000000001ff9c8	mov	x0, x22
00000000001ff9cc	mov	x1, x19
00000000001ff9d0	mov	w2, #0x0
00000000001ff9d4	mov	w3, #0x0
00000000001ff9d8	bl	__ZNK8nomToken12FreeValencesEibb
00000000001ff9dc	cmp	w0, #0x1
00000000001ff9e0	b.lt	0x1ff9e8
00000000001ff9e4	stur	w19, [x29, #-0xa4]
00000000001ff9e8	ldrsb	w8, [sp, #0xc7]
00000000001ff9ec	tbz	w8, #0x1f, 0x1ff9f8
00000000001ff9f0	ldr	x0, [sp, #0xb0]
00000000001ff9f4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001ff9f8	ldur	w8, [x29, #-0xa4]
00000000001ff9fc	cmn	w8, #0x1
00000000001ffa00	b.ne	0x200b54
00000000001ffa04	add	x27, x22, #0x180
00000000001ffa08	ldp	x25, x8, [x22, #0x180]
00000000001ffa0c	cmp	x25, x8
00000000001ffa10	b.eq	0x1ffa5c
00000000001ffa14	add	x19, x22, #0x2b8
00000000001ffa18	add	x20, x22, #0x260
00000000001ffa1c	ldr	w1, [x25]
00000000001ffa20	mov	x0, x19
00000000001ffa24	bl	__ZNK5ccSet5IsMemEi
00000000001ffa28	tbnz	w0, #0x0, 0x1ffa4c
00000000001ffa2c	ldr	w1, [x25]
00000000001ffa30	mov	x0, x20
00000000001ffa34	bl	__ZNK5ccSet5IsMemEi
00000000001ffa38	tbnz	w0, #0x0, 0x1ffa4c
00000000001ffa3c	add	x25, x25, #0x8
00000000001ffa40	ldr	x8, [x22, #0x188]
00000000001ffa44	cmp	x25, x8
00000000001ffa48	b.ne	0x1ffa1c
00000000001ffa4c	mov	x20, x25
00000000001ffa50	ldr	x25, [x22, #0x188]
00000000001ffa54	cmp	x20, x25
00000000001ffa58	b.ne	0x1ffa60
00000000001ffa5c	ldr	x20, [x27]
00000000001ffa60	cmp	x20, x25
00000000001ffa64	b.eq	0x1ffeb0
00000000001ffa68	ldr	w8, [sp, #0x28]
00000000001ffa6c	tbz	w8, #0x0, 0x1ffbd4
00000000001ffa70	ldr	x8, [sp, #0x10]
00000000001ffa74	tbnz	w8, #0x1f, 0x1ffc44
; ... (truncated 1498 instructions)
```

### `nomToken::MergeCounterion(nomToken&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, bool, bool)`

- **符号原名**：`__ZN8nomToken15MergeCounterionERS_RKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEES9_bb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：1641 行

```asm
0000000000205a7c	stp	d9, d8, [sp, #-0x70]!
0000000000205a80	stp	x28, x27, [sp, #0x10]
0000000000205a84	stp	x26, x25, [sp, #0x20]
0000000000205a88	stp	x24, x23, [sp, #0x30]
0000000000205a8c	stp	x22, x21, [sp, #0x40]
0000000000205a90	stp	x20, x19, [sp, #0x50]
0000000000205a94	stp	x29, x30, [sp, #0x60]
0000000000205a98	add	x29, sp, #0x60
0000000000205a9c	sub	sp, sp, #0x420
0000000000205aa0	str	w5, [sp, #0xc]
0000000000205aa4	mov	x23, x4
0000000000205aa8	mov	x25, x3
0000000000205aac	mov	x21, x2
0000000000205ab0	mov	x20, x1
0000000000205ab4	mov	x19, x0
0000000000205ab8	adrp	x8, 1951 ; 0x9a4000
0000000000205abc	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
0000000000205ac0	ldr	x8, [x8]
0000000000205ac4	stur	x8, [x29, #-0x70]
0000000000205ac8	ldr	w8, [x1, #0x1c8]
0000000000205acc	cmn	w8, #0x1
0000000000205ad0	b.ne	0x205ae8
0000000000205ad4	ldp	x9, x8, [x19, #0x128]
0000000000205ad8	sub	x8, x8, x9
0000000000205adc	lsr	x8, x8, #3
0000000000205ae0	sub	w8, w8, #0x1
0000000000205ae4	str	w8, [x20, #0x1c8]
0000000000205ae8	ldp	w8, w9, [x20, #0x30]
0000000000205aec	cmp	w9, #0x11
0000000000205af0	ccmp	w8, #0xe, #0x4, ne
0000000000205af4	ldr	w8, [x20, #0x38]
0000000000205af8	ccmp	w8, #0x2, #0x8, eq
0000000000205afc	b.lt	0x205b7c
0000000000205b00	ldp	x9, x8, [x20, #0x128]
0000000000205b04	sub	x8, x8, x9
0000000000205b08	and	x8, x8, #0x7fffffff8
0000000000205b0c	cmp	x8, #0x8
0000000000205b10	b.ne	0x205b7c
0000000000205b14	mov	x0, x20
0000000000205b18	ldr	x8, [x0, #0x48]!
0000000000205b1c	ldr	x8, [x8, #0x130]
0000000000205b20	blr	x8
0000000000205b24	cmp	w0, #0x1
0000000000205b28	b.lt	0x205b7c
0000000000205b2c	ldr	x8, [x20, #0x128]
0000000000205b30	ldr	x8, [x8]
0000000000205b34	ldr	w9, [x8, #0x14]
0000000000205b38	cmp	w9, #0x1
0000000000205b3c	b.ne	0x205b7c
0000000000205b40	ldrh	w8, [x8, #0x38]
0000000000205b44	cbnz	w8, 0x205b7c
0000000000205b48	mov	x0, x19
0000000000205b4c	bl	__ZNK8nomToken7IsMetalEv
0000000000205b50	tbnz	w0, #0x0, 0x205b7c
0000000000205b54	cbz	x19, 0x205b70
0000000000205b58	ldr	w8, [x19, #0x30]
0000000000205b5c	cmp	w8, #0x3
0000000000205b60	b.ne	0x205b70
0000000000205b64	ldr	w8, [x19, #0x34]
0000000000205b68	cmp	w8, #0x43
0000000000205b6c	b.eq	0x205b7c
0000000000205b70	ldp	x8, x9, [x19, #0x198]
0000000000205b74	cmp	x8, x9
0000000000205b78	b.eq	0x206eac
0000000000205b7c	ldp	x24, x8, [x20, #0x198]
0000000000205b80	cmp	x24, x8
0000000000205b84	b.eq	0x205bb8
0000000000205b88	ldr	x8, [x19]
0000000000205b8c	ldr	x8, [x8, #0x60]
0000000000205b90	mov	x0, x19
0000000000205b94	blr	x8
0000000000205b98	ldrh	w8, [x24, #0x4]
0000000000205b9c	cmp	w8, w0, uxth
0000000000205ba0	b.eq	0x205bb8
0000000000205ba4	add	x24, x24, #0x8
0000000000205ba8	ldr	x8, [x20, #0x1a0]
0000000000205bac	cmp	x24, x8
0000000000205bb0	b.ne	0x205b80
0000000000205bb4	ldr	x24, [x20, #0x198]
0000000000205bb8	cbz	w23, 0x205c20
0000000000205bbc	ldp	x9, x8, [x20, #0x198]
0000000000205bc0	sub	x9, x8, x9
0000000000205bc4	cmp	x9, #0x9
0000000000205bc8	b.lo	0x205c20
0000000000205bcc	mov	x23, #0x0
0000000000205bd0	add	x22, x24, #0x8
0000000000205bd4	cmp	x22, x8
0000000000205bd8	b.eq	0x205c20
0000000000205bdc	ldr	x8, [x19]
0000000000205be0	ldr	x8, [x8, #0x60]
0000000000205be4	mov	x0, x19
0000000000205be8	blr	x8
0000000000205bec	ldrh	w8, [x22, #0x4]
0000000000205bf0	cmp	w8, w0, uxth
0000000000205bf4	b.ne	0x205c1c
0000000000205bf8	add	x24, x24, #0x8
0000000000205bfc	add	x23, x23, #0x1
0000000000205c00	ldp	x9, x8, [x20, #0x198]
0000000000205c04	sub	x9, x8, x9
0000000000205c08	asr	x9, x9, #3
0000000000205c0c	sub	x9, x9, #0x1
0000000000205c10	add	x22, x22, #0x8
0000000000205c14	cmp	x9, x23
0000000000205c18	b.hi	0x205bd4
0000000000205c1c	sub	x24, x22, #0x8
0000000000205c20	ldr	x8, [x20, #0x1a0]
0000000000205c24	cmp	x24, x8
0000000000205c28	b.eq	0x2071dc
0000000000205c2c	ldr	w23, [x24]
0000000000205c30	ldrsh	w24, [x24, #0x4]
0000000000205c34	mov	w9, #-0x1
0000000000205c38	stp	w9, w23, [sp, #0x98]
0000000000205c3c	ldrb	w9, [x21, #0x17]
0000000000205c40	sxtb	w10, w9
0000000000205c44	ldr	x11, [x21, #0x8]
0000000000205c48	cmp	w10, #0x0
0000000000205c4c	csel	x9, x11, x9, lt
0000000000205c50	cbz	x9, 0x205d60
0000000000205c54	cmp	w24, #0x1
0000000000205c58	b.ne	0x206240
0000000000205c5c	ldr	w8, [x20, #0x34]
0000000000205c60	cmp	w8, #0x3d
0000000000205c64	b.ne	0x206240
0000000000205c68	add	x8, sp, #0xa0
0000000000205c6c	mov	x0, x19
0000000000205c70	bl	__ZNK8nomToken9FindAcidsEv
0000000000205c74	mov	x0, x19
0000000000205c78	mov	x1, x21
0000000000205c7c	mov	w2, #0x0
0000000000205c80	mov	w3, #0x0
0000000000205c84	mov	x4, #0x0
0000000000205c88	bl	__ZNK8nomToken15LocantToAtomNumERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEbbPb
0000000000205c8c	mov	x26, x0
0000000000205c90	add	x0, sp, #0xa0
0000000000205c94	mov	x1, x26
0000000000205c98	bl	__ZNK5ccSet5IsMemEi
0000000000205c9c	tbnz	w0, #0x0, 0x205d44
0000000000205ca0	ldrb	w8, [x21, #0x17]
0000000000205ca4	sxtb	w9, w8
0000000000205ca8	ldr	x10, [x21, #0x8]
0000000000205cac	cmp	w9, #0x0
0000000000205cb0	csel	x26, x10, x8, lt
0000000000205cb4	add	x1, x26, #0x4
0000000000205cb8	add	x22, sp, #0x40
0000000000205cbc	add	x0, sp, #0x40
0000000000205cc0	add	x2, sp, #0x38
0000000000205cc4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ENS_24__uninitialized_size_tagEmRKS4_
0000000000205cc8	ldrsb	w8, [sp, #0x57]
0000000000205ccc	ldr	x9, [sp, #0x40]
0000000000205cd0	cmp	w8, #0x0
0000000000205cd4	csel	x27, x9, x22, lt
0000000000205cd8	cbz	x26, 0x205cf8
0000000000205cdc	ldrsb	w8, [x21, #0x17]
0000000000205ce0	ldr	x9, [x21]
0000000000205ce4	cmp	w8, #0x0
0000000000205ce8	csel	x1, x9, x21, lt
0000000000205cec	mov	x0, x27
0000000000205cf0	mov	x2, x26
0000000000205cf4	bl	0x889694 ; symbol stub for: _memmove
0000000000205cf8	add	x8, x27, x26
0000000000205cfc	mov	w9, #0x6361
0000000000205d00	movk	w9, #0x6469, lsl #16
0000000000205d04	str	w9, [x8]
0000000000205d08	strb	wzr, [x8, #0x4]
0000000000205d0c	add	x1, sp, #0x40
0000000000205d10	mov	x0, x19
0000000000205d14	mov	w2, #0x0
0000000000205d18	mov	w3, #0x0
0000000000205d1c	mov	x4, #0x0
0000000000205d20	bl	__ZNK8nomToken15LocantToAtomNumERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEbbPb
0000000000205d24	mov	x26, x0
0000000000205d28	add	x0, sp, #0xa0
0000000000205d2c	mov	x1, x26
0000000000205d30	bl	__ZNK5ccSet5IsMemEi
0000000000205d34	mov	x27, x0
0000000000205d38	ldrsb	w8, [sp, #0x57]
0000000000205d3c	tbnz	w8, #0x1f, 0x2061d0
0000000000205d40	cbz	w27, 0x2061dc
0000000000205d44	add	x0, sp, #0xa0
0000000000205d48	bl	__ZN5ccSet5clearEv
0000000000205d4c	add	x0, sp, #0xa0
0000000000205d50	mov	x1, x26
0000000000205d54	mov	w2, #0x1
0000000000205d58	bl	__ZN5ccSet6SetMemEib
0000000000205d5c	b	0x2061e4
0000000000205d60	ldp	x22, x9, [x19, #0x198]
0000000000205d64	cmp	x22, x9
0000000000205d68	b.eq	0x205e28
0000000000205d6c	ldr	x10, [x20, #0x198]
0000000000205d70	sub	x8, x8, x10
0000000000205d74	asr	x10, x8, #3
0000000000205d78	sub	x9, x9, x22
0000000000205d7c	ldr	w11, [x20, #0x38]
0000000000205d80	cmp	x10, x9, asr #3
0000000000205d84	ccmp	w11, #0x1, #0x0, ne
0000000000205d88	b.ne	0x205dac
0000000000205d8c	add	x1, x19, #0x198
0000000000205d90	lsr	x2, x8, #3
0000000000205d94	mov	x0, x19
0000000000205d98	mov	x3, x24
0000000000205d9c	bl	__ZN8nomToken18AtomsAreEquivalentERK12BondOrderMapii
0000000000205da0	tbnz	w0, #0x0, 0x205dac
0000000000205da4	mov	w8, #0x1
0000000000205da8	strb	w8, [x19, #0x1d2]
0000000000205dac	mov	x8, x22
0000000000205db0	ldr	w9, [x8], #0x8
0000000000205db4	str	w9, [sp, #0x98]
0000000000205db8	ldr	x9, [x19, #0x1a0]
0000000000205dbc	cmp	x8, x9
0000000000205dc0	b.eq	0x205de4
0000000000205dc4	ldr	w10, [x8]
0000000000205dc8	stur	w10, [x8, #-0x8]
0000000000205dcc	ldrh	w10, [x8, #0x4]
0000000000205dd0	sturh	w10, [x8, #-0x4]
0000000000205dd4	add	x8, x8, #0x8
0000000000205dd8	cmp	x8, x9
0000000000205ddc	b.ne	0x205dc4
0000000000205de0	sub	x22, x8, #0x8
0000000000205de4	str	x22, [x19, #0x1a0]
0000000000205de8	ldr	w8, [x19, #0x30]
0000000000205dec	cmp	w8, #0x28
0000000000205df0	mov	w9, #0x1
0000000000205df4	lsl	x9, x9, x8
0000000000205df8	mov	x10, #0x8
0000000000205dfc	movk	x10, #0x100, lsl #16
0000000000205e00	movk	x10, #0x1a0, lsl #32
0000000000205e04	and	x9, x9, x10
0000000000205e08	ccmp	x9, #0x0, #0x4, ls
0000000000205e0c	b.eq	0x206624
0000000000205e10	ldr	w9, [x19, #0x34]
0000000000205e14	cmp	w9, #0x25
0000000000205e18	b.ne	0x206630
0000000000205e1c	cmp	w24, #0x2
0000000000205e20	b.ge	0x206668
0000000000205e24	b	0x2066b0
0000000000205e28	add	x0, sp, #0xa0
0000000000205e2c	mov	w1, #-0x1
0000000000205e30	bl	__ZN5ccSetC1Ei
0000000000205e34	ldr	w8, [x20, #0x34]
0000000000205e38	cmp	w8, #0x3c
0000000000205e3c	b.ne	0x206028
0000000000205e40	add	x26, x19, #0x260
0000000000205e44	mov	x0, x26
0000000000205e48	mov	w1, #-0x1
0000000000205e4c	bl	__ZNK5ccSet7NextMemEi
0000000000205e50	mov	x27, x0
0000000000205e54	add	x25, x19, #0x48
0000000000205e58	mov	w28, #0x1
0000000000205e5c	mov	x22, #0x4000000040000
0000000000205e60	movk	x22, #0x1
; ... (truncated 1391 instructions)
```

### `nomToken::LocantToAtomNum(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, bool, bool, bool*) const`

- **符号原名**：`__ZNK8nomToken15LocantToAtomNumERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEbbPb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：1447 行

```asm
00000000001fb138	sub	sp, sp, #0x140
00000000001fb13c	stp	x28, x27, [sp, #0xe0]
00000000001fb140	stp	x26, x25, [sp, #0xf0]
00000000001fb144	stp	x24, x23, [sp, #0x100]
00000000001fb148	stp	x22, x21, [sp, #0x110]
00000000001fb14c	stp	x20, x19, [sp, #0x120]
00000000001fb150	stp	x29, x30, [sp, #0x130]
00000000001fb154	add	x29, sp, #0x130
00000000001fb158	ldrb	w8, [x1, #0x17]
00000000001fb15c	sxtb	w9, w8
00000000001fb160	ldr	x10, [x1, #0x8]
00000000001fb164	cmp	w9, #0x0
00000000001fb168	csel	x8, x10, x8, lt
00000000001fb16c	cbz	x8, 0x1fc124
00000000001fb170	mov	x21, x1
00000000001fb174	mov	x20, x0
00000000001fb178	str	x4, [sp, #0x10]
00000000001fb17c	stp	w3, w2, [sp, #0x20]
00000000001fb180	add	x0, x0, #0x168
00000000001fb184	str	x0, [sp, #0x30]
00000000001fb188	bl	__ZNKSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEiEENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE4findIS7_EENS_21__tree_const_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEERKT_
00000000001fb18c	add	x8, x20, #0x170
00000000001fb190	str	x0, [sp, #0x38]
00000000001fb194	str	x8, [sp, #0x28]
00000000001fb198	cmp	x8, x0
00000000001fb19c	cset	w8, eq
00000000001fb1a0	str	w8, [sp, #0x1c]
00000000001fb1a4	b.eq	0x1fb1fc
00000000001fb1a8	ldr	x8, [x20]
00000000001fb1ac	ldr	x8, [x8, #0x58]
00000000001fb1b0	mov	x0, x20
00000000001fb1b4	blr	x8
00000000001fb1b8	cbz	w0, 0x1fb450
00000000001fb1bc	ldrb	w9, [x21, #0x17]
00000000001fb1c0	sxtb	w10, w9
00000000001fb1c4	ldr	x8, [x21]
00000000001fb1c8	cmp	w10, #0x0
00000000001fb1cc	csel	x10, x8, x21, lt
00000000001fb1d0	ldrb	w10, [x10]
00000000001fb1d4	adrp	x11, 1961 ; 0x9a4000
00000000001fb1d8	ldr	x11, [x11, #0xf8] ; literal pool symbol address: __DefaultRuneLocale
00000000001fb1dc	add	x10, x11, x10, lsl #2
00000000001fb1e0	ldr	w10, [x10, #0x3c]
00000000001fb1e4	tbnz	w10, #0xa, 0x1fb204
00000000001fb1e8	tbnz	w9, #0x7, 0x1fb2f8
00000000001fb1ec	cmp	w9, #0x1
00000000001fb1f0	b.ne	0x1fb450
00000000001fb1f4	and	w8, w8, #0xff
00000000001fb1f8	b	0x1fb308
00000000001fb1fc	mov	w25, #-0x1
00000000001fb200	b	0x1fb610
00000000001fb204	sxtb	w8, w9
00000000001fb208	ldr	x10, [x21, #0x8]
00000000001fb20c	cmp	w8, #0x0
00000000001fb210	csel	x22, x10, x9, lt
00000000001fb214	add	x1, x22, #0x4
00000000001fb218	add	x19, sp, #0x80
00000000001fb21c	add	x0, sp, #0x80
00000000001fb220	add	x2, sp, #0x58
00000000001fb224	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ENS_24__uninitialized_size_tagEmRKS4_
00000000001fb228	ldrsb	w8, [sp, #0x97]
00000000001fb22c	ldr	x9, [sp, #0x80]
00000000001fb230	cmp	w8, #0x0
00000000001fb234	csel	x23, x9, x19, lt
00000000001fb238	cbz	x22, 0x1fb258
00000000001fb23c	ldrsb	w8, [x21, #0x17]
00000000001fb240	ldr	x9, [x21]
00000000001fb244	cmp	w8, #0x0
00000000001fb248	csel	x1, x9, x21, lt
00000000001fb24c	mov	x0, x23
00000000001fb250	mov	x2, x22
00000000001fb254	bl	0x889694 ; symbol stub for: _memmove
00000000001fb258	add	x8, x23, x22
00000000001fb25c	mov	w9, #0x6361
00000000001fb260	movk	w9, #0x6469, lsl #16
00000000001fb264	str	w9, [x8]
00000000001fb268	strb	wzr, [x8, #0x4]
00000000001fb26c	add	x1, sp, #0x80
00000000001fb270	ldr	x25, [sp, #0x30]
00000000001fb274	mov	x0, x25
00000000001fb278	bl	__ZNKSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEiEENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE4findIS7_EENS_21__tree_const_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEERKT_
00000000001fb27c	ldr	w19, [sp, #0x24]
00000000001fb280	ldr	x23, [sp, #0x28]
00000000001fb284	adrp	x22, 1818 ; 0x915000
00000000001fb288	add	x22, x22, #0x4b1 ; literal pool for: "'"
00000000001fb28c	ldr	w24, [sp, #0x20]
00000000001fb290	cmp	x23, x0
00000000001fb294	b.eq	0x1fb2f0
00000000001fb298	add	x1, sp, #0x80
00000000001fb29c	mov	x0, x20
00000000001fb2a0	mov	x2, x19
00000000001fb2a4	mov	x3, x24
00000000001fb2a8	mov	x4, #0x0
00000000001fb2ac	bl	__ZNK8nomToken15LocantToAtomNumERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEbbPb
00000000001fb2b0	mov	x28, x0
00000000001fb2b4	cmn	w0, #0x1
00000000001fb2b8	b.eq	0x1fb2f0
00000000001fb2bc	mov	x0, x20
00000000001fb2c0	mov	x1, x28
00000000001fb2c4	mov	w2, #0x1
00000000001fb2c8	mov	w3, #0x1
00000000001fb2cc	bl	__ZNK8nomToken12FreeValencesEibb
00000000001fb2d0	cbnz	w0, 0x1fb438
00000000001fb2d4	add	x0, sp, #0x80
00000000001fb2d8	mov	x1, x22
00000000001fb2dc	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000001fb2e0	add	x1, sp, #0x80
00000000001fb2e4	mov	x0, x25
00000000001fb2e8	bl	__ZNKSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEiEENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE4findIS7_EENS_21__tree_const_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEERKT_
00000000001fb2ec	b	0x1fb290
00000000001fb2f0	mov	w19, #0x1
00000000001fb2f4	b	0x1fb43c
00000000001fb2f8	ldr	x9, [x21, #0x8]
00000000001fb2fc	cmp	x9, #0x1
00000000001fb300	b.ne	0x1fb450
00000000001fb304	ldrb	w8, [x8]
00000000001fb308	cmp	w8, #0x6f
00000000001fb30c	b.ne	0x1fb450
00000000001fb310	ldp	x27, x8, [x20, #0x180]
00000000001fb314	cmp	x27, x8
00000000001fb318	b.eq	0x1fb50c
00000000001fb31c	add	x22, x20, #0x48
00000000001fb320	mov	w25, #0x1
00000000001fb324	mov	x19, #0x4000000040000
00000000001fb328	movk	x19, #0x1
00000000001fb32c	ldr	w1, [x27]
00000000001fb330	mov	x0, x20
00000000001fb334	bl	__ZNK8nomToken8Alpha_AAEi
00000000001fb338	mov	x23, x0
00000000001fb33c	mov	x0, x22
00000000001fb340	bl	__ZNK10ccMolecule12GetAlphaSetsEv
00000000001fb344	add	x8, sp, #0x80
00000000001fb348	mov	x1, x23
00000000001fb34c	bl	__ZNK5ccAlf8Alpha_AAERK5ccSet
00000000001fb350	add	x0, sp, #0x80
00000000001fb354	mov	w1, #-0x1
00000000001fb358	bl	__ZNK5ccSet7NextMemEi
00000000001fb35c	mov	x24, x0
00000000001fb360	cmn	w24, #0x1
00000000001fb364	b.eq	0x1fb41c
00000000001fb368	mov	x0, x20
00000000001fb36c	mov	x1, x24
00000000001fb370	bl	__ZNK8nomToken5NatchEi
00000000001fb374	cmp	w0, #0x1
00000000001fb378	b.ne	0x1fb408
00000000001fb37c	bl	__Z11csGetPTablev
00000000001fb380	tbnz	w24, #0x1f, 0x1fb408
00000000001fb384	ldr	x8, [x22]
00000000001fb388	ldr	x8, [x8, #0x130]
00000000001fb38c	mov	x0, x22
00000000001fb390	blr	x8
00000000001fb394	cmp	w0, w24
00000000001fb398	b.le	0x1fb408
00000000001fb39c	ldr	x8, [x20, #0x128]
00000000001fb3a0	ldr	x8, [x8, w24, uxtw #3]
00000000001fb3a4	ldr	w8, [x8, #0x14]
00000000001fb3a8	sub	w9, w8, #0x22
00000000001fb3ac	cmp	w9, #0x32
00000000001fb3b0	lsl	x9, x25, x9
00000000001fb3b4	and	x9, x9, x19
00000000001fb3b8	ccmp	x9, #0x0, #0x4, ls
00000000001fb3bc	ccmp	w8, #0x10, #0x4, eq
00000000001fb3c0	b.ne	0x1fb408
00000000001fb3c4	mov	x0, x20
00000000001fb3c8	mov	x1, x24
00000000001fb3cc	mov	w2, #0x0
00000000001fb3d0	bl	__ZNK8nomToken5BatchEii
00000000001fb3d4	mov	x26, x0
00000000001fb3d8	tbnz	w0, #0x1f, 0x1fb408
00000000001fb3dc	ldr	x8, [x22]
00000000001fb3e0	ldr	x8, [x8, #0x138]
00000000001fb3e4	mov	x0, x22
00000000001fb3e8	blr	x8
00000000001fb3ec	cmp	w0, w26
00000000001fb3f0	b.le	0x1fb408
00000000001fb3f4	ldr	x8, [x20, #0x140]
00000000001fb3f8	ldr	x8, [x8, w26, uxtw #3]
00000000001fb3fc	ldr	w8, [x8, #0x1c]
00000000001fb400	cmp	w8, #0x2
00000000001fb404	b.eq	0x1fb510
00000000001fb408	add	x0, sp, #0x80
00000000001fb40c	mov	x1, x24
00000000001fb410	bl	__ZNK5ccSet7NextMemEi
00000000001fb414	mov	x24, x0
00000000001fb418	b	0x1fb360
00000000001fb41c	add	x0, sp, #0x80
00000000001fb420	bl	__ZN5ccSetD1Ev
00000000001fb424	add	x27, x27, #0x8
00000000001fb428	ldr	x8, [x20, #0x188]
00000000001fb42c	cmp	x27, x8
00000000001fb430	b.ne	0x1fb32c
00000000001fb434	b	0x1fb450
00000000001fb438	mov	w19, #0x0
00000000001fb43c	ldrsb	w8, [sp, #0x97]
00000000001fb440	tbz	w8, #0x1f, 0x1fb44c
00000000001fb444	ldr	x0, [sp, #0x80]
00000000001fb448	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001fb44c	tbz	w19, #0x0, 0x1fc128
00000000001fb450	ldr	x19, [sp, #0x38]
00000000001fb454	ldp	w23, w22, [sp, #0x20]
00000000001fb458	tbnz	w23, #0x0, 0x1fb478
00000000001fb45c	ldr	w1, [x19, #0x38]
00000000001fb460	eor	w2, w22, #0x1
00000000001fb464	mov	x0, x20
00000000001fb468	mov	w3, #0x0
00000000001fb46c	bl	__ZNK8nomToken12FreeValencesEibb
00000000001fb470	cmp	w0, #0x0
00000000001fb474	b.le	0x1fb4a0
00000000001fb478	add	x0, x20, #0x260
00000000001fb47c	ldr	w1, [x19, #0x38]
00000000001fb480	bl	__ZNK5ccSet5IsMemEi
00000000001fb484	tbnz	w0, #0x0, 0x1fb4fc
00000000001fb488	ldrsb	w9, [x21, #0x17]
00000000001fb48c	tbnz	w9, #0x1f, 0x1fb4d8
00000000001fb490	mov	x8, x21
00000000001fb494	cmp	w9, #0x1
00000000001fb498	b.eq	0x1fb4e8
00000000001fb49c	b	0x1fb4fc
00000000001fb4a0	cbz	w22, 0x1fb528
00000000001fb4a4	ldr	w8, [x19, #0x38]
00000000001fb4a8	cmn	w8, #0x1
00000000001fb4ac	b.eq	0x1fb504
00000000001fb4b0	ldp	x9, x10, [x20, #0x180]
00000000001fb4b4	cmp	x9, x10
00000000001fb4b8	b.eq	0x1fb504
00000000001fb4bc	ldr	w11, [x9]
00000000001fb4c0	cmp	w11, w8
00000000001fb4c4	b.eq	0x1fb520
00000000001fb4c8	add	x9, x9, #0x8
00000000001fb4cc	cmp	x9, x10
00000000001fb4d0	b.ne	0x1fb4bc
00000000001fb4d4	b	0x1fb528
00000000001fb4d8	ldr	x8, [x21, #0x8]
00000000001fb4dc	cmp	x8, #0x1
00000000001fb4e0	b.ne	0x1fb4fc
00000000001fb4e4	ldr	x8, [x21]
00000000001fb4e8	ldrb	w8, [x8]
00000000001fb4ec	cmp	w8, #0x6f
00000000001fb4f0	b.ne	0x1fb4fc
00000000001fb4f4	ldr	w25, [x19, #0x38]
00000000001fb4f8	b	0x1fb52c
00000000001fb4fc	ldr	w28, [x19, #0x38]
00000000001fb500	b	0x1fc128
00000000001fb504	mov	w25, #-0x1
00000000001fb508	b	0x1fb60c
00000000001fb50c	b	0x1fb450
00000000001fb510	ldr	w28, [x27]
00000000001fb514	add	x0, sp, #0x80
00000000001fb518	bl	__ZN5ccSetD1Ev
00000000001fb51c	b	0x1fc128
; ... (truncated 1197 instructions)
```

### `nomToken::DeriveAcid(nomToken&, ccSet&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN8nomToken10DeriveAcidERS_R5ccSetRKNSt3__112basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：993 行

```asm
0000000000207984	stp	x28, x27, [sp, #-0x60]!
0000000000207988	stp	x26, x25, [sp, #0x10]
000000000020798c	stp	x24, x23, [sp, #0x20]
0000000000207990	stp	x22, x21, [sp, #0x30]
0000000000207994	stp	x20, x19, [sp, #0x40]
0000000000207998	stp	x29, x30, [sp, #0x50]
000000000020799c	add	x29, sp, #0x50
00000000002079a0	sub	sp, sp, #0x450
00000000002079a4	mov	x24, x3
00000000002079a8	mov	x21, x2
00000000002079ac	mov	x20, x1
00000000002079b0	mov	x19, x0
00000000002079b4	adrp	x8, 1949 ; 0x9a4000
00000000002079b8	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000002079bc	ldr	x8, [x8]
00000000002079c0	stur	x8, [x29, #-0x60]
00000000002079c4	ldr	w8, [x1, #0x30]
00000000002079c8	cmp	w8, #0xe
00000000002079cc	b.ne	0x2079dc
00000000002079d0	ldr	w8, [x20, #0x34]
00000000002079d4	cmp	w8, #0x3c
00000000002079d8	b.eq	0x208660
00000000002079dc	ldr	w8, [x21, #0x50]
00000000002079e0	cmn	w8, #0x1
00000000002079e4	b.ne	0x207a08
00000000002079e8	add	x8, sp, #0xd0
00000000002079ec	mov	x0, x19
00000000002079f0	bl	__ZNK8nomToken9FindAcidsEv
00000000002079f4	add	x1, sp, #0xd0
00000000002079f8	mov	x0, x21
00000000002079fc	bl	__ZN5ccSetaSERKS_
0000000000207a00	add	x0, sp, #0xd0
0000000000207a04	bl	__ZN5ccSetD1Ev
0000000000207a08	ldp	x8, x9, [x20, #0x198]
0000000000207a0c	sub	x10, x9, x8
0000000000207a10	cmp	x10, #0x9
0000000000207a14	b.lo	0x207b98
0000000000207a18	add	x22, x20, #0x48
0000000000207a1c	add	x8, sp, #0xd0
0000000000207a20	add	x23, x8, #0x48
0000000000207a24	mov	x0, x22
0000000000207a28	mov	w1, #0x20
0000000000207a2c	mov	w2, #0x10
0000000000207a30	mov	w3, #0x0
0000000000207a34	mov	x4, #0x0
0000000000207a38	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
0000000000207a3c	bl	__ZNK5ccAdj11GetFragInfoEv
0000000000207a40	ldr	w8, [x0, #0x48]
0000000000207a44	cmp	w8, #0x2
0000000000207a48	b.lt	0x207b94
0000000000207a4c	ldr	w8, [x20, #0x34]
0000000000207a50	cmp	w8, #0x21
0000000000207a54	b.eq	0x207b94
0000000000207a58	add	x0, sp, #0xd0
0000000000207a5c	mov	x1, x20
0000000000207a60	bl	__ZN8nomTokenC1ERKS_
0000000000207a64	mov	x0, x23
0000000000207a68	mov	w1, #0x20
0000000000207a6c	mov	w2, #0x10
0000000000207a70	mov	w3, #0x0
0000000000207a74	mov	x4, #0x0
0000000000207a78	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
0000000000207a7c	ldr	x8, [x20, #0x198]
0000000000207a80	ldr	w25, [x8]
0000000000207a84	bl	__ZNK5ccAdj11GetFragInfoEv
0000000000207a88	mov	x1, x25
0000000000207a8c	bl	__ZNK10ccFragInfo15GetAtomsFragNumEi
0000000000207a90	mov	x25, x0
0000000000207a94	mov	x0, x23
0000000000207a98	mov	w1, #0x20
0000000000207a9c	mov	w2, #0x10
0000000000207aa0	mov	w3, #0x0
0000000000207aa4	mov	x4, #0x0
0000000000207aa8	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
0000000000207aac	bl	__ZNK5ccAdj11GetFragInfoEv
0000000000207ab0	add	x0, x0, #0x18
0000000000207ab4	mov	x1, x25
0000000000207ab8	bl	__ZNK10ccSetArrayixEi
0000000000207abc	mov	x1, x0
0000000000207ac0	add	x0, sp, #0x78
0000000000207ac4	bl	__ZN5ccSetC1ERKS_
0000000000207ac8	add	x8, sp, #0x20
0000000000207acc	add	x0, sp, #0x78
0000000000207ad0	bl	__ZNK5ccSetcoEv
0000000000207ad4	add	x0, sp, #0x20
0000000000207ad8	bl	__ZNK5ccSet7LastMemEv
0000000000207adc	mov	x25, x0
0000000000207ae0	cmn	w25, #0x1
0000000000207ae4	b.eq	0x207b0c
0000000000207ae8	add	x0, sp, #0xd0
0000000000207aec	mov	x1, x25
0000000000207af0	mov	w2, #0x0
0000000000207af4	bl	__ZN8nomToken10DeleteAtomEib
0000000000207af8	add	x0, sp, #0x20
0000000000207afc	mov	x1, x25
0000000000207b00	bl	__ZNK5ccSet7PrevMemEi
0000000000207b04	mov	x25, x0
0000000000207b08	b	0x207ae0
0000000000207b0c	mov	x0, x23
0000000000207b10	bl	__ZN10ccMolecule8ModifiedEv
0000000000207b14	add	x1, sp, #0xd0
0000000000207b18	mov	x0, x19
0000000000207b1c	mov	x2, x21
0000000000207b20	mov	x3, x24
0000000000207b24	bl	__ZN8nomToken10DeriveAcidERS_R5ccSetRKNSt3__112basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEE
0000000000207b28	add	x0, sp, #0x78
0000000000207b2c	bl	__ZNK5ccSet7LastMemEv
0000000000207b30	mov	x25, x0
0000000000207b34	cmn	w25, #0x1
0000000000207b38	b.eq	0x207b60
0000000000207b3c	mov	x0, x20
0000000000207b40	mov	x1, x25
0000000000207b44	mov	w2, #0x0
0000000000207b48	bl	__ZN8nomToken10DeleteAtomEib
0000000000207b4c	add	x0, sp, #0x78
0000000000207b50	mov	x1, x25
0000000000207b54	bl	__ZNK5ccSet7PrevMemEi
0000000000207b58	mov	x25, x0
0000000000207b5c	b	0x207b34
0000000000207b60	mov	x0, x22
0000000000207b64	bl	__ZN10ccMolecule8ModifiedEv
0000000000207b68	add	x0, sp, #0x20
0000000000207b6c	bl	__ZN5ccSetD1Ev
0000000000207b70	add	x0, sp, #0x78
0000000000207b74	bl	__ZN5ccSetD1Ev
0000000000207b78	add	x0, sp, #0xd0
0000000000207b7c	bl	__ZN8nomTokenD1Ev
0000000000207b80	ldp	x8, x9, [x20, #0x198]
0000000000207b84	sub	x10, x9, x8
0000000000207b88	cmp	x10, #0x8
0000000000207b8c	b.hi	0x207a24
0000000000207b90	b	0x207b98
0000000000207b94	ldp	x8, x9, [x20, #0x198]
0000000000207b98	cmp	x8, x9
0000000000207b9c	b.eq	0x2087d4
0000000000207ba0	ldr	w22, [x8]
0000000000207ba4	ldrsh	w23, [x8, #0x4]
0000000000207ba8	str	x22, [sp, #0x18]
0000000000207bac	tbnz	w22, #0x1f, 0x207bec
0000000000207bb0	mov	x0, x20
0000000000207bb4	ldr	x8, [x0, #0x48]!
0000000000207bb8	ldr	x8, [x8, #0x130]
0000000000207bbc	blr	x8
0000000000207bc0	cmp	w0, w22
0000000000207bc4	b.le	0x207bec
0000000000207bc8	ldr	x8, [x20, #0x128]
0000000000207bcc	ldr	x8, [x8, x22, lsl #3]
0000000000207bd0	ldr	w8, [x8, #0x14]
0000000000207bd4	cmp	w8, #0x8
0000000000207bd8	b.ne	0x207bec
0000000000207bdc	mov	x0, x20
0000000000207be0	mov	x1, x22
0000000000207be4	bl	__ZNK8nomToken5NatchEi
0000000000207be8	cbz	w0, 0x2081b4
0000000000207bec	str	x24, [sp, #0x10]
0000000000207bf0	mov	w8, #-0x1
0000000000207bf4	str	w8, [sp, #0x78]
0000000000207bf8	mov	x0, x21
0000000000207bfc	mov	w1, #-0x1
0000000000207c00	bl	__ZNK5ccSet7NextMemEi
0000000000207c04	cmn	w0, #0x1
0000000000207c08	b.eq	0x207d38
0000000000207c0c	mov	x25, x0
0000000000207c10	ubfx	x28, x22, #31, #1
0000000000207c14	add	x26, x20, #0x48
0000000000207c18	mov	w24, #0x1
0000000000207c1c	cmp	w23, #0x2
0000000000207c20	b.lt	0x207c84
0000000000207c24	mov	x0, x19
0000000000207c28	mov	x1, x25
0000000000207c2c	bl	__ZN8nomToken17MakeAcidDoubleOxyEi
0000000000207c30	cmp	w23, #0x3
0000000000207c34	b.ne	0x207c84
0000000000207c38	mov	x0, x19
0000000000207c3c	mov	x1, x25
0000000000207c40	mov	w2, #0x8
0000000000207c44	mov	w3, #0x1
0000000000207c48	mov	w4, #0x1
0000000000207c4c	mov	w5, #-0x1
0000000000207c50	bl	__ZNK8nomToken19HasAttachedAtomtypeEiiiii
0000000000207c54	cmn	w0, #0x1
0000000000207c58	b.eq	0x207c84
0000000000207c5c	mov	x27, x0
0000000000207c60	mov	x0, x19
0000000000207c64	mov	x1, x25
0000000000207c68	mov	w2, #0x8
0000000000207c6c	mov	w3, #0x2
0000000000207c70	mov	w4, #0x1
0000000000207c74	mov	w5, #-0x1
0000000000207c78	bl	__ZNK8nomToken19HasAttachedAtomtypeEiiiii
0000000000207c7c	cmn	w0, #0x1
0000000000207c80	b.ne	0x208370
0000000000207c84	mov	x0, x19
0000000000207c88	mov	x1, x25
0000000000207c8c	mov	w2, #0x8
0000000000207c90	mov	x3, x23
0000000000207c94	mov	w4, #0x1
0000000000207c98	mov	w5, #-0x1
0000000000207c9c	bl	__ZNK8nomToken19HasAttachedAtomtypeEiiiii
0000000000207ca0	cmn	w0, #0x1
0000000000207ca4	b.ne	0x207d48
0000000000207ca8	cmp	w23, #0x2
0000000000207cac	b.ne	0x207d20
0000000000207cb0	mov	x0, x19
0000000000207cb4	mov	x1, x25
0000000000207cb8	mov	w2, #0x8
0000000000207cbc	mov	w3, #0x1
0000000000207cc0	mov	w4, #0x1
0000000000207cc4	mov	w5, #-0x1
0000000000207cc8	bl	__ZNK8nomToken19HasAttachedAtomtypeEiiiii
0000000000207ccc	cmn	w0, #0x1
0000000000207cd0	cset	w8, eq
0000000000207cd4	orr	w8, w8, w28
0000000000207cd8	tbnz	w8, #0x0, 0x207d20
0000000000207cdc	ldr	x8, [x26]
0000000000207ce0	ldr	x8, [x8, #0x130]
0000000000207ce4	mov	x0, x26
0000000000207ce8	blr	x8
0000000000207cec	cmp	w0, w22
0000000000207cf0	b.le	0x207d20
0000000000207cf4	ldr	x8, [x20, #0x128]
0000000000207cf8	ldr	x8, [x8, x22, lsl #3]
0000000000207cfc	ldr	w8, [x8, #0x14]
0000000000207d00	cmp	w8, #0x34
0000000000207d04	lsl	x8, x24, x8
0000000000207d08	mov	x9, #0x10000
0000000000207d0c	movk	x9, #0x4, lsl #32
0000000000207d10	movk	x9, #0x10, lsl #48
0000000000207d14	and	x8, x8, x9
0000000000207d18	ccmp	x8, #0x0, #0x4, ls
0000000000207d1c	b.ne	0x2082d8
0000000000207d20	mov	x0, x21
0000000000207d24	mov	x1, x25
0000000000207d28	bl	__ZNK5ccSet7NextMemEi
0000000000207d2c	mov	x25, x0
0000000000207d30	cmn	w0, #0x1
0000000000207d34	b.ne	0x207c1c
0000000000207d38	ldr	w25, [sp, #0x78]
0000000000207d3c	cmn	w25, #0x1
0000000000207d40	b.ne	0x207d4c
0000000000207d44	b	0x208660
0000000000207d48	str	w25, [sp, #0x78]
0000000000207d4c	cmp	w23, #0x3
0000000000207d50	b.eq	0x207da4
0000000000207d54	mov	x0, x19
0000000000207d58	mov	x1, x25
0000000000207d5c	mov	w2, #0x8
0000000000207d60	mov	x3, x23
0000000000207d64	mov	w4, #0x1
0000000000207d68	mov	w5, #-0x1
; ... (truncated 743 instructions)
```

### `nomToken::AttachBridge(nomToken&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, bool, bool, bool)`

- **符号原名**：`__ZN8nomToken12AttachBridgeERS_RKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEES9_bbb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：886 行

```asm
00000000002092d8	sub	sp, sp, #0x180
00000000002092dc	stp	x28, x27, [sp, #0x120]
00000000002092e0	stp	x26, x25, [sp, #0x130]
00000000002092e4	stp	x24, x23, [sp, #0x140]
00000000002092e8	stp	x22, x21, [sp, #0x150]
00000000002092ec	stp	x20, x19, [sp, #0x160]
00000000002092f0	stp	x29, x30, [sp, #0x170]
00000000002092f4	add	x29, sp, #0x170
00000000002092f8	str	w5, [sp, #0x40]
00000000002092fc	str	x2, [sp, #0x48]
0000000000209300	mov	x19, x1
0000000000209304	ldp	x8, x9, [x1, #0x198]
0000000000209308	sub	x9, x9, x8
000000000020930c	cmp	x9, #0xf
0000000000209310	b.ls	0x209d94
0000000000209314	mov	x20, x0
0000000000209318	ldr	w10, [x8]
000000000020931c	ldrh	w9, [x8, #0x4]
0000000000209320	ldr	w11, [x8, #0x8]
0000000000209324	stp	w11, w10, [x29, #-0x60]
0000000000209328	ldrh	w8, [x8, #0xc]
000000000020932c	cbz	w6, 0x20933c
0000000000209330	stp	w10, w11, [x29, #-0x60]
0000000000209334	mov	x25, x9
0000000000209338	b	0x209344
000000000020933c	mov	x25, x8
0000000000209340	mov	x8, x9
0000000000209344	mov	w9, #-0x1
0000000000209348	stp	w9, w9, [x29, #-0x68]
000000000020934c	ldrb	w9, [x3, #0x17]
0000000000209350	sxtb	w10, w9
0000000000209354	ldr	x11, [x3, #0x8]
0000000000209358	cmp	w10, #0x0
000000000020935c	csel	x9, x11, x9, lt
0000000000209360	sxth	w24, w8
0000000000209364	sxth	w8, w25
0000000000209368	str	w8, [sp, #0x44]
000000000020936c	str	x3, [sp, #0x38]
0000000000209370	cbz	x9, 0x209448
0000000000209374	mov	x21, x3
0000000000209378	mov	x0, x20
000000000020937c	ldr	x1, [sp, #0x48]
0000000000209380	mov	w2, #0x1
0000000000209384	mov	w3, #0x1
0000000000209388	mov	x4, #0x0
000000000020938c	bl	__ZNK8nomToken15LocantToAtomNumERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEbbPb
0000000000209390	mov	x22, x0
0000000000209394	stur	w0, [x29, #-0x64]
0000000000209398	mov	x0, x20
000000000020939c	mov	x1, x21
00000000002093a0	mov	w2, #0x1
00000000002093a4	mov	w3, #0x1
00000000002093a8	mov	x4, #0x0
00000000002093ac	bl	__ZNK8nomToken15LocantToAtomNumERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEbbPb
00000000002093b0	mov	x26, x0
00000000002093b4	mov	w21, #0x0
00000000002093b8	stur	w0, [x29, #-0x68]
00000000002093bc	ldr	w8, [sp, #0x40]
00000000002093c0	cbz	w8, 0x2095c0
00000000002093c4	cmn	w22, #0x1
00000000002093c8	b.eq	0x2095c0
00000000002093cc	mov	x0, x20
00000000002093d0	ldr	x8, [x0, #0x48]!
00000000002093d4	ldr	x8, [x8, #0x198]
00000000002093d8	mov	x1, x22
00000000002093dc	blr	x8
00000000002093e0	ldp	x9, x8, [x19, #0x128]
00000000002093e4	sub	x8, x8, x9
00000000002093e8	lsr	x8, x8, #3
00000000002093ec	cmp	w8, #0x1
00000000002093f0	b.lt	0x20943c
00000000002093f4	mov	x27, x0
00000000002093f8	mov	w28, #0x0
00000000002093fc	add	x23, x19, #0x48
0000000000209400	ldr	x8, [x19, #0x48]
0000000000209404	ldr	x8, [x8, #0x190]
0000000000209408	mov	x0, x23
000000000020940c	mov	x1, x28
0000000000209410	blr	x8
0000000000209414	ldur	q0, [x27, #0x18]
0000000000209418	stur	q0, [x0, #0x18]
000000000020941c	ldr	d0, [x27, #0x28]
0000000000209420	str	d0, [x0, #0x28]
0000000000209424	add	w28, w28, #0x1
0000000000209428	ldp	x9, x8, [x19, #0x128]
000000000020942c	sub	x8, x8, x9
0000000000209430	lsr	x8, x8, #3
0000000000209434	cmp	w28, w8
0000000000209438	b.lt	0x209400
000000000020943c	mov	w21, #0x0
0000000000209440	mov	w23, #0x0
0000000000209444	b	0x209974
0000000000209448	str	w24, [sp, #0x30]
000000000020944c	tbnz	w4, #0x0, 0x20949c
0000000000209450	ldp	x8, x9, [x20, #0x180]
0000000000209454	sub	x9, x9, x8
0000000000209458	cmp	x9, #0x9
000000000020945c	b.lo	0x20949c
0000000000209460	ldr	w1, [x8]
0000000000209464	ldr	w22, [x8, #0x8]
0000000000209468	stp	w22, w1, [x29, #-0x68]
000000000020946c	ldr	w8, [sp, #0x40]
0000000000209470	cbz	w8, 0x209d30
0000000000209474	add	x23, x20, #0x2b8
0000000000209478	mov	x0, x23
000000000020947c	bl	__ZNK5ccSet5IsMemEi
0000000000209480	cbz	w0, 0x209d30
0000000000209484	mov	x0, x23
0000000000209488	mov	x1, x22
000000000020948c	bl	__ZNK5ccSet5IsMemEi
0000000000209490	cbz	w0, 0x209d30
0000000000209494	mov	w8, #-0x1
0000000000209498	stp	w8, w8, [x29, #-0x68]
000000000020949c	mov	x27, #0x0
00000000002094a0	mov	x26, #0x0
00000000002094a4	mov	w0, #0x58
00000000002094a8	bl	0x889298 ; symbol stub for: __Znwm
00000000002094ac	mov	x26, x0
00000000002094b0	str	w24, [sp, #0xb0]
00000000002094b4	ldr	w3, [x19, #0x1c8]
00000000002094b8	add	x1, sp, #0xb0
00000000002094bc	mov	x8, x0
00000000002094c0	mov	x0, x20
00000000002094c4	mov	w2, #0x0
00000000002094c8	mov	x4, x19
00000000002094cc	bl	__ZN8nomToken27FindAllAttachmentCandidatesERKiiiPS_
00000000002094d0	add	x28, x20, #0x260
00000000002094d4	mov	x27, #0x0
00000000002094d8	mov	x0, x28
00000000002094dc	mov	x1, x26
00000000002094e0	bl	__ZNK5ccSet10IntersectsERKS_
00000000002094e4	cbz	w0, 0x2094f8
00000000002094e8	mov	x27, #0x0
00000000002094ec	mov	x0, x26
00000000002094f0	mov	x1, x28
00000000002094f4	bl	__ZN5ccSetaNERKS_
00000000002094f8	add	x22, x20, #0x2b8
00000000002094fc	mov	x27, #0x0
0000000000209500	mov	x0, x22
0000000000209504	mov	x1, x26
0000000000209508	bl	__ZNK5ccSet10IntersectsERKS_
000000000020950c	cbz	w0, 0x209520
0000000000209510	mov	x27, #0x0
0000000000209514	mov	x0, x26
0000000000209518	mov	x1, x22
000000000020951c	bl	__ZN5ccSetaNERKS_
0000000000209520	mov	x27, #0x0
0000000000209524	mov	w0, #0x58
0000000000209528	bl	0x889298 ; symbol stub for: __Znwm
000000000020952c	mov	x27, x0
0000000000209530	ldr	w8, [sp, #0x44]
0000000000209534	str	w8, [sp, #0xb0]
0000000000209538	ldr	w3, [x19, #0x1c8]
000000000020953c	add	x1, sp, #0xb0
0000000000209540	mov	x8, x0
0000000000209544	mov	x0, x20
0000000000209548	mov	w2, #0x0
000000000020954c	mov	x4, x19
0000000000209550	bl	__ZN8nomToken27FindAllAttachmentCandidatesERKiiiPS_
0000000000209554	mov	x0, x28
0000000000209558	mov	x1, x27
000000000020955c	bl	__ZNK5ccSet10IntersectsERKS_
0000000000209560	cbz	w0, 0x209570
0000000000209564	mov	x0, x27
0000000000209568	mov	x1, x28
000000000020956c	bl	__ZN5ccSetaNERKS_
0000000000209570	mov	x0, x22
0000000000209574	mov	x1, x27
0000000000209578	bl	__ZNK5ccSet10IntersectsERKS_
000000000020957c	cbz	w0, 0x20958c
0000000000209580	mov	x0, x27
0000000000209584	mov	x1, x22
0000000000209588	bl	__ZN5ccSetaNERKS_
000000000020958c	ldr	w0, [x26, #0x54]
0000000000209590	tbz	w0, #0x1f, 0x2095a0
0000000000209594	mov	x0, x26
0000000000209598	bl	__ZNK5ccSet14CountTotalBitsEv
000000000020959c	str	w0, [x26, #0x54]
00000000002095a0	cmp	w0, #0x2
00000000002095a4	b.ne	0x2095c8
00000000002095a8	mov	x0, x26
00000000002095ac	mov	x1, x28
00000000002095b0	bl	__ZNK5ccSeteqERKS_
00000000002095b4	tbz	w0, #0x0, 0x2095c8
00000000002095b8	str	wzr, [sp, #0x34]
00000000002095bc	b	0x2095e4
00000000002095c0	mov	x23, x21
00000000002095c4	b	0x209974
00000000002095c8	mov	x0, x20
00000000002095cc	mov	x1, x26
00000000002095d0	mov	w2, #0x0
00000000002095d4	mov	w3, #0x1
00000000002095d8	bl	__ZN8nomToken18AtomsAreEquivalentERK5ccSetii
00000000002095dc	eor	w8, w0, #0x1
00000000002095e0	str	w8, [sp, #0x34]
00000000002095e4	ldr	w0, [x27, #0x54]
00000000002095e8	tbz	w0, #0x1f, 0x2095f8
00000000002095ec	mov	x0, x27
00000000002095f0	bl	__ZNK5ccSet14CountTotalBitsEv
00000000002095f4	str	w0, [x27, #0x54]
00000000002095f8	cmp	w0, #0x2
00000000002095fc	b.ne	0x209618
0000000000209600	mov	x0, x27
0000000000209604	mov	x1, x28
0000000000209608	bl	__ZNK5ccSeteqERKS_
000000000020960c	tbz	w0, #0x0, 0x209618
0000000000209610	mov	w21, #0x0
0000000000209614	b	0x209630
0000000000209618	mov	x0, x20
000000000020961c	mov	x1, x27
0000000000209620	mov	w2, #0x0
0000000000209624	mov	w3, #0x1
0000000000209628	bl	__ZN8nomToken18AtomsAreEquivalentERK5ccSetii
000000000020962c	eor	w21, w0, #0x1
0000000000209630	mov	x0, x26
0000000000209634	mov	w1, #-0x1
0000000000209638	bl	__ZNK5ccSet7NextMemEi
000000000020963c	stur	w0, [x29, #-0x64]
0000000000209640	mov	x0, x27
0000000000209644	mov	w1, #-0x1
0000000000209648	bl	__ZNK5ccSet7NextMemEi
000000000020964c	mov	w24, #0x0
0000000000209650	stur	w0, [x29, #-0x68]
0000000000209654	add	x0, sp, #0xb0
0000000000209658	mov	w1, #-0x1
000000000020965c	bl	__ZN5ccSetC1Ei
0000000000209660	ldp	x9, x8, [x20, #0x128]
0000000000209664	sub	x8, x8, x9
0000000000209668	lsr	x8, x8, #3
000000000020966c	cmp	w8, #0x2
0000000000209670	b.lt	0x20990c
0000000000209674	add	x9, x20, #0x48
0000000000209678	add	x8, x20, #0x260
000000000020967c	stp	x9, x8, [sp]
0000000000209680	adrp	x8, 1872 ; 0x959000
0000000000209684	ldr	q0, [x8, #0x420]
0000000000209688	str	q0, [sp, #0x20]
000000000020968c	adrp	x8, 1872 ; 0x959000
0000000000209690	ldr	q0, [x8, #0x430]
0000000000209694	str	q0, [sp, #0x10]
0000000000209698	ldr	w8, [sp, #0x30]
000000000020969c	add	w25, w8, w25, sxth
00000000002096a0	ldp	w8, w1, [x29, #-0x68]
00000000002096a4	cmp	w1, w8
00000000002096a8	cset	w9, ne
00000000002096ac	orr	w9, w24, w9
00000000002096b0	tbnz	w9, #0x0, 0x209910
00000000002096b4	ldp	w9, w8, [x29, #-0x60]
00000000002096b8	cmp	w8, w9
00000000002096bc	b.eq	0x2096d8
; ... (truncated 636 instructions)
```

### `nomToken::BuildMolFromSmiles(char const*)`

- **符号原名**：`__ZN8nomToken18BuildMolFromSmilesEPKc`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：853 行

```asm
000000000033822c	stp	x28, x27, [sp, #-0x60]!
0000000000338230	stp	x26, x25, [sp, #0x10]
0000000000338234	stp	x24, x23, [sp, #0x20]
0000000000338238	stp	x22, x21, [sp, #0x30]
000000000033823c	stp	x20, x19, [sp, #0x40]
0000000000338240	stp	x29, x30, [sp, #0x50]
0000000000338244	add	x29, sp, #0x50
0000000000338248	sub	sp, sp, #0x2d0
000000000033824c	cbz	x1, 0x338d64
0000000000338250	mov	x20, x1
0000000000338254	mov	x19, x0
0000000000338258	adrp	x1, 1517 ; 0x925000
000000000033825c	add	x1, x1, #0x5c6 ; literal pool for: "x,x"
0000000000338260	mov	x0, x20
0000000000338264	bl	0x889b5c ; symbol stub for: _strcmp
0000000000338268	cbz	w0, 0x338d64
000000000033826c	ldrb	w8, [x20]
0000000000338270	cbz	w8, 0x338d64
0000000000338274	stp	xzr, xzr, [x29, #-0x70]
0000000000338278	stur	xzr, [x29, #-0x60]
000000000033827c	stp	xzr, xzr, [x29, #-0x88]
0000000000338280	stur	xzr, [x29, #-0x78]
0000000000338284	stp	xzr, xzr, [x29, #-0xa0]
0000000000338288	stur	xzr, [x29, #-0x90]
000000000033828c	stp	xzr, xzr, [x29, #-0xb8]
0000000000338290	stur	xzr, [x29, #-0xa8]
0000000000338294	stp	xzr, xzr, [x29, #-0xd0]
0000000000338298	stur	xzr, [x29, #-0xc0]
000000000033829c	add	x0, sp, #0x58
00000000003382a0	mov	x1, x20
00000000003382a4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003382a8	add	x0, sp, #0x178
00000000003382ac	add	x1, sp, #0x58
00000000003382b0	mov	x2, #0x0
00000000003382b4	mov	w3, #0x2
00000000003382b8	bl	__ZN2cs11csTokenizerC1ERKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEEPKcj
00000000003382bc	ldrsb	w8, [sp, #0x6f]
00000000003382c0	tbz	w8, #0x1f, 0x3382cc
00000000003382c4	ldr	x0, [sp, #0x58]
00000000003382c8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003382cc	adrp	x1, 1501 ; 0x915000
00000000003382d0	add	x1, x1, #0x2f9 ; literal pool for: ""
00000000003382d4	add	x0, sp, #0x160
00000000003382d8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003382dc	adrp	x1, 1501 ; 0x915000
00000000003382e0	add	x1, x1, #0x2f9 ; literal pool for: ""
00000000003382e4	add	x0, sp, #0x148
00000000003382e8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003382ec	adrp	x1, 1501 ; 0x915000
00000000003382f0	add	x1, x1, #0x2f9 ; literal pool for: ""
00000000003382f4	add	x0, sp, #0x130
00000000003382f8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003382fc	adrp	x1, 1503 ; 0x917000
0000000000338300	add	x1, x1, #0x859 ; literal pool for: ","
0000000000338304	add	x0, sp, #0x58
0000000000338308	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000033830c	add	x0, sp, #0x178
0000000000338310	add	x1, sp, #0x58
0000000000338314	bl	__ZN2cs11csTokenizer13SetDelimitersERKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE
0000000000338318	ldrsb	w8, [sp, #0x6f]
000000000033831c	tbz	w8, #0x1f, 0x338328
0000000000338320	ldr	x0, [sp, #0x58]
0000000000338324	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000338328	sub	x8, x29, #0xb8
000000000033832c	add	x9, x8, #0x10
0000000000338330	sub	x8, x29, #0xa0
0000000000338334	add	x8, x8, #0x10
0000000000338338	stp	x8, x9, [sp, #0x8]
000000000033833c	sub	x8, x29, #0x70
0000000000338340	add	x8, x8, #0x10
0000000000338344	str	x8, [sp, #0x18]
0000000000338348	adrp	x23, 1517 ; 0x925000
000000000033834c	add	x23, x23, #0x5ca ; literal pool for: "Ring"
0000000000338350	adrp	x20, 1644 ; 0x9a4000
0000000000338354	ldr	x20, [x20, #0xf8] ; literal pool symbol address: __DefaultRuneLocale
0000000000338358	mov	w21, #0x6e41
000000000033835c	mov	w24, #0x65
0000000000338360	mov	w28, #0x1
0000000000338364	adrp	x25, 1517 ; 0x925000
0000000000338368	add	x25, x25, #0x5d7 ; literal pool for: "x"
000000000033836c	add	x0, sp, #0x178
0000000000338370	add	x1, sp, #0x160
0000000000338374	mov	x2, #0x0
0000000000338378	mov	x3, #0x0
000000000033837c	bl	__ZN2cs11csTokenizer4NextERNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEEPcS9_
0000000000338380	cbz	w0, 0x33893c
0000000000338384	add	x0, sp, #0x178
0000000000338388	add	x1, sp, #0x148
000000000033838c	mov	x2, #0x0
0000000000338390	mov	x3, #0x0
0000000000338394	bl	__ZN2cs11csTokenizer4NextERNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEEPcS9_
0000000000338398	ldrsb	w8, [sp, #0x15f]
000000000033839c	tbnz	w8, #0x1f, 0x3383bc
00000000003383a0	add	x0, sp, #0x148
00000000003383a4	mov	w1, #0x40
00000000003383a8	bl	0x889b50 ; symbol stub for: _strchr
00000000003383ac	cbz	x0, 0x338584
00000000003383b0	mov	x26, x0
00000000003383b4	add	x27, sp, #0x148
00000000003383b8	b	0x3383d4
00000000003383bc	ldr	x27, [sp, #0x148]
00000000003383c0	mov	x0, x27
00000000003383c4	mov	w1, #0x40
00000000003383c8	bl	0x889b50 ; symbol stub for: _strchr
00000000003383cc	cbz	x0, 0x338584
00000000003383d0	mov	x26, x0
00000000003383d4	sub	x3, x26, x27
00000000003383d8	add	x0, sp, #0x58
00000000003383dc	mov	x1, x27
00000000003383e0	mov	x2, x26
00000000003383e4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE16__init_with_sizeB8ue170006IPKcS8_EEvT_T0_m
00000000003383e8	ldrsb	w8, [sp, #0x147]
00000000003383ec	tbz	w8, #0x1f, 0x3383f8
00000000003383f0	ldr	x0, [sp, #0x130]
00000000003383f4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003383f8	ldur	q0, [sp, #0x58]
00000000003383fc	str	q0, [sp, #0x130]
0000000000338400	ldr	x8, [sp, #0x68]
0000000000338404	str	x8, [sp, #0x140]
0000000000338408	add	x1, x26, #0x1
000000000033840c	add	x0, sp, #0x148
0000000000338410	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
0000000000338414	ldurb	w8, [x29, #-0xb9]
0000000000338418	sxtb	w9, w8
000000000033841c	ldur	w10, [x29, #-0xc8]
0000000000338420	cmp	w9, #0x0
0000000000338424	csel	w26, w10, w8, lt
0000000000338428	ldp	x9, x8, [x29, #-0xb0]
000000000033842c	cmp	x9, x8
0000000000338430	b.hs	0x338440
0000000000338434	str	w26, [x9], #0x4
0000000000338438	stur	x9, [x29, #-0xb0]
000000000033843c	b	0x3384c8
0000000000338440	ldur	x0, [x29, #-0xb8]
0000000000338444	sub	x10, x9, x0
0000000000338448	asr	x27, x10, #2
000000000033844c	add	x10, x27, #0x1
0000000000338450	lsr	x11, x10, #62
0000000000338454	cbnz	x11, 0x338d90
0000000000338458	sub	x8, x8, x0
000000000033845c	asr	x11, x8, #1
0000000000338460	cmp	x11, x10
0000000000338464	csel	x10, x11, x10, hi
0000000000338468	mov	x11, #0x7ffffffffffffffc
000000000033846c	cmp	x8, x11
0000000000338470	mov	x8, #0x3fffffffffffffff
0000000000338474	csel	x1, x10, x8, lo
0000000000338478	cbz	x1, 0x338490
000000000033847c	ldr	x0, [sp, #0x10]
0000000000338480	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIiEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
0000000000338484	mov	x8, x0
0000000000338488	ldp	x0, x9, [x29, #-0xb8]
000000000033848c	b	0x338494
0000000000338490	mov	x8, #0x0
0000000000338494	add	x10, x8, x27, lsl #2
0000000000338498	mov	x11, x10
000000000033849c	str	w26, [x11], #0x4
00000000003384a0	cmp	x9, x0
00000000003384a4	b.eq	0x3384b4
00000000003384a8	ldr	w12, [x9, #-0x4]!
00000000003384ac	str	w12, [x10, #-0x4]!
00000000003384b0	b	0x3384a0
00000000003384b4	add	x8, x8, x1, lsl #2
00000000003384b8	stp	x10, x11, [x29, #-0xb8]
00000000003384bc	stur	x8, [x29, #-0xa8]
00000000003384c0	cbz	x0, 0x3384c8
00000000003384c4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003384c8	ldrsb	w8, [sp, #0x147]
00000000003384cc	ldr	x9, [sp, #0x130]
00000000003384d0	cmp	w8, #0x0
00000000003384d4	add	x8, sp, #0x130
00000000003384d8	csel	x0, x9, x8, lt
00000000003384dc	bl	0x88943c ; symbol stub for: _atoi
00000000003384e0	mov	x26, x0
00000000003384e4	ldp	x9, x8, [x29, #-0x98]
00000000003384e8	cmp	x9, x8
00000000003384ec	b.hs	0x3384fc
00000000003384f0	str	w26, [x9], #0x4
00000000003384f4	stur	x9, [x29, #-0x98]
00000000003384f8	b	0x338584
00000000003384fc	ldur	x0, [x29, #-0xa0]
0000000000338500	sub	x10, x9, x0
0000000000338504	asr	x27, x10, #2
0000000000338508	add	x10, x27, #0x1
000000000033850c	lsr	x11, x10, #62
0000000000338510	cbnz	x11, 0x338d9c
0000000000338514	sub	x8, x8, x0
0000000000338518	asr	x11, x8, #1
000000000033851c	cmp	x11, x10
0000000000338520	csel	x10, x11, x10, hi
0000000000338524	mov	x11, #0x7ffffffffffffffc
0000000000338528	cmp	x8, x11
000000000033852c	mov	x8, #0x3fffffffffffffff
0000000000338530	csel	x1, x10, x8, lo
0000000000338534	cbz	x1, 0x33854c
0000000000338538	ldr	x0, [sp, #0x8]
000000000033853c	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIiEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
0000000000338540	mov	x8, x0
0000000000338544	ldp	x0, x9, [x29, #-0xa0]
0000000000338548	b	0x338550
000000000033854c	mov	x8, #0x0
0000000000338550	add	x10, x8, x27, lsl #2
0000000000338554	mov	x11, x10
0000000000338558	str	w26, [x11], #0x4
000000000033855c	cmp	x9, x0
0000000000338560	b.eq	0x338570
0000000000338564	ldr	w12, [x9, #-0x4]!
0000000000338568	str	w12, [x10, #-0x4]!
000000000033856c	b	0x33855c
0000000000338570	add	x8, x8, x1, lsl #2
0000000000338574	stp	x10, x11, [x29, #-0xa0]
0000000000338578	stur	x8, [x29, #-0x90]
000000000033857c	cbz	x0, 0x338584
0000000000338580	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000338584	ldrb	w22, [sp, #0x177]
0000000000338588	sxtb	w8, w22
000000000033858c	ldr	x9, [sp, #0x160]
0000000000338590	cmp	w8, #0x0
0000000000338594	add	x8, sp, #0x160
0000000000338598	csel	x26, x9, x8, lt
000000000033859c	mov	x0, x26
00000000003385a0	mov	x1, x23
00000000003385a4	bl	0x889b5c ; symbol stub for: _strcmp
00000000003385a8	cbz	w0, 0x338878
00000000003385ac	sxtb	w8, w22
00000000003385b0	ldurb	w9, [x29, #-0xb9]
00000000003385b4	sxtb	w10, w9
00000000003385b8	ldur	w11, [x29, #-0xc8]
00000000003385bc	cmp	w10, #0x0
00000000003385c0	csel	w27, w11, w9, lt
00000000003385c4	ldr	x9, [sp, #0x168]
00000000003385c8	cmp	w8, #0x0
00000000003385cc	csel	x2, x9, x22, lt
00000000003385d0	sub	x0, x29, #0xd0
00000000003385d4	mov	x1, x26
00000000003385d8	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000003385dc	add	x0, sp, #0x58
00000000003385e0	add	x1, sp, #0x148
00000000003385e4	mov	x2, #0x0
00000000003385e8	mov	w3, #0x2
00000000003385ec	bl	__ZN2cs11csTokenizerC1ERKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEEPKcj
00000000003385f0	mov	w22, #0x6e49
00000000003385f4	stp	xzr, xzr, [sp, #0x40]
00000000003385f8	str	xzr, [sp, #0x50]
00000000003385fc	add	x0, sp, #0x28
0000000000338600	adrp	x1, 1512 ; 0x920000
0000000000338604	add	x1, x1, #0x649 ; literal pool for: "|"
0000000000338608	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000033860c	add	x0, sp, #0x58
0000000000338610	add	x1, sp, #0x28
; ... (truncated 603 instructions)
```

### `nomToken::MergeLigand(nomToken&, int const&, int const&, short, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, bool, bool, bool)`

- **符号原名**：`__ZN8nomToken11MergeLigandERS_RKiS2_sRKNSt3__112basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEEbbb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：793 行

```asm
000000000020245c	sub	sp, sp, #0x160
0000000000202460	stp	d9, d8, [sp, #0xf0]
0000000000202464	stp	x28, x27, [sp, #0x100]
0000000000202468	stp	x26, x25, [sp, #0x110]
000000000020246c	stp	x24, x23, [sp, #0x120]
0000000000202470	stp	x22, x21, [sp, #0x130]
0000000000202474	stp	x20, x19, [sp, #0x140]
0000000000202478	stp	x29, x30, [sp, #0x150]
000000000020247c	add	x29, sp, #0x150
0000000000202480	str	w7, [sp, #0x30]
0000000000202484	stp	w6, w4, [sp, #0x1c]
0000000000202488	mov	x26, x5
000000000020248c	mov	x21, x3
0000000000202490	mov	x25, x2
0000000000202494	mov	x20, x1
0000000000202498	mov	x19, x0
000000000020249c	ldp	x9, x8, [x1, #0x128]
00000000002024a0	sub	x8, x8, x9
00000000002024a4	and	x8, x8, #0x7fffffff8
00000000002024a8	cmp	x8, #0x8
00000000002024ac	b.ne	0x2024e0
00000000002024b0	mov	x23, x20
00000000002024b4	ldr	x8, [x23, #0x48]!
00000000002024b8	ldr	x8, [x8, #0x130]
00000000002024bc	mov	x0, x23
00000000002024c0	blr	x8
00000000002024c4	cmp	w0, #0x1
00000000002024c8	b.lt	0x2024e0
00000000002024cc	ldr	x8, [x20, #0x128]
00000000002024d0	ldr	x8, [x8]
00000000002024d4	ldr	w8, [x8, #0x30]
00000000002024d8	cmn	w8, #0x1
00000000002024dc	b.eq	0x202750
00000000002024e0	ldrb	w8, [x26, #0x17]
00000000002024e4	sxtb	w9, w8
00000000002024e8	ldr	x10, [x26, #0x8]
00000000002024ec	cmp	w9, #0x0
00000000002024f0	csel	x8, x10, x8, lt
00000000002024f4	cbz	x8, 0x2029d8
00000000002024f8	ldr	w1, [x25]
00000000002024fc	mov	x0, x19
0000000000202500	bl	__ZNK8nomToken5NatchEi
0000000000202504	cmp	w0, #0x1
0000000000202508	b.lt	0x2029d8
000000000020250c	ldr	w27, [x25]
0000000000202510	mov	x0, x19
0000000000202514	mov	x1, x27
0000000000202518	mov	w2, #0x0
000000000020251c	bl	__ZNK8nomToken5BatchEii
0000000000202520	str	w0, [sp, #0x18]
0000000000202524	add	x8, sp, #0x90
0000000000202528	mov	x0, x19
000000000020252c	bl	__ZNK8nomToken9FindAcidsEv
0000000000202530	mov	x0, x19
0000000000202534	mov	x1, x27
0000000000202538	mov	w2, #0x0
000000000020253c	bl	__ZNK8nomToken5AatchEii
0000000000202540	mov	x23, x0
0000000000202544	mov	x0, x19
0000000000202548	mov	x1, x27
000000000020254c	bl	__ZNK8nomToken5NatchEi
0000000000202550	cmp	w0, #0x1
0000000000202554	b.ne	0x2029d0
0000000000202558	mov	x0, x19
000000000020255c	mov	x1, x27
0000000000202560	mov	w2, #0x1
0000000000202564	mov	w3, #0x1
0000000000202568	bl	__ZNK8nomToken12FreeValencesEibb
000000000020256c	cbnz	w0, 0x2029d0
0000000000202570	ldr	w8, [sp, #0x18]
0000000000202574	tbnz	w8, #0x1f, 0x2029d0
0000000000202578	mov	x28, x19
000000000020257c	ldr	x8, [x28, #0x48]!
0000000000202580	ldr	x8, [x8, #0x138]
0000000000202584	mov	x0, x28
0000000000202588	blr	x8
000000000020258c	ldr	w8, [sp, #0x18]
0000000000202590	cmp	w0, w8
0000000000202594	b.le	0x2029d0
0000000000202598	ldr	x8, [x19, #0x140]
000000000020259c	ldr	w9, [sp, #0x18]
00000000002025a0	ldr	x8, [x8, w9, uxtw #3]
00000000002025a4	ldr	w8, [x8, #0x1c]
00000000002025a8	cmp	w8, #0x2
00000000002025ac	b.ne	0x2029d0
00000000002025b0	mov	x0, x19
00000000002025b4	mov	x1, x23
00000000002025b8	mov	w2, #0x1
00000000002025bc	mov	w3, #0x1
00000000002025c0	bl	__ZNK8nomToken12FreeValencesEibb
00000000002025c4	cbnz	w0, 0x2029d0
00000000002025c8	add	x0, sp, #0x90
00000000002025cc	mov	x1, x23
00000000002025d0	bl	__ZNK5ccSet5IsMemEi
00000000002025d4	tbnz	w0, #0x0, 0x2029d0
00000000002025d8	ldr	w8, [sp, #0x18]
00000000002025dc	mov	w9, w8
00000000002025e0	add	x8, x19, #0x180
00000000002025e4	stp	x9, x8, [sp, #0x8]
00000000002025e8	mov	w8, #0x1
00000000002025ec	mov	w27, #0x0
00000000002025f0	mov	x24, x8
00000000002025f4	mov	x0, x19
00000000002025f8	mov	x1, x23
00000000002025fc	bl	__ZNK8nomToken5NatchEi
0000000000202600	cmp	w27, w0
0000000000202604	b.ge	0x202744
0000000000202608	ldr	w8, [x25]
000000000020260c	cmp	w27, w8
0000000000202610	b.eq	0x2026f4
0000000000202614	mov	x0, x19
0000000000202618	mov	x1, x23
000000000020261c	mov	x2, x27
0000000000202620	bl	__ZNK8nomToken5BatchEii
0000000000202624	mov	x22, x0
0000000000202628	tbnz	w0, #0x1f, 0x202658
000000000020262c	ldr	x8, [x28]
0000000000202630	ldr	x8, [x8, #0x138]
0000000000202634	mov	x0, x28
0000000000202638	blr	x8
000000000020263c	cmp	w0, w22
0000000000202640	b.le	0x202658
0000000000202644	ldr	x8, [x19, #0x140]
0000000000202648	ldr	x8, [x8, w22, uxtw #3]
000000000020264c	ldr	w8, [x8, #0x1c]
0000000000202650	cmp	w8, #0x1
0000000000202654	b.ne	0x2026fc
0000000000202658	mov	x0, x19
000000000020265c	mov	x1, x23
0000000000202660	mov	x2, x27
0000000000202664	bl	__ZNK8nomToken5AatchEii
0000000000202668	mov	x1, x0
000000000020266c	mov	x0, x19
0000000000202670	mov	w2, #0x1
0000000000202674	mov	w3, #0x1
0000000000202678	bl	__ZNK8nomToken12FreeValencesEibb
000000000020267c	cmp	w0, #0x1
0000000000202680	b.lt	0x2026f4
0000000000202684	mov	x0, x19
0000000000202688	mov	x1, x23
000000000020268c	mov	x2, x27
0000000000202690	bl	__ZNK8nomToken5AatchEii
0000000000202694	mov	x1, x0
0000000000202698	mov	x0, x19
000000000020269c	bl	__ZNK8nomToken13HasAtomStereoEi
00000000002026a0	tbnz	w0, #0x0, 0x2026f4
00000000002026a4	tbz	w24, #0x0, 0x202928
00000000002026a8	mov	x0, x19
00000000002026ac	mov	x1, x23
00000000002026b0	mov	x2, x27
00000000002026b4	bl	__ZNK8nomToken5AatchEii
00000000002026b8	mov	x22, x0
00000000002026bc	tbnz	w0, #0x1f, 0x2026e8
00000000002026c0	ldr	x8, [x28]
00000000002026c4	ldr	x8, [x8, #0x130]
00000000002026c8	mov	x0, x28
00000000002026cc	blr	x8
00000000002026d0	cmp	w0, w22
00000000002026d4	b.le	0x2026e8
00000000002026d8	ldr	x8, [x19, #0x128]
00000000002026dc	ldr	x8, [x8, w22, uxtw #3]
00000000002026e0	ldr	w8, [x8, #0x14]
00000000002026e4	b	0x2026ec
00000000002026e8	mov	w8, #0x0
00000000002026ec	cmp	w8, #0x6
00000000002026f0	b.ne	0x202928
00000000002026f4	add	w27, w27, #0x1
00000000002026f8	b	0x2025f4
00000000002026fc	mov	x0, x19
0000000000202700	mov	x1, x23
0000000000202704	mov	x2, x27
0000000000202708	bl	__ZNK8nomToken5BatchEii
000000000020270c	mov	x22, x0
0000000000202710	tbnz	w0, #0x1f, 0x2026f4
0000000000202714	ldr	x8, [x28]
0000000000202718	ldr	x8, [x8, #0x138]
000000000020271c	mov	x0, x28
0000000000202720	blr	x8
0000000000202724	cmp	w0, w22
0000000000202728	b.le	0x2026f4
000000000020272c	ldr	x8, [x19, #0x140]
0000000000202730	ldr	x8, [x8, w22, uxtw #3]
0000000000202734	ldr	w8, [x8, #0x1c]
0000000000202738	cmp	w8, #0x6
000000000020273c	b.eq	0x202658
0000000000202740	b	0x2026f4
0000000000202744	mov	w8, #0x0
0000000000202748	tbnz	w24, #0x0, 0x2025ec
000000000020274c	b	0x2029d0
0000000000202750	bl	__Z11csGetPTablev
0000000000202754	ldr	x8, [x23]
0000000000202758	ldr	x8, [x8, #0x130]
000000000020275c	mov	x0, x23
0000000000202760	blr	x8
0000000000202764	cmp	w0, #0x1
0000000000202768	b.lt	0x2024e0
000000000020276c	ldr	x8, [x20, #0x128]
0000000000202770	ldr	x8, [x8]
0000000000202774	ldr	w8, [x8, #0x14]
0000000000202778	cmp	w8, #0x34
000000000020277c	mov	w9, #0x1
0000000000202780	lsl	x9, x9, x8
0000000000202784	mov	x10, #0x100
0000000000202788	movk	x10, #0x1, lsl #16
000000000020278c	movk	x10, #0x4, lsl #32
0000000000202790	movk	x10, #0x10, lsl #48
0000000000202794	and	x9, x9, x10
0000000000202798	ccmp	x9, #0x0, #0x4, ls
000000000020279c	b.eq	0x20285c
00000000002027a0	ldr	w22, [x25]
00000000002027a4	tbnz	w22, #0x1f, 0x2027d0
00000000002027a8	mov	x0, x19
00000000002027ac	ldr	x8, [x0, #0x48]!
00000000002027b0	ldr	x8, [x8, #0x130]
00000000002027b4	blr	x8
00000000002027b8	cmp	w0, w22
00000000002027bc	b.le	0x2027d0
00000000002027c0	ldr	x8, [x19, #0x128]
00000000002027c4	ldr	x8, [x8, x22, lsl #3]
00000000002027c8	ldr	w8, [x8, #0x30]
00000000002027cc	b	0x2027d4
00000000002027d0	mov	w8, #0x0
00000000002027d4	ldr	w9, [sp, #0x20]
00000000002027d8	cmp	w9, #0x1
00000000002027dc	b.ne	0x2029d8
00000000002027e0	cbnz	w8, 0x2029d8
00000000002027e4	ldr	w8, [x20, #0x34]
00000000002027e8	cmp	w8, #0x5b
00000000002027ec	b.eq	0x2029d8
00000000002027f0	ldr	w22, [x25]
00000000002027f4	tbnz	w22, #0x1f, 0x202868
00000000002027f8	mov	x0, x19
00000000002027fc	ldr	x8, [x0, #0x48]!
0000000000202800	ldr	x8, [x8, #0x130]
0000000000202804	blr	x8
0000000000202808	cmp	w0, w22
000000000020280c	b.le	0x202868
0000000000202810	ldr	x8, [x19, #0x128]
0000000000202814	ldr	x8, [x8, x22, lsl #3]
0000000000202818	ldr	w22, [x8, #0x14]
000000000020281c	cmp	w22, #0x7
0000000000202820	b.ne	0x202878
0000000000202824	ldr	w1, [x25]
0000000000202828	mov	x0, x19
000000000020282c	mov	w2, #0x1
0000000000202830	mov	w3, #0x0
0000000000202834	bl	__ZN8nomToken13SetAtomChargeEiii
0000000000202838	ldrsw	x8, [x25]
000000000020283c	ldr	x9, [x19, #0x128]
0000000000202840	ldr	x8, [x9, x8, lsl #3]
; ... (truncated 543 instructions)
```

### `nomToken::AromToAlternating(int, int, ccSet&)`

- **符号原名**：`__ZN8nomToken17AromToAlternatingEiiR5ccSet`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：790 行

```asm
00000000002186d0	sub	sp, sp, #0x1f0
00000000002186d4	stp	x28, x27, [sp, #0x190]
00000000002186d8	stp	x26, x25, [sp, #0x1a0]
00000000002186dc	stp	x24, x23, [sp, #0x1b0]
00000000002186e0	stp	x22, x21, [sp, #0x1c0]
00000000002186e4	stp	x20, x19, [sp, #0x1d0]
00000000002186e8	stp	x29, x30, [sp, #0x1e0]
00000000002186ec	add	x29, sp, #0x1e0
00000000002186f0	str	x3, [sp, #0x18]
00000000002186f4	mov	x20, x1
00000000002186f8	mov	x21, x0
00000000002186fc	cmp	w2, #0x2
0000000000218700	b.ne	0x21873c
0000000000218704	mov	x0, x21
0000000000218708	mov	x1, x20
000000000021870c	bl	__ZNK8nomToken22NumAttachedBondsOfTypeEii
0000000000218710	mov	w19, #0x1
0000000000218714	cmp	w0, #0x0
0000000000218718	b.gt	0x218740
000000000021871c	mov	x0, x21
0000000000218720	mov	x1, x20
0000000000218724	bl	__ZNK8nomToken12IsLikeSulfurEi
0000000000218728	cmp	w0, #0x0
000000000021872c	cinc	w19, w19, eq
0000000000218730	mov	w8, #0x1
0000000000218734	str	w8, [sp, #0x38]
0000000000218738	b	0x218744
000000000021873c	mov	x19, x2
0000000000218740	str	wzr, [sp, #0x38]
0000000000218744	stp	xzr, xzr, [x29, #-0x70]
0000000000218748	stur	xzr, [x29, #-0x60]
000000000021874c	stp	xzr, xzr, [x29, #-0x88]
0000000000218750	stur	xzr, [x29, #-0x78]
0000000000218754	cmn	w20, #0x1
0000000000218758	b.eq	0x2191dc
000000000021875c	str	wzr, [sp, #0x4c]
0000000000218760	mov	w26, #0x0
0000000000218764	add	x22, x21, #0x48
0000000000218768	mov	w8, w20
000000000021876c	str	x8, [sp, #0x28]
0000000000218770	add	x8, sp, #0xa8
0000000000218774	add	x8, x8, #0x10
0000000000218778	str	x8, [sp, #0x40]
000000000021877c	sub	x8, x29, #0x70
0000000000218780	add	x9, x8, #0x10
0000000000218784	sub	x8, x29, #0x88
0000000000218788	add	x8, x8, #0x10
000000000021878c	stp	x8, x9, [sp]
0000000000218790	mov	x27, x20
0000000000218794	str	w20, [sp, #0x3c]
0000000000218798	mov	x0, x21
000000000021879c	mov	x1, x27
00000000002187a0	mov	w2, #0x6
00000000002187a4	bl	__ZNK8nomToken22NumAttachedBondsOfTypeEii
00000000002187a8	cmp	w0, #0x1
00000000002187ac	b.ne	0x2191c4
00000000002187b0	mov	w25, #0x0
00000000002187b4	mov	x0, x21
00000000002187b8	mov	x1, x27
00000000002187bc	bl	__ZNK8nomToken5NatchEi
00000000002187c0	cmp	w25, w0
00000000002187c4	b.ge	0x218828
00000000002187c8	mov	x0, x21
00000000002187cc	mov	x1, x27
00000000002187d0	mov	x2, x25
00000000002187d4	bl	__ZNK8nomToken5BatchEii
00000000002187d8	mov	x28, x0
00000000002187dc	mov	x0, x21
00000000002187e0	mov	x1, x27
00000000002187e4	mov	x2, x25
00000000002187e8	bl	__ZNK8nomToken5AatchEii
00000000002187ec	tbnz	w28, #0x1f, 0x218820
00000000002187f0	mov	x24, x0
00000000002187f4	ldr	x8, [x22]
00000000002187f8	ldr	x8, [x8, #0x138]
00000000002187fc	mov	x0, x22
0000000000218800	blr	x8
0000000000218804	cmp	w0, w28
0000000000218808	b.le	0x218820
000000000021880c	ldr	x8, [x21, #0x140]
0000000000218810	ldr	x8, [x8, w28, uxtw #3]
0000000000218814	ldr	w8, [x8, #0x1c]
0000000000218818	cmp	w8, #0x6
000000000021881c	b.eq	0x218830
0000000000218820	add	w25, w25, #0x1
0000000000218824	b	0x2187b4
0000000000218828	mov	x24, x27
000000000021882c	b	0x218eb8
0000000000218830	mov	x0, x21
0000000000218834	mov	x1, x24
0000000000218838	bl	__ZNK8nomToken12IsLikeSulfurEi
000000000021883c	cbz	w0, 0x2188d8
0000000000218840	mov	x0, x21
0000000000218844	mov	x1, x27
0000000000218848	bl	__ZNK8nomToken5NatchEi
000000000021884c	mov	x25, x0
0000000000218850	mov	x0, x21
0000000000218854	mov	x1, x27
0000000000218858	mov	w2, #0x2
000000000021885c	bl	__ZNK8nomToken22NumAttachedBondsOfTypeEii
0000000000218860	sub	w8, w25, w0
0000000000218864	cmp	w8, #0x2
0000000000218868	b.eq	0x218898
000000000021886c	mov	x0, x21
0000000000218870	mov	x1, x24
0000000000218874	bl	__ZNK8nomToken5NatchEi
0000000000218878	mov	x25, x0
000000000021887c	mov	x0, x21
0000000000218880	mov	x1, x24
0000000000218884	mov	w2, #0x2
0000000000218888	bl	__ZNK8nomToken22NumAttachedBondsOfTypeEii
000000000021888c	sub	w8, w25, w0
0000000000218890	cmp	w8, #0x2
0000000000218894	b.ne	0x2188d8
0000000000218898	cmp	w27, w20
000000000021889c	cset	w8, eq
00000000002188a0	ldr	w9, [sp, #0x38]
00000000002188a4	and	w8, w9, w8
00000000002188a8	tbnz	w8, #0x0, 0x2188e0
00000000002188ac	mov	x0, x21
00000000002188b0	mov	x1, x24
00000000002188b4	mov	w2, #0x6
00000000002188b8	bl	__ZNK8nomToken22NumAttachedBondsOfTypeEii
00000000002188bc	mov	w23, #0x1
00000000002188c0	cmp	w0, #0x2
00000000002188c4	b.lt	0x2188e4
00000000002188c8	mov	w25, #0x1
00000000002188cc	cmp	w19, #0x1
00000000002188d0	b.ne	0x2188ec
00000000002188d4	b	0x21890c
00000000002188d8	cmp	w19, #0x1
00000000002188dc	b.ne	0x2188ec
00000000002188e0	mov	w23, #0x1
00000000002188e4	mov	w25, #0x1
00000000002188e8	b	0x21890c
00000000002188ec	mov	x0, x21
00000000002188f0	mov	x1, x24
00000000002188f4	mov	w2, #0x6
00000000002188f8	bl	__ZNK8nomToken22NumAttachedBondsOfTypeEii
00000000002188fc	cmp	w0, #0x2
0000000000218900	b.gt	0x218d70
0000000000218904	mov	w23, #0x0
0000000000218908	mov	x25, x19
000000000021890c	mov	x0, x21
0000000000218910	mov	x1, x28
0000000000218914	mov	x2, x25
0000000000218918	bl	__ZN8nomToken12SetBondOrderEii
000000000021891c	cmp	w26, #0x2
0000000000218920	cset	w8, eq
0000000000218924	and	w8, w8, w23
0000000000218928	ldr	w9, [sp, #0x38]
000000000021892c	and	w8, w9, w8
0000000000218930	cmp	w8, #0x1
0000000000218934	b.ne	0x218d04
0000000000218938	mov	w8, w28
000000000021893c	str	x8, [sp, #0x10]
0000000000218940	mov	w8, #0x1
0000000000218944	str	w25, [sp, #0x24]
0000000000218948	mov	x23, x8
000000000021894c	tst	w8, #0x1
0000000000218950	csel	w19, w27, w24, ne
0000000000218954	ldrb	w8, [x21, #0x1d2]
0000000000218958	cbnz	w8, 0x218cf8
000000000021895c	mov	x0, x21
0000000000218960	mov	x1, x19
0000000000218964	mov	w2, #0x1
0000000000218968	bl	__ZNK8nomToken22NumAttachedBondsOfTypeEii
000000000021896c	mov	x26, x0
0000000000218970	mov	x0, x21
0000000000218974	mov	x1, x19
0000000000218978	bl	__ZNK8nomToken5NatchEi
000000000021897c	cmp	w26, w0
0000000000218980	b.ne	0x218cf8
0000000000218984	tbnz	w19, #0x1f, 0x2189b4
0000000000218988	ldr	x8, [x22]
000000000021898c	ldr	x8, [x8, #0x130]
0000000000218990	mov	x0, x22
0000000000218994	blr	x8
0000000000218998	cmp	w0, w19
000000000021899c	b.le	0x2189b4
00000000002189a0	ldr	x8, [x21, #0x128]
00000000002189a4	ldr	x8, [x8, w19, uxtw #3]
00000000002189a8	ldr	w8, [x8, #0x14]
00000000002189ac	cmp	w8, #0x6
00000000002189b0	b.eq	0x218a2c
00000000002189b4	tbnz	w20, #0x1f, 0x2189e8
00000000002189b8	ldr	x8, [x22]
00000000002189bc	ldr	x8, [x8, #0x130]
00000000002189c0	mov	x0, x22
00000000002189c4	blr	x8
00000000002189c8	cmp	w0, w20
00000000002189cc	b.le	0x2189e8
00000000002189d0	ldr	x8, [x21, #0x128]
00000000002189d4	ldr	x9, [sp, #0x28]
00000000002189d8	ldr	x8, [x8, x9, lsl #3]
00000000002189dc	ldr	w8, [x8, #0x14]
00000000002189e0	cmp	w8, #0x6
00000000002189e4	b.eq	0x218cf8
00000000002189e8	sub	x0, x29, #0xe0
00000000002189ec	adrp	x1, 1797 ; 0x91d000
00000000002189f0	add	x1, x1, #0x3f6 ; literal pool for: "prefhydro"
00000000002189f4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002189f8	sub	x1, x29, #0xe0
00000000002189fc	mov	x0, x21
0000000000218a00	mov	w2, #0x0
0000000000218a04	mov	w3, #0x0
0000000000218a08	mov	x4, #0x0
0000000000218a0c	bl	__ZNK8nomToken15LocantToAtomNumERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEbbPb
0000000000218a10	mov	x26, x0
0000000000218a14	ldursb	w8, [x29, #-0xc9]
0000000000218a18	tbz	w8, #0x1f, 0x218a24
0000000000218a1c	ldur	x0, [x29, #-0xe0]
0000000000218a20	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000218a24	cmp	w26, w19
0000000000218a28	b.eq	0x218cf8
0000000000218a2c	mov	x0, x22
0000000000218a30	bl	__ZN10ccMolecule15OnChangeBondingEv
0000000000218a34	mov	x0, x21
0000000000218a38	mov	x1, x19
0000000000218a3c	bl	__ZNK8nomToken20NumImplicitHydrogensEi
0000000000218a40	cbz	w0, 0x218cf8
0000000000218a44	stp	xzr, xzr, [sp, #0xa8]
0000000000218a48	str	xzr, [sp, #0xb8]
0000000000218a4c	ldp	x20, x8, [x29, #-0x88]
0000000000218a50	cmp	x20, x8
0000000000218a54	b.eq	0x218ce4
0000000000218a58	str	w19, [sp, #0x34]
0000000000218a5c	mov	w8, #-0x1
0000000000218a60	str	w8, [sp, #0x4c]
0000000000218a64	ldur	x25, [x29, #-0x70]
0000000000218a68	ldr	w19, [x20]
0000000000218a6c	tbnz	w19, #0x1f, 0x218ad4
0000000000218a70	ldr	x8, [x22]
0000000000218a74	ldr	x8, [x8, #0x138]
0000000000218a78	mov	x0, x22
0000000000218a7c	blr	x8
0000000000218a80	cmp	w0, w19
0000000000218a84	b.le	0x218aa4
0000000000218a88	ldr	x8, [x21, #0x140]
0000000000218a8c	ldr	x8, [x8, x19, lsl #3]
0000000000218a90	ldr	w8, [x8, #0x1c]
0000000000218a94	cmp	w8, #0x2
0000000000218a98	b.ne	0x218aa4
0000000000218a9c	ldr	w8, [x25]
0000000000218aa0	str	w8, [sp, #0x4c]
0000000000218aa4	ldr	w19, [x20]
0000000000218aa8	tbnz	w19, #0x1f, 0x218ad4
0000000000218aac	ldr	x8, [x22]
0000000000218ab0	ldr	x8, [x8, #0x138]
0000000000218ab4	mov	x0, x22
; ... (truncated 540 instructions)
```

### `nomToken::AssignEdgeLocants(OuterAtoms&)`

- **符号原名**：`__ZN8nomToken17AssignEdgeLocantsER10OuterAtoms`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：777 行

```asm
0000000000099ce0	stp	x28, x27, [sp, #-0x60]!
0000000000099ce4	stp	x26, x25, [sp, #0x10]
0000000000099ce8	stp	x24, x23, [sp, #0x20]
0000000000099cec	stp	x22, x21, [sp, #0x30]
0000000000099cf0	stp	x20, x19, [sp, #0x40]
0000000000099cf4	stp	x29, x30, [sp, #0x50]
0000000000099cf8	add	x29, sp, #0x50
0000000000099cfc	sub	sp, sp, #0x1e0
0000000000099d00	mov	x22, x1
0000000000099d04	mov	x19, x0
0000000000099d08	add	x8, x0, #0x48
0000000000099d0c	str	x8, [sp, #0x10]
0000000000099d10	ldp	x9, x8, [x0, #0x128]
0000000000099d14	sub	x8, x8, x9
0000000000099d18	lsr	x1, x8, #3
0000000000099d1c	sub	x0, x29, #0xb8
0000000000099d20	bl	__ZN5ccSetC1Ei
0000000000099d24	ldp	x8, x9, [x22]
0000000000099d28	sub	x9, x9, x8
0000000000099d2c	lsr	x9, x9, #2
0000000000099d30	cmp	w9, #0x1
0000000000099d34	b.lt	0x99ed8
0000000000099d38	mov	x20, #0x0
0000000000099d3c	ldr	w1, [x8, x20, lsl #2]
0000000000099d40	sub	x0, x29, #0xb8
0000000000099d44	mov	w2, #0x1
0000000000099d48	bl	__ZN5ccSet6SetMemEib
0000000000099d4c	add	x20, x20, #0x1
0000000000099d50	ldp	x8, x9, [x22]
0000000000099d54	sub	x9, x9, x8
0000000000099d58	lsr	x9, x9, #2
0000000000099d5c	cmp	x20, w9, sxtw
0000000000099d60	b.lt	0x99d3c
0000000000099d64	cmp	w9, #0x1
0000000000099d68	b.lt	0x99ed8
0000000000099d6c	mov	x20, #0x0
0000000000099d70	mov	x21, #0x0
0000000000099d74	mov	w26, #0x0
0000000000099d78	mov	w24, #0x61
0000000000099d7c	adrp	x23, 2315 ; 0x9a4000
0000000000099d80	ldr	x23, [x23, #0xa68] ; literal pool symbol address: __ZZN10OuterAtomsixERKiE6noAtom
0000000000099d84	ldr	w1, [x8, x20]
0000000000099d88	mov	x0, x19
0000000000099d8c	bl	__ZNK8nomToken14NumRingsOfAtomEi
0000000000099d90	cmp	w0, #0x1
0000000000099d94	b.eq	0x99e68
0000000000099d98	ldp	x9, x8, [x22]
0000000000099d9c	sub	x8, x8, x9
0000000000099da0	lsr	x8, x8, #2
0000000000099da4	add	x9, x9, x20
0000000000099da8	cmp	x21, w8, sxtw
0000000000099dac	csel	x8, x9, x23, lt
0000000000099db0	ldr	w25, [x8]
0000000000099db4	tbnz	w25, #0x1f, 0x99e68
0000000000099db8	ldr	x0, [sp, #0x10]
0000000000099dbc	ldr	x8, [x0]
0000000000099dc0	ldr	x8, [x8, #0x130]
0000000000099dc4	blr	x8
0000000000099dc8	cmp	w0, w25
0000000000099dcc	b.le	0x99e68
0000000000099dd0	ldr	x8, [x19, #0x128]
0000000000099dd4	ldr	x8, [x8, x25, lsl #3]
0000000000099dd8	ldr	w8, [x8, #0x14]
0000000000099ddc	cmp	w8, #0x6
0000000000099de0	b.ne	0x99e68
0000000000099de4	add	x8, sp, #0xc8
0000000000099de8	mov	x0, x26
0000000000099dec	mov	x1, #0x0
0000000000099df0	bl	__ZN2cs8NumToStrEiPKc
0000000000099df4	sxtb	w1, w24
0000000000099df8	add	x0, sp, #0xc8
0000000000099dfc	bl	0x888d94 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE9push_backEc
0000000000099e00	ldur	q0, [sp, #0xc8]
0000000000099e04	str	q0, [sp, #0x120]
0000000000099e08	ldr	x8, [sp, #0xd8]
0000000000099e0c	str	x8, [sp, #0x130]
0000000000099e10	stp	xzr, xzr, [sp, #0xd0]
0000000000099e14	str	xzr, [sp, #0xc8]
0000000000099e18	ldp	x9, x8, [x22]
0000000000099e1c	sub	x8, x8, x9
0000000000099e20	lsr	x8, x8, #2
0000000000099e24	add	x9, x9, x20
0000000000099e28	cmp	x21, w8, sxtw
0000000000099e2c	csel	x8, x9, x23, lt
0000000000099e30	ldr	w2, [x8]
0000000000099e34	add	x1, sp, #0x120
0000000000099e38	mov	x0, x19
0000000000099e3c	bl	__ZN8nomToken9AddLocantERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEi
0000000000099e40	ldrsb	w8, [sp, #0x137]
0000000000099e44	tbz	w8, #0x1f, 0x99e50
0000000000099e48	ldr	x0, [sp, #0x120]
0000000000099e4c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000099e50	ldrsb	w8, [sp, #0xdf]
0000000000099e54	tbz	w8, #0x1f, 0x99e60
0000000000099e58	ldr	x0, [sp, #0xc8]
0000000000099e5c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000099e60	add	w24, w24, #0x1
0000000000099e64	b	0x99eb8
0000000000099e68	add	w26, w26, #0x1
0000000000099e6c	add	x8, sp, #0x120
0000000000099e70	mov	x0, x26
0000000000099e74	mov	x1, #0x0
0000000000099e78	bl	__ZN2cs8NumToStrEiPKc
0000000000099e7c	ldp	x9, x8, [x22]
0000000000099e80	sub	x8, x8, x9
0000000000099e84	lsr	x8, x8, #2
0000000000099e88	add	x9, x9, x20
0000000000099e8c	cmp	x21, w8, sxtw
0000000000099e90	csel	x8, x9, x23, lt
0000000000099e94	ldr	w2, [x8]
0000000000099e98	add	x1, sp, #0x120
0000000000099e9c	mov	x0, x19
0000000000099ea0	bl	__ZN8nomToken9AddLocantERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEi
0000000000099ea4	ldrsb	w8, [sp, #0x137]
0000000000099ea8	tbz	w8, #0x1f, 0x99eb4
0000000000099eac	ldr	x0, [sp, #0x120]
0000000000099eb0	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000099eb4	mov	w24, #0x61
0000000000099eb8	add	x21, x21, #0x1
0000000000099ebc	ldp	x8, x9, [x22]
0000000000099ec0	sub	x9, x9, x8
0000000000099ec4	lsr	x9, x9, #2
0000000000099ec8	add	x20, x20, #0x4
0000000000099ecc	cmp	x21, w9, sxtw
0000000000099ed0	b.lt	0x99d84
0000000000099ed4	b	0x99edc
0000000000099ed8	mov	w26, #0x0
0000000000099edc	str	w26, [sp, #0xc]
0000000000099ee0	add	x8, sp, #0xa8
0000000000099ee4	add	x26, x8, #0x8
0000000000099ee8	add	x10, x19, #0x170
0000000000099eec	add	x8, sp, #0x70
0000000000099ef0	add	x9, x8, #0x10
0000000000099ef4	stp	x9, x10, [sp, #0x20]
0000000000099ef8	add	x9, x8, #0x8
0000000000099efc	str	x9, [sp, #0x30]
0000000000099f00	add	x8, x8, #0x18
0000000000099f04	str	x8, [sp, #0x18]
0000000000099f08	add	x24, sp, #0x90
0000000000099f0c	add	x23, x24, #0x8
0000000000099f10	adrp	x21, 2315 ; 0x9a4000
0000000000099f14	ldr	x21, [x21, #0xf8] ; literal pool symbol address: __DefaultRuneLocale
0000000000099f18	add	x28, sp, #0x38
0000000000099f1c	adrp	x25, 2315 ; 0x9a4000
0000000000099f20	ldr	x25, [x25, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000099f24	ldur	w0, [x29, #-0x64]
0000000000099f28	tbz	w0, #0x1f, 0x99f38
0000000000099f2c	sub	x0, x29, #0xb8
0000000000099f30	bl	__ZNK5ccSet14CountTotalBitsEv
0000000000099f34	stur	w0, [x29, #-0x64]
0000000000099f38	ldp	x9, x8, [x19, #0x128]
0000000000099f3c	sub	x8, x8, x9
0000000000099f40	lsr	x8, x8, #3
0000000000099f44	cmp	w0, w8
0000000000099f48	b.ge	0x9a734
0000000000099f4c	add	x8, sp, #0x120
0000000000099f50	sub	x0, x29, #0xb8
0000000000099f54	bl	__ZNK5ccSetcoEv
0000000000099f58	add	x0, sp, #0xc8
0000000000099f5c	add	x1, sp, #0x120
0000000000099f60	bl	__ZN5ccSetC1ERKS_
0000000000099f64	ldr	x20, [sp, #0x10]
0000000000099f68	add	x0, sp, #0xc8
0000000000099f6c	mov	w1, #-0x1
0000000000099f70	bl	__ZNK5ccSet7NextMemEi
0000000000099f74	mov	x27, x0
0000000000099f78	str	w27, [sp, #0xc4]
0000000000099f7c	cmn	w27, #0x1
0000000000099f80	b.eq	0x99fd8
0000000000099f84	tbnz	w27, #0x1f, 0x99fc4
0000000000099f88	ldr	x8, [x20]
0000000000099f8c	ldr	x8, [x8, #0x130]
0000000000099f90	mov	x0, x20
0000000000099f94	blr	x8
0000000000099f98	cmp	w0, w27
0000000000099f9c	b.le	0x99fc4
0000000000099fa0	ldr	x8, [x19, #0x128]
0000000000099fa4	ldr	x8, [x8, w27, uxtw #3]
0000000000099fa8	ldr	w8, [x8, #0x14]
0000000000099fac	cmp	w8, #0x6
0000000000099fb0	b.ne	0x99fc4
0000000000099fb4	ldr	w1, [sp, #0xc4]
0000000000099fb8	add	x0, sp, #0xc8
0000000000099fbc	mov	w2, #0x0
0000000000099fc0	bl	__ZN5ccSet6SetMemEib
0000000000099fc4	ldr	w1, [sp, #0xc4]
0000000000099fc8	add	x0, sp, #0xc8
0000000000099fcc	bl	__ZNK5ccSet7NextMemEi
0000000000099fd0	mov	x27, x0
0000000000099fd4	b	0x99f78
0000000000099fd8	ldr	w0, [sp, #0x11c]
0000000000099fdc	tbz	w0, #0x1f, 0x99fec
0000000000099fe0	add	x0, sp, #0xc8
0000000000099fe4	bl	__ZNK5ccSet14CountTotalBitsEv
0000000000099fe8	str	w0, [sp, #0x11c]
0000000000099fec	cmp	w0, #0x1
0000000000099ff0	b.ne	0x9a054
0000000000099ff4	ldr	w0, [sp, #0xc]
0000000000099ff8	add	w0, w0, #0x1
0000000000099ffc	add	x8, sp, #0x70
000000000009a000	str	w0, [sp, #0xc]
000000000009a004	mov	x1, #0x0
000000000009a008	bl	__ZN2cs8NumToStrEiPKc
000000000009a00c	add	x0, sp, #0xc8
000000000009a010	mov	w1, #-0x1
000000000009a014	bl	__ZNK5ccSet7NextMemEi
000000000009a018	mov	x2, x0
000000000009a01c	add	x1, sp, #0x70
000000000009a020	mov	x0, x19
000000000009a024	bl	__ZN8nomToken9AddLocantERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEi
000000000009a028	ldrsb	w8, [sp, #0x87]
000000000009a02c	tbz	w8, #0x1f, 0x9a038
000000000009a030	ldr	x0, [sp, #0x70]
000000000009a034	bl	0x889280 ; symbol stub for: __ZdlPv
000000000009a038	add	x0, sp, #0xc8
000000000009a03c	mov	w1, #-0x1
000000000009a040	bl	__ZNK5ccSet7NextMemEi
000000000009a044	mov	x1, x0
000000000009a048	sub	x0, x29, #0xb8
000000000009a04c	mov	w2, #0x1
000000000009a050	bl	__ZN5ccSet6SetMemEib
000000000009a054	add	x0, sp, #0x120
000000000009a058	add	x1, sp, #0xc8
000000000009a05c	bl	__ZN5ccSetmIERKS_
000000000009a060	ldr	w8, [sp, #0x170]
000000000009a064	cmn	w8, #0x1
000000000009a068	b.eq	0x9a5f4
000000000009a06c	stp	xzr, xzr, [x26]
000000000009a070	str	x26, [sp, #0xa8]
000000000009a074	ldr	x20, [x19, #0x168]
000000000009a078	ldr	x8, [sp, #0x28]
000000000009a07c	cmp	x20, x8
000000000009a080	b.eq	0x9a2c8
000000000009a084	ldrsb	w8, [x20, #0x37]
000000000009a088	tbnz	w8, #0x1f, 0x9a0a4
000000000009a08c	add	x8, x20, #0x20
000000000009a090	ldr	q0, [x8]
000000000009a094	str	q0, [sp, #0x90]
000000000009a098	ldr	x8, [x8, #0x10]
000000000009a09c	str	x8, [sp, #0xa0]
000000000009a0a0	b	0x9a0b0
000000000009a0a4	ldp	x1, x2, [x20, #0x20]
000000000009a0a8	add	x0, sp, #0x90
000000000009a0ac	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
000000000009a0b0	mov	x22, #0x0
000000000009a0b4	stur	wzr, [sp, #0x3b]
000000000009a0b8	str	wzr, [sp, #0x38]
000000000009a0bc	ldrsb	w8, [sp, #0xa7]
000000000009a0c0	tbnz	w8, #0x1f, 0x9a0d8
000000000009a0c4	and	x8, x8, #0xff
; ... (truncated 527 instructions)
```

### `nomToken::ChangeBondOrder(nomToken&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN8nomToken15ChangeBondOrderERS_RKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEES9_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：755 行

```asm
00000000001fe374	sub	sp, sp, #0x110
00000000001fe378	stp	x28, x27, [sp, #0xc0]
00000000001fe37c	stp	x24, x23, [sp, #0xd0]
00000000001fe380	stp	x22, x21, [sp, #0xe0]
00000000001fe384	stp	x20, x19, [sp, #0xf0]
00000000001fe388	stp	x29, x30, [sp, #0x100]
00000000001fe38c	add	x29, sp, #0x100
00000000001fe390	mov	x23, x3
00000000001fe394	mov	x21, x2
00000000001fe398	mov	x20, x1
00000000001fe39c	mov	x19, x0
00000000001fe3a0	mov	w8, #-0x1
00000000001fe3a4	stur	w8, [x29, #-0x44]
00000000001fe3a8	ldrsb	w8, [x2, #0x17]
00000000001fe3ac	tbnz	w8, #0x1f, 0x1fe3c4
00000000001fe3b0	ldr	q0, [x21]
00000000001fe3b4	stur	q0, [x29, #-0x60]
00000000001fe3b8	ldr	x9, [x21, #0x10]
00000000001fe3bc	stur	x9, [x29, #-0x50]
00000000001fe3c0	b	0x1fe3d8
00000000001fe3c4	ldp	x1, x2, [x21]
00000000001fe3c8	sub	x0, x29, #0x60
00000000001fe3cc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000001fe3d0	ldrsb	w8, [x21, #0x17]
00000000001fe3d4	tbnz	w8, #0x1f, 0x1fe5c0
00000000001fe3d8	and	x8, x8, #0xff
00000000001fe3dc	cbz	x8, 0x1fe5c8
00000000001fe3e0	mov	x0, x19
00000000001fe3e4	mov	x1, x21
00000000001fe3e8	mov	w2, #0x0
00000000001fe3ec	mov	w3, #0x0
00000000001fe3f0	mov	x4, #0x0
00000000001fe3f4	bl	__ZNK8nomToken15LocantToAtomNumERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEbbPb
00000000001fe3f8	stur	w0, [x29, #-0x44]
00000000001fe3fc	cmn	w0, #0x1
00000000001fe400	b.ne	0x1fe420
00000000001fe404	mov	x0, x19
00000000001fe408	mov	x1, x21
00000000001fe40c	mov	w2, #0x1
00000000001fe410	mov	w3, #0x1
00000000001fe414	mov	x4, #0x0
00000000001fe418	bl	__ZNK8nomToken15LocantToAtomNumERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEbbPb
00000000001fe41c	stur	w0, [x29, #-0x44]
00000000001fe420	ldrb	w8, [x23, #0x17]
00000000001fe424	sxtb	w9, w8
00000000001fe428	ldr	x10, [x23, #0x8]
00000000001fe42c	cmp	w9, #0x0
00000000001fe430	csel	x8, x10, x8, lt
00000000001fe434	cbz	x8, 0x1fe47c
00000000001fe438	mov	x0, x19
00000000001fe43c	mov	x1, x23
00000000001fe440	mov	w2, #0x0
00000000001fe444	mov	w3, #0x0
00000000001fe448	mov	x4, #0x0
00000000001fe44c	bl	__ZNK8nomToken15LocantToAtomNumERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEbbPb
00000000001fe450	mov	x22, x0
00000000001fe454	cmn	w0, #0x1
00000000001fe458	b.ne	0x1fe494
00000000001fe45c	mov	x0, x19
00000000001fe460	mov	x1, x23
00000000001fe464	mov	w2, #0x1
00000000001fe468	mov	w3, #0x1
00000000001fe46c	mov	x4, #0x0
00000000001fe470	bl	__ZNK8nomToken15LocantToAtomNumERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEbbPb
00000000001fe474	mov	x22, x0
00000000001fe478	b	0x1fe494
00000000001fe47c	mov	x0, x19
00000000001fe480	mov	x1, x21
00000000001fe484	bl	__ZNK8nomToken13QuoteNextAtomERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000001fe488	mov	x22, x0
00000000001fe48c	cmn	w0, #0x1
00000000001fe490	b.eq	0x1fec74
00000000001fe494	mov	x0, x19
00000000001fe498	mov	w1, #0x0
00000000001fe49c	bl	__ZN8nomToken25IsSimpleMonoelementalRingEb
00000000001fe4a0	tbnz	w0, #0x0, 0x1fe4bc
00000000001fe4a4	sub	x2, x29, #0x44
00000000001fe4a8	sub	x3, x29, #0x60
00000000001fe4ac	mov	x0, x19
00000000001fe4b0	mov	x1, x20
00000000001fe4b4	mov	w4, #0x0
00000000001fe4b8	bl	__ZN8nomToken19CheckIfMergingAmbigERS_RKiRKNSt3__112basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEEb
00000000001fe4bc	ldur	w1, [x29, #-0x44]
00000000001fe4c0	mov	x0, x19
00000000001fe4c4	mov	x2, x22
00000000001fe4c8	bl	__ZNK8nomToken8FindBondEii
00000000001fe4cc	cmn	w0, #0x1
00000000001fe4d0	b.eq	0x1feab8
00000000001fe4d4	ldr	x8, [x19, #0x140]
00000000001fe4d8	ldr	x24, [x8, w0, sxtw #3]
00000000001fe4dc	cbz	x24, 0x1feb98
00000000001fe4e0	add	x21, x19, #0x48
00000000001fe4e4	ldr	w23, [x24, #0x1c]
00000000001fe4e8	ldr	w8, [x20, #0x34]
00000000001fe4ec	cmp	w8, #0x29
00000000001fe4f0	b.ne	0x1fe500
00000000001fe4f4	mov	w8, #0x6
00000000001fe4f8	str	w8, [x24, #0x1c]
00000000001fe4fc	b	0x1fe510
00000000001fe500	ldr	w8, [x20, #0x40]
00000000001fe504	str	w8, [x24, #0x1c]
00000000001fe508	cmp	w8, #0x2
00000000001fe50c	b.lt	0x1fea50
00000000001fe510	ldur	w1, [x29, #-0x44]
00000000001fe514	mov	x0, x19
00000000001fe518	mov	w2, #0x0
00000000001fe51c	bl	__ZN8nomToken13SetAtomStereoEi14ccStereoCodeNG
00000000001fe520	mov	x0, x19
00000000001fe524	mov	x1, x22
00000000001fe528	mov	w2, #0x0
00000000001fe52c	bl	__ZN8nomToken13SetAtomStereoEi14ccStereoCodeNG
00000000001fe530	ldr	w8, [x24, #0x1c]
00000000001fe534	and	w9, w8, #0xfffffffe
00000000001fe538	cmp	w9, #0x2
00000000001fe53c	b.ne	0x1fea50
00000000001fe540	cmp	w23, w8
00000000001fe544	b.ge	0x1fea38
00000000001fe548	mov	w20, #0x0
00000000001fe54c	ldur	w1, [x29, #-0x44]
00000000001fe550	mov	x0, x19
00000000001fe554	bl	__ZNK8nomToken5NatchEi
00000000001fe558	cmp	w20, w0
00000000001fe55c	b.ge	0x1fe990
00000000001fe560	ldur	w1, [x29, #-0x44]
00000000001fe564	mov	x0, x19
00000000001fe568	mov	x2, x20
00000000001fe56c	bl	__ZNK8nomToken5AatchEii
00000000001fe570	mov	x1, x0
00000000001fe574	mov	x0, x19
00000000001fe578	bl	__ZNK8nomToken14IsBareHydrogenEi
00000000001fe57c	cbz	w0, 0x1fe5b8
00000000001fe580	ldur	w23, [x29, #-0x44]
00000000001fe584	tbnz	w23, #0x1f, 0x1fe5b8
00000000001fe588	ldr	x8, [x21]
00000000001fe58c	ldr	x8, [x8, #0x130]
00000000001fe590	mov	x0, x21
00000000001fe594	blr	x8
00000000001fe598	cmp	w0, w23
00000000001fe59c	b.le	0x1fe5b8
00000000001fe5a0	mov	x0, x21
00000000001fe5a4	bl	__ZNK10ccMolecule14GetValenceInfoEv
00000000001fe5a8	ldr	x8, [x0, #0x30]
00000000001fe5ac	ldr	w8, [x8, x23, lsl #2]
00000000001fe5b0	cmp	w8, #0x5
00000000001fe5b4	b.ge	0x1fe950
00000000001fe5b8	add	w20, w20, #0x1
00000000001fe5bc	b	0x1fe54c
00000000001fe5c0	ldr	x8, [x21, #0x8]
00000000001fe5c4	cbnz	x8, 0x1fe3e0
00000000001fe5c8	ldr	w8, [x20, #0x34]
00000000001fe5cc	cmp	w8, #0x29
00000000001fe5d0	b.ne	0x1fe69c
00000000001fe5d4	add	x22, x19, #0x48
00000000001fe5d8	mov	x0, x22
00000000001fe5dc	mov	w1, #0x0
00000000001fe5e0	bl	__ZNK10ccMolecule11GetRingInfoEN10ccRingInfo14PerceptionTypeE
00000000001fe5e4	mov	x23, x0
00000000001fe5e8	ldr	w0, [x0, #0x64c]
00000000001fe5ec	tbz	w0, #0x1f, 0x1fe5fc
00000000001fe5f0	add	x0, x23, #0x5f8
00000000001fe5f4	bl	__ZNK5ccSet14CountTotalBitsEv
00000000001fe5f8	str	w0, [x23, #0x64c]
00000000001fe5fc	cmp	w0, #0x1
00000000001fe600	b.ne	0x1fe82c
00000000001fe604	mov	x0, x22
00000000001fe608	mov	w1, #0x0
00000000001fe60c	bl	__ZNK10ccMolecule11GetRingInfoEN10ccRingInfo14PerceptionTypeE
00000000001fe610	ldr	x8, [x0, #0x420]
00000000001fe614	ldr	x22, [x8]
00000000001fe618	ldr	w0, [x22, #0x54]
00000000001fe61c	tbz	w0, #0x1f, 0x1fe62c
00000000001fe620	mov	x0, x22
00000000001fe624	bl	__ZNK5ccSet14CountTotalBitsEv
00000000001fe628	str	w0, [x22, #0x54]
00000000001fe62c	cmp	w0, #0x5
00000000001fe630	b.ne	0x1fe82c
00000000001fe634	adrp	x1, 1823 ; 0x91d000
00000000001fe638	add	x1, x1, #0xf2 ; literal pool for: "2"
00000000001fe63c	sub	x0, x29, #0x78
00000000001fe640	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001fe644	sub	x1, x29, #0x78
00000000001fe648	mov	x0, x19
00000000001fe64c	mov	w2, #0x0
00000000001fe650	mov	w3, #0x0
00000000001fe654	mov	x4, #0x0
00000000001fe658	bl	__ZNK8nomToken15LocantToAtomNumERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEbbPb
00000000001fe65c	mov	x22, x0
00000000001fe660	ldursb	w8, [x29, #-0x61]
00000000001fe664	tbz	w8, #0x1f, 0x1fe670
00000000001fe668	ldur	x0, [x29, #-0x78]
00000000001fe66c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001fe670	mov	w8, #0x1
00000000001fe674	stur	w8, [x29, #-0x78]
00000000001fe678	sub	x1, x29, #0x78
00000000001fe67c	mov	x0, x19
00000000001fe680	mov	x2, x22
00000000001fe684	bl	__ZN8nomToken23FindBondChangeCandidateERKii
00000000001fe688	mov	x8, x0
00000000001fe68c	stur	w0, [x29, #-0x44]
00000000001fe690	cmn	w0, #0x1
00000000001fe694	b.ne	0x1fe85c
00000000001fe698	b	0x1fe6d8
00000000001fe69c	mov	x0, x19
00000000001fe6a0	mov	w1, #0x0
00000000001fe6a4	bl	__ZN8nomToken25IsSimpleMonoelementalRingEb
00000000001fe6a8	tbz	w0, #0x0, 0x1fe8b8
00000000001fe6ac	ldur	w8, [x29, #-0x44]
00000000001fe6b0	cmn	w8, #0x1
00000000001fe6b4	b.ne	0x1fe85c
00000000001fe6b8	ldr	w8, [x20, #0x40]
00000000001fe6bc	sub	w8, w8, #0x1
00000000001fe6c0	stur	w8, [x29, #-0x78]
00000000001fe6c4	sub	x1, x29, #0x78
00000000001fe6c8	mov	x0, x19
00000000001fe6cc	mov	w2, #0x0
00000000001fe6d0	bl	__ZN8nomToken23FindBondChangeCandidateERKii
00000000001fe6d4	mov	x22, x0
00000000001fe6d8	stur	w22, [x29, #-0x44]
00000000001fe6dc	mov	x8, x22
00000000001fe6e0	cmn	w22, #0x1
00000000001fe6e4	b.ne	0x1fe85c
00000000001fe6e8	mov	w0, #0x18
00000000001fe6ec	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
00000000001fe6f0	mov	x21, x0
00000000001fe6f4	adrp	x1, 1823 ; 0x91d000
00000000001fe6f8	add	x1, x1, #0xf4 ; literal pool for: "Could not find a bond to change order '"
00000000001fe6fc	add	x0, sp, #0x18
00000000001fe700	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001fe704	ldr	x8, [x19, #0x18]!
00000000001fe708	ldrb	w9, [x19, #0x17]
00000000001fe70c	sxtb	w10, w9
00000000001fe710	ldr	x11, [x19, #0x8]
00000000001fe714	cmp	w10, #0x0
00000000001fe718	csel	x1, x8, x19, lt
00000000001fe71c	csel	x2, x11, x9, lt
00000000001fe720	add	x0, sp, #0x18
00000000001fe724	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000001fe728	ldr	q0, [x0]
00000000001fe72c	ldr	x8, [x0, #0x10]
00000000001fe730	str	x8, [sp, #0x40]
00000000001fe734	str	q0, [sp, #0x30]
00000000001fe738	stp	xzr, xzr, [x0, #0x8]
00000000001fe73c	str	xzr, [x0]
00000000001fe740	adrp	x1, 1818 ; 0x918000
00000000001fe744	add	x1, x1, #0xe77 ; literal pool for: "-"
00000000001fe748	mov	x19, sp
00000000001fe74c	mov	x0, sp
00000000001fe750	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001fe754	ldrb	w8, [sp, #0x17]
00000000001fe758	sxtb	w9, w8
; ... (truncated 505 instructions)
```

### `nomToken::DeleteAtom(int, bool)`

- **符号原名**：`__ZN8nomToken10DeleteAtomEib`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：663 行

```asm
00000000001f9b34	sub	sp, sp, #0x180
00000000001f9b38	stp	x28, x27, [sp, #0x120]
00000000001f9b3c	stp	x26, x25, [sp, #0x130]
00000000001f9b40	stp	x24, x23, [sp, #0x140]
00000000001f9b44	stp	x22, x21, [sp, #0x150]
00000000001f9b48	stp	x20, x19, [sp, #0x160]
00000000001f9b4c	stp	x29, x30, [sp, #0x170]
00000000001f9b50	add	x29, sp, #0x170
00000000001f9b54	str	w2, [sp, #0x4]
00000000001f9b58	cmn	w1, #0x1
00000000001f9b5c	b.eq	0x1fa41c
00000000001f9b60	mov	x20, x1
00000000001f9b64	mov	x19, x0
00000000001f9b68	cbz	x0, 0x1f9bc4
00000000001f9b6c	ldr	w8, [x19, #0x30]
00000000001f9b70	cmp	w8, #0x28
00000000001f9b74	mov	w9, #0x1
00000000001f9b78	lsl	x8, x9, x8
00000000001f9b7c	mov	x9, #0x8
00000000001f9b80	movk	x9, #0x100, lsl #16
00000000001f9b84	movk	x9, #0x1a0, lsl #32
00000000001f9b88	and	x8, x8, x9
00000000001f9b8c	ccmp	x8, #0x0, #0x4, ls
00000000001f9b90	b.eq	0x1f9bb8
00000000001f9b94	ldr	w8, [x19, #0x34]
00000000001f9b98	cmp	w8, #0x25
00000000001f9b9c	b.ne	0x1f9bc4
00000000001f9ba0	ldr	w8, [x19, #0x40]
00000000001f9ba4	cmp	w8, w20
00000000001f9ba8	b.le	0x1f9bc4
00000000001f9bac	sub	w8, w8, #0x1
00000000001f9bb0	str	w8, [x19, #0x40]
00000000001f9bb4	b	0x1f9bc4
00000000001f9bb8	ldr	w8, [x19, #0x34]
00000000001f9bbc	cmp	w8, #0x47
00000000001f9bc0	b.eq	0x1f9b94
00000000001f9bc4	ldr	x23, [x19, #0x168]
00000000001f9bc8	add	x8, x19, #0x170
00000000001f9bcc	str	x8, [sp, #0x18]
00000000001f9bd0	cmp	x23, x8
00000000001f9bd4	b.eq	0x1fa100
00000000001f9bd8	add	x8, x19, #0x168
00000000001f9bdc	str	x8, [sp, #0x8]
00000000001f9be0	mov	w26, #0x2d61
00000000001f9be4	ldr	w8, [x23, #0x38]
00000000001f9be8	cmp	w8, w20
00000000001f9bec	b.le	0x1f9c28
00000000001f9bf0	sub	w8, w8, #0x1
00000000001f9bf4	str	w8, [x23, #0x38]
00000000001f9bf8	ldr	x8, [x23, #0x8]
00000000001f9bfc	cbz	x8, 0x1f9c10
00000000001f9c00	mov	x21, x8
00000000001f9c04	ldr	x8, [x8]
00000000001f9c08	cbnz	x8, 0x1f9c00
00000000001f9c0c	b	0x1fa0b4
00000000001f9c10	ldr	x21, [x23, #0x10]
00000000001f9c14	ldr	x8, [x21]
00000000001f9c18	cmp	x8, x23
00000000001f9c1c	mov	x23, x21
00000000001f9c20	b.ne	0x1f9c10
00000000001f9c24	b	0x1fa0b4
00000000001f9c28	b.ne	0x1f9c94
00000000001f9c2c	add	x27, x23, #0x20
00000000001f9c30	ldrsb	w8, [x23, #0x37]
00000000001f9c34	tbnz	w8, #0x1f, 0x1f9cc4
00000000001f9c38	cmp	w8, #0x3
00000000001f9c3c	b.ne	0x1fa07c
00000000001f9c40	ldrh	w8, [x27]
00000000001f9c44	eor	w8, w8, w26
00000000001f9c48	ldrb	w9, [x27, #0x2]
00000000001f9c4c	mov	w10, #0x74
00000000001f9c50	eor	w9, w9, w10
00000000001f9c54	orr	w8, w8, w9
00000000001f9c58	cbz	w8, 0x1f9d44
00000000001f9c5c	ldrh	w8, [x27]
00000000001f9c60	eor	w8, w8, w26
00000000001f9c64	ldrb	w9, [x27, #0x2]
00000000001f9c68	mov	w10, #0x62
00000000001f9c6c	eor	w9, w9, w10
00000000001f9c70	orr	w8, w8, w9
00000000001f9c74	cbz	w8, 0x1f9d44
00000000001f9c78	ldrh	w8, [x27]
00000000001f9c7c	eor	w9, w8, w26
00000000001f9c80	ldrb	w8, [x27, #0x2]
00000000001f9c84	mov	w10, #0x6c
00000000001f9c88	eor	w10, w8, w10
00000000001f9c8c	mov	x8, x27
00000000001f9c90	b	0x1f9d20
00000000001f9c94	ldr	x8, [x23, #0x8]
00000000001f9c98	cbz	x8, 0x1f9cac
00000000001f9c9c	mov	x21, x8
00000000001f9ca0	ldr	x8, [x8]
00000000001f9ca4	cbnz	x8, 0x1f9c9c
00000000001f9ca8	b	0x1fa0b4
00000000001f9cac	ldr	x21, [x23, #0x10]
00000000001f9cb0	ldr	x8, [x21]
00000000001f9cb4	cmp	x8, x23
00000000001f9cb8	mov	x23, x21
00000000001f9cbc	b.ne	0x1f9cac
00000000001f9cc0	b	0x1fa0b4
00000000001f9cc4	ldr	x8, [x23, #0x28]
00000000001f9cc8	cmp	x8, #0x3
00000000001f9ccc	b.ne	0x1fa07c
00000000001f9cd0	ldr	x8, [x27]
00000000001f9cd4	ldrh	w9, [x8]
00000000001f9cd8	eor	w9, w9, w26
00000000001f9cdc	ldrb	w10, [x8, #0x2]
00000000001f9ce0	mov	w11, #0x74
00000000001f9ce4	eor	w10, w10, w11
00000000001f9ce8	orr	w9, w9, w10
00000000001f9cec	cbz	w9, 0x1f9d44
00000000001f9cf0	ldrh	w9, [x8]
00000000001f9cf4	eor	w9, w9, w26
00000000001f9cf8	ldrb	w10, [x8, #0x2]
00000000001f9cfc	mov	w11, #0x62
00000000001f9d00	eor	w10, w10, w11
00000000001f9d04	orr	w9, w9, w10
00000000001f9d08	cbz	w9, 0x1f9d44
00000000001f9d0c	ldrh	w9, [x8]
00000000001f9d10	eor	w9, w9, w26
00000000001f9d14	ldrb	w10, [x8, #0x2]
00000000001f9d18	mov	w11, #0x6c
00000000001f9d1c	eor	w10, w10, w11
00000000001f9d20	orr	w9, w9, w10
00000000001f9d24	cbz	w9, 0x1f9d44
00000000001f9d28	ldrh	w9, [x8]
00000000001f9d2c	eor	w9, w9, w26
00000000001f9d30	ldrb	w8, [x8, #0x2]
00000000001f9d34	mov	w10, #0x72
00000000001f9d38	eor	w8, w8, w10
00000000001f9d3c	orr	w8, w9, w8
00000000001f9d40	cbnz	w8, 0x1fa07c
00000000001f9d44	mov	x0, x19
00000000001f9d48	mov	x1, x20
00000000001f9d4c	bl	__ZNK8nomToken5NatchEi
00000000001f9d50	cmp	w0, #0x1
00000000001f9d54	b.lt	0x1fa07c
00000000001f9d58	mov	w28, #0x0
00000000001f9d5c	mov	x0, x19
00000000001f9d60	mov	x1, x20
00000000001f9d64	mov	x2, x28
00000000001f9d68	bl	__ZNK8nomToken5AatchEii
00000000001f9d6c	mov	x21, x0
00000000001f9d70	cmp	w0, w20
00000000001f9d74	cset	w8, gt
00000000001f9d78	sub	w8, w0, w8
00000000001f9d7c	str	w8, [sp, #0x14]
00000000001f9d80	ldrb	w8, [x23, #0x37]
00000000001f9d84	tbnz	w8, #0x7, 0x1f9d9c
00000000001f9d88	mov	x9, x27
00000000001f9d8c	cmp	w8, #0x3
00000000001f9d90	b.eq	0x1f9dac
00000000001f9d94	mov	w24, #0x0
00000000001f9d98	b	0x1f9de0
00000000001f9d9c	ldr	x8, [x23, #0x28]
00000000001f9da0	cmp	x8, #0x3
00000000001f9da4	b.ne	0x1fa050
00000000001f9da8	ldr	x9, [x27]
00000000001f9dac	ldrh	w8, [x9]
00000000001f9db0	eor	w8, w8, w26
00000000001f9db4	ldrb	w9, [x9, #0x2]
00000000001f9db8	mov	w10, #0x74
00000000001f9dbc	eor	w9, w9, w10
00000000001f9dc0	orr	w8, w8, w9
00000000001f9dc4	cmp	w8, #0x0
00000000001f9dc8	cset	w22, ne
00000000001f9dcc	cset	w24, eq
00000000001f9dd0	cbz	w8, 0x1f9df0
00000000001f9dd4	ldrsb	w8, [x23, #0x37]
00000000001f9dd8	tbnz	w8, #0x1f, 0x1f9e30
00000000001f9ddc	and	w8, w8, #0xff
00000000001f9de0	cmp	w8, #0x3
00000000001f9de4	b.ne	0x1f9e5c
00000000001f9de8	mov	x8, x27
00000000001f9dec	b	0x1f9e40
00000000001f9df0	sub	x0, x29, #0x70
00000000001f9df4	adrp	x1, 1827 ; 0x91c000
00000000001f9df8	add	x1, x1, #0xfe4 ; literal pool for: "a-b"
00000000001f9dfc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001f9e00	sub	x1, x29, #0x70
00000000001f9e04	ldr	x0, [sp, #0x8]
00000000001f9e08	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEiEENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE4findIS7_EENS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEERKT_
00000000001f9e0c	ldr	x8, [sp, #0x18]
00000000001f9e10	cmp	x8, x0
00000000001f9e14	b.eq	0x1f9dd4
00000000001f9e18	ldr	w8, [x0, #0x38]
00000000001f9e1c	ldr	w9, [sp, #0x14]
00000000001f9e20	cmp	w8, w9
00000000001f9e24	b.eq	0x1f9dd4
00000000001f9e28	mov	w22, #0x1
00000000001f9e2c	b	0x1fa034
00000000001f9e30	ldr	x8, [x23, #0x28]
00000000001f9e34	cmp	x8, #0x3
00000000001f9e38	b.ne	0x1fa008
00000000001f9e3c	ldr	x8, [x27]
00000000001f9e40	ldrh	w9, [x8]
00000000001f9e44	eor	w9, w9, w26
00000000001f9e48	ldrb	w8, [x8, #0x2]
00000000001f9e4c	mov	w10, #0x62
00000000001f9e50	eor	w8, w8, w10
00000000001f9e54	orr	w8, w9, w8
00000000001f9e58	cbz	w8, 0x1f9ed8
00000000001f9e5c	mov	w25, #0x0
00000000001f9e60	ldrsb	w8, [x23, #0x37]
00000000001f9e64	tbnz	w8, #0x1f, 0x1f9e84
00000000001f9e68	and	w8, w8, #0xff
00000000001f9e6c	mov	x9, x27
00000000001f9e70	cmp	w8, #0x3
00000000001f9e74	b.eq	0x1f9e94
00000000001f9e78	mov	w22, #0x2d61
00000000001f9e7c	mov	w26, #0x0
00000000001f9e80	b	0x1f9ec8
00000000001f9e84	ldr	x8, [x23, #0x28]
00000000001f9e88	cmp	x8, #0x3
00000000001f9e8c	b.ne	0x1f9f18
00000000001f9e90	ldr	x9, [x27]
00000000001f9e94	ldrh	w8, [x9]
00000000001f9e98	mov	w22, #0x2d61
00000000001f9e9c	eor	w8, w8, w26
00000000001f9ea0	ldrb	w9, [x9, #0x2]
00000000001f9ea4	mov	w10, #0x6c
00000000001f9ea8	eor	w9, w9, w10
00000000001f9eac	orr	w8, w8, w9
00000000001f9eb0	cmp	w8, #0x0
00000000001f9eb4	cset	w26, eq
00000000001f9eb8	cbz	w8, 0x1f9f24
00000000001f9ebc	ldrsb	w8, [x23, #0x37]
00000000001f9ec0	tbnz	w8, #0x1f, 0x1f9f60
00000000001f9ec4	and	w8, w8, #0xff
00000000001f9ec8	mov	x9, x27
00000000001f9ecc	cmp	w8, #0x3
00000000001f9ed0	b.eq	0x1f9f70
00000000001f9ed4	b	0x1f9f8c
00000000001f9ed8	sub	x0, x29, #0x88
00000000001f9edc	adrp	x1, 1820 ; 0x915000
00000000001f9ee0	add	x1, x1, #0x4ee ; literal pool for: "a-t"
00000000001f9ee4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001f9ee8	sub	x1, x29, #0x88
00000000001f9eec	ldr	x0, [sp, #0x8]
00000000001f9ef0	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEiEENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE4findIS7_EENS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEERKT_
00000000001f9ef4	ldr	x8, [sp, #0x18]
00000000001f9ef8	cmp	x8, x0
00000000001f9efc	b.eq	0x1fa010
00000000001f9f00	ldr	w8, [x0, #0x38]
00000000001f9f04	mov	w25, #0x1
00000000001f9f08	mov	w22, #0x1
00000000001f9f0c	cmp	w8, w21
00000000001f9f10	b.eq	0x1f9e60
00000000001f9f14	b	0x1f9fac
00000000001f9f18	mov	w22, #0x0
; ... (truncated 413 instructions)
```

### `nomToken::CreateAttachIn(int, int, bool)`

- **符号原名**：`__ZN8nomToken14CreateAttachInEiib`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：559 行

```asm
00000000002101b0	sub	sp, sp, #0xb0
00000000002101b4	stp	x26, x25, [sp, #0x60]
00000000002101b8	stp	x24, x23, [sp, #0x70]
00000000002101bc	stp	x22, x21, [sp, #0x80]
00000000002101c0	stp	x20, x19, [sp, #0x90]
00000000002101c4	stp	x29, x30, [sp, #0xa0]
00000000002101c8	add	x29, sp, #0xa0
00000000002101cc	mov	x19, x3
00000000002101d0	mov	x20, x2
00000000002101d4	mov	x21, x0
00000000002101d8	cmn	w1, #0x1
00000000002101dc	b.eq	0x210208
00000000002101e0	add	x0, x21, #0x180
00000000002101e4	sxth	w2, w20
00000000002101e8	mov	x3, x19
00000000002101ec	ldp	x29, x30, [sp, #0xa0]
00000000002101f0	ldp	x20, x19, [sp, #0x90]
00000000002101f4	ldp	x22, x21, [sp, #0x80]
00000000002101f8	ldp	x24, x23, [sp, #0x70]
00000000002101fc	ldp	x26, x25, [sp, #0x60]
0000000000210200	add	sp, sp, #0xb0
0000000000210204	b	__ZN12BondOrderMap13AddAttachmentEisb
0000000000210208	ldr	w8, [x21, #0x30]
000000000021020c	cmp	w8, #0x3
0000000000210210	b.ne	0x210294
0000000000210214	ldr	w8, [x21, #0x34]
0000000000210218	cmp	w8, #0x3
000000000021021c	b.ne	0x210294
0000000000210220	adrp	x1, 1797 ; 0x915000
0000000000210224	add	x1, x1, #0x4cc ; literal pool for: "omega"
0000000000210228	add	x0, sp, #0x8
000000000021022c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000210230	add	x1, sp, #0x8
0000000000210234	mov	x0, x21
0000000000210238	mov	w2, #0x0
000000000021023c	mov	w3, #0x0
0000000000210240	mov	x4, #0x0
0000000000210244	bl	__ZNK8nomToken15LocantToAtomNumERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEbbPb
0000000000210248	mov	x22, x0
000000000021024c	mov	x0, x21
0000000000210250	mov	x1, x22
0000000000210254	mov	w2, #0x0
0000000000210258	mov	w3, #0x0
000000000021025c	bl	__ZNK8nomToken12FreeValencesEibb
0000000000210260	mov	x23, x0
0000000000210264	ldrsb	w8, [sp, #0x1f]
0000000000210268	tbz	w8, #0x1f, 0x210274
000000000021026c	ldr	x0, [sp, #0x8]
0000000000210270	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000210274	cmp	w23, #0x1
0000000000210278	b.lt	0x210294
000000000021027c	mov	x0, x21
0000000000210280	mov	x1, x22
0000000000210284	mov	w2, #0x1
0000000000210288	mov	w3, #0x0
000000000021028c	bl	__ZN8nomToken14CreateAttachInEiib
0000000000210290	b	0x2103c8
0000000000210294	ldp	x9, x8, [x21, #0x128]
0000000000210298	sub	x8, x8, x9
000000000021029c	and	x8, x8, #0x7fffffff8
00000000002102a0	cmp	x8, #0x8
00000000002102a4	b.ne	0x2102c0
00000000002102a8	add	x0, x21, #0x180
00000000002102ac	mov	w1, #0x0
00000000002102b0	mov	w2, #0x1
00000000002102b4	mov	w3, #0x0
00000000002102b8	bl	__ZN12BondOrderMap13AddAttachmentEisb
00000000002102bc	b	0x2103c8
00000000002102c0	add	x0, sp, #0x8
00000000002102c4	mov	w1, #-0x1
00000000002102c8	bl	__ZN5ccSetC1Ei
00000000002102cc	ldp	x9, x8, [x21, #0x128]
00000000002102d0	sub	x8, x8, x9
00000000002102d4	lsr	x8, x8, #3
00000000002102d8	cmp	w8, #0x1
00000000002102dc	b.lt	0x210374
00000000002102e0	mov	w22, #0x0
00000000002102e4	add	x23, x21, #0x260
00000000002102e8	mov	x0, x23
00000000002102ec	mov	x1, x22
00000000002102f0	bl	__ZNK5ccSet5IsMemEi
00000000002102f4	cbz	w0, 0x210310
00000000002102f8	mov	x0, x21
00000000002102fc	mov	x1, x22
0000000000210300	mov	w2, #0x0
0000000000210304	mov	w3, #0x0
0000000000210308	bl	__ZNK8nomToken12FreeValencesEibb
000000000021030c	cbnz	w0, 0x21032c
0000000000210310	add	w22, w22, #0x1
0000000000210314	ldp	x9, x8, [x21, #0x128]
0000000000210318	sub	x8, x8, x9
000000000021031c	lsr	x8, x8, #3
0000000000210320	cmp	w22, w8
0000000000210324	b.lt	0x2102e8
0000000000210328	b	0x210374
000000000021032c	ldp	x25, x24, [x21, #0x128]
0000000000210330	ldr	w0, [x21, #0x2b4]
0000000000210334	tbz	w0, #0x1f, 0x210344
0000000000210338	mov	x0, x23
000000000021033c	bl	__ZNK5ccSet14CountTotalBitsEv
0000000000210340	str	w0, [x21, #0x2b4]
0000000000210344	sub	x8, x24, x25
0000000000210348	lsr	x8, x8, #3
000000000021034c	cmp	w0, w8
0000000000210350	b.ne	0x210360
0000000000210354	ldp	x8, x9, [x21, #0x198]
0000000000210358	cmp	x8, x9
000000000021035c	b.eq	0x210918
0000000000210360	add	x2, sp, #0x8
0000000000210364	mov	x0, x21
0000000000210368	mov	w1, #0x0
000000000021036c	mov	w3, #0x1
0000000000210370	bl	__ZNK8nomToken17TotalFreeValencesEbP5ccSeti
0000000000210374	ldr	w8, [sp, #0x58]
0000000000210378	cmn	w8, #0x1
000000000021037c	b.eq	0x2103e4
0000000000210380	add	x1, sp, #0x8
0000000000210384	mov	x0, x21
0000000000210388	mov	w2, #0x0
000000000021038c	mov	w3, #0x1
0000000000210390	bl	__ZN8nomToken18AtomsAreEquivalentERK5ccSetii
0000000000210394	tbnz	w0, #0x0, 0x2103a0
0000000000210398	mov	w8, #0x1
000000000021039c	strb	w8, [x21, #0x1d2]
00000000002103a0	add	x0, sp, #0x8
00000000002103a4	mov	w1, #-0x1
00000000002103a8	bl	__ZNK5ccSet7NextMemEi
00000000002103ac	mov	x1, x0
00000000002103b0	mov	x0, x21
00000000002103b4	mov	x2, x20
00000000002103b8	mov	x3, x19
00000000002103bc	bl	__ZN8nomToken14CreateAttachInEiib
00000000002103c0	add	x0, sp, #0x8
00000000002103c4	bl	__ZN5ccSetD1Ev
00000000002103c8	ldp	x29, x30, [sp, #0xa0]
00000000002103cc	ldp	x20, x19, [sp, #0x90]
00000000002103d0	ldp	x22, x21, [sp, #0x80]
00000000002103d4	ldp	x24, x23, [sp, #0x70]
00000000002103d8	ldp	x26, x25, [sp, #0x60]
00000000002103dc	add	sp, sp, #0xb0
00000000002103e0	ret
00000000002103e4	ldp	x9, x8, [x21, #0x128]
00000000002103e8	sub	x10, x8, x9
00000000002103ec	lsr	x10, x10, #3
00000000002103f0	cmp	w10, #0x1
00000000002103f4	b.lt	0x2104d0
00000000002103f8	mov	x22, #0x0
00000000002103fc	add	x23, x21, #0x260
0000000000210400	add	x24, x21, #0x48
0000000000210404	add	x25, x21, #0x310
0000000000210408	mov	x0, x23
000000000021040c	mov	x1, x22
0000000000210410	bl	__ZNK5ccSet5IsMemEi
0000000000210414	cbz	w0, 0x2104ac
0000000000210418	mov	x0, x21
000000000021041c	mov	x1, x22
0000000000210420	mov	w2, #0x6
0000000000210424	bl	__ZNK8nomToken22NumAttachedBondsOfTypeEii
0000000000210428	cmp	w0, #0x1
000000000021042c	b.lt	0x2104ac
0000000000210430	ldr	x8, [x24]
0000000000210434	ldr	x8, [x8, #0x130]
0000000000210438	mov	x0, x24
000000000021043c	blr	x8
0000000000210440	cmp	x22, w0, sxtw
0000000000210444	b.ge	0x2104ac
0000000000210448	ldr	x8, [x21, #0x128]
000000000021044c	ldr	x8, [x8, x22, lsl #3]
0000000000210450	ldr	w8, [x8, #0x14]
0000000000210454	cmp	w8, #0x6
0000000000210458	b.ne	0x2104ac
000000000021045c	mov	x0, x21
0000000000210460	mov	x1, x22
0000000000210464	bl	__ZNK8nomToken5NatchEi
0000000000210468	cmp	w0, #0x3
000000000021046c	b.gt	0x2104ac
0000000000210470	mov	x0, x25
0000000000210474	mov	x1, x22
0000000000210478	bl	__ZNK5ccSet5IsMemEi
000000000021047c	cbz	w0, 0x2104ac
0000000000210480	ldr	w8, [sp, #0x58]
0000000000210484	cmn	w8, #0x1
0000000000210488	b.ne	0x21049c
000000000021048c	mov	x0, x25
0000000000210490	mov	x1, x22
0000000000210494	mov	w2, #0x0
0000000000210498	bl	__ZN5ccSet6SetMemEib
000000000021049c	add	x0, sp, #0x8
00000000002104a0	mov	x1, x22
00000000002104a4	mov	w2, #0x1
00000000002104a8	bl	__ZN5ccSet6SetMemEib
00000000002104ac	add	x22, x22, #0x1
00000000002104b0	ldp	x9, x8, [x21, #0x128]
00000000002104b4	sub	x10, x8, x9
00000000002104b8	lsr	x10, x10, #3
00000000002104bc	cmp	x22, w10, sxtw
00000000002104c0	b.lt	0x210408
00000000002104c4	ldr	w10, [sp, #0x58]
00000000002104c8	cmn	w10, #0x1
00000000002104cc	b.ne	0x210380
00000000002104d0	sub	x10, x8, x9
00000000002104d4	lsr	x10, x10, #3
00000000002104d8	cmp	w10, #0x1
00000000002104dc	b.lt	0x21065c
00000000002104e0	mov	x22, #0x0
00000000002104e4	add	x23, x21, #0x48
00000000002104e8	add	x24, x21, #0x260
00000000002104ec	adrp	x25, 1871 ; 0x95f000
00000000002104f0	add	x25, x25, #0xea0
00000000002104f4	ldr	x8, [x23]
00000000002104f8	ldr	x8, [x8, #0x130]
00000000002104fc	mov	x0, x23
0000000000210500	blr	x8
0000000000210504	cmp	x22, w0, sxtw
0000000000210508	b.ge	0x21051c
000000000021050c	ldr	x8, [x21, #0x128]
0000000000210510	ldr	x8, [x8, x22, lsl #3]
0000000000210514	ldr	w26, [x8, #0x14]
0000000000210518	b	0x210520
000000000021051c	mov	w26, #0x0
0000000000210520	ldr	x8, [x23]
0000000000210524	ldr	x8, [x8, #0x130]
0000000000210528	mov	x0, x23
000000000021052c	blr	x8
0000000000210530	cmp	x22, w0, sxtw
0000000000210534	b.ge	0x210548
0000000000210538	ldr	x8, [x21, #0x128]
000000000021053c	ldr	x8, [x8, x22, lsl #3]
0000000000210540	ldr	w8, [x8, #0x30]
0000000000210544	b	0x21054c
0000000000210548	mov	w8, #0x0
000000000021054c	sub	w8, w26, w8
0000000000210550	sub	w9, w8, #0x57
0000000000210554	cmn	w9, #0x56
0000000000210558	b.hs	0x210564
000000000021055c	mov	w26, #0x0
0000000000210560	b	0x210568
0000000000210564	ldr	w26, [x25, w8, uxtw #2]
0000000000210568	mov	x0, x24
000000000021056c	mov	x1, x22
0000000000210570	bl	__ZNK5ccSet5IsMemEi
0000000000210574	cbz	w0, 0x210638
0000000000210578	mov	x0, x21
000000000021057c	mov	x1, x22
0000000000210580	mov	w2, #0x6
0000000000210584	bl	__ZNK8nomToken22NumAttachedBondsOfTypeEii
0000000000210588	cmp	w0, #0x1
000000000021058c	b.lt	0x210638
0000000000210590	ldr	x8, [x23]
0000000000210594	ldr	x8, [x8, #0x130]
; ... (truncated 309 instructions)
```

### `nomToken::CheckNLocantStatus(nomToken const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN8nomToken18CheckNLocantStatusERKS_RKNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：500 行

```asm
0000000000203144	sub	sp, sp, #0xa0
0000000000203148	stp	x26, x25, [sp, #0x50]
000000000020314c	stp	x24, x23, [sp, #0x60]
0000000000203150	stp	x22, x21, [sp, #0x70]
0000000000203154	stp	x20, x19, [sp, #0x80]
0000000000203158	stp	x29, x30, [sp, #0x90]
000000000020315c	add	x29, sp, #0x90
0000000000203160	ldp	x9, x8, [x0, #0x128]
0000000000203164	sub	x8, x8, x9
0000000000203168	lsr	x8, x8, #3
000000000020316c	cmp	w8, #0x2
0000000000203170	b.lt	0x20386c
0000000000203174	mov	x22, x1
0000000000203178	mov	x19, x0
000000000020317c	ldrsb	w8, [x2, #0x17]
0000000000203180	tbnz	w8, #0x1f, 0x20318c
0000000000203184	cbnz	w8, 0x203198
0000000000203188	b	0x2031a4
000000000020318c	ldr	x8, [x2, #0x8]
0000000000203190	cbz	x8, 0x2031a4
0000000000203194	ldr	x2, [x2]
0000000000203198	ldrb	w8, [x2]
000000000020319c	cmp	w8, #0x6e
00000000002031a0	b.eq	0x20386c
00000000002031a4	ldr	w8, [x19, #0x30]
00000000002031a8	cmp	w8, #0x28
00000000002031ac	mov	w9, #0x1
00000000002031b0	lsl	x8, x9, x8
00000000002031b4	mov	x9, #0x1a000000000
00000000002031b8	and	x8, x8, x9
00000000002031bc	ccmp	x8, #0x0, #0x4, ls
00000000002031c0	b.eq	0x203228
00000000002031c4	add	x20, x19, #0x168
00000000002031c8	adrp	x1, 1811 ; 0x916000
00000000002031cc	add	x1, x1, #0x255 ; literal pool for: "n"
00000000002031d0	add	x0, sp, #0x38
00000000002031d4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002031d8	add	x1, sp, #0x38
00000000002031dc	mov	x0, x20
00000000002031e0	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEiEENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE4findIS7_EENS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEERKT_
00000000002031e4	add	x8, x19, #0x170
00000000002031e8	cmp	x8, x0
00000000002031ec	b.eq	0x203204
00000000002031f0	ldr	w1, [x0, #0x38]
00000000002031f4	mov	x0, x19
00000000002031f8	bl	__ZNK8nomToken8IsInRingEi
00000000002031fc	eor	w20, w0, #0x1
0000000000203200	b	0x203208
0000000000203204	mov	w20, #0x1
0000000000203208	ldrsb	w8, [sp, #0x4f]
000000000020320c	tbnz	w8, #0x1f, 0x203218
0000000000203210	tbz	w20, #0x0, 0x203234
0000000000203214	b	0x20386c
0000000000203218	ldr	x0, [sp, #0x38]
000000000020321c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000203220	tbz	w20, #0x0, 0x203234
0000000000203224	b	0x20386c
0000000000203228	ldr	w8, [x19, #0x34]
000000000020322c	cmp	w8, #0x47
0000000000203230	b.eq	0x2031c4
0000000000203234	add	x20, x22, #0x168
0000000000203238	adrp	x1, 1811 ; 0x916000
000000000020323c	add	x1, x1, #0x255 ; literal pool for: "n"
0000000000203240	add	x0, sp, #0x38
0000000000203244	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000203248	add	x1, sp, #0x38
000000000020324c	mov	x0, x20
0000000000203250	bl	__ZNKSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEiEENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE4findIS7_EENS_21__tree_const_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEERKT_
0000000000203254	mov	x20, x0
0000000000203258	ldrsb	w8, [sp, #0x4f]
000000000020325c	tbz	w8, #0x1f, 0x203268
0000000000203260	ldr	x0, [sp, #0x38]
0000000000203264	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000203268	add	x8, x22, #0x170
000000000020326c	cmp	x8, x20
0000000000203270	b.eq	0x20386c
0000000000203274	ldr	w23, [x20, #0x38]
0000000000203278	cmn	w23, #0x1
000000000020327c	b.eq	0x20386c
0000000000203280	tbnz	w23, #0x1f, 0x2032ac
0000000000203284	mov	x0, x22
0000000000203288	ldr	x8, [x0, #0x48]!
000000000020328c	ldr	x8, [x8, #0x130]
0000000000203290	blr	x8
0000000000203294	cmp	w0, w23
0000000000203298	b.le	0x2032ac
000000000020329c	ldr	x8, [x22, #0x128]
00000000002032a0	ldr	x8, [x8, x23, lsl #3]
00000000002032a4	ldr	w8, [x8, #0x30]
00000000002032a8	cbnz	w8, 0x20386c
00000000002032ac	mov	x0, x22
00000000002032b0	mov	x1, x23
00000000002032b4	mov	w2, #0x0
00000000002032b8	mov	w3, #0x0
00000000002032bc	bl	__ZNK8nomToken12FreeValencesEibb
00000000002032c0	cmp	w0, #0x0
00000000002032c4	b.gt	0x2032f8
00000000002032c8	ldp	x8, x9, [x22, #0x180]
00000000002032cc	cmp	x8, x9
00000000002032d0	b.eq	0x2032f0
00000000002032d4	ldr	w10, [x8]
00000000002032d8	cmp	w10, w23
00000000002032dc	b.eq	0x2032f0
00000000002032e0	add	x8, x8, #0x8
00000000002032e4	cmp	x8, x9
00000000002032e8	b.ne	0x2032d4
00000000002032ec	b	0x20386c
00000000002032f0	cmp	x8, x9
00000000002032f4	b.eq	0x20386c
00000000002032f8	ldr	w8, [x22, #0x30]
00000000002032fc	cmp	w8, #0x28
0000000000203300	mov	w9, #0x1
0000000000203304	lsl	x8, x9, x8
0000000000203308	mov	x9, #0x8
000000000020330c	movk	x9, #0x100, lsl #16
0000000000203310	movk	x9, #0x1a0, lsl #32
0000000000203314	and	x8, x8, x9
0000000000203318	ccmp	x8, #0x0, #0x4, ls
000000000020331c	b.eq	0x203368
0000000000203320	ldp	x9, x8, [x22, #0x128]
0000000000203324	sub	x8, x8, x9
0000000000203328	and	x8, x8, #0x7fffffff8
000000000020332c	cmp	x8, #0x8
0000000000203330	b.eq	0x203374
0000000000203334	ldp	x8, x9, [x22, #0x198]
0000000000203338	cmp	x8, x9
000000000020333c	b.eq	0x20335c
0000000000203340	ldr	w10, [x8]
0000000000203344	cmp	w10, w23
0000000000203348	b.eq	0x20335c
000000000020334c	add	x8, x8, #0x8
0000000000203350	cmp	x8, x9
0000000000203354	b.ne	0x203340
0000000000203358	b	0x203374
000000000020335c	cmp	x8, x9
0000000000203360	b.ne	0x20386c
0000000000203364	b	0x203374
0000000000203368	ldr	w8, [x22, #0x34]
000000000020336c	cmp	w8, #0x47
0000000000203370	b.eq	0x203320
0000000000203374	add	x20, x19, #0x168
0000000000203378	adrp	x1, 1811 ; 0x916000
000000000020337c	add	x1, x1, #0x255 ; literal pool for: "n"
0000000000203380	add	x0, sp, #0x38
0000000000203384	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000203388	add	x1, sp, #0x38
000000000020338c	mov	x0, x20
0000000000203390	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEiEENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE4findIS7_EENS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEERKT_
0000000000203394	mov	x21, x0
0000000000203398	add	x25, x19, #0x170
000000000020339c	cmp	x25, x0
00000000002033a0	b.eq	0x2033d8
00000000002033a4	ldr	w10, [x21, #0x38]
00000000002033a8	cmn	w10, #0x1
00000000002033ac	b.eq	0x2033e0
00000000002033b0	ldp	x9, x8, [x19, #0x180]
00000000002033b4	cmp	x9, x8
00000000002033b8	b.eq	0x2033ec
00000000002033bc	ldr	w11, [x9]
00000000002033c0	cmp	w11, w10
00000000002033c4	b.eq	0x2033f0
00000000002033c8	add	x9, x9, #0x8
00000000002033cc	cmp	x9, x8
00000000002033d0	b.ne	0x2033bc
00000000002033d4	b	0x2033e4
00000000002033d8	mov	w24, #0x0
00000000002033dc	b	0x2033f8
00000000002033e0	ldr	x8, [x19, #0x188]
00000000002033e4	mov	x9, x8
00000000002033e8	b	0x2033f0
00000000002033ec	mov	x8, x9
00000000002033f0	cmp	x9, x8
00000000002033f4	cset	w24, eq
00000000002033f8	ldrsb	w8, [sp, #0x4f]
00000000002033fc	tbz	w8, #0x1f, 0x203408
0000000000203400	ldr	x0, [sp, #0x38]
0000000000203404	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000203408	cbz	w24, 0x20386c
000000000020340c	ldp	x8, x9, [x22, #0x180]
0000000000203410	cmp	x8, x9
0000000000203414	b.eq	0x203434
0000000000203418	ldr	w10, [x8]
000000000020341c	cmp	w10, w23
0000000000203420	b.eq	0x20342c
0000000000203424	add	x8, x8, #0x8
0000000000203428	b	0x203410
000000000020342c	cmp	x8, x9
0000000000203430	b.ne	0x20370c
0000000000203434	mov	x0, x19
0000000000203438	ldr	x8, [x0, #0x48]!
000000000020343c	ldr	x8, [x8, #0x130]
0000000000203440	blr	x8
0000000000203444	cmp	w0, #0x0
0000000000203448	b.le	0x203480
000000000020344c	ldr	x8, [x19, #0x128]
0000000000203450	ldr	x8, [x8]
0000000000203454	ldr	w8, [x8, #0x14]
0000000000203458	cmp	w8, #0x7
000000000020345c	b.ne	0x203480
0000000000203460	mov	w8, #-0x1
0000000000203464	str	w8, [sp, #0x38]
0000000000203468	add	x2, sp, #0x38
000000000020346c	mov	x0, x19
0000000000203470	mov	w1, #0x6
0000000000203474	bl	__ZN8nomToken10FindHeteroEiRKi
0000000000203478	cmn	w0, #0x1
000000000020347c	b.eq	0x20370c
0000000000203480	ldr	w1, [x21, #0x38]
0000000000203484	mov	x0, x19
0000000000203488	mov	w2, #0x0
000000000020348c	mov	w3, #0x0
0000000000203490	bl	__ZNK8nomToken12FreeValencesEibb
0000000000203494	cmp	w0, #0x1
0000000000203498	b.gt	0x20386c
000000000020349c	ldr	w8, [x21, #0x38]
00000000002034a0	cmn	w8, #0x1
00000000002034a4	b.eq	0x2034d0
00000000002034a8	ldp	x9, x10, [x19, #0x180]
00000000002034ac	cmp	x9, x10
00000000002034b0	b.eq	0x2034d0
00000000002034b4	ldr	w11, [x9]
00000000002034b8	cmp	w11, w8
00000000002034bc	b.eq	0x2034c8
00000000002034c0	add	x9, x9, #0x8
00000000002034c4	b	0x2034ac
00000000002034c8	cmp	x9, x10
00000000002034cc	b.ne	0x20386c
00000000002034d0	adrp	x1, 1818 ; 0x91d000
00000000002034d4	add	x1, x1, #0x3da ; literal pool for: "n'"
00000000002034d8	add	x0, sp, #0x38
00000000002034dc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002034e0	add	x1, sp, #0x38
00000000002034e4	mov	x0, x20
00000000002034e8	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEiEENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE4findIS7_EENS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEERKT_
00000000002034ec	mov	x22, x0
00000000002034f0	cmp	x25, x0
00000000002034f4	b.eq	0x203558
00000000002034f8	ldr	w1, [x22, #0x38]
00000000002034fc	mov	x0, x19
0000000000203500	mov	w2, #0x0
0000000000203504	mov	w3, #0x0
0000000000203508	bl	__ZNK8nomToken12FreeValencesEibb
000000000020350c	cmp	w0, #0x1
0000000000203510	b.gt	0x203548
0000000000203514	ldr	w8, [x22, #0x38]
0000000000203518	cmn	w8, #0x1
000000000020351c	b.eq	0x203558
0000000000203520	ldp	x9, x10, [x19, #0x180]
0000000000203524	cmp	x9, x10
0000000000203528	b.eq	0x203558
; ... (truncated 250 instructions)
```

### `nomToken::CleanMol(bool, bool)`

- **符号原名**：`__ZN8nomToken8CleanMolEbb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：497 行

```asm
000000000020f138	sub	sp, sp, #0x130
000000000020f13c	stp	x28, x27, [sp, #0xd0]
000000000020f140	stp	x26, x25, [sp, #0xe0]
000000000020f144	stp	x24, x23, [sp, #0xf0]
000000000020f148	stp	x22, x21, [sp, #0x100]
000000000020f14c	stp	x20, x19, [sp, #0x110]
000000000020f150	stp	x29, x30, [sp, #0x120]
000000000020f154	add	x29, sp, #0x120
000000000020f158	adrp	x8, 1941 ; 0x9a4000
000000000020f15c	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
000000000020f160	ldr	x8, [x8]
000000000020f164	stur	x8, [x29, #-0x60]
000000000020f168	ldp	x9, x8, [x0, #0x128]
000000000020f16c	sub	x8, x8, x9
000000000020f170	lsr	x8, x8, #3
000000000020f174	cmp	w8, #0x2
000000000020f178	b.lt	0x20f734
000000000020f17c	mov	x22, x2
000000000020f180	mov	x21, x1
000000000020f184	mov	x19, x0
000000000020f188	adrp	x1, 1798 ; 0x915000
000000000020f18c	add	x1, x1, #0x4ee ; literal pool for: "a-t"
000000000020f190	add	x0, sp, #0x48
000000000020f194	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000020f198	add	x1, sp, #0x48
000000000020f19c	mov	x0, x19
000000000020f1a0	mov	w2, #0x0
000000000020f1a4	mov	w3, #0x0
000000000020f1a8	mov	x4, #0x0
000000000020f1ac	bl	__ZNK8nomToken15LocantToAtomNumERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEbbPb
000000000020f1b0	mov	x23, x0
000000000020f1b4	adrp	x1, 1805 ; 0x91c000
000000000020f1b8	add	x1, x1, #0xfe4 ; literal pool for: "a-b"
000000000020f1bc	add	x0, sp, #0x30
000000000020f1c0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000020f1c4	add	x1, sp, #0x30
000000000020f1c8	mov	x0, x19
000000000020f1cc	mov	w2, #0x0
000000000020f1d0	mov	w3, #0x0
000000000020f1d4	mov	x4, #0x0
000000000020f1d8	bl	__ZNK8nomToken15LocantToAtomNumERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEbbPb
000000000020f1dc	mov	x24, x0
000000000020f1e0	adrp	x1, 1805 ; 0x91c000
000000000020f1e4	add	x1, x1, #0xfe8 ; literal pool for: "a-l"
000000000020f1e8	add	x0, sp, #0x18
000000000020f1ec	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000020f1f0	add	x1, sp, #0x18
000000000020f1f4	mov	x0, x19
000000000020f1f8	mov	w2, #0x0
000000000020f1fc	mov	w3, #0x0
000000000020f200	mov	x4, #0x0
000000000020f204	bl	__ZNK8nomToken15LocantToAtomNumERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEbbPb
000000000020f208	mov	x25, x0
000000000020f20c	adrp	x1, 1805 ; 0x91c000
000000000020f210	add	x1, x1, #0xfec ; literal pool for: "a-r"
000000000020f214	mov	x0, sp
000000000020f218	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000020f21c	mov	x1, sp
000000000020f220	mov	x0, x19
000000000020f224	mov	w2, #0x0
000000000020f228	mov	w3, #0x0
000000000020f22c	mov	x4, #0x0
000000000020f230	bl	__ZNK8nomToken15LocantToAtomNumERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEbbPb
000000000020f234	mov	x4, x0
000000000020f238	add	x20, x19, #0x48
000000000020f23c	mov	x0, x20
000000000020f240	mov	x1, x23
000000000020f244	mov	x2, x24
000000000020f248	mov	x3, x25
000000000020f24c	mov	x5, x22
000000000020f250	bl	__Z9InvokeSdgR10ccMoleculeiiiib
000000000020f254	ldrsb	w8, [sp, #0x17]
000000000020f258	tbz	w8, #0x1f, 0x20f264
000000000020f25c	ldr	x0, [sp]
000000000020f260	bl	0x889280 ; symbol stub for: __ZdlPv
000000000020f264	ldrsb	w8, [sp, #0x2f]
000000000020f268	tbz	w8, #0x1f, 0x20f274
000000000020f26c	ldr	x0, [sp, #0x18]
000000000020f270	bl	0x889280 ; symbol stub for: __ZdlPv
000000000020f274	ldrsb	w8, [sp, #0x47]
000000000020f278	tbz	w8, #0x1f, 0x20f284
000000000020f27c	ldr	x0, [sp, #0x30]
000000000020f280	bl	0x889280 ; symbol stub for: __ZdlPv
000000000020f284	ldrsb	w8, [sp, #0x5f]
000000000020f288	tbnz	w8, #0x1f, 0x20f294
000000000020f28c	cbnz	w21, 0x20f2a0
000000000020f290	b	0x20f734
000000000020f294	ldr	x0, [sp, #0x48]
000000000020f298	bl	0x889280 ; symbol stub for: __ZdlPv
000000000020f29c	cbz	w21, 0x20f734
000000000020f2a0	ldr	w8, [x19, #0x34]
000000000020f2a4	cmp	w8, #0x66
000000000020f2a8	b.ne	0x20f734
000000000020f2ac	adrp	x1, 1798 ; 0x915000
000000000020f2b0	add	x1, x1, #0x512 ; literal pool for: "10"
000000000020f2b4	add	x21, sp, #0x48
000000000020f2b8	add	x0, sp, #0x48
000000000020f2bc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000020f2c0	add	x21, x21, #0x18
000000000020f2c4	adrp	x1, 1798 ; 0x915000
000000000020f2c8	add	x1, x1, #0x510 ; literal pool for: "9"
000000000020f2cc	mov	x0, x21
000000000020f2d0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000020f2d4	add	x22, sp, #0x48
000000000020f2d8	add	x21, x22, #0x30
000000000020f2dc	adrp	x1, 1798 ; 0x915000
000000000020f2e0	add	x1, x1, #0x50e ; literal pool for: "8"
000000000020f2e4	mov	x0, x21
000000000020f2e8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000020f2ec	add	x21, x22, #0x48
000000000020f2f0	adrp	x1, 1798 ; 0x915000
000000000020f2f4	add	x1, x1, #0x518 ; literal pool for: "14"
000000000020f2f8	mov	x0, x21
000000000020f2fc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000020f300	add	x24, sp, #0x48
000000000020f304	add	x21, x24, #0x60
000000000020f308	adrp	x1, 1798 ; 0x915000
000000000020f30c	add	x1, x1, #0x515 ; literal pool for: "13"
000000000020f310	mov	x0, x21
000000000020f314	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000020f318	mov	x25, #0x0
000000000020f31c	mov	w26, #0x18
000000000020f320	mov	w27, #0x1
000000000020f324	madd	x22, x25, x26, x24
000000000020f328	mov	x0, x19
000000000020f32c	mov	x1, x22
000000000020f330	mov	w2, #0x0
000000000020f334	mov	w3, #0x0
000000000020f338	mov	x4, #0x0
000000000020f33c	bl	__ZNK8nomToken15LocantToAtomNumERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEbbPb
000000000020f340	mov	x21, x0
000000000020f344	cmn	w0, #0x1
000000000020f348	b.eq	0x20f6c4
000000000020f34c	mov	x0, x19
000000000020f350	mov	x1, x21
000000000020f354	bl	__ZNK8nomToken14NumRingsOfAtomEi
000000000020f358	cmp	w0, #0x2
000000000020f35c	b.ne	0x20f6c4
000000000020f360	ldrsb	w8, [x22, #0x17]
000000000020f364	tbnz	w8, #0x1f, 0x20f380
000000000020f368	and	w8, w8, #0xff
000000000020f36c	cmp	w8, #0x1
000000000020f370	b.eq	0x20f3b4
000000000020f374	cmp	w8, #0x2
000000000020f378	b.eq	0x20f398
000000000020f37c	b	0x20f3a8
000000000020f380	ldr	x8, [x22, #0x8]
000000000020f384	cmp	x8, #0x1
000000000020f388	b.eq	0x20f404
000000000020f38c	cmp	x8, #0x2
000000000020f390	b.ne	0x20f3a8
000000000020f394	ldr	x22, [x22]
000000000020f398	ldrh	w8, [x22]
000000000020f39c	mov	w9, #0x3431
000000000020f3a0	cmp	w8, w9
000000000020f3a4	b	0x20f3bc
000000000020f3a8	mov	w22, #0x0
000000000020f3ac	tbz	w21, #0x1f, 0x20f3c4
000000000020f3b0	b	0x20f41c
000000000020f3b4	ldrb	w8, [x22]
000000000020f3b8	cmp	w8, #0x39
000000000020f3bc	cset	w22, eq
000000000020f3c0	tbnz	w21, #0x1f, 0x20f41c
000000000020f3c4	ldr	x8, [x20]
000000000020f3c8	ldr	x8, [x8, #0x130]
000000000020f3cc	mov	x0, x20
000000000020f3d0	blr	x8
000000000020f3d4	cmp	w0, w21
000000000020f3d8	b.le	0x20f41c
000000000020f3dc	ldr	x8, [x19, #0x128]
000000000020f3e0	ldr	x8, [x8, w21, uxtw #3]
000000000020f3e4	ldr	w8, [x8, #0x48]
000000000020f3e8	cmp	w22, #0x0
000000000020f3ec	cinc	w9, w27, ne
000000000020f3f0	and	w8, w8, #0x3800
000000000020f3f4	mov	w10, #0x1800
000000000020f3f8	cmp	w8, w10
000000000020f3fc	csel	w28, wzr, w9, eq
000000000020f400	b	0x20f424
000000000020f404	ldr	x9, [x22]
000000000020f408	ldrb	w9, [x9]
000000000020f40c	cmp	w9, #0x39
000000000020f410	b.ne	0x20f38c
000000000020f414	mov	w22, #0x1
000000000020f418	tbz	w21, #0x1f, 0x20f3c4
000000000020f41c	cmp	w22, #0x0
000000000020f420	cinc	w28, w27, ne
000000000020f424	mov	x0, x19
000000000020f428	mov	x1, x21
000000000020f42c	bl	__ZNK8nomToken5NatchEi
000000000020f430	cmp	w0, #0x2
000000000020f434	b.le	0x20f5dc
000000000020f438	tbnz	w21, #0x1f, 0x20f46c
000000000020f43c	ldr	x8, [x20]
000000000020f440	ldr	x8, [x8, #0x130]
000000000020f444	mov	x0, x20
000000000020f448	blr	x8
000000000020f44c	cmp	w0, w21
000000000020f450	b.le	0x20f46c
000000000020f454	mov	x0, x20
000000000020f458	bl	__ZNK10ccMolecule14GetValenceInfoEv
000000000020f45c	ldr	x8, [x0, #0x30]
000000000020f460	ldr	w8, [x8, w21, uxtw #2]
000000000020f464	cmp	w8, #0x3
000000000020f468	b.gt	0x20f490
000000000020f46c	mov	x0, x19
000000000020f470	mov	x1, x21
000000000020f474	mov	w2, #0x1
000000000020f478	mov	w3, #0x1
000000000020f47c	mov	w4, #0x1
000000000020f480	mov	w5, #-0x1
000000000020f484	bl	__ZNK8nomToken19HasAttachedAtomtypeEiiiii
000000000020f488	cmn	w0, #0x1
000000000020f48c	b.eq	0x20f560
000000000020f490	mov	x0, x19
000000000020f494	mov	x1, x21
000000000020f498	bl	__ZNK8nomToken5NatchEi
000000000020f49c	cmp	w0, #0x4
000000000020f4a0	b.ne	0x20f5dc
000000000020f4a4	tbnz	w21, #0x1f, 0x20f5dc
000000000020f4a8	ldr	x8, [x20]
000000000020f4ac	ldr	x8, [x8, #0x130]
000000000020f4b0	mov	x0, x20
000000000020f4b4	blr	x8
000000000020f4b8	cmp	w0, w21
000000000020f4bc	b.le	0x20f5dc
000000000020f4c0	mov	x0, x20
000000000020f4c4	bl	__ZNK10ccMolecule14GetValenceInfoEv
000000000020f4c8	ldr	x8, [x0, #0x30]
000000000020f4cc	ldr	w8, [x8, w21, uxtw #2]
000000000020f4d0	cmp	w8, #0x4
000000000020f4d4	b.ne	0x20f5dc
000000000020f4d8	mov	x0, x20
000000000020f4dc	mov	w1, #0x0
000000000020f4e0	bl	__ZNK10ccMolecule11GetRingInfoEN10ccRingInfo14PerceptionTypeE
000000000020f4e4	mov	x22, x0
000000000020f4e8	mov	x0, x20
000000000020f4ec	bl	__ZNK10ccMolecule12GetAlphaSetsEv
000000000020f4f0	add	x0, x0, #0x70
000000000020f4f4	mov	x1, x21
000000000020f4f8	bl	__ZNK10ccSetArrayixEi
000000000020f4fc	mov	x1, x0
000000000020f500	add	x0, x22, #0x4c0
000000000020f504	bl	__ZNK5ccSet16IntersectionSizeERKS_
000000000020f508	cmp	w0, #0x3
000000000020f50c	b.ne	0x20f5dc
000000000020f510	mov	w22, #0x0
000000000020f514	mov	x0, x19
000000000020f518	mov	x1, x21
000000000020f51c	bl	__ZNK8nomToken5NatchEi
; ... (truncated 247 instructions)
```

### `nomToken::RingAssemble(nomToken&, int, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, int)`

- **符号原名**：`__ZN8nomToken12RingAssembleERS_iRKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEES9_i`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：461 行

```asm
0000000000204e90	sub	sp, sp, #0x120
0000000000204e94	stp	x28, x27, [sp, #0xc0]
0000000000204e98	stp	x26, x25, [sp, #0xd0]
0000000000204e9c	stp	x24, x23, [sp, #0xe0]
0000000000204ea0	stp	x22, x21, [sp, #0xf0]
0000000000204ea4	stp	x20, x19, [sp, #0x100]
0000000000204ea8	stp	x29, x30, [sp, #0x110]
0000000000204eac	add	x29, sp, #0x110
0000000000204eb0	mov	x24, x5
0000000000204eb4	mov	x23, x4
0000000000204eb8	mov	x22, x3
0000000000204ebc	mov	x19, x2
0000000000204ec0	mov	x21, x1
0000000000204ec4	mov	x20, x0
0000000000204ec8	stur	w2, [x29, #-0x54]
0000000000204ecc	ldrb	w8, [x4, #0x17]
0000000000204ed0	sxtb	w9, w8
0000000000204ed4	ldr	x10, [x4, #0x8]
0000000000204ed8	cmp	w9, #0x0
0000000000204edc	csel	x8, x10, x8, lt
0000000000204ee0	cbz	x8, 0x204f30
0000000000204ee4	mov	x0, x21
0000000000204ee8	mov	x1, x23
0000000000204eec	mov	w2, #0x0
0000000000204ef0	mov	w3, #0x0
0000000000204ef4	mov	x4, #0x0
0000000000204ef8	bl	__ZNK8nomToken15LocantToAtomNumERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEbbPb
0000000000204efc	mov	x25, x0
0000000000204f00	stur	w0, [x29, #-0x58]
0000000000204f04	cmn	w0, #0x1
0000000000204f08	b.ne	0x204ffc
0000000000204f0c	mov	x0, x21
0000000000204f10	mov	x1, x23
0000000000204f14	mov	w2, #0x1
0000000000204f18	mov	w3, #0x1
0000000000204f1c	mov	x4, #0x0
0000000000204f20	bl	__ZNK8nomToken15LocantToAtomNumERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEbbPb
0000000000204f24	mov	x25, x0
0000000000204f28	stur	w0, [x29, #-0x58]
0000000000204f2c	b	0x204ffc
0000000000204f30	cmn	w24, #0x1
0000000000204f34	b.eq	0x204f60
0000000000204f38	mov	x0, x21
0000000000204f3c	mov	x1, x24
0000000000204f40	mov	w2, #0x0
0000000000204f44	mov	w3, #0x0
0000000000204f48	bl	__ZNK8nomToken12FreeValencesEibb
0000000000204f4c	cmp	w0, #0x1
0000000000204f50	b.lt	0x204f60
0000000000204f54	stur	w24, [x29, #-0x58]
0000000000204f58	mov	x25, x24
0000000000204f5c	b	0x204ffc
0000000000204f60	add	x1, x21, #0x260
0000000000204f64	add	x0, sp, #0x58
0000000000204f68	bl	__ZN5ccSetC1ERKS_
0000000000204f6c	add	x0, sp, #0x58
0000000000204f70	mov	w1, #-0x1
0000000000204f74	bl	__ZNK5ccSet7NextMemEi
0000000000204f78	mov	x25, x0
0000000000204f7c	cmn	w25, #0x1
0000000000204f80	b.eq	0x204fc0
0000000000204f84	sub	x1, x29, #0x54
0000000000204f88	mov	x0, x21
0000000000204f8c	mov	x2, x25
0000000000204f90	mov	w3, #0x0
0000000000204f94	bl	__ZN8nomToken13CanAcceptBondERKiib
0000000000204f98	tbnz	w0, #0x0, 0x204fac
0000000000204f9c	add	x0, sp, #0x58
0000000000204fa0	mov	x1, x25
0000000000204fa4	mov	w2, #0x0
0000000000204fa8	bl	__ZN5ccSet6SetMemEib
0000000000204fac	add	x0, sp, #0x58
0000000000204fb0	mov	x1, x25
0000000000204fb4	bl	__ZNK5ccSet7NextMemEi
0000000000204fb8	mov	x25, x0
0000000000204fbc	b	0x204f7c
0000000000204fc0	add	x1, sp, #0x58
0000000000204fc4	mov	x0, x21
0000000000204fc8	mov	w2, #0x0
0000000000204fcc	mov	w3, #0x1
0000000000204fd0	bl	__ZN8nomToken18AtomsAreEquivalentERK5ccSetii
0000000000204fd4	tbnz	w0, #0x0, 0x204fe0
0000000000204fd8	mov	w8, #0x1
0000000000204fdc	strb	w8, [x20, #0x1d2]
0000000000204fe0	add	x0, sp, #0x58
0000000000204fe4	mov	w1, #-0x1
0000000000204fe8	bl	__ZNK5ccSet7NextMemEi
0000000000204fec	mov	x25, x0
0000000000204ff0	stur	w0, [x29, #-0x58]
0000000000204ff4	add	x0, sp, #0x58
0000000000204ff8	bl	__ZN5ccSetD1Ev
0000000000204ffc	ldrb	w8, [x22, #0x17]
0000000000205000	sxtb	w9, w8
0000000000205004	ldr	x10, [x22, #0x8]
0000000000205008	cmp	w9, #0x0
000000000020500c	csel	x8, x10, x8, lt
0000000000205010	cbz	x8, 0x205060
0000000000205014	mov	x0, x20
0000000000205018	mov	x1, x22
000000000020501c	mov	w2, #0x0
0000000000205020	mov	w3, #0x0
0000000000205024	mov	x4, #0x0
0000000000205028	bl	__ZNK8nomToken15LocantToAtomNumERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEbbPb
000000000020502c	mov	x24, x0
0000000000205030	stur	w0, [x29, #-0x5c]
0000000000205034	cmn	w0, #0x1
0000000000205038	b.ne	0x2050e4
000000000020503c	mov	x0, x20
0000000000205040	mov	x1, x22
0000000000205044	mov	w2, #0x1
0000000000205048	mov	w3, #0x1
000000000020504c	mov	x4, #0x0
0000000000205050	bl	__ZNK8nomToken15LocantToAtomNumERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEbbPb
0000000000205054	mov	x24, x0
0000000000205058	stur	w0, [x29, #-0x5c]
000000000020505c	b	0x2050e4
0000000000205060	cmn	w24, #0x1
0000000000205064	b.eq	0x20508c
0000000000205068	mov	x0, x20
000000000020506c	mov	x1, x24
0000000000205070	mov	w2, #0x0
0000000000205074	mov	w3, #0x0
0000000000205078	bl	__ZNK8nomToken12FreeValencesEibb
000000000020507c	cmp	w0, #0x1
0000000000205080	b.lt	0x20508c
0000000000205084	stur	w24, [x29, #-0x5c]
0000000000205088	b	0x2050e4
000000000020508c	ldr	w3, [x21, #0x1c8]
0000000000205090	add	x8, sp, #0x58
0000000000205094	sub	x1, x29, #0x54
0000000000205098	mov	x0, x20
000000000020509c	mov	w2, #0x0
00000000002050a0	mov	x4, x21
00000000002050a4	bl	__ZN8nomToken27FindAllAttachmentCandidatesERKiiiPS_
00000000002050a8	add	x1, sp, #0x58
00000000002050ac	mov	x0, x20
00000000002050b0	mov	w2, #0x0
00000000002050b4	mov	w3, #0x1
00000000002050b8	bl	__ZN8nomToken18AtomsAreEquivalentERK5ccSetii
00000000002050bc	tbnz	w0, #0x0, 0x2050c8
00000000002050c0	mov	w8, #0x1
00000000002050c4	strb	w8, [x20, #0x1d2]
00000000002050c8	add	x0, sp, #0x58
00000000002050cc	mov	w1, #-0x1
00000000002050d0	bl	__ZNK5ccSet7NextMemEi
00000000002050d4	mov	x24, x0
00000000002050d8	stur	w0, [x29, #-0x5c]
00000000002050dc	add	x0, sp, #0x58
00000000002050e0	bl	__ZN5ccSetD1Ev
00000000002050e4	cmn	w24, #0x1
00000000002050e8	b.eq	0x205434
00000000002050ec	cmn	w25, #0x1
00000000002050f0	b.eq	0x205434
00000000002050f4	sub	x2, x29, #0x58
00000000002050f8	mov	x0, x20
00000000002050fc	mov	x1, x21
0000000000205100	mov	x3, x23
0000000000205104	mov	w4, #0x0
0000000000205108	bl	__ZN8nomToken19CheckIfMergingAmbigERS_RKiRKNSt3__112basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEEb
000000000020510c	sub	x2, x29, #0x5c
0000000000205110	mov	x0, x20
0000000000205114	mov	x1, x21
0000000000205118	mov	x3, x22
000000000020511c	mov	w4, #0x0
0000000000205120	bl	__ZN8nomToken19CheckIfMergingAmbigERS_RKiRKNSt3__112basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEEb
0000000000205124	ldp	x9, x8, [x20, #0x128]
0000000000205128	sub	x8, x8, x9
000000000020512c	lsr	x23, x8, #3
0000000000205130	str	w23, [sp, #0x58]
0000000000205134	mov	x0, x20
0000000000205138	mov	x1, x21
000000000020513c	bl	__ZN8nomToken13MergeMoleculeERS_
0000000000205140	ldur	w25, [x29, #-0x5c]
0000000000205144	tbnz	w25, #0x1f, 0x205174
0000000000205148	mov	x24, x20
000000000020514c	ldr	x8, [x24, #0x48]!
0000000000205150	ldr	x8, [x8, #0x130]
0000000000205154	mov	x0, x24
0000000000205158	blr	x8
000000000020515c	cmp	w0, w25
0000000000205160	b.le	0x20517c
0000000000205164	ldr	x8, [x20, #0x128]
0000000000205168	ldr	x8, [x8, x25, lsl #3]
000000000020516c	ldr	w25, [x8, #0x14]
0000000000205170	b	0x205180
0000000000205174	mov	w25, #0x0
0000000000205178	b	0x2051b0
000000000020517c	mov	w25, #0x0
0000000000205180	ldur	w26, [x29, #-0x5c]
0000000000205184	tbnz	w26, #0x1f, 0x2051b0
0000000000205188	ldr	x8, [x24]
000000000020518c	ldr	x8, [x8, #0x130]
0000000000205190	mov	x0, x24
0000000000205194	blr	x8
0000000000205198	cmp	w0, w26
000000000020519c	b.le	0x2051b0
00000000002051a0	ldr	x8, [x20, #0x128]
00000000002051a4	ldr	x8, [x8, x26, lsl #3]
00000000002051a8	ldr	w8, [x8, #0x30]
00000000002051ac	b	0x2051b4
00000000002051b0	mov	w8, #0x0
00000000002051b4	sub	w8, w25, w8
00000000002051b8	cmp	w8, #0x7
00000000002051bc	b.ne	0x205214
00000000002051c0	ldrb	w8, [x22, #0x17]
00000000002051c4	sxtb	w9, w8
00000000002051c8	ldr	x10, [x22, #0x8]
00000000002051cc	cmp	w9, #0x0
00000000002051d0	csel	x8, x10, x8, lt
00000000002051d4	cbz	x8, 0x205214
00000000002051d8	ldur	w1, [x29, #-0x5c]
00000000002051dc	mov	x0, x20
00000000002051e0	bl	__ZNK8nomToken5NatchEi
00000000002051e4	cmp	w0, #0x3
00000000002051e8	b.lt	0x205214
00000000002051ec	ldur	w1, [x29, #-0x5c]
00000000002051f0	mov	x0, x20
00000000002051f4	mov	w2, #0x6
00000000002051f8	bl	__ZNK8nomToken22NumAttachedBondsOfTypeEii
00000000002051fc	cmp	w0, #0x1
0000000000205200	b.lt	0x205214
0000000000205204	add	x0, x20, #0x310
0000000000205208	ldur	w1, [x29, #-0x5c]
000000000020520c	mov	w2, #0x1
0000000000205210	bl	__ZN5ccSet6SetMemEib
0000000000205214	ldur	w8, [x29, #-0x58]
0000000000205218	adds	w24, w8, w23
000000000020521c	b.mi	0x205248
0000000000205220	mov	x0, x20
0000000000205224	ldr	x8, [x0, #0x48]!
0000000000205228	ldr	x8, [x8, #0x130]
000000000020522c	blr	x8
0000000000205230	cmp	w0, w24
0000000000205234	b.le	0x205248
0000000000205238	ldr	x8, [x20, #0x128]
000000000020523c	ldr	x8, [x8, w24, uxtw #3]
0000000000205240	ldr	w24, [x8, #0x14]
0000000000205244	b	0x20524c
0000000000205248	mov	w24, #0x0
000000000020524c	ldur	w8, [x29, #-0x58]
0000000000205250	adds	w25, w8, w23
0000000000205254	b.mi	0x205280
0000000000205258	mov	x0, x20
000000000020525c	ldr	x8, [x0, #0x48]!
0000000000205260	ldr	x8, [x8, #0x130]
0000000000205264	blr	x8
0000000000205268	cmp	w0, w25
000000000020526c	b.le	0x205280
0000000000205270	ldr	x8, [x20, #0x128]
0000000000205274	ldr	x8, [x8, w25, uxtw #3]
; ... (truncated 211 instructions)
```

### `nomToken::CheckNumericNLocants(nomToken&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, bool, bool, bool)`

- **符号原名**：`__ZN8nomToken20CheckNumericNLocantsERS_RKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEEbbb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：447 行

```asm
00000000002089f4	sub	sp, sp, #0xc0
00000000002089f8	stp	x28, x27, [sp, #0x60]
00000000002089fc	stp	x26, x25, [sp, #0x70]
0000000000208a00	stp	x24, x23, [sp, #0x80]
0000000000208a04	stp	x22, x21, [sp, #0x90]
0000000000208a08	stp	x20, x19, [sp, #0xa0]
0000000000208a0c	stp	x29, x30, [sp, #0xb0]
0000000000208a10	add	x29, sp, #0xb0
0000000000208a14	mov	x22, x5
0000000000208a18	mov	x20, x2
0000000000208a1c	mov	x21, x1
0000000000208a20	mov	x23, x0
0000000000208a24	ldp	x8, x9, [x1, #0x180]
0000000000208a28	cmp	x8, x9
0000000000208a2c	b.eq	0x208a40
0000000000208a30	ldr	w8, [x23, #0x38]
0000000000208a34	cmp	w8, #0x1
0000000000208a38	ccmp	w4, #0x0, #0x0, le
0000000000208a3c	b.eq	0x209078
0000000000208a40	tbz	w3, #0x0, 0x209034
0000000000208a44	add	x28, x23, #0x168
0000000000208a48	ldr	x25, [x23, #0x168]
0000000000208a4c	add	x26, x23, #0x170
0000000000208a50	cmp	x25, x26
0000000000208a54	b.eq	0x208b58
0000000000208a58	add	x24, x23, #0x48
0000000000208a5c	adrp	x19, 1948 ; 0x9a4000
0000000000208a60	ldr	x19, [x19, #0xf8] ; literal pool symbol address: __DefaultRuneLocale
0000000000208a64	add	x8, x25, #0x20
0000000000208a68	ldrsb	w9, [x25, #0x37]
0000000000208a6c	tbnz	w9, #0x1f, 0x208a7c
0000000000208a70	and	x9, x9, #0xff
0000000000208a74	cbnz	w9, 0x208a88
0000000000208a78	b	0x208aac
0000000000208a7c	ldr	x9, [x25, #0x28]
0000000000208a80	cbz	x9, 0x208aac
0000000000208a84	ldr	x8, [x8]
0000000000208a88	ldrb	w10, [x8]
0000000000208a8c	add	x10, x19, x10, lsl #2
0000000000208a90	ldr	w10, [x10, #0x3c]
0000000000208a94	tbnz	w10, #0xa, 0x208aac
0000000000208a98	add	x8, x9, x8
0000000000208a9c	ldurb	w8, [x8, #-0x1]
0000000000208aa0	add	x8, x19, x8, lsl #2
0000000000208aa4	ldr	w8, [x8, #0x3c]
0000000000208aa8	tbnz	w8, #0xa, 0x208adc
0000000000208aac	ldr	x8, [x25, #0x8]
0000000000208ab0	cbz	x8, 0x208ac4
0000000000208ab4	mov	x27, x8
0000000000208ab8	ldr	x8, [x8]
0000000000208abc	cbnz	x8, 0x208ab4
0000000000208ac0	b	0x208b4c
0000000000208ac4	ldr	x27, [x25, #0x10]
0000000000208ac8	ldr	x8, [x27]
0000000000208acc	cmp	x8, x25
0000000000208ad0	mov	x25, x27
0000000000208ad4	b.ne	0x208ac4
0000000000208ad8	b	0x208b4c
0000000000208adc	ldr	w27, [x25, #0x38]
0000000000208ae0	tbnz	w27, #0x1f, 0x208b10
0000000000208ae4	ldr	x8, [x24]
0000000000208ae8	ldr	x8, [x8, #0x130]
0000000000208aec	mov	x0, x24
0000000000208af0	blr	x8
0000000000208af4	cmp	w0, w27
0000000000208af8	b.le	0x208b10
0000000000208afc	ldr	x8, [x23, #0x128]
0000000000208b00	ldr	x8, [x8, x27, lsl #3]
0000000000208b04	ldr	w8, [x8, #0x14]
0000000000208b08	cmp	w8, #0x6
0000000000208b0c	b.eq	0x208aac
0000000000208b10	ldr	x8, [x25, #0x8]
0000000000208b14	mov	x9, x25
0000000000208b18	cbz	x8, 0x208b2c
0000000000208b1c	mov	x27, x8
0000000000208b20	ldr	x8, [x8]
0000000000208b24	cbnz	x8, 0x208b1c
0000000000208b28	b	0x208b40
0000000000208b2c	ldr	x27, [x9, #0x10]
0000000000208b30	ldr	x8, [x27]
0000000000208b34	cmp	x8, x9
0000000000208b38	mov	x9, x27
0000000000208b3c	b.ne	0x208b2c
0000000000208b40	mov	x0, x28
0000000000208b44	mov	x1, x25
0000000000208b48	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEiEENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE5eraseENS_21__tree_const_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEE
0000000000208b4c	mov	x25, x27
0000000000208b50	cmp	x27, x26
0000000000208b54	b.ne	0x208a64
0000000000208b58	str	x28, [sp]
0000000000208b5c	mov	x0, x23
0000000000208b60	bl	__ZN8nomToken19AssignHeteroLocantsEv
0000000000208b64	tbnz	w22, #0x0, 0x208e10
0000000000208b68	ldr	x8, [sp]
0000000000208b6c	ldr	x23, [x8]
0000000000208b70	cmp	x23, x26
0000000000208b74	b.eq	0x208e10
0000000000208b78	mov	w19, #0x6c61
0000000000208b7c	movk	w19, #0x6870, lsl #16
0000000000208b80	add	x22, x21, #0x168
0000000000208b84	add	x24, x21, #0x170
0000000000208b88	adrp	x25, 1948 ; 0x9a4000
0000000000208b8c	ldr	x25, [x25, #0xf8] ; literal pool symbol address: __DefaultRuneLocale
0000000000208b90	add	x28, x23, #0x20
0000000000208b94	ldrsb	w9, [x23, #0x37]
0000000000208b98	tbnz	w9, #0x1f, 0x208ba8
0000000000208b9c	mov	x8, x28
0000000000208ba0	cbnz	w9, 0x208bb4
0000000000208ba4	b	0x208dd8
0000000000208ba8	ldr	x8, [x23, #0x28]
0000000000208bac	cbz	x8, 0x208dd8
0000000000208bb0	ldr	x8, [x28]
0000000000208bb4	ldrb	w8, [x8]
0000000000208bb8	add	x8, x25, x8, lsl #2
0000000000208bbc	ldr	w8, [x8, #0x3c]
0000000000208bc0	tbnz	w8, #0xa, 0x208dd8
0000000000208bc4	mov	x0, x22
0000000000208bc8	mov	x1, x28
0000000000208bcc	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEiEENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE4findIS7_EENS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEERKT_
0000000000208bd0	cmp	x24, x0
0000000000208bd4	b.eq	0x208dd8
0000000000208bd8	mov	x27, x0
0000000000208bdc	ldr	w8, [x0, #0x38]
0000000000208be0	cmn	w8, #0x1
0000000000208be4	b.eq	0x208c10
0000000000208be8	ldp	x9, x10, [x21, #0x180]
0000000000208bec	cmp	x9, x10
0000000000208bf0	b.eq	0x208c10
0000000000208bf4	ldr	w11, [x9]
0000000000208bf8	cmp	w11, w8
0000000000208bfc	b.eq	0x208c08
0000000000208c00	add	x9, x9, #0x8
0000000000208c04	b	0x208bec
0000000000208c08	cmp	x9, x10
0000000000208c0c	b.ne	0x208dd8
0000000000208c10	ldrsb	w9, [x23, #0x37]
0000000000208c14	and	w8, w9, #0xff
0000000000208c18	tbnz	w9, #0x1f, 0x208c6c
0000000000208c1c	cmp	w8, #0x1
0000000000208c20	b.eq	0x208cf8
0000000000208c24	mov	x9, x28
0000000000208c28	cmp	w8, #0x4
0000000000208c2c	b.eq	0x208ce0
0000000000208c30	cmp	w8, #0x5
0000000000208c34	b.ne	0x208d08
0000000000208c38	ldr	w9, [x28]
0000000000208c3c	eor	w9, w9, w19
0000000000208c40	ldrb	w10, [x28, #0x4]
0000000000208c44	mov	w11, #0x61
0000000000208c48	eor	w10, w10, w11
0000000000208c4c	orr	w9, w9, w10
0000000000208c50	cbz	w9, 0x208dd8
0000000000208c54	cmp	w8, #0x1
0000000000208c58	b.eq	0x208dcc
0000000000208c5c	mov	x9, x28
0000000000208c60	cmp	w8, #0x4
0000000000208c64	b.eq	0x208ce0
0000000000208c68	b	0x208d08
0000000000208c6c	ldr	x9, [x23, #0x28]
0000000000208c70	cmp	x9, #0x1
0000000000208c74	b.ne	0x208c88
0000000000208c78	ldr	x10, [x28]
0000000000208c7c	ldrb	w10, [x10]
0000000000208c80	cmp	w10, #0x61
0000000000208c84	b.eq	0x208dd8
0000000000208c88	cmp	x9, #0x5
0000000000208c8c	b.ne	0x208cb4
0000000000208c90	ldr	x9, [x28]
0000000000208c94	ldr	w10, [x9]
0000000000208c98	eor	w10, w10, w19
0000000000208c9c	ldrb	w9, [x9, #0x4]
0000000000208ca0	mov	w11, #0x61
0000000000208ca4	eor	w9, w9, w11
0000000000208ca8	orr	w9, w10, w9
0000000000208cac	cbz	w9, 0x208dd8
0000000000208cb0	ldr	x9, [x23, #0x28]
0000000000208cb4	cmp	x9, #0x1
0000000000208cb8	b.ne	0x208cd4
0000000000208cbc	ldr	x9, [x28]
0000000000208cc0	ldrb	w9, [x9]
0000000000208cc4	cmp	w9, #0x62
0000000000208cc8	b.eq	0x208dd8
0000000000208ccc	tbz	w8, #0x7, 0x208d08
0000000000208cd0	ldr	x9, [x23, #0x28]
0000000000208cd4	cmp	x9, #0x4
0000000000208cd8	b.ne	0x208d08
0000000000208cdc	ldr	x9, [x28]
0000000000208ce0	ldr	w8, [x9]
0000000000208ce4	mov	w9, #0x6562
0000000000208ce8	movk	w9, #0x6174, lsl #16
0000000000208cec	cmp	w8, w9
0000000000208cf0	b.ne	0x208d08
0000000000208cf4	b	0x208dd8
0000000000208cf8	ldrb	w8, [x28]
0000000000208cfc	sub	w8, w8, #0x61
0000000000208d00	cmp	w8, #0x2
0000000000208d04	b.lo	0x208dd8
0000000000208d08	mov	x0, x28
0000000000208d0c	adrp	x1, 1813 ; 0x91d000
0000000000208d10	add	x1, x1, #0x3e6 ; literal pool for: "h"
0000000000208d14	bl	__ZNSt3__1neB8ue170006IcNS_11char_traitsIcEENS_9allocatorIcEEEEbRKNS_12basic_stringIT_T0_T1_EEPKS6_
0000000000208d18	cbz	w0, 0x208dd8
0000000000208d1c	mov	x0, x28
0000000000208d20	adrp	x1, 1805 ; 0x915000
0000000000208d24	add	x1, x1, #0x4b3 ; literal pool for: "gamma"
0000000000208d28	bl	__ZNSt3__1neB8ue170006IcNS_11char_traitsIcEENS_9allocatorIcEEEEbRKNS_12basic_stringIT_T0_T1_EEPKS6_
0000000000208d2c	cbz	w0, 0x208dd8
0000000000208d30	mov	x0, x28
0000000000208d34	adrp	x1, 1809 ; 0x919000
0000000000208d38	add	x1, x1, #0x870 ; literal pool for: "d"
0000000000208d3c	bl	__ZNSt3__1neB8ue170006IcNS_11char_traitsIcEENS_9allocatorIcEEEEbRKNS_12basic_stringIT_T0_T1_EEPKS6_
0000000000208d40	cbz	w0, 0x208dd8
0000000000208d44	mov	x0, x28
0000000000208d48	adrp	x1, 1805 ; 0x915000
0000000000208d4c	add	x1, x1, #0x4b9 ; literal pool for: "delta"
0000000000208d50	bl	__ZNSt3__1neB8ue170006IcNS_11char_traitsIcEENS_9allocatorIcEEEEbRKNS_12basic_stringIT_T0_T1_EEPKS6_
0000000000208d54	cbz	w0, 0x208dd8
0000000000208d58	mov	x0, x28
0000000000208d5c	adrp	x1, 1805 ; 0x915000
0000000000208d60	add	x1, x1, #0x4a1 ; literal pool for: "e"
0000000000208d64	bl	__ZNSt3__1neB8ue170006IcNS_11char_traitsIcEENS_9allocatorIcEEEEbRKNS_12basic_stringIT_T0_T1_EEPKS6_
0000000000208d68	cbz	w0, 0x208dd8
0000000000208d6c	mov	x0, x28
0000000000208d70	adrp	x1, 1805 ; 0x915000
0000000000208d74	add	x1, x1, #0x4bf ; literal pool for: "epsilon"
0000000000208d78	bl	__ZNSt3__1neB8ue170006IcNS_11char_traitsIcEENS_9allocatorIcEEEEbRKNS_12basic_stringIT_T0_T1_EEPKS6_
0000000000208d7c	cbz	w0, 0x208dd8
0000000000208d80	mov	x0, x28
0000000000208d84	adrp	x1, 1805 ; 0x915000
0000000000208d88	add	x1, x1, #0x4c7 ; literal pool for: "zeta"
0000000000208d8c	bl	__ZNSt3__1neB8ue170006IcNS_11char_traitsIcEENS_9allocatorIcEEEEbRKNS_12basic_stringIT_T0_T1_EEPKS6_
0000000000208d90	cbz	w0, 0x208dd8
0000000000208d94	mov	x0, x28
0000000000208d98	adrp	x1, 1813 ; 0x91d000
0000000000208d9c	add	x1, x1, #0x3e8 ; literal pool for: "w"
0000000000208da0	bl	__ZNSt3__1neB8ue170006IcNS_11char_traitsIcEENS_9allocatorIcEEEEbRKNS_12basic_stringIT_T0_T1_EEPKS6_
0000000000208da4	cbz	w0, 0x208dd8
0000000000208da8	mov	x0, x28
0000000000208dac	adrp	x1, 1805 ; 0x915000
0000000000208db0	add	x1, x1, #0x4cc ; literal pool for: "omega"
0000000000208db4	bl	__ZNSt3__1neB8ue170006IcNS_11char_traitsIcEENS_9allocatorIcEEEEbRKNS_12basic_stringIT_T0_T1_EEPKS6_
0000000000208db8	cbz	w0, 0x208dd8
0000000000208dbc	mov	x0, x22
0000000000208dc0	mov	x1, x27
0000000000208dc4	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEiEENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE5eraseENS_21__tree_const_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEE
0000000000208dc8	b	0x208dd8
0000000000208dcc	ldrb	w8, [x28]
0000000000208dd0	cmp	w8, #0x62
0000000000208dd4	b.ne	0x208d08
0000000000208dd8	ldr	x9, [x23, #0x8]
; ... (truncated 197 instructions)
```

### `nomToken::FindAcidTermini(bool) const`

- **符号原名**：`__ZNK8nomToken15FindAcidTerminiEb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：420 行

```asm
000000000020a19c	sub	sp, sp, #0x80
000000000020a1a0	stp	x28, x27, [sp, #0x20]
000000000020a1a4	stp	x26, x25, [sp, #0x30]
000000000020a1a8	stp	x24, x23, [sp, #0x40]
000000000020a1ac	stp	x22, x21, [sp, #0x50]
000000000020a1b0	stp	x20, x19, [sp, #0x60]
000000000020a1b4	stp	x29, x30, [sp, #0x70]
000000000020a1b8	add	x29, sp, #0x70
000000000020a1bc	mov	x20, x1
000000000020a1c0	mov	x21, x0
000000000020a1c4	mov	x0, x8
000000000020a1c8	str	x8, [sp, #0x10]
000000000020a1cc	mov	w1, #-0x1
000000000020a1d0	bl	__ZN5ccSetC1Ei
000000000020a1d4	ldp	x9, x8, [x21, #0x128]
000000000020a1d8	sub	x8, x8, x9
000000000020a1dc	lsr	x8, x8, #3
000000000020a1e0	cmp	w8, #0x1
000000000020a1e4	b.lt	0x20a7cc
000000000020a1e8	mov	x22, #0x0
000000000020a1ec	add	x23, x21, #0x48
000000000020a1f0	mov	w26, #0x1
000000000020a1f4	mov	x27, #0x100
000000000020a1f8	movk	x27, #0x1, lsl #16
000000000020a1fc	movk	x27, #0x4, lsl #32
000000000020a200	movk	x27, #0x10, lsl #48
000000000020a204	str	w20, [sp, #0xc]
000000000020a208	tbnz	w20, #0x0, 0x20a21c
000000000020a20c	mov	x0, x21
000000000020a210	mov	x1, x22
000000000020a214	bl	__ZNK8nomToken8IsInRingEi
000000000020a218	tbnz	w0, #0x0, 0x20a7b4
000000000020a21c	ldr	x8, [x23]
000000000020a220	ldr	x8, [x8, #0x130]
000000000020a224	mov	x0, x23
000000000020a228	blr	x8
000000000020a22c	cmp	x22, w0, sxtw
000000000020a230	b.ge	0x20a248
000000000020a234	ldr	x8, [x21, #0x128]
000000000020a238	ldr	x8, [x8, x22, lsl #3]
000000000020a23c	ldr	w8, [x8, #0x14]
000000000020a240	str	w8, [sp, #0x1c]
000000000020a244	b	0x20a24c
000000000020a248	str	wzr, [sp, #0x1c]
000000000020a24c	bl	__Z11csGetPTablev
000000000020a250	ldr	w8, [sp, #0x1c]
000000000020a254	cmp	w8, #0x34
000000000020a258	b.hi	0x20a308
000000000020a25c	ldr	w8, [sp, #0x1c]
000000000020a260	mov	w8, w8
000000000020a264	lsl	x8, x26, x8
000000000020a268	tst	x8, x27
000000000020a26c	b.eq	0x20a308
000000000020a270	mov	x0, x21
000000000020a274	mov	x1, x22
000000000020a278	bl	__ZNK8nomToken5NatchEi
000000000020a27c	cmp	w0, #0x1
000000000020a280	b.ne	0x20a314
000000000020a284	mov	x0, x21
000000000020a288	mov	x1, x22
000000000020a28c	mov	w2, #0x0
000000000020a290	bl	__ZNK8nomToken5AatchEii
000000000020a294	mov	x1, x0
000000000020a298	mov	x0, x21
000000000020a29c	bl	__ZNK8nomToken5NatchEi
000000000020a2a0	cmp	w0, #0x1
000000000020a2a4	b.ne	0x20a314
000000000020a2a8	bl	__Z11csGetPTablev
000000000020a2ac	mov	x0, x21
000000000020a2b0	mov	x1, x22
000000000020a2b4	mov	w2, #0x0
000000000020a2b8	bl	__ZNK8nomToken5AatchEii
000000000020a2bc	mov	x24, x0
000000000020a2c0	tbnz	w0, #0x1f, 0x20a314
000000000020a2c4	ldr	x8, [x23]
000000000020a2c8	ldr	x8, [x8, #0x130]
000000000020a2cc	mov	x0, x23
000000000020a2d0	blr	x8
000000000020a2d4	cmp	w0, w24
000000000020a2d8	b.le	0x20a314
000000000020a2dc	ldr	x8, [x21, #0x128]
000000000020a2e0	ldr	x8, [x8, w24, uxtw #3]
000000000020a2e4	ldr	w8, [x8, #0x14]
000000000020a2e8	cmp	w8, #0x34
000000000020a2ec	b.hi	0x20a2fc
000000000020a2f0	lsl	x9, x26, x8
000000000020a2f4	tst	x9, x27
000000000020a2f8	b.ne	0x20a7b4
000000000020a2fc	cmp	w8, #0x54
000000000020a300	b.ne	0x20a314
000000000020a304	b	0x20a7b4
000000000020a308	ldr	w8, [sp, #0x1c]
000000000020a30c	cmp	w8, #0x54
000000000020a310	b.eq	0x20a270
000000000020a314	ldr	x8, [x23]
000000000020a318	ldr	x8, [x8, #0x130]
000000000020a31c	mov	x0, x23
000000000020a320	blr	x8
000000000020a324	cmp	x22, w0, sxtw
000000000020a328	b.ge	0x20a33c
000000000020a32c	ldr	x8, [x21, #0x128]
000000000020a330	ldr	x8, [x8, x22, lsl #3]
000000000020a334	ldr	w8, [x8, #0x30]
000000000020a338	tbnz	w8, #0x1f, 0x20a7b4
000000000020a33c	ldr	w8, [x21, #0x34]
000000000020a340	cmp	w8, #0x54
000000000020a344	b.ne	0x20a38c
000000000020a348	ldp	x8, x9, [x21, #0x180]
000000000020a34c	cmp	x8, x9
000000000020a350	b.eq	0x20a370
000000000020a354	ldr	w10, [x8]
000000000020a358	cmp	x22, x10
000000000020a35c	b.eq	0x20a370
000000000020a360	add	x8, x8, #0x8
000000000020a364	cmp	x8, x9
000000000020a368	b.ne	0x20a354
000000000020a36c	b	0x20a38c
000000000020a370	cmp	x8, x9
000000000020a374	b.eq	0x20a38c
000000000020a378	ldr	x0, [sp, #0x10]
000000000020a37c	mov	x1, x22
000000000020a380	mov	w2, #0x1
000000000020a384	bl	__ZN5ccSet6SetMemEib
000000000020a388	b	0x20a7b4
000000000020a38c	ldr	w8, [sp, #0x1c]
000000000020a390	cmp	w8, #0x7
000000000020a394	b.ne	0x20a3e4
000000000020a398	mov	x0, x21
000000000020a39c	mov	x1, x22
000000000020a3a0	bl	__ZNK8nomToken5NatchEi
000000000020a3a4	cmp	w0, #0x2
000000000020a3a8	b.ne	0x20a3e4
000000000020a3ac	ldr	x8, [x23]
000000000020a3b0	ldr	x8, [x8, #0x130]
000000000020a3b4	mov	x0, x23
000000000020a3b8	blr	x8
000000000020a3bc	cmp	x22, w0, sxtw
000000000020a3c0	b.ge	0x20a3d4
000000000020a3c4	ldr	x8, [x21, #0x128]
000000000020a3c8	ldr	x8, [x8, x22, lsl #3]
000000000020a3cc	ldr	w8, [x8, #0x30]
000000000020a3d0	cbnz	w8, 0x20a3e4
000000000020a3d4	mov	x0, x21
000000000020a3d8	mov	x1, x22
000000000020a3dc	bl	__ZNK8nomToken17TotalNumHydrogensEi
000000000020a3e0	cbz	w0, 0x20a72c
000000000020a3e4	ldr	x8, [x23]
000000000020a3e8	ldr	x8, [x8, #0x130]
000000000020a3ec	mov	x0, x23
000000000020a3f0	blr	x8
000000000020a3f4	cmp	x22, w0, sxtw
000000000020a3f8	b.ge	0x20a474
000000000020a3fc	ldr	x8, [x21, #0x128]
000000000020a400	ldr	x8, [x8, x22, lsl #3]
000000000020a404	ldr	w8, [x8, #0x30]
000000000020a408	cbz	w8, 0x20a474
000000000020a40c	bl	__Z11csGetPTablev
000000000020a410	ldr	x8, [x23]
000000000020a414	ldr	x8, [x8, #0x130]
000000000020a418	mov	x0, x23
000000000020a41c	blr	x8
000000000020a420	cmp	x22, w0, sxtw
000000000020a424	b.ge	0x20a474
000000000020a428	ldr	x8, [x21, #0x128]
000000000020a42c	ldr	x8, [x8, x22, lsl #3]
000000000020a430	ldr	w8, [x8, #0x14]
000000000020a434	cmp	w8, #0xa
000000000020a438	b.gt	0x20a44c
000000000020a43c	sub	w8, w8, #0x3
000000000020a440	cmp	w8, #0x2
000000000020a444	b.hs	0x20a474
000000000020a448	b	0x20a7b4
000000000020a44c	sub	w9, w8, #0x13
000000000020a450	sub	w10, w8, #0x25
000000000020a454	cmp	w10, #0xf
000000000020a458	ccmp	w8, #0xe, #0x0, hs
000000000020a45c	ccmp	w9, #0xe, #0x0, hs
000000000020a460	b.lo	0x20a7b4
000000000020a464	sub	w9, w8, #0x37
000000000020a468	cmp	w8, #0x56
000000000020a46c	ccmp	w9, #0x1e, #0x0, ls
000000000020a470	b.lo	0x20a7b4
000000000020a474	mov	w19, #0x0
000000000020a478	mov	w24, #0x0
000000000020a47c	mov	w20, #0x0
000000000020a480	mov	x0, x21
000000000020a484	mov	x1, x22
000000000020a488	bl	__ZNK8nomToken5NatchEi
000000000020a48c	cmp	w24, w0
000000000020a490	b.ge	0x20a5e4
000000000020a494	mov	x0, x21
000000000020a498	mov	x1, x22
000000000020a49c	mov	x2, x24
000000000020a4a0	bl	__ZNK8nomToken5AatchEii
000000000020a4a4	mov	x25, x0
000000000020a4a8	tbnz	w0, #0x1f, 0x20a4d4
000000000020a4ac	ldr	x8, [x23]
000000000020a4b0	ldr	x8, [x8, #0x130]
000000000020a4b4	mov	x0, x23
000000000020a4b8	blr	x8
000000000020a4bc	cmp	w0, w25
000000000020a4c0	b.le	0x20a4d4
000000000020a4c4	ldr	x8, [x21, #0x128]
000000000020a4c8	ldr	x8, [x8, w25, uxtw #3]
000000000020a4cc	ldr	w28, [x8, #0x14]
000000000020a4d0	b	0x20a4d8
000000000020a4d4	mov	w28, #0x0
000000000020a4d8	mov	x0, x21
000000000020a4dc	mov	x1, x22
000000000020a4e0	mov	x2, x24
000000000020a4e4	bl	__ZNK8nomToken5BatchEii
000000000020a4e8	ldr	x8, [x21, #0x140]
000000000020a4ec	ldr	x8, [x8, w0, sxtw #3]
000000000020a4f0	cbz	x8, 0x20a5dc
000000000020a4f4	cmp	w28, #0x34
000000000020a4f8	b.hi	0x20a5dc
000000000020a4fc	mov	w9, w28
000000000020a500	lsl	x10, x26, x9
000000000020a504	tst	x10, x27
000000000020a508	b.eq	0x20a5c8
000000000020a50c	ldr	w8, [x8, #0x1c]
000000000020a510	cmp	w8, #0x2
000000000020a514	b.eq	0x20a5c0
000000000020a518	cmp	w8, #0x1
000000000020a51c	b.ne	0x20a5dc
000000000020a520	ldr	x8, [x23]
000000000020a524	ldr	x8, [x8, #0x130]
000000000020a528	mov	x0, x23
000000000020a52c	blr	x8
000000000020a530	cmp	x22, w0, sxtw
000000000020a534	b.ge	0x20a5a8
000000000020a538	ldr	x8, [x21, #0x128]
000000000020a53c	ldr	x8, [x8, x22, lsl #3]
000000000020a540	ldr	w8, [x8, #0x30]
000000000020a544	cmp	w8, #0x1
000000000020a548	b.ne	0x20a5a8
000000000020a54c	ldr	x8, [x23]
000000000020a550	ldr	x8, [x8, #0x130]
000000000020a554	mov	x0, x23
000000000020a558	blr	x8
000000000020a55c	cmp	x22, w0, sxtw
000000000020a560	b.ge	0x20a5a8
000000000020a564	ldr	x8, [x21, #0x128]
000000000020a568	ldr	x8, [x8, x22, lsl #3]
000000000020a56c	ldr	w8, [x8, #0x14]
000000000020a570	cmp	w8, #0x7
000000000020a574	b.ne	0x20a5a8
000000000020a578	tbnz	w25, #0x1f, 0x20a5a8
000000000020a57c	ldr	x8, [x23]
000000000020a580	ldr	x8, [x8, #0x130]
; ... (truncated 170 instructions)
```

### `nomToken::PrimifyLocants()`

- **符号原名**：`__ZN8nomToken14PrimifyLocantsEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：408 行

```asm
0000000000217a38	sub	sp, sp, #0xc0
0000000000217a3c	stp	x28, x27, [sp, #0x60]
0000000000217a40	stp	x26, x25, [sp, #0x70]
0000000000217a44	stp	x24, x23, [sp, #0x80]
0000000000217a48	stp	x22, x21, [sp, #0x90]
0000000000217a4c	stp	x20, x19, [sp, #0xa0]
0000000000217a50	stp	x29, x30, [sp, #0xb0]
0000000000217a54	add	x29, sp, #0xb0
0000000000217a58	mov	x20, x0
0000000000217a5c	add	x19, x0, #0x168
0000000000217a60	add	x21, sp, #0x40
0000000000217a64	add	x0, sp, #0x40
0000000000217a68	mov	x1, x19
0000000000217a6c	bl	__ZNSt3__13mapINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEiNS_4lessIS6_EENS4_INS_4pairIKS6_iEEEEEC2B8ue170006ERKSD_
0000000000217a70	add	x23, x20, #0x170
0000000000217a74	ldr	x1, [x20, #0x170]
0000000000217a78	mov	x0, x19
0000000000217a7c	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEiEENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
0000000000217a80	stp	xzr, xzr, [x20, #0x170]
0000000000217a84	str	x23, [x20, #0x168]
0000000000217a88	ldr	x28, [sp, #0x40]
0000000000217a8c	add	x24, x21, #0x8
0000000000217a90	cmp	x28, x24
0000000000217a94	b.eq	0x217fdc
0000000000217a98	mov	w25, #0x500
0000000000217a9c	mov	w26, #0x2d61
0000000000217aa0	adrp	x27, 1933 ; 0x9a4000
0000000000217aa4	ldr	x27, [x27, #0xf8] ; literal pool symbol address: __DefaultRuneLocale
0000000000217aa8	add	x20, x28, #0x20
0000000000217aac	ldrsb	w9, [x28, #0x37]
0000000000217ab0	mov	x8, x20
0000000000217ab4	tbz	w9, #0x1f, 0x217abc
0000000000217ab8	ldr	x8, [x20]
0000000000217abc	ldrsb	w0, [x8]
0000000000217ac0	tbnz	w0, #0x1f, 0x217ad4
0000000000217ac4	add	x8, x27, w0, uxtw #2
0000000000217ac8	ldr	w8, [x8, #0x3c]
0000000000217acc	and	w0, w8, w25
0000000000217ad0	b	0x217adc
0000000000217ad4	mov	w1, #0x500
0000000000217ad8	bl	0x889364 ; symbol stub for: ___maskrune
0000000000217adc	ldrb	w8, [x28, #0x37]
0000000000217ae0	cbz	w0, 0x217b00
0000000000217ae4	mov	x9, x20
0000000000217ae8	tbz	w8, #0x7, 0x217af0
0000000000217aec	ldr	x9, [x20]
0000000000217af0	ldrb	w9, [x9]
0000000000217af4	sub	w9, w9, #0x41
0000000000217af8	cmp	w9, #0x1a
0000000000217afc	b.hs	0x217b14
0000000000217b00	tbnz	w8, #0x7, 0x217bdc
0000000000217b04	mov	x9, x20
0000000000217b08	cmp	w8, #0x3
0000000000217b0c	b.eq	0x217bec
0000000000217b10	b	0x217c0c
0000000000217b14	sxtb	w9, w8
0000000000217b18	ldr	x10, [x28, #0x28]
0000000000217b1c	cmp	w9, #0x0
0000000000217b20	csel	x21, x10, x8, lt
0000000000217b24	add	x1, x21, #0x1
0000000000217b28	mov	x0, sp
0000000000217b2c	add	x2, sp, #0x58
0000000000217b30	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ENS_24__uninitialized_size_tagEmRKS4_
0000000000217b34	ldrsb	w8, [sp, #0x17]
0000000000217b38	ldr	x9, [sp]
0000000000217b3c	cmp	w8, #0x0
0000000000217b40	mov	x8, sp
0000000000217b44	csel	x22, x9, x8, lt
0000000000217b48	cbz	x21, 0x217b68
0000000000217b4c	ldrsb	w8, [x28, #0x37]
0000000000217b50	ldr	x9, [x28, #0x20]
0000000000217b54	cmp	w8, #0x0
0000000000217b58	csel	x1, x9, x20, lt
0000000000217b5c	mov	x0, x22
0000000000217b60	mov	x2, x21
0000000000217b64	bl	0x889694 ; symbol stub for: _memmove
0000000000217b68	mov	w8, #0x27
0000000000217b6c	strh	w8, [x22, x21]
0000000000217b70	ldr	q0, [sp]
0000000000217b74	str	q0, [sp, #0x20]
0000000000217b78	ldr	x8, [sp, #0x10]
0000000000217b7c	str	x8, [sp, #0x30]
0000000000217b80	stp	xzr, xzr, [sp, #0x8]
0000000000217b84	str	xzr, [sp]
0000000000217b88	ldr	w8, [x28, #0x38]
0000000000217b8c	str	w8, [sp, #0x38]
0000000000217b90	add	x1, sp, #0x20
0000000000217b94	add	x2, sp, #0x20
0000000000217b98	mov	x0, x19
0000000000217b9c	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEiEENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE25__emplace_unique_key_argsIS7_JNS_4pairIKS7_iEEEEENSG_INS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
0000000000217ba0	ldrsb	w8, [sp, #0x37]
0000000000217ba4	tbz	w8, #0x1f, 0x217bb0
0000000000217ba8	ldr	x0, [sp, #0x20]
0000000000217bac	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000217bb0	ldrsb	w8, [sp, #0x17]
0000000000217bb4	tbz	w8, #0x1f, 0x217bc0
0000000000217bb8	ldr	x0, [sp]
0000000000217bbc	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000217bc0	ldrsb	w9, [x28, #0x37]
0000000000217bc4	and	x8, x9, #0xff
0000000000217bc8	tbnz	w9, #0x1f, 0x217d60
0000000000217bcc	mov	x9, x20
0000000000217bd0	cmp	w8, #0x1
0000000000217bd4	b.hi	0x217d70
0000000000217bd8	b	0x217d24
0000000000217bdc	ldr	x9, [x28, #0x28]
0000000000217be0	cmp	x9, #0x3
0000000000217be4	b.ne	0x217c68
0000000000217be8	ldr	x9, [x20]
0000000000217bec	ldrh	w10, [x9]
0000000000217bf0	eor	w10, w10, w26
0000000000217bf4	ldrb	w9, [x9, #0x2]
0000000000217bf8	mov	w11, #0x6c
0000000000217bfc	eor	w9, w9, w11
0000000000217c00	orr	w9, w10, w9
0000000000217c04	cbz	w9, 0x217c28
0000000000217c08	tbnz	w8, #0x7, 0x217c68
0000000000217c0c	cmp	w8, #0x3
0000000000217c10	b.ne	0x217c20
0000000000217c14	mov	w8, #0x3
0000000000217c18	mov	x9, x20
0000000000217c1c	b	0x217c78
0000000000217c20	add	x21, x28, #0x38
0000000000217c24	b	0x217cd8
0000000000217c28	add	x0, sp, #0x20
0000000000217c2c	adrp	x1, 1797 ; 0x91c000
0000000000217c30	add	x1, x1, #0xfe4 ; literal pool for: "a-b"
0000000000217c34	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000217c38	add	x1, sp, #0x20
0000000000217c3c	mov	x0, x19
0000000000217c40	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEiEENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE4findIS7_EENS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEERKT_
0000000000217c44	mov	x21, x0
0000000000217c48	ldrsb	w8, [sp, #0x37]
0000000000217c4c	tbz	w8, #0x1f, 0x217c58
0000000000217c50	ldr	x0, [sp, #0x20]
0000000000217c54	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000217c58	cmp	x23, x21
0000000000217c5c	b.eq	0x217db0
0000000000217c60	ldrb	w8, [x28, #0x37]
0000000000217c64	tbz	w8, #0x7, 0x217c0c
0000000000217c68	ldr	x9, [x28, #0x28]
0000000000217c6c	cmp	x9, #0x3
0000000000217c70	b.ne	0x217cec
0000000000217c74	ldr	x9, [x20]
0000000000217c78	ldrh	w10, [x9]
0000000000217c7c	eor	w10, w10, w26
0000000000217c80	ldrb	w9, [x9, #0x2]
0000000000217c84	mov	w11, #0x72
0000000000217c88	eor	w9, w9, w11
0000000000217c8c	orr	w9, w10, w9
0000000000217c90	cbnz	w9, 0x217cd0
0000000000217c94	add	x0, sp, #0x20
0000000000217c98	adrp	x1, 1797 ; 0x91c000
0000000000217c9c	add	x1, x1, #0xfe4 ; literal pool for: "a-b"
0000000000217ca0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000217ca4	add	x1, sp, #0x20
0000000000217ca8	mov	x0, x19
0000000000217cac	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEiEENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE4findIS7_EENS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEERKT_
0000000000217cb0	mov	x21, x0
0000000000217cb4	ldrsb	w8, [sp, #0x37]
0000000000217cb8	tbz	w8, #0x1f, 0x217cc4
0000000000217cbc	ldr	x0, [sp, #0x20]
0000000000217cc0	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000217cc4	cmp	x23, x21
0000000000217cc8	b.eq	0x217e44
0000000000217ccc	ldrb	w8, [x28, #0x37]
0000000000217cd0	add	x21, x28, #0x38
0000000000217cd4	tbnz	w8, #0x7, 0x217cf0
0000000000217cd8	ldr	q0, [x20]
0000000000217cdc	str	q0, [sp, #0x20]
0000000000217ce0	ldr	x8, [x20, #0x10]
0000000000217ce4	str	x8, [sp, #0x30]
0000000000217ce8	b	0x217cfc
0000000000217cec	add	x21, x28, #0x38
0000000000217cf0	ldp	x1, x2, [x28, #0x20]
0000000000217cf4	add	x0, sp, #0x20
0000000000217cf8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
0000000000217cfc	ldr	w8, [x21]
0000000000217d00	str	w8, [sp, #0x38]
0000000000217d04	add	x1, sp, #0x20
0000000000217d08	add	x2, sp, #0x20
0000000000217d0c	mov	x0, x19
0000000000217d10	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEiEENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE25__emplace_unique_key_argsIS7_JNS_4pairIKS7_iEEEEENSG_INS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
0000000000217d14	ldrsb	w8, [sp, #0x37]
0000000000217d18	tbz	w8, #0x1f, 0x217d24
0000000000217d1c	ldr	x0, [sp, #0x20]
0000000000217d20	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000217d24	ldr	x9, [x28, #0x8]
0000000000217d28	cbz	x9, 0x217d3c
0000000000217d2c	mov	x8, x9
0000000000217d30	ldr	x9, [x9]
0000000000217d34	cbnz	x9, 0x217d2c
0000000000217d38	b	0x217d50
0000000000217d3c	ldr	x8, [x28, #0x10]
0000000000217d40	ldr	x9, [x8]
0000000000217d44	cmp	x9, x28
0000000000217d48	mov	x28, x8
0000000000217d4c	b.ne	0x217d3c
0000000000217d50	mov	x28, x8
0000000000217d54	cmp	x8, x24
0000000000217d58	b.ne	0x217aa8
0000000000217d5c	b	0x217fdc
0000000000217d60	ldr	x9, [x28, #0x28]
0000000000217d64	cmp	x9, #0x1
0000000000217d68	b.ls	0x217d24
0000000000217d6c	ldr	x9, [x20]
0000000000217d70	ldrsb	w9, [x9]
0000000000217d74	tbnz	w9, #0x1f, 0x217d24
0000000000217d78	and	x9, x9, #0xff
0000000000217d7c	add	x9, x27, x9, lsl #2
0000000000217d80	ldr	w9, [x9, #0x3c]
0000000000217d84	tbz	w9, #0xa, 0x217d24
0000000000217d88	mov	x9, x20
0000000000217d8c	tbz	w8, #0x7, 0x217d94
0000000000217d90	ldp	x9, x8, [x28, #0x20]
0000000000217d94	add	x8, x8, x9
0000000000217d98	ldursb	w0, [x8, #-0x1]
0000000000217d9c	tbnz	w0, #0x1f, 0x217ed8
0000000000217da0	add	x8, x27, w0, uxtw #2
0000000000217da4	ldr	w8, [x8, #0x3c]
0000000000217da8	and	w0, w8, #0x100
0000000000217dac	b	0x217ee0
0000000000217db0	ldrb	w8, [x28, #0x37]
0000000000217db4	sxtb	w9, w8
0000000000217db8	ldr	x10, [x28, #0x28]
0000000000217dbc	cmp	w9, #0x0
0000000000217dc0	csel	x21, x10, x8, lt
0000000000217dc4	add	x1, x21, #0x1
0000000000217dc8	mov	x0, sp
0000000000217dcc	add	x2, sp, #0x58
0000000000217dd0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ENS_24__uninitialized_size_tagEmRKS4_
0000000000217dd4	ldrsb	w8, [sp, #0x17]
0000000000217dd8	ldr	x9, [sp]
0000000000217ddc	cmp	w8, #0x0
0000000000217de0	mov	x8, sp
0000000000217de4	csel	x22, x9, x8, lt
0000000000217de8	cbz	x21, 0x217e08
0000000000217dec	ldrsb	w8, [x28, #0x37]
0000000000217df0	ldr	x9, [x28, #0x20]
0000000000217df4	cmp	w8, #0x0
0000000000217df8	csel	x1, x9, x20, lt
0000000000217dfc	mov	x0, x22
0000000000217e00	mov	x2, x21
0000000000217e04	bl	0x889694 ; symbol stub for: _memmove
0000000000217e08	mov	w8, #0x27
0000000000217e0c	strh	w8, [x22, x21]
0000000000217e10	ldr	q0, [sp]
0000000000217e14	str	q0, [sp, #0x20]
0000000000217e18	ldr	x8, [sp, #0x10]
0000000000217e1c	str	x8, [sp, #0x30]
; ... (truncated 158 instructions)
```

### `nomToken::OPFuse(nomToken&, std::__1::vector<int, std::__1::allocator<int>>&, std::__1::vector<int, std::__1::allocator<int>>&, std::__1::vector<int, std::__1::allocator<int>>&)`

- **符号原名**：`__ZN8nomToken6OPFuseERS_RNSt3__16vectorIiNS1_9allocatorIiEEEES6_S6_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：398 行

```asm
000000000020b78c	sub	sp, sp, #0x1d0
000000000020b790	stp	x28, x27, [sp, #0x170]
000000000020b794	stp	x26, x25, [sp, #0x180]
000000000020b798	stp	x24, x23, [sp, #0x190]
000000000020b79c	stp	x22, x21, [sp, #0x1a0]
000000000020b7a0	stp	x20, x19, [sp, #0x1b0]
000000000020b7a4	stp	x29, x30, [sp, #0x1c0]
000000000020b7a8	add	x29, sp, #0x1c0
000000000020b7ac	str	x4, [sp, #0x18]
000000000020b7b0	ldp	x9, x8, [x0, #0x128]
000000000020b7b4	subs	x8, x8, x9
000000000020b7b8	b.eq	0x20bc30
000000000020b7bc	mov	x24, x1
000000000020b7c0	ldp	x10, x9, [x1, #0x128]
000000000020b7c4	cmp	x9, x10
000000000020b7c8	b.eq	0x20bc30
000000000020b7cc	mov	x21, x3
000000000020b7d0	mov	x22, x2
000000000020b7d4	ldp	x10, x9, [x2]
000000000020b7d8	sub	x9, x9, x10
000000000020b7dc	ldp	x11, x10, [x3]
000000000020b7e0	sub	x10, x10, x11
000000000020b7e4	cmp	x9, x10
000000000020b7e8	b.ne	0x20bc30
000000000020b7ec	mov	x20, x0
000000000020b7f0	add	x23, x0, #0x48
000000000020b7f4	ldrb	w9, [x24, #0x1d2]
000000000020b7f8	ldrb	w10, [x0, #0x1d2]
000000000020b7fc	orr	w9, w10, w9
000000000020b800	strb	w9, [x0, #0x1d2]
000000000020b804	lsr	x26, x8, #3
000000000020b808	ldr	w8, [x0, #0x38]
000000000020b80c	str	x26, [sp, #0x10]
000000000020b810	cmp	w8, #0x2
000000000020b814	b.lt	0x20b894
000000000020b818	add	x0, sp, #0x38
000000000020b81c	mov	x1, x23
000000000020b820	bl	__ZN10ccMoleculeC1ERKS_
000000000020b824	ldr	w8, [x20, #0x38]
000000000020b828	cmp	w8, #0x2
000000000020b82c	b.lt	0x20b880
000000000020b830	mov	w19, #0x1
000000000020b834	ldp	x9, x8, [x20, #0x128]
000000000020b838	sub	x8, x8, x9
000000000020b83c	lsr	x2, x8, #3
000000000020b840	mov	x0, x20
000000000020b844	mov	x1, x20
000000000020b848	bl	__ZN8nomToken14MergeAromHydroERKS_i
000000000020b84c	add	x1, sp, #0x38
000000000020b850	mov	x0, x23
000000000020b854	mov	w2, #0x0
000000000020b858	mov	x3, #0x0
000000000020b85c	mov	x4, #0x0
000000000020b860	mov	x5, #0x0
000000000020b864	mov	w6, #0x0
000000000020b868	mov	w7, #-0x1
000000000020b86c	bl	__ZN10ccMolecule5MergeERKS_NS_13MoveDirectiveEPNSt3__16vectorIiNS3_9allocatorIiEEEES8_PK5ccSetNS_12MergeOptionsEi
000000000020b870	add	w19, w19, #0x1
000000000020b874	ldr	w8, [x20, #0x38]
000000000020b878	cmp	w19, w8
000000000020b87c	b.lt	0x20b834
000000000020b880	add	x0, sp, #0x38
000000000020b884	bl	__ZN10ccMoleculeD1Ev
000000000020b888	ldp	x9, x8, [x20, #0x128]
000000000020b88c	sub	x8, x8, x9
000000000020b890	lsr	x26, x8, #3
000000000020b894	mov	x0, x20
000000000020b898	mov	x1, x24
000000000020b89c	bl	__ZN8nomToken13MergeMoleculeERS_
000000000020b8a0	ldrsw	x8, [x20, #0x38]
000000000020b8a4	ldr	x10, [sp, #0x18]
000000000020b8a8	ldp	x10, x9, [x10]
000000000020b8ac	sub	x9, x9, x10
000000000020b8b0	cmp	x8, x9, asr #2
000000000020b8b4	b.hi	0x20bcb0
000000000020b8b8	cmp	w8, #0x1
000000000020b8bc	b.lt	0x20bafc
000000000020b8c0	mov	x9, #0x0
000000000020b8c4	mov	w19, #0x0
000000000020b8c8	ldr	x8, [sp, #0x18]
000000000020b8cc	ldr	x8, [x8]
000000000020b8d0	ldr	w24, [x8, x9, lsl #2]
000000000020b8d4	ldr	x8, [sp, #0x10]
000000000020b8d8	mul	w25, w9, w8
000000000020b8dc	add	w8, w24, w19
000000000020b8e0	stp	x9, x8, [sp, #0x20]
000000000020b8e4	sub	w8, w8, #0x1
000000000020b8e8	cmp	w19, w8
000000000020b8ec	b.ge	0x20b9c8
000000000020b8f0	str	w24, [sp, #0xc]
000000000020b8f4	str	x19, [sp, #0x30]
000000000020b8f8	sxtw	x28, w19
000000000020b8fc	sxtw	x27, w8
000000000020b900	mov	x19, x28
000000000020b904	ldr	x8, [x22]
000000000020b908	add	x8, x8, x19, lsl #2
000000000020b90c	ldp	w9, w8, [x8]
000000000020b910	add	w1, w9, w25
000000000020b914	add	w2, w8, w25
000000000020b918	mov	x0, x20
000000000020b91c	bl	__ZNK8nomToken8FindBondEii
000000000020b920	cmn	w0, #0x1
000000000020b924	b.eq	0x20bbb0
000000000020b928	mov	x24, x0
000000000020b92c	tbnz	w0, #0x1f, 0x20b98c
000000000020b930	ldr	x8, [x23]
000000000020b934	ldr	x8, [x8, #0x138]
000000000020b938	mov	x0, x23
000000000020b93c	blr	x8
000000000020b940	cmp	w0, w24
000000000020b944	b.le	0x20b95c
000000000020b948	ldr	x8, [x20, #0x140]
000000000020b94c	ldr	x8, [x8, w24, uxtw #3]
000000000020b950	ldr	w8, [x8, #0x1c]
000000000020b954	cmp	w8, #0x6
000000000020b958	b.eq	0x20b98c
000000000020b95c	ldr	x8, [x23]
000000000020b960	ldr	x8, [x8, #0x138]
000000000020b964	mov	x0, x23
000000000020b968	blr	x8
000000000020b96c	cmp	w0, w24
000000000020b970	b.le	0x20b98c
000000000020b974	ldr	x8, [x20, #0x140]
000000000020b978	ldr	x8, [x8, w24, uxtw #3]
000000000020b97c	mov	w9, #0x6
000000000020b980	str	w9, [x8, #0x1c]
000000000020b984	mov	x0, x23
000000000020b988	bl	__ZN10ccMolecule8ModifiedEv
000000000020b98c	add	x19, x19, #0x1
000000000020b990	cmp	x27, x19
000000000020b994	b.ne	0x20b904
000000000020b998	ldr	x19, [sp, #0x30]
000000000020b99c	ldr	w24, [sp, #0xc]
000000000020b9a0	ldr	x8, [x21]
000000000020b9a4	add	x8, x8, x28, lsl #2
000000000020b9a8	ldp	w9, w8, [x8]
000000000020b9ac	add	w1, w9, w26
000000000020b9b0	add	x28, x28, #0x1
000000000020b9b4	add	w2, w8, w26
000000000020b9b8	mov	x0, x20
000000000020b9bc	bl	__ZN8nomToken9BreakBondEii
000000000020b9c0	cmp	x27, x28
000000000020b9c4	b.ne	0x20b9a0
000000000020b9c8	cmp	w24, #0x1
000000000020b9cc	b.lt	0x20bae4
000000000020b9d0	add	w8, w19, #0x1
000000000020b9d4	sxtw	x24, w8
000000000020b9d8	mov	x8, x19
000000000020b9dc	sxtw	x19, w8
000000000020b9e0	ldr	x8, [sp, #0x28]
000000000020b9e4	sxtw	x8, w8
000000000020b9e8	str	x8, [sp, #0x30]
000000000020b9ec	ldr	x8, [x22]
000000000020b9f0	ldr	w8, [x8, x19, lsl #2]
000000000020b9f4	adds	w27, w8, w25
000000000020b9f8	b.mi	0x20ba24
000000000020b9fc	ldr	x8, [x23]
000000000020ba00	ldr	x8, [x8, #0x130]
000000000020ba04	mov	x0, x23
000000000020ba08	blr	x8
000000000020ba0c	cmp	w0, w27
000000000020ba10	b.le	0x20ba24
000000000020ba14	ldr	x8, [x20, #0x128]
000000000020ba18	ldr	x8, [x8, w27, uxtw #3]
000000000020ba1c	ldr	w27, [x8, #0x14]
000000000020ba20	b	0x20ba28
000000000020ba24	mov	w27, #0x0
000000000020ba28	ldr	x8, [x21]
000000000020ba2c	ldr	w8, [x8, x19, lsl #2]
000000000020ba30	adds	w28, w8, w26
000000000020ba34	b.mi	0x20ba60
000000000020ba38	ldr	x8, [x23]
000000000020ba3c	ldr	x8, [x8, #0x130]
000000000020ba40	mov	x0, x23
000000000020ba44	blr	x8
000000000020ba48	cmp	w0, w28
000000000020ba4c	b.le	0x20ba60
000000000020ba50	ldr	x8, [x20, #0x128]
000000000020ba54	ldr	x8, [x8, w28, uxtw #3]
000000000020ba58	ldr	w8, [x8, #0x14]
000000000020ba5c	b	0x20ba64
000000000020ba60	mov	w8, #0x0
000000000020ba64	cmp	w27, w8
000000000020ba68	b.ne	0x20bb30
000000000020ba6c	ldr	x8, [x22]
000000000020ba70	ldr	w8, [x8, x19, lsl #2]
000000000020ba74	add	w1, w8, w25
000000000020ba78	ldr	x8, [x21]
000000000020ba7c	ldr	w8, [x8, x19, lsl #2]
000000000020ba80	add	w2, w8, w26
000000000020ba84	mov	x0, x20
000000000020ba88	mov	w3, #0x0
000000000020ba8c	bl	__ZN8nomToken9FuseAtomsEiib
000000000020ba90	add	x8, x19, #0x1
000000000020ba94	ldp	x9, x10, [x21]
000000000020ba98	sub	x10, x10, x9
000000000020ba9c	asr	x10, x10, #2
000000000020baa0	cmp	x10, x8
000000000020baa4	b.ls	0x20bad0
000000000020baa8	mov	x11, x24
000000000020baac	ldr	w12, [x9, x11, lsl #2]
000000000020bab0	ldr	w13, [x9, x19, lsl #2]
000000000020bab4	cmp	w12, w13
000000000020bab8	b.le	0x20bac4
000000000020babc	sub	w12, w12, #0x1
000000000020bac0	str	w12, [x9, x11, lsl #2]
000000000020bac4	add	x11, x11, #0x1
000000000020bac8	cmp	x10, x11
000000000020bacc	b.hi	0x20baac
000000000020bad0	add	x24, x24, #0x1
000000000020bad4	mov	x19, x8
000000000020bad8	ldr	x9, [sp, #0x30]
000000000020badc	cmp	x8, x9
000000000020bae0	b.lt	0x20b9ec
000000000020bae4	ldp	x9, x10, [sp, #0x20]
000000000020bae8	add	x9, x9, #0x1
000000000020baec	ldrsw	x8, [x20, #0x38]
000000000020baf0	mov	x19, x10
000000000020baf4	cmp	x9, x8
000000000020baf8	b.lt	0x20b8c8
000000000020bafc	add	x0, x20, #0x260
000000000020bb00	ldp	x9, x8, [x20, #0x128]
000000000020bb04	sub	x8, x8, x9
000000000020bb08	lsr	x1, x8, #3
000000000020bb0c	bl	__ZN5ccSet4FillEi
000000000020bb10	ldp	x29, x30, [sp, #0x1c0]
000000000020bb14	ldp	x20, x19, [sp, #0x1b0]
000000000020bb18	ldp	x22, x21, [sp, #0x1a0]
000000000020bb1c	ldp	x24, x23, [sp, #0x190]
000000000020bb20	ldp	x26, x25, [sp, #0x180]
000000000020bb24	ldp	x28, x27, [sp, #0x170]
000000000020bb28	add	sp, sp, #0x1d0
000000000020bb2c	ret
000000000020bb30	mov	w0, #0x18
000000000020bb34	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
000000000020bb38	mov	x20, x0
000000000020bb3c	adrp	x1, 1810 ; 0x91d000
000000000020bb40	add	x1, x1, #0x21e ; literal pool for: "Contradictory pericyclic definition"
000000000020bb44	sub	x19, x29, #0x70
000000000020bb48	sub	x0, x29, #0x70
000000000020bb4c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000020bb50	ldursb	w8, [x29, #-0x59]
000000000020bb54	ldur	x9, [x29, #-0x70]
000000000020bb58	cmp	w8, #0x0
000000000020bb5c	csel	x1, x9, x19, lt
000000000020bb60	add	x0, sp, #0x38
000000000020bb64	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000020bb68	mov	w21, #0x1
000000000020bb6c	add	x1, sp, #0x38
000000000020bb70	mov	x0, x20
; ... (truncated 148 instructions)
```

### `nomToken::PrepForEsters(nomToken&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN8nomToken13PrepForEstersERS_RKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：397 行

```asm
0000000000213508	sub	sp, sp, #0x140
000000000021350c	stp	x28, x27, [sp, #0xe0]
0000000000213510	stp	x26, x25, [sp, #0xf0]
0000000000213514	stp	x24, x23, [sp, #0x100]
0000000000213518	stp	x22, x21, [sp, #0x110]
000000000021351c	stp	x20, x19, [sp, #0x120]
0000000000213520	stp	x29, x30, [sp, #0x130]
0000000000213524	add	x29, sp, #0x130
0000000000213528	mov	x21, x2
000000000021352c	mov	x19, x1
0000000000213530	mov	x20, x0
0000000000213534	ldrsb	w9, [x2, #0x17]
0000000000213538	and	x8, x9, #0xff
000000000021353c	tbnz	w9, #0x1f, 0x21354c
0000000000213540	cbz	w8, 0x21360c
0000000000213544	mov	x9, x8
0000000000213548	b	0x213554
000000000021354c	ldr	x9, [x21, #0x8]
0000000000213550	cbz	x9, 0x21360c
0000000000213554	cmp	x9, #0x3
0000000000213558	b.hi	0x21360c
000000000021355c	sxtb	w8, w8
0000000000213560	strb	wzr, [sp, #0xa]
0000000000213564	strh	wzr, [sp, #0x8]
0000000000213568	ldr	x9, [x21]
000000000021356c	cmp	w8, #0x0
0000000000213570	csel	x1, x9, x21, lt
0000000000213574	add	x0, sp, #0x8
0000000000213578	bl	0x889b68 ; symbol stub for: _strcpy
000000000021357c	ldrsb	w0, [sp, #0x8]
0000000000213580	bl	0x8893d0 ; symbol stub for: ___toupper
0000000000213584	strb	w0, [sp, #0x8]
0000000000213588	bl	__Z11csGetPTablev
000000000021358c	mov	x22, x0
0000000000213590	add	x0, sp, #0x88
0000000000213594	add	x1, sp, #0x8
0000000000213598	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000021359c	add	x1, sp, #0x88
00000000002135a0	mov	x0, x22
00000000002135a4	bl	__ZNK2cs15csPeriodicTable11GetAtomicNoERKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE
00000000002135a8	mov	x23, x0
00000000002135ac	ldrsb	w8, [sp, #0x9f]
00000000002135b0	tbz	w8, #0x1f, 0x2135bc
00000000002135b4	ldr	x0, [sp, #0x88]
00000000002135b8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002135bc	cmp	w23, #0x8
00000000002135c0	ccmp	w23, #0x10, #0x4, ne
00000000002135c4	mov	w8, #0x22
00000000002135c8	ccmp	w23, w8, #0x4, ne
00000000002135cc	cset	w8, eq
00000000002135d0	cmp	w23, #0x34
00000000002135d4	cset	w9, eq
00000000002135d8	orr	w25, w9, w8
00000000002135dc	b.hi	0x213604
00000000002135e0	mov	w8, w23
00000000002135e4	mov	w9, #0x1
00000000002135e8	lsl	x8, x9, x8
00000000002135ec	mov	x9, #0x100
00000000002135f0	movk	x9, #0x1, lsl #16
00000000002135f4	movk	x9, #0x4, lsl #32
00000000002135f8	movk	x9, #0x10, lsl #48
00000000002135fc	tst	x8, x9
0000000000213600	b.ne	0x21376c
0000000000213604	mov	w23, #0x8
0000000000213608	b	0x21376c
000000000021360c	ldp	x8, x9, [x19, #0x180]
0000000000213610	sub	x10, x9, x8
0000000000213614	cmp	x10, #0x8
0000000000213618	b.ne	0x213630
000000000021361c	cmp	x8, x9
0000000000213620	b.eq	0x213724
0000000000213624	ldr	w22, [x8]
0000000000213628	tbz	w22, #0x1f, 0x213728
000000000021362c	b	0x213750
0000000000213630	add	x0, sp, #0x88
0000000000213634	mov	w1, #-0x1
0000000000213638	bl	__ZN5ccSetC1Ei
000000000021363c	ldp	x23, x8, [x19, #0x180]
0000000000213640	cmp	x23, x8
0000000000213644	b.eq	0x213704
0000000000213648	add	x22, x19, #0x48
000000000021364c	mov	w24, #0x1
0000000000213650	mov	x25, #0x100
0000000000213654	movk	x25, #0x1, lsl #16
0000000000213658	movk	x25, #0x4, lsl #32
000000000021365c	movk	x25, #0x10, lsl #48
0000000000213660	bl	__Z11csGetPTablev
0000000000213664	ldr	w26, [x23]
0000000000213668	tbnz	w26, #0x1f, 0x2136e4
000000000021366c	ldr	x8, [x22]
0000000000213670	ldr	x8, [x8, #0x130]
0000000000213674	mov	x0, x22
0000000000213678	blr	x8
000000000021367c	cmp	w0, w26
0000000000213680	b.le	0x2136e4
0000000000213684	ldr	x8, [x19, #0x128]
0000000000213688	ldr	x8, [x8, x26, lsl #3]
000000000021368c	ldr	w8, [x8, #0x14]
0000000000213690	cmp	w8, #0x34
0000000000213694	lsl	x9, x24, x8
0000000000213698	and	x9, x9, x25
000000000021369c	ccmp	x9, #0x0, #0x4, ls
00000000002136a0	b.eq	0x2136f8
00000000002136a4	ldr	w26, [x23]
00000000002136a8	tbnz	w26, #0x1f, 0x2136d4
00000000002136ac	ldr	x8, [x22]
00000000002136b0	ldr	x8, [x8, #0x130]
00000000002136b4	mov	x0, x22
00000000002136b8	blr	x8
00000000002136bc	cmp	w0, w26
00000000002136c0	b.le	0x2136d4
00000000002136c4	ldr	x8, [x19, #0x128]
00000000002136c8	ldr	x8, [x8, x26, lsl #3]
00000000002136cc	ldr	w1, [x8, #0x14]
00000000002136d0	b	0x2136d8
00000000002136d4	mov	w1, #0x0
00000000002136d8	add	x0, sp, #0x88
00000000002136dc	mov	w2, #0x1
00000000002136e0	bl	__ZN5ccSet6SetMemEib
00000000002136e4	add	x23, x23, #0x8
00000000002136e8	ldr	x8, [x19, #0x188]
00000000002136ec	cmp	x23, x8
00000000002136f0	b.ne	0x213660
00000000002136f4	b	0x213704
00000000002136f8	cmp	w8, #0x54
00000000002136fc	b.eq	0x2136a4
0000000000213700	b	0x2136e4
0000000000213704	ldr	w8, [sp, #0xd8]
0000000000213708	cmn	w8, #0x1
000000000021370c	b.eq	0x21375c
0000000000213710	add	x0, sp, #0x88
0000000000213714	mov	w1, #-0x1
0000000000213718	bl	__ZNK5ccSet7NextMemEi
000000000021371c	mov	x23, x0
0000000000213720	b	0x213760
0000000000213724	mov	w22, #0x0
0000000000213728	mov	x0, x19
000000000021372c	ldr	x8, [x0, #0x48]!
0000000000213730	ldr	x8, [x8, #0x130]
0000000000213734	blr	x8
0000000000213738	cmp	w0, w22
000000000021373c	b.le	0x213750
0000000000213740	ldr	x8, [x19, #0x128]
0000000000213744	ldr	x8, [x8, w22, uxtw #3]
0000000000213748	ldr	w23, [x8, #0x14]
000000000021374c	b	0x213768
0000000000213750	mov	w23, #0x0
0000000000213754	mov	w25, #0x1
0000000000213758	b	0x213774
000000000021375c	mov	w23, #0x8
0000000000213760	add	x0, sp, #0x88
0000000000213764	bl	__ZN5ccSetD1Ev
0000000000213768	mov	w25, #0x1
000000000021376c	cmp	w23, #0x8
0000000000213770	b.eq	0x2137b0
0000000000213774	ldp	x9, x8, [x19, #0x128]
0000000000213778	sub	x8, x8, x9
000000000021377c	lsr	x8, x8, #3
0000000000213780	cmp	w8, #0x1
0000000000213784	b.lt	0x2137b0
0000000000213788	mov	w22, #0x0
000000000021378c	mov	x0, x19
0000000000213790	mov	x1, x22
0000000000213794	bl	__ZN8nomToken17MakeAcidDoubleOxyEi
0000000000213798	add	w22, w22, #0x1
000000000021379c	ldp	x9, x8, [x19, #0x128]
00000000002137a0	sub	x8, x8, x9
00000000002137a4	lsr	x8, x8, #3
00000000002137a8	cmp	w22, w8
00000000002137ac	b.lt	0x21378c
00000000002137b0	ldp	x24, x8, [x19, #0x180]
00000000002137b4	cmp	x24, x8
00000000002137b8	b.eq	0x21381c
00000000002137bc	add	x22, x19, #0x48
00000000002137c0	ldr	w26, [x24]
00000000002137c4	tbnz	w26, #0x1f, 0x2137f0
00000000002137c8	ldr	x8, [x22]
00000000002137cc	ldr	x8, [x8, #0x130]
00000000002137d0	mov	x0, x22
00000000002137d4	blr	x8
00000000002137d8	cmp	w0, w26
00000000002137dc	b.le	0x2137f0
00000000002137e0	ldr	x8, [x19, #0x128]
00000000002137e4	ldr	x8, [x8, x26, lsl #3]
00000000002137e8	ldr	w8, [x8, #0x14]
00000000002137ec	b	0x2137f4
00000000002137f0	mov	w8, #0x0
00000000002137f4	cmp	w8, w23
00000000002137f8	b.eq	0x213810
00000000002137fc	add	x24, x24, #0x8
0000000000213800	ldr	x8, [x19, #0x188]
0000000000213804	cmp	x24, x8
0000000000213808	b.ne	0x2137c0
000000000021380c	b	0x21381c
0000000000213810	ldr	w22, [x24]
0000000000213814	cmn	w22, #0x1
0000000000213818	b.ne	0x2138ac
000000000021381c	add	x8, sp, #0x88
0000000000213820	mov	x0, x19
0000000000213824	mov	w1, #0x0
0000000000213828	bl	__ZNK8nomToken15FindAcidTerminiEb
000000000021382c	add	x0, sp, #0x88
0000000000213830	mov	w1, #-0x1
0000000000213834	bl	__ZNK5ccSet7NextMemEi
0000000000213838	mov	x22, x0
000000000021383c	add	x24, x19, #0x48
0000000000213840	cmn	w22, #0x1
0000000000213844	b.eq	0x213894
0000000000213848	tbnz	w22, #0x1f, 0x213874
000000000021384c	ldr	x8, [x24]
0000000000213850	ldr	x8, [x8, #0x130]
0000000000213854	mov	x0, x24
0000000000213858	blr	x8
000000000021385c	cmp	w0, w22
0000000000213860	b.le	0x213874
0000000000213864	ldr	x8, [x19, #0x128]
0000000000213868	ldr	x8, [x8, w22, uxtw #3]
000000000021386c	ldr	w8, [x8, #0x14]
0000000000213870	b	0x213878
0000000000213874	mov	w8, #0x0
0000000000213878	cmp	w8, w23
000000000021387c	b.eq	0x2138a4
0000000000213880	add	x0, sp, #0x88
0000000000213884	mov	x1, x22
0000000000213888	bl	__ZNK5ccSet7NextMemEi
000000000021388c	mov	x22, x0
0000000000213890	b	0x213840
0000000000213894	add	x0, sp, #0x88
0000000000213898	bl	__ZN5ccSetD1Ev
000000000021389c	mov	w19, #0x0
00000000002138a0	b	0x213aa8
00000000002138a4	add	x0, sp, #0x88
00000000002138a8	bl	__ZN5ccSetD1Ev
00000000002138ac	add	x8, x20, #0x180
00000000002138b0	add	x9, sp, #0x60
00000000002138b4	add	x0, x9, #0x8
00000000002138b8	stp	x8, xzr, [sp, #0x60]
00000000002138bc	stp	xzr, xzr, [sp, #0x70]
00000000002138c0	ldp	x1, x2, [x20, #0x180]
00000000002138c4	sub	x8, x2, x1
00000000002138c8	asr	x3, x8, #3
00000000002138cc	bl	__ZNSt3__16vectorINS_4pairIisEENS_9allocatorIS2_EEE16__init_with_sizeB8ue170006IPS2_S7_EEvT_T0_m
00000000002138d0	mov	w8, #0x1
00000000002138d4	strb	w8, [sp, #0x80]
00000000002138d8	ldp	x8, x9, [x20, #0x180]
00000000002138dc	cmp	x8, x9
00000000002138e0	b.eq	0x2138e8
00000000002138e4	str	x8, [x20, #0x188]
00000000002138e8	add	x8, sp, #0x88
00000000002138ec	mov	x0, x20
; ... (truncated 147 instructions)
```

### `nomToken::TryToDoThio(nomToken&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, int)`

- **符号原名**：`__ZN8nomToken11TryToDoThioERS_RKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：390 行

```asm
0000000000211f04	sub	sp, sp, #0xb0
0000000000211f08	stp	x26, x25, [sp, #0x60]
0000000000211f0c	stp	x24, x23, [sp, #0x70]
0000000000211f10	stp	x22, x21, [sp, #0x80]
0000000000211f14	stp	x20, x19, [sp, #0x90]
0000000000211f18	stp	x29, x30, [sp, #0xa0]
0000000000211f1c	add	x29, sp, #0xa0
0000000000211f20	mov	x20, x1
0000000000211f24	mov	x19, x0
0000000000211f28	ldrb	w8, [x2, #0x17]
0000000000211f2c	sxtb	w9, w8
0000000000211f30	ldr	x10, [x2, #0x8]
0000000000211f34	cmp	w9, #0x0
0000000000211f38	csel	x8, x10, x8, lt
0000000000211f3c	cbz	x8, 0x212034
0000000000211f40	mov	x0, x19
0000000000211f44	mov	x1, x2
0000000000211f48	mov	w2, #0x0
0000000000211f4c	mov	w3, #0x0
0000000000211f50	mov	x4, #0x0
0000000000211f54	bl	__ZNK8nomToken15LocantToAtomNumERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEbbPb
0000000000211f58	mov	x22, x0
0000000000211f5c	tbnz	w0, #0x1f, 0x211fb8
0000000000211f60	mov	x21, x19
0000000000211f64	ldr	x8, [x21, #0x48]!
0000000000211f68	ldr	x8, [x8, #0x130]
0000000000211f6c	mov	x0, x21
0000000000211f70	blr	x8
0000000000211f74	cmp	w0, w22
0000000000211f78	b.le	0x211fb8
0000000000211f7c	ldr	x8, [x19, #0x128]
0000000000211f80	ldr	x8, [x8, w22, uxtw #3]
0000000000211f84	ldr	w8, [x8, #0x14]
0000000000211f88	cmp	w8, #0x8
0000000000211f8c	b.ne	0x211fb8
0000000000211f90	mov	x0, x20
0000000000211f94	ldr	x8, [x0, #0x48]!
0000000000211f98	ldr	x8, [x8, #0x130]
0000000000211f9c	blr	x8
0000000000211fa0	cmp	w0, #0x1
0000000000211fa4	b.lt	0x21233c
0000000000211fa8	ldr	x8, [x20, #0x128]
0000000000211fac	ldr	x8, [x8]
0000000000211fb0	ldr	w23, [x8, #0x14]
0000000000211fb4	b	0x212340
0000000000211fb8	mov	x0, x19
0000000000211fbc	mov	x1, x22
0000000000211fc0	mov	w2, #0x8
0000000000211fc4	mov	w3, #0x1
0000000000211fc8	mov	w4, #0x2
0000000000211fcc	mov	w5, #-0x1
0000000000211fd0	bl	__ZNK8nomToken19HasAttachedAtomtypeEiiiii
0000000000211fd4	mov	x21, x0
0000000000211fd8	cmn	w0, #0x1
0000000000211fdc	b.ne	0x212008
0000000000211fe0	mov	x0, x19
0000000000211fe4	mov	x1, x22
0000000000211fe8	mov	w2, #0x8
0000000000211fec	mov	w3, #0x2
0000000000211ff0	mov	w4, #0x1
0000000000211ff4	mov	w5, #-0x1
0000000000211ff8	bl	__ZNK8nomToken19HasAttachedAtomtypeEiiiii
0000000000211ffc	mov	x21, x0
0000000000212000	cmn	w0, #0x1
0000000000212004	b.eq	0x212318
0000000000212008	mov	x0, x20
000000000021200c	ldr	x8, [x0, #0x48]!
0000000000212010	ldr	x8, [x8, #0x130]
0000000000212014	blr	x8
0000000000212018	cmp	w0, #0x1
000000000021201c	b.lt	0x212134
0000000000212020	ldr	x8, [x20, #0x128]
0000000000212024	ldr	x8, [x8]
0000000000212028	ldr	w23, [x8, #0x14]
000000000021202c	tbz	w21, #0x1f, 0x21213c
0000000000212030	b	0x21216c
0000000000212034	mov	x22, x3
0000000000212038	add	x0, sp, #0x8
000000000021203c	mov	w1, #-0x1
0000000000212040	bl	__ZN5ccSetC1Ei
0000000000212044	add	x23, x19, #0x260
0000000000212048	mov	x0, x23
000000000021204c	mov	w1, #-0x1
0000000000212050	bl	__ZNK5ccSet7NextMemEi
0000000000212054	mov	x24, x0
0000000000212058	add	x21, x19, #0x48
000000000021205c	cmn	w24, #0x1
0000000000212060	b.eq	0x2120b8
0000000000212064	tbnz	w24, #0x1f, 0x2120a4
0000000000212068	ldr	x8, [x21]
000000000021206c	ldr	x8, [x8, #0x130]
0000000000212070	mov	x0, x21
0000000000212074	blr	x8
0000000000212078	cmp	w0, w24
000000000021207c	b.le	0x2120a4
0000000000212080	ldr	x8, [x19, #0x128]
0000000000212084	ldr	x8, [x8, w24, uxtw #3]
0000000000212088	ldr	w8, [x8, #0x14]
000000000021208c	cmp	w8, #0x8
0000000000212090	b.ne	0x2120a4
0000000000212094	add	x0, sp, #0x8
0000000000212098	mov	x1, x24
000000000021209c	mov	w2, #0x1
00000000002120a0	bl	__ZN5ccSet6SetMemEib
00000000002120a4	mov	x0, x23
00000000002120a8	mov	x1, x24
00000000002120ac	bl	__ZNK5ccSet7NextMemEi
00000000002120b0	mov	x24, x0
00000000002120b4	b	0x21205c
00000000002120b8	ldr	w8, [sp, #0x58]
00000000002120bc	cmn	w8, #0x1
00000000002120c0	b.ne	0x212240
00000000002120c4	add	x24, x19, #0x2b8
00000000002120c8	mov	x0, x24
00000000002120cc	mov	w1, #-0x1
00000000002120d0	bl	__ZNK5ccSet7NextMemEi
00000000002120d4	mov	x25, x0
00000000002120d8	cmn	w25, #0x1
00000000002120dc	b.eq	0x212174
00000000002120e0	tbnz	w25, #0x1f, 0x212120
00000000002120e4	ldr	x8, [x21]
00000000002120e8	ldr	x8, [x8, #0x130]
00000000002120ec	mov	x0, x21
00000000002120f0	blr	x8
00000000002120f4	cmp	w0, w25
00000000002120f8	b.le	0x212120
00000000002120fc	ldr	x8, [x19, #0x128]
0000000000212100	ldr	x8, [x8, w25, uxtw #3]
0000000000212104	ldr	w8, [x8, #0x14]
0000000000212108	cmp	w8, #0x8
000000000021210c	b.ne	0x212120
0000000000212110	add	x0, sp, #0x8
0000000000212114	mov	x1, x25
0000000000212118	mov	w2, #0x1
000000000021211c	bl	__ZN5ccSet6SetMemEib
0000000000212120	mov	x0, x24
0000000000212124	mov	x1, x25
0000000000212128	bl	__ZNK5ccSet7NextMemEi
000000000021212c	mov	x25, x0
0000000000212130	b	0x2120d8
0000000000212134	mov	w23, #0x0
0000000000212138	tbnz	w21, #0x1f, 0x21216c
000000000021213c	add	x22, x19, #0x48
0000000000212140	ldr	x8, [x22]
0000000000212144	ldr	x8, [x8, #0x130]
0000000000212148	mov	x0, x22
000000000021214c	blr	x8
0000000000212150	cmp	w0, w21
0000000000212154	b.le	0x21216c
0000000000212158	ldr	x8, [x19, #0x128]
000000000021215c	ldr	x8, [x8, w21, uxtw #3]
0000000000212160	str	w23, [x8, #0x14]
0000000000212164	mov	x0, x22
0000000000212168	bl	__ZN10ccMolecule8ModifiedEv
000000000021216c	mov	x22, x21
0000000000212170	b	0x212370
0000000000212174	ldr	w8, [sp, #0x58]
0000000000212178	cmn	w8, #0x1
000000000021217c	b.ne	0x212240
0000000000212180	ldr	w25, [x19, #0x2b4]
0000000000212184	tbz	w25, #0x1f, 0x212198
0000000000212188	mov	x0, x23
000000000021218c	bl	__ZNK5ccSet14CountTotalBitsEv
0000000000212190	mov	x25, x0
0000000000212194	str	w0, [x19, #0x2b4]
0000000000212198	ldr	w0, [x19, #0x30c]
000000000021219c	tbz	w0, #0x1f, 0x2121ac
00000000002121a0	mov	x0, x24
00000000002121a4	bl	__ZNK5ccSet14CountTotalBitsEv
00000000002121a8	str	w0, [x19, #0x30c]
00000000002121ac	ldp	x9, x8, [x19, #0x128]
00000000002121b0	sub	x8, x8, x9
00000000002121b4	lsr	x8, x8, #3
00000000002121b8	add	w9, w0, w25
00000000002121bc	cmp	w9, w8
00000000002121c0	ccmp	w8, #0x1, #0x8, lt
00000000002121c4	b.lt	0x212240
00000000002121c8	mov	x25, #0x0
00000000002121cc	mov	x0, x23
00000000002121d0	mov	x1, x25
00000000002121d4	bl	__ZNK5ccSet5IsMemEi
00000000002121d8	tbnz	w0, #0x0, 0x212228
00000000002121dc	mov	x0, x24
00000000002121e0	mov	x1, x25
00000000002121e4	bl	__ZNK5ccSet5IsMemEi
00000000002121e8	tbnz	w0, #0x0, 0x212228
00000000002121ec	ldr	x8, [x21]
00000000002121f0	ldr	x8, [x8, #0x130]
00000000002121f4	mov	x0, x21
00000000002121f8	blr	x8
00000000002121fc	cmp	x25, w0, sxtw
0000000000212200	b.ge	0x212228
0000000000212204	ldr	x8, [x19, #0x128]
0000000000212208	ldr	x8, [x8, x25, lsl #3]
000000000021220c	ldr	w8, [x8, #0x14]
0000000000212210	cmp	w8, #0x8
0000000000212214	b.ne	0x212228
0000000000212218	add	x0, sp, #0x8
000000000021221c	mov	x1, x25
0000000000212220	mov	w2, #0x1
0000000000212224	bl	__ZN5ccSet6SetMemEib
0000000000212228	add	x25, x25, #0x1
000000000021222c	ldp	x9, x8, [x19, #0x128]
0000000000212230	sub	x8, x8, x9
0000000000212234	lsr	x8, x8, #3
0000000000212238	cmp	x25, w8, sxtw
000000000021223c	b.lt	0x2121cc
0000000000212240	ldr	w0, [sp, #0x5c]
0000000000212244	tbz	w0, #0x1f, 0x212254
0000000000212248	add	x0, sp, #0x8
000000000021224c	bl	__ZNK5ccSet14CountTotalBitsEv
0000000000212250	str	w0, [sp, #0x5c]
0000000000212254	ldr	w8, [sp, #0x58]
0000000000212258	cmp	w0, w22
000000000021225c	ccmn	w8, #0x1, #0x4, ge
0000000000212260	b.ne	0x212274
0000000000212264	add	x0, sp, #0x8
0000000000212268	bl	__ZN5ccSetD1Ev
000000000021226c	mov	w22, #-0x1
0000000000212270	b	0x2124ac
0000000000212274	tbz	w0, #0x1f, 0x212284
0000000000212278	add	x0, sp, #0x8
000000000021227c	bl	__ZNK5ccSet14CountTotalBitsEv
0000000000212280	str	w0, [sp, #0x5c]
0000000000212284	cmp	w0, w22
0000000000212288	csel	w2, w0, w22, lt
000000000021228c	add	x1, sp, #0x8
0000000000212290	mov	x0, x19
0000000000212294	mov	w3, #0x0
0000000000212298	bl	__ZN8nomToken18AtomsAreEquivalentERK5ccSetii
000000000021229c	tbnz	w0, #0x0, 0x2122a8
00000000002122a0	mov	w8, #0x1
00000000002122a4	strb	w8, [x19, #0x1d2]
00000000002122a8	add	x0, sp, #0x8
00000000002122ac	mov	w1, #-0x1
00000000002122b0	bl	__ZNK5ccSet7NextMemEi
00000000002122b4	mov	x22, x0
00000000002122b8	mov	x0, x20
00000000002122bc	ldr	x8, [x0, #0x48]!
00000000002122c0	ldr	x8, [x8, #0x130]
00000000002122c4	blr	x8
00000000002122c8	cmp	w0, #0x1
00000000002122cc	b.lt	0x212320
00000000002122d0	ldr	x8, [x20, #0x128]
00000000002122d4	ldr	x8, [x8]
00000000002122d8	ldr	w23, [x8, #0x14]
00000000002122dc	tbnz	w22, #0x1f, 0x212328
00000000002122e0	ldr	x8, [x21]
00000000002122e4	ldr	x8, [x8, #0x130]
00000000002122e8	mov	x0, x21
; ... (truncated 140 instructions)
```

### `nomToken::FindAttachmentCandidate(int const&, int, int, nomToken*)`

- **符号原名**：`__ZN8nomToken23FindAttachmentCandidateERKiiiPS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：381 行

```asm
0000000000201c50	sub	sp, sp, #0x90
0000000000201c54	stp	x28, x27, [sp, #0x30]
0000000000201c58	stp	x26, x25, [sp, #0x40]
0000000000201c5c	stp	x24, x23, [sp, #0x50]
0000000000201c60	stp	x22, x21, [sp, #0x60]
0000000000201c64	stp	x20, x19, [sp, #0x70]
0000000000201c68	stp	x29, x30, [sp, #0x80]
0000000000201c6c	add	x29, sp, #0x80
0000000000201c70	mov	x20, x4
0000000000201c74	mov	x19, x3
0000000000201c78	str	w2, [sp, #0x28]
0000000000201c7c	mov	x21, x1
0000000000201c80	mov	x23, x0
0000000000201c84	add	x24, x0, #0x48
0000000000201c88	add	x25, x0, #0x260
0000000000201c8c	add	x26, x4, #0x48
0000000000201c90	add	x8, x0, #0x2b8
0000000000201c94	str	x8, [sp, #0x20]
0000000000201c98	ldp	x9, x8, [x0, #0x128]
0000000000201c9c	mov	w10, #-0x1
0000000000201ca0	sub	x8, x8, x9
0000000000201ca4	lsr	x8, x8, #3
0000000000201ca8	cmp	w19, w8
0000000000201cac	ccmp	w19, w10, #0x4, lt
0000000000201cb0	csel	w22, w19, w8, ne
0000000000201cb4	cmp	w22, #0x1
0000000000201cb8	b.lt	0x202214
0000000000201cbc	ldr	x8, [x23]
0000000000201cc0	ldr	x8, [x8, #0x30]
0000000000201cc4	mov	x0, x23
0000000000201cc8	blr	x8
0000000000201ccc	cmp	w0, #0x0
0000000000201cd0	ldr	w8, [sp, #0x28]
0000000000201cd4	ccmp	w22, w8, #0x4, ne
0000000000201cd8	b.le	0x201d40
0000000000201cdc	ldr	w28, [sp, #0x28]
0000000000201ce0	mov	x0, x25
0000000000201ce4	mov	x1, x28
0000000000201ce8	bl	__ZNK5ccSet5IsMemEi
0000000000201cec	cbz	w0, 0x201d34
0000000000201cf0	tbnz	w28, #0x1f, 0x201d34
0000000000201cf4	ldr	x8, [x24]
0000000000201cf8	ldr	x8, [x8, #0x130]
0000000000201cfc	mov	x0, x24
0000000000201d00	blr	x8
0000000000201d04	cmp	w0, w28
0000000000201d08	b.le	0x201d34
0000000000201d0c	ldr	x8, [x23, #0x128]
0000000000201d10	ldr	x8, [x8, w28, uxtw #3]
0000000000201d14	ldr	w8, [x8, #0x30]
0000000000201d18	cbz	w8, 0x201d34
0000000000201d1c	mov	x0, x23
0000000000201d20	mov	x1, x21
0000000000201d24	mov	x2, x28
0000000000201d28	mov	w3, #0x0
0000000000201d2c	bl	__ZN8nomToken13CanAcceptBondERKiib
0000000000201d30	tbnz	w0, #0x0, 0x202220
0000000000201d34	add	w28, w28, #0x1
0000000000201d38	cmp	w22, w28
0000000000201d3c	b.ne	0x201ce0
0000000000201d40	str	w19, [sp, #0xc]
0000000000201d44	cbz	x20, 0x201da8
0000000000201d48	ldr	x8, [x20]
0000000000201d4c	ldr	x8, [x8, #0x20]
0000000000201d50	mov	x0, x20
0000000000201d54	blr	x8
0000000000201d58	cmp	w0, #0x1
0000000000201d5c	b.lt	0x201da8
0000000000201d60	bl	__Z11csGetPTablev
0000000000201d64	ldp	x8, x9, [x20, #0x198]
0000000000201d68	cmp	x8, x9
0000000000201d6c	b.eq	0x201d7c
0000000000201d70	ldr	w19, [x8]
0000000000201d74	tbz	w19, #0x1f, 0x201d80
0000000000201d78	b	0x201da8
0000000000201d7c	mov	x19, #0x0
0000000000201d80	ldr	x8, [x26]
0000000000201d84	ldr	x8, [x8, #0x130]
0000000000201d88	mov	x0, x26
0000000000201d8c	blr	x8
0000000000201d90	cmp	w0, w19
0000000000201d94	b.le	0x201da8
0000000000201d98	ldr	x8, [x20, #0x128]
0000000000201d9c	ldr	x8, [x8, x19, lsl #3]
0000000000201da0	ldr	w8, [x8, #0x14]
0000000000201da4	tbnz	w8, #0x0, 0x202084
0000000000201da8	mov	w8, #0x6
0000000000201dac	stp	x26, x20, [sp, #0x10]
0000000000201db0	cmp	x20, #0x0
0000000000201db4	ccmp	w8, #0x6, #0x4, ne
0000000000201db8	cset	w19, ne
0000000000201dbc	mov	w26, #-0x1
0000000000201dc0	mov	w8, #0x1
0000000000201dc4	mov	w28, #-0x1
0000000000201dc8	mov	x27, x8
0000000000201dcc	ldr	w20, [sp, #0x28]
0000000000201dd0	cmp	w22, w20
0000000000201dd4	b.le	0x201ed8
0000000000201dd8	mov	x0, x25
0000000000201ddc	mov	x1, x20
0000000000201de0	bl	__ZNK5ccSet5IsMemEi
0000000000201de4	cbz	w0, 0x201ebc
0000000000201de8	mov	x0, x23
0000000000201dec	mov	x1, x21
0000000000201df0	mov	x2, x20
0000000000201df4	mov	w3, #0x0
0000000000201df8	bl	__ZN8nomToken13CanAcceptBondERKiib
0000000000201dfc	cbz	w0, 0x201ebc
0000000000201e00	cbz	w27, 0x201e20
0000000000201e04	mov	x0, x23
0000000000201e08	mov	x1, x20
0000000000201e0c	mov	w2, #0x0
0000000000201e10	mov	w3, #0x0
0000000000201e14	bl	__ZNK8nomToken12FreeValencesEibb
0000000000201e18	cmp	w0, #0x1
0000000000201e1c	b.lt	0x201ebc
0000000000201e20	ldr	w8, [x21]
0000000000201e24	cmp	w8, #0x2
0000000000201e28	b.lt	0x201e5c
0000000000201e2c	mov	x0, x23
0000000000201e30	mov	x1, x20
0000000000201e34	bl	__ZNK8nomToken12IsLikeSulfurEi
0000000000201e38	cbz	w0, 0x201e5c
0000000000201e3c	mov	x0, x23
0000000000201e40	mov	x1, x20
0000000000201e44	bl	__ZNK8nomToken17TotalNumHydrogensEi
0000000000201e48	cmp	w0, #0x1
0000000000201e4c	b.gt	0x201e5c
0000000000201e50	cmn	w26, #0x1
0000000000201e54	csel	w26, w20, w26, eq
0000000000201e58	b	0x201ebc
0000000000201e5c	cbz	w19, 0x20221c
0000000000201e60	bl	__Z11csGetPTablev
0000000000201e64	tbnz	w20, #0x1f, 0x20221c
0000000000201e68	ldr	x8, [x24]
0000000000201e6c	ldr	x8, [x8, #0x130]
0000000000201e70	mov	x0, x24
0000000000201e74	blr	x8
0000000000201e78	cmp	w0, w20
0000000000201e7c	b.le	0x20221c
0000000000201e80	ldr	x8, [x23, #0x128]
0000000000201e84	ldr	x8, [x8, w20, uxtw #3]
0000000000201e88	ldr	w8, [x8, #0x14]
0000000000201e8c	cmp	w8, #0x34
0000000000201e90	mov	w9, #0x1
0000000000201e94	lsl	x9, x9, x8
0000000000201e98	mov	x10, #0x100
0000000000201e9c	movk	x10, #0x1, lsl #16
0000000000201ea0	movk	x10, #0x4, lsl #32
0000000000201ea4	movk	x10, #0x10, lsl #48
0000000000201ea8	and	x9, x9, x10
0000000000201eac	ccmp	x9, #0x0, #0x4, ls
0000000000201eb0	b.eq	0x201ecc
0000000000201eb4	cmn	w28, #0x1
0000000000201eb8	csel	w28, w20, w28, eq
0000000000201ebc	add	w20, w20, #0x1
0000000000201ec0	cmp	w22, w20
0000000000201ec4	b.ne	0x201dd8
0000000000201ec8	b	0x201ed8
0000000000201ecc	cmp	w8, #0x54
0000000000201ed0	b.eq	0x201eb4
0000000000201ed4	b	0x20221c
0000000000201ed8	sub	w8, w27, #0x1
0000000000201edc	cbnz	w27, 0x201dc8
0000000000201ee0	cmn	w28, #0x1
0000000000201ee4	ldr	w27, [sp, #0xc]
0000000000201ee8	ldr	x19, [sp, #0x20]
0000000000201eec	b.ne	0x202220
0000000000201ef0	mov	x28, x26
0000000000201ef4	cmn	w26, #0x1
0000000000201ef8	b.ne	0x202220
0000000000201efc	ldr	w28, [sp, #0x28]
0000000000201f00	mov	w8, #-0x1
0000000000201f04	cmp	w22, w28
0000000000201f08	b.le	0x2020b8
0000000000201f0c	str	w8, [sp, #0x8]
0000000000201f10	ldp	x26, x20, [sp, #0x10]
0000000000201f14	mov	x0, x19
0000000000201f18	mov	x1, x28
0000000000201f1c	bl	__ZNK5ccSet5IsMemEi
0000000000201f20	cbz	w0, 0x202058
0000000000201f24	mov	x0, x23
0000000000201f28	mov	x1, x21
0000000000201f2c	mov	x2, x28
0000000000201f30	mov	w3, #0x0
0000000000201f34	bl	__ZN8nomToken13CanAcceptBondERKiib
0000000000201f38	cbz	w0, 0x202058
0000000000201f3c	ldr	w8, [x21]
0000000000201f40	cmp	w8, #0x2
0000000000201f44	b.lt	0x201f80
0000000000201f48	mov	x0, x23
0000000000201f4c	mov	x1, x28
0000000000201f50	bl	__ZNK8nomToken12IsLikeSulfurEi
0000000000201f54	cbz	w0, 0x201f80
0000000000201f58	mov	x0, x23
0000000000201f5c	mov	x1, x28
0000000000201f60	bl	__ZNK8nomToken17TotalNumHydrogensEi
0000000000201f64	cmp	w0, #0x1
0000000000201f68	b.gt	0x201f80
0000000000201f6c	ldr	w8, [sp, #0x8]
0000000000201f70	cmn	w8, #0x1
0000000000201f74	csel	w8, w28, w8, eq
0000000000201f78	str	w8, [sp, #0x8]
0000000000201f7c	b	0x202058
0000000000201f80	cbz	x20, 0x202220
0000000000201f84	ldp	x8, x9, [x20, #0x198]
0000000000201f88	cmp	x8, x9
0000000000201f8c	b.eq	0x202220
0000000000201f90	bl	__Z11csGetPTablev
0000000000201f94	ldp	x8, x9, [x20, #0x198]
0000000000201f98	cmp	x8, x9
0000000000201f9c	b.eq	0x201fac
0000000000201fa0	ldr	w19, [x8]
0000000000201fa4	tbz	w19, #0x1f, 0x201fb0
0000000000201fa8	b	0x202220
0000000000201fac	mov	x19, #0x0
0000000000201fb0	ldr	x8, [x26]
0000000000201fb4	ldr	x8, [x8, #0x130]
0000000000201fb8	mov	x0, x26
0000000000201fbc	blr	x8
0000000000201fc0	cmp	w0, w19
0000000000201fc4	b.le	0x202220
0000000000201fc8	ldr	x8, [x20, #0x128]
0000000000201fcc	ldr	x8, [x8, x19, lsl #3]
0000000000201fd0	ldr	w8, [x8, #0x14]
0000000000201fd4	tbz	w8, #0x0, 0x202220
0000000000201fd8	cmp	w8, #0x35
0000000000201fdc	mov	w9, #0x1
0000000000201fe0	lsl	x9, x9, x8
0000000000201fe4	mov	x10, #0x200
0000000000201fe8	movk	x10, #0x2, lsl #16
0000000000201fec	movk	x10, #0x8, lsl #32
0000000000201ff0	movk	x10, #0x20, lsl #48
0000000000201ff4	and	x9, x9, x10
0000000000201ff8	ccmp	x9, #0x0, #0x4, ls
0000000000201ffc	b.eq	0x202068
0000000000202000	bl	__Z11csGetPTablev
0000000000202004	tbnz	w28, #0x1f, 0x202220
0000000000202008	ldr	x8, [x24]
000000000020200c	ldr	x8, [x8, #0x130]
0000000000202010	mov	x0, x24
0000000000202014	blr	x8
0000000000202018	cmp	w0, w28
000000000020201c	b.le	0x202220
0000000000202020	ldr	x8, [x23, #0x128]
0000000000202024	ldr	x8, [x8, w28, uxtw #3]
0000000000202028	ldr	w8, [x8, #0x14]
000000000020202c	cmp	w8, #0x34
0000000000202030	b.hi	0x202074
0000000000202034	mov	w9, #0x1
; ... (truncated 131 instructions)
```

### `nomToken::NukeBareHydrogens()`

- **符号原名**：`__ZN8nomToken17NukeBareHydrogensEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：380 行

```asm
0000000000214348	sub	sp, sp, #0xf0
000000000021434c	stp	x28, x27, [sp, #0x90]
0000000000214350	stp	x26, x25, [sp, #0xa0]
0000000000214354	stp	x24, x23, [sp, #0xb0]
0000000000214358	stp	x22, x21, [sp, #0xc0]
000000000021435c	stp	x20, x19, [sp, #0xd0]
0000000000214360	stp	x29, x30, [sp, #0xe0]
0000000000214364	add	x29, sp, #0xe0
0000000000214368	mov	x19, x0
000000000021436c	add	x0, sp, #0x28
0000000000214370	mov	w1, #-0x1
0000000000214374	bl	__ZN5ccSetC1Ei
0000000000214378	ldp	x9, x8, [x19, #0x128]
000000000021437c	sub	x8, x8, x9
0000000000214380	lsr	x20, x8, #3
0000000000214384	cmp	w20, #0x1
0000000000214388	b.lt	0x2145b0
000000000021438c	add	x21, x19, #0x48
0000000000214390	mov	w25, #0x1
0000000000214394	mov	x27, #0xc3e0
0000000000214398	movk	x27, #0x3, lsl #16
000000000021439c	movk	x27, #0x38, lsl #48
00000000002143a0	mov	x28, x20
00000000002143a4	sub	w20, w20, #0x1
00000000002143a8	mov	x0, x19
00000000002143ac	mov	x1, x20
00000000002143b0	bl	__ZNK8nomToken14IsBareHydrogenEi
00000000002143b4	cbz	w0, 0x214584
00000000002143b8	mov	x0, x19
00000000002143bc	mov	x1, x20
00000000002143c0	mov	w2, #0x0
00000000002143c4	bl	__ZNK8nomToken5AatchEii
00000000002143c8	mov	x22, x0
00000000002143cc	mov	w23, #0x0
00000000002143d0	mov	w26, #0x0
00000000002143d4	mov	x0, x19
00000000002143d8	mov	x1, x22
00000000002143dc	bl	__ZNK8nomToken5NatchEi
00000000002143e0	cmp	w23, w0
00000000002143e4	b.ge	0x214440
00000000002143e8	mov	x0, x19
00000000002143ec	mov	x1, x22
00000000002143f0	mov	x2, x23
00000000002143f4	bl	__ZNK8nomToken5AatchEii
00000000002143f8	mov	x24, x0
00000000002143fc	tbnz	w0, #0x1f, 0x214434
0000000000214400	ldr	x8, [x21]
0000000000214404	ldr	x8, [x8, #0x130]
0000000000214408	mov	x0, x21
000000000021440c	blr	x8
0000000000214410	cmp	w0, w24
0000000000214414	b.le	0x214434
0000000000214418	ldr	x8, [x19, #0x128]
000000000021441c	ldr	x8, [x8, w24, uxtw #3]
0000000000214420	ldr	w8, [x8, #0x14]
0000000000214424	cmp	w8, #0x1
0000000000214428	cset	w8, ne
000000000021442c	orr	w26, w8, w26
0000000000214430	b	0x214438
0000000000214434	mov	w26, #0x1
0000000000214438	add	w23, w23, #0x1
000000000021443c	b	0x2143d4
0000000000214440	cmp	w22, #0x0
0000000000214444	cset	w8, ge
0000000000214448	and	w8, w26, w8
000000000021444c	tbz	w8, #0x0, 0x214584
0000000000214450	ldr	x8, [x21]
0000000000214454	ldr	x8, [x8, #0x130]
0000000000214458	mov	x0, x21
000000000021445c	blr	x8
0000000000214460	cmp	w0, w22
0000000000214464	b.le	0x214584
0000000000214468	ldr	x8, [x19, #0x128]
000000000021446c	ldr	x8, [x8, w22, uxtw #3]
0000000000214470	ldr	w8, [x8, #0x14]
0000000000214474	and	w9, w8, #0xfffffffc
0000000000214478	cmp	w9, #0x20
000000000021447c	b.eq	0x214494
0000000000214480	cmp	w8, #0x35
0000000000214484	b.hi	0x214584
0000000000214488	lsl	x9, x25, x8
000000000021448c	tst	x9, x27
0000000000214490	b.eq	0x214590
0000000000214494	mov	x0, x19
0000000000214498	mov	x1, x22
000000000021449c	bl	__ZNK8nomToken14NumRingsOfAtomEi
00000000002144a0	cmp	w0, #0x2
00000000002144a4	b.lt	0x2144dc
00000000002144a8	mov	x0, x21
00000000002144ac	bl	__ZNK10ccMolecule14GetValenceInfoEv
00000000002144b0	mov	w8, w22
00000000002144b4	ldr	x9, [x0, #0x30]
00000000002144b8	ldr	w9, [x9, x8, lsl #2]
00000000002144bc	ldr	x10, [x0, #0x60]
00000000002144c0	ldrb	w10, [x10, x8]
00000000002144c4	add	w9, w9, w10, lsr #4
00000000002144c8	ldr	x10, [x0, #0x48]
00000000002144cc	ldr	w8, [x10, x8, lsl #2]
00000000002144d0	lsl	w8, w8, #16
00000000002144d4	cmp	w9, w8, asr #24
00000000002144d8	b.eq	0x214584
00000000002144dc	add	x0, sp, #0x28
00000000002144e0	mov	x1, x20
00000000002144e4	mov	w2, #0x1
00000000002144e8	bl	__ZN5ccSet6SetMemEib
00000000002144ec	mov	x0, x19
00000000002144f0	mov	x1, x20
00000000002144f4	mov	w2, #0x0
00000000002144f8	bl	__ZNK8nomToken5BatchEii
00000000002144fc	ldr	x8, [x19, #0x140]
0000000000214500	ldr	x8, [x8, w0, sxtw #3]
0000000000214504	cbz	x8, 0x214584
0000000000214508	ldr	w8, [x8, #0x20]
000000000021450c	cmp	w8, #0x6
0000000000214510	lsl	w8, w25, w8
0000000000214514	mov	w9, #0x46
0000000000214518	and	w8, w8, w9
000000000021451c	ccmp	w8, #0x0, #0x4, ls
0000000000214520	b.eq	0x214584
0000000000214524	mov	x0, x19
0000000000214528	mov	x1, x20
000000000021452c	mov	w2, #0x0
0000000000214530	bl	__ZNK8nomToken5AatchEii
0000000000214534	mov	x22, x0
0000000000214538	mov	x0, x21
000000000021453c	bl	__ZNK10ccMolecule18GetGraphicalStereoEv
0000000000214540	mov	x23, x0
0000000000214544	mov	x0, x19
0000000000214548	mov	x1, x20
000000000021454c	mov	w2, #0x0
0000000000214550	bl	__ZNK8nomToken5AatchEii
0000000000214554	tbnz	w0, #0x1f, 0x214574
0000000000214558	mov	w8, w0
000000000021455c	ldp	x9, x10, [x23, #0x8]
0000000000214560	sub	x10, x10, x9
0000000000214564	cmp	x8, x10, asr #2
0000000000214568	b.hs	0x214574
000000000021456c	ldr	w2, [x9, x8, lsl #2]
0000000000214570	b	0x214578
0000000000214574	mov	w2, #0x4
0000000000214578	mov	x0, x19
000000000021457c	mov	x1, x22
0000000000214580	bl	__ZN8nomToken13SetAtomStereoEi14ccStereoCodeNG
0000000000214584	cmp	w28, #0x1
0000000000214588	b.gt	0x2143a0
000000000021458c	b	0x2145b0
0000000000214590	cmp	x8, #0x32
0000000000214594	b.ne	0x214584
0000000000214598	mov	x0, x19
000000000021459c	mov	x1, x22
00000000002145a0	bl	__ZNK8nomToken5NatchEi
00000000002145a4	cmp	w0, #0x5
00000000002145a8	b.ge	0x214494
00000000002145ac	b	0x214584
00000000002145b0	ldr	w8, [sp, #0x78]
00000000002145b4	cmn	w8, #0x1
00000000002145b8	b.eq	0x2148b0
00000000002145bc	add	x8, sp, #0x10
00000000002145c0	stp	xzr, xzr, [sp, #0x18]
00000000002145c4	add	x24, x8, #0x8
00000000002145c8	str	x24, [sp, #0x10]
00000000002145cc	add	x0, sp, #0x28
00000000002145d0	mov	w1, #-0x1
00000000002145d4	bl	__ZNK5ccSet7NextMemEi
00000000002145d8	mov	x20, x0
00000000002145dc	add	x23, sp, #0xc
00000000002145e0	adrp	x21, 1936 ; 0x9a4000
00000000002145e4	ldr	x21, [x21, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000002145e8	cmn	w20, #0x1
00000000002145ec	b.eq	0x21467c
00000000002145f0	mov	x0, x19
00000000002145f4	mov	x1, x20
00000000002145f8	mov	w2, #0x0
00000000002145fc	bl	__ZNK8nomToken5AatchEii
0000000000214600	mov	x1, x0
0000000000214604	str	w1, [sp, #0xc]
0000000000214608	mov	x0, x19
000000000021460c	bl	__ZNK8nomToken13HasAtomStereoEi
0000000000214610	cbz	w0, 0x214638
0000000000214614	ldr	w1, [sp, #0xc]
0000000000214618	mov	x0, x19
000000000021461c	bl	__ZNK8nomToken5NatchEi
0000000000214620	cmp	w0, #0x3
0000000000214624	b.gt	0x214638
0000000000214628	ldr	w1, [sp, #0xc]
000000000021462c	mov	x0, x19
0000000000214630	mov	w2, #0x0
0000000000214634	bl	__ZN8nomToken13SetAtomStereoEi14ccStereoCodeNG
0000000000214638	ldr	w1, [sp, #0xc]
000000000021463c	mov	x0, x19
0000000000214640	bl	__ZNK8nomToken17TotalNumHydrogensEi
0000000000214644	mov	x22, x0
0000000000214648	stur	x23, [x29, #-0x58]
000000000021464c	add	x0, sp, #0x10
0000000000214650	add	x1, sp, #0xc
0000000000214654	sub	x3, x29, #0x58
0000000000214658	sub	x4, x29, #0x60
000000000021465c	mov	x2, x21
0000000000214660	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
0000000000214664	str	w22, [x0, #0x20]
0000000000214668	add	x0, sp, #0x28
000000000021466c	mov	x1, x20
0000000000214670	bl	__ZNK5ccSet7NextMemEi
0000000000214674	mov	x20, x0
0000000000214678	b	0x2145e8
000000000021467c	add	x0, sp, #0x28
0000000000214680	bl	__ZNK5ccSet7LastMemEv
0000000000214684	mov	x20, x0
0000000000214688	cmn	w20, #0x1
000000000021468c	b.eq	0x2146b4
0000000000214690	mov	x0, x19
0000000000214694	mov	x1, x20
0000000000214698	mov	w2, #0x0
000000000021469c	bl	__ZN8nomToken10DeleteAtomEib
00000000002146a0	add	x0, sp, #0x28
00000000002146a4	mov	x1, x20
00000000002146a8	bl	__ZNK5ccSet7PrevMemEi
00000000002146ac	mov	x20, x0
00000000002146b0	b	0x214688
00000000002146b4	add	x20, x19, #0x48
00000000002146b8	mov	x0, x20
00000000002146bc	bl	__ZN10ccMolecule8ModifiedEv
00000000002146c0	ldr	x25, [sp, #0x10]
00000000002146c4	cmp	x25, x24
00000000002146c8	b.eq	0x214848
00000000002146cc	ldr	w21, [x25, #0x1c]
00000000002146d0	add	x0, sp, #0x28
00000000002146d4	mov	w1, #-0x1
00000000002146d8	bl	__ZNK5ccSet7NextMemEi
00000000002146dc	mov	x1, x0
00000000002146e0	cmn	w1, #0x1
00000000002146e4	b.eq	0x214708
00000000002146e8	ldr	w8, [x25, #0x1c]
00000000002146ec	cmp	w1, w8
00000000002146f0	cset	w8, lt
00000000002146f4	sub	w21, w21, w8
00000000002146f8	add	x0, sp, #0x28
00000000002146fc	bl	__ZNK5ccSet7NextMemEi
0000000000214700	mov	x1, x0
0000000000214704	b	0x2146e0
0000000000214708	mov	x0, x19
000000000021470c	mov	x1, x21
0000000000214710	bl	__ZNK8nomToken17TotalNumHydrogensEi
0000000000214714	mov	x22, x0
0000000000214718	mov	w26, w21
000000000021471c	ldr	w8, [x25, #0x20]
0000000000214720	cmp	w22, w8
0000000000214724	b.ge	0x214810
0000000000214728	mov	x0, x19
000000000021472c	mov	x1, x21
; ... (truncated 130 instructions)
```

### `nomToken::AtomsAreEquivalent(ccSet const&, int, int)`

- **符号原名**：`__ZN8nomToken18AtomsAreEquivalentERK5ccSetii`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：375 行

```asm
00000000006cd61c	sub	sp, sp, #0x1e0
00000000006cd620	stp	x28, x27, [sp, #0x190]
00000000006cd624	stp	x24, x23, [sp, #0x1a0]
00000000006cd628	stp	x22, x21, [sp, #0x1b0]
00000000006cd62c	stp	x20, x19, [sp, #0x1c0]
00000000006cd630	stp	x29, x30, [sp, #0x1d0]
00000000006cd634	add	x29, sp, #0x1d0
00000000006cd638	mov	x22, x3
00000000006cd63c	mov	x21, x2
00000000006cd640	mov	x19, x1
00000000006cd644	mov	x20, x0
00000000006cd648	ldr	w0, [x1, #0x54]
00000000006cd64c	tbz	w0, #0x1f, 0x6cd65c
00000000006cd650	mov	x0, x19
00000000006cd654	bl	__ZNK5ccSet14CountTotalBitsEv
00000000006cd658	str	w0, [x19, #0x54]
00000000006cd65c	cmp	w0, #0x1
00000000006cd660	b.eq	0x6cd748
00000000006cd664	cmp	w22, #0x1
00000000006cd668	b.lt	0x6cd6c4
00000000006cd66c	mov	x0, x19
00000000006cd670	mov	w1, #-0x1
00000000006cd674	bl	__ZNK5ccSet7NextMemEi
00000000006cd678	cmn	w0, #0x1
00000000006cd67c	b.eq	0x6cd6c4
00000000006cd680	mov	x23, x0
00000000006cd684	mov	x0, x20
00000000006cd688	mov	x1, x23
00000000006cd68c	mov	w2, #0x1
00000000006cd690	mov	w3, #0x1
00000000006cd694	bl	__ZNK8nomToken12FreeValencesEibb
00000000006cd698	sdiv	w8, w0, w22
00000000006cd69c	cmp	w8, #0x1
00000000006cd6a0	cset	w24, gt
00000000006cd6a4	b.gt	0x6cd6c8
00000000006cd6a8	mov	x0, x19
00000000006cd6ac	mov	x1, x23
00000000006cd6b0	bl	__ZNK5ccSet7NextMemEi
00000000006cd6b4	mov	x23, x0
00000000006cd6b8	cmn	w0, #0x1
00000000006cd6bc	b.ne	0x6cd684
00000000006cd6c0	b	0x6cd6c8
00000000006cd6c4	mov	w24, #0x0
00000000006cd6c8	ldr	w0, [x19, #0x54]
00000000006cd6cc	tbz	w0, #0x1f, 0x6cd6dc
00000000006cd6d0	mov	x0, x19
00000000006cd6d4	bl	__ZNK5ccSet14CountTotalBitsEv
00000000006cd6d8	str	w0, [x19, #0x54]
00000000006cd6dc	cmp	w0, w21
00000000006cd6e0	cset	w8, eq
00000000006cd6e4	bic	w8, w8, w24
00000000006cd6e8	tbnz	w8, #0x0, 0x6cd748
00000000006cd6ec	cmp	w21, #0x2
00000000006cd6f0	b.lt	0x6cd750
00000000006cd6f4	tbz	w0, #0x1f, 0x6cd704
00000000006cd6f8	mov	x0, x19
00000000006cd6fc	bl	__ZNK5ccSet14CountTotalBitsEv
00000000006cd700	str	w0, [x19, #0x54]
00000000006cd704	add	w8, w21, #0x1
00000000006cd708	cmp	w0, w8
00000000006cd70c	cset	w8, eq
00000000006cd710	bic	w8, w8, w24
00000000006cd714	tbnz	w8, #0x0, 0x6cd750
00000000006cd718	cmp	w21, #0x2
00000000006cd71c	b.ne	0x6cd740
00000000006cd720	tbz	w0, #0x1f, 0x6cd730
00000000006cd724	mov	x0, x19
00000000006cd728	bl	__ZNK5ccSet14CountTotalBitsEv
00000000006cd72c	str	w0, [x19, #0x54]
00000000006cd730	cmp	w0, #0x4
00000000006cd734	cset	w8, ne
00000000006cd738	orr	w8, w24, w8
00000000006cd73c	tbz	w8, #0x0, 0x6cd750
00000000006cd740	mov	w19, #0x0
00000000006cd744	b	0x6cd89c
00000000006cd748	mov	w19, #0x1
00000000006cd74c	b	0x6cd89c
00000000006cd750	add	x8, sp, #0x78
00000000006cd754	mov	x0, x20
00000000006cd758	bl	__ZN8nomToken34GetAtomColorsConsideringAttachOutsEv
00000000006cd75c	add	x20, x20, #0x48
00000000006cd760	str	wzr, [sp, #0xb0]
00000000006cd764	add	x0, sp, #0x58
00000000006cd768	add	x2, sp, #0xb0
00000000006cd76c	add	x6, sp, #0x78
00000000006cd770	mov	x1, x20
00000000006cd774	mov	x3, #0x0
00000000006cd778	mov	x4, #0x0
00000000006cd77c	mov	w5, #0x0
00000000006cd780	mov	x7, #0x0
00000000006cd784	bl	__ZN10ccSymmetryC1ERK10ccMoleculeRKjPK5ccSetS7_tPK10ccSetArraySA_
00000000006cd788	add	x0, sp, #0x58
00000000006cd78c	mov	w1, #0x0
00000000006cd790	bl	__ZNK10ccSymmetry8PerceiveEb
00000000006cd794	mov	x0, sp
00000000006cd798	mov	w1, #-0x1
00000000006cd79c	bl	__ZN5ccSetC1Ei
00000000006cd7a0	mov	x0, x19
00000000006cd7a4	mov	w1, #-0x1
00000000006cd7a8	bl	__ZNK5ccSet7NextMemEi
00000000006cd7ac	mov	x22, x0
00000000006cd7b0	cmn	w22, #0x1
00000000006cd7b4	b.eq	0x6cd7e8
00000000006cd7b8	add	x0, sp, #0x58
00000000006cd7bc	mov	x1, x22
00000000006cd7c0	bl	__ZNK10ccSymmetry16AtomsOrbitNumberEi
00000000006cd7c4	mov	x1, x0
00000000006cd7c8	mov	x0, sp
00000000006cd7cc	mov	w2, #0x1
00000000006cd7d0	bl	__ZN5ccSet6SetMemEib
00000000006cd7d4	mov	x0, x19
00000000006cd7d8	mov	x1, x22
00000000006cd7dc	bl	__ZNK5ccSet7NextMemEi
00000000006cd7e0	mov	x22, x0
00000000006cd7e4	b	0x6cd7b0
00000000006cd7e8	cmp	w21, #0x2
00000000006cd7ec	b.ne	0x6cd868
00000000006cd7f0	ldr	w0, [x19, #0x54]
00000000006cd7f4	tbz	w0, #0x1f, 0x6cd804
00000000006cd7f8	mov	x0, x19
00000000006cd7fc	bl	__ZNK5ccSet14CountTotalBitsEv
00000000006cd800	str	w0, [x19, #0x54]
00000000006cd804	cmp	w0, #0x4
00000000006cd808	b.ne	0x6cd868
00000000006cd80c	sub	x1, x29, #0x44
00000000006cd810	sub	x2, x29, #0x48
00000000006cd814	sub	x3, x29, #0x4c
00000000006cd818	sub	x4, x29, #0x50
00000000006cd81c	mov	x0, x19
00000000006cd820	bl	__ZNK5ccSet8Bits1234ERiS0_S0_S0_
00000000006cd824	stp	xzr, xzr, [x29, #-0x68]
00000000006cd828	stur	xzr, [x29, #-0x58]
00000000006cd82c	mov	x0, x20
00000000006cd830	mov	w1, #0x20
00000000006cd834	mov	w2, #0x10
00000000006cd838	mov	w3, #0x0
00000000006cd83c	mov	x4, #0x0
00000000006cd840	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
00000000006cd844	ldp	w2, w1, [x29, #-0x48]
00000000006cd848	sub	x3, x29, #0x68
00000000006cd84c	mov	x4, #0x0
00000000006cd850	bl	__ZNK5ccAdj11FindPath_AAEiiRNSt3__16vectorIiNS0_9allocatorIiEEEEPK5ccSet
00000000006cd854	ldp	x1, x2, [x29, #-0x68]
00000000006cd858	sub	x8, x2, x1
00000000006cd85c	tbnz	w8, #0x2, 0x6cd8bc
00000000006cd860	mov	w19, #0x0
00000000006cd864	b	0x6cdb20
00000000006cd868	ldr	w0, [sp, #0x54]
00000000006cd86c	tbz	w0, #0x1f, 0x6cd87c
00000000006cd870	mov	x0, sp
00000000006cd874	bl	__ZNK5ccSet14CountTotalBitsEv
00000000006cd878	str	w0, [sp, #0x54]
00000000006cd87c	cmp	w0, #0x1
00000000006cd880	cset	w19, eq
00000000006cd884	mov	x0, sp
00000000006cd888	bl	__ZN5ccSetD1Ev
00000000006cd88c	add	x0, sp, #0x58
00000000006cd890	bl	__ZN10ccSymmetryD1Ev
00000000006cd894	add	x0, sp, #0x78
00000000006cd898	bl	__ZN10ccSetArrayD1Ev
00000000006cd89c	mov	x0, x19
00000000006cd8a0	ldp	x29, x30, [sp, #0x1d0]
00000000006cd8a4	ldp	x20, x19, [sp, #0x1c0]
00000000006cd8a8	ldp	x22, x21, [sp, #0x1b0]
00000000006cd8ac	ldp	x24, x23, [sp, #0x1a0]
00000000006cd8b0	ldp	x28, x27, [sp, #0x190]
00000000006cd8b4	add	sp, sp, #0x1e0
00000000006cd8b8	ret
00000000006cd8bc	stp	xzr, xzr, [x29, #-0x90]
00000000006cd8c0	asr	x3, x8, #2
00000000006cd8c4	stur	xzr, [x29, #-0x98]
00000000006cd8c8	sub	x0, x29, #0x98
00000000006cd8cc	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE16__init_with_sizeB8ue170006IPiS5_EEvT_T0_m
00000000006cd8d0	sub	x8, x29, #0x80
00000000006cd8d4	add	x0, sp, #0x58
00000000006cd8d8	sub	x1, x29, #0x98
00000000006cd8dc	bl	__ZL19AtomPathToOrbitPathRK10ccSymmetryNSt3__16vectorIiNS2_9allocatorIiEEEE
00000000006cd8e0	ldur	x0, [x29, #-0x98]
00000000006cd8e4	cbz	x0, 0x6cd8f0
00000000006cd8e8	stur	x0, [x29, #-0x90]
00000000006cd8ec	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006cd8f0	ldp	x0, x8, [x29, #-0x80]
00000000006cd8f4	sub	x9, x8, x0
00000000006cd8f8	cmp	x9, #0x8
00000000006cd8fc	b.lo	0x6cd93c
00000000006cd900	mov	x8, #0x0
00000000006cd904	asr	x10, x9, #2
00000000006cd908	lsr	x9, x10, #1
00000000006cd90c	cmp	x9, #0x1
00000000006cd910	csinc	x9, x9, xzr, hi
00000000006cd914	lsl	x10, x10, #2
00000000006cd918	sub	x10, x10, #0x4
00000000006cd91c	ldr	w11, [x0, x8, lsl #2]
00000000006cd920	ldr	w12, [x0, x10]
00000000006cd924	cmp	w11, w12
00000000006cd928	b.ne	0x6cdb10
00000000006cd92c	add	x8, x8, #0x1
00000000006cd930	sub	x10, x10, #0x4
00000000006cd934	cmp	x9, x8
00000000006cd938	b.ne	0x6cd91c
00000000006cd93c	stp	xzr, xzr, [x29, #-0xb0]
00000000006cd940	stur	xzr, [x29, #-0xa0]
00000000006cd944	mov	x0, x20
00000000006cd948	mov	w1, #0x20
00000000006cd94c	mov	w2, #0x10
00000000006cd950	mov	w3, #0x0
00000000006cd954	mov	x4, #0x0
00000000006cd958	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
00000000006cd95c	ldp	w2, w1, [x29, #-0x50]
00000000006cd960	sub	x3, x29, #0xb0
00000000006cd964	mov	x4, #0x0
00000000006cd968	bl	__ZNK5ccAdj11FindPath_AAEiiRNSt3__16vectorIiNS0_9allocatorIiEEEEPK5ccSet
00000000006cd96c	stp	xzr, xzr, [x29, #-0xc0]
00000000006cd970	stur	xzr, [x29, #-0xc8]
00000000006cd974	ldp	x1, x2, [x29, #-0xb0]
00000000006cd978	sub	x8, x2, x1
00000000006cd97c	asr	x3, x8, #2
00000000006cd980	sub	x0, x29, #0xc8
00000000006cd984	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE16__init_with_sizeB8ue170006IPiS5_EEvT_T0_m
00000000006cd988	add	x8, sp, #0xb0
00000000006cd98c	add	x0, sp, #0x58
00000000006cd990	sub	x1, x29, #0xc8
00000000006cd994	bl	__ZL19AtomPathToOrbitPathRK10ccSymmetryNSt3__16vectorIiNS2_9allocatorIiEEEE
00000000006cd998	ldp	x0, x8, [x29, #-0x80]
00000000006cd99c	sub	x2, x8, x0
00000000006cd9a0	ldp	x19, x8, [sp, #0xb0]
00000000006cd9a4	sub	x8, x8, x19
00000000006cd9a8	cmp	x2, x8
00000000006cd9ac	b.ne	0x6cd9c4
00000000006cd9b0	mov	x1, x19
00000000006cd9b4	bl	0x88967c ; symbol stub for: _memcmp
00000000006cd9b8	cmp	w0, #0x0
00000000006cd9bc	cset	w20, ne
00000000006cd9c0	b	0x6cd9c8
00000000006cd9c4	mov	w20, #0x1
00000000006cd9c8	cbz	x19, 0x6cd9d8
00000000006cd9cc	str	x19, [sp, #0xb8]
00000000006cd9d0	mov	x0, x19
00000000006cd9d4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006cd9d8	ldur	x0, [x29, #-0xc8]
00000000006cd9dc	cbz	x0, 0x6cd9e8
00000000006cd9e0	stur	x0, [x29, #-0xc0]
00000000006cd9e4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006cd9e8	tbnz	w20, #0x0, 0x6cdaf0
00000000006cd9ec	ldp	x9, x8, [x29, #-0x68]
00000000006cd9f0	sub	x8, x8, x9
00000000006cd9f4	asr	x10, x8, #1
00000000006cd9f8	and	x10, x10, #0xfffffffffffffffc
00000000006cd9fc	ldr	w9, [x9, x10]
00000000006cda00	ldp	x11, x10, [x29, #-0xb0]
; ... (truncated 125 instructions)
```

### `nomToken::ClearLocants(bool, bool)`

- **符号原名**：`__ZN8nomToken12ClearLocantsEbb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：373 行

```asm
000000000020b064	sub	sp, sp, #0xb0
000000000020b068	stp	x26, x25, [sp, #0x60]
000000000020b06c	stp	x24, x23, [sp, #0x70]
000000000020b070	stp	x22, x21, [sp, #0x80]
000000000020b074	stp	x20, x19, [sp, #0x90]
000000000020b078	stp	x29, x30, [sp, #0xa0]
000000000020b07c	add	x29, sp, #0xa0
000000000020b080	mov	x20, x2
000000000020b084	mov	x23, x1
000000000020b088	mov	x22, x0
000000000020b08c	add	x8, sp, #0x38
000000000020b090	stp	xzr, xzr, [sp, #0x40]
000000000020b094	add	x19, x8, #0x8
000000000020b098	str	x19, [sp, #0x38]
000000000020b09c	adrp	x1, 1802 ; 0x915000
000000000020b0a0	add	x1, x1, #0x4ee ; literal pool for: "a-t"
000000000020b0a4	add	x0, sp, #0x20
000000000020b0a8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000020b0ac	add	x21, x22, #0x168
000000000020b0b0	add	x1, sp, #0x20
000000000020b0b4	mov	x0, x21
000000000020b0b8	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEiEENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE4findIS7_EENS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEERKT_
000000000020b0bc	mov	x24, x0
000000000020b0c0	add	x25, x22, #0x170
000000000020b0c4	ldrsb	w8, [sp, #0x37]
000000000020b0c8	tbz	w8, #0x1f, 0x20b0d4
000000000020b0cc	ldr	x0, [sp, #0x20]
000000000020b0d0	bl	0x889280 ; symbol stub for: __ZdlPv
000000000020b0d4	cmp	x25, x24
000000000020b0d8	b.eq	0x20b16c
000000000020b0dc	adrp	x1, 1802 ; 0x915000
000000000020b0e0	add	x1, x1, #0x4ee ; literal pool for: "a-t"
000000000020b0e4	add	x24, sp, #0x20
000000000020b0e8	add	x0, sp, #0x20
000000000020b0ec	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000020b0f0	str	x24, [sp, #0x8]
000000000020b0f4	adrp	x2, 1945 ; 0x9a4000
000000000020b0f8	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000020b0fc	add	x1, sp, #0x20
000000000020b100	add	x3, sp, #0x8
000000000020b104	sub	x4, x29, #0x48
000000000020b108	mov	x0, x21
000000000020b10c	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEiEENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE25__emplace_unique_key_argsIS7_JRKNS_21piecewise_construct_tENS_5tupleIJOS7_EEENSJ_IJEEEEEENS_4pairINS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
000000000020b110	ldr	w24, [x0, #0x38]
000000000020b114	adrp	x1, 1802 ; 0x915000
000000000020b118	add	x1, x1, #0x4ee ; literal pool for: "a-t"
000000000020b11c	add	x26, sp, #0x8
000000000020b120	add	x0, sp, #0x8
000000000020b124	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000020b128	stur	x26, [x29, #-0x48]
000000000020b12c	adrp	x2, 1945 ; 0x9a4000
000000000020b130	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000020b134	add	x0, sp, #0x38
000000000020b138	add	x1, sp, #0x8
000000000020b13c	sub	x3, x29, #0x48
000000000020b140	add	x4, sp, #0x50
000000000020b144	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEiEENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE25__emplace_unique_key_argsIS7_JRKNS_21piecewise_construct_tENS_5tupleIJOS7_EEENSJ_IJEEEEEENS_4pairINS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
000000000020b148	str	w24, [x0, #0x38]
000000000020b14c	ldrsb	w8, [sp, #0x1f]
000000000020b150	tbz	w8, #0x1f, 0x20b15c
000000000020b154	ldr	x0, [sp, #0x8]
000000000020b158	bl	0x889280 ; symbol stub for: __ZdlPv
000000000020b15c	ldrsb	w8, [sp, #0x37]
000000000020b160	tbz	w8, #0x1f, 0x20b16c
000000000020b164	ldr	x0, [sp, #0x20]
000000000020b168	bl	0x889280 ; symbol stub for: __ZdlPv
000000000020b16c	adrp	x1, 1809 ; 0x91c000
000000000020b170	add	x1, x1, #0xfe4 ; literal pool for: "a-b"
000000000020b174	add	x0, sp, #0x20
000000000020b178	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000020b17c	add	x1, sp, #0x20
000000000020b180	mov	x0, x21
000000000020b184	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEiEENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE4findIS7_EENS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEERKT_
000000000020b188	mov	x24, x0
000000000020b18c	ldrsb	w8, [sp, #0x37]
000000000020b190	tbz	w8, #0x1f, 0x20b19c
000000000020b194	ldr	x0, [sp, #0x20]
000000000020b198	bl	0x889280 ; symbol stub for: __ZdlPv
000000000020b19c	cmp	x25, x24
000000000020b1a0	b.eq	0x20b234
000000000020b1a4	adrp	x1, 1809 ; 0x91c000
000000000020b1a8	add	x1, x1, #0xfe4 ; literal pool for: "a-b"
000000000020b1ac	add	x24, sp, #0x20
000000000020b1b0	add	x0, sp, #0x20
000000000020b1b4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000020b1b8	str	x24, [sp, #0x8]
000000000020b1bc	adrp	x2, 1945 ; 0x9a4000
000000000020b1c0	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000020b1c4	add	x1, sp, #0x20
000000000020b1c8	add	x3, sp, #0x8
000000000020b1cc	sub	x4, x29, #0x48
000000000020b1d0	mov	x0, x21
000000000020b1d4	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEiEENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE25__emplace_unique_key_argsIS7_JRKNS_21piecewise_construct_tENS_5tupleIJOS7_EEENSJ_IJEEEEEENS_4pairINS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
000000000020b1d8	ldr	w24, [x0, #0x38]
000000000020b1dc	adrp	x1, 1809 ; 0x91c000
000000000020b1e0	add	x1, x1, #0xfe4 ; literal pool for: "a-b"
000000000020b1e4	add	x26, sp, #0x8
000000000020b1e8	add	x0, sp, #0x8
000000000020b1ec	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000020b1f0	stur	x26, [x29, #-0x48]
000000000020b1f4	adrp	x2, 1945 ; 0x9a4000
000000000020b1f8	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000020b1fc	add	x0, sp, #0x38
000000000020b200	add	x1, sp, #0x8
000000000020b204	sub	x3, x29, #0x48
000000000020b208	add	x4, sp, #0x50
000000000020b20c	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEiEENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE25__emplace_unique_key_argsIS7_JRKNS_21piecewise_construct_tENS_5tupleIJOS7_EEENSJ_IJEEEEEENS_4pairINS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
000000000020b210	str	w24, [x0, #0x38]
000000000020b214	ldrsb	w8, [sp, #0x1f]
000000000020b218	tbz	w8, #0x1f, 0x20b224
000000000020b21c	ldr	x0, [sp, #0x8]
000000000020b220	bl	0x889280 ; symbol stub for: __ZdlPv
000000000020b224	ldrsb	w8, [sp, #0x37]
000000000020b228	tbz	w8, #0x1f, 0x20b234
000000000020b22c	ldr	x0, [sp, #0x20]
000000000020b230	bl	0x889280 ; symbol stub for: __ZdlPv
000000000020b234	adrp	x1, 1809 ; 0x91c000
000000000020b238	add	x1, x1, #0xfe8 ; literal pool for: "a-l"
000000000020b23c	add	x0, sp, #0x20
000000000020b240	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000020b244	add	x1, sp, #0x20
000000000020b248	mov	x0, x21
000000000020b24c	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEiEENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE4findIS7_EENS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEERKT_
000000000020b250	mov	x24, x0
000000000020b254	ldrsb	w8, [sp, #0x37]
000000000020b258	tbz	w8, #0x1f, 0x20b264
000000000020b25c	ldr	x0, [sp, #0x20]
000000000020b260	bl	0x889280 ; symbol stub for: __ZdlPv
000000000020b264	cmp	x25, x24
000000000020b268	b.eq	0x20b2fc
000000000020b26c	adrp	x1, 1809 ; 0x91c000
000000000020b270	add	x1, x1, #0xfe8 ; literal pool for: "a-l"
000000000020b274	add	x24, sp, #0x20
000000000020b278	add	x0, sp, #0x20
000000000020b27c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000020b280	str	x24, [sp, #0x8]
000000000020b284	adrp	x2, 1945 ; 0x9a4000
000000000020b288	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000020b28c	add	x1, sp, #0x20
000000000020b290	add	x3, sp, #0x8
000000000020b294	sub	x4, x29, #0x48
000000000020b298	mov	x0, x21
000000000020b29c	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEiEENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE25__emplace_unique_key_argsIS7_JRKNS_21piecewise_construct_tENS_5tupleIJOS7_EEENSJ_IJEEEEEENS_4pairINS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
000000000020b2a0	ldr	w24, [x0, #0x38]
000000000020b2a4	adrp	x1, 1809 ; 0x91c000
000000000020b2a8	add	x1, x1, #0xfe8 ; literal pool for: "a-l"
000000000020b2ac	add	x26, sp, #0x8
000000000020b2b0	add	x0, sp, #0x8
000000000020b2b4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000020b2b8	stur	x26, [x29, #-0x48]
000000000020b2bc	adrp	x2, 1945 ; 0x9a4000
000000000020b2c0	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000020b2c4	add	x0, sp, #0x38
000000000020b2c8	add	x1, sp, #0x8
000000000020b2cc	sub	x3, x29, #0x48
000000000020b2d0	add	x4, sp, #0x50
000000000020b2d4	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEiEENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE25__emplace_unique_key_argsIS7_JRKNS_21piecewise_construct_tENS_5tupleIJOS7_EEENSJ_IJEEEEEENS_4pairINS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
000000000020b2d8	str	w24, [x0, #0x38]
000000000020b2dc	ldrsb	w8, [sp, #0x1f]
000000000020b2e0	tbz	w8, #0x1f, 0x20b2ec
000000000020b2e4	ldr	x0, [sp, #0x8]
000000000020b2e8	bl	0x889280 ; symbol stub for: __ZdlPv
000000000020b2ec	ldrsb	w8, [sp, #0x37]
000000000020b2f0	tbz	w8, #0x1f, 0x20b2fc
000000000020b2f4	ldr	x0, [sp, #0x20]
000000000020b2f8	bl	0x889280 ; symbol stub for: __ZdlPv
000000000020b2fc	adrp	x1, 1809 ; 0x91c000
000000000020b300	add	x1, x1, #0xfec ; literal pool for: "a-r"
000000000020b304	add	x0, sp, #0x20
000000000020b308	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000020b30c	add	x1, sp, #0x20
000000000020b310	mov	x0, x21
000000000020b314	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEiEENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE4findIS7_EENS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEERKT_
000000000020b318	mov	x24, x0
000000000020b31c	ldrsb	w8, [sp, #0x37]
000000000020b320	tbz	w8, #0x1f, 0x20b32c
000000000020b324	ldr	x0, [sp, #0x20]
000000000020b328	bl	0x889280 ; symbol stub for: __ZdlPv
000000000020b32c	cmp	x25, x24
000000000020b330	b.eq	0x20b3c4
000000000020b334	adrp	x1, 1809 ; 0x91c000
000000000020b338	add	x1, x1, #0xfec ; literal pool for: "a-r"
000000000020b33c	add	x24, sp, #0x20
000000000020b340	add	x0, sp, #0x20
000000000020b344	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000020b348	str	x24, [sp, #0x8]
000000000020b34c	adrp	x2, 1945 ; 0x9a4000
000000000020b350	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000020b354	add	x1, sp, #0x20
000000000020b358	add	x3, sp, #0x8
000000000020b35c	sub	x4, x29, #0x48
000000000020b360	mov	x0, x21
000000000020b364	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEiEENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE25__emplace_unique_key_argsIS7_JRKNS_21piecewise_construct_tENS_5tupleIJOS7_EEENSJ_IJEEEEEENS_4pairINS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
000000000020b368	ldr	w24, [x0, #0x38]
000000000020b36c	adrp	x1, 1809 ; 0x91c000
000000000020b370	add	x1, x1, #0xfec ; literal pool for: "a-r"
000000000020b374	add	x26, sp, #0x8
000000000020b378	add	x0, sp, #0x8
000000000020b37c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000020b380	stur	x26, [x29, #-0x48]
000000000020b384	adrp	x2, 1945 ; 0x9a4000
000000000020b388	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000020b38c	add	x0, sp, #0x38
000000000020b390	add	x1, sp, #0x8
000000000020b394	sub	x3, x29, #0x48
000000000020b398	add	x4, sp, #0x50
000000000020b39c	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEiEENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE25__emplace_unique_key_argsIS7_JRKNS_21piecewise_construct_tENS_5tupleIJOS7_EEENSJ_IJEEEEEENS_4pairINS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
000000000020b3a0	str	w24, [x0, #0x38]
000000000020b3a4	ldrsb	w8, [sp, #0x1f]
000000000020b3a8	tbz	w8, #0x1f, 0x20b3b4
000000000020b3ac	ldr	x0, [sp, #0x8]
000000000020b3b0	bl	0x889280 ; symbol stub for: __ZdlPv
000000000020b3b4	ldrsb	w8, [sp, #0x37]
000000000020b3b8	tbz	w8, #0x1f, 0x20b3c4
000000000020b3bc	ldr	x0, [sp, #0x20]
000000000020b3c0	bl	0x889280 ; symbol stub for: __ZdlPv
000000000020b3c4	adrp	x1, 1810 ; 0x91d000
000000000020b3c8	add	x1, x1, #0x3f6 ; literal pool for: "prefhydro"
000000000020b3cc	add	x0, sp, #0x20
000000000020b3d0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000020b3d4	add	x1, sp, #0x20
000000000020b3d8	mov	x0, x21
000000000020b3dc	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEiEENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE4findIS7_EENS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEERKT_
000000000020b3e0	mov	x24, x0
000000000020b3e4	ldrsb	w8, [sp, #0x37]
000000000020b3e8	tbz	w8, #0x1f, 0x20b3f4
000000000020b3ec	ldr	x0, [sp, #0x20]
000000000020b3f0	bl	0x889280 ; symbol stub for: __ZdlPv
000000000020b3f4	cmp	x25, x24
000000000020b3f8	b.eq	0x20b484
000000000020b3fc	adrp	x1, 1810 ; 0x91d000
000000000020b400	add	x1, x1, #0x3f6 ; literal pool for: "prefhydro"
000000000020b404	add	x24, sp, #0x20
000000000020b408	add	x0, sp, #0x20
000000000020b40c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000020b410	str	x24, [sp, #0x8]
000000000020b414	adrp	x2, 1945 ; 0x9a4000
000000000020b418	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000020b41c	add	x1, sp, #0x20
000000000020b420	add	x3, sp, #0x8
000000000020b424	sub	x4, x29, #0x48
000000000020b428	mov	x0, x21
000000000020b42c	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEiEENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE25__emplace_unique_key_argsIS7_JRKNS_21piecewise_construct_tENS_5tupleIJOS7_EEENSJ_IJEEEEEENS_4pairINS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
000000000020b430	ldr	w24, [x0, #0x38]
000000000020b434	adrp	x1, 1810 ; 0x91d000
000000000020b438	add	x1, x1, #0x3f6 ; literal pool for: "prefhydro"
000000000020b43c	add	x26, sp, #0x8
000000000020b440	add	x0, sp, #0x8
000000000020b444	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000020b448	stur	x26, [x29, #-0x48]
; ... (truncated 123 instructions)
```

### `nomToken::CreateBond(int, int, short, bool)`

- **符号原名**：`__ZN8nomToken10CreateBondEiisb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：356 行

```asm
00000000001fa8fc	sub	sp, sp, #0xb0
00000000001fa900	stp	x26, x25, [sp, #0x60]
00000000001fa904	stp	x24, x23, [sp, #0x70]
00000000001fa908	stp	x22, x21, [sp, #0x80]
00000000001fa90c	stp	x20, x19, [sp, #0x90]
00000000001fa910	stp	x29, x30, [sp, #0xa0]
00000000001fa914	add	x29, sp, #0xa0
00000000001fa918	cmp	w1, w2
00000000001fa91c	b.eq	0x1fac98
00000000001fa920	mov	x19, x0
00000000001fa924	ldp	x9, x8, [x0, #0x128]
00000000001fa928	sub	x8, x8, x9
00000000001fa92c	lsr	x8, x8, #3
00000000001fa930	mov	w9, #0x2711
00000000001fa934	cmp	w8, w9
00000000001fa938	b.ge	0x1facf8
00000000001fa93c	mov	x23, x1
00000000001fa940	tbnz	w1, #0x1f, 0x1fac38
00000000001fa944	mov	x24, x4
00000000001fa948	mov	x20, x3
00000000001fa94c	mov	x22, x2
00000000001fa950	add	x21, x19, #0x48
00000000001fa954	ldr	x8, [x21]
00000000001fa958	ldr	x8, [x8, #0x130]
00000000001fa95c	mov	x0, x21
00000000001fa960	blr	x8
00000000001fa964	tbnz	w22, #0x1f, 0x1fac38
00000000001fa968	cmp	w0, w23
00000000001fa96c	b.le	0x1fac38
00000000001fa970	ldr	x8, [x21]
00000000001fa974	ldr	x8, [x8, #0x130]
00000000001fa978	mov	x0, x21
00000000001fa97c	blr	x8
00000000001fa980	cmp	w0, w22
00000000001fa984	b.le	0x1fac38
00000000001fa988	mov	x0, x19
00000000001fa98c	mov	x1, x23
00000000001fa990	mov	x2, x22
00000000001fa994	bl	__ZNK8nomToken8FindBondEii
00000000001fa998	cmn	w0, #0x1
00000000001fa99c	b.ne	0x1fad58
00000000001fa9a0	ldr	x26, [x19, #0xd8]
00000000001fa9a4	ldr	x8, [x19, #0xe0]
00000000001fa9a8	cmp	x26, x8
00000000001fa9ac	b.eq	0x1faa10
00000000001fa9b0	ldr	x8, [x26]
00000000001fa9b4	add	x0, x8, #0x10
00000000001fa9b8	mov	x1, x23
00000000001fa9bc	bl	__ZNK5ccSet5IsMemEi
00000000001fa9c0	mov	x25, x0
00000000001fa9c4	ldr	x8, [x26]
00000000001fa9c8	add	x0, x8, #0x10
00000000001fa9cc	mov	x1, x22
00000000001fa9d0	bl	__ZNK5ccSet5IsMemEi
00000000001fa9d4	cmp	w25, w0
00000000001fa9d8	b.eq	0x1faa08
00000000001fa9dc	cbz	w24, 0x1fabd8
00000000001fa9e0	ldr	x8, [x26]
00000000001fa9e4	add	x0, x8, #0x10
00000000001fa9e8	mov	x1, x23
00000000001fa9ec	mov	w2, #0x1
00000000001fa9f0	bl	__ZN5ccSet6SetMemEib
00000000001fa9f4	ldr	x8, [x26]
00000000001fa9f8	add	x0, x8, #0x10
00000000001fa9fc	mov	x1, x22
00000000001faa00	mov	w2, #0x1
00000000001faa04	bl	__ZN5ccSet6SetMemEib
00000000001faa08	add	x26, x26, #0x8
00000000001faa0c	b	0x1fa9a4
00000000001faa10	mov	x0, x23
00000000001faa14	mov	x1, x22
00000000001faa18	mov	x2, x20
00000000001faa1c	bl	__ZN10ccMolecule8MakeBondEiii
00000000001faa20	cbz	x0, 0x1fadb8
00000000001faa24	mov	x1, x0
00000000001faa28	cmp	w20, #0x2
00000000001faa2c	b.ne	0x1faa40
00000000001faa30	ldr	w8, [x1, #0x28]
00000000001faa34	and	w8, w8, #0xffff8fff
00000000001faa38	orr	w8, w8, #0x3000
00000000001faa3c	str	w8, [x1, #0x28]
00000000001faa40	mov	x0, x21
00000000001faa44	bl	__ZN10ccMolecule8AddABondEP6ccBond
00000000001faa48	mov	x0, x21
00000000001faa4c	bl	__ZN10ccMolecule8ModifiedEv
00000000001faa50	mov	x0, x19
00000000001faa54	mov	x1, x23
00000000001faa58	bl	__ZNK8nomToken5NatchEi
00000000001faa5c	cmp	w0, #0x4
00000000001faa60	b.ne	0x1faab0
00000000001faa64	mov	x0, x19
00000000001faa68	mov	x1, x23
00000000001faa6c	bl	__ZNK8nomToken13HasAtomStereoEi
00000000001faa70	cbz	w0, 0x1faab0
00000000001faa74	add	x8, sp, #0x8
00000000001faa78	mov	x0, x21
00000000001faa7c	mov	x1, x23
00000000001faa80	bl	__ZNK10ccMolecule8Alpha_AAEi
00000000001faa84	add	x0, sp, #0x8
00000000001faa88	mov	w1, #-0x1
00000000001faa8c	bl	__ZNK5ccSet7NextMemEi
00000000001faa90	mov	x24, x0
00000000001faa94	add	x0, sp, #0x8
00000000001faa98	bl	__ZN5ccSetD1Ev
00000000001faa9c	cmp	w24, w22
00000000001faaa0	b.ne	0x1faab0
00000000001faaa4	mov	x0, x19
00000000001faaa8	mov	x1, x23
00000000001faaac	bl	__ZN8nomToken16InvertAtomStereoEi
00000000001faab0	mov	x0, x19
00000000001faab4	mov	x1, x22
00000000001faab8	bl	__ZNK8nomToken5NatchEi
00000000001faabc	cmp	w0, #0x4
00000000001faac0	b.ne	0x1fab10
00000000001faac4	mov	x0, x19
00000000001faac8	mov	x1, x22
00000000001faacc	bl	__ZNK8nomToken13HasAtomStereoEi
00000000001faad0	cbz	w0, 0x1fab10
00000000001faad4	add	x8, sp, #0x8
00000000001faad8	mov	x0, x21
00000000001faadc	mov	x1, x22
00000000001faae0	bl	__ZNK10ccMolecule8Alpha_AAEi
00000000001faae4	add	x0, sp, #0x8
00000000001faae8	mov	w1, #-0x1
00000000001faaec	bl	__ZNK5ccSet7NextMemEi
00000000001faaf0	mov	x24, x0
00000000001faaf4	add	x0, sp, #0x8
00000000001faaf8	bl	__ZN5ccSetD1Ev
00000000001faafc	cmp	w24, w23
00000000001fab00	b.ne	0x1fab10
00000000001fab04	mov	x0, x19
00000000001fab08	mov	x1, x22
00000000001fab0c	bl	__ZN8nomToken16InvertAtomStereoEi
00000000001fab10	mov	x0, x19
00000000001fab14	mov	x1, x23
00000000001fab18	mov	x2, x20
00000000001fab1c	bl	__ZN8nomToken32PreserveValenceAfterCreatingBondEii
00000000001fab20	mov	x0, x19
00000000001fab24	mov	x1, x22
00000000001fab28	mov	x2, x20
00000000001fab2c	bl	__ZN8nomToken32PreserveValenceAfterCreatingBondEii
00000000001fab30	ldr	w8, [x19, #0x40]
00000000001fab34	cmp	w8, #0x1
00000000001fab38	b.lt	0x1fabbc
00000000001fab3c	cbz	w23, 0x1fab44
00000000001fab40	cbnz	w22, 0x1fabbc
00000000001fab44	ldr	x8, [x21]
00000000001fab48	ldr	x8, [x8, #0x130]
00000000001fab4c	mov	x0, x21
00000000001fab50	blr	x8
00000000001fab54	cmp	w0, #0x1
00000000001fab58	b.lt	0x1fab70
00000000001fab5c	ldr	x8, [x19, #0x128]
00000000001fab60	ldr	x8, [x8]
00000000001fab64	ldr	w8, [x8, #0x30]
00000000001fab68	cmp	w8, #0x0
00000000001fab6c	b.gt	0x1fab7c
00000000001fab70	mov	x0, x19
00000000001fab74	bl	__ZNK8nomToken17IsMetallicElementEv
00000000001fab78	cbz	w0, 0x1fabbc
00000000001fab7c	ldr	x8, [x21]
00000000001fab80	ldr	x8, [x8, #0x130]
00000000001fab84	mov	x0, x21
00000000001fab88	blr	x8
00000000001fab8c	cmp	w0, #0x1
00000000001fab90	b.lt	0x1faba4
00000000001fab94	ldr	x8, [x19, #0x128]
00000000001fab98	ldr	x8, [x8]
00000000001fab9c	ldr	w8, [x8, #0x30]
00000000001faba0	b	0x1faba8
00000000001faba4	mov	w8, #0x0
00000000001faba8	sub	w2, w8, w20
00000000001fabac	mov	x0, x19
00000000001fabb0	mov	w1, #0x0
00000000001fabb4	mov	w3, #0x0
00000000001fabb8	bl	__ZN8nomToken13SetAtomChargeEiii
00000000001fabbc	ldp	x29, x30, [sp, #0xa0]
00000000001fabc0	ldp	x20, x19, [sp, #0x90]
00000000001fabc4	ldp	x22, x21, [sp, #0x80]
00000000001fabc8	ldp	x24, x23, [sp, #0x70]
00000000001fabcc	ldp	x26, x25, [sp, #0x60]
00000000001fabd0	add	sp, sp, #0xb0
00000000001fabd4	ret
00000000001fabd8	mov	w0, #0x18
00000000001fabdc	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
00000000001fabe0	mov	x20, x0
00000000001fabe4	adrp	x1, 1827 ; 0x91d000
00000000001fabe8	add	x1, x1, #0xaf ; literal pool for: "Could not create bond to polymeric unit"
00000000001fabec	add	x0, sp, #0x8
00000000001fabf0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001fabf4	mov	w21, #0x1
00000000001fabf8	add	x1, sp, #0x8
00000000001fabfc	mov	x0, x20
00000000001fac00	bl	0x888c5c ; symbol stub for: __ZNSt13runtime_errorC2ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000001fac04	adrp	x8, 1963 ; 0x9a5000
00000000001fac08	add	x8, x8, #0x4a0
00000000001fac0c	add	x8, x8, #0x10
00000000001fac10	str	x8, [x20]
00000000001fac14	str	w21, [x20, #0x10]
00000000001fac18	mov	w21, #0x0
00000000001fac1c	adrp	x1, 1963 ; 0x9a5000
00000000001fac20	add	x1, x1, #0x470
00000000001fac24	adrp	x2, -499 ; 0x7000
00000000001fac28	add	x2, x2, #0xfcc
00000000001fac2c	mov	x0, x20
00000000001fac30	bl	0x889334 ; symbol stub for: ___cxa_throw
00000000001fac34	b	0x1fae14
00000000001fac38	mov	w0, #0x18
00000000001fac3c	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
00000000001fac40	mov	x20, x0
00000000001fac44	adrp	x1, 1827 ; 0x91d000
00000000001fac48	add	x1, x1, #0x66 ; literal pool for: "Could not create bond"
00000000001fac4c	add	x0, sp, #0x8
00000000001fac50	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001fac54	mov	w21, #0x1
00000000001fac58	add	x1, sp, #0x8
00000000001fac5c	mov	x0, x20
00000000001fac60	bl	0x888c5c ; symbol stub for: __ZNSt13runtime_errorC2ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000001fac64	adrp	x8, 1963 ; 0x9a5000
00000000001fac68	add	x8, x8, #0x4a0
00000000001fac6c	add	x8, x8, #0x10
00000000001fac70	str	x8, [x20]
00000000001fac74	str	w21, [x20, #0x10]
00000000001fac78	mov	w21, #0x0
00000000001fac7c	adrp	x1, 1963 ; 0x9a5000
00000000001fac80	add	x1, x1, #0x470
00000000001fac84	adrp	x2, -499 ; 0x7000
00000000001fac88	add	x2, x2, #0xfcc
00000000001fac8c	mov	x0, x20
00000000001fac90	bl	0x889334 ; symbol stub for: ___cxa_throw
00000000001fac94	b	0x1fae14
00000000001fac98	mov	w0, #0x18
00000000001fac9c	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
00000000001faca0	mov	x20, x0
00000000001faca4	adrp	x1, 1827 ; 0x91d000
00000000001faca8	add	x1, x1, #0x1c ; literal pool for: "Atom bonded to itself "
00000000001facac	add	x0, sp, #0x8
00000000001facb0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001facb4	mov	w21, #0x1
00000000001facb8	add	x1, sp, #0x8
00000000001facbc	mov	x0, x20
00000000001facc0	bl	0x888c5c ; symbol stub for: __ZNSt13runtime_errorC2ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000001facc4	adrp	x8, 1963 ; 0x9a5000
00000000001facc8	add	x8, x8, #0x4a0
00000000001faccc	add	x8, x8, #0x10
00000000001facd0	str	x8, [x20]
00000000001facd4	str	wzr, [x20, #0x10]
00000000001facd8	mov	w21, #0x0
00000000001facdc	adrp	x1, 1963 ; 0x9a5000
00000000001face0	add	x1, x1, #0x470
; ... (truncated 106 instructions)
```

### `nomToken::SubstituteLigand(nomToken&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, int)`

- **符号原名**：`__ZN8nomToken16SubstituteLigandERS_RKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：351 行

```asm
00000000002114bc	sub	sp, sp, #0x120
00000000002114c0	stp	x28, x27, [sp, #0xc0]
00000000002114c4	stp	x26, x25, [sp, #0xd0]
00000000002114c8	stp	x24, x23, [sp, #0xe0]
00000000002114cc	stp	x22, x21, [sp, #0xf0]
00000000002114d0	stp	x20, x19, [sp, #0x100]
00000000002114d4	stp	x29, x30, [sp, #0x110]
00000000002114d8	add	x29, sp, #0x110
00000000002114dc	mov	x21, x3
00000000002114e0	mov	x23, x2
00000000002114e4	mov	x19, x1
00000000002114e8	mov	x20, x0
00000000002114ec	ldrb	w8, [x2, #0x17]
00000000002114f0	sxtb	w9, w8
00000000002114f4	ldr	x10, [x2, #0x8]
00000000002114f8	cmp	w9, #0x0
00000000002114fc	csel	x8, x10, x8, lt
0000000000211500	cbz	x8, 0x211524
0000000000211504	mov	x0, x20
0000000000211508	mov	x1, x23
000000000021150c	mov	w2, #0x0
0000000000211510	mov	w3, #0x0
0000000000211514	mov	x4, #0x0
0000000000211518	bl	__ZNK8nomToken15LocantToAtomNumERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEbbPb
000000000021151c	mov	x22, x0
0000000000211520	b	0x21164c
0000000000211524	mov	x0, x19
0000000000211528	mov	w1, #0x0
000000000021152c	mov	w2, #0x0
0000000000211530	mov	w3, #0x0
0000000000211534	bl	__ZNK8nomToken12FreeValencesEibb
0000000000211538	mov	x24, x0
000000000021153c	mov	x0, x19
0000000000211540	ldr	x8, [x0, #0x48]!
0000000000211544	ldr	x8, [x8, #0x130]
0000000000211548	blr	x8
000000000021154c	cmp	w0, #0x1
0000000000211550	b.lt	0x21156c
0000000000211554	ldr	x8, [x19, #0x128]
0000000000211558	ldr	x8, [x8]
000000000021155c	ldr	w8, [x8, #0x14]
0000000000211560	mov	w9, #0x3
0000000000211564	cmp	w8, #0x35
0000000000211568	csel	w24, w9, w24, eq
000000000021156c	add	x0, sp, #0x60
0000000000211570	mov	w1, #-0x1
0000000000211574	bl	__ZN5ccSetC1Ei
0000000000211578	add	x8, x20, #0x260
000000000021157c	ldr	w9, [x20, #0x2b0]
0000000000211580	add	x10, x20, #0x2b8
0000000000211584	cmn	w9, #0x1
0000000000211588	csel	x25, x10, x8, eq
000000000021158c	mov	x0, x25
0000000000211590	mov	w1, #-0x1
0000000000211594	bl	__ZNK5ccSet7NextMemEi
0000000000211598	mov	x22, x0
000000000021159c	add	x26, x20, #0x48
00000000002115a0	cmn	w22, #0x1
00000000002115a4	b.eq	0x211644
00000000002115a8	tbnz	w22, #0x1f, 0x2115d8
00000000002115ac	ldr	x8, [x26]
00000000002115b0	ldr	x8, [x8, #0x130]
00000000002115b4	mov	x0, x26
00000000002115b8	blr	x8
00000000002115bc	cmp	w0, w22
00000000002115c0	b.le	0x2115d8
00000000002115c4	mov	x0, x26
00000000002115c8	bl	__ZNK10ccMolecule14GetValenceInfoEv
00000000002115cc	ldr	x8, [x0, #0x30]
00000000002115d0	ldr	w27, [x8, w22, uxtw #2]
00000000002115d4	b	0x2115dc
00000000002115d8	mov	w27, #0x0
00000000002115dc	mov	x0, x20
00000000002115e0	mov	x1, x22
00000000002115e4	mov	w2, #0x6
00000000002115e8	bl	__ZNK8nomToken22NumAttachedBondsOfTypeEii
00000000002115ec	cmp	w0, #0x0
00000000002115f0	cset	w8, gt
00000000002115f4	sub	w8, w27, w8
00000000002115f8	cmp	w8, w24
00000000002115fc	b.gt	0x211630
0000000000211600	tbnz	w22, #0x1f, 0x211630
0000000000211604	ldr	x8, [x26]
0000000000211608	ldr	x8, [x8, #0x130]
000000000021160c	mov	x0, x26
0000000000211610	blr	x8
0000000000211614	cmp	w0, w22
0000000000211618	b.le	0x211630
000000000021161c	ldr	x8, [x20, #0x128]
0000000000211620	ldr	x8, [x8, w22, uxtw #3]
0000000000211624	ldr	w8, [x8, #0x14]
0000000000211628	cmp	w8, #0x6
000000000021162c	b.eq	0x211644
0000000000211630	mov	x0, x25
0000000000211634	mov	x1, x22
0000000000211638	bl	__ZNK5ccSet7NextMemEi
000000000021163c	mov	x22, x0
0000000000211640	b	0x2115a0
0000000000211644	add	x0, sp, #0x60
0000000000211648	bl	__ZN5ccSetD1Ev
000000000021164c	cmn	w22, #0x1
0000000000211650	b.eq	0x2117c4
0000000000211654	mov	x0, x20
0000000000211658	mov	x1, x19
000000000021165c	mov	x2, x23
0000000000211660	bl	__ZN8nomToken18CheckNLocantStatusERKS_RKNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEE
0000000000211664	mov	x24, x19
0000000000211668	ldr	x8, [x24, #0x48]!
000000000021166c	ldr	x8, [x8, #0x130]
0000000000211670	mov	x0, x24
0000000000211674	blr	x8
0000000000211678	cmp	w0, #0x1
000000000021167c	b.lt	0x211690
0000000000211680	ldr	x8, [x19, #0x128]
0000000000211684	ldr	x8, [x8]
0000000000211688	ldr	w25, [x8, #0x14]
000000000021168c	b	0x211694
0000000000211690	mov	w25, #0x0
0000000000211694	add	x23, x20, #0x48
0000000000211698	tbnz	w22, #0x1f, 0x2116c8
000000000021169c	ldr	x8, [x23]
00000000002116a0	ldr	x8, [x8, #0x130]
00000000002116a4	mov	x0, x23
00000000002116a8	blr	x8
00000000002116ac	cmp	w0, w22
00000000002116b0	b.le	0x2116c8
00000000002116b4	ldr	x8, [x20, #0x128]
00000000002116b8	ldr	x8, [x8, w22, uxtw #3]
00000000002116bc	str	w25, [x8, #0x14]
00000000002116c0	mov	x0, x23
00000000002116c4	bl	__ZN10ccMolecule8ModifiedEv
00000000002116c8	ldr	x8, [x24]
00000000002116cc	ldr	x8, [x8, #0x130]
00000000002116d0	mov	x0, x24
00000000002116d4	blr	x8
00000000002116d8	cmp	w0, #0x1
00000000002116dc	b.lt	0x211758
00000000002116e0	ldr	x8, [x19, #0x128]
00000000002116e4	ldr	x8, [x8]
00000000002116e8	ldr	w8, [x8, #0x30]
00000000002116ec	cbz	w8, 0x211758
00000000002116f0	tbnz	w22, #0x1f, 0x21171c
00000000002116f4	ldr	x8, [x23]
00000000002116f8	ldr	x8, [x8, #0x130]
00000000002116fc	mov	x0, x23
0000000000211700	blr	x8
0000000000211704	cmp	w0, w22
0000000000211708	b.le	0x21171c
000000000021170c	ldr	x8, [x20, #0x128]
0000000000211710	ldr	x8, [x8, w22, uxtw #3]
0000000000211714	ldr	w8, [x8, #0x30]
0000000000211718	cbnz	w8, 0x2118a4
000000000021171c	ldr	x8, [x24]
0000000000211720	ldr	x8, [x8, #0x130]
0000000000211724	mov	x0, x24
0000000000211728	blr	x8
000000000021172c	cmp	w0, #0x1
0000000000211730	b.lt	0x211744
0000000000211734	ldr	x8, [x19, #0x128]
0000000000211738	ldr	x8, [x8]
000000000021173c	ldr	w2, [x8, #0x30]
0000000000211740	b	0x211748
0000000000211744	mov	w2, #0x0
0000000000211748	mov	x0, x20
000000000021174c	mov	x1, x22
0000000000211750	mov	w3, #0x0
0000000000211754	bl	__ZN8nomToken13SetAtomChargeEiii
0000000000211758	cmp	w21, #0x1
000000000021175c	b.lt	0x211794
0000000000211760	tbnz	w22, #0x1f, 0x211794
0000000000211764	ldr	x8, [x23]
0000000000211768	ldr	x8, [x8, #0x130]
000000000021176c	mov	x0, x23
0000000000211770	blr	x8
0000000000211774	cmp	w0, w22
0000000000211778	b.le	0x211794
000000000021177c	add	w8, w21, #0x1
0000000000211780	ldr	x9, [x20, #0x128]
0000000000211784	ldr	x9, [x9, w22, uxtw #3]
0000000000211788	str	w8, [x9, #0x3c]
000000000021178c	mov	x0, x23
0000000000211790	bl	__ZN10ccMolecule8ModifiedEv
0000000000211794	mov	x0, x20
0000000000211798	mov	x1, x19
000000000021179c	mov	x2, x22
00000000002117a0	bl	__ZN8nomToken12MergeLocantsERKS_i
00000000002117a4	ldp	x29, x30, [sp, #0x110]
00000000002117a8	ldp	x20, x19, [sp, #0x100]
00000000002117ac	ldp	x22, x21, [sp, #0xf0]
00000000002117b0	ldp	x24, x23, [sp, #0xe0]
00000000002117b4	ldp	x26, x25, [sp, #0xd0]
00000000002117b8	ldp	x28, x27, [sp, #0xc0]
00000000002117bc	add	sp, sp, #0x120
00000000002117c0	ret
00000000002117c4	mov	w0, #0x18
00000000002117c8	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
00000000002117cc	mov	x19, x0
00000000002117d0	adrp	x1, 1804 ; 0x91d000
00000000002117d4	add	x1, x1, #0x0 ; literal pool for: "Could not identify locant '"
00000000002117d8	add	x0, sp, #0x8
00000000002117dc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002117e0	ldrb	w8, [x23, #0x17]
00000000002117e4	sxtb	w9, w8
00000000002117e8	ldp	x10, x11, [x23]
00000000002117ec	cmp	w9, #0x0
00000000002117f0	csel	x1, x10, x23, lt
00000000002117f4	csel	x2, x11, x8, lt
00000000002117f8	add	x0, sp, #0x8
00000000002117fc	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
0000000000211800	ldr	q0, [x0]
0000000000211804	ldr	x8, [x0, #0x10]
0000000000211808	str	x8, [sp, #0x30]
000000000021180c	str	q0, [sp, #0x20]
0000000000211810	stp	xzr, xzr, [x0, #0x8]
0000000000211814	str	xzr, [x0]
0000000000211818	adrp	x1, 1796 ; 0x915000
000000000021181c	add	x1, x1, #0x4b1 ; literal pool for: "'"
0000000000211820	add	x0, sp, #0x20
0000000000211824	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
0000000000211828	ldr	q0, [x0]
000000000021182c	ldr	x8, [x0, #0x10]
0000000000211830	str	x8, [sp, #0x50]
0000000000211834	str	q0, [sp, #0x40]
0000000000211838	stp	xzr, xzr, [x0, #0x8]
000000000021183c	str	xzr, [x0]
0000000000211840	ldrsb	w8, [sp, #0x57]
0000000000211844	ldr	x9, [sp, #0x40]
0000000000211848	cmp	w8, #0x0
000000000021184c	add	x8, sp, #0x40
0000000000211850	csel	x1, x9, x8, lt
0000000000211854	add	x0, sp, #0x60
0000000000211858	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000021185c	mov	w21, #0x1
0000000000211860	add	x1, sp, #0x60
0000000000211864	mov	x0, x19
0000000000211868	bl	0x888c5c ; symbol stub for: __ZNSt13runtime_errorC2ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000021186c	adrp	x8, 1940 ; 0x9a5000
0000000000211870	add	x8, x8, #0x4a0
0000000000211874	add	x8, x8, #0x10
0000000000211878	str	x8, [x19]
000000000021187c	mov	w8, #0x2
0000000000211880	str	w8, [x19, #0x10]
0000000000211884	mov	w21, #0x0
0000000000211888	adrp	x1, 1940 ; 0x9a5000
000000000021188c	add	x1, x1, #0x470
0000000000211890	adrp	x2, -522 ; 0x7000
0000000000211894	add	x2, x2, #0xfcc
0000000000211898	mov	x0, x19
000000000021189c	bl	0x889334 ; symbol stub for: ___cxa_throw
00000000002118a0	b	0x21192c
; ... (truncated 101 instructions)
```

### `nomToken::BreakAromAtAtom(int, ccSet&)`

- **符号原名**：`__ZN8nomToken15BreakAromAtAtomEiR5ccSet`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：336 行

```asm
0000000000219328	sub	sp, sp, #0x90
000000000021932c	stp	x28, x27, [sp, #0x30]
0000000000219330	stp	x26, x25, [sp, #0x40]
0000000000219334	stp	x24, x23, [sp, #0x50]
0000000000219338	stp	x22, x21, [sp, #0x60]
000000000021933c	stp	x20, x19, [sp, #0x70]
0000000000219340	stp	x29, x30, [sp, #0x80]
0000000000219344	add	x29, sp, #0x80
0000000000219348	str	x2, [sp, #0x10]
000000000021934c	mov	x20, x1
0000000000219350	mov	x21, x0
0000000000219354	bl	__ZNK8nomToken5NatchEi
0000000000219358	cmp	w0, #0x1
000000000021935c	b.lt	0x2197f4
0000000000219360	mov	w19, #0x0
0000000000219364	mov	w23, #0x0
0000000000219368	add	x22, x21, #0x48
000000000021936c	mov	x0, x21
0000000000219370	mov	x1, x20
0000000000219374	mov	x2, x23
0000000000219378	bl	__ZNK8nomToken5BatchEii
000000000021937c	tbnz	w0, #0x1f, 0x219400
0000000000219380	mov	x24, x0
0000000000219384	ldr	x8, [x22]
0000000000219388	ldr	x8, [x8, #0x138]
000000000021938c	mov	x0, x22
0000000000219390	blr	x8
0000000000219394	cmp	w0, w24
0000000000219398	b.le	0x219400
000000000021939c	ldr	x8, [x21, #0x140]
00000000002193a0	ldr	x8, [x8, w24, uxtw #3]
00000000002193a4	ldr	w8, [x8, #0x1c]
00000000002193a8	cmp	w8, #0x6
00000000002193ac	b.ne	0x219400
00000000002193b0	mov	x0, x21
00000000002193b4	mov	x1, x20
00000000002193b8	mov	x2, x23
00000000002193bc	bl	__ZNK8nomToken5BatchEii
00000000002193c0	tbnz	w0, #0x1f, 0x2193fc
00000000002193c4	mov	x24, x0
00000000002193c8	ldr	x8, [x22]
00000000002193cc	ldr	x8, [x8, #0x138]
00000000002193d0	mov	x0, x22
00000000002193d4	blr	x8
00000000002193d8	mov	w19, #0x1
00000000002193dc	cmp	w0, w24
00000000002193e0	b.le	0x219400
00000000002193e4	ldr	x8, [x21, #0x140]
00000000002193e8	ldr	x8, [x8, w24, uxtw #3]
00000000002193ec	str	w19, [x8, #0x1c]
00000000002193f0	mov	x0, x22
00000000002193f4	bl	__ZN10ccMolecule8ModifiedEv
00000000002193f8	b	0x219400
00000000002193fc	mov	w19, #0x1
0000000000219400	add	w23, w23, #0x1
0000000000219404	mov	x0, x21
0000000000219408	mov	x1, x20
000000000021940c	bl	__ZNK8nomToken5NatchEi
0000000000219410	cmp	w23, w0
0000000000219414	b.lt	0x21936c
0000000000219418	tbz	w19, #0x0, 0x2197f4
000000000021941c	mov	x0, x21
0000000000219420	mov	x1, x20
0000000000219424	bl	__ZNK8nomToken5NatchEi
0000000000219428	cmp	w0, #0x1
000000000021942c	b.lt	0x219804
0000000000219430	str	w19, [sp, #0xc]
0000000000219434	mov	w23, #0x0
0000000000219438	add	x8, sp, #0x18
000000000021943c	add	x24, x8, #0x10
0000000000219440	mov	x27, #0x7ffffffffffffffc
0000000000219444	mov	x28, #0x3fffffffffffffff
0000000000219448	mov	x0, x21
000000000021944c	mov	x1, x20
0000000000219450	mov	x2, x23
0000000000219454	bl	__ZNK8nomToken5AatchEii
0000000000219458	mov	x1, x0
000000000021945c	mov	x0, x21
0000000000219460	mov	w2, #0x6
0000000000219464	bl	__ZNK8nomToken22NumAttachedBondsOfTypeEii
0000000000219468	cmp	w0, #0x1
000000000021946c	b.ne	0x21976c
0000000000219470	stp	xzr, xzr, [sp, #0x18]
0000000000219474	str	xzr, [sp, #0x28]
0000000000219478	mov	x0, x21
000000000021947c	mov	x1, x20
0000000000219480	mov	x2, x23
0000000000219484	bl	__ZNK8nomToken5AatchEii
0000000000219488	mov	x25, x0
000000000021948c	tbnz	w0, #0x1f, 0x2194bc
0000000000219490	ldr	x8, [x22]
0000000000219494	ldr	x8, [x8, #0x130]
0000000000219498	mov	x0, x22
000000000021949c	blr	x8
00000000002194a0	cmp	w0, w25
00000000002194a4	b.le	0x2194bc
00000000002194a8	ldr	x8, [x21, #0x128]
00000000002194ac	ldr	x8, [x8, w25, uxtw #3]
00000000002194b0	ldr	w8, [x8, #0x14]
00000000002194b4	cmp	w8, #0x6
00000000002194b8	b.eq	0x2195c4
00000000002194bc	ldp	x9, x8, [x21, #0x140]
00000000002194c0	sub	x8, x8, x9
00000000002194c4	sbfx	x1, x8, #3, #32
00000000002194c8	add	x0, sp, #0x18
00000000002194cc	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE7reserveEm
00000000002194d0	ldp	x9, x8, [x21, #0x140]
00000000002194d4	sub	x8, x8, x9
00000000002194d8	lsr	x8, x8, #3
00000000002194dc	cmp	w8, #0x1
00000000002194e0	b.lt	0x2195c4
00000000002194e4	mov	x19, #0x0
00000000002194e8	ldr	x8, [x22]
00000000002194ec	ldr	x8, [x8, #0x138]
00000000002194f0	mov	x0, x22
00000000002194f4	blr	x8
00000000002194f8	cmp	x19, w0, sxtw
00000000002194fc	b.ge	0x219510
0000000000219500	ldr	x8, [x21, #0x140]
0000000000219504	ldr	x8, [x8, x19, lsl #3]
0000000000219508	ldr	w25, [x8, #0x1c]
000000000021950c	b	0x219514
0000000000219510	mov	w25, #0x1
0000000000219514	ldp	x9, x8, [sp, #0x20]
0000000000219518	cmp	x9, x8
000000000021951c	b.hs	0x21952c
0000000000219520	str	w25, [x9], #0x4
0000000000219524	str	x9, [sp, #0x20]
0000000000219528	b	0x2195ac
000000000021952c	ldr	x0, [sp, #0x18]
0000000000219530	sub	x10, x9, x0
0000000000219534	asr	x26, x10, #2
0000000000219538	add	x10, x26, #0x1
000000000021953c	lsr	x11, x10, #62
0000000000219540	cbnz	x11, 0x21982c
0000000000219544	sub	x8, x8, x0
0000000000219548	asr	x11, x8, #1
000000000021954c	cmp	x11, x10
0000000000219550	csel	x10, x11, x10, hi
0000000000219554	cmp	x8, x27
0000000000219558	csel	x1, x10, x28, lo
000000000021955c	cbz	x1, 0x219574
0000000000219560	mov	x0, x24
0000000000219564	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIiEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
0000000000219568	mov	x8, x0
000000000021956c	ldp	x0, x9, [sp, #0x18]
0000000000219570	b	0x219578
0000000000219574	mov	x8, #0x0
0000000000219578	add	x10, x8, x26, lsl #2
000000000021957c	mov	x11, x10
0000000000219580	str	w25, [x11], #0x4
0000000000219584	cmp	x9, x0
0000000000219588	b.eq	0x219598
000000000021958c	ldr	w12, [x9, #-0x4]!
0000000000219590	str	w12, [x10, #-0x4]!
0000000000219594	b	0x219584
0000000000219598	add	x8, x8, x1, lsl #2
000000000021959c	stp	x10, x11, [sp, #0x18]
00000000002195a0	str	x8, [sp, #0x28]
00000000002195a4	cbz	x0, 0x2195ac
00000000002195a8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002195ac	add	x19, x19, #0x1
00000000002195b0	ldp	x9, x8, [x21, #0x140]
00000000002195b4	sub	x8, x8, x9
00000000002195b8	lsr	x8, x8, #3
00000000002195bc	cmp	x19, w8, sxtw
00000000002195c0	b.lt	0x2194e8
00000000002195c4	mov	x0, x21
00000000002195c8	mov	x1, x20
00000000002195cc	mov	x2, x23
00000000002195d0	bl	__ZNK8nomToken5AatchEii
00000000002195d4	mov	x1, x0
00000000002195d8	mov	x0, x21
00000000002195dc	mov	w2, #0x2
00000000002195e0	ldr	x3, [sp, #0x10]
00000000002195e4	bl	__ZN8nomToken17AromToAlternatingEiiR5ccSet
00000000002195e8	mov	x0, x21
00000000002195ec	mov	x1, x20
00000000002195f0	mov	x2, x23
00000000002195f4	bl	__ZNK8nomToken5AatchEii
00000000002195f8	mov	x25, x0
00000000002195fc	tbnz	w0, #0x1f, 0x21962c
0000000000219600	ldr	x8, [x22]
0000000000219604	ldr	x8, [x8, #0x130]
0000000000219608	mov	x0, x22
000000000021960c	blr	x8
0000000000219610	cmp	w0, w25
0000000000219614	b.le	0x21962c
0000000000219618	ldr	x8, [x21, #0x128]
000000000021961c	ldr	x8, [x8, w25, uxtw #3]
0000000000219620	ldr	w8, [x8, #0x14]
0000000000219624	cmp	w8, #0x6
0000000000219628	b.eq	0x21975c
000000000021962c	ldp	x9, x8, [x21, #0x140]
0000000000219630	sub	x8, x8, x9
0000000000219634	lsr	x8, x8, #3
0000000000219638	cmp	w8, #0x1
000000000021963c	b.lt	0x21975c
0000000000219640	mov	x19, #0x0
0000000000219644	ldr	x8, [x22]
0000000000219648	ldr	x8, [x8, #0x138]
000000000021964c	mov	x0, x22
0000000000219650	blr	x8
0000000000219654	cmp	x19, w0, sxtw
0000000000219658	b.ge	0x21966c
000000000021965c	ldr	x8, [x21, #0x140]
0000000000219660	ldr	x8, [x8, x19, lsl #3]
0000000000219664	ldr	w8, [x8, #0x1c]
0000000000219668	b	0x219670
000000000021966c	mov	w8, #0x1
0000000000219670	ldr	x9, [sp, #0x18]
0000000000219674	ldr	w9, [x9, x19, lsl #2]
0000000000219678	cmp	w8, w9
000000000021967c	b.eq	0x219744
0000000000219680	ldr	x8, [x21, #0x140]
0000000000219684	ldr	x26, [x8, x19, lsl #3]
0000000000219688	cbz	x26, 0x219744
000000000021968c	ldr	w25, [x26, #0x14]
0000000000219690	tbnz	w25, #0x1f, 0x2196e8
0000000000219694	ldr	x8, [x22]
0000000000219698	ldr	x8, [x8, #0x130]
000000000021969c	mov	x0, x22
00000000002196a0	blr	x8
00000000002196a4	cmp	w0, w25
00000000002196a8	b.le	0x2196e8
00000000002196ac	ldr	x8, [x21, #0x128]
00000000002196b0	ldr	x8, [x8, x25, lsl #3]
00000000002196b4	ldr	w8, [x8, #0x14]
00000000002196b8	cmp	w8, #0x6
00000000002196bc	b.ne	0x2196e8
00000000002196c0	ldr	w1, [x26, #0x14]
00000000002196c4	mov	x0, x21
00000000002196c8	mov	w2, #0x1
00000000002196cc	bl	__ZNK8nomToken22NumAttachedBondsOfTypeEii
00000000002196d0	mov	x25, x0
00000000002196d4	ldr	w1, [x26, #0x14]
00000000002196d8	mov	x0, x21
00000000002196dc	bl	__ZNK8nomToken5NatchEi
00000000002196e0	cmp	w25, w0
00000000002196e4	b.eq	0x219788
00000000002196e8	ldr	w25, [x26, #0x18]
00000000002196ec	tbnz	w25, #0x1f, 0x219744
00000000002196f0	ldr	x8, [x22]
00000000002196f4	ldr	x8, [x8, #0x130]
00000000002196f8	mov	x0, x22
00000000002196fc	blr	x8
0000000000219700	cmp	w0, w25
0000000000219704	b.le	0x219744
0000000000219708	ldr	x8, [x21, #0x128]
000000000021970c	ldr	x8, [x8, x25, lsl #3]
; ... (truncated 86 instructions)
```

### `nomToken::AssignAlphabeticLocants(int, int, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN8nomToken23AssignAlphabeticLocantsEiiRKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：327 行

```asm
000000000020e5dc	sub	sp, sp, #0xb0
000000000020e5e0	stp	x28, x27, [sp, #0x50]
000000000020e5e4	stp	x26, x25, [sp, #0x60]
000000000020e5e8	stp	x24, x23, [sp, #0x70]
000000000020e5ec	stp	x22, x21, [sp, #0x80]
000000000020e5f0	stp	x20, x19, [sp, #0x90]
000000000020e5f4	stp	x29, x30, [sp, #0xa0]
000000000020e5f8	add	x29, sp, #0xa0
000000000020e5fc	mov	x19, x3
000000000020e600	mov	x22, x1
000000000020e604	mov	x20, x0
000000000020e608	add	w8, w2, #0x1
000000000020e60c	ldp	x10, x9, [x0, #0x128]
000000000020e610	sub	x9, x9, x10
000000000020e614	lsr	x9, x9, #3
000000000020e618	add	w10, w1, #0x6
000000000020e61c	cmp	w10, w9
000000000020e620	csel	w9, w10, w9, lt
000000000020e624	cmp	w9, w8
000000000020e628	csinc	w21, w9, w2, lt
000000000020e62c	bl	__ZN8nomToken22AtomNumToNumericLocantEi
000000000020e630	tbnz	w0, #0x1f, 0x20e864
000000000020e634	mov	x26, #0x0
000000000020e638	add	x21, x20, #0x168
000000000020e63c	add	w28, w0, #0x1
000000000020e640	add	x27, sp, #0x20
000000000020e644	adrp	x23, 1942 ; 0x9a4000
000000000020e648	ldr	x23, [x23, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000020e64c	adrp	x8, 1972 ; 0x9c2000
000000000020e650	add	x8, x8, #0xae8
000000000020e654	ldr	x25, [x8, x26, lsl #3]
000000000020e658	ldrb	w8, [x25]
000000000020e65c	cbz	w8, 0x20e69c
000000000020e660	add	x0, sp, #0x20
000000000020e664	mov	x1, x25
000000000020e668	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000020e66c	str	x27, [sp, #0x8]
000000000020e670	add	x1, sp, #0x20
000000000020e674	add	x3, sp, #0x8
000000000020e678	add	x4, sp, #0x48
000000000020e67c	mov	x0, x21
000000000020e680	mov	x2, x23
000000000020e684	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEiEENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE25__emplace_unique_key_argsIS7_JRKNS_21piecewise_construct_tENS_5tupleIJOS7_EEENSJ_IJEEEEEENS_4pairINS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
000000000020e688	str	w22, [x0, #0x38]
000000000020e68c	ldrsb	w8, [sp, #0x37]
000000000020e690	tbz	w8, #0x1f, 0x20e69c
000000000020e694	ldr	x0, [sp, #0x20]
000000000020e698	bl	0x889280 ; symbol stub for: __ZdlPv
000000000020e69c	adrp	x8, 1972 ; 0x9c2000
000000000020e6a0	add	x8, x8, #0xb18
000000000020e6a4	ldr	x24, [x8, x26, lsl #3]
000000000020e6a8	add	x0, sp, #0x20
000000000020e6ac	mov	x1, x24
000000000020e6b0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000020e6b4	str	x27, [sp, #0x8]
000000000020e6b8	add	x1, sp, #0x20
000000000020e6bc	add	x3, sp, #0x8
000000000020e6c0	add	x4, sp, #0x48
000000000020e6c4	mov	x0, x21
000000000020e6c8	mov	x2, x23
000000000020e6cc	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEiEENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE25__emplace_unique_key_argsIS7_JRKNS_21piecewise_construct_tENS_5tupleIJOS7_EEENSJ_IJEEEEEENS_4pairINS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
000000000020e6d0	str	w22, [x0, #0x38]
000000000020e6d4	ldrsb	w8, [sp, #0x37]
000000000020e6d8	tbz	w8, #0x1f, 0x20e6e4
000000000020e6dc	ldr	x0, [sp, #0x20]
000000000020e6e0	bl	0x889280 ; symbol stub for: __ZdlPv
000000000020e6e4	ldrb	w8, [x19, #0x17]
000000000020e6e8	sxtb	w9, w8
000000000020e6ec	ldr	x10, [x19, #0x8]
000000000020e6f0	cmp	w9, #0x0
000000000020e6f4	csel	x8, x10, x8, lt
000000000020e6f8	cbz	x8, 0x20e80c
000000000020e6fc	ldrb	w8, [x25]
000000000020e700	cbz	w8, 0x20e788
000000000020e704	add	x0, sp, #0x8
000000000020e708	mov	x1, x25
000000000020e70c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000020e710	ldrb	w8, [x19, #0x17]
000000000020e714	sxtb	w9, w8
000000000020e718	ldp	x10, x11, [x19]
000000000020e71c	cmp	w9, #0x0
000000000020e720	csel	x1, x10, x19, lt
000000000020e724	csel	x2, x11, x8, lt
000000000020e728	add	x0, sp, #0x8
000000000020e72c	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
000000000020e730	ldr	q0, [x0]
000000000020e734	ldr	x8, [x0, #0x10]
000000000020e738	str	x8, [sp, #0x30]
000000000020e73c	str	q0, [sp, #0x20]
000000000020e740	stp	xzr, xzr, [x0, #0x8]
000000000020e744	str	xzr, [x0]
000000000020e748	str	x27, [sp, #0x48]
000000000020e74c	add	x1, sp, #0x20
000000000020e750	add	x3, sp, #0x48
000000000020e754	add	x4, sp, #0x40
000000000020e758	mov	x0, x21
000000000020e75c	mov	x2, x23
000000000020e760	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEiEENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE25__emplace_unique_key_argsIS7_JRKNS_21piecewise_construct_tENS_5tupleIJOS7_EEENSJ_IJEEEEEENS_4pairINS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
000000000020e764	str	w22, [x0, #0x38]
000000000020e768	ldrsb	w8, [sp, #0x37]
000000000020e76c	tbz	w8, #0x1f, 0x20e778
000000000020e770	ldr	x0, [sp, #0x20]
000000000020e774	bl	0x889280 ; symbol stub for: __ZdlPv
000000000020e778	ldrsb	w8, [sp, #0x1f]
000000000020e77c	tbz	w8, #0x1f, 0x20e788
000000000020e780	ldr	x0, [sp, #0x8]
000000000020e784	bl	0x889280 ; symbol stub for: __ZdlPv
000000000020e788	add	x0, sp, #0x8
000000000020e78c	mov	x1, x24
000000000020e790	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000020e794	ldrb	w8, [x19, #0x17]
000000000020e798	sxtb	w9, w8
000000000020e79c	ldp	x10, x11, [x19]
000000000020e7a0	cmp	w9, #0x0
000000000020e7a4	csel	x1, x10, x19, lt
000000000020e7a8	csel	x2, x11, x8, lt
000000000020e7ac	add	x0, sp, #0x8
000000000020e7b0	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
000000000020e7b4	ldr	q0, [x0]
000000000020e7b8	ldr	x8, [x0, #0x10]
000000000020e7bc	str	x8, [sp, #0x30]
000000000020e7c0	str	q0, [sp, #0x20]
000000000020e7c4	stp	xzr, xzr, [x0, #0x8]
000000000020e7c8	str	xzr, [x0]
000000000020e7cc	str	x27, [sp, #0x48]
000000000020e7d0	add	x1, sp, #0x20
000000000020e7d4	add	x3, sp, #0x48
000000000020e7d8	add	x4, sp, #0x40
000000000020e7dc	mov	x0, x21
000000000020e7e0	mov	x2, x23
000000000020e7e4	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEiEENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE25__emplace_unique_key_argsIS7_JRKNS_21piecewise_construct_tENS_5tupleIJOS7_EEENSJ_IJEEEEEENS_4pairINS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
000000000020e7e8	str	w22, [x0, #0x38]
000000000020e7ec	ldrsb	w8, [sp, #0x37]
000000000020e7f0	tbz	w8, #0x1f, 0x20e7fc
000000000020e7f4	ldr	x0, [sp, #0x20]
000000000020e7f8	bl	0x889280 ; symbol stub for: __ZdlPv
000000000020e7fc	ldrsb	w8, [sp, #0x1f]
000000000020e800	tbz	w8, #0x1f, 0x20e80c
000000000020e804	ldr	x0, [sp, #0x8]
000000000020e808	bl	0x889280 ; symbol stub for: __ZdlPv
000000000020e80c	add	w0, w28, w26
000000000020e810	add	x8, sp, #0x20
000000000020e814	mov	x1, #0x0
000000000020e818	bl	__ZN2cs8NumToStrEiPKc
000000000020e81c	add	x1, sp, #0x20
000000000020e820	mov	x0, x20
000000000020e824	mov	w2, #0x0
000000000020e828	mov	w3, #0x0
000000000020e82c	mov	x4, #0x0
000000000020e830	bl	__ZNK8nomToken15LocantToAtomNumERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEbbPb
000000000020e834	mov	x22, x0
000000000020e838	ldrsb	w8, [sp, #0x37]
000000000020e83c	tbz	w8, #0x1f, 0x20e848
000000000020e840	ldr	x0, [sp, #0x20]
000000000020e844	bl	0x889280 ; symbol stub for: __ZdlPv
000000000020e848	cmn	w22, #0x1
000000000020e84c	b.eq	0x20ea68
000000000020e850	add	x8, x26, #0x1
000000000020e854	cmp	x26, #0x5
000000000020e858	mov	x26, x8
000000000020e85c	b.ne	0x20e64c
000000000020e860	b	0x20ea68
000000000020e864	cmp	w21, w22
000000000020e868	b.le	0x20ea68
000000000020e86c	mov	x24, #0x0
000000000020e870	add	x20, x20, #0x168
000000000020e874	mov	w25, w22
000000000020e878	neg	w8, w21
000000000020e87c	add	x27, x8, w22, uxtw
000000000020e880	add	x28, sp, #0x20
000000000020e884	adrp	x21, 1942 ; 0x9a4000
000000000020e888	ldr	x21, [x21, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000020e88c	cmp	x24, #0x5
000000000020e890	b.hi	0x20ea68
000000000020e894	adrp	x8, 1972 ; 0x9c2000
000000000020e898	add	x8, x8, #0xae8
000000000020e89c	ldr	x23, [x8, x24, lsl #3]
000000000020e8a0	ldrb	w8, [x23]
000000000020e8a4	cbz	w8, 0x20e8e8
000000000020e8a8	add	x0, sp, #0x20
000000000020e8ac	mov	x1, x23
000000000020e8b0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000020e8b4	str	x28, [sp, #0x8]
000000000020e8b8	add	x1, sp, #0x20
000000000020e8bc	add	x3, sp, #0x8
000000000020e8c0	add	x4, sp, #0x48
000000000020e8c4	mov	x0, x20
000000000020e8c8	mov	x2, x21
000000000020e8cc	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEiEENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE25__emplace_unique_key_argsIS7_JRKNS_21piecewise_construct_tENS_5tupleIJOS7_EEENSJ_IJEEEEEENS_4pairINS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
000000000020e8d0	add	w8, w25, w24
000000000020e8d4	str	w8, [x0, #0x38]
000000000020e8d8	ldrsb	w8, [sp, #0x37]
000000000020e8dc	tbz	w8, #0x1f, 0x20e8e8
000000000020e8e0	ldr	x0, [sp, #0x20]
000000000020e8e4	bl	0x889280 ; symbol stub for: __ZdlPv
000000000020e8e8	adrp	x8, 1972 ; 0x9c2000
000000000020e8ec	add	x8, x8, #0xb18
000000000020e8f0	ldr	x22, [x8, x24, lsl #3]
000000000020e8f4	add	x0, sp, #0x20
000000000020e8f8	mov	x1, x22
000000000020e8fc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000020e900	str	x28, [sp, #0x8]
000000000020e904	add	x1, sp, #0x20
000000000020e908	add	x3, sp, #0x8
000000000020e90c	add	x4, sp, #0x48
000000000020e910	mov	x0, x20
000000000020e914	mov	x2, x21
000000000020e918	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEiEENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE25__emplace_unique_key_argsIS7_JRKNS_21piecewise_construct_tENS_5tupleIJOS7_EEENSJ_IJEEEEEENS_4pairINS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
000000000020e91c	add	x26, x25, x24
000000000020e920	str	w26, [x0, #0x38]
000000000020e924	ldrsb	w8, [sp, #0x37]
000000000020e928	tbz	w8, #0x1f, 0x20e934
000000000020e92c	ldr	x0, [sp, #0x20]
000000000020e930	bl	0x889280 ; symbol stub for: __ZdlPv
000000000020e934	ldrb	w8, [x19, #0x17]
000000000020e938	sxtb	w9, w8
000000000020e93c	ldr	x10, [x19, #0x8]
000000000020e940	cmp	w9, #0x0
000000000020e944	csel	x8, x10, x8, lt
000000000020e948	cbz	x8, 0x20ea5c
000000000020e94c	ldrb	w8, [x23]
000000000020e950	cbz	w8, 0x20e9d8
000000000020e954	add	x0, sp, #0x8
000000000020e958	mov	x1, x23
000000000020e95c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000020e960	ldrb	w8, [x19, #0x17]
000000000020e964	sxtb	w9, w8
000000000020e968	ldp	x10, x11, [x19]
000000000020e96c	cmp	w9, #0x0
000000000020e970	csel	x1, x10, x19, lt
000000000020e974	csel	x2, x11, x8, lt
000000000020e978	add	x0, sp, #0x8
000000000020e97c	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
000000000020e980	ldr	q0, [x0]
000000000020e984	ldr	x8, [x0, #0x10]
000000000020e988	str	x8, [sp, #0x30]
000000000020e98c	str	q0, [sp, #0x20]
000000000020e990	stp	xzr, xzr, [x0, #0x8]
000000000020e994	str	xzr, [x0]
000000000020e998	str	x28, [sp, #0x48]
000000000020e99c	add	x1, sp, #0x20
000000000020e9a0	add	x3, sp, #0x48
000000000020e9a4	add	x4, sp, #0x40
000000000020e9a8	mov	x0, x20
000000000020e9ac	mov	x2, x21
000000000020e9b0	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEiEENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE25__emplace_unique_key_argsIS7_JRKNS_21piecewise_construct_tENS_5tupleIJOS7_EEENSJ_IJEEEEEENS_4pairINS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
000000000020e9b4	str	w26, [x0, #0x38]
000000000020e9b8	ldrsb	w8, [sp, #0x37]
000000000020e9bc	tbz	w8, #0x1f, 0x20e9c8
000000000020e9c0	ldr	x0, [sp, #0x20]
; ... (truncated 77 instructions)
```

### `nomToken::CanAcceptBond(int const&, int, bool)`

- **符号原名**：`__ZN8nomToken13CanAcceptBondERKiib`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：302 行

```asm
00000000002055c4	stp	x24, x23, [sp, #-0x40]!
00000000002055c8	stp	x22, x21, [sp, #0x10]
00000000002055cc	stp	x20, x19, [sp, #0x20]
00000000002055d0	stp	x29, x30, [sp, #0x30]
00000000002055d4	add	x29, sp, #0x30
00000000002055d8	tbnz	w2, #0x1f, 0x205a64
00000000002055dc	mov	x23, x3
00000000002055e0	mov	x20, x2
00000000002055e4	mov	x22, x1
00000000002055e8	mov	x21, x0
00000000002055ec	add	x19, x0, #0x48
00000000002055f0	ldr	x8, [x19]
00000000002055f4	ldr	x8, [x8, #0x130]
00000000002055f8	mov	x0, x19
00000000002055fc	blr	x8
0000000000205600	cmp	w0, w20
0000000000205604	b.le	0x205a64
0000000000205608	mov	x0, x21
000000000020560c	mov	x1, x20
0000000000205610	mov	w2, #0x0
0000000000205614	mov	w3, #0x0
0000000000205618	bl	__ZNK8nomToken12FreeValencesEibb
000000000020561c	ldp	x8, x9, [x21, #0x180]
0000000000205620	cmp	x8, x9
0000000000205624	b.eq	0x205644
0000000000205628	mov	w10, #0x0
000000000020562c	ldr	w11, [x8], #0x8
0000000000205630	cmp	w11, w20
0000000000205634	cinc	w10, w10, eq
0000000000205638	cmp	x8, x9
000000000020563c	b.ne	0x20562c
0000000000205640	b	0x205648
0000000000205644	mov	w10, #0x0
0000000000205648	ldr	w8, [x22]
000000000020564c	add	w9, w10, w0
0000000000205650	cmp	w9, w8
0000000000205654	b.ge	0x205808
0000000000205658	cmp	w8, #0x2
000000000020565c	b.ne	0x205718
0000000000205660	ldr	x8, [x19]
0000000000205664	ldr	x8, [x8, #0x130]
0000000000205668	mov	x0, x19
000000000020566c	blr	x8
0000000000205670	cmp	w0, w20
0000000000205674	b.le	0x205a64
0000000000205678	ldr	x8, [x21, #0x128]
000000000020567c	ldr	x8, [x8, w20, uxtw #3]
0000000000205680	ldr	w8, [x8, #0x14]
0000000000205684	cmp	w8, #0x35
0000000000205688	b.hi	0x205944
000000000020568c	mov	w22, w20
0000000000205690	mov	w9, #0x1
0000000000205694	lsl	x9, x9, x8
0000000000205698	mov	x10, #0x8000
000000000020569c	movk	x10, #0x2, lsl #32
00000000002056a0	movk	x10, #0x8, lsl #48
00000000002056a4	tst	x9, x10
00000000002056a8	b.ne	0x2057a4
00000000002056ac	mov	w9, #0x1
00000000002056b0	lsl	x9, x9, x8
00000000002056b4	mov	x10, #0x10000
00000000002056b8	movk	x10, #0x4, lsl #32
00000000002056bc	movk	x10, #0x10, lsl #48
00000000002056c0	tst	x9, x10
00000000002056c4	b.ne	0x2057d8
00000000002056c8	mov	w9, #0x1
00000000002056cc	lsl	x9, x9, x8
00000000002056d0	mov	x10, #0x20000
00000000002056d4	movk	x10, #0x8, lsl #32
00000000002056d8	movk	x10, #0x20, lsl #48
00000000002056dc	tst	x9, x10
00000000002056e0	b.eq	0x205944
00000000002056e4	ldr	x8, [x19]
00000000002056e8	ldr	x8, [x8, #0x130]
00000000002056ec	mov	x0, x19
00000000002056f0	blr	x8
00000000002056f4	cmp	w0, w20
00000000002056f8	b.le	0x205808
00000000002056fc	mov	x0, x19
0000000000205700	bl	__ZNK10ccMolecule14GetValenceInfoEv
0000000000205704	ldr	x8, [x0, #0x30]
0000000000205708	ldr	w8, [x8, x22, lsl #2]
000000000020570c	cmp	w8, #0x6
0000000000205710	b.lt	0x205808
0000000000205714	b	0x205a64
0000000000205718	ldp	x8, x9, [x21, #0x198]
000000000020571c	cmp	x8, x9
0000000000205720	b.eq	0x205740
0000000000205724	ldr	w10, [x8]
0000000000205728	cmp	w10, w20
000000000020572c	b.eq	0x205740
0000000000205730	add	x8, x8, #0x8
0000000000205734	cmp	x8, x9
0000000000205738	b.ne	0x205724
000000000020573c	b	0x205748
0000000000205740	cmp	x8, x9
0000000000205744	b.ne	0x205a64
0000000000205748	mov	x0, x21
000000000020574c	mov	x1, x20
0000000000205750	bl	__ZNK8nomToken5NatchEi
0000000000205754	cmp	w0, #0x3
0000000000205758	b.lt	0x205768
000000000020575c	ldr	w8, [x22]
0000000000205760	cmp	w8, #0x2
0000000000205764	b.lt	0x205a64
0000000000205768	mov	x0, x21
000000000020576c	mov	x1, x20
0000000000205770	mov	w2, #0x0
0000000000205774	mov	w3, #0x0
0000000000205778	bl	__ZNK8nomToken12FreeValencesEibb
000000000020577c	ldp	x8, x9, [x21, #0x180]
0000000000205780	cmp	x8, x9
0000000000205784	b.eq	0x205810
0000000000205788	mov	w10, #0x0
000000000020578c	ldr	w11, [x8], #0x8
0000000000205790	cmp	w11, w20
0000000000205794	cinc	w10, w10, eq
0000000000205798	cmp	x8, x9
000000000020579c	b.ne	0x20578c
00000000002057a0	b	0x205814
00000000002057a4	ldr	x8, [x19]
00000000002057a8	ldr	x8, [x8, #0x130]
00000000002057ac	mov	x0, x19
00000000002057b0	blr	x8
00000000002057b4	cmp	w0, w20
00000000002057b8	b.le	0x205808
00000000002057bc	mov	x0, x19
00000000002057c0	bl	__ZNK10ccMolecule14GetValenceInfoEv
00000000002057c4	ldr	x8, [x0, #0x30]
00000000002057c8	ldr	w8, [x8, x22, lsl #2]
00000000002057cc	cmp	w8, #0x4
00000000002057d0	b.lt	0x205808
00000000002057d4	b	0x205a64
00000000002057d8	ldr	x8, [x19]
00000000002057dc	ldr	x8, [x8, #0x130]
00000000002057e0	mov	x0, x19
00000000002057e4	blr	x8
00000000002057e8	cmp	w0, w20
00000000002057ec	b.le	0x205808
00000000002057f0	mov	x0, x19
00000000002057f4	bl	__ZNK10ccMolecule14GetValenceInfoEv
00000000002057f8	ldr	x8, [x0, #0x30]
00000000002057fc	ldr	w8, [x8, x22, lsl #2]
0000000000205800	cmp	w8, #0x5
0000000000205804	b.ge	0x205a64
0000000000205808	mov	w0, #0x1
000000000020580c	b	0x205a68
0000000000205810	mov	w10, #0x0
0000000000205814	ldr	w8, [x22]
0000000000205818	sub	w8, w8, #0x1
000000000020581c	add	w9, w10, w0
0000000000205820	cmp	w9, w8
0000000000205824	b.ne	0x205a64
0000000000205828	mov	x0, x21
000000000020582c	mov	x1, x20
0000000000205830	bl	__ZNK8nomToken5NatchEi
0000000000205834	cmp	w0, #0x2
0000000000205838	b.lt	0x205a64
000000000020583c	mov	x0, x21
0000000000205840	mov	x1, x20
0000000000205844	mov	w2, #0x0
0000000000205848	bl	__ZNK8nomToken5BatchEii
000000000020584c	tbnz	w0, #0x1f, 0x205a64
0000000000205850	mov	x22, x0
0000000000205854	ldr	x8, [x19]
0000000000205858	ldr	x8, [x8, #0x138]
000000000020585c	mov	x0, x19
0000000000205860	blr	x8
0000000000205864	cmp	w0, w22
0000000000205868	b.le	0x205a64
000000000020586c	ldr	x8, [x21, #0x140]
0000000000205870	ldr	x8, [x8, w22, uxtw #3]
0000000000205874	ldr	w8, [x8, #0x1c]
0000000000205878	cmp	w8, #0x6
000000000020587c	b.ne	0x205a64
0000000000205880	ldr	x8, [x19]
0000000000205884	ldr	x8, [x8, #0x130]
0000000000205888	mov	x0, x19
000000000020588c	blr	x8
0000000000205890	cmp	w0, w20
0000000000205894	b.le	0x205a64
0000000000205898	ldr	x8, [x21, #0x128]
000000000020589c	ldr	x8, [x8, w20, uxtw #3]
00000000002058a0	ldr	w8, [x8, #0x14]
00000000002058a4	cmp	w8, #0x21
00000000002058a8	mov	w9, #0x1
00000000002058ac	lsl	x8, x9, x8
00000000002058b0	mov	x9, #0x80c0
00000000002058b4	movk	x9, #0x2, lsl #32
00000000002058b8	and	x8, x8, x9
00000000002058bc	ccmp	x8, #0x0, #0x4, ls
00000000002058c0	b.eq	0x205a64
00000000002058c4	mov	x0, x21
00000000002058c8	mov	x1, x20
00000000002058cc	bl	__ZNK8nomToken5NatchEi
00000000002058d0	cmp	w0, #0x2
00000000002058d4	b.lt	0x205808
00000000002058d8	mov	w22, #0x1
00000000002058dc	mov	x0, x21
00000000002058e0	mov	x1, x20
00000000002058e4	mov	x2, x22
00000000002058e8	bl	__ZNK8nomToken5BatchEii
00000000002058ec	tbnz	w0, #0x1f, 0x205a64
00000000002058f0	mov	x23, x0
00000000002058f4	ldr	x8, [x19]
00000000002058f8	ldr	x8, [x8, #0x138]
00000000002058fc	mov	x0, x19
0000000000205900	blr	x8
0000000000205904	cmp	w0, w23
0000000000205908	b.le	0x205a64
000000000020590c	ldr	x8, [x21, #0x140]
0000000000205910	ldr	x8, [x8, w23, uxtw #3]
0000000000205914	ldr	w8, [x8, #0x1c]
0000000000205918	cmp	w8, #0x6
000000000020591c	b.ne	0x205a64
0000000000205920	add	w22, w22, #0x1
0000000000205924	mov	x0, x21
0000000000205928	mov	x1, x20
000000000020592c	bl	__ZNK8nomToken5NatchEi
0000000000205930	mov	x8, x0
0000000000205934	mov	w0, #0x1
0000000000205938	cmp	w22, w8
000000000020593c	b.lt	0x2058dc
0000000000205940	b	0x205a68
0000000000205944	cmp	w8, #0x6
0000000000205948	b.ne	0x205a64
000000000020594c	mov	x0, x21
0000000000205950	mov	x1, x20
0000000000205954	bl	__ZNK8nomToken5NatchEi
0000000000205958	cmp	w0, #0x2
000000000020595c	b.ne	0x205a64
0000000000205960	mov	x0, x21
0000000000205964	mov	x1, x20
0000000000205968	mov	w2, #0x6
000000000020596c	bl	__ZNK8nomToken22NumAttachedBondsOfTypeEii
0000000000205970	cmp	w0, #0x1
0000000000205974	b.lt	0x205a64
0000000000205978	tbnz	w23, #0x0, 0x205808
000000000020597c	bl	__Z11csGetPTablev
0000000000205980	mov	x0, x21
0000000000205984	mov	x1, x20
0000000000205988	mov	w2, #0x0
000000000020598c	bl	__ZNK8nomToken5AatchEii
0000000000205990	tbnz	w0, #0x1f, 0x205a64
0000000000205994	mov	x22, x0
0000000000205998	ldr	x8, [x19]
000000000020599c	ldr	x8, [x8, #0x130]
00000000002059a0	mov	x0, x19
00000000002059a4	blr	x8
00000000002059a8	cmp	w0, w22
; ... (truncated 52 instructions)
```

### `nomToken::MakeCycloSugar(int, int)`

- **符号原名**：`__ZN8nomToken14MakeCycloSugarEii`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：297 行

```asm
0000000000214938	sub	sp, sp, #0xa0
000000000021493c	stp	x26, x25, [sp, #0x50]
0000000000214940	stp	x24, x23, [sp, #0x60]
0000000000214944	stp	x22, x21, [sp, #0x70]
0000000000214948	stp	x20, x19, [sp, #0x80]
000000000021494c	stp	x29, x30, [sp, #0x90]
0000000000214950	add	x29, sp, #0x90
0000000000214954	mov	x21, x2
0000000000214958	mov	x20, x1
000000000021495c	mov	x19, x0
0000000000214960	cmn	w1, #0x1
0000000000214964	b.eq	0x2149c8
0000000000214968	add	x22, x19, #0x48
000000000021496c	tbnz	w21, #0x1f, 0x214a10
0000000000214970	ldr	x8, [x22]
0000000000214974	ldr	x8, [x8, #0x130]
0000000000214978	mov	x0, x22
000000000021497c	blr	x8
0000000000214980	cmp	w0, w21
0000000000214984	b.gt	0x2149a8
0000000000214988	mov	w23, #-0x1
000000000021498c	str	w23, [sp, #0x30]
0000000000214990	add	x2, sp, #0x30
0000000000214994	mov	x0, x19
0000000000214998	mov	w1, #0x8
000000000021499c	bl	__ZN8nomToken12FindCarbonylEiRKi
00000000002149a0	cmn	w0, #0x1
00000000002149a4	b.eq	0x214bfc
00000000002149a8	ldr	x8, [x22]
00000000002149ac	ldr	x8, [x8, #0x130]
00000000002149b0	mov	x0, x22
00000000002149b4	blr	x8
00000000002149b8	mov	x23, x21
00000000002149bc	cmp	w0, w21
00000000002149c0	b.le	0x214a30
00000000002149c4	b	0x214a5c
00000000002149c8	mov	x0, x19
00000000002149cc	bl	__ZN8nomToken20HighestNumericLocantEv
00000000002149d0	mov	x22, x0
00000000002149d4	cmp	w0, #0x5
00000000002149d8	b.eq	0x214c1c
00000000002149dc	cmp	w22, #0x6
00000000002149e0	b.ne	0x214c60
00000000002149e4	adrp	x1, 1801 ; 0x91d000
00000000002149e8	add	x1, x1, #0x3d4 ; literal pool for: "o5"
00000000002149ec	add	x0, sp, #0x30
00000000002149f0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002149f4	add	x1, sp, #0x30
00000000002149f8	mov	x0, x19
00000000002149fc	mov	w2, #0x0
0000000000214a00	mov	w3, #0x0
0000000000214a04	mov	x4, #0x0
0000000000214a08	bl	__ZNK8nomToken15LocantToAtomNumERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEbbPb
0000000000214a0c	b	0x214c44
0000000000214a10	mov	w23, #-0x1
0000000000214a14	str	w23, [sp, #0x30]
0000000000214a18	add	x2, sp, #0x30
0000000000214a1c	mov	x0, x19
0000000000214a20	mov	w1, #0x8
0000000000214a24	bl	__ZN8nomToken12FindCarbonylEiRKi
0000000000214a28	cmn	w0, #0x1
0000000000214a2c	b.eq	0x214bfc
0000000000214a30	mov	w8, #-0x1
0000000000214a34	str	w8, [sp, #0x30]
0000000000214a38	add	x2, sp, #0x30
0000000000214a3c	mov	x0, x19
0000000000214a40	mov	w1, #0x8
0000000000214a44	bl	__ZN8nomToken12FindCarbonylEiRKi
0000000000214a48	mov	x1, x0
0000000000214a4c	mov	x0, x19
0000000000214a50	mov	w2, #0x0
0000000000214a54	bl	__ZNK8nomToken5AatchEii
0000000000214a58	mov	x23, x0
0000000000214a5c	mov	x0, x19
0000000000214a60	mov	x1, x23
0000000000214a64	bl	__ZNK8nomToken5NatchEi
0000000000214a68	cmp	w0, #0x1
0000000000214a6c	b.lt	0x214b14
0000000000214a70	mov	w24, #0x0
0000000000214a74	mov	x0, x19
0000000000214a78	mov	x1, x23
0000000000214a7c	mov	x2, x24
0000000000214a80	bl	__ZNK8nomToken5BatchEii
0000000000214a84	tbnz	w0, #0x1f, 0x214afc
0000000000214a88	mov	x25, x0
0000000000214a8c	ldr	x8, [x22]
0000000000214a90	ldr	x8, [x8, #0x138]
0000000000214a94	mov	x0, x22
0000000000214a98	blr	x8
0000000000214a9c	cmp	w0, w25
0000000000214aa0	b.le	0x214afc
0000000000214aa4	ldr	x8, [x19, #0x140]
0000000000214aa8	ldr	x8, [x8, w25, uxtw #3]
0000000000214aac	ldr	w8, [x8, #0x1c]
0000000000214ab0	cmp	w8, #0x2
0000000000214ab4	b.ne	0x214afc
0000000000214ab8	mov	x0, x19
0000000000214abc	mov	x1, x23
0000000000214ac0	mov	x2, x24
0000000000214ac4	bl	__ZNK8nomToken5AatchEii
0000000000214ac8	tbnz	w0, #0x1f, 0x214afc
0000000000214acc	mov	x25, x0
0000000000214ad0	ldr	x8, [x22]
0000000000214ad4	ldr	x8, [x8, #0x130]
0000000000214ad8	mov	x0, x22
0000000000214adc	blr	x8
0000000000214ae0	cmp	w0, w25
0000000000214ae4	b.le	0x214afc
0000000000214ae8	ldr	x8, [x19, #0x128]
0000000000214aec	ldr	x8, [x8, w25, uxtw #3]
0000000000214af0	ldr	w8, [x8, #0x14]
0000000000214af4	cmp	w8, #0x8
0000000000214af8	b.eq	0x214d14
0000000000214afc	add	w24, w24, #0x1
0000000000214b00	mov	x0, x19
0000000000214b04	mov	x1, x23
0000000000214b08	bl	__ZNK8nomToken5NatchEi
0000000000214b0c	cmp	w24, w0
0000000000214b10	b.lt	0x214a74
0000000000214b14	cmp	w21, #0x1
0000000000214b18	b.lt	0x214bf8
0000000000214b1c	mov	x0, x19
0000000000214b20	mov	x1, x23
0000000000214b24	bl	__ZNK8nomToken5NatchEi
0000000000214b28	cmp	w0, #0x1
0000000000214b2c	b.lt	0x214bf8
0000000000214b30	mov	w21, #0x0
0000000000214b34	mov	x0, x19
0000000000214b38	mov	x1, x23
0000000000214b3c	mov	x2, x21
0000000000214b40	bl	__ZNK8nomToken5BatchEii
0000000000214b44	tbnz	w0, #0x1f, 0x214b78
0000000000214b48	mov	x24, x0
0000000000214b4c	ldr	x8, [x22]
0000000000214b50	ldr	x8, [x8, #0x138]
0000000000214b54	mov	x0, x22
0000000000214b58	blr	x8
0000000000214b5c	cmp	w0, w24
0000000000214b60	b.le	0x214b78
0000000000214b64	ldr	x8, [x19, #0x140]
0000000000214b68	ldr	x8, [x8, w24, uxtw #3]
0000000000214b6c	ldr	w8, [x8, #0x1c]
0000000000214b70	cmp	w8, #0x1
0000000000214b74	b.ne	0x214be0
0000000000214b78	mov	x0, x19
0000000000214b7c	mov	x1, x23
0000000000214b80	mov	x2, x21
0000000000214b84	bl	__ZNK8nomToken5AatchEii
0000000000214b88	tbnz	w0, #0x1f, 0x214be0
0000000000214b8c	mov	x24, x0
0000000000214b90	ldr	x8, [x22]
0000000000214b94	ldr	x8, [x8, #0x130]
0000000000214b98	mov	x0, x22
0000000000214b9c	blr	x8
0000000000214ba0	cmp	w0, w24
0000000000214ba4	b.le	0x214be0
0000000000214ba8	ldr	x8, [x19, #0x128]
0000000000214bac	ldr	x8, [x8, w24, uxtw #3]
0000000000214bb0	ldr	w8, [x8, #0x14]
0000000000214bb4	cmp	w8, #0x8
0000000000214bb8	b.ne	0x214be0
0000000000214bbc	mov	x0, x19
0000000000214bc0	mov	x1, x23
0000000000214bc4	mov	x2, x21
0000000000214bc8	bl	__ZNK8nomToken5AatchEii
0000000000214bcc	mov	x1, x0
0000000000214bd0	mov	x0, x19
0000000000214bd4	bl	__ZNK8nomToken5NatchEi
0000000000214bd8	cmp	w0, #0x1
0000000000214bdc	b.eq	0x214d5c
0000000000214be0	add	w21, w21, #0x1
0000000000214be4	mov	x0, x19
0000000000214be8	mov	x1, x23
0000000000214bec	bl	__ZNK8nomToken5NatchEi
0000000000214bf0	cmp	w21, w0
0000000000214bf4	b.lt	0x214b34
0000000000214bf8	mov	w23, #-0x1
0000000000214bfc	mov	x0, x23
0000000000214c00	ldp	x29, x30, [sp, #0x90]
0000000000214c04	ldp	x20, x19, [sp, #0x80]
0000000000214c08	ldp	x22, x21, [sp, #0x70]
0000000000214c0c	ldp	x24, x23, [sp, #0x60]
0000000000214c10	ldp	x26, x25, [sp, #0x50]
0000000000214c14	add	sp, sp, #0xa0
0000000000214c18	ret
0000000000214c1c	adrp	x1, 1801 ; 0x91d000
0000000000214c20	add	x1, x1, #0x3d7 ; literal pool for: "o4"
0000000000214c24	add	x0, sp, #0x30
0000000000214c28	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000214c2c	add	x1, sp, #0x30
0000000000214c30	mov	x0, x19
0000000000214c34	mov	w2, #0x0
0000000000214c38	mov	w3, #0x0
0000000000214c3c	mov	x4, #0x0
0000000000214c40	bl	__ZNK8nomToken15LocantToAtomNumERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEbbPb
0000000000214c44	mov	x20, x0
0000000000214c48	ldrsb	w8, [sp, #0x47]
0000000000214c4c	tbz	w8, #0x1f, 0x214c58
0000000000214c50	ldr	x0, [sp, #0x30]
0000000000214c54	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000214c58	cmn	w20, #0x1
0000000000214c5c	b.ne	0x214968
0000000000214c60	adrp	x1, 1800 ; 0x91c000
0000000000214c64	add	x1, x1, #0x3c0 ; literal pool for: "o"
0000000000214c68	add	x0, sp, #0x18
0000000000214c6c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000214c70	mov	w8, #0x5
0000000000214c74	cmp	w22, #0x5
0000000000214c78	csel	w0, w22, w8, lt
0000000000214c7c	mov	x20, sp
0000000000214c80	mov	x8, sp
0000000000214c84	mov	x1, #0x0
0000000000214c88	bl	__ZN2cs8NumToStrEiPKc
0000000000214c8c	ldrb	w8, [sp, #0x17]
0000000000214c90	sxtb	w9, w8
0000000000214c94	ldp	x10, x11, [sp]
0000000000214c98	cmp	w9, #0x0
0000000000214c9c	csel	x1, x10, x20, lt
0000000000214ca0	csel	x2, x11, x8, lt
0000000000214ca4	add	x0, sp, #0x18
0000000000214ca8	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
0000000000214cac	ldr	q0, [x0]
0000000000214cb0	ldr	x8, [x0, #0x10]
0000000000214cb4	str	x8, [sp, #0x40]
0000000000214cb8	str	q0, [sp, #0x30]
0000000000214cbc	stp	xzr, xzr, [x0, #0x8]
0000000000214cc0	str	xzr, [x0]
0000000000214cc4	add	x1, sp, #0x30
0000000000214cc8	mov	x0, x19
0000000000214ccc	mov	w2, #0x0
0000000000214cd0	mov	w3, #0x0
0000000000214cd4	mov	x4, #0x0
0000000000214cd8	bl	__ZNK8nomToken15LocantToAtomNumERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEbbPb
0000000000214cdc	mov	x20, x0
0000000000214ce0	ldrsb	w8, [sp, #0x47]
0000000000214ce4	tbz	w8, #0x1f, 0x214cf0
0000000000214ce8	ldr	x0, [sp, #0x30]
0000000000214cec	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000214cf0	ldrsb	w8, [sp, #0x17]
0000000000214cf4	tbz	w8, #0x1f, 0x214d00
0000000000214cf8	ldr	x0, [sp]
0000000000214cfc	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000214d00	ldrsb	w8, [sp, #0x2f]
0000000000214d04	tbz	w8, #0x1f, 0x214968
0000000000214d08	ldr	x0, [sp, #0x18]
0000000000214d0c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000214d10	b	0x214968
0000000000214d14	mov	x0, x19
0000000000214d18	mov	x1, x23
0000000000214d1c	mov	x2, x24
; ... (truncated 47 instructions)
```

### `nomToken::MergeLocants(nomToken const&, int)`

- **符号原名**：`__ZN8nomToken12MergeLocantsERKS_i`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：293 行

```asm
0000000000203c10	sub	sp, sp, #0xc0
0000000000203c14	stp	x28, x27, [sp, #0x60]
0000000000203c18	stp	x26, x25, [sp, #0x70]
0000000000203c1c	stp	x24, x23, [sp, #0x80]
0000000000203c20	stp	x22, x21, [sp, #0x90]
0000000000203c24	stp	x20, x19, [sp, #0xa0]
0000000000203c28	stp	x29, x30, [sp, #0xb0]
0000000000203c2c	add	x29, sp, #0xb0
0000000000203c30	str	w2, [sp, #0x4]
0000000000203c34	mov	x23, x1
0000000000203c38	str	x0, [sp, #0x8]
0000000000203c3c	add	x21, x0, #0x168
0000000000203c40	adrp	x1, 1810 ; 0x915000
0000000000203c44	add	x1, x1, #0x4ee ; literal pool for: "a-t"
0000000000203c48	add	x0, sp, #0x40
0000000000203c4c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000203c50	add	x1, sp, #0x40
0000000000203c54	mov	x0, x21
0000000000203c58	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEiEENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE4findIS7_EENS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEERKT_
0000000000203c5c	str	x0, [sp, #0x18]
0000000000203c60	ldrsb	w8, [sp, #0x57]
0000000000203c64	tbz	w8, #0x1f, 0x203c70
0000000000203c68	ldr	x0, [sp, #0x40]
0000000000203c6c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000203c70	ldr	x19, [x23, #0x168]
0000000000203c74	add	x8, x23, #0x170
0000000000203c78	str	x8, [sp, #0x10]
0000000000203c7c	cmp	x19, x8
0000000000203c80	b.eq	0x204038
0000000000203c84	ldr	x8, [sp, #0x8]
0000000000203c88	add	x25, x8, #0x170
0000000000203c8c	mov	x26, #0x2727
0000000000203c90	movk	x26, #0x2727, lsl #16
0000000000203c94	movk	x26, #0x2727, lsl #32
0000000000203c98	movk	x26, #0x2727, lsl #48
0000000000203c9c	add	x27, sp, #0x40
0000000000203ca0	adrp	x23, 1810 ; 0x915000
0000000000203ca4	add	x23, x23, #0x4b1 ; literal pool for: "'"
0000000000203ca8	add	x22, x19, #0x20
0000000000203cac	ldrsb	w8, [x19, #0x37]
0000000000203cb0	tbnz	w8, #0x1f, 0x203cc8
0000000000203cb4	ldr	q0, [x22]
0000000000203cb8	str	q0, [sp, #0x40]
0000000000203cbc	ldr	x8, [x22, #0x10]
0000000000203cc0	str	x8, [sp, #0x50]
0000000000203cc4	b	0x203cd4
0000000000203cc8	ldp	x1, x2, [x19, #0x20]
0000000000203ccc	add	x0, sp, #0x40
0000000000203cd0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
0000000000203cd4	ldr	x8, [sp, #0x18]
0000000000203cd8	cmp	x25, x8
0000000000203cdc	b.eq	0x203d30
0000000000203ce0	ldrsb	w8, [sp, #0x57]
0000000000203ce4	tbnz	w8, #0x1f, 0x203d08
0000000000203ce8	and	w8, w8, #0xff
0000000000203cec	cmp	w8, #0x3
0000000000203cf0	b.lo	0x203d30
0000000000203cf4	ldrb	w8, [sp, #0x40]
0000000000203cf8	cmp	w8, #0x61
0000000000203cfc	b.ne	0x203d30
0000000000203d00	add	x8, sp, #0x40
0000000000203d04	b	0x203d24
0000000000203d08	ldr	x8, [sp, #0x48]
0000000000203d0c	cmp	x8, #0x2
0000000000203d10	b.ls	0x203d30
0000000000203d14	ldr	x8, [sp, #0x40]
0000000000203d18	ldrb	w9, [x8]
0000000000203d1c	cmp	w9, #0x61
0000000000203d20	b.ne	0x203d30
0000000000203d24	ldrb	w8, [x8, #0x1]
0000000000203d28	cmp	w8, #0x2d
0000000000203d2c	b.eq	0x203fec
0000000000203d30	mov	w24, #0x0
0000000000203d34	ldrsb	w8, [sp, #0x57]
0000000000203d38	tbnz	w8, #0x1f, 0x203d48
0000000000203d3c	cbz	w8, 0x203e64
0000000000203d40	add	x8, sp, #0x40
0000000000203d44	b	0x203d54
0000000000203d48	ldr	x8, [sp, #0x48]
0000000000203d4c	cbz	x8, 0x203e64
0000000000203d50	ldr	x8, [sp, #0x40]
0000000000203d54	ldrsb	w0, [x8]
0000000000203d58	tbnz	w0, #0x1f, 0x203d78
0000000000203d5c	adrp	x8, 1953 ; 0x9a4000
0000000000203d60	ldr	x8, [x8, #0xf8] ; literal pool symbol address: __DefaultRuneLocale
0000000000203d64	add	x8, x8, w0, uxtw #2
0000000000203d68	ldr	w8, [x8, #0x3c]
0000000000203d6c	mov	w9, #0x500
0000000000203d70	and	w0, w8, w9
0000000000203d74	b	0x203d80
0000000000203d78	mov	w1, #0x500
0000000000203d7c	bl	0x889364 ; symbol stub for: ___maskrune
0000000000203d80	cbz	w0, 0x203dd4
0000000000203d84	ldrsb	w8, [sp, #0x57]
0000000000203d88	ldr	x9, [sp, #0x40]
0000000000203d8c	cmp	w8, #0x0
0000000000203d90	csel	x8, x9, x27, lt
0000000000203d94	ldrb	w8, [x8]
0000000000203d98	sub	w8, w8, #0x41
0000000000203d9c	cmp	w8, #0x1a
0000000000203da0	b.lo	0x203dd4
0000000000203da4	add	x1, sp, #0x40
0000000000203da8	mov	x0, x21
0000000000203dac	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEiEENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE4findIS7_EENS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEERKT_
0000000000203db0	cmp	x25, x0
0000000000203db4	b.eq	0x203dd4
0000000000203db8	cmp	w24, #0xa
0000000000203dbc	b.hi	0x203dd4
0000000000203dc0	add	x0, sp, #0x40
0000000000203dc4	mov	x1, x23
0000000000203dc8	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
0000000000203dcc	add	w24, w24, #0x1
0000000000203dd0	b	0x203d34
0000000000203dd4	ldrsb	w8, [sp, #0x57]
0000000000203dd8	tbnz	w8, #0x1f, 0x203df0
0000000000203ddc	and	x8, x8, #0xff
0000000000203de0	cmp	w8, #0xb
0000000000203de4	b.lo	0x203e64
0000000000203de8	add	x20, sp, #0x40
0000000000203dec	b	0x203e00
0000000000203df0	ldr	x8, [sp, #0x48]
0000000000203df4	cmp	x8, #0xb
0000000000203df8	b.lt	0x203e64
0000000000203dfc	ldr	x20, [sp, #0x40]
0000000000203e00	add	x28, x20, x8
0000000000203e04	mov	x0, x20
0000000000203e08	sub	x2, x8, #0xa
0000000000203e0c	mov	w1, #0x27
0000000000203e10	bl	0x889670 ; symbol stub for: _memchr
0000000000203e14	cbz	x0, 0x203e64
0000000000203e18	ldr	x8, [x0]
0000000000203e1c	eor	x8, x8, x26
0000000000203e20	ldur	x9, [x0, #0x3]
0000000000203e24	eor	x9, x9, x26
0000000000203e28	orr	x8, x8, x9
0000000000203e2c	cbz	x8, 0x203e44
0000000000203e30	add	x0, x0, #0x1
0000000000203e34	sub	x8, x28, x0
0000000000203e38	cmp	x8, #0xb
0000000000203e3c	b.ge	0x203e08
0000000000203e40	b	0x203e64
0000000000203e44	cmp	x0, x28
0000000000203e48	b.eq	0x203e64
0000000000203e4c	sub	x8, x0, x20
0000000000203e50	cmn	x8, #0x1
0000000000203e54	b.ne	0x203fec
0000000000203e58	cmp	w24, #0xb
0000000000203e5c	b.lo	0x203e6c
0000000000203e60	b	0x203fec
0000000000203e64	cmp	w24, #0xa
0000000000203e68	b.hi	0x203fec
0000000000203e6c	ldr	w8, [x19, #0x38]
0000000000203e70	ldr	w9, [sp, #0x4]
0000000000203e74	add	w2, w8, w9
0000000000203e78	add	x1, sp, #0x40
0000000000203e7c	ldr	x0, [sp, #0x8]
0000000000203e80	bl	__ZN8nomToken9AddLocantERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEi
0000000000203e84	ldrsb	w9, [x19, #0x37]
0000000000203e88	and	x8, x9, #0xff
0000000000203e8c	tbnz	w9, #0x1f, 0x203ea0
0000000000203e90	mov	x9, x22
0000000000203e94	cmp	w8, #0x1
0000000000203e98	b.hi	0x203eb0
0000000000203e9c	b	0x203fec
0000000000203ea0	ldr	x9, [x19, #0x28]
0000000000203ea4	cmp	x9, #0x1
0000000000203ea8	b.ls	0x203fec
0000000000203eac	ldr	x9, [x22]
0000000000203eb0	ldrsb	w9, [x9]
0000000000203eb4	tbnz	w9, #0x1f, 0x203fec
0000000000203eb8	and	x9, x9, #0xff
0000000000203ebc	adrp	x10, 1953 ; 0x9a4000
0000000000203ec0	ldr	x10, [x10, #0xf8] ; literal pool symbol address: __DefaultRuneLocale
0000000000203ec4	add	x9, x10, x9, lsl #2
0000000000203ec8	ldr	w9, [x9, #0x3c]
0000000000203ecc	tbz	w9, #0xa, 0x203fec
0000000000203ed0	mov	x9, x22
0000000000203ed4	tbz	w8, #0x7, 0x203edc
0000000000203ed8	ldp	x9, x8, [x19, #0x20]
0000000000203edc	add	x8, x8, x9
0000000000203ee0	ldursb	w0, [x8, #-0x1]
0000000000203ee4	tbnz	w0, #0x1f, 0x203f00
0000000000203ee8	adrp	x8, 1953 ; 0x9a4000
0000000000203eec	ldr	x8, [x8, #0xf8] ; literal pool symbol address: __DefaultRuneLocale
0000000000203ef0	add	x8, x8, w0, uxtw #2
0000000000203ef4	ldr	w8, [x8, #0x3c]
0000000000203ef8	and	w0, w8, #0x100
0000000000203efc	b	0x203f08
0000000000203f00	mov	w1, #0x100
0000000000203f04	bl	0x889364 ; symbol stub for: ___maskrune
0000000000203f08	cbz	w0, 0x203fec
0000000000203f0c	ldrsb	w8, [x19, #0x37]
0000000000203f10	tbnz	w8, #0x1f, 0x203f20
0000000000203f14	and	x8, x8, #0xff
0000000000203f18	mov	x9, x22
0000000000203f1c	b	0x203f24
0000000000203f20	ldp	x9, x8, [x19, #0x20]
0000000000203f24	add	x8, x8, x9
0000000000203f28	ldursb	w0, [x8, #-0x2]
0000000000203f2c	tbnz	w0, #0x1f, 0x203f48
0000000000203f30	adrp	x8, 1953 ; 0x9a4000
0000000000203f34	ldr	x8, [x8, #0xf8] ; literal pool symbol address: __DefaultRuneLocale
0000000000203f38	add	x8, x8, w0, uxtw #2
0000000000203f3c	ldr	w8, [x8, #0x3c]
0000000000203f40	and	w0, w8, #0x100
0000000000203f44	b	0x203f50
0000000000203f48	mov	w1, #0x100
0000000000203f4c	bl	0x889364 ; symbol stub for: ___maskrune
0000000000203f50	cbnz	w0, 0x203fec
0000000000203f54	ldrsb	w8, [x19, #0x37]
0000000000203f58	tbnz	w8, #0x1f, 0x203f70
0000000000203f5c	ldr	q0, [x22]
0000000000203f60	str	q0, [sp, #0x20]
0000000000203f64	ldr	x8, [x22, #0x10]
0000000000203f68	str	x8, [sp, #0x30]
0000000000203f6c	b	0x203f7c
0000000000203f70	ldp	x1, x2, [x19, #0x20]
0000000000203f74	add	x0, sp, #0x20
0000000000203f78	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
0000000000203f7c	add	x1, sp, #0x20
0000000000203f80	mov	x0, x21
0000000000203f84	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEiEENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE4findIS7_EENS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEERKT_
0000000000203f88	cmp	x25, x0
0000000000203f8c	b.eq	0x203fc4
0000000000203f90	ldrb	w8, [sp, #0x37]
0000000000203f94	sxtb	w9, w8
0000000000203f98	ldp	x10, x11, [sp, #0x20]
0000000000203f9c	cmp	w9, #0x0
0000000000203fa0	add	x9, sp, #0x20
0000000000203fa4	csel	x9, x10, x9, lt
0000000000203fa8	csel	x8, x11, x8, lt
0000000000203fac	add	x8, x9, x8
0000000000203fb0	sub	x1, x8, #0x1
0000000000203fb4	add	x0, sp, #0x20
0000000000203fb8	mov	w2, #0x27
0000000000203fbc	bl	0x888d1c ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6insertENS_11__wrap_iterIPKcEEc
0000000000203fc0	b	0x203f7c
0000000000203fc4	ldr	w8, [x19, #0x38]
0000000000203fc8	ldr	w9, [sp, #0x4]
0000000000203fcc	add	w2, w8, w9
0000000000203fd0	add	x1, sp, #0x20
0000000000203fd4	ldr	x0, [sp, #0x8]
0000000000203fd8	bl	__ZN8nomToken9AddLocantERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEi
0000000000203fdc	ldrsb	w8, [sp, #0x37]
0000000000203fe0	tbz	w8, #0x1f, 0x203fec
0000000000203fe4	ldr	x0, [sp, #0x20]
0000000000203fe8	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000203fec	ldrsb	w8, [sp, #0x57]
0000000000203ff0	tbz	w8, #0x1f, 0x203ffc
0000000000203ff4	ldr	x0, [sp, #0x40]
; ... (truncated 43 instructions)
```

### `nomToken::UnPrimePartial(int, nomToken const*) const`

- **符号原名**：`__ZNK8nomToken14UnPrimePartialEiPKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：285 行

```asm
00000000002bdac4	sub	sp, sp, #0xe0
00000000002bdac8	stp	x28, x27, [sp, #0x80]
00000000002bdacc	stp	x26, x25, [sp, #0x90]
00000000002bdad0	stp	x24, x23, [sp, #0xa0]
00000000002bdad4	stp	x22, x21, [sp, #0xb0]
00000000002bdad8	stp	x20, x19, [sp, #0xc0]
00000000002bdadc	stp	x29, x30, [sp, #0xd0]
00000000002bdae0	add	x29, sp, #0xd0
00000000002bdae4	mov	x24, x2
00000000002bdae8	mov	x22, x1
00000000002bdaec	mov	x21, x0
00000000002bdaf0	mov	x20, x8
00000000002bdaf4	add	x19, x0, #0x18
00000000002bdaf8	ldrsb	w8, [x0, #0x2f]
00000000002bdafc	tbnz	w8, #0x1f, 0x2bdb50
00000000002bdb00	and	x8, x8, #0xff
00000000002bdb04	cbz	w8, 0x2bdb20
00000000002bdb08	add	x8, x8, x19
00000000002bdb0c	ldurb	w8, [x8, #-0x1]
00000000002bdb10	cmp	w8, #0x27
00000000002bdb14	b.ne	0x2bdb20
00000000002bdb18	cbnz	x24, 0x2bdb70
00000000002bdb1c	b	0x2bde20
00000000002bdb20	ldr	q0, [x19]
00000000002bdb24	str	q0, [x20]
00000000002bdb28	ldr	x8, [x19, #0x10]
00000000002bdb2c	str	x8, [x20, #0x10]
00000000002bdb30	ldp	x29, x30, [sp, #0xd0]
00000000002bdb34	ldp	x20, x19, [sp, #0xc0]
00000000002bdb38	ldp	x22, x21, [sp, #0xb0]
00000000002bdb3c	ldp	x24, x23, [sp, #0xa0]
00000000002bdb40	ldp	x26, x25, [sp, #0x90]
00000000002bdb44	ldp	x28, x27, [sp, #0x80]
00000000002bdb48	add	sp, sp, #0xe0
00000000002bdb4c	ret
00000000002bdb50	ldr	x9, [x21, #0x20]
00000000002bdb54	cbz	x9, 0x2bdcc4
00000000002bdb58	ldr	x8, [x19]
00000000002bdb5c	add	x9, x9, x8
00000000002bdb60	ldurb	w9, [x9, #-0x1]
00000000002bdb64	cmp	w9, #0x27
00000000002bdb68	b.ne	0x2bdcc4
00000000002bdb6c	cbz	x24, 0x2bde1c
00000000002bdb70	str	x19, [sp, #0x10]
00000000002bdb74	add	x8, sp, #0x60
00000000002bdb78	mov	x0, x21
00000000002bdb7c	bl	__ZNK8nomToken7UnPrimeEv
00000000002bdb80	ldrb	w8, [sp, #0x77]
00000000002bdb84	sxtb	w9, w8
00000000002bdb88	ldr	x10, [sp, #0x68]
00000000002bdb8c	cmp	w9, #0x0
00000000002bdb90	csel	x25, x10, x8, lt
00000000002bdb94	add	x1, x25, #0x1
00000000002bdb98	add	x19, sp, #0x48
00000000002bdb9c	add	x0, sp, #0x48
00000000002bdba0	add	x2, sp, #0x30
00000000002bdba4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ENS_24__uninitialized_size_tagEmRKS4_
00000000002bdba8	add	x23, x24, #0x168
00000000002bdbac	ldrsb	w8, [sp, #0x5f]
00000000002bdbb0	ldr	x9, [sp, #0x48]
00000000002bdbb4	cmp	w8, #0x0
00000000002bdbb8	csel	x26, x9, x19, lt
00000000002bdbbc	cbz	x25, 0x2bdbe0
00000000002bdbc0	ldrsb	w8, [sp, #0x77]
00000000002bdbc4	ldr	x9, [sp, #0x60]
00000000002bdbc8	cmp	w8, #0x0
00000000002bdbcc	add	x8, sp, #0x60
00000000002bdbd0	csel	x1, x9, x8, lt
00000000002bdbd4	mov	x0, x26
00000000002bdbd8	mov	x2, x25
00000000002bdbdc	bl	0x889694 ; symbol stub for: _memmove
00000000002bdbe0	mov	w8, #0x27
00000000002bdbe4	strh	w8, [x26, x25]
00000000002bdbe8	add	x1, sp, #0x48
00000000002bdbec	mov	x0, x23
00000000002bdbf0	bl	__ZNKSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEiEENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE4findIS7_EENS_21__tree_const_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEERKT_
00000000002bdbf4	mov	x25, x0
00000000002bdbf8	add	x27, x24, #0x170
00000000002bdbfc	ldrsb	w8, [sp, #0x5f]
00000000002bdc00	tbz	w8, #0x1f, 0x2bdc0c
00000000002bdc04	ldr	x0, [sp, #0x48]
00000000002bdc08	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002bdc0c	cmp	x27, x25
00000000002bdc10	b.eq	0x2bdd14
00000000002bdc14	str	x20, [sp, #0x8]
00000000002bdc18	add	x28, sp, #0x48
00000000002bdc1c	mov	w19, #0x27
00000000002bdc20	mov	x20, x22
00000000002bdc24	adrp	x24, 1624 ; 0x915000
00000000002bdc28	add	x24, x24, #0x4b1 ; literal pool for: "'"
00000000002bdc2c	ldrb	w8, [sp, #0x77]
00000000002bdc30	sxtb	w9, w8
00000000002bdc34	ldr	x10, [sp, #0x68]
00000000002bdc38	cmp	w9, #0x0
00000000002bdc3c	csel	x25, x10, x8, lt
00000000002bdc40	add	x1, x25, #0x1
00000000002bdc44	add	x0, sp, #0x48
00000000002bdc48	add	x2, sp, #0x30
00000000002bdc4c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ENS_24__uninitialized_size_tagEmRKS4_
00000000002bdc50	ldrsb	w8, [sp, #0x5f]
00000000002bdc54	ldr	x9, [sp, #0x48]
00000000002bdc58	cmp	w8, #0x0
00000000002bdc5c	csel	x26, x9, x28, lt
00000000002bdc60	cbz	x25, 0x2bdc84
00000000002bdc64	ldrsb	w8, [sp, #0x77]
00000000002bdc68	ldr	x9, [sp, #0x60]
00000000002bdc6c	cmp	w8, #0x0
00000000002bdc70	add	x8, sp, #0x60
00000000002bdc74	csel	x1, x9, x8, lt
00000000002bdc78	mov	x0, x26
00000000002bdc7c	mov	x2, x25
00000000002bdc80	bl	0x889694 ; symbol stub for: _memmove
00000000002bdc84	strh	w19, [x26, x25]
00000000002bdc88	add	x1, sp, #0x48
00000000002bdc8c	mov	x0, x23
00000000002bdc90	bl	__ZNKSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEiEENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE4findIS7_EENS_21__tree_const_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEERKT_
00000000002bdc94	mov	x25, x0
00000000002bdc98	ldrsb	w8, [sp, #0x5f]
00000000002bdc9c	tbz	w8, #0x1f, 0x2bdca8
00000000002bdca0	ldr	x0, [sp, #0x48]
00000000002bdca4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002bdca8	cmp	x27, x25
00000000002bdcac	b.eq	0x2bdcec
00000000002bdcb0	add	x0, sp, #0x60
00000000002bdcb4	mov	x1, x24
00000000002bdcb8	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000002bdcbc	add	w20, w20, w22
00000000002bdcc0	b	0x2bdc2c
00000000002bdcc4	ldp	x1, x2, [x21, #0x18]
00000000002bdcc8	mov	x0, x20
00000000002bdccc	ldp	x29, x30, [sp, #0xd0]
00000000002bdcd0	ldp	x20, x19, [sp, #0xc0]
00000000002bdcd4	ldp	x22, x21, [sp, #0xb0]
00000000002bdcd8	ldp	x24, x23, [sp, #0xa0]
00000000002bdcdc	ldp	x26, x25, [sp, #0x90]
00000000002bdce0	ldp	x28, x27, [sp, #0x80]
00000000002bdce4	add	sp, sp, #0xe0
00000000002bdce8	b	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000002bdcec	sxtw	x22, w20
00000000002bdcf0	add	x0, sp, #0x48
00000000002bdcf4	mov	x1, x22
00000000002bdcf8	mov	w2, #0x27
00000000002bdcfc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006Emc
00000000002bdd00	ldr	x19, [sp, #0x10]
00000000002bdd04	ldrsb	w8, [x21, #0x2f]
00000000002bdd08	tbnz	w8, #0x1f, 0x2bdd24
00000000002bdd0c	and	x8, x8, #0xff
00000000002bdd10	b	0x2bdd28
00000000002bdd14	ldr	q0, [sp, #0x60]
00000000002bdd18	str	q0, [x20]
00000000002bdd1c	ldr	x8, [sp, #0x70]
00000000002bdd20	b	0x2bdb2c
00000000002bdd24	ldp	x19, x8, [x21, #0x18]
00000000002bdd28	ldrb	w9, [sp, #0x5f]
00000000002bdd2c	sxtb	w10, w9
00000000002bdd30	ldp	x11, x12, [sp, #0x48]
00000000002bdd34	cmp	w10, #0x0
00000000002bdd38	add	x10, sp, #0x48
00000000002bdd3c	csel	x23, x11, x10, lt
00000000002bdd40	csel	x24, x12, x9, lt
00000000002bdd44	cbz	x24, 0x2bdd60
00000000002bdd48	cmp	x8, x24
00000000002bdd4c	b.ge	0x2bde58
00000000002bdd50	ldr	x8, [sp, #0x8]
00000000002bdd54	mov	x0, x21
00000000002bdd58	bl	__ZNK8nomToken7UnPrimeEv
00000000002bdd5c	b	0x2bddf8
00000000002bdd60	mov	x23, #0x0
00000000002bdd64	add	x0, sp, #0x30
00000000002bdd68	add	x4, sp, #0x18
00000000002bdd6c	ldr	x20, [sp, #0x10]
00000000002bdd70	mov	x1, x20
00000000002bdd74	mov	x2, #0x0
00000000002bdd78	mov	x3, x23
00000000002bdd7c	bl	0x888da0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2ERKS5_mmRKS4_
00000000002bdd80	add	x2, x23, x22
00000000002bdd84	add	x19, sp, #0x18
00000000002bdd88	add	x0, sp, #0x18
00000000002bdd8c	sub	x4, x29, #0x58
00000000002bdd90	mov	x1, x20
00000000002bdd94	mov	x3, #-0x1
00000000002bdd98	bl	0x888da0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2ERKS5_mmRKS4_
00000000002bdd9c	ldrb	w8, [sp, #0x2f]
00000000002bdda0	sxtb	w9, w8
00000000002bdda4	ldp	x10, x11, [sp, #0x18]
00000000002bdda8	cmp	w9, #0x0
00000000002bddac	csel	x1, x10, x19, lt
00000000002bddb0	csel	x2, x11, x8, lt
00000000002bddb4	add	x0, sp, #0x30
00000000002bddb8	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000002bddbc	ldr	x9, [sp, #0x8]
00000000002bddc0	ldr	q0, [x0]
00000000002bddc4	ldr	x8, [x0, #0x10]
00000000002bddc8	str	x8, [x9, #0x10]
00000000002bddcc	str	q0, [x9]
00000000002bddd0	stp	xzr, xzr, [x0, #0x8]
00000000002bddd4	str	xzr, [x0]
00000000002bddd8	ldrsb	w8, [sp, #0x2f]
00000000002bdddc	tbz	w8, #0x1f, 0x2bdde8
00000000002bdde0	ldr	x0, [sp, #0x18]
00000000002bdde4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002bdde8	ldrsb	w8, [sp, #0x47]
00000000002bddec	tbz	w8, #0x1f, 0x2bddf8
00000000002bddf0	ldr	x0, [sp, #0x30]
00000000002bddf4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002bddf8	ldrsb	w8, [sp, #0x5f]
00000000002bddfc	tbz	w8, #0x1f, 0x2bde08
00000000002bde00	ldr	x0, [sp, #0x48]
00000000002bde04	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002bde08	ldrsb	w8, [sp, #0x77]
00000000002bde0c	tbz	w8, #0x1f, 0x2bdb30
00000000002bde10	ldr	x0, [sp, #0x60]
00000000002bde14	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002bde18	b	0x2bdb30
00000000002bde1c	mov	x19, x8
00000000002bde20	mov	x0, x19
00000000002bde24	mov	w1, #0x27
00000000002bde28	bl	0x889b50 ; symbol stub for: _strchr
00000000002bde2c	sub	x2, x0, x19
00000000002bde30	mov	x0, x20
00000000002bde34	mov	x1, x19
00000000002bde38	ldp	x29, x30, [sp, #0xd0]
00000000002bde3c	ldp	x20, x19, [sp, #0xc0]
00000000002bde40	ldp	x22, x21, [sp, #0xb0]
00000000002bde44	ldp	x24, x23, [sp, #0xa0]
00000000002bde48	ldp	x26, x25, [sp, #0x90]
00000000002bde4c	ldp	x28, x27, [sp, #0x80]
00000000002bde50	add	sp, sp, #0xe0
00000000002bde54	b	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006EPKcm
00000000002bde58	add	x20, x19, x8
00000000002bde5c	ldrsb	w25, [x23]
00000000002bde60	mov	x0, x19
00000000002bde64	sub	x8, x8, x24
00000000002bde68	adds	x2, x8, #0x1
00000000002bde6c	b.hs	0x2bdd50
00000000002bde70	mov	x1, x25
00000000002bde74	bl	0x889670 ; symbol stub for: _memchr
00000000002bde78	cbz	x0, 0x2bdd50
00000000002bde7c	mov	x26, x0
00000000002bde80	mov	x1, x23
00000000002bde84	mov	x2, x24
00000000002bde88	bl	0x88967c ; symbol stub for: _memcmp
00000000002bde8c	cbz	w0, 0x2bdea4
00000000002bde90	add	x0, x26, #0x1
00000000002bde94	sub	x8, x20, x0
00000000002bde98	cmp	x8, x24
00000000002bde9c	b.ge	0x2bde64
00000000002bdea0	b	0x2bdd50
00000000002bdea4	cmp	x26, x20
00000000002bdea8	b.eq	0x2bdd50
; ... (truncated 35 instructions)
```

### `nomToken::InsertSugarKeto(nomToken&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, bool)`

- **符号原名**：`__ZN8nomToken15InsertSugarKetoERS_RKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEEb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：280 行

```asm
0000000000204818	sub	sp, sp, #0xc0
000000000020481c	stp	x26, x25, [sp, #0x70]
0000000000204820	stp	x24, x23, [sp, #0x80]
0000000000204824	stp	x22, x21, [sp, #0x90]
0000000000204828	stp	x20, x19, [sp, #0xa0]
000000000020482c	stp	x29, x30, [sp, #0xb0]
0000000000204830	add	x29, sp, #0xb0
0000000000204834	mov	x23, x3
0000000000204838	mov	x20, x2
000000000020483c	mov	x19, x1
0000000000204840	mov	x21, x0
0000000000204844	ldp	x25, x22, [x0, #0x128]
0000000000204848	bl	__ZN8nomToken13MergeMoleculeERS_
000000000020484c	ldrsb	w8, [x20, #0x17]
0000000000204850	ldr	x9, [x20]
0000000000204854	cmp	w8, #0x0
0000000000204858	csel	x0, x9, x20, lt
000000000020485c	bl	__ZN2cs10csStrToIntEPKc
0000000000204860	sub	w0, w0, #0x1
0000000000204864	add	x8, sp, #0x58
0000000000204868	mov	x1, #0x0
000000000020486c	bl	__ZN2cs8NumToStrEiPKc
0000000000204870	add	x1, sp, #0x58
0000000000204874	mov	x0, x21
0000000000204878	mov	w2, #0x0
000000000020487c	mov	w3, #0x0
0000000000204880	mov	x4, #0x0
0000000000204884	bl	__ZNK8nomToken15LocantToAtomNumERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEbbPb
0000000000204888	mov	x24, x0
000000000020488c	sub	x8, x22, x25
0000000000204890	lsr	x22, x8, #3
0000000000204894	ldrsb	w8, [sp, #0x6f]
0000000000204898	tbz	w8, #0x1f, 0x2048a4
000000000020489c	ldr	x0, [sp, #0x58]
00000000002048a0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002048a4	mov	x0, x21
00000000002048a8	mov	x1, x20
00000000002048ac	mov	w2, #0x0
00000000002048b0	mov	w3, #0x0
00000000002048b4	mov	x4, #0x0
00000000002048b8	bl	__ZNK8nomToken15LocantToAtomNumERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEbbPb
00000000002048bc	mov	x1, x0
00000000002048c0	mov	x0, x21
00000000002048c4	mov	x2, x24
00000000002048c8	bl	__ZN8nomToken9BreakBondEii
00000000002048cc	mov	x0, x21
00000000002048d0	mov	x1, x20
00000000002048d4	mov	w2, #0x0
00000000002048d8	mov	w3, #0x0
00000000002048dc	mov	x4, #0x0
00000000002048e0	bl	__ZNK8nomToken15LocantToAtomNumERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEbbPb
00000000002048e4	mov	x1, x0
00000000002048e8	mov	x0, x21
00000000002048ec	mov	x2, x22
00000000002048f0	mov	w3, #0x1
00000000002048f4	mov	w4, #0x0
00000000002048f8	bl	__ZN8nomToken10CreateBondEiisb
00000000002048fc	cmn	w24, #0x1
0000000000204900	b.eq	0x204ac8
0000000000204904	mov	x0, x21
0000000000204908	mov	x1, x24
000000000020490c	mov	x2, x22
0000000000204910	mov	w3, #0x1
0000000000204914	mov	w4, #0x0
0000000000204918	bl	__ZN8nomToken10CreateBondEiisb
000000000020491c	tbnz	w23, #0x0, 0x204a24
0000000000204920	ldp	x9, x8, [x19, #0x128]
0000000000204924	sub	x8, x8, x9
0000000000204928	lsr	x8, x8, #3
000000000020492c	cmp	w8, #0x1
0000000000204930	b.le	0x204a24
0000000000204934	adrp	x1, 1811 ; 0x917000
0000000000204938	add	x1, x1, #0x987 ; literal pool for: "1"
000000000020493c	add	x0, sp, #0x58
0000000000204940	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000204944	add	x1, sp, #0x58
0000000000204948	mov	x0, x21
000000000020494c	mov	w2, #0x0
0000000000204950	mov	w3, #0x0
0000000000204954	mov	x4, #0x0
0000000000204958	bl	__ZNK8nomToken15LocantToAtomNumERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEbbPb
000000000020495c	mov	x23, x0
0000000000204960	adrp	x1, 1817 ; 0x91d000
0000000000204964	add	x1, x1, #0x157 ; literal pool for: "o1"
0000000000204968	add	x0, sp, #0x40
000000000020496c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000204970	add	x1, sp, #0x40
0000000000204974	mov	x0, x21
0000000000204978	mov	w2, #0x0
000000000020497c	mov	w3, #0x0
0000000000204980	mov	x4, #0x0
0000000000204984	bl	__ZNK8nomToken15LocantToAtomNumERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEbbPb
0000000000204988	mov	x2, x0
000000000020498c	mov	x0, x21
0000000000204990	mov	x1, x23
0000000000204994	bl	__ZNK8nomToken8FindBondEii
0000000000204998	mov	x23, x0
000000000020499c	ldrsb	w8, [sp, #0x57]
00000000002049a0	tbz	w8, #0x1f, 0x2049ac
00000000002049a4	ldr	x0, [sp, #0x40]
00000000002049a8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002049ac	ldrsb	w8, [sp, #0x6f]
00000000002049b0	tbz	w8, #0x1f, 0x2049bc
00000000002049b4	ldr	x0, [sp, #0x58]
00000000002049b8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002049bc	tbnz	w23, #0x1f, 0x204a24
00000000002049c0	mov	x24, x21
00000000002049c4	ldr	x8, [x24, #0x48]!
00000000002049c8	ldr	x8, [x8, #0x138]
00000000002049cc	mov	x0, x24
00000000002049d0	blr	x8
00000000002049d4	cmp	w0, w23
00000000002049d8	b.le	0x204a24
00000000002049dc	ldr	x8, [x21, #0x140]
00000000002049e0	ldr	x8, [x8, w23, uxtw #3]
00000000002049e4	ldr	w8, [x8, #0x1c]
00000000002049e8	cmp	w8, #0x2
00000000002049ec	b.ne	0x204a24
00000000002049f0	ldr	x8, [x24]
00000000002049f4	ldr	x8, [x8, #0x138]
00000000002049f8	mov	x0, x24
00000000002049fc	blr	x8
0000000000204a00	cmp	w0, w23
0000000000204a04	b.le	0x204a24
0000000000204a08	mov	w8, w23
0000000000204a0c	ldr	x9, [x21, #0x140]
0000000000204a10	ldr	x8, [x9, x8, lsl #3]
0000000000204a14	mov	w9, #0x1
0000000000204a18	str	w9, [x8, #0x1c]
0000000000204a1c	mov	x0, x24
0000000000204a20	bl	__ZN10ccMolecule8ModifiedEv
0000000000204a24	ldrsb	w8, [x20, #0x17]
0000000000204a28	ldr	x9, [x20]
0000000000204a2c	cmp	w8, #0x0
0000000000204a30	csel	x0, x9, x20, lt
0000000000204a34	bl	__ZN2cs10csStrToIntEPKc
0000000000204a38	mov	x2, x0
0000000000204a3c	mov	x0, x21
0000000000204a40	mov	w1, #0x1
0000000000204a44	bl	__ZN8nomToken16IncrementLocantsEii
0000000000204a48	mov	x0, x21
0000000000204a4c	mov	x1, x20
0000000000204a50	mov	x2, x22
0000000000204a54	bl	__ZN8nomToken9AddLocantERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEi
0000000000204a58	mov	x0, x21
0000000000204a5c	mov	x1, x19
0000000000204a60	mov	x2, x22
0000000000204a64	bl	__ZN8nomToken15MergeHeldStereoERKS_i
0000000000204a68	ldp	x9, x8, [x19, #0x128]
0000000000204a6c	sub	x8, x8, x9
0000000000204a70	lsr	x8, x8, #3
0000000000204a74	cmp	w8, #0x1
0000000000204a78	b.lt	0x204aac
0000000000204a7c	mov	w23, #0x0
0000000000204a80	add	x20, x21, #0x260
0000000000204a84	add	w1, w22, w23
0000000000204a88	mov	x0, x20
0000000000204a8c	mov	w2, #0x1
0000000000204a90	bl	__ZN5ccSet6SetMemEib
0000000000204a94	add	w23, w23, #0x1
0000000000204a98	ldp	x9, x8, [x19, #0x128]
0000000000204a9c	sub	x8, x8, x9
0000000000204aa0	lsr	x8, x8, #3
0000000000204aa4	cmp	w23, w8
0000000000204aa8	b.lt	0x204a84
0000000000204aac	ldp	x29, x30, [sp, #0xb0]
0000000000204ab0	ldp	x20, x19, [sp, #0xa0]
0000000000204ab4	ldp	x22, x21, [sp, #0x90]
0000000000204ab8	ldp	x24, x23, [sp, #0x80]
0000000000204abc	ldp	x26, x25, [sp, #0x70]
0000000000204ac0	add	sp, sp, #0xc0
0000000000204ac4	ret
0000000000204ac8	mov	w0, #0x18
0000000000204acc	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
0000000000204ad0	mov	x19, x0
0000000000204ad4	adrp	x1, 1817 ; 0x91d000
0000000000204ad8	add	x1, x1, #0x0 ; literal pool for: "Could not identify locant '"
0000000000204adc	add	x0, sp, #0x8
0000000000204ae0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000204ae4	ldrb	w8, [x20, #0x17]
0000000000204ae8	sxtb	w9, w8
0000000000204aec	ldp	x10, x11, [x20]
0000000000204af0	cmp	w9, #0x0
0000000000204af4	csel	x1, x10, x20, lt
0000000000204af8	csel	x2, x11, x8, lt
0000000000204afc	add	x0, sp, #0x8
0000000000204b00	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
0000000000204b04	ldr	q0, [x0]
0000000000204b08	ldr	x8, [x0, #0x10]
0000000000204b0c	str	x8, [sp, #0x30]
0000000000204b10	str	q0, [sp, #0x20]
0000000000204b14	stp	xzr, xzr, [x0, #0x8]
0000000000204b18	str	xzr, [x0]
0000000000204b1c	adrp	x1, 1809 ; 0x915000
0000000000204b20	add	x1, x1, #0x4b1 ; literal pool for: "'"
0000000000204b24	add	x0, sp, #0x20
0000000000204b28	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
0000000000204b2c	ldr	q0, [x0]
0000000000204b30	ldr	x8, [x0, #0x10]
0000000000204b34	str	x8, [sp, #0x50]
0000000000204b38	str	q0, [sp, #0x40]
0000000000204b3c	stp	xzr, xzr, [x0, #0x8]
0000000000204b40	str	xzr, [x0]
0000000000204b44	ldrsb	w8, [sp, #0x57]
0000000000204b48	ldr	x9, [sp, #0x40]
0000000000204b4c	cmp	w8, #0x0
0000000000204b50	add	x8, sp, #0x40
0000000000204b54	csel	x1, x9, x8, lt
0000000000204b58	add	x0, sp, #0x58
0000000000204b5c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000204b60	mov	w21, #0x1
0000000000204b64	add	x1, sp, #0x58
0000000000204b68	mov	x0, x19
0000000000204b6c	bl	0x888c5c ; symbol stub for: __ZNSt13runtime_errorC2ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000204b70	adrp	x8, 1953 ; 0x9a5000
0000000000204b74	add	x8, x8, #0x4a0
0000000000204b78	add	x8, x8, #0x10
0000000000204b7c	str	x8, [x19]
0000000000204b80	mov	w8, #0x2
0000000000204b84	str	w8, [x19, #0x10]
0000000000204b88	mov	w21, #0x0
0000000000204b8c	adrp	x1, 1953 ; 0x9a5000
0000000000204b90	add	x1, x1, #0x470
0000000000204b94	adrp	x2, -509 ; 0x7000
0000000000204b98	add	x2, x2, #0xfcc
0000000000204b9c	mov	x0, x19
0000000000204ba0	bl	0x889334 ; symbol stub for: ___cxa_throw
0000000000204ba4	brk	#0x1
0000000000204ba8	mov	x20, x0
0000000000204bac	ldrsb	w8, [sp, #0x6f]
0000000000204bb0	tbz	w8, #0x1f, 0x204bc8
0000000000204bb4	ldr	x0, [sp, #0x58]
0000000000204bb8	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000204bbc	b	0x204bc8
0000000000204bc0	mov	x20, x0
0000000000204bc4	mov	w21, #0x1
0000000000204bc8	ldrsb	w8, [sp, #0x57]
0000000000204bcc	tbz	w8, #0x1f, 0x204be4
0000000000204bd0	ldr	x0, [sp, #0x40]
0000000000204bd4	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000204bd8	b	0x204be4
0000000000204bdc	mov	x20, x0
0000000000204be0	mov	w21, #0x1
0000000000204be4	ldrsb	w8, [sp, #0x37]
0000000000204be8	tbz	w8, #0x1f, 0x204bf4
0000000000204bec	ldr	x0, [sp, #0x20]
0000000000204bf0	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000204bf4	ldrsb	w8, [sp, #0x1f]
0000000000204bf8	tbz	w8, #0x1f, 0x204c0c
0000000000204bfc	ldr	x0, [sp, #0x8]
; ... (truncated 30 instructions)
```

### `nomToken::DoAnhydride(nomToken&, ccSet&)`

- **符号原名**：`__ZN8nomToken11DoAnhydrideERS_R5ccSet`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：279 行

```asm
0000000000210a6c	sub	sp, sp, #0x110
0000000000210a70	stp	d11, d10, [sp, #0x90]
0000000000210a74	stp	d9, d8, [sp, #0xa0]
0000000000210a78	stp	x28, x27, [sp, #0xb0]
0000000000210a7c	stp	x26, x25, [sp, #0xc0]
0000000000210a80	stp	x24, x23, [sp, #0xd0]
0000000000210a84	stp	x22, x21, [sp, #0xe0]
0000000000210a88	stp	x20, x19, [sp, #0xf0]
0000000000210a8c	stp	x29, x30, [sp, #0x100]
0000000000210a90	add	x29, sp, #0x100
0000000000210a94	mov	x22, x2
0000000000210a98	mov	x19, x1
0000000000210a9c	mov	x21, x0
0000000000210aa0	ldr	w8, [x2, #0x50]
0000000000210aa4	cmn	w8, #0x1
0000000000210aa8	b.ne	0x210acc
0000000000210aac	add	x8, sp, #0x38
0000000000210ab0	mov	x0, x21
0000000000210ab4	bl	__ZNK8nomToken9FindAcidsEv
0000000000210ab8	add	x1, sp, #0x38
0000000000210abc	mov	x0, x22
0000000000210ac0	bl	__ZN5ccSetaSERKS_
0000000000210ac4	add	x0, sp, #0x38
0000000000210ac8	bl	__ZN5ccSetD1Ev
0000000000210acc	ldr	w0, [x22, #0x54]
0000000000210ad0	tbz	w0, #0x1f, 0x210ae0
0000000000210ad4	mov	x0, x22
0000000000210ad8	bl	__ZNK5ccSet14CountTotalBitsEv
0000000000210adc	str	w0, [x22, #0x54]
0000000000210ae0	cmp	w0, #0x2
0000000000210ae4	b.ge	0x210af0
0000000000210ae8	mov	w19, #0x0
0000000000210aec	b	0x210e68
0000000000210af0	mov	w20, #-0x1
0000000000210af4	add	x0, sp, #0x38
0000000000210af8	mov	w1, #-0x1
0000000000210afc	bl	__ZN5ccSetC1Ei
0000000000210b00	add	x25, x19, #0x48
0000000000210b04	mov	w24, #0x8
0000000000210b08	mov	w8, #0x1
0000000000210b0c	mov	x27, x8
0000000000210b10	mov	x0, x22
0000000000210b14	mov	w1, #-0x1
0000000000210b18	bl	__ZNK5ccSet7NextMemEi
0000000000210b1c	mov	x26, x0
0000000000210b20	mov	w23, #-0x1
0000000000210b24	cmn	w26, #0x1
0000000000210b28	b.eq	0x210b94
0000000000210b2c	mov	x0, x21
0000000000210b30	mov	x1, x26
0000000000210b34	mov	x2, x24
0000000000210b38	mov	w3, #0x1
0000000000210b3c	mov	w4, #0x1
0000000000210b40	mov	w5, #-0x1
0000000000210b44	bl	__ZNK8nomToken19HasAttachedAtomtypeEiiiii
0000000000210b48	cmn	w0, #0x1
0000000000210b4c	b.eq	0x210b80
0000000000210b50	cmn	w23, #0x1
0000000000210b54	b.eq	0x210b74
0000000000210b58	cmn	w20, #0x1
0000000000210b5c	b.eq	0x210b7c
0000000000210b60	add	x0, sp, #0x38
0000000000210b64	mov	x1, x26
0000000000210b68	mov	w2, #0x1
0000000000210b6c	bl	__ZN5ccSet6SetMemEib
0000000000210b70	b	0x210b80
0000000000210b74	mov	x23, x26
0000000000210b78	b	0x210b80
0000000000210b7c	mov	x20, x26
0000000000210b80	mov	x0, x22
0000000000210b84	mov	x1, x26
0000000000210b88	bl	__ZNK5ccSet7NextMemEi
0000000000210b8c	mov	x26, x0
0000000000210b90	b	0x210b24
0000000000210b94	cmn	w23, #0x1
0000000000210b98	b.ne	0x210bd0
0000000000210b9c	ldr	x8, [x25]
0000000000210ba0	ldr	x8, [x8, #0x130]
0000000000210ba4	mov	x0, x25
0000000000210ba8	blr	x8
0000000000210bac	cmp	w0, #0x1
0000000000210bb0	b.lt	0x210bc4
0000000000210bb4	ldr	x8, [x19, #0x128]
0000000000210bb8	ldr	x8, [x8]
0000000000210bbc	ldr	w24, [x8, #0x14]
0000000000210bc0	b	0x210bc8
0000000000210bc4	mov	w24, #0x0
0000000000210bc8	mov	w8, #0x0
0000000000210bcc	tbnz	w27, #0x0, 0x210b0c
0000000000210bd0	cmn	w20, #0x1
0000000000210bd4	b.eq	0x210e58
0000000000210bd8	mov	x22, x21
0000000000210bdc	ldr	x8, [x22, #0x48]!
0000000000210be0	ldr	x8, [x8, #0x198]
0000000000210be4	mov	x0, x22
0000000000210be8	mov	x1, x23
0000000000210bec	blr	x8
0000000000210bf0	mov	x26, x0
0000000000210bf4	ldr	x8, [x22]
0000000000210bf8	ldr	x8, [x8, #0x198]
0000000000210bfc	mov	x0, x22
0000000000210c00	mov	x1, x20
0000000000210c04	blr	x8
0000000000210c08	ldur	q1, [x26, #0x18]
0000000000210c0c	ldur	q0, [x0, #0x18]
0000000000210c10	stp	q0, q1, [sp, #0x10]
0000000000210c14	ldr	d8, [x26, #0x28]
0000000000210c18	ldr	d9, [x0, #0x28]
0000000000210c1c	ldr	x8, [x25]
0000000000210c20	ldr	x8, [x8, #0x198]
0000000000210c24	mov	x0, x25
0000000000210c28	mov	w1, #0x0
0000000000210c2c	blr	x8
0000000000210c30	ldur	q0, [x0, #0x18]
0000000000210c34	str	q0, [sp]
0000000000210c38	ldr	d10, [x0, #0x28]
0000000000210c3c	mov	x0, x21
0000000000210c40	mov	x1, x23
0000000000210c44	mov	x2, x24
0000000000210c48	mov	w3, #0x1
0000000000210c4c	mov	w4, #0x1
0000000000210c50	mov	w5, #-0x1
0000000000210c54	bl	__ZNK8nomToken19HasAttachedAtomtypeEiiiii
0000000000210c58	cmp	w0, w20
0000000000210c5c	cset	w25, lt
0000000000210c60	mov	x0, x21
0000000000210c64	mov	x1, x23
0000000000210c68	mov	x2, x24
0000000000210c6c	mov	w3, #0x1
0000000000210c70	mov	w4, #0x1
0000000000210c74	mov	w5, #-0x1
0000000000210c78	bl	__ZNK8nomToken19HasAttachedAtomtypeEiiiii
0000000000210c7c	mov	x1, x0
0000000000210c80	mov	x0, x21
0000000000210c84	mov	w2, #0x0
0000000000210c88	bl	__ZN8nomToken10DeleteAtomEib
0000000000210c8c	sub	w25, w20, w25
0000000000210c90	mov	x0, x21
0000000000210c94	mov	x1, x25
0000000000210c98	mov	x2, x24
0000000000210c9c	mov	w3, #0x1
0000000000210ca0	mov	w4, #0x1
0000000000210ca4	mov	w5, #-0x1
0000000000210ca8	bl	__ZNK8nomToken19HasAttachedAtomtypeEiiiii
0000000000210cac	mov	x1, x0
0000000000210cb0	mov	x0, x21
0000000000210cb4	mov	w2, #0x0
0000000000210cb8	bl	__ZN8nomToken10DeleteAtomEib
0000000000210cbc	add	x0, sp, #0x38
0000000000210cc0	mov	x1, x23
0000000000210cc4	mov	w2, #0x1
0000000000210cc8	bl	__ZN5ccSet6SetMemEib
0000000000210ccc	add	x0, sp, #0x38
0000000000210cd0	mov	x1, x25
0000000000210cd4	mov	w2, #0x1
0000000000210cd8	bl	__ZN5ccSet6SetMemEib
0000000000210cdc	add	x1, sp, #0x38
0000000000210ce0	mov	x0, x21
0000000000210ce4	mov	w2, #0x2
0000000000210ce8	mov	w3, #0x1
0000000000210cec	bl	__ZN8nomToken18AtomsAreEquivalentERK5ccSetii
0000000000210cf0	cbz	w0, 0x210cfc
0000000000210cf4	ldrb	w8, [x21, #0x1d2]
0000000000210cf8	b	0x210d04
0000000000210cfc	mov	w8, #0x1
0000000000210d00	strb	w8, [x21, #0x1d2]
0000000000210d04	ldrb	w9, [x19, #0x1d2]
0000000000210d08	orr	w8, w8, w9
0000000000210d0c	strb	w8, [x21, #0x1d2]
0000000000210d10	ldp	x26, x24, [x21, #0x128]
0000000000210d14	mov	x0, x21
0000000000210d18	mov	x1, x19
0000000000210d1c	bl	__ZN8nomToken13MergeMoleculeERS_
0000000000210d20	sub	x8, x24, x26
0000000000210d24	lsr	x24, x8, #3
0000000000210d28	mov	x0, x21
0000000000210d2c	mov	x1, x23
0000000000210d30	mov	x2, x24
0000000000210d34	mov	w3, #0x1
0000000000210d38	mov	w4, #0x0
0000000000210d3c	bl	__ZN8nomToken10CreateBondEiisb
0000000000210d40	mov	x0, x21
0000000000210d44	mov	x1, x25
0000000000210d48	mov	x2, x24
0000000000210d4c	mov	w3, #0x1
0000000000210d50	mov	w4, #0x0
0000000000210d54	bl	__ZN8nomToken10CreateBondEiisb
0000000000210d58	mov	x0, x21
0000000000210d5c	mov	x1, x19
0000000000210d60	mov	x2, x24
0000000000210d64	bl	__ZN8nomToken15MergeHeldStereoERKS_i
0000000000210d68	mov	x0, x21
0000000000210d6c	mov	x1, x19
0000000000210d70	mov	x2, x24
0000000000210d74	bl	__ZN8nomToken12MergeLocantsERKS_i
0000000000210d78	ldp	x9, x8, [x19, #0x180]
0000000000210d7c	sub	x8, x8, x9
0000000000210d80	cmp	x8, #0x9
0000000000210d84	b.lo	0x210d9c
0000000000210d88	mov	x0, x21
0000000000210d8c	mov	x1, x24
0000000000210d90	mov	w2, #0x1
0000000000210d94	mov	w3, #0x0
0000000000210d98	bl	__ZN8nomToken15CreateAttachOutEibb
0000000000210d9c	ldp	x9, x8, [x19, #0x128]
0000000000210da0	sub	x8, x8, x9
0000000000210da4	lsr	x8, x8, #3
0000000000210da8	cmp	w8, #0x1
0000000000210dac	b.lt	0x210e58
0000000000210db0	mov	w25, #0x0
0000000000210db4	fadd	d0, d8, d9
0000000000210db8	fmov	d1, #0.50000000
0000000000210dbc	ldp	q3, q2, [sp, #0x10]
0000000000210dc0	fadd.2d	v2, v2, v3
0000000000210dc4	fmov.2d	v3, #0.50000000
0000000000210dc8	fmul	d0, d0, d1
0000000000210dcc	fmul.2d	v1, v2, v3
0000000000210dd0	ldr	q2, [sp]
0000000000210dd4	fsub.2d	v1, v1, v2
0000000000210dd8	str	q1, [sp, #0x10]
0000000000210ddc	fsub	d8, d0, d10
0000000000210de0	add	x21, x21, #0x260
0000000000210de4	add	w23, w24, w25
0000000000210de8	ldr	x8, [x22]
0000000000210dec	ldr	x8, [x8, #0x198]
0000000000210df0	mov	x0, x22
0000000000210df4	mov	x1, x23
0000000000210df8	blr	x8
0000000000210dfc	ldur	q0, [x0, #0x18]
0000000000210e00	str	q0, [sp, #0x20]
0000000000210e04	ldr	d9, [x0, #0x28]
0000000000210e08	ldr	x8, [x22]
0000000000210e0c	ldr	x8, [x8, #0x190]
0000000000210e10	mov	x0, x22
0000000000210e14	mov	x1, x23
0000000000210e18	blr	x8
0000000000210e1c	fadd	d0, d8, d9
0000000000210e20	ldp	q1, q2, [sp, #0x10]
0000000000210e24	fadd.2d	v1, v1, v2
0000000000210e28	stur	q1, [x0, #0x18]
0000000000210e2c	str	d0, [x0, #0x28]
0000000000210e30	mov	x0, x21
0000000000210e34	mov	x1, x23
0000000000210e38	mov	w2, #0x1
0000000000210e3c	bl	__ZN5ccSet6SetMemEib
0000000000210e40	add	w25, w25, #0x1
0000000000210e44	ldp	x9, x8, [x19, #0x128]
0000000000210e48	sub	x8, x8, x9
0000000000210e4c	lsr	x8, x8, #3
0000000000210e50	cmp	w25, w8
; ... (truncated 29 instructions)
```

### `nomToken::PerModifyAcid(nomToken&, ccSet&)`

- **符号原名**：`__ZN8nomToken13PerModifyAcidERS_R5ccSet`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：277 行

```asm
0000000000211068	sub	sp, sp, #0xa0
000000000021106c	stp	x24, x23, [sp, #0x60]
0000000000211070	stp	x22, x21, [sp, #0x70]
0000000000211074	stp	x20, x19, [sp, #0x80]
0000000000211078	stp	x29, x30, [sp, #0x90]
000000000021107c	add	x29, sp, #0x90
0000000000211080	ldr	w8, [x1, #0x38]
0000000000211084	cmp	w8, #0x1
0000000000211088	b.ne	0x211364
000000000021108c	mov	x21, x2
0000000000211090	mov	x20, x1
0000000000211094	mov	x19, x0
0000000000211098	ldr	w8, [x2, #0x50]
000000000021109c	cmn	w8, #0x1
00000000002110a0	b.ne	0x2110c4
00000000002110a4	add	x8, sp, #0x8
00000000002110a8	mov	x0, x19
00000000002110ac	bl	__ZNK8nomToken9FindAcidsEv
00000000002110b0	add	x1, sp, #0x8
00000000002110b4	mov	x0, x21
00000000002110b8	bl	__ZN5ccSetaSERKS_
00000000002110bc	add	x0, sp, #0x8
00000000002110c0	bl	__ZN5ccSetD1Ev
00000000002110c4	mov	x0, x21
00000000002110c8	mov	w1, #-0x1
00000000002110cc	bl	__ZNK5ccSet7NextMemEi
00000000002110d0	tbnz	w0, #0x1f, 0x211104
00000000002110d4	mov	x22, x0
00000000002110d8	mov	x0, x19
00000000002110dc	ldr	x8, [x0, #0x48]!
00000000002110e0	ldr	x8, [x8, #0x130]
00000000002110e4	blr	x8
00000000002110e8	cmp	w0, w22
00000000002110ec	b.le	0x211104
00000000002110f0	ldr	x8, [x19, #0x128]
00000000002110f4	ldr	x8, [x8, w22, uxtw #3]
00000000002110f8	ldr	w8, [x8, #0x14]
00000000002110fc	cmp	w8, #0x6
0000000000211100	b.eq	0x211364
0000000000211104	ldr	w8, [x20, #0x34]
0000000000211108	cmp	w8, #0x2b
000000000021110c	b.eq	0x2111c0
0000000000211110	cmp	w8, #0x2a
0000000000211114	b.ne	0x211364
0000000000211118	mov	x0, x21
000000000021111c	mov	w1, #-0x1
0000000000211120	bl	__ZNK5ccSet7NextMemEi
0000000000211124	cmn	w0, #0x1
0000000000211128	b.eq	0x21134c
000000000021112c	mov	x22, x0
0000000000211130	add	x23, x19, #0x48
0000000000211134	add	x24, x19, #0x2b8
0000000000211138	movi	d0, #0000000000000000
000000000021113c	movi	d1, #0000000000000000
0000000000211140	movi	d2, #0000000000000000
0000000000211144	mov	w0, #0x8
0000000000211148	bl	__ZN10ccMolecule8MakeAtomEiddd
000000000021114c	cbz	x0, 0x211380
0000000000211150	mov	x1, x0
0000000000211154	mov	x0, x23
0000000000211158	bl	__ZN10ccMolecule9AddAnAtomEP6ccAtom
000000000021115c	mov	x0, x23
0000000000211160	bl	__ZN10ccMolecule8ModifiedEv
0000000000211164	ldp	x9, x8, [x19, #0x128]
0000000000211168	sub	x8, x8, x9
000000000021116c	lsr	x8, x8, #3
0000000000211170	sub	w2, w8, #0x1
0000000000211174	mov	x0, x19
0000000000211178	mov	x1, x22
000000000021117c	mov	w3, #0x2
0000000000211180	mov	w4, #0x0
0000000000211184	bl	__ZN8nomToken10CreateBondEiisb
0000000000211188	ldp	x9, x8, [x19, #0x128]
000000000021118c	sub	x8, x8, x9
0000000000211190	lsr	x8, x8, #3
0000000000211194	sub	w1, w8, #0x1
0000000000211198	mov	x0, x24
000000000021119c	mov	w2, #0x1
00000000002111a0	bl	__ZN5ccSet6SetMemEib
00000000002111a4	mov	x0, x21
00000000002111a8	mov	x1, x22
00000000002111ac	bl	__ZNK5ccSet7NextMemEi
00000000002111b0	mov	x22, x0
00000000002111b4	cmn	w0, #0x1
00000000002111b8	b.ne	0x211138
00000000002111bc	b	0x21134c
00000000002111c0	mov	x0, x21
00000000002111c4	mov	w1, #-0x1
00000000002111c8	bl	__ZNK5ccSet7NextMemEi
00000000002111cc	cmn	w0, #0x1
00000000002111d0	b.eq	0x21134c
00000000002111d4	mov	x23, x0
00000000002111d8	add	x22, x19, #0x48
00000000002111dc	ldr	w0, [x21, #0x54]
00000000002111e0	tbz	w0, #0x1f, 0x2111f0
00000000002111e4	mov	x0, x21
00000000002111e8	bl	__ZNK5ccSet14CountTotalBitsEv
00000000002111ec	str	w0, [x21, #0x54]
00000000002111f0	cmp	w0, #0x2
00000000002111f4	b.lt	0x211228
00000000002111f8	tbnz	w23, #0x1f, 0x2113e0
00000000002111fc	ldr	x8, [x22]
0000000000211200	ldr	x8, [x8, #0x130]
0000000000211204	mov	x0, x22
0000000000211208	blr	x8
000000000021120c	cmp	w0, w23
0000000000211210	b.le	0x2113e0
0000000000211214	ldr	x8, [x19, #0x128]
0000000000211218	ldr	x8, [x8, w23, uxtw #3]
000000000021121c	ldr	w8, [x8, #0x14]
0000000000211220	cmp	w8, #0x6
0000000000211224	b.ne	0x2113e0
0000000000211228	mov	x0, x19
000000000021122c	mov	x1, x23
0000000000211230	mov	w2, #0x8
0000000000211234	mov	w3, #0x2
0000000000211238	mov	w4, #0x1
000000000021123c	mov	w5, #-0x1
0000000000211240	bl	__ZNK8nomToken19HasAttachedAtomtypeEiiiii
0000000000211244	cmn	w0, #0x1
0000000000211248	b.ne	0x2112e8
000000000021124c	mov	x0, x19
0000000000211250	mov	x1, x23
0000000000211254	mov	w2, #0x10
0000000000211258	mov	w3, #0x2
000000000021125c	mov	w4, #0x1
0000000000211260	mov	w5, #-0x1
0000000000211264	bl	__ZNK8nomToken19HasAttachedAtomtypeEiiiii
0000000000211268	cmn	w0, #0x1
000000000021126c	b.eq	0x211280
0000000000211270	mov	x1, x0
0000000000211274	mov	x0, x19
0000000000211278	bl	__ZN8nomToken19TautomerizeToSingleEi
000000000021127c	tbnz	w0, #0x0, 0x2112e8
0000000000211280	mov	x0, x19
0000000000211284	mov	x1, x23
0000000000211288	mov	w2, #0x22
000000000021128c	mov	w3, #0x2
0000000000211290	mov	w4, #0x1
0000000000211294	mov	w5, #-0x1
0000000000211298	bl	__ZNK8nomToken19HasAttachedAtomtypeEiiiii
000000000021129c	cmn	w0, #0x1
00000000002112a0	b.eq	0x2112b4
00000000002112a4	mov	x1, x0
00000000002112a8	mov	x0, x19
00000000002112ac	bl	__ZN8nomToken19TautomerizeToSingleEi
00000000002112b0	tbnz	w0, #0x0, 0x2112e8
00000000002112b4	mov	x0, x19
00000000002112b8	mov	x1, x23
00000000002112bc	mov	w2, #0x34
00000000002112c0	mov	w3, #0x2
00000000002112c4	mov	w4, #0x1
00000000002112c8	mov	w5, #-0x1
00000000002112cc	bl	__ZNK8nomToken19HasAttachedAtomtypeEiiiii
00000000002112d0	cmn	w0, #0x1
00000000002112d4	b.eq	0x211364
00000000002112d8	mov	x1, x0
00000000002112dc	mov	x0, x19
00000000002112e0	bl	__ZN8nomToken19TautomerizeToSingleEi
00000000002112e4	cbz	w0, 0x211368
00000000002112e8	mov	x0, x19
00000000002112ec	mov	x1, x23
00000000002112f0	mov	w2, #0x8
00000000002112f4	mov	w3, #0x2
00000000002112f8	mov	w4, #0x1
00000000002112fc	mov	w5, #-0x1
0000000000211300	bl	__ZNK8nomToken19HasAttachedAtomtypeEiiiii
0000000000211304	cmn	w0, #0x1
0000000000211308	b.eq	0x211364
000000000021130c	mov	x24, x0
0000000000211310	mov	x0, x19
0000000000211314	mov	x1, x24
0000000000211318	mov	w2, #0x0
000000000021131c	bl	__ZN8nomToken10DeleteAtomEib
0000000000211320	mov	x0, x21
0000000000211324	mov	x1, x24
0000000000211328	bl	__Z25AdjustSetForDeletedMemberR5ccSeti
000000000021132c	cmp	w24, w23
0000000000211330	cset	w8, lt
0000000000211334	sub	w1, w23, w8
0000000000211338	mov	x0, x21
000000000021133c	bl	__ZNK5ccSet7NextMemEi
0000000000211340	mov	x23, x0
0000000000211344	cmn	w0, #0x1
0000000000211348	b.ne	0x2111dc
000000000021134c	ldrb	w8, [x20, #0x1d2]
0000000000211350	ldrb	w9, [x19, #0x1d2]
0000000000211354	orr	w8, w9, w8
0000000000211358	strb	w8, [x19, #0x1d2]
000000000021135c	mov	w0, #0x1
0000000000211360	b	0x211368
0000000000211364	mov	w0, #0x0
0000000000211368	ldp	x29, x30, [sp, #0x90]
000000000021136c	ldp	x20, x19, [sp, #0x80]
0000000000211370	ldp	x22, x21, [sp, #0x70]
0000000000211374	ldp	x24, x23, [sp, #0x60]
0000000000211378	add	sp, sp, #0xa0
000000000021137c	ret
0000000000211380	mov	w0, #0x18
0000000000211384	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
0000000000211388	mov	x19, x0
000000000021138c	adrp	x1, 1796 ; 0x915000
0000000000211390	add	x1, x1, #0x4d8 ; literal pool for: "Could not create atom"
0000000000211394	add	x0, sp, #0x8
0000000000211398	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000021139c	mov	w21, #0x1
00000000002113a0	add	x1, sp, #0x8
00000000002113a4	mov	x0, x19
00000000002113a8	bl	0x888c5c ; symbol stub for: __ZNSt13runtime_errorC2ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000002113ac	adrp	x8, 1940 ; 0x9a5000
00000000002113b0	add	x8, x8, #0x4a0
00000000002113b4	add	x8, x8, #0x10
00000000002113b8	str	x8, [x19]
00000000002113bc	str	w21, [x19, #0x10]
00000000002113c0	mov	w21, #0x0
00000000002113c4	adrp	x1, 1940 ; 0x9a5000
00000000002113c8	add	x1, x1, #0x470
00000000002113cc	adrp	x2, -522 ; 0x7000
00000000002113d0	add	x2, x2, #0xfcc
00000000002113d4	mov	x0, x19
00000000002113d8	bl	0x889334 ; symbol stub for: ___cxa_throw
00000000002113dc	b	0x211440
00000000002113e0	mov	w0, #0x18
00000000002113e4	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
00000000002113e8	mov	x21, x0
00000000002113ec	add	x0, x20, #0x18
00000000002113f0	add	x1, x19, #0x18
00000000002113f4	add	x8, sp, #0x8
00000000002113f8	bl	__ZNSt3__1plB8ue170006IcNS_11char_traitsIcEENS_9allocatorIcEEEENS_12basic_stringIT_T0_T1_EERKS9_SB_
00000000002113fc	mov	w19, #0x1
0000000000211400	add	x1, sp, #0x8
0000000000211404	mov	x0, x21
0000000000211408	bl	0x888c5c ; symbol stub for: __ZNSt13runtime_errorC2ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000021140c	adrp	x8, 1940 ; 0x9a5000
0000000000211410	add	x8, x8, #0x4a0
0000000000211414	add	x8, x8, #0x10
0000000000211418	str	x8, [x21]
000000000021141c	mov	w8, #0x3
0000000000211420	str	w8, [x21, #0x10]
0000000000211424	mov	w19, #0x0
0000000000211428	adrp	x1, 1940 ; 0x9a5000
000000000021142c	add	x1, x1, #0x470
0000000000211430	adrp	x2, -522 ; 0x7000
0000000000211434	add	x2, x2, #0xfcc
0000000000211438	mov	x0, x21
000000000021143c	bl	0x889334 ; symbol stub for: ___cxa_throw
0000000000211440	brk	#0x1
0000000000211444	mov	x20, x0
0000000000211448	add	x0, sp, #0x8
000000000021144c	bl	__ZN5ccSetD1Ev
; ... (truncated 27 instructions)
```

### `nomToken::AttachOutBecomesRadical(int)`

- **符号原名**：`__ZN8nomToken23AttachOutBecomesRadicalEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：248 行

```asm
0000000000212a3c	sub	sp, sp, #0x70
0000000000212a40	stp	x26, x25, [sp, #0x20]
0000000000212a44	stp	x24, x23, [sp, #0x30]
0000000000212a48	stp	x22, x21, [sp, #0x40]
0000000000212a4c	stp	x20, x19, [sp, #0x50]
0000000000212a50	stp	x29, x30, [sp, #0x60]
0000000000212a54	add	x29, sp, #0x60
0000000000212a58	tbnz	w1, #0x1f, 0x212cb0
0000000000212a5c	mov	x20, x1
0000000000212a60	mov	x21, x0
0000000000212a64	add	x19, x0, #0x48
0000000000212a68	ldr	x8, [x19]
0000000000212a6c	ldr	x8, [x8, #0x130]
0000000000212a70	mov	x0, x19
0000000000212a74	blr	x8
0000000000212a78	cmp	w0, w20
0000000000212a7c	b.le	0x212cb0
0000000000212a80	ldr	x8, [x21, #0x128]
0000000000212a84	ldr	x8, [x8, w20, uxtw #3]
0000000000212a88	cbz	x8, 0x212d14
0000000000212a8c	ldr	w8, [x8, #0x34]
0000000000212a90	sub	w8, w8, #0x1
0000000000212a94	cmp	w8, #0x2
0000000000212a98	b.hi	0x212aac
0000000000212a9c	adrp	x9, 1870 ; 0x960000
0000000000212aa0	add	x9, x9, #0x8
0000000000212aa4	ldr	w26, [x9, w8, sxtw #2]
0000000000212aa8	b	0x212ab0
0000000000212aac	mov	w26, #0x0
0000000000212ab0	ldp	x8, x9, [x21, #0x198]
0000000000212ab4	mov	x10, x8
0000000000212ab8	cmp	x8, x9
0000000000212abc	b.eq	0x212ae0
0000000000212ac0	mov	x10, x8
0000000000212ac4	ldr	w11, [x10]
0000000000212ac8	cmp	w11, w20
0000000000212acc	b.eq	0x212ae0
0000000000212ad0	add	x10, x10, #0x8
0000000000212ad4	cmp	x10, x9
0000000000212ad8	b.ne	0x212ac4
0000000000212adc	b	0x212ae8
0000000000212ae0	cmp	x10, x9
0000000000212ae4	b.ne	0x212af4
0000000000212ae8	cmp	x8, x9
0000000000212aec	b.eq	0x212b14
0000000000212af0	ldr	w20, [x8]
0000000000212af4	mov	x0, x21
0000000000212af8	mov	x1, x20
0000000000212afc	bl	__ZNK8nomToken20NumImplicitHydrogensEi
0000000000212b00	mov	x22, x0
0000000000212b04	cmn	w20, #0x1
0000000000212b08	b.ne	0x212b28
0000000000212b0c	ldr	x8, [x21, #0x1a0]
0000000000212b10	b	0x212b50
0000000000212b14	mov	x0, x21
0000000000212b18	mov	w1, #0x0
0000000000212b1c	bl	__ZNK8nomToken20NumImplicitHydrogensEi
0000000000212b20	mov	x22, x0
0000000000212b24	mov	w20, #0x0
0000000000212b28	ldp	x8, x9, [x21, #0x198]
0000000000212b2c	cmp	x8, x9
0000000000212b30	b.eq	0x212b50
0000000000212b34	ldr	w10, [x8]
0000000000212b38	cmp	w10, w20
0000000000212b3c	b.eq	0x212b50
0000000000212b40	add	x8, x8, #0x8
0000000000212b44	cmp	x8, x9
0000000000212b48	b.ne	0x212b34
0000000000212b4c	mov	x8, x9
0000000000212b50	ldr	x9, [x21, #0x128]
0000000000212b54	ldr	x25, [x9, w20, sxtw #3]
0000000000212b58	cbz	x25, 0x212d78
0000000000212b5c	add	x23, x21, #0x198
0000000000212b60	ldrsh	w24, [x8, #0x4]
0000000000212b64	adds	w8, w26, w24
0000000000212b68	b.eq	0x212c54
0000000000212b6c	cmp	w8, #0x1
0000000000212b70	b.ne	0x212ba0
0000000000212b74	tbnz	w20, #0x1f, 0x212c58
0000000000212b78	ldr	x8, [x19]
0000000000212b7c	ldr	x8, [x8, #0x130]
0000000000212b80	mov	x0, x19
0000000000212b84	blr	x8
0000000000212b88	cmp	w0, w20
0000000000212b8c	b.le	0x212bd4
0000000000212b90	ldr	x8, [x21, #0x128]
0000000000212b94	ldr	x8, [x8, w20, uxtw #3]
0000000000212b98	ldr	w26, [x8, #0x14]
0000000000212b9c	b	0x212bd8
0000000000212ba0	tbnz	w20, #0x1f, 0x212bcc
0000000000212ba4	ldr	x8, [x19]
0000000000212ba8	ldr	x8, [x8, #0x130]
0000000000212bac	mov	x0, x19
0000000000212bb0	blr	x8
0000000000212bb4	cmp	w0, w20
0000000000212bb8	b.le	0x212c14
0000000000212bbc	ldr	x8, [x21, #0x128]
0000000000212bc0	ldr	x8, [x8, w20, uxtw #3]
0000000000212bc4	ldr	w26, [x8, #0x14]
0000000000212bc8	b	0x212c18
0000000000212bcc	mov	w26, #0x0
0000000000212bd0	b	0x212c40
0000000000212bd4	mov	w26, #0x0
0000000000212bd8	ldr	x8, [x19]
0000000000212bdc	ldr	x8, [x8, #0x130]
0000000000212be0	mov	x0, x19
0000000000212be4	blr	x8
0000000000212be8	cmp	w0, w20
0000000000212bec	b.le	0x212c00
0000000000212bf0	ldr	x8, [x21, #0x128]
0000000000212bf4	ldr	x8, [x8, w20, uxtw #3]
0000000000212bf8	ldr	w8, [x8, #0x30]
0000000000212bfc	b	0x212c04
0000000000212c00	mov	w8, #0x0
0000000000212c04	cmp	w26, w8
0000000000212c08	b.le	0x212c58
0000000000212c0c	mov	w8, #0x1
0000000000212c10	b	0x212c54
0000000000212c14	mov	w26, #0x0
0000000000212c18	ldr	x8, [x19]
0000000000212c1c	ldr	x8, [x8, #0x130]
0000000000212c20	mov	x0, x19
0000000000212c24	blr	x8
0000000000212c28	cmp	w0, w20
0000000000212c2c	b.le	0x212c40
0000000000212c30	ldr	x8, [x21, #0x128]
0000000000212c34	ldr	x8, [x8, w20, uxtw #3]
0000000000212c38	ldr	w8, [x8, #0x30]
0000000000212c3c	b	0x212c44
0000000000212c40	mov	w8, #0x0
0000000000212c44	sub	w8, w26, w8
0000000000212c48	cmp	w8, #0x2
0000000000212c4c	b.lt	0x212c58
0000000000212c50	mov	w8, #0x3
0000000000212c54	str	w8, [x25, #0x34]
0000000000212c58	mov	x0, x19
0000000000212c5c	bl	__ZN10ccMolecule8ModifiedEv
0000000000212c60	mov	x0, x19
0000000000212c64	bl	__ZNK10ccMolecule14GetValenceInfoEv
0000000000212c68	sub	w8, w22, w24
0000000000212c6c	cmp	w8, #0x0
0000000000212c70	csel	w3, w8, wzr, gt
0000000000212c74	mov	x1, x19
0000000000212c78	mov	x2, x20
0000000000212c7c	bl	__ZNK5ccVal42SetValenceOverrideForImplicitHydrogenCountEP10ccMoleculeii
0000000000212c80	cbz	w0, 0x212c8c
0000000000212c84	mov	x0, x19
0000000000212c88	bl	__ZN10ccMolecule8ModifiedEv
0000000000212c8c	mov	x0, x23
0000000000212c90	mov	x1, x20
0000000000212c94	ldp	x29, x30, [sp, #0x60]
0000000000212c98	ldp	x20, x19, [sp, #0x50]
0000000000212c9c	ldp	x22, x21, [sp, #0x40]
0000000000212ca0	ldp	x24, x23, [sp, #0x30]
0000000000212ca4	ldp	x26, x25, [sp, #0x20]
0000000000212ca8	add	sp, sp, #0x70
0000000000212cac	b	__ZN12BondOrderMap5EraseEi
0000000000212cb0	mov	w0, #0x18
0000000000212cb4	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
0000000000212cb8	mov	x19, x0
0000000000212cbc	adrp	x1, 1803 ; 0x91d000
0000000000212cc0	add	x1, x1, #0x38d ; literal pool for: "Could not identify atom"
0000000000212cc4	add	x0, sp, #0x8
0000000000212cc8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000212ccc	mov	w21, #0x1
0000000000212cd0	add	x1, sp, #0x8
0000000000212cd4	mov	x0, x19
0000000000212cd8	bl	0x888c5c ; symbol stub for: __ZNSt13runtime_errorC2ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000212cdc	adrp	x8, 1939 ; 0x9a5000
0000000000212ce0	add	x8, x8, #0x4a0
0000000000212ce4	add	x8, x8, #0x10
0000000000212ce8	str	x8, [x19]
0000000000212cec	mov	w8, #0x2
0000000000212cf0	str	w8, [x19, #0x10]
0000000000212cf4	mov	w21, #0x0
0000000000212cf8	adrp	x1, 1939 ; 0x9a5000
0000000000212cfc	add	x1, x1, #0x470
0000000000212d00	adrp	x2, -523 ; 0x7000
0000000000212d04	add	x2, x2, #0xfcc
0000000000212d08	mov	x0, x19
0000000000212d0c	bl	0x889334 ; symbol stub for: ___cxa_throw
0000000000212d10	b	0x212dd8
0000000000212d14	mov	w0, #0x18
0000000000212d18	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
0000000000212d1c	mov	x19, x0
0000000000212d20	adrp	x1, 1803 ; 0x91d000
0000000000212d24	add	x1, x1, #0x3a5 ; literal pool for: "Could not locate atom"
0000000000212d28	add	x0, sp, #0x8
0000000000212d2c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000212d30	mov	w21, #0x1
0000000000212d34	add	x1, sp, #0x8
0000000000212d38	mov	x0, x19
0000000000212d3c	bl	0x888c5c ; symbol stub for: __ZNSt13runtime_errorC2ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000212d40	adrp	x8, 1939 ; 0x9a5000
0000000000212d44	add	x8, x8, #0x4a0
0000000000212d48	add	x8, x8, #0x10
0000000000212d4c	str	x8, [x19]
0000000000212d50	mov	w8, #0x2
0000000000212d54	str	w8, [x19, #0x10]
0000000000212d58	mov	w21, #0x0
0000000000212d5c	adrp	x1, 1939 ; 0x9a5000
0000000000212d60	add	x1, x1, #0x470
0000000000212d64	adrp	x2, -523 ; 0x7000
0000000000212d68	add	x2, x2, #0xfcc
0000000000212d6c	mov	x0, x19
0000000000212d70	bl	0x889334 ; symbol stub for: ___cxa_throw
0000000000212d74	b	0x212dd8
0000000000212d78	mov	w0, #0x18
0000000000212d7c	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
0000000000212d80	mov	x19, x0
0000000000212d84	adrp	x1, 1803 ; 0x91d000
0000000000212d88	add	x1, x1, #0x3a5 ; literal pool for: "Could not locate atom"
0000000000212d8c	add	x0, sp, #0x8
0000000000212d90	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000212d94	mov	w21, #0x1
0000000000212d98	add	x1, sp, #0x8
0000000000212d9c	mov	x0, x19
0000000000212da0	bl	0x888c5c ; symbol stub for: __ZNSt13runtime_errorC2ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000212da4	adrp	x8, 1939 ; 0x9a5000
0000000000212da8	add	x8, x8, #0x4a0
0000000000212dac	add	x8, x8, #0x10
0000000000212db0	str	x8, [x19]
0000000000212db4	mov	w8, #0x2
0000000000212db8	str	w8, [x19, #0x10]
0000000000212dbc	mov	w21, #0x0
0000000000212dc0	adrp	x1, 1939 ; 0x9a5000
0000000000212dc4	add	x1, x1, #0x470
0000000000212dc8	adrp	x2, -523 ; 0x7000
0000000000212dcc	add	x2, x2, #0xfcc
0000000000212dd0	mov	x0, x19
0000000000212dd4	bl	0x889334 ; symbol stub for: ___cxa_throw
0000000000212dd8	brk	#0x1
0000000000212ddc	b	0x212dec
0000000000212de0	b	0x212e08
0000000000212de4	b	0x212dec
0000000000212de8	b	0x212e08
0000000000212dec	mov	x20, x0
0000000000212df0	ldrsb	w8, [sp, #0x1f]
0000000000212df4	tbz	w8, #0x1f, 0x212e00
0000000000212df8	ldr	x0, [sp, #0x8]
0000000000212dfc	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000212e00	tbnz	w21, #0x0, 0x212e0c
0000000000212e04	b	0x212e14
0000000000212e08	mov	x20, x0
0000000000212e0c	mov	x0, x19
0000000000212e10	bl	0x8892ec ; symbol stub for: ___cxa_free_exception
0000000000212e14	mov	x0, x20
0000000000212e18	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `nomToken::IsAmbiguousWithRegardToBondOrderChanging(int, int)`

- **符号原名**：`__ZN8nomToken40IsAmbiguousWithRegardToBondOrderChangingEii`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：245 行

```asm
00000000006cdf5c	sub	sp, sp, #0xf0
00000000006cdf60	stp	x24, x23, [sp, #0xb0]
00000000006cdf64	stp	x22, x21, [sp, #0xc0]
00000000006cdf68	stp	x20, x19, [sp, #0xd0]
00000000006cdf6c	stp	x29, x30, [sp, #0xe0]
00000000006cdf70	add	x29, sp, #0xe0
00000000006cdf74	mov	x19, x2
00000000006cdf78	mov	x23, x1
00000000006cdf7c	mov	x20, x0
00000000006cdf80	mov	w1, #0x0
00000000006cdf84	bl	__ZN8nomToken18AllAtomsEquivalentEb
00000000006cdf88	cbz	w0, 0x6cdfb0
00000000006cdf8c	ldp	x9, x8, [x20, #0x128]
00000000006cdf90	sub	x8, x8, x9
00000000006cdf94	lsr	x8, x8, #3
00000000006cdf98	cmp	w8, #0x0
00000000006cdf9c	cinc	w8, w8, lt
00000000006cdfa0	cmp	w19, w8, asr #1
00000000006cdfa4	b.ne	0x6cdfb0
00000000006cdfa8	mov	w19, #0x0
00000000006cdfac	b	0x6ce2dc
00000000006cdfb0	add	x0, sp, #0x58
00000000006cdfb4	mov	w1, #-0x1
00000000006cdfb8	bl	__ZN5ccSetC1Ei
00000000006cdfbc	add	x21, x20, #0x260
00000000006cdfc0	mov	x0, x21
00000000006cdfc4	mov	w1, #-0x1
00000000006cdfc8	bl	__ZNK5ccSet7NextMemEi
00000000006cdfcc	mov	x22, x0
00000000006cdfd0	sub	w23, w23, #0x1
00000000006cdfd4	cmn	w22, #0x1
00000000006cdfd8	b.eq	0x6ce01c
00000000006cdfdc	mov	x0, x20
00000000006cdfe0	mov	x1, x22
00000000006cdfe4	mov	w2, #0x0
00000000006cdfe8	mov	w3, #0x0
00000000006cdfec	bl	__ZNK8nomToken12FreeValencesEibb
00000000006cdff0	cmp	w0, w23
00000000006cdff4	b.lt	0x6ce008
00000000006cdff8	add	x0, sp, #0x58
00000000006cdffc	mov	x1, x22
00000000006ce000	mov	w2, #0x1
00000000006ce004	bl	__ZN5ccSet6SetMemEib
00000000006ce008	mov	x0, x21
00000000006ce00c	mov	x1, x22
00000000006ce010	bl	__ZNK5ccSet7NextMemEi
00000000006ce014	mov	x22, x0
00000000006ce018	b	0x6cdfd4
00000000006ce01c	add	x22, x20, #0x48
00000000006ce020	mov	x0, x22
00000000006ce024	mov	w1, #0x0
00000000006ce028	bl	__ZNK10ccMolecule11GetRingInfoEN10ccRingInfo14PerceptionTypeE
00000000006ce02c	add	x1, x0, #0x210
00000000006ce030	add	x0, sp, #0x58
00000000006ce034	bl	__ZN5ccSetmIERKS_
00000000006ce038	ldp	x9, x8, [x20, #0x140]
00000000006ce03c	sub	x8, x8, x9
00000000006ce040	lsr	x8, x8, #3
00000000006ce044	cmp	w8, #0x1
00000000006ce048	b.lt	0x6ce0b4
00000000006ce04c	mov	x23, #0x0
00000000006ce050	ldr	x8, [x22]
00000000006ce054	ldr	x8, [x8, #0x138]
00000000006ce058	mov	x0, x22
00000000006ce05c	blr	x8
00000000006ce060	cmp	x23, w0, sxtw
00000000006ce064	b.ge	0x6ce09c
00000000006ce068	ldr	x8, [x20, #0x140]
00000000006ce06c	ldr	x24, [x8, x23, lsl #3]
00000000006ce070	ldr	w8, [x24, #0x1c]
00000000006ce074	cmp	w8, #0x2
00000000006ce078	b.lt	0x6ce09c
00000000006ce07c	ldr	w1, [x24, #0x14]
00000000006ce080	add	x0, sp, #0x58
00000000006ce084	mov	w2, #0x0
00000000006ce088	bl	__ZN5ccSet6SetMemEib
00000000006ce08c	ldr	w1, [x24, #0x18]
00000000006ce090	add	x0, sp, #0x58
00000000006ce094	mov	w2, #0x0
00000000006ce098	bl	__ZN5ccSet6SetMemEib
00000000006ce09c	add	x23, x23, #0x1
00000000006ce0a0	ldp	x9, x8, [x20, #0x140]
00000000006ce0a4	sub	x8, x8, x9
00000000006ce0a8	lsr	x8, x8, #3
00000000006ce0ac	cmp	x23, w8, sxtw
00000000006ce0b0	b.lt	0x6ce050
00000000006ce0b4	mov	x0, sp
00000000006ce0b8	mov	w1, #-0x1
00000000006ce0bc	bl	__ZN5ccSetC1Ei
00000000006ce0c0	ldp	x8, x9, [x20, #0x140]
00000000006ce0c4	sub	x9, x9, x8
00000000006ce0c8	lsr	x9, x9, #3
00000000006ce0cc	cmp	w9, #0x1
00000000006ce0d0	b.lt	0x6ce128
00000000006ce0d4	mov	x23, #0x0
00000000006ce0d8	ldr	x24, [x8, x23, lsl #3]
00000000006ce0dc	cbz	x24, 0x6ce110
00000000006ce0e0	ldr	w1, [x24, #0x14]
00000000006ce0e4	add	x0, sp, #0x58
00000000006ce0e8	bl	__ZNK5ccSet5IsMemEi
00000000006ce0ec	cbz	w0, 0x6ce110
00000000006ce0f0	ldr	w1, [x24, #0x18]
00000000006ce0f4	add	x0, sp, #0x58
00000000006ce0f8	bl	__ZNK5ccSet5IsMemEi
00000000006ce0fc	cbz	w0, 0x6ce110
00000000006ce100	mov	x0, sp
00000000006ce104	mov	x1, x23
00000000006ce108	mov	w2, #0x1
00000000006ce10c	bl	__ZN5ccSet6SetMemEib
00000000006ce110	add	x23, x23, #0x1
00000000006ce114	ldp	x8, x9, [x20, #0x140]
00000000006ce118	sub	x9, x9, x8
00000000006ce11c	lsr	x9, x9, #3
00000000006ce120	cmp	x23, w9, sxtw
00000000006ce124	b.lt	0x6ce0d8
00000000006ce128	ldr	w8, [sp, #0x50]
00000000006ce12c	cmn	w8, #0x1
00000000006ce130	b.eq	0x6ce2c8
00000000006ce134	ldr	w0, [sp, #0x54]
00000000006ce138	tbz	w0, #0x1f, 0x6ce148
00000000006ce13c	mov	x0, sp
00000000006ce140	bl	__ZNK5ccSet14CountTotalBitsEv
00000000006ce144	str	w0, [sp, #0x54]
00000000006ce148	cmp	w0, w19
00000000006ce14c	b.eq	0x6ce1a0
00000000006ce150	cmp	w19, #0x1
00000000006ce154	b.eq	0x6ce18c
00000000006ce158	tbz	w0, #0x1f, 0x6ce168
00000000006ce15c	mov	x0, sp
00000000006ce160	bl	__ZNK5ccSet14CountTotalBitsEv
00000000006ce164	str	w0, [sp, #0x54]
00000000006ce168	cmp	w0, w19
00000000006ce16c	b.eq	0x6ce18c
00000000006ce170	tbz	w0, #0x1f, 0x6ce180
00000000006ce174	mov	x0, sp
00000000006ce178	bl	__ZNK5ccSet14CountTotalBitsEv
00000000006ce17c	str	w0, [sp, #0x54]
00000000006ce180	add	w8, w19, #0x1
00000000006ce184	cmp	w0, w8
00000000006ce188	b.ne	0x6ce1a8
00000000006ce18c	mov	x1, sp
00000000006ce190	mov	x0, x20
00000000006ce194	mov	w2, #0x0
00000000006ce198	bl	__ZN8nomToken18BondsAreEquivalentERK5ccSeti
00000000006ce19c	tbz	w0, #0x0, 0x6ce1a8
00000000006ce1a0	mov	w19, #0x0
00000000006ce1a4	b	0x6ce2cc
00000000006ce1a8	ldr	w0, [sp, #0xac]
00000000006ce1ac	tbz	w0, #0x1f, 0x6ce1bc
00000000006ce1b0	add	x0, sp, #0x58
00000000006ce1b4	bl	__ZNK5ccSet14CountTotalBitsEv
00000000006ce1b8	str	w0, [sp, #0xac]
00000000006ce1bc	cmp	w0, #0x0
00000000006ce1c0	cinc	w8, w0, lt
00000000006ce1c4	cmp	w19, w8, asr #1
00000000006ce1c8	b.ne	0x6ce264
00000000006ce1cc	ldr	w23, [sp, #0x54]
00000000006ce1d0	tbz	w23, #0x1f, 0x6ce1e4
00000000006ce1d4	mov	x0, sp
00000000006ce1d8	bl	__ZNK5ccSet14CountTotalBitsEv
00000000006ce1dc	mov	x23, x0
00000000006ce1e0	str	w0, [sp, #0x54]
00000000006ce1e4	mov	x0, x22
00000000006ce1e8	mov	w1, #0x0
00000000006ce1ec	bl	__ZNK10ccMolecule11GetRingInfoEN10ccRingInfo14PerceptionTypeE
00000000006ce1f0	add	x0, x0, #0x1b8
00000000006ce1f4	mov	x1, sp
00000000006ce1f8	bl	__ZNK5ccSet16IntersectionSizeERKS_
00000000006ce1fc	sub	w8, w23, w0
00000000006ce200	add	w9, w8, #0x1
00000000006ce204	add	w10, w8, #0x2
00000000006ce208	cmp	w9, #0x0
00000000006ce20c	csinc	w8, w10, w8, lt
00000000006ce210	cmp	w19, w8, asr #1
00000000006ce214	b.ne	0x6ce264
00000000006ce218	ldp	x8, x9, [x20, #0x198]
00000000006ce21c	cmp	x8, x9
00000000006ce220	b.ne	0x6ce24c
00000000006ce224	ldr	w0, [x20, #0x2b4]
00000000006ce228	tbz	w0, #0x1f, 0x6ce238
00000000006ce22c	mov	x0, x21
00000000006ce230	bl	__ZNK5ccSet14CountTotalBitsEv
00000000006ce234	str	w0, [x20, #0x2b4]
00000000006ce238	ldp	x9, x8, [x20, #0x128]
00000000006ce23c	sub	x8, x8, x9
00000000006ce240	lsr	x8, x8, #3
00000000006ce244	cmp	w0, w8
00000000006ce248	b.eq	0x6ce1a0
00000000006ce24c	ldr	w0, [sp, #0xac]
00000000006ce250	tbz	w0, #0x1f, 0x6ce260
00000000006ce254	add	x0, sp, #0x58
00000000006ce258	bl	__ZNK5ccSet14CountTotalBitsEv
00000000006ce25c	str	w0, [sp, #0xac]
00000000006ce260	tbz	w0, #0x0, 0x6ce1a0
00000000006ce264	cmp	w19, #0x2
00000000006ce268	b.lt	0x6ce2c8
00000000006ce26c	ldr	w0, [x20, #0x2b4]
00000000006ce270	tbz	w0, #0x1f, 0x6ce280
00000000006ce274	mov	x0, x21
00000000006ce278	bl	__ZNK5ccSet14CountTotalBitsEv
00000000006ce27c	str	w0, [x20, #0x2b4]
00000000006ce280	ldp	x9, x8, [x20, #0x128]
00000000006ce284	sub	x8, x8, x9
00000000006ce288	lsr	x8, x8, #3
00000000006ce28c	cmp	w0, w8
00000000006ce290	b.eq	0x6ce2c8
00000000006ce294	mov	x0, x20
00000000006ce298	mov	w1, #0x1
00000000006ce29c	bl	__ZN8nomToken25IsSimpleMonoelementalRingEb
00000000006ce2a0	cbz	w0, 0x6ce2c8
00000000006ce2a4	ldr	w0, [x20, #0x2b4]
00000000006ce2a8	tbz	w0, #0x1f, 0x6ce2b8
00000000006ce2ac	mov	x0, x21
00000000006ce2b0	bl	__ZNK5ccSet14CountTotalBitsEv
00000000006ce2b4	str	w0, [x20, #0x2b4]
00000000006ce2b8	cmp	w0, #0x0
00000000006ce2bc	cinc	w8, w0, lt
00000000006ce2c0	cmp	w19, w8, asr #1
00000000006ce2c4	b.eq	0x6ce1a0
00000000006ce2c8	mov	w19, #0x1
00000000006ce2cc	mov	x0, sp
00000000006ce2d0	bl	__ZN5ccSetD1Ev
00000000006ce2d4	add	x0, sp, #0x58
00000000006ce2d8	bl	__ZN5ccSetD1Ev
00000000006ce2dc	mov	x0, x19
00000000006ce2e0	ldp	x29, x30, [sp, #0xe0]
00000000006ce2e4	ldp	x20, x19, [sp, #0xd0]
00000000006ce2e8	ldp	x22, x21, [sp, #0xc0]
00000000006ce2ec	ldp	x24, x23, [sp, #0xb0]
00000000006ce2f0	add	sp, sp, #0xf0
00000000006ce2f4	ret
00000000006ce2f8	b	0x6ce30c
00000000006ce2fc	b	0x6ce31c
00000000006ce300	b	0x6ce31c
00000000006ce304	b	0x6ce31c
00000000006ce308	b	0x6ce31c
00000000006ce30c	mov	x19, x0
00000000006ce310	mov	x0, sp
00000000006ce314	bl	__ZN5ccSetD1Ev
00000000006ce318	b	0x6ce320
00000000006ce31c	mov	x19, x0
00000000006ce320	add	x0, sp, #0x58
00000000006ce324	bl	__ZN5ccSetD1Ev
00000000006ce328	mov	x0, x19
00000000006ce32c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

