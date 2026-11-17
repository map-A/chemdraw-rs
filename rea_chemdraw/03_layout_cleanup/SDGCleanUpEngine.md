# 全局排版与 CleanUp 2D 生成引擎：`SDGCleanUpEngine`

- **排版与坐标生成核心函数总数**：405

## 1. 函数列表

| 函数签名 (Signature) | 来源模块 | 指令数 | 复杂度 |
| :--- | :--- | :--- | :--- |
| `CleanArrayOfDynamicCommands(std::__1::vector<ToolbarContext::DynamicCommandDefinition, std::__1::allocator<ToolbarContext::DynamicCommandDefinition>>&)` | `ChemDrawBase` | 32 | Medium |
| `CleanArrayOfCommands(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | `ChemDrawBase` | 9 | Medium |
| `CleanupCharges(CDObjectSet<CDSymbol>, ChargeEffects const&)` | `ChemDrawBase` | 147 | Complex |
| `CleanupPostProcessing(CdSelection const&, bool)` | `ChemDrawBase` | 77 | Complex |
| `CleanUp(CdSelection const&, CDObjectSet<CDObject> const&, unsigned int, bool, std::__1::map<CDAtom*, int, std::__1::less<CDAtom*>, std::__1::allocator<std::__1::pair<CDAtom* const, int>>> const*, std::__1::map<CDBond*, int, std::__1::less<CDBond*>, std::__1::allocator<std::__1::pair<CDBond* const, int>>> const*, bool)` | `ChemDrawBase` | 1191 | Complex |
| `PasteAddABT(Page*, AtomBondTable const&, CDAtom*, CDObjectSet<CDObject>*, CDAtom**, bool)` | `ChemDrawBase` | 1324 | Complex |
| `__GLOBAL__sub_I_ObjectCleanUp.cpp` | `ChemDrawBase` | 148 | Complex |
| `__GLOBAL__sub_I_BetterSequenceCleaner.cpp` | `ChemDrawBase` | 220 | Complex |
| `__GLOBAL__sub_I_LegacySequenceCleaner.cpp` | `ChemDrawBase` | 18 | Medium |
| `GetAtomGeometryFromCcMolecule(std::__1::vector<CDBond const*, std::__1::allocator<CDBond const*>>&, CDXAtomGeometry&, ccMolecule const&, DerivedAtomBondTable const&, int&)` | `ChemDrawBase` | 280 | Complex |
| `GetAtomGeometry(int, ccMolecule const&, std::__1::vector<short, std::__1::allocator<short>>&)` | `ChemDrawBase` | 111 | Complex |
| `GetCanonicalCode(Page*, CDObjectSet<CDObject> const&, ccCanonicalCode&, ccMolecule&)` | `ChemDrawBase` | 91 | Complex |
| `GetAtomBondTableForDocument(CDXDocument const&)` | `ChemDrawBase` | 91 | Complex |
| `__GLOBAL__sub_I_AtomBondTable2.cpp` | `ChemDrawBase` | 18 | Medium |
| `(anonymous namespace)::TransmitAtomNumbersByFragment(CdSelection const&, ccMolecule const&, csFeatureThrottle&)` | `ChemDrawBase` | 126 | Complex |
| `(anonymous namespace)::TransmitAtomNumbers(CdSelection const&, ccMolecule const&, std::__1::vector<int, std::__1::allocator<int>> const&)` | `ChemDrawBase` | 114 | Complex |
| `__GLOBAL__sub_I_ExpandedRNABaseCleaner.cpp` | `ChemDrawBase` | 18 | Medium |
| `sCleanup(flcLicensing**, char**, flcError**)` | `ChemDrawBase` | 63 | Complex |
| `__GLOBAL__sub_I_RNAHairpinCleaner.cpp` | `ChemDrawBase` | 18 | Medium |
| `(anonymous namespace)::CleanUp(CDAtom&)` | `ChemDrawBase` | 43 | Complex |
| `CleanUpSequence(CdSelection const&)` | `ChemDrawBase` | 22 | Medium |
| `__GLOBAL__sub_I_ObjectCleanupHandler.cpp` | `ChemDrawBase` | 18 | Medium |
| `Parse__TestShortCut(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, AtomBondTable const**, unsigned long)` | `ChemDrawBase` | 116 | Complex |
| `CleanedName(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | `ChemDrawBase` | 98 | Complex |
| `void DeleteAndNull<DerivedAtomBondTable>(DerivedAtomBondTable*&)` | `ChemDrawBase` | 37 | Complex |
| `AbtToCc_Bond(BondTabEntry const&, ccBond&, SdgStyles*, int)` | `ChemDrawBase` | 115 | Complex |
| `CcToAbt_Bond(ccBond const&, BondTabEntry&, SdgStyles*, int, BondTabEntry const*)` | `ChemDrawBase` | 170 | Complex |
| `Abt2ccMol(AtomBondTable const&, ccMolecule&, SdgStyles*, bool)` | `ChemDrawBase` | 354 | Complex |
| `CcMol2Abt(ccMolecule const&, AtomBondTable&, SdgStyles*, bool, double const&)` | `ChemDrawBase` | 237 | Complex |
| `SDGCleanUp(DerivedAtomBondTable&, unsigned int, std::__1::set<int, std::__1::less<int>, std::__1::allocator<int>> const*, std::__1::set<int, std::__1::less<int>, std::__1::allocator<int>> const*, short, short, std::__1::map<int, int, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, int>>>*, std::__1::map<int, int, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, int>>>*, sdgException*)` | `ChemDrawBase` | 215 | Complex |
| `(anonymous namespace)::CleanupCallback(ccMolecule const*, unsigned int, ccSet const*, ccSet const*, double const&, csTimeout_Base*)` | `ChemDrawBase` | 78 | Complex |
| `WriteCDXAtomBondTable(Page*, CDAtom const*, DerivedAtomBondTable const&, int&)` | `ChemDrawBase` | 1113 | Complex |
| `RegCodeClean(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | `ChemDrawBase` | 112 | Complex |
| `(anonymous namespace)::CleanupPathList(std::__1::vector<CwFile, std::__1::allocator<CwFile>>&)` | `ChemDrawBase` | 71 | Complex |
| `(anonymous namespace)::MarkPseudoStereo(ccSet const&, DerivedAtomBondTable const&)` | `ChemDrawBase` | 80 | Complex |
| `__GLOBAL__sub_I_SequenceCleaner.cpp` | `ChemDrawBase` | 18 | Medium |
| `_Fax3Cleanup` | `ChemDrawBase` | 25 | Medium |
| `_ZIPCleanup` | `ChemDrawBase` | 18 | Medium |
| `DekekIfNecessary(LigandNode*, std::__1::vector<StereoObj, std::__1::allocator<StereoObj>> const&, std::__1::unique_ptr<ccMolecule, std::__1::default_delete<ccMolecule>>*, std::__1::unique_ptr<std::__1::vector<StereoObj, std::__1::allocator<StereoObj>>, std::__1::default_delete<std::__1::vector<StereoObj, std::__1::allocator<StereoObj>>>>*)` | `CoreChemistry` | 96 | Complex |
| `CleanIfNecessary(LigandNode*, int)` | `CoreChemistry` | 259 | Complex |
| `ccMakeDistanceMatrix(ccMolecule const&, ccMatrix&)` | `CoreChemistry` | 139 | Complex |
| `ccDumpTopologicalIndices(ccMolecule const&, int, std::__1::vector<int, std::__1::allocator<int>> const*)` | `CoreChemistry` | 991 | Complex |
| `void std::__1::__tree<std::__1::__value_type<ccMolecule*, ccSet>, std::__1::__map_value_compare<ccMolecule*, std::__1::__value_type<ccMolecule*, ccSet>, std::__1::less<ccMolecule*>, true>, std::__1::allocator<std::__1::__value_type<ccMolecule*, ccSet>>>::__assign_multi<std::__1::__tree_const_iterator<std::__1::__value_type<ccMolecule*, ccSet>, std::__1::__tree_node<std::__1::__value_type<ccMolecule*, ccSet>, void*>*, long>>(std::__1::__tree_const_iterator<std::__1::__value_type<ccMolecule*, ccSet>, std::__1::__tree_node<std::__1::__value_type<ccMolecule*, ccSet>, void*>*, long>, std::__1::__tree_const_iterator<std::__1::__value_type<ccMolecule*, ccSet>, std::__1::__tree_node<std::__1::__value_type<ccMolecule*, ccSet>, void*>*, long>)` | `CoreChemistry` | 96 | Complex |
| `void std::__1::__stable_sort<std::__1::_ClassicAlgPolicy, sortByDescendingBondCount&, std::__1::__wrap_iter<ccMolecule const**>>(std::__1::__wrap_iter<ccMolecule const**>, std::__1::__wrap_iter<ccMolecule const**>, sortByDescendingBondCount&, std::__1::iterator_traits<std::__1::__wrap_iter<ccMolecule const**>>::difference_type, std::__1::iterator_traits<std::__1::__wrap_iter<ccMolecule const**>>::value_type*, long)` | `CoreChemistry` | 105 | Complex |
| `void std::__1::__insertion_sort[abi:ue170006]<std::__1::_ClassicAlgPolicy, sortByDescendingBondCount&, std::__1::__wrap_iter<ccMolecule const**>>(std::__1::__wrap_iter<ccMolecule const**>, std::__1::__wrap_iter<ccMolecule const**>, sortByDescendingBondCount&)` | `CoreChemistry` | 62 | Complex |
| `void std::__1::__stable_sort_move<std::__1::_ClassicAlgPolicy, sortByDescendingBondCount&, std::__1::__wrap_iter<ccMolecule const**>>(std::__1::__wrap_iter<ccMolecule const**>, std::__1::__wrap_iter<ccMolecule const**>, sortByDescendingBondCount&, std::__1::iterator_traits<std::__1::__wrap_iter<ccMolecule const**>>::difference_type, std::__1::iterator_traits<std::__1::__wrap_iter<ccMolecule const**>>::value_type*)` | `CoreChemistry` | 85 | Complex |
| `void std::__1::__merge_move_assign[abi:ue170006]<std::__1::_ClassicAlgPolicy, sortByDescendingBondCount&, ccMolecule const**, ccMolecule const**, std::__1::__wrap_iter<ccMolecule const**>>(ccMolecule const**, ccMolecule const**, ccMolecule const**, ccMolecule const**, std::__1::__wrap_iter<ccMolecule const**>, sortByDescendingBondCount&)` | `CoreChemistry` | 54 | Complex |
| `void std::__1::__inplace_merge<std::__1::_ClassicAlgPolicy, sortByDescendingBondCount&, std::__1::__wrap_iter<ccMolecule const**>>(std::__1::__wrap_iter<ccMolecule const**>, std::__1::__wrap_iter<ccMolecule const**>, std::__1::__wrap_iter<ccMolecule const**>, sortByDescendingBondCount&, std::__1::iterator_traits<std::__1::__wrap_iter<ccMolecule const**>>::difference_type, std::__1::iterator_traits<std::__1::__wrap_iter<ccMolecule const**>>::difference_type, std::__1::iterator_traits<std::__1::__wrap_iter<ccMolecule const**>>::value_type*, long)` | `CoreChemistry` | 143 | Complex |
| `void std::__1::__insertion_sort_move[abi:ue170006]<std::__1::_ClassicAlgPolicy, sortByDescendingBondCount&, std::__1::__wrap_iter<ccMolecule const**>>(std::__1::__wrap_iter<ccMolecule const**>, std::__1::__wrap_iter<ccMolecule const**>, std::__1::iterator_traits<std::__1::__wrap_iter<ccMolecule const**>>::value_type*, sortByDescendingBondCount&)` | `CoreChemistry` | 68 | Complex |
| `void std::__1::__merge_move_construct[abi:ue170006]<std::__1::_ClassicAlgPolicy, sortByDescendingBondCount&, std::__1::__wrap_iter<ccMolecule const**>, std::__1::__wrap_iter<ccMolecule const**>>(std::__1::__wrap_iter<ccMolecule const**>, std::__1::__wrap_iter<ccMolecule const**>, std::__1::__wrap_iter<ccMolecule const**>, std::__1::__wrap_iter<ccMolecule const**>, std::__1::iterator_traits<std::__1::__wrap_iter<ccMolecule const**>>::value_type*, sortByDescendingBondCount&)` | `CoreChemistry` | 54 | Complex |
| `void std::__1::__buffered_inplace_merge[abi:ue170006]<std::__1::_ClassicAlgPolicy, sortByDescendingBondCount&, std::__1::__wrap_iter<ccMolecule const**>>(std::__1::__wrap_iter<ccMolecule const**>, std::__1::__wrap_iter<ccMolecule const**>, std::__1::__wrap_iter<ccMolecule const**>, sortByDescendingBondCount&, std::__1::iterator_traits<std::__1::__wrap_iter<ccMolecule const**>>::difference_type, std::__1::iterator_traits<std::__1::__wrap_iter<ccMolecule const**>>::difference_type, std::__1::iterator_traits<std::__1::__wrap_iter<ccMolecule const**>>::value_type*)` | `CoreChemistry` | 48 | Complex |
| `void std::__1::__half_inplace_merge[abi:ue170006]<std::__1::_ClassicAlgPolicy, sortByDescendingBondCount&, ccMolecule const**, ccMolecule const**, std::__1::__wrap_iter<ccMolecule const**>, std::__1::__wrap_iter<ccMolecule const**>, std::__1::__wrap_iter<ccMolecule const**>>(ccMolecule const**, ccMolecule const**, std::__1::__wrap_iter<ccMolecule const**>, std::__1::__wrap_iter<ccMolecule const**>, std::__1::__wrap_iter<ccMolecule const**>, sortByDescendingBondCount&)` | `CoreChemistry` | 48 | Complex |
| `void std::__1::__half_inplace_merge[abi:ue170006]<std::__1::_ClassicAlgPolicy, std::__1::__invert<sortByDescendingBondCount&>, std::__1::reverse_iterator<ccMolecule const**>, std::__1::reverse_iterator<ccMolecule const**>, std::__1::reverse_iterator<std::__1::__wrap_iter<ccMolecule const**>>, std::__1::reverse_iterator<std::__1::__wrap_iter<ccMolecule const**>>, std::__1::reverse_iterator<std::__1::__wrap_iter<ccMolecule const**>>>(std::__1::reverse_iterator<ccMolecule const**>, std::__1::reverse_iterator<ccMolecule const**>, std::__1::reverse_iterator<std::__1::__wrap_iter<ccMolecule const**>>, std::__1::reverse_iterator<std::__1::__wrap_iter<ccMolecule const**>>, std::__1::reverse_iterator<std::__1::__wrap_iter<ccMolecule const**>>, std::__1::__invert<sortByDescendingBondCount&>&&)` | `CoreChemistry` | 53 | Complex |
| `ccsiGenerateScreen(ccMoleculeOrReaction const&, mstFileType, bool, bool, bool, unsigned short)` | `CoreChemistry` | 80 | Complex |
| `ccsiGenerateScreen(ccMoleculeOrReaction const&, ccsiSearchPrefs const&)` | `CoreChemistry` | 121 | Complex |
| `ExciseStoichiometry(std::__1::vector<ccMoleculeProperty*, std::__1::allocator<ccMoleculeProperty*>>&)` | `CoreChemistry` | 70 | Complex |
| `SortMoleculeProperties(std::__1::vector<ccMoleculeProperty*, std::__1::allocator<ccMoleculeProperty*>>&)` | `CoreChemistry` | 32 | Medium |
| `MoleculePropertiesMatchByAtom(int, std::__1::vector<ccMoleculeProperty*, std::__1::allocator<ccMoleculeProperty*>> const&, int, std::__1::vector<ccMoleculeProperty*, std::__1::allocator<ccMoleculeProperty*>> const&, bool, bool)` | `CoreChemistry` | 187 | Complex |
| `(anonymous namespace)::BracketPropertiesMatch(int, std::__1::vector<ccMoleculeProperty*, std::__1::allocator<ccMoleculeProperty*>> const&, int, std::__1::vector<ccMoleculeProperty*, std::__1::allocator<ccMoleculeProperty*>> const&, bool, bool, bool&, bool&)` | `CoreChemistry` | 168 | Complex |
| `UserStereoMatchByAtom(int, std::__1::vector<ccMoleculeProperty*, std::__1::allocator<ccMoleculeProperty*>> const&, int, std::__1::vector<ccMoleculeProperty*, std::__1::allocator<ccMoleculeProperty*>> const&)` | `CoreChemistry` | 158 | Complex |
| `UserStereoMatchByBond(int, std::__1::vector<ccMoleculeProperty*, std::__1::allocator<ccMoleculeProperty*>> const&, int, std::__1::vector<ccMoleculeProperty*, std::__1::allocator<ccMoleculeProperty*>> const&)` | `CoreChemistry` | 158 | Complex |
| `void std::__1::__introsort<std::__1::_ClassicAlgPolicy, MoleculePropertyCompare&, ccMoleculeProperty**, false>(ccMoleculeProperty**, ccMoleculeProperty**, MoleculePropertyCompare&, std::__1::iterator_traits<ccMoleculeProperty**>::difference_type, bool)` | `CoreChemistry` | 206 | Complex |
| `void std::__1::__insertion_sort[abi:ue170006]<std::__1::_ClassicAlgPolicy, MoleculePropertyCompare&, ccMoleculeProperty**>(ccMoleculeProperty**, ccMoleculeProperty**, MoleculePropertyCompare&)` | `CoreChemistry` | 43 | Complex |
| `void std::__1::__insertion_sort_unguarded[abi:ue170006]<std::__1::_ClassicAlgPolicy, MoleculePropertyCompare&, ccMoleculeProperty**>(ccMoleculeProperty**, ccMoleculeProperty**, MoleculePropertyCompare&)` | `CoreChemistry` | 30 | Medium |
| `unsigned int std::__1::__sort3[abi:ue170006]<std::__1::_ClassicAlgPolicy, MoleculePropertyCompare&, ccMoleculeProperty**>(ccMoleculeProperty**, ccMoleculeProperty**, ccMoleculeProperty**, MoleculePropertyCompare&)` | `CoreChemistry` | 52 | Complex |
| `ccMoleculeProperty** std::__1::__partition_with_equals_on_left[abi:ue170006]<std::__1::_ClassicAlgPolicy, ccMoleculeProperty**, MoleculePropertyCompare&>(ccMoleculeProperty**, ccMoleculeProperty**, MoleculePropertyCompare&)` | `CoreChemistry` | 60 | Complex |
| `bool std::__1::__insertion_sort_incomplete[abi:ue170006]<std::__1::_ClassicAlgPolicy, MoleculePropertyCompare&, ccMoleculeProperty**>(ccMoleculeProperty**, ccMoleculeProperty**, MoleculePropertyCompare&)` | `CoreChemistry` | 101 | Complex |
| `void std::__1::__sort4[abi:ue170006]<std::__1::_ClassicAlgPolicy, MoleculePropertyCompare&, ccMoleculeProperty**>(ccMoleculeProperty**, ccMoleculeProperty**, ccMoleculeProperty**, ccMoleculeProperty**, MoleculePropertyCompare&)` | `CoreChemistry` | 38 | Complex |
| `void std::__1::__sort5[abi:ue170006]<std::__1::_ClassicAlgPolicy, MoleculePropertyCompare&, ccMoleculeProperty**>(ccMoleculeProperty**, ccMoleculeProperty**, ccMoleculeProperty**, ccMoleculeProperty**, ccMoleculeProperty**, MoleculePropertyCompare&)` | `CoreChemistry` | 49 | Complex |
| `ccMoleculeProperty** std::__1::__partial_sort_impl[abi:ue170006]<std::__1::_ClassicAlgPolicy, MoleculePropertyCompare&, ccMoleculeProperty**, ccMoleculeProperty**>(ccMoleculeProperty**, ccMoleculeProperty**, ccMoleculeProperty**, MoleculePropertyCompare&)` | `CoreChemistry` | 84 | Complex |
| `void std::__1::__sift_down[abi:ue170006]<std::__1::_ClassicAlgPolicy, MoleculePropertyCompare&, ccMoleculeProperty**>(ccMoleculeProperty**, MoleculePropertyCompare&, std::__1::iterator_traits<ccMoleculeProperty**>::difference_type, ccMoleculeProperty**)` | `CoreChemistry` | 67 | Complex |
| `ccMoleculeProperty** std::__1::__floyd_sift_down[abi:ue170006]<std::__1::_ClassicAlgPolicy, MoleculePropertyCompare&, ccMoleculeProperty**>(ccMoleculeProperty**, MoleculePropertyCompare&, std::__1::iterator_traits<ccMoleculeProperty**>::difference_type)` | `CoreChemistry` | 42 | Complex |
| `void std::__1::__sift_up[abi:ue170006]<std::__1::_ClassicAlgPolicy, MoleculePropertyCompare&, ccMoleculeProperty**>(ccMoleculeProperty**, ccMoleculeProperty**, MoleculePropertyCompare&, std::__1::iterator_traits<ccMoleculeProperty**>::difference_type)` | `CoreChemistry` | 34 | Complex |
| `void csEraseMapOfPointers<std::__1::map<ccMolecule const*, cSerCtiOut::FromMol*, std::__1::less<ccMolecule const*>, std::__1::allocator<std::__1::pair<ccMolecule const* const, cSerCtiOut::FromMol*>>>>(std::__1::map<ccMolecule const*, cSerCtiOut::FromMol*, std::__1::less<ccMolecule const*>, std::__1::allocator<std::__1::pair<ccMolecule const* const, cSerCtiOut::FromMol*>>>&)` | `CoreChemistry` | 37 | Complex |
| `ccCCW_Ring(ccMolecule const&, int, std::__1::vector<int, std::__1::allocator<int>>&, ccAtomOrBondEnum, cs::CW_Sense)` | `CoreChemistry` | 332 | Complex |
| `ccCCW_Ring(ccMolecule const&, int, int*, ccAtomOrBondEnum, cs::CW_Sense)` | `CoreChemistry` | 37 | Complex |
| `ccCCW_Ring(ccMolecule const&, int, std::__1::vector<ccPoint2D, std::__1::allocator<ccPoint2D>>&, cs::CW_Sense)` | `CoreChemistry` | 55 | Complex |
| `ccMakeCanonicalAtomTypes(ccMolecule const&, std::__1::vector<long, std::__1::allocator<long>>*, std::__1::vector<long, std::__1::allocator<long>>*)` | `CoreChemistry` | 64 | Complex |
| `ccCreateAtomCodes_32(ccMolecule const&, unsigned int, std::__1::vector<unsigned int, std::__1::allocator<unsigned int>>&, ccSet const*, ccSet const*, unsigned short)` | `CoreChemistry` | 309 | Complex |
| `ccCreateBondCodes_8(ccMolecule const&, std::__1::vector<unsigned char, std::__1::allocator<unsigned char>>&, unsigned int, ccBondCodeOption, ccSet const*, unsigned short)` | `CoreChemistry` | 115 | Complex |
| `ccMakeBondOrderMask(ccMolecule const&, int, unsigned int, ccBondCodeOption, unsigned short)` | `CoreChemistry` | 40 | Complex |
| `(anonymous namespace)::UnmarkBonds(ccMolecule&)` | `CoreChemistry` | 28 | Medium |
| `(anonymous namespace)::DoReverseABASMatch(ccReaction const*, std::__1::vector<ccMolecule const*, std::__1::allocator<ccMolecule const*>>&, std::__1::vector<ccMolecule*, std::__1::allocator<ccMolecule*>>&, ccMolecule const&, std::__1::vector<int, std::__1::allocator<int>> const&, bool, int, std::__1::map<ccComponentAtom, std::__1::set<ccComponentAtom, std::__1::less<ccComponentAtom>, std::__1::allocator<ccComponentAtom>>, std::__1::less<ccComponentAtom>, std::__1::allocator<std::__1::pair<ccComponentAtom const, std::__1::set<ccComponentAtom, std::__1::less<ccComponentAtom>, std::__1::allocator<ccComponentAtom>>>>> const&)` | `CoreChemistry` | 3132 | Complex |
| `WriteCDXML(ccMoleculeOrReaction const*, bool)` | `CoreChemistry` | 1 | Trivial |
| `(anonymous namespace)::collectTextRepresentations(std::__1::vector<ccMolecule*, std::__1::allocator<ccMolecule*>> const&)` | `CoreChemistry` | 147 | Complex |
| `void std::__1::vector<ccMolecule*, std::__1::allocator<ccMolecule*>>::__init_with_size[abi:ue170006]<ccMolecule**, ccMolecule**>(ccMolecule**, ccMolecule**, unsigned long)` | `CoreChemistry` | 30 | Medium |
| `(anonymous namespace)::cleanupFrag(ccMolecule*, double, ccSet*, int, int)` | `CoreChemistry` | 74 | Complex |
| `void std::__1::__introsort<std::__1::_ClassicAlgPolicy, sortByDescendingBondCount&, ccMolecule**, false>(ccMolecule**, ccMolecule**, sortByDescendingBondCount&, std::__1::iterator_traits<ccMolecule**>::difference_type, bool)` | `CoreChemistry` | 222 | Complex |
| `void std::__1::__insertion_sort[abi:ue170006]<std::__1::_ClassicAlgPolicy, sortByDescendingBondCount&, ccMolecule**>(ccMolecule**, ccMolecule**, sortByDescendingBondCount&)` | `CoreChemistry` | 61 | Complex |
| `void std::__1::__insertion_sort_unguarded[abi:ue170006]<std::__1::_ClassicAlgPolicy, sortByDescendingBondCount&, ccMolecule**>(ccMolecule**, ccMolecule**, sortByDescendingBondCount&)` | `CoreChemistry` | 48 | Complex |
| `unsigned int std::__1::__sort3[abi:ue170006]<std::__1::_ClassicAlgPolicy, sortByDescendingBondCount&, ccMolecule**>(ccMolecule**, ccMolecule**, ccMolecule**, sortByDescendingBondCount&)` | `CoreChemistry` | 91 | Complex |
| `ccMolecule** std::__1::__partition_with_equals_on_left[abi:ue170006]<std::__1::_ClassicAlgPolicy, ccMolecule**, sortByDescendingBondCount&>(ccMolecule**, ccMolecule**, sortByDescendingBondCount&)` | `CoreChemistry` | 110 | Complex |
| `bool std::__1::__insertion_sort_incomplete[abi:ue170006]<std::__1::_ClassicAlgPolicy, sortByDescendingBondCount&, ccMolecule**>(ccMolecule**, ccMolecule**, sortByDescendingBondCount&)` | `CoreChemistry` | 127 | Complex |
| `void std::__1::__sort4[abi:ue170006]<std::__1::_ClassicAlgPolicy, sortByDescendingBondCount&, ccMolecule**>(ccMolecule**, ccMolecule**, ccMolecule**, ccMolecule**, sortByDescendingBondCount&)` | `CoreChemistry` | 64 | Complex |
| `void std::__1::__sort5[abi:ue170006]<std::__1::_ClassicAlgPolicy, sortByDescendingBondCount&, ccMolecule**>(ccMolecule**, ccMolecule**, ccMolecule**, ccMolecule**, ccMolecule**, sortByDescendingBondCount&)` | `CoreChemistry` | 83 | Complex |
| `ccMolecule** std::__1::__partial_sort_impl[abi:ue170006]<std::__1::_ClassicAlgPolicy, sortByDescendingBondCount&, ccMolecule**, ccMolecule**>(ccMolecule**, ccMolecule**, ccMolecule**, sortByDescendingBondCount&)` | `CoreChemistry` | 94 | Complex |
| `void std::__1::__sift_down[abi:ue170006]<std::__1::_ClassicAlgPolicy, sortByDescendingBondCount&, ccMolecule**>(ccMolecule**, sortByDescendingBondCount&, std::__1::iterator_traits<ccMolecule**>::difference_type, ccMolecule**)` | `CoreChemistry` | 106 | Complex |
| `ccMolecule** std::__1::__floyd_sift_down[abi:ue170006]<std::__1::_ClassicAlgPolicy, sortByDescendingBondCount&, ccMolecule**>(ccMolecule**, sortByDescendingBondCount&, std::__1::iterator_traits<ccMolecule**>::difference_type)` | `CoreChemistry` | 51 | Complex |
| `void std::__1::__sift_up[abi:ue170006]<std::__1::_ClassicAlgPolicy, sortByDescendingBondCount&, ccMolecule**>(ccMolecule**, ccMolecule**, sortByDescendingBondCount&, std::__1::iterator_traits<ccMolecule**>::difference_type)` | `CoreChemistry` | 51 | Complex |
| `void std::__1::set<ccMolecule const*, std::__1::less<ccMolecule const*>, std::__1::allocator<ccMolecule const*>>::insert[abi:ue170006]<std::__1::__tree_const_iterator<ccMolecule const*, std::__1::__tree_node<ccMolecule const*, void*>*, long>>(std::__1::__tree_const_iterator<ccMolecule const*, std::__1::__tree_node<ccMolecule const*, void*>*, long>, std::__1::__tree_const_iterator<ccMolecule const*, std::__1::__tree_node<ccMolecule const*, void*>*, long>)` | `CoreChemistry` | 33 | Complex |
| `(anonymous namespace)::FixSRUBracketsForSearchByTransformingToUnspecified(ccMoleculeProperty&)` | `CoreChemistry` | 37 | Complex |
| `StructureToName_GetName(ccMolecule const&, csFeatureThrottle&)` | `CoreChemistry` | 26 | Medium |
| `StructureToName_GetNameAndNumbering(ccMolecule&, csFeatureThrottle&)` | `CoreChemistry` | 539 | Complex |
| `(anonymous namespace)::HasAtLeastOneDoubleBond(ccMolecule const&, ccSet const&)` | `CoreChemistry` | 56 | Complex |
| `(anonymous namespace)::HasAllWildcardBondsInAFiveOrSixMemberedRing(ccMolecule const&, ccSet const&)` | `CoreChemistry` | 102 | Complex |
| `FindAromaticOrAntiaromaticSystems(ccMolecule const&, ccSet&, bool, ccSet const&)` | `CoreChemistry` | 62 | Complex |
| `ccCountHydrogens(ccMolecule const&, std::__1::vector<int, std::__1::allocator<int>>&, std::__1::vector<int, std::__1::allocator<int>>&, unsigned int)` | `CoreChemistry` | 422 | Complex |
| `ccGetTautomericFocalAtoms(ccMolecule const&, ccSet&)` | `CoreChemistry` | 23 | Medium |
| `ccsiCheckMatch(ccMoleculeOrReaction const&, ccMoleculeOrReaction const&, ccsiSearchPrefs const&, int)` | `CoreChemistry` | 59 | Complex |
| `ccsiPrepareABASQuery(ccMoleculeOrReaction const&, ccsiSearchPrefs const&, int)` | `CoreChemistry` | 66 | Complex |
| `ccBondTypeChar(ccBondCode, bool)` | `CoreChemistry` | 14 | Medium |
| `ccBondTypeChar_Lookup(char, bool*)` | `CoreChemistry` | 28 | Medium |
| `ccBondTypeString(ccBondCode, bool)` | `CoreChemistry` | 17 | Medium |
| `GetTetModelForAtom(ccMolecule const&, int, ccStereoCode)` | `CoreChemistry` | 99 | Complex |
| `(anonymous namespace)::PickPreferredAtomAtPotentiallyHinderedBond(ccMolecule const&, int, int)` | `CoreChemistry` | 64 | Complex |
| `GetDbdModelForBond(ccMolecule const&, int, ccStereoCode)` | `CoreChemistry` | 189 | Complex |
| `ccGetAtomsStereo(ccMolecule const&, int, ccStereoLevel)` | `CoreChemistry` | 38 | Complex |
| `ccGetBondsStereo(ccMolecule const&, int, ccStereoLevel)` | `CoreChemistry` | 41 | Complex |
| `ccIsRingTransDoubleBond(ccMolecule const&, int, ccStereoLevel, int, int, ccStereoCodeNG*)` | `CoreChemistry` | 153 | Complex |
| `DirectedStereoType(ccMolecule const&, int, int)` | `CoreChemistry` | 53 | Complex |
| `ccSter_OldAtomCode(int, ccMolecule const&)` | `CoreChemistry` | 64 | Complex |
| `ccSter_OldBondCode(int, ccMolecule const&)` | `CoreChemistry` | 50 | Complex |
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
| `(anonymous namespace)::AtomHasWedges(ccMolecule const&, int)` | `CoreChemistry` | 53 | Complex |
| `(anonymous namespace)::countReactionCenterBonds(ccMoleculeOrReaction const&)` | `CoreChemistry` | 74 | Complex |
| `void std::__1::vector<ccMolecule*, std::__1::allocator<ccMolecule*>>::__assign_with_size[abi:ue170006]<ccMolecule**, ccMolecule**>(ccMolecule**, ccMolecule**, long)` | `CoreChemistry` | 66 | Complex |
| `SDG_CleanUp(ccMolecule*, unsigned int, ccSet const*, ccSet const*, double, SdgStyles*, csTimeout_Base*, sdgException*)` | `CoreChemistry` | 238 | Complex |
| `SDG_ModeToText(unsigned int)` | `CoreChemistry` | 12 | Medium |
| `SDG_TextToMode(char const*, unsigned int&)` | `CoreChemistry` | 10 | Medium |
| `(anonymous namespace)::ProcessTerminalCumuleneAtom(ccMolecule const&, int, std::__1::set<int, std::__1::less<int>, std::__1::allocator<int>>&, std::__1::set<int, std::__1::less<int>, std::__1::allocator<int>>&, std::__1::vector<int, std::__1::allocator<int>>&)` | `CoreChemistry` | 300 | Complex |
| `void std::__1::vector<SelfOrganizingSDG::AtomChain, std::__1::allocator<SelfOrganizingSDG::AtomChain>>::__construct_one_at_end[abi:ue170006]<SelfOrganizingSDG::AtomChain&>(SelfOrganizingSDG::AtomChain&)` | `CoreChemistry` | 20 | Medium |
| `void std::__1::vector<SelfOrganizingSDG::AtomChain, std::__1::allocator<SelfOrganizingSDG::AtomChain>>::__emplace_back_slow_path<SelfOrganizingSDG::AtomChain&>(SelfOrganizingSDG::AtomChain&)` | `CoreChemistry` | 66 | Complex |
| `void std::__1::vector<SelfOrganizingSDG::AtomChain, std::__1::allocator<SelfOrganizingSDG::AtomChain>>::__init_with_size[abi:ue170006]<SelfOrganizingSDG::AtomChain*, SelfOrganizingSDG::AtomChain*>(SelfOrganizingSDG::AtomChain*, SelfOrganizingSDG::AtomChain*, unsigned long)` | `CoreChemistry` | 33 | Complex |
| `void std::__1::__tree<std::__1::__value_type<int, SelfOrganizingSDG::ChiralConstraint>, std::__1::__map_value_compare<int, std::__1::__value_type<int, SelfOrganizingSDG::ChiralConstraint>, std::__1::less<int>, true>, std::__1::allocator<std::__1::__value_type<int, SelfOrganizingSDG::ChiralConstraint>>>::__assign_multi<std::__1::__tree_const_iterator<std::__1::__value_type<int, SelfOrganizingSDG::ChiralConstraint>, std::__1::__tree_node<std::__1::__value_type<int, SelfOrganizingSDG::ChiralConstraint>, void*>*, long>>(std::__1::__tree_const_iterator<std::__1::__value_type<int, SelfOrganizingSDG::ChiralConstraint>, std::__1::__tree_node<std::__1::__value_type<int, SelfOrganizingSDG::ChiralConstraint>, void*>*, long>, std::__1::__tree_const_iterator<std::__1::__value_type<int, SelfOrganizingSDG::ChiralConstraint>, std::__1::__tree_node<std::__1::__value_type<int, SelfOrganizingSDG::ChiralConstraint>, void*>*, long>)` | `CoreChemistry` | 94 | Complex |
| `void std::__1::vector<SelfOrganizingSDG::PlanarRegion, std::__1::allocator<SelfOrganizingSDG::PlanarRegion>>::__construct_one_at_end[abi:ue170006]<SelfOrganizingSDG::PlanarRegion&>(SelfOrganizingSDG::PlanarRegion&)` | `CoreChemistry` | 20 | Medium |
| `void std::__1::vector<SelfOrganizingSDG::PlanarRegion, std::__1::allocator<SelfOrganizingSDG::PlanarRegion>>::__emplace_back_slow_path<SelfOrganizingSDG::PlanarRegion&>(SelfOrganizingSDG::PlanarRegion&)` | `CoreChemistry` | 66 | Complex |
| `void std::__1::vector<sgBondCleanup, std::__1::allocator<sgBondCleanup>>::__init_with_size[abi:ue170006]<sgBondCleanup*, sgBondCleanup*>(sgBondCleanup*, sgBondCleanup*, unsigned long)` | `CoreChemistry` | 27 | Medium |
| `void std::__1::vector<sgBondCleanup, std::__1::allocator<sgBondCleanup>>::__construct_at_end<sgBondCleanup*, sgBondCleanup*>(sgBondCleanup*, sgBondCleanup*, unsigned long)` | `CoreChemistry` | 28 | Medium |
| `void std::__1::vector<sgBondCleanup, std::__1::allocator<sgBondCleanup>>::__push_back_slow_path<sgBondCleanup>(sgBondCleanup&&)` | `CoreChemistry` | 77 | Complex |
| `(anonymous namespace)::CopyLabels(ccMolecule const&, ccMolecule&)` | `CoreChemistry` | 50 | Complex |
| `UpdateAtoms(ccMoleculeProperty*, std::__1::vector<int, std::__1::allocator<int>> const&, std::__1::vector<int, std::__1::allocator<int>> const&)` | `CoreChemistry` | 88 | Complex |
| `GetPolymerHierarchyName(ccMolecule const&, std::__1::vector<ccMoleculeProperty*, std::__1::allocator<ccMoleculeProperty*>> const&, std::__1::map<ccSet, int, std::__1::less<ccSet>, std::__1::allocator<std::__1::pair<ccSet const, int>>>&, std::__1::list<ccSet, std::__1::allocator<ccSet>>&, std::__1::map<ccSet, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::less<ccSet>, std::__1::allocator<std::__1::pair<ccSet const, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>>>&, std::__1::map<int, int, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, int>>>&, int)` | `CoreChemistry` | 929 | Complex |
| `GetAnglesForRingBySize(ccRingInfo const&, int, double, ccSet const&, bool, cs::CW_Sense, std::__1::vector<SDGMacrocycle, std::__1::allocator<SDGMacrocycle>>&)` | `CoreChemistry` | 7409 | Complex |
| `void std::__1::vector<SDGMacrocycle, std::__1::allocator<SDGMacrocycle>>::__push_back_slow_path<SDGMacrocycle>(SDGMacrocycle&&)` | `CoreChemistry` | 85 | Complex |
| `void std::__1::vector<SDGMacrocycle, std::__1::allocator<SDGMacrocycle>>::__push_back_slow_path<SDGMacrocycle const&>(SDGMacrocycle const&)` | `CoreChemistry` | 70 | Complex |
| `void std::__1::allocator<SDGMacrocycle>::construct[abi:ue170006]<SDGMacrocycle, SDGMacrocycle const&>(SDGMacrocycle*, SDGMacrocycle const&)` | `CoreChemistry` | 31 | Medium |
| `void std::__1::vector<SDGMacrocycle, std::__1::allocator<SDGMacrocycle>>::__init_with_size[abi:ue170006]<SDGMacrocycle*, SDGMacrocycle*>(SDGMacrocycle*, SDGMacrocycle*, unsigned long)` | `CoreChemistry` | 33 | Complex |
| `SDGMacrocycle* std::__1::__uninitialized_allocator_copy_impl[abi:ue170006]<std::__1::allocator<SDGMacrocycle>, SDGMacrocycle*, SDGMacrocycle*, SDGMacrocycle*>(std::__1::allocator<SDGMacrocycle>&, SDGMacrocycle*, SDGMacrocycle*, SDGMacrocycle*)` | `CoreChemistry` | 42 | Complex |
| `void std::__1::allocator<SDGMacrocycle>::construct[abi:ue170006]<SDGMacrocycle, SDGMacrocycle&>(SDGMacrocycle*, SDGMacrocycle&)` | `CoreChemistry` | 31 | Medium |
| `void std::__1::vector<SDGMacrocycle, std::__1::allocator<SDGMacrocycle>>::__assign_with_size[abi:ue170006]<SDGMacrocycle*, SDGMacrocycle*>(SDGMacrocycle*, SDGMacrocycle*, long)` | `CoreChemistry` | 104 | Complex |
| `void std::__1::__split_buffer<SDGMacrocycle, std::__1::allocator<SDGMacrocycle>&>::__construct_at_end_with_size<std::__1::move_iterator<SDGMacrocycle*>>(std::__1::move_iterator<SDGMacrocycle*>, unsigned long)` | `CoreChemistry` | 29 | Medium |
| `SDGMacrocycle* std::__1::__uninitialized_allocator_move_if_noexcept[abi:ue170006]<std::__1::allocator<SDGMacrocycle>, SDGMacrocycle*, SDGMacrocycle*, SDGMacrocycle*>(std::__1::allocator<SDGMacrocycle>&, SDGMacrocycle*, SDGMacrocycle*, SDGMacrocycle*)` | `CoreChemistry` | 49 | Complex |
| `IsValidSequenceAtom(ccMolecule const&, SNParentHydride const&, ccSet const&, int, int)` | `CoreChemistry` | 95 | Complex |
| `BuildChainSequence(ccMolecule const&, SNParentHydride const&, ccSet const&, ccSet const&, int, int, std::__1::vector<std::__1::vector<int, std::__1::allocator<int>>, std::__1::allocator<std::__1::vector<int, std::__1::allocator<int>>>>&, ccSet*, bool)` | `CoreChemistry` | 760 | Complex |
| `ccStructureHasImplicitHydrogens(ccMolecule const&)` | `CoreChemistry` | 33 | Complex |
| `ccMakeHydrogensExplicit(ccMolecule&, std::__1::vector<int, std::__1::allocator<int>> const*)` | `CoreChemistry` | 256 | Complex |
| `ccFindFeaturelessHydrogens(ccMolecule const&, unsigned int, ccSet const*)` | `CoreChemistry` | 908 | Complex |
| `ccRemoveFeaturelessHydrogens(ccMolecule&, ccSet const&, std::__1::vector<int, std::__1::allocator<int>>*, std::__1::vector<int, std::__1::allocator<int>>*)` | `CoreChemistry` | 260 | Complex |
| `BondTypeString(ccMolecule const&, int)` | `CoreChemistry` | 21 | Medium |
| `IsSimpleQuery(ccMolecule const*, int)` | `CoreChemistry` | 61 | Complex |
| `ccWhyDoesntQueryMatchTarget(ccMoleculeOrReaction const&, ccAbasTargetInfo const&, ccSearchOptions const&, ScreenParameters const&, bool, std::__1::basic_ostream<char, std::__1::char_traits<char>>&)` | `CoreChemistry` | 672 | Complex |
| `void std::__1::map<ccMolecule const*, std::__1::vector<int, std::__1::allocator<int>> const*, std::__1::less<ccMolecule const*>, std::__1::allocator<std::__1::pair<ccMolecule const* const, std::__1::vector<int, std::__1::allocator<int>> const*>>>::insert[abi:ue170006]<std::__1::__map_const_iterator<std::__1::__tree_const_iterator<std::__1::__value_type<ccMolecule const*, std::__1::vector<int, std::__1::allocator<int>> const*>, std::__1::__tree_node<std::__1::__value_type<ccMolecule const*, std::__1::vector<int, std::__1::allocator<int>> const*>, void*>*, long>>>(std::__1::__map_const_iterator<std::__1::__tree_const_iterator<std::__1::__value_type<ccMolecule const*, std::__1::vector<int, std::__1::allocator<int>> const*>, std::__1::__tree_node<std::__1::__value_type<ccMolecule const*, std::__1::vector<int, std::__1::allocator<int>> const*>, void*>*, long>>, std::__1::__map_const_iterator<std::__1::__tree_const_iterator<std::__1::__value_type<ccMolecule const*, std::__1::vector<int, std::__1::allocator<int>> const*>, std::__1::__tree_node<std::__1::__value_type<ccMolecule const*, std::__1::vector<int, std::__1::allocator<int>> const*>, void*>*, long>>)` | `CoreChemistry` | 33 | Complex |
| `GetBondingNumber(int const&, ccMolecule const&)` | `CoreChemistry` | 46 | Complex |
| `ccAlpha_AB(ccMolecule const&, int const&)` | `CoreChemistry` | 14 | Medium |
| `IsNitrogenOxide(ccMolecule const&, int, int*)` | `CoreChemistry` | 117 | Complex |
| `ccNatch(ccMolecule const&, int const&)` | `CoreChemistry` | 17 | Medium |
| `ccAatch(ccMolecule const&, int const&, int const&)` | `CoreChemistry` | 20 | Medium |
| `GetNonStandardIsotopes(ccMolecule const&, int)` | `CoreChemistry` | 48 | Complex |
| `GetIsotopeString(ccMolecule const&, SNNamedObject const*, ccSet const*, ccSet const*, ccSet const*)` | `CoreChemistry` | 3218 | Complex |
| `ccAlpha_AA(ccMolecule const&, ccSet const&)` | `CoreChemistry` | 11 | Medium |
| `ccAlpha_AA(ccMolecule const&, int const&)` | `CoreChemistry` | 14 | Medium |
| `GetIonName(ccMolecule const*, ccMolecule const*, bool&, bool&, int&)` | `CoreChemistry` | 742 | Complex |
| `ccValence(ccMolecule const&, int const&)` | `CoreChemistry` | 14 | Medium |
| `ccSumOfBondOrdersToAtom(ccMolecule const&, int const&)` | `CoreChemistry` | 11 | Medium |
| `ccAlpha_AB(ccMolecule const&, ccSet const&)` | `CoreChemistry` | 11 | Medium |
| `ccJoiningBonds(ccMolecule const&, ccSet const&)` | `CoreChemistry` | 15 | Medium |
| `ccAlpha_BA(ccMolecule const&, ccSet const&)` | `CoreChemistry` | 11 | Medium |
| `ccAlpha_BA(ccMolecule const&, int const&)` | `CoreChemistry` | 14 | Medium |
| `ccAlpha_BB(ccMolecule const&, ccSet const&)` | `CoreChemistry` | 11 | Medium |
| `ccAlpha_BB(ccMolecule const&, int const&)` | `CoreChemistry` | 14 | Medium |
| `ccIsAtomInRing(ccMolecule const&, int const&)` | `CoreChemistry` | 11 | Medium |
| `ccIsBondInRing(ccMolecule const&, int const&)` | `CoreChemistry` | 11 | Medium |
| `ccHasAttachedBondOfOrder(ccMolecule const&, int const&, int, int)` | `CoreChemistry` | 66 | Complex |
| `ccBatch(ccMolecule const&, int const&, int const&)` | `CoreChemistry` | 20 | Medium |
| `ccIsAtomDeloc(ccMolecule const&, int const&)` | `CoreChemistry` | 9 | Medium |
| `ccIsBondDeloc(ccMolecule const&, int const&)` | `CoreChemistry` | 9 | Medium |
| `ccGetRingInfo(ccMolecule const&)` | `CoreChemistry` | 2 | Trivial |
| `ccOtherAtom(ccMolecule const&, int const&, int const&, ccSet const*)` | `CoreChemistry` | 64 | Complex |
| `ccPath_AA(ccMolecule const&, int const&, ccSet const&)` | `CoreChemistry` | 19 | Medium |
| `ccNumImplicitHydrogens(ccMolecule const&, int const&)` | `CoreChemistry` | 12 | Medium |
| `ccAtomsWithNonStandardValence(ccMolecule const&)` | `CoreChemistry` | 11 | Medium |
| `ccGetAtomsInFrag(ccMolecule const&, int)` | `CoreChemistry` | 19 | Medium |
| `ccNumFrags(ccMolecule const&)` | `CoreChemistry` | 11 | Medium |
| `GetPreferredHeteroatom(ccMolecule const&, ccSet const&)` | `CoreChemistry` | 73 | Complex |
| `GetLeastPreferredHeteroatom(ccMolecule const&, ccSet const&)` | `CoreChemistry` | 73 | Complex |
| `CheckValidElements(ccMolecule&)` | `CoreChemistry` | 74 | Complex |
| `GetAcidAnionRoots(ccMolecule&, ccSet const&, bool)` | `CoreChemistry` | 314 | Complex |
| `NumAcids(ccMolecule&, ccSet const&)` | `CoreChemistry` | 203 | Complex |
| `ConvertAcidsToAnions(ccMolecule&, ccSet const&)` | `CoreChemistry` | 443 | Complex |
| `CountUniqueFrags(ccMolecule const&, std::__1::map<ccSet, double, std::__1::less<ccSet>, std::__1::allocator<std::__1::pair<ccSet const, double>>> const&)` | `CoreChemistry` | 383 | Complex |
| `GetAtomGroups(ccMolecule const&, ccSet const&, ccSet const&, std::__1::vector<ccSet, std::__1::allocator<ccSet>>&)` | `CoreChemistry` | 130 | Complex |
| `NormalizeMetalOxides(ccMolecule&, ccSet const&, ccSet const&)` | `CoreChemistry` | 305 | Complex |
| `NormalizeMetalOxides(ccMolecule&, bool)` | `CoreChemistry` | 104 | Complex |
| `ccCombi_ComponentToQueryMol(ccGenericReaction const&, ccMolecule*, ccMolecule&)` | `CoreChemistry` | 249 | Complex |
| `void csEraseMapOfPointers<std::__1::map<ccMolecule const*, ccAbasQuery*, std::__1::less<ccMolecule const*>, std::__1::allocator<std::__1::pair<ccMolecule const* const, ccAbasQuery*>>>>(std::__1::map<ccMolecule const*, ccAbasQuery*, std::__1::less<ccMolecule const*>, std::__1::allocator<std::__1::pair<ccMolecule const* const, ccAbasQuery*>>>&)` | `CoreChemistry` | 37 | Complex |
| `(anonymous namespace)::Tidy(ccMolecule&, double)` | `CoreChemistry` | 23 | Medium |
| `(anonymous namespace)::FixOverlaps(ccMolecule&)` | `CoreChemistry` | 32 | Medium |
| `MappedBond(int, std::__1::vector<int, std::__1::allocator<int>> const&, ccMolecule const*, ccMolecule const*)` | `CoreChemistry` | 53 | Complex |
| `(anonymous namespace)::RunSDG(ccMolecule&, ccChemCentral::SdgModes, double, unsigned int)` | `CoreChemistry` | 69 | Complex |
| `void std::__1::allocator_traits<std::__1::allocator<std::__1::__tree_node<std::__1::__value_type<ccMolecule*, ChemCombi_Impl::ccTargetsOfComponent>, void*>>>::destroy[abi:ue170006]<std::__1::pair<ccMolecule* const, ChemCombi_Impl::ccTargetsOfComponent>, void, void>(std::__1::allocator<std::__1::__tree_node<std::__1::__value_type<ccMolecule*, ChemCombi_Impl::ccTargetsOfComponent>, void*>>&, std::__1::pair<ccMolecule* const, ChemCombi_Impl::ccTargetsOfComponent>*)` | `CoreChemistry` | 13 | Medium |
| `void std::__1::allocator_traits<std::__1::allocator<std::__1::__tree_node<std::__1::__value_type<ccMolecule*, std::__1::pair<ccMolecule*, AbasHitMap::Map>>, void*>>>::destroy[abi:ue170006]<std::__1::pair<ccMolecule* const, std::__1::pair<ccMolecule*, AbasHitMap::Map>>, void, void>(std::__1::allocator<std::__1::__tree_node<std::__1::__value_type<ccMolecule*, std::__1::pair<ccMolecule*, AbasHitMap::Map>>, void*>>&, std::__1::pair<ccMolecule* const, std::__1::pair<ccMolecule*, AbasHitMap::Map>>*)` | `CoreChemistry` | 16 | Medium |
| `InvokeSdg(ccMolecule&, int, int, int, int, bool)` | `CoreChemistry` | 59 | Complex |
| `ExtendBoundsForOneBracket(ccMolecule const&, ccExtents3D&, double, ccRect2D*)` | `CoreChemistry` | 62 | Complex |
| `ExtendBoundsForBrackets(ccMolecule const&, ccExtents3D&, std::__1::vector<ccMoleculeProperty*, std::__1::allocator<ccMoleculeProperty*>> const&, ccSet const*)` | `CoreChemistry` | 102 | Complex |
| `ccSmallestBoundingRect(ccMoleculeOrReaction const&, ccExtents3D&, ccSet const*, bool)` | `CoreChemistry` | 52 | Complex |
| `ccSmallestBoundingRect(ccMolecule const&, ccExtents3D&, ccSet const*, bool)` | `CoreChemistry` | 334 | Complex |
| `ccSmallestBoundingRect(ccMoleculeOrReaction const&, ccRect2D&, ccSet const*, bool)` | `CoreChemistry` | 16 | Medium |
| `GetSmilesForUnit(std::__1::vector<ccMolecule*, std::__1::allocator<ccMolecule*>> const&, std::__1::map<ccMolecule const*, std::__1::vector<int, std::__1::allocator<int>>, std::__1::less<ccMolecule const*>, std::__1::allocator<std::__1::pair<ccMolecule const* const, std::__1::vector<int, std::__1::allocator<int>>>>>&, std::__1::set<ccMolecule*, std::__1::less<ccMolecule*>, std::__1::allocator<ccMolecule*>>&, unsigned int, bool, ccErr**)` | `CoreChemistry` | 225 | Complex |
| `AppendComponentTypeString(ccReaction const&, ccMolecule*, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&, char&, bool, bool, bool)` | `CoreChemistry` | 109 | Complex |
| `ccRenderMdlAtomMap(ccReaction const&, std::__1::map<ccMolecule const*, std::__1::vector<int, std::__1::allocator<int>>, std::__1::less<ccMolecule const*>, std::__1::allocator<std::__1::pair<ccMolecule const* const, std::__1::vector<int, std::__1::allocator<int>>>>>&)` | `CoreChemistry` | 124 | Complex |
| `PairReactantsWithProductInStep(ccMolecule*, ccReactionStep*, std::__1::map<ccMolecule*, std::__1::set<ccReaction::ProductAndNoGo, std::__1::less<ccReaction::ProductAndNoGo>, std::__1::allocator<ccReaction::ProductAndNoGo>>, std::__1::less<ccMolecule*>, std::__1::allocator<std::__1::pair<ccMolecule* const, std::__1::set<ccReaction::ProductAndNoGo, std::__1::less<ccReaction::ProductAndNoGo>, std::__1::allocator<ccReaction::ProductAndNoGo>>>>>&)` | `CoreChemistry` | 106 | Complex |
| `IsReactantAndProductPair(ccMolecule*, ccMolecule*, std::__1::map<ccMolecule*, std::__1::set<ccReaction::ProductAndNoGo, std::__1::less<ccReaction::ProductAndNoGo>, std::__1::allocator<ccReaction::ProductAndNoGo>>, std::__1::less<ccMolecule*>, std::__1::allocator<std::__1::pair<ccMolecule* const, std::__1::set<ccReaction::ProductAndNoGo, std::__1::less<ccReaction::ProductAndNoGo>, std::__1::allocator<ccReaction::ProductAndNoGo>>>>>&, bool&)` | `CoreChemistry` | 42 | Complex |
| `MakeHet(ccMolecule const*, ccSet&, ccSet&, ccSet&, ccSet&)` | `CoreChemistry` | 163 | Complex |
| `void std::__1::map<ccMolecule*, ccMolecule*, std::__1::less<ccMolecule*>, std::__1::allocator<std::__1::pair<ccMolecule* const, ccMolecule*>>>::insert[abi:ue170006]<std::__1::__map_const_iterator<std::__1::__tree_const_iterator<std::__1::__value_type<ccMolecule*, ccMolecule*>, std::__1::__tree_node<std::__1::__value_type<ccMolecule*, ccMolecule*>, void*>*, long>>>(std::__1::__map_const_iterator<std::__1::__tree_const_iterator<std::__1::__value_type<ccMolecule*, ccMolecule*>, std::__1::__tree_node<std::__1::__value_type<ccMolecule*, ccMolecule*>, void*>*, long>>, std::__1::__map_const_iterator<std::__1::__tree_const_iterator<std::__1::__value_type<ccMolecule*, ccMolecule*>, std::__1::__tree_node<std::__1::__value_type<ccMolecule*, ccMolecule*>, void*>*, long>>)` | `CoreChemistry` | 33 | Complex |
| `CheckAmbiguousAtoms(ccMoleculeOrReaction&, ccSetPerMolecule*)` | `CoreChemistry` | 285 | Complex |
| `CheckAmbiguousBonds(ccMoleculeOrReaction&, Tristate, ccSetPerMolecule*)` | `CoreChemistry` | 412 | Complex |
| `CheckUnscaled3d(ccMoleculeOrReaction const&)` | `CoreChemistry` | 32 | Medium |
| `CheckMassBalance(ccMoleculeOrReaction const&)` | `CoreChemistry` | 204 | Complex |
| `FindStructureInDB(MolDB&, ccMoleculeOrReaction const&, bool, HitList&, HitList&, bool, bool*)` | `CoreChemistry` | 84 | Complex |
| `HasUnsupportedPropertyType(std::__1::vector<ccMoleculeProperty*, std::__1::allocator<ccMoleculeProperty*>> const&)` | `CoreChemistry` | 27 | Medium |
| `ccSmilesWillFail(ccMoleculeOrReaction const&, unsigned int)` | `CoreChemistry` | 106 | Complex |
| `CannotUseAromaticity(ccMolecule const&)` | `CoreChemistry` | 66 | Complex |
| `ccGetSmilesForMolecule_Priv(ccMolecule const*, std::__1::map<ccMolecule const*, std::__1::vector<int, std::__1::allocator<int>>, std::__1::less<ccMolecule const*>, std::__1::allocator<std::__1::pair<ccMolecule const* const, std::__1::vector<int, std::__1::allocator<int>>>>>*, unsigned int)` | `CoreChemistry` | 179 | Complex |
| `ccMolToSmiles(ccMoleculeOrReaction const&, unsigned int, ccErr**)` | `CoreChemistry` | 3 | Trivial |
| `ccMolToSmiles_Canonical(ccMoleculeOrReaction const&, unsigned short, unsigned int, ccErr**)` | `CoreChemistry` | 38 | Complex |
| `DetectPhanes2(ccMolecule const&, ccSet const&)` | `CoreChemistry` | 647 | Complex |
| `DetectPhanes(ccMolecule const&)` | `CoreChemistry` | 1462 | Complex |
| `GetHighlyCondensedRingStatistics(ccMolecule const&, std::__1::vector<ccHighlyCondensedRingStatistics, std::__1::allocator<ccHighlyCondensedRingStatistics>>&)` | `CoreChemistry` | 264 | Complex |
| `sn_Read(std::__1::basic_istream<char, std::__1::char_traits<char>>&, ccMolecule*, bool)` | `CoreChemistry` | 270 | Complex |
| `sn_Write(std::__1::basic_ostream<char, std::__1::char_traits<char>>&, ccMolecule const*)` | `CoreChemistry` | 366 | Complex |
| `Compare_MoleculeOrReactions(ccMoleculeOrReaction const&, ccMoleculeOrReaction const&, ccComparisonPacket const&)` | `CoreChemistry` | 354 | Complex |
| `Compare_Rgts(ccMoleculeOrReaction const&, ccMoleculeOrReaction const&, ccComparisonPacket const&)` | `CoreChemistry` | 429 | Complex |
| `void std::__1::sort[abi:ue170006]<std::__1::__wrap_iter<ccMoleculeProperty**>, MoleculePropertyCompare>(std::__1::__wrap_iter<ccMoleculeProperty**>, std::__1::__wrap_iter<ccMoleculeProperty**>, MoleculePropertyCompare)` | `CoreChemistry` | 16 | Medium |
| `void std::__1::vector<ccMoleculeProperty*, std::__1::allocator<ccMoleculeProperty*>>::__init_with_size[abi:ue170006]<ccMoleculeProperty**, ccMoleculeProperty**>(ccMoleculeProperty**, ccMoleculeProperty**, unsigned long)` | `CoreChemistry` | 30 | Medium |
| `IsElementPairRare(int, int, ccBondCode)` | `CoreChemistry` | 175 | Complex |
| `BondsToMakeDeloc(ccMolecule const*, ccSet const&, bool)` | `CoreChemistry` | 112 | Complex |
| `ccOutput& operator<<<ccBondCode>(ccOutput&, std::__1::vector<ccBondCode, std::__1::allocator<ccBondCode>> const&)` | `CoreChemistry` | 28 | Medium |
| `ccGenerateScreen(ccMoleculeOrReaction const&, bool, mstFileType, int, int, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>*, bool, bool)` | `CoreChemistry` | 139 | Complex |
| `void std::__1::vector<ccBondCode, std::__1::allocator<ccBondCode>>::__init_with_size[abi:ue170006]<ccBondCode*, ccBondCode*>(ccBondCode*, ccBondCode*, unsigned long)` | `CoreChemistry` | 30 | Medium |
| `ccComputeCoordinateScalingFactor(ccMoleculeOrReaction const&, double&)` | `CoreChemistry` | 40 | Complex |
| `GetOddAromaticRingBonds(ccMolecule const*, ccSet*, bool)` | `CoreChemistry` | 503 | Complex |
| `void std::__1::vector<ccBondCode, std::__1::allocator<ccBondCode>>::__assign_with_size[abi:ue170006]<ccBondCode*, ccBondCode*>(ccBondCode*, ccBondCode*, long)` | `CoreChemistry` | 66 | Complex |
| `ccFindBond(ccMolecule const&, int, int)` | `CoreChemistry` | 57 | Complex |
| `ccChangeBondedAtom(ccMolecule&, int, int, int, bool)` | `CoreChemistry` | 78 | Complex |
| `ccNumHeavyAtoms(ccMolecule const&, int)` | `CoreChemistry` | 93 | Complex |
| `ccSaveCoordinates(ccMolecule const&, std::__1::vector<ccPoint3D, std::__1::allocator<ccPoint3D>>&, ccSet const*)` | `CoreChemistry` | 66 | Complex |
| `ccRestoreCoordinates(ccMolecule&, std::__1::vector<ccPoint3D, std::__1::allocator<ccPoint3D>> const&, ccSet const*)` | `CoreChemistry` | 47 | Complex |
| `ccDumpCoordinatesAsBinaryText(ccMoleculeOrReaction const&, char const*, bool)` | `CoreChemistry` | 203 | Complex |
| `IsBridgingHydrogenOrHalogen(ccMolecule const&, int)` | `CoreChemistry` | 90 | Complex |
| `ccDumpCcToCdxMaps(std::__1::map<ccMolecule const*, std::__1::vector<int, std::__1::allocator<int>>, std::__1::less<ccMolecule const*>, std::__1::allocator<std::__1::pair<ccMolecule const* const, std::__1::vector<int, std::__1::allocator<int>>>>> const&, std::__1::map<ccMolecule const*, std::__1::vector<int, std::__1::allocator<int>>, std::__1::less<ccMolecule const*>, std::__1::allocator<std::__1::pair<ccMolecule const* const, std::__1::vector<int, std::__1::allocator<int>>>>> const&, CDXDocument const*)` | `CoreChemistry` | 157 | Complex |
| `void std::__1::__tree<std::__1::__value_type<ccMolecule const*, std::__1::vector<int, std::__1::allocator<int>>>, std::__1::__map_value_compare<ccMolecule const*, std::__1::__value_type<ccMolecule const*, std::__1::vector<int, std::__1::allocator<int>>>, std::__1::less<ccMolecule const*>, true>, std::__1::allocator<std::__1::__value_type<ccMolecule const*, std::__1::vector<int, std::__1::allocator<int>>>>>::__assign_multi<std::__1::__tree_const_iterator<std::__1::__value_type<ccMolecule const*, std::__1::vector<int, std::__1::allocator<int>>>, std::__1::__tree_node<std::__1::__value_type<ccMolecule const*, std::__1::vector<int, std::__1::allocator<int>>>, void*>*, long>>(std::__1::__tree_const_iterator<std::__1::__value_type<ccMolecule const*, std::__1::vector<int, std::__1::allocator<int>>>, std::__1::__tree_node<std::__1::__value_type<ccMolecule const*, std::__1::vector<int, std::__1::allocator<int>>>, void*>*, long>, std::__1::__tree_const_iterator<std::__1::__value_type<ccMolecule const*, std::__1::vector<int, std::__1::allocator<int>>>, std::__1::__tree_node<std::__1::__value_type<ccMolecule const*, std::__1::vector<int, std::__1::allocator<int>>>, void*>*, long>)` | `CoreChemistry` | 97 | Complex |
| `CanonicalizeUnit(ccReaction const&, ccReactionUnit const*, std::__1::map<std::__1::vector<unsigned char, std::__1::allocator<unsigned char>>, ccMolecule const*, std::__1::less<std::__1::vector<unsigned char, std::__1::allocator<unsigned char>>>, std::__1::allocator<std::__1::pair<std::__1::vector<unsigned char, std::__1::allocator<unsigned char>> const, ccMolecule const*>>>&)` | `CoreChemistry` | 51 | Complex |
| `ccMakeMolKey(ccMoleculeOrReaction const&, mstFileType, unsigned short, ccFormula const*)` | `CoreChemistry` | 144 | Complex |
| `ccSerializeMolecule(ccMolecule&, csBinaryStream&)` | `CoreChemistry` | 530 | Complex |
| `ccSerializeBond_Base(ccBond&, csBinaryStream&)` | `CoreChemistry` | 49 | Complex |
| `csBinaryStream_T<unsigned char>& csBinaryStream_T<unsigned char>::operator<=<ccBondCode>(ccBondCode const&)` | `CoreChemistry` | 29 | Medium |
| `ccSerializeBond(ccBond&, csBinaryStream&)` | `CoreChemistry` | 1 | Trivial |
| `ccStrDump_DumpCommonFlags(ccMoleculeOrReaction const&, bool)` | `CoreChemistry` | 325 | Complex |
| `ccStrDump_CommonEndings(ccMoleculeOrReaction const&, int)` | `CoreChemistry` | 14 | Medium |
| `ccStrDump_Mol(ccMolecule const&, unsigned int, int, ccMoleculeOrReaction const*)` | `CoreChemistry` | 2244 | Complex |
| `ccCalcPositionForNewAtom(ccMolecule const&, int)` | `CoreChemistry` | 26 | Medium |
| `ccCalcPositionsForNewAtoms(ccMolecule const&, int, int, std::__1::vector<ccPoint2D, std::__1::allocator<ccPoint2D>>&)` | `CoreChemistry` | 115 | Complex |
| `ccFindCarbonCarbonMultipleBonds(ccMolecule const&)` | `CoreChemistry` | 46 | Complex |
| `ccGetUserElements(ccMolecule const&)` | `CoreChemistry` | 50 | Complex |
| `void std::__1::vector<ccMoleculeProperty*, std::__1::allocator<ccMoleculeProperty*>>::__assign_with_size[abi:ue170006]<ccMoleculeProperty**, ccMoleculeProperty**>(ccMoleculeProperty**, ccMoleculeProperty**, long)` | `CoreChemistry` | 66 | Complex |
| `(anonymous namespace)::IsConjugated(ccMolecule const&, int)` | `CoreChemistry` | 43 | Complex |
| `(anonymous namespace)::HasTripleBond(ccMolecule const&, int)` | `CoreChemistry` | 46 | Complex |
| `(anonymous namespace)::DoubleBondCount(ccMolecule const&, int)` | `CoreChemistry` | 49 | Complex |
| `ccGetLongestChainOfRings(ccMolecule const&, ccSet const&, ccSet&, ccSet&, std::__1::vector<std::__1::vector<int, std::__1::allocator<int>>, std::__1::allocator<std::__1::vector<int, std::__1::allocator<int>>>>&)` | `CoreChemistry` | 1023 | Complex |
| `GetAllRingBondsCombinations3(ccMolecule const&, std::__1::map<int, ccSet, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, ccSet>>>&, ccSet const&, ccSet const&, int&)` | `CoreChemistry` | 355 | Complex |
| `GetDoubleBondsMaxCount(ccMolecule const&, ccSet const&, ccSet const&, ccSet const&, ccSet const&, ccSet const&, ccSet const*)` | `CoreChemistry` | 522 | Complex |
| `ccExplodeAnySuperatomsPresent(ccMoleculeOrReaction&, std::__1::map<ccMolecule*, std::__1::vector<int, std::__1::allocator<int>>, std::__1::less<ccMolecule*>, std::__1::allocator<std::__1::pair<ccMolecule* const, std::__1::vector<int, std::__1::allocator<int>>>>>*, std::__1::map<ccMolecule*, std::__1::vector<int, std::__1::allocator<int>>, std::__1::less<ccMolecule*>, std::__1::allocator<std::__1::pair<ccMolecule* const, std::__1::vector<int, std::__1::allocator<int>>>>>*, bool)` | `CoreChemistry` | 69 | Complex |
| `ccExplodeAnySuperatomsPresent(ccMolecule&, std::__1::vector<int, std::__1::allocator<int>>*, std::__1::vector<int, std::__1::allocator<int>>*, bool)` | `CoreChemistry` | 1789 | Complex |
| `ccCollapseToSuperatom(ccMolecule&, ccSet const&, char const*, bool, bool, std::__1::vector<int, std::__1::allocator<int>>*, std::__1::vector<int, std::__1::allocator<int>>*)` | `CoreChemistry` | 381 | Complex |
| `ccSetBondMarks(ccMolecule&, ccSet const*, unsigned int, std::__1::vector<ccStereoCodeNG, std::__1::allocator<ccStereoCodeNG>>*, ccSet const*, ccSet const*, ccSet const*, BondMarkMarkAsModified)` | `CoreChemistry` | 49 | Complex |
| `ccShiftStereoMarkAwayFromBond(ccMolecule&, int, bool)` | `CoreChemistry` | 62 | Complex |
| `ccProvideMissingStereo(ccMolecule&, ccSet const*, ccSet const*, bool, bool, bool, bool, bool, bool)` | `CoreChemistry` | 236 | Complex |
| `CountUnsaturations(ccMolecule const&, ccSet const&, ccSet const*)` | `CoreChemistry` | 77 | Complex |
| `IterateThroughAllBonds(ccMolecule const&, int, ccSet const&, ccSet const&, ccSet const&, ccSet const&, std::__1::vector<int, std::__1::allocator<int>>&, std::__1::list<std::__1::vector<int, std::__1::allocator<int>>, std::__1::allocator<std::__1::vector<int, std::__1::allocator<int>>>>&, csTimeout_Base const*)` | `CoreChemistry` | 210 | Complex |
| `GetAtomsReferencedByProperties(ccAdj const&, std::__1::vector<ccMoleculeProperty*, std::__1::allocator<ccMoleculeProperty*>> const&, ccSet&, bool)` | `CoreChemistry` | 48 | Complex |
| `ccElementTypesPresent(ccMolecule const&, ccSet const*)` | `CoreChemistry` | 54 | Complex |
| `ccNeutralize(ccMoleculeOrReaction&)` | `CoreChemistry` | 190 | Complex |
| `ccComputeRingMembershipCode_Bond(int, ccMolecule const&, ccSet const*)` | `CoreChemistry` | 67 | Complex |
| `void std::__1::__introsort<std::__1::_ClassicAlgPolicy, std::__1::__less<void, void>&, ccMoleculeProperty*, false>(ccMoleculeProperty*, ccMoleculeProperty*, std::__1::__less<void, void>&, std::__1::iterator_traits<ccMoleculeProperty*>::difference_type, bool)` | `CoreChemistry` | 181 | Complex |
| `void std::__1::_IterOps<std::__1::_ClassicAlgPolicy>::iter_swap[abi:ue170006]<ccMoleculeProperty*&, ccMoleculeProperty*&>(ccMoleculeProperty*&, ccMoleculeProperty*&)` | `CoreChemistry` | 28 | Medium |
| `void std::__1::__insertion_sort[abi:ue170006]<std::__1::_ClassicAlgPolicy, std::__1::__less<void, void>&, ccMoleculeProperty*>(ccMoleculeProperty*, ccMoleculeProperty*, std::__1::__less<void, void>&)` | `CoreChemistry` | 58 | Complex |
| `void std::__1::__insertion_sort_unguarded[abi:ue170006]<std::__1::_ClassicAlgPolicy, std::__1::__less<void, void>&, ccMoleculeProperty*>(ccMoleculeProperty*, ccMoleculeProperty*, std::__1::__less<void, void>&)` | `CoreChemistry` | 47 | Complex |
| `unsigned int std::__1::__sort3[abi:ue170006]<std::__1::_ClassicAlgPolicy, std::__1::__less<void, void>&, ccMoleculeProperty*>(ccMoleculeProperty*, ccMoleculeProperty*, ccMoleculeProperty*, std::__1::__less<void, void>&)` | `CoreChemistry` | 52 | Complex |
| `void std::__1::_IterOps<std::__1::_ClassicAlgPolicy>::iter_swap[abi:ue170006]<ccMoleculeProperty*&, ccMoleculeProperty*>(ccMoleculeProperty*&, ccMoleculeProperty*&&)` | `CoreChemistry` | 28 | Medium |
| `ccMoleculeProperty* std::__1::__partition_with_equals_on_left[abi:ue170006]<std::__1::_ClassicAlgPolicy, ccMoleculeProperty*, std::__1::__less<void, void>&>(ccMoleculeProperty*, ccMoleculeProperty*, std::__1::__less<void, void>&)` | `CoreChemistry` | 91 | Complex |
| `bool std::__1::__insertion_sort_incomplete[abi:ue170006]<std::__1::_ClassicAlgPolicy, std::__1::__less<void, void>&, ccMoleculeProperty*>(ccMoleculeProperty*, ccMoleculeProperty*, std::__1::__less<void, void>&)` | `CoreChemistry` | 120 | Complex |
| `void std::__1::__sort4[abi:ue170006]<std::__1::_ClassicAlgPolicy, std::__1::__less<void, void>&, ccMoleculeProperty*>(ccMoleculeProperty*, ccMoleculeProperty*, ccMoleculeProperty*, ccMoleculeProperty*, std::__1::__less<void, void>&)` | `CoreChemistry` | 39 | Complex |
| `void std::__1::__sort5[abi:ue170006]<std::__1::_ClassicAlgPolicy, std::__1::__less<void, void>&, ccMoleculeProperty*>(ccMoleculeProperty*, ccMoleculeProperty*, ccMoleculeProperty*, ccMoleculeProperty*, ccMoleculeProperty*, std::__1::__less<void, void>&)` | `CoreChemistry` | 50 | Complex |
| `ccMoleculeProperty* std::__1::__partial_sort_impl[abi:ue170006]<std::__1::_ClassicAlgPolicy, std::__1::__less<void, void>&, ccMoleculeProperty*, ccMoleculeProperty*>(ccMoleculeProperty*, ccMoleculeProperty*, ccMoleculeProperty*, std::__1::__less<void, void>&)` | `CoreChemistry` | 64 | Complex |
| `void std::__1::__sift_down[abi:ue170006]<std::__1::_ClassicAlgPolicy, std::__1::__less<void, void>&, ccMoleculeProperty*>(ccMoleculeProperty*, std::__1::__less<void, void>&, std::__1::iterator_traits<ccMoleculeProperty*>::difference_type, ccMoleculeProperty*)` | `CoreChemistry` | 83 | Complex |
| `void std::__1::__sort_heap[abi:ue170006]<std::__1::_ClassicAlgPolicy, std::__1::__less<void, void>&, ccMoleculeProperty*>(ccMoleculeProperty*, ccMoleculeProperty*, std::__1::__less<void, void>&)` | `CoreChemistry` | 57 | Complex |
| `ccMoleculeProperty* std::__1::__floyd_sift_down[abi:ue170006]<std::__1::_ClassicAlgPolicy, std::__1::__less<void, void>&, ccMoleculeProperty*>(ccMoleculeProperty*, std::__1::__less<void, void>&, std::__1::iterator_traits<ccMoleculeProperty*>::difference_type)` | `CoreChemistry` | 43 | Complex |
| `void std::__1::__sift_up[abi:ue170006]<std::__1::_ClassicAlgPolicy, std::__1::__less<void, void>&, ccMoleculeProperty*>(ccMoleculeProperty*, ccMoleculeProperty*, std::__1::__less<void, void>&, std::__1::iterator_traits<ccMoleculeProperty*>::difference_type)` | `CoreChemistry` | 49 | Complex |
| `bool std::__1::__lexicographical_compare[abi:ue170006]<std::__1::__less<void, void>&, std::__1::__wrap_iter<ccMoleculeProperty const*>, std::__1::__wrap_iter<ccMoleculeProperty const*>>(std::__1::__wrap_iter<ccMoleculeProperty const*>, std::__1::__wrap_iter<ccMoleculeProperty const*>, std::__1::__wrap_iter<ccMoleculeProperty const*>, std::__1::__wrap_iter<ccMoleculeProperty const*>, std::__1::__less<void, void>&)` | `CoreChemistry` | 34 | Complex |
| `void std::__1::vector<ccMoleculeProperty, std::__1::allocator<ccMoleculeProperty>>::__init_with_size[abi:ue170006]<ccMoleculeProperty*, ccMoleculeProperty*>(ccMoleculeProperty*, ccMoleculeProperty*, unsigned long)` | `CoreChemistry` | 33 | Complex |
| `ccMoleculeProperty* std::__1::__uninitialized_allocator_copy_impl[abi:ue170006]<std::__1::allocator<ccMoleculeProperty>, ccMoleculeProperty*, ccMoleculeProperty*, ccMoleculeProperty*>(std::__1::allocator<ccMoleculeProperty>&, ccMoleculeProperty*, ccMoleculeProperty*, ccMoleculeProperty*)` | `CoreChemistry` | 34 | Complex |
| `ccNormalize(ccMolecule&, unsigned short, ccErr**)` | `CoreChemistry` | 72 | Complex |
| `ccNormalize(ccMoleculeOrReaction&, unsigned short, ccErr**, std::__1::vector<ccNormalizationOutput, std::__1::allocator<ccNormalizationOutput>>*, std::__1::vector<ccNormalizationRule, std::__1::allocator<ccNormalizationRule>>*)` | `CoreChemistry` | 195 | Complex |
| `SetOrder(ccMolecule&, int, ccBondCode)` | `CoreChemistry` | 140 | Complex |
| `ccRemoveEitherStereoFromRingBonds(ccMolecule&, bool)` | `CoreChemistry` | 159 | Complex |
| `Normalize_CleaveIntoSalts_MetalShouldBeCleaved(ccMolecule const&, int, bool)` | `CoreChemistry` | 170 | Complex |
| `Normalize_CleaveIntoSalts_PairShouldBeCleaved(ccMolecule const&, ccNormalizationInfo const&, int, int, bool)` | `CoreChemistry` | 489 | Complex |
| `CleaveMetalHydrides(int, ccMolecule&, ccAdj const&, ccVal const&, ccSet&, ccSet&)` | `CoreChemistry` | 160 | Complex |
| `CanChangeChargeOrSBO(ccMolecule const&, int, int, int, bool)` | `CoreChemistry` | 163 | Complex |
| `NumBondedHalogens(int, ccMolecule const&, ccAdj const&)` | `CoreChemistry` | 56 | Complex |
| `ChangeOrder(ccMolecule&, int, int)` | `CoreChemistry` | 23 | Medium |
| `ConsumeOrTransferHydrogenOnAtom(ccMolecule&, int, int, ccSet*)` | `CoreChemistry` | 139 | Complex |
| `AlignToTemplate(ccMolecule*, ccMolecule const*, std::__1::vector<int, std::__1::allocator<int>> const&, bool)` | `CoreChemistry` | 1020 | Complex |
| `WholeToComponentSets(ccMoleculeOrReaction const*, ccSet const&, ccSet const&, std::__1::map<ccMolecule const*, ccSet, std::__1::less<ccMolecule const*>, std::__1::allocator<std::__1::pair<ccMolecule const* const, ccSet>>>*, std::__1::map<ccMolecule const*, ccSet, std::__1::less<ccMolecule const*>, std::__1::allocator<std::__1::pair<ccMolecule const* const, ccSet>>>*)` | `CoreChemistry` | 144 | Complex |
| `Alpha_AA_W(ccMoleculeOrReaction const*, ccSet const&)` | `CoreChemistry` | 110 | Complex |
| `Path_AA_W(ccMoleculeOrReaction const*, int, ccSet const&)` | `CoreChemistry` | 88 | Complex |
| `WholeToComponentATOMNO(ccMoleculeOrReaction const*, int const&, ccMolecule const**)` | `CoreChemistry` | 47 | Complex |
| `CountAtoms(std::__1::vector<ccMoleculeProperty*, std::__1::allocator<ccMoleculeProperty*>>, ccSet&, ccSet&)` | `CoreChemistry` | 51 | Complex |
| `TotalCharge(ccMolecule const&, ccSet const&)` | `CoreChemistry` | 35 | Complex |
| `FragsAreInSameProperty(ccMolecule const&, std::__1::vector<ccMoleculeProperty*, std::__1::allocator<ccMoleculeProperty*>>&, int, int)` | `CoreChemistry` | 40 | Complex |
| `TotalOpposingCharge(ccMolecule const&, int, ccSet const&)` | `CoreChemistry` | 58 | Complex |
| `void std::__1::vector<sgBondCleanup, std::__1::allocator<sgBondCleanup>>::__assign_with_size[abi:ue170006]<sgBondCleanup*, sgBondCleanup*>(sgBondCleanup*, sgBondCleanup*, long)` | `CoreChemistry` | 115 | Complex |
| `bool ReadFlagsCommonToAtomsAndBonds<ccBondFlags>(ccBondFlags&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&, ccErr**)` | `CoreChemistry` | 187 | Complex |
| `(anonymous namespace)::ClearParitiesOfSecondaryAtropisomericAtoms(ccMolecule&)` | `CoreChemistry` | 337 | Complex |
| `(anonymous namespace)::FindNonAromaticFourMemberedRingDelocBonds(ccMolecule*)` | `CoreChemistry` | 192 | Complex |
| `NumPlainCarbons(ccMolecule const&)` | `CoreChemistry` | 30 | Medium |
| `AllSingleBonds(ccMolecule const&)` | `CoreChemistry` | 33 | Complex |
| `NumAromaticBonds(ccMolecule const&)` | `CoreChemistry` | 34 | Complex |
| `IsAtomInPhenyl(ccMolecule const&, ccRingInfo const&, int, ccSet)` | `CoreChemistry` | 217 | Complex |
| `IsPlainCarbon(ccMolecule const&, int)` | `CoreChemistry` | 29 | Medium |
| `FindPathB(ccMolecule const&, int, int, ccSet const&, ccSet const&, ccSet&, std::__1::vector<std::__1::vector<int, std::__1::allocator<int>>, std::__1::allocator<std::__1::vector<int, std::__1::allocator<int>>>>*, std::__1::vector<int, std::__1::allocator<int>>*)` | `CoreChemistry` | 409 | Complex |
| `ccBondDistSquared(ccMolecule const&, int, Dimensions2or3)` | `CoreChemistry` | 24 | Medium |
| `ccGetAverageAtomSeparation(ccMolecule const&, ccSet const*, Dimensions2or3)` | `CoreChemistry` | 93 | Complex |
| `ccDistAA(ccMolecule const&, int, int, Dimensions2or3)` | `CoreChemistry` | 6 | Medium |
| `ccDistAASquared(ccMolecule const&, int, int, Dimensions2or3)` | `CoreChemistry` | 35 | Complex |
| `ccBondDist(ccMolecule const&, int, Dimensions2or3)` | `CoreChemistry` | 26 | Medium |
| `ccAtoA_Angle(ccMolecule const&, int, int)` | `CoreChemistry` | 29 | Medium |
| `ccAtoAtoA_Angle(ccMolecule const&, int, int, int)` | `CoreChemistry` | 78 | Complex |
| `ccTranslate(ccMolecule&, ccPoint3D const&, ccSet const*)` | `CoreChemistry` | 54 | Complex |
| `ccRotate_Z(ccMolecule&, ccPoint2D const&, double, ccSet const*)` | `CoreChemistry` | 7 | Medium |
| `ccRotate_Util(ccMolecule&, ccPoint2D const&, double, bool, bool, ccSet const*)` | `CoreChemistry` | 92 | Complex |
| `ccRecflect_X(ccMolecule&, ccPoint2D const&, ccSet const*)` | `CoreChemistry` | 5 | Medium |
| `ccRecflect_Y(ccMolecule&, ccPoint2D const&, ccSet const*)` | `CoreChemistry` | 5 | Medium |
| `ccClosestAtom(ccMolecule const&, int, ccSet const&, ccPoint2D*)` | `CoreChemistry` | 29 | Medium |
| `ccClosestAtom(ccMolecule const&, ccPoint2D const&, ccSet const*, ccPoint2D*)` | `CoreChemistry` | 72 | Complex |
| `ccBondsAreInSameRing(ccRingInfo const&, int, int)` | `CoreChemistry` | 36 | Complex |
| `ccStripRings(ccMolecule&)` | `CoreChemistry` | 122 | Complex |
| `ccRenameRGroup_ByMap(ccMolecule&, std::__1::map<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::less<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>, std::__1::allocator<std::__1::pair<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>>> const&)` | `CoreChemistry` | 58 | Complex |
| `ccRenameRGroup(ccMolecule&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>)` | `CoreChemistry` | 103 | Complex |
| `ccComputeLongestPath(ccMolecule const&, std::__1::pair<ccSet, std::__1::vector<int, std::__1::allocator<int>>>&, int, ccSet const*, ccSet const*)` | `CoreChemistry` | 205 | Complex |
| `ccComputeLongestPath_Disjoint(ccMolecule const&, std::__1::pair<ccSet, std::__1::vector<int, std::__1::allocator<int>>>&, int, ccSet const&, ccSet const*)` | `CoreChemistry` | 191 | Complex |
| `TallyStoichiometry(std::__1::vector<ccMoleculeProperty*, std::__1::allocator<ccMoleculeProperty*>> const&, int)` | `CoreChemistry` | 38 | Complex |
| `CountStoichiometryRecursive(ccMoleculeProperty const*, std::__1::unique_ptr<std::__1::vector<double, std::__1::allocator<double>>, std::__1::default_delete<std::__1::vector<double, std::__1::allocator<double>>>>&, int)` | `CoreChemistry` | 63 | Complex |
| `ccKekulize(ccMolecule&, ccSet const*, bool*)` | `CoreChemistry` | 67 | Complex |
| `ccDekekulize(ccMolecule&, unsigned int)` | `CoreChemistry` | 25 | Medium |
| `ccProvideSingleMissingLink(ccMolecule const&, int)` | `CoreChemistry` | 103 | Complex |
| `GetFormulaStringForProperties(ccMolecule const&, ccSet, std::__1::vector<ccMoleculeProperty*, std::__1::allocator<ccMoleculeProperty*>> const&, std::__1::vector<unsigned char, std::__1::allocator<unsigned char>>*, bool, bool)` | `CoreChemistry` | 610 | Complex |
| `(anonymous namespace)::RequiresNormalization(ccMolecule const&)` | `CoreChemistry` | 40 | Complex |
| `(anonymous namespace)::RequiresRemoval(ccMolecule const&)` | `CoreChemistry` | 34 | Complex |
| `ccMolfileToMol(MDLMolFile*, int, std::__1::vector<int, std::__1::allocator<int>>*, ccErr**)` | `CoreChemistry` | 858 | Complex |
| `ccMolfileToMol(std::__1::basic_istream<char, std::__1::char_traits<char>>*, int, std::__1::vector<int, std::__1::allocator<int>>*, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, ccErr**)` | `CoreChemistry` | 157 | Complex |
| `WriteOneMoleculeProperty(ccMolecule const*, ccMoleculeProperty*, ccMoleculeProperty*, std::__1::vector<MDLConnTabSGroup, std::__1::allocator<MDLConnTabSGroup>>&, std::__1::map<ccMoleculeProperty*, int, std::__1::less<ccMoleculeProperty*>, std::__1::allocator<std::__1::pair<ccMoleculeProperty* const, int>>>&, std::__1::map<int, int, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, int>>>&, ccCoordScaler_BondLength const&)` | `CoreChemistry` | 786 | Complex |
| `ccMolToMolfile(CdxMol const&, std::__1::vector<int, std::__1::allocator<int>> const*, int, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | `CoreChemistry` | 111 | Complex |
| `ccMolToMolfile(ccMoleculeOrReaction const*, std::__1::vector<int, std::__1::allocator<int>> const*, int, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | `CoreChemistry` | 126 | Complex |
| `ccMolToMolfile_GetVersion(ccMoleculeOrReaction const*, int)` | `CoreChemistry` | 69 | Complex |
| `void std::__1::vector<ccMolecule const*, std::__1::allocator<ccMolecule const*>>::__init_with_size[abi:ue170006]<ccMolecule const**, ccMolecule const**>(ccMolecule const**, ccMolecule const**, unsigned long)` | `CoreChemistry` | 30 | Medium |
| `(anonymous namespace)::RemoveCertainAtomsFromQuery(ccMolecule&, std::__1::vector<int, std::__1::allocator<int>> const&)` | `CoreChemistry` | 49 | Complex |
| `(anonymous namespace)::RunQuery(ccMolecule const&, ccMoleculeOrReaction const&)` | `CoreChemistry` | 43 | Complex |
| `(anonymous namespace)::PopulateResult(ccMolecule const&, std::__1::pair<int, NucleicAcidBaseHydrogenBondAnalyzer::HBRole>&, std::__1::vector<AbasHitMapPerComponent, std::__1::allocator<AbasHitMapPerComponent>> const&, int, int, NucleicAcidBaseHydrogenBondAnalyzer::HBRole)` | `CoreChemistry` | 358 | Complex |
| `Electroneg_Atom(ccMolecule const&, int, int)` | `CoreChemistry` | 18 | Medium |
| `CalcEWG(ccMolecule const&)` | `CoreChemistry` | 200 | Complex |
| `CalcEDG(ccMolecule const&)` | `CoreChemistry` | 190 | Complex |
| `ImportElementProperties(ccMolecule&, int, ccAtom**, ccQueryAtom**, CDXNode const*, CdxToCcFragPostProcessing&)` | `CoreChemistry` | 163 | Complex |
| `CcToCdx_BondType(CDXBond*, ccBondCode)` | `CoreChemistry` | 31 | Medium |
| `CcMoleculeToCdx(ccMoleculeOrReaction const&, char const*, std::__1::map<ccMolecule const*, std::__1::vector<int, std::__1::allocator<int>>, std::__1::less<ccMolecule const*>, std::__1::allocator<std::__1::pair<ccMolecule const* const, std::__1::vector<int, std::__1::allocator<int>>>>>*, std::__1::map<ccMolecule const*, std::__1::vector<int, std::__1::allocator<int>>, std::__1::less<ccMolecule const*>, std::__1::allocator<std::__1::pair<ccMolecule const* const, std::__1::vector<int, std::__1::allocator<int>>>>>*, unsigned int, bool, ccRect2D const*, ccDrawingSettings const*)` | `CoreChemistry` | 47 | Complex |
| `CcSerializeCdx(ccMolecule const&, CDXDataSink&, char const*)` | `CoreChemistry` | 68 | Complex |
| `void std::__1::map<ccMolecule const*, std::__1::map<int, int, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, int>>>, std::__1::less<ccMolecule const*>, std::__1::allocator<std::__1::pair<ccMolecule const* const, std::__1::map<int, int, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, int>>>>>>::insert[abi:ue170006]<std::__1::__map_const_iterator<std::__1::__tree_const_iterator<std::__1::__value_type<ccMolecule const*, std::__1::map<int, int, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, int>>>>, std::__1::__tree_node<std::__1::__value_type<ccMolecule const*, std::__1::map<int, int, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, int>>>>, void*>*, long>>>(std::__1::__map_const_iterator<std::__1::__tree_const_iterator<std::__1::__value_type<ccMolecule const*, std::__1::map<int, int, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, int>>>>, std::__1::__tree_node<std::__1::__value_type<ccMolecule const*, std::__1::map<int, int, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, int>>>>, void*>*, long>>, std::__1::__map_const_iterator<std::__1::__tree_const_iterator<std::__1::__value_type<ccMolecule const*, std::__1::map<int, int, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, int>>>>, std::__1::__tree_node<std::__1::__value_type<ccMolecule const*, std::__1::map<int, int, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, int>>>>, void*>*, long>>)` | `CoreChemistry` | 33 | Complex |
| `void std::__1::__tree<std::__1::__value_type<ccMolecule const*, std::__1::map<int, int, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, int>>>>, std::__1::__map_value_compare<ccMolecule const*, std::__1::__value_type<ccMolecule const*, std::__1::map<int, int, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, int>>>>, std::__1::less<ccMolecule const*>, true>, std::__1::allocator<std::__1::__value_type<ccMolecule const*, std::__1::map<int, int, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, int>>>>>>::__assign_multi<std::__1::__tree_const_iterator<std::__1::__value_type<ccMolecule const*, std::__1::map<int, int, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, int>>>>, std::__1::__tree_node<std::__1::__value_type<ccMolecule const*, std::__1::map<int, int, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, int>>>>, void*>*, long>>(std::__1::__tree_const_iterator<std::__1::__value_type<ccMolecule const*, std::__1::map<int, int, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, int>>>>, std::__1::__tree_node<std::__1::__value_type<ccMolecule const*, std::__1::map<int, int, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, int>>>>, void*>*, long>, std::__1::__tree_const_iterator<std::__1::__value_type<ccMolecule const*, std::__1::map<int, int, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, int>>>>, std::__1::__tree_node<std::__1::__value_type<ccMolecule const*, std::__1::map<int, int, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, int>>>>, void*>*, long>)` | `CoreChemistry` | 99 | Complex |
| `(anonymous namespace)::CovalentBondPredictor::ConvertNonRingDelocalizedBonds(ccMolecule&) const` | `CoreChemistry` | 172 | Complex |
| `(anonymous namespace)::CovalentBondPredictor::RemoveStrayAromaticity(ccMolecule&) const` | `CoreChemistry` | 216 | Complex |
| `(anonymous namespace)::CovalentBondPredictor::RemoveStrayAtoms(ccMolecule&) const` | `CoreChemistry` | 79 | Complex |
| `(anonymous namespace)::CovalentBondPredictor::GetSumOfBondOrders(ccMolecule const&, int) const` | `CoreChemistry` | 83 | Complex |
| `(anonymous namespace)::CovalentBondPredictor::GetPreferredValence(ccMolecule const&, int) const` | `CoreChemistry` | 18 | Medium |
| `_CleanNumH` | `CoreChemistry` | 14 | Medium |
| `_CleanCt` | `CoreChemistry` | 9 | Medium |
| `_CleanIsoSortKeys` | `CoreChemistry` | 13 | Medium |

## 2. 核心函数汇编

### `GetAnglesForRingBySize(ccRingInfo const&, int, double, ccSet const&, bool, cs::CW_Sense, std::__1::vector<SDGMacrocycle, std::__1::allocator<SDGMacrocycle>>&)`

- **符号原名**：`__ZL22GetAnglesForRingBySizeRK10ccRingInfoidRK5ccSetbN2cs8CW_SenseERNSt3__16vectorI13SDGMacrocycleNS7_9allocatorIS9_EEEE` (7409 行, 来自 `CoreChemistry`)

```asm
00000000001e8dd8	stp	d13, d12, [sp, #-0x90]!
00000000001e8ddc	stp	d11, d10, [sp, #0x10]
00000000001e8de0	stp	d9, d8, [sp, #0x20]
00000000001e8de4	stp	x28, x27, [sp, #0x30]
00000000001e8de8	stp	x26, x25, [sp, #0x40]
00000000001e8dec	stp	x24, x23, [sp, #0x50]
00000000001e8df0	stp	x22, x21, [sp, #0x60]
00000000001e8df4	stp	x20, x19, [sp, #0x70]
00000000001e8df8	stp	x29, x30, [sp, #0x80]
00000000001e8dfc	add	x29, sp, #0x80
00000000001e8e00	sub	sp, sp, #0x5f0
00000000001e8e04	mov	x20, x5
00000000001e8e08	str	w4, [sp, #0x8c]
00000000001e8e0c	mov	x26, x3
00000000001e8e10	mov	x19, x2
00000000001e8e14	fmov	d8, d0
00000000001e8e18	mov	x25, x1
00000000001e8e1c	mov	x21, x0
00000000001e8e20	adrp	x8, 1980 ; 0x9a4000
00000000001e8e24	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000001e8e28	ldr	x8, [x8]
00000000001e8e2c	stur	x8, [x29, #-0x90]
00000000001e8e30	ldr	x8, [x0, #0x420]
00000000001e8e34	ldr	x0, [x8, w1, sxtw #3]
00000000001e8e38	add	x1, x21, #0x210
00000000001e8e3c	add	x8, sp, #0x150
00000000001e8e40	bl	__ZNK5ccSetanERKS_
00000000001e8e44	add	x8, sp, #0xf8
00000000001e8e48	add	x1, sp, #0x150
00000000001e8e4c	str	x21, [sp, #0x68]
00000000001e8e50	mov	x0, x21
00000000001e8e54	mov	w2, #0x0
00000000001e8e58	mov	w3, #0x0
00000000001e8e5c	bl	__ZNK10ccRingInfo13GetAtomsRingsERK5ccSetNS_16FindRingAtomTypeENS_8RingTypeE
00000000001e8e60	str	x19, [sp, #0x38]
00000000001e8e64	add	x0, sp, #0x150
00000000001e8e68	bl	__ZN5ccSetD1Ev
00000000001e8e6c	add	x0, sp, #0xf8
00000000001e8e70	mov	w1, #-0x1
00000000001e8e74	bl	__ZNK5ccSet7NextMemEi
00000000001e8e78	mov	x24, x0
00000000001e8e7c	mov	w23, #0x0
00000000001e8e80	mov	w21, #0x0
00000000001e8e84	mov	w27, #0x0
00000000001e8e88	mov	w28, #0x0
00000000001e8e8c	sxtw	x8, w25
00000000001e8e90	str	x8, [sp, #0x60]
00000000001e8e94	cmn	w24, #0x1
00000000001e8e98	b.eq	0x1e8f60
00000000001e8e9c	ldp	x9, x8, [sp, #0x60]
00000000001e8ea0	ldr	x8, [x8, #0x420]
00000000001e8ea4	ldr	x0, [x8, w24, sxtw #3]
00000000001e8ea8	ldr	x1, [x8, x9, lsl #3]
00000000001e8eac	bl	__ZNK5ccSet16IntersectionSizeERKS_
00000000001e8eb0	sxtw	x19, w24
00000000001e8eb4	ldr	x8, [sp, #0x68]
00000000001e8eb8	ldr	x8, [x8, #0x420]
00000000001e8ebc	ldr	x25, [x8, x19, lsl #3]
00000000001e8ec0	cmp	w0, #0x3
00000000001e8ec4	b.ne	0x1e8efc
00000000001e8ec8	ldr	w0, [x25, #0x54]
00000000001e8ecc	tbz	w0, #0x1f, 0x1e8edc
00000000001e8ed0	mov	x0, x25
00000000001e8ed4	bl	__ZNK5ccSet14CountTotalBitsEv
00000000001e8ed8	str	w0, [x25, #0x54]
00000000001e8edc	cmp	w0, #0x4
00000000001e8ee0	b.eq	0x1e8f48
00000000001e8ee4	cmp	w0, #0x5
00000000001e8ee8	b.eq	0x1e8f40
00000000001e8eec	cmp	w0, #0x6
00000000001e8ef0	b.ne	0x1e8f4c
00000000001e8ef4	add	w21, w21, #0x1
00000000001e8ef8	b	0x1e8f4c
00000000001e8efc	ldr	x9, [sp, #0x60]
00000000001e8f00	ldr	x1, [x8, x9, lsl #3]
00000000001e8f04	mov	x0, x25
00000000001e8f08	bl	__ZNK5ccSet16IntersectionSizeERKS_
00000000001e8f0c	cmp	w0, #0x4
00000000001e8f10	b.ne	0x1e8f4c
00000000001e8f14	ldr	x8, [sp, #0x68]
00000000001e8f18	ldr	x8, [x8, #0x420]
00000000001e8f1c	ldr	x25, [x8, x19, lsl #3]
00000000001e8f20	ldr	w0, [x25, #0x54]
00000000001e8f24	tbz	w0, #0x1f, 0x1e8f34
00000000001e8f28	mov	x0, x25
00000000001e8f2c	bl	__ZNK5ccSet14CountTotalBitsEv
00000000001e8f30	str	w0, [x25, #0x54]
00000000001e8f34	cmp	w0, #0x6
00000000001e8f38	cinc	w23, w23, eq
00000000001e8f3c	b	0x1e8f4c
00000000001e8f40	add	w27, w27, #0x1
00000000001e8f44	b	0x1e8f4c
00000000001e8f48	add	w28, w28, #0x1
00000000001e8f4c	add	x0, sp, #0xf8
00000000001e8f50	mov	x1, x24
00000000001e8f54	bl	__ZNK5ccSet7NextMemEi
00000000001e8f58	mov	x24, x0
00000000001e8f5c	b	0x1e8e94
00000000001e8f60	ldp	x9, x8, [sp, #0x60]
00000000001e8f64	ldr	x8, [x8, #0x420]
00000000001e8f68	ldr	x25, [x8, x9, lsl #3]
00000000001e8f6c	ldr	w0, [x25, #0x54]
00000000001e8f70	tbz	w0, #0x1f, 0x1e8f80
00000000001e8f74	mov	x0, x25
00000000001e8f78	bl	__ZNK5ccSet14CountTotalBitsEv
00000000001e8f7c	str	w0, [x25, #0x54]
00000000001e8f80	sub	w8, w0, #0x7
00000000001e8f84	cmp	w8, #0xa
00000000001e8f88	str	x20, [sp, #0x50]
00000000001e8f8c	b.hi	0x1e97a0
00000000001e8f90	adrp	x9, 1909 ; 0x95d000
00000000001e8f94	add	x9, x9, #0x840
00000000001e8f98	adr	x10, #16
00000000001e8f9c	ldrh	w11, [x9, x8, lsl #1]
00000000001e8fa0	add	x10, x10, x11, lsl #2
00000000001e8fa4	br	x10
00000000001e8fa8	adrp	x8, 1909 ; 0x95d000
00000000001e8fac	add	x8, x8, #0x858
00000000001e8fb0	ldp	q0, q1, [x8]
00000000001e8fb4	stp	q0, q1, [sp, #0x150]
00000000001e8fb8	ldr	q0, [x8, #0x20]
00000000001e8fbc	str	q0, [sp, #0x170]
00000000001e8fc0	ldr	x8, [x8, #0x30]
00000000001e8fc4	str	x8, [sp, #0x180]
00000000001e8fc8	add	x0, sp, #0x430
00000000001e8fcc	add	x2, sp, #0x150
00000000001e8fd0	mov	w1, #0x7
00000000001e8fd4	fmov	d0, d8
00000000001e8fd8	ldr	w4, [sp, #0x8c]
00000000001e8fdc	mov	w3, #0x1
00000000001e8fe0	bl	__ZN13SDGMacrocycleC2EiPddbN2cs8CW_SenseE
00000000001e8fe4	ldp	x8, x9, [x20, #0x8]
00000000001e8fe8	cmp	x8, x9
00000000001e8fec	b.hs	0x1eb4fc
00000000001e8ff0	stp	xzr, xzr, [x8, #0x10]
00000000001e8ff4	stp	xzr, xzr, [x8]
00000000001e8ff8	ldr	x9, [sp, #0x430]
00000000001e8ffc	str	x9, [x8]
00000000001e9000	ldr	x9, [sp, #0x438]
00000000001e9004	str	x9, [x8, #0x8]
00000000001e9008	ldr	x9, [sp, #0x440]
00000000001e900c	str	x9, [x8, #0x10]
00000000001e9010	str	xzr, [sp, #0x438]
00000000001e9014	str	xzr, [sp, #0x430]
00000000001e9018	stp	xzr, xzr, [x8, #0x20]
00000000001e901c	ldr	x9, [sp, #0x448]
00000000001e9020	str	x9, [x8, #0x18]
00000000001e9024	ldr	x9, [sp, #0x450]
00000000001e9028	str	x9, [x8, #0x20]
00000000001e902c	ldr	x9, [sp, #0x458]
00000000001e9030	str	x9, [x8, #0x28]
00000000001e9034	str	xzr, [sp, #0x440]
00000000001e9038	str	xzr, [sp, #0x448]
00000000001e903c	str	xzr, [sp, #0x450]
00000000001e9040	str	xzr, [sp, #0x458]
00000000001e9044	ldrb	w9, [sp, #0x460]
00000000001e9048	strb	w9, [x8, #0x30]
00000000001e904c	add	x8, x8, #0x38
00000000001e9050	str	x8, [x20, #0x8]
00000000001e9054	b	0x1eb518
00000000001e9058	cmp	w23, #0x1
00000000001e905c	b.lt	0x1ed3d4
00000000001e9060	add	w8, w27, w21
00000000001e9064	add	w8, w8, w28
00000000001e9068	cmp	w8, #0x1
00000000001e906c	b.lt	0x1ed3d4
00000000001e9070	adrp	x8, 1908 ; 0x95d000
00000000001e9074	add	x8, x8, #0xac8
00000000001e9078	ldp	q0, q1, [x8, #0x20]
00000000001e907c	stp	q0, q1, [sp, #0x170]
00000000001e9080	ldr	q0, [x8, #0x40]
00000000001e9084	str	q0, [sp, #0x190]
00000000001e9088	ldr	x9, [x8, #0x50]
00000000001e908c	str	x9, [sp, #0x1a0]
00000000001e9090	ldp	q0, q1, [x8]
00000000001e9094	stp	q0, q1, [sp, #0x150]
00000000001e9098	add	x0, sp, #0x430
00000000001e909c	add	x2, sp, #0x150
00000000001e90a0	mov	w1, #0xb
00000000001e90a4	fmov	d0, d8
00000000001e90a8	mov	w3, #0x0
00000000001e90ac	ldr	w4, [sp, #0x8c]
00000000001e90b0	bl	__ZN13SDGMacrocycleC2EiPddbN2cs8CW_SenseE
00000000001e90b4	ldp	x8, x9, [x20, #0x8]
00000000001e90b8	cmp	x8, x9
00000000001e90bc	b.hs	0x1ed3a8
00000000001e90c0	stp	xzr, xzr, [x8, #0x10]
00000000001e90c4	stp	xzr, xzr, [x8]
00000000001e90c8	ldr	x9, [sp, #0x430]
00000000001e90cc	str	x9, [x8]
00000000001e90d0	ldr	x9, [sp, #0x438]
00000000001e90d4	str	x9, [x8, #0x8]
00000000001e90d8	ldr	x9, [sp, #0x440]
00000000001e90dc	str	x9, [x8, #0x10]
00000000001e90e0	str	xzr, [sp, #0x438]
00000000001e90e4	str	xzr, [sp, #0x430]
00000000001e90e8	stp	xzr, xzr, [x8, #0x20]
00000000001e90ec	ldr	x9, [sp, #0x448]
00000000001e90f0	str	x9, [x8, #0x18]
00000000001e90f4	ldr	x9, [sp, #0x450]
00000000001e90f8	str	x9, [x8, #0x20]
00000000001e90fc	ldr	x9, [sp, #0x458]
00000000001e9100	str	x9, [x8, #0x28]
00000000001e9104	str	xzr, [sp, #0x440]
00000000001e9108	str	xzr, [sp, #0x448]
00000000001e910c	str	xzr, [sp, #0x450]
00000000001e9110	str	xzr, [sp, #0x458]
00000000001e9114	ldrb	w9, [sp, #0x460]
00000000001e9118	strb	w9, [x8, #0x30]
00000000001e911c	add	x8, x8, #0x38
00000000001e9120	str	x8, [x20, #0x8]
00000000001e9124	b	0x1ed3c4
00000000001e9128	adrp	x8, 1909 ; 0x95e000
00000000001e912c	add	x8, x8, #0x7f8
00000000001e9130	ldp	q0, q1, [x8, #0x40]
00000000001e9134	stp	q0, q1, [sp, #0x190]
00000000001e9138	ldp	q0, q1, [x8, #0x60]
00000000001e913c	stp	q0, q1, [sp, #0x1b0]
00000000001e9140	ldp	q0, q1, [x8]
00000000001e9144	stp	q0, q1, [sp, #0x150]
00000000001e9148	ldp	q0, q1, [x8, #0x20]
00000000001e914c	stp	q0, q1, [sp, #0x170]
00000000001e9150	add	x0, sp, #0x430
00000000001e9154	add	x2, sp, #0x150
00000000001e9158	mov	w1, #0x10
00000000001e915c	fmov	d0, d8
00000000001e9160	mov	w3, #0x0
00000000001e9164	ldr	w4, [sp, #0x8c]
00000000001e9168	bl	__ZN13SDGMacrocycleC2EiPddbN2cs8CW_SenseE
00000000001e916c	mov	x22, x20
00000000001e9170	ldr	x9, [x22, #0x10]!
00000000001e9174	ldur	x8, [x22, #-0x8]
00000000001e9178	cmp	x8, x9
00000000001e917c	b.hs	0x1eb240
00000000001e9180	stp	xzr, xzr, [x8, #0x10]
00000000001e9184	stp	xzr, xzr, [x8]
00000000001e9188	ldr	x9, [sp, #0x430]
00000000001e918c	str	x9, [x8]
00000000001e9190	ldr	x9, [sp, #0x438]
00000000001e9194	str	x9, [x8, #0x8]
00000000001e9198	ldr	x9, [sp, #0x440]
00000000001e919c	str	x9, [x8, #0x10]
00000000001e91a0	str	xzr, [sp, #0x438]
00000000001e91a4	str	xzr, [sp, #0x430]
00000000001e91a8	stp	xzr, xzr, [x8, #0x20]
00000000001e91ac	ldr	x9, [sp, #0x448]
00000000001e91b0	str	x9, [x8, #0x18]
00000000001e91b4	ldr	x9, [sp, #0x450]
00000000001e91b8	str	x9, [x8, #0x20]
00000000001e91bc	ldr	x9, [sp, #0x458]
```

### `GetIsotopeString(ccMolecule const&, SNNamedObject const*, ccSet const*, ccSet const*, ccSet const*)`

- **符号原名**：`__Z16GetIsotopeStringRK10ccMoleculePK13SNNamedObjectPK5ccSetS7_S7_` (3218 行, 来自 `CoreChemistry`)

```asm
000000000028a998	stp	d11, d10, [sp, #-0x80]!
000000000028a99c	stp	d9, d8, [sp, #0x10]
000000000028a9a0	stp	x28, x27, [sp, #0x20]
000000000028a9a4	stp	x26, x25, [sp, #0x30]
000000000028a9a8	stp	x24, x23, [sp, #0x40]
000000000028a9ac	stp	x22, x21, [sp, #0x50]
000000000028a9b0	stp	x20, x19, [sp, #0x60]
000000000028a9b4	stp	x29, x30, [sp, #0x70]
000000000028a9b8	add	x29, sp, #0x70
000000000028a9bc	sub	sp, sp, #0x9d0
000000000028a9c0	mov	x19, x4
000000000028a9c4	mov	x20, x3
000000000028a9c8	mov	x27, x2
000000000028a9cc	mov	x21, x1
000000000028a9d0	mov	x28, x0
000000000028a9d4	mov	x25, x8
000000000028a9d8	adrp	x8, 1818 ; 0x9a4000
000000000028a9dc	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
000000000028a9e0	ldr	x8, [x8]
000000000028a9e4	stur	x8, [x29, #-0x88]
000000000028a9e8	add	x0, sp, #0x8b0
000000000028a9ec	mov	w1, #-0x1
000000000028a9f0	bl	__ZN5ccSetC1Ei
000000000028a9f4	str	x21, [sp, #0xd0]
000000000028a9f8	cbz	x21, 0x28aa18
000000000028a9fc	ldrb	w8, [x21, #0x1d8]
000000000028aa00	cbz	w8, 0x28aa18
000000000028aa04	add	x1, x21, #0x180
000000000028aa08	add	x0, sp, #0x8b0
000000000028aa0c	bl	__ZN5ccSetaSERKS_
000000000028aa10	cbnz	x20, 0x28aa40
000000000028aa14	b	0x28aa4c
000000000028aa18	add	x8, sp, #0x858
000000000028aa1c	mov	x0, x28
000000000028aa20	mov	w1, #0x0
000000000028aa24	bl	__Z22GetNonStandardIsotopesRK10ccMoleculei
000000000028aa28	add	x0, sp, #0x8b0
000000000028aa2c	add	x1, sp, #0x858
000000000028aa30	bl	__ZN5ccSetaSERKS_
000000000028aa34	add	x0, sp, #0x858
000000000028aa38	bl	__ZN5ccSetD1Ev
000000000028aa3c	cbz	x20, 0x28aa4c
000000000028aa40	add	x0, sp, #0x8b0
000000000028aa44	mov	x1, x20
000000000028aa48	bl	__ZN5ccSetaNERKS_
000000000028aa4c	cbz	x19, 0x28aa5c
000000000028aa50	add	x0, sp, #0x8b0
000000000028aa54	mov	x1, x19
000000000028aa58	bl	__ZN5ccSetmIERKS_
000000000028aa5c	adrp	x1, 1675 ; 0x915000
000000000028aa60	add	x1, x1, #0x2f9 ; literal pool for: ""
000000000028aa64	mov	x0, x25
000000000028aa68	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000028aa6c	ldr	w8, [sp, #0x900]
000000000028aa70	cmn	w8, #0x1
000000000028aa74	b.eq	0x28d300
000000000028aa78	add	x0, sp, #0x858
000000000028aa7c	mov	w1, #-0x1
000000000028aa80	bl	__ZN5ccSetC1Ei
000000000028aa84	ldr	x8, [x28]
000000000028aa88	ldr	x8, [x8, #0x130]
000000000028aa8c	mov	x0, x28
000000000028aa90	blr	x8
000000000028aa94	sub	w2, w0, #0x1
000000000028aa98	add	x19, sp, #0x858
000000000028aa9c	add	x0, sp, #0x858
000000000028aaa0	mov	w1, #0x0
000000000028aaa4	bl	__ZN5ccSet9FillRangeEii
000000000028aaa8	cmp	x27, #0x0
000000000028aaac	csel	x24, x19, x27, eq
000000000028aab0	mov	x0, x28
000000000028aab4	bl	__ZNK10ccMolecule12GetAlphaSetsEv
000000000028aab8	add	x8, sp, #0x6f0
000000000028aabc	mov	x1, x24
000000000028aac0	bl	__ZNK5ccAlf8Alpha_AAERK5ccSet
000000000028aac4	add	x8, sp, #0x698
000000000028aac8	mov	x0, x28
000000000028aacc	mov	w1, #0x1
000000000028aad0	mov	w2, #0x0
000000000028aad4	str	x25, [sp, #0x28]
000000000028aad8	bl	__ZNK10ccMolecule14GetAtomsOfTypeEib
000000000028aadc	add	x8, sp, #0x748
000000000028aae0	add	x0, sp, #0x6f0
000000000028aae4	add	x1, sp, #0x698
000000000028aae8	bl	__ZNK5ccSetanERKS_
000000000028aaec	add	x8, sp, #0x7a0
000000000028aaf0	add	x1, sp, #0x748
000000000028aaf4	mov	x0, x24
000000000028aaf8	bl	__ZNK5ccSetplERKS_
000000000028aafc	add	x8, sp, #0x800
000000000028ab00	add	x0, sp, #0x7a0
000000000028ab04	add	x1, sp, #0x8b0
000000000028ab08	bl	__ZNK5ccSetanERKS_
000000000028ab0c	add	x0, sp, #0x7a0
000000000028ab10	bl	__ZN5ccSetD1Ev
000000000028ab14	add	x0, sp, #0x748
000000000028ab18	bl	__ZN5ccSetD1Ev
000000000028ab1c	add	x0, sp, #0x698
000000000028ab20	bl	__ZN5ccSetD1Ev
000000000028ab24	add	x0, sp, #0x6f0
000000000028ab28	bl	__ZN5ccSetD1Ev
000000000028ab2c	ldr	x8, [sp, #0xd0]
000000000028ab30	cbz	x8, 0x28ac54
000000000028ab34	ldr	x9, [sp, #0xd0]
000000000028ab38	ldr	x8, [x9, #0x258]
000000000028ab3c	add	x20, x9, #0x260
000000000028ab40	cmp	x8, #0x0
000000000028ab44	csel	x8, x20, x8, eq
000000000028ab48	ldr	x8, [x8, #0x528]
000000000028ab4c	cbz	x8, 0x28ac54
000000000028ab50	ldr	x0, [x8, #0x298]
000000000028ab54	ldr	x8, [x0]
000000000028ab58	ldr	x8, [x8, #0x10]
000000000028ab5c	blr	x8
000000000028ab60	cbz	w0, 0x28ac54
000000000028ab64	ldr	x8, [sp, #0xd0]
000000000028ab68	ldr	x8, [x8, #0x258]
000000000028ab6c	cmp	x8, #0x0
000000000028ab70	csel	x1, x20, x8, eq
000000000028ab74	ldr	x19, [x1, #0x528]
000000000028ab78	mov	x0, x19
000000000028ab7c	bl	__ZNK17SNFunctionalGroup16FindSubstituentsERK15SNParentHydride
000000000028ab80	ldr	x22, [x19, #0x250]
000000000028ab84	ldr	x8, [sp, #0xd0]
000000000028ab88	ldr	x8, [x8, #0x258]
000000000028ab8c	cmp	x8, #0x0
000000000028ab90	csel	x1, x20, x8, eq
000000000028ab94	ldr	x19, [x1, #0x528]
000000000028ab98	mov	x0, x19
000000000028ab9c	bl	__ZNK17SNFunctionalGroup16FindSubstituentsERK15SNParentHydride
000000000028aba0	ldr	x8, [x19, #0x258]
000000000028aba4	cmp	x22, x8
000000000028aba8	b.eq	0x28ac54
000000000028abac	ldr	x0, [x22]
000000000028abb0	ldr	x8, [x0]
000000000028abb4	ldr	x8, [x8, #0x20]
000000000028abb8	blr	x8
000000000028abbc	ldr	x8, [x0]
000000000028abc0	ldr	x8, [x8, #0x130]
000000000028abc4	blr	x8
000000000028abc8	cmp	w0, #0x1
000000000028abcc	b.ne	0x28ac4c
000000000028abd0	ldr	x0, [x22]
000000000028abd4	ldr	x8, [x0]
000000000028abd8	ldr	x8, [x8, #0x20]
000000000028abdc	blr	x8
000000000028abe0	ldr	x8, [x0]
000000000028abe4	ldr	x8, [x8, #0x198]
000000000028abe8	mov	w1, #0x0
000000000028abec	blr	x8
000000000028abf0	ldr	w8, [x0, #0x14]
000000000028abf4	cmp	w8, #0x1
000000000028abf8	b.ne	0x28ac4c
000000000028abfc	ldr	x0, [x22]
000000000028ac00	ldr	x8, [x0]
000000000028ac04	ldr	x8, [x8, #0x20]
000000000028ac08	blr	x8
000000000028ac0c	ldr	x8, [x0]
000000000028ac10	ldr	x8, [x8, #0x198]
000000000028ac14	mov	w1, #0x0
000000000028ac18	blr	x8
000000000028ac1c	ldrh	w8, [x0, #0x38]
000000000028ac20	cbz	w8, 0x28ac4c
000000000028ac24	ldr	x0, [x22]
000000000028ac28	str	wzr, [sp, #0x7a0]
000000000028ac2c	ldr	x8, [x0]
000000000028ac30	ldr	x8, [x8, #0x58]
000000000028ac34	add	x1, sp, #0x7a0
000000000028ac38	blr	x8
000000000028ac3c	mov	x1, x0
000000000028ac40	add	x0, sp, #0x800
000000000028ac44	mov	w2, #0x0
000000000028ac48	bl	__ZN5ccSet6SetMemEib
000000000028ac4c	add	x22, x22, #0x8
000000000028ac50	b	0x28ab84
000000000028ac54	add	x8, sp, #0x680
000000000028ac58	str	xzr, [sp, #0x690]
000000000028ac5c	add	x8, x8, #0x8
000000000028ac60	str	xzr, [sp, #0x688]
000000000028ac64	str	x8, [sp, #0x8]
000000000028ac68	str	x8, [sp, #0x680]
000000000028ac6c	add	x0, sp, #0x800
000000000028ac70	mov	w1, #-0x1
000000000028ac74	bl	__ZNK5ccSet7NextMemEi
000000000028ac78	mov	x19, x0
000000000028ac7c	add	x21, sp, #0x908
000000000028ac80	add	x23, sp, #0x250
000000000028ac84	mov	w8, #-0x1
000000000028ac88	str	w8, [sp, #0x6c]
000000000028ac8c	adrp	x20, 1818 ; 0x9a4000
000000000028ac90	ldr	x20, [x20, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000028ac94	cmn	w19, #0x1
000000000028ac98	b.eq	0x28ae24
000000000028ac9c	ldr	x8, [x28]
000000000028aca0	ldr	x8, [x8, #0x198]
000000000028aca4	mov	x0, x28
000000000028aca8	mov	x1, x19
000000000028acac	blr	x8
000000000028acb0	ldr	w8, [x0, #0x14]
000000000028acb4	cmp	w8, #0x1
000000000028acb8	ldr	w8, [sp, #0x6c]
000000000028acbc	ccmn	w8, #0x1, #0x0, eq
000000000028acc0	b.eq	0x28ad34
000000000028acc4	bl	__Z11csGetPTablev
000000000028acc8	add	x21, sp, #0x908
000000000028accc	add	x23, sp, #0x250
000000000028acd0	mov	x22, x0
000000000028acd4	ldr	x8, [x28]
000000000028acd8	ldr	x8, [x8, #0x198]
000000000028acdc	mov	x0, x28
000000000028ace0	mov	x1, x19
000000000028ace4	blr	x8
000000000028ace8	ldr	w1, [x0, #0x14]
000000000028acec	mov	x0, x22
000000000028acf0	bl	__ZNK2cs15csPeriodicTable9GetSymbolEi
000000000028acf4	mov	x1, x0
000000000028acf8	str	x1, [sp, #0x7a0]
000000000028acfc	add	x0, sp, #0x680
000000000028ad00	add	x3, sp, #0x7a0
000000000028ad04	add	x4, sp, #0x748
000000000028ad08	mov	x2, x20
000000000028ad0c	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE5ccSetEENS_19__map_value_compareIS7_S9_NS_4lessIS7_EELb1EEENS5_IS9_EEE25__emplace_unique_key_argsIS7_JRKNS_21piecewise_construct_tENS_5tupleIJRKS7_EEENSK_IJEEEEEENS_4pairINS_15__tree_iteratorIS9_PNS_11__tree_nodeIS9_PvEElEEbEERKT_DpOT0_
000000000028ad10	add	x0, x0, #0x38
000000000028ad14	mov	x1, x19
000000000028ad18	mov	w2, #0x1
000000000028ad1c	bl	__ZN5ccSet6SetMemEib
000000000028ad20	add	x0, sp, #0x800
000000000028ad24	mov	x1, x19
000000000028ad28	bl	__ZNK5ccSet7NextMemEi
000000000028ad2c	mov	x19, x0
000000000028ad30	b	0x28ac94
000000000028ad34	ldr	x0, [sp, #0xd0]
000000000028ad38	cbz	x0, 0x28add0
000000000028ad3c	ldr	x8, [x0]
000000000028ad40	ldr	x8, [x8, #0x10]
000000000028ad44	blr	x8
000000000028ad48	cbz	w0, 0x28add0
000000000028ad4c	ldr	x0, [sp, #0xd0]
000000000028ad50	ldr	x8, [x0]
000000000028ad54	ldr	x8, [x8, #0x220]
000000000028ad58	blr	x8
000000000028ad5c	mov	x22, x0
000000000028ad60	ldr	x0, [sp, #0xd0]
000000000028ad64	ldr	x8, [x0]
000000000028ad68	ldr	x8, [x8, #0x220]
000000000028ad6c	blr	x8
000000000028ad70	mov	x0, x22
000000000028ad74	mov	w1, #-0x1
000000000028ad78	bl	__ZNK5ccSet7NextMemEi
000000000028ad7c	mov	x22, x0
```

### `(anonymous namespace)::DoReverseABASMatch(ccReaction const*, std::__1::vector<ccMolecule const*, std::__1::allocator<ccMolecule const*>>&, std::__1::vector<ccMolecule*, std::__1::allocator<ccMolecule*>>&, ccMolecule const&, std::__1::vector<int, std::__1::allocator<int>> const&, bool, int, std::__1::map<ccComponentAtom, std::__1::set<ccComponentAtom, std::__1::less<ccComponentAtom>, std::__1::allocator<ccComponentAtom>>, std::__1::less<ccComponentAtom>, std::__1::allocator<std::__1::pair<ccComponentAtom const, std::__1::set<ccComponentAtom, std::__1::less<ccComponentAtom>, std::__1::allocator<ccComponentAtom>>>>> const&)`

- **符号原名**：`__ZN12_GLOBAL__N_118DoReverseABASMatchEPK10ccReactionRNSt3__16vectorIPK10ccMoleculeNS3_9allocatorIS7_EEEERNS4_IPS5_NS8_ISC_EEEERS6_RKNS4_IiNS8_IiEEEEbiRKNS3_3mapI15ccComponentAtomNS3_3setISM_NS3_4lessISM_EENS8_ISM_EEEESP_NS8_INS3_4pairIKSM_SR_EEEEEE` (3132 行, 来自 `CoreChemistry`)

```asm
00000000000c95b0	stp	d9, d8, [sp, #-0x70]!
00000000000c95b4	stp	x28, x27, [sp, #0x10]
00000000000c95b8	stp	x26, x25, [sp, #0x20]
00000000000c95bc	stp	x24, x23, [sp, #0x30]
00000000000c95c0	stp	x22, x21, [sp, #0x40]
00000000000c95c4	stp	x20, x19, [sp, #0x50]
00000000000c95c8	stp	x29, x30, [sp, #0x60]
00000000000c95cc	add	x29, sp, #0x60
00000000000c95d0	sub	sp, sp, #0x600
00000000000c95d4	str	x5, [sp, #0x138]
00000000000c95d8	mov	x20, x4
00000000000c95dc	stp	x2, x1, [sp, #0x50]
00000000000c95e0	mov	x19, x0
00000000000c95e4	str	x8, [sp]
00000000000c95e8	str	xzr, [sp, #0x330]
00000000000c95ec	str	xzr, [sp, #0x328]
00000000000c95f0	str	xzr, [sp, #0x338]
00000000000c95f4	add	x8, sp, #0x310
00000000000c95f8	add	x8, x8, #0x8
00000000000c95fc	str	xzr, [sp, #0x320]
00000000000c9600	str	xzr, [sp, #0x318]
00000000000c9604	str	x8, [sp, #0x310]
00000000000c9608	str	xzr, [sp, #0x300]
00000000000c960c	str	xzr, [sp, #0x2f8]
00000000000c9610	str	xzr, [sp, #0x308]
00000000000c9614	ldr	x8, [x3]
00000000000c9618	ldr	x8, [x8, #0x138]
00000000000c961c	str	x3, [sp, #0x128]
00000000000c9620	mov	x0, x3
00000000000c9624	blr	x8
00000000000c9628	mov	x1, x0
00000000000c962c	add	x8, sp, #0x2a0
00000000000c9630	mov	x0, x20
00000000000c9634	bl	__ZN12_GLOBAL__N_114collectIndicesIiEE5ccSetRKNSt3__16vectorIT_NS2_9allocatorIS4_EEEEi
00000000000c9638	add	x0, sp, #0x280
00000000000c963c	mov	w1, #0x0
00000000000c9640	bl	__ZN15ccSearchOptionsC2Eb
00000000000c9644	ldr	w8, [sp, #0x280]
00000000000c9648	and	w8, w8, #0xfffffff3
00000000000c964c	mov	w9, #0xf00
00000000000c9650	movk	w9, #0x42, lsl #16
00000000000c9654	orr	w8, w8, w9
00000000000c9658	str	w8, [sp, #0x280]
00000000000c965c	str	xzr, [sp, #0x270]
00000000000c9660	str	xzr, [sp, #0x268]
00000000000c9664	str	xzr, [sp, #0x278]
00000000000c9668	ldp	x1, x2, [x19, #0xb8]
00000000000c966c	sub	x8, x2, x1
00000000000c9670	asr	x3, x8, #3
00000000000c9674	add	x0, sp, #0x268
00000000000c9678	bl	__ZNSt3__16vectorIP10ccMoleculeNS_9allocatorIS2_EEE16__init_with_sizeB8ue170006IPS2_S7_EEvT_T0_m
00000000000c967c	ldr	x9, [sp, #0x270]
00000000000c9680	ldr	x8, [sp, #0x268]
00000000000c9684	cmp	x9, x8
00000000000c9688	b.eq	0xc96d4
00000000000c968c	mov	x20, #0x0
00000000000c9690	mov	x21, #0x0
00000000000c9694	ldr	x1, [x8, x21, lsl #3]
00000000000c9698	mov	x0, x19
00000000000c969c	bl	__ZNK10ccReaction10IsReactantEPK10ccMolecule
00000000000c96a0	cbz	w0, 0xc96b8
00000000000c96a4	ldr	x8, [sp, #0x268]
00000000000c96a8	add	x1, x8, x20
00000000000c96ac	add	x0, sp, #0x310
00000000000c96b0	mov	x2, x1
00000000000c96b4	bl	__ZNSt3__16__treeIPK10ccMoleculeNS_4lessIS3_EENS_9allocatorIS3_EEE25__emplace_unique_key_argsIS3_JRKS3_EEENS_4pairINS_15__tree_iteratorIS3_PNS_11__tree_nodeIS3_PvEElEEbEERKT_DpOT0_
00000000000c96b8	add	x21, x21, #0x1
00000000000c96bc	ldr	x9, [sp, #0x270]
00000000000c96c0	ldr	x8, [sp, #0x268]
00000000000c96c4	sub	x9, x9, x8
00000000000c96c8	add	x20, x20, #0x8
00000000000c96cc	cmp	x21, x9, asr #3
00000000000c96d0	b.lo	0xc9694
00000000000c96d4	ldr	x8, [sp, #0x58]
00000000000c96d8	ldp	x8, x9, [x8]
00000000000c96dc	cmp	x9, x8
00000000000c96e0	b.eq	0xcc160
00000000000c96e4	mov	x10, #0x0
00000000000c96e8	mov	x24, #-0x5555555555555556
00000000000c96ec	movk	x24, #0x2aa, lsl #48
00000000000c96f0	sub	x12, x29, #0xe0
00000000000c96f4	add	x9, x12, #0x10
00000000000c96f8	str	x9, [sp, #0xd8]
00000000000c96fc	add	x11, x12, #0x20
00000000000c9700	add	x9, x12, #0x2c
00000000000c9704	str	x9, [sp, #0xc8]
00000000000c9708	add	x9, x12, #0x30
00000000000c970c	str	x9, [sp, #0xb8]
00000000000c9710	add	x9, x12, #0x48
00000000000c9714	stp	x11, x9, [sp, #0xa8]
00000000000c9718	add	x11, x12, #0x40
00000000000c971c	add	x9, x12, #0x58
00000000000c9720	stp	x9, x11, [sp, #0x118]
00000000000c9724	sub	x9, x29, #0xf8
00000000000c9728	add	x9, x9, #0x10
00000000000c972c	str	x9, [sp, #0x98]
00000000000c9730	add	x9, x12, #0x18
00000000000c9734	str	x9, [sp, #0xc0]
00000000000c9738	add	x9, sp, #0x190
00000000000c973c	add	x11, x9, #0x18
00000000000c9740	str	x11, [sp, #0x20]
00000000000c9744	add	x11, x9, #0x20
00000000000c9748	str	x11, [sp, #0x18]
00000000000c974c	add	x11, x9, #0x30
00000000000c9750	add	x9, x9, #0x48
00000000000c9754	str	x9, [sp, #0x10]
00000000000c9758	add	x9, sp, #0x3c8
00000000000c975c	add	x9, x9, #0x8
00000000000c9760	str	x9, [sp, #0x170]
00000000000c9764	add	x9, sp, #0x3b0
00000000000c9768	add	x9, x9, #0x8
00000000000c976c	str	x9, [sp, #0xf0]
00000000000c9770	add	x9, sp, #0x410
00000000000c9774	add	x9, x9, #0x10
00000000000c9778	stp	x11, x9, [sp, #0x40]
00000000000c977c	ldr	x9, [sp, #0x138]
00000000000c9780	add	x9, x9, #0x8
00000000000c9784	str	x9, [sp, #0x150]
00000000000c9788	add	x9, sp, #0x428
00000000000c978c	add	x9, x9, #0x10
00000000000c9790	str	x9, [sp, #0x60]
00000000000c9794	add	x9, sp, #0x178
00000000000c9798	add	x11, x9, #0x8
00000000000c979c	add	x9, sp, #0x3e0
00000000000c97a0	add	x9, x9, #0x10
00000000000c97a4	stp	x9, x11, [sp, #0x88]
00000000000c97a8	add	x9, sp, #0x3f8
00000000000c97ac	add	x11, x9, #0x10
00000000000c97b0	add	x9, sp, #0x498
00000000000c97b4	add	x9, x9, #0x10
00000000000c97b8	stp	x11, x9, [sp, #0x70]
00000000000c97bc	add	x9, sp, #0x4f0
00000000000c97c0	add	x11, x9, #0x38
00000000000c97c4	add	x9, sp, #0x328
00000000000c97c8	add	x9, x9, #0x10
00000000000c97cc	str	x9, [sp, #0x8]
00000000000c97d0	add	x9, x12, #0x8
00000000000c97d4	str	x9, [sp, #0xa0]
00000000000c97d8	add	x9, x12, #0x38
00000000000c97dc	stp	x9, x11, [sp, #0x30]
00000000000c97e0	adrp	x9, 2293 ; 0x9be000
00000000000c97e4	add	x9, x9, #0xed0
00000000000c97e8	add	x9, x9, #0x10
00000000000c97ec	str	x9, [sp, #0x28]
00000000000c97f0	ldr	x21, [x8, x10, lsl #3]
00000000000c97f4	ldr	x8, [sp, #0x50]
00000000000c97f8	ldr	x8, [x8]
00000000000c97fc	str	x10, [sp, #0x68]
00000000000c9800	ldr	x22, [x8, x10, lsl #3]
00000000000c9804	ldr	x8, [x22]
00000000000c9808	ldr	x8, [x8, #0x70]
00000000000c980c	mov	x0, x22
00000000000c9810	mov	w1, #0x1
00000000000c9814	blr	x8
00000000000c9818	ldr	x0, [sp, #0x128]
00000000000c981c	ldr	x8, [x0]
00000000000c9820	ldr	x8, [x8, #0x138]
00000000000c9824	blr	x8
00000000000c9828	mov	x19, x0
00000000000c982c	ldr	x8, [x21]
00000000000c9830	ldr	x8, [x8, #0x138]
00000000000c9834	mov	x0, x21
00000000000c9838	blr	x8
00000000000c983c	cmp	w0, w19
00000000000c9840	csel	w1, w0, w19, gt
00000000000c9844	add	x0, sp, #0x210
00000000000c9848	bl	__ZN5ccSetC1Ei
00000000000c984c	mov	w19, #0x0
00000000000c9850	ldr	x8, [x21]
00000000000c9854	ldr	x8, [x8, #0x138]
00000000000c9858	mov	x0, x21
00000000000c985c	blr	x8
00000000000c9860	cmp	w19, w0
00000000000c9864	b.ge	0xc98a4
00000000000c9868	ldr	x8, [x21]
00000000000c986c	ldr	x8, [x8, #0x1a8]
00000000000c9870	mov	x0, x21
00000000000c9874	mov	x1, x19
00000000000c9878	blr	x8
00000000000c987c	ldr	w8, [x0, #0x24]
00000000000c9880	and	w8, w8, #0xfffffffe
00000000000c9884	cmp	w8, #0x2
00000000000c9888	b.ne	0xc989c
00000000000c988c	add	x0, sp, #0x210
00000000000c9890	mov	x1, x19
00000000000c9894	mov	w2, #0x1
00000000000c9898	bl	__ZN5ccSet6SetMemEib
00000000000c989c	add	w19, w19, #0x1
00000000000c98a0	b	0xc9850
00000000000c98a4	ldr	w8, [sp, #0x260]
00000000000c98a8	cmn	w8, #0x1
00000000000c98ac	b.eq	0xcc13c
00000000000c98b0	add	x0, sp, #0x1f0
00000000000c98b4	add	x3, sp, #0x280
00000000000c98b8	mov	x1, x22
00000000000c98bc	mov	w2, #0x1
00000000000c98c0	mov	x4, #0x0
00000000000c98c4	mov	w5, #0x1
00000000000c98c8	mov	w6, #0x0
00000000000c98cc	bl	__ZN4ABASC1ERK20ccMoleculeOrReactionbRK15ccSearchOptionsP14csTimeout_Basebt
00000000000c98d0	add	x0, sp, #0x1f0
00000000000c98d4	add	x2, sp, #0x2f8
00000000000c98d8	ldr	x1, [sp, #0x128]
00000000000c98dc	mov	w3, #0x3e8
00000000000c98e0	mov	x4, #0x0
00000000000c98e4	mov	x5, #0x0
00000000000c98e8	bl	__ZN4ABAS14FindAllMatchesERK10ccMoleculeRNSt3__16vectorI22AbasHitMapPerComponentNS3_9allocatorIS5_EEEEiPK5ccSetSC_
00000000000c98ec	stp	xzr, xzr, [x29, #-0xf8]
00000000000c98f0	stur	xzr, [x29, #-0xe8]
00000000000c98f4	ldr	x19, [sp, #0x300]
00000000000c98f8	ldr	x20, [sp, #0x2f8]
00000000000c98fc	ldr	w0, [sp, #0x264]
00000000000c9900	tbz	w0, #0x1f, 0xc9910
00000000000c9904	add	x0, sp, #0x210
00000000000c9908	bl	__ZNK5ccSet14CountTotalBitsEv
00000000000c990c	str	w0, [sp, #0x264]
00000000000c9910	str	w0, [sp, #0x168]
00000000000c9914	str	x21, [sp, #0xd0]
00000000000c9918	cmp	x19, x20
00000000000c991c	b.eq	0xc9ec0
00000000000c9920	mov	x21, #0x0
00000000000c9924	sub	x8, x19, x20
00000000000c9928	mov	x9, #-0x5555555555555556
00000000000c992c	movk	x9, #0xaaab
00000000000c9930	movk	x9, #0x2aaa, lsl #48
00000000000c9934	smulh	x8, x8, x9
00000000000c9938	asr	x9, x8, #2
00000000000c993c	add	x8, x9, x8, lsr #63
00000000000c9940	cmp	x8, #0x1
00000000000c9944	csinc	x8, x8, xzr, hi
00000000000c9948	str	x8, [sp, #0x160]
00000000000c994c	ldr	x8, [sp, #0x2f8]
00000000000c9950	mov	w9, #0x18
00000000000c9954	madd	x26, x21, x9, x8
00000000000c9958	ldp	x28, x8, [x26]
00000000000c995c	cmp	x8, x28
00000000000c9960	b.eq	0xc9ea8
00000000000c9964	mov	x27, #0x0
00000000000c9968	mov	w8, #0x178
00000000000c996c	madd	x20, x27, x8, x28
00000000000c9970	mov	x0, x20
00000000000c9974	bl	__ZNK10AbasHitMap18GetInvolvedBonds_TEv
00000000000c9978	mov	x1, x0
00000000000c997c	add	x0, sp, #0x4f0
00000000000c9980	bl	__ZN5ccSetC1ERKS_
00000000000c9984	add	x8, sp, #0x498
00000000000c9988	add	x0, sp, #0x2a0
00000000000c998c	add	x1, sp, #0x4f0
00000000000c9990	bl	__ZNK5ccSetanERKS_
00000000000c9994	ldr	w8, [sp, #0x4e8]
```

### `ccStrDump_Mol(ccMolecule const&, unsigned int, int, ccMoleculeOrReaction const*)`

- **符号原名**：`__Z13ccStrDump_MolRK10ccMoleculejiPK20ccMoleculeOrReaction` (2244 行, 来自 `CoreChemistry`)

```asm
00000000003ed7f4	stp	d9, d8, [sp, #-0x70]!
00000000003ed7f8	stp	x28, x27, [sp, #0x10]
00000000003ed7fc	stp	x26, x25, [sp, #0x20]
00000000003ed800	stp	x24, x23, [sp, #0x30]
00000000003ed804	stp	x22, x21, [sp, #0x40]
00000000003ed808	stp	x20, x19, [sp, #0x50]
00000000003ed80c	stp	x29, x30, [sp, #0x60]
00000000003ed810	add	x29, sp, #0x60
00000000003ed814	sub	sp, sp, #0x4b0
00000000003ed818	mov	x22, x3
00000000003ed81c	str	w2, [sp, #0x2c]
00000000003ed820	str	w1, [sp, #0x54]
00000000003ed824	mov	x19, x0
00000000003ed828	ldr	x8, [x0, #0x58]
00000000003ed82c	cbz	x8, 0x3ed850
00000000003ed830	mov	x0, x19
00000000003ed834	mov	w1, #0x20
00000000003ed838	mov	w2, #0x10
00000000003ed83c	mov	w3, #0x0
00000000003ed840	mov	x4, #0x0
00000000003ed844	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
00000000003ed848	str	x0, [sp, #0x30]
00000000003ed84c	b	0x3ed854
00000000003ed850	str	xzr, [sp, #0x30]
00000000003ed854	mov	x0, x19
00000000003ed858	bl	__ZNK10ccMolecule12HasAlphaInfoEv
00000000003ed85c	cbz	w0, 0x3ed870
00000000003ed860	mov	x0, x19
00000000003ed864	bl	__ZNK10ccMolecule12GetAlphaSetsEv
00000000003ed868	mov	x21, x0
00000000003ed86c	b	0x3ed874
00000000003ed870	mov	x21, #0x0
00000000003ed874	ldr	x8, [x19, #0x60]
00000000003ed878	cbz	x8, 0x3ed88c
00000000003ed87c	mov	x0, x19
00000000003ed880	bl	__ZNK10ccMolecule14GetValenceInfoEv
00000000003ed884	mov	x26, x0
00000000003ed888	b	0x3ed890
00000000003ed88c	mov	x26, #0x0
00000000003ed890	ldr	x8, [x19, #0x68]
00000000003ed894	cbz	x8, 0x3ed8a0
00000000003ed898	mov	x0, x19
00000000003ed89c	bl	__ZNK10ccMolecule18GetAromaticityInfoEv
00000000003ed8a0	mov	x0, x19
00000000003ed8a4	bl	__ZNK10ccMolecule11HasRingInfoEv
00000000003ed8a8	cbz	w0, 0x3ed8c0
00000000003ed8ac	mov	x0, x19
00000000003ed8b0	mov	w1, #0x0
00000000003ed8b4	bl	__ZNK10ccMolecule11GetRingInfoEN10ccRingInfo14PerceptionTypeE
00000000003ed8b8	str	x0, [sp, #0x80]
00000000003ed8bc	b	0x3ed8c4
00000000003ed8c0	str	xzr, [sp, #0x80]
00000000003ed8c4	ldr	w8, [sp, #0x54]
00000000003ed8c8	and	w8, w8, #0x1
00000000003ed8cc	str	w8, [sp, #0x94]
00000000003ed8d0	ldr	x8, [x19, #0x80]
00000000003ed8d4	cbz	x8, 0x3ed900
00000000003ed8d8	mov	x0, x19
00000000003ed8dc	bl	__ZNK10ccMolecule9GetStereoEv
00000000003ed8e0	mov	x28, x0
00000000003ed8e4	cbz	x22, 0x3ed908
00000000003ed8e8	ldr	x8, [x22]
00000000003ed8ec	ldr	x8, [x8, #0xe8]
00000000003ed8f0	mov	x0, x22
00000000003ed8f4	blr	x8
00000000003ed8f8	str	w0, [sp, #0x8c]
00000000003ed8fc	b	0x3ed90c
00000000003ed900	mov	x28, #0x0
00000000003ed904	cbnz	x22, 0x3ed8e8
00000000003ed908	str	wzr, [sp, #0x8c]
00000000003ed90c	str	wzr, [sp, #0x50]
00000000003ed910	ldr	w8, [sp, #0x94]
00000000003ed914	cbnz	w8, 0x3ed92c
00000000003ed918	ldr	x8, [sp, #0x30]
00000000003ed91c	cbz	x8, 0x3ed92c
00000000003ed920	mov	x0, x19
00000000003ed924	bl	__ZNK20ccMoleculeOrReaction15HasZCoordinatesEv
00000000003ed928	str	w0, [sp, #0x50]
00000000003ed92c	ldr	x8, [x19]
00000000003ed930	ldr	x8, [x8, #0x130]
00000000003ed934	mov	x0, x19
00000000003ed938	blr	x8
00000000003ed93c	cmp	w0, #0x1
00000000003ed940	b.lt	0x3ed988
00000000003ed944	mov	w20, #0x0
00000000003ed948	ldr	x8, [x19]
00000000003ed94c	ldr	x8, [x8, #0x198]
00000000003ed950	mov	x0, x19
00000000003ed954	mov	x1, x20
00000000003ed958	blr	x8
00000000003ed95c	cbz	x0, 0x3ed96c
00000000003ed960	ldrb	w8, [x0, #0x49]
00000000003ed964	tst	w8, #0x38
00000000003ed968	b.ne	0x3ed990
00000000003ed96c	add	w20, w20, #0x1
00000000003ed970	ldr	x8, [x19]
00000000003ed974	ldr	x8, [x8, #0x130]
00000000003ed978	mov	x0, x19
00000000003ed97c	blr	x8
00000000003ed980	cmp	w20, w0
00000000003ed984	b.lt	0x3ed948
00000000003ed988	str	wzr, [sp, #0x90]
00000000003ed98c	b	0x3ed998
00000000003ed990	mov	w8, #0x1
00000000003ed994	str	w8, [sp, #0x90]
00000000003ed998	str	x22, [sp, #0x40]
00000000003ed99c	ldr	x8, [x19]
00000000003ed9a0	ldr	x8, [x8, #0x130]
00000000003ed9a4	mov	x0, x19
00000000003ed9a8	blr	x8
00000000003ed9ac	cmp	w0, #0x1
00000000003ed9b0	b.lt	0x3edaf0
00000000003ed9b4	mov	x20, #0x0
00000000003ed9b8	stp	xzr, xzr, [sp, #0xa8]
00000000003ed9bc	str	wzr, [sp, #0xa4]
00000000003ed9c0	mov	w23, #0x7
00000000003ed9c4	ldr	x8, [x19]
00000000003ed9c8	ldr	x8, [x8, #0x198]
00000000003ed9cc	mov	x0, x19
00000000003ed9d0	mov	x1, x20
00000000003ed9d4	blr	x8
00000000003ed9d8	cbz	x0, 0x3edaa8
00000000003ed9dc	ldr	x8, [x19]
00000000003ed9e0	ldr	x8, [x8, #0x198]
00000000003ed9e4	mov	x0, x19
00000000003ed9e8	mov	x1, x20
00000000003ed9ec	blr	x8
00000000003ed9f0	mov	x22, x0
00000000003ed9f4	ldr	w8, [sp, #0xb4]
00000000003ed9f8	tbz	w8, #0x0, 0x3eda08
00000000003ed9fc	mov	w8, #0x1
00000000003eda00	str	w8, [sp, #0xb4]
00000000003eda04	b	0x3eda50
00000000003eda08	ldr	x8, [x19, #0x68]
00000000003eda0c	cbz	x8, 0x3eda4c
00000000003eda10	mov	x0, x19
00000000003eda14	bl	__ZNK10ccMolecule18GetGraphicalStereoEv
00000000003eda18	ldr	x8, [x0, #0x330]
00000000003eda1c	ldr	w8, [x8, x20, lsl #2]
00000000003eda20	cmp	w8, #0x3
00000000003eda24	cset	w9, ne
00000000003eda28	str	w9, [sp, #0xb4]
00000000003eda2c	ccmp	x28, #0x0, #0x4, ne
00000000003eda30	b.eq	0x3eda50
00000000003eda34	ldp	x9, x10, [x28, #0x8]
00000000003eda38	sub	x10, x10, x9
00000000003eda3c	cmp	x20, x10, asr #2
00000000003eda40	b.hs	0x3edac8
00000000003eda44	ldr	w9, [x9, x20, lsl #2]
00000000003eda48	b	0x3edacc
00000000003eda4c	str	wzr, [sp, #0xb4]
00000000003eda50	ldp	w8, w9, [x22, #0x30]
00000000003eda54	cmp	w8, #0x0
00000000003eda58	cset	w8, ne
00000000003eda5c	ldr	w10, [sp, #0xac]
00000000003eda60	orr	w10, w8, w10
00000000003eda64	cmp	w9, #0x0
00000000003eda68	cset	w8, ne
00000000003eda6c	ldr	w9, [sp, #0xa8]
00000000003eda70	orr	w9, w8, w9
00000000003eda74	stp	w9, w10, [sp, #0xa8]
00000000003eda78	ldrh	w8, [x22, #0x38]
00000000003eda7c	cmp	w8, #0x0
00000000003eda80	cset	w8, ne
00000000003eda84	ldr	w9, [sp, #0xa4]
00000000003eda88	orr	w9, w8, w9
00000000003eda8c	str	w9, [sp, #0xa4]
00000000003eda90	ldr	w8, [x22, #0x3c]
00000000003eda94	cmp	w8, #0x0
00000000003eda98	cset	w8, ne
00000000003eda9c	ldr	w9, [sp, #0xb0]
00000000003edaa0	orr	w9, w8, w9
00000000003edaa4	str	w9, [sp, #0xb0]
00000000003edaa8	add	x20, x20, #0x1
00000000003edaac	ldr	x8, [x19]
00000000003edab0	ldr	x8, [x8, #0x130]
00000000003edab4	mov	x0, x19
00000000003edab8	blr	x8
00000000003edabc	cmp	x20, w0, sxtw
00000000003edac0	b.lt	0x3ed9c4
00000000003edac4	b	0x3edaf8
00000000003edac8	mov	w9, #0x4
00000000003edacc	cmp	w8, w9
00000000003edad0	b.ne	0x3ed9fc
00000000003edad4	ldr	w9, [x22, #0x48]
00000000003edad8	ands	w9, w23, w9, lsr #11
00000000003edadc	cset	w10, ne
00000000003edae0	cmp	w9, w8
00000000003edae4	cset	w8, ne
00000000003edae8	and	w8, w10, w8
00000000003edaec	b	0x3eda00
00000000003edaf0	stp	xzr, xzr, [sp, #0xa8]
00000000003edaf4	str	wzr, [sp, #0xa4]
00000000003edaf8	adrp	x0, 1544 ; 0x9f5000
00000000003edafc	add	x0, x0, #0x968
00000000003edb00	adrp	x1, 1339 ; 0x928000
00000000003edb04	add	x1, x1, #0xae1 ; literal pool for: "$Start_Structure_Dump"
00000000003edb08	bl	__ZN8ccOutputlsEPKc
00000000003edb0c	adrp	x1, 1332 ; 0x921000
00000000003edb10	add	x1, x1, #0xb84 ; literal pool for: " (version "
00000000003edb14	bl	__ZN8ccOutputlsEPKc
00000000003edb18	mov	w1, #0x4
00000000003edb1c	bl	__ZN8ccOutputlsEi
00000000003edb20	mov	w1, #0x29
00000000003edb24	bl	__ZN8ccOutputlsEc
00000000003edb28	ldr	w8, [x0, #0x74]
00000000003edb2c	cbnz	w8, 0x3edb88
00000000003edb30	mov	x20, x0
00000000003edb34	ldr	x8, [x20, #0x78]!
00000000003edb38	ldur	x8, [x8, #-0x18]
00000000003edb3c	add	x0, x20, x8
00000000003edb40	add	x8, sp, #0x360
00000000003edb44	bl	0x888b84 ; symbol stub for: __ZNKSt3__18ios_base6getlocEv
00000000003edb48	adrp	x1, 1463 ; 0x9a4000
00000000003edb4c	ldr	x1, [x1, #0x768] ; literal pool symbol address: __ZNSt3__15ctypeIcE2idE
00000000003edb50	add	x0, sp, #0x360
00000000003edb54	bl	0x888b78 ; symbol stub for: __ZNKSt3__16locale9use_facetERNS0_2idE
00000000003edb58	ldr	x8, [x0]
00000000003edb5c	ldr	x8, [x8, #0x38]
00000000003edb60	mov	w1, #0xa
00000000003edb64	blr	x8
00000000003edb68	mov	x22, x0
00000000003edb6c	add	x0, sp, #0x360
00000000003edb70	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
00000000003edb74	mov	x0, x20
00000000003edb78	mov	x1, x22
00000000003edb7c	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
00000000003edb80	mov	x0, x20
00000000003edb84	bl	0x888f08 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5flushEv
00000000003edb88	ldr	w8, [sp, #0x54]
00000000003edb8c	and	w20, w8, #0x3
00000000003edb90	cmp	x28, #0x0
00000000003edb94	cset	w1, ne
00000000003edb98	mov	x0, x19
00000000003edb9c	bl	__Z25ccStrDump_DumpCommonFlagsRK20ccMoleculeOrReactionb
00000000003edba0	add	x0, sp, #0x360
00000000003edba4	bl	__ZN22ccCoordinateSimplifierC2Ev
00000000003edba8	str	w20, [sp, #0x4c]
00000000003edbac	cmp	w20, #0x2
00000000003edbb0	b.eq	0x3ede5c
00000000003edbb4	ldr	w8, [sp, #0x94]
00000000003edbb8	cbnz	w8, 0x3ede5c
00000000003edbbc	mov	w20, #0x0
00000000003edbc0	ldr	x8, [x19]
00000000003edbc4	ldr	x8, [x8, #0x130]
00000000003edbc8	mov	x0, x19
00000000003edbcc	blr	x8
00000000003edbd0	cmp	w20, w0
00000000003edbd4	b.ge	0x3edc00
00000000003edbd8	ldr	x8, [x19]
```

### `ccExplodeAnySuperatomsPresent(ccMolecule&, std::__1::vector<int, std::__1::allocator<int>>*, std::__1::vector<int, std::__1::allocator<int>>*, bool)`

- **符号原名**：`__Z29ccExplodeAnySuperatomsPresentR10ccMoleculePNSt3__16vectorIiNS1_9allocatorIiEEEES6_b` (1789 行, 来自 `CoreChemistry`)

```asm
000000000049c32c	stp	d15, d14, [sp, #-0xa0]!
000000000049c330	stp	d13, d12, [sp, #0x10]
000000000049c334	stp	d11, d10, [sp, #0x20]
000000000049c338	stp	d9, d8, [sp, #0x30]
000000000049c33c	stp	x28, x27, [sp, #0x40]
000000000049c340	stp	x26, x25, [sp, #0x50]
000000000049c344	stp	x24, x23, [sp, #0x60]
000000000049c348	stp	x22, x21, [sp, #0x70]
000000000049c34c	stp	x20, x19, [sp, #0x80]
000000000049c350	stp	x29, x30, [sp, #0x90]
000000000049c354	add	x29, sp, #0x90
000000000049c358	sub	sp, sp, #0x4c0
000000000049c35c	str	w3, [sp, #0x34]
000000000049c360	mov	x26, x2
000000000049c364	str	x1, [sp, #0x40]
000000000049c368	mov	x19, x0
000000000049c36c	add	x0, sp, #0x188
000000000049c370	mov	w1, #-0x1
000000000049c374	bl	__ZN5ccSetC1Ei
000000000049c378	stp	xzr, xzr, [sp, #0x170]
000000000049c37c	strb	wzr, [sp, #0x180]
000000000049c380	add	x0, sp, #0x170
000000000049c384	mov	x1, x19
000000000049c388	mov	w2, #-0x1
000000000049c38c	mov	w3, #0x0
000000000049c390	bl	__ZN20ccMoleculeOrReaction14InstallTimeout7InstallERKS_ib
000000000049c394	mov	w23, #0x0
000000000049c398	adrp	x8, 1225 ; 0x965000
000000000049c39c	add	x8, x8, #0xce8
000000000049c3a0	add	x9, sp, #0x308
000000000049c3a4	ldr	d10, [x8]
000000000049c3a8	fadd	d11, d10, d10
000000000049c3ac	add	x10, x9, #0x10
000000000049c3b0	add	x8, sp, #0x2f0
000000000049c3b4	add	x8, x8, #0x10
000000000049c3b8	stp	x8, x10, [sp, #0x58]
000000000049c3bc	add	x8, sp, #0x2d8
000000000049c3c0	add	x9, x8, #0x10
000000000049c3c4	add	x8, sp, #0x2c0
000000000049c3c8	add	x8, x8, #0x10
000000000049c3cc	stp	x8, x9, [sp, #0x48]
000000000049c3d0	add	x8, sp, #0x290
000000000049c3d4	add	x8, x8, #0x10
000000000049c3d8	str	x8, [sp, #0x38]
000000000049c3dc	add	x8, sp, #0x238
000000000049c3e0	add	x8, x8, #0x8
000000000049c3e4	str	x8, [sp, #0x68]
000000000049c3e8	mov	w8, #0x2
000000000049c3ec	dup.2d	v0, x8
000000000049c3f0	str	q0, [sp, #0x70]
000000000049c3f4	adrp	x8, 1212 ; 0x958000
000000000049c3f8	ldr	q0, [x8, #0x5c0]
000000000049c3fc	str	q0, [sp, #0x20]
000000000049c400	adrp	x25, 1369 ; 0x9f5000
000000000049c404	add	x25, x25, #0xbe8
000000000049c408	adrp	x8, 1212 ; 0x958000
000000000049c40c	ldr	d12, [x8, #0x3c8]
000000000049c410	adrp	x8, 1212 ; 0x958000
000000000049c414	ldr	d13, [x8, #0x3d8]
000000000049c418	adrp	x8, 1227 ; 0x967000
000000000049c41c	ldr	d14, [x8, #0xd0]
000000000049c420	mov	w20, #0x0
000000000049c424	ldr	x8, [x19]
000000000049c428	ldr	x8, [x8, #0x130]
000000000049c42c	mov	x0, x19
000000000049c430	blr	x8
000000000049c434	cmp	w20, w0
000000000049c438	b.ge	0x49d97c
000000000049c43c	ldr	x8, [x19]
000000000049c440	ldr	x8, [x8, #0x190]
000000000049c444	mov	x0, x19
000000000049c448	mov	x1, x20
000000000049c44c	blr	x8
000000000049c450	ldr	w8, [x0, #0x14]
000000000049c454	cmp	w8, #0xe4
000000000049c458	b.eq	0x49c464
000000000049c45c	add	w20, w20, #0x1
000000000049c460	b	0x49c424
000000000049c464	add	x0, sp, #0x118
000000000049c468	mov	w1, #-0x1
000000000049c46c	bl	__ZN5ccSetC1Ei
000000000049c470	add	x0, sp, #0xc0
000000000049c474	mov	w1, #-0x1
000000000049c478	bl	__ZN5ccSetC1Ei
000000000049c47c	ldr	x22, [sp, #0x40]
000000000049c480	stp	xzr, xzr, [sp, #0xa8]
000000000049c484	str	xzr, [sp, #0xb8]
000000000049c488	stp	xzr, xzr, [sp, #0x90]
000000000049c48c	str	xzr, [sp, #0xa0]
000000000049c490	str	w20, [sp, #0x344]
000000000049c494	ldr	x8, [x19]
000000000049c498	ldr	x8, [x8, #0x190]
000000000049c49c	mov	x0, x19
000000000049c4a0	mov	x1, x20
000000000049c4a4	blr	x8
000000000049c4a8	cbz	x0, 0x49c66c
000000000049c4ac	adrp	x1, 1337 ; 0x9d5000
000000000049c4b0	add	x1, x1, #0x808
000000000049c4b4	adrp	x2, 1337 ; 0x9d5000
000000000049c4b8	add	x2, x2, #0xc50
000000000049c4bc	mov	x3, #0x0
000000000049c4c0	bl	0x889340 ; symbol stub for: ___dynamic_cast
000000000049c4c4	cbz	x0, 0x49c66c
000000000049c4c8	mov	x27, x0
000000000049c4cc	bl	__ZNK11ccSuperatom9IsVacuousEv
000000000049c4d0	str	w0, [sp, #0x80]
000000000049c4d4	mov	x0, x27
000000000049c4d8	mov	w1, #0x20
000000000049c4dc	bl	__ZNK11ccSuperatom17IsInternallyValidEPP5ccErr
000000000049c4e0	mov	x0, x27
000000000049c4e4	mov	x1, x19
000000000049c4e8	mov	w2, #0x1
000000000049c4ec	mov	x3, #0x0
000000000049c4f0	mov	x4, #0x0
000000000049c4f4	bl	__ZNK11ccSuperatom15IsProperlyBoundERK10ccMoleculebPP5ccErrPb
000000000049c4f8	tbnz	w0, #0x0, 0x49c50c
000000000049c4fc	ldr	w2, [sp, #0x344]
000000000049c500	mov	x0, x27
000000000049c504	mov	x1, x19
000000000049c508	bl	__ZN11ccSuperatom17SetDefaultBindingERK10ccMoleculei
000000000049c50c	mov	x0, x19
000000000049c510	mov	w1, #0x20
000000000049c514	mov	w2, #0x10
000000000049c518	mov	w3, #0x0
000000000049c51c	mov	x4, #0x0
000000000049c520	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
000000000049c524	str	x0, [sp, #0x88]
000000000049c528	ldr	x8, [x19]
000000000049c52c	ldr	x8, [x8, #0x130]
000000000049c530	mov	x0, x19
000000000049c534	blr	x8
000000000049c538	mov	x20, x0
000000000049c53c	add	x0, sp, #0x118
000000000049c540	bl	__ZN5ccSet5clearEv
000000000049c544	ldr	x8, [sp, #0xa8]
000000000049c548	str	x8, [sp, #0xb0]
000000000049c54c	str	xzr, [sp, #0x338]
000000000049c550	ldr	x8, [sp, #0x90]
000000000049c554	str	x8, [sp, #0x98]
000000000049c558	mov	w0, #0x30
000000000049c55c	bl	0x889298 ; symbol stub for: __Znwm
000000000049c560	mov	x21, x0
000000000049c564	mov	x1, x19
000000000049c568	bl	__ZN24ccCreateMap_BondFromAtomC2ERK10ccMolecule
000000000049c56c	stur	xzr, [x29, #-0xf8]
000000000049c570	ldr	x1, [sp, #0x338]
000000000049c574	str	x21, [sp, #0x338]
000000000049c578	cbz	x1, 0x49c598
000000000049c57c	add	x0, sp, #0x338
000000000049c580	bl	__ZNKSt3__114default_deleteI24ccCreateMap_BondFromAtomEclB8ue170006EPS1_
000000000049c584	ldur	x1, [x29, #-0xf8]
000000000049c588	stur	xzr, [x29, #-0xf8]
000000000049c58c	cbz	x1, 0x49c598
000000000049c590	sub	x0, x29, #0xf8
000000000049c594	bl	__ZNKSt3__114default_deleteI24ccCreateMap_BondFromAtomEclB8ue170006EPS1_
000000000049c598	sub	x0, x29, #0xf8
000000000049c59c	mov	w1, #-0x1
000000000049c5a0	bl	__ZN5ccSetC1Ei
000000000049c5a4	stp	x20, x26, [sp, #0x10]
000000000049c5a8	add	x28, x27, #0x60
000000000049c5ac	str	xzr, [sp, #0x328]
000000000049c5b0	str	xzr, [sp, #0x320]
000000000049c5b4	str	xzr, [sp, #0x330]
000000000049c5b8	mov	x0, x28
000000000049c5bc	mov	x1, #0x0
000000000049c5c0	mov	x2, #0x0
000000000049c5c4	ldr	w3, [sp, #0x34]
000000000049c5c8	bl	__Z29ccExplodeAnySuperatomsPresentR10ccMoleculePNSt3__16vectorIiNS1_9allocatorIiEEEES6_b
000000000049c5cc	mov	x0, x27
000000000049c5d0	bl	__ZNK11ccSuperatom9IsVacuousEv
000000000049c5d4	tbz	w0, #0x0, 0x49c68c
000000000049c5d8	ldr	x8, [x28]
000000000049c5dc	ldr	x8, [x8, #0x128]
000000000049c5e0	mov	x0, x28
000000000049c5e4	blr	x8
000000000049c5e8	cbz	w0, 0x49c76c
000000000049c5ec	ldp	x9, x8, [x27, #0x180]
000000000049c5f0	sub	x8, x8, x9
000000000049c5f4	lsr	x8, x8, #2
000000000049c5f8	mov	w9, #0xaaab
000000000049c5fc	movk	w9, #0xaaaa, lsl #16
000000000049c600	mul	w8, w8, w9
000000000049c604	cmp	w8, #0x1
000000000049c608	b.lt	0x49c658
000000000049c60c	mov	x20, #0x0
000000000049c610	mov	w21, #0x4
000000000049c614	movi	d0, #0000000000000000
000000000049c618	movi	d1, #0000000000000000
000000000049c61c	movi	d2, #0000000000000000
000000000049c620	mov	w0, #0xf3
000000000049c624	bl	__ZN10ccMolecule8MakeAtomEiddd
000000000049c628	ldr	x8, [x27, #0x180]
000000000049c62c	str	w20, [x8, x21]
000000000049c630	add	x20, x20, #0x1
000000000049c634	ldr	x9, [x27, #0x188]
000000000049c638	sub	x8, x9, x8
000000000049c63c	lsr	x8, x8, #2
000000000049c640	mov	w9, #0xaaab
000000000049c644	movk	w9, #0xaaaa, lsl #16
000000000049c648	mul	w8, w8, w9
000000000049c64c	add	x21, x21, #0xc
000000000049c650	cmp	x20, w8, sxtw
000000000049c654	b.lt	0x49c614
000000000049c658	ldr	x8, [x28]
000000000049c65c	ldr	x8, [x8, #0x28]
000000000049c660	mov	x0, x28
000000000049c664	blr	x8
000000000049c668	b	0x49c76c
000000000049c66c	ldr	w1, [sp, #0x344]
000000000049c670	ldr	x8, [x19]
000000000049c674	ldr	x8, [x8, #0x190]
000000000049c678	mov	x0, x19
000000000049c67c	blr	x8
000000000049c680	mov	w8, #0x6
000000000049c684	str	w8, [x0, #0x14]
000000000049c688	b	0x49d8ac
000000000049c68c	ldp	x9, x8, [x27, #0x180]
000000000049c690	sub	x10, x8, x9
000000000049c694	lsr	x10, x10, #2
000000000049c698	mov	w11, #0xaaab
000000000049c69c	movk	w11, #0xaaaa, lsl #16
000000000049c6a0	mul	w10, w10, w11
000000000049c6a4	cmp	w10, #0x1
000000000049c6a8	b.lt	0x49c76c
000000000049c6ac	mov	x22, #0x0
000000000049c6b0	mov	x23, #0x0
000000000049c6b4	add	x20, x9, x22
000000000049c6b8	ldr	w10, [x20, #0x4]
000000000049c6bc	cmn	w10, #0x1
000000000049c6c0	b.ne	0x49c748
000000000049c6c4	ldr	w21, [x20, #0x8]
000000000049c6c8	add	x8, sp, #0x400
000000000049c6cc	mov	x0, x28
000000000049c6d0	mov	x1, x21
000000000049c6d4	bl	__Z24ccCalcPositionForNewAtomRK10ccMoleculei
000000000049c6d8	ldr	d0, [sp, #0x400]
000000000049c6dc	ldr	d1, [sp, #0x408]
000000000049c6e0	movi	d2, #0000000000000000
000000000049c6e4	mov	w0, #0xf3
000000000049c6e8	bl	__ZN10ccMolecule8MakeAtomEiddd
000000000049c6ec	mov	x1, x0
000000000049c6f0	mov	x0, x28
000000000049c6f4	bl	__ZN10ccMolecule9AddAnAtomEP6ccAtom
000000000049c6f8	str	w0, [x20, #0x4]
000000000049c6fc	mov	x1, x21
000000000049c700	mov	w2, #0x1
000000000049c704	bl	__ZN10ccMolecule8MakeBondEiii
000000000049c708	mov	x1, x0
000000000049c70c	mov	x0, x28
000000000049c710	bl	__ZN10ccMolecule8AddABondEP6ccBond
```

### `DetectPhanes(ccMolecule const&)`

- **符号原名**：`__Z12DetectPhanesRK10ccMolecule` (1462 行, 来自 `CoreChemistry`)

```asm
000000000031cf50	stp	x28, x27, [sp, #-0x60]!
000000000031cf54	stp	x26, x25, [sp, #0x10]
000000000031cf58	stp	x24, x23, [sp, #0x20]
000000000031cf5c	stp	x22, x21, [sp, #0x30]
000000000031cf60	stp	x20, x19, [sp, #0x40]
000000000031cf64	stp	x29, x30, [sp, #0x50]
000000000031cf68	add	x29, sp, #0x50
000000000031cf6c	sub	sp, sp, #0x780
000000000031cf70	mov	x19, x0
000000000031cf74	mov	w1, #0x0
000000000031cf78	bl	__ZNK10ccMolecule11GetRingInfoEN10ccRingInfo14PerceptionTypeE
000000000031cf7c	mov	x20, x0
000000000031cf80	sub	x8, x29, #0x70
000000000031cf84	stp	x8, x8, [x29, #-0x70]
000000000031cf88	stur	xzr, [x29, #-0x60]
000000000031cf8c	sub	x8, x29, #0x88
000000000031cf90	stp	x8, x8, [x29, #-0x88]
000000000031cf94	stur	xzr, [x29, #-0x78]
000000000031cf98	sub	x0, x29, #0xe0
000000000031cf9c	mov	w1, #-0x1
000000000031cfa0	bl	__ZN5ccSetC1Ei
000000000031cfa4	ldr	x8, [x19]
000000000031cfa8	ldr	x8, [x8, #0x130]
000000000031cfac	mov	x0, x19
000000000031cfb0	blr	x8
000000000031cfb4	sub	w2, w0, #0x1
000000000031cfb8	sub	x0, x29, #0xe0
000000000031cfbc	mov	w1, #0x0
000000000031cfc0	bl	__ZN5ccSet9FillRangeEii
000000000031cfc4	add	x0, sp, #0x698
000000000031cfc8	mov	w1, #-0x1
000000000031cfcc	bl	__ZN5ccSetC1Ei
000000000031cfd0	ldr	x8, [x19]
000000000031cfd4	ldr	x8, [x8, #0x138]
000000000031cfd8	mov	x0, x19
000000000031cfdc	blr	x8
000000000031cfe0	sub	w2, w0, #0x1
000000000031cfe4	add	x0, sp, #0x698
000000000031cfe8	mov	w1, #0x0
000000000031cfec	bl	__ZN5ccSet9FillRangeEii
000000000031cff0	ldr	w8, [x20, #0x4b8]
000000000031cff4	cmn	w8, #0x1
000000000031cff8	b.eq	0x31e14c
000000000031cffc	ldr	x8, [x20, #0x440]
000000000031d000	ldr	x9, [x20, #0x438]
000000000031d004	sub	x8, x8, x9
000000000031d008	lsr	x8, x8, #3
000000000031d00c	mov	w9, #0x8ba3
000000000031d010	movk	w9, #0xba2e, lsl #16
000000000031d014	mul	w8, w8, w9
000000000031d018	cmp	w8, #0x1
000000000031d01c	b.lt	0x31e14c
000000000031d020	mov	w23, #0x0
000000000031d024	add	x8, x20, #0x5f8
000000000031d028	stp	x8, x19, [sp]
000000000031d02c	sub	x22, x29, #0x88
000000000031d030	add	x0, sp, #0x640
000000000031d034	mov	w1, #-0x1
000000000031d038	bl	__ZN5ccSetC1Ei
000000000031d03c	add	x8, sp, #0x5e8
000000000031d040	mov	x0, x20
000000000031d044	mov	x1, x23
000000000031d048	bl	__ZNK10ccRingInfo15GetRBlocksBondsEi
000000000031d04c	add	x8, sp, #0x590
000000000031d050	mov	x0, x20
000000000031d054	mov	x1, x23
000000000031d058	bl	__ZNK10ccRingInfo15GetRBlocksBondsEi
000000000031d05c	add	x0, sp, #0x5e8
000000000031d060	mov	w1, #-0x1
000000000031d064	bl	__ZNK5ccSet7NextMemEi
000000000031d068	mov	x24, x0
000000000031d06c	add	x0, sp, #0x590
000000000031d070	bl	__ZN5ccSetD1Ev
000000000031d074	add	x0, sp, #0x5e8
000000000031d078	bl	__ZN5ccSetD1Ev
000000000031d07c	cmn	w24, #0x1
000000000031d080	b.eq	0x31d0d8
000000000031d084	ldr	x8, [x19]
000000000031d088	ldr	x8, [x8, #0x1a8]
000000000031d08c	mov	x0, x19
000000000031d090	mov	x1, x24
000000000031d094	blr	x8
000000000031d098	ldr	w8, [x0, #0x1c]
000000000031d09c	cmp	w8, #0x2
000000000031d0a0	b.ne	0x31d0b4
000000000031d0a4	add	x0, sp, #0x640
000000000031d0a8	mov	x1, x24
000000000031d0ac	mov	w2, #0x1
000000000031d0b0	bl	__ZN5ccSet6SetMemEib
000000000031d0b4	add	x8, sp, #0x5e8
000000000031d0b8	mov	x0, x20
000000000031d0bc	mov	x1, x23
000000000031d0c0	bl	__ZNK10ccRingInfo15GetRBlocksBondsEi
000000000031d0c4	add	x0, sp, #0x5e8
000000000031d0c8	mov	x1, x24
000000000031d0cc	bl	__ZNK5ccSet7NextMemEi
000000000031d0d0	mov	x24, x0
000000000031d0d4	b	0x31d074
000000000031d0d8	add	x0, sp, #0x5e8
000000000031d0dc	mov	w1, #-0x1
000000000031d0e0	bl	__ZN5ccSetC1Ei
000000000031d0e4	add	x8, sp, #0x538
000000000031d0e8	mov	x0, x20
000000000031d0ec	mov	x1, x23
000000000031d0f0	mov	w2, #0x1
000000000031d0f4	bl	__ZNK10ccRingInfo15GetRBlocksRingsEiNS_8RingTypeE
000000000031d0f8	add	x8, sp, #0x590
000000000031d0fc	add	x1, sp, #0x538
000000000031d100	ldr	x0, [sp]
000000000031d104	bl	__ZNK5ccSetanERKS_
000000000031d108	add	x0, sp, #0x538
000000000031d10c	bl	__ZN5ccSetD1Ev
000000000031d110	add	x0, sp, #0x590
000000000031d114	mov	w1, #-0x1
000000000031d118	bl	__ZNK5ccSet7NextMemEi
000000000031d11c	mov	x24, x0
000000000031d120	cmn	w24, #0x1
000000000031d124	b.eq	0x31d484
000000000031d128	add	x0, sp, #0x590
000000000031d12c	mov	x1, x24
000000000031d130	bl	__ZNK5ccSet7NextMemEi
000000000031d134	mov	x25, x0
000000000031d138	sxtw	x21, w24
000000000031d13c	cmn	w25, #0x1
000000000031d140	b.eq	0x31d470
000000000031d144	ldr	x8, [x20, #0x420]
000000000031d148	ldr	x0, [x8, x21, lsl #3]
000000000031d14c	ldr	x1, [x8, w25, sxtw #3]
000000000031d150	bl	__ZNK5ccSet16IntersectionSizeERKS_
000000000031d154	mov	x26, x0
000000000031d158	sxtw	x8, w25
000000000031d15c	ldr	x9, [x20, #0x420]
000000000031d160	ldr	x10, [x9, x21, lsl #3]
000000000031d164	add	x0, x10, #0x58
000000000031d168	ldr	x8, [x9, x8, lsl #3]
000000000031d16c	add	x1, x8, #0x58
000000000031d170	bl	__ZNK5ccSet16IntersectionSizeERKS_
000000000031d174	cbz	w26, 0x31d40c
000000000031d178	cmp	w0, #0x1
000000000031d17c	b.ne	0x31d45c
000000000031d180	add	x8, sp, #0x538
000000000031d184	mov	x0, x24
000000000031d188	mov	x1, x25
000000000031d18c	bl	__Z9ccMakeSetii
000000000031d190	mov	x19, x23
000000000031d194	ldur	x8, [x29, #-0x78]
000000000031d198	cbz	x8, 0x31d434
000000000031d19c	ldur	x23, [x29, #-0x80]
000000000031d1a0	cmp	x23, x22
000000000031d1a4	b.eq	0x31d3f0
000000000031d1a8	mov	w27, #0x0
000000000031d1ac	add	x26, x23, #0x10
000000000031d1b0	add	x1, sp, #0x538
000000000031d1b4	mov	x0, x26
000000000031d1b8	bl	__ZNK5ccSet16IntersectionSizeERKS_
000000000031d1bc	cbz	w0, 0x31d3e0
000000000031d1c0	cmp	w0, #0x1
000000000031d1c4	b.ne	0x31d3dc
000000000031d1c8	add	x8, sp, #0x430
000000000031d1cc	add	x1, sp, #0x538
000000000031d1d0	mov	x0, x26
000000000031d1d4	bl	__ZNK5ccSetanERKS_
000000000031d1d8	add	x8, sp, #0x488
000000000031d1dc	add	x1, sp, #0x430
000000000031d1e0	mov	x0, x26
000000000031d1e4	bl	__ZNK5ccSetmiERKS_
000000000031d1e8	add	x8, sp, #0x4e0
000000000031d1ec	add	x1, sp, #0x488
000000000031d1f0	mov	x0, x20
000000000031d1f4	bl	__ZNK10ccRingInfo8GetBondsERK5ccSet
000000000031d1f8	add	x8, sp, #0x328
000000000031d1fc	add	x1, sp, #0x538
000000000031d200	mov	x0, x26
000000000031d204	bl	__ZNK5ccSetanERKS_
000000000031d208	add	x8, sp, #0x380
000000000031d20c	add	x0, sp, #0x538
000000000031d210	add	x1, sp, #0x328
000000000031d214	bl	__ZNK5ccSetmiERKS_
000000000031d218	add	x8, sp, #0x3d8
000000000031d21c	add	x1, sp, #0x380
000000000031d220	mov	x0, x20
000000000031d224	bl	__ZNK10ccRingInfo8GetBondsERK5ccSet
000000000031d228	add	x0, sp, #0x4e0
000000000031d22c	add	x1, sp, #0x3d8
000000000031d230	bl	__ZNK5ccSet16IntersectionSizeERKS_
000000000031d234	mov	x27, x0
000000000031d238	add	x0, sp, #0x3d8
000000000031d23c	bl	__ZN5ccSetD1Ev
000000000031d240	add	x0, sp, #0x380
000000000031d244	bl	__ZN5ccSetD1Ev
000000000031d248	add	x0, sp, #0x328
000000000031d24c	bl	__ZN5ccSetD1Ev
000000000031d250	add	x0, sp, #0x4e0
000000000031d254	bl	__ZN5ccSetD1Ev
000000000031d258	add	x0, sp, #0x488
000000000031d25c	bl	__ZN5ccSetD1Ev
000000000031d260	add	x0, sp, #0x430
000000000031d264	bl	__ZN5ccSetD1Ev
000000000031d268	cmp	w27, #0x1
000000000031d26c	b.gt	0x31d304
000000000031d270	add	x0, sp, #0x5e8
000000000031d274	mov	w1, #-0x1
000000000031d278	bl	__ZNK5ccSet7NextMemEi
000000000031d27c	mov	x27, x0
000000000031d280	cmn	w27, #0x1
000000000031d284	b.eq	0x31d398
000000000031d288	ldr	x8, [x20, #0x420]
000000000031d28c	ldr	x28, [x8, w27, sxtw #3]
000000000031d290	add	x8, sp, #0x430
000000000031d294	add	x0, sp, #0x5e8
000000000031d298	add	x1, sp, #0x538
000000000031d29c	bl	__ZNK5ccSetanERKS_
000000000031d2a0	add	x8, sp, #0x488
000000000031d2a4	add	x0, sp, #0x538
000000000031d2a8	add	x1, sp, #0x430
000000000031d2ac	bl	__ZNK5ccSetmiERKS_
000000000031d2b0	add	x8, sp, #0x4e0
000000000031d2b4	add	x1, sp, #0x488
000000000031d2b8	mov	x0, x20
000000000031d2bc	bl	__ZNK10ccRingInfo8GetBondsERK5ccSet
000000000031d2c0	add	x0, x28, #0x58
000000000031d2c4	add	x1, sp, #0x4e0
000000000031d2c8	bl	__ZNK5ccSet16IntersectionSizeERKS_
000000000031d2cc	mov	x28, x0
000000000031d2d0	add	x0, sp, #0x4e0
000000000031d2d4	bl	__ZN5ccSetD1Ev
000000000031d2d8	add	x0, sp, #0x488
000000000031d2dc	bl	__ZN5ccSetD1Ev
000000000031d2e0	add	x0, sp, #0x430
000000000031d2e4	bl	__ZN5ccSetD1Ev
000000000031d2e8	cmp	w28, #0x1
000000000031d2ec	b.gt	0x31d3dc
000000000031d2f0	add	x0, sp, #0x5e8
000000000031d2f4	mov	x1, x27
000000000031d2f8	bl	__ZNK5ccSet7NextMemEi
000000000031d2fc	mov	x27, x0
000000000031d300	b	0x31d280
000000000031d304	mov	x0, x26
000000000031d308	mov	w1, #-0x1
000000000031d30c	bl	__ZNK5ccSet7NextMemEi
000000000031d310	mov	x27, x0
000000000031d314	cmn	w27, #0x1
000000000031d318	b.eq	0x31d3b8
000000000031d31c	ldr	x8, [x20, #0x420]
000000000031d320	ldr	x28, [x8, w27, sxtw #3]
000000000031d324	add	x8, sp, #0x430
000000000031d328	add	x1, sp, #0x538
000000000031d32c	mov	x0, x26
000000000031d330	bl	__ZNK5ccSetanERKS_
000000000031d334	add	x8, sp, #0x488
```

### `PasteAddABT(Page*, AtomBondTable const&, CDAtom*, CDObjectSet<CDObject>*, CDAtom**, bool)`

- **符号原名**：`__Z11PasteAddABTP4PageRK13AtomBondTableP6CDAtomP11CDObjectSetI8CDObjectEPS5_b` (1324 行, 来自 `ChemDrawBase`)

```asm
000000000002c1c4	stp	d9, d8, [sp, #-0x70]!
000000000002c1c8	stp	x28, x27, [sp, #0x10]
000000000002c1cc	stp	x26, x25, [sp, #0x20]
000000000002c1d0	stp	x24, x23, [sp, #0x30]
000000000002c1d4	stp	x22, x21, [sp, #0x40]
000000000002c1d8	stp	x20, x19, [sp, #0x50]
000000000002c1dc	stp	x29, x30, [sp, #0x60]
000000000002c1e0	add	x29, sp, #0x60
000000000002c1e4	sub	sp, sp, #0x1c0
000000000002c1e8	str	w5, [sp, #0x1c]
000000000002c1ec	stp	x0, x3, [sp, #0x30]
000000000002c1f0	mov	x19, x2
000000000002c1f4	mov	x24, x1
000000000002c1f8	stp	xzr, xzr, [x29, #-0xb0]
000000000002c1fc	stur	xzr, [x29, #-0xa0]
000000000002c200	stp	xzr, xzr, [x29, #-0xc8]
000000000002c204	stur	xzr, [x29, #-0xb8]
000000000002c208	sub	x8, x29, #0xe0
000000000002c20c	add	x8, x8, #0x8
000000000002c210	stp	xzr, xzr, [x29, #-0xd8]
000000000002c214	stp	x4, x8, [sp, #0x8]
000000000002c218	stur	x8, [x29, #-0xe0]
000000000002c21c	ldp	x20, x8, [x1, #0x18]
000000000002c220	cmp	x20, x8
000000000002c224	b.eq	0x2c3f4
000000000002c228	mov	x21, #-0x5555555555555556
000000000002c22c	movk	x21, #0x2aaa, lsl #48
000000000002c230	mov	x22, #0x5555555555555555
000000000002c234	movk	x22, #0x1555, lsl #48
000000000002c238	sub	x8, x29, #0xb0
000000000002c23c	add	x25, x8, #0x10
000000000002c240	sub	x8, x29, #0xc8
000000000002c244	add	x26, x8, #0x10
000000000002c248	mov	x23, #-0x5555555555555556
000000000002c24c	movk	x23, #0xaaab
000000000002c250	mov	w27, #0x6
000000000002c254	ldp	x8, x9, [x29, #-0xa8]
000000000002c258	cmp	x8, x9
000000000002c25c	b.eq	0x2c278
000000000002c260	ldr	w9, [x20]
000000000002c264	ldrh	w10, [x20, #0x4]
000000000002c268	strh	w10, [x8, #0x4]
000000000002c26c	str	w9, [x8], #0x6
000000000002c270	stur	x8, [x29, #-0xa8]
000000000002c274	b	0x2c318
000000000002c278	ldur	x9, [x29, #-0xb0]
000000000002c27c	sub	x8, x8, x9
000000000002c280	asr	x8, x8, #1
000000000002c284	mul	x28, x8, x23
000000000002c288	add	x8, x28, #0x1
000000000002c28c	cmp	x8, x21
000000000002c290	b.hi	0x2d4e4
000000000002c294	lsl	x9, x28, #1
000000000002c298	cmp	x9, x8
000000000002c29c	csel	x8, x9, x8, hi
000000000002c2a0	cmp	x28, x22
000000000002c2a4	csel	x1, x8, x21, lo
000000000002c2a8	cbz	x1, 0x2c2b8
000000000002c2ac	mov	x0, x25
000000000002c2b0	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorI12BondTabEntryEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS6_m
000000000002c2b4	b	0x2c2bc
000000000002c2b8	mov	x0, #0x0
000000000002c2bc	madd	x9, x28, x27, x0
000000000002c2c0	ldr	w8, [x20]
000000000002c2c4	ldrh	w10, [x20, #0x4]
000000000002c2c8	strh	w10, [x9, #0x4]
000000000002c2cc	str	w8, [x9]
000000000002c2d0	ldp	x11, x8, [x29, #-0xb0]
000000000002c2d4	mov	x10, x9
000000000002c2d8	cmp	x8, x11
000000000002c2dc	b.eq	0x2c2fc
000000000002c2e0	ldr	w12, [x8, #-0x6]!
000000000002c2e4	ldrh	w13, [x8, #0x4]
000000000002c2e8	str	w12, [x10, #-0x6]!
000000000002c2ec	strh	w13, [x10, #0x4]
000000000002c2f0	cmp	x8, x11
000000000002c2f4	b.ne	0x2c2e0
000000000002c2f8	ldur	x8, [x29, #-0xb0]
000000000002c2fc	madd	x11, x1, x27, x0
000000000002c300	add	x9, x9, #0x6
000000000002c304	stp	x10, x9, [x29, #-0xb0]
000000000002c308	stur	x11, [x29, #-0xa0]
000000000002c30c	cbz	x8, 0x2c318
000000000002c310	mov	x0, x8
000000000002c314	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000002c318	ldrsh	w8, [x20]
000000000002c31c	tbz	w8, #0x1f, 0x2c3e4
000000000002c320	ldp	x8, x9, [x29, #-0xc0]
000000000002c324	cmp	x8, x9
000000000002c328	b.eq	0x2c344
000000000002c32c	ldr	w9, [x20]
000000000002c330	ldrh	w10, [x20, #0x4]
000000000002c334	strh	w10, [x8, #0x4]
000000000002c338	str	w9, [x8], #0x6
000000000002c33c	stur	x8, [x29, #-0xc0]
000000000002c340	b	0x2c3e4
000000000002c344	ldur	x9, [x29, #-0xc8]
000000000002c348	sub	x8, x8, x9
000000000002c34c	asr	x8, x8, #1
000000000002c350	mul	x28, x8, x23
000000000002c354	add	x8, x28, #0x1
000000000002c358	cmp	x8, x21
000000000002c35c	b.hi	0x2d4ec
000000000002c360	lsl	x9, x28, #1
000000000002c364	cmp	x9, x8
000000000002c368	csel	x8, x9, x8, hi
000000000002c36c	cmp	x28, x22
000000000002c370	csel	x1, x8, x21, lo
000000000002c374	cbz	x1, 0x2c384
000000000002c378	mov	x0, x26
000000000002c37c	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorI12BondTabEntryEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS6_m
000000000002c380	b	0x2c388
000000000002c384	mov	x0, #0x0
000000000002c388	madd	x9, x28, x27, x0
000000000002c38c	ldr	w8, [x20]
000000000002c390	ldrh	w10, [x20, #0x4]
000000000002c394	strh	w10, [x9, #0x4]
000000000002c398	str	w8, [x9]
000000000002c39c	ldp	x11, x8, [x29, #-0xc8]
000000000002c3a0	mov	x10, x9
000000000002c3a4	cmp	x8, x11
000000000002c3a8	b.eq	0x2c3c8
000000000002c3ac	ldr	w12, [x8, #-0x6]!
000000000002c3b0	ldrh	w13, [x8, #0x4]
000000000002c3b4	str	w12, [x10, #-0x6]!
000000000002c3b8	strh	w13, [x10, #0x4]
000000000002c3bc	cmp	x8, x11
000000000002c3c0	b.ne	0x2c3ac
000000000002c3c4	ldur	x8, [x29, #-0xc8]
000000000002c3c8	madd	x11, x1, x27, x0
000000000002c3cc	add	x9, x9, #0x6
000000000002c3d0	stp	x10, x9, [x29, #-0xc8]
000000000002c3d4	stur	x11, [x29, #-0xb8]
000000000002c3d8	cbz	x8, 0x2c3e4
000000000002c3dc	mov	x0, x8
000000000002c3e0	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000002c3e4	add	x20, x20, #0x6
000000000002c3e8	ldr	x8, [x24, #0x20]
000000000002c3ec	cmp	x20, x8
000000000002c3f0	b.ne	0x2c254
000000000002c3f4	ldr	w8, [sp, #0x1c]
000000000002c3f8	cbz	w8, 0x2c514
000000000002c3fc	ldp	x0, x1, [x29, #-0xc8]
000000000002c400	sub	x8, x1, x0
000000000002c404	asr	x8, x8, #1
000000000002c408	mov	x9, #-0x5555555555555556
000000000002c40c	movk	x9, #0xaaab
000000000002c410	mul	x8, x8, x9
000000000002c414	cmp	x8, #0x2
000000000002c418	b.lo	0x2c514
000000000002c41c	clz	x8, x8
000000000002c420	mov	w9, #0x7e
000000000002c424	sub	x8, x9, x8, lsl #1
000000000002c428	cmp	x1, x0
000000000002c42c	csel	x3, xzr, x8, eq
000000000002c430	add	x2, sp, #0xe0
000000000002c434	mov	w4, #0x1
000000000002c438	bl	__ZNSt3__111__introsortINS_17_ClassicAlgPolicyERNS_6__lessIvvEEP12BondTabEntryLb0EEEvT1_S7_T0_NS_15iterator_traitsIS7_E15difference_typeEb
000000000002c43c	ldp	x9, x8, [x29, #-0xc8]
000000000002c440	cmp	x9, x8
000000000002c444	b.eq	0x2c48c
000000000002c448	sub	x8, x8, #0x6
000000000002c44c	cmp	x8, x9
000000000002c450	b.ls	0x2c48c
000000000002c454	add	x9, x9, #0x6
000000000002c458	ldurh	w10, [x9, #-0x2]
000000000002c45c	ldur	w11, [x9, #-0x6]
000000000002c460	ldrh	w12, [x8, #0x4]
000000000002c464	ldr	w13, [x8]
000000000002c468	stur	w13, [x9, #-0x6]
000000000002c46c	sturh	w12, [x9, #-0x2]
000000000002c470	str	w11, [x8]
000000000002c474	strh	w10, [x8, #0x4]
000000000002c478	sub	x8, x8, #0x6
000000000002c47c	add	x10, x9, #0x6
000000000002c480	cmp	x9, x8
000000000002c484	mov	x9, x10
000000000002c488	b.lo	0x2c458
000000000002c48c	ldp	x0, x1, [x29, #-0xb0]
000000000002c490	subs	x8, x1, x0
000000000002c494	asr	x8, x8, #1
000000000002c498	mov	x9, #-0x5555555555555556
000000000002c49c	movk	x9, #0xaaab
000000000002c4a0	mul	x8, x8, x9
000000000002c4a4	clz	x8, x8
000000000002c4a8	mov	w9, #0x7e
000000000002c4ac	sub	x8, x9, x8, lsl #1
000000000002c4b0	cmp	x1, x0
000000000002c4b4	csel	x3, xzr, x8, eq
000000000002c4b8	add	x2, sp, #0xe0
000000000002c4bc	mov	w4, #0x1
000000000002c4c0	bl	__ZNSt3__111__introsortINS_17_ClassicAlgPolicyERNS_6__lessIvvEEP12BondTabEntryLb0EEEvT1_S7_T0_NS_15iterator_traitsIS7_E15difference_typeEb
000000000002c4c4	ldp	x9, x8, [x29, #-0xb0]
000000000002c4c8	cmp	x9, x8
000000000002c4cc	b.eq	0x2c514
000000000002c4d0	sub	x8, x8, #0x6
000000000002c4d4	cmp	x8, x9
000000000002c4d8	b.ls	0x2c514
000000000002c4dc	add	x9, x9, #0x6
000000000002c4e0	ldurh	w10, [x9, #-0x2]
000000000002c4e4	ldur	w11, [x9, #-0x6]
000000000002c4e8	ldrh	w12, [x8, #0x4]
000000000002c4ec	ldr	w13, [x8]
000000000002c4f0	stur	w13, [x9, #-0x6]
000000000002c4f4	sturh	w12, [x9, #-0x2]
000000000002c4f8	str	w11, [x8]
000000000002c4fc	strh	w10, [x8, #0x4]
000000000002c500	sub	x8, x8, #0x6
000000000002c504	add	x10, x9, #0x6
000000000002c508	cmp	x9, x8
000000000002c50c	mov	x9, x10
000000000002c510	b.lo	0x2c4e0
000000000002c514	mov	w8, #-0x1
000000000002c518	stur	w8, [x29, #-0xe4]
000000000002c51c	cbz	x19, 0x2c548
000000000002c520	ldp	x8, x9, [x29, #-0xc8]
000000000002c524	cmp	x8, x9
000000000002c528	b.eq	0x2c56c
000000000002c52c	ldrsh	w20, [x8, #0x2]
000000000002c530	stur	w20, [x29, #-0xe4]
000000000002c534	tbz	w20, #0x1f, 0x2c574
000000000002c538	movi.2d	v0, #0000000000000000
000000000002c53c	str	q0, [sp, #0x20]
000000000002c540	movi	d8, #0000000000000000
000000000002c544	b	0x2c5b0
000000000002c548	mov	x25, #0x0
000000000002c54c	sub	x8, x29, #0x100
000000000002c550	add	x8, x8, #0x8
000000000002c554	stp	xzr, xzr, [x29, #-0xf8]
000000000002c558	stur	x8, [x29, #-0x100]
000000000002c55c	movi.2d	v0, #0000000000000000
000000000002c560	str	q0, [sp, #0x20]
000000000002c564	movi	d8, #0000000000000000
000000000002c568	b	0x2c5c4
000000000002c56c	mov	w20, #0x0
000000000002c570	stur	wzr, [x29, #-0xe4]
000000000002c574	ldr	x21, [x24]
000000000002c578	ldr	x8, [x19]
000000000002c57c	ldr	x9, [x8, #0x1f8]
000000000002c580	add	x8, sp, #0xe0
000000000002c584	mov	x0, x19
000000000002c588	blr	x9
000000000002c58c	mov	w8, #0xd0
000000000002c590	umaddl	x8, w20, w8, x21
000000000002c594	ldr	q0, [sp, #0xe0]
000000000002c598	ldr	q1, [x8, #0x20]
000000000002c59c	fsub.2d	v0, v0, v1
000000000002c5a0	str	q0, [sp, #0x20]
000000000002c5a4	ldr	d0, [sp, #0xf0]
000000000002c5a8	ldr	d1, [x8, #0x30]
```

### `CleanUp(CdSelection const&, CDObjectSet<CDObject> const&, unsigned int, bool, std::__1::map<CDAtom*, int, std::__1::less<CDAtom*>, std::__1::allocator<std::__1::pair<CDAtom* const, int>>> const*, std::__1::map<CDBond*, int, std::__1::less<CDBond*>, std::__1::allocator<std::__1::pair<CDBond* const, int>>> const*, bool)`

- **符号原名**：`__Z7CleanUpRK11CdSelectionRK11CDObjectSetI8CDObjectEjbPKNSt3__13mapIP6CDAtomiNS7_4lessISA_EENS7_9allocatorINS7_4pairIKSA_iEEEEEEPKNS8_IP6CDBondiNSB_ISM_EENSD_INSE_IKSM_iEEEEEEb` (1191 行, 来自 `ChemDrawBase`)

```asm
000000000002986c	stp	d11, d10, [sp, #-0x80]!
0000000000029870	stp	d9, d8, [sp, #0x10]
0000000000029874	stp	x28, x27, [sp, #0x20]
0000000000029878	stp	x26, x25, [sp, #0x30]
000000000002987c	stp	x24, x23, [sp, #0x40]
0000000000029880	stp	x22, x21, [sp, #0x50]
0000000000029884	stp	x20, x19, [sp, #0x60]
0000000000029888	stp	x29, x30, [sp, #0x70]
000000000002988c	add	x29, sp, #0x70
0000000000029890	sub	sp, sp, #0x770
0000000000029894	stp	w6, w3, [sp, #0x30]
0000000000029898	mov	x23, x5
000000000002989c	mov	x24, x4
00000000000298a0	mov	x25, x2
00000000000298a4	str	x1, [sp, #0x38]
00000000000298a8	mov	x20, x0
00000000000298ac	ldr	x8, [x0]
00000000000298b0	ldr	x8, [x8, #0x10]
00000000000298b4	blr	x8
00000000000298b8	mov	x1, x0
00000000000298bc	add	x0, sp, #0x6d0
00000000000298c0	bl	__ZNSt3__13setIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEEC2B8ue170006ERKS7_
00000000000298c4	add	x19, sp, #0x408
00000000000298c8	add	x8, sp, #0x408
00000000000298cc	add	x0, sp, #0x6d0
00000000000298d0	bl	__ZNK11CDObjectSetI8CDObjectE6FilterI6CDAtomEES_IT_Ev
00000000000298d4	ldr	x21, [sp, #0x408]
00000000000298d8	add	x19, x19, #0x8
00000000000298dc	cmp	x21, x19
00000000000298e0	b.eq	0x29934
00000000000298e4	ldr	x1, [x21, #0x20]
00000000000298e8	ldr	w8, [x1, #0xf0]
00000000000298ec	cmp	w8, #0x11
00000000000298f0	b.ne	0x298fc
00000000000298f4	add	x0, sp, #0x6d0
00000000000298f8	bl	__ZN12_GLOBAL__N_128RemoveAtomAndAssociatedBondsER11CDObjectSetI8CDObjectEPK6CDAtom
00000000000298fc	ldr	x9, [x21, #0x8]
0000000000029900	cbz	x9, 0x29914
0000000000029904	mov	x8, x9
0000000000029908	ldr	x9, [x9]
000000000002990c	cbnz	x9, 0x29904
0000000000029910	b	0x29928
0000000000029914	ldr	x8, [x21, #0x10]
0000000000029918	ldr	x9, [x8]
000000000002991c	cmp	x9, x21
0000000000029920	mov	x21, x8
0000000000029924	b.ne	0x29914
0000000000029928	mov	x21, x8
000000000002992c	cmp	x8, x19
0000000000029930	b.ne	0x298e4
0000000000029934	ldr	x1, [sp, #0x410]
0000000000029938	add	x0, sp, #0x408
000000000002993c	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000029940	add	x19, sp, #0x408
0000000000029944	add	x8, sp, #0x408
0000000000029948	add	x0, sp, #0x6d0
000000000002994c	bl	__ZNK11CDObjectSetI8CDObjectE6FilterI6CDBondEES_IT_Ev
0000000000029950	ldr	x21, [sp, #0x408]
0000000000029954	add	x19, x19, #0x8
0000000000029958	cmp	x21, x19
000000000002995c	b.eq	0x299cc
0000000000029960	ldr	x22, [x21, #0x20]
0000000000029964	ldr	w8, [x22, #0x100]
0000000000029968	cmp	w8, #0x1
000000000002996c	b.lt	0x2997c
0000000000029970	ldr	x1, [x22, #0xf0]
0000000000029974	add	x0, sp, #0x6d0
0000000000029978	bl	__ZN12_GLOBAL__N_128RemoveAtomAndAssociatedBondsER11CDObjectSetI8CDObjectEPK6CDAtom
000000000002997c	ldr	w8, [x22, #0x104]
0000000000029980	cmp	w8, #0x1
0000000000029984	b.lt	0x29994
0000000000029988	ldr	x1, [x22, #0xf8]
000000000002998c	add	x0, sp, #0x6d0
0000000000029990	bl	__ZN12_GLOBAL__N_128RemoveAtomAndAssociatedBondsER11CDObjectSetI8CDObjectEPK6CDAtom
0000000000029994	ldr	x9, [x21, #0x8]
0000000000029998	cbz	x9, 0x299ac
000000000002999c	mov	x8, x9
00000000000299a0	ldr	x9, [x9]
00000000000299a4	cbnz	x9, 0x2999c
00000000000299a8	b	0x299c0
00000000000299ac	ldr	x8, [x21, #0x10]
00000000000299b0	ldr	x9, [x8]
00000000000299b4	cmp	x9, x21
00000000000299b8	mov	x21, x8
00000000000299bc	b.ne	0x299ac
00000000000299c0	mov	x21, x8
00000000000299c4	cmp	x8, x19
00000000000299c8	b.ne	0x29960
00000000000299cc	ldr	x1, [sp, #0x410]
00000000000299d0	add	x0, sp, #0x408
00000000000299d4	bl	__ZNSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000299d8	adrp	x19, 1763 ; 0x70c000
00000000000299dc	add	x19, x19, #0x768
00000000000299e0	ldrh	w8, [x19]
00000000000299e4	add	w8, w8, #0x1
00000000000299e8	strh	w8, [x19]
00000000000299ec	add	x0, sp, #0x698
00000000000299f0	mov	x1, x20
00000000000299f4	bl	__ZN15BracketAnalyzerC1ERK11CdSelection
00000000000299f8	add	x0, sp, #0x660
00000000000299fc	mov	x1, x20
0000000000029a00	bl	__ZN13ChargeEffectsC1ERK11CdSelection
0000000000029a04	ldr	x8, [x20]
0000000000029a08	ldr	x8, [x8, #0x98]
0000000000029a0c	mov	x0, x20
0000000000029a10	blr	x8
0000000000029a14	mov	x1, x0
0000000000029a18	add	x0, sp, #0x408
0000000000029a1c	ldr	x2, [sp, #0x38]
0000000000029a20	mov	w3, #0x0
0000000000029a24	bl	__ZN14CdSetSelectionC2EPK4PageRK11CDObjectSetI8CDObjectEb
0000000000029a28	ands	w8, w25, #0x40000000
0000000000029a2c	str	w8, [sp, #0x44]
0000000000029a30	mov	w8, #0x40000000
0000000000029a34	csel	w21, w25, w8, eq
0000000000029a38	mov	w8, #0x28
0000000000029a3c	mov	w9, #0x8
0000000000029a40	csel	w2, w9, w8, eq
0000000000029a44	add	x0, sp, #0x378
0000000000029a48	add	x1, sp, #0x408
0000000000029a4c	bl	__ZN20DerivedAtomBondTableC1ERK11CdSelectioni
0000000000029a50	ldr	x8, [sp, #0x408]
0000000000029a54	ldr	x8, [x8, #0xe8]
0000000000029a58	add	x0, sp, #0x408
0000000000029a5c	blr	x8
0000000000029a60	ldr	x22, [sp, #0x428]
0000000000029a64	ldr	x25, [x22], #0x8
0000000000029a68	cmp	x25, x22
0000000000029a6c	b.eq	0x29ae4
0000000000029a70	mov	w19, #0x0
0000000000029a74	ldr	x0, [x25, #0x20]
0000000000029a78	ldr	x8, [x0]
0000000000029a7c	ldr	x9, [x8, #0x1f8]
0000000000029a80	add	x8, sp, #0xe8
0000000000029a84	blr	x9
0000000000029a88	ldr	d0, [sp, #0xf8]
0000000000029a8c	fcmp	d0, #0.0
0000000000029a90	cset	w26, ne
0000000000029a94	ldr	x0, [x25, #0x20]
0000000000029a98	bl	__ZN6CDAtom8ModifiedEv
0000000000029a9c	ldr	x0, [x25, #0x20]
0000000000029aa0	bl	__ZN6CDAtom14InvalBetaBondsEv
0000000000029aa4	ldr	x9, [x25, #0x8]
0000000000029aa8	cbz	x9, 0x29abc
0000000000029aac	mov	x8, x9
0000000000029ab0	ldr	x9, [x9]
0000000000029ab4	cbnz	x9, 0x29aac
0000000000029ab8	b	0x29ad0
0000000000029abc	ldr	x8, [x25, #0x10]
0000000000029ac0	ldr	x9, [x8]
0000000000029ac4	cmp	x9, x25
0000000000029ac8	mov	x25, x8
0000000000029acc	b.ne	0x29abc
0000000000029ad0	orr	w19, w19, w26
0000000000029ad4	mov	x25, x8
0000000000029ad8	cmp	x8, x22
0000000000029adc	b.ne	0x29a74
0000000000029ae0	b	0x29ae8
0000000000029ae4	mov	w19, #0x0
0000000000029ae8	mov	x0, x20
0000000000029aec	bl	__ZNK11CdSelection36GetAllSelectableObjectsLogicalBoundsEv
0000000000029af0	ldr	q1, [x0]
0000000000029af4	ldr	q0, [x0, #0x10]
0000000000029af8	stp	q0, q1, [sp, #0x10]
0000000000029afc	add	x8, sp, #0x360
0000000000029b00	mov	x0, x20
0000000000029b04	bl	__Z17PerceiveAromaticsRK11CdSelection
0000000000029b08	add	x8, sp, #0x348
0000000000029b0c	add	x0, sp, #0x6d0
0000000000029b10	add	x1, sp, #0x408
0000000000029b14	bl	__ZN12_GLOBAL__N_116GetCurrentCenterER11CDObjectSetI8CDObjectER14CdSetSelection
0000000000029b18	ldr	x8, [x20]
0000000000029b1c	ldr	x8, [x8, #0x98]
0000000000029b20	mov	x0, x20
0000000000029b24	blr	x8
0000000000029b28	mov	w1, #0x805
0000000000029b2c	bl	__ZNK4Page14GetDrawSettingE10CDXDatumID
0000000000029b30	bl	__ZNK9CDVariant8AsDoubleEv
0000000000029b34	fmov	d8, d0
0000000000029b38	and	w8, w21, #0x1
0000000000029b3c	orr	w8, w8, w19
0000000000029b40	str	w21, [sp, #0x40]
0000000000029b44	tbnz	w8, #0x0, 0x29d14
0000000000029b48	ldr	x8, [sp, #0x408]
0000000000029b4c	ldr	x8, [x8, #0xf0]
0000000000029b50	add	x0, sp, #0x408
0000000000029b54	blr	x8
0000000000029b58	ldr	x1, [sp, #0x430]
0000000000029b5c	add	x0, sp, #0xe8
0000000000029b60	bl	__ZNSt3__13setIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEEC2B8ue170006ERKS7_
0000000000029b64	stp	xzr, xzr, [sp, #0x60]
0000000000029b68	str	xzr, [sp, #0x70]
0000000000029b6c	ldr	x1, [sp, #0xf8]
0000000000029b70	cbz	x1, 0x29cbc
0000000000029b74	add	x0, sp, #0x60
0000000000029b78	bl	__ZNSt3__16vectorIdNS_9allocatorIdEEE7reserveEm
0000000000029b7c	ldr	x27, [sp, #0xe8]
0000000000029b80	add	x8, sp, #0xe8
0000000000029b84	add	x26, x8, #0x8
0000000000029b88	cmp	x27, x26
0000000000029b8c	b.eq	0x29cbc
0000000000029b90	add	x8, sp, #0x60
0000000000029b94	add	x25, x8, #0x10
0000000000029b98	mov	x21, #0x7ffffffffffffff8
0000000000029b9c	mov	x28, #0x1fffffffffffffff
0000000000029ba0	ldr	x0, [x27, #0x20]
0000000000029ba4	bl	__ZNK6CDBond21IsGraphicSequenceBondEv
0000000000029ba8	tbnz	w0, #0x0, 0x29c84
0000000000029bac	ldr	x8, [x27, #0x20]
0000000000029bb0	ldr	x0, [x8, #0xf0]
0000000000029bb4	ldr	x8, [x0]
0000000000029bb8	ldr	x9, [x8, #0x1f8]
0000000000029bbc	sub	x8, x29, #0x98
0000000000029bc0	blr	x9
0000000000029bc4	ldr	x8, [x27, #0x20]
0000000000029bc8	ldr	x0, [x8, #0xf8]
0000000000029bcc	ldr	x8, [x0]
0000000000029bd0	ldr	x9, [x8, #0x1f8]
0000000000029bd4	sub	x8, x29, #0xb0
0000000000029bd8	blr	x9
0000000000029bdc	sub	x0, x29, #0x98
0000000000029be0	sub	x1, x29, #0xb0
0000000000029be4	bl	__ZN2cs10Distance3DINS_15PointTemplate3DIdEEEEdRKT_S5_
0000000000029be8	fmov	d8, d0
0000000000029bec	ldp	x9, x8, [sp, #0x68]
0000000000029bf0	cmp	x9, x8
0000000000029bf4	b.hs	0x29c04
0000000000029bf8	str	d8, [x9], #0x8
0000000000029bfc	str	x9, [sp, #0x68]
0000000000029c00	b	0x29c84
0000000000029c04	ldr	x0, [sp, #0x60]
0000000000029c08	sub	x10, x9, x0
0000000000029c0c	asr	x22, x10, #3
0000000000029c10	add	x10, x22, #0x1
0000000000029c14	lsr	x11, x10, #61
0000000000029c18	cbnz	x11, 0x2a814
0000000000029c1c	sub	x8, x8, x0
0000000000029c20	asr	x11, x8, #2
0000000000029c24	cmp	x11, x10
0000000000029c28	csel	x10, x11, x10, hi
0000000000029c2c	cmp	x8, x21
0000000000029c30	csel	x1, x10, x28, lo
0000000000029c34	cbz	x1, 0x29c4c
0000000000029c38	mov	x0, x25
0000000000029c3c	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIdEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
0000000000029c40	mov	x8, x0
0000000000029c44	ldp	x0, x9, [sp, #0x60]
0000000000029c48	b	0x29c50
0000000000029c4c	mov	x8, #0x0
0000000000029c50	add	x10, x8, x22, lsl #3
```

### `WriteCDXAtomBondTable(Page*, CDAtom const*, DerivedAtomBondTable const&, int&)`

- **符号原名**：`__Z21WriteCDXAtomBondTableP4PagePK6CDAtomRK20DerivedAtomBondTableRi` (1113 行, 来自 `ChemDrawBase`)

```asm
0000000000410dd8	stp	d15, d14, [sp, #-0xa0]!
0000000000410ddc	stp	d13, d12, [sp, #0x10]
0000000000410de0	stp	d11, d10, [sp, #0x20]
0000000000410de4	stp	d9, d8, [sp, #0x30]
0000000000410de8	stp	x28, x27, [sp, #0x40]
0000000000410dec	stp	x26, x25, [sp, #0x50]
0000000000410df0	stp	x24, x23, [sp, #0x60]
0000000000410df4	stp	x22, x21, [sp, #0x70]
0000000000410df8	stp	x20, x19, [sp, #0x80]
0000000000410dfc	stp	x29, x30, [sp, #0x90]
0000000000410e00	add	x29, sp, #0x90
0000000000410e04	sub	sp, sp, #0x3b0
0000000000410e08	mov	x20, x3
0000000000410e0c	mov	x19, x2
0000000000410e10	mov	x27, x1
0000000000410e14	mov	x23, x0
0000000000410e18	mov	w0, #0x158
0000000000410e1c	bl	0x5759bc ; symbol stub for: __Znwm
0000000000410e20	mov	x21, x0
0000000000410e24	ldr	w8, [x20]
0000000000410e28	add	w1, w8, #0x1
0000000000410e2c	str	x20, [sp, #0x18]
0000000000410e30	str	w1, [x20]
0000000000410e34	bl	0x5736dc ; symbol stub for: __ZN11CDXFragmentC1Ei
0000000000410e38	add	x0, sp, #0x310
0000000000410e3c	mov	x1, x19
0000000000410e40	bl	__ZN20DerivedAtomBondTableC2ERKS_
0000000000410e44	add	x0, sp, #0x240
0000000000410e48	bl	__ZN12AtomTabEntryC2Ev
0000000000410e4c	add	x8, sp, #0x228
0000000000410e50	str	xzr, [sp, #0x238]
0000000000410e54	add	x8, x8, #0x8
0000000000410e58	str	xzr, [sp, #0x230]
0000000000410e5c	str	x8, [sp, #0x228]
0000000000410e60	mov	x0, x23
0000000000410e64	mov	w1, #0x805
0000000000410e68	bl	__ZNK4Page14GetDrawSettingE10CDXDatumID
0000000000410e6c	bl	__ZNK9CDVariant8AsDoubleEv
0000000000410e70	fmov	d8, d0
0000000000410e74	mov	x0, x23
0000000000410e78	mov	w1, #0x803
0000000000410e7c	bl	__ZNK4Page14GetDrawSettingE10CDXDatumID
0000000000410e80	bl	__ZNK9CDVariant5AsIntEv
0000000000410e84	mov	x22, x0
0000000000410e88	ldr	x0, [sp, #0x330]
0000000000410e8c	ldr	x2, [sp, #0x328]
0000000000410e90	subs	x8, x0, x2
0000000000410e94	asr	x8, x8, #1
0000000000410e98	mov	x9, #-0x5555555555555556
0000000000410e9c	movk	x9, #0xaaab
0000000000410ea0	mul	x8, x8, x9
0000000000410ea4	clz	x8, x8
0000000000410ea8	mov	w9, #0x7e
0000000000410eac	sub	x8, x9, x8, lsl #1
0000000000410eb0	cmp	x0, x2
0000000000410eb4	csel	x5, xzr, x8, eq
0000000000410eb8	add	x4, sp, #0xb0
0000000000410ebc	mov	x1, x0
0000000000410ec0	mov	x3, x2
0000000000410ec4	mov	w6, #0x1
0000000000410ec8	bl	__ZNSt3__111__introsortINS_17_ClassicAlgPolicyERNS_6__lessIvvEENS_16reverse_iteratorINS_11__wrap_iterIP12BondTabEntryEEEELb0EEEvT1_SB_T0_NS_15iterator_traitsISB_E15difference_typeEb
0000000000410ecc	str	x19, [sp, #0x40]
0000000000410ed0	str	xzr, [sp, #0x30]
0000000000410ed4	str	x21, [sp, #0x68]
0000000000410ed8	str	x23, [sp, #0x10]
0000000000410edc	cbz	x27, 0x4110e8
0000000000410ee0	ldr	x24, [sp, #0x328]
0000000000410ee4	ldr	x8, [sp, #0x330]
0000000000410ee8	cmp	x24, x8
0000000000410eec	b.eq	0x4110e8
0000000000410ef0	mov	w28, #0x0
0000000000410ef4	add	x8, sp, #0x240
0000000000410ef8	add	x8, x8, #0x20
0000000000410efc	stp	xzr, x8, [sp, #0x30]
0000000000410f00	add	x26, x24, #0x2
0000000000410f04	mov	w8, #-0x1
0000000000410f08	str	x8, [sp, #0x20]
0000000000410f0c	mov	w8, #-0x1
0000000000410f10	str	w8, [sp, #0x48]
0000000000410f14	mov	w8, #-0x1
0000000000410f18	str	w8, [sp, #0x28]
0000000000410f1c	ldrsh	w9, [x26]
0000000000410f20	ldursh	w8, [x26, #-0x2]
0000000000410f24	tbnz	w9, #0x1f, 0x410f38
0000000000410f28	mov	x19, x24
0000000000410f2c	mov	x20, x26
0000000000410f30	tbz	w8, #0x1f, 0x4110cc
0000000000410f34	b	0x410f44
0000000000410f38	mov	x19, x26
0000000000410f3c	mov	x20, x24
0000000000410f40	tbnz	w8, #0x1f, 0x4110cc
0000000000410f44	mov	x0, x27
0000000000410f48	bl	__ZNK6CDAtom16GetChemicalBondsEv
0000000000410f4c	ldp	x9, x8, [x0]
0000000000410f50	sub	x8, x8, x9
0000000000410f54	sxtw	x21, w28
0000000000410f58	cmp	x21, x8, asr #3
0000000000410f5c	b.hs	0x4110cc
0000000000410f60	ldrsh	w8, [x20]
0000000000410f64	str	w8, [sp, #0xb0]
0000000000410f68	add	x0, sp, #0x228
0000000000410f6c	add	x1, sp, #0xb0
0000000000410f70	add	x2, sp, #0xb0
0000000000410f74	bl	__ZNSt3__16__treeIiNS_4lessIiEENS_9allocatorIiEEE25__emplace_unique_key_argsIiJiEEENS_4pairINS_15__tree_iteratorIiPNS_11__tree_nodeIiPvEElEEbEERKT_DpOT0_
0000000000410f78	mov	x0, x27
0000000000410f7c	bl	__ZNK6CDAtom16GetChemicalBondsEv
0000000000410f80	ldr	x8, [x0]
0000000000410f84	ldr	x25, [x8, x21, lsl #3]
0000000000410f88	ldrsh	x21, [x20]
0000000000410f8c	ldr	x23, [sp, #0x310]
0000000000410f90	ldp	x8, x9, [x25, #0xf0]
0000000000410f94	cmp	x9, x27
0000000000410f98	csel	x10, x8, xzr, eq
0000000000410f9c	cmp	x8, x27
0000000000410fa0	csel	x0, x9, x10, eq
0000000000410fa4	ldr	x8, [x0]
0000000000410fa8	ldr	x9, [x8, #0x1f8]
0000000000410fac	add	x8, sp, #0xb0
0000000000410fb0	blr	x9
0000000000410fb4	mov	w8, #0xd0
0000000000410fb8	smaddl	x8, w21, w8, x23
0000000000410fbc	ldr	q0, [x8, #0x20]
0000000000410fc0	str	q0, [sp, #0x70]
0000000000410fc4	ldr	q0, [sp, #0xb0]
0000000000410fc8	str	q0, [sp, #0x50]
0000000000410fcc	ldr	d9, [x8, #0x30]
0000000000410fd0	ldr	d10, [sp, #0xc0]
0000000000410fd4	ldr	x8, [x27]
0000000000410fd8	ldr	x9, [x8, #0x1f8]
0000000000410fdc	add	x8, sp, #0x210
0000000000410fe0	mov	x0, x27
0000000000410fe4	blr	x9
0000000000410fe8	fadd	d0, d9, d10
0000000000410fec	ldr	q1, [sp, #0x70]
0000000000410ff0	ldr	q2, [sp, #0x50]
0000000000410ff4	fadd.2d	v1, v1, v2
0000000000410ff8	ldr	d2, [sp, #0x220]
0000000000410ffc	fsub	d0, d0, d2
0000000000411000	ldr	q2, [sp, #0x210]
0000000000411004	fsub.2d	v1, v1, v2
0000000000411008	str	q1, [sp, #0x260]
000000000041100c	str	d0, [sp, #0x270]
0000000000411010	add	x0, sp, #0x310
0000000000411014	add	x1, sp, #0x240
0000000000411018	bl	__ZNSt3__16vectorI12AtomTabEntryNS_9allocatorIS1_EEE9push_backB8ue170006ERKS1_
000000000041101c	ldr	w8, [sp, #0x318]
0000000000411020	ldr	w9, [sp, #0x310]
0000000000411024	sub	w8, w8, w9
0000000000411028	lsr	w8, w8, #4
000000000041102c	mov	w9, #0x4ec5
0000000000411030	ldr	w10, [sp, #0x48]
0000000000411034	madd	w8, w8, w9, w10
0000000000411038	strh	w8, [x19]
000000000041103c	cbz	w28, 0x411048
0000000000411040	add	w28, w28, #0x1
0000000000411044	b	0x4110cc
0000000000411048	ldr	x8, [x25]
000000000041104c	ldr	x8, [x8, #0x50]
0000000000411050	mov	x0, x25
0000000000411054	mov	w1, #0x805
0000000000411058	blr	x8
000000000041105c	bl	__ZNK9CDVariant8AsDoubleEv
0000000000411060	fmov	d8, d0
0000000000411064	ldr	x8, [x25]
0000000000411068	ldr	x8, [x8, #0x50]
000000000041106c	mov	x0, x25
0000000000411070	mov	w1, #0x803
0000000000411074	blr	x8
0000000000411078	bl	__ZNK9CDVariant5AsIntEv
000000000041107c	mov	x22, x0
0000000000411080	ldrsh	x8, [x20]
0000000000411084	ldr	x9, [sp, #0x310]
0000000000411088	mov	w10, #0xd0
000000000041108c	smaddl	x8, w8, w10, x9
0000000000411090	add	x0, x8, #0x20
0000000000411094	ldr	x1, [sp, #0x38]
0000000000411098	fmov	d0, d8
000000000041109c	bl	__ZN2cs12FixedScale2DINS_15PointTemplate3DIdEEdEEvPT_RKS3_T0_
00000000004110a0	ldrsh	w8, [x20]
00000000004110a4	str	x8, [sp, #0x20]
00000000004110a8	ldrsh	w8, [x19]
00000000004110ac	str	w8, [sp, #0x28]
00000000004110b0	ldp	x8, x9, [x25, #0xf0]
00000000004110b4	cmp	x9, x27
00000000004110b8	csel	x10, x8, xzr, eq
00000000004110bc	cmp	x8, x27
00000000004110c0	csel	x8, x9, x10, eq
00000000004110c4	str	x8, [sp, #0x30]
00000000004110c8	mov	w28, #0x1
00000000004110cc	add	x24, x24, #0x6
00000000004110d0	ldr	x8, [sp, #0x330]
00000000004110d4	add	x9, x26, #0x4
00000000004110d8	add	x26, x26, #0x6
00000000004110dc	cmp	x9, x8
00000000004110e0	b.ne	0x410f1c
00000000004110e4	b	0x4110f8
00000000004110e8	mov	w8, #-0x1
00000000004110ec	str	w8, [sp, #0x28]
00000000004110f0	mov	w8, #-0x1
00000000004110f4	str	x8, [sp, #0x20]
00000000004110f8	add	x19, sp, #0x210
00000000004110fc	add	x0, sp, #0x210
0000000000411100	mov	w1, #0x0
0000000000411104	mov	x2, #0x0
0000000000411108	bl	__ZN12sdgExceptionC2ENS_4TypeEPKc
000000000041110c	fcvtzs	w4, d8
0000000000411110	str	x19, [sp]
0000000000411114	sxth	w5, w22
0000000000411118	add	x0, sp, #0x310
000000000041111c	mov	w1, #0xa831
0000000000411120	movk	w1, #0x1722, lsl #16
0000000000411124	mov	x2, #0x0
0000000000411128	mov	x3, #0x0
000000000041112c	mov	x6, #0x0
0000000000411130	mov	x7, #0x0
0000000000411134	bl	__Z10SDGCleanUpR20DerivedAtomBondTablejPKNSt3__13setIiNS1_4lessIiEENS1_9allocatorIiEEEES9_ssPNS1_3mapIiiS4_NS5_INS1_4pairIKiiEEEEEESG_P12sdgException
0000000000411138	ldr	w20, [sp, #0x28]
000000000041113c	cmp	x27, #0x0
0000000000411140	ldr	x8, [sp, #0x30]
0000000000411144	ccmp	x8, #0x0, #0x4, ne
0000000000411148	cset	w8, ne
000000000041114c	str	w8, [sp, #0x38]
0000000000411150	b.eq	0x411404
0000000000411154	mov	x8, #0x0
0000000000411158	adrp	x9, 619 ; 0x67c000
000000000041115c	add	x9, x9, #0x728
0000000000411160	add	x22, sp, #0xb0
0000000000411164	add	x9, x9, #0x10
0000000000411168	str	x9, [sp, #0xb0]
000000000041116c	add	x9, sp, #0xb0
0000000000411170	mov	x10, #0x3ff0000000000000
0000000000411174	add	x11, sp, #0xb0
0000000000411178	cmp	x8, #0x2
000000000041117c	b.hi	0x4111a4
0000000000411180	mov	w12, #0x28
0000000000411184	mov	w13, #0x2
0000000000411188	str	xzr, [x11, x12]
000000000041118c	str	xzr, [x11, x13, lsl #3]
0000000000411190	add	x13, x13, #0x1
0000000000411194	add	x14, x8, x13
0000000000411198	add	x12, x12, #0x20
000000000041119c	cmp	x14, #0x5
00000000004111a0	b.ne	0x411188
00000000004111a4	add	x12, x9, x8, lsl #5
00000000004111a8	add	x12, x12, x8, lsl #3
00000000004111ac	add	x13, x8, #0x1
00000000004111b0	str	x10, [x12, #0x8]
00000000004111b4	add	x11, x11, #0x28
00000000004111b8	mov	x8, x13
00000000004111bc	cmp	x13, #0x4
```

### `ccGetLongestChainOfRings(ccMolecule const&, ccSet const&, ccSet&, ccSet&, std::__1::vector<std::__1::vector<int, std::__1::allocator<int>>, std::__1::allocator<std::__1::vector<int, std::__1::allocator<int>>>>&)`

- **符号原名**：`__Z24ccGetLongestChainOfRingsRK10ccMoleculeRK5ccSetRS2_S5_RNSt3__16vectorINS7_IiNS6_9allocatorIiEEEENS8_ISA_EEEE` (1023 行, 来自 `CoreChemistry`)

```asm
000000000046d738	stp	x28, x27, [sp, #-0x60]!
000000000046d73c	stp	x26, x25, [sp, #0x10]
000000000046d740	stp	x24, x23, [sp, #0x20]
000000000046d744	stp	x22, x21, [sp, #0x30]
000000000046d748	stp	x20, x19, [sp, #0x40]
000000000046d74c	stp	x29, x30, [sp, #0x50]
000000000046d750	add	x29, sp, #0x50
000000000046d754	sub	sp, sp, #0x1c0
000000000046d758	mov	x27, x4
000000000046d75c	mov	x24, x3
000000000046d760	mov	x23, x2
000000000046d764	mov	x19, x1
000000000046d768	mov	x20, x0
000000000046d76c	mov	w1, #0x0
000000000046d770	bl	__ZNK10ccMolecule11GetRingInfoEN10ccRingInfo14PerceptionTypeE
000000000046d774	mov	x22, x0
000000000046d778	ldr	x8, [x20]
000000000046d77c	ldr	x8, [x8, #0x138]
000000000046d780	mov	x0, x20
000000000046d784	blr	x8
000000000046d788	mov	x1, x0
000000000046d78c	mov	x0, x24
000000000046d790	bl	__ZN5ccSet14EmptyAndResizeEi
000000000046d794	sub	x0, x29, #0xb0
000000000046d798	mov	w1, #-0x1
000000000046d79c	bl	__ZN5ccSetC1Ei
000000000046d7a0	mov	x0, x19
000000000046d7a4	mov	w1, #-0x1
000000000046d7a8	bl	__ZNK5ccSet7NextMemEi
000000000046d7ac	stur	w0, [x29, #-0xb4]
000000000046d7b0	cmn	w0, #0x1
000000000046d7b4	b.eq	0x46d838
000000000046d7b8	ldr	x8, [x22, #0x420]
000000000046d7bc	ldr	x8, [x8, w0, sxtw #3]
000000000046d7c0	add	x1, x8, #0x58
000000000046d7c4	add	x0, sp, #0x100
000000000046d7c8	bl	__ZN5ccSetC1ERKS_
000000000046d7cc	sub	x0, x29, #0xb0
000000000046d7d0	add	x1, sp, #0x100
000000000046d7d4	bl	__ZN5ccSetpLERKS_
000000000046d7d8	add	x0, sp, #0x100
000000000046d7dc	mov	w1, #-0x1
000000000046d7e0	bl	__ZNK5ccSet7NextMemEi
000000000046d7e4	mov	x25, x0
000000000046d7e8	cmn	w25, #0x1
000000000046d7ec	b.eq	0x46d820
000000000046d7f0	mov	x0, x24
000000000046d7f4	mov	x1, x25
000000000046d7f8	bl	__ZNK5ccSet5IsMemEi
000000000046d7fc	eor	w2, w0, #0x1
000000000046d800	mov	x0, x24
000000000046d804	mov	x1, x25
000000000046d808	bl	__ZN5ccSet6SetMemEib
000000000046d80c	add	x0, sp, #0x100
000000000046d810	mov	x1, x25
000000000046d814	bl	__ZNK5ccSet7NextMemEi
000000000046d818	mov	x25, x0
000000000046d81c	b	0x46d7e8
000000000046d820	add	x0, sp, #0x100
000000000046d824	bl	__ZN5ccSetD1Ev
000000000046d828	ldur	w1, [x29, #-0xb4]
000000000046d82c	mov	x0, x19
000000000046d830	bl	__ZNK5ccSet7NextMemEi
000000000046d834	b	0x46d7ac
000000000046d838	add	x8, sp, #0x100
000000000046d83c	sub	x0, x29, #0xb0
000000000046d840	mov	x1, x24
000000000046d844	bl	__ZNK5ccSetmiERKS_
000000000046d848	ldr	w8, [sp, #0x150]
000000000046d84c	cmn	w8, #0x1
000000000046d850	b.eq	0x46e4e0
000000000046d854	mov	x0, x20
000000000046d858	bl	__ZNK10ccMolecule12GetAlphaSetsEv
000000000046d85c	add	x8, sp, #0xa8
000000000046d860	mov	x1, x24
000000000046d864	bl	__ZNK5ccAlf8Alpha_BAERK5ccSet
000000000046d868	add	x1, sp, #0xa8
000000000046d86c	mov	x0, x23
000000000046d870	bl	__ZN5ccSetaSERKS_
000000000046d874	add	x0, sp, #0xa8
000000000046d878	bl	__ZN5ccSetD1Ev
000000000046d87c	ldr	w0, [x23, #0x54]
000000000046d880	tbz	w0, #0x1f, 0x46d890
000000000046d884	mov	x0, x23
000000000046d888	bl	__ZNK5ccSet14CountTotalBitsEv
000000000046d88c	str	w0, [x23, #0x54]
000000000046d890	cmp	w0, #0x4
000000000046d894	b.lt	0x46e4e0
000000000046d898	ldr	w0, [x19, #0x54]
000000000046d89c	tbz	w0, #0x1f, 0x46d8ac
000000000046d8a0	mov	x0, x19
000000000046d8a4	bl	__ZNK5ccSet14CountTotalBitsEv
000000000046d8a8	str	w0, [x19, #0x54]
000000000046d8ac	cmp	w0, #0x2
000000000046d8b0	b.ne	0x46d9d8
000000000046d8b4	add	x0, sp, #0x100
000000000046d8b8	mov	w1, #-0x1
000000000046d8bc	bl	__ZNK5ccSet7NextMemEi
000000000046d8c0	mov	x20, x0
000000000046d8c4	add	x8, sp, #0xa8
000000000046d8c8	add	x21, x8, #0x10
000000000046d8cc	mov	x23, #0x7ffffffffffffffc
000000000046d8d0	mov	x24, #0x3fffffffffffffff
000000000046d8d4	cmn	w20, #0x1
000000000046d8d8	b.eq	0x46e4e0
000000000046d8dc	stp	xzr, xzr, [sp, #0xa8]
000000000046d8e0	str	xzr, [sp, #0xb8]
000000000046d8e4	add	x0, sp, #0x100
000000000046d8e8	mov	w1, #-0x1
000000000046d8ec	bl	__ZNK5ccSet7NextMemEi
000000000046d8f0	mov	x22, x0
000000000046d8f4	ldp	x9, x8, [sp, #0xb0]
000000000046d8f8	cmp	x9, x8
000000000046d8fc	b.hs	0x46d90c
000000000046d900	str	w22, [x9], #0x4
000000000046d904	str	x9, [sp, #0xb0]
000000000046d908	b	0x46d98c
000000000046d90c	ldr	x0, [sp, #0xa8]
000000000046d910	sub	x10, x9, x0
000000000046d914	asr	x19, x10, #2
000000000046d918	add	x10, x19, #0x1
000000000046d91c	lsr	x11, x10, #62
000000000046d920	cbnz	x11, 0x46e570
000000000046d924	sub	x8, x8, x0
000000000046d928	asr	x11, x8, #1
000000000046d92c	cmp	x11, x10
000000000046d930	csel	x10, x11, x10, hi
000000000046d934	cmp	x8, x23
000000000046d938	csel	x1, x10, x24, lo
000000000046d93c	cbz	x1, 0x46d954
000000000046d940	mov	x0, x21
000000000046d944	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIiEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
000000000046d948	mov	x8, x0
000000000046d94c	ldp	x0, x9, [sp, #0xa8]
000000000046d950	b	0x46d958
000000000046d954	mov	x8, #0x0
000000000046d958	add	x10, x8, x19, lsl #2
000000000046d95c	mov	x11, x10
000000000046d960	str	w22, [x11], #0x4
000000000046d964	cmp	x9, x0
000000000046d968	b.eq	0x46d978
000000000046d96c	ldr	w12, [x9, #-0x4]!
000000000046d970	str	w12, [x10, #-0x4]!
000000000046d974	b	0x46d964
000000000046d978	add	x8, x8, x1, lsl #2
000000000046d97c	stp	x10, x11, [sp, #0xa8]
000000000046d980	str	x8, [sp, #0xb8]
000000000046d984	cbz	x0, 0x46d98c
000000000046d988	bl	0x889280 ; symbol stub for: __ZdlPv
000000000046d98c	ldp	x8, x9, [x27, #0x8]
000000000046d990	cmp	x8, x9
000000000046d994	b.eq	0x46d9a8
000000000046d998	add	x1, sp, #0xa8
000000000046d99c	mov	x0, x27
000000000046d9a0	bl	__ZNSt3__16vectorINS0_IiNS_9allocatorIiEEEENS1_IS3_EEE22__construct_one_at_endB8ue170006IJRKS3_EEEvDpOT_
000000000046d9a4	b	0x46d9b4
000000000046d9a8	add	x1, sp, #0xa8
000000000046d9ac	mov	x0, x27
000000000046d9b0	bl	__ZNSt3__16vectorINS0_IiNS_9allocatorIiEEEENS1_IS3_EEE21__push_back_slow_pathIRKS3_EEvOT_
000000000046d9b4	ldr	x0, [sp, #0xa8]
000000000046d9b8	cbz	x0, 0x46d9c4
000000000046d9bc	str	x0, [sp, #0xb0]
000000000046d9c0	bl	0x889280 ; symbol stub for: __ZdlPv
000000000046d9c4	add	x0, sp, #0x100
000000000046d9c8	mov	x1, x20
000000000046d9cc	bl	__ZNK5ccSet7NextMemEi
000000000046d9d0	mov	x20, x0
000000000046d9d4	b	0x46d8d4
000000000046d9d8	add	x8, sp, #0x90
000000000046d9dc	stp	xzr, xzr, [sp, #0x98]
000000000046d9e0	add	x8, x8, #0x8
000000000046d9e4	str	x8, [sp, #0x90]
000000000046d9e8	str	x19, [sp, #0x8]
000000000046d9ec	mov	x0, x19
000000000046d9f0	mov	w1, #-0x1
000000000046d9f4	bl	__ZNK5ccSet7NextMemEi
000000000046d9f8	sub	x26, x29, #0xb4
000000000046d9fc	adrp	x23, 1335 ; 0x9a4000
000000000046da00	ldr	x23, [x23, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000046da04	mov	w21, #0x38
000000000046da08	stp	x22, x27, [sp, #0x20]
000000000046da0c	stur	w0, [x29, #-0xb4]
000000000046da10	cmn	w0, #0x1
000000000046da14	b.eq	0x46dc98
000000000046da18	ldr	x8, [x22, #0x420]
000000000046da1c	ldr	x8, [x8, w0, sxtw #3]
000000000046da20	add	x1, x8, #0x58
000000000046da24	add	x0, sp, #0xa8
000000000046da28	bl	__ZN5ccSetC1ERKS_
000000000046da2c	add	x0, sp, #0xa8
000000000046da30	mov	w1, #-0x1
000000000046da34	bl	__ZNK5ccSet7NextMemEi
000000000046da38	mov	x24, x0
000000000046da3c	ldr	x8, [x20]
000000000046da40	ldr	x8, [x8, #0x1a8]
000000000046da44	mov	x0, x20
000000000046da48	mov	x1, x24
000000000046da4c	blr	x8
000000000046da50	ldr	w27, [x0, #0x14]
000000000046da54	str	x26, [sp, #0x78]
000000000046da58	add	x0, sp, #0x90
000000000046da5c	sub	x1, x29, #0xb4
000000000046da60	add	x3, sp, #0x78
000000000046da64	add	x4, sp, #0x60
000000000046da68	mov	x2, x23
000000000046da6c	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_6vectorIiNS_9allocatorIiEEEEEENS_19__map_value_compareIiS6_NS_4lessIiEELb1EEENS3_IS6_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS6_PNS_11__tree_nodeIS6_PvEElEEbEERKT_DpOT0_
000000000046da70	mov	x25, x0
000000000046da74	ldr	w0, [sp, #0xfc]
000000000046da78	tbz	w0, #0x1f, 0x46da88
000000000046da7c	add	x0, sp, #0xa8
000000000046da80	bl	__ZNK5ccSet14CountTotalBitsEv
000000000046da84	str	w0, [sp, #0xfc]
000000000046da88	add	x8, x25, #0x28
000000000046da8c	sxtw	x1, w0
000000000046da90	mov	x0, x8
000000000046da94	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE7reserveEm
000000000046da98	ldr	w8, [sp, #0xf8]
000000000046da9c	cmn	w8, #0x1
000000000046daa0	b.eq	0x46dc7c
000000000046daa4	mov	w28, #0x0
000000000046daa8	cmp	w28, #0x20, lsl #12
000000000046daac	b.eq	0x46e510
000000000046dab0	str	x26, [sp, #0x78]
000000000046dab4	add	x0, sp, #0x90
000000000046dab8	sub	x1, x29, #0xb4
000000000046dabc	add	x3, sp, #0x78
000000000046dac0	add	x4, sp, #0x60
000000000046dac4	mov	x2, x23
000000000046dac8	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_6vectorIiNS_9allocatorIiEEEEEENS_19__map_value_compareIiS6_NS_4lessIiEELb1EEENS3_IS6_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS6_PNS_11__tree_nodeIS6_PvEElEEbEERKT_DpOT0_
000000000046dacc	mov	x25, x0
000000000046dad0	ldr	x10, [x0, #0x30]
000000000046dad4	mov	x8, x0
000000000046dad8	ldr	x9, [x8, #0x38]!
000000000046dadc	cmp	x10, x9
000000000046dae0	b.eq	0x46daf0
000000000046dae4	str	w24, [x10], #0x4
000000000046dae8	str	x10, [x25, #0x30]
000000000046daec	b	0x46db78
000000000046daf0	add	x9, x25, #0x28
000000000046daf4	ldr	x0, [x9]
000000000046daf8	sub	x11, x10, x0
000000000046dafc	asr	x19, x11, #2
000000000046db00	add	x12, x19, #0x1
000000000046db04	lsr	x13, x12, #62
000000000046db08	cbnz	x13, 0x46e558
000000000046db0c	asr	x9, x11, #1
000000000046db10	cmp	x9, x12
000000000046db14	csel	x9, x9, x12, hi
000000000046db18	mov	x12, #0x7ffffffffffffffc
000000000046db1c	cmp	x11, x12
```

### `AlignToTemplate(ccMolecule*, ccMolecule const*, std::__1::vector<int, std::__1::allocator<int>> const&, bool)`

- **符号原名**：`__Z15AlignToTemplateP10ccMoleculePKS_RKNSt3__16vectorIiNS3_9allocatorIiEEEEb` (1020 行, 来自 `CoreChemistry`)

```asm
000000000050c124	stp	d15, d14, [sp, #-0xa0]!
000000000050c128	stp	d13, d12, [sp, #0x10]
000000000050c12c	stp	d11, d10, [sp, #0x20]
000000000050c130	stp	d9, d8, [sp, #0x30]
000000000050c134	stp	x28, x27, [sp, #0x40]
000000000050c138	stp	x26, x25, [sp, #0x50]
000000000050c13c	stp	x24, x23, [sp, #0x60]
000000000050c140	stp	x22, x21, [sp, #0x70]
000000000050c144	stp	x20, x19, [sp, #0x80]
000000000050c148	stp	x29, x30, [sp, #0x90]
000000000050c14c	add	x29, sp, #0x90
000000000050c150	sub	sp, sp, #0x3a0
000000000050c154	str	w3, [sp, #0xc]
000000000050c158	mov	x19, x2
000000000050c15c	str	x1, [sp, #0x30]
000000000050c160	mov	x21, x0
000000000050c164	mov	x8, #0x0
000000000050c168	add	x20, sp, #0x310
000000000050c16c	adrp	x9, 1203 ; 0x9bf000
000000000050c170	add	x9, x9, #0x638
000000000050c174	add	x9, x9, #0x10
000000000050c178	str	x9, [sp, #0x310]
000000000050c17c	add	x9, sp, #0x310
000000000050c180	mov	x10, #0x3ff0000000000000
000000000050c184	cmp	x8, #0x2
000000000050c188	b.hi	0x50c1b0
000000000050c18c	mov	w11, #0x28
000000000050c190	mov	w12, #0x2
000000000050c194	str	xzr, [x9, x11]
000000000050c198	str	xzr, [x9, x12, lsl #3]
000000000050c19c	add	x12, x12, #0x1
000000000050c1a0	add	x13, x8, x12
000000000050c1a4	add	x11, x11, #0x20
000000000050c1a8	cmp	x13, #0x5
000000000050c1ac	b.ne	0x50c194
000000000050c1b0	add	x11, x20, x8, lsl #5
000000000050c1b4	add	x11, x11, x8, lsl #3
000000000050c1b8	add	x12, x8, #0x1
000000000050c1bc	str	x10, [x11, #0x8]
000000000050c1c0	add	x9, x9, #0x28
000000000050c1c4	mov	x8, x12
000000000050c1c8	cmp	x12, #0x4
000000000050c1cc	b.ne	0x50c184
000000000050c1d0	ldp	x26, x8, [x19]
000000000050c1d4	cmp	x26, x8
000000000050c1d8	b.eq	0x50cf68
000000000050c1dc	mov	w22, #-0x1
000000000050c1e0	adrp	x8, 1105 ; 0x95d000
000000000050c1e4	ldr	d10, [x8, #0x288]
000000000050c1e8	mov	w24, #-0x1
000000000050c1ec	mov	w25, #-0x1
000000000050c1f0	mov	w8, #-0x1
000000000050c1f4	str	w8, [sp, #0x28]
000000000050c1f8	mov	x23, x26
000000000050c1fc	ldr	w27, [x23]
000000000050c200	cmn	w27, #0x1
000000000050c204	b.eq	0x50c29c
000000000050c208	cmn	w22, #0x1
000000000050c20c	b.eq	0x50c280
000000000050c210	ldr	x8, [x19]
000000000050c214	sub	x8, x26, x8
000000000050c218	lsr	x28, x8, #2
000000000050c21c	cmn	w24, #0x1
000000000050c220	b.eq	0x50c294
000000000050c224	ldr	x0, [sp, #0x30]
000000000050c228	mov	x1, x22
000000000050c22c	mov	x2, x24
000000000050c230	mov	x3, x28
000000000050c234	bl	__Z15ccAtoAtoA_AngleRK10ccMoleculeiii
000000000050c238	fmov	d9, d0
000000000050c23c	mov	x0, x21
000000000050c240	mov	x1, x25
000000000050c244	ldr	w2, [sp, #0x28]
000000000050c248	mov	x3, x27
000000000050c24c	bl	__Z15ccAtoAtoA_AngleRK10ccMoleculeiii
000000000050c250	fmov	d8, d0
000000000050c254	fmov	d0, d9
000000000050c258	bl	0x889934 ; symbol stub for: _sin
000000000050c25c	fabs	d0, d0
000000000050c260	fcmp	d0, d10
000000000050c264	b.mi	0x50c29c
000000000050c268	fmov	d0, d8
000000000050c26c	bl	0x889934 ; symbol stub for: _sin
000000000050c270	fabs	d0, d0
000000000050c274	fcmp	d0, d10
000000000050c278	b.mi	0x50c29c
000000000050c27c	b	0x50c2c0
000000000050c280	ldr	x8, [x19]
000000000050c284	sub	x8, x26, x8
000000000050c288	lsr	x22, x8, #2
000000000050c28c	mov	x25, x27
000000000050c290	b	0x50c29c
000000000050c294	str	w27, [sp, #0x28]
000000000050c298	mov	x24, x28
000000000050c29c	add	x23, x23, #0x4
000000000050c2a0	ldr	x8, [x19, #0x8]
000000000050c2a4	add	x26, x26, #0x4
000000000050c2a8	cmp	x23, x8
000000000050c2ac	b.ne	0x50c1fc
000000000050c2b0	cmn	w22, #0x1
000000000050c2b4	b.eq	0x50cf68
000000000050c2b8	mov	w28, #-0x1
000000000050c2bc	mov	w27, #-0x1
000000000050c2c0	ldr	x8, [x21]
000000000050c2c4	ldr	x8, [x8, #0x190]
000000000050c2c8	mov	x0, x21
000000000050c2cc	mov	x1, x25
000000000050c2d0	blr	x8
000000000050c2d4	ldr	d0, [x0, #0x18]
000000000050c2d8	ldr	d1, [sp, #0x378]
000000000050c2dc	fsub	d9, d1, d0
000000000050c2e0	ldr	q0, [x0, #0x20]
000000000050c2e4	str	d9, [sp, #0x378]
000000000050c2e8	ldr	q1, [x20, #0x70]
000000000050c2ec	fsub.2d	v0, v1, v0
000000000050c2f0	str	q0, [sp, #0x10]
000000000050c2f4	str	q0, [x20, #0x70]
000000000050c2f8	ldr	x0, [sp, #0x30]
000000000050c2fc	ldr	x8, [x0]
000000000050c300	ldr	x8, [x8, #0x138]
000000000050c304	blr	x8
000000000050c308	cmp	w0, #0x1
000000000050c30c	b.lt	0x50c378
000000000050c310	ldr	x8, [x21]
000000000050c314	ldr	x8, [x8, #0x138]
000000000050c318	mov	x0, x21
000000000050c31c	blr	x8
000000000050c320	cmp	w0, #0x1
000000000050c324	b.lt	0x50c378
000000000050c328	ldr	x0, [sp, #0x30]
000000000050c32c	ldr	x8, [x0]
000000000050c330	ldr	x8, [x8, #0xc0]
000000000050c334	mov	x1, #0x0
000000000050c338	mov	w2, #0x0
000000000050c33c	blr	x8
000000000050c340	fmov	d8, d0
000000000050c344	ldr	x8, [x21]
000000000050c348	ldr	x8, [x8, #0xc0]
000000000050c34c	mov	x0, x21
000000000050c350	mov	x1, #0x0
000000000050c354	mov	w2, #0x0
000000000050c358	blr	x8
000000000050c35c	adrp	x8, 1113 ; 0x965000
000000000050c360	add	x8, x8, #0xce8
000000000050c364	ldr	d1, [x8]
000000000050c368	fadd	d1, d1, d1
000000000050c36c	fcmp	d8, d1
000000000050c370	fccmp	d0, d1, #0x4, gt
000000000050c374	b.gt	0x50cd88
000000000050c378	ldr	q0, [sp, #0x10]
000000000050c37c	cmn	w24, #0x1
000000000050c380	b.eq	0x50c62c
000000000050c384	cmn	w28, #0x1
000000000050c388	b.eq	0x50c62c
000000000050c38c	str	q0, [sp, #0x10]
000000000050c390	ldr	x26, [sp, #0x30]
000000000050c394	ldr	x8, [x26]
000000000050c398	ldr	x8, [x8, #0x198]
000000000050c39c	mov	x0, x26
000000000050c3a0	mov	x1, x24
000000000050c3a4	blr	x8
000000000050c3a8	mov	x23, x0
000000000050c3ac	ldr	x8, [x26]
000000000050c3b0	ldr	x8, [x8, #0x198]
000000000050c3b4	mov	x0, x26
000000000050c3b8	mov	x1, x22
000000000050c3bc	blr	x8
000000000050c3c0	ldp	d0, d1, [x23, #0x18]
000000000050c3c4	ldp	d2, d3, [x0, #0x18]
000000000050c3c8	fsub	d10, d0, d2
000000000050c3cc	fsub	d8, d1, d3
000000000050c3d0	ldr	x8, [x26]
000000000050c3d4	ldr	x8, [x8, #0x198]
000000000050c3d8	mov	x0, x26
000000000050c3dc	mov	x1, x28
000000000050c3e0	blr	x8
000000000050c3e4	mov	x23, x0
000000000050c3e8	ldr	x8, [x26]
000000000050c3ec	ldr	x8, [x8, #0x198]
000000000050c3f0	mov	x0, x26
000000000050c3f4	mov	x1, x22
000000000050c3f8	blr	x8
000000000050c3fc	ldp	d0, d1, [x23, #0x18]
000000000050c400	ldp	d2, d3, [x0, #0x18]
000000000050c404	fsub	d11, d0, d2
000000000050c408	fsub	d12, d1, d3
000000000050c40c	ldr	x8, [x21]
000000000050c410	ldr	x8, [x8, #0x190]
000000000050c414	mov	x0, x21
000000000050c418	ldr	w1, [sp, #0x28]
000000000050c41c	blr	x8
000000000050c420	mov	x23, x0
000000000050c424	ldr	x8, [x21]
000000000050c428	ldr	x8, [x8, #0x190]
000000000050c42c	mov	x0, x21
000000000050c430	mov	x1, x25
000000000050c434	blr	x8
000000000050c438	ldp	d0, d1, [x23, #0x18]
000000000050c43c	ldp	d2, d3, [x0, #0x18]
000000000050c440	fsub	d13, d0, d2
000000000050c444	fsub	d14, d1, d3
000000000050c448	ldr	x8, [x21]
000000000050c44c	ldr	x8, [x8, #0x190]
000000000050c450	mov	x0, x21
000000000050c454	mov	x1, x27
000000000050c458	blr	x8
000000000050c45c	mov	x23, x0
000000000050c460	ldr	x8, [x21]
000000000050c464	ldr	x8, [x8, #0x190]
000000000050c468	mov	x0, x21
000000000050c46c	mov	x1, x25
000000000050c470	blr	x8
000000000050c474	ldp	d0, d1, [x23, #0x18]
000000000050c478	ldp	d2, d3, [x0, #0x18]
000000000050c47c	fsub	d0, d0, d2
000000000050c480	fsub	d1, d1, d3
000000000050c484	fneg	d2, d12
000000000050c488	fmul	d2, d10, d2
000000000050c48c	fmadd	d2, d11, d8, d2
000000000050c490	fneg	d1, d1
000000000050c494	fmul	d1, d13, d1
000000000050c498	fmadd	d0, d0, d14, d1
000000000050c49c	fcmp	d2, #0.0
000000000050c4a0	cset	w8, le
000000000050c4a4	fcmp	d0, #0.0
000000000050c4a8	cset	w9, gt
000000000050c4ac	eor	w8, w8, w9
000000000050c4b0	tbnz	w8, #0x0, 0x50c640
000000000050c4b4	ldr	d0, [sp, #0x318]
000000000050c4b8	ldr	d1, [sp, #0x338]
000000000050c4bc	fneg	d0, d0
000000000050c4c0	fneg	d1, d1
000000000050c4c4	str	d0, [sp, #0x318]
000000000050c4c8	str	d1, [sp, #0x338]
000000000050c4cc	ldr	d0, [sp, #0x358]
000000000050c4d0	fneg	d0, d0
000000000050c4d4	fneg	d1, d9
000000000050c4d8	str	d0, [sp, #0x358]
000000000050c4dc	str	d1, [sp, #0x378]
000000000050c4e0	ldr	x8, [x21]
000000000050c4e4	ldr	x8, [x8, #0x138]
000000000050c4e8	mov	x0, x21
000000000050c4ec	blr	x8
000000000050c4f0	cmp	w0, #0x1
000000000050c4f4	b.lt	0x50c578
000000000050c4f8	mov	w27, #0x0
000000000050c4fc	mov	w23, #0x3b
000000000050c500	adrp	x26, 1115 ; 0x967000
000000000050c504	add	x26, x26, #0xdac
000000000050c508	ldr	x8, [x21]
```

### `ccDumpTopologicalIndices(ccMolecule const&, int, std::__1::vector<int, std::__1::allocator<int>> const*)`

- **符号原名**：`__Z24ccDumpTopologicalIndicesRK10ccMoleculeiPKNSt3__16vectorIiNS2_9allocatorIiEEEE` (991 行, 来自 `CoreChemistry`)

```asm
00000000000229a8	sub	sp, sp, #0x1c0
00000000000229ac	stp	d9, d8, [sp, #0x150]
00000000000229b0	stp	x28, x27, [sp, #0x160]
00000000000229b4	stp	x26, x25, [sp, #0x170]
00000000000229b8	stp	x24, x23, [sp, #0x180]
00000000000229bc	stp	x22, x21, [sp, #0x190]
00000000000229c0	stp	x20, x19, [sp, #0x1a0]
00000000000229c4	stp	x29, x30, [sp, #0x1b0]
00000000000229c8	add	x29, sp, #0x1b0
00000000000229cc	mov	x20, x2
00000000000229d0	mov	x21, x1
00000000000229d4	mov	x1, x0
00000000000229d8	sub	x0, x29, #0x80
00000000000229dc	str	x1, [sp, #0x28]
00000000000229e0	mov	w2, #0x0
00000000000229e4	bl	__ZN20ccTopologicalIndicesC2ERK10ccMoleculej
00000000000229e8	ldur	x8, [x29, #-0x78]
00000000000229ec	ldr	x0, [x8, #0x118]
00000000000229f0	ldr	x8, [x0]
00000000000229f4	ldr	x8, [x8, #0x130]
00000000000229f8	blr	x8
00000000000229fc	cmp	w0, w21
0000000000022a00	csel	w24, w0, w21, lt
0000000000022a04	cmp	w24, #0x0
0000000000022a08	csel	w8, w24, wzr, gt
0000000000022a0c	str	x8, [sp, #0x30]
0000000000022a10	ldur	x8, [x29, #-0x78]
0000000000022a14	ldr	x0, [x8, #0x118]
0000000000022a18	ldr	x8, [x0]
0000000000022a1c	ldr	x8, [x8, #0x138]
0000000000022a20	blr	x8
0000000000022a24	ldur	x0, [x29, #-0x78]
0000000000022a28	add	x19, sp, #0x50
0000000000022a2c	add	x8, sp, #0x50
0000000000022a30	bl	__ZNK25ccTopologicalIndices_Impl7FormulaEv
0000000000022a34	ldrsb	w8, [sp, #0x67]
0000000000022a38	ldr	x9, [sp, #0x50]
0000000000022a3c	cmp	w8, #0x0
0000000000022a40	csel	x19, x9, x19, lt
0000000000022a44	ldur	x8, [x29, #-0x78]
0000000000022a48	ldr	x0, [x8]
0000000000022a4c	mov	w1, #0x1
0000000000022a50	mov	w2, #0x1
0000000000022a54	bl	__ZNK20ccMoleculeOrReaction10GetFormulaEbb
0000000000022a58	bl	__ZNK2cs19csFormulaProperties12GetMolWeightEv
0000000000022a5c	ldr	d8, [x0]
0000000000022a60	ldur	x8, [x29, #-0x78]
0000000000022a64	ldr	x0, [x8]
0000000000022a68	mov	w1, #0x1
0000000000022a6c	mov	w2, #0x1
0000000000022a70	bl	__ZNK20ccMoleculeOrReaction10GetFormulaEbb
0000000000022a74	bl	__ZNK2cs19csFormulaProperties12GetExactMassEv
0000000000022a78	ldr	d0, [x0]
0000000000022a7c	stp	d8, d0, [sp, #0x8]
0000000000022a80	str	x19, [sp]
0000000000022a84	adrp	x0, 2515 ; 0x9f5000
0000000000022a88	add	x0, x0, #0x968
0000000000022a8c	adrp	x1, 2291 ; 0x915000
0000000000022a90	add	x1, x1, #0x7ec ; literal pool for: "MF= %s  MW= %5.2lf  Exact Mass= %6.3lf"
0000000000022a94	bl	__ZN8ccOutput6FormatEPKcz
0000000000022a98	mov	x21, x0
0000000000022a9c	ldr	w8, [x0, #0x74]
0000000000022aa0	cbnz	w8, 0x22af8
0000000000022aa4	ldr	x8, [x21, #0x78]!
0000000000022aa8	ldur	x8, [x8, #-0x18]
0000000000022aac	add	x0, x21, x8
0000000000022ab0	add	x8, sp, #0xd8
0000000000022ab4	bl	0x888b84 ; symbol stub for: __ZNKSt3__18ios_base6getlocEv
0000000000022ab8	adrp	x1, 2434 ; 0x9a4000
0000000000022abc	ldr	x1, [x1, #0x768] ; literal pool symbol address: __ZNSt3__15ctypeIcE2idE
0000000000022ac0	add	x0, sp, #0xd8
0000000000022ac4	bl	0x888b78 ; symbol stub for: __ZNKSt3__16locale9use_facetERNS0_2idE
0000000000022ac8	ldr	x8, [x0]
0000000000022acc	ldr	x8, [x8, #0x38]
0000000000022ad0	mov	w1, #0xa
0000000000022ad4	blr	x8
0000000000022ad8	mov	x22, x0
0000000000022adc	add	x0, sp, #0xd8
0000000000022ae0	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
0000000000022ae4	mov	x0, x21
0000000000022ae8	mov	x1, x22
0000000000022aec	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
0000000000022af0	mov	x0, x21
0000000000022af4	bl	0x888f08 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5flushEv
0000000000022af8	ldrsb	w8, [sp, #0x67]
0000000000022afc	tbz	w8, #0x1f, 0x22b08
0000000000022b00	ldr	x0, [sp, #0x50]
0000000000022b04	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000022b08	adrp	x1, 2291 ; 0x915000
0000000000022b0c	add	x1, x1, #0x813 ; literal pool for: "Radius= %d; Diameter= %d; Shape Coef= %4.2lf"
0000000000022b10	add	x0, sp, #0x50
0000000000022b14	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000022b18	adrp	x0, 2515 ; 0x9f5000
0000000000022b1c	add	x0, x0, #0x968
0000000000022b20	add	x1, sp, #0x50
0000000000022b24	bl	__ZN8ccOutput15SetFormatStringERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000022b28	ldur	x21, [x29, #-0x78]
0000000000022b2c	mov	x0, x21
0000000000022b30	bl	__ZNK25ccTopologicalIndices_Impl26CalculateDiameterAndRadiusEv
0000000000022b34	ldr	w1, [x21, #0x208]
0000000000022b38	adrp	x0, 2515 ; 0x9f5000
0000000000022b3c	add	x0, x0, #0x968
0000000000022b40	bl	__ZN8ccOutputlsEi
0000000000022b44	mov	x21, x0
0000000000022b48	ldur	x22, [x29, #-0x78]
0000000000022b4c	mov	x0, x22
0000000000022b50	bl	__ZNK25ccTopologicalIndices_Impl26CalculateDiameterAndRadiusEv
0000000000022b54	ldr	w1, [x22, #0x204]
0000000000022b58	mov	x0, x21
0000000000022b5c	bl	__ZN8ccOutputlsEi
0000000000022b60	mov	x21, x0
0000000000022b64	ldur	x0, [x29, #-0x78]
0000000000022b68	bl	__ZNK25ccTopologicalIndices_Impl16ShapeCoefficientEv
0000000000022b6c	mov	x0, x21
0000000000022b70	bl	__ZN8ccOutputlsEd
0000000000022b74	mov	x21, x0
0000000000022b78	ldr	w8, [x0, #0x74]
0000000000022b7c	cbnz	w8, 0x22bd4
0000000000022b80	ldr	x8, [x21, #0x78]!
0000000000022b84	ldur	x8, [x8, #-0x18]
0000000000022b88	add	x0, x21, x8
0000000000022b8c	add	x8, sp, #0xd8
0000000000022b90	bl	0x888b84 ; symbol stub for: __ZNKSt3__18ios_base6getlocEv
0000000000022b94	adrp	x1, 2434 ; 0x9a4000
0000000000022b98	ldr	x1, [x1, #0x768] ; literal pool symbol address: __ZNSt3__15ctypeIcE2idE
0000000000022b9c	add	x0, sp, #0xd8
0000000000022ba0	bl	0x888b78 ; symbol stub for: __ZNKSt3__16locale9use_facetERNS0_2idE
0000000000022ba4	ldr	x8, [x0]
0000000000022ba8	ldr	x8, [x8, #0x38]
0000000000022bac	mov	w1, #0xa
0000000000022bb0	blr	x8
0000000000022bb4	mov	x22, x0
0000000000022bb8	add	x0, sp, #0xd8
0000000000022bbc	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
0000000000022bc0	mov	x0, x21
0000000000022bc4	mov	x1, x22
0000000000022bc8	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
0000000000022bcc	mov	x0, x21
0000000000022bd0	bl	0x888f08 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5flushEv
0000000000022bd4	ldrsb	w8, [sp, #0x67]
0000000000022bd8	tbz	w8, #0x1f, 0x22be4
0000000000022bdc	ldr	x0, [sp, #0x50]
0000000000022be0	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000022be4	ldur	x0, [x29, #-0x78]
0000000000022be8	add	x8, sp, #0xd8
0000000000022bec	bl	__ZNK25ccTopologicalIndices_Impl12CentralAtomsEv
0000000000022bf0	cbz	x20, 0x22c1c
0000000000022bf4	add	x8, sp, #0x50
0000000000022bf8	add	x0, sp, #0xd8
0000000000022bfc	mov	x1, x20
0000000000022c00	mov	w2, #-0x1
0000000000022c04	bl	__Z15ccApplyMapToSetIiE5ccSetRKS0_RKNSt3__16vectorIT_NS3_9allocatorIS5_EEEEi
0000000000022c08	add	x0, sp, #0xd8
0000000000022c0c	add	x1, sp, #0x50
0000000000022c10	bl	__ZN5ccSetaSERKS_
0000000000022c14	add	x0, sp, #0x50
0000000000022c18	bl	__ZN5ccSetD1Ev
0000000000022c1c	adrp	x0, 2515 ; 0x9f5000
0000000000022c20	add	x0, x0, #0x968
0000000000022c24	adrp	x1, 2291 ; 0x915000
0000000000022c28	add	x1, x1, #0x840 ; literal pool for: "Central atoms = "
0000000000022c2c	bl	__ZN8ccOutputlsEPKc
0000000000022c30	add	x1, sp, #0xd8
0000000000022c34	bl	__ZlsR8ccOutputRK5ccSet
0000000000022c38	mov	x21, x0
0000000000022c3c	ldr	w8, [x0, #0x74]
0000000000022c40	cbnz	w8, 0x22c98
0000000000022c44	ldr	x8, [x21, #0x78]!
0000000000022c48	ldur	x8, [x8, #-0x18]
0000000000022c4c	add	x0, x21, x8
0000000000022c50	add	x8, sp, #0x50
0000000000022c54	bl	0x888b84 ; symbol stub for: __ZNKSt3__18ios_base6getlocEv
0000000000022c58	adrp	x1, 2434 ; 0x9a4000
0000000000022c5c	ldr	x1, [x1, #0x768] ; literal pool symbol address: __ZNSt3__15ctypeIcE2idE
0000000000022c60	add	x0, sp, #0x50
0000000000022c64	bl	0x888b78 ; symbol stub for: __ZNKSt3__16locale9use_facetERNS0_2idE
0000000000022c68	ldr	x8, [x0]
0000000000022c6c	ldr	x8, [x8, #0x38]
0000000000022c70	mov	w1, #0xa
0000000000022c74	blr	x8
0000000000022c78	mov	x22, x0
0000000000022c7c	add	x0, sp, #0x50
0000000000022c80	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
0000000000022c84	mov	x0, x21
0000000000022c88	mov	x1, x22
0000000000022c8c	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
0000000000022c90	mov	x0, x21
0000000000022c94	bl	0x888f08 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5flushEv
0000000000022c98	adrp	x1, 2291 ; 0x915000
0000000000022c9c	add	x1, x1, #0x851 ; literal pool for: "Wiener  =%4d"
0000000000022ca0	add	x0, sp, #0x50
0000000000022ca4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000022ca8	adrp	x0, 2515 ; 0x9f5000
0000000000022cac	add	x0, x0, #0x968
0000000000022cb0	add	x1, sp, #0x50
0000000000022cb4	bl	__ZN8ccOutput15SetFormatStringERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000022cb8	ldur	x0, [x29, #-0x78]
0000000000022cbc	bl	__ZNK25ccTopologicalIndices_Impl11WienerIndexEv
0000000000022cc0	mov	x1, x0
0000000000022cc4	adrp	x0, 2515 ; 0x9f5000
0000000000022cc8	add	x0, x0, #0x968
0000000000022ccc	bl	__ZN8ccOutputlsEi
0000000000022cd0	mov	x21, x0
0000000000022cd4	ldr	w8, [x0, #0x74]
0000000000022cd8	cbnz	w8, 0x22d30
0000000000022cdc	ldr	x8, [x21, #0x78]!
0000000000022ce0	ldur	x8, [x8, #-0x18]
0000000000022ce4	add	x0, x21, x8
0000000000022ce8	add	x8, sp, #0xc0
0000000000022cec	bl	0x888b84 ; symbol stub for: __ZNKSt3__18ios_base6getlocEv
0000000000022cf0	adrp	x1, 2434 ; 0x9a4000
0000000000022cf4	ldr	x1, [x1, #0x768] ; literal pool symbol address: __ZNSt3__15ctypeIcE2idE
0000000000022cf8	add	x0, sp, #0xc0
0000000000022cfc	bl	0x888b78 ; symbol stub for: __ZNKSt3__16locale9use_facetERNS0_2idE
0000000000022d00	ldr	x8, [x0]
0000000000022d04	ldr	x8, [x8, #0x38]
0000000000022d08	mov	w1, #0xa
0000000000022d0c	blr	x8
0000000000022d10	mov	x22, x0
0000000000022d14	add	x0, sp, #0xc0
0000000000022d18	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
0000000000022d1c	mov	x0, x21
0000000000022d20	mov	x1, x22
0000000000022d24	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
0000000000022d28	mov	x0, x21
0000000000022d2c	bl	0x888f08 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5flushEv
0000000000022d30	ldrsb	w8, [sp, #0x67]
0000000000022d34	tbz	w8, #0x1f, 0x22d40
0000000000022d38	ldr	x0, [sp, #0x50]
0000000000022d3c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000022d40	adrp	x1, 2291 ; 0x915000
0000000000022d44	add	x1, x1, #0x85e ; literal pool for: "MTI     =%4d"
0000000000022d48	add	x0, sp, #0x50
0000000000022d4c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000022d50	adrp	x0, 2515 ; 0x9f5000
0000000000022d54	add	x0, x0, #0x968
0000000000022d58	add	x1, sp, #0x50
0000000000022d5c	bl	__ZN8ccOutput15SetFormatStringERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000022d60	ldur	x0, [x29, #-0x78]
0000000000022d64	bl	__ZNK25ccTopologicalIndices_Impl25MolecularTopologicalIndexEv
0000000000022d68	mov	x1, x0
0000000000022d6c	adrp	x0, 2515 ; 0x9f5000
0000000000022d70	add	x0, x0, #0x968
0000000000022d74	bl	__ZN8ccOutputlsEi
0000000000022d78	mov	x21, x0
0000000000022d7c	ldr	w8, [x0, #0x74]
0000000000022d80	cbnz	w8, 0x22dd8
0000000000022d84	ldr	x8, [x21, #0x78]!
0000000000022d88	ldur	x8, [x8, #-0x18]
0000000000022d8c	add	x0, x21, x8
```

### `GetPolymerHierarchyName(ccMolecule const&, std::__1::vector<ccMoleculeProperty*, std::__1::allocator<ccMoleculeProperty*>> const&, std::__1::map<ccSet, int, std::__1::less<ccSet>, std::__1::allocator<std::__1::pair<ccSet const, int>>>&, std::__1::list<ccSet, std::__1::allocator<ccSet>>&, std::__1::map<ccSet, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::less<ccSet>, std::__1::allocator<std::__1::pair<ccSet const, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>>>&, std::__1::map<int, int, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, int>>>&, int)`

- **符号原名**：`__Z23GetPolymerHierarchyNameRK10ccMoleculeRKNSt3__16vectorIP18ccMoleculePropertyNS2_9allocatorIS5_EEEERNS2_3mapI5ccSetiNS2_4lessISC_EENS6_INS2_4pairIKSC_iEEEEEERNS2_4listISC_NS6_ISC_EEEERNSB_ISC_NS2_12basic_stringIcNS2_11char_traitsIcEENS6_IcEEEESE_NS6_INSF_ISG_ST_EEEEEERNSB_IiiNSD_IiEENS6_INSF_IKiiEEEEEEi` (929 行, 来自 `CoreChemistry`)

```asm
00000000001b0c08	stp	x28, x27, [sp, #-0x60]!
00000000001b0c0c	stp	x26, x25, [sp, #0x10]
00000000001b0c10	stp	x24, x23, [sp, #0x20]
00000000001b0c14	stp	x22, x21, [sp, #0x30]
00000000001b0c18	stp	x20, x19, [sp, #0x40]
00000000001b0c1c	stp	x29, x30, [sp, #0x50]
00000000001b0c20	add	x29, sp, #0x50
00000000001b0c24	sub	sp, sp, #0x220
00000000001b0c28	mov	x25, x6
00000000001b0c2c	mov	x20, x5
00000000001b0c30	mov	x21, x4
00000000001b0c34	mov	x22, x3
00000000001b0c38	mov	x23, x2
00000000001b0c3c	mov	x27, x0
00000000001b0c40	mov	x0, x8
00000000001b0c44	ldp	x8, x9, [x1]
00000000001b0c48	sub	x9, x9, x8
00000000001b0c4c	cmp	x9, #0x8
00000000001b0c50	b.ne	0x1b0cb4
00000000001b0c54	ldr	x9, [x8]
00000000001b0c58	mov	x11, x9
00000000001b0c5c	ldr	x8, [x11, #0xc0]!
00000000001b0c60	ldr	x10, [x9, #0xc8]
00000000001b0c64	cmp	x8, x10
00000000001b0c68	b.eq	0x1b0cb4
00000000001b0c6c	mov	x12, x25
00000000001b0c70	ldr	w9, [x9, #0x8]
00000000001b0c74	cmp	w9, #0x4
00000000001b0c78	b.ne	0x1b1890
00000000001b0c7c	mov	x19, x11
00000000001b0c80	sub	x9, x10, x8
00000000001b0c84	cmp	x9, #0x8
00000000001b0c88	b.ne	0x1b0cac
00000000001b0c8c	ldr	x9, [x8]
00000000001b0c90	mov	x11, x9
00000000001b0c94	ldr	x8, [x11, #0xc0]!
00000000001b0c98	ldr	x10, [x9, #0xc8]
00000000001b0c9c	add	w25, w12, #0x1
00000000001b0ca0	mov	x1, x19
00000000001b0ca4	cmp	x8, x10
00000000001b0ca8	b.ne	0x1b0c6c
00000000001b0cac	add	w25, w12, #0x1
00000000001b0cb0	b	0x1b0cb8
00000000001b0cb4	mov	x19, x1
00000000001b0cb8	adrp	x1, 1893 ; 0x915000
00000000001b0cbc	add	x1, x1, #0x2f9 ; literal pool for: ""
00000000001b0cc0	str	x0, [sp, #0x10]
00000000001b0cc4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001b0cc8	ldp	x24, x8, [x19]
00000000001b0ccc	str	x19, [sp, #0x8]
00000000001b0cd0	cmp	x24, x8
00000000001b0cd4	b.eq	0x1b1870
00000000001b0cd8	add	x26, sp, #0x100
00000000001b0cdc	add	w8, w25, #0x1
00000000001b0ce0	str	w8, [sp, #0x1c]
00000000001b0ce4	add	x8, x23, #0x8
00000000001b0ce8	str	x8, [sp, #0x20]
00000000001b0cec	ldr	x8, [x24]
00000000001b0cf0	ldr	w8, [x8, #0x8]
00000000001b0cf4	cmp	w8, #0x7
00000000001b0cf8	mov	w9, #0x1
00000000001b0cfc	lsl	w9, w9, w8
00000000001b0d00	mov	w10, #0xd0
00000000001b0d04	and	w9, w9, w10
00000000001b0d08	ccmp	w9, #0x0, #0x4, ls
00000000001b0d0c	b.ne	0x1b0d20
00000000001b0d10	mov	w0, #0x426
00000000001b0d14	bl	__Z16ThrowSNExceptioni
00000000001b0d18	ldr	x8, [x24]
00000000001b0d1c	ldr	w8, [x8, #0x8]
00000000001b0d20	sub	w9, w8, #0x6
00000000001b0d24	cmp	w9, #0x3
00000000001b0d28	b.hi	0x1b0dd0
00000000001b0d2c	cmp	w8, #0x6
00000000001b0d30	b.ne	0x1b0de4
00000000001b0d34	add	x0, sp, #0x40
00000000001b0d38	adrp	x1, 1896 ; 0x918000
00000000001b0d3c	add	x1, x1, #0xe77 ; literal pool for: "-"
00000000001b0d40	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001b0d44	add	x0, sp, #0x40
00000000001b0d48	adrp	x1, 1900 ; 0x91c000
00000000001b0d4c	add	x1, x1, #0x8a ; literal pool for: "<i>"
00000000001b0d50	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000001b0d54	ldr	q0, [x0]
00000000001b0d58	ldr	x8, [x0, #0x10]
00000000001b0d5c	str	x8, [sp, #0xb0]
00000000001b0d60	str	q0, [sp, #0xa0]
00000000001b0d64	stp	xzr, xzr, [x0, #0x8]
00000000001b0d68	str	xzr, [x0]
00000000001b0d6c	add	x0, sp, #0xa0
00000000001b0d70	adrp	x1, 1894 ; 0x916000
00000000001b0d74	add	x1, x1, #0x26f ; literal pool for: "co"
00000000001b0d78	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000001b0d7c	ldr	q0, [x0]
00000000001b0d80	ldr	x8, [x0, #0x10]
00000000001b0d84	str	x8, [sp, #0x130]
00000000001b0d88	str	q0, [x26, #0x20]
00000000001b0d8c	stp	xzr, xzr, [x0, #0x8]
00000000001b0d90	str	xzr, [x0]
00000000001b0d94	add	x0, sp, #0x120
00000000001b0d98	adrp	x1, 1900 ; 0x91c000
00000000001b0d9c	add	x1, x1, #0x8e ; literal pool for: "</i>"
00000000001b0da0	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000001b0da4	ldr	q0, [x0]
00000000001b0da8	ldr	x8, [x0, #0x10]
00000000001b0dac	stur	x8, [x29, #-0xe0]
00000000001b0db0	str	q0, [x26, #0x80]
00000000001b0db4	stp	xzr, xzr, [x0, #0x8]
00000000001b0db8	str	xzr, [x0]
00000000001b0dbc	sub	x0, x29, #0xf0
00000000001b0dc0	adrp	x1, 1896 ; 0x918000
00000000001b0dc4	add	x1, x1, #0xe77 ; literal pool for: "-"
00000000001b0dc8	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000001b0dcc	b	0x1b0e7c
00000000001b0dd0	sub	x0, x29, #0x80
00000000001b0dd4	adrp	x1, 1893 ; 0x915000
00000000001b0dd8	add	x1, x1, #0x2f9 ; literal pool for: ""
00000000001b0ddc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001b0de0	b	0x1b0ed4
00000000001b0de4	add	x0, sp, #0x40
00000000001b0de8	adrp	x1, 1896 ; 0x918000
00000000001b0dec	add	x1, x1, #0xe77 ; literal pool for: "-"
00000000001b0df0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001b0df4	add	x0, sp, #0x40
00000000001b0df8	adrp	x1, 1900 ; 0x91c000
00000000001b0dfc	add	x1, x1, #0x8a ; literal pool for: "<i>"
00000000001b0e00	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000001b0e04	ldr	q0, [x0]
00000000001b0e08	ldr	x8, [x0, #0x10]
00000000001b0e0c	str	x8, [sp, #0xb0]
00000000001b0e10	str	q0, [sp, #0xa0]
00000000001b0e14	stp	xzr, xzr, [x0, #0x8]
00000000001b0e18	str	xzr, [x0]
00000000001b0e1c	add	x0, sp, #0xa0
00000000001b0e20	adrp	x1, 1894 ; 0x916000
00000000001b0e24	add	x1, x1, #0x272 ; literal pool for: "alt"
00000000001b0e28	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000001b0e2c	ldr	q0, [x0]
00000000001b0e30	ldr	x8, [x0, #0x10]
00000000001b0e34	str	x8, [sp, #0x130]
00000000001b0e38	str	q0, [x26, #0x20]
00000000001b0e3c	stp	xzr, xzr, [x0, #0x8]
00000000001b0e40	str	xzr, [x0]
00000000001b0e44	add	x0, sp, #0x120
00000000001b0e48	adrp	x1, 1900 ; 0x91c000
00000000001b0e4c	add	x1, x1, #0x8e ; literal pool for: "</i>"
00000000001b0e50	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000001b0e54	ldr	q0, [x0]
00000000001b0e58	ldr	x8, [x0, #0x10]
00000000001b0e5c	stur	x8, [x29, #-0xe0]
00000000001b0e60	str	q0, [x26, #0x80]
00000000001b0e64	stp	xzr, xzr, [x0, #0x8]
00000000001b0e68	str	xzr, [x0]
00000000001b0e6c	sub	x0, x29, #0xf0
00000000001b0e70	adrp	x1, 1896 ; 0x918000
00000000001b0e74	add	x1, x1, #0xe77 ; literal pool for: "-"
00000000001b0e78	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000001b0e7c	ldr	q0, [x0]
00000000001b0e80	ldr	x8, [x0, #0x10]
00000000001b0e84	stur	x8, [x29, #-0x70]
00000000001b0e88	str	q0, [x26, #0xf0]
00000000001b0e8c	stp	xzr, xzr, [x0, #0x8]
00000000001b0e90	str	xzr, [x0]
00000000001b0e94	ldursb	w8, [x29, #-0xd9]
00000000001b0e98	tbz	w8, #0x1f, 0x1b0ea4
00000000001b0e9c	ldur	x0, [x29, #-0xf0]
00000000001b0ea0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001b0ea4	ldrsb	w8, [sp, #0x137]
00000000001b0ea8	tbz	w8, #0x1f, 0x1b0eb4
00000000001b0eac	ldr	x0, [sp, #0x120]
00000000001b0eb0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001b0eb4	ldrsb	w8, [sp, #0xb7]
00000000001b0eb8	tbz	w8, #0x1f, 0x1b0ec4
00000000001b0ebc	ldr	x0, [sp, #0xa0]
00000000001b0ec0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001b0ec4	ldrsb	w8, [sp, #0x57]
00000000001b0ec8	tbz	w8, #0x1f, 0x1b0ed4
00000000001b0ecc	ldr	x0, [sp, #0x40]
00000000001b0ed0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001b0ed4	sub	x8, x29, #0x98
00000000001b0ed8	stp	x8, x8, [x29, #-0x98]
00000000001b0edc	stur	xzr, [x29, #-0x88]
00000000001b0ee0	sub	x0, x29, #0xf0
00000000001b0ee4	mov	w1, #-0x1
00000000001b0ee8	bl	__ZN5ccSetC1Ei
00000000001b0eec	ldr	x10, [sp, #0x10]
00000000001b0ef0	ldrb	w8, [x10, #0x17]
00000000001b0ef4	sxtb	w9, w8
00000000001b0ef8	ldr	x10, [x10, #0x8]
00000000001b0efc	cmp	w9, #0x0
00000000001b0f00	csel	x8, x10, x8, lt
00000000001b0f04	cbz	x8, 0x1b0f18
00000000001b0f08	ldr	x8, [x24]
00000000001b0f0c	ldr	w8, [x8, #0x8]
00000000001b0f10	cmp	w8, #0x4
00000000001b0f14	b.ne	0x1b0f28
00000000001b0f18	ldr	x0, [sp, #0x10]
00000000001b0f1c	adrp	x1, 1900 ; 0x91c000
00000000001b0f20	add	x1, x1, #0xed ; literal pool for: "poly("
00000000001b0f24	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000001b0f28	add	x0, sp, #0x120
00000000001b0f2c	mov	w1, #-0x1
00000000001b0f30	bl	__ZN5ccSetC1Ei
00000000001b0f34	ldr	w0, [x22, #0x10]
00000000001b0f38	add	x8, sp, #0xa0
00000000001b0f3c	mov	x1, #0x0
00000000001b0f40	bl	__ZN2cs8NumToStrEjPKc
00000000001b0f44	add	x0, sp, #0xa0
00000000001b0f48	mov	x1, #0x0
00000000001b0f4c	adrp	x2, 1900 ; 0x91c000
00000000001b0f50	add	x2, x2, #0xf3 ; literal pool for: "%"
00000000001b0f54	bl	0x888d28 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6insertEmPKc
00000000001b0f58	ldr	q0, [x0]
00000000001b0f5c	ldr	x8, [x0, #0x10]
00000000001b0f60	str	x8, [sp, #0x110]
00000000001b0f64	str	q0, [x26]
00000000001b0f68	stp	xzr, xzr, [x0, #0x8]
00000000001b0f6c	str	xzr, [x0]
00000000001b0f70	ldrsb	w8, [sp, #0xb7]
00000000001b0f74	tbz	w8, #0x1f, 0x1b0f80
00000000001b0f78	ldr	x0, [sp, #0xa0]
00000000001b0f7c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001b0f80	ldr	x8, [x22, #0x10]
00000000001b0f84	str	w8, [sp, #0xfc]
00000000001b0f88	ldr	x8, [x24]
00000000001b0f8c	ldp	x9, x10, [x8, #0xc0]
00000000001b0f90	cmp	x9, x10
00000000001b0f94	b.eq	0x1b1630
00000000001b0f98	mov	w8, #-0x1
00000000001b0f9c	str	w8, [sp, #0xfc]
00000000001b0fa0	add	x0, sp, #0x100
00000000001b0fa4	adrp	x1, 1893 ; 0x915000
00000000001b0fa8	add	x1, x1, #0x2f9 ; literal pool for: ""
00000000001b0fac	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
00000000001b0fb0	ldr	x8, [x24]
00000000001b0fb4	ldp	x28, x8, [x8, #0xc0]
00000000001b0fb8	cmp	x28, x8
00000000001b0fbc	b.eq	0x1b137c
00000000001b0fc0	ldr	x8, [x28]
00000000001b0fc4	add	x1, x8, #0x10
00000000001b0fc8	sub	x0, x29, #0xf0
00000000001b0fcc	bl	__ZN5ccSetpLERKS_
00000000001b0fd0	ldr	x8, [x28]
00000000001b0fd4	ldp	x9, x10, [x8, #0xc0]
00000000001b0fd8	cmp	x9, x10
00000000001b0fdc	b.eq	0x1b1078
00000000001b0fe0	ldrb	w9, [sp, #0x117]
00000000001b0fe4	sxtb	w10, w9
00000000001b0fe8	ldr	x11, [sp, #0x108]
00000000001b0fec	cmp	w10, #0x0
```

### `ccFindFeaturelessHydrogens(ccMolecule const&, unsigned int, ccSet const*)`

- **符号原名**：`__Z26ccFindFeaturelessHydrogensRK10ccMoleculejPK5ccSet` (908 行, 来自 `CoreChemistry`)

```asm
000000000022de70	stp	x28, x27, [sp, #-0x60]!
000000000022de74	stp	x26, x25, [sp, #0x10]
000000000022de78	stp	x24, x23, [sp, #0x20]
000000000022de7c	stp	x22, x21, [sp, #0x30]
000000000022de80	stp	x20, x19, [sp, #0x40]
000000000022de84	stp	x29, x30, [sp, #0x50]
000000000022de88	add	x29, sp, #0x50
000000000022de8c	sub	sp, sp, #0x250
000000000022de90	mov	x19, x2
000000000022de94	mov	x21, x1
000000000022de98	mov	x20, x0
000000000022de9c	str	x8, [sp, #0x18]
000000000022dea0	ldr	x8, [x0]
000000000022dea4	ldr	x8, [x8, #0x130]
000000000022dea8	blr	x8
000000000022deac	mov	x1, x0
000000000022deb0	sub	x0, x29, #0xb0
000000000022deb4	bl	__ZN5ccSetC1Ei
000000000022deb8	str	w21, [sp, #0x2c]
000000000022debc	tbz	w21, #0x2, 0x22dec8
000000000022dec0	ldrb	w8, [x20, #0x30]
000000000022dec4	tbnz	w8, #0x2, 0x22dedc
000000000022dec8	ldr	w8, [sp, #0x2c]
000000000022decc	tbz	w8, #0x6, 0x22deec
000000000022ded0	mov	x0, x20
000000000022ded4	bl	__ZNK20ccMoleculeOrReaction15HasZCoordinatesEv
000000000022ded8	cbz	w0, 0x22deec
000000000022dedc	sub	x1, x29, #0xb0
000000000022dee0	ldr	x0, [sp, #0x18]
000000000022dee4	bl	__ZN5ccSetC1ERKS_
000000000022dee8	b	0x22eaa8
000000000022deec	ldr	x8, [x20, #0x60]
000000000022def0	cbz	x8, 0x22df10
000000000022def4	mov	x0, x20
000000000022def8	bl	__ZNK10ccMolecule14GetValenceInfoEv
000000000022defc	bl	__ZNK5ccVal13HydrogenAtomsEv
000000000022df00	mov	x1, x0
000000000022df04	add	x0, sp, #0x198
000000000022df08	bl	__ZN5ccSetC1ERKS_
000000000022df0c	b	0x22df24
000000000022df10	add	x8, sp, #0x198
000000000022df14	mov	x0, x20
000000000022df18	mov	w1, #0x1
000000000022df1c	mov	w2, #0x0
000000000022df20	bl	__ZNK10ccMolecule14GetAtomsOfTypeEib
000000000022df24	ldr	w8, [sp, #0x1e8]
000000000022df28	cmn	w8, #0x1
000000000022df2c	b.eq	0x22e238
000000000022df30	mov	x0, x20
000000000022df34	mov	w1, #0x20
000000000022df38	mov	w2, #0x10
000000000022df3c	mov	w3, #0x0
000000000022df40	mov	x4, #0x0
000000000022df44	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
000000000022df48	mov	x23, x0
000000000022df4c	add	x0, sp, #0x198
000000000022df50	mov	w1, #-0x1
000000000022df54	bl	__ZNK5ccSet7NextMemEi
000000000022df58	mov	x24, x0
000000000022df5c	str	x19, [sp, #0x10]
000000000022df60	mov	w19, #0x38
000000000022df64	cmn	w24, #0x1
000000000022df68	b.eq	0x22e0c8
000000000022df6c	ldr	x8, [x23, #0x38]
000000000022df70	smull	x9, w24, w19
000000000022df74	ldr	w9, [x8, x9]
000000000022df78	cmp	w9, #0x1
000000000022df7c	cset	w9, lt
000000000022df80	cset	w10, ne
000000000022df84	ldr	w11, [sp, #0x2c]
000000000022df88	tst	w11, #0x1
000000000022df8c	csel	w9, w9, w10, eq
000000000022df90	tbz	w9, #0x0, 0x22dfa8
000000000022df94	add	x0, sp, #0x198
000000000022df98	mov	x1, x24
000000000022df9c	mov	w2, #0x0
000000000022dfa0	bl	__ZN5ccSet6SetMemEib
000000000022dfa4	b	0x22e06c
000000000022dfa8	mov	x22, #0x0
000000000022dfac	sxtw	x21, w24
000000000022dfb0	smaddl	x8, w21, w19, x8
000000000022dfb4	ldr	x8, [x8, #0x30]
000000000022dfb8	ldr	w1, [x8, x22, lsl #2]
000000000022dfbc	ldr	x8, [x20]
000000000022dfc0	ldr	x8, [x8, #0x1a8]
000000000022dfc4	mov	x0, x20
000000000022dfc8	blr	x8
000000000022dfcc	bl	__ZNK6ccBond19IsSpecialSingleBondEv
000000000022dfd0	cbnz	w0, 0x22e05c
000000000022dfd4	add	x22, x22, #0x1
000000000022dfd8	ldr	x8, [x23, #0x38]
000000000022dfdc	smull	x9, w21, w19
000000000022dfe0	ldrsw	x9, [x8, x9]
000000000022dfe4	cmp	x22, x9
000000000022dfe8	b.lt	0x22dfb0
000000000022dfec	ldr	x8, [x20]
000000000022dff0	ldr	x8, [x8, #0x198]
000000000022dff4	mov	x0, x20
000000000022dff8	mov	x1, x24
000000000022dffc	blr	x8
000000000022e000	ldr	w8, [sp, #0x2c]
000000000022e004	tbz	w8, #0x3, 0x22e010
000000000022e008	ldr	w8, [x0, #0x30]
000000000022e00c	cbnz	w8, 0x22e048
000000000022e010	ldr	w8, [sp, #0x2c]
000000000022e014	tbz	w8, #0x5, 0x22e020
000000000022e018	ldr	w8, [x0, #0x38]
000000000022e01c	cbnz	w8, 0x22e048
000000000022e020	ldr	w8, [sp, #0x2c]
000000000022e024	tbz	w8, #0x4, 0x22e030
000000000022e028	ldr	w8, [x0, #0x34]
000000000022e02c	cbnz	w8, 0x22e048
000000000022e030	ldr	w8, [sp, #0x2c]
000000000022e034	tbz	w8, #0x7, 0x22e080
000000000022e038	ldr	x8, [x0]
000000000022e03c	ldr	x8, [x8, #0x28]
000000000022e040	blr	x8
000000000022e044	cbz	w0, 0x22e080
000000000022e048	add	x0, sp, #0x198
000000000022e04c	mov	x1, x24
000000000022e050	mov	w2, #0x0
000000000022e054	bl	__ZN5ccSet6SetMemEib
000000000022e058	b	0x22e06c
000000000022e05c	add	x0, sp, #0x198
000000000022e060	mov	x1, x24
000000000022e064	mov	w2, #0x0
000000000022e068	bl	__ZN5ccSet6SetMemEib
000000000022e06c	add	x0, sp, #0x198
000000000022e070	mov	x1, x24
000000000022e074	bl	__ZNK5ccSet7NextMemEi
000000000022e078	mov	x24, x0
000000000022e07c	b	0x22df64
000000000022e080	ldr	x8, [x23, #0x38]
000000000022e084	smaddl	x8, w21, w19, x8
000000000022e088	ldr	x8, [x8, #0x28]
000000000022e08c	ldr	w1, [x8]
000000000022e090	ldr	x8, [x20]
000000000022e094	ldr	x8, [x8, #0x198]
000000000022e098	mov	x0, x20
000000000022e09c	blr	x8
000000000022e0a0	ldr	w8, [x0, #0x14]
000000000022e0a4	cmp	w8, #0xe9
000000000022e0a8	b.eq	0x22e0b4
000000000022e0ac	cmp	w8, #0xe6
000000000022e0b0	b.ne	0x22e06c
000000000022e0b4	add	x0, sp, #0x198
000000000022e0b8	mov	x1, x24
000000000022e0bc	mov	w2, #0x0
000000000022e0c0	bl	__ZN5ccSet6SetMemEib
000000000022e0c4	b	0x22e06c
000000000022e0c8	ldr	w8, [sp, #0x1e8]
000000000022e0cc	cmn	w8, #0x1
000000000022e0d0	ldr	x21, [sp, #0x10]
000000000022e0d4	b.eq	0x22e228
000000000022e0d8	add	x0, sp, #0x198
000000000022e0dc	mov	w1, #-0x1
000000000022e0e0	bl	__ZNK5ccSet7NextMemEi
000000000022e0e4	mov	x24, x0
000000000022e0e8	mov	w19, #0x38
000000000022e0ec	cmn	w24, #0x1
000000000022e0f0	b.eq	0x22e148
000000000022e0f4	ldr	x8, [x23, #0x38]
000000000022e0f8	smull	x9, w24, w19
000000000022e0fc	ldr	w9, [x8, x9]
000000000022e100	cmp	w9, #0x1
000000000022e104	b.ne	0x22e134
000000000022e108	sxtw	x9, w24
000000000022e10c	smaddl	x8, w9, w19, x8
000000000022e110	ldr	x8, [x8, #0x28]
000000000022e114	ldr	w1, [x8]
000000000022e118	add	x0, sp, #0x198
000000000022e11c	bl	__ZNK5ccSet5IsMemEi
000000000022e120	cbz	w0, 0x22e134
000000000022e124	add	x0, sp, #0x198
000000000022e128	mov	x1, x24
000000000022e12c	mov	w2, #0x0
000000000022e130	bl	__ZN5ccSet6SetMemEib
000000000022e134	add	x0, sp, #0x198
000000000022e138	mov	x1, x24
000000000022e13c	bl	__ZNK5ccSet7NextMemEi
000000000022e140	mov	x24, x0
000000000022e144	b	0x22e0ec
000000000022e148	ldr	w8, [sp, #0x1e8]
000000000022e14c	cmn	w8, #0x1
000000000022e150	b.eq	0x22e228
000000000022e154	mov	x0, x20
000000000022e158	bl	__ZNK10ccMolecule12GetAlphaSetsEv
000000000022e15c	str	x0, [sp, #0x8]
000000000022e160	ldr	w8, [sp, #0x2c]
000000000022e164	tbz	w8, #0xc, 0x22e7a4
000000000022e168	add	x0, sp, #0x140
000000000022e16c	mov	w1, #-0x1
000000000022e170	bl	__ZN5ccSetC1Ei
000000000022e174	add	x0, sp, #0x198
000000000022e178	mov	w1, #-0x1
000000000022e17c	bl	__ZNK5ccSet7NextMemEi
000000000022e180	mov	x24, x0
000000000022e184	ldr	x8, [sp, #0x8]
000000000022e188	add	x8, x8, #0x38
000000000022e18c	str	x8, [sp, #0x30]
000000000022e190	mov	w19, #0x38
000000000022e194	cmn	w24, #0x1
000000000022e198	b.eq	0x22e248
000000000022e19c	ldr	x8, [x23, #0x38]
000000000022e1a0	smull	x9, w24, w19
000000000022e1a4	ldr	w9, [x8, x9]
000000000022e1a8	cmp	w9, #0x1
000000000022e1ac	b.lt	0x22e214
000000000022e1b0	mov	x21, #0x0
000000000022e1b4	sxtw	x22, w24
000000000022e1b8	smaddl	x9, w22, w19, x8
000000000022e1bc	ldr	x9, [x9, #0x28]
000000000022e1c0	ldrsw	x26, [x9, x21, lsl #2]
000000000022e1c4	smull	x9, w26, w19
000000000022e1c8	ldr	w25, [x8, x9]
000000000022e1cc	ldr	x0, [sp, #0x30]
000000000022e1d0	mov	x1, x26
000000000022e1d4	bl	__ZNK10ccSetArrayixEi
000000000022e1d8	add	x1, sp, #0x198
000000000022e1dc	bl	__ZNK5ccSet16IntersectionSizeERKS_
000000000022e1e0	sub	w8, w25, w0
000000000022e1e4	cmp	w8, #0x3
000000000022e1e8	b.lt	0x22e1fc
000000000022e1ec	add	x0, sp, #0x140
000000000022e1f0	mov	x1, x26
000000000022e1f4	mov	w2, #0x1
000000000022e1f8	bl	__ZN5ccSet6SetMemEib
000000000022e1fc	add	x21, x21, #0x1
000000000022e200	ldr	x8, [x23, #0x38]
000000000022e204	smull	x9, w22, w19
000000000022e208	ldrsw	x9, [x8, x9]
000000000022e20c	cmp	x21, x9
000000000022e210	b.lt	0x22e1b8
000000000022e214	add	x0, sp, #0x198
000000000022e218	mov	x1, x24
000000000022e21c	bl	__ZNK5ccSet7NextMemEi
000000000022e220	mov	x24, x0
000000000022e224	b	0x22e194
000000000022e228	add	x1, sp, #0x198
000000000022e22c	ldr	x0, [sp, #0x18]
000000000022e230	bl	__ZN5ccSetC1ERKS_
000000000022e234	b	0x22eaa0
000000000022e238	sub	x1, x29, #0xb0
000000000022e23c	ldr	x0, [sp, #0x18]
000000000022e240	bl	__ZN5ccSetC1ERKS_
000000000022e244	b	0x22eaa0
000000000022e248	add	x0, sp, #0xe8
000000000022e24c	mov	w1, #-0x1
000000000022e250	bl	__ZN5ccSetC1Ei
000000000022e254	ldr	w8, [sp, #0x190]
```

### `ccMolfileToMol(MDLMolFile*, int, std::__1::vector<int, std::__1::allocator<int>>*, ccErr**)`

- **符号原名**：`__Z14ccMolfileToMolP10MDLMolFileiPNSt3__16vectorIiNS1_9allocatorIiEEEEPP5ccErr` (858 行, 来自 `CoreChemistry`)

```asm
00000000006f0430	sub	sp, sp, #0x1f0
00000000006f0434	stp	x28, x27, [sp, #0x190]
00000000006f0438	stp	x26, x25, [sp, #0x1a0]
00000000006f043c	stp	x24, x23, [sp, #0x1b0]
00000000006f0440	stp	x22, x21, [sp, #0x1c0]
00000000006f0444	stp	x20, x19, [sp, #0x1d0]
00000000006f0448	stp	x29, x30, [sp, #0x1e0]
00000000006f044c	add	x29, sp, #0x1e0
00000000006f0450	cbz	x0, 0x6f0490
00000000006f0454	mov	x19, x3
00000000006f0458	mov	x21, x2
00000000006f045c	mov	x22, x1
00000000006f0460	mov	x20, x0
00000000006f0464	ldp	x23, x24, [x0, #0x110]
00000000006f0468	cmp	x23, x24
00000000006f046c	b.eq	0x6f04a8
00000000006f0470	mov	x0, x23
00000000006f0474	bl	__ZNK16MDLConnTabSGroup16IsStoichiometricEv
00000000006f0478	cbz	w0, 0x6f0488
00000000006f047c	mov	x0, x23
00000000006f0480	bl	__ZNK16MDLConnTabSGroup16HasCrossingBondsEv
00000000006f0484	tbnz	w0, #0x0, 0x6f04a4
00000000006f0488	add	x23, x23, #0x1b8
00000000006f048c	b	0x6f0468
00000000006f0490	mov	w0, #0x118
00000000006f0494	bl	0x889298 ; symbol stub for: __Znwm
00000000006f0498	mov	x20, x0
00000000006f049c	bl	__ZN10ccMoleculeC1Ev
00000000006f04a0	b	0x6f0600
00000000006f04a4	orr	w22, w22, #0x200
00000000006f04a8	str	xzr, [sp, #0x78]
00000000006f04ac	mov	x0, x20
00000000006f04b0	mov	x1, x22
00000000006f04b4	mov	x2, x19
00000000006f04b8	bl	__ZNK10MDLConnTab18GenerateCCMoleculeEiPP5ccErr
00000000006f04bc	cbz	x0, 0x6f04f8
00000000006f04c0	mov	x19, x0
00000000006f04c4	mov	x0, x20
00000000006f04c8	bl	__ZNK10MDLMolFile4NameEv
00000000006f04cc	mov	x1, x0
00000000006f04d0	add	x22, x19, #0x18
00000000006f04d4	mov	x0, x22
00000000006f04d8	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000006f04dc	mov	x0, x20
00000000006f04e0	bl	__ZNK10MDLMolFile7CommentEv
00000000006f04e4	ldrsb	w8, [x0, #0x17]
00000000006f04e8	tbnz	w8, #0x1f, 0x6f0500
00000000006f04ec	cmp	w8, #0x7
00000000006f04f0	b.eq	0x6f0510
00000000006f04f4	b	0x6f0538
00000000006f04f8	mov	x20, #0x0
00000000006f04fc	b	0x6f0600
00000000006f0500	ldr	x8, [x0, #0x8]
00000000006f0504	cmp	x8, #0x7
00000000006f0508	b.ne	0x6f0538
00000000006f050c	ldr	x0, [x0]
00000000006f0510	ldr	w8, [x0]
00000000006f0514	mov	w9, #0x4643
00000000006f0518	movk	w9, #0x5f57, lsl #16
00000000006f051c	eor	w8, w8, w9
00000000006f0520	ldur	w9, [x0, #0x3]
00000000006f0524	mov	w10, #0x525f
00000000006f0528	movk	w10, #0x4e58, lsl #16
00000000006f052c	eor	w9, w9, w10
00000000006f0530	orr	w8, w8, w9
00000000006f0534	cbz	w8, 0x6f0624
00000000006f0538	cbz	x21, 0x6f05b8
00000000006f053c	mov	x0, x20
00000000006f0540	bl	__ZNK10MDLConnTab5AtomsEv
00000000006f0544	ldp	x9, x8, [x0]
00000000006f0548	sub	x8, x8, x9
00000000006f054c	asr	x8, x8, #3
00000000006f0550	mov	x23, #0x1bad
00000000006f0554	movk	x23, #0x914c, lsl #16
00000000006f0558	movk	x23, #0xbacf, lsl #32
00000000006f055c	movk	x23, #0x14c1, lsl #48
00000000006f0560	mul	x1, x8, x23
00000000006f0564	mov	x0, x21
00000000006f0568	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE6resizeEm
00000000006f056c	mov	x24, #0x0
00000000006f0570	mov	w25, #0x64
00000000006f0574	mov	x0, x20
00000000006f0578	bl	__ZNK10MDLConnTab5AtomsEv
00000000006f057c	ldp	x9, x8, [x0]
00000000006f0580	sub	x8, x8, x9
00000000006f0584	asr	x8, x8, #3
00000000006f0588	mul	x8, x8, x23
00000000006f058c	cmp	x8, x24
00000000006f0590	b.ls	0x6f05b8
00000000006f0594	mov	x0, x20
00000000006f0598	bl	__ZNK10MDLConnTab5AtomsEv
00000000006f059c	ldr	x8, [x0]
00000000006f05a0	ldr	w8, [x8, x25]
00000000006f05a4	ldr	x9, [x21]
00000000006f05a8	str	w8, [x9, x24, lsl #2]
00000000006f05ac	add	x24, x24, #0x1
00000000006f05b0	add	x25, x25, #0x128
00000000006f05b4	b	0x6f0574
00000000006f05b8	mov	x0, x20
00000000006f05bc	bl	__ZNK10MDLMolFile4NameEv
00000000006f05c0	mov	x1, x0
00000000006f05c4	mov	x0, x22
00000000006f05c8	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000006f05cc	ldr	x8, [x19]
00000000006f05d0	ldr	x8, [x8, #0x28]
00000000006f05d4	mov	x0, x19
00000000006f05d8	blr	x8
00000000006f05dc	ldr	x8, [x19]
00000000006f05e0	ldr	x8, [x8, #0x50]
00000000006f05e4	add	x2, sp, #0x78
00000000006f05e8	mov	x0, x19
00000000006f05ec	mov	w1, #0x8
00000000006f05f0	mov	w3, #0x10
00000000006f05f4	mov	x4, #0x0
00000000006f05f8	blr	x8
00000000006f05fc	mov	x20, x19
00000000006f0600	mov	x0, x20
00000000006f0604	ldp	x29, x30, [sp, #0x1e0]
00000000006f0608	ldp	x20, x19, [sp, #0x1d0]
00000000006f060c	ldp	x22, x21, [sp, #0x1c0]
00000000006f0610	ldp	x24, x23, [sp, #0x1b0]
00000000006f0614	ldp	x26, x25, [sp, #0x1a0]
00000000006f0618	ldp	x28, x27, [sp, #0x190]
00000000006f061c	add	sp, sp, #0x1f0
00000000006f0620	ret
00000000006f0624	add	x8, sp, #0x60
00000000006f0628	stp	xzr, xzr, [sp, #0x68]
00000000006f062c	add	x8, x8, #0x8
00000000006f0630	stp	xzr, x8, [sp, #0x58]
00000000006f0634	stp	xzr, xzr, [sp, #0x48]
00000000006f0638	stp	xzr, xzr, [sp, #0x30]
00000000006f063c	str	xzr, [sp, #0x40]
00000000006f0640	stp	xzr, xzr, [sp, #0x18]
00000000006f0644	str	xzr, [sp, #0x28]
00000000006f0648	mov	x0, x20
00000000006f064c	bl	__ZNK10MDLConnTab5AtomsEv
00000000006f0650	ldp	x9, x8, [x0]
00000000006f0654	sub	x8, x8, x9
00000000006f0658	asr	x8, x8, #3
00000000006f065c	mov	x9, #0x1bad
00000000006f0660	movk	x9, #0x914c, lsl #16
00000000006f0664	movk	x9, #0xbacf, lsl #32
00000000006f0668	movk	x9, #0x14c1, lsl #48
00000000006f066c	mul	x1, x8, x9
00000000006f0670	add	x0, sp, #0x48
00000000006f0674	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE7reserveEm
00000000006f0678	mov	x0, x20
00000000006f067c	bl	__ZNK10MDLConnTab5AtomsEv
00000000006f0680	ldp	x9, x8, [x0]
00000000006f0684	sub	x8, x8, x9
00000000006f0688	asr	x8, x8, #3
00000000006f068c	mov	x9, #0x1bad
00000000006f0690	movk	x9, #0x914c, lsl #16
00000000006f0694	movk	x9, #0xbacf, lsl #32
00000000006f0698	movk	x9, #0x14c1, lsl #48
00000000006f069c	mul	x1, x8, x9
00000000006f06a0	add	x0, sp, #0x30
00000000006f06a4	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE7reserveEm
00000000006f06a8	mov	x0, x20
00000000006f06ac	bl	__ZNK10MDLConnTab5AtomsEv
00000000006f06b0	ldp	x9, x8, [x0]
00000000006f06b4	sub	x8, x8, x9
00000000006f06b8	asr	x8, x8, #3
00000000006f06bc	mov	x9, #0x1bad
00000000006f06c0	movk	x9, #0x914c, lsl #16
00000000006f06c4	movk	x9, #0xbacf, lsl #32
00000000006f06c8	movk	x9, #0x14c1, lsl #48
00000000006f06cc	mul	x1, x8, x9
00000000006f06d0	add	x0, sp, #0x18
00000000006f06d4	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE7reserveEm
00000000006f06d8	mov	x0, x20
00000000006f06dc	bl	__ZNK10MDLConnTab5AtomsEv
00000000006f06e0	ldr	x25, [x0]
00000000006f06e4	add	x8, sp, #0x48
00000000006f06e8	add	x21, x8, #0x10
00000000006f06ec	add	x8, sp, #0x30
00000000006f06f0	add	x8, x8, #0x10
00000000006f06f4	str	x8, [sp, #0x10]
00000000006f06f8	add	x8, sp, #0x18
00000000006f06fc	add	x23, x8, #0x10
00000000006f0700	mov	x26, #0x7ffffffffffffffc
00000000006f0704	mov	x27, #0x3fffffffffffffff
00000000006f0708	mov	x0, x20
00000000006f070c	bl	__ZNK10MDLConnTab5AtomsEv
00000000006f0710	ldr	x8, [x0, #0x8]
00000000006f0714	cmp	x25, x8
00000000006f0718	b.eq	0x6f090c
00000000006f071c	add	x24, x25, #0x60
00000000006f0720	add	x0, sp, #0x60
00000000006f0724	mov	x1, x24
00000000006f0728	mov	x2, x24
00000000006f072c	bl	__ZNSt3__16__treeIiNS_4lessIiEENS_9allocatorIiEEE25__emplace_unique_key_argsIiJRKiEEENS_4pairINS_15__tree_iteratorIiPNS_11__tree_nodeIiPvEElEEbEERKT_DpOT0_
00000000006f0730	ldr	w28, [x25, #0x5c]
00000000006f0734	ldp	x9, x8, [sp, #0x50]
00000000006f0738	cmp	x9, x8
00000000006f073c	b.hs	0x6f074c
00000000006f0740	str	w28, [x9], #0x4
00000000006f0744	str	x9, [sp, #0x50]
00000000006f0748	b	0x6f07cc
00000000006f074c	ldr	x0, [sp, #0x48]
00000000006f0750	sub	x10, x9, x0
00000000006f0754	asr	x22, x10, #2
00000000006f0758	add	x10, x22, #0x1
00000000006f075c	lsr	x11, x10, #62
00000000006f0760	cbnz	x11, 0x6f1010
00000000006f0764	sub	x8, x8, x0
00000000006f0768	asr	x11, x8, #1
00000000006f076c	cmp	x11, x10
00000000006f0770	csel	x10, x11, x10, hi
00000000006f0774	cmp	x8, x26
00000000006f0778	csel	x1, x10, x27, lo
00000000006f077c	cbz	x1, 0x6f0794
00000000006f0780	mov	x0, x21
00000000006f0784	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIiEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
00000000006f0788	mov	x8, x0
00000000006f078c	ldp	x0, x9, [sp, #0x48]
00000000006f0790	b	0x6f0798
00000000006f0794	mov	x8, #0x0
00000000006f0798	add	x10, x8, x22, lsl #2
00000000006f079c	mov	x11, x10
00000000006f07a0	str	w28, [x11], #0x4
00000000006f07a4	cmp	x9, x0
00000000006f07a8	b.eq	0x6f07b8
00000000006f07ac	ldr	w12, [x9, #-0x4]!
00000000006f07b0	str	w12, [x10, #-0x4]!
00000000006f07b4	b	0x6f07a4
00000000006f07b8	add	x8, x8, x1, lsl #2
00000000006f07bc	stp	x10, x11, [sp, #0x48]
00000000006f07c0	str	x8, [sp, #0x58]
00000000006f07c4	cbz	x0, 0x6f07cc
00000000006f07c8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006f07cc	ldp	x9, x8, [sp, #0x38]
00000000006f07d0	cmp	x9, x8
00000000006f07d4	b.eq	0x6f07e8
00000000006f07d8	ldr	w8, [x24]
00000000006f07dc	str	w8, [x9], #0x4
00000000006f07e0	str	x9, [sp, #0x38]
00000000006f07e4	b	0x6f0868
00000000006f07e8	ldr	x0, [sp, #0x30]
00000000006f07ec	sub	x8, x9, x0
00000000006f07f0	asr	x22, x8, #2
00000000006f07f4	add	x10, x22, #0x1
00000000006f07f8	lsr	x11, x10, #62
00000000006f07fc	cbnz	x11, 0x6f101c
00000000006f0800	asr	x11, x8, #1
00000000006f0804	cmp	x11, x10
00000000006f0808	csel	x10, x11, x10, hi
00000000006f080c	cmp	x8, x26
00000000006f0810	csel	x1, x10, x27, lo
00000000006f0814	cbz	x1, 0x6f082c
```

### `WriteOneMoleculeProperty(ccMolecule const*, ccMoleculeProperty*, ccMoleculeProperty*, std::__1::vector<MDLConnTabSGroup, std::__1::allocator<MDLConnTabSGroup>>&, std::__1::map<ccMoleculeProperty*, int, std::__1::less<ccMoleculeProperty*>, std::__1::allocator<std::__1::pair<ccMoleculeProperty* const, int>>>&, std::__1::map<int, int, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, int>>>&, ccCoordScaler_BondLength const&)`

- **符号原名**：`__ZL24WriteOneMoleculePropertyPK10ccMoleculeP18ccMoleculePropertyS3_RNSt3__16vectorI16MDLConnTabSGroupNS4_9allocatorIS6_EEEERNS4_3mapIS3_iNS4_4lessIS3_EENS7_INS4_4pairIKS3_iEEEEEERNSB_IiiNSC_IiEENS7_INSE_IKiiEEEEEERK24ccCoordScaler_BondLength` (786 行, 来自 `CoreChemistry`)

```asm
00000000006f4b3c	stp	d9, d8, [sp, #-0x70]!
00000000006f4b40	stp	x28, x27, [sp, #0x10]
00000000006f4b44	stp	x26, x25, [sp, #0x20]
00000000006f4b48	stp	x24, x23, [sp, #0x30]
00000000006f4b4c	stp	x22, x21, [sp, #0x40]
00000000006f4b50	stp	x20, x19, [sp, #0x50]
00000000006f4b54	stp	x29, x30, [sp, #0x60]
00000000006f4b58	add	x29, sp, #0x60
00000000006f4b5c	sub	sp, sp, #0x270
00000000006f4b60	stur	x1, [x29, #-0x80]
00000000006f4b64	ldr	w8, [x1, #0x8]
00000000006f4b68	sub	w8, w8, #0x3
00000000006f4b6c	cmp	w8, #0xf
00000000006f4b70	b.hi	0x6f5700
00000000006f4b74	mov	x23, x6
00000000006f4b78	mov	x19, x5
00000000006f4b7c	mov	x20, x4
00000000006f4b80	mov	x22, x3
00000000006f4b84	mov	x25, x2
00000000006f4b88	mov	x24, x1
00000000006f4b8c	mov	x27, x0
00000000006f4b90	mov	w28, #0x0
00000000006f4b94	adrp	x9, 615 ; 0x95b000
00000000006f4b98	ldr	d8, [x9, #0xc60]
00000000006f4b9c	mov	w12, #0x1
00000000006f4ba0	adrp	x9, 630 ; 0x96a000
00000000006f4ba4	add	x9, x9, #0x4c7
00000000006f4ba8	adr	x10, #16
00000000006f4bac	ldrb	w11, [x9, x8]
00000000006f4bb0	add	x10, x10, x11, lsl #2
00000000006f4bb4	br	x10
00000000006f4bb8	mov	w12, #0x0
00000000006f4bbc	mov	w28, #0x0
00000000006f4bc0	adrp	x8, 625 ; 0x965000
00000000006f4bc4	ldr	d8, [x8, #0xfd8]
00000000006f4bc8	b	0x6f4ce0
00000000006f4bcc	mov	w12, #0x0
00000000006f4bd0	mov	w28, #0x0
00000000006f4bd4	adrp	x8, 630 ; 0x96a000
00000000006f4bd8	ldr	d8, [x8, #0x580]
00000000006f4bdc	b	0x6f4ce0
00000000006f4be0	mov	w12, #0x0
00000000006f4be4	adrp	x8, 630 ; 0x96a000
00000000006f4be8	ldr	d8, [x8, #0x598]
00000000006f4bec	mov	w28, #0x1
00000000006f4bf0	b	0x6f4ce0
00000000006f4bf4	mov	w12, #0x0
00000000006f4bf8	mov	w28, #0x0
00000000006f4bfc	adrp	x8, 616 ; 0x95c000
00000000006f4c00	ldr	d8, [x8, #0x408]
00000000006f4c04	b	0x6f4ce0
00000000006f4c08	mov	w12, #0x0
00000000006f4c0c	mov	w28, #0x0
00000000006f4c10	adrp	x8, 625 ; 0x965000
00000000006f4c14	ldr	d8, [x8, #0xd18]
00000000006f4c18	b	0x6f4ce0
00000000006f4c1c	mov	w12, #0x0
00000000006f4c20	mov	w28, #0x0
00000000006f4c24	adrp	x8, 615 ; 0x95b000
00000000006f4c28	ldr	d8, [x8, #0xc00]
00000000006f4c2c	b	0x6f4ce0
00000000006f4c30	mov	w12, #0x0
00000000006f4c34	mov	w28, #0x0
00000000006f4c38	adrp	x8, 615 ; 0x95b000
00000000006f4c3c	ldr	d8, [x8, #0xc28]
00000000006f4c40	b	0x6f4ce0
00000000006f4c44	mov	w12, #0x0
00000000006f4c48	mov	w28, #0x0
00000000006f4c4c	adrp	x8, 630 ; 0x96a000
00000000006f4c50	ldr	d8, [x8, #0x588]
00000000006f4c54	b	0x6f4ce0
00000000006f4c58	mov	w12, #0x0
00000000006f4c5c	mov	w28, #0x0
00000000006f4c60	adrp	x8, 615 ; 0x95b000
00000000006f4c64	ldr	d8, [x8, #0xc08]
00000000006f4c68	b	0x6f4ce0
00000000006f4c6c	mov	w12, #0x0
00000000006f4c70	mov	w28, #0x0
00000000006f4c74	adrp	x8, 617 ; 0x95d000
00000000006f4c78	ldr	d8, [x8, #0x528]
00000000006f4c7c	b	0x6f4ce0
00000000006f4c80	mov	w12, #0x0
00000000006f4c84	mov	w28, #0x0
00000000006f4c88	adrp	x8, 617 ; 0x95d000
00000000006f4c8c	ldr	d8, [x8, #0x530]
00000000006f4c90	b	0x6f4ce0
00000000006f4c94	mov	w12, #0x0
00000000006f4c98	mov	w28, #0x0
00000000006f4c9c	adrp	x8, 630 ; 0x96a000
00000000006f4ca0	ldr	d8, [x8, #0x590]
00000000006f4ca4	b	0x6f4ce0
00000000006f4ca8	mov	w12, #0x0
00000000006f4cac	mov	w28, #0x0
00000000006f4cb0	adrp	x8, 617 ; 0x95d000
00000000006f4cb4	ldr	d8, [x8, #0x520]
00000000006f4cb8	b	0x6f4ce0
00000000006f4cbc	mov	w12, #0x0
00000000006f4cc0	mov	w28, #0x0
00000000006f4cc4	adrp	x8, 626 ; 0x966000
00000000006f4cc8	ldr	d8, [x8, #0x258]
00000000006f4ccc	b	0x6f4ce0
00000000006f4cd0	mov	w12, #0x0
00000000006f4cd4	mov	w28, #0x0
00000000006f4cd8	adrp	x8, 626 ; 0x966000
00000000006f4cdc	ldr	d8, [x8, #0x250]
00000000006f4ce0	mov	x21, x20
00000000006f4ce4	ldr	x9, [x21, #0x8]!
00000000006f4ce8	cbz	x9, 0x6f4d20
00000000006f4cec	mov	x8, x21
00000000006f4cf0	ldr	x10, [x9, #0x20]
00000000006f4cf4	add	x11, x9, #0x8
00000000006f4cf8	cmp	x10, x24
00000000006f4cfc	csel	x10, x11, x9, lo
00000000006f4d00	csel	x8, x8, x9, lo
00000000006f4d04	ldr	x9, [x10]
00000000006f4d08	cbnz	x9, 0x6f4cf0
00000000006f4d0c	cmp	x8, x21
00000000006f4d10	b.eq	0x6f4d20
00000000006f4d14	ldr	x8, [x8, #0x20]
00000000006f4d18	cmp	x8, x24
00000000006f4d1c	b.ls	0x6f503c
00000000006f4d20	str	w12, [sp, #0x3c]
00000000006f4d24	ldp	x9, x8, [x22]
00000000006f4d28	sub	x8, x8, x9
00000000006f4d2c	lsr	x8, x8, #3
00000000006f4d30	mov	w9, #0xb587
00000000006f4d34	movk	w9, #0x586f, lsl #16
00000000006f4d38	mov	w10, #0x1
00000000006f4d3c	str	w10, [sp, #0x14]
00000000006f4d40	madd	w26, w8, w9, w10
00000000006f4d44	adrp	x1, 551 ; 0x91b000
00000000006f4d48	add	x1, x1, #0x7f1 ; literal pool for: "SUP"
00000000006f4d4c	add	x0, sp, #0x60
00000000006f4d50	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000006f4d54	add	x0, sp, #0x90
00000000006f4d58	add	x2, sp, #0x60
00000000006f4d5c	mov	x1, x26
00000000006f4d60	bl	__ZN16MDLConnTabSGroupC1EiRKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000006f4d64	ldrsb	w8, [sp, #0x77]
00000000006f4d68	tbz	w8, #0x1f, 0x6f4d74
00000000006f4d6c	ldr	x0, [sp, #0x60]
00000000006f4d70	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006f4d74	str	d8, [sp, #0x98]
00000000006f4d78	cbz	x25, 0x6f4dc0
00000000006f4d7c	ldr	x9, [x21]
00000000006f4d80	cbz	x9, 0x6f4dc0
00000000006f4d84	mov	x8, x21
00000000006f4d88	ldr	x10, [x9, #0x20]
00000000006f4d8c	add	x11, x9, #0x8
00000000006f4d90	cmp	x10, x25
00000000006f4d94	csel	x10, x11, x9, lo
00000000006f4d98	csel	x8, x8, x9, lo
00000000006f4d9c	ldr	x9, [x10]
00000000006f4da0	cbnz	x9, 0x6f4d88
00000000006f4da4	cmp	x8, x21
00000000006f4da8	b.eq	0x6f4dc0
00000000006f4dac	ldr	x9, [x8, #0x20]
00000000006f4db0	cmp	x9, x25
00000000006f4db4	b.hi	0x6f4dc0
00000000006f4db8	ldr	w8, [x8, #0x28]
00000000006f4dbc	str	w8, [sp, #0x1f0]
00000000006f4dc0	str	w28, [sp, #0x38]
00000000006f4dc4	add	x25, x24, #0x10
00000000006f4dc8	mov	x0, x25
00000000006f4dcc	mov	w1, #-0x1
00000000006f4dd0	bl	__ZNK5ccSet7NextMemEi
00000000006f4dd4	stp	x27, x23, [sp, #0x18]
00000000006f4dd8	stp	x20, x22, [sp, #0x28]
00000000006f4ddc	add	x8, sp, #0x90
00000000006f4de0	add	x9, x8, #0x20
00000000006f4de4	str	x9, [sp, #0x8]
00000000006f4de8	add	x27, x8, #0x30
00000000006f4dec	sub	x22, x29, #0x84
00000000006f4df0	adrp	x28, 688 ; 0x9a4000
00000000006f4df4	ldr	x28, [x28, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000006f4df8	mov	x21, #0x7ffffffffffffffc
00000000006f4dfc	mov	x23, #0x3fffffffffffffff
00000000006f4e00	stur	w0, [x29, #-0x84]
00000000006f4e04	cmn	w0, #0x1
00000000006f4e08	b.eq	0x6f4ed8
00000000006f4e0c	str	x22, [sp, #0x60]
00000000006f4e10	sub	x1, x29, #0x84
00000000006f4e14	add	x3, sp, #0x60
00000000006f4e18	add	x4, sp, #0x40
00000000006f4e1c	mov	x0, x19
00000000006f4e20	mov	x2, x28
00000000006f4e24	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
00000000006f4e28	mov	x26, x0
00000000006f4e2c	ldp	x9, x8, [sp, #0xb8]
00000000006f4e30	cmp	x9, x8
00000000006f4e34	b.eq	0x6f4e48
00000000006f4e38	ldr	w8, [x26, #0x20]
00000000006f4e3c	str	w8, [x9], #0x4
00000000006f4e40	str	x9, [sp, #0xb8]
00000000006f4e44	b	0x6f4ec8
00000000006f4e48	ldr	x0, [sp, #0xb0]
00000000006f4e4c	sub	x8, x9, x0
00000000006f4e50	asr	x20, x8, #2
00000000006f4e54	add	x10, x20, #0x1
00000000006f4e58	lsr	x11, x10, #62
00000000006f4e5c	cbnz	x11, 0x6f5724
00000000006f4e60	asr	x11, x8, #1
00000000006f4e64	cmp	x11, x10
00000000006f4e68	csel	x10, x11, x10, hi
00000000006f4e6c	cmp	x8, x21
00000000006f4e70	csel	x1, x10, x23, lo
00000000006f4e74	cbz	x1, 0x6f4e8c
00000000006f4e78	mov	x0, x27
00000000006f4e7c	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIiEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
00000000006f4e80	mov	x8, x0
00000000006f4e84	ldp	x0, x9, [sp, #0xb0]
00000000006f4e88	b	0x6f4e90
00000000006f4e8c	mov	x8, #0x0
00000000006f4e90	add	x10, x8, x20, lsl #2
00000000006f4e94	ldr	w12, [x26, #0x20]
00000000006f4e98	mov	x11, x10
00000000006f4e9c	str	w12, [x11], #0x4
00000000006f4ea0	cmp	x9, x0
00000000006f4ea4	b.eq	0x6f4eb4
00000000006f4ea8	ldr	w12, [x9, #-0x4]!
00000000006f4eac	str	w12, [x10, #-0x4]!
00000000006f4eb0	b	0x6f4ea0
00000000006f4eb4	add	x8, x8, x1, lsl #2
00000000006f4eb8	stp	x10, x11, [sp, #0xb0]
00000000006f4ebc	str	x8, [sp, #0xc0]
00000000006f4ec0	cbz	x0, 0x6f4ec8
00000000006f4ec4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006f4ec8	ldur	w1, [x29, #-0x84]
00000000006f4ecc	mov	x0, x25
00000000006f4ed0	bl	__ZNK5ccSet7NextMemEi
00000000006f4ed4	b	0x6f4e00
00000000006f4ed8	ldp	x23, x22, [sp, #0x28]
00000000006f4edc	ldp	x27, x26, [sp, #0x18]
00000000006f4ee0	ldr	w8, [sp, #0x3c]
00000000006f4ee4	cbz	w8, 0x6f4f00
00000000006f4ee8	add	x8, sp, #0x90
00000000006f4eec	add	x0, x8, #0x50
00000000006f4ef0	ldp	x1, x2, [sp, #0xb0]
00000000006f4ef4	sub	x8, x2, x1
00000000006f4ef8	asr	x3, x8, #2
00000000006f4efc	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE18__assign_with_sizeB8ue170006IPiS5_EEvT_T0_l
00000000006f4f00	add	x8, sp, #0x60
00000000006f4f04	mov	x0, x24
00000000006f4f08	bl	__ZNK18ccMoleculeProperty14GetDisplayTextEv
00000000006f4f0c	ldr	w21, [sp, #0x38]
00000000006f4f10	add	x8, sp, #0x90
00000000006f4f14	add	x20, x8, #0x68
00000000006f4f18	ldrsb	w8, [sp, #0x10f]
00000000006f4f1c	tbz	w8, #0x1f, 0x6f4f28
00000000006f4f20	ldr	x0, [sp, #0xf8]
```

### `BuildChainSequence(ccMolecule const&, SNParentHydride const&, ccSet const&, ccSet const&, int, int, std::__1::vector<std::__1::vector<int, std::__1::allocator<int>>, std::__1::allocator<std::__1::vector<int, std::__1::allocator<int>>>>&, ccSet*, bool)`

- **符号原名**：`__Z18BuildChainSequenceRK10ccMoleculeRK15SNParentHydrideRK5ccSetS7_iiRNSt3__16vectorINS9_IiNS8_9allocatorIiEEEENSA_ISC_EEEEPS5_b` (760 行, 来自 `CoreChemistry`)

```asm
0000000000224390	stp	x28, x27, [sp, #-0x60]!
0000000000224394	stp	x26, x25, [sp, #0x10]
0000000000224398	stp	x24, x23, [sp, #0x20]
000000000022439c	stp	x22, x21, [sp, #0x30]
00000000002243a0	stp	x20, x19, [sp, #0x40]
00000000002243a4	stp	x29, x30, [sp, #0x50]
00000000002243a8	add	x29, sp, #0x50
00000000002243ac	sub	sp, sp, #0x3e0
00000000002243b0	mov	x26, x7
00000000002243b4	mov	x19, x6
00000000002243b8	mov	x25, x5
00000000002243bc	mov	x20, x4
00000000002243c0	str	x2, [sp, #0x28]
00000000002243c4	mov	x22, x1
00000000002243c8	mov	x23, x0
00000000002243cc	str	x3, [sp, #0x38]
00000000002243d0	mov	x2, x3
00000000002243d4	mov	x3, x4
00000000002243d8	mov	x4, x5
00000000002243dc	bl	__Z19IsValidSequenceAtomRK10ccMoleculeRK15SNParentHydrideRK5ccSetii
00000000002243e0	cbz	w0, 0x224d88
00000000002243e4	sub	x0, x29, #0xb0
00000000002243e8	mov	w1, #-0x1
00000000002243ec	bl	__ZN5ccSetC1Ei
00000000002243f0	cbz	x26, 0x224400
00000000002243f4	sub	x0, x29, #0xb0
00000000002243f8	mov	x1, x26
00000000002243fc	bl	__ZN5ccSetpLERKS_
0000000000224400	stp	xzr, xzr, [x29, #-0xc8]
0000000000224404	stur	xzr, [x29, #-0xb8]
0000000000224408	sub	x0, x29, #0xb0
000000000022440c	mov	x1, x20
0000000000224410	bl	__ZNK5ccSet5IsMemEi
0000000000224414	tbnz	w0, #0x0, 0x2244b8
0000000000224418	ldp	x9, x8, [x29, #-0xc0]
000000000022441c	cmp	x9, x8
0000000000224420	b.eq	0x224430
0000000000224424	str	w20, [x9], #0x4
0000000000224428	stur	x9, [x29, #-0xc0]
000000000022442c	b	0x2244b8
0000000000224430	ldur	x0, [x29, #-0xc8]
0000000000224434	sub	x8, x9, x0
0000000000224438	asr	x21, x8, #2
000000000022443c	add	x10, x21, #0x1
0000000000224440	lsr	x11, x10, #62
0000000000224444	cbnz	x11, 0x224dc0
0000000000224448	asr	x11, x8, #1
000000000022444c	cmp	x11, x10
0000000000224450	csel	x10, x11, x10, hi
0000000000224454	mov	x11, #0x7ffffffffffffffc
0000000000224458	mov	x12, #0x3fffffffffffffff
000000000022445c	cmp	x8, x11
0000000000224460	csel	x1, x10, x12, lo
0000000000224464	cbz	x1, 0x224480
0000000000224468	sub	x8, x29, #0xc8
000000000022446c	add	x0, x8, #0x10
0000000000224470	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIiEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
0000000000224474	mov	x8, x0
0000000000224478	ldp	x0, x9, [x29, #-0xc8]
000000000022447c	b	0x224484
0000000000224480	mov	x8, #0x0
0000000000224484	add	x10, x8, x21, lsl #2
0000000000224488	add	x8, x8, x1, lsl #2
000000000022448c	mov	x11, x10
0000000000224490	str	w20, [x11], #0x4
0000000000224494	cmp	x9, x0
0000000000224498	b.eq	0x2244a8
000000000022449c	ldr	w12, [x9, #-0x4]!
00000000002244a0	str	w12, [x10, #-0x4]!
00000000002244a4	b	0x224494
00000000002244a8	stp	x10, x11, [x29, #-0xc8]
00000000002244ac	stur	x8, [x29, #-0xb8]
00000000002244b0	cbz	x0, 0x2244b8
00000000002244b4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002244b8	sub	x0, x29, #0xb0
00000000002244bc	mov	x1, x20
00000000002244c0	mov	w2, #0x1
00000000002244c4	bl	__ZN5ccSet6SetMemEib
00000000002244c8	stur	w25, [x29, #-0xcc]
00000000002244cc	mov	x0, x23
00000000002244d0	mov	w1, #0x0
00000000002244d4	bl	__ZNK10ccMolecule11GetRingInfoEN10ccRingInfo14PerceptionTypeE
00000000002244d8	add	x8, sp, #0x2b0
00000000002244dc	bl	__ZNK10ccRingInfo11FusionAtomsEv
00000000002244e0	str	w20, [sp, #0x24]
00000000002244e4	add	x0, x22, #0x308
00000000002244e8	add	x8, sp, #0x308
00000000002244ec	add	x1, sp, #0x2b0
00000000002244f0	str	x0, [sp, #0x10]
00000000002244f4	bl	__ZNK5ccSetanERKS_
00000000002244f8	ldrb	w8, [x29, #0x10]
00000000002244fc	str	w8, [sp, #0x34]
0000000000224500	add	x0, sp, #0x2b0
0000000000224504	bl	__ZN5ccSetD1Ev
0000000000224508	sub	x8, x29, #0xc8
000000000022450c	add	x8, x8, #0x10
0000000000224510	str	x8, [sp, #0x18]
0000000000224514	add	x8, sp, #0x1a0
0000000000224518	add	x27, x8, #0x10
000000000022451c	mov	x25, #0x7ffffffffffffffc
0000000000224520	mov	x21, #0x3fffffffffffffff
0000000000224524	ldur	w1, [x29, #-0xcc]
0000000000224528	sub	x0, x29, #0xb0
000000000022452c	bl	__ZNK5ccSet5IsMemEi
0000000000224530	tbnz	w0, #0x0, 0x224d68
0000000000224534	ldp	x0, x9, [x29, #-0xc8]
0000000000224538	cmp	x0, x9
000000000022453c	b.eq	0x224548
0000000000224540	ldur	w28, [x9, #-0x4]
0000000000224544	b	0x22454c
0000000000224548	mov	w28, #-0x1
000000000022454c	ldur	x8, [x29, #-0xb8]
0000000000224550	cmp	x9, x8
0000000000224554	b.eq	0x224568
0000000000224558	ldur	w8, [x29, #-0xcc]
000000000022455c	str	w8, [x9], #0x4
0000000000224560	stur	x9, [x29, #-0xc0]
0000000000224564	b	0x2245e4
0000000000224568	sub	x8, x9, x0
000000000022456c	asr	x24, x8, #2
0000000000224570	add	x10, x24, #0x1
0000000000224574	lsr	x11, x10, #62
0000000000224578	cbnz	x11, 0x224db4
000000000022457c	asr	x11, x8, #1
0000000000224580	cmp	x11, x10
0000000000224584	csel	x10, x11, x10, hi
0000000000224588	cmp	x8, x25
000000000022458c	csel	x1, x10, x21, lo
0000000000224590	cbz	x1, 0x2245a8
0000000000224594	ldr	x0, [sp, #0x18]
0000000000224598	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIiEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
000000000022459c	mov	x8, x0
00000000002245a0	ldp	x0, x9, [x29, #-0xc8]
00000000002245a4	b	0x2245ac
00000000002245a8	mov	x8, #0x0
00000000002245ac	add	x10, x8, x24, lsl #2
00000000002245b0	ldur	w12, [x29, #-0xcc]
00000000002245b4	mov	x11, x10
00000000002245b8	str	w12, [x11], #0x4
00000000002245bc	cmp	x9, x0
00000000002245c0	b.eq	0x2245d0
00000000002245c4	ldr	w12, [x9, #-0x4]!
00000000002245c8	str	w12, [x10, #-0x4]!
00000000002245cc	b	0x2245bc
00000000002245d0	add	x8, x8, x1, lsl #2
00000000002245d4	stp	x10, x11, [x29, #-0xc8]
00000000002245d8	stur	x8, [x29, #-0xb8]
00000000002245dc	cbz	x0, 0x2245e4
00000000002245e0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002245e4	add	x8, sp, #0x2b0
00000000002245e8	sub	x1, x29, #0xcc
00000000002245ec	mov	x0, x23
00000000002245f0	bl	__Z10ccAlpha_AARK10ccMoleculeRKi
00000000002245f4	add	x0, sp, #0x2b0
00000000002245f8	sub	x1, x29, #0xb0
00000000002245fc	bl	__ZN5ccSetmIERKS_
0000000000224600	ldr	w8, [sp, #0x34]
0000000000224604	cbz	w8, 0x224624
0000000000224608	ldur	w1, [x29, #-0xcc]
000000000022460c	add	x0, sp, #0x308
0000000000224610	bl	__ZNK5ccSet5IsMemEi
0000000000224614	cbz	w0, 0x224624
0000000000224618	add	x0, sp, #0x2b0
000000000022461c	add	x1, sp, #0x308
0000000000224620	bl	__ZN5ccSetmIERKS_
0000000000224624	ldr	x8, [x22]
0000000000224628	ldr	x8, [x8, #0xf0]
000000000022462c	mov	x0, x22
0000000000224630	mov	w1, #0x1
0000000000224634	blr	x8
0000000000224638	ldur	w1, [x29, #-0xcc]
000000000022463c	bl	__ZNK5ccSet5IsMemEi
0000000000224640	cbz	w0, 0x2246bc
0000000000224644	mov	x0, x23
0000000000224648	mov	w1, #0x0
000000000022464c	bl	__ZNK10ccMolecule11GetRingInfoEN10ccRingInfo14PerceptionTypeE
0000000000224650	mov	x1, x28
0000000000224654	bl	__ZNK10ccRingInfo14GetAtomsRBlockEi
0000000000224658	mov	x28, x0
000000000022465c	mov	x0, x23
0000000000224660	mov	w1, #0x0
0000000000224664	bl	__ZNK10ccMolecule11GetRingInfoEN10ccRingInfo14PerceptionTypeE
0000000000224668	add	x8, sp, #0x258
000000000022466c	mov	x1, x28
0000000000224670	bl	__ZNK10ccRingInfo15GetRBlocksAtomsEi
0000000000224674	add	x0, sp, #0x2b0
0000000000224678	add	x1, sp, #0x258
000000000022467c	bl	__ZNK5ccSet8ContainsERKS_
0000000000224680	mov	x26, x0
0000000000224684	add	x0, sp, #0x258
0000000000224688	bl	__ZN5ccSetD1Ev
000000000022468c	tbnz	w26, #0x0, 0x2246bc
0000000000224690	mov	x0, x23
0000000000224694	mov	w1, #0x0
0000000000224698	bl	__ZNK10ccMolecule11GetRingInfoEN10ccRingInfo14PerceptionTypeE
000000000022469c	add	x8, sp, #0x258
00000000002246a0	mov	x1, x28
00000000002246a4	bl	__ZNK10ccRingInfo15GetRBlocksAtomsEi
00000000002246a8	add	x0, sp, #0x2b0
00000000002246ac	add	x1, sp, #0x258
00000000002246b0	bl	__ZN5ccSetmIERKS_
00000000002246b4	add	x0, sp, #0x258
00000000002246b8	bl	__ZN5ccSetD1Ev
00000000002246bc	ldr	x8, [x22]
00000000002246c0	ldr	x8, [x8, #0xc8]
00000000002246c4	mov	x0, x22
00000000002246c8	blr	x8
00000000002246cc	cbz	w0, 0x224730
00000000002246d0	ldr	x8, [x22]
00000000002246d4	ldr	x8, [x8, #0xd0]
00000000002246d8	mov	x0, x22
00000000002246dc	blr	x8
00000000002246e0	cmp	w0, #0x2
00000000002246e4	b.lt	0x224730
00000000002246e8	mov	x0, x23
00000000002246ec	mov	w1, #0x0
00000000002246f0	bl	__ZNK10ccMolecule11GetRingInfoEN10ccRingInfo14PerceptionTypeE
00000000002246f4	mov	x28, x0
00000000002246f8	mov	x0, x23
00000000002246fc	mov	w1, #0x0
0000000000224700	bl	__ZNK10ccMolecule11GetRingInfoEN10ccRingInfo14PerceptionTypeE
0000000000224704	ldur	w1, [x29, #-0xcc]
0000000000224708	bl	__ZNK10ccRingInfo14GetAtomsRBlockEi
000000000022470c	mov	x1, x0
0000000000224710	add	x8, sp, #0x258
0000000000224714	mov	x0, x28
0000000000224718	bl	__ZNK10ccRingInfo15GetRBlocksAtomsEi
000000000022471c	add	x0, sp, #0x2b0
0000000000224720	add	x1, sp, #0x258
0000000000224724	bl	__ZN5ccSetaNERKS_
0000000000224728	add	x0, sp, #0x258
000000000022472c	bl	__ZN5ccSetD1Ev
0000000000224730	add	x0, sp, #0x2b0
0000000000224734	mov	w1, #-0x1
0000000000224738	bl	__ZNK5ccSet7NextMemEi
000000000022473c	mov	x28, x0
0000000000224740	cmn	w28, #0x1
0000000000224744	b.eq	0x224788
0000000000224748	mov	x0, x23
000000000022474c	mov	x1, x22
0000000000224750	ldr	x2, [sp, #0x38]
0000000000224754	mov	w3, #-0x1
0000000000224758	mov	x4, x28
000000000022475c	bl	__Z19IsValidSequenceAtomRK10ccMoleculeRK15SNParentHydrideRK5ccSetii
0000000000224760	tbnz	w0, #0x0, 0x224774
0000000000224764	add	x0, sp, #0x2b0
0000000000224768	mov	x1, x28
000000000022476c	mov	w2, #0x0
0000000000224770	bl	__ZN5ccSet6SetMemEib
0000000000224774	add	x0, sp, #0x2b0
```

### `GetIonName(ccMolecule const*, ccMolecule const*, bool&, bool&, int&)`

- **符号原名**：`__Z10GetIonNamePK10ccMoleculeS1_RbS2_Ri` (742 行, 来自 `CoreChemistry`)

```asm
000000000028dc44	stp	x28, x27, [sp, #-0x60]!
000000000028dc48	stp	x26, x25, [sp, #0x10]
000000000028dc4c	stp	x24, x23, [sp, #0x20]
000000000028dc50	stp	x22, x21, [sp, #0x30]
000000000028dc54	stp	x20, x19, [sp, #0x40]
000000000028dc58	stp	x29, x30, [sp, #0x50]
000000000028dc5c	add	x29, sp, #0x50
000000000028dc60	sub	sp, sp, #0xdf0
000000000028dc64	mov	x24, x4
000000000028dc68	mov	x25, x3
000000000028dc6c	mov	x20, x2
000000000028dc70	mov	x26, x1
000000000028dc74	mov	x21, x0
000000000028dc78	mov	x19, x8
000000000028dc7c	adrp	x8, 1815 ; 0x9a4000
000000000028dc80	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
000000000028dc84	ldr	x8, [x8]
000000000028dc88	stur	x8, [x29, #-0x58]
000000000028dc8c	strb	wzr, [x2]
000000000028dc90	stp	xzr, xzr, [x19, #0x8]
000000000028dc94	str	xzr, [x19]
000000000028dc98	ldr	x8, [x0]
000000000028dc9c	ldr	x8, [x8, #0x198]
000000000028dca0	mov	w1, #0x0
000000000028dca4	blr	x8
000000000028dca8	ldr	w22, [x0, #0x14]
000000000028dcac	ldr	x8, [x21]
000000000028dcb0	ldr	x8, [x8, #0x198]
000000000028dcb4	mov	x0, x21
000000000028dcb8	mov	w1, #0x0
000000000028dcbc	blr	x8
000000000028dcc0	ldr	w23, [x0, #0x30]
000000000028dcc4	bl	__Z11csGetPTablev
000000000028dcc8	ldr	x8, [x21]
000000000028dccc	ldr	x8, [x8, #0x130]
000000000028dcd0	mov	x0, x21
000000000028dcd4	blr	x8
000000000028dcd8	cmp	w0, #0x1
000000000028dcdc	b.eq	0x28dd2c
000000000028dce0	ldr	x8, [x21]
000000000028dce4	ldr	x8, [x8, #0x130]
000000000028dce8	mov	x0, x21
000000000028dcec	blr	x8
000000000028dcf0	mov	x27, x0
000000000028dcf4	mov	x8, sp
000000000028dcf8	mov	x0, x21
000000000028dcfc	mov	w1, #0x1
000000000028dd00	bl	__Z22GetNonStandardIsotopesRK10ccMoleculei
000000000028dd04	ldr	w0, [sp, #0x54]
000000000028dd08	tbz	w0, #0x1f, 0x28dd18
000000000028dd0c	mov	x0, sp
000000000028dd10	bl	__ZNK5ccSet14CountTotalBitsEv
000000000028dd14	str	w0, [sp, #0x54]
000000000028dd18	sub	w8, w27, w0
000000000028dd1c	mov	x0, sp
000000000028dd20	cmp	w8, #0x1
000000000028dd24	b.ne	0x28dd8c
000000000028dd28	bl	__ZN5ccSetD1Ev
000000000028dd2c	cbz	w23, 0x28dd90
000000000028dd30	ldr	x8, [x21]
000000000028dd34	ldr	x8, [x8, #0x130]
000000000028dd38	mov	x0, x21
000000000028dd3c	blr	x8
000000000028dd40	cmp	w0, #0x2
000000000028dd44	b.lt	0x28de50
000000000028dd48	mov	w24, #0x0
000000000028dd4c	ldr	x8, [x21]
000000000028dd50	ldr	x8, [x8, #0x130]
000000000028dd54	mov	x0, x21
000000000028dd58	blr	x8
000000000028dd5c	cmp	w24, w0
000000000028dd60	b.ge	0x28de54
000000000028dd64	ldr	x8, [x21]
000000000028dd68	ldr	x8, [x8, #0x198]
000000000028dd6c	mov	x0, x21
000000000028dd70	mov	x1, x24
000000000028dd74	blr	x8
000000000028dd78	ldr	w8, [x0, #0x14]
000000000028dd7c	cmp	w8, #0x1
000000000028dd80	b.ne	0x28de54
000000000028dd84	add	w24, w24, #0x1
000000000028dd88	b	0x28dd4c
000000000028dd8c	bl	__ZN5ccSetD1Ev
000000000028dd90	mov	x0, sp
000000000028dd94	mov	x1, x21
000000000028dd98	mov	x2, x26
000000000028dd9c	mov	x3, #0x0
000000000028dda0	bl	__ZN13SNNamedObjectC1ERK10ccMoleculePS1_PKNSt3__13mapIi13ccCIPBondTypeNS4_4lessIiEENS4_9allocatorINS4_4pairIKiS6_EEEEEE
000000000028dda4	add	x8, sp, #0xcd0
000000000028dda8	mov	x0, sp
000000000028ddac	mov	w1, #0x0
000000000028ddb0	mov	x2, #0x0
000000000028ddb4	mov	x3, #0x0
000000000028ddb8	mov	x4, #0x0
000000000028ddbc	bl	__ZN13SNNamedObject16GetStructureNameEbPK10ccSetArrayS2_P14SNFixedLocants
000000000028ddc0	ldrsb	w8, [x19, #0x17]
000000000028ddc4	tbz	w8, #0x1f, 0x28ddd0
000000000028ddc8	ldr	x0, [x19]
000000000028ddcc	bl	0x889280 ; symbol stub for: __ZdlPv
000000000028ddd0	ldr	q0, [sp, #0xcd0]
000000000028ddd4	str	q0, [x19]
000000000028ddd8	ldr	x8, [sp, #0xce0]
000000000028dddc	str	x8, [x19, #0x10]
000000000028dde0	mov	x0, sp
000000000028dde4	bl	__ZNK13SNNamedObject16ArePeptidesFoundEv
000000000028dde8	strb	w0, [x25]
000000000028ddec	mov	x21, sp
000000000028ddf0	mov	x0, sp
000000000028ddf4	bl	__ZNK13SNNamedObject17GetAminoAcidCountEv
000000000028ddf8	str	w0, [x24]
000000000028ddfc	ldr	x8, [sp, #0x258]
000000000028de00	add	x9, x21, #0x260
000000000028de04	cmp	x8, #0x0
000000000028de08	csel	x0, x9, x8, eq
000000000028de0c	bl	__ZNK15SNParentHydride15HasSubstituentsEv
000000000028de10	tbz	w0, #0x0, 0x28de20
000000000028de14	mov	w8, #0x1
000000000028de18	strb	w8, [x20]
000000000028de1c	b	0x28e434
000000000028de20	ldr	x8, [sp, #0x258]
000000000028de24	mov	x9, sp
000000000028de28	add	x9, x9, #0x788
000000000028de2c	add	x10, x8, #0x528
000000000028de30	cmp	x8, #0x0
000000000028de34	csel	x8, x9, x10, eq
000000000028de38	ldr	x0, [x8]
000000000028de3c	cbz	x0, 0x28e328
000000000028de40	bl	__ZNK17SNFunctionalGroup15HasSubstituentsEv
000000000028de44	strb	w0, [x20]
000000000028de48	tbz	w0, #0x0, 0x28e32c
000000000028de4c	b	0x28e434
000000000028de50	mov	w24, #0x0
000000000028de54	mov	x0, x21
000000000028de58	bl	__ZNK10ccMolecule14GetValenceInfoEv
000000000028de5c	ldr	x8, [x0, #0x30]
000000000028de60	ldr	w25, [x8, w24, uxtw #2]
000000000028de64	ldr	x8, [x0, #0x60]
000000000028de68	ldrb	w26, [x8, w24, uxtw]
000000000028de6c	mov	x0, x21
000000000028de70	bl	__ZNK10ccMolecule14GetValenceInfoEv
000000000028de74	mov	w8, w24
000000000028de78	ldr	x9, [x0, #0x30]
000000000028de7c	ldr	w27, [x9, x8, lsl #2]
000000000028de80	mov	x8, sp
000000000028de84	mov	x0, x21
000000000028de88	mov	w1, #0x1
000000000028de8c	bl	__Z22GetNonStandardIsotopesRK10ccMoleculei
000000000028de90	ldr	w0, [sp, #0x54]
000000000028de94	tbz	w0, #0x1f, 0x28dea4
000000000028de98	mov	x0, sp
000000000028de9c	bl	__ZNK5ccSet14CountTotalBitsEv
000000000028dea0	str	w0, [sp, #0x54]
000000000028dea4	add	w25, w25, w26, lsr #4
000000000028dea8	sub	w26, w27, w0
000000000028deac	mov	x0, sp
000000000028deb0	bl	__ZN5ccSetD1Ev
000000000028deb4	mov	x8, sp
000000000028deb8	mov	x0, x22
000000000028debc	mov	x1, x23
000000000028dec0	mov	x2, x23
000000000028dec4	mov	x3, x25
000000000028dec8	mov	x4, x26
000000000028decc	mov	w5, #0x0
000000000028ded0	mov	w6, #0x0
000000000028ded4	bl	__Z10GetIonNameiiiiibb
000000000028ded8	ldrsb	w8, [x19, #0x17]
000000000028dedc	tbz	w8, #0x1f, 0x28dee8
000000000028dee0	ldr	x0, [x19]
000000000028dee4	bl	0x889280 ; symbol stub for: __ZdlPv
000000000028dee8	ldr	q0, [sp]
000000000028deec	str	q0, [x19]
000000000028def0	ldr	x8, [sp, #0x10]
000000000028def4	str	x8, [x19, #0x10]
000000000028def8	ldr	x8, [x21]
000000000028defc	ldr	x8, [x8, #0x198]
000000000028df00	mov	x0, x21
000000000028df04	mov	x1, x24
000000000028df08	blr	x8
000000000028df0c	ldrh	w8, [x0, #0x38]
000000000028df10	cbz	w8, 0x28e1b4
000000000028df14	cmp	w22, #0x1
000000000028df18	b.eq	0x28e5b4
000000000028df1c	adrp	x1, 1672 ; 0x915000
000000000028df20	add	x1, x1, #0x2f9 ; literal pool for: ""
000000000028df24	mov	x0, sp
000000000028df28	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000028df2c	bl	__ZN10StructName8InstanceEv
000000000028df30	sub	x23, x29, #0xc0
000000000028df34	ldrb	w8, [x0, #0x33a]
000000000028df38	cbz	w8, 0x28e0c8
000000000028df3c	ldr	x8, [x21]
000000000028df40	ldr	x8, [x8, #0x198]
000000000028df44	mov	x0, x21
000000000028df48	mov	w1, #0x0
000000000028df4c	blr	x8
000000000028df50	ldrh	w0, [x0, #0x38]
000000000028df54	add	x8, sp, #0xd28
000000000028df58	mov	x1, #0x0
000000000028df5c	bl	__ZN2cs8NumToStrEiPKc
000000000028df60	adrp	x2, 1679 ; 0x91c000
000000000028df64	add	x2, x2, #0xe7 ; literal pool for: "<sup>"
000000000028df68	add	x0, sp, #0xd28
000000000028df6c	mov	x1, #0x0
000000000028df70	bl	0x888d28 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6insertEmPKc
000000000028df74	ldr	q0, [x0]
000000000028df78	ldr	x8, [x0, #0x10]
000000000028df7c	stur	x8, [x29, #-0xf0]
000000000028df80	stur	q0, [x29, #-0x100]
000000000028df84	stp	xzr, xzr, [x0, #0x8]
000000000028df88	str	xzr, [x0]
000000000028df8c	adrp	x1, 1679 ; 0x91c000
000000000028df90	add	x1, x1, #0xa6 ; literal pool for: "</sup>"
000000000028df94	sub	x0, x29, #0x100
000000000028df98	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
000000000028df9c	ldr	q0, [x0]
000000000028dfa0	ldr	x8, [x0, #0x10]
000000000028dfa4	stur	x8, [x29, #-0xd0]
000000000028dfa8	stur	q0, [x29, #-0xe0]
000000000028dfac	stp	xzr, xzr, [x0, #0x8]
000000000028dfb0	str	xzr, [x0]
000000000028dfb4	adrp	x1, 1679 ; 0x91c000
000000000028dfb8	add	x1, x1, #0x8a ; literal pool for: "<i>"
000000000028dfbc	sub	x0, x29, #0xe0
000000000028dfc0	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
000000000028dfc4	ldr	q0, [x0]
000000000028dfc8	ldr	x8, [x0, #0x10]
000000000028dfcc	stur	x8, [x29, #-0xb0]
000000000028dfd0	stur	q0, [x29, #-0xc0]
000000000028dfd4	stp	xzr, xzr, [x0, #0x8]
000000000028dfd8	str	xzr, [x0]
000000000028dfdc	bl	__Z11csGetPTablev
000000000028dfe0	ldr	x8, [x0, #0x8]
000000000028dfe4	mov	w9, #0x118
000000000028dfe8	madd	x8, x22, x9, x8
000000000028dfec	ldr	x9, [x8, #0x38]!
000000000028dff0	ldrb	w10, [x8, #0x17]
000000000028dff4	sxtb	w11, w10
000000000028dff8	ldr	x12, [x8, #0x8]
000000000028dffc	cmp	w11, #0x0
000000000028e000	csel	x1, x9, x8, lt
000000000028e004	csel	x2, x12, x10, lt
000000000028e008	sub	x0, x29, #0xc0
000000000028e00c	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
000000000028e010	ldr	q0, [x0]
000000000028e014	ldr	x8, [x0, #0x10]
000000000028e018	str	x8, [sp, #0xce0]
000000000028e01c	str	q0, [sp, #0xcd0]
000000000028e020	stp	xzr, xzr, [x0, #0x8]
000000000028e024	str	xzr, [x0]
000000000028e028	adrp	x1, 1678 ; 0x91c000
```

### `ccWhyDoesntQueryMatchTarget(ccMoleculeOrReaction const&, ccAbasTargetInfo const&, ccSearchOptions const&, ScreenParameters const&, bool, std::__1::basic_ostream<char, std::__1::char_traits<char>>&)`

- **符号原名**：`__Z27ccWhyDoesntQueryMatchTargetRK20ccMoleculeOrReactionRK16ccAbasTargetInfoRK15ccSearchOptionsRK16ScreenParametersbRNSt3__113basic_ostreamIcNSB_11char_traitsIcEEEE` (672 行, 来自 `CoreChemistry`)

```asm
000000000027b4b8	sub	sp, sp, #0x1a0
000000000027b4bc	stp	x28, x27, [sp, #0x140]
000000000027b4c0	stp	x26, x25, [sp, #0x150]
000000000027b4c4	stp	x24, x23, [sp, #0x160]
000000000027b4c8	stp	x22, x21, [sp, #0x170]
000000000027b4cc	stp	x20, x19, [sp, #0x180]
000000000027b4d0	stp	x29, x30, [sp, #0x190]
000000000027b4d4	add	x29, sp, #0x190
000000000027b4d8	mov	x23, x5
000000000027b4dc	mov	x24, x4
000000000027b4e0	mov	x20, x3
000000000027b4e4	mov	x21, x2
000000000027b4e8	mov	x22, x0
000000000027b4ec	ldrh	w8, [x1, #0x730]
000000000027b4f0	str	w8, [sp, #0x18]
000000000027b4f4	str	x1, [sp, #0x10]
000000000027b4f8	mov	x0, x1
000000000027b4fc	bl	__ZNK16ccAbasTargetInfo8BuildMolEv
000000000027b500	mov	x19, x0
000000000027b504	sub	x0, x29, #0x70
000000000027b508	mov	x1, x21
000000000027b50c	mov	x2, x22
000000000027b510	mov	w3, #0x0
000000000027b514	bl	__ZN15ccQueryManifoldC1ERK15ccSearchOptionsPK20ccMoleculeOrReaction17TransferOwnership
000000000027b518	cbz	w24, 0x27b530
000000000027b51c	sub	x0, x29, #0x70
000000000027b520	ldr	w1, [sp, #0x18]
000000000027b524	mov	w2, #0x4
000000000027b528	mov	x3, #0x0
000000000027b52c	bl	__ZNK15ccQueryManifold9NormalizeEtNS_7QMPhaseEPP5ccErr
000000000027b530	ldr	x8, [x23]
000000000027b534	ldur	x8, [x8, #-0x18]
000000000027b538	add	x8, x23, x8
000000000027b53c	ldr	x2, [x8, #0x28]
000000000027b540	adrp	x22, 1914 ; 0x9f5000
000000000027b544	add	x22, x22, #0x968
000000000027b548	add	x0, sp, #0xa0
000000000027b54c	mov	x1, x22
000000000027b550	bl	__ZN14ccDivertOutputC1ER8ccOutputPNSt3__115basic_streambufIcNS2_11char_traitsIcEEEE
000000000027b554	ldr	w8, [x22, #0x74]
000000000027b558	cbnz	w8, 0x27b564
000000000027b55c	add	x0, x22, #0x78
000000000027b560	bl	__Z6ccTIMERNSt3__113basic_ostreamIcNS_11char_traitsIcEEEE
000000000027b564	adrp	x24, 1914 ; 0x9f5000
000000000027b568	add	x24, x24, #0x968
000000000027b56c	adrp	x1, 1699 ; 0x91e000
000000000027b570	add	x1, x1, #0x2b ; literal pool for: " ccWhyDoesntQueryMatchTarget: Number of queries in manifold = "
000000000027b574	mov	x0, x24
000000000027b578	bl	__ZN8ccOutputlsEPKc
000000000027b57c	mov	x22, x0
000000000027b580	sub	x0, x29, #0x70
000000000027b584	bl	__ZNK15ccQueryManifold13NumInManifoldEv
000000000027b588	mov	x1, x0
000000000027b58c	mov	x0, x22
000000000027b590	bl	__ZN8ccOutputlsEi
000000000027b594	mov	x23, x0
000000000027b598	ldr	w8, [x0, #0x74]
000000000027b59c	cbnz	w8, 0x27b5f4
000000000027b5a0	ldr	x8, [x23, #0x78]!
000000000027b5a4	ldur	x8, [x8, #-0x18]
000000000027b5a8	add	x0, x23, x8
000000000027b5ac	add	x8, sp, #0x80
000000000027b5b0	bl	0x888b84 ; symbol stub for: __ZNKSt3__18ios_base6getlocEv
000000000027b5b4	adrp	x1, 1833 ; 0x9a4000
000000000027b5b8	ldr	x1, [x1, #0x768] ; literal pool symbol address: __ZNSt3__15ctypeIcE2idE
000000000027b5bc	add	x0, sp, #0x80
000000000027b5c0	bl	0x888b78 ; symbol stub for: __ZNKSt3__16locale9use_facetERNS0_2idE
000000000027b5c4	ldr	x8, [x0]
000000000027b5c8	ldr	x8, [x8, #0x38]
000000000027b5cc	mov	w1, #0xa
000000000027b5d0	blr	x8
000000000027b5d4	mov	x22, x0
000000000027b5d8	add	x0, sp, #0x80
000000000027b5dc	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
000000000027b5e0	mov	x0, x23
000000000027b5e4	mov	x1, x22
000000000027b5e8	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
000000000027b5ec	mov	x0, x23
000000000027b5f0	bl	0x888f08 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5flushEv
000000000027b5f4	mov	w26, #0x0
000000000027b5f8	str	wzr, [sp, #0x1c]
000000000027b5fc	adrp	x8, 1869 ; 0x9c8000
000000000027b600	add	x8, x8, #0xec0
000000000027b604	ldr	x8, [x8, #0x20]
000000000027b608	str	x8, [sp, #0x8]
000000000027b60c	sub	x0, x29, #0x70
000000000027b610	bl	__ZNK15ccQueryManifold13NumInManifoldEv
000000000027b614	cmp	w26, w0
000000000027b618	b.ge	0x27bdd0
000000000027b61c	sub	x0, x29, #0x70
000000000027b620	mov	x1, x26
000000000027b624	bl	__ZNK15ccQueryManifold9GetMemberEi
000000000027b628	mov	x23, x0
000000000027b62c	mov	x0, x24
000000000027b630	adrp	x1, 1699 ; 0x91e000
000000000027b634	add	x1, x1, #0x6a ; literal pool for: "Query # "
000000000027b638	bl	__ZN8ccOutputlsEPKc
000000000027b63c	mov	x1, x26
000000000027b640	bl	__ZN8ccOutputlsEi
000000000027b644	mov	x27, x0
000000000027b648	ldr	w8, [x0, #0x74]
000000000027b64c	cbnz	w8, 0x27b6a4
000000000027b650	ldr	x8, [x27, #0x78]!
000000000027b654	ldur	x8, [x8, #-0x18]
000000000027b658	add	x0, x27, x8
000000000027b65c	add	x8, sp, #0x80
000000000027b660	bl	0x888b84 ; symbol stub for: __ZNKSt3__18ios_base6getlocEv
000000000027b664	add	x0, sp, #0x80
000000000027b668	adrp	x1, 1833 ; 0x9a4000
000000000027b66c	ldr	x1, [x1, #0x768] ; literal pool symbol address: __ZNSt3__15ctypeIcE2idE
000000000027b670	bl	0x888b78 ; symbol stub for: __ZNKSt3__16locale9use_facetERNS0_2idE
000000000027b674	ldr	x8, [x0]
000000000027b678	ldr	x8, [x8, #0x38]
000000000027b67c	mov	w1, #0xa
000000000027b680	blr	x8
000000000027b684	mov	x22, x0
000000000027b688	add	x0, sp, #0x80
000000000027b68c	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
000000000027b690	mov	x0, x27
000000000027b694	mov	x1, x22
000000000027b698	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
000000000027b69c	mov	x0, x27
000000000027b6a0	bl	0x888f08 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5flushEv
000000000027b6a4	ldr	x8, [x23]
000000000027b6a8	ldr	x8, [x8, #0xe0]
000000000027b6ac	mov	x0, x23
000000000027b6b0	mov	w1, #0x0
000000000027b6b4	mov	w2, #0x5
000000000027b6b8	blr	x8
000000000027b6bc	add	x0, sp, #0x80
000000000027b6c0	mov	x1, x21
000000000027b6c4	bl	__ZN15ccSearchOptionsC2ERKS_
000000000027b6c8	ldr	w8, [sp, #0x80]
000000000027b6cc	orr	w8, w8, #0x8
000000000027b6d0	str	w8, [sp, #0x80]
000000000027b6d4	add	x0, sp, #0x60
000000000027b6d8	mov	x1, x23
000000000027b6dc	mov	w2, #0x1
000000000027b6e0	mov	x3, x20
000000000027b6e4	mov	x4, x21
000000000027b6e8	mov	w5, #0x4
000000000027b6ec	mov	x6, #0x0
000000000027b6f0	mov	x7, #0x0
000000000027b6f4	bl	__ZN8ccScreenC1ERK20ccMoleculeOrReactionNS_9QueryFlagERK16ScreenParametersRK15ccSearchOptionsNS_11ScreenFlagsEP10ScreenStatP9csTimeout
000000000027b6f8	add	x0, sp, #0x40
000000000027b6fc	add	x4, sp, #0x80
000000000027b700	mov	x1, x19
000000000027b704	mov	w2, #0x0
000000000027b708	mov	x3, x20
000000000027b70c	mov	w5, #0x4
000000000027b710	mov	x6, #0x0
000000000027b714	mov	x7, #0x0
000000000027b718	bl	__ZN8ccScreenC1ERK20ccMoleculeOrReactionNS_9QueryFlagERK16ScreenParametersRK15ccSearchOptionsNS_11ScreenFlagsEP10ScreenStatP9csTimeout
000000000027b71c	add	x0, sp, #0x40
000000000027b720	bl	__ZNK8ccScreen9GetBitsetEv
000000000027b724	ldr	x27, [x0, #0x38]
000000000027b728	ldr	w8, [x24, #0x74]
000000000027b72c	cbnz	w8, 0x27b7f0
000000000027b730	mov	x8, x24
000000000027b734	ldr	x9, [x8, #0x78]!
000000000027b738	ldur	x9, [x9, #-0x18]
000000000027b73c	add	x0, x8, x9
000000000027b740	add	x8, sp, #0x20
000000000027b744	bl	0x888b84 ; symbol stub for: __ZNKSt3__18ios_base6getlocEv
000000000027b748	add	x0, sp, #0x20
000000000027b74c	adrp	x1, 1833 ; 0x9a4000
000000000027b750	ldr	x1, [x1, #0x768] ; literal pool symbol address: __ZNSt3__15ctypeIcE2idE
000000000027b754	bl	0x888b78 ; symbol stub for: __ZNKSt3__16locale9use_facetERNS0_2idE
000000000027b758	ldr	x8, [x0]
000000000027b75c	ldr	x8, [x8, #0x38]
000000000027b760	mov	w1, #0xa
000000000027b764	blr	x8
000000000027b768	mov	x22, x0
000000000027b76c	add	x0, sp, #0x20
000000000027b770	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
000000000027b774	add	x25, x24, #0x78
000000000027b778	mov	x0, x25
000000000027b77c	mov	x1, x22
000000000027b780	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
000000000027b784	mov	x0, x25
000000000027b788	bl	0x888f08 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5flushEv
000000000027b78c	ldr	w8, [x24, #0x74]
000000000027b790	cbnz	w8, 0x27b7f0
000000000027b794	mov	x8, x24
000000000027b798	ldr	x9, [x8, #0x78]!
000000000027b79c	ldur	x9, [x9, #-0x18]
000000000027b7a0	add	x0, x8, x9
000000000027b7a4	add	x8, sp, #0x20
000000000027b7a8	bl	0x888b84 ; symbol stub for: __ZNKSt3__18ios_base6getlocEv
000000000027b7ac	add	x0, sp, #0x20
000000000027b7b0	adrp	x1, 1833 ; 0x9a4000
000000000027b7b4	ldr	x1, [x1, #0x768] ; literal pool symbol address: __ZNSt3__15ctypeIcE2idE
000000000027b7b8	bl	0x888b78 ; symbol stub for: __ZNKSt3__16locale9use_facetERNS0_2idE
000000000027b7bc	ldr	x8, [x0]
000000000027b7c0	ldr	x8, [x8, #0x38]
000000000027b7c4	mov	w1, #0xa
000000000027b7c8	blr	x8
000000000027b7cc	mov	x22, x0
000000000027b7d0	add	x0, sp, #0x20
000000000027b7d4	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
000000000027b7d8	add	x25, x24, #0x78
000000000027b7dc	mov	x0, x25
000000000027b7e0	mov	x1, x22
000000000027b7e4	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
000000000027b7e8	mov	x0, x25
000000000027b7ec	bl	0x888f08 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5flushEv
000000000027b7f0	ldr	x8, [x19]
000000000027b7f4	ldr	x8, [x8, #0x20]
000000000027b7f8	mov	x0, x19
000000000027b7fc	blr	x8
000000000027b800	mov	x2, x0
000000000027b804	add	x0, sp, #0x60
000000000027b808	mov	x1, x27
000000000027b80c	bl	__ZNK8ccScreen22MatchesTargetBitscreenEPKvb
000000000027b810	cbz	w0, 0x27b890
000000000027b814	mov	x0, x24
000000000027b818	adrp	x1, 1699 ; 0x91e000
000000000027b81c	add	x1, x1, #0x73 ; literal pool for: "Query and target screens match"
000000000027b820	bl	__ZN8ccOutputlsEPKc
000000000027b824	mov	x27, x0
000000000027b828	ldr	w8, [x0, #0x74]
000000000027b82c	cbnz	w8, 0x27b884
000000000027b830	ldr	x8, [x27, #0x78]!
000000000027b834	ldur	x8, [x8, #-0x18]
000000000027b838	add	x0, x27, x8
000000000027b83c	add	x8, sp, #0x20
000000000027b840	bl	0x888b84 ; symbol stub for: __ZNKSt3__18ios_base6getlocEv
000000000027b844	add	x0, sp, #0x20
000000000027b848	adrp	x1, 1833 ; 0x9a4000
000000000027b84c	ldr	x1, [x1, #0x768] ; literal pool symbol address: __ZNSt3__15ctypeIcE2idE
000000000027b850	bl	0x888b78 ; symbol stub for: __ZNKSt3__16locale9use_facetERNS0_2idE
000000000027b854	ldr	x8, [x0]
000000000027b858	ldr	x8, [x8, #0x38]
000000000027b85c	mov	w1, #0xa
000000000027b860	blr	x8
000000000027b864	mov	x22, x0
000000000027b868	add	x0, sp, #0x20
000000000027b86c	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
000000000027b870	mov	x0, x27
000000000027b874	mov	x1, x22
000000000027b878	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
000000000027b87c	mov	x0, x27
000000000027b880	bl	0x888f08 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5flushEv
000000000027b884	mov	w27, #0x0
000000000027b888	mov	w28, #0x2
000000000027b88c	b	0x27bb80
000000000027b890	mov	x0, x24
000000000027b894	adrp	x1, 1699 ; 0x91e000
000000000027b898	add	x1, x1, #0x92 ; literal pool for: "Query and target screens do not match"
000000000027b89c	bl	__ZN8ccOutputlsEPKc
```

### `DetectPhanes2(ccMolecule const&, ccSet const&)`

- **符号原名**：`__Z13DetectPhanes2RK10ccMoleculeRK5ccSet` (647 行, 来自 `CoreChemistry`)

```asm
000000000031c534	stp	x28, x27, [sp, #-0x60]!
000000000031c538	stp	x26, x25, [sp, #0x10]
000000000031c53c	stp	x24, x23, [sp, #0x20]
000000000031c540	stp	x22, x21, [sp, #0x30]
000000000031c544	stp	x20, x19, [sp, #0x40]
000000000031c548	stp	x29, x30, [sp, #0x50]
000000000031c54c	add	x29, sp, #0x50
000000000031c550	sub	sp, sp, #0x6e0
000000000031c554	mov	x19, x1
000000000031c558	mov	x20, x0
000000000031c55c	mov	w1, #0x0
000000000031c560	bl	__ZNK10ccMolecule11GetRingInfoEN10ccRingInfo14PerceptionTypeE
000000000031c564	mov	x21, x0
000000000031c568	sub	x8, x29, #0xb0
000000000031c56c	bl	__ZNK10ccRingInfo16GetNecklaceRingsEv
000000000031c570	mov	w22, #0x0
000000000031c574	ldr	w8, [x21, #0x4b8]
000000000031c578	ldur	w9, [x29, #-0x60]
000000000031c57c	cmn	w8, #0x1
000000000031c580	ccmn	w9, #0x1, #0x4, ne
000000000031c584	b.eq	0x31cd00
000000000031c588	add	x0, x21, #0x468
000000000031c58c	mov	x1, x19
000000000031c590	bl	__ZNK5ccSet16IntersectionSizeERKS_
000000000031c594	mov	x22, x0
000000000031c598	ldr	w0, [x19, #0x54]
000000000031c59c	tbz	w0, #0x1f, 0x31c5ac
000000000031c5a0	mov	x0, x19
000000000031c5a4	bl	__ZNK5ccSet14CountTotalBitsEv
000000000031c5a8	str	w0, [x19, #0x54]
000000000031c5ac	cmp	w22, w0
000000000031c5b0	b.ne	0x31ccc8
000000000031c5b4	add	x0, sp, #0x628
000000000031c5b8	mov	w1, #-0x1
000000000031c5bc	bl	__ZN5ccSetC1Ei
000000000031c5c0	add	x0, sp, #0x5d0
000000000031c5c4	mov	w1, #-0x1
000000000031c5c8	bl	__ZN5ccSetC1Ei
000000000031c5cc	add	x8, sp, #0x5b8
000000000031c5d0	str	x8, [sp, #0x5b8]
000000000031c5d4	str	x8, [sp, #0x5c0]
000000000031c5d8	str	xzr, [sp, #0x5c8]
000000000031c5dc	ldr	x8, [x21, #0x440]
000000000031c5e0	ldr	x9, [x21, #0x438]
000000000031c5e4	sub	x8, x8, x9
000000000031c5e8	lsr	x8, x8, #3
000000000031c5ec	mov	w9, #0x8ba3
000000000031c5f0	movk	w9, #0xba2e, lsl #16
000000000031c5f4	mul	w8, w8, w9
000000000031c5f8	cmp	w8, #0x1
000000000031c5fc	b.lt	0x31ccd0
000000000031c600	mov	w22, #0x0
000000000031c604	str	x19, [sp, #0x10]
000000000031c608	add	x8, sp, #0x1d0
000000000031c60c	mov	x0, x21
000000000031c610	mov	x1, x22
000000000031c614	bl	__ZNK10ccRingInfo15GetRBlocksAtomsEi
000000000031c618	add	x1, sp, #0x1d0
000000000031c61c	mov	x0, x19
000000000031c620	bl	__ZNK5ccSeteqERKS_
000000000031c624	mov	x24, x0
000000000031c628	add	x0, sp, #0x1d0
000000000031c62c	bl	__ZN5ccSetD1Ev
000000000031c630	tbz	w24, #0x0, 0x31c7c4
000000000031c634	add	x8, sp, #0x560
000000000031c638	mov	x0, x21
000000000031c63c	mov	x1, x22
000000000031c640	bl	__ZNK10ccRingInfo15GetRBlocksBondsEi
000000000031c644	add	x0, sp, #0x560
000000000031c648	mov	w1, #-0x1
000000000031c64c	bl	__ZNK5ccSet7NextMemEi
000000000031c650	mov	x24, x0
000000000031c654	cmn	w24, #0x1
000000000031c658	b.eq	0x31c6c8
000000000031c65c	ldr	x8, [x20]
000000000031c660	ldr	x8, [x8, #0x1a8]
000000000031c664	mov	x0, x20
000000000031c668	mov	x1, x24
000000000031c66c	blr	x8
000000000031c670	ldr	w8, [x0, #0x1c]
000000000031c674	cmp	w8, #0x3
000000000031c678	b.ne	0x31c684
000000000031c67c	mov	w0, #0x455
000000000031c680	bl	__Z16ThrowSNExceptioni
000000000031c684	ldr	x8, [x20]
000000000031c688	ldr	x8, [x8, #0x1a8]
000000000031c68c	mov	x0, x20
000000000031c690	mov	x1, x24
000000000031c694	blr	x8
000000000031c698	ldr	w8, [x0, #0x1c]
000000000031c69c	cmp	w8, #0x2
000000000031c6a0	b.ne	0x31c6b4
000000000031c6a4	add	x0, sp, #0x628
000000000031c6a8	mov	x1, x24
000000000031c6ac	mov	w2, #0x1
000000000031c6b0	bl	__ZN5ccSet6SetMemEib
000000000031c6b4	add	x0, sp, #0x560
000000000031c6b8	mov	x1, x24
000000000031c6bc	bl	__ZNK5ccSet7NextMemEi
000000000031c6c0	mov	x24, x0
000000000031c6c4	b	0x31c654
000000000031c6c8	ldr	w8, [sp, #0x678]
000000000031c6cc	cmn	w8, #0x1
000000000031c6d0	b.eq	0x31c7bc
000000000031c6d4	add	x8, sp, #0x508
000000000031c6d8	mov	x0, x21
000000000031c6dc	mov	x1, x22
000000000031c6e0	mov	w2, #0x4
000000000031c6e4	bl	__ZNK10ccRingInfo15GetRBlocksRingsEiNS_8RingTypeE
000000000031c6e8	ldr	x23, [x21, #0x3e8]
000000000031c6ec	ldr	x8, [x21, #0x3f0]
000000000031c6f0	cmp	x23, x8
000000000031c6f4	b.eq	0x31c7b4
000000000031c6f8	ldr	w1, [x23]
000000000031c6fc	add	x0, sp, #0x508
000000000031c700	bl	__ZNK5ccSet5IsMemEi
000000000031c704	tbnz	w0, #0x0, 0x31c710
000000000031c708	add	x23, x23, #0x98
000000000031c70c	b	0x31c6ec
000000000031c710	ldr	x8, [x21, #0x3f0]
000000000031c714	cmp	x23, x8
000000000031c718	b.eq	0x31c7b4
000000000031c71c	ldr	w1, [x23]
000000000031c720	add	x0, sp, #0x508
000000000031c724	bl	__ZNK5ccSet5IsMemEi
000000000031c728	tbz	w0, #0x0, 0x31c7b4
000000000031c72c	add	x19, x23, #0x8
000000000031c730	add	x8, sp, #0x1d0
000000000031c734	mov	x0, x20
000000000031c738	mov	x1, x19
000000000031c73c	bl	__Z10ccAlpha_BARK10ccMoleculeRK5ccSet
000000000031c740	add	x8, sp, #0x400
000000000031c744	add	x0, sp, #0x560
000000000031c748	mov	x1, x19
000000000031c74c	bl	__ZNK5ccSetmiERKS_
000000000031c750	add	x8, sp, #0x458
000000000031c754	add	x1, sp, #0x400
000000000031c758	mov	x0, x20
000000000031c75c	bl	__Z10ccAlpha_BARK10ccMoleculeRK5ccSet
000000000031c760	add	x8, sp, #0x4b0
000000000031c764	add	x0, sp, #0x1d0
000000000031c768	add	x1, sp, #0x458
000000000031c76c	bl	__ZNK5ccSetmiERKS_
000000000031c770	add	x0, sp, #0x458
000000000031c774	bl	__ZN5ccSetD1Ev
000000000031c778	add	x0, sp, #0x400
000000000031c77c	bl	__ZN5ccSetD1Ev
000000000031c780	add	x0, sp, #0x1d0
000000000031c784	bl	__ZN5ccSetD1Ev
000000000031c788	ldr	w0, [sp, #0x504]
000000000031c78c	tbz	w0, #0x1f, 0x31c79c
000000000031c790	add	x0, sp, #0x4b0
000000000031c794	bl	__ZNK5ccSet14CountTotalBitsEv
000000000031c798	str	w0, [sp, #0x504]
000000000031c79c	ldr	w8, [x23, #0x90]
000000000031c7a0	add	w8, w8, w0
000000000031c7a4	cmp	w8, #0x4
000000000031c7a8	b.gt	0x31c7f4
000000000031c7ac	add	x0, sp, #0x4b0
000000000031c7b0	bl	__ZN5ccSetD1Ev
000000000031c7b4	add	x0, sp, #0x508
000000000031c7b8	bl	__ZN5ccSetD1Ev
000000000031c7bc	add	x0, sp, #0x560
000000000031c7c0	bl	__ZN5ccSetD1Ev
000000000031c7c4	add	w22, w22, #0x1
000000000031c7c8	ldr	x8, [x21, #0x440]
000000000031c7cc	ldr	x9, [x21, #0x438]
000000000031c7d0	sub	x8, x8, x9
000000000031c7d4	lsr	x8, x8, #3
000000000031c7d8	mov	w9, #0x8ba3
000000000031c7dc	movk	w9, #0xba2e, lsl #16
000000000031c7e0	mul	w8, w8, w9
000000000031c7e4	cmp	w22, w8
000000000031c7e8	ldr	x19, [sp, #0x10]
000000000031c7ec	b.lt	0x31c608
000000000031c7f0	b	0x31ccd0
000000000031c7f4	add	x0, sp, #0x458
000000000031c7f8	mov	w1, #-0x1
000000000031c7fc	bl	__ZN5ccSetC1Ei
000000000031c800	str	x19, [sp, #0x8]
000000000031c804	ldr	w8, [x23, #0x90]
000000000031c808	cmp	w8, #0x1
000000000031c80c	b.lt	0x31c918
000000000031c810	mov	w19, #0x0
000000000031c814	mov	w25, #0x0
000000000031c818	add	x26, x23, #0x60
000000000031c81c	mov	x0, x26
000000000031c820	mov	x1, x25
000000000031c824	bl	__ZNK10ccSetArrayixEi
000000000031c828	mov	x27, x0
000000000031c82c	add	x8, sp, #0x1d0
000000000031c830	mov	x0, x21
000000000031c834	mov	x1, x27
000000000031c838	bl	__ZNK10ccRingInfo8GetBondsERK5ccSet
000000000031c83c	add	x8, sp, #0x400
000000000031c840	mov	x0, x21
000000000031c844	mov	x1, x27
000000000031c848	bl	__ZNK10ccRingInfo8GetAtomsERK5ccSet
000000000031c84c	add	x8, sp, #0x3a8
000000000031c850	mov	x0, x21
000000000031c854	mov	x1, x27
000000000031c858	bl	__ZNK10ccRingInfo8GetAtomsERK5ccSet
000000000031c85c	add	x8, sp, #0x350
000000000031c860	mov	x0, x21
000000000031c864	mov	x1, x27
000000000031c868	bl	__ZNK10ccRingInfo8GetBondsERK5ccSet
000000000031c86c	add	x2, sp, #0x1d0
000000000031c870	add	x3, sp, #0x400
000000000031c874	add	x4, sp, #0x3a8
000000000031c878	add	x5, sp, #0x350
000000000031c87c	mov	x0, x20
000000000031c880	mov	x1, x27
000000000031c884	mov	x6, #0x0
000000000031c888	bl	__Z22GetDoubleBondsMaxCountRK10ccMoleculeRK5ccSetS4_S4_S4_S4_PS3_
000000000031c88c	mov	x28, x0
000000000031c890	add	x0, sp, #0x350
000000000031c894	bl	__ZN5ccSetD1Ev
000000000031c898	add	x0, sp, #0x3a8
000000000031c89c	bl	__ZN5ccSetD1Ev
000000000031c8a0	add	x0, sp, #0x400
000000000031c8a4	bl	__ZN5ccSetD1Ev
000000000031c8a8	add	x0, sp, #0x1d0
000000000031c8ac	bl	__ZN5ccSetD1Ev
000000000031c8b0	add	x8, sp, #0x1d0
000000000031c8b4	mov	x0, x21
000000000031c8b8	mov	x1, x27
000000000031c8bc	bl	__ZNK10ccRingInfo8GetBondsERK5ccSet
000000000031c8c0	add	x0, sp, #0x1d0
000000000031c8c4	add	x1, sp, #0x628
000000000031c8c8	bl	__ZNK5ccSet16IntersectionSizeERKS_
000000000031c8cc	mov	x24, x0
000000000031c8d0	add	x0, sp, #0x1d0
000000000031c8d4	bl	__ZN5ccSetD1Ev
000000000031c8d8	cmp	w28, w24
000000000031c8dc	cinc	w19, w19, eq
000000000031c8e0	add	x8, sp, #0x1d0
000000000031c8e4	mov	x0, x21
000000000031c8e8	mov	x1, x27
000000000031c8ec	bl	__ZNK10ccRingInfo8GetBondsERK5ccSet
000000000031c8f0	add	x0, sp, #0x458
000000000031c8f4	add	x1, sp, #0x1d0
000000000031c8f8	bl	__ZN5ccSetpLERKS_
000000000031c8fc	add	x0, sp, #0x1d0
000000000031c900	bl	__ZN5ccSetD1Ev
000000000031c904	add	w25, w25, #0x1
000000000031c908	ldr	w8, [x23, #0x90]
000000000031c90c	cmp	w25, w8
000000000031c910	b.lt	0x31c81c
000000000031c914	b	0x31c91c
000000000031c918	mov	w19, #0x0
```

### `GetFormulaStringForProperties(ccMolecule const&, ccSet, std::__1::vector<ccMoleculeProperty*, std::__1::allocator<ccMoleculeProperty*>> const&, std::__1::vector<unsigned char, std::__1::allocator<unsigned char>>*, bool, bool)`

- **符号原名**：`__ZL29GetFormulaStringForPropertiesRK10ccMolecule5ccSetRKNSt3__16vectorIP18ccMoleculePropertyNS3_9allocatorIS6_EEEEPNS4_IhNS7_IhEEEEbb` (610 行, 来自 `CoreChemistry`)

```asm
00000000006bb868	stp	d9, d8, [sp, #-0x70]!
00000000006bb86c	stp	x28, x27, [sp, #0x10]
00000000006bb870	stp	x26, x25, [sp, #0x20]
00000000006bb874	stp	x24, x23, [sp, #0x30]
00000000006bb878	stp	x22, x21, [sp, #0x40]
00000000006bb87c	stp	x20, x19, [sp, #0x50]
00000000006bb880	stp	x29, x30, [sp, #0x60]
00000000006bb884	add	x29, sp, #0x60
00000000006bb888	sub	sp, sp, #0x190
00000000006bb88c	mov	x22, x4
00000000006bb890	mov	x20, x3
00000000006bb894	str	x1, [sp, #0x10]
00000000006bb898	mov	x24, x0
00000000006bb89c	mov	x19, x8
00000000006bb8a0	sub	x8, x29, #0x88
00000000006bb8a4	add	x23, x8, #0x8
00000000006bb8a8	stp	xzr, xzr, [x29, #-0x80]
00000000006bb8ac	stur	x23, [x29, #-0x88]
00000000006bb8b0	ldp	x28, x8, [x2]
00000000006bb8b4	cmp	x28, x8
00000000006bb8b8	str	w5, [sp, #0xc]
00000000006bb8bc	b.eq	0x6bbea4
00000000006bb8c0	mov	x25, x2
00000000006bb8c4	sub	x21, x29, #0x70
00000000006bb8c8	adrp	x26, 745 ; 0x9a4000
00000000006bb8cc	ldr	x26, [x26, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000006bb8d0	ldr	x8, [x28]
00000000006bb8d4	add	x0, x8, #0x10
00000000006bb8d8	mov	w1, #-0x1
00000000006bb8dc	bl	__ZNK5ccSet7NextMemEi
00000000006bb8e0	mov	x27, x0
00000000006bb8e4	movi	d8, #0000000000000000
00000000006bb8e8	b	0x6bb91c
00000000006bb8ec	ldr	x8, [x24]
00000000006bb8f0	ldr	x8, [x8, #0x198]
00000000006bb8f4	mov	x0, x24
00000000006bb8f8	mov	x1, x27
00000000006bb8fc	blr	x8
00000000006bb900	ldr	d9, [x0, #0x18]
00000000006bb904	ldr	x8, [x28]
00000000006bb908	add	x0, x8, #0x10
00000000006bb90c	mov	x1, x27
00000000006bb910	bl	__ZNK5ccSet7NextMemEi
00000000006bb914	mov	x27, x0
00000000006bb918	fadd	d8, d8, d9
00000000006bb91c	cmn	w27, #0x1
00000000006bb920	b.ne	0x6bb8ec
00000000006bb924	ldr	x27, [x28]
00000000006bb928	ldr	w0, [x27, #0x64]
00000000006bb92c	tbz	w0, #0x1f, 0x6bb93c
00000000006bb930	add	x0, x27, #0x10
00000000006bb934	bl	__ZNK5ccSet14CountTotalBitsEv
00000000006bb938	str	w0, [x27, #0x64]
00000000006bb93c	scvtf	d0, w0
00000000006bb940	fdiv	d0, d8, d0
00000000006bb944	stur	d0, [x29, #-0x70]
00000000006bb948	str	x21, [sp, #0x78]
00000000006bb94c	sub	x0, x29, #0x88
00000000006bb950	sub	x1, x29, #0x70
00000000006bb954	add	x3, sp, #0x78
00000000006bb958	add	x4, sp, #0x70
00000000006bb95c	mov	x2, x26
00000000006bb960	bl	__ZNSt3__16__treeINS_12__value_typeIdP18ccMoleculePropertyEENS_19__map_value_compareIdS4_NS_4lessIdEELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIdJRKNS_21piecewise_construct_tENS_5tupleIJOdEEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
00000000006bb964	str	x27, [x0, #0x28]
00000000006bb968	add	x28, x28, #0x8
00000000006bb96c	ldr	x8, [x25, #0x8]
00000000006bb970	cmp	x28, x8
00000000006bb974	b.ne	0x6bb8d0
00000000006bb978	ldur	x27, [x29, #-0x88]
00000000006bb97c	stp	xzr, xzr, [x19, #0x8]
00000000006bb980	str	xzr, [x19]
00000000006bb984	cmp	x27, x23
00000000006bb988	ldr	w26, [sp, #0xc]
00000000006bb98c	b.eq	0x6bbeb0
00000000006bb990	ldr	x0, [x27, #0x28]
00000000006bb994	bl	__ZNK18ccMoleculeProperty28IsOrContainsNonStoichiometryEv
00000000006bb998	tbz	w0, #0x0, 0x6bbe68
00000000006bb99c	ldrb	w8, [x19, #0x17]
00000000006bb9a0	sxtb	w9, w8
00000000006bb9a4	ldr	x10, [x19, #0x8]
00000000006bb9a8	cmp	w9, #0x0
00000000006bb9ac	csel	x8, x10, x8, lt
00000000006bb9b0	cbz	x8, 0x6bba80
00000000006bb9b4	mov	x0, x19
00000000006bb9b8	adrp	x1, 602 ; 0x915000
00000000006bb9bc	add	x1, x1, #0x6c1 ; literal pool for: " "
00000000006bb9c0	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000006bb9c4	cbz	x20, 0x6bba80
00000000006bb9c8	ldp	x28, x8, [x20, #0x8]
00000000006bb9cc	cmp	x28, x8
00000000006bb9d0	b.hs	0x6bb9e0
00000000006bb9d4	strb	wzr, [x28], #0x1
00000000006bb9d8	str	x28, [x20, #0x8]
00000000006bb9dc	b	0x6bba80
00000000006bb9e0	ldr	x21, [x20]
00000000006bb9e4	sub	x26, x28, x21
00000000006bb9e8	adds	x9, x26, #0x1
00000000006bb9ec	b.mi	0x6bc0b8
00000000006bb9f0	sub	x8, x8, x21
00000000006bb9f4	lsl	x10, x8, #1
00000000006bb9f8	cmp	x10, x9
00000000006bb9fc	csel	x9, x10, x9, hi
00000000006bba00	mov	x10, #0x3fffffffffffffff
00000000006bba04	cmp	x8, x10
00000000006bba08	mov	x8, #0x7fffffffffffffff
00000000006bba0c	csel	x25, x9, x8, lo
00000000006bba10	cbz	x25, 0x6bba20
00000000006bba14	mov	x0, x25
00000000006bba18	bl	0x889298 ; symbol stub for: __Znwm
00000000006bba1c	b	0x6bba24
00000000006bba20	mov	x0, #0x0
00000000006bba24	add	x9, x0, x26
00000000006bba28	mov	x8, x9
00000000006bba2c	strb	wzr, [x8], #0x1
00000000006bba30	cmp	x28, x21
00000000006bba34	b.eq	0x6bba64
00000000006bba38	mvn	x9, x21
00000000006bba3c	add	x9, x9, x28
00000000006bba40	ldr	w26, [sp, #0xc]
00000000006bba44	ldrb	w10, [x28, #-0x1]!
00000000006bba48	strb	w10, [x0, x9]
00000000006bba4c	sub	x9, x9, #0x1
00000000006bba50	cmp	x28, x21
00000000006bba54	b.ne	0x6bba44
00000000006bba58	ldr	x28, [x20]
00000000006bba5c	mov	x9, x0
00000000006bba60	b	0x6bba68
00000000006bba64	ldr	w26, [sp, #0xc]
00000000006bba68	add	x10, x0, x25
00000000006bba6c	stp	x9, x8, [x20]
00000000006bba70	str	x10, [x20, #0x10]
00000000006bba74	cbz	x28, 0x6bba80
00000000006bba78	mov	x0, x28
00000000006bba7c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006bba80	ldr	x8, [x27, #0x28]
00000000006bba84	ldr	w8, [x8, #0x8]
00000000006bba88	cmp	w8, #0x10
00000000006bba8c	b.eq	0x6bbb5c
00000000006bba90	mov	x0, x19
00000000006bba94	adrp	x1, 604 ; 0x917000
00000000006bba98	add	x1, x1, #0x84f ; literal pool for: "["
00000000006bba9c	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000006bbaa0	cbz	x20, 0x6bbb5c
00000000006bbaa4	ldp	x28, x8, [x20, #0x8]
00000000006bbaa8	cmp	x28, x8
00000000006bbaac	b.hs	0x6bbabc
00000000006bbab0	strb	wzr, [x28], #0x1
00000000006bbab4	str	x28, [x20, #0x8]
00000000006bbab8	b	0x6bbb5c
00000000006bbabc	ldr	x21, [x20]
00000000006bbac0	sub	x26, x28, x21
00000000006bbac4	adds	x9, x26, #0x1
00000000006bbac8	b.mi	0x6bc0d0
00000000006bbacc	sub	x8, x8, x21
00000000006bbad0	lsl	x10, x8, #1
00000000006bbad4	cmp	x10, x9
00000000006bbad8	csel	x9, x10, x9, hi
00000000006bbadc	mov	x10, #0x3fffffffffffffff
00000000006bbae0	cmp	x8, x10
00000000006bbae4	mov	x8, #0x7fffffffffffffff
00000000006bbae8	csel	x25, x9, x8, lo
00000000006bbaec	cbz	x25, 0x6bbafc
00000000006bbaf0	mov	x0, x25
00000000006bbaf4	bl	0x889298 ; symbol stub for: __Znwm
00000000006bbaf8	b	0x6bbb00
00000000006bbafc	mov	x0, #0x0
00000000006bbb00	add	x9, x0, x26
00000000006bbb04	mov	x8, x9
00000000006bbb08	strb	wzr, [x8], #0x1
00000000006bbb0c	cmp	x28, x21
00000000006bbb10	b.eq	0x6bbb40
00000000006bbb14	mvn	x9, x21
00000000006bbb18	add	x9, x9, x28
00000000006bbb1c	ldr	w26, [sp, #0xc]
00000000006bbb20	ldrb	w10, [x28, #-0x1]!
00000000006bbb24	strb	w10, [x0, x9]
00000000006bbb28	sub	x9, x9, #0x1
00000000006bbb2c	cmp	x28, x21
00000000006bbb30	b.ne	0x6bbb20
00000000006bbb34	ldr	x28, [x20]
00000000006bbb38	mov	x9, x0
00000000006bbb3c	b	0x6bbb44
00000000006bbb40	ldr	w26, [sp, #0xc]
00000000006bbb44	add	x10, x0, x25
00000000006bbb48	stp	x9, x8, [x20]
00000000006bbb4c	str	x10, [x20, #0x10]
00000000006bbb50	cbz	x28, 0x6bbb5c
00000000006bbb54	mov	x0, x28
00000000006bbb58	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006bbb5c	ldr	x8, [x27, #0x28]
00000000006bbb60	ldp	x9, x10, [x8, #0xc0]
00000000006bbb64	add	x2, x8, #0x10
00000000006bbb68	cmp	x9, x10
00000000006bbb6c	b.eq	0x6bbbe0
00000000006bbb70	add	x0, sp, #0x18
00000000006bbb74	mov	x1, x2
00000000006bbb78	bl	__ZN5ccSetC1ERKS_
00000000006bbb7c	ldr	x8, [x27, #0x28]
00000000006bbb80	add	x2, x8, #0xc0
00000000006bbb84	add	x8, sp, #0x78
00000000006bbb88	add	x1, sp, #0x18
00000000006bbb8c	mov	x0, x24
00000000006bbb90	mov	x3, x20
00000000006bbb94	mov	x4, x22
00000000006bbb98	mov	x5, x26
00000000006bbb9c	bl	__ZL29GetFormulaStringForPropertiesRK10ccMolecule5ccSetRKNSt3__16vectorIP18ccMoleculePropertyNS3_9allocatorIS6_EEEEPNS4_IhNS7_IhEEEEbb
00000000006bbba0	ldrb	w8, [sp, #0x8f]
00000000006bbba4	sxtb	w9, w8
00000000006bbba8	ldp	x10, x11, [sp, #0x78]
00000000006bbbac	cmp	w9, #0x0
00000000006bbbb0	add	x9, sp, #0x78
00000000006bbbb4	csel	x1, x10, x9, lt
00000000006bbbb8	csel	x2, x11, x8, lt
00000000006bbbbc	mov	x0, x19
00000000006bbbc0	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000006bbbc4	ldrsb	w8, [sp, #0x8f]
00000000006bbbc8	tbz	w8, #0x1f, 0x6bbbd4
00000000006bbbcc	ldr	x0, [sp, #0x78]
00000000006bbbd0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006bbbd4	add	x0, sp, #0x18
00000000006bbbd8	bl	__ZN5ccSetD1Ev
00000000006bbbdc	b	0x6bbcc0
00000000006bbbe0	add	x0, sp, #0x78
00000000006bbbe4	mov	x1, x24
00000000006bbbe8	bl	__ZN9ccFormulaC1ERK10ccMoleculePK5ccSet
00000000006bbbec	ldrb	w8, [sp, #0x149]
00000000006bbbf0	cmp	w8, w22
00000000006bbbf4	b.eq	0x6bbc08
00000000006bbbf8	ldr	x8, [sp, #0x78]
00000000006bbbfc	ldr	x8, [x8, #0x50]
00000000006bbc00	add	x0, sp, #0x78
00000000006bbc04	blr	x8
00000000006bbc08	strb	w22, [sp, #0x149]
00000000006bbc0c	ldrb	w8, [sp, #0x14a]
00000000006bbc10	cmp	w8, w26
00000000006bbc14	b.eq	0x6bbc28
00000000006bbc18	ldr	x8, [sp, #0x78]
00000000006bbc1c	ldr	x8, [x8, #0x50]
00000000006bbc20	add	x0, sp, #0x78
00000000006bbc24	blr	x8
00000000006bbc28	strb	w26, [sp, #0x14a]
00000000006bbc2c	cbz	x20, 0x6bbc48
00000000006bbc30	mov	w0, #0x18
00000000006bbc34	bl	0x889298 ; symbol stub for: __Znwm
00000000006bbc38	mov	x1, x0
00000000006bbc3c	stp	xzr, xzr, [x1]
00000000006bbc40	str	xzr, [x1, #0x10]
00000000006bbc44	b	0x6bbc4c
00000000006bbc48	mov	x1, #0x0
00000000006bbc4c	str	x1, [sp, #0x70]
```

### `StructureToName_GetNameAndNumbering(ccMolecule&, csFeatureThrottle&)`

- **符号原名**：`__Z35StructureToName_GetNameAndNumberingR10ccMoleculeR17csFeatureThrottle` (539 行, 来自 `CoreChemistry`)

```asm
0000000000103544	sub	sp, sp, #0x110
0000000000103548	stp	x28, x27, [sp, #0xc0]
000000000010354c	stp	x24, x23, [sp, #0xd0]
0000000000103550	stp	x22, x21, [sp, #0xe0]
0000000000103554	stp	x20, x19, [sp, #0xf0]
0000000000103558	stp	x29, x30, [sp, #0x100]
000000000010355c	add	x29, sp, #0x100
0000000000103560	mov	x20, x1
0000000000103564	mov	x21, x0
0000000000103568	mov	x19, x8
000000000010356c	adrp	x8, 2209 ; 0x9a4000
0000000000103570	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
0000000000103574	ldr	x8, [x8]
0000000000103578	stur	x8, [x29, #-0x48]
000000000010357c	ldr	x8, [x1]
0000000000103580	ldr	x8, [x8, #0x18]
0000000000103584	mov	x0, x1
0000000000103588	blr	x8
000000000010358c	tbz	w0, #0x0, 0x10362c
0000000000103590	stp	xzr, xzr, [x19]
0000000000103594	str	xzr, [x19, #0x10]
0000000000103598	bl	__ZN10StructName8InstanceEv
000000000010359c	add	x8, sp, #0x30
00000000001035a0	mov	x1, x21
00000000001035a4	mov	w2, #0x0
00000000001035a8	bl	__ZNK10StructName20GetNameWithNumberingER10ccMoleculei
00000000001035ac	ldrsb	w8, [x19, #0x17]
00000000001035b0	tbz	w8, #0x1f, 0x1035bc
00000000001035b4	ldr	x0, [x19]
00000000001035b8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001035bc	ldr	q0, [sp, #0x30]
00000000001035c0	str	q0, [x19]
00000000001035c4	ldr	x8, [sp, #0x40]
00000000001035c8	str	x8, [x19, #0x10]
00000000001035cc	lsr	x8, x8, #56
00000000001035d0	sxtb	w9, w8
00000000001035d4	ldp	x10, x11, [x19]
00000000001035d8	cmp	w9, #0x0
00000000001035dc	csel	x21, x10, x19, lt
00000000001035e0	csel	x23, x11, x8, lt
00000000001035e4	cbz	x23, 0x1036e0
00000000001035e8	add	x22, x21, x23
00000000001035ec	mov	x10, x21
00000000001035f0	mov	x0, x22
00000000001035f4	mov	x8, x10
00000000001035f8	mov	x9, x10
00000000001035fc	ldrb	w10, [x9], #0x1
0000000000103600	cmp	w10, #0x25
0000000000103604	b.eq	0x103618
0000000000103608	mov	x8, x9
000000000010360c	cmp	x9, x22
0000000000103610	b.ne	0x1035fc
0000000000103614	b	0x10366c
0000000000103618	add	x10, x8, #0x1
000000000010361c	mov	x0, x8
0000000000103620	cmp	x9, x22
0000000000103624	b.ne	0x1035f4
0000000000103628	b	0x103670
000000000010362c	ldur	x8, [x29, #-0x48]
0000000000103630	adrp	x9, 2209 ; 0x9a4000
0000000000103634	ldr	x9, [x9, #0xc18] ; literal pool symbol address: ___stack_chk_guard
0000000000103638	ldr	x9, [x9]
000000000010363c	cmp	x9, x8
0000000000103640	b.ne	0x1037cc
0000000000103644	adrp	x1, 2066 ; 0x915000
0000000000103648	add	x1, x1, #0x2f9 ; literal pool for: ""
000000000010364c	mov	x0, x19
0000000000103650	ldp	x29, x30, [sp, #0x100]
0000000000103654	ldp	x20, x19, [sp, #0xf0]
0000000000103658	ldp	x22, x21, [sp, #0xe0]
000000000010365c	ldp	x24, x23, [sp, #0xd0]
0000000000103660	ldp	x28, x27, [sp, #0xc0]
0000000000103664	add	sp, sp, #0x110
0000000000103668	b	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000010366c	mov	x8, x0
0000000000103670	cmp	x8, x22
0000000000103674	b.eq	0x1036e0
0000000000103678	sub	x8, x8, x21
000000000010367c	cmn	x8, #0x1
0000000000103680	b.eq	0x1036e0
0000000000103684	cmp	x23, #0x1
0000000000103688	b.lt	0x1036bc
000000000010368c	mov	x2, x23
0000000000103690	mov	x0, x21
0000000000103694	mov	w1, #0x25
0000000000103698	bl	0x889670 ; symbol stub for: _memchr
000000000010369c	cbz	x0, 0x1036bc
00000000001036a0	ldrb	w8, [x0]
00000000001036a4	cmp	w8, #0x25
00000000001036a8	b.eq	0x1036c0
00000000001036ac	add	x0, x0, #0x1
00000000001036b0	sub	x2, x22, x0
00000000001036b4	cmp	x2, #0x0
00000000001036b8	b.gt	0x103694
00000000001036bc	mov	x0, x22
00000000001036c0	sub	x8, x0, x21
00000000001036c4	cmp	x0, x22
00000000001036c8	csinv	x24, x8, xzr, ne
00000000001036cc	add	x20, x24, #0x1
00000000001036d0	cmp	x23, x20
00000000001036d4	b.hs	0x103724
00000000001036d8	mov	x8, #-0x1
00000000001036dc	b	0x10376c
00000000001036e0	ldr	x8, [x20]
00000000001036e4	ldr	x8, [x8, #0x10]
00000000001036e8	mov	x0, x20
00000000001036ec	blr	x8
00000000001036f0	ldur	x8, [x29, #-0x48]
00000000001036f4	adrp	x9, 2209 ; 0x9a4000
00000000001036f8	ldr	x9, [x9, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000001036fc	ldr	x9, [x9]
0000000000103700	cmp	x9, x8
0000000000103704	b.ne	0x1037cc
0000000000103708	ldp	x29, x30, [sp, #0x100]
000000000010370c	ldp	x20, x19, [sp, #0xf0]
0000000000103710	ldp	x22, x21, [sp, #0xe0]
0000000000103714	ldp	x24, x23, [sp, #0xd0]
0000000000103718	ldp	x28, x27, [sp, #0xc0]
000000000010371c	add	sp, sp, #0x110
0000000000103720	ret
0000000000103724	add	x0, x21, x20
0000000000103728	sub	x2, x22, x0
000000000010372c	cmp	x2, #0x1
0000000000103730	b.lt	0x10375c
0000000000103734	mov	w1, #0x25
0000000000103738	bl	0x889670 ; symbol stub for: _memchr
000000000010373c	cbz	x0, 0x10375c
0000000000103740	ldrb	w8, [x0]
0000000000103744	cmp	w8, #0x25
0000000000103748	b.eq	0x103760
000000000010374c	add	x0, x0, #0x1
0000000000103750	sub	x2, x22, x0
0000000000103754	cmp	x2, #0x0
0000000000103758	b.gt	0x103734
000000000010375c	mov	x0, x22
0000000000103760	sub	x8, x0, x21
0000000000103764	cmp	x0, x22
0000000000103768	csinv	x8, x8, xzr, ne
000000000010376c	sub	x8, x8, x24
0000000000103770	cmp	x8, #0x5
0000000000103774	b.ne	0x1037c0
0000000000103778	add	x21, sp, #0x30
000000000010377c	add	x0, sp, #0x30
0000000000103780	add	x4, sp, #0x78
0000000000103784	mov	x1, x19
0000000000103788	mov	x2, x20
000000000010378c	mov	w3, #0x4
0000000000103790	bl	0x888da0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2ERKS5_mmRKS4_
0000000000103794	ldrsb	w8, [sp, #0x47]
0000000000103798	ldr	x9, [sp, #0x30]
000000000010379c	cmp	w8, #0x0
00000000001037a0	csel	x0, x9, x21, lt
00000000001037a4	bl	0x88943c ; symbol stub for: _atoi
00000000001037a8	bl	__Z16ThrowSNExceptioni
00000000001037ac	ldrsb	w8, [sp, #0x47]
00000000001037b0	tbz	w8, #0x1f, 0x1036f0
00000000001037b4	ldr	x0, [sp, #0x30]
00000000001037b8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001037bc	b	0x1036f0
00000000001037c0	mov	w0, #0x432
00000000001037c4	bl	__Z16ThrowSNExceptioni
00000000001037c8	b	0x1036f0
00000000001037cc	bl	0x8893a0 ; symbol stub for: ___stack_chk_fail
00000000001037d0	mov	x21, x1
00000000001037d4	mov	x20, x0
00000000001037d8	ldrsb	w8, [sp, #0x47]
00000000001037dc	tbz	w8, #0x1f, 0x103800
00000000001037e0	ldr	x0, [sp, #0x30]
00000000001037e4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001037e8	b	0x103800
00000000001037ec	b	0x1037f8
00000000001037f0	b	0x1037f8
00000000001037f4	b	0x1037f8
00000000001037f8	mov	x21, x1
00000000001037fc	mov	x20, x0
0000000000103800	add	x22, sp, #0x80
0000000000103804	cmp	w21, #0x4
0000000000103808	b.ne	0x10397c
000000000010380c	mov	x0, x20
0000000000103810	bl	0x8892f8 ; symbol stub for: ___cxa_get_exception_ptr
0000000000103814	mov	x1, x0
0000000000103818	sub	x0, x29, #0x70
000000000010381c	bl	0x888c68 ; symbol stub for: __ZNSt13runtime_errorC2ERKS_
0000000000103820	adrp	x8, 2237 ; 0x9c0000
0000000000103824	add	x8, x8, #0x120
0000000000103828	add	x8, x8, #0x10
000000000010382c	stur	x8, [x29, #-0x70]
0000000000103830	mov	x0, x20
0000000000103834	bl	0x8892d4 ; symbol stub for: ___cxa_begin_catch
0000000000103838	adrp	x1, 2070 ; 0x919000
000000000010383c	add	x1, x1, #0x956 ; literal pool for: ": \""
0000000000103840	sub	x0, x29, #0x60
0000000000103844	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000103848	adrp	x0, 2278 ; 0x9e9000
000000000010384c	add	x0, x0, #0x9f0
0000000000103850	add	x8, sp, #0x60
0000000000103854	sub	x1, x29, #0x60
0000000000103858	bl	__ZNSt3__1plB8ue170006IcNS_11char_traitsIcEENS_9allocatorIcEEEENS_12basic_stringIT_T0_T1_EERKS9_OS9_
000000000010385c	bl	__ZN10StructName8InstanceEv
0000000000103860	add	x20, sp, #0x18
0000000000103864	add	x8, sp, #0x18
0000000000103868	mov	w1, #0x4d8
000000000010386c	bl	__ZN10StructName14GetErrorStringEi
0000000000103870	ldrb	w8, [sp, #0x2f]
0000000000103874	sxtb	w9, w8
0000000000103878	ldp	x10, x11, [sp, #0x18]
000000000010387c	cmp	w9, #0x0
0000000000103880	csel	x1, x10, x20, lt
0000000000103884	csel	x2, x11, x8, lt
0000000000103888	add	x0, sp, #0x60
000000000010388c	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
0000000000103890	ldr	q0, [x0]
0000000000103894	ldr	x8, [x0, #0x10]
0000000000103898	str	x8, [sp, #0x40]
000000000010389c	str	q0, [sp, #0x30]
00000000001038a0	stp	xzr, xzr, [x0, #0x8]
00000000001038a4	str	xzr, [x0]
00000000001038a8	adrp	x1, 2070 ; 0x919000
00000000001038ac	add	x1, x1, #0x95a ; literal pool for: "\" in GetName()"
00000000001038b0	mov	x20, sp
00000000001038b4	mov	x0, sp
00000000001038b8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001038bc	ldrb	w8, [sp, #0x17]
00000000001038c0	sxtb	w9, w8
00000000001038c4	ldp	x10, x11, [sp]
00000000001038c8	cmp	w9, #0x0
00000000001038cc	csel	x1, x10, x20, lt
00000000001038d0	csel	x2, x11, x8, lt
00000000001038d4	add	x0, sp, #0x30
00000000001038d8	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000001038dc	ldp	x20, x8, [x0]
00000000001038e0	str	x8, [sp, #0x80]
00000000001038e4	ldur	x8, [x0, #0xf]
00000000001038e8	stur	x8, [x22, #0x7]
00000000001038ec	ldrb	w21, [x0, #0x17]
00000000001038f0	stp	xzr, xzr, [x0, #0x8]
00000000001038f4	str	xzr, [x0]
00000000001038f8	ldrsb	w8, [x19, #0x17]
00000000001038fc	tbz	w8, #0x1f, 0x103908
0000000000103900	ldr	x0, [x19]
0000000000103904	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000103908	ldr	x8, [sp, #0x80]
000000000010390c	stp	x20, x8, [x19]
0000000000103910	ldur	x8, [x22, #0x7]
0000000000103914	stur	x8, [x19, #0xf]
0000000000103918	strb	w21, [x19, #0x17]
000000000010391c	ldrsb	w8, [sp, #0x17]
0000000000103920	tbz	w8, #0x1f, 0x10392c
0000000000103924	ldr	x0, [sp]
0000000000103928	bl	0x889280 ; symbol stub for: __ZdlPv
```

### `ccSerializeMolecule(ccMolecule&, csBinaryStream&)`

- **符号原名**：`__Z19ccSerializeMoleculeR10ccMoleculeR14csBinaryStream` (530 行, 来自 `CoreChemistry`)

```asm
00000000003ea74c	sub	sp, sp, #0x160
00000000003ea750	stp	x28, x27, [sp, #0x100]
00000000003ea754	stp	x26, x25, [sp, #0x110]
00000000003ea758	stp	x24, x23, [sp, #0x120]
00000000003ea75c	stp	x22, x21, [sp, #0x130]
00000000003ea760	stp	x20, x19, [sp, #0x140]
00000000003ea764	stp	x29, x30, [sp, #0x150]
00000000003ea768	add	x29, sp, #0x150
00000000003ea76c	mov	x19, x1
00000000003ea770	mov	x20, x0
00000000003ea774	adrp	x1, 1342 ; 0x928000
00000000003ea778	add	x1, x1, #0x94d ; literal pool for: "ccMolecule"
00000000003ea77c	add	x0, sp, #0x8
00000000003ea780	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003ea784	add	x1, sp, #0x8
00000000003ea788	mov	x0, x19
00000000003ea78c	mov	w2, #0x2
00000000003ea790	bl	__ZN14csBinaryStream24ReadOrWriteFormatVersionERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEi
00000000003ea794	ldrsb	w8, [sp, #0x1f]
00000000003ea798	tbz	w8, #0x1f, 0x3ea7a4
00000000003ea79c	ldr	x0, [sp, #0x8]
00000000003ea7a0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003ea7a4	ldr	x8, [x20]
00000000003ea7a8	ldrb	w9, [x19, #0x10]
00000000003ea7ac	tbnz	w9, #0x0, 0x3ea96c
00000000003ea7b0	ldr	x8, [x8, #0x130]
00000000003ea7b4	mov	x0, x20
00000000003ea7b8	blr	x8
00000000003ea7bc	mov	x21, x0
00000000003ea7c0	ldr	x8, [x20]
00000000003ea7c4	ldr	x8, [x8, #0x138]
00000000003ea7c8	mov	x0, x20
00000000003ea7cc	blr	x8
00000000003ea7d0	mov	x22, x0
00000000003ea7d4	strh	w21, [sp, #0x8]
00000000003ea7d8	ldr	x8, [x19]
00000000003ea7dc	ldr	x8, [x8, #0x20]
00000000003ea7e0	add	x1, sp, #0x8
00000000003ea7e4	mov	x0, x19
00000000003ea7e8	mov	w2, #0x2
00000000003ea7ec	blr	x8
00000000003ea7f0	strh	w22, [sp, #0x8]
00000000003ea7f4	ldr	x8, [x19]
00000000003ea7f8	ldr	x8, [x8, #0x20]
00000000003ea7fc	add	x1, sp, #0x8
00000000003ea800	mov	x0, x19
00000000003ea804	mov	w2, #0x2
00000000003ea808	blr	x8
00000000003ea80c	ldr	w8, [x20, #0x30]
00000000003ea810	str	w8, [sp, #0x8]
00000000003ea814	ldr	x8, [x19]
00000000003ea818	ldr	x8, [x8, #0x20]
00000000003ea81c	add	x1, sp, #0x8
00000000003ea820	mov	x0, x19
00000000003ea824	mov	w2, #0x4
00000000003ea828	blr	x8
00000000003ea82c	add	x1, x20, #0x18
00000000003ea830	mov	x0, x19
00000000003ea834	bl	__ZN14csBinaryStreamlsERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000003ea838	ldr	x8, [x20]
00000000003ea83c	ldr	x8, [x8, #0x130]
00000000003ea840	mov	x0, x20
00000000003ea844	blr	x8
00000000003ea848	cmp	w0, #0x1
00000000003ea84c	b.lt	0x3ea8d0
00000000003ea850	mov	w21, #0x0
00000000003ea854	ldr	x8, [x20]
00000000003ea858	ldr	x8, [x8, #0x190]
00000000003ea85c	mov	x0, x20
00000000003ea860	mov	x1, x21
00000000003ea864	blr	x8
00000000003ea868	ldr	x8, [x0]
00000000003ea86c	ldr	x8, [x8, #0x18]
00000000003ea870	blr	x8
00000000003ea874	tst	w0, #0xff
00000000003ea878	b.eq	0x3eae3c
00000000003ea87c	strb	w0, [sp, #0x8]
00000000003ea880	ldr	x8, [x19]
00000000003ea884	ldr	x8, [x8, #0x20]
00000000003ea888	add	x1, sp, #0x8
00000000003ea88c	mov	x0, x19
00000000003ea890	mov	w2, #0x1
00000000003ea894	blr	x8
00000000003ea898	ldr	x8, [x20]
00000000003ea89c	ldr	x8, [x8, #0x190]
00000000003ea8a0	mov	x0, x20
00000000003ea8a4	mov	x1, x21
00000000003ea8a8	blr	x8
00000000003ea8ac	mov	x1, x19
00000000003ea8b0	bl	__Z20ccSerializeAtom_BaseR6ccAtomR14csBinaryStream
00000000003ea8b4	add	w21, w21, #0x1
00000000003ea8b8	ldr	x8, [x20]
00000000003ea8bc	ldr	x8, [x8, #0x130]
00000000003ea8c0	mov	x0, x20
00000000003ea8c4	blr	x8
00000000003ea8c8	cmp	w21, w0
00000000003ea8cc	b.lt	0x3ea854
00000000003ea8d0	ldr	x8, [x20]
00000000003ea8d4	ldr	x8, [x8, #0x138]
00000000003ea8d8	mov	x0, x20
00000000003ea8dc	blr	x8
00000000003ea8e0	cmp	w0, #0x1
00000000003ea8e4	b.lt	0x3ead20
00000000003ea8e8	mov	w21, #0x0
00000000003ea8ec	ldr	x8, [x20]
00000000003ea8f0	ldr	x8, [x8, #0x1a0]
00000000003ea8f4	mov	x0, x20
00000000003ea8f8	mov	x1, x21
00000000003ea8fc	blr	x8
00000000003ea900	ldr	x8, [x0]
00000000003ea904	ldr	x8, [x8, #0x18]
00000000003ea908	blr	x8
00000000003ea90c	tst	w0, #0xff
00000000003ea910	b.eq	0x3eae9c
00000000003ea914	strb	w0, [sp, #0x8]
00000000003ea918	ldr	x8, [x19]
00000000003ea91c	ldr	x8, [x8, #0x20]
00000000003ea920	add	x1, sp, #0x8
00000000003ea924	mov	x0, x19
00000000003ea928	mov	w2, #0x1
00000000003ea92c	blr	x8
00000000003ea930	ldr	x8, [x20]
00000000003ea934	ldr	x8, [x8, #0x1a0]
00000000003ea938	mov	x0, x20
00000000003ea93c	mov	x1, x21
00000000003ea940	blr	x8
00000000003ea944	mov	x1, x19
00000000003ea948	bl	__Z20ccSerializeBond_BaseR6ccBondR14csBinaryStream
00000000003ea94c	add	w21, w21, #0x1
00000000003ea950	ldr	x8, [x20]
00000000003ea954	ldr	x8, [x8, #0x138]
00000000003ea958	mov	x0, x20
00000000003ea95c	blr	x8
00000000003ea960	cmp	w21, w0
00000000003ea964	b.lt	0x3ea8ec
00000000003ea968	b	0x3ead20
00000000003ea96c	ldr	x8, [x8, #0x140]
00000000003ea970	mov	x0, x20
00000000003ea974	blr	x8
00000000003ea978	sub	x0, x29, #0x60
00000000003ea97c	bl	__ZN10ccMolFlagsC1Ev
00000000003ea980	stp	xzr, xzr, [x29, #-0x78]
00000000003ea984	stur	xzr, [x29, #-0x68]
00000000003ea988	ldr	x8, [x19]
00000000003ea98c	ldr	x8, [x8, #0x30]
00000000003ea990	add	x1, sp, #0x8
00000000003ea994	mov	x0, x19
00000000003ea998	mov	w2, #0x2
00000000003ea99c	blr	x8
00000000003ea9a0	ldrh	w22, [sp, #0x8]
00000000003ea9a4	ldr	x8, [x19]
00000000003ea9a8	ldr	x8, [x8, #0x30]
00000000003ea9ac	add	x1, sp, #0x8
00000000003ea9b0	mov	x0, x19
00000000003ea9b4	mov	w2, #0x2
00000000003ea9b8	blr	x8
00000000003ea9bc	ldrh	w21, [sp, #0x8]
00000000003ea9c0	ldr	x8, [x19]
00000000003ea9c4	ldr	x8, [x8, #0x30]
00000000003ea9c8	add	x1, sp, #0x8
00000000003ea9cc	mov	x0, x19
00000000003ea9d0	mov	w2, #0x4
00000000003ea9d4	blr	x8
00000000003ea9d8	ldr	w8, [sp, #0x8]
00000000003ea9dc	stur	w8, [x29, #-0x60]
00000000003ea9e0	sub	x1, x29, #0x78
00000000003ea9e4	mov	x0, x19
00000000003ea9e8	bl	__ZN14csBinaryStreamrsERNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000003ea9ec	mov	x0, x20
00000000003ea9f0	mov	x1, x22
00000000003ea9f4	bl	__ZN10ccMolecule15SetAtomListSizeEi
00000000003ea9f8	mov	x0, x20
00000000003ea9fc	mov	x1, x21
00000000003eaa00	bl	__ZN10ccMolecule15SetBondListSizeEi
00000000003eaa04	ldur	w8, [x29, #-0x60]
00000000003eaa08	str	w8, [x20, #0x30]
00000000003eaa0c	add	x0, x20, #0x18
00000000003eaa10	sub	x1, x29, #0x78
00000000003eaa14	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000003eaa18	cbz	w22, 0x3eabcc
00000000003eaa1c	mov	x27, #0x0
00000000003eaa20	ubfiz	x28, x22, #3, #32
00000000003eaa24	adrp	x23, 1466 ; 0x9a4000
00000000003eaa28	ldr	x23, [x23, #0x9c8] ; literal pool symbol address: __ZTISt13runtime_error
00000000003eaa2c	adrp	x24, 1466 ; 0x9a4000
00000000003eaa30	ldr	x24, [x24, #0x460] ; literal pool symbol address: __ZNSt13runtime_errorD1Ev
00000000003eaa34	adrp	x25, 1547 ; 0x9f5000
00000000003eaa38	add	x25, x25, #0xca0
00000000003eaa3c	adrp	x22, 1403 ; 0x965000
00000000003eaa40	add	x22, x22, #0xd0d
00000000003eaa44	ldr	x8, [x19]
00000000003eaa48	ldr	x8, [x8, #0x30]
00000000003eaa4c	sub	x1, x29, #0x79
00000000003eaa50	mov	x0, x19
00000000003eaa54	mov	w2, #0x1
00000000003eaa58	blr	x8
00000000003eaa5c	ldurb	w0, [x29, #-0x79]
00000000003eaa60	sub	w8, w0, #0x1
00000000003eaa64	cmp	w8, #0xa
00000000003eaa68	b.hi	0x3eaafc
00000000003eaa6c	adr	x9, #16
00000000003eaa70	ldrb	w10, [x22, x8]
00000000003eaa74	add	x9, x9, x10, lsl #2
00000000003eaa78	br	x9
00000000003eaa7c	movi	d0, #0000000000000000
00000000003eaa80	movi	d1, #0000000000000000
00000000003eaa84	movi	d2, #0000000000000000
00000000003eaa88	mov	w0, #0x6
00000000003eaa8c	bl	__ZN10ccMolecule8MakeAtomEiddd
00000000003eaa90	b	0x3eaad0
00000000003eaa94	mov	w0, #0xb8
00000000003eaa98	bl	0x889298 ; symbol stub for: __Znwm
00000000003eaa9c	mov	x26, x0
00000000003eaaa0	bl	__ZN15ccVarAttachAtomC1Ev
00000000003eaaa4	b	0x3eaad8
00000000003eaaa8	mov	w0, #0x198
00000000003eaaac	bl	0x889298 ; symbol stub for: __Znwm
00000000003eaab0	mov	x26, x0
00000000003eaab4	bl	__ZN11ccSuperatomC1Ev
00000000003eaab8	b	0x3eaad8
00000000003eaabc	mov	x0, x25
00000000003eaac0	bl	__ZN10ccMolecule13MakeDelocAtomERK5ccSet
00000000003eaac4	b	0x3eaad0
00000000003eaac8	mov	w0, #0x6
00000000003eaacc	bl	__ZN10ccMolecule13MakeQueryAtomEi
00000000003eaad0	mov	x26, x0
00000000003eaad4	cbz	x0, 0x3eaaec
00000000003eaad8	mov	x0, x26
00000000003eaadc	mov	x1, x19
00000000003eaae0	bl	__Z20ccSerializeAtom_BaseR6ccAtomR14csBinaryStream
00000000003eaae4	ldr	x8, [x20, #0xe0]
00000000003eaae8	str	x26, [x8, x27]
00000000003eaaec	add	x27, x27, #0x8
00000000003eaaf0	cmp	x28, x27
00000000003eaaf4	b.ne	0x3eaa44
00000000003eaaf8	b	0x3eabcc
00000000003eaafc	sub	x8, x29, #0x98
00000000003eab00	mov	x1, #0x0
00000000003eab04	bl	__ZN2cs8NumToStrEiPKc
00000000003eab08	mov	w0, #0x10
00000000003eab0c	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
00000000003eab10	str	x0, [sp]
00000000003eab14	add	x8, sp, #0x8
00000000003eab18	sub	x1, x29, #0x98
00000000003eab1c	adrp	x0, 1342 ; 0x928000
00000000003eab20	add	x0, x0, #0x958 ; literal pool for: "Bad mol format (unknown type) "
00000000003eab24	bl	0x8891e4 ; symbol stub for: __ZNSt3__1plIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_12basic_stringIT_T0_T1_EEPKS6_RKS9_
00000000003eab28	mov	w22, #0x1
00000000003eab2c	add	x1, sp, #0x8
00000000003eab30	ldr	x0, [sp]
```

### `GetDoubleBondsMaxCount(ccMolecule const&, ccSet const&, ccSet const&, ccSet const&, ccSet const&, ccSet const&, ccSet const*)`

- **符号原名**：`__Z22GetDoubleBondsMaxCountRK10ccMoleculeRK5ccSetS4_S4_S4_S4_PS3_` (522 行, 来自 `CoreChemistry`)

```asm
0000000000480d90	stp	x28, x27, [sp, #-0x60]!
0000000000480d94	stp	x26, x25, [sp, #0x10]
0000000000480d98	stp	x24, x23, [sp, #0x20]
0000000000480d9c	stp	x22, x21, [sp, #0x30]
0000000000480da0	stp	x20, x19, [sp, #0x40]
0000000000480da4	stp	x29, x30, [sp, #0x50]
0000000000480da8	add	x29, sp, #0x50
0000000000480dac	sub	sp, sp, #0x520
0000000000480db0	str	x4, [sp, #0x18]
0000000000480db4	str	x1, [sp, #0x8]
0000000000480db8	ldr	w8, [x1, #0x50]
0000000000480dbc	cmn	w8, #0x1
0000000000480dc0	b.eq	0x481400
0000000000480dc4	mov	x23, x6
0000000000480dc8	mov	x20, x5
0000000000480dcc	mov	x24, x2
0000000000480dd0	mov	x19, x0
0000000000480dd4	sub	x0, x29, #0xb0
0000000000480dd8	mov	w1, #-0x1
0000000000480ddc	bl	__ZN5ccSetC1Ei
0000000000480de0	cbz	x23, 0x480df0
0000000000480de4	sub	x0, x29, #0xb0
0000000000480de8	mov	x1, x23
0000000000480dec	bl	__ZN5ccSetaSERKS_
0000000000480df0	mov	x0, x19
0000000000480df4	mov	w1, #0x0
0000000000480df8	bl	__ZNK10ccMolecule11GetRingInfoEN10ccRingInfo14PerceptionTypeE
0000000000480dfc	str	x0, [sp, #0x10]
0000000000480e00	add	x0, sp, #0x468
0000000000480e04	mov	w1, #-0x1
0000000000480e08	bl	__ZN5ccSetC1Ei
0000000000480e0c	add	x0, sp, #0x410
0000000000480e10	mov	x1, x24
0000000000480e14	bl	__ZN5ccSetC1ERKS_
0000000000480e18	add	x0, sp, #0x3b8
0000000000480e1c	mov	w1, #-0x1
0000000000480e20	bl	__ZN5ccSetC1Ei
0000000000480e24	add	x0, sp, #0x360
0000000000480e28	mov	w1, #-0x1
0000000000480e2c	bl	__ZN5ccSetC1Ei
0000000000480e30	ldr	x8, [x19]
0000000000480e34	ldr	x8, [x8, #0x138]
0000000000480e38	mov	x0, x19
0000000000480e3c	blr	x8
0000000000480e40	mov	x1, x0
0000000000480e44	add	x0, sp, #0x308
0000000000480e48	bl	__ZN5ccSetC1Ei
0000000000480e4c	ldr	x8, [x19]
0000000000480e50	ldr	x8, [x8, #0x130]
0000000000480e54	mov	x0, x19
0000000000480e58	blr	x8
0000000000480e5c	mov	x1, x0
0000000000480e60	add	x0, sp, #0x2b0
0000000000480e64	bl	__ZN5ccSetC1Ei
0000000000480e68	ldr	x8, [x19]
0000000000480e6c	ldr	x8, [x8, #0x130]
0000000000480e70	mov	x0, x19
0000000000480e74	blr	x8
0000000000480e78	mov	x1, x0
0000000000480e7c	add	x0, sp, #0x258
0000000000480e80	bl	__ZN5ccSetC1Ei
0000000000480e84	add	x8, sp, #0x240
0000000000480e88	str	xzr, [sp, #0x250]
0000000000480e8c	add	x8, x8, #0x8
0000000000480e90	str	xzr, [sp, #0x248]
0000000000480e94	str	x8, [sp, #0x240]
0000000000480e98	ldr	x0, [sp, #0x8]
0000000000480e9c	mov	w1, #-0x1
0000000000480ea0	bl	__ZNK5ccSet7NextMemEi
0000000000480ea4	mov	x28, x0
0000000000480ea8	mov	w22, #0x1
0000000000480eac	mov	x23, #0x100
0000000000480eb0	movk	x23, #0x1, lsl #16
0000000000480eb4	movk	x23, #0x4, lsl #32
0000000000480eb8	movk	x23, #0x10, lsl #48
0000000000480ebc	cmn	w28, #0x1
0000000000480ec0	b.eq	0x48126c
0000000000480ec4	ldr	x8, [sp, #0x10]
0000000000480ec8	ldr	x8, [x8, #0x420]
0000000000480ecc	ldr	x0, [x8, w28, sxtw #3]
0000000000480ed0	add	x8, sp, #0x1e8
0000000000480ed4	add	x1, sp, #0x3b8
0000000000480ed8	bl	__ZNK5ccSetmiERKS_
0000000000480edc	add	x0, sp, #0x3b8
0000000000480ee0	add	x1, sp, #0x1e8
0000000000480ee4	bl	__ZN5ccSetpLERKS_
0000000000480ee8	sxtw	x8, w28
0000000000480eec	ldr	x9, [sp, #0x10]
0000000000480ef0	ldr	x9, [x9, #0x420]
0000000000480ef4	ldr	x8, [x9, x8, lsl #3]
0000000000480ef8	add	x0, x8, #0x58
0000000000480efc	add	x8, sp, #0x190
0000000000480f00	add	x1, sp, #0x410
0000000000480f04	bl	__ZNK5ccSetanERKS_
0000000000480f08	add	x0, sp, #0x190
0000000000480f0c	add	x1, sp, #0x468
0000000000480f10	bl	__ZN5ccSetmIERKS_
0000000000480f14	add	x0, sp, #0x1e8
0000000000480f18	mov	w1, #-0x1
0000000000480f1c	bl	__ZNK5ccSet7NextMemEi
0000000000480f20	mov	x1, x0
0000000000480f24	str	w1, [sp, #0x188]
0000000000480f28	cmn	w1, #0x1
0000000000480f2c	b.eq	0x48123c
0000000000480f30	ldr	x8, [x19]
0000000000480f34	ldr	x8, [x8, #0x198]
0000000000480f38	mov	x0, x19
0000000000480f3c	blr	x8
0000000000480f40	ldr	w8, [x0, #0x14]
0000000000480f44	str	w8, [sp, #0x184]
0000000000480f48	ldr	w1, [sp, #0x188]
0000000000480f4c	ldr	x8, [x19]
0000000000480f50	ldr	x8, [x8, #0x198]
0000000000480f54	mov	x0, x19
0000000000480f58	blr	x8
0000000000480f5c	ldr	w24, [x0, #0x30]
0000000000480f60	ldr	w1, [sp, #0x188]
0000000000480f64	sub	x0, x29, #0xb0
0000000000480f68	bl	__ZNK5ccSet5IsMemEi
0000000000480f6c	mov	x26, x0
0000000000480f70	cmp	w0, #0x0
0000000000480f74	csel	w8, wzr, w24, ne
0000000000480f78	ldr	w9, [sp, #0x184]
0000000000480f7c	sub	w8, w9, w8
0000000000480f80	str	w8, [sp, #0x128]
0000000000480f84	add	x0, sp, #0x128
0000000000480f88	bl	__Z34GetHeteroatomStandardBondingNumberRKi
0000000000480f8c	mov	x27, x0
0000000000480f90	add	x8, sp, #0xd0
0000000000480f94	add	x1, sp, #0x188
0000000000480f98	mov	x0, x19
0000000000480f9c	bl	__Z10ccAlpha_ABRK10ccMoleculeRKi
0000000000480fa0	add	x8, sp, #0x128
0000000000480fa4	add	x0, sp, #0xd0
0000000000480fa8	mov	x1, x20
0000000000480fac	bl	__ZNK5ccSetanERKS_
0000000000480fb0	add	x0, sp, #0xd0
0000000000480fb4	bl	__ZN5ccSetD1Ev
0000000000480fb8	add	x8, sp, #0xd0
0000000000480fbc	add	x0, sp, #0x128
0000000000480fc0	add	x1, sp, #0x410
0000000000480fc4	bl	__ZNK5ccSetanERKS_
0000000000480fc8	ldr	w25, [sp, #0x124]
0000000000480fcc	tbz	w25, #0x1f, 0x480fe0
0000000000480fd0	add	x0, sp, #0xd0
0000000000480fd4	bl	__ZNK5ccSet14CountTotalBitsEv
0000000000480fd8	mov	x25, x0
0000000000480fdc	str	w0, [sp, #0x124]
0000000000480fe0	add	x0, sp, #0xd0
0000000000480fe4	add	x1, sp, #0x128
0000000000480fe8	bl	__ZNK5ccSeteqERKS_
0000000000480fec	mov	x21, x28
0000000000480ff0	tbz	w0, #0x0, 0x481004
0000000000480ff4	cbz	w26, 0x48108c
0000000000480ff8	add	x0, sp, #0x184
0000000000480ffc	bl	__Z34GetHeteroatomStandardBondingNumberRKi
0000000000481000	b	0x481098
0000000000481004	add	x8, sp, #0x78
0000000000481008	add	x0, sp, #0x128
000000000048100c	add	x1, sp, #0xd0
0000000000481010	bl	__ZNK5ccSetmiERKS_
0000000000481014	add	x8, sp, #0x20
0000000000481018	add	x0, sp, #0x128
000000000048101c	add	x1, sp, #0xd0
0000000000481020	bl	__ZNK5ccSetmiERKS_
0000000000481024	add	x0, sp, #0x78
0000000000481028	mov	w1, #-0x1
000000000048102c	bl	__ZNK5ccSet7NextMemEi
0000000000481030	mov	x28, x0
0000000000481034	add	x0, sp, #0x20
0000000000481038	bl	__ZN5ccSetD1Ev
000000000048103c	add	x0, sp, #0x78
0000000000481040	bl	__ZN5ccSetD1Ev
0000000000481044	cmn	w28, #0x1
0000000000481048	b.eq	0x480ff4
000000000048104c	ldr	x8, [x19]
0000000000481050	ldr	x8, [x8, #0x1a8]
0000000000481054	mov	x0, x19
0000000000481058	mov	x1, x28
000000000048105c	blr	x8
0000000000481060	ldr	w24, [x0, #0x1c]
0000000000481064	add	x8, sp, #0x78
0000000000481068	add	x0, sp, #0x128
000000000048106c	add	x1, sp, #0xd0
0000000000481070	bl	__ZNK5ccSetmiERKS_
0000000000481074	add	x0, sp, #0x78
0000000000481078	mov	x1, x28
000000000048107c	bl	__ZNK5ccSet7NextMemEi
0000000000481080	mov	x28, x0
0000000000481084	add	w25, w24, w25
0000000000481088	b	0x48103c
000000000048108c	add	x1, sp, #0x188
0000000000481090	mov	x0, x19
0000000000481094	bl	__Z9ccValenceRK10ccMoleculeRKi
0000000000481098	mov	x26, x0
000000000048109c	mov	x28, x21
00000000004810a0	cmp	w27, w0
00000000004810a4	b.ge	0x4811bc
00000000004810a8	bl	__Z11csGetPTablev
00000000004810ac	ldr	w8, [sp, #0x184]
00000000004810b0	cmp	w8, #0x34
00000000004810b4	b.hi	0x4810c4
00000000004810b8	lsl	x9, x22, x8
00000000004810bc	tst	x9, x23
00000000004810c0	b.ne	0x4810f8
00000000004810c4	cmp	w8, #0x54
00000000004810c8	b.eq	0x4810f8
00000000004810cc	bl	__Z11csGetPTablev
00000000004810d0	mov	w27, #0x0
00000000004810d4	ldr	w8, [sp, #0x184]
00000000004810d8	cmp	w8, #0x33
00000000004810dc	b.hi	0x4811e4
00000000004810e0	lsl	x8, x22, x8
00000000004810e4	mov	x9, #0x8000
00000000004810e8	movk	x9, #0x2, lsl #32
00000000004810ec	movk	x9, #0x8, lsl #48
00000000004810f0	tst	x8, x9
00000000004810f4	b.eq	0x4811e4
00000000004810f8	add	x8, sp, #0x78
00000000004810fc	add	x1, sp, #0x188
0000000000481100	mov	x0, x19
0000000000481104	bl	__Z10ccAlpha_AARK10ccMoleculeRKi
0000000000481108	add	x8, sp, #0x20
000000000048110c	add	x0, sp, #0x78
0000000000481110	ldr	x1, [sp, #0x18]
0000000000481114	bl	__ZNK5ccSetmiERKS_
0000000000481118	add	x0, sp, #0x20
000000000048111c	mov	w1, #-0x1
0000000000481120	bl	__ZNK5ccSet7NextMemEi
0000000000481124	mov	x27, x0
0000000000481128	mov	w28, #0x0
000000000048112c	cmn	w27, #0x1
0000000000481130	b.eq	0x4811c4
0000000000481134	bl	__Z11csGetPTablev
0000000000481138	ldr	x8, [x19]
000000000048113c	ldr	x8, [x8, #0x198]
0000000000481140	mov	x0, x19
0000000000481144	mov	x1, x27
0000000000481148	blr	x8
000000000048114c	ldr	w8, [x0, #0x14]
0000000000481150	cmp	w8, #0x34
0000000000481154	lsl	x9, x22, x8
0000000000481158	and	x9, x9, x23
000000000048115c	ccmp	x9, #0x0, #0x4, ls
0000000000481160	b.eq	0x4811a0
0000000000481164	ldr	w1, [sp, #0x188]
0000000000481168	mov	x0, x19
000000000048116c	mov	x2, x27
0000000000481170	bl	__Z10ccFindBondRK10ccMoleculeii
0000000000481174	mov	x1, x0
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

### `Normalize_CleaveIntoSalts_PairShouldBeCleaved(ccMolecule const&, ccNormalizationInfo const&, int, int, bool)`

- **符号原名**：`__ZL45Normalize_CleaveIntoSalts_PairShouldBeCleavedRK10ccMoleculeRK19ccNormalizationInfoiib` (489 行, 来自 `CoreChemistry`)

```asm
0000000000502f18	sub	sp, sp, #0xe0
0000000000502f1c	stp	x28, x27, [sp, #0x80]
0000000000502f20	stp	x26, x25, [sp, #0x90]
0000000000502f24	stp	x24, x23, [sp, #0xa0]
0000000000502f28	stp	x22, x21, [sp, #0xb0]
0000000000502f2c	stp	x20, x19, [sp, #0xc0]
0000000000502f30	stp	x29, x30, [sp, #0xd0]
0000000000502f34	add	x29, sp, #0xd0
0000000000502f38	mov	x21, x2
0000000000502f3c	mov	x22, x1
0000000000502f40	mov	x23, x0
0000000000502f44	ldr	x8, [x0]
0000000000502f48	ldr	x8, [x8, #0x198]
0000000000502f4c	blr	x8
0000000000502f50	mov	x24, x0
0000000000502f54	ldr	x8, [x23]
0000000000502f58	ldr	x8, [x8, #0x198]
0000000000502f5c	mov	x0, x23
0000000000502f60	mov	x1, x21
0000000000502f64	blr	x8
0000000000502f68	ldr	w28, [x0, #0x30]
0000000000502f6c	cmp	w28, #0xffd
0000000000502f70	b.gt	0x5035a0
0000000000502f74	mov	x25, x0
0000000000502f78	ldr	w27, [x24, #0x30]
0000000000502f7c	ldr	w20, [x0, #0x14]
0000000000502f80	ldr	w26, [x24, #0x14]
0000000000502f84	cmp	w20, #0xde
0000000000502f88	b.eq	0x502fc8
0000000000502f8c	cmp	w20, #0xdd
0000000000502f90	b.ne	0x502fcc
0000000000502f94	ldr	x8, [x25]
0000000000502f98	ldr	x8, [x8, #0x28]
0000000000502f9c	mov	x0, x25
0000000000502fa0	blr	x8
0000000000502fa4	cbz	w0, 0x502fcc
0000000000502fa8	bl	__Z6ccGlobv
0000000000502fac	add	x0, x0, #0x68
0000000000502fb0	add	x1, x25, #0x78
0000000000502fb4	bl	__ZNK5ccSet10IntersectsERKS_
0000000000502fb8	mov	w8, #0x11
0000000000502fbc	cmp	w0, #0x0
0000000000502fc0	csel	w20, w8, w20, ne
0000000000502fc4	b	0x502fcc
0000000000502fc8	mov	w20, #0x11
0000000000502fcc	mov	x0, x26
0000000000502fd0	bl	__ZN2cs15csPeriodicTable13IsAlkaliMetalEi
0000000000502fd4	tbz	w0, #0x0, 0x502fe0
0000000000502fd8	mov	w25, #0x1
0000000000502fdc	b	0x502fec
0000000000502fe0	mov	x0, x26
0000000000502fe4	bl	__ZN2cs15csPeriodicTable20IsAlkalineEarthMetalEi
0000000000502fe8	mov	x25, x0
0000000000502fec	mov	w19, w20
0000000000502ff0	cmp	w20, #0x34
0000000000502ff4	b.hi	0x503018
0000000000502ff8	mov	w8, #0x1
0000000000502ffc	lsl	x8, x8, x19
0000000000503000	mov	x9, #0x100
0000000000503004	movk	x9, #0x1, lsl #16
0000000000503008	movk	x9, #0x4, lsl #32
000000000050300c	movk	x9, #0x10, lsl #48
0000000000503010	tst	x8, x9
0000000000503014	b.ne	0x503078
0000000000503018	cmp	w20, #0x54
000000000050301c	b.eq	0x503078
0000000000503020	mov	x0, x23
0000000000503024	bl	__ZNK10ccMolecule12GetAlphaSetsEv
0000000000503028	add	x0, x0, #0x38
000000000050302c	mov	x1, x22
0000000000503030	bl	__ZNK10ccSetArrayixEi
0000000000503034	str	x24, [sp, #0x20]
0000000000503038	mov	x24, x22
000000000050303c	mov	x22, x26
0000000000503040	mov	x26, x19
0000000000503044	mov	x19, x25
0000000000503048	mov	x25, x0
000000000050304c	mov	x0, x23
0000000000503050	bl	__ZNK10ccMolecule5GetPDEv
0000000000503054	add	x1, x0, #0x3f0
0000000000503058	mov	x0, x25
000000000050305c	mov	x25, x19
0000000000503060	mov	x19, x26
0000000000503064	mov	x26, x22
0000000000503068	mov	x22, x24
000000000050306c	ldr	x24, [sp, #0x20]
0000000000503070	bl	__ZNK5ccSet10IntersectsERKS_
0000000000503074	tbnz	w0, #0x0, 0x5035a0
0000000000503078	cbz	w25, 0x5030e4
000000000050307c	cbz	w27, 0x503094
0000000000503080	cmp	w27, #0x1
0000000000503084	b.ne	0x5035a0
0000000000503088	mov	x0, x26
000000000050308c	bl	__ZN2cs15csPeriodicTable20IsAlkalineEarthMetalEi
0000000000503090	cbz	w0, 0x5035a0
0000000000503094	dup.4s	v0, w20
0000000000503098	adrp	x8, 1110 ; 0x959000
000000000050309c	ldr	q1, [x8, #0x420]
00000000005030a0	add.4s	v0, v0, v1
00000000005030a4	adrp	x8, 1110 ; 0x959000
00000000005030a8	ldr	q1, [x8, #0x430]
00000000005030ac	cmhi.4s	v0, v1, v0
00000000005030b0	xtn.4h	v0, v0
00000000005030b4	umaxv.4h	h0, v0
00000000005030b8	fmov	w8, s0
00000000005030bc	tbz	w8, #0x0, 0x5030e4
00000000005030c0	cmp	w26, #0x3
00000000005030c4	ccmp	w20, #0x1d, #0x0, eq
00000000005030c8	cset	w8, eq
00000000005030cc	cmp	w20, #0x35
00000000005030d0	mov	w9, #0x23
00000000005030d4	ccmp	w20, w9, #0x4, ne
00000000005030d8	ccmp	w26, #0xc, #0x0, eq
00000000005030dc	cset	w9, eq
00000000005030e0	b	0x503648
00000000005030e4	str	w25, [sp, #0x20]
00000000005030e8	mov	x0, x23
00000000005030ec	bl	__ZNK10ccMolecule14GetValenceInfoEv
00000000005030f0	mov	x25, x0
00000000005030f4	tbz	w28, #0x1f, 0x503108
00000000005030f8	ldr	x8, [x25, #0x48]
00000000005030fc	sbfiz	x9, x21, #2, #32
0000000000503100	ldrb	w8, [x8, x9]
0000000000503104	cbz	w8, 0x5035a0
0000000000503108	mov	x0, x23
000000000050310c	mov	w1, #0x20
0000000000503110	mov	w2, #0x10
0000000000503114	mov	w3, #0x0
0000000000503118	mov	x4, #0x0
000000000050311c	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
0000000000503120	mov	x27, x0
0000000000503124	mov	x0, x25
0000000000503128	bl	__ZNK5ccVal27AtomsWithNonStandardValenceEv
000000000050312c	mov	x1, x21
0000000000503130	bl	__ZNK5ccSet5IsMemEi
0000000000503134	cbz	w0, 0x50329c
0000000000503138	bl	__Z11csGetPTablev
000000000050313c	cmp	w20, #0x1
0000000000503140	b.lt	0x50329c
0000000000503144	ldp	x8, x9, [x0, #0x8]
0000000000503148	sub	x9, x9, x8
000000000050314c	lsr	x9, x9, #3
0000000000503150	mov	w10, #0xaf8b
0000000000503154	movk	w10, #0x8af8, lsl #16
0000000000503158	mul	w9, w9, w10
000000000050315c	cmp	w20, w9
0000000000503160	b.ge	0x50329c
0000000000503164	mov	w9, #0x118
0000000000503168	umaddl	x9, w20, w9, x8
000000000050316c	ldrsb	w9, [x9, #0x4f]
0000000000503170	tbnz	w9, #0x1f, 0x50317c
0000000000503174	and	x8, x9, #0xff
0000000000503178	b	0x503188
000000000050317c	mov	w9, #0x118
0000000000503180	madd	x8, x19, x9, x8
0000000000503184	ldr	x8, [x8, #0x40]
0000000000503188	cbz	x8, 0x50329c
000000000050318c	ldr	x8, [x25, #0x30]
0000000000503190	mov	x9, x25
0000000000503194	mov	x25, x19
0000000000503198	ldr	w19, [x8, w21, sxtw #2]
000000000050319c	str	x9, [sp, #0x8]
00000000005031a0	ldr	x8, [x9, #0x60]
00000000005031a4	str	x21, [sp, #0x18]
00000000005031a8	ldrb	w21, [x8, w21, sxtw]
00000000005031ac	bl	__Z11csGetPTablev
00000000005031b0	ldp	x9, x8, [x0, #0x8]
00000000005031b4	sub	x8, x8, x9
00000000005031b8	lsr	x8, x8, #3
00000000005031bc	mov	w10, #0xaf8b
00000000005031c0	movk	w10, #0x8af8, lsl #16
00000000005031c4	mul	w8, w8, w10
00000000005031c8	mov	w10, #0x118
00000000005031cc	str	x25, [sp, #0x10]
00000000005031d0	madd	x9, x25, x10, x9
00000000005031d4	cmp	w20, w8
00000000005031d8	csel	x0, x9, xzr, lt
00000000005031dc	sub	w1, w28, #0x1
00000000005031e0	bl	__ZNK2cs9csElement11GetValencesEi
00000000005031e4	mov	x28, x0
00000000005031e8	add	w8, w19, w21, lsr #4
00000000005031ec	sub	w25, w8, #0x1
00000000005031f0	mov	x1, x25
00000000005031f4	bl	__ZNK2cs13csValenceList12FindSmallestEi
00000000005031f8	ldr	w8, [x28, #0x18]
00000000005031fc	cmp	w0, w8
0000000000503200	csel	w8, w0, w8, gt
0000000000503204	cmp	w8, w25
0000000000503208	b.ne	0x5035a0
000000000050320c	cmp	w20, #0x34
0000000000503210	ldp	x19, x21, [sp, #0x10]
0000000000503214	ldr	x25, [sp, #0x8]
0000000000503218	b.hi	0x503258
000000000050321c	mov	w8, #0x1
0000000000503220	lsl	x8, x8, x19
0000000000503224	mov	x9, #0xc1c0
0000000000503228	movk	x9, #0x1, lsl #16
000000000050322c	movk	x9, #0x7, lsl #32
0000000000503230	movk	x9, #0x1c, lsl #48
0000000000503234	tst	x8, x9
0000000000503238	b.ne	0x5032c4
000000000050323c	mov	w8, #0x1
0000000000503240	lsl	x8, x8, x19
0000000000503244	mov	x9, #0x2020
0000000000503248	movk	x9, #0x8000, lsl #16
000000000050324c	movk	x9, #0x2, lsl #48
0000000000503250	tst	x8, x9
0000000000503254	b.ne	0x50326c
0000000000503258	sub	w8, w20, #0x52
000000000050325c	cmp	w8, #0x3
0000000000503260	b.lo	0x5032c4
0000000000503264	cmp	w20, #0x51
0000000000503268	b.ne	0x5035d0
000000000050326c	mov	x0, x27
0000000000503270	mov	x1, x22
0000000000503274	mov	x2, x21
0000000000503278	bl	__ZNK5ccAdj8FindBondEii
000000000050327c	mov	x1, x0
0000000000503280	ldr	x8, [x23]
0000000000503284	ldr	x8, [x8, #0x1a8]
0000000000503288	mov	x0, x23
000000000050328c	blr	x8
0000000000503290	ldr	w8, [x0, #0x1c]
0000000000503294	cmp	w8, #0x1
0000000000503298	b.eq	0x50369c
000000000050329c	cmp	w20, #0x34
00000000005032a0	b.hi	0x5035c4
00000000005032a4	mov	w8, #0x1
00000000005032a8	lsl	x8, x8, x19
00000000005032ac	mov	x9, #0xc1c0
00000000005032b0	movk	x9, #0x1, lsl #16
00000000005032b4	movk	x9, #0x7, lsl #32
00000000005032b8	movk	x9, #0x1c, lsl #48
00000000005032bc	tst	x8, x9
00000000005032c0	b.eq	0x5035c4
00000000005032c4	ldr	w8, [x24, #0x30]
00000000005032c8	tbnz	w8, #0x1f, 0x5032f0
00000000005032cc	ldr	w8, [sp, #0x20]
00000000005032d0	cbz	w8, 0x50346c
00000000005032d4	cmp	w20, #0x3
00000000005032d8	b.ne	0x503608
00000000005032dc	cmp	w26, #0x1d
00000000005032e0	b.ne	0x503608
00000000005032e4	mov	w8, #0x1
00000000005032e8	mov	w9, #0x0
00000000005032ec	b	0x50363c
00000000005032f0	stp	x25, x19, [sp, #0x8]
00000000005032f4	str	x21, [sp, #0x18]
00000000005032f8	str	x26, [sp]
00000000005032fc	add	x0, sp, #0x28
```

### `ConvertAcidsToAnions(ccMolecule&, ccSet const&)`

- **符号原名**：`__Z20ConvertAcidsToAnionsR10ccMoleculeRK5ccSet` (443 行, 来自 `CoreChemistry`)

```asm
000000000028f950	sub	sp, sp, #0x90
000000000028f954	stp	x28, x27, [sp, #0x30]
000000000028f958	stp	x26, x25, [sp, #0x40]
000000000028f95c	stp	x24, x23, [sp, #0x50]
000000000028f960	stp	x22, x21, [sp, #0x60]
000000000028f964	stp	x20, x19, [sp, #0x70]
000000000028f968	stp	x29, x30, [sp, #0x80]
000000000028f96c	add	x29, sp, #0x80
000000000028f970	mov	x20, x1
000000000028f974	mov	x19, x0
000000000028f978	mov	x0, x1
000000000028f97c	mov	w1, #-0x1
000000000028f980	bl	__ZNK5ccSet7NextMemEi
000000000028f984	cmn	w0, #0x1
000000000028f988	b.eq	0x28fadc
000000000028f98c	mov	x21, x0
000000000028f990	mov	w27, #0x0
000000000028f994	mov	w22, #0x0
000000000028f998	mov	w23, #0x1
000000000028f99c	mov	x24, #0x100
000000000028f9a0	movk	x24, #0x1, lsl #16
000000000028f9a4	movk	x24, #0x4, lsl #32
000000000028f9a8	movk	x24, #0x10, lsl #48
000000000028f9ac	mov	w25, #0x38
000000000028f9b0	ldr	x8, [x19]
000000000028f9b4	ldr	x8, [x8, #0x190]
000000000028f9b8	mov	x0, x19
000000000028f9bc	mov	x1, x21
000000000028f9c0	blr	x8
000000000028f9c4	ldr	w26, [x0, #0x30]
000000000028f9c8	tbz	w27, #0x0, 0x28f9d4
000000000028f9cc	mov	w27, #0x1
000000000028f9d0	b	0x28faa8
000000000028f9d4	bl	__Z11csGetPTablev
000000000028f9d8	ldr	x8, [x19]
000000000028f9dc	ldr	x8, [x8, #0x190]
000000000028f9e0	mov	x0, x19
000000000028f9e4	mov	x1, x21
000000000028f9e8	blr	x8
000000000028f9ec	ldr	w8, [x0, #0x14]
000000000028f9f0	cmp	w8, #0x34
000000000028f9f4	lsl	x9, x23, x8
000000000028f9f8	and	x9, x9, x24
000000000028f9fc	ccmp	x9, #0x0, #0x4, ls
000000000028fa00	b.ne	0x28fa0c
000000000028fa04	cmp	w8, #0x54
000000000028fa08	b.ne	0x28fa58
000000000028fa0c	mov	x0, x19
000000000028fa10	mov	w1, #0x20
000000000028fa14	mov	w2, #0x10
000000000028fa18	mov	w3, #0x0
000000000028fa1c	mov	x4, #0x0
000000000028fa20	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
000000000028fa24	mov	w27, #0x0
000000000028fa28	ldr	x8, [x0, #0x38]
000000000028fa2c	smull	x9, w21, w25
000000000028fa30	ldr	w8, [x8, x9]
000000000028fa34	cmp	w8, #0x1
000000000028fa38	b.ne	0x28faa8
000000000028fa3c	ldr	x8, [x19]
000000000028fa40	ldr	x8, [x8, #0x190]
000000000028fa44	mov	x0, x19
000000000028fa48	mov	x1, x21
000000000028fa4c	blr	x8
000000000028fa50	ldr	w8, [x0, #0x30]
000000000028fa54	tbnz	w8, #0x1f, 0x28fa60
000000000028fa58	mov	w27, #0x0
000000000028fa5c	b	0x28faa8
000000000028fa60	sxtw	x27, w21
000000000028fa64	mov	x0, x19
000000000028fa68	mov	w1, #0x20
000000000028fa6c	mov	w2, #0x10
000000000028fa70	mov	w3, #0x0
000000000028fa74	mov	x4, #0x0
000000000028fa78	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
000000000028fa7c	ldr	x8, [x0, #0x38]
000000000028fa80	smaddl	x8, w27, w25, x8
000000000028fa84	ldr	x8, [x8, #0x30]
000000000028fa88	ldr	w1, [x8]
000000000028fa8c	ldr	x8, [x19]
000000000028fa90	ldr	x8, [x8, #0x1a0]
000000000028fa94	mov	x0, x19
000000000028fa98	blr	x8
000000000028fa9c	ldr	w8, [x0, #0x1c]
000000000028faa0	cmp	w8, #0x1
000000000028faa4	cset	w27, eq
000000000028faa8	add	w22, w26, w22
000000000028faac	mov	x0, x20
000000000028fab0	mov	x1, x21
000000000028fab4	bl	__ZNK5ccSet7NextMemEi
000000000028fab8	mov	x21, x0
000000000028fabc	cmn	w0, #0x1
000000000028fac0	b.ne	0x28f9b0
000000000028fac4	cmp	w22, #0x0
000000000028fac8	cset	w8, lt
000000000028facc	and	w8, w27, w8
000000000028fad0	tbz	w8, #0x0, 0x28fadc
000000000028fad4	mov	w19, #0x0
000000000028fad8	b	0x28ffc8
000000000028fadc	add	x8, sp, #0x8
000000000028fae0	stp	xzr, xzr, [sp, #0x10]
000000000028fae4	add	x24, x8, #0x8
000000000028fae8	str	x24, [sp, #0x8]
000000000028faec	mov	x0, x20
000000000028faf0	mov	w1, #-0x1
000000000028faf4	bl	__ZNK5ccSet7NextMemEi
000000000028faf8	mov	x21, x0
000000000028fafc	mov	w25, #0x1
000000000028fb00	mov	x26, #0x100
000000000028fb04	movk	x26, #0x1, lsl #16
000000000028fb08	movk	x26, #0x4, lsl #32
000000000028fb0c	movk	x26, #0x10, lsl #48
000000000028fb10	mov	w27, #0x38
000000000028fb14	adrp	x22, 1813 ; 0x9a4000
000000000028fb18	ldr	x22, [x22, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000028fb1c	cmn	w21, #0x1
000000000028fb20	b.eq	0x28fe00
000000000028fb24	bl	__Z11csGetPTablev
000000000028fb28	ldr	x8, [x19]
000000000028fb2c	ldr	x8, [x8, #0x190]
000000000028fb30	mov	x0, x19
000000000028fb34	mov	x1, x21
000000000028fb38	blr	x8
000000000028fb3c	ldr	w8, [x0, #0x14]
000000000028fb40	cmp	w8, #0x34
000000000028fb44	lsl	x9, x25, x8
000000000028fb48	and	x9, x9, x26
000000000028fb4c	ccmp	x9, #0x0, #0x4, ls
000000000028fb50	b.ne	0x28fb5c
000000000028fb54	cmp	w8, #0x54
000000000028fb58	b.ne	0x28fc9c
000000000028fb5c	mov	x0, x19
000000000028fb60	mov	w1, #0x20
000000000028fb64	mov	w2, #0x10
000000000028fb68	mov	w3, #0x0
000000000028fb6c	mov	x4, #0x0
000000000028fb70	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
000000000028fb74	ldr	x8, [x0, #0x38]
000000000028fb78	smull	x9, w21, w27
000000000028fb7c	ldr	w8, [x8, x9]
000000000028fb80	cmp	w8, #0x1
000000000028fb84	b.ne	0x28fc9c
000000000028fb88	ldr	x8, [x19]
000000000028fb8c	ldr	x8, [x8, #0x190]
000000000028fb90	mov	x0, x19
000000000028fb94	mov	x1, x21
000000000028fb98	blr	x8
000000000028fb9c	ldr	w8, [x0, #0x30]
000000000028fba0	cbnz	w8, 0x28fc9c
000000000028fba4	mov	x0, x19
000000000028fba8	mov	w1, #0x20
000000000028fbac	mov	w2, #0x10
000000000028fbb0	mov	w3, #0x0
000000000028fbb4	mov	x4, #0x0
000000000028fbb8	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
000000000028fbbc	sxtw	x23, w21
000000000028fbc0	ldr	x8, [x0, #0x38]
000000000028fbc4	smaddl	x8, w23, w27, x8
000000000028fbc8	ldr	x8, [x8, #0x30]
000000000028fbcc	ldr	w1, [x8]
000000000028fbd0	ldr	x8, [x19]
000000000028fbd4	ldr	x8, [x8, #0x1a0]
000000000028fbd8	mov	x0, x19
000000000028fbdc	blr	x8
000000000028fbe0	ldr	w8, [x0, #0x1c]
000000000028fbe4	cmp	w8, #0x1
000000000028fbe8	b.ne	0x28fc9c
000000000028fbec	mov	x0, x19
000000000028fbf0	mov	w1, #0x20
000000000028fbf4	mov	w2, #0x10
000000000028fbf8	mov	w3, #0x0
000000000028fbfc	mov	x4, #0x0
000000000028fc00	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
000000000028fc04	ldr	x8, [x0, #0x38]
000000000028fc08	smaddl	x8, w23, w27, x8
000000000028fc0c	ldr	x8, [x8, #0x28]
000000000028fc10	ldrsw	x23, [x8]
000000000028fc14	mov	x0, x19
000000000028fc18	mov	w1, #0x0
000000000028fc1c	bl	__ZNK10ccMolecule11GetRingInfoEN10ccRingInfo14PerceptionTypeE
000000000028fc20	add	x0, x0, #0x468
000000000028fc24	mov	x1, x23
000000000028fc28	bl	__ZNK5ccSet5IsMemEi
000000000028fc2c	tbnz	w0, #0x0, 0x28fc9c
000000000028fc30	ldr	x8, [x19]
000000000028fc34	ldr	x8, [x8, #0x190]
000000000028fc38	mov	x0, x19
000000000028fc3c	mov	x1, x23
000000000028fc40	blr	x8
000000000028fc44	ldr	w8, [x0, #0x14]
000000000028fc48	str	w8, [sp, #0x4]
000000000028fc4c	cmp	w8, #0x33
000000000028fc50	lsl	x8, x25, x8
000000000028fc54	mov	x9, #0x8020
000000000028fc58	movk	x9, #0x2, lsl #32
000000000028fc5c	movk	x9, #0x8, lsl #48
000000000028fc60	and	x8, x8, x9
000000000028fc64	ccmp	x8, #0x0, #0x4, ls
000000000028fc68	b.eq	0x28fcb0
000000000028fc6c	add	x8, sp, #0x4
000000000028fc70	str	x8, [sp, #0x28]
000000000028fc74	add	x0, sp, #0x8
000000000028fc78	add	x1, sp, #0x4
000000000028fc7c	add	x3, sp, #0x28
000000000028fc80	mov	x4, sp
000000000028fc84	mov	x2, x22
000000000028fc88	bl	__ZNSt3__16__treeINS_12__value_typeIi5ccSetEENS_19__map_value_compareIiS3_NS_4lessIiEELb1EEENS_9allocatorIS3_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSF_IJEEEEEENS_4pairINS_15__tree_iteratorIS3_PNS_11__tree_nodeIS3_PvEElEEbEERKT_DpOT0_
000000000028fc8c	add	x0, x0, #0x28
000000000028fc90	mov	x1, x21
000000000028fc94	mov	w2, #0x1
000000000028fc98	bl	__ZN5ccSet6SetMemEib
000000000028fc9c	mov	x0, x20
000000000028fca0	mov	x1, x21
000000000028fca4	bl	__ZNK5ccSet7NextMemEi
000000000028fca8	mov	x21, x0
000000000028fcac	b	0x28fb1c
000000000028fcb0	mov	x28, #0x0
000000000028fcb4	mov	x0, x19
000000000028fcb8	mov	w1, #0x20
000000000028fcbc	mov	w2, #0x10
000000000028fcc0	mov	w3, #0x0
000000000028fcc4	mov	x4, #0x0
000000000028fcc8	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
000000000028fccc	ldr	x8, [x0, #0x38]
000000000028fcd0	smull	x9, w23, w27
000000000028fcd4	ldrsw	x8, [x8, x9]
000000000028fcd8	cmp	x28, x8
000000000028fcdc	b.ge	0x28fc9c
000000000028fce0	mov	x0, x19
000000000028fce4	mov	w1, #0x20
000000000028fce8	mov	w2, #0x10
000000000028fcec	mov	w3, #0x0
000000000028fcf0	mov	x4, #0x0
000000000028fcf4	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
000000000028fcf8	ldr	x8, [x0, #0x38]
000000000028fcfc	smaddl	x8, w23, w27, x8
000000000028fd00	ldr	x8, [x8, #0x30]
000000000028fd04	ldr	w1, [x8, x28, lsl #2]
000000000028fd08	ldr	x8, [x19]
000000000028fd0c	ldr	x8, [x8, #0x1a0]
000000000028fd10	mov	x0, x19
000000000028fd14	blr	x8
000000000028fd18	ldr	w8, [x0, #0x1c]
000000000028fd1c	cmp	w8, #0x2
000000000028fd20	b.ne	0x28fda8
000000000028fd24	bl	__Z11csGetPTablev
000000000028fd28	mov	x0, x19
000000000028fd2c	mov	w1, #0x20
000000000028fd30	mov	w2, #0x10
000000000028fd34	mov	w3, #0x0
```

### `Compare_Rgts(ccMoleculeOrReaction const&, ccMoleculeOrReaction const&, ccComparisonPacket const&)`

- **符号原名**：`__ZL12Compare_RgtsRK20ccMoleculeOrReactionS1_RK18ccComparisonPacket` (429 行, 来自 `CoreChemistry`)

```asm
0000000000330cc4	sub	sp, sp, #0xa0
0000000000330cc8	stp	x28, x27, [sp, #0x40]
0000000000330ccc	stp	x26, x25, [sp, #0x50]
0000000000330cd0	stp	x24, x23, [sp, #0x60]
0000000000330cd4	stp	x22, x21, [sp, #0x70]
0000000000330cd8	stp	x20, x19, [sp, #0x80]
0000000000330cdc	stp	x29, x30, [sp, #0x90]
0000000000330ce0	add	x29, sp, #0x90
0000000000330ce4	ldrb	w8, [x2]
0000000000330ce8	tbnz	w8, #0x4, 0x330cf4
0000000000330cec	mov	w0, #0x0
0000000000330cf0	b	0x331338
0000000000330cf4	mov	x19, x2
0000000000330cf8	mov	x20, x1
0000000000330cfc	ldr	x22, [x0, #0x38]
0000000000330d00	cbz	x22, 0x331004
0000000000330d04	bl	__ZN20ccMoleculeOrReaction14GetRGroupTableEv
0000000000330d08	ldr	x8, [x20, #0x38]
0000000000330d0c	cbz	x8, 0x331058
0000000000330d10	mov	x21, x0
0000000000330d14	mov	x0, x20
0000000000330d18	bl	__ZN20ccMoleculeOrReaction14GetRGroupTableEv
0000000000330d1c	mov	x20, x0
0000000000330d20	ldr	x8, [x21, #0x28]
0000000000330d24	ldr	x9, [x0, #0x28]
0000000000330d28	cmp	x8, x9
0000000000330d2c	b.ne	0x331020
0000000000330d30	ldr	x23, [x21, #0x18]
0000000000330d34	add	x22, x21, #0x20
0000000000330d38	cmp	x23, x22
0000000000330d3c	b.eq	0x330dc0
0000000000330d40	ldr	x24, [x20, #0x18]
0000000000330d44	add	x1, x23, #0x20
0000000000330d48	add	x2, x24, #0x20
0000000000330d4c	add	x0, sp, #0x20
0000000000330d50	bl	__ZNKSt3__110__equal_toclB8ue170006INS_4pairIKiNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEEESA_EEbRKT_RKT0_
0000000000330d54	tbz	w0, #0x0, 0x331020
0000000000330d58	ldr	x8, [x23, #0x8]
0000000000330d5c	mov	x9, x23
0000000000330d60	cbz	x8, 0x330d74
0000000000330d64	mov	x23, x8
0000000000330d68	ldr	x8, [x8]
0000000000330d6c	cbnz	x8, 0x330d64
0000000000330d70	b	0x330d88
0000000000330d74	ldr	x23, [x9, #0x10]
0000000000330d78	ldr	x8, [x23]
0000000000330d7c	cmp	x8, x9
0000000000330d80	mov	x9, x23
0000000000330d84	b.ne	0x330d74
0000000000330d88	ldr	x9, [x24, #0x8]
0000000000330d8c	cbz	x9, 0x330da0
0000000000330d90	mov	x8, x9
0000000000330d94	ldr	x9, [x9]
0000000000330d98	cbnz	x9, 0x330d90
0000000000330d9c	b	0x330db4
0000000000330da0	ldr	x8, [x24, #0x10]
0000000000330da4	ldr	x9, [x8]
0000000000330da8	cmp	x9, x24
0000000000330dac	mov	x24, x8
0000000000330db0	b.ne	0x330da0
0000000000330db4	mov	x24, x8
0000000000330db8	cmp	x23, x22
0000000000330dbc	b.ne	0x330d44
0000000000330dc0	ldr	x8, [x21, #0x40]
0000000000330dc4	ldr	x9, [x20, #0x40]
0000000000330dc8	cmp	x8, x9
0000000000330dcc	b.ne	0x331188
0000000000330dd0	ldr	x23, [x21, #0x30]
0000000000330dd4	add	x22, x21, #0x38
0000000000330dd8	cmp	x23, x22
0000000000330ddc	b.eq	0x330e60
0000000000330de0	ldr	x24, [x20, #0x30]
0000000000330de4	add	x1, x23, #0x20
0000000000330de8	add	x2, x24, #0x20
0000000000330dec	add	x0, sp, #0x30
0000000000330df0	bl	__ZNKSt3__110__equal_toclB8ue170006INS_4pairIKNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEiEESA_EEbRKT_RKT0_
0000000000330df4	tbz	w0, #0x0, 0x331188
0000000000330df8	ldr	x8, [x23, #0x8]
0000000000330dfc	mov	x9, x23
0000000000330e00	cbz	x8, 0x330e14
0000000000330e04	mov	x23, x8
0000000000330e08	ldr	x8, [x8]
0000000000330e0c	cbnz	x8, 0x330e04
0000000000330e10	b	0x330e28
0000000000330e14	ldr	x23, [x9, #0x10]
0000000000330e18	ldr	x8, [x23]
0000000000330e1c	cmp	x8, x9
0000000000330e20	mov	x9, x23
0000000000330e24	b.ne	0x330e14
0000000000330e28	ldr	x9, [x24, #0x8]
0000000000330e2c	cbz	x9, 0x330e40
0000000000330e30	mov	x8, x9
0000000000330e34	ldr	x9, [x9]
0000000000330e38	cbnz	x9, 0x330e30
0000000000330e3c	b	0x330e54
0000000000330e40	ldr	x8, [x24, #0x10]
0000000000330e44	ldr	x9, [x8]
0000000000330e48	cmp	x9, x24
0000000000330e4c	mov	x24, x8
0000000000330e50	b.ne	0x330e40
0000000000330e54	mov	x24, x8
0000000000330e58	cmp	x23, x22
0000000000330e5c	b.ne	0x330de4
0000000000330e60	ldp	x8, x9, [x21]
0000000000330e64	sub	x10, x9, x8
0000000000330e68	lsr	x10, x10, #4
0000000000330e6c	mov	w22, #0xcccd
0000000000330e70	movk	w22, #0xcccc, lsl #16
0000000000330e74	mul	w10, w10, w22
0000000000330e78	ldp	x12, x11, [x20]
0000000000330e7c	sub	x11, x11, x12
0000000000330e80	lsr	x11, x11, #4
0000000000330e84	mul	w11, w11, w22
0000000000330e88	cmp	w10, w11
0000000000330e8c	b.ne	0x331270
0000000000330e90	cmp	w10, #0x1
0000000000330e94	b.lt	0x330cec
0000000000330e98	mov	x15, #0x0
0000000000330e9c	mov	w16, #0xfafb
0000000000330ea0	movk	w16, #0xfafa, lsl #16
0000000000330ea4	mov	w17, #0xcccd
0000000000330ea8	movk	w17, #0xcccc, lsl #16
0000000000330eac	add	x10, x15, x15, lsl #2
0000000000330eb0	lsl	x12, x10, #4
0000000000330eb4	ldr	x11, [x20]
0000000000330eb8	ldr	w10, [x8, x12]
0000000000330ebc	ldr	w12, [x11, x12]
0000000000330ec0	cmp	w10, w12
0000000000330ec4	b.lt	0x331358
0000000000330ec8	cmp	w12, w10
0000000000330ecc	b.lt	0x331360
0000000000330ed0	add	x13, x15, x15, lsl #2
0000000000330ed4	add	x25, x8, x13, lsl #4
0000000000330ed8	ldr	x10, [x25, #0x8]!
0000000000330edc	mov	x26, x25
0000000000330ee0	ldr	x12, [x26, #0x8]!
0000000000330ee4	sub	x12, x12, x10
0000000000330ee8	lsr	x12, x12, #3
0000000000330eec	mul	w12, w12, w16
0000000000330ef0	add	x27, x11, x13, lsl #4
0000000000330ef4	ldr	x13, [x27, #0x8]!
0000000000330ef8	mov	x28, x27
0000000000330efc	ldr	x14, [x28, #0x8]!
0000000000330f00	sub	x13, x14, x13
0000000000330f04	lsr	x13, x13, #3
0000000000330f08	mul	w13, w13, w16
0000000000330f0c	cmp	w12, w13
0000000000330f10	b.lt	0x331358
0000000000330f14	cmp	w13, w12
0000000000330f18	b.lt	0x331360
0000000000330f1c	cmp	w12, #0x1
0000000000330f20	b.lt	0x330fe4
0000000000330f24	mov	x24, #0x0
0000000000330f28	mov	x22, #0x0
0000000000330f2c	add	x9, x15, x15, lsl #2
0000000000330f30	add	x8, x8, x9, lsl #4
0000000000330f34	add	x23, x8, #0x20
0000000000330f38	add	x8, x11, x9, lsl #4
0000000000330f3c	add	x8, x8, #0x20
0000000000330f40	stp	x15, x8, [sp, #0x8]
0000000000330f44	ldr	x8, [x23]
0000000000330f48	ldr	w9, [x8, x22, lsl #2]
0000000000330f4c	ldr	x11, [x28]
0000000000330f50	ldr	x8, [x27]
0000000000330f54	sub	x11, x11, x8
0000000000330f58	lsr	x11, x11, #3
0000000000330f5c	mul	w11, w11, w16
0000000000330f60	cmp	x22, w11, sxtw
0000000000330f64	b.ge	0x330f88
0000000000330f68	ldr	x11, [sp, #0x10]
0000000000330f6c	ldr	x11, [x11]
0000000000330f70	ldr	w11, [x11, x22, lsl #2]
0000000000330f74	cmp	w9, w11
0000000000330f78	b.lo	0x331358
0000000000330f7c	cmp	w11, w9
0000000000330f80	b.hs	0x330f90
0000000000330f84	b	0x331360
0000000000330f88	cmn	w9, #0x1
0000000000330f8c	b.ne	0x331358
0000000000330f90	add	x1, x10, x24
0000000000330f94	add	x2, x8, x24
0000000000330f98	mov	x0, x19
0000000000330f9c	mov	w3, #-0x1
0000000000330fa0	bl	__ZNK18ccComparisonPacket7CompareERK11ccSuperatomS2_i
0000000000330fa4	cbnz	w0, 0x331338
0000000000330fa8	add	x22, x22, #0x1
0000000000330fac	ldr	x8, [x26]
0000000000330fb0	ldr	x10, [x25]
0000000000330fb4	sub	x8, x8, x10
0000000000330fb8	lsr	x8, x8, #3
0000000000330fbc	mov	w16, #0xfafb
0000000000330fc0	movk	w16, #0xfafa, lsl #16
0000000000330fc4	mul	w8, w8, w16
0000000000330fc8	add	x24, x24, #0x198
0000000000330fcc	cmp	x22, w8, sxtw
0000000000330fd0	b.lt	0x330f44
0000000000330fd4	ldp	x8, x9, [x21]
0000000000330fd8	ldr	x15, [sp, #0x8]
0000000000330fdc	mov	w17, #0xcccd
0000000000330fe0	movk	w17, #0xcccc, lsl #16
0000000000330fe4	mov	w0, #0x0
0000000000330fe8	add	x15, x15, #0x1
0000000000330fec	sub	x10, x9, x8
0000000000330ff0	lsr	x10, x10, #4
0000000000330ff4	mul	w10, w10, w17
0000000000330ff8	cmp	x15, w10, sxtw
0000000000330ffc	b.lt	0x330eac
0000000000331000	b	0x331338
0000000000331004	ldr	x8, [x20, #0x38]
0000000000331008	cbz	x8, 0x330cec
000000000033100c	mov	x0, x20
0000000000331010	bl	__ZN20ccMoleculeOrReaction14GetRGroupTableEv
0000000000331014	adrp	x1, 1524 ; 0x925000
0000000000331018	add	x1, x1, #0x3c1 ; literal pool for: "Second has R-group table; first does not"
000000000033101c	b	0x331060
0000000000331020	add	x0, x19, #0x10
0000000000331024	adrp	x1, 1524 ; 0x925000
0000000000331028	add	x1, x1, #0x3ea ; literal pool for: "Difference in R-Group Table InternalToLabelMaps"
000000000033102c	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
0000000000331030	mov	x0, x19
0000000000331034	ldr	x8, [x0, #0x38]!
0000000000331038	ldur	x9, [x0, #-0x8]
000000000033103c	cmp	x9, x8
0000000000331040	b.hs	0x3310e0
0000000000331044	mov	x8, #-0xffc8
0000000000331048	movk	x8, #0x0, lsl #16
000000000033104c	str	x8, [x9], #0x8
0000000000331050	str	x9, [x19, #0x30]
0000000000331054	b	0x33120c
0000000000331058	adrp	x1, 1524 ; 0x925000
000000000033105c	add	x1, x1, #0x398 ; literal pool for: "First has R-group table; second does not"
0000000000331060	add	x0, x19, #0x10
0000000000331064	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
0000000000331068	mov	x0, x19
000000000033106c	ldr	x8, [x0, #0x38]!
0000000000331070	mov	w9, #-0x1
0000000000331074	str	w9, [x0, #0xc]
0000000000331078	ldur	x9, [x0, #-0x8]
000000000033107c	cmp	x9, x8
0000000000331080	b.hs	0x331098
0000000000331084	mov	x8, #-0xffc8
0000000000331088	movk	x8, #0x0, lsl #16
000000000033108c	str	x8, [x9], #0x8
0000000000331090	str	x9, [x19, #0x30]
0000000000331094	b	0x331174
0000000000331098	sub	x20, x0, #0x10
000000000033109c	ldr	x10, [x20]
00000000003310a0	sub	x9, x9, x10
00000000003310a4	asr	x21, x9, #3
00000000003310a8	add	x9, x21, #0x1
```

### `ccCountHydrogens(ccMolecule const&, std::__1::vector<int, std::__1::allocator<int>>&, std::__1::vector<int, std::__1::allocator<int>>&, unsigned int)`

- **符号原名**：`__Z16ccCountHydrogensRK10ccMoleculeRNSt3__16vectorIiNS2_9allocatorIiEEEES7_j` (422 行, 来自 `CoreChemistry`)

```asm
000000000012144c	stp	x28, x27, [sp, #-0x60]!
0000000000121450	stp	x26, x25, [sp, #0x10]
0000000000121454	stp	x24, x23, [sp, #0x20]
0000000000121458	stp	x22, x21, [sp, #0x30]
000000000012145c	stp	x20, x19, [sp, #0x40]
0000000000121460	stp	x29, x30, [sp, #0x50]
0000000000121464	add	x29, sp, #0x50
0000000000121468	sub	sp, sp, #0x1b0
000000000012146c	str	w3, [sp, #0x3c]
0000000000121470	mov	x23, x2
0000000000121474	mov	x21, x1
0000000000121478	mov	x22, x0
000000000012147c	mov	x20, x8
0000000000121480	ldr	x8, [x0]
0000000000121484	ldr	x8, [x8, #0x130]
0000000000121488	blr	x8
000000000012148c	mov	x25, x0
0000000000121490	mov	x0, x22
0000000000121494	bl	__ZNK10ccMolecule5GetPDEv
0000000000121498	mov	x0, x22
000000000012149c	bl	__ZNK10ccMolecule14GetValenceInfoEv
00000000001214a0	mov	x24, x0
00000000001214a4	mov	x0, x22
00000000001214a8	bl	__ZNK10ccMolecule12GetAlphaSetsEv
00000000001214ac	str	x0, [sp, #0x28]
00000000001214b0	ldr	x8, [x21]
00000000001214b4	str	x8, [x21, #0x8]
00000000001214b8	sxtw	x19, w25
00000000001214bc	stur	wzr, [x29, #-0xb0]
00000000001214c0	sub	x2, x29, #0xb0
00000000001214c4	str	x21, [sp, #0x40]
00000000001214c8	mov	x0, x21
00000000001214cc	mov	x1, x19
00000000001214d0	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE6resizeEmRKi
00000000001214d4	ldr	x8, [x23]
00000000001214d8	str	x8, [x23, #0x8]
00000000001214dc	stur	wzr, [x29, #-0xb0]
00000000001214e0	sub	x2, x29, #0xb0
00000000001214e4	str	x23, [sp]
00000000001214e8	mov	x0, x23
00000000001214ec	mov	x1, x19
00000000001214f0	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE6resizeEmRKi
00000000001214f4	str	x20, [sp, #0x8]
00000000001214f8	mov	x0, x20
00000000001214fc	mov	x1, x25
0000000000121500	bl	__ZN5ccSetC1Ei
0000000000121504	str	x25, [sp, #0x10]
0000000000121508	cmp	w25, #0x1
000000000012150c	b.lt	0x1216a8
0000000000121510	mov	x27, #0x0
0000000000121514	ldr	w10, [sp, #0x3c]
0000000000121518	tst	w10, #0x1
000000000012151c	cset	w8, eq
0000000000121520	and	w21, w10, #0xc0
0000000000121524	tst	w10, #0x1c0
0000000000121528	cset	w9, ne
000000000012152c	and	w23, w8, w9
0000000000121530	and	w8, w10, #0x7
0000000000121534	str	w8, [sp, #0x20]
0000000000121538	ldr	x8, [sp, #0x28]
000000000012153c	add	x8, x8, #0x38
0000000000121540	str	x8, [sp, #0x18]
0000000000121544	ldr	x8, [sp, #0x10]
0000000000121548	mov	w20, w8
000000000012154c	ldr	w8, [sp, #0x3c]
0000000000121550	tbnz	w8, #0x0, 0x12156c
0000000000121554	mov	x0, x24
0000000000121558	mov	x1, x27
000000000012155c	bl	__ZNK5ccVal27AtomHasIndeterminateValenceEi
0000000000121560	tbz	w0, #0x0, 0x12157c
0000000000121564	mov	w8, #0x0
0000000000121568	b	0x121588
000000000012156c	ldr	x8, [sp, #0x40]
0000000000121570	ldr	x8, [x8]
0000000000121574	str	wzr, [x8, x27, lsl #2]
0000000000121578	b	0x12169c
000000000012157c	ldr	x8, [x24, #0x60]
0000000000121580	ldrb	w8, [x8, x27]
0000000000121584	lsr	w8, w8, #4
0000000000121588	ldr	x9, [sp, #0x40]
000000000012158c	ldr	x9, [x9]
0000000000121590	str	w8, [x9, x27, lsl #2]
0000000000121594	cbz	w23, 0x12169c
0000000000121598	ldr	x8, [x22]
000000000012159c	ldr	x8, [x8, #0x198]
00000000001215a0	mov	x0, x22
00000000001215a4	mov	x1, x27
00000000001215a8	blr	x8
00000000001215ac	cbz	w21, 0x1215b8
00000000001215b0	ldr	w28, [x0, #0x30]
00000000001215b4	b	0x1215bc
00000000001215b8	mov	w28, #0x0
00000000001215bc	ldr	w8, [sp, #0x3c]
00000000001215c0	tbnz	w8, #0x8, 0x1215cc
00000000001215c4	mov	w25, #0x0
00000000001215c8	b	0x1215d0
00000000001215cc	ldr	w25, [x0, #0x34]
00000000001215d0	orr	w8, w28, w25
00000000001215d4	cbz	w8, 0x12169c
00000000001215d8	ldr	w8, [x0, #0x14]
00000000001215dc	str	w8, [sp, #0x30]
00000000001215e0	ldr	x8, [x24, #0x30]
00000000001215e4	ldr	w19, [x8, x27, lsl #2]
00000000001215e8	ldr	w8, [sp, #0x20]
00000000001215ec	cmp	w8, #0x2
00000000001215f0	b.ne	0x12161c
00000000001215f4	ldr	x0, [sp, #0x18]
00000000001215f8	mov	x1, x27
00000000001215fc	bl	__ZNK10ccSetArrayixEi
0000000000121600	mov	x26, x0
0000000000121604	mov	x0, x24
0000000000121608	bl	__ZNK5ccVal13HydrogenAtomsEv
000000000012160c	mov	x1, x0
0000000000121610	mov	x0, x26
0000000000121614	bl	__ZNK5ccSet16IntersectionSizeERKS_
0000000000121618	sub	w19, w19, w0
000000000012161c	sub	x4, x29, #0xb0
0000000000121620	ldr	w0, [sp, #0x30]
0000000000121624	mov	x1, x28
0000000000121628	mov	x2, x19
000000000012162c	mov	x3, x25
0000000000121630	bl	__Z22ccChargeChangesValenceiii13ccRadicalCodeRi
0000000000121634	cmn	w0, #0x1
0000000000121638	b.eq	0x12169c
000000000012163c	ldur	w8, [x29, #-0xb0]
0000000000121640	tbnz	w8, #0x1f, 0x121680
0000000000121644	ldr	w9, [sp, #0x3c]
0000000000121648	tbz	w9, #0x7, 0x12169c
000000000012164c	ldr	x9, [sp, #0x40]
0000000000121650	ldr	x9, [x9]
0000000000121654	add	x9, x9, x27, lsl #2
0000000000121658	ldr	w10, [x9]
000000000012165c	sub	w8, w10, w8
0000000000121660	str	w8, [x9]
0000000000121664	str	wzr, [sp, #0xf8]
0000000000121668	cmp	w8, #0x0
000000000012166c	add	x8, sp, #0xf8
0000000000121670	csel	x8, x8, x9, lt
0000000000121674	ldr	w8, [x8]
0000000000121678	str	w8, [x9]
000000000012167c	b	0x12169c
0000000000121680	ldr	w9, [sp, #0x3c]
0000000000121684	tbz	w9, #0x6, 0x12169c
0000000000121688	ldr	x9, [sp, #0x40]
000000000012168c	ldr	x9, [x9]
0000000000121690	ldr	w10, [x9, x27, lsl #2]
0000000000121694	sub	w8, w10, w8
0000000000121698	str	w8, [x9, x27, lsl #2]
000000000012169c	add	x27, x27, #0x1
00000000001216a0	cmp	x27, x20
00000000001216a4	b.ne	0x12154c
00000000001216a8	mov	w8, #0x24
00000000001216ac	ldr	w9, [sp, #0x3c]
00000000001216b0	tst	w9, w8
00000000001216b4	b.eq	0x121944
00000000001216b8	sub	x0, x29, #0xb0
00000000001216bc	ldr	x1, [sp, #0x10]
00000000001216c0	bl	__ZN5ccSetC1Ei
00000000001216c4	mov	x0, x22
00000000001216c8	mov	w1, #0x0
00000000001216cc	bl	__ZNK10ccMolecule19GetTautomerAnalysisEb
00000000001216d0	bl	__ZNK18ccTautomerAnalysis20GetTautomericRegionsEv
00000000001216d4	ldp	x19, x8, [x0]
00000000001216d8	cmp	x8, x19
00000000001216dc	b.eq	0x12193c
00000000001216e0	mov	x10, #0x0
00000000001216e4	mov	w8, #0x21
00000000001216e8	ldr	w9, [sp, #0x3c]
00000000001216ec	and	w8, w9, w8
00000000001216f0	str	w8, [sp, #0x18]
00000000001216f4	mov	w26, #0x38
00000000001216f8	str	x0, [sp, #0x20]
00000000001216fc	mov	w23, #0x278
0000000000121700	madd	x8, x10, x23, x19
0000000000121704	add	x1, x8, #0x1b8
0000000000121708	add	x0, sp, #0xf8
000000000012170c	mov	x20, x10
0000000000121710	bl	__ZN5ccSetC1ERKS_
0000000000121714	str	x20, [sp, #0x30]
0000000000121718	mov	w21, #0x278
000000000012171c	madd	x1, x20, x23, x19
0000000000121720	add	x8, sp, #0xa0
0000000000121724	ldr	x0, [sp, #0x28]
0000000000121728	bl	__ZNK5ccAlf8Alpha_BAERK5ccSet
000000000012172c	add	x0, sp, #0xf8
0000000000121730	add	x1, sp, #0xa0
0000000000121734	bl	__ZN5ccSetaSERKS_
0000000000121738	add	x0, sp, #0xa0
000000000012173c	bl	__ZN5ccSetD1Ev
0000000000121740	ldr	w8, [sp, #0x148]
0000000000121744	cmn	w8, #0x1
0000000000121748	b.eq	0x121900
000000000012174c	ldr	w8, [sp, #0x3c]
0000000000121750	tbnz	w8, #0x2, 0x1217e0
0000000000121754	ldr	w8, [sp, #0x18]
0000000000121758	cmp	w8, #0x20
000000000012175c	b.ne	0x121900
0000000000121760	ldr	x8, [sp, #0x30]
0000000000121764	madd	x8, x8, x21, x19
0000000000121768	add	x28, x8, #0x210
000000000012176c	add	x0, sp, #0xa0
0000000000121770	mov	x1, x28
0000000000121774	bl	__ZN5ccSetC1ERKS_
0000000000121778	add	x0, sp, #0x48
000000000012177c	mov	x1, x28
0000000000121780	bl	__ZN5ccSetC1ERKS_
0000000000121784	add	x0, sp, #0xa0
0000000000121788	mov	w1, #-0x1
000000000012178c	bl	__ZNK5ccSet7NextMemEi
0000000000121790	mov	x19, x0
0000000000121794	add	x0, sp, #0x48
0000000000121798	bl	__ZN5ccSetD1Ev
000000000012179c	add	x0, sp, #0xa0
00000000001217a0	bl	__ZN5ccSetD1Ev
00000000001217a4	cmn	w19, #0x1
00000000001217a8	b.eq	0x121900
00000000001217ac	ldr	x8, [sp, #0x40]
00000000001217b0	ldr	x8, [x8]
00000000001217b4	ldr	w9, [x8, w19, sxtw #2]
00000000001217b8	add	w9, w9, #0x1
00000000001217bc	str	w9, [x8, w19, sxtw #2]
00000000001217c0	add	x0, sp, #0xa0
00000000001217c4	mov	x1, x28
00000000001217c8	bl	__ZN5ccSetC1ERKS_
00000000001217cc	add	x0, sp, #0xa0
00000000001217d0	mov	x1, x19
00000000001217d4	bl	__ZNK5ccSet7NextMemEi
00000000001217d8	mov	x19, x0
00000000001217dc	b	0x12179c
00000000001217e0	add	x0, sp, #0xf8
00000000001217e4	mov	w1, #-0x1
00000000001217e8	bl	__ZNK5ccSet7NextMemEi
00000000001217ec	mov	x28, x0
00000000001217f0	cmn	w28, #0x1
00000000001217f4	b.eq	0x121900
00000000001217f8	ldr	x8, [sp, #0x40]
00000000001217fc	ldr	x8, [x8]
0000000000121800	ldr	w8, [x8, w28, sxtw #2]
0000000000121804	ldr	x9, [x24, #0x60]
0000000000121808	ldrb	w9, [x9, w28, sxtw]
000000000012180c	and	w9, w9, #0xf
0000000000121810	add	w19, w8, w9
0000000000121814	cmp	w19, #0x1
0000000000121818	b.lt	0x1218ec
000000000012181c	ldr	x8, [x22]
0000000000121820	ldr	x8, [x8, #0x198]
0000000000121824	mov	x0, x22
0000000000121828	mov	x1, x28
000000000012182c	blr	x8
0000000000121830	sxtw	x20, w28
```

### `CheckAmbiguousBonds(ccMoleculeOrReaction&, Tristate, ccSetPerMolecule*)`

- **符号原名**：`__Z19CheckAmbiguousBondsR20ccMoleculeOrReaction8TristateP16ccSetPerMolecule` (412 行, 来自 `CoreChemistry`)

```asm
0000000000306dd8	sub	sp, sp, #0x1d0
0000000000306ddc	stp	x28, x27, [sp, #0x170]
0000000000306de0	stp	x26, x25, [sp, #0x180]
0000000000306de4	stp	x24, x23, [sp, #0x190]
0000000000306de8	stp	x22, x21, [sp, #0x1a0]
0000000000306dec	stp	x20, x19, [sp, #0x1b0]
0000000000306df0	stp	x29, x30, [sp, #0x1c0]
0000000000306df4	add	x29, sp, #0x1c0
0000000000306df8	mov	x21, x2
0000000000306dfc	mov	x19, x1
0000000000306e00	mov	x20, x0
0000000000306e04	sub	x8, x29, #0x70
0000000000306e08	add	x22, x8, #0x8
0000000000306e0c	stp	xzr, xzr, [x29, #-0x68]
0000000000306e10	stur	x22, [x29, #-0x70]
0000000000306e14	ldr	x8, [x0]
0000000000306e18	ldr	x8, [x8, #0xc8]
0000000000306e1c	mov	x1, #0x0
0000000000306e20	blr	x8
0000000000306e24	mov	x23, x0
0000000000306e28	add	x28, sp, #0x70
0000000000306e2c	adrp	x24, 1694 ; 0x9a4000
0000000000306e30	ldr	x24, [x24, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000306e34	cbz	x23, 0x306f4c
0000000000306e38	mov	x0, x23
0000000000306e3c	bl	__ZNK10ccMolecule18GetGraphicalStereoEv
0000000000306e40	mov	x27, x0
0000000000306e44	mov	x0, x23
0000000000306e48	bl	__ZNK10ccMolecule9GetStereoEv
0000000000306e4c	mov	x25, x0
0000000000306e50	add	x26, x27, #0x5f8
0000000000306e54	add	x8, x27, #0x758
0000000000306e58	cmn	w19, #0x1
0000000000306e5c	csel	x1, x26, x8, eq
0000000000306e60	sub	x0, x29, #0xd0
0000000000306e64	bl	__ZN5ccSetC1ERKS_
0000000000306e68	cbnz	w19, 0x306e78
0000000000306e6c	sub	x0, x29, #0xd0
0000000000306e70	mov	x1, x26
0000000000306e74	bl	__ZN5ccSetpLERKS_
0000000000306e78	sub	x0, x29, #0xd0
0000000000306e7c	mov	w1, #-0x1
0000000000306e80	bl	__ZNK5ccSet7NextMemEi
0000000000306e84	mov	x26, x0
0000000000306e88	cmn	w26, #0x1
0000000000306e8c	b.eq	0x306f28
0000000000306e90	add	x8, sp, #0x90
0000000000306e94	mov	x0, x25
0000000000306e98	bl	__ZNK32ccCommonStereoAnalysis_Interface17GetIncapableBondsEv
0000000000306e9c	add	x0, sp, #0x90
0000000000306ea0	mov	x1, x26
0000000000306ea4	bl	__ZNK5ccSet5IsMemEi
0000000000306ea8	mov	x27, x0
0000000000306eac	add	x0, sp, #0x90
0000000000306eb0	bl	__ZN5ccSetD1Ev
0000000000306eb4	tbnz	w27, #0x0, 0x306f14
0000000000306eb8	ldr	x8, [x23]
0000000000306ebc	ldr	x8, [x8, #0x1a0]
0000000000306ec0	mov	x0, x23
0000000000306ec4	mov	x1, x26
0000000000306ec8	blr	x8
0000000000306ecc	ldrb	w8, [x0, #0x29]
0000000000306ed0	tst	w8, #0x70
0000000000306ed4	b.ne	0x306f14
0000000000306ed8	ldr	w8, [x0, #0x20]
0000000000306edc	cmp	w8, #0x3
0000000000306ee0	b.eq	0x306f14
0000000000306ee4	str	x23, [sp, #0x70]
0000000000306ee8	str	x28, [sp, #0x90]
0000000000306eec	sub	x0, x29, #0x70
0000000000306ef0	add	x1, sp, #0x70
0000000000306ef4	add	x3, sp, #0x90
0000000000306ef8	add	x4, sp, #0x50
0000000000306efc	mov	x2, x24
0000000000306f00	bl	__ZNSt3__16__treeINS_12__value_typeIP10ccMolecule5ccSetEENS_19__map_value_compareIS3_S5_NS_4lessIS3_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS3_JRKNS_21piecewise_construct_tENS_5tupleIJOS3_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
0000000000306f04	add	x0, x0, #0x28
0000000000306f08	mov	x1, x26
0000000000306f0c	mov	w2, #0x1
0000000000306f10	bl	__ZN5ccSet6SetMemEib
0000000000306f14	sub	x0, x29, #0xd0
0000000000306f18	mov	x1, x26
0000000000306f1c	bl	__ZNK5ccSet7NextMemEi
0000000000306f20	mov	x26, x0
0000000000306f24	b	0x306e88
0000000000306f28	sub	x0, x29, #0xd0
0000000000306f2c	bl	__ZN5ccSetD1Ev
0000000000306f30	ldr	x8, [x20]
0000000000306f34	ldr	x8, [x8, #0xc8]
0000000000306f38	mov	x0, x20
0000000000306f3c	mov	x1, x23
0000000000306f40	blr	x8
0000000000306f44	mov	x23, x0
0000000000306f48	b	0x306e34
0000000000306f4c	sub	x8, x29, #0x70
0000000000306f50	cmp	x8, x21
0000000000306f54	cset	w8, eq
0000000000306f58	cbz	x21, 0x306f70
0000000000306f5c	tbnz	w8, #0x0, 0x306f70
0000000000306f60	ldur	x1, [x29, #-0x70]
0000000000306f64	mov	x0, x21
0000000000306f68	mov	x2, x22
0000000000306f6c	bl	__ZNSt3__16__treeINS_12__value_typeIP10ccMolecule5ccSetEENS_19__map_value_compareIS3_S5_NS_4lessIS3_EELb1EEENS_9allocatorIS5_EEE14__assign_multiINS_21__tree_const_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEEEvT_SK_
0000000000306f70	ldur	x8, [x29, #-0x60]
0000000000306f74	cbz	x8, 0x307040
0000000000306f78	stp	xzr, xzr, [x29, #-0xd0]
0000000000306f7c	stur	xzr, [x29, #-0xc0]
0000000000306f80	adrp	x1, 1724 ; 0x9c2000
0000000000306f84	add	x1, x1, #0x98
0000000000306f88	adrp	x2, 1743 ; 0x9d5000
0000000000306f8c	add	x2, x2, #0xc68
0000000000306f90	mov	x0, x20
0000000000306f94	mov	x3, #0x0
0000000000306f98	bl	0x889340 ; symbol stub for: ___dynamic_cast
0000000000306f9c	cbz	x0, 0x307048
0000000000306fa0	mov	x21, x0
0000000000306fa4	str	x0, [sp, #0x50]
0000000000306fa8	add	x8, sp, #0x50
0000000000306fac	str	x8, [sp, #0x70]
0000000000306fb0	adrp	x2, 1694 ; 0x9a4000
0000000000306fb4	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000306fb8	sub	x0, x29, #0x70
0000000000306fbc	add	x1, sp, #0x50
0000000000306fc0	add	x3, sp, #0x70
0000000000306fc4	add	x4, sp, #0x38
0000000000306fc8	bl	__ZNSt3__16__treeINS_12__value_typeIP10ccMolecule5ccSetEENS_19__map_value_compareIS3_S5_NS_4lessIS3_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS3_JRKNS_21piecewise_construct_tENS_5tupleIJOS3_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
0000000000306fcc	add	x0, x0, #0x28
0000000000306fd0	add	x8, sp, #0x90
0000000000306fd4	bl	__ZNK5ccSet9SetToTextEv
0000000000306fd8	ldursb	w8, [x29, #-0xb9]
0000000000306fdc	tbz	w8, #0x1f, 0x306fe8
0000000000306fe0	ldur	x0, [x29, #-0xd0]
0000000000306fe4	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000306fe8	ldr	q0, [sp, #0x90]
0000000000306fec	stur	q0, [x29, #-0xd0]
0000000000306ff0	ldr	x8, [sp, #0xa0]
0000000000306ff4	stur	x8, [x29, #-0xc0]
0000000000306ff8	str	x21, [sp, #0x70]
0000000000306ffc	add	x8, sp, #0x70
0000000000307000	str	x8, [sp, #0x90]
0000000000307004	adrp	x2, 1693 ; 0x9a4000
0000000000307008	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000030700c	sub	x0, x29, #0x70
0000000000307010	add	x1, sp, #0x70
0000000000307014	add	x3, sp, #0x90
0000000000307018	add	x4, sp, #0x50
000000000030701c	bl	__ZNSt3__16__treeINS_12__value_typeIP10ccMolecule5ccSetEENS_19__map_value_compareIS3_S5_NS_4lessIS3_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS3_JRKNS_21piecewise_construct_tENS_5tupleIJOS3_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
0000000000307020	mov	x20, x0
0000000000307024	ldr	w21, [x0, #0x7c]
0000000000307028	tbz	w21, #0x1f, 0x307230
000000000030702c	add	x0, x20, #0x28
0000000000307030	bl	__ZNK5ccSet14CountTotalBitsEv
0000000000307034	mov	x21, x0
0000000000307038	str	w0, [x20, #0x7c]
000000000030703c	b	0x307230
0000000000307040	mov	x20, #0x0
0000000000307044	b	0x307304
0000000000307048	ldr	x8, [x20]
000000000030704c	ldr	x8, [x8, #0xc8]
0000000000307050	mov	x0, x20
0000000000307054	mov	x1, #0x0
0000000000307058	blr	x8
000000000030705c	mov	x22, x0
0000000000307060	cbz	x0, 0x30722c
0000000000307064	mov	w23, #0x0
0000000000307068	mov	w21, #0x0
000000000030706c	add	x26, sp, #0x70
0000000000307070	adrp	x24, 1693 ; 0x9a4000
0000000000307074	ldr	x24, [x24, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000307078	str	x22, [sp, #0x70]
000000000030707c	str	x26, [sp, #0x90]
0000000000307080	sub	x0, x29, #0x70
0000000000307084	add	x1, sp, #0x70
0000000000307088	add	x3, sp, #0x90
000000000030708c	add	x4, sp, #0x50
0000000000307090	mov	x2, x24
0000000000307094	bl	__ZNSt3__16__treeINS_12__value_typeIP10ccMolecule5ccSetEENS_19__map_value_compareIS3_S5_NS_4lessIS3_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS3_JRKNS_21piecewise_construct_tENS_5tupleIJOS3_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
0000000000307098	mov	x25, x0
000000000030709c	ldr	w8, [x0, #0x78]
00000000003070a0	cmn	w8, #0x1
00000000003070a4	b.eq	0x307208
00000000003070a8	add	x28, x25, #0x28
00000000003070ac	ldr	w27, [x25, #0x7c]
00000000003070b0	tbz	w27, #0x1f, 0x3070c4
00000000003070b4	mov	x0, x28
00000000003070b8	bl	__ZNK5ccSet14CountTotalBitsEv
00000000003070bc	mov	x27, x0
00000000003070c0	str	w0, [x25, #0x7c]
00000000003070c4	ldurb	w8, [x29, #-0xb9]
00000000003070c8	sxtb	w9, w8
00000000003070cc	ldur	x10, [x29, #-0xc8]
00000000003070d0	cmp	w9, #0x0
00000000003070d4	csel	x8, x10, x8, lt
00000000003070d8	cbz	x8, 0x3070e8
00000000003070dc	sub	x0, x29, #0xd0
00000000003070e0	mov	w1, #0x2c
00000000003070e4	bl	0x888d94 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE9push_backEc
00000000003070e8	add	x8, sp, #0x38
00000000003070ec	mov	x0, x28
00000000003070f0	bl	__ZNK5ccSet9SetToTextEv
00000000003070f4	add	x0, sp, #0x38
00000000003070f8	adrp	x1, 1564 ; 0x923000
00000000003070fc	add	x1, x1, #0x865 ; literal pool for: " [in component#"
0000000000307100	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
0000000000307104	ldr	q0, [x0]
0000000000307108	ldr	x8, [x0, #0x10]
000000000030710c	str	x8, [sp, #0x60]
0000000000307110	str	q0, [sp, #0x50]
0000000000307114	stp	xzr, xzr, [x0, #0x8]
0000000000307118	str	xzr, [x0]
000000000030711c	add	x8, sp, #0x20
0000000000307120	mov	x0, x23
0000000000307124	mov	x1, #0x0
0000000000307128	bl	__ZN2cs8NumToStrEiPKc
000000000030712c	ldrb	w8, [sp, #0x37]
0000000000307130	sxtb	w9, w8
0000000000307134	ldp	x10, x11, [sp, #0x20]
0000000000307138	cmp	w9, #0x0
000000000030713c	add	x9, sp, #0x20
0000000000307140	csel	x1, x10, x9, lt
0000000000307144	csel	x2, x11, x8, lt
0000000000307148	add	x0, sp, #0x50
000000000030714c	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
0000000000307150	ldr	q0, [x0]
0000000000307154	ldr	x8, [x0, #0x10]
0000000000307158	str	x8, [sp, #0x80]
000000000030715c	str	q0, [sp, #0x70]
0000000000307160	stp	xzr, xzr, [x0, #0x8]
0000000000307164	str	xzr, [x0]
0000000000307168	add	x0, sp, #0x70
000000000030716c	adrp	x1, 1552 ; 0x917000
0000000000307170	add	x1, x1, #0x857 ; literal pool for: "]"
0000000000307174	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
0000000000307178	ldr	q0, [x0]
000000000030717c	ldr	x8, [x0, #0x10]
0000000000307180	str	x8, [sp, #0xa0]
0000000000307184	str	q0, [sp, #0x90]
0000000000307188	stp	xzr, xzr, [x0, #0x8]
000000000030718c	str	xzr, [x0]
0000000000307190	ldrb	w8, [sp, #0xa7]
0000000000307194	sxtb	w9, w8
0000000000307198	ldp	x10, x11, [sp, #0x90]
000000000030719c	cmp	w9, #0x0
00000000003071a0	add	x9, sp, #0x90
00000000003071a4	csel	x1, x10, x9, lt
00000000003071a8	csel	x2, x11, x8, lt
00000000003071ac	sub	x0, x29, #0xd0
00000000003071b0	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000003071b4	ldrsb	w8, [sp, #0xa7]
00000000003071b8	tbz	w8, #0x1f, 0x3071c4
00000000003071bc	ldr	x0, [sp, #0x90]
```

### `FindPathB(ccMolecule const&, int, int, ccSet const&, ccSet const&, ccSet&, std::__1::vector<std::__1::vector<int, std::__1::allocator<int>>, std::__1::allocator<std::__1::vector<int, std::__1::allocator<int>>>>*, std::__1::vector<int, std::__1::allocator<int>>*)`

- **符号原名**：`__Z9FindPathBRK10ccMoleculeiiRK5ccSetS4_RS2_PNSt3__16vectorINS7_IiNS6_9allocatorIiEEEENS8_ISA_EEEEPSA_` (409 行, 来自 `CoreChemistry`)

```asm
00000000005be954	sub	sp, sp, #0x1f0
00000000005be958	stp	x28, x27, [sp, #0x190]
00000000005be95c	stp	x26, x25, [sp, #0x1a0]
00000000005be960	stp	x24, x23, [sp, #0x1b0]
00000000005be964	stp	x22, x21, [sp, #0x1c0]
00000000005be968	stp	x20, x19, [sp, #0x1d0]
00000000005be96c	stp	x29, x30, [sp, #0x1e0]
00000000005be970	add	x29, sp, #0x1e0
00000000005be974	stur	w2, [x29, #-0x5c]
00000000005be978	cbz	x6, 0x5beeb8
00000000005be97c	mov	x25, x7
00000000005be980	mov	x19, x6
00000000005be984	mov	x20, x5
00000000005be988	mov	x21, x4
00000000005be98c	mov	x22, x3
00000000005be990	mov	x26, x2
00000000005be994	mov	x23, x1
00000000005be998	mov	x24, x0
00000000005be99c	mov	x0, x4
00000000005be9a0	mov	x1, x2
00000000005be9a4	bl	__ZNK5ccSet5IsMemEi
00000000005be9a8	cbz	w0, 0x5beeb8
00000000005be9ac	mov	x0, x20
00000000005be9b0	mov	x1, x26
00000000005be9b4	bl	__ZNK5ccSet5IsMemEi
00000000005be9b8	tbnz	w0, #0x0, 0x5beeb8
00000000005be9bc	cbnz	x25, 0x5bea88
00000000005be9c0	mov	x0, x19
00000000005be9c4	ldr	x9, [x0, #0x10]!
00000000005be9c8	ldur	x10, [x0, #-0x8]
00000000005be9cc	cmp	x10, x9
00000000005be9d0	b.hs	0x5be9e8
00000000005be9d4	add	x8, x10, #0x18
00000000005be9d8	stp	xzr, xzr, [x10, #0x8]
00000000005be9dc	str	xzr, [x10]
00000000005be9e0	str	x8, [x19, #0x8]
00000000005be9e4	b	0x5bea84
00000000005be9e8	mov	x8, #-0x5555555555555556
00000000005be9ec	movk	x8, #0xaaa, lsl #48
00000000005be9f0	ldr	x11, [x19]
00000000005be9f4	sub	x10, x10, x11
00000000005be9f8	asr	x10, x10, #3
00000000005be9fc	mov	x12, #-0x5555555555555556
00000000005bea00	movk	x12, #0xaaab
00000000005bea04	mul	x25, x10, x12
00000000005bea08	add	x10, x25, #0x1
00000000005bea0c	cmp	x10, x8
00000000005bea10	b.hi	0x5beee4
00000000005bea14	sub	x9, x9, x11
00000000005bea18	asr	x9, x9, #3
00000000005bea1c	mul	x9, x9, x12
00000000005bea20	lsl	x11, x9, #1
00000000005bea24	cmp	x11, x10
00000000005bea28	csel	x10, x11, x10, hi
00000000005bea2c	mov	x11, #0x5555555555555555
00000000005bea30	movk	x11, #0x555, lsl #48
00000000005bea34	cmp	x9, x11
00000000005bea38	csel	x1, x10, x8, lo
00000000005bea3c	stur	x0, [x29, #-0x98]
00000000005bea40	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorINS_6vectorIiNS1_IiEEEEEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS8_m
00000000005bea44	mov	w8, #0x18
00000000005bea48	madd	x9, x25, x8, x0
00000000005bea4c	stp	x0, x9, [x29, #-0xb8]
00000000005bea50	madd	x8, x1, x8, x0
00000000005bea54	stp	x9, x8, [x29, #-0xa8]
00000000005bea58	stp	xzr, xzr, [x9]
00000000005bea5c	str	xzr, [x9, #0x10]
00000000005bea60	ldur	x8, [x29, #-0xa8]
00000000005bea64	add	x8, x8, #0x18
00000000005bea68	stur	x8, [x29, #-0xa8]
00000000005bea6c	sub	x1, x29, #0xb8
00000000005bea70	mov	x0, x19
00000000005bea74	bl	__ZNSt3__16vectorINS0_IiNS_9allocatorIiEEEENS1_IS3_EEE26__swap_out_circular_bufferERNS_14__split_bufferIS3_RS4_EE
00000000005bea78	sub	x0, x29, #0xb8
00000000005bea7c	bl	__ZNSt3__114__split_bufferINS_6vectorIiNS_9allocatorIiEEEERNS2_IS4_EEED2Ev
00000000005bea80	ldr	x8, [x19, #0x8]
00000000005bea84	sub	x25, x8, #0x18
00000000005bea88	sub	x8, x29, #0xb8
00000000005bea8c	sub	x1, x29, #0x5c
00000000005bea90	mov	x0, x24
00000000005bea94	bl	__Z10ccAlpha_BARK10ccMoleculeRKi
00000000005bea98	ldp	x8, x9, [x25]
00000000005bea9c	cmp	x8, x9
00000000005beaa0	b.eq	0x5beaf4
00000000005beaa4	add	x8, sp, #0xd0
00000000005beaa8	mov	x0, x24
00000000005beaac	mov	x1, x20
00000000005beab0	bl	__Z10ccAlpha_BARK10ccMoleculeRK5ccSet
00000000005beab4	sub	x0, x29, #0xb8
00000000005beab8	add	x1, sp, #0xd0
00000000005beabc	bl	__ZN5ccSetmIERKS_
00000000005beac0	add	x0, sp, #0xd0
00000000005beac4	bl	__ZN5ccSetD1Ev
00000000005beac8	sub	x0, x29, #0xb8
00000000005beacc	mov	w1, #-0x1
00000000005bead0	bl	__ZNK5ccSet7NextMemEi
00000000005bead4	mov	x26, x0
00000000005bead8	mov	x8, x25
00000000005beadc	ldr	x10, [x8, #0x10]!
00000000005beae0	ldur	x9, [x8, #-0x8]
00000000005beae4	cmp	x9, x10
00000000005beae8	b.hs	0x5beb24
00000000005beaec	str	w26, [x9], #0x4
00000000005beaf0	b	0x5bec40
00000000005beaf4	sub	x0, x29, #0xb8
00000000005beaf8	mov	x1, x23
00000000005beafc	mov	w2, #0x0
00000000005beb00	bl	__ZN5ccSet6SetMemEib
00000000005beb04	mov	x26, x25
00000000005beb08	ldr	x8, [x26, #0x10]!
00000000005beb0c	ldur	x9, [x26, #-0x8]
00000000005beb10	cmp	x9, x8
00000000005beb14	b.eq	0x5beb74
00000000005beb18	str	w23, [x9], #0x4
00000000005beb1c	str	x9, [x25, #0x8]
00000000005beb20	b	0x5bec20
00000000005beb24	ldr	x0, [x25]
00000000005beb28	sub	x11, x9, x0
00000000005beb2c	asr	x27, x11, #2
00000000005beb30	add	x11, x27, #0x1
00000000005beb34	lsr	x12, x11, #62
00000000005beb38	cbnz	x12, 0x5beed8
00000000005beb3c	mov	x12, #0x7ffffffffffffffc
00000000005beb40	sub	x10, x10, x0
00000000005beb44	asr	x13, x10, #1
00000000005beb48	cmp	x13, x11
00000000005beb4c	csel	x11, x13, x11, hi
00000000005beb50	cmp	x10, x12
00000000005beb54	mov	x10, #0x3fffffffffffffff
00000000005beb58	csel	x1, x11, x10, lo
00000000005beb5c	cbz	x1, 0x5bebc0
00000000005beb60	mov	x0, x8
00000000005beb64	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIiEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
00000000005beb68	mov	x8, x0
00000000005beb6c	ldp	x0, x9, [x25]
00000000005beb70	b	0x5bebc4
00000000005beb74	ldr	x0, [x25]
00000000005beb78	sub	x8, x9, x0
00000000005beb7c	asr	x27, x8, #2
00000000005beb80	add	x10, x27, #0x1
00000000005beb84	lsr	x11, x10, #62
00000000005beb88	cbnz	x11, 0x5beef8
00000000005beb8c	asr	x11, x8, #1
00000000005beb90	cmp	x11, x10
00000000005beb94	csel	x10, x11, x10, hi
00000000005beb98	mov	x11, #0x7ffffffffffffffc
00000000005beb9c	mov	x12, #0x3fffffffffffffff
00000000005beba0	cmp	x8, x11
00000000005beba4	csel	x1, x10, x12, lo
00000000005beba8	cbz	x1, 0x5bebe8
00000000005bebac	mov	x0, x26
00000000005bebb0	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIiEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
00000000005bebb4	mov	x8, x0
00000000005bebb8	ldp	x0, x9, [x25]
00000000005bebbc	b	0x5bebec
00000000005bebc0	mov	x8, #0x0
00000000005bebc4	add	x10, x8, x27, lsl #2
00000000005bebc8	add	x8, x8, x1, lsl #2
00000000005bebcc	mov	x11, x10
00000000005bebd0	str	w26, [x11], #0x4
00000000005bebd4	cmp	x9, x0
00000000005bebd8	b.eq	0x5becc0
00000000005bebdc	ldr	w12, [x9, #-0x4]!
00000000005bebe0	str	w12, [x10, #-0x4]!
00000000005bebe4	b	0x5bebd4
00000000005bebe8	mov	x8, #0x0
00000000005bebec	add	x10, x8, x27, lsl #2
00000000005bebf0	add	x8, x8, x1, lsl #2
00000000005bebf4	mov	x11, x10
00000000005bebf8	str	w23, [x11], #0x4
00000000005bebfc	cmp	x9, x0
00000000005bec00	b.eq	0x5bec10
00000000005bec04	ldr	w12, [x9, #-0x4]!
00000000005bec08	str	w12, [x10, #-0x4]!
00000000005bec0c	b	0x5bebfc
00000000005bec10	stp	x10, x11, [x25]
00000000005bec14	str	x8, [x25, #0x10]
00000000005bec18	cbz	x0, 0x5bec20
00000000005bec1c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005bec20	sub	x0, x29, #0xb8
00000000005bec24	mov	w1, #-0x1
00000000005bec28	bl	__ZNK5ccSet7NextMemEi
00000000005bec2c	mov	x27, x0
00000000005bec30	ldp	x9, x8, [x25, #0x8]
00000000005bec34	cmp	x9, x8
00000000005bec38	b.hs	0x5bec48
00000000005bec3c	str	w27, [x9], #0x4
00000000005bec40	str	x9, [x25, #0x8]
00000000005bec44	b	0x5becd0
00000000005bec48	ldr	x0, [x25]
00000000005bec4c	sub	x10, x9, x0
00000000005bec50	asr	x28, x10, #2
00000000005bec54	add	x10, x28, #0x1
00000000005bec58	lsr	x11, x10, #62
00000000005bec5c	cbnz	x11, 0x5beeec
00000000005bec60	mov	x11, #0x7ffffffffffffffc
00000000005bec64	sub	x8, x8, x0
00000000005bec68	asr	x12, x8, #1
00000000005bec6c	cmp	x12, x10
00000000005bec70	csel	x10, x12, x10, hi
00000000005bec74	cmp	x8, x11
00000000005bec78	mov	x8, #0x3fffffffffffffff
00000000005bec7c	csel	x1, x10, x8, lo
00000000005bec80	cbz	x1, 0x5bec98
00000000005bec84	mov	x0, x26
00000000005bec88	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIiEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
00000000005bec8c	mov	x8, x0
00000000005bec90	ldp	x0, x9, [x25]
00000000005bec94	b	0x5bec9c
00000000005bec98	mov	x8, #0x0
00000000005bec9c	add	x10, x8, x28, lsl #2
00000000005beca0	add	x8, x8, x1, lsl #2
00000000005beca4	mov	x11, x10
00000000005beca8	str	w27, [x11], #0x4
00000000005becac	cmp	x9, x0
00000000005becb0	b.eq	0x5becc0
00000000005becb4	ldr	w12, [x9, #-0x4]!
00000000005becb8	str	w12, [x10, #-0x4]!
00000000005becbc	b	0x5becac
00000000005becc0	stp	x10, x11, [x25]
00000000005becc4	str	x8, [x25, #0x10]
00000000005becc8	cbz	x0, 0x5becd0
00000000005beccc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005becd0	ldr	x8, [x25, #0x8]
00000000005becd4	ldur	w8, [x8, #-0x4]
00000000005becd8	tbnz	w8, #0x1f, 0x5beeb0
00000000005becdc	ldur	w1, [x29, #-0x5c]
00000000005bece0	mov	x0, x20
00000000005bece4	mov	w2, #0x1
00000000005bece8	bl	__ZN5ccSet6SetMemEib
00000000005becec	ldr	x8, [x25, #0x8]
00000000005becf0	sub	x1, x8, #0x4
00000000005becf4	add	x8, sp, #0x78
00000000005becf8	mov	x0, x24
00000000005becfc	bl	__Z10ccAlpha_ABRK10ccMoleculeRKi
00000000005bed00	add	x8, sp, #0x20
00000000005bed04	mov	x0, x21
00000000005bed08	mov	x1, x20
00000000005bed0c	bl	__ZNK5ccSetmiERKS_
00000000005bed10	add	x8, sp, #0xd0
00000000005bed14	add	x0, sp, #0x78
00000000005bed18	add	x1, sp, #0x20
00000000005bed1c	bl	__ZNK5ccSetanERKS_
00000000005bed20	add	x0, sp, #0x20
00000000005bed24	bl	__ZN5ccSetD1Ev
00000000005bed28	add	x0, sp, #0x78
00000000005bed2c	bl	__ZN5ccSetD1Ev
00000000005bed30	add	x8, sp, #0x78
00000000005bed34	sub	x1, x29, #0x5c
00000000005bed38	mov	x0, x24
```

### `CountUniqueFrags(ccMolecule const&, std::__1::map<ccSet, double, std::__1::less<ccSet>, std::__1::allocator<std::__1::pair<ccSet const, double>>> const&)`

- **符号原名**：`__Z16CountUniqueFragsRK10ccMoleculeRKNSt3__13mapI5ccSetdNS2_4lessIS4_EENS2_9allocatorINS2_4pairIKS4_dEEEEEE` (383 行, 来自 `CoreChemistry`)

```asm
000000000029003c	sub	sp, sp, #0x100
0000000000290040	stp	x28, x27, [sp, #0xa0]
0000000000290044	stp	x26, x25, [sp, #0xb0]
0000000000290048	stp	x24, x23, [sp, #0xc0]
000000000029004c	stp	x22, x21, [sp, #0xd0]
0000000000290050	stp	x20, x19, [sp, #0xe0]
0000000000290054	stp	x29, x30, [sp, #0xf0]
0000000000290058	add	x29, sp, #0xf0
000000000029005c	ldr	x19, [x1, #0x10]
0000000000290060	cmp	x19, #0x2
0000000000290064	b.lo	0x29052c
0000000000290068	mov	x21, x1
000000000029006c	sub	x8, x29, #0x70
0000000000290070	add	x8, x8, #0x8
0000000000290074	stp	xzr, xzr, [x29, #-0x68]
0000000000290078	str	x8, [sp, #0x8]
000000000029007c	stur	x8, [x29, #-0x70]
0000000000290080	ldr	x26, [x21], #0x8
0000000000290084	cmp	x26, x21
0000000000290088	b.eq	0x290520
000000000029008c	mov	x20, x0
0000000000290090	add	x24, sp, #0x10
0000000000290094	adrp	x22, 1812 ; 0x9a4000
0000000000290098	ldr	x22, [x22, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000029009c	add	x23, x26, #0x20
00000000002900a0	ldr	w0, [x26, #0x74]
00000000002900a4	tbz	w0, #0x1f, 0x2900b4
00000000002900a8	mov	x0, x23
00000000002900ac	bl	__ZNK5ccSet14CountTotalBitsEv
00000000002900b0	str	w0, [x26, #0x74]
00000000002900b4	str	w0, [sp, #0x10]
00000000002900b8	str	x24, [sp, #0x30]
00000000002900bc	sub	x0, x29, #0x70
00000000002900c0	add	x1, sp, #0x10
00000000002900c4	add	x3, sp, #0x30
00000000002900c8	add	x4, sp, #0x68
00000000002900cc	mov	x2, x22
00000000002900d0	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_6vectorI5ccSetNS_9allocatorIS3_EEEEEENS_19__map_value_compareIiS7_NS_4lessIiEELb1EEENS4_IS7_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJOiEEENSI_IJEEEEEENS_4pairINS_15__tree_iteratorIS7_PNS_11__tree_nodeIS7_PvEElEEbEERKT_DpOT0_
00000000002900d4	add	x0, x0, #0x28
00000000002900d8	mov	x1, x23
00000000002900dc	bl	__ZNSt3__16vectorI5ccSetNS_9allocatorIS1_EEE9push_backB8ue170006ERKS1_
00000000002900e0	ldr	x9, [x26, #0x8]
00000000002900e4	cbz	x9, 0x2900f8
00000000002900e8	mov	x8, x9
00000000002900ec	ldr	x9, [x9]
00000000002900f0	cbnz	x9, 0x2900e8
00000000002900f4	b	0x29010c
00000000002900f8	ldr	x8, [x26, #0x10]
00000000002900fc	ldr	x9, [x8]
0000000000290100	cmp	x9, x26
0000000000290104	mov	x26, x8
0000000000290108	b.ne	0x2900f8
000000000029010c	mov	x26, x8
0000000000290110	cmp	x8, x21
0000000000290114	b.ne	0x29009c
0000000000290118	ldur	x27, [x29, #-0x70]
000000000029011c	ldr	x8, [sp, #0x8]
0000000000290120	cmp	x27, x8
0000000000290124	b.eq	0x290520
0000000000290128	add	x8, sp, #0x68
000000000029012c	add	x21, x8, #0x10
0000000000290130	add	x8, sp, #0x50
0000000000290134	add	x22, x8, #0x10
0000000000290138	mov	x28, #0x7ffffffffffffff8
000000000029013c	mov	x26, #0x1fffffffffffffff
0000000000290140	ldp	x23, x8, [x27, #0x28]
0000000000290144	sub	x9, x8, x23
0000000000290148	asr	x9, x9, #3
000000000029014c	mov	x10, #0x8ba3
0000000000290150	movk	x10, #0xba2e, lsl #16
0000000000290154	movk	x10, #0xa2e8, lsl #32
0000000000290158	movk	x10, #0x2e8b, lsl #48
000000000029015c	mul	x9, x9, x10
0000000000290160	cmp	x9, #0x2
0000000000290164	b.lo	0x2904e4
0000000000290168	stp	xzr, xzr, [sp, #0x68]
000000000029016c	str	xzr, [sp, #0x78]
0000000000290170	cmp	x23, x8
0000000000290174	b.eq	0x290494
0000000000290178	mov	w0, #0x118
000000000029017c	bl	0x889298 ; symbol stub for: __Znwm
0000000000290180	mov	x24, x0
0000000000290184	strb	wzr, [sp]
0000000000290188	mov	x1, x20
000000000029018c	mov	x2, x23
0000000000290190	mov	x3, #0x0
0000000000290194	mov	x4, #0x0
0000000000290198	mov	x5, #0x0
000000000029019c	mov	x6, #0x0
00000000002901a0	mov	x7, #0x0
00000000002901a4	bl	__ZN10ccMoleculeC1ERKS_RK5ccSetPS3_PNSt3__16vectorIiNS6_9allocatorIiEEEESB_SB_SB_b
00000000002901a8	ldr	x8, [x24]
00000000002901ac	ldr	x8, [x8, #0x70]
00000000002901b0	mov	x0, x24
00000000002901b4	mov	w1, #0x1
00000000002901b8	blr	x8
00000000002901bc	ldp	x9, x8, [sp, #0x70]
00000000002901c0	cmp	x9, x8
00000000002901c4	b.hs	0x2901d4
00000000002901c8	str	x24, [x9], #0x8
00000000002901cc	str	x9, [sp, #0x70]
00000000002901d0	b	0x29025c
00000000002901d4	ldr	x10, [sp, #0x68]
00000000002901d8	sub	x9, x9, x10
00000000002901dc	asr	x25, x9, #3
00000000002901e0	add	x9, x25, #0x1
00000000002901e4	lsr	x11, x9, #61
00000000002901e8	cbnz	x11, 0x29055c
00000000002901ec	sub	x8, x8, x10
00000000002901f0	asr	x10, x8, #2
00000000002901f4	cmp	x10, x9
00000000002901f8	csel	x9, x10, x9, hi
00000000002901fc	cmp	x8, x28
0000000000290200	csel	x1, x9, x26, lo
0000000000290204	cbz	x1, 0x290214
0000000000290208	mov	x0, x21
000000000029020c	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP10ccMoleculeEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
0000000000290210	b	0x290218
0000000000290214	mov	x0, #0x0
0000000000290218	add	x9, x0, x25, lsl #3
000000000029021c	mov	x10, x9
0000000000290220	str	x24, [x10], #0x8
0000000000290224	ldp	x11, x8, [sp, #0x68]
0000000000290228	cmp	x8, x11
000000000029022c	b.eq	0x290244
0000000000290230	ldr	x12, [x8, #-0x8]!
0000000000290234	str	x12, [x9, #-0x8]!
0000000000290238	cmp	x8, x11
000000000029023c	b.ne	0x290230
0000000000290240	ldr	x8, [sp, #0x68]
0000000000290244	add	x11, x0, x1, lsl #3
0000000000290248	stp	x9, x10, [sp, #0x68]
000000000029024c	str	x11, [sp, #0x78]
0000000000290250	cbz	x8, 0x29025c
0000000000290254	mov	x0, x8
0000000000290258	bl	0x889280 ; symbol stub for: __ZdlPv
000000000029025c	add	x23, x23, #0x58
0000000000290260	ldr	x8, [x27, #0x30]
0000000000290264	cmp	x23, x8
0000000000290268	b.ne	0x290178
000000000029026c	ldp	x23, x8, [sp, #0x68]
0000000000290270	stp	xzr, xzr, [sp, #0x50]
0000000000290274	str	xzr, [sp, #0x60]
0000000000290278	cmp	x23, x8
000000000029027c	b.eq	0x29049c
0000000000290280	ldp	x8, x9, [sp, #0x58]
0000000000290284	cmp	x8, x9
0000000000290288	b.eq	0x29029c
000000000029028c	ldr	x9, [x23]
0000000000290290	str	x9, [x8], #0x8
0000000000290294	str	x8, [sp, #0x58]
0000000000290298	b	0x290324
000000000029029c	ldr	x9, [sp, #0x50]
00000000002902a0	sub	x8, x8, x9
00000000002902a4	asr	x24, x8, #3
00000000002902a8	add	x9, x24, #0x1
00000000002902ac	lsr	x10, x9, #61
00000000002902b0	cbnz	x10, 0x290568
00000000002902b4	asr	x10, x8, #2
00000000002902b8	cmp	x10, x9
00000000002902bc	csel	x9, x10, x9, hi
00000000002902c0	cmp	x8, x28
00000000002902c4	csel	x1, x9, x26, lo
00000000002902c8	cbz	x1, 0x2902d8
00000000002902cc	mov	x0, x22
00000000002902d0	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP10ccMoleculeEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
00000000002902d4	b	0x2902dc
00000000002902d8	mov	x0, #0x0
00000000002902dc	add	x9, x0, x24, lsl #3
00000000002902e0	ldr	x8, [x23]
00000000002902e4	mov	x10, x9
00000000002902e8	str	x8, [x10], #0x8
00000000002902ec	ldp	x11, x8, [sp, #0x50]
00000000002902f0	cmp	x8, x11
00000000002902f4	b.eq	0x29030c
00000000002902f8	ldr	x12, [x8, #-0x8]!
00000000002902fc	str	x12, [x9, #-0x8]!
0000000000290300	cmp	x8, x11
0000000000290304	b.ne	0x2902f8
0000000000290308	ldr	x8, [sp, #0x50]
000000000029030c	add	x11, x0, x1, lsl #3
0000000000290310	stp	x9, x10, [sp, #0x50]
0000000000290314	str	x11, [sp, #0x60]
0000000000290318	cbz	x8, 0x290324
000000000029031c	mov	x0, x8
0000000000290320	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000290324	ldr	x24, [x23]
0000000000290328	add	x0, sp, #0x10
000000000029032c	mov	w1, #0x1
0000000000290330	bl	__ZN15ccSearchOptionsC2Eb
0000000000290334	add	x0, sp, #0x30
0000000000290338	add	x3, sp, #0x10
000000000029033c	mov	x1, x24
0000000000290340	mov	w2, #0x1
0000000000290344	mov	x4, #0x0
0000000000290348	mov	w5, #0x1
000000000029034c	mov	w6, #0x0
0000000000290350	bl	__ZN4ABASC1ERK20ccMoleculeOrReactionbRK15ccSearchOptionsP14csTimeout_Basebt
0000000000290354	ldr	x24, [sp, #0x68]
0000000000290358	ldr	x8, [sp, #0x70]
000000000029035c	cmp	x24, x8
0000000000290360	b.eq	0x290464
0000000000290364	ldp	x8, x9, [sp, #0x50]
0000000000290368	ldr	x1, [x24]
000000000029036c	cmp	x8, x9
0000000000290370	b.eq	0x290394
0000000000290374	mov	w10, #0x0
0000000000290378	ldr	x11, [x8], #0x8
000000000029037c	cmp	x1, x11
0000000000290380	cset	w11, eq
0000000000290384	orr	w10, w11, w10
0000000000290388	cmp	x8, x9
000000000029038c	b.ne	0x290378
0000000000290390	tbnz	w10, #0x0, 0x29045c
0000000000290394	add	x0, sp, #0x30
0000000000290398	mov	x2, #0x0
000000000029039c	mov	x3, #0x0
00000000002903a0	mov	x4, #0x0
00000000002903a4	mov	x5, #0x0
00000000002903a8	mov	w6, #0x1
00000000002903ac	bl	__ZN8ABASBase9ssMatchesERK20ccMoleculeOrReactionPFbRK22AbasHitMapPerComponentPvES6_PK5ccSetSB_b
00000000002903b0	cbz	w0, 0x29045c
00000000002903b4	ldp	x8, x9, [sp, #0x58]
00000000002903b8	cmp	x8, x9
00000000002903bc	b.eq	0x2903d0
00000000002903c0	ldr	x9, [x24]
00000000002903c4	str	x9, [x8], #0x8
00000000002903c8	str	x8, [sp, #0x58]
00000000002903cc	b	0x290458
00000000002903d0	ldr	x9, [sp, #0x50]
00000000002903d4	sub	x8, x8, x9
00000000002903d8	asr	x25, x8, #3
00000000002903dc	add	x9, x25, #0x1
00000000002903e0	lsr	x10, x9, #61
00000000002903e4	cbnz	x10, 0x290550
00000000002903e8	asr	x10, x8, #2
00000000002903ec	cmp	x10, x9
00000000002903f0	csel	x9, x10, x9, hi
00000000002903f4	cmp	x8, x28
00000000002903f8	csel	x1, x9, x26, lo
00000000002903fc	cbz	x1, 0x29040c
0000000000290400	mov	x0, x22
0000000000290404	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP10ccMoleculeEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
0000000000290408	b	0x290410
000000000029040c	mov	x0, #0x0
0000000000290410	add	x9, x0, x25, lsl #3
0000000000290414	ldr	x8, [x24]
0000000000290418	mov	x10, x9
000000000029041c	str	x8, [x10], #0x8
0000000000290420	ldp	x11, x8, [sp, #0x50]
```

### `ccCollapseToSuperatom(ccMolecule&, ccSet const&, char const*, bool, bool, std::__1::vector<int, std::__1::allocator<int>>*, std::__1::vector<int, std::__1::allocator<int>>*)`

- **符号原名**：`__Z21ccCollapseToSuperatomR10ccMoleculeRK5ccSetPKcbbPNSt3__16vectorIiNS6_9allocatorIiEEEESB_` (381 行, 来自 `CoreChemistry`)

```asm
000000000049df20	sub	sp, sp, #0xe0
000000000049df24	stp	x28, x27, [sp, #0x80]
000000000049df28	stp	x26, x25, [sp, #0x90]
000000000049df2c	stp	x24, x23, [sp, #0xa0]
000000000049df30	stp	x22, x21, [sp, #0xb0]
000000000049df34	stp	x20, x19, [sp, #0xc0]
000000000049df38	stp	x29, x30, [sp, #0xd0]
000000000049df3c	add	x29, sp, #0xd0
000000000049df40	mov	x19, x6
000000000049df44	mov	x25, x5
000000000049df48	str	w4, [sp, #0x14]
000000000049df4c	str	w3, [sp, #0x2c]
000000000049df50	mov	x22, x2
000000000049df54	mov	x21, x1
000000000049df58	mov	x20, x0
000000000049df5c	mov	w1, #0x20
000000000049df60	mov	w2, #0x10
000000000049df64	mov	w3, #0x0
000000000049df68	mov	x4, #0x0
000000000049df6c	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
000000000049df70	str	x0, [sp, #0x30]
000000000049df74	mov	x0, x20
000000000049df78	bl	__ZNK10ccMolecule12GetAlphaSetsEv
000000000049df7c	mov	x23, x0
000000000049df80	mov	x0, x21
000000000049df84	mov	w1, #-0x1
000000000049df88	bl	__ZNK5ccSet7NextMemEi
000000000049df8c	cmn	w0, #0x1
000000000049df90	b.eq	0x49e024
000000000049df94	add	x26, x23, #0x38
000000000049df98	mov	w24, #0x38
000000000049df9c	sxtw	x27, w0
000000000049dfa0	ldr	x8, [sp, #0x30]
000000000049dfa4	ldr	x8, [x8, #0x38]
000000000049dfa8	smull	x9, w0, w24
000000000049dfac	ldr	w9, [x8, x9]
000000000049dfb0	cmp	w9, #0x1
000000000049dfb4	b.lt	0x49e010
000000000049dfb8	mov	x28, #0x0
000000000049dfbc	smaddl	x8, w27, w24, x8
000000000049dfc0	ldr	x8, [x8, #0x28]
000000000049dfc4	ldr	w23, [x8, x28, lsl #2]
000000000049dfc8	mov	x0, x21
000000000049dfcc	mov	x1, x23
000000000049dfd0	bl	__ZNK5ccSet5IsMemEi
000000000049dfd4	tbnz	w0, #0x0, 0x49dff4
000000000049dfd8	mov	x0, x26
000000000049dfdc	mov	x1, x23
000000000049dfe0	bl	__ZNK10ccSetArrayixEi
000000000049dfe4	mov	x1, x21
000000000049dfe8	bl	__ZNK5ccSet16IntersectionSizeERKS_
000000000049dfec	cmp	w0, #0x1
000000000049dff0	b.ne	0x49e0b8
000000000049dff4	add	x28, x28, #0x1
000000000049dff8	ldr	x8, [sp, #0x30]
000000000049dffc	ldr	x8, [x8, #0x38]
000000000049e000	smull	x9, w27, w24
000000000049e004	ldrsw	x9, [x8, x9]
000000000049e008	cmp	x28, x9
000000000049e00c	b.lt	0x49dfbc
000000000049e010	mov	x0, x21
000000000049e014	mov	x1, x27
000000000049e018	bl	__ZNK5ccSet7NextMemEi
000000000049e01c	cmn	w0, #0x1
000000000049e020	b.ne	0x49df9c
000000000049e024	stp	xzr, xzr, [sp, #0x58]
000000000049e028	str	xzr, [sp, #0x68]
000000000049e02c	add	x8, sp, #0x58
000000000049e030	cmp	x25, #0x0
000000000049e034	csel	x23, x8, x25, eq
000000000049e038	mov	w0, #0x118
000000000049e03c	bl	0x889298 ; symbol stub for: __Znwm
000000000049e040	strb	wzr, [sp]
000000000049e044	str	x0, [sp, #0x8]
000000000049e048	mov	x1, x20
000000000049e04c	mov	x2, x21
000000000049e050	mov	x3, #0x0
000000000049e054	mov	x4, x23
000000000049e058	mov	x5, x19
000000000049e05c	mov	x6, #0x0
000000000049e060	mov	x7, #0x0
000000000049e064	bl	__ZN10ccMoleculeC1ERKS_RK5ccSetPS3_PNSt3__16vectorIiNS6_9allocatorIiEEEESB_SB_SB_b
000000000049e068	mov	w0, #0x198
000000000049e06c	bl	0x889298 ; symbol stub for: __Znwm
000000000049e070	mov	x27, x0
000000000049e074	ldr	x1, [sp, #0x8]
000000000049e078	mov	w2, #-0x1
000000000049e07c	mov	w3, #0x1
000000000049e080	bl	__ZN11ccSuperatomC1ERK10ccMoleculei17TransferOwnership
000000000049e084	mov	x0, x20
000000000049e088	mov	x1, x27
000000000049e08c	bl	__ZN10ccMolecule9AddAnAtomEP6ccAtom
000000000049e090	mov	x24, x0
000000000049e094	str	w0, [x27, #0x178]
000000000049e098	cbz	x22, 0x49e0d4
000000000049e09c	add	x0, sp, #0x40
000000000049e0a0	mov	x1, x22
000000000049e0a4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000049e0a8	add	x1, sp, #0x40
000000000049e0ac	mov	x0, x27
000000000049e0b0	bl	__ZN6ccAtom8SetLabelERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000049e0b4	b	0x49e1b4
000000000049e0b8	adrp	x0, 1367 ; 0x9f5000
000000000049e0bc	add	x0, x0, #0xfe0
000000000049e0c0	adrp	x1, 1164 ; 0x92a000
000000000049e0c4	add	x1, x1, #0x7f0 ; literal pool for: "Group is bonded to external atoms at several points: cannot be contracted to nickname"
000000000049e0c8	bl	__ZN13ccLoggerClass11InformationEPKcz
000000000049e0cc	mov	w19, #-0x1
000000000049e0d0	b	0x49e430
000000000049e0d4	ldr	w0, [x21, #0x54]
000000000049e0d8	tbz	w0, #0x1f, 0x49e0e8
000000000049e0dc	mov	x0, x21
000000000049e0e0	bl	__ZNK5ccSet14CountTotalBitsEv
000000000049e0e4	str	w0, [x21, #0x54]
000000000049e0e8	cmp	w0, #0x1
000000000049e0ec	b.ne	0x49e14c
000000000049e0f0	mov	x0, x21
000000000049e0f4	mov	w1, #-0x1
000000000049e0f8	bl	__ZNK5ccSet7NextMemEi
000000000049e0fc	mov	x1, x0
000000000049e100	ldr	x8, [x20]
000000000049e104	ldr	x8, [x8, #0x190]
000000000049e108	mov	x0, x20
000000000049e10c	blr	x8
000000000049e110	mov	x19, x0
000000000049e114	bl	__ZNK6ccAtom8GetLabelEv
000000000049e118	ldrb	w8, [x0, #0x17]
000000000049e11c	sxtb	w9, w8
000000000049e120	ldr	x10, [x0, #0x8]
000000000049e124	cmp	w9, #0x0
000000000049e128	csel	x8, x10, x8, lt
000000000049e12c	cbz	x8, 0x49e16c
000000000049e130	mov	x0, x19
000000000049e134	bl	__ZNK6ccAtom8GetLabelEv
000000000049e138	ldrsb	w8, [x0, #0x17]
000000000049e13c	ldr	x9, [x0]
000000000049e140	cmp	w8, #0x0
000000000049e144	csel	x1, x9, x0, lt
000000000049e148	b	0x49e174
000000000049e14c	adrp	x1, 1147 ; 0x919000
000000000049e150	add	x1, x1, #0x582 ; literal pool for: "*"
000000000049e154	add	x0, sp, #0x40
000000000049e158	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000049e15c	add	x1, sp, #0x40
000000000049e160	mov	x0, x27
000000000049e164	bl	__ZN6ccAtom8SetLabelERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000049e168	b	0x49e1b4
000000000049e16c	adrp	x1, 1147 ; 0x919000
000000000049e170	add	x1, x1, #0x582 ; literal pool for: "*"
000000000049e174	add	x0, sp, #0x40
000000000049e178	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000049e17c	add	x1, sp, #0x40
000000000049e180	mov	x0, x27
000000000049e184	bl	__ZN6ccAtom8SetLabelERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000049e188	ldrsb	w8, [sp, #0x57]
000000000049e18c	tbz	w8, #0x1f, 0x49e198
000000000049e190	ldr	x0, [sp, #0x40]
000000000049e194	bl	0x889280 ; symbol stub for: __ZdlPv
000000000049e198	adrp	x1, 1143 ; 0x915000
000000000049e19c	add	x1, x1, #0x2f9 ; literal pool for: ""
000000000049e1a0	add	x0, sp, #0x40
000000000049e1a4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000049e1a8	add	x1, sp, #0x40
000000000049e1ac	mov	x0, x19
000000000049e1b0	bl	__ZN6ccAtom8SetLabelERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000049e1b4	ldrsb	w8, [sp, #0x57]
000000000049e1b8	tbz	w8, #0x1f, 0x49e1c4
000000000049e1bc	ldr	x0, [sp, #0x40]
000000000049e1c0	bl	0x889280 ; symbol stub for: __ZdlPv
000000000049e1c4	mov	x0, x21
000000000049e1c8	mov	w1, #-0x1
000000000049e1cc	bl	__ZNK5ccSet7NextMemEi
000000000049e1d0	mov	x1, x0
000000000049e1d4	str	w24, [sp, #0x28]
000000000049e1d8	add	x8, x27, #0x60
000000000049e1dc	stp	x23, x8, [sp, #0x18]
000000000049e1e0	add	x8, sp, #0x40
000000000049e1e4	add	x22, x8, #0x8
000000000049e1e8	mov	w28, #0x38
000000000049e1ec	str	w1, [sp, #0x3c]
000000000049e1f0	cmn	w1, #0x1
000000000049e1f4	b.eq	0x49e3c8
000000000049e1f8	ldr	x8, [sp, #0x30]
000000000049e1fc	ldr	x8, [x8, #0x38]
000000000049e200	smull	x9, w1, w28
000000000049e204	ldr	w9, [x8, x9]
000000000049e208	cmp	w9, #0x1
000000000049e20c	b.lt	0x49e3b8
000000000049e210	mov	x24, #0x0
000000000049e214	sxtw	x9, w1
000000000049e218	ldr	x10, [x23]
000000000049e21c	ldr	w26, [x10, w1, sxtw #2]
000000000049e220	madd	x8, x9, x28, x8
000000000049e224	ldp	x9, x8, [x8, #0x28]
000000000049e228	ldr	w19, [x9, x24, lsl #2]
000000000049e22c	ldr	w25, [x8, x24, lsl #2]
000000000049e230	mov	x0, x21
000000000049e234	mov	x1, x19
000000000049e238	bl	__ZNK5ccSet5IsMemEi
000000000049e23c	tbnz	w0, #0x0, 0x49e390
000000000049e240	ldr	w8, [sp, #0x2c]
000000000049e244	cbz	w8, 0x49e2d8
000000000049e248	movi	d0, #0000000000000000
000000000049e24c	movi	d1, #0000000000000000
000000000049e250	movi	d2, #0000000000000000
000000000049e254	mov	w0, #0xf3
000000000049e258	bl	__ZN10ccMolecule8MakeAtomEiddd
000000000049e25c	mov	x23, x0
000000000049e260	ldr	x8, [x20]
000000000049e264	ldr	x8, [x8, #0x190]
000000000049e268	mov	x0, x20
000000000049e26c	mov	x1, x19
000000000049e270	blr	x8
000000000049e274	ldur	q0, [x0, #0x18]
000000000049e278	stur	q0, [x23, #0x18]
000000000049e27c	ldr	d0, [x0, #0x28]
000000000049e280	str	d0, [x23, #0x28]
000000000049e284	ldr	x0, [sp, #0x20]
000000000049e288	mov	x1, x23
000000000049e28c	bl	__ZN10ccMolecule9AddAnAtomEP6ccAtom
000000000049e290	mov	x23, x0
000000000049e294	ldr	x8, [x20]
000000000049e298	ldr	x8, [x8, #0x1a0]
000000000049e29c	mov	x0, x20
000000000049e2a0	mov	x1, x25
000000000049e2a4	blr	x8
000000000049e2a8	ldr	x8, [x0]
000000000049e2ac	ldr	x8, [x8, #0x20]
000000000049e2b0	blr	x8
000000000049e2b4	mov	x1, x0
000000000049e2b8	ldr	w8, [x1, #0x14]
000000000049e2bc	cmp	w8, w19
000000000049e2c0	csel	w8, w26, w23, eq
000000000049e2c4	csel	w9, w23, w26, eq
000000000049e2c8	stp	w8, w9, [x1, #0x14]
000000000049e2cc	ldr	x0, [sp, #0x20]
000000000049e2d0	bl	__ZN10ccMolecule8AddABondEP6ccBond
000000000049e2d4	b	0x49e2dc
000000000049e2d8	mov	w23, #-0x1
000000000049e2dc	stp	w19, w23, [sp, #0x40]
000000000049e2e0	str	w26, [sp, #0x48]
000000000049e2e4	add	x1, sp, #0x40
000000000049e2e8	mov	x0, x27
000000000049e2ec	mov	x2, #0x0
000000000049e2f0	bl	__ZN11ccSuperatom7AddLinkERKNS_4LinkEPK10ccMolecule
000000000049e2f4	ldr	w1, [sp, #0x3c]
000000000049e2f8	ldr	x8, [x20]
000000000049e2fc	ldr	x8, [x8, #0x190]
000000000049e300	mov	x0, x20
000000000049e304	blr	x8
```

### `sn_Write(std::__1::basic_ostream<char, std::__1::char_traits<char>>&, ccMolecule const*)`

- **符号原名**：`__Z8sn_WriteRNSt3__113basic_ostreamIcNS_11char_traitsIcEEEEPK10ccMolecule` (366 行, 来自 `CoreChemistry`)

```asm
0000000000324620	sub	sp, sp, #0x70
0000000000324624	stp	x28, x27, [sp, #0x10]
0000000000324628	stp	x26, x25, [sp, #0x20]
000000000032462c	stp	x24, x23, [sp, #0x30]
0000000000324630	stp	x22, x21, [sp, #0x40]
0000000000324634	stp	x20, x19, [sp, #0x50]
0000000000324638	stp	x29, x30, [sp, #0x60]
000000000032463c	add	x29, sp, #0x60
0000000000324640	mov	x19, x1
0000000000324644	mov	x20, x0
0000000000324648	ldr	x8, [x1]
000000000032464c	ldr	x8, [x8, #0x130]
0000000000324650	mov	x0, x1
0000000000324654	blr	x8
0000000000324658	mov	x22, x0
000000000032465c	sxtb	w21, w0
0000000000324660	mov	x0, x20
0000000000324664	mov	x1, x21
0000000000324668	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
000000000032466c	lsl	w8, w22, #24
0000000000324670	stp	w21, w8, [sp, #0x8]
0000000000324674	cmp	w8, #0x1
0000000000324678	b.lt	0x324710
000000000032467c	mov	w22, #0x0
0000000000324680	mov	w24, #0x0
0000000000324684	mov	w28, #0x0
0000000000324688	mov	w27, #0x0
000000000032468c	mov	w26, #0x0
0000000000324690	mov	w25, #0x0
0000000000324694	cmp	w21, #0x1
0000000000324698	csinc	w21, w21, wzr, gt
000000000032469c	ldr	x8, [x19]
00000000003246a0	ldr	x8, [x8, #0x198]
00000000003246a4	mov	x0, x19
00000000003246a8	mov	x1, x22
00000000003246ac	blr	x8
00000000003246b0	mov	x23, x0
00000000003246b4	ldrsb	w1, [x0, #0x14]
00000000003246b8	mov	x0, x20
00000000003246bc	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
00000000003246c0	ldp	w8, w9, [x23, #0x30]
00000000003246c4	cmp	w8, #0x0
00000000003246c8	cinc	w24, w24, ne
00000000003246cc	ldrh	w8, [x23, #0x38]
00000000003246d0	cmp	w8, #0x0
00000000003246d4	cinc	w28, w28, ne
00000000003246d8	ldr	w8, [x23, #0x48]
00000000003246dc	ubfx	w8, w8, #11, #3
00000000003246e0	sub	w8, w8, #0x1
00000000003246e4	cmp	w8, #0x2
00000000003246e8	cinc	w27, w27, lo
00000000003246ec	cmp	w9, #0x0
00000000003246f0	cinc	w26, w26, ne
00000000003246f4	ldr	w8, [x23, #0x3c]
00000000003246f8	cmp	w8, #0x0
00000000003246fc	cinc	w25, w25, ne
0000000000324700	add	w22, w22, #0x1
0000000000324704	cmp	w21, w22
0000000000324708	b.ne	0x32469c
000000000032470c	b	0x324724
0000000000324710	mov	w25, #0x0
0000000000324714	mov	w26, #0x0
0000000000324718	mov	w27, #0x0
000000000032471c	mov	w28, #0x0
0000000000324720	mov	w24, #0x0
0000000000324724	sxtb	w1, w24
0000000000324728	mov	x0, x20
000000000032472c	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
0000000000324730	sbfx	w1, w24, #8, #8
0000000000324734	mov	x0, x20
0000000000324738	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
000000000032473c	sxtb	w1, w28
0000000000324740	mov	x0, x20
0000000000324744	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
0000000000324748	sbfx	w1, w28, #8, #8
000000000032474c	mov	x0, x20
0000000000324750	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
0000000000324754	sxtb	w1, w27
0000000000324758	mov	x0, x20
000000000032475c	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
0000000000324760	sbfx	w1, w27, #8, #8
0000000000324764	mov	x0, x20
0000000000324768	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
000000000032476c	sxtb	w1, w26
0000000000324770	mov	x0, x20
0000000000324774	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
0000000000324778	sbfx	w1, w26, #8, #8
000000000032477c	mov	x0, x20
0000000000324780	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
0000000000324784	sxtb	w1, w25
0000000000324788	mov	x0, x20
000000000032478c	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
0000000000324790	sbfx	w1, w25, #8, #8
0000000000324794	mov	x0, x20
0000000000324798	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
000000000032479c	cbz	w24, 0x324830
00000000003247a0	ldr	w8, [sp, #0xc]
00000000003247a4	cmp	w8, #0x1
00000000003247a8	b.lt	0x324830
00000000003247ac	mov	w22, #0x0
00000000003247b0	ldr	w8, [sp, #0x8]
00000000003247b4	cmp	w8, #0x1
00000000003247b8	csinc	w21, w8, wzr, gt
00000000003247bc	ldr	x8, [x19]
00000000003247c0	ldr	x8, [x8, #0x198]
00000000003247c4	mov	x0, x19
00000000003247c8	mov	x1, x22
00000000003247cc	blr	x8
00000000003247d0	ldr	w8, [x0, #0x30]
00000000003247d4	cbz	w8, 0x324824
00000000003247d8	sxtb	w1, w22
00000000003247dc	mov	x0, x20
00000000003247e0	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
00000000003247e4	ldr	x8, [x19]
00000000003247e8	ldr	x8, [x8, #0x198]
00000000003247ec	mov	x0, x19
00000000003247f0	mov	x1, x22
00000000003247f4	blr	x8
00000000003247f8	ldr	w8, [x0, #0x30]
00000000003247fc	neg	w9, w8
0000000000324800	orr	w9, w9, #0x800
0000000000324804	cmp	w8, #0x0
0000000000324808	csel	w23, w9, w8, lt
000000000032480c	sxtb	w1, w23
0000000000324810	mov	x0, x20
0000000000324814	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
0000000000324818	sbfx	w1, w23, #8, #8
000000000032481c	mov	x0, x20
0000000000324820	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
0000000000324824	add	w22, w22, #0x1
0000000000324828	cmp	w21, w22
000000000032482c	b.ne	0x3247bc
0000000000324830	cbz	w28, 0x3248b4
0000000000324834	ldr	w8, [sp, #0xc]
0000000000324838	cmp	w8, #0x1
000000000032483c	b.lt	0x3248b4
0000000000324840	mov	w22, #0x0
0000000000324844	ldr	w8, [sp, #0x8]
0000000000324848	cmp	w8, #0x1
000000000032484c	csinc	w21, w8, wzr, gt
0000000000324850	ldr	x8, [x19]
0000000000324854	ldr	x8, [x8, #0x198]
0000000000324858	mov	x0, x19
000000000032485c	mov	x1, x22
0000000000324860	blr	x8
0000000000324864	ldrh	w8, [x0, #0x38]
0000000000324868	cbz	w8, 0x3248a8
000000000032486c	sxtb	w1, w22
0000000000324870	mov	x0, x20
0000000000324874	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
0000000000324878	ldr	x8, [x19]
000000000032487c	ldr	x8, [x8, #0x198]
0000000000324880	mov	x0, x19
0000000000324884	mov	x1, x22
0000000000324888	blr	x8
000000000032488c	ldr	w23, [x0, #0x38]
0000000000324890	sxtb	w1, w23
0000000000324894	mov	x0, x20
0000000000324898	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
000000000032489c	sbfx	w1, w23, #8, #8
00000000003248a0	mov	x0, x20
00000000003248a4	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
00000000003248a8	add	w22, w22, #0x1
00000000003248ac	cmp	w21, w22
00000000003248b0	b.ne	0x324850
00000000003248b4	cbz	w27, 0x324928
00000000003248b8	ldr	w8, [sp, #0xc]
00000000003248bc	cmp	w8, #0x1
00000000003248c0	b.lt	0x324928
00000000003248c4	mov	w22, #0x0
00000000003248c8	ldr	w8, [sp, #0x8]
00000000003248cc	cmp	w8, #0x1
00000000003248d0	csinc	w21, w8, wzr, gt
00000000003248d4	mov	w23, #0x31
00000000003248d8	ldr	x8, [x19]
00000000003248dc	ldr	x8, [x8, #0x198]
00000000003248e0	mov	x0, x19
00000000003248e4	mov	x1, x22
00000000003248e8	blr	x8
00000000003248ec	ldr	w8, [x0, #0x48]
00000000003248f0	ubfx	w24, w8, #11, #3
00000000003248f4	sub	w8, w24, #0x1
00000000003248f8	cmp	w8, #0x1
00000000003248fc	b.hi	0x32491c
0000000000324900	sxtb	w1, w22
0000000000324904	mov	x0, x20
0000000000324908	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
000000000032490c	cmp	w24, #0x1
0000000000324910	cinc	w1, w23, ne
0000000000324914	mov	x0, x20
0000000000324918	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
000000000032491c	add	w22, w22, #0x1
0000000000324920	cmp	w21, w22
0000000000324924	b.ne	0x3248d8
0000000000324928	ldr	w21, [sp, #0x8]
000000000032492c	cbz	w26, 0x3249fc
0000000000324930	ldr	w8, [sp, #0xc]
0000000000324934	cmp	w8, #0x1
0000000000324938	b.lt	0x3249fc
000000000032493c	mov	w22, #0x0
0000000000324940	cmp	w21, #0x1
0000000000324944	csinc	w23, w21, wzr, gt
0000000000324948	mov	w24, #0x30
000000000032494c	mov	w26, #0x33
0000000000324950	ldr	x8, [x19]
0000000000324954	ldr	x8, [x8, #0x198]
0000000000324958	mov	x0, x19
000000000032495c	mov	x1, x22
0000000000324960	blr	x8
0000000000324964	ldr	w8, [x0, #0x34]
0000000000324968	cbz	w8, 0x3249f0
000000000032496c	sxtb	w1, w22
0000000000324970	mov	x0, x20
0000000000324974	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
0000000000324978	ldr	x8, [x19]
000000000032497c	ldr	x8, [x8, #0x198]
0000000000324980	mov	x0, x19
0000000000324984	mov	x1, x22
0000000000324988	blr	x8
000000000032498c	ldr	w8, [x0, #0x34]
0000000000324990	cmp	w8, #0x2
0000000000324994	b.ne	0x3249a0
0000000000324998	mov	w1, #0x31
000000000032499c	b	0x3249e8
00000000003249a0	ldr	x8, [x19]
00000000003249a4	ldr	x8, [x8, #0x198]
00000000003249a8	mov	x0, x19
00000000003249ac	mov	x1, x22
00000000003249b0	blr	x8
00000000003249b4	ldr	w8, [x0, #0x34]
00000000003249b8	cmp	w8, #0x1
00000000003249bc	b.ne	0x3249c8
00000000003249c0	mov	w1, #0x32
00000000003249c4	b	0x3249e8
00000000003249c8	ldr	x8, [x19]
00000000003249cc	ldr	x8, [x8, #0x198]
00000000003249d0	mov	x0, x19
00000000003249d4	mov	x1, x22
00000000003249d8	blr	x8
00000000003249dc	ldr	w8, [x0, #0x34]
00000000003249e0	cmp	w8, #0x3
00000000003249e4	csel	w1, w26, w24, eq
00000000003249e8	mov	x0, x20
00000000003249ec	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
00000000003249f0	add	w22, w22, #0x1
00000000003249f4	cmp	w23, w22
00000000003249f8	b.ne	0x324950
00000000003249fc	cbz	w25, 0x324a8c
0000000000324a00	ldr	w8, [sp, #0xc]
0000000000324a04	cmp	w8, #0x1
```

### `(anonymous namespace)::PopulateResult(ccMolecule const&, std::__1::pair<int, NucleicAcidBaseHydrogenBondAnalyzer::HBRole>&, std::__1::vector<AbasHitMapPerComponent, std::__1::allocator<AbasHitMapPerComponent>> const&, int, int, NucleicAcidBaseHydrogenBondAnalyzer::HBRole)`

- **符号原名**：`__ZN12_GLOBAL__N_114PopulateResultERK10ccMoleculeRNSt3__14pairIiN35NucleicAcidBaseHydrogenBondAnalyzer6HBRoleEEERKNS3_6vectorI22AbasHitMapPerComponentNS3_9allocatorISA_EEEEiiS6_` (358 行, 来自 `CoreChemistry`)

```asm
00000000006fd7cc	sub	sp, sp, #0xd0
00000000006fd7d0	stp	d11, d10, [sp, #0x50]
00000000006fd7d4	stp	d9, d8, [sp, #0x60]
00000000006fd7d8	stp	x28, x27, [sp, #0x70]
00000000006fd7dc	stp	x26, x25, [sp, #0x80]
00000000006fd7e0	stp	x24, x23, [sp, #0x90]
00000000006fd7e4	stp	x22, x21, [sp, #0xa0]
00000000006fd7e8	stp	x20, x19, [sp, #0xb0]
00000000006fd7ec	stp	x29, x30, [sp, #0xc0]
00000000006fd7f0	add	x29, sp, #0xc0
00000000006fd7f4	tbnz	w3, #0x1f, 0x6fda78
00000000006fd7f8	mov	x25, x4
00000000006fd7fc	mov	x24, x3
00000000006fd800	mov	x22, x2
00000000006fd804	mov	x20, x0
00000000006fd808	str	w5, [sp, #0x14]
00000000006fd80c	str	x1, [sp, #0x18]
00000000006fd810	ldr	x8, [x0]
00000000006fd814	ldr	x8, [x8, #0x130]
00000000006fd818	blr	x8
00000000006fd81c	cmp	w0, w24
00000000006fd820	b.le	0x6fdadc
00000000006fd824	ldp	x8, x9, [x22]
00000000006fd828	cmp	x8, x9
00000000006fd82c	b.eq	0x6fda50
00000000006fd830	ldp	x9, x8, [x8]
00000000006fd834	cmp	x9, x8
00000000006fd838	b.eq	0x6fda50
00000000006fd83c	mov	x0, x20
00000000006fd840	mov	w1, #0x20
00000000006fd844	mov	w2, #0x10
00000000006fd848	mov	w3, #0x0
00000000006fd84c	mov	x4, #0x0
00000000006fd850	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
00000000006fd854	ldr	x8, [x22]
00000000006fd858	ldp	x8, x9, [x8]
00000000006fd85c	cmp	x9, x8
00000000006fd860	b.eq	0x6fda50
00000000006fd864	mov	x23, x0
00000000006fd868	mov	x27, #0x0
00000000006fd86c	sxtw	x9, w25
00000000006fd870	str	x9, [sp, #0x8]
00000000006fd874	mov	w19, #0x38
00000000006fd878	mov	w21, w24
00000000006fd87c	mov	w9, #0x178
00000000006fd880	madd	x24, x27, x9, x8
00000000006fd884	ldr	x8, [x24]
00000000006fd888	ldr	w25, [x8, x21, lsl #2]
00000000006fd88c	cmn	w25, #0x1
00000000006fd890	b.eq	0x6fdba4
00000000006fd894	ldr	x8, [x20]
00000000006fd898	ldr	x8, [x8, #0x130]
00000000006fd89c	mov	x0, x20
00000000006fd8a0	blr	x8
00000000006fd8a4	cmp	w25, w0
00000000006fd8a8	b.ge	0x6fdc08
00000000006fd8ac	ldr	x8, [x24]
00000000006fd8b0	ldr	x9, [sp, #0x8]
00000000006fd8b4	ldrsw	x24, [x8, x9, lsl #2]
00000000006fd8b8	cmn	w24, #0x1
00000000006fd8bc	b.eq	0x6fdb40
00000000006fd8c0	ldr	x8, [x20]
00000000006fd8c4	ldr	x8, [x8, #0x130]
00000000006fd8c8	mov	x0, x20
00000000006fd8cc	blr	x8
00000000006fd8d0	cmp	w24, w0
00000000006fd8d4	b.ge	0x6fdc6c
00000000006fd8d8	ldr	x8, [x23, #0x38]
00000000006fd8dc	smull	x9, w24, w19
00000000006fd8e0	ldr	w9, [x8, x9]
00000000006fd8e4	cmp	w9, #0x1
00000000006fd8e8	b.lt	0x6fd948
00000000006fd8ec	mov	x28, #0x0
00000000006fd8f0	sxtw	x26, w25
00000000006fd8f4	smaddl	x8, w24, w19, x8
00000000006fd8f8	ldr	x8, [x8, #0x28]
00000000006fd8fc	ldr	w1, [x8, x28, lsl #2]
00000000006fd900	ldr	x8, [x20]
00000000006fd904	ldr	x8, [x8, #0x198]
00000000006fd908	mov	x0, x20
00000000006fd90c	blr	x8
00000000006fd910	ldr	w8, [x0, #0x14]
00000000006fd914	ldr	w9, [x0, #0x38]
00000000006fd918	and	w10, w9, #0xffff
00000000006fd91c	and	w9, w9, #0xfffc
00000000006fd920	cmp	w8, #0x9
00000000006fd924	ccmp	w9, #0x14, #0x0, eq
00000000006fd928	ccmp	w10, #0x14, #0x0, hs
00000000006fd92c	b.eq	0x6fd97c
00000000006fd930	add	x28, x28, #0x1
00000000006fd934	ldr	x8, [x23, #0x38]
00000000006fd938	smull	x9, w24, w19
00000000006fd93c	ldrsw	x9, [x8, x9]
00000000006fd940	cmp	x28, x9
00000000006fd944	b.lt	0x6fd8f4
00000000006fd948	add	x27, x27, #0x1
00000000006fd94c	ldr	x8, [x22]
00000000006fd950	ldp	x8, x9, [x8]
00000000006fd954	sub	x9, x9, x8
00000000006fd958	asr	x9, x9, #3
00000000006fd95c	mov	x10, #0x46cf
00000000006fd960	movk	x10, #0x677d, lsl #16
00000000006fd964	movk	x10, #0xbea3, lsl #32
00000000006fd968	movk	x10, #0x51b3, lsl #48
00000000006fd96c	mul	x9, x9, x10
00000000006fd970	cmp	x27, x9
00000000006fd974	b.lo	0x6fd87c
00000000006fd978	b	0x6fda50
00000000006fd97c	ldr	w19, [sp, #0x14]
00000000006fd980	cmp	w19, #0x1
00000000006fd984	b.ne	0x6fda48
00000000006fd988	ldr	x8, [x20]
00000000006fd98c	ldr	x8, [x8, #0x198]
00000000006fd990	mov	x0, x20
00000000006fd994	mov	x1, x24
00000000006fd998	blr	x8
00000000006fd99c	ldp	d8, d9, [x0, #0x18]
00000000006fd9a0	mov	x0, x20
00000000006fd9a4	mov	w1, #0x20
00000000006fd9a8	mov	w2, #0x10
00000000006fd9ac	mov	w3, #0x0
00000000006fd9b0	mov	x4, #0x0
00000000006fd9b4	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
00000000006fd9b8	ldr	x8, [x0, #0x38]
00000000006fd9bc	mov	w9, #0x38
00000000006fd9c0	smull	x9, w26, w9
00000000006fd9c4	ldr	w9, [x8, x9]
00000000006fd9c8	cmp	w9, #0x1
00000000006fd9cc	b.lt	0x6fda48
00000000006fd9d0	mov	x22, x0
00000000006fd9d4	mov	x19, #0x0
00000000006fd9d8	movi	d10, #0000000000000000
00000000006fd9dc	mov	w23, #0x38
00000000006fd9e0	smaddl	x8, w26, w23, x8
00000000006fd9e4	ldr	x8, [x8, #0x28]
00000000006fd9e8	ldr	w21, [x8, x19, lsl #2]
00000000006fd9ec	ldr	x8, [x20]
00000000006fd9f0	ldr	x8, [x8, #0x198]
00000000006fd9f4	mov	x0, x20
00000000006fd9f8	mov	x1, x21
00000000006fd9fc	blr	x8
00000000006fda00	ldr	w8, [x0, #0x14]
00000000006fda04	cmp	w8, #0x1
00000000006fda08	b.ne	0x6fda2c
00000000006fda0c	ldp	d0, d1, [x0, #0x18]
00000000006fda10	fsub	d0, d8, d0
00000000006fda14	fsub	d1, d9, d1
00000000006fda18	fmul	d1, d1, d1
00000000006fda1c	fmadd	d0, d0, d0, d1
00000000006fda20	fcmp	d0, d10
00000000006fda24	fcsel	d10, d0, d10, gt
00000000006fda28	csel	w25, w21, w25, gt
00000000006fda2c	add	x19, x19, #0x1
00000000006fda30	ldr	x8, [x22, #0x38]
00000000006fda34	smull	x9, w26, w23
00000000006fda38	ldrsw	x9, [x8, x9]
00000000006fda3c	cmp	x19, x9
00000000006fda40	b.lt	0x6fd9e0
00000000006fda44	mov	w19, #0x1
00000000006fda48	ldr	x8, [sp, #0x18]
00000000006fda4c	stp	w25, w19, [x8]
00000000006fda50	ldp	x29, x30, [sp, #0xc0]
00000000006fda54	ldp	x20, x19, [sp, #0xb0]
00000000006fda58	ldp	x22, x21, [sp, #0xa0]
00000000006fda5c	ldp	x24, x23, [sp, #0x90]
00000000006fda60	ldp	x26, x25, [sp, #0x80]
00000000006fda64	ldp	x28, x27, [sp, #0x70]
00000000006fda68	ldp	d9, d8, [sp, #0x60]
00000000006fda6c	ldp	d11, d10, [sp, #0x50]
00000000006fda70	add	sp, sp, #0xd0
00000000006fda74	ret
00000000006fda78	mov	w0, #0x20
00000000006fda7c	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
00000000006fda80	mov	x19, x0
00000000006fda84	adrp	x1, 595 ; 0x950000
00000000006fda88	add	x1, x1, #0x90 ; literal pool for: "hydrogenBondIndex >= 0"
00000000006fda8c	add	x0, sp, #0x38
00000000006fda90	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000006fda94	adrp	x1, 595 ; 0x950000
00000000006fda98	add	x1, x1, #0x6 ; literal pool for: "/Users/jenkins/workspace/DSK/develop/ChemDrawMac/source/CommonCS/LibCCE/src/NucleicAcidBaseHydrogenBondAnalyzer.cpp"
00000000006fda9c	add	x0, sp, #0x20
00000000006fdaa0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000006fdaa4	mov	w21, #0x1
00000000006fdaa8	add	x1, sp, #0x38
00000000006fdaac	add	x2, sp, #0x20
00000000006fdab0	mov	x0, x19
00000000006fdab4	mov	w3, #0x178
00000000006fdab8	bl	__ZN22InternalErrorExceptionC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_i
00000000006fdabc	mov	w21, #0x0
00000000006fdac0	adrp	x1, 708 ; 0x9c1000
00000000006fdac4	add	x1, x1, #0x48
00000000006fdac8	adrp	x2, -1480 ; 0x135000
00000000006fdacc	add	x2, x2, #0x1c0
00000000006fdad0	mov	x0, x19
00000000006fdad4	bl	0x889334 ; symbol stub for: ___cxa_throw
00000000006fdad8	b	0x6fdccc
00000000006fdadc	mov	w0, #0x20
00000000006fdae0	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
00000000006fdae4	mov	x19, x0
00000000006fdae8	adrp	x1, 595 ; 0x950000
00000000006fdaec	add	x1, x1, #0xa7 ; literal pool for: "hydrogenBondIndex < target.GetNA()"
00000000006fdaf0	add	x0, sp, #0x38
00000000006fdaf4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000006fdaf8	adrp	x1, 595 ; 0x950000
00000000006fdafc	add	x1, x1, #0x6 ; literal pool for: "/Users/jenkins/workspace/DSK/develop/ChemDrawMac/source/CommonCS/LibCCE/src/NucleicAcidBaseHydrogenBondAnalyzer.cpp"
00000000006fdb00	add	x0, sp, #0x20
00000000006fdb04	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000006fdb08	mov	w21, #0x1
00000000006fdb0c	add	x1, sp, #0x38
00000000006fdb10	add	x2, sp, #0x20
00000000006fdb14	mov	x0, x19
00000000006fdb18	mov	w3, #0x179
00000000006fdb1c	bl	__ZN22InternalErrorExceptionC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_i
00000000006fdb20	mov	w21, #0x0
00000000006fdb24	adrp	x1, 708 ; 0x9c1000
00000000006fdb28	add	x1, x1, #0x48
00000000006fdb2c	adrp	x2, -1480 ; 0x135000
00000000006fdb30	add	x2, x2, #0x1c0
00000000006fdb34	mov	x0, x19
00000000006fdb38	bl	0x889334 ; symbol stub for: ___cxa_throw
00000000006fdb3c	b	0x6fdccc
00000000006fdb40	mov	w0, #0x20
00000000006fdb44	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
00000000006fdb48	mov	x19, x0
00000000006fdb4c	adrp	x1, 595 ; 0x950000
00000000006fdb50	add	x1, x1, #0x123 ; literal pool for: "IsDefinedIndex(targetRiboseIndex)"
00000000006fdb54	add	x0, sp, #0x38
00000000006fdb58	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000006fdb5c	adrp	x1, 595 ; 0x950000
00000000006fdb60	add	x1, x1, #0x6 ; literal pool for: "/Users/jenkins/workspace/DSK/develop/ChemDrawMac/source/CommonCS/LibCCE/src/NucleicAcidBaseHydrogenBondAnalyzer.cpp"
00000000006fdb64	add	x0, sp, #0x20
00000000006fdb68	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000006fdb6c	mov	w21, #0x1
00000000006fdb70	add	x1, sp, #0x38
00000000006fdb74	add	x2, sp, #0x20
00000000006fdb78	mov	x0, x19
00000000006fdb7c	mov	w3, #0x188
00000000006fdb80	bl	__ZN22InternalErrorExceptionC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_i
00000000006fdb84	mov	w21, #0x0
00000000006fdb88	adrp	x1, 708 ; 0x9c1000
00000000006fdb8c	add	x1, x1, #0x48
00000000006fdb90	adrp	x2, -1480 ; 0x135000
00000000006fdb94	add	x2, x2, #0x1c0
00000000006fdb98	mov	x0, x19
00000000006fdb9c	bl	0x889334 ; symbol stub for: ___cxa_throw
00000000006fdba0	b	0x6fdccc
00000000006fdba4	mov	w0, #0x20
00000000006fdba8	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
00000000006fdbac	mov	x19, x0
00000000006fdbb0	adrp	x1, 595 ; 0x950000
```

