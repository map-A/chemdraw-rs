# 全局键几何与求交函数反汇编：`GlobalBondGeometry`

- **全局几何算法函数总数**：860

## 1. 函数列表

| 函数签名 (Signature) | 指令数 | 复杂度 |
| :--- | :--- | :--- |
| `CDObjectSet<CDBond>::GetRect(bool) const` | 64 | Complex |
| `void std::__1::set<CDObject*, CDless, std::__1::allocator<CDObject*>>::insert[abi:ue170006]<std::__1::__tree_const_iterator<CDBond*, std::__1::__tree_node<CDBond*, void*>*, long>>(std::__1::__tree_const_iterator<CDBond*, std::__1::__tree_node<CDBond*, void*>*, long>, std::__1::__tree_const_iterator<CDBond*, std::__1::__tree_node<CDBond*, void*>*, long>)` | 32 | Medium |
| `void std::__1::vector<CDBond*, std::__1::allocator<CDBond*>>::__init_with_size[abi:ue170006]<CDBond**, CDBond**>(CDBond**, CDBond**, unsigned long)` | 30 | Medium |
| `GetRingAtoms(NMRMolType*, int*, int)` | 33 | Complex |
| `AromaticRings(NMRMolType*, ChemNMR::RingType*)` | 113 | Complex |
| `RingAtom(NMRMolType*, int, int, int, int, int*, int*, int*)` | 77 | Complex |
| `(anonymous namespace)::AlreadyHydrogenBondedElsewhere(CDAtom const&, CDAtom const&)` | 34 | Complex |
| `RelocateAromaticCircle(CDGraphic*, CDObjectSet<CDBond> const*, CDObjectSet<CDBond> const&)` | 512 | Complex |
| `RelocateAromaticSpline(CDSpline*, CDObjectSet<CDBond> const&)` | 224 | Complex |
| `CleanUp(CdSelection const&, CDObjectSet<CDObject> const&, unsigned int, bool, std::__1::map<CDAtom*, int, std::__1::less<CDAtom*>, std::__1::allocator<std::__1::pair<CDAtom* const, int>>> const*, std::__1::map<CDBond*, int, std::__1::less<CDBond*>, std::__1::allocator<std::__1::pair<CDBond* const, int>>> const*, bool)` | 1191 | Complex |
| `PasteAddABT(Page*, AtomBondTable const&, CDAtom*, CDObjectSet<CDObject>*, CDAtom**, bool)` | 1324 | Complex |
| `void std::__1::__tree<CDBond*, CDInstanceIDLess<CDBond>, std::__1::allocator<CDBond*>>::__assign_multi<std::__1::__tree_const_iterator<CDBond*, std::__1::__tree_node<CDBond*, void*>*, long>>(std::__1::__tree_const_iterator<CDBond*, std::__1::__tree_node<CDBond*, void*>*, long>, std::__1::__tree_const_iterator<CDBond*, std::__1::__tree_node<CDBond*, void*>*, long>)` | 99 | Complex |
| `(anonymous namespace)::GetBondEndPoints(CDBond const*)` | 74 | Complex |
| `LazyValue<std::__1::vector<BondPart, std::__1::allocator<BondPart>>>::Recalculate() const` | 91 | Complex |
| `(anonymous namespace)::RemoveAtomAndAssociatedBonds(CDObjectSet<CDObject>&, CDAtom const*)` | 23 | Medium |
| `CDObjectSet<CDBond> CDObjectSet<CDObject>::Filter<CDBond>() const` | 56 | Complex |
| `CDObjectSet<CDBond>::Intersection(CDObjectSet<CDObject> const&)` | 45 | Complex |
| `CDSet<CDBond, CDInstanceIDLess<CDBond>>::remove(CDBond*)` | 21 | Medium |
| `void std::__1::set<CDBond*, CDInstanceIDLess<CDBond>, std::__1::allocator<CDBond*>>::insert[abi:ue170006]<std::__1::__tree_const_iterator<CDBond*, std::__1::__tree_node<CDBond*, void*>*, long>>(std::__1::__tree_const_iterator<CDBond*, std::__1::__tree_node<CDBond*, void*>*, long>, std::__1::__tree_const_iterator<CDBond*, std::__1::__tree_node<CDBond*, void*>*, long>)` | 33 | Complex |
| `void std::__1::__introsort<std::__1::_ClassicAlgPolicy, std::__1::__less<void, void>&, BondTabEntry*, false>(BondTabEntry*, BondTabEntry*, std::__1::__less<void, void>&, std::__1::iterator_traits<BondTabEntry*>::difference_type, bool)` | 248 | Complex |
| `void std::__1::__insertion_sort[abi:ue170006]<std::__1::_ClassicAlgPolicy, std::__1::__less<void, void>&, BondTabEntry*>(BondTabEntry*, BondTabEntry*, std::__1::__less<void, void>&)` | 36 | Complex |
| `unsigned int std::__1::__sort3[abi:ue170006]<std::__1::_ClassicAlgPolicy, std::__1::__less<void, void>&, BondTabEntry*>(BondTabEntry*, BondTabEntry*, BondTabEntry*, std::__1::__less<void, void>&)` | 67 | Complex |
| `BondTabEntry* std::__1::__partition_with_equals_on_left[abi:ue170006]<std::__1::_ClassicAlgPolicy, BondTabEntry*, std::__1::__less<void, void>&>(BondTabEntry*, BondTabEntry*, std::__1::__less<void, void>&)` | 57 | Complex |
| `bool std::__1::__insertion_sort_incomplete[abi:ue170006]<std::__1::_ClassicAlgPolicy, std::__1::__less<void, void>&, BondTabEntry*>(BondTabEntry*, BondTabEntry*, std::__1::__less<void, void>&)` | 108 | Complex |
| `void std::__1::__sort4[abi:ue170006]<std::__1::_ClassicAlgPolicy, std::__1::__less<void, void>&, BondTabEntry*>(BondTabEntry*, BondTabEntry*, BondTabEntry*, BondTabEntry*, std::__1::__less<void, void>&)` | 52 | Complex |
| `void std::__1::__sort5[abi:ue170006]<std::__1::_ClassicAlgPolicy, std::__1::__less<void, void>&, BondTabEntry*>(BondTabEntry*, BondTabEntry*, BondTabEntry*, BondTabEntry*, BondTabEntry*, std::__1::__less<void, void>&)` | 67 | Complex |
| `BondTabEntry* std::__1::__partial_sort_impl[abi:ue170006]<std::__1::_ClassicAlgPolicy, std::__1::__less<void, void>&, BondTabEntry*, BondTabEntry*>(BondTabEntry*, BondTabEntry*, BondTabEntry*, std::__1::__less<void, void>&)` | 132 | Complex |
| `void std::__1::__sift_down[abi:ue170006]<std::__1::_ClassicAlgPolicy, std::__1::__less<void, void>&, BondTabEntry*>(BondTabEntry*, std::__1::__less<void, void>&, std::__1::iterator_traits<BondTabEntry*>::difference_type, BondTabEntry*)` | 62 | Complex |
| `void std::__1::__sift_up[abi:ue170006]<std::__1::_ClassicAlgPolicy, std::__1::__less<void, void>&, BondTabEntry*>(BondTabEntry*, BondTabEntry*, std::__1::__less<void, void>&, std::__1::iterator_traits<BondTabEntry*>::difference_type)` | 28 | Medium |
| `BondTabEntry* std::__1::__find_impl[abi:ue170006]<BondTabEntry*, BondTabEntry*, BondTabEntry, std::__1::__identity>(BondTabEntry*, BondTabEntry*, BondTabEntry const&, std::__1::__identity&)` | 23 | Medium |
| `PutPictClipboard(CwPictMac*, CdScrapDataList&, bool)` | 22 | Medium |
| `CDSet<CDBond, CDInstanceIDLess<CDBond>>::Contains(CDSet<CDBond, CDInstanceIDLess<CDBond>> const&) const` | 44 | Complex |
| `IntersectLineAndRectangle(cs::PointTemplate3D<double> const&, cs::PointTemplate3D<double> const&, cs::RectTemplate<double> const&, cs::PointTemplate3D<double>&)` | 85 | Complex |
| `CDObjectSet<CDBond>::Union(CDObjectSet<CDObject> const&)` | 47 | Complex |
| `CanDoubleBond(LabelGroupReal const*, LabelGroupReal const*)` | 225 | Complex |
| `CanTripleBond(LabelGroupReal const*, LabelGroupReal const*)` | 62 | Complex |
| `(anonymous namespace)::FindBondConnectedToAtom(CDAtom const&, std::__1::vector<CDBond const*, std::__1::allocator<CDBond const*>> const&)` | 40 | Complex |
| `void std::__1::vector<CDBond const*, std::__1::allocator<CDBond const*>>::__assign_with_size[abi:ue170006]<CDBond const**, CDBond const**>(CDBond const**, CDBond const**, long)` | 66 | Complex |
| `void std::__1::__introsort<std::__1::_ClassicAlgPolicy, ClosedMolecularShape::SetShape(std::__1::vector<CDBond const*, std::__1::allocator<CDBond const*>> const&)::$_1&, CDBond const**, false>(CDBond const**, CDBond const**, ClosedMolecularShape::SetShape(std::__1::vector<CDBond const*, std::__1::allocator<CDBond const*>> const&)::$_1&, std::__1::iterator_traits<CDBond const**>::difference_type, bool)` | 443 | Complex |
| `unsigned int std::__1::__sort3[abi:ue170006]<std::__1::_ClassicAlgPolicy, ClosedMolecularShape::SetShape(std::__1::vector<CDBond const*, std::__1::allocator<CDBond const*>> const&)::$_1&, CDBond const**>(CDBond const**, CDBond const**, CDBond const**, ClosedMolecularShape::SetShape(std::__1::vector<CDBond const*, std::__1::allocator<CDBond const*>> const&)::$_1&)` | 34 | Complex |
| `bool std::__1::__insertion_sort_incomplete[abi:ue170006]<std::__1::_ClassicAlgPolicy, ClosedMolecularShape::SetShape(std::__1::vector<CDBond const*, std::__1::allocator<CDBond const*>> const&)::$_1&, CDBond const**>(CDBond const**, CDBond const**, ClosedMolecularShape::SetShape(std::__1::vector<CDBond const*, std::__1::allocator<CDBond const*>> const&)::$_1&)` | 122 | Complex |
| `void std::__1::__sort4[abi:ue170006]<std::__1::_ClassicAlgPolicy, ClosedMolecularShape::SetShape(std::__1::vector<CDBond const*, std::__1::allocator<CDBond const*>> const&)::$_1&, CDBond const**>(CDBond const**, CDBond const**, CDBond const**, CDBond const**, ClosedMolecularShape::SetShape(std::__1::vector<CDBond const*, std::__1::allocator<CDBond const*>> const&)::$_1&)` | 37 | Complex |
| `void std::__1::vector<CDBond const*, std::__1::allocator<CDBond const*>>::__init_with_size[abi:ue170006]<CDBond const**, CDBond const**>(CDBond const**, CDBond const**, unsigned long)` | 30 | Medium |
| `void std::__1::vector<CDBond const*, std::__1::allocator<CDBond const*>>::__construct_at_end<std::__1::__tree_const_iterator<CDBond const*, std::__1::__tree_node<CDBond const*, void*>*, long>, std::__1::__tree_const_iterator<CDBond const*, std::__1::__tree_node<CDBond const*, void*>*, long>>(std::__1::__tree_const_iterator<CDBond const*, std::__1::__tree_node<CDBond const*, void*>*, long>, std::__1::__tree_const_iterator<CDBond const*, std::__1::__tree_node<CDBond const*, void*>*, long>, unsigned long)` | 22 | Medium |
| `void std::__1::__advance[abi:ue170006]<std::__1::__tree_const_iterator<CDBond const*, std::__1::__tree_node<CDBond const*, void*>*, long>>(std::__1::__tree_const_iterator<CDBond const*, std::__1::__tree_node<CDBond const*, void*>*, long>&, std::__1::iterator_traits<std::__1::__tree_const_iterator<CDBond const*, std::__1::__tree_node<CDBond const*, void*>*, long>>::difference_type, std::__1::bidirectional_iterator_tag)` | 35 | Complex |
| `GetPrefDouble(char const*)` | 767 | Complex |
| `CountAppendages(CDBond const*, int&, int&, CDAtom const*)` | 61 | Complex |
| `PositionTagNearLine(CDObjectTag*, cs::PointTemplate3D<double> const&, cs::PointTemplate3D<double> const&, double, cs::PointTemplate3D<double> const&)` | 97 | Complex |
| `PositionOtherTagsNearLine(CDObject const*, cs::PointTemplate3D<double> const&, cs::PointTemplate3D<double> const&, cs::PointTemplate3D<double> const&, std::__1::vector<CDObjectTag*, std::__1::allocator<CDObjectTag*>> const&)` | 182 | Complex |
| `CDSet<CDBond, CDInstanceIDLess<CDBond>>::Subtract(CDSet<CDBond, CDInstanceIDLess<CDBond>> const&)` | 89 | Complex |
| `CDSet<CDBond, CDInstanceIDLess<CDBond>>::Intersection(CDSet<CDBond, CDInstanceIDLess<CDBond>> const&)` | 47 | Complex |
| `FinishMovingAtoms(Page*, CDObjectSet<CDBond> const&, CDObjectSet<CDBond> const&, CDObjectSet<CDAtom> const&)` | 70 | Complex |
| `double cs::DistToLineSegment2D<cs::PointTemplate3D<double>>(cs::PointTemplate3D<double> const&, cs::PointTemplate3D<double> const&, cs::PointTemplate3D<double> const&)` | 30 | Medium |
| `double cs::DistSquaredToLine2D<cs::PointTemplate3D<double>>(cs::PointTemplate3D<double> const&, cs::PointTemplate3D<double> const&, cs::PointTemplate3D<double> const&)` | 25 | Medium |
| `void AllocateIfNull<CDObjectSet<CDBond>>(std::__1::unique_ptr<CDObjectSet<CDBond>, std::__1::default_delete<CDObjectSet<CDBond>>>&)` | 24 | Medium |
| `CDSet<CDBond, CDInstanceIDLess<CDBond>>::add(std::__1::vector<CDBond*, std::__1::allocator<CDBond*>> const&)` | 18 | Medium |
| `CDSet<CDBond, CDInstanceIDLess<CDBond>>::Union(CDSet<CDBond, CDInstanceIDLess<CDBond>> const&)` | 35 | Complex |
| `LazyValue<CDObjectSet<CDBond>>::Recalculate() const` | 97 | Complex |
| `void std::__1::vector<BondTabEntry, std::__1::allocator<BondTabEntry>>::__init_with_size[abi:ue170006]<BondTabEntry*, BondTabEntry*>(BondTabEntry*, BondTabEntry*, unsigned long)` | 30 | Medium |
| `void std::__1::vector<BondTabEntry, std::__1::allocator<BondTabEntry>>::__assign_with_size[abi:ue170006]<BondTabEntry*, BondTabEntry*>(BondTabEntry*, BondTabEntry*, long)` | 78 | Complex |
| `void std::__1::__tree<std::__1::__value_type<CDBond const*, int>, std::__1::__map_value_compare<CDBond const*, std::__1::__value_type<CDBond const*, int>, std::__1::less<CDBond const*>, true>, std::__1::allocator<std::__1::__value_type<CDBond const*, int>>>::__assign_multi<std::__1::__tree_const_iterator<std::__1::__value_type<CDBond const*, int>, std::__1::__tree_node<std::__1::__value_type<CDBond const*, int>, void*>*, long>>(std::__1::__tree_const_iterator<std::__1::__value_type<CDBond const*, int>, std::__1::__tree_node<std::__1::__value_type<CDBond const*, int>, void*>*, long>, std::__1::__tree_const_iterator<std::__1::__value_type<CDBond const*, int>, std::__1::__tree_node<std::__1::__value_type<CDBond const*, int>, void*>*, long>)` | 94 | Complex |
| `void std::__1::__tree<std::__1::__value_type<int, CDBond const*>, std::__1::__map_value_compare<int, std::__1::__value_type<int, CDBond const*>, std::__1::less<int>, true>, std::__1::allocator<std::__1::__value_type<int, CDBond const*>>>::__assign_multi<std::__1::__tree_const_iterator<std::__1::__value_type<int, CDBond const*>, std::__1::__tree_node<std::__1::__value_type<int, CDBond const*>, void*>*, long>>(std::__1::__tree_const_iterator<std::__1::__value_type<int, CDBond const*>, std::__1::__tree_node<std::__1::__value_type<int, CDBond const*>, void*>*, long>, std::__1::__tree_const_iterator<std::__1::__value_type<int, CDBond const*>, std::__1::__tree_node<std::__1::__value_type<int, CDBond const*>, void*>*, long>)` | 94 | Complex |
| `void std::__1::map<CDBond*, CDObject*, std::__1::less<CDBond*>, std::__1::allocator<std::__1::pair<CDBond* const, CDObject*>>>::insert[abi:ue170006]<std::__1::__map_const_iterator<std::__1::__tree_const_iterator<std::__1::__value_type<CDBond*, CDObject*>, std::__1::__tree_node<std::__1::__value_type<CDBond*, CDObject*>, void*>*, long>>>(std::__1::__map_const_iterator<std::__1::__tree_const_iterator<std::__1::__value_type<CDBond*, CDObject*>, std::__1::__tree_node<std::__1::__value_type<CDBond*, CDObject*>, void*>*, long>>, std::__1::__map_const_iterator<std::__1::__tree_const_iterator<std::__1::__value_type<CDBond*, CDObject*>, std::__1::__tree_node<std::__1::__value_type<CDBond*, CDObject*>, void*>*, long>>)` | 33 | Complex |
| `GetFirstLineMetrics(CDText*, double&, double&)` | 104 | Complex |
| `SetAltGroupNodeFlag(CDBond&)` | 30 | Medium |
| `EditUnlinkedBranch(CDAtom&, CDBond&, AtomAttachmentStatus&)` | 127 | Complex |
| `(anonymous namespace)::CheckAtomAttachment(CDAtom&, CDBond&, AtomAttachmentStatus&)` | 66 | Complex |
| `SetCurObjDoubled(bool)` | 3 | Trivial |
| `GetCurObjDoubled()` | 3 | Trivial |
| `double cs::DistSquaredToLineSegment2D<cs::PointTemplate3D<double>>(cs::PointTemplate3D<double> const&, cs::PointTemplate3D<double> const&, cs::PointTemplate3D<double> const&)` | 25 | Medium |
| `void std::__1::vector<BondPart, std::__1::allocator<BondPart>>::__push_back_slow_path<BondPart const&>(BondPart const&)` | 70 | Complex |
| `void std::__1::allocator<BondPart>::construct[abi:ue170006]<BondPart, BondPart const&>(BondPart*, BondPart const&)` | 20 | Medium |
| `LazyValue<SequenceBondsRouter>::~LazyValue()` | 35 | Complex |
| `LazyValue<RingFinder>::~LazyValue()` | 56 | Complex |
| `LazyValue<RingFinder>::Recalculate() const` | 184 | Complex |
| `void std::__1::vector<CDBond*, std::__1::allocator<CDBond*>>::__init_with_size[abi:ue170006]<std::__1::__tree_const_iterator<CDBond*, std::__1::__tree_node<CDBond*, void*>*, long>, std::__1::__tree_const_iterator<CDBond*, std::__1::__tree_node<CDBond*, void*>*, long>>(std::__1::__tree_const_iterator<CDBond*, std::__1::__tree_node<CDBond*, void*>*, long>, std::__1::__tree_const_iterator<CDBond*, std::__1::__tree_node<CDBond*, void*>*, long>, unsigned long)` | 27 | Medium |
| `void std::__1::vector<CDBond*, std::__1::allocator<CDBond*>>::__construct_at_end<std::__1::__tree_const_iterator<CDBond*, std::__1::__tree_node<CDBond*, void*>*, long>, std::__1::__tree_const_iterator<CDBond*, std::__1::__tree_node<CDBond*, void*>*, long>>(std::__1::__tree_const_iterator<CDBond*, std::__1::__tree_node<CDBond*, void*>*, long>, std::__1::__tree_const_iterator<CDBond*, std::__1::__tree_node<CDBond*, void*>*, long>, unsigned long)` | 22 | Medium |
| `CDObjectSet<CDBond>::GetCurRect() const` | 55 | Complex |
| `BondCosine(cs::PointTemplate3D<double> const&, cs::PointTemplate3D<double> const&, cs::PointTemplate3D<double> const&)` | 28 | Medium |
| `FindAppendages(CDAtom const&, CDBond const&, CDAtom**, CDAtom**, int*, int*)` | 157 | Complex |
| `CalculateDoubleBondVertices(CDBond const&, cs::PointTemplate3D<double> (*) [4])` | 723 | Complex |
| `__GLOBAL__sub_I_CompDouble.cpp` | 18 | Medium |
| `SetLineHeight(CdSelection const&, int)` | 95 | Complex |
| `void std::__1::vector<CDObject*, std::__1::allocator<CDObject*>>::__init_with_size[abi:ue170006]<std::__1::__wrap_iter<CDBond* const*>, std::__1::__wrap_iter<CDBond* const*>>(std::__1::__wrap_iter<CDBond* const*>, std::__1::__wrap_iter<CDBond* const*>, unsigned long)` | 28 | Medium |
| `void std::__1::allocator_traits<std::__1::allocator<std::__1::__tree_node<std::__1::__value_type<std::__1::pair<std::__1::pair<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>, unsigned int>, NucleicAcidBaseHydrogenBondAnalyzer>, void*>>>::destroy[abi:ue170006]<std::__1::pair<std::__1::pair<std::__1::pair<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>, unsigned int> const, NucleicAcidBaseHydrogenBondAnalyzer>, void, void>(std::__1::allocator<std::__1::__tree_node<std::__1::__value_type<std::__1::pair<std::__1::pair<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>, unsigned int>, NucleicAcidBaseHydrogenBondAnalyzer>, void*>>&, std::__1::pair<std::__1::pair<std::__1::pair<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>, unsigned int> const, NucleicAcidBaseHydrogenBondAnalyzer>*)` | 17 | Medium |
| `__GLOBAL__sub_I_MonomerHydrogenBondJoiner.cpp` | 18 | Medium |
| `(anonymous namespace)::GetMidPointOfInteriorBond(std::__1::vector<CDBond*, std::__1::allocator<CDBond*>> const&, std::__1::vector<CDAtom*, std::__1::allocator<CDAtom*>> const&, CDAtom*, CDBond*&)` | 100 | Complex |
| `(anonymous namespace)::GetConnectedSequence(CDBond&, std::__1::list<CDObjectSet<CDObject>, std::__1::allocator<CDObjectSet<CDObject>>> const&)` | 35 | Complex |
| `(anonymous namespace)::TransformOneSidechain(CDAtom&, CDBond&, CDObjectSet<CDAtom> const&, double*)` | 205 | Complex |
| `BondBetween(CDAtom const*, CDAtom const*, signed char, signed char)` | 76 | Complex |
| `DrawLines(CwPortBase&, std::__1::vector<cs::PointTemplate3D<double>, std::__1::allocator<cs::PointTemplate3D<double>>> const&, double)` | 41 | Complex |
| `GetAtomGeometryFromCcMolecule(std::__1::vector<CDBond const*, std::__1::allocator<CDBond const*>>&, CDXAtomGeometry&, ccMolecule const&, DerivedAtomBondTable const&, int&)` | 280 | Complex |
| `GetAtomGeometry(CDAtom const*, std::__1::vector<CDBond const*, std::__1::allocator<CDBond const*>>&)` | 107 | Complex |
| `AtomHasTwoLinearBonds(CDAtom const*)` | 113 | Complex |
| `GetBondCircularOrdering(CDBond const*, std::__1::vector<CDBond const*, std::__1::allocator<CDBond const*>>&)` | 655 | Complex |
| `BondTermini(CDAtom*, CDAtom*)` | 76 | Complex |
| `GetAtomBondTableForDocument(CDXDocument const&)` | 91 | Complex |
| `unsigned long std::__1::__tree<std::__1::__value_type<CDBond const*, int>, std::__1::__map_value_compare<CDBond const*, std::__1::__value_type<CDBond const*, int>, std::__1::less<CDBond const*>, true>, std::__1::allocator<std::__1::__value_type<CDBond const*, int>>>::__erase_unique<CDBond const*>(CDBond const* const&)` | 30 | Medium |
| `unsigned long std::__1::__tree<std::__1::__value_type<int, CDBond const*>, std::__1::__map_value_compare<int, std::__1::__value_type<int, CDBond const*>, std::__1::less<int>, true>, std::__1::allocator<std::__1::__value_type<int, CDBond const*>>>::__erase_unique<int>(int const&)` | 30 | Medium |
| `__GLOBAL__sub_I_AtomBondTable2.cpp` | 18 | Medium |
| `double cs::DistRectToLine2D<double>(cs::RectTemplate<double> const&, cs::PointTemplate2D<double> const&, cs::PointTemplate2D<double> const&, bool)` | 82 | Complex |
| `LineDelta(double, double, double, double, double, cs::PointTemplate3D<double>*)` | 50 | Complex |
| `CompLineWavy(double, cs::PointTemplate3D<double> const*, cs::PointTemplate3D<double> const*, cs::PointTemplate3D<double> const&, std::__1::vector<cs::PointTemplate3D<double>, std::__1::allocator<cs::PointTemplate3D<double>>>&)` | 262 | Complex |
| `FindShortestPathBetweenAtoms(CDAtom*, CDAtom*, CDObjectSet<CDAtom>*, std::__1::vector<CDAtom*, std::__1::allocator<CDAtom*>>&, std::__1::vector<CDBond*, std::__1::allocator<CDBond*>>&)` | 367 | Complex |
| `ClpBd_Put(int, ClipboardDataType, void const*)` | 114 | Complex |
| `ClpBd_Get(ClipboardDataType, int*)` | 97 | Complex |
| `ClpBd_IsAvailable(ClipboardDataType)` | 49 | Complex |
| `void csEraseContainerOfPointers<std::__1::set<ChemNMR::Bond*, ChemNMR::PtrIsLess, std::__1::allocator<ChemNMR::Bond*>>>(std::__1::set<ChemNMR::Bond*, ChemNMR::PtrIsLess, std::__1::allocator<ChemNMR::Bond*>>&)` | 37 | Complex |
| `BondsAdjacentToAtomSet(CDObjectSet<CDAtom> const*, CDObjectSet<CDBond>*)` | 57 | Complex |
| `AtomsAdjacentToBondSet(CDObjectSet<CDBond> const*, CDObjectSet<CDAtom>*)` | 43 | Complex |
| `void std::__1::__introsort<std::__1::_ClassicAlgPolicy, std::__1::__less<void, void>&, BondPosLen*, false>(BondPosLen*, BondPosLen*, std::__1::__less<void, void>&, std::__1::iterator_traits<BondPosLen*>::difference_type, bool)` | 225 | Complex |
| `void std::__1::__insertion_sort[abi:ue170006]<std::__1::_ClassicAlgPolicy, std::__1::__less<void, void>&, BondPosLen*>(BondPosLen*, BondPosLen*, std::__1::__less<void, void>&)` | 33 | Complex |
| `unsigned int std::__1::__sort3[abi:ue170006]<std::__1::_ClassicAlgPolicy, std::__1::__less<void, void>&, BondPosLen*>(BondPosLen*, BondPosLen*, BondPosLen*, std::__1::__less<void, void>&)` | 47 | Complex |
| `BondPosLen* std::__1::__partition_with_equals_on_left[abi:ue170006]<std::__1::_ClassicAlgPolicy, BondPosLen*, std::__1::__less<void, void>&>(BondPosLen*, BondPosLen*, std::__1::__less<void, void>&)` | 47 | Complex |
| `bool std::__1::__insertion_sort_incomplete[abi:ue170006]<std::__1::_ClassicAlgPolicy, std::__1::__less<void, void>&, BondPosLen*>(BondPosLen*, BondPosLen*, std::__1::__less<void, void>&)` | 98 | Complex |
| `void std::__1::__sort4[abi:ue170006]<std::__1::_ClassicAlgPolicy, std::__1::__less<void, void>&, BondPosLen*>(BondPosLen*, BondPosLen*, BondPosLen*, BondPosLen*, std::__1::__less<void, void>&)` | 40 | Complex |
| `void std::__1::__sort5[abi:ue170006]<std::__1::_ClassicAlgPolicy, std::__1::__less<void, void>&, BondPosLen*>(BondPosLen*, BondPosLen*, BondPosLen*, BondPosLen*, BondPosLen*, std::__1::__less<void, void>&)` | 51 | Complex |
| `BondPosLen* std::__1::__partial_sort_impl[abi:ue170006]<std::__1::_ClassicAlgPolicy, std::__1::__less<void, void>&, BondPosLen*, BondPosLen*>(BondPosLen*, BondPosLen*, BondPosLen*, std::__1::__less<void, void>&)` | 128 | Complex |
| `void std::__1::__sift_down[abi:ue170006]<std::__1::_ClassicAlgPolicy, std::__1::__less<void, void>&, BondPosLen*>(BondPosLen*, std::__1::__less<void, void>&, std::__1::iterator_traits<BondPosLen*>::difference_type, BondPosLen*)` | 423 | Complex |
| `int cs::CircleIntersectsLine2D<cs::PointTemplate3D<double>>(cs::PointTemplate3D<double>, double, cs::PointTemplate3D<double>, cs::PointTemplate3D<double>, cs::PointTemplate3D<double>*, cs::PointTemplate3D<double>*)` | 102 | Complex |
| `BondPart* std::__1::__uninitialized_allocator_copy_impl[abi:ue170006]<std::__1::allocator<BondPart>, BondPart*, BondPart*, BondPart*>(std::__1::allocator<BondPart>&, BondPart*, BondPart*, BondPart*)` | 42 | Complex |
| `void std::__1::allocator<BondPart>::construct[abi:ue170006]<BondPart, BondPart&>(BondPart*, BondPart&)` | 20 | Medium |
| `BondPart* std::__1::__uninitialized_allocator_move_if_noexcept[abi:ue170006]<std::__1::allocator<BondPart>, BondPart*, BondPart*, BondPart*>(std::__1::allocator<BondPart>&, BondPart*, BondPart*, BondPart*)` | 42 | Complex |
| `HasHorizBond(CDAtom*)` | 64 | Complex |
| `ShadingFillLines(CDGraphic const*, CwPortBase&, cs::RectTemplate<double>&)` | 1 | Trivial |
| `ConvertAromaticRings(CdSelection const&)` | 554 | Complex |
| `void std::__1::vector<BondPair, std::__1::allocator<BondPair>>::__push_back_slow_path<BondPair const&>(BondPair const&)` | 79 | Complex |
| `EnableIfAtomOrBondSelected(EnableVisitor*)` | 24 | Medium |
| `EnableIfBondSelected(EnableVisitor*)` | 29 | Medium |
| `__GLOBAL__sub_I_ComplementaryBaseHydrogenBondGenerator.cpp` | 18 | Medium |
| `GetAtomsAndBondsFromGroups(CdSelection const&, std::__1::vector<CDObject*, std::__1::allocator<CDObject*>> const&, CDObjectSet<CDAtom>&, CDObjectSet<CDBond>&, CDObjectSet<CDObject>&, std::__1::map<CDGroupLikeThing*, int, std::__1::less<CDGroupLikeThing*>, std::__1::allocator<std::__1::pair<CDGroupLikeThing* const, int>>>&, bool&)` | 126 | Complex |
| `MapTwoGroups(CdSelection const&, bool, CDObjectSet<CDAtom> const&, CDObjectSet<CDAtom> const&, CDObjectSet<CDBond> const&, CDObjectSet<CDBond> const&, CDObjectSet<CDObject> const&, CDObjectSet<CDObject> const&, bool, bool)` | 780 | Complex |
| `invocation function for block in TextKitTitleDrawer::CalcGlyphBoundsAdjustedForLines() const` | 102 | Complex |
| `CircleIntersectsLine2DCloser(cs::PointTemplate3D<double>, double, cs::PointTemplate3D<double>, cs::PointTemplate3D<double>)` | 58 | Complex |
| `non-virtual thunk to CDGeometryLine::MinBasisObjects() const` | 2 | Trivial |
| `non-virtual thunk to CDGeometryLineFromPoints::~CDGeometryLineFromPoints()` | 2 | Trivial |
| `non-virtual thunk to CDGeometryLineFromPoints::~CDGeometryLineFromPoints()` | 6 | Medium |
| `non-virtual thunk to CDGeometryLineFromPoints::MinBasisObjects() const` | 2 | Trivial |
| `non-virtual thunk to CDGeometryPlaneFromPointLine::~CDGeometryPlaneFromPointLine()` | 2 | Trivial |
| `non-virtual thunk to CDGeometryPlaneFromPointLine::~CDGeometryPlaneFromPointLine()` | 6 | Medium |
| `non-virtual thunk to CDGeometryPlaneFromPointLine::MinBasisObjects() const` | 2 | Trivial |
| `LazyValue<SequenceBondsRouter>::Recalculate() const` | 99 | Complex |
| `void std::__1::map<CDBond const*, std::__1::vector<cs::PointTemplate3D<double>, std::__1::allocator<cs::PointTemplate3D<double>>>, std::__1::less<CDBond const*>, std::__1::allocator<std::__1::pair<CDBond const* const, std::__1::vector<cs::PointTemplate3D<double>, std::__1::allocator<cs::PointTemplate3D<double>>>>>>::insert[abi:ue170006]<std::__1::__map_const_iterator<std::__1::__tree_const_iterator<std::__1::__value_type<CDBond const*, std::__1::vector<cs::PointTemplate3D<double>, std::__1::allocator<cs::PointTemplate3D<double>>>>, std::__1::__tree_node<std::__1::__value_type<CDBond const*, std::__1::vector<cs::PointTemplate3D<double>, std::__1::allocator<cs::PointTemplate3D<double>>>>, void*>*, long>>>(std::__1::__map_const_iterator<std::__1::__tree_const_iterator<std::__1::__value_type<CDBond const*, std::__1::vector<cs::PointTemplate3D<double>, std::__1::allocator<cs::PointTemplate3D<double>>>>, std::__1::__tree_node<std::__1::__value_type<CDBond const*, std::__1::vector<cs::PointTemplate3D<double>, std::__1::allocator<cs::PointTemplate3D<double>>>>, void*>*, long>>, std::__1::__map_const_iterator<std::__1::__tree_const_iterator<std::__1::__value_type<CDBond const*, std::__1::vector<cs::PointTemplate3D<double>, std::__1::allocator<cs::PointTemplate3D<double>>>>, std::__1::__tree_node<std::__1::__value_type<CDBond const*, std::__1::vector<cs::PointTemplate3D<double>, std::__1::allocator<cs::PointTemplate3D<double>>>>, void*>*, long>>)` | 33 | Complex |
| `__GLOBAL__sub_I_BondDrawerRouted.cpp` | 18 | Medium |
| `(anonymous namespace)::FindPinDirection(CDAtom const&, CDBond const&)` | 169 | Complex |
| `(anonymous namespace)::CompareByObjectID(CDBond const*, CDBond const*)` | 5 | Medium |
| `(anonymous namespace)::GetSequenceObjectsBounds(CdSelection const&, std::__1::map<CDBond*, unsigned int, bool (*)(CDBond const*, CDBond const*), std::__1::allocator<std::__1::pair<CDBond* const, unsigned int>>> const&)::$_2::operator()(CDAtom*) const` | 178 | Complex |
| `__GLOBAL__sub_I_SequenceBondsRouter.cpp` | 18 | Medium |
| `VersionCodeToVersionDouble(OfficeVer)` | 7 | Medium |
| `VersionDoubleToVersionCode(double)` | 83 | Complex |
| `VersionDoubleToVersionString(double)` | 63 | Complex |
| `AddExternalConnection(std::__1::map<CDAtom*, CDBond*, CDless, std::__1::allocator<std::__1::pair<CDAtom* const, CDBond*>>>&, CDAtom*, CDBond*&, std::__1::vector<CDBond*, std::__1::allocator<CDBond*>>&)` | 53 | Complex |
| `GetInternalAttachmentPointForExternalBondWithoutMap(CDAtom const*, CDBond const*, LabelParserContracted*)` | 43 | Complex |
| `void std::__1::map<CDAtom*, CDBond*, CDless, std::__1::allocator<std::__1::pair<CDAtom* const, CDBond*>>>::insert[abi:ue170006]<std::__1::__map_const_iterator<std::__1::__tree_const_iterator<std::__1::__value_type<CDAtom*, CDBond*>, std::__1::__tree_node<std::__1::__value_type<CDAtom*, CDBond*>, void*>*, long>>>(std::__1::__map_const_iterator<std::__1::__tree_const_iterator<std::__1::__value_type<CDAtom*, CDBond*>, std::__1::__tree_node<std::__1::__value_type<CDAtom*, CDBond*>, void*>*, long>>, std::__1::__map_const_iterator<std::__1::__tree_const_iterator<std::__1::__value_type<CDAtom*, CDBond*>, std::__1::__tree_node<std::__1::__value_type<CDAtom*, CDBond*>, void*>*, long>>)` | 33 | Complex |
| `void std::__1::__introsort<std::__1::_ClassicAlgPolicy, CDAtom::GetSortedBondsByAttachmentNumber() const::$_4&, CDBond**, false>(CDBond**, CDBond**, CDAtom::GetSortedBondsByAttachmentNumber() const::$_4&, std::__1::iterator_traits<CDBond**>::difference_type, bool)` | 870 | Complex |
| `unsigned int std::__1::__sort3[abi:ue170006]<std::__1::_ClassicAlgPolicy, CDAtom::GetSortedBondsByAttachmentNumber() const::$_4&, CDBond**>(CDBond**, CDBond**, CDBond**, CDAtom::GetSortedBondsByAttachmentNumber() const::$_4&)` | 132 | Complex |
| `bool std::__1::__insertion_sort_incomplete[abi:ue170006]<std::__1::_ClassicAlgPolicy, CDAtom::GetSortedBondsByAttachmentNumber() const::$_4&, CDBond**>(CDBond**, CDBond**, CDAtom::GetSortedBondsByAttachmentNumber() const::$_4&)` | 159 | Complex |
| `void std::__1::__sort4[abi:ue170006]<std::__1::_ClassicAlgPolicy, CDAtom::GetSortedBondsByAttachmentNumber() const::$_4&, CDBond**>(CDBond**, CDBond**, CDBond**, CDBond**, CDAtom::GetSortedBondsByAttachmentNumber() const::$_4&)` | 94 | Complex |
| `void std::__1::vector<CDBond*, std::__1::allocator<CDBond*>>::__assign_with_size[abi:ue170006]<CDBond**, CDBond**>(CDBond**, CDBond**, long)` | 66 | Complex |
| `DelBondOnAtom(CDBond*, CDAtom*)` | 214 | Complex |
| `DoDelBond(CDBond*, bool, DeleteBondOption)` | 594 | Complex |
| `(anonymous namespace)::DeleteHydrogenBondsBetweenResidues(CDAtom&, CDAtom&)` | 91 | Complex |
| `(anonymous namespace)::ReduceBondOrder(CDBond&)` | 18 | Medium |
| `writeMimerReadLine(ExchangeType*, int, std::__1::vector<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::allocator<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>>&)` | 352 | Complex |
| `writeMimerShiftLine(ExchangeType*, int, std::__1::vector<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::allocator<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>>&, int*, int*, int*)` | 775 | Complex |
| `NextBondType(NMRMolType*, ExchangeType*, int*, int, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&)` | 116 | Complex |
| `FindLastBondtype(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&)` | 38 | Complex |
| `ConvertInternalClipboardStylesEndianess(StScrpRec*, bool)` | 88 | Complex |
| `LineDeltaRounded(CDObject const*, double, double, double, double, double, cs::PointTemplate3D<double>*)` | 92 | Complex |
| `LazyValue<std::__1::shared_ptr<BondDrawer>>::~LazyValue()` | 32 | Medium |
| `LazyValue<std::__1::vector<BondPart, std::__1::allocator<BondPart>>>::~LazyValue()` | 37 | Complex |
| `LazyValue<CDObjectSet<CDBond>>::~LazyValue()` | 35 | Complex |
| `(anonymous namespace)::IsRoutedBondStraight(CDBond const&)` | 194 | Complex |
| `(anonymous namespace)::Get3DBondLength(CDBond const&)` | 20 | Medium |
| `(anonymous namespace)::ManageStereoTag(CDBond const&, CDObjectTag*, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 29 | Medium |
| `(anonymous namespace)::NumDoubleBonds(CDAtom const*)` | 29 | Medium |
| `LazyValue<std::__1::shared_ptr<BondDrawer>>::Recalculate() const` | 94 | Complex |
| `__GLOBAL__sub_I_CDBond.cpp` | 18 | Medium |
| `IsMiteredBond(CDBond*)` | 28 | Medium |
| `FindNearEnds(CDAtom const&, CDAtom const&, CDBond*&, CDBond*&)` | 176 | Complex |
| `GetBondInfo(CDBond const*, cs::PointTemplate3D<double>*, cs::PointTemplate3D<double>*, cs::PointTemplate3D<double>*, cs::PointTemplate3D<double>*)` | 52 | Complex |
| `FindOneDelta(CDAtom const&, CDBond const*, cs::PointTemplate3D<double> const&, cs::PointTemplate3D<double> const&, cs::PointTemplate3D<double> const&, cs::PointTemplate3D<double> const&, cs::PointTemplate3D<double>&)` | 240 | Complex |
| `FindDeltas(CDAtom const&, CDAtom const&, cs::PointTemplate3D<double> const&, cs::PointTemplate3D<double> const&, cs::PointTemplate3D<double> const&, cs::PointTemplate3D<double> const&, cs::PointTemplate3D<double>&, cs::PointTemplate3D<double>&)` | 118 | Complex |
| `ClipBondPolysToPoly(CDBond const&, std::__1::vector<BondPart, std::__1::allocator<BondPart>> const&, CwPoly&)` | 443 | Complex |
| `ClipBondToDiamond(CDBond const&, std::__1::vector<BondPart, std::__1::allocator<BondPart>> const&, cs::PointTemplate3D<double> const&, double)` | 66 | Complex |
| `ClipBondToFragmentationLines(CDBond const&, std::__1::vector<BondPart, std::__1::allocator<BondPart>> const&)` | 214 | Complex |
| `ClipBondToCrossingBonds(CDBond const&, std::__1::vector<BondPart, std::__1::allocator<BondPart>> const&)` | 343 | Complex |
| `ClipBondPolys(CDBond const&, std::__1::vector<BondPart, std::__1::allocator<BondPart>> const&)` | 172 | Complex |
| `GetBondRankPoint(CDAtom const&, CDBond const&)` | 31 | Medium |
| `BondEnds(CDBond const*, cs::PointTemplate3D<double>&, cs::PointTemplate3D<double>&, CDAtom const*)` | 38 | Complex |
| `GetBondRank(CDAtom const&, CDBond const&)` | 30 | Medium |
| `GetBondRankRect(CDAtom const&, CDBond const&)` | 102 | Complex |
| `DrawBondRankGraphic(CwPortBase&, CDAtom const&, CDBond const&)` | 44 | Complex |
| `CompBondEnd(CDAtom const*, CDAtom const*, int, int, cs::PointTemplate3D<double> const&, cs::PointTemplate3D<double> const&, cs::PointTemplate3D<double>*, double)` | 188 | Complex |
| `void std::__1::vector<BondPart, std::__1::allocator<BondPart>>::__init_with_size[abi:ue170006]<BondPart*, BondPart*>(BondPart*, BondPart*, unsigned long)` | 33 | Complex |
| `__GLOBAL__sub_I_DrawBond.cpp` | 1123 | Complex |
| `Parse__TestShortCut(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, AtomBondTable const**, unsigned long)` | 116 | Complex |
| `__GLOBAL__sub_I_BondDrawerBridged.cpp` | 1330 | Complex |
| `ChangeBondType(CDBond*, cs::PointTemplate3D<double> const&)` | 329 | Complex |
| `ChangeDoubleBondSide(CDBond*, signed char&)` | 73 | Complex |
| `BringBondToFront(CDBond*)` | 105 | Complex |
| `GetOtherPtForBond(cs::PointTemplate3D<double> const&, signed char*, bool, CDAtom*)` | 161 | Complex |
| `GetSproutedBondLength(CDAtom const&)` | 227 | Complex |
| `DropFirstBond(Page*, CDAtom*, cs::PointTemplate3D<double> const&, CDAtom**, CDAtom**, signed char*, signed char*, bool)` | 210 | Complex |
| `DropBondBetweenAtoms(CDAtom*, CDAtom*, signed char, signed char, int, signed char)` | 142 | Complex |
| `RemoveAtomBetweenBonds(CDAtom*)` | 109 | Complex |
| `InsertIntoBond(CDBond*, CDAtom*, double, bool)` | 185 | Complex |
| `DropBond(Page*, CDAtom*, cs::PointTemplate3D<double> const&, bool)` | 42 | Complex |
| `CrossCheckBond(CDBond*, cs::PointTemplate3D<double> const&, cs::PointTemplate3D<double> const&)` | 111 | Complex |
| `ReverseBondDirection(signed char)` | 13 | Medium |
| `ReverseStereoBond(signed char)` | 12 | Medium |
| `(anonymous namespace)::MolecularFormulaLinearizer::~MolecularFormulaLinearizer()` | 22 | Medium |
| `void std::__1::vector<AttachmentBond, std::__1::allocator<AttachmentBond>>::__push_back_slow_path<AttachmentBond>(AttachmentBond&&)` | 68 | Complex |
| `void std::__1::vector<AttachmentBond, std::__1::allocator<AttachmentBond>>::__init_with_size[abi:ue170006]<AttachmentBond*, AttachmentBond*>(AttachmentBond*, AttachmentBond*, unsigned long)` | 29 | Medium |
| `void std::__1::vector<AttachmentBond, std::__1::allocator<AttachmentBond>>::__construct_at_end<AttachmentBond*, AttachmentBond*>(AttachmentBond*, AttachmentBond*, unsigned long)` | 21 | Medium |
| `void std::__1::vector<AttachmentBond, std::__1::allocator<AttachmentBond>>::__assign_with_size[abi:ue170006]<AttachmentBond*, AttachmentBond*>(AttachmentBond*, AttachmentBond*, long)` | 111 | Complex |
| `void std::__1::__tree<std::__1::__value_type<CDAtom*, CDBond*>, std::__1::__map_value_compare<CDAtom*, std::__1::__value_type<CDAtom*, CDBond*>, CDless, true>, std::__1::allocator<std::__1::__value_type<CDAtom*, CDBond*>>>::__assign_multi<std::__1::__tree_const_iterator<std::__1::__value_type<CDAtom*, CDBond*>, std::__1::__tree_node<std::__1::__value_type<CDAtom*, CDBond*>, void*>*, long>>(std::__1::__tree_const_iterator<std::__1::__value_type<CDAtom*, CDBond*>, std::__1::__tree_node<std::__1::__value_type<CDAtom*, CDBond*>, void*>*, long>, std::__1::__tree_const_iterator<std::__1::__value_type<CDAtom*, CDBond*>, std::__1::__tree_node<std::__1::__value_type<CDAtom*, CDBond*>, void*>*, long>)` | 94 | Complex |
| `CalcRingCircle(double, std::__1::vector<cs::PointTemplate3D<double>, std::__1::allocator<cs::PointTemplate3D<double>>> const&, cs::PointTemplate3D<double>*, double*)` | 78 | Complex |
| `AddCircleToRing(std::__1::vector<CDAtom*, std::__1::allocator<CDAtom*>> const&, bool)` | 290 | Complex |
| `CalcRing(std::__1::vector<cs::PointTemplate3D<double>, std::__1::allocator<cs::PointTemplate3D<double>>>&, bool)` | 308 | Complex |
| `CalcRegRing(int, std::__1::vector<cs::PointTemplate3D<double>, std::__1::allocator<cs::PointTemplate3D<double>>>&)` | 40 | Complex |
| `PlaceRing(Page*, cs::PointTemplate3D<double>, cs::PointTemplate3D<double>, bool, bool, bool)` | 1134 | Complex |
| `RotateRing(double, std::__1::vector<CDAtom*, std::__1::allocator<CDAtom*>>&)` | 118 | Complex |
| `FuseRing(CDBond*, bool, bool)` | 143 | Complex |
| `NumAdjacentRingAtoms(Page*, cs::PointTemplate3D<double>, cs::PointTemplate3D<double>, bool)` | 205 | Complex |
| `DropRing(Page*, cs::PointTemplate3D<double>, bool, bool, bool)` | 479 | Complex |
| `(anonymous namespace)::AddAtomAndConnectedBonds(CDAtom&)` | 41 | Complex |
| `DrawPolyLine(DocScale*, CwPortBase&, cs::PointTemplate3D<double> const&, cs::PointTemplate3D<double> const&, double)` | 181 | Complex |
| `void std::__1::set<CDBond const*, std::__1::less<CDBond const*>, std::__1::allocator<CDBond const*>>::insert[abi:ue170006]<std::__1::__tree_const_iterator<CDBond const*, std::__1::__tree_node<CDBond const*, void*>*, long>>(std::__1::__tree_const_iterator<CDBond const*, std::__1::__tree_node<CDBond const*, void*>*, long>, std::__1::__tree_const_iterator<CDBond const*, std::__1::__tree_node<CDBond const*, void*>*, long>)` | 33 | Complex |
| `void std::__1::allocator<RingFinder::Node>::construct[abi:ue170006]<RingFinder::Node, RingFinder::Node>(RingFinder::Node*, RingFinder::Node&&)` | 26 | Medium |
| `void std::__1::vector<RingFinder::Node, std::__1::allocator<RingFinder::Node>>::__push_back_slow_path<RingFinder::Node const&>(RingFinder::Node const&)` | 70 | Complex |
| `void std::__1::allocator<RingFinder::Node>::construct[abi:ue170006]<RingFinder::Node, RingFinder::Node const&>(RingFinder::Node*, RingFinder::Node const&)` | 59 | Complex |
| `void std::__1::vector<RingFinder::PathMessage, std::__1::allocator<RingFinder::PathMessage>>::__init_with_size[abi:ue170006]<RingFinder::PathMessage*, RingFinder::PathMessage*>(RingFinder::PathMessage*, RingFinder::PathMessage*, unsigned long)` | 33 | Complex |
| `void std::__1::vector<RingFinder::PathMessage, std::__1::allocator<RingFinder::PathMessage>>::__construct_one_at_end[abi:ue170006]<RingFinder::PathMessage const&>(RingFinder::PathMessage const&)` | 29 | Medium |
| `void std::__1::vector<RingFinder::PathMessage, std::__1::allocator<RingFinder::PathMessage>>::__push_back_slow_path<RingFinder::PathMessage const&>(RingFinder::PathMessage const&)` | 83 | Complex |
| `void std::__1::__hash_table<std::__1::__hash_value_type<unsigned long, std::__1::vector<RingFinder::PathMessage const*, std::__1::allocator<RingFinder::PathMessage const*>>>, std::__1::__unordered_map_hasher<unsigned long, std::__1::__hash_value_type<unsigned long, std::__1::vector<RingFinder::PathMessage const*, std::__1::allocator<RingFinder::PathMessage const*>>>, std::__1::hash<unsigned long>, std::__1::equal_to<unsigned long>, true>, std::__1::__unordered_map_equal<unsigned long, std::__1::__hash_value_type<unsigned long, std::__1::vector<RingFinder::PathMessage const*, std::__1::allocator<RingFinder::PathMessage const*>>>, std::__1::equal_to<unsigned long>, std::__1::hash<unsigned long>, true>, std::__1::allocator<std::__1::__hash_value_type<unsigned long, std::__1::vector<RingFinder::PathMessage const*, std::__1::allocator<RingFinder::PathMessage const*>>>>>::__rehash<true>(unsigned long)` | 55 | Complex |
| `void std::__1::__hash_table<std::__1::__hash_value_type<unsigned long, std::__1::vector<RingFinder::PathMessage const*, std::__1::allocator<RingFinder::PathMessage const*>>>, std::__1::__unordered_map_hasher<unsigned long, std::__1::__hash_value_type<unsigned long, std::__1::vector<RingFinder::PathMessage const*, std::__1::allocator<RingFinder::PathMessage const*>>>, std::__1::hash<unsigned long>, std::__1::equal_to<unsigned long>, true>, std::__1::__unordered_map_equal<unsigned long, std::__1::__hash_value_type<unsigned long, std::__1::vector<RingFinder::PathMessage const*, std::__1::allocator<RingFinder::PathMessage const*>>>, std::__1::equal_to<unsigned long>, std::__1::hash<unsigned long>, true>, std::__1::allocator<std::__1::__hash_value_type<unsigned long, std::__1::vector<RingFinder::PathMessage const*, std::__1::allocator<RingFinder::PathMessage const*>>>>>::__do_rehash<true>(unsigned long)` | 86 | Complex |
| `void std::__1::__introsort<std::__1::_ClassicAlgPolicy, RingFinder::SelectCycles()::$_0&, boost::dynamic_bitset<unsigned long, std::__1::allocator<unsigned long>>*, false>(boost::dynamic_bitset<unsigned long, std::__1::allocator<unsigned long>>*, boost::dynamic_bitset<unsigned long, std::__1::allocator<unsigned long>>*, RingFinder::SelectCycles()::$_0&, std::__1::iterator_traits<boost::dynamic_bitset<unsigned long, std::__1::allocator<unsigned long>>*>::difference_type, bool)` | 792 | Complex |
| `unsigned int std::__1::__sort3[abi:ue170006]<std::__1::_ClassicAlgPolicy, RingFinder::SelectCycles()::$_0&, boost::dynamic_bitset<unsigned long, std::__1::allocator<unsigned long>>*>(boost::dynamic_bitset<unsigned long, std::__1::allocator<unsigned long>>*, boost::dynamic_bitset<unsigned long, std::__1::allocator<unsigned long>>*, boost::dynamic_bitset<unsigned long, std::__1::allocator<unsigned long>>*, RingFinder::SelectCycles()::$_0&)` | 119 | Complex |
| `bool std::__1::__insertion_sort_incomplete[abi:ue170006]<std::__1::_ClassicAlgPolicy, RingFinder::SelectCycles()::$_0&, boost::dynamic_bitset<unsigned long, std::__1::allocator<unsigned long>>*>(boost::dynamic_bitset<unsigned long, std::__1::allocator<unsigned long>>*, boost::dynamic_bitset<unsigned long, std::__1::allocator<unsigned long>>*, RingFinder::SelectCycles()::$_0&)` | 157 | Complex |
| `void std::__1::__sort4[abi:ue170006]<std::__1::_ClassicAlgPolicy, RingFinder::SelectCycles()::$_0&, boost::dynamic_bitset<unsigned long, std::__1::allocator<unsigned long>>*>(boost::dynamic_bitset<unsigned long, std::__1::allocator<unsigned long>>*, boost::dynamic_bitset<unsigned long, std::__1::allocator<unsigned long>>*, boost::dynamic_bitset<unsigned long, std::__1::allocator<unsigned long>>*, boost::dynamic_bitset<unsigned long, std::__1::allocator<unsigned long>>*, RingFinder::SelectCycles()::$_0&)` | 72 | Complex |
| `__GLOBAL__sub_I_RingFinder.cpp` | 18 | Medium |
| `Hotkey_FuseRing(CDBond*, int, bool)` | 422 | Complex |
| `Hotkey_SetBondOrder(CDBond*, int)` | 12 | Medium |
| `Hotkey_SetBondDisplay(CDBond*, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 323 | Complex |
| `Hotkey_SetDoubleBondAlignment(CDBond*, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 95 | Complex |
| `Hotkey_SetAtomSprout(CDAtom*, std::__1::vector<CDBond*, std::__1::allocator<CDBond*>>&, int)` | 1225 | Complex |
| `(anonymous namespace)::AddMethyl(CDAtom*, std::__1::vector<CDBond*, std::__1::allocator<CDBond*>>&, bool)` | 107 | Complex |
| `(anonymous namespace)::AddRing(CDAtom*, std::__1::vector<CDBond*, std::__1::allocator<CDBond*>>&, int, bool)` | 431 | Complex |
| `(anonymous namespace)::AddDimethyl(CDAtom*, std::__1::vector<CDBond*, std::__1::allocator<CDBond*>>&, (anonymous namespace)::bondFlag)` | 944 | Complex |
| `Hotkey_ApplyBondHotkey(CDBond*, CHotkey const*)` | 383 | Complex |
| `(anonymous namespace)::AddLeadingSingleBond(CDAtom*, std::__1::vector<CDBond*, std::__1::allocator<CDBond*>>&, bool)` | 79 | Complex |
| `(anonymous namespace)::HasMultipleBonds(CDAtom*)` | 32 | Medium |
| `(anonymous namespace)::FindTheMoreVertical(CDAtom*, CDBond*, CDBond*)` | 42 | Complex |
| `SimilarityAdd(NMRMolType*, int, IncLineType*, int)` | 58 | Complex |
| `NewXName(int, IncLineType*, int)` | 45 | Complex |
| `ClassifyXRings(SubstituentType*)` | 391 | Complex |
| `SimpleAdd(NMRMolType*, int, IncLineType*, int, int, int)` | 95 | Complex |
| `AlphaAdd(NMRMolType*, int, IncLineType*, int, int)` | 127 | Complex |
| `DeltaAdd(NMRMolType*, int, IncLineType*, int, int, int)` | 149 | Complex |
| `AllBondsEquivalent(NMRMolType*, SubstructureType*, std::__1::vector<int, std::__1::allocator<int>>&)` | 61 | Complex |
| `void DeleteAndNull<DerivedAtomBondTable>(DerivedAtomBondTable*&)` | 37 | Complex |
| `ReadLine(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, int&, char*)` | 47 | Complex |
| `__GLOBAL__sub_I_BondDrawerCyclic.cpp` | 141 | Complex |
| `__GLOBAL__sub_I_RingFillColorTool.cpp` | 31 | Medium |
| `AbtToCc_Bond(BondTabEntry const&, ccBond&, SdgStyles*, int)` | 115 | Complex |
| `CcToAbt_Bond(ccBond const&, BondTabEntry&, SdgStyles*, int, BondTabEntry const*)` | 170 | Complex |
| `Abt2ccMol(AtomBondTable const&, ccMolecule&, SdgStyles*, bool)` | 354 | Complex |
| `CcMol2Abt(ccMolecule const&, AtomBondTable&, SdgStyles*, bool, double const&)` | 237 | Complex |
| `SDGCleanUp(DerivedAtomBondTable&, unsigned int, std::__1::set<int, std::__1::less<int>, std::__1::allocator<int>> const*, std::__1::set<int, std::__1::less<int>, std::__1::allocator<int>> const*, short, short, std::__1::map<int, int, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, int>>>*, std::__1::map<int, int, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, int>>>*, sdgException*)` | 215 | Complex |
| `WriteCDXObjectSet(CdSelection const&, int&, CDXObject*, std::__1::set<CDObject*, CDless, std::__1::allocator<CDObject*>> const&, CDGroupLikeThing const*, std::__1::map<CDAtom*, CDBond*, std::__1::less<CDAtom*>, std::__1::allocator<std::__1::pair<CDAtom* const, CDBond*>>>*)` | 774 | Complex |
| `WriteCDXAtomBondTable(Page*, CDAtom const*, DerivedAtomBondTable const&, int&)` | 1113 | Complex |
| `void std::__1::map<CDBond const*, int, std::__1::less<CDBond const*>, std::__1::allocator<std::__1::pair<CDBond const* const, int>>>::insert[abi:ue170006]<std::__1::__map_const_iterator<std::__1::__tree_const_iterator<std::__1::__value_type<CDBond const*, int>, std::__1::__tree_node<std::__1::__value_type<CDBond const*, int>, void*>*, long>>>(std::__1::__map_const_iterator<std::__1::__tree_const_iterator<std::__1::__value_type<CDBond const*, int>, std::__1::__tree_node<std::__1::__value_type<CDBond const*, int>, void*>*, long>>, std::__1::__map_const_iterator<std::__1::__tree_const_iterator<std::__1::__value_type<CDBond const*, int>, std::__1::__tree_node<std::__1::__value_type<CDBond const*, int>, void*>*, long>>)` | 33 | Complex |
| `void std::__1::map<int, CDBond const*, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, CDBond const*>>>::insert[abi:ue170006]<std::__1::__map_const_iterator<std::__1::__tree_const_iterator<std::__1::__value_type<int, CDBond const*>, std::__1::__tree_node<std::__1::__value_type<int, CDBond const*>, void*>*, long>>>(std::__1::__map_const_iterator<std::__1::__tree_const_iterator<std::__1::__value_type<int, CDBond const*>, std::__1::__tree_node<std::__1::__value_type<int, CDBond const*>, void*>*, long>>, std::__1::__map_const_iterator<std::__1::__tree_const_iterator<std::__1::__value_type<int, CDBond const*>, std::__1::__tree_node<std::__1::__value_type<int, CDBond const*>, void*>*, long>>)` | 33 | Complex |
| `void std::__1::__introsort<std::__1::_ClassicAlgPolicy, std::__1::__less<void, void>&, std::__1::reverse_iterator<std::__1::__wrap_iter<BondTabEntry*>>, false>(std::__1::reverse_iterator<std::__1::__wrap_iter<BondTabEntry*>>, std::__1::reverse_iterator<std::__1::__wrap_iter<BondTabEntry*>>, std::__1::__less<void, void>&, std::__1::iterator_traits<std::__1::reverse_iterator<std::__1::__wrap_iter<BondTabEntry*>>>::difference_type, bool)` | 283 | Complex |
| `void std::__1::__insertion_sort[abi:ue170006]<std::__1::_ClassicAlgPolicy, std::__1::__less<void, void>&, std::__1::reverse_iterator<std::__1::__wrap_iter<BondTabEntry*>>>(std::__1::reverse_iterator<std::__1::__wrap_iter<BondTabEntry*>>, std::__1::reverse_iterator<std::__1::__wrap_iter<BondTabEntry*>>, std::__1::__less<void, void>&)` | 30 | Medium |
| `unsigned int std::__1::__sort3[abi:ue170006]<std::__1::_ClassicAlgPolicy, std::__1::__less<void, void>&, std::__1::reverse_iterator<std::__1::__wrap_iter<BondTabEntry*>>>(std::__1::reverse_iterator<std::__1::__wrap_iter<BondTabEntry*>>, std::__1::reverse_iterator<std::__1::__wrap_iter<BondTabEntry*>>, std::__1::reverse_iterator<std::__1::__wrap_iter<BondTabEntry*>>, std::__1::__less<void, void>&)` | 67 | Complex |
| `bool std::__1::__insertion_sort_incomplete[abi:ue170006]<std::__1::_ClassicAlgPolicy, std::__1::__less<void, void>&, std::__1::reverse_iterator<std::__1::__wrap_iter<BondTabEntry*>>>(std::__1::reverse_iterator<std::__1::__wrap_iter<BondTabEntry*>>, std::__1::reverse_iterator<std::__1::__wrap_iter<BondTabEntry*>>, std::__1::__less<void, void>&)` | 119 | Complex |
| `void std::__1::__sort4[abi:ue170006]<std::__1::_ClassicAlgPolicy, std::__1::__less<void, void>&, std::__1::reverse_iterator<std::__1::__wrap_iter<BondTabEntry*>>>(std::__1::reverse_iterator<std::__1::__wrap_iter<BondTabEntry*>>, std::__1::reverse_iterator<std::__1::__wrap_iter<BondTabEntry*>>, std::__1::reverse_iterator<std::__1::__wrap_iter<BondTabEntry*>>, std::__1::reverse_iterator<std::__1::__wrap_iter<BondTabEntry*>>, std::__1::__less<void, void>&)` | 52 | Complex |
| `void std::__1::__sort5[abi:ue170006]<std::__1::_ClassicAlgPolicy, std::__1::__less<void, void>&, std::__1::reverse_iterator<std::__1::__wrap_iter<BondTabEntry*>>>(std::__1::reverse_iterator<std::__1::__wrap_iter<BondTabEntry*>>, std::__1::reverse_iterator<std::__1::__wrap_iter<BondTabEntry*>>, std::__1::reverse_iterator<std::__1::__wrap_iter<BondTabEntry*>>, std::__1::reverse_iterator<std::__1::__wrap_iter<BondTabEntry*>>, std::__1::reverse_iterator<std::__1::__wrap_iter<BondTabEntry*>>, std::__1::__less<void, void>&)` | 67 | Complex |
| `void std::__1::__sift_down[abi:ue170006]<std::__1::_ClassicAlgPolicy, std::__1::__less<void, void>&, std::__1::reverse_iterator<std::__1::__wrap_iter<BondTabEntry*>>>(std::__1::reverse_iterator<std::__1::__wrap_iter<BondTabEntry*>>, std::__1::__less<void, void>&, std::__1::iterator_traits<std::__1::reverse_iterator<std::__1::__wrap_iter<BondTabEntry*>>>::difference_type, std::__1::reverse_iterator<std::__1::__wrap_iter<BondTabEntry*>>)` | 60 | Complex |
| `void std::__1::__sift_up[abi:ue170006]<std::__1::_ClassicAlgPolicy, std::__1::__less<void, void>&, std::__1::reverse_iterator<std::__1::__wrap_iter<BondTabEntry*>>>(std::__1::reverse_iterator<std::__1::__wrap_iter<BondTabEntry*>>, std::__1::reverse_iterator<std::__1::__wrap_iter<BondTabEntry*>>, std::__1::__less<void, void>&, std::__1::iterator_traits<std::__1::reverse_iterator<std::__1::__wrap_iter<BondTabEntry*>>>::difference_type)` | 30 | Medium |
| `void std::__1::vector<CDXReader::CDXBondInfo, std::__1::allocator<CDXReader::CDXBondInfo>>::__init_with_size[abi:ue170006]<CDXReader::CDXBondInfo*, CDXReader::CDXBondInfo*>(CDXReader::CDXBondInfo*, CDXReader::CDXBondInfo*, unsigned long)` | 30 | Medium |
| `(anonymous namespace)::HasInterBackboneHydrogenBond(CDAtom const&, std::__1::vector<CDAtom*, std::__1::allocator<CDAtom*>> const&)` | 37 | Complex |
| `CurrentBondType(bool)` | 19 | Medium |
| `CurrentBondOrder()` | 14 | Medium |
| `DrawTableLineTo(Page*, CwPortBase&, cs::PointTemplate3D<double> const&, double, cs::PointTemplate3D<double> const&, double, BorderLineType const&)` | 203 | Complex |
| `RegCodeVersionCodeToVersionDouble(OfficeVer)` | 7 | Medium |
| `CDSet<CDBond, CDInstanceIDLess<CDBond>>::Intersects(CDSet<CDBond, CDInstanceIDLess<CDBond>> const&) const` | 41 | Complex |
| `CDSet<FragmentationLine, TransparentLess<FragmentationLine>>::Union(CDSet<FragmentationLine, TransparentLess<FragmentationLine>> const&)` | 35 | Complex |
| `CDSet<CDBond, CDInstanceIDLess<CDBond>>::XOr(CDSet<CDBond, CDInstanceIDLess<CDBond>> const&)` | 36 | Complex |
| `CDSet<FragmentationLine, TransparentLess<FragmentationLine>>::remove(FragmentationLine*)` | 28 | Medium |
| `void std::__1::set<FragmentationLine*, TransparentLess<FragmentationLine>, std::__1::allocator<FragmentationLine*>>::insert[abi:ue170006]<std::__1::__tree_const_iterator<FragmentationLine*, std::__1::__tree_node<FragmentationLine*, void*>*, long>>(std::__1::__tree_const_iterator<FragmentationLine*, std::__1::__tree_node<FragmentationLine*, void*>*, long>, std::__1::__tree_const_iterator<FragmentationLine*, std::__1::__tree_node<FragmentationLine*, void*>*, long>)` | 33 | Complex |
| `(anonymous namespace)::TemporaryBondDeletion(CDBond*, CDAtom*)` | 21 | Medium |
| `(anonymous namespace)::GetMonomerConnectionInfo(CDAtom&, CDBond&, CDAtom*&, unsigned long&)` | 43 | Complex |
| `(anonymous namespace)::MarkPseudoStereo(ccSet const&, DerivedAtomBondTable const&)` | 80 | Complex |
| `bool cs::RectIntersectsLineSegment2D<double>(cs::RectTemplate<double> const&, double, double, double, double, bool)` | 178 | Complex |
| `double cs::DistSquaredBetweenLineSegments2D<cs::PointTemplate2D<double>>(cs::PointTemplate2D<double>, cs::PointTemplate2D<double>, cs::PointTemplate2D<double>, cs::PointTemplate2D<double>, cs::PointTemplate2D<double>*)` | 76 | Complex |
| `double cs::DistSquaredToLineSegment2D<cs::PointTemplate2D<double>>(cs::PointTemplate2D<double> const&, cs::PointTemplate2D<double> const&, cs::PointTemplate2D<double> const&)` | 25 | Medium |
| `double cs::DistSquaredToLine2D<cs::PointTemplate2D<double>>(cs::PointTemplate2D<double> const&, cs::PointTemplate2D<double> const&, cs::PointTemplate2D<double> const&)` | 25 | Medium |
| `(anonymous namespace)::NumAdjacentBondsInSet(CDAtom const&, CDObjectSet<CDBond> const&)` | 35 | Complex |
| `(anonymous namespace)::CollectFragmentsInHydrogenBondedNetwork(CDObjectSet<CDFragment>&, CDFragment&)` | 150 | Complex |
| `unsigned long std::__1::__tree<std::__1::__value_type<int, CDBond*>, std::__1::__map_value_compare<int, std::__1::__value_type<int, CDBond*>, std::__1::less<int>, true>, std::__1::allocator<std::__1::__value_type<int, CDBond*>>>::__erase_unique<int>(int const&)` | 30 | Medium |
| `unsigned long std::__1::__tree<std::__1::__value_type<CDBond*, int>, std::__1::__map_value_compare<CDBond*, std::__1::__value_type<CDBond*, int>, std::__1::less<CDBond*>, true>, std::__1::allocator<std::__1::__value_type<CDBond*, int>>>::__erase_unique<CDBond*>(CDBond* const&)` | 30 | Medium |
| `(anonymous namespace)::GetHydrogenBondFragmentsConnectedToAtom(CDAtom const&, CDBond const&, CDObjectSet<CDObject>&)` | 98 | Complex |
| `__GLOBAL__sub_I_CDHydrogenBondedFragment.cpp` | 18 | Medium |
| `__GLOBAL__sub_I_BondDrawerStaggered.cpp` | 18 | Medium |
| `(anonymous namespace)::HasInterFragmentHydrogenBondedBases(std::__1::vector<CDAtom*, std::__1::allocator<CDAtom*>> const&)` | 79 | Complex |
| `(anonymous namespace)::HasIntraFragmentHydrogenBondedBases(std::__1::vector<CDAtom*, std::__1::allocator<CDAtom*>> const&)` | 79 | Complex |
| `(anonymous namespace)::GetBackboneBondByAttachmentNumber(SequenceGraph::Node const&, int)` | 32 | Medium |
| `(anonymous namespace)::CollectHydrogenBondsConnectedToExpandedResidue(CDChemicalProperty const&)` | 69 | Complex |
| `__TIFFsetDoubleArray` | 2 | Trivial |
| `_TIFFSwabDouble` | 17 | Medium |
| `_TIFFSwabArrayOfDouble` | 21 | Medium |
| `_XML_GetCurrentLineNumber` | 17 | Medium |
| `_normalizeLines` | 22 | Medium |
| `non-virtual thunk to CDGeometryLine::~CDGeometryLine()` | 1 | Trivial |
| `non-virtual thunk to CDGeometryLine::~CDGeometryLine()` | 1 | Trivial |
| `SetBondStereoEZ(StereoObj const&, LigandNode*, ccStereoCIP const&, bool)` | 761 | Complex |
| `SetBondStereoCisTrans(StereoObj const&, LigandNode*, ccStereoCIP const&, bool, bool)` | 1712 | Complex |
| `void DeleteAndNull<std::__1::vector<ccSimpleBondPair, std::__1::allocator<ccSimpleBondPair>>>(std::__1::vector<ccSimpleBondPair, std::__1::allocator<ccSimpleBondPair>>*&)` | 16 | Medium |
| `void DeleteAndNull<BondVectors>(BondVectors*&)` | 16 | Medium |
| `void DeleteAndNull<BondDirections>(BondDirections*&)` | 16 | Medium |
| `void std::__1::__stable_sort<std::__1::_ClassicAlgPolicy, sortByDescendingBondCount&, std::__1::__wrap_iter<ccMolecule const**>>(std::__1::__wrap_iter<ccMolecule const**>, std::__1::__wrap_iter<ccMolecule const**>, sortByDescendingBondCount&, std::__1::iterator_traits<std::__1::__wrap_iter<ccMolecule const**>>::difference_type, std::__1::iterator_traits<std::__1::__wrap_iter<ccMolecule const**>>::value_type*, long)` | 105 | Complex |
| `void std::__1::__insertion_sort[abi:ue170006]<std::__1::_ClassicAlgPolicy, sortByDescendingBondCount&, std::__1::__wrap_iter<ccMolecule const**>>(std::__1::__wrap_iter<ccMolecule const**>, std::__1::__wrap_iter<ccMolecule const**>, sortByDescendingBondCount&)` | 62 | Complex |
| `void std::__1::__stable_sort_move<std::__1::_ClassicAlgPolicy, sortByDescendingBondCount&, std::__1::__wrap_iter<ccMolecule const**>>(std::__1::__wrap_iter<ccMolecule const**>, std::__1::__wrap_iter<ccMolecule const**>, sortByDescendingBondCount&, std::__1::iterator_traits<std::__1::__wrap_iter<ccMolecule const**>>::difference_type, std::__1::iterator_traits<std::__1::__wrap_iter<ccMolecule const**>>::value_type*)` | 85 | Complex |
| `void std::__1::__merge_move_assign[abi:ue170006]<std::__1::_ClassicAlgPolicy, sortByDescendingBondCount&, ccMolecule const**, ccMolecule const**, std::__1::__wrap_iter<ccMolecule const**>>(ccMolecule const**, ccMolecule const**, ccMolecule const**, ccMolecule const**, std::__1::__wrap_iter<ccMolecule const**>, sortByDescendingBondCount&)` | 54 | Complex |
| `void std::__1::__inplace_merge<std::__1::_ClassicAlgPolicy, sortByDescendingBondCount&, std::__1::__wrap_iter<ccMolecule const**>>(std::__1::__wrap_iter<ccMolecule const**>, std::__1::__wrap_iter<ccMolecule const**>, std::__1::__wrap_iter<ccMolecule const**>, sortByDescendingBondCount&, std::__1::iterator_traits<std::__1::__wrap_iter<ccMolecule const**>>::difference_type, std::__1::iterator_traits<std::__1::__wrap_iter<ccMolecule const**>>::difference_type, std::__1::iterator_traits<std::__1::__wrap_iter<ccMolecule const**>>::value_type*, long)` | 143 | Complex |
| `void std::__1::__insertion_sort_move[abi:ue170006]<std::__1::_ClassicAlgPolicy, sortByDescendingBondCount&, std::__1::__wrap_iter<ccMolecule const**>>(std::__1::__wrap_iter<ccMolecule const**>, std::__1::__wrap_iter<ccMolecule const**>, std::__1::iterator_traits<std::__1::__wrap_iter<ccMolecule const**>>::value_type*, sortByDescendingBondCount&)` | 68 | Complex |
| `void std::__1::__merge_move_construct[abi:ue170006]<std::__1::_ClassicAlgPolicy, sortByDescendingBondCount&, std::__1::__wrap_iter<ccMolecule const**>, std::__1::__wrap_iter<ccMolecule const**>>(std::__1::__wrap_iter<ccMolecule const**>, std::__1::__wrap_iter<ccMolecule const**>, std::__1::__wrap_iter<ccMolecule const**>, std::__1::__wrap_iter<ccMolecule const**>, std::__1::iterator_traits<std::__1::__wrap_iter<ccMolecule const**>>::value_type*, sortByDescendingBondCount&)` | 54 | Complex |
| `void std::__1::__buffered_inplace_merge[abi:ue170006]<std::__1::_ClassicAlgPolicy, sortByDescendingBondCount&, std::__1::__wrap_iter<ccMolecule const**>>(std::__1::__wrap_iter<ccMolecule const**>, std::__1::__wrap_iter<ccMolecule const**>, std::__1::__wrap_iter<ccMolecule const**>, sortByDescendingBondCount&, std::__1::iterator_traits<std::__1::__wrap_iter<ccMolecule const**>>::difference_type, std::__1::iterator_traits<std::__1::__wrap_iter<ccMolecule const**>>::difference_type, std::__1::iterator_traits<std::__1::__wrap_iter<ccMolecule const**>>::value_type*)` | 48 | Complex |
| `void std::__1::__half_inplace_merge[abi:ue170006]<std::__1::_ClassicAlgPolicy, sortByDescendingBondCount&, ccMolecule const**, ccMolecule const**, std::__1::__wrap_iter<ccMolecule const**>, std::__1::__wrap_iter<ccMolecule const**>, std::__1::__wrap_iter<ccMolecule const**>>(ccMolecule const**, ccMolecule const**, std::__1::__wrap_iter<ccMolecule const**>, std::__1::__wrap_iter<ccMolecule const**>, std::__1::__wrap_iter<ccMolecule const**>, sortByDescendingBondCount&)` | 48 | Complex |
| `void std::__1::__half_inplace_merge[abi:ue170006]<std::__1::_ClassicAlgPolicy, std::__1::__invert<sortByDescendingBondCount&>, std::__1::reverse_iterator<ccMolecule const**>, std::__1::reverse_iterator<ccMolecule const**>, std::__1::reverse_iterator<std::__1::__wrap_iter<ccMolecule const**>>, std::__1::reverse_iterator<std::__1::__wrap_iter<ccMolecule const**>>, std::__1::reverse_iterator<std::__1::__wrap_iter<ccMolecule const**>>>(std::__1::reverse_iterator<ccMolecule const**>, std::__1::reverse_iterator<ccMolecule const**>, std::__1::reverse_iterator<std::__1::__wrap_iter<ccMolecule const**>>, std::__1::reverse_iterator<std::__1::__wrap_iter<ccMolecule const**>>, std::__1::reverse_iterator<std::__1::__wrap_iter<ccMolecule const**>>, std::__1::__invert<sortByDescendingBondCount&>&&)` | 53 | Complex |
| `UserStereoMatchByBond(int, std::__1::vector<ccMoleculeProperty*, std::__1::allocator<ccMoleculeProperty*>> const&, int, std::__1::vector<ccMoleculeProperty*, std::__1::allocator<ccMoleculeProperty*>> const&)` | 158 | Complex |
| `SortAtomsOrBondsIntoCanonicalOrder(ccSet const&, std::__1::vector<int, std::__1::allocator<int>> const&, std::__1::vector<int, std::__1::allocator<int>>&)` | 102 | Complex |
| `ccCCW_Ring(ccMolecule const&, int, std::__1::vector<int, std::__1::allocator<int>>&, ccAtomOrBondEnum, cs::CW_Sense)` | 332 | Complex |
| `FindTwoFlankingAtomsInSameRing(int, ccSet const&, ccSet const&, ccAdj const&, ccAlf const&, int&, int&)` | 81 | Complex |
| `ccCCW_Ring(ccMolecule const&, int, int*, ccAtomOrBondEnum, cs::CW_Sense)` | 37 | Complex |
| `ccCCW_Ring(ccMolecule const&, int, std::__1::vector<ccPoint2D, std::__1::allocator<ccPoint2D>>&, cs::CW_Sense)` | 55 | Complex |
| `void std::__1::allocator<ccHighlyCondensedRingStatistics>::construct[abi:ue170006]<ccHighlyCondensedRingStatistics, ccHighlyCondensedRingStatistics const&>(ccHighlyCondensedRingStatistics*, ccHighlyCondensedRingStatistics const&)` | 27 | Medium |
| `XMLPut(XMLDataSink&, CDXRingBondCount)` | 15 | Medium |
| `XMLPutEnum<CDXRingBondCount>::lookup(CDXRingBondCount)` | 52 | Complex |
| `XMLPutEnum<CDXRingBondCount>::lookup(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 47 | Complex |
| `void CDXMLPutAttribute<CDXRingBondCount>(XMLDataSink&, unsigned short, CDXRingBondCount const&)` | 64 | Complex |
| `XMLPutEnum<CDXRingBondCount>::FindByToken::operator()(XMLPutEnum<CDXRingBondCount>::Value const&) const` | 36 | Complex |
| `ccCreateBondCodes_8(ccMolecule const&, std::__1::vector<unsigned char, std::__1::allocator<unsigned char>>&, unsigned int, ccBondCodeOption, ccSet const*, unsigned short)` | 115 | Complex |
| `ccMakeBondOrderMask(ccMolecule const&, int, unsigned int, ccBondCodeOption, unsigned short)` | 40 | Complex |
| `ByBondCoverage(boost::shared_ptr<lcfsHitSummary> const&, boost::shared_ptr<lcfsHitSummary> const&)` | 9 | Medium |
| `(anonymous namespace)::UnmarkBonds(ccMolecule&)` | 28 | Medium |
| `(anonymous namespace)::normalizeLineEndings(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&)` | 128 | Complex |
| `void std::__1::__introsort<std::__1::_ClassicAlgPolicy, sortByDescendingBondCount&, ccMolecule**, false>(ccMolecule**, ccMolecule**, sortByDescendingBondCount&, std::__1::iterator_traits<ccMolecule**>::difference_type, bool)` | 222 | Complex |
| `void std::__1::__insertion_sort[abi:ue170006]<std::__1::_ClassicAlgPolicy, sortByDescendingBondCount&, ccMolecule**>(ccMolecule**, ccMolecule**, sortByDescendingBondCount&)` | 61 | Complex |
| `void std::__1::__insertion_sort_unguarded[abi:ue170006]<std::__1::_ClassicAlgPolicy, sortByDescendingBondCount&, ccMolecule**>(ccMolecule**, ccMolecule**, sortByDescendingBondCount&)` | 48 | Complex |
| `unsigned int std::__1::__sort3[abi:ue170006]<std::__1::_ClassicAlgPolicy, sortByDescendingBondCount&, ccMolecule**>(ccMolecule**, ccMolecule**, ccMolecule**, sortByDescendingBondCount&)` | 91 | Complex |
| `ccMolecule** std::__1::__partition_with_equals_on_left[abi:ue170006]<std::__1::_ClassicAlgPolicy, ccMolecule**, sortByDescendingBondCount&>(ccMolecule**, ccMolecule**, sortByDescendingBondCount&)` | 110 | Complex |
| `bool std::__1::__insertion_sort_incomplete[abi:ue170006]<std::__1::_ClassicAlgPolicy, sortByDescendingBondCount&, ccMolecule**>(ccMolecule**, ccMolecule**, sortByDescendingBondCount&)` | 127 | Complex |
| `void std::__1::__sort4[abi:ue170006]<std::__1::_ClassicAlgPolicy, sortByDescendingBondCount&, ccMolecule**>(ccMolecule**, ccMolecule**, ccMolecule**, ccMolecule**, sortByDescendingBondCount&)` | 64 | Complex |
| `void std::__1::__sort5[abi:ue170006]<std::__1::_ClassicAlgPolicy, sortByDescendingBondCount&, ccMolecule**>(ccMolecule**, ccMolecule**, ccMolecule**, ccMolecule**, ccMolecule**, sortByDescendingBondCount&)` | 83 | Complex |
| `ccMolecule** std::__1::__partial_sort_impl[abi:ue170006]<std::__1::_ClassicAlgPolicy, sortByDescendingBondCount&, ccMolecule**, ccMolecule**>(ccMolecule**, ccMolecule**, ccMolecule**, sortByDescendingBondCount&)` | 94 | Complex |
| `void std::__1::__sift_down[abi:ue170006]<std::__1::_ClassicAlgPolicy, sortByDescendingBondCount&, ccMolecule**>(ccMolecule**, sortByDescendingBondCount&, std::__1::iterator_traits<ccMolecule**>::difference_type, ccMolecule**)` | 106 | Complex |
| `ccMolecule** std::__1::__floyd_sift_down[abi:ue170006]<std::__1::_ClassicAlgPolicy, sortByDescendingBondCount&, ccMolecule**>(ccMolecule**, sortByDescendingBondCount&, std::__1::iterator_traits<ccMolecule**>::difference_type)` | 51 | Complex |
| `void std::__1::__sift_up[abi:ue170006]<std::__1::_ClassicAlgPolicy, sortByDescendingBondCount&, ccMolecule**>(ccMolecule**, ccMolecule**, sortByDescendingBondCount&, std::__1::iterator_traits<ccMolecule**>::difference_type)` | 51 | Complex |
| `ccLineToLine_Angle(ccPoint3D const&, ccPoint3D const&)` | 28 | Medium |
| `ccGetRotationOfLineToZAxis(ccPoint3D const&, double&, double&)` | 33 | Complex |
| `ccClipLineWithBox(ccPoint2D const&, ccPoint2D&, ccRect2D const&, int*)` | 123 | Complex |
| `ccIsPointToLeftOfLine(ccPoint2D const&, ccLine<ccPoint2D, ccPoint2D> const&)` | 20 | Medium |
| `(anonymous namespace)::HasAtLeastOneDoubleBond(ccMolecule const&, ccSet const&)` | 56 | Complex |
| `(anonymous namespace)::HasAllWildcardBondsInAFiveOrSixMemberedRing(ccMolecule const&, ccSet const&)` | 102 | Complex |
| `void std::__1::vector<CDXBond*, std::__1::allocator<CDXBond*>>::__init_with_size[abi:ue170006]<CDXBond**, CDXBond**>(CDXBond**, CDXBond**, unsigned long)` | 30 | Medium |
| `void std::__1::vector<CDXBond*, std::__1::allocator<CDXBond*>>::__assign_with_size[abi:ue170006]<CDXBond**, CDXBond**>(CDXBond**, CDXBond**, long)` | 66 | Complex |
| `void std::__1::shared_ptr<csMinimize::BondTerm>::reset[abi:ue170006]<csMinimize::BondHarmonicTerm, void>(csMinimize::BondHarmonicTerm*)` | 26 | Medium |
| `void std::__1::shared_ptr<csMinimize::BondTerm>::reset[abi:ue170006]<csMinimize::BondMorseTerm, void>(csMinimize::BondMorseTerm*)` | 26 | Medium |
| `int LBFGSpp::LBFGSSolver<double, LBFGSpp::LineSearchBacktracking>::minimize<csMinimize::MinimizeUFF>(csMinimize::MinimizeUFF&, Eigen::Matrix<double, -1, 1, 0, -1, 1>&, double&)` | 310 | Complex |
| `void LBFGSpp::LineSearchBacktracking<double>::LineSearch<csMinimize::MinimizeUFF>(csMinimize::MinimizeUFF&, double&, Eigen::Matrix<double, -1, 1, 0, -1, 1>&, Eigen::Matrix<double, -1, 1, 0, -1, 1>&, double&, Eigen::Matrix<double, -1, 1, 0, -1, 1> const&, Eigen::Matrix<double, -1, 1, 0, -1, 1> const&, LBFGSpp::LBFGSParam<double> const&)` | 202 | Complex |
| `CumuleneLabeler<GenericAtom, GenericBond>::operator()(std::__1::vector<GenericAtom, std::__1::allocator<GenericAtom>>&, std::__1::vector<GenericBond, std::__1::allocator<GenericBond>>&)` | 426 | Complex |
| `GenericReader<GenericBond>::operator()()` | 32 | Medium |
| `ccBondTypeChar(ccBondCode, bool)` | 14 | Medium |
| `ccBondTypeChar_Lookup(char, bool*)` | 28 | Medium |
| `ccBondTypeString(ccBondCode, bool)` | 17 | Medium |
| `GetCDXBondType(short, short, CDXBondOrder&, CDXBondDisplay&, CDXBondDisplay&, CDXBondDoublePosition&)` | 99 | Complex |
| `ChmToCDXBondType(CDXBond*, short, short, bool)` | 87 | Complex |
| `(anonymous namespace)::PickPreferredAtomAtPotentiallyHinderedBond(ccMolecule const&, int, int)` | 64 | Complex |
| `GetDbdModelForBond(ccMolecule const&, int, ccStereoCode)` | 189 | Complex |
| `ccGetBondsStereo(ccMolecule const&, int, ccStereoLevel)` | 41 | Complex |
| `ccIsRingTransDoubleBond(ccMolecule const&, int, ccStereoLevel, int, int, ccStereoCodeNG*)` | 153 | Complex |
| `ccSter_OldBondCode(int, ccMolecule const&)` | 50 | Complex |
| `ccGetBondsWithNonGraphicalStereo(ccMolecule const&)` | 42 | Complex |
| `ccBondsNonGraphicalStereoContradictsDrawing(ccMolecule const&, int, bool)` | 51 | Complex |
| `(anonymous namespace)::countReactionCenterBonds(ccMoleculeOrReaction const&)` | 74 | Complex |
| `(anonymous namespace)::ReplaceLineEndingsWithTabs(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 142 | Complex |
| `AddV3000Line(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 291 | Complex |
| `void std::__1::vector<sgBondCleanup, std::__1::allocator<sgBondCleanup>>::__init_with_size[abi:ue170006]<sgBondCleanup*, sgBondCleanup*>(sgBondCleanup*, sgBondCleanup*, unsigned long)` | 27 | Medium |
| `void std::__1::vector<sgBondCleanup, std::__1::allocator<sgBondCleanup>>::__construct_at_end<sgBondCleanup*, sgBondCleanup*>(sgBondCleanup*, sgBondCleanup*, unsigned long)` | 28 | Medium |
| `void std::__1::vector<sgBondCleanup, std::__1::allocator<sgBondCleanup>>::__push_back_slow_path<sgBondCleanup>(sgBondCleanup&&)` | 77 | Complex |
| `void std::__1::map<int, ccCIPBondType, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, ccCIPBondType>>>::insert[abi:ue170006]<std::__1::__map_const_iterator<std::__1::__tree_const_iterator<std::__1::__value_type<int, ccCIPBondType>, std::__1::__tree_node<std::__1::__value_type<int, ccCIPBondType>, void*>*, long>>>(std::__1::__map_const_iterator<std::__1::__tree_const_iterator<std::__1::__value_type<int, ccCIPBondType>, std::__1::__tree_node<std::__1::__value_type<int, ccCIPBondType>, void*>*, long>>, std::__1::__map_const_iterator<std::__1::__tree_const_iterator<std::__1::__value_type<int, ccCIPBondType>, std::__1::__tree_node<std::__1::__value_type<int, ccCIPBondType>, void*>*, long>>)` | 33 | Complex |
| `void std::__1::__tree<std::__1::__value_type<int, ccCIPBondType>, std::__1::__map_value_compare<int, std::__1::__value_type<int, ccCIPBondType>, std::__1::less<int>, true>, std::__1::allocator<std::__1::__value_type<int, ccCIPBondType>>>::__assign_multi<std::__1::__tree_const_iterator<std::__1::__value_type<int, ccCIPBondType>, std::__1::__tree_node<std::__1::__value_type<int, ccCIPBondType>, void*>*, long>>(std::__1::__tree_const_iterator<std::__1::__value_type<int, ccCIPBondType>, std::__1::__tree_node<std::__1::__value_type<int, ccCIPBondType>, void*>*, long>, std::__1::__tree_const_iterator<std::__1::__value_type<int, ccCIPBondType>, std::__1::__tree_node<std::__1::__value_type<int, ccCIPBondType>, void*>*, long>)` | 92 | Complex |
| `void std::__1::__introsort<std::__1::_ClassicAlgPolicy, SortLocantsForRingAssembly&, SNLocant*, false>(SNLocant*, SNLocant*, SortLocantsForRingAssembly&, std::__1::iterator_traits<SNLocant*>::difference_type, bool)` | 227 | Complex |
| `void std::__1::__insertion_sort[abi:ue170006]<std::__1::_ClassicAlgPolicy, SortLocantsForRingAssembly&, SNLocant*>(SNLocant*, SNLocant*, SortLocantsForRingAssembly&)` | 141 | Complex |
| `void std::__1::__insertion_sort_unguarded[abi:ue170006]<std::__1::_ClassicAlgPolicy, SortLocantsForRingAssembly&, SNLocant*>(SNLocant*, SNLocant*, SortLocantsForRingAssembly&)` | 131 | Complex |
| `unsigned int std::__1::__sort3[abi:ue170006]<std::__1::_ClassicAlgPolicy, SortLocantsForRingAssembly&, SNLocant*>(SNLocant*, SNLocant*, SNLocant*, SortLocantsForRingAssembly&)` | 54 | Complex |
| `SNLocant* std::__1::__partition_with_equals_on_left[abi:ue170006]<std::__1::_ClassicAlgPolicy, SNLocant*, SortLocantsForRingAssembly&>(SNLocant*, SNLocant*, SortLocantsForRingAssembly&)` | 167 | Complex |
| `bool std::__1::__insertion_sort_incomplete[abi:ue170006]<std::__1::_ClassicAlgPolicy, SortLocantsForRingAssembly&, SNLocant*>(SNLocant*, SNLocant*, SortLocantsForRingAssembly&)` | 205 | Complex |
| `void std::__1::__sort4[abi:ue170006]<std::__1::_ClassicAlgPolicy, SortLocantsForRingAssembly&, SNLocant*>(SNLocant*, SNLocant*, SNLocant*, SNLocant*, SortLocantsForRingAssembly&)` | 45 | Complex |
| `void std::__1::__sort5[abi:ue170006]<std::__1::_ClassicAlgPolicy, SortLocantsForRingAssembly&, SNLocant*>(SNLocant*, SNLocant*, SNLocant*, SNLocant*, SNLocant*, SortLocantsForRingAssembly&)` | 54 | Complex |
| `SNLocant* std::__1::__partial_sort_impl[abi:ue170006]<std::__1::_ClassicAlgPolicy, SortLocantsForRingAssembly&, SNLocant*, SNLocant*>(SNLocant*, SNLocant*, SNLocant*, SortLocantsForRingAssembly&)` | 82 | Complex |
| `void std::__1::__sift_down[abi:ue170006]<std::__1::_ClassicAlgPolicy, SortLocantsForRingAssembly&, SNLocant*>(SNLocant*, SortLocantsForRingAssembly&, std::__1::iterator_traits<SNLocant*>::difference_type, SNLocant*)` | 176 | Complex |
| `void std::__1::__pop_heap[abi:ue170006]<std::__1::_ClassicAlgPolicy, SortLocantsForRingAssembly, SNLocant*>(SNLocant*, SNLocant*, SortLocantsForRingAssembly&, std::__1::iterator_traits<SNLocant*>::difference_type)` | 145 | Complex |
| `SNLocant* std::__1::__floyd_sift_down[abi:ue170006]<std::__1::_ClassicAlgPolicy, SortLocantsForRingAssembly&, SNLocant*>(SNLocant*, SortLocantsForRingAssembly&, std::__1::iterator_traits<SNLocant*>::difference_type)` | 58 | Complex |
| `void std::__1::__sift_up[abi:ue170006]<std::__1::_ClassicAlgPolicy, SortLocantsForRingAssembly&, SNLocant*>(SNLocant*, SNLocant*, SortLocantsForRingAssembly&, std::__1::iterator_traits<SNLocant*>::difference_type)` | 134 | Complex |
| `GetAnglesForRingBySize(ccRingInfo const&, int, double, ccSet const&, bool, cs::CW_Sense, std::__1::vector<SDGMacrocycle, std::__1::allocator<SDGMacrocycle>>&)` | 7409 | Complex |
| `funcSortLocantsForRingAssembly(SNLocant const&, SNLocant const&)` | 98 | Complex |
| `funcSortListOfLocantsForRingAssembly(std::__1::list<SNLocant, std::__1::allocator<SNLocant>> const&, std::__1::list<SNLocant, std::__1::allocator<SNLocant>> const&)` | 30 | Medium |
| `GetNextBondLetter(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&)` | 260 | Complex |
| `BondTypeString(ccMolecule const&, int)` | 21 | Medium |
| `bool std::__1::__equal_to::operator()[abi:ue170006]<std::__1::pair<int const, std::__1::set<ccCIPBondType, std::__1::less<ccCIPBondType>, std::__1::allocator<ccCIPBondType>>>, std::__1::pair<int const, std::__1::set<ccCIPBondType, std::__1::less<ccCIPBondType>, std::__1::allocator<ccCIPBondType>>>>(std::__1::pair<int const, std::__1::set<ccCIPBondType, std::__1::less<ccCIPBondType>, std::__1::allocator<ccCIPBondType>>> const&, std::__1::pair<int const, std::__1::set<ccCIPBondType, std::__1::less<ccCIPBondType>, std::__1::allocator<ccCIPBondType>>> const&) const` | 49 | Complex |
| `GetHeteroatomStandardBondingNumber(int const&)` | 9 | Medium |
| `GetBondingNumber(int const&, ccMolecule const&)` | 46 | Complex |
| `GetRingFusionHeteroatomSeniority()` | 282 | Complex |
| `GetRingFusionHeteroatomSeniorityPlus()` | 282 | Complex |
| `GetBondStereoString(ccCIPBondType const&)` | 113 | Complex |
| `ccSumOfBondOrdersToAtom(ccMolecule const&, int const&)` | 11 | Medium |
| `ccJoiningBonds(ccMolecule const&, ccSet const&)` | 15 | Medium |
| `ccIsAtomInRing(ccMolecule const&, int const&)` | 11 | Medium |
| `ccIsBondInRing(ccMolecule const&, int const&)` | 11 | Medium |
| `ccHasAttachedBondOfOrder(ccMolecule const&, int const&, int, int)` | 66 | Complex |
| `ccIsBondDeloc(ccMolecule const&, int const&)` | 9 | Medium |
| `ccGetRingInfo(ccMolecule const&)` | 2 | Trivial |
| `MappedBond(int, std::__1::vector<int, std::__1::allocator<int>> const&, ccMolecule const*, ccMolecule const*)` | 53 | Complex |
| `void std::__1::vector<ccFileTail::LineInfo, std::__1::allocator<ccFileTail::LineInfo>>::__construct_one_at_end[abi:ue170006]<ccFileTail::LineInfo const&>(ccFileTail::LineInfo const&)` | 28 | Medium |
| `void std::__1::vector<ccFileTail::LineInfo, std::__1::allocator<ccFileTail::LineInfo>>::__push_back_slow_path<ccFileTail::LineInfo const&>(ccFileTail::LineInfo const&)` | 74 | Complex |
| `ccMakeWholeReactionNumberingMap(ccReaction const&, std::__1::map<ccComponentAtom, int, std::__1::less<ccComponentAtom>, std::__1::allocator<std::__1::pair<ccComponentAtom const, int>>>&, std::__1::map<ccComponentBond, int, std::__1::less<ccComponentBond>, std::__1::allocator<std::__1::pair<ccComponentBond const, int>>>*)` | 80 | Complex |
| `ccDumpBondsReactionCenters(ccReaction const&)` | 191 | Complex |
| `ccCipBondStereoChar(ccCIPBondType)` | 11 | Medium |
| `CheckAmbiguousBonds(ccMoleculeOrReaction&, Tristate, ccSetPerMolecule*)` | 412 | Complex |
| `void std::__1::allocator<LineNotationAtom>::construct[abi:ue170006]<LineNotationAtom, LineNotationAtom>(LineNotationAtom*, LineNotationAtom&&)` | 64 | Complex |
| `void std::__1::vector<LineNotationBond, std::__1::allocator<LineNotationBond>>::__construct_one_at_end[abi:ue170006]<LineNotationBond const&>(LineNotationBond const&)` | 29 | Medium |
| `void std::__1::vector<LineNotationBond, std::__1::allocator<LineNotationBond>>::__push_back_slow_path<LineNotationBond const&>(LineNotationBond const&)` | 77 | Complex |
| `GetHighlyCondensedRingStatistics(ccMolecule const&, std::__1::vector<ccHighlyCondensedRingStatistics, std::__1::allocator<ccHighlyCondensedRingStatistics>>&)` | 264 | Complex |
| `DistSquaredToLine(ccPoint2D const&, ccPoint2D const&, ccPoint2D const&)` | 21 | Medium |
| `CdxFindMedianBondLength(CDXObject const&, Dimensions2or3, double*)` | 157 | Complex |
| `GetIDOfExternalBond(CDXBond const*, CDXBond const**, CDXNode const*)` | 189 | Complex |
| `GetInteriorConnectionForNode(std::__1::map<CDXNode const*, std::__1::vector<CDXNode*, std::__1::allocator<CDXNode*>>, std::__1::less<CDXNode const*>, std::__1::allocator<std::__1::pair<CDXNode const* const, std::__1::vector<CDXNode*, std::__1::allocator<CDXNode*>>>>>&, CDXNode*, CDXBond const*)` | 87 | Complex |
| `IsElementPairRare(int, int, ccBondCode)` | 175 | Complex |
| `BondsToMakeDeloc(ccMolecule const*, ccSet const&, bool)` | 112 | Complex |
| `ccOutput& operator<<<ccBondCode>(ccOutput&, std::__1::vector<ccBondCode, std::__1::allocator<ccBondCode>> const&)` | 28 | Medium |
| `void std::__1::vector<ccBondCode, std::__1::allocator<ccBondCode>>::__init_with_size[abi:ue170006]<ccBondCode*, ccBondCode*>(ccBondCode*, ccBondCode*, unsigned long)` | 30 | Medium |
| `(anonymous namespace)::CdxToLN_NumHydrogens(LineNotationAtom&, CDXNode const*, std::__1::map<int, int, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, int>>> const&)` | 134 | Complex |
| `void csEraseContainerOfPointers<std::__1::list<LinearFrag*, std::__1::allocator<LinearFrag*>>>(std::__1::list<LinearFrag*, std::__1::allocator<LinearFrag*>>&)` | 19 | Medium |
| `XMLPut(XMLDataSink&, CDXLineType)` | 33 | Complex |
| `XMLPutEnum<CDXLineType>::asTokens(CDXLineType)` | 78 | Complex |
| `operator|=(CDXLineType&, CDXLineType const&)` | 5 | Medium |
| `XMLPutEnum<CDXLineType>::lookupTokens(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 74 | Complex |
| `void CDXMLPutAttribute<CDXLineType>(XMLDataSink&, unsigned short, CDXLineType const&)` | 64 | Complex |
| `XMLPutEnum<CDXLineType>::lookup(CDXLineType)` | 52 | Complex |
| `XMLPutEnum<CDXLineType>::lookup(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 47 | Complex |
| `XMLPutEnum<CDXLineType>::FindByToken::operator()(XMLPutEnum<CDXLineType>::Value const&) const` | 36 | Complex |
| `void csEraseContainerOfPointers<std::__1::vector<BondStretcher*, std::__1::allocator<BondStretcher*>>>(std::__1::vector<BondStretcher*, std::__1::allocator<BondStretcher*>>&)` | 26 | Medium |
| `Sorter_ByAtomAndAOrigin(RingMessage const*, RingMessage const*)` | 9 | Medium |
| `Sorter_ByAtomAndBOrigin(RingMessage const*, RingMessage const*)` | 9 | Medium |
| `Sorter_ByBondAndAOrigin(RingMessage const*, RingMessage const*)` | 9 | Medium |
| `Sorter_ByBondAndBOrigin(RingMessage const*, RingMessage const*)` | 9 | Medium |
| `MemBlockAllocator<MemBlock_new, RingMessage>::Allocate()` | 46 | Complex |
| `void std::__1::__introsort<std::__1::_ClassicAlgPolicy, bool (*&)(RingMessage const*, RingMessage const*), RingMessage**, false>(RingMessage**, RingMessage**, bool (*&)(RingMessage const*, RingMessage const*), std::__1::iterator_traits<RingMessage**>::difference_type, bool)` | 208 | Complex |
| `void std::__1::__insertion_sort[abi:ue170006]<std::__1::_ClassicAlgPolicy, bool (*&)(RingMessage const*, RingMessage const*), RingMessage**>(RingMessage**, RingMessage**, bool (*&)(RingMessage const*, RingMessage const*))` | 48 | Complex |
| `void std::__1::__insertion_sort_unguarded[abi:ue170006]<std::__1::_ClassicAlgPolicy, bool (*&)(RingMessage const*, RingMessage const*), RingMessage**>(RingMessage**, RingMessage**, bool (*&)(RingMessage const*, RingMessage const*))` | 37 | Complex |
| `unsigned int std::__1::__sort3[abi:ue170006]<std::__1::_ClassicAlgPolicy, bool (*&)(RingMessage const*, RingMessage const*), RingMessage**>(RingMessage**, RingMessage**, RingMessage**, bool (*&)(RingMessage const*, RingMessage const*))` | 59 | Complex |
| `RingMessage** std::__1::__partition_with_equals_on_left[abi:ue170006]<std::__1::_ClassicAlgPolicy, RingMessage**, bool (*&)(RingMessage const*, RingMessage const*)>(RingMessage**, RingMessage**, bool (*&)(RingMessage const*, RingMessage const*))` | 67 | Complex |
| `bool std::__1::__insertion_sort_incomplete[abi:ue170006]<std::__1::_ClassicAlgPolicy, bool (*&)(RingMessage const*, RingMessage const*), RingMessage**>(RingMessage**, RingMessage**, bool (*&)(RingMessage const*, RingMessage const*))` | 105 | Complex |
| `void std::__1::__sort4[abi:ue170006]<std::__1::_ClassicAlgPolicy, bool (*&)(RingMessage const*, RingMessage const*), RingMessage**>(RingMessage**, RingMessage**, RingMessage**, RingMessage**, bool (*&)(RingMessage const*, RingMessage const*))` | 44 | Complex |
| `void std::__1::__sort5[abi:ue170006]<std::__1::_ClassicAlgPolicy, bool (*&)(RingMessage const*, RingMessage const*), RingMessage**>(RingMessage**, RingMessage**, RingMessage**, RingMessage**, RingMessage**, bool (*&)(RingMessage const*, RingMessage const*))` | 54 | Complex |
| `RingMessage** std::__1::__partial_sort_impl[abi:ue170006]<std::__1::_ClassicAlgPolicy, bool (*&)(RingMessage const*, RingMessage const*), RingMessage**, RingMessage**>(RingMessage**, RingMessage**, RingMessage**, bool (*&)(RingMessage const*, RingMessage const*))` | 85 | Complex |
| `void std::__1::__sift_down[abi:ue170006]<std::__1::_ClassicAlgPolicy, bool (*&)(RingMessage const*, RingMessage const*), RingMessage**>(RingMessage**, bool (*&)(RingMessage const*, RingMessage const*), std::__1::iterator_traits<RingMessage**>::difference_type, RingMessage**)` | 72 | Complex |
| `RingMessage** std::__1::__floyd_sift_down[abi:ue170006]<std::__1::_ClassicAlgPolicy, bool (*&)(RingMessage const*, RingMessage const*), RingMessage**>(RingMessage**, bool (*&)(RingMessage const*, RingMessage const*), std::__1::iterator_traits<RingMessage**>::difference_type)` | 44 | Complex |
| `void std::__1::__sift_up[abi:ue170006]<std::__1::_ClassicAlgPolicy, bool (*&)(RingMessage const*, RingMessage const*), RingMessage**>(RingMessage**, RingMessage**, bool (*&)(RingMessage const*, RingMessage const*), std::__1::iterator_traits<RingMessage**>::difference_type)` | 39 | Complex |
| `GetOddAromaticRingBonds(ccMolecule const*, ccSet*, bool)` | 503 | Complex |
| `void std::__1::vector<ccBondCode, std::__1::allocator<ccBondCode>>::__assign_with_size[abi:ue170006]<ccBondCode*, ccBondCode*>(ccBondCode*, ccBondCode*, long)` | 66 | Complex |
| `ccFindBond(ccMolecule const&, int, int)` | 57 | Complex |
| `ccChangeBondedAtom(ccMolecule&, int, int, int, bool)` | 78 | Complex |
| `ccSerializeAtomBondCounts(ccStreamPacker&, int, int)` | 31 | Medium |
| `ccSerializeAtomBondCounts(ccStreamUnpacker&, int&, int&)` | 34 | Complex |
| `ccDumpCdxToCcMaps(std::__1::multimap<int, ccComponentAtom, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, ccComponentAtom>>> const&, std::__1::multimap<int, ccComponentBond, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, ccComponentBond>>> const&, CDXDocument const*)` | 137 | Complex |
| `DumpMap_AtomLine(CDXObject const*, int, int, char const*)` | 112 | Complex |
| `DumpMap_BondHeader(bool, char const*)` | 50 | Complex |
| `DumpMap_BondLine(CDXObject const*, int, int, char const*)` | 139 | Complex |
| `ccSerializeBond_Base(ccBond&, csBinaryStream&)` | 49 | Complex |
| `csBinaryStream_T<unsigned char>& csBinaryStream_T<unsigned char>::operator<=<ccBondCode>(ccBondCode const&)` | 29 | Medium |
| `ccSerializeBond(ccBond&, csBinaryStream&)` | 1 | Trivial |
| `ccSerializeQueryBond(ccQueryBond&, csBinaryStream&)` | 46 | Complex |
| `csBinaryStream_T<unsigned char>& csBinaryStream_T<unsigned char>::operator<=<ccQueryBond::TopologyCode>(ccQueryBond::TopologyCode const&)` | 29 | Medium |
| `ccDescribeQueryBond(ccQueryBond const&, bool)` | 125 | Complex |
| `ccFindCarbonCarbonMultipleBonds(ccMolecule const&)` | 46 | Complex |
| `(anonymous namespace)::HasTripleBond(ccMolecule const&, int)` | 46 | Complex |
| `(anonymous namespace)::DoubleBondCount(ccMolecule const&, int)` | 49 | Complex |
| `ccGetLongestChainOfRings(ccMolecule const&, ccSet const&, ccSet&, ccSet&, std::__1::vector<std::__1::vector<int, std::__1::allocator<int>>, std::__1::allocator<std::__1::vector<int, std::__1::allocator<int>>>>&)` | 1023 | Complex |
| `FindTopRightRing(ccRingInfo const&, ccSet const&, ccSet const&, std::__1::map<int, ccPoint2D, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, ccPoint2D>>>&, double, bool)` | 430 | Complex |
| `GetAllRingBondsCombinations3(ccMolecule const&, std::__1::map<int, ccSet, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, ccSet>>>&, ccSet const&, ccSet const&, int&)` | 355 | Complex |
| `GetDoubleBondsMaxCount(ccMolecule const&, ccSet const&, ccSet const&, ccSet const&, ccSet const&, ccSet const&, ccSet const*)` | 522 | Complex |
| `__GLOBAL__sub_I_ffReadLineNotation.cpp` | 29 | Medium |
| `ccSetBondMarks(ccMolecule&, ccSet const*, unsigned int, std::__1::vector<ccStereoCodeNG, std::__1::allocator<ccStereoCodeNG>>*, ccSet const*, ccSet const*, ccSet const*, BondMarkMarkAsModified)` | 49 | Complex |
| `ccShiftStereoMarkAwayFromBond(ccMolecule&, int, bool)` | 62 | Complex |
| `ccParseAtomBondMap(std::__1::vector<int, std::__1::allocator<int>> const&, int, ccSet&, ccSet&, ccSet&, ccSet&, bool&)` | 71 | Complex |
| `CDXToChmBondType(short, CDXBondDisplay, CDXBondDisplay, CDXBondDoublePosition, short&, short&)` | 124 | Complex |
| `IterateThroughAllBonds(ccMolecule const&, int, ccSet const&, ccSet const&, ccSet const&, ccSet const&, std::__1::vector<int, std::__1::allocator<int>>&, std::__1::list<std::__1::vector<int, std::__1::allocator<int>>, std::__1::allocator<std::__1::vector<int, std::__1::allocator<int>>>>&, csTimeout_Base const*)` | 210 | Complex |
| `ConnectBonds(CDXObject*)` | 211 | Complex |
| `ccComputeRingMembershipCode_Bond(int, ccMolecule const&, ccSet const*)` | 67 | Complex |
| `void std::__1::__introsort<std::__1::_ClassicAlgPolicy, std::__1::__less<void, void>&, BondCodeC*, false>(BondCodeC*, BondCodeC*, std::__1::__less<void, void>&, std::__1::iterator_traits<BondCodeC*>::difference_type, bool)` | 320 | Complex |
| `void std::__1::__insertion_sort[abi:ue170006]<std::__1::_ClassicAlgPolicy, std::__1::__less<void, void>&, BondCodeC*>(BondCodeC*, BondCodeC*, std::__1::__less<void, void>&)` | 84 | Complex |
| `void std::__1::__insertion_sort_unguarded[abi:ue170006]<std::__1::_ClassicAlgPolicy, std::__1::__less<void, void>&, BondCodeC*>(BondCodeC*, BondCodeC*, std::__1::__less<void, void>&)` | 77 | Complex |
| `unsigned int std::__1::__sort3[abi:ue170006]<std::__1::_ClassicAlgPolicy, std::__1::__less<void, void>&, BondCodeC*>(BondCodeC*, BondCodeC*, BondCodeC*, std::__1::__less<void, void>&)` | 162 | Complex |
| `BondCodeC* std::__1::__partition_with_equals_on_left[abi:ue170006]<std::__1::_ClassicAlgPolicy, BondCodeC*, std::__1::__less<void, void>&>(BondCodeC*, BondCodeC*, std::__1::__less<void, void>&)` | 211 | Complex |
| `bool std::__1::__insertion_sort_incomplete[abi:ue170006]<std::__1::_ClassicAlgPolicy, std::__1::__less<void, void>&, BondCodeC*>(BondCodeC*, BondCodeC*, std::__1::__less<void, void>&)` | 185 | Complex |
| `void std::__1::__sort4[abi:ue170006]<std::__1::_ClassicAlgPolicy, std::__1::__less<void, void>&, BondCodeC*>(BondCodeC*, BondCodeC*, BondCodeC*, BondCodeC*, std::__1::__less<void, void>&)` | 125 | Complex |
| `void std::__1::__sort5[abi:ue170006]<std::__1::_ClassicAlgPolicy, std::__1::__less<void, void>&, BondCodeC*>(BondCodeC*, BondCodeC*, BondCodeC*, BondCodeC*, BondCodeC*, std::__1::__less<void, void>&)` | 160 | Complex |
| `BondCodeC* std::__1::__partial_sort_impl[abi:ue170006]<std::__1::_ClassicAlgPolicy, std::__1::__less<void, void>&, BondCodeC*, BondCodeC*>(BondCodeC*, BondCodeC*, BondCodeC*, std::__1::__less<void, void>&)` | 143 | Complex |
| `void std::__1::__sift_down[abi:ue170006]<std::__1::_ClassicAlgPolicy, std::__1::__less<void, void>&, BondCodeC*>(BondCodeC*, std::__1::__less<void, void>&, std::__1::iterator_traits<BondCodeC*>::difference_type, BondCodeC*)` | 148 | Complex |
| `BondCodeC* std::__1::__floyd_sift_down[abi:ue170006]<std::__1::_ClassicAlgPolicy, std::__1::__less<void, void>&, BondCodeC*>(BondCodeC*, std::__1::__less<void, void>&, std::__1::iterator_traits<BondCodeC*>::difference_type)` | 52 | Complex |
| `void std::__1::__sift_up[abi:ue170006]<std::__1::_ClassicAlgPolicy, std::__1::__less<void, void>&, BondCodeC*>(BondCodeC*, BondCodeC*, std::__1::__less<void, void>&, std::__1::iterator_traits<BondCodeC*>::difference_type)` | 77 | Complex |
| `void std::__1::allocator<BondAnglePath>::construct[abi:ue170006]<BondAnglePath, BondAnglePath const&>(BondAnglePath*, BondAnglePath const&)` | 27 | Medium |
| `void std::__1::vector<std::__1::vector<DynaRing::SymEnv, std::__1::allocator<DynaRing::SymEnv>>, std::__1::allocator<std::__1::vector<DynaRing::SymEnv, std::__1::allocator<DynaRing::SymEnv>>>>::__construct_one_at_end[abi:ue170006]<std::__1::vector<DynaRing::SymEnv, std::__1::allocator<DynaRing::SymEnv>> const&>(std::__1::vector<DynaRing::SymEnv, std::__1::allocator<DynaRing::SymEnv>> const&)` | 23 | Medium |
| `void std::__1::vector<std::__1::vector<DynaRing::SymEnv, std::__1::allocator<DynaRing::SymEnv>>, std::__1::allocator<std::__1::vector<DynaRing::SymEnv, std::__1::allocator<DynaRing::SymEnv>>>>::__push_back_slow_path<std::__1::vector<DynaRing::SymEnv, std::__1::allocator<DynaRing::SymEnv>> const&>(std::__1::vector<DynaRing::SymEnv, std::__1::allocator<DynaRing::SymEnv>> const&)` | 69 | Complex |
| `void std::__1::vector<DynaRing::SymEnv, std::__1::allocator<DynaRing::SymEnv>>::__init_with_size[abi:ue170006]<DynaRing::SymEnv*, DynaRing::SymEnv*>(DynaRing::SymEnv*, DynaRing::SymEnv*, unsigned long)` | 30 | Medium |
| `SetOrder(ccMolecule&, int, ccBondCode)` | 140 | Complex |
| `ccRemoveEitherStereoFromRingBonds(ccMolecule&, bool)` | 159 | Complex |
| `NumBondedHalogens(int, ccMolecule const&, ccAdj const&)` | 56 | Complex |
| `(anonymous namespace)::PopulateBondOrder(MDLConnTabBond const&, CDXBond&)` | 42 | Complex |
| `CumuleneLabeler<MDLConnTabAtom, MDLConnTabBond>::operator()(std::__1::vector<MDLConnTabAtom, std::__1::allocator<MDLConnTabAtom>>&, std::__1::vector<MDLConnTabBond, std::__1::allocator<MDLConnTabBond>>&)` | 462 | Complex |
| `(anonymous namespace)::StringToDouble(std::__1::basic_string<char32_t, std::__1::char_traits<char32_t>, std::__1::allocator<char32_t>> const&)` | 43 | Complex |
| `MDLConnTabReader<MDLConnTabBond>::operator()()` | 33 | Complex |
| `CdxToCT_BondType(CDXBond const*)` | 50 | Complex |
| `void std::__1::__introsort<std::__1::_ClassicAlgPolicy, std::__1::__less<void, void>&, ffBondPos*, false>(ffBondPos*, ffBondPos*, std::__1::__less<void, void>&, std::__1::iterator_traits<ffBondPos*>::difference_type, bool)` | 236 | Complex |
| `void std::__1::__insertion_sort[abi:ue170006]<std::__1::_ClassicAlgPolicy, std::__1::__less<void, void>&, ffBondPos*>(ffBondPos*, ffBondPos*, std::__1::__less<void, void>&)` | 36 | Complex |
| `unsigned int std::__1::__sort3[abi:ue170006]<std::__1::_ClassicAlgPolicy, std::__1::__less<void, void>&, ffBondPos*>(ffBondPos*, ffBondPos*, ffBondPos*, std::__1::__less<void, void>&)` | 77 | Complex |
| `ffBondPos* std::__1::__partition_with_equals_on_left[abi:ue170006]<std::__1::_ClassicAlgPolicy, ffBondPos*, std::__1::__less<void, void>&>(ffBondPos*, ffBondPos*, std::__1::__less<void, void>&)` | 55 | Complex |
| `bool std::__1::__insertion_sort_incomplete[abi:ue170006]<std::__1::_ClassicAlgPolicy, std::__1::__less<void, void>&, ffBondPos*>(ffBondPos*, ffBondPos*, std::__1::__less<void, void>&)` | 107 | Complex |
| `void std::__1::__sort4[abi:ue170006]<std::__1::_ClassicAlgPolicy, std::__1::__less<void, void>&, ffBondPos*>(ffBondPos*, ffBondPos*, ffBondPos*, ffBondPos*, std::__1::__less<void, void>&)` | 58 | Complex |
| `void std::__1::__sort5[abi:ue170006]<std::__1::_ClassicAlgPolicy, std::__1::__less<void, void>&, ffBondPos*>(ffBondPos*, ffBondPos*, ffBondPos*, ffBondPos*, ffBondPos*, std::__1::__less<void, void>&)` | 75 | Complex |
| `ffBondPos* std::__1::__partial_sort_impl[abi:ue170006]<std::__1::_ClassicAlgPolicy, std::__1::__less<void, void>&, ffBondPos*, ffBondPos*>(ffBondPos*, ffBondPos*, ffBondPos*, std::__1::__less<void, void>&)` | 145 | Complex |
| `void std::__1::__sift_down[abi:ue170006]<std::__1::_ClassicAlgPolicy, std::__1::__less<void, void>&, ffBondPos*>(ffBondPos*, std::__1::__less<void, void>&, std::__1::iterator_traits<ffBondPos*>::difference_type, ffBondPos*)` | 53 | Complex |
| `void std::__1::vector<ClipFacet, std::__1::allocator<ClipFacet>>::__push_back_slow_path<ClipFacet const&>(ClipFacet const&)` | 70 | Complex |
| `void std::__1::allocator<ClipFacet>::construct[abi:ue170006]<ClipFacet, ClipFacet const&>(ClipFacet*, ClipFacet const&)` | 38 | Complex |
| `void std::__1::vector<ClipClump, std::__1::allocator<ClipClump>>::__assign_with_size[abi:ue170006]<ClipClump*, ClipClump*>(ClipClump*, ClipClump*, long)` | 90 | Complex |
| `ClipClump* std::__1::__uninitialized_allocator_copy_impl[abi:ue170006]<std::__1::allocator<ClipClump>, ClipClump*, ClipClump*, ClipClump*>(std::__1::allocator<ClipClump>&, ClipClump*, ClipClump*, ClipClump*)` | 32 | Medium |
| `void std::__1::vector<ClipFacet, std::__1::allocator<ClipFacet>>::__assign_with_size[abi:ue170006]<ClipFacet*, ClipFacet*>(ClipFacet*, ClipFacet*, long)` | 104 | Complex |
| `ClipFacet* std::__1::__uninitialized_allocator_copy_impl[abi:ue170006]<std::__1::allocator<ClipFacet>, ClipFacet*, ClipFacet*, ClipFacet*>(std::__1::allocator<ClipFacet>&, ClipFacet*, ClipFacet*, ClipFacet*)` | 42 | Complex |
| `void std::__1::allocator<ClipFacet>::construct[abi:ue170006]<ClipFacet, ClipFacet&>(ClipFacet*, ClipFacet&)` | 38 | Complex |
| `GetIndependentCombinations(ccRingInfo const&, std::__1::vector<COMPONENT_CANDIDATE*, std::__1::allocator<COMPONENT_CANDIDATE*>> const&, std::__1::vector<std::__1::vector<COMPONENT_CANDIDATE*, std::__1::allocator<COMPONENT_CANDIDATE*>>, std::__1::allocator<std::__1::vector<COMPONENT_CANDIDATE*, std::__1::allocator<COMPONENT_CANDIDATE*>>>>&)` | 359 | Complex |
| `GetFusedRingCombinations(ccSet const&, ccRingInfo const&, std::__1::map<int, std::__1::vector<ccSet, std::__1::allocator<ccSet>>, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, std::__1::vector<ccSet, std::__1::allocator<ccSet>>>>>&, csTimeout_Base const*, bool)` | 189 | Complex |
| `GetAdjRingCombinations(int, ccRingInfo const&, ccSet const&, std::__1::map<int, ccSet, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, ccSet>>> const&, std::__1::map<int, ccSet, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, ccSet>>> const&, std::__1::map<int, std::__1::vector<ccSet, std::__1::allocator<ccSet>>, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, std::__1::vector<ccSet, std::__1::allocator<ccSet>>>>>&, std::__1::vector<ccSet, std::__1::allocator<ccSet>>&, std::__1::map<ccSet, bool, std::__1::less<ccSet>, std::__1::allocator<std::__1::pair<ccSet const, bool>>>&, csTimeout_Base const*)` | 350 | Complex |
| `PrefixizeRingNameEnding(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&)` | 399 | Complex |
| `void std::__1::vector<sgBondCleanup, std::__1::allocator<sgBondCleanup>>::__assign_with_size[abi:ue170006]<sgBondCleanup*, sgBondCleanup*>(sgBondCleanup*, sgBondCleanup*, long)` | 115 | Complex |
| `void std::__1::vector<MDLConnTabBond, std::__1::allocator<MDLConnTabBond>>::__assign_with_size[abi:ue170006]<MDLConnTabBond*, MDLConnTabBond*>(MDLConnTabBond*, MDLConnTabBond*, long)` | 90 | Complex |
| `MDLConnTabBond* std::__1::__uninitialized_allocator_copy_impl[abi:ue170006]<std::__1::allocator<MDLConnTabBond>, MDLConnTabBond*, MDLConnTabBond*, MDLConnTabBond*>(std::__1::allocator<MDLConnTabBond>&, MDLConnTabBond*, MDLConnTabBond*, MDLConnTabBond*)` | 32 | Medium |
| `ccFigureLineFromPoints(ccPoint3D const*, int, ccSegment<ccPoint3D, ccPoint3D>&, ccErr**)` | 83 | Complex |
| `ccGeometryPositionAsLine(ccGeom3d const&, ccCoordinateSource_Geom const&)` | 102 | Complex |
| `bool ReadFlagsCommonToAtomsAndBonds<ccAtomFlags>(ccAtomFlags&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&, ccErr**)` | 187 | Complex |
| `bool ReadFlagsCommonToAtomsAndBonds<ccBondFlags>(ccBondFlags&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&, ccErr**)` | 187 | Complex |
| `(anonymous namespace)::FindNonAromaticFourMemberedRingDelocBonds(ccMolecule*)` | 192 | Complex |
| `AllSingleBonds(ccMolecule const&)` | 33 | Complex |
| `NumAromaticBonds(ccMolecule const&)` | 34 | Complex |
| `IsAtomInPhenyl(ccMolecule const&, ccRingInfo const&, int, ccSet)` | 217 | Complex |
| `GetFRSProperties(ccRingInfo const&, ccSet const&)` | 254 | Complex |
| `GetFusionMap(ccRingInfo const&, ccSet const&, std::__1::map<int, ccSet, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, ccSet>>>&, std::__1::map<int, ccSet, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, ccSet>>>&, bool)` | 140 | Complex |
| `void std::__1::allocator_traits<std::__1::allocator<std::__1::__list_node<SNParentHydrideBridgedRing::BRIDGED_RING, void*>>>::destroy[abi:ue170006]<SNParentHydrideBridgedRing::BRIDGED_RING, void, void>(std::__1::allocator<std::__1::__list_node<SNParentHydrideBridgedRing::BRIDGED_RING, void*>>&, SNParentHydrideBridgedRing::BRIDGED_RING*)` | 17 | Medium |
| `void std::__1::vector<std::__1::vector<SNParentHydrideBridgedRing::BRIDGE_INFO, std::__1::allocator<SNParentHydrideBridgedRing::BRIDGE_INFO>>, std::__1::allocator<std::__1::vector<SNParentHydrideBridgedRing::BRIDGE_INFO, std::__1::allocator<SNParentHydrideBridgedRing::BRIDGE_INFO>>>>::__init_with_size[abi:ue170006]<std::__1::vector<SNParentHydrideBridgedRing::BRIDGE_INFO, std::__1::allocator<SNParentHydrideBridgedRing::BRIDGE_INFO>>*, std::__1::vector<SNParentHydrideBridgedRing::BRIDGE_INFO, std::__1::allocator<SNParentHydrideBridgedRing::BRIDGE_INFO>>*>(std::__1::vector<SNParentHydrideBridgedRing::BRIDGE_INFO, std::__1::allocator<SNParentHydrideBridgedRing::BRIDGE_INFO>>*, std::__1::vector<SNParentHydrideBridgedRing::BRIDGE_INFO, std::__1::allocator<SNParentHydrideBridgedRing::BRIDGE_INFO>>*, unsigned long)` | 33 | Complex |
| `void std::__1::vector<SNParentHydrideBridgedRing::BRIDGE_INFO, std::__1::allocator<SNParentHydrideBridgedRing::BRIDGE_INFO>>::__init_with_size[abi:ue170006]<SNParentHydrideBridgedRing::BRIDGE_INFO*, SNParentHydrideBridgedRing::BRIDGE_INFO*>(SNParentHydrideBridgedRing::BRIDGE_INFO*, SNParentHydrideBridgedRing::BRIDGE_INFO*, unsigned long)` | 33 | Complex |
| `void std::__1::__introsort<std::__1::_ClassicAlgPolicy, SNParentHydrideBridgedRing::MAINRING_CANDIDATE::BEST_MAINRING&, SNParentHydrideBridgedRing::MAINRING_CANDIDATE*, false>(SNParentHydrideBridgedRing::MAINRING_CANDIDATE*, SNParentHydrideBridgedRing::MAINRING_CANDIDATE*, SNParentHydrideBridgedRing::MAINRING_CANDIDATE::BEST_MAINRING&, std::__1::iterator_traits<SNParentHydrideBridgedRing::MAINRING_CANDIDATE*>::difference_type, bool)` | 259 | Complex |
| `void std::__1::__insertion_sort[abi:ue170006]<std::__1::_ClassicAlgPolicy, SNParentHydrideBridgedRing::MAINRING_CANDIDATE::BEST_MAINRING&, SNParentHydrideBridgedRing::MAINRING_CANDIDATE*>(SNParentHydrideBridgedRing::MAINRING_CANDIDATE*, SNParentHydrideBridgedRing::MAINRING_CANDIDATE*, SNParentHydrideBridgedRing::MAINRING_CANDIDATE::BEST_MAINRING&)` | 79 | Complex |
| `void std::__1::__insertion_sort_unguarded[abi:ue170006]<std::__1::_ClassicAlgPolicy, SNParentHydrideBridgedRing::MAINRING_CANDIDATE::BEST_MAINRING&, SNParentHydrideBridgedRing::MAINRING_CANDIDATE*>(SNParentHydrideBridgedRing::MAINRING_CANDIDATE*, SNParentHydrideBridgedRing::MAINRING_CANDIDATE*, SNParentHydrideBridgedRing::MAINRING_CANDIDATE::BEST_MAINRING&)` | 55 | Complex |
| `unsigned int std::__1::__sort3[abi:ue170006]<std::__1::_ClassicAlgPolicy, SNParentHydrideBridgedRing::MAINRING_CANDIDATE::BEST_MAINRING&, SNParentHydrideBridgedRing::MAINRING_CANDIDATE*>(SNParentHydrideBridgedRing::MAINRING_CANDIDATE*, SNParentHydrideBridgedRing::MAINRING_CANDIDATE*, SNParentHydrideBridgedRing::MAINRING_CANDIDATE*, SNParentHydrideBridgedRing::MAINRING_CANDIDATE::BEST_MAINRING&)` | 135 | Complex |
| `bool std::__1::__insertion_sort_incomplete[abi:ue170006]<std::__1::_ClassicAlgPolicy, SNParentHydrideBridgedRing::MAINRING_CANDIDATE::BEST_MAINRING&, SNParentHydrideBridgedRing::MAINRING_CANDIDATE*>(SNParentHydrideBridgedRing::MAINRING_CANDIDATE*, SNParentHydrideBridgedRing::MAINRING_CANDIDATE*, SNParentHydrideBridgedRing::MAINRING_CANDIDATE::BEST_MAINRING&)` | 167 | Complex |
| `void std::__1::__sort4[abi:ue170006]<std::__1::_ClassicAlgPolicy, SNParentHydrideBridgedRing::MAINRING_CANDIDATE::BEST_MAINRING&, SNParentHydrideBridgedRing::MAINRING_CANDIDATE*>(SNParentHydrideBridgedRing::MAINRING_CANDIDATE*, SNParentHydrideBridgedRing::MAINRING_CANDIDATE*, SNParentHydrideBridgedRing::MAINRING_CANDIDATE*, SNParentHydrideBridgedRing::MAINRING_CANDIDATE*, SNParentHydrideBridgedRing::MAINRING_CANDIDATE::BEST_MAINRING&)` | 94 | Complex |
| `void std::__1::__sort5[abi:ue170006]<std::__1::_ClassicAlgPolicy, SNParentHydrideBridgedRing::MAINRING_CANDIDATE::BEST_MAINRING&, SNParentHydrideBridgedRing::MAINRING_CANDIDATE*>(SNParentHydrideBridgedRing::MAINRING_CANDIDATE*, SNParentHydrideBridgedRing::MAINRING_CANDIDATE*, SNParentHydrideBridgedRing::MAINRING_CANDIDATE*, SNParentHydrideBridgedRing::MAINRING_CANDIDATE*, SNParentHydrideBridgedRing::MAINRING_CANDIDATE*, SNParentHydrideBridgedRing::MAINRING_CANDIDATE::BEST_MAINRING&)` | 123 | Complex |
| `void std::__1::__sift_down[abi:ue170006]<std::__1::_ClassicAlgPolicy, SNParentHydrideBridgedRing::MAINRING_CANDIDATE::BEST_MAINRING&, SNParentHydrideBridgedRing::MAINRING_CANDIDATE*>(SNParentHydrideBridgedRing::MAINRING_CANDIDATE*, SNParentHydrideBridgedRing::MAINRING_CANDIDATE::BEST_MAINRING&, std::__1::iterator_traits<SNParentHydrideBridgedRing::MAINRING_CANDIDATE*>::difference_type, SNParentHydrideBridgedRing::MAINRING_CANDIDATE*)` | 139 | Complex |
| `void std::__1::__sift_up[abi:ue170006]<std::__1::_ClassicAlgPolicy, SNParentHydrideBridgedRing::MAINRING_CANDIDATE::BEST_MAINRING&, SNParentHydrideBridgedRing::MAINRING_CANDIDATE*>(SNParentHydrideBridgedRing::MAINRING_CANDIDATE*, SNParentHydrideBridgedRing::MAINRING_CANDIDATE*, SNParentHydrideBridgedRing::MAINRING_CANDIDATE::BEST_MAINRING&, std::__1::iterator_traits<SNParentHydrideBridgedRing::MAINRING_CANDIDATE*>::difference_type)` | 77 | Complex |
| `void std::__1::__introsort<std::__1::_ClassicAlgPolicy, SNParentHydrideBridgedRing::BRIDGE_INFO::BEST_MAINBRIDGE&, SNParentHydrideBridgedRing::BRIDGE_INFO*, false>(SNParentHydrideBridgedRing::BRIDGE_INFO*, SNParentHydrideBridgedRing::BRIDGE_INFO*, SNParentHydrideBridgedRing::BRIDGE_INFO::BEST_MAINBRIDGE&, std::__1::iterator_traits<SNParentHydrideBridgedRing::BRIDGE_INFO*>::difference_type, bool)` | 194 | Complex |
| `void std::__1::_IterOps<std::__1::_ClassicAlgPolicy>::iter_swap[abi:ue170006]<SNParentHydrideBridgedRing::BRIDGE_INFO*&, SNParentHydrideBridgedRing::BRIDGE_INFO*&>(SNParentHydrideBridgedRing::BRIDGE_INFO*&, SNParentHydrideBridgedRing::BRIDGE_INFO*&)` | 28 | Medium |
| `void std::__1::__insertion_sort[abi:ue170006]<std::__1::_ClassicAlgPolicy, SNParentHydrideBridgedRing::BRIDGE_INFO::BEST_MAINBRIDGE&, SNParentHydrideBridgedRing::BRIDGE_INFO*>(SNParentHydrideBridgedRing::BRIDGE_INFO*, SNParentHydrideBridgedRing::BRIDGE_INFO*, SNParentHydrideBridgedRing::BRIDGE_INFO::BEST_MAINBRIDGE&)` | 58 | Complex |
| `void std::__1::__insertion_sort_unguarded[abi:ue170006]<std::__1::_ClassicAlgPolicy, SNParentHydrideBridgedRing::BRIDGE_INFO::BEST_MAINBRIDGE&, SNParentHydrideBridgedRing::BRIDGE_INFO*>(SNParentHydrideBridgedRing::BRIDGE_INFO*, SNParentHydrideBridgedRing::BRIDGE_INFO*, SNParentHydrideBridgedRing::BRIDGE_INFO::BEST_MAINBRIDGE&)` | 47 | Complex |
| `unsigned int std::__1::__sort3[abi:ue170006]<std::__1::_ClassicAlgPolicy, SNParentHydrideBridgedRing::BRIDGE_INFO::BEST_MAINBRIDGE&, SNParentHydrideBridgedRing::BRIDGE_INFO*>(SNParentHydrideBridgedRing::BRIDGE_INFO*, SNParentHydrideBridgedRing::BRIDGE_INFO*, SNParentHydrideBridgedRing::BRIDGE_INFO*, SNParentHydrideBridgedRing::BRIDGE_INFO::BEST_MAINBRIDGE&)` | 51 | Complex |
| `void std::__1::_IterOps<std::__1::_ClassicAlgPolicy>::iter_swap[abi:ue170006]<SNParentHydrideBridgedRing::BRIDGE_INFO*&, SNParentHydrideBridgedRing::BRIDGE_INFO*>(SNParentHydrideBridgedRing::BRIDGE_INFO*&, SNParentHydrideBridgedRing::BRIDGE_INFO*&&)` | 28 | Medium |
| `bool std::__1::__insertion_sort_incomplete[abi:ue170006]<std::__1::_ClassicAlgPolicy, SNParentHydrideBridgedRing::BRIDGE_INFO::BEST_MAINBRIDGE&, SNParentHydrideBridgedRing::BRIDGE_INFO*>(SNParentHydrideBridgedRing::BRIDGE_INFO*, SNParentHydrideBridgedRing::BRIDGE_INFO*, SNParentHydrideBridgedRing::BRIDGE_INFO::BEST_MAINBRIDGE&)` | 125 | Complex |
| `void std::__1::__sort4[abi:ue170006]<std::__1::_ClassicAlgPolicy, SNParentHydrideBridgedRing::BRIDGE_INFO::BEST_MAINBRIDGE&, SNParentHydrideBridgedRing::BRIDGE_INFO*>(SNParentHydrideBridgedRing::BRIDGE_INFO*, SNParentHydrideBridgedRing::BRIDGE_INFO*, SNParentHydrideBridgedRing::BRIDGE_INFO*, SNParentHydrideBridgedRing::BRIDGE_INFO*, SNParentHydrideBridgedRing::BRIDGE_INFO::BEST_MAINBRIDGE&)` | 39 | Complex |
| `void std::__1::__sort5[abi:ue170006]<std::__1::_ClassicAlgPolicy, SNParentHydrideBridgedRing::BRIDGE_INFO::BEST_MAINBRIDGE&, SNParentHydrideBridgedRing::BRIDGE_INFO*>(SNParentHydrideBridgedRing::BRIDGE_INFO*, SNParentHydrideBridgedRing::BRIDGE_INFO*, SNParentHydrideBridgedRing::BRIDGE_INFO*, SNParentHydrideBridgedRing::BRIDGE_INFO*, SNParentHydrideBridgedRing::BRIDGE_INFO*, SNParentHydrideBridgedRing::BRIDGE_INFO::BEST_MAINBRIDGE&)` | 50 | Complex |
| `void std::__1::__sift_down[abi:ue170006]<std::__1::_ClassicAlgPolicy, SNParentHydrideBridgedRing::BRIDGE_INFO::BEST_MAINBRIDGE&, SNParentHydrideBridgedRing::BRIDGE_INFO*>(SNParentHydrideBridgedRing::BRIDGE_INFO*, SNParentHydrideBridgedRing::BRIDGE_INFO::BEST_MAINBRIDGE&, std::__1::iterator_traits<SNParentHydrideBridgedRing::BRIDGE_INFO*>::difference_type, SNParentHydrideBridgedRing::BRIDGE_INFO*)` | 92 | Complex |
| `void std::__1::__sort_heap[abi:ue170006]<std::__1::_ClassicAlgPolicy, SNParentHydrideBridgedRing::BRIDGE_INFO::BEST_MAINBRIDGE&, SNParentHydrideBridgedRing::BRIDGE_INFO*>(SNParentHydrideBridgedRing::BRIDGE_INFO*, SNParentHydrideBridgedRing::BRIDGE_INFO*, SNParentHydrideBridgedRing::BRIDGE_INFO::BEST_MAINBRIDGE&)` | 65 | Complex |
| `void std::__1::__sift_up[abi:ue170006]<std::__1::_ClassicAlgPolicy, SNParentHydrideBridgedRing::BRIDGE_INFO::BEST_MAINBRIDGE&, SNParentHydrideBridgedRing::BRIDGE_INFO*>(SNParentHydrideBridgedRing::BRIDGE_INFO*, SNParentHydrideBridgedRing::BRIDGE_INFO*, SNParentHydrideBridgedRing::BRIDGE_INFO::BEST_MAINBRIDGE&, std::__1::iterator_traits<SNParentHydrideBridgedRing::BRIDGE_INFO*>::difference_type)` | 53 | Complex |
| `void std::__1::vector<std::__1::vector<SNParentHydrideBridgedRing::BRIDGE_INFO, std::__1::allocator<SNParentHydrideBridgedRing::BRIDGE_INFO>>, std::__1::allocator<std::__1::vector<SNParentHydrideBridgedRing::BRIDGE_INFO, std::__1::allocator<SNParentHydrideBridgedRing::BRIDGE_INFO>>>>::__push_back_slow_path<std::__1::vector<SNParentHydrideBridgedRing::BRIDGE_INFO, std::__1::allocator<SNParentHydrideBridgedRing::BRIDGE_INFO>> const&>(std::__1::vector<SNParentHydrideBridgedRing::BRIDGE_INFO, std::__1::allocator<SNParentHydrideBridgedRing::BRIDGE_INFO>> const&)` | 71 | Complex |
| `void std::__1::vector<std::__1::vector<SNParentHydrideBridgedRing::BRIDGE_INFO, std::__1::allocator<SNParentHydrideBridgedRing::BRIDGE_INFO>>, std::__1::allocator<std::__1::vector<SNParentHydrideBridgedRing::BRIDGE_INFO, std::__1::allocator<SNParentHydrideBridgedRing::BRIDGE_INFO>>>>::__assign_with_size[abi:ue170006]<std::__1::__wrap_iter<std::__1::vector<SNParentHydrideBridgedRing::BRIDGE_INFO, std::__1::allocator<SNParentHydrideBridgedRing::BRIDGE_INFO>>*>, std::__1::__wrap_iter<std::__1::vector<SNParentHydrideBridgedRing::BRIDGE_INFO, std::__1::allocator<SNParentHydrideBridgedRing::BRIDGE_INFO>>*>>(std::__1::__wrap_iter<std::__1::vector<SNParentHydrideBridgedRing::BRIDGE_INFO, std::__1::allocator<SNParentHydrideBridgedRing::BRIDGE_INFO>>*>, std::__1::__wrap_iter<std::__1::vector<SNParentHydrideBridgedRing::BRIDGE_INFO, std::__1::allocator<SNParentHydrideBridgedRing::BRIDGE_INFO>>*>, long)` | 96 | Complex |
| `void std::__1::vector<SNParentHydrideBridgedRing::BRIDGE_INFO, std::__1::allocator<SNParentHydrideBridgedRing::BRIDGE_INFO>>::__assign_with_size[abi:ue170006]<SNParentHydrideBridgedRing::BRIDGE_INFO*, SNParentHydrideBridgedRing::BRIDGE_INFO*>(SNParentHydrideBridgedRing::BRIDGE_INFO*, SNParentHydrideBridgedRing::BRIDGE_INFO*, long)` | 98 | Complex |
| `void std::__1::vector<SNParentHydrideBridgedRing::BRIDGE_INFO, std::__1::allocator<SNParentHydrideBridgedRing::BRIDGE_INFO>>::__init_with_size[abi:ue170006]<std::__1::__wrap_iter<SNParentHydrideBridgedRing::BRIDGE_INFO*>, std::__1::__wrap_iter<SNParentHydrideBridgedRing::BRIDGE_INFO*>>(std::__1::__wrap_iter<SNParentHydrideBridgedRing::BRIDGE_INFO*>, std::__1::__wrap_iter<SNParentHydrideBridgedRing::BRIDGE_INFO*>, unsigned long)` | 33 | Complex |
| `void std::__1::__introsort<std::__1::_ClassicAlgPolicy, SNParentHydrideBridgedRing::BRIDGE_INFO::SORT_SECONDARY_BRIDGES&, SNParentHydrideBridgedRing::BRIDGE_INFO*, false>(SNParentHydrideBridgedRing::BRIDGE_INFO*, SNParentHydrideBridgedRing::BRIDGE_INFO*, SNParentHydrideBridgedRing::BRIDGE_INFO::SORT_SECONDARY_BRIDGES&, std::__1::iterator_traits<SNParentHydrideBridgedRing::BRIDGE_INFO*>::difference_type, bool)` | 194 | Complex |
| `void std::__1::__insertion_sort[abi:ue170006]<std::__1::_ClassicAlgPolicy, SNParentHydrideBridgedRing::BRIDGE_INFO::SORT_SECONDARY_BRIDGES&, SNParentHydrideBridgedRing::BRIDGE_INFO*>(SNParentHydrideBridgedRing::BRIDGE_INFO*, SNParentHydrideBridgedRing::BRIDGE_INFO*, SNParentHydrideBridgedRing::BRIDGE_INFO::SORT_SECONDARY_BRIDGES&)` | 58 | Complex |
| `void std::__1::__insertion_sort_unguarded[abi:ue170006]<std::__1::_ClassicAlgPolicy, SNParentHydrideBridgedRing::BRIDGE_INFO::SORT_SECONDARY_BRIDGES&, SNParentHydrideBridgedRing::BRIDGE_INFO*>(SNParentHydrideBridgedRing::BRIDGE_INFO*, SNParentHydrideBridgedRing::BRIDGE_INFO*, SNParentHydrideBridgedRing::BRIDGE_INFO::SORT_SECONDARY_BRIDGES&)` | 47 | Complex |
| `unsigned int std::__1::__sort3[abi:ue170006]<std::__1::_ClassicAlgPolicy, SNParentHydrideBridgedRing::BRIDGE_INFO::SORT_SECONDARY_BRIDGES&, SNParentHydrideBridgedRing::BRIDGE_INFO*>(SNParentHydrideBridgedRing::BRIDGE_INFO*, SNParentHydrideBridgedRing::BRIDGE_INFO*, SNParentHydrideBridgedRing::BRIDGE_INFO*, SNParentHydrideBridgedRing::BRIDGE_INFO::SORT_SECONDARY_BRIDGES&)` | 51 | Complex |
| `bool std::__1::__insertion_sort_incomplete[abi:ue170006]<std::__1::_ClassicAlgPolicy, SNParentHydrideBridgedRing::BRIDGE_INFO::SORT_SECONDARY_BRIDGES&, SNParentHydrideBridgedRing::BRIDGE_INFO*>(SNParentHydrideBridgedRing::BRIDGE_INFO*, SNParentHydrideBridgedRing::BRIDGE_INFO*, SNParentHydrideBridgedRing::BRIDGE_INFO::SORT_SECONDARY_BRIDGES&)` | 125 | Complex |
| `void std::__1::__sort4[abi:ue170006]<std::__1::_ClassicAlgPolicy, SNParentHydrideBridgedRing::BRIDGE_INFO::SORT_SECONDARY_BRIDGES&, SNParentHydrideBridgedRing::BRIDGE_INFO*>(SNParentHydrideBridgedRing::BRIDGE_INFO*, SNParentHydrideBridgedRing::BRIDGE_INFO*, SNParentHydrideBridgedRing::BRIDGE_INFO*, SNParentHydrideBridgedRing::BRIDGE_INFO*, SNParentHydrideBridgedRing::BRIDGE_INFO::SORT_SECONDARY_BRIDGES&)` | 39 | Complex |
| `void std::__1::__sort5[abi:ue170006]<std::__1::_ClassicAlgPolicy, SNParentHydrideBridgedRing::BRIDGE_INFO::SORT_SECONDARY_BRIDGES&, SNParentHydrideBridgedRing::BRIDGE_INFO*>(SNParentHydrideBridgedRing::BRIDGE_INFO*, SNParentHydrideBridgedRing::BRIDGE_INFO*, SNParentHydrideBridgedRing::BRIDGE_INFO*, SNParentHydrideBridgedRing::BRIDGE_INFO*, SNParentHydrideBridgedRing::BRIDGE_INFO*, SNParentHydrideBridgedRing::BRIDGE_INFO::SORT_SECONDARY_BRIDGES&)` | 50 | Complex |
| `void std::__1::__sift_down[abi:ue170006]<std::__1::_ClassicAlgPolicy, SNParentHydrideBridgedRing::BRIDGE_INFO::SORT_SECONDARY_BRIDGES&, SNParentHydrideBridgedRing::BRIDGE_INFO*>(SNParentHydrideBridgedRing::BRIDGE_INFO*, SNParentHydrideBridgedRing::BRIDGE_INFO::SORT_SECONDARY_BRIDGES&, std::__1::iterator_traits<SNParentHydrideBridgedRing::BRIDGE_INFO*>::difference_type, SNParentHydrideBridgedRing::BRIDGE_INFO*)` | 92 | Complex |
| `void std::__1::__sort_heap[abi:ue170006]<std::__1::_ClassicAlgPolicy, SNParentHydrideBridgedRing::BRIDGE_INFO::SORT_SECONDARY_BRIDGES&, SNParentHydrideBridgedRing::BRIDGE_INFO*>(SNParentHydrideBridgedRing::BRIDGE_INFO*, SNParentHydrideBridgedRing::BRIDGE_INFO*, SNParentHydrideBridgedRing::BRIDGE_INFO::SORT_SECONDARY_BRIDGES&)` | 65 | Complex |
| `void std::__1::__sift_up[abi:ue170006]<std::__1::_ClassicAlgPolicy, SNParentHydrideBridgedRing::BRIDGE_INFO::SORT_SECONDARY_BRIDGES&, SNParentHydrideBridgedRing::BRIDGE_INFO*>(SNParentHydrideBridgedRing::BRIDGE_INFO*, SNParentHydrideBridgedRing::BRIDGE_INFO*, SNParentHydrideBridgedRing::BRIDGE_INFO::SORT_SECONDARY_BRIDGES&, std::__1::iterator_traits<SNParentHydrideBridgedRing::BRIDGE_INFO*>::difference_type)` | 53 | Complex |
| `void std::__1::allocator<std::__1::__list_node<SNParentHydrideBridgedRing::BRIDGED_RING, void*>>::construct[abi:ue170006]<SNParentHydrideBridgedRing::BRIDGED_RING, SNParentHydrideBridgedRing::BRIDGED_RING const&>(SNParentHydrideBridgedRing::BRIDGED_RING*, SNParentHydrideBridgedRing::BRIDGED_RING const&)` | 41 | Complex |
| `void std::__1::__introsort<std::__1::_ClassicAlgPolicy, SNParentHydrideBridgedFusedRing::GREATER_ATT_LOCANTS&, SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*, false>(SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*, SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*, SNParentHydrideBridgedFusedRing::GREATER_ATT_LOCANTS&, std::__1::iterator_traits<SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*>::difference_type, bool)` | 196 | Complex |
| `void std::__1::_IterOps<std::__1::_ClassicAlgPolicy>::iter_swap[abi:ue170006]<SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*&, SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*&>(SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*&, SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*&)` | 28 | Medium |
| `void std::__1::__insertion_sort[abi:ue170006]<std::__1::_ClassicAlgPolicy, SNParentHydrideBridgedFusedRing::GREATER_ATT_LOCANTS&, SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*>(SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*, SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*, SNParentHydrideBridgedFusedRing::GREATER_ATT_LOCANTS&)` | 58 | Complex |
| `void std::__1::__insertion_sort_unguarded[abi:ue170006]<std::__1::_ClassicAlgPolicy, SNParentHydrideBridgedFusedRing::GREATER_ATT_LOCANTS&, SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*>(SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*, SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*, SNParentHydrideBridgedFusedRing::GREATER_ATT_LOCANTS&)` | 47 | Complex |
| `unsigned int std::__1::__sort3[abi:ue170006]<std::__1::_ClassicAlgPolicy, SNParentHydrideBridgedFusedRing::GREATER_ATT_LOCANTS&, SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*>(SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*, SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*, SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*, SNParentHydrideBridgedFusedRing::GREATER_ATT_LOCANTS&)` | 53 | Complex |
| `void std::__1::_IterOps<std::__1::_ClassicAlgPolicy>::iter_swap[abi:ue170006]<SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*&, SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*>(SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*&, SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*&&)` | 28 | Medium |
| `bool std::__1::__insertion_sort_incomplete[abi:ue170006]<std::__1::_ClassicAlgPolicy, SNParentHydrideBridgedFusedRing::GREATER_ATT_LOCANTS&, SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*>(SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*, SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*, SNParentHydrideBridgedFusedRing::GREATER_ATT_LOCANTS&)` | 125 | Complex |
| `void std::__1::__sort4[abi:ue170006]<std::__1::_ClassicAlgPolicy, SNParentHydrideBridgedFusedRing::GREATER_ATT_LOCANTS&, SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*>(SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*, SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*, SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*, SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*, SNParentHydrideBridgedFusedRing::GREATER_ATT_LOCANTS&)` | 39 | Complex |
| `void std::__1::__sort5[abi:ue170006]<std::__1::_ClassicAlgPolicy, SNParentHydrideBridgedFusedRing::GREATER_ATT_LOCANTS&, SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*>(SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*, SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*, SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*, SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*, SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*, SNParentHydrideBridgedFusedRing::GREATER_ATT_LOCANTS&)` | 50 | Complex |
| `void std::__1::__sift_down[abi:ue170006]<std::__1::_ClassicAlgPolicy, SNParentHydrideBridgedFusedRing::GREATER_ATT_LOCANTS&, SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*>(SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*, SNParentHydrideBridgedFusedRing::GREATER_ATT_LOCANTS&, std::__1::iterator_traits<SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*>::difference_type, SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*)` | 92 | Complex |
| `void std::__1::__sort_heap[abi:ue170006]<std::__1::_ClassicAlgPolicy, SNParentHydrideBridgedFusedRing::GREATER_ATT_LOCANTS&, SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*>(SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*, SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*, SNParentHydrideBridgedFusedRing::GREATER_ATT_LOCANTS&)` | 70 | Complex |
| `void std::__1::__sift_up[abi:ue170006]<std::__1::_ClassicAlgPolicy, SNParentHydrideBridgedFusedRing::GREATER_ATT_LOCANTS&, SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*>(SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*, SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*, SNParentHydrideBridgedFusedRing::GREATER_ATT_LOCANTS&, std::__1::iterator_traits<SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*>::difference_type)` | 53 | Complex |
| `void std::__1::__introsort<std::__1::_ClassicAlgPolicy, SNParentHydrideBridgedFusedRing::BEST_ATT_LOCANTS&, SNParentHydrideBridgedFusedRing::FRS_AND_BRIDGES*, false>(SNParentHydrideBridgedFusedRing::FRS_AND_BRIDGES*, SNParentHydrideBridgedFusedRing::FRS_AND_BRIDGES*, SNParentHydrideBridgedFusedRing::BEST_ATT_LOCANTS&, std::__1::iterator_traits<SNParentHydrideBridgedFusedRing::FRS_AND_BRIDGES*>::difference_type, bool)` | 185 | Complex |
| `void std::__1::__insertion_sort[abi:ue170006]<std::__1::_ClassicAlgPolicy, SNParentHydrideBridgedFusedRing::BEST_ATT_LOCANTS&, SNParentHydrideBridgedFusedRing::FRS_AND_BRIDGES*>(SNParentHydrideBridgedFusedRing::FRS_AND_BRIDGES*, SNParentHydrideBridgedFusedRing::FRS_AND_BRIDGES*, SNParentHydrideBridgedFusedRing::BEST_ATT_LOCANTS&)` | 234 | Complex |
| `void std::__1::__insertion_sort_unguarded[abi:ue170006]<std::__1::_ClassicAlgPolicy, SNParentHydrideBridgedFusedRing::BEST_ATT_LOCANTS&, SNParentHydrideBridgedFusedRing::FRS_AND_BRIDGES*>(SNParentHydrideBridgedFusedRing::FRS_AND_BRIDGES*, SNParentHydrideBridgedFusedRing::FRS_AND_BRIDGES*, SNParentHydrideBridgedFusedRing::BEST_ATT_LOCANTS&)` | 229 | Complex |
| `unsigned int std::__1::__sort3[abi:ue170006]<std::__1::_ClassicAlgPolicy, SNParentHydrideBridgedFusedRing::BEST_ATT_LOCANTS&, SNParentHydrideBridgedFusedRing::FRS_AND_BRIDGES*>(SNParentHydrideBridgedFusedRing::FRS_AND_BRIDGES*, SNParentHydrideBridgedFusedRing::FRS_AND_BRIDGES*, SNParentHydrideBridgedFusedRing::FRS_AND_BRIDGES*, SNParentHydrideBridgedFusedRing::BEST_ATT_LOCANTS&)` | 56 | Complex |
| `bool std::__1::__insertion_sort_incomplete[abi:ue170006]<std::__1::_ClassicAlgPolicy, SNParentHydrideBridgedFusedRing::BEST_ATT_LOCANTS&, SNParentHydrideBridgedFusedRing::FRS_AND_BRIDGES*>(SNParentHydrideBridgedFusedRing::FRS_AND_BRIDGES*, SNParentHydrideBridgedFusedRing::FRS_AND_BRIDGES*, SNParentHydrideBridgedFusedRing::BEST_ATT_LOCANTS&)` | 302 | Complex |
| `void std::__1::__sort4[abi:ue170006]<std::__1::_ClassicAlgPolicy, SNParentHydrideBridgedFusedRing::BEST_ATT_LOCANTS&, SNParentHydrideBridgedFusedRing::FRS_AND_BRIDGES*>(SNParentHydrideBridgedFusedRing::FRS_AND_BRIDGES*, SNParentHydrideBridgedFusedRing::FRS_AND_BRIDGES*, SNParentHydrideBridgedFusedRing::FRS_AND_BRIDGES*, SNParentHydrideBridgedFusedRing::FRS_AND_BRIDGES*, SNParentHydrideBridgedFusedRing::BEST_ATT_LOCANTS&)` | 40 | Complex |
| `void std::__1::__sort5[abi:ue170006]<std::__1::_ClassicAlgPolicy, SNParentHydrideBridgedFusedRing::BEST_ATT_LOCANTS&, SNParentHydrideBridgedFusedRing::FRS_AND_BRIDGES*>(SNParentHydrideBridgedFusedRing::FRS_AND_BRIDGES*, SNParentHydrideBridgedFusedRing::FRS_AND_BRIDGES*, SNParentHydrideBridgedFusedRing::FRS_AND_BRIDGES*, SNParentHydrideBridgedFusedRing::FRS_AND_BRIDGES*, SNParentHydrideBridgedFusedRing::FRS_AND_BRIDGES*, SNParentHydrideBridgedFusedRing::BEST_ATT_LOCANTS&)` | 51 | Complex |
| `void std::__1::__sift_down[abi:ue170006]<std::__1::_ClassicAlgPolicy, SNParentHydrideBridgedFusedRing::BEST_ATT_LOCANTS&, SNParentHydrideBridgedFusedRing::FRS_AND_BRIDGES*>(SNParentHydrideBridgedFusedRing::FRS_AND_BRIDGES*, SNParentHydrideBridgedFusedRing::BEST_ATT_LOCANTS&, std::__1::iterator_traits<SNParentHydrideBridgedFusedRing::FRS_AND_BRIDGES*>::difference_type, SNParentHydrideBridgedFusedRing::FRS_AND_BRIDGES*)` | 277 | Complex |
| `void std::__1::__pop_heap[abi:ue170006]<std::__1::_ClassicAlgPolicy, SNParentHydrideBridgedFusedRing::BEST_ATT_LOCANTS, SNParentHydrideBridgedFusedRing::FRS_AND_BRIDGES*>(SNParentHydrideBridgedFusedRing::FRS_AND_BRIDGES*, SNParentHydrideBridgedFusedRing::FRS_AND_BRIDGES*, SNParentHydrideBridgedFusedRing::BEST_ATT_LOCANTS&, std::__1::iterator_traits<SNParentHydrideBridgedFusedRing::FRS_AND_BRIDGES*>::difference_type)` | 307 | Complex |
| `void std::__1::__sift_up[abi:ue170006]<std::__1::_ClassicAlgPolicy, SNParentHydrideBridgedFusedRing::BEST_ATT_LOCANTS&, SNParentHydrideBridgedFusedRing::FRS_AND_BRIDGES*>(SNParentHydrideBridgedFusedRing::FRS_AND_BRIDGES*, SNParentHydrideBridgedFusedRing::FRS_AND_BRIDGES*, SNParentHydrideBridgedFusedRing::BEST_ATT_LOCANTS&, std::__1::iterator_traits<SNParentHydrideBridgedFusedRing::FRS_AND_BRIDGES*>::difference_type)` | 242 | Complex |
| `void std::__1::vector<SNParentHydrideBridgedFusedRing::FRS_AND_BRIDGES, std::__1::allocator<SNParentHydrideBridgedFusedRing::FRS_AND_BRIDGES>>::__init_with_size[abi:ue170006]<std::__1::__wrap_iter<SNParentHydrideBridgedFusedRing::FRS_AND_BRIDGES*>, std::__1::__wrap_iter<SNParentHydrideBridgedFusedRing::FRS_AND_BRIDGES*>>(std::__1::__wrap_iter<SNParentHydrideBridgedFusedRing::FRS_AND_BRIDGES*>, std::__1::__wrap_iter<SNParentHydrideBridgedFusedRing::FRS_AND_BRIDGES*>, unsigned long)` | 33 | Complex |
| `void std::__1::vector<SNParentHydrideBridgedFusedRing::BFRS_BRIDGE, std::__1::allocator<SNParentHydrideBridgedFusedRing::BFRS_BRIDGE>>::__init_with_size[abi:ue170006]<SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*, SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*>(SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*, SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*, unsigned long)` | 33 | Complex |
| `void std::__1::vector<std::__1::vector<SNParentHydrideBridgedFusedRing::BFRS_BRIDGE, std::__1::allocator<SNParentHydrideBridgedFusedRing::BFRS_BRIDGE>>, std::__1::allocator<std::__1::vector<SNParentHydrideBridgedFusedRing::BFRS_BRIDGE, std::__1::allocator<SNParentHydrideBridgedFusedRing::BFRS_BRIDGE>>>>::__init_with_size[abi:ue170006]<std::__1::vector<SNParentHydrideBridgedFusedRing::BFRS_BRIDGE, std::__1::allocator<SNParentHydrideBridgedFusedRing::BFRS_BRIDGE>>*, std::__1::vector<SNParentHydrideBridgedFusedRing::BFRS_BRIDGE, std::__1::allocator<SNParentHydrideBridgedFusedRing::BFRS_BRIDGE>>*>(std::__1::vector<SNParentHydrideBridgedFusedRing::BFRS_BRIDGE, std::__1::allocator<SNParentHydrideBridgedFusedRing::BFRS_BRIDGE>>*, std::__1::vector<SNParentHydrideBridgedFusedRing::BFRS_BRIDGE, std::__1::allocator<SNParentHydrideBridgedFusedRing::BFRS_BRIDGE>>*, unsigned long)` | 33 | Complex |
| `void std::__1::__introsort<std::__1::_ClassicAlgPolicy, SNParentHydrideBridgedFusedRing::BEST_ATT_LOCANTS3&, SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*, false>(SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*, SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*, SNParentHydrideBridgedFusedRing::BEST_ATT_LOCANTS3&, std::__1::iterator_traits<SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*>::difference_type, bool)` | 196 | Complex |
| `void std::__1::__insertion_sort[abi:ue170006]<std::__1::_ClassicAlgPolicy, SNParentHydrideBridgedFusedRing::BEST_ATT_LOCANTS3&, SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*>(SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*, SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*, SNParentHydrideBridgedFusedRing::BEST_ATT_LOCANTS3&)` | 58 | Complex |
| `void std::__1::__insertion_sort_unguarded[abi:ue170006]<std::__1::_ClassicAlgPolicy, SNParentHydrideBridgedFusedRing::BEST_ATT_LOCANTS3&, SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*>(SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*, SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*, SNParentHydrideBridgedFusedRing::BEST_ATT_LOCANTS3&)` | 47 | Complex |
| `unsigned int std::__1::__sort3[abi:ue170006]<std::__1::_ClassicAlgPolicy, SNParentHydrideBridgedFusedRing::BEST_ATT_LOCANTS3&, SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*>(SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*, SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*, SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*, SNParentHydrideBridgedFusedRing::BEST_ATT_LOCANTS3&)` | 53 | Complex |
| `bool std::__1::__insertion_sort_incomplete[abi:ue170006]<std::__1::_ClassicAlgPolicy, SNParentHydrideBridgedFusedRing::BEST_ATT_LOCANTS3&, SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*>(SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*, SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*, SNParentHydrideBridgedFusedRing::BEST_ATT_LOCANTS3&)` | 125 | Complex |
| `void std::__1::__sort4[abi:ue170006]<std::__1::_ClassicAlgPolicy, SNParentHydrideBridgedFusedRing::BEST_ATT_LOCANTS3&, SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*>(SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*, SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*, SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*, SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*, SNParentHydrideBridgedFusedRing::BEST_ATT_LOCANTS3&)` | 39 | Complex |
| `void std::__1::__sort5[abi:ue170006]<std::__1::_ClassicAlgPolicy, SNParentHydrideBridgedFusedRing::BEST_ATT_LOCANTS3&, SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*>(SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*, SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*, SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*, SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*, SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*, SNParentHydrideBridgedFusedRing::BEST_ATT_LOCANTS3&)` | 50 | Complex |
| `void std::__1::__sift_down[abi:ue170006]<std::__1::_ClassicAlgPolicy, SNParentHydrideBridgedFusedRing::BEST_ATT_LOCANTS3&, SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*>(SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*, SNParentHydrideBridgedFusedRing::BEST_ATT_LOCANTS3&, std::__1::iterator_traits<SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*>::difference_type, SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*)` | 92 | Complex |
| `void std::__1::__sort_heap[abi:ue170006]<std::__1::_ClassicAlgPolicy, SNParentHydrideBridgedFusedRing::BEST_ATT_LOCANTS3&, SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*>(SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*, SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*, SNParentHydrideBridgedFusedRing::BEST_ATT_LOCANTS3&)` | 70 | Complex |
| `void std::__1::__sift_up[abi:ue170006]<std::__1::_ClassicAlgPolicy, SNParentHydrideBridgedFusedRing::BEST_ATT_LOCANTS3&, SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*>(SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*, SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*, SNParentHydrideBridgedFusedRing::BEST_ATT_LOCANTS3&, std::__1::iterator_traits<SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*>::difference_type)` | 53 | Complex |
| `void std::__1::vector<SNParentHydrideBridgedFusedRing::FRS_AND_BRIDGES, std::__1::allocator<SNParentHydrideBridgedFusedRing::FRS_AND_BRIDGES>>::__assign_with_size[abi:ue170006]<std::__1::__wrap_iter<SNParentHydrideBridgedFusedRing::FRS_AND_BRIDGES*>, std::__1::__wrap_iter<SNParentHydrideBridgedFusedRing::FRS_AND_BRIDGES*>>(std::__1::__wrap_iter<SNParentHydrideBridgedFusedRing::FRS_AND_BRIDGES*>, std::__1::__wrap_iter<SNParentHydrideBridgedFusedRing::FRS_AND_BRIDGES*>, long)` | 100 | Complex |
| `void std::__1::vector<SNParentHydrideBridgedFusedRing::BFRS_BRIDGE, std::__1::allocator<SNParentHydrideBridgedFusedRing::BFRS_BRIDGE>>::__assign_with_size[abi:ue170006]<SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*, SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*>(SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*, SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*, long)` | 115 | Complex |
| `void std::__1::vector<std::__1::vector<SNParentHydrideBridgedFusedRing::BFRS_BRIDGE, std::__1::allocator<SNParentHydrideBridgedFusedRing::BFRS_BRIDGE>>, std::__1::allocator<std::__1::vector<SNParentHydrideBridgedFusedRing::BFRS_BRIDGE, std::__1::allocator<SNParentHydrideBridgedFusedRing::BFRS_BRIDGE>>>>::__assign_with_size[abi:ue170006]<std::__1::vector<SNParentHydrideBridgedFusedRing::BFRS_BRIDGE, std::__1::allocator<SNParentHydrideBridgedFusedRing::BFRS_BRIDGE>>*, std::__1::vector<SNParentHydrideBridgedFusedRing::BFRS_BRIDGE, std::__1::allocator<SNParentHydrideBridgedFusedRing::BFRS_BRIDGE>>*>(std::__1::vector<SNParentHydrideBridgedFusedRing::BFRS_BRIDGE, std::__1::allocator<SNParentHydrideBridgedFusedRing::BFRS_BRIDGE>>*, std::__1::vector<SNParentHydrideBridgedFusedRing::BFRS_BRIDGE, std::__1::allocator<SNParentHydrideBridgedFusedRing::BFRS_BRIDGE>>*, long)` | 96 | Complex |
| `void std::__1::__introsort<std::__1::_ClassicAlgPolicy, SNParentHydrideBridgedFusedRing::BEST_DEPENDENT&, SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*, false>(SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*, SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*, SNParentHydrideBridgedFusedRing::BEST_DEPENDENT&, std::__1::iterator_traits<SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*>::difference_type, bool)` | 196 | Complex |
| `void std::__1::__insertion_sort[abi:ue170006]<std::__1::_ClassicAlgPolicy, SNParentHydrideBridgedFusedRing::BEST_DEPENDENT&, SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*>(SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*, SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*, SNParentHydrideBridgedFusedRing::BEST_DEPENDENT&)` | 58 | Complex |
| `void std::__1::__insertion_sort_unguarded[abi:ue170006]<std::__1::_ClassicAlgPolicy, SNParentHydrideBridgedFusedRing::BEST_DEPENDENT&, SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*>(SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*, SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*, SNParentHydrideBridgedFusedRing::BEST_DEPENDENT&)` | 47 | Complex |
| `unsigned int std::__1::__sort3[abi:ue170006]<std::__1::_ClassicAlgPolicy, SNParentHydrideBridgedFusedRing::BEST_DEPENDENT&, SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*>(SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*, SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*, SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*, SNParentHydrideBridgedFusedRing::BEST_DEPENDENT&)` | 53 | Complex |
| `bool std::__1::__insertion_sort_incomplete[abi:ue170006]<std::__1::_ClassicAlgPolicy, SNParentHydrideBridgedFusedRing::BEST_DEPENDENT&, SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*>(SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*, SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*, SNParentHydrideBridgedFusedRing::BEST_DEPENDENT&)` | 125 | Complex |
| `void std::__1::__sort4[abi:ue170006]<std::__1::_ClassicAlgPolicy, SNParentHydrideBridgedFusedRing::BEST_DEPENDENT&, SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*>(SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*, SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*, SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*, SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*, SNParentHydrideBridgedFusedRing::BEST_DEPENDENT&)` | 39 | Complex |
| `void std::__1::__sort5[abi:ue170006]<std::__1::_ClassicAlgPolicy, SNParentHydrideBridgedFusedRing::BEST_DEPENDENT&, SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*>(SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*, SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*, SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*, SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*, SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*, SNParentHydrideBridgedFusedRing::BEST_DEPENDENT&)` | 50 | Complex |
| `void std::__1::__sift_down[abi:ue170006]<std::__1::_ClassicAlgPolicy, SNParentHydrideBridgedFusedRing::BEST_DEPENDENT&, SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*>(SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*, SNParentHydrideBridgedFusedRing::BEST_DEPENDENT&, std::__1::iterator_traits<SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*>::difference_type, SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*)` | 92 | Complex |
| `void std::__1::__sort_heap[abi:ue170006]<std::__1::_ClassicAlgPolicy, SNParentHydrideBridgedFusedRing::BEST_DEPENDENT&, SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*>(SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*, SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*, SNParentHydrideBridgedFusedRing::BEST_DEPENDENT&)` | 70 | Complex |
| `void std::__1::__sift_up[abi:ue170006]<std::__1::_ClassicAlgPolicy, SNParentHydrideBridgedFusedRing::BEST_DEPENDENT&, SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*>(SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*, SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*, SNParentHydrideBridgedFusedRing::BEST_DEPENDENT&, std::__1::iterator_traits<SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*>::difference_type)` | 53 | Complex |
| `void std::__1::vector<std::__1::vector<SNParentHydrideBridgedFusedRing::BFRS_BRIDGE, std::__1::allocator<SNParentHydrideBridgedFusedRing::BFRS_BRIDGE>>, std::__1::allocator<std::__1::vector<SNParentHydrideBridgedFusedRing::BFRS_BRIDGE, std::__1::allocator<SNParentHydrideBridgedFusedRing::BFRS_BRIDGE>>>>::__push_back_slow_path<std::__1::vector<SNParentHydrideBridgedFusedRing::BFRS_BRIDGE, std::__1::allocator<SNParentHydrideBridgedFusedRing::BFRS_BRIDGE>> const&>(std::__1::vector<SNParentHydrideBridgedFusedRing::BFRS_BRIDGE, std::__1::allocator<SNParentHydrideBridgedFusedRing::BFRS_BRIDGE>> const&)` | 71 | Complex |
| `void std::__1::__introsort<std::__1::_ClassicAlgPolicy, std::__1::__less<void, void>&, SNParentHydrideBridgedFusedRing::FRS_AND_BRIDGES*, false>(SNParentHydrideBridgedFusedRing::FRS_AND_BRIDGES*, SNParentHydrideBridgedFusedRing::FRS_AND_BRIDGES*, std::__1::__less<void, void>&, std::__1::iterator_traits<SNParentHydrideBridgedFusedRing::FRS_AND_BRIDGES*>::difference_type, bool)` | 226 | Complex |
| `void std::__1::__insertion_sort[abi:ue170006]<std::__1::_ClassicAlgPolicy, std::__1::__less<void, void>&, SNParentHydrideBridgedFusedRing::FRS_AND_BRIDGES*>(SNParentHydrideBridgedFusedRing::FRS_AND_BRIDGES*, SNParentHydrideBridgedFusedRing::FRS_AND_BRIDGES*, std::__1::__less<void, void>&)` | 230 | Complex |
| `void std::__1::__insertion_sort_unguarded[abi:ue170006]<std::__1::_ClassicAlgPolicy, std::__1::__less<void, void>&, SNParentHydrideBridgedFusedRing::FRS_AND_BRIDGES*>(SNParentHydrideBridgedFusedRing::FRS_AND_BRIDGES*, SNParentHydrideBridgedFusedRing::FRS_AND_BRIDGES*, std::__1::__less<void, void>&)` | 230 | Complex |
| `unsigned int std::__1::__sort3[abi:ue170006]<std::__1::_ClassicAlgPolicy, std::__1::__less<void, void>&, SNParentHydrideBridgedFusedRing::FRS_AND_BRIDGES*>(SNParentHydrideBridgedFusedRing::FRS_AND_BRIDGES*, SNParentHydrideBridgedFusedRing::FRS_AND_BRIDGES*, SNParentHydrideBridgedFusedRing::FRS_AND_BRIDGES*, std::__1::__less<void, void>&)` | 49 | Complex |
| `bool std::__1::__insertion_sort_incomplete[abi:ue170006]<std::__1::_ClassicAlgPolicy, std::__1::__less<void, void>&, SNParentHydrideBridgedFusedRing::FRS_AND_BRIDGES*>(SNParentHydrideBridgedFusedRing::FRS_AND_BRIDGES*, SNParentHydrideBridgedFusedRing::FRS_AND_BRIDGES*, std::__1::__less<void, void>&)` | 298 | Complex |
| `void std::__1::__sort4[abi:ue170006]<std::__1::_ClassicAlgPolicy, std::__1::__less<void, void>&, SNParentHydrideBridgedFusedRing::FRS_AND_BRIDGES*>(SNParentHydrideBridgedFusedRing::FRS_AND_BRIDGES*, SNParentHydrideBridgedFusedRing::FRS_AND_BRIDGES*, SNParentHydrideBridgedFusedRing::FRS_AND_BRIDGES*, SNParentHydrideBridgedFusedRing::FRS_AND_BRIDGES*, std::__1::__less<void, void>&)` | 38 | Complex |
| `void std::__1::__sort5[abi:ue170006]<std::__1::_ClassicAlgPolicy, std::__1::__less<void, void>&, SNParentHydrideBridgedFusedRing::FRS_AND_BRIDGES*>(SNParentHydrideBridgedFusedRing::FRS_AND_BRIDGES*, SNParentHydrideBridgedFusedRing::FRS_AND_BRIDGES*, SNParentHydrideBridgedFusedRing::FRS_AND_BRIDGES*, SNParentHydrideBridgedFusedRing::FRS_AND_BRIDGES*, SNParentHydrideBridgedFusedRing::FRS_AND_BRIDGES*, std::__1::__less<void, void>&)` | 49 | Complex |
| `void std::__1::__sift_down[abi:ue170006]<std::__1::_ClassicAlgPolicy, std::__1::__less<void, void>&, SNParentHydrideBridgedFusedRing::FRS_AND_BRIDGES*>(SNParentHydrideBridgedFusedRing::FRS_AND_BRIDGES*, std::__1::__less<void, void>&, std::__1::iterator_traits<SNParentHydrideBridgedFusedRing::FRS_AND_BRIDGES*>::difference_type, SNParentHydrideBridgedFusedRing::FRS_AND_BRIDGES*)` | 267 | Complex |
| `void std::__1::__pop_heap[abi:ue170006]<std::__1::_ClassicAlgPolicy, std::__1::__less<void, void>, SNParentHydrideBridgedFusedRing::FRS_AND_BRIDGES*>(SNParentHydrideBridgedFusedRing::FRS_AND_BRIDGES*, SNParentHydrideBridgedFusedRing::FRS_AND_BRIDGES*, std::__1::__less<void, void>&, std::__1::iterator_traits<SNParentHydrideBridgedFusedRing::FRS_AND_BRIDGES*>::difference_type)` | 307 | Complex |
| `void std::__1::__sift_up[abi:ue170006]<std::__1::_ClassicAlgPolicy, std::__1::__less<void, void>&, SNParentHydrideBridgedFusedRing::FRS_AND_BRIDGES*>(SNParentHydrideBridgedFusedRing::FRS_AND_BRIDGES*, SNParentHydrideBridgedFusedRing::FRS_AND_BRIDGES*, std::__1::__less<void, void>&, std::__1::iterator_traits<SNParentHydrideBridgedFusedRing::FRS_AND_BRIDGES*>::difference_type)` | 218 | Complex |
| `void std::__1::__introsort<std::__1::_ClassicAlgPolicy, SNParentHydrideBridgedFusedRing::COMPOSITE_MEMBERS_CHAIN&, SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*, false>(SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*, SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*, SNParentHydrideBridgedFusedRing::COMPOSITE_MEMBERS_CHAIN&, std::__1::iterator_traits<SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*>::difference_type, bool)` | 195 | Complex |
| `void std::__1::__insertion_sort[abi:ue170006]<std::__1::_ClassicAlgPolicy, SNParentHydrideBridgedFusedRing::COMPOSITE_MEMBERS_CHAIN&, SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*>(SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*, SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*, SNParentHydrideBridgedFusedRing::COMPOSITE_MEMBERS_CHAIN&)` | 59 | Complex |
| `void std::__1::__insertion_sort_unguarded[abi:ue170006]<std::__1::_ClassicAlgPolicy, SNParentHydrideBridgedFusedRing::COMPOSITE_MEMBERS_CHAIN&, SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*>(SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*, SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*, SNParentHydrideBridgedFusedRing::COMPOSITE_MEMBERS_CHAIN&)` | 50 | Complex |
| `unsigned int std::__1::__sort3[abi:ue170006]<std::__1::_ClassicAlgPolicy, SNParentHydrideBridgedFusedRing::COMPOSITE_MEMBERS_CHAIN&, SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*>(SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*, SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*, SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*, SNParentHydrideBridgedFusedRing::COMPOSITE_MEMBERS_CHAIN&)` | 52 | Complex |
| `bool std::__1::__insertion_sort_incomplete[abi:ue170006]<std::__1::_ClassicAlgPolicy, SNParentHydrideBridgedFusedRing::COMPOSITE_MEMBERS_CHAIN&, SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*>(SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*, SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*, SNParentHydrideBridgedFusedRing::COMPOSITE_MEMBERS_CHAIN&)` | 126 | Complex |
| `void std::__1::__sort4[abi:ue170006]<std::__1::_ClassicAlgPolicy, SNParentHydrideBridgedFusedRing::COMPOSITE_MEMBERS_CHAIN&, SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*>(SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*, SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*, SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*, SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*, SNParentHydrideBridgedFusedRing::COMPOSITE_MEMBERS_CHAIN&)` | 41 | Complex |
| `void std::__1::__sort5[abi:ue170006]<std::__1::_ClassicAlgPolicy, SNParentHydrideBridgedFusedRing::COMPOSITE_MEMBERS_CHAIN&, SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*>(SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*, SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*, SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*, SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*, SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*, SNParentHydrideBridgedFusedRing::COMPOSITE_MEMBERS_CHAIN&)` | 53 | Complex |
| `void std::__1::__sift_down[abi:ue170006]<std::__1::_ClassicAlgPolicy, SNParentHydrideBridgedFusedRing::COMPOSITE_MEMBERS_CHAIN&, SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*>(SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*, SNParentHydrideBridgedFusedRing::COMPOSITE_MEMBERS_CHAIN&, std::__1::iterator_traits<SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*>::difference_type, SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*)` | 92 | Complex |
| `void std::__1::__sort_heap[abi:ue170006]<std::__1::_ClassicAlgPolicy, SNParentHydrideBridgedFusedRing::COMPOSITE_MEMBERS_CHAIN&, SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*>(SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*, SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*, SNParentHydrideBridgedFusedRing::COMPOSITE_MEMBERS_CHAIN&)` | 70 | Complex |
| `void std::__1::__sift_up[abi:ue170006]<std::__1::_ClassicAlgPolicy, SNParentHydrideBridgedFusedRing::COMPOSITE_MEMBERS_CHAIN&, SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*>(SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*, SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*, SNParentHydrideBridgedFusedRing::COMPOSITE_MEMBERS_CHAIN&, std::__1::iterator_traits<SNParentHydrideBridgedFusedRing::BFRS_BRIDGE*>::difference_type)` | 51 | Complex |
| `__GLOBAL__sub_I_sn_parentHydrideBridgedRing.cpp` | 11 | Medium |
| `ccBondDistSquared(ccMolecule const&, int, Dimensions2or3)` | 24 | Medium |
| `ccBondDist(ccMolecule const&, int, Dimensions2or3)` | 26 | Medium |
| `void DeleteAndNull<ccRingInfoComplex>(ccRingInfoComplex*&)` | 21 | Medium |
| `ccAtomsAreInSameRing(ccRingInfo const&, int, int)` | 36 | Complex |
| `ccBondsAreInSameRing(ccRingInfo const&, int, int)` | 36 | Complex |
| `ccStripRings(ccMolecule&)` | 122 | Complex |
| `void std::__1::allocator<ccFindCompositeRings::CompositeRingInfo>::construct[abi:ue170006]<ccFindCompositeRings::CompositeRingInfo, ccFindCompositeRings::CompositeRingInfo const&>(ccFindCompositeRings::CompositeRingInfo*, ccFindCompositeRings::CompositeRingInfo const&)` | 19 | Medium |
| `void std::__1::vector<ccFindCompositeRings::CompositeRingInfo, std::__1::allocator<ccFindCompositeRings::CompositeRingInfo>>::__push_back_slow_path<ccFindCompositeRings::CompositeRingInfo const&>(ccFindCompositeRings::CompositeRingInfo const&)` | 70 | Complex |
| `void std::__1::allocator<std::__1::__tree_node<ccFindCompositeRings::CompositeRingInfo, void*>>::construct[abi:ue170006]<ccFindCompositeRings::CompositeRingInfo, ccFindCompositeRings::CompositeRingInfo const&>(ccFindCompositeRings::CompositeRingInfo*, ccFindCompositeRings::CompositeRingInfo const&)` | 19 | Medium |
| `void std::__1::vector<ccFindCompositeRings::CompositeRingInfo, std::__1::allocator<ccFindCompositeRings::CompositeRingInfo>>::__assign_with_size[abi:ue170006]<ccFindCompositeRings::CompositeRingInfo*, ccFindCompositeRings::CompositeRingInfo*>(ccFindCompositeRings::CompositeRingInfo*, ccFindCompositeRings::CompositeRingInfo*, long)` | 95 | Complex |
| `void std::__1::allocator<ccFindCompositeRings::CompositeRingInfo>::construct[abi:ue170006]<ccFindCompositeRings::CompositeRingInfo, ccFindCompositeRings::CompositeRingInfo&>(ccFindCompositeRings::CompositeRingInfo*, ccFindCompositeRings::CompositeRingInfo&)` | 19 | Medium |
| `void std::__1::vector<ccRingInfo::Necklace, std::__1::allocator<ccRingInfo::Necklace>>::__init_with_size[abi:ue170006]<ccRingInfo::Necklace*, ccRingInfo::Necklace*>(ccRingInfo::Necklace*, ccRingInfo::Necklace*, unsigned long)` | 33 | Complex |
| `void std::__1::allocator<ccRingInfo::Necklace>::construct[abi:ue170006]<ccRingInfo::Necklace, ccRingInfo::Necklace&>(ccRingInfo::Necklace*, ccRingInfo::Necklace&)` | 24 | Medium |
| `void std::__1::vector<ccRingInfo::ccRing*, std::__1::allocator<ccRingInfo::ccRing*>>::__init_with_size[abi:ue170006]<ccRingInfo::ccRing**, ccRingInfo::ccRing**>(ccRingInfo::ccRing**, ccRingInfo::ccRing**, unsigned long)` | 30 | Medium |
| `void std::__1::vector<ccRingInfo::Necklace, std::__1::allocator<ccRingInfo::Necklace>>::__push_back_slow_path<ccRingInfo::Necklace const&>(ccRingInfo::Necklace const&)` | 70 | Complex |
| `void std::__1::allocator<ccRingInfo::Necklace>::construct[abi:ue170006]<ccRingInfo::Necklace, ccRingInfo::Necklace const&>(ccRingInfo::Necklace*, ccRingInfo::Necklace const&)` | 24 | Medium |
| `void std::__1::allocator<ccGaussianRingEliminator::RBPair>::construct[abi:ue170006]<ccGaussianRingEliminator::RBPair, ccGaussianRingEliminator::RBPair>(ccGaussianRingEliminator::RBPair*, ccGaussianRingEliminator::RBPair&&)` | 24 | Medium |
| `void std::__1::allocator<ccGaussianRingEliminator::RBPair>::construct[abi:ue170006]<ccGaussianRingEliminator::RBPair, ccGaussianRingEliminator::RBPair const&>(ccGaussianRingEliminator::RBPair*, ccGaussianRingEliminator::RBPair const&)` | 24 | Medium |
| `void std::__1::__introsort<std::__1::_ClassicAlgPolicy, bool (*&)(ccFindCompositeRings::CompositeRingInfo const&, ccFindCompositeRings::CompositeRingInfo const&), ccFindCompositeRings::CompositeRingInfo*, false>(ccFindCompositeRings::CompositeRingInfo*, ccFindCompositeRings::CompositeRingInfo*, bool (*&)(ccFindCompositeRings::CompositeRingInfo const&, ccFindCompositeRings::CompositeRingInfo const&), std::__1::iterator_traits<ccFindCompositeRings::CompositeRingInfo*>::difference_type, bool)` | 228 | Complex |
| `void std::__1::__insertion_sort[abi:ue170006]<std::__1::_ClassicAlgPolicy, bool (*&)(ccFindCompositeRings::CompositeRingInfo const&, ccFindCompositeRings::CompositeRingInfo const&), ccFindCompositeRings::CompositeRingInfo*>(ccFindCompositeRings::CompositeRingInfo*, ccFindCompositeRings::CompositeRingInfo*, bool (*&)(ccFindCompositeRings::CompositeRingInfo const&, ccFindCompositeRings::CompositeRingInfo const&))` | 86 | Complex |
| `void std::__1::__insertion_sort_unguarded[abi:ue170006]<std::__1::_ClassicAlgPolicy, bool (*&)(ccFindCompositeRings::CompositeRingInfo const&, ccFindCompositeRings::CompositeRingInfo const&), ccFindCompositeRings::CompositeRingInfo*>(ccFindCompositeRings::CompositeRingInfo*, ccFindCompositeRings::CompositeRingInfo*, bool (*&)(ccFindCompositeRings::CompositeRingInfo const&, ccFindCompositeRings::CompositeRingInfo const&))` | 76 | Complex |
| `unsigned int std::__1::__sort3[abi:ue170006]<std::__1::_ClassicAlgPolicy, bool (*&)(ccFindCompositeRings::CompositeRingInfo const&, ccFindCompositeRings::CompositeRingInfo const&), ccFindCompositeRings::CompositeRingInfo*>(ccFindCompositeRings::CompositeRingInfo*, ccFindCompositeRings::CompositeRingInfo*, ccFindCompositeRings::CompositeRingInfo*, bool (*&)(ccFindCompositeRings::CompositeRingInfo const&, ccFindCompositeRings::CompositeRingInfo const&))` | 55 | Complex |
| `bool std::__1::__insertion_sort_incomplete[abi:ue170006]<std::__1::_ClassicAlgPolicy, bool (*&)(ccFindCompositeRings::CompositeRingInfo const&, ccFindCompositeRings::CompositeRingInfo const&), ccFindCompositeRings::CompositeRingInfo*>(ccFindCompositeRings::CompositeRingInfo*, ccFindCompositeRings::CompositeRingInfo*, bool (*&)(ccFindCompositeRings::CompositeRingInfo const&, ccFindCompositeRings::CompositeRingInfo const&))` | 146 | Complex |
| `void std::__1::__sort4[abi:ue170006]<std::__1::_ClassicAlgPolicy, bool (*&)(ccFindCompositeRings::CompositeRingInfo const&, ccFindCompositeRings::CompositeRingInfo const&), ccFindCompositeRings::CompositeRingInfo*>(ccFindCompositeRings::CompositeRingInfo*, ccFindCompositeRings::CompositeRingInfo*, ccFindCompositeRings::CompositeRingInfo*, ccFindCompositeRings::CompositeRingInfo*, bool (*&)(ccFindCompositeRings::CompositeRingInfo const&, ccFindCompositeRings::CompositeRingInfo const&))` | 45 | Complex |
| `void std::__1::__sort5[abi:ue170006]<std::__1::_ClassicAlgPolicy, bool (*&)(ccFindCompositeRings::CompositeRingInfo const&, ccFindCompositeRings::CompositeRingInfo const&), ccFindCompositeRings::CompositeRingInfo*>(ccFindCompositeRings::CompositeRingInfo*, ccFindCompositeRings::CompositeRingInfo*, ccFindCompositeRings::CompositeRingInfo*, ccFindCompositeRings::CompositeRingInfo*, ccFindCompositeRings::CompositeRingInfo*, bool (*&)(ccFindCompositeRings::CompositeRingInfo const&, ccFindCompositeRings::CompositeRingInfo const&))` | 54 | Complex |
| `void std::__1::__sift_down[abi:ue170006]<std::__1::_ClassicAlgPolicy, bool (*&)(ccFindCompositeRings::CompositeRingInfo const&, ccFindCompositeRings::CompositeRingInfo const&), ccFindCompositeRings::CompositeRingInfo*>(ccFindCompositeRings::CompositeRingInfo*, bool (*&)(ccFindCompositeRings::CompositeRingInfo const&, ccFindCompositeRings::CompositeRingInfo const&), std::__1::iterator_traits<ccFindCompositeRings::CompositeRingInfo*>::difference_type, ccFindCompositeRings::CompositeRingInfo*)` | 116 | Complex |
| `void std::__1::__pop_heap[abi:ue170006]<std::__1::_ClassicAlgPolicy, bool (*)(ccFindCompositeRings::CompositeRingInfo const&, ccFindCompositeRings::CompositeRingInfo const&), ccFindCompositeRings::CompositeRingInfo*>(ccFindCompositeRings::CompositeRingInfo*, ccFindCompositeRings::CompositeRingInfo*, bool (*&)(ccFindCompositeRings::CompositeRingInfo const&, ccFindCompositeRings::CompositeRingInfo const&), std::__1::iterator_traits<ccFindCompositeRings::CompositeRingInfo*>::difference_type)` | 78 | Complex |
| `void std::__1::__sift_up[abi:ue170006]<std::__1::_ClassicAlgPolicy, bool (*&)(ccFindCompositeRings::CompositeRingInfo const&, ccFindCompositeRings::CompositeRingInfo const&), ccFindCompositeRings::CompositeRingInfo*>(ccFindCompositeRings::CompositeRingInfo*, ccFindCompositeRings::CompositeRingInfo*, bool (*&)(ccFindCompositeRings::CompositeRingInfo const&, ccFindCompositeRings::CompositeRingInfo const&), std::__1::iterator_traits<ccFindCompositeRings::CompositeRingInfo*>::difference_type)` | 77 | Complex |
| `BuildOneCDXBond(int, CDXNode*, CDXNode*, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 305 | Complex |
| `XMLPut(XMLDataSink&, CDXBondOrder)` | 44 | Complex |
| `XMLPutEnum<CDXBondOrder>::asTokens(CDXBondOrder)` | 78 | Complex |
| `XMLPut(XMLDataSink&, CDXBondDisplay)` | 15 | Medium |
| `XMLPutEnum<CDXBondDisplay>::lookup(CDXBondDisplay)` | 52 | Complex |
| `XMLPut(XMLDataSink&, CDXBondDoublePosition)` | 15 | Medium |
| `XMLPutEnum<CDXBondDoublePosition>::lookup(CDXBondDoublePosition)` | 52 | Complex |
| `XMLPut(XMLDataSink&, CDXBondTopology)` | 15 | Medium |
| `XMLPutEnum<CDXBondTopology>::lookup(CDXBondTopology)` | 52 | Complex |
| `XMLPut(XMLDataSink&, CDXBondReactionParticipation)` | 15 | Medium |
| `XMLPutEnum<CDXBondReactionParticipation>::lookup(CDXBondReactionParticipation)` | 52 | Complex |
| `XMLPut(XMLDataSink&, CDXBondCIPType)` | 15 | Medium |
| `XMLPutEnum<CDXBondCIPType>::lookup(CDXBondCIPType)` | 52 | Complex |
| `XMLPutEnum<CDXBondOrder>::lookupTokens(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 73 | Complex |
| `XMLPutEnum<CDXBondDisplay>::lookup(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 47 | Complex |
| `XMLPutEnum<CDXBondDoublePosition>::lookup(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 47 | Complex |
| `XMLPutEnum<CDXBondTopology>::lookup(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 47 | Complex |
| `XMLPutEnum<CDXBondReactionParticipation>::lookup(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 47 | Complex |
| `XMLPutEnum<CDXBondCIPType>::lookup(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 47 | Complex |
| `void CDXMLPutAttribute<CDXBondOrder>(XMLDataSink&, unsigned short, CDXBondOrder const&)` | 64 | Complex |
| `void CDXMLPutAttribute<CDXBondDisplay>(XMLDataSink&, unsigned short, CDXBondDisplay const&)` | 64 | Complex |
| `void CDXMLPutAttribute<CDXBondDoublePosition>(XMLDataSink&, unsigned short, CDXBondDoublePosition const&)` | 64 | Complex |
| `void CDXMLPutAttribute<CDXBondTopology>(XMLDataSink&, unsigned short, CDXBondTopology const&)` | 64 | Complex |
| `void CDXMLPutAttribute<CDXBondReactionParticipation>(XMLDataSink&, unsigned short, CDXBondReactionParticipation const&)` | 64 | Complex |
| `void CDXMLPutAttribute<CDXBondCIPType>(XMLDataSink&, unsigned short, CDXBondCIPType const&)` | 64 | Complex |
| `XMLPutEnum<CDXBondOrder>::lookup(CDXBondOrder)` | 52 | Complex |
| `XMLPutEnum<CDXBondOrder>::lookup(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 47 | Complex |
| `XMLPutEnum<CDXBondOrder>::FindByToken::operator()(XMLPutEnum<CDXBondOrder>::Value const&) const` | 36 | Complex |
| `XMLPutEnum<CDXBondDisplay>::FindByToken::operator()(XMLPutEnum<CDXBondDisplay>::Value const&) const` | 36 | Complex |
| `XMLPutEnum<CDXBondDoublePosition>::FindByToken::operator()(XMLPutEnum<CDXBondDoublePosition>::Value const&) const` | 36 | Complex |
| `XMLPutEnum<CDXBondTopology>::FindByToken::operator()(XMLPutEnum<CDXBondTopology>::Value const&) const` | 36 | Complex |
| `XMLPutEnum<CDXBondReactionParticipation>::FindByToken::operator()(XMLPutEnum<CDXBondReactionParticipation>::Value const&) const` | 36 | Complex |
| `XMLPutEnum<CDXBondCIPType>::FindByToken::operator()(XMLPutEnum<CDXBondCIPType>::Value const&) const` | 36 | Complex |
| `void std::__1::__introsort<std::__1::_ClassicAlgPolicy, std::__1::__less<void, void>&, (anonymous namespace)::BondRank*, false>((anonymous namespace)::BondRank*, (anonymous namespace)::BondRank*, std::__1::__less<void, void>&, std::__1::iterator_traits<(anonymous namespace)::BondRank*>::difference_type, bool)` | 798 | Complex |
| `unsigned int std::__1::__sort3[abi:ue170006]<std::__1::_ClassicAlgPolicy, std::__1::__less<void, void>&, (anonymous namespace)::BondRank*>((anonymous namespace)::BondRank*, (anonymous namespace)::BondRank*, (anonymous namespace)::BondRank*, std::__1::__less<void, void>&)` | 127 | Complex |
| `bool std::__1::__insertion_sort_incomplete[abi:ue170006]<std::__1::_ClassicAlgPolicy, std::__1::__less<void, void>&, (anonymous namespace)::BondRank*>((anonymous namespace)::BondRank*, (anonymous namespace)::BondRank*, std::__1::__less<void, void>&)` | 154 | Complex |
| `void std::__1::__sort4[abi:ue170006]<std::__1::_ClassicAlgPolicy, std::__1::__less<void, void>&, (anonymous namespace)::BondRank*>((anonymous namespace)::BondRank*, (anonymous namespace)::BondRank*, (anonymous namespace)::BondRank*, (anonymous namespace)::BondRank*, std::__1::__less<void, void>&)` | 93 | Complex |
| `SanitizeXmlLine(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&)` | 110 | Complex |
| `SanitizeErrorLine(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&)` | 28 | Medium |
| `FormLine(bool, bool, void const*, void const*, void const*)` | 200 | Complex |
| `WriteOneMoleculeProperty(ccMolecule const*, ccMoleculeProperty*, ccMoleculeProperty*, std::__1::vector<MDLConnTabSGroup, std::__1::allocator<MDLConnTabSGroup>>&, std::__1::map<ccMoleculeProperty*, int, std::__1::less<ccMoleculeProperty*>, std::__1::allocator<std::__1::pair<ccMoleculeProperty* const, int>>>&, std::__1::map<int, int, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, int>>>&, ccCoordScaler_BondLength const&)` | 786 | Complex |
| `(anonymous namespace)::PopulateResult(ccMolecule const&, std::__1::pair<int, NucleicAcidBaseHydrogenBondAnalyzer::HBRole>&, std::__1::vector<AbasHitMapPerComponent, std::__1::allocator<AbasHitMapPerComponent>> const&, int, int, NucleicAcidBaseHydrogenBondAnalyzer::HBRole)` | 358 | Complex |
| `ns_Write(std::__1::basic_ostream<char, std::__1::char_traits<char>>&, BondOrderMap const&)` | 27 | Medium |
| `ns_Read(std::__1::basic_istream<char, std::__1::char_traits<char>>&, BondOrderMap&, bool)` | 45 | Complex |
| `ccLinesIntersect2D(ccPoint2D const&, ccPoint2D const&, ccPoint2D const&, ccPoint2D const&, ccPoint2D&, double&, double&)` | 39 | Complex |
| `ccPointToLine3D(ccPoint3D const&, ccLine<ccPoint3D, ccPoint3D> const&, ccPoint3D*)` | 28 | Medium |
| `ccPointToLine(ccPoint2D const&, ccPoint2D const&, ccPoint2D const&, ccPoint2D&, double&, double&)` | 32 | Medium |
| `void std::__1::__hash_table<std::__1::__hash_value_type<int, MDLConnTabBond const*>, std::__1::__unordered_map_hasher<int, std::__1::__hash_value_type<int, MDLConnTabBond const*>, std::__1::hash<int>, std::__1::equal_to<int>, true>, std::__1::__unordered_map_equal<int, std::__1::__hash_value_type<int, MDLConnTabBond const*>, std::__1::equal_to<int>, std::__1::hash<int>, true>, std::__1::allocator<std::__1::__hash_value_type<int, MDLConnTabBond const*>>>::__rehash<true>(unsigned long)` | 55 | Complex |
| `void std::__1::__hash_table<std::__1::__hash_value_type<int, MDLConnTabBond const*>, std::__1::__unordered_map_hasher<int, std::__1::__hash_value_type<int, MDLConnTabBond const*>, std::__1::hash<int>, std::__1::equal_to<int>, true>, std::__1::__unordered_map_equal<int, std::__1::__hash_value_type<int, MDLConnTabBond const*>, std::__1::equal_to<int>, std::__1::hash<int>, true>, std::__1::allocator<std::__1::__hash_value_type<int, MDLConnTabBond const*>>>::__do_rehash<true>(unsigned long)` | 86 | Complex |
| `(anonymous namespace)::ConvertChemicallySignificantAttachedData(CDXText const&, CDXChemicalProperty const&, std::__1::map<int, ccComponentAtom, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, ccComponentAtom>>> const&, std::__1::map<int, ccComponentBond, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, ccComponentBond>>> const&)` | 298 | Complex |
| `CdxToCcMolecule(CDXDocument const*, std::__1::multimap<int, ccComponentAtom, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, ccComponentAtom>>>*, std::__1::multimap<int, ccComponentBond, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, ccComponentBond>>>*, unsigned int, std::__1::vector<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::allocator<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>>*, ccErr**)` | 356 | Complex |
| `CcToCdx_BondType(CDXBond*, ccBondCode)` | 31 | Medium |
| `void std::__1::__tree<std::__1::__value_type<int, ccComponentBond>, std::__1::__map_value_compare<int, std::__1::__value_type<int, ccComponentBond>, std::__1::less<int>, true>, std::__1::allocator<std::__1::__value_type<int, ccComponentBond>>>::__assign_multi<std::__1::__tree_const_iterator<std::__1::__value_type<int, ccComponentBond>, std::__1::__tree_node<std::__1::__value_type<int, ccComponentBond>, void*>*, long>>(std::__1::__tree_const_iterator<std::__1::__value_type<int, ccComponentBond>, std::__1::__tree_node<std::__1::__value_type<int, ccComponentBond>, void*>*, long>, std::__1::__tree_const_iterator<std::__1::__value_type<int, ccComponentBond>, std::__1::__tree_node<std::__1::__value_type<int, ccComponentBond>, void*>*, long>)` | 89 | Complex |
| `void std::__1::multimap<int, ccComponentBond, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, ccComponentBond>>>::insert[abi:ue170006]<std::__1::__map_const_iterator<std::__1::__tree_const_iterator<std::__1::__value_type<int, ccComponentBond>, std::__1::__tree_node<std::__1::__value_type<int, ccComponentBond>, void*>*, long>>>(std::__1::__map_const_iterator<std::__1::__tree_const_iterator<std::__1::__value_type<int, ccComponentBond>, std::__1::__tree_node<std::__1::__value_type<int, ccComponentBond>, void*>*, long>>, std::__1::__map_const_iterator<std::__1::__tree_const_iterator<std::__1::__value_type<int, ccComponentBond>, std::__1::__tree_node<std::__1::__value_type<int, ccComponentBond>, void*>*, long>>)` | 32 | Medium |
| `(anonymous namespace)::CIFBondInfo::~CIFBondInfo()` | 24 | Medium |
| `(anonymous namespace)::CovalentBondPredictor::ConvertNonRingDelocalizedBonds(ccMolecule&) const` | 172 | Complex |
| `(anonymous namespace)::CovalentBondPredictor::RemoveStrayAromaticity(ccMolecule&) const` | 216 | Complex |
| `(anonymous namespace)::CovalentBondPredictor::RemoveStrayAtoms(ccMolecule&) const` | 79 | Complex |
| `(anonymous namespace)::CovalentBondPredictor::GetSumOfBondOrders(ccMolecule const&, int) const` | 83 | Complex |
| `(anonymous namespace)::CovalentBondPredictor::GetPreferredValence(ccMolecule const&, int) const` | 18 | Medium |
| `void std::__1::allocator_traits<std::__1::allocator<(anonymous namespace)::CIFBondInfo>>::destroy[abi:ue170006]<(anonymous namespace)::CIFBondInfo, void>(std::__1::allocator<(anonymous namespace)::CIFBondInfo>&, (anonymous namespace)::CIFBondInfo*)` | 25 | Medium |
| `void std::__1::allocator_traits<std::__1::allocator<(anonymous namespace)::CIFBondInfo>>::construct[abi:ue170006]<(anonymous namespace)::CIFBondInfo, (anonymous namespace)::CIFBondInfo const&, void>(std::__1::allocator<(anonymous namespace)::CIFBondInfo>&, (anonymous namespace)::CIFBondInfo*, (anonymous namespace)::CIFBondInfo const&)` | 76 | Complex |
| `SetPolarity(MDLSketchSGroupAtchData&, CDXNode const*, CDXNode const*, CDXBond const*, int&, CDXObject const*, bool, bool)` | 111 | Complex |
| `void std::__1::allocator<std::__1::__list_node<Avoid::LineSegment, void*>>::construct[abi:ue170006]<Avoid::LineSegment, Avoid::LineSegment const&>(Avoid::LineSegment*, Avoid::LineSegment const&)` | 27 | Medium |
| `_SetBondProperties` | 390 | Complex |
| `_SetAtomAndBondProperties` | 371 | Complex |
| `_CreateNeighListFromLinearCT` | 131 | Complex |
| `_RemoveInpAtBond` | 312 | Complex |
| `_DisconnectInpAtBond` | 60 | Complex |
| `_bCanAtomHaveAStereoBond` | 33 | Complex |
| `_FixUnkn0DStereoBonds` | 31 | Medium |
| `_ReconcileAllCmlBondParities` | 52 | Complex |
| `_ReconcileCmlIncidentBondParities` | 202 | Complex |
| `_InChILine2Data` | 4299 | Complex |
| `_AddLinkedBond` | 94 | Complex |
| `_SetStereoBondTypeFor0DParity` | 98 | Complex |
| `_SetStereoBondTypesFrom0DStereo` | 178 | Complex |
| `_IncrementZeroOrderBondsToHeteroat` | 432 | Complex |
| `_EliminateNitrogen5Val3Bonds` | 421 | Complex |
| `_MoveMobileHToAvoidFixedBonds` | 91 | Complex |
| `_LoadLine` | 71 | Complex |
| `_ForbidNintrogenPlus2BondsInSmallRings` | 77 | Complex |
| `_MakeSingleBondsMetal2ChargedHeteroat` | 255 | Complex |
| `_SaltBondsToCoordBonds` | 527 | Complex |
| `_HalfStereoBondParity` | 92 | Complex |
| `_CheckNextSymmNeighborsAndBonds` | 133 | Complex |
| `_RemoveCalculatedNonStereoBondParities` | 462 | Complex |
| `_SetTautomericBonds` | 47 | Complex |
| `_MarkRingSystemsInp` | 251 | Complex |
| `_Ring2Chain` | 358 | Complex |
| `_OAD_PolymerUnit_OrderBondAtomsAndBondsThemselves` | 77 | Complex |
| `_UnMarkRingSystemsInp` | 11 | Medium |
| `_OrigAtData_RemoveBond` | 57 | Complex |
| `_OrigAtData_AddSingleStereolessBond` | 4 | Trivial |
| `_OrigAtData_IncreaseBondOrder` | 79 | Complex |
| `_OrigAtData_RemoveHalfBond` | 78 | Complex |
| `_OrigAtData_AddBond` | 77 | Complex |
| `_OrigAtData_DecreaseBondOrder` | 71 | Complex |
| `_OAD_CollectFragmentBondsAndAtoms` | 102 | Complex |
| `_OAD_CollectBackboneBonds` | 68 | Complex |
| `_OAD_PolymerUnit_DelistIntraRingBackboneBonds` | 59 | Complex |
| `_OAD_PolymerUnit_DelistHighOrderBackboneBonds` | 94 | Complex |
| `_OAD_Polymer_FindRingSystems` | 105 | Complex |
| `_OAD_PolymerUnit_SortBackboneBondsAndSetSeniors` | 63 | Complex |
| `_OAD_PolymerUnit_SortBackboneBonds` | 44 | Complex |
| `_OAD_Polymer_CompareBackboneBondsSeniority` | 68 | Complex |
| `_Inp_Atom_GetBondType` | 24 | Medium |
| `_nGet14TautIn7MembAltRing` | 36 | Complex |
| `_DFS_FindTautInARing` | 174 | Complex |
| `_Check7MembTautRing` | 277 | Complex |
| `_nGet14TautIn5MembAltRing` | 36 | Complex |
| `_nGet12TautIn5MembAltRing` | 36 | Complex |
| `_Check5MembTautRing` | 216 | Complex |
| `_nGet15TautIn6MembAltRing` | 36 | Complex |
| `_Check6MembTautRing` | 333 | Complex |
| `_AddBondsPos` | 81 | Complex |
| `_bIsUnsatCarbonInASmallRing` | 79 | Complex |
| `_Copy2StereoBondOrAllene` | 140 | Complex |
| `_CopyLinearCTStereoToINChIStereo` | 172 | Complex |
| `_CompareLinCtStereoDoubleToValues` | 18 | Medium |
| `_BondFlowMaxcapMinorder` | 117 | Complex |
| `_IncrZeroBondsAndClearEndpts` | 31 | Medium |
| `_IncrZeroBonds` | 30 | Medium |
| `_GetDeltaChargeFromVF` | 112 | Complex |
| `_RemoveForbiddenBondFlowBits` | 12 | Medium |
| `_GetMinRingSize` | 99 | Complex |
| `_nBondsValToMetal` | 35 | Complex |
| `_nNoMetalNumBonds` | 124 | Complex |
| `_nNoMetalBondsValence` | 117 | Complex |
| `_MolfileV3000ReadCTABBeginAndCountsLine` | 141 | Complex |
| `_MolfileV3000ReadBondsBlock` | 423 | Complex |
| `_MolfileV3000ReadHapticBond` | 121 | Complex |
| `_ReadCommandLineParms` | 888 | Complex |
| `_HelpCommandLineParms` | 275 | Complex |
| `_WriteOrigBonds` | 543 | Complex |
| `_str_LineEnd` | 48 | Complex |
| `_bIsSameBond` | 8 | Medium |
| `_SetAtomBondType` | 143 | Complex |
| `_SetBondsFromBnStructFlow` | 235 | Complex |
| `_nBondsValenceInpAt` | 39 | Complex |
| `_BnsAdjustFlowBondsRad` | 134 | Complex |
| `_BnsTestAndMarkAltBonds` | 229 | Complex |
| `_bSetFlowToCheckOneBond` | 382 | Complex |
| `_bRestoreFlowAfterCheckOneBond` | 47 | Complex |
| `_bSetBondsAfterCheckOneBond` | 161 | Complex |
| `_MarkRingSystemsAltBns` | 231 | Complex |
| `_FillIsotopicAtLinearCT` | 103 | Complex |
| `_FillTautLinearCT2` | 210 | Complex |
| `_UpdateFullLinearCT` | 240 | Complex |
| `_OrigAtData_WriteToSDfileBondsBlock` | 95 | Complex |
| `_OrigAtData_WriteToSDfileAdditionalLines` | 435 | Complex |
| `_SetHalfStereoBondIllDefPariy` | 21 | Medium |
| `_RemoveHalfStereoBond` | 47 | Complex |
| `_SetOneStereoBondIllDefParity` | 49 | Complex |
| `_RemoveOneStereoBond` | 39 | Complex |
| `_SetKnownStereoBondParities` | 480 | Complex |
| `_MarkKnownEqualStereoBondParities` | 308 | Complex |
| `_RemoveKnownNonStereoBondParities` | 180 | Complex |
| `_GetStereoBondParity` | 107 | Complex |
| `_XML_GetCurrentLineNumber` | 17 | Medium |
| `_normalizeLines` | 22 | Medium |

## 2. 核心函数汇编

### `GetAnglesForRingBySize(ccRingInfo const&, int, double, ccSet const&, bool, cs::CW_Sense, std::__1::vector<SDGMacrocycle, std::__1::allocator<SDGMacrocycle>>&)`

- **符号原名**：`__ZL22GetAnglesForRingBySizeRK10ccRingInfoidRK5ccSetbN2cs8CW_SenseERNSt3__16vectorI13SDGMacrocycleNS7_9allocatorIS9_EEEE` (7409 行)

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

### `_InChILine2Data`

- **符号原名**：`_InChILine2Data` (4299 行)

```asm
00000000007c2eac	stp	x28, x27, [sp, #-0x60]!
00000000007c2eb0	stp	x26, x25, [sp, #0x10]
00000000007c2eb4	stp	x24, x23, [sp, #0x20]
00000000007c2eb8	stp	x22, x21, [sp, #0x30]
00000000007c2ebc	stp	x20, x19, [sp, #0x40]
00000000007c2ec0	stp	x29, x30, [sp, #0x50]
00000000007c2ec4	add	x29, sp, #0x50
00000000007c2ec8	sub	sp, sp, #0x420
00000000007c2ecc	str	x7, [sp, #0x98]
00000000007c2ed0	str	x6, [sp, #0x130]
00000000007c2ed4	stp	x4, x5, [sp, #0xe0]
00000000007c2ed8	mov	x19, x2
00000000007c2edc	mov	x25, x1
00000000007c2ee0	mov	x27, x0
00000000007c2ee4	ldr	x8, [x29, #0x40]
00000000007c2ee8	str	x8, [sp, #0x120]
00000000007c2eec	ldr	x8, [x29, #0x38]
00000000007c2ef0	str	x8, [sp, #0x118]
00000000007c2ef4	ldr	x8, [x29, #0x30]
00000000007c2ef8	str	x8, [sp, #0x128]
00000000007c2efc	ldr	w8, [x29, #0x1c]
00000000007c2f00	str	w8, [sp, #0x114]
00000000007c2f04	ldr	w8, [x29, #0x18]
00000000007c2f08	str	w8, [sp, #0x13c]
00000000007c2f0c	ldr	x23, [x29, #0x10]
00000000007c2f10	ldr	x8, [x29, #0x28]
00000000007c2f14	str	x8, [sp, #0x148]
00000000007c2f18	ldr	x8, [x29, #0x20]
00000000007c2f1c	adrp	x9, 482 ; 0x9a4000
00000000007c2f20	ldr	x9, [x9, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000007c2f24	ldr	x9, [x9]
00000000007c2f28	stur	x9, [x29, #-0x68]
00000000007c2f2c	str	wzr, [sp, #0x158]
00000000007c2f30	tst	x8, #0x400
00000000007c2f34	mov	w9, #0x3
00000000007c2f38	csinc	w9, w9, wzr, ne
00000000007c2f3c	and	x10, x8, #0x600
00000000007c2f40	str	x10, [sp, #0x140]
00000000007c2f44	tst	x8, #0x200
00000000007c2f48	mov	w8, #0x2
00000000007c2f4c	csel	w28, w9, w8, eq
00000000007c2f50	movi.2d	v0, #0000000000000000
00000000007c2f54	stp	q0, q0, [sp, #0x1a0]
00000000007c2f58	mov	w8, #0x5c
00000000007c2f5c	strh	w8, [sp, #0x19c]
00000000007c2f60	mov	w8, #0xa2f
00000000007c2f64	movk	w8, #0x90d, lsl #16
00000000007c2f68	str	w8, [sp, #0x198]
00000000007c2f6c	str	wzr, [sp, #0x188]
00000000007c2f70	adrp	x20, 343 ; 0x919000
00000000007c2f74	add	x20, x20, #0x113 ; literal pool for: "Structure"
00000000007c2f78	mov	w21, #0x1
00000000007c2f7c	str	wzr, [sp, #0x190]
00000000007c2f80	mov	w24, #0x2601
00000000007c2f84	str	x3, [sp, #0xa0]
00000000007c2f88	str	wzr, [x3]
00000000007c2f8c	mov	x22, x1
00000000007c2f90	str	x0, [sp, #0x150]
00000000007c2f94	ldr	w8, [x25, #0x8]
00000000007c2f98	cbz	w8, 0x7c2fa4
00000000007c2f9c	ldr	w26, [x25, #0x10]
00000000007c2fa0	b	0x7c2fb8
00000000007c2fa4	add	x2, sp, #0x198
00000000007c2fa8	mov	x0, x27
00000000007c2fac	mov	x1, x25
00000000007c2fb0	bl	_nGetInChISegment
00000000007c2fb4	mov	x26, x0
00000000007c2fb8	ldr	x27, [x25]
00000000007c2fbc	cmp	x27, #0x0
00000000007c2fc0	ccmp	w26, #0x0, #0x0, ne
00000000007c2fc4	b.eq	0x7c2fe4
00000000007c2fc8	cbz	x27, 0x7c30bc
00000000007c2fcc	ldr	w25, [x25, #0x8]
00000000007c2fd0	cbz	w25, 0x7c300c
00000000007c2fd4	cmp	w26, #0x2f
00000000007c2fd8	b.eq	0x7c2fec
00000000007c2fdc	cbz	w26, 0x7c2fec
00000000007c2fe0	b	0x7c300c
00000000007c2fe4	ldr	w25, [x25, #0x8]
00000000007c2fe8	cbz	w25, 0x7c3004
00000000007c2fec	mov	x0, x27
00000000007c2ff0	adrp	x1, 401 ; 0x953000
00000000007c2ff4	add	x1, x1, #0xb98 ; literal pool for: "InChI=1"
00000000007c2ff8	bl	0x889bf8 ; symbol stub for: _strstr
00000000007c2ffc	cbz	x0, 0x7c300c
00000000007c3000	b	0x7c309c
00000000007c3004	ldrb	w8, [x27]
00000000007c3008	cbz	w8, 0x7c5124
00000000007c300c	mov	x0, x27
00000000007c3010	mov	x1, x20
00000000007c3014	bl	0x889bf8 ; symbol stub for: _strstr
00000000007c3018	cmp	x27, x0
00000000007c301c	b.eq	0x7c3054
00000000007c3020	mov	x25, x22
00000000007c3024	ldr	x27, [sp, #0x150]
00000000007c3028	cmp	w26, #0xd
00000000007c302c	b.hi	0x7c303c
00000000007c3030	lsl	w8, w21, w26
00000000007c3034	tst	w8, w24
00000000007c3038	b.ne	0x7c304c
00000000007c303c	mov	x0, x27
00000000007c3040	bl	_getInChIChar
00000000007c3044	mov	x26, x0
00000000007c3048	b	0x7c3028
00000000007c304c	str	wzr, [x25, #0x8]
00000000007c3050	b	0x7c2f94
00000000007c3054	ldr	x0, [x19]
00000000007c3058	mov	x25, x22
00000000007c305c	cbz	x0, 0x7c3068
00000000007c3060	bl	0x889574 ; symbol stub for: _free
00000000007c3064	ldr	x27, [x25]
00000000007c3068	str	x27, [x19]
00000000007c306c	stp	xzr, xzr, [x25]
00000000007c3070	str	xzr, [x25, #0x10]
00000000007c3074	ldr	x27, [sp, #0x150]
00000000007c3078	cmp	w26, #0xd
00000000007c307c	b.hi	0x7c308c
00000000007c3080	lsl	w8, w21, w26
00000000007c3084	tst	w8, w24
00000000007c3088	b.ne	0x7c2f94
00000000007c308c	mov	x0, x27
00000000007c3090	bl	_getInChIChar
00000000007c3094	mov	x26, x0
00000000007c3098	b	0x7c3078
00000000007c309c	cmp	w25, #0x8
00000000007c30a0	mov	x25, x22
00000000007c30a4	b.ne	0x7c30bc
00000000007c30a8	ldrb	w8, [x27, #0x7]
00000000007c30ac	cmp	w8, #0x53
00000000007c30b0	b.ne	0x7c30bc
00000000007c30b4	mov	w9, #0x1
00000000007c30b8	b	0x7c30c0
00000000007c30bc	mov	w9, #0x0
00000000007c30c0	ldr	x24, [sp, #0xe8]
00000000007c30c4	mov	w22, #0x0
00000000007c30c8	mov	x8, #0x0
00000000007c30cc	ldr	x10, [sp, #0x148]
00000000007c30d0	str	w9, [x10]
00000000007c30d4	add	x9, sp, #0x1c8
00000000007c30d8	add	x9, x9, #0x2
00000000007c30dc	str	x9, [sp, #0x108]
00000000007c30e0	mov	w9, #0x1
00000000007c30e4	str	x9, [sp, #0x148]
00000000007c30e8	adrp	x20, 426 ; 0x96d000
00000000007c30ec	add	x20, x20, #0xbfc
00000000007c30f0	mov	w27, #0x1
00000000007c30f4	mov	x21, x8
00000000007c30f8	cbz	w27, 0x7c3124
00000000007c30fc	cmp	w26, #0x2f
00000000007c3100	b.ne	0x7c5040
00000000007c3104	add	x2, sp, #0x198
00000000007c3108	ldr	x0, [sp, #0x150]
00000000007c310c	mov	x1, x25
00000000007c3110	bl	_nGetInChISegment
00000000007c3114	tbnz	w0, #0x1f, 0x7c5164
00000000007c3118	mov	x26, x0
00000000007c311c	ldr	w8, [x25, #0x8]
00000000007c3120	cbz	w8, 0x7c5174
00000000007c3124	cmp	w22, #0x24
00000000007c3128	b.hi	0x7c38ac
00000000007c312c	mov	w8, w22
00000000007c3130	adr	x9, #24
00000000007c3134	ldrh	w10, [x20, x8, lsl #1]
00000000007c3138	add	x9, x9, x10, lsl #2
00000000007c313c	mov	x8, x21
00000000007c3140	mov	x19, x22
00000000007c3144	br	x9
00000000007c3148	str	wzr, [sp, #0x188]
00000000007c314c	ldr	x0, [x25]
00000000007c3150	add	x2, x24, x21, lsl #4
00000000007c3154	ldr	x8, [sp, #0x130]
00000000007c3158	add	x3, x8, x21, lsl #3
00000000007c315c	mov	w8, #0x1
00000000007c3160	str	x8, [sp, #0x148]
00000000007c3164	add	x4, sp, #0x188
00000000007c3168	mov	w1, #0x1
00000000007c316c	bl	_ParseSegmentFormula
00000000007c3170	mov	x27, x0
00000000007c3174	mov	w19, #0x0
00000000007c3178	mov	x8, x21
00000000007c317c	mov	w22, #0x1
00000000007c3180	tbz	w26, #0x1f, 0x7c4e24
00000000007c3184	b	0x7c5110
00000000007c3188	ldr	x20, [x25]
00000000007c318c	ldrb	w8, [x20]
00000000007c3190	cmp	w8, #0x68
00000000007c3194	b.ne	0x7c3800
00000000007c3198	ldr	x8, [sp, #0x148]
00000000007c319c	cmp	w8, #0x1
00000000007c31a0	b.ne	0x7c39ac
00000000007c31a4	add	x19, x20, #0x1
00000000007c31a8	mov	x0, x19
00000000007c31ac	mov	w1, #0x3b
00000000007c31b0	bl	0x889b50 ; symbol stub for: _strchr
00000000007c31b4	cbz	x0, 0x7c46d4
00000000007c31b8	mov	w27, #-0x2
00000000007c31bc	b	0x7c4f08
00000000007c31c0	ldr	x0, [x25]
00000000007c31c4	add	x2, x24, x21, lsl #4
00000000007c31c8	ldr	x8, [sp, #0x130]
00000000007c31cc	add	x3, x8, x21, lsl #3
00000000007c31d0	mov	w19, #0xc
00000000007c31d4	add	x5, sp, #0x190
00000000007c31d8	ldr	x1, [sp, #0x148]
00000000007c31dc	mov	w4, #0xc
00000000007c31e0	bl	_ParseSegmentSp2
00000000007c31e4	mov	x27, x0
00000000007c31e8	mov	w22, #0xd
00000000007c31ec	b	0x7c4e1c
00000000007c31f0	ldr	x0, [x25]
00000000007c31f4	add	x2, x24, x21, lsl #4
00000000007c31f8	ldr	x8, [sp, #0x130]
00000000007c31fc	add	x3, x8, x21, lsl #3
00000000007c3200	add	x4, sp, #0x190
00000000007c3204	ldr	x1, [sp, #0x148]
00000000007c3208	bl	_ParseSegmentMobileH
00000000007c320c	mov	x27, x0
00000000007c3210	mov	w19, #0x12
00000000007c3214	mov	w22, #0x13
00000000007c3218	b	0x7c4e1c
00000000007c321c	ldr	x0, [x25]
00000000007c3220	add	x2, x24, x21, lsl #4
00000000007c3224	ldr	x8, [sp, #0x130]
00000000007c3228	add	x3, x8, x21, lsl #3
00000000007c322c	mov	w19, #0x15
00000000007c3230	add	x5, sp, #0x190
00000000007c3234	ldr	x1, [sp, #0x148]
00000000007c3238	mov	w4, #0x15
00000000007c323c	bl	_ParseSegmentSp3
00000000007c3240	mov	x27, x0
00000000007c3244	mov	w22, #0x16
00000000007c3248	b	0x7c4e1c
00000000007c324c	ldr	x0, [x25]
00000000007c3250	add	x2, x24, x21, lsl #4
00000000007c3254	ldr	x8, [sp, #0x130]
00000000007c3258	add	x3, x8, x21, lsl #3
00000000007c325c	mov	w19, #0x16
00000000007c3260	ldr	x1, [sp, #0x148]
00000000007c3264	mov	w4, #0x16
00000000007c3268	bl	_ParseSegmentSp3m
00000000007c326c	mov	x27, x0
00000000007c3270	mov	w22, #0x17
00000000007c3274	b	0x7c4e1c
00000000007c3278	ldr	x0, [x25]
00000000007c327c	add	x2, x24, x21, lsl #4
00000000007c3280	add	x3, x23, x21, lsl #4
00000000007c3284	ldr	x8, [sp, #0x130]
00000000007c3288	add	x4, x8, x21, lsl #3
00000000007c328c	mov	w19, #0x17
00000000007c3290	ldr	x1, [sp, #0x148]
```

### `SetBondStereoCisTrans(StereoObj const&, LigandNode*, ccStereoCIP const&, bool, bool)`

- **符号原名**：`__ZL21SetBondStereoCisTransRK9StereoObjP10LigandNodeRK11ccStereoCIPbb` (1712 行)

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

### `__GLOBAL__sub_I_BondDrawerBridged.cpp`

- **符号原名**：`__GLOBAL__sub_I_BondDrawerBridged.cpp` (1330 行)

```asm
00000000002c6cc8	stp	x29, x30, [sp, #-0x10]!
00000000002c6ccc	mov	x29, sp
00000000002c6cd0	adrp	x0, 1034 ; 0x6d0000
00000000002c6cd4	add	x0, x0, #0xd08
00000000002c6cd8	mov	w1, #0x0
00000000002c6cdc	mov	w2, #0x0
00000000002c6ce0	mov	w3, #0x0
00000000002c6ce4	bl	0x5744bc ; symbol stub for: __ZN5Avoid6VertIDC1Ejtt
00000000002c6ce8	adrp	x8, 947 ; 0x679000
00000000002c6cec	ldr	x8, [x8, #0x6c0] ; literal pool symbol address: __ZN5Avoid6VertID18PROP_OrthShapeEdgeE
00000000002c6cf0	ldrh	w3, [x8]
00000000002c6cf4	adrp	x0, 1034 ; 0x6d0000
00000000002c6cf8	add	x0, x0, #0xd10
00000000002c6cfc	mov	w1, #0x0
00000000002c6d00	mov	w2, #0x0
00000000002c6d04	bl	0x5744bc ; symbol stub for: __ZN5Avoid6VertIDC1Ejtt
00000000002c6d08	ldp	x29, x30, [sp], #0x10
00000000002c6d0c	ret
+[CDToolbarManager sharedInstance]:
00000000002c6d10	stp	x29, x30, [sp, #-0x10]!
00000000002c6d14	mov	x29, sp
00000000002c6d18	adrp	x8, 1034 ; 0x6d0000
00000000002c6d1c	ldr	x8, [x8, #0xd28]
00000000002c6d20	cmn	x8, #0x1
00000000002c6d24	b.ne	0x2c6d38
00000000002c6d28	adrp	x8, 1034 ; 0x6d0000
00000000002c6d2c	ldr	x0, [x8, #0xd20]
00000000002c6d30	ldp	x29, x30, [sp], #0x10
00000000002c6d34	b	0x575ff8 ; symbol stub for: _objc_retainAutoreleaseReturnValue
00000000002c6d38	adrp	x0, 1034 ; 0x6d0000
00000000002c6d3c	add	x0, x0, #0xd28
00000000002c6d40	adrp	x1, 981 ; 0x69b000
00000000002c6d44	add	x1, x1, #0x878
00000000002c6d48	bl	0x575c08 ; symbol stub for: _dispatch_once
00000000002c6d4c	b	0x2c6d28
___34+[CDToolbarManager sharedInstance]_block_invoke:
00000000002c6d50	stp	x29, x30, [sp, #-0x10]!
00000000002c6d54	mov	x29, sp
00000000002c6d58	adrp	x8, 1026 ; 0x6c8000
00000000002c6d5c	ldr	x0, [x8, #0x748] ; Objc class ref: bad class ref
00000000002c6d60	bl	0x575ee4 ; symbol stub for: _objc_alloc_init
00000000002c6d64	adrp	x9, 1034 ; 0x6d0000
00000000002c6d68	ldr	x8, [x9, #0xd20]
00000000002c6d6c	str	x0, [x9, #0xd20]
00000000002c6d70	mov	x0, x8
00000000002c6d74	ldp	x29, x30, [sp], #0x10
00000000002c6d78	b	0x575fd4 ; symbol stub for: _objc_release
-[CDToolbarManager buildToolbars]:
00000000002c6d7c	sub	sp, sp, #0x30
00000000002c6d80	stp	x20, x19, [sp, #0x10]
00000000002c6d84	stp	x29, x30, [sp, #0x20]
00000000002c6d88	add	x29, sp, #0x20
00000000002c6d8c	mov	x19, x0
00000000002c6d90	adrp	x8, 1026 ; 0x6c8000
00000000002c6d94	ldr	x0, [x8, #0x788] ; Objc class ref: bad class ref
00000000002c6d98	bl	_objc_msgSend$array
00000000002c6d9c	mov	x29, x29
00000000002c6da0	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000002c6da4	ldr	x8, [x19, #0x8]
00000000002c6da8	str	x0, [x19, #0x8]
00000000002c6dac	mov	x0, x8
00000000002c6db0	bl	0x575fd4 ; symbol stub for: _objc_release
00000000002c6db4	mov	x20, sp
00000000002c6db8	mov	x8, sp
00000000002c6dbc	bl	__ZN14ToolbarContext7Context18SGetCurrentContextEv
00000000002c6dc0	mov	x2, sp
00000000002c6dc4	mov	x0, x19
00000000002c6dc8	bl	"_objc_msgSend$buildXMLToolbars:"
00000000002c6dcc	add	x0, x20, #0x8
00000000002c6dd0	bl	__ZN5boost6detail12shared_countD2Ev
00000000002c6dd4	adrp	x8, 1026 ; 0x6c8000
00000000002c6dd8	ldr	x0, [x8, #0x970] ; Objc class ref: bad class ref
00000000002c6ddc	bl	_objc_msgSend$defaultCenter
00000000002c6de0	mov	x29, x29
00000000002c6de4	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000002c6de8	mov	x20, x0
00000000002c6dec	adrp	x2, 1005 ; 0x6b3000
00000000002c6df0	add	x2, x2, #0x678 ; Objc cfstring ref: @"bad cfstring ref"
00000000002c6df4	mov	x3, x19
00000000002c6df8	bl	"_objc_msgSend$postNotificationName:object:"
00000000002c6dfc	mov	x0, x20
00000000002c6e00	bl	0x575fd4 ; symbol stub for: _objc_release
00000000002c6e04	mov	x0, x19
00000000002c6e08	bl	_objc_msgSend$sortToolbars
00000000002c6e0c	mov	x0, x19
00000000002c6e10	bl	_objc_msgSend$restorePrefs
00000000002c6e14	ldp	x29, x30, [sp, #0x20]
00000000002c6e18	ldp	x20, x19, [sp, #0x10]
00000000002c6e1c	add	sp, sp, #0x30
00000000002c6e20	ret
00000000002c6e24	mov	x19, x0
00000000002c6e28	mov	x0, x20
00000000002c6e2c	bl	0x575fd4 ; symbol stub for: _objc_release
00000000002c6e30	b	0x2c6e40
00000000002c6e34	mov	x19, x0
00000000002c6e38	add	x0, x20, #0x8
00000000002c6e3c	bl	__ZN5boost6detail12shared_countD2Ev
00000000002c6e40	mov	x0, x19
00000000002c6e44	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
-[CDToolbarManager buildXMLToolbars:]:
00000000002c6e48	sub	sp, sp, #0x80
00000000002c6e4c	stp	x28, x27, [sp, #0x20]
00000000002c6e50	stp	x26, x25, [sp, #0x30]
00000000002c6e54	stp	x24, x23, [sp, #0x40]
00000000002c6e58	stp	x22, x21, [sp, #0x50]
00000000002c6e5c	stp	x20, x19, [sp, #0x60]
00000000002c6e60	stp	x29, x30, [sp, #0x70]
00000000002c6e64	add	x29, sp, #0x70
00000000002c6e68	ldr	x8, [x2]
00000000002c6e6c	ldp	x24, x25, [x8, #0x40]
00000000002c6e70	cmp	x24, x25
00000000002c6e74	b.eq	0x2c6f0c
00000000002c6e78	mov	x21, x0
00000000002c6e7c	add	x8, sp, #0x10
00000000002c6e80	add	x19, x8, #0x8
00000000002c6e84	mov	x8, sp
00000000002c6e88	add	x20, x8, #0x8
00000000002c6e8c	adrp	x26, 1026 ; 0x6c8000
00000000002c6e90	mov	w27, #0x1
00000000002c6e94	ldr	x8, [x24]
00000000002c6e98	str	x8, [sp, #0x10]
00000000002c6e9c	ldr	x8, [x24, #0x8]
00000000002c6ea0	str	x8, [sp, #0x18]
00000000002c6ea4	cbz	x8, 0x2c6eb0
00000000002c6ea8	add	x8, x8, #0x8
00000000002c6eac	ldadd	w27, w8, [x8]
00000000002c6eb0	ldr	x22, [x21, #0x8]
00000000002c6eb4	ldr	x0, [x26, #0xb10]
00000000002c6eb8	bl	0x575ed8 ; symbol stub for: _objc_alloc
00000000002c6ebc	ldp	x9, x8, [sp, #0x10]
00000000002c6ec0	stp	x9, x8, [sp]
00000000002c6ec4	cbz	x8, 0x2c6ed0
00000000002c6ec8	add	x8, x8, #0x8
00000000002c6ecc	ldadd	w27, w8, [x8]
00000000002c6ed0	mov	x2, sp
00000000002c6ed4	bl	"_objc_msgSend$initWithModel:"
00000000002c6ed8	mov	x23, x0
00000000002c6edc	mov	x0, x22
00000000002c6ee0	mov	x2, x23
00000000002c6ee4	bl	"_objc_msgSend$addObject:"
00000000002c6ee8	mov	x0, x23
00000000002c6eec	bl	0x575fd4 ; symbol stub for: _objc_release
00000000002c6ef0	mov	x0, x20
00000000002c6ef4	bl	__ZN5boost6detail12shared_countD2Ev
00000000002c6ef8	mov	x0, x19
00000000002c6efc	bl	__ZN5boost6detail12shared_countD2Ev
00000000002c6f00	add	x24, x24, #0x10
00000000002c6f04	cmp	x24, x25
00000000002c6f08	b.ne	0x2c6e94
00000000002c6f0c	ldp	x29, x30, [sp, #0x70]
00000000002c6f10	ldp	x20, x19, [sp, #0x60]
00000000002c6f14	ldp	x22, x21, [sp, #0x50]
00000000002c6f18	ldp	x24, x23, [sp, #0x40]
00000000002c6f1c	ldp	x26, x25, [sp, #0x30]
00000000002c6f20	ldp	x28, x27, [sp, #0x20]
00000000002c6f24	add	sp, sp, #0x80
00000000002c6f28	ret
00000000002c6f2c	mov	x21, x0
00000000002c6f30	mov	x0, x23
00000000002c6f34	bl	0x575fd4 ; symbol stub for: _objc_release
00000000002c6f38	b	0x2c6f40
00000000002c6f3c	mov	x21, x0
00000000002c6f40	mov	x0, x20
00000000002c6f44	bl	__ZN5boost6detail12shared_countD2Ev
00000000002c6f48	b	0x2c6f50
00000000002c6f4c	mov	x21, x0
00000000002c6f50	mov	x0, x19
00000000002c6f54	bl	__ZN5boost6detail12shared_countD2Ev
00000000002c6f58	mov	x0, x21
00000000002c6f5c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
-[CDToolbarManager addToolbar:]:
00000000002c6f60	ldr	x0, [x0, #0x8]
00000000002c6f64	b	"_objc_msgSend$addObject:"
-[CDToolbarManager showHideToolbarForCommand:visible:]:
00000000002c6f68	stp	x20, x19, [sp, #-0x20]!
00000000002c6f6c	stp	x29, x30, [sp, #0x10]
00000000002c6f70	add	x29, sp, #0x10
00000000002c6f74	mov	x20, x3
00000000002c6f78	bl	"_objc_msgSend$toolbarControllerForCommand:"
00000000002c6f7c	mov	x29, x29
00000000002c6f80	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000002c6f84	mov	x19, x0
00000000002c6f88	mov	x2, x20
00000000002c6f8c	bl	"_objc_msgSend$setVisible:"
00000000002c6f90	mov	x0, x19
00000000002c6f94	ldp	x29, x30, [sp, #0x10]
00000000002c6f98	ldp	x20, x19, [sp], #0x20
00000000002c6f9c	b	0x575fd4 ; symbol stub for: _objc_release
00000000002c6fa0	mov	x20, x0
00000000002c6fa4	mov	x0, x19
00000000002c6fa8	bl	0x575fd4 ; symbol stub for: _objc_release
00000000002c6fac	mov	x0, x20
00000000002c6fb0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
-[CDToolbarManager toolbarVisibleForCommand:]:
00000000002c6fb4	stp	x20, x19, [sp, #-0x20]!
00000000002c6fb8	stp	x29, x30, [sp, #0x10]
00000000002c6fbc	add	x29, sp, #0x10
00000000002c6fc0	bl	"_objc_msgSend$toolbarControllerForCommand:"
00000000002c6fc4	mov	x29, x29
00000000002c6fc8	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000002c6fcc	mov	x19, x0
00000000002c6fd0	bl	_objc_msgSend$isVisible
00000000002c6fd4	mov	x20, x0
00000000002c6fd8	mov	x0, x19
00000000002c6fdc	bl	0x575fd4 ; symbol stub for: _objc_release
00000000002c6fe0	mov	x0, x20
00000000002c6fe4	ldp	x29, x30, [sp, #0x10]
00000000002c6fe8	ldp	x20, x19, [sp], #0x20
00000000002c6fec	ret
00000000002c6ff0	mov	x20, x0
00000000002c6ff4	mov	x0, x19
00000000002c6ff8	bl	0x575fd4 ; symbol stub for: _objc_release
00000000002c6ffc	mov	x0, x20
00000000002c7000	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
-[CDToolbarManager hideAllToolbars]:
00000000002c7004	sub	sp, sp, #0x110
00000000002c7008	stp	x28, x27, [sp, #0xd0]
00000000002c700c	stp	x22, x21, [sp, #0xe0]
00000000002c7010	stp	x20, x19, [sp, #0xf0]
00000000002c7014	stp	x29, x30, [sp, #0x100]
00000000002c7018	add	x29, sp, #0x100
00000000002c701c	adrp	x8, 947 ; 0x67a000
00000000002c7020	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
00000000002c7024	ldr	x8, [x8]
00000000002c7028	stur	x8, [x29, #-0x38]
00000000002c702c	movi.2d	v0, #0000000000000000
00000000002c7030	stp	q0, q0, [sp]
00000000002c7034	stp	q0, q0, [sp, #0x20]
00000000002c7038	ldr	x0, [x0, #0x8]
00000000002c703c	bl	0x575fe0 ; symbol stub for: _objc_retain
00000000002c7040	mov	x19, x0
00000000002c7044	mov	x2, sp
00000000002c7048	add	x3, sp, #0x48
00000000002c704c	mov	w4, #0x10
00000000002c7050	bl	"_objc_msgSend$countByEnumeratingWithState:objects:count:"
00000000002c7054	mov	x20, x0
00000000002c7058	cbz	x0, 0x2c70b8
00000000002c705c	ldr	x8, [sp, #0x10]
00000000002c7060	ldr	x21, [x8]
00000000002c7064	mov	x22, #0x0
00000000002c7068	ldr	x8, [sp, #0x10]
00000000002c706c	ldr	x8, [x8]
00000000002c7070	cmp	x8, x21
00000000002c7074	b.eq	0x2c7080
00000000002c7078	mov	x0, x19
00000000002c707c	bl	0x575f5c ; symbol stub for: _objc_enumerationMutation
00000000002c7080	ldr	x8, [sp, #0x8]
00000000002c7084	ldr	x0, [x8, x22, lsl #3]
00000000002c7088	mov	w2, #0x0
00000000002c708c	bl	"_objc_msgSend$setVisible:"
```

### `PasteAddABT(Page*, AtomBondTable const&, CDAtom*, CDObjectSet<CDObject>*, CDAtom**, bool)`

- **符号原名**：`__Z11PasteAddABTP4PageRK13AtomBondTableP6CDAtomP11CDObjectSetI8CDObjectEPS5_b` (1324 行)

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

### `Hotkey_SetAtomSprout(CDAtom*, std::__1::vector<CDBond*, std::__1::allocator<CDBond*>>&, int)`

- **符号原名**：`__Z20Hotkey_SetAtomSproutP6CDAtomRNSt3__16vectorIP6CDBondNS1_9allocatorIS4_EEEEi` (1225 行)

```asm
000000000039432c	sub	sp, sp, #0x130
0000000000394330	stp	d9, d8, [sp, #0xc0]
0000000000394334	stp	x28, x27, [sp, #0xd0]
0000000000394338	stp	x26, x25, [sp, #0xe0]
000000000039433c	stp	x24, x23, [sp, #0xf0]
0000000000394340	stp	x22, x21, [sp, #0x100]
0000000000394344	stp	x20, x19, [sp, #0x110]
0000000000394348	stp	x29, x30, [sp, #0x120]
000000000039434c	add	x29, sp, #0x120
0000000000394350	mov	x24, x2
0000000000394354	mov	x21, x1
0000000000394358	mov	x22, x0
000000000039435c	bl	__Z14GetCurrentToolv
0000000000394360	mov	x19, x0
0000000000394364	str	w0, [sp, #0x18]
0000000000394368	bl	__Z21GetCurrentToolSubTypev
000000000039436c	mov	x20, x0
0000000000394370	strh	w0, [sp, #0x1c]
0000000000394374	mov	w23, #0x1
0000000000394378	mov	w0, #0x3
000000000039437c	mov	w1, #0x1
0000000000394380	bl	__Z24SetCurrentToolAndSubType6ToolIDs
0000000000394384	cmp	w24, #0x10
0000000000394388	b.hi	0x394898
000000000039438c	mov	w9, #0x0
0000000000394390	mov	w8, #0x0
0000000000394394	mov	w2, #0x6
0000000000394398	mov	w10, w24
000000000039439c	adrp	x11, 515 ; 0x597000
00000000003943a0	add	x11, x11, #0xd6a
00000000003943a4	adr	x12, #16
00000000003943a8	ldrh	w13, [x11, x10, lsl #1]
00000000003943ac	add	x12, x12, x13, lsl #2
00000000003943b0	br	x12
00000000003943b4	mov	x0, x22
00000000003943b8	bl	__ZN12_GLOBAL__N_116GetElementNumberER6CDAtom
00000000003943bc	cmp	w0, #0x6
00000000003943c0	b.ne	0x3948cc
00000000003943c4	stp	xzr, xzr, [x29, #-0x80]
00000000003943c8	stur	xzr, [x29, #-0x70]
00000000003943cc	mov	x0, x22
00000000003943d0	bl	__ZNK6CDAtom16GetChemicalBondsEv
00000000003943d4	ldp	x9, x8, [x0]
00000000003943d8	sub	x8, x8, x9
00000000003943dc	cmp	x8, #0x10
00000000003943e0	b.eq	0x3943fc
00000000003943e4	mov	x0, x22
00000000003943e8	bl	__ZNK6CDAtom16GetChemicalBondsEv
00000000003943ec	ldp	x9, x8, [x0]
00000000003943f0	sub	x8, x8, x9
00000000003943f4	cmp	x8, #0x18
00000000003943f8	b.ne	0x394448
00000000003943fc	mov	w8, #0xff
0000000000394400	strb	w8, [sp, #0x60]
0000000000394404	mov	x0, x22
0000000000394408	bl	__Z21GetSproutedBondLengthRK6CDAtom
000000000039440c	fmov	d8, d0
0000000000394410	ldr	x8, [x22]
0000000000394414	ldr	x9, [x8, #0x1f8]
0000000000394418	add	x8, sp, #0x80
000000000039441c	mov	x0, x22
0000000000394420	blr	x9
0000000000394424	fmov	d0, #1.75000000
0000000000394428	fmul	d0, d8, d0
000000000039442c	add	x1, sp, #0x80
0000000000394430	add	x2, sp, #0x60
0000000000394434	sub	x3, x29, #0x80
0000000000394438	mov	x0, x22
000000000039443c	mov	x5, #0x0
0000000000394440	mov	w4, #0x1
0000000000394444	bl	__ZNK6CDAtom16CalcBestPositionERKN2cs15PointTemplate3DIdEEdPaPS2_iPNSt3__16vectorIdNS7_9allocatorIdEEEE
0000000000394448	mov	x0, x22
000000000039444c	mov	x1, x21
0000000000394450	mov	w2, #0x0
0000000000394454	bl	__ZN12_GLOBAL__N_19AddMethylEP6CDAtomRNSt3__16vectorIP6CDBondNS2_9allocatorIS5_EEEEb
0000000000394458	ldur	d0, [x29, #-0x80]
000000000039445c	fcmp	d0, #0.0
0000000000394460	b.ne	0x39447c
0000000000394464	ldur	d0, [x29, #-0x78]
0000000000394468	fcmp	d0, #0.0
000000000039446c	b.ne	0x39447c
0000000000394470	ldur	d0, [x29, #-0x70]
0000000000394474	fcmp	d0, #0.0
0000000000394478	b.eq	0x394898
000000000039447c	ldp	x8, x9, [x21]
0000000000394480	sub	x9, x9, x8
0000000000394484	cmp	x9, #0x8
0000000000394488	b.ne	0x395514
000000000039448c	ldr	x8, [x8]
0000000000394490	ldr	x0, [x8, #0xf0]
0000000000394494	cmp	x0, x22
0000000000394498	b.ne	0x3944a0
000000000039449c	ldr	x0, [x8, #0xf8]
00000000003944a0	ldr	x8, [x0]
00000000003944a4	ldr	x8, [x8, #0x200]
00000000003944a8	sub	x1, x29, #0x80
00000000003944ac	blr	x8
00000000003944b0	b	0x394898
00000000003944b4	sub	x0, x29, #0x80
00000000003944b8	mov	x1, x22
00000000003944bc	mov	x2, x21
00000000003944c0	bl	__ZN24MetalloceneHotkeyHandlerC1ER6CDAtomRNSt3__16vectorIP6CDBondNS2_9allocatorIS5_EEEE
00000000003944c4	sub	x0, x29, #0x80
00000000003944c8	mov	w1, #0x0
00000000003944cc	bl	__ZN24MetalloceneHotkeyHandler15SproutStructureENS_19SproutStructureTypeE
00000000003944d0	b	0x394898
00000000003944d4	mov	x0, x22
00000000003944d8	bl	__ZNK6CDAtom16GetChemicalBondsEv
00000000003944dc	ldp	x9, x8, [x0]
00000000003944e0	sub	x8, x8, x9
00000000003944e4	cmp	x8, #0x10
00000000003944e8	b.hi	0x394898
00000000003944ec	mov	x0, x22
00000000003944f0	bl	__ZN12_GLOBAL__N_116GetElementNumberER6CDAtom
00000000003944f4	mov	x23, x0
00000000003944f8	cbz	w0, 0x394898
00000000003944fc	mov	x0, x22
0000000000394500	bl	__ZN12_GLOBAL__N_124RemoveHydrogensFromLabelER6CDAtom
0000000000394504	cmp	w23, #0x10
0000000000394508	b.eq	0x394538
000000000039450c	adrp	x1, 657 ; 0x625000
0000000000394510	add	x1, x1, #0x6f6 ; literal pool for: "S"
0000000000394514	sub	x0, x29, #0x80
0000000000394518	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000039451c	sub	x1, x29, #0x80
0000000000394520	mov	x0, x22
0000000000394524	bl	__Z19Hotkey_SetAtomLabelP6CDAtomRKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE
0000000000394528	ldursb	w8, [x29, #-0x69]
000000000039452c	tbz	w8, #0x1f, 0x394538
0000000000394530	ldur	x0, [x29, #-0x80]
0000000000394534	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000394538	mov	x0, x22
000000000039453c	bl	__ZNK6CDAtom16GetChemicalBondsEv
0000000000394540	ldp	x9, x8, [x0]
0000000000394544	sub	x8, x8, x9
0000000000394548	mov	x23, x22
000000000039454c	cmp	x8, #0x8
0000000000394550	b.ne	0x394f20
0000000000394554	ldr	x23, [x22, #0x70]
0000000000394558	ldr	x8, [x22]
000000000039455c	ldr	x9, [x8, #0x1f8]
0000000000394560	sub	x8, x29, #0x80
0000000000394564	mov	x0, x22
0000000000394568	blr	x9
000000000039456c	sub	x2, x29, #0x80
0000000000394570	mov	x0, x23
0000000000394574	mov	x1, x22
0000000000394578	mov	w3, #0x0
000000000039457c	bl	__Z8DropBondP4PageP6CDAtomRKN2cs15PointTemplate3DIdEEb
0000000000394580	mov	x24, x0
0000000000394584	ldp	x8, x9, [x0, #0xf0]
0000000000394588	cmp	x9, x22
000000000039458c	csel	x10, x8, xzr, eq
0000000000394590	cmp	x8, x22
0000000000394594	csel	x23, x9, x10, eq
0000000000394598	mov	x0, x21
000000000039459c	ldr	x9, [x0, #0x10]!
00000000003945a0	ldur	x8, [x0, #-0x8]
00000000003945a4	cmp	x8, x9
00000000003945a8	b.eq	0x394e58
00000000003945ac	str	x24, [x8], #0x8
00000000003945b0	str	x8, [x21, #0x8]
00000000003945b4	b	0x394f20
00000000003945b8	mov	x0, x22
00000000003945bc	bl	__ZNK6CDAtom16GetChemicalBondsEv
00000000003945c0	ldp	x9, x8, [x0]
00000000003945c4	sub	x8, x8, x9
00000000003945c8	cmp	x8, #0x10
00000000003945cc	b.ls	0x394814
00000000003945d0	mov	x0, x22
00000000003945d4	mov	x1, x21
00000000003945d8	bl	__ZN12_GLOBAL__N_120AddLeadingSingleBondEP6CDAtomRNSt3__16vectorIP6CDBondNS2_9allocatorIS5_EEEEb
00000000003945dc	mov	x22, x0
00000000003945e0	b	0x394844
00000000003945e4	mov	x0, x22
00000000003945e8	bl	__ZNK6CDAtom16GetChemicalBondsEv
00000000003945ec	ldp	x9, x8, [x0]
00000000003945f0	sub	x8, x8, x9
00000000003945f4	cmp	x8, #0x10
00000000003945f8	b.ls	0x394850
00000000003945fc	mov	x0, x22
0000000000394600	mov	x1, x21
0000000000394604	bl	__ZN12_GLOBAL__N_120AddLeadingSingleBondEP6CDAtomRNSt3__16vectorIP6CDBondNS2_9allocatorIS5_EEEEb
0000000000394608	mov	x22, x0
000000000039460c	b	0x394880
0000000000394610	mov	w8, #0x2
0000000000394614	b	0x394760
0000000000394618	mov	x0, x22
000000000039461c	bl	__ZNK6CDAtom16GetChemicalBondsEv
0000000000394620	ldp	x9, x8, [x0]
0000000000394624	sub	x8, x8, x9
0000000000394628	cmp	x8, #0x11
000000000039462c	b.lo	0x39463c
0000000000394630	mov	x0, x22
0000000000394634	bl	__ZN12_GLOBAL__N_113IsSpecialAtomEP6CDAtom
0000000000394638	cbz	w0, 0x394654
000000000039463c	mov	x0, x22
0000000000394640	bl	__ZN12_GLOBAL__N_113IsSpecialAtomEP6CDAtom
0000000000394644	tbnz	w0, #0x0, 0x394664
0000000000394648	mov	x0, x22
000000000039464c	bl	__ZN12_GLOBAL__N_116HasMultipleBondsEP6CDAtom
0000000000394650	cbz	w0, 0x394664
0000000000394654	mov	x0, x22
0000000000394658	mov	x1, x21
000000000039465c	bl	__ZN12_GLOBAL__N_120AddLeadingSingleBondEP6CDAtomRNSt3__16vectorIP6CDBondNS2_9allocatorIS5_EEEEb
0000000000394660	mov	x22, x0
0000000000394664	ldr	x8, [x22]
0000000000394668	ldr	x9, [x8, #0x1f8]
000000000039466c	sub	x8, x29, #0x80
0000000000394670	mov	x0, x22
0000000000394674	blr	x9
0000000000394678	mov	x0, x22
000000000039467c	bl	__ZNK6CDAtom16GetChemicalBondsEv
0000000000394680	ldp	x25, x24, [x0]
0000000000394684	ldr	x0, [x22, #0x70]
0000000000394688	sub	x2, x29, #0x80
000000000039468c	mov	x1, x22
0000000000394690	mov	w3, #0x0
0000000000394694	bl	__Z8DropBondP4PageP6CDAtomRKN2cs15PointTemplate3DIdEEb
0000000000394698	mov	x23, x0
000000000039469c	sub	x8, x24, x25
00000000003946a0	cmp	x8, #0x8
00000000003946a4	b.ne	0x394958
00000000003946a8	ldr	x0, [x22, #0x70]
00000000003946ac	sub	x2, x29, #0x80
00000000003946b0	mov	x1, x22
00000000003946b4	mov	w3, #0x0
00000000003946b8	bl	__Z8DropBondP4PageP6CDAtomRKN2cs15PointTemplate3DIdEEb
00000000003946bc	mov	x24, x0
00000000003946c0	mov	x0, x22
00000000003946c4	mov	x1, x23
00000000003946c8	mov	x2, x24
00000000003946cc	bl	__ZN12_GLOBAL__N_119FindTheMoreVerticalEP6CDAtomP6CDBondS3_
00000000003946d0	cmp	x0, x23
00000000003946d4	b.eq	0x394b98
00000000003946d8	ldp	x25, x26, [x24, #0xf0]
00000000003946dc	adrp	x1, 645 ; 0x619000
00000000003946e0	add	x1, x1, #0x8a0 ; literal pool for: "O"
00000000003946e4	add	x0, sp, #0x80
00000000003946e8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003946ec	cmp	x26, x22
00000000003946f0	csel	x8, x25, xzr, eq
00000000003946f4	cmp	x25, x22
00000000003946f8	csel	x0, x26, x8, eq
00000000003946fc	add	x1, sp, #0x80
0000000000394700	bl	__ZN6CDAtom8SetLabelERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000394704	ldrsb	w8, [sp, #0x97]
0000000000394708	tbz	w8, #0x1f, 0x394714
000000000039470c	ldr	x0, [sp, #0x80]
0000000000394710	bl	0x5759a4 ; symbol stub for: __ZdlPv
```

### `CleanUp(CdSelection const&, CDObjectSet<CDObject> const&, unsigned int, bool, std::__1::map<CDAtom*, int, std::__1::less<CDAtom*>, std::__1::allocator<std::__1::pair<CDAtom* const, int>>> const*, std::__1::map<CDBond*, int, std::__1::less<CDBond*>, std::__1::allocator<std::__1::pair<CDBond* const, int>>> const*, bool)`

- **符号原名**：`__Z7CleanUpRK11CdSelectionRK11CDObjectSetI8CDObjectEjbPKNSt3__13mapIP6CDAtomiNS7_4lessISA_EENS7_9allocatorINS7_4pairIKSA_iEEEEEEPKNS8_IP6CDBondiNSB_ISM_EENSD_INSE_IKSM_iEEEEEEb` (1191 行)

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

### `PlaceRing(Page*, cs::PointTemplate3D<double>, cs::PointTemplate3D<double>, bool, bool, bool)`

- **符号原名**：`__Z9PlaceRingP4PageN2cs15PointTemplate3DIdEES3_bbb` (1134 行)

```asm
000000000031e7ac	sub	sp, sp, #0x190
000000000031e7b0	stp	d9, d8, [sp, #0x120]
000000000031e7b4	stp	x28, x27, [sp, #0x130]
000000000031e7b8	stp	x26, x25, [sp, #0x140]
000000000031e7bc	stp	x24, x23, [sp, #0x150]
000000000031e7c0	stp	x22, x21, [sp, #0x160]
000000000031e7c4	stp	x20, x19, [sp, #0x170]
000000000031e7c8	stp	x29, x30, [sp, #0x180]
000000000031e7cc	add	x29, sp, #0x180
000000000031e7d0	mov	x19, x5
000000000031e7d4	str	w4, [sp, #0x34]
000000000031e7d8	str	w3, [sp, #0x3c]
000000000031e7dc	mov	x22, x2
000000000031e7e0	str	x0, [sp, #0x40]
000000000031e7e4	adrp	x8, 860 ; 0x67a000
000000000031e7e8	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
000000000031e7ec	ldr	x8, [x8]
000000000031e7f0	stur	x8, [x29, #-0x70]
000000000031e7f4	stp	xzr, xzr, [x29, #-0x90]
000000000031e7f8	stur	xzr, [x29, #-0x80]
000000000031e7fc	stp	xzr, xzr, [x29, #-0xa8]
000000000031e800	stur	xzr, [x29, #-0x98]
000000000031e804	stp	xzr, xzr, [sp, #0xc0]
000000000031e808	str	xzr, [sp, #0xd0]
000000000031e80c	add	x8, sp, #0xa8
000000000031e810	add	x28, x8, #0x8
000000000031e814	stp	xzr, xzr, [sp, #0xb0]
000000000031e818	str	x28, [sp, #0xa8]
000000000031e81c	adrp	x9, 1006 ; 0x70c000
000000000031e820	add	x9, x9, #0x768
000000000031e824	ldrh	w8, [x9]
000000000031e828	add	w8, w8, #0x1
000000000031e82c	strh	w8, [x9]
000000000031e830	sub	x0, x29, #0x90
000000000031e834	bl	__ZNSt3__16vectorIN2cs15PointTemplate3DIdEENS_9allocatorIS3_EEE21__push_back_slow_pathIRKS3_EEvOT_
000000000031e838	ldp	x8, x9, [x29, #-0x88]
000000000031e83c	cmp	x8, x9
000000000031e840	b.eq	0x31e860
000000000031e844	ldr	q0, [x22]
000000000031e848	str	q0, [x8]
000000000031e84c	ldr	d0, [x22, #0x10]
000000000031e850	str	d0, [x8, #0x10]
000000000031e854	add	x8, x8, #0x18
000000000031e858	stur	x8, [x29, #-0x88]
000000000031e85c	b	0x31e86c
000000000031e860	sub	x0, x29, #0x90
000000000031e864	mov	x1, x22
000000000031e868	bl	__ZNSt3__16vectorIN2cs15PointTemplate3DIdEENS_9allocatorIS3_EEE21__push_back_slow_pathIRKS3_EEvOT_
000000000031e86c	adrp	x8, 1006 ; 0x70c000
000000000031e870	add	x8, x8, #0x774
000000000031e874	ldrsh	w8, [x8]
000000000031e878	mov	w9, #0x6
000000000031e87c	cmp	w8, #0x8
000000000031e880	csel	w20, w9, w8, gt
000000000031e884	sxtw	x24, w20
000000000031e888	sub	x0, x29, #0xa8
000000000031e88c	mov	x1, x24
000000000031e890	bl	__ZNSt3__16vectorIP6CDAtomNS_9allocatorIS2_EEE6resizeEm
000000000031e894	sxth	w8, w24
000000000031e898	str	w8, [sp, #0x14]
000000000031e89c	cmp	w8, #0x1
000000000031e8a0	b.lt	0x31eb58
000000000031e8a4	str	w19, [sp, #0x18]
000000000031e8a8	stp	x24, x28, [sp, #0x20]
000000000031e8ac	mov	x21, #0x0
000000000031e8b0	mov	w27, #0x0
000000000031e8b4	str	wzr, [sp, #0x38]
000000000031e8b8	sub	w28, w20, #0x1
000000000031e8bc	adrp	x8, 626 ; 0x590000
000000000031e8c0	add	x8, x8, #0xd94
000000000031e8c4	ldr	w8, [x8]
000000000031e8c8	str	w8, [sp, #0x30]
000000000031e8cc	mov	w24, #0x1
000000000031e8d0	mov	w23, #-0x1
000000000031e8d4	mov	w22, #0x18
000000000031e8d8	sub	x26, x29, #0x78
000000000031e8dc	fmov	d8, #1.00000000
000000000031e8e0	cmp	x21, #0x2
000000000031e8e4	b.ne	0x31e8f4
000000000031e8e8	sub	x0, x29, #0x90
000000000031e8ec	ldr	w1, [sp, #0x3c]
000000000031e8f0	bl	__Z8CalcRingRNSt3__16vectorIN2cs15PointTemplate3DIdEENS_9allocatorIS3_EEEEb
000000000031e8f4	ldur	x8, [x29, #-0x90]
000000000031e8f8	madd	x1, x21, x22, x8
000000000031e8fc	ldr	x0, [sp, #0x40]
000000000031e900	mov	x2, #0x0
000000000031e904	bl	__ZNK4Page10FindCDAtomERKN2cs15PointTemplate3DIdEEPK6CDAtom
000000000031e908	mov	x25, x0
000000000031e90c	cbz	x0, 0x31e96c
000000000031e910	ldr	x8, [x25]
000000000031e914	ldr	x8, [x8, #0x50]
000000000031e918	mov	x0, x25
000000000031e91c	mov	w1, #0x44c
000000000031e920	blr	x8
000000000031e924	bl	__ZNK9CDVariant6AsBoolEv
000000000031e928	orr	w27, w0, w27
000000000031e92c	sub	x19, x21, #0x1
000000000031e930	cbz	x21, 0x31e974
000000000031e934	ubfiz	x9, x23, #3, #32
000000000031e938	ldur	x8, [x29, #-0xa8]
000000000031e93c	mov	x11, x19
000000000031e940	ldr	x10, [x8, x9]
000000000031e944	cmp	x10, x25
000000000031e948	csel	x10, xzr, x25, eq
000000000031e94c	cmp	x10, #0x0
000000000031e950	ccmp	w11, #0x0, #0x4, ne
000000000031e954	sub	w11, w11, #0x1
000000000031e958	sub	x9, x9, #0x8
000000000031e95c	b.gt	0x31e940
000000000031e960	mov	w24, #0x0
000000000031e964	mov	x25, x10
000000000031e968	b	0x31e97c
000000000031e96c	sub	x19, x21, #0x1
000000000031e970	b	0x31e978
000000000031e974	mov	w24, #0x0
000000000031e978	ldur	x8, [x29, #-0xa8]
000000000031e97c	str	x25, [x8, x21, lsl #3]
000000000031e980	cbz	x25, 0x31ea18
000000000031e984	cbz	x21, 0x31ea64
000000000031e988	ldur	x8, [x29, #-0xa8]
000000000031e98c	ldr	x0, [x8, x19, lsl #3]
000000000031e990	ldr	x8, [x0]
000000000031e994	ldr	x9, [x8, #0x1f8]
000000000031e998	add	x8, sp, #0x48
000000000031e99c	blr	x9
000000000031e9a0	ldr	d9, [sp, #0x48]
000000000031e9a4	ldur	x8, [x29, #-0xa8]
000000000031e9a8	ldr	x0, [x8, x21, lsl #3]
000000000031e9ac	ldr	x8, [x0]
000000000031e9b0	ldr	x9, [x8, #0x1f8]
000000000031e9b4	add	x8, sp, #0x90
000000000031e9b8	blr	x9
000000000031e9bc	ldr	d0, [sp, #0x90]
000000000031e9c0	fabd	d0, d9, d0
000000000031e9c4	fcmp	d0, d8
000000000031e9c8	b.hi	0x31ea7c
000000000031e9cc	ldur	x8, [x29, #-0xa8]
000000000031e9d0	ldr	x0, [x8, x19, lsl #3]
000000000031e9d4	ldr	x8, [x0]
000000000031e9d8	ldr	x9, [x8, #0x1f8]
000000000031e9dc	add	x8, sp, #0x48
000000000031e9e0	blr	x9
000000000031e9e4	ldur	x8, [x29, #-0xa8]
000000000031e9e8	ldr	x0, [x8, x21, lsl #3]
000000000031e9ec	ldr	x8, [x0]
000000000031e9f0	ldr	x9, [x8, #0x1f8]
000000000031e9f4	add	x8, sp, #0x90
000000000031e9f8	blr	x9
000000000031e9fc	ldr	d0, [sp, #0x90]
000000000031ea00	str	d0, [sp, #0x48]
000000000031ea04	ldur	x8, [x29, #-0xa8]
000000000031ea08	ldr	x0, [x8, x19, lsl #3]
000000000031ea0c	add	x1, sp, #0x48
000000000031ea10	bl	__ZN6CDAtom14SetRawPositionERKN2cs15PointTemplate3DIdEE
000000000031ea14	b	0x31eb10
000000000031ea18	ldur	x8, [x29, #-0x90]
000000000031ea1c	madd	x1, x21, x22, x8
000000000031ea20	ldr	x0, [sp, #0x40]
000000000031ea24	mov	x2, #0x0
000000000031ea28	ldr	w3, [sp, #0x30]
000000000031ea2c	bl	__ZN4Page10MakeCDAtomERKN2cs15PointTemplate3DIdEEP16CDGroupLikeThingi
000000000031ea30	ldur	x8, [x29, #-0xa8]
000000000031ea34	str	x0, [x8, x21, lsl #3]
000000000031ea38	cbz	x0, 0x31eb70
000000000031ea3c	ldur	x8, [x29, #-0xa8]
000000000031ea40	ldr	x8, [x8, x21, lsl #3]
000000000031ea44	str	x8, [sp, #0x48]
000000000031ea48	add	x0, sp, #0xa8
000000000031ea4c	add	x1, sp, #0x48
000000000031ea50	add	x2, sp, #0x48
000000000031ea54	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000031ea58	mov	w8, #0x1
000000000031ea5c	str	w8, [sp, #0x38]
000000000031ea60	b	0x31eb10
000000000031ea64	ldur	x8, [x29, #-0xa8]
000000000031ea68	ldr	x0, [x8]
000000000031ea6c	bl	__ZNK6CDAtom16GetChemicalBondsEv
000000000031ea70	ldp	x8, x9, [x0]
000000000031ea74	cmp	x8, x9
000000000031ea78	b.eq	0x31ea58
000000000031ea7c	cmp	x21, x28
000000000031ea80	b.ne	0x31eb10
000000000031ea84	ldur	x8, [x29, #-0xa8]
000000000031ea88	ldr	x0, [x8]
000000000031ea8c	ldr	x8, [x0]
000000000031ea90	ldr	x9, [x8, #0x1f8]
000000000031ea94	add	x8, sp, #0x48
000000000031ea98	blr	x9
000000000031ea9c	ldr	d9, [sp, #0x48]
000000000031eaa0	ldur	x8, [x29, #-0xa8]
000000000031eaa4	ldr	x0, [x8, x28, lsl #3]
000000000031eaa8	ldr	x8, [x0]
000000000031eaac	ldr	x9, [x8, #0x1f8]
000000000031eab0	add	x8, sp, #0x90
000000000031eab4	blr	x9
000000000031eab8	ldr	d0, [sp, #0x90]
000000000031eabc	fabd	d0, d9, d0
000000000031eac0	fcmp	d0, d8
000000000031eac4	b.hi	0x31eb10
000000000031eac8	ldur	x8, [x29, #-0xa8]
000000000031eacc	ldr	x0, [x8, x28, lsl #3]
000000000031ead0	ldr	x8, [x0]
000000000031ead4	ldr	x9, [x8, #0x1f8]
000000000031ead8	add	x8, sp, #0x48
000000000031eadc	blr	x9
000000000031eae0	ldur	x8, [x29, #-0xa8]
000000000031eae4	ldr	x0, [x8]
000000000031eae8	ldr	x8, [x0]
000000000031eaec	ldr	x9, [x8, #0x1f8]
000000000031eaf0	add	x8, sp, #0x90
000000000031eaf4	blr	x9
000000000031eaf8	ldr	d0, [sp, #0x90]
000000000031eafc	str	d0, [sp, #0x48]
000000000031eb00	ldur	x8, [x29, #-0xa8]
000000000031eb04	ldr	x0, [x8, x28, lsl #3]
000000000031eb08	add	x1, sp, #0x48
000000000031eb0c	bl	__ZN6CDAtom14SetRawPositionERKN2cs15PointTemplate3DIdEE
000000000031eb10	ldur	x8, [x29, #-0xa8]
000000000031eb14	ldr	x8, [x8, x21, lsl #3]
000000000031eb18	ldr	x0, [x8, #0xf8]
000000000031eb1c	cbz	x0, 0x31eb38
000000000031eb20	ldur	x8, [x29, #-0x90]
000000000031eb24	madd	x1, x21, x22, x8
000000000031eb28	ldr	x8, [x0]
000000000031eb2c	ldr	x8, [x8, #0x2c0]
000000000031eb30	blr	x8
000000000031eb34	b	0x31eb3c
000000000031eb38	mov	w0, #-0x1
000000000031eb3c	strb	w0, [x26, x21]
000000000031eb40	add	x21, x21, #0x1
000000000031eb44	add	w23, w23, #0x1
000000000031eb48	cmp	x21, x20
000000000031eb4c	b.ne	0x31e8e0
000000000031eb50	mov	x21, x20
000000000031eb54	b	0x31eb78
000000000031eb58	mov	w21, #0x0
000000000031eb5c	str	wzr, [sp, #0x38]
000000000031eb60	mov	w27, #0x0
000000000031eb64	mov	w22, #0x1
000000000031eb68	cbnz	w19, 0x31eb88
000000000031eb6c	b	0x31eba8
000000000031eb70	mov	w8, #0x1
000000000031eb74	str	w8, [sp, #0x38]
000000000031eb78	mov	x22, x24
000000000031eb7c	ldp	x24, x28, [sp, #0x20]
000000000031eb80	ldr	w19, [sp, #0x18]
000000000031eb84	cbz	w19, 0x31eba8
000000000031eb88	ldr	x8, [sp, #0xb8]
000000000031eb8c	cbnz	x8, 0x31eba8
000000000031eb90	adrp	x9, 1006 ; 0x70c000
```

### `__GLOBAL__sub_I_DrawBond.cpp`

- **符号原名**：`__GLOBAL__sub_I_DrawBond.cpp` (1123 行)

```asm
00000000002bbf20	stp	x29, x30, [sp, #-0x10]!
00000000002bbf24	mov	x29, sp
00000000002bbf28	adrp	x0, 1045 ; 0x6d0000
00000000002bbf2c	add	x0, x0, #0xcd4
00000000002bbf30	mov	w1, #0x0
00000000002bbf34	mov	w2, #0x0
00000000002bbf38	mov	w3, #0x0
00000000002bbf3c	bl	0x5744bc ; symbol stub for: __ZN5Avoid6VertIDC1Ejtt
00000000002bbf40	adrp	x8, 958 ; 0x679000
00000000002bbf44	ldr	x8, [x8, #0x6c0] ; literal pool symbol address: __ZN5Avoid6VertID18PROP_OrthShapeEdgeE
00000000002bbf48	ldrh	w3, [x8]
00000000002bbf4c	adrp	x0, 1045 ; 0x6d0000
00000000002bbf50	add	x0, x0, #0xcdc
00000000002bbf54	mov	w1, #0x0
00000000002bbf58	mov	w2, #0x0
00000000002bbf5c	bl	0x5744bc ; symbol stub for: __ZN5Avoid6VertIDC1Ejtt
00000000002bbf60	ldp	x29, x30, [sp], #0x10
00000000002bbf64	ret
-[CDDockedToolbarWindowChrome drawRect:]:
00000000002bbf68	stp	d15, d14, [sp, #-0x80]!
00000000002bbf6c	stp	d13, d12, [sp, #0x10]
00000000002bbf70	stp	d11, d10, [sp, #0x20]
00000000002bbf74	stp	d9, d8, [sp, #0x30]
00000000002bbf78	stp	x24, x23, [sp, #0x40]
00000000002bbf7c	stp	x22, x21, [sp, #0x50]
00000000002bbf80	stp	x20, x19, [sp, #0x60]
00000000002bbf84	stp	x29, x30, [sp, #0x70]
00000000002bbf88	add	x29, sp, #0x70
00000000002bbf8c	adrp	x8, 1037 ; 0x6c8000
00000000002bbf90	ldrsw	x8, [x8, #0xfac]
00000000002bbf94	ldrb	w8, [x0, x8]
00000000002bbf98	cbz	w8, 0x2bc058
00000000002bbf9c	mov	x22, x0
00000000002bbfa0	bl	_objc_msgSend$bounds
00000000002bbfa4	fmov	d8, d0
00000000002bbfa8	fmov	d9, d1
00000000002bbfac	fmov	d10, d2
00000000002bbfb0	fmov	d11, d3
00000000002bbfb4	adrp	x23, 1037 ; 0x6c8000
00000000002bbfb8	ldr	x0, [x23, #0x840] ; Objc class ref: bad class ref
00000000002bbfbc	adrp	x8, 730 ; 0x595000
00000000002bbfc0	ldr	d0, [x8, #0x690]
00000000002bbfc4	fmov	d1, #1.00000000
00000000002bbfc8	bl	"_objc_msgSend$colorWithWhite:alpha:"
00000000002bbfcc	mov	x29, x29
00000000002bbfd0	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000002bbfd4	mov	x19, x0
00000000002bbfd8	ldr	x0, [x23, #0x840]
00000000002bbfdc	adrp	x8, 730 ; 0x595000
00000000002bbfe0	ldr	d0, [x8, #0x698]
00000000002bbfe4	fmov	d1, #1.00000000
00000000002bbfe8	bl	"_objc_msgSend$colorWithWhite:alpha:"
00000000002bbfec	mov	x29, x29
00000000002bbff0	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000002bbff4	mov	x20, x0
00000000002bbff8	adrp	x8, 1037 ; 0x6c8000
00000000002bbffc	ldr	x0, [x8, #0xaf0] ; Objc class ref: bad class ref
00000000002bc000	bl	0x575ed8 ; symbol stub for: _objc_alloc
00000000002bc004	mov	x2, x19
00000000002bc008	mov	x3, x20
00000000002bc00c	bl	"_objc_msgSend$initWithStartingColor:endingColor:"
00000000002bc010	mov	x21, x0
00000000002bc014	adrp	x8, 1036 ; 0x6c8000
00000000002bc018	ldrsw	x8, [x8, #0xfb0]
00000000002bc01c	ldr	w8, [x22, x8]
00000000002bc020	cbz	w8, 0x2bc07c
00000000002bc024	fmov	d0, #-11.00000000
00000000002bc028	fadd	d12, d11, d0
00000000002bc02c	fmov	d14, #11.00000000
00000000002bc030	adrp	x8, 716 ; 0x588000
00000000002bc034	ldr	d4, [x8, #0x588]
00000000002bc038	fmov	d3, #11.00000000
00000000002bc03c	mov	x0, x21
00000000002bc040	fmov	d0, d8
00000000002bc044	fmov	d1, d12
00000000002bc048	fmov	d2, d10
00000000002bc04c	bl	"_objc_msgSend$drawInRect:angle:"
00000000002bc050	fmov	d13, d10
00000000002bc054	b	0x2bc0a8
00000000002bc058	ldp	x29, x30, [sp, #0x70]
00000000002bc05c	ldp	x20, x19, [sp, #0x60]
00000000002bc060	ldp	x22, x21, [sp, #0x50]
00000000002bc064	ldp	x24, x23, [sp, #0x40]
00000000002bc068	ldp	d9, d8, [sp, #0x30]
00000000002bc06c	ldp	d11, d10, [sp, #0x20]
00000000002bc070	ldp	d13, d12, [sp, #0x10]
00000000002bc074	ldp	d15, d14, [sp], #0x80
00000000002bc078	ret
00000000002bc07c	fmov	d13, #11.00000000
00000000002bc080	adrp	x8, 716 ; 0x588000
00000000002bc084	ldr	d4, [x8, #0x580]
00000000002bc088	fmov	d2, #11.00000000
00000000002bc08c	mov	x0, x21
00000000002bc090	fmov	d0, d8
00000000002bc094	fmov	d1, d9
00000000002bc098	fmov	d3, d11
00000000002bc09c	bl	"_objc_msgSend$drawInRect:angle:"
00000000002bc0a0	fmov	d12, d9
00000000002bc0a4	fmov	d14, d11
00000000002bc0a8	ldr	x0, [x23, #0x840]
00000000002bc0ac	bl	_objc_msgSend$windowFrameColor
00000000002bc0b0	mov	x29, x29
00000000002bc0b4	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000002bc0b8	mov	x22, x0
00000000002bc0bc	bl	_objc_msgSend$set
00000000002bc0c0	mov	x0, x22
00000000002bc0c4	bl	0x575fd4 ; symbol stub for: _objc_release
00000000002bc0c8	fmov	d0, d8
00000000002bc0cc	fmov	d1, d12
00000000002bc0d0	fmov	d2, d13
00000000002bc0d4	fmov	d3, d14
00000000002bc0d8	bl	0x57301c ; symbol stub for: _NSFrameRect
00000000002bc0dc	fmov	d0, d8
00000000002bc0e0	fmov	d1, d9
00000000002bc0e4	fmov	d2, d10
00000000002bc0e8	fmov	d3, d11
00000000002bc0ec	bl	0x57301c ; symbol stub for: _NSFrameRect
00000000002bc0f0	mov	x0, x21
00000000002bc0f4	bl	0x575fd4 ; symbol stub for: _objc_release
00000000002bc0f8	mov	x0, x20
00000000002bc0fc	bl	0x575fd4 ; symbol stub for: _objc_release
00000000002bc100	mov	x0, x19
00000000002bc104	ldp	x29, x30, [sp, #0x70]
00000000002bc108	ldp	x20, x19, [sp, #0x60]
00000000002bc10c	ldp	x22, x21, [sp, #0x50]
00000000002bc110	ldp	x24, x23, [sp, #0x40]
00000000002bc114	ldp	d9, d8, [sp, #0x30]
00000000002bc118	ldp	d11, d10, [sp, #0x20]
00000000002bc11c	ldp	d13, d12, [sp, #0x10]
00000000002bc120	ldp	d15, d14, [sp], #0x80
00000000002bc124	b	0x575fd4 ; symbol stub for: _objc_release
00000000002bc128	mov	x1, x22
00000000002bc12c	mov	x22, x0
00000000002bc130	mov	x0, x1
00000000002bc134	bl	0x575fd4 ; symbol stub for: _objc_release
00000000002bc138	b	0x2bc150
00000000002bc13c	mov	x22, x0
00000000002bc140	b	0x2bc160
00000000002bc144	mov	x22, x0
00000000002bc148	b	0x2bc158
00000000002bc14c	mov	x22, x0
00000000002bc150	mov	x0, x21
00000000002bc154	bl	0x575fd4 ; symbol stub for: _objc_release
00000000002bc158	mov	x0, x20
00000000002bc15c	bl	0x575fd4 ; symbol stub for: _objc_release
00000000002bc160	mov	x0, x19
00000000002bc164	bl	0x575fd4 ; symbol stub for: _objc_release
00000000002bc168	mov	x0, x22
00000000002bc16c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
-[CDDockedToolbarWindowChrome orientation]:
00000000002bc170	adrp	x8, 1036 ; 0x6c8000
00000000002bc174	ldrsw	x8, [x8, #0xfb0]
00000000002bc178	ldr	w0, [x0, x8]
00000000002bc17c	ret
-[CDDockedToolbarWindowChrome setOrientation:]:
00000000002bc180	adrp	x8, 1036 ; 0x6c8000
00000000002bc184	ldrsw	x8, [x8, #0xfb0]
00000000002bc188	str	w2, [x0, x8]
00000000002bc18c	ret
-[CDDockedToolbarWindowChrome docked]:
00000000002bc190	adrp	x8, 1036 ; 0x6c8000
00000000002bc194	ldrsw	x8, [x8, #0xfac]
00000000002bc198	ldrb	w0, [x0, x8]
00000000002bc19c	ret
-[CDDockedToolbarWindowChrome setDocked:]:
00000000002bc1a0	adrp	x8, 1036 ; 0x6c8000
00000000002bc1a4	ldrsw	x8, [x8, #0xfac]
00000000002bc1a8	strb	w2, [x0, x8]
00000000002bc1ac	ret
-[CDToolbarWindow initWithContentRect:styleMask:backing:defer:]:
00000000002bc1b0	sub	sp, sp, #0x30
00000000002bc1b4	stp	x20, x19, [sp, #0x10]
00000000002bc1b8	stp	x29, x30, [sp, #0x20]
00000000002bc1bc	add	x29, sp, #0x20
00000000002bc1c0	adrp	x8, 1036 ; 0x6c8000
00000000002bc1c4	ldr	x8, [x8, #0xd28] ; Objc class ref: bad class ref
00000000002bc1c8	stp	x0, x8, [sp]
00000000002bc1cc	adrp	x8, 1034 ; 0x6c6000
00000000002bc1d0	ldr	x1, [x8, #0x70]
00000000002bc1d4	mov	x20, #0x0
00000000002bc1d8	mov	x0, sp
00000000002bc1dc	bl	0x575f98 ; Objc message: _objc_msgSendSuper2
00000000002bc1e0	mov	x19, x0
00000000002bc1e4	cbz	x0, 0x2bc240
00000000002bc1e8	adrp	x8, 1036 ; 0x6c8000
00000000002bc1ec	ldrsw	x8, [x8, #0xfb4]
00000000002bc1f0	strb	wzr, [x19, x8]
00000000002bc1f4	mov	x20, x19
00000000002bc1f8	mov	x0, x19
00000000002bc1fc	mov	w2, #0x1
00000000002bc200	bl	"_objc_msgSend$setFloatingPanel:"
00000000002bc204	mov	x20, x19
00000000002bc208	mov	x0, x19
00000000002bc20c	mov	w2, #0x0
00000000002bc210	mov	w3, #0x0
00000000002bc214	mov	w4, #0x1
00000000002bc218	mov	w5, #0x0
00000000002bc21c	bl	"_objc_msgSend$setOrientation:docked:closeable:resizable:"
00000000002bc220	mov	x20, x19
00000000002bc224	mov	x0, x19
00000000002bc228	mov	w2, #0x1
00000000002bc22c	bl	"_objc_msgSend$setMovableByWindowBackground:"
00000000002bc230	mov	x20, x19
00000000002bc234	mov	x0, x19
00000000002bc238	mov	w2, #0x2
00000000002bc23c	bl	"_objc_msgSend$setAnimationBehavior:"
00000000002bc240	mov	x0, x19
00000000002bc244	ldp	x29, x30, [sp, #0x20]
00000000002bc248	ldp	x20, x19, [sp, #0x10]
00000000002bc24c	add	sp, sp, #0x30
00000000002bc250	ret
00000000002bc254	mov	x19, x0
00000000002bc258	mov	x0, x20
00000000002bc25c	bl	0x575fd4 ; symbol stub for: _objc_release
00000000002bc260	mov	x0, x19
00000000002bc264	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
-[CDToolbarWindow awakeFromNib]:
00000000002bc268	stp	x22, x21, [sp, #-0x30]!
00000000002bc26c	stp	x20, x19, [sp, #0x10]
00000000002bc270	stp	x29, x30, [sp, #0x20]
00000000002bc274	add	x29, sp, #0x20
00000000002bc278	mov	x19, x0
00000000002bc27c	adrp	x8, 1036 ; 0x6c8000
00000000002bc280	ldr	x0, [x8, #0xaf8] ; Objc class ref: bad class ref
00000000002bc284	bl	0x575ee4 ; symbol stub for: _objc_alloc_init
00000000002bc288	adrp	x8, 1036 ; 0x6c8000
00000000002bc28c	ldrsw	x21, [x8, #0xfb8]
00000000002bc290	ldr	x8, [x19, x21]
00000000002bc294	str	x0, [x19, x21]
00000000002bc298	mov	x0, x8
00000000002bc29c	bl	0x575fd4 ; symbol stub for: _objc_release
00000000002bc2a0	mov	x0, x19
00000000002bc2a4	bl	_objc_msgSend$contentView
00000000002bc2a8	mov	x29, x29
00000000002bc2ac	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000002bc2b0	mov	x20, x0
00000000002bc2b4	bl	_objc_msgSend$removeFromSuperview
00000000002bc2b8	ldr	x2, [x19, x21]
00000000002bc2bc	mov	x0, x19
00000000002bc2c0	bl	"_objc_msgSend$setContentView:"
00000000002bc2c4	ldr	x0, [x19, x21]
00000000002bc2c8	mov	x2, x20
00000000002bc2cc	bl	"_objc_msgSend$addSubview:"
00000000002bc2d0	mov	x0, x20
00000000002bc2d4	ldp	x29, x30, [sp, #0x20]
00000000002bc2d8	ldp	x20, x19, [sp, #0x10]
00000000002bc2dc	ldp	x22, x21, [sp], #0x30
00000000002bc2e0	b	0x575fd4 ; symbol stub for: _objc_release
00000000002bc2e4	mov	x19, x0
00000000002bc2e8	mov	x0, x20
```

### `WriteCDXAtomBondTable(Page*, CDAtom const*, DerivedAtomBondTable const&, int&)`

- **符号原名**：`__Z21WriteCDXAtomBondTableP4PagePK6CDAtomRK20DerivedAtomBondTableRi` (1113 行)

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

- **符号原名**：`__Z24ccGetLongestChainOfRingsRK10ccMoleculeRK5ccSetRS2_S5_RNSt3__16vectorINS7_IiNS6_9allocatorIiEEEENS8_ISA_EEEE` (1023 行)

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

### `(anonymous namespace)::AddDimethyl(CDAtom*, std::__1::vector<CDBond*, std::__1::allocator<CDBond*>>&, (anonymous namespace)::bondFlag)`

- **符号原名**：`__ZN12_GLOBAL__N_111AddDimethylEP6CDAtomRNSt3__16vectorIP6CDBondNS2_9allocatorIS5_EEEENS_8bondFlagE` (944 行)

```asm
0000000000395f8c	sub	sp, sp, #0x150
0000000000395f90	stp	d13, d12, [sp, #0xc0]
0000000000395f94	stp	d11, d10, [sp, #0xd0]
0000000000395f98	stp	d9, d8, [sp, #0xe0]
0000000000395f9c	stp	x28, x27, [sp, #0xf0]
0000000000395fa0	stp	x26, x25, [sp, #0x100]
0000000000395fa4	stp	x24, x23, [sp, #0x110]
0000000000395fa8	stp	x22, x21, [sp, #0x120]
0000000000395fac	stp	x20, x19, [sp, #0x130]
0000000000395fb0	stp	x29, x30, [sp, #0x140]
0000000000395fb4	add	x29, sp, #0x140
0000000000395fb8	mov	x25, x2
0000000000395fbc	mov	x19, x1
0000000000395fc0	mov	x20, x0
0000000000395fc4	and	w23, w2, #0xfffffffe
0000000000395fc8	cmp	w23, #0x2
0000000000395fcc	b.ne	0x395ff0
0000000000395fd0	mov	x0, x20
0000000000395fd4	bl	__ZNK6CDAtom16GetChemicalBondsEv
0000000000395fd8	ldp	x9, x8, [x0]
0000000000395fdc	sub	x8, x8, x9
0000000000395fe0	cmp	x8, #0x10
0000000000395fe4	b.ls	0x395ff0
0000000000395fe8	mov	w22, #0x1
0000000000395fec	b	0x396010
0000000000395ff0	mov	x0, x20
0000000000395ff4	bl	__ZN12_GLOBAL__N_113IsSpecialAtomEP6CDAtom
0000000000395ff8	tbz	w0, #0x0, 0x396004
0000000000395ffc	mov	w22, #0x0
0000000000396000	b	0x396010
0000000000396004	mov	x0, x20
0000000000396008	bl	__ZN12_GLOBAL__N_116HasMultipleBondsEP6CDAtom
000000000039600c	mov	x22, x0
0000000000396010	mov	x0, x20
0000000000396014	bl	__ZNK6CDAtom16GetChemicalBondsEv
0000000000396018	ldp	x9, x8, [x0]
000000000039601c	sub	x8, x8, x9
0000000000396020	cmp	x8, #0x8
0000000000396024	b.ne	0x39604c
0000000000396028	mov	x0, x20
000000000039602c	bl	__ZNK6CDAtom16GetChemicalBondsEv
0000000000396030	ldr	x8, [x0]
0000000000396034	ldr	x8, [x8]
0000000000396038	ldr	w8, [x8, #0x10c]
000000000039603c	cmp	w8, #0x2
0000000000396040	cset	w8, eq
0000000000396044	cbnz	w22, 0x396054
0000000000396048	b	0x396068
000000000039604c	mov	w8, #0x0
0000000000396050	cbz	w22, 0x396068
0000000000396054	tbnz	w8, #0x0, 0x396068
0000000000396058	mov	x0, x20
000000000039605c	mov	x1, x19
0000000000396060	bl	__ZN12_GLOBAL__N_120AddLeadingSingleBondEP6CDAtomRNSt3__16vectorIP6CDBondNS2_9allocatorIS5_EEEEb
0000000000396064	mov	x20, x0
0000000000396068	ldr	x8, [x20]
000000000039606c	ldr	x9, [x8, #0x1f8]
0000000000396070	add	x8, sp, #0x58
0000000000396074	mov	x0, x20
0000000000396078	blr	x9
000000000039607c	mov	x0, x20
0000000000396080	bl	__ZNK6CDAtom16GetChemicalBondsEv
0000000000396084	ldp	x9, x8, [x0]
0000000000396088	sub	x8, x8, x9
000000000039608c	asr	x8, x8, #3
0000000000396090	cmp	x8, #0x3
0000000000396094	b.eq	0x3962ec
0000000000396098	cmp	x8, #0x2
000000000039609c	b.eq	0x396104
00000000003960a0	cmp	x8, #0x1
00000000003960a4	b.ne	0x3962c0
00000000003960a8	ldr	x0, [x20, #0x70]
00000000003960ac	add	x2, sp, #0x58
00000000003960b0	mov	x1, x20
00000000003960b4	mov	w3, #0x0
00000000003960b8	bl	__Z8DropBondP4PageP6CDAtomRKN2cs15PointTemplate3DIdEEb
00000000003960bc	mov	x23, x0
00000000003960c0	ldr	x0, [x20, #0x70]
00000000003960c4	add	x2, sp, #0x58
00000000003960c8	mov	x1, x20
00000000003960cc	mov	w3, #0x0
00000000003960d0	bl	__Z8DropBondP4PageP6CDAtomRKN2cs15PointTemplate3DIdEEb
00000000003960d4	mov	x22, x0
00000000003960d8	mov	x0, x20
00000000003960dc	mov	x1, x23
00000000003960e0	mov	x2, x22
00000000003960e4	bl	__ZN12_GLOBAL__N_119FindTheMoreVerticalEP6CDAtomP6CDBondS3_
00000000003960e8	cmp	x0, x23
00000000003960ec	b.eq	0x39659c
00000000003960f0	cbz	w25, 0x396860
00000000003960f4	cmp	w25, #0x1
00000000003960f8	b.ne	0x39687c
00000000003960fc	mov	w1, #0x4
0000000000396100	b	0x396864
0000000000396104	cmp	w23, #0x2
0000000000396108	b.ne	0x3962c0
000000000039610c	mov	x0, x20
0000000000396110	bl	__Z21GetSproutedBondLengthRK6CDAtom
0000000000396114	fmov	d8, d0
0000000000396118	stp	xzr, xzr, [sp, #0xa0]
000000000039611c	str	xzr, [sp, #0xb0]
0000000000396120	mov	w8, #0xff
0000000000396124	strb	w8, [sp, #0x57]
0000000000396128	ldr	x8, [x20]
000000000039612c	ldr	x9, [x8, #0x1f8]
0000000000396130	add	x8, sp, #0x88
0000000000396134	mov	x0, x20
0000000000396138	blr	x9
000000000039613c	add	x1, sp, #0x88
0000000000396140	add	x2, sp, #0x57
0000000000396144	add	x3, sp, #0xa0
0000000000396148	mov	x0, x20
000000000039614c	fmov	d0, d8
0000000000396150	mov	x5, #0x0
0000000000396154	mov	w4, #0x1
0000000000396158	bl	__ZNK6CDAtom16CalcBestPositionERKN2cs15PointTemplate3DIdEEdPaPS2_iPNSt3__16vectorIdNS7_9allocatorIdEEEE
000000000039615c	ldr	x8, [x20]
0000000000396160	ldr	x9, [x8, #0x1f8]
0000000000396164	add	x8, sp, #0x70
0000000000396168	mov	x0, x20
000000000039616c	blr	x9
0000000000396170	ldp	d0, d1, [sp, #0x70]
0000000000396174	movi	d2, #0000000000000000
0000000000396178	fsub	d0, d2, d0
000000000039617c	fsub	d1, d2, d1
0000000000396180	mov	x8, #-0x4020000000000001
0000000000396184	fmov	d9, x8
0000000000396188	fmul	d2, d1, d9
000000000039618c	adrp	x8, 506 ; 0x590000
0000000000396190	ldr	d8, [x8, #0x290]
0000000000396194	fmadd	d10, d0, d8, d2
0000000000396198	mov	x8, #0x3fdfffffffffffff
000000000039619c	fmov	d11, x8
00000000003961a0	fmul	d0, d0, d11
00000000003961a4	fmadd	d12, d1, d8, d0
00000000003961a8	ldr	x8, [x20]
00000000003961ac	ldr	x9, [x8, #0x1f8]
00000000003961b0	add	x8, sp, #0x38
00000000003961b4	mov	x0, x20
00000000003961b8	blr	x9
00000000003961bc	ldp	d0, d1, [sp, #0x38]
00000000003961c0	fadd	d0, d10, d0
00000000003961c4	fadd	d1, d12, d1
00000000003961c8	ldp	d2, d3, [sp, #0xa0]
00000000003961cc	fmul	d4, d3, d9
00000000003961d0	fmadd	d4, d2, d8, d4
00000000003961d4	fadd	d0, d0, d4
00000000003961d8	fmul	d3, d3, d8
00000000003961dc	fmadd	d2, d2, d11, d3
00000000003961e0	fadd	d1, d1, d2
00000000003961e4	stp	d0, d1, [sp, #0x88]
00000000003961e8	ldr	d0, [sp, #0xb0]
00000000003961ec	str	d0, [sp, #0x98]
00000000003961f0	ldr	x0, [x20, #0x70]
00000000003961f4	add	x1, sp, #0x88
00000000003961f8	mov	x2, #0x0
00000000003961fc	bl	__ZNK4Page10FindCDAtomERKN2cs15PointTemplate3DIdEEPK6CDAtom
0000000000396200	mov	x22, x0
0000000000396204	cmp	x0, #0x0
0000000000396208	cset	w24, eq
000000000039620c	mov	x23, x0
0000000000396210	cbnz	x0, 0x396244
0000000000396214	ldr	x0, [x20, #0x70]
0000000000396218	adrp	x8, 506 ; 0x590000
000000000039621c	add	x8, x8, #0xd94
0000000000396220	ldr	w3, [x8]
0000000000396224	add	x1, sp, #0x88
0000000000396228	mov	x2, #0x0
000000000039622c	bl	__ZN4Page10MakeCDAtomERKN2cs15PointTemplate3DIdEEP16CDGroupLikeThingi
0000000000396230	mov	x23, x0
0000000000396234	ldr	x8, [x20, #0x70]
0000000000396238	ldr	x0, [x8, #0x8]
000000000039623c	mov	x1, x23
0000000000396240	bl	__ZN12DocumentBase15SetHotKeyObjectEP8CDObject
0000000000396244	mov	x0, x20
0000000000396248	mov	x1, x23
000000000039624c	mov	w2, #-0x1
0000000000396250	mov	w3, #-0x1
0000000000396254	bl	__Z11BondBetweenPK6CDAtomS1_aa
0000000000396258	cbnz	x0, 0x396b80
000000000039625c	mov	x0, x20
0000000000396260	mov	x1, x23
0000000000396264	mov	w2, #-0x1
0000000000396268	mov	w3, #-0x1
000000000039626c	mov	w4, #0x1
0000000000396270	mov	w5, #0x1
0000000000396274	bl	__Z20DropBondBetweenAtomsP6CDAtomS0_aaia
0000000000396278	mov	x23, x0
000000000039627c	cmp	w25, #0x3
0000000000396280	b.ne	0x3962a0
0000000000396284	mov	x0, x23
0000000000396288	mov	w1, #0x4
000000000039628c	bl	__ZN6CDBond11SetBondTypeEa
0000000000396290	ldr	x8, [x23]
0000000000396294	ldr	x8, [x8, #0xb0]
0000000000396298	mov	x0, x23
000000000039629c	blr	x8
00000000003962a0	mov	x0, x19
00000000003962a4	ldr	x9, [x0, #0x10]!
00000000003962a8	ldur	x8, [x0, #-0x8]
00000000003962ac	cmp	x8, x9
00000000003962b0	b.eq	0x396a54
00000000003962b4	str	x23, [x8], #0x8
00000000003962b8	str	x8, [x19, #0x8]
00000000003962bc	b	0x396b80
00000000003962c0	ldr	x0, [x20, #0x70]
00000000003962c4	add	x2, sp, #0x58
00000000003962c8	mov	x1, x20
00000000003962cc	mov	w3, #0x0
00000000003962d0	bl	__Z8DropBondP4PageP6CDAtomRKN2cs15PointTemplate3DIdEEb
00000000003962d4	mov	x22, x0
00000000003962d8	cbz	w25, 0x3964f4
00000000003962dc	cmp	w25, #0x1
00000000003962e0	b.ne	0x396510
00000000003962e4	mov	w1, #0x4
00000000003962e8	b	0x3964f8
00000000003962ec	str	w25, [sp, #0xc]
00000000003962f0	mov	x0, x20
00000000003962f4	bl	__ZNK6CDAtom16GetChemicalBondsEv
00000000003962f8	mov	x22, x0
00000000003962fc	ldr	x8, [x20]
0000000000396300	ldr	x9, [x8, #0x1f8]
0000000000396304	add	x8, sp, #0xa0
0000000000396308	mov	x0, x20
000000000039630c	blr	x9
0000000000396310	stp	xzr, xzr, [sp, #0x90]
0000000000396314	str	xzr, [sp, #0x88]
0000000000396318	stp	xzr, xzr, [sp, #0x40]
000000000039631c	str	xzr, [sp, #0x38]
0000000000396320	ldp	x8, x9, [x22]
0000000000396324	cmp	x9, x8
0000000000396328	b.eq	0x396570
000000000039632c	mov	x24, #0x0
0000000000396330	add	x9, sp, #0x88
0000000000396334	add	x23, x9, #0x10
0000000000396338	mov	x25, #0x7ffffffffffffff0
000000000039633c	mov	x26, #0xfffffffffffffff
0000000000396340	ldr	x8, [x8, x24, lsl #3]
0000000000396344	ldp	x9, x8, [x8, #0xf0]
0000000000396348	cmp	x8, x20
000000000039634c	csel	x10, x9, xzr, eq
0000000000396350	cmp	x9, x20
0000000000396354	csel	x0, x8, x10, eq
0000000000396358	ldr	x8, [x0]
000000000039635c	ldr	x9, [x8, #0x1f8]
0000000000396360	add	x8, sp, #0x70
0000000000396364	blr	x9
0000000000396368	ldr	q0, [sp, #0xa0]
000000000039636c	ldr	q1, [sp, #0x70]
0000000000396370	fabd.2d	v0, v0, v1
```

### `_ReadCommandLineParms`

- **符号原名**：`_ReadCommandLineParms` (888 行)

```asm
000000000084921c	stp	d9, d8, [sp, #-0x70]!
0000000000849220	stp	x28, x27, [sp, #0x10]
0000000000849224	stp	x26, x25, [sp, #0x20]
0000000000849228	stp	x24, x23, [sp, #0x30]
000000000084922c	stp	x22, x21, [sp, #0x40]
0000000000849230	stp	x20, x19, [sp, #0x50]
0000000000849234	stp	x29, x30, [sp, #0x60]
0000000000849238	add	x29, sp, #0x60
000000000084923c	sub	sp, sp, #0x220
0000000000849240	mov	x26, x6
0000000000849244	mov	x19, x2
0000000000849248	adrp	x8, 347 ; 0x9a4000
000000000084924c	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
0000000000849250	ldr	x8, [x8]
0000000000849254	stur	x8, [x29, #-0x70]
0000000000849258	stur	wzr, [x29, #-0xc4]
000000000084925c	stur	xzr, [x29, #-0xd8]
0000000000849260	mov	w8, #0x1
0000000000849264	stp	w8, w8, [x29, #-0xe8]
0000000000849268	sub	x24, x29, #0xd0
000000000084926c	stp	w8, w8, [x29, #-0xf0]
0000000000849270	stp	xzr, xzr, [x29, #-0x100]
0000000000849274	stp	xzr, xzr, [sp, #0x170]
0000000000849278	str	w8, [sp, #0x16c]
000000000084927c	str	wzr, [sp, #0x168]
0000000000849280	stp	xzr, xzr, [sp, #0x158]
0000000000849284	stp	xzr, xzr, [sp, #0x148]
0000000000849288	stp	xzr, xzr, [sp, #0x138]
000000000084928c	str	xzr, [sp, #0x130]
0000000000849290	mov	w9, #0x8
0000000000849294	str	w9, [sp, #0x12c]
0000000000849298	adrp	x9, 232 ; 0x931000
000000000084929c	add	x9, x9, #0x48f ; literal pool for: ".txt"
00000000008492a0	adrp	x10, 268 ; 0x955000
00000000008492a4	add	x10, x10, #0x2c3 ; literal pool for: ".log"
00000000008492a8	stp	x9, x10, [x24, #0x40]
00000000008492ac	adrp	x9, 268 ; 0x955000
00000000008492b0	add	x9, x9, #0x2c8 ; literal pool for: ".prb"
00000000008492b4	adrp	x10, 204 ; 0x915000
00000000008492b8	add	x10, x10, #0x2f9 ; literal pool for: ""
00000000008492bc	stp	x9, x10, [x24, #0x50]
00000000008492c0	mov	w9, #0x1816
00000000008492c4	str	x9, [x24]
00000000008492c8	adrp	x9, 268 ; 0x955000
00000000008492cc	add	x9, x9, #0x2be ; literal pool for: ".mol"
00000000008492d0	movi.2d	v0, #0000000000000000
00000000008492d4	stp	q0, q0, [x2]
00000000008492d8	stp	q0, q0, [x2, #0x20]
00000000008492dc	stp	q0, q0, [x2, #0x40]
00000000008492e0	stp	q0, q0, [x2, #0x60]
00000000008492e4	stp	q0, q0, [x2, #0x80]
00000000008492e8	stp	q0, q0, [x2, #0xa0]
00000000008492ec	stp	q0, q0, [x2, #0xc0]
00000000008492f0	stp	q0, q0, [x2, #0xe0]
00000000008492f4	stp	q0, q0, [x2, #0x100]
00000000008492f8	stp	q0, q0, [x2, #0x120]
00000000008492fc	stp	q0, q0, [x2, #0x140]
0000000000849300	str	q0, [x2, #0x160]
0000000000849304	stp	w8, wzr, [x29, #-0xe0]
0000000000849308	str	w8, [x2, #0x10c]
000000000084930c	stur	xzr, [x24, #0x19]
0000000000849310	stur	xzr, [x24, #0x29]
0000000000849314	stur	xzr, [x24, #0x21]
0000000000849318	stp	xzr, x9, [x24, #0x30]
000000000084931c	str	xzr, [x2, #0xc8]
0000000000849320	str	xzr, [x4]
0000000000849324	cbz	w5, 0x849338
0000000000849328	str	wzr, [x19, #0xb0]
000000000084932c	str	wzr, [x19, #0xbc]
0000000000849330	mov	w20, #0x17
0000000000849334	b	0x84933c
0000000000849338	mov	w20, #0x0
000000000084933c	sturb	wzr, [x29, #-0xb8]
0000000000849340	str	wzr, [x19, #0x168]
0000000000849344	cmp	w0, #0x2
0000000000849348	b.lt	0x849af4
000000000084934c	str	xzr, [sp, #0x110]
0000000000849350	mov	w27, #0x0
0000000000849354	str	wzr, [sp, #0x120]
0000000000849358	add	x8, x19, #0x48
000000000084935c	stp	x8, x3, [sp, #0xf8]
0000000000849360	mov	w8, w0
0000000000849364	add	x23, x1, #0x8
0000000000849368	sub	x22, x8, #0x1
000000000084936c	adrp	x8, 275 ; 0x95c000
0000000000849370	ldr	d9, [x8, #0x3f8]
0000000000849374	mov	w25, #0x1
0000000000849378	mov	w8, #0x1
000000000084937c	str	w8, [sp, #0x118]
0000000000849380	tbz	w25, #0x0, 0x8494c8
0000000000849384	ldr	x28, [x23]
0000000000849388	ldrb	w8, [x28]
000000000084938c	cmp	w8, #0x2d
0000000000849390	b.ne	0x8494c8
0000000000849394	mov	x21, x28
0000000000849398	ldrb	w8, [x21, #0x1]!
000000000084939c	cbz	w8, 0x8494c8
00000000008493a0	add	x8, sp, #0x138
00000000008493a4	str	x8, [sp, #0xe8]
00000000008493a8	add	x8, sp, #0x13c
00000000008493ac	str	x8, [sp, #0xe0]
00000000008493b0	add	x8, sp, #0x140
00000000008493b4	str	x8, [sp, #0xd8]
00000000008493b8	add	x8, sp, #0x144
00000000008493bc	str	x8, [sp, #0xd0]
00000000008493c0	add	x8, sp, #0x148
00000000008493c4	str	x8, [sp, #0xc8]
00000000008493c8	add	x8, sp, #0x150
00000000008493cc	str	x8, [sp, #0xc0]
00000000008493d0	add	x8, sp, #0x154
00000000008493d4	str	x8, [sp, #0xb8]
00000000008493d8	add	x8, sp, #0x158
00000000008493dc	str	x8, [sp, #0xb0]
00000000008493e0	add	x8, sp, #0x15c
00000000008493e4	str	x8, [sp, #0xa8]
00000000008493e8	add	x8, sp, #0x14c
00000000008493ec	str	x8, [sp, #0xa0]
00000000008493f0	add	x8, sp, #0x178
00000000008493f4	str	x8, [sp, #0x98]
00000000008493f8	sub	x8, x29, #0xfc
00000000008493fc	str	x8, [sp, #0x90]
0000000000849400	add	x8, sp, #0x170
0000000000849404	str	x8, [sp, #0x88]
0000000000849408	sub	x8, x29, #0x100
000000000084940c	str	x8, [sp, #0x80]
0000000000849410	add	x8, sp, #0x174
0000000000849414	str	x8, [sp, #0x78]
0000000000849418	add	x8, sp, #0x17c
000000000084941c	str	x8, [sp, #0x70]
0000000000849420	sub	x8, x29, #0xf8
0000000000849424	str	x8, [sp, #0x68]
0000000000849428	sub	x8, x29, #0xf4
000000000084942c	str	x8, [sp, #0x60]
0000000000849430	sub	x8, x29, #0xdc
0000000000849434	str	x8, [sp, #0x58]
0000000000849438	sub	x8, x29, #0xd4
000000000084943c	str	x8, [sp, #0x50]
0000000000849440	sub	x8, x29, #0xd8
0000000000849444	str	x8, [sp, #0x48]
0000000000849448	sub	x8, x29, #0xe0
000000000084944c	str	x8, [sp, #0x40]
0000000000849450	add	x8, sp, #0x134
0000000000849454	str	x8, [sp, #0x38]
0000000000849458	sub	x8, x29, #0xe8
000000000084945c	str	x8, [sp, #0x30]
0000000000849460	sub	x8, x29, #0xe4
0000000000849464	str	x8, [sp, #0x28]
0000000000849468	sub	x8, x29, #0xf0
000000000084946c	str	x8, [sp, #0x20]
0000000000849470	sub	x3, x29, #0xd0
0000000000849474	sub	x4, x29, #0xc4
0000000000849478	sub	x8, x29, #0xec
000000000084947c	str	x8, [sp, #0x18]
0000000000849480	add	x8, sp, #0x160
0000000000849484	str	x8, [sp, #0x10]
0000000000849488	add	x8, sp, #0x164
000000000084948c	str	x8, [sp, #0x8]
0000000000849490	add	x8, sp, #0x168
0000000000849494	str	x8, [sp]
0000000000849498	add	x5, sp, #0x12c
000000000084949c	add	x6, sp, #0x130
00000000008494a0	add	x7, sp, #0x16c
00000000008494a4	mov	x0, x21
00000000008494a8	mov	w1, #0x0
00000000008494ac	mov	x2, x19
00000000008494b0	bl	_set_common_options_by_parg
00000000008494b4	cbz	w0, 0x849524
00000000008494b8	mov	w8, #0x2
00000000008494bc	add	w9, w25, #0x2
00000000008494c0	orr	w25, w8, w9
00000000008494c4	b	0x849514
00000000008494c8	ldr	w21, [x19, #0x88]
00000000008494cc	cmp	w21, #0x3
00000000008494d0	b.gt	0x849514
00000000008494d4	ldr	x28, [x23]
00000000008494d8	cbz	x28, 0x849514
00000000008494dc	ldrb	w8, [x28]
00000000008494e0	cbz	w8, 0x849514
00000000008494e4	mov	x0, x28
00000000008494e8	bl	0x889ba4 ; symbol stub for: _strlen
00000000008494ec	add	x0, x0, #0x1
00000000008494f0	bl	0x889664 ; symbol stub for: _malloc
00000000008494f4	cbz	x0, 0x849504
00000000008494f8	mov	x1, x28
00000000008494fc	bl	0x889b68 ; symbol stub for: _strcpy
0000000000849500	ldr	w21, [x19, #0x88]
0000000000849504	add	w8, w21, #0x1
0000000000849508	str	w8, [x19, #0x88]
000000000084950c	add	x8, x19, w21, sxtw #3
0000000000849510	str	x0, [x8, #0x68]
0000000000849514	add	x23, x23, #0x8
0000000000849518	subs	x22, x22, #0x1
000000000084951c	b.ne	0x849380
0000000000849520	b	0x849b08
0000000000849524	mov	x0, x21
0000000000849528	adrp	x1, 268 ; 0x955000
000000000084952c	add	x1, x1, #0x311 ; literal pool for: "STDIO"
0000000000849530	bl	_inchi_stricmp
0000000000849534	cbz	w0, 0x849918
0000000000849538	mov	x0, x21
000000000084953c	adrp	x1, 268 ; 0x955000
0000000000849540	add	x1, x1, #0x317 ; literal pool for: "SDF:"
0000000000849544	mov	w2, #0x4
0000000000849548	bl	_inchi_memicmp
000000000084954c	cbz	w0, 0x849920
0000000000849550	mov	x0, x21
0000000000849554	adrp	x1, 268 ; 0x955000
0000000000849558	add	x1, x1, #0x30c ; literal pool for: "RSB:"
000000000084955c	mov	w2, #0x4
0000000000849560	bl	_inchi_memicmp
0000000000849564	mov	x0, x21
0000000000849568	adrp	x1, 268 ; 0x955000
000000000084956c	add	x1, x1, #0x31c ; literal pool for: "OUTPUTSDF"
0000000000849570	bl	_inchi_stricmp
0000000000849574	cbz	w0, 0x849964
0000000000849578	mov	x0, x21
000000000084957c	adrp	x1, 268 ; 0x955000
0000000000849580	add	x1, x1, #0x326 ; literal pool for: "SdfAtomsDT"
0000000000849584	bl	_inchi_stricmp
0000000000849588	cbz	w0, 0x849970
000000000084958c	mov	x0, x21
0000000000849590	adrp	x1, 206 ; 0x917000
0000000000849594	add	x1, x1, #0x76 ; literal pool for: "D"
0000000000849598	bl	_inchi_stricmp
000000000084959c	cbz	w0, 0x8494b8
00000000008495a0	mov	x0, x21
00000000008495a4	adrp	x1, 205 ; 0x916000
00000000008495a8	add	x1, x1, #0x4f2 ; literal pool for: "F"
00000000008495ac	mov	w2, #0x1
00000000008495b0	bl	_inchi_memicmp
00000000008495b4	cbnz	w0, 0x8495f0
00000000008495b8	str	x26, [sp, #0x108]
00000000008495bc	mov	x26, x20
00000000008495c0	mov	x20, x27
00000000008495c4	add	x27, x28, #0x2
00000000008495c8	sub	x1, x29, #0xc0
00000000008495cc	mov	x0, x27
00000000008495d0	mov	w2, #0xa
00000000008495d4	bl	0x889c1c ; symbol stub for: _strtol
00000000008495d8	ldr	x8, [x24, #0x10]
00000000008495dc	cmp	x8, x27
00000000008495e0	mov	x27, x20
00000000008495e4	mov	x20, x26
00000000008495e8	ldr	x26, [sp, #0x108]
00000000008495ec	b.hi	0x8494b8
00000000008495f0	mov	x0, x21
00000000008495f4	adrp	x1, 268 ; 0x955000
00000000008495f8	add	x1, x1, #0x331 ; literal pool for: "EQU"
00000000008495fc	bl	_inchi_stricmp
0000000000849600	cbz	w0, 0x8494b8
```

### `void std::__1::__introsort<std::__1::_ClassicAlgPolicy, CDAtom::GetSortedBondsByAttachmentNumber() const::$_4&, CDBond**, false>(CDBond**, CDBond**, CDAtom::GetSortedBondsByAttachmentNumber() const::$_4&, std::__1::iterator_traits<CDBond**>::difference_type, bool)`

- **符号原名**：`__ZNSt3__111__introsortINS_17_ClassicAlgPolicyERZNK6CDAtom32GetSortedBondsByAttachmentNumberEvE3$_4PP6CDBondLb0EEEvT1_S8_T0_NS_15iterator_traitsIS8_E15difference_typeEb` (870 行)

```asm
000000000024dbe4	sub	sp, sp, #0x90
000000000024dbe8	stp	x28, x27, [sp, #0x30]
000000000024dbec	stp	x26, x25, [sp, #0x40]
000000000024dbf0	stp	x24, x23, [sp, #0x50]
000000000024dbf4	stp	x22, x21, [sp, #0x60]
000000000024dbf8	stp	x20, x19, [sp, #0x70]
000000000024dbfc	stp	x29, x30, [sp, #0x80]
000000000024dc00	add	x29, sp, #0x80
000000000024dc04	str	w4, [sp, #0x20]
000000000024dc08	mov	x23, x3
000000000024dc0c	mov	x20, x2
000000000024dc10	mov	x21, x1
000000000024dc14	str	x0, [sp, #0x28]
000000000024dc18	sub	x9, x21, #0x8
000000000024dc1c	sub	x8, x21, #0x10
000000000024dc20	stp	x8, x9, [sp, #0x8]
000000000024dc24	sub	x8, x21, #0x18
000000000024dc28	str	x8, [sp]
000000000024dc2c	ldr	x28, [sp, #0x28]
000000000024dc30	str	x21, [sp, #0x18]
000000000024dc34	mov	x24, x28
000000000024dc38	sub	x8, x21, x28
000000000024dc3c	asr	x28, x8, #3
000000000024dc40	cmp	x28, #0x5
000000000024dc44	str	x24, [sp, #0x28]
000000000024dc48	b.ls	0x24e228
000000000024dc4c	cmp	x8, #0xbf
000000000024dc50	b.le	0x24e320
000000000024dc54	cbz	x23, 0x24e438
000000000024dc58	sub	x23, x23, #0x1
000000000024dc5c	lsr	x21, x28, #1
000000000024dc60	add	x19, x24, x21, lsl #3
000000000024dc64	cmp	x8, #0x401
000000000024dc68	b.lo	0x24dcdc
000000000024dc6c	mov	x0, x24
000000000024dc70	mov	x1, x19
000000000024dc74	ldr	x2, [sp, #0x10]
000000000024dc78	mov	x3, x20
000000000024dc7c	bl	__ZNSt3__17__sort3B8ue170006INS_17_ClassicAlgPolicyERZNK6CDAtom32GetSortedBondsByAttachmentNumberEvE3$_4PP6CDBondEEjT1_S8_S8_T0_
000000000024dc80	add	x27, x24, #0x8
000000000024dc84	sub	x28, x19, #0x8
000000000024dc88	mov	x0, x27
000000000024dc8c	mov	x1, x28
000000000024dc90	ldr	x2, [sp, #0x8]
000000000024dc94	mov	x3, x20
000000000024dc98	bl	__ZNSt3__17__sort3B8ue170006INS_17_ClassicAlgPolicyERZNK6CDAtom32GetSortedBondsByAttachmentNumberEvE3$_4PP6CDBondEEjT1_S8_S8_T0_
000000000024dc9c	add	x0, x24, #0x10
000000000024dca0	add	x27, x27, x21, lsl #3
000000000024dca4	mov	x1, x27
000000000024dca8	ldr	x2, [sp]
000000000024dcac	mov	x3, x20
000000000024dcb0	bl	__ZNSt3__17__sort3B8ue170006INS_17_ClassicAlgPolicyERZNK6CDAtom32GetSortedBondsByAttachmentNumberEvE3$_4PP6CDBondEEjT1_S8_S8_T0_
000000000024dcb4	mov	x0, x28
000000000024dcb8	mov	x1, x19
000000000024dcbc	mov	x2, x27
000000000024dcc0	mov	x3, x20
000000000024dcc4	bl	__ZNSt3__17__sort3B8ue170006INS_17_ClassicAlgPolicyERZNK6CDAtom32GetSortedBondsByAttachmentNumberEvE3$_4PP6CDBondEEjT1_S8_S8_T0_
000000000024dcc8	ldr	x8, [x24]
000000000024dccc	ldr	x9, [x19]
000000000024dcd0	str	x9, [x24]
000000000024dcd4	str	x8, [x19]
000000000024dcd8	b	0x24dcf0
000000000024dcdc	mov	x0, x19
000000000024dce0	mov	x1, x24
000000000024dce4	ldr	x2, [sp, #0x10]
000000000024dce8	mov	x3, x20
000000000024dcec	bl	__ZNSt3__17__sort3B8ue170006INS_17_ClassicAlgPolicyERZNK6CDAtom32GetSortedBondsByAttachmentNumberEvE3$_4PP6CDBondEEjT1_S8_S8_T0_
000000000024dcf0	ldr	x21, [sp, #0x18]
000000000024dcf4	ldr	w8, [sp, #0x20]
000000000024dcf8	tbnz	w8, #0x0, 0x24dd4c
000000000024dcfc	ldp	x1, x27, [x24, #-0x8]
000000000024dd00	ldr	x28, [x20]
000000000024dd04	mov	x0, x28
000000000024dd08	mov	x2, #0x0
000000000024dd0c	bl	__ZNK6CDAtom41GetInternalAttachmentPointForExternalBondEPK6CDBondPm
000000000024dd10	mov	x19, x0
000000000024dd14	mov	x0, x28
000000000024dd18	mov	x1, x27
000000000024dd1c	mov	x2, #0x0
000000000024dd20	bl	__ZNK6CDAtom41GetInternalAttachmentPointForExternalBondEPK6CDBondPm
000000000024dd24	cbz	x19, 0x24dd38
000000000024dd28	ldr	w8, [x19, #0x13c]
000000000024dd2c	cbz	x0, 0x24dd40
000000000024dd30	ldr	w9, [x0, #0x13c]
000000000024dd34	b	0x24dd44
000000000024dd38	mov	w8, #0x7fffffff
000000000024dd3c	cbnz	x0, 0x24dd30
000000000024dd40	mov	w9, #0x7fffffff
000000000024dd44	cmp	w8, w9
000000000024dd48	b.ge	0x24dfb4
000000000024dd4c	mov	x22, #0x0
000000000024dd50	ldr	x27, [x24]
000000000024dd54	add	x8, x24, x22
000000000024dd58	ldr	x1, [x8, #0x8]
000000000024dd5c	ldr	x25, [x20]
000000000024dd60	mov	x0, x25
000000000024dd64	mov	x2, #0x0
000000000024dd68	bl	__ZNK6CDAtom41GetInternalAttachmentPointForExternalBondEPK6CDBondPm
000000000024dd6c	mov	x19, x0
000000000024dd70	mov	x0, x25
000000000024dd74	mov	x1, x27
000000000024dd78	mov	x2, #0x0
000000000024dd7c	bl	__ZNK6CDAtom41GetInternalAttachmentPointForExternalBondEPK6CDBondPm
000000000024dd80	cbz	x19, 0x24dd94
000000000024dd84	ldr	w8, [x19, #0x13c]
000000000024dd88	cbz	x0, 0x24dd9c
000000000024dd8c	ldr	w9, [x0, #0x13c]
000000000024dd90	b	0x24dda0
000000000024dd94	mov	w8, #0x7fffffff
000000000024dd98	cbnz	x0, 0x24dd8c
000000000024dd9c	mov	w9, #0x7fffffff
000000000024dda0	add	x22, x22, #0x8
000000000024dda4	cmp	w8, w9
000000000024dda8	b.lt	0x24dd54
000000000024ddac	add	x24, x24, x22
000000000024ddb0	sub	x19, x24, #0x8
000000000024ddb4	mov	x26, x21
000000000024ddb8	cmp	x22, #0x8
000000000024ddbc	b.eq	0x24de14
000000000024ddc0	ldr	x1, [x26, #-0x8]!
000000000024ddc4	ldr	x25, [x20]
000000000024ddc8	mov	x0, x25
000000000024ddcc	mov	x2, #0x0
000000000024ddd0	bl	__ZNK6CDAtom41GetInternalAttachmentPointForExternalBondEPK6CDBondPm
000000000024ddd4	mov	x28, x0
000000000024ddd8	mov	x0, x25
000000000024dddc	mov	x1, x27
000000000024dde0	mov	x2, #0x0
000000000024dde4	bl	__ZNK6CDAtom41GetInternalAttachmentPointForExternalBondEPK6CDBondPm
000000000024dde8	cbz	x28, 0x24ddfc
000000000024ddec	ldr	w8, [x28, #0x13c]
000000000024ddf0	cbz	x0, 0x24de04
000000000024ddf4	ldr	w9, [x0, #0x13c]
000000000024ddf8	b	0x24de08
000000000024ddfc	mov	w8, #0x7fffffff
000000000024de00	cbnz	x0, 0x24ddf4
000000000024de04	mov	w9, #0x7fffffff
000000000024de08	cmp	w8, w9
000000000024de0c	b.ge	0x24ddc0
000000000024de10	b	0x24de70
000000000024de14	mov	x26, x21
000000000024de18	cmp	x24, x26
000000000024de1c	b.hs	0x24de70
000000000024de20	ldr	x1, [x26, #-0x8]!
000000000024de24	ldr	x25, [x20]
000000000024de28	mov	x0, x25
000000000024de2c	mov	x2, #0x0
000000000024de30	bl	__ZNK6CDAtom41GetInternalAttachmentPointForExternalBondEPK6CDBondPm
000000000024de34	mov	x28, x0
000000000024de38	mov	x0, x25
000000000024de3c	mov	x1, x27
000000000024de40	mov	x2, #0x0
000000000024de44	bl	__ZNK6CDAtom41GetInternalAttachmentPointForExternalBondEPK6CDBondPm
000000000024de48	cbz	x28, 0x24de5c
000000000024de4c	ldr	w8, [x28, #0x13c]
000000000024de50	cbz	x0, 0x24de64
000000000024de54	ldr	w9, [x0, #0x13c]
000000000024de58	b	0x24de68
000000000024de5c	mov	w8, #0x7fffffff
000000000024de60	cbnz	x0, 0x24de54
000000000024de64	mov	w9, #0x7fffffff
000000000024de68	cmp	w8, w9
000000000024de6c	b.ge	0x24de18
000000000024de70	cmp	x24, x26
000000000024de74	b.hs	0x24df3c
000000000024de78	mov	x28, x24
000000000024de7c	mov	x22, x26
000000000024de80	ldr	x8, [x28]
000000000024de84	ldr	x9, [x22]
000000000024de88	str	x9, [x28]
000000000024de8c	str	x8, [x22]
000000000024de90	ldr	x1, [x28, #0x8]!
000000000024de94	ldr	x25, [x20]
000000000024de98	mov	x0, x25
000000000024de9c	mov	x2, #0x0
000000000024dea0	bl	__ZNK6CDAtom41GetInternalAttachmentPointForExternalBondEPK6CDBondPm
000000000024dea4	mov	x19, x0
000000000024dea8	mov	x0, x25
000000000024deac	mov	x1, x27
000000000024deb0	mov	x2, #0x0
000000000024deb4	bl	__ZNK6CDAtom41GetInternalAttachmentPointForExternalBondEPK6CDBondPm
000000000024deb8	cbz	x19, 0x24decc
000000000024debc	ldr	w8, [x19, #0x13c]
000000000024dec0	cbz	x0, 0x24ded4
000000000024dec4	ldr	w9, [x0, #0x13c]
000000000024dec8	b	0x24ded8
000000000024decc	mov	w8, #0x7fffffff
000000000024ded0	cbnz	x0, 0x24dec4
000000000024ded4	mov	w9, #0x7fffffff
000000000024ded8	cmp	w8, w9
000000000024dedc	b.lt	0x24de90
000000000024dee0	ldr	x1, [x22, #-0x8]!
000000000024dee4	ldr	x25, [x20]
000000000024dee8	mov	x0, x25
000000000024deec	mov	x2, #0x0
000000000024def0	bl	__ZNK6CDAtom41GetInternalAttachmentPointForExternalBondEPK6CDBondPm
000000000024def4	mov	x19, x0
000000000024def8	mov	x0, x25
000000000024defc	mov	x1, x27
000000000024df00	mov	x2, #0x0
000000000024df04	bl	__ZNK6CDAtom41GetInternalAttachmentPointForExternalBondEPK6CDBondPm
000000000024df08	cbz	x19, 0x24df1c
000000000024df0c	ldr	w8, [x19, #0x13c]
000000000024df10	cbz	x0, 0x24df24
000000000024df14	ldr	w9, [x0, #0x13c]
000000000024df18	b	0x24df28
000000000024df1c	mov	w8, #0x7fffffff
000000000024df20	cbnz	x0, 0x24df14
000000000024df24	mov	w9, #0x7fffffff
000000000024df28	cmp	w8, w9
000000000024df2c	b.ge	0x24dee0
000000000024df30	cmp	x28, x22
000000000024df34	b.lo	0x24de80
000000000024df38	sub	x19, x28, #0x8
000000000024df3c	ldr	x22, [sp, #0x28]
000000000024df40	cmp	x19, x22
000000000024df44	b.eq	0x24df50
000000000024df48	ldr	x8, [x19]
000000000024df4c	str	x8, [x22]
000000000024df50	str	x27, [x19]
000000000024df54	cmp	x24, x26
000000000024df58	b.lo	0x24df8c
000000000024df5c	mov	x0, x22
000000000024df60	mov	x1, x19
000000000024df64	mov	x2, x20
000000000024df68	bl	__ZNSt3__127__insertion_sort_incompleteB8ue170006INS_17_ClassicAlgPolicyERZNK6CDAtom32GetSortedBondsByAttachmentNumberEvE3$_4PP6CDBondEEbT1_S8_T0_
000000000024df6c	mov	x27, x0
000000000024df70	add	x28, x19, #0x8
000000000024df74	mov	x0, x28
000000000024df78	mov	x1, x21
000000000024df7c	mov	x2, x20
000000000024df80	bl	__ZNSt3__127__insertion_sort_incompleteB8ue170006INS_17_ClassicAlgPolicyERZNK6CDAtom32GetSortedBondsByAttachmentNumberEvE3$_4PP6CDBondEEbT1_S8_T0_
000000000024df84	cbnz	w0, 0x24e21c
000000000024df88	tbnz	w27, #0x0, 0x24dc34
000000000024df8c	ldr	w8, [sp, #0x20]
000000000024df90	and	w4, w8, #0x1
000000000024df94	mov	x0, x22
000000000024df98	mov	x1, x19
000000000024df9c	mov	x2, x20
000000000024dfa0	mov	x3, x23
000000000024dfa4	bl	__ZNSt3__111__introsortINS_17_ClassicAlgPolicyERZNK6CDAtom32GetSortedBondsByAttachmentNumberEvE3$_4PP6CDBondLb0EEEvT1_S8_T0_NS_15iterator_traitsIS8_E15difference_typeEb
000000000024dfa8	str	wzr, [sp, #0x20]
000000000024dfac	add	x28, x19, #0x8
000000000024dfb0	b	0x24dc34
000000000024dfb4	ldr	x27, [x24]
000000000024dfb8	ldr	x8, [sp, #0x10]
000000000024dfbc	ldr	x26, [x8]
000000000024dfc0	ldr	x28, [x20]
000000000024dfc4	mov	x0, x28
000000000024dfc8	mov	x1, x27
```

### `void std::__1::__introsort<std::__1::_ClassicAlgPolicy, std::__1::__less<void, void>&, (anonymous namespace)::BondRank*, false>((anonymous namespace)::BondRank*, (anonymous namespace)::BondRank*, std::__1::__less<void, void>&, std::__1::iterator_traits<(anonymous namespace)::BondRank*>::difference_type, bool)`

- **符号原名**：`__ZNSt3__111__introsortINS_17_ClassicAlgPolicyERNS_6__lessIvvEEPN12_GLOBAL__N_18BondRankELb0EEEvT1_S8_T0_NS_15iterator_traitsIS8_E15difference_typeEb` (798 行)

```asm
00000000006c632c	sub	sp, sp, #0x80
00000000006c6330	stp	x28, x27, [sp, #0x20]
00000000006c6334	stp	x26, x25, [sp, #0x30]
00000000006c6338	stp	x24, x23, [sp, #0x40]
00000000006c633c	stp	x22, x21, [sp, #0x50]
00000000006c6340	stp	x20, x19, [sp, #0x60]
00000000006c6344	stp	x29, x30, [sp, #0x70]
00000000006c6348	add	x29, sp, #0x70
00000000006c634c	mov	x25, x3
00000000006c6350	mov	x22, x2
00000000006c6354	mov	x19, x1
00000000006c6358	mov	x20, x0
00000000006c635c	sub	x21, x19, #0x10
00000000006c6360	sub	x9, x19, #0x20
00000000006c6364	sub	x24, x19, #0x30
00000000006c6368	sub	x8, x19, #0x8
00000000006c636c	stp	x8, x9, [sp]
00000000006c6370	mov	x26, x20
00000000006c6374	mov	x20, x26
00000000006c6378	sub	x8, x19, x26
00000000006c637c	asr	x9, x8, #4
00000000006c6380	cmp	x9, #0x5
00000000006c6384	b.ls	0x6c6898
00000000006c6388	cmp	x8, #0x17f
00000000006c638c	b.le	0x6c6974
00000000006c6390	cbz	x22, 0x6c6aa0
00000000006c6394	sub	x22, x22, #0x1
00000000006c6398	lsr	x23, x9, #1
00000000006c639c	add	x26, x20, x23, lsl #4
00000000006c63a0	cmp	x8, #0x801
00000000006c63a4	b.lo	0x6c6458
00000000006c63a8	mov	x0, x20
00000000006c63ac	mov	x1, x26
00000000006c63b0	mov	x2, x21
00000000006c63b4	bl	__ZNSt3__17__sort3B8ue170006INS_17_ClassicAlgPolicyERNS_6__lessIvvEEPN12_GLOBAL__N_18BondRankEEEjT1_S8_S8_T0_
00000000006c63b8	add	x27, x20, #0x10
00000000006c63bc	sub	x28, x26, #0x10
00000000006c63c0	mov	x0, x27
00000000006c63c4	mov	x1, x28
00000000006c63c8	ldr	x2, [sp, #0x8]
00000000006c63cc	bl	__ZNSt3__17__sort3B8ue170006INS_17_ClassicAlgPolicyERNS_6__lessIvvEEPN12_GLOBAL__N_18BondRankEEEjT1_S8_S8_T0_
00000000006c63d0	add	x0, x20, #0x20
00000000006c63d4	add	x27, x27, x23, lsl #4
00000000006c63d8	mov	x1, x27
00000000006c63dc	mov	x2, x24
00000000006c63e0	bl	__ZNSt3__17__sort3B8ue170006INS_17_ClassicAlgPolicyERNS_6__lessIvvEEPN12_GLOBAL__N_18BondRankEEEjT1_S8_S8_T0_
00000000006c63e4	mov	x0, x28
00000000006c63e8	mov	x1, x26
00000000006c63ec	mov	x2, x27
00000000006c63f0	bl	__ZNSt3__17__sort3B8ue170006INS_17_ClassicAlgPolicyERNS_6__lessIvvEEPN12_GLOBAL__N_18BondRankEEEjT1_S8_S8_T0_
00000000006c63f4	ldr	q0, [x20]
00000000006c63f8	str	q0, [sp, #0x10]
00000000006c63fc	ldr	x8, [x26]
00000000006c6400	ldur	x9, [x26, #0x6]
00000000006c6404	stur	x9, [x20, #0x6]
00000000006c6408	str	x8, [x20]
00000000006c640c	ldr	x8, [sp, #0x10]
00000000006c6410	ldur	x9, [sp, #0x16]
00000000006c6414	stur	x9, [x26, #0x6]
00000000006c6418	str	x8, [x26]
00000000006c641c	tbnz	w25, #0x0, 0x6c646c
00000000006c6420	ldurb	w10, [x20, #-0x3]
00000000006c6424	ldrb	w8, [x20, #0xd]
00000000006c6428	cmp	w10, w8
00000000006c642c	b.ne	0x6c6474
00000000006c6430	ldurb	w11, [x20, #-0x4]
00000000006c6434	ldrb	w9, [x20, #0xc]
00000000006c6438	cmp	w11, w9
00000000006c643c	b.ne	0x6c6480
00000000006c6440	ldur	w9, [x20, #-0x8]
00000000006c6444	ldr	w12, [x20, #0x8]
00000000006c6448	cmp	w9, w12
00000000006c644c	b.lt	0x6c6484
00000000006c6450	mov	x9, x11
00000000006c6454	b	0x6c66a4
00000000006c6458	mov	x0, x26
00000000006c645c	mov	x1, x20
00000000006c6460	mov	x2, x21
00000000006c6464	bl	__ZNSt3__17__sort3B8ue170006INS_17_ClassicAlgPolicyERNS_6__lessIvvEEPN12_GLOBAL__N_18BondRankEEEjT1_S8_S8_T0_
00000000006c6468	tbz	w25, #0x0, 0x6c6420
00000000006c646c	ldrb	w10, [x20, #0xd]
00000000006c6470	b	0x6c6484
00000000006c6474	b.hs	0x6c66a0
00000000006c6478	mov	w10, #0x1
00000000006c647c	b	0x6c6484
00000000006c6480	b.ls	0x6c66a4
00000000006c6484	mov	x14, #0x0
00000000006c6488	ldr	x8, [x20]
00000000006c648c	ldr	w9, [x20, #0x8]
00000000006c6490	ldrb	w11, [x20, #0xc]
00000000006c6494	add	x12, x20, x14
00000000006c6498	ldrb	w13, [x12, #0x1d]
00000000006c649c	cmp	w13, w10
00000000006c64a0	b.ne	0x6c64c4
00000000006c64a4	ldrb	w12, [x12, #0x1c]
00000000006c64a8	cmp	w12, w11
00000000006c64ac	b.ne	0x6c64cc
00000000006c64b0	add	x12, x20, x14
00000000006c64b4	ldr	w12, [x12, #0x18]
00000000006c64b8	cmp	w12, w9
00000000006c64bc	b.lt	0x6c64d0
00000000006c64c0	b	0x6c64d8
00000000006c64c4	b.lo	0x6c64d0
00000000006c64c8	b	0x6c64d8
00000000006c64cc	b.ls	0x6c64d8
00000000006c64d0	add	x14, x14, #0x10
00000000006c64d4	b	0x6c6494
00000000006c64d8	add	x12, x20, x14
00000000006c64dc	add	x12, x12, #0x10
00000000006c64e0	mov	x13, x21
00000000006c64e4	cbz	x14, 0x6c6524
00000000006c64e8	ldrb	w14, [x13, #0xd]
00000000006c64ec	cmp	w14, w10
00000000006c64f0	b.ne	0x6c6510
00000000006c64f4	ldrb	w14, [x13, #0xc]
00000000006c64f8	cmp	w14, w11
00000000006c64fc	b.ne	0x6c6518
00000000006c6500	ldr	w14, [x13, #0x8]
00000000006c6504	cmp	w14, w9
00000000006c6508	b.ge	0x6c651c
00000000006c650c	b	0x6c657c
00000000006c6510	b.hs	0x6c651c
00000000006c6514	b	0x6c657c
00000000006c6518	b.hi	0x6c657c
00000000006c651c	sub	x13, x13, #0x10
00000000006c6520	b	0x6c64e8
00000000006c6524	mov	x13, x19
00000000006c6528	cmp	x12, x19
00000000006c652c	b.hs	0x6c657c
00000000006c6530	mov	x13, x21
00000000006c6534	ldrb	w14, [x13, #0xd]
00000000006c6538	cmp	w14, w10
00000000006c653c	b.ne	0x6c6560
00000000006c6540	ldrb	w14, [x13, #0xc]
00000000006c6544	cmp	w14, w11
00000000006c6548	b.ne	0x6c656c
00000000006c654c	ldr	w14, [x13, #0x8]
00000000006c6550	cmp	w14, w9
00000000006c6554	ccmp	x12, x13, #0x2, ge
00000000006c6558	b.lo	0x6c6574
00000000006c655c	b	0x6c657c
00000000006c6560	ccmp	x12, x13, #0x2, hs
00000000006c6564	b.lo	0x6c6574
00000000006c6568	b	0x6c657c
00000000006c656c	ccmp	x12, x13, #0x2, ls
00000000006c6570	b.hs	0x6c657c
00000000006c6574	sub	x13, x13, #0x10
00000000006c6578	b	0x6c6534
00000000006c657c	mov	x26, x12
00000000006c6580	cmp	x12, x13
00000000006c6584	b.hs	0x6c662c
00000000006c6588	mov	x14, x13
00000000006c658c	ldr	q0, [x26]
00000000006c6590	str	q0, [sp, #0x10]
00000000006c6594	ldr	x15, [x14]
00000000006c6598	ldur	x16, [x14, #0x6]
00000000006c659c	stur	x16, [x26, #0x6]
00000000006c65a0	str	x15, [x26]
00000000006c65a4	ldr	x15, [sp, #0x10]
00000000006c65a8	ldur	x16, [sp, #0x16]
00000000006c65ac	stur	x16, [x14, #0x6]
00000000006c65b0	str	x15, [x14]
00000000006c65b4	add	x26, x26, #0x10
00000000006c65b8	ldrb	w15, [x26, #0xd]
00000000006c65bc	cmp	w15, w10
00000000006c65c0	b.ne	0x6c65e0
00000000006c65c4	ldrb	w15, [x26, #0xc]
00000000006c65c8	cmp	w15, w11
00000000006c65cc	b.ne	0x6c65e8
00000000006c65d0	ldr	w15, [x26, #0x8]
00000000006c65d4	cmp	w15, w9
00000000006c65d8	b.lt	0x6c65b4
00000000006c65dc	b	0x6c65fc
00000000006c65e0	b.lo	0x6c65b4
00000000006c65e4	b	0x6c65fc
00000000006c65e8	b.hi	0x6c65b4
00000000006c65ec	b	0x6c65fc
00000000006c65f0	b.hs	0x6c65fc
00000000006c65f4	b	0x6c6624
00000000006c65f8	b.hi	0x6c6624
00000000006c65fc	sub	x14, x14, #0x10
00000000006c6600	ldrb	w15, [x14, #0xd]
00000000006c6604	cmp	w15, w10
00000000006c6608	b.ne	0x6c65f0
00000000006c660c	ldrb	w15, [x14, #0xc]
00000000006c6610	cmp	w15, w11
00000000006c6614	b.ne	0x6c65f8
00000000006c6618	ldr	w15, [x14, #0x8]
00000000006c661c	cmp	w15, w9
00000000006c6620	b.ge	0x6c65fc
00000000006c6624	cmp	x26, x14
00000000006c6628	b.lo	0x6c658c
00000000006c662c	sub	x27, x26, #0x10
00000000006c6630	cmp	x27, x20
00000000006c6634	b.eq	0x6c6648
00000000006c6638	ldr	x14, [x27]
00000000006c663c	ldur	x15, [x27, #0x6]
00000000006c6640	stur	x15, [x20, #0x6]
00000000006c6644	str	x14, [x20]
00000000006c6648	stur	x8, [x26, #-0x10]
00000000006c664c	stur	w9, [x26, #-0x8]
00000000006c6650	sturb	w11, [x26, #-0x4]
00000000006c6654	sturb	w10, [x26, #-0x3]
00000000006c6658	cmp	x12, x13
00000000006c665c	b.lo	0x6c6684
00000000006c6660	mov	x0, x20
00000000006c6664	mov	x1, x27
00000000006c6668	bl	__ZNSt3__127__insertion_sort_incompleteB8ue170006INS_17_ClassicAlgPolicyERNS_6__lessIvvEEPN12_GLOBAL__N_18BondRankEEEbT1_S8_T0_
00000000006c666c	mov	x28, x0
00000000006c6670	mov	x0, x26
00000000006c6674	mov	x1, x19
00000000006c6678	bl	__ZNSt3__127__insertion_sort_incompleteB8ue170006INS_17_ClassicAlgPolicyERNS_6__lessIvvEEPN12_GLOBAL__N_18BondRankEEEbT1_S8_T0_
00000000006c667c	cbnz	w0, 0x6c688c
00000000006c6680	tbnz	w28, #0x0, 0x6c6374
00000000006c6684	and	w3, w25, #0x1
00000000006c6688	mov	x0, x20
00000000006c668c	mov	x1, x27
00000000006c6690	mov	x2, x22
00000000006c6694	bl	__ZNSt3__111__introsortINS_17_ClassicAlgPolicyERNS_6__lessIvvEEPN12_GLOBAL__N_18BondRankELb0EEEvT1_S8_T0_NS_15iterator_traitsIS8_E15difference_typeEb
00000000006c6698	mov	w25, #0x0
00000000006c669c	b	0x6c6374
00000000006c66a0	ldrb	w9, [x20, #0xc]
00000000006c66a4	ldr	w10, [x20, #0x8]
00000000006c66a8	ldurb	w12, [x19, #-0x3]
00000000006c66ac	cmp	w8, w12
00000000006c66b0	b.ne	0x6c66d0
00000000006c66b4	ldurb	w11, [x19, #-0x4]
00000000006c66b8	cmp	w9, w11
00000000006c66bc	b.ne	0x6c6714
00000000006c66c0	ldur	w11, [x19, #-0x8]
00000000006c66c4	cmp	w10, w11
00000000006c66c8	b.lt	0x6c66d4
00000000006c66cc	b	0x6c6718
00000000006c66d0	b.hs	0x6c6718
00000000006c66d4	add	x26, x20, #0x10
00000000006c66d8	ldrb	w11, [x26, #0xd]
00000000006c66dc	cmp	w8, w11
00000000006c66e0	b.ne	0x6c6700
00000000006c66e4	ldrb	w11, [x26, #0xc]
00000000006c66e8	cmp	w9, w11
00000000006c66ec	b.ne	0x6c6708
00000000006c66f0	ldr	w11, [x26, #0x8]
00000000006c66f4	cmp	w10, w11
00000000006c66f8	b.ge	0x6c670c
00000000006c66fc	b	0x6c6760
00000000006c6700	b.hs	0x6c670c
00000000006c6704	b	0x6c6760
00000000006c6708	b.hi	0x6c6760
00000000006c670c	add	x26, x26, #0x10
00000000006c6710	b	0x6c66d8
```

### `void std::__1::__introsort<std::__1::_ClassicAlgPolicy, RingFinder::SelectCycles()::$_0&, boost::dynamic_bitset<unsigned long, std::__1::allocator<unsigned long>>*, false>(boost::dynamic_bitset<unsigned long, std::__1::allocator<unsigned long>>*, boost::dynamic_bitset<unsigned long, std::__1::allocator<unsigned long>>*, RingFinder::SelectCycles()::$_0&, std::__1::iterator_traits<boost::dynamic_bitset<unsigned long, std::__1::allocator<unsigned long>>*>::difference_type, bool)`

- **符号原名**：`__ZNSt3__111__introsortINS_17_ClassicAlgPolicyERZN10RingFinder12SelectCyclesEvE3$_0PN5boost14dynamic_bitsetImNS_9allocatorImEEEELb0EEEvT1_SB_T0_NS_15iterator_traitsISB_E15difference_typeEb` (792 行)

```asm
0000000000390fac	sub	sp, sp, #0xc0
0000000000390fb0	stp	x28, x27, [sp, #0x60]
0000000000390fb4	stp	x26, x25, [sp, #0x70]
0000000000390fb8	stp	x24, x23, [sp, #0x80]
0000000000390fbc	stp	x22, x21, [sp, #0x90]
0000000000390fc0	stp	x20, x19, [sp, #0xa0]
0000000000390fc4	stp	x29, x30, [sp, #0xb0]
0000000000390fc8	add	x29, sp, #0xb0
0000000000390fcc	mov	x26, x3
0000000000390fd0	mov	x22, x2
0000000000390fd4	mov	x20, x0
0000000000390fd8	sub	x21, x1, #0x20
0000000000390fdc	sub	x8, x1, #0x40
0000000000390fe0	stp	x1, x8, [sp, #0x10]
0000000000390fe4	sub	x8, x1, #0x60
0000000000390fe8	str	x8, [sp, #0x8]
0000000000390fec	mov	x25, x20
0000000000390ff0	mov	x20, x25
0000000000390ff4	ldr	x28, [sp, #0x10]
0000000000390ff8	sub	x27, x28, x25
0000000000390ffc	asr	x25, x27, #5
0000000000391000	cmp	x25, #0x5
0000000000391004	b.ls	0x3914ac
0000000000391008	cmp	x27, #0x2ff
000000000039100c	b.le	0x39156c
0000000000391010	cbz	x22, 0x391698
0000000000391014	sub	x22, x22, #0x1
0000000000391018	lsr	x19, x25, #1
000000000039101c	add	x25, x20, x19, lsl #5
0000000000391020	cmp	x27, #0x1, lsl #12
0000000000391024	b.ls	0x3910a0
0000000000391028	mov	x0, x20
000000000039102c	mov	x1, x25
0000000000391030	mov	x2, x21
0000000000391034	bl	__ZNSt3__17__sort3B8ue170006INS_17_ClassicAlgPolicyERZN10RingFinder12SelectCyclesEvE3$_0PN5boost14dynamic_bitsetImNS_9allocatorImEEEEEEjT1_SB_SB_T0_
0000000000391038	add	x27, x20, #0x20
000000000039103c	sub	x28, x25, #0x20
0000000000391040	mov	x0, x27
0000000000391044	mov	x1, x28
0000000000391048	ldr	x2, [sp, #0x18]
000000000039104c	bl	__ZNSt3__17__sort3B8ue170006INS_17_ClassicAlgPolicyERZN10RingFinder12SelectCyclesEvE3$_0PN5boost14dynamic_bitsetImNS_9allocatorImEEEEEEjT1_SB_SB_T0_
0000000000391050	add	x0, x20, #0x40
0000000000391054	add	x27, x27, x19, lsl #5
0000000000391058	mov	x1, x27
000000000039105c	ldr	x2, [sp, #0x8]
0000000000391060	bl	__ZNSt3__17__sort3B8ue170006INS_17_ClassicAlgPolicyERZN10RingFinder12SelectCyclesEvE3$_0PN5boost14dynamic_bitsetImNS_9allocatorImEEEEEEjT1_SB_SB_T0_
0000000000391064	mov	x0, x28
0000000000391068	ldr	x28, [sp, #0x10]
000000000039106c	mov	x1, x25
0000000000391070	mov	x2, x27
0000000000391074	bl	__ZNSt3__17__sort3B8ue170006INS_17_ClassicAlgPolicyERZN10RingFinder12SelectCyclesEvE3$_0PN5boost14dynamic_bitsetImNS_9allocatorImEEEEEEjT1_SB_SB_T0_
0000000000391078	ldp	x8, x9, [x20]
000000000039107c	ldp	x10, x11, [x25]
0000000000391080	stp	x10, x11, [x20]
0000000000391084	stp	x8, x9, [x25]
0000000000391088	ldp	x8, x9, [x20, #0x10]
000000000039108c	ldp	x10, x11, [x25, #0x10]
0000000000391090	stp	x10, x11, [x20, #0x10]
0000000000391094	stp	x8, x9, [x25, #0x10]
0000000000391098	tbz	w26, #0x0, 0x3910b4
000000000039109c	b	0x3910d0
00000000003910a0	mov	x0, x25
00000000003910a4	mov	x1, x20
00000000003910a8	mov	x2, x21
00000000003910ac	bl	__ZNSt3__17__sort3B8ue170006INS_17_ClassicAlgPolicyERZN10RingFinder12SelectCyclesEvE3$_0PN5boost14dynamic_bitsetImNS_9allocatorImEEEEEEjT1_SB_SB_T0_
00000000003910b0	tbnz	w26, #0x0, 0x3910d0
00000000003910b4	sub	x0, x20, #0x20
00000000003910b8	bl	__ZNK5boost14dynamic_bitsetImNSt3__19allocatorImEEE5countEv
00000000003910bc	mov	x25, x0
00000000003910c0	mov	x0, x20
00000000003910c4	bl	__ZNK5boost14dynamic_bitsetImNSt3__19allocatorImEEE5countEv
00000000003910c8	cmp	x25, x0
00000000003910cc	b.hs	0x3912d0
00000000003910d0	mov	x19, #0x0
00000000003910d4	ldp	x8, x9, [x20]
00000000003910d8	stp	x8, x9, [sp, #0x40]
00000000003910dc	ldp	x8, x9, [x20, #0x10]
00000000003910e0	str	x8, [sp, #0x50]
00000000003910e4	stp	xzr, xzr, [x20]
00000000003910e8	str	xzr, [x20, #0x10]
00000000003910ec	str	x9, [sp, #0x58]
00000000003910f0	str	xzr, [x20, #0x18]
00000000003910f4	add	x19, x19, #0x20
00000000003910f8	add	x0, x19, x20
00000000003910fc	bl	__ZNK5boost14dynamic_bitsetImNSt3__19allocatorImEEE5countEv
0000000000391100	mov	x25, x0
0000000000391104	add	x0, sp, #0x40
0000000000391108	bl	__ZNK5boost14dynamic_bitsetImNSt3__19allocatorImEEE5countEv
000000000039110c	cmp	x25, x0
0000000000391110	b.lo	0x3910f4
0000000000391114	add	x24, x20, x19
0000000000391118	mov	x27, x28
000000000039111c	cmp	x19, #0x20
0000000000391120	b.eq	0x391148
0000000000391124	sub	x27, x27, #0x20
0000000000391128	mov	x0, x27
000000000039112c	bl	__ZNK5boost14dynamic_bitsetImNSt3__19allocatorImEEE5countEv
0000000000391130	mov	x25, x0
0000000000391134	add	x0, sp, #0x40
0000000000391138	bl	__ZNK5boost14dynamic_bitsetImNSt3__19allocatorImEEE5countEv
000000000039113c	cmp	x25, x0
0000000000391140	b.hs	0x391124
0000000000391144	b	0x391174
0000000000391148	mov	x27, x28
000000000039114c	cmp	x24, x27
0000000000391150	b.hs	0x391174
0000000000391154	sub	x27, x27, #0x20
0000000000391158	mov	x0, x27
000000000039115c	bl	__ZNK5boost14dynamic_bitsetImNSt3__19allocatorImEEE5countEv
0000000000391160	mov	x25, x0
0000000000391164	add	x0, sp, #0x40
0000000000391168	bl	__ZNK5boost14dynamic_bitsetImNSt3__19allocatorImEEE5countEv
000000000039116c	cmp	x25, x0
0000000000391170	b.hs	0x39114c
0000000000391174	mov	x25, x24
0000000000391178	cmp	x24, x27
000000000039117c	b.hs	0x39120c
0000000000391180	mov	x28, x27
0000000000391184	ldr	x8, [x25]
0000000000391188	ldr	x9, [x28]
000000000039118c	str	x9, [x25]
0000000000391190	str	x8, [x28]
0000000000391194	ldr	x8, [x25, #0x8]
0000000000391198	ldr	x9, [x28, #0x8]
000000000039119c	str	x9, [x25, #0x8]
00000000003911a0	str	x8, [x28, #0x8]
00000000003911a4	ldr	x8, [x25, #0x10]
00000000003911a8	ldr	x9, [x28, #0x10]
00000000003911ac	str	x9, [x25, #0x10]
00000000003911b0	str	x8, [x28, #0x10]
00000000003911b4	ldr	x8, [x25, #0x18]
00000000003911b8	ldr	x9, [x28, #0x18]
00000000003911bc	str	x9, [x25, #0x18]
00000000003911c0	str	x8, [x28, #0x18]
00000000003911c4	add	x25, x25, #0x20
00000000003911c8	mov	x0, x25
00000000003911cc	bl	__ZNK5boost14dynamic_bitsetImNSt3__19allocatorImEEE5countEv
00000000003911d0	mov	x23, x0
00000000003911d4	add	x0, sp, #0x40
00000000003911d8	bl	__ZNK5boost14dynamic_bitsetImNSt3__19allocatorImEEE5countEv
00000000003911dc	cmp	x23, x0
00000000003911e0	b.lo	0x3911c4
00000000003911e4	sub	x28, x28, #0x20
00000000003911e8	mov	x0, x28
00000000003911ec	bl	__ZNK5boost14dynamic_bitsetImNSt3__19allocatorImEEE5countEv
00000000003911f0	mov	x23, x0
00000000003911f4	add	x0, sp, #0x40
00000000003911f8	bl	__ZNK5boost14dynamic_bitsetImNSt3__19allocatorImEEE5countEv
00000000003911fc	cmp	x23, x0
0000000000391200	b.hs	0x3911e4
0000000000391204	cmp	x25, x28
0000000000391208	b.lo	0x391184
000000000039120c	sub	x28, x25, #0x20
0000000000391210	cmp	x28, x20
0000000000391214	b.eq	0x391230
0000000000391218	mov	x0, x20
000000000039121c	mov	x1, x28
0000000000391220	bl	__ZNSt3__16vectorImNS_9allocatorImEEE13__move_assignERS3_NS_17integral_constantIbLb1EEE
0000000000391224	ldur	x8, [x25, #-0x8]
0000000000391228	str	x8, [x20, #0x18]
000000000039122c	stur	xzr, [x25, #-0x8]
0000000000391230	add	x8, sp, #0x40
0000000000391234	cmp	x8, x28
0000000000391238	b.eq	0x391278
000000000039123c	ldr	x0, [x28]
0000000000391240	cbz	x0, 0x391254
0000000000391244	stur	x0, [x25, #-0x18]
0000000000391248	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000039124c	stp	xzr, xzr, [x28]
0000000000391250	str	xzr, [x28, #0x10]
0000000000391254	ldr	x8, [sp, #0x40]
0000000000391258	stur	x8, [x25, #-0x20]
000000000039125c	ldr	x8, [sp, #0x48]
0000000000391260	stur	x8, [x25, #-0x18]
0000000000391264	ldr	x8, [sp, #0x50]
0000000000391268	stur	x8, [x25, #-0x10]
000000000039126c	ldr	x8, [sp, #0x58]
0000000000391270	stur	x8, [x25, #-0x8]
0000000000391274	b	0x391288
0000000000391278	ldr	x0, [sp, #0x40]
000000000039127c	cbz	x0, 0x391288
0000000000391280	str	x0, [sp, #0x48]
0000000000391284	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000391288	cmp	x24, x27
000000000039128c	b.lo	0x3912b4
0000000000391290	mov	x0, x20
0000000000391294	mov	x1, x28
0000000000391298	bl	__ZNSt3__127__insertion_sort_incompleteB8ue170006INS_17_ClassicAlgPolicyERZN10RingFinder12SelectCyclesEvE3$_0PN5boost14dynamic_bitsetImNS_9allocatorImEEEEEEbT1_SB_T0_
000000000039129c	mov	x27, x0
00000000003912a0	mov	x0, x25
00000000003912a4	ldr	x1, [sp, #0x10]
00000000003912a8	bl	__ZNSt3__127__insertion_sort_incompleteB8ue170006INS_17_ClassicAlgPolicyERZN10RingFinder12SelectCyclesEvE3$_0PN5boost14dynamic_bitsetImNS_9allocatorImEEEEEEbT1_SB_T0_
00000000003912ac	cbnz	w0, 0x3914a0
00000000003912b0	tbnz	w27, #0x0, 0x390ff0
00000000003912b4	and	w3, w26, #0x1
00000000003912b8	mov	x0, x20
00000000003912bc	mov	x1, x28
00000000003912c0	mov	x2, x22
00000000003912c4	bl	__ZNSt3__111__introsortINS_17_ClassicAlgPolicyERZN10RingFinder12SelectCyclesEvE3$_0PN5boost14dynamic_bitsetImNS_9allocatorImEEEELb0EEEvT1_SB_T0_NS_15iterator_traitsISB_E15difference_typeEb
00000000003912c8	mov	w26, #0x0
00000000003912cc	b	0x390ff0
00000000003912d0	ldp	x8, x9, [x20]
00000000003912d4	stp	x8, x9, [sp, #0x40]
00000000003912d8	ldp	x8, x9, [x20, #0x10]
00000000003912dc	str	x8, [sp, #0x50]
00000000003912e0	stp	xzr, xzr, [x20]
00000000003912e4	str	xzr, [x20, #0x10]
00000000003912e8	str	x9, [sp, #0x58]
00000000003912ec	str	xzr, [x20, #0x18]
00000000003912f0	add	x0, sp, #0x40
00000000003912f4	bl	__ZNK5boost14dynamic_bitsetImNSt3__19allocatorImEEE5countEv
00000000003912f8	mov	x25, x0
00000000003912fc	mov	x0, x21
0000000000391300	bl	__ZNK5boost14dynamic_bitsetImNSt3__19allocatorImEEE5countEv
0000000000391304	cmp	x25, x0
0000000000391308	b.hs	0x391334
000000000039130c	mov	x25, x20
0000000000391310	add	x25, x25, #0x20
0000000000391314	add	x0, sp, #0x40
0000000000391318	bl	__ZNK5boost14dynamic_bitsetImNSt3__19allocatorImEEE5countEv
000000000039131c	mov	x26, x0
0000000000391320	mov	x0, x25
0000000000391324	bl	__ZNK5boost14dynamic_bitsetImNSt3__19allocatorImEEE5countEv
0000000000391328	cmp	x26, x0
000000000039132c	b.hs	0x391310
0000000000391330	b	0x391364
0000000000391334	add	x8, x20, #0x20
0000000000391338	mov	x25, x8
000000000039133c	cmp	x8, x28
0000000000391340	b.hs	0x391364
0000000000391344	add	x0, sp, #0x40
0000000000391348	bl	__ZNK5boost14dynamic_bitsetImNSt3__19allocatorImEEE5countEv
000000000039134c	mov	x26, x0
0000000000391350	mov	x0, x25
0000000000391354	bl	__ZNK5boost14dynamic_bitsetImNSt3__19allocatorImEEE5countEv
0000000000391358	add	x8, x25, #0x20
000000000039135c	cmp	x26, x0
0000000000391360	b.hs	0x391338
0000000000391364	mov	x26, x28
0000000000391368	cmp	x25, x28
000000000039136c	b.hs	0x391418
0000000000391370	mov	x26, x28
0000000000391374	sub	x26, x26, #0x20
0000000000391378	add	x0, sp, #0x40
000000000039137c	bl	__ZNK5boost14dynamic_bitsetImNSt3__19allocatorImEEE5countEv
0000000000391380	mov	x27, x0
0000000000391384	mov	x0, x26
0000000000391388	bl	__ZNK5boost14dynamic_bitsetImNSt3__19allocatorImEEE5countEv
000000000039138c	cmp	x27, x0
0000000000391390	b.lo	0x391374
```

### `WriteOneMoleculeProperty(ccMolecule const*, ccMoleculeProperty*, ccMoleculeProperty*, std::__1::vector<MDLConnTabSGroup, std::__1::allocator<MDLConnTabSGroup>>&, std::__1::map<ccMoleculeProperty*, int, std::__1::less<ccMoleculeProperty*>, std::__1::allocator<std::__1::pair<ccMoleculeProperty* const, int>>>&, std::__1::map<int, int, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, int>>>&, ccCoordScaler_BondLength const&)`

- **符号原名**：`__ZL24WriteOneMoleculePropertyPK10ccMoleculeP18ccMoleculePropertyS3_RNSt3__16vectorI16MDLConnTabSGroupNS4_9allocatorIS6_EEEERNS4_3mapIS3_iNS4_4lessIS3_EENS7_INS4_4pairIKS3_iEEEEEERNSB_IiiNSC_IiEENS7_INSE_IKiiEEEEEERK24ccCoordScaler_BondLength` (786 行)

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

### `MapTwoGroups(CdSelection const&, bool, CDObjectSet<CDAtom> const&, CDObjectSet<CDAtom> const&, CDObjectSet<CDBond> const&, CDObjectSet<CDBond> const&, CDObjectSet<CDObject> const&, CDObjectSet<CDObject> const&, bool, bool)`

- **符号原名**：`__ZL12MapTwoGroupsRK11CdSelectionbRK11CDObjectSetI6CDAtomES6_RKS2_I6CDBondESA_RKS2_I8CDObjectESE_bb` (780 行)

```asm
00000000001b85a8	stp	x28, x27, [sp, #-0x60]!
00000000001b85ac	stp	x26, x25, [sp, #0x10]
00000000001b85b0	stp	x24, x23, [sp, #0x20]
00000000001b85b4	stp	x22, x21, [sp, #0x30]
00000000001b85b8	stp	x20, x19, [sp, #0x40]
00000000001b85bc	stp	x29, x30, [sp, #0x50]
00000000001b85c0	add	x29, sp, #0x50
00000000001b85c4	sub	sp, sp, #0x6a0
00000000001b85c8	mov	x23, x7
00000000001b85cc	mov	x24, x6
00000000001b85d0	mov	x26, x5
00000000001b85d4	mov	x27, x4
00000000001b85d8	str	x3, [sp, #0x28]
00000000001b85dc	mov	x21, x2
00000000001b85e0	str	w1, [sp, #0x4]
00000000001b85e4	mov	x28, x0
00000000001b85e8	ldr	x8, [x0]
00000000001b85ec	ldr	x8, [x8, #0x98]
00000000001b85f0	blr	x8
00000000001b85f4	mov	x25, x0
00000000001b85f8	adrp	x8, 1235 ; 0x68b000
00000000001b85fc	add	x8, x8, #0x6f8
00000000001b8600	add	x8, x8, #0x10
00000000001b8604	sub	x9, x29, #0x78
00000000001b8608	add	x10, x9, #0x8
00000000001b860c	str	x10, [sp, #0x8]
00000000001b8610	add	x9, x9, #0x10
00000000001b8614	stp	xzr, xzr, [x29, #-0x68]
00000000001b8618	stp	x8, x9, [x29, #-0x78]
00000000001b861c	ldr	x8, [x0, #0xdd0]
00000000001b8620	str	x0, [sp, #0x20]
00000000001b8624	cbz	x8, 0x1b8840
00000000001b8628	ldp	x10, x9, [x8, #0x30]
00000000001b862c	sub	x9, x9, x10
00000000001b8630	lsr	x9, x9, #3
00000000001b8634	mov	w20, #0xcccd
00000000001b8638	movk	w20, #0xcccc, lsl #16
00000000001b863c	mul	w9, w9, w20
00000000001b8640	cmp	w9, #0x1
00000000001b8644	b.lt	0x1b8840
00000000001b8648	add	x9, sp, #0x420
00000000001b864c	add	x9, x9, #0x8
00000000001b8650	str	xzr, [sp, #0x430]
00000000001b8654	str	xzr, [sp, #0x428]
00000000001b8658	str	x9, [sp, #0x420]
00000000001b865c	ldp	x10, x9, [x8, #0x18]
00000000001b8660	sub	x9, x9, x10
00000000001b8664	lsr	x9, x9, #3
00000000001b8668	mul	w9, w9, w20
00000000001b866c	cmp	w9, #0x1
00000000001b8670	cset	w10, lt
00000000001b8674	ldr	w11, [sp, #0x4]
00000000001b8678	eor	w11, w11, #0x1
00000000001b867c	orr	w10, w11, w10
00000000001b8680	add	w19, w9, w10
00000000001b8684	cbz	x8, 0x1b86c4
00000000001b8688	ldp	x10, x9, [x8, #0x18]
00000000001b868c	sub	x9, x9, x10
00000000001b8690	lsr	x9, x9, #3
00000000001b8694	mul	w9, w9, w20
00000000001b8698	ldp	x11, x10, [x8, #0x30]
00000000001b869c	sub	x10, x10, x11
00000000001b86a0	lsr	x10, x10, #3
00000000001b86a4	madd	w9, w10, w20, w9
00000000001b86a8	cmp	w19, w9
00000000001b86ac	b.gt	0x1b8778
00000000001b86b0	add	x0, x8, #0x8
00000000001b86b4	mov	x1, x19
00000000001b86b8	bl	__ZNK14MappedAtomList18GetFirstMappedAtomEi
00000000001b86bc	mov	x1, x0
00000000001b86c0	b	0x1b86d0
00000000001b86c4	cmp	w19, #0x0
00000000001b86c8	b.gt	0x1b8778
00000000001b86cc	mov	x1, #0x0
00000000001b86d0	ldr	x8, [x1, #0x70]
00000000001b86d4	ldr	x8, [x8, #0xdd0]
00000000001b86d8	cbz	x8, 0x1b86ec
00000000001b86dc	add	x0, x8, #0x8
00000000001b86e0	bl	__ZNK14MappedAtomList14GetMappedAtomsEPK6CDAtom
00000000001b86e4	mov	x25, x0
00000000001b86e8	b	0x1b86f0
00000000001b86ec	mov	x25, #0x0
00000000001b86f0	ldr	x22, [x25], #0x8
00000000001b86f4	cmp	x22, x25
00000000001b86f8	b.eq	0x1b8764
00000000001b86fc	ldr	x1, [x22, #0x20]
00000000001b8700	ldr	x8, [x28]
00000000001b8704	ldr	x8, [x8, #0x68]
00000000001b8708	mov	x0, x28
00000000001b870c	blr	x8
00000000001b8710	cbz	w0, 0x1b872c
00000000001b8714	ldr	x8, [x22, #0x20]
00000000001b8718	str	x8, [sp, #0x1c8]
00000000001b871c	add	x0, sp, #0x420
00000000001b8720	add	x1, sp, #0x1c8
00000000001b8724	add	x2, sp, #0x1c8
00000000001b8728	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
00000000001b872c	ldr	x9, [x22, #0x8]
00000000001b8730	cbz	x9, 0x1b8744
00000000001b8734	mov	x8, x9
00000000001b8738	ldr	x9, [x9]
00000000001b873c	cbnz	x9, 0x1b8734
00000000001b8740	b	0x1b8758
00000000001b8744	ldr	x8, [x22, #0x10]
00000000001b8748	ldr	x9, [x8]
00000000001b874c	cmp	x9, x22
00000000001b8750	mov	x22, x8
00000000001b8754	b.ne	0x1b8744
00000000001b8758	mov	x22, x8
00000000001b875c	cmp	x8, x25
00000000001b8760	b.ne	0x1b86fc
00000000001b8764	add	w19, w19, #0x1
00000000001b8768	ldr	x25, [sp, #0x20]
00000000001b876c	ldr	x8, [x25, #0xdd0]
00000000001b8770	cbnz	x8, 0x1b8688
00000000001b8774	b	0x1b86c4
00000000001b8778	add	x8, sp, #0x1c8
00000000001b877c	add	x0, sp, #0x420
00000000001b8780	bl	__Z8Alpha_ABRK11CDObjectSetI6CDAtomE
00000000001b8784	add	x0, sp, #0xb0
00000000001b8788	mov	x1, x27
00000000001b878c	bl	__ZNSt3__13setIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEEC2B8ue170006ERKS7_
00000000001b8790	add	x0, sp, #0xb0
00000000001b8794	mov	x1, x26
00000000001b8798	bl	__ZN5CDSetI6CDBond16CDInstanceIDLessIS0_EE5UnionERKS3_
00000000001b879c	add	x19, sp, #0x1c8
00000000001b87a0	add	x0, sp, #0x1c8
00000000001b87a4	add	x1, sp, #0xb0
00000000001b87a8	bl	__ZN5CDSetI6CDBond16CDInstanceIDLessIS0_EE12IntersectionERKS3_
00000000001b87ac	ldr	x20, [sp, #0x1c8]
00000000001b87b0	add	x19, x19, #0x8
00000000001b87b4	cmp	x20, x19
00000000001b87b8	b.eq	0x1b881c
00000000001b87bc	ldr	x1, [x20, #0x20]
00000000001b87c0	ldr	w8, [x1, #0x114]
00000000001b87c4	cbz	w8, 0x1b87e4
00000000001b87c8	sub	x0, x29, #0x78
00000000001b87cc	bl	__ZN11AddUndoBondclEP6CDBond
00000000001b87d0	ldr	x0, [x20, #0x20]
00000000001b87d4	str	wzr, [x0, #0x114]
00000000001b87d8	ldr	x8, [x0]
00000000001b87dc	ldr	x8, [x8, #0xb0]
00000000001b87e0	blr	x8
00000000001b87e4	ldr	x9, [x20, #0x8]
00000000001b87e8	cbz	x9, 0x1b87fc
00000000001b87ec	mov	x8, x9
00000000001b87f0	ldr	x9, [x9]
00000000001b87f4	cbnz	x9, 0x1b87ec
00000000001b87f8	b	0x1b8810
00000000001b87fc	ldr	x8, [x20, #0x10]
00000000001b8800	ldr	x9, [x8]
00000000001b8804	cmp	x9, x20
00000000001b8808	mov	x20, x8
00000000001b880c	b.ne	0x1b87fc
00000000001b8810	mov	x20, x8
00000000001b8814	cmp	x8, x19
00000000001b8818	b.ne	0x1b87bc
00000000001b881c	ldr	x1, [sp, #0xb8]
00000000001b8820	add	x0, sp, #0xb0
00000000001b8824	bl	__ZNSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000001b8828	ldr	x1, [sp, #0x1d0]
00000000001b882c	add	x0, sp, #0x1c8
00000000001b8830	bl	__ZNSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000001b8834	ldr	x1, [sp, #0x428]
00000000001b8838	add	x0, sp, #0x420
00000000001b883c	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000001b8840	add	x0, sp, #0x420
00000000001b8844	mov	x1, x25
00000000001b8848	mov	x2, x24
00000000001b884c	mov	w3, #0x0
00000000001b8850	bl	__ZN14CdSetSelectionC2EPK4PageRK11CDObjectSetI8CDObjectEb
00000000001b8854	add	x0, sp, #0x1c8
00000000001b8858	mov	x1, x25
00000000001b885c	mov	x2, x23
00000000001b8860	mov	w3, #0x0
00000000001b8864	bl	__ZN14CdSetSelectionC2EPK4PageRK11CDObjectSetI8CDObjectEb
00000000001b8868	add	x0, sp, #0x420
00000000001b886c	mov	x1, #0x0
00000000001b8870	bl	__ZNK11CdSelection13GetCcMoleculeEP20DerivedAtomBondTable
00000000001b8874	mov	x23, x0
00000000001b8878	add	x0, sp, #0x1c8
00000000001b887c	mov	x1, #0x0
00000000001b8880	bl	__ZNK11CdSelection13GetCcMoleculeEP20DerivedAtomBondTable
00000000001b8884	cbz	x23, 0x1b8ff8
00000000001b8888	mov	x19, x0
00000000001b888c	cbz	x0, 0x1b8ff8
00000000001b8890	add	x0, sp, #0xb0
00000000001b8894	bl	0x5735d4 ; symbol stub for: __ZN10ccReactionC1Ev
00000000001b8898	add	x0, sp, #0xb0
00000000001b889c	mov	x1, x23
00000000001b88a0	mov	w2, #0x1
00000000001b88a4	mov	w3, #0x0
00000000001b88a8	mov	w4, #0x0
00000000001b88ac	bl	0x5735bc ; symbol stub for: __ZN10ccReaction30AddComponentUsingComponentMaskEPK10ccMoleculeh17TransferOwnershipb
00000000001b88b0	str	x0, [sp, #0x18]
00000000001b88b4	add	x0, sp, #0xb0
00000000001b88b8	mov	x1, x19
00000000001b88bc	mov	w2, #0x2
00000000001b88c0	mov	w3, #0x0
00000000001b88c4	mov	w4, #0x0
00000000001b88c8	bl	0x5735bc ; symbol stub for: __ZN10ccReaction30AddComponentUsingComponentMaskEPK10ccMoleculeh17TransferOwnershipb
00000000001b88cc	mov	x23, x0
00000000001b88d0	ldr	x8, [x25, #0xdd0]
00000000001b88d4	cbz	x8, 0x1b8a38
00000000001b88d8	add	x20, x21, #0x8
00000000001b88dc	ldr	x9, [sp, #0x28]
00000000001b88e0	add	x22, x9, #0x8
00000000001b88e4	mov	w26, #0x1
00000000001b88e8	mov	w24, #0xcccd
00000000001b88ec	movk	w24, #0xcccc, lsl #16
00000000001b88f0	ldp	x10, x9, [x8, #0x18]
00000000001b88f4	sub	x9, x9, x10
00000000001b88f8	lsr	x9, x9, #3
00000000001b88fc	mul	w9, w9, w24
00000000001b8900	cmp	w26, w9
00000000001b8904	b.gt	0x1b8a38
00000000001b8908	add	x0, x8, #0x8
00000000001b890c	mov	x1, x26
00000000001b8910	bl	__ZNK14MappedAtomList18GetFirstMappedAtomEi
00000000001b8914	ldr	x8, [x0, #0x70]
00000000001b8918	ldr	x8, [x8, #0xdd0]
00000000001b891c	cbz	x8, 0x1b8934
00000000001b8920	mov	x1, x0
00000000001b8924	add	x0, x8, #0x8
00000000001b8928	bl	__ZNK14MappedAtomList14GetMappedAtomsEPK6CDAtom
00000000001b892c	mov	x28, x0
00000000001b8930	b	0x1b8938
00000000001b8934	mov	x28, #0x0
00000000001b8938	ldr	x25, [x28], #0x8
00000000001b893c	cmp	x25, x28
00000000001b8940	b.eq	0x1b8a28
00000000001b8944	mov	x27, #0x0
00000000001b8948	mov	x19, #0x0
00000000001b894c	ldr	x8, [x25, #0x20]
00000000001b8950	str	x8, [sp, #0x70]
00000000001b8954	cbz	x8, 0x1b8974
00000000001b8958	add	x1, sp, #0x70
00000000001b895c	mov	x0, x21
00000000001b8960	bl	__ZNKSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE4findIPKS1_EENS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEERKT_
00000000001b8964	ldr	x8, [x25, #0x20]
00000000001b8968	cmp	x20, x0
00000000001b896c	b.eq	0x1b89b0
00000000001b8970	mov	x27, x8
00000000001b8974	ldr	x9, [x25, #0x8]
00000000001b8978	cbz	x9, 0x1b898c
00000000001b897c	mov	x8, x9
00000000001b8980	ldr	x9, [x9]
00000000001b8984	cbnz	x9, 0x1b897c
00000000001b8988	b	0x1b89a0
00000000001b898c	ldr	x8, [x25, #0x10]
```

### `writeMimerShiftLine(ExchangeType*, int, std::__1::vector<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::allocator<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>>&, int*, int*, int*)`

- **符号原名**：`__ZL19writeMimerShiftLineP12ExchangeTypeiRNSt3__16vectorINS1_12basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEENS6_IS8_EEEEPiSC_SC_` (775 行)

```asm
000000000025fe94	sub	sp, sp, #0x190
000000000025fe98	stp	x28, x27, [sp, #0x130]
000000000025fe9c	stp	x26, x25, [sp, #0x140]
000000000025fea0	stp	x24, x23, [sp, #0x150]
000000000025fea4	stp	x22, x21, [sp, #0x160]
000000000025fea8	stp	x20, x19, [sp, #0x170]
000000000025feac	stp	x29, x30, [sp, #0x180]
000000000025feb0	add	x29, sp, #0x180
000000000025feb4	mov	x22, x5
000000000025feb8	mov	x23, x4
000000000025febc	mov	x19, x3
000000000025fec0	mov	x21, x2
000000000025fec4	mov	x24, x0
000000000025fec8	add	x27, sp, #0xc0
000000000025fecc	adrp	x8, 1051 ; 0x67a000
000000000025fed0	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
000000000025fed4	ldr	x8, [x8]
000000000025fed8	stur	x8, [x29, #-0x68]
000000000025fedc	stp	xzr, xzr, [x29, #-0xa8]
000000000025fee0	stur	xzr, [x29, #-0x98]
000000000025fee4	stp	xzr, xzr, [sp, #0xc8]
000000000025fee8	str	xzr, [sp, #0xc0]
000000000025feec	ldr	w20, [x3]
000000000025fef0	sxtw	x26, w1
000000000025fef4	ldr	x8, [x0, #0x28]
000000000025fef8	ldr	x9, [x8, w1, sxtw #3]
000000000025fefc	ldr	w8, [x9, #0x38]
000000000025ff00	cmp	w8, #0x6
000000000025ff04	b.eq	0x26002c
000000000025ff08	cmp	w8, #0x1
000000000025ff0c	b.ne	0x260420
000000000025ff10	add	w0, w1, #0x1
000000000025ff14	add	x8, sp, #0x48
000000000025ff18	mov	x1, #0x0
000000000025ff1c	bl	0x5743d8 ; symbol stub for: __ZN2cs8NumToStrEiPKc
000000000025ff20	adrp	x2, 950 ; 0x615000
000000000025ff24	add	x2, x2, #0x987 ; literal pool for: "H"
000000000025ff28	add	x0, sp, #0x48
000000000025ff2c	mov	x1, #0x0
000000000025ff30	bl	0x5754dc ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6insertEmPKc
000000000025ff34	ldr	q0, [x0]
000000000025ff38	ldr	x8, [x0, #0x10]
000000000025ff3c	str	x8, [sp, #0x70]
000000000025ff40	str	q0, [sp, #0x60]
000000000025ff44	stp	xzr, xzr, [x0, #0x8]
000000000025ff48	str	xzr, [x0]
000000000025ff4c	adrp	x1, 950 ; 0x615000
000000000025ff50	add	x1, x1, #0xea0 ; literal pool for: "\t"
000000000025ff54	add	x0, sp, #0x60
000000000025ff58	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
000000000025ff5c	ldr	q0, [x0]
000000000025ff60	ldr	x8, [x0, #0x10]
000000000025ff64	stur	x8, [x29, #-0x80]
000000000025ff68	stur	q0, [x29, #-0x90]
000000000025ff6c	stp	xzr, xzr, [x0, #0x8]
000000000025ff70	str	xzr, [x0]
000000000025ff74	ldr	x8, [x24, #0x28]
000000000025ff78	ldr	x8, [x8, x26, lsl #3]
000000000025ff7c	add	x0, x8, #0x68
000000000025ff80	add	x24, sp, #0x30
000000000025ff84	add	x8, sp, #0x30
000000000025ff88	mov	w1, #-0x1
000000000025ff8c	mov	w2, #0x2
000000000025ff90	bl	__Z8NumToStrIdENSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERKT_ii
000000000025ff94	ldrb	w8, [sp, #0x47]
000000000025ff98	sxtb	w9, w8
000000000025ff9c	ldp	x10, x11, [sp, #0x30]
000000000025ffa0	cmp	w9, #0x0
000000000025ffa4	csel	x1, x10, x24, lt
000000000025ffa8	csel	x2, x11, x8, lt
000000000025ffac	sub	x0, x29, #0x90
000000000025ffb0	bl	0x575494 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
000000000025ffb4	ldr	q0, [x0]
000000000025ffb8	ldr	x8, [x0, #0x10]
000000000025ffbc	str	x8, [sp, #0x90]
000000000025ffc0	str	q0, [sp, #0x80]
000000000025ffc4	stp	xzr, xzr, [x0, #0x8]
000000000025ffc8	str	xzr, [x0]
000000000025ffcc	adrp	x1, 967 ; 0x626000
000000000025ffd0	add	x1, x1, #0xe3d ; literal pool for: "\t!"
000000000025ffd4	add	x0, sp, #0x80
000000000025ffd8	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
000000000025ffdc	ldr	q0, [x0]
000000000025ffe0	ldr	x8, [x0, #0x10]
000000000025ffe4	str	x8, [sp, #0xb0]
000000000025ffe8	str	q0, [sp, #0xa0]
000000000025ffec	stp	xzr, xzr, [x0, #0x8]
000000000025fff0	str	xzr, [x0]
000000000025fff4	add	x24, sp, #0x18
000000000025fff8	add	x8, sp, #0x18
000000000025fffc	mov	x0, x20
0000000000260000	mov	x1, #0x0
0000000000260004	bl	0x5743d8 ; symbol stub for: __ZN2cs8NumToStrEiPKc
0000000000260008	ldrb	w8, [sp, #0x2f]
000000000026000c	sxtb	w9, w8
0000000000260010	ldp	x10, x11, [sp, #0x18]
0000000000260014	cmp	w9, #0x0
0000000000260018	csel	x1, x10, x24, lt
000000000026001c	csel	x2, x11, x8, lt
0000000000260020	add	x0, sp, #0xa0
0000000000260024	bl	0x575494 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
0000000000260028	b	0x260674
000000000026002c	ldr	w0, [x9, #0x78]
0000000000260030	cmp	w0, #0x2
0000000000260034	b.ne	0x260438
0000000000260038	ldr	d0, [x9, #0xb8]
000000000026003c	fcmp	d0, #0.0
0000000000260040	b.le	0x260560
0000000000260044	add	w25, w1, #0x1
0000000000260048	add	x8, sp, #0x48
000000000026004c	mov	x0, x25
0000000000260050	mov	x1, #0x0
0000000000260054	bl	0x5743d8 ; symbol stub for: __ZN2cs8NumToStrEiPKc
0000000000260058	adrp	x2, 949 ; 0x615000
000000000026005c	add	x2, x2, #0x987 ; literal pool for: "H"
0000000000260060	add	x0, sp, #0x48
0000000000260064	mov	x1, #0x0
0000000000260068	bl	0x5754dc ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6insertEmPKc
000000000026006c	ldr	q0, [x0]
0000000000260070	ldr	x8, [x0, #0x10]
0000000000260074	str	x8, [sp, #0x70]
0000000000260078	str	q0, [sp, #0x60]
000000000026007c	stp	xzr, xzr, [x0, #0x8]
0000000000260080	str	xzr, [x0]
0000000000260084	adrp	x1, 966 ; 0x626000
0000000000260088	add	x1, x1, #0xe40 ; literal pool for: "a\t"
000000000026008c	add	x0, sp, #0x60
0000000000260090	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
0000000000260094	str	x21, [sp, #0x8]
0000000000260098	ldr	q0, [x0]
000000000026009c	ldr	x8, [x0, #0x10]
00000000002600a0	stur	x8, [x29, #-0x80]
00000000002600a4	stur	q0, [x29, #-0x90]
00000000002600a8	stp	xzr, xzr, [x0, #0x8]
00000000002600ac	str	xzr, [x0]
00000000002600b0	ldr	x8, [x24, #0x28]
00000000002600b4	ldr	x8, [x8, x26, lsl #3]
00000000002600b8	ldr	d0, [x8, #0x68]
00000000002600bc	ldr	d1, [x8, #0xb8]
00000000002600c0	fadd	d0, d0, d1
00000000002600c4	str	d0, [sp, #0x10]
00000000002600c8	add	x28, sp, #0x30
00000000002600cc	add	x8, sp, #0x30
00000000002600d0	add	x0, sp, #0x10
00000000002600d4	mov	w1, #-0x1
00000000002600d8	mov	w2, #0x2
00000000002600dc	bl	__Z8NumToStrIdENSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERKT_ii
00000000002600e0	mov	x21, x23
00000000002600e4	ldrb	w8, [sp, #0x47]
00000000002600e8	sxtb	w9, w8
00000000002600ec	ldp	x10, x11, [sp, #0x30]
00000000002600f0	cmp	w9, #0x0
00000000002600f4	csel	x1, x10, x28, lt
00000000002600f8	csel	x2, x11, x8, lt
00000000002600fc	sub	x0, x29, #0x90
0000000000260100	bl	0x575494 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
0000000000260104	mov	x23, x25
0000000000260108	ldr	q0, [x0]
000000000026010c	ldr	x8, [x0, #0x10]
0000000000260110	str	x8, [sp, #0x90]
0000000000260114	str	q0, [sp, #0x80]
0000000000260118	stp	xzr, xzr, [x0, #0x8]
000000000026011c	str	xzr, [x0]
0000000000260120	adrp	x1, 966 ; 0x626000
0000000000260124	add	x1, x1, #0xe3d ; literal pool for: "\t!"
0000000000260128	add	x0, sp, #0x80
000000000026012c	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
0000000000260130	ldr	q0, [x0]
0000000000260134	ldr	x8, [x0, #0x10]
0000000000260138	str	x8, [sp, #0xb0]
000000000026013c	str	q0, [sp, #0xa0]
0000000000260140	stp	xzr, xzr, [x0, #0x8]
0000000000260144	str	xzr, [x0]
0000000000260148	add	x25, sp, #0x18
000000000026014c	add	x8, sp, #0x18
0000000000260150	mov	x0, x20
0000000000260154	mov	x1, #0x0
0000000000260158	bl	0x5743d8 ; symbol stub for: __ZN2cs8NumToStrEiPKc
000000000026015c	ldrb	w8, [sp, #0x2f]
0000000000260160	sxtb	w9, w8
0000000000260164	ldp	x10, x11, [sp, #0x18]
0000000000260168	cmp	w9, #0x0
000000000026016c	csel	x1, x10, x25, lt
0000000000260170	csel	x2, x11, x8, lt
0000000000260174	add	x0, sp, #0xa0
0000000000260178	bl	0x575494 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
000000000026017c	ldp	x28, x8, [x0]
0000000000260180	stur	x8, [x29, #-0x78]
0000000000260184	ldur	x8, [x0, #0xf]
0000000000260188	stur	x8, [x27, #0x4f]
000000000026018c	ldrb	w25, [x0, #0x17]
0000000000260190	stp	xzr, xzr, [x0, #0x8]
0000000000260194	str	xzr, [x0]
0000000000260198	ldursb	w8, [x29, #-0x91]
000000000026019c	tbz	w8, #0x1f, 0x2601a8
00000000002601a0	ldur	x0, [x29, #-0xa8]
00000000002601a4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002601a8	ldur	x8, [x29, #-0x78]
00000000002601ac	stp	x28, x8, [x29, #-0xa8]
00000000002601b0	ldur	x8, [x27, #0x4f]
00000000002601b4	stur	x8, [x27, #0x27]
00000000002601b8	sturb	w25, [x29, #-0x91]
00000000002601bc	ldrsb	w8, [sp, #0x2f]
00000000002601c0	tbz	w8, #0x1f, 0x2601cc
00000000002601c4	ldr	x0, [sp, #0x18]
00000000002601c8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002601cc	ldrsb	w8, [sp, #0xb7]
00000000002601d0	mov	x25, x23
00000000002601d4	tbz	w8, #0x1f, 0x2601e0
00000000002601d8	ldr	x0, [sp, #0xa0]
00000000002601dc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002601e0	ldrsb	w8, [sp, #0x97]
00000000002601e4	mov	x23, x21
00000000002601e8	tbz	w8, #0x1f, 0x2601f4
00000000002601ec	ldr	x0, [sp, #0x80]
00000000002601f0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002601f4	ldrsb	w8, [sp, #0x47]
00000000002601f8	ldr	x21, [sp, #0x8]
00000000002601fc	tbz	w8, #0x1f, 0x260208
0000000000260200	ldr	x0, [sp, #0x30]
0000000000260204	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000260208	ldursb	w8, [x29, #-0x79]
000000000026020c	tbz	w8, #0x1f, 0x260218
0000000000260210	ldur	x0, [x29, #-0x90]
0000000000260214	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000260218	ldrsb	w8, [sp, #0x77]
000000000026021c	tbz	w8, #0x1f, 0x260228
0000000000260220	ldr	x0, [sp, #0x60]
0000000000260224	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000260228	ldrsb	w8, [sp, #0x5f]
000000000026022c	tbz	w8, #0x1f, 0x260238
0000000000260230	ldr	x0, [sp, #0x48]
0000000000260234	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000260238	add	x8, sp, #0x48
000000000026023c	mov	x0, x25
0000000000260240	mov	x1, #0x0
0000000000260244	bl	0x5743d8 ; symbol stub for: __ZN2cs8NumToStrEiPKc
0000000000260248	adrp	x2, 949 ; 0x615000
000000000026024c	add	x2, x2, #0x987 ; literal pool for: "H"
0000000000260250	add	x0, sp, #0x48
0000000000260254	mov	x1, #0x0
0000000000260258	bl	0x5754dc ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6insertEmPKc
000000000026025c	ldr	q0, [x0]
0000000000260260	ldr	x8, [x0, #0x10]
0000000000260264	str	x8, [sp, #0x70]
0000000000260268	str	q0, [sp, #0x60]
000000000026026c	stp	xzr, xzr, [x0, #0x8]
0000000000260270	str	xzr, [x0]
0000000000260274	adrp	x1, 966 ; 0x626000
0000000000260278	add	x1, x1, #0xe43 ; literal pool for: "b\t"
```

### `WriteCDXObjectSet(CdSelection const&, int&, CDXObject*, std::__1::set<CDObject*, CDless, std::__1::allocator<CDObject*>> const&, CDGroupLikeThing const*, std::__1::map<CDAtom*, CDBond*, std::__1::less<CDAtom*>, std::__1::allocator<std::__1::pair<CDAtom* const, CDBond*>>>*)`

- **符号原名**：`__Z17WriteCDXObjectSetRK11CdSelectionRiP9CDXObjectRKNSt3__13setIP8CDObject6CDlessNS5_9allocatorIS8_EEEEPK16CDGroupLikeThingPNS5_3mapIP6CDAtomP6CDBondNS5_4lessISK_EENSA_INS5_4pairIKSK_SM_EEEEEE` (774 行)

```asm
000000000040cdb8	stp	x28, x27, [sp, #-0x60]!
000000000040cdbc	stp	x26, x25, [sp, #0x10]
000000000040cdc0	stp	x24, x23, [sp, #0x20]
000000000040cdc4	stp	x22, x21, [sp, #0x30]
000000000040cdc8	stp	x20, x19, [sp, #0x40]
000000000040cdcc	stp	x29, x30, [sp, #0x50]
000000000040cdd0	add	x29, sp, #0x50
000000000040cdd4	sub	sp, sp, #0x4c0
000000000040cdd8	mov	x27, x4
000000000040cddc	stp	x1, x2, [sp, #0x10]
000000000040cde0	mov	x22, x0
000000000040cde4	sub	x21, x29, #0x70
000000000040cde8	sub	x0, x29, #0x70
000000000040cdec	mov	x1, x3
000000000040cdf0	bl	__ZNSt3__13setIP8CDObject6CDlessNS_9allocatorIS2_EEEC2B8ue170006ERKS6_
000000000040cdf4	add	x8, sp, #0x260
000000000040cdf8	add	x19, x8, #0x8
000000000040cdfc	str	xzr, [sp, #0x270]
000000000040ce00	str	xzr, [sp, #0x268]
000000000040ce04	str	x19, [sp, #0x260]
000000000040ce08	ldur	x20, [x29, #-0x70]
000000000040ce0c	add	x28, x21, #0x8
000000000040ce10	mov	x21, x22
000000000040ce14	cmp	x20, x28
000000000040ce18	b.eq	0x40d064
000000000040ce1c	adrp	x23, 647 ; 0x693000
000000000040ce20	add	x23, x23, #0x818
000000000040ce24	adrp	x24, 650 ; 0x696000
000000000040ce28	add	x24, x24, #0x428
000000000040ce2c	ldr	x0, [x20, #0x20]
000000000040ce30	cbz	x0, 0x40ce5c
000000000040ce34	mov	x1, x23
000000000040ce38	mov	x2, x24
000000000040ce3c	mov	x3, #0x0
000000000040ce40	bl	0x575a64 ; symbol stub for: ___dynamic_cast
000000000040ce44	cbz	x0, 0x40ce5c
000000000040ce48	str	x0, [sp, #0xa0]
000000000040ce4c	add	x0, sp, #0x260
000000000040ce50	add	x1, sp, #0xa0
000000000040ce54	add	x2, sp, #0xa0
000000000040ce58	bl	__ZNSt3__16__treeIP10CDAltGroup16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000040ce5c	ldr	x9, [x20, #0x8]
000000000040ce60	cbz	x9, 0x40ce74
000000000040ce64	mov	x8, x9
000000000040ce68	ldr	x9, [x9]
000000000040ce6c	cbnz	x9, 0x40ce64
000000000040ce70	b	0x40ce88
000000000040ce74	ldr	x8, [x20, #0x10]
000000000040ce78	ldr	x9, [x8]
000000000040ce7c	cmp	x9, x20
000000000040ce80	mov	x20, x8
000000000040ce84	b.ne	0x40ce74
000000000040ce88	mov	x20, x8
000000000040ce8c	cmp	x8, x28
000000000040ce90	b.ne	0x40ce2c
000000000040ce94	ldr	x20, [sp, #0x260]
000000000040ce98	cmp	x20, x19
000000000040ce9c	b.eq	0x40d064
000000000040cea0	ldr	x3, [x20, #0x20]
000000000040cea4	ldr	x8, [x3, #0x30]
000000000040cea8	cmp	x8, x27
000000000040ceac	b.ne	0x40d02c
000000000040ceb0	ldp	x8, x2, [sp, #0x10]
000000000040ceb4	ldr	w1, [x8]
000000000040ceb8	sub	x5, x29, #0x70
000000000040cebc	mov	x22, x21
000000000040cec0	mov	x0, x21
000000000040cec4	mov	x4, x27
000000000040cec8	bl	__Z16WriteCDXAltGroupRK11CdSelectioniP9CDXObjectP10CDAltGroupPK16CDGroupLikeThingRKNSt3__13setIP8CDObject6CDlessNS9_9allocatorISC_EEEE
000000000040cecc	str	x0, [sp, #0xa0]
000000000040ced0	ldr	x21, [x0], #0x8
000000000040ced4	cmp	x21, x0
000000000040ced8	b.eq	0x40cf58
000000000040cedc	add	x23, x21, #0x20
000000000040cee0	sub	x0, x29, #0x70
000000000040cee4	mov	x1, x23
000000000040cee8	bl	__ZNSt3__16__treeIP8CDObject6CDlessNS_9allocatorIS2_EEE4findIS2_EENS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEERKT_
000000000040ceec	cmp	x28, x0
000000000040cef0	b.eq	0x40cf18
000000000040cef4	sub	x0, x29, #0x70
000000000040cef8	mov	x1, x23
000000000040cefc	bl	__ZNSt3__16__treeIP8CDObject6CDlessNS_9allocatorIS2_EEE4findIS2_EENS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEERKT_
000000000040cf00	mov	x23, x0
000000000040cf04	sub	x0, x29, #0x70
000000000040cf08	mov	x1, x23
000000000040cf0c	bl	__ZNSt3__16__treeIP8CDObject6CDlessNS_9allocatorIS2_EEE21__remove_node_pointerEPNS_11__tree_nodeIS2_PvEE
000000000040cf10	mov	x0, x23
000000000040cf14	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000040cf18	ldr	x9, [x21, #0x8]
000000000040cf1c	cbz	x9, 0x40cf30
000000000040cf20	mov	x8, x9
000000000040cf24	ldr	x9, [x9]
000000000040cf28	cbnz	x9, 0x40cf20
000000000040cf2c	b	0x40cf44
000000000040cf30	ldr	x8, [x21, #0x10]
000000000040cf34	ldr	x9, [x8]
000000000040cf38	cmp	x9, x21
000000000040cf3c	mov	x21, x8
000000000040cf40	b.ne	0x40cf30
000000000040cf44	ldr	x9, [sp, #0xa0]
000000000040cf48	add	x9, x9, #0x8
000000000040cf4c	mov	x21, x8
000000000040cf50	cmp	x8, x9
000000000040cf54	b.ne	0x40cedc
000000000040cf58	ldur	x9, [x29, #-0x68]
000000000040cf5c	mov	x21, x22
000000000040cf60	cbz	x9, 0x40d020
000000000040cf64	ldr	x8, [x20, #0x20]
000000000040cf68	ldr	w8, [x8, #0x28]
000000000040cf6c	mov	x13, x28
000000000040cf70	mov	x14, x9
000000000040cf74	mov	x10, x14
000000000040cf78	mov	x11, x13
000000000040cf7c	ldr	x12, [x14, #0x20]
000000000040cf80	ldr	w12, [x12, #0x28]
000000000040cf84	add	x13, x14, #0x8
000000000040cf88	cmp	w12, w8
000000000040cf8c	csel	x14, x13, x14, lt
000000000040cf90	csel	x13, x11, x10, lt
000000000040cf94	ldr	x14, [x14]
000000000040cf98	cbnz	x14, 0x40cf74
000000000040cf9c	cmp	x13, x28
000000000040cfa0	b.eq	0x40d020
000000000040cfa4	cmp	w12, w8
000000000040cfa8	csel	x10, x11, x10, lt
000000000040cfac	ldr	x10, [x10, #0x20]
000000000040cfb0	ldr	w10, [x10, #0x28]
000000000040cfb4	cmp	w8, w10
000000000040cfb8	b.lt	0x40d020
000000000040cfbc	mov	x23, x28
000000000040cfc0	mov	x10, x9
000000000040cfc4	mov	x11, x23
000000000040cfc8	ldr	x9, [x9, #0x20]
000000000040cfcc	ldr	w12, [x9, #0x28]
000000000040cfd0	add	x9, x10, #0x8
000000000040cfd4	cmp	w12, w8
000000000040cfd8	csel	x9, x9, x10, lt
000000000040cfdc	csel	x23, x23, x10, lt
000000000040cfe0	ldr	x9, [x9]
000000000040cfe4	cbnz	x9, 0x40cfc0
000000000040cfe8	cmp	x23, x28
000000000040cfec	b.eq	0x40d008
000000000040cff0	cmp	w12, w8
000000000040cff4	csel	x9, x11, x10, lt
000000000040cff8	ldr	x9, [x9, #0x20]
000000000040cffc	ldr	w9, [x9, #0x28]
000000000040d000	cmp	w8, w9
000000000040d004	b.ge	0x40d00c
000000000040d008	mov	x23, x28
000000000040d00c	sub	x0, x29, #0x70
000000000040d010	mov	x1, x23
000000000040d014	bl	__ZNSt3__16__treeIP8CDObject6CDlessNS_9allocatorIS2_EEE21__remove_node_pointerEPNS_11__tree_nodeIS2_PvEE
000000000040d018	mov	x0, x23
000000000040d01c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000040d020	add	x0, sp, #0xa0
000000000040d024	mov	x1, #0x0
000000000040d028	bl	__ZNSt3__110unique_ptrI11CDObjectSetI8CDObjectENS_14default_deleteIS3_EEE5resetB8ue170006EPS3_
000000000040d02c	ldr	x9, [x20, #0x8]
000000000040d030	cbz	x9, 0x40d044
000000000040d034	mov	x8, x9
000000000040d038	ldr	x9, [x9]
000000000040d03c	cbnz	x9, 0x40d034
000000000040d040	b	0x40d058
000000000040d044	ldr	x8, [x20, #0x10]
000000000040d048	ldr	x9, [x8]
000000000040d04c	cmp	x9, x20
000000000040d050	mov	x20, x8
000000000040d054	b.ne	0x40d044
000000000040d058	mov	x20, x8
000000000040d05c	cmp	x8, x19
000000000040d060	b.ne	0x40cea0
000000000040d064	str	x21, [sp, #0x8]
000000000040d068	ldr	x1, [sp, #0x268]
000000000040d06c	add	x19, sp, #0x260
000000000040d070	add	x0, sp, #0x260
000000000040d074	bl	__ZNSt3__16__treeIP10CDAltGroup16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000040d078	mov	w21, #0x0
000000000040d07c	add	x19, x19, #0x8
000000000040d080	add	x8, sp, #0xa0
000000000040d084	add	x20, x8, #0x8
000000000040d088	mov	w8, #0x1
000000000040d08c	adrp	x24, 646 ; 0x693000
000000000040d090	add	x24, x24, #0x818
000000000040d094	adrp	x23, 662 ; 0x6a3000
000000000040d098	add	x23, x23, #0xc78
000000000040d09c	str	x19, [sp, #0x20]
000000000040d0a0	str	w8, [sp, #0x4]
000000000040d0a4	stp	xzr, xzr, [x19]
000000000040d0a8	str	x19, [sp, #0x260]
000000000040d0ac	ldur	x22, [x29, #-0x70]
000000000040d0b0	cmp	x22, x28
000000000040d0b4	b.eq	0x40d35c
000000000040d0b8	ldr	x25, [x22, #0x20]
000000000040d0bc	cbz	x25, 0x40d104
000000000040d0c0	mov	x0, x25
000000000040d0c4	mov	x1, x24
000000000040d0c8	mov	x2, x23
000000000040d0cc	mov	x3, #0x0
000000000040d0d0	bl	0x575a64 ; symbol stub for: ___dynamic_cast
000000000040d0d4	cbz	x0, 0x40d104
000000000040d0d8	ldr	x8, [x25, #0x30]
000000000040d0dc	cmp	x8, x27
000000000040d0e0	cset	w8, ne
000000000040d0e4	eor	w9, w21, #0x1
000000000040d0e8	and	w8, w8, w9
000000000040d0ec	tbnz	w8, #0x0, 0x40d104
000000000040d0f0	str	x0, [sp, #0xa0]
000000000040d0f4	add	x0, sp, #0x260
000000000040d0f8	add	x1, sp, #0xa0
000000000040d0fc	add	x2, sp, #0xa0
000000000040d100	bl	__ZNSt3__16__treeIP8CDObject6CDlessNS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000040d104	ldr	x9, [x22, #0x8]
000000000040d108	cbz	x9, 0x40d11c
000000000040d10c	mov	x8, x9
000000000040d110	ldr	x9, [x9]
000000000040d114	cbnz	x9, 0x40d10c
000000000040d118	b	0x40d130
000000000040d11c	ldr	x8, [x22, #0x10]
000000000040d120	ldr	x9, [x8]
000000000040d124	cmp	x9, x22
000000000040d128	mov	x22, x8
000000000040d12c	b.ne	0x40d11c
000000000040d130	mov	x22, x8
000000000040d134	cmp	x8, x28
000000000040d138	b.ne	0x40d0b8
000000000040d13c	ldr	x25, [sp, #0x260]
000000000040d140	cmp	x25, x19
000000000040d144	b.eq	0x40d35c
000000000040d148	mov	x21, x25
000000000040d14c	ldr	x0, [x21, #0x20]!
000000000040d150	cbz	x0, 0x40d2ec
000000000040d154	mov	x1, x24
000000000040d158	mov	x2, x23
000000000040d15c	mov	x3, #0x0
000000000040d160	bl	0x575a64 ; symbol stub for: ___dynamic_cast
000000000040d164	cbz	x0, 0x40d2ec
000000000040d168	mov	x26, x0
000000000040d16c	stp	xzr, xzr, [x20]
000000000040d170	str	x20, [sp, #0xa0]
000000000040d174	ldur	x23, [x29, #-0x70]
000000000040d178	cmp	x23, x28
000000000040d17c	b.eq	0x40d270
000000000040d180	mov	x19, x27
000000000040d184	add	x27, x26, #0xf0
000000000040d188	add	x22, x26, #0xf8
000000000040d18c	ldr	x24, [x23, #0x20]
000000000040d190	cbz	x24, 0x40d1d0
000000000040d194	str	x24, [sp, #0x70]
000000000040d198	add	x1, sp, #0x70
000000000040d19c	mov	x0, x27
```

### `GetPrefDouble(char const*)`

- **符号原名**：`__Z13GetPrefDoublePKc` (767 行)

```asm
0000000000060c6c	sub	sp, sp, #0x60
0000000000060c70	stp	d9, d8, [sp, #0x30]
0000000000060c74	stp	x20, x19, [sp, #0x40]
0000000000060c78	stp	x29, x30, [sp, #0x50]
0000000000060c7c	add	x29, sp, #0x50
0000000000060c80	mov	x19, x0
0000000000060c84	bl	__ZN17LocatableServiceTI17PreferenceManagerE10GetServiceEv
0000000000060c88	mov	x20, x0
0000000000060c8c	add	x0, sp, #0x18
0000000000060c90	mov	x1, x19
0000000000060c94	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000060c98	stp	xzr, xzr, [sp]
0000000000060c9c	str	xzr, [sp, #0x10]
0000000000060ca0	add	x1, sp, #0x18
0000000000060ca4	mov	x2, sp
0000000000060ca8	mov	x0, x20
0000000000060cac	bl	__ZN17PreferenceManager10ReadDoubleERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_
0000000000060cb0	fmov	d8, d0
0000000000060cb4	ldrsb	w8, [sp, #0x17]
0000000000060cb8	tbz	w8, #0x1f, 0x60cc4
0000000000060cbc	ldr	x0, [sp]
0000000000060cc0	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000060cc4	ldrsb	w8, [sp, #0x2f]
0000000000060cc8	tbz	w8, #0x1f, 0x60cd4
0000000000060ccc	ldr	x0, [sp, #0x18]
0000000000060cd0	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000060cd4	fmov	d0, d8
0000000000060cd8	ldp	x29, x30, [sp, #0x50]
0000000000060cdc	ldp	x20, x19, [sp, #0x40]
0000000000060ce0	ldp	d9, d8, [sp, #0x30]
0000000000060ce4	add	sp, sp, #0x60
0000000000060ce8	ret
0000000000060cec	mov	x19, x0
0000000000060cf0	ldrsb	w8, [sp, #0x17]
0000000000060cf4	tbz	w8, #0x1f, 0x60d00
0000000000060cf8	ldr	x0, [sp]
0000000000060cfc	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000060d00	ldrsb	w8, [sp, #0x2f]
0000000000060d04	tbz	w8, #0x1f, 0x60d10
0000000000060d08	ldr	x0, [sp, #0x18]
0000000000060d0c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000060d10	mov	x0, x19
0000000000060d14	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
-[CDImageGenerator drawObjects:inRect:]:
0000000000060d18	sub	sp, sp, #0x110
0000000000060d1c	stp	d15, d14, [sp, #0x70]
0000000000060d20	stp	d13, d12, [sp, #0x80]
0000000000060d24	stp	d11, d10, [sp, #0x90]
0000000000060d28	stp	d9, d8, [sp, #0xa0]
0000000000060d2c	stp	x28, x27, [sp, #0xb0]
0000000000060d30	stp	x26, x25, [sp, #0xc0]
0000000000060d34	stp	x24, x23, [sp, #0xd0]
0000000000060d38	stp	x22, x21, [sp, #0xe0]
0000000000060d3c	stp	x20, x19, [sp, #0xf0]
0000000000060d40	stp	x29, x30, [sp, #0x100]
0000000000060d44	add	x29, sp, #0x100
0000000000060d48	fmov	d11, d3
0000000000060d4c	fmov	d10, d2
0000000000060d50	fmov	d9, d1
0000000000060d54	fmov	d8, d0
0000000000060d58	mov	x20, x2
0000000000060d5c	mov	x23, x1
0000000000060d60	mov	x21, x0
0000000000060d64	adrp	x8, 1640 ; 0x6c8000
0000000000060d68	ldr	x0, [x8, #0x868] ; Objc class ref: bad class ref
0000000000060d6c	bl	_objc_msgSend$currentContext
0000000000060d70	mov	x29, x29
0000000000060d74	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
0000000000060d78	mov	x19, x0
0000000000060d7c	cbz	x0, 0x60f30
0000000000060d80	ldr	x8, [x20, #0x10]
0000000000060d84	ldr	x8, [x8, #0x8]
0000000000060d88	ldr	x0, [x8, #0x268]
0000000000060d8c	cbz	x0, 0x60eec
0000000000060d90	adrp	x1, 1571 ; 0x683000
0000000000060d94	add	x1, x1, #0x6f0
0000000000060d98	adrp	x2, 1591 ; 0x697000
0000000000060d9c	add	x2, x2, #0xed8
0000000000060da0	mov	x3, #0x0
0000000000060da4	bl	0x575a64 ; symbol stub for: ___dynamic_cast
0000000000060da8	cbz	x0, 0x60eec
0000000000060dac	mov	x22, x0
0000000000060db0	add	x0, sp, #0x60
0000000000060db4	mov	x1, x22
0000000000060db8	mov	x2, x19
0000000000060dbc	bl	__ZN18CwCoreGraphicsPort13ContextLockerC1ERS_P17NSGraphicsContext
0000000000060dc0	ldr	x23, [x20, #0x10]
0000000000060dc4	mov	x0, x22
0000000000060dc8	mov	x1, x23
0000000000060dcc	bl	__ZN10CwPortBase7SetPageEPK4Page
0000000000060dd0	ldr	x24, [x23, #0x2b0]
0000000000060dd4	cbz	x24, 0x60de4
0000000000060dd8	ldp	d14, d13, [x24, #0x20]
0000000000060ddc	ldr	d12, [x24, #0x30]
0000000000060de0	b	0x60df0
0000000000060de4	movi	d12, #0000000000000000
0000000000060de8	movi	d13, #0000000000000000
0000000000060dec	movi	d14, #0000000000000000
0000000000060df0	stp	xzr, xzr, [x24, #0x20]
0000000000060df4	mov	x0, x20
0000000000060df8	bl	__ZNK11CdSelection18ValidateAllObjectsEv
0000000000060dfc	adrp	x25, 1708 ; 0x70c000
0000000000060e00	add	x25, x25, #0x76c
0000000000060e04	ldrb	w26, [x25]
0000000000060e08	mov	w8, #0x1
0000000000060e0c	strb	w8, [x25]
0000000000060e10	fadd	d0, d9, d11
0000000000060e14	fadd	d1, d8, d10
0000000000060e18	stp	d9, d8, [sp, #0x40]
0000000000060e1c	stp	d0, d1, [sp, #0x50]
0000000000060e20	ldr	x0, [x23, #0x2b0]
0000000000060e24	add	x8, sp, #0x30
0000000000060e28	add	x1, sp, #0x40
0000000000060e2c	bl	__ZNK8DocScale15InternToCurRectERKN2cs12RectTemplateIdEE
0000000000060e30	mov	x0, x21
0000000000060e34	bl	_objc_msgSend$drawsBackground
0000000000060e38	cbz	w0, 0x60e70
0000000000060e3c	mov	x0, sp
0000000000060e40	mov	w1, #0x2
0000000000060e44	bl	__ZN7CDColorC1E11ColorMethod
0000000000060e48	ldr	x8, [x22]
0000000000060e4c	ldr	x8, [x8, #0x180]
0000000000060e50	mov	x1, sp
0000000000060e54	mov	x0, x22
0000000000060e58	blr	x8
0000000000060e5c	ldr	x8, [x22]
0000000000060e60	ldr	x8, [x8, #0x1b0]
0000000000060e64	add	x1, sp, #0x30
0000000000060e68	mov	x0, x22
0000000000060e6c	blr	x8
0000000000060e70	mov	w8, #0x1
0000000000060e74	strb	w8, [sp, #0x4]
0000000000060e78	str	xzr, [sp, #0x28]
0000000000060e7c	str	w8, [sp]
0000000000060e80	ldp	q0, q1, [sp, #0x40]
0000000000060e84	stur	q0, [sp, #0x8]
0000000000060e88	stur	q1, [sp, #0x18]
0000000000060e8c	mov	x3, sp
0000000000060e90	mov	x0, x23
0000000000060e94	mov	x1, x22
0000000000060e98	mov	x2, x20
0000000000060e9c	bl	__ZN4Page11DrawObjectsER10CwPortBaseRK11CdSelectionRK11DrawOptions
0000000000060ea0	strb	w26, [x25]
0000000000060ea4	stp	d14, d13, [x24, #0x20]
0000000000060ea8	str	d12, [x24, #0x30]
0000000000060eac	add	x0, sp, #0x60
0000000000060eb0	bl	__ZN18CwCoreGraphicsPort13ContextLockerD1Ev
0000000000060eb4	mov	x0, x19
0000000000060eb8	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000060ebc	ldp	x29, x30, [sp, #0x100]
0000000000060ec0	ldp	x20, x19, [sp, #0xf0]
0000000000060ec4	ldp	x22, x21, [sp, #0xe0]
0000000000060ec8	ldp	x24, x23, [sp, #0xd0]
0000000000060ecc	ldp	x26, x25, [sp, #0xc0]
0000000000060ed0	ldp	x28, x27, [sp, #0xb0]
0000000000060ed4	ldp	d9, d8, [sp, #0xa0]
0000000000060ed8	ldp	d11, d10, [sp, #0x90]
0000000000060edc	ldp	d13, d12, [sp, #0x80]
0000000000060ee0	ldp	d15, d14, [sp, #0x70]
0000000000060ee4	add	sp, sp, #0x110
0000000000060ee8	ret
0000000000060eec	adrp	x8, 1640 ; 0x6c8000
0000000000060ef0	ldr	x0, [x8, #0x860] ; Objc class ref: bad class ref
0000000000060ef4	bl	_objc_msgSend$currentHandler
0000000000060ef8	mov	x29, x29
0000000000060efc	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
0000000000060f00	mov	x22, x0
0000000000060f04	adrp	x4, 1617 ; 0x6b1000
0000000000060f08	add	x4, x4, #0x158 ; Objc cfstring ref: @"bad cfstring ref"
0000000000060f0c	adrp	x6, 1617 ; 0x6b1000
0000000000060f10	add	x6, x6, #0x1f8 ; Objc cfstring ref: @"bad cfstring ref"
0000000000060f14	mov	x2, x23
0000000000060f18	mov	x3, x21
0000000000060f1c	mov	w5, #0x9f
0000000000060f20	bl	"_objc_msgSend$handleFailureInMethod:object:file:lineNumber:description:"
0000000000060f24	mov	x0, x22
0000000000060f28	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000060f2c	brk	#0x1
0000000000060f30	adrp	x8, 1640 ; 0x6c8000
0000000000060f34	ldr	x0, [x8, #0x860] ; Objc class ref: bad class ref
0000000000060f38	bl	_objc_msgSend$currentHandler
0000000000060f3c	mov	x29, x29
0000000000060f40	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
0000000000060f44	mov	x22, x0
0000000000060f48	adrp	x4, 1617 ; 0x6b1000
0000000000060f4c	add	x4, x4, #0x158 ; Objc cfstring ref: @"bad cfstring ref"
0000000000060f50	adrp	x6, 1617 ; 0x6b1000
0000000000060f54	add	x6, x6, #0x1d8 ; Objc cfstring ref: @"bad cfstring ref"
0000000000060f58	mov	x2, x23
0000000000060f5c	mov	x3, x21
0000000000060f60	mov	w5, #0x99
0000000000060f64	bl	"_objc_msgSend$handleFailureInMethod:object:file:lineNumber:description:"
0000000000060f68	mov	x0, x22
0000000000060f6c	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000060f70	b	0x60d80
0000000000060f74	b	0x60fb4
0000000000060f78	b	0x60fc4
0000000000060f7c	b	0x60f98
0000000000060f80	b	0x60f98
0000000000060f84	mov	x20, x0
0000000000060f88	b	0x60fa0
0000000000060f8c	mov	x20, x0
0000000000060f90	b	0x60fa8
0000000000060f94	b	0x60fc4
0000000000060f98	mov	x20, x0
0000000000060f9c	strb	w26, [x25]
0000000000060fa0	stp	d14, d13, [x24, #0x20]
0000000000060fa4	str	d12, [x24, #0x30]
0000000000060fa8	add	x0, sp, #0x60
0000000000060fac	bl	__ZN18CwCoreGraphicsPort13ContextLockerD1Ev
0000000000060fb0	b	0x60fc8
0000000000060fb4	mov	x20, x0
0000000000060fb8	mov	x0, x22
0000000000060fbc	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000060fc0	b	0x60fc8
0000000000060fc4	mov	x20, x0
0000000000060fc8	mov	x0, x19
0000000000060fcc	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000060fd0	mov	x0, x20
0000000000060fd4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
-[CDImageGenerator bitmapImageRepWithObjects:samplesPerPixel:hasAlpha:isPlanar:colorSpaceName:]:
0000000000060fd8	sub	sp, sp, #0xf0
0000000000060fdc	stp	d9, d8, [sp, #0x80]
0000000000060fe0	stp	x28, x27, [sp, #0x90]
0000000000060fe4	stp	x26, x25, [sp, #0xa0]
0000000000060fe8	stp	x24, x23, [sp, #0xb0]
0000000000060fec	stp	x22, x21, [sp, #0xc0]
0000000000060ff0	stp	x20, x19, [sp, #0xd0]
0000000000060ff4	stp	x29, x30, [sp, #0xe0]
0000000000060ff8	add	x29, sp, #0xe0
0000000000060ffc	mov	x24, x5
0000000000061000	mov	x20, x4
0000000000061004	mov	x23, x3
0000000000061008	mov	x22, x2
000000000006100c	mov	x21, x0
0000000000061010	mov	x0, x6
0000000000061014	bl	0x575fe0 ; symbol stub for: _objc_retain
0000000000061018	mov	x19, x0
000000000006101c	mov	x0, x21
0000000000061020	mov	x2, x22
0000000000061024	bl	"_objc_msgSend$scaleForObjects:"
0000000000061028	fmov	d8, d0
000000000006102c	ldr	x1, [x22, #0x10]
0000000000061030	add	x0, sp, #0x50
0000000000061034	bl	__ZN19SaveAndRestoreScaleC1EP4Page
0000000000061038	ldr	x0, [x22, #0x10]
000000000006103c	fmov	d0, d8
0000000000061040	bl	__ZN4Page11ChangeScaleEd
0000000000061044	add	x8, sp, #0x40
0000000000061048	mov	x0, x21
```

### `SetBondStereoEZ(StereoObj const&, LigandNode*, ccStereoCIP const&, bool)`

- **符号原名**：`__ZL15SetBondStereoEZRK9StereoObjP10LigandNodeRK11ccStereoCIPb` (761 行)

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

### `CalculateDoubleBondVertices(CDBond const&, cs::PointTemplate3D<double> (*) [4])`

- **符号原名**：`__Z27CalculateDoubleBondVerticesRK6CDBondPA4_N2cs15PointTemplate3DIdEE` (723 行)

```asm
00000000000bcecc	stp	d15, d14, [sp, #-0xa0]!
00000000000bced0	stp	d13, d12, [sp, #0x10]
00000000000bced4	stp	d11, d10, [sp, #0x20]
00000000000bced8	stp	d9, d8, [sp, #0x30]
00000000000bcedc	stp	x28, x27, [sp, #0x40]
00000000000bcee0	stp	x26, x25, [sp, #0x50]
00000000000bcee4	stp	x24, x23, [sp, #0x60]
00000000000bcee8	stp	x22, x21, [sp, #0x70]
00000000000bceec	stp	x20, x19, [sp, #0x80]
00000000000bcef0	stp	x29, x30, [sp, #0x90]
00000000000bcef4	add	x29, sp, #0x90
00000000000bcef8	sub	sp, sp, #0x290
00000000000bcefc	mov	x19, x1
00000000000bcf00	mov	x20, x0
00000000000bcf04	stp	xzr, xzr, [x29, #-0xb0]
00000000000bcf08	stur	xzr, [x29, #-0xa0]
00000000000bcf0c	ldp	x22, x21, [x0, #0xf0]
00000000000bcf10	stp	xzr, xzr, [x29, #-0x100]
00000000000bcf14	stur	xzr, [x29, #-0xf0]
00000000000bcf18	str	xzr, [sp, #0x208]
00000000000bcf1c	str	xzr, [sp, #0x200]
00000000000bcf20	str	xzr, [sp, #0x210]
00000000000bcf24	sub	x2, x29, #0xb8
00000000000bcf28	sub	x3, x29, #0xc0
00000000000bcf2c	sub	x4, x29, #0xd4
00000000000bcf30	sub	x5, x29, #0xd8
00000000000bcf34	mov	x0, x22
00000000000bcf38	mov	x1, x20
00000000000bcf3c	bl	__Z14FindAppendagesRK6CDAtomRK6CDBondPPS_S6_PiS7_
00000000000bcf40	sub	x2, x29, #0xd0
00000000000bcf44	sub	x3, x29, #0xc8
00000000000bcf48	sub	x4, x29, #0xe0
00000000000bcf4c	sub	x5, x29, #0xdc
00000000000bcf50	mov	x0, x21
00000000000bcf54	mov	x1, x20
00000000000bcf58	bl	__Z14FindAppendagesRK6CDAtomRK6CDBondPPS_S6_PiS7_
00000000000bcf5c	mov	x0, x22
00000000000bcf60	bl	__ZNK6CDAtom9IsLabeledEv
00000000000bcf64	cbz	w0, 0xbcf6c
00000000000bcf68	stp	xzr, xzr, [x29, #-0xc0]
00000000000bcf6c	mov	x0, x21
00000000000bcf70	bl	__ZNK6CDAtom9IsLabeledEv
00000000000bcf74	cbz	w0, 0xbcf7c
00000000000bcf78	stp	xzr, xzr, [x29, #-0xd0]
00000000000bcf7c	add	x23, sp, #0xe0
00000000000bcf80	ldrb	w8, [x20, #0x208]
00000000000bcf84	cbnz	w8, 0xbcf90
00000000000bcf88	add	x0, x20, #0x1f0
00000000000bcf8c	bl	__ZNK9LazyValueIN2cs15PointTemplate3DIdEEE11RecalculateEv
00000000000bcf90	ldr	q0, [x20, #0x1f0]
00000000000bcf94	str	q0, [x23, #0x100]
00000000000bcf98	ldr	d0, [x20, #0x200]
00000000000bcf9c	str	d0, [sp, #0x1f0]
00000000000bcfa0	ldrb	w8, [x20, #0x268]
00000000000bcfa4	cbnz	w8, 0xbcfb0
00000000000bcfa8	add	x0, x20, #0x250
00000000000bcfac	bl	__ZNK9LazyValueIN2cs15PointTemplate3DIdEEE11RecalculateEv
00000000000bcfb0	ldr	d0, [x20, #0x250]
00000000000bcfb4	ldr	d8, [x20, #0x258]
00000000000bcfb8	str	q0, [sp, #0x20]
00000000000bcfbc	stp	d0, d8, [sp, #0x1c0]
00000000000bcfc0	ldr	d12, [x20, #0x260]
00000000000bcfc4	str	d12, [sp, #0x1d0]
00000000000bcfc8	ldrsb	w1, [x20, #0x100]
00000000000bcfcc	add	x8, sp, #0x1a0
00000000000bcfd0	mov	x0, x22
00000000000bcfd4	bl	__ZNK6CDAtom9CharPointEa
00000000000bcfd8	ldrsb	w1, [x20, #0x104]
00000000000bcfdc	add	x8, sp, #0x180
00000000000bcfe0	mov	x0, x21
00000000000bcfe4	bl	__ZNK6CDAtom9CharPointEa
00000000000bcfe8	ldp	d0, d1, [sp, #0x1a0]
00000000000bcfec	ldp	d3, d2, [sp, #0x180]
00000000000bcff0	fcmp	d0, d3
00000000000bcff4	b.ne	0xbd000
00000000000bcff8	fabd	d9, d1, d2
00000000000bcffc	b	0xbd024
00000000000bd000	fcmp	d1, d2
00000000000bd004	b.ne	0xbd010
00000000000bd008	fabd	d9, d0, d3
00000000000bd00c	b	0xbd024
00000000000bd010	fsub	d0, d3, d0
00000000000bd014	fsub	d1, d2, d1
00000000000bd018	fmul	d1, d1, d1
00000000000bd01c	fmadd	d0, d0, d0, d1
00000000000bd020	fsqrt	d9, d0
00000000000bd024	add	x0, sp, #0x1a0
00000000000bd028	add	x1, sp, #0x180
00000000000bd02c	bl	__ZN2cs10Distance3DINS_15PointTemplate3DIdEEEEdRKT_S5_
00000000000bd030	fmov	d10, d0
00000000000bd034	adrp	x8, 1549 ; 0x6ca000
00000000000bd038	add	x8, x8, #0xb18
00000000000bd03c	ldr	d0, [x8]
00000000000bd040	fcmp	d9, d0
00000000000bd044	b.ls	0xbd170
00000000000bd048	ldr	x8, [x20]
00000000000bd04c	ldr	x8, [x8, #0x1b8]
00000000000bd050	mov	x0, x20
00000000000bd054	blr	x8
00000000000bd058	str	q0, [sp, #0x10]
00000000000bd05c	ldrb	w8, [x20, #0x108]
00000000000bd060	tbz	w8, #0x4, 0xbd090
00000000000bd064	mov	x0, x20
00000000000bd068	bl	__ZNK8CDObject14GetPropBoldWidEv
00000000000bd06c	fmov	d11, d0
00000000000bd070	mov	x0, x20
00000000000bd074	bl	__ZNK8CDObject14GetPropLineWidEv
00000000000bd078	fsub	d0, d11, d0
00000000000bd07c	fmov	d1, #0.50000000
00000000000bd080	fmul	d0, d0, d1
00000000000bd084	ldr	q1, [sp, #0x10]
00000000000bd088	fadd	d1, d1, d0
00000000000bd08c	str	q1, [sp, #0x10]
00000000000bd090	ldp	d1, d0, [sp, #0x1a0]
00000000000bd094	ldp	d3, d2, [sp, #0x180]
00000000000bd098	fsub	d13, d2, d0
00000000000bd09c	fsub	d14, d1, d3
00000000000bd0a0	fmul	d0, d14, d14
00000000000bd0a4	fmadd	d0, d13, d13, d0
00000000000bd0a8	movi	d15, #0000000000000000
00000000000bd0ac	fadd	d0, d0, d15
00000000000bd0b0	fsqrt	d0, d0
00000000000bd0b4	adrp	x8, 1227 ; 0x588000
00000000000bd0b8	ldr	d1, [x8, #0x3a0]
00000000000bd0bc	fcmp	d0, d1
00000000000bd0c0	b.le	0xbd0d4
00000000000bd0c4	fdiv	d13, d13, d0
00000000000bd0c8	fdiv	d14, d14, d0
00000000000bd0cc	movi	d1, #0000000000000000
00000000000bd0d0	fdiv	d15, d1, d0
00000000000bd0d4	add	x21, x20, #0x190
00000000000bd0d8	ldrb	w8, [x20, #0x1a8]
00000000000bd0dc	cbnz	w8, 0xbd0e8
00000000000bd0e0	mov	x0, x21
00000000000bd0e4	bl	__ZNK9LazyValueIN2cs15PointTemplate3DIdEEE11RecalculateEv
00000000000bd0e8	ldp	d0, d2, [x20, #0x190]
00000000000bd0ec	ldr	d1, [x20, #0x1a0]
00000000000bd0f0	fcmp	d0, #0.0
00000000000bd0f4	b.ne	0xbd10c
00000000000bd0f8	fcmp	d2, #0.0
00000000000bd0fc	b.ne	0xbd10c
00000000000bd100	fmov	d11, #1.00000000
00000000000bd104	fcmp	d1, #0.0
00000000000bd108	b.eq	0xbd140
00000000000bd10c	ldrb	w8, [x20, #0x1a8]
00000000000bd110	cbnz	w8, 0xbd124
00000000000bd114	mov	x0, x21
00000000000bd118	bl	__ZNK9LazyValueIN2cs15PointTemplate3DIdEEE11RecalculateEv
00000000000bd11c	ldp	d0, d2, [x20, #0x190]
00000000000bd120	ldr	d1, [x20, #0x1a0]
00000000000bd124	fmul	d2, d14, d2
00000000000bd128	fmadd	d0, d0, d13, d2
00000000000bd12c	fmadd	d0, d1, d15, d0
00000000000bd130	fabs	d11, d0
00000000000bd134	ldr	q0, [sp, #0x10]
00000000000bd138	fmul	d0, d0, d11
00000000000bd13c	str	q0, [sp, #0x10]
00000000000bd140	add	x21, x20, #0x418
00000000000bd144	ldrb	w8, [x20, #0x419]
00000000000bd148	cbnz	w8, 0xbd154
00000000000bd14c	mov	x0, x21
00000000000bd150	bl	__ZNK9LazyValueIhE11RecalculateEv
00000000000bd154	ldrb	w8, [x21]
00000000000bd158	cmp	w8, #0x2
00000000000bd15c	b.ne	0xbd194
00000000000bd160	ldrb	w8, [x20, #0x108]
00000000000bd164	tbnz	w8, #0x4, 0xbd1c4
00000000000bd168	ldr	q4, [sp, #0x10]
00000000000bd16c	b	0xbd1ec
00000000000bd170	ldp	d0, d1, [sp, #0x1e0]
00000000000bd174	stp	d0, d1, [x19]
00000000000bd178	ldr	d2, [sp, #0x1f0]
00000000000bd17c	stp	d2, d0, [x19, #0x10]
00000000000bd180	stp	d1, d2, [x19, #0x20]
00000000000bd184	stp	d0, d1, [x19, #0x30]
00000000000bd188	stp	d2, d0, [x19, #0x40]
00000000000bd18c	stp	d1, d2, [x19, #0x50]
00000000000bd190	b	0xbd9e8
00000000000bd194	ldrb	w9, [x20, #0x419]
00000000000bd198	cbnz	w9, 0xbd1a8
00000000000bd19c	mov	x0, x21
00000000000bd1a0	bl	__ZNK9LazyValueIhE11RecalculateEv
00000000000bd1a4	ldrb	w8, [x21]
00000000000bd1a8	cmp	w8, #0x1
00000000000bd1ac	b.ne	0xbd26c
00000000000bd1b0	ldur	x8, [x29, #-0xc0]
00000000000bd1b4	stur	x8, [x29, #-0xb8]
00000000000bd1b8	ldur	x0, [x29, #-0xd0]
00000000000bd1bc	stur	x0, [x29, #-0xc8]
00000000000bd1c0	b	0xbd274
00000000000bd1c4	mov	x0, x20
00000000000bd1c8	bl	__ZNK8CDObject14GetPropBoldWidEv
00000000000bd1cc	fmov	d9, d0
00000000000bd1d0	mov	x0, x20
00000000000bd1d4	bl	__ZNK8CDObject14GetPropLineWidEv
00000000000bd1d8	fsub	d0, d9, d0
00000000000bd1dc	fmov	d1, #-0.50000000
00000000000bd1e0	fmul	d0, d0, d1
00000000000bd1e4	ldr	q4, [sp, #0x10]
00000000000bd1e8	fadd	d4, d4, d0
00000000000bd1ec	ldp	d1, d0, [sp, #0x1a0]
00000000000bd1f0	ldp	d3, d2, [sp, #0x180]
00000000000bd1f4	fsub	d0, d2, d0
00000000000bd1f8	fmul	d0, d4, d0
00000000000bd1fc	fadd	d10, d10, d10
00000000000bd200	fdiv	d13, d0, d10
00000000000bd204	fsub	d0, d1, d3
00000000000bd208	str	q4, [sp, #0x10]
00000000000bd20c	fmul	d0, d4, d0
00000000000bd210	fdiv	d9, d0, d10
00000000000bd214	stp	d13, d9, [x29, #-0xb0]
00000000000bd218	ldur	x0, [x29, #-0xb8]
00000000000bd21c	cbz	x0, 0xbd3fc
00000000000bd220	ldursb	w1, [x29, #-0xd4]
00000000000bd224	add	x8, sp, #0x160
00000000000bd228	bl	__ZNK6CDAtom9CharPointEa
00000000000bd22c	ldr	q0, [x23, #0x100]
00000000000bd230	str	q0, [x23, #0x60]
00000000000bd234	ldr	d0, [sp, #0x1f0]
00000000000bd238	str	d0, [sp, #0x150]
00000000000bd23c	ldr	q0, [sp, #0x20]
00000000000bd240	stp	d0, d8, [sp, #0x128]
00000000000bd244	str	d12, [sp, #0x138]
00000000000bd248	stp	d13, d9, [sp, #0x110]
00000000000bd24c	str	xzr, [sp, #0x120]
00000000000bd250	add	x0, sp, #0x140
00000000000bd254	add	x1, sp, #0x128
00000000000bd258	add	x2, sp, #0x160
00000000000bd25c	add	x3, sp, #0x110
00000000000bd260	mov	x4, x19
00000000000bd264	bl	__ZN12_GLOBAL__N_114SymmetricalEndEN2cs15PointTemplate3DIdEES2_PS2_S2_S3_
00000000000bd268	b	0xbd410
00000000000bd26c	ldur	x8, [x29, #-0xb8]
00000000000bd270	ldur	x0, [x29, #-0xc8]
00000000000bd274	ldr	q16, [sp, #0x20]
00000000000bd278	add	x24, sp, #0x1e0
00000000000bd27c	cmp	x8, #0x0
00000000000bd280	ccmp	x0, #0x0, #0x4, eq
00000000000bd284	cset	w25, ne
00000000000bd288	adrp	x26, 1227 ; 0x588000
00000000000bd28c	b.eq	0xbd2e4
00000000000bd290	mov	x22, #0x0
00000000000bd294	ldp	d0, d1, [sp, #0x1e0]
00000000000bd298	ldr	d2, [sp, #0x1f0]
00000000000bd29c	stp	d16, d8, [sp, #0x1e0]
00000000000bd2a0	str	d12, [sp, #0x1f0]
00000000000bd2a4	stp	d0, d1, [sp, #0x1c0]
00000000000bd2a8	str	d2, [sp, #0x1d0]
00000000000bd2ac	ldr	d3, [sp, #0x1b0]
00000000000bd2b0	ldr	q4, [x23, #0xa0]
```

### `GetBondCircularOrdering(CDBond const*, std::__1::vector<CDBond const*, std::__1::allocator<CDBond const*>>&)`

- **符号原名**：`__Z23GetBondCircularOrderingPK6CDBondRNSt3__16vectorIS1_NS2_9allocatorIS1_EEEE` (655 行)

```asm
00000000001082d8	sub	sp, sp, #0xe0
00000000001082dc	stp	x26, x25, [sp, #0x90]
00000000001082e0	stp	x24, x23, [sp, #0xa0]
00000000001082e4	stp	x22, x21, [sp, #0xb0]
00000000001082e8	stp	x20, x19, [sp, #0xc0]
00000000001082ec	stp	x29, x30, [sp, #0xd0]
00000000001082f0	add	x29, sp, #0xd0
00000000001082f4	ldr	w8, [x0, #0x10c]
00000000001082f8	cmp	w8, #0x2
00000000001082fc	b.ne	0x10845c
0000000000108300	mov	x19, x1
0000000000108304	mov	x20, x0
0000000000108308	ldr	x0, [x0, #0xf0]
000000000010830c	bl	__ZNK6CDAtom16GetChemicalBondsEv
0000000000108310	ldp	x9, x8, [x0]
0000000000108314	sub	x8, x8, x9
0000000000108318	cmp	x8, #0x10
000000000010831c	b.eq	0x108338
0000000000108320	ldr	x0, [x20, #0xf0]
0000000000108324	bl	__ZNK6CDAtom16GetChemicalBondsEv
0000000000108328	ldp	x9, x8, [x0]
000000000010832c	sub	x8, x8, x9
0000000000108330	cmp	x8, #0x18
0000000000108334	b.ne	0x10845c
0000000000108338	ldr	x0, [x20, #0xf8]
000000000010833c	bl	__ZNK6CDAtom16GetChemicalBondsEv
0000000000108340	ldp	x9, x8, [x0]
0000000000108344	sub	x8, x8, x9
0000000000108348	cmp	x8, #0x10
000000000010834c	b.eq	0x108368
0000000000108350	ldr	x0, [x20, #0xf8]
0000000000108354	bl	__ZNK6CDAtom16GetChemicalBondsEv
0000000000108358	ldp	x9, x8, [x0]
000000000010835c	sub	x8, x8, x9
0000000000108360	cmp	x8, #0x18
0000000000108364	b.ne	0x10845c
0000000000108368	ldr	x8, [x19]
000000000010836c	str	x8, [x19, #0x8]
0000000000108370	stp	xzr, xzr, [x29, #-0x58]
0000000000108374	stur	xzr, [x29, #-0x48]
0000000000108378	ldr	x0, [x20, #0xf0]
000000000010837c	bl	__ZNK6CDAtom16GetChemicalBondsEv
0000000000108380	ldr	x22, [x0]
0000000000108384	sub	x8, x29, #0x58
0000000000108388	add	x21, x8, #0x10
000000000010838c	mov	x23, #0x7ffffffffffffff8
0000000000108390	mov	x24, #0x1fffffffffffffff
0000000000108394	ldr	x0, [x20, #0xf0]
0000000000108398	bl	__ZNK6CDAtom16GetChemicalBondsEv
000000000010839c	ldr	x8, [x0, #0x8]
00000000001083a0	cmp	x22, x8
00000000001083a4	b.eq	0x108480
00000000001083a8	ldr	x8, [x22]
00000000001083ac	cmp	x8, x20
00000000001083b0	b.eq	0x108454
00000000001083b4	ldp	x9, x10, [x29, #-0x50]
00000000001083b8	cmp	x9, x10
00000000001083bc	b.eq	0x1083cc
00000000001083c0	str	x8, [x9], #0x8
00000000001083c4	stur	x9, [x29, #-0x50]
00000000001083c8	b	0x108454
00000000001083cc	ldur	x10, [x29, #-0x58]
00000000001083d0	sub	x9, x9, x10
00000000001083d4	asr	x25, x9, #3
00000000001083d8	add	x10, x25, #0x1
00000000001083dc	lsr	x11, x10, #61
00000000001083e0	cbnz	x11, 0x108c78
00000000001083e4	asr	x11, x9, #2
00000000001083e8	cmp	x11, x10
00000000001083ec	csel	x10, x11, x10, hi
00000000001083f0	cmp	x9, x23
00000000001083f4	csel	x1, x10, x24, lo
00000000001083f8	cbz	x1, 0x10840c
00000000001083fc	mov	x0, x21
0000000000108400	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIPK6CDBondEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS8_m
0000000000108404	ldr	x8, [x22]
0000000000108408	b	0x108410
000000000010840c	mov	x0, #0x0
0000000000108410	add	x9, x0, x25, lsl #3
0000000000108414	mov	x10, x9
0000000000108418	str	x8, [x10], #0x8
000000000010841c	ldp	x11, x8, [x29, #-0x58]
0000000000108420	cmp	x8, x11
0000000000108424	b.eq	0x10843c
0000000000108428	ldr	x12, [x8, #-0x8]!
000000000010842c	str	x12, [x9, #-0x8]!
0000000000108430	cmp	x8, x11
0000000000108434	b.ne	0x108428
0000000000108438	ldur	x8, [x29, #-0x58]
000000000010843c	add	x11, x0, x1, lsl #3
0000000000108440	stp	x9, x10, [x29, #-0x58]
0000000000108444	stur	x11, [x29, #-0x48]
0000000000108448	cbz	x8, 0x108454
000000000010844c	mov	x0, x8
0000000000108450	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000108454	add	x22, x22, #0x8
0000000000108458	b	0x108394
000000000010845c	mov	w19, #0x0
0000000000108460	mov	x0, x19
0000000000108464	ldp	x29, x30, [sp, #0xd0]
0000000000108468	ldp	x20, x19, [sp, #0xc0]
000000000010846c	ldp	x22, x21, [sp, #0xb0]
0000000000108470	ldp	x24, x23, [sp, #0xa0]
0000000000108474	ldp	x26, x25, [sp, #0x90]
0000000000108478	add	sp, sp, #0xe0
000000000010847c	ret
0000000000108480	ldp	x8, x9, [x29, #-0x58]
0000000000108484	sub	x11, x9, x8
0000000000108488	cmp	x11, #0x10
000000000010848c	b.hs	0x108518
0000000000108490	ldur	x10, [x29, #-0x48]
0000000000108494	cmp	x9, x10
0000000000108498	b.hs	0x1084a8
000000000010849c	str	xzr, [x9], #0x8
00000000001084a0	stur	x9, [x29, #-0x50]
00000000001084a4	b	0x108518
00000000001084a8	asr	x22, x11, #3
00000000001084ac	add	x9, x22, #0x1
00000000001084b0	mov	x11, #0x7ffffffffffffff8
00000000001084b4	sub	x8, x10, x8
00000000001084b8	asr	x10, x8, #2
00000000001084bc	cmp	x10, x9
00000000001084c0	csinc	x9, x10, x22, hi
00000000001084c4	cmp	x8, x11
00000000001084c8	mov	x8, #0x1fffffffffffffff
00000000001084cc	csel	x1, x9, x8, lo
00000000001084d0	mov	x0, x21
00000000001084d4	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIPK6CDBondEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS8_m
00000000001084d8	add	x9, x0, x22, lsl #3
00000000001084dc	add	x8, x0, x1, lsl #3
00000000001084e0	mov	x10, x9
00000000001084e4	str	xzr, [x10], #0x8
00000000001084e8	ldp	x11, x0, [x29, #-0x58]
00000000001084ec	cmp	x0, x11
00000000001084f0	b.eq	0x108508
00000000001084f4	ldr	x12, [x0, #-0x8]!
00000000001084f8	str	x12, [x9, #-0x8]!
00000000001084fc	cmp	x0, x11
0000000000108500	b.ne	0x1084f4
0000000000108504	ldur	x0, [x29, #-0x58]
0000000000108508	stp	x9, x10, [x29, #-0x58]
000000000010850c	stur	x8, [x29, #-0x48]
0000000000108510	cbz	x0, 0x108518
0000000000108514	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000108518	ldr	x0, [x20, #0xf8]
000000000010851c	bl	__ZNK6CDAtom16GetChemicalBondsEv
0000000000108520	ldr	x22, [x0]
0000000000108524	mov	x23, #0x7ffffffffffffff8
0000000000108528	mov	x24, #0x1fffffffffffffff
000000000010852c	ldr	x0, [x20, #0xf8]
0000000000108530	bl	__ZNK6CDAtom16GetChemicalBondsEv
0000000000108534	ldr	x8, [x0, #0x8]
0000000000108538	cmp	x22, x8
000000000010853c	b.eq	0x1085f4
0000000000108540	ldr	x8, [x22]
0000000000108544	cmp	x8, x20
0000000000108548	b.eq	0x1085ec
000000000010854c	ldp	x9, x10, [x29, #-0x50]
0000000000108550	cmp	x9, x10
0000000000108554	b.eq	0x108564
0000000000108558	str	x8, [x9], #0x8
000000000010855c	stur	x9, [x29, #-0x50]
0000000000108560	b	0x1085ec
0000000000108564	ldur	x10, [x29, #-0x58]
0000000000108568	sub	x9, x9, x10
000000000010856c	asr	x25, x9, #3
0000000000108570	add	x10, x25, #0x1
0000000000108574	lsr	x11, x10, #61
0000000000108578	cbnz	x11, 0x108c84
000000000010857c	asr	x11, x9, #2
0000000000108580	cmp	x11, x10
0000000000108584	csel	x10, x11, x10, hi
0000000000108588	cmp	x9, x23
000000000010858c	csel	x1, x10, x24, lo
0000000000108590	cbz	x1, 0x1085a4
0000000000108594	mov	x0, x21
0000000000108598	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIPK6CDBondEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS8_m
000000000010859c	ldr	x8, [x22]
00000000001085a0	b	0x1085a8
00000000001085a4	mov	x0, #0x0
00000000001085a8	add	x9, x0, x25, lsl #3
00000000001085ac	mov	x10, x9
00000000001085b0	str	x8, [x10], #0x8
00000000001085b4	ldp	x11, x8, [x29, #-0x58]
00000000001085b8	cmp	x8, x11
00000000001085bc	b.eq	0x1085d4
00000000001085c0	ldr	x12, [x8, #-0x8]!
00000000001085c4	str	x12, [x9, #-0x8]!
00000000001085c8	cmp	x8, x11
00000000001085cc	b.ne	0x1085c0
00000000001085d0	ldur	x8, [x29, #-0x58]
00000000001085d4	add	x11, x0, x1, lsl #3
00000000001085d8	stp	x9, x10, [x29, #-0x58]
00000000001085dc	stur	x11, [x29, #-0x48]
00000000001085e0	cbz	x8, 0x1085ec
00000000001085e4	mov	x0, x8
00000000001085e8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001085ec	add	x22, x22, #0x8
00000000001085f0	b	0x10852c
00000000001085f4	ldp	x8, x9, [x29, #-0x58]
00000000001085f8	sub	x11, x9, x8
00000000001085fc	cmp	x11, #0x20
0000000000108600	b.hs	0x10868c
0000000000108604	ldur	x10, [x29, #-0x48]
0000000000108608	cmp	x9, x10
000000000010860c	b.hs	0x10861c
0000000000108610	str	xzr, [x9], #0x8
0000000000108614	stur	x9, [x29, #-0x50]
0000000000108618	b	0x10868c
000000000010861c	asr	x22, x11, #3
0000000000108620	add	x9, x22, #0x1
0000000000108624	mov	x11, #0x7ffffffffffffff8
0000000000108628	sub	x8, x10, x8
000000000010862c	asr	x10, x8, #2
0000000000108630	cmp	x10, x9
0000000000108634	csinc	x9, x10, x22, hi
0000000000108638	cmp	x8, x11
000000000010863c	mov	x8, #0x1fffffffffffffff
0000000000108640	csel	x1, x9, x8, lo
0000000000108644	mov	x0, x21
0000000000108648	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIPK6CDBondEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS8_m
000000000010864c	add	x9, x0, x22, lsl #3
0000000000108650	add	x8, x0, x1, lsl #3
0000000000108654	mov	x10, x9
0000000000108658	str	xzr, [x10], #0x8
000000000010865c	ldp	x11, x0, [x29, #-0x58]
0000000000108660	cmp	x0, x11
0000000000108664	b.eq	0x10867c
0000000000108668	ldr	x12, [x0, #-0x8]!
000000000010866c	str	x12, [x9, #-0x8]!
0000000000108670	cmp	x0, x11
0000000000108674	b.ne	0x108668
0000000000108678	ldur	x0, [x29, #-0x58]
000000000010867c	stp	x9, x10, [x29, #-0x58]
0000000000108680	stur	x8, [x29, #-0x48]
0000000000108684	cbz	x0, 0x10868c
0000000000108688	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000010868c	ldr	x0, [x20, #0xf0]
0000000000108690	bl	__Z21AtomHasTwoLinearBondsPK6CDAtom
0000000000108694	tbnz	w0, #0x0, 0x1086a4
0000000000108698	ldr	x0, [x20, #0xf8]
000000000010869c	bl	__Z21AtomHasTwoLinearBondsPK6CDAtom
00000000001086a0	tbz	w0, #0x0, 0x1086ac
00000000001086a4	mov	w19, #0x0
00000000001086a8	b	0x108c64
00000000001086ac	mov	x0, x19
00000000001086b0	mov	w1, #0x4
00000000001086b4	bl	__ZNSt3__16vectorIPK6CDBondNS_9allocatorIS3_EEE6resizeEm
00000000001086b8	ldr	x0, [x20, #0xf0]
00000000001086bc	ldr	x8, [x0]
```

### `DoDelBond(CDBond*, bool, DeleteBondOption)`

- **符号原名**：`__Z9DoDelBondP6CDBondb16DeleteBondOption` (594 行)

```asm
0000000000255f08	stp	d15, d14, [sp, #-0xa0]!
0000000000255f0c	stp	d13, d12, [sp, #0x10]
0000000000255f10	stp	d11, d10, [sp, #0x20]
0000000000255f14	stp	d9, d8, [sp, #0x30]
0000000000255f18	stp	x28, x27, [sp, #0x40]
0000000000255f1c	stp	x26, x25, [sp, #0x50]
0000000000255f20	stp	x24, x23, [sp, #0x60]
0000000000255f24	stp	x22, x21, [sp, #0x70]
0000000000255f28	stp	x20, x19, [sp, #0x80]
0000000000255f2c	stp	x29, x30, [sp, #0x90]
0000000000255f30	add	x29, sp, #0x90
0000000000255f34	sub	sp, sp, #0x8f0
0000000000255f38	mov	x22, x2
0000000000255f3c	mov	x27, x1
0000000000255f40	mov	x23, x0
0000000000255f44	ldr	x19, [x0, #0x70]
0000000000255f48	bl	__ZNK6CDBond14IsHydrogenBondEv
0000000000255f4c	mov	x24, x0
0000000000255f50	mov	x0, x23
0000000000255f54	bl	__ZNK8CDObject14IsUndoDisabledEv
0000000000255f58	tbnz	w0, #0x0, 0x255f88
0000000000255f5c	mov	w0, #0x80
0000000000255f60	bl	0x5759bc ; symbol stub for: __Znwm
0000000000255f64	mov	x20, x0
0000000000255f68	mov	x1, x23
0000000000255f6c	bl	__ZN14UndoDeleteBondC1EP6CDBond
0000000000255f70	ldr	x8, [x23]
0000000000255f74	ldr	x8, [x8, #0x1c8]
0000000000255f78	mov	x0, x23
0000000000255f7c	mov	x1, x20
0000000000255f80	mov	w2, #0x1
0000000000255f84	blr	x8
0000000000255f88	mov	x0, x23
0000000000255f8c	bl	__ZNK8CDObject9IsUndoingEv
0000000000255f90	tbnz	w0, #0x0, 0x255f9c
0000000000255f94	mov	x0, x23
0000000000255f98	bl	__ZNK6CDBond8ModifiedEv
0000000000255f9c	mov	x0, x19
0000000000255fa0	mov	x1, x23
0000000000255fa4	bl	__ZN4Page12RemoveObjectEP8CDObject
0000000000255fa8	ldr	x26, [x23, #0xf0]
0000000000255fac	mov	x0, x23
0000000000255fb0	mov	x1, x26
0000000000255fb4	bl	__Z13DelBondOnAtomP6CDBondP6CDAtom
0000000000255fb8	cmp	w0, #0x0
0000000000255fbc	csel	x20, xzr, x26, ne
0000000000255fc0	ldr	x25, [x23, #0xf8]
0000000000255fc4	mov	x21, x26
0000000000255fc8	cmp	x26, x25
0000000000255fcc	b.eq	0x255fe4
0000000000255fd0	mov	x0, x23
0000000000255fd4	mov	x1, x25
0000000000255fd8	bl	__Z13DelBondOnAtomP6CDBondP6CDAtom
0000000000255fdc	cmp	w0, #0x0
0000000000255fe0	csel	x21, xzr, x25, ne
0000000000255fe4	mov	x0, x23
0000000000255fe8	mov	w1, #0x1
0000000000255fec	bl	__ZN8CDObject10SetDeletedEb
0000000000255ff0	mov	x0, x23
0000000000255ff4	bl	__ZNK8CDObject14IsUndoDisabledEv
0000000000255ff8	cbz	w0, 0x256010
0000000000255ffc	ldr	x8, [x23]
0000000000256000	ldr	x8, [x8, #0x8]
0000000000256004	mov	x0, x23
0000000000256008	blr	x8
000000000025600c	mov	x23, #0x0
0000000000256010	cbz	w27, 0x25609c
0000000000256014	ldr	x8, [x19, #0x8]
0000000000256018	ldr	w9, [x8, #0x274]
000000000025601c	cmp	w9, #0x0
0000000000256020	b.gt	0x25609c
0000000000256024	ldrb	w8, [x8, #0x270]
0000000000256028	cbnz	w8, 0x25609c
000000000025602c	cbz	x20, 0x256064
0000000000256030	ldr	x8, [x20]
0000000000256034	ldr	x8, [x8, #0x348]
0000000000256038	mov	x0, x20
000000000025603c	blr	x8
0000000000256040	mov	x0, x20
0000000000256044	bl	__ZN6CDAtom27AdjustTerminalCarbonDisplayEv
0000000000256048	mov	x0, x20
000000000025604c	mov	x1, #0x0
0000000000256050	mov	w2, #0x0
0000000000256054	mov	x3, #0x0
0000000000256058	bl	__ZN6CDAtom22AdjustHydrogensInLabelEPaiP11CdSelection
000000000025605c	mov	x0, x20
0000000000256060	bl	__ZN6CDAtom24AdjustAttachmentsInLabelEv
0000000000256064	cbz	x21, 0x25609c
0000000000256068	ldr	x8, [x21]
000000000025606c	ldr	x8, [x8, #0x348]
0000000000256070	mov	x0, x21
0000000000256074	blr	x8
0000000000256078	mov	x0, x21
000000000025607c	bl	__ZN6CDAtom27AdjustTerminalCarbonDisplayEv
0000000000256080	mov	x0, x21
0000000000256084	mov	x1, #0x0
0000000000256088	mov	w2, #0x0
000000000025608c	mov	x3, #0x0
0000000000256090	bl	__ZN6CDAtom22AdjustHydrogensInLabelEPaiP11CdSelection
0000000000256094	mov	x0, x21
0000000000256098	bl	__ZN6CDAtom24AdjustAttachmentsInLabelEv
000000000025609c	tbnz	w24, #0x0, 0x2560f0
00000000002560a0	cbz	x20, 0x2560f0
00000000002560a4	ldr	x8, [x20, #0x30]
00000000002560a8	cbz	x8, 0x2560f4
00000000002560ac	cbz	x21, 0x2560f4
00000000002560b0	ldr	x8, [x19, #0x8]
00000000002560b4	ldrb	w8, [x8, #0x270]
00000000002560b8	cbnz	w8, 0x2560f4
00000000002560bc	mov	x0, x20
00000000002560c0	bl	__ZNK8CDObject11GetFragmentEv
00000000002560c4	cbz	x23, 0x2560d4
00000000002560c8	cbz	x0, 0x2560d4
00000000002560cc	mov	x1, x23
00000000002560d0	bl	__ZN10CDFragment11SplitAtBondER6CDBond
00000000002560d4	ldr	x8, [x21, #0x70]
00000000002560d8	add	x0, x8, #0x518
00000000002560dc	bl	__ZNK11CdSelection14InvalAllArrowsEv
00000000002560e0	ldr	x8, [x21, #0x70]
00000000002560e4	add	x0, x8, #0x518
00000000002560e8	bl	__ZNK11CdSelection15InvalAllSplinesEv
00000000002560ec	b	0x2560f4
00000000002560f0	cbz	x20, 0x256618
00000000002560f4	ldr	x8, [x19, #0x8]
00000000002560f8	ldrb	w8, [x8, #0x270]
00000000002560fc	cbnz	w8, 0x256108
0000000000256100	mov	x0, x20
0000000000256104	bl	__ZN6CDAtom8ModifiedEv
0000000000256108	ldr	x8, [x20]
000000000025610c	ldr	x8, [x8, #0x348]
0000000000256110	mov	x0, x20
0000000000256114	blr	x8
0000000000256118	cbz	x21, 0x2566f0
000000000025611c	ldr	x8, [x19, #0x8]
0000000000256120	ldrb	w8, [x8, #0x270]
0000000000256124	cbnz	w8, 0x256130
0000000000256128	mov	x0, x21
000000000025612c	bl	__ZN6CDAtom8ModifiedEv
0000000000256130	ldr	x8, [x21]
0000000000256134	ldr	x8, [x8, #0x348]
0000000000256138	mov	x0, x21
000000000025613c	blr	x8
0000000000256140	mov	w8, #0x1
0000000000256144	cbz	x20, 0x2566f0
0000000000256148	cbz	w8, 0x2566f0
000000000025614c	cbnz	w22, 0x2566f0
0000000000256150	ldr	x1, [x19, #0x1690]
0000000000256154	ldr	x2, [x19, #0x1698]
0000000000256158	cmp	x1, x2
000000000025615c	b.eq	0x2566f0
0000000000256160	stp	xzr, xzr, [x29, #-0xb0]
0000000000256164	stur	xzr, [x29, #-0xa0]
0000000000256168	sub	x8, x2, x1
000000000025616c	asr	x3, x8, #3
0000000000256170	sub	x0, x29, #0xb0
0000000000256174	bl	__ZNSt3__16vectorIP18CDChemicalPropertyNS_9allocatorIS2_EEE16__init_with_sizeB8ue170006IPS2_S7_EEvT_T0_m
0000000000256178	ldp	x22, x23, [x29, #-0xb0]
000000000025617c	cmp	x22, x23
0000000000256180	b.eq	0x2566e0
0000000000256184	sub	x8, x29, #0xf8
0000000000256188	add	x24, x8, #0x8
000000000025618c	add	x8, sp, #0x218
0000000000256190	add	x9, x8, #0x238
0000000000256194	add	x8, sp, #0x630
0000000000256198	add	x8, x8, #0x238
000000000025619c	stp	x8, x9, [sp, #0x10]
00000000002561a0	mov	w27, #0x1
00000000002561a4	fmov	d8, #0.50000000
00000000002561a8	adrp	x8, 1065 ; 0x67f000
00000000002561ac	add	x8, x8, #0x120
00000000002561b0	add	x8, x8, #0x10
00000000002561b4	str	x8, [sp, #0x8]
00000000002561b8	ldr	x25, [x22]
00000000002561bc	cbz	x25, 0x256274
00000000002561c0	ldrb	w8, [x25, #0xa1]
00000000002561c4	cbnz	w8, 0x256274
00000000002561c8	ldrb	w8, [x25, #0xa0]
00000000002561cc	cbz	w8, 0x256274
00000000002561d0	sub	x8, x29, #0xc8
00000000002561d4	mov	x0, x20
00000000002561d8	mov	x1, #0x0
00000000002561dc	mov	w2, #0x0
00000000002561e0	bl	__Z22StructureSetContainingPK8CDObjectP11CDObjectSetI6CDAtomEb
00000000002561e4	sub	x8, x29, #0xe0
00000000002561e8	mov	x0, x21
00000000002561ec	mov	x1, #0x0
00000000002561f0	mov	w2, #0x0
00000000002561f4	bl	__Z22StructureSetContainingPK8CDObjectP11CDObjectSetI6CDAtomEb
00000000002561f8	ldur	x8, [x29, #-0xb8]
00000000002561fc	ldur	x9, [x29, #-0xd0]
0000000000256200	cmp	x8, x9
0000000000256204	b.ne	0x256218
0000000000256208	sub	x0, x29, #0xc8
000000000025620c	sub	x1, x29, #0xe0
0000000000256210	bl	__ZNK5CDSetI8CDObject16CDInstanceIDLessIS0_EE8ContainsERKS3_
0000000000256214	tbnz	w0, #0x0, 0x25625c
0000000000256218	add	x26, x25, #0x10
000000000025621c	stp	xzr, xzr, [x24]
0000000000256220	stur	x24, [x29, #-0xf8]
0000000000256224	sub	x0, x29, #0xf8
0000000000256228	mov	x1, x26
000000000025622c	bl	__ZN11CDObjectSetI6CDAtomE5UnionERKS_I8CDObjectE
0000000000256230	sub	x0, x29, #0xf8
0000000000256234	sub	x1, x29, #0xc8
0000000000256238	bl	__ZN11CDObjectSetI6CDAtomE8SubtractERKS_I8CDObjectE
000000000025623c	sub	x0, x29, #0xf8
0000000000256240	sub	x1, x29, #0xe0
0000000000256244	bl	__ZN11CDObjectSetI6CDAtomE8SubtractERKS_I8CDObjectE
0000000000256248	ldur	x8, [x29, #-0xe8]
000000000025624c	cbz	x8, 0x256284
0000000000256250	ldur	x1, [x29, #-0xf0]
0000000000256254	sub	x0, x29, #0xf8
0000000000256258	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000025625c	ldur	x1, [x29, #-0xd8]
0000000000256260	sub	x0, x29, #0xe0
0000000000256264	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000256268	ldur	x1, [x29, #-0xc0]
000000000025626c	sub	x0, x29, #0xc8
0000000000256270	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000256274	add	x22, x22, #0x8
0000000000256278	cmp	x22, x23
000000000025627c	b.ne	0x2561b8
0000000000256280	b	0x2566dc
0000000000256284	ldr	x11, [x25, #0x10]
0000000000256288	add	x9, x25, #0x18
000000000025628c	cmp	x11, x9
0000000000256290	b.eq	0x256250
0000000000256294	mov	w10, #0x0
0000000000256298	mov	w8, #0x0
000000000025629c	ldr	x12, [x11, #0x20]
00000000002562a0	cmp	x12, x21
00000000002562a4	cset	w13, eq
00000000002562a8	orr	w13, w13, w8
00000000002562ac	cmp	x12, x20
00000000002562b0	csel	w8, w8, w13, eq
00000000002562b4	csel	w10, w27, w10, eq
00000000002562b8	tbz	w10, #0x0, 0x2562c0
00000000002562bc	tbnz	w8, #0x0, 0x2562fc
00000000002562c0	ldr	x13, [x11, #0x8]
00000000002562c4	cbz	x13, 0x2562d8
00000000002562c8	mov	x12, x13
00000000002562cc	ldr	x13, [x13]
00000000002562d0	cbnz	x13, 0x2562c8
00000000002562d4	b	0x2562ec
00000000002562d8	ldr	x12, [x11, #0x10]
00000000002562dc	ldr	x13, [x12]
00000000002562e0	cmp	x13, x11
00000000002562e4	mov	x11, x12
00000000002562e8	b.ne	0x2562d8
00000000002562ec	mov	x11, x12
```

### `ConvertAromaticRings(CdSelection const&)`

- **符号原名**：`__Z20ConvertAromaticRingsRK11CdSelection` (554 行)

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

### `_WriteOrigBonds`

- **符号原名**：`_WriteOrigBonds` (543 行)

```asm
00000000008502f8	stp	x28, x27, [sp, #-0x60]!
00000000008502fc	stp	x26, x25, [sp, #0x10]
0000000000850300	stp	x24, x23, [sp, #0x20]
0000000000850304	stp	x22, x21, [sp, #0x30]
0000000000850308	stp	x20, x19, [sp, #0x40]
000000000085030c	stp	x29, x30, [sp, #0x50]
0000000000850310	add	x29, sp, #0x50
0000000000850314	sub	sp, sp, #0x1a0
0000000000850318	str	w5, [sp, #0x50]
000000000085031c	mov	x20, x4
0000000000850320	mov	x24, x1
0000000000850324	str	x0, [sp, #0x30]
0000000000850328	adrp	x8, 340 ; 0x9a4000
000000000085032c	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
0000000000850330	ldr	x8, [x8]
0000000000850334	stur	x8, [x29, #-0x60]
0000000000850338	ldr	w8, [x3]
000000000085033c	cmp	w8, w1
0000000000850340	b.ge	0x850b1c
0000000000850344	mov	x23, x2
0000000000850348	stp	x3, x20, [sp, #0x20]
000000000085034c	mov	w22, #0x0
0000000000850350	sxtw	x25, w8
0000000000850354	add	x8, x6, #0x14
0000000000850358	str	x8, [sp, #0x78]
000000000085035c	mov	w10, #0xb0
0000000000850360	smaddl	x21, w25, w10, x2
0000000000850364	add	x8, x2, #0x8
0000000000850368	str	x8, [sp, #0x98]
000000000085036c	add	x19, sp, #0xda
0000000000850370	adrp	x28, 303 ; 0x97f000
0000000000850374	add	x28, x28, #0x2a1
0000000000850378	str	w24, [sp, #0x3c]
000000000085037c	str	x2, [sp, #0xb8]
0000000000850380	madd	x9, x25, x10, x23
0000000000850384	ldrsb	w8, [x9, #0x5c]!
0000000000850388	str	x9, [sp, #0x90]
000000000085038c	cmp	w8, #0x1
0000000000850390	b.lt	0x850ab4
0000000000850394	mov	x9, #0x0
0000000000850398	and	x8, x8, #0xff
000000000085039c	strh	w9, [x19, x9, lsl #1]
00000000008503a0	add	x9, x9, #0x1
00000000008503a4	cmp	x8, x9
00000000008503a8	b.ne	0x85039c
00000000008503ac	madd	x9, x25, x10, x23
00000000008503b0	add	x9, x9, #0x8
00000000008503b4	ldr	x0, [sp, #0x30]
00000000008503b8	str	x9, [x0, #0x18]
00000000008503bc	sxtb	x2, w8
00000000008503c0	add	x1, sp, #0xda
00000000008503c4	mov	w3, #0x2
00000000008503c8	adrp	x4, -158 ; 0x7b2000
00000000008503cc	add	x4, x4, #0xb4
00000000008503d0	bl	_insertions_sort
00000000008503d4	mov	w12, #0xb0
00000000008503d8	ldr	x8, [sp, #0x90]
00000000008503dc	ldrsb	w8, [x8]
00000000008503e0	cmp	w8, #0x0
00000000008503e4	b.le	0x850ab8
00000000008503e8	str	x22, [sp, #0x40]
00000000008503ec	mov	x22, #0x0
00000000008503f0	mov	w26, #0x0
00000000008503f4	madd	x9, x25, x12, x23
00000000008503f8	add	x9, x9, #0x98
00000000008503fc	str	x9, [sp, #0x88]
0000000000850400	str	x25, [sp, #0x70]
0000000000850404	ldrh	w27, [x19, x22, lsl #1]
0000000000850408	madd	x9, x25, x12, x23
000000000085040c	add	x9, x9, x27, lsl #1
0000000000850410	ldrh	w14, [x9, #0x8]
0000000000850414	cmp	x25, x14
0000000000850418	b.le	0x8509b0
000000000085041c	madd	x8, x25, x12, x23
0000000000850420	add	x8, x8, x27
0000000000850424	ldrb	w9, [x8, #0x48]
0000000000850428	sub	w9, w9, #0x1
000000000085042c	cmp	w9, #0x3
0000000000850430	b.hi	0x850470
0000000000850434	ldrsb	w8, [x8, #0x34]
0000000000850438	mov	w15, #0x74
000000000085043c	adrp	x13, 303 ; 0x97f000
0000000000850440	add	x13, x13, #0x254
0000000000850444	adr	x10, #16
0000000000850448	ldrb	w11, [x13, x9]
000000000085044c	add	x10, x10, x11, lsl #2
0000000000850450	br	x10
0000000000850454	add	w8, w8, #0x6
0000000000850458	cmp	w8, #0xd
000000000085045c	b.hs	0x850470
0000000000850460	adrp	x9, 303 ; 0x97f000
0000000000850464	add	x9, x9, #0x3c8
0000000000850468	ldr	w15, [x9, w8, sxtw #2]
000000000085046c	b	0x850494
0000000000850470	mov	w15, #0x73
0000000000850474	b	0x850494
0000000000850478	cmn	w8, #0x3
000000000085047c	ccmp	w8, #0x3, #0x4, ne
0000000000850480	mov	w8, #0x64
0000000000850484	mov	w9, #0x77
0000000000850488	csel	w15, w9, w8, eq
000000000085048c	b	0x850494
0000000000850490	mov	w15, #0x61
0000000000850494	str	x15, [sp, #0xa0]
0000000000850498	str	x14, [sp, #0xb0]
000000000085049c	smaddl	x8, w14, w12, x23
00000000008504a0	add	x23, x8, #0x8
00000000008504a4	ldrsb	w2, [x8, #0x5c]
00000000008504a8	and	w1, w25, #0xffff
00000000008504ac	mov	x0, x23
00000000008504b0	bl	_is_in_the_list
00000000008504b4	mov	x20, x0
00000000008504b8	ldr	x8, [sp, #0x88]
00000000008504bc	ldrb	w8, [x8]
00000000008504c0	str	x26, [sp, #0xa8]
00000000008504c4	cbz	w8, 0x850500
00000000008504c8	mov	x8, #0x0
00000000008504cc	mov	w12, #0xb0
00000000008504d0	ldr	x13, [sp, #0xb0]
00000000008504d4	add	x9, x21, x8
00000000008504d8	ldrb	w10, [x9, #0x98]
00000000008504dc	cbz	w10, 0x8504f8
00000000008504e0	ldrsb	w9, [x9, #0x92]
00000000008504e4	cmp	w27, w9
00000000008504e8	b.eq	0x850510
00000000008504ec	add	x8, x8, #0x1
00000000008504f0	cmp	x8, #0x3
00000000008504f4	b.ne	0x8504d4
00000000008504f8	mov	w26, #0x0
00000000008504fc	b	0x850538
0000000000850500	mov	w26, #0x0
0000000000850504	mov	w12, #0xb0
0000000000850508	ldr	x13, [sp, #0xb0]
000000000085050c	b	0x850538
0000000000850510	add	x3, sp, #0xd4
0000000000850514	add	x4, sp, #0xd0
0000000000850518	add	x5, sp, #0xcc
000000000085051c	ldr	x0, [sp, #0xb8]
0000000000850520	mov	x1, x25
0000000000850524	mov	x2, x27
0000000000850528	bl	_get_opposite_sb_atom
000000000085052c	ldr	x13, [sp, #0xb0]
0000000000850530	mov	w12, #0xb0
0000000000850534	mov	x26, x0
0000000000850538	ldr	x8, [sp, #0xb8]
000000000085053c	smaddl	x8, w13, w12, x8
0000000000850540	ldrb	w8, [x8, #0x98]
0000000000850544	cbz	w8, 0x850580
0000000000850548	mov	x8, #0x0
000000000085054c	sub	x9, x20, x23
0000000000850550	lsr	x23, x9, #1
0000000000850554	ldr	x9, [sp, #0xb8]
0000000000850558	smaddl	x9, w13, w12, x9
000000000085055c	add	x10, x9, x8
0000000000850560	ldrb	w11, [x10, #0x98]
0000000000850564	cbz	w11, 0x850580
0000000000850568	ldrsb	w10, [x10, #0x92]
000000000085056c	cmp	w23, w10
0000000000850570	b.eq	0x8505a0
0000000000850574	add	x8, x8, #0x1
0000000000850578	cmp	x8, #0x3
000000000085057c	b.ne	0x85055c
0000000000850580	mov	w8, #0x0
0000000000850584	cmp	w26, #0x2
0000000000850588	b.lt	0x850644
000000000085058c	ldrsw	x10, [sp, #0xd4]
0000000000850590	mov	x9, x8
0000000000850594	cmp	x25, x10
0000000000850598	b.gt	0x8505e4
000000000085059c	b	0x850934
00000000008505a0	add	x3, sp, #0xc8
00000000008505a4	add	x4, sp, #0xc4
00000000008505a8	add	x5, sp, #0xc0
00000000008505ac	ldp	x1, x0, [sp, #0xb0]
00000000008505b0	mov	x2, x23
00000000008505b4	bl	_get_opposite_sb_atom
00000000008505b8	ldr	x13, [sp, #0xb0]
00000000008505bc	mov	w12, #0xb0
00000000008505c0	cmp	w26, #0x1
00000000008505c4	b.ne	0x8505d0
00000000008505c8	cmp	w0, #0x1
00000000008505cc	b.eq	0x8505e4
00000000008505d0	cmp	w26, #0x2
00000000008505d4	b.lt	0x8509c0
00000000008505d8	ldrsw	x8, [sp, #0xd4]
00000000008505dc	cmp	x25, x8
00000000008505e0	b.le	0x8509c0
00000000008505e4	mov	x28, #0x0
00000000008505e8	ldr	x23, [sp, #0xb8]
00000000008505ec	add	x8, x21, x28
00000000008505f0	ldrb	w9, [x8, #0x98]
00000000008505f4	cbz	w9, 0x850610
00000000008505f8	ldrsb	w8, [x8, #0x92]
00000000008505fc	cmp	w8, w27
0000000000850600	b.eq	0x850614
0000000000850604	add	x28, x28, #0x1
0000000000850608	cmp	x28, #0x3
000000000085060c	b.ne	0x8505ec
0000000000850610	mov	w28, #-0x1
0000000000850614	mov	x8, x25
0000000000850618	cbz	w26, 0x850638
000000000085061c	smaddl	x26, w8, w12, x23
0000000000850620	tbnz	w28, #0x1f, 0x85064c
0000000000850624	add	x9, x26, w28, uxtw
0000000000850628	ldrb	w9, [x9, #0x98]
000000000085062c	and	w16, w9, #0x7
0000000000850630	ubfx	w14, w9, #3, #3
0000000000850634	b	0x850654
0000000000850638	mov	w8, #0x0
000000000085063c	mov	w9, #0x0
0000000000850640	b	0x85092c
0000000000850644	mov	x9, x8
0000000000850648	b	0x850934
000000000085064c	mov	w16, #0x0
0000000000850650	mov	w14, #0x0
0000000000850654	ldrsw	x9, [sp, #0xd4]
0000000000850658	ldrsw	x10, [sp, #0xcc]
000000000085065c	smaddl	x9, w9, w12, x23
0000000000850660	add	x9, x9, x10
0000000000850664	ldrb	w9, [x9, #0x98]
0000000000850668	and	w17, w9, #0x7
000000000085066c	str	w9, [sp, #0x84]
0000000000850670	ubfx	w15, w9, #3, #3
0000000000850674	sub	w0, w16, #0x1
0000000000850678	sub	w9, w17, #0x1
000000000085067c	sub	w10, w14, #0x1
0000000000850680	sub	w11, w15, #0x1
0000000000850684	cmp	w10, #0x2
0000000000850688	ccmp	w11, #0x2, #0x2, lo
000000000085068c	cset	w20, lo
0000000000850690	cmp	w9, #0x2
0000000000850694	str	w0, [sp, #0x80]
0000000000850698	ccmp	w0, #0x2, #0x2, lo
000000000085069c	ccmp	w20, #0x0, #0x0, hs
00000000008506a0	b.eq	0x850768
00000000008506a4	str	w17, [sp, #0x54]
00000000008506a8	stp	w16, w15, [sp, #0x64]
00000000008506ac	str	w14, [sp, #0x6c]
00000000008506b0	ldrsb	w9, [x26, #0x5c]!
00000000008506b4	cmp	w9, #0x1
00000000008506b8	b.lt	0x8507d4
00000000008506bc	mov	x23, #0x0
00000000008506c0	sxtw	x9, w8
00000000008506c4	mov	x25, x24
00000000008506c8	mov	w24, w27
00000000008506cc	ldr	x8, [sp, #0x98]
00000000008506d0	str	x9, [sp, #0x58]
00000000008506d4	smaddl	x19, w9, w12, x8
00000000008506d8	cmp	x24, x23
00000000008506dc	b.eq	0x850718
```

### `_SaltBondsToCoordBonds`

- **符号原名**：`_SaltBondsToCoordBonds` (527 行)

```asm
00000000007e97a8	sub	sp, sp, #0x130
00000000007e97ac	stp	d9, d8, [sp, #0xc0]
00000000007e97b0	stp	x28, x27, [sp, #0xd0]
00000000007e97b4	stp	x26, x25, [sp, #0xe0]
00000000007e97b8	stp	x24, x23, [sp, #0xf0]
00000000007e97bc	stp	x22, x21, [sp, #0x100]
00000000007e97c0	stp	x20, x19, [sp, #0x110]
00000000007e97c4	stp	x29, x30, [sp, #0x120]
00000000007e97c8	add	x29, sp, #0x120
00000000007e97cc	mov	x27, x7
00000000007e97d0	mov	x28, x6
00000000007e97d4	stp	x1, x5, [sp, #0x78]
00000000007e97d8	mov	x22, x4
00000000007e97dc	mov	x25, x3
00000000007e97e0	mov	x26, x2
00000000007e97e4	mov	x24, x0
00000000007e97e8	ldr	w19, [x0, #0x18]
00000000007e97ec	ldr	w20, [x0]
00000000007e97f0	ldpsw	x21, x23, [x2, #0x98]
00000000007e97f4	sub	x0, x29, #0x78
00000000007e97f8	mov	w1, #-0x1
00000000007e97fc	bl	_AllocEdgeList
00000000007e9800	ldrb	w8, [x26, #0x1d4]
00000000007e9804	cbz	w8, 0x7e981c
00000000007e9808	ldr	x8, [x26, #0xb8]
00000000007e980c	ldr	w9, [x8]
00000000007e9810	cbz	w9, 0x7e981c
00000000007e9814	ldr	w8, [x8, #0x4]
00000000007e9818	cbz	w8, 0x7e9854
00000000007e981c	mov	w28, #0x0
00000000007e9820	sub	x0, x29, #0x78
00000000007e9824	mov	w1, #-0x2
00000000007e9828	bl	_AllocEdgeList
00000000007e982c	mov	x0, x28
00000000007e9830	ldp	x29, x30, [sp, #0x120]
00000000007e9834	ldp	x20, x19, [sp, #0x110]
00000000007e9838	ldp	x22, x21, [sp, #0x100]
00000000007e983c	ldp	x24, x23, [sp, #0xf0]
00000000007e9840	ldp	x26, x25, [sp, #0xe0]
00000000007e9844	ldp	x28, x27, [sp, #0xd0]
00000000007e9848	ldp	d9, d8, [sp, #0xc0]
00000000007e984c	add	sp, sp, #0x130
00000000007e9850	ret
00000000007e9854	add	x8, x23, x21
00000000007e9858	mov	w9, #0xb0
00000000007e985c	mul	x2, x8, x9
00000000007e9860	mov	x0, x22
00000000007e9864	mov	x1, x25
00000000007e9868	bl	0x889688 ; symbol stub for: _memcpy
00000000007e986c	str	x22, [x26]
00000000007e9870	mov	x0, x26
00000000007e9874	mov	x1, x24
00000000007e9878	ldr	x2, [sp, #0x80]
00000000007e987c	str	x28, [sp, #0x68]
00000000007e9880	mov	x3, x28
00000000007e9884	mov	w4, #0x1
00000000007e9888	bl	_CopyBnsToAtom
00000000007e988c	str	x25, [x26]
00000000007e9890	tbnz	w0, #0x1f, 0x7e9fd4
00000000007e9894	and	x8, x21, #0xffffffff
00000000007e9898	str	x8, [sp, #0x70]
00000000007e989c	cmp	w8, #0x1
00000000007e98a0	b.lt	0x7e981c
00000000007e98a4	str	x27, [sp, #0x50]
00000000007e98a8	mov	x25, #0x0
00000000007e98ac	mov	w28, #0x0
00000000007e98b0	ldr	w8, [x29, #0x18]
00000000007e98b4	add	w9, w19, w20, lsl #1
00000000007e98b8	str	w9, [sp, #0x8c]
00000000007e98bc	str	w8, [sp, #0x5c]
00000000007e98c0	mvn	w8, w8
00000000007e98c4	str	w8, [sp, #0x58]
00000000007e98c8	add	x8, x24, #0x3c
00000000007e98cc	str	x8, [sp, #0x48]
00000000007e98d0	add	x8, x22, #0x8
00000000007e98d4	str	x8, [sp, #0x60]
00000000007e98d8	mov	w20, #0x1c
00000000007e98dc	adrp	x8, 388 ; 0x96d000
00000000007e98e0	ldr	d8, [x8, #0xd20]
00000000007e98e4	mov	x0, x22
00000000007e98e8	mov	x1, x25
00000000007e98ec	bl	_bIsMetalSalt
00000000007e98f0	cbz	w0, 0x7e9e34
00000000007e98f4	ldur	w8, [x29, #-0x74]
00000000007e98f8	cbz	w8, 0x7e9e48
00000000007e98fc	mov	w12, #0xb0
00000000007e9900	mov	w16, #0x28
00000000007e9904	madd	x26, x25, x12, x22
00000000007e9908	ldrsb	w8, [x26, #0x5c]!
00000000007e990c	cmp	w8, #0x1
00000000007e9910	b.lt	0x7e9e34
00000000007e9914	mov	x21, #0x0
00000000007e9918	ldr	x8, [sp, #0x80]
00000000007e991c	add	x8, x8, x25, lsl #5
00000000007e9920	add	x11, x8, #0x14
00000000007e9924	madd	x8, x25, x12, x22
00000000007e9928	add	x8, x8, x21, lsl #1
00000000007e992c	ldrh	w23, [x8, #0x8]
00000000007e9930	smaddl	x8, w23, w12, x22
00000000007e9934	ldrb	w8, [x8, #0x63]
00000000007e9938	cbnz	w8, 0x7e9e24
00000000007e993c	madd	x8, x25, x12, x22
00000000007e9940	add	x8, x8, x21
00000000007e9944	ldrb	w8, [x8, #0x48]
00000000007e9948	cmp	w8, #0x1
00000000007e994c	b.ne	0x7e9e24
00000000007e9950	ldp	x8, x19, [x24, #0x50]
00000000007e9954	madd	x9, x25, x16, x8
00000000007e9958	ldr	x9, [x9, #0x20]
00000000007e995c	ldrsw	x27, [x9, x21, lsl #2]
00000000007e9960	smaddl	x13, w27, w20, x19
00000000007e9964	ldr	w9, [x13, #0x10]!
00000000007e9968	cmp	w9, #0x1
00000000007e996c	b.ne	0x7e9e24
00000000007e9970	ldr	w9, [x11]
00000000007e9974	smaddl	x14, w27, w20, x19
00000000007e9978	ldrb	w10, [x14, #0x19]!
00000000007e997c	cmp	w10, #0x0
00000000007e9980	ccmp	w9, #0x1, #0x8, eq
00000000007e9984	b.lt	0x7e9e24
00000000007e9988	sub	w15, w9, #0x1
00000000007e998c	umaddl	x9, w15, w20, x19
00000000007e9990	ldr	w9, [x9, #0x10]
00000000007e9994	cmp	w9, #0x1
00000000007e9998	b.lt	0x7e9e24
00000000007e999c	ldr	x9, [sp, #0x80]
00000000007e99a0	add	x9, x9, x23, lsl #5
00000000007e99a4	ldr	w9, [x9, #0x10]
00000000007e99a8	cmp	w9, #0x1
00000000007e99ac	b.lt	0x7e9af4
00000000007e99b0	sub	w9, w9, #0x1
00000000007e99b4	umaddl	x10, w9, w20, x19
00000000007e99b8	ldr	w10, [x10, #0x10]
00000000007e99bc	cbnz	w10, 0x7e9e24
00000000007e99c0	madd	x23, x15, x20, x19
00000000007e99c4	ldrb	w10, [x23, #0x19]!
00000000007e99c8	cbnz	w10, 0x7e9e24
00000000007e99cc	str	x13, [sp, #0x28]
00000000007e99d0	madd	x10, x9, x20, x19
00000000007e99d4	ldrb	w9, [x10, #0x19]!
00000000007e99d8	cbnz	w9, 0x7e9e24
00000000007e99dc	str	x11, [sp, #0x40]
00000000007e99e0	smaddl	x9, w27, w20, x19
00000000007e99e4	ldrh	w11, [x9]
00000000007e99e8	smaddl	x9, w27, w20, x19
00000000007e99ec	ldrh	w9, [x9, #0x2]
00000000007e99f0	eor	w12, w9, w11
00000000007e99f4	ldr	x9, [sp, #0x28]
00000000007e99f8	str	wzr, [x9]
00000000007e99fc	smaddl	x19, w11, w16, x8
00000000007e9a00	ldr	w9, [x19, #0x8]!
00000000007e9a04	mov	x28, x10
00000000007e9a08	stp	x12, x11, [sp, #0x30]
00000000007e9a0c	and	x10, x12, #0xffff
00000000007e9a10	sub	w9, w9, #0x1
00000000007e9a14	str	w9, [x19]
00000000007e9a18	smaddl	x27, w10, w16, x8
00000000007e9a1c	ldr	w8, [x27, #0x8]!
00000000007e9a20	sub	w8, w8, #0x1
00000000007e9a24	str	w8, [x27]
00000000007e9a28	ldr	w8, [x24, #0x3c]
00000000007e9a2c	sub	w8, w8, #0x2
00000000007e9a30	str	w8, [x24, #0x3c]
00000000007e9a34	sub	x1, x29, #0x78
00000000007e9a38	mov	x0, x24
00000000007e9a3c	ldr	w2, [sp, #0x5c]
00000000007e9a40	bl	_SetForbiddenEdgeMask
00000000007e9a44	ldrb	w8, [x23]
00000000007e9a48	ldr	w9, [sp, #0x58]
00000000007e9a4c	and	w8, w8, w9
00000000007e9a50	strb	w8, [x23]
00000000007e9a54	ldrb	w8, [x28]
00000000007e9a58	and	w8, w8, w9
00000000007e9a5c	strb	w8, [x28]
00000000007e9a60	add	x8, sp, #0x90
00000000007e9a64	str	x8, [sp]
00000000007e9a68	sub	x3, x29, #0x7c
00000000007e9a6c	sub	x4, x29, #0x80
00000000007e9a70	sub	x5, x29, #0x84
00000000007e9a74	sub	x6, x29, #0x88
00000000007e9a78	sub	x7, x29, #0x8c
00000000007e9a7c	mov	x0, x24
00000000007e9a80	ldp	x1, x2, [sp, #0x78]
00000000007e9a84	bl	_RunBnsTestOnce
00000000007e9a88	ldr	x11, [sp, #0x38]
00000000007e9a8c	mov	x28, x0
00000000007e9a90	cmp	w0, #0x1
00000000007e9a94	b.ne	0x7e9ac0
00000000007e9a98	ldr	x8, [sp, #0x30]
00000000007e9a9c	and	w8, w8, #0xffff
00000000007e9aa0	ldp	w9, w10, [x29, #-0x80]
00000000007e9aa4	cmp	w9, w11
00000000007e9aa8	b.ne	0x7e9ab4
00000000007e9aac	cmp	w10, w8
00000000007e9ab0	b.eq	0x7e9dd8
00000000007e9ab4	cmp	w9, w8
00000000007e9ab8	ccmp	w10, w11, #0x0, eq
00000000007e9abc	b.eq	0x7e9dd8
00000000007e9ac0	ldr	x9, [sp, #0x28]
00000000007e9ac4	ldr	w8, [x9]
00000000007e9ac8	add	w8, w8, #0x1
00000000007e9acc	str	w8, [x9]
00000000007e9ad0	ldr	w8, [x19]
00000000007e9ad4	add	w8, w8, #0x1
00000000007e9ad8	str	w8, [x19]
00000000007e9adc	ldr	w8, [x27]
00000000007e9ae0	add	w8, w8, #0x1
00000000007e9ae4	str	w8, [x27]
00000000007e9ae8	mov	w8, #0x2
00000000007e9aec	ldr	x9, [sp, #0x48]
00000000007e9af0	b	0x7e9dfc
00000000007e9af4	stp	x15, x14, [sp, #0x30]
00000000007e9af8	str	x13, [sp, #0x28]
00000000007e9afc	mov	x0, x24
00000000007e9b00	ldr	x1, [sp, #0x68]
00000000007e9b04	mov	w2, #0x1
00000000007e9b08	mov	w3, #0x1
00000000007e9b0c	str	x11, [sp, #0x40]
00000000007e9b10	bl	_GetPlusMinusVertex
00000000007e9b14	ldr	x11, [sp, #0x40]
00000000007e9b18	mov	w16, #0x28
00000000007e9b1c	mov	w12, #0xb0
00000000007e9b20	cmn	w0, #0x2
00000000007e9b24	b.eq	0x7e9e24
00000000007e9b28	ldr	x1, [x24, #0x50]
00000000007e9b2c	smaddl	x10, w23, w16, x1
00000000007e9b30	sxtw	x17, w0
00000000007e9b34	smaddl	x8, w0, w16, x1
00000000007e9b38	ldr	w9, [x8]
00000000007e9b3c	add	w9, w9, #0x1
00000000007e9b40	str	w9, [x8]
00000000007e9b44	ldr	w9, [x10]
00000000007e9b48	add	w9, w9, #0x1
00000000007e9b4c	str	x10, [sp, #0x20]
00000000007e9b50	str	w9, [x10]
00000000007e9b54	smaddl	x10, w27, w20, x19
00000000007e9b58	ldr	w9, [x10, #0x8]!
00000000007e9b5c	add	w9, w9, #0x1
00000000007e9b60	str	x10, [sp, #0x10]
00000000007e9b64	str	w9, [x10]
00000000007e9b68	ldr	w9, [x24, #0x38]
00000000007e9b6c	add	w9, w9, #0x2
00000000007e9b70	str	w9, [x24, #0x38]
00000000007e9b74	ldrh	w8, [x8, #0x16]
00000000007e9b78	cbz	x8, 0x7e9bdc
00000000007e9b7c	mov	x9, #0x0
00000000007e9b80	ldr	x10, [x24, #0x58]
00000000007e9b84	smaddl	x11, w17, w16, x1
00000000007e9b88	ldr	x11, [x11, #0x20]
00000000007e9b8c	ldrsw	x12, [x11, x9, lsl #2]
```

### `GetDoubleBondsMaxCount(ccMolecule const&, ccSet const&, ccSet const&, ccSet const&, ccSet const&, ccSet const&, ccSet const*)`

- **符号原名**：`__Z22GetDoubleBondsMaxCountRK10ccMoleculeRK5ccSetS4_S4_S4_S4_PS3_` (522 行)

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

### `RelocateAromaticCircle(CDGraphic*, CDObjectSet<CDBond> const*, CDObjectSet<CDBond> const&)`

- **符号原名**：`__Z22RelocateAromaticCircleP9CDGraphicPK11CDObjectSetI6CDBondERS4_` (512 行)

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

- **符号原名**：`__Z23GetOddAromaticRingBondsPK10ccMoleculeP5ccSetb` (503 行)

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

### `_SetKnownStereoBondParities`

- **符号原名**：`_SetKnownStereoBondParities` (480 行)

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

### `DropRing(Page*, cs::PointTemplate3D<double>, bool, bool, bool)`

- **符号原名**：`__Z8DropRingP4PageN2cs15PointTemplate3DIdEEbbb` (479 行)

```asm
00000000003200d8	sub	sp, sp, #0x1b0
00000000003200dc	stp	d9, d8, [sp, #0x140]
00000000003200e0	stp	x28, x27, [sp, #0x150]
00000000003200e4	stp	x26, x25, [sp, #0x160]
00000000003200e8	stp	x24, x23, [sp, #0x170]
00000000003200ec	stp	x22, x21, [sp, #0x180]
00000000003200f0	stp	x20, x19, [sp, #0x190]
00000000003200f4	stp	x29, x30, [sp, #0x1a0]
00000000003200f8	add	x29, sp, #0x1a0
00000000003200fc	mov	x21, x4
0000000000320100	mov	x24, x3
0000000000320104	mov	x19, x2
0000000000320108	mov	x23, x1
000000000032010c	mov	x20, x0
0000000000320110	sub	x0, x29, #0x78
0000000000320114	mov	w1, #0x2
0000000000320118	bl	__ZNSt3__16vectorIN2cs15PointTemplate3DIdEENS_9allocatorIS3_EEEC2Em
000000000032011c	adrp	x25, 1004 ; 0x70c000
0000000000320120	add	x25, x25, #0x774
0000000000320124	ldrsh	w8, [x25]
0000000000320128	mov	w9, #0x6
000000000032012c	cmp	w8, #0x8
0000000000320130	csel	w26, w9, w8, gt
0000000000320134	mov	x0, x20
0000000000320138	mov	x1, x23
000000000032013c	mov	x2, #0x0
0000000000320140	bl	__ZNK4Page10FindCDAtomERKN2cs15PointTemplate3DIdEEPK6CDAtom
0000000000320144	mov	x22, x0
0000000000320148	cbz	x0, 0x32022c
000000000032014c	stp	xzr, xzr, [x29, #-0xa0]
0000000000320150	stur	xzr, [x29, #-0x90]
0000000000320154	sub	x2, x29, #0x79
0000000000320158	sub	x3, x29, #0xa0
000000000032015c	mov	x0, x22
0000000000320160	mov	x1, x23
0000000000320164	bl	__ZNK6CDAtom13GetHitAtomPosERKN2cs15PointTemplate3DIdEEPaPS2_
0000000000320168	adrp	x0, 780 ; 0x62c000
000000000032016c	add	x0, x0, #0x945 ; literal pool for: "sproutRingsInsteadOfSpiro"
0000000000320170	bl	__Z11GetPrefBoolPKc
0000000000320174	orr	w8, w0, w24
0000000000320178	cmp	w8, #0x1
000000000032017c	b.ne	0x3203dc
0000000000320180	mov	x0, x22
0000000000320184	bl	__ZNK6CDAtom16GetChemicalBondsEv
0000000000320188	ldp	x9, x8, [x0]
000000000032018c	sub	x8, x8, x9
0000000000320190	cmp	x8, #0x9
0000000000320194	b.lo	0x3203dc
0000000000320198	ldr	x8, [x22]
000000000032019c	ldr	x9, [x8, #0x1f8]
00000000003201a0	sub	x8, x29, #0xc0
00000000003201a4	mov	x0, x22
00000000003201a8	blr	x9
00000000003201ac	sub	x2, x29, #0xc0
00000000003201b0	mov	x0, x20
00000000003201b4	mov	x1, x22
00000000003201b8	mov	w3, #0x0
00000000003201bc	bl	__Z8DropBondP4PageP6CDAtomRKN2cs15PointTemplate3DIdEEb
00000000003201c0	mov	x24, x0
00000000003201c4	ldp	x8, x9, [x0, #0xf0]
00000000003201c8	cmp	x9, x22
00000000003201cc	csel	x10, x8, xzr, eq
00000000003201d0	cmp	x8, x22
00000000003201d4	csel	x0, x9, x10, eq
00000000003201d8	bl	__ZNK6CDAtom16GetChemicalBondsEv
00000000003201dc	ldp	x9, x8, [x0]
00000000003201e0	sub	x8, x8, x9
00000000003201e4	cmp	x8, #0x8
00000000003201e8	b.ne	0x3203cc
00000000003201ec	mov	x0, x24
00000000003201f0	mov	w1, #0x1
00000000003201f4	mov	w2, #0x1
00000000003201f8	mov	w3, #0x1
00000000003201fc	bl	__ZN6CDBond15SetTypeAndOrderEajb
0000000000320200	ldp	x8, x9, [x24, #0xf0]
0000000000320204	cmp	x9, x22
0000000000320208	csel	x10, x8, xzr, eq
000000000032020c	cmp	x8, x22
0000000000320210	csel	x22, x9, x10, eq
0000000000320214	sub	x2, x29, #0x79
0000000000320218	sub	x3, x29, #0xa0
000000000032021c	mov	x0, x22
0000000000320220	mov	x1, x23
0000000000320224	bl	__ZNK6CDAtom13GetHitAtomPosERKN2cs15PointTemplate3DIdEEPaPS2_
0000000000320228	b	0x3203dc
000000000032022c	ldur	x8, [x29, #-0x78]
0000000000320230	ldr	q0, [x23]
0000000000320234	str	q0, [x8]
0000000000320238	ldr	d0, [x23, #0x10]
000000000032023c	str	d0, [x8, #0x10]
0000000000320240	ldrsh	w9, [x25]
0000000000320244	cmp	w9, #0x9
0000000000320248	b.lt	0x32026c
000000000032024c	ldr	d8, [x23]
0000000000320250	b.ne	0x320290
0000000000320254	mov	x0, x20
0000000000320258	mov	w1, #0x805
000000000032025c	bl	__ZNK4Page14GetDrawSettingE10CDXDatumID
0000000000320260	bl	__ZNK9CDVariant8AsDoubleEv
0000000000320264	fmov	d1, #0.50000000
0000000000320268	b	0x3202a4
000000000032026c	ldr	d0, [x23]
0000000000320270	str	d0, [x8, #0x18]
0000000000320274	ldr	d8, [x23, #0x8]
0000000000320278	mov	x0, x20
000000000032027c	mov	w1, #0x805
0000000000320280	bl	__ZNK4Page14GetDrawSettingE10CDXDatumID
0000000000320284	bl	__ZNK9CDVariant8AsDoubleEv
0000000000320288	fadd	d0, d8, d0
000000000032028c	b	0x3202d4
0000000000320290	mov	x0, x20
0000000000320294	mov	w1, #0x805
0000000000320298	bl	__ZNK4Page14GetDrawSettingE10CDXDatumID
000000000032029c	bl	__ZNK9CDVariant8AsDoubleEv
00000000003202a0	fmov	d1, #-0.50000000
00000000003202a4	fmul	d0, d0, d1
00000000003202a8	fadd	d0, d8, d0
00000000003202ac	ldur	x8, [x29, #-0x78]
00000000003202b0	str	d0, [x8, #0x18]
00000000003202b4	ldr	d8, [x23, #0x8]
00000000003202b8	mov	x0, x20
00000000003202bc	mov	w1, #0x805
00000000003202c0	bl	__ZNK4Page14GetDrawSettingE10CDXDatumID
00000000003202c4	bl	__ZNK9CDVariant8AsDoubleEv
00000000003202c8	adrp	x8, 631 ; 0x597000
00000000003202cc	ldr	d1, [x8, #0x210]
00000000003202d0	fmadd	d0, d0, d1, d8
00000000003202d4	ldur	x8, [x29, #-0x78]
00000000003202d8	str	d0, [x8, #0x20]
00000000003202dc	sub	x0, x29, #0x78
00000000003202e0	mov	x1, x19
00000000003202e4	bl	__Z8CalcRingRNSt3__16vectorIN2cs15PointTemplate3DIdEENS_9allocatorIS3_EEEEb
00000000003202e8	sxth	w9, w26
00000000003202ec	ldur	x8, [x29, #-0x78]
00000000003202f0	movi.2d	v0, #0000000000000000
00000000003202f4	cmp	w9, #0x1
00000000003202f8	b.lt	0x320310
00000000003202fc	mov	x10, x8
0000000000320300	ldr	q1, [x10], #0x18
0000000000320304	fadd.2d	v0, v0, v1
0000000000320308	subs	x26, x26, #0x1
000000000032030c	b.ne	0x320300
0000000000320310	scvtf	d1, w9
0000000000320314	dup.2d	v1, v1[0]
0000000000320318	fdiv.2d	v0, v0, v1
000000000032031c	ldr	q1, [x23]
0000000000320320	fsub.2d	v0, v0, v1
0000000000320324	ldr	q1, [x8]
0000000000320328	fsub.2d	v0, v1, v0
000000000032032c	str	q0, [x8]
0000000000320330	ldrsh	w9, [x25]
0000000000320334	cmp	w9, #0x9
0000000000320338	str	q0, [sp]
000000000032033c	b.lt	0x32035c
0000000000320340	b.ne	0x320380
0000000000320344	mov	x0, x20
0000000000320348	mov	w1, #0x805
000000000032034c	bl	__ZNK4Page14GetDrawSettingE10CDXDatumID
0000000000320350	bl	__ZNK9CDVariant8AsDoubleEv
0000000000320354	fmov	d1, #0.50000000
0000000000320358	b	0x320394
000000000032035c	str	d0, [x8, #0x18]
0000000000320360	mov	x0, x20
0000000000320364	mov	w1, #0x805
0000000000320368	bl	__ZNK4Page14GetDrawSettingE10CDXDatumID
000000000032036c	bl	__ZNK9CDVariant8AsDoubleEv
0000000000320370	ldr	q1, [sp]
0000000000320374	mov	d1, v1[1]
0000000000320378	fadd	d0, d1, d0
000000000032037c	b	0x320550
0000000000320380	mov	x0, x20
0000000000320384	mov	w1, #0x805
0000000000320388	bl	__ZNK4Page14GetDrawSettingE10CDXDatumID
000000000032038c	bl	__ZNK9CDVariant8AsDoubleEv
0000000000320390	fmov	d1, #-0.50000000
0000000000320394	fmul	d0, d0, d1
0000000000320398	ldr	q1, [sp]
000000000032039c	fadd	d0, d1, d0
00000000003203a0	ldur	x8, [x29, #-0x78]
00000000003203a4	str	d0, [x8, #0x18]
00000000003203a8	ldr	d8, [x8, #0x8]
00000000003203ac	mov	x0, x20
00000000003203b0	mov	w1, #0x805
00000000003203b4	bl	__ZNK4Page14GetDrawSettingE10CDXDatumID
00000000003203b8	bl	__ZNK9CDVariant8AsDoubleEv
00000000003203bc	adrp	x8, 631 ; 0x597000
00000000003203c0	ldr	d1, [x8, #0x210]
00000000003203c4	fmadd	d0, d0, d1, d8
00000000003203c8	b	0x320550
00000000003203cc	ldr	x8, [x24]
00000000003203d0	ldr	x8, [x8, #0x270]
00000000003203d4	mov	x0, x24
00000000003203d8	blr	x8
00000000003203dc	add	x24, sp, #0xc0
00000000003203e0	ldur	x8, [x29, #-0x78]
00000000003203e4	ldr	q0, [x24, #0x40]
00000000003203e8	str	q0, [x8]
00000000003203ec	ldur	d0, [x29, #-0x90]
00000000003203f0	str	d0, [x8, #0x10]
00000000003203f4	mov	x0, x22
00000000003203f8	bl	__ZNK6CDAtom16GetChemicalBondsEv
00000000003203fc	ldp	x8, x9, [x0]
0000000000320400	cmp	x8, x9
0000000000320404	b.eq	0x320520
0000000000320408	mov	x0, x22
000000000032040c	bl	__ZNK6CDAtom16GetChemicalBondsEv
0000000000320410	ldp	x9, x8, [x0]
0000000000320414	sub	x8, x8, x9
0000000000320418	cmp	x8, #0x11
000000000032041c	b.lo	0x32055c
0000000000320420	mov	x0, x22
0000000000320424	bl	__ZNK6CDAtom16GetChemicalBondsEv
0000000000320428	mov	w23, #0x0
000000000032042c	ldr	x26, [x0]
0000000000320430	mov	x0, x22
0000000000320434	bl	__ZNK6CDAtom16GetChemicalBondsEv
0000000000320438	ldr	x8, [x0, #0x8]
000000000032043c	cmp	x26, x8
0000000000320440	b.eq	0x3207d0
0000000000320444	ldr	x8, [x26]
0000000000320448	ldp	x9, x8, [x8, #0xf0]
000000000032044c	cmp	x8, x22
0000000000320450	csel	x10, x9, xzr, eq
0000000000320454	cmp	x9, x22
0000000000320458	csel	x0, x8, x10, eq
000000000032045c	ldr	x8, [x0]
0000000000320460	ldr	x9, [x8, #0x1f8]
0000000000320464	sub	x8, x29, #0xc0
0000000000320468	blr	x9
000000000032046c	ldur	x8, [x29, #-0x78]
0000000000320470	ldp	d0, d1, [x29, #-0xc0]
0000000000320474	stp	d0, d1, [x8, #0x18]
0000000000320478	ldur	d2, [x29, #-0xb0]
000000000032047c	str	d2, [x8, #0x28]
0000000000320480	ldr	q3, [x8]
0000000000320484	str	q3, [x24]
0000000000320488	ldr	d3, [x8, #0x10]
000000000032048c	str	d3, [sp, #0xd0]
0000000000320490	stp	d0, d1, [sp, #0xa8]
0000000000320494	str	d2, [sp, #0xb8]
0000000000320498	ldrsh	w8, [x25]
000000000032049c	cmp	w8, #0x9
00000000003204a0	cset	w8, lt
00000000003204a4	and	w4, w21, w8
00000000003204a8	add	x1, sp, #0xc0
00000000003204ac	add	x2, sp, #0xa8
00000000003204b0	mov	x0, x20
00000000003204b4	mov	x3, x19
00000000003204b8	mov	w5, #0x1
00000000003204bc	bl	__Z9PlaceRingP4PageN2cs15PointTemplate3DIdEES3_bbb
```

### `CumuleneLabeler<MDLConnTabAtom, MDLConnTabBond>::operator()(std::__1::vector<MDLConnTabAtom, std::__1::allocator<MDLConnTabAtom>>&, std::__1::vector<MDLConnTabBond, std::__1::allocator<MDLConnTabBond>>&)`

- **符号原名**：`__ZN15CumuleneLabelerI14MDLConnTabAtom14MDLConnTabBondEclERNSt3__16vectorIS0_NS3_9allocatorIS0_EEEERNS4_IS1_NS5_IS1_EEEE` (462 行)

```asm
0000000000524e08	sub	sp, sp, #0x150
0000000000524e0c	stp	d9, d8, [sp, #0xe0]
0000000000524e10	stp	x28, x27, [sp, #0xf0]
0000000000524e14	stp	x26, x25, [sp, #0x100]
0000000000524e18	stp	x24, x23, [sp, #0x110]
0000000000524e1c	stp	x22, x21, [sp, #0x120]
0000000000524e20	stp	x20, x19, [sp, #0x130]
0000000000524e24	stp	x29, x30, [sp, #0x140]
0000000000524e28	add	x29, sp, #0x140
0000000000524e2c	mov	x20, x2
0000000000524e30	mov	x19, x1
0000000000524e34	ldp	x9, x8, [x1]
0000000000524e38	sub	x8, x8, x9
0000000000524e3c	asr	x8, x8, #3
0000000000524e40	mov	x21, #0x1bad
0000000000524e44	movk	x21, #0x914c, lsl #16
0000000000524e48	movk	x21, #0xbacf, lsl #32
0000000000524e4c	movk	x21, #0x14c1, lsl #48
0000000000524e50	mul	x1, x8, x21
0000000000524e54	stur	wzr, [x29, #-0x98]
0000000000524e58	sub	x0, x29, #0x80
0000000000524e5c	sub	x2, x29, #0x98
0000000000524e60	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEEC2EmRKi
0000000000524e64	ldp	x9, x8, [x19]
0000000000524e68	sub	x8, x8, x9
0000000000524e6c	asr	x8, x8, #3
0000000000524e70	mul	x1, x8, x21
0000000000524e74	mov	w22, #0x1
0000000000524e78	strb	w22, [sp, #0x90]
0000000000524e7c	sub	x0, x29, #0x98
0000000000524e80	add	x2, sp, #0x90
0000000000524e84	bl	__ZNSt3__16vectorIbNS_9allocatorIbEEEC2EmRKb
0000000000524e88	ldp	x9, x8, [x19]
0000000000524e8c	sub	x8, x8, x9
0000000000524e90	asr	x8, x8, #3
0000000000524e94	mul	x1, x8, x21
0000000000524e98	strb	w22, [sp, #0x78]
0000000000524e9c	add	x0, sp, #0x90
0000000000524ea0	add	x2, sp, #0x78
0000000000524ea4	bl	__ZNSt3__16vectorIbNS_9allocatorIbEEEC2EmRKb
0000000000524ea8	ldp	x9, x8, [x19]
0000000000524eac	sub	x8, x8, x9
0000000000524eb0	asr	x8, x8, #3
0000000000524eb4	mov	x21, #0x1bad
0000000000524eb8	movk	x21, #0x914c, lsl #16
0000000000524ebc	movk	x21, #0xbacf, lsl #32
0000000000524ec0	movk	x21, #0x14c1, lsl #48
0000000000524ec4	mul	x1, x8, x21
0000000000524ec8	add	x0, sp, #0x78
0000000000524ecc	bl	__ZNSt3__16vectorIdNS_9allocatorIdEEEC2Em
0000000000524ed0	ldp	x9, x8, [x19]
0000000000524ed4	sub	x8, x8, x9
0000000000524ed8	asr	x8, x8, #3
0000000000524edc	mul	x1, x8, x21
0000000000524ee0	add	x0, sp, #0x60
0000000000524ee4	bl	__ZNSt3__16vectorIdNS_9allocatorIdEEEC2Em
0000000000524ee8	ldp	x9, x8, [x19]
0000000000524eec	sub	x8, x8, x9
0000000000524ef0	asr	x8, x8, #3
0000000000524ef4	mov	x21, #0x1bad
0000000000524ef8	movk	x21, #0x914c, lsl #16
0000000000524efc	movk	x21, #0xbacf, lsl #32
0000000000524f00	movk	x21, #0x14c1, lsl #48
0000000000524f04	mul	x1, x8, x21
0000000000524f08	add	x0, sp, #0x48
0000000000524f0c	bl	__ZNSt3__16vectorIdNS_9allocatorIdEEEC2Em
0000000000524f10	ldp	x9, x8, [x19]
0000000000524f14	sub	x8, x8, x9
0000000000524f18	asr	x8, x8, #3
0000000000524f1c	mul	x1, x8, x21
0000000000524f20	add	x0, sp, #0x30
0000000000524f24	bl	__ZNSt3__16vectorIdNS_9allocatorIdEEEC2Em
0000000000524f28	ldp	x9, x10, [x20]
0000000000524f2c	ldur	x8, [x29, #-0x78]
0000000000524f30	cmp	x9, x10
0000000000524f34	b.eq	0x5250c0
0000000000524f38	ldur	x11, [x29, #-0x80]
0000000000524f3c	sub	x12, x8, x11
0000000000524f40	asr	x12, x12, #2
0000000000524f44	ldur	x13, [x29, #-0x98]
0000000000524f48	ldr	x14, [sp, #0x90]
0000000000524f4c	ldr	x15, [x19]
0000000000524f50	ldr	x16, [sp, #0x48]
0000000000524f54	ldr	x17, [sp, #0x30]
0000000000524f58	ldr	x0, [sp, #0x78]
0000000000524f5c	ldr	x1, [sp, #0x60]
0000000000524f60	mov	w2, #0x1
0000000000524f64	mov	w3, #0x128
0000000000524f68	ldr	w4, [x9, #0x4]
0000000000524f6c	subs	w4, w4, #0x1
0000000000524f70	b.lt	0x5253d8
0000000000524f74	cmp	x12, x4
0000000000524f78	b.ls	0x5253d8
0000000000524f7c	ldr	w5, [x9, #0x8]
0000000000524f80	subs	w5, w5, #0x1
0000000000524f84	ccmp	x12, x5, #0x0, ge
0000000000524f88	b.ls	0x5253d8
0000000000524f8c	ldr	w5, [x11, x4, lsl #2]
0000000000524f90	add	w5, w5, #0x1
0000000000524f94	str	w5, [x11, x4, lsl #2]
0000000000524f98	ldrsw	x4, [x9, #0x8]
0000000000524f9c	add	x4, x11, x4, lsl #2
0000000000524fa0	ldur	w5, [x4, #-0x4]
0000000000524fa4	add	w5, w5, #0x1
0000000000524fa8	stur	w5, [x4, #-0x4]
0000000000524fac	ldr	w20, [x9, #0xc]
0000000000524fb0	ldrsw	x4, [x9, #0x4]
0000000000524fb4	cmp	w20, #0x1
0000000000524fb8	b.ne	0x524fe4
0000000000524fbc	ldrsw	x5, [x9, #0x8]
0000000000524fc0	sub	x4, x4, #0x1
0000000000524fc4	lsr	x6, x4, #6
0000000000524fc8	lsl	x7, x2, x4
0000000000524fcc	mvn	x20, x7
0000000000524fd0	sub	x5, x5, #0x1
0000000000524fd4	lsr	x7, x5, #6
0000000000524fd8	lsl	x21, x2, x5
0000000000524fdc	mvn	x21, x21
0000000000524fe0	b	0x52502c
0000000000524fe4	sub	w4, w4, #0x1
0000000000524fe8	sxtw	x4, w4
0000000000524fec	lsr	x6, x4, #6
0000000000524ff0	lsl	x21, x2, x4
0000000000524ff4	ldr	x5, [x13, x6, lsl #3]
0000000000524ff8	bic	x5, x5, x21
0000000000524ffc	str	x5, [x13, x6, lsl #3]
0000000000525000	ldrsw	x5, [x9, #0x8]
0000000000525004	sub	x5, x5, #0x1
0000000000525008	lsr	x7, x5, #6
000000000052500c	lsl	x22, x2, x5
0000000000525010	ldr	x23, [x13, x7, lsl #3]
0000000000525014	bic	x23, x23, x22
0000000000525018	str	x23, [x13, x7, lsl #3]
000000000052501c	cmp	w20, #0x2
0000000000525020	b.eq	0x525044
0000000000525024	mvn	x20, x21
0000000000525028	mvn	x21, x22
000000000052502c	ldr	x22, [x14, x6, lsl #3]
0000000000525030	and	x20, x22, x20
0000000000525034	str	x20, [x14, x6, lsl #3]
0000000000525038	ldr	x6, [x14, x7, lsl #3]
000000000052503c	and	x6, x6, x21
0000000000525040	str	x6, [x14, x7, lsl #3]
0000000000525044	ldr	w20, [x11, x4, lsl #2]
0000000000525048	mov	x6, x0
000000000052504c	mov	x7, x1
0000000000525050	cmp	w20, #0x1
0000000000525054	b.eq	0x525068
0000000000525058	cmp	w20, #0x2
000000000052505c	b.ne	0x52507c
0000000000525060	mov	x6, x16
0000000000525064	mov	x7, x17
0000000000525068	madd	x20, x5, x3, x15
000000000052506c	ldr	d0, [x20, #0x8]
0000000000525070	str	d0, [x6, x4, lsl #3]
0000000000525074	ldr	d0, [x20, #0x10]
0000000000525078	str	d0, [x7, x4, lsl #3]
000000000052507c	ldr	w20, [x11, x5, lsl #2]
0000000000525080	mov	x6, x0
0000000000525084	mov	x7, x1
0000000000525088	cmp	w20, #0x1
000000000052508c	b.eq	0x5250a0
0000000000525090	cmp	w20, #0x2
0000000000525094	b.ne	0x5250b4
0000000000525098	mov	x6, x16
000000000052509c	mov	x7, x17
00000000005250a0	madd	x4, x4, x3, x15
00000000005250a4	ldr	d0, [x4, #0x8]
00000000005250a8	str	d0, [x6, x5, lsl #3]
00000000005250ac	ldr	d0, [x4, #0x10]
00000000005250b0	str	d0, [x7, x5, lsl #3]
00000000005250b4	add	x9, x9, #0x50
00000000005250b8	cmp	x9, x10
00000000005250bc	b.ne	0x524f68
00000000005250c0	ldur	x20, [x29, #-0x80]
00000000005250c4	cmp	x20, x8
00000000005250c8	b.eq	0x5253d8
00000000005250cc	mov	w24, #0x0
00000000005250d0	mov	w25, #0x0
00000000005250d4	ldur	x26, [x29, #-0x98]
00000000005250d8	ldr	x27, [sp, #0x90]
00000000005250dc	ldr	x8, [x19]
00000000005250e0	add	x28, x8, #0x20
00000000005250e4	adrp	x8, 1078 ; 0x95b000
00000000005250e8	ldr	d8, [x8, #0xc68]
00000000005250ec	adrp	x21, 1013 ; 0x91a000
00000000005250f0	add	x21, x21, #0x35a ; literal pool for: "CH4"
00000000005250f4	mov	x23, x20
00000000005250f8	sub	x22, x28, #0x20
00000000005250fc	ldr	w8, [x23]
0000000000525100	cmp	w8, #0x2
0000000000525104	b.eq	0x525124
0000000000525108	cbnz	w8, 0x5253a0
000000000052510c	ldrsb	w9, [x28, #0x17]
0000000000525110	tbnz	w9, #0x1f, 0x52513c
0000000000525114	mov	x8, x28
0000000000525118	cmp	w9, #0x1
000000000052511c	b.eq	0x52514c
0000000000525120	b	0x5253a0
0000000000525124	ldrsb	w9, [x28, #0x17]
0000000000525128	tbnz	w9, #0x1f, 0x5251c0
000000000052512c	mov	x8, x28
0000000000525130	cmp	w9, #0x1
0000000000525134	b.eq	0x5251d0
0000000000525138	b	0x5253a0
000000000052513c	ldr	x8, [x28, #0x8]
0000000000525140	cmp	x8, #0x1
0000000000525144	b.ne	0x5253a0
0000000000525148	ldr	x8, [x28]
000000000052514c	ldrb	w8, [x8]
0000000000525150	cmp	w8, #0x43
0000000000525154	b.ne	0x5253a0
0000000000525158	ldr	w8, [x28, #0x1c]
000000000052515c	cbnz	w8, 0x5253a0
0000000000525160	ldr	w8, [x28, #0x20]
0000000000525164	cbnz	w8, 0x5253a0
0000000000525168	ldr	w8, [x28, #0x18]
000000000052516c	cbnz	w8, 0x5253a0
0000000000525170	add	x8, sp, #0x18
0000000000525174	mov	x0, x22
0000000000525178	bl	__ZNK14MDLConnTabAtom8GetAliasEv
000000000052517c	ldrb	w9, [sp, #0x2f]
0000000000525180	sxtb	w8, w9
0000000000525184	ldr	x10, [sp, #0x20]
0000000000525188	cmp	w8, #0x0
000000000052518c	csel	x9, x10, x9, lt
0000000000525190	cbz	x9, 0x525308
0000000000525194	mov	x8, sp
0000000000525198	mov	x0, x22
000000000052519c	bl	__ZNK14MDLConnTabAtom8GetAliasEv
00000000005251a0	ldrsb	w8, [sp, #0x17]
00000000005251a4	tbnz	w8, #0x1f, 0x525330
00000000005251a8	cmp	w8, #0x1
00000000005251ac	b.ne	0x525350
00000000005251b0	ldrb	w8, [sp]
00000000005251b4	cmp	w8, #0x43
00000000005251b8	cset	w19, eq
00000000005251bc	b	0x525364
00000000005251c0	ldr	x8, [x28, #0x8]
00000000005251c4	cmp	x8, #0x1
00000000005251c8	b.ne	0x5253a0
00000000005251cc	ldr	x8, [x28]
00000000005251d0	ldrb	w8, [x8]
00000000005251d4	cmp	w8, #0x43
00000000005251d8	b.ne	0x5253a0
00000000005251dc	ldr	w8, [x28, #0x1c]
00000000005251e0	cbnz	w8, 0x5253a0
00000000005251e4	ldr	w8, [x28, #0x20]
00000000005251e8	cbnz	w8, 0x5253a0
00000000005251ec	ldr	w8, [x28, #0x18]
```

### `_RemoveCalculatedNonStereoBondParities`

- **符号原名**：`_RemoveCalculatedNonStereoBondParities` (462 行)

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

