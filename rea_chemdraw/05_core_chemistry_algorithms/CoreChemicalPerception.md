# 核心化学感知与规则算法：`CoreChemicalPerception`

- **化学图论、InChI/SMILES、立体化学与隐式氢感知函数总数**：262

## 1. 函数列表

| 函数签名 (Signature) | 来源模块 | 指令数 | 复杂度 |
| :--- | :--- | :--- | :--- |
| `StereocenterFound(NMRMolType*, int)` | `ChemDrawBase` | 167 | Complex |
| `RelevantStereocenterFound(NMRMolType*, int)` | `ChemDrawBase` | 203 | Complex |
| `AromaticRings(NMRMolType*, ChemNMR::RingType*)` | `ChemDrawBase` | 113 | Complex |
| `PerceiveAromatics(CdSelection const&)` | `ChemDrawBase` | 152 | Complex |
| `RelocateAromaticCircle(CDGraphic*, CDObjectSet<CDBond> const*, CDObjectSet<CDBond> const&)` | `ChemDrawBase` | 512 | Complex |
| `RelocateAromaticSpline(CDSpline*, CDObjectSet<CDBond> const&)` | `ChemDrawBase` | 224 | Complex |
| `Label_InsertRadical(CDText*, short, signed char)` | `ChemDrawBase` | 90 | Complex |
| `UpdateAbsoluteStereoflags(Page const&, bool)` | `ChemDrawBase` | 42 | Complex |
| `UpdateAbsoluteStereoflags(CdSelection const&, bool)` | `ChemDrawBase` | 48 | Complex |
| `UsedValences(CDAtom const&, CdSelection const&, cs::ElementNumber)` | `ChemDrawBase` | 33 | Complex |
| `UnusedValences(CDAtom const&, CdSelection const&, cs::ElementNumber)` | `ChemDrawBase` | 45 | Complex |
| `Radical_ToNumber(CDXRadical)` | `ChemDrawBase` | 8 | Medium |
| `Radical_FromNumber(short)` | `ChemDrawBase` | 5 | Medium |
| `ConvertAromaticRings(CdSelection const&)` | `ChemDrawBase` | 554 | Complex |
| `(anonymous namespace)::ManageStereoTag(CDAtom const&, CDObjectTag*, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | `ChemDrawBase` | 85 | Complex |
| `GetPredictionQuality(NMRMolType*, ProtonType*, int)` | `ChemDrawBase` | 46 | Complex |
| `ConvertProtocol(NMRMolType*, ProtonType*, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&, bool*)` | `ChemDrawBase` | 418 | Complex |
| `AddSimVector(NMRMolType*, ExchangeType*, int, int, ProtonType*, int)` | `ChemDrawBase` | 99 | Complex |
| `(anonymous namespace)::ManageStereoTag(CDBond const&, CDObjectTag*, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | `ChemDrawBase` | 29 | Medium |
| `ReverseStereoBond(signed char)` | `ChemDrawBase` | 12 | Medium |
| `GetConfiguration(NMRMolType*, ProtonType*, int, int)` | `ChemDrawBase` | 97 | Complex |
| `(anonymous namespace)::MarkPseudoStereo(ccSet const&, DerivedAtomBondTable const&)` | `ChemDrawBase` | 80 | Complex |
| `__GLOBAL__sub_I_StereoCIP.cpp` | `ChemDrawBase` | 18 | Medium |
| `void std::__1::allocator<OneValence>::construct[abi:ue170006]<OneValence, OneValence const&>(OneValence*, OneValence const&)` | `ChemDrawBase` | 49 | Complex |
| `void std::__1::vector<OneValence, std::__1::allocator<OneValence>>::__push_back_slow_path<OneValence>(OneValence&&)` | `ChemDrawBase` | 70 | Complex |
| `void std::__1::allocator<OneValence>::construct[abi:ue170006]<OneValence, OneValence>(OneValence*, OneValence&&)` | `ChemDrawBase` | 49 | Complex |
| `__GLOBAL__sub_I_StereoManipulator.cpp` | `ChemDrawBase` | 542 | Complex |
| `DekekIfNecessary(LigandNode*, std::__1::vector<StereoObj, std::__1::allocator<StereoObj>> const&, std::__1::unique_ptr<ccMolecule, std::__1::default_delete<ccMolecule>>*, std::__1::unique_ptr<std::__1::vector<StereoObj, std::__1::allocator<StereoObj>>, std::__1::default_delete<std::__1::vector<StereoObj, std::__1::allocator<StereoObj>>>>*)` | `CoreChemistry` | 96 | Complex |
| `ApplyStereoObj(StereoObj const&, LigandNode*, ccStereoCIP const&, bool, bool)` | `CoreChemistry` | 1356 | Complex |
| `SetAtomStereoRS(StereoObj const&, LigandNode*, ccStereoCIP const&, bool, bool)` | `CoreChemistry` | 1572 | Complex |
| `SetBondStereoEZ(StereoObj const&, LigandNode*, ccStereoCIP const&, bool)` | `CoreChemistry` | 761 | Complex |
| `SetBondStereoCisTrans(StereoObj const&, LigandNode*, ccStereoCIP const&, bool, bool)` | `CoreChemistry` | 1712 | Complex |
| `(anonymous namespace)::MightHaveStereo(LigandNode const&, ccSymmetry const&, int, int)` | `CoreChemistry` | 83 | Complex |
| `void std::__1::vector<StereoObj, std::__1::allocator<StereoObj>>::__init_with_size[abi:ue170006]<StereoObj*, StereoObj*>(StereoObj*, StereoObj*, unsigned long)` | `CoreChemistry` | 33 | Complex |
| `StereoObj* std::__1::__uninitialized_allocator_copy_impl[abi:ue170006]<std::__1::allocator<StereoObj>, StereoObj*, StereoObj*, StereoObj*>(std::__1::allocator<StereoObj>&, StereoObj*, StereoObj*, StereoObj*)` | `CoreChemistry` | 34 | Complex |
| `void std::__1::vector<StereoObj, std::__1::allocator<StereoObj>>::__assign_with_size[abi:ue170006]<StereoObj*, StereoObj*>(StereoObj*, StereoObj*, long)` | `CoreChemistry` | 107 | Complex |
| `StereoObj* std::__1::__uninitialized_allocator_move_if_noexcept[abi:ue170006]<std::__1::allocator<StereoObj>, StereoObj*, StereoObj*, StereoObj*>(std::__1::allocator<StereoObj>&, StereoObj*, StereoObj*, StereoObj*)` | `CoreChemistry` | 34 | Complex |
| `UserStereoMatchByAtom(int, std::__1::vector<ccMoleculeProperty*, std::__1::allocator<ccMoleculeProperty*>> const&, int, std::__1::vector<ccMoleculeProperty*, std::__1::allocator<ccMoleculeProperty*>> const&)` | `CoreChemistry` | 158 | Complex |
| `UserStereoMatchByBond(int, std::__1::vector<ccMoleculeProperty*, std::__1::allocator<ccMoleculeProperty*>> const&, int, std::__1::vector<ccMoleculeProperty*, std::__1::allocator<ccMoleculeProperty*>> const&)` | `CoreChemistry` | 158 | Complex |
| `bool std::__1::operator!=[abi:ue170006]<ccEnhancedStereoType, std::__1::map<int, int, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, int>>>, std::__1::less<ccEnhancedStereoType>, std::__1::allocator<std::__1::pair<ccEnhancedStereoType const, std::__1::map<int, int, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, int>>>>>>(std::__1::map<ccEnhancedStereoType, std::__1::map<int, int, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, int>>>, std::__1::less<ccEnhancedStereoType>, std::__1::allocator<std::__1::pair<ccEnhancedStereoType const, std::__1::map<int, int, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, int>>>>>> const&, std::__1::map<ccEnhancedStereoType, std::__1::map<int, int, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, int>>>, std::__1::less<ccEnhancedStereoType>, std::__1::allocator<std::__1::pair<ccEnhancedStereoType const, std::__1::map<int, int, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, int>>>>>> const&)` | `CoreChemistry` | 55 | Complex |
| `void DeleteAndNull<std::__1::map<ccEnhancedStereoType, std::__1::map<int, int, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, int>>>, std::__1::less<ccEnhancedStereoType>, std::__1::allocator<std::__1::pair<ccEnhancedStereoType const, std::__1::map<int, int, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, int>>>>>>>(std::__1::map<ccEnhancedStereoType, std::__1::map<int, int, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, int>>>, std::__1::less<ccEnhancedStereoType>, std::__1::allocator<std::__1::pair<ccEnhancedStereoType const, std::__1::map<int, int, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, int>>>>>>*&)` | `CoreChemistry` | 15 | Medium |
| `void std::__1::map<ccEnhancedStereoType, std::__1::map<int, int, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, int>>>, std::__1::less<ccEnhancedStereoType>, std::__1::allocator<std::__1::pair<ccEnhancedStereoType const, std::__1::map<int, int, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, int>>>>>>::insert[abi:ue170006]<std::__1::__map_const_iterator<std::__1::__tree_const_iterator<std::__1::__value_type<ccEnhancedStereoType, std::__1::map<int, int, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, int>>>>, std::__1::__tree_node<std::__1::__value_type<ccEnhancedStereoType, std::__1::map<int, int, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, int>>>>, void*>*, long>>>(std::__1::__map_const_iterator<std::__1::__tree_const_iterator<std::__1::__value_type<ccEnhancedStereoType, std::__1::map<int, int, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, int>>>>, std::__1::__tree_node<std::__1::__value_type<ccEnhancedStereoType, std::__1::map<int, int, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, int>>>>, void*>*, long>>, std::__1::__map_const_iterator<std::__1::__tree_const_iterator<std::__1::__value_type<ccEnhancedStereoType, std::__1::map<int, int, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, int>>>>, std::__1::__tree_node<std::__1::__value_type<ccEnhancedStereoType, std::__1::map<int, int, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, int>>>>, void*>*, long>>)` | `CoreChemistry` | 33 | Complex |
| `bool std::__1::__equal_to::operator()[abi:ue170006]<std::__1::pair<ccEnhancedStereoType const, std::__1::map<int, int, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, int>>>>, std::__1::pair<ccEnhancedStereoType const, std::__1::map<int, int, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, int>>>>>(std::__1::pair<ccEnhancedStereoType const, std::__1::map<int, int, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, int>>>> const&, std::__1::pair<ccEnhancedStereoType const, std::__1::map<int, int, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, int>>>> const&) const` | `CoreChemistry` | 50 | Complex |
| `bool std::__1::__lexicographical_compare[abi:ue170006]<std::__1::__less<void, void>&, std::__1::__map_const_iterator<std::__1::__tree_const_iterator<std::__1::__value_type<ccEnhancedStereoType, std::__1::map<int, int, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, int>>>>, std::__1::__tree_node<std::__1::__value_type<ccEnhancedStereoType, std::__1::map<int, int, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, int>>>>, void*>*, long>>, std::__1::__map_const_iterator<std::__1::__tree_const_iterator<std::__1::__value_type<ccEnhancedStereoType, std::__1::map<int, int, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, int>>>>, std::__1::__tree_node<std::__1::__value_type<ccEnhancedStereoType, std::__1::map<int, int, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, int>>>>, void*>*, long>>>(std::__1::__map_const_iterator<std::__1::__tree_const_iterator<std::__1::__value_type<ccEnhancedStereoType, std::__1::map<int, int, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, int>>>>, std::__1::__tree_node<std::__1::__value_type<ccEnhancedStereoType, std::__1::map<int, int, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, int>>>>, void*>*, long>>, std::__1::__map_const_iterator<std::__1::__tree_const_iterator<std::__1::__value_type<ccEnhancedStereoType, std::__1::map<int, int, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, int>>>>, std::__1::__tree_node<std::__1::__value_type<ccEnhancedStereoType, std::__1::map<int, int, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, int>>>>, void*>*, long>>, std::__1::__map_const_iterator<std::__1::__tree_const_iterator<std::__1::__value_type<ccEnhancedStereoType, std::__1::map<int, int, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, int>>>>, std::__1::__tree_node<std::__1::__value_type<ccEnhancedStereoType, std::__1::map<int, int, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, int>>>>, void*>*, long>>, std::__1::__map_const_iterator<std::__1::__tree_const_iterator<std::__1::__value_type<ccEnhancedStereoType, std::__1::map<int, int, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, int>>>>, std::__1::__tree_node<std::__1::__value_type<ccEnhancedStereoType, std::__1::map<int, int, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, int>>>>, void*>*, long>>, std::__1::__less<void, void>&)` | `CoreChemistry` | 62 | Complex |
| `bool std::__1::__less<void, void>::operator()[abi:ue170006]<std::__1::pair<ccEnhancedStereoType const, std::__1::map<int, int, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, int>>>>, std::__1::pair<ccEnhancedStereoType const, std::__1::map<int, int, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, int>>>>>(std::__1::pair<ccEnhancedStereoType const, std::__1::map<int, int, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, int>>>> const&, std::__1::pair<ccEnhancedStereoType const, std::__1::map<int, int, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, int>>>> const&) const` | `CoreChemistry` | 23 | Medium |
| `XMLPut(XMLDataSink&, CDXRadical)` | `CoreChemistry` | 15 | Medium |
| `XMLPutEnum<CDXRadical>::lookup(CDXRadical)` | `CoreChemistry` | 52 | Complex |
| `XMLPut(XMLDataSink&, CDXReactionStereo)` | `CoreChemistry` | 15 | Medium |
| `XMLPutEnum<CDXReactionStereo>::lookup(CDXReactionStereo)` | `CoreChemistry` | 52 | Complex |
| `XMLPut(XMLDataSink&, CDXAtomCIPType)` | `CoreChemistry` | 15 | Medium |
| `XMLPutEnum<CDXAtomCIPType>::lookup(CDXAtomCIPType)` | `CoreChemistry` | 52 | Complex |
| `XMLPut(XMLDataSink&, CDXEnhancedStereoType)` | `CoreChemistry` | 15 | Medium |
| `XMLPutEnum<CDXEnhancedStereoType>::lookup(CDXEnhancedStereoType)` | `CoreChemistry` | 52 | Complex |
| `XMLPutEnum<CDXRadical>::lookup(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | `CoreChemistry` | 47 | Complex |
| `XMLPutEnum<CDXReactionStereo>::lookup(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | `CoreChemistry` | 47 | Complex |
| `XMLPutEnum<CDXAtomCIPType>::lookup(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | `CoreChemistry` | 47 | Complex |
| `XMLPutEnum<CDXEnhancedStereoType>::lookup(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | `CoreChemistry` | 47 | Complex |
| `void CDXMLPutAttribute<CDXRadical>(XMLDataSink&, unsigned short, CDXRadical const&)` | `CoreChemistry` | 64 | Complex |
| `void CDXMLPutAttribute<CDXReactionStereo>(XMLDataSink&, unsigned short, CDXReactionStereo const&)` | `CoreChemistry` | 64 | Complex |
| `void CDXMLPutAttribute<CDXAtomCIPType>(XMLDataSink&, unsigned short, CDXAtomCIPType const&)` | `CoreChemistry` | 64 | Complex |
| `void CDXMLPutAttribute<CDXEnhancedStereoType>(XMLDataSink&, unsigned short, CDXEnhancedStereoType const&)` | `CoreChemistry` | 64 | Complex |
| `XMLPutEnum<CDXRadical>::FindByToken::operator()(XMLPutEnum<CDXRadical>::Value const&) const` | `CoreChemistry` | 36 | Complex |
| `XMLPutEnum<CDXReactionStereo>::FindByToken::operator()(XMLPutEnum<CDXReactionStereo>::Value const&) const` | `CoreChemistry` | 36 | Complex |
| `XMLPutEnum<CDXAtomCIPType>::FindByToken::operator()(XMLPutEnum<CDXAtomCIPType>::Value const&) const` | `CoreChemistry` | 36 | Complex |
| `XMLPutEnum<CDXEnhancedStereoType>::FindByToken::operator()(XMLPutEnum<CDXEnhancedStereoType>::Value const&) const` | `CoreChemistry` | 36 | Complex |
| `FindAromaticOrAntiaromaticSystems(ccMolecule const&, ccSet&, bool, ccSet const&)` | `CoreChemistry` | 62 | Complex |
| `ccRadicalTypeString(ccRadicalCode)` | `CoreChemistry` | 32 | Medium |
| `ccRadicalTypeChar(ccRadicalCode)` | `CoreChemistry` | 7 | Medium |
| `ccRadicalTypeChar_Lookup(char)` | `CoreChemistry` | 22 | Medium |
| `ccStereoPChar(ccStereoCode)` | `CoreChemistry` | 8 | Medium |
| `ccStereoChars(ccStereoCode)` | `CoreChemistry` | 9 | Medium |
| `ccStereoChar(ccStereoCode)` | `CoreChemistry` | 10 | Medium |
| `ccStereoChars_Lookup(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, ccStereoCode&)` | `CoreChemistry` | 120 | Complex |
| `ccStereoNgString(ccStereoCodeNG)` | `CoreChemistry` | 9 | Medium |
| `ccStereoNgString_Lookup(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, ccStereoCodeNG&)` | `CoreChemistry` | 51 | Complex |
| `ccStereoNgChar(ccStereoCodeNG)` | `CoreChemistry` | 9 | Medium |
| `ccStereoNgChar_Lookup(char, ccStereoCodeNG&)` | `CoreChemistry` | 25 | Medium |
| `ccStereoGChar(ccGStereoCode, bool)` | `CoreChemistry` | 51 | Complex |
| `ccStereoGChar_Lookup(char, bool*)` | `CoreChemistry` | 51 | Complex |
| `ccStereoGString(ccGStereoCode, Tristate)` | `CoreChemistry` | 103 | Complex |
| `ccStereoGString_Lookup(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, bool*)` | `CoreChemistry` | 65 | Complex |
| `void DeleteAndNull<ccSp3GraphicalStereoEnvironment>(ccSp3GraphicalStereoEnvironment*&)` | `CoreChemistry` | 12 | Medium |
| `GetTetModelForAtom(ccMolecule const&, int, ccStereoCode)` | `CoreChemistry` | 99 | Complex |
| `GetDbdModelForBond(ccMolecule const&, int, ccStereoCode)` | `CoreChemistry` | 189 | Complex |
| `ccGetAtomsStereo(ccMolecule const&, int, ccStereoLevel)` | `CoreChemistry` | 38 | Complex |
| `ccGetBondsStereo(ccMolecule const&, int, ccStereoLevel)` | `CoreChemistry` | 41 | Complex |
| `ccIsRingTransDoubleBond(ccMolecule const&, int, ccStereoLevel, int, int, ccStereoCodeNG*)` | `CoreChemistry` | 153 | Complex |
| `ccDbStereoEnv_DoOneSide(int, int, ccAdj const&, int*, int*)` | `CoreChemistry` | 31 | Medium |
| `DirectedStereoType(ccMolecule const&, int, int)` | `CoreChemistry` | 53 | Complex |
| `ccGetStereoFromHDot(ccMolecule const&, int, ccHDotOrDash)` | `CoreChemistry` | 30 | Medium |
| `ccGetHDotFromStereo(ccMolecule const&, int, ccStereoCode)` | `CoreChemistry` | 25 | Medium |
| `ccGetRelativeStereoForAtom(ccMolecule const&, int, Tristate, Tristate)` | `CoreChemistry` | 76 | Complex |
| `ccSetNonGraphStereo(ccMolecule&)` | `CoreChemistry` | 83 | Complex |
| `ccToggleTetStereo(ccMolecule&, int)` | `CoreChemistry` | 81 | Complex |
| `ccMappedStereoParity(ccMolecule const&, int, ccMolecule const&, int, std::__1::vector<int, std::__1::allocator<int>> const&)` | `CoreChemistry` | 212 | Complex |
| `ccGetAtomsWithNonGraphicalStereo(ccMolecule const&)` | `CoreChemistry` | 42 | Complex |
| `ccGetBondsWithNonGraphicalStereo(ccMolecule const&)` | `CoreChemistry` | 42 | Complex |
| `ccAtomsNonGraphicalStereoContradictsDrawing(ccMolecule const&, int, bool)` | `CoreChemistry` | 51 | Complex |
| `ccBondsNonGraphicalStereoContradictsDrawing(ccMolecule const&, int, bool)` | `CoreChemistry` | 51 | Complex |
| `non-virtual thunk to ccStereo_Planar_Cumulenyl::~ccStereo_Planar_Cumulenyl()` | `CoreChemistry` | 2 | Trivial |
| `non-virtual thunk to ccStereo_Planar_Cumulenyl::~ccStereo_Planar_Cumulenyl()` | `CoreChemistry` | 6 | Medium |
| `non-virtual thunk to ccStereo_Tet_Cumulenyl::~ccStereo_Tet_Cumulenyl()` | `CoreChemistry` | 13 | Medium |
| `non-virtual thunk to ccStereo_Tet_Cumulenyl::~ccStereo_Tet_Cumulenyl()` | `CoreChemistry` | 2 | Trivial |
| `void std::__1::vector<ccStereoCode, std::__1::allocator<ccStereoCode>>::__init_with_size[abi:ue170006]<ccStereoCode*, ccStereoCode*>(ccStereoCode*, ccStereoCode*, unsigned long)` | `CoreChemistry` | 30 | Medium |
| `void std::__1::vector<ccGStereoInterpretation, std::__1::allocator<ccGStereoInterpretation>>::__init_with_size[abi:ue170006]<ccGStereoInterpretation*, ccGStereoInterpretation*>(ccGStereoInterpretation*, ccGStereoInterpretation*, unsigned long)` | `CoreChemistry` | 30 | Medium |
| `void std::__1::vector<ccStereoCode, std::__1::allocator<ccStereoCode>>::__assign_with_size[abi:ue170006]<ccStereoCode*, ccStereoCode*>(ccStereoCode*, ccStereoCode*, long)` | `CoreChemistry` | 66 | Complex |
| `void DeleteAndNull<ccStereoCIP>(ccStereoCIP*&)` | `CoreChemistry` | 12 | Medium |
| `void std::__1::map<int, ccCIPBondType, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, ccCIPBondType>>>::insert[abi:ue170006]<std::__1::__map_const_iterator<std::__1::__tree_const_iterator<std::__1::__value_type<int, ccCIPBondType>, std::__1::__tree_node<std::__1::__value_type<int, ccCIPBondType>, void*>*, long>>>(std::__1::__map_const_iterator<std::__1::__tree_const_iterator<std::__1::__value_type<int, ccCIPBondType>, std::__1::__tree_node<std::__1::__value_type<int, ccCIPBondType>, void*>*, long>>, std::__1::__map_const_iterator<std::__1::__tree_const_iterator<std::__1::__value_type<int, ccCIPBondType>, std::__1::__tree_node<std::__1::__value_type<int, ccCIPBondType>, void*>*, long>>)` | `CoreChemistry` | 33 | Complex |
| `void std::__1::__tree<std::__1::__value_type<int, ccEnhancedStereoType>, std::__1::__map_value_compare<int, std::__1::__value_type<int, ccEnhancedStereoType>, std::__1::less<int>, true>, std::__1::allocator<std::__1::__value_type<int, ccEnhancedStereoType>>>::__assign_multi<std::__1::__tree_const_iterator<std::__1::__value_type<int, ccEnhancedStereoType>, std::__1::__tree_node<std::__1::__value_type<int, ccEnhancedStereoType>, void*>*, long>>(std::__1::__tree_const_iterator<std::__1::__value_type<int, ccEnhancedStereoType>, std::__1::__tree_node<std::__1::__value_type<int, ccEnhancedStereoType>, void*>*, long>, std::__1::__tree_const_iterator<std::__1::__value_type<int, ccEnhancedStereoType>, std::__1::__tree_node<std::__1::__value_type<int, ccEnhancedStereoType>, void*>*, long>)` | `CoreChemistry` | 92 | Complex |
| `void std::__1::__tree<std::__1::__value_type<int, ccCIPBondType>, std::__1::__map_value_compare<int, std::__1::__value_type<int, ccCIPBondType>, std::__1::less<int>, true>, std::__1::allocator<std::__1::__value_type<int, ccCIPBondType>>>::__assign_multi<std::__1::__tree_const_iterator<std::__1::__value_type<int, ccCIPBondType>, std::__1::__tree_node<std::__1::__value_type<int, ccCIPBondType>, void*>*, long>>(std::__1::__tree_const_iterator<std::__1::__value_type<int, ccCIPBondType>, std::__1::__tree_node<std::__1::__value_type<int, ccCIPBondType>, void*>*, long>, std::__1::__tree_const_iterator<std::__1::__value_type<int, ccCIPBondType>, std::__1::__tree_node<std::__1::__value_type<int, ccCIPBondType>, void*>*, long>)` | `CoreChemistry` | 92 | Complex |
| `void std::__1::vector<ccStereoCodeNG, std::__1::allocator<ccStereoCodeNG>>::__init_with_size[abi:ue170006]<ccStereoCodeNG*, ccStereoCodeNG*>(ccStereoCodeNG*, ccStereoCodeNG*, unsigned long)` | `CoreChemistry` | 30 | Medium |
| `ccStructureHasImplicitHydrogens(ccMolecule const&)` | `CoreChemistry` | 33 | Complex |
| `bool std::__1::__equal_to::operator()[abi:ue170006]<std::__1::pair<int const, std::__1::set<ccCIPAtomType, std::__1::less<ccCIPAtomType>, std::__1::allocator<ccCIPAtomType>>>, std::__1::pair<int const, std::__1::set<ccCIPAtomType, std::__1::less<ccCIPAtomType>, std::__1::allocator<ccCIPAtomType>>>>(std::__1::pair<int const, std::__1::set<ccCIPAtomType, std::__1::less<ccCIPAtomType>, std::__1::allocator<ccCIPAtomType>>> const&, std::__1::pair<int const, std::__1::set<ccCIPAtomType, std::__1::less<ccCIPAtomType>, std::__1::allocator<ccCIPAtomType>>> const&) const` | `CoreChemistry` | 49 | Complex |
| `bool std::__1::__equal_to::operator()[abi:ue170006]<std::__1::pair<int const, std::__1::set<ccCIPBondType, std::__1::less<ccCIPBondType>, std::__1::allocator<ccCIPBondType>>>, std::__1::pair<int const, std::__1::set<ccCIPBondType, std::__1::less<ccCIPBondType>, std::__1::allocator<ccCIPBondType>>>>(std::__1::pair<int const, std::__1::set<ccCIPBondType, std::__1::less<ccCIPBondType>, std::__1::allocator<ccCIPBondType>>> const&, std::__1::pair<int const, std::__1::set<ccCIPBondType, std::__1::less<ccCIPBondType>, std::__1::allocator<ccCIPBondType>>> const&) const` | `CoreChemistry` | 49 | Complex |
| `GetHeteroatomRadicalName(int const&)` | `CoreChemistry` | 389 | Complex |
| `GetAtomStereoString(ccCIPAtomType const&, ccGraphicalStereo const&, int)` | `CoreChemistry` | 253 | Complex |
| `GetBondStereoString(ccCIPBondType const&)` | `CoreChemistry` | 113 | Complex |
| `ccValence(ccMolecule const&, int const&)` | `CoreChemistry` | 14 | Medium |
| `ccNumImplicitHydrogens(ccMolecule const&, int const&)` | `CoreChemistry` | 12 | Medium |
| `ccAtomsWithNonStandardValence(ccMolecule const&)` | `CoreChemistry` | 11 | Medium |
| `unsigned long std::__1::__tree<std::__1::__value_type<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, TemplateStereoType>, std::__1::__map_value_compare<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::__value_type<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, TemplateStereoType>, std::__1::less<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>, true>, std::__1::allocator<std::__1::__value_type<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, TemplateStereoType>>>::__count_unique<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | `CoreChemistry` | 31 | Medium |
| `MappedStereocentersChange(ccStereo_Base*, ccStereo_Base*, ccReaction::OneHalfPairMap const&)` | `CoreChemistry` | 85 | Complex |
| `ccCipAtomStereoChar(ccCIPAtomType)` | `CoreChemistry` | 9 | Medium |
| `ccCipBondStereoChar(ccCIPBondType)` | `CoreChemistry` | 11 | Medium |
| `void std::__1::vector<ccCIPAtomType, std::__1::allocator<ccCIPAtomType>>::__init_with_size[abi:ue170006]<ccCIPAtomType*, ccCIPAtomType*>(ccCIPAtomType*, ccCIPAtomType*, unsigned long)` | `CoreChemistry` | 30 | Medium |
| `CannotUseAromaticity(ccMolecule const&)` | `CoreChemistry` | 66 | Complex |
| `ccGetSmilesPermittedAromaticTypes()` | `CoreChemistry` | 43 | Complex |
| `GetOddAromaticRingBonds(ccMolecule const*, ccSet*, bool)` | `CoreChemistry` | 503 | Complex |
| `ccChargeChangesValence(int, int, int, ccRadicalCode, int&)` | `CoreChemistry` | 148 | Complex |
| `csBinaryStream_T<unsigned char>& csBinaryStream_T<unsigned char>::operator<=<ccRadicalCode>(ccRadicalCode const&)` | `CoreChemistry` | 29 | Medium |
| `csBinaryStream_T<unsigned char>& csBinaryStream_T<unsigned char>::operator<=<ccEnhancedStereoType>(ccEnhancedStereoType const&)` | `CoreChemistry` | 29 | Medium |
| `csBinaryStream_T<unsigned char>& csBinaryStream_T<unsigned char>::operator<=<ccGStereoCode>(ccGStereoCode const&)` | `CoreChemistry` | 29 | Medium |
| `ccSetBondMarks(ccMolecule&, ccSet const*, unsigned int, std::__1::vector<ccStereoCodeNG, std::__1::allocator<ccStereoCodeNG>>*, ccSet const*, ccSet const*, ccSet const*, BondMarkMarkAsModified)` | `CoreChemistry` | 49 | Complex |
| `ccShiftStereoMarkAwayFromBond(ccMolecule&, int, bool)` | `CoreChemistry` | 62 | Complex |
| `ccProvideMissingStereo(ccMolecule&, ccSet const*, ccSet const*, bool, bool, bool, bool, bool, bool)` | `CoreChemistry` | 236 | Complex |
| `ccRemoveEitherStereoFromRingBonds(ccMolecule&, bool)` | `CoreChemistry` | 159 | Complex |
| `ValenceMatters(int, int)` | `CoreChemistry` | 27 | Medium |
| `(anonymous namespace)::HasStereoLabel(CDXFragment const&)` | `CoreChemistry` | 49 | Complex |
| `ccRxnStereoString(ccRxnStereo)` | `CoreChemistry` | 11 | Medium |
| `ccRxnStereoChar_Lookup(char)` | `CoreChemistry` | 6 | Medium |
| `(anonymous namespace)::FindNonAromaticFourMemberedRingDelocBonds(ccMolecule*)` | `CoreChemistry` | 192 | Complex |
| `NumAromaticBonds(ccMolecule const&)` | `CoreChemistry` | 34 | Complex |
| `TargetCannotBeThis(ccTetDbLogic const&, ccStereoCode)` | `CoreChemistry` | 29 | Medium |
| `QueryMatchesEverything(ccTetDbLogic const&, ccStereoCode)` | `CoreChemistry` | 28 | Medium |
| `void csEraseContainerOfPointers<std::__1::vector<EnhancedStereoData*, std::__1::allocator<EnhancedStereoData*>>>(std::__1::vector<EnhancedStereoData*, std::__1::allocator<EnhancedStereoData*>>&)` | `CoreChemistry` | 24 | Medium |
| `FindNeutralValence(int, int, int)` | `CoreChemistry` | 70 | Complex |
| `void DeleteAndNull<EnhancedStereoData>(EnhancedStereoData*&)` | `CoreChemistry` | 14 | Medium |
| `void csEraseMapOfPointers<std::__1::map<int, ccStereoModel_Tet*, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, ccStereoModel_Tet*>>>>(std::__1::map<int, ccStereoModel_Tet*, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, ccStereoModel_Tet*>>>&)` | `CoreChemistry` | 37 | Complex |
| `void csEraseMapOfPointers<std::__1::map<int, ccStereo_sp2*, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, ccStereo_sp2*>>>>(std::__1::map<int, ccStereo_sp2*, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, ccStereo_sp2*>>>&)` | `CoreChemistry` | 37 | Complex |
| `void DeleteAndNull<EnhancedStereoData_Impl>(EnhancedStereoData_Impl*&)` | `CoreChemistry` | 27 | Medium |
| `XMLPut(XMLDataSink&, CDXBondCIPType)` | `CoreChemistry` | 15 | Medium |
| `XMLPutEnum<CDXBondCIPType>::lookup(CDXBondCIPType)` | `CoreChemistry` | 52 | Complex |
| `XMLPutEnum<CDXBondCIPType>::lookup(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | `CoreChemistry` | 47 | Complex |
| `void CDXMLPutAttribute<CDXBondCIPType>(XMLDataSink&, unsigned short, CDXBondCIPType const&)` | `CoreChemistry` | 64 | Complex |
| `XMLPutEnum<CDXBondCIPType>::FindByToken::operator()(XMLPutEnum<CDXBondCIPType>::Value const&) const` | `CoreChemistry` | 36 | Complex |
| `(anonymous namespace)::CovalentBondPredictor::RemoveStrayAromaticity(ccMolecule&) const` | `CoreChemistry` | 216 | Complex |
| `(anonymous namespace)::CovalentBondPredictor::GetPreferredValence(ccMolecule const&, int) const` | `CoreChemistry` | 18 | Medium |
| `_SetNumImplicitH` | `CoreChemistry` | 49 | Complex |
| `_InpAtom0DToInchiAtom` | `CoreChemistry` | 316 | Complex |
| `_Free_INChI_Stereo` | `CoreChemistry` | 37 | Complex |
| `_Alloc_INChI_Stereo` | `CoreChemistry` | 60 | Complex |
| `_bCanInpAtomBeAStereoCenter` | `CoreChemistry` | 254 | Complex |
| `_bAtomHasValence3` | `CoreChemistry` | 15 | Medium |
| `_bCanAtomHaveAStereoBond` | `CoreChemistry` | 33 | Complex |
| `_GetHalfStereobond0DParity` | `CoreChemistry` | 96 | Complex |
| `_FixUnkn0DStereoBonds` | `CoreChemistry` | 31 | Medium |
| `_GetStereocenter0DParity` | `CoreChemistry` | 90 | Complex |
| `_GetNumNeighborsFromInchi` | `CoreChemistry` | 77 | Complex |
| `_CountStereoTypes` | `CoreChemistry` | 100 | Complex |
| `_bInpInchiComponentExists` | `CoreChemistry` | 31 | Medium |
| `_bInpInchiComponentDeleted` | `CoreChemistry` | 31 | Medium |
| `_bRevInchiComponentExists` | `CoreChemistry` | 31 | Medium |
| `_bRevInchiComponentDeleted` | `CoreChemistry` | 31 | Medium |
| `_DetectInpInchiCreationOptions` | `CoreChemistry` | 139 | Complex |
| `_nFillOutProtonMobileH` | `CoreChemistry` | 61 | Complex |
| `_nProtonCopyIsotopicInfo` | `CoreChemistry` | 44 | Complex |
| `_RestoreAtomConnectionsSetStereo` | `CoreChemistry` | 1044 | Complex |
| `_SetStereoBondTypeFor0DParity` | `CoreChemistry` | 98 | Complex |
| `_SetStereoBondTypesFrom0DStereo` | `CoreChemistry` | 178 | Complex |
| `_CreateInchi_Stereo0D` | `CoreChemistry` | 3 | Trivial |
| `_FreeInchi_Stereo0D` | `CoreChemistry` | 12 | Medium |
| `_InchiToInpAtom` | `CoreChemistry` | 1765 | Complex |
| `_CheckAndRefixStereobonds` | `CoreChemistry` | 288 | Complex |
| `_MakeProtonComponent` | `CoreChemistry` | 50 | Complex |
| `_AddRemProtonsInRestrStruct` | `CoreChemistry` | 248 | Complex |
| `_AddRemIsoProtonsInRestrStruct` | `CoreChemistry` | 208 | Complex |
| `_HalfStereoBondParity` | `CoreChemistry` | 92 | Complex |
| `_DeAllocateForNonStereoRemoval` | `CoreChemistry` | 47 | Complex |
| `_AllocateForNonStereoRemoval` | `CoreChemistry` | 119 | Complex |
| `_RemoveCalculatedNonStereoBondParities` | `CoreChemistry` | 462 | Complex |
| `_RemoveCalculatedNonStereoCenterParities` | `CoreChemistry` | 485 | Complex |
| `_RemoveCalculatedNonStereo` | `CoreChemistry` | 147 | Complex |
| `_OrigAtData_AddSingleStereolessBond` | `CoreChemistry` | 4 | Trivial |
| `_str_StereoAbsInv` | `CoreChemistry` | 100 | Complex |
| `_str_IsoStereoAbsInv` | `CoreChemistry` | 100 | Complex |
| `_Eql_INChI_Stereo` | `CoreChemistry` | 159 | Complex |
| `_MakeStereoString` | `CoreChemistry` | 130 | Complex |
| `_FixRestoredStructureStereo` | `CoreChemistry` | 2696 | Complex |
| `_Copy2StereoBondOrAllene` | `CoreChemistry` | 140 | Complex |
| `_CopyLinearCTStereoToINChIStereo` | `CoreChemistry` | 172 | Complex |
| `_MarkAmbiguousStereo` | `CoreChemistry` | 149 | Complex |
| `_UnmarkAllUndefinedUnknownStereo` | `CoreChemistry` | 76 | Complex |
| `_CompareLinCtStereoDble` | `CoreChemistry` | 39 | Complex |
| `_CompareLinCtStereoCarb` | `CoreChemistry` | 35 | Complex |
| `_CompareLinCtStereo` | `CoreChemistry` | 24 | Medium |
| `_CompareLinCtStereoAtomToValues` | `CoreChemistry` | 14 | Medium |
| `_NextStereoParity2Test` | `CoreChemistry` | 56 | Complex |
| `_CompareLinCtStereoDoubleToValues` | `CoreChemistry` | 18 | Medium |
| `_SetUseAtomForStereo` | `CoreChemistry` | 37 | Complex |
| `_CompareInchiStereo` | `CoreChemistry` | 86 | Complex |
| `_CompareReversedStereoINChI` | `CoreChemistry` | 88 | Complex |
| `_CompareReversedStereoINChI2` | `CoreChemistry` | 431 | Complex |
| `_AddRadicalToMetal` | `CoreChemistry` | 37 | Complex |
| `_nNoMetalBondsValence` | `CoreChemistry` | 117 | Complex |
| `_AllInchiToStructure` | `CoreChemistry` | 233 | Complex |
| `_AddProtonAndIsoHBalanceToMobHStruct` | `CoreChemistry` | 247 | Complex |
| `_CompareAllOrigInchiToRevInChI` | `CoreChemistry` | 148 | Complex |
| `_CompareOneOrigInchiToRevInChI` | `CoreChemistry` | 175 | Complex |
| `_CompareAllDisconnectedOrigInchiToRevInChI` | `CoreChemistry` | 756 | Complex |
| `_CompareReversedStereoINChI3` | `CoreChemistry` | 450 | Complex |
| `_MolfileV3000ReadStereoCollection` | `CoreChemistry` | 96 | Complex |
| `_OutputAUXINFO_Stereo` | `CoreChemistry` | 127 | Complex |
| `_OutputAUXINFO_ChargesRadicalsAndUnusualValences` | `CoreChemistry` | 62 | Complex |
| `_InchiToOrigAtom` | `CoreChemistry` | 302 | Complex |
| `_AddOrRemoveExplOrImplH` | `CoreChemistry` | 246 | Complex |
| `_nBondsValenceInpAt` | `CoreChemistry` | 39 | Complex |
| `_SimpleRemoveAcidicProtons` | `CoreChemistry` | 186 | Complex |
| `_SimpleAddAcidicProtons` | `CoreChemistry` | 184 | Complex |
| `_HardRemoveAcidicProtons` | `CoreChemistry` | 262 | Complex |
| `_HardAddAcidicProtons` | `CoreChemistry` | 269 | Complex |
| `_RemoveNPProtonsAndAcidCharges` | `CoreChemistry` | 197 | Complex |
| `_MarkNonStereoAltBns` | `CoreChemistry` | 106 | Complex |
| `_RestoreRadicalsOnly` | `CoreChemistry` | 67 | Complex |
| `_AddRemoveProtonsRestr` | `CoreChemistry` | 796 | Complex |
| `_AddRemoveIsoProtonsRestr` | `CoreChemistry` | 155 | Complex |
| `_InchiTimeGet` | `CoreChemistry` | 11 | Medium |
| `_InchiTimeMsecDiff` | `CoreChemistry` | 36 | Complex |
| `_InchiTimeElapsed` | `CoreChemistry` | 19 | Medium |
| `_InchiTimeAddMsec` | `CoreChemistry` | 13 | Medium |
| `_bInchiTimeIsOver` | `CoreChemistry` | 24 | Medium |
| `_SetHalfStereoBondIllDefPariy` | `CoreChemistry` | 21 | Medium |
| `_RemoveHalfStereoBond` | `CoreChemistry` | 47 | Complex |
| `_SetOneStereoBondIllDefParity` | `CoreChemistry` | 49 | Complex |
| `_RemoveOneStereoBond` | `CoreChemistry` | 39 | Complex |
| `_RemoveOneStereoCenter` | `CoreChemistry` | 14 | Medium |
| `_UnmarkNonStereo` | `CoreChemistry` | 358 | Complex |
| `_FillSingleStereoDescriptors` | `CoreChemistry` | 290 | Complex |
| `_SwitchAtomStereoAndIsotopicStereo` | `CoreChemistry` | 57 | Complex |
| `_SetCtToIsotopicStereo` | `CoreChemistry` | 15 | Medium |
| `_SetCtToNonIsotopicStereo` | `CoreChemistry` | 17 | Medium |
| `_FillAllStereoDescriptors` | `CoreChemistry` | 66 | Complex |
| `_SetKnownStereoBondParities` | `CoreChemistry` | 480 | Complex |
| `_MarkKnownEqualStereoBondParities` | `CoreChemistry` | 308 | Complex |
| `_RemoveKnownNonStereoBondParities` | `CoreChemistry` | 180 | Complex |
| `_SetKnownStereoCenterParities` | `CoreChemistry` | 235 | Complex |
| `_RemoveKnownNonStereoCenterParities` | `CoreChemistry` | 254 | Complex |
| `_MarkKnownEqualStereoCenterParities` | `CoreChemistry` | 70 | Complex |
| `_InvertStereo` | `CoreChemistry` | 145 | Complex |
| `_FillOutStereoParities` | `CoreChemistry` | 100 | Complex |
| `_GetStereoNeighborPos` | `CoreChemistry` | 15 | Medium |
| `_GetStereoBondParity` | `CoreChemistry` | 107 | Complex |
| `_GetStereoCenterParity` | `CoreChemistry` | 70 | Complex |

## 2. 核心函数汇编

### `_FixRestoredStructureStereo`

- **符号原名**：`_FixRestoredStructureStereo` (2696 行, 来自 `CoreChemistry`)

```asm
000000000082195c	stp	d9, d8, [sp, #-0x70]!
0000000000821960	stp	x28, x27, [sp, #0x10]
0000000000821964	stp	x26, x25, [sp, #0x20]
0000000000821968	stp	x24, x23, [sp, #0x30]
000000000082196c	stp	x22, x21, [sp, #0x40]
0000000000821970	stp	x20, x19, [sp, #0x50]
0000000000821974	stp	x29, x30, [sp, #0x60]
0000000000821978	add	x29, sp, #0x60
000000000082197c	sub	sp, sp, #0xa00
0000000000821980	mov	x27, x7
0000000000821984	mov	x28, x6
0000000000821988	mov	x22, x5
000000000082198c	mov	x24, x3
0000000000821990	stp	x0, x1, [sp, #0x130]
0000000000821994	ldr	x25, [x29, #0x68]
0000000000821998	ldr	x26, [x29, #0x20]
000000000082199c	adrp	x8, 387 ; 0x9a4000
00000000008219a0	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000008219a4	ldr	x8, [x8]
00000000008219a8	stur	x8, [x29, #-0x70]
00000000008219ac	ldr	x8, [x25]
00000000008219b0	ldr	x21, [x8, #0x80]
00000000008219b4	cbz	x21, 0x8219c8
00000000008219b8	ldr	w9, [x21, #0x30]
00000000008219bc	ldr	w10, [x21]
00000000008219c0	cmn	w9, w10
00000000008219c4	b.ne	0x8219cc
00000000008219c8	ldr	x21, [x8, #0x78]
00000000008219cc	ldrb	w8, [x26, #0xc0]
00000000008219d0	cmp	w8, #0x1
00000000008219d4	b.eq	0x8219f0
00000000008219d8	ldr	x9, [x25, #0x8]
00000000008219dc	cbz	x9, 0x8219f0
00000000008219e0	ldr	w10, [x9, #0x14]
00000000008219e4	cbz	w10, 0x8219f0
00000000008219e8	ldr	w10, [x9, #0x90]
00000000008219ec	cbz	w10, 0x821af8
00000000008219f0	mov	x13, #0x0
00000000008219f4	ldr	x9, [x26, #0x108]
00000000008219f8	ldr	x12, [x9, #0x80]
00000000008219fc	cbz	x12, 0x821a10
0000000000821a00	ldr	w10, [x12, #0x30]
0000000000821a04	ldr	w11, [x12]
0000000000821a08	cmn	w10, w11
0000000000821a0c	b.ne	0x821a14
0000000000821a10	ldr	x12, [x9, #0x78]
0000000000821a14	ldr	w9, [x29, #0x8c]
0000000000821a18	str	w9, [sp, #0x15c]
0000000000821a1c	ldr	x20, [x29, #0x10]
0000000000821a20	cmp	w8, #0x1
0000000000821a24	stp	x13, x12, [sp, #0x140]
0000000000821a28	b.eq	0x821a44
0000000000821a2c	ldr	x8, [x26, #0x110]
0000000000821a30	cbz	x8, 0x821a44
0000000000821a34	ldr	w9, [x8, #0x14]
0000000000821a38	cbz	w9, 0x821a44
0000000000821a3c	ldr	w9, [x8, #0x90]
0000000000821a40	cbz	w9, 0x821b18
0000000000821a44	str	xzr, [sp, #0x150]
0000000000821a48	add	x0, sp, #0x1c8
0000000000821a4c	mov	w1, #-0x1
0000000000821a50	bl	_AllocEdgeList
0000000000821a54	add	x0, sp, #0x1b8
0000000000821a58	mov	w1, #-0x1
0000000000821a5c	bl	_AllocEdgeList
0000000000821a60	add	x0, sp, #0x1a8
0000000000821a64	mov	w1, #-0x1
0000000000821a68	bl	_AllocEdgeList
0000000000821a6c	add	x0, sp, #0x198
0000000000821a70	mov	w1, #-0x1
0000000000821a74	bl	_AllocEdgeList
0000000000821a78	add	x0, sp, #0x188
0000000000821a7c	mov	w1, #-0x1
0000000000821a80	bl	_AllocEdgeList
0000000000821a84	add	x0, sp, #0x178
0000000000821a88	mov	w1, #-0x1
0000000000821a8c	bl	_AllocEdgeList
0000000000821a90	sub	x19, x29, #0x90
0000000000821a94	sub	x0, x29, #0x90
0000000000821a98	mov	w1, #-0x1
0000000000821a9c	bl	_AllocEdgeList
0000000000821aa0	add	x23, x19, #0x10
0000000000821aa4	mov	x0, x23
0000000000821aa8	mov	w1, #-0x1
0000000000821aac	bl	_AllocEdgeList
0000000000821ab0	ldr	x0, [x26, #0x108]
0000000000821ab4	ldr	x1, [x25]
0000000000821ab8	ldr	x2, [x26, #0x118]
0000000000821abc	add	x5, sp, #0x1dc
0000000000821ac0	mov	x3, #0x0
0000000000821ac4	mov	x4, x24
0000000000821ac8	bl	_CompareReversedINChI2
0000000000821acc	tbnz	w0, #0x0, 0x8223b4
0000000000821ad0	ldr	w8, [sp, #0x1dc]
0000000000821ad4	cbz	w8, 0x821ae0
0000000000821ad8	mov	w26, #-0x1
0000000000821adc	b	0x8223b8
0000000000821ae0	ldrb	w8, [x26, #0xc0]
0000000000821ae4	stp	x0, x24, [sp, #0x108]
0000000000821ae8	cbz	w8, 0x821b44
0000000000821aec	mov	w24, #0x0
0000000000821af0	mov	w19, #0x0
0000000000821af4	b	0x821b8c
0000000000821af8	ldr	x13, [x9, #0x80]
0000000000821afc	cbz	x13, 0x821b10
0000000000821b00	ldr	w10, [x13, #0x30]
0000000000821b04	ldr	w11, [x13]
0000000000821b08	cmn	w10, w11
0000000000821b0c	b.ne	0x8219f4
0000000000821b10	ldr	x13, [x9, #0x78]
0000000000821b14	b	0x8219f4
0000000000821b18	ldr	x9, [x8, #0x80]
0000000000821b1c	str	x9, [sp, #0x150]
0000000000821b20	cbz	x9, 0x821b38
0000000000821b24	ldr	x10, [sp, #0x150]
0000000000821b28	ldr	w9, [x10, #0x30]
0000000000821b2c	ldr	w10, [x10]
0000000000821b30	cmn	w9, w10
0000000000821b34	b.ne	0x821a48
0000000000821b38	ldr	x8, [x8, #0x78]
0000000000821b3c	str	x8, [sp, #0x150]
0000000000821b40	b	0x821a48
0000000000821b44	ldr	x8, [x25, #0x8]
0000000000821b48	cbz	x8, 0x821b64
0000000000821b4c	ldr	w9, [x8, #0x14]
0000000000821b50	cbz	w9, 0x821b64
0000000000821b54	ldr	w8, [x8, #0x90]
0000000000821b58	cmp	w8, #0x0
0000000000821b5c	cset	w19, eq
0000000000821b60	b	0x821b68
0000000000821b64	mov	w19, #0x0
0000000000821b68	ldr	x8, [x26, #0x110]
0000000000821b6c	cbz	x8, 0x821b88
0000000000821b70	ldr	w9, [x8, #0x14]
0000000000821b74	cbz	w9, 0x821b88
0000000000821b78	ldr	w8, [x8, #0x90]
0000000000821b7c	cmp	w8, #0x0
0000000000821b80	cset	w24, eq
0000000000821b84	b	0x821b8c
0000000000821b88	mov	w24, #0x0
0000000000821b8c	mov	x0, x22
0000000000821b90	mov	w1, #0x3f8
0000000000821b94	bl	0x889454 ; symbol stub for: _bzero
0000000000821b98	orr	w8, w24, w19
0000000000821b9c	cmp	w8, #0x0
0000000000821ba0	cset	w9, ne
0000000000821ba4	str	w9, [sp, #0xec]
0000000000821ba8	cbz	w8, 0x821bd8
0000000000821bac	add	x8, x26, w24, uxtw #3
0000000000821bb0	ldr	x0, [x8, #0x108]
0000000000821bb4	ldr	x1, [x25, w19, uxtw #3]
0000000000821bb8	ldr	x2, [x8, #0x118]
0000000000821bbc	add	x5, sp, #0x1dc
0000000000821bc0	mov	x3, #0x0
0000000000821bc4	mov	x4, x22
0000000000821bc8	bl	_CompareReversedINChI2
0000000000821bcc	ldr	w8, [sp, #0x1dc]
0000000000821bd0	cbnz	w8, 0x821ad8
0000000000821bd4	b	0x821bdc
0000000000821bd8	mov	x0, #0x0
0000000000821bdc	ldr	x8, [sp, #0x108]
0000000000821be0	orr	w8, w8, w0
0000000000821be4	tst	x8, #0x7c000000
0000000000821be8	b.ne	0x821bf4
0000000000821bec	mov	w26, #0x0
0000000000821bf0	b	0x8223b8
0000000000821bf4	stp	x0, x22, [sp, #0xd8]
0000000000821bf8	stp	w24, w19, [sp, #0x98]
0000000000821bfc	stp	x28, x27, [sp, #0xb0]
0000000000821c00	str	x25, [sp, #0xa8]
0000000000821c04	ldr	x10, [x29, #0x30]
0000000000821c08	stp	x26, x23, [sp, #0x118]
0000000000821c0c	ldr	w9, [x26, #0x98]
0000000000821c10	cmp	w9, #0x1
0000000000821c14	str	x10, [sp, #0x100]
0000000000821c18	b.lt	0x821cd8
0000000000821c1c	mov	x19, #0x0
0000000000821c20	mov	w11, #0xb0
0000000000821c24	mov	w25, #0x1c
0000000000821c28	madd	x22, x19, x11, x10
0000000000821c2c	ldrsb	w8, [x22, #0x5c]!
0000000000821c30	cmp	w8, #0x1
0000000000821c34	b.lt	0x821cb4
0000000000821c38	mov	x24, #0x0
0000000000821c3c	ldr	x9, [x20, #0x50]
0000000000821c40	mov	w10, #0x28
0000000000821c44	madd	x9, x19, x10, x9
0000000000821c48	add	x23, x9, #0x20
0000000000821c4c	ldr	x9, [x20, #0x58]
0000000000821c50	ldr	x10, [x23]
0000000000821c54	ldr	w27, [x10, x24, lsl #2]
0000000000821c58	smaddl	x28, w27, w25, x9
0000000000821c5c	ldrh	w10, [x28]
0000000000821c60	cmp	x24, x10
0000000000821c64	b.ne	0x821c98
0000000000821c68	sxtw	x10, w27
0000000000821c6c	smaddl	x9, w10, w25, x9
0000000000821c70	ldrsb	w9, [x9, #0x19]
0000000000821c74	ldr	w10, [sp, #0x15c]
0000000000821c78	tst	w9, w10
0000000000821c7c	b.eq	0x821c98
0000000000821c80	add	x0, sp, #0x188
0000000000821c84	mov	x1, x27
0000000000821c88	mov	w2, #0x40
0000000000821c8c	bl	_AddToEdgeList
0000000000821c90	cbnz	w0, 0x821cc4
0000000000821c94	ldrb	w8, [x22]
0000000000821c98	add	x24, x24, #0x1
0000000000821c9c	cmp	x24, w8, sxtb
0000000000821ca0	b.lt	0x821c4c
0000000000821ca4	ldp	x8, x23, [sp, #0x118]
0000000000821ca8	ldr	w9, [x8, #0x98]
0000000000821cac	ldr	x10, [sp, #0x100]
0000000000821cb0	mov	w11, #0xb0
0000000000821cb4	add	x19, x19, #0x1
0000000000821cb8	cmp	x19, w9, sxtw
0000000000821cbc	b.lt	0x821c28
0000000000821cc0	b	0x821cd8
0000000000821cc4	mov	x26, x0
0000000000821cc8	mov	x0, x28
0000000000821ccc	bl	0x889574 ; symbol stub for: _free
0000000000821cd0	ldr	x23, [sp, #0x120]
0000000000821cd4	b	0x8223b8
0000000000821cd8	ldr	x8, [x29, #0x28]
0000000000821cdc	str	x8, [sp, #0x80]
0000000000821ce0	ldr	x8, [x29, #0x18]
0000000000821ce4	str	x8, [sp, #0xf0]
0000000000821ce8	ldr	x8, [x29, #0x60]
0000000000821cec	str	x8, [sp, #0x78]
0000000000821cf0	ldr	x8, [x29, #0x58]
0000000000821cf4	str	x8, [sp, #0x70]
0000000000821cf8	ldp	x24, x8, [x29, #0x48]
0000000000821cfc	str	x8, [sp, #0x68]
0000000000821d00	ldr	x8, [x29, #0x40]
0000000000821d04	str	x8, [sp, #0xf8]
0000000000821d08	ldr	x8, [x29, #0x38]
0000000000821d0c	str	x8, [sp, #0x60]
0000000000821d10	ldr	x9, [sp, #0x108]
0000000000821d14	tbnz	w9, #0x1e, 0x821d28
0000000000821d18	mov	w26, #0x0
0000000000821d1c	ldr	x22, [sp, #0xe0]
0000000000821d20	tbz	w9, #0x1e, 0x8221fc
0000000000821d24	b	0x82246c
0000000000821d28	ldp	x8, x22, [sp, #0xd8]
0000000000821d2c	ldr	w25, [sp, #0x15c]
0000000000821d30	cbz	x8, 0x821d44
0000000000821d34	tbnz	w8, #0x1e, 0x821d44
0000000000821d38	mov	w26, #0x0
0000000000821d3c	tbz	w9, #0x1e, 0x8221fc
0000000000821d40	b	0x82246c
```

### `_InchiToInpAtom`

- **符号原名**：`_InchiToInpAtom` (1765 行, 来自 `CoreChemistry`)

```asm
00000000007dbdd0	sub	sp, sp, #0x1e0
00000000007dbdd4	stp	d9, d8, [sp, #0x170]
00000000007dbdd8	stp	x28, x27, [sp, #0x180]
00000000007dbddc	stp	x26, x25, [sp, #0x190]
00000000007dbde0	stp	x24, x23, [sp, #0x1a0]
00000000007dbde4	stp	x22, x21, [sp, #0x1b0]
00000000007dbde8	stp	x20, x19, [sp, #0x1c0]
00000000007dbdec	stp	x29, x30, [sp, #0x1d0]
00000000007dbdf0	add	x29, sp, #0x1d0
00000000007dbdf4	mov	x23, x7
00000000007dbdf8	mov	x22, x6
00000000007dbdfc	mov	x28, x5
00000000007dbe00	mov	x20, x4
00000000007dbe04	mov	x21, x3
00000000007dbe08	mov	x27, x2
00000000007dbe0c	mov	x19, x1
00000000007dbe10	mov	x24, x0
00000000007dbe14	ldr	x25, [x29, #0x10]
00000000007dbe18	adrp	x8, 457 ; 0x9a4000
00000000007dbe1c	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000007dbe20	ldr	x8, [x8]
00000000007dbe24	stur	x8, [x29, #-0x70]
00000000007dbe28	adrp	x26, 535 ; 0x9f2000
00000000007dbe2c	ldr	w8, [x26, #0xb84]
00000000007dbe30	cbnz	w8, 0x7dbe54
00000000007dbe34	adrp	x0, 535 ; 0x9f2000
00000000007dbe38	add	x0, x0, #0xb44
00000000007dbe3c	adrp	x3, 376 ; 0x953000
00000000007dbe40	add	x3, x3, #0x3ff ; literal pool for: "AuxInfo="
00000000007dbe44	mov	w1, #0x0
00000000007dbe48	mov	w2, #0x40
00000000007dbe4c	bl	0x889394 ; symbol stub for: ___sprintf_chk
00000000007dbe50	str	w0, [x26, #0xb84]
00000000007dbe54	cbz	x28, 0x7dbe84
00000000007dbe58	cbz	w22, 0x7dbe70
00000000007dbe5c	ldr	x0, [x28]
00000000007dbe60	cbz	x0, 0x7dbe70
00000000007dbe64	mov	w8, #0xb0
00000000007dbe68	smull	x1, w22, w8
00000000007dbe6c	bl	0x889454 ; symbol stub for: _bzero
00000000007dbe70	cbz	x19, 0x7dbe84
00000000007dbe74	ldr	x0, [x19]
00000000007dbe78	cbz	x0, 0x7dbe84
00000000007dbe7c	bl	0x889574 ; symbol stub for: _free
00000000007dbe80	str	xzr, [x19]
00000000007dbe84	str	w22, [sp, #0xe0]
00000000007dbe88	mov	w22, #0x0
00000000007dbe8c	stur	xzr, [x29, #-0xc0]
00000000007dbe90	str	wzr, [x25]
00000000007dbe94	str	wzr, [x23]
00000000007dbe98	cmp	w20, #0x4
00000000007dbe9c	b.ne	0x7dc5c0
00000000007dbea0	str	x28, [sp, #0xc0]
00000000007dbea4	str	w27, [sp, #0xa0]
00000000007dbea8	stp	x25, x23, [sp, #0x80]
00000000007dbeac	str	w21, [sp, #0x94]
00000000007dbeb0	str	x19, [sp, #0x98]
00000000007dbeb4	ldr	x8, [x29, #0x38]
00000000007dbeb8	str	x8, [sp, #0xd8]
00000000007dbebc	stur	wzr, [x29, #-0xc4]
00000000007dbec0	sub	x8, x29, #0xd0
00000000007dbec4	add	x3, x8, #0x8
00000000007dbec8	adrp	x25, 539 ; 0x9f6000
00000000007dbecc	add	x25, x25, #0x200
00000000007dbed0	mov	x0, x25
00000000007dbed4	mov	w1, #0x3ffff
00000000007dbed8	mov	x2, x24
00000000007dbedc	stur	x3, [x29, #-0xe0]
00000000007dbee0	bl	_inchi_ios_getsTab
00000000007dbee4	cmp	w0, #0x1
00000000007dbee8	b.lt	0x7dbfa0
00000000007dbeec	mov	x21, x0
00000000007dbef0	ldr	x8, [x29, #0x40]
00000000007dbef4	str	x8, [sp, #0x78]
00000000007dbef8	ldr	x8, [x29, #0x30]
00000000007dbefc	str	x8, [sp, #0x68]
00000000007dbf00	ldp	x23, x22, [x29, #0x20]
00000000007dbf04	mov	x20, #0x7453
00000000007dbf08	movk	x20, #0x7572, lsl #16
00000000007dbf0c	movk	x20, #0x7463, lsl #32
00000000007dbf10	movk	x20, #0x7275, lsl #48
00000000007dbf14	mov	w19, #0x3a65
00000000007dbf18	adrp	x28, 535 ; 0x9f2000
00000000007dbf1c	add	x28, x28, #0xb44
00000000007dbf20	ldr	x27, [x29, #0x18]
00000000007dbf24	stur	x24, [x29, #-0xd8]
00000000007dbf28	ldur	w8, [x29, #-0xc8]
00000000007dbf2c	cbnz	w8, 0x7dbf48
00000000007dbf30	ldr	x8, [x25]
00000000007dbf34	eor	x8, x8, x20
00000000007dbf38	ldrh	w9, [x25, #0x8]
00000000007dbf3c	eor	x9, x9, x19
00000000007dbf40	orr	x8, x8, x9
00000000007dbf44	cbz	x8, 0x7dbf80
00000000007dbf48	ldrsw	x24, [x26, #0xb84]
00000000007dbf4c	mov	x0, x25
00000000007dbf50	mov	x1, x28
00000000007dbf54	mov	x2, x24
00000000007dbf58	bl	0x88967c ; symbol stub for: _memcmp
00000000007dbf5c	cbz	w0, 0x7dbfc8
00000000007dbf60	mov	x0, x25
00000000007dbf64	mov	w1, #0x3ffff
00000000007dbf68	ldp	x3, x2, [x29, #-0xe0]
00000000007dbf6c	bl	_inchi_ios_getsTab
00000000007dbf70	mov	x21, x0
00000000007dbf74	cmp	w0, #0x0
00000000007dbf78	b.gt	0x7dbf28
00000000007dbf7c	b	0x7dbfa0
00000000007dbf80	sub	x5, x29, #0xd0
00000000007dbf84	mov	x0, x25
00000000007dbf88	mov	x1, x27
00000000007dbf8c	mov	x2, x23
00000000007dbf90	mov	x3, x22
00000000007dbf94	mov	w4, #0xa
00000000007dbf98	bl	_find_and_interpret_structure_header
00000000007dbf9c	b	0x7dbf60
00000000007dbfa0	ldr	x9, [sp, #0xd8]
00000000007dbfa4	ldr	w8, [x9]
00000000007dbfa8	cmp	w8, #0x28
00000000007dbfac	b.ne	0x7dbfb8
00000000007dbfb0	mov	w22, #0x0
00000000007dbfb4	b	0x7dc5c0
00000000007dbfb8	mov	w22, #0x0
00000000007dbfbc	mov	w8, #0xb
00000000007dbfc0	str	w8, [x9]
00000000007dbfc4	b	0x7dc5c0
00000000007dbfc8	stur	w21, [x29, #-0xa8]
00000000007dbfcc	adrp	x21, 539 ; 0x9f6000
00000000007dbfd0	add	x21, x21, #0x200
00000000007dbfd4	adrp	x1, 376 ; 0x953000
00000000007dbfd8	add	x1, x1, #0xcbb ; literal pool for: "/Z:"
00000000007dbfdc	mov	x0, x21
00000000007dbfe0	bl	0x889bf8 ; symbol stub for: _strstr
00000000007dbfe4	cbz	x0, 0x7dc010
00000000007dbfe8	mov	w8, #0x28
00000000007dbfec	ldr	x9, [sp, #0xd8]
00000000007dbff0	str	w8, [x9]
00000000007dbff4	adrp	x1, 376 ; 0x953000
00000000007dbff8	add	x1, x1, #0xcbf ; literal pool for: "Reading polymer AuxInfo is not supported yet"
00000000007dbffc	ldr	x0, [sp, #0x78]
00000000007dc000	bl	_AddErrorMessage
00000000007dc004	mov	w22, #-0x1
00000000007dc008	ldur	x26, [x29, #-0xe0]
00000000007dc00c	b	0x7dc588
00000000007dc010	ldur	w8, [x29, #-0xc4]
00000000007dc014	ldur	x26, [x29, #-0xe0]
00000000007dc018	cbnz	w8, 0x7dc038
00000000007dc01c	stur	xzr, [x29, #-0xd0]
00000000007dc020	cbz	x22, 0x7dc028
00000000007dc024	str	xzr, [x22]
00000000007dc028	cbz	x27, 0x7dc030
00000000007dc02c	strb	wzr, [x27]
00000000007dc030	cbz	x23, 0x7dc038
00000000007dc034	strb	wzr, [x23]
00000000007dc038	stur	wzr, [x29, #-0xc4]
00000000007dc03c	add	x0, x21, x24
00000000007dc040	mov	w1, #0x2f
00000000007dc044	bl	0x889b50 ; symbol stub for: _strchr
00000000007dc048	cbz	x0, 0x7dc068
00000000007dc04c	ldrb	w8, [x0, #0x1]
00000000007dc050	cmp	w8, #0x2f
00000000007dc054	b.ne	0x7dc068
00000000007dc058	ldrb	w8, [x0, #0x2]
00000000007dc05c	cmp	w8, #0x0
00000000007dc060	ccmp	w8, #0xa, #0x4, ne
00000000007dc064	b.eq	0x7dc584
00000000007dc068	adrp	x2, 401 ; 0x96d000
00000000007dc06c	add	x2, x2, #0xcdb
00000000007dc070	adrp	x4, 538 ; 0x9f6000
00000000007dc074	add	x4, x4, #0x200
00000000007dc078	sub	x7, x29, #0xa8
00000000007dc07c	ldur	x0, [x29, #-0xd8]
00000000007dc080	mov	x1, x26
00000000007dc084	mov	w3, #0x4
00000000007dc088	mov	w5, #0x40000
00000000007dc08c	mov	x6, x4
00000000007dc090	bl	_FindToken
00000000007dc094	cbz	x0, 0x7dc4f8
00000000007dc098	mov	x22, x0
00000000007dc09c	mov	w1, #0x2f
00000000007dc0a0	bl	0x889b50 ; symbol stub for: _strchr
00000000007dc0a4	mov	x24, #0x0
00000000007dc0a8	mov	x27, #0x0
00000000007dc0ac	str	xzr, [sp, #0x70]
00000000007dc0b0	stp	xzr, xzr, [sp, #0x58]
00000000007dc0b4	mov	x21, #0x0
00000000007dc0b8	mov	w20, #0x0
00000000007dc0bc	stur	x0, [x29, #-0xb8]
00000000007dc0c0	cmp	x0, #0x0
00000000007dc0c4	ldur	w8, [x29, #-0xc8]
00000000007dc0c8	ccmp	w8, #0x0, #0x4, eq
00000000007dc0cc	cset	w8, eq
00000000007dc0d0	stur	w8, [x29, #-0xa4]
00000000007dc0d4	mov	w9, #0xb0
00000000007dc0d8	ldr	w8, [sp, #0xe0]
00000000007dc0dc	smull	x8, w8, w9
00000000007dc0e0	str	x8, [sp, #0x50]
00000000007dc0e4	mov	w8, #0x5f
00000000007dc0e8	str	x8, [sp, #0xa8]
00000000007dc0ec	adrp	x28, 375 ; 0x953000
00000000007dc0f0	add	x28, x28, #0xcb7 ; literal pool for: "hdt"
00000000007dc0f4	mov	w25, #0x1
00000000007dc0f8	sub	x8, x29, #0xa8
00000000007dc0fc	str	x8, [sp]
00000000007dc100	sub	x2, x29, #0xa4
00000000007dc104	sub	x3, x29, #0xb8
00000000007dc108	ldur	x0, [x29, #-0xd8]
00000000007dc10c	mov	x1, x26
00000000007dc110	adrp	x4, 538 ; 0x9f6000
00000000007dc114	add	x4, x4, #0x200
00000000007dc118	mov	w5, #0x40000
00000000007dc11c	mov	w6, #0x7fff
00000000007dc120	mov	x7, x22
00000000007dc124	bl	_LoadLine
00000000007dc128	mov	x23, x0
00000000007dc12c	cbnz	x24, 0x7dc20c
00000000007dc130	sub	x1, x29, #0xb0
00000000007dc134	mov	x0, x23
00000000007dc138	mov	w2, #0xa
00000000007dc13c	bl	0x889c1c ; symbol stub for: _strtol
00000000007dc140	mov	w22, #0x0
00000000007dc144	cbz	w0, 0x7dc588
00000000007dc148	ldur	x23, [x29, #-0xb0]
00000000007dc14c	cbz	x23, 0x7dc588
00000000007dc150	ldrsb	w8, [x23]
00000000007dc154	cbz	w8, 0x7dc584
00000000007dc158	mov	x20, x0
00000000007dc15c	cmp	w8, #0x6e
00000000007dc160	b.eq	0x7dc184
00000000007dc164	cmp	w8, #0x63
00000000007dc168	ldr	w9, [sp, #0xe0]
00000000007dc16c	b.ne	0x7dc198
00000000007dc170	ldr	x8, [sp, #0x60]
00000000007dc174	orr	x8, x8, #0x1
00000000007dc178	str	x8, [sp, #0x60]
00000000007dc17c	add	x23, x23, #0x1
00000000007dc180	b	0x7dc198
00000000007dc184	ldr	x8, [sp, #0x60]
00000000007dc188	orr	x8, x8, #0x2
00000000007dc18c	str	x8, [sp, #0x60]
00000000007dc190	add	x23, x23, #0x1
00000000007dc194	ldr	w9, [sp, #0xe0]
00000000007dc198	ldr	x8, [sp, #0xc0]
00000000007dc19c	cbz	x8, 0x7dc1e0
00000000007dc1a0	ldr	x8, [sp, #0xc0]
00000000007dc1a4	ldr	x0, [x8]
00000000007dc1a8	cbz	x0, 0x7dc1e0
00000000007dc1ac	cmp	w20, w9
00000000007dc1b0	b.le	0x7dc1c4
00000000007dc1b4	bl	0x889574 ; symbol stub for: _free
```

### `SetBondStereoCisTrans(StereoObj const&, LigandNode*, ccStereoCIP const&, bool, bool)`

- **符号原名**：`__ZL21SetBondStereoCisTransRK9StereoObjP10LigandNodeRK11ccStereoCIPbb` (1712 行, 来自 `CoreChemistry`)

```asm
000000000000e254	stp	x28, x27, [sp, #-0x60]!
000000000000e258	stp	x26, x25, [sp, #0x10]
000000000000e25c	stp	x24, x23, [sp, #0x20]
000000000000e260	stp	x22, x21, [sp, #0x30]
000000000000e264	stp	x20, x19, [sp, #0x40]
000000000000e268	stp	x29, x30, [sp, #0x50]
000000000000e26c	add	x29, sp, #0x50
000000000000e270	sub	sp, sp, #0x2f0
000000000000e274	str	w4, [sp, #0xc]
000000000000e278	str	w3, [sp, #0x4]
000000000000e27c	mov	x21, x2
000000000000e280	mov	x19, x1
000000000000e284	mov	x20, #0x0
000000000000e288	add	x9, x1, #0x48
000000000000e28c	sub	x8, x29, #0x70
000000000000e290	add	x8, x8, #0x10
000000000000e294	stp	x0, x8, [sp, #0x20]
000000000000e298	sub	x8, x29, #0xa0
000000000000e29c	add	x10, x8, #0x10
000000000000e2a0	sub	x8, x29, #0x88
000000000000e2a4	add	x8, x8, #0x10
000000000000e2a8	stp	x8, x9, [sp, #0x30]
000000000000e2ac	add	x8, x0, #0x30
000000000000e2b0	stp	x8, x10, [sp, #0x10]
000000000000e2b4	mov	x22, #0x7ffffffffffffffc
000000000000e2b8	mov	x26, #0x3fffffffffffffff
000000000000e2bc	ldr	x0, [sp, #0x38]
000000000000e2c0	mov	w1, #0x0
000000000000e2c4	bl	__ZNK10ccMolecule11GetRingInfoEN10ccRingInfo14PerceptionTypeE
000000000000e2c8	mov	x23, x0
000000000000e2cc	ldr	w0, [x0, #0x64c]
000000000000e2d0	tbz	w0, #0x1f, 0xe2e0
000000000000e2d4	add	x0, x23, #0x5f8
000000000000e2d8	bl	__ZNK5ccSet14CountTotalBitsEv
000000000000e2dc	str	w0, [x23, #0x64c]
000000000000e2e0	cmp	x20, w0, sxtw
000000000000e2e4	b.ge	0xef78
000000000000e2e8	ldr	x0, [sp, #0x38]
000000000000e2ec	mov	w1, #0x0
000000000000e2f0	bl	__ZNK10ccMolecule11GetRingInfoEN10ccRingInfo14PerceptionTypeE
000000000000e2f4	ldr	x8, [x0, #0x420]
000000000000e2f8	ldr	x1, [x8, x20, lsl #3]
000000000000e2fc	add	x0, sp, #0x70
000000000000e300	bl	__ZN5ccSetC1ERKS_
000000000000e304	stp	xzr, xzr, [x29, #-0x70]
000000000000e308	stur	xzr, [x29, #-0x60]
000000000000e30c	stp	xzr, xzr, [x29, #-0x88]
000000000000e310	stur	xzr, [x29, #-0x78]
000000000000e314	stp	xzr, xzr, [x29, #-0xa0]
000000000000e318	stur	xzr, [x29, #-0x90]
000000000000e31c	add	x0, sp, #0x70
000000000000e320	mov	w1, #-0x1
000000000000e324	bl	__ZNK5ccSet7NextMemEi
000000000000e328	mov	x23, x0
000000000000e32c	cmn	w23, #0x1
000000000000e330	b.eq	0xe660
000000000000e334	mov	x0, x19
000000000000e338	mov	x1, x23
000000000000e33c	bl	__ZNK8nomToken13HasAtomStereoEi
000000000000e340	tbz	w0, #0x0, 0xe43c
000000000000e344	mov	x0, x19
000000000000e348	mov	x1, x23
000000000000e34c	bl	__ZNK8nomToken13HasAtomStereoEi
000000000000e350	tbnz	w0, #0x0, 0xe368
000000000000e354	mov	x0, x21
000000000000e358	mov	x1, x23
000000000000e35c	mov	w2, #0x1
000000000000e360	bl	__ZNK11ccStereoCIP13GetAtomStereoEib
000000000000e364	cbz	w0, 0xe4e0
000000000000e368	mov	x0, x19
000000000000e36c	mov	x1, x23
000000000000e370	bl	__ZNK8nomToken13HasAtomStereoEi
000000000000e374	cbz	w0, 0xe3bc
000000000000e378	mov	x0, x21
000000000000e37c	mov	x1, x23
000000000000e380	mov	w2, #0x1
000000000000e384	bl	__ZNK11ccStereoCIP13GetAtomStereoEib
000000000000e388	cmp	w0, #0xa
000000000000e38c	b.eq	0xe484
000000000000e390	mov	x0, x21
000000000000e394	mov	x1, x23
000000000000e398	mov	w2, #0x1
000000000000e39c	bl	__ZNK11ccStereoCIP13GetAtomStereoEib
000000000000e3a0	cmp	w0, #0xb
000000000000e3a4	b.eq	0xe484
000000000000e3a8	mov	x0, x21
000000000000e3ac	mov	x1, x23
000000000000e3b0	mov	w2, #0x1
000000000000e3b4	bl	__ZNK11ccStereoCIP13GetAtomStereoEib
000000000000e3b8	cbz	w0, 0xe484
000000000000e3bc	mov	x0, x21
000000000000e3c0	mov	x1, x23
000000000000e3c4	mov	w2, #0x1
000000000000e3c8	bl	__ZNK11ccStereoCIP13GetAtomStereoEib
000000000000e3cc	cmp	w0, #0x2
000000000000e3d0	b.eq	0xe3ec
000000000000e3d4	mov	x0, x21
000000000000e3d8	mov	x1, x23
000000000000e3dc	mov	w2, #0x1
000000000000e3e0	bl	__ZNK11ccStereoCIP13GetAtomStereoEib
000000000000e3e4	cmp	w0, #0x3
000000000000e3e8	b.ne	0xe614
000000000000e3ec	ldp	x9, x8, [x29, #-0x80]
000000000000e3f0	cmp	x9, x8
000000000000e3f4	b.ne	0xe490
000000000000e3f8	ldur	x0, [x29, #-0x88]
000000000000e3fc	sub	x8, x9, x0
000000000000e400	asr	x24, x8, #2
000000000000e404	add	x10, x24, #0x1
000000000000e408	lsr	x11, x10, #62
000000000000e40c	cbnz	x11, 0xfa98
000000000000e410	asr	x11, x8, #1
000000000000e414	cmp	x11, x10
000000000000e418	csel	x10, x11, x10, hi
000000000000e41c	cmp	x8, x22
000000000000e420	csel	x1, x10, x26, lo
000000000000e424	cbz	x1, 0xe5b8
000000000000e428	ldr	x0, [sp, #0x30]
000000000000e42c	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIiEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
000000000000e430	mov	x8, x0
000000000000e434	ldp	x0, x9, [x29, #-0x88]
000000000000e438	b	0xe5bc
000000000000e43c	mov	x0, x21
000000000000e440	mov	x1, x23
000000000000e444	mov	w2, #0x1
000000000000e448	bl	__ZNK11ccStereoCIP13GetAtomStereoEib
000000000000e44c	cmp	w0, #0xa
000000000000e450	b.eq	0xe46c
000000000000e454	mov	x0, x21
000000000000e458	mov	x1, x23
000000000000e45c	mov	w2, #0x1
000000000000e460	bl	__ZNK11ccStereoCIP13GetAtomStereoEib
000000000000e464	cmp	w0, #0xb
000000000000e468	b.ne	0xe344
000000000000e46c	ldp	x9, x8, [x29, #-0x68]
000000000000e470	cmp	x9, x8
000000000000e474	b.eq	0xe49c
000000000000e478	str	w23, [x9], #0x4
000000000000e47c	stur	x9, [x29, #-0x68]
000000000000e480	b	0xe614
000000000000e484	ldp	x9, x8, [x29, #-0x80]
000000000000e488	cmp	x9, x8
000000000000e48c	b.eq	0xe4f8
000000000000e490	str	w23, [x9], #0x4
000000000000e494	stur	x9, [x29, #-0x80]
000000000000e498	b	0xe614
000000000000e49c	ldur	x0, [x29, #-0x70]
000000000000e4a0	sub	x8, x9, x0
000000000000e4a4	asr	x24, x8, #2
000000000000e4a8	add	x10, x24, #0x1
000000000000e4ac	lsr	x11, x10, #62
000000000000e4b0	cbnz	x11, 0xfaa0
000000000000e4b4	asr	x11, x8, #1
000000000000e4b8	cmp	x11, x10
000000000000e4bc	csel	x10, x11, x10, hi
000000000000e4c0	cmp	x8, x22
000000000000e4c4	csel	x1, x10, x26, lo
000000000000e4c8	cbz	x1, 0xe53c
000000000000e4cc	ldr	x0, [sp, #0x28]
000000000000e4d0	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIiEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
000000000000e4d4	mov	x8, x0
000000000000e4d8	ldp	x0, x9, [x29, #-0x70]
000000000000e4dc	b	0xe540
000000000000e4e0	ldp	x9, x8, [x29, #-0x98]
000000000000e4e4	cmp	x9, x8
000000000000e4e8	b.eq	0xe574
000000000000e4ec	str	w23, [x9], #0x4
000000000000e4f0	stur	x9, [x29, #-0x98]
000000000000e4f4	b	0xe614
000000000000e4f8	ldur	x0, [x29, #-0x88]
000000000000e4fc	sub	x8, x9, x0
000000000000e500	asr	x24, x8, #2
000000000000e504	add	x10, x24, #0x1
000000000000e508	lsr	x11, x10, #62
000000000000e50c	cbnz	x11, 0xfa98
000000000000e510	asr	x11, x8, #1
000000000000e514	cmp	x11, x10
000000000000e518	csel	x10, x11, x10, hi
000000000000e51c	cmp	x8, x22
000000000000e520	csel	x1, x10, x26, lo
000000000000e524	cbz	x1, 0xe5dc
000000000000e528	ldr	x0, [sp, #0x30]
000000000000e52c	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIiEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
000000000000e530	mov	x8, x0
000000000000e534	ldp	x0, x9, [x29, #-0x88]
000000000000e538	b	0xe5e0
000000000000e53c	mov	x8, #0x0
000000000000e540	add	x10, x8, x24, lsl #2
000000000000e544	mov	x11, x10
000000000000e548	str	w23, [x11], #0x4
000000000000e54c	b	0xe558
000000000000e550	ldr	w12, [x9, #-0x4]!
000000000000e554	str	w12, [x10, #-0x4]!
000000000000e558	cmp	x9, x0
000000000000e55c	b.ne	0xe550
000000000000e560	add	x8, x8, x1, lsl #2
000000000000e564	stp	x10, x11, [x29, #-0x70]
000000000000e568	stur	x8, [x29, #-0x60]
000000000000e56c	cbnz	x0, 0xe610
000000000000e570	b	0xe614
000000000000e574	ldur	x0, [x29, #-0xa0]
000000000000e578	sub	x8, x9, x0
000000000000e57c	asr	x24, x8, #2
000000000000e580	add	x10, x24, #0x1
000000000000e584	lsr	x11, x10, #62
000000000000e588	cbnz	x11, 0xfab0
000000000000e58c	asr	x11, x8, #1
000000000000e590	cmp	x11, x10
000000000000e594	csel	x10, x11, x10, hi
000000000000e598	cmp	x8, x22
000000000000e59c	csel	x1, x10, x26, lo
000000000000e5a0	cbz	x1, 0xe628
000000000000e5a4	ldr	x0, [sp, #0x18]
000000000000e5a8	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIiEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
000000000000e5ac	mov	x8, x0
000000000000e5b0	ldp	x0, x9, [x29, #-0xa0]
000000000000e5b4	b	0xe62c
000000000000e5b8	mov	x8, #0x0
000000000000e5bc	add	x10, x8, x24, lsl #2
000000000000e5c0	mov	x11, x10
000000000000e5c4	str	w23, [x11], #0x4
000000000000e5c8	cmp	x9, x0
000000000000e5cc	b.eq	0xe600
000000000000e5d0	ldr	w12, [x9, #-0x4]!
000000000000e5d4	str	w12, [x10, #-0x4]!
000000000000e5d8	b	0xe5c8
000000000000e5dc	mov	x8, #0x0
000000000000e5e0	add	x10, x8, x24, lsl #2
000000000000e5e4	mov	x11, x10
000000000000e5e8	str	w23, [x11], #0x4
000000000000e5ec	cmp	x9, x0
000000000000e5f0	b.eq	0xe600
000000000000e5f4	ldr	w12, [x9, #-0x4]!
000000000000e5f8	str	w12, [x10, #-0x4]!
000000000000e5fc	b	0xe5ec
000000000000e600	add	x8, x8, x1, lsl #2
000000000000e604	stp	x10, x11, [x29, #-0x88]
000000000000e608	stur	x8, [x29, #-0x78]
000000000000e60c	cbz	x0, 0xe614
000000000000e610	bl	0x889280 ; symbol stub for: __ZdlPv
000000000000e614	add	x0, sp, #0x70
000000000000e618	mov	x1, x23
000000000000e61c	bl	__ZNK5ccSet7NextMemEi
000000000000e620	mov	x23, x0
000000000000e624	b	0xe32c
000000000000e628	mov	x8, #0x0
000000000000e62c	add	x10, x8, x24, lsl #2
000000000000e630	mov	x11, x10
000000000000e634	str	w23, [x11], #0x4
000000000000e638	cmp	x9, x0
```

### `SetAtomStereoRS(StereoObj const&, LigandNode*, ccStereoCIP const&, bool, bool)`

- **符号原名**：`__ZL15SetAtomStereoRSRK9StereoObjP10LigandNodeRK11ccStereoCIPbb` (1572 行, 来自 `CoreChemistry`)

```asm
000000000000bde0	sub	sp, sp, #0x160
000000000000bde4	stp	x28, x27, [sp, #0x100]
000000000000bde8	stp	x26, x25, [sp, #0x110]
000000000000bdec	stp	x24, x23, [sp, #0x120]
000000000000bdf0	stp	x22, x21, [sp, #0x130]
000000000000bdf4	stp	x20, x19, [sp, #0x140]
000000000000bdf8	stp	x29, x30, [sp, #0x150]
000000000000bdfc	add	x29, sp, #0x150
000000000000be00	str	w4, [sp, #0xc]
000000000000be04	mov	x22, x2
000000000000be08	mov	x19, x1
000000000000be0c	mov	x23, x0
000000000000be10	ldr	w28, [x0, #0x4c]
000000000000be14	stur	w28, [x29, #-0x5c]
000000000000be18	str	w3, [sp, #0x1c]
000000000000be1c	cbz	w3, 0xbe4c
000000000000be20	cmn	w28, #0x1
000000000000be24	b.eq	0xbe4c
000000000000be28	mov	x0, x22
000000000000be2c	mov	x1, x28
000000000000be30	mov	w2, #0x1
000000000000be34	bl	__ZNK11ccStereoCIP13GetAtomStereoEib
000000000000be38	cmp	w0, #0x1
000000000000be3c	b.ne	0xbe54
000000000000be40	mov	w8, #-0x1
000000000000be44	stur	w8, [x29, #-0x5c]
000000000000be48	b	0xbea0
000000000000be4c	cmn	w28, #0x1
000000000000be50	b.eq	0xbea0
000000000000be54	sub	x8, x29, #0x78
000000000000be58	stp	xzr, xzr, [x29, #-0x70]
000000000000be5c	add	x8, x8, #0x8
000000000000be60	stur	x8, [x29, #-0x78]
000000000000be64	mov	x20, x23
000000000000be68	ldr	w8, [sp, #0x1c]
000000000000be6c	tbnz	w8, #0x0, 0xbec8
000000000000be70	mov	x0, x19
000000000000be74	bl	__ZNK10LigandNode12HasAttachOutEv
000000000000be78	tbz	w0, #0x0, 0xbec4
000000000000be7c	ldr	w8, [sp, #0xc]
000000000000be80	tbnz	w8, #0x0, 0xd360
000000000000be84	add	x0, x19, #0x1b0
000000000000be88	mov	x1, x20
000000000000be8c	bl	__ZNSt3__16vectorI9StereoObjNS_9allocatorIS1_EEE9push_backB8ue170006ERKS1_
000000000000be90	ldur	w8, [x29, #-0x5c]
000000000000be94	ldr	x9, [x19, #0x1b8]
000000000000be98	stur	w8, [x9, #-0x6c]
000000000000be9c	b	0xd360
000000000000bea0	add	x24, x23, #0x30
000000000000bea4	ldrsb	w8, [x23, #0x47]
000000000000bea8	tbnz	w8, #0x1f, 0xbf64
000000000000beac	cbz	w8, 0xc420
000000000000beb0	ldr	q0, [x24]
000000000000beb4	str	q0, [sp, #0x80]
000000000000beb8	ldr	x8, [x24, #0x10]
000000000000bebc	str	x8, [sp, #0x90]
000000000000bec0	b	0xbf78
000000000000bec4	ldur	w28, [x29, #-0x5c]
000000000000bec8	mov	x0, x22
000000000000becc	mov	x1, x28
000000000000bed0	mov	w2, #0x1
000000000000bed4	bl	__ZNK11ccStereoCIP13GetAtomStereoEib
000000000000bed8	mov	w25, #0x0
000000000000bedc	cmp	w0, #0xb
000000000000bee0	b.hi	0xd364
000000000000bee4	mov	w8, w0
000000000000bee8	adrp	x9, 2381 ; 0x958000
000000000000beec	add	x9, x9, #0x300
000000000000bef0	adr	x10, #16
000000000000bef4	ldrh	w11, [x9, x8, lsl #1]
000000000000bef8	add	x10, x10, x11, lsl #2
000000000000befc	br	x10
000000000000bf00	ldr	w8, [sp, #0xc]
000000000000bf04	tbnz	w8, #0x0, 0xcf3c
000000000000bf08	ldr	w8, [x20, #0x48]
000000000000bf0c	cmp	w8, #0x3
000000000000bf10	b.eq	0xc7f0
000000000000bf14	cmp	w8, #0x10
000000000000bf18	b.ne	0xd360
000000000000bf1c	ldr	w8, [x19, #0x34]
000000000000bf20	cmp	w8, #0x66
000000000000bf24	b.ne	0xd198
000000000000bf28	ldur	w20, [x29, #-0x5c]
000000000000bf2c	adrp	x1, 2314 ; 0x915000
000000000000bf30	add	x1, x1, #0x50e ; literal pool for: "8"
000000000000bf34	add	x0, sp, #0x80
000000000000bf38	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000000bf3c	add	x1, sp, #0x80
000000000000bf40	mov	x0, x19
000000000000bf44	mov	w2, #0x0
000000000000bf48	mov	w3, #0x0
000000000000bf4c	mov	x4, #0x0
000000000000bf50	bl	__ZNK8nomToken15LocantToAtomNumERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEbbPb
000000000000bf54	cmp	w20, w0
000000000000bf58	b.ne	0xc8bc
000000000000bf5c	mov	w20, #0x1
000000000000bf60	b	0xd0f4
000000000000bf64	ldr	x2, [x23, #0x38]
000000000000bf68	cbz	x2, 0xc420
000000000000bf6c	ldr	x1, [x24]
000000000000bf70	add	x0, sp, #0x80
000000000000bf74	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
000000000000bf78	add	x25, x19, #0x48
000000000000bf7c	mov	w8, #-0x1
000000000000bf80	str	w8, [sp, #0x18]
000000000000bf84	mov	w26, #0x6f
000000000000bf88	ldrb	w8, [sp, #0x97]
000000000000bf8c	sxtb	w9, w8
000000000000bf90	ldr	x10, [sp, #0x88]
000000000000bf94	cmp	w9, #0x0
000000000000bf98	csel	x27, x10, x8, lt
000000000000bf9c	add	x1, x27, #0x5
000000000000bfa0	sub	x0, x29, #0x78
000000000000bfa4	add	x2, sp, #0x68
000000000000bfa8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ENS_24__uninitialized_size_tagEmRKS4_
000000000000bfac	ldursb	w8, [x29, #-0x61]
000000000000bfb0	ldur	x9, [x29, #-0x78]
000000000000bfb4	cmp	w8, #0x0
000000000000bfb8	sub	x8, x29, #0x78
000000000000bfbc	csel	x21, x9, x8, lt
000000000000bfc0	cbz	x27, 0xbfe4
000000000000bfc4	ldrsb	w8, [sp, #0x97]
000000000000bfc8	ldr	x9, [sp, #0x80]
000000000000bfcc	cmp	w8, #0x0
000000000000bfd0	add	x8, sp, #0x80
000000000000bfd4	csel	x1, x9, x8, lt
000000000000bfd8	mov	x0, x21
000000000000bfdc	mov	x2, x27
000000000000bfe0	bl	0x889694 ; symbol stub for: _memmove
000000000000bfe4	add	x8, x21, x27
000000000000bfe8	mov	w9, #0x7968
000000000000bfec	movk	w9, #0x7264, lsl #16
000000000000bff0	str	w9, [x8]
000000000000bff4	strh	w26, [x8, #0x4]
000000000000bff8	sub	x1, x29, #0x78
000000000000bffc	mov	x0, x19
000000000000c000	mov	w2, #0x1
000000000000c004	mov	w3, #0x1
000000000000c008	mov	x4, #0x0
000000000000c00c	bl	__ZNK8nomToken15LocantToAtomNumERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEbbPb
000000000000c010	mov	x1, x0
000000000000c014	stur	w1, [x29, #-0x5c]
000000000000c018	ldursb	w8, [x29, #-0x61]
000000000000c01c	tbz	w8, #0x1f, 0xc02c
000000000000c020	ldur	x0, [x29, #-0x78]
000000000000c024	bl	0x889280 ; symbol stub for: __ZdlPv
000000000000c028	ldur	w1, [x29, #-0x5c]
000000000000c02c	cmn	w1, #0x1
000000000000c030	b.ne	0xc05c
000000000000c034	add	x1, sp, #0x80
000000000000c038	mov	x0, x19
000000000000c03c	mov	w2, #0x1
000000000000c040	mov	w3, #0x1
000000000000c044	mov	x4, #0x0
000000000000c048	bl	__ZNK8nomToken15LocantToAtomNumERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEbbPb
000000000000c04c	mov	x1, x0
000000000000c050	stur	w1, [x29, #-0x5c]
000000000000c054	cmn	w1, #0x1
000000000000c058	b.eq	0xc800
000000000000c05c	mov	x0, x22
000000000000c060	mov	w2, #0x1
000000000000c064	bl	__ZNK11ccStereoCIP13GetAtomStereoEib
000000000000c068	cmp	w0, #0x1
000000000000c06c	b.ne	0xc160
000000000000c070	ldur	w1, [x29, #-0x5c]
000000000000c074	mov	x0, x19
000000000000c078	bl	__ZNK8nomToken5NatchEi
000000000000c07c	cmp	w0, #0x2
000000000000c080	b.lt	0xc160
000000000000c084	ldur	w1, [x29, #-0x5c]
000000000000c088	mov	x0, x19
000000000000c08c	mov	w2, #0x2
000000000000c090	bl	__ZNK8nomToken22NumAttachedBondsOfTypeEii
000000000000c094	cmp	w0, #0x1
000000000000c098	b.ne	0xc160
000000000000c09c	mov	w20, #-0x1
000000000000c0a0	ldur	w27, [x29, #-0x5c]
000000000000c0a4	mov	w28, #0x0
000000000000c0a8	mov	x0, x19
000000000000c0ac	mov	x1, x27
000000000000c0b0	bl	__ZNK8nomToken5NatchEi
000000000000c0b4	cmp	w28, w0
000000000000c0b8	b.ge	0xc160
000000000000c0bc	mov	x0, x19
000000000000c0c0	mov	x1, x27
000000000000c0c4	mov	x2, x28
000000000000c0c8	bl	__ZNK8nomToken5BatchEii
000000000000c0cc	mov	x21, x0
000000000000c0d0	tbnz	w0, #0x1f, 0xc120
000000000000c0d4	ldr	x8, [x25]
000000000000c0d8	ldr	x8, [x8, #0x138]
000000000000c0dc	mov	x0, x25
000000000000c0e0	blr	x8
000000000000c0e4	cmp	w0, w21
000000000000c0e8	b.le	0xc120
000000000000c0ec	ldr	x8, [x19, #0x140]
000000000000c0f0	ldr	x8, [x8, w21, uxtw #3]
000000000000c0f4	ldr	w8, [x8, #0x1c]
000000000000c0f8	cmp	w8, #0x2
000000000000c0fc	b.ne	0xc120
000000000000c100	cmn	w20, #0x1
000000000000c104	b.eq	0xc128
000000000000c108	mov	x0, x19
000000000000c10c	mov	x1, x27
000000000000c110	mov	x2, x28
000000000000c114	bl	__ZNK8nomToken5AatchEii
000000000000c118	cmp	w20, w0
000000000000c11c	b.ne	0xc128
000000000000c120	add	w28, w28, #0x1
000000000000c124	b	0xc0a8
000000000000c128	mov	x0, x22
000000000000c12c	mov	x1, x27
000000000000c130	mov	w2, #0x1
000000000000c134	bl	__ZNK11ccStereoCIP13GetAtomStereoEib
000000000000c138	cmp	w0, #0x1
000000000000c13c	b.ne	0xc15c
000000000000c140	mov	x0, x19
000000000000c144	mov	x1, x27
000000000000c148	mov	x2, x28
000000000000c14c	bl	__ZNK8nomToken5AatchEii
000000000000c150	mov	x20, x27
000000000000c154	mov	x27, x0
000000000000c158	b	0xc0a4
000000000000c15c	stur	w27, [x29, #-0x5c]
000000000000c160	ldr	w8, [sp, #0x18]
000000000000c164	cmn	w8, #0x1
000000000000c168	b.ne	0xc2d8
000000000000c16c	ldur	w1, [x29, #-0x5c]
000000000000c170	mov	x0, x19
000000000000c174	bl	__ZNK8nomToken5NatchEi
000000000000c178	cmp	w0, #0x3
000000000000c17c	b.lt	0xc19c
000000000000c180	ldur	w1, [x29, #-0x5c]
000000000000c184	mov	x0, x19
000000000000c188	bl	__ZNK8nomToken20NumImplicitHydrogensEi
000000000000c18c	cmp	w0, #0x1
000000000000c190	b.ne	0xc19c
000000000000c194	ldur	w8, [x29, #-0x5c]
000000000000c198	b	0xc2d4
000000000000c19c	ldur	w1, [x29, #-0x5c]
000000000000c1a0	mov	x0, x19
000000000000c1a4	bl	__ZNK8nomToken5NatchEi
000000000000c1a8	cmp	w0, #0x2
000000000000c1ac	b.ne	0xc1f8
000000000000c1b0	mov	x0, x19
000000000000c1b4	bl	__ZNK10LigandNode12HasAttachOutEv
000000000000c1b8	cbz	w0, 0xc1f8
000000000000c1bc	ldur	w8, [x29, #-0x5c]
000000000000c1c0	str	w8, [sp, #0x18]
000000000000c1c4	cmn	w8, #0x1
```

### `ApplyStereoObj(StereoObj const&, LigandNode*, ccStereoCIP const&, bool, bool)`

- **符号原名**：`__ZL14ApplyStereoObjRK9StereoObjP10LigandNodeRK11ccStereoCIPbb` (1356 行, 来自 `CoreChemistry`)

```asm
0000000000008c30	stp	x28, x27, [sp, #-0x60]!
0000000000008c34	stp	x26, x25, [sp, #0x10]
0000000000008c38	stp	x24, x23, [sp, #0x20]
0000000000008c3c	stp	x22, x21, [sp, #0x30]
0000000000008c40	stp	x20, x19, [sp, #0x40]
0000000000008c44	stp	x29, x30, [sp, #0x50]
0000000000008c48	add	x29, sp, #0x50
0000000000008c4c	sub	sp, sp, #0x1e0
0000000000008c50	cbz	x1, 0x9acc
0000000000008c54	mov	x20, x0
0000000000008c58	mov	w24, #0x0
0000000000008c5c	ldr	w8, [x0, #0x48]
0000000000008c60	sub	w8, w8, #0x2
0000000000008c64	cmp	w8, #0x11
0000000000008c68	b.hi	0x9ad0
0000000000008c6c	mov	x21, x4
0000000000008c70	mov	x25, x3
0000000000008c74	mov	x22, x2
0000000000008c78	mov	x19, x1
0000000000008c7c	adrp	x9, 2384 ; 0x958000
0000000000008c80	add	x9, x9, #0x2d0
0000000000008c84	adr	x10, #16
0000000000008c88	ldrh	w11, [x9, x8, lsl #1]
0000000000008c8c	add	x10, x10, x11, lsl #2
0000000000008c90	br	x10
0000000000008c94	mov	x0, x20
0000000000008c98	mov	x1, x19
0000000000008c9c	mov	x2, x22
0000000000008ca0	mov	x3, x25
0000000000008ca4	mov	x4, x21
0000000000008ca8	add	sp, sp, #0x1e0
0000000000008cac	ldp	x29, x30, [sp, #0x50]
0000000000008cb0	ldp	x20, x19, [sp, #0x40]
0000000000008cb4	ldp	x22, x21, [sp, #0x30]
0000000000008cb8	ldp	x24, x23, [sp, #0x20]
0000000000008cbc	ldp	x26, x25, [sp, #0x10]
0000000000008cc0	ldp	x28, x27, [sp], #0x60
0000000000008cc4	b	__ZL15SetAtomStereoRSRK9StereoObjP10LigandNodeRK11ccStereoCIPbb
0000000000008cc8	mov	x0, x20
0000000000008ccc	mov	x1, x19
0000000000008cd0	mov	x2, x22
0000000000008cd4	mov	x3, x25
0000000000008cd8	mov	x4, x21
0000000000008cdc	add	sp, sp, #0x1e0
0000000000008ce0	ldp	x29, x30, [sp, #0x50]
0000000000008ce4	ldp	x20, x19, [sp, #0x40]
0000000000008ce8	ldp	x22, x21, [sp, #0x30]
0000000000008cec	ldp	x24, x23, [sp, #0x20]
0000000000008cf0	ldp	x26, x25, [sp, #0x10]
0000000000008cf4	ldp	x28, x27, [sp], #0x60
0000000000008cf8	b	__ZL21SetBondStereoCisTransRK9StereoObjP10LigandNodeRK11ccStereoCIPbb
0000000000008cfc	ldp	w23, w24, [x20, #0x4c]
0000000000008d00	cbz	w25, 0x90ec
0000000000008d04	cmn	w23, #0x1
0000000000008d08	b.eq	0x90ec
0000000000008d0c	mov	x0, x22
0000000000008d10	mov	x1, x23
0000000000008d14	mov	w2, #0x1
0000000000008d18	bl	__ZNK11ccStereoCIP13GetAtomStereoEib
0000000000008d1c	cmp	w0, #0x1
0000000000008d20	b.ne	0x90f4
0000000000008d24	cmn	w24, #0x1
0000000000008d28	b.eq	0x90f4
0000000000008d2c	mov	x0, x19
0000000000008d30	mov	x1, x23
0000000000008d34	mov	x2, x24
0000000000008d38	bl	__ZNK8nomToken8FindBondEii
0000000000008d3c	cmn	w0, #0x1
0000000000008d40	b.eq	0x90f4
0000000000008d44	mov	x1, x0
0000000000008d48	mov	x0, x22
0000000000008d4c	mov	w2, #0x1
0000000000008d50	bl	__ZNK11ccStereoCIP13GetBondStereoEib
0000000000008d54	cmp	w0, #0x1
0000000000008d58	b.ne	0x90f4
0000000000008d5c	mov	w24, #-0x1
0000000000008d60	b	0x92a4
0000000000008d64	tbnz	w21, #0x0, 0x9acc
0000000000008d68	mov	x0, x20
0000000000008d6c	mov	x1, x19
0000000000008d70	mov	x2, x22
0000000000008d74	mov	x3, x25
0000000000008d78	add	sp, sp, #0x1e0
0000000000008d7c	ldp	x29, x30, [sp, #0x50]
0000000000008d80	ldp	x20, x19, [sp, #0x40]
0000000000008d84	ldp	x22, x21, [sp, #0x30]
0000000000008d88	ldp	x24, x23, [sp, #0x20]
0000000000008d8c	ldp	x26, x25, [sp, #0x10]
0000000000008d90	ldp	x28, x27, [sp], #0x60
0000000000008d94	b	__ZL15SetBondStereoEZRK9StereoObjP10LigandNodeRK11ccStereoCIPb
0000000000008d98	tbnz	w21, #0x0, 0x9acc
0000000000008d9c	add	x21, x19, #0x48
0000000000008da0	mov	x0, x21
0000000000008da4	bl	__ZNK10ccMolecule9GetStereoEv
0000000000008da8	ldr	w8, [x0, #0x88]
0000000000008dac	cmn	w8, #0x1
0000000000008db0	b.eq	0x94e8
0000000000008db4	ldr	w8, [x20, #0xa8]
0000000000008db8	cmn	w8, #0x1
0000000000008dbc	b.eq	0x96b4
0000000000008dc0	add	x22, x20, #0x58
0000000000008dc4	b	0x96c0
0000000000008dc8	adrp	x23, 2317 ; 0x915000
0000000000008dcc	add	x23, x23, #0x2f9 ; literal pool for: ""
0000000000008dd0	add	x0, sp, #0x30
0000000000008dd4	mov	x1, x23
0000000000008dd8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000008ddc	add	x0, sp, #0xc8
0000000000008de0	mov	x1, x23
0000000000008de4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000008de8	add	x0, sp, #0x120
0000000000008dec	add	x1, sp, #0x30
0000000000008df0	add	x3, sp, #0xc8
0000000000008df4	mov	w2, #0x9
0000000000008df8	bl	__ZN9StereoObjC2ENSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEENS_10StereoTypeES6_
0000000000008dfc	ldrsb	w8, [sp, #0xdf]
0000000000008e00	tbz	w8, #0x1f, 0x8e0c
0000000000008e04	ldr	x0, [sp, #0xc8]
0000000000008e08	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000008e0c	ldrsb	w8, [sp, #0x47]
0000000000008e10	tbz	w8, #0x1f, 0x8e1c
0000000000008e14	ldr	x0, [sp, #0x30]
0000000000008e18	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000008e1c	ldr	w8, [x20, #0x48]
0000000000008e20	cmp	w8, #0xb
0000000000008e24	b.ne	0x8e30
0000000000008e28	mov	w8, #0x8
0000000000008e2c	str	w8, [sp, #0x168]
0000000000008e30	ldp	x9, x8, [x19, #0x140]
0000000000008e34	sub	x8, x8, x9
0000000000008e38	lsr	x8, x8, #3
0000000000008e3c	cmp	w8, #0x1
0000000000008e40	b.lt	0x9280
0000000000008e44	mov	x20, #0x0
0000000000008e48	mov	w24, #0x0
0000000000008e4c	mov	x0, x22
0000000000008e50	mov	x1, x20
0000000000008e54	mov	w2, #0x1
0000000000008e58	bl	__ZNK11ccStereoCIP13GetBondStereoEib
0000000000008e5c	cmp	w0, #0x4
0000000000008e60	b.eq	0x8eac
0000000000008e64	mov	x0, x22
0000000000008e68	mov	x1, x20
0000000000008e6c	mov	w2, #0x1
0000000000008e70	bl	__ZNK11ccStereoCIP13GetBondStereoEib
0000000000008e74	cmp	w0, #0x5
0000000000008e78	b.eq	0x8eac
0000000000008e7c	mov	x0, x22
0000000000008e80	mov	x1, x20
0000000000008e84	mov	w2, #0x1
0000000000008e88	bl	__ZNK11ccStereoCIP13GetBondStereoEib
0000000000008e8c	cmp	w0, #0x2
0000000000008e90	b.eq	0x8eac
0000000000008e94	mov	x0, x22
0000000000008e98	mov	x1, x20
0000000000008e9c	mov	w2, #0x1
0000000000008ea0	bl	__ZNK11ccStereoCIP13GetBondStereoEib
0000000000008ea4	cmp	w0, #0x3
0000000000008ea8	b.ne	0x8edc
0000000000008eac	ldr	x8, [x19, #0x140]
0000000000008eb0	ldr	x8, [x8, x20, lsl #3]
0000000000008eb4	cbz	x8, 0x8edc
0000000000008eb8	ldr	w8, [x8, #0x14]
0000000000008ebc	str	w8, [sp, #0x16c]
0000000000008ec0	add	x0, sp, #0x120
0000000000008ec4	mov	x1, x19
0000000000008ec8	mov	x2, x22
0000000000008ecc	mov	x3, x25
0000000000008ed0	mov	x4, x21
0000000000008ed4	bl	__ZL21SetBondStereoCisTransRK9StereoObjP10LigandNodeRK11ccStereoCIPbb
0000000000008ed8	orr	w24, w24, w0
0000000000008edc	add	x20, x20, #0x1
0000000000008ee0	ldp	x9, x8, [x19, #0x140]
0000000000008ee4	sub	x8, x8, x9
0000000000008ee8	lsr	x8, x8, #3
0000000000008eec	cmp	x20, w8, sxtw
0000000000008ef0	b.lt	0x8e4c
0000000000008ef4	b	0x9284
0000000000008ef8	stp	xzr, xzr, [sp, #0x30]
0000000000008efc	str	xzr, [sp, #0x40]
0000000000008f00	stp	xzr, xzr, [sp, #0xc8]
0000000000008f04	str	xzr, [sp, #0xd8]
0000000000008f08	ldp	x9, x8, [x19, #0x128]
0000000000008f0c	sub	x8, x8, x9
0000000000008f10	lsr	x8, x8, #3
0000000000008f14	cmp	w8, #0x1
0000000000008f18	b.lt	0x92c8
0000000000008f1c	mov	w20, #0x0
0000000000008f20	add	x8, sp, #0x30
0000000000008f24	add	x23, x8, #0x10
0000000000008f28	add	x8, sp, #0xc8
0000000000008f2c	add	x24, x8, #0x10
0000000000008f30	mov	x25, #0x7ffffffffffffffc
0000000000008f34	mov	x26, #0x3fffffffffffffff
0000000000008f38	mov	x0, x19
0000000000008f3c	mov	x1, x20
0000000000008f40	bl	__ZNK8nomToken13HasAtomStereoEi
0000000000008f44	tbz	w0, #0x0, 0x8f90
0000000000008f48	mov	x0, x22
0000000000008f4c	mov	x1, x20
0000000000008f50	mov	w2, #0x1
0000000000008f54	bl	__ZNK11ccStereoCIP13GetAtomStereoEib
0000000000008f58	cmp	w0, #0x2
0000000000008f5c	b.eq	0x8f78
0000000000008f60	mov	x0, x22
0000000000008f64	mov	x1, x20
0000000000008f68	mov	w2, #0x1
0000000000008f6c	bl	__ZNK11ccStereoCIP13GetAtomStereoEib
0000000000008f70	cmp	w0, #0x3
0000000000008f74	b.ne	0x9098
0000000000008f78	ldp	x9, x8, [sp, #0xd0]
0000000000008f7c	cmp	x9, x8
0000000000008f80	b.eq	0x8fd8
0000000000008f84	str	w20, [x9], #0x4
0000000000008f88	str	x9, [sp, #0xd0]
0000000000008f8c	b	0x9098
0000000000008f90	mov	x0, x22
0000000000008f94	mov	x1, x20
0000000000008f98	mov	w2, #0x1
0000000000008f9c	bl	__ZNK11ccStereoCIP13GetAtomStereoEib
0000000000008fa0	cmp	w0, #0xa
0000000000008fa4	b.eq	0x8fc0
0000000000008fa8	mov	x0, x22
0000000000008fac	mov	x1, x20
0000000000008fb0	mov	w2, #0x1
0000000000008fb4	bl	__ZNK11ccStereoCIP13GetAtomStereoEib
0000000000008fb8	cmp	w0, #0xb
0000000000008fbc	b.ne	0x8f48
0000000000008fc0	ldp	x9, x8, [sp, #0x38]
0000000000008fc4	cmp	x9, x8
0000000000008fc8	b.eq	0x901c
0000000000008fcc	str	w20, [x9], #0x4
0000000000008fd0	str	x9, [sp, #0x38]
0000000000008fd4	b	0x9098
0000000000008fd8	ldr	x0, [sp, #0xc8]
0000000000008fdc	sub	x8, x9, x0
0000000000008fe0	asr	x27, x8, #2
0000000000008fe4	add	x10, x27, #0x1
0000000000008fe8	lsr	x11, x10, #62
0000000000008fec	cbnz	x11, 0x9f3c
0000000000008ff0	asr	x11, x8, #1
0000000000008ff4	cmp	x11, x10
0000000000008ff8	csel	x10, x11, x10, hi
0000000000008ffc	cmp	x8, x25
0000000000009000	csel	x1, x10, x26, lo
0000000000009004	cbz	x1, 0x9060
0000000000009008	mov	x0, x24
000000000000900c	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIiEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
0000000000009010	mov	x8, x0
0000000000009014	ldp	x0, x9, [sp, #0xc8]
```

### `_RestoreAtomConnectionsSetStereo`

- **符号原名**：`_RestoreAtomConnectionsSetStereo` (1044 行, 来自 `CoreChemistry`)

```asm
00000000007cf454	sub	sp, sp, #0xe0
00000000007cf458	stp	x28, x27, [sp, #0x80]
00000000007cf45c	stp	x26, x25, [sp, #0x90]
00000000007cf460	stp	x24, x23, [sp, #0xa0]
00000000007cf464	stp	x22, x21, [sp, #0xb0]
00000000007cf468	stp	x20, x19, [sp, #0xc0]
00000000007cf46c	stp	x29, x30, [sp, #0xd0]
00000000007cf470	add	x29, sp, #0xd0
00000000007cf474	adrp	x8, 469 ; 0x9a4000
00000000007cf478	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000007cf47c	ldr	x8, [x8]
00000000007cf480	stur	x8, [x29, #-0x58]
00000000007cf484	stur	wzr, [x29, #-0x64]
00000000007cf488	ldr	w19, [x3, #0x14]
00000000007cf48c	cmp	w19, #0x1
00000000007cf490	b.lt	0x7cf6f4
00000000007cf494	mov	x21, x4
00000000007cf498	mov	x22, x3
00000000007cf49c	mov	x24, x2
00000000007cf4a0	mov	x25, x1
00000000007cf4a4	mov	x27, x0
00000000007cf4a8	mov	x0, x19
00000000007cf4ac	mov	w1, #0xb0
00000000007cf4b0	bl	0x889460 ; symbol stub for: _calloc
00000000007cf4b4	cbz	x0, 0x7d02e8
00000000007cf4b8	mov	x20, x0
00000000007cf4bc	mov	x23, #0x0
00000000007cf4c0	sxtw	x28, w19
00000000007cf4c4	str	x0, [x27]
00000000007cf4c8	str	w19, [x27, #0x98]
00000000007cf4cc	ldr	w8, [x22, #0x10]
00000000007cf4d0	strb	w8, [x27, #0xa4]
00000000007cf4d4	add	w26, w25, #0x1
00000000007cf4d8	str	w24, [sp, #0x40]
00000000007cf4dc	mov	w24, w24
00000000007cf4e0	mov	x25, x0
00000000007cf4e4	ldr	x8, [x22, #0x20]
00000000007cf4e8	ldrb	w9, [x8, x23]
00000000007cf4ec	strb	w9, [x25, #0x6]
00000000007cf4f0	ldrb	w0, [x8, x23]
00000000007cf4f4	mov	x1, x25
00000000007cf4f8	bl	_get_element_chemical_symbol
00000000007cf4fc	cmn	w0, #0x1
00000000007cf500	b.eq	0x7cf6fc
00000000007cf504	add	w8, w24, w23
00000000007cf508	add	w8, w8, #0x1
00000000007cf50c	strh	w8, [x25, #0x30]
00000000007cf510	add	x8, x23, #0x1
00000000007cf514	strh	w8, [x25, #0x32]
00000000007cf518	strh	w26, [x25, #0x6a]
00000000007cf51c	ldr	x9, [x22, #0x48]
00000000007cf520	ldrb	w9, [x9, x23]
00000000007cf524	strb	w9, [x25, #0x5e]
00000000007cf528	add	x25, x25, #0xb0
00000000007cf52c	mov	x23, x8
00000000007cf530	cmp	x19, x8
00000000007cf534	b.ne	0x7cf4e4
00000000007cf538	ldr	w9, [x22, #0x28]
00000000007cf53c	cmp	w9, #0x2
00000000007cf540	b.lt	0x7cf5e4
00000000007cf544	ldr	x8, [x22, #0x30]
00000000007cf548	ldrh	w10, [x8], #0x2
00000000007cf54c	sub	w12, w10, #0x1
00000000007cf550	sub	x9, x9, #0x1
00000000007cf554	mov	w10, #0xb0
00000000007cf558	mov	w11, #0x1
00000000007cf55c	ldrh	w14, [x8]
00000000007cf560	sub	x13, x14, #0x1
00000000007cf564	cmp	w12, w14
00000000007cf568	b.ge	0x7cf578
00000000007cf56c	cmp	w19, w14
00000000007cf570	b.ge	0x7cf5d4
00000000007cf574	b	0x7cf6fc
00000000007cf578	umaddl	x14, w12, w10, x20
00000000007cf57c	ldrsb	x15, [x14, #0x5c]
00000000007cf580	add	w16, w15, #0x1
00000000007cf584	strb	w16, [x14, #0x5c]
00000000007cf588	add	x16, x14, x15, lsl #1
00000000007cf58c	strh	w13, [x16, #0x8]
00000000007cf590	add	x15, x14, x15
00000000007cf594	strb	w11, [x15, #0x48]
00000000007cf598	ldrb	w15, [x14, #0x5d]
00000000007cf59c	add	w15, w15, #0x1
00000000007cf5a0	strb	w15, [x14, #0x5d]
00000000007cf5a4	smaddl	x13, w13, w10, x20
00000000007cf5a8	ldrsb	x14, [x13, #0x5c]
00000000007cf5ac	add	w15, w14, #0x1
00000000007cf5b0	strb	w15, [x13, #0x5c]
00000000007cf5b4	add	x15, x13, x14, lsl #1
00000000007cf5b8	strh	w12, [x15, #0x8]
00000000007cf5bc	add	x14, x13, x14
00000000007cf5c0	strb	w11, [x14, #0x48]
00000000007cf5c4	ldrb	w14, [x13, #0x5d]
00000000007cf5c8	add	w14, w14, #0x1
00000000007cf5cc	strb	w14, [x13, #0x5d]
00000000007cf5d0	mov	x13, x12
00000000007cf5d4	add	x8, x8, #0x2
00000000007cf5d8	mov	x12, x13
00000000007cf5dc	subs	x9, x9, #0x1
00000000007cf5e0	b.ne	0x7cf55c
00000000007cf5e4	ldr	x9, [x22, #0x60]
00000000007cf5e8	cbz	x9, 0x7cf64c
00000000007cf5ec	ldr	w8, [x22, #0x58]
00000000007cf5f0	cbz	w8, 0x7cf64c
00000000007cf5f4	cmp	w8, #0x1
00000000007cf5f8	b.lt	0x7cf640
00000000007cf5fc	add	x9, x9, #0x4
00000000007cf600	mov	w10, #0xb0
00000000007cf604	ldurh	w11, [x9, #-0x4]
00000000007cf608	cmp	w19, w11
00000000007cf60c	b.lt	0x7cf634
00000000007cf610	ldurb	w12, [x9, #-0x2]
00000000007cf614	smaddl	x11, w11, w10, x20
00000000007cf618	sturb	w12, [x11, #-0x4e]
00000000007cf61c	ldrb	w12, [x9]
00000000007cf620	sturb	w12, [x11, #-0x51]
00000000007cf624	ldrb	w12, [x9, #0x2]
00000000007cf628	sturb	w12, [x11, #-0x50]
00000000007cf62c	ldrb	w12, [x9, #0x4]
00000000007cf630	sturb	w12, [x11, #-0x4f]
00000000007cf634	add	x9, x9, #0xa
00000000007cf638	subs	x8, x8, #0x1
00000000007cf63c	b.ne	0x7cf604
00000000007cf640	ldrb	w8, [x27, #0xa5]
00000000007cf644	orr	w8, w8, #0x1
00000000007cf648	strb	w8, [x27, #0xa5]
00000000007cf64c	add	x0, x27, #0x18
00000000007cf650	mov	x1, x20
00000000007cf654	mov	x2, #0x0
00000000007cf658	mov	x3, x22
00000000007cf65c	bl	_GetTgroupInfoFromInChI
00000000007cf660	cbnz	w0, 0x7d02ec
00000000007cf664	ldr	x8, [x22, #0x70]
00000000007cf668	cbz	x8, 0x7cf67c
00000000007cf66c	ldr	w9, [x22, #0x68]
00000000007cf670	cbnz	w9, 0x7cf67c
00000000007cf674	str	x8, [x27, #0x90]
00000000007cf678	str	xzr, [x22, #0x70]
00000000007cf67c	ldr	x14, [x22, #0x80]
00000000007cf680	cbz	x14, 0x7cf694
00000000007cf684	ldr	w8, [x14, #0x30]
00000000007cf688	ldr	w9, [x14]
00000000007cf68c	cmn	w8, w9
00000000007cf690	b.ne	0x7cf6b0
00000000007cf694	ldr	x14, [x22, #0x78]
00000000007cf698	cbz	x14, 0x7cf6ac
00000000007cf69c	ldr	w8, [x14, #0x30]
00000000007cf6a0	ldr	w9, [x14]
00000000007cf6a4	cmn	w8, w9
00000000007cf6a8	b.ne	0x7cf6b0
00000000007cf6ac	mov	x14, #0x0
00000000007cf6b0	str	x27, [sp, #0x28]
00000000007cf6b4	cbz	x21, 0x7cf704
00000000007cf6b8	ldr	w8, [x21, #0x14]
00000000007cf6bc	cbz	w8, 0x7cf704
00000000007cf6c0	ldr	x13, [x21, #0x80]
00000000007cf6c4	cbz	x13, 0x7cf6d8
00000000007cf6c8	ldr	w8, [x13, #0x30]
00000000007cf6cc	ldr	w9, [x13]
00000000007cf6d0	cmn	w8, w9
00000000007cf6d4	b.ne	0x7cf75c
00000000007cf6d8	ldr	x8, [x21, #0x78]
00000000007cf6dc	cbz	x8, 0x7cf704
00000000007cf6e0	ldr	w9, [x8, #0x30]
00000000007cf6e4	ldr	w10, [x8]
00000000007cf6e8	cmn	w9, w10
00000000007cf6ec	csel	x13, xzr, x8, eq
00000000007cf6f0	b	0x7cf708
00000000007cf6f4	mov	w0, #0x0
00000000007cf6f8	b	0x7d02ec
00000000007cf6fc	mov	w0, #-0x3
00000000007cf700	b	0x7d02ec
00000000007cf704	mov	x13, #0x0
00000000007cf708	orr	x8, x14, x13
00000000007cf70c	cbz	x8, 0x7cf730
00000000007cf710	cbz	x14, 0x7cf744
00000000007cf714	ldr	w11, [x14]
00000000007cf718	mov	w8, #0x1
00000000007cf71c	str	w8, [sp, #0x20]
00000000007cf720	cbnz	x13, 0x7cf778
00000000007cf724	str	wzr, [sp, #0x44]
00000000007cf728	mov	w12, #0x0
00000000007cf72c	b	0x7cf784
00000000007cf730	mov	w22, #0x0
00000000007cf734	mov	w5, #0x0
00000000007cf738	mov	x13, #0x0
00000000007cf73c	str	wzr, [sp, #0x44]
00000000007cf740	b	0x7d0068
00000000007cf744	mov	w11, #0x0
00000000007cf748	str	wzr, [sp, #0x20]
00000000007cf74c	str	wzr, [sp, #0x44]
00000000007cf750	mov	w12, #0x0
00000000007cf754	cbnz	x13, 0x7cf778
00000000007cf758	b	0x7cf784
00000000007cf75c	cbz	x14, 0x7cf770
00000000007cf760	ldr	w11, [x14]
00000000007cf764	mov	w8, #0x1
00000000007cf768	str	w8, [sp, #0x20]
00000000007cf76c	b	0x7cf778
00000000007cf770	mov	w11, #0x0
00000000007cf774	str	wzr, [sp, #0x20]
00000000007cf778	ldr	w12, [x13]
00000000007cf77c	mov	w8, #0x1
00000000007cf780	str	w8, [sp, #0x44]
00000000007cf784	str	x28, [sp, #0x18]
00000000007cf788	cmp	w12, #0x0
00000000007cf78c	cset	w8, gt
00000000007cf790	cmp	w11, #0x0
00000000007cf794	cset	w9, gt
00000000007cf798	stp	x14, x13, [sp, #0x48]
00000000007cf79c	b.gt	0x7cf7c0
00000000007cf7a0	cmp	w12, #0x1
00000000007cf7a4	b.ge	0x7cf7c0
00000000007cf7a8	mov	w5, #0x0
00000000007cf7ac	str	wzr, [sp, #0x58]
00000000007cf7b0	ldr	w8, [sp, #0x20]
00000000007cf7b4	cbz	w8, 0x7cf9b8
00000000007cf7b8	ldr	w22, [x14, #0x30]
00000000007cf7bc	b	0x7cf9bc
00000000007cf7c0	mov	w24, #0x0
00000000007cf7c4	mov	w22, #0x0
00000000007cf7c8	str	wzr, [sp, #0x58]
00000000007cf7cc	mov	w5, #0x0
00000000007cf7d0	mov	w15, #0xb0
00000000007cf7d4	tbz	w9, #0x0, 0x7cf810
00000000007cf7d8	tbz	w8, #0x0, 0x7cf810
00000000007cf7dc	ldr	x8, [x14, #0x8]
00000000007cf7e0	ldrh	w8, [x8, w24, sxtw #1]
00000000007cf7e4	ldr	x9, [x13, #0x8]
00000000007cf7e8	ldrh	w9, [x9, w22, sxtw #1]
00000000007cf7ec	cmp	w8, w9
00000000007cf7f0	csel	w8, w9, w8, hi
00000000007cf7f4	cinc	w9, w22, eq
00000000007cf7f8	ldr	w10, [sp, #0x58]
00000000007cf7fc	cinc	w10, w10, hi
00000000007cf800	str	w10, [sp, #0x58]
00000000007cf804	csinc	w22, w9, w22, ls
00000000007cf808	cinc	w24, w24, ls
00000000007cf80c	b	0x7cf83c
00000000007cf810	tbz	w9, #0x0, 0x7cf824
00000000007cf814	ldr	x8, [x14, #0x8]
00000000007cf818	ldrh	w8, [x8, w24, sxtw #1]
00000000007cf81c	add	w24, w24, #0x1
00000000007cf820	b	0x7cf83c
00000000007cf824	ldr	x8, [x13, #0x8]
00000000007cf828	ldrh	w8, [x8, w22, sxtw #1]
00000000007cf82c	ldr	w9, [sp, #0x58]
00000000007cf830	add	w9, w9, #0x1
00000000007cf834	str	w9, [sp, #0x58]
00000000007cf838	add	w22, w22, #0x1
```

### `_AddRemoveProtonsRestr`

- **符号原名**：`_AddRemoveProtonsRestr` (796 行, 来自 `CoreChemistry`)

```asm
0000000000861c8c	sub	sp, sp, #0x190
0000000000861c90	stp	x28, x27, [sp, #0x130]
0000000000861c94	stp	x26, x25, [sp, #0x140]
0000000000861c98	stp	x24, x23, [sp, #0x150]
0000000000861c9c	stp	x22, x21, [sp, #0x160]
0000000000861ca0	stp	x20, x19, [sp, #0x170]
0000000000861ca4	stp	x29, x30, [sp, #0x180]
0000000000861ca8	add	x29, sp, #0x180
0000000000861cac	mov	x21, x5
0000000000861cb0	str	x4, [sp, #0x78]
0000000000861cb4	str	w3, [sp, #0x90]
0000000000861cb8	mov	x20, x0
0000000000861cbc	adrp	x8, 323 ; 0x9a4000
0000000000861cc0	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
0000000000861cc4	ldr	x8, [x8]
0000000000861cc8	stur	x8, [x29, #-0x60]
0000000000861ccc	str	x2, [sp, #0x88]
0000000000861cd0	ldr	w27, [x2]
0000000000861cd4	add	x2, sp, #0x9c
0000000000861cd8	str	w1, [sp, #0x94]
0000000000861cdc	bl	_mark_at_type
0000000000861ce0	mov	x19, #-0x1
0000000000861ce4	adrp	x8, 392 ; 0x9e9000
0000000000861ce8	add	x8, x8, #0x5d0
0000000000861cec	ldr	w9, [x8], #0x8
0000000000861cf0	add	x19, x19, #0x1
0000000000861cf4	cbnz	w9, 0x861cec
0000000000861cf8	mov	x28, #-0x1
0000000000861cfc	adrp	x8, 392 ; 0x9e9000
0000000000861d00	add	x8, x8, #0x5b0
0000000000861d04	ldr	w9, [x8], #0x8
0000000000861d08	add	x28, x28, #0x1
0000000000861d0c	cbnz	w9, 0x861d04
0000000000861d10	mov	w0, #0x0
0000000000861d14	ldr	w8, [sp, #0x118]
0000000000861d18	ldp	w13, w12, [sp, #0x90]
0000000000861d1c	str	w21, [sp, #0x84]
0000000000861d20	tbz	w27, #0x1f, 0x861ed8
0000000000861d24	cmp	w8, w13
0000000000861d28	ccmp	w12, #0x1, #0x8, le
0000000000861d2c	b.lt	0x861ed8
0000000000861d30	mov	x26, #0x0
0000000000861d34	mov	w0, #0x0
0000000000861d38	mov	w21, w12
0000000000861d3c	add	x22, x20, #0x8
0000000000861d40	mov	w24, #0xb0
0000000000861d44	mov	w14, #0xff
0000000000861d48	madd	x8, x26, x24, x20
0000000000861d4c	ldrb	w8, [x8, #0x98]
0000000000861d50	cbnz	w8, 0x861d6c
0000000000861d54	madd	x8, x26, x24, x20
0000000000861d58	ldrb	w8, [x8, #0x89]
0000000000861d5c	cbnz	w8, 0x861d6c
0000000000861d60	madd	x25, x26, x24, x20
0000000000861d64	ldrb	w8, [x25, #0x63]!
0000000000861d68	cbz	w8, 0x861d84
0000000000861d6c	add	x26, x26, #0x1
0000000000861d70	cmp	x26, x21
0000000000861d74	b.hs	0x861ed0
0000000000861d78	add	x22, x22, #0xb0
0000000000861d7c	cbnz	w27, 0x861d48
0000000000861d80	b	0x861ed0
0000000000861d84	madd	x23, x26, x24, x20
0000000000861d88	ldrb	w8, [x23, #0x5e]!
0000000000861d8c	cbz	w8, 0x861d6c
0000000000861d90	madd	x9, x26, x24, x20
0000000000861d94	ldrb	w9, [x9, #0x64]
0000000000861d98	cbnz	w9, 0x861d6c
0000000000861d9c	madd	x9, x26, x24, x20
0000000000861da0	ldrsb	w9, [x9, #0x5c]
0000000000861da4	cmp	w9, #0x1
0000000000861da8	b.lt	0x861dd0
0000000000861dac	and	x9, x9, #0xff
0000000000861db0	mov	x10, x22
0000000000861db4	ldrh	w11, [x10]
0000000000861db8	smaddl	x11, w11, w24, x20
0000000000861dbc	ldrb	w11, [x11, #0x63]
0000000000861dc0	cbnz	w11, 0x861d6c
0000000000861dc4	add	x10, x10, #0x2
0000000000861dc8	subs	x9, x9, #0x1
0000000000861dcc	b.ne	0x861db4
0000000000861dd0	str	w0, [sp, #0x74]
0000000000861dd4	strb	w14, [x25]
0000000000861dd8	sub	w8, w8, #0x1
0000000000861ddc	strb	w8, [x23]
0000000000861de0	add	x3, sp, #0x98
0000000000861de4	mov	x0, x20
0000000000861de8	mov	x1, x26
0000000000861dec	mov	x2, #0x0
0000000000861df0	mov	w4, #0x0
0000000000861df4	bl	_GetAtomChargeType
0000000000861df8	ldrb	w8, [x25]
0000000000861dfc	add	w8, w8, #0x1
0000000000861e00	strb	w8, [x25]
0000000000861e04	ldrb	w8, [x23]
0000000000861e08	add	w8, w8, #0x1
0000000000861e0c	strb	w8, [x23]
0000000000861e10	cbz	w0, 0x861e60
0000000000861e14	ldp	w13, w12, [sp, #0x90]
0000000000861e18	mov	w14, #0xff
0000000000861e1c	adrp	x10, 392 ; 0x9e9000
0000000000861e20	add	x10, x10, #0x5d4
0000000000861e24	cbz	x19, 0x861e58
0000000000861e28	ldr	w8, [sp, #0x98]
0000000000861e2c	mov	x9, x19
0000000000861e30	ldur	w11, [x10, #-0x4]
0000000000861e34	and	w11, w11, w0
0000000000861e38	cmp	w11, #0x0
0000000000861e3c	ccmp	w8, #0x0, #0x4, ne
0000000000861e40	b.eq	0x861e4c
0000000000861e44	ldr	w11, [x10]
0000000000861e48	cbnz	w11, 0x861e70
0000000000861e4c	add	x10, x10, #0x8
0000000000861e50	subs	x9, x9, #0x1
0000000000861e54	b.ne	0x861e30
0000000000861e58	ldr	w0, [sp, #0x74]
0000000000861e5c	b	0x861d6c
0000000000861e60	ldr	w0, [sp, #0x74]
0000000000861e64	ldp	w13, w12, [sp, #0x90]
0000000000861e68	mov	w14, #0xff
0000000000861e6c	b	0x861d6c
0000000000861e70	add	x2, sp, #0x9c
0000000000861e74	add	x3, sp, #0x98
0000000000861e78	mov	x0, x20
0000000000861e7c	mov	x1, x26
0000000000861e80	mov	w4, #0x1
0000000000861e84	bl	_GetAtomChargeType
0000000000861e88	ldrb	w8, [x25]
0000000000861e8c	sub	w8, w8, #0x1
0000000000861e90	strb	w8, [x25]
0000000000861e94	ldrb	w8, [x23]
0000000000861e98	sub	w8, w8, #0x1
0000000000861e9c	strb	w8, [x23]
0000000000861ea0	add	x2, sp, #0x9c
0000000000861ea4	add	x3, sp, #0x98
0000000000861ea8	mov	x0, x20
0000000000861eac	mov	x1, x26
0000000000861eb0	mov	w4, #0x0
0000000000861eb4	bl	_GetAtomChargeType
0000000000861eb8	mov	w14, #0xff
0000000000861ebc	ldp	w13, w12, [sp, #0x90]
0000000000861ec0	add	w27, w27, #0x1
0000000000861ec4	ldr	w0, [sp, #0x74]
0000000000861ec8	add	w0, w0, #0x1
0000000000861ecc	b	0x861d6c
0000000000861ed0	ldr	w8, [sp, #0x118]
0000000000861ed4	ldr	w21, [sp, #0x84]
0000000000861ed8	cbz	w21, 0x8622fc
0000000000861edc	tbz	w27, #0x1f, 0x8622fc
0000000000861ee0	cmp	w8, w13
0000000000861ee4	b.gt	0x8622fc
0000000000861ee8	cmp	w12, #0x1
0000000000861eec	b.lt	0x862670
0000000000861ef0	mov	x26, #0x0
0000000000861ef4	add	x14, x20, #0x8
0000000000861ef8	mov	w24, #0x1
0000000000861efc	mov	w25, #0x8
0000000000861f00	mov	w21, #0xb0
0000000000861f04	mov	w19, w12
0000000000861f08	madd	x22, x26, x21, x20
0000000000861f0c	ldrh	w8, [x22, #0x6c]!
0000000000861f10	cbz	w8, 0x861f44
0000000000861f14	madd	x8, x26, x21, x20
0000000000861f18	ldrb	w8, [x8, #0x98]
0000000000861f1c	cbnz	w8, 0x861f44
0000000000861f20	madd	x8, x26, x21, x20
0000000000861f24	ldrb	w8, [x8, #0x89]
0000000000861f28	cbnz	w8, 0x861f44
0000000000861f2c	madd	x8, x26, x21, x20
0000000000861f30	ldrb	w8, [x8, #0x64]
0000000000861f34	cbnz	w8, 0x861f44
0000000000861f38	madd	x15, x26, x21, x20
0000000000861f3c	ldrb	w8, [x15, #0x63]!
0000000000861f40	cbz	w8, 0x861f5c
0000000000861f44	add	x26, x26, #0x1
0000000000861f48	add	x25, x25, #0xb0
0000000000861f4c	cmp	x26, x19
0000000000861f50	cset	w24, lo
0000000000861f54	b.ne	0x861f08
0000000000861f58	b	0x8622fc
0000000000861f5c	madd	x8, x26, x21, x20
0000000000861f60	ldrsb	w11, [x8, #0x5c]
0000000000861f64	and	x8, x11, #0xff
0000000000861f68	mov	x9, x25
0000000000861f6c	mov	x10, x8
0000000000861f70	cmp	w11, #0x1
0000000000861f74	b.lt	0x861f44
0000000000861f78	ldrh	w11, [x20, x9]
0000000000861f7c	smaddl	x11, w11, w21, x20
0000000000861f80	ldrb	w11, [x11, #0x63]
0000000000861f84	cbnz	w11, 0x861f44
0000000000861f88	add	x9, x9, #0x2
0000000000861f8c	subs	x10, x10, #0x1
0000000000861f90	b.ne	0x861f78
0000000000861f94	cmp	w8, #0x1
0000000000861f98	b.ne	0x861f44
0000000000861f9c	madd	x9, x26, x21, x20
0000000000861fa0	ldrb	w8, [x9, #0x48]!
0000000000861fa4	cmp	w8, #0x2
0000000000861fa8	b.ne	0x861f44
0000000000861fac	madd	x8, x26, x21, x20
0000000000861fb0	ldrb	w8, [x8, #0x5e]
0000000000861fb4	cbnz	w8, 0x861f44
0000000000861fb8	stp	x9, x15, [sp, #0x58]
0000000000861fbc	str	x14, [sp, #0x68]
0000000000861fc0	mov	x23, x0
0000000000861fc4	madd	x8, x26, x21, x20
0000000000861fc8	ldrb	w0, [x8, #0x6]
0000000000861fcc	bl	_get_endpoint_valence
0000000000861fd0	cmp	w0, #0x2
0000000000861fd4	b.ne	0x8622d4
0000000000861fd8	madd	x8, x26, x21, x20
0000000000861fdc	ldrh	w9, [x8, #0x8]
0000000000861fe0	smaddl	x8, w9, w21, x20
0000000000861fe4	ldrb	w8, [x8, #0x98]
0000000000861fe8	mov	x0, x23
0000000000861fec	ldp	w13, w12, [sp, #0x90]
0000000000861ff0	cbnz	w8, 0x8622dc
0000000000861ff4	smaddl	x8, w9, w21, x20
0000000000861ff8	ldrb	w8, [x8, #0x89]
0000000000861ffc	cbnz	w8, 0x8622dc
0000000000862000	smaddl	x8, w9, w21, x20
0000000000862004	ldrb	w0, [x8, #0x6]
0000000000862008	str	x9, [sp, #0x50]
000000000086200c	bl	_is_centerpoint_elem
0000000000862010	cbz	w0, 0x8622d4
0000000000862014	ldr	x11, [sp, #0x50]
0000000000862018	smaddl	x15, w11, w21, x20
000000000086201c	ldrsb	w8, [x15, #0x5c]!
0000000000862020	cmp	w8, #0x1
0000000000862024	mov	x0, x23
0000000000862028	ldp	w13, w12, [sp, #0x90]
000000000086202c	b.lt	0x8622dc
0000000000862030	mov	x16, #0x0
0000000000862034	madd	x8, x26, x21, x20
0000000000862038	add	x8, x8, #0x5d
000000000086203c	str	x8, [sp, #0x20]
0000000000862040	ldr	x14, [sp, #0x68]
0000000000862044	smaddl	x8, w11, w21, x14
0000000000862048	str	x8, [sp, #0x48]
000000000086204c	smaddl	x8, w11, w21, x20
0000000000862050	add	x17, x8, x16
0000000000862054	ldrb	w8, [x17, #0x48]!
0000000000862058	cmp	w8, #0x1
000000000086205c	b.ne	0x862158
0000000000862060	smaddl	x8, w11, w21, x20
0000000000862064	add	x8, x8, x16, lsl #1
0000000000862068	ldrh	w8, [x8, #0x8]
000000000086206c	smaddl	x9, w8, w21, x20
0000000000862070	ldrh	w9, [x9, #0x6c]
```

### `SetBondStereoEZ(StereoObj const&, LigandNode*, ccStereoCIP const&, bool)`

- **符号原名**：`__ZL15SetBondStereoEZRK9StereoObjP10LigandNodeRK11ccStereoCIPb` (761 行, 来自 `CoreChemistry`)

```asm
000000000000d670	sub	sp, sp, #0x160
000000000000d674	stp	x28, x27, [sp, #0x100]
000000000000d678	stp	x26, x25, [sp, #0x110]
000000000000d67c	stp	x24, x23, [sp, #0x120]
000000000000d680	stp	x22, x21, [sp, #0x130]
000000000000d684	stp	x20, x19, [sp, #0x140]
000000000000d688	stp	x29, x30, [sp, #0x150]
000000000000d68c	add	x29, sp, #0x150
000000000000d690	str	w3, [sp, #0x14]
000000000000d694	mov	x22, x2
000000000000d698	mov	x19, x1
000000000000d69c	mov	x20, x0
000000000000d6a0	ldr	w8, [x0, #0x4c]
000000000000d6a4	cmn	w8, #0x1
000000000000d6a8	b.eq	0xd734
000000000000d6ac	mov	w23, #0x0
000000000000d6b0	ldr	w1, [x20, #0x4c]
000000000000d6b4	mov	x0, x19
000000000000d6b8	bl	__ZNK8nomToken5NatchEi
000000000000d6bc	cmp	w23, w0
000000000000d6c0	b.ge	0xd734
000000000000d6c4	ldr	w1, [x20, #0x4c]
000000000000d6c8	mov	x0, x19
000000000000d6cc	mov	x2, x23
000000000000d6d0	bl	__ZNK8nomToken5BatchEii
000000000000d6d4	ldr	x8, [x19, #0x140]
000000000000d6d8	ldr	x8, [x8, w0, sxtw #3]
000000000000d6dc	cbz	x8, 0xd704
000000000000d6e0	ldr	w8, [x8, #0x1c]
000000000000d6e4	cmp	w8, #0x2
000000000000d6e8	b.ne	0xd704
000000000000d6ec	ldr	w1, [x20, #0x4c]
000000000000d6f0	mov	x0, x19
000000000000d6f4	mov	x2, x23
000000000000d6f8	bl	__ZNK8nomToken5BatchEii
000000000000d6fc	mov	x24, x0
000000000000d700	b	0xd708
000000000000d704	mov	w24, #-0x1
000000000000d708	add	w23, w23, #0x1
000000000000d70c	cmn	w24, #0x1
000000000000d710	b.eq	0xd6b0
000000000000d714	ldr	w8, [sp, #0x14]
000000000000d718	tbz	w8, #0x0, 0xd904
000000000000d71c	mov	x0, x22
000000000000d720	mov	x1, x24
000000000000d724	mov	w2, #0x1
000000000000d728	bl	__ZNK11ccStereoCIP13GetBondStereoEib
000000000000d72c	cmp	w0, #0x1
000000000000d730	b.ne	0xd904
000000000000d734	add	x21, x20, #0x30
000000000000d738	ldrsb	w8, [x20, #0x47]
000000000000d73c	tbnz	w8, #0x1f, 0xd758
000000000000d740	cbz	w8, 0xd900
000000000000d744	ldr	q0, [x21]
000000000000d748	str	q0, [sp, #0xa0]
000000000000d74c	ldr	x8, [x21, #0x10]
000000000000d750	str	x8, [sp, #0xb0]
000000000000d754	b	0xd76c
000000000000d758	ldr	x2, [x20, #0x38]
000000000000d75c	cbz	x2, 0xd900
000000000000d760	ldr	x1, [x21]
000000000000d764	add	x0, sp, #0xa0
000000000000d768	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
000000000000d76c	add	x23, x19, #0x260
000000000000d770	add	x26, x19, #0x2b8
000000000000d774	adrp	x27, 2312 ; 0x915000
000000000000d778	add	x27, x27, #0x4b1 ; literal pool for: "'"
000000000000d77c	add	x1, sp, #0xa0
000000000000d780	mov	x0, x19
000000000000d784	mov	w2, #0x0
000000000000d788	mov	w3, #0x1
000000000000d78c	mov	x4, #0x0
000000000000d790	bl	__ZNK8nomToken15LocantToAtomNumERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEbbPb
000000000000d794	mov	x25, x0
000000000000d798	cmn	w0, #0x1
000000000000d79c	b.eq	0xd8dc
000000000000d7a0	ldr	w8, [sp, #0x14]
000000000000d7a4	tbnz	w8, #0x0, 0xd840
000000000000d7a8	ldrb	w8, [sp, #0xb7]
000000000000d7ac	sxtb	w9, w8
000000000000d7b0	ldr	x10, [sp, #0xa8]
000000000000d7b4	cmp	w9, #0x0
000000000000d7b8	csel	x2, x10, x8, lt
000000000000d7bc	ldrb	w10, [x20, #0x47]
000000000000d7c0	sxtb	w9, w10
000000000000d7c4	ldr	x11, [x20, #0x38]
000000000000d7c8	cmp	w9, #0x0
000000000000d7cc	csel	x10, x11, x10, lt
000000000000d7d0	cmp	x2, x10
000000000000d7d4	b.ne	0xd820
000000000000d7d8	ldr	x10, [x21]
000000000000d7dc	cmp	w9, #0x0
000000000000d7e0	csel	x1, x10, x21, lt
000000000000d7e4	tbnz	w8, #0x7, 0xd814
000000000000d7e8	cbz	x2, 0xd840
000000000000d7ec	add	x9, sp, #0xa0
000000000000d7f0	ldrb	w10, [x9]
000000000000d7f4	ldrb	w11, [x1]
000000000000d7f8	cmp	w10, w11
000000000000d7fc	b.ne	0xd820
000000000000d800	add	x9, x9, #0x1
000000000000d804	add	x1, x1, #0x1
000000000000d808	subs	x8, x8, #0x1
000000000000d80c	b.ne	0xd7f0
000000000000d810	b	0xd840
000000000000d814	ldr	x0, [sp, #0xa0]
000000000000d818	bl	0x88967c ; symbol stub for: _memcmp
000000000000d81c	cbz	w0, 0xd840
000000000000d820	mov	x0, x23
000000000000d824	mov	x1, x25
000000000000d828	bl	__ZNK5ccSet5IsMemEi
000000000000d82c	tbnz	w0, #0x0, 0xd840
000000000000d830	mov	x0, x26
000000000000d834	mov	x1, x25
000000000000d838	bl	__ZNK5ccSet5IsMemEi
000000000000d83c	cbz	w0, 0xd8c0
000000000000d840	mov	w24, #0x0
000000000000d844	mov	x0, x19
000000000000d848	mov	x1, x25
000000000000d84c	bl	__ZNK8nomToken5NatchEi
000000000000d850	cmp	w24, w0
000000000000d854	b.ge	0xd8c0
000000000000d858	mov	x0, x19
000000000000d85c	mov	x1, x25
000000000000d860	mov	x2, x24
000000000000d864	bl	__ZNK8nomToken5BatchEii
000000000000d868	mov	x28, x0
000000000000d86c	mov	x0, x22
000000000000d870	mov	x1, x28
000000000000d874	mov	w2, #0x1
000000000000d878	bl	__ZNK11ccStereoCIP13GetBondStereoEib
000000000000d87c	cmp	w0, #0x1
000000000000d880	b.eq	0xd89c
000000000000d884	mov	x0, x22
000000000000d888	mov	x1, x28
000000000000d88c	mov	w2, #0x1
000000000000d890	bl	__ZNK11ccStereoCIP13GetBondStereoEib
000000000000d894	cmp	w0, #0x6
000000000000d898	b.ne	0xd8a4
000000000000d89c	add	w24, w24, #0x1
000000000000d8a0	b	0xd844
000000000000d8a4	mov	x0, x19
000000000000d8a8	mov	x1, x25
000000000000d8ac	mov	x2, x24
000000000000d8b0	bl	__ZNK8nomToken5BatchEii
000000000000d8b4	mov	x24, x0
000000000000d8b8	cmn	w0, #0x1
000000000000d8bc	b.ne	0xd8e0
000000000000d8c0	mov	x0, x19
000000000000d8c4	bl	__ZNK10LigandNode12HasAttachOutEv
000000000000d8c8	tbnz	w0, #0x0, 0xd8dc
000000000000d8cc	add	x0, sp, #0xa0
000000000000d8d0	mov	x1, x27
000000000000d8d4	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
000000000000d8d8	b	0xd77c
000000000000d8dc	mov	w24, #-0x1
000000000000d8e0	ldrsb	w8, [sp, #0xb7]
000000000000d8e4	tbz	w8, #0x1f, 0xd8f0
000000000000d8e8	ldr	x0, [sp, #0xa0]
000000000000d8ec	bl	0x889280 ; symbol stub for: __ZdlPv
000000000000d8f0	cmn	w25, #0x1
000000000000d8f4	b.ne	0xd904
000000000000d8f8	mov	w22, #0x0
000000000000d8fc	b	0xe0f0
000000000000d900	mov	w24, #-0x1
000000000000d904	add	x0, sp, #0xa0
000000000000d908	mov	w1, #-0x1
000000000000d90c	bl	__ZN5ccSetC1Ei
000000000000d910	add	x23, x19, #0x48
000000000000d914	mov	x0, x23
000000000000d918	mov	w1, #0x0
000000000000d91c	bl	__ZNK10ccMolecule11GetRingInfoEN10ccRingInfo14PerceptionTypeE
000000000000d920	mov	x25, x0
000000000000d924	ldr	x9, [x0, #0x428]
000000000000d928	ldr	x8, [x0, #0x420]
000000000000d92c	sub	x9, x9, x8
000000000000d930	lsr	x9, x9, #3
000000000000d934	cmp	w9, #0x1
000000000000d938	b.lt	0xd990
000000000000d93c	mov	x21, #0x0
000000000000d940	ldr	x26, [x8, x21, lsl #3]
000000000000d944	ldr	w0, [x26, #0x54]
000000000000d948	tbz	w0, #0x1f, 0xd958
000000000000d94c	mov	x0, x26
000000000000d950	bl	__ZNK5ccSet14CountTotalBitsEv
000000000000d954	str	w0, [x26, #0x54]
000000000000d958	cmp	w0, #0x7
000000000000d95c	b.gt	0xd974
000000000000d960	ldr	x8, [x25, #0x420]
000000000000d964	ldr	x8, [x8, x21, lsl #3]
000000000000d968	add	x1, x8, #0x58
000000000000d96c	add	x0, sp, #0xa0
000000000000d970	bl	__ZN5ccSetpLERKS_
000000000000d974	add	x21, x21, #0x1
000000000000d978	ldr	x9, [x25, #0x428]
000000000000d97c	ldr	x8, [x25, #0x420]
000000000000d980	sub	x9, x9, x8
000000000000d984	lsr	x9, x9, #3
000000000000d988	cmp	x21, w9, sxtw
000000000000d98c	b.lt	0xd940
000000000000d990	ldrb	w8, [x20, #0x47]
000000000000d994	sxtb	w9, w8
000000000000d998	ldr	x10, [x20, #0x38]
000000000000d99c	cmp	w9, #0x0
000000000000d9a0	csel	x8, x10, x8, lt
000000000000d9a4	cbz	x8, 0xda40
000000000000d9a8	mov	x26, x24
000000000000d9ac	mov	x24, x26
000000000000d9b0	cmn	w26, #0x1
000000000000d9b4	b.ne	0xde40
000000000000d9b8	mov	x0, x19
000000000000d9bc	bl	__ZNK10LigandNode12HasAttachOutEv
000000000000d9c0	cbz	w0, 0xded8
000000000000d9c4	add	x8, sp, #0x68
000000000000d9c8	mov	x0, x19
000000000000d9cc	bl	__ZN8nomToken34GetAtomColorsConsideringAttachOutsEv
000000000000d9d0	mov	w8, #0x400
000000000000d9d4	str	w8, [sp, #0x30]
000000000000d9d8	add	x0, sp, #0x48
000000000000d9dc	add	x2, sp, #0x30
000000000000d9e0	add	x6, sp, #0x68
000000000000d9e4	mov	x1, x23
000000000000d9e8	mov	x3, #0x0
000000000000d9ec	mov	x4, #0x0
000000000000d9f0	mov	w5, #0x0
000000000000d9f4	mov	x7, #0x0
000000000000d9f8	bl	__ZN10ccSymmetryC1ERK10ccMoleculeRKjPK5ccSetS7_tPK10ccSetArraySA_
000000000000d9fc	add	x0, sp, #0x48
000000000000da00	mov	w1, #0x0
000000000000da04	bl	__ZNK10ccSymmetry8PerceiveEb
000000000000da08	ldrb	w8, [x20, #0x47]
000000000000da0c	sxtb	w9, w8
000000000000da10	ldr	x10, [x20, #0x38]
000000000000da14	cmp	w9, #0x0
000000000000da18	csel	x8, x10, x8, lt
000000000000da1c	cbz	x8, 0xdcc8
000000000000da20	add	x1, x20, #0x30
000000000000da24	mov	x0, x19
000000000000da28	mov	w2, #0x0
000000000000da2c	mov	w3, #0x1
000000000000da30	mov	x4, #0x0
000000000000da34	bl	__ZNK8nomToken15LocantToAtomNumERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEbbPb
000000000000da38	mov	x25, x0
000000000000da3c	b	0xdccc
000000000000da40	cmn	w24, #0x1
000000000000da44	b.ne	0xde40
000000000000da48	add	x25, x19, #0x260
000000000000da4c	add	x21, x19, #0x2b8
000000000000da50	mov	w8, #0x1
000000000000da54	mov	w26, #-0x1
```

### `_CompareAllDisconnectedOrigInchiToRevInChI`

- **符号原名**：`_CompareAllDisconnectedOrigInchiToRevInChI` (756 行, 来自 `CoreChemistry`)

```asm
00000000008447b0	sub	sp, sp, #0x140
00000000008447b4	stp	x28, x27, [sp, #0xe0]
00000000008447b8	stp	x26, x25, [sp, #0xf0]
00000000008447bc	stp	x24, x23, [sp, #0x100]
00000000008447c0	stp	x22, x21, [sp, #0x110]
00000000008447c4	stp	x20, x19, [sp, #0x120]
00000000008447c8	stp	x29, x30, [sp, #0x130]
00000000008447cc	add	x29, sp, #0x130
00000000008447d0	str	x0, [sp, #0x50]
00000000008447d4	adrp	x8, 352 ; 0x9a4000
00000000008447d8	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000008447dc	ldr	x8, [x8]
00000000008447e0	stur	x8, [x29, #-0x60]
00000000008447e4	stp	xzr, xzr, [x1, #0xb8]
00000000008447e8	ldp	w9, w8, [x1, #0x28]
00000000008447ec	orr	w10, w8, w9
00000000008447f0	cbz	w10, 0x844cf4
00000000008447f4	mov	x26, x1
00000000008447f8	stp	xzr, xzr, [sp, #0x90]
00000000008447fc	stp	xzr, xzr, [x29, #-0x70]
0000000000844800	mov	x13, x1
0000000000844804	ldr	w10, [x13, #0x42]!
0000000000844808	ldur	w11, [x13, #-0x1e]
000000000084480c	ldur	w12, [x13, #-0x22]
0000000000844810	cmp	w11, w12
0000000000844814	csel	w14, w11, w12, gt
0000000000844818	cmp	w8, w9
000000000084481c	csel	w8, w8, w9, gt
0000000000844820	stp	x14, x8, [sp, #0x68]
0000000000844824	str	w2, [sp, #0x44]
0000000000844828	cmp	w2, #0x0
000000000084482c	cset	w28, ne
0000000000844830	cset	w11, eq
0000000000844834	cmp	w12, #0x0
0000000000844838	cset	w8, eq
000000000084483c	ldurh	w25, [x13, #-0x2]
0000000000844840	stur	w10, [sp, #0x9a]
0000000000844844	str	x13, [sp, #0x8]
0000000000844848	ldrh	w9, [x13, #0x4]
000000000084484c	strh	w9, [sp, #0x9e]
0000000000844850	cmp	w14, #0x1
0000000000844854	str	x11, [sp, #0x80]
0000000000844858	b.lt	0x84497c
000000000084485c	mov	x19, #0x0
0000000000844860	mov	x23, #0x0
0000000000844864	mov	w27, #0x0
0000000000844868	str	xzr, [sp, #0x60]
000000000084486c	str	wzr, [sp, #0x5c]
0000000000844870	orr	w24, w11, w8
0000000000844874	mov	w20, #0xa0
0000000000844878	add	x21, sp, #0x98
000000000084487c	mov	x0, x26
0000000000844880	mov	w1, #0x0
0000000000844884	mov	x2, x24
0000000000844888	mov	x3, x23
000000000084488c	bl	_bInpInchiComponentExists
0000000000844890	mov	x22, x24
0000000000844894	cbnz	w0, 0x8448b4
0000000000844898	mov	w22, #0x1
000000000084489c	mov	x0, x26
00000000008448a0	mov	w1, #0x0
00000000008448a4	mov	w2, #0x1
00000000008448a8	mov	x3, x23
00000000008448ac	bl	_bInpInchiComponentExists
00000000008448b0	cbz	w0, 0x844964
00000000008448b4	ldr	x8, [x26, w22, uxtw #3]
00000000008448b8	madd	x8, x23, x20, x8
00000000008448bc	ldr	w8, [x8, #0x98]
00000000008448c0	tbnz	w8, #0x1f, 0x844920
00000000008448c4	ldr	x9, [x26, #0x48]
00000000008448c8	cbz	x9, 0x844908
00000000008448cc	lsl	x8, x23, #3
00000000008448d0	ldrh	w8, [x9, x8]
00000000008448d4	add	x9, x9, x19
00000000008448d8	mov	w10, #0x2
00000000008448dc	ldrh	w11, [x9, x10]
00000000008448e0	ldrh	w12, [x21, x10]
00000000008448e4	add	w11, w12, w11
00000000008448e8	strh	w11, [x21, x10]
00000000008448ec	add	x10, x10, #0x2
00000000008448f0	cmp	x10, #0x8
00000000008448f4	b.ne	0x8448dc
00000000008448f8	ldr	w9, [sp, #0x5c]
00000000008448fc	add	w9, w9, #0x1
0000000000844900	str	w9, [sp, #0x5c]
0000000000844904	add	w25, w25, w8
0000000000844908	eor	w8, w22, #0x1
000000000084490c	add	w27, w8, w27
0000000000844910	ldr	x8, [sp, #0x60]
0000000000844914	add	w8, w8, #0x1
0000000000844918	str	x8, [sp, #0x60]
000000000084491c	b	0x844964
0000000000844920	ldr	x9, [x26, #0x68]
0000000000844924	cbz	x9, 0x844964
0000000000844928	mvn	w8, w8
000000000084492c	add	x9, x9, w8, uxtw #3
0000000000844930	ldrh	w8, [x9]
0000000000844934	mov	w10, #0x2
0000000000844938	ldrh	w11, [x9, x10]
000000000084493c	ldrh	w12, [x21, x10]
0000000000844940	add	w11, w12, w11
0000000000844944	strh	w11, [x21, x10]
0000000000844948	add	x10, x10, #0x2
000000000084494c	cmp	x10, #0x8
0000000000844950	b.ne	0x844938
0000000000844954	ldr	w9, [sp, #0x5c]
0000000000844958	add	w9, w9, #0x1
000000000084495c	str	w9, [sp, #0x5c]
0000000000844960	add	w25, w25, w8
0000000000844964	add	x23, x23, #0x1
0000000000844968	add	x19, x19, #0x8
000000000084496c	ldr	x8, [sp, #0x68]
0000000000844970	cmp	x23, x8
0000000000844974	b.ne	0x84487c
0000000000844978	b	0x844988
000000000084497c	str	wzr, [sp, #0x5c]
0000000000844980	str	xzr, [sp, #0x60]
0000000000844984	mov	w27, #0x0
0000000000844988	strh	w25, [sp, #0x98]
000000000084498c	ldr	w8, [sp, #0x44]
0000000000844990	cbz	w8, 0x8449a4
0000000000844994	ldr	w8, [x26, #0x28]
0000000000844998	cmp	w8, #0x0
000000000084499c	cset	w20, eq
00000000008449a0	b	0x8449a8
00000000008449a4	mov	w20, #0x1
00000000008449a8	str	w27, [sp, #0x24]
00000000008449ac	str	w25, [sp, #0x10]
00000000008449b0	ldr	x8, [sp, #0x70]
00000000008449b4	cmp	w8, #0x1
00000000008449b8	str	x26, [sp, #0x78]
00000000008449bc	b.lt	0x844b88
00000000008449c0	mov	x24, #0x0
00000000008449c4	mov	w21, #0x0
00000000008449c8	mov	w27, #0x0
00000000008449cc	mov	w19, #0x0
00000000008449d0	str	wzr, [sp, #0x8c]
00000000008449d4	add	x8, sp, #0x90
00000000008449d8	orr	x23, x8, #0x2
00000000008449dc	str	w20, [sp, #0x48]
00000000008449e0	mov	x0, x26
00000000008449e4	mov	w1, #0x1
00000000008449e8	mov	x2, x20
00000000008449ec	mov	x3, x24
00000000008449f0	bl	_bInpInchiComponentExists
00000000008449f4	cbnz	w0, 0x844a14
00000000008449f8	mov	w20, #0x1
00000000008449fc	mov	x0, x26
0000000000844a00	mov	w1, #0x1
0000000000844a04	mov	w2, #0x1
0000000000844a08	mov	x3, x24
0000000000844a0c	bl	_bInpInchiComponentExists
0000000000844a10	cbz	w0, 0x844b70
0000000000844a14	add	x8, x26, w20, uxtw #3
0000000000844a18	ldr	x8, [x8, #0x10]
0000000000844a1c	mov	w9, #0xa0
0000000000844a20	madd	x8, x24, x9, x8
0000000000844a24	ldr	w8, [x8, #0x98]
0000000000844a28	ldr	x9, [sp, #0x50]
0000000000844a2c	add	x9, x9, w20, uxtw #3
0000000000844a30	ldr	x22, [x9, #0x10]
0000000000844a34	mov	w20, #0x208
0000000000844a38	madd	x25, x24, x20, x22
0000000000844a3c	cmp	w8, #0x1
0000000000844a40	b.lt	0x844abc
0000000000844a44	mov	x0, x25
0000000000844a48	mov	w1, #0x0
0000000000844a4c	mov	w2, #0x1
0000000000844a50	mov	w3, #0x0
0000000000844a54	bl	_bRevInchiComponentExists
0000000000844a58	cbz	w0, 0x844aa0
0000000000844a5c	madd	x8, x24, x20, x22
0000000000844a60	ldr	x8, [x8, #0xd8]
0000000000844a64	ldr	x10, [x8, #0x8]
0000000000844a68	cbz	x10, 0x844aa0
0000000000844a6c	mov	x8, #0x0
0000000000844a70	ldrh	w9, [x10, #0x70]
0000000000844a74	add	x10, x10, #0x72
0000000000844a78	ldrh	w11, [x10, x8]
0000000000844a7c	ldrh	w12, [x23, x8]
0000000000844a80	add	w11, w12, w11
0000000000844a84	strh	w11, [x23, x8]
0000000000844a88	add	x8, x8, #0x2
0000000000844a8c	cmp	x8, #0x6
0000000000844a90	b.ne	0x844a78
0000000000844a94	ldr	w8, [sp, #0x8c]
0000000000844a98	add	w8, w8, w9
0000000000844a9c	str	w8, [sp, #0x8c]
0000000000844aa0	mov	x0, x25
0000000000844aa4	mov	w1, #0x0
0000000000844aa8	mov	w2, #0x0
0000000000844aac	mov	w3, #0x0
0000000000844ab0	bl	_bRevInchiComponentExists
0000000000844ab4	add	w19, w0, w19
0000000000844ab8	b	0x844b70
0000000000844abc	madd	x8, x24, x20, x22
0000000000844ac0	mov	w9, #0x208
0000000000844ac4	ldr	w20, [x8, #0xe8]
0000000000844ac8	cmp	w20, #0x1
0000000000844acc	b.lt	0x844b70
0000000000844ad0	mov	x26, #0x0
0000000000844ad4	madd	x8, x24, x9, x22
0000000000844ad8	add	x22, x8, #0xd8
0000000000844adc	mov	x0, x25
0000000000844ae0	mov	w1, #0x0
0000000000844ae4	ldr	x2, [sp, #0x80]
0000000000844ae8	mov	x3, x26
0000000000844aec	bl	_bRevInchiComponentExists
0000000000844af0	mov	x8, x28
0000000000844af4	cbnz	w0, 0x844b14
0000000000844af8	mov	x0, x25
0000000000844afc	mov	w1, #0x0
0000000000844b00	mov	w2, #0x1
0000000000844b04	mov	x3, x26
0000000000844b08	bl	_bRevInchiComponentExists
0000000000844b0c	mov	w8, #0x0
0000000000844b10	cbz	w0, 0x844b64
0000000000844b14	ldr	x9, [x22]
0000000000844b18	add	x9, x9, x26, lsl #4
0000000000844b1c	ldr	x11, [x9, #0x8]
0000000000844b20	cbz	x11, 0x844b58
0000000000844b24	mov	x9, #0x0
0000000000844b28	ldrh	w10, [x11, #0x70]
0000000000844b2c	add	x11, x11, #0x72
0000000000844b30	ldrh	w12, [x11, x9]
0000000000844b34	ldrh	w13, [x23, x9]
0000000000844b38	add	w12, w13, w12
0000000000844b3c	strh	w12, [x23, x9]
0000000000844b40	add	x9, x9, #0x2
0000000000844b44	cmp	x9, #0x6
0000000000844b48	b.ne	0x844b30
0000000000844b4c	ldr	w9, [sp, #0x8c]
0000000000844b50	add	w9, w9, w10
0000000000844b54	str	w9, [sp, #0x8c]
0000000000844b58	add	w21, w21, w8
0000000000844b5c	add	w19, w19, w8
0000000000844b60	add	w27, w27, #0x1
0000000000844b64	add	x26, x26, #0x1
0000000000844b68	cmp	x26, x20
0000000000844b6c	b.ne	0x844adc
0000000000844b70	add	x24, x24, #0x1
0000000000844b74	ldp	x8, x26, [sp, #0x70]
0000000000844b78	cmp	x24, x8
0000000000844b7c	ldr	w20, [sp, #0x48]
0000000000844b80	b.ne	0x8449e0
0000000000844b84	b	0x844b98
0000000000844b88	str	wzr, [sp, #0x8c]
0000000000844b8c	mov	w19, #0x0
0000000000844b90	mov	w27, #0x0
0000000000844b94	mov	w21, #0x0
```

### `ConvertAromaticRings(CdSelection const&)`

- **符号原名**：`__Z20ConvertAromaticRingsRK11CdSelection` (554 行, 来自 `ChemDrawBase`)

```asm
0000000000195824	sub	sp, sp, #0x130
0000000000195828	stp	x28, x27, [sp, #0xd0]
000000000019582c	stp	x26, x25, [sp, #0xe0]
0000000000195830	stp	x24, x23, [sp, #0xf0]
0000000000195834	stp	x22, x21, [sp, #0x100]
0000000000195838	stp	x20, x19, [sp, #0x110]
000000000019583c	stp	x29, x30, [sp, #0x120]
0000000000195840	add	x29, sp, #0x120
0000000000195844	mov	x19, x0
0000000000195848	sub	x8, x29, #0x70
000000000019584c	add	x20, x8, #0x8
0000000000195850	stp	xzr, xzr, [x29, #-0x68]
0000000000195854	stur	x20, [x29, #-0x70]
0000000000195858	ldr	x8, [x0]
000000000019585c	ldr	x8, [x8, #0xf0]
0000000000195860	blr	x8
0000000000195864	ldr	x8, [x19, #0x28]
0000000000195868	ldr	x8, [x8]
000000000019586c	mov	x21, x8
0000000000195870	ldr	x8, [x19]
0000000000195874	ldr	x8, [x8, #0xf0]
0000000000195878	mov	x0, x19
000000000019587c	blr	x8
0000000000195880	ldr	x8, [x19, #0x28]
0000000000195884	add	x8, x8, #0x8
0000000000195888	cmp	x21, x8
000000000019588c	b.eq	0x19590c
0000000000195890	ldr	x8, [x21, #0x20]
0000000000195894	cbz	x8, 0x1958d8
0000000000195898	ldr	w9, [x8, #0x10c]
000000000019589c	cmp	w9, #0x2
00000000001958a0	b.ne	0x1958d8
00000000001958a4	ldrb	w9, [x8, #0x108]
00000000001958a8	tbz	w9, #0x6, 0x1958d8
00000000001958ac	ldp	x9, x8, [x8, #0xf0]
00000000001958b0	stp	x9, x8, [sp, #0x60]
00000000001958b4	sub	x0, x29, #0x70
00000000001958b8	add	x1, sp, #0x60
00000000001958bc	bl	__ZNSt3__16__treeINS_12__value_typeIP6CDAtomS3_EENS_19__map_value_compareIS3_S4_14CompareByIndexLb1EEENS_9allocatorIS4_EEE15__emplace_multiIJNS_4pairIKS3_S3_EEEEENS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEDpOT_
00000000001958c0	ldr	x8, [x21, #0x20]
00000000001958c4	ldp	x8, x9, [x8, #0xf0]
00000000001958c8	stp	x9, x8, [sp, #0x60]
00000000001958cc	sub	x0, x29, #0x70
00000000001958d0	add	x1, sp, #0x60
00000000001958d4	bl	__ZNSt3__16__treeINS_12__value_typeIP6CDAtomS3_EENS_19__map_value_compareIS3_S4_14CompareByIndexLb1EEENS_9allocatorIS4_EEE15__emplace_multiIJNS_4pairIKS3_S3_EEEEENS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEDpOT_
00000000001958d8	ldr	x9, [x21, #0x8]
00000000001958dc	cbz	x9, 0x1958f4
00000000001958e0	ldr	x10, [x9]
00000000001958e4	mov	x8, x9
00000000001958e8	mov	x9, x10
00000000001958ec	cbnz	x10, 0x1958e0
00000000001958f0	b	0x19586c
00000000001958f4	ldr	x8, [x21, #0x10]
00000000001958f8	ldr	x9, [x8]
00000000001958fc	cmp	x9, x21
0000000000195900	mov	x21, x8
0000000000195904	b.ne	0x1958f4
0000000000195908	b	0x19586c
000000000019590c	ldur	x8, [x29, #-0x60]
0000000000195910	cbz	x8, 0x195fcc
0000000000195914	adrp	x22, 1399 ; 0x70c000
0000000000195918	add	x22, x22, #0x768
000000000019591c	ldrh	w8, [x22]
0000000000195920	add	w8, w8, #0x1
0000000000195924	strh	w8, [x22]
0000000000195928	sub	x8, x29, #0x88
000000000019592c	add	x8, x8, #0x8
0000000000195930	stp	xzr, xzr, [x29, #-0x80]
0000000000195934	stur	x8, [x29, #-0x88]
0000000000195938	ldur	x23, [x29, #-0x70]
000000000019593c	cmp	x23, x20
0000000000195940	b.eq	0x195e14
0000000000195944	add	x8, sp, #0x60
0000000000195948	add	x21, x8, #0x8
000000000019594c	ldr	x8, [x23, #0x8]
0000000000195950	mov	x10, x8
0000000000195954	mov	x9, x23
0000000000195958	cbz	x8, 0x19596c
000000000019595c	mov	x24, x10
0000000000195960	ldr	x10, [x10]
0000000000195964	cbnz	x10, 0x19595c
0000000000195968	b	0x195980
000000000019596c	ldr	x24, [x9, #0x10]
0000000000195970	ldr	x10, [x24]
0000000000195974	cmp	x10, x9
0000000000195978	mov	x9, x24
000000000019597c	b.ne	0x19596c
0000000000195980	cmp	x24, x20
0000000000195984	b.eq	0x195a18
0000000000195988	ldr	x2, [x23, #0x20]
000000000019598c	ldr	x8, [x24, #0x20]
0000000000195990	cmp	x2, x8
0000000000195994	b.ne	0x195a14
0000000000195998	ldr	x1, [x23, #0x28]
000000000019599c	ldr	x3, [x24, #0x28]
00000000001959a0	add	x0, sp, #0x30
00000000001959a4	bl	__ZN8BondPairC2EP6CDAtomS1_S1_
00000000001959a8	ldr	x8, [x23, #0x20]
00000000001959ac	str	x8, [sp, #0x60]
00000000001959b0	ldr	q0, [sp, #0x30]
00000000001959b4	str	q0, [x21]
00000000001959b8	ldr	x8, [sp, #0x40]
00000000001959bc	str	x8, [x21, #0x10]
00000000001959c0	ldur	q0, [sp, #0x48]
00000000001959c4	str	q0, [sp, #0x80]
00000000001959c8	ldr	d0, [sp, #0x58]
00000000001959cc	str	d0, [sp, #0x90]
00000000001959d0	sub	x0, x29, #0x88
00000000001959d4	add	x1, sp, #0x60
00000000001959d8	bl	__ZNSt3__16__treeINS_12__value_typeIP6CDAtom8BondPairEENS_19__map_value_compareIS3_S5_14CompareByIndexLb1EEENS_9allocatorIS5_EEE15__emplace_multiIJNS_4pairIKS3_S4_EEEEENS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEDpOT_
00000000001959dc	ldr	x9, [x24, #0x8]
00000000001959e0	cbz	x9, 0x1959f4
00000000001959e4	mov	x8, x9
00000000001959e8	ldr	x9, [x9]
00000000001959ec	cbnz	x9, 0x1959e4
00000000001959f0	b	0x195a08
00000000001959f4	ldr	x8, [x24, #0x10]
00000000001959f8	ldr	x9, [x8]
00000000001959fc	cmp	x9, x24
0000000000195a00	mov	x24, x8
0000000000195a04	b.ne	0x1959f4
0000000000195a08	mov	x24, x8
0000000000195a0c	cmp	x8, x20
0000000000195a10	b.ne	0x195988
0000000000195a14	ldr	x8, [x23, #0x8]
0000000000195a18	cbz	x8, 0x195a2c
0000000000195a1c	mov	x9, x8
0000000000195a20	ldr	x8, [x8]
0000000000195a24	cbnz	x8, 0x195a1c
0000000000195a28	b	0x195a40
0000000000195a2c	ldr	x9, [x23, #0x10]
0000000000195a30	ldr	x8, [x9]
0000000000195a34	cmp	x8, x23
0000000000195a38	mov	x23, x9
0000000000195a3c	b.ne	0x195a2c
0000000000195a40	mov	x23, x9
0000000000195a44	cmp	x9, x20
0000000000195a48	b.ne	0x19594c
0000000000195a4c	ldur	x8, [x29, #-0x78]
0000000000195a50	cbz	x8, 0x195e14
0000000000195a54	add	x8, sp, #0x30
0000000000195a58	add	x20, x8, #0x10
0000000000195a5c	add	x8, sp, #0x18
0000000000195a60	add	x23, x8, #0x8
0000000000195a64	mov	x8, sp
0000000000195a68	add	x24, x8, #0x8
0000000000195a6c	mov	x25, #0x7ffffffffffffff8
0000000000195a70	mov	x26, #0x1fffffffffffffff
0000000000195a74	stp	xzr, xzr, [sp, #0x60]
0000000000195a78	str	xzr, [sp, #0x70]
0000000000195a7c	ldur	x8, [x29, #-0x88]
0000000000195a80	add	x1, x8, #0x28
0000000000195a84	add	x0, sp, #0x60
0000000000195a88	bl	__ZNSt3__16vectorI8BondPairNS_9allocatorIS1_EEE21__push_back_slow_pathIRKS1_EEvOT_
0000000000195a8c	ldur	x21, [x29, #-0x88]
0000000000195a90	sub	x0, x29, #0x88
0000000000195a94	mov	x1, x21
0000000000195a98	bl	__ZNSt3__16__treeINS_12__value_typeIP6CDAtom8BondPairEENS_19__map_value_compareIS3_S5_14CompareByIndexLb1EEENS_9allocatorIS5_EEE21__remove_node_pointerEPNS_11__tree_nodeIS5_PvEE
0000000000195a9c	mov	x0, x21
0000000000195aa0	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000195aa4	ldp	x21, x8, [sp, #0x60]
0000000000195aa8	ldr	x9, [x21, #0x8]
0000000000195aac	mov	x1, x8
0000000000195ab0	ldr	x10, [x1, #-0x20]!
0000000000195ab4	cmp	x9, x10
0000000000195ab8	b.eq	0x195b84
0000000000195abc	sub	x0, x29, #0x88
0000000000195ac0	bl	__ZNSt3__16__treeINS_12__value_typeIP6CDAtom8BondPairEENS_19__map_value_compareIS3_S5_14CompareByIndexLb1EEENS_9allocatorIS5_EEE19__equal_range_multiIS3_EENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEESJ_EERKT_
0000000000195ac4	mov	x21, x0
0000000000195ac8	cmp	x0, x1
0000000000195acc	b.eq	0x195b70
0000000000195ad0	ldr	x8, [sp, #0x68]
0000000000195ad4	ldur	x8, [x8, #-0x28]
0000000000195ad8	ldr	x9, [x21, #0x28]
0000000000195adc	cmp	x9, x8
0000000000195ae0	b.eq	0x195b20
0000000000195ae4	ldr	x10, [x21, #0x8]
0000000000195ae8	cbz	x10, 0x195afc
0000000000195aec	mov	x9, x10
0000000000195af0	ldr	x10, [x10]
0000000000195af4	cbnz	x10, 0x195aec
0000000000195af8	b	0x195b10
0000000000195afc	ldr	x9, [x21, #0x10]
0000000000195b00	ldr	x10, [x9]
0000000000195b04	cmp	x10, x21
0000000000195b08	mov	x21, x9
0000000000195b0c	b.ne	0x195afc
0000000000195b10	mov	x21, x9
0000000000195b14	cmp	x9, x1
0000000000195b18	b.ne	0x195ad8
0000000000195b1c	b	0x195b70
0000000000195b20	cmp	x21, x1
0000000000195b24	b.eq	0x195b70
0000000000195b28	add	x1, x21, #0x28
0000000000195b2c	ldp	x8, x9, [sp, #0x68]
0000000000195b30	cmp	x8, x9
0000000000195b34	b.eq	0x195b64
0000000000195b38	ldr	q0, [x1]
0000000000195b3c	ldr	x9, [x1, #0x10]
0000000000195b40	str	x9, [x8, #0x10]
0000000000195b44	str	q0, [x8]
0000000000195b48	ldr	q0, [x21, #0x40]
0000000000195b4c	stur	q0, [x8, #0x18]
0000000000195b50	ldr	d0, [x21, #0x50]
0000000000195b54	str	d0, [x8, #0x28]
0000000000195b58	add	x8, x8, #0x30
0000000000195b5c	str	x8, [sp, #0x68]
0000000000195b60	b	0x195a90
0000000000195b64	add	x0, sp, #0x60
0000000000195b68	bl	__ZNSt3__16vectorI8BondPairNS_9allocatorIS1_EEE21__push_back_slow_pathIRKS1_EEvOT_
0000000000195b6c	b	0x195a90
0000000000195b70	ldp	x21, x8, [sp, #0x60]
0000000000195b74	ldr	x9, [x21, #0x8]
0000000000195b78	ldur	x10, [x8, #-0x20]
0000000000195b7c	cmp	x9, x10
0000000000195b80	b.ne	0x195e00
0000000000195b84	stp	xzr, xzr, [sp, #0x30]
0000000000195b88	str	xzr, [sp, #0x40]
0000000000195b8c	cmp	x21, x8
0000000000195b90	b.eq	0x195c50
0000000000195b94	ldp	x8, x9, [sp, #0x38]
0000000000195b98	cmp	x8, x9
0000000000195b9c	b.eq	0x195bb0
0000000000195ba0	ldr	x9, [x21]
0000000000195ba4	str	x9, [x8], #0x8
0000000000195ba8	str	x8, [sp, #0x38]
0000000000195bac	b	0x195c38
0000000000195bb0	ldr	x9, [sp, #0x30]
0000000000195bb4	sub	x8, x8, x9
0000000000195bb8	asr	x27, x8, #3
0000000000195bbc	add	x9, x27, #0x1
0000000000195bc0	lsr	x10, x9, #61
0000000000195bc4	cbnz	x10, 0x195ff8
0000000000195bc8	asr	x10, x8, #2
0000000000195bcc	cmp	x10, x9
0000000000195bd0	csel	x9, x10, x9, hi
0000000000195bd4	cmp	x8, x25
0000000000195bd8	csel	x1, x9, x26, lo
0000000000195bdc	cbz	x1, 0x195bec
0000000000195be0	mov	x0, x20
0000000000195be4	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP6CDAtomEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
0000000000195be8	b	0x195bf0
0000000000195bec	mov	x0, #0x0
0000000000195bf0	add	x9, x0, x27, lsl #3
0000000000195bf4	ldr	x8, [x21]
0000000000195bf8	mov	x10, x9
0000000000195bfc	str	x8, [x10], #0x8
0000000000195c00	ldp	x11, x8, [sp, #0x30]
0000000000195c04	cmp	x8, x11
0000000000195c08	b.eq	0x195c20
```

### `__GLOBAL__sub_I_StereoManipulator.cpp`

- **符号原名**：`__GLOBAL__sub_I_StereoManipulator.cpp` (542 行, 来自 `ChemDrawBase`)

```asm
00000000004b656c	stp	x29, x30, [sp, #-0x10]!
00000000004b6570	mov	x29, sp
00000000004b6574	adrp	x0, 540 ; 0x6d2000
00000000004b6578	add	x0, x0, #0xab4
00000000004b657c	mov	w1, #0x0
00000000004b6580	mov	w2, #0x0
00000000004b6584	mov	w3, #0x0
00000000004b6588	bl	0x5744bc ; symbol stub for: __ZN5Avoid6VertIDC1Ejtt
00000000004b658c	adrp	x8, 451 ; 0x679000
00000000004b6590	ldr	x8, [x8, #0x6c0] ; literal pool symbol address: __ZN5Avoid6VertID18PROP_OrthShapeEdgeE
00000000004b6594	ldrh	w3, [x8]
00000000004b6598	adrp	x0, 540 ; 0x6d2000
00000000004b659c	add	x0, x0, #0xabc
00000000004b65a0	mov	w1, #0x0
00000000004b65a4	mov	w2, #0x0
00000000004b65a8	bl	0x5744bc ; symbol stub for: __ZN5Avoid6VertIDC1Ejtt
00000000004b65ac	ldp	x29, x30, [sp], #0x10
00000000004b65b0	ret
-[CDTemplateDocument init]:
00000000004b65b4	sub	sp, sp, #0x30
00000000004b65b8	stp	x20, x19, [sp, #0x10]
00000000004b65bc	stp	x29, x30, [sp, #0x20]
00000000004b65c0	add	x29, sp, #0x20
00000000004b65c4	adrp	x8, 530 ; 0x6c8000
00000000004b65c8	ldr	x8, [x8, #0xe00] ; Objc class ref: bad class ref
00000000004b65cc	stp	x0, x8, [sp]
00000000004b65d0	adrp	x8, 528 ; 0x6c6000
00000000004b65d4	ldr	x1, [x8, #0x18]
00000000004b65d8	mov	x20, #0x0
00000000004b65dc	mov	x0, sp
00000000004b65e0	bl	0x575f98 ; Objc message: _objc_msgSendSuper2
00000000004b65e4	mov	x19, x0
00000000004b65e8	cbz	x0, 0x4b6624
00000000004b65ec	adrp	x8, 530 ; 0x6c8000
00000000004b65f0	ldr	x0, [x8, #0x7a0] ; Objc class ref: bad class ref
00000000004b65f4	mov	x20, x19
00000000004b65f8	bl	0x575ed8 ; symbol stub for: _objc_alloc
00000000004b65fc	mov	x20, x19
00000000004b6600	mov	x2, x19
00000000004b6604	mov	x3, #0x0
00000000004b6608	bl	"_objc_msgSend$initWithTemplateDocument:fileURL:"
00000000004b660c	adrp	x8, 531 ; 0x6c9000
00000000004b6610	ldrsw	x9, [x8, #0x16c]
00000000004b6614	ldr	x8, [x19, x9]
00000000004b6618	str	x0, [x19, x9]
00000000004b661c	mov	x0, x8
00000000004b6620	bl	0x575fd4 ; symbol stub for: _objc_release
00000000004b6624	mov	x0, x19
00000000004b6628	ldp	x29, x30, [sp, #0x20]
00000000004b662c	ldp	x20, x19, [sp, #0x10]
00000000004b6630	add	sp, sp, #0x30
00000000004b6634	ret
00000000004b6638	mov	x19, x0
00000000004b663c	mov	x0, x20
00000000004b6640	bl	0x575fd4 ; symbol stub for: _objc_release
00000000004b6644	mov	x0, x19
00000000004b6648	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
-[CDTemplateDocument initForURL:withContentsOfURL:ofType:error:]:
00000000004b664c	sub	sp, sp, #0x50
00000000004b6650	stp	x24, x23, [sp, #0x10]
00000000004b6654	stp	x22, x21, [sp, #0x20]
00000000004b6658	stp	x20, x19, [sp, #0x30]
00000000004b665c	stp	x29, x30, [sp, #0x40]
00000000004b6660	add	x29, sp, #0x40
00000000004b6664	mov	x23, x5
00000000004b6668	mov	x21, x4
00000000004b666c	mov	x20, x3
00000000004b6670	mov	x24, x0
00000000004b6674	mov	x0, x2
00000000004b6678	bl	0x575fe0 ; symbol stub for: _objc_retain
00000000004b667c	mov	x19, x0
00000000004b6680	mov	x0, x20
00000000004b6684	bl	0x575fe0 ; symbol stub for: _objc_retain
00000000004b6688	mov	x20, x0
00000000004b668c	mov	x0, x21
00000000004b6690	bl	0x575fe0 ; symbol stub for: _objc_retain
00000000004b6694	mov	x22, x0
00000000004b6698	adrp	x8, 530 ; 0x6c8000
00000000004b669c	ldr	x8, [x8, #0xe00] ; Objc class ref: bad class ref
00000000004b66a0	stp	x24, x8, [sp]
00000000004b66a4	adrp	x8, 528 ; 0x6c6000
00000000004b66a8	ldr	x1, [x8, #0x28]
00000000004b66ac	mov	x21, #0x0
00000000004b66b0	mov	x0, sp
00000000004b66b4	mov	x2, x19
00000000004b66b8	mov	x3, x20
00000000004b66bc	mov	x4, x22
00000000004b66c0	mov	x5, x23
00000000004b66c4	bl	0x575f98 ; Objc message: _objc_msgSendSuper2
00000000004b66c8	mov	x21, x0
00000000004b66cc	cbz	x0, 0x4b6730
00000000004b66d0	cbz	x19, 0x4b6700
00000000004b66d4	adrp	x2, 506 ; 0x6b0000
00000000004b66d8	add	x2, x2, #0xef8 ; Objc cfstring ref: @"bad cfstring ref"
00000000004b66dc	mov	x0, x22
00000000004b66e0	bl	"_objc_msgSend$isEqualToString:"
00000000004b66e4	cbz	w0, 0x4b6700
00000000004b66e8	adrp	x8, 530 ; 0x6c8000
00000000004b66ec	ldr	x0, [x8, #0x9a8] ; Objc class ref: bad class ref
00000000004b66f0	mov	x2, x21
00000000004b66f4	mov	x3, x19
00000000004b66f8	bl	"_objc_msgSend$setWrapperForTemplateDocument:withURL:"
00000000004b66fc	b	0x4b6730
00000000004b6700	adrp	x8, 530 ; 0x6c8000
00000000004b6704	ldr	x0, [x8, #0x780] ; Objc class ref: bad class ref
00000000004b6708	bl	_objc_msgSend$sharedTemplateManager
00000000004b670c	mov	x29, x29
00000000004b6710	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000004b6714	mov	x23, x0
00000000004b6718	adrp	x8, 531 ; 0x6c9000
00000000004b671c	ldrsw	x8, [x8, #0x16c]
00000000004b6720	ldr	x2, [x21, x8]
00000000004b6724	bl	"_objc_msgSend$addTemplateWrapper:"
00000000004b6728	mov	x0, x23
00000000004b672c	bl	0x575fd4 ; symbol stub for: _objc_release
00000000004b6730	mov	x0, x22
00000000004b6734	bl	0x575fd4 ; symbol stub for: _objc_release
00000000004b6738	mov	x0, x20
00000000004b673c	bl	0x575fd4 ; symbol stub for: _objc_release
00000000004b6740	mov	x0, x19
00000000004b6744	bl	0x575fd4 ; symbol stub for: _objc_release
00000000004b6748	mov	x0, x21
00000000004b674c	ldp	x29, x30, [sp, #0x40]
00000000004b6750	ldp	x20, x19, [sp, #0x30]
00000000004b6754	ldp	x22, x21, [sp, #0x20]
00000000004b6758	ldp	x24, x23, [sp, #0x10]
00000000004b675c	add	sp, sp, #0x50
00000000004b6760	ret
00000000004b6764	mov	x1, x23
00000000004b6768	mov	x23, x0
00000000004b676c	mov	x0, x1
00000000004b6770	bl	0x575fd4 ; symbol stub for: _objc_release
00000000004b6774	b	0x4b677c
00000000004b6778	mov	x23, x0
00000000004b677c	mov	x0, x22
00000000004b6780	bl	0x575fd4 ; symbol stub for: _objc_release
00000000004b6784	mov	x0, x20
00000000004b6788	bl	0x575fd4 ; symbol stub for: _objc_release
00000000004b678c	mov	x0, x19
00000000004b6790	bl	0x575fd4 ; symbol stub for: _objc_release
00000000004b6794	mov	x0, x21
00000000004b6798	bl	0x575fd4 ; symbol stub for: _objc_release
00000000004b679c	mov	x0, x23
00000000004b67a0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
-[CDTemplateDocument initWithContentsOfURL:ofType:error:]:
00000000004b67a4	sub	sp, sp, #0x40
00000000004b67a8	stp	x22, x21, [sp, #0x10]
00000000004b67ac	stp	x20, x19, [sp, #0x20]
00000000004b67b0	stp	x29, x30, [sp, #0x30]
00000000004b67b4	add	x29, sp, #0x30
00000000004b67b8	mov	x22, x4
00000000004b67bc	mov	x20, x3
00000000004b67c0	mov	x21, x0
00000000004b67c4	mov	x0, x2
00000000004b67c8	bl	0x575fe0 ; symbol stub for: _objc_retain
00000000004b67cc	mov	x19, x0
00000000004b67d0	mov	x0, x20
00000000004b67d4	bl	0x575fe0 ; symbol stub for: _objc_retain
00000000004b67d8	mov	x20, x0
00000000004b67dc	adrp	x8, 530 ; 0x6c8000
00000000004b67e0	ldr	x8, [x8, #0xe00] ; Objc class ref: bad class ref
00000000004b67e4	stp	x21, x8, [sp]
00000000004b67e8	adrp	x8, 528 ; 0x6c6000
00000000004b67ec	ldr	x1, [x8, #0x80]
00000000004b67f0	mov	x21, #0x0
00000000004b67f4	mov	x0, sp
00000000004b67f8	mov	x2, x19
00000000004b67fc	mov	x3, x20
00000000004b6800	mov	x4, x22
00000000004b6804	bl	0x575f98 ; Objc message: _objc_msgSendSuper2
00000000004b6808	mov	x22, x0
00000000004b680c	cbz	x0, 0x4b6828
00000000004b6810	adrp	x8, 530 ; 0x6c8000
00000000004b6814	ldr	x0, [x8, #0x9a8] ; Objc class ref: bad class ref
00000000004b6818	mov	x21, x22
00000000004b681c	mov	x2, x22
00000000004b6820	mov	x3, x19
00000000004b6824	bl	"_objc_msgSend$setWrapperForTemplateDocument:withURL:"
00000000004b6828	mov	x0, x20
00000000004b682c	bl	0x575fd4 ; symbol stub for: _objc_release
00000000004b6830	mov	x0, x19
00000000004b6834	bl	0x575fd4 ; symbol stub for: _objc_release
00000000004b6838	mov	x0, x22
00000000004b683c	ldp	x29, x30, [sp, #0x30]
00000000004b6840	ldp	x20, x19, [sp, #0x20]
00000000004b6844	ldp	x22, x21, [sp, #0x10]
00000000004b6848	add	sp, sp, #0x40
00000000004b684c	ret
00000000004b6850	mov	x22, x0
00000000004b6854	mov	x0, x20
00000000004b6858	bl	0x575fd4 ; symbol stub for: _objc_release
00000000004b685c	mov	x0, x19
00000000004b6860	bl	0x575fd4 ; symbol stub for: _objc_release
00000000004b6864	mov	x0, x21
00000000004b6868	bl	0x575fd4 ; symbol stub for: _objc_release
00000000004b686c	mov	x0, x22
00000000004b6870	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
-[CDTemplateDocument numberOfRows]:
00000000004b6874	stp	x29, x30, [sp, #-0x10]!
00000000004b6878	mov	x29, sp
00000000004b687c	bl	_objc_msgSend$documentModel
00000000004b6880	ldrsh	x0, [x0, #0x1da]
00000000004b6884	ldp	x29, x30, [sp], #0x10
00000000004b6888	ret
-[CDTemplateDocument numberOfColumns]:
00000000004b688c	stp	x29, x30, [sp, #-0x10]!
00000000004b6890	mov	x29, sp
00000000004b6894	bl	_objc_msgSend$documentModel
00000000004b6898	ldrsh	x0, [x0, #0x1dc]
00000000004b689c	ldp	x29, x30, [sp], #0x10
00000000004b68a0	ret
+[CDTemplateDocument keyPathsForValuesAffectingValueForKey:]:
00000000004b68a4	sub	sp, sp, #0x40
00000000004b68a8	stp	x22, x21, [sp, #0x10]
00000000004b68ac	stp	x20, x19, [sp, #0x20]
00000000004b68b0	stp	x29, x30, [sp, #0x30]
00000000004b68b4	add	x29, sp, #0x30
00000000004b68b8	mov	x20, x0
00000000004b68bc	mov	x0, x2
00000000004b68c0	bl	0x575fe0 ; symbol stub for: _objc_retain
00000000004b68c4	mov	x19, x0
00000000004b68c8	adrp	x8, 530 ; 0x6c8000
00000000004b68cc	ldr	x8, [x8, #0xe08] ; Objc class ref: bad class ref
00000000004b68d0	stp	x20, x8, [sp]
00000000004b68d4	adrp	x8, 528 ; 0x6c6000
00000000004b68d8	ldr	x1, [x8, #0x5b0]
00000000004b68dc	mov	x0, sp
00000000004b68e0	mov	x2, x19
00000000004b68e4	bl	0x575f98 ; Objc message: _objc_msgSendSuper2
00000000004b68e8	mov	x29, x29
00000000004b68ec	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000004b68f0	mov	x20, x0
00000000004b68f4	adrp	x2, 507 ; 0x6b1000
00000000004b68f8	add	x2, x2, #0x378 ; Objc cfstring ref: @"bad cfstring ref"
00000000004b68fc	mov	x0, x19
00000000004b6900	bl	"_objc_msgSend$isEqualToString:"
00000000004b6904	cbz	w0, 0x4b6930
00000000004b6908	adrp	x2, 511 ; 0x6b5000
00000000004b690c	add	x2, x2, #0x4e0
00000000004b6910	mov	x0, x20
00000000004b6914	bl	"_objc_msgSend$setByAddingObjectsFromArray:"
00000000004b6918	mov	x29, x29
00000000004b691c	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000004b6920	mov	x21, x0
00000000004b6924	mov	x0, x20
00000000004b6928	bl	0x575fd4 ; symbol stub for: _objc_release
00000000004b692c	mov	x20, x21
00000000004b6930	mov	x0, x19
00000000004b6934	bl	0x575fd4 ; symbol stub for: _objc_release
00000000004b6938	mov	x0, x20
```

### `RelocateAromaticCircle(CDGraphic*, CDObjectSet<CDBond> const*, CDObjectSet<CDBond> const&)`

- **符号原名**：`__Z22RelocateAromaticCircleP9CDGraphicPK11CDObjectSetI6CDBondERS4_` (512 行, 来自 `ChemDrawBase`)

```asm
0000000000025d38	stp	d11, d10, [sp, #-0x80]!
0000000000025d3c	stp	d9, d8, [sp, #0x10]
0000000000025d40	stp	x28, x27, [sp, #0x20]
0000000000025d44	stp	x26, x25, [sp, #0x30]
0000000000025d48	stp	x24, x23, [sp, #0x40]
0000000000025d4c	stp	x22, x21, [sp, #0x50]
0000000000025d50	stp	x20, x19, [sp, #0x60]
0000000000025d54	stp	x29, x30, [sp, #0x70]
0000000000025d58	add	x29, sp, #0x70
0000000000025d5c	sub	sp, sp, #0x3f0
0000000000025d60	sub	x8, x29, #0x98
0000000000025d64	add	x25, x8, #0x8
0000000000025d68	stp	xzr, xzr, [x29, #-0x90]
0000000000025d6c	stur	x25, [x29, #-0x98]
0000000000025d70	mov	x22, x2
0000000000025d74	ldr	x27, [x22], #0x8
0000000000025d78	cmp	x27, x22
0000000000025d7c	b.eq	0x26464
0000000000025d80	mov	x20, x2
0000000000025d84	mov	x21, x1
0000000000025d88	mov	x19, x0
0000000000025d8c	add	x23, sp, #0x308
0000000000025d90	add	x24, sp, #0x90
0000000000025d94	add	x26, x1, #0x8
0000000000025d98	ldr	x8, [x27, #0x20]
0000000000025d9c	str	x8, [sp, #0x90]
0000000000025da0	cbz	x8, 0x25dd0
0000000000025da4	add	x1, sp, #0x90
0000000000025da8	mov	x0, x21
0000000000025dac	bl	__ZNKSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE4findIPKS1_EENS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEERKT_
0000000000025db0	cmp	x26, x0
0000000000025db4	b.eq	0x25dd0
0000000000025db8	ldr	x8, [x27, #0x20]
0000000000025dbc	str	x8, [sp, #0x90]
0000000000025dc0	sub	x0, x29, #0x98
0000000000025dc4	add	x1, sp, #0x90
0000000000025dc8	add	x2, sp, #0x90
0000000000025dcc	bl	__ZNSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
0000000000025dd0	ldr	x9, [x27, #0x8]
0000000000025dd4	cbz	x9, 0x25de8
0000000000025dd8	mov	x8, x9
0000000000025ddc	ldr	x9, [x9]
0000000000025de0	cbnz	x9, 0x25dd8
0000000000025de4	b	0x25dfc
0000000000025de8	ldr	x8, [x27, #0x10]
0000000000025dec	ldr	x9, [x8]
0000000000025df0	cmp	x9, x27
0000000000025df4	mov	x27, x8
0000000000025df8	b.ne	0x25de8
0000000000025dfc	mov	x27, x8
0000000000025e00	cmp	x8, x22
0000000000025e04	b.ne	0x25d98
0000000000025e08	ldur	x8, [x29, #-0x88]
0000000000025e0c	cbz	x8, 0x26464
0000000000025e10	stp	xzr, xzr, [x29, #-0xb0]
0000000000025e14	stur	xzr, [x29, #-0xa0]
0000000000025e18	stp	xzr, xzr, [x29, #-0xd0]
0000000000025e1c	stur	xzr, [x29, #-0xc0]
0000000000025e20	ldur	x26, [x29, #-0x98]
0000000000025e24	cmp	x26, x25
0000000000025e28	b.eq	0x26004
0000000000025e2c	mov	w21, #0x0
0000000000025e30	ldp	x28, x27, [x29, #-0xd0]
0000000000025e34	ldr	x8, [x26, #0x20]
0000000000025e38	ldr	x0, [x8, #0xf0]
0000000000025e3c	ldr	x8, [x0]
0000000000025e40	ldr	x9, [x8, #0x1f8]
0000000000025e44	add	x8, sp, #0x90
0000000000025e48	blr	x9
0000000000025e4c	cmp	x28, x27
0000000000025e50	b.eq	0x25e90
0000000000025e54	ldp	d0, d1, [sp, #0x90]
0000000000025e58	ldr	d2, [sp, #0xa0]
0000000000025e5c	ldr	d3, [x28]
0000000000025e60	fcmp	d3, d0
0000000000025e64	b.ne	0x25e80
0000000000025e68	ldr	d3, [x28, #0x8]
0000000000025e6c	fcmp	d3, d1
0000000000025e70	b.ne	0x25e80
0000000000025e74	ldr	d3, [x28, #0x10]
0000000000025e78	fcmp	d3, d2
0000000000025e7c	b.eq	0x25e90
0000000000025e80	add	x28, x28, #0x18
0000000000025e84	cmp	x28, x27
0000000000025e88	b.ne	0x25e5c
0000000000025e8c	mov	x28, x27
0000000000025e90	ldur	x27, [x29, #-0xc8]
0000000000025e94	cmp	x28, x27
0000000000025e98	b.ne	0x25efc
0000000000025e9c	ldr	x8, [x26, #0x20]
0000000000025ea0	ldr	x0, [x8, #0xf0]
0000000000025ea4	ldr	x8, [x0]
0000000000025ea8	ldr	x9, [x8, #0x1f8]
0000000000025eac	add	x8, sp, #0x90
0000000000025eb0	blr	x9
0000000000025eb4	ldr	d8, [sp, #0xa0]
0000000000025eb8	ldp	x8, x9, [x29, #-0xc8]
0000000000025ebc	cmp	x8, x9
0000000000025ec0	b.eq	0x25edc
0000000000025ec4	ldr	q0, [x24]
0000000000025ec8	str	q0, [x8]
0000000000025ecc	str	d8, [x8, #0x10]
0000000000025ed0	add	x27, x8, #0x18
0000000000025ed4	stur	x27, [x29, #-0xc8]
0000000000025ed8	b	0x25eec
0000000000025edc	sub	x0, x29, #0xd0
0000000000025ee0	add	x1, sp, #0x90
0000000000025ee4	bl	__ZNSt3__16vectorIN2cs15PointTemplate3DIdEENS_9allocatorIS3_EEE21__push_back_slow_pathIRKS3_EEvOT_
0000000000025ee8	ldur	x27, [x29, #-0xc8]
0000000000025eec	and	w8, w21, #0x1
0000000000025ef0	fcmp	d8, #0.0
0000000000025ef4	ccmp	w8, #0x0, #0x0, ne
0000000000025ef8	csinc	w21, w21, wzr, ne
0000000000025efc	ldur	x28, [x29, #-0xd0]
0000000000025f00	ldr	x8, [x26, #0x20]
0000000000025f04	ldr	x0, [x8, #0xf8]
0000000000025f08	ldr	x8, [x0]
0000000000025f0c	ldr	x9, [x8, #0x1f8]
0000000000025f10	add	x8, sp, #0x90
0000000000025f14	blr	x9
0000000000025f18	cmp	x28, x27
0000000000025f1c	b.eq	0x25f60
0000000000025f20	ldp	d0, d1, [sp, #0x90]
0000000000025f24	ldr	d2, [sp, #0xa0]
0000000000025f28	ldr	d3, [x28]
0000000000025f2c	fcmp	d3, d0
0000000000025f30	b.ne	0x25f4c
0000000000025f34	ldr	d3, [x28, #0x8]
0000000000025f38	fcmp	d3, d1
0000000000025f3c	b.ne	0x25f4c
0000000000025f40	ldr	d3, [x28, #0x10]
0000000000025f44	fcmp	d3, d2
0000000000025f48	b.eq	0x25f5c
0000000000025f4c	add	x28, x28, #0x18
0000000000025f50	cmp	x28, x27
0000000000025f54	b.ne	0x25f28
0000000000025f58	b	0x25f60
0000000000025f5c	mov	x27, x28
0000000000025f60	ldur	x8, [x29, #-0xc8]
0000000000025f64	cmp	x27, x8
0000000000025f68	b.ne	0x25fc8
0000000000025f6c	ldr	x8, [x26, #0x20]
0000000000025f70	ldr	x0, [x8, #0xf8]
0000000000025f74	ldr	x8, [x0]
0000000000025f78	ldr	x9, [x8, #0x1f8]
0000000000025f7c	add	x8, sp, #0x90
0000000000025f80	blr	x9
0000000000025f84	ldr	d8, [sp, #0xa0]
0000000000025f88	ldp	x8, x9, [x29, #-0xc8]
0000000000025f8c	cmp	x8, x9
0000000000025f90	b.eq	0x25fac
0000000000025f94	ldr	q0, [x24]
0000000000025f98	str	q0, [x8]
0000000000025f9c	str	d8, [x8, #0x10]
0000000000025fa0	add	x8, x8, #0x18
0000000000025fa4	stur	x8, [x29, #-0xc8]
0000000000025fa8	b	0x25fb8
0000000000025fac	sub	x0, x29, #0xd0
0000000000025fb0	add	x1, sp, #0x90
0000000000025fb4	bl	__ZNSt3__16vectorIN2cs15PointTemplate3DIdEENS_9allocatorIS3_EEE21__push_back_slow_pathIRKS3_EEvOT_
0000000000025fb8	and	w8, w21, #0x1
0000000000025fbc	fcmp	d8, #0.0
0000000000025fc0	ccmp	w8, #0x0, #0x0, ne
0000000000025fc4	csinc	w21, w21, wzr, ne
0000000000025fc8	ldr	x9, [x26, #0x8]
0000000000025fcc	cbz	x9, 0x25fe0
0000000000025fd0	mov	x8, x9
0000000000025fd4	ldr	x9, [x9]
0000000000025fd8	cbnz	x9, 0x25fd0
0000000000025fdc	b	0x25ff4
0000000000025fe0	ldr	x8, [x26, #0x10]
0000000000025fe4	ldr	x9, [x8]
0000000000025fe8	cmp	x9, x26
0000000000025fec	mov	x26, x8
0000000000025ff0	b.ne	0x25fe0
0000000000025ff4	mov	x26, x8
0000000000025ff8	cmp	x8, x25
0000000000025ffc	b.ne	0x25e30
0000000000026000	b	0x26008
0000000000026004	mov	w21, #0x0
0000000000026008	mov	x8, #0x0
000000000002600c	adrp	x9, 1622 ; 0x67c000
0000000000026010	add	x9, x9, #0x728
0000000000026014	add	x9, x9, #0x10
0000000000026018	str	x9, [sp, #0x308]
000000000002601c	add	x9, sp, #0x308
0000000000026020	mov	x10, #0x3ff0000000000000
0000000000026024	add	x11, sp, #0x308
0000000000026028	cmp	x8, #0x2
000000000002602c	b.hi	0x26054
0000000000026030	mov	w12, #0x28
0000000000026034	mov	w13, #0x2
0000000000026038	str	xzr, [x11, x12]
000000000002603c	str	xzr, [x11, x13, lsl #3]
0000000000026040	add	x13, x13, #0x1
0000000000026044	add	x14, x8, x13
0000000000026048	add	x12, x12, #0x20
000000000002604c	cmp	x14, #0x5
0000000000026050	b.ne	0x26038
0000000000026054	add	x12, x9, x8, lsl #5
0000000000026058	add	x12, x12, x8, lsl #3
000000000002605c	add	x13, x8, #0x1
0000000000026060	str	x10, [x12, #0x8]
0000000000026064	add	x11, x11, #0x28
0000000000026068	mov	x8, x13
000000000002606c	cmp	x13, #0x4
0000000000026070	b.ne	0x26028
0000000000026074	tbz	w21, #0x0, 0x261a8
0000000000026078	stp	xzr, xzr, [sp, #0x90]
000000000002607c	str	xzr, [sp, #0xa0]
0000000000026080	stp	xzr, xzr, [sp, #0x8]
0000000000026084	str	xzr, [sp, #0x18]
0000000000026088	sub	x0, x29, #0xd0
000000000002608c	add	x1, sp, #0x90
0000000000026090	add	x2, sp, #0x8
0000000000026094	bl	0x574294 ; symbol stub for: __ZN2cs15PlaneFromPointsERKNSt3__16vectorINS_15PointTemplate3DIdEENS0_9allocatorIS3_EEEERS3_S9_
0000000000026098	ldr	d0, [sp, #0xa0]
000000000002609c	ldr	q1, [x24]
00000000000260a0	ldur	q2, [x23, #0x68]
00000000000260a4	fsub.2d	v1, v2, v1
00000000000260a8	stur	q1, [x23, #0x68]
00000000000260ac	ldr	d1, [sp, #0x380]
00000000000260b0	fsub	d0, d1, d0
00000000000260b4	str	d0, [sp, #0x380]
00000000000260b8	ldp	d0, d1, [sp, #0x10]
00000000000260bc	bl	0x575b54 ; symbol stub for: _atan2
00000000000260c0	add	x0, sp, #0x308
00000000000260c4	bl	__ZN2cs16MatrixTemplate3DIdE9RotateByXEd
00000000000260c8	ldp	d0, d1, [sp, #0x90]
00000000000260cc	ldp	d2, d3, [sp, #0x8]
00000000000260d0	fadd	d0, d0, d2
00000000000260d4	fadd	d1, d1, d3
00000000000260d8	ldr	d2, [sp, #0xa0]
00000000000260dc	ldr	d3, [sp, #0x18]
00000000000260e0	fadd	d2, d2, d3
00000000000260e4	ldr	d3, [sp, #0x330]
00000000000260e8	ldr	d4, [sp, #0x340]
00000000000260ec	fmul	d3, d1, d3
00000000000260f0	ldr	d5, [sp, #0x310]
00000000000260f4	ldr	d6, [sp, #0x320]
00000000000260f8	fmadd	d3, d0, d5, d3
00000000000260fc	ldr	d5, [sp, #0x350]
0000000000026100	ldr	d7, [sp, #0x360]
0000000000026104	fmadd	d3, d2, d5, d3
0000000000026108	fmul	d1, d1, d4
000000000002610c	fmadd	d1, d0, d6, d1
0000000000026110	ldr	d0, [sp, #0x370]
0000000000026114	ldr	d4, [sp, #0x380]
0000000000026118	fadd	d0, d0, d3
000000000002611c	fmadd	d1, d2, d7, d1
```

### `GetOddAromaticRingBonds(ccMolecule const*, ccSet*, bool)`

- **符号原名**：`__Z23GetOddAromaticRingBondsPK10ccMoleculeP5ccSetb` (503 行, 来自 `CoreChemistry`)

```asm
000000000039e3b0	stp	x28, x27, [sp, #-0x60]!
000000000039e3b4	stp	x26, x25, [sp, #0x10]
000000000039e3b8	stp	x24, x23, [sp, #0x20]
000000000039e3bc	stp	x22, x21, [sp, #0x30]
000000000039e3c0	stp	x20, x19, [sp, #0x40]
000000000039e3c4	stp	x29, x30, [sp, #0x50]
000000000039e3c8	add	x29, sp, #0x50
000000000039e3cc	sub	sp, sp, #0x4e0
000000000039e3d0	str	w2, [sp, #0x44]
000000000039e3d4	str	x1, [sp, #0x28]
000000000039e3d8	mov	x22, x0
000000000039e3dc	str	x8, [sp, #0x8]
000000000039e3e0	sub	x0, x29, #0xb0
000000000039e3e4	mov	w1, #-0x1
000000000039e3e8	bl	__ZN5ccSetC1Ei
000000000039e3ec	mov	x0, x22
000000000039e3f0	mov	w1, #0x20
000000000039e3f4	mov	w2, #0x10
000000000039e3f8	mov	w3, #0x0
000000000039e3fc	mov	x4, #0x0
000000000039e400	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
000000000039e404	str	x0, [sp, #0x18]
000000000039e408	mov	x0, x22
000000000039e40c	bl	__ZNK10ccMolecule12GetAlphaSetsEv
000000000039e410	str	x0, [sp, #0x48]
000000000039e414	mov	x0, x22
000000000039e418	bl	__ZNK10ccMolecule5GetPDEv
000000000039e41c	mov	x21, x0
000000000039e420	mov	x0, x22
000000000039e424	mov	w1, #0x0
000000000039e428	bl	__ZNK10ccMolecule11GetRingInfoEN10ccRingInfo14PerceptionTypeE
000000000039e42c	str	x0, [sp, #0x58]
000000000039e430	mov	x0, x22
000000000039e434	bl	__ZNK10ccMolecule18GetAromaticityInfoEv
000000000039e438	mov	x19, x0
000000000039e43c	add	x0, sp, #0x428
000000000039e440	mov	w1, #-0x1
000000000039e444	bl	__ZN5ccSetC1Ei
000000000039e448	ldr	x8, [sp, #0x58]
000000000039e44c	add	x23, x8, #0x548
000000000039e450	mov	x0, x23
000000000039e454	mov	w1, #-0x1
000000000039e458	bl	__ZNK5ccSet7NextMemEi
000000000039e45c	mov	x20, x0
000000000039e460	add	x26, x21, #0x8c0
000000000039e464	cmn	w20, #0x1
000000000039e468	b.eq	0x39e51c
000000000039e46c	ldr	x8, [sp, #0x58]
000000000039e470	ldr	x8, [x8, #0x420]
000000000039e474	ldr	x27, [x8, w20, sxtw #3]
000000000039e478	ldr	w0, [x27, #0x54]
000000000039e47c	tbnz	w0, #0x1f, 0x39e488
000000000039e480	tbnz	w0, #0x0, 0x39e498
000000000039e484	b	0x39e508
000000000039e488	mov	x0, x27
000000000039e48c	bl	__ZNK5ccSet14CountTotalBitsEv
000000000039e490	str	w0, [x27, #0x54]
000000000039e494	tbz	w0, #0x0, 0x39e508
000000000039e498	mov	x0, x19
000000000039e49c	bl	__ZNK17ccAromaticityInfo19FindAromaticSystemsEv
000000000039e4a0	sxtw	x24, w20
000000000039e4a4	ldr	x0, [x19, #0x28]
000000000039e4a8	ldr	x8, [sp, #0x58]
000000000039e4ac	ldr	x8, [x8, #0x420]
000000000039e4b0	ldr	x8, [x8, x24, lsl #3]
000000000039e4b4	add	x1, x8, #0x58
000000000039e4b8	bl	__ZNK5ccSet10IntersectsERKS_
000000000039e4bc	tbnz	w0, #0x0, 0x39e4e0
000000000039e4c0	mov	x0, x19
000000000039e4c4	bl	__ZNK17ccAromaticityInfo20GetAntiaromaticBondsEv
000000000039e4c8	ldr	x8, [sp, #0x58]
000000000039e4cc	ldr	x8, [x8, #0x420]
000000000039e4d0	ldr	x8, [x8, x24, lsl #3]
000000000039e4d4	add	x1, x8, #0x58
000000000039e4d8	bl	__ZNK5ccSet10IntersectsERKS_
000000000039e4dc	cbz	w0, 0x39e508
000000000039e4e0	ldr	x8, [sp, #0x58]
000000000039e4e4	ldr	x8, [x8, #0x420]
000000000039e4e8	ldr	x1, [x8, x24, lsl #3]
000000000039e4ec	mov	x0, x26
000000000039e4f0	bl	__ZNK5ccSet10IntersectsERKS_
000000000039e4f4	tbnz	w0, #0x0, 0x39e508
000000000039e4f8	add	x0, sp, #0x428
000000000039e4fc	mov	x1, x20
000000000039e500	mov	w2, #0x1
000000000039e504	bl	__ZN5ccSet6SetMemEib
000000000039e508	mov	x0, x23
000000000039e50c	mov	x1, x20
000000000039e510	bl	__ZNK5ccSet7NextMemEi
000000000039e514	mov	x20, x0
000000000039e518	b	0x39e464
000000000039e51c	sub	x0, x29, #0xb0
000000000039e520	add	x1, sp, #0x428
000000000039e524	bl	__ZN5ccSetaSERKS_
000000000039e528	sub	x0, x29, #0xb0
000000000039e52c	mov	w1, #-0x1
000000000039e530	bl	__ZNK5ccSet7NextMemEi
000000000039e534	mov	x26, x0
000000000039e538	add	x10, x21, #0x658
000000000039e53c	add	x25, x21, #0x970
000000000039e540	ldr	x8, [sp, #0x48]
000000000039e544	add	x9, x8, #0x70
000000000039e548	str	x9, [sp, #0x50]
000000000039e54c	add	x8, x8, #0xa8
000000000039e550	stp	x8, x10, [sp, #0x30]
000000000039e554	add	x8, x21, #0x6b0
000000000039e558	str	x8, [sp, #0x10]
000000000039e55c	add	x8, x21, #0xc30
000000000039e560	str	x8, [sp, #0x20]
000000000039e564	cmn	w26, #0x1
000000000039e568	b.eq	0x39e9e0
000000000039e56c	ldr	w8, [sp, #0x44]
000000000039e570	tbnz	w8, #0x0, 0x39e5a0
000000000039e574	ldr	x8, [sp, #0x58]
000000000039e578	ldr	x8, [x8, #0x420]
000000000039e57c	ldr	x1, [x8, w26, sxtw #3]
000000000039e580	ldr	x0, [sp, #0x38]
000000000039e584	bl	__ZNK5ccSet8ContainsERKS_
000000000039e588	cbz	w0, 0x39e5a0
000000000039e58c	sub	x0, x29, #0xb0
000000000039e590	mov	x1, x26
000000000039e594	mov	w2, #0x0
000000000039e598	bl	__ZN5ccSet6SetMemEib
000000000039e59c	b	0x39e9cc
000000000039e5a0	mov	x0, x22
000000000039e5a4	mov	w1, #0x0
000000000039e5a8	bl	__ZNK10ccMolecule29GetCyclicallyAlternatingBondsEb
000000000039e5ac	mov	x23, x0
000000000039e5b0	ldr	x8, [sp, #0x58]
000000000039e5b4	ldr	x8, [x8, #0x420]
000000000039e5b8	ldr	x19, [x8, w26, sxtw #3]
000000000039e5bc	add	x8, sp, #0x3d0
000000000039e5c0	mov	x0, x25
000000000039e5c4	mov	x1, x23
000000000039e5c8	bl	__ZNK5ccSetmiERKS_
000000000039e5cc	add	x21, x19, #0x58
000000000039e5d0	add	x1, sp, #0x3d0
000000000039e5d4	mov	x0, x21
000000000039e5d8	bl	__ZNK5ccSet16IntersectionSizeERKS_
000000000039e5dc	mov	x20, x0
000000000039e5e0	sxtw	x28, w26
000000000039e5e4	ldr	x8, [sp, #0x58]
000000000039e5e8	ldr	x8, [x8, #0x420]
000000000039e5ec	ldr	x27, [x8, x28, lsl #3]
000000000039e5f0	ldr	w0, [x27, #0x54]
000000000039e5f4	tbz	w0, #0x1f, 0x39e604
000000000039e5f8	mov	x0, x27
000000000039e5fc	bl	__ZNK5ccSet14CountTotalBitsEv
000000000039e600	str	w0, [x27, #0x54]
000000000039e604	cmp	w0, #0x0
000000000039e608	cinc	w8, w0, lt
000000000039e60c	asr	w8, w8, #1
000000000039e610	add	w19, w8, #0x1
000000000039e614	add	x0, sp, #0x3d0
000000000039e618	bl	__ZN5ccSetD1Ev
000000000039e61c	cmp	w20, w19
000000000039e620	b.le	0x39e638
000000000039e624	sub	x0, x29, #0xb0
000000000039e628	mov	x1, x26
000000000039e62c	mov	w2, #0x0
000000000039e630	bl	__ZN5ccSet6SetMemEib
000000000039e634	b	0x39e9cc
000000000039e638	add	x8, sp, #0x378
000000000039e63c	mov	x0, x21
000000000039e640	mov	x1, x25
000000000039e644	bl	__ZNK5ccSetanERKS_
000000000039e648	add	x8, sp, #0x3d0
000000000039e64c	add	x0, sp, #0x378
000000000039e650	mov	x1, x23
000000000039e654	bl	__ZNK5ccSetmiERKS_
000000000039e658	add	x0, sp, #0x378
000000000039e65c	bl	__ZN5ccSetD1Ev
000000000039e660	ldp	x8, x4, [sp, #0x48]
000000000039e664	ldr	w3, [x8, #0x28]
000000000039e668	add	x8, sp, #0x378
000000000039e66c	add	x0, sp, #0x3d0
000000000039e670	mov	w1, #0x2
000000000039e674	mov	w2, #0x2
000000000039e678	ldr	x5, [sp, #0x30]
000000000039e67c	bl	__ZN5ccAlf18Counted_Alpha_PrivERK5ccSetiiiRK10ccSetArrayS5_
000000000039e680	ldr	w8, [sp, #0x44]
000000000039e684	tbnz	w8, #0x0, 0x39e694
000000000039e688	add	x0, sp, #0x378
000000000039e68c	ldr	x1, [sp, #0x38]
000000000039e690	bl	__ZN5ccSetmIERKS_
000000000039e694	add	x0, sp, #0x378
000000000039e698	mov	w1, #-0x1
000000000039e69c	bl	__ZNK5ccSet7NextMemEi
000000000039e6a0	mov	x27, x0
000000000039e6a4	cmn	w0, #0x1
000000000039e6a8	b.ne	0x39e7a8
000000000039e6ac	ldr	x8, [sp, #0x18]
000000000039e6b0	ldr	x0, [x8, #0x18]
000000000039e6b4	bl	__ZNK10ccMolecule14GetValenceInfoEv
000000000039e6b8	mov	x20, x0
000000000039e6bc	ldr	x8, [sp, #0x58]
000000000039e6c0	ldr	x8, [x8, #0x420]
000000000039e6c4	ldr	x0, [x8, x28, lsl #3]
000000000039e6c8	add	x8, sp, #0x320
000000000039e6cc	ldr	x1, [sp, #0x10]
000000000039e6d0	bl	__ZNK5ccSetanERKS_
000000000039e6d4	add	x0, sp, #0x320
000000000039e6d8	mov	w1, #-0x1
000000000039e6dc	bl	__ZNK5ccSet7NextMemEi
000000000039e6e0	mov	x27, x0
000000000039e6e4	cmn	w27, #0x1
000000000039e6e8	b.eq	0x39e798
000000000039e6ec	ldr	x8, [x20, #0x30]
000000000039e6f0	ldr	w24, [x8, w27, sxtw #2]
000000000039e6f4	ldr	x8, [x20, #0x60]
000000000039e6f8	ldrb	w19, [x8, w27, sxtw]
000000000039e6fc	ldr	x0, [sp, #0x50]
000000000039e700	mov	x1, x27
000000000039e704	bl	__ZNK10ccSetArrayixEi
000000000039e708	add	x8, sp, #0x2c8
000000000039e70c	mov	x1, x21
000000000039e710	bl	__ZNK5ccSetmiERKS_
000000000039e714	add	x0, sp, #0x2c8
000000000039e718	mov	w1, #-0x1
000000000039e71c	bl	__ZNK5ccSet7NextMemEi
000000000039e720	mov	x28, x0
000000000039e724	add	w24, w24, w19, lsr #4
000000000039e728	cmn	w28, #0x1
000000000039e72c	b.eq	0x39e76c
000000000039e730	ldr	x8, [x22]
000000000039e734	ldr	x8, [x8, #0x1a8]
000000000039e738	mov	x0, x22
000000000039e73c	mov	x1, x28
000000000039e740	blr	x8
000000000039e744	ldr	w8, [x0, #0x1c]
000000000039e748	sub	w9, w8, #0x1
000000000039e74c	cmp	w9, #0x4
000000000039e750	b.hs	0x39e76c
000000000039e754	sub	w24, w24, w8
000000000039e758	add	x0, sp, #0x2c8
000000000039e75c	mov	x1, x28
000000000039e760	bl	__ZNK5ccSet7NextMemEi
000000000039e764	mov	x28, x0
000000000039e768	b	0x39e728
000000000039e76c	add	x0, sp, #0x2c8
000000000039e770	bl	__ZN5ccSetD1Ev
000000000039e774	cmn	w28, #0x1
000000000039e778	b.ne	0x39e784
000000000039e77c	cmp	w24, #0x2
000000000039e780	b.eq	0x39e798
000000000039e784	add	x0, sp, #0x320
000000000039e788	mov	x1, x27
000000000039e78c	bl	__ZNK5ccSet7NextMemEi
000000000039e790	mov	x27, x0
000000000039e794	b	0x39e6e4
```

### `_RemoveCalculatedNonStereoCenterParities`

- **符号原名**：`_RemoveCalculatedNonStereoCenterParities` (485 行, 来自 `CoreChemistry`)

```asm
00000000007ef7ec	stp	x28, x27, [sp, #-0x60]!
00000000007ef7f0	stp	x26, x25, [sp, #0x10]
00000000007ef7f4	stp	x24, x23, [sp, #0x20]
00000000007ef7f8	stp	x22, x21, [sp, #0x30]
00000000007ef7fc	stp	x20, x19, [sp, #0x40]
00000000007ef800	stp	x29, x30, [sp, #0x50]
00000000007ef804	add	x29, sp, #0x50
00000000007ef808	sub	sp, sp, #0x1b0
00000000007ef80c	stp	x6, x7, [sp, #0x90]
00000000007ef810	str	w3, [sp, #0x7c]
00000000007ef814	stur	x0, [x29, #-0xe0]
00000000007ef818	mov	w21, #0x0
00000000007ef81c	str	wzr, [sp, #0x6c]
00000000007ef820	mov	w9, #0x0
00000000007ef824	stur	wzr, [x29, #-0xec]
00000000007ef828	ldr	w8, [x29, #0x68]
00000000007ef82c	str	w8, [sp, #0xf4]
00000000007ef830	ldp	x8, x10, [x29, #0x58]
00000000007ef834	str	x8, [sp, #0xe8]
00000000007ef838	ldr	x8, [x29, #0x50]
00000000007ef83c	str	x8, [sp, #0xe0]
00000000007ef840	ldp	x25, x24, [x29, #0x40]
00000000007ef844	ldr	x8, [x29, #0x38]
00000000007ef848	stur	x8, [x29, #-0xf8]
00000000007ef84c	ldr	x11, [x29, #0x30]
00000000007ef850	add	x8, x10, #0x8
00000000007ef854	str	x8, [sp, #0x70]
00000000007ef858	sxtw	x20, w2
00000000007ef85c	sbfiz	x8, x2, #1, #32
00000000007ef860	stp	x8, x11, [sp, #0xc0]
00000000007ef864	add	x8, x1, #0x86
00000000007ef868	str	x8, [sp, #0x58]
00000000007ef86c	adrp	x8, 437 ; 0x9a4000
00000000007ef870	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000007ef874	ldr	x8, [x8]
00000000007ef878	stur	x8, [x29, #-0x60]
00000000007ef87c	stur	xzr, [x29, #-0x68]
00000000007ef880	mov	w22, #0x2
00000000007ef884	mov	w28, #0x98
00000000007ef888	mov	w13, #0x752f
00000000007ef88c	ldr	x8, [x29, #0x28]
00000000007ef890	str	x8, [sp, #0xb8]
00000000007ef894	ldr	x8, [x29, #0x20]
00000000007ef898	str	x8, [sp, #0xb0]
00000000007ef89c	ldp	x8, x23, [x29, #0x10]
00000000007ef8a0	stur	x8, [x29, #-0xc0]
00000000007ef8a4	stur	x2, [x29, #-0x98]
00000000007ef8a8	mov	w8, w2
00000000007ef8ac	str	x8, [sp, #0x50]
00000000007ef8b0	stur	x1, [x29, #-0xb8]
00000000007ef8b4	stp	x20, x23, [sp, #0xa0]
00000000007ef8b8	stp	x4, x5, [sp, #0x80]
00000000007ef8bc	str	x10, [sp, #0xf8]
00000000007ef8c0	stp	x25, x24, [sp, #0xd0]
00000000007ef8c4	str	w9, [sp, #0x68]
00000000007ef8c8	ldur	x8, [x29, #-0x98]
00000000007ef8cc	cmp	w8, #0x1
00000000007ef8d0	b.lt	0x7efee4
00000000007ef8d4	mov	x26, #0x0
00000000007ef8d8	stur	w22, [x29, #-0x8c]
00000000007ef8dc	madd	x10, x26, x28, x1
00000000007ef8e0	ldrb	w8, [x10, #0x84]!
00000000007ef8e4	cbz	w8, 0x7ef930
00000000007ef8e8	madd	x8, x26, x28, x1
00000000007ef8ec	ldrh	w8, [x8, #0x66]
00000000007ef8f0	cbnz	w8, 0x7ef930
00000000007ef8f4	madd	x11, x26, x28, x1
00000000007ef8f8	ldrsb	w19, [x11, #0x49]!
00000000007ef8fc	cmp	w19, #0x4
00000000007ef900	b.gt	0x7ef930
00000000007ef904	madd	x12, x26, x28, x1
00000000007ef908	ldrb	w8, [x12, #0x86]!
00000000007ef90c	and	w8, w8, #0x7
00000000007ef910	cmp	w8, #0x6
00000000007ef914	mov	w9, #0x1
00000000007ef918	lsl	w8, w9, w8
00000000007ef91c	mov	w9, #0x58
00000000007ef920	and	w8, w8, w9
00000000007ef924	ccmp	w8, #0x0, #0x4, ls
00000000007ef928	ccmp	w19, #0x1, #0x8, ne
00000000007ef92c	b.ge	0x7ef94c
00000000007ef930	add	x26, x26, #0x1
00000000007ef934	cmp	x26, x20
00000000007ef938	b.ge	0x7efee4
00000000007ef93c	add	w8, w21, w13
00000000007ef940	cmn	w8, #0x14
00000000007ef944	b.lo	0x7ef8dc
00000000007ef948	b	0x7efee4
00000000007ef94c	str	x12, [sp, #0x60]
00000000007ef950	and	x8, x19, #0xff
00000000007ef954	ldur	x9, [x29, #-0xf8]
00000000007ef958	ldr	x9, [x9, x26, lsl #3]
00000000007ef95c	mov	x27, x24
00000000007ef960	mov	x24, x1
00000000007ef964	add	x1, x9, #0x2
00000000007ef968	lsl	x2, x8, #1
00000000007ef96c	stur	x10, [x29, #-0xe8]
00000000007ef970	sub	x0, x29, #0x68
00000000007ef974	stur	x11, [x29, #-0xc8]
00000000007ef978	bl	0x889688 ; symbol stub for: _memcpy
00000000007ef97c	ldur	x15, [x29, #-0xc8]
00000000007ef980	ldur	x12, [x29, #-0xe8]
00000000007ef984	mov	x1, x24
00000000007ef988	mov	x24, x27
00000000007ef98c	sub	x14, x29, #0x68
00000000007ef990	mov	w13, #0x752f
00000000007ef994	mov	x17, #0x0
00000000007ef998	add	w8, w26, #0x1
00000000007ef99c	str	w8, [sp, #0xf0]
00000000007ef9a0	mov	x8, x19
00000000007ef9a4	mov	w16, #0x1
00000000007ef9a8	ldrb	w9, [x12]
00000000007ef9ac	add	w10, w21, w13
00000000007ef9b0	cmp	w9, #0x0
00000000007ef9b4	ccmn	w10, #0x15, #0x2, ne
00000000007ef9b8	b.hi	0x7ef930
00000000007ef9bc	add	x10, x17, #0x1
00000000007ef9c0	cmp	x10, w8, sxtb
00000000007ef9c4	b.ge	0x7efecc
00000000007ef9c8	ldrb	w9, [x12]
00000000007ef9cc	cbz	w9, 0x7efebc
00000000007ef9d0	add	w9, w21, w13
00000000007ef9d4	cmn	w9, #0x15
00000000007ef9d8	b.hi	0x7efebc
00000000007ef9dc	ldrh	w11, [x14, x17, lsl #1]
00000000007ef9e0	smaddl	x8, w11, w28, x1
00000000007ef9e4	add	x8, x8, #0x8e
00000000007ef9e8	stur	x8, [x29, #-0x80]
00000000007ef9ec	mov	x20, x16
00000000007ef9f0	stur	x16, [x29, #-0xd0]
00000000007ef9f4	str	x10, [sp, #0x100]
00000000007ef9f8	stur	x17, [x29, #-0xd8]
00000000007ef9fc	stur	x11, [x29, #-0x88]
00000000007efa00	ldrh	w8, [x23, x11, lsl #1]
00000000007efa04	ldrh	w27, [x14, x20, lsl #1]
00000000007efa08	ldrh	w9, [x23, x27, lsl #1]
00000000007efa0c	cmp	w8, w9
00000000007efa10	b.ne	0x7efe94
00000000007efa14	ldur	x8, [x29, #-0x80]
00000000007efa18	ldrh	w8, [x8]
00000000007efa1c	smaddl	x9, w27, w28, x1
00000000007efa20	ldrh	w9, [x9, #0x8e]
00000000007efa24	cmp	w22, #0x1
00000000007efa28	b.eq	0x7efa68
00000000007efa2c	cmp	w22, #0x2
00000000007efa30	b.ne	0x7eff40
00000000007efa34	stur	w21, [x29, #-0x78]
00000000007efa38	ldur	x19, [x29, #-0xf8]
00000000007efa3c	mov	x0, x19
00000000007efa40	mov	x1, x23
00000000007efa44	mov	x21, x23
00000000007efa48	cmp	w8, w9
00000000007efa4c	b.ne	0x7efad8
00000000007efa50	ldur	w8, [x29, #-0xec]
00000000007efa54	add	w8, w8, #0x1
00000000007efa58	stur	w8, [x29, #-0xec]
00000000007efa5c	ldur	w21, [x29, #-0x78]
00000000007efa60	ldur	x1, [x29, #-0xb8]
00000000007efa64	b	0x7efe94
00000000007efa68	cmp	w8, w9
00000000007efa6c	b.ne	0x7efe94
00000000007efa70	ldr	x8, [sp, #0x70]
00000000007efa74	stp	x24, x8, [sp, #0x40]
00000000007efa78	str	x25, [sp, #0x38]
00000000007efa7c	ldur	x8, [x29, #-0xc0]
00000000007efa80	stp	x23, x8, [sp, #0x28]
00000000007efa84	ldr	x9, [sp, #0x98]
00000000007efa88	ldp	x19, x8, [sp, #0x88]
00000000007efa8c	stp	x8, x9, [sp, #0x18]
00000000007efa90	sub	x6, x29, #0x68
00000000007efa94	ldr	x22, [sp, #0x80]
00000000007efa98	stp	x22, x19, [sp, #0x8]
00000000007efa9c	stp	w20, wzr, [sp]
00000000007efaa0	ldur	x0, [x29, #-0xe0]
00000000007efaa4	ldur	x2, [x29, #-0x98]
00000000007efaa8	ldr	w3, [sp, #0x7c]
00000000007efaac	mov	w4, #0x7fff
00000000007efab0	mov	x5, x26
00000000007efab4	mov	x7, x17
00000000007efab8	bl	_BreakNeighborsTie
00000000007efabc	cmp	w0, #0x0
00000000007efac0	b.le	0x7efd38
00000000007efac4	stur	w21, [x29, #-0x78]
00000000007efac8	ldr	x1, [x22]
00000000007efacc	ldr	x21, [x19]
00000000007efad0	mov	x0, x25
00000000007efad4	mov	x19, x24
00000000007efad8	stp	x1, x0, [x29, #-0xb0]
00000000007efadc	stur	x19, [x29, #-0xa0]
00000000007efae0	ldr	x25, [sp, #0xe0]
00000000007efae4	mov	x0, x25
00000000007efae8	ldr	x28, [sp, #0xc0]
00000000007efaec	mov	x1, x28
00000000007efaf0	bl	0x889454 ; symbol stub for: _bzero
00000000007efaf4	ldr	x24, [sp, #0xe8]
00000000007efaf8	mov	x0, x24
00000000007efafc	mov	x1, x28
00000000007efb00	bl	0x889454 ; symbol stub for: _bzero
00000000007efb04	ldr	x23, [sp, #0xb8]
00000000007efb08	mov	x0, x23
00000000007efb0c	mov	x1, x28
00000000007efb10	bl	0x889454 ; symbol stub for: _bzero
00000000007efb14	ldr	x19, [sp, #0xc8]
00000000007efb18	mov	x0, x19
00000000007efb1c	mov	x1, x28
00000000007efb20	bl	0x889454 ; symbol stub for: _bzero
00000000007efb24	ldr	w8, [sp, #0xf0]
00000000007efb28	strh	w8, [x25, x26, lsl #1]
00000000007efb2c	strh	w8, [x24, x26, lsl #1]
00000000007efb30	mov	w8, #0x1
00000000007efb34	strh	w8, [x23, x26, lsl #1]
00000000007efb38	sturh	w8, [x29, #-0x6e]
00000000007efb3c	strh	w8, [x19, x26, lsl #1]
00000000007efb40	sturh	w26, [x29, #-0x6c]
00000000007efb44	mov	w8, #0x7fff
00000000007efb48	sturh	w8, [x29, #-0x6a]
00000000007efb4c	stur	wzr, [x29, #-0x74]
00000000007efb50	str	wzr, [sp, #0x48]
00000000007efb54	sub	x8, x29, #0x74
00000000007efb58	str	x8, [sp, #0x40]
00000000007efb5c	sub	x8, x29, #0x6e
00000000007efb60	str	x8, [sp, #0x38]
00000000007efb64	ldur	x22, [x29, #-0xc0]
00000000007efb68	stp	x21, x22, [sp, #0x28]
00000000007efb6c	ldur	x8, [x29, #-0xb0]
00000000007efb70	str	x8, [sp, #0x20]
00000000007efb74	and	w1, w26, #0xffff
00000000007efb78	sub	x5, x29, #0x6c
00000000007efb7c	ldur	x8, [x29, #-0xa0]
00000000007efb80	str	x8, [sp, #0x18]
00000000007efb84	ldur	x8, [x29, #-0xa8]
00000000007efb88	stp	x19, x8, [sp, #0x8]
00000000007efb8c	str	x23, [sp]
00000000007efb90	ldur	x21, [x29, #-0xb8]
00000000007efb94	mov	x0, x21
00000000007efb98	ldur	x28, [x29, #-0x88]
00000000007efb9c	mov	x2, x28
00000000007efba0	mov	x3, x1
00000000007efba4	mov	x4, x27
00000000007efba8	mov	x6, x25
00000000007efbac	mov	x7, x24
00000000007efbb0	bl	_CreateCheckSymmPaths
00000000007efbb4	stur	w0, [x29, #-0xa0]
00000000007efbb8	ldur	w8, [x29, #-0x74]
00000000007efbbc	ldr	w9, [sp, #0xf4]
00000000007efbc0	str	w9, [sp, #0x30]
00000000007efbc4	ldr	x9, [sp, #0xf8]
00000000007efbc8	str	x9, [sp, #0x28]
00000000007efbcc	stp	w8, wzr, [sp, #0x1c]
00000000007efbd0	ldur	w8, [x29, #-0x8c]
```

### `_SetKnownStereoBondParities`

- **符号原名**：`_SetKnownStereoBondParities` (480 行, 来自 `CoreChemistry`)

```asm
0000000000868cfc	sub	sp, sp, #0x140
0000000000868d00	stp	x28, x27, [sp, #0xe0]
0000000000868d04	stp	x26, x25, [sp, #0xf0]
0000000000868d08	stp	x24, x23, [sp, #0x100]
0000000000868d0c	stp	x22, x21, [sp, #0x110]
0000000000868d10	stp	x20, x19, [sp, #0x120]
0000000000868d14	stp	x29, x30, [sp, #0x130]
0000000000868d18	add	x29, sp, #0x130
0000000000868d1c	stur	x0, [x29, #-0x88]
0000000000868d20	cmp	w2, #0x1
0000000000868d24	b.lt	0x869458
0000000000868d28	mov	x22, x1
0000000000868d2c	str	x5, [sp, #0x70]
0000000000868d30	mov	x28, #0x0
0000000000868d34	mov	w1, #0x0
0000000000868d38	add	x5, x22, #0x66
0000000000868d3c	add	x8, x22, #0x6
0000000000868d40	mov	w19, #0x98
0000000000868d44	sub	x6, x29, #0x5e
0000000000868d48	sub	x7, x29, #0x64
0000000000868d4c	str	x8, [sp, #0x50]
0000000000868d50	mov	x30, x8
0000000000868d54	mov	w2, w2
0000000000868d58	str	x4, [sp, #0x98]
0000000000868d5c	madd	x11, x28, x19, x22
0000000000868d60	ldrb	w8, [x11, #0x84]!
0000000000868d64	cbz	w8, 0x869438
0000000000868d68	madd	x9, x28, x19, x22
0000000000868d6c	ldrh	w9, [x9, #0x66]
0000000000868d70	cbz	w9, 0x869438
0000000000868d74	and	w8, w8, #0x7
0000000000868d78	sub	w8, w8, #0x1
0000000000868d7c	cmp	w8, #0x1
0000000000868d80	b.hi	0x869438
0000000000868d84	mov	x24, #0x0
0000000000868d88	ldrh	w14, [x4, x28, lsl #1]
0000000000868d8c	madd	x8, x28, x19, x22
0000000000868d90	ldrsb	w16, [x8, #0x49]
0000000000868d94	sub	w15, w16, #0x1
0000000000868d98	madd	x8, x28, x19, x22
0000000000868d9c	add	x8, x8, x24, lsl #1
0000000000868da0	ldrh	w8, [x8, #0x66]
0000000000868da4	cbz	w8, 0x869438
0000000000868da8	mov	x25, #0x0
0000000000868dac	sub	w23, w8, #0x1
0000000000868db0	umaddl	x9, w23, w19, x5
0000000000868db4	ldrh	w8, [x9, x25, lsl #1]
0000000000868db8	cbz	x8, 0x868dd4
0000000000868dbc	sub	w10, w8, #0x1
0000000000868dc0	cmp	x10, x28
0000000000868dc4	b.eq	0x868dd4
0000000000868dc8	add	x25, x25, #0x1
0000000000868dcc	cmp	x25, #0x3
0000000000868dd0	b.ne	0x868db4
0000000000868dd4	sub	w8, w8, #0x1
0000000000868dd8	cmp	x8, x28
0000000000868ddc	b.ne	0x869450
0000000000868de0	madd	x8, x28, x19, x22
0000000000868de4	add	x21, x8, x24
0000000000868de8	ldrb	w20, [x21, #0x7e]!
0000000000868dec	madd	x8, x23, x19, x22
0000000000868df0	add	x27, x8, w25, uxtw
0000000000868df4	ldrb	w8, [x27, #0x7e]!
0000000000868df8	cmp	w20, w8
0000000000868dfc	b.ne	0x869450
0000000000868e00	cmp	x28, w23, sxtw
0000000000868e04	b.lt	0x868e1c
0000000000868e08	and	w8, w20, #0x7
0000000000868e0c	sub	w9, w8, #0x1
0000000000868e10	cmp	w9, #0x4
0000000000868e14	ccmp	w8, #0x0, #0x4, hs
0000000000868e18	b.ne	0x868e2c
0000000000868e1c	add	x24, x24, #0x1
0000000000868e20	cmp	x24, #0x3
0000000000868e24	b.ne	0x868d98
0000000000868e28	b	0x869438
0000000000868e2c	ldrb	w9, [x11]
0000000000868e30	and	w9, w9, #0x7
0000000000868e34	sub	w9, w9, #0x1
0000000000868e38	cmp	w9, #0x1
0000000000868e3c	b.hi	0x868e1c
0000000000868e40	madd	x10, x23, x19, x22
0000000000868e44	ldrb	w9, [x10, #0x84]!
0000000000868e48	and	w9, w9, #0x7
0000000000868e4c	sub	w9, w9, #0x1
0000000000868e50	cmp	w9, #0x1
0000000000868e54	ccmp	w8, #0x6, #0x0, ls
0000000000868e58	b.ne	0x868e1c
0000000000868e5c	stp	x10, x11, [sp, #0x18]
0000000000868e60	ldrh	w8, [x4, x23, lsl #1]
0000000000868e64	str	w8, [sp, #0x4c]
0000000000868e68	sxtb	w8, w16
0000000000868e6c	madd	x10, x28, x19, x22
0000000000868e70	add	x11, x10, x24
0000000000868e74	ldrsb	x9, [x11, #0x72]!
0000000000868e78	str	x11, [sp, #0x10]
0000000000868e7c	add	x10, x10, x9, lsl #1
0000000000868e80	ldrh	w10, [x10, #0x6]
0000000000868e84	ldrh	w10, [x4, x10, lsl #1]
0000000000868e88	stur	w10, [x29, #-0x7c]
0000000000868e8c	madd	x10, x23, x19, x22
0000000000868e90	ldrsb	w26, [x10, #0x49]
0000000000868e94	cmp	w8, #0x1
0000000000868e98	str	w1, [sp, #0x7c]
0000000000868e9c	b.lt	0x868f48
0000000000868ea0	mov	w8, #0x0
0000000000868ea4	and	x9, x9, #0xffffffff
0000000000868ea8	mov	x10, x16
0000000000868eac	mov	x11, x30
0000000000868eb0	cbz	x9, 0x868ec4
0000000000868eb4	ldrh	w12, [x11]
0000000000868eb8	ldrh	w12, [x4, x12, lsl #1]
0000000000868ebc	strh	w12, [x6, w8, sxtw #1]
0000000000868ec0	add	w8, w8, #0x1
0000000000868ec4	sub	x9, x9, #0x1
0000000000868ec8	add	x11, x11, #0x2
0000000000868ecc	subs	x10, x10, #0x1
0000000000868ed0	b.ne	0x868eb0
0000000000868ed4	cmp	w8, #0x2
0000000000868ed8	b.ne	0x868f48
0000000000868edc	ldurh	w8, [x29, #-0x5e]
0000000000868ee0	ldurh	w9, [x29, #-0x5c]
0000000000868ee4	cmp	w8, w9
0000000000868ee8	b.eq	0x869430
0000000000868eec	sub	x1, x29, #0x5e
0000000000868ef0	str	x14, [sp, #0x28]
0000000000868ef4	str	x15, [sp, #0x80]
0000000000868ef8	ldur	x0, [x29, #-0x88]
0000000000868efc	stp	x2, x3, [sp, #0x60]
0000000000868f00	mov	w2, #0x2
0000000000868f04	mov	w3, #0x2
0000000000868f08	adrp	x4, -182 ; 0x7b2000
0000000000868f0c	add	x4, x4, #0xa4
0000000000868f10	stp	x5, x30, [sp, #0x38]
0000000000868f14	str	x16, [sp, #0x58]
0000000000868f18	bl	_insertions_sort
0000000000868f1c	ldp	x16, x2, [sp, #0x58]
0000000000868f20	ldp	x5, x30, [sp, #0x38]
0000000000868f24	sub	x7, x29, #0x64
0000000000868f28	sub	x6, x29, #0x5e
0000000000868f2c	ldr	w1, [sp, #0x7c]
0000000000868f30	ldr	x3, [sp, #0x68]
0000000000868f34	ldr	x4, [sp, #0x98]
0000000000868f38	str	w0, [sp, #0x4]
0000000000868f3c	ldr	x15, [sp, #0x80]
0000000000868f40	ldr	x14, [sp, #0x28]
0000000000868f44	b	0x868f4c
0000000000868f48	str	wzr, [sp, #0x4]
0000000000868f4c	and	x8, x25, #0xffffffff
0000000000868f50	madd	x9, x23, x19, x22
0000000000868f54	add	x8, x9, x8
0000000000868f58	add	x9, x8, #0x72
0000000000868f5c	subs	w8, w26, #0x1
0000000000868f60	stur	x8, [x29, #-0x90]
0000000000868f64	str	x9, [sp, #0x8]
0000000000868f68	b.lt	0x869024
0000000000868f6c	mov	w8, #0x0
0000000000868f70	ldrsb	x9, [x9]
0000000000868f74	and	x9, x9, #0xffffffff
0000000000868f78	ldr	x10, [sp, #0x50]
0000000000868f7c	madd	x10, x23, x19, x10
0000000000868f80	mov	x11, x26
0000000000868f84	cbz	x9, 0x868f98
0000000000868f88	ldrh	w12, [x10]
0000000000868f8c	ldrh	w12, [x4, x12, lsl #1]
0000000000868f90	strh	w12, [x7, w8, sxtw #1]
0000000000868f94	add	w8, w8, #0x1
0000000000868f98	sub	x9, x9, #0x1
0000000000868f9c	add	x10, x10, #0x2
0000000000868fa0	subs	x11, x11, #0x1
0000000000868fa4	b.ne	0x868f84
0000000000868fa8	cmp	w8, #0x2
0000000000868fac	b.ne	0x869024
0000000000868fb0	ldurh	w8, [x29, #-0x64]
0000000000868fb4	ldurh	w9, [x29, #-0x62]
0000000000868fb8	cmp	w8, w9
0000000000868fbc	b.eq	0x869430
0000000000868fc0	sub	x1, x29, #0x64
0000000000868fc4	str	x14, [sp, #0x28]
0000000000868fc8	str	x15, [sp, #0x80]
0000000000868fcc	ldur	x0, [x29, #-0x88]
0000000000868fd0	stp	x2, x3, [sp, #0x60]
0000000000868fd4	mov	w2, #0x2
0000000000868fd8	mov	w3, #0x2
0000000000868fdc	adrp	x4, -182 ; 0x7b2000
0000000000868fe0	add	x4, x4, #0xa4
0000000000868fe4	mov	x25, x5
0000000000868fe8	str	x30, [sp, #0x40]
0000000000868fec	mov	x23, x16
0000000000868ff0	bl	_insertions_sort
0000000000868ff4	mov	x16, x23
0000000000868ff8	ldp	x2, x3, [sp, #0x60]
0000000000868ffc	ldr	x30, [sp, #0x40]
0000000000869000	sub	x7, x29, #0x64
0000000000869004	sub	x6, x29, #0x5e
0000000000869008	mov	x5, x25
000000000086900c	ldr	w1, [sp, #0x7c]
0000000000869010	ldr	x4, [sp, #0x98]
0000000000869014	ldr	x15, [sp, #0x80]
0000000000869018	ldr	x14, [sp, #0x28]
000000000086901c	cbnz	w14, 0x86902c
0000000000869020	b	0x869430
0000000000869024	mov	w0, #0x0
0000000000869028	cbz	w14, 0x869430
000000000086902c	str	w0, [sp]
0000000000869030	mov	x11, #0x0
0000000000869034	ubfx	w12, w20, #3, #3
0000000000869038	mov	w20, #-0x1
000000000086903c	mov	w8, #-0x4
0000000000869040	str	w12, [sp, #0x90]
0000000000869044	stp	x2, x3, [sp, #0x60]
0000000000869048	stp	x5, x30, [sp, #0x38]
000000000086904c	str	x14, [sp, #0x28]
0000000000869050	str	x16, [sp, #0x58]
0000000000869054	str	x15, [sp, #0x80]
0000000000869058	mvn	x9, x11
000000000086905c	add	x9, x9, x14
0000000000869060	ldr	x10, [sp, #0x70]
0000000000869064	ldrh	w13, [x10, x9, lsl #1]
0000000000869068	ldrh	w9, [x4, x13, lsl #1]
000000000086906c	cmp	w14, w9
0000000000869070	b.ne	0x869380
0000000000869074	smaddl	x9, w13, w19, x22
0000000000869078	ldrb	w9, [x9, #0x49]
000000000086907c	cmp	w9, w16, uxtb
0000000000869080	b.ne	0x869450
0000000000869084	str	x11, [sp, #0x30]
0000000000869088	str	w20, [sp, #0x94]
000000000086908c	sxtb	w9, w16
0000000000869090	cmp	w9, #0x1
0000000000869094	b.lt	0x869350
0000000000869098	mov	x20, #0x0
000000000086909c	mov	x0, x8
00000000008690a0	stur	x13, [x29, #-0x78]
00000000008690a4	smaddl	x8, w13, w19, x22
00000000008690a8	add	x8, x8, x20, lsl #1
00000000008690ac	ldrh	w23, [x8, #0x6]
00000000008690b0	ldrh	w8, [x4, w23, uxtw #1]
00000000008690b4	ldur	w9, [x29, #-0x7c]
00000000008690b8	cmp	w9, w8
00000000008690bc	b.ne	0x869340
00000000008690c0	cbz	w12, 0x869140
00000000008690c4	mov	x8, x12
00000000008690c8	mov	x25, x13
00000000008690cc	mov	x9, x23
00000000008690d0	umaddl	x10, w23, w19, x22
00000000008690d4	ldrb	w10, [x10, #0x49]
00000000008690d8	cmp	w10, #0x2
00000000008690dc	b.ne	0x869118
00000000008690e0	mov	w10, w9
```

### `_RemoveCalculatedNonStereoBondParities`

- **符号原名**：`_RemoveCalculatedNonStereoBondParities` (462 行, 来自 `CoreChemistry`)

```asm
00000000007ef0b4	sub	sp, sp, #0x1f0
00000000007ef0b8	stp	x28, x27, [sp, #0x190]
00000000007ef0bc	stp	x26, x25, [sp, #0x1a0]
00000000007ef0c0	stp	x24, x23, [sp, #0x1b0]
00000000007ef0c4	stp	x22, x21, [sp, #0x1c0]
00000000007ef0c8	stp	x20, x19, [sp, #0x1d0]
00000000007ef0cc	stp	x29, x30, [sp, #0x1e0]
00000000007ef0d0	add	x29, sp, #0x1e0
00000000007ef0d4	stp	x6, x7, [sp, #0x78]
00000000007ef0d8	str	x5, [sp, #0x70]
00000000007ef0dc	str	x4, [sp, #0x60]
00000000007ef0e0	str	w3, [sp, #0x6c]
00000000007ef0e4	mov	x25, x1
00000000007ef0e8	stp	x0, xzr, [x29, #-0xd0]
00000000007ef0ec	mov	w9, #0x0
00000000007ef0f0	mov	w28, #0x0
00000000007ef0f4	ldr	w8, [x29, #0x68]
00000000007ef0f8	str	w8, [sp, #0xcc]
00000000007ef0fc	ldr	x8, [x29, #0x60]
00000000007ef100	str	x8, [sp, #0xd0]
00000000007ef104	ldr	x11, [x29, #0x58]
00000000007ef108	ldp	x13, x10, [x29, #0x48]
00000000007ef10c	stp	x10, x11, [x29, #-0xb0]
00000000007ef110	ldp	x15, x14, [x29, #0x38]
00000000007ef114	ldr	x10, [x29, #0x30]
00000000007ef118	stur	x10, [x29, #-0xb8]
00000000007ef11c	sturh	wzr, [x29, #-0x5c]
00000000007ef120	stur	wzr, [x29, #-0x60]
00000000007ef124	add	x8, x8, #0x8
00000000007ef128	str	x8, [sp, #0x58]
00000000007ef12c	sxtw	x8, w2
00000000007ef130	stur	x8, [x29, #-0x90]
00000000007ef134	sbfiz	x8, x2, #1, #32
00000000007ef138	str	x8, [sp, #0xa8]
00000000007ef13c	mov	w0, #0x2
00000000007ef140	mov	w16, #0x98
00000000007ef144	sub	x20, x29, #0x60
00000000007ef148	ldr	x8, [x29, #0x28]
00000000007ef14c	stur	x8, [x29, #-0xc0]
00000000007ef150	ldr	x8, [x29, #0x20]
00000000007ef154	str	x8, [sp, #0xa0]
00000000007ef158	mov	w17, #0x7543
00000000007ef15c	ldp	x8, x19, [x29, #0x10]
00000000007ef160	stur	x8, [x29, #-0x88]
00000000007ef164	stp	x15, x19, [sp, #0xb8]
00000000007ef168	stur	x2, [x29, #-0xa0]
00000000007ef16c	str	x13, [sp, #0x90]
00000000007ef170	stur	x14, [x29, #-0xe0]
00000000007ef174	str	x1, [sp, #0x98]
00000000007ef178	cmp	w2, #0x1
00000000007ef17c	str	w9, [sp, #0xb4]
00000000007ef180	b.lt	0x7ef760
00000000007ef184	mov	x26, #0x0
00000000007ef188	stur	w0, [x29, #-0x94]
00000000007ef18c	madd	x23, x26, x16, x25
00000000007ef190	ldrb	w8, [x23, #0x49]!
00000000007ef194	cmp	w8, #0x3
00000000007ef198	b.ne	0x7ef740
00000000007ef19c	madd	x8, x26, x16, x25
00000000007ef1a0	ldrh	w8, [x8, #0x66]
00000000007ef1a4	cbz	w8, 0x7ef740
00000000007ef1a8	mov	w21, #0x0
00000000007ef1ac	add	w8, w26, #0x1
00000000007ef1b0	str	w8, [sp, #0xdc]
00000000007ef1b4	madd	x8, x26, x16, x25
00000000007ef1b8	add	x8, x8, #0x8e
00000000007ef1bc	str	x8, [sp, #0x88]
00000000007ef1c0	stur	x23, [x29, #-0xd8]
00000000007ef1c4	madd	x8, x26, x16, x25
00000000007ef1c8	add	x8, x8, w21, sxtw #1
00000000007ef1cc	ldrh	w10, [x8, #0x66]
00000000007ef1d0	cbz	w10, 0x7ef740
00000000007ef1d4	sxtw	x9, w21
00000000007ef1d8	madd	x8, x26, x16, x25
00000000007ef1dc	add	x22, x8, x9
00000000007ef1e0	ldrb	w8, [x22, #0x7e]!
00000000007ef1e4	and	w8, w8, #0x7
00000000007ef1e8	cmp	w8, #0x0
00000000007ef1ec	ccmp	w8, #0x6, #0x4, ne
00000000007ef1f0	ccmp	w8, #0x3, #0x2, ne
00000000007ef1f4	b.lo	0x7ef710
00000000007ef1f8	ldrsb	w11, [x23]
00000000007ef1fc	cmp	w11, #0x1
00000000007ef200	b.lt	0x7ef798
00000000007ef204	mov	w8, #0x0
00000000007ef208	sub	w1, w10, #0x1
00000000007ef20c	madd	x10, x26, x16, x25
00000000007ef210	add	x9, x10, x9
00000000007ef214	ldrsb	x9, [x9, #0x72]
00000000007ef218	add	x9, x10, x9, lsl #1
00000000007ef21c	ldrh	w9, [x9, #0x6]
00000000007ef220	and	x10, x11, #0xff
00000000007ef224	ldr	x11, [x15, x26, lsl #3]
00000000007ef228	add	x11, x11, #0x2
00000000007ef22c	ldrh	w12, [x11]
00000000007ef230	cmp	w12, w9
00000000007ef234	b.eq	0x7ef240
00000000007ef238	strh	w12, [x20, w8, sxtw #1]
00000000007ef23c	add	w8, w8, #0x1
00000000007ef240	add	x11, x11, #0x2
00000000007ef244	subs	x10, x10, #0x1
00000000007ef248	b.ne	0x7ef22c
00000000007ef24c	cmp	w8, #0x2
00000000007ef250	b.ne	0x7ef798
00000000007ef254	ldurh	w24, [x29, #-0x60]
00000000007ef258	ldrh	w8, [x19, x24, lsl #1]
00000000007ef25c	ldurh	w27, [x29, #-0x5e]
00000000007ef260	ldrh	w9, [x19, x27, lsl #1]
00000000007ef264	cmp	w8, w9
00000000007ef268	b.ne	0x7ef710
00000000007ef26c	smaddl	x8, w24, w16, x25
00000000007ef270	ldrh	w8, [x8, #0x8e]
00000000007ef274	smaddl	x9, w27, w16, x25
00000000007ef278	ldrh	w9, [x9, #0x8e]
00000000007ef27c	cmp	w0, #0x1
00000000007ef280	b.eq	0x7ef2c0
00000000007ef284	cmp	w0, #0x2
00000000007ef288	b.ne	0x7ef7dc
00000000007ef28c	stur	x1, [x29, #-0x78]
00000000007ef290	stur	w28, [x29, #-0x7c]
00000000007ef294	mov	x10, x15
00000000007ef298	mov	x11, x15
00000000007ef29c	mov	x12, x19
00000000007ef2a0	mov	x1, x19
00000000007ef2a4	cmp	w8, w9
00000000007ef2a8	b.ne	0x7ef340
00000000007ef2ac	ldur	w8, [x29, #-0xc8]
00000000007ef2b0	add	w8, w8, #0x1
00000000007ef2b4	stur	w8, [x29, #-0xc8]
00000000007ef2b8	ldur	w28, [x29, #-0x7c]
00000000007ef2bc	b	0x7ef710
00000000007ef2c0	cmp	w8, w9
00000000007ef2c4	b.ne	0x7ef710
00000000007ef2c8	stur	w28, [x29, #-0x7c]
00000000007ef2cc	stur	x1, [x29, #-0x78]
00000000007ef2d0	and	w4, w1, #0xffff
00000000007ef2d4	ldr	x8, [sp, #0x58]
00000000007ef2d8	stp	x13, x8, [sp, #0x40]
00000000007ef2dc	str	x14, [sp, #0x38]
00000000007ef2e0	ldur	x8, [x29, #-0x88]
00000000007ef2e4	stp	x19, x8, [sp, #0x28]
00000000007ef2e8	ldr	x9, [sp, #0x80]
00000000007ef2ec	sub	x6, x29, #0x60
00000000007ef2f0	ldp	x28, x8, [sp, #0x70]
00000000007ef2f4	stp	x8, x9, [sp, #0x18]
00000000007ef2f8	ldr	x19, [sp, #0x60]
00000000007ef2fc	stp	x19, x28, [sp, #0x8]
00000000007ef300	mov	w8, #0x1
00000000007ef304	str	x8, [sp]
00000000007ef308	mov	x23, x13
00000000007ef30c	ldur	x0, [x29, #-0xd0]
00000000007ef310	mov	x1, x25
00000000007ef314	ldur	x2, [x29, #-0xa0]
00000000007ef318	ldr	w3, [sp, #0x6c]
00000000007ef31c	mov	x5, x26
00000000007ef320	mov	w7, #0x0
00000000007ef324	bl	_BreakNeighborsTie
00000000007ef328	cmp	w0, #0x0
00000000007ef32c	b.le	0x7ef60c
00000000007ef330	ldr	x12, [x19]
00000000007ef334	ldr	x1, [x28]
00000000007ef338	ldur	x10, [x29, #-0xe0]
00000000007ef33c	mov	x11, x23
00000000007ef340	stp	x1, x12, [sp, #0xe0]
00000000007ef344	str	x11, [sp, #0xf0]
00000000007ef348	stur	x10, [x29, #-0xe8]
00000000007ef34c	ldur	x28, [x29, #-0xb0]
00000000007ef350	mov	x0, x28
00000000007ef354	ldr	x25, [sp, #0xa8]
00000000007ef358	mov	x1, x25
00000000007ef35c	bl	0x889454 ; symbol stub for: _bzero
00000000007ef360	ldur	x19, [x29, #-0xa8]
00000000007ef364	mov	x0, x19
00000000007ef368	mov	x1, x25
00000000007ef36c	bl	0x889454 ; symbol stub for: _bzero
00000000007ef370	ldur	x20, [x29, #-0xc0]
00000000007ef374	mov	x0, x20
00000000007ef378	mov	x1, x25
00000000007ef37c	bl	0x889454 ; symbol stub for: _bzero
00000000007ef380	ldur	x23, [x29, #-0xb8]
00000000007ef384	mov	x0, x23
00000000007ef388	mov	x1, x25
00000000007ef38c	bl	0x889454 ; symbol stub for: _bzero
00000000007ef390	mov	w8, #0x1
00000000007ef394	sturh	w8, [x29, #-0x66]
00000000007ef398	ldr	w9, [sp, #0xdc]
00000000007ef39c	strh	w9, [x28, x26, lsl #1]
00000000007ef3a0	strh	w9, [x19, x26, lsl #1]
00000000007ef3a4	strh	w8, [x20, x26, lsl #1]
00000000007ef3a8	strh	w8, [x23, x26, lsl #1]
00000000007ef3ac	sturh	w26, [x29, #-0x64]
00000000007ef3b0	ldur	x10, [x29, #-0x78]
00000000007ef3b4	sturh	w10, [x29, #-0x62]
00000000007ef3b8	ldur	w8, [x29, #-0xc4]
00000000007ef3bc	tbz	w8, #0x0, 0x7ef408
00000000007ef3c0	ldrb	w8, [x22]
00000000007ef3c4	and	w8, w8, #0xf
00000000007ef3c8	cmp	w8, #0xe
00000000007ef3cc	b.ne	0x7ef408
00000000007ef3d0	ldr	x8, [sp, #0x88]
00000000007ef3d4	ldrh	w9, [x8]
00000000007ef3d8	and	x8, x10, #0xffff
00000000007ef3dc	ldr	x25, [sp, #0x98]
00000000007ef3e0	mov	w11, #0x98
00000000007ef3e4	smaddl	x10, w8, w11, x25
00000000007ef3e8	ldrh	w10, [x10, #0x8e]
00000000007ef3ec	cmp	w9, w10
00000000007ef3f0	b.ne	0x7ef6bc
00000000007ef3f4	smaddl	x8, w8, w11, x25
00000000007ef3f8	ldrb	w8, [x8, #0x49]
00000000007ef3fc	cmp	w8, #0x3
00000000007ef400	cset	w8, eq
00000000007ef404	b	0x7ef410
00000000007ef408	mov	w8, #0x0
00000000007ef40c	ldr	x25, [sp, #0x98]
00000000007ef410	ldur	x9, [x29, #-0xe8]
00000000007ef414	ldp	x11, x10, [sp, #0xe8]
00000000007ef418	ldr	x12, [sp, #0xe0]
00000000007ef41c	sbfx	w8, w8, #0, #1
00000000007ef420	stur	w8, [x29, #-0x6c]
00000000007ef424	str	wzr, [sp, #0x48]
00000000007ef428	sub	x8, x29, #0x6c
00000000007ef42c	str	x8, [sp, #0x40]
00000000007ef430	sub	x8, x29, #0x66
00000000007ef434	str	x8, [sp, #0x38]
00000000007ef438	ldur	x8, [x29, #-0x88]
00000000007ef43c	stp	x12, x8, [sp, #0x28]
00000000007ef440	stp	x10, x11, [sp, #0x18]
00000000007ef444	and	w1, w26, #0xffff
00000000007ef448	sub	x5, x29, #0x64
00000000007ef44c	str	x9, [sp, #0x10]
00000000007ef450	ldur	x28, [x29, #-0xb8]
00000000007ef454	str	x28, [sp, #0x8]
00000000007ef458	ldur	x20, [x29, #-0xc0]
00000000007ef45c	str	x20, [sp]
00000000007ef460	mov	x0, x25
00000000007ef464	mov	x2, x24
00000000007ef468	mov	x3, x1
00000000007ef46c	mov	x4, x27
00000000007ef470	ldp	x23, x19, [x29, #-0xb0]
00000000007ef474	mov	x6, x23
00000000007ef478	mov	x7, x19
00000000007ef47c	bl	_CreateCheckSymmPaths
00000000007ef480	stur	w0, [x29, #-0xe8]
00000000007ef484	ldur	w8, [x29, #-0x6c]
00000000007ef488	ldr	w9, [sp, #0xcc]
00000000007ef48c	str	w9, [sp, #0x30]
00000000007ef490	ldr	x9, [sp, #0xd0]
00000000007ef494	str	x9, [sp, #0x28]
00000000007ef498	stp	w8, wzr, [sp, #0x1c]
```

### `_CompareReversedStereoINChI3`

- **符号原名**：`_CompareReversedStereoINChI3` (450 行, 来自 `CoreChemistry`)

```asm
0000000000845ccc	sub	sp, sp, #0x70
0000000000845cd0	stp	x28, x27, [sp, #0x10]
0000000000845cd4	stp	x26, x25, [sp, #0x20]
0000000000845cd8	stp	x24, x23, [sp, #0x30]
0000000000845cdc	stp	x22, x21, [sp, #0x40]
0000000000845ce0	stp	x20, x19, [sp, #0x50]
0000000000845ce4	stp	x29, x30, [sp, #0x60]
0000000000845ce8	add	x29, sp, #0x60
0000000000845cec	mov	x19, x2
0000000000845cf0	mov	x20, x1
0000000000845cf4	mov	x21, x0
0000000000845cf8	cbz	x0, 0x845d1c
0000000000845cfc	ldr	w24, [x21]
0000000000845d00	cbz	x20, 0x845d24
0000000000845d04	ldr	w22, [x20]
0000000000845d08	cbz	x21, 0x845d2c
0000000000845d0c	ldr	w23, [x21, #0x30]
0000000000845d10	cbz	x20, 0x845d34
0000000000845d14	ldr	w5, [x20, #0x30]
0000000000845d18	b	0x845d38
0000000000845d1c	mov	w24, #0x0
0000000000845d20	cbnz	x20, 0x845d04
0000000000845d24	mov	w22, #0x0
0000000000845d28	cbnz	x21, 0x845d0c
0000000000845d2c	mov	w23, #0x0
0000000000845d30	cbnz	x20, 0x845d14
0000000000845d34	mov	w5, #0x0
0000000000845d38	ldr	w26, [x19, #0x324]
0000000000845d3c	ldr	w27, [x19, #0x29c]
0000000000845d40	ldr	w25, [x19, #0x2e0]
0000000000845d44	orr	w8, w24, w22
0000000000845d48	cbz	w8, 0x845ee8
0000000000845d4c	stp	w26, w25, [sp]
0000000000845d50	str	x23, [sp, #0x8]
0000000000845d54	ldr	w25, [x19, #0x3ac]
0000000000845d58	ldr	w23, [x19, #0x214]
0000000000845d5c	ldr	w28, [x19, #0x258]
0000000000845d60	cmp	w24, w22
0000000000845d64	b.ne	0x845d9c
0000000000845d68	ldr	x0, [x21, #0x8]
0000000000845d6c	ldr	x1, [x20, #0x8]
0000000000845d70	sbfiz	x2, x24, #1, #32
0000000000845d74	mov	x26, x5
0000000000845d78	bl	0x88967c ; symbol stub for: _memcmp
0000000000845d7c	mov	x5, x26
0000000000845d80	cbnz	w0, 0x845d9c
0000000000845d84	sxtw	x2, w24
0000000000845d88	ldr	x0, [x21, #0x10]
0000000000845d8c	ldr	x1, [x20, #0x10]
0000000000845d90	bl	0x88967c ; symbol stub for: _memcmp
0000000000845d94	mov	x5, x26
0000000000845d98	cbz	w0, 0x8463c0
0000000000845d9c	mov	w15, #0x0
0000000000845da0	add	w9, w23, w25
0000000000845da4	neg	w10, w28
0000000000845da8	cmp	w24, #0x1
0000000000845dac	b.lt	0x845ef4
0000000000845db0	cmp	w22, #0x1
0000000000845db4	b.lt	0x845ef4
0000000000845db8	mov	w16, #0x0
0000000000845dbc	mov	w13, #0x0
0000000000845dc0	mov	w12, #0x0
0000000000845dc4	mov	w11, #0x0
0000000000845dc8	mov	w8, #0x0
0000000000845dcc	mov	w14, #0x0
0000000000845dd0	mov	w15, #0x0
0000000000845dd4	ldr	x17, [x21, #0x8]
0000000000845dd8	ldr	x0, [x20, #0x8]
0000000000845ddc	sxtw	x1, w16
0000000000845de0	ldrh	w3, [x17, w16, sxtw #1]
0000000000845de4	sxtw	x2, w13
0000000000845de8	ldrh	w4, [x0, w13, sxtw #1]
0000000000845dec	cmp	w3, w4
0000000000845df0	b.ne	0x845e14
0000000000845df4	ldr	x3, [x21, #0x10]
0000000000845df8	ldrb	w1, [x3, x1]
0000000000845dfc	ldr	x3, [x20, #0x10]
0000000000845e00	ldrb	w2, [x3, x2]
0000000000845e04	cmp	w1, w2
0000000000845e08	cinc	w12, w12, ne
0000000000845e0c	add	w16, w16, #0x1
0000000000845e10	b	0x845ed0
0000000000845e14	b.hs	0x845e74
0000000000845e18	ldr	x3, [x21, #0x10]
0000000000845e1c	ldrb	w2, [x3, x1]
0000000000845e20	cmp	w2, #0x4
0000000000845e24	cinc	w11, w11, eq
0000000000845e28	cmp	w9, w10
0000000000845e2c	b.ne	0x845e68
0000000000845e30	cmp	w23, #0x1f
0000000000845e34	b.gt	0x845e4c
0000000000845e38	add	x2, x19, w23, sxtw #1
0000000000845e3c	add	w23, w23, #0x1
0000000000845e40	str	w23, [x19, #0x214]
0000000000845e44	strh	w16, [x2, #0x1d4]
0000000000845e48	ldrb	w2, [x3, x1]
0000000000845e4c	cmp	w2, #0x4
0000000000845e50	ccmp	w25, #0x1f, #0x0, eq
0000000000845e54	b.gt	0x845e68
0000000000845e58	add	x1, x19, w25, sxtw #1
0000000000845e5c	add	w25, w25, #0x1
0000000000845e60	str	w25, [x19, #0x3ac]
0000000000845e64	strh	w16, [x1, #0x36c]
0000000000845e68	add	w15, w15, #0x1
0000000000845e6c	add	w16, w16, #0x1
0000000000845e70	b	0x845ed4
0000000000845e74	ldr	x3, [x20, #0x10]
0000000000845e78	ldrb	w1, [x3, x2]
0000000000845e7c	cmp	w1, #0x4
0000000000845e80	cinc	w8, w8, eq
0000000000845e84	cmp	w9, w10
0000000000845e88	b.ne	0x845ecc
0000000000845e8c	cmp	w28, #0x1f
0000000000845e90	b.gt	0x845ea8
0000000000845e94	add	x1, x19, w28, sxtw #1
0000000000845e98	add	w28, w28, #0x1
0000000000845e9c	str	w28, [x19, #0x258]
0000000000845ea0	strh	w13, [x1, #0x218]
0000000000845ea4	ldrb	w1, [x3, x2]
0000000000845ea8	cmp	w1, #0x4
0000000000845eac	b.ne	0x845ecc
0000000000845eb0	ldrsw	x1, [x19, #0x3f0]
0000000000845eb4	cmp	w1, #0x1f
0000000000845eb8	b.gt	0x845ecc
0000000000845ebc	add	w2, w1, #0x1
0000000000845ec0	str	w2, [x19, #0x3f0]
0000000000845ec4	add	x1, x19, x1, lsl #1
0000000000845ec8	strh	w16, [x1, #0x3b0]
0000000000845ecc	add	w14, w14, #0x1
0000000000845ed0	add	w13, w13, #0x1
0000000000845ed4	cmp	w16, w24
0000000000845ed8	b.ge	0x845f0c
0000000000845edc	cmp	w13, w22
0000000000845ee0	b.lt	0x845ddc
0000000000845ee4	b	0x845f0c
0000000000845ee8	mov	w28, #0x0
0000000000845eec	cbnz	x21, 0x846040
0000000000845ef0	b	0x846068
0000000000845ef4	mov	x14, x15
0000000000845ef8	mov	x8, x15
0000000000845efc	mov	x11, x15
0000000000845f00	mov	x12, x15
0000000000845f04	mov	x13, x15
0000000000845f08	mov	x16, x15
0000000000845f0c	cmp	w16, w24
0000000000845f10	b.ge	0x845f8c
0000000000845f14	ldr	x17, [x21, #0x10]
0000000000845f18	mov	x0, x16
0000000000845f1c	sxtw	x0, w0
0000000000845f20	add	w15, w24, w15
0000000000845f24	sxtw	x1, w24
0000000000845f28	ldr	w26, [sp]
0000000000845f2c	ldrb	w2, [x17, x0]
0000000000845f30	cmp	w2, #0x4
0000000000845f34	cinc	w11, w11, eq
0000000000845f38	cmp	w9, w10
0000000000845f3c	b.ne	0x845f78
0000000000845f40	cmp	w23, #0x1f
0000000000845f44	b.gt	0x845f5c
0000000000845f48	add	x2, x19, w23, sxtw #1
0000000000845f4c	add	w23, w23, #0x1
0000000000845f50	str	w23, [x19, #0x214]
0000000000845f54	strh	w0, [x2, #0x1d4]
0000000000845f58	ldrb	w2, [x17, x0]
0000000000845f5c	cmp	w2, #0x4
0000000000845f60	ccmp	w25, #0x1f, #0x0, eq
0000000000845f64	b.gt	0x845f78
0000000000845f68	add	x2, x19, w25, sxtw #1
0000000000845f6c	add	w25, w25, #0x1
0000000000845f70	str	w25, [x19, #0x3ac]
0000000000845f74	strh	w0, [x2, #0x36c]
0000000000845f78	add	x0, x0, #0x1
0000000000845f7c	cmp	x1, x0
0000000000845f80	b.ne	0x845f2c
0000000000845f84	sub	w15, w15, w16
0000000000845f88	b	0x845f90
0000000000845f8c	ldr	w26, [sp]
0000000000845f90	cmp	w13, w22
0000000000845f94	ldr	x23, [sp, #0x8]
0000000000845f98	ldr	w25, [sp, #0x4]
0000000000845f9c	b.ge	0x845ff0
0000000000845fa0	ldr	x16, [x20, #0x10]
0000000000845fa4	mov	x17, x13
0000000000845fa8	sxtw	x17, w17
0000000000845fac	add	w14, w22, w14
0000000000845fb0	sxtw	x0, w22
0000000000845fb4	ldrb	w1, [x16, x17]
0000000000845fb8	cmp	w1, #0x4
0000000000845fbc	cinc	w8, w8, eq
0000000000845fc0	cmp	w9, w10
0000000000845fc4	b.ne	0x845fe0
0000000000845fc8	cmp	w28, #0x1f
0000000000845fcc	b.gt	0x845fe0
0000000000845fd0	add	x1, x19, w28, sxtw #1
0000000000845fd4	add	w28, w28, #0x1
0000000000845fd8	str	w28, [x19, #0x258]
0000000000845fdc	strh	w17, [x1, #0x218]
0000000000845fe0	add	x17, x17, #0x1
0000000000845fe4	cmp	x0, x17
0000000000845fe8	b.ne	0x845fb4
0000000000845fec	sub	w14, w14, w13
0000000000845ff0	cmp	w12, #0x0
0000000000845ff4	cset	w9, ne
0000000000845ff8	lsl	w9, w9, #17
0000000000845ffc	orr	w10, w9, #0x40000
0000000000846000	cmp	w11, #0x0
0000000000846004	csel	w10, w9, w10, eq
0000000000846008	orr	w12, w10, #0x80000
000000000084600c	cmp	w15, w11
0000000000846010	csel	w10, w10, w12, eq
0000000000846014	cmp	w15, #0x0
0000000000846018	csel	w9, w9, w10, eq
000000000084601c	orr	w10, w9, #0x100000
0000000000846020	cmp	w8, #0x0
0000000000846024	csel	w10, w9, w10, eq
0000000000846028	orr	w11, w10, #0x200000
000000000084602c	cmp	w14, w8
0000000000846030	csel	w8, w10, w11, eq
0000000000846034	cmp	w14, #0x0
0000000000846038	csel	w28, w9, w8, eq
000000000084603c	cbz	x21, 0x846068
0000000000846040	cbz	x20, 0x846068
0000000000846044	ldr	w8, [x20, #0x28]
0000000000846048	cmp	w8, #0x2
000000000084604c	b.eq	0x846068
0000000000846050	ldr	w9, [x21, #0x28]
0000000000846054	cmp	w9, #0x0
0000000000846058	ccmp	w9, w8, #0x4, ne
000000000084605c	ccmp	w8, #0x0, #0x4, ne
0000000000846060	orr	w8, w28, #0x10000
0000000000846064	csel	w28, w28, w8, eq
0000000000846068	orr	w8, w23, w5
000000000084606c	cbz	w8, 0x84639c
0000000000846070	cmp	w23, w5
0000000000846074	b.ne	0x8460c8
0000000000846078	ldr	x0, [x21, #0x38]
000000000084607c	ldr	x1, [x20, #0x38]
0000000000846080	sbfiz	x22, x23, #1, #32
0000000000846084	mov	x2, x22
0000000000846088	mov	x24, x5
000000000084608c	bl	0x88967c ; symbol stub for: _memcmp
0000000000846090	mov	x5, x24
0000000000846094	cbnz	w0, 0x8460c8
0000000000846098	ldr	x0, [x21, #0x40]
000000000084609c	ldr	x1, [x20, #0x40]
00000000008460a0	mov	x2, x22
00000000008460a4	bl	0x88967c ; symbol stub for: _memcmp
00000000008460a8	mov	x5, x24
00000000008460ac	cbnz	w0, 0x8460c8
00000000008460b0	sxtw	x2, w23
```

### `_CompareReversedStereoINChI2`

- **符号原名**：`_CompareReversedStereoINChI2` (431 行, 来自 `CoreChemistry`)

```asm
00000000008315b8	sub	sp, sp, #0x80
00000000008315bc	stp	x28, x27, [sp, #0x20]
00000000008315c0	stp	x26, x25, [sp, #0x30]
00000000008315c4	stp	x24, x23, [sp, #0x40]
00000000008315c8	stp	x22, x21, [sp, #0x50]
00000000008315cc	stp	x20, x19, [sp, #0x60]
00000000008315d0	stp	x29, x30, [sp, #0x70]
00000000008315d4	add	x29, sp, #0x70
00000000008315d8	mov	x19, x2
00000000008315dc	mov	x20, x1
00000000008315e0	mov	x21, x0
00000000008315e4	ldr	w27, [x2, #0x324]
00000000008315e8	ldr	w28, [x2, #0x29c]
00000000008315ec	ldr	w24, [x2, #0x2e0]
00000000008315f0	cbz	x0, 0x8317ac
00000000008315f4	cbz	x20, 0x8317c0
00000000008315f8	ldrsw	x22, [x21]
00000000008315fc	ldrsw	x23, [x20]
0000000000831600	ldr	w25, [x21, #0x30]
0000000000831604	ldr	w26, [x20, #0x30]
0000000000831608	orr	w8, w22, w23
000000000083160c	cbz	w8, 0x831910
0000000000831610	stp	x26, x25, [sp, #0x10]
0000000000831614	ldr	w5, [x19, #0x3ac]
0000000000831618	ldr	w25, [x19, #0x214]
000000000083161c	ldr	w26, [x19, #0x258]
0000000000831620	cmp	w22, w23
0000000000831624	b.ne	0x83165c
0000000000831628	ldr	x0, [x21, #0x8]
000000000083162c	ldr	x1, [x20, #0x8]
0000000000831630	lsl	x2, x22, #1
0000000000831634	str	w5, [sp, #0xc]
0000000000831638	bl	0x88967c ; symbol stub for: _memcmp
000000000083163c	ldr	w5, [sp, #0xc]
0000000000831640	cbnz	w0, 0x83165c
0000000000831644	ldr	x0, [x21, #0x10]
0000000000831648	ldr	x1, [x20, #0x10]
000000000083164c	mov	x2, x22
0000000000831650	bl	0x88967c ; symbol stub for: _memcmp
0000000000831654	ldr	w5, [sp, #0xc]
0000000000831658	cbz	w0, 0x831c68
000000000083165c	mov	w15, #0x0
0000000000831660	add	w9, w25, w5
0000000000831664	neg	w10, w26
0000000000831668	cmp	w22, #0x1
000000000083166c	b.lt	0x8317d8
0000000000831670	cmp	w23, #0x1
0000000000831674	b.lt	0x8317d8
0000000000831678	mov	w16, #0x0
000000000083167c	mov	w13, #0x0
0000000000831680	mov	w12, #0x0
0000000000831684	mov	w11, #0x0
0000000000831688	mov	w8, #0x0
000000000083168c	mov	w14, #0x0
0000000000831690	mov	w15, #0x0
0000000000831694	ldr	x17, [x21, #0x8]
0000000000831698	ldr	x0, [x20, #0x8]
000000000083169c	sxtw	x1, w16
00000000008316a0	ldrh	w3, [x17, w16, sxtw #1]
00000000008316a4	sxtw	x2, w13
00000000008316a8	ldrh	w4, [x0, w13, sxtw #1]
00000000008316ac	cmp	w3, w4
00000000008316b0	b.ne	0x8316d4
00000000008316b4	ldr	x3, [x21, #0x10]
00000000008316b8	ldrb	w1, [x3, x1]
00000000008316bc	ldr	x3, [x20, #0x10]
00000000008316c0	ldrb	w2, [x3, x2]
00000000008316c4	cmp	w1, w2
00000000008316c8	cinc	w12, w12, ne
00000000008316cc	add	w16, w16, #0x1
00000000008316d0	b	0x831794
00000000008316d4	b.hs	0x831738
00000000008316d8	ldr	x3, [x21, #0x10]
00000000008316dc	ldrb	w2, [x3, x1]
00000000008316e0	cmp	w2, #0x4
00000000008316e4	cinc	w11, w11, eq
00000000008316e8	cmp	w9, w10
00000000008316ec	b.ne	0x83172c
00000000008316f0	cmp	w25, #0x1f
00000000008316f4	b.gt	0x83170c
00000000008316f8	add	x2, x19, w25, sxtw #1
00000000008316fc	add	w25, w25, #0x1
0000000000831700	str	w25, [x19, #0x214]
0000000000831704	strh	w16, [x2, #0x1d4]
0000000000831708	ldrb	w2, [x3, x1]
000000000083170c	cmp	w2, #0x4
0000000000831710	ccmp	w5, #0x1f, #0x0, eq
0000000000831714	b.gt	0x83172c
0000000000831718	add	x1, x19, w5, sxtw #1
000000000083171c	add	w2, w5, #0x1
0000000000831720	str	w2, [x19, #0x3ac]
0000000000831724	strh	w16, [x1, #0x36c]
0000000000831728	mov	x5, x2
000000000083172c	add	w15, w15, #0x1
0000000000831730	add	w16, w16, #0x1
0000000000831734	b	0x831798
0000000000831738	ldr	x3, [x20, #0x10]
000000000083173c	ldrb	w1, [x3, x2]
0000000000831740	cmp	w1, #0x4
0000000000831744	cinc	w8, w8, eq
0000000000831748	cmp	w9, w10
000000000083174c	b.ne	0x831790
0000000000831750	cmp	w26, #0x1f
0000000000831754	b.gt	0x83176c
0000000000831758	add	x1, x19, w26, sxtw #1
000000000083175c	add	w26, w26, #0x1
0000000000831760	str	w26, [x19, #0x258]
0000000000831764	strh	w13, [x1, #0x218]
0000000000831768	ldrb	w1, [x3, x2]
000000000083176c	cmp	w1, #0x4
0000000000831770	b.ne	0x831790
0000000000831774	ldrsw	x1, [x19, #0x3f0]
0000000000831778	cmp	w1, #0x1f
000000000083177c	b.gt	0x831790
0000000000831780	add	w2, w1, #0x1
0000000000831784	str	w2, [x19, #0x3f0]
0000000000831788	add	x1, x19, x1, lsl #1
000000000083178c	strh	w16, [x1, #0x3b0]
0000000000831790	add	w14, w14, #0x1
0000000000831794	add	w13, w13, #0x1
0000000000831798	cmp	w16, w22
000000000083179c	b.ge	0x8317f0
00000000008317a0	cmp	w13, w23
00000000008317a4	b.lt	0x83169c
00000000008317a8	b	0x8317f0
00000000008317ac	cbz	x20, 0x8317d0
00000000008317b0	mov	w25, #0x0
00000000008317b4	mov	w22, #0x0
00000000008317b8	ldr	w26, [x20, #0x30]
00000000008317bc	b	0x83192c
00000000008317c0	mov	w26, #0x0
00000000008317c4	mov	w22, #0x0
00000000008317c8	ldr	w25, [x21, #0x30]
00000000008317cc	b	0x83192c
00000000008317d0	mov	w22, #0x0
00000000008317d4	b	0x831c44
00000000008317d8	mov	x14, x15
00000000008317dc	mov	x8, x15
00000000008317e0	mov	x11, x15
00000000008317e4	mov	x12, x15
00000000008317e8	mov	x13, x15
00000000008317ec	mov	x16, x15
00000000008317f0	cmp	w16, w22
00000000008317f4	b.ge	0x831868
00000000008317f8	ldr	x17, [x21, #0x10]
00000000008317fc	mov	x0, x16
0000000000831800	sxtw	x0, w0
0000000000831804	add	w15, w22, w15
0000000000831808	ldrb	w1, [x17, x0]
000000000083180c	cmp	w1, #0x4
0000000000831810	cinc	w11, w11, eq
0000000000831814	cmp	w9, w10
0000000000831818	b.ne	0x831858
000000000083181c	cmp	w25, #0x1f
0000000000831820	b.gt	0x831838
0000000000831824	add	x1, x19, w25, sxtw #1
0000000000831828	add	w25, w25, #0x1
000000000083182c	str	w25, [x19, #0x214]
0000000000831830	strh	w0, [x1, #0x1d4]
0000000000831834	ldrb	w1, [x17, x0]
0000000000831838	cmp	w1, #0x4
000000000083183c	ccmp	w5, #0x1f, #0x0, eq
0000000000831840	b.gt	0x831858
0000000000831844	add	x1, x19, w5, sxtw #1
0000000000831848	add	w2, w5, #0x1
000000000083184c	str	w2, [x19, #0x3ac]
0000000000831850	strh	w0, [x1, #0x36c]
0000000000831854	mov	x5, x2
0000000000831858	add	x0, x0, #0x1
000000000083185c	cmp	x22, x0
0000000000831860	b.ne	0x831808
0000000000831864	sub	w15, w15, w16
0000000000831868	cmp	w13, w23
000000000083186c	ldr	x25, [sp, #0x18]
0000000000831870	b.ge	0x8318c0
0000000000831874	ldr	x16, [x20, #0x10]
0000000000831878	mov	x17, x13
000000000083187c	sxtw	x17, w17
0000000000831880	add	w14, w23, w14
0000000000831884	ldrb	w0, [x16, x17]
0000000000831888	cmp	w0, #0x4
000000000083188c	cinc	w8, w8, eq
0000000000831890	cmp	w9, w10
0000000000831894	b.ne	0x8318b0
0000000000831898	cmp	w26, #0x1f
000000000083189c	b.gt	0x8318b0
00000000008318a0	add	x0, x19, w26, sxtw #1
00000000008318a4	add	w26, w26, #0x1
00000000008318a8	str	w26, [x19, #0x258]
00000000008318ac	strh	w17, [x0, #0x218]
00000000008318b0	add	x17, x17, #0x1
00000000008318b4	cmp	x23, x17
00000000008318b8	b.ne	0x831884
00000000008318bc	sub	w14, w14, w13
00000000008318c0	cmp	w12, #0x0
00000000008318c4	cset	w9, ne
00000000008318c8	lsl	w9, w9, #21
00000000008318cc	orr	w10, w9, #0x400000
00000000008318d0	cmp	w11, #0x0
00000000008318d4	csel	w10, w9, w10, eq
00000000008318d8	orr	w12, w10, #0x800000
00000000008318dc	cmp	w15, w11
00000000008318e0	csel	w10, w10, w12, eq
00000000008318e4	cmp	w15, #0x0
00000000008318e8	csel	w9, w9, w10, eq
00000000008318ec	orr	w10, w9, #0x1000000
00000000008318f0	cmp	w8, #0x0
00000000008318f4	csel	w10, w9, w10, eq
00000000008318f8	orr	w11, w10, #0x2000000
00000000008318fc	cmp	w14, w8
0000000000831900	csel	w8, w10, w11, eq
0000000000831904	cmp	w14, #0x0
0000000000831908	csel	w8, w9, w8, eq
000000000083190c	ldr	x26, [sp, #0x10]
0000000000831910	ldr	w9, [x21, #0x28]
0000000000831914	ldr	w10, [x20, #0x28]
0000000000831918	cmp	w9, w10
000000000083191c	ccmp	w9, #0x0, #0x4, ne
0000000000831920	ccmp	w10, #0x0, #0x4, ne
0000000000831924	orr	w9, w8, #0x100000
0000000000831928	csel	w22, w8, w9, eq
000000000083192c	orr	w8, w25, w26
0000000000831930	cbz	w8, 0x831c44
0000000000831934	cmp	w25, w26
0000000000831938	b.ne	0x83197c
000000000083193c	ldr	x0, [x21, #0x38]
0000000000831940	ldr	x1, [x20, #0x38]
0000000000831944	sbfiz	x23, x25, #1, #32
0000000000831948	mov	x2, x23
000000000083194c	bl	0x88967c ; symbol stub for: _memcmp
0000000000831950	cbnz	w0, 0x83197c
0000000000831954	ldr	x0, [x21, #0x40]
0000000000831958	ldr	x1, [x20, #0x40]
000000000083195c	mov	x2, x23
0000000000831960	bl	0x88967c ; symbol stub for: _memcmp
0000000000831964	cbnz	w0, 0x83197c
0000000000831968	sxtw	x2, w25
000000000083196c	ldr	x0, [x21, #0x48]
0000000000831970	ldr	x1, [x20, #0x48]
0000000000831974	bl	0x88967c ; symbol stub for: _memcmp
0000000000831978	cbz	w0, 0x831c44
000000000083197c	mov	w14, #0x0
0000000000831980	add	w9, w28, w27
0000000000831984	neg	w10, w24
0000000000831988	cmp	w25, #0x1
000000000083198c	b.lt	0x831ae0
0000000000831990	cmp	w26, #0x1
0000000000831994	b.lt	0x831ae0
0000000000831998	mov	w16, #0x0
000000000083199c	mov	w13, #0x0
```

### `ConvertProtocol(NMRMolType*, ProtonType*, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&, bool*)`

- **符号原名**：`__ZL15ConvertProtocolP10NMRMolTypeP10ProtonTypeRNSt3__112basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEEPb` (418 行, 来自 `ChemDrawBase`)

```asm
000000000026894c	stp	x28, x27, [sp, #-0x60]!
0000000000268950	stp	x26, x25, [sp, #0x10]
0000000000268954	stp	x24, x23, [sp, #0x20]
0000000000268958	stp	x22, x21, [sp, #0x30]
000000000026895c	stp	x20, x19, [sp, #0x40]
0000000000268960	stp	x29, x30, [sp, #0x50]
0000000000268964	add	x29, sp, #0x50
0000000000268968	sub	sp, sp, #0x1b0
000000000026896c	mov	x28, x3
0000000000268970	mov	x24, x2
0000000000268974	mov	x21, x1
0000000000268978	mov	x22, x0
000000000026897c	adrp	x8, 1042 ; 0x67a000
0000000000268980	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
0000000000268984	ldr	x8, [x8]
0000000000268988	stur	x8, [x29, #-0x60]
000000000026898c	stp	xzr, xzr, [sp, #0x88]
0000000000268990	str	xzr, [sp, #0x98]
0000000000268994	stp	xzr, xzr, [sp, #0x70]
0000000000268998	str	xzr, [sp, #0x80]
000000000026899c	stp	xzr, xzr, [sp, #0x60]
00000000002689a0	str	xzr, [sp, #0x58]
00000000002689a4	strb	wzr, [x3]
00000000002689a8	ldr	x8, [x1, #0x18]
00000000002689ac	ldr	w25, [x8]
00000000002689b0	bl	__ZN7ChemNMR15ResourceManager11GetInstanceEv
00000000002689b4	cmp	w25, #0x0
00000000002689b8	b.le	0x268a3c
00000000002689bc	ldr	x9, [x0, #0xb0]
00000000002689c0	mov	w8, #0x78
00000000002689c4	str	x9, [sp, #0x38]
00000000002689c8	madd	x1, x25, x8, x9
00000000002689cc	add	x0, sp, #0x88
00000000002689d0	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000002689d4	mov	w8, #0x78
00000000002689d8	ldr	x9, [sp, #0x38]
00000000002689dc	madd	x8, x25, x8, x9
00000000002689e0	ldr	w19, [x8, #0x70]
00000000002689e4	ldp	w20, w23, [x21, #0x30]
00000000002689e8	ldr	w8, [x21, #0xc]
00000000002689ec	mov	w9, #0x1388
00000000002689f0	adrp	x10, 941 ; 0x615000
00000000002689f4	add	x10, x10, #0x774 ; literal pool for: " "
00000000002689f8	cmp	w8, w9
00000000002689fc	b.lt	0x268a88
0000000000268a00	ldrsb	w8, [sp, #0x9f]
0000000000268a04	ldr	x9, [sp, #0x88]
0000000000268a08	cmp	w8, #0x0
0000000000268a0c	add	x8, sp, #0x88
0000000000268a10	csel	x8, x9, x8, lt
0000000000268a14	stp	x10, x8, [sp, #0x8]
0000000000268a18	adrp	x8, 959 ; 0x627000
0000000000268a1c	add	x8, x8, #0xbd1 ; literal pool for: "n.a."
0000000000268a20	str	x8, [sp]
0000000000268a24	adrp	x2, 959 ; 0x627000
0000000000268a28	add	x2, x2, #0xbc7 ; literal pool for: "%12s%6s%s"
0000000000268a2c	add	x0, sp, #0xa1
0000000000268a30	mov	w1, #0xff
0000000000268a34	bl	0x576244 ; symbol stub for: _snprintf
0000000000268a38	b	0x268af4
0000000000268a3c	ldr	w8, [x21, #0xc]
0000000000268a40	mov	w9, #0x1388
0000000000268a44	cmp	w8, w9
0000000000268a48	b.lt	0x268e40
0000000000268a4c	ldrsw	x8, [x21]
0000000000268a50	ldr	x9, [x22, #0x8]
0000000000268a54	ldr	x8, [x9, x8, lsl #3]
0000000000268a58	ldr	w8, [x8]
0000000000268a5c	sub	w8, w8, #0xa
0000000000268a60	cmn	w8, #0x4
0000000000268a64	b.hi	0x268eac
0000000000268a68	adrp	x8, 959 ; 0x627000
0000000000268a6c	add	x8, x8, #0xbd6 ; literal pool for: "not estimated"
0000000000268a70	str	x8, [sp, #0x10]
0000000000268a74	adrp	x8, 941 ; 0x615000
0000000000268a78	add	x8, x8, #0x774 ; literal pool for: " "
0000000000268a7c	adrp	x9, 959 ; 0x627000
0000000000268a80	add	x9, x9, #0xbd1 ; literal pool for: "n.a."
0000000000268a84	b	0x268ec8
0000000000268a88	ldr	x8, [x21, #0x18]
0000000000268a8c	ldr	w0, [x8, #0x4]
0000000000268a90	add	x22, sp, #0x40
0000000000268a94	add	x8, sp, #0x40
0000000000268a98	bl	__ZL11ShiftStringi
0000000000268a9c	ldrsb	w8, [sp, #0x57]
0000000000268aa0	ldr	x9, [sp, #0x40]
0000000000268aa4	cmp	w8, #0x0
0000000000268aa8	csel	x8, x9, x22, lt
0000000000268aac	ldrsb	w9, [sp, #0x9f]
0000000000268ab0	ldr	x10, [sp, #0x88]
0000000000268ab4	cmp	w9, #0x0
0000000000268ab8	add	x9, sp, #0x88
0000000000268abc	csel	x11, x10, x9, lt
0000000000268ac0	adrp	x9, 941 ; 0x615000
0000000000268ac4	add	x9, x9, #0x774 ; literal pool for: " "
0000000000268ac8	stp	x9, x11, [sp, #0x8]
0000000000268acc	str	x8, [sp]
0000000000268ad0	adrp	x2, 959 ; 0x627000
0000000000268ad4	add	x2, x2, #0xbc7 ; literal pool for: "%12s%6s%s"
0000000000268ad8	add	x0, sp, #0xa1
0000000000268adc	mov	w1, #0xff
0000000000268ae0	bl	0x576244 ; symbol stub for: _snprintf
0000000000268ae4	ldrsb	w8, [sp, #0x57]
0000000000268ae8	tbz	w8, #0x1f, 0x268af4
0000000000268aec	ldr	x0, [sp, #0x40]
0000000000268af0	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000268af4	add	x0, sp, #0x58
0000000000268af8	add	x1, sp, #0xa1
0000000000268afc	bl	0x5754ac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
0000000000268b00	stp	x24, x25, [sp, #0x28]
0000000000268b04	mov	w22, #0x0
0000000000268b08	add	w8, w20, w19
0000000000268b0c	add	w8, w8, w23
0000000000268b10	str	x8, [sp, #0x20]
0000000000268b14	add	x26, sp, #0x70
0000000000268b18	adrp	x25, 959 ; 0x627000
0000000000268b1c	add	x25, x25, #0xc19 ; literal pool for: "correction"
0000000000268b20	adrp	x23, 1040 ; 0x678000
0000000000268b24	ldr	x23, [x23, #0x8d8] ; literal pool symbol address: __DefaultRuneLocale
0000000000268b28	mov	w19, #0x1
0000000000268b2c	adrp	x24, 941 ; 0x615000
0000000000268b30	add	x24, x24, #0x774 ; literal pool for: " "
0000000000268b34	ldr	x8, [x21, #0x18]
0000000000268b38	lsl	x27, x19, #3
0000000000268b3c	ldr	w8, [x8, x27]
0000000000268b40	cmn	w8, #0x1
0000000000268b44	b.eq	0x268d94
0000000000268b48	bl	__ZN7ChemNMR15ResourceManager11GetInstanceEv
0000000000268b4c	ldr	x20, [x0, #0xc0]
0000000000268b50	cbz	x20, 0x268b70
0000000000268b54	ldr	x8, [x21, #0x18]
0000000000268b58	ldr	w8, [x8, x27]
0000000000268b5c	ldr	w9, [x20]
0000000000268b60	cmp	w9, w8
0000000000268b64	b.eq	0x268c48
0000000000268b68	ldr	x20, [x20, #0x58]
0000000000268b6c	cbnz	x20, 0x268b5c
0000000000268b70	add	x0, sp, #0x70
0000000000268b74	adrp	x1, 943 ; 0x617000
0000000000268b78	add	x1, x1, #0x935 ; literal pool for: "?"
0000000000268b7c	bl	0x5754ac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
0000000000268b80	ldrsb	w8, [sp, #0x87]
0000000000268b84	ldr	x9, [sp, #0x70]
0000000000268b88	cmp	w8, #0x0
0000000000268b8c	csel	x27, x9, x26, lt
0000000000268b90	mov	x0, x27
0000000000268b94	adrp	x1, 959 ; 0x627000
0000000000268b98	add	x1, x1, #0xc11 ; literal pool for: "general"
0000000000268b9c	bl	0x5762ec ; symbol stub for: _strstr
0000000000268ba0	cbz	x0, 0x268bac
0000000000268ba4	mov	w8, #0x1
0000000000268ba8	strb	w8, [x28]
0000000000268bac	mov	x0, x27
0000000000268bb0	mov	x1, x25
0000000000268bb4	bl	0x5762ec ; symbol stub for: _strstr
0000000000268bb8	mov	x8, x0
0000000000268bbc	ldr	x9, [x21, #0x18]
0000000000268bc0	add	x9, x9, x19, lsl #3
0000000000268bc4	ldr	w0, [x9, #0x4]
0000000000268bc8	cbz	x8, 0x268be0
0000000000268bcc	mov	w8, #0x1388
0000000000268bd0	cmp	w0, w8
0000000000268bd4	csel	w8, w0, wzr, lt
0000000000268bd8	add	w22, w8, w22
0000000000268bdc	b	0x268cdc
0000000000268be0	mov	w8, #0x1387
0000000000268be4	cmp	w0, w8
0000000000268be8	b.gt	0x268cac
0000000000268bec	add	x8, sp, #0x40
0000000000268bf0	bl	__ZL11ShiftStringi
0000000000268bf4	ldrsb	w8, [sp, #0x57]
0000000000268bf8	ldr	x9, [sp, #0x40]
0000000000268bfc	cmp	w8, #0x0
0000000000268c00	add	x8, sp, #0x40
0000000000268c04	csel	x8, x9, x8, lt
0000000000268c08	ldrsb	w9, [sp, #0x87]
0000000000268c0c	ldr	x10, [sp, #0x70]
0000000000268c10	cmp	w9, #0x0
0000000000268c14	csel	x9, x10, x26, lt
0000000000268c18	stp	x24, x9, [sp, #0x8]
0000000000268c1c	add	x0, sp, #0xa1
0000000000268c20	str	x8, [sp]
0000000000268c24	mov	w1, #0xff
0000000000268c28	adrp	x2, 959 ; 0x627000
0000000000268c2c	add	x2, x2, #0xc24 ; literal pool for: "\n%29s%6s%s"
0000000000268c30	bl	0x576244 ; symbol stub for: _snprintf
0000000000268c34	ldrsb	w8, [sp, #0x57]
0000000000268c38	tbz	w8, #0x1f, 0x268cd0
0000000000268c3c	ldr	x0, [sp, #0x40]
0000000000268c40	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000268c44	b	0x268cd0
0000000000268c48	add	x1, x20, #0x4
0000000000268c4c	add	x0, sp, #0x70
0000000000268c50	bl	0x5754ac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
0000000000268c54	ldr	w8, [x20, #0x54]
0000000000268c58	cmp	w8, #0x1
0000000000268c5c	ldr	x9, [sp, #0x30]
0000000000268c60	ccmp	w9, w8, #0x4, ge
0000000000268c64	b.eq	0x268b80
0000000000268c68	mov	x24, x28
0000000000268c6c	ldrsb	w8, [sp, #0x9f]
0000000000268c70	ldr	x9, [sp, #0x88]
0000000000268c74	cmp	w8, #0x0
0000000000268c78	add	x8, sp, #0x88
0000000000268c7c	csel	x28, x9, x8, lt
0000000000268c80	ldrsb	w0, [x28]
0000000000268c84	tbnz	w0, #0x1f, 0x268c98
0000000000268c88	add	x8, x23, w0, uxtw #2
0000000000268c8c	ldr	w8, [x8, #0x3c]
0000000000268c90	and	w0, w8, #0x100
0000000000268c94	b	0x268ca0
0000000000268c98	mov	w1, #0x100
0000000000268c9c	bl	0x575a88 ; symbol stub for: ___maskrune
0000000000268ca0	cbnz	w0, 0x268cec
0000000000268ca4	add	x28, x28, #0x1
0000000000268ca8	b	0x268c80
0000000000268cac	stp	x24, x27, [sp, #0x8]
0000000000268cb0	add	x0, sp, #0xa1
0000000000268cb4	adrp	x8, 959 ; 0x627000
0000000000268cb8	add	x8, x8, #0xbe4 ; literal pool for: "?  "
0000000000268cbc	str	x8, [sp]
0000000000268cc0	mov	w1, #0xff
0000000000268cc4	adrp	x2, 959 ; 0x627000
0000000000268cc8	add	x2, x2, #0xc24 ; literal pool for: "\n%29s%6s%s"
0000000000268ccc	bl	0x576244 ; symbol stub for: _snprintf
0000000000268cd0	add	x0, sp, #0x58
0000000000268cd4	add	x1, sp, #0xa1
0000000000268cd8	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
0000000000268cdc	add	x19, x19, #0x1
0000000000268ce0	cmp	x19, #0xf
0000000000268ce4	b.ne	0x268b34
0000000000268ce8	b	0x268d94
0000000000268cec	ldrsw	x8, [x20, #0x54]
0000000000268cf0	ldr	x9, [sp, #0x38]
0000000000268cf4	mov	w10, #0x78
0000000000268cf8	smaddl	x27, w8, w10, x9
0000000000268cfc	ldrsb	w8, [x27, #0x17]
0000000000268d00	tbz	w8, #0x1f, 0x268d10
0000000000268d04	ldr	x27, [x27]
0000000000268d08	b	0x268d10
0000000000268d0c	add	x27, x27, #0x1
0000000000268d10	ldrsb	w0, [x27]
0000000000268d14	tbnz	w0, #0x1f, 0x268d28
0000000000268d18	add	x8, x23, w0, uxtw #2
0000000000268d1c	ldr	w8, [x8, #0x3c]
0000000000268d20	and	w0, w8, #0x100
0000000000268d24	b	0x268d30
0000000000268d28	mov	w1, #0x100
0000000000268d2c	bl	0x575a88 ; symbol stub for: ___maskrune
0000000000268d30	cbz	w0, 0x268d0c
```

### `GetHeteroatomRadicalName(int const&)`

- **符号原名**：`__Z24GetHeteroatomRadicalNameRKi` (389 行, 来自 `CoreChemistry`)

```asm
000000000027f418	sub	sp, sp, #0x60
000000000027f41c	stp	x20, x19, [sp, #0x40]
000000000027f420	stp	x29, x30, [sp, #0x50]
000000000027f424	add	x29, sp, #0x50
000000000027f428	mov	x19, x8
000000000027f42c	ldr	w8, [x0]
000000000027f430	cmp	w8, #0x6e
000000000027f434	b.hs	0x27f9e0
000000000027f438	mov	x20, x0
000000000027f43c	cmp	w8, #0x2e
000000000027f440	b.gt	0x27f470
000000000027f444	cmp	w8, #0xe
000000000027f448	b.gt	0x27f49c
000000000027f44c	cmp	w8, #0x1
000000000027f450	b.eq	0x27f4e8
000000000027f454	cmp	w8, #0x7
000000000027f458	b.eq	0x27f4f4
000000000027f45c	cmp	w8, #0x8
000000000027f460	b.ne	0x27f538
000000000027f464	adrp	x1, 1688 ; 0x917000
000000000027f468	add	x1, x1, #0x5a3 ; literal pool for: "oxy"
000000000027f46c	b	0x27f594
000000000027f470	cmp	w8, #0x4e
000000000027f474	b.le	0x27f4cc
000000000027f478	cmp	w8, #0x4f
000000000027f47c	b.eq	0x27f500
000000000027f480	cmp	w8, #0x52
000000000027f484	b.eq	0x27f50c
000000000027f488	cmp	w8, #0x56
000000000027f48c	b.ne	0x27f538
000000000027f490	adrp	x1, 1695 ; 0x91e000
000000000027f494	add	x1, x1, #0x273 ; literal pool for: "radonio"
000000000027f498	b	0x27f594
000000000027f49c	sub	w9, w8, #0x19
000000000027f4a0	cmp	w9, #0x8
000000000027f4a4	b.hi	0x27f524
000000000027f4a8	adrp	x8, 1761 ; 0x960000
000000000027f4ac	add	x8, x8, #0x3a4
000000000027f4b0	adr	x10, #16
000000000027f4b4	ldrb	w11, [x8, x9]
000000000027f4b8	add	x10, x10, x11, lsl #2
000000000027f4bc	br	x10
000000000027f4c0	adrp	x1, 1695 ; 0x91e000
000000000027f4c4	add	x1, x1, #0x25f ; literal pool for: "manganio"
000000000027f4c8	b	0x27f594
000000000027f4cc	cmp	w8, #0x2f
000000000027f4d0	b.eq	0x27f518
000000000027f4d4	cmp	w8, #0x32
000000000027f4d8	b.ne	0x27f538
000000000027f4dc	adrp	x1, 1695 ; 0x91e000
000000000027f4e0	add	x1, x1, #0x284 ; literal pool for: "stannio"
000000000027f4e4	b	0x27f594
000000000027f4e8	adrp	x1, 1695 ; 0x91e000
000000000027f4ec	add	x1, x1, #0x233 ; literal pool for: "hydrido"
000000000027f4f0	b	0x27f594
000000000027f4f4	adrp	x1, 1693 ; 0x91c000
000000000027f4f8	add	x1, x1, #0x5c6 ; literal pool for: "amino"
000000000027f4fc	b	0x27f594
000000000027f500	adrp	x1, 1695 ; 0x91e000
000000000027f504	add	x1, x1, #0x24a ; literal pool for: "aurio"
000000000027f508	b	0x27f594
000000000027f50c	adrp	x1, 1695 ; 0x91e000
000000000027f510	add	x1, x1, #0x257 ; literal pool for: "plumbio"
000000000027f514	b	0x27f594
000000000027f518	adrp	x1, 1695 ; 0x91e000
000000000027f51c	add	x1, x1, #0x27b ; literal pool for: "argentio"
000000000027f520	b	0x27f594
000000000027f524	cmp	w8, #0xf
000000000027f528	b.ne	0x27f538
000000000027f52c	adrp	x1, 1695 ; 0x91e000
000000000027f530	add	x1, x1, #0x268 ; literal pool for: "phosphorio"
000000000027f534	b	0x27f594
000000000027f538	bl	__Z11csGetPTablev
000000000027f53c	ldr	w8, [x20]
000000000027f540	cmp	w8, #0x1
000000000027f544	b.lt	0x27f5a8
000000000027f548	ldp	x9, x10, [x0, #0x8]
000000000027f54c	sub	x10, x10, x9
000000000027f550	lsr	x10, x10, #3
000000000027f554	mov	w11, #0xaf8b
000000000027f558	movk	w11, #0x8af8, lsl #16
000000000027f55c	mul	w10, w10, w11
000000000027f560	cmp	w8, w10
000000000027f564	b.ge	0x27f5a8
000000000027f568	mov	w10, #0x118
000000000027f56c	madd	x8, x8, x10, x9
000000000027f570	b	0x27f5ac
000000000027f574	adrp	x1, 1695 ; 0x91e000
000000000027f578	add	x1, x1, #0x243 ; literal pool for: "cuprio"
000000000027f57c	b	0x27f594
000000000027f580	adrp	x1, 1695 ; 0x91e000
000000000027f584	add	x1, x1, #0x23b ; literal pool for: "arsenio"
000000000027f588	b	0x27f594
000000000027f58c	adrp	x1, 1695 ; 0x91e000
000000000027f590	add	x1, x1, #0x250 ; literal pool for: "ferrio"
000000000027f594	mov	x0, x19
000000000027f598	ldp	x29, x30, [sp, #0x50]
000000000027f59c	ldp	x20, x19, [sp, #0x40]
000000000027f5a0	add	sp, sp, #0x60
000000000027f5a4	b	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000027f5a8	mov	x8, #0x0
000000000027f5ac	ldrsb	w9, [x8, #0x87]
000000000027f5b0	tbnz	w9, #0x1f, 0x27f5c8
000000000027f5b4	ldr	q0, [x8, #0x70]!
000000000027f5b8	str	q0, [sp, #0x20]
000000000027f5bc	ldr	x8, [x8, #0x10]
000000000027f5c0	str	x8, [sp, #0x30]
000000000027f5c4	b	0x27f5d4
000000000027f5c8	ldp	x1, x2, [x8, #0x70]
000000000027f5cc	add	x0, sp, #0x20
000000000027f5d0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
000000000027f5d4	ldrsb	w8, [sp, #0x37]
000000000027f5d8	ldr	x9, [sp, #0x20]
000000000027f5dc	cmp	w8, #0x0
000000000027f5e0	add	x20, sp, #0x20
000000000027f5e4	csel	x8, x9, x20, lt
000000000027f5e8	ldrsb	w0, [x8]
000000000027f5ec	bl	0x8893c4 ; symbol stub for: ___tolower
000000000027f5f0	ldrsb	w8, [sp, #0x37]
000000000027f5f4	ldr	x9, [sp, #0x20]
000000000027f5f8	cmp	w8, #0x0
000000000027f5fc	csel	x8, x9, x20, lt
000000000027f600	strb	w0, [x8]
000000000027f604	ldrsb	w9, [sp, #0x37]
000000000027f608	tbnz	w9, #0x1f, 0x27f620
000000000027f60c	and	w8, w9, #0xff
000000000027f610	cmp	w8, #0x3
000000000027f614	b.ls	0x27f780
000000000027f618	and	x8, x9, #0xff
000000000027f61c	b	0x27f62c
000000000027f620	ldr	x8, [sp, #0x28]
000000000027f624	cmp	x8, #0x3
000000000027f628	b.ls	0x27f6f8
000000000027f62c	sub	x2, x8, #0x3
000000000027f630	add	x0, sp, #0x8
000000000027f634	add	x1, sp, #0x20
000000000027f638	sub	x4, x29, #0x18
000000000027f63c	mov	x3, #-0x1
000000000027f640	bl	0x888da0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2ERKS5_mmRKS4_
000000000027f644	ldrsb	w8, [sp, #0x1f]
000000000027f648	tbnz	w8, #0x1f, 0x27f678
000000000027f64c	cmp	w8, #0x3
000000000027f650	b.ne	0x27f6dc
000000000027f654	ldrh	w8, [sp, #0x8]
000000000027f658	mov	w9, #0x7569
000000000027f65c	eor	w8, w8, w9
000000000027f660	ldrb	w9, [sp, #0xa]
000000000027f664	mov	w10, #0x6d
000000000027f668	eor	w9, w9, w10
000000000027f66c	orr	w8, w8, w9
000000000027f670	cbnz	w8, 0x27f6dc
000000000027f674	b	0x27f6a8
000000000027f678	ldp	x0, x8, [sp, #0x8]
000000000027f67c	cmp	x8, #0x3
000000000027f680	b.ne	0x27f6d8
000000000027f684	ldrh	w8, [x0]
000000000027f688	mov	w9, #0x7569
000000000027f68c	eor	w8, w8, w9
000000000027f690	ldrb	w9, [x0, #0x2]
000000000027f694	mov	w10, #0x6d
000000000027f698	eor	w9, w9, w10
000000000027f69c	orr	w20, w8, w9
000000000027f6a0	bl	0x889280 ; symbol stub for: __ZdlPv
000000000027f6a4	cbnz	w20, 0x27f6dc
000000000027f6a8	ldrb	w8, [sp, #0x37]
000000000027f6ac	sxtb	w9, w8
000000000027f6b0	ldr	x10, [sp, #0x28]
000000000027f6b4	cmp	w9, #0x0
000000000027f6b8	csel	x8, x10, x8, lt
000000000027f6bc	sub	x3, x8, #0x3
000000000027f6c0	add	x0, sp, #0x8
000000000027f6c4	add	x1, sp, #0x20
000000000027f6c8	sub	x4, x29, #0x18
000000000027f6cc	mov	x2, #0x0
000000000027f6d0	bl	0x888da0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2ERKS5_mmRKS4_
000000000027f6d4	b	0x27f938
000000000027f6d8	bl	0x889280 ; symbol stub for: __ZdlPv
000000000027f6dc	ldrsb	w9, [sp, #0x37]
000000000027f6e0	tbnz	w9, #0x1f, 0x27f6f8
000000000027f6e4	and	w8, w9, #0xff
000000000027f6e8	cmp	w8, #0x3
000000000027f6ec	b.ls	0x27f780
000000000027f6f0	and	x8, x9, #0xff
000000000027f6f4	b	0x27f704
000000000027f6f8	ldr	x8, [sp, #0x28]
000000000027f6fc	cmp	x8, #0x3
000000000027f700	b.ls	0x27f790
000000000027f704	sub	x2, x8, #0x3
000000000027f708	add	x0, sp, #0x8
000000000027f70c	add	x1, sp, #0x20
000000000027f710	sub	x4, x29, #0x18
000000000027f714	mov	x3, #-0x1
000000000027f718	bl	0x888da0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2ERKS5_mmRKS4_
000000000027f71c	adrp	x1, 1695 ; 0x91e000
000000000027f720	add	x1, x1, #0x28c ; literal pool for: "ine"
000000000027f724	add	x0, sp, #0x8
000000000027f728	bl	__ZNSt3__1eqB8ue170006IcNS_11char_traitsIcEENS_9allocatorIcEEEEbRKNS_12basic_stringIT_T0_T1_EEPKS6_
000000000027f72c	mov	x20, x0
000000000027f730	ldrsb	w8, [sp, #0x1f]
000000000027f734	tbz	w8, #0x1f, 0x27f740
000000000027f738	ldr	x0, [sp, #0x8]
000000000027f73c	bl	0x889280 ; symbol stub for: __ZdlPv
000000000027f740	cbz	w20, 0x27f774
000000000027f744	ldrb	w8, [sp, #0x37]
000000000027f748	sxtb	w9, w8
000000000027f74c	ldr	x10, [sp, #0x28]
000000000027f750	cmp	w9, #0x0
000000000027f754	csel	x8, x10, x8, lt
000000000027f758	sub	x3, x8, #0x3
000000000027f75c	add	x0, sp, #0x8
000000000027f760	add	x1, sp, #0x20
000000000027f764	sub	x4, x29, #0x18
000000000027f768	mov	x2, #0x0
000000000027f76c	bl	0x888da0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2ERKS5_mmRKS4_
000000000027f770	b	0x27f938
000000000027f774	ldrsb	w8, [sp, #0x37]
000000000027f778	tbnz	w8, #0x1f, 0x27f790
000000000027f77c	and	w8, w8, #0xff
000000000027f780	cmp	w8, #0x2
000000000027f784	b.ls	0x27f8b0
000000000027f788	mov	w8, w8
000000000027f78c	b	0x27f79c
000000000027f790	ldr	x8, [sp, #0x28]
000000000027f794	cmp	x8, #0x2
000000000027f798	b.ls	0x27f828
000000000027f79c	sub	x2, x8, #0x2
000000000027f7a0	add	x0, sp, #0x8
000000000027f7a4	add	x1, sp, #0x20
000000000027f7a8	sub	x4, x29, #0x18
000000000027f7ac	mov	x3, #-0x1
000000000027f7b0	bl	0x888da0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2ERKS5_mmRKS4_
000000000027f7b4	adrp	x1, 1695 ; 0x91e000
000000000027f7b8	add	x1, x1, #0x290 ; literal pool for: "on"
000000000027f7bc	add	x0, sp, #0x8
000000000027f7c0	bl	__ZNSt3__1eqB8ue170006IcNS_11char_traitsIcEENS_9allocatorIcEEEEbRKNS_12basic_stringIT_T0_T1_EEPKS6_
000000000027f7c4	mov	x20, x0
000000000027f7c8	ldrsb	w8, [sp, #0x1f]
000000000027f7cc	tbz	w8, #0x1f, 0x27f7d8
000000000027f7d0	ldr	x0, [sp, #0x8]
000000000027f7d4	bl	0x889280 ; symbol stub for: __ZdlPv
000000000027f7d8	cbz	w20, 0x27f80c
000000000027f7dc	ldrb	w8, [sp, #0x37]
000000000027f7e0	sxtb	w9, w8
000000000027f7e4	ldr	x10, [sp, #0x28]
000000000027f7e8	cmp	w9, #0x0
000000000027f7ec	csel	x8, x10, x8, lt
000000000027f7f0	sub	x3, x8, #0x2
000000000027f7f4	add	x0, sp, #0x8
000000000027f7f8	add	x1, sp, #0x20
000000000027f7fc	sub	x4, x29, #0x18
```

### `_UnmarkNonStereo`

- **符号原名**：`_UnmarkNonStereo` (358 行, 来自 `CoreChemistry`)

```asm
0000000000868070	sub	sp, sp, #0x130
0000000000868074	stp	x28, x27, [sp, #0xd0]
0000000000868078	stp	x26, x25, [sp, #0xe0]
000000000086807c	stp	x24, x23, [sp, #0xf0]
0000000000868080	stp	x22, x21, [sp, #0x100]
0000000000868084	stp	x20, x19, [sp, #0x110]
0000000000868088	stp	x29, x30, [sp, #0x120]
000000000086808c	add	x29, sp, #0x120
0000000000868090	str	w5, [sp, #0x54]
0000000000868094	stur	x4, [x29, #-0x88]
0000000000868098	mov	x19, x3
000000000086809c	mov	x20, x2
00000000008680a0	mov	x23, x1
00000000008680a4	str	x0, [sp, #0x70]
00000000008680a8	adrp	x8, 316 ; 0x9a4000
00000000008680ac	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000008680b0	ldr	x8, [x8]
00000000008680b4	stur	x8, [x29, #-0x60]
00000000008680b8	sxtw	x21, w20
00000000008680bc	mov	x0, x21
00000000008680c0	bl	0x889664 ; symbol stub for: _malloc
00000000008680c4	cbz	x0, 0x8685c8
00000000008680c8	stp	x0, x19, [sp, #0x58]
00000000008680cc	mov	w8, #0x0
00000000008680d0	mov	w15, #0x0
00000000008680d4	mov	w24, #0x0
00000000008680d8	add	w22, w20, #0x1
00000000008680dc	add	x25, x23, #0x66
00000000008680e0	mov	w26, #0x98
00000000008680e4	str	x9, [sp, #0x48]
00000000008680e8	sub	x13, x29, #0x68
00000000008680ec	mov	w28, #0x1
00000000008680f0	str	x20, [sp]
00000000008680f4	mov	w9, w20
00000000008680f8	str	x9, [sp, #0x40]
00000000008680fc	str	x21, [sp, #0x68]
0000000000868100	stp	x25, x22, [sp, #0x10]
0000000000868104	mov	x20, x15
0000000000868108	ldr	x9, [sp]
000000000086810c	tbnz	w9, #0x1f, 0x8685b8
0000000000868110	mov	x11, #0x0
0000000000868114	mov	w12, #0x0
0000000000868118	str	wzr, [sp, #0x38]
000000000086811c	str	w20, [sp, #0xc]
0000000000868120	mov	x15, x20
0000000000868124	ldr	x9, [sp, #0x40]
0000000000868128	cmp	x11, x9
000000000086812c	b.eq	0x86814c
0000000000868130	ldur	x9, [x29, #-0x88]
0000000000868134	ldrh	w9, [x9, x11, lsl #1]
0000000000868138	str	x9, [sp, #0x48]
000000000086813c	ldrh	w9, [x19, x9, lsl #1]
0000000000868140	ldr	w10, [sp, #0x38]
0000000000868144	cmp	w10, w9
0000000000868148	b.eq	0x868578
000000000086814c	sub	w9, w11, w12
0000000000868150	str	w9, [sp, #0x3c]
0000000000868154	cmp	w9, w8
0000000000868158	b.le	0x868554
000000000086815c	ldur	x8, [x29, #-0x88]
0000000000868160	ldrh	w9, [x8, w12, sxtw #1]
0000000000868164	smaddl	x8, w9, w26, x23
0000000000868168	ldrh	w10, [x8, #0x64]
000000000086816c	cbz	w10, 0x868178
0000000000868170	mov	w9, #0x0
0000000000868174	b	0x868180
0000000000868178	smaddl	x9, w9, w26, x23
000000000086817c	ldrsb	w9, [x9, #0x4b]
0000000000868180	ldrsb	w14, [x8, #0x49]
0000000000868184	add	w8, w9, w14
0000000000868188	cmp	w8, #0x4
000000000086818c	b.le	0x868198
0000000000868190	mov	w8, #0x0
0000000000868194	b	0x8685a0
0000000000868198	sxtw	x8, w14
000000000086819c	str	x8, [sp, #0x90]
00000000008681a0	cmp	w8, #0x1
00000000008681a4	b.lt	0x8681bc
00000000008681a8	mov	x8, #0x0
00000000008681ac	strh	w8, [x13, x8, lsl #1]
00000000008681b0	add	x8, x8, #0x1
00000000008681b4	cmp	x14, x8
00000000008681b8	b.ne	0x8681ac
00000000008681bc	sxtw	x8, w12
00000000008681c0	cmp	x11, x8
00000000008681c4	b.le	0x868514
00000000008681c8	stp	x8, x12, [sp, #0x20]
00000000008681cc	str	w15, [sp, #0x34]
00000000008681d0	mov	w10, #0x0
00000000008681d4	add	w15, w14, #0x1
00000000008681d8	mov	x12, x8
00000000008681dc	ldr	x25, [sp, #0x90]
00000000008681e0	str	x11, [sp, #0x88]
00000000008681e4	str	w9, [sp, #0x78]
00000000008681e8	stur	x14, [x29, #-0x80]
00000000008681ec	str	x15, [sp, #0x80]
00000000008681f0	stur	w10, [x29, #-0x6c]
00000000008681f4	ldur	x8, [x29, #-0x88]
00000000008681f8	stur	x12, [x29, #-0x78]
00000000008681fc	ldrh	w27, [x8, x12, lsl #1]
0000000000868200	smaddl	x8, w27, w26, x23
0000000000868204	add	x8, x8, #0x6
0000000000868208	ldr	x0, [sp, #0x70]
000000000086820c	stp	x8, x19, [x0, #0x10]
0000000000868210	sub	x1, x29, #0x68
0000000000868214	mov	x2, x25
0000000000868218	mov	w3, #0x2
000000000086821c	adrp	x4, -182 ; 0x7b2000
0000000000868220	add	x4, x4, #0x80
0000000000868224	bl	_insertions_sort
0000000000868228	ldur	x14, [x29, #-0x80]
000000000086822c	tbnz	w14, #0x1f, 0x8683ac
0000000000868230	mov	x22, #0x0
0000000000868234	mov	w9, #0x0
0000000000868238	mov	w20, #0x0
000000000086823c	mov	w8, #0x0
0000000000868240	mov	w21, #-0x1
0000000000868244	sub	x13, x29, #0x68
0000000000868248	ldr	x15, [sp, #0x80]
000000000086824c	str	w24, [sp, #0x7c]
0000000000868250	cmp	x22, x14
0000000000868254	b.eq	0x86827c
0000000000868258	ldrh	w10, [x13, x22, lsl #1]
000000000086825c	smaddl	x11, w27, w26, x23
0000000000868260	add	x10, x11, x10, lsl #1
0000000000868264	ldrh	w10, [x10, #0x6]
0000000000868268	ldrh	w10, [x19, x10, lsl #1]
000000000086826c	cmp	w9, w10
0000000000868270	b.ne	0x86827c
0000000000868274	add	x22, x22, #0x1
0000000000868278	b	0x86839c
000000000086827c	sub	w9, w20, w8
0000000000868280	cmp	w9, #0x2
0000000000868284	b.lt	0x86836c
0000000000868288	cmp	x22, w8, sxtw
000000000086828c	b.le	0x86835c
0000000000868290	mov	w9, #0x0
0000000000868294	mov	w28, #0x0
0000000000868298	sxtw	x8, w8
000000000086829c	mov	x10, x8
00000000008682a0	ldrh	w11, [x13, x10, lsl #1]
00000000008682a4	smaddl	x12, w27, w26, x23
00000000008682a8	add	x11, x12, x11, lsl #1
00000000008682ac	ldrh	w11, [x11, #0x6]
00000000008682b0	smaddl	x11, w11, w26, x23
00000000008682b4	ldrh	w11, [x11, #0x8e]
00000000008682b8	cmp	w9, w11
00000000008682bc	cset	w12, eq
00000000008682c0	cmp	w9, #0x0
00000000008682c4	csel	w9, w11, w9, eq
00000000008682c8	cset	w11, ne
00000000008682cc	and	w11, w11, w12
00000000008682d0	add	w28, w28, w11
00000000008682d4	add	x10, x10, #0x1
00000000008682d8	cmp	x22, x10
00000000008682dc	b.ne	0x8682a0
00000000008682e0	mov	w21, #0x0
00000000008682e4	subs	x25, x22, x8
00000000008682e8	b.le	0x868368
00000000008682ec	add	x19, x13, x8, lsl #1
00000000008682f0	ldr	x26, [sp, #0x68]
00000000008682f4	ldr	x24, [sp, #0x58]
00000000008682f8	mov	x0, x24
00000000008682fc	mov	x1, x26
0000000000868300	bl	0x889454 ; symbol stub for: _bzero
0000000000868304	mov	w8, #0x1
0000000000868308	strb	w8, [x24, x27]
000000000086830c	ldrh	w8, [x19], #0x2
0000000000868310	mov	w9, #0x98
0000000000868314	smaddl	x9, w27, w9, x23
0000000000868318	add	x8, x9, x8, lsl #1
000000000086831c	ldrh	w3, [x8, #0x6]
0000000000868320	mov	x0, x23
0000000000868324	mov	x1, x24
0000000000868328	mov	x2, x27
000000000086832c	bl	_find_atoms_with_parity
0000000000868330	add	w21, w0, w21
0000000000868334	subs	x25, x25, #0x1
0000000000868338	b.ne	0x8682f8
000000000086833c	ldr	x19, [sp, #0x60]
0000000000868340	ldr	w24, [sp, #0x7c]
0000000000868344	mov	w26, #0x98
0000000000868348	sub	x13, x29, #0x68
000000000086834c	ldur	x14, [x29, #-0x80]
0000000000868350	ldr	x25, [sp, #0x90]
0000000000868354	ldr	x15, [sp, #0x80]
0000000000868358	b	0x86836c
000000000086835c	mov	w21, #0x0
0000000000868360	mov	w28, #0x0
0000000000868364	b	0x86836c
0000000000868368	ldr	x25, [sp, #0x90]
000000000086836c	orr	w8, w21, w28
0000000000868370	cbz	w8, 0x8683b8
0000000000868374	add	x10, x22, #0x1
0000000000868378	cmp	x10, x25
000000000086837c	b.ge	0x8683c0
0000000000868380	ldrh	w8, [x13, x22, lsl #1]
0000000000868384	smaddl	x9, w27, w26, x23
0000000000868388	add	x8, x9, x8, lsl #1
000000000086838c	ldrh	w8, [x8, #0x6]
0000000000868390	ldrh	w9, [x19, x8, lsl #1]
0000000000868394	mov	x8, x22
0000000000868398	mov	x22, x10
000000000086839c	add	w20, w20, #0x1
00000000008683a0	cmp	x22, x15
00000000008683a4	b.ne	0x868250
00000000008683a8	b	0x8683c0
00000000008683ac	mov	w21, #-0x1
00000000008683b0	sub	x13, x29, #0x68
00000000008683b4	b	0x8683c0
00000000008683b8	mov	w21, #0x0
00000000008683bc	mov	w28, #0x0
00000000008683c0	ldr	w9, [sp, #0x78]
00000000008683c4	cmp	w9, #0x2
00000000008683c8	ldr	x11, [sp, #0x88]
00000000008683cc	ldur	w10, [x29, #-0x6c]
00000000008683d0	b.lt	0x86841c
00000000008683d4	ldr	w8, [sp, #0x54]
00000000008683d8	ldur	x12, [x29, #-0x78]
00000000008683dc	cbz	w8, 0x868414
00000000008683e0	smaddl	x8, w27, w26, x23
00000000008683e4	ldrsb	w8, [x8, #0x4c]
00000000008683e8	cmp	w8, #0x1
00000000008683ec	b.gt	0x868414
00000000008683f0	smaddl	x8, w27, w26, x23
00000000008683f4	ldrsb	w8, [x8, #0x4d]
00000000008683f8	cmp	w8, #0x1
00000000008683fc	b.gt	0x868414
0000000000868400	smaddl	x8, w27, w26, x23
0000000000868404	ldrsb	w8, [x8, #0x4e]
0000000000868408	cmp	w8, #0x1
000000000086840c	ccmp	w9, #0x4, #0x2, le
0000000000868410	b.lo	0x868420
0000000000868414	mov	w21, #0x0
0000000000868418	b	0x868420
000000000086841c	ldur	x12, [x29, #-0x78]
0000000000868420	cmp	w21, #0x0
0000000000868424	cinc	w10, w10, eq
0000000000868428	cmp	w28, #0x0
000000000086842c	cinc	w24, w24, ne
0000000000868430	add	x12, x12, #0x1
0000000000868434	cmp	x11, w12, uxtw
0000000000868438	b.ne	0x8681f0
000000000086843c	ldr	w8, [sp, #0x3c]
0000000000868440	cmp	w10, w8
0000000000868444	b.ne	0x868530
0000000000868448	cmp	w24, w8
000000000086844c	ldp	x25, x22, [sp, #0x10]
0000000000868450	ldr	x9, [sp, #0x20]
0000000000868454	b.eq	0x868544
```

### `_InpAtom0DToInchiAtom`

- **符号原名**：`_InpAtom0DToInchiAtom` (316 行, 来自 `CoreChemistry`)

```asm
00000000007abc94	sub	sp, sp, #0xa0
00000000007abc98	stp	x28, x27, [sp, #0x40]
00000000007abc9c	stp	x26, x25, [sp, #0x50]
00000000007abca0	stp	x24, x23, [sp, #0x60]
00000000007abca4	stp	x22, x21, [sp, #0x70]
00000000007abca8	stp	x20, x19, [sp, #0x80]
00000000007abcac	stp	x29, x30, [sp, #0x90]
00000000007abcb0	add	x29, sp, #0x90
00000000007abcb4	mov	x20, x5
00000000007abcb8	mov	x19, x4
00000000007abcbc	mov	x22, x3
00000000007abcc0	mov	x21, x2
00000000007abcc4	mov	x26, x1
00000000007abcc8	mov	x23, x0
00000000007abccc	adrp	x8, 505 ; 0x9a4000
00000000007abcd0	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000007abcd4	ldr	x8, [x8]
00000000007abcd8	str	x8, [sp, #0x38]
00000000007abcdc	str	xzr, [x3]
00000000007abce0	strh	wzr, [x2]
00000000007abce4	str	xzr, [x5]
00000000007abce8	strh	wzr, [x4]
00000000007abcec	mov	w24, w1
00000000007abcf0	cmp	w1, #0x0
00000000007abcf4	b.le	0x7abd90
00000000007abcf8	mov	x10, #0x0
00000000007abcfc	mov	w8, #0x0
00000000007abd00	mov	w9, #0x0
00000000007abd04	add	x11, x23, #0x98
00000000007abd08	mov	w12, #0xb0
00000000007abd0c	madd	x13, x10, x12, x23
00000000007abd10	ldrb	w13, [x13, #0x89]
00000000007abd14	cbz	w13, 0x7abd20
00000000007abd18	add	w8, w8, #0x1
00000000007abd1c	b	0x7abd3c
00000000007abd20	mov	x13, #0x0
00000000007abd24	ldrb	w14, [x11, x13]
00000000007abd28	cbz	w14, 0x7abd38
00000000007abd2c	add	x13, x13, #0x1
00000000007abd30	cmp	x13, #0x3
00000000007abd34	b.ne	0x7abd24
00000000007abd38	add	w9, w13, w9
00000000007abd3c	add	x10, x10, #0x1
00000000007abd40	add	x11, x11, #0xb0
00000000007abd44	cmp	x10, x24
00000000007abd48	b.ne	0x7abd0c
00000000007abd4c	cmp	w9, #0x0
00000000007abd50	cinc	w9, w9, lt
00000000007abd54	add	w25, w8, w9, asr #1
00000000007abd58	mov	x0, x24
00000000007abd5c	mov	w1, #0x78
00000000007abd60	bl	0x889460 ; symbol stub for: _calloc
00000000007abd64	str	x0, [x22]
00000000007abd68	strh	w26, [x21]
00000000007abd6c	cmp	w25, #0x1
00000000007abd70	b.lt	0x7abda4
00000000007abd74	mov	x0, x25
00000000007abd78	mov	w1, #0xc
00000000007abd7c	bl	0x889460 ; symbol stub for: _calloc
00000000007abd80	str	x0, [x20]
00000000007abd84	mov	w8, #0x1
00000000007abd88	cbnz	w26, 0x7abdac
00000000007abd8c	b	0x7abdb4
00000000007abd90	mov	w8, #0x0
00000000007abd94	mov	w25, #0x0
00000000007abd98	strh	w26, [x21]
00000000007abd9c	cbnz	w26, 0x7abdac
00000000007abda0	b	0x7abdb4
00000000007abda4	mov	w8, #0x0
00000000007abda8	cbz	w26, 0x7abdb4
00000000007abdac	ldr	x9, [x22]
00000000007abdb0	cbz	x9, 0x7ac0f8
00000000007abdb4	cbz	w8, 0x7abdc0
00000000007abdb8	ldr	x8, [x20]
00000000007abdbc	cbz	x8, 0x7ac114
00000000007abdc0	cmp	w26, #0x1
00000000007abdc4	b.lt	0x7ac100
00000000007abdc8	mov	x8, #0x0
00000000007abdcc	mov	x9, #0x0
00000000007abdd0	ldr	x15, [x22]
00000000007abdd4	mov	w10, #0x40
00000000007abdd8	mov	w11, #0xb0
00000000007abddc	mov	w12, #0x78
00000000007abde0	mov	w13, #0x2710
00000000007abde4	mov	x14, x23
00000000007abde8	madd	x16, x9, x11, x23
00000000007abdec	mov	x17, x16
00000000007abdf0	ldrsb	w0, [x17, #0x5c]!
00000000007abdf4	madd	x1, x9, x12, x15
00000000007abdf8	strh	w0, [x1, #0x6e]
00000000007abdfc	cmp	w0, #0x1
00000000007abe00	b.lt	0x7abe40
00000000007abe04	mov	x0, #0x0
00000000007abe08	add	x1, x14, x0
00000000007abe0c	ldrb	w1, [x1, #0x48]
00000000007abe10	add	x15, x15, x10
00000000007abe14	strb	w1, [x15, x0]
00000000007abe18	add	x15, x14, x0, lsl #1
00000000007abe1c	ldrh	w1, [x15, #0x8]
00000000007abe20	ldr	x15, [x22]
00000000007abe24	add	x2, x15, x8
00000000007abe28	add	x2, x2, x0, lsl #1
00000000007abe2c	strh	w1, [x2, #0x18]
00000000007abe30	add	x0, x0, #0x1
00000000007abe34	ldrsb	x1, [x17]
00000000007abe38	cmp	x0, x1
00000000007abe3c	b.lt	0x7abe08
00000000007abe40	madd	x17, x9, x11, x23
00000000007abe44	ldrb	w0, [x17, #0x63]
00000000007abe48	madd	x15, x9, x12, x15
00000000007abe4c	strb	w0, [x15, #0x77]
00000000007abe50	ldr	w0, [x16]
00000000007abe54	ldrh	w16, [x16, #0x4]
00000000007abe58	strh	w16, [x15, #0x6c]
00000000007abe5c	str	w0, [x15, #0x68]
00000000007abe60	ldrsb	w15, [x17, #0x62]
00000000007abe64	cbz	w15, 0x7abe88
00000000007abe68	cmp	w15, #0x0
00000000007abe6c	cset	w16, gt
00000000007abe70	sub	w15, w15, w16
00000000007abe74	add	w15, w15, w13
00000000007abe78	ldr	x16, [x22]
00000000007abe7c	madd	x17, x9, x12, x16
00000000007abe80	strh	w15, [x17, #0x74]
00000000007abe84	b	0x7abe8c
00000000007abe88	ldr	x16, [x22]
00000000007abe8c	mov	x15, #0x0
00000000007abe90	madd	x17, x9, x11, x23
00000000007abe94	ldrb	w17, [x17, #0x5e]
00000000007abe98	madd	x16, x9, x12, x16
00000000007abe9c	strb	w17, [x16, #0x70]
00000000007abea0	add	x16, x14, x15
00000000007abea4	ldrb	w16, [x16, #0x5f]
00000000007abea8	ldr	x17, [x22]
00000000007abeac	add	x17, x17, x8
00000000007abeb0	add	x17, x17, x15
00000000007abeb4	add	x0, x15, #0x1
00000000007abeb8	strb	w16, [x17, #0x71]
00000000007abebc	mov	x15, x0
00000000007abec0	cmp	x0, #0x3
00000000007abec4	b.ne	0x7abea0
00000000007abec8	madd	x16, x9, x11, x23
00000000007abecc	ldr	x15, [x22]
00000000007abed0	madd	x17, x9, x12, x15
00000000007abed4	add	x9, x9, #0x1
00000000007abed8	ldrb	w16, [x16, #0x64]
00000000007abedc	strb	w16, [x17, #0x76]
00000000007abee0	add	x14, x14, #0xb0
00000000007abee4	add	x10, x10, #0x78
00000000007abee8	add	x8, x8, #0x78
00000000007abeec	cmp	x9, x24
00000000007abef0	b.ne	0x7abde8
00000000007abef4	mov	x9, #0x0
00000000007abef8	mov	w26, #0x0
00000000007abefc	mov	w8, #0x0
00000000007abf00	add	x10, x23, #0x8a
00000000007abf04	mov	w11, #0xb0
00000000007abf08	add	x12, sp, #0x8
00000000007abf0c	mov	w13, #0x1
00000000007abf10	mov	w14, #0xc
00000000007abf14	mov	w15, #0x3
00000000007abf18	mov	w16, #0x2
00000000007abf1c	madd	x17, x9, x11, x23
00000000007abf20	ldrb	w1, [x17, #0x89]
00000000007abf24	cbz	w1, 0x7abf68
00000000007abf28	cmp	w8, w25
00000000007abf2c	b.ge	0x7ac10c
00000000007abf30	mov	x17, #0x0
00000000007abf34	ldr	x0, [x20]
00000000007abf38	smaddl	x0, w8, w14, x0
00000000007abf3c	strh	w9, [x0, #0x8]
00000000007abf40	strb	w1, [x0, #0xb]
00000000007abf44	strb	w16, [x0, #0xa]
00000000007abf48	ldrh	w1, [x10, x17]
00000000007abf4c	sub	w1, w1, #0x1
00000000007abf50	strh	w1, [x0, x17]
00000000007abf54	add	x17, x17, #0x2
00000000007abf58	cmp	x17, #0x8
00000000007abf5c	b.ne	0x7abf48
00000000007abf60	add	w8, w8, #0x1
00000000007abf64	b	0x7ac0dc
00000000007abf68	mov	x17, #0x0
00000000007abf6c	and	x0, x9, #0xffffffff
00000000007abf70	madd	x1, x9, x11, x23
00000000007abf74	add	x1, x1, x17
00000000007abf78	ldrb	w1, [x1, #0x98]
00000000007abf7c	cbz	w1, 0x7ac0dc
00000000007abf80	mov	x3, #0x0
00000000007abf84	str	w0, [sp, #0x8]
00000000007abf88	madd	x2, x9, x11, x23
00000000007abf8c	add	x2, x2, x17
00000000007abf90	ldrsb	x6, [x2, #0x92]
00000000007abf94	mov	x4, x0
00000000007abf98	add	x5, x3, #0x1
00000000007abf9c	madd	x2, x4, x11, x23
00000000007abfa0	add	x2, x2, x6, lsl #1
00000000007abfa4	ldrh	w2, [x2, #0x8]
00000000007abfa8	add	x6, x12, x3, lsl #2
00000000007abfac	str	w2, [x6, #0x4]
00000000007abfb0	umaddl	x6, w2, w11, x23
00000000007abfb4	ldrb	w6, [x6, #0x98]
00000000007abfb8	cmp	w6, #0x0
00000000007abfbc	ccmp	x5, #0xa, #0x2, eq
00000000007abfc0	b.hi	0x7abfec
00000000007abfc4	smaddl	x3, w2, w11, x23
00000000007abfc8	ldrh	w6, [x3, #0x8]
00000000007abfcc	cmp	x4, x6
00000000007abfd0	cset	w6, eq
00000000007abfd4	ldrb	w7, [x3, #0x5c]
00000000007abfd8	mov	x3, x5
00000000007abfdc	mov	x4, x2
00000000007abfe0	cmp	w7, #0x2
00000000007abfe4	b.eq	0x7abf98
00000000007abfe8	b	0x7ac0d0
00000000007abfec	add	w4, w3, #0x1
00000000007abff0	and	x4, x4, #0xfffffffc
00000000007abff4	cmp	w6, #0x0
00000000007abff8	ccmp	x4, #0x0, #0x0, ne
00000000007abffc	ccmp	x9, x2, #0x2, eq
00000000007ac000	b.hs	0x7ac0d0
00000000007ac004	mov	x4, #0x0
00000000007ac008	smaddl	x5, w2, w11, x23
00000000007ac00c	add	x7, x5, x4
00000000007ac010	ldrb	w6, [x7, #0x98]
00000000007ac014	cbz	w6, 0x7ac0d0
00000000007ac018	ldr	w27, [x12, x3, lsl #2]
00000000007ac01c	ldrsb	x7, [x7, #0x92]
00000000007ac020	smaddl	x28, w2, w11, x23
00000000007ac024	add	x7, x28, x7, lsl #1
00000000007ac028	ldrh	w7, [x7, #0x8]
00000000007ac02c	cmp	w27, w7
00000000007ac030	b.eq	0x7ac044
00000000007ac034	add	x4, x4, #0x1
00000000007ac038	cmp	x4, #0x3
00000000007ac03c	b.ne	0x7ac00c
00000000007ac040	b	0x7ac0d0
00000000007ac044	cmp	w8, w25
00000000007ac048	b.ge	0x7ac0cc
00000000007ac04c	sxtb	w5, w1
00000000007ac050	sxtb	w7, w6
00000000007ac054	cmp	w1, w6
00000000007ac058	cinc	w27, w13, eq
00000000007ac05c	cmp	w5, w6, sxtb
00000000007ac060	csel	w5, w5, w7, gt
00000000007ac064	cmp	w6, #0x3
00000000007ac068	ccmp	w1, #0x3, #0x2, lo
00000000007ac06c	csel	w1, w27, w5, lo
00000000007ac070	ldrh	w5, [sp, #0xc]
00000000007ac074	cmp	x3, #0x1
00000000007ac078	csinv	w3, w5, wzr, eq
```

### `_MarkKnownEqualStereoBondParities`

- **符号原名**：`_MarkKnownEqualStereoBondParities` (308 行, 来自 `CoreChemistry`)

```asm
000000000086947c	sub	sp, sp, #0x80
0000000000869480	stp	x28, x27, [sp, #0x20]
0000000000869484	stp	x26, x25, [sp, #0x30]
0000000000869488	stp	x24, x23, [sp, #0x40]
000000000086948c	stp	x22, x21, [sp, #0x50]
0000000000869490	stp	x20, x19, [sp, #0x60]
0000000000869494	stp	x29, x30, [sp, #0x70]
0000000000869498	cmp	w1, #0x1
000000000086949c	b.lt	0x869928
00000000008694a0	mov	x8, x0
00000000008694a4	mov	x9, #0x0
00000000008694a8	mov	w0, #0x0
00000000008694ac	add	x30, x8, #0x66
00000000008694b0	add	x11, x8, #0x6
00000000008694b4	str	x11, [sp, #0x18]
00000000008694b8	mov	w12, #0x98
00000000008694bc	mov	w10, w1
00000000008694c0	madd	x11, x9, x12, x8
00000000008694c4	ldrb	w11, [x11, #0x84]
00000000008694c8	cbz	w11, 0x869910
00000000008694cc	madd	x11, x9, x12, x8
00000000008694d0	ldrh	w11, [x11, #0x66]
00000000008694d4	cbz	w11, 0x869910
00000000008694d8	mov	x16, #0x0
00000000008694dc	ldrh	w17, [x2, x9, lsl #1]
00000000008694e0	madd	x11, x9, x12, x8
00000000008694e4	ldrsb	x1, [x11, #0x49]
00000000008694e8	sub	x25, x17, #0x1
00000000008694ec	and	x5, x1, #0xffffffff
00000000008694f0	madd	x11, x9, x12, x8
00000000008694f4	add	x11, x11, x16, lsl #1
00000000008694f8	ldrh	w11, [x11, #0x66]
00000000008694fc	cbz	x11, 0x869910
0000000000869500	sub	w13, w11, #0x1
0000000000869504	ldrh	w6, [x2, w13, uxtw #1]
0000000000869508	cmp	w6, w17
000000000086950c	b.lo	0x869904
0000000000869510	ccmp	x9, x13, #0x2, eq
0000000000869514	b.lo	0x869904
0000000000869518	madd	x11, x9, x12, x8
000000000086951c	add	x11, x11, x16
0000000000869520	ldrb	w11, [x11, #0x7e]
0000000000869524	tbnz	w11, #0x6, 0x869904
0000000000869528	mov	x14, #0x0
000000000086952c	madd	x19, x13, x12, x30
0000000000869530	ldrh	w7, [x19, x14, lsl #1]
0000000000869534	cbz	x7, 0x869550
0000000000869538	sub	w4, w7, #0x1
000000000086953c	cmp	x4, x9
0000000000869540	b.eq	0x869550
0000000000869544	add	x14, x14, #0x1
0000000000869548	cmp	x14, #0x3
000000000086954c	b.ne	0x869530
0000000000869550	sub	w4, w7, #0x1
0000000000869554	cmp	x4, x9
0000000000869558	b.ne	0x869920
000000000086955c	madd	x4, x13, x12, x8
0000000000869560	add	x4, x4, w14, uxtw
0000000000869564	ldrb	w4, [x4, #0x7e]
0000000000869568	cmp	w11, w4
000000000086956c	b.ne	0x869920
0000000000869570	cbz	w17, 0x869904
0000000000869574	str	w0, [sp, #0x4]
0000000000869578	str	x10, [sp, #0x8]
000000000086957c	mov	x19, #0x0
0000000000869580	and	x14, x14, #0xffffffff
0000000000869584	and	w10, w11, #0x7
0000000000869588	str	w10, [sp, #0x10]
000000000086958c	ubfx	w20, w11, #3, #3
0000000000869590	madd	x11, x9, x12, x8
0000000000869594	add	x4, x11, x16
0000000000869598	ldrsb	x4, [x4, #0x72]
000000000086959c	add	x11, x11, x4, lsl #1
00000000008695a0	ldrh	w11, [x11, #0x6]
00000000008695a4	ldrh	w21, [x2, x11, lsl #1]
00000000008695a8	madd	x11, x13, x12, x8
00000000008695ac	add	x13, x11, x14
00000000008695b0	ldrsb	x13, [x13, #0x72]
00000000008695b4	add	x13, x11, x13, lsl #1
00000000008695b8	ldrh	w13, [x13, #0x6]
00000000008695bc	ldrh	w10, [x2, x13, lsl #1]
00000000008695c0	str	w10, [sp, #0x14]
00000000008695c4	ldrsb	x23, [x11, #0x49]
00000000008695c8	and	x0, x23, #0xffffffff
00000000008695cc	mov	w24, #-0x1
00000000008695d0	sub	x11, x25, x19
00000000008695d4	ldrh	w26, [x3, x11, lsl #1]
00000000008695d8	ldrh	w11, [x2, x26, lsl #1]
00000000008695dc	cmp	w17, w11
00000000008695e0	b.ne	0x8697f4
00000000008695e4	smaddl	x11, w26, w12, x8
00000000008695e8	ldrb	w11, [x11, #0x49]
00000000008695ec	cmp	w11, w1, uxtb
00000000008695f0	b.ne	0x869920
00000000008695f4	mov	x10, x25
00000000008695f8	mov	x25, x3
00000000008695fc	smaddl	x27, w26, w12, x8
0000000000869600	ldrb	w11, [x27, #0x8b]!
0000000000869604	cbnz	w11, 0x869610
0000000000869608	mov	w11, #0x1
000000000086960c	strb	w11, [x27]
0000000000869610	cmp	w1, #0x1
0000000000869614	b.lt	0x8697d8
0000000000869618	mov	x28, #0x0
000000000086961c	mov	x15, x30
0000000000869620	smaddl	x30, w26, w12, x30
0000000000869624	smaddl	x11, w26, w12, x8
0000000000869628	add	x11, x11, x28, lsl #1
000000000086962c	ldrh	w14, [x11, #0x6]
0000000000869630	ldrh	w11, [x2, x14, lsl #1]
0000000000869634	cmp	w21, w11
0000000000869638	b.ne	0x8697c8
000000000086963c	cbz	w20, 0x8696c4
0000000000869640	mov	x11, x20
0000000000869644	mov	x7, x26
0000000000869648	mov	x22, x14
000000000086964c	umaddl	x13, w14, w12, x8
0000000000869650	ldrb	w13, [x13, #0x49]
0000000000869654	cmp	w13, #0x2
0000000000869658	b.ne	0x869698
000000000086965c	mov	w13, w22
0000000000869660	madd	x14, x13, x12, x8
0000000000869664	ldrb	w14, [x14, #0x4b]
0000000000869668	cbnz	w14, 0x869698
000000000086966c	madd	x13, x13, x12, x8
0000000000869670	ldrh	w14, [x13, #0x6]!
0000000000869674	cmp	w7, w14
0000000000869678	cset	w14, eq
000000000086967c	ldrh	w14, [x13, w14, uxtw #1]
0000000000869680	mov	x7, x22
0000000000869684	subs	w11, w11, #0x1
0000000000869688	b.ne	0x869648
000000000086968c	mov	x13, x14
0000000000869690	mov	x7, x22
0000000000869694	b	0x8696a0
0000000000869698	mov	x13, x22
000000000086969c	cbnz	w11, 0x8697c8
00000000008696a0	ldrh	w11, [x2, w13, uxtw #1]
00000000008696a4	cmp	w6, w11
00000000008696a8	b.ne	0x8697c8
00000000008696ac	ldrh	w11, [x2, w7, uxtw #1]
00000000008696b0	ldr	w14, [sp, #0x14]
00000000008696b4	cmp	w14, w11
00000000008696b8	b.ne	0x869920
00000000008696bc	mov	w14, w13
00000000008696c0	b	0x8696cc
00000000008696c4	mov	x13, x14
00000000008696c8	mov	x7, x26
00000000008696cc	madd	x11, x14, x12, x8
00000000008696d0	ldrb	w11, [x11, #0x49]
00000000008696d4	cmp	w11, w23, uxtb
00000000008696d8	ccmp	w23, #0x1, #0x8, eq
00000000008696dc	b.lt	0x869920
00000000008696e0	mul	x11, x14, x12
00000000008696e4	ldr	x3, [sp, #0x18]
00000000008696e8	add	x22, x3, x11
00000000008696ec	mov	x4, x0
00000000008696f0	ldrh	w3, [x22]
00000000008696f4	cmp	w7, w3
00000000008696f8	b.eq	0x86970c
00000000008696fc	add	x22, x22, #0x2
0000000000869700	subs	x4, x4, #0x1
0000000000869704	b.ne	0x8696f0
0000000000869708	b	0x869920
000000000086970c	madd	x22, x14, x12, x8
0000000000869710	ldrb	w3, [x22, #0x8b]!
0000000000869714	cbnz	w3, 0x869720
0000000000869718	mov	w3, #0x1
000000000086971c	strb	w3, [x22]
0000000000869720	mov	x7, #0x0
0000000000869724	ldrh	w3, [x30, x7, lsl #1]
0000000000869728	sub	w4, w3, #0x1
000000000086972c	cmp	w3, #0x0
0000000000869730	ccmp	w4, w13, #0x4, ne
0000000000869734	b.eq	0x869744
0000000000869738	add	x7, x7, #0x1
000000000086973c	cmp	x7, #0x3
0000000000869740	b.ne	0x869724
0000000000869744	cmp	w4, w13
0000000000869748	b.ne	0x8697b8
000000000086974c	mov	x13, #0x0
0000000000869750	add	x11, x15, x11
0000000000869754	ldrh	w3, [x11, x13, lsl #1]
0000000000869758	sub	w4, w3, #0x1
000000000086975c	cmp	w3, #0x0
0000000000869760	ccmp	w4, w26, #0x4, ne
0000000000869764	b.eq	0x869774
0000000000869768	add	x13, x13, #0x1
000000000086976c	cmp	x13, #0x3
0000000000869770	b.ne	0x869754
0000000000869774	cmp	w4, w26
0000000000869778	b.ne	0x869920
000000000086977c	smaddl	x11, w26, w12, x8
0000000000869780	add	x11, x11, w7, uxtw
0000000000869784	ldrb	w11, [x11, #0x7e]
0000000000869788	madd	x14, x14, x12, x8
000000000086978c	add	x13, x14, w13, uxtw
0000000000869790	ldrb	w13, [x13, #0x7e]
0000000000869794	cmp	w11, w13
0000000000869798	b.ne	0x8697c4
000000000086979c	and	w11, w11, #0x7
00000000008697a0	cmp	w24, #0x0
00000000008697a4	csel	w13, w24, wzr, gt
00000000008697a8	ldr	w14, [sp, #0x10]
00000000008697ac	cmp	w14, w11
00000000008697b0	csinc	w24, w13, wzr, eq
00000000008697b4	b	0x8697c8
00000000008697b8	mov	w11, #0x2
00000000008697bc	strb	w11, [x22]
00000000008697c0	strb	w11, [x27]
00000000008697c4	mov	w24, #0x1
00000000008697c8	add	x28, x28, #0x1
00000000008697cc	cmp	x28, x5
00000000008697d0	b.ne	0x869624
00000000008697d4	b	0x8697dc
00000000008697d8	mov	x15, x30
00000000008697dc	add	x19, x19, #0x1
00000000008697e0	cmp	x19, x17
00000000008697e4	mov	x3, x25
00000000008697e8	mov	x25, x10
00000000008697ec	mov	x30, x15
00000000008697f0	b.ne	0x8695d0
00000000008697f4	cbnz	w24, 0x8698fc
00000000008697f8	ldr	w10, [sp, #0x10]
00000000008697fc	cbz	w10, 0x8698fc
0000000000869800	cmp	w10, #0x4
0000000000869804	ldr	x10, [sp, #0x8]
0000000000869808	ldr	w0, [sp, #0x4]
000000000086980c	b.hi	0x869904
0000000000869810	mov	x14, #0x0
0000000000869814	sub	x11, x25, x14
0000000000869818	ldrh	w7, [x3, x11, lsl #1]
000000000086981c	ldrh	w11, [x2, x7, lsl #1]
0000000000869820	cmp	w17, w11
0000000000869824	b.ne	0x869904
0000000000869828	mov	x19, #0x0
000000000086982c	smaddl	x11, w7, w12, x8
0000000000869830	add	x11, x11, x19, lsl #1
0000000000869834	ldrh	w11, [x11, #0x66]
0000000000869838	cbz	x11, 0x8698ec
000000000086983c	sub	w11, w11, #0x1
0000000000869840	ldrh	w13, [x2, w11, uxtw #1]
0000000000869844	cmp	w13, w6
0000000000869848	b.ne	0x8698e0
000000000086984c	mov	x13, #0x0
0000000000869850	madd	x20, x11, x12, x30
0000000000869854	ldrh	w21, [x20, x13, lsl #1]
0000000000869858	sub	w4, w21, #0x1
000000000086985c	cmp	w21, #0x0
0000000000869860	ccmp	w4, w7, #0x4, ne
```

### `_InchiToOrigAtom`

- **符号原名**：`_InchiToOrigAtom` (302 行, 来自 `CoreChemistry`)

```asm
0000000000852750	sub	sp, sp, #0x100
0000000000852754	stp	x28, x27, [sp, #0xa0]
0000000000852758	stp	x26, x25, [sp, #0xb0]
000000000085275c	stp	x24, x23, [sp, #0xc0]
0000000000852760	stp	x22, x21, [sp, #0xd0]
0000000000852764	stp	x20, x19, [sp, #0xe0]
0000000000852768	stp	x29, x30, [sp, #0xf0]
000000000085276c	add	x29, sp, #0xf0
0000000000852770	mov	x25, x7
0000000000852774	mov	x28, x6
0000000000852778	mov	x26, x5
000000000085277c	mov	x23, x4
0000000000852780	stur	w2, [x29, #-0x74]
0000000000852784	mov	x19, x1
0000000000852788	str	x0, [sp, #0x70]
000000000085278c	ldr	x20, [x29, #0x30]
0000000000852790	ldp	x10, x8, [x29, #0x18]
0000000000852794	stp	xzr, xzr, [x29, #-0x70]
0000000000852798	str	x8, [sp, #0x68]
000000000085279c	ldrb	w8, [x8]
00000000008527a0	tst	w8, #0x10
00000000008527a4	mov	w8, #0x7ffe
00000000008527a8	mov	w9, #0x400
00000000008527ac	csel	w8, w9, w8, eq
00000000008527b0	str	w8, [sp, #0x44]
00000000008527b4	cbz	x20, 0x8527bc
00000000008527b8	strb	wzr, [x20]
00000000008527bc	ldr	x27, [x29, #0x28]
00000000008527c0	cbz	x10, 0x8527c8
00000000008527c4	str	xzr, [x10]
00000000008527c8	mov	w21, #0x0
00000000008527cc	cmp	w3, #0x0
00000000008527d0	ldr	x9, [x29, #0x10]
00000000008527d4	ccmp	x19, #0x0, #0x4, ne
00000000008527d8	sub	x8, x29, #0x70
00000000008527dc	csel	x8, x8, xzr, ne
00000000008527e0	stp	x8, x9, [sp, #0x58]
00000000008527e4	str	x10, [sp, #0x50]
00000000008527e8	str	x25, [sp, #0x38]
00000000008527ec	str	w23, [sp, #0x40]
00000000008527f0	cbz	x19, 0x852954
00000000008527f4	ldr	x24, [x19]
00000000008527f8	ldr	x8, [x19, #0x58]
00000000008527fc	str	x8, [sp, #0x48]
0000000000852800	stp	x27, x20, [sp, #0x28]
0000000000852804	ldp	x8, x0, [sp, #0x68]
0000000000852808	stp	x10, x8, [sp, #0x18]
000000000085280c	ldp	x1, x8, [sp, #0x58]
0000000000852810	stp	x25, x8, [sp, #0x8]
0000000000852814	sub	x5, x29, #0x68
0000000000852818	sub	x7, x29, #0x5c
000000000085281c	sub	x8, x29, #0x60
0000000000852820	str	x8, [sp]
0000000000852824	mov	x2, x23
0000000000852828	mov	x3, x26
000000000085282c	mov	x4, x28
0000000000852830	mov	w6, #0x7ffe
0000000000852834	bl	_InchiToInpAtom
0000000000852838	mov	x22, x0
000000000085283c	cmp	w0, #0x1
0000000000852840	b.lt	0x8529a4
0000000000852844	mov	x23, x26
0000000000852848	mov	x26, x28
000000000085284c	ldrsw	x28, [x19, #0x10]
0000000000852850	add	x8, x28, w22, sxtw
0000000000852854	mov	x21, x8
0000000000852858	ldr	w9, [sp, #0x44]
000000000085285c	cmp	w8, w9
0000000000852860	b.ge	0x8529e0
0000000000852864	cbz	x24, 0x852a20
0000000000852868	mov	x0, x21
000000000085286c	mov	w1, #0xb0
0000000000852870	bl	0x889460 ; symbol stub for: _calloc
0000000000852874	str	x0, [x19]
0000000000852878	cbz	x0, 0x852a44
000000000085287c	mov	x25, x0
0000000000852880	ldur	x8, [x29, #-0x70]
0000000000852884	cbz	x8, 0x85289c
0000000000852888	mov	x0, x21
000000000085288c	mov	w1, #0x20
0000000000852890	bl	0x889460 ; symbol stub for: _calloc
0000000000852894	str	x0, [x19, #0x58]
0000000000852898	cbz	x0, 0x852a44
000000000085289c	cbz	w28, 0x852930
00000000008528a0	mov	w8, #0xb0
00000000008528a4	smull	x2, w28, w8
00000000008528a8	mov	x0, x25
00000000008528ac	mov	x1, x24
00000000008528b0	bl	0x889688 ; symbol stub for: _memcpy
00000000008528b4	mov	x8, #0x0
00000000008528b8	ldur	x9, [x29, #-0x68]
00000000008528bc	mov	w10, w22
00000000008528c0	add	x11, x9, #0x8
00000000008528c4	cbz	x9, 0x85290c
00000000008528c8	mov	w12, #0xb0
00000000008528cc	madd	x12, x8, x12, x9
00000000008528d0	ldrsb	w12, [x12, #0x5c]
00000000008528d4	cmp	w12, #0x1
00000000008528d8	b.lt	0x8528f8
00000000008528dc	and	x12, x12, #0xff
00000000008528e0	mov	x13, x11
00000000008528e4	ldrh	w14, [x13]
00000000008528e8	add	w14, w14, w28
00000000008528ec	strh	w14, [x13], #0x2
00000000008528f0	subs	x12, x12, #0x1
00000000008528f4	b.ne	0x8528e4
00000000008528f8	mov	w12, #0xb0
00000000008528fc	madd	x12, x8, x12, x9
0000000000852900	ldrh	w13, [x12, #0x30]
0000000000852904	add	w13, w13, w28
0000000000852908	strh	w13, [x12, #0x30]
000000000085290c	add	x8, x8, #0x1
0000000000852910	add	x11, x11, #0xb0
0000000000852914	cmp	x8, x10
0000000000852918	b.ne	0x8528c4
000000000085291c	ldr	x0, [x19, #0x58]
0000000000852920	cmp	x0, #0x0
0000000000852924	ldr	x8, [sp, #0x48]
0000000000852928	ccmp	x8, #0x0, #0x4, ne
000000000085292c	b.ne	0x852a94
0000000000852930	mov	x0, x24
0000000000852934	bl	0x889574 ; symbol stub for: _free
0000000000852938	ldr	x25, [sp, #0x38]
000000000085293c	mov	x28, x26
0000000000852940	mov	x26, x23
0000000000852944	ldr	w23, [sp, #0x40]
0000000000852948	ldr	x0, [sp, #0x48]
000000000085294c	cbnz	x0, 0x852ac0
0000000000852950	b	0x852ac4
0000000000852954	stp	x27, x20, [sp, #0x28]
0000000000852958	ldp	x8, x0, [sp, #0x68]
000000000085295c	stp	x10, x8, [sp, #0x18]
0000000000852960	sub	x7, x29, #0x5c
0000000000852964	ldp	x1, x8, [sp, #0x58]
0000000000852968	stp	x25, x8, [sp, #0x8]
000000000085296c	sub	x8, x29, #0x60
0000000000852970	str	x8, [sp]
0000000000852974	mov	x2, x23
0000000000852978	mov	x3, x26
000000000085297c	mov	x4, x28
0000000000852980	mov	x5, #0x0
0000000000852984	mov	w6, #0x7ffe
0000000000852988	bl	_InchiToInpAtom
000000000085298c	mov	x22, x0
0000000000852990	mov	x8, x0
0000000000852994	cmp	w0, #0x0
0000000000852998	b.le	0x8529a4
000000000085299c	add	w21, w8, w21
00000000008529a0	b	0x852a6c
00000000008529a4	ldr	w9, [x27]
00000000008529a8	cbz	w9, 0x852a04
00000000008529ac	mov	w8, #0x0
00000000008529b0	cbz	x19, 0x85299c
00000000008529b4	cbnz	w22, 0x85299c
00000000008529b8	sub	w9, w9, #0xb
00000000008529bc	cmp	w9, #0x8
00000000008529c0	b.hi	0x85299c
00000000008529c4	mov	w8, #0x0
00000000008529c8	ldur	w9, [x29, #-0x74]
00000000008529cc	cbz	w9, 0x85299c
00000000008529d0	ldr	w9, [x19, #0x10]
00000000008529d4	cmp	w9, #0x1
00000000008529d8	b.lt	0x85299c
00000000008529dc	b	0x852b30
00000000008529e0	mov	x0, x20
00000000008529e4	adrp	x1, 261 ; 0x957000
00000000008529e8	add	x1, x1, #0x617 ; literal pool for: "Too many atoms [check  'LargeMolecules' switch]"
00000000008529ec	bl	_AddErrorMessage
00000000008529f0	mov	w8, #0x46
00000000008529f4	str	w8, [x27]
00000000008529f8	mov	w8, #-0x1
00000000008529fc	str	w8, [x19, #0x10]
0000000000852a00	b	0x852a60
0000000000852a04	mov	x0, x20
0000000000852a08	adrp	x1, 214 ; 0x928000
0000000000852a0c	add	x1, x1, #0x5e6 ; literal pool for: "Empty structure"
0000000000852a10	bl	_AddErrorMessage
0000000000852a14	mov	w8, #0x62
0000000000852a18	str	w8, [x27]
0000000000852a1c	b	0x852a6c
0000000000852a20	ldur	x8, [x29, #-0x68]
0000000000852a24	str	x8, [x19]
0000000000852a28	ldur	x8, [x29, #-0x70]
0000000000852a2c	str	x8, [x19, #0x58]
0000000000852a30	stp	xzr, xzr, [x29, #-0x70]
0000000000852a34	ldp	w8, w9, [x29, #-0x60]
0000000000852a38	stp	w8, w22, [x19, #0xc]
0000000000852a3c	str	w9, [x19, #0x8]
0000000000852a40	b	0x852a60
0000000000852a44	mov	x0, x20
0000000000852a48	adrp	x1, 257 ; 0x953000
0000000000852a4c	add	x1, x1, #0xf7 ; literal pool for: "Out of RAM"
0000000000852a50	bl	_AddErrorMessage
0000000000852a54	mov	w8, #-0x1
0000000000852a58	str	w8, [x27]
0000000000852a5c	ldr	x25, [sp, #0x38]
0000000000852a60	mov	x28, x26
0000000000852a64	mov	x26, x23
0000000000852a68	ldr	w23, [sp, #0x40]
0000000000852a6c	ldur	x0, [x29, #-0x68]
0000000000852a70	cbz	x0, 0x852a7c
0000000000852a74	bl	0x889574 ; symbol stub for: _free
0000000000852a78	stur	xzr, [x29, #-0x68]
0000000000852a7c	ldur	w8, [x29, #-0x74]
0000000000852a80	cbz	w8, 0x852b34
0000000000852a84	ldr	w8, [x27]
0000000000852a88	ldr	x10, [sp, #0x50]
0000000000852a8c	cbz	w8, 0x8527f0
0000000000852a90	b	0x852b34
0000000000852a94	lsl	x2, x28, #5
0000000000852a98	ldr	x25, [sp, #0x48]
0000000000852a9c	mov	x1, x25
0000000000852aa0	bl	0x889688 ; symbol stub for: _memcpy
0000000000852aa4	mov	x0, x24
0000000000852aa8	bl	0x889574 ; symbol stub for: _free
0000000000852aac	mov	x0, x25
0000000000852ab0	ldr	x25, [sp, #0x38]
0000000000852ab4	mov	x28, x26
0000000000852ab8	mov	x26, x23
0000000000852abc	ldr	w23, [sp, #0x40]
0000000000852ac0	bl	0x889574 ; symbol stub for: _free
0000000000852ac4	ldur	x1, [x29, #-0x68]
0000000000852ac8	cbz	x1, 0x852ae4
0000000000852acc	ldr	x8, [x19]
0000000000852ad0	ldrsw	x9, [x19, #0x10]
0000000000852ad4	mov	w10, #0xb0
0000000000852ad8	smaddl	x0, w9, w10, x8
0000000000852adc	umull	x2, w22, w10
0000000000852ae0	bl	0x889688 ; symbol stub for: _memcpy
0000000000852ae4	ldr	x8, [x19, #0x58]
0000000000852ae8	cbz	x8, 0x852b04
0000000000852aec	ldur	x1, [x29, #-0x70]
0000000000852af0	cbz	x1, 0x852b04
0000000000852af4	ldrsw	x9, [x19, #0x10]
0000000000852af8	add	x0, x8, x9, lsl #5
0000000000852afc	ubfiz	x2, x22, #5, #32
0000000000852b00	bl	0x889688 ; symbol stub for: _memcpy
0000000000852b04	ldp	w9, w8, [x19, #0xc]
0000000000852b08	add	w8, w8, w22
0000000000852b0c	str	w8, [x19, #0x10]
0000000000852b10	ldur	w8, [x29, #-0x60]
0000000000852b14	ldr	w10, [x19, #0x8]
0000000000852b18	add	w8, w9, w8
0000000000852b1c	ldur	w9, [x29, #-0x5c]
0000000000852b20	cmp	w9, w10
0000000000852b24	csel	w9, w9, w10, gt
0000000000852b28	stp	w9, w8, [x19, #0x8]
0000000000852b2c	b	0x852a6c
0000000000852b30	str	wzr, [x27]
0000000000852b34	ldur	x0, [x29, #-0x70]
```

### `_FillSingleStereoDescriptors`

- **符号原名**：`_FillSingleStereoDescriptors` (290 行, 来自 `CoreChemistry`)

```asm
0000000000868608	sub	sp, sp, #0x100
000000000086860c	stp	x28, x27, [sp, #0xa0]
0000000000868610	stp	x26, x25, [sp, #0xb0]
0000000000868614	stp	x24, x23, [sp, #0xc0]
0000000000868618	stp	x22, x21, [sp, #0xd0]
000000000086861c	stp	x20, x19, [sp, #0xe0]
0000000000868620	stp	x29, x30, [sp, #0xf0]
0000000000868624	add	x29, sp, #0xf0
0000000000868628	ldr	x25, [x29, #0x10]
000000000086862c	adrp	x8, 316 ; 0x9a4000
0000000000868630	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
0000000000868634	ldr	x8, [x8]
0000000000868638	stur	x8, [x29, #-0x60]
000000000086863c	orr	x8, x5, x25
0000000000868640	cbz	x8, 0x868a40
0000000000868644	mov	x27, x7
0000000000868648	mov	x28, x6
000000000086864c	mov	x20, x5
0000000000868650	mov	x23, x4
0000000000868654	mov	x24, x2
0000000000868658	mov	x22, x1
000000000086865c	mov	x26, x0
0000000000868660	sxtw	x21, w24
0000000000868664	mov	w8, #0x98
0000000000868668	smaddl	x13, w2, w8, x1
000000000086866c	ldrb	w8, [x13, #0x84]!
0000000000868670	cbz	w8, 0x868704
0000000000868674	ldrh	w14, [x23, x21, lsl #1]
0000000000868678	sxtb	w9, w8
000000000086867c	cmp	w9, #0x1
0000000000868680	b.lt	0x868718
0000000000868684	tbz	w3, #0x1f, 0x868718
0000000000868688	cmp	w8, #0x2
000000000086868c	b.hi	0x868718
0000000000868690	str	w14, [sp, #0x58]
0000000000868694	mov	x19, x13
0000000000868698	mov	w8, #0x98
000000000086869c	smaddl	x8, w21, w8, x22
00000000008686a0	ldrsb	w9, [x8, #0x49]
00000000008686a4	and	x8, x9, #0xff
00000000008686a8	cmp	w9, #0x1
00000000008686ac	b.lt	0x8686c8
00000000008686b0	mov	x9, #0x0
00000000008686b4	add	x10, sp, #0x68
00000000008686b8	strh	w9, [x10, x9, lsl #1]
00000000008686bc	add	x9, x9, #0x1
00000000008686c0	cmp	x8, x9
00000000008686c4	b.ne	0x8686b8
00000000008686c8	mov	w9, #0x98
00000000008686cc	smaddl	x9, w21, w9, x22
00000000008686d0	add	x9, x9, #0x6
00000000008686d4	stp	x9, x23, [x26, #0x10]
00000000008686d8	sxtb	x2, w8
00000000008686dc	adrp	x4, -182 ; 0x7b2000
00000000008686e0	add	x4, x4, #0x80
00000000008686e4	add	x1, sp, #0x68
00000000008686e8	mov	x0, x26
00000000008686ec	mov	w3, #0x2
00000000008686f0	bl	_insertions_sort
00000000008686f4	mov	x3, x0
00000000008686f8	mov	x13, x19
00000000008686fc	ldr	w14, [sp, #0x58]
0000000000868700	b	0x868718
0000000000868704	mov	w8, #0x98
0000000000868708	smaddl	x8, w21, w8, x22
000000000086870c	ldrh	w8, [x8, #0x66]
0000000000868710	cbz	w8, 0x868a40
0000000000868714	ldrh	w14, [x23, x21, lsl #1]
0000000000868718	ldr	w15, [x29, #0x24]
000000000086871c	cbz	x25, 0x8689d8
0000000000868720	mov	w8, #0x98
0000000000868724	smaddl	x8, w21, w8, x22
0000000000868728	ldrh	w8, [x8, #0x66]
000000000086872c	cbz	w8, 0x8689d8
0000000000868730	mov	x19, #0x0
0000000000868734	mov	w8, #0x0
0000000000868738	ldr	w16, [x29, #0x20]
000000000086873c	ldr	x17, [x29, #0x18]
0000000000868740	mov	w9, #0x98
0000000000868744	smaddl	x9, w21, w9, x22
0000000000868748	add	x10, sp, #0x62
000000000086874c	add	x11, sp, #0x5c
0000000000868750	add	x12, x9, x19, lsl #1
0000000000868754	ldrh	w12, [x12, #0x66]
0000000000868758	cbz	w12, 0x868784
000000000086875c	strh	w19, [x10, x19, lsl #1]
0000000000868760	sub	w12, w12, #0x1
0000000000868764	strh	w12, [x11, x19, lsl #1]
0000000000868768	add	x12, x9, x19
000000000086876c	ldrb	w12, [x12, #0x7e]
0000000000868770	ubfx	w12, w12, #3, #1
0000000000868774	add	w8, w8, w12
0000000000868778	add	x19, x19, #0x1
000000000086877c	cmp	x19, #0x3
0000000000868780	b.ne	0x868750
0000000000868784	mov	w0, #0x0
0000000000868788	cmp	w15, #0x1
000000000086878c	cset	w9, lt
0000000000868790	cmp	w8, #0x0
0000000000868794	cset	w8, ne
0000000000868798	orr	w10, w9, w8
000000000086879c	cmp	w15, #0x0
00000000008687a0	cset	w9, eq
00000000008687a4	cmp	w10, #0x1
00000000008687a8	b.ne	0x868a44
00000000008687ac	str	w27, [sp, #0x54]
00000000008687b0	and	w8, w9, w8
00000000008687b4	tbnz	w8, #0x0, 0x868a44
00000000008687b8	str	w15, [sp, #0x34]
00000000008687bc	add	x8, sp, #0x5c
00000000008687c0	stp	x8, x23, [x26, #0x10]
00000000008687c4	mov	w27, w19
00000000008687c8	adrp	x4, -182 ; 0x7b2000
00000000008687cc	add	x4, x4, #0x80
00000000008687d0	add	x1, sp, #0x62
00000000008687d4	mov	x0, x26
00000000008687d8	mov	x2, x27
00000000008687dc	stp	w16, w3, [sp, #0x4c]
00000000008687e0	mov	w3, #0x2
00000000008687e4	stp	x13, x17, [sp, #0x38]
00000000008687e8	str	w14, [sp, #0x58]
00000000008687ec	bl	_insertions_sort
00000000008687f0	add	x17, sp, #0x62
00000000008687f4	add	x15, sp, #0x5c
00000000008687f8	ldp	x13, x12, [sp, #0x38]
00000000008687fc	ldp	w11, w3, [sp, #0x4c]
0000000000868800	ldr	w14, [sp, #0x58]
0000000000868804	cbz	w19, 0x8689d0
0000000000868808	mov	x16, x27
000000000086880c	mov	x19, #0x0
0000000000868810	add	w0, w24, #0x1
0000000000868814	add	x1, x22, #0x66
0000000000868818	mov	w4, #0x98
000000000086881c	mov	w5, #0x6
0000000000868820	mov	w6, #0x4
0000000000868824	ldrh	w2, [x17, x19, lsl #1]
0000000000868828	ldrh	w26, [x15, x2, lsl #1]
000000000086882c	ldrh	w27, [x23, x26, lsl #1]
0000000000868830	cmp	w27, w14
0000000000868834	b.hs	0x868910
0000000000868838	smaddl	x8, w21, w4, x22
000000000086883c	add	x8, x8, x2
0000000000868840	ldrb	w8, [x8, #0x7e]
0000000000868844	ands	w8, w8, #0x7
0000000000868848	b.eq	0x868910
000000000086884c	cmp	w8, #0x5
0000000000868850	b.lo	0x8688ec
0000000000868854	ldrb	w8, [x13]
0000000000868858	sub	w10, w8, #0x1
000000000086885c	smaddl	x9, w26, w4, x22
0000000000868860	ldrb	w9, [x9, #0x84]
0000000000868864	cmp	w10, #0x1
0000000000868868	b.hi	0x8688c8
000000000086886c	sub	w10, w9, #0x1
0000000000868870	and	w10, w10, #0xff
0000000000868874	cmp	w10, #0x1
0000000000868878	b.hi	0x8688c8
000000000086887c	smaddl	x10, w21, w4, x22
0000000000868880	add	x7, x10, x2
0000000000868884	ldrsb	w10, [x7, #0x78]!
0000000000868888	cmp	w10, #0x0
000000000086888c	cneg	w10, w10, mi
0000000000868890	and	w10, w10, #0xff
0000000000868894	cmp	w10, #0x32
0000000000868898	b.lo	0x8688c8
000000000086889c	str	x28, [sp, #0x28]
00000000008688a0	mov	x28, #0x0
00000000008688a4	smaddl	x8, w26, w4, x1
00000000008688a8	ldrh	w9, [x8, x28, lsl #1]
00000000008688ac	cbz	w9, 0x868a84
00000000008688b0	cmp	w0, w9
00000000008688b4	b.eq	0x868920
00000000008688b8	add	x28, x28, #0x1
00000000008688bc	cmp	x28, #0x3
00000000008688c0	b.ne	0x8688a8
00000000008688c4	b	0x868a84
00000000008688c8	sxtb	w10, w9
00000000008688cc	sxtb	w8, w8
00000000008688d0	cmp	w8, w9, sxtb
00000000008688d4	csel	w8, w8, w10, gt
00000000008688d8	cbz	w8, 0x868910
00000000008688dc	and	w9, w8, #0xff
00000000008688e0	cmp	w9, #0x3
00000000008688e4	csel	w8, w6, w8, lo
00000000008688e8	and	w8, w8, #0xff
00000000008688ec	ldrsw	x9, [x12]
00000000008688f0	cmp	w9, w11
00000000008688f4	b.ge	0x868a7c
00000000008688f8	smaddl	x10, w9, w5, x25
00000000008688fc	strh	w14, [x10]
0000000000868900	strh	w27, [x10, #0x2]
0000000000868904	strb	w8, [x10, #0x4]
0000000000868908	add	w8, w9, #0x1
000000000086890c	str	w8, [x12]
0000000000868910	add	x19, x19, #0x1
0000000000868914	cmp	x19, x16
0000000000868918	b.ne	0x868824
000000000086891c	b	0x8689d0
0000000000868920	stp	x1, x7, [sp, #0x10]
0000000000868924	str	w0, [sp, #0x4]
0000000000868928	str	x16, [sp, #0x8]
000000000086892c	mov	x0, x22
0000000000868930	mov	x1, x24
0000000000868934	mov	x3, x23
0000000000868938	bl	_HalfStereoBondParity
000000000086893c	str	w0, [sp, #0x24]
0000000000868940	mov	x0, x22
0000000000868944	mov	x1, x26
0000000000868948	mov	x2, x28
000000000086894c	mov	x3, x23
0000000000868950	bl	_HalfStereoBondParity
0000000000868954	ldr	w10, [sp, #0x24]
0000000000868958	mov	x8, x0
000000000086895c	sub	w9, w10, #0x1
0000000000868960	mov	w0, #-0x753c
0000000000868964	cmp	w9, #0x1
0000000000868968	b.hi	0x868a44
000000000086896c	cmp	w8, #0x1
0000000000868970	ldr	x28, [sp, #0x28]
0000000000868974	ldp	w11, w3, [sp, #0x4c]
0000000000868978	ldr	x12, [sp, #0x40]
000000000086897c	mov	w5, #0x6
0000000000868980	mov	w6, #0x4
0000000000868984	ldr	x9, [sp, #0x18]
0000000000868988	b.lt	0x868a44
000000000086898c	cmp	w8, #0x2
0000000000868990	ldr	x13, [sp, #0x38]
0000000000868994	ldr	w14, [sp, #0x58]
0000000000868998	ldr	x1, [sp, #0x10]
000000000086899c	mov	w4, #0x98
00000000008689a0	b.gt	0x868a44
00000000008689a4	add	w8, w8, w10
00000000008689a8	ldrb	w9, [x9]
00000000008689ac	add	w8, w8, w9, lsr #7
00000000008689b0	and	w8, w8, #0x1
00000000008689b4	mov	w9, #0x2
00000000008689b8	sub	w8, w9, w8
00000000008689bc	add	x15, sp, #0x5c
00000000008689c0	ldr	x16, [sp, #0x8]
00000000008689c4	add	x17, sp, #0x62
00000000008689c8	ldr	w0, [sp, #0x4]
00000000008689cc	b	0x8688ec
00000000008689d0	ldr	w27, [sp, #0x54]
00000000008689d4	ldr	w15, [sp, #0x34]
00000000008689d8	cbz	x20, 0x868a40
00000000008689dc	cmp	w15, #0x0
00000000008689e0	b.gt	0x868a40
00000000008689e4	mov	w8, #0x98
00000000008689e8	smaddl	x8, w21, w8, x22
00000000008689ec	ldrh	w8, [x8, #0x66]
```

### `_CheckAndRefixStereobonds`

- **符号原名**：`_CheckAndRefixStereobonds` (288 行, 来自 `CoreChemistry`)

```asm
00000000007e83d8	sub	sp, sp, #0xb0
00000000007e83dc	stp	x28, x27, [sp, #0x50]
00000000007e83e0	stp	x26, x25, [sp, #0x60]
00000000007e83e4	stp	x24, x23, [sp, #0x70]
00000000007e83e8	stp	x22, x21, [sp, #0x80]
00000000007e83ec	stp	x20, x19, [sp, #0x90]
00000000007e83f0	stp	x29, x30, [sp, #0xa0]
00000000007e83f4	add	x29, sp, #0xa0
00000000007e83f8	mov	x22, x7
00000000007e83fc	mov	x20, x6
00000000007e8400	mov	x21, x5
00000000007e8404	mov	x25, x4
00000000007e8408	mov	x24, x3
00000000007e840c	mov	x26, x2
00000000007e8410	mov	x27, x1
00000000007e8414	mov	x23, x0
00000000007e8418	ldpsw	x19, x8, [x2, #0x98]
00000000007e841c	add	x8, x8, x19
00000000007e8420	mov	w9, #0xb0
00000000007e8424	mul	x2, x8, x9
00000000007e8428	mov	x0, x4
00000000007e842c	mov	x1, x3
00000000007e8430	bl	0x889688 ; symbol stub for: _memcpy
00000000007e8434	str	x25, [x26]
00000000007e8438	mov	x0, x26
00000000007e843c	mov	x1, x23
00000000007e8440	mov	x2, x21
00000000007e8444	mov	x3, x20
00000000007e8448	mov	w4, #0x1
00000000007e844c	bl	_CopyBnsToAtom
00000000007e8450	mov	w28, #0x0
00000000007e8454	str	x24, [x26]
00000000007e8458	tbnz	w0, #0x1f, 0x7e8824
00000000007e845c	cmp	w19, #0x1
00000000007e8460	b.lt	0x7e8824
00000000007e8464	mov	w26, #0x0
00000000007e8468	ldr	w28, [x29, #0x18]
00000000007e846c	ldr	x13, [x29, #0x10]
00000000007e8470	and	x24, x19, #0xffffffff
00000000007e8474	mov	x8, x25
00000000007e8478	mov	x9, x24
00000000007e847c	ldrb	w10, [x8, #0x5c]
00000000007e8480	cmp	w10, #0x3
00000000007e8484	b.ne	0x7e84e4
00000000007e8488	ldrb	w10, [x8, #0x5d]
00000000007e848c	cmp	w10, #0x4
00000000007e8490	b.ne	0x7e84e4
00000000007e8494	ldrb	w10, [x8, #0x98]
00000000007e8498	cbz	w10, 0x7e84e4
00000000007e849c	ldrb	w10, [x8, #0x99]
00000000007e84a0	cbz	w10, 0x7e84e4
00000000007e84a4	ldrb	w10, [x8, #0x9a]
00000000007e84a8	cbnz	w10, 0x7e84e4
00000000007e84ac	ldrsb	x10, [x8, #0x92]
00000000007e84b0	add	x11, x8, x10
00000000007e84b4	ldrb	w11, [x11, #0x48]
00000000007e84b8	and	w11, w11, #0xf
00000000007e84bc	cmp	w11, #0x1
00000000007e84c0	b.ne	0x7e84e4
00000000007e84c4	and	w10, w10, #0xff
00000000007e84c8	ldrb	w11, [x8, #0x93]
00000000007e84cc	add	x12, x8, w11, sxtb
00000000007e84d0	ldrb	w12, [x12, #0x48]
00000000007e84d4	and	w12, w12, #0xf
00000000007e84d8	cmp	w12, #0x1
00000000007e84dc	ccmp	w10, w11, #0x4, eq
00000000007e84e0	cinc	w26, w26, ne
00000000007e84e4	add	x8, x8, #0xb0
00000000007e84e8	subs	x9, x9, #0x1
00000000007e84ec	b.ne	0x7e847c
00000000007e84f0	cbz	w26, 0x7e87f4
00000000007e84f4	stp	x13, x27, [sp, #0x8]
00000000007e84f8	ldr	w8, [x23, #0x18]
00000000007e84fc	cmp	w8, #0x1
00000000007e8500	mov	w27, #0x0
00000000007e8504	b.lt	0x7e8524
00000000007e8508	ldr	x9, [x23, #0x58]
00000000007e850c	add	x9, x9, #0x19
00000000007e8510	ldrb	w10, [x9], #0x1c
00000000007e8514	and	w10, w10, #0x1
00000000007e8518	add	w27, w27, w10
00000000007e851c	subs	x8, x8, #0x1
00000000007e8520	b.ne	0x7e8510
00000000007e8524	add	x0, sp, #0x20
00000000007e8528	mov	w1, #-0x1
00000000007e852c	bl	_AllocEdgeList
00000000007e8530	add	x0, sp, #0x40
00000000007e8534	mov	w1, #-0x1
00000000007e8538	bl	_AllocEdgeList
00000000007e853c	add	x0, sp, #0x30
00000000007e8540	mov	w1, #-0x1
00000000007e8544	bl	_AllocEdgeList
00000000007e8548	add	x2, sp, #0x20
00000000007e854c	mov	x0, x23
00000000007e8550	mov	x1, x20
00000000007e8554	str	w28, [sp, #0x1c]
00000000007e8558	mov	x3, x28
00000000007e855c	bl	_ForbidCarbonChargeEdges
00000000007e8560	tbnz	w0, #0x1f, 0x7e87fc
00000000007e8564	add	x0, sp, #0x40
00000000007e8568	mov	x1, x27
00000000007e856c	bl	_AllocEdgeList
00000000007e8570	mov	x28, x0
00000000007e8574	cbnz	w0, 0x7e8800
00000000007e8578	add	x0, sp, #0x30
00000000007e857c	mov	x1, x26
00000000007e8580	bl	_AllocEdgeList
00000000007e8584	mov	x28, x0
00000000007e8588	cbnz	w0, 0x7e8800
00000000007e858c	str	x22, [sp]
00000000007e8590	ldr	w8, [sp, #0x34]
00000000007e8594	cmp	w8, w26
00000000007e8598	ldr	w14, [sp, #0x1c]
00000000007e859c	b.ge	0x7e86e0
00000000007e85a0	mov	w22, #0x1
00000000007e85a4	mov	w19, #0x20
00000000007e85a8	mov	w12, #0x2
00000000007e85ac	mov	w13, #0x1c
00000000007e85b0	mov	w15, #0x28
00000000007e85b4	ldrb	w9, [x25, #0x5c]
00000000007e85b8	cmp	w9, #0x3
00000000007e85bc	b.ne	0x7e86c4
00000000007e85c0	ldrb	w9, [x25, #0x5d]
00000000007e85c4	cmp	w9, #0x4
00000000007e85c8	b.ne	0x7e86c4
00000000007e85cc	ldrb	w9, [x25, #0x98]
00000000007e85d0	cbz	w9, 0x7e86c4
00000000007e85d4	ldrb	w9, [x25, #0x99]
00000000007e85d8	cbz	w9, 0x7e86c4
00000000007e85dc	ldrb	w9, [x25, #0x9a]
00000000007e85e0	cbnz	w9, 0x7e86c4
00000000007e85e4	ldrsb	x9, [x25, #0x92]
00000000007e85e8	add	x10, x25, x9
00000000007e85ec	ldrb	w10, [x10, #0x48]
00000000007e85f0	and	w10, w10, #0xf
00000000007e85f4	cmp	w10, #0x1
00000000007e85f8	b.ne	0x7e86c4
00000000007e85fc	ldrb	w10, [x25, #0x93]
00000000007e8600	add	x11, x25, w10, sxtb
00000000007e8604	ldrb	w11, [x11, #0x48]
00000000007e8608	and	w11, w11, #0xf
00000000007e860c	cmp	w11, #0x1
00000000007e8610	b.ne	0x7e86c4
00000000007e8614	cmp	w10, w9, uxtb
00000000007e8618	b.eq	0x7e86c4
00000000007e861c	sxtb	w8, w10
00000000007e8620	add	w8, w8, w9
00000000007e8624	sub	w9, w8, #0x1
00000000007e8628	cmp	w9, #0x2
00000000007e862c	b.hi	0x7e8850
00000000007e8630	ldp	x8, x11, [x23, #0x50]
00000000007e8634	ldr	x10, [x8, x19]
00000000007e8638	sub	x9, x12, w9, uxtw
00000000007e863c	ldrsw	x1, [x10, x9, lsl #2]
00000000007e8640	smaddl	x9, w1, w13, x11
00000000007e8644	ldr	w10, [x9, #0x10]!
00000000007e8648	cbz	w10, 0x7e8850
00000000007e864c	smaddl	x11, w1, w13, x11
00000000007e8650	ldrh	w12, [x11, #0x2]
00000000007e8654	ldrh	w13, [x11]
00000000007e8658	eor	w12, w13, w12
00000000007e865c	and	x12, x12, #0xffff
00000000007e8660	sub	w10, w10, #0x1
00000000007e8664	str	w10, [x9]
00000000007e8668	ldrb	w9, [x11, #0x19]
00000000007e866c	orr	w9, w9, w14
00000000007e8670	strb	w9, [x11, #0x19]
00000000007e8674	smaddl	x9, w13, w15, x8
00000000007e8678	ldr	w10, [x9, #0x8]
00000000007e867c	sub	w10, w10, #0x1
00000000007e8680	str	w10, [x9, #0x8]
00000000007e8684	smaddl	x8, w12, w15, x8
00000000007e8688	ldr	w9, [x8, #0x8]
00000000007e868c	sub	w9, w9, #0x1
00000000007e8690	str	w9, [x8, #0x8]
00000000007e8694	ldr	w8, [x23, #0x3c]
00000000007e8698	sub	w8, w8, #0x2
00000000007e869c	str	w8, [x23, #0x3c]
00000000007e86a0	add	x0, sp, #0x30
00000000007e86a4	mov	w2, #0x0
00000000007e86a8	bl	_AddToEdgeList
00000000007e86ac	cbnz	w0, 0x7e87fc
00000000007e86b0	ldr	w8, [sp, #0x34]
00000000007e86b4	ldr	w14, [sp, #0x1c]
00000000007e86b8	mov	w12, #0x2
00000000007e86bc	mov	w13, #0x1c
00000000007e86c0	mov	w15, #0x28
00000000007e86c4	cmp	x22, x24
00000000007e86c8	b.hs	0x7e86e0
00000000007e86cc	add	x22, x22, #0x1
00000000007e86d0	add	x19, x19, #0x28
00000000007e86d4	add	x25, x25, #0xb0
00000000007e86d8	cmp	w8, w26
00000000007e86dc	b.lt	0x7e85b4
00000000007e86e0	ldr	w10, [x23, #0x18]
00000000007e86e4	ldr	w8, [sp, #0x44]
00000000007e86e8	cmp	w10, #0x1
00000000007e86ec	ccmp	w8, w27, #0x0, ge
00000000007e86f0	ldr	x19, [sp]
00000000007e86f4	b.ge	0x7e8744
00000000007e86f8	mov	x9, #0x0
00000000007e86fc	ldr	x12, [x23, #0x58]
00000000007e8700	ldr	x11, [sp, #0x48]
00000000007e8704	add	x12, x12, #0x19
00000000007e8708	ldrb	w13, [x12]
00000000007e870c	tbz	w13, #0x0, 0x7e872c
00000000007e8710	and	w10, w13, #0xfe
00000000007e8714	strb	w10, [x12]
00000000007e8718	add	w10, w8, #0x1
00000000007e871c	str	w10, [sp, #0x44]
00000000007e8720	str	w9, [x11, w8, sxtw #2]
00000000007e8724	ldr	w10, [x23, #0x18]
00000000007e8728	ldr	w8, [sp, #0x44]
00000000007e872c	add	x9, x9, #0x1
00000000007e8730	cmp	x9, w10, sxtw
00000000007e8734	b.ge	0x7e8744
00000000007e8738	add	x12, x12, #0x1c
00000000007e873c	cmp	w8, w27
00000000007e8740	b.lt	0x7e8708
00000000007e8744	mov	x0, x23
00000000007e8748	ldr	x22, [sp, #0x10]
00000000007e874c	mov	x1, x22
00000000007e8750	mov	x2, x21
00000000007e8754	mov	x3, x20
00000000007e8758	bl	_RunBnsRestoreOnce
00000000007e875c	ldr	w8, [x19]
00000000007e8760	add	w8, w8, #0x1
00000000007e8764	str	w8, [x19]
00000000007e8768	tbnz	w0, #0x1f, 0x7e8848
00000000007e876c	mov	x28, x0
00000000007e8770	cbz	w0, 0x7e8784
00000000007e8774	ldr	x9, [sp, #0x8]
00000000007e8778	ldr	w8, [x9]
00000000007e877c	add	w8, w8, w28
00000000007e8780	str	w8, [x9]
00000000007e8784	add	x1, sp, #0x30
00000000007e8788	mov	x0, x23
00000000007e878c	ldr	w24, [sp, #0x1c]
00000000007e8790	mov	x2, x24
00000000007e8794	bl	_RemoveForbiddenEdgeMask
00000000007e8798	add	x1, sp, #0x20
00000000007e879c	mov	x0, x23
00000000007e87a0	mov	x2, x24
00000000007e87a4	bl	_RemoveForbiddenEdgeMask
00000000007e87a8	add	x1, sp, #0x40
00000000007e87ac	mov	x0, x23
00000000007e87b0	mov	w2, #0x1
00000000007e87b4	bl	_SetForbiddenEdgeMask
00000000007e87b8	mov	x0, x23
00000000007e87bc	mov	x1, x22
```

### `_HardAddAcidicProtons`

- **符号原名**：`_HardAddAcidicProtons` (269 行, 来自 `CoreChemistry`)

```asm
000000000085b6b0	sub	sp, sp, #0xa0
000000000085b6b4	stp	x28, x27, [sp, #0x40]
000000000085b6b8	stp	x26, x25, [sp, #0x50]
000000000085b6bc	stp	x24, x23, [sp, #0x60]
000000000085b6c0	stp	x22, x21, [sp, #0x70]
000000000085b6c4	stp	x20, x19, [sp, #0x80]
000000000085b6c8	stp	x29, x30, [sp, #0x90]
000000000085b6cc	add	x29, sp, #0x90
000000000085b6d0	str	x7, [sp, #0x28]
000000000085b6d4	mov	x21, x6
000000000085b6d8	str	x5, [sp, #0x8]
000000000085b6dc	mov	x20, x3
000000000085b6e0	mov	x22, x2
000000000085b6e4	mov	x27, x1
000000000085b6e8	str	x0, [sp, #0x38]
000000000085b6ec	ldr	x8, [x3, #0x20]
000000000085b6f0	ldp	w8, w9, [x8, #0x7c]
000000000085b6f4	add	w10, w8, w9
000000000085b6f8	cmp	w10, #0x0
000000000085b6fc	cinc	w10, w10, lt
000000000085b700	stp	w10, w4, [sp, #0x18]
000000000085b704	sub	w8, w9, w8
000000000085b708	cmp	w8, #0x0
000000000085b70c	cinc	w8, w8, lt
000000000085b710	str	w8, [sp, #0x14]
000000000085b714	mov	w19, #0x110
000000000085b718	strh	w19, [x6, #0x10c]
000000000085b71c	mov	w23, #0x200
000000000085b720	movk	w23, #0x4, lsl #16
000000000085b724	str	w23, [x6, #0x108]
000000000085b728	mov	x0, x1
000000000085b72c	mov	x1, x2
000000000085b730	mov	x2, x6
000000000085b734	mov	w3, #0x40
000000000085b738	mov	w4, #0x1f
000000000085b73c	mov	w5, #0x1
000000000085b740	bl	_CreateCGroupInBnStruct
000000000085b744	mov	x25, x0
000000000085b748	mov	x0, x27
000000000085b74c	mov	x1, x22
000000000085b750	mov	x2, x21
000000000085b754	mov	w3, #0x11
000000000085b758	mov	w4, #0xa000
000000000085b75c	mov	w5, #-0x1
000000000085b760	bl	_CreateCGroupInBnStruct
000000000085b764	mov	x26, x0
000000000085b768	mov	w24, #0x5fdf
000000000085b76c	movk	w24, #0xff, lsl #16
000000000085b770	mov	x0, x27
000000000085b774	mov	x1, x22
000000000085b778	mov	x2, x21
000000000085b77c	mov	w3, #0x25f
000000000085b780	mov	w4, #0x5fdf
000000000085b784	movk	w4, #0xff, lsl #16
000000000085b788	mov	w5, #-0x1
000000000085b78c	bl	_CreateCGroupInBnStruct
000000000085b790	mov	x28, x0
000000000085b794	strh	w19, [x21, #0x10c]
000000000085b798	str	w23, [x21, #0x108]
000000000085b79c	mov	w8, #0xa000
000000000085b7a0	orr	w4, w24, w8
000000000085b7a4	mov	x0, x27
000000000085b7a8	mov	x1, x22
000000000085b7ac	mov	x2, x21
000000000085b7b0	mov	w3, #0x25f
000000000085b7b4	bl	_CreateTGroupInBnStruct
000000000085b7b8	mov	x10, x28
000000000085b7bc	mov	x2, x0
000000000085b7c0	mov	w9, #0x0
000000000085b7c4	mov	w19, #0x0
000000000085b7c8	cmp	w28, w22
000000000085b7cc	b.lt	0x85b8a0
000000000085b7d0	cmp	w26, w22
000000000085b7d4	mov	x28, x25
000000000085b7d8	b.lt	0x85b9b0
000000000085b7dc	str	w2, [sp, #0x4]
000000000085b7e0	stp	w28, w26, [sp, #0x20]
000000000085b7e4	str	x27, [sp, #0x30]
000000000085b7e8	mov	w26, #0x0
000000000085b7ec	mov	w19, #0x0
000000000085b7f0	ldr	w8, [sp, #0x1c]
000000000085b7f4	cmp	w8, #0x1
000000000085b7f8	csinc	w9, w8, wzr, gt
000000000085b7fc	ldr	x8, [x20, #0x20]
000000000085b800	ldr	w27, [x8, #0x80]
000000000085b804	mov	w23, #0x270f
000000000085b808	mov	x28, x9
000000000085b80c	mov	w8, #0x9
000000000085b810	str	w8, [sp]
000000000085b814	ldp	x4, x0, [sp, #0x30]
000000000085b818	mov	x1, x21
000000000085b81c	ldr	x2, [sp, #0x28]
000000000085b820	mov	x3, x20
000000000085b824	mov	x5, x22
000000000085b828	mov	x25, x10
000000000085b82c	mov	x6, x10
000000000085b830	ldr	w7, [sp, #0x24]
000000000085b834	bl	_bExistsAltPath
000000000085b838	mov	x24, x0
000000000085b83c	add	w8, w0, w23
000000000085b840	cmp	w8, #0x14
000000000085b844	b.lo	0x85bac0
000000000085b848	tbz	w24, #0x0, 0x85b8a8
000000000085b84c	add	w26, w26, #0x1
000000000085b850	ldr	x8, [x20, #0x20]
000000000085b854	ldr	w8, [x8, #0x80]
000000000085b858	add	w9, w8, #0x1
000000000085b85c	sub	w10, w27, w8
000000000085b860	add	w11, w10, #0x1
000000000085b864	add	w12, w10, #0x2
000000000085b868	cmp	w11, #0x0
000000000085b86c	csinc	w10, w12, w10, lt
000000000085b870	add	w10, w19, w10, asr #1
000000000085b874	cmp	w27, w9
000000000085b878	csel	w19, w19, w10, le
000000000085b87c	mov	x27, x8
000000000085b880	mov	x9, x28
000000000085b884	cmp	w28, w26
000000000085b888	mov	x10, x25
000000000085b88c	b.ne	0x85b808
000000000085b890	ldp	x28, x27, [sp, #0x28]
000000000085b894	ldr	w26, [sp, #0x24]
000000000085b898	ldr	x0, [sp, #0x38]
000000000085b89c	b	0x85b8c0
000000000085b8a0	mov	x28, x25
000000000085b8a4	b	0x85b9b0
000000000085b8a8	cbz	w26, 0x85b988
000000000085b8ac	mov	x9, x26
000000000085b8b0	ldp	x28, x27, [sp, #0x28]
000000000085b8b4	ldr	w26, [sp, #0x24]
000000000085b8b8	ldr	x0, [sp, #0x38]
000000000085b8bc	mov	x10, x25
000000000085b8c0	ldr	w8, [sp, #0x20]
000000000085b8c4	cmp	w8, w22
000000000085b8c8	b.lt	0x85b980
000000000085b8cc	ldr	x8, [x20, #0x20]
000000000085b8d0	ldp	w8, w23, [x8, #0x7c]
000000000085b8d4	cmp	w8, #0x0
000000000085b8d8	cneg	w8, w8, mi
000000000085b8dc	cmp	w23, w8
000000000085b8e0	b.le	0x85b980
000000000085b8e4	str	w9, [sp, #0x28]
000000000085b8e8	mov	w8, #0x9
000000000085b8ec	str	w8, [sp]
000000000085b8f0	mov	x1, x21
000000000085b8f4	mov	x2, x28
000000000085b8f8	mov	x3, x20
000000000085b8fc	mov	x4, x27
000000000085b900	mov	x5, x22
000000000085b904	mov	x6, x10
000000000085b908	ldr	w7, [sp, #0x20]
000000000085b90c	bl	_bExistsAltPath
000000000085b910	mov	x24, x0
000000000085b914	mov	w26, #0x270f
000000000085b918	add	w8, w0, w26
000000000085b91c	cmp	w8, #0x14
000000000085b920	b.lo	0x85bac0
000000000085b924	tbz	w24, #0x0, 0x85b998
000000000085b928	ldr	x8, [x20, #0x20]
000000000085b92c	ldr	w27, [x8, #0x80]
000000000085b930	sub	w8, w23, w27
000000000085b934	cmp	w8, #0x0
000000000085b938	cinc	w8, w8, lt
000000000085b93c	add	w8, w19, w8, asr #1
000000000085b940	cmp	w23, w27
000000000085b944	csel	w19, w19, w8, le
000000000085b948	mov	w8, #0x9
000000000085b94c	str	w8, [sp]
000000000085b950	ldp	x4, x0, [sp, #0x30]
000000000085b954	mov	x1, x21
000000000085b958	mov	x2, x28
000000000085b95c	mov	x3, x20
000000000085b960	mov	x5, x22
000000000085b964	mov	x6, x25
000000000085b968	ldr	w7, [sp, #0x20]
000000000085b96c	bl	_bExistsAltPath
000000000085b970	mov	x24, x0
000000000085b974	add	w8, w0, w26
000000000085b978	mov	x23, x27
000000000085b97c	b	0x85b91c
000000000085b980	ldr	w28, [sp, #0x20]
000000000085b984	b	0x85b9ac
000000000085b988	mov	w9, #0x0
000000000085b98c	ldr	x27, [sp, #0x30]
000000000085b990	ldr	w28, [sp, #0x20]
000000000085b994	b	0x85b9a4
000000000085b998	ldr	x27, [sp, #0x30]
000000000085b99c	ldr	w28, [sp, #0x20]
000000000085b9a0	ldr	w9, [sp, #0x28]
000000000085b9a4	ldr	w26, [sp, #0x24]
000000000085b9a8	mov	x10, x25
000000000085b9ac	ldr	w2, [sp, #0x4]
000000000085b9b0	mov	x23, x9
000000000085b9b4	cmp	w2, w22
000000000085b9b8	b.ge	0x85b9c4
000000000085b9bc	mov	w24, #0x0
000000000085b9c0	b	0x85b9e0
000000000085b9c4	mov	x0, x27
000000000085b9c8	mov	x1, x22
000000000085b9cc	mov	x3, x21
000000000085b9d0	mov	x24, x10
000000000085b9d4	bl	_RemoveLastGroupFromBnStruct
000000000085b9d8	mov	x10, x24
000000000085b9dc	mov	x24, x0
000000000085b9e0	cmp	w10, w22
000000000085b9e4	b.lt	0x85ba08
000000000085b9e8	mov	x0, x27
000000000085b9ec	mov	x1, x22
000000000085b9f0	mov	x2, x10
000000000085b9f4	mov	x3, x21
000000000085b9f8	bl	_RemoveLastGroupFromBnStruct
000000000085b9fc	cmp	w0, #0x0
000000000085ba00	ccmp	w24, #0x0, #0x0, ne
000000000085ba04	csel	w24, w0, w24, eq
000000000085ba08	cmp	w26, w22
000000000085ba0c	b.lt	0x85ba30
000000000085ba10	mov	x0, x27
000000000085ba14	mov	x1, x22
000000000085ba18	mov	x2, x26
000000000085ba1c	mov	x3, x21
000000000085ba20	bl	_RemoveLastGroupFromBnStruct
000000000085ba24	cmp	w0, #0x0
000000000085ba28	ccmp	w24, #0x0, #0x0, ne
000000000085ba2c	csel	w24, w0, w24, eq
000000000085ba30	cmp	w28, w22
000000000085ba34	b.lt	0x85ba58
000000000085ba38	mov	x0, x27
000000000085ba3c	mov	x1, x22
000000000085ba40	mov	x2, x28
000000000085ba44	mov	x3, x21
000000000085ba48	bl	_RemoveLastGroupFromBnStruct
000000000085ba4c	cmp	w0, #0x0
000000000085ba50	ccmp	w24, #0x0, #0x0, ne
000000000085ba54	csel	w24, w0, w24, eq
000000000085ba58	strh	wzr, [x21, #0x10c]
000000000085ba5c	str	wzr, [x21, #0x108]
000000000085ba60	cbnz	w24, 0x85bac0
000000000085ba64	ldp	w9, w8, [sp, #0x14]
000000000085ba68	neg	w8, w8, asr #1
000000000085ba6c	asr	w9, w9, #1
000000000085ba70	ldr	x10, [x20, #0x20]
000000000085ba74	ldp	w10, w11, [x10, #0x7c]
000000000085ba78	add	w12, w10, w11
000000000085ba7c	cmp	w12, #0x0
000000000085ba80	cinc	w12, w12, lt
000000000085ba84	sub	w10, w11, w10
000000000085ba88	cmp	w10, #0x0
000000000085ba8c	cinc	w10, w10, lt
000000000085ba90	asr	w10, w10, #1
000000000085ba94	sub	w10, w10, w12, asr #1
```

### `_HardRemoveAcidicProtons`

- **符号原名**：`_HardRemoveAcidicProtons` (262 行, 来自 `CoreChemistry`)

```asm
000000000085a9f0	sub	sp, sp, #0xb0
000000000085a9f4	stp	x28, x27, [sp, #0x50]
000000000085a9f8	stp	x26, x25, [sp, #0x60]
000000000085a9fc	stp	x24, x23, [sp, #0x70]
000000000085aa00	stp	x22, x21, [sp, #0x80]
000000000085aa04	stp	x20, x19, [sp, #0x90]
000000000085aa08	stp	x29, x30, [sp, #0xa0]
000000000085aa0c	add	x29, sp, #0xa0
000000000085aa10	str	x7, [sp, #0x30]
000000000085aa14	mov	x21, x6
000000000085aa18	str	x5, [sp, #0x10]
000000000085aa1c	mov	x24, x4
000000000085aa20	mov	x22, x2
000000000085aa24	mov	x28, x1
000000000085aa28	stp	x0, x3, [sp, #0x40]
000000000085aa2c	ldr	x8, [x3, #0x20]
000000000085aa30	ldp	w8, w9, [x8, #0x7c]
000000000085aa34	add	w10, w8, w9
000000000085aa38	cmp	w10, #0x0
000000000085aa3c	cinc	w25, w10, lt
000000000085aa40	sub	w8, w9, w8
000000000085aa44	cmp	w8, #0x0
000000000085aa48	cinc	w8, w8, lt
000000000085aa4c	str	w8, [sp, #0x1c]
000000000085aa50	mov	w19, #0x110
000000000085aa54	strh	w19, [x6, #0x10c]
000000000085aa58	mov	w23, #0x200
000000000085aa5c	movk	w23, #0x4, lsl #16
000000000085aa60	str	w23, [x6, #0x108]
000000000085aa64	mov	x0, x1
000000000085aa68	mov	x1, x2
000000000085aa6c	mov	x2, x6
000000000085aa70	mov	w3, #0x40
000000000085aa74	mov	w4, #0x1f
000000000085aa78	mov	w5, #0x1
000000000085aa7c	bl	_CreateCGroupInBnStruct
000000000085aa80	mov	x26, x0
000000000085aa84	mov	w8, #0xa000
000000000085aa88	mov	w9, #0x5fdf
000000000085aa8c	movk	w9, #0xff, lsl #16
000000000085aa90	orr	w4, w9, w8
000000000085aa94	mov	x0, x28
000000000085aa98	mov	x1, x22
000000000085aa9c	mov	x2, x21
000000000085aaa0	mov	w3, #0x25f
000000000085aaa4	mov	w5, #-0x1
000000000085aaa8	bl	_CreateCGroupInBnStruct
000000000085aaac	mov	x27, x0
000000000085aab0	strh	w19, [x21, #0x10c]
000000000085aab4	str	w23, [x21, #0x108]
000000000085aab8	mov	x0, x28
000000000085aabc	mov	x1, x22
000000000085aac0	mov	x2, x21
000000000085aac4	mov	w3, #0x25f
000000000085aac8	mov	w4, #0x5fdf
000000000085aacc	movk	w4, #0xff, lsl #16
000000000085aad0	bl	_CreateTGroupInBnStruct
000000000085aad4	mov	x19, x0
000000000085aad8	mov	x0, x28
000000000085aadc	mov	x1, x22
000000000085aae0	mov	x2, x21
000000000085aae4	mov	w3, #0x11
000000000085aae8	mov	w4, #0xa000
000000000085aaec	bl	_CreateTGroupInBnStruct
000000000085aaf0	mov	x7, x0
000000000085aaf4	mov	w9, #0x0
000000000085aaf8	cmp	w19, w22
000000000085aafc	str	w25, [sp, #0x20]
000000000085ab00	mov	x25, x9
000000000085ab04	b.lt	0x85acd4
000000000085ab08	cmp	w7, w22
000000000085ab0c	b.lt	0x85acd4
000000000085ab10	stp	w27, w19, [sp, #0x28]
000000000085ab14	str	w26, [sp, #0x24]
000000000085ab18	str	x28, [sp, #0x38]
000000000085ab1c	mov	w26, #0x0
000000000085ab20	mov	w25, #0x0
000000000085ab24	cmp	w24, #0x1
000000000085ab28	csinc	w9, w24, wzr, gt
000000000085ab2c	ldr	x3, [sp, #0x48]
000000000085ab30	ldr	x8, [x3, #0x20]
000000000085ab34	ldr	w28, [x8, #0x80]
000000000085ab38	mov	w27, #0x9
000000000085ab3c	mov	w23, #0x270f
000000000085ab40	mov	x19, x9
000000000085ab44	str	w27, [sp]
000000000085ab48	ldp	x4, x0, [sp, #0x38]
000000000085ab4c	mov	x1, x21
000000000085ab50	ldr	x2, [sp, #0x30]
000000000085ab54	mov	x5, x22
000000000085ab58	ldr	w6, [sp, #0x2c]
000000000085ab5c	mov	x20, x7
000000000085ab60	bl	_bExistsAltPath
000000000085ab64	mov	x24, x0
000000000085ab68	add	w8, w0, w23
000000000085ab6c	cmp	w8, #0x14
000000000085ab70	b.lo	0x85ade4
000000000085ab74	tbz	w24, #0x0, 0x85abcc
000000000085ab78	add	w26, w26, #0x1
000000000085ab7c	ldr	x3, [sp, #0x48]
000000000085ab80	ldr	x8, [x3, #0x20]
000000000085ab84	ldr	w8, [x8, #0x80]
000000000085ab88	add	w9, w8, #0x1
000000000085ab8c	sub	w10, w28, w8
000000000085ab90	add	w11, w10, #0x1
000000000085ab94	add	w12, w10, #0x2
000000000085ab98	cmp	w11, #0x0
000000000085ab9c	csinc	w10, w12, w10, lt
000000000085aba0	add	w10, w25, w10, asr #1
000000000085aba4	cmp	w28, w9
000000000085aba8	csel	w25, w25, w10, le
000000000085abac	mov	x28, x8
000000000085abb0	mov	x9, x19
000000000085abb4	cmp	w19, w26
000000000085abb8	mov	x7, x20
000000000085abbc	b.ne	0x85ab40
000000000085abc0	ldp	x19, x28, [sp, #0x30]
000000000085abc4	ldp	w26, w27, [sp, #0x24]
000000000085abc8	b	0x85abe8
000000000085abcc	ldr	w27, [sp, #0x28]
000000000085abd0	cbz	w26, 0x85acb0
000000000085abd4	mov	x9, x26
000000000085abd8	ldp	x19, x28, [sp, #0x30]
000000000085abdc	ldr	w26, [sp, #0x24]
000000000085abe0	mov	x7, x20
000000000085abe4	ldr	x3, [sp, #0x48]
000000000085abe8	cmp	w27, w22
000000000085abec	b.lt	0x85aca8
000000000085abf0	cmp	w26, w22
000000000085abf4	ldr	x0, [sp, #0x40]
000000000085abf8	b.lt	0x85aca8
000000000085abfc	ldr	x8, [x3, #0x20]
000000000085ac00	ldp	w8, w27, [x8, #0x7c]
000000000085ac04	cmp	w8, #0x0
000000000085ac08	cneg	w8, w8, mi
000000000085ac0c	cmp	w27, w8
000000000085ac10	b.le	0x85aca4
000000000085ac14	str	w9, [sp, #0x30]
000000000085ac18	mov	x7, x26
000000000085ac1c	mov	w26, #0x9
000000000085ac20	str	w26, [sp]
000000000085ac24	mov	x1, x21
000000000085ac28	mov	x2, x19
000000000085ac2c	mov	x4, x28
000000000085ac30	mov	x5, x22
000000000085ac34	ldr	w6, [sp, #0x28]
000000000085ac38	bl	_bExistsAltPath
000000000085ac3c	mov	x24, x0
000000000085ac40	mov	w23, #0x270f
000000000085ac44	add	w8, w0, w23
000000000085ac48	cmp	w8, #0x14
000000000085ac4c	b.lo	0x85ade4
000000000085ac50	tbz	w24, #0x0, 0x85acc0
000000000085ac54	ldp	x0, x3, [sp, #0x40]
000000000085ac58	ldr	x8, [x3, #0x20]
000000000085ac5c	ldr	w28, [x8, #0x80]
000000000085ac60	sub	w8, w27, w28
000000000085ac64	cmp	w8, #0x0
000000000085ac68	cinc	w8, w8, lt
000000000085ac6c	add	w8, w25, w8, asr #1
000000000085ac70	cmp	w27, w28
000000000085ac74	csel	w25, w25, w8, le
000000000085ac78	str	w26, [sp]
000000000085ac7c	mov	x1, x21
000000000085ac80	mov	x2, x19
000000000085ac84	ldr	x4, [sp, #0x38]
000000000085ac88	mov	x5, x22
000000000085ac8c	ldp	w7, w6, [sp, #0x24]
000000000085ac90	bl	_bExistsAltPath
000000000085ac94	mov	x24, x0
000000000085ac98	add	w8, w0, w23
000000000085ac9c	mov	x27, x28
000000000085aca0	b	0x85ac48
000000000085aca4	ldr	w27, [sp, #0x28]
000000000085aca8	ldr	w19, [sp, #0x2c]
000000000085acac	b	0x85acd4
000000000085acb0	mov	w9, #0x0
000000000085acb4	ldr	x28, [sp, #0x38]
000000000085acb8	ldr	w26, [sp, #0x24]
000000000085acbc	b	0x85accc
000000000085acc0	ldr	x28, [sp, #0x38]
000000000085acc4	ldp	w26, w27, [sp, #0x24]
000000000085acc8	ldr	w9, [sp, #0x30]
000000000085accc	ldr	w19, [sp, #0x2c]
000000000085acd0	mov	x7, x20
000000000085acd4	mov	x23, x9
000000000085acd8	cmp	w7, w22
000000000085acdc	b.ge	0x85ace8
000000000085ace0	mov	w24, #0x0
000000000085ace4	b	0x85ad00
000000000085ace8	mov	x0, x28
000000000085acec	mov	x1, x22
000000000085acf0	mov	x2, x7
000000000085acf4	mov	x3, x21
000000000085acf8	bl	_RemoveLastGroupFromBnStruct
000000000085acfc	mov	x24, x0
000000000085ad00	cmp	w19, w22
000000000085ad04	b.lt	0x85ad28
000000000085ad08	mov	x0, x28
000000000085ad0c	mov	x1, x22
000000000085ad10	mov	x2, x19
000000000085ad14	mov	x3, x21
000000000085ad18	bl	_RemoveLastGroupFromBnStruct
000000000085ad1c	cmp	w0, #0x0
000000000085ad20	ccmp	w24, #0x0, #0x0, ne
000000000085ad24	csel	w24, w0, w24, eq
000000000085ad28	cmp	w27, w22
000000000085ad2c	b.lt	0x85ad50
000000000085ad30	mov	x0, x28
000000000085ad34	mov	x1, x22
000000000085ad38	mov	x2, x27
000000000085ad3c	mov	x3, x21
000000000085ad40	bl	_RemoveLastGroupFromBnStruct
000000000085ad44	cmp	w0, #0x0
000000000085ad48	ccmp	w24, #0x0, #0x0, ne
000000000085ad4c	csel	w24, w0, w24, eq
000000000085ad50	cmp	w26, w22
000000000085ad54	b.lt	0x85ad78
000000000085ad58	mov	x0, x28
000000000085ad5c	mov	x1, x22
000000000085ad60	mov	x2, x26
000000000085ad64	mov	x3, x21
000000000085ad68	bl	_RemoveLastGroupFromBnStruct
000000000085ad6c	cmp	w0, #0x0
000000000085ad70	ccmp	w24, #0x0, #0x0, ne
000000000085ad74	csel	w24, w0, w24, eq
000000000085ad78	strh	wzr, [x21, #0x10c]
000000000085ad7c	str	wzr, [x21, #0x108]
000000000085ad80	cbnz	w24, 0x85ade4
000000000085ad84	ldp	w9, w8, [sp, #0x1c]
000000000085ad88	neg	w8, w8, asr #1
000000000085ad8c	asr	w9, w9, #1
000000000085ad90	ldr	x10, [sp, #0x48]
000000000085ad94	ldr	x10, [x10, #0x20]
000000000085ad98	ldp	w10, w11, [x10, #0x7c]
000000000085ad9c	add	w12, w10, w11
000000000085ada0	cmp	w12, #0x0
000000000085ada4	cinc	w12, w12, lt
000000000085ada8	sub	w10, w11, w10
000000000085adac	cmp	w10, #0x0
000000000085adb0	cinc	w10, w10, lt
000000000085adb4	asr	w10, w10, #1
000000000085adb8	sub	w10, w10, w12, asr #1
000000000085adbc	add	w8, w9, w8
000000000085adc0	cmp	w10, w8
000000000085adc4	b.ne	0x85ade0
000000000085adc8	ldr	x9, [sp, #0x10]
000000000085adcc	cbz	x9, 0x85add8
000000000085add0	lsl	w8, w25, #1
000000000085add4	str	w8, [x9]
```

### `_bCanInpAtomBeAStereoCenter`

- **符号原名**：`_bCanInpAtomBeAStereoCenter` (254 行, 来自 `CoreChemistry`)

```asm
00000000007bbe38	sub	sp, sp, #0xf0
00000000007bbe3c	stp	x28, x27, [sp, #0x90]
00000000007bbe40	stp	x26, x25, [sp, #0xa0]
00000000007bbe44	stp	x24, x23, [sp, #0xb0]
00000000007bbe48	stp	x22, x21, [sp, #0xc0]
00000000007bbe4c	stp	x20, x19, [sp, #0xd0]
00000000007bbe50	stp	x29, x30, [sp, #0xe0]
00000000007bbe54	add	x29, sp, #0xe0
00000000007bbe58	str	w3, [sp, #0x24]
00000000007bbe5c	str	w2, [sp, #0x5c]
00000000007bbe60	mov	x22, x0
00000000007bbe64	mov	x28, #0x0
00000000007bbe68	sxtw	x8, w1
00000000007bbe6c	stp	x8, x1, [sp, #0x28]
00000000007bbe70	mov	w8, #0xb0
00000000007bbe74	mov	w21, #0xb0
00000000007bbe78	smaddl	x23, w1, w8, x0
00000000007bbe7c	add	x9, x23, #0x63
00000000007bbe80	add	x8, x23, #0x64
00000000007bbe84	stp	x8, x9, [x29, #-0x68]
00000000007bbe88	add	x8, x23, #0x5c
00000000007bbe8c	stur	x8, [x29, #-0x58]
00000000007bbe90	add	x8, x23, #0x5e
00000000007bbe94	str	x8, [sp, #0x70]
00000000007bbe98	add	x8, x23, #0x5d
00000000007bbe9c	str	x8, [sp, #0x60]
00000000007bbea0	add	x8, x23, #0x6c
00000000007bbea4	str	x8, [sp, #0x48]
00000000007bbea8	add	x9, x23, #0xa
00000000007bbeac	add	x8, x23, #0x8
00000000007bbeb0	str	x8, [sp, #0x8]
00000000007bbeb4	add	x8, x23, #0x48
00000000007bbeb8	stp	x8, x9, [sp, #0x10]
00000000007bbebc	add	x8, x28, x28, lsl #1
00000000007bbec0	adrp	x9, 434 ; 0x96d000
00000000007bbec4	add	x9, x9, #0xb22
00000000007bbec8	add	x1, x9, x8
00000000007bbecc	mov	x0, x23
00000000007bbed0	bl	0x889b5c ; symbol stub for: _strcmp
00000000007bbed4	cbnz	w0, 0x7bbf78
00000000007bbed8	ldur	x8, [x29, #-0x60]
00000000007bbedc	ldrb	w8, [x8]
00000000007bbee0	adrp	x9, 434 ; 0x96d000
00000000007bbee4	add	x9, x9, #0xb61
00000000007bbee8	ldrb	w9, [x9, x28]
00000000007bbeec	cmp	w8, w9
00000000007bbef0	b.ne	0x7bbf78
00000000007bbef4	ldur	x8, [x29, #-0x68]
00000000007bbef8	ldrb	w8, [x8]
00000000007bbefc	cmp	w8, #0x1
00000000007bbf00	b.hi	0x7bbf78
00000000007bbf04	ldur	x8, [x29, #-0x58]
00000000007bbf08	ldrsb	w9, [x8]
00000000007bbf0c	ldr	x8, [sp, #0x70]
00000000007bbf10	ldrsb	w8, [x8]
00000000007bbf14	adrp	x10, 434 ; 0x96d000
00000000007bbf18	add	x10, x10, #0xb76
00000000007bbf1c	ldrsb	w10, [x10, x28]
00000000007bbf20	add	w9, w8, w9
00000000007bbf24	stp	w9, w10, [sp, #0x68]
00000000007bbf28	cmp	w9, w10
00000000007bbf2c	b.ne	0x7bbf78
00000000007bbf30	ldr	x9, [sp, #0x60]
00000000007bbf34	ldrsb	w9, [x9]
00000000007bbf38	adrp	x10, 434 ; 0x96d000
00000000007bbf3c	add	x10, x10, #0xb8b
00000000007bbf40	ldrsb	w10, [x10, x28]
00000000007bbf44	add	w8, w9, w8
00000000007bbf48	stp	w8, w10, [sp, #0x38]
00000000007bbf4c	cmp	w8, w10
00000000007bbf50	b.ne	0x7bbf78
00000000007bbf54	cmp	x28, #0x10
00000000007bbf58	b.ne	0x7bbf6c
00000000007bbf5c	mov	x0, x22
00000000007bbf60	ldr	x1, [sp, #0x30]
00000000007bbf64	bl	_is_atom_in_3memb_ring
00000000007bbf68	cbz	w0, 0x7bbf78
00000000007bbf6c	ldr	x8, [sp, #0x48]
00000000007bbf70	ldrh	w8, [x8]
00000000007bbf74	cbz	w8, 0x7bbf88
00000000007bbf78	add	x28, x28, #0x1
00000000007bbf7c	cmp	x28, #0x15
00000000007bbf80	b.ne	0x7bbebc
00000000007bbf84	b	0x7bc1e4
00000000007bbf88	adrp	x8, 434 ; 0x96d000
00000000007bbf8c	add	x8, x8, #0xba0
00000000007bbf90	ldrb	w9, [x8, x28]
00000000007bbf94	tbz	w9, #0x0, 0x7bbfa4
00000000007bbf98	ldr	x8, [sp, #0x70]
00000000007bbf9c	ldrb	w8, [x8]
00000000007bbfa0	cbnz	w8, 0x7bbf78
00000000007bbfa4	ldur	x8, [x29, #-0x58]
00000000007bbfa8	ldrsb	w8, [x8]
00000000007bbfac	tbz	w9, #0x1, 0x7bc0c8
00000000007bbfb0	cmp	w8, #0x1
00000000007bbfb4	b.lt	0x7bc0c8
00000000007bbfb8	mov	x20, #0x0
00000000007bbfbc	ldr	x19, [sp, #0x18]
00000000007bbfc0	mov	w25, #0x1
00000000007bbfc4	ldr	x26, [sp, #0x28]
00000000007bbfc8	mov	w10, #0xb0
00000000007bbfcc	smaddl	x9, w26, w10, x22
00000000007bbfd0	add	x9, x9, x20, lsl #1
00000000007bbfd4	ldrh	w27, [x9, #0x8]
00000000007bbfd8	mov	w21, #0xb0
00000000007bbfdc	smaddl	x10, w27, w10, x22
00000000007bbfe0	ldrb	w9, [x10, #0x5c]
00000000007bbfe4	cmp	w9, #0x1
00000000007bbfe8	b.ne	0x7bc0b4
00000000007bbfec	str	x10, [sp, #0x40]
00000000007bbff0	smaddl	x24, w27, w21, x22
00000000007bbff4	ldrb	w0, [x24, #0x6]!
00000000007bbff8	bl	_get_endpoint_valence
00000000007bbffc	cbz	w0, 0x7bc0a4
00000000007bc000	add	x9, x20, #0x1
00000000007bc004	ldur	x8, [x29, #-0x58]
00000000007bc008	ldrsb	x8, [x8]
00000000007bc00c	cmp	x9, x8
00000000007bc010	b.ge	0x7bc0b0
00000000007bc014	mov	x26, #0x0
00000000007bc018	smaddl	x8, w27, w21, x22
00000000007bc01c	add	x8, x8, #0x5e
00000000007bc020	str	x8, [sp, #0x50]
00000000007bc024	ldrh	w27, [x19, x26, lsl #1]
00000000007bc028	smaddl	x8, w27, w21, x22
00000000007bc02c	ldrb	w8, [x8, #0x5c]
00000000007bc030	cmp	w8, #0x1
00000000007bc034	b.ne	0x7bc080
00000000007bc038	ldrb	w0, [x24]
00000000007bc03c	smaddl	x8, w27, w21, x22
00000000007bc040	ldrb	w8, [x8, #0x6]
00000000007bc044	cmp	w0, w8
00000000007bc048	b.ne	0x7bc080
00000000007bc04c	bl	_get_endpoint_valence
00000000007bc050	cbz	w0, 0x7bc080
00000000007bc054	ldr	x8, [sp, #0x50]
00000000007bc058	ldrb	w8, [x8]
00000000007bc05c	smaddl	x9, w27, w21, x22
00000000007bc060	ldrb	w9, [x9, #0x5e]
00000000007bc064	cmp	w8, w9
00000000007bc068	b.eq	0x7bc080
00000000007bc06c	ldr	x0, [sp, #0x40]
00000000007bc070	adrp	x1, 346 ; 0x916000
00000000007bc074	add	x1, x1, #0x4a8 ; literal pool for: "C"
00000000007bc078	bl	0x889b5c ; symbol stub for: _strcmp
00000000007bc07c	cbnz	w0, 0x7bbf78
00000000007bc080	ldur	x8, [x29, #-0x58]
00000000007bc084	ldrsb	x8, [x8]
00000000007bc088	add	x26, x26, #0x1
00000000007bc08c	add	x9, x25, x26
00000000007bc090	cmp	x9, x8
00000000007bc094	b.lt	0x7bc024
00000000007bc098	and	w8, w8, #0xff
00000000007bc09c	ldr	x26, [sp, #0x28]
00000000007bc0a0	b	0x7bc0b4
00000000007bc0a4	ldur	x8, [x29, #-0x58]
00000000007bc0a8	ldrb	w8, [x8]
00000000007bc0ac	b	0x7bc0b4
00000000007bc0b0	and	w8, w8, #0xff
00000000007bc0b4	add	x20, x20, #0x1
00000000007bc0b8	add	x25, x25, #0x1
00000000007bc0bc	add	x19, x19, #0x2
00000000007bc0c0	cmp	x20, w8, sxtb
00000000007bc0c4	b.lt	0x7bbfc8
00000000007bc0c8	sxtb	w20, w8
00000000007bc0cc	ldr	w8, [sp, #0x24]
00000000007bc0d0	cbz	w8, 0x7bc148
00000000007bc0d4	cmp	w20, #0x1
00000000007bc0d8	b.lt	0x7bc198
00000000007bc0dc	mov	w10, #0x0
00000000007bc0e0	mov	w9, #0x0
00000000007bc0e4	mov	w8, #0x0
00000000007bc0e8	ldr	x11, [sp, #0x10]
00000000007bc0ec	mov	x12, x20
00000000007bc0f0	mov	w15, #0x1
00000000007bc0f4	mov	w16, #0x314
00000000007bc0f8	ldrb	w13, [x11]
00000000007bc0fc	and	w13, w13, #0xf
00000000007bc100	cmp	w13, #0x9
00000000007bc104	b.hi	0x7bc138
00000000007bc108	lsl	w14, w15, w13
00000000007bc10c	tst	w14, w16
00000000007bc110	b.eq	0x7bc128
00000000007bc114	add	w9, w9, #0x1
00000000007bc118	add	x11, x11, #0x1
00000000007bc11c	subs	x12, x12, #0x1
00000000007bc120	b.ne	0x7bc0f8
00000000007bc124	b	0x7bc140
00000000007bc128	cmp	w13, #0x1
00000000007bc12c	b.ne	0x7bc138
00000000007bc130	add	w8, w8, #0x1
00000000007bc134	b	0x7bc118
00000000007bc138	add	w10, w10, #0x1
00000000007bc13c	b	0x7bc118
00000000007bc140	cbnz	w10, 0x7bbf78
00000000007bc144	b	0x7bc1a0
00000000007bc148	cmp	w20, #0x1
00000000007bc14c	b.lt	0x7bc198
00000000007bc150	ldr	x19, [sp, #0x8]
00000000007bc154	mov	x24, x20
00000000007bc158	ldrh	w8, [x19]
00000000007bc15c	smaddl	x27, w8, w21, x22
00000000007bc160	mov	x0, x27
00000000007bc164	adrp	x1, 406 ; 0x952000
00000000007bc168	add	x1, x1, #0xf7e ; literal pool for: "Zz"
00000000007bc16c	bl	0x889b5c ; symbol stub for: _strcmp
00000000007bc170	cbz	w0, 0x7bbf78
00000000007bc174	mov	x0, x27
00000000007bc178	adrp	x1, 407 ; 0x953000
00000000007bc17c	add	x1, x1, #0x5bc ; literal pool for: "Zy"
00000000007bc180	bl	0x889b5c ; symbol stub for: _strcmp
00000000007bc184	cbz	w0, 0x7bbf78
00000000007bc188	add	x19, x19, #0x2
00000000007bc18c	subs	x24, x24, #0x1
00000000007bc190	b.ne	0x7bc158
00000000007bc194	b	0x7bc0d4
00000000007bc198	mov	w9, #0x0
00000000007bc19c	mov	w8, #0x0
00000000007bc1a0	ldr	w10, [sp, #0x6c]
00000000007bc1a4	and	w10, w10, #0xff
00000000007bc1a8	ldr	w11, [sp, #0x3c]
00000000007bc1ac	and	w11, w11, #0xff
00000000007bc1b0	cmp	w11, w10
00000000007bc1b4	b.eq	0x7bc1cc
00000000007bc1b8	ldr	w12, [sp, #0x68]
00000000007bc1bc	ldr	w13, [sp, #0x38]
00000000007bc1c0	sub	w12, w13, w12
00000000007bc1c4	cmp	w9, w12
00000000007bc1c8	b.lt	0x7bbf78
00000000007bc1cc	cmp	w11, w10
00000000007bc1d0	b.ne	0x7bc1dc
00000000007bc1d4	cmp	w8, w20
00000000007bc1d8	b.ne	0x7bbf78
00000000007bc1dc	ldr	w10, [sp, #0x68]
00000000007bc1e0	b	0x7bc1e8
00000000007bc1e4	mov	w10, #0x0
00000000007bc1e8	ldr	w9, [sp, #0x5c]
00000000007bc1ec	tst	w9, #0x2
00000000007bc1f0	ccmp	w28, #0x13, #0x0, eq
00000000007bc1f4	cset	w8, eq
00000000007bc1f8	tst	w9, #0x4
00000000007bc1fc	ccmp	w28, #0x14, #0x0, eq
00000000007bc200	cset	w9, eq
00000000007bc204	orr	w8, w9, w8
00000000007bc208	cmp	w8, #0x0
00000000007bc20c	csel	w0, wzr, w10, ne
00000000007bc210	ldp	x29, x30, [sp, #0xe0]
00000000007bc214	ldp	x20, x19, [sp, #0xd0]
00000000007bc218	ldp	x22, x21, [sp, #0xc0]
00000000007bc21c	ldp	x24, x23, [sp, #0xb0]
```

### `_RemoveKnownNonStereoCenterParities`

- **符号原名**：`_RemoveKnownNonStereoCenterParities` (254 行, 来自 `CoreChemistry`)

```asm
000000000086a488	sub	sp, sp, #0x100
000000000086a48c	stp	x28, x27, [sp, #0xa0]
000000000086a490	stp	x26, x25, [sp, #0xb0]
000000000086a494	stp	x24, x23, [sp, #0xc0]
000000000086a498	stp	x22, x21, [sp, #0xd0]
000000000086a49c	stp	x20, x19, [sp, #0xe0]
000000000086a4a0	stp	x29, x30, [sp, #0xf0]
000000000086a4a4	add	x29, sp, #0xf0
000000000086a4a8	str	x3, [sp, #0x58]
000000000086a4ac	adrp	x8, 314 ; 0x9a4000
000000000086a4b0	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
000000000086a4b4	ldr	x8, [x8]
000000000086a4b8	stur	x8, [x29, #-0x60]
000000000086a4bc	cmp	w2, #0x1
000000000086a4c0	b.lt	0x86a814
000000000086a4c4	mov	x23, x5
000000000086a4c8	mov	x22, x4
000000000086a4cc	mov	x24, x0
000000000086a4d0	mov	x27, #0x0
000000000086a4d4	mov	w20, #0x0
000000000086a4d8	ubfiz	x8, x2, #1, #32
000000000086a4dc	stp	x8, xzr, [sp, #0x70]
000000000086a4e0	add	x21, x1, #0x6
000000000086a4e4	mov	w12, #0x98
000000000086a4e8	sub	x25, x29, #0x68
000000000086a4ec	sub	x13, x29, #0x70
000000000086a4f0	mov	w10, w2
000000000086a4f4	str	x1, [sp, #0x68]
000000000086a4f8	str	x10, [sp, #0x50]
000000000086a4fc	madd	x26, x27, x12, x1
000000000086a500	ldrb	w8, [x26, #0x84]!
000000000086a504	cbz	w8, 0x86a514
000000000086a508	madd	x8, x27, x12, x1
000000000086a50c	ldrh	w8, [x8, #0x66]
000000000086a510	cbz	w8, 0x86a528
000000000086a514	add	x27, x27, #0x1
000000000086a518	add	x21, x21, #0x98
000000000086a51c	cmp	x27, x10
000000000086a520	b.ne	0x86a4fc
000000000086a524	b	0x86a820
000000000086a528	madd	x11, x27, x12, x1
000000000086a52c	ldrb	w8, [x11, #0x86]!
000000000086a530	and	w8, w8, #0x7
000000000086a534	cmp	w8, #0x0
000000000086a538	ccmp	w8, #0x6, #0x4, ne
000000000086a53c	ccmp	w8, #0x3, #0x2, ne
000000000086a540	b.lo	0x86a514
000000000086a544	madd	x8, x27, x12, x1
000000000086a548	ldrsb	w19, [x8, #0x49]
000000000086a54c	sxtw	x28, w19
000000000086a550	cmp	w19, #0x0
000000000086a554	b.le	0x86a744
000000000086a558	mov	x8, #0x0
000000000086a55c	ldrh	w9, [x21, x8, lsl #1]
000000000086a560	ldrh	w9, [x22, x9, lsl #1]
000000000086a564	strh	w9, [x25, x8, lsl #1]
000000000086a568	strh	w8, [x13, x8, lsl #1]
000000000086a56c	add	x8, x8, #0x1
000000000086a570	cmp	x19, x8
000000000086a574	b.ne	0x86a55c
000000000086a578	cmp	w28, #0x1
000000000086a57c	b.eq	0x86a514
000000000086a580	str	x11, [sp, #0x40]
000000000086a584	str	x25, [x24, #0x18]
000000000086a588	sub	x1, x29, #0x70
000000000086a58c	mov	x0, x24
000000000086a590	mov	x2, x28
000000000086a594	mov	w3, #0x2
000000000086a598	adrp	x4, -184 ; 0x7b2000
000000000086a59c	add	x4, x4, #0xd0
000000000086a5a0	bl	_insertions_sort
000000000086a5a4	cmp	w28, #0x2
000000000086a5a8	b.lt	0x86a800
000000000086a5ac	str	w20, [sp, #0x24]
000000000086a5b0	mov	x20, #0x0
000000000086a5b4	ldr	x1, [sp, #0x68]
000000000086a5b8	mov	w12, #0x98
000000000086a5bc	madd	x8, x27, x12, x1
000000000086a5c0	add	x14, x8, #0x8e
000000000086a5c4	add	x8, x8, #0x88
000000000086a5c8	stp	x8, x24, [sp, #0x10]
000000000086a5cc	and	x8, x19, #0xff
000000000086a5d0	str	x8, [sp, #0x60]
000000000086a5d4	mov	w25, #0x1
000000000086a5d8	mov	w28, #0x2
000000000086a5dc	mov	w8, #0x1
000000000086a5e0	sub	x13, x29, #0x70
000000000086a5e4	stp	x23, x14, [sp, #0x28]
000000000086a5e8	cmp	w28, w19
000000000086a5ec	csel	w15, w28, w19, gt
000000000086a5f0	ldrh	w10, [x14]
000000000086a5f4	ldrh	w9, [x13, x25, lsl #1]
000000000086a5f8	madd	x11, x27, x12, x1
000000000086a5fc	add	x11, x11, x9, lsl #1
000000000086a600	ldrh	w11, [x11, #0x6]
000000000086a604	smaddl	x11, w11, w12, x1
000000000086a608	ldrh	w11, [x11, #0x8e]
000000000086a60c	cmp	w10, w11
000000000086a610	b.eq	0x86a714
000000000086a614	sub	x23, x25, #0x1
000000000086a618	ldrh	w10, [x13, x23, lsl #1]
000000000086a61c	sub	x11, x29, #0x68
000000000086a620	ldrh	w10, [x11, x10, lsl #1]
000000000086a624	ldrh	w9, [x11, x9, lsl #1]
000000000086a628	cmp	w10, w9
000000000086a62c	b.ne	0x86a714
000000000086a630	str	w15, [sp, #0x3c]
000000000086a634	str	x20, [sp, #0x48]
000000000086a638	ldr	x0, [sp, #0x78]
000000000086a63c	cbnz	x0, 0x86a64c
000000000086a640	ldr	x0, [sp, #0x70]
000000000086a644	bl	0x889664 ; symbol stub for: _malloc
000000000086a648	cbz	x0, 0x86a830
000000000086a64c	ldr	x1, [sp, #0x70]
000000000086a650	mov	x24, x0
000000000086a654	bl	0x889454 ; symbol stub for: _bzero
000000000086a658	mov	w11, #0x1
000000000086a65c	strh	w11, [x24, x27, lsl #1]
000000000086a660	sub	x10, x29, #0x70
000000000086a664	ldrh	w8, [x10, x23, lsl #1]
000000000086a668	ldr	x0, [sp, #0x68]
000000000086a66c	mov	w9, #0x98
000000000086a670	madd	x9, x27, x9, x0
000000000086a674	add	x9, x9, #0x6
000000000086a678	ldrh	w2, [x9, x8, lsl #1]
000000000086a67c	add	x8, x10, x20, lsl #1
000000000086a680	ldrh	w8, [x8, #0x2]
000000000086a684	ldrh	w4, [x9, x8, lsl #1]
000000000086a688	strh	w11, [sp, #0x8]
000000000086a68c	ldr	x8, [sp, #0x58]
000000000086a690	str	x8, [sp]
000000000086a694	and	w1, w27, #0xffff
000000000086a698	mov	x3, x1
000000000086a69c	mov	x5, x24
000000000086a6a0	str	x24, [sp, #0x78]
000000000086a6a4	mov	x6, x24
000000000086a6a8	mov	x7, x22
000000000086a6ac	bl	_PathsHaveIdenticalKnownParities
000000000086a6b0	cbnz	w0, 0x86a778
000000000086a6b4	add	x8, x20, #0x2
000000000086a6b8	ldr	x9, [sp, #0x60]
000000000086a6bc	cmp	x8, x9
000000000086a6c0	b.hs	0x86a6fc
000000000086a6c4	sub	x13, x29, #0x70
000000000086a6c8	ldrh	w8, [x13, x23, lsl #1]
000000000086a6cc	sub	x10, x29, #0x68
000000000086a6d0	ldrh	w8, [x10, x8, lsl #1]
000000000086a6d4	add	x9, x13, x20, lsl #1
000000000086a6d8	ldrh	w9, [x9, #0x4]
000000000086a6dc	ldrh	w9, [x10, x9, lsl #1]
000000000086a6e0	add	x20, x20, #0x1
000000000086a6e4	cmp	w8, w9
000000000086a6e8	b.eq	0x86a638
000000000086a6ec	add	w8, w20, #0x1
000000000086a6f0	ldr	x1, [sp, #0x68]
000000000086a6f4	mov	w12, #0x98
000000000086a6f8	b	0x86a70c
000000000086a6fc	ldr	w8, [sp, #0x3c]
000000000086a700	ldr	x1, [sp, #0x68]
000000000086a704	mov	w12, #0x98
000000000086a708	sub	x13, x29, #0x70
000000000086a70c	ldr	x20, [sp, #0x48]
000000000086a710	ldr	x14, [sp, #0x30]
000000000086a714	cbz	w8, 0x86a730
000000000086a718	add	x25, x25, #0x1
000000000086a71c	add	w28, w28, #0x1
000000000086a720	add	x20, x20, #0x1
000000000086a724	ldr	x9, [sp, #0x60]
000000000086a728	cmp	x25, x9
000000000086a72c	b.lo	0x86a5e8
000000000086a730	ldr	w20, [sp, #0x24]
000000000086a734	ldr	x23, [sp, #0x28]
000000000086a738	ldr	x24, [sp, #0x18]
000000000086a73c	sub	x25, x29, #0x68
000000000086a740	b	0x86a80c
000000000086a744	str	x25, [x24, #0x18]
000000000086a748	sub	x1, x29, #0x70
000000000086a74c	mov	x0, x24
000000000086a750	mov	x2, x28
000000000086a754	mov	w3, #0x2
000000000086a758	adrp	x4, -184 ; 0x7b2000
000000000086a75c	add	x4, x4, #0xd0
000000000086a760	bl	_insertions_sort
000000000086a764	ldr	x10, [sp, #0x50]
000000000086a768	sub	x13, x29, #0x70
000000000086a76c	mov	w12, #0x98
000000000086a770	ldr	x1, [sp, #0x68]
000000000086a774	b	0x86a514
000000000086a778	strb	wzr, [x26]
000000000086a77c	ldr	x8, [sp, #0x40]
000000000086a780	strb	wzr, [x8]
000000000086a784	ldr	x8, [sp, #0x10]
000000000086a788	strb	wzr, [x8]
000000000086a78c	ldr	x23, [sp, #0x28]
000000000086a790	ldr	w9, [x23, #0xc8]
000000000086a794	subs	w8, w9, #0x1
000000000086a798	b.lt	0x86a870
000000000086a79c	mov	x10, #0x0
000000000086a7a0	ldr	x0, [x23, #0x70]
000000000086a7a4	ldr	x11, [sp, #0x58]
000000000086a7a8	ldrh	w11, [x11, x27, lsl #1]
000000000086a7ac	sbfiz	x2, x8, #2, #32
000000000086a7b0	ldr	w20, [sp, #0x24]
000000000086a7b4	ldr	x24, [sp, #0x18]
000000000086a7b8	sub	x25, x29, #0x68
000000000086a7bc	ldrh	w12, [x0]
000000000086a7c0	cmp	w12, w11
000000000086a7c4	b.eq	0x86a7e0
000000000086a7c8	add	x10, x10, #0x1
000000000086a7cc	add	x0, x0, #0x4
000000000086a7d0	sub	x2, x2, #0x4
000000000086a7d4	cmp	x9, x10
000000000086a7d8	b.ne	0x86a7bc
000000000086a7dc	b	0x86a81c
000000000086a7e0	cmp	w8, w10
000000000086a7e4	b.le	0x86a7f8
000000000086a7e8	add	x1, x0, #0x4
000000000086a7ec	bl	0x889694 ; symbol stub for: _memmove
000000000086a7f0	ldr	w8, [x23, #0xc8]
000000000086a7f4	sub	w8, w8, #0x1
000000000086a7f8	str	w8, [x23, #0xc8]
000000000086a7fc	add	w20, w20, #0x1
000000000086a800	ldr	x1, [sp, #0x68]
000000000086a804	mov	w12, #0x98
000000000086a808	sub	x13, x29, #0x70
000000000086a80c	ldr	x10, [sp, #0x50]
000000000086a810	b	0x86a514
000000000086a814	mov	w20, #0x0
000000000086a818	b	0x86a834
000000000086a81c	mov	w20, #-0x753a
000000000086a820	ldr	x0, [sp, #0x78]
000000000086a824	cbz	x0, 0x86a834
000000000086a828	bl	0x889574 ; symbol stub for: _free
000000000086a82c	b	0x86a834
000000000086a830	mov	w20, #-0x7532
000000000086a834	ldur	x8, [x29, #-0x60]
000000000086a838	adrp	x9, 314 ; 0x9a4000
000000000086a83c	ldr	x9, [x9, #0xc18] ; literal pool symbol address: ___stack_chk_guard
000000000086a840	ldr	x9, [x9]
000000000086a844	cmp	x9, x8
000000000086a848	b.ne	0x86a87c
000000000086a84c	mov	x0, x20
000000000086a850	ldp	x29, x30, [sp, #0xf0]
000000000086a854	ldp	x20, x19, [sp, #0xe0]
000000000086a858	ldp	x22, x21, [sp, #0xd0]
000000000086a85c	ldp	x24, x23, [sp, #0xc0]
000000000086a860	ldp	x26, x25, [sp, #0xb0]
000000000086a864	ldp	x28, x27, [sp, #0xa0]
000000000086a868	add	sp, sp, #0x100
000000000086a86c	ret
```

### `GetAtomStereoString(ccCIPAtomType const&, ccGraphicalStereo const&, int)`

- **符号原名**：`__Z19GetAtomStereoStringRK13ccCIPAtomTypeRK17ccGraphicalStereoi` (253 行, 来自 `CoreChemistry`)

```asm
000000000028a320	sub	sp, sp, #0x70
000000000028a324	stp	x26, x25, [sp, #0x20]
000000000028a328	stp	x24, x23, [sp, #0x30]
000000000028a32c	stp	x22, x21, [sp, #0x40]
000000000028a330	stp	x20, x19, [sp, #0x50]
000000000028a334	stp	x29, x30, [sp, #0x60]
000000000028a338	add	x29, sp, #0x60
000000000028a33c	mov	x21, x2
000000000028a340	mov	x20, x1
000000000028a344	mov	x22, x0
000000000028a348	mov	x19, x8
000000000028a34c	adrp	x8, 1888 ; 0x9ea000
000000000028a350	add	x8, x8, #0x0
000000000028a354	ldaprb	w8, [x8]
000000000028a358	tbz	w8, #0x0, 0x28a6c8
000000000028a35c	adrp	x8, 1887 ; 0x9e9000
000000000028a360	ldr	x8, [x8, #0xff8]
000000000028a364	cbnz	x8, 0x28a550
000000000028a368	mov	w8, #0x2
000000000028a36c	str	w8, [sp, #0xc]
000000000028a370	add	x25, sp, #0xc
000000000028a374	str	x25, [sp, #0x18]
000000000028a378	adrp	x23, 1887 ; 0x9e9000
000000000028a37c	add	x23, x23, #0xfe8
000000000028a380	adrp	x24, 1818 ; 0x9a4000
000000000028a384	ldr	x24, [x24, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000028a388	add	x1, sp, #0xc
000000000028a38c	add	x3, sp, #0x18
000000000028a390	add	x4, sp, #0x10
000000000028a394	mov	x0, x23
000000000028a398	mov	x2, x24
000000000028a39c	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEEENS_19__map_value_compareIiS8_NS_4lessIiEELb1EEENS5_IS8_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJOiEEENSJ_IJEEEEEENS_4pairINS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
000000000028a3a0	add	x0, x0, #0x28
000000000028a3a4	adrp	x1, 1685 ; 0x91f000
000000000028a3a8	add	x1, x1, #0x94b ; literal pool for: "<i>R</i>"
000000000028a3ac	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
000000000028a3b0	mov	w8, #0x3
000000000028a3b4	str	w8, [sp, #0xc]
000000000028a3b8	str	x25, [sp, #0x18]
000000000028a3bc	add	x1, sp, #0xc
000000000028a3c0	add	x3, sp, #0x18
000000000028a3c4	add	x4, sp, #0x10
000000000028a3c8	mov	x0, x23
000000000028a3cc	mov	x2, x24
000000000028a3d0	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEEENS_19__map_value_compareIiS8_NS_4lessIiEELb1EEENS5_IS8_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJOiEEENSJ_IJEEEEEENS_4pairINS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
000000000028a3d4	add	x0, x0, #0x28
000000000028a3d8	adrp	x1, 1685 ; 0x91f000
000000000028a3dc	add	x1, x1, #0x954 ; literal pool for: "<i>S</i>"
000000000028a3e0	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
000000000028a3e4	mov	w8, #0x4
000000000028a3e8	str	w8, [sp, #0xc]
000000000028a3ec	str	x25, [sp, #0x18]
000000000028a3f0	add	x1, sp, #0xc
000000000028a3f4	add	x3, sp, #0x18
000000000028a3f8	add	x4, sp, #0x10
000000000028a3fc	mov	x0, x23
000000000028a400	mov	x2, x24
000000000028a404	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEEENS_19__map_value_compareIiS8_NS_4lessIiEELb1EEENS5_IS8_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJOiEEENSJ_IJEEEEEENS_4pairINS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
000000000028a408	add	x0, x0, #0x28
000000000028a40c	adrp	x1, 1685 ; 0x91f000
000000000028a410	add	x1, x1, #0x95d ; literal pool for: "<i>r</i>"
000000000028a414	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
000000000028a418	mov	w8, #0x5
000000000028a41c	str	w8, [sp, #0xc]
000000000028a420	str	x25, [sp, #0x18]
000000000028a424	add	x1, sp, #0xc
000000000028a428	add	x3, sp, #0x18
000000000028a42c	add	x4, sp, #0x10
000000000028a430	mov	x0, x23
000000000028a434	mov	x2, x24
000000000028a438	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEEENS_19__map_value_compareIiS8_NS_4lessIiEELb1EEENS5_IS8_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJOiEEENSJ_IJEEEEEENS_4pairINS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
000000000028a43c	add	x0, x0, #0x28
000000000028a440	adrp	x1, 1685 ; 0x91f000
000000000028a444	add	x1, x1, #0x966 ; literal pool for: "<i>s</i>"
000000000028a448	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
000000000028a44c	mov	w8, #0x6
000000000028a450	str	w8, [sp, #0xc]
000000000028a454	str	x25, [sp, #0x18]
000000000028a458	add	x1, sp, #0xc
000000000028a45c	add	x3, sp, #0x18
000000000028a460	add	x4, sp, #0x10
000000000028a464	mov	x0, x23
000000000028a468	mov	x2, x24
000000000028a46c	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEEENS_19__map_value_compareIiS8_NS_4lessIiEELb1EEENS5_IS8_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJOiEEENSJ_IJEEEEEENS_4pairINS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
000000000028a470	add	x0, x0, #0x28
000000000028a474	adrp	x1, 1685 ; 0x91f000
000000000028a478	add	x1, x1, #0x96f ; literal pool for: "<i>RS</i>"
000000000028a47c	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
000000000028a480	mov	w8, #0x7
000000000028a484	str	w8, [sp, #0xc]
000000000028a488	str	x25, [sp, #0x18]
000000000028a48c	add	x1, sp, #0xc
000000000028a490	add	x3, sp, #0x18
000000000028a494	add	x4, sp, #0x10
000000000028a498	mov	x0, x23
000000000028a49c	mov	x2, x24
000000000028a4a0	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEEENS_19__map_value_compareIiS8_NS_4lessIiEELb1EEENS5_IS8_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJOiEEENSJ_IJEEEEEENS_4pairINS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
000000000028a4a4	add	x0, x0, #0x28
000000000028a4a8	adrp	x1, 1685 ; 0x91f000
000000000028a4ac	add	x1, x1, #0x979 ; literal pool for: "<i>SR</i>"
000000000028a4b0	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
000000000028a4b4	mov	w8, #0x8
000000000028a4b8	str	w8, [sp, #0xc]
000000000028a4bc	str	x25, [sp, #0x18]
000000000028a4c0	add	x1, sp, #0xc
000000000028a4c4	add	x3, sp, #0x18
000000000028a4c8	add	x4, sp, #0x10
000000000028a4cc	mov	x0, x23
000000000028a4d0	mov	x2, x24
000000000028a4d4	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEEENS_19__map_value_compareIiS8_NS_4lessIiEELb1EEENS5_IS8_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJOiEEENSJ_IJEEEEEENS_4pairINS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
000000000028a4d8	add	x0, x0, #0x28
000000000028a4dc	adrp	x1, 1685 ; 0x91f000
000000000028a4e0	add	x1, x1, #0x983 ; literal pool for: "<i>R*</i>"
000000000028a4e4	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
000000000028a4e8	mov	w8, #0x9
000000000028a4ec	str	w8, [sp, #0xc]
000000000028a4f0	str	x25, [sp, #0x18]
000000000028a4f4	add	x1, sp, #0xc
000000000028a4f8	add	x3, sp, #0x18
000000000028a4fc	add	x4, sp, #0x10
000000000028a500	mov	x0, x23
000000000028a504	mov	x2, x24
000000000028a508	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEEENS_19__map_value_compareIiS8_NS_4lessIiEELb1EEENS5_IS8_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJOiEEENSJ_IJEEEEEENS_4pairINS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
000000000028a50c	add	x0, x0, #0x28
000000000028a510	adrp	x1, 1685 ; 0x91f000
000000000028a514	add	x1, x1, #0x98d ; literal pool for: "<i>S*</i>"
000000000028a518	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
000000000028a51c	mov	w8, #-0x1
000000000028a520	str	w8, [sp, #0xc]
000000000028a524	str	x25, [sp, #0x18]
000000000028a528	add	x1, sp, #0xc
000000000028a52c	add	x3, sp, #0x18
000000000028a530	add	x4, sp, #0x10
000000000028a534	mov	x0, x23
000000000028a538	mov	x2, x24
000000000028a53c	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEEENS_19__map_value_compareIiS8_NS_4lessIiEELb1EEENS5_IS8_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJOiEEENSJ_IJEEEEEENS_4pairINS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
000000000028a540	add	x0, x0, #0x28
000000000028a544	adrp	x1, 1685 ; 0x91f000
000000000028a548	add	x1, x1, #0x997 ; literal pool for: "%1047%"
000000000028a54c	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
000000000028a550	adrp	x8, 1887 ; 0x9e9000
000000000028a554	ldr	x10, [x8, #0xff0]
000000000028a558	cbz	x10, 0x28a59c
000000000028a55c	ldr	w9, [x22]
000000000028a560	adrp	x11, 1887 ; 0x9e9000
000000000028a564	add	x11, x11, #0xff0
000000000028a568	mov	x8, x11
000000000028a56c	ldr	w12, [x10, #0x20]
000000000028a570	add	x13, x10, #0x8
000000000028a574	cmp	w12, w9
000000000028a578	csel	x12, x13, x10, lt
000000000028a57c	csel	x8, x8, x10, lt
000000000028a580	ldr	x10, [x12]
000000000028a584	cbnz	x10, 0x28a56c
000000000028a588	cmp	x8, x11
000000000028a58c	b.eq	0x28a59c
000000000028a590	ldr	w10, [x8, #0x20]
000000000028a594	cmp	w9, w10
000000000028a598	b.ge	0x28a614
000000000028a59c	mov	w8, #-0x1
000000000028a5a0	str	w8, [sp, #0xc]
000000000028a5a4	add	x8, sp, #0xc
000000000028a5a8	str	x8, [sp, #0x18]
000000000028a5ac	adrp	x0, 1887 ; 0x9e9000
000000000028a5b0	add	x0, x0, #0xfe8
000000000028a5b4	adrp	x2, 1818 ; 0x9a4000
000000000028a5b8	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000028a5bc	add	x1, sp, #0xc
000000000028a5c0	add	x3, sp, #0x18
000000000028a5c4	add	x4, sp, #0x10
000000000028a5c8	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEEENS_19__map_value_compareIiS8_NS_4lessIiEELb1EEENS5_IS8_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJOiEEENSJ_IJEEEEEENS_4pairINS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
000000000028a5cc	ldrsb	w8, [x0, #0x3f]
000000000028a5d0	tbnz	w8, #0x1f, 0x28a5ec
000000000028a5d4	add	x8, x0, #0x28
000000000028a5d8	ldr	q0, [x8]
000000000028a5dc	ldr	x8, [x8, #0x10]
000000000028a5e0	str	x8, [x19, #0x10]
000000000028a5e4	str	q0, [x19]
000000000028a5e8	b	0x28a5f8
000000000028a5ec	ldp	x1, x2, [x0, #0x28]
000000000028a5f0	mov	x0, x19
000000000028a5f4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
000000000028a5f8	ldp	x29, x30, [sp, #0x60]
000000000028a5fc	ldp	x20, x19, [sp, #0x50]
000000000028a600	ldp	x22, x21, [sp, #0x40]
000000000028a604	ldp	x24, x23, [sp, #0x30]
000000000028a608	ldp	x26, x25, [sp, #0x20]
000000000028a60c	add	sp, sp, #0x70
000000000028a610	ret
000000000028a614	tbnz	w21, #0x1f, 0x28a66c
000000000028a618	mov	w10, w21
000000000028a61c	ldp	x11, x12, [x20, #0x20]
000000000028a620	sub	x12, x12, x11
000000000028a624	cmp	x10, x12, asr #2
000000000028a628	b.hs	0x28a66c
000000000028a62c	ldr	w10, [x11, x10, lsl #2]
000000000028a630	and	w10, w10, #0xfffffffe
000000000028a634	cmp	w10, #0x6
000000000028a638	b.ne	0x28a66c
000000000028a63c	sub	w9, w9, #0x2
000000000028a640	cmp	w9, #0x7
000000000028a644	b.hi	0x28a66c
000000000028a648	adrp	x10, 1750 ; 0x960000
000000000028a64c	add	x10, x10, #0x434
000000000028a650	adr	x11, #16
000000000028a654	ldrb	w12, [x10, x9]
000000000028a658	add	x11, x11, x12, lsl #2
000000000028a65c	br	x11
000000000028a660	adrp	x1, 1685 ; 0x91f000
000000000028a664	add	x1, x1, #0x99e ; literal pool for: "<i>M</i>"
000000000028a668	b	0x28a6bc
000000000028a66c	ldrsb	w9, [x8, #0x3f]
000000000028a670	tbnz	w9, #0x1f, 0x28a67c
000000000028a674	add	x8, x8, #0x28
000000000028a678	b	0x28a5d8
000000000028a67c	ldp	x1, x2, [x8, #0x28]
000000000028a680	b	0x28a5f0
000000000028a684	adrp	x1, 1685 ; 0x91f000
000000000028a688	add	x1, x1, #0x9a7 ; literal pool for: "<i>P</i>"
000000000028a68c	b	0x28a6bc
000000000028a690	adrp	x1, 1685 ; 0x91f000
000000000028a694	add	x1, x1, #0x9b0 ; literal pool for: "<i>MP</i>"
000000000028a698	b	0x28a6bc
000000000028a69c	adrp	x1, 1685 ; 0x91f000
000000000028a6a0	add	x1, x1, #0x9ba ; literal pool for: "<i>PM</i>"
000000000028a6a4	b	0x28a6bc
000000000028a6a8	adrp	x1, 1685 ; 0x91f000
000000000028a6ac	add	x1, x1, #0x9c4 ; literal pool for: "<i>M*</i>"
000000000028a6b0	b	0x28a6bc
000000000028a6b4	adrp	x1, 1685 ; 0x91f000
000000000028a6b8	add	x1, x1, #0x9ce ; literal pool for: "<i>P*</i>"
000000000028a6bc	mov	x0, x19
000000000028a6c0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000028a6c4	b	0x28a5f8
000000000028a6c8	adrp	x0, 1888 ; 0x9ea000
000000000028a6cc	add	x0, x0, #0x0
000000000028a6d0	bl	0x889310 ; symbol stub for: ___cxa_guard_acquire
000000000028a6d4	cbz	w0, 0x28a35c
000000000028a6d8	adrp	x1, 1887 ; 0x9e9000
000000000028a6dc	add	x1, x1, #0xfe8
000000000028a6e0	str	xzr, [x1, #0x10]
000000000028a6e4	mov	x8, x1
000000000028a6e8	str	xzr, [x8, #0x8]!
000000000028a6ec	str	x8, [x1]
000000000028a6f0	adrp	x0, -104 ; 0x222000
000000000028a6f4	add	x0, x0, #0x93c
000000000028a6f8	adrp	x2, -650 ; 0x0
000000000028a6fc	add	x2, x2, #0x0
000000000028a700	bl	0x8892bc ; symbol stub for: ___cxa_atexit
000000000028a704	adrp	x0, 1888 ; 0x9ea000
```

### `_AddRemProtonsInRestrStruct`

- **符号原名**：`_AddRemProtonsInRestrStruct` (248 行, 来自 `CoreChemistry`)

```asm
00000000007eb020	stp	x28, x27, [sp, #-0x60]!
00000000007eb024	stp	x26, x25, [sp, #0x10]
00000000007eb028	stp	x24, x23, [sp, #0x20]
00000000007eb02c	stp	x22, x21, [sp, #0x30]
00000000007eb030	stp	x20, x19, [sp, #0x40]
00000000007eb034	stp	x29, x30, [sp, #0x50]
00000000007eb038	add	x29, sp, #0x50
00000000007eb03c	sub	sp, sp, #0x200
00000000007eb040	str	w5, [sp, #0x6c]
00000000007eb044	stp	x3, x4, [sp, #0x58]
00000000007eb048	stp	x0, x1, [sp, #0x48]
00000000007eb04c	ldr	x21, [x29, #0x20]
00000000007eb050	adrp	x8, 441 ; 0x9a4000
00000000007eb054	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000007eb058	ldr	x8, [x8]
00000000007eb05c	stur	x8, [x29, #-0x60]
00000000007eb060	ldrsh	w27, [x21]
00000000007eb064	str	w27, [sp, #0x7c]
00000000007eb068	cbz	w27, 0x7eb2d8
00000000007eb06c	mov	x19, x7
00000000007eb070	mov	x24, x6
00000000007eb074	ldr	x23, [x29, #0x28]
00000000007eb078	add	x0, sp, #0x80
00000000007eb07c	mov	x1, x2
00000000007eb080	mov	w2, #0x170
00000000007eb084	bl	0x889688 ; symbol stub for: _memcpy
00000000007eb088	cmp	w19, #0x1
00000000007eb08c	str	x24, [sp, #0x18]
00000000007eb090	b.lt	0x7eb2e0
00000000007eb094	str	x21, [sp, #0x10]
00000000007eb098	mov	w28, #0x0
00000000007eb09c	mov	w22, #0x0
00000000007eb0a0	mov	w10, #0x0
00000000007eb0a4	str	wzr, [sp, #0x44]
00000000007eb0a8	ldr	w11, [x29, #0x18]
00000000007eb0ac	ldr	x12, [x29, #0x10]
00000000007eb0b0	mov	x8, x19
00000000007eb0b4	mov	w19, #0x1
00000000007eb0b8	mov	w13, #0x208
00000000007eb0bc	str	w8, [sp, #0xc]
00000000007eb0c0	mov	w14, w8
00000000007eb0c4	str	x23, [sp, #0x38]
00000000007eb0c8	str	w11, [sp, #0x34]
00000000007eb0cc	stp	x14, x12, [sp, #0x20]
00000000007eb0d0	ldr	w8, [x24, #0x1f0]
00000000007eb0d4	cmp	w11, #0x1
00000000007eb0d8	b.lt	0x7eb10c
00000000007eb0dc	tbz	w8, #0x1f, 0x7eb10c
00000000007eb0e0	mov	w0, #-0x3
00000000007eb0e4	cbz	x12, 0x7eb3bc
00000000007eb0e8	mvn	w8, w8
00000000007eb0ec	cmp	w8, w11
00000000007eb0f0	b.hs	0x7eb3bc
00000000007eb0f4	umaddl	x8, w8, w13, x12
00000000007eb0f8	ldr	w8, [x8, #0x1f0]
00000000007eb0fc	cmp	x19, x8
00000000007eb100	b.ne	0x7eb3b0
00000000007eb104	mov	w25, #0x0
00000000007eb108	b	0x7eb2b4
00000000007eb10c	cmp	w11, #0x0
00000000007eb110	ldr	x20, [x24, #0x10]
00000000007eb114	ldr	w21, [x24, #0x98]
00000000007eb118	ccmp	w8, #0x0, #0x4, eq
00000000007eb11c	cset	w25, gt
00000000007eb120	ldrb	w8, [x24, #0x1d6]
00000000007eb124	cmp	w8, #0x0
00000000007eb128	cinc	w10, w10, ne
00000000007eb12c	cmp	x20, #0x0
00000000007eb130	ccmp	w21, #0x0, #0x4, ne
00000000007eb134	b.eq	0x7eb2b4
00000000007eb138	stp	w25, w10, [sp, #0x70]
00000000007eb13c	str	w22, [sp, #0x78]
00000000007eb140	ldr	w27, [x24, #0x9c]
00000000007eb144	ldr	w28, [x24, #0x1f8]
00000000007eb148	ldr	w22, [x24, #0x1fc]
00000000007eb14c	mov	x0, x24
00000000007eb150	mov	w1, #0x1
00000000007eb154	mov	w2, #0x1
00000000007eb158	mov	w3, #0x0
00000000007eb15c	bl	_bRevInchiComponentExists
00000000007eb160	cmp	w0, #0x0
00000000007eb164	cset	w8, ne
00000000007eb168	add	x8, x24, w8, uxtw #3
00000000007eb16c	ldr	x8, [x8, #0xd8]
00000000007eb170	ldr	x8, [x8, #0x8]
00000000007eb174	ldr	w26, [x24, #0xfc]
00000000007eb178	ldr	x23, [x8, #0x90]
00000000007eb17c	ldr	w25, [x8, #0x8]
00000000007eb180	mov	x0, x20
00000000007eb184	mov	x1, x21
00000000007eb188	str	w27, [sp, #0x40]
00000000007eb18c	mov	x2, x27
00000000007eb190	bl	_DisconnectedConnectedH
00000000007eb194	tbnz	w0, #0x1f, 0x7eb3bc
00000000007eb198	neg	w3, w26
00000000007eb19c	ldr	w26, [sp, #0x7c]
00000000007eb1a0	add	x2, sp, #0x7c
00000000007eb1a4	mov	x0, x20
00000000007eb1a8	mov	x1, x21
00000000007eb1ac	mov	x4, x23
00000000007eb1b0	mov	x5, x25
00000000007eb1b4	mov	x6, x28
00000000007eb1b8	mov	x7, x22
00000000007eb1bc	bl	_AddRemoveProtonsRestr
00000000007eb1c0	str	w0, [x24, #0x1f4]
00000000007eb1c4	cmp	w0, #0x0
00000000007eb1c8	ldr	w22, [sp, #0x78]
00000000007eb1cc	cinc	w22, w22, gt
00000000007eb1d0	tbnz	w0, #0x1f, 0x7eb3bc
00000000007eb1d4	cmp	w0, #0x1
00000000007eb1d8	b.lt	0x7eb25c
00000000007eb1dc	add	x0, x24, #0xc8
00000000007eb1e0	add	x1, x24, #0xd8
00000000007eb1e4	add	x21, sp, #0x80
00000000007eb1e8	ldr	x20, [x21, #0xa8]
00000000007eb1ec	add	x2, x24, #0xe8
00000000007eb1f0	bl	_FreeAllINChIArrays
00000000007eb1f4	ldr	x23, [sp, #0x38]
00000000007eb1f8	ldp	w8, w25, [sp, #0x6c]
00000000007eb1fc	cbz	w8, 0x7eb230
00000000007eb200	ldrb	w8, [x24, #0x1d4]
00000000007eb204	cmp	w8, #0x1
00000000007eb208	b.ne	0x7eb230
00000000007eb20c	ldrb	w8, [x24, #0x1d5]
00000000007eb210	cmp	w8, #0x1
00000000007eb214	b.ne	0x7eb230
00000000007eb218	ldrb	w8, [x24, #0xc2]
00000000007eb21c	cbnz	w8, 0x7eb230
00000000007eb220	ldr	x8, [x21, #0xa8]
00000000007eb224	tbnz	w8, #0x0, 0x7eb230
00000000007eb228	orr	x8, x8, #0x1
00000000007eb22c	str	x8, [x21, #0xa8]
00000000007eb230	add	x2, sp, #0x80
00000000007eb234	ldp	x0, x1, [sp, #0x48]
00000000007eb238	ldp	x3, x7, [sp, #0x58]
00000000007eb23c	mov	x4, x24
00000000007eb240	mov	w5, #0x0
00000000007eb244	mov	w6, #0x0
00000000007eb248	bl	_MakeInChIOutOfStrFromINChI2
00000000007eb24c	mov	x28, x0
00000000007eb250	str	x20, [x21, #0xa8]
00000000007eb254	ldr	w10, [sp, #0x74]
00000000007eb258	b	0x7eb278
00000000007eb25c	mov	x0, x20
00000000007eb260	mov	x1, x21
00000000007eb264	ldr	w2, [sp, #0x40]
00000000007eb268	bl	_ConnectDisconnectedH
00000000007eb26c	mov	x28, x0
00000000007eb270	ldr	x23, [sp, #0x38]
00000000007eb274	ldp	w25, w10, [sp, #0x70]
00000000007eb278	ldr	w11, [sp, #0x34]
00000000007eb27c	ldp	x14, x12, [sp, #0x20]
00000000007eb280	mov	w13, #0x208
00000000007eb284	tbnz	w0, #0x1f, 0x7eb3bc
00000000007eb288	cmp	x23, #0x0
00000000007eb28c	cset	w8, eq
00000000007eb290	eor	w9, w25, #0x1
00000000007eb294	ldr	w27, [sp, #0x7c]
00000000007eb298	orr	w8, w8, w9
00000000007eb29c	tbnz	w8, #0x0, 0x7eb2b4
00000000007eb2a0	ldr	w8, [sp, #0x44]
00000000007eb2a4	sub	w8, w8, w26
00000000007eb2a8	add	w8, w8, w27
00000000007eb2ac	str	w8, [sp, #0x44]
00000000007eb2b0	mov	w25, #0x1
00000000007eb2b4	cmp	x19, x14
00000000007eb2b8	b.hs	0x7eb2c8
00000000007eb2bc	add	x19, x19, #0x1
00000000007eb2c0	add	x24, x24, #0x208
00000000007eb2c4	cbnz	w27, 0x7eb0d0
00000000007eb2c8	ldr	x21, [sp, #0x10]
00000000007eb2cc	ldr	w24, [sp, #0x44]
00000000007eb2d0	ldr	w19, [sp, #0xc]
00000000007eb2d4	b	0x7eb2f4
00000000007eb2d8	mov	w22, #0x0
00000000007eb2dc	b	0x7eb3c0
00000000007eb2e0	mov	w25, #0x0
00000000007eb2e4	mov	w24, #0x0
00000000007eb2e8	mov	w10, #0x0
00000000007eb2ec	mov	w22, #0x0
00000000007eb2f0	mov	w28, #0x0
00000000007eb2f4	subs	w19, w19, #0x1
00000000007eb2f8	b.lt	0x7eb398
00000000007eb2fc	ldr	w8, [sp, #0x6c]
00000000007eb300	cbnz	w8, 0x7eb398
00000000007eb304	cmp	w27, #0x1
00000000007eb308	ccmp	w10, #0x1, #0x0, ge
00000000007eb30c	b.ne	0x7eb398
00000000007eb310	mov	w8, #0x208
00000000007eb314	ldr	x9, [sp, #0x18]
00000000007eb318	umaddl	x20, w19, w8, x9
00000000007eb31c	ldrb	w8, [x20, #0x1d6]
00000000007eb320	cbz	w8, 0x7eb398
00000000007eb324	mov	x0, x20
00000000007eb328	mov	x2, x27
00000000007eb32c	bl	_MakeProtonComponent
00000000007eb330	cbz	w0, 0x7eb3a4
00000000007eb334	str	wzr, [sp, #0x7c]
00000000007eb338	mov	w8, #0x208
00000000007eb33c	ldr	x9, [sp, #0x18]
00000000007eb340	madd	x8, x19, x8, x9
00000000007eb344	add	x0, x8, #0xc8
00000000007eb348	add	x1, x8, #0xd8
00000000007eb34c	add	x2, x8, #0xe8
00000000007eb350	bl	_FreeAllINChIArrays
00000000007eb354	add	x2, sp, #0x80
00000000007eb358	ldp	x0, x1, [sp, #0x48]
00000000007eb35c	ldp	x3, x7, [sp, #0x58]
00000000007eb360	mov	x4, x20
00000000007eb364	mov	w5, #0x0
00000000007eb368	mov	w6, #0x0
00000000007eb36c	bl	_MakeInChIOutOfStrFromINChI2
00000000007eb370	mov	x28, x0
00000000007eb374	tbnz	w0, #0x1f, 0x7eb3b8
00000000007eb378	add	w22, w22, #0x1
00000000007eb37c	ldr	w8, [sp, #0x7c]
00000000007eb380	sub	w9, w8, w27
00000000007eb384	cmp	w25, #0x0
00000000007eb388	ccmp	x23, #0x0, #0x4, ne
00000000007eb38c	csel	w9, w9, wzr, ne
00000000007eb390	add	w24, w9, w24
00000000007eb394	mov	x27, x8
00000000007eb398	strh	w27, [x21]
00000000007eb39c	cbz	x23, 0x7eb3a4
00000000007eb3a0	str	w24, [x23]
00000000007eb3a4	mov	x0, x28
00000000007eb3a8	tbz	w28, #0x1f, 0x7eb3c0
00000000007eb3ac	b	0x7eb3bc
00000000007eb3b0	mov	w0, #-0x3
00000000007eb3b4	b	0x7eb3bc
00000000007eb3b8	mov	x0, x28
00000000007eb3bc	mov	x22, x0
00000000007eb3c0	ldur	x8, [x29, #-0x60]
00000000007eb3c4	adrp	x9, 441 ; 0x9a4000
00000000007eb3c8	ldr	x9, [x9, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000007eb3cc	ldr	x9, [x9]
00000000007eb3d0	cmp	x9, x8
00000000007eb3d4	b.ne	0x7eb3fc
00000000007eb3d8	mov	x0, x22
00000000007eb3dc	add	sp, sp, #0x200
00000000007eb3e0	ldp	x29, x30, [sp, #0x50]
00000000007eb3e4	ldp	x20, x19, [sp, #0x40]
00000000007eb3e8	ldp	x22, x21, [sp, #0x30]
00000000007eb3ec	ldp	x24, x23, [sp, #0x20]
00000000007eb3f0	ldp	x26, x25, [sp, #0x10]
00000000007eb3f4	ldp	x28, x27, [sp], #0x60
00000000007eb3f8	ret
00000000007eb3fc	bl	0x8893a0 ; symbol stub for: ___stack_chk_fail
```

### `_AddProtonAndIsoHBalanceToMobHStruct`

- **符号原名**：`_AddProtonAndIsoHBalanceToMobHStruct` (247 行, 来自 `CoreChemistry`)

```asm
0000000000843a74	sub	sp, sp, #0x100
0000000000843a78	stp	x28, x27, [sp, #0xa0]
0000000000843a7c	stp	x26, x25, [sp, #0xb0]
0000000000843a80	stp	x24, x23, [sp, #0xc0]
0000000000843a84	stp	x22, x21, [sp, #0xd0]
0000000000843a88	stp	x20, x19, [sp, #0xe0]
0000000000843a8c	stp	x29, x30, [sp, #0xf0]
0000000000843a90	add	x29, sp, #0xf0
0000000000843a94	stp	x0, x1, [sp, #0x38]
0000000000843a98	mov	w0, #0x0
0000000000843a9c	adrp	x8, 353 ; 0x9a4000
0000000000843aa0	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
0000000000843aa4	ldr	x8, [x8]
0000000000843aa8	stur	x8, [x29, #-0x60]
0000000000843aac	str	wzr, [sp, #0x6c]
0000000000843ab0	cbz	w5, 0x843aec
0000000000843ab4	ldur	x8, [x29, #-0x60]
0000000000843ab8	adrp	x9, 353 ; 0x9a4000
0000000000843abc	ldr	x9, [x9, #0xc18] ; literal pool symbol address: ___stack_chk_guard
0000000000843ac0	ldr	x9, [x9]
0000000000843ac4	cmp	x9, x8
0000000000843ac8	b.ne	0x843e4c
0000000000843acc	ldp	x29, x30, [sp, #0xf0]
0000000000843ad0	ldp	x20, x19, [sp, #0xe0]
0000000000843ad4	ldp	x22, x21, [sp, #0xd0]
0000000000843ad8	ldp	x24, x23, [sp, #0xc0]
0000000000843adc	ldp	x26, x25, [sp, #0xb0]
0000000000843ae0	ldp	x28, x27, [sp, #0xa0]
0000000000843ae4	add	sp, sp, #0x100
0000000000843ae8	ret
0000000000843aec	stp	x2, x3, [sp, #0x20]
0000000000843af0	str	x4, [sp, #0x30]
0000000000843af4	str	x7, [sp, #0x50]
0000000000843af8	mov	x10, #0x0
0000000000843afc	ldr	x25, [x29, #0x10]
0000000000843b00	mov	w11, #0x1
0000000000843b04	mov	w8, #0x42
0000000000843b08	sub	x9, x29, #0x70
0000000000843b0c	mov	x12, x11
0000000000843b10	orr	x11, x8, x10, lsl #5
0000000000843b14	add	x11, x25, x11
0000000000843b18	add	x13, x25, x10, lsl #5
0000000000843b1c	ldrh	w13, [x13, #0x40]
0000000000843b20	add	x10, x9, x10, lsl #3
0000000000843b24	strh	w13, [x10]
0000000000843b28	ldr	w13, [x11]
0000000000843b2c	stur	w13, [x10, #0x2]
0000000000843b30	ldrh	w11, [x11, #0x4]
0000000000843b34	strh	w11, [x10, #0x6]
0000000000843b38	mov	w10, #0x1
0000000000843b3c	mov	w11, #0x0
0000000000843b40	tbnz	w12, #0x0, 0x843b0c
0000000000843b44	mov	w28, #0x0
0000000000843b48	mov	x26, #0x0
0000000000843b4c	movi.2d	v0, #0000000000000000
0000000000843b50	mov	w8, #0x1
0000000000843b54	stp	d0, d0, [sp, #0x70]
0000000000843b58	str	w8, [sp, #0x4c]
0000000000843b5c	add	x23, x25, x26, lsl #3
0000000000843b60	ldr	w8, [x23, #0x24]!
0000000000843b64	cmp	w8, #0x1
0000000000843b68	b.lt	0x843cd4
0000000000843b6c	mov	x27, #0x0
0000000000843b70	ldr	x8, [sp, #0x50]
0000000000843b74	add	x8, x8, x26, lsl #4
0000000000843b78	add	x19, x8, #0x8
0000000000843b7c	add	x8, x25, x26, lsl #4
0000000000843b80	add	x8, x8, #0x8
0000000000843b84	str	x8, [sp, #0x58]
0000000000843b88	lsl	x20, x26, #3
0000000000843b8c	mov	w21, #0x10
0000000000843b90	mov	w22, #0x1f0
0000000000843b94	sub	x8, x29, #0x70
0000000000843b98	add	x24, x8, x26, lsl #3
0000000000843b9c	mov	x0, x25
0000000000843ba0	mov	x1, x26
0000000000843ba4	mov	w2, #0x1
0000000000843ba8	mov	x3, x27
0000000000843bac	bl	_bInpInchiComponentExists
0000000000843bb0	cbz	w0, 0x843c5c
0000000000843bb4	ldr	x8, [x19]
0000000000843bb8	tbnz	w28, #0x0, 0x843bc4
0000000000843bbc	ldr	w9, [x8, x22]
0000000000843bc0	tbnz	w9, #0x1f, 0x843c78
0000000000843bc4	add	x9, x8, x20
0000000000843bc8	add	x9, x9, x22
0000000000843bcc	sub	x10, x9, #0x118
0000000000843bd0	sub	x9, x9, #0x128
0000000000843bd4	ldr	x9, [x9]
0000000000843bd8	cbz	x9, 0x843be8
0000000000843bdc	ldr	x9, [x9, #0x8]
0000000000843be0	ldr	w9, [x9, #0x10]
0000000000843be4	b	0x843bec
0000000000843be8	mov	w9, #0x270f
0000000000843bec	ldr	x10, [x10]
0000000000843bf0	cbz	x10, 0x843bfc
0000000000843bf4	ldr	x10, [x10, #0x8]
0000000000843bf8	ldrsh	w10, [x10, #0x70]
0000000000843bfc	ldr	x11, [sp, #0x58]
0000000000843c00	ldr	x11, [x11]
0000000000843c04	ldr	w13, [x11, x21]
0000000000843c08	add	x11, x8, x22
0000000000843c0c	sub	x12, x11, #0xf4
0000000000843c10	mov	x11, x27
0000000000843c14	ldr	w12, [x12]
0000000000843c18	mov	w14, #0x208
0000000000843c1c	madd	x11, x11, x14, x8
0000000000843c20	str	w9, [x11, #0x1f8]
0000000000843c24	str	w13, [x11, #0x1fc]
0000000000843c28	ldrh	w9, [x24]
0000000000843c2c	add	x13, sp, #0x78
0000000000843c30	ldr	w11, [x13, x26, lsl #2]
0000000000843c34	sub	w9, w9, w10
0000000000843c38	add	w11, w11, w10
0000000000843c3c	str	w11, [x13, x26, lsl #2]
0000000000843c40	add	x13, sp, #0x70
0000000000843c44	ldr	w11, [x13, x26, lsl #2]
0000000000843c48	strh	w9, [x24]
0000000000843c4c	add	w9, w11, w12
0000000000843c50	str	w9, [x13, x26, lsl #2]
0000000000843c54	add	x8, x8, x22
0000000000843c58	stur	w10, [x8, #-0xf8]
0000000000843c5c	add	x27, x27, #0x1
0000000000843c60	ldrsw	x8, [x23]
0000000000843c64	add	x22, x22, #0x208
0000000000843c68	add	x21, x21, #0xa0
0000000000843c6c	cmp	x27, x8
0000000000843c70	b.lt	0x843b9c
0000000000843c74	b	0x843cd4
0000000000843c78	mvn	w11, w9
0000000000843c7c	ldr	x9, [sp, #0x50]
0000000000843c80	ldr	x12, [x9, #0x18]
0000000000843c84	mov	w9, #0x208
0000000000843c88	umaddl	x10, w11, w9, x12
0000000000843c8c	ldr	x9, [x10, #0xc8]
0000000000843c90	cbz	x9, 0x843ca0
0000000000843c94	ldr	x9, [x9, #0x8]
0000000000843c98	ldr	w9, [x9, #0x10]
0000000000843c9c	b	0x843ca4
0000000000843ca0	mov	w9, #0x270f
0000000000843ca4	ldr	x10, [x10, #0xd8]
0000000000843ca8	cbz	x10, 0x843cb4
0000000000843cac	ldr	x10, [x10, #0x8]
0000000000843cb0	ldrsh	w10, [x10, #0x70]
0000000000843cb4	ldr	x13, [x25, #0x18]
0000000000843cb8	mov	w14, #0xa0
0000000000843cbc	madd	x13, x11, x14, x13
0000000000843cc0	ldr	w13, [x13, #0x10]
0000000000843cc4	mov	w14, #0x208
0000000000843cc8	madd	x12, x11, x14, x12
0000000000843ccc	add	x12, x12, #0xfc
0000000000843cd0	b	0x843c14
0000000000843cd4	mov	w8, #0x0
0000000000843cd8	mov	w28, #0x1
0000000000843cdc	mov	w26, #0x1
0000000000843ce0	ldr	w9, [sp, #0x4c]
0000000000843ce4	tbnz	w9, #0x0, 0x843b58
0000000000843ce8	mov	x19, #0x0
0000000000843cec	sub	x8, x29, #0x70
0000000000843cf0	strh	wzr, [sp, #0x68]
0000000000843cf4	str	wzr, [sp, #0x64]
0000000000843cf8	add	x20, x8, #0x8
0000000000843cfc	ldr	x24, [sp, #0x50]
0000000000843d00	add	x21, x24, #0x18
0000000000843d04	add	x22, x25, #0x2c
0000000000843d08	add	x23, sp, #0x6c
0000000000843d0c	ldp	x27, x26, [sp, #0x28]
0000000000843d10	ldr	x28, [sp, #0x20]
0000000000843d14	cmn	x19, #0x8
0000000000843d18	b.ne	0x843d44
0000000000843d1c	ldr	w8, [x25, #0x2c]
0000000000843d20	ldrh	w9, [sp, #0x6c]
0000000000843d24	ldurh	w10, [x29, #-0x70]
0000000000843d28	add	w9, w10, w9
0000000000843d2c	sturh	w9, [x29, #-0x70]
0000000000843d30	ldr	x6, [x24, #0x8]
0000000000843d34	ldr	w7, [x25, #0x24]
0000000000843d38	cbz	w8, 0x843d58
0000000000843d3c	ldr	x9, [x24, #0x18]
0000000000843d40	b	0x843d5c
0000000000843d44	mov	x9, #0x0
0000000000843d48	mov	w8, #0x0
0000000000843d4c	ldr	x6, [x21]
0000000000843d50	ldr	w7, [x22, x19]
0000000000843d54	b	0x843d5c
0000000000843d58	mov	x9, #0x0
0000000000843d5c	add	x10, x20, x19
0000000000843d60	cmp	x19, #0x0
0000000000843d64	csel	x11, x23, xzr, eq
0000000000843d68	str	w8, [sp, #0x8]
0000000000843d6c	str	x9, [sp]
0000000000843d70	stp	x10, x11, [sp, #0x10]
0000000000843d74	ldp	x0, x1, [sp, #0x38]
0000000000843d78	mov	x2, x28
0000000000843d7c	mov	x3, x27
0000000000843d80	mov	x4, x26
0000000000843d84	mov	w5, #0x0
0000000000843d88	bl	_AddRemProtonsInRestrStruct
0000000000843d8c	tbnz	w0, #0x1f, 0x843ab4
0000000000843d90	sub	x19, x19, #0x8
0000000000843d94	sub	x21, x21, #0x10
0000000000843d98	cmn	x19, #0x10
0000000000843d9c	b.ne	0x843d14
0000000000843da0	sub	x19, x29, #0x70
0000000000843da4	orr	x20, x19, #0x2
0000000000843da8	mov	w23, #0x1
0000000000843dac	add	x21, sp, #0x64
0000000000843db0	mov	x22, x23
0000000000843db4	mov	x9, #0x0
0000000000843db8	cbz	x23, 0x843dd4
0000000000843dbc	mov	w8, #0x0
0000000000843dc0	add	x10, x24, x22, lsl #4
0000000000843dc4	ldr	x6, [x10, #0x8]
0000000000843dc8	add	x10, x25, x22, lsl #3
0000000000843dcc	ldr	w7, [x10, #0x24]
0000000000843dd0	b	0x843e0c
0000000000843dd4	ldr	w8, [x25, #0x2c]
0000000000843dd8	ldrh	w10, [x21, x9]
0000000000843ddc	ldrh	w11, [x20, x9]
0000000000843de0	add	w10, w11, w10
0000000000843de4	strh	w10, [x20, x9]
0000000000843de8	add	x9, x9, #0x2
0000000000843dec	cmp	x9, #0x6
0000000000843df0	b.ne	0x843dd8
0000000000843df4	ldr	x6, [x24, #0x8]
0000000000843df8	ldr	w7, [x25, #0x24]
0000000000843dfc	cbz	w8, 0x843e08
0000000000843e00	ldr	x9, [x24, #0x18]
0000000000843e04	b	0x843e0c
0000000000843e08	mov	x9, #0x0
0000000000843e0c	add	x10, x19, x22, lsl #3
0000000000843e10	orr	x10, x10, #0x2
0000000000843e14	subs	x23, x22, #0x1
0000000000843e18	csel	x11, x21, xzr, eq
0000000000843e1c	str	w8, [sp, #0x8]
0000000000843e20	str	x9, [sp]
0000000000843e24	stp	x10, x11, [sp, #0x10]
0000000000843e28	ldp	x0, x1, [sp, #0x38]
0000000000843e2c	mov	x2, x28
0000000000843e30	mov	x3, x27
0000000000843e34	mov	x4, x26
0000000000843e38	mov	w5, #0x0
0000000000843e3c	bl	_AddRemIsoProtonsInRestrStruct
0000000000843e40	tbnz	w0, #0x1f, 0x843ab4
0000000000843e44	cbnz	x22, 0x843db0
0000000000843e48	b	0x843ab4
0000000000843e4c	bl	0x8893a0 ; symbol stub for: ___stack_chk_fail
```

### `_AddOrRemoveExplOrImplH`

- **符号原名**：`_AddOrRemoveExplOrImplH` (246 行, 来自 `CoreChemistry`)

```asm
0000000000855ed0	sub	sp, sp, #0x190
0000000000855ed4	stp	x28, x27, [sp, #0x130]
0000000000855ed8	stp	x26, x25, [sp, #0x140]
0000000000855edc	stp	x24, x23, [sp, #0x150]
0000000000855ee0	stp	x22, x21, [sp, #0x160]
0000000000855ee4	stp	x20, x19, [sp, #0x170]
0000000000855ee8	stp	x29, x30, [sp, #0x180]
0000000000855eec	add	x29, sp, #0x180
0000000000855ef0	adrp	x8, 335 ; 0x9a4000
0000000000855ef4	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
0000000000855ef8	ldr	x8, [x8]
0000000000855efc	stur	x8, [x29, #-0x68]
0000000000855f00	cbz	w0, 0x85626c
0000000000855f04	mov	x20, x4
0000000000855f08	mov	x12, x3
0000000000855f0c	mov	x22, x1
0000000000855f10	cmp	w0, #0x1
0000000000855f14	b.lt	0x855f3c
0000000000855f18	mov	w8, #0xb0
0000000000855f1c	umaddl	x8, w12, w8, x22
0000000000855f20	ldrb	w9, [x8, #0x5e]
0000000000855f24	add	w9, w9, w0
0000000000855f28	strb	w9, [x8, #0x5e]
0000000000855f2c	ldrh	w8, [x20, #0x42]
0000000000855f30	sub	w8, w8, #0x1
0000000000855f34	strh	w8, [x20, #0x42]
0000000000855f38	b	0x85626c
0000000000855f3c	neg	w26, w0
0000000000855f40	ldrsh	w23, [x20, #0x40]
0000000000855f44	mov	w13, #0xb0
0000000000855f48	umaddl	x17, w12, w13, x22
0000000000855f4c	ldrh	w8, [x17, #0x5f]!
0000000000855f50	ldrsb	w9, [x17]
0000000000855f54	ldrsb	w10, [x17, #0x1]
0000000000855f58	ldrsb	w11, [x17, #0x2]
0000000000855f5c	mov	x1, x17
0000000000855f60	ldrsb	w27, [x1, #-0x1]!
0000000000855f64	strh	w8, [sp, #0x5c]
0000000000855f68	ldrb	w8, [x17, #0x2]
0000000000855f6c	strb	w8, [sp, #0x5e]
0000000000855f70	cmp	w23, #0x1
0000000000855f74	b.lt	0x856174
0000000000855f78	stp	w11, w10, [sp, #0x4]
0000000000855f7c	str	w9, [sp, #0xc]
0000000000855f80	stp	x1, x17, [sp, #0x10]
0000000000855f84	str	w0, [sp, #0x24]
0000000000855f88	mov	w25, #0x0
0000000000855f8c	mov	w8, w12
0000000000855f90	smaddl	x9, w2, w13, x22
0000000000855f94	stp	x8, x9, [sp, #0x40]
0000000000855f98	smaddl	x24, w8, w13, x22
0000000000855f9c	add	x8, x24, #0x98
0000000000855fa0	str	x8, [sp, #0x28]
0000000000855fa4	add	x19, x24, #0x5c
0000000000855fa8	str	w12, [sp, #0x3c]
0000000000855fac	ldr	x8, [sp, #0x48]
0000000000855fb0	smaddl	x0, w25, w13, x8
0000000000855fb4	ldrh	w8, [x0, #0x8]
0000000000855fb8	cmp	w8, w12
0000000000855fbc	b.ne	0x856154
0000000000855fc0	ldrh	w21, [x0, #0x30]
0000000000855fc4	sub	w23, w23, #0x1
0000000000855fc8	cmp	w23, w25
0000000000855fcc	b.le	0x85605c
0000000000855fd0	sxtw	x8, w25
0000000000855fd4	ldp	q0, q1, [x0, #0x80]
0000000000855fd8	add	x28, sp, #0x60
0000000000855fdc	stp	q0, q1, [x28, #0x80]
0000000000855fe0	ldr	q0, [x0, #0xa0]
0000000000855fe4	str	q0, [x28, #0xa0]
0000000000855fe8	ldp	q0, q1, [x0, #0x40]
0000000000855fec	stp	q0, q1, [sp, #0xa0]
0000000000855ff0	ldp	q1, q0, [x0, #0x60]
0000000000855ff4	stp	q1, q0, [sp, #0xc0]
0000000000855ff8	ldp	q0, q1, [x0]
0000000000855ffc	stp	q0, q1, [sp, #0x60]
0000000000856000	ldp	q1, q0, [x0, #0x20]
0000000000856004	add	x1, x0, #0xb0
0000000000856008	sxtw	x9, w23
000000000085600c	sub	x8, x9, x8
0000000000856010	mul	x2, x8, x13
0000000000856014	stp	q1, q0, [sp, #0x80]
0000000000856018	bl	0x889694 ; symbol stub for: _memmove
000000000085601c	mov	w13, #0xb0
0000000000856020	ldr	w12, [sp, #0x3c]
0000000000856024	ldp	q0, q1, [x28, #0x80]
0000000000856028	ldr	x8, [sp, #0x48]
000000000085602c	smaddl	x8, w23, w13, x8
0000000000856030	stp	q0, q1, [x8, #0x80]
0000000000856034	ldr	q0, [x28, #0xa0]
0000000000856038	str	q0, [x8, #0xa0]
000000000085603c	ldp	q0, q1, [sp, #0xa0]
0000000000856040	stp	q0, q1, [x8, #0x40]
0000000000856044	ldp	q1, q0, [sp, #0xc0]
0000000000856048	stp	q1, q0, [x8, #0x60]
000000000085604c	ldp	q0, q1, [sp, #0x60]
0000000000856050	stp	q0, q1, [x8]
0000000000856054	ldp	q1, q0, [sp, #0x80]
0000000000856058	stp	q1, q0, [x8, #0x20]
000000000085605c	ldr	x8, [sp, #0x28]
0000000000856060	ldrb	w8, [x8]
0000000000856064	cbz	w8, 0x856158
0000000000856068	str	x23, [sp, #0x30]
000000000085606c	mov	x23, #0x0
0000000000856070	add	x28, x24, x23
0000000000856074	ldrb	w8, [x28, #0x98]
0000000000856078	cbz	w8, 0x85614c
000000000085607c	add	x9, x24, x23, lsl #1
0000000000856080	ldrh	w10, [x9, #0x9c]
0000000000856084	cmp	w10, w21
0000000000856088	b.ne	0x856140
000000000085608c	ldrsb	w10, [x19]
0000000000856090	cmp	w10, #0x2
0000000000856094	b.lt	0x8560e0
0000000000856098	add	x10, x24, x23
000000000085609c	ldrb	w11, [x10, #0x92]
00000000008560a0	cmp	w11, #0x0
00000000008560a4	cset	w11, eq
00000000008560a8	strb	w11, [x10, #0x95]
00000000008560ac	ldr	x10, [sp, #0x40]
00000000008560b0	smaddl	x10, w10, w13, x22
00000000008560b4	add	x10, x10, w11, uxtw #1
00000000008560b8	ldrh	w10, [x10, #0x8]
00000000008560bc	smaddl	x10, w10, w13, x22
00000000008560c0	ldrh	w10, [x10, #0x30]
00000000008560c4	strh	w10, [x9, #0x9c]
00000000008560c8	cmp	w8, #0x2
00000000008560cc	b.hi	0x856140
00000000008560d0	mov	w9, #0x3
00000000008560d4	sub	w8, w9, w8
00000000008560d8	strb	w8, [x28, #0x98]
00000000008560dc	b	0x856140
00000000008560e0	add	x10, x24, x23
00000000008560e4	mov	w11, #0x9d
00000000008560e8	strb	w11, [x10, #0x95]
00000000008560ec	strh	wzr, [x9, #0x9c]
00000000008560f0	cmp	w8, #0x2
00000000008560f4	b.hi	0x856140
00000000008560f8	ldrsb	w2, [x10, #0x92]
00000000008560fc	add	x3, sp, #0x60
0000000000856100	add	x4, sp, #0x58
0000000000856104	add	x5, sp, #0x54
0000000000856108	mov	x0, x22
000000000085610c	mov	x1, x12
0000000000856110	bl	_get_opposite_sb_atom
0000000000856114	mov	w13, #0xb0
0000000000856118	cmp	w0, #0x1
000000000085611c	b.lt	0x85613c
0000000000856120	ldrsw	x8, [sp, #0x60]
0000000000856124	ldrsw	x9, [sp, #0x54]
0000000000856128	smaddl	x8, w8, w13, x22
000000000085612c	add	x8, x8, x9
0000000000856130	mov	w9, #0x4
0000000000856134	strb	w9, [x8, #0x98]
0000000000856138	strb	w9, [x28, #0x98]
000000000085613c	ldr	w12, [sp, #0x3c]
0000000000856140	add	x23, x23, #0x1
0000000000856144	cmp	x23, #0x3
0000000000856148	b.ne	0x856070
000000000085614c	ldr	x23, [sp, #0x30]
0000000000856150	b	0x856158
0000000000856154	add	w25, w25, #0x1
0000000000856158	cmp	w25, w23
000000000085615c	b.lt	0x855fac
0000000000856160	ldr	w0, [sp, #0x24]
0000000000856164	ldp	x1, x17, [sp, #0x10]
0000000000856168	ldp	w10, w9, [sp, #0x8]
000000000085616c	ldr	w11, [sp, #0x4]
0000000000856170	tbz	w0, #0x1f, 0x85624c
0000000000856174	add	w8, w10, w9
0000000000856178	add	w8, w8, w11
000000000085617c	mvn	w9, w8
0000000000856180	mov	x10, #-0x1
0000000000856184	add	x11, sp, #0x5c
0000000000856188	tbnz	x10, #0x3f, 0x8561a8
000000000085618c	ldrb	w12, [x11, x10]
0000000000856190	cmp	w12, #0x0
0000000000856194	ccmp	w27, #0x0, #0x4, ne
0000000000856198	b.ne	0x8561e0
000000000085619c	mov	x13, x27
00000000008561a0	mov	x15, x26
00000000008561a4	b	0x85622c
00000000008561a8	cmp	w8, w27
00000000008561ac	b.ge	0x856238
00000000008561b0	ldrh	w12, [x20, #0x42]
00000000008561b4	sub	w13, w26, #0x1
00000000008561b8	add	w14, w27, w9
00000000008561bc	cmp	w13, w14
00000000008561c0	csel	w14, w13, w14, lo
00000000008561c4	mvn	w15, w14
00000000008561c8	add	w27, w27, w15
00000000008561cc	add	w12, w12, w14
00000000008561d0	add	w12, w12, #0x1
00000000008561d4	sub	w26, w13, w14
00000000008561d8	strh	w12, [x20, #0x42]
00000000008561dc	b	0x856238
00000000008561e0	add	x13, x20, x10, lsl #1
00000000008561e4	add	x14, x13, #0x44
00000000008561e8	sub	w13, w27, #0x1
00000000008561ec	sub	w12, w12, #0x1
00000000008561f0	ldrh	w15, [x14]
00000000008561f4	add	w15, w15, #0x1
00000000008561f8	strh	w15, [x14]
00000000008561fc	ldrh	w15, [x20, #0x42]
0000000000856200	add	w15, w15, #0x1
0000000000856204	strh	w15, [x20, #0x42]
0000000000856208	sub	w15, w26, #0x1
000000000085620c	and	w16, w12, #0xff
0000000000856210	cbz	w16, 0x85622c
0000000000856214	cmp	w27, #0x1
0000000000856218	b.eq	0x85622c
000000000085621c	mov	x27, x13
0000000000856220	cmp	w26, #0x1
0000000000856224	mov	x26, x15
0000000000856228	b.ne	0x8561e8
000000000085622c	strb	w12, [x11, x10]
0000000000856230	mov	x27, x13
0000000000856234	mov	x26, x15
0000000000856238	cmp	x10, #0x1
000000000085623c	b.gt	0x85624c
0000000000856240	add	x10, x10, #0x1
0000000000856244	cmp	w26, #0x0
0000000000856248	b.gt	0x856188
000000000085624c	adds	w0, w26, w0
0000000000856250	b.pl	0x85626c
0000000000856254	strb	w27, [x1]
0000000000856258	ldrh	w8, [sp, #0x5c]
000000000085625c	strh	w8, [x17]
0000000000856260	ldrb	w8, [sp, #0x5e]
0000000000856264	strb	w8, [x17, #0x2]
0000000000856268	strh	w23, [x20, #0x40]
000000000085626c	ldur	x8, [x29, #-0x68]
0000000000856270	adrp	x9, 334 ; 0x9a4000
0000000000856274	ldr	x9, [x9, #0xc18] ; literal pool symbol address: ___stack_chk_guard
0000000000856278	ldr	x9, [x9]
000000000085627c	cmp	x9, x8
0000000000856280	b.ne	0x8562a4
0000000000856284	ldp	x29, x30, [sp, #0x180]
0000000000856288	ldp	x20, x19, [sp, #0x170]
000000000085628c	ldp	x22, x21, [sp, #0x160]
0000000000856290	ldp	x24, x23, [sp, #0x150]
0000000000856294	ldp	x26, x25, [sp, #0x140]
0000000000856298	ldp	x28, x27, [sp, #0x130]
000000000085629c	add	sp, sp, #0x190
00000000008562a0	ret
00000000008562a4	bl	0x8893a0 ; symbol stub for: ___stack_chk_fail
```

### `ccProvideMissingStereo(ccMolecule&, ccSet const*, ccSet const*, bool, bool, bool, bool, bool, bool)`

- **符号原名**：`__Z22ccProvideMissingStereoR10ccMoleculePK5ccSetS3_bbbbbb` (236 行, 来自 `CoreChemistry`)

```asm
00000000004ae700	sub	sp, sp, #0x1f0
00000000004ae704	stp	x28, x27, [sp, #0x190]
00000000004ae708	stp	x26, x25, [sp, #0x1a0]
00000000004ae70c	stp	x24, x23, [sp, #0x1b0]
00000000004ae710	stp	x22, x21, [sp, #0x1c0]
00000000004ae714	stp	x20, x19, [sp, #0x1d0]
00000000004ae718	stp	x29, x30, [sp, #0x1e0]
00000000004ae71c	add	x29, sp, #0x1e0
00000000004ae720	mov	x20, x7
00000000004ae724	mov	x26, x6
00000000004ae728	mov	x24, x5
00000000004ae72c	mov	x25, x4
00000000004ae730	mov	x22, x3
00000000004ae734	mov	x19, x0
00000000004ae738	stp	x2, x1, [x29, #-0x68]
00000000004ae73c	add	x0, sp, #0xc8
00000000004ae740	sub	x2, x29, #0x60
00000000004ae744	sub	x3, x29, #0x68
00000000004ae748	mov	x1, x19
00000000004ae74c	bl	__ZN22ccDefaultAtomsAndBondsC1ERK10ccMoleculeRPK5ccSetS6_
00000000004ae750	ldur	x21, [x29, #-0x68]
00000000004ae754	mov	x0, x19
00000000004ae758	mov	w1, #0x0
00000000004ae75c	bl	__ZNK10ccMolecule11GetRingInfoEN10ccRingInfo14PerceptionTypeE
00000000004ae760	str	x0, [sp, #0x30]
00000000004ae764	cbz	w20, 0x4ae778
00000000004ae768	mov	x0, x19
00000000004ae76c	bl	__ZNK10ccMolecule9GetStereoEv
00000000004ae770	mov	x23, x0
00000000004ae774	b	0x4ae77c
00000000004ae778	mov	x23, #0x0
00000000004ae77c	orr	w8, w25, w26
00000000004ae780	str	w8, [sp, #0x2c]
00000000004ae784	tbnz	w8, #0x0, 0x4ae78c
00000000004ae788	cbz	w22, 0x4aea14
00000000004ae78c	mov	w8, #0x3
00000000004ae790	cmp	w24, #0x0
00000000004ae794	csel	w8, wzr, w8, ne
00000000004ae798	str	w8, [sp, #0x1c]
00000000004ae79c	mov	x0, x21
00000000004ae7a0	mov	w1, #-0x1
00000000004ae7a4	bl	__ZNK5ccSet7NextMemEi
00000000004ae7a8	mov	x24, x0
00000000004ae7ac	str	wzr, [sp, #0x14]
00000000004ae7b0	ldrb	w8, [x29, #0x10]
00000000004ae7b4	stp	w8, w22, [sp, #0xc]
00000000004ae7b8	orr	w8, w22, w25
00000000004ae7bc	ldr	x9, [sp, #0x30]
00000000004ae7c0	add	x9, x9, #0x4c0
00000000004ae7c4	str	x9, [sp, #0x20]
00000000004ae7c8	eor	w8, w8, #0x1
00000000004ae7cc	str	w8, [sp, #0x18]
00000000004ae7d0	cmn	w24, #0x1
00000000004ae7d4	b.eq	0x4ae9f4
00000000004ae7d8	ldr	x8, [x19]
00000000004ae7dc	ldr	x8, [x8, #0x1a0]
00000000004ae7e0	mov	x0, x19
00000000004ae7e4	mov	x1, x24
00000000004ae7e8	blr	x8
00000000004ae7ec	mov	x26, x0
00000000004ae7f0	cbz	x23, 0x4ae81c
00000000004ae7f4	tbnz	w24, #0x1f, 0x4ae828
00000000004ae7f8	mov	w8, w24
00000000004ae7fc	ldp	x9, x10, [x23, #0x198]
00000000004ae800	sub	x10, x10, x9
00000000004ae804	cmp	x8, x10, asr #2
00000000004ae808	b.hs	0x4ae828
00000000004ae80c	ldr	w8, [x9, x8, lsl #2]
00000000004ae810	cmp	w8, #0x0
00000000004ae814	b.gt	0x4ae828
00000000004ae818	b	0x4ae834
00000000004ae81c	ldr	w8, [x26, #0x1c]
00000000004ae820	cmp	w8, #0x2
00000000004ae824	b.ne	0x4ae834
00000000004ae828	ldrb	w8, [x26, #0x29]
00000000004ae82c	tst	w8, #0x70
00000000004ae830	b.eq	0x4ae848
00000000004ae834	mov	x0, x21
00000000004ae838	mov	x1, x24
00000000004ae83c	bl	__ZNK5ccSet7NextMemEi
00000000004ae840	mov	x24, x0
00000000004ae844	b	0x4ae7d0
00000000004ae848	ldr	x0, [sp, #0x20]
00000000004ae84c	mov	x1, x24
00000000004ae850	bl	__ZNK5ccSet5IsMemEi
00000000004ae854	ldr	w8, [sp, #0x2c]
00000000004ae858	and	w8, w8, w0
00000000004ae85c	tbz	w8, #0x0, 0x4ae8f4
00000000004ae860	add	x8, sp, #0x70
00000000004ae864	ldr	x0, [sp, #0x30]
00000000004ae868	mov	x1, x24
00000000004ae86c	mov	w2, #0x1
00000000004ae870	bl	__ZNK10ccRingInfo13GetBondsRingsEiNS_8RingTypeE
00000000004ae874	add	x0, sp, #0x70
00000000004ae878	mov	w1, #-0x1
00000000004ae87c	bl	__ZNK5ccSet7NextMemEi
00000000004ae880	mov	x28, x0
00000000004ae884	ldr	x8, [sp, #0x30]
00000000004ae888	ldr	x8, [x8, #0x420]
00000000004ae88c	ldr	x25, [x8, w0, sxtw #3]
00000000004ae890	ldr	w20, [x25, #0x54]
00000000004ae894	tbz	w20, #0x1f, 0x4ae8a8
00000000004ae898	mov	x0, x25
00000000004ae89c	bl	__ZNK5ccSet14CountTotalBitsEv
00000000004ae8a0	mov	x20, x0
00000000004ae8a4	str	w0, [x25, #0x54]
00000000004ae8a8	add	x0, sp, #0x70
00000000004ae8ac	bl	__ZNK5ccSet7LastMemEv
00000000004ae8b0	ldr	x8, [sp, #0x30]
00000000004ae8b4	ldr	x8, [x8, #0x420]
00000000004ae8b8	ldr	x25, [x8, w0, sxtw #3]
00000000004ae8bc	ldr	w0, [x25, #0x54]
00000000004ae8c0	tbz	w0, #0x1f, 0x4ae8d0
00000000004ae8c4	mov	x0, x25
00000000004ae8c8	bl	__ZNK5ccSet14CountTotalBitsEv
00000000004ae8cc	str	w0, [x25, #0x54]
00000000004ae8d0	cmp	w20, #0x7
00000000004ae8d4	ccmp	w0, #0x7, #0x0, le
00000000004ae8d8	cset	w8, gt
00000000004ae8dc	ldr	w9, [sp, #0x18]
00000000004ae8e0	orr	w8, w8, w9
00000000004ae8e4	tbz	w8, #0x0, 0x4ae918
00000000004ae8e8	add	x0, sp, #0x70
00000000004ae8ec	bl	__ZN5ccSetD1Ev
00000000004ae8f0	b	0x4ae834
00000000004ae8f4	cmp	w0, #0x0
00000000004ae8f8	mov	w8, #0x3
00000000004ae8fc	csel	w22, w22, w8, ne
00000000004ae900	ldr	w8, [sp, #0x1c]
00000000004ae904	csel	w27, w27, w8, ne
00000000004ae908	tbnz	w0, #0x0, 0x4ae834
00000000004ae90c	ldr	w8, [sp, #0x10]
00000000004ae910	cbnz	w8, 0x4ae9b0
00000000004ae914	b	0x4ae834
00000000004ae918	add	x0, sp, #0x38
00000000004ae91c	mov	x1, x19
00000000004ae920	mov	x2, x24
00000000004ae924	bl	__ZN13ccDbStereoEnvC1ERK10ccMoleculei
00000000004ae928	add	x0, sp, #0x70
00000000004ae92c	bl	__ZNK5ccSet7LastMemEv
00000000004ae930	mov	x20, x0
00000000004ae934	ldr	x8, [sp, #0x30]
00000000004ae938	ldr	x8, [x8, #0x420]
00000000004ae93c	ldr	x25, [x8, w0, sxtw #3]
00000000004ae940	ldr	w0, [x25, #0x54]
00000000004ae944	tbz	w0, #0x1f, 0x4ae95c
00000000004ae948	mov	x0, x25
00000000004ae94c	bl	__ZNK5ccSet14CountTotalBitsEv
00000000004ae950	str	w0, [x25, #0x54]
00000000004ae954	ldr	x8, [sp, #0x30]
00000000004ae958	ldr	x8, [x8, #0x420]
00000000004ae95c	cmp	w0, #0x7
00000000004ae960	csel	w22, w20, w28, gt
00000000004ae964	ldr	x8, [x8, w22, sxtw #3]
00000000004ae968	add	x0, x8, #0x58
00000000004ae96c	ldr	w1, [sp, #0x54]
00000000004ae970	bl	__ZNK5ccSet5IsMemEi
00000000004ae974	mov	x20, x0
00000000004ae978	sxtw	x8, w22
00000000004ae97c	ldr	x9, [sp, #0x30]
00000000004ae980	ldr	x9, [x9, #0x420]
00000000004ae984	ldr	x8, [x9, x8, lsl #3]
00000000004ae988	add	x0, x8, #0x58
00000000004ae98c	ldr	w1, [sp, #0x5c]
00000000004ae990	bl	__ZNK5ccSet5IsMemEi
00000000004ae994	eor	w8, w20, w0
00000000004ae998	cmp	w8, #0x0
00000000004ae99c	mov	w8, #0x1
00000000004ae9a0	cinc	w22, w8, ne
00000000004ae9a4	add	x0, sp, #0x70
00000000004ae9a8	bl	__ZN5ccSetD1Ev
00000000004ae9ac	mov	w27, #0x0
00000000004ae9b0	ldr	w8, [x26, #0x28]
00000000004ae9b4	ubfx	w9, w8, #12, #3
00000000004ae9b8	cmp	w9, w22
00000000004ae9bc	b.ne	0x4ae9cc
00000000004ae9c0	ldr	w9, [x26, #0x20]
00000000004ae9c4	cmp	w9, w27
00000000004ae9c8	b.eq	0x4ae834
00000000004ae9cc	and	w8, w8, #0xffff8fff
00000000004ae9d0	orr	w8, w8, w22, lsl #12
00000000004ae9d4	str	w8, [x26, #0x28]
00000000004ae9d8	mov	x0, x26
00000000004ae9dc	mov	x1, x27
00000000004ae9e0	mov	w2, #-0x1
00000000004ae9e4	bl	__ZN6ccBond10SetGStereoE13ccGStereoCodei
00000000004ae9e8	mov	w8, #0x1
00000000004ae9ec	str	w8, [sp, #0x14]
00000000004ae9f0	b	0x4ae834
00000000004ae9f4	ldr	w8, [sp, #0x14]
00000000004ae9f8	tbz	w8, #0x0, 0x4aea14
00000000004ae9fc	ldr	w8, [sp, #0xc]
00000000004aea00	cbz	w8, 0x4aea14
00000000004aea04	ldr	x8, [x19]
00000000004aea08	ldr	x8, [x8, #0x28]
00000000004aea0c	mov	x0, x19
00000000004aea10	blr	x8
00000000004aea14	add	x8, sp, #0xc8
00000000004aea18	add	x0, x8, #0x58
00000000004aea1c	bl	__ZN5ccSetD1Ev
00000000004aea20	add	x0, sp, #0xc8
00000000004aea24	bl	__ZN5ccSetD1Ev
00000000004aea28	ldp	x29, x30, [sp, #0x1e0]
00000000004aea2c	ldp	x20, x19, [sp, #0x1d0]
00000000004aea30	ldp	x22, x21, [sp, #0x1c0]
00000000004aea34	ldp	x24, x23, [sp, #0x1b0]
00000000004aea38	ldp	x26, x25, [sp, #0x1a0]
00000000004aea3c	ldp	x28, x27, [sp, #0x190]
00000000004aea40	add	sp, sp, #0x1f0
00000000004aea44	ret
00000000004aea48	b	0x4aea90
00000000004aea4c	b	0x4aea74
00000000004aea50	b	0x4aea90
00000000004aea54	b	0x4aea90
00000000004aea58	b	0x4aea74
00000000004aea5c	b	0x4aea74
00000000004aea60	b	0x4aea90
00000000004aea64	b	0x4aea74
00000000004aea68	b	0x4aea74
00000000004aea6c	b	0x4aea74
00000000004aea70	b	0x4aea74
00000000004aea74	mov	x19, x0
00000000004aea78	add	x0, sp, #0x70
00000000004aea7c	bl	__ZN5ccSetD1Ev
00000000004aea80	b	0x4aea94
00000000004aea84	b	0x4aea90
00000000004aea88	b	0x4aea90
00000000004aea8c	b	0x4aea90
00000000004aea90	mov	x19, x0
00000000004aea94	add	x8, sp, #0xc8
00000000004aea98	add	x0, x8, #0x58
00000000004aea9c	bl	__ZN5ccSetD1Ev
00000000004aeaa0	add	x0, sp, #0xc8
00000000004aeaa4	bl	__ZN5ccSetD1Ev
00000000004aeaa8	mov	x0, x19
00000000004aeaac	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `_SetKnownStereoCenterParities`

- **符号原名**：`_SetKnownStereoCenterParities` (235 行, 来自 `CoreChemistry`)

```asm
000000000086a0dc	sub	sp, sp, #0xd0
000000000086a0e0	stp	x28, x27, [sp, #0x70]
000000000086a0e4	stp	x26, x25, [sp, #0x80]
000000000086a0e8	stp	x24, x23, [sp, #0x90]
000000000086a0ec	stp	x22, x21, [sp, #0xa0]
000000000086a0f0	stp	x20, x19, [sp, #0xb0]
000000000086a0f4	stp	x29, x30, [sp, #0xc0]
000000000086a0f8	add	x29, sp, #0xc0
000000000086a0fc	stp	x5, x0, [sp, #0x40]
000000000086a100	adrp	x8, 314 ; 0x9a4000
000000000086a104	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
000000000086a108	ldr	x8, [x8]
000000000086a10c	stur	x8, [x29, #-0x58]
000000000086a110	cmp	w2, #0x1
000000000086a114	b.lt	0x86a43c
000000000086a118	mov	x21, x4
000000000086a11c	mov	x22, x3
000000000086a120	mov	x23, x1
000000000086a124	mov	x28, #0x0
000000000086a128	mov	w19, #0x0
000000000086a12c	add	x20, x1, #0x6
000000000086a130	add	x27, sp, #0x60
000000000086a134	add	x8, x27, #0x2
000000000086a138	str	x8, [sp, #0x8]
000000000086a13c	mov	w13, #0x98
000000000086a140	add	x16, sp, #0x58
000000000086a144	str	x20, [sp, #0x28]
000000000086a148	mov	w24, w2
000000000086a14c	madd	x25, x28, x13, x23
000000000086a150	ldrb	w8, [x25, #0x84]!
000000000086a154	cbz	w8, 0x86a428
000000000086a158	madd	x9, x28, x13, x23
000000000086a15c	ldrh	w9, [x9, #0x66]
000000000086a160	cbnz	w9, 0x86a428
000000000086a164	madd	x10, x28, x13, x23
000000000086a168	ldrb	w9, [x10, #0x86]!
000000000086a16c	cmp	w9, #0x6
000000000086a170	b.ne	0x86a428
000000000086a174	and	w9, w8, #0x7
000000000086a178	sub	w9, w9, #0x1
000000000086a17c	cmp	w9, #0x1
000000000086a180	b.hi	0x86a428
000000000086a184	str	x10, [sp, #0x18]
000000000086a188	madd	x9, x28, x13, x23
000000000086a18c	ldrsb	w26, [x9, #0x49]
000000000086a190	sxtw	x2, w26
000000000086a194	cmp	w26, #0x0
000000000086a198	str	x2, [sp, #0x50]
000000000086a19c	str	w19, [sp, #0x24]
000000000086a1a0	b.le	0x86a1e4
000000000086a1a4	mov	x9, #0x0
000000000086a1a8	ubfiz	x10, x26, #1, #32
000000000086a1ac	ldrh	w11, [x20, x9]
000000000086a1b0	ldrh	w11, [x21, x11, lsl #1]
000000000086a1b4	strh	w11, [x27, x9]
000000000086a1b8	add	x9, x9, #0x2
000000000086a1bc	cmp	x10, x9
000000000086a1c0	b.ne	0x86a1ac
000000000086a1c4	ldrh	w11, [x21, x28, lsl #1]
000000000086a1c8	cmp	w2, #0x1
000000000086a1cc	b.ne	0x86a354
000000000086a1d0	mov	w0, #0x0
000000000086a1d4	ldr	x9, [sp, #0x18]
000000000086a1d8	strb	w8, [x9]
000000000086a1dc	cbnz	w11, 0x86a218
000000000086a1e0	b	0x86a3c8
000000000086a1e4	ldrh	w19, [x21, x28, lsl #1]
000000000086a1e8	sxtw	x2, w26
000000000086a1ec	add	x1, sp, #0x60
000000000086a1f0	ldr	x0, [sp, #0x48]
000000000086a1f4	mov	w3, #0x2
000000000086a1f8	adrp	x4, -184 ; 0x7b2000
000000000086a1fc	add	x4, x4, #0xa4
000000000086a200	bl	_insertions_sort
000000000086a204	mov	x11, x19
000000000086a208	ldr	w19, [sp, #0x24]
000000000086a20c	ldr	x2, [sp, #0x50]
000000000086a210	add	x16, sp, #0x58
000000000086a214	cbz	w11, 0x86a3c8
000000000086a218	str	w0, [sp, #0x4]
000000000086a21c	str	x24, [sp, #0x10]
000000000086a220	ldr	x8, [sp, #0x40]
000000000086a224	add	x8, x8, w11, uxtw #1
000000000086a228	ldurh	w10, [x8, #-0x2]
000000000086a22c	ldrh	w8, [x21, x10, lsl #1]
000000000086a230	cmp	w11, w8
000000000086a234	mov	w13, #0x98
000000000086a238	b.ne	0x86a3b0
000000000086a23c	mov	x24, #0x0
000000000086a240	mov	w17, w11
000000000086a244	mov	w19, #-0x1
000000000086a248	str	w11, [sp, #0x3c]
000000000086a24c	str	x22, [sp, #0x30]
000000000086a250	madd	x8, x10, x13, x23
000000000086a254	ldrb	w8, [x8, #0x49]
000000000086a258	cmp	w8, w2, uxtb
000000000086a25c	b.ne	0x86a444
000000000086a260	cmp	w2, #0x1
000000000086a264	b.lt	0x86a2c0
000000000086a268	mov	x9, #0x0
000000000086a26c	mov	w8, #0x0
000000000086a270	ldr	x11, [sp, #0x28]
000000000086a274	madd	x10, x10, x13, x11
000000000086a278	ldrh	w11, [x27, x9, lsl #1]
000000000086a27c	mov	x12, x26
000000000086a280	mov	x13, x10
000000000086a284	ldrh	w14, [x13]
000000000086a288	ldrh	w15, [x21, x14, lsl #1]
000000000086a28c	cmp	w15, w11
000000000086a290	b.eq	0x86a2a4
000000000086a294	add	x13, x13, #0x2
000000000086a298	subs	x12, x12, #0x1
000000000086a29c	b.ne	0x86a284
000000000086a2a0	b	0x86a2b0
000000000086a2a4	ldrh	w11, [x22, x14, lsl #1]
000000000086a2a8	strh	w11, [x16, x9, lsl #1]
000000000086a2ac	add	w8, w8, #0x1
000000000086a2b0	add	x9, x9, #0x1
000000000086a2b4	cmp	x9, x26
000000000086a2b8	b.ne	0x86a278
000000000086a2bc	b	0x86a2c4
000000000086a2c0	mov	w8, #0x0
000000000086a2c4	cmp	w8, w26
000000000086a2c8	b.ne	0x86a444
000000000086a2cc	mov	x22, x17
000000000086a2d0	add	x1, sp, #0x58
000000000086a2d4	ldr	x0, [sp, #0x48]
000000000086a2d8	mov	w3, #0x2
000000000086a2dc	adrp	x4, -184 ; 0x7b2000
000000000086a2e0	add	x4, x4, #0xa4
000000000086a2e4	bl	_insertions_sort
000000000086a2e8	and	w8, w0, #0x1
000000000086a2ec	cmp	w0, #0x0
000000000086a2f0	cneg	w8, w8, lt
000000000086a2f4	mov	x9, x8
000000000086a2f8	tbnz	w19, #0x1f, 0x86a308
000000000086a2fc	mov	x9, x19
000000000086a300	cmp	w8, w19
000000000086a304	b.ne	0x86a3d0
000000000086a308	add	x11, x24, #0x1
000000000086a30c	cmp	x11, x22
000000000086a310	mov	w13, #0x98
000000000086a314	b.eq	0x86a3d8
000000000086a318	mov	x17, x22
000000000086a31c	sub	x10, x22, x24
000000000086a320	ldr	x12, [sp, #0x40]
000000000086a324	add	x10, x12, x10, lsl #1
000000000086a328	ldurh	w10, [x10, #-0x4]
000000000086a32c	ldrh	w12, [x21, x10, lsl #1]
000000000086a330	mov	x19, x9
000000000086a334	mov	x24, x11
000000000086a338	ldr	w11, [sp, #0x3c]
000000000086a33c	cmp	w11, w12
000000000086a340	add	x16, sp, #0x58
000000000086a344	ldr	x2, [sp, #0x50]
000000000086a348	ldr	x22, [sp, #0x30]
000000000086a34c	b.eq	0x86a250
000000000086a350	b	0x86a3e0
000000000086a354	str	w11, [sp, #0x3c]
000000000086a358	add	x1, sp, #0x60
000000000086a35c	ldp	x0, x2, [sp, #0x48]
000000000086a360	mov	w3, #0x2
000000000086a364	adrp	x4, -184 ; 0x7b2000
000000000086a368	add	x4, x4, #0xa4
000000000086a36c	bl	_insertions_sort
000000000086a370	ldr	x2, [sp, #0x50]
000000000086a374	cmp	w2, #0x2
000000000086a378	b.lt	0x86a3bc
000000000086a37c	ldrh	w10, [sp, #0x60]
000000000086a380	sub	x8, x26, #0x1
000000000086a384	ldr	x9, [sp, #0x8]
000000000086a388	mov	w13, #0x98
000000000086a38c	add	x16, sp, #0x58
000000000086a390	ldrh	w11, [x9]
000000000086a394	cmp	w10, w11
000000000086a398	b.eq	0x86a428
000000000086a39c	add	x9, x9, #0x2
000000000086a3a0	mov	x10, x11
000000000086a3a4	subs	x8, x8, #0x1
000000000086a3a8	b.ne	0x86a390
000000000086a3ac	b	0x86a3c0
000000000086a3b0	mov	w8, #0x0
000000000086a3b4	mov	w9, #-0x1
000000000086a3b8	b	0x86a3e0
000000000086a3bc	add	x16, sp, #0x58
000000000086a3c0	ldr	w11, [sp, #0x3c]
000000000086a3c4	cbnz	w11, 0x86a218
000000000086a3c8	mov	w13, #0x98
000000000086a3cc	b	0x86a428
000000000086a3d0	mov	x9, x19
000000000086a3d4	mov	w13, #0x98
000000000086a3d8	add	x16, sp, #0x58
000000000086a3dc	ldr	x22, [sp, #0x30]
000000000086a3e0	cmp	w8, w9
000000000086a3e4	b.ne	0x86a420
000000000086a3e8	ldrsb	w8, [x25]
000000000086a3ec	ldr	w10, [sp, #0x4]
000000000086a3f0	add	w9, w9, w10
000000000086a3f4	add	w8, w9, w8
000000000086a3f8	and	w9, w8, #0x1
000000000086a3fc	cmp	w8, #0x0
000000000086a400	cneg	w8, w9, lt
000000000086a404	mov	w9, #0x2
000000000086a408	sub	w8, w9, w8
000000000086a40c	ldr	x9, [sp, #0x18]
000000000086a410	strb	w8, [x9]
000000000086a414	ldr	w19, [sp, #0x24]
000000000086a418	add	w19, w19, #0x1
000000000086a41c	b	0x86a424
000000000086a420	ldr	w19, [sp, #0x24]
000000000086a424	ldr	x24, [sp, #0x10]
000000000086a428	add	x28, x28, #0x1
000000000086a42c	add	x20, x20, #0x98
000000000086a430	cmp	x28, x24
000000000086a434	b.ne	0x86a14c
000000000086a438	b	0x86a448
000000000086a43c	mov	w19, #0x0
000000000086a440	b	0x86a448
000000000086a444	mov	w19, #-0x753a
000000000086a448	ldur	x8, [x29, #-0x58]
000000000086a44c	adrp	x9, 314 ; 0x9a4000
000000000086a450	ldr	x9, [x9, #0xc18] ; literal pool symbol address: ___stack_chk_guard
000000000086a454	ldr	x9, [x9]
000000000086a458	cmp	x9, x8
000000000086a45c	b.ne	0x86a484
000000000086a460	mov	x0, x19
000000000086a464	ldp	x29, x30, [sp, #0xc0]
000000000086a468	ldp	x20, x19, [sp, #0xb0]
000000000086a46c	ldp	x22, x21, [sp, #0xa0]
000000000086a470	ldp	x24, x23, [sp, #0x90]
000000000086a474	ldp	x26, x25, [sp, #0x80]
000000000086a478	ldp	x28, x27, [sp, #0x70]
000000000086a47c	add	sp, sp, #0xd0
000000000086a480	ret
000000000086a484	bl	0x8893a0 ; symbol stub for: ___stack_chk_fail
```

### `_AllInchiToStructure`

- **符号原名**：`_AllInchiToStructure` (233 行, 来自 `CoreChemistry`)

```asm
00000000008436d0	stp	x28, x27, [sp, #-0x60]!
00000000008436d4	stp	x26, x25, [sp, #0x10]
00000000008436d8	stp	x24, x23, [sp, #0x20]
00000000008436dc	stp	x22, x21, [sp, #0x30]
00000000008436e0	stp	x20, x19, [sp, #0x40]
00000000008436e4	stp	x29, x30, [sp, #0x50]
00000000008436e8	add	x29, sp, #0x50
00000000008436ec	sub	sp, sp, #0x390
00000000008436f0	str	w7, [sp, #0x7c]
00000000008436f4	stp	x5, x6, [sp, #0x60]
00000000008436f8	stp	x1, x4, [sp, #0x50]
00000000008436fc	mov	x26, x3
0000000000843700	mov	x25, x2
0000000000843704	str	x0, [sp, #0x70]
0000000000843708	add	x19, sp, #0xa0
000000000084370c	ldp	x8, x20, [x29, #0x10]
0000000000843710	str	x8, [sp, #0x30]
0000000000843714	adrp	x8, 353 ; 0x9a4000
0000000000843718	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
000000000084371c	ldr	x8, [x8]
0000000000843720	stur	x8, [x29, #-0x60]
0000000000843724	add	x0, sp, #0x98
0000000000843728	bl	_InchiTimeGet
000000000084372c	add	x0, sp, #0x210
0000000000843730	mov	x1, x25
0000000000843734	mov	w2, #0x170
0000000000843738	bl	0x889688 ; symbol stub for: _memcpy
000000000084373c	mov	x11, #0x0
0000000000843740	str	wzr, [sp, #0x4c]
0000000000843744	mov	w12, #0x0
0000000000843748	add	x8, x19, #0x8
000000000084374c	movi.2d	v0, #0000000000000000
0000000000843750	stp	q0, q0, [x8, #0x100]
0000000000843754	stp	q0, q0, [x8, #0x120]
0000000000843758	stp	q0, q0, [x8, #0x140]
000000000084375c	stur	q0, [sp, #0xa8]
0000000000843760	stur	q0, [sp, #0xb8]
0000000000843764	stur	q0, [sp, #0xc8]
0000000000843768	stur	q0, [sp, #0xd8]
000000000084376c	stur	q0, [sp, #0xe8]
0000000000843770	stur	q0, [sp, #0xf8]
0000000000843774	add	x8, sp, #0x9
0000000000843778	stur	q0, [x8, #0xff]
000000000084377c	stur	q0, [x19, #0x78]
0000000000843780	stur	q0, [x19, #0x88]
0000000000843784	stur	q0, [x19, #0x98]
0000000000843788	stur	q0, [x19, #0xa8]
000000000084378c	stur	q0, [x19, #0xb8]
0000000000843790	stur	q0, [x19, #0xc8]
0000000000843794	stur	q0, [x19, #0xd8]
0000000000843798	stur	q0, [x19, #0xe8]
000000000084379c	stur	q0, [x19, #0xf8]
00000000008437a0	ldr	x8, [x26]
00000000008437a4	str	x8, [sp, #0xa0]
00000000008437a8	mov	w8, #0x1
00000000008437ac	mov	w9, #0x2
00000000008437b0	str	xzr, [sp, #0x208]
00000000008437b4	str	x20, [sp, #0x80]
00000000008437b8	mov	w21, #0x0
00000000008437bc	mov	x13, #0x0
00000000008437c0	add	x10, x20, x11, lsl #3
00000000008437c4	str	x10, [sp, #0x38]
00000000008437c8	add	x10, x10, #0x20
00000000008437cc	str	x10, [sp, #0x40]
00000000008437d0	str	w8, [sp, #0x20]
00000000008437d4	tst	w8, #0x1
00000000008437d8	csel	w8, wzr, w9, ne
00000000008437dc	str	w8, [sp, #0x24]
00000000008437e0	add	x8, x20, x11, lsl #4
00000000008437e4	str	x8, [sp, #0x28]
00000000008437e8	mov	w8, #0x1
00000000008437ec	str	x11, [sp, #0x88]
00000000008437f0	mov	x25, x8
00000000008437f4	ldr	x8, [sp, #0x38]
00000000008437f8	add	x8, x8, x13, lsl #2
00000000008437fc	ldrsw	x27, [x8, #0x20]
0000000000843800	cbz	w27, 0x8439e4
0000000000843804	mov	x19, x13
0000000000843808	mov	x22, x25
000000000084380c	mov	x25, x12
0000000000843810	mov	x0, x27
0000000000843814	mov	w1, #0x208
0000000000843818	bl	0x889460 ; symbol stub for: _calloc
000000000084381c	ldr	x11, [sp, #0x88]
0000000000843820	ldr	x8, [sp, #0x30]
0000000000843824	add	x8, x8, x11, lsl #4
0000000000843828	add	x24, x8, x19, lsl #3
000000000084382c	str	x0, [x24]
0000000000843830	cbz	x0, 0x843a18
0000000000843834	eor	w8, w21, #0x1
0000000000843838	ldr	x9, [sp, #0x2b8]
000000000084383c	bfxil	x9, x8, #0, #1
0000000000843840	str	x9, [sp, #0x2b8]
0000000000843844	cmp	w27, #0x1
0000000000843848	b.lt	0x8439dc
000000000084384c	mov	x12, x19
0000000000843850	mov	x20, #0x0
0000000000843854	mov	x28, #0x0
0000000000843858	mov	x26, #0x0
000000000084385c	mov	w23, #0x0
0000000000843860	and	w8, w8, #0x1
0000000000843864	ldr	w9, [sp, #0x24]
0000000000843868	orr	w8, w9, w8
000000000084386c	str	w8, [sp, #0x78]
0000000000843870	ldr	w8, [sp, #0x7c]
0000000000843874	cmp	w8, #0x0
0000000000843878	cset	w8, ne
000000000084387c	and	x9, x27, #0xffffffff
0000000000843880	lsl	x9, x9, #6
0000000000843884	add	x9, x9, w27, uxtw
0000000000843888	ldr	x10, [sp, #0x80]
000000000084388c	add	x10, x10, x11, lsl #4
0000000000843890	mov	x13, x19
0000000000843894	add	x27, x10, x12, lsl #3
0000000000843898	and	w8, w8, w21
000000000084389c	str	w8, [sp, #0x94]
00000000008438a0	lsl	x19, x9, #3
00000000008438a4	mov	x12, x25
00000000008438a8	mov	x25, x22
00000000008438ac	mov	x22, x13
00000000008438b0	ldr	x8, [x27]
00000000008438b4	tbnz	w21, #0x0, 0x8438c4
00000000008438b8	add	x9, x8, x28
00000000008438bc	ldr	w10, [x9, #0x14]
00000000008438c0	cbz	w10, 0x8439a4
00000000008438c4	add	x10, x8, x28
00000000008438c8	ldr	w9, [x10, #0x90]
00000000008438cc	cbnz	w9, 0x8439b0
00000000008438d0	ldr	w9, [x10, #0x98]
00000000008438d4	tbnz	w9, #0x1f, 0x8439ac
00000000008438d8	ldr	w8, [sp, #0x94]
00000000008438dc	cbz	w8, 0x843904
00000000008438e0	ldr	x8, [sp, #0x40]
00000000008438e4	ldrsw	x8, [x8]
00000000008438e8	cmp	x26, x8
00000000008438ec	b.ge	0x843904
00000000008438f0	ldr	x8, [sp, #0x28]
00000000008438f4	ldr	x8, [x8]
00000000008438f8	add	x8, x8, x28
00000000008438fc	ldr	w8, [x8, #0x14]
0000000000843900	cbnz	w8, 0x8439c4
0000000000843904	add	x8, x0, x20
0000000000843908	ldp	x9, x0, [sp, #0x68]
000000000084390c	str	x9, [x8, #0xb8]
0000000000843910	ldr	x8, [x24]
0000000000843914	add	x6, x8, x20
0000000000843918	strb	w11, [x6, #0x1d4]
000000000084391c	strb	w22, [x6, #0x1d5]
0000000000843920	ldr	x8, [sp, #0x80]
0000000000843924	str	x8, [sp, #0x10]
0000000000843928	ldr	w9, [sp, #0x7c]
000000000084392c	add	x2, sp, #0x210
0000000000843930	add	x3, sp, #0xa0
0000000000843934	ldr	w8, [sp, #0x78]
0000000000843938	stp	w8, w9, [sp, #0x4]
000000000084393c	str	w23, [sp]
0000000000843940	ldp	x1, x5, [sp, #0x50]
0000000000843944	ldr	x4, [sp, #0x60]
0000000000843948	mov	x7, x26
000000000084394c	bl	_InChI2Atom
0000000000843950	mov	x12, x0
0000000000843954	ldr	x8, [x27]
0000000000843958	add	x8, x8, x28
000000000084395c	ldr	w9, [x8, #0x98]
0000000000843960	ldr	x0, [x24]
0000000000843964	add	x10, x0, x20
0000000000843968	str	w9, [x10, #0x1f0]
000000000084396c	tbz	w12, #0x1f, 0x843994
0000000000843970	mov	w9, #-0x753d
0000000000843974	cmp	w12, w9
0000000000843978	b.eq	0x843a10
000000000084397c	add	x9, x0, x20
0000000000843980	str	w12, [x9, #0x1d0]
0000000000843984	ldr	w9, [sp, #0x4c]
0000000000843988	add	w9, w9, #0x1
000000000084398c	str	w9, [sp, #0x4c]
0000000000843990	mov	w12, #0x0
0000000000843994	ldr	w8, [x8, #0x14]
0000000000843998	add	w23, w8, w23
000000000084399c	ldr	x11, [sp, #0x88]
00000000008439a0	b	0x8439c4
00000000008439a4	ldr	w9, [x9, #0x90]
00000000008439a8	b	0x8439b0
00000000008439ac	mov	w9, #0x0
00000000008439b0	add	x8, x8, x28
00000000008439b4	ldr	w8, [x8, #0x98]
00000000008439b8	add	x10, x0, x20
00000000008439bc	str	w8, [x10, #0x1f0]
00000000008439c0	strb	w9, [x10, #0x1d6]
00000000008439c4	add	x26, x26, #0x1
00000000008439c8	add	x28, x28, #0xa0
00000000008439cc	add	x20, x20, #0x208
00000000008439d0	cmp	x19, x20
00000000008439d4	b.ne	0x8438b0
00000000008439d8	b	0x8439e4
00000000008439dc	mov	x12, x25
00000000008439e0	mov	x25, x22
00000000008439e4	mov	w8, #0x0
00000000008439e8	mov	w21, #0x1
00000000008439ec	mov	w13, #0x1
00000000008439f0	tbnz	w25, #0x0, 0x8437f0
00000000008439f4	mov	w8, #0x0
00000000008439f8	mov	w11, #0x1
00000000008439fc	ldr	x20, [sp, #0x80]
0000000000843a00	mov	w9, #0x2
0000000000843a04	ldr	w10, [sp, #0x20]
0000000000843a08	tbnz	w10, #0x0, 0x8437b8
0000000000843a0c	b	0x843a1c
0000000000843a10	mov	w12, #-0x753d
0000000000843a14	b	0x843a1c
0000000000843a18	mov	w12, #-0x1
0000000000843a1c	add	x1, sp, #0x98
0000000000843a20	ldr	x0, [sp, #0x70]
0000000000843a24	mov	x19, x12
0000000000843a28	bl	_InchiTimeElapsed
0000000000843a2c	cmp	w19, #0x0
0000000000843a30	ldr	w8, [sp, #0x4c]
0000000000843a34	csel	w0, w19, w8, lt
0000000000843a38	ldur	x8, [x29, #-0x60]
0000000000843a3c	adrp	x9, 353 ; 0x9a4000
0000000000843a40	ldr	x9, [x9, #0xc18] ; literal pool symbol address: ___stack_chk_guard
0000000000843a44	ldr	x9, [x9]
0000000000843a48	cmp	x9, x8
0000000000843a4c	b.ne	0x843a70
0000000000843a50	add	sp, sp, #0x390
0000000000843a54	ldp	x29, x30, [sp, #0x50]
0000000000843a58	ldp	x20, x19, [sp, #0x40]
0000000000843a5c	ldp	x22, x21, [sp, #0x30]
0000000000843a60	ldp	x24, x23, [sp, #0x20]
0000000000843a64	ldp	x26, x25, [sp, #0x10]
0000000000843a68	ldp	x28, x27, [sp], #0x60
0000000000843a6c	ret
0000000000843a70	bl	0x8893a0 ; symbol stub for: ___stack_chk_fail
```

### `RelocateAromaticSpline(CDSpline*, CDObjectSet<CDBond> const&)`

- **符号原名**：`__Z22RelocateAromaticSplineP8CDSplineRK11CDObjectSetI6CDBondE` (224 行, 来自 `ChemDrawBase`)

```asm
0000000000026848	sub	sp, sp, #0xa0
000000000002684c	stp	d9, d8, [sp, #0x50]
0000000000026850	stp	x24, x23, [sp, #0x60]
0000000000026854	stp	x22, x21, [sp, #0x70]
0000000000026858	stp	x20, x19, [sp, #0x80]
000000000002685c	stp	x29, x30, [sp, #0x90]
0000000000026860	add	x29, sp, #0x90
0000000000026864	ldr	x8, [x1, #0x10]
0000000000026868	cmp	x8, #0x3
000000000002686c	b.lo	0x26b74
0000000000026870	mov	x20, x1
0000000000026874	mov	x19, x0
0000000000026878	stp	xzr, xzr, [sp, #0x38]
000000000002687c	str	xzr, [sp, #0x48]
0000000000026880	stp	xzr, xzr, [sp, #0x18]
0000000000026884	str	xzr, [sp, #0x28]
0000000000026888	ldr	x21, [x20], #0x8
000000000002688c	cmp	x21, x20
0000000000026890	b.eq	0x26a44
0000000000026894	ldp	x23, x22, [sp, #0x18]
0000000000026898	ldr	x8, [x21, #0x20]
000000000002689c	ldr	x0, [x8, #0xf0]
00000000000268a0	ldr	x8, [x0]
00000000000268a4	ldr	x9, [x8, #0x1f8]
00000000000268a8	mov	x8, sp
00000000000268ac	blr	x9
00000000000268b0	cmp	x23, x22
00000000000268b4	b.eq	0x268f4
00000000000268b8	ldp	d0, d1, [sp]
00000000000268bc	ldr	d2, [sp, #0x10]
00000000000268c0	ldr	d3, [x23]
00000000000268c4	fcmp	d3, d0
00000000000268c8	b.ne	0x268e4
00000000000268cc	ldr	d3, [x23, #0x8]
00000000000268d0	fcmp	d3, d1
00000000000268d4	b.ne	0x268e4
00000000000268d8	ldr	d3, [x23, #0x10]
00000000000268dc	fcmp	d3, d2
00000000000268e0	b.eq	0x268f4
00000000000268e4	add	x23, x23, #0x18
00000000000268e8	cmp	x23, x22
00000000000268ec	b.ne	0x268c0
00000000000268f0	mov	x23, x22
00000000000268f4	ldr	x22, [sp, #0x20]
00000000000268f8	cmp	x23, x22
00000000000268fc	b.ne	0x26950
0000000000026900	ldr	x8, [x21, #0x20]
0000000000026904	ldr	x0, [x8, #0xf0]
0000000000026908	ldr	x8, [x0]
000000000002690c	ldr	x9, [x8, #0x1f8]
0000000000026910	mov	x8, sp
0000000000026914	blr	x9
0000000000026918	ldp	x8, x9, [sp, #0x20]
000000000002691c	cmp	x8, x9
0000000000026920	b.hs	0x26940
0000000000026924	ldr	q0, [sp]
0000000000026928	str	q0, [x8]
000000000002692c	ldr	d0, [sp, #0x10]
0000000000026930	str	d0, [x8, #0x10]
0000000000026934	add	x22, x8, #0x18
0000000000026938	str	x22, [sp, #0x20]
000000000002693c	b	0x26950
0000000000026940	add	x0, sp, #0x18
0000000000026944	mov	x1, sp
0000000000026948	bl	__ZNSt3__16vectorIN2cs15PointTemplate3DIdEENS_9allocatorIS3_EEE21__push_back_slow_pathIS3_EEvOT_
000000000002694c	ldr	x22, [sp, #0x20]
0000000000026950	ldr	x23, [sp, #0x18]
0000000000026954	ldr	x8, [x21, #0x20]
0000000000026958	ldr	x0, [x8, #0xf8]
000000000002695c	ldr	x8, [x0]
0000000000026960	ldr	x9, [x8, #0x1f8]
0000000000026964	mov	x8, sp
0000000000026968	blr	x9
000000000002696c	cmp	x23, x22
0000000000026970	b.eq	0x269b4
0000000000026974	ldp	d0, d1, [sp]
0000000000026978	ldr	d2, [sp, #0x10]
000000000002697c	ldr	d3, [x23]
0000000000026980	fcmp	d3, d0
0000000000026984	b.ne	0x269a0
0000000000026988	ldr	d3, [x23, #0x8]
000000000002698c	fcmp	d3, d1
0000000000026990	b.ne	0x269a0
0000000000026994	ldr	d3, [x23, #0x10]
0000000000026998	fcmp	d3, d2
000000000002699c	b.eq	0x269b0
00000000000269a0	add	x23, x23, #0x18
00000000000269a4	cmp	x23, x22
00000000000269a8	b.ne	0x2697c
00000000000269ac	b	0x269b4
00000000000269b0	mov	x22, x23
00000000000269b4	ldr	x8, [sp, #0x20]
00000000000269b8	cmp	x22, x8
00000000000269bc	b.ne	0x26a0c
00000000000269c0	ldr	x8, [x21, #0x20]
00000000000269c4	ldr	x0, [x8, #0xf8]
00000000000269c8	ldr	x8, [x0]
00000000000269cc	ldr	x9, [x8, #0x1f8]
00000000000269d0	mov	x8, sp
00000000000269d4	blr	x9
00000000000269d8	ldp	x8, x9, [sp, #0x20]
00000000000269dc	cmp	x8, x9
00000000000269e0	b.hs	0x26a00
00000000000269e4	ldr	q0, [sp]
00000000000269e8	str	q0, [x8]
00000000000269ec	ldr	d0, [sp, #0x10]
00000000000269f0	str	d0, [x8, #0x10]
00000000000269f4	add	x8, x8, #0x18
00000000000269f8	str	x8, [sp, #0x20]
00000000000269fc	b	0x26a0c
0000000000026a00	add	x0, sp, #0x18
0000000000026a04	mov	x1, sp
0000000000026a08	bl	__ZNSt3__16vectorIN2cs15PointTemplate3DIdEENS_9allocatorIS3_EEE21__push_back_slow_pathIS3_EEvOT_
0000000000026a0c	ldr	x9, [x21, #0x8]
0000000000026a10	cbz	x9, 0x26a24
0000000000026a14	mov	x8, x9
0000000000026a18	ldr	x9, [x9]
0000000000026a1c	cbnz	x9, 0x26a14
0000000000026a20	b	0x26a38
0000000000026a24	ldr	x8, [x21, #0x10]
0000000000026a28	ldr	x9, [x8]
0000000000026a2c	cmp	x9, x21
0000000000026a30	mov	x21, x8
0000000000026a34	b.ne	0x26a24
0000000000026a38	mov	x21, x8
0000000000026a3c	cmp	x8, x20
0000000000026a40	b.ne	0x26894
0000000000026a44	ldr	x8, [x19]
0000000000026a48	ldr	x8, [x8, #0x1b8]
0000000000026a4c	mov	x0, x19
0000000000026a50	blr	x8
0000000000026a54	fmov	d8, d0
0000000000026a58	fcmp	d0, #0.0
0000000000026a5c	b.pl	0x26a7c
0000000000026a60	ldr	x8, [x19]
0000000000026a64	ldr	x8, [x8, #0x50]
0000000000026a68	mov	x0, x19
0000000000026a6c	mov	w1, #0x805
0000000000026a70	blr	x8
0000000000026a74	bl	__ZNK9CDVariant8AsDoubleEv
0000000000026a78	fdiv	d8, d8, d0
0000000000026a7c	add	x0, sp, #0x18
0000000000026a80	add	x1, sp, #0x38
0000000000026a84	add	x2, sp, #0x30
0000000000026a88	fmov	d0, d8
0000000000026a8c	bl	__Z14CalcRingCircledRKNSt3__16vectorIN2cs15PointTemplate3DIdEENS_9allocatorIS3_EEEEPS3_Pd
0000000000026a90	cbz	w0, 0x26b64
0000000000026a94	ldr	x0, [x19, #0x70]
0000000000026a98	adrp	x8, 1386 ; 0x590000
0000000000026a9c	add	x8, x8, #0xd94
0000000000026aa0	ldr	w1, [x8]
0000000000026aa4	bl	__ZN4Page13MakeCDEllipseEi
0000000000026aa8	mov	x20, x0
0000000000026aac	cbz	x0, 0x26b54
0000000000026ab0	ldr	x8, [x20]
0000000000026ab4	ldr	x8, [x8, #0x200]
0000000000026ab8	add	x1, sp, #0x38
0000000000026abc	mov	x0, x20
0000000000026ac0	blr	x8
0000000000026ac4	ldr	d0, [sp, #0x30]
0000000000026ac8	str	d0, [sp]
0000000000026acc	stp	xzr, xzr, [sp, #0x8]
0000000000026ad0	ldr	x8, [x20]
0000000000026ad4	ldr	x8, [x8, #0x470]
0000000000026ad8	mov	x1, sp
0000000000026adc	mov	x0, x20
0000000000026ae0	blr	x8
0000000000026ae4	ldr	d0, [sp, #0x30]
0000000000026ae8	str	xzr, [sp]
0000000000026aec	str	d0, [sp, #0x8]
0000000000026af0	str	xzr, [sp, #0x10]
0000000000026af4	ldr	x8, [x20]
0000000000026af8	ldr	x8, [x8, #0x478]
0000000000026afc	mov	x1, sp
0000000000026b00	mov	x0, x20
0000000000026b04	blr	x8
0000000000026b08	ldr	x1, [x19, #0x30]
0000000000026b0c	ldr	x8, [x20]
0000000000026b10	ldr	x8, [x8, #0x1a0]
0000000000026b14	mov	x0, x20
0000000000026b18	blr	x8
0000000000026b1c	ldr	x8, [x19, #0x18]
0000000000026b20	cbz	x8, 0x26b2c
0000000000026b24	mov	w1, #0x1
0000000000026b28	b	0x26b38
0000000000026b2c	ldrb	w8, [x19, #0x20]
0000000000026b30	cmp	w8, #0x0
0000000000026b34	cset	w1, ne
0000000000026b38	ldr	x8, [x20]
0000000000026b3c	ldr	x8, [x8, #0x10]
0000000000026b40	mov	x0, x20
0000000000026b44	blr	x8
0000000000026b48	add	x1, x19, #0x98
0000000000026b4c	mov	x0, x20
0000000000026b50	bl	__ZN8CDObject15SetDrawSettingsERKNSt3__13mapI10CDXDatumID9CDVariantNS0_4lessIS2_EENS0_9allocatorINS0_4pairIKS2_S3_EEEEEE
0000000000026b54	ldr	x8, [x19]
0000000000026b58	ldr	x8, [x8, #0x270]
0000000000026b5c	mov	x0, x19
0000000000026b60	blr	x8
0000000000026b64	ldr	x0, [sp, #0x18]
0000000000026b68	cbz	x0, 0x26b74
0000000000026b6c	str	x0, [sp, #0x20]
0000000000026b70	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000026b74	ldp	x29, x30, [sp, #0x90]
0000000000026b78	ldp	x20, x19, [sp, #0x80]
0000000000026b7c	ldp	x22, x21, [sp, #0x70]
0000000000026b80	ldp	x24, x23, [sp, #0x60]
0000000000026b84	ldp	d9, d8, [sp, #0x50]
0000000000026b88	add	sp, sp, #0xa0
0000000000026b8c	ret
0000000000026b90	b	0x26bac
0000000000026b94	b	0x26bac
0000000000026b98	b	0x26bac
0000000000026b9c	b	0x26bac
0000000000026ba0	b	0x26bac
0000000000026ba4	b	0x26bac
0000000000026ba8	b	0x26bac
0000000000026bac	mov	x19, x0
0000000000026bb0	ldr	x0, [sp, #0x18]
0000000000026bb4	cbz	x0, 0x26bc0
0000000000026bb8	str	x0, [sp, #0x20]
0000000000026bbc	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000026bc0	mov	x0, x19
0000000000026bc4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `(anonymous namespace)::CovalentBondPredictor::RemoveStrayAromaticity(ccMolecule&) const`

- **符号原名**：`__ZNK12_GLOBAL__N_121CovalentBondPredictor22RemoveStrayAromaticityER10ccMolecule` (216 行, 来自 `CoreChemistry`)

```asm
0000000000729dac	sub	sp, sp, #0x70
0000000000729db0	stp	x28, x27, [sp, #0x10]
0000000000729db4	stp	x26, x25, [sp, #0x20]
0000000000729db8	stp	x24, x23, [sp, #0x30]
0000000000729dbc	stp	x22, x21, [sp, #0x40]
0000000000729dc0	stp	x20, x19, [sp, #0x50]
0000000000729dc4	stp	x29, x30, [sp, #0x60]
0000000000729dc8	add	x29, sp, #0x60
0000000000729dcc	mov	x19, x0
0000000000729dd0	mov	w1, #0x0
0000000000729dd4	bl	__ZNK10ccMolecule11GetRingInfoEN10ccRingInfo14PerceptionTypeE
0000000000729dd8	mov	x20, x0
0000000000729ddc	ldr	w0, [x0, #0x64c]
0000000000729de0	tbz	w0, #0x1f, 0x729df0
0000000000729de4	add	x0, x20, #0x5f8
0000000000729de8	bl	__ZNK5ccSet14CountTotalBitsEv
0000000000729dec	str	w0, [x20, #0x64c]
0000000000729df0	cmp	w0, #0x1
0000000000729df4	b.lt	0x72a0e0
0000000000729df8	mov	x23, #0x0
0000000000729dfc	mov	w24, #0x1
0000000000729e00	mov	w26, #0x38
0000000000729e04	mov	w8, w0
0000000000729e08	str	x8, [sp, #0x8]
0000000000729e0c	mov	x0, x19
0000000000729e10	mov	w1, #0x0
0000000000729e14	bl	__ZNK10ccMolecule11GetRingInfoEN10ccRingInfo14PerceptionTypeE
0000000000729e18	ldr	x8, [x0, #0x420]
0000000000729e1c	ldr	x21, [x8, x23, lsl #3]
0000000000729e20	add	x20, x21, #0x58
0000000000729e24	ldr	w0, [x21, #0xac]
0000000000729e28	tbz	w0, #0x1f, 0x729e38
0000000000729e2c	mov	x0, x20
0000000000729e30	bl	__ZNK5ccSet14CountTotalBitsEv
0000000000729e34	str	w0, [x21, #0xac]
0000000000729e38	cmp	w0, #0x6
0000000000729e3c	b.gt	0x72a0d0
0000000000729e40	str	x21, [sp]
0000000000729e44	mov	x0, x20
0000000000729e48	mov	w1, #-0x1
0000000000729e4c	bl	__ZNK5ccSet7NextMemEi
0000000000729e50	cmn	w0, #0x1
0000000000729e54	b.eq	0x729f4c
0000000000729e58	mov	x21, x0
0000000000729e5c	ldr	x8, [x19]
0000000000729e60	ldr	x8, [x8, #0x1a0]
0000000000729e64	mov	x0, x19
0000000000729e68	mov	x1, x21
0000000000729e6c	blr	x8
0000000000729e70	ldpsw	x25, x22, [x0, #0x14]
0000000000729e74	mov	x0, x19
0000000000729e78	mov	w1, #0x20
0000000000729e7c	mov	w2, #0x10
0000000000729e80	mov	w3, #0x0
0000000000729e84	mov	x4, #0x0
0000000000729e88	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
0000000000729e8c	ldr	x8, [x0, #0x38]
0000000000729e90	smull	x9, w25, w26
0000000000729e94	ldr	w8, [x8, x9]
0000000000729e98	cmp	w8, #0x3
0000000000729e9c	b.gt	0x729ecc
0000000000729ea0	mov	x0, x19
0000000000729ea4	mov	w1, #0x20
0000000000729ea8	mov	w2, #0x10
0000000000729eac	mov	w3, #0x0
0000000000729eb0	mov	x4, #0x0
0000000000729eb4	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
0000000000729eb8	ldr	x8, [x0, #0x38]
0000000000729ebc	smull	x9, w22, w26
0000000000729ec0	ldr	w8, [x8, x9]
0000000000729ec4	cmp	w8, #0x4
0000000000729ec8	b.lt	0x729f34
0000000000729ecc	mov	x0, x20
0000000000729ed0	mov	w1, #-0x1
0000000000729ed4	bl	__ZNK5ccSet7NextMemEi
0000000000729ed8	cmn	w0, #0x1
0000000000729edc	b.eq	0x729f34
0000000000729ee0	mov	x22, x0
0000000000729ee4	ldr	x8, [x19]
0000000000729ee8	ldr	x8, [x8, #0x1a0]
0000000000729eec	mov	x0, x19
0000000000729ef0	mov	x1, x22
0000000000729ef4	blr	x8
0000000000729ef8	ldr	w8, [x0, #0x1c]
0000000000729efc	cmp	w8, #0x6
0000000000729f00	b.ne	0x729f1c
0000000000729f04	ldr	x8, [x19]
0000000000729f08	ldr	x8, [x8, #0x1a0]
0000000000729f0c	mov	x0, x19
0000000000729f10	mov	x1, x22
0000000000729f14	blr	x8
0000000000729f18	str	w24, [x0, #0x1c]
0000000000729f1c	mov	x0, x20
0000000000729f20	mov	x1, x22
0000000000729f24	bl	__ZNK5ccSet7NextMemEi
0000000000729f28	mov	x22, x0
0000000000729f2c	cmn	w0, #0x1
0000000000729f30	b.ne	0x729ee4
0000000000729f34	mov	x0, x20
0000000000729f38	mov	x1, x21
0000000000729f3c	bl	__ZNK5ccSet7NextMemEi
0000000000729f40	mov	x21, x0
0000000000729f44	cmn	w0, #0x1
0000000000729f48	b.ne	0x729e5c
0000000000729f4c	mov	x0, x20
0000000000729f50	mov	w1, #-0x1
0000000000729f54	bl	__ZNK5ccSet7NextMemEi
0000000000729f58	cmn	w0, #0x1
0000000000729f5c	b.eq	0x729fe4
0000000000729f60	mov	x21, x0
0000000000729f64	mov	w27, #0x0
0000000000729f68	mov	w22, #0x0
0000000000729f6c	mov	w25, #0x0
0000000000729f70	mov	w28, #0x0
0000000000729f74	ldr	x8, [x19]
0000000000729f78	ldr	x8, [x8, #0x1a0]
0000000000729f7c	mov	x0, x19
0000000000729f80	mov	x1, x21
0000000000729f84	blr	x8
0000000000729f88	ldr	w8, [x0, #0x1c]
0000000000729f8c	cmp	w8, #0x6
0000000000729f90	b.eq	0x729fac
0000000000729f94	cmp	w8, #0x2
0000000000729f98	b.eq	0x729fb4
0000000000729f9c	cmp	w8, #0x1
0000000000729fa0	b.ne	0x729fbc
0000000000729fa4	add	w22, w22, #0x1
0000000000729fa8	b	0x729fc0
0000000000729fac	add	w25, w25, #0x1
0000000000729fb0	b	0x729fc0
0000000000729fb4	add	w27, w27, #0x1
0000000000729fb8	b	0x729fc0
0000000000729fbc	mov	w28, #0x1
0000000000729fc0	mov	x0, x20
0000000000729fc4	mov	x1, x21
0000000000729fc8	bl	__ZNK5ccSet7NextMemEi
0000000000729fcc	mov	x21, x0
0000000000729fd0	cmn	w0, #0x1
0000000000729fd4	b.ne	0x729f74
0000000000729fd8	ldr	x21, [sp]
0000000000729fdc	tbz	w28, #0x0, 0x729ff4
0000000000729fe0	b	0x72a0d0
0000000000729fe4	mov	w27, #0x0
0000000000729fe8	mov	w22, #0x0
0000000000729fec	mov	w25, #0x0
0000000000729ff0	ldr	x21, [sp]
0000000000729ff4	ldr	w0, [x21, #0xac]
0000000000729ff8	tbz	w0, #0x1f, 0x72a008
0000000000729ffc	mov	x0, x20
000000000072a000	bl	__ZNK5ccSet14CountTotalBitsEv
000000000072a004	str	w0, [x21, #0xac]
000000000072a008	cmp	w25, #0x1
000000000072a00c	b.lt	0x72a0d0
000000000072a010	cmp	w25, w0
000000000072a014	b.eq	0x72a0d0
000000000072a018	mov	x0, x20
000000000072a01c	mov	w1, #-0x1
000000000072a020	bl	__ZNK5ccSet7NextMemEi
000000000072a024	mov	x21, x0
000000000072a028	cmp	w25, w27
000000000072a02c	b.lt	0x72a078
000000000072a030	cmp	w25, w22
000000000072a034	b.lt	0x72a078
000000000072a038	cmn	w21, #0x1
000000000072a03c	b.eq	0x72a0d0
000000000072a040	ldr	x8, [x19]
000000000072a044	ldr	x8, [x8, #0x1a0]
000000000072a048	mov	x0, x19
000000000072a04c	mov	x1, x21
000000000072a050	blr	x8
000000000072a054	mov	w8, #0x6
000000000072a058	str	w8, [x0, #0x1c]
000000000072a05c	mov	x0, x20
000000000072a060	mov	x1, x21
000000000072a064	bl	__ZNK5ccSet7NextMemEi
000000000072a068	mov	x21, x0
000000000072a06c	cmn	w0, #0x1
000000000072a070	b.ne	0x72a040
000000000072a074	b	0x72a0d0
000000000072a078	cmn	w21, #0x1
000000000072a07c	b.eq	0x72a0d0
000000000072a080	ldr	x8, [x19]
000000000072a084	ldr	x8, [x8, #0x1a0]
000000000072a088	mov	x0, x19
000000000072a08c	mov	x1, x21
000000000072a090	blr	x8
000000000072a094	ldr	w8, [x0, #0x1c]
000000000072a098	cmp	w8, #0x6
000000000072a09c	b.ne	0x72a0b8
000000000072a0a0	ldr	x8, [x19]
000000000072a0a4	ldr	x8, [x8, #0x1a0]
000000000072a0a8	mov	x0, x19
000000000072a0ac	mov	x1, x21
000000000072a0b0	blr	x8
000000000072a0b4	str	w24, [x0, #0x1c]
000000000072a0b8	mov	x0, x20
000000000072a0bc	mov	x1, x21
000000000072a0c0	bl	__ZNK5ccSet7NextMemEi
000000000072a0c4	mov	x21, x0
000000000072a0c8	cmn	w0, #0x1
000000000072a0cc	b.ne	0x72a080
000000000072a0d0	add	x23, x23, #0x1
000000000072a0d4	ldr	x8, [sp, #0x8]
000000000072a0d8	cmp	x23, x8
000000000072a0dc	b.ne	0x729e0c
000000000072a0e0	ldr	x8, [x19]
000000000072a0e4	ldr	x1, [x8, #0x28]
000000000072a0e8	mov	x0, x19
000000000072a0ec	ldp	x29, x30, [sp, #0x60]
000000000072a0f0	ldp	x20, x19, [sp, #0x50]
000000000072a0f4	ldp	x22, x21, [sp, #0x40]
000000000072a0f8	ldp	x24, x23, [sp, #0x30]
000000000072a0fc	ldp	x26, x25, [sp, #0x20]
000000000072a100	ldp	x28, x27, [sp, #0x10]
000000000072a104	add	sp, sp, #0x70
000000000072a108	br	x1
```

### `ccMappedStereoParity(ccMolecule const&, int, ccMolecule const&, int, std::__1::vector<int, std::__1::allocator<int>> const&)`

- **符号原名**：`__Z20ccMappedStereoParityRK10ccMoleculeiS1_iRKNSt3__16vectorIiNS2_9allocatorIiEEEE` (212 行, 来自 `CoreChemistry`)

```asm
0000000000146a28	sub	sp, sp, #0x90
0000000000146a2c	stp	x26, x25, [sp, #0x40]
0000000000146a30	stp	x24, x23, [sp, #0x50]
0000000000146a34	stp	x22, x21, [sp, #0x60]
0000000000146a38	stp	x20, x19, [sp, #0x70]
0000000000146a3c	stp	x29, x30, [sp, #0x80]
0000000000146a40	add	x29, sp, #0x80
0000000000146a44	mov	x21, x4
0000000000146a48	mov	x22, x3
0000000000146a4c	mov	x23, x2
0000000000146a50	mov	x24, x1
0000000000146a54	mov	x25, x0
0000000000146a58	adrp	x8, 2142 ; 0x9a4000
0000000000146a5c	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
0000000000146a60	ldr	x8, [x8]
0000000000146a64	str	x8, [sp, #0x38]
0000000000146a68	bl	__ZNK10ccMolecule9GetStereoEv
0000000000146a6c	tbnz	w24, #0x1f, 0x146a8c
0000000000146a70	mov	w8, w24
0000000000146a74	ldp	x9, x10, [x0, #0x8]
0000000000146a78	sub	x10, x10, x9
0000000000146a7c	cmp	x8, x10, asr #2
0000000000146a80	b.hs	0x146a8c
0000000000146a84	ldr	w8, [x9, x8, lsl #2]
0000000000146a88	cbz	w8, 0x146d24
0000000000146a8c	mov	x0, x25
0000000000146a90	mov	x1, x24
0000000000146a94	mov	w2, #0x1
0000000000146a98	bl	__Z18GetTetModelForAtomRK10ccMoleculei12ccStereoCode
0000000000146a9c	mov	x19, x0
0000000000146aa0	mov	x0, x23
0000000000146aa4	mov	x1, x22
0000000000146aa8	mov	w2, #0x1
0000000000146aac	bl	__Z18GetTetModelForAtomRK10ccMoleculei12ccStereoCode
0000000000146ab0	mov	x20, x0
0000000000146ab4	ldur	q0, [x19, #0x8]
0000000000146ab8	movi.2d	v1, #0xffffffffffffffff
0000000000146abc	cmeq.4s	v0, v0, v1
0000000000146ac0	mvn.16b	v0, v0
0000000000146ac4	xtn.4h	v0, v0
0000000000146ac8	umov.h	w8, v0[0]
0000000000146acc	umov.h	w9, v0[1]
0000000000146ad0	and	w9, w9, #0x1
0000000000146ad4	bfi	w8, w9, #1, #1
0000000000146ad8	umov.h	w9, v0[2]
0000000000146adc	and	w9, w9, #0x1
0000000000146ae0	bfi	w8, w9, #2, #1
0000000000146ae4	umov.h	w9, v0[3]
0000000000146ae8	bfi	w8, w9, #3, #29
0000000000146aec	and	w8, w8, #0xf
0000000000146af0	ldur	q2, [x0, #0x8]
0000000000146af4	fmov	d0, x8
0000000000146af8	cnt.8b	v0, v0
0000000000146afc	uaddlv.8b	h0, v0
0000000000146b00	fmov	w26, s0
0000000000146b04	sub	w8, w26, #0x3
0000000000146b08	cmp	w8, #0x2
0000000000146b0c	b.hs	0x146bfc
0000000000146b10	cmeq.4s	v0, v2, v1
0000000000146b14	mvn.16b	v0, v0
0000000000146b18	xtn.4h	v0, v0
0000000000146b1c	umov.h	w8, v0[0]
0000000000146b20	umov.h	w9, v0[1]
0000000000146b24	and	w9, w9, #0x1
0000000000146b28	bfi	w8, w9, #1, #1
0000000000146b2c	umov.h	w9, v0[2]
0000000000146b30	and	w9, w9, #0x1
0000000000146b34	bfi	w8, w9, #2, #1
0000000000146b38	umov.h	w9, v0[3]
0000000000146b3c	bfi	w8, w9, #3, #29
0000000000146b40	and	w8, w8, #0xf
0000000000146b44	fmov	d0, x8
0000000000146b48	cnt.8b	v0, v0
0000000000146b4c	uaddlv.8b	h0, v0
0000000000146b50	fmov	w24, s0
0000000000146b54	sub	w8, w24, #0x3
0000000000146b58	cmp	w8, #0x2
0000000000146b5c	b.hs	0x146c3c
0000000000146b60	mov	x9, #0x0
0000000000146b64	mov	w8, #0x0
0000000000146b68	ldr	x10, [x21]
0000000000146b6c	add	x12, x19, #0x8
0000000000146b70	mov	w13, #-0x1
0000000000146b74	add	x14, sp, #0x20
0000000000146b78	mov	x15, #0x3fffffffc
0000000000146b7c	mov	w11, #-0x1
0000000000146b80	add	x16, x20, x9, lsl #2
0000000000146b84	ldrsw	x16, [x16, #0x8]
0000000000146b88	cmn	w16, #0x1
0000000000146b8c	b.eq	0x146bc0
0000000000146b90	ldr	w16, [x10, x16, lsl #2]
0000000000146b94	str	w16, [x14, x9, lsl #2]
0000000000146b98	cmn	w16, #0x1
0000000000146b9c	b.eq	0x146bd0
0000000000146ba0	mov	x17, #0x0
0000000000146ba4	ldr	w0, [x12, x17]
0000000000146ba8	cmp	w0, w16
0000000000146bac	b.eq	0x146bc8
0000000000146bb0	add	x17, x17, #0x4
0000000000146bb4	cmp	x17, #0x10
0000000000146bb8	b.ne	0x146ba4
0000000000146bbc	b	0x146bd0
0000000000146bc0	str	w13, [x14, x9, lsl #2]
0000000000146bc4	b	0x146bdc
0000000000146bc8	cmp	x17, x15
0000000000146bcc	b.ne	0x146bdc
0000000000146bd0	add	w8, w8, #0x1
0000000000146bd4	str	wzr, [x14, x9, lsl #2]
0000000000146bd8	mov	x11, x9
0000000000146bdc	add	x9, x9, #0x1
0000000000146be0	cmp	x9, #0x4
0000000000146be4	b.ne	0x146b80
0000000000146be8	cmp	w8, #0x1
0000000000146bec	b.le	0x146ccc
0000000000146bf0	mov	w21, #0x0
0000000000146bf4	cbnz	x20, 0x146c70
0000000000146bf8	b	0x146c80
0000000000146bfc	str	q2, [sp]
0000000000146c00	mov	x0, x25
0000000000146c04	bl	__ZNK10ccMolecule18GetGraphicalStereoEv
0000000000146c08	tbnz	w24, #0x1f, 0x146c6c
0000000000146c0c	mov	w8, w24
0000000000146c10	ldp	x9, x10, [x0, #0x20]
0000000000146c14	sub	x10, x10, x9
0000000000146c18	cmp	x8, x10, asr #2
0000000000146c1c	b.hs	0x146c6c
0000000000146c20	ldr	w8, [x9, x8, lsl #2]
0000000000146c24	and	w8, w8, #0xfffffffe
0000000000146c28	cmp	w8, #0x6
0000000000146c2c	movi.2d	v1, #0xffffffffffffffff
0000000000146c30	ldr	q2, [sp]
0000000000146c34	b.eq	0x146b10
0000000000146c38	b	0x146c6c
0000000000146c3c	mov	x0, x23
0000000000146c40	bl	__ZNK10ccMolecule18GetGraphicalStereoEv
0000000000146c44	tbnz	w22, #0x1f, 0x146c6c
0000000000146c48	mov	w8, w22
0000000000146c4c	ldp	x9, x10, [x0, #0x20]
0000000000146c50	sub	x10, x10, x9
0000000000146c54	cmp	x8, x10, asr #2
0000000000146c58	b.hs	0x146c6c
0000000000146c5c	ldr	w8, [x9, x8, lsl #2]
0000000000146c60	and	w8, w8, #0xfffffffe
0000000000146c64	cmp	w8, #0x6
0000000000146c68	b.eq	0x146b60
0000000000146c6c	mov	w21, #0x0
0000000000146c70	ldr	x8, [x20]
0000000000146c74	ldr	x8, [x8, #0x8]
0000000000146c78	mov	x0, x20
0000000000146c7c	blr	x8
0000000000146c80	cbz	x19, 0x146c94
0000000000146c84	ldr	x8, [x19]
0000000000146c88	ldr	x8, [x8, #0x8]
0000000000146c8c	mov	x0, x19
0000000000146c90	blr	x8
0000000000146c94	ldr	x8, [sp, #0x38]
0000000000146c98	adrp	x9, 2142 ; 0x9a4000
0000000000146c9c	ldr	x9, [x9, #0xc18] ; literal pool symbol address: ___stack_chk_guard
0000000000146ca0	ldr	x9, [x9]
0000000000146ca4	cmp	x9, x8
0000000000146ca8	b.ne	0x146d2c
0000000000146cac	mov	x0, x21
0000000000146cb0	ldp	x29, x30, [sp, #0x80]
0000000000146cb4	ldp	x20, x19, [sp, #0x70]
0000000000146cb8	ldp	x22, x21, [sp, #0x60]
0000000000146cbc	ldp	x24, x23, [sp, #0x50]
0000000000146cc0	ldp	x26, x25, [sp, #0x40]
0000000000146cc4	add	sp, sp, #0x90
0000000000146cc8	ret
0000000000146ccc	b.ne	0x146cf8
0000000000146cd0	and	w8, w24, #0xf
0000000000146cd4	and	w9, w26, #0xf
0000000000146cd8	cmp	w8, w9
0000000000146cdc	b.ne	0x146bf0
0000000000146ce0	ldur	q0, [x19, #0x8]
0000000000146ce4	ldr	q1, [sp, #0x20]
0000000000146ce8	sub.4s	v0, v0, v1
0000000000146cec	addv.4s	s0, v0
0000000000146cf0	add	x8, sp, #0x20
0000000000146cf4	str	s0, [x8, w11, sxtw #2]
0000000000146cf8	ldr	q0, [sp, #0x20]
0000000000146cfc	stur	q0, [x19, #0x8]
0000000000146d00	ldr	x8, [x19]
0000000000146d04	ldr	x8, [x8, #0x20]
0000000000146d08	mov	x0, x19
0000000000146d0c	blr	x8
0000000000146d10	ldr	w8, [x19, #0x20]
0000000000146d14	cmp	w8, #0x1
0000000000146d18	csinv	w21, w8, wzr, eq
0000000000146d1c	cbnz	x20, 0x146c70
0000000000146d20	b	0x146c80
0000000000146d24	mov	w21, #0x0
0000000000146d28	b	0x146c94
0000000000146d2c	bl	0x8893a0 ; symbol stub for: ___stack_chk_fail
0000000000146d30	mov	x21, x0
0000000000146d34	cbnz	x20, 0x146d44
0000000000146d38	b	0x146d60
0000000000146d3c	b	0x146d40
0000000000146d40	mov	x21, x0
0000000000146d44	ldr	x8, [x20]
0000000000146d48	ldr	x8, [x8, #0x8]
0000000000146d4c	mov	x0, x20
0000000000146d50	blr	x8
0000000000146d54	b	0x146d60
0000000000146d58	mov	x21, x0
0000000000146d5c	cbz	x19, 0x146d70
0000000000146d60	ldr	x8, [x19]
0000000000146d64	ldr	x8, [x8, #0x8]
0000000000146d68	mov	x0, x19
0000000000146d6c	blr	x8
0000000000146d70	mov	x0, x21
0000000000146d74	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

