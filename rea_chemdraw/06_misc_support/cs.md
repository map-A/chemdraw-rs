# 类反汇编规范：`cs`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase/CoreChemistry`
- **方法总数**：514

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `cs::operator|(cs::RectTemplate<double> const&, cs::RectTemplate<double> const&)` | 44 | Complex |
| `cs::RectTemplate<double>::Union(cs::RectTemplate<double> const&)` | 33 | Complex |
| `cs::RectTemplate<double>::IsNull(double const&) const` | 28 | Medium |
| `cs::CornerOrSide cs::PointNearRectCornerOrSide2D<double, double>(cs::PointTemplate2D<double> const&, cs::RectTemplate<double> const&, double, bool, bool)` | 101 | Complex |
| `cs::RectTemplate<double>::IsWithin(cs::RectTemplate<double>) const` | 21 | Medium |
| `cs::RectTemplate<double>::IsEqual(cs::RectTemplate<double> const&, double) const` | 35 | Complex |
| `cs::operator|(cs::RectTemplate<int> const&, cs::RectTemplate<int> const&)` | 30 | Medium |
| `cs::MatrixTemplate3D<double>::RotateByX(double)` | 43 | Complex |
| `cs::MatrixTemplate3D<double>::RotateByY(double)` | 45 | Complex |
| `cs::MatrixTemplate3D<double>::GetInverseMatrix() const` | 107 | Complex |
| `cs::MatrixTemplate3D<double>::~MatrixTemplate3D()` | 1 | Trivial/Inline |
| `cs::MatrixTemplate2D<double>::CalcMatrix(cs::PointTemplate2D<double> const&, cs::PointTemplate2D<double> const&, cs::PointTemplate2D<double> const&, cs::PointTemplate2D<double> const&)` | 73 | Complex |
| `cs::MatrixTemplate3D<double>::~MatrixTemplate3D()` | 1 | Trivial/Inline |
| `cs::MatrixTemplate3D<double>::operator*=(cs::MatrixTemplate3D<double> const&)` | 52 | Complex |
| `cs::MatrixTemplate3D<double>::Det() const` | 81 | Complex |
| `cs::RectTemplate<double>::GetMinDistSquared(cs::RectTemplate<double> const&)` | 34 | Complex |
| `cs::RectTemplate<double>::Intersection(cs::RectTemplate<double> const&, cs::RectTemplate<double> const&)` | 26 | Medium |
| `cs::MatrixTemplate2D<double>::GetMatrix3D() const` | 68 | Complex |
| `cs::RectTemplate<double>::EdgePoint(cs::CornerOrSide) const` | 44 | Complex |
| `cs::csFormulaProperties::~csFormulaProperties()` | 27 | Medium |
| `cs::RectTemplate<double>::Overlaps(cs::RectTemplate<double> const&) const` | 37 | Complex |
| `cs::csFormulaProperties::IncrementRadical(double)` | 6 | Medium |
| `cs::SaveAndRestore<std::__1::vector<AnalysisError, std::__1::allocator<AnalysisError>>>::~SaveAndRestore()` | 16 | Medium |
| `cs::SaveAndRestore<std::__1::vector<AnalysisError, std::__1::allocator<AnalysisError>>>::Release()` | 21 | Medium |
| `cs::RectTemplate<double>::Intersection(cs::RectTemplate<double> const&)` | 26 | Medium |
| `cs::MatrixTemplate3D<double>::operator*(cs::PointTemplate3D<double> const&) const` | 21 | Medium |
| `cs::PointTemplate3D<double>* std::__1::__partition_with_equals_on_left[abi:ue170006]<std::__1::_ClassicAlgPolicy, cs::PointTemplate3D<double>*, std::__1::__less<void, void>&>(cs::PointTemplate3D<double>*, cs::PointTemplate3D<double>*, std::__1::__less<void, void>&)` | 91 | Complex |
| `cs::PointTemplate3D<double>* std::__1::__partial_sort_impl[abi:ue170006]<std::__1::_ClassicAlgPolicy, std::__1::__less<void, void>&, cs::PointTemplate3D<double>*, cs::PointTemplate3D<double>*>(cs::PointTemplate3D<double>*, cs::PointTemplate3D<double>*, cs::PointTemplate3D<double>*, std::__1::__less<void, void>&)` | 117 | Complex |
| `cs::PointTemplate3D<double>* std::__1::__floyd_sift_down[abi:ue170006]<std::__1::_ClassicAlgPolicy, std::__1::__less<void, void>&, cs::PointTemplate3D<double>*>(cs::PointTemplate3D<double>*, std::__1::__less<void, void>&, std::__1::iterator_traits<cs::PointTemplate3D<double>*>::difference_type)` | 41 | Complex |
| `cs::PointTemplate3D<double> cs::NearestPointOnLine2D<cs::PointTemplate3D<double>>(cs::PointTemplate3D<double> const&, cs::PointTemplate3D<double> const&, cs::PointTemplate3D<double> const&, bool, bool)` | 59 | Complex |
| `cs::csTokenizer::~csTokenizer()` | 1 | Trivial/Inline |
| `cs::csTokenizer::~csTokenizer()` | 40 | Complex |
| `cs::csTokenizer::~csTokenizer()` | 5 | Medium |
| `cs::CriticalSection::~CriticalSection()` | 10 | Medium |
| `cs::CriticalSectionLocker::~CriticalSectionLocker()` | 12 | Medium |
| `cs::MatrixTemplate2D<double>::Rotate(double)` | 28 | Medium |
| `cs::MatrixTemplate3D<double>::IsScaling() const` | 37 | Complex |
| `cs::MatrixTemplate3D<double>::RotateByZ(double)` | 43 | Complex |
| `cs::MatrixTemplate3D<double>::SkewByY(double, double)` | 47 | Complex |
| `cs::SaveAndRestore<CDObjectSet<CDObject>>::~SaveAndRestore()` | 13 | Medium |
| `cs::SaveAndRestore<CDObjectSet<CDObject>>::Release()` | 17 | Medium |
| `cs::RectTemplate<double>::GetAngleOfPoint(cs::PointTemplate2D<double> const&)` | 40 | Complex |
| `cs::MatrixTemplate3D<double>::IsDistorting() const` | 23 | Medium |
| `cs::csFileAsString(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 96 | Complex |
| `cs::csPeriodicTable::IsMetal(int)` | 19 | Medium |
| `cs::csInitMap<PropertyType, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>::~csInitMap()` | 10 | Medium |
| `cs::csInitMap<PropertyType, bool>::~csInitMap()` | 10 | Medium |
| `cs::csInitMap<unitPrefix, std::__1::pair<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, double>>::~csInitMap()` | 10 | Medium |
| `cs::csInitMap<PropertyType, std::__1::pair<double, double>>::~csInitMap()` | 10 | Medium |
| `cs::RectTemplate<double>::operator&=(cs::RectTemplate<double> const&)` | 10 | Medium |
| `cs::RectTemplate<double>::Contains(cs::RectTemplate<double>) const` | 12 | Medium |
| `cs::MatrixTemplate2D<double>::operator()(cs::RectTemplate<double> const&) const` | 20 | Medium |
| `cs::SaveAndRestore<std::__1::map<ObjectIndex, unsigned long long, std::__1::less<ObjectIndex>, std::__1::allocator<std::__1::pair<ObjectIndex const, unsigned long long>>>>::~SaveAndRestore()` | 13 | Medium |
| `cs::SaveAndRestore<std::__1::map<ObjectIndex, unsigned long long, std::__1::less<ObjectIndex>, std::__1::allocator<std::__1::pair<ObjectIndex const, unsigned long long>>>>::Release()` | 17 | Medium |
| `cs::RectTemplate<int>::IsEqual(cs::RectTemplate<int> const&, int) const` | 27 | Medium |
| `cs::str_right(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, int)` | 32 | Medium |
| `cs::CriticalSection::~CriticalSection()` | 10 | Medium |
| `cs::CriticalSectionLocker::~CriticalSectionLocker()` | 12 | Medium |
| `cs::csCodeNamesMap<unsigned int>::~csCodeNamesMap()` | 1 | Trivial/Inline |
| `cs::csCodeNamesMap<unsigned int>::LookUpText(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, cs::csMatchCase, unsigned long, char const*) const` | 113 | Complex |
| `cs::csCodeNamesMap<unsigned int>::GetText(unsigned int const&) const` | 219 | Complex |
| `cs::csCodeNamesMap<unsigned int>::csCodeNamesMap(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, cs::csCodeNamesData<unsigned int> const*, bool)` | 51 | Complex |
| `cs::csCodeNamesMap<unsigned int>::Init(cs::csCodeNamesData<unsigned int> const*)` | 29 | Medium |
| `cs::csCodeNamesMap<unsigned int>::~csCodeNamesMap()` | 5 | Medium |
| `cs::csCodeNamesMap<unsigned int>::~csCodeNamesMap()` | 19 | Medium |
| `cs::csCodeNamesMapFlags::~csCodeNamesMapFlags()` | 1 | Trivial/Inline |
| `cs::csCodeNamesMapFlags::~csCodeNamesMapFlags()` | 5 | Medium |
| `cs::SaveAndRestore<csTimeout>::~SaveAndRestore()` | 25 | Medium |
| `cs::SaveAndRestore<ccSet>::~SaveAndRestore()` | 17 | Medium |
| `cs::Aligner::Aligner()` | 12 | Medium |
| `cs::Aligner::Clear()` | 15 | Medium |
| `cs::Aligner::Aligner()` | 12 | Medium |
| `cs::Aligner::AddPair(cs::PointTemplate3D<double> const&, cs::PointTemplate3D<double> const&, double)` | 70 | Complex |
| `cs::Aligner::ComputeAlignment()` | 382 | Complex |
| `cs::Aligner::GetTransform() const` | 2 | Trivial/Inline |
| `cs::Aligner::GetNumberOfPairs() const` | 2 | Trivial/Inline |
| `cs::csPeriodicTableInitializer::InitializePeriodicTable(cs::csPeriodicTable&)` | 184 | Complex |
| `cs::csElement::~csElement()` | 34 | Complex |
| `cs::csElement::AddIsotope(cs::csIsotope const&)` | 7 | Medium |
| `cs::csPeriodicTableInitializer::GenerateTable(cs::csPeriodicTable const&)` | 526 | Complex |
| `cs::csTokenizer::~csTokenizer()` | 1 | Trivial/Inline |
| `cs::csPeriodicTable::IsAlkaliMetal(int)` | 17 | Medium |
| `cs::csPeriodicTable::IsAlkalineEarthMetal(int)` | 17 | Medium |
| `cs::csPeriodicTable::IsNobleGas(int)` | 20 | Medium |
| `cs::csTokenizer::~csTokenizer()` | 40 | Complex |
| `cs::csTokenizer::~csTokenizer()` | 5 | Medium |
| `cs::SingleThreaded::SingleThreaded()` | 46 | Complex |
| `cs::MatrixTemplate3D<double>::RotateByX(double)` | 43 | Complex |
| `cs::MatrixTemplate3D<double>::RotateByY(double)` | 45 | Complex |
| `cs::MatrixTemplate3D<double>::RotateByZ(double)` | 43 | Complex |
| `cs::MatrixTemplate3D<double>::~MatrixTemplate3D()` | 1 | Trivial/Inline |
| `cs::MatrixTemplate3D<double>::~MatrixTemplate3D()` | 1 | Trivial/Inline |
| `cs::MatrixTemplate3D<double>::operator*=(cs::MatrixTemplate3D<double> const&)` | 52 | Complex |
| `cs::csCodeNamesMap<ccRxnCenterMark>::~csCodeNamesMap()` | 1 | Trivial/Inline |
| `cs::csCodeNamesMap<ccRxnCenterMark>::GetText(ccRxnCenterMark const&) const` | 219 | Complex |
| `cs::csCodeNamesMap<ccRxnCenterMark>::LookUpText(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, cs::csMatchCase, unsigned long, char const*) const` | 113 | Complex |
| `cs::csCodeNamesMap<ccGStereoCode>::~csCodeNamesMap()` | 1 | Trivial/Inline |
| `cs::csCodeNamesMap<ccGStereoCode>::GetText(ccGStereoCode const&) const` | 219 | Complex |
| `cs::csCodeNamesMap<ccGStereoCode>::LookUpText(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, cs::csMatchCase, unsigned long, char const*) const` | 113 | Complex |
| `cs::csCodeNamesMap<ccRxnCenterMark>::csCodeNamesMap(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, cs::csCodeNamesData<ccRxnCenterMark> const*, bool)` | 51 | Complex |
| `cs::csCodeNamesMap<ccRxnCenterMark>::Init(cs::csCodeNamesData<ccRxnCenterMark> const*)` | 29 | Medium |
| `cs::csCodeNamesMap<ccRxnCenterMark>::~csCodeNamesMap()` | 5 | Medium |
| `cs::csCodeNamesMap<ccRxnCenterMark>::~csCodeNamesMap()` | 19 | Medium |
| `cs::csCodeNamesMap<ccGStereoCode>::csCodeNamesMap(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, cs::csCodeNamesData<ccGStereoCode> const*, bool)` | 51 | Complex |
| `cs::csCodeNamesMap<ccGStereoCode>::Init(cs::csCodeNamesData<ccGStereoCode> const*)` | 29 | Medium |
| `cs::csCodeNamesMap<ccGStereoCode>::~csCodeNamesMap()` | 5 | Medium |
| `cs::csCodeNamesMap<ccGStereoCode>::~csCodeNamesMap()` | 19 | Medium |
| `cs::MatrixTemplate3D<double>::MatrixTemplate3D()` | 27 | Medium |
| `cs::csCodeNamesMap<ccTetDbLogic::NormalMode>::~csCodeNamesMap()` | 1 | Trivial/Inline |
| `cs::csCodeNamesMap<ccTetDbLogic::NormalMode>::GetText(ccTetDbLogic::NormalMode const&) const` | 219 | Complex |
| `cs::csCodeNamesMap<ccTetDbLogic::NormalMode>::LookUpText(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, cs::csMatchCase, unsigned long, char const*) const` | 113 | Complex |
| `cs::csCodeNamesMap<ccTetDbLogic::NormalMode>::csCodeNamesMap(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, cs::csCodeNamesData<ccTetDbLogic::NormalMode> const*, bool)` | 51 | Complex |
| `cs::csCodeNamesMap<ccTetDbLogic::NormalMode>::Init(cs::csCodeNamesData<ccTetDbLogic::NormalMode> const*)` | 29 | Medium |
| `cs::csCodeNamesMap<ccTetDbLogic::NormalMode>::~csCodeNamesMap()` | 5 | Medium |
| `cs::csCodeNamesMap<ccTetDbLogic::NormalMode>::~csCodeNamesMap()` | 19 | Medium |
| `cs::MatrixTemplate2D<double>::Rotate(double)` | 28 | Medium |
| `cs::SaveAndRestore<BondOrderMap>::~SaveAndRestore()` | 14 | Medium |
| `cs::SaveAndRestore<BondOrderMap>::Release()` | 18 | Medium |
| `cs::csCodeNamesMap<long>::GetText(long const&) const` | 219 | Complex |
| `cs::csCodeNamesMap<long>::~csCodeNamesMap()` | 1 | Trivial/Inline |
| `cs::csCodeNamesMap<long>::csCodeNamesMap(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, cs::csCodeNamesData<long> const*, bool)` | 51 | Complex |
| `cs::csCodeNamesMap<long>::Init(cs::csCodeNamesData<long> const*)` | 27 | Medium |
| `cs::csCodeNamesMap<long>::~csCodeNamesMap()` | 5 | Medium |
| `cs::csCodeNamesMap<long>::~csCodeNamesMap()` | 19 | Medium |
| `cs::csPeriodicTable::IsMetal(int)` | 19 | Medium |
| `cs::csElement::SetFullName(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 49 | Complex |
| `cs::csElement::SetSym(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 49 | Complex |
| `cs::csElement::SetValences(std::__1::vector<int, std::__1::allocator<int>>)` | 66 | Complex |
| `cs::csElement::csElement(cs::csElement const&)` | 132 | Complex |
| `cs::csIsotope* std::__1::__uninitialized_allocator_copy_impl[abi:ue170006]<std::__1::allocator<cs::csIsotope>, cs::csIsotope*, cs::csIsotope*, cs::csIsotope*>(std::__1::allocator<cs::csIsotope>&, cs::csIsotope*, cs::csIsotope*, cs::csIsotope*)` | 51 | Complex |
| `cs::csCodeNamesMap<long>::LookUpText(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, cs::csMatchCase, unsigned long, char const*) const` | 113 | Complex |
| `cs::csPeriodicTable::GetMass(int) const` | 36 | Complex |
| `cs::csPeriodicTable::IsHalogen(int)` | 20 | Medium |
| `cs::csCodeNamesMap<ccComparisonPacket::DiffType>::GetText(ccComparisonPacket::DiffType const&) const` | 219 | Complex |
| `cs::csCodeNamesMap<ccComparisonPacket::DiffType>::~csCodeNamesMap()` | 1 | Trivial/Inline |
| `cs::csCodeNamesMap<ccComparisonPacket::DiffType>::csCodeNamesMap(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, cs::csCodeNamesData<ccComparisonPacket::DiffType> const*, bool)` | 51 | Complex |
| `cs::csCodeNamesMap<ccComparisonPacket::DiffType>::Init(cs::csCodeNamesData<ccComparisonPacket::DiffType> const*)` | 29 | Medium |
| `cs::csCodeNamesMap<ccComparisonPacket::DiffType>::~csCodeNamesMap()` | 5 | Medium |
| `cs::csCodeNamesMap<ccComparisonPacket::DiffType>::~csCodeNamesMap()` | 19 | Medium |
| `cs::csGetLineEndChars()` | 3 | Trivial/Inline |
| `cs::StartOfFirstParen(char const*)` | 16 | Medium |
| `cs::CloseForFirstParen(char const*)` | 58 | Complex |
| `cs::IsNonWhiteSpaceControlCharacter(unsigned short)` | 14 | Medium |
| `cs::IsHyphen(char32_t)` | 6 | Medium |
| `cs::IsBulletChar(char32_t)` | 6 | Medium |
| `cs::IsMinusSign(char)` | 3 | Trivial/Inline |
| `cs::IsPlusSign(char)` | 3 | Trivial/Inline |
| `cs::IsChargeSign(char)` | 5 | Medium |
| `cs::GetDecimalPoint()` | 56 | Complex |
| `cs::GetGroupSeparator()` | 56 | Complex |
| `cs::GetGroupingSize()` | 48 | Complex |
| `cs::csLooksLikeAscii(char const*, int)` | 34 | Complex |
| `cs::csStripNonAscii(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&)` | 55 | Complex |
| `cs::csEnumerateAllCombinationsWithinSet<ccSet>::~csEnumerateAllCombinationsWithinSet()` | 15 | Medium |
| `cs::csEnumerateAllCombinationsWithinSet<ccSet>::csEnumerateAllCombinationsWithinSet(ccSet const&, bool, std::__1::vector<ccSet, std::__1::allocator<ccSet>> const*)` | 93 | Complex |
| `cs::csEnumerateAllCombinationsWithinSet<ccSet>::Recurse(ccSet&, ccSet::const_iterator)` | 90 | Complex |
| `cs::csInitMap<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>::~csInitMap()` | 10 | Medium |
| `cs::csCompareTextStreams::csCompareTextStreams(char const*, char const*, cs::csCompareTextStreams::Parameters const&)` | 26 | Medium |
| `cs::csCompareTextStreams::csCompareTextStreams(char const*, char const*, cs::csCompareTextStreams::Parameters const&)` | 1 | Trivial/Inline |
| `cs::csCompareTextStreams::Identical(cs::csCompareTextStreams::Output&)` | 397 | Complex |
| `cs::csCompareTextStreams::DraftNextLine(cs::csTokenizer&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&, int&)` | 188 | Complex |
| `cs::str_equal(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, cs::csMatchCase)` | 50 | Complex |
| `cs::strn_equal(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, unsigned long, cs::csMatchCase)` | 18 | Medium |
| `cs::str_removeTrailingSubstring(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&, char const*, cs::csMatchCase)` | 41 | Complex |
| `cs::str_endsWith(char const*, char const*, cs::csMatchCase)` | 44 | Complex |
| `cs::str_startsWith(char const*, char const*, cs::csMatchCase)` | 44 | Complex |
| `cs::str_contains(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, cs::csMatchCase)` | 190 | Complex |
| `cs::str_isAbbreviatedKeyword(char const*, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, int)` | 27 | Medium |
| `cs::str_isAbbreviatedKeyword(char const**, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, int)` | 23 | Medium |
| `cs::IsOnlyWhitespace(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 37 | Complex |
| `cs::TrimWhitespaceLeft(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 57 | Complex |
| `cs::TrimWhitespaceRight(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 43 | Complex |
| `cs::TrimWhitespaceLeftRight(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 25 | Medium |
| `cs::str_trimRight(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&, char const*)` | 51 | Complex |
| `cs::str_trimLeft(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&, char const*)` | 57 | Complex |
| `cs::str_compareNoCase(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 123 | Complex |
| `cs::str_findNoCase(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, char const*, unsigned long)` | 20 | Medium |
| `cs::str_findString(char const*, char const*, cs::csMatchCase, cs::csWholeWordOnly, char const*)` | 212 | Complex |
| `cs::str_replaceString(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, cs::csMatchCase, cs::csWholeWordOnly, char const*, int)` | 351 | Complex |
| `cs::str_replace_ip(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&, char const*, char const*, cs::csMatchCase, bool)` | 158 | Complex |
| `cs::str_replace(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, char const*, char const*, cs::csMatchCase, bool)` | 63 | Complex |
| `cs::str_removeExtraSpaces(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&, char)` | 42 | Complex |
| `cs::str_removeNewLines(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&, char*)` | 84 | Complex |
| `cs::EncloseString(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&, char, char)` | 64 | Complex |
| `cs::UnencloseString(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&, char, char)` | 54 | Complex |
| `cs::QuoteString(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&, char, bool)` | 110 | Complex |
| `cs::IsQuoted(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 36 | Complex |
| `cs::UnquoteString(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&, bool)` | 68 | Complex |
| `cs::DoubleSingleQuotes(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&)` | 88 | Complex |
| `cs::ReadStringFromStream(std::__1::basic_istream<char, std::__1::char_traits<char>>&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&)` | 66 | Complex |
| `cs::csPushLocale::csPushLocale(int, char const*)` | 117 | Complex |
| `cs::csPushLocale::csPushLocale(int, char const*)` | 1 | Trivial/Inline |
| `cs::csPushLocale::~csPushLocale()` | 29 | Medium |
| `cs::csPushLocale::~csPushLocale()` | 1 | Trivial/Inline |
| `cs::csPushLocale::~csPushLocale()` | 5 | Medium |
| `cs::csPushNumericLocale::csPushNumericLocale(char const*)` | 11 | Medium |
| `cs::csPushNumericLocale::csPushNumericLocale(char const*)` | 11 | Medium |
| `cs::str_padRight(char*, int, int*, char, cs::csTruncateMode)` | 56 | Complex |
| `cs::str_padRight(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, int, char, cs::csTruncateMode)` | 80 | Complex |
| `cs::str_padLeft(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, int, char, cs::csTruncateMode)` | 79 | Complex |
| `cs::str_padSides(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, int, char, cs::csTruncateMode, bool)` | 169 | Complex |
| `cs::str_isGoodAsciiString(char const*, bool, long)` | 37 | Complex |
| `cs::str_replaceControlCharacters_ip(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&, char, int*)` | 33 | Complex |
| `cs::str_removeEnclosedGroups(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&, char const*)` | 88 | Complex |
| `cs::str_truncate(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, int, char const*)` | 68 | Complex |
| `cs::str_collapseSpacesToTabs(char const*)` | 35 | Complex |
| `cs::str_ConvertStreamToVectorOfLines(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::vector<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::allocator<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>>&)` | 202 | Complex |
| `cs::IsInteger(char const*, int*)` | 17 | Medium |
| `cs::IsReal(char const*, double*)` | 17 | Medium |
| `cs::IsReal_loc(char const*, double*)` | 82 | Complex |
| `cs::IsInteger(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, int*)` | 21 | Medium |
| `cs::IsReal(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, double*)` | 21 | Medium |
| `cs::IsReal_loc(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, double*)` | 5 | Medium |
| `cs::IsNumeric(char const*, double*)` | 30 | Medium |
| `cs::IsNumeric(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, double*)` | 5 | Medium |
| `cs::IsNumeric_loc(char const*, double*)` | 24 | Medium |
| `cs::IsNumeric_loc(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, double*)` | 5 | Medium |
| `cs::IsAlpha(char const*)` | 11 | Medium |
| `cs::IsAlpha(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 20 | Medium |
| `cs::IsAlphaNum(char const*)` | 13 | Medium |
| `cs::IsAlphaNum(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 23 | Medium |
| `cs::csStrToInt(char const*)` | 19 | Medium |
| `cs::StrToDub(char const*)` | 19 | Medium |
| `cs::StrToDub_loc(char const*)` | 57 | Complex |
| `cs::StrToInt_loc(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 69 | Complex |
| `cs::NumToStr_loc(int, int)` | 9 | Medium |
| `cs::NumToStr_loc(unsigned int, int)` | 9 | Medium |
| `cs::NumToStr_loc(long, int)` | 9 | Medium |
| `cs::NumToStr_loc(unsigned long, int)` | 9 | Medium |
| `cs::NumToStr_loc(double const&, int)` | 1 | Trivial/Inline |
| `cs::NumToStr_loc(long long const&, int)` | 1 | Trivial/Inline |
| `cs::NumToStr_loc(unsigned long long const&, int)` | 1 | Trivial/Inline |
| `cs::NumToStr(int, char const*)` | 9 | Medium |
| `cs::NumToStr(unsigned int, char const*)` | 9 | Medium |
| `cs::NumToStr(double const&, char const*)` | 1 | Trivial/Inline |
| `cs::NumToStr(long long const&, char const*)` | 1 | Trivial/Inline |
| `cs::NumToStr(unsigned long long const&, char const*)` | 1 | Trivial/Inline |
| `cs::NumToStr(void const*)` | 10 | Medium |
| `cs::str_NumToStrWithCommas(int, int)` | 59 | Complex |
| `cs::NumToStr_Exp(double const&, int)` | 69 | Complex |
| `cs::NumToStr_Legal(long, char const*, char, long, long)` | 43 | Complex |
| `cs::csFormatPercent(double const&, bool, int)` | 47 | Complex |
| `cs::csFormatFrequencyWithoutLeadingZero(double const&, int)` | 65 | Complex |
| `cs::csDoubleAsHex(double const&)` | 31 | Medium |
| `cs::csDoubleWithHex(double const&)` | 132 | Complex |
| `cs::csStringIsDecimalInteger(char const*, bool, bool, char const**)` | 40 | Complex |
| `cs::ReadIntegerInAnyBase(char const*, int&, bool, char const**)` | 50 | Complex |
| `cs::ParseNumericRange(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, double*, double*, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>*, bool*)` | 254 | Complex |
| `cs::ScanOneNumber(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&, double*)` | 174 | Complex |
| `cs::BuildNumericRange(double, double, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 115 | Complex |
| `cs::csParseRange(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, int&, int&, Tristate*, Tristate*, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>*)` | 195 | Complex |
| `cs::csInternationalize(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, char const*, char const*, char const*)` | 93 | Complex |
| `cs::csUninternationalize(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, char const*, char const*, char const*)` | 94 | Complex |
| `cs::csPushNumericLocale::~csPushNumericLocale()` | 1 | Trivial/Inline |
| `cs::csPushNumericLocale::~csPushNumericLocale()` | 5 | Medium |
| `cs::csCodeNamesMap<CDXNodeType>::~csCodeNamesMap()` | 1 | Trivial/Inline |
| `cs::csCodeNamesMap<CDXNodeType>::GetText(CDXNodeType const&) const` | 219 | Complex |
| `cs::csCodeNamesMap<CDXNodeType>::csCodeNamesMap(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, cs::csCodeNamesData<CDXNodeType> const*, bool)` | 51 | Complex |
| `cs::csCodeNamesMap<CDXNodeType>::Init(cs::csCodeNamesData<CDXNodeType> const*)` | 29 | Medium |
| `cs::csCodeNamesMap<CDXNodeType>::~csCodeNamesMap()` | 5 | Medium |
| `cs::csCodeNamesMap<CDXNodeType>::~csCodeNamesMap()` | 19 | Medium |
| `cs::IsConsonant(char)` | 30 | Medium |
| `cs::DivR(long, short)` | 15 | Medium |
| `cs::csRange::Text(bool) const` | 52 | Complex |
| `cs::csRange_double::Text(bool, char const*) const` | 109 | Complex |
| `cs::csIsPrime(int)` | 22 | Medium |
| `cs::csFindPrime(int)` | 20 | Medium |
| `cs::csFindNearestPrime(int)` | 40 | Complex |
| `cs::csInitVector<std::__1::pair<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, int>>::operator<<(std::__1::pair<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, int> const&)` | 14 | Medium |
| `cs::Roman2Arabic(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 117 | Complex |
| `cs::Arabic2Roman(int)` | 47 | Complex |
| `cs::csEnumeratePermutations::csEnumeratePermutations(int, int, bool)` | 12 | Medium |
| `cs::csEnumeratePermutations::SetUp(int, int, bool)` | 44 | Complex |
| `cs::csEnumeratePermutations::csEnumeratePermutations(int, int, bool)` | 12 | Medium |
| `cs::csEnumeratePermutations::~csEnumeratePermutations()` | 12 | Medium |
| `cs::csEnumeratePermutations::~csEnumeratePermutations()` | 12 | Medium |
| `cs::csEnumeratePermutations::~csEnumeratePermutations()` | 12 | Medium |
| `cs::csEnumeratePermutations::csEnumeratePermutations()` | 4 | Trivial/Inline |
| `cs::csEnumeratePermutations::csEnumeratePermutations()` | 4 | Trivial/Inline |
| `cs::csEnumeratePermutations::Next(std::__1::vector<int, std::__1::allocator<int>>&)` | 2 | Trivial/Inline |
| `cs::csEnumeratePermutations_Impl::Next(std::__1::vector<int, std::__1::allocator<int>>&)` | 39 | Complex |
| `cs::csEnumeratePermutations::NumPermutations() const` | 8 | Medium |
| `cs::csEnumeratePermutations::Current(std::__1::vector<int, std::__1::allocator<int>>&) const` | 2 | Trivial/Inline |
| `cs::csEnumeratePermutations_Impl::Current(std::__1::vector<int, std::__1::allocator<int>>&)` | 26 | Medium |
| `cs::csEnumeratePermutations::IndexOfNext() const` | 3 | Trivial/Inline |
| `cs::csEnumeratePermutations::GetDescription(int&, int&, bool&) const` | 8 | Medium |
| `cs::csEnumeratePermutations::NumPermutations(int, int, bool)` | 1 | Trivial/Inline |
| `cs::csEnumeratePermutations_Impl::NumPermutations(int, int, bool)` | 77 | Complex |
| `cs::csEnumeratePermutations_Impl::csEnumeratePermutations_Impl(int, int, bool)` | 72 | Complex |
| `cs::csEnumeratePermutations_Impl::FillRest(int, int)` | 100 | Complex |
| `cs::comp::operator()(std::__1::pair<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, int> const&)` | 39 | Complex |
| `cs::RWPreferences::operator()(char const*, int&, char const*)` | 123 | Complex |
| `cs::RWPreferences::operator()(char const*, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&, char const*)` | 108 | Complex |
| `cs::RWPreferences::operator()(char const*, bool&, char const*)` | 17 | Medium |
| `cs::RWPreferences::operator()(char const*, short&, char const*)` | 15 | Medium |
| `cs::RWPreferences::operator()(char const*, double&, char const*)` | 43 | Complex |
| `cs::RWPreferences::operator()(char const*, long&, char const*)` | 77 | Complex |
| `cs::RWPreferences::operator()(char const*, unsigned long&, char const*)` | 77 | Complex |
| `cs::RWPreferences::operator()(char const*, unsigned int&, char const*)` | 1 | Trivial/Inline |
| `cs::SaveAndRestore<ccOrbits>::~SaveAndRestore()` | 17 | Medium |
| `cs::csAccumulateExtrema<mstSearch::StructureTimingPair, std::__1::greater<mstSearch::StructureTimingPair>>::~csAccumulateExtrema()` | 16 | Medium |
| `cs::AnalyzedElement::~AnalyzedElement()` | 1 | Trivial/Inline |
| `cs::AnalyzedElement::~AnalyzedElement()` | 1 | Trivial/Inline |
| `cs::csAccumulateExtrema<mstSearch::StructureTimingPair, std::__1::greater<mstSearch::StructureTimingPair>>::~csAccumulateExtrema()` | 16 | Medium |
| `cs::AnalyzedElement::operator<(cs::AnalyzedElement const&) const` | 39 | Complex |
| `cs::AnalyzedElement::operator==(cs::AnalyzedElement const&) const` | 11 | Medium |
| `cs::AnalyzedElement::operator!=(cs::AnalyzedElement const&) const` | 11 | Medium |
| `cs::AnalyzedElement::AnalyzedElement(int, int)` | 33 | Complex |
| `cs::AnalyzedElement::AnalyzedElement(int, int)` | 1 | Trivial/Inline |
| `cs::AnalyzedElement::TotalMass() const` | 19 | Medium |
| `cs::AnalyzedElement::TotalExactMass() const` | 28 | Medium |
| `cs::AnalyzedElement::PutOneElement(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&, std::__1::vector<unsigned char, std::__1::allocator<unsigned char>>&, double, int, bool) const` | 333 | Complex |
| `cs::csFormulaProperties::csFormulaProperties(char const*, char const*, char const*)` | 29 | Medium |
| `cs::csFormulaProperties::csFormulaProperties(char const*, char const*, char const*)` | 29 | Medium |
| `cs::csFormulaProperties::Clear()` | 25 | Medium |
| `cs::csFormulaProperties::Invalidate()` | 37 | Complex |
| `cs::csFormulaProperties::IncrementCharge(double)` | 6 | Medium |
| `cs::csFormulaProperties::operator=(cs::csFormulaProperties const&)` | 34 | Complex |
| `cs::csFormulaProperties::operator==(cs::csFormulaProperties const&) const` | 107 | Complex |
| `cs::csFormulaProperties::AddFormula(cs::csFormulaProperties const&, double)` | 87 | Complex |
| `cs::csFormulaProperties::operator-=(cs::csFormulaProperties const&)` | 84 | Complex |
| `cs::csFormulaProperties::IncrementAtom(double, int, double, double, int, int, bool)` | 133 | Complex |
| `cs::csFormulaProperties::IncrementAtom(double, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, double, double, int, int, bool)` | 108 | Complex |
| `cs::csFormulaProperties::GetFormula(std::__1::vector<unsigned char, std::__1::allocator<unsigned char>>*) const` | 935 | Complex |
| `cs::csFormulaProperties::GetRadicalChar() const` | 6 | Medium |
| `cs::csFormulaProperties::GetFormulaHTML() const` | 130 | Complex |
| `cs::csFormulaProperties::GetCount(int, int) const` | 98 | Complex |
| `cs::csFormulaProperties::GetCount(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 15 | Medium |
| `cs::csFormulaProperties::GetExactMass() const` | 65 | Complex |
| `cs::csFormulaProperties::GetMolWeight() const` | 65 | Complex |
| `cs::csFormulaProperties::AddAnalysisElement(cs::ElementNumber, double) const` | 60 | Complex |
| `cs::csFormulaProperties::GetFractionalWeightOfElement(cs::ElementNumber) const` | 92 | Complex |
| `cs::csFormulaProperties::GetAnalysis() const` | 122 | Complex |
| `cs::csFormulaProperties::GetMOverZ(int) const` | 317 | Complex |
| `cs::csFormulaProperties::GetMWMap(double) const` | 407 | Complex |
| `cs::(anonymous namespace)::ProcessByExpectationValue(std::__1::map<double, double, std::__1::less<double>, std::__1::allocator<std::__1::pair<double const, double>>>&, std::__1::map<double, double, std::__1::less<double>, std::__1::allocator<std::__1::pair<double const, double>>>&, std::__1::multimap<double, cs::csIsotope, std::__1::greater<double>, std::__1::allocator<std::__1::pair<double const, cs::csIsotope>>> const&, int const&)` | 108 | Complex |
| `cs::csFormulaProperties::GetNumAtoms() const` | 28 | Medium |
| `cs::csFormulaProperties::GetNumHeavyAtoms() const` | 30 | Medium |
| `cs::csFormulaProperties::~csFormulaProperties()` | 1 | Trivial/Inline |
| `cs::csFormulaProperties::~csFormulaProperties()` | 5 | Medium |
| `cs::csFormulaProperties::IncrementRadical(double)` | 6 | Medium |
| `cs::csFormulaProperties::~csFormulaProperties()` | 24 | Medium |
| `cs::operator|(cs::RectTemplate<double> const&, cs::RectTemplate<double> const&)` | 44 | Complex |
| `cs::RectTemplate<double>::IsNull(double const&) const` | 28 | Medium |
| `cs::csTreeNode<algKDTreeNodeData*>::SetBinaryLeftChild(algKDTreeNodeData*&)` | 26 | Medium |
| `cs::csTreeNode<algKDTreeNodeData*>::SetBinaryRightChild(algKDTreeNodeData*&)` | 26 | Medium |
| `cs::csTreeNode<algKDTreeNodeData*>::SetRightChild(cs::csTreeNode<algKDTreeNodeData*>*)` | 21 | Medium |
| `cs::csTreeNode<algKDTreeNodeData*>::SetLeftChild(cs::csTreeNode<algKDTreeNodeData*>*)` | 21 | Medium |
| `cs::csTreeNode<algKDTreeNodeData*>::~csTreeNode()` | 14 | Medium |
| `cs::csTreeNode<algKDTreeNodeData*>::NextInChain_depth()` | 22 | Medium |
| `cs::csTreeNode<algKDTreeNodeData*>::GetChildFollowingOrNull(cs::csTreeNode<algKDTreeNodeData*> const*)` | 25 | Medium |
| `cs::PointTemplate3D<double>::IsNull() const` | 23 | Medium |
| `cs::csPeriodicTable::GetWeight(int) const` | 36 | Complex |
| `cs::SaveAndRestore<ccSet>::SaveAndRestore(ccSet&, ccSet const&)` | 25 | Medium |
| `cs::LineFromPoints(std::__1::vector<cs::PointTemplate3D<double>, std::__1::allocator<cs::PointTemplate3D<double>>> const&, cs::PointTemplate3D<double>&, cs::PointTemplate3D<double>&)` | 252 | Complex |
| `cs::MatrixTemplate3D<double>::GetInverseMatrix() const` | 107 | Complex |
| `cs::PointToPlane(cs::PointTemplate3D<double> const&, cs::PointTemplate3D<double> const&, cs::PointTemplate3D<double> const&)` | 25 | Medium |
| `cs::PlaneFromPoints(std::__1::vector<cs::PointTemplate3D<double>, std::__1::allocator<cs::PointTemplate3D<double>>> const&, cs::PointTemplate3D<double>&, cs::PointTemplate3D<double>&)` | 77 | Complex |
| `cs::LineIntersectionOfCircle(cs::PointTemplate3D<double> const&, cs::PointTemplate3D<double> const&, cs::PointTemplate3D<double> const&, double, cs::PointTemplate3D<double>&, cs::PointTemplate3D<double>&)` | 75 | Complex |
| `cs::LineIntersectionOfPlanes(cs::PointTemplate3D<double> const&, cs::PointTemplate3D<double> const&, cs::PointTemplate3D<double> const&, cs::PointTemplate3D<double> const&, cs::PointTemplate3D<double>&, cs::PointTemplate3D<double>&)` | 117 | Complex |
| `cs::FindIntersection3D(cs::PointTemplate3D<double> const&, cs::PointTemplate3D<double> const&, cs::PointTemplate3D<double> const&, cs::PointTemplate3D<double> const&)` | 248 | Complex |
| `cs::LeastSquaresFitForThreePairsOfPoints(cs::PointTemplate3D<double> const&, cs::PointTemplate3D<double> const&, cs::PointTemplate3D<double> const&, cs::PointTemplate3D<double> const&, cs::PointTemplate3D<double> const&, cs::PointTemplate3D<double> const&, cs::MatrixTemplate3D<double>&, bool)` | 960 | Complex |
| `cs::MatrixTemplate3D<double>::GetTransposeMatrix() const` | 44 | Complex |
| `cs::MatrixTemplate3D<double>::operator*(cs::PointTemplate3D<double> const&) const` | 21 | Medium |
| `cs::FindAlignmentTransform(std::__1::vector<cs::PointTemplate3D<double>, std::__1::allocator<cs::PointTemplate3D<double>>> const&, std::__1::vector<cs::PointTemplate3D<double>, std::__1::allocator<cs::PointTemplate3D<double>>> const&, cs::MatrixTemplate3D<double>&)` | 393 | Complex |
| `cs::MatrixTemplate3D<double>::RotateByOrient(cs::PointTemplate3D<double> const&, cs::PointTemplate3D<double> const&, cs::PointTemplate3D<double> const&)` | 101 | Complex |
| `cs::FastOverlayTransform(std::__1::vector<cs::PointTemplate3D<double>, std::__1::allocator<cs::PointTemplate3D<double>>> const&, std::__1::vector<cs::PointTemplate3D<double>, std::__1::allocator<cs::PointTemplate3D<double>>> const&, cs::MatrixTemplate3D<double>&, double, double, double*, bool)` | 349 | Complex |
| `cs::NearestPointOnLine3D(cs::PointTemplate3D<double> const&, cs::PointTemplate3D<double> const&, cs::PointTemplate3D<double> const&, bool, bool)` | 36 | Complex |
| `cs::DistanceToLineSegment3D(cs::PointTemplate3D<double> const&, cs::PointTemplate3D<double> const&, cs::PointTemplate3D<double> const&)` | 48 | Complex |
| `cs::MatrixTemplate3D<double>::Det() const` | 81 | Complex |
| `cs::HasNGStereo(ccMolecule const*)` | 58 | Complex |
| `cs::HasGStereo(ccMolecule const*)` | 38 | Complex |
| `cs::CanBeBothCisOrTransInRing(ccSet const&, ccRingInfo const&, ccBond const&)` | 57 | Complex |
| `cs::HasSymmetry(ccSymmetry const&, int, int)` | 9 | Medium |
| `cs::HasSymmetry(ccAdj const&, ccSymmetry const&, int)` | 29 | Medium |
| `cs::HasASymmetricEnd(ccMolecule const*, ccBond const*, int)` | 66 | Complex |
| `cs::HasSufficientConnectionsForCisOrTrans(ccAdj const&, ccVal const&, ccMolecule const*, ccBond const*)` | 86 | Complex |
| `cs::CheckAmbiguousDoubleBonds(ccMolecule*)` | 173 | Complex |
| `cs::FindIsolatedDelocalizedRingBonds(ccMolecule*)` | 153 | Complex |
| `cs::AttemptToCheckIsChiralCompound(CDXDocument const*)` | 117 | Complex |
| `cs::HasAtomOverlap(ccMolecule const&)` | 327 | Complex |
| `cs::HasChiralBond(ccMolecule const&)` | 38 | Complex |
| `cs::ScoreAtomOverlap(ccMolecule const&)` | 170 | Complex |
| `cs::CountBondCrossings(ccMolecule const&)` | 104 | Complex |
| `cs::GetBondLengthVariance(ccMolecule const&)` | 39 | Complex |
| `cs::GetXYBounds(ccMolecule const&)` | 49 | Complex |
| `cs::csMessageBox(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 1 | Trivial/Inline |
| `cs::csMessageBox_OkCancel(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 2 | Trivial/Inline |
| `cs::csMessageBox_YesNo(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 6 | Medium |
| `cs::csMessageBox_YesNoAlways(Tristate&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 12 | Medium |
| `cs::csInputString(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&)` | 6 | Medium |
| `cs::csMakeVirtualProgressDialog()` | 5 | Medium |
| `cs::csVirtualProgressDialog::MakeProgressString()` | 233 | Complex |
| `cs::csInputInteger(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, int&, bool)` | 57 | Complex |
| `cs::csInputRange(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&, int&, int&, Tristate*, Tristate*)` | 91 | Complex |
| `cs::csInputList(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, csSetVector&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&)` | 92 | Complex |
| `cs::csCodeNamesMapFlags::GetFlagsText(unsigned int const&, char const*) const` | 143 | Complex |
| `cs::csCodeNamesMapFlags::LookUpTextList(char const*, unsigned int&, cs::csMatchCase, unsigned long, char const*, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>*) const` | 187 | Complex |
| `cs::csTokenizer::csTokenizer(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, char const*, unsigned int)` | 130 | Complex |
| `cs::csTokenizer::SetDelimiters(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 20 | Medium |
| `cs::csTokenizer::csTokenizer(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, char const*, unsigned int)` | 1 | Trivial/Inline |
| `cs::csTokenizer::SetNestingCharacters(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 60 | Complex |
| `cs::csTokenizer::SetDelimiters(int, char const**)` | 11 | Medium |
| `cs::csTokenizer::TranscribeToEndOfNest(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&, int, bool, std::__1::vector<std::__1::pair<int, int>, std::__1::allocator<std::__1::pair<int, int>>>&)` | 382 | Complex |
| `cs::csTokenizer::AppendSubgroupUpdatingNestLocations(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&, std::__1::vector<std::__1::pair<int, int>, std::__1::allocator<std::__1::pair<int, int>>>&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::vector<std::__1::pair<int, int>, std::__1::allocator<std::__1::pair<int, int>>>&)` | 35 | Complex |
| `cs::csTokenizer::SkipOverBlanks()` | 42 | Complex |
| `cs::csTokenizer::GetResidue()` | 14 | Medium |
| `cs::csTokenizer::Next(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&, char*, char*)` | 483 | Complex |
| `cs::csTokenizer::TrimRight(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&) const` | 53 | Complex |
| `cs::csTokenizer::SetCursor(int)` | 2 | Trivial/Inline |
| `cs::csEatAndReturnNextToken(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&, char const*, char*)` | 76 | Complex |
| `cs::csPatternInput::csPatternInput(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, char, cs::csMatchCase, cs::csWholeWordOnly, int, bool)` | 445 | Complex |
| `cs::csPatternInput::csPatternInput(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, char, cs::csMatchCase, cs::csWholeWordOnly, int, bool)` | 1 | Trivial/Inline |
| `cs::csPatternInput::Scan(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, ...)` | 46 | Complex |
| `cs::csPatternInput::ScanToBuffer(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::vector<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::allocator<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>>&, int) const` | 182 | Complex |
| `cs::csPatternInput::Substitute(std::__1::vector<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::allocator<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>> const&, int*) const` | 69 | Complex |
| `cs::csPatternReplacer::csPatternReplacer(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, char, cs::csMatchCase, cs::csWholeWordOnly, int, bool)` | 80 | Complex |
| `cs::csPatternInput::~csPatternInput()` | 22 | Medium |
| `cs::csPatternReplacer::csPatternReplacer(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, char, cs::csMatchCase, cs::csWholeWordOnly, int, bool)` | 1 | Trivial/Inline |
| `cs::csPatternReplacer::Transform(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&) const` | 114 | Complex |
| `cs::csVariant::FormatAsText(char const*) const` | 114 | Complex |
| `cs::csVariableTable::csVariableTable()` | 46 | Complex |
| `cs::csVariableTable::csVariableTable()` | 1 | Trivial/Inline |
| `cs::csVariableTable::FormatOutput(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, char const*) const` | 300 | Complex |
| `cs::csVariableTable::LookUpVariable(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 94 | Complex |
| `cs::csCodeNamesMap<int>::~csCodeNamesMap()` | 1 | Trivial/Inline |
| `cs::csCodeNamesMap<int>::GetText(int const&) const` | 219 | Complex |
| `cs::csCodeNamesMap<int>::csCodeNamesMap(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, cs::csCodeNamesData<int> const*, bool)` | 51 | Complex |
| `cs::csCodeNamesMap<int>::Init(cs::csCodeNamesData<int> const*)` | 29 | Medium |
| `cs::csCodeNamesMap<int>::~csCodeNamesMap()` | 5 | Medium |
| `cs::csCodeNamesMap<int>::~csCodeNamesMap()` | 19 | Medium |
| `cs::SQLBuilder::ListToOracleINClauses(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 203 | Complex |
| `cs::Transform::Transform()` | 8 | Medium |
| `cs::Transform::SetToIdentity()` | 8 | Medium |
| `cs::Transform::Transform()` | 8 | Medium |
| `cs::Transform::Transform(cs::Transform const&)` | 19 | Medium |
| `cs::Transform::Transform(cs::Transform const&)` | 19 | Medium |
| `cs::Transform::TransformedPoint(cs::PointTemplate3D<double> const&) const` | 23 | Medium |
| `cs::Transform::TransformPoint(cs::PointTemplate3D<double>&) const` | 23 | Medium |
| `cs::Transform::SetRotation(double const (*) [3])` | 13 | Medium |
| `cs::Transform::SetFromQuaternion(double const*)` | 48 | Complex |
| `cs::Transform::TranslateBy(cs::PointTemplate3D<double> const&)` | 12 | Medium |
| `cs::Transform::TransformBy(cs::Transform const&)` | 56 | Complex |
| `cs::Transform::GetDeteriminant() const` | 30 | Medium |
| `cs::Transform::MultiplyBy(double const (*) [3])` | 56 | Complex |
| `cs::Transform::SetFromEulerAngles(cs::Transform::EulerAngles const&)` | 76 | Complex |
| `cs::Transform::GetEulerAngles() const` | 2 | Trivial/Inline |
| `cs::Transform::GetEulerAngles(bool) const` | 55 | Complex |
| `cs::Transform::GetTranslation() const` | 5 | Medium |
| `cs::Transform::GetMatrix() const` | 88 | Complex |
| `cs::Transform::Apply(cs::Transform const&)` | 65 | Complex |
| `cs::Transform::Rescale(double)` | 18 | Medium |
| `cs::Transform::GetAxis() const` | 23 | Medium |
| `cs::Transform::GetAngle() const` | 13 | Medium |
| `cs::csCodeNamesMap<int>::LookUpText(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, cs::csMatchCase, unsigned long, char const*) const` | 113 | Complex |
| `cs::SaveAndRestore<std::__1::multimap<int, ccComponentAtom, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, ccComponentAtom>>>>::~SaveAndRestore()` | 13 | Medium |
| `cs::SaveAndRestore<std::__1::multimap<int, ccComponentAtom, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, ccComponentAtom>>>>::Release()` | 17 | Medium |
| `cs::SaveAndRestore<std::__1::multimap<int, ccComponentBond, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, ccComponentBond>>>>::~SaveAndRestore()` | 13 | Medium |
| `cs::SaveAndRestore<std::__1::multimap<int, ccComponentBond, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, ccComponentBond>>>>::Release()` | 17 | Medium |
| `cs::SaveAndRestore<std::__1::map<ccMolecule const*, std::__1::map<int, int, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, int>>>, std::__1::less<ccMolecule const*>, std::__1::allocator<std::__1::pair<ccMolecule const* const, std::__1::map<int, int, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, int>>>>>>>::~SaveAndRestore()` | 13 | Medium |
| `cs::SaveAndRestore<std::__1::map<ccMolecule const*, std::__1::map<int, int, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, int>>>, std::__1::less<ccMolecule const*>, std::__1::allocator<std::__1::pair<ccMolecule const* const, std::__1::map<int, int, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, int>>>>>>>::Release()` | 17 | Medium |
| `cs::csPeriodicTable::csPeriodicTable()` | 1 | Trivial/Inline |
| `cs::csPeriodicTable::~csPeriodicTable()` | 1 | Trivial/Inline |
| `cs::csValenceList::csValenceList(std::__1::vector<int, std::__1::allocator<int>> const&)` | 32 | Medium |
| `cs::csValenceList::csValenceList(std::__1::vector<int, std::__1::allocator<int>> const&)` | 1 | Trivial/Inline |
| `cs::csValenceList::csValenceList(cs::csValenceList const&)` | 18 | Medium |
| `cs::csValenceList::csValenceList(cs::csValenceList const&)` | 18 | Medium |
| `cs::csValenceList::GetIntendedValence(int) const` | 25 | Medium |
| `cs::csValenceList::FindSmallest(int) const` | 10 | Medium |
| `cs::csIsotope::csIsotope(csRealNum, csRealNum, char const*)` | 25 | Medium |
| `cs::csIsotope::csIsotope(csRealNum, csRealNum, char const*)` | 1 | Trivial/Inline |
| `cs::csIsotope::GetMassNumber() const` | 5 | Medium |
| `cs::csElement::csElement(int, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::vector<int, std::__1::allocator<int>> const&, csRealNum, csRealNum, csRealNum, csRealNum, csRealNum, int, int, char const*, csRealNum, int)` | 125 | Complex |
| `cs::csValenceList::~csValenceList()` | 12 | Medium |
| `cs::csElement::csElement(int, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::vector<int, std::__1::allocator<int>> const&, csRealNum, csRealNum, csRealNum, csRealNum, csRealNum, int, int, char const*, csRealNum, int)` | 7 | Medium |
| `cs::csElement::csElement(cs::csElement const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, cs::csIsotope const&)` | 90 | Complex |
| `cs::csElement::operator=(cs::csElement const&)` | 68 | Complex |
| `cs::csElement::csElement(cs::csElement const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, cs::csIsotope const&)` | 1 | Trivial/Inline |
| `cs::csElement::operator==(cs::csElement const&) const` | 118 | Complex |
| `cs::csValenceList::operator==(cs::csValenceList const&) const` | 22 | Medium |
| `cs::csElement::GetIsotope(int) const` | 17 | Medium |
| `cs::csElement::GetIsotopesDescription() const` | 95 | Complex |
| `cs::csElement::GetLightestIsotope() const` | 21 | Medium |
| `cs::csElement::GetMostCommonIsotope() const` | 22 | Medium |
| `cs::csElement::GetValences(int) const` | 101 | Complex |
| `cs::csElement::GetValencesDescription() const` | 96 | Complex |
| `cs::csPeriodicTable::csPeriodicTable()` | 45 | Complex |
| `cs::csPeriodicTable::Clear()` | 37 | Complex |
| `cs::csPeriodicTable::GetPTable()` | 16 | Medium |
| `cs::csPeriodicTable::SetPTable(cs::csPeriodicTable&)` | 20 | Medium |
| `cs::csPeriodicTable::operator=(cs::csPeriodicTable const&)` | 36 | Complex |
| `cs::csPeriodicTable::operator==(cs::csPeriodicTable const&) const` | 39 | Complex |
| `cs::csPeriodicTable::SetElement(int, cs::csElement const&)` | 77 | Complex |
| `cs::csPeriodicTable::AddNamedIsotope(cs::csElement const&)` | 29 | Medium |
| `cs::csPeriodicTable::GetSymbol(int) const` | 65 | Complex |
| `cs::csPeriodicTable::GetAtomicNo(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 32 | Medium |
| `cs::csPeriodicTable::GetIntendedValence(int, int) const` | 28 | Medium |
| `cs::csPeriodicTable::DefaultValence(int)` | 9 | Medium |
| `cs::csPeriodicTable::NextHigherElementInColumn(int)` | 31 | Medium |
| `cs::MakeSuccessionGroups()` | 424 | Complex |
| `cs::csPeriodicTable::NextLowerElementInColumn(int)` | 38 | Complex |
| `cs::csPeriodicTable::ReadPTableFromString(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>*)` | 147 | Complex |
| `cs::csPeriodicTable::LoadElementsTable(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, int&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&)` | 707 | Complex |
| `cs::csPeriodicTable::ReadPTableFile(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>*)` | 167 | Complex |
| `cs::csPeriodicTable::RemapNamedIsotopes()` | 158 | Complex |
| `cs::csPeriodicTable::FindElement(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, int*, bool, short*) const` | 33 | Complex |
| `cs::csPeriodicTable::LookupElement(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 182 | Complex |
| `cs::csPeriodicTable::LoadDefault()` | 27 | Medium |
| `cs::csPeriodicTable::~csPeriodicTable()` | 5 | Medium |
| `cs::csPeriodicTable::~csPeriodicTable()` | 26 | Medium |
| `cs::csPeriodicTable::csPeriodicTable(cs::csPeriodicTable const&)` | 43 | Complex |
| `cs::csElement* std::__1::__uninitialized_allocator_copy_impl[abi:ue170006]<std::__1::allocator<cs::csElement>, cs::csElement*, cs::csElement*, cs::csElement*>(std::__1::allocator<cs::csElement>&, cs::csElement*, cs::csElement*, cs::csElement*)` | 40 | Complex |
| `cs::csElement::csElement()` | 60 | Complex |
| `cs::csElement::csElement() (.cold.1)` | 18 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `cs::LeastSquaresFitForThreePairsOfPoints(cs::PointTemplate3D<double> const&, cs::PointTemplate3D<double> const&, cs::PointTemplate3D<double> const&, cs::PointTemplate3D<double> const&, cs::PointTemplate3D<double> const&, cs::PointTemplate3D<double> const&, cs::MatrixTemplate3D<double>&, bool)`

- **符号原名**：`__ZN2cs36LeastSquaresFitForThreePairsOfPointsERKNS_15PointTemplate3DIdEES3_S3_S3_S3_S3_RNS_16MatrixTemplate3DIdEEb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：960 行

```asm
0000000000635750	stp	d15, d14, [sp, #-0xa0]!
0000000000635754	stp	d13, d12, [sp, #0x10]
0000000000635758	stp	d11, d10, [sp, #0x20]
000000000063575c	stp	d9, d8, [sp, #0x30]
0000000000635760	stp	x28, x27, [sp, #0x40]
0000000000635764	stp	x26, x25, [sp, #0x50]
0000000000635768	stp	x24, x23, [sp, #0x60]
000000000063576c	stp	x22, x21, [sp, #0x70]
0000000000635770	stp	x20, x19, [sp, #0x80]
0000000000635774	stp	x29, x30, [sp, #0x90]
0000000000635778	add	x29, sp, #0x90
000000000063577c	sub	sp, sp, #0x7e0
0000000000635780	mov	x20, x7
0000000000635784	mov	x19, x6
0000000000635788	mov	x24, x5
000000000063578c	mov	x26, x4
0000000000635790	mov	x25, x3
0000000000635794	mov	x21, x2
0000000000635798	mov	x23, x1
000000000063579c	mov	x22, x0
00000000006357a0	adrp	x8, 879 ; 0x9a4000
00000000006357a4	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000006357a8	ldr	x8, [x8]
00000000006357ac	stur	x8, [x29, #-0xa8]
00000000006357b0	add	x0, sp, #0x5d0
00000000006357b4	mov	w1, #0x3
00000000006357b8	bl	__ZNSt3__16vectorIN2cs15PointTemplate3DIdEENS_9allocatorIS3_EEEC2Em
00000000006357bc	ldr	x8, [sp, #0x5d0]
00000000006357c0	ldr	q0, [x22]
00000000006357c4	str	q0, [x8]
00000000006357c8	ldr	d0, [x22, #0x10]
00000000006357cc	str	d0, [x8, #0x10]
00000000006357d0	ldr	q0, [x23]
00000000006357d4	stur	q0, [x8, #0x18]
00000000006357d8	ldr	d0, [x23, #0x10]
00000000006357dc	str	d0, [x8, #0x28]
00000000006357e0	ldr	q0, [x21]
00000000006357e4	str	q0, [x8, #0x30]
00000000006357e8	ldr	d0, [x21, #0x10]
00000000006357ec	str	d0, [x8, #0x40]
00000000006357f0	add	x0, sp, #0x5b8
00000000006357f4	mov	w1, #0x3
00000000006357f8	bl	__ZNSt3__16vectorIN2cs15PointTemplate3DIdEENS_9allocatorIS3_EEEC2Em
00000000006357fc	ldr	x0, [sp, #0x5b8]
0000000000635800	ldr	q0, [x25]
0000000000635804	str	q0, [x0]
0000000000635808	ldr	d0, [x25, #0x10]
000000000063580c	str	d0, [x0, #0x10]
0000000000635810	ldr	q0, [x26]
0000000000635814	stur	q0, [x0, #0x18]
0000000000635818	ldr	d0, [x26, #0x10]
000000000063581c	str	d0, [x0, #0x28]
0000000000635820	ldr	q0, [x24]
0000000000635824	str	q0, [x0, #0x30]
0000000000635828	ldr	d0, [x24, #0x10]
000000000063582c	str	d0, [x0, #0x40]
0000000000635830	ldp	d20, d24, [x26]
0000000000635834	ldp	d21, d25, [x25]
0000000000635838	fsub	d3, d20, d21
000000000063583c	fsub	d4, d24, d25
0000000000635840	ldr	d26, [x26, #0x10]
0000000000635844	ldr	d27, [x25, #0x10]
0000000000635848	fsub	d7, d26, d27
000000000063584c	fmul	d0, d4, d4
0000000000635850	fmadd	d0, d3, d3, d0
0000000000635854	fmadd	d0, d7, d7, d0
0000000000635858	fsqrt	d0, d0
000000000063585c	adrp	x8, 805 ; 0x95a000
0000000000635860	ldr	d1, [x8, #0x688]
0000000000635864	str	d1, [sp, #0x170]
0000000000635868	fcmp	d0, d1
000000000063586c	b.le	0x63587c
0000000000635870	fdiv	d3, d3, d0
0000000000635874	fdiv	d4, d4, d0
0000000000635878	fdiv	d7, d7, d0
000000000063587c	ldp	d22, d30, [x24]
0000000000635880	fsub	d18, d20, d22
0000000000635884	fsub	d17, d24, d30
0000000000635888	ldr	d23, [x24, #0x10]
000000000063588c	fsub	d19, d26, d23
0000000000635890	fmul	d0, d17, d17
0000000000635894	fmadd	d0, d18, d18, d0
0000000000635898	fmadd	d0, d19, d19, d0
000000000063589c	fsqrt	d0, d0
00000000006358a0	ldr	d1, [sp, #0x170]
00000000006358a4	fcmp	d0, d1
00000000006358a8	b.le	0x6358b8
00000000006358ac	fdiv	d18, d18, d0
00000000006358b0	fdiv	d17, d17, d0
00000000006358b4	fdiv	d19, d19, d0
00000000006358b8	fmul	d0, d4, d17
00000000006358bc	fmadd	d0, d3, d18, d0
00000000006358c0	fmadd	d0, d7, d19, d0
00000000006358c4	fabs	d0, d0
00000000006358c8	adrp	x8, 819 ; 0x968000
00000000006358cc	ldr	d14, [x8, #0xfa8]
00000000006358d0	fcmp	d0, d14
00000000006358d4	b.gt	0x635974
00000000006358d8	ldp	d8, d28, [x23]
00000000006358dc	ldp	d9, d16, [x22]
00000000006358e0	fsub	d0, d8, d9
00000000006358e4	fsub	d1, d28, d16
00000000006358e8	ldr	d10, [x23, #0x10]
00000000006358ec	ldr	d11, [x22, #0x10]
00000000006358f0	fsub	d2, d10, d11
00000000006358f4	fmul	d5, d1, d1
00000000006358f8	fmadd	d5, d0, d0, d5
00000000006358fc	fmadd	d5, d2, d2, d5
0000000000635900	fsqrt	d5, d5
0000000000635904	ldr	d6, [sp, #0x170]
0000000000635908	fcmp	d5, d6
000000000063590c	str	d16, [sp, #0x168]
0000000000635910	b.le	0x635920
0000000000635914	fdiv	d0, d0, d5
0000000000635918	fdiv	d1, d1, d5
000000000063591c	fdiv	d2, d2, d5
0000000000635920	ldp	d12, d31, [x21]
0000000000635924	fsub	d6, d8, d12
0000000000635928	fsub	d5, d28, d31
000000000063592c	ldr	d13, [x21, #0x10]
0000000000635930	fsub	d16, d10, d13
0000000000635934	fmul	d15, d5, d5
0000000000635938	fmadd	d15, d6, d6, d15
000000000063593c	fmadd	d15, d16, d16, d15
0000000000635940	fsqrt	d15, d15
0000000000635944	ldr	d29, [sp, #0x170]
0000000000635948	fcmp	d15, d29
000000000063594c	b.le	0x63595c
0000000000635950	fdiv	d6, d6, d15
0000000000635954	fdiv	d5, d5, d15
0000000000635958	fdiv	d16, d16, d15
000000000063595c	fmul	d15, d1, d5
0000000000635960	fmadd	d15, d0, d6, d15
0000000000635964	fmadd	d15, d2, d16, d15
0000000000635968	fabs	d15, d15
000000000063596c	fcmp	d15, d14
0000000000635970	b.le	0x6359dc
0000000000635974	mov	w19, #0x0
0000000000635978	str	x0, [sp, #0x5c0]
000000000063597c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000635980	ldr	x0, [sp, #0x5d0]
0000000000635984	cbz	x0, 0x635990
0000000000635988	str	x0, [sp, #0x5d8]
000000000063598c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000635990	ldur	x8, [x29, #-0xa8]
0000000000635994	adrp	x9, 879 ; 0x9a4000
0000000000635998	ldr	x9, [x9, #0xc18] ; literal pool symbol address: ___stack_chk_guard
000000000063599c	ldr	x9, [x9]
00000000006359a0	cmp	x9, x8
00000000006359a4	b.ne	0x636614
00000000006359a8	mov	x0, x19
00000000006359ac	add	sp, sp, #0x7e0
00000000006359b0	ldp	x29, x30, [sp, #0x90]
00000000006359b4	ldp	x20, x19, [sp, #0x80]
00000000006359b8	ldp	x22, x21, [sp, #0x70]
00000000006359bc	ldp	x24, x23, [sp, #0x60]
00000000006359c0	ldp	x26, x25, [sp, #0x50]
00000000006359c4	ldp	x28, x27, [sp, #0x40]
00000000006359c8	ldp	d9, d8, [sp, #0x30]
00000000006359cc	ldp	d11, d10, [sp, #0x20]
00000000006359d0	ldp	d13, d12, [sp, #0x10]
00000000006359d4	ldp	d15, d14, [sp], #0xa0
00000000006359d8	ret
00000000006359dc	mov	x11, #0x0
00000000006359e0	add	x8, sp, #0x6c8
00000000006359e4	add	x21, sp, #0x530
00000000006359e8	adrp	x9, 906 ; 0x9bf000
00000000006359ec	add	x9, x9, #0x638
00000000006359f0	add	x10, sp, #0x398
00000000006359f4	add	x12, x9, #0x10
00000000006359f8	str	x12, [sp, #0x530]
00000000006359fc	add	x12, sp, #0x530
0000000000635a00	mov	x13, #0x3ff0000000000000
0000000000635a04	add	x14, sp, #0x530
0000000000635a08	cmp	x11, #0x2
0000000000635a0c	b.hi	0x635a34
0000000000635a10	mov	w15, #0x28
0000000000635a14	mov	w16, #0x2
0000000000635a18	str	xzr, [x14, x15]
0000000000635a1c	str	xzr, [x14, x16, lsl #3]
0000000000635a20	add	x16, x16, #0x1
0000000000635a24	add	x17, x11, x16
0000000000635a28	add	x15, x15, #0x20
0000000000635a2c	cmp	x17, #0x5
0000000000635a30	b.ne	0x635a18
0000000000635a34	add	x15, x12, x11, lsl #5
0000000000635a38	add	x15, x15, x11, lsl #3
0000000000635a3c	add	x16, x11, #0x1
0000000000635a40	str	x13, [x15, #0x8]
0000000000635a44	add	x14, x14, #0x28
0000000000635a48	mov	x11, x16
0000000000635a4c	cmp	x16, #0x4
0000000000635a50	b.ne	0x635a08
0000000000635a54	mov	x12, #0x0
0000000000635a58	add	x11, x9, #0x10
0000000000635a5c	str	x11, [sp, #0x4a8]
0000000000635a60	add	x11, sp, #0x4a8
0000000000635a64	mov	x13, #0x3ff0000000000000
0000000000635a68	add	x14, sp, #0x4a8
0000000000635a6c	cmp	x12, #0x2
0000000000635a70	b.hi	0x635a98
0000000000635a74	mov	w15, #0x28
0000000000635a78	mov	w16, #0x2
0000000000635a7c	str	xzr, [x14, x15]
0000000000635a80	str	xzr, [x14, x16, lsl #3]
0000000000635a84	add	x16, x16, #0x1
0000000000635a88	add	x17, x12, x16
0000000000635a8c	add	x15, x15, #0x20
0000000000635a90	cmp	x17, #0x5
0000000000635a94	b.ne	0x635a7c
0000000000635a98	add	x15, x11, x12, lsl #5
0000000000635a9c	add	x15, x15, x12, lsl #3
0000000000635aa0	add	x16, x12, #0x1
0000000000635aa4	str	x13, [x15, #0x8]
0000000000635aa8	add	x14, x14, #0x28
0000000000635aac	mov	x12, x16
0000000000635ab0	cmp	x16, #0x4
0000000000635ab4	b.ne	0x635a6c
0000000000635ab8	mov	x11, #0x0
0000000000635abc	fadd	d8, d8, d9
0000000000635ac0	fadd	d9, d10, d11
0000000000635ac4	fadd	d8, d8, d12
0000000000635ac8	fadd	d9, d9, d13
0000000000635acc	fmov	d10, #3.00000000
0000000000635ad0	fdiv	d12, d8, d10
0000000000635ad4	fadd	d24, d24, d25
0000000000635ad8	fadd	d27, d26, d27
0000000000635adc	fadd	d26, d24, d30
0000000000635ae0	add	x12, x9, #0x10
0000000000635ae4	str	x12, [sp, #0x420]
0000000000635ae8	add	x12, sp, #0x420
0000000000635aec	mov	x13, #0x3ff0000000000000
0000000000635af0	add	x14, sp, #0x420
0000000000635af4	fdiv	d24, d9, d10
0000000000635af8	cmp	x11, #0x2
0000000000635afc	b.hi	0x635b24
0000000000635b00	mov	w15, #0x28
0000000000635b04	mov	w16, #0x2
0000000000635b08	str	xzr, [x14, x15]
0000000000635b0c	str	xzr, [x14, x16, lsl #3]
0000000000635b10	add	x16, x16, #0x1
0000000000635b14	add	x17, x11, x16
0000000000635b18	add	x15, x15, #0x20
0000000000635b1c	cmp	x17, #0x5
0000000000635b20	b.ne	0x635b08
0000000000635b24	add	x15, x12, x11, lsl #5
0000000000635b28	add	x15, x15, x11, lsl #3
0000000000635b2c	add	x16, x11, #0x1
0000000000635b30	str	x13, [x15, #0x8]
0000000000635b34	add	x14, x14, #0x28
; ... (truncated 710 instructions)
```

### `cs::csFormulaProperties::GetFormula(std::__1::vector<unsigned char, std::__1::allocator<unsigned char>>*) const`

- **符号原名**：`__ZNK2cs19csFormulaProperties10GetFormulaEPNSt3__16vectorIhNS1_9allocatorIhEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：935 行

```asm
00000000004f203c	sub	sp, sp, #0xd0
00000000004f2040	stp	d9, d8, [sp, #0x60]
00000000004f2044	stp	x28, x27, [sp, #0x70]
00000000004f2048	stp	x26, x25, [sp, #0x80]
00000000004f204c	stp	x24, x23, [sp, #0x90]
00000000004f2050	stp	x22, x21, [sp, #0xa0]
00000000004f2054	stp	x20, x19, [sp, #0xb0]
00000000004f2058	stp	x29, x30, [sp, #0xc0]
00000000004f205c	add	x29, sp, #0xc0
00000000004f2060	mov	x21, x1
00000000004f2064	mov	x19, x0
00000000004f2068	ldr	x8, [x0, #0x58]
00000000004f206c	cbnz	x8, 0x4f2d48
00000000004f2070	str	x21, [sp]
00000000004f2074	mov	w0, #0x18
00000000004f2078	bl	0x889298 ; symbol stub for: __Znwm
00000000004f207c	stp	xzr, xzr, [x0, #0x8]
00000000004f2080	str	xzr, [x0]
00000000004f2084	str	x0, [x19, #0x58]
00000000004f2088	mov	w0, #0x18
00000000004f208c	bl	0x889298 ; symbol stub for: __Znwm
00000000004f2090	stp	xzr, xzr, [x0, #0x8]
00000000004f2094	str	xzr, [x0]
00000000004f2098	str	x0, [x19, #0x60]
00000000004f209c	adrp	x22, 1240 ; 0x9ca000
00000000004f20a0	add	x22, x22, #0xda8
00000000004f20a4	add	x8, x22, #0x10
00000000004f20a8	str	x8, [sp, #0x20]
00000000004f20ac	bl	__Z11csGetPTablev
00000000004f20b0	ldp	x9, x8, [x0, #0x8]
00000000004f20b4	sub	x8, x8, x9
00000000004f20b8	lsr	x8, x8, #3
00000000004f20bc	mov	w10, #0xaf8b
00000000004f20c0	movk	w10, #0x8af8, lsl #16
00000000004f20c4	mul	w8, w8, w10
00000000004f20c8	add	x9, x9, #0x690
00000000004f20cc	cmp	w8, #0x6
00000000004f20d0	csel	x8, x9, xzr, gt
00000000004f20d4	str	x8, [sp, #0x28]
00000000004f20d8	adrp	x8, 1140 ; 0x966000
00000000004f20dc	ldr	d8, [x8, #0x250]
00000000004f20e0	str	d8, [sp, #0x30]
00000000004f20e4	mov	x21, x19
00000000004f20e8	ldr	x23, [x21, #0x10]!
00000000004f20ec	cbz	x23, 0x4f22d4
00000000004f20f0	mov	x20, x21
00000000004f20f4	add	x0, x23, #0x20
00000000004f20f8	add	x1, sp, #0x20
00000000004f20fc	bl	__ZNK2cs15AnalyzedElementltERKS0_
00000000004f2100	add	x8, x23, #0x8
00000000004f2104	cmp	w0, #0x0
00000000004f2108	csel	x8, x8, x23, ne
00000000004f210c	csel	x20, x20, x23, ne
00000000004f2110	ldr	x23, [x8]
00000000004f2114	cbnz	x23, 0x4f20f4
00000000004f2118	cmp	x20, x21
00000000004f211c	b.eq	0x4f22d4
00000000004f2120	ldr	w8, [x20, #0x30]
00000000004f2124	cmp	w8, #0x6
00000000004f2128	b.ne	0x4f22d4
00000000004f212c	add	x8, x22, #0x10
00000000004f2130	str	x8, [sp, #0x20]
00000000004f2134	bl	__Z11csGetPTablev
00000000004f2138	ldp	x9, x8, [x0, #0x8]
00000000004f213c	sub	x8, x8, x9
00000000004f2140	lsr	x8, x8, #3
00000000004f2144	mov	w10, #0xaf8b
00000000004f2148	movk	w10, #0x8af8, lsl #16
00000000004f214c	mul	w8, w8, w10
00000000004f2150	add	x9, x9, #0x690
00000000004f2154	cmp	w8, #0x6
00000000004f2158	csel	x8, x9, xzr, gt
00000000004f215c	str	x8, [sp, #0x28]
00000000004f2160	str	d8, [sp, #0x30]
00000000004f2164	ldr	x23, [x21]
00000000004f2168	cbz	x23, 0x4f21f8
00000000004f216c	mov	x20, x21
00000000004f2170	add	x0, x23, #0x20
00000000004f2174	add	x1, sp, #0x20
00000000004f2178	bl	__ZNK2cs15AnalyzedElementltERKS0_
00000000004f217c	add	x8, x23, #0x8
00000000004f2180	cmp	w0, #0x0
00000000004f2184	csel	x8, x8, x23, ne
00000000004f2188	csel	x20, x20, x23, ne
00000000004f218c	ldr	x23, [x8]
00000000004f2190	cbnz	x23, 0x4f2170
00000000004f2194	cmp	x20, x21
00000000004f2198	b.eq	0x4f21f8
00000000004f219c	ldr	w8, [x20, #0x30]
00000000004f21a0	cmp	w8, #0x6
00000000004f21a4	b.ne	0x4f21f8
00000000004f21a8	add	x0, x20, #0x20
00000000004f21ac	ldp	x1, x2, [x19, #0x58]
00000000004f21b0	ldr	d0, [x20, #0x38]
00000000004f21b4	ldr	w3, [x19, #0xd4]
00000000004f21b8	ldrb	w4, [x19, #0xd2]
00000000004f21bc	bl	__ZNK2cs15AnalyzedElement13PutOneElementERNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEERNS1_6vectorIhNS5_IhEEEEdib
00000000004f21c0	ldr	x9, [x20, #0x8]
00000000004f21c4	cbz	x9, 0x4f21d8
00000000004f21c8	mov	x8, x9
00000000004f21cc	ldr	x9, [x9]
00000000004f21d0	cbnz	x9, 0x4f21c8
00000000004f21d4	b	0x4f21ec
00000000004f21d8	ldr	x8, [x20, #0x10]
00000000004f21dc	ldr	x9, [x8]
00000000004f21e0	cmp	x9, x20
00000000004f21e4	mov	x20, x8
00000000004f21e8	b.ne	0x4f21d8
00000000004f21ec	mov	x20, x8
00000000004f21f0	cmp	x8, x21
00000000004f21f4	b.ne	0x4f219c
00000000004f21f8	add	x8, x22, #0x10
00000000004f21fc	str	x8, [sp, #0x20]
00000000004f2200	bl	__Z11csGetPTablev
00000000004f2204	ldp	x9, x8, [x0, #0x8]
00000000004f2208	sub	x8, x8, x9
00000000004f220c	lsr	x8, x8, #3
00000000004f2210	mov	w10, #0xaf8b
00000000004f2214	movk	w10, #0x8af8, lsl #16
00000000004f2218	mul	w8, w8, w10
00000000004f221c	add	x9, x9, #0x118
00000000004f2220	cmp	w8, #0x1
00000000004f2224	csel	x8, x9, xzr, gt
00000000004f2228	str	x8, [sp, #0x28]
00000000004f222c	adrp	x8, 1129 ; 0x95b000
00000000004f2230	ldr	d0, [x8, #0xc60]
00000000004f2234	str	d0, [sp, #0x30]
00000000004f2238	ldr	x22, [x21]
00000000004f223c	cbz	x22, 0x4f22cc
00000000004f2240	mov	x20, x21
00000000004f2244	add	x0, x22, #0x20
00000000004f2248	add	x1, sp, #0x20
00000000004f224c	bl	__ZNK2cs15AnalyzedElementltERKS0_
00000000004f2250	add	x8, x22, #0x8
00000000004f2254	cmp	w0, #0x0
00000000004f2258	csel	x8, x8, x22, ne
00000000004f225c	csel	x20, x20, x22, ne
00000000004f2260	ldr	x22, [x8]
00000000004f2264	cbnz	x22, 0x4f2244
00000000004f2268	cmp	x20, x21
00000000004f226c	b.eq	0x4f22cc
00000000004f2270	ldr	w8, [x20, #0x30]
00000000004f2274	cmp	w8, #0x1
00000000004f2278	b.ne	0x4f22cc
00000000004f227c	add	x0, x20, #0x20
00000000004f2280	ldp	x1, x2, [x19, #0x58]
00000000004f2284	ldr	d0, [x20, #0x38]
00000000004f2288	ldr	w3, [x19, #0xd4]
00000000004f228c	ldrb	w4, [x19, #0xd2]
00000000004f2290	bl	__ZNK2cs15AnalyzedElement13PutOneElementERNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEERNS1_6vectorIhNS5_IhEEEEdib
00000000004f2294	ldr	x9, [x20, #0x8]
00000000004f2298	cbz	x9, 0x4f22ac
00000000004f229c	mov	x8, x9
00000000004f22a0	ldr	x9, [x9]
00000000004f22a4	cbnz	x9, 0x4f229c
00000000004f22a8	b	0x4f22c0
00000000004f22ac	ldr	x8, [x20, #0x10]
00000000004f22b0	ldr	x9, [x8]
00000000004f22b4	cmp	x9, x20
00000000004f22b8	mov	x20, x8
00000000004f22bc	b.ne	0x4f22ac
00000000004f22c0	mov	x20, x8
00000000004f22c4	cmp	x8, x21
00000000004f22c8	b.ne	0x4f2270
00000000004f22cc	mov	w20, #0x1
00000000004f22d0	b	0x4f22d8
00000000004f22d4	mov	w20, #0x0
00000000004f22d8	ldr	x22, [x19, #0x8]
00000000004f22dc	cmp	x22, x21
00000000004f22e0	b.eq	0x4f2350
00000000004f22e4	ldr	w9, [x22, #0x30]
00000000004f22e8	cmp	w9, #0x1
00000000004f22ec	cset	w8, eq
00000000004f22f0	cmp	w9, #0x6
00000000004f22f4	b.eq	0x4f2318
00000000004f22f8	and	w8, w8, w20
00000000004f22fc	tbnz	w8, #0x0, 0x4f2318
00000000004f2300	add	x0, x22, #0x20
00000000004f2304	ldp	x1, x2, [x19, #0x58]
00000000004f2308	ldr	d0, [x22, #0x38]
00000000004f230c	ldr	w3, [x19, #0xd4]
00000000004f2310	ldrb	w4, [x19, #0xd2]
00000000004f2314	bl	__ZNK2cs15AnalyzedElement13PutOneElementERNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEERNS1_6vectorIhNS5_IhEEEEdib
00000000004f2318	ldr	x9, [x22, #0x8]
00000000004f231c	cbz	x9, 0x4f2330
00000000004f2320	mov	x8, x9
00000000004f2324	ldr	x9, [x9]
00000000004f2328	cbnz	x9, 0x4f2320
00000000004f232c	b	0x4f2344
00000000004f2330	ldr	x8, [x22, #0x10]
00000000004f2334	ldr	x9, [x8]
00000000004f2338	cmp	x9, x22
00000000004f233c	mov	x22, x8
00000000004f2340	b.ne	0x4f2330
00000000004f2344	mov	x22, x8
00000000004f2348	cmp	x8, x21
00000000004f234c	b.ne	0x4f22e4
00000000004f2350	ldr	x28, [x19, #0x20]
00000000004f2354	add	x25, x19, #0x28
00000000004f2358	cmp	x28, x25
00000000004f235c	b.eq	0x4f25e0
00000000004f2360	adrp	x21, 1064 ; 0x91a000
00000000004f2364	add	x21, x21, #0x5df ; literal pool for: "("
00000000004f2368	adrp	x22, 1060 ; 0x916000
00000000004f236c	add	x22, x22, #0x395 ; literal pool for: ")"
00000000004f2370	add	x26, sp, #0x20
00000000004f2374	fmov	d8, #1.00000000
00000000004f2378	mov	w27, #0x20
00000000004f237c	adrp	x23, 1062 ; 0x918000
00000000004f2380	add	x23, x23, #0x62e ; literal pool for: "0"
00000000004f2384	mov	x24, x28
00000000004f2388	ldr	d0, [x24, #0x38]!
00000000004f238c	fcmp	d0, #0.0
00000000004f2390	b.le	0x4f2584
00000000004f2394	sub	x20, x24, #0x18
00000000004f2398	ldrsb	w9, [x28, #0x37]
00000000004f239c	and	x8, x9, #0xff
00000000004f23a0	tbnz	w9, #0x1f, 0x4f23c0
00000000004f23a4	cbz	w8, 0x4f241c
00000000004f23a8	ldrb	w9, [x20]
00000000004f23ac	sub	w9, w9, #0x41
00000000004f23b0	mov	x10, x20
00000000004f23b4	cmp	w9, #0x1a
00000000004f23b8	b.lo	0x4f23dc
00000000004f23bc	b	0x4f241c
00000000004f23c0	ldr	x9, [x28, #0x28]
00000000004f23c4	cbz	x9, 0x4f241c
00000000004f23c8	ldr	x10, [x20]
00000000004f23cc	ldrb	w9, [x10]
00000000004f23d0	sub	w9, w9, #0x41
00000000004f23d4	cmp	w9, #0x19
00000000004f23d8	b.hi	0x4f241c
00000000004f23dc	mov	w9, #0x0
00000000004f23e0	add	x10, x10, #0x1
00000000004f23e4	mov	x11, x20
00000000004f23e8	mov	x12, x8
00000000004f23ec	tbz	w8, #0x7, 0x4f23f4
00000000004f23f0	ldp	x11, x12, [x28, #0x20]
00000000004f23f4	add	x11, x11, x12
00000000004f23f8	cmp	x10, x11
00000000004f23fc	b.eq	0x4f2418
00000000004f2400	ldrb	w11, [x10], #0x1
00000000004f2404	sub	w11, w11, #0x7b
00000000004f2408	cmn	w11, #0x1a
00000000004f240c	cset	w11, lo
00000000004f2410	orr	w9, w11, w9
00000000004f2414	b	0x4f23e4
00000000004f2418	tbz	w9, #0x0, 0x4f25c0
00000000004f241c	ldr	x0, [x19, #0x58]
00000000004f2420	mov	x1, x21
; ... (truncated 685 instructions)
```

### `cs::csPeriodicTable::LoadElementsTable(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, int&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&)`

- **符号原名**：`__ZN2cs15csPeriodicTable17LoadElementsTableERKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEERiRS7_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：707 行

```asm
000000000075e180	stp	x28, x27, [sp, #-0x60]!
000000000075e184	stp	x26, x25, [sp, #0x10]
000000000075e188	stp	x24, x23, [sp, #0x20]
000000000075e18c	stp	x22, x21, [sp, #0x30]
000000000075e190	stp	x20, x19, [sp, #0x40]
000000000075e194	stp	x29, x30, [sp, #0x50]
000000000075e198	add	x29, sp, #0x50
000000000075e19c	sub	sp, sp, #0x480
000000000075e1a0	str	x3, [sp, #0x40]
000000000075e1a4	mov	x19, x2
000000000075e1a8	mov	x21, x1
000000000075e1ac	mov	x24, x0
000000000075e1b0	adrp	x0, 660 ; 0x9f2000
000000000075e1b4	add	x0, x0, #0x910
000000000075e1b8	stur	x0, [x29, #-0x60]
000000000075e1bc	bl	0x889838 ; symbol stub for: _pthread_mutex_lock
000000000075e1c0	sub	x0, x29, #0xb8
000000000075e1c4	mov	x1, x24
000000000075e1c8	bl	__ZN2cs15csPeriodicTableC2ERKS0_
000000000075e1cc	str	wzr, [x19]
000000000075e1d0	ldrsb	w11, [x21, #0x17]
000000000075e1d4	and	x8, x11, #0xff
000000000075e1d8	stp	xzr, xzr, [x29, #-0xd0]
000000000075e1dc	stur	xzr, [x29, #-0xc0]
000000000075e1e0	ldp	x9, x10, [x21]
000000000075e1e4	cmp	w11, #0x0
000000000075e1e8	csel	x12, x10, x8, lt
000000000075e1ec	cbz	x12, 0x75ea98
000000000075e1f0	str	xzr, [sp, #0x78]
000000000075e1f4	lsr	w11, w11, #31
000000000075e1f8	csel	x27, x9, x21, lt
000000000075e1fc	adrp	x20, 582 ; 0x9a4000
000000000075e200	ldr	x20, [x20, #0xa08] ; literal pool symbol address: __ZTTNSt3__119basic_istringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEE
000000000075e204	ldr	x25, [x20]
000000000075e208	ldr	x26, [x20, #0x18]
000000000075e20c	add	x12, sp, #0x100
000000000075e210	add	x14, x12, #0x10
000000000075e214	add	x13, x12, #0x78
000000000075e218	stp	x13, x14, [sp, #0x30]
000000000075e21c	sub	x13, x29, #0xe8
000000000075e220	add	x28, x13, #0x10
000000000075e224	add	x12, x12, #0x18
000000000075e228	str	x12, [sp, #0x48]
000000000075e22c	add	x12, sp, #0x230
000000000075e230	add	x13, x12, #0x10
000000000075e234	add	x12, x12, #0x78
000000000075e238	stp	x12, x13, [sp, #0x68]
000000000075e23c	adrp	x23, 582 ; 0x9a4000
000000000075e240	ldr	x23, [x23, #0xf8] ; literal pool symbol address: __DefaultRuneLocale
000000000075e244	adrp	x12, 634 ; 0x9d8000
000000000075e248	add	x12, x12, #0x750
000000000075e24c	add	x12, x12, #0x10
000000000075e250	stp	x24, x12, [sp, #0x58]
000000000075e254	str	x28, [sp, #0x50]
000000000075e258	tst	w11, #0x1
000000000075e25c	csel	x9, x9, x21, ne
000000000075e260	csel	x10, x10, x8, ne
000000000075e264	add	x8, x9, x10
000000000075e268	cmp	x27, x8
000000000075e26c	b.eq	0x75e29c
000000000075e270	add	x9, x10, x9
000000000075e274	mov	x22, x27
000000000075e278	ldrb	w10, [x22]
000000000075e27c	cmp	w10, #0xa
000000000075e280	ccmp	w10, #0xd, #0x4, ne
000000000075e284	b.eq	0x75e2a0
000000000075e288	add	x22, x22, #0x1
000000000075e28c	cmp	x22, x8
000000000075e290	b.ne	0x75e278
000000000075e294	mov	x22, x9
000000000075e298	b	0x75e2a0
000000000075e29c	mov	x22, x27
000000000075e2a0	sub	x3, x22, x27
000000000075e2a4	sub	x0, x29, #0xd0
000000000075e2a8	mov	x1, x27
000000000075e2ac	mov	x2, x22
000000000075e2b0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE16__assign_trivialB8ue170006INS_11__wrap_iterIPKcEESA_EEvT_T0_m
000000000075e2b4	ldrb	w8, [x21, #0x17]
000000000075e2b8	sxtb	w9, w8
000000000075e2bc	ldp	x10, x11, [x21]
000000000075e2c0	cmp	w9, #0x0
000000000075e2c4	csel	x9, x10, x21, lt
000000000075e2c8	csel	x8, x11, x8, lt
000000000075e2cc	add	x27, x9, x8
000000000075e2d0	cmp	x22, x27
000000000075e2d4	b.eq	0x75e2e8
000000000075e2d8	mov	x8, x22
000000000075e2dc	ldrb	w9, [x8], #0x1
000000000075e2e0	cmp	w9, #0xa
000000000075e2e4	csel	x22, x22, x8, ne
000000000075e2e8	cmp	x22, x27
000000000075e2ec	b.eq	0x75e320
000000000075e2f0	ldrb	w8, [x22]
000000000075e2f4	cmp	w8, #0xd
000000000075e2f8	b.ne	0x75e31c
000000000075e2fc	add	x8, x22, #0x1
000000000075e300	cmp	x8, x27
000000000075e304	b.eq	0x75e320
000000000075e308	ldrb	w9, [x22, #0x1]
000000000075e30c	add	x10, x22, #0x2
000000000075e310	cmp	w9, #0xa
000000000075e314	csel	x27, x10, x8, eq
000000000075e318	b	0x75e320
000000000075e31c	mov	x27, x22
000000000075e320	ldursb	w8, [x29, #-0xb9]
000000000075e324	tbnz	w8, #0x1f, 0x75e334
000000000075e328	cbz	w8, 0x75ea70
000000000075e32c	ldurb	w8, [x29, #-0xd0]
000000000075e330	b	0x75e344
000000000075e334	ldur	x8, [x29, #-0xc8]
000000000075e338	cbz	x8, 0x75ea70
000000000075e33c	ldur	x8, [x29, #-0xd0]
000000000075e340	ldrb	w8, [x8]
000000000075e344	cmp	w8, #0x23
000000000075e348	b.eq	0x75ea70
000000000075e34c	sub	w9, w8, #0x41
000000000075e350	cmp	w9, #0x1a
000000000075e354	b.lo	0x75e360
000000000075e358	cmp	w8, #0x2a
000000000075e35c	b.ne	0x75e920
000000000075e360	stp	xzr, xzr, [x29, #-0xe8]
000000000075e364	stur	xzr, [x29, #-0xd8]
000000000075e368	stp	xzr, xzr, [x29, #-0x100]
000000000075e36c	stur	xzr, [x29, #-0xf0]
000000000075e370	str	wzr, [sp, #0x3cc]
000000000075e374	str	xzr, [sp, #0x3c0]
000000000075e378	str	xzr, [sp, #0x3b0]
000000000075e37c	str	xzr, [sp, #0x3a8]
000000000075e380	str	xzr, [sp, #0x3b8]
000000000075e384	str	xzr, [sp, #0x398]
000000000075e388	str	xzr, [sp, #0x390]
000000000075e38c	str	xzr, [sp, #0x3a0]
000000000075e390	str	xzr, [sp, #0x388]
000000000075e394	str	xzr, [sp, #0x380]
000000000075e398	str	xzr, [sp, #0x378]
000000000075e39c	str	xzr, [sp, #0x370]
000000000075e3a0	str	xzr, [sp, #0x368]
000000000075e3a4	str	xzr, [sp, #0x360]
000000000075e3a8	str	xzr, [sp, #0x358]
000000000075e3ac	str	xzr, [sp, #0x348]
000000000075e3b0	str	xzr, [sp, #0x340]
000000000075e3b4	str	xzr, [sp, #0x350]
000000000075e3b8	add	x0, sp, #0x230
000000000075e3bc	sub	x1, x29, #0xd0
000000000075e3c0	mov	w2, #0x8
000000000075e3c4	bl	__ZNSt3__119basic_istringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006ERKNS_12basic_stringIcS2_S4_EEj
000000000075e3c8	add	x0, sp, #0x230
000000000075e3cc	sub	x1, x29, #0x100
000000000075e3d0	bl	__ZNSt3__1rsB8ue170006IcNS_11char_traitsIcEENS_9allocatorIcEEEERNS_13basic_istreamIT_T0_EES9_RNS_12basic_stringIS6_S7_T1_EE
000000000075e3d4	add	x0, sp, #0x100
000000000075e3d8	adrp	x1, 443 ; 0x919000
000000000075e3dc	add	x1, x1, #0x27f ; literal pool for: "_"
000000000075e3e0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000075e3e4	add	x0, sp, #0x218
000000000075e3e8	adrp	x1, 439 ; 0x915000
000000000075e3ec	add	x1, x1, #0x6c1 ; literal pool for: " "
000000000075e3f0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000075e3f4	sub	x0, x29, #0x100
000000000075e3f8	add	x1, sp, #0x100
000000000075e3fc	add	x2, sp, #0x218
000000000075e400	mov	w3, #0x1
000000000075e404	mov	w4, #0x0
000000000075e408	adrp	x5, 443 ; 0x919000
000000000075e40c	add	x5, x5, #0x27f ; literal pool for: "_"
000000000075e410	mov	w6, #-0x1
000000000075e414	bl	__ZN2cs17str_replaceStringERNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERKS6_S9_NS_11csMatchCaseENS_15csWholeWordOnlyEPKci
000000000075e418	ldrsb	w8, [sp, #0x22f]
000000000075e41c	tbz	w8, #0x1f, 0x75e428
000000000075e420	ldr	x0, [sp, #0x218]
000000000075e424	bl	0x889280 ; symbol stub for: __ZdlPv
000000000075e428	ldrsb	w8, [sp, #0x117]
000000000075e42c	tbz	w8, #0x1f, 0x75e438
000000000075e430	ldr	x0, [sp, #0x100]
000000000075e434	bl	0x889280 ; symbol stub for: __ZdlPv
000000000075e438	add	x0, sp, #0x230
000000000075e43c	add	x1, sp, #0x3cc
000000000075e440	bl	0x888eb4 ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEErsERi
000000000075e444	add	x0, sp, #0x230
000000000075e448	add	x1, sp, #0x3c0
000000000075e44c	bl	0x888e9c ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEErsERd
000000000075e450	add	x0, sp, #0x230
000000000075e454	add	x1, sp, #0x3a8
000000000075e458	bl	__ZNSt3__1rsB8ue170006IcNS_11char_traitsIcEENS_9allocatorIcEEEERNS_13basic_istreamIT_T0_EES9_RNS_12basic_stringIS6_S7_T1_EE
000000000075e45c	mov	w19, #0x1
000000000075e460	ldrsb	w9, [sp, #0x3bf]
000000000075e464	and	x8, x9, #0xff
000000000075e468	tbnz	w9, #0x1f, 0x75e47c
000000000075e46c	cmp	x19, x8
000000000075e470	b.hs	0x75e570
000000000075e474	add	x9, sp, #0x3a8
000000000075e478	b	0x75e48c
000000000075e47c	ldr	x9, [sp, #0x3b0]
000000000075e480	cmp	x9, x19
000000000075e484	b.ls	0x75e570
000000000075e488	ldr	x9, [sp, #0x3a8]
000000000075e48c	ldrsb	w9, [x9, x19]
000000000075e490	tbnz	w9, #0x1f, 0x75e568
000000000075e494	and	x9, x9, #0xff
000000000075e498	add	x9, x23, x9, lsl #2
000000000075e49c	ldr	w9, [x9, #0x3c]
000000000075e4a0	tbz	w9, #0xa, 0x75e568
000000000075e4a4	sxtb	w8, w8
000000000075e4a8	ldr	x9, [sp, #0x3a8]
000000000075e4ac	cmp	w8, #0x0
000000000075e4b0	add	x8, sp, #0x3a8
000000000075e4b4	csel	x8, x9, x8, lt
000000000075e4b8	ldrsb	w8, [x8, x19]
000000000075e4bc	sub	w22, w8, #0x30
000000000075e4c0	ldp	x9, x8, [x29, #-0xe0]
000000000075e4c4	cmp	x9, x8
000000000075e4c8	b.hs	0x75e4d8
000000000075e4cc	str	w22, [x9], #0x4
000000000075e4d0	stur	x9, [x29, #-0xe0]
000000000075e4d4	b	0x75e568
000000000075e4d8	ldur	x0, [x29, #-0xe8]
000000000075e4dc	sub	x10, x9, x0
000000000075e4e0	asr	x23, x10, #2
000000000075e4e4	add	x10, x23, #0x1
000000000075e4e8	lsr	x11, x10, #62
000000000075e4ec	cbnz	x11, 0x75eaec
000000000075e4f0	sub	x8, x8, x0
000000000075e4f4	asr	x11, x8, #1
000000000075e4f8	cmp	x11, x10
000000000075e4fc	csel	x10, x11, x10, hi
000000000075e500	mov	x11, #0x7ffffffffffffffc
000000000075e504	cmp	x8, x11
000000000075e508	mov	x8, #0x3fffffffffffffff
000000000075e50c	csel	x1, x10, x8, lo
000000000075e510	cbz	x1, 0x75e528
000000000075e514	mov	x0, x28
000000000075e518	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIiEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
000000000075e51c	mov	x8, x0
000000000075e520	ldp	x0, x9, [x29, #-0xe8]
000000000075e524	b	0x75e52c
000000000075e528	mov	x8, #0x0
000000000075e52c	add	x10, x8, x23, lsl #2
000000000075e530	mov	x11, x10
000000000075e534	str	w22, [x11], #0x4
000000000075e538	adrp	x23, 582 ; 0x9a4000
000000000075e53c	ldr	x23, [x23, #0xf8] ; literal pool symbol address: __DefaultRuneLocale
000000000075e540	cmp	x9, x0
000000000075e544	b.eq	0x75e554
000000000075e548	ldr	w12, [x9, #-0x4]!
000000000075e54c	str	w12, [x10, #-0x4]!
000000000075e550	b	0x75e540
000000000075e554	add	x8, x8, x1, lsl #2
000000000075e558	stp	x10, x11, [x29, #-0xe8]
000000000075e55c	stur	x8, [x29, #-0xd8]
000000000075e560	cbz	x0, 0x75e568
000000000075e564	bl	0x889280 ; symbol stub for: __ZdlPv
; ... (truncated 457 instructions)
```

### `cs::csPeriodicTableInitializer::GenerateTable(cs::csPeriodicTable const&)`

- **符号原名**：`__ZN2cs26csPeriodicTableInitializer13GenerateTableERKNS_15csPeriodicTableE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：526 行

```asm
0000000000056590	sub	sp, sp, #0x70
0000000000056594	stp	x28, x27, [sp, #0x10]
0000000000056598	stp	x26, x25, [sp, #0x20]
000000000005659c	stp	x24, x23, [sp, #0x30]
00000000000565a0	stp	x22, x21, [sp, #0x40]
00000000000565a4	stp	x20, x19, [sp, #0x50]
00000000000565a8	stp	x29, x30, [sp, #0x60]
00000000000565ac	add	x29, sp, #0x60
00000000000565b0	str	x1, [sp]
00000000000565b4	adrp	x0, 2382 ; 0x9a4000
00000000000565b8	ldr	x0, [x0, #0x750] ; literal pool symbol address: __ZNSt3__14coutE
00000000000565bc	ldr	x8, [x0]
00000000000565c0	ldur	x8, [x8, #-0x18]
00000000000565c4	add	x8, x0, x8
00000000000565c8	mov	w9, #0x11
00000000000565cc	str	x9, [x8, #0x10]
00000000000565d0	adrp	x1, 2240 ; 0x916000
00000000000565d4	add	x1, x1, #0x3ac ; literal pool for: "    ElementTemplate elements[] = {"
00000000000565d8	mov	w2, #0x22
00000000000565dc	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000000565e0	mov	x20, x0
00000000000565e4	ldr	x8, [x0]
00000000000565e8	ldur	x8, [x8, #-0x18]
00000000000565ec	add	x0, x0, x8
00000000000565f0	add	x8, sp, #0x8
00000000000565f4	bl	0x888b84 ; symbol stub for: __ZNKSt3__18ios_base6getlocEv
00000000000565f8	adrp	x1, 2382 ; 0x9a4000
00000000000565fc	ldr	x1, [x1, #0x768] ; literal pool symbol address: __ZNSt3__15ctypeIcE2idE
0000000000056600	add	x0, sp, #0x8
0000000000056604	bl	0x888b78 ; symbol stub for: __ZNKSt3__16locale9use_facetERNS0_2idE
0000000000056608	ldr	x8, [x0]
000000000005660c	ldr	x8, [x8, #0x38]
0000000000056610	mov	w1, #0xa
0000000000056614	blr	x8
0000000000056618	mov	x21, x0
000000000005661c	add	x0, sp, #0x8
0000000000056620	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
0000000000056624	mov	x0, x20
0000000000056628	mov	x1, x21
000000000005662c	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
0000000000056630	mov	x0, x20
0000000000056634	bl	0x888f08 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5flushEv
0000000000056638	ldr	x8, [sp]
000000000005663c	ldp	x8, x9, [x8, #0x8]
0000000000056640	sub	x9, x9, x8
0000000000056644	lsr	x9, x9, #3
0000000000056648	mov	w27, #0xaf8b
000000000005664c	movk	w27, #0x8af8, lsl #16
0000000000056650	mul	w9, w9, w27
0000000000056654	cmp	w9, #0x2
0000000000056658	b.lt	0x569ec
000000000005665c	mov	w20, #0x1
0000000000056660	adrp	x21, 2382 ; 0x9a4000
0000000000056664	ldr	x21, [x21, #0x750] ; literal pool symbol address: __ZNSt3__14coutE
0000000000056668	adrp	x23, 2239 ; 0x915000
000000000005666c	add	x23, x23, #0x8d3 ; literal pool for: ", "
0000000000056670	adrp	x24, 2239 ; 0x915000
0000000000056674	add	x24, x24, #0x2e4 ; literal pool for: "\""
0000000000056678	adrp	x25, 2240 ; 0x916000
000000000005667c	add	x25, x25, #0x3da ; literal pool for: "\", "
0000000000056680	adrp	x28, 2240 ; 0x916000
0000000000056684	add	x28, x28, #0x3e2 ; literal pool for: "} },"
0000000000056688	mov	w9, #0x118
000000000005668c	madd	x22, x20, x9, x8
0000000000056690	mov	x0, x21
0000000000056694	adrp	x1, 2240 ; 0x916000
0000000000056698	add	x1, x1, #0x3cf ; literal pool for: "        { "
000000000005669c	mov	w2, #0xa
00000000000566a0	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000000566a4	mov	x0, x21
00000000000566a8	mov	x1, x20
00000000000566ac	bl	0x888f80 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEi
00000000000566b0	mov	x1, x23
00000000000566b4	mov	w2, #0x2
00000000000566b8	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000000566bc	mov	x0, x21
00000000000566c0	mov	x1, x24
00000000000566c4	mov	w2, #0x1
00000000000566c8	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000000566cc	ldrb	w8, [x22, #0x4f]
00000000000566d0	sxtb	w9, w8
00000000000566d4	mov	x10, x22
00000000000566d8	ldr	x11, [x10, #0x38]!
00000000000566dc	ldr	x12, [x22, #0x40]
00000000000566e0	cmp	w9, #0x0
00000000000566e4	csel	x1, x11, x10, lt
00000000000566e8	csel	x2, x12, x8, lt
00000000000566ec	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000000566f0	mov	x1, x25
00000000000566f4	mov	w2, #0x3
00000000000566f8	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000000566fc	mov	x0, x21
0000000000056700	mov	x1, x24
0000000000056704	mov	w2, #0x1
0000000000056708	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000005670c	ldrb	w8, [x22, #0x87]
0000000000056710	sxtb	w9, w8
0000000000056714	mov	x10, x22
0000000000056718	ldr	x11, [x10, #0x70]!
000000000005671c	ldr	x12, [x22, #0x78]
0000000000056720	cmp	w9, #0x0
0000000000056724	csel	x1, x11, x10, lt
0000000000056728	csel	x2, x12, x8, lt
000000000005672c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000056730	mov	x1, x25
0000000000056734	mov	w2, #0x3
0000000000056738	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000005673c	ldr	d0, [x22, #0x8]
0000000000056740	mov	x0, x21
0000000000056744	bl	0x888f68 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEd
0000000000056748	mov	x1, x23
000000000005674c	mov	w2, #0x2
0000000000056750	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000056754	ldr	d0, [x22, #0x98]
0000000000056758	mov	x0, x21
000000000005675c	bl	0x888f68 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEd
0000000000056760	mov	x1, x23
0000000000056764	mov	w2, #0x2
0000000000056768	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000005676c	ldr	d0, [x22, #0xa8]
0000000000056770	mov	x0, x21
0000000000056774	bl	0x888f68 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEd
0000000000056778	mov	x1, x23
000000000005677c	mov	w2, #0x2
0000000000056780	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000056784	ldr	d0, [x22, #0x88]
0000000000056788	mov	x0, x21
000000000005678c	bl	0x888f68 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEd
0000000000056790	mov	x1, x23
0000000000056794	mov	w2, #0x2
0000000000056798	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000005679c	ldr	d0, [x22, #0xb8]
00000000000567a0	mov	x0, x21
00000000000567a4	bl	0x888f68 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEd
00000000000567a8	mov	x1, x23
00000000000567ac	mov	w2, #0x2
00000000000567b0	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000000567b4	ldr	w1, [x22, #0xe0]
00000000000567b8	mov	x0, x21
00000000000567bc	bl	0x888f80 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEi
00000000000567c0	mov	x1, x23
00000000000567c4	mov	w2, #0x2
00000000000567c8	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000000567cc	ldr	w1, [x22, #0xdc]
00000000000567d0	mov	x0, x21
00000000000567d4	bl	0x888f80 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEi
00000000000567d8	mov	x1, x23
00000000000567dc	mov	w2, #0x2
00000000000567e0	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000000567e4	mov	x0, x21
00000000000567e8	mov	x1, x24
00000000000567ec	mov	w2, #0x1
00000000000567f0	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000000567f4	ldrb	w8, [x22, #0xff]
00000000000567f8	sxtb	w9, w8
00000000000567fc	mov	x10, x22
0000000000056800	ldr	x11, [x10, #0xe8]!
0000000000056804	ldr	x12, [x22, #0xf0]
0000000000056808	cmp	w9, #0x0
000000000005680c	csel	x1, x11, x10, lt
0000000000056810	csel	x2, x12, x8, lt
0000000000056814	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000056818	mov	x1, x25
000000000005681c	mov	w2, #0x3
0000000000056820	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000056824	ldr	d0, [x22, #0xc8]
0000000000056828	mov	x0, x21
000000000005682c	bl	0x888f68 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEd
0000000000056830	mov	x1, x23
0000000000056834	mov	w2, #0x2
0000000000056838	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000005683c	ldr	w1, [x22, #0xd8]
0000000000056840	mov	x0, x21
0000000000056844	bl	0x888f80 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEi
0000000000056848	mov	x1, x23
000000000005684c	mov	w2, #0x2
0000000000056850	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000056854	mov	x0, x22
0000000000056858	mov	w1, #0x0
000000000005685c	bl	__ZNK2cs9csElement11GetValencesEi
0000000000056860	ldp	x9, x8, [x0]
0000000000056864	sub	x8, x8, x9
0000000000056868	lsr	x1, x8, #2
000000000005686c	mov	x0, x21
0000000000056870	bl	0x888f80 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEi
0000000000056874	adrp	x1, 2240 ; 0x916000
0000000000056878	add	x1, x1, #0x3de ; literal pool for: ", {"
000000000005687c	mov	w2, #0x3
0000000000056880	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000056884	mov	x0, x22
0000000000056888	mov	w1, #0x0
000000000005688c	bl	__ZNK2cs9csElement11GetValencesEi
0000000000056890	ldp	x9, x8, [x0]
0000000000056894	sub	x8, x8, x9
0000000000056898	lsr	x8, x8, #2
000000000005689c	cmp	w8, #0x1
00000000000568a0	b.lt	0x56964
00000000000568a4	mov	x0, x22
00000000000568a8	mov	w1, #0x0
00000000000568ac	bl	__ZNK2cs9csElement11GetValencesEi
00000000000568b0	ldr	w1, [x0, #0x18]
00000000000568b4	mov	x0, x21
00000000000568b8	bl	0x888f80 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEi
00000000000568bc	mov	x1, x23
00000000000568c0	mov	w2, #0x2
00000000000568c4	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000000568c8	mov	x0, x22
00000000000568cc	mov	w1, #0x0
00000000000568d0	bl	__ZNK2cs9csElement11GetValencesEi
00000000000568d4	ldp	x9, x8, [x0]
00000000000568d8	sub	x8, x8, x9
00000000000568dc	lsr	x8, x8, #2
00000000000568e0	cmp	w8, #0x1
00000000000568e4	b.lt	0x56964
00000000000568e8	mov	x19, #0x0
00000000000568ec	mov	x0, x22
00000000000568f0	mov	w1, #0x0
00000000000568f4	bl	__ZNK2cs9csElement11GetValencesEi
00000000000568f8	ldr	x8, [x0]
00000000000568fc	ldr	w26, [x8, x19, lsl #2]
0000000000056900	mov	x0, x22
0000000000056904	mov	w1, #0x0
0000000000056908	bl	__ZNK2cs9csElement11GetValencesEi
000000000005690c	ldr	w8, [x0, #0x18]
0000000000056910	cmp	w26, w8
0000000000056914	b.eq	0x56940
0000000000056918	mov	x0, x22
000000000005691c	mov	w1, #0x0
0000000000056920	bl	__ZNK2cs9csElement11GetValencesEi
0000000000056924	ldr	x8, [x0]
0000000000056928	ldr	w1, [x8, x19, lsl #2]
000000000005692c	mov	x0, x21
0000000000056930	bl	0x888f80 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEi
0000000000056934	mov	x1, x23
0000000000056938	mov	w2, #0x2
000000000005693c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000056940	add	x19, x19, #0x1
0000000000056944	mov	x0, x22
0000000000056948	mov	w1, #0x0
000000000005694c	bl	__ZNK2cs9csElement11GetValencesEi
0000000000056950	ldp	x9, x8, [x0]
0000000000056954	sub	x8, x8, x9
0000000000056958	lsr	x8, x8, #2
000000000005695c	cmp	x19, w8, sxtw
0000000000056960	b.lt	0x568ec
0000000000056964	mov	x0, x21
0000000000056968	mov	x1, x28
000000000005696c	mov	w2, #0x4
0000000000056970	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000056974	mov	x22, x0
; ... (truncated 276 instructions)
```

### `cs::csTokenizer::Next(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&, char*, char*)`

- **符号原名**：`__ZN2cs11csTokenizer4NextERNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEEPcS9_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：483 行

```asm
00000000006d1664	sub	sp, sp, #0xf0
00000000006d1668	stp	x28, x27, [sp, #0x90]
00000000006d166c	stp	x26, x25, [sp, #0xa0]
00000000006d1670	stp	x24, x23, [sp, #0xb0]
00000000006d1674	stp	x22, x21, [sp, #0xc0]
00000000006d1678	stp	x20, x19, [sp, #0xd0]
00000000006d167c	stp	x29, x30, [sp, #0xe0]
00000000006d1680	add	x29, sp, #0xe0
00000000006d1684	mov	x19, x3
00000000006d1688	mov	x23, x1
00000000006d168c	mov	x20, x0
00000000006d1690	sub	x8, x29, #0x51
00000000006d1694	cmp	x2, #0x0
00000000006d1698	csel	x21, x8, x2, eq
00000000006d169c	add	x0, x0, #0xc0
00000000006d16a0	mov	x1, #0x0
00000000006d16a4	mov	x2, #-0x1
00000000006d16a8	bl	0x888cc8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE5eraseEmm
00000000006d16ac	strb	wzr, [x21]
00000000006d16b0	add	x26, x20, #0x30
00000000006d16b4	add	x9, x20, #0x18
00000000006d16b8	add	x8, x20, #0x90
00000000006d16bc	stp	x8, x26, [sp, #0x38]
00000000006d16c0	add	x8, x20, #0x70
00000000006d16c4	stp	x9, x8, [sp, #0x28]
00000000006d16c8	add	x8, x20, #0x50
00000000006d16cc	stp	x8, x23, [sp, #0x18]
00000000006d16d0	add	x8, x20, #0x31
00000000006d16d4	stp	x21, x8, [sp]
00000000006d16d8	str	x19, [sp, #0x10]
00000000006d16dc	mov	x0, x20
00000000006d16e0	bl	__ZN2cs11csTokenizer14SkipOverBlanksEv
00000000006d16e4	mov	x0, x23
00000000006d16e8	mov	x1, #0x0
00000000006d16ec	mov	x2, #-0x1
00000000006d16f0	bl	0x888cc8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE5eraseEmm
00000000006d16f4	ldrsb	w8, [x20, #0x47]
00000000006d16f8	tbnz	w8, #0x1f, 0x6d1704
00000000006d16fc	and	x9, x8, #0xff
00000000006d1700	b	0x6d1708
00000000006d1704	ldr	x9, [x20, #0x38]
00000000006d1708	ldr	w8, [x20, #0x8]
00000000006d170c	sxtw	x10, w8
00000000006d1710	cmp	x9, x10
00000000006d1714	b.ls	0x6d1d90
00000000006d1718	dup.2s	v0, w8
00000000006d171c	stur	d0, [x20, #0xc]
00000000006d1720	cbz	x19, 0x6d1730
00000000006d1724	strb	wzr, [x19]
00000000006d1728	ldp	w27, w24, [x20, #0x8]
00000000006d172c	b	0x6d1738
00000000006d1730	mov	x27, x8
00000000006d1734	mov	x24, x8
00000000006d1738	ldr	x8, [x20, #0x18]
00000000006d173c	str	x8, [x20, #0x20]
00000000006d1740	ldrsb	w22, [x20, #0x47]
00000000006d1744	mov	x8, x26
00000000006d1748	tbz	w22, #0x1f, 0x6d1750
00000000006d174c	ldr	x8, [x26]
00000000006d1750	sxtw	x21, w27
00000000006d1754	and	x28, x22, #0xff
00000000006d1758	ldrsb	w25, [x8, x21]
00000000006d175c	cbz	w25, 0x6d19e8
00000000006d1760	ldrsb	w8, [x20, #0xa7]
00000000006d1764	str	x24, [sp, #0x50]
00000000006d1768	tbnz	w8, #0x1f, 0x6d1778
00000000006d176c	cbz	w8, 0x6d17a0
00000000006d1770	ldr	x26, [sp, #0x38]
00000000006d1774	b	0x6d1788
00000000006d1778	ldr	x8, [x20, #0x98]
00000000006d177c	cbz	x8, 0x6d17a0
00000000006d1780	ldr	x8, [sp, #0x38]
00000000006d1784	ldr	x26, [x8]
00000000006d1788	mov	x0, x26
00000000006d178c	mov	x1, x25
00000000006d1790	bl	0x889b50 ; symbol stub for: _strchr
00000000006d1794	cbz	x0, 0x6d17ac
00000000006d1798	sub	w8, w0, w26
00000000006d179c	b	0x6d17b0
00000000006d17a0	mov	w8, #-0x1
00000000006d17a4	str	w8, [sp, #0x4c]
00000000006d17a8	b	0x6d17b8
00000000006d17ac	mov	w8, #-0x1
00000000006d17b0	str	w8, [sp, #0x4c]
00000000006d17b4	ldr	x26, [sp, #0x40]
00000000006d17b8	ldr	w24, [x20, #0x68]
00000000006d17bc	cmp	w24, #0x0
00000000006d17c0	b.le	0x6d17f4
00000000006d17c4	ldp	x8, x9, [x20, #0x30]
00000000006d17c8	cmp	w22, #0x0
00000000006d17cc	csel	x22, x8, x26, lt
00000000006d17d0	csel	x8, x9, x28, lt
00000000006d17d4	add	x8, x22, x8
00000000006d17d8	sub	x19, x8, #0x1
00000000006d17dc	add	x28, x22, x21
00000000006d17e0	cmp	x28, x19
00000000006d17e4	b.ls	0x6d1824
00000000006d17e8	mov	w8, #-0x1
00000000006d17ec	mov	w25, #0x1
00000000006d17f0	b	0x6d18bc
00000000006d17f4	ldrsb	w8, [x20, #0x87]
00000000006d17f8	ldr	x0, [sp, #0x30]
00000000006d17fc	tbz	w8, #0x1f, 0x6d1808
00000000006d1800	ldr	x8, [sp, #0x30]
00000000006d1804	ldr	x0, [x8]
00000000006d1808	mov	x1, x25
00000000006d180c	bl	0x889b50 ; symbol stub for: _strchr
00000000006d1810	ldr	x24, [sp, #0x50]
00000000006d1814	ldr	w22, [sp, #0x4c]
00000000006d1818	cbz	x0, 0x6d18e8
00000000006d181c	mov	w25, #0x1
00000000006d1820	b	0x6d18cc
00000000006d1824	ldr	x23, [x20, #0x88]
00000000006d1828	mov	w25, #0x1
00000000006d182c	mov	x8, #0x0
00000000006d1830	ldrb	w9, [x28]
00000000006d1834	mov	w26, #0x1
00000000006d1838	ldr	x0, [x23, x8, lsl #3]
00000000006d183c	ldrb	w11, [x0]
00000000006d1840	cmp	w11, #0x0
00000000006d1844	cset	w10, eq
00000000006d1848	cmp	w9, w11
00000000006d184c	ccmp	w11, #0x0, #0x4, eq
00000000006d1850	b.eq	0x6d1878
00000000006d1854	mov	w11, #0x1
00000000006d1858	ldrb	w12, [x28, x11]
00000000006d185c	ldrb	w13, [x0, x11]
00000000006d1860	cmp	w13, #0x0
00000000006d1864	cset	w10, eq
00000000006d1868	add	x11, x11, #0x1
00000000006d186c	cmp	w12, w13
00000000006d1870	ccmp	w13, #0x0, #0x4, eq
00000000006d1874	b.ne	0x6d1858
00000000006d1878	cbnz	w10, 0x6d1890
00000000006d187c	add	x8, x8, #0x1
00000000006d1880	cmp	x8, x24
00000000006d1884	cset	w26, lo
00000000006d1888	b.ne	0x6d1838
00000000006d188c	b	0x6d189c
00000000006d1890	bl	0x889ba4 ; symbol stub for: _strlen
00000000006d1894	mov	x25, x0
00000000006d1898	tbnz	w26, #0x0, 0x6d18b0
00000000006d189c	add	x28, x28, #0x1
00000000006d18a0	cmp	x28, x19
00000000006d18a4	b.ls	0x6d182c
00000000006d18a8	mov	w8, #-0x1
00000000006d18ac	b	0x6d18b4
00000000006d18b0	sub	w8, w28, w22
00000000006d18b4	ldr	x23, [sp, #0x20]
00000000006d18b8	ldr	x26, [sp, #0x40]
00000000006d18bc	cmp	w8, w27
00000000006d18c0	ldr	x24, [sp, #0x50]
00000000006d18c4	ldr	w22, [sp, #0x4c]
00000000006d18c8	b.ne	0x6d18e8
00000000006d18cc	cmn	w27, #0x1
00000000006d18d0	b.eq	0x6d18e8
00000000006d18d4	tbnz	w22, #0x1f, 0x6d1a58
00000000006d18d8	ldr	w8, [x20, #0xc]
00000000006d18dc	cmp	w27, w8
00000000006d18e0	b.le	0x6d18ec
00000000006d18e4	b	0x6d1a58
00000000006d18e8	tbnz	w22, #0x1f, 0x6d19dc
00000000006d18ec	sxtw	x2, w24
00000000006d18f0	sub	w8, w27, w24
00000000006d18f4	sxtw	x3, w8
00000000006d18f8	add	x0, sp, #0x70
00000000006d18fc	add	x4, sp, #0x58
00000000006d1900	mov	x1, x26
00000000006d1904	bl	0x888da0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2ERKS5_mmRKS4_
00000000006d1908	ldrb	w8, [sp, #0x87]
00000000006d190c	sxtb	w9, w8
00000000006d1910	ldp	x10, x11, [sp, #0x70]
00000000006d1914	cmp	w9, #0x0
00000000006d1918	add	x9, sp, #0x70
00000000006d191c	csel	x1, x10, x9, lt
00000000006d1920	csel	x2, x11, x8, lt
00000000006d1924	mov	x0, x23
00000000006d1928	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000006d192c	ldrsb	w8, [sp, #0x87]
00000000006d1930	tbz	w8, #0x1f, 0x6d193c
00000000006d1934	ldr	x0, [sp, #0x70]
00000000006d1938	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006d193c	ldr	w19, [x20, #0x8]
00000000006d1940	add	w8, w19, #0x1
00000000006d1944	str	w8, [x20, #0x8]
00000000006d1948	stp	xzr, xzr, [sp, #0x70]
00000000006d194c	str	xzr, [sp, #0x80]
00000000006d1950	stp	xzr, xzr, [sp, #0x58]
00000000006d1954	str	xzr, [sp, #0x68]
00000000006d1958	add	x1, sp, #0x70
00000000006d195c	add	x4, sp, #0x58
00000000006d1960	mov	x0, x20
00000000006d1964	mov	x2, x22
00000000006d1968	mov	w3, #0x1
00000000006d196c	bl	__ZN2cs11csTokenizer21TranscribeToEndOfNestERNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEEibRNS1_6vectorINS1_4pairIiiEENS5_ISB_EEEE
00000000006d1970	tbz	w0, #0x0, 0x6d1994
00000000006d1974	add	x3, sp, #0x70
00000000006d1978	add	x4, sp, #0x58
00000000006d197c	mov	x1, x23
00000000006d1980	ldr	x2, [sp, #0x28]
00000000006d1984	bl	__ZN2cs11csTokenizer35AppendSubgroupUpdatingNestLocationsERNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEERNS1_6vectorINS1_4pairIiiEENS5_ISB_EEEERKS7_SE_
00000000006d1988	ldr	w8, [x20, #0x8]
00000000006d198c	sub	w19, w8, #0x1
00000000006d1990	b	0x6d19a8
00000000006d1994	ldrb	w9, [x20, #0x48]
00000000006d1998	mov	x8, x19
00000000006d199c	tbnz	w9, #0x6, 0x6d19a8
00000000006d19a0	mov	w19, #0x0
00000000006d19a4	b	0x6d19b4
00000000006d19a8	str	w19, [x20, #0x8]
00000000006d19ac	mov	w19, #0x1
00000000006d19b0	mov	x24, x8
00000000006d19b4	ldr	x0, [sp, #0x58]
00000000006d19b8	cbz	x0, 0x6d19c4
00000000006d19bc	str	x0, [sp, #0x60]
00000000006d19c0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006d19c4	ldrsb	w8, [sp, #0x87]
00000000006d19c8	tbz	w8, #0x1f, 0x6d19d4
00000000006d19cc	ldr	x0, [sp, #0x70]
00000000006d19d0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006d19d4	cbz	w19, 0x6d1d90
00000000006d19d8	ldr	w27, [x20, #0x8]
00000000006d19dc	add	w27, w27, #0x1
00000000006d19e0	str	w27, [x20, #0x8]
00000000006d19e4	b	0x6d1740
00000000006d19e8	cmp	w27, w24
00000000006d19ec	ldr	x19, [sp, #0x10]
00000000006d19f0	b.le	0x6d1a48
00000000006d19f4	mov	x8, x24
00000000006d19f8	sxtw	x2, w8
00000000006d19fc	add	x0, sp, #0x70
00000000006d1a00	add	x4, sp, #0x58
00000000006d1a04	mov	x1, x26
00000000006d1a08	mov	x3, #-0x1
00000000006d1a0c	bl	0x888da0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2ERKS5_mmRKS4_
00000000006d1a10	ldrb	w8, [sp, #0x87]
00000000006d1a14	sxtb	w9, w8
00000000006d1a18	ldp	x10, x11, [sp, #0x70]
00000000006d1a1c	cmp	w9, #0x0
00000000006d1a20	add	x9, sp, #0x70
00000000006d1a24	csel	x1, x10, x9, lt
00000000006d1a28	csel	x2, x11, x8, lt
00000000006d1a2c	mov	x0, x23
00000000006d1a30	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000006d1a34	ldrsb	w8, [sp, #0x87]
00000000006d1a38	tbz	w8, #0x1f, 0x6d1a44
00000000006d1a3c	ldr	x0, [sp, #0x70]
00000000006d1a40	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006d1a44	ldrb	w28, [x20, #0x47]
00000000006d1a48	tbz	w28, #0x7, 0x6d1a50
; ... (truncated 233 instructions)
```

### `cs::csPatternInput::csPatternInput(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, char, cs::csMatchCase, cs::csWholeWordOnly, int, bool)`

- **符号原名**：`__ZN2cs14csPatternInputC2ERKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEEcNS_11csMatchCaseENS_15csWholeWordOnlyEib`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：445 行

```asm
00000000006d1ffc	sub	sp, sp, #0x1e0
00000000006d2000	stp	x28, x27, [sp, #0x180]
00000000006d2004	stp	x26, x25, [sp, #0x190]
00000000006d2008	stp	x24, x23, [sp, #0x1a0]
00000000006d200c	stp	x22, x21, [sp, #0x1b0]
00000000006d2010	stp	x20, x19, [sp, #0x1c0]
00000000006d2014	stp	x29, x30, [sp, #0x1d0]
00000000006d2018	add	x29, sp, #0x1d0
00000000006d201c	mov	x20, x5
00000000006d2020	mov	x19, x0
00000000006d2024	adrp	x8, 722 ; 0x9a4000
00000000006d2028	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000006d202c	ldr	x8, [x8]
00000000006d2030	stur	x8, [x29, #-0x68]
00000000006d2034	mov	w8, #0x25
00000000006d2038	cmp	w2, #0x0
00000000006d203c	csel	w8, w8, w2, eq
00000000006d2040	cset	w9, eq
00000000006d2044	strb	w9, [x0]
00000000006d2048	stp	w3, w4, [x0, #0x4]
00000000006d204c	strb	w8, [x0, #0xc]
00000000006d2050	movi.2d	v0, #0000000000000000
00000000006d2054	mov	x9, x0
00000000006d2058	str	q0, [x9, #0x10]!
00000000006d205c	str	x9, [sp, #0x8]
00000000006d2060	mov	x22, x0
00000000006d2064	str	q0, [x22, #0x40]!
00000000006d2068	str	wzr, [x0, #0x5c]
00000000006d206c	add	x9, x0, #0x28
00000000006d2070	str	x9, [sp, #0x20]
00000000006d2074	stp	q0, q0, [x0, #0x20]
00000000006d2078	stur	q0, [x0, #0x49]
00000000006d207c	strb	w6, [x0, #0x60]
00000000006d2080	mov	w9, #0x1
00000000006d2084	sturb	w9, [x29, #-0x89]
00000000006d2088	sturb	w8, [x29, #-0xa0]
00000000006d208c	sturb	wzr, [x29, #-0x9f]
00000000006d2090	add	x0, sp, #0x58
00000000006d2094	sub	x2, x29, #0xa0
00000000006d2098	mov	w3, #0x40
00000000006d209c	bl	__ZN2cs11csTokenizerC2ERKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEEPKcj
00000000006d20a0	ldursb	w8, [x29, #-0x89]
00000000006d20a4	tbz	w8, #0x1f, 0x6d20b0
00000000006d20a8	ldur	x0, [x29, #-0xa0]
00000000006d20ac	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006d20b0	str	w20, [sp, #0x1c]
00000000006d20b4	add	x8, sp, #0x58
00000000006d20b8	add	x0, x8, #0x50
00000000006d20bc	adrp	x1, 579 ; 0x915000
00000000006d20c0	add	x1, x1, #0x2f9 ; literal pool for: ""
00000000006d20c4	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
00000000006d20c8	add	x25, x19, #0x58
00000000006d20cc	stp	xzr, xzr, [sp, #0x40]
00000000006d20d0	add	x8, x19, #0x38
00000000006d20d4	str	x8, [sp, #0x10]
00000000006d20d8	mov	w24, #0x1
00000000006d20dc	mov	w23, #0x73
00000000006d20e0	str	xzr, [sp, #0x50]
00000000006d20e4	mov	x21, #0x7fffffffffffffff
00000000006d20e8	add	x0, sp, #0x58
00000000006d20ec	add	x1, sp, #0x40
00000000006d20f0	mov	x2, x25
00000000006d20f4	mov	x3, #0x0
00000000006d20f8	bl	__ZN2cs11csTokenizer4NextERNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEEPcS9_
00000000006d20fc	cbz	w0, 0x6d22dc
00000000006d2100	ldrb	w8, [x19, #0x58]
00000000006d2104	cmp	w8, #0x0
00000000006d2108	cset	w28, ne
00000000006d210c	ldp	x8, x9, [x19, #0x28]
00000000006d2110	cmp	x8, x9
00000000006d2114	b.eq	0x6d21e0
00000000006d2118	ldrb	w8, [x19]
00000000006d211c	cbz	w8, 0x6d216c
00000000006d2120	ldrsb	w8, [sp, #0x57]
00000000006d2124	tbnz	w8, #0x1f, 0x6d2130
00000000006d2128	ldrsb	w27, [sp, #0x40]
00000000006d212c	b	0x6d2138
00000000006d2130	ldr	x8, [sp, #0x40]
00000000006d2134	ldrsb	w27, [x8]
00000000006d2138	adrp	x0, 618 ; 0x93c000
00000000006d213c	add	x0, x0, #0xf52 ; literal pool for: "sdif"
00000000006d2140	mov	x1, x27
00000000006d2144	mov	w2, #0x5
00000000006d2148	bl	0x889670 ; symbol stub for: _memchr
00000000006d214c	cbz	x0, 0x6d2340
00000000006d2150	and	w8, w27, #0xff
00000000006d2154	ldr	x9, [x19, #0x48]
00000000006d2158	sturb	w8, [x9, #-0x1]
00000000006d215c	add	x0, sp, #0x40
00000000006d2160	mov	x1, #0x0
00000000006d2164	mov	w2, #0x1
00000000006d2168	bl	0x888cc8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE5eraseEmm
00000000006d216c	ldrb	w9, [x19, #0x60]
00000000006d2170	ldrb	w8, [sp, #0x57]
00000000006d2174	cbz	w9, 0x6d21c0
00000000006d2178	tbnz	w8, #0x7, 0x6d2190
00000000006d217c	ldrb	w9, [sp, #0x40]
00000000006d2180	cmp	w9, #0x20
00000000006d2184	b.ne	0x6d21c0
00000000006d2188	mov	x9, x8
00000000006d218c	b	0x6d21a4
00000000006d2190	ldr	x9, [sp, #0x40]
00000000006d2194	ldrb	w9, [x9]
00000000006d2198	cmp	w9, #0x20
00000000006d219c	b.ne	0x6d21c0
00000000006d21a0	ldr	x9, [sp, #0x48]
00000000006d21a4	cmp	x9, #0x2
00000000006d21a8	b.lo	0x6d21c0
00000000006d21ac	add	x0, sp, #0x40
00000000006d21b0	mov	x1, #0x0
00000000006d21b4	mov	w2, #0x1
00000000006d21b8	bl	0x888cc8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE5eraseEmm
00000000006d21bc	b	0x6d216c
00000000006d21c0	sxtb	w9, w8
00000000006d21c4	ldr	x10, [sp, #0x48]
00000000006d21c8	cmp	w9, #0x0
00000000006d21cc	csel	x8, x10, x8, lt
00000000006d21d0	cbnz	x8, 0x6d21e0
00000000006d21d4	add	x0, sp, #0x40
00000000006d21d8	mov	w1, #0x20
00000000006d21dc	bl	0x888db8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSEc
00000000006d21e0	ldp	x27, x8, [x19, #0x30]
00000000006d21e4	cmp	x27, x8
00000000006d21e8	b.eq	0x6d2208
00000000006d21ec	ldrsb	w8, [sp, #0x57]
00000000006d21f0	tbnz	w8, #0x1f, 0x6d2218
00000000006d21f4	ldr	q0, [sp, #0x40]
00000000006d21f8	ldr	x8, [sp, #0x50]
00000000006d21fc	str	x8, [x27, #0x10]
00000000006d2200	str	q0, [x27]
00000000006d2204	b	0x6d2224
00000000006d2208	add	x1, sp, #0x40
00000000006d220c	ldr	x0, [sp, #0x20]
00000000006d2210	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE21__push_back_slow_pathIRKS6_EEvOT_
00000000006d2214	b	0x6d222c
00000000006d2218	ldp	x1, x2, [sp, #0x40]
00000000006d221c	mov	x0, x27
00000000006d2220	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000006d2224	add	x8, x27, #0x18
00000000006d2228	str	x8, [x19, #0x30]
00000000006d222c	and	w24, w28, w24
00000000006d2230	ldp	x27, x8, [x19, #0x48]
00000000006d2234	cmp	x27, x8
00000000006d2238	b.hs	0x6d2248
00000000006d223c	strb	w23, [x27], #0x1
00000000006d2240	str	x27, [x19, #0x48]
00000000006d2244	b	0x6d20e8
00000000006d2248	ldr	x26, [x22]
00000000006d224c	sub	x20, x27, x26
00000000006d2250	adds	x9, x20, #0x1
00000000006d2254	b.mi	0x6d25f4
00000000006d2258	sub	x8, x8, x26
00000000006d225c	lsl	x10, x8, #1
00000000006d2260	cmp	x10, x9
00000000006d2264	csel	x9, x10, x9, hi
00000000006d2268	mov	x10, #0x3fffffffffffffff
00000000006d226c	cmp	x8, x10
00000000006d2270	csel	x28, x9, x21, lo
00000000006d2274	cbz	x28, 0x6d2284
00000000006d2278	mov	x0, x28
00000000006d227c	bl	0x889298 ; symbol stub for: __Znwm
00000000006d2280	b	0x6d2288
00000000006d2284	mov	x0, #0x0
00000000006d2288	add	x9, x0, x20
00000000006d228c	mov	x8, x9
00000000006d2290	strb	w23, [x8], #0x1
00000000006d2294	cmp	x27, x26
00000000006d2298	b.eq	0x6d22c0
00000000006d229c	mvn	x9, x26
00000000006d22a0	add	x9, x9, x27
00000000006d22a4	ldrb	w10, [x27, #-0x1]!
00000000006d22a8	strb	w10, [x0, x9]
00000000006d22ac	sub	x9, x9, #0x1
00000000006d22b0	cmp	x27, x26
00000000006d22b4	b.ne	0x6d22a4
00000000006d22b8	ldr	x27, [x22]
00000000006d22bc	mov	x9, x0
00000000006d22c0	add	x10, x0, x28
00000000006d22c4	stp	x9, x8, [x19, #0x40]
00000000006d22c8	str	x10, [x19, #0x50]
00000000006d22cc	cbz	x27, 0x6d20e8
00000000006d22d0	mov	x0, x27
00000000006d22d4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006d22d8	b	0x6d20e8
00000000006d22dc	ldp	x9, x8, [x19, #0x28]
00000000006d22e0	sub	x10, x8, x9
00000000006d22e4	lsr	x10, x10, #3
00000000006d22e8	mov	w11, #0xaaab
00000000006d22ec	movk	w11, #0xaaaa, lsl #16
00000000006d22f0	mul	w10, w10, w11
00000000006d22f4	str	w10, [x19, #0x5c]
00000000006d22f8	tbz	w24, #0x0, 0x6d2308
00000000006d22fc	ldr	w21, [sp, #0x1c]
00000000006d2300	ldr	x23, [sp, #0x10]
00000000006d2304	b	0x6d2414
00000000006d2308	sub	w13, w10, #0x1
00000000006d230c	str	w13, [x19, #0x5c]
00000000006d2310	sxtw	x10, w13
00000000006d2314	ldp	x11, x12, [x19, #0x40]
00000000006d2318	sub	x12, x12, x11
00000000006d231c	cmp	x12, w13, sxtw
00000000006d2320	ldr	w21, [sp, #0x1c]
00000000006d2324	ldr	x23, [sp, #0x10]
00000000006d2328	b.hs	0x6d2404
00000000006d232c	sub	x1, x10, x12
00000000006d2330	mov	x0, x22
00000000006d2334	bl	__ZNSt3__16vectorIcNS_9allocatorIcEEE8__appendEm
00000000006d2338	ldp	x9, x8, [x19, #0x28]
00000000006d233c	b	0x6d2414
00000000006d2340	adrp	x1, 618 ; 0x93c000
00000000006d2344	add	x1, x1, #0xf57 ; literal pool for: "Unknown argument type: %"
00000000006d2348	add	x0, sp, #0x28
00000000006d234c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000006d2350	ldrsb	w8, [sp, #0x57]
00000000006d2354	ldr	x9, [sp, #0x40]
00000000006d2358	cmp	w8, #0x0
00000000006d235c	add	x8, sp, #0x40
00000000006d2360	csel	x8, x9, x8, lt
00000000006d2364	ldrsb	w1, [x8]
00000000006d2368	add	x0, sp, #0x28
00000000006d236c	bl	0x888d94 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE9push_backEc
00000000006d2370	sub	x23, x29, #0xa0
00000000006d2374	ldur	q0, [sp, #0x28]
00000000006d2378	str	q0, [x23]
00000000006d237c	ldr	x8, [sp, #0x38]
00000000006d2380	stur	x8, [x29, #-0x90]
00000000006d2384	stp	xzr, xzr, [sp, #0x30]
00000000006d2388	str	xzr, [sp, #0x28]
00000000006d238c	adrp	x1, 618 ; 0x93c000
00000000006d2390	add	x1, x1, #0xf70 ; literal pool for: "; expected one of s,d,i,f"
00000000006d2394	sub	x0, x29, #0xa0
00000000006d2398	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000006d239c	ldp	x20, x8, [x0]
00000000006d23a0	stur	x8, [x29, #-0x78]
00000000006d23a4	ldur	x8, [x0, #0xf]
00000000006d23a8	stur	x8, [x23, #0x2f]
00000000006d23ac	ldrb	w21, [x0, #0x17]
00000000006d23b0	stp	xzr, xzr, [x0, #0x8]
00000000006d23b4	str	xzr, [x0]
00000000006d23b8	ldrsb	w8, [x19, #0x27]
00000000006d23bc	tbz	w8, #0x1f, 0x6d23cc
00000000006d23c0	ldr	x8, [sp, #0x8]
00000000006d23c4	ldr	x0, [x8]
00000000006d23c8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006d23cc	ldur	x8, [x29, #-0x78]
00000000006d23d0	stp	x20, x8, [x19, #0x10]
00000000006d23d4	ldur	x8, [x23, #0x2f]
00000000006d23d8	stur	x8, [x19, #0x1f]
00000000006d23dc	strb	w21, [x19, #0x27]
00000000006d23e0	ldursb	w8, [x29, #-0x89]
; ... (truncated 195 instructions)
```

### `cs::MakeSuccessionGroups()`

- **符号原名**：`__ZN2csL20MakeSuccessionGroupsEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：424 行

```asm
000000000075d7fc	sub	sp, sp, #0x50
000000000075d800	stp	x20, x19, [sp, #0x30]
000000000075d804	stp	x29, x30, [sp, #0x40]
000000000075d808	add	x29, sp, #0x40
000000000075d80c	adrp	x8, 661 ; 0x9f2000
000000000075d810	add	x8, x8, #0x9c0
000000000075d814	ldp	x9, x8, [x8]
000000000075d818	cmp	x9, x8
000000000075d81c	b.ne	0x75de70
000000000075d820	adrp	x0, 661 ; 0x9f2000
000000000075d824	add	x0, x0, #0x9c0
000000000075d828	mov	w1, #0x13
000000000075d82c	bl	__ZNSt3__16vectorI11csSetVectorNS_9allocatorIS1_EEE7reserveEm
000000000075d830	mov	x0, sp
000000000075d834	mov	w1, #0x0
000000000075d838	bl	__ZN11csSetVectorC1Ei
000000000075d83c	mov	x0, sp
000000000075d840	mov	w1, #0x1
000000000075d844	bl	__ZN11csSetVector6AddHitEi
000000000075d848	mov	x0, sp
000000000075d84c	mov	w1, #0x3
000000000075d850	bl	__ZN11csSetVector6AddHitEi
000000000075d854	mov	x0, sp
000000000075d858	mov	w1, #0xb
000000000075d85c	bl	__ZN11csSetVector6AddHitEi
000000000075d860	mov	x0, sp
000000000075d864	mov	w1, #0x13
000000000075d868	bl	__ZN11csSetVector6AddHitEi
000000000075d86c	mov	x0, sp
000000000075d870	mov	w1, #0x25
000000000075d874	bl	__ZN11csSetVector6AddHitEi
000000000075d878	mov	x0, sp
000000000075d87c	mov	w1, #0x37
000000000075d880	bl	__ZN11csSetVector6AddHitEi
000000000075d884	mov	x0, sp
000000000075d888	mov	w1, #0x57
000000000075d88c	bl	__ZN11csSetVector6AddHitEi
000000000075d890	adrp	x0, 661 ; 0x9f2000
000000000075d894	add	x0, x0, #0x9c0
000000000075d898	mov	x1, sp
000000000075d89c	bl	__ZNSt3__16vectorI11csSetVectorNS_9allocatorIS1_EEE9push_backB8ue170006ERKS1_
000000000075d8a0	ldr	x8, [sp, #0x8]
000000000075d8a4	str	x8, [sp, #0x10]
000000000075d8a8	str	wzr, [sp, #0x28]
000000000075d8ac	mov	x0, sp
000000000075d8b0	mov	w1, #0x4
000000000075d8b4	bl	__ZN11csSetVector6AddHitEi
000000000075d8b8	mov	x0, sp
000000000075d8bc	mov	w1, #0xc
000000000075d8c0	bl	__ZN11csSetVector6AddHitEi
000000000075d8c4	mov	x0, sp
000000000075d8c8	mov	w1, #0x14
000000000075d8cc	bl	__ZN11csSetVector6AddHitEi
000000000075d8d0	mov	x0, sp
000000000075d8d4	mov	w1, #0x26
000000000075d8d8	bl	__ZN11csSetVector6AddHitEi
000000000075d8dc	mov	x0, sp
000000000075d8e0	mov	w1, #0x38
000000000075d8e4	bl	__ZN11csSetVector6AddHitEi
000000000075d8e8	mov	x0, sp
000000000075d8ec	mov	w1, #0x58
000000000075d8f0	bl	__ZN11csSetVector6AddHitEi
000000000075d8f4	adrp	x0, 661 ; 0x9f2000
000000000075d8f8	add	x0, x0, #0x9c0
000000000075d8fc	mov	x1, sp
000000000075d900	bl	__ZNSt3__16vectorI11csSetVectorNS_9allocatorIS1_EEE9push_backB8ue170006ERKS1_
000000000075d904	ldr	x8, [sp, #0x8]
000000000075d908	str	x8, [sp, #0x10]
000000000075d90c	str	wzr, [sp, #0x28]
000000000075d910	mov	x0, sp
000000000075d914	mov	w1, #0x15
000000000075d918	bl	__ZN11csSetVector6AddHitEi
000000000075d91c	mov	x0, sp
000000000075d920	mov	w1, #0x27
000000000075d924	bl	__ZN11csSetVector6AddHitEi
000000000075d928	mov	x0, sp
000000000075d92c	mov	w1, #0x39
000000000075d930	bl	__ZN11csSetVector6AddHitEi
000000000075d934	mov	x0, sp
000000000075d938	mov	w1, #0x59
000000000075d93c	bl	__ZN11csSetVector6AddHitEi
000000000075d940	adrp	x0, 661 ; 0x9f2000
000000000075d944	add	x0, x0, #0x9c0
000000000075d948	mov	x1, sp
000000000075d94c	bl	__ZNSt3__16vectorI11csSetVectorNS_9allocatorIS1_EEE9push_backB8ue170006ERKS1_
000000000075d950	ldr	x8, [sp, #0x8]
000000000075d954	str	x8, [sp, #0x10]
000000000075d958	str	wzr, [sp, #0x28]
000000000075d95c	mov	x0, sp
000000000075d960	mov	w1, #0x16
000000000075d964	bl	__ZN11csSetVector6AddHitEi
000000000075d968	mov	x0, sp
000000000075d96c	mov	w1, #0x28
000000000075d970	bl	__ZN11csSetVector6AddHitEi
000000000075d974	mov	x0, sp
000000000075d978	mov	w1, #0x48
000000000075d97c	bl	__ZN11csSetVector6AddHitEi
000000000075d980	mov	x0, sp
000000000075d984	mov	w1, #0x68
000000000075d988	bl	__ZN11csSetVector6AddHitEi
000000000075d98c	adrp	x0, 661 ; 0x9f2000
000000000075d990	add	x0, x0, #0x9c0
000000000075d994	mov	x1, sp
000000000075d998	bl	__ZNSt3__16vectorI11csSetVectorNS_9allocatorIS1_EEE9push_backB8ue170006ERKS1_
000000000075d99c	ldr	x8, [sp, #0x8]
000000000075d9a0	str	x8, [sp, #0x10]
000000000075d9a4	str	wzr, [sp, #0x28]
000000000075d9a8	mov	x0, sp
000000000075d9ac	mov	w1, #0x17
000000000075d9b0	bl	__ZN11csSetVector6AddHitEi
000000000075d9b4	mov	x0, sp
000000000075d9b8	mov	w1, #0x29
000000000075d9bc	bl	__ZN11csSetVector6AddHitEi
000000000075d9c0	mov	x0, sp
000000000075d9c4	mov	w1, #0x49
000000000075d9c8	bl	__ZN11csSetVector6AddHitEi
000000000075d9cc	mov	x0, sp
000000000075d9d0	mov	w1, #0x69
000000000075d9d4	bl	__ZN11csSetVector6AddHitEi
000000000075d9d8	adrp	x0, 661 ; 0x9f2000
000000000075d9dc	add	x0, x0, #0x9c0
000000000075d9e0	mov	x1, sp
000000000075d9e4	bl	__ZNSt3__16vectorI11csSetVectorNS_9allocatorIS1_EEE9push_backB8ue170006ERKS1_
000000000075d9e8	ldr	x8, [sp, #0x8]
000000000075d9ec	str	x8, [sp, #0x10]
000000000075d9f0	str	wzr, [sp, #0x28]
000000000075d9f4	mov	x0, sp
000000000075d9f8	mov	w1, #0x18
000000000075d9fc	bl	__ZN11csSetVector6AddHitEi
000000000075da00	mov	x0, sp
000000000075da04	mov	w1, #0x2a
000000000075da08	bl	__ZN11csSetVector6AddHitEi
000000000075da0c	mov	x0, sp
000000000075da10	mov	w1, #0x4a
000000000075da14	bl	__ZN11csSetVector6AddHitEi
000000000075da18	mov	x0, sp
000000000075da1c	mov	w1, #0x6a
000000000075da20	bl	__ZN11csSetVector6AddHitEi
000000000075da24	adrp	x0, 661 ; 0x9f2000
000000000075da28	add	x0, x0, #0x9c0
000000000075da2c	mov	x1, sp
000000000075da30	bl	__ZNSt3__16vectorI11csSetVectorNS_9allocatorIS1_EEE9push_backB8ue170006ERKS1_
000000000075da34	ldr	x8, [sp, #0x8]
000000000075da38	str	x8, [sp, #0x10]
000000000075da3c	str	wzr, [sp, #0x28]
000000000075da40	mov	x0, sp
000000000075da44	mov	w1, #0x19
000000000075da48	bl	__ZN11csSetVector6AddHitEi
000000000075da4c	mov	x0, sp
000000000075da50	mov	w1, #0x2b
000000000075da54	bl	__ZN11csSetVector6AddHitEi
000000000075da58	mov	x0, sp
000000000075da5c	mov	w1, #0x4b
000000000075da60	bl	__ZN11csSetVector6AddHitEi
000000000075da64	mov	x0, sp
000000000075da68	mov	w1, #0x6b
000000000075da6c	bl	__ZN11csSetVector6AddHitEi
000000000075da70	adrp	x0, 661 ; 0x9f2000
000000000075da74	add	x0, x0, #0x9c0
000000000075da78	mov	x1, sp
000000000075da7c	bl	__ZNSt3__16vectorI11csSetVectorNS_9allocatorIS1_EEE9push_backB8ue170006ERKS1_
000000000075da80	ldr	x8, [sp, #0x8]
000000000075da84	str	x8, [sp, #0x10]
000000000075da88	str	wzr, [sp, #0x28]
000000000075da8c	mov	x0, sp
000000000075da90	mov	w1, #0x1a
000000000075da94	bl	__ZN11csSetVector6AddHitEi
000000000075da98	mov	x0, sp
000000000075da9c	mov	w1, #0x2c
000000000075daa0	bl	__ZN11csSetVector6AddHitEi
000000000075daa4	mov	x0, sp
000000000075daa8	mov	w1, #0x4c
000000000075daac	bl	__ZN11csSetVector6AddHitEi
000000000075dab0	mov	x0, sp
000000000075dab4	mov	w1, #0x6c
000000000075dab8	bl	__ZN11csSetVector6AddHitEi
000000000075dabc	adrp	x0, 661 ; 0x9f2000
000000000075dac0	add	x0, x0, #0x9c0
000000000075dac4	mov	x1, sp
000000000075dac8	bl	__ZNSt3__16vectorI11csSetVectorNS_9allocatorIS1_EEE9push_backB8ue170006ERKS1_
000000000075dacc	ldr	x8, [sp, #0x8]
000000000075dad0	str	x8, [sp, #0x10]
000000000075dad4	str	wzr, [sp, #0x28]
000000000075dad8	mov	x0, sp
000000000075dadc	mov	w1, #0x1b
000000000075dae0	bl	__ZN11csSetVector6AddHitEi
000000000075dae4	mov	x0, sp
000000000075dae8	mov	w1, #0x2d
000000000075daec	bl	__ZN11csSetVector6AddHitEi
000000000075daf0	mov	x0, sp
000000000075daf4	mov	w1, #0x4d
000000000075daf8	bl	__ZN11csSetVector6AddHitEi
000000000075dafc	mov	x0, sp
000000000075db00	mov	w1, #0x6d
000000000075db04	bl	__ZN11csSetVector6AddHitEi
000000000075db08	adrp	x0, 661 ; 0x9f2000
000000000075db0c	add	x0, x0, #0x9c0
000000000075db10	mov	x1, sp
000000000075db14	bl	__ZNSt3__16vectorI11csSetVectorNS_9allocatorIS1_EEE9push_backB8ue170006ERKS1_
000000000075db18	ldr	x8, [sp, #0x8]
000000000075db1c	str	x8, [sp, #0x10]
000000000075db20	str	wzr, [sp, #0x28]
000000000075db24	mov	x0, sp
000000000075db28	mov	w1, #0x1c
000000000075db2c	bl	__ZN11csSetVector6AddHitEi
000000000075db30	mov	x0, sp
000000000075db34	mov	w1, #0x2e
000000000075db38	bl	__ZN11csSetVector6AddHitEi
000000000075db3c	mov	x0, sp
000000000075db40	mov	w1, #0x4e
000000000075db44	bl	__ZN11csSetVector6AddHitEi
000000000075db48	mov	x0, sp
000000000075db4c	mov	w1, #0x6e
000000000075db50	bl	__ZN11csSetVector6AddHitEi
000000000075db54	adrp	x0, 661 ; 0x9f2000
000000000075db58	add	x0, x0, #0x9c0
000000000075db5c	mov	x1, sp
000000000075db60	bl	__ZNSt3__16vectorI11csSetVectorNS_9allocatorIS1_EEE9push_backB8ue170006ERKS1_
000000000075db64	ldr	x8, [sp, #0x8]
000000000075db68	str	x8, [sp, #0x10]
000000000075db6c	str	wzr, [sp, #0x28]
000000000075db70	mov	x0, sp
000000000075db74	mov	w1, #0x1d
000000000075db78	bl	__ZN11csSetVector6AddHitEi
000000000075db7c	mov	x0, sp
000000000075db80	mov	w1, #0x2f
000000000075db84	bl	__ZN11csSetVector6AddHitEi
000000000075db88	mov	x0, sp
000000000075db8c	mov	w1, #0x4f
000000000075db90	bl	__ZN11csSetVector6AddHitEi
000000000075db94	mov	x0, sp
000000000075db98	mov	w1, #0x6f
000000000075db9c	bl	__ZN11csSetVector6AddHitEi
000000000075dba0	adrp	x0, 661 ; 0x9f2000
000000000075dba4	add	x0, x0, #0x9c0
000000000075dba8	mov	x1, sp
000000000075dbac	bl	__ZNSt3__16vectorI11csSetVectorNS_9allocatorIS1_EEE9push_backB8ue170006ERKS1_
000000000075dbb0	ldr	x8, [sp, #0x8]
000000000075dbb4	str	x8, [sp, #0x10]
000000000075dbb8	str	wzr, [sp, #0x28]
000000000075dbbc	mov	x0, sp
000000000075dbc0	mov	w1, #0x1e
000000000075dbc4	bl	__ZN11csSetVector6AddHitEi
000000000075dbc8	mov	x0, sp
000000000075dbcc	mov	w1, #0x30
000000000075dbd0	bl	__ZN11csSetVector6AddHitEi
000000000075dbd4	mov	x0, sp
000000000075dbd8	mov	w1, #0x50
000000000075dbdc	bl	__ZN11csSetVector6AddHitEi
000000000075dbe0	mov	x0, sp
; ... (truncated 174 instructions)
```

### `cs::csFormulaProperties::GetMWMap(double) const`

- **符号原名**：`__ZNK2cs19csFormulaProperties8GetMWMapEd`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：407 行

```asm
00000000004f3e00	sub	sp, sp, #0x140
00000000004f3e04	stp	d11, d10, [sp, #0xc0]
00000000004f3e08	stp	d9, d8, [sp, #0xd0]
00000000004f3e0c	stp	x28, x27, [sp, #0xe0]
00000000004f3e10	stp	x26, x25, [sp, #0xf0]
00000000004f3e14	stp	x24, x23, [sp, #0x100]
00000000004f3e18	stp	x22, x21, [sp, #0x110]
00000000004f3e1c	stp	x20, x19, [sp, #0x120]
00000000004f3e20	stp	x29, x30, [sp, #0x130]
00000000004f3e24	add	x29, sp, #0x130
00000000004f3e28	mov	x21, x0
00000000004f3e2c	str	d0, [sp, #0x60]
00000000004f3e30	mov	x8, x0
00000000004f3e34	ldr	x10, [x8, #0x98]!
00000000004f3e38	cbz	x10, 0x4f3e78
00000000004f3e3c	mov	x9, x8
00000000004f3e40	ldr	d1, [x10, #0x20]
00000000004f3e44	add	x11, x10, #0x8
00000000004f3e48	fcmp	d1, d0
00000000004f3e4c	csel	x11, x11, x10, mi
00000000004f3e50	csel	x9, x9, x10, mi
00000000004f3e54	ldr	x10, [x11]
00000000004f3e58	cbnz	x10, 0x4f3e40
00000000004f3e5c	cmp	x9, x8
00000000004f3e60	b.eq	0x4f3e78
00000000004f3e64	ldr	d1, [x9, #0x20]
00000000004f3e68	fcmp	d1, d0
00000000004f3e6c	b.gt	0x4f3e78
00000000004f3e70	add	x19, x9, #0x28
00000000004f3e74	b	0x4f43d8
00000000004f3e78	sub	x0, x8, #0x8
00000000004f3e7c	add	x8, sp, #0x48
00000000004f3e80	add	x8, x8, #0x8
00000000004f3e84	stp	xzr, xzr, [sp, #0x50]
00000000004f3e88	str	x8, [sp, #0x20]
00000000004f3e8c	str	x8, [sp, #0x48]
00000000004f3e90	add	x8, sp, #0x60
00000000004f3e94	str	x8, [sp, #0x68]
00000000004f3e98	adrp	x2, 1201 ; 0x9a4000
00000000004f3e9c	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000004f3ea0	add	x1, sp, #0x60
00000000004f3ea4	add	x3, sp, #0x68
00000000004f3ea8	add	x4, sp, #0x30
00000000004f3eac	bl	__ZNSt3__16__treeINS_12__value_typeIdNS_3mapIddNS_4lessIdEENS_9allocatorINS_4pairIKddEEEEEEEENS_19__map_value_compareIdSB_S4_Lb1EEENS5_ISB_EEE25__emplace_unique_key_argsIdJRKNS_21piecewise_construct_tENS_5tupleIJRS7_EEENSK_IJEEEEEENS6_INS_15__tree_iteratorISB_PNS_11__tree_nodeISB_PvEElEEbEERKT_DpOT0_
00000000004f3eb0	mov	x22, x0
00000000004f3eb4	add	x19, x0, #0x28
00000000004f3eb8	ldr	x20, [x21, #0x8]
00000000004f3ebc	add	x23, x21, #0x10
00000000004f3ec0	cmp	x20, x23
00000000004f3ec4	b.eq	0x4f3f18
00000000004f3ec8	ldr	d0, [x20, #0x38]
00000000004f3ecc	add	x0, sp, #0x68
00000000004f3ed0	bl	0x8896c4 ; symbol stub for: _modf
00000000004f3ed4	fcmp	d0, #0.0
00000000004f3ed8	b.ne	0x4f43cc
00000000004f3edc	ldr	x9, [x20, #0x8]
00000000004f3ee0	cbz	x9, 0x4f3ef4
00000000004f3ee4	mov	x8, x9
00000000004f3ee8	ldr	x9, [x9]
00000000004f3eec	cbnz	x9, 0x4f3ee4
00000000004f3ef0	b	0x4f3f08
00000000004f3ef4	ldr	x8, [x20, #0x10]
00000000004f3ef8	ldr	x9, [x8]
00000000004f3efc	cmp	x9, x20
00000000004f3f00	mov	x20, x8
00000000004f3f04	b.ne	0x4f3ef4
00000000004f3f08	mov	x20, x8
00000000004f3f0c	cmp	x8, x23
00000000004f3f10	b.ne	0x4f3ec8
00000000004f3f14	ldr	x20, [x21, #0x8]
00000000004f3f18	cmp	x20, x23
00000000004f3f1c	str	x22, [sp]
00000000004f3f20	b.eq	0x4f3f8c
00000000004f3f24	movi	d8, #0000000000000000
00000000004f3f28	ldr	d0, [x20, #0x38]
00000000004f3f2c	add	x0, sp, #0x68
00000000004f3f30	bl	0x8896c4 ; symbol stub for: _modf
00000000004f3f34	ldr	x9, [x20, #0x8]
00000000004f3f38	cbz	x9, 0x4f3f4c
00000000004f3f3c	mov	x8, x9
00000000004f3f40	ldr	x9, [x9]
00000000004f3f44	cbnz	x9, 0x4f3f3c
00000000004f3f48	b	0x4f3f60
00000000004f3f4c	ldr	x8, [x20, #0x10]
00000000004f3f50	ldr	x9, [x8]
00000000004f3f54	cmp	x9, x20
00000000004f3f58	mov	x20, x8
00000000004f3f5c	b.ne	0x4f3f4c
00000000004f3f60	ldr	d0, [sp, #0x68]
00000000004f3f64	fadd	d8, d8, d0
00000000004f3f68	mov	x20, x8
00000000004f3f6c	cmp	x8, x23
00000000004f3f70	b.ne	0x4f3f28
00000000004f3f74	fcvtzs	w8, d8
00000000004f3f78	cmp	w8, #0x3e8
00000000004f3f7c	b.le	0x4f3f98
00000000004f3f80	adrp	x8, 1128 ; 0x95b000
00000000004f3f84	ldr	d8, [x8, #0xbc8]
00000000004f3f88	b	0x4f3fc0
00000000004f3f8c	adrp	x8, 1127 ; 0x95a000
00000000004f3f90	ldr	d8, [x8, #0x688]
00000000004f3f94	b	0x4f3fc0
00000000004f3f98	cmp	w8, #0x1f4
00000000004f3f9c	b.le	0x4f3fac
00000000004f3fa0	adrp	x8, 1132 ; 0x95f000
00000000004f3fa4	ldr	d8, [x8, #0x3e0]
00000000004f3fa8	b	0x4f3fc0
00000000004f3fac	cmp	w8, #0x64
00000000004f3fb0	cset	w8, gt
00000000004f3fb4	adrp	x9, 1140 ; 0x967000
00000000004f3fb8	add	x9, x9, #0xd50
00000000004f3fbc	ldr	d8, [x9, w8, uxtw #3]
00000000004f3fc0	ldr	x27, [x21, #0x8]
00000000004f3fc4	cmp	x27, x23
00000000004f3fc8	b.eq	0x4f4314
00000000004f3fcc	add	x8, sp, #0x30
00000000004f3fd0	add	x25, x8, #0x8
00000000004f3fd4	add	x8, sp, #0x68
00000000004f3fd8	add	x26, x8, #0x8
00000000004f3fdc	add	x21, x8, #0x28
00000000004f3fe0	ldr	x8, [sp]
00000000004f3fe4	add	x28, x8, #0x30
00000000004f3fe8	sub	x20, x29, #0x88
00000000004f3fec	adrp	x22, 1201 ; 0x9a4000
00000000004f3ff0	ldr	x22, [x22, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000004f3ff4	fmov	d9, #0.50000000
00000000004f3ff8	stp	x23, x21, [sp, #0x8]
00000000004f3ffc	ldr	x8, [x27, #0x28]
00000000004f4000	stp	xzr, xzr, [x25]
00000000004f4004	str	x25, [sp, #0x30]
00000000004f4008	ldp	x23, x24, [x8, #0x18]
00000000004f400c	cmp	x23, x24
00000000004f4010	b.eq	0x4f40ac
00000000004f4014	ldr	w8, [x27, #0x34]
00000000004f4018	cbz	w8, 0x4f4038
00000000004f401c	ldr	d0, [x23]
00000000004f4020	scvtf	d1, w8
00000000004f4024	fabd	d1, d0, d1
00000000004f4028	fmov	d0, #1.00000000
00000000004f402c	fcmp	d1, d9
00000000004f4030	b.le	0x4f4050
00000000004f4034	b	0x4f40a4
00000000004f4038	ldr	d0, [x23, #0x10]
00000000004f403c	mov	x8, #0x4059000000000000
00000000004f4040	fmov	d1, x8
00000000004f4044	fdiv	d0, d0, d1
00000000004f4048	fcmp	d0, d8
00000000004f404c	b.le	0x4f40a4
00000000004f4050	str	d0, [sp, #0x68]
00000000004f4054	ldp	q0, q1, [x23]
00000000004f4058	stp	q0, q1, [x26]
00000000004f405c	ldrsb	w8, [x23, #0x37]
00000000004f4060	tbnz	w8, #0x1f, 0x4f407c
00000000004f4064	add	x8, x23, #0x20
00000000004f4068	ldr	q0, [x8]
00000000004f406c	ldr	x8, [x8, #0x10]
00000000004f4070	str	x8, [x21, #0x10]
00000000004f4074	str	q0, [x21]
00000000004f4078	b	0x4f4088
00000000004f407c	ldp	x1, x2, [x23, #0x20]
00000000004f4080	mov	x0, x21
00000000004f4084	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000004f4088	add	x0, sp, #0x30
00000000004f408c	add	x1, sp, #0x68
00000000004f4090	bl	__ZNSt3__16__treeINS_12__value_typeIdN2cs9csIsotopeEEENS_19__map_value_compareIdS4_NS_7greaterIdEELb1EEENS_9allocatorIS4_EEE15__emplace_multiIJNS_4pairIdS3_EEEEENS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEDpOT_
00000000004f4094	ldrsb	w8, [sp, #0xa7]
00000000004f4098	tbz	w8, #0x1f, 0x4f40a4
00000000004f409c	ldr	x0, [sp, #0x90]
00000000004f40a0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004f40a4	add	x23, x23, #0x38
00000000004f40a8	b	0x4f400c
00000000004f40ac	ldr	d0, [x27, #0x38]
00000000004f40b0	fcvtzs	w21, d0
00000000004f40b4	cmp	w21, #0x3e8
00000000004f40b8	mov	w8, #0x3e8
00000000004f40bc	csel	w23, w21, w8, lt
00000000004f40c0	sub	w8, w21, w23
00000000004f40c4	str	w8, [sp, #0x2c]
00000000004f40c8	add	x0, sp, #0x48
00000000004f40cc	add	x2, sp, #0x30
00000000004f40d0	add	x3, sp, #0x2c
00000000004f40d4	mov	x1, x19
00000000004f40d8	bl	__ZN2cs12_GLOBAL__N_125ProcessByExpectationValueERNSt3__13mapIddNS1_4lessIdEENS1_9allocatorINS1_4pairIKddEEEEEESB_RKNS1_8multimapIdNS_9csIsotopeENS1_7greaterIdEENS5_INS6_IS7_SD_EEEEEERKi
00000000004f40dc	cmp	w21, #0x1
00000000004f40e0	b.lt	0x4f42a0
00000000004f40e4	mov	w24, #0x0
00000000004f40e8	cmp	w23, #0x1
00000000004f40ec	str	w23, [sp, #0x1c]
00000000004f40f0	csinc	w8, w23, wzr, gt
00000000004f40f4	str	w8, [sp, #0x28]
00000000004f40f8	ldr	x8, [sp, #0x58]
00000000004f40fc	cbz	x8, 0x4f4208
00000000004f4100	add	x1, sp, #0x48
00000000004f4104	mov	x0, x19
00000000004f4108	bl	__ZNSt3__16__treeINS_12__value_typeIddEENS_19__map_value_compareIdS2_NS_4lessIdEELb1EEENS_9allocatorIS2_EEE4swapERS9_
00000000004f410c	ldr	x1, [sp, #0x50]
00000000004f4110	add	x0, sp, #0x48
00000000004f4114	bl	__ZNSt3__16__treeINS_12__value_typeIddEENS_19__map_value_compareIdS2_NS_4lessIdEELb1EEENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000004f4118	stp	xzr, xzr, [sp, #0x50]
00000000004f411c	ldr	x8, [sp, #0x20]
00000000004f4120	str	x8, [sp, #0x48]
00000000004f4124	ldr	x23, [sp, #0x30]
00000000004f4128	cmp	x23, x25
00000000004f412c	b.eq	0x4f428c
00000000004f4130	mov	w8, #0x0
00000000004f4134	ldr	x21, [x19]
00000000004f4138	cmp	x21, x28
00000000004f413c	b.eq	0x4f41c8
00000000004f4140	ldr	d0, [x23, #0x20]
00000000004f4144	ldr	d1, [x21, #0x28]
00000000004f4148	fmul	d10, d0, d1
00000000004f414c	fcmp	d10, d8
00000000004f4150	b.le	0x4f4190
00000000004f4154	ldr	d0, [x23, #0x28]
00000000004f4158	ldr	d1, [x21, #0x20]
00000000004f415c	fadd	d0, d0, d1
00000000004f4160	stur	d0, [x29, #-0x88]
00000000004f4164	str	x20, [sp, #0x68]
00000000004f4168	add	x0, sp, #0x48
00000000004f416c	sub	x1, x29, #0x88
00000000004f4170	add	x3, sp, #0x68
00000000004f4174	sub	x4, x29, #0x80
00000000004f4178	mov	x2, x22
00000000004f417c	bl	__ZNSt3__16__treeINS_12__value_typeIddEENS_19__map_value_compareIdS2_NS_4lessIdEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIdJRKNS_21piecewise_construct_tENS_5tupleIJRKdEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
00000000004f4180	ldr	d0, [x0, #0x28]
00000000004f4184	fadd	d0, d10, d0
00000000004f4188	str	d0, [x0, #0x28]
00000000004f418c	mov	w8, #0x1
00000000004f4190	ldr	x10, [x21, #0x8]
00000000004f4194	cbz	x10, 0x4f41a8
00000000004f4198	mov	x9, x10
00000000004f419c	ldr	x10, [x10]
00000000004f41a0	cbnz	x10, 0x4f4198
00000000004f41a4	b	0x4f41bc
00000000004f41a8	ldr	x9, [x21, #0x10]
00000000004f41ac	ldr	x10, [x9]
00000000004f41b0	cmp	x10, x21
00000000004f41b4	mov	x21, x9
00000000004f41b8	b.ne	0x4f41a8
00000000004f41bc	mov	x21, x9
00000000004f41c0	cmp	x9, x28
00000000004f41c4	b.ne	0x4f4140
00000000004f41c8	ldr	x10, [x23, #0x8]
00000000004f41cc	cbz	x10, 0x4f41e0
00000000004f41d0	mov	x9, x10
00000000004f41d4	ldr	x10, [x10]
00000000004f41d8	cbnz	x10, 0x4f41d0
00000000004f41dc	b	0x4f41f4
00000000004f41e0	ldr	x9, [x23, #0x10]
00000000004f41e4	ldr	x10, [x9]
; ... (truncated 157 instructions)
```

### `cs::csCompareTextStreams::Identical(cs::csCompareTextStreams::Output&)`

- **符号原名**：`__ZN2cs20csCompareTextStreams9IdenticalERNS0_6OutputE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：397 行

```asm
00000000003840b8	stp	x28, x27, [sp, #-0x60]!
00000000003840bc	stp	x26, x25, [sp, #0x10]
00000000003840c0	stp	x24, x23, [sp, #0x20]
00000000003840c4	stp	x22, x21, [sp, #0x30]
00000000003840c8	stp	x20, x19, [sp, #0x40]
00000000003840cc	stp	x29, x30, [sp, #0x50]
00000000003840d0	add	x29, sp, #0x50
00000000003840d4	sub	sp, sp, #0x210
00000000003840d8	mov	x19, x1
00000000003840dc	mov	x20, x0
00000000003840e0	mov	x23, x0
00000000003840e4	ldr	x8, [x23, #0x20]!
00000000003840e8	sub	x24, x23, #0x18
00000000003840ec	ldrb	w9, [x23, #0x17]
00000000003840f0	ldr	x10, [x23, #0x8]
00000000003840f4	ldursb	w11, [x23, #-0x1]
00000000003840f8	tbnz	w11, #0x1f, 0x384108
00000000003840fc	and	x21, x11, #0xff
0000000000384100	mov	x0, x24
0000000000384104	b	0x38410c
0000000000384108	ldp	x0, x21, [x20, #0x8]
000000000038410c	sxtb	w11, w9
0000000000384110	cmp	w11, #0x0
0000000000384114	csel	x22, x10, x9, lt
0000000000384118	csel	x1, x8, x23, lt
000000000038411c	cmp	x22, x21
0000000000384120	csel	x2, x22, x21, lo
0000000000384124	bl	0x88967c ; symbol stub for: _memcmp
0000000000384128	cmp	w0, #0x0
000000000038412c	ccmp	x22, x21, #0x0, eq
0000000000384130	b.eq	0x3841d8
0000000000384134	mov	x8, x19
0000000000384138	str	wzr, [x8, #0x30]!
000000000038413c	str	x8, [sp, #0x10]
0000000000384140	str	wzr, [x8, #0x4]!
0000000000384144	str	x8, [sp, #0x8]
0000000000384148	add	x22, sp, #0x130
000000000038414c	add	x0, sp, #0x130
0000000000384150	mov	x1, x24
0000000000384154	mov	x2, #0x0
0000000000384158	mov	w3, #0x2
000000000038415c	bl	__ZN2cs11csTokenizerC1ERKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEEPKcj
0000000000384160	add	x0, sp, #0x58
0000000000384164	mov	x1, x23
0000000000384168	mov	x2, #0x0
000000000038416c	mov	w3, #0x2
0000000000384170	bl	__ZN2cs11csTokenizerC1ERKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEEPKcj
0000000000384174	add	x23, x22, #0x50
0000000000384178	adrp	x1, 1429 ; 0x919000
000000000038417c	add	x1, x1, #0x28b ; literal pool for: "\015"
0000000000384180	mov	x0, x23
0000000000384184	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
0000000000384188	add	x8, sp, #0x58
000000000038418c	add	x24, x8, #0x50
0000000000384190	adrp	x1, 1429 ; 0x919000
0000000000384194	add	x1, x1, #0x28b ; literal pool for: "\015"
0000000000384198	mov	x0, x24
000000000038419c	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
00000000003841a0	ldr	x8, [x20]
00000000003841a4	ldrb	w8, [x8, #0x9]
00000000003841a8	cbz	w8, 0x3841e0
00000000003841ac	adrp	x1, 1427 ; 0x917000
00000000003841b0	add	x1, x1, #0x854 ; literal pool for: "\015\n"
00000000003841b4	mov	x0, x23
00000000003841b8	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
00000000003841bc	adrp	x1, 1427 ; 0x917000
00000000003841c0	add	x1, x1, #0x854 ; literal pool for: "\015\n"
00000000003841c4	mov	x0, x24
00000000003841c8	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
00000000003841cc	adrp	x23, 1443 ; 0x927000
00000000003841d0	add	x23, x23, #0xa32 ; literal pool for: "\n\015"
00000000003841d4	b	0x3841e8
00000000003841d8	mov	w19, #0x1
00000000003841dc	b	0x384644
00000000003841e0	adrp	x23, 1428 ; 0x918000
00000000003841e4	add	x23, x23, #0xff8 ; literal pool for: "\n"
00000000003841e8	add	x0, sp, #0x40
00000000003841ec	mov	x1, x23
00000000003841f0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003841f4	add	x0, sp, #0x130
00000000003841f8	add	x1, sp, #0x40
00000000003841fc	bl	__ZN2cs11csTokenizer13SetDelimitersERKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE
0000000000384200	ldrsb	w8, [sp, #0x57]
0000000000384204	tbz	w8, #0x1f, 0x384210
0000000000384208	ldr	x0, [sp, #0x40]
000000000038420c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000384210	add	x0, sp, #0x40
0000000000384214	mov	x1, x23
0000000000384218	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000038421c	add	x0, sp, #0x58
0000000000384220	add	x1, sp, #0x40
0000000000384224	bl	__ZN2cs11csTokenizer13SetDelimitersERKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE
0000000000384228	ldrsb	w8, [sp, #0x57]
000000000038422c	tbz	w8, #0x1f, 0x384238
0000000000384230	ldr	x0, [sp, #0x40]
0000000000384234	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000384238	add	x1, sp, #0x130
000000000038423c	mov	x0, x20
0000000000384240	mov	x2, x19
0000000000384244	ldr	x3, [sp, #0x10]
0000000000384248	bl	__ZN2cs20csCompareTextStreams13DraftNextLineERNS_11csTokenizerERNSt3__112basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEERi
000000000038424c	mov	x24, x0
0000000000384250	add	x2, x19, #0x18
0000000000384254	add	x1, sp, #0x58
0000000000384258	mov	x0, x20
000000000038425c	str	x2, [sp, #0x18]
0000000000384260	ldr	x3, [sp, #0x8]
0000000000384264	bl	__ZN2cs20csCompareTextStreams13DraftNextLineERNS_11csTokenizerERNSt3__112basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEERi
0000000000384268	mov	x25, x0
000000000038426c	add	x26, sp, #0x40
0000000000384270	add	x27, sp, #0x20
0000000000384274	tbz	w24, #0x0, 0x3845dc
0000000000384278	tbz	w25, #0x0, 0x3845dc
000000000038427c	ldrb	w8, [x19, #0x2f]
0000000000384280	sxtb	w28, w8
0000000000384284	ldp	x9, x10, [x19, #0x18]
0000000000384288	ldrb	w11, [x19, #0x17]
000000000038428c	sxtb	w22, w11
0000000000384290	ldp	x25, x24, [x19]
0000000000384294	cmp	w22, #0x0
0000000000384298	csel	x21, x24, x11, lt
000000000038429c	csel	x0, x25, x19, lt
00000000003842a0	cmp	w28, #0x0
00000000003842a4	csel	x23, x10, x8, lt
00000000003842a8	ldr	x8, [sp, #0x18]
00000000003842ac	csel	x1, x9, x8, lt
00000000003842b0	cmp	x23, x21
00000000003842b4	csel	x2, x23, x21, lo
00000000003842b8	bl	0x88967c ; symbol stub for: _memcmp
00000000003842bc	cmp	w0, #0x0
00000000003842c0	ccmp	x23, x21, #0x0, eq
00000000003842c4	b.eq	0x3845a8
00000000003842c8	ldr	x8, [x20]
00000000003842cc	ldrb	w9, [x8, #0xb]
00000000003842d0	cbnz	w9, 0x3842dc
00000000003842d4	ldrb	w8, [x8, #0xa]
00000000003842d8	cbz	w8, 0x384614
00000000003842dc	tbnz	w22, #0x1f, 0x38430c
00000000003842e0	ldr	q0, [x19]
00000000003842e4	str	q0, [sp, #0x40]
00000000003842e8	ldr	x8, [x19, #0x10]
00000000003842ec	str	x8, [sp, #0x50]
00000000003842f0	tbnz	w28, #0x7, 0x384324
00000000003842f4	ldr	x8, [sp, #0x18]
00000000003842f8	ldr	q0, [x8]
00000000003842fc	str	q0, [sp, #0x20]
0000000000384300	ldr	x8, [x8, #0x10]
0000000000384304	str	x8, [sp, #0x30]
0000000000384308	b	0x384330
000000000038430c	add	x0, sp, #0x40
0000000000384310	mov	x1, x25
0000000000384314	mov	x2, x24
0000000000384318	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
000000000038431c	ldrb	w28, [x19, #0x2f]
0000000000384320	tbz	w28, #0x7, 0x3842f4
0000000000384324	ldp	x1, x2, [x19, #0x18]
0000000000384328	add	x0, sp, #0x20
000000000038432c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
0000000000384330	ldr	x8, [x20]
0000000000384334	ldrb	w9, [x8, #0xa]
0000000000384338	cbz	w9, 0x384490
000000000038433c	ldrsb	w10, [sp, #0x57]
0000000000384340	and	x8, x10, #0xff
0000000000384344	ldp	x9, x11, [sp, #0x40]
0000000000384348	cmp	w10, #0x0
000000000038434c	csel	x11, x11, x8, lt
0000000000384350	cbz	x11, 0x3843c0
0000000000384354	lsr	w10, w10, #31
0000000000384358	csel	x12, x9, x26, lt
000000000038435c	add	x24, x12, x11
0000000000384360	sub	x25, x24, #0x1
0000000000384364	ldrb	w11, [x24, #-0x1]!
0000000000384368	sub	w12, w11, #0x9
000000000038436c	cmp	w12, #0x5
0000000000384370	b.hs	0x3843b4
0000000000384374	tst	w10, #0x1
0000000000384378	csel	x8, x9, x26, ne
000000000038437c	sub	x1, x25, x8
0000000000384380	add	x0, sp, #0x40
0000000000384384	mov	w2, #0x1
0000000000384388	bl	0x888cc8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE5eraseEmm
000000000038438c	ldrb	w8, [sp, #0x57]
0000000000384390	ldr	x9, [sp, #0x40]
0000000000384394	sxtb	w10, w8
0000000000384398	cmp	w10, #0x0
000000000038439c	cset	w10, lt
00000000003843a0	csel	x11, x9, x26, lt
00000000003843a4	sub	x25, x25, #0x1
00000000003843a8	cmp	x24, x11
00000000003843ac	b.ne	0x384364
00000000003843b0	b	0x3843c0
00000000003843b4	cmp	w11, #0x20
00000000003843b8	b.eq	0x384374
00000000003843bc	b	0x384394
00000000003843c0	ldrsb	w10, [sp, #0x37]
00000000003843c4	and	x25, x10, #0xff
00000000003843c8	cmp	w10, #0x0
00000000003843cc	cset	w11, lt
00000000003843d0	ldp	x10, x12, [sp, #0x20]
00000000003843d4	csel	x1, x10, x27, lt
00000000003843d8	csel	x12, x12, x25, lt
00000000003843dc	cbz	x12, 0x38445c
00000000003843e0	add	x24, x1, x12
00000000003843e4	sub	x28, x24, #0x1
00000000003843e8	ldrb	w8, [x24, #-0x1]!
00000000003843ec	sub	w9, w8, #0x9
00000000003843f0	cmp	w9, #0x5
00000000003843f4	b.hs	0x384438
00000000003843f8	tst	w11, #0x1
00000000003843fc	csel	x8, x10, x27, ne
0000000000384400	sub	x1, x28, x8
0000000000384404	add	x0, sp, #0x20
0000000000384408	mov	w2, #0x1
000000000038440c	bl	0x888cc8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE5eraseEmm
0000000000384410	ldrb	w25, [sp, #0x37]
0000000000384414	ldr	x10, [sp, #0x20]
0000000000384418	sxtb	w12, w25
000000000038441c	cmp	w12, #0x0
0000000000384420	cset	w11, lt
0000000000384424	csel	x1, x10, x27, lt
0000000000384428	sub	x28, x28, #0x1
000000000038442c	cmp	x24, x1
0000000000384430	b.ne	0x3843e8
0000000000384434	b	0x384444
0000000000384438	cmp	w8, #0x20
000000000038443c	b.eq	0x3843f8
0000000000384440	b	0x384418
0000000000384444	ldr	x10, [sp, #0x28]
0000000000384448	ldrb	w8, [sp, #0x57]
000000000038444c	ldr	x9, [sp, #0x40]
0000000000384450	cmp	w12, #0x0
0000000000384454	csel	x24, x10, x25, lt
0000000000384458	b	0x384460
000000000038445c	mov	x24, #0x0
0000000000384460	sxtb	w10, w8
0000000000384464	ldr	x11, [sp, #0x48]
0000000000384468	cmp	w10, #0x0
000000000038446c	csel	x22, x11, x8, lt
0000000000384470	csel	x0, x9, x26, lt
0000000000384474	cmp	x24, x22
0000000000384478	csel	x2, x24, x22, lo
000000000038447c	bl	0x88967c ; symbol stub for: _memcmp
0000000000384480	cbnz	w0, 0x38448c
0000000000384484	cmp	x24, x22
0000000000384488	b.eq	0x384584
000000000038448c	ldr	x8, [x20]
0000000000384490	ldrb	w8, [x8, #0xb]
0000000000384494	cbz	w8, 0x384540
0000000000384498	ldrsb	w11, [sp, #0x57]
000000000038449c	and	x8, x11, #0xff
; ... (truncated 147 instructions)
```

### `cs::FindAlignmentTransform(std::__1::vector<cs::PointTemplate3D<double>, std::__1::allocator<cs::PointTemplate3D<double>>> const&, std::__1::vector<cs::PointTemplate3D<double>, std::__1::allocator<cs::PointTemplate3D<double>>> const&, cs::MatrixTemplate3D<double>&)`

- **符号原名**：`__ZN2cs22FindAlignmentTransformERKNSt3__16vectorINS_15PointTemplate3DIdEENS0_9allocatorIS3_EEEES8_RNS_16MatrixTemplate3DIdEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：393 行

```asm
0000000000636754	stp	x28, x27, [sp, #-0x30]!
0000000000636758	stp	x20, x19, [sp, #0x10]
000000000063675c	stp	x29, x30, [sp, #0x20]
0000000000636760	add	x29, sp, #0x20
0000000000636764	sub	sp, sp, #0x370
0000000000636768	mov	x19, x2
000000000063676c	mov	x9, #0x0
0000000000636770	sub	x10, x29, #0xa8
0000000000636774	add	x11, sp, #0x150
0000000000636778	adrp	x8, 905 ; 0x9bf000
000000000063677c	add	x8, x8, #0x638
0000000000636780	add	x12, x8, #0x10
0000000000636784	stur	x12, [x29, #-0xa8]
0000000000636788	sub	x12, x29, #0xa8
000000000063678c	mov	x13, #0x3ff0000000000000
0000000000636790	cmp	x9, #0x2
0000000000636794	b.hi	0x6367bc
0000000000636798	mov	w14, #0x28
000000000063679c	mov	w15, #0x2
00000000006367a0	str	xzr, [x12, x14]
00000000006367a4	str	xzr, [x12, x15, lsl #3]
00000000006367a8	add	x15, x15, #0x1
00000000006367ac	add	x16, x9, x15
00000000006367b0	add	x14, x14, #0x20
00000000006367b4	cmp	x16, #0x5
00000000006367b8	b.ne	0x6367a0
00000000006367bc	add	x14, x10, x9, lsl #5
00000000006367c0	add	x14, x14, x9, lsl #3
00000000006367c4	add	x15, x9, #0x1
00000000006367c8	str	x13, [x14, #0x8]
00000000006367cc	add	x12, x12, #0x28
00000000006367d0	mov	x9, x15
00000000006367d4	cmp	x15, #0x4
00000000006367d8	b.ne	0x636790
00000000006367dc	mov	x12, #0x0
00000000006367e0	add	x9, x8, #0x10
00000000006367e4	str	x9, [sp, #0x260]
00000000006367e8	add	x9, sp, #0x260
00000000006367ec	mov	x13, #0x3ff0000000000000
00000000006367f0	add	x14, sp, #0x260
00000000006367f4	cmp	x12, #0x2
00000000006367f8	b.hi	0x636820
00000000006367fc	mov	w15, #0x28
0000000000636800	mov	w16, #0x2
0000000000636804	str	xzr, [x14, x15]
0000000000636808	str	xzr, [x14, x16, lsl #3]
000000000063680c	add	x16, x16, #0x1
0000000000636810	add	x17, x12, x16
0000000000636814	add	x15, x15, #0x20
0000000000636818	cmp	x17, #0x5
000000000063681c	b.ne	0x636804
0000000000636820	add	x15, x9, x12, lsl #5
0000000000636824	add	x15, x15, x12, lsl #3
0000000000636828	add	x16, x12, #0x1
000000000063682c	str	x13, [x15, #0x8]
0000000000636830	add	x14, x14, #0x28
0000000000636834	mov	x12, x16
0000000000636838	cmp	x16, #0x4
000000000063683c	b.ne	0x6367f4
0000000000636840	mov	x12, #0x0
0000000000636844	add	x9, x8, #0x10
0000000000636848	str	x9, [sp, #0x1d8]
000000000063684c	add	x9, sp, #0x1d8
0000000000636850	mov	x13, #0x3ff0000000000000
0000000000636854	add	x14, sp, #0x1d8
0000000000636858	cmp	x12, #0x2
000000000063685c	b.hi	0x636884
0000000000636860	mov	w15, #0x28
0000000000636864	mov	w16, #0x2
0000000000636868	str	xzr, [x14, x15]
000000000063686c	str	xzr, [x14, x16, lsl #3]
0000000000636870	add	x16, x16, #0x1
0000000000636874	add	x17, x12, x16
0000000000636878	add	x15, x15, #0x20
000000000063687c	cmp	x17, #0x5
0000000000636880	b.ne	0x636868
0000000000636884	add	x15, x9, x12, lsl #5
0000000000636888	add	x15, x15, x12, lsl #3
000000000063688c	add	x16, x12, #0x1
0000000000636890	str	x13, [x15, #0x8]
0000000000636894	add	x14, x14, #0x28
0000000000636898	mov	x12, x16
000000000063689c	cmp	x16, #0x4
00000000006368a0	b.ne	0x636858
00000000006368a4	mov	x12, #0x0
00000000006368a8	add	x9, x8, #0x10
00000000006368ac	str	x9, [sp, #0x150]
00000000006368b0	add	x9, sp, #0x150
00000000006368b4	mov	x13, #0x3ff0000000000000
00000000006368b8	add	x14, sp, #0x150
00000000006368bc	cmp	x12, #0x2
00000000006368c0	b.hi	0x6368e8
00000000006368c4	mov	w15, #0x28
00000000006368c8	mov	w16, #0x2
00000000006368cc	str	xzr, [x14, x15]
00000000006368d0	str	xzr, [x14, x16, lsl #3]
00000000006368d4	add	x16, x16, #0x1
00000000006368d8	add	x17, x12, x16
00000000006368dc	add	x15, x15, #0x20
00000000006368e0	cmp	x17, #0x5
00000000006368e4	b.ne	0x6368cc
00000000006368e8	add	x15, x9, x12, lsl #5
00000000006368ec	add	x15, x15, x12, lsl #3
00000000006368f0	add	x16, x12, #0x1
00000000006368f4	str	x13, [x15, #0x8]
00000000006368f8	add	x14, x14, #0x28
00000000006368fc	mov	x12, x16
0000000000636900	cmp	x16, #0x4
0000000000636904	b.ne	0x6368bc
0000000000636908	ldp	x9, x12, [x1]
000000000063690c	ldr	d0, [x9, #0x10]
0000000000636910	ldr	q1, [x9]
0000000000636914	ldur	q2, [x10, #0x68]
0000000000636918	fsub.2d	v1, v2, v1
000000000063691c	stur	q1, [x10, #0x68]
0000000000636920	ldur	d1, [x29, #-0x30]
0000000000636924	fsub	d0, d1, d0
0000000000636928	stur	d0, [x29, #-0x30]
000000000063692c	ldr	x10, [x0]
0000000000636930	ldr	d0, [x10, #0x10]
0000000000636934	ldr	q1, [x10]
0000000000636938	ldur	q2, [x11, #0x68]
000000000063693c	fadd.2d	v1, v1, v2
0000000000636940	stur	q1, [x11, #0x68]
0000000000636944	ldr	d1, [sp, #0x1c8]
0000000000636948	fadd	d0, d0, d1
000000000063694c	str	d0, [sp, #0x1c8]
0000000000636950	sub	x11, x12, x9
0000000000636954	asr	x11, x11, #3
0000000000636958	mov	x12, #-0x5555555555555556
000000000063695c	movk	x12, #0xaaab
0000000000636960	mul	x12, x11, x12
0000000000636964	subs	x11, x12, #0x2
0000000000636968	b.lo	0x636d1c
000000000063696c	ldr	d0, [x9, #0x28]
0000000000636970	ldr	d1, [x9, #0x10]
0000000000636974	fsub	d4, d0, d1
0000000000636978	ldur	q0, [x9, #0x18]
000000000063697c	ldr	q1, [x9]
0000000000636980	fsub.2d	v6, v0, v1
0000000000636984	str	q6, [sp, #0x130]
0000000000636988	str	d4, [sp, #0x140]
000000000063698c	mov	d5, v6[1]
0000000000636990	fmul.d	d0, d5, v6[1]
0000000000636994	fmla.d	d0, d6, v6[0]
0000000000636998	fmadd	d0, d4, d4, d0
000000000063699c	fsqrt	d0, d0
00000000006369a0	adrp	x13, 804 ; 0x95a000
00000000006369a4	ldr	d3, [x13, #0x688]
00000000006369a8	fcmp	d0, d3
00000000006369ac	b.le	0x6369c4
00000000006369b0	fdiv	d6, d6, d0
00000000006369b4	fdiv	d5, d5, d0
00000000006369b8	stp	d6, d5, [sp, #0x130]
00000000006369bc	fdiv	d4, d4, d0
00000000006369c0	str	d4, [sp, #0x140]
00000000006369c4	ldr	d0, [x10, #0x28]
00000000006369c8	ldr	d1, [x10, #0x10]
00000000006369cc	fsub	d0, d0, d1
00000000006369d0	ldur	q1, [x10, #0x18]
00000000006369d4	ldr	q2, [x10]
00000000006369d8	fsub.2d	v1, v1, v2
00000000006369dc	str	q1, [sp, #0x110]
00000000006369e0	str	d0, [sp, #0x120]
00000000006369e4	mov	d2, v1[1]
00000000006369e8	fmul.d	d7, d2, v1[1]
00000000006369ec	fmla.d	d7, d1, v1[0]
00000000006369f0	fmadd	d7, d0, d0, d7
00000000006369f4	fsqrt	d7, d7
00000000006369f8	fcmp	d7, d3
00000000006369fc	b.le	0x636a14
0000000000636a00	fdiv	d1, d1, d7
0000000000636a04	fdiv	d2, d2, d7
0000000000636a08	stp	d1, d2, [sp, #0x110]
0000000000636a0c	fdiv	d0, d0, d7
0000000000636a10	str	d0, [sp, #0x120]
0000000000636a14	cmp	x12, #0x3
0000000000636a18	b.lo	0x636cd0
0000000000636a1c	mov	w13, #0x0
0000000000636a20	ldp	d18, d19, [x9]
0000000000636a24	ldr	d20, [x9, #0x10]
0000000000636a28	movi	d23, #0000000000000000
0000000000636a2c	mov	x12, #0x7fefffffffffffff
0000000000636a30	fmov	d26, x12
0000000000636a34	adrp	x12, 805 ; 0x95b000
0000000000636a38	ldr	d21, [x12, #0xbc8]
0000000000636a3c	mov	w12, #0x30
0000000000636a40	fmov	d22, #1.00000000
0000000000636a44	movi	d24, #0000000000000000
0000000000636a48	movi	d25, #0000000000000000
0000000000636a4c	movi	d7, #0000000000000000
0000000000636a50	movi	d16, #0000000000000000
0000000000636a54	movi	d17, #0000000000000000
0000000000636a58	add	x14, x9, x12
0000000000636a5c	ldp	d27, d28, [x14]
0000000000636a60	fsub	d27, d27, d18
0000000000636a64	fsub	d28, d28, d19
0000000000636a68	ldr	d29, [x14, #0x10]
0000000000636a6c	fsub	d29, d29, d20
0000000000636a70	fmul	d30, d28, d28
0000000000636a74	fmadd	d30, d27, d27, d30
0000000000636a78	fmadd	d30, d29, d29, d30
0000000000636a7c	fsqrt	d30, d30
0000000000636a80	fcmp	d30, d3
0000000000636a84	b.le	0x636a94
0000000000636a88	fdiv	d27, d27, d30
0000000000636a8c	fdiv	d28, d28, d30
0000000000636a90	fdiv	d29, d29, d30
0000000000636a94	fmul	d30, d28, d5
0000000000636a98	fmadd	d30, d27, d6, d30
0000000000636a9c	fmadd	d30, d29, d4, d30
0000000000636aa0	fabs	d30, d30
0000000000636aa4	fcmp	d30, d26
0000000000636aa8	b.pl	0x636b28
0000000000636aac	fsub	d31, d22, d30
0000000000636ab0	fcmp	d31, d21
0000000000636ab4	b.le	0x636b28
0000000000636ab8	add	x13, x10, x12
0000000000636abc	ldp	d7, d16, [x13]
0000000000636ac0	ldp	d17, d23, [x10]
0000000000636ac4	fsub	d7, d7, d17
0000000000636ac8	fsub	d16, d16, d23
0000000000636acc	ldr	d17, [x13, #0x10]
0000000000636ad0	ldr	d23, [x10, #0x10]
0000000000636ad4	fsub	d17, d17, d23
0000000000636ad8	fmul	d23, d16, d16
0000000000636adc	fmadd	d23, d7, d7, d23
0000000000636ae0	fmadd	d23, d17, d17, d23
0000000000636ae4	fsqrt	d31, d23
0000000000636ae8	fcmp	d31, d3
0000000000636aec	b.le	0x636b14
0000000000636af0	fdiv	d7, d7, d31
0000000000636af4	fdiv	d16, d16, d31
0000000000636af8	mov	w13, #0x1
0000000000636afc	fmov	d25, d29
0000000000636b00	fmov	d24, d28
0000000000636b04	fmov	d23, d27
0000000000636b08	fmov	d26, d30
0000000000636b0c	fdiv	d17, d17, d31
0000000000636b10	b	0x636b28
0000000000636b14	mov	w13, #0x1
0000000000636b18	fmov	d25, d29
0000000000636b1c	fmov	d24, d28
0000000000636b20	fmov	d23, d27
0000000000636b24	fmov	d26, d30
0000000000636b28	add	x12, x12, #0x18
0000000000636b2c	subs	x11, x11, #0x1
0000000000636b30	b.ne	0x636a58
0000000000636b34	tbz	w13, #0x0, 0x636cd0
0000000000636b38	fneg	d21, d4
; ... (truncated 143 instructions)
```

### `cs::Aligner::ComputeAlignment()`

- **符号原名**：`__ZN2cs7Aligner16ComputeAlignmentEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：382 行

```asm
0000000000049e74	stp	d11, d10, [sp, #-0x80]!
0000000000049e78	stp	d9, d8, [sp, #0x10]
0000000000049e7c	stp	x28, x27, [sp, #0x20]
0000000000049e80	stp	x26, x25, [sp, #0x30]
0000000000049e84	stp	x24, x23, [sp, #0x40]
0000000000049e88	stp	x22, x21, [sp, #0x50]
0000000000049e8c	stp	x20, x19, [sp, #0x60]
0000000000049e90	stp	x29, x30, [sp, #0x70]
0000000000049e94	add	x29, sp, #0x70
0000000000049e98	sub	sp, sp, #0x180
0000000000049e9c	adrp	x8, 2395 ; 0x9a4000
0000000000049ea0	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
0000000000049ea4	ldr	x8, [x8]
0000000000049ea8	stur	x8, [x29, #-0x78]
0000000000049eac	ldr	d0, [x0]
0000000000049eb0	fcmp	d0, #0.0
0000000000049eb4	b.eq	0x4a424
0000000000049eb8	ldp	d6, d7, [x0, #0x8]
0000000000049ebc	ldp	d2, d1, [x0, #0x70]
0000000000049ec0	ldp	d16, d17, [x0, #0x18]
0000000000049ec4	ldr	q4, [x0, #0x50]
0000000000049ec8	ldp	d5, d3, [x0, #0x60]
0000000000049ecc	fmul.d	d18, d3, v4[0]
0000000000049ed0	fdiv	d18, d18, d0
0000000000049ed4	fsub	d6, d6, d18
0000000000049ed8	fmul.d	d18, d2, v4[0]
0000000000049edc	fdiv	d18, d18, d0
0000000000049ee0	fsub	d7, d7, d18
0000000000049ee4	fmul.d	d18, d1, v4[0]
0000000000049ee8	fdiv	d18, d18, d0
0000000000049eec	fsub	d16, d16, d18
0000000000049ef0	mov	d18, v4[1]
0000000000049ef4	fmul.d	d19, d3, v4[1]
0000000000049ef8	fdiv	d19, d19, d0
0000000000049efc	fsub	d17, d17, d19
0000000000049f00	fmul.d	d19, d2, v4[1]
0000000000049f04	fdiv	d19, d19, d0
0000000000049f08	ldp	d20, d21, [x0, #0x28]
0000000000049f0c	fsub	d19, d20, d19
0000000000049f10	fmul.d	d20, d1, v4[1]
0000000000049f14	fdiv	d20, d20, d0
0000000000049f18	fsub	d20, d21, d20
0000000000049f1c	fmul	d21, d3, d5
0000000000049f20	fdiv	d21, d21, d0
0000000000049f24	ldp	d22, d23, [x0, #0x38]
0000000000049f28	fsub	d21, d22, d21
0000000000049f2c	fmul	d22, d2, d5
0000000000049f30	fdiv	d22, d22, d0
0000000000049f34	fsub	d22, d23, d22
0000000000049f38	ldr	d23, [x0, #0x48]
0000000000049f3c	fmul	d24, d1, d5
0000000000049f40	fdiv	d24, d24, d0
0000000000049f44	fsub	d23, d23, d24
0000000000049f48	ldr	d24, [x0, #0x80]
0000000000049f4c	fmul.2d	v25, v4, v4
0000000000049f50	fmul.d	d18, d18, v4[1]
0000000000049f54	fadd	d18, d25, d18
0000000000049f58	fmul	d25, d5, d5
0000000000049f5c	fadd	d18, d18, d25
0000000000049f60	fmul	d25, d3, d3
0000000000049f64	fadd	d18, d25, d18
0000000000049f68	fmul	d25, d2, d2
0000000000049f6c	fadd	d18, d25, d18
0000000000049f70	fmul	d25, d1, d1
0000000000049f74	fadd	d18, d25, d18
0000000000049f78	fdiv	d18, d18, d0
0000000000049f7c	fsub	d18, d24, d18
0000000000049f80	fadd	d24, d6, d19
0000000000049f84	fadd	d25, d24, d23
0000000000049f88	fmov	d26, #-2.00000000
0000000000049f8c	fmadd	d25, d25, d26, d18
0000000000049f90	fsub	d27, d19, d6
0000000000049f94	fadd	d27, d27, d23
0000000000049f98	fmov	d28, #2.00000000
0000000000049f9c	fmadd	d27, d27, d28, d18
0000000000049fa0	fsub	d6, d6, d19
0000000000049fa4	fadd	d6, d6, d23
0000000000049fa8	fmadd	d6, d6, d28, d18
0000000000049fac	movi.2d	v19, #0000000000000000
0000000000049fb0	stp	q19, q19, [sp, #0xd0]
0000000000049fb4	stp	q19, q19, [sp, #0xb0]
0000000000049fb8	fsub	d23, d24, d23
0000000000049fbc	fsub	d24, d17, d7
0000000000049fc0	fadd	d7, d7, d17
0000000000049fc4	fsub	d17, d16, d21
0000000000049fc8	fadd	d16, d16, d21
0000000000049fcc	fsub	d21, d22, d20
0000000000049fd0	fmul	d21, d21, d26
0000000000049fd4	fmul	d17, d17, d26
0000000000049fd8	fmul	d24, d24, d26
0000000000049fdc	fmul	d7, d7, d26
0000000000049fe0	fmul	d16, d16, d26
0000000000049fe4	fadd	d20, d20, d22
0000000000049fe8	fmul	d20, d20, d26
0000000000049fec	stp	q19, q19, [sp, #0x90]
0000000000049ff0	stp	q19, q19, [sp, #0x70]
0000000000049ff4	stp	q19, q19, [sp, #0x50]
0000000000049ff8	stp	d25, d21, [sp, #0xf8]
0000000000049ffc	stp	d17, d24, [sp, #0x108]
000000000004a000	stp	d21, d27, [sp, #0x118]
000000000004a004	stp	d7, d16, [sp, #0x128]
000000000004a008	stp	d17, d7, [sp, #0x138]
000000000004a00c	stp	d6, d20, [sp, #0x148]
000000000004a010	fmadd	d6, d23, d28, d18
000000000004a014	stp	d24, d16, [sp, #0x158]
000000000004a018	add	x8, sp, #0x70
000000000004a01c	mov	w14, #0x3
000000000004a020	stp	d20, d6, [sp, #0x168]
000000000004a024	mov	x9, #0x3ff0000000000000
000000000004a028	add	x10, sp, #0xf8
000000000004a02c	add	x11, sp, #0x50
000000000004a030	add	x12, sp, #0x70
000000000004a034	mov	x13, x14
000000000004a038	mov	w14, #0x78
000000000004a03c	str	xzr, [x12, x14]
000000000004a040	sub	x14, x14, #0x20
000000000004a044	cmn	x14, #0x8
000000000004a048	b.ne	0x4a03c
000000000004a04c	add	x14, x8, x13, lsl #5
000000000004a050	str	x9, [x14, x13, lsl #3]
000000000004a054	add	x14, x10, x13, lsl #5
000000000004a058	ldr	d6, [x14, x13, lsl #3]
000000000004a05c	str	d6, [x11, x13, lsl #3]
000000000004a060	sub	x14, x13, #0x1
000000000004a064	sub	x12, x12, #0x8
000000000004a068	cbnz	x13, 0x4a034
000000000004a06c	add	x8, sp, #0xf8
000000000004a070	add	x9, x8, #0x18
000000000004a074	add	x10, x8, #0x78
000000000004a078	add	x11, x8, #0x80
000000000004a07c	add	x12, x8, #0x20
000000000004a080	add	x14, sp, #0x70
000000000004a084	add	x13, x14, #0x78
000000000004a088	adrp	x15, 2318 ; 0x958000
000000000004a08c	ldr	d6, [x15, #0x9d0]
000000000004a090	add	x14, x14, #0x60
000000000004a094	fmov	d7, #0.50000000
000000000004a098	mov	w15, #0x1
000000000004a09c	fmov	d16, #1.00000000
000000000004a0a0	add	x16, sp, #0x50
000000000004a0a4	movi	d17, #0000000000000000
000000000004a0a8	mov	w17, #0x4
000000000004a0ac	movi	d18, #0000000000000000
000000000004a0b0	mov	w1, #0x3
000000000004a0b4	mov	x2, x17
000000000004a0b8	sub	w3, w2, #0x2
000000000004a0bc	add	x3, x8, x3, lsl #5
000000000004a0c0	ldr	d19, [x3, x1, lsl #3]
000000000004a0c4	fabs	d19, d19
000000000004a0c8	fadd	d17, d17, d19
000000000004a0cc	sub	x2, x2, #0x1
000000000004a0d0	cmp	x2, #0x1
000000000004a0d4	b.gt	0x4a0b8
000000000004a0d8	ldr	d19, [x16, x1, lsl #3]
000000000004a0dc	fabs	d19, d19
000000000004a0e0	fadd	d18, d18, d19
000000000004a0e4	sub	x17, x17, #0x1
000000000004a0e8	sub	x1, x1, #0x1
000000000004a0ec	cbnz	x1, 0x4a0b4
000000000004a0f0	ldr	d19, [sp, #0x50]
000000000004a0f4	fabs	d19, d19
000000000004a0f8	fadd	d18, d18, d19
000000000004a0fc	fmul	d18, d18, d6
000000000004a100	fcmp	d17, d18
000000000004a104	b.mi	0x4a324
000000000004a108	mov	x17, #0x0
000000000004a10c	mov	x1, x13
000000000004a110	mov	x2, x11
000000000004a114	mov	x3, x10
000000000004a118	mov	x4, x9
000000000004a11c	mov	w19, #0x2
000000000004a120	mov	w5, #0x3
000000000004a124	mov	x6, #0x0
000000000004a128	mov	x7, x5
000000000004a12c	mov	x5, x19
000000000004a130	mov	x19, x4
000000000004a134	mov	x20, x3
000000000004a138	mov	x21, x5
000000000004a13c	and	x22, x21, #0xffffffff
000000000004a140	add	x23, x8, x22, lsl #5
000000000004a144	add	x23, x23, x7, lsl #3
000000000004a148	ldr	d17, [x23]
000000000004a14c	fcmp	d17, #0.0
000000000004a150	b.eq	0x4a2e0
000000000004a154	ldr	d18, [x16, x7, lsl #3]
000000000004a158	ldr	d19, [x16, x22, lsl #3]
000000000004a15c	fsub	d20, d18, d19
000000000004a160	fabd	d21, d18, d19
000000000004a164	fabs	d22, d17
000000000004a168	fadd	d21, d22, d21
000000000004a16c	fcmp	d21, d20
000000000004a170	b.ls	0x4a198
000000000004a174	fmul	d20, d20, d7
000000000004a178	fdiv	d20, d20, d17
000000000004a17c	fmul	d21, d20, d20
000000000004a180	fadd	d21, d21, d16
000000000004a184	fsqrt	d21, d21
000000000004a188	fcmp	d20, #0.0
000000000004a18c	b.pl	0x4a1a0
000000000004a190	fsub	d21, d20, d21
000000000004a194	b	0x4a1a4
000000000004a198	fdiv	d21, d20, d17
000000000004a19c	b	0x4a1a4
000000000004a1a0	fadd	d21, d20, d21
000000000004a1a4	fmul	d20, d21, d21
000000000004a1a8	fadd	d20, d20, d16
000000000004a1ac	fsqrt	d20, d20
000000000004a1b0	fdiv	d20, d16, d20
000000000004a1b4	fmul	d21, d21, d20
000000000004a1b8	fneg	d22, d20
000000000004a1bc	cmp	x21, #0x1
000000000004a1c0	b.lt	0x4a1fc
000000000004a1c4	mov	x24, #0x0
000000000004a1c8	add	x25, x8, w21, uxtw #3
000000000004a1cc	mov	x26, x4
000000000004a1d0	ldr	d23, [x25]
000000000004a1d4	ldr	d24, [x26]
000000000004a1d8	fmul	d25, d24, d22
000000000004a1dc	fmadd	d25, d21, d23, d25
000000000004a1e0	fmul	d24, d21, d24
000000000004a1e4	fmadd	d23, d20, d23, d24
000000000004a1e8	str	d23, [x26], #0x20
000000000004a1ec	str	d25, [x25], #0x20
000000000004a1f0	add	x24, x24, #0x1
000000000004a1f4	cmp	x24, x21
000000000004a1f8	b.lt	0x4a1d0
000000000004a1fc	cmp	x21, x5
000000000004a200	b.ge	0x4a238
000000000004a204	add	x24, x19, x22, lsl #5
000000000004a208	mov	x25, x20
000000000004a20c	mov	x26, x6
000000000004a210	ldr	d23, [x24]
000000000004a214	ldr	d24, [x25]
000000000004a218	fmul	d25, d24, d22
000000000004a21c	fmadd	d25, d21, d23, d25
000000000004a220	fmul	d24, d21, d24
000000000004a224	fmadd	d23, d20, d23, d24
000000000004a228	str	d23, [x25], #0x20
000000000004a22c	str	d25, [x24], #0x8
000000000004a230	subs	x26, x26, #0x1
000000000004a234	b.ne	0x4a210
000000000004a238	cmp	x7, #0x2
000000000004a23c	b.hi	0x4a274
000000000004a240	add	x24, x12, x22, lsl #5
000000000004a244	mov	x25, x2
000000000004a248	mov	x26, x17
000000000004a24c	ldr	d23, [x24, x26, lsl #3]
000000000004a250	ldr	d24, [x25]
000000000004a254	fmul	d25, d24, d22
000000000004a258	fmadd	d25, d21, d23, d25
; ... (truncated 132 instructions)
```

### `cs::csTokenizer::TranscribeToEndOfNest(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&, int, bool, std::__1::vector<std::__1::pair<int, int>, std::__1::allocator<std::__1::pair<int, int>>>&)`

- **符号原名**：`__ZN2cs11csTokenizer21TranscribeToEndOfNestERNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEEibRNS1_6vectorINS1_4pairIiiEENS5_ISB_EEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：382 行

```asm
00000000006d0f00	sub	sp, sp, #0x140
00000000006d0f04	stp	x28, x27, [sp, #0xe0]
00000000006d0f08	stp	x26, x25, [sp, #0xf0]
00000000006d0f0c	stp	x24, x23, [sp, #0x100]
00000000006d0f10	stp	x22, x21, [sp, #0x110]
00000000006d0f14	stp	x20, x19, [sp, #0x120]
00000000006d0f18	stp	x29, x30, [sp, #0x130]
00000000006d0f1c	add	x29, sp, #0x130
00000000006d0f20	str	x4, [sp, #0x18]
00000000006d0f24	mov	x20, x3
00000000006d0f28	mov	x21, x1
00000000006d0f2c	mov	x19, x0
00000000006d0f30	adrp	x8, 724 ; 0x9a4000
00000000006d0f34	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000006d0f38	ldr	x8, [x8]
00000000006d0f3c	stur	x8, [x29, #-0x68]
00000000006d0f40	add	x23, x0, #0x90
00000000006d0f44	ldrsb	w9, [x0, #0xa7]
00000000006d0f48	mov	x8, x23
00000000006d0f4c	tbz	w9, #0x1f, 0x6d0f54
00000000006d0f50	ldr	x8, [x23]
00000000006d0f54	sxtw	x9, w2
00000000006d0f58	add	x10, x19, #0xa8
00000000006d0f5c	ldrsb	w11, [x19, #0xbf]
00000000006d0f60	tbz	w11, #0x1f, 0x6d0f68
00000000006d0f64	ldr	x10, [x10]
00000000006d0f68	ldrb	w27, [x10, x9]
00000000006d0f6c	ldrsw	x10, [x19, #0x8]
00000000006d0f70	cmp	w27, #0x27
00000000006d0f74	b.eq	0x6d0f80
00000000006d0f78	cmp	w27, #0x22
00000000006d0f7c	b.ne	0x6d0f90
00000000006d0f80	ldrb	w11, [x19, #0x48]
00000000006d0f84	tst	w11, #0x4
00000000006d0f88	cset	w28, eq
00000000006d0f8c	b	0x6d0f94
00000000006d0f90	mov	w28, #0x0
00000000006d0f94	sub	x22, x10, #0x1
00000000006d0f98	ldrb	w8, [x8, x9]
00000000006d0f9c	str	w8, [sp, #0x14]
00000000006d0fa0	mov	x0, x21
00000000006d0fa4	mov	x1, #0x0
00000000006d0fa8	mov	x2, #-0x1
00000000006d0fac	bl	0x888cc8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE5eraseEmm
00000000006d0fb0	cbz	w20, 0x6d0fd0
00000000006d0fb4	add	x8, x19, #0x30
00000000006d0fb8	ldrsb	w9, [x19, #0x47]
00000000006d0fbc	tbz	w9, #0x1f, 0x6d0fc4
00000000006d0fc0	ldr	x8, [x8]
00000000006d0fc4	ldrsb	w1, [x8, x22]
00000000006d0fc8	mov	x0, x21
00000000006d0fcc	bl	0x888d94 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE9push_backEc
00000000006d0fd0	str	x22, [sp, #0x8]
00000000006d0fd4	str	w20, [sp, #0x4]
00000000006d0fd8	add	x24, x19, #0x30
00000000006d0fdc	sxtb	w25, w27
00000000006d0fe0	ldr	w22, [x19, #0x8]
00000000006d0fe4	sxtw	x8, w22
00000000006d0fe8	ldrsb	w20, [x19, #0x47]
00000000006d0fec	tbnz	w20, #0x1f, 0x6d0ffc
00000000006d0ff0	ldrb	w9, [x24, x8]
00000000006d0ff4	cbnz	w9, 0x6d1008
00000000006d0ff8	b	0x6d11a8
00000000006d0ffc	ldr	x9, [x24]
00000000006d1000	ldrb	w9, [x9, x8]
00000000006d1004	cbz	w9, 0x6d11a8
00000000006d1008	cmp	w9, w27
00000000006d100c	b.ne	0x6d10a0
00000000006d1010	mov	x9, x22
00000000006d1014	cbz	w28, 0x6d1074
00000000006d1018	sxtw	x8, w9
00000000006d101c	ldrsb	w20, [x19, #0x47]
00000000006d1020	tbnz	w20, #0x1f, 0x6d1038
00000000006d1024	ldrb	w11, [x24, x8]
00000000006d1028	mov	x10, x24
00000000006d102c	cmp	w11, w27
00000000006d1030	b.eq	0x6d1048
00000000006d1034	b	0x6d108c
00000000006d1038	ldr	x10, [x24]
00000000006d103c	ldrb	w11, [x10, x8]
00000000006d1040	cmp	w11, w27
00000000006d1044	b.ne	0x6d1080
00000000006d1048	add	x10, x8, x10
00000000006d104c	ldrb	w10, [x10, #0x1]
00000000006d1050	cmp	w10, w27
00000000006d1054	b.ne	0x6d1074
00000000006d1058	mov	x0, x21
00000000006d105c	mov	x1, x25
00000000006d1060	bl	0x888d94 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE9push_backEc
00000000006d1064	ldr	w8, [x19, #0x8]
00000000006d1068	add	w9, w8, #0x2
00000000006d106c	str	w9, [x19, #0x8]
00000000006d1070	b	0x6d1018
00000000006d1074	mov	x22, x9
00000000006d1078	mov	x10, x24
00000000006d107c	tbz	w20, #0x1f, 0x6d1094
00000000006d1080	ldr	x10, [x24]
00000000006d1084	mov	x22, x9
00000000006d1088	b	0x6d1094
00000000006d108c	mov	x22, x9
00000000006d1090	mov	x10, x24
00000000006d1094	ldrb	w8, [x10, x8]
00000000006d1098	cmp	w8, w27
00000000006d109c	b.eq	0x6d12b4
00000000006d10a0	cmp	w27, #0x22
00000000006d10a4	b.eq	0x6d10b0
00000000006d10a8	cmp	w27, #0x27
00000000006d10ac	b.ne	0x6d10d8
00000000006d10b0	add	w8, w22, #0x1
00000000006d10b4	str	w8, [x19, #0x8]
00000000006d10b8	mov	x8, x24
00000000006d10bc	tbz	w20, #0x1f, 0x6d10c4
00000000006d10c0	ldr	x8, [x24]
00000000006d10c4	sxtw	x9, w22
00000000006d10c8	ldrsb	w1, [x8, x9]
00000000006d10cc	mov	x0, x21
00000000006d10d0	bl	0x888d94 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE9push_backEc
00000000006d10d4	b	0x6d0fe0
00000000006d10d8	mov	x8, x24
00000000006d10dc	tbz	w20, #0x1f, 0x6d10e4
00000000006d10e0	ldr	x8, [x24]
00000000006d10e4	mov	x9, x22
00000000006d10e8	sxtw	x9, w9
00000000006d10ec	ldrsb	w1, [x8, x9]
00000000006d10f0	ldrsb	w8, [x19, #0xa7]
00000000006d10f4	tbnz	w8, #0x1f, 0x6d1110
00000000006d10f8	cbz	w8, 0x6d10b0
00000000006d10fc	mov	x0, x23
00000000006d1100	bl	0x889b50 ; symbol stub for: _strchr
00000000006d1104	mov	x26, x23
00000000006d1108	cbnz	x0, 0x6d1128
00000000006d110c	b	0x6d10b0
00000000006d1110	ldr	x8, [x19, #0x98]
00000000006d1114	cbz	x8, 0x6d10b0
00000000006d1118	ldr	x26, [x23]
00000000006d111c	mov	x0, x26
00000000006d1120	bl	0x889b50 ; symbol stub for: _strchr
00000000006d1124	cbz	x0, 0x6d10b0
00000000006d1128	subs	w2, w0, w26
00000000006d112c	b.mi	0x6d10b0
00000000006d1130	add	w8, w22, #0x1
00000000006d1134	str	w8, [x19, #0x8]
00000000006d1138	stp	xzr, xzr, [sp, #0x90]
00000000006d113c	str	xzr, [sp, #0xa0]
00000000006d1140	stp	xzr, xzr, [sp, #0x70]
00000000006d1144	str	xzr, [sp, #0x80]
00000000006d1148	add	x1, sp, #0x90
00000000006d114c	add	x4, sp, #0x70
00000000006d1150	mov	x0, x19
00000000006d1154	mov	w3, #0x1
00000000006d1158	bl	__ZN2cs11csTokenizer21TranscribeToEndOfNestERNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEEibRNS1_6vectorINS1_4pairIiiEENS5_ISB_EEEE
00000000006d115c	mov	x26, x0
00000000006d1160	tbz	w0, #0x0, 0x6d1178
00000000006d1164	add	x3, sp, #0x90
00000000006d1168	add	x4, sp, #0x70
00000000006d116c	mov	x1, x21
00000000006d1170	ldr	x2, [sp, #0x18]
00000000006d1174	bl	__ZN2cs11csTokenizer35AppendSubgroupUpdatingNestLocationsERNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEERNS1_6vectorINS1_4pairIiiEENS5_ISB_EEEERKS7_SE_
00000000006d1178	ldr	x0, [sp, #0x70]
00000000006d117c	cbz	x0, 0x6d1188
00000000006d1180	str	x0, [sp, #0x78]
00000000006d1184	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006d1188	ldrsb	w8, [sp, #0xa7]
00000000006d118c	tbnz	w8, #0x1f, 0x6d1198
00000000006d1190	tbnz	w26, #0x0, 0x6d0fe0
00000000006d1194	b	0x6d1370
00000000006d1198	ldr	x0, [sp, #0x90]
00000000006d119c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006d11a0	tbnz	w26, #0x0, 0x6d0fe0
00000000006d11a4	b	0x6d1370
00000000006d11a8	ldrb	w8, [x19, #0x48]
00000000006d11ac	tbnz	w8, #0x6, 0x6d1370
00000000006d11b0	adrp	x1, 619 ; 0x93c000
00000000006d11b4	add	x1, x1, #0xf41 ; literal pool for: "Unmatched "
00000000006d11b8	add	x0, sp, #0x38
00000000006d11bc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000006d11c0	ldr	w8, [sp, #0x14]
00000000006d11c4	sxtb	w1, w8
00000000006d11c8	add	x0, sp, #0x38
00000000006d11cc	bl	0x888d94 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE9push_backEc
00000000006d11d0	ldur	q0, [sp, #0x38]
00000000006d11d4	str	q0, [sp, #0x50]
00000000006d11d8	ldr	x8, [sp, #0x48]
00000000006d11dc	str	x8, [sp, #0x60]
00000000006d11e0	stp	xzr, xzr, [sp, #0x40]
00000000006d11e4	str	xzr, [sp, #0x38]
00000000006d11e8	adrp	x1, 619 ; 0x93c000
00000000006d11ec	add	x1, x1, #0xf4c ; literal pool for: " at \""
00000000006d11f0	add	x0, sp, #0x50
00000000006d11f4	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000006d11f8	ldr	q0, [x0]
00000000006d11fc	ldr	x8, [x0, #0x10]
00000000006d1200	str	x8, [sp, #0x80]
00000000006d1204	str	q0, [sp, #0x70]
00000000006d1208	stp	xzr, xzr, [x0, #0x8]
00000000006d120c	str	xzr, [x0]
00000000006d1210	ldr	x8, [sp, #0x8]
00000000006d1214	sxtw	x2, w8
00000000006d1218	add	x20, sp, #0x20
00000000006d121c	add	x0, sp, #0x20
00000000006d1220	sub	x4, x29, #0x80
00000000006d1224	mov	x1, x24
00000000006d1228	mov	w3, #0x8
00000000006d122c	bl	0x888da0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2ERKS5_mmRKS4_
00000000006d1230	ldrb	w8, [sp, #0x37]
00000000006d1234	sxtb	w9, w8
00000000006d1238	ldp	x10, x11, [sp, #0x20]
00000000006d123c	cmp	w9, #0x0
00000000006d1240	csel	x1, x10, x20, lt
00000000006d1244	csel	x2, x11, x8, lt
00000000006d1248	add	x0, sp, #0x70
00000000006d124c	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000006d1250	sub	x22, x29, #0x78
00000000006d1254	ldr	q0, [x0]
00000000006d1258	ldr	x8, [x0, #0x10]
00000000006d125c	str	x8, [sp, #0xa0]
00000000006d1260	str	q0, [sp, #0x90]
00000000006d1264	stp	xzr, xzr, [x0, #0x8]
00000000006d1268	str	xzr, [x0]
00000000006d126c	add	x0, sp, #0x90
00000000006d1270	mov	w1, #0x22
00000000006d1274	bl	0x888d94 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE9push_backEc
00000000006d1278	ldp	x21, x8, [sp, #0x90]
00000000006d127c	stur	x8, [x29, #-0x78]
00000000006d1280	ldur	x8, [sp, #0x9f]
00000000006d1284	stur	x8, [x22, #0x7]
00000000006d1288	ldrb	w20, [sp, #0xa7]
00000000006d128c	stp	xzr, xzr, [sp, #0x98]
00000000006d1290	str	xzr, [sp, #0x90]
00000000006d1294	ldrsb	w8, [x19, #0xd7]
00000000006d1298	tbnz	w8, #0x1f, 0x6d1304
00000000006d129c	ldur	x8, [x29, #-0x78]
00000000006d12a0	stp	x21, x8, [x19, #0xc0]
00000000006d12a4	ldur	x8, [x22, #0x7]
00000000006d12a8	stur	x8, [x19, #0xcf]
00000000006d12ac	strb	w20, [x19, #0xd7]
00000000006d12b0	b	0x6d1330
00000000006d12b4	ldr	w8, [sp, #0x4]
00000000006d12b8	cbz	w8, 0x6d1404
00000000006d12bc	mov	x0, x21
00000000006d12c0	mov	x1, x25
00000000006d12c4	bl	0x888d94 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE9push_backEc
00000000006d12c8	ldrb	w8, [x21, #0x17]
00000000006d12cc	sxtb	w9, w8
00000000006d12d0	ldr	x10, [x21, #0x8]
00000000006d12d4	cmp	w9, #0x0
00000000006d12d8	csel	x20, x10, x8, lt
00000000006d12dc	ldr	x22, [sp, #0x18]
00000000006d12e0	mov	x0, x22
00000000006d12e4	ldr	x8, [x0, #0x10]!
; ... (truncated 132 instructions)
```

### `cs::str_replaceString(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, cs::csMatchCase, cs::csWholeWordOnly, char const*, int)`

- **符号原名**：`__ZN2cs17str_replaceStringERNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERKS6_S9_NS_11csMatchCaseENS_15csWholeWordOnlyEPKci`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：351 行

```asm
00000000003883b8	sub	sp, sp, #0xf0
00000000003883bc	stp	x28, x27, [sp, #0x90]
00000000003883c0	stp	x26, x25, [sp, #0xa0]
00000000003883c4	stp	x24, x23, [sp, #0xb0]
00000000003883c8	stp	x22, x21, [sp, #0xc0]
00000000003883cc	stp	x20, x19, [sp, #0xd0]
00000000003883d0	stp	x29, x30, [sp, #0xe0]
00000000003883d4	add	x29, sp, #0xe0
00000000003883d8	mov	x10, x1
00000000003883dc	ldrb	w9, [x10, #0x17]!
00000000003883e0	sxtb	w8, w9
00000000003883e4	str	x10, [sp, #0x38]
00000000003883e8	ldur	x10, [x10, #-0xf]
00000000003883ec	cmp	w8, #0x0
00000000003883f0	csel	x9, x10, x9, lt
00000000003883f4	cbz	x9, 0x388450
00000000003883f8	mov	x24, x4
00000000003883fc	mov	x19, x2
0000000000388400	mov	x20, x1
0000000000388404	mov	x23, x0
0000000000388408	cmn	w6, #0x1
000000000038840c	mov	w9, #0xffffff
0000000000388410	csel	w9, w9, w6, eq
0000000000388414	str	w9, [sp, #0x44]
0000000000388418	stp	xzr, xzr, [x29, #-0x68]
000000000038841c	adrp	x9, 1425 ; 0x919000
0000000000388420	add	x9, x9, #0x27f ; literal pool for: "_"
0000000000388424	stur	xzr, [x29, #-0x58]
0000000000388428	cmp	x5, #0x0
000000000038842c	csel	x9, x9, x5, eq
0000000000388430	str	x9, [sp, #0x28]
0000000000388434	stp	xzr, xzr, [sp, #0x60]
0000000000388438	str	xzr, [sp, #0x70]
000000000038843c	str	x0, [sp, #0x8]
0000000000388440	cbz	w3, 0x388458
0000000000388444	mov	x27, x20
0000000000388448	tbz	w8, #0x1f, 0x38852c
000000000038844c	b	0x388558
0000000000388450	mov	w22, #0x0
0000000000388454	b	0x3888b0
0000000000388458	sub	x21, x29, #0x68
000000000038845c	sub	x0, x29, #0x68
0000000000388460	mov	x1, x23
0000000000388464	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
0000000000388468	mov	x22, #0x0
000000000038846c	ldursb	w8, [x29, #-0x51]
0000000000388470	tbnz	w8, #0x1f, 0x388488
0000000000388474	and	x8, x8, #0xff
0000000000388478	cmp	x22, x8
000000000038847c	b.hs	0x3884bc
0000000000388480	sub	x8, x29, #0x68
0000000000388484	b	0x388498
0000000000388488	ldur	x8, [x29, #-0x60]
000000000038848c	cmp	x22, x8
0000000000388490	b.hs	0x3884bc
0000000000388494	ldur	x8, [x29, #-0x68]
0000000000388498	ldrsb	w0, [x8, x22]
000000000038849c	bl	0x8893d0 ; symbol stub for: ___toupper
00000000003884a0	ldursb	w8, [x29, #-0x51]
00000000003884a4	ldur	x9, [x29, #-0x68]
00000000003884a8	cmp	w8, #0x0
00000000003884ac	csel	x8, x9, x21, lt
00000000003884b0	strb	w0, [x8, x22]
00000000003884b4	add	x22, x22, #0x1
00000000003884b8	b	0x38846c
00000000003884bc	add	x21, sp, #0x60
00000000003884c0	add	x0, sp, #0x60
00000000003884c4	mov	x1, x20
00000000003884c8	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000003884cc	mov	x22, #0x0
00000000003884d0	add	x8, x21, #0x17
00000000003884d4	str	x8, [sp, #0x38]
00000000003884d8	ldrsb	w8, [sp, #0x77]
00000000003884dc	tbnz	w8, #0x1f, 0x3884f4
00000000003884e0	and	x9, x8, #0xff
00000000003884e4	add	x27, sp, #0x60
00000000003884e8	cmp	x22, x9
00000000003884ec	b.lo	0x388504
00000000003884f0	b	0x388528
00000000003884f4	ldr	x8, [sp, #0x68]
00000000003884f8	cmp	x22, x8
00000000003884fc	b.hs	0x388550
0000000000388500	ldr	x27, [sp, #0x60]
0000000000388504	ldrsb	w0, [x27, x22]
0000000000388508	bl	0x8893d0 ; symbol stub for: ___toupper
000000000038850c	ldrsb	w8, [sp, #0x77]
0000000000388510	ldr	x9, [sp, #0x60]
0000000000388514	cmp	w8, #0x0
0000000000388518	csel	x8, x9, x21, lt
000000000038851c	strb	w0, [x8, x22]
0000000000388520	add	x22, x22, #0x1
0000000000388524	b	0x3884d8
0000000000388528	sub	x23, x29, #0x68
000000000038852c	mov	w21, #0x0
0000000000388530	str	wzr, [sp, #0x34]
0000000000388534	str	wzr, [sp, #0x24]
0000000000388538	and	x26, x8, #0xff
000000000038853c	and	w8, w8, #0xff
0000000000388540	str	w8, [sp, #0x14]
0000000000388544	mov	x8, x27
0000000000388548	cbnz	w24, 0x388570
000000000038854c	b	0x388624
0000000000388550	add	x27, sp, #0x60
0000000000388554	sub	x23, x29, #0x68
0000000000388558	ldr	x26, [x27, #0x8]
000000000038855c	mov	x8, x26
0000000000388560	str	w26, [sp, #0x14]
0000000000388564	cbz	w24, 0x38861c
0000000000388568	ldr	x8, [x27]
000000000038856c	mov	w21, #0x1
0000000000388570	ldrsb	w1, [x8]
0000000000388574	and	w8, w1, #0xffffffdf
0000000000388578	sub	w8, w8, #0x41
000000000038857c	sub	w9, w1, #0x30
0000000000388580	cmp	w9, #0xa
0000000000388584	and	w8, w8, #0xff
0000000000388588	ccmp	w8, #0x1a, #0x0, hs
000000000038858c	b.hs	0x38859c
0000000000388590	mov	w8, #0x1
0000000000388594	str	w8, [sp, #0x34]
0000000000388598	b	0x3885bc
000000000038859c	cbz	w1, 0x3885b8
00000000003885a0	ldr	x8, [sp, #0x28]
00000000003885a4	ldrb	w8, [x8]
00000000003885a8	cbz	w8, 0x3885b8
00000000003885ac	ldr	x0, [sp, #0x28]
00000000003885b0	bl	0x889b50 ; symbol stub for: _strchr
00000000003885b4	cbnz	x0, 0x388590
00000000003885b8	str	wzr, [sp, #0x34]
00000000003885bc	sub	w8, w26, #0x1
00000000003885c0	sxtw	x8, w8
00000000003885c4	mov	x9, x27
00000000003885c8	cbz	w21, 0x3885d0
00000000003885cc	ldr	x9, [x27]
00000000003885d0	ldrsb	w1, [x9, x8]
00000000003885d4	and	w8, w1, #0xffffffdf
00000000003885d8	sub	w8, w8, #0x41
00000000003885dc	sub	w9, w1, #0x30
00000000003885e0	cmp	w9, #0xa
00000000003885e4	and	w8, w8, #0xff
00000000003885e8	ccmp	w8, #0x1a, #0x0, hs
00000000003885ec	b.hs	0x3885fc
00000000003885f0	mov	w8, #0x1
00000000003885f4	str	w8, [sp, #0x24]
00000000003885f8	b	0x388624
00000000003885fc	cbz	w1, 0x388620
0000000000388600	ldr	x8, [sp, #0x28]
0000000000388604	ldrb	w8, [x8]
0000000000388608	cbz	w8, 0x388620
000000000038860c	ldr	x0, [sp, #0x28]
0000000000388610	bl	0x889b50 ; symbol stub for: _strchr
0000000000388614	cbnz	x0, 0x3885f0
0000000000388618	b	0x388620
000000000038861c	str	wzr, [sp, #0x34]
0000000000388620	str	wzr, [sp, #0x24]
0000000000388624	stp	xzr, xzr, [sp, #0x50]
0000000000388628	str	xzr, [sp, #0x48]
000000000038862c	ldrsb	w8, [x23, #0x17]
0000000000388630	and	x25, x8, #0xff
0000000000388634	tbnz	w8, #0x1f, 0x388644
0000000000388638	mov	x22, x23
000000000038863c	mov	x9, x25
0000000000388640	b	0x388648
0000000000388644	ldp	x22, x9, [x23]
0000000000388648	str	x23, [sp, #0x18]
000000000038864c	mov	w8, #0x0
0000000000388650	add	x21, x22, x9
0000000000388654	sxtw	x28, w26
0000000000388658	add	x9, sp, #0x48
000000000038865c	add	x9, x9, #0x10
0000000000388660	str	x9, [sp]
0000000000388664	sxtb	w23, w25
0000000000388668	mov	x9, x25
000000000038866c	tbz	w23, #0x1f, 0x388678
0000000000388670	ldr	x9, [sp, #0x18]
0000000000388674	ldr	x9, [x9, #0x8]
0000000000388678	sxtw	x8, w8
000000000038867c	cmp	x9, x8
0000000000388680	b.ls	0x388820
0000000000388684	ldr	w9, [sp, #0x44]
0000000000388688	subs	w26, w9, #0x1
000000000038868c	b.lt	0x388820
0000000000388690	ldr	x9, [sp, #0x38]
0000000000388694	ldrsb	w9, [x9]
0000000000388698	mov	x1, x27
000000000038869c	tbz	w9, #0x1f, 0x3886a4
00000000003886a0	ldr	x1, [x27]
00000000003886a4	add	x0, x22, x8
00000000003886a8	bl	0x889bf8 ; symbol stub for: _strstr
00000000003886ac	cbz	x0, 0x388820
00000000003886b0	mov	x24, x0
00000000003886b4	cmp	x0, x22
00000000003886b8	cset	w8, hi
00000000003886bc	ldr	w9, [sp, #0x34]
00000000003886c0	and	w8, w9, w8
00000000003886c4	cmp	w8, #0x1
00000000003886c8	b.ne	0x388708
00000000003886cc	ldursb	w1, [x24, #-0x1]
00000000003886d0	and	w8, w1, #0xffffffdf
00000000003886d4	sub	w8, w8, #0x41
00000000003886d8	sub	w9, w1, #0x30
00000000003886dc	cmp	w9, #0xa
00000000003886e0	and	w8, w8, #0xff
00000000003886e4	ccmp	w8, #0x1a, #0x0, hs
00000000003886e8	b.lo	0x38875c
00000000003886ec	cbz	w1, 0x388708
00000000003886f0	ldr	x8, [sp, #0x28]
00000000003886f4	ldrb	w8, [x8]
00000000003886f8	cbz	w8, 0x388708
00000000003886fc	ldr	x0, [sp, #0x28]
0000000000388700	bl	0x889b50 ; symbol stub for: _strchr
0000000000388704	cbnz	x0, 0x38875c
0000000000388708	ldr	w8, [sp, #0x24]
000000000038870c	cbz	w8, 0x388768
0000000000388710	add	x8, x24, x28
0000000000388714	cmp	x8, x21
0000000000388718	b.hs	0x388768
000000000038871c	ldrsb	w1, [x8]
0000000000388720	sub	w8, w1, #0x30
0000000000388724	cmp	w8, #0xa
0000000000388728	b.lo	0x38875c
000000000038872c	and	w8, w1, #0xffffffdf
0000000000388730	sub	w8, w8, #0x41
0000000000388734	and	w8, w8, #0xff
0000000000388738	cmp	w8, #0x1a
000000000038873c	b.lo	0x38875c
0000000000388740	cbz	w1, 0x388768
0000000000388744	ldr	x8, [sp, #0x28]
0000000000388748	ldrb	w8, [x8]
000000000038874c	cbz	w8, 0x388768
0000000000388750	ldr	x0, [sp, #0x28]
0000000000388754	bl	0x889b50 ; symbol stub for: _strchr
0000000000388758	cbz	x0, 0x388768
000000000038875c	sub	w8, w24, w22
0000000000388760	add	w8, w8, #0x1
0000000000388764	b	0x388668
0000000000388768	sub	w23, w24, w22
000000000038876c	ldp	x9, x8, [sp, #0x50]
0000000000388770	cmp	x9, x8
0000000000388774	b.eq	0x388784
0000000000388778	str	w23, [x9], #0x4
000000000038877c	str	x9, [sp, #0x50]
0000000000388780	b	0x388808
0000000000388784	ldr	x0, [sp, #0x48]
0000000000388788	sub	x8, x9, x0
000000000038878c	asr	x24, x8, #2
0000000000388790	add	x10, x24, #0x1
0000000000388794	lsr	x11, x10, #62
0000000000388798	cbnz	x11, 0x3888d4
000000000038879c	asr	x11, x8, #1
; ... (truncated 101 instructions)
```

### `cs::FastOverlayTransform(std::__1::vector<cs::PointTemplate3D<double>, std::__1::allocator<cs::PointTemplate3D<double>>> const&, std::__1::vector<cs::PointTemplate3D<double>, std::__1::allocator<cs::PointTemplate3D<double>>> const&, cs::MatrixTemplate3D<double>&, double, double, double*, bool)`

- **符号原名**：`__ZN2cs20FastOverlayTransformERKNSt3__16vectorINS_15PointTemplate3DIdEENS0_9allocatorIS3_EEEES8_RNS_16MatrixTemplate3DIdEEddPdb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：349 行

```asm
0000000000636f0c	sub	sp, sp, #0x1e0
0000000000636f10	stp	d15, d14, [sp, #0x140]
0000000000636f14	stp	d13, d12, [sp, #0x150]
0000000000636f18	stp	d11, d10, [sp, #0x160]
0000000000636f1c	stp	d9, d8, [sp, #0x170]
0000000000636f20	stp	x28, x27, [sp, #0x180]
0000000000636f24	stp	x26, x25, [sp, #0x190]
0000000000636f28	stp	x24, x23, [sp, #0x1a0]
0000000000636f2c	stp	x22, x21, [sp, #0x1b0]
0000000000636f30	stp	x20, x19, [sp, #0x1c0]
0000000000636f34	stp	x29, x30, [sp, #0x1d0]
0000000000636f38	add	x29, sp, #0x1d0
0000000000636f3c	str	w4, [sp, #0x44]
0000000000636f40	str	x3, [sp, #0x30]
0000000000636f44	fmov	d8, d1
0000000000636f48	fmov	d9, d0
0000000000636f4c	mov	x19, x2
0000000000636f50	mov	x21, x1
0000000000636f54	mov	x22, x0
0000000000636f58	mov	x9, #0x0
0000000000636f5c	mov	x8, #0x3ff0000000000000
0000000000636f60	mov	x10, x2
0000000000636f64	cmp	x9, #0x2
0000000000636f68	b.hi	0x636f90
0000000000636f6c	mov	w11, #0x28
0000000000636f70	mov	w12, #0x2
0000000000636f74	str	xzr, [x10, x11]
0000000000636f78	str	xzr, [x10, x12, lsl #3]
0000000000636f7c	add	x12, x12, #0x1
0000000000636f80	add	x13, x9, x12
0000000000636f84	add	x11, x11, #0x20
0000000000636f88	cmp	x13, #0x5
0000000000636f8c	b.ne	0x636f74
0000000000636f90	add	x11, x19, x9, lsl #5
0000000000636f94	add	x11, x11, x9, lsl #3
0000000000636f98	add	x12, x9, #0x1
0000000000636f9c	str	x8, [x11, #0x8]
0000000000636fa0	add	x10, x10, #0x28
0000000000636fa4	mov	x9, x12
0000000000636fa8	cmp	x12, #0x4
0000000000636fac	b.ne	0x636f64
0000000000636fb0	ldp	x9, x8, [x21]
0000000000636fb4	sub	x8, x8, x9
0000000000636fb8	asr	x8, x8, #3
0000000000636fbc	mov	x9, #-0x5555555555555556
0000000000636fc0	movk	x9, #0xaaab
0000000000636fc4	mul	x1, x8, x9
0000000000636fc8	cmp	x1, #0x3
0000000000636fcc	b.hs	0x636fd8
0000000000636fd0	mov	w8, #0x0
0000000000636fd4	b	0x637418
0000000000636fd8	stp	xzr, xzr, [x29, #-0xb0]
0000000000636fdc	stur	xzr, [x29, #-0xa0]
0000000000636fe0	sub	x0, x29, #0xb0
0000000000636fe4	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE7reserveEm
0000000000636fe8	ldp	x9, x8, [x21]
0000000000636fec	sub	x8, x8, x9
0000000000636ff0	asr	x8, x8, #3
0000000000636ff4	mov	x9, #-0x5555555555555556
0000000000636ff8	movk	x9, #0xaaab
0000000000636ffc	mul	x8, x8, x9
0000000000637000	cmp	x8, #0x3
0000000000637004	b.lo	0x637400
0000000000637008	str	wzr, [sp, #0x2c]
000000000063700c	fcmp	d9, #0.0
0000000000637010	cset	w8, mi
0000000000637014	cset	w9, gt
0000000000637018	fcmp	d8, #0.0
000000000063701c	cset	w10, mi
0000000000637020	orr	w8, w8, w10
0000000000637024	str	w8, [sp, #0x1c]
0000000000637028	sub	x8, x29, #0xb0
000000000063702c	add	x8, x8, #0x10
0000000000637030	str	x8, [sp, #0x8]
0000000000637034	cset	w8, gt
0000000000637038	and	w28, w9, w8
000000000063703c	add	x23, sp, #0x50
0000000000637040	add	x24, x23, #0x8
0000000000637044	add	x27, x19, #0x8
0000000000637048	mov	x8, #0x7fefffffffffffff
000000000063704c	fmov	d10, x8
0000000000637050	mov	w14, #0x2
0000000000637054	mov	w26, #0x18
0000000000637058	adrp	x8, 904 ; 0x9bf000
000000000063705c	add	x8, x8, #0x638
0000000000637060	add	x8, x8, #0x10
0000000000637064	str	x8, [sp, #0x38]
0000000000637068	mov	x19, #0x3ff0000000000000
000000000063706c	ldr	x8, [x22]
0000000000637070	madd	x8, x14, x26, x8
0000000000637074	ldp	d0, d12, [x8]
0000000000637078	str	d0, [sp, #0x20]
000000000063707c	stp	d0, d12, [x29, #-0xc8]
0000000000637080	ldr	d13, [x8, #0x10]
0000000000637084	stur	d13, [x29, #-0xb8]
0000000000637088	ldur	x8, [x29, #-0xb0]
000000000063708c	stur	x8, [x29, #-0xa8]
0000000000637090	mov	w20, #0x1
0000000000637094	str	x14, [sp, #0x48]
0000000000637098	ldr	x8, [x22]
000000000063709c	madd	x9, x20, x26, x8
00000000006370a0	ldp	d14, d15, [x9]
00000000006370a4	stp	d14, d15, [x29, #-0xe0]
00000000006370a8	ldr	d11, [x9, #0x10]
00000000006370ac	stur	d11, [x29, #-0xd0]
00000000006370b0	sub	x10, x20, #0x1
00000000006370b4	ldr	w9, [sp, #0x1c]
00000000006370b8	tbnz	w9, #0x0, 0x6370f0
00000000006370bc	madd	x8, x10, x26, x8
00000000006370c0	ldp	d0, d1, [x8]
00000000006370c4	ldr	d2, [sp, #0x20]
00000000006370c8	fsub	d0, d0, d2
00000000006370cc	fsub	d1, d1, d12
00000000006370d0	ldr	d2, [x8, #0x10]
00000000006370d4	fsub	d2, d2, d13
00000000006370d8	fmul	d1, d1, d1
00000000006370dc	fmadd	d0, d0, d0, d1
00000000006370e0	fmadd	d0, d2, d2, d0
00000000006370e4	fcmp	d0, d9
00000000006370e8	fccmp	d0, d8, #0x2, ge
00000000006370ec	b.hi	0x6371a0
00000000006370f0	ldp	x9, x8, [x29, #-0xa8]
00000000006370f4	cmp	x9, x8
00000000006370f8	b.hs	0x637108
00000000006370fc	str	w10, [x9], #0x4
0000000000637100	stur	x9, [x29, #-0xa8]
0000000000637104	b	0x6371a0
0000000000637108	str	x10, [sp, #0x10]
000000000063710c	ldur	x0, [x29, #-0xb0]
0000000000637110	sub	x10, x9, x0
0000000000637114	asr	x25, x10, #2
0000000000637118	add	x10, x25, #0x1
000000000063711c	lsr	x11, x10, #62
0000000000637120	cbnz	x11, 0x63744c
0000000000637124	sub	x8, x8, x0
0000000000637128	asr	x11, x8, #1
000000000063712c	cmp	x11, x10
0000000000637130	csel	x10, x11, x10, hi
0000000000637134	mov	x11, #0x7ffffffffffffffc
0000000000637138	cmp	x8, x11
000000000063713c	mov	x8, #0x3fffffffffffffff
0000000000637140	csel	x1, x10, x8, lo
0000000000637144	cbz	x1, 0x63715c
0000000000637148	ldr	x0, [sp, #0x8]
000000000063714c	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIiEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
0000000000637150	mov	x8, x0
0000000000637154	ldp	x0, x9, [x29, #-0xb0]
0000000000637158	b	0x637160
000000000063715c	mov	x8, #0x0
0000000000637160	add	x10, x8, x25, lsl #2
0000000000637164	mov	x11, x10
0000000000637168	ldr	x12, [sp, #0x10]
000000000063716c	str	w12, [x11], #0x4
0000000000637170	cmp	x9, x0
0000000000637174	b.eq	0x637184
0000000000637178	ldr	w12, [x9, #-0x4]!
000000000063717c	str	w12, [x10, #-0x4]!
0000000000637180	b	0x637170
0000000000637184	add	x8, x8, x1, lsl #2
0000000000637188	stp	x10, x11, [x29, #-0xb0]
000000000063718c	stur	x8, [x29, #-0xa0]
0000000000637190	ldr	x14, [sp, #0x48]
0000000000637194	cbz	x0, 0x6371a0
0000000000637198	bl	0x889280 ; symbol stub for: __ZdlPv
000000000063719c	ldr	x14, [sp, #0x48]
00000000006371a0	cbz	w28, 0x6371cc
00000000006371a4	ldr	d0, [sp, #0x20]
00000000006371a8	fsub	d0, d14, d0
00000000006371ac	fsub	d1, d15, d12
00000000006371b0	fsub	d2, d11, d13
00000000006371b4	fmul	d1, d1, d1
00000000006371b8	fmadd	d0, d0, d0, d1
00000000006371bc	fmadd	d0, d2, d2, d0
00000000006371c0	fcmp	d0, d9
00000000006371c4	fccmp	d0, d8, #0x2, ge
00000000006371c8	b.hi	0x6373cc
00000000006371cc	ldp	x10, x9, [x29, #-0xb0]
00000000006371d0	cmp	x9, x10
00000000006371d4	b.eq	0x6373cc
00000000006371d8	mov	x25, #0x0
00000000006371dc	ldrsw	x8, [x10, x25, lsl #2]
00000000006371e0	ldr	x11, [x22]
00000000006371e4	smaddl	x11, w8, w26, x11
00000000006371e8	ldp	d0, d1, [x11]
00000000006371ec	stp	d0, d1, [sp, #0xd8]
00000000006371f0	ldr	d2, [x11, #0x10]
00000000006371f4	str	d2, [sp, #0xe8]
00000000006371f8	cbz	w28, 0x637220
00000000006371fc	fsub	d0, d0, d14
0000000000637200	fsub	d1, d1, d15
0000000000637204	fsub	d2, d2, d11
0000000000637208	fmul	d1, d1, d1
000000000063720c	fmadd	d0, d0, d0, d1
0000000000637210	fmadd	d0, d2, d2, d0
0000000000637214	fcmp	d0, d9
0000000000637218	fccmp	d0, d8, #0x2, ge
000000000063721c	b.hi	0x6373bc
0000000000637220	mov	x10, #0x0
0000000000637224	ldr	x9, [sp, #0x38]
0000000000637228	str	x9, [sp, #0x50]
000000000063722c	add	x9, sp, #0x50
0000000000637230	cmp	x10, #0x2
0000000000637234	b.hi	0x63725c
0000000000637238	mov	w11, #0x28
000000000063723c	mov	w12, #0x2
0000000000637240	str	xzr, [x9, x11]
0000000000637244	str	xzr, [x9, x12, lsl #3]
0000000000637248	add	x12, x12, #0x1
000000000063724c	add	x13, x10, x12
0000000000637250	add	x11, x11, #0x20
0000000000637254	cmp	x13, #0x5
0000000000637258	b.ne	0x637240
000000000063725c	add	x11, x23, x10, lsl #5
0000000000637260	add	x11, x11, x10, lsl #3
0000000000637264	add	x12, x10, #0x1
0000000000637268	str	x19, [x11, #0x8]
000000000063726c	add	x9, x9, #0x28
0000000000637270	mov	x10, x12
0000000000637274	cmp	x12, #0x4
0000000000637278	b.ne	0x637230
000000000063727c	ldr	x9, [x21]
0000000000637280	madd	x3, x14, x26, x9
0000000000637284	madd	x4, x20, x26, x9
0000000000637288	smaddl	x5, w8, w26, x9
000000000063728c	sub	x0, x29, #0xc8
0000000000637290	sub	x1, x29, #0xe0
0000000000637294	add	x2, sp, #0xd8
0000000000637298	add	x6, sp, #0x50
000000000063729c	ldr	w7, [sp, #0x44]
00000000006372a0	bl	__ZN2cs36LeastSquaresFitForThreePairsOfPointsERKNS_15PointTemplate3DIdEES3_S3_S3_S3_S3_RNS_16MatrixTemplate3DIdEEb
00000000006372a4	cbz	w0, 0x63736c
00000000006372a8	ldp	x10, x8, [x21]
00000000006372ac	subs	x8, x8, x10
00000000006372b0	ldr	x14, [sp, #0x48]
00000000006372b4	b.eq	0x637374
00000000006372b8	asr	x8, x8, #3
00000000006372bc	ldp	d1, d2, [sp, #0x58]
00000000006372c0	mov	x9, #-0x5555555555555556
00000000006372c4	movk	x9, #0xaaab
00000000006372c8	mul	x8, x8, x9
00000000006372cc	ldp	d3, d4, [sp, #0x98]
00000000006372d0	ldp	d5, d7, [sp, #0x78]
00000000006372d4	ldr	d6, [sp, #0x68]
00000000006372d8	ldr	d16, [sp, #0x88]
00000000006372dc	ldp	d17, d19, [sp, #0xb8]
00000000006372e0	ldr	d18, [sp, #0xa8]
00000000006372e4	ldr	x9, [x22]
00000000006372e8	add	x9, x9, #0x10
00000000006372ec	add	x10, x10, #0x10
00000000006372f0	movi	d0, #0000000000000000
; ... (truncated 99 instructions)
```

### `cs::AnalyzedElement::PutOneElement(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&, std::__1::vector<unsigned char, std::__1::allocator<unsigned char>>&, double, int, bool) const`

- **符号原名**：`__ZNK2cs15AnalyzedElement13PutOneElementERNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEERNS1_6vectorIhNS5_IhEEEEdib`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：333 行

```asm
00000000004f106c	sub	sp, sp, #0xb0
00000000004f1070	stp	x26, x25, [sp, #0x60]
00000000004f1074	stp	x24, x23, [sp, #0x70]
00000000004f1078	stp	x22, x21, [sp, #0x80]
00000000004f107c	stp	x20, x19, [sp, #0x90]
00000000004f1080	stp	x29, x30, [sp, #0xa0]
00000000004f1084	add	x29, sp, #0xa0
00000000004f1088	stur	d0, [x29, #-0x48]
00000000004f108c	fcmp	d0, #0.0
00000000004f1090	b.le	0x4f1478
00000000004f1094	mov	x23, x4
00000000004f1098	mov	x21, x3
00000000004f109c	mov	x19, x2
00000000004f10a0	mov	x20, x1
00000000004f10a4	mov	x22, x0
00000000004f10a8	ldr	x8, [x0, #0x8]
00000000004f10ac	ldrsb	w9, [x8, #0x4f]
00000000004f10b0	tbnz	w9, #0x1f, 0x4f10c8
00000000004f10b4	ldr	q0, [x8, #0x38]!
00000000004f10b8	str	q0, [sp, #0x40]
00000000004f10bc	ldr	x8, [x8, #0x10]
00000000004f10c0	str	x8, [sp, #0x50]
00000000004f10c4	b	0x4f10d4
00000000004f10c8	ldp	x1, x2, [x8, #0x38]
00000000004f10cc	add	x0, sp, #0x40
00000000004f10d0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000004f10d4	ldr	w1, [x22, #0x14]
00000000004f10d8	cbz	w1, 0x4f1104
00000000004f10dc	ldr	x0, [x22, #0x8]
00000000004f10e0	bl	__ZNK2cs9csElement10GetIsotopeEi
00000000004f10e4	cbz	x0, 0x4f1114
00000000004f10e8	ldrsb	w8, [x0, #0x37]
00000000004f10ec	tbnz	w8, #0x1f, 0x4f110c
00000000004f10f0	and	x8, x8, #0xff
00000000004f10f4	cbz	x8, 0x4f1114
00000000004f10f8	add	x1, x0, #0x20
00000000004f10fc	add	x0, sp, #0x40
00000000004f1100	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000004f1104	mov	w23, #0x0
00000000004f1108	b	0x4f1230
00000000004f110c	ldr	x8, [x0, #0x28]
00000000004f1110	cbnz	x8, 0x4f10f8
00000000004f1114	cbz	w23, 0x4f11a4
00000000004f1118	ldrsb	w8, [x20, #0x17]
00000000004f111c	tbnz	w8, #0x1f, 0x4f1130
00000000004f1120	mov	x9, x20
00000000004f1124	and	x8, x8, #0xff
00000000004f1128	cbnz	w8, 0x4f113c
00000000004f112c	b	0x4f11a0
00000000004f1130	ldr	x8, [x20, #0x8]
00000000004f1134	cbz	x8, 0x4f11a0
00000000004f1138	ldr	x9, [x20]
00000000004f113c	mov	w23, #0x0
00000000004f1140	add	x8, x8, x9
00000000004f1144	ldurb	w8, [x8, #-0x1]
00000000004f1148	cmp	w8, #0x28
00000000004f114c	mov	w9, #0x1
00000000004f1150	lsl	x9, x9, x8
00000000004f1154	mov	x10, #0x3e00
00000000004f1158	movk	x10, #0x101, lsl #32
00000000004f115c	and	x9, x9, x10
00000000004f1160	ccmp	x9, #0x0, #0x4, ls
00000000004f1164	b.ne	0x4f11a4
00000000004f1168	cmp	w8, #0x5b
00000000004f116c	b.eq	0x4f11a4
00000000004f1170	cmp	w8, #0x7b
00000000004f1174	b.eq	0x4f11a4
00000000004f1178	adrp	x1, 1065 ; 0x91a000
00000000004f117c	add	x1, x1, #0x5df ; literal pool for: "("
00000000004f1180	mov	x0, x20
00000000004f1184	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000004f1188	ldp	x23, x8, [x19, #0x8]
00000000004f118c	cmp	x23, x8
00000000004f1190	b.hs	0x4f1494
00000000004f1194	strb	wzr, [x23], #0x1
00000000004f1198	str	x23, [x19, #0x8]
00000000004f119c	b	0x4f152c
00000000004f11a0	mov	w23, #0x0
00000000004f11a4	ldr	w0, [x22, #0x14]
00000000004f11a8	add	x22, sp, #0x20
00000000004f11ac	add	x8, sp, #0x20
00000000004f11b0	mov	x1, #0x0
00000000004f11b4	bl	__ZN2cs8NumToStrEiPKc
00000000004f11b8	ldrb	w8, [sp, #0x37]
00000000004f11bc	sxtb	w9, w8
00000000004f11c0	ldp	x10, x11, [sp, #0x20]
00000000004f11c4	cmp	w9, #0x0
00000000004f11c8	csel	x1, x10, x22, lt
00000000004f11cc	csel	x2, x11, x8, lt
00000000004f11d0	mov	x0, x20
00000000004f11d4	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000004f11d8	ldrsb	w8, [sp, #0x37]
00000000004f11dc	tbz	w8, #0x1f, 0x4f11e8
00000000004f11e0	ldr	x0, [sp, #0x20]
00000000004f11e4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004f11e8	ldrb	w8, [x20, #0x17]
00000000004f11ec	sxtb	w9, w8
00000000004f11f0	ldr	x10, [x20, #0x8]
00000000004f11f4	cmp	w9, #0x0
00000000004f11f8	csel	x8, x10, x8, lt
00000000004f11fc	mov	w9, #0x40
00000000004f1200	strb	w9, [sp, #0x20]
00000000004f1204	ldp	x9, x10, [x19]
00000000004f1208	sub	x10, x10, x9
00000000004f120c	subs	x1, x8, x10
00000000004f1210	b.ls	0x4f1224
00000000004f1214	add	x2, sp, #0x20
00000000004f1218	mov	x0, x19
00000000004f121c	bl	__ZNSt3__16vectorIhNS_9allocatorIhEEE8__appendEmRKh
00000000004f1220	b	0x4f1230
00000000004f1224	b.hs	0x4f1230
00000000004f1228	add	x8, x9, x8
00000000004f122c	str	x8, [x19, #0x8]
00000000004f1230	ldrb	w8, [sp, #0x57]
00000000004f1234	sxtb	w9, w8
00000000004f1238	ldp	x10, x11, [sp, #0x40]
00000000004f123c	cmp	w9, #0x0
00000000004f1240	add	x9, sp, #0x40
00000000004f1244	csel	x1, x10, x9, lt
00000000004f1248	csel	x2, x11, x8, lt
00000000004f124c	mov	x0, x20
00000000004f1250	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000004f1254	cbz	w23, 0x4f1268
00000000004f1258	adrp	x1, 1061 ; 0x916000
00000000004f125c	add	x1, x1, #0x395 ; literal pool for: ")"
00000000004f1260	mov	x0, x20
00000000004f1264	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000004f1268	ldrb	w8, [x20, #0x17]
00000000004f126c	sxtb	w9, w8
00000000004f1270	ldr	x10, [x20, #0x8]
00000000004f1274	cmp	w9, #0x0
00000000004f1278	csel	x8, x10, x8, lt
00000000004f127c	strb	wzr, [sp, #0x20]
00000000004f1280	ldp	x9, x10, [x19]
00000000004f1284	sub	x10, x10, x9
00000000004f1288	subs	x1, x8, x10
00000000004f128c	b.ls	0x4f12a0
00000000004f1290	add	x2, sp, #0x20
00000000004f1294	mov	x0, x19
00000000004f1298	bl	__ZNSt3__16vectorIhNS_9allocatorIhEEE8__appendEmRKh
00000000004f129c	b	0x4f12ac
00000000004f12a0	b.hs	0x4f12ac
00000000004f12a4	add	x8, x9, x8
00000000004f12a8	str	x8, [x19, #0x8]
00000000004f12ac	ldur	d0, [x29, #-0x48]
00000000004f12b0	cmp	w21, #0x0
00000000004f12b4	b.gt	0x4f12c4
00000000004f12b8	fmov	d1, #1.00000000
00000000004f12bc	fcmp	d0, d1
00000000004f12c0	b.eq	0x4f1468
00000000004f12c4	fcvtzs	w22, d0
00000000004f12c8	scvtf	d1, w22
00000000004f12cc	fsub	d1, d0, d1
00000000004f12d0	fcmp	d1, #0.0
00000000004f12d4	b.ne	0x4f136c
00000000004f12d8	bl	0x889634 ; symbol stub for: _log10
00000000004f12dc	fcvtzs	w8, d0
00000000004f12e0	add	w9, w8, #0x1
00000000004f12e4	cmp	w9, w21
00000000004f12e8	csinc	w21, w21, w8, le
00000000004f12ec	ldrb	w8, [x20, #0x17]
00000000004f12f0	sxtb	w9, w8
00000000004f12f4	ldr	x10, [x20, #0x8]
00000000004f12f8	cmp	w9, #0x0
00000000004f12fc	csel	x23, x10, x8, lt
00000000004f1300	add	w8, w21, w23
00000000004f1304	sxtw	x1, w8
00000000004f1308	mov	x0, x20
00000000004f130c	mov	w2, #0x30
00000000004f1310	bl	0x888d4c ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6resizeEmc
00000000004f1314	cmp	w22, #0x1
00000000004f1318	b.lt	0x4f1420
00000000004f131c	sxtw	x8, w21
00000000004f1320	add	x8, x8, w23, sxtw
00000000004f1324	sub	x8, x8, #0x1
00000000004f1328	mov	w9, #0xcccd
00000000004f132c	movk	w9, #0xcccc, lsl #16
00000000004f1330	mov	w10, #0xa
00000000004f1334	umull	x11, w22, w9
00000000004f1338	lsr	x11, x11, #35
00000000004f133c	msub	w12, w11, w10, w22
00000000004f1340	orr	w12, w12, #0x30
00000000004f1344	ldrsb	w13, [x20, #0x17]
00000000004f1348	ldr	x14, [x20]
00000000004f134c	cmp	w13, #0x0
00000000004f1350	csel	x13, x14, x20, lt
00000000004f1354	strb	w12, [x13, x8]
00000000004f1358	sub	x8, x8, #0x1
00000000004f135c	cmp	w22, #0xa
00000000004f1360	mov	x22, x11
00000000004f1364	b.hs	0x4f1334
00000000004f1368	b	0x4f1420
00000000004f136c	add	x8, sp, #0x20
00000000004f1370	sub	x0, x29, #0x48
00000000004f1374	mov	x1, #0x0
00000000004f1378	bl	__ZN2cs8NumToStrERKdPKc
00000000004f137c	ldrsb	w9, [sp, #0x37]
00000000004f1380	cmp	w9, #0x0
00000000004f1384	cset	w8, lt
00000000004f1388	ldr	x10, [sp, #0x28]
00000000004f138c	and	x9, x9, #0xff
00000000004f1390	csel	x2, x10, x9, lt
00000000004f1394	cmp	x2, w21, sxtw
00000000004f1398	b.hs	0x4f13f8
00000000004f139c	sxtw	x22, w21
00000000004f13a0	adrp	x21, 1063 ; 0x918000
00000000004f13a4	add	x21, x21, #0x62e ; literal pool for: "0"
00000000004f13a8	add	x8, sp, #0x8
00000000004f13ac	add	x1, sp, #0x20
00000000004f13b0	mov	x0, x21
00000000004f13b4	bl	0x8891e4 ; symbol stub for: __ZNSt3__1plIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_12basic_stringIT_T0_T1_EEPKS6_RKS9_
00000000004f13b8	ldrsb	w8, [sp, #0x37]
00000000004f13bc	tbz	w8, #0x1f, 0x4f13c8
00000000004f13c0	ldr	x0, [sp, #0x20]
00000000004f13c4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004f13c8	ldur	q0, [sp, #0x8]
00000000004f13cc	str	q0, [sp, #0x20]
00000000004f13d0	ldr	x8, [sp, #0x18]
00000000004f13d4	str	x8, [sp, #0x30]
00000000004f13d8	ldrsb	w9, [sp, #0x37]
00000000004f13dc	cmp	w9, #0x0
00000000004f13e0	cset	w8, lt
00000000004f13e4	ldr	x10, [sp, #0x28]
00000000004f13e8	and	x9, x9, #0xff
00000000004f13ec	csel	x2, x10, x9, lt
00000000004f13f0	cmp	x2, x22
00000000004f13f4	b.lo	0x4f13a8
00000000004f13f8	ldr	x9, [sp, #0x20]
00000000004f13fc	cmp	w8, #0x0
00000000004f1400	add	x8, sp, #0x20
00000000004f1404	csel	x1, x9, x8, ne
00000000004f1408	mov	x0, x20
00000000004f140c	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000004f1410	ldrsb	w8, [sp, #0x37]
00000000004f1414	tbz	w8, #0x1f, 0x4f1420
00000000004f1418	ldr	x0, [sp, #0x20]
00000000004f141c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004f1420	ldrb	w8, [x20, #0x17]
00000000004f1424	sxtb	w9, w8
00000000004f1428	ldr	x10, [x20, #0x8]
00000000004f142c	cmp	w9, #0x0
00000000004f1430	csel	x8, x10, x8, lt
00000000004f1434	mov	w9, #0x20
00000000004f1438	strb	w9, [sp, #0x20]
00000000004f143c	ldp	x9, x10, [x19]
00000000004f1440	sub	x10, x10, x9
00000000004f1444	subs	x1, x8, x10
00000000004f1448	b.ls	0x4f145c
00000000004f144c	add	x2, sp, #0x20
00000000004f1450	mov	x0, x19
; ... (truncated 83 instructions)
```

### `cs::HasAtomOverlap(ccMolecule const&)`

- **符号原名**：`__ZN2cs14HasAtomOverlapERK10ccMolecule`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：327 行

```asm
00000000006bd85c	sub	sp, sp, #0xc0
00000000006bd860	stp	d9, d8, [sp, #0x50]
00000000006bd864	stp	x28, x27, [sp, #0x60]
00000000006bd868	stp	x26, x25, [sp, #0x70]
00000000006bd86c	stp	x24, x23, [sp, #0x80]
00000000006bd870	stp	x22, x21, [sp, #0x90]
00000000006bd874	stp	x20, x19, [sp, #0xa0]
00000000006bd878	stp	x29, x30, [sp, #0xb0]
00000000006bd87c	add	x29, sp, #0xb0
00000000006bd880	mov	x19, x0
00000000006bd884	ldr	x8, [x0]
00000000006bd888	ldr	x8, [x8, #0xc0]
00000000006bd88c	mov	x1, #0x0
00000000006bd890	mov	w2, #0x0
00000000006bd894	blr	x8
00000000006bd898	fmov	d1, #0.50000000
00000000006bd89c	fmul	d8, d0, d1
00000000006bd8a0	add	x8, sp, #0x8
00000000006bd8a4	add	x21, x8, #0x8
00000000006bd8a8	stp	xzr, xzr, [sp, #0x10]
00000000006bd8ac	str	x21, [sp, #0x8]
00000000006bd8b0	fcmp	d8, #0.0
00000000006bd8b4	b.ne	0x6bd90c
00000000006bd8b8	add	x8, sp, #0x30
00000000006bd8bc	stp	xzr, xzr, [sp, #0x38]
00000000006bd8c0	add	x8, x8, #0x8
00000000006bd8c4	str	x8, [sp, #0x30]
00000000006bd8c8	ldr	x1, [sp, #0x38]
00000000006bd8cc	add	x0, sp, #0x30
00000000006bd8d0	bl	__ZNSt3__16__treeINS_4pairIiiEENS_4lessIS2_EENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000006bd8d4	mov	w19, #0x0
00000000006bd8d8	ldr	x1, [sp, #0x10]
00000000006bd8dc	add	x0, sp, #0x8
00000000006bd8e0	bl	__ZNSt3__16__treeINS_12__value_typeINS_4pairIiiEENS_3setIiNS_4lessIiEENS_9allocatorIiEEEEEENS_19__map_value_compareIS3_SA_NS5_IS3_EELb1EEENS7_ISA_EEE7destroyEPNS_11__tree_nodeISA_PvEE
00000000006bd8e4	mov	x0, x19
00000000006bd8e8	ldp	x29, x30, [sp, #0xb0]
00000000006bd8ec	ldp	x20, x19, [sp, #0xa0]
00000000006bd8f0	ldp	x22, x21, [sp, #0x90]
00000000006bd8f4	ldp	x24, x23, [sp, #0x80]
00000000006bd8f8	ldp	x26, x25, [sp, #0x70]
00000000006bd8fc	ldp	x28, x27, [sp, #0x60]
00000000006bd900	ldp	d9, d8, [sp, #0x50]
00000000006bd904	add	sp, sp, #0xc0
00000000006bd908	ret
00000000006bd90c	mov	w23, #0x0
00000000006bd910	add	x22, sp, #0x48
00000000006bd914	adrp	x20, 743 ; 0x9a4000
00000000006bd918	ldr	x20, [x20, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000006bd91c	str	w23, [sp, #0x24]
00000000006bd920	ldr	x8, [x19]
00000000006bd924	ldr	x8, [x8, #0x130]
00000000006bd928	mov	x0, x19
00000000006bd92c	blr	x8
00000000006bd930	cmp	w23, w0
00000000006bd934	b.ge	0x6bdb68
00000000006bd938	ldr	w1, [sp, #0x24]
00000000006bd93c	ldr	x8, [x19]
00000000006bd940	ldr	x8, [x8, #0x198]
00000000006bd944	mov	x0, x19
00000000006bd948	blr	x8
00000000006bd94c	cbz	x0, 0x6bdb5c
00000000006bd950	ldp	d0, d1, [x0, #0x18]
00000000006bd954	fdiv	d0, d0, d8
00000000006bd958	fcvtas	w25, d0
00000000006bd95c	fdiv	d0, d1, d8
00000000006bd960	fcvtas	w26, d0
00000000006bd964	mov	x8, x25
00000000006bd968	bfi	x8, x26, #32, #32
00000000006bd96c	str	x8, [sp, #0x48]
00000000006bd970	str	x22, [sp, #0x30]
00000000006bd974	add	x0, sp, #0x8
00000000006bd978	add	x1, sp, #0x48
00000000006bd97c	add	x3, sp, #0x30
00000000006bd980	add	x4, sp, #0x28
00000000006bd984	mov	x2, x20
00000000006bd988	bl	__ZNSt3__16__treeINS_12__value_typeINS_4pairIiiEENS_3setIiNS_4lessIiEENS_9allocatorIiEEEEEENS_19__map_value_compareIS3_SA_NS5_IS3_EELb1EEENS7_ISA_EEE25__emplace_unique_key_argsIS3_JRKNS_21piecewise_construct_tENS_5tupleIJOS3_EEENSK_IJEEEEEENS2_INS_15__tree_iteratorISA_PNS_11__tree_nodeISA_PvEElEEbEERKT_DpOT0_
00000000006bd98c	add	x0, x0, #0x28
00000000006bd990	add	x1, sp, #0x24
00000000006bd994	add	x2, sp, #0x24
00000000006bd998	bl	__ZNSt3__16__treeIiNS_4lessIiEENS_9allocatorIiEEE25__emplace_unique_key_argsIiJRKiEEENS_4pairINS_15__tree_iteratorIiPNS_11__tree_nodeIiPvEElEEbEERKT_DpOT0_
00000000006bd99c	lsl	x27, x26, #32
00000000006bd9a0	add	w23, w25, #0x1
00000000006bd9a4	orr	x8, x27, x23
00000000006bd9a8	str	x8, [sp, #0x48]
00000000006bd9ac	str	x22, [sp, #0x30]
00000000006bd9b0	add	x0, sp, #0x8
00000000006bd9b4	add	x1, sp, #0x48
00000000006bd9b8	add	x3, sp, #0x30
00000000006bd9bc	add	x4, sp, #0x28
00000000006bd9c0	mov	x2, x20
00000000006bd9c4	bl	__ZNSt3__16__treeINS_12__value_typeINS_4pairIiiEENS_3setIiNS_4lessIiEENS_9allocatorIiEEEEEENS_19__map_value_compareIS3_SA_NS5_IS3_EELb1EEENS7_ISA_EEE25__emplace_unique_key_argsIS3_JRKNS_21piecewise_construct_tENS_5tupleIJOS3_EEENSK_IJEEEEEENS2_INS_15__tree_iteratorISA_PNS_11__tree_nodeISA_PvEElEEbEERKT_DpOT0_
00000000006bd9c8	add	x0, x0, #0x28
00000000006bd9cc	add	x1, sp, #0x24
00000000006bd9d0	add	x2, sp, #0x24
00000000006bd9d4	bl	__ZNSt3__16__treeIiNS_4lessIiEENS_9allocatorIiEEE25__emplace_unique_key_argsIiJRKiEEENS_4pairINS_15__tree_iteratorIiPNS_11__tree_nodeIiPvEElEEbEERKT_DpOT0_
00000000006bd9d8	sub	w24, w25, #0x1
00000000006bd9dc	orr	x8, x27, x24
00000000006bd9e0	str	x8, [sp, #0x48]
00000000006bd9e4	str	x22, [sp, #0x30]
00000000006bd9e8	add	x0, sp, #0x8
00000000006bd9ec	add	x1, sp, #0x48
00000000006bd9f0	add	x3, sp, #0x30
00000000006bd9f4	add	x4, sp, #0x28
00000000006bd9f8	mov	x2, x20
00000000006bd9fc	bl	__ZNSt3__16__treeINS_12__value_typeINS_4pairIiiEENS_3setIiNS_4lessIiEENS_9allocatorIiEEEEEENS_19__map_value_compareIS3_SA_NS5_IS3_EELb1EEENS7_ISA_EEE25__emplace_unique_key_argsIS3_JRKNS_21piecewise_construct_tENS_5tupleIJOS3_EEENSK_IJEEEEEENS2_INS_15__tree_iteratorISA_PNS_11__tree_nodeISA_PvEElEEbEERKT_DpOT0_
00000000006bda00	add	x0, x0, #0x28
00000000006bda04	add	x1, sp, #0x24
00000000006bda08	add	x2, sp, #0x24
00000000006bda0c	bl	__ZNSt3__16__treeIiNS_4lessIiEENS_9allocatorIiEEE25__emplace_unique_key_argsIiJRKiEEENS_4pairINS_15__tree_iteratorIiPNS_11__tree_nodeIiPvEElEEbEERKT_DpOT0_
00000000006bda10	add	w27, w26, #0x1
00000000006bda14	mov	x8, x25
00000000006bda18	bfi	x8, x27, #32, #32
00000000006bda1c	str	x8, [sp, #0x48]
00000000006bda20	str	x22, [sp, #0x30]
00000000006bda24	add	x0, sp, #0x8
00000000006bda28	add	x1, sp, #0x48
00000000006bda2c	add	x3, sp, #0x30
00000000006bda30	add	x4, sp, #0x28
00000000006bda34	mov	x2, x20
00000000006bda38	bl	__ZNSt3__16__treeINS_12__value_typeINS_4pairIiiEENS_3setIiNS_4lessIiEENS_9allocatorIiEEEEEENS_19__map_value_compareIS3_SA_NS5_IS3_EELb1EEENS7_ISA_EEE25__emplace_unique_key_argsIS3_JRKNS_21piecewise_construct_tENS_5tupleIJOS3_EEENSK_IJEEEEEENS2_INS_15__tree_iteratorISA_PNS_11__tree_nodeISA_PvEElEEbEERKT_DpOT0_
00000000006bda3c	add	x0, x0, #0x28
00000000006bda40	add	x1, sp, #0x24
00000000006bda44	add	x2, sp, #0x24
00000000006bda48	bl	__ZNSt3__16__treeIiNS_4lessIiEENS_9allocatorIiEEE25__emplace_unique_key_argsIiJRKiEEENS_4pairINS_15__tree_iteratorIiPNS_11__tree_nodeIiPvEElEEbEERKT_DpOT0_
00000000006bda4c	sub	w26, w26, #0x1
00000000006bda50	bfi	x25, x26, #32, #32
00000000006bda54	str	x25, [sp, #0x48]
00000000006bda58	str	x22, [sp, #0x30]
00000000006bda5c	add	x0, sp, #0x8
00000000006bda60	add	x1, sp, #0x48
00000000006bda64	add	x3, sp, #0x30
00000000006bda68	add	x4, sp, #0x28
00000000006bda6c	mov	x2, x20
00000000006bda70	bl	__ZNSt3__16__treeINS_12__value_typeINS_4pairIiiEENS_3setIiNS_4lessIiEENS_9allocatorIiEEEEEENS_19__map_value_compareIS3_SA_NS5_IS3_EELb1EEENS7_ISA_EEE25__emplace_unique_key_argsIS3_JRKNS_21piecewise_construct_tENS_5tupleIJOS3_EEENSK_IJEEEEEENS2_INS_15__tree_iteratorISA_PNS_11__tree_nodeISA_PvEElEEbEERKT_DpOT0_
00000000006bda74	add	x0, x0, #0x28
00000000006bda78	add	x1, sp, #0x24
00000000006bda7c	add	x2, sp, #0x24
00000000006bda80	bl	__ZNSt3__16__treeIiNS_4lessIiEENS_9allocatorIiEEE25__emplace_unique_key_argsIiJRKiEEENS_4pairINS_15__tree_iteratorIiPNS_11__tree_nodeIiPvEElEEbEERKT_DpOT0_
00000000006bda84	lsl	x25, x26, #32
00000000006bda88	orr	x8, x25, x23
00000000006bda8c	str	x8, [sp, #0x48]
00000000006bda90	str	x22, [sp, #0x30]
00000000006bda94	add	x0, sp, #0x8
00000000006bda98	add	x1, sp, #0x48
00000000006bda9c	add	x3, sp, #0x30
00000000006bdaa0	add	x4, sp, #0x28
00000000006bdaa4	mov	x2, x20
00000000006bdaa8	bl	__ZNSt3__16__treeINS_12__value_typeINS_4pairIiiEENS_3setIiNS_4lessIiEENS_9allocatorIiEEEEEENS_19__map_value_compareIS3_SA_NS5_IS3_EELb1EEENS7_ISA_EEE25__emplace_unique_key_argsIS3_JRKNS_21piecewise_construct_tENS_5tupleIJOS3_EEENSK_IJEEEEEENS2_INS_15__tree_iteratorISA_PNS_11__tree_nodeISA_PvEElEEbEERKT_DpOT0_
00000000006bdaac	add	x0, x0, #0x28
00000000006bdab0	add	x1, sp, #0x24
00000000006bdab4	add	x2, sp, #0x24
00000000006bdab8	bl	__ZNSt3__16__treeIiNS_4lessIiEENS_9allocatorIiEEE25__emplace_unique_key_argsIiJRKiEEENS_4pairINS_15__tree_iteratorIiPNS_11__tree_nodeIiPvEElEEbEERKT_DpOT0_
00000000006bdabc	orr	x8, x25, x24
00000000006bdac0	str	x8, [sp, #0x48]
00000000006bdac4	str	x22, [sp, #0x30]
00000000006bdac8	add	x0, sp, #0x8
00000000006bdacc	add	x1, sp, #0x48
00000000006bdad0	add	x3, sp, #0x30
00000000006bdad4	add	x4, sp, #0x28
00000000006bdad8	mov	x2, x20
00000000006bdadc	bl	__ZNSt3__16__treeINS_12__value_typeINS_4pairIiiEENS_3setIiNS_4lessIiEENS_9allocatorIiEEEEEENS_19__map_value_compareIS3_SA_NS5_IS3_EELb1EEENS7_ISA_EEE25__emplace_unique_key_argsIS3_JRKNS_21piecewise_construct_tENS_5tupleIJOS3_EEENSK_IJEEEEEENS2_INS_15__tree_iteratorISA_PNS_11__tree_nodeISA_PvEElEEbEERKT_DpOT0_
00000000006bdae0	add	x0, x0, #0x28
00000000006bdae4	add	x1, sp, #0x24
00000000006bdae8	add	x2, sp, #0x24
00000000006bdaec	bl	__ZNSt3__16__treeIiNS_4lessIiEENS_9allocatorIiEEE25__emplace_unique_key_argsIiJRKiEEENS_4pairINS_15__tree_iteratorIiPNS_11__tree_nodeIiPvEElEEbEERKT_DpOT0_
00000000006bdaf0	lsl	x25, x27, #32
00000000006bdaf4	orr	x8, x25, x23
00000000006bdaf8	str	x8, [sp, #0x48]
00000000006bdafc	str	x22, [sp, #0x30]
00000000006bdb00	add	x0, sp, #0x8
00000000006bdb04	add	x1, sp, #0x48
00000000006bdb08	add	x3, sp, #0x30
00000000006bdb0c	add	x4, sp, #0x28
00000000006bdb10	mov	x2, x20
00000000006bdb14	bl	__ZNSt3__16__treeINS_12__value_typeINS_4pairIiiEENS_3setIiNS_4lessIiEENS_9allocatorIiEEEEEENS_19__map_value_compareIS3_SA_NS5_IS3_EELb1EEENS7_ISA_EEE25__emplace_unique_key_argsIS3_JRKNS_21piecewise_construct_tENS_5tupleIJOS3_EEENSK_IJEEEEEENS2_INS_15__tree_iteratorISA_PNS_11__tree_nodeISA_PvEElEEbEERKT_DpOT0_
00000000006bdb18	add	x0, x0, #0x28
00000000006bdb1c	add	x1, sp, #0x24
00000000006bdb20	add	x2, sp, #0x24
00000000006bdb24	bl	__ZNSt3__16__treeIiNS_4lessIiEENS_9allocatorIiEEE25__emplace_unique_key_argsIiJRKiEEENS_4pairINS_15__tree_iteratorIiPNS_11__tree_nodeIiPvEElEEbEERKT_DpOT0_
00000000006bdb28	orr	x8, x25, x24
00000000006bdb2c	str	x8, [sp, #0x48]
00000000006bdb30	str	x22, [sp, #0x30]
00000000006bdb34	add	x0, sp, #0x8
00000000006bdb38	add	x1, sp, #0x48
00000000006bdb3c	add	x3, sp, #0x30
00000000006bdb40	add	x4, sp, #0x28
00000000006bdb44	mov	x2, x20
00000000006bdb48	bl	__ZNSt3__16__treeINS_12__value_typeINS_4pairIiiEENS_3setIiNS_4lessIiEENS_9allocatorIiEEEEEENS_19__map_value_compareIS3_SA_NS5_IS3_EELb1EEENS7_ISA_EEE25__emplace_unique_key_argsIS3_JRKNS_21piecewise_construct_tENS_5tupleIJOS3_EEENSK_IJEEEEEENS2_INS_15__tree_iteratorISA_PNS_11__tree_nodeISA_PvEElEEbEERKT_DpOT0_
00000000006bdb4c	add	x0, x0, #0x28
00000000006bdb50	add	x1, sp, #0x24
00000000006bdb54	add	x2, sp, #0x24
00000000006bdb58	bl	__ZNSt3__16__treeIiNS_4lessIiEENS_9allocatorIiEEE25__emplace_unique_key_argsIiJRKiEEENS_4pairINS_15__tree_iteratorIiPNS_11__tree_nodeIiPvEElEEbEERKT_DpOT0_
00000000006bdb5c	ldr	w8, [sp, #0x24]
00000000006bdb60	add	w23, w8, #0x1
00000000006bdb64	b	0x6bd91c
00000000006bdb68	ldr	x20, [sp, #0x8]
00000000006bdb6c	add	x8, sp, #0x30
00000000006bdb70	add	x22, x8, #0x8
00000000006bdb74	stp	xzr, xzr, [sp, #0x38]
00000000006bdb78	str	x22, [sp, #0x30]
00000000006bdb7c	cmp	x20, x21
00000000006bdb80	b.eq	0x6bd8c8
00000000006bdb84	fmul	d8, d8, d8
00000000006bdb88	ldr	x24, [x20, #0x28]
00000000006bdb8c	add	x23, x20, #0x30
00000000006bdb90	cmp	x24, x23
00000000006bdb94	b.eq	0x6bdc30
00000000006bdb98	mov	x25, x24
00000000006bdb9c	ldr	x8, [x25, #0x8]
00000000006bdba0	mov	x9, x25
00000000006bdba4	cbz	x8, 0x6bdbb8
00000000006bdba8	mov	x25, x8
00000000006bdbac	ldr	x8, [x8]
00000000006bdbb0	cbnz	x8, 0x6bdba8
00000000006bdbb4	b	0x6bdbcc
00000000006bdbb8	ldr	x25, [x9, #0x10]
00000000006bdbbc	ldr	x8, [x25]
00000000006bdbc0	cmp	x8, x9
00000000006bdbc4	mov	x9, x25
00000000006bdbc8	b.ne	0x6bdbb8
00000000006bdbcc	cmp	x25, x23
00000000006bdbd0	b.eq	0x6bdbf8
00000000006bdbd4	ldr	w8, [x24, #0x1c]
00000000006bdbd8	ldr	w9, [x25, #0x1c]
00000000006bdbdc	bfi	x8, x9, #32, #32
00000000006bdbe0	str	x8, [sp, #0x48]
00000000006bdbe4	add	x0, sp, #0x30
00000000006bdbe8	add	x1, sp, #0x48
00000000006bdbec	add	x2, sp, #0x48
00000000006bdbf0	bl	__ZNSt3__16__treeINS_4pairIiiEENS_4lessIS2_EENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JS2_EEENS1_INS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
00000000006bdbf4	b	0x6bdb9c
00000000006bdbf8	ldr	x9, [x24, #0x8]
00000000006bdbfc	cbz	x9, 0x6bdc10
00000000006bdc00	mov	x8, x9
00000000006bdc04	ldr	x9, [x9]
00000000006bdc08	cbnz	x9, 0x6bdc00
00000000006bdc0c	b	0x6bdc24
00000000006bdc10	ldr	x8, [x24, #0x10]
00000000006bdc14	ldr	x9, [x8]
00000000006bdc18	cmp	x9, x24
00000000006bdc1c	mov	x24, x8
00000000006bdc20	b.ne	0x6bdc10
00000000006bdc24	mov	x24, x8
00000000006bdc28	cmp	x8, x23
00000000006bdc2c	b.ne	0x6bdb98
00000000006bdc30	ldr	x9, [x20, #0x8]
00000000006bdc34	cbz	x9, 0x6bdc48
00000000006bdc38	mov	x8, x9
00000000006bdc3c	ldr	x9, [x9]
00000000006bdc40	cbnz	x9, 0x6bdc38
; ... (truncated 77 instructions)
```

### `cs::csFormulaProperties::GetMOverZ(int) const`

- **符号原名**：`__ZNK2cs19csFormulaProperties9GetMOverZEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：317 行

```asm
00000000004f390c	stp	d15, d14, [sp, #-0xa0]!
00000000004f3910	stp	d13, d12, [sp, #0x10]
00000000004f3914	stp	d11, d10, [sp, #0x20]
00000000004f3918	stp	d9, d8, [sp, #0x30]
00000000004f391c	stp	x28, x27, [sp, #0x40]
00000000004f3920	stp	x26, x25, [sp, #0x50]
00000000004f3924	stp	x24, x23, [sp, #0x60]
00000000004f3928	stp	x22, x21, [sp, #0x70]
00000000004f392c	stp	x20, x19, [sp, #0x80]
00000000004f3930	stp	x29, x30, [sp, #0x90]
00000000004f3934	add	x29, sp, #0x90
00000000004f3938	sub	sp, sp, #0x190
00000000004f393c	mov	x21, x1
00000000004f3940	mov	x20, x0
00000000004f3944	stur	w1, [x29, #-0xac]
00000000004f3948	mov	x8, x0
00000000004f394c	ldr	x9, [x8, #0x80]!
00000000004f3950	sub	x19, x8, #0x8
00000000004f3954	cbz	x9, 0x4f398c
00000000004f3958	mov	x10, x8
00000000004f395c	ldr	w11, [x9, #0x20]
00000000004f3960	add	x12, x9, #0x8
00000000004f3964	cmp	w11, w21
00000000004f3968	csel	x11, x12, x9, lt
00000000004f396c	csel	x10, x10, x9, lt
00000000004f3970	ldr	x9, [x11]
00000000004f3974	cbnz	x9, 0x4f395c
00000000004f3978	cmp	x10, x8
00000000004f397c	b.eq	0x4f398c
00000000004f3980	ldr	w8, [x10, #0x20]
00000000004f3984	cmp	w8, w21
00000000004f3988	b.le	0x4f3d5c
00000000004f398c	fmov	d0, #1.00000000
00000000004f3990	cmp	w21, #0x1
00000000004f3994	b.lt	0x4f39ac
00000000004f3998	fmov	d1, #10.00000000
00000000004f399c	mov	x8, x21
00000000004f39a0	fdiv	d0, d0, d1
00000000004f39a4	subs	w8, w8, #0x1
00000000004f39a8	b.ne	0x4f39a0
00000000004f39ac	mov	x0, x20
00000000004f39b0	bl	__ZNK2cs19csFormulaProperties8GetMWMapEd
00000000004f39b4	mov	x1, x0
00000000004f39b8	sub	x22, x29, #0xc8
00000000004f39bc	sub	x0, x29, #0xc8
00000000004f39c0	bl	__ZNSt3__13mapIddNS_4lessIdEENS_9allocatorINS_4pairIKddEEEEEC2B8ue170006ERKS8_
00000000004f39c4	ldur	x25, [x29, #-0xc8]
00000000004f39c8	add	x23, x22, #0x8
00000000004f39cc	cmp	x25, x23
00000000004f39d0	b.eq	0x4f3cd8
00000000004f39d4	mov	x8, x25
00000000004f39d8	ldr	x10, [x8, #0x8]
00000000004f39dc	cbz	x10, 0x4f39f0
00000000004f39e0	mov	x9, x10
00000000004f39e4	ldr	x10, [x10]
00000000004f39e8	cbnz	x10, 0x4f39e0
00000000004f39ec	b	0x4f3a04
00000000004f39f0	ldr	x9, [x8, #0x10]
00000000004f39f4	ldr	x10, [x9]
00000000004f39f8	cmp	x10, x8
00000000004f39fc	mov	x8, x9
00000000004f3a00	b.ne	0x4f39f0
00000000004f3a04	mov	x8, x9
00000000004f3a08	cmp	x9, x23
00000000004f3a0c	b.ne	0x4f39d8
00000000004f3a10	sub	x8, x29, #0xe0
00000000004f3a14	stp	xzr, xzr, [x29, #-0xd8]
00000000004f3a18	add	x24, x8, #0x8
00000000004f3a1c	stur	x24, [x29, #-0xe0]
00000000004f3a20	cmp	x25, x23
00000000004f3a24	b.eq	0x4f3ce8
00000000004f3a28	adrp	x22, 1201 ; 0x9a4000
00000000004f3a2c	ldr	x22, [x22, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000004f3a30	ldr	d8, [x25, #0x20]
00000000004f3a34	add	x1, x25, #0x28
00000000004f3a38	str	x1, [sp, #0x38]
00000000004f3a3c	sub	x0, x29, #0xe0
00000000004f3a40	add	x3, sp, #0x38
00000000004f3a44	add	x4, sp, #0x20
00000000004f3a48	mov	x2, x22
00000000004f3a4c	bl	__ZNSt3__16__treeINS_12__value_typeIddEENS_19__map_value_compareIdS2_NS_7greaterIdEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIdJRKNS_21piecewise_construct_tENS_5tupleIJRKdEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
00000000004f3a50	str	d8, [x0, #0x28]
00000000004f3a54	ldr	x9, [x25, #0x8]
00000000004f3a58	cbz	x9, 0x4f3a6c
00000000004f3a5c	mov	x8, x9
00000000004f3a60	ldr	x9, [x9]
00000000004f3a64	cbnz	x9, 0x4f3a5c
00000000004f3a68	b	0x4f3a80
00000000004f3a6c	ldr	x8, [x25, #0x10]
00000000004f3a70	ldr	x9, [x8]
00000000004f3a74	cmp	x9, x25
00000000004f3a78	mov	x25, x8
00000000004f3a7c	b.ne	0x4f3a6c
00000000004f3a80	mov	x25, x8
00000000004f3a84	cmp	x8, x23
00000000004f3a88	b.ne	0x4f3a30
00000000004f3a8c	ldur	x8, [x29, #-0xd0]
00000000004f3a90	cbz	x8, 0x4f3ce8
00000000004f3a94	add	x0, sp, #0x38
00000000004f3a98	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006Ev
00000000004f3a9c	ldur	x27, [x29, #-0xe0]
00000000004f3aa0	cmp	x27, x24
00000000004f3aa4	b.eq	0x4f3bf0
00000000004f3aa8	ldr	d10, [x27, #0x20]
00000000004f3aac	sxtw	x25, w21
00000000004f3ab0	mov	w26, #0x1
00000000004f3ab4	adrp	x8, 1140 ; 0x967000
00000000004f3ab8	ldr	d11, [x8, #0xd40]
00000000004f3abc	mov	x28, #0x4059000000000000
00000000004f3ac0	fmov	d12, #10.00000000
00000000004f3ac4	adrp	x8, 1126 ; 0x959000
00000000004f3ac8	ldr	d13, [x8, #0x550]
00000000004f3acc	fmov	d14, #1.00000000
00000000004f3ad0	adrp	x21, 1060 ; 0x917000
00000000004f3ad4	add	x21, x21, #0x12b ; literal pool for: " ("
00000000004f3ad8	add	x23, sp, #0x38
00000000004f3adc	adrp	x22, 1080 ; 0x92b000
00000000004f3ae0	add	x22, x22, #0xb74 ; literal pool for: "%)"
00000000004f3ae4	mov	w8, #0x1
00000000004f3ae8	ldr	d0, [x20, #0x38]
00000000004f3aec	ldp	d2, d1, [x27, #0x20]
00000000004f3af0	fmadd	d1, d0, d11, d1
00000000004f3af4	fcmp	d0, #0.0
00000000004f3af8	fabs	d0, d0
00000000004f3afc	fdiv	d0, d1, d0
00000000004f3b00	fcsel	d9, d1, d0, eq
00000000004f3b04	fdiv	d0, d2, d10
00000000004f3b08	fmov	d1, x28
00000000004f3b0c	fmul	d0, d0, d1
00000000004f3b10	fmul	d0, d0, d12
00000000004f3b14	frinta	d0, d0
00000000004f3b18	fmul	d8, d0, d13
00000000004f3b1c	fcmp	d8, d14
00000000004f3b20	b.lt	0x4f3bb8
00000000004f3b24	tbnz	w8, #0x0, 0x4f3b3c
00000000004f3b28	add	x0, sp, #0x38
00000000004f3b2c	adrp	x1, 1058 ; 0x915000
00000000004f3b30	add	x1, x1, #0x8d3 ; literal pool for: ", "
00000000004f3b34	mov	w2, #0x2
00000000004f3b38	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000004f3b3c	ldr	x8, [sp, #0x38]
00000000004f3b40	ldur	x9, [x8, #-0x18]
00000000004f3b44	add	x9, x23, x9
00000000004f3b48	str	x25, [x9, #0x10]
00000000004f3b4c	ldur	x8, [x8, #-0x18]
00000000004f3b50	add	x8, x23, x8
00000000004f3b54	ldr	w9, [x8, #0x8]
00000000004f3b58	orr	w9, w9, #0x4
00000000004f3b5c	str	w9, [x8, #0x8]
00000000004f3b60	add	x0, sp, #0x38
00000000004f3b64	fmov	d0, d9
00000000004f3b68	bl	0x888f68 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEd
00000000004f3b6c	add	x0, sp, #0x38
00000000004f3b70	mov	x1, x21
00000000004f3b74	mov	w2, #0x2
00000000004f3b78	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000004f3b7c	ldr	x8, [x0]
00000000004f3b80	ldur	x9, [x8, #-0x18]
00000000004f3b84	add	x9, x0, x9
00000000004f3b88	str	x26, [x9, #0x10]
00000000004f3b8c	ldur	x8, [x8, #-0x18]
00000000004f3b90	add	x8, x0, x8
00000000004f3b94	ldr	w9, [x8, #0x8]
00000000004f3b98	orr	w9, w9, #0x4
00000000004f3b9c	str	w9, [x8, #0x8]
00000000004f3ba0	fmov	d0, d8
00000000004f3ba4	bl	0x888f68 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEd
00000000004f3ba8	mov	x1, x22
00000000004f3bac	mov	w2, #0x2
00000000004f3bb0	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000004f3bb4	mov	w8, #0x0
00000000004f3bb8	ldr	x10, [x27, #0x8]
00000000004f3bbc	cbz	x10, 0x4f3bd0
00000000004f3bc0	mov	x9, x10
00000000004f3bc4	ldr	x10, [x10]
00000000004f3bc8	cbnz	x10, 0x4f3bc0
00000000004f3bcc	b	0x4f3be4
00000000004f3bd0	ldr	x9, [x27, #0x10]
00000000004f3bd4	ldr	x10, [x9]
00000000004f3bd8	cmp	x10, x27
00000000004f3bdc	mov	x27, x9
00000000004f3be0	b.ne	0x4f3bd0
00000000004f3be4	mov	x27, x9
00000000004f3be8	cmp	x9, x24
00000000004f3bec	b.ne	0x4f3ae8
00000000004f3bf0	add	x8, sp, #0x38
00000000004f3bf4	add	x21, x8, #0x8
00000000004f3bf8	add	x8, sp, #0x8
00000000004f3bfc	mov	x0, x21
00000000004f3c00	bl	__ZNKSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEE3strEv
00000000004f3c04	ldp	x1, x2, [x20, #0xb8]
00000000004f3c08	ldr	x3, [x20, #0xc8]
00000000004f3c0c	add	x8, sp, #0x20
00000000004f3c10	add	x0, sp, #0x8
00000000004f3c14	bl	__ZN2cs18csInternationalizeERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEPKcSA_SA_
00000000004f3c18	sub	x8, x29, #0xac
00000000004f3c1c	stur	x8, [x29, #-0xa0]
00000000004f3c20	adrp	x2, 1201 ; 0x9a4000
00000000004f3c24	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000004f3c28	sub	x1, x29, #0xac
00000000004f3c2c	sub	x3, x29, #0xa0
00000000004f3c30	sub	x4, x29, #0xa8
00000000004f3c34	mov	x0, x19
00000000004f3c38	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEEENS_19__map_value_compareIiS8_NS_4lessIiEELb1EEENS5_IS8_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSJ_IJEEEEEENS_4pairINS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
00000000004f3c3c	add	x20, x0, #0x28
00000000004f3c40	ldrsb	w8, [x0, #0x3f]
00000000004f3c44	tbz	w8, #0x1f, 0x4f3c50
00000000004f3c48	ldr	x0, [x20]
00000000004f3c4c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004f3c50	ldr	q0, [sp, #0x20]
00000000004f3c54	str	q0, [x20]
00000000004f3c58	ldr	x8, [sp, #0x30]
00000000004f3c5c	str	x8, [x20, #0x10]
00000000004f3c60	strb	wzr, [sp, #0x37]
00000000004f3c64	strb	wzr, [sp, #0x20]
00000000004f3c68	ldrsb	w8, [sp, #0x1f]
00000000004f3c6c	tbz	w8, #0x1f, 0x4f3c78
00000000004f3c70	ldr	x0, [sp, #0x8]
00000000004f3c74	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004f3c78	adrp	x20, 1253 ; 0x9d8000
00000000004f3c7c	add	x20, x20, #0x6c8
00000000004f3c80	ldr	x8, [x20]
00000000004f3c84	str	x8, [sp, #0x38]
00000000004f3c88	ldr	x9, [x20, #0x18]
00000000004f3c8c	ldur	x8, [x8, #-0x18]
00000000004f3c90	add	x22, sp, #0x38
00000000004f3c94	str	x9, [x22, x8]
00000000004f3c98	adrp	x8, 1253 ; 0x9d8000
00000000004f3c9c	add	x8, x8, #0x750
00000000004f3ca0	add	x8, x8, #0x10
00000000004f3ca4	str	x8, [sp, #0x40]
00000000004f3ca8	ldrsb	w8, [sp, #0x97]
00000000004f3cac	tbz	w8, #0x1f, 0x4f3cb8
00000000004f3cb0	ldr	x0, [sp, #0x80]
00000000004f3cb4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000004f3cb8	mov	x0, x21
00000000004f3cbc	bl	0x88904c ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEED2Ev
00000000004f3cc0	add	x1, x20, #0x8
00000000004f3cc4	add	x0, sp, #0x38
00000000004f3cc8	bl	0x888f44 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEED2Ev
00000000004f3ccc	add	x0, x22, #0x70
00000000004f3cd0	bl	0x8891c0 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
00000000004f3cd4	b	0x4f3ce8
00000000004f3cd8	sub	x8, x29, #0xe0
00000000004f3cdc	stp	xzr, xzr, [x29, #-0xd8]
00000000004f3ce0	add	x8, x8, #0x8
00000000004f3ce4	stur	x8, [x29, #-0xe0]
00000000004f3ce8	sub	x8, x29, #0xac
00000000004f3cec	str	x8, [sp, #0x38]
00000000004f3cf0	adrp	x2, 1201 ; 0x9a4000
; ... (truncated 67 instructions)
```

### `cs::csVariableTable::FormatOutput(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, char const*) const`

- **符号原名**：`__ZNK2cs15csVariableTable12FormatOutputERKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEEPKc`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：300 行

```asm
00000000006d3180	sub	sp, sp, #0x130
00000000006d3184	stp	x28, x27, [sp, #0xd0]
00000000006d3188	stp	x26, x25, [sp, #0xe0]
00000000006d318c	stp	x24, x23, [sp, #0xf0]
00000000006d3190	stp	x22, x21, [sp, #0x100]
00000000006d3194	stp	x20, x19, [sp, #0x110]
00000000006d3198	stp	x29, x30, [sp, #0x120]
00000000006d319c	add	x29, sp, #0x120
00000000006d31a0	mov	x22, x1
00000000006d31a4	mov	x21, x0
00000000006d31a8	mov	x25, x8
00000000006d31ac	cbz	x2, 0x6d31bc
00000000006d31b0	mov	x19, x2
00000000006d31b4	ldrb	w8, [x2]
00000000006d31b8	cbnz	w8, 0x6d31c4
00000000006d31bc	adrp	x19, 617 ; 0x93c000
00000000006d31c0	add	x19, x19, #0xfe9 ; literal pool for: "___"
00000000006d31c4	mov	x0, x19
00000000006d31c8	bl	0x889ba4 ; symbol stub for: _strlen
00000000006d31cc	mov	x24, x0
00000000006d31d0	sub	x0, x29, #0x70
00000000006d31d4	mov	x1, x19
00000000006d31d8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000006d31dc	adrp	x1, 617 ; 0x93c000
00000000006d31e0	add	x1, x1, #0xfed ; literal pool for: "<[({"
00000000006d31e4	mov	x0, x19
00000000006d31e8	bl	0x889bd4 ; symbol stub for: _strpbrk
00000000006d31ec	cbz	x0, 0x6d32c0
00000000006d31f0	adrp	x1, 580 ; 0x917000
00000000006d31f4	add	x1, x1, #0x84f ; literal pool for: "["
00000000006d31f8	adrp	x2, 580 ; 0x917000
00000000006d31fc	add	x2, x2, #0x857 ; literal pool for: "]"
00000000006d3200	sub	x8, x29, #0x88
00000000006d3204	sub	x0, x29, #0x70
00000000006d3208	mov	w3, #0x1
00000000006d320c	mov	w4, #0x0
00000000006d3210	bl	__ZN2cs11str_replaceERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEPKcSA_NS_11csMatchCaseEb
00000000006d3214	ldursb	w8, [x29, #-0x71]
00000000006d3218	tbz	w8, #0x1f, 0x6d3224
00000000006d321c	ldur	x0, [x29, #-0x88]
00000000006d3220	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006d3224	adrp	x1, 578 ; 0x915000
00000000006d3228	add	x1, x1, #0xe07 ; literal pool for: "<"
00000000006d322c	adrp	x2, 578 ; 0x915000
00000000006d3230	add	x2, x2, #0xe09 ; literal pool for: ">"
00000000006d3234	add	x8, sp, #0x80
00000000006d3238	sub	x0, x29, #0x70
00000000006d323c	mov	w3, #0x1
00000000006d3240	mov	w4, #0x0
00000000006d3244	bl	__ZN2cs11str_replaceERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEPKcSA_NS_11csMatchCaseEb
00000000006d3248	ldrsb	w8, [sp, #0x97]
00000000006d324c	tbz	w8, #0x1f, 0x6d3258
00000000006d3250	ldr	x0, [sp, #0x80]
00000000006d3254	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006d3258	adrp	x1, 583 ; 0x91a000
00000000006d325c	add	x1, x1, #0x5df ; literal pool for: "("
00000000006d3260	adrp	x2, 579 ; 0x916000
00000000006d3264	add	x2, x2, #0x395 ; literal pool for: ")"
00000000006d3268	add	x8, sp, #0x68
00000000006d326c	sub	x0, x29, #0x70
00000000006d3270	mov	w3, #0x1
00000000006d3274	mov	w4, #0x0
00000000006d3278	bl	__ZN2cs11str_replaceERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEPKcSA_NS_11csMatchCaseEb
00000000006d327c	ldrsb	w8, [sp, #0x7f]
00000000006d3280	tbz	w8, #0x1f, 0x6d328c
00000000006d3284	ldr	x0, [sp, #0x68]
00000000006d3288	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006d328c	adrp	x1, 588 ; 0x91f000
00000000006d3290	add	x1, x1, #0xa76 ; literal pool for: "{"
00000000006d3294	adrp	x2, 588 ; 0x91f000
00000000006d3298	add	x2, x2, #0xa78 ; literal pool for: "}"
00000000006d329c	add	x8, sp, #0x50
00000000006d32a0	sub	x0, x29, #0x70
00000000006d32a4	mov	w3, #0x1
00000000006d32a8	mov	w4, #0x0
00000000006d32ac	bl	__ZN2cs11str_replaceERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEPKcSA_NS_11csMatchCaseEb
00000000006d32b0	ldrsb	w8, [sp, #0x67]
00000000006d32b4	tbz	w8, #0x1f, 0x6d32c0
00000000006d32b8	ldr	x0, [sp, #0x50]
00000000006d32bc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006d32c0	ldrsb	w8, [x22, #0x17]
00000000006d32c4	ldr	x9, [x22]
00000000006d32c8	cmp	w8, #0x0
00000000006d32cc	csel	x23, x9, x22, lt
00000000006d32d0	stp	xzr, xzr, [x25]
00000000006d32d4	str	xzr, [x25, #0x10]
00000000006d32d8	sxtw	x22, w24
00000000006d32dc	mvn	x8, x22
00000000006d32e0	stp	x8, x25, [sp, #0x8]
00000000006d32e4	mov	w20, #0xdf
00000000006d32e8	mov	x0, x23
00000000006d32ec	mov	x1, x19
00000000006d32f0	bl	0x889bf8 ; symbol stub for: _strstr
00000000006d32f4	cbz	x0, 0x6d3570
00000000006d32f8	mov	x24, x0
00000000006d32fc	subs	x3, x0, x23
00000000006d3300	b.eq	0x6d3348
00000000006d3304	add	x0, sp, #0x30
00000000006d3308	mov	x1, x23
00000000006d330c	mov	x2, x24
00000000006d3310	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE16__init_with_sizeB8ue170006IPKcS8_EEvT_T0_m
00000000006d3314	ldrb	w8, [sp, #0x47]
00000000006d3318	sxtb	w9, w8
00000000006d331c	ldp	x10, x11, [sp, #0x30]
00000000006d3320	cmp	w9, #0x0
00000000006d3324	add	x9, sp, #0x30
00000000006d3328	csel	x1, x10, x9, lt
00000000006d332c	csel	x2, x11, x8, lt
00000000006d3330	mov	x0, x25
00000000006d3334	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000006d3338	ldrsb	w8, [sp, #0x47]
00000000006d333c	tbz	w8, #0x1f, 0x6d3348
00000000006d3340	ldr	x0, [sp, #0x30]
00000000006d3344	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006d3348	add	x26, x24, x22
00000000006d334c	ldursb	w8, [x29, #-0x59]
00000000006d3350	ldur	x9, [x29, #-0x70]
00000000006d3354	cmp	w8, #0x0
00000000006d3358	sub	x8, x29, #0x70
00000000006d335c	csel	x1, x9, x8, lt
00000000006d3360	mov	x0, x26
00000000006d3364	bl	0x889bf8 ; symbol stub for: _strstr
00000000006d3368	mov	x25, x0
00000000006d336c	add	x23, x0, x22
00000000006d3370	cmp	x0, #0x0
00000000006d3374	csel	x8, xzr, x23, eq
00000000006d3378	mov	x2, x26
00000000006d337c	ldrb	w9, [x2, #0x1]!
00000000006d3380	cbz	w9, 0x6d33b0
00000000006d3384	sub	w10, w9, #0x30
00000000006d3388	cmp	w10, #0xa
00000000006d338c	b.lo	0x6d33a8
00000000006d3390	and	w10, w9, w20
00000000006d3394	sub	w10, w10, #0x41
00000000006d3398	cmp	w10, #0x1a
00000000006d339c	b.lo	0x6d33a8
00000000006d33a0	cmp	w9, #0x5f
00000000006d33a4	b.ne	0x6d33b0
00000000006d33a8	cmp	x2, x25
00000000006d33ac	b.lo	0x6d337c
00000000006d33b0	cmp	x2, x25
00000000006d33b4	b.hs	0x6d33c8
00000000006d33b8	cmp	w9, #0x2f
00000000006d33bc	csel	x25, x25, xzr, eq
00000000006d33c0	csel	x23, x8, x2, eq
00000000006d33c4	b	0x6d33d0
00000000006d33c8	mov	x2, x25
00000000006d33cc	cbz	x25, 0x6d348c
00000000006d33d0	sub	x3, x2, x26
00000000006d33d4	add	x0, sp, #0x30
00000000006d33d8	mov	x1, x26
00000000006d33dc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE16__init_with_sizeB8ue170006IPKcS8_EEvT_T0_m
00000000006d33e0	mov	x27, #0x0
00000000006d33e4	add	x27, x27, #0x1
00000000006d33e8	add	x9, x27, x26
00000000006d33ec	ldrb	w8, [x9]
00000000006d33f0	cmp	w8, #0x0
00000000006d33f4	ccmp	x9, x25, #0x4, ne
00000000006d33f8	ccmp	x9, x23, #0x4, ne
00000000006d33fc	b.eq	0x6d3408
00000000006d3400	cmp	w8, #0x2f
00000000006d3404	b.ne	0x6d33e4
00000000006d3408	add	x28, x26, x27
00000000006d340c	cmp	w8, #0x2f
00000000006d3410	b.ne	0x6d3448
00000000006d3414	add	x0, sp, #0x18
00000000006d3418	mov	x1, x26
00000000006d341c	mov	x2, x28
00000000006d3420	mov	x3, x27
00000000006d3424	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE16__init_with_sizeB8ue170006IPKcS8_EEvT_T0_m
00000000006d3428	ldrsb	w8, [sp, #0x47]
00000000006d342c	tbz	w8, #0x1f, 0x6d3438
00000000006d3430	ldr	x0, [sp, #0x30]
00000000006d3434	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006d3438	ldur	q0, [sp, #0x18]
00000000006d343c	str	q0, [sp, #0x30]
00000000006d3440	ldr	x8, [sp, #0x28]
00000000006d3444	str	x8, [sp, #0x40]
00000000006d3448	add	x1, sp, #0x30
00000000006d344c	mov	x0, x21
00000000006d3450	bl	__ZNK2cs15csVariableTable14LookUpVariableERKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE
00000000006d3454	mov	x26, x0
00000000006d3458	ldrb	w8, [x28]
00000000006d345c	cmp	w8, #0x2f
00000000006d3460	b.ne	0x6d34cc
00000000006d3464	add	x1, x28, #0x1
00000000006d3468	cbz	x25, 0x6d34a4
00000000006d346c	ldr	x8, [sp, #0x8]
00000000006d3470	add	x8, x8, x25
00000000006d3474	sub	x8, x8, x24
00000000006d3478	sub	x3, x8, x27
00000000006d347c	add	x0, sp, #0x18
00000000006d3480	mov	x2, x25
00000000006d3484	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE16__init_with_sizeB8ue170006IPKcS8_EEvT_T0_m
00000000006d3488	b	0x6d34ac
00000000006d348c	add	x0, sp, #0x30
00000000006d3490	mov	x1, x26
00000000006d3494	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000006d3498	mov	x23, #0x0
00000000006d349c	mov	x25, #0x0
00000000006d34a0	b	0x6d33e0
00000000006d34a4	add	x0, sp, #0x18
00000000006d34a8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000006d34ac	cbz	x26, 0x6d34c4
00000000006d34b0	ldr	w8, [x26, #0x50]
00000000006d34b4	mov	w9, #0x18
00000000006d34b8	madd	x0, x8, x9, x21
00000000006d34bc	add	x1, sp, #0x18
00000000006d34c0	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000006d34c4	ldrsb	w8, [sp, #0x2f]
00000000006d34c8	tbnz	w8, #0x1f, 0x6d34fc
00000000006d34cc	cbz	x26, 0x6d3508
00000000006d34d0	ldr	w8, [x26, #0x50]
00000000006d34d4	mov	w9, #0x18
00000000006d34d8	madd	x1, x8, x9, x21
00000000006d34dc	ldrsb	w8, [x1, #0x17]
00000000006d34e0	ldr	x25, [sp, #0x10]
00000000006d34e4	tbz	w8, #0x1f, 0x6d34ec
00000000006d34e8	ldr	x1, [x1]
00000000006d34ec	add	x0, x26, #0x30
00000000006d34f0	add	x8, sp, #0x18
00000000006d34f4	bl	__ZNK2cs9csVariant12FormatAsTextEPKc
00000000006d34f8	b	0x6d351c
00000000006d34fc	ldr	x0, [sp, #0x18]
00000000006d3500	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006d3504	cbnz	x26, 0x6d34d0
00000000006d3508	add	x0, sp, #0x18
00000000006d350c	adrp	x1, 590 ; 0x921000
00000000006d3510	add	x1, x1, #0xcc4 ; literal pool for: "???"
00000000006d3514	ldr	x25, [sp, #0x10]
00000000006d3518	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000006d351c	ldrb	w8, [sp, #0x2f]
00000000006d3520	sxtb	w9, w8
00000000006d3524	ldp	x10, x11, [sp, #0x18]
00000000006d3528	cmp	w9, #0x0
00000000006d352c	add	x9, sp, #0x18
00000000006d3530	csel	x1, x10, x9, lt
00000000006d3534	csel	x2, x11, x8, lt
00000000006d3538	mov	x0, x25
00000000006d353c	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000006d3540	ldrsb	w8, [sp, #0x2f]
00000000006d3544	tbz	w8, #0x1f, 0x6d3550
00000000006d3548	ldr	x0, [sp, #0x18]
00000000006d354c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006d3550	ldrsb	w8, [sp, #0x47]
00000000006d3554	tbnz	w8, #0x1f, 0x6d3560
00000000006d3558	cbnz	x23, 0x6d32e8
00000000006d355c	b	0x6d357c
00000000006d3560	ldr	x0, [sp, #0x30]
00000000006d3564	bl	0x889280 ; symbol stub for: __ZdlPv
; ... (truncated 50 instructions)
```

### `cs::ParseNumericRange(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, double*, double*, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>*, bool*)`

- **符号原名**：`__ZN2cs17ParseNumericRangeERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEPdS9_PS6_Pb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：254 行

```asm
000000000038d86c	sub	sp, sp, #0x80
000000000038d870	stp	x24, x23, [sp, #0x40]
000000000038d874	stp	x22, x21, [sp, #0x50]
000000000038d878	stp	x20, x19, [sp, #0x60]
000000000038d87c	stp	x29, x30, [sp, #0x70]
000000000038d880	add	x29, sp, #0x70
000000000038d884	mov	x20, x4
000000000038d888	mov	x19, x3
000000000038d88c	mov	x22, x2
000000000038d890	mov	x21, x1
000000000038d894	mov	x23, x0
000000000038d898	str	xzr, [x1]
000000000038d89c	str	xzr, [x2]
000000000038d8a0	cbz	x3, 0x38d8b0
000000000038d8a4	mov	x0, x19
000000000038d8a8	mov	x1, x23
000000000038d8ac	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
000000000038d8b0	cbz	x20, 0x38d8b8
000000000038d8b4	strb	wzr, [x20]
000000000038d8b8	ldrsb	w8, [x23, #0x17]
000000000038d8bc	tbnz	w8, #0x1f, 0x38d8d4
000000000038d8c0	ldr	q0, [x23]
000000000038d8c4	str	q0, [sp, #0x20]
000000000038d8c8	ldr	x8, [x23, #0x10]
000000000038d8cc	str	x8, [sp, #0x30]
000000000038d8d0	b	0x38d8e0
000000000038d8d4	ldp	x1, x2, [x23]
000000000038d8d8	add	x0, sp, #0x20
000000000038d8dc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
000000000038d8e0	add	x0, sp, #0x20
000000000038d8e4	mov	x1, #0x0
000000000038d8e8	bl	__ZN2cs12str_trimLeftERNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEPKc
000000000038d8ec	add	x0, sp, #0x20
000000000038d8f0	mov	x1, #0x0
000000000038d8f4	bl	__ZN2cs13str_trimRightERNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEPKc
000000000038d8f8	ldrb	w8, [sp, #0x37]
000000000038d8fc	sxtb	w9, w8
000000000038d900	ldr	x10, [sp, #0x28]
000000000038d904	cmp	w9, #0x0
000000000038d908	csel	x8, x10, x8, lt
000000000038d90c	cbz	x8, 0x38d954
000000000038d910	add	x0, sp, #0x20
000000000038d914	mov	x1, x21
000000000038d918	bl	__ZN2csL13ScanOneNumberERNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEPd
000000000038d91c	mov	x23, x0
000000000038d920	cbnz	w0, 0x38dbfc
000000000038d924	add	x0, sp, #0x20
000000000038d928	mov	x1, #0x0
000000000038d92c	bl	__ZN2cs12str_trimLeftERNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEPKc
000000000038d930	cbz	x19, 0x38d940
000000000038d934	add	x1, sp, #0x20
000000000038d938	mov	x0, x19
000000000038d93c	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
000000000038d940	ldrsb	w8, [sp, #0x37]
000000000038d944	tbnz	w8, #0x1f, 0x38d95c
000000000038d948	cbz	w8, 0x38db6c
000000000038d94c	add	x9, sp, #0x20
000000000038d950	b	0x38d968
000000000038d954	mov	w23, #0x1
000000000038d958	b	0x38dbfc
000000000038d95c	ldr	x9, [sp, #0x28]
000000000038d960	cbz	x9, 0x38db6c
000000000038d964	ldr	x9, [sp, #0x20]
000000000038d968	ldrb	w9, [x9]
000000000038d96c	cmp	w9, #0x2d
000000000038d970	b.ne	0x38d990
000000000038d974	add	x0, sp, #0x8
000000000038d978	add	x1, sp, #0x20
000000000038d97c	add	x4, sp, #0x38
000000000038d980	mov	w2, #0x1
000000000038d984	mov	x3, #-0x1
000000000038d988	bl	0x888da0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2ERKS5_mmRKS4_
000000000038d98c	b	0x38d9cc
000000000038d990	ldr	x9, [sp, #0x20]
000000000038d994	cmp	w8, #0x0
000000000038d998	add	x8, sp, #0x20
000000000038d99c	csel	x0, x9, x8, lt
000000000038d9a0	adrp	x1, 1434 ; 0x927000
000000000038d9a4	add	x1, x1, #0xa71 ; literal pool for: "to"
000000000038d9a8	mov	w2, #0x0
000000000038d9ac	bl	__ZN2cs14str_startsWithEPKcS1_NS_11csMatchCaseE
000000000038d9b0	cbz	w0, 0x38d9f4
000000000038d9b4	add	x0, sp, #0x8
000000000038d9b8	add	x1, sp, #0x20
000000000038d9bc	add	x4, sp, #0x38
000000000038d9c0	mov	w2, #0x2
000000000038d9c4	mov	x3, #-0x1
000000000038d9c8	bl	0x888da0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2ERKS5_mmRKS4_
000000000038d9cc	ldrsb	w8, [sp, #0x37]
000000000038d9d0	tbz	w8, #0x1f, 0x38d9dc
000000000038d9d4	ldr	x0, [sp, #0x20]
000000000038d9d8	bl	0x889280 ; symbol stub for: __ZdlPv
000000000038d9dc	mov	w24, #0x0
000000000038d9e0	ldur	q0, [sp, #0x8]
000000000038d9e4	str	q0, [sp, #0x20]
000000000038d9e8	ldr	x8, [sp, #0x18]
000000000038d9ec	str	x8, [sp, #0x30]
000000000038d9f0	b	0x38db70
000000000038d9f4	adrp	x23, 1625 ; 0x9e6000
000000000038d9f8	add	x23, x23, #0x18
000000000038d9fc	ldr	x1, [x23]
000000000038da00	ldrsb	w8, [sp, #0x37]
000000000038da04	ldr	x9, [sp, #0x20]
000000000038da08	cmp	w8, #0x0
000000000038da0c	add	x8, sp, #0x20
000000000038da10	csel	x0, x9, x8, lt
000000000038da14	mov	w2, #0x1
000000000038da18	bl	__ZN2cs14str_startsWithEPKcS1_NS_11csMatchCaseE
000000000038da1c	cbz	w0, 0x38da68
000000000038da20	ldr	x0, [x23]
000000000038da24	bl	0x889ba4 ; symbol stub for: _strlen
000000000038da28	mov	x2, x0
000000000038da2c	add	x0, sp, #0x8
000000000038da30	add	x1, sp, #0x20
000000000038da34	add	x4, sp, #0x38
000000000038da38	mov	x3, #-0x1
000000000038da3c	bl	0x888da0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2ERKS5_mmRKS4_
000000000038da40	ldrsb	w8, [sp, #0x37]
000000000038da44	tbz	w8, #0x1f, 0x38da50
000000000038da48	ldr	x0, [sp, #0x20]
000000000038da4c	bl	0x889280 ; symbol stub for: __ZdlPv
000000000038da50	ldur	q0, [sp, #0x8]
000000000038da54	str	q0, [sp, #0x20]
000000000038da58	ldr	x8, [sp, #0x18]
000000000038da5c	str	x8, [sp, #0x30]
000000000038da60	mov	w24, #0x1
000000000038da64	b	0x38db70
000000000038da68	adrp	x23, 1625 ; 0x9e6000
000000000038da6c	add	x23, x23, #0x30
000000000038da70	ldr	x1, [x23]
000000000038da74	ldrsb	w8, [sp, #0x37]
000000000038da78	ldr	x9, [sp, #0x20]
000000000038da7c	cmp	w8, #0x0
000000000038da80	add	x8, sp, #0x20
000000000038da84	csel	x0, x9, x8, lt
000000000038da88	mov	w2, #0x1
000000000038da8c	bl	__ZN2cs14str_startsWithEPKcS1_NS_11csMatchCaseE
000000000038da90	cbz	w0, 0x38dab8
000000000038da94	ldr	x0, [x23]
000000000038da98	bl	0x889ba4 ; symbol stub for: _strlen
000000000038da9c	mov	x2, x0
000000000038daa0	add	x0, sp, #0x8
000000000038daa4	add	x1, sp, #0x20
000000000038daa8	add	x4, sp, #0x38
000000000038daac	mov	x3, #-0x1
000000000038dab0	bl	0x888da0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2ERKS5_mmRKS4_
000000000038dab4	b	0x38d9cc
000000000038dab8	adrp	x23, 1625 ; 0x9e6000
000000000038dabc	add	x23, x23, #0x38
000000000038dac0	ldr	x1, [x23]
000000000038dac4	ldrsb	w8, [sp, #0x37]
000000000038dac8	ldr	x9, [sp, #0x20]
000000000038dacc	cmp	w8, #0x0
000000000038dad0	add	x8, sp, #0x20
000000000038dad4	csel	x0, x9, x8, lt
000000000038dad8	mov	w2, #0x1
000000000038dadc	bl	__ZN2cs14str_startsWithEPKcS1_NS_11csMatchCaseE
000000000038dae0	cbz	w0, 0x38db08
000000000038dae4	ldr	x0, [x23]
000000000038dae8	bl	0x889ba4 ; symbol stub for: _strlen
000000000038daec	mov	x2, x0
000000000038daf0	add	x0, sp, #0x8
000000000038daf4	add	x1, sp, #0x20
000000000038daf8	add	x4, sp, #0x38
000000000038dafc	mov	x3, #-0x1
000000000038db00	bl	0x888da0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2ERKS5_mmRKS4_
000000000038db04	b	0x38d9cc
000000000038db08	ldrsb	w8, [sp, #0x37]
000000000038db0c	ldr	x9, [sp, #0x20]
000000000038db10	cmp	w8, #0x0
000000000038db14	add	x8, sp, #0x20
000000000038db18	csel	x8, x9, x8, lt
000000000038db1c	cbz	x8, 0x38db6c
000000000038db20	mov	x9, #0x0
000000000038db24	mov	w11, #0x2b
000000000038db28	adrp	x10, 1416 ; 0x915000
000000000038db2c	add	x10, x10, #0x44c ; literal pool for: "+/-"
000000000038db30	ldrb	w12, [x8, x9]
000000000038db34	cmp	w11, w12
000000000038db38	b.ne	0x38db6c
000000000038db3c	add	x11, x10, x9
000000000038db40	ldrb	w11, [x11, #0x1]
000000000038db44	add	x9, x9, #0x1
000000000038db48	cmp	x9, #0x3
000000000038db4c	b.ne	0x38db30
000000000038db50	add	x0, sp, #0x8
000000000038db54	add	x1, sp, #0x20
000000000038db58	add	x4, sp, #0x38
000000000038db5c	mov	w2, #0x3
000000000038db60	mov	x3, #-0x1
000000000038db64	bl	0x888da0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2ERKS5_mmRKS4_
000000000038db68	b	0x38da40
000000000038db6c	mov	w24, #0x0
000000000038db70	add	x0, sp, #0x20
000000000038db74	mov	x1, #0x0
000000000038db78	bl	__ZN2cs12str_trimLeftERNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEPKc
000000000038db7c	add	x0, sp, #0x20
000000000038db80	mov	x1, x22
000000000038db84	bl	__ZN2csL13ScanOneNumberERNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEPd
000000000038db88	mov	x23, x0
000000000038db8c	cbz	w0, 0x38db9c
000000000038db90	ldr	d0, [x21]
000000000038db94	str	d0, [x22]
000000000038db98	b	0x38dbfc
000000000038db9c	ldr	d0, [x22]
000000000038dba0	ldr	d1, [x21]
000000000038dba4	cbz	w24, 0x38dbc0
000000000038dba8	fadd	d1, d0, d1
000000000038dbac	str	d1, [x22]
000000000038dbb0	ldr	d1, [x21]
000000000038dbb4	fsub	d0, d1, d0
000000000038dbb8	str	d0, [x21]
000000000038dbbc	b	0x38dbdc
000000000038dbc0	fcmp	d0, d1
000000000038dbc4	b.pl	0x38dbdc
000000000038dbc8	str	d1, [x22]
000000000038dbcc	str	d0, [x21]
000000000038dbd0	cbz	x20, 0x38dbdc
000000000038dbd4	mov	w8, #0x1
000000000038dbd8	strb	w8, [x20]
000000000038dbdc	add	x0, sp, #0x20
000000000038dbe0	mov	x1, #0x0
000000000038dbe4	bl	__ZN2cs12str_trimLeftERNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEPKc
000000000038dbe8	cbz	x19, 0x38dbf8
000000000038dbec	add	x1, sp, #0x20
000000000038dbf0	mov	x0, x19
000000000038dbf4	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
000000000038dbf8	mov	w23, #0x0
000000000038dbfc	ldrsb	w8, [sp, #0x37]
000000000038dc00	tbz	w8, #0x1f, 0x38dc0c
000000000038dc04	ldr	x0, [sp, #0x20]
000000000038dc08	bl	0x889280 ; symbol stub for: __ZdlPv
000000000038dc0c	mov	x0, x23
000000000038dc10	ldp	x29, x30, [sp, #0x70]
000000000038dc14	ldp	x20, x19, [sp, #0x60]
000000000038dc18	ldp	x22, x21, [sp, #0x50]
000000000038dc1c	ldp	x24, x23, [sp, #0x40]
000000000038dc20	add	sp, sp, #0x80
000000000038dc24	ret
000000000038dc28	b	0x38dc48
000000000038dc2c	b	0x38dc48
000000000038dc30	b	0x38dc48
000000000038dc34	b	0x38dc48
000000000038dc38	b	0x38dc48
000000000038dc3c	b	0x38dc48
000000000038dc40	b	0x38dc48
000000000038dc44	b	0x38dc48
000000000038dc48	mov	x19, x0
000000000038dc4c	ldrsb	w8, [sp, #0x37]
000000000038dc50	tbz	w8, #0x1f, 0x38dc5c
; ... (truncated 4 instructions)
```

### `cs::LineFromPoints(std::__1::vector<cs::PointTemplate3D<double>, std::__1::allocator<cs::PointTemplate3D<double>>> const&, cs::PointTemplate3D<double>&, cs::PointTemplate3D<double>&)`

- **符号原名**：`__ZN2cs14LineFromPointsERKNSt3__16vectorINS_15PointTemplate3DIdEENS0_9allocatorIS3_EEEERS3_S9_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：252 行

```asm
000000000063481c	sub	sp, sp, #0x1a0
0000000000634820	stp	x28, x27, [sp, #0x160]
0000000000634824	stp	x22, x21, [sp, #0x170]
0000000000634828	stp	x20, x19, [sp, #0x180]
000000000063482c	stp	x29, x30, [sp, #0x190]
0000000000634830	add	x29, sp, #0x190
0000000000634834	mov	x19, x2
0000000000634838	mov	x20, x1
000000000063483c	mov	x21, x0
0000000000634840	stp	xzr, xzr, [x29, #-0x48]
0000000000634844	stur	xzr, [x29, #-0x38]
0000000000634848	ldp	x22, x8, [x0]
000000000063484c	cmp	x22, x8
0000000000634850	b.eq	0x6348a8
0000000000634854	ldp	d0, d1, [x22]
0000000000634858	ldr	d2, [x22, #0x10]
000000000063485c	add	x0, sp, #0x88
0000000000634860	bl	__ZN3Mgc7Vector3C1Eddd
0000000000634864	ldp	x0, x8, [x29, #-0x40]
0000000000634868	cmp	x0, x8
000000000063486c	b.hs	0x634884
0000000000634870	add	x1, sp, #0x88
0000000000634874	bl	__ZN3Mgc7Vector3C1ERKS0_
0000000000634878	add	x8, x0, #0x18
000000000063487c	stur	x8, [x29, #-0x40]
0000000000634880	b	0x634890
0000000000634884	sub	x0, x29, #0x48
0000000000634888	add	x1, sp, #0x88
000000000063488c	bl	__ZNSt3__16vectorIN3Mgc7Vector3ENS_9allocatorIS2_EEE21__push_back_slow_pathIS2_EEvOT_
0000000000634890	ldr	x8, [x21, #0x8]
0000000000634894	add	x22, x22, #0x18
0000000000634898	cmp	x22, x8
000000000063489c	b.ne	0x634854
00000000006348a0	ldp	x1, x8, [x29, #-0x48]
00000000006348a4	b	0x6348b0
00000000006348a8	mov	x1, #0x0
00000000006348ac	mov	x8, #0x0
00000000006348b0	sub	x8, x8, x1
00000000006348b4	lsr	x8, x8, #3
00000000006348b8	mov	w9, #0xaaab
00000000006348bc	movk	w9, #0xaaaa, lsl #16
00000000006348c0	mul	w0, w8, w9
00000000006348c4	sub	x2, x29, #0x60
00000000006348c8	sub	x3, x29, #0x80
00000000006348cc	bl	__ZN3Mgc17OrthogonalLineFitEiPKNS_7Vector3ERS0_S3_
00000000006348d0	mov	x9, #0x0
00000000006348d4	add	x8, sp, #0x88
00000000006348d8	ldur	q2, [x29, #-0x60]
00000000006348dc	ldur	d0, [x29, #-0x50]
00000000006348e0	str	q2, [x20]
00000000006348e4	str	d0, [x20, #0x10]
00000000006348e8	ldur	d1, [x29, #-0x70]
00000000006348ec	fadd	d3, d0, d1
00000000006348f0	ldur	q1, [x29, #-0x80]
00000000006348f4	fadd.2d	v4, v2, v1
00000000006348f8	str	q4, [x19]
00000000006348fc	adrp	x10, 907 ; 0x9bf000
0000000000634900	add	x10, x10, #0x638
0000000000634904	str	d3, [x19, #0x10]
0000000000634908	add	x10, x10, #0x10
000000000063490c	str	x10, [sp, #0x88]
0000000000634910	add	x10, sp, #0x88
0000000000634914	mov	x11, #0x3ff0000000000000
0000000000634918	add	x12, sp, #0x88
000000000063491c	cmp	x9, #0x2
0000000000634920	b.hi	0x634948
0000000000634924	mov	w13, #0x28
0000000000634928	mov	w14, #0x2
000000000063492c	str	xzr, [x12, x13]
0000000000634930	str	xzr, [x12, x14, lsl #3]
0000000000634934	add	x14, x14, #0x1
0000000000634938	add	x15, x9, x14
000000000063493c	add	x13, x13, #0x20
0000000000634940	cmp	x15, #0x5
0000000000634944	b.ne	0x63492c
0000000000634948	add	x13, x10, x9, lsl #5
000000000063494c	add	x13, x13, x9, lsl #3
0000000000634950	add	x14, x9, #0x1
0000000000634954	str	x11, [x13, #0x8]
0000000000634958	add	x12, x12, #0x28
000000000063495c	mov	x9, x14
0000000000634960	cmp	x14, #0x4
0000000000634964	b.ne	0x63491c
0000000000634968	ldur	q3, [x8, #0x68]
000000000063496c	fsub.2d	v2, v3, v2
0000000000634970	stur	q2, [x8, #0x68]
0000000000634974	ldr	d2, [sp, #0x100]
0000000000634978	fsub	d0, d2, d0
000000000063497c	str	d0, [sp, #0x100]
0000000000634980	mov	d0, v1[1]
0000000000634984	bl	0x889424 ; symbol stub for: _atan2
0000000000634988	fneg	d0, d0
000000000063498c	add	x0, sp, #0x88
0000000000634990	bl	__ZN2cs16MatrixTemplate3DIdE9RotateByZEd
0000000000634994	ldp	d0, d1, [x20]
0000000000634998	ldr	d2, [sp, #0xb0]
000000000063499c	ldr	d3, [sp, #0xc0]
00000000006349a0	fmul	d4, d1, d2
00000000006349a4	ldr	d5, [sp, #0x90]
00000000006349a8	ldr	d6, [sp, #0xa0]
00000000006349ac	fmadd	d4, d0, d5, d4
00000000006349b0	ldr	d7, [x20, #0x10]
00000000006349b4	ldr	d16, [sp, #0xd0]
00000000006349b8	ldr	d17, [sp, #0xe0]
00000000006349bc	fmadd	d4, d7, d16, d4
00000000006349c0	ldr	d18, [sp, #0xf0]
00000000006349c4	ldr	d19, [sp, #0x100]
00000000006349c8	fadd	d4, d4, d18
00000000006349cc	fmul	d1, d1, d3
00000000006349d0	fmadd	d0, d0, d6, d1
00000000006349d4	fmadd	d0, d7, d17, d0
00000000006349d8	fadd	d0, d19, d0
00000000006349dc	ldp	d1, d7, [x19]
00000000006349e0	fmul	d2, d2, d7
00000000006349e4	fmadd	d2, d1, d5, d2
00000000006349e8	ldr	d5, [x19, #0x10]
00000000006349ec	fmadd	d2, d5, d16, d2
00000000006349f0	fadd	d2, d18, d2
00000000006349f4	fmul	d3, d3, d7
00000000006349f8	fmadd	d1, d1, d6, d3
00000000006349fc	fmadd	d1, d5, d17, d1
0000000000634a00	fadd	d1, d19, d1
0000000000634a04	fsub	d0, d1, d0
0000000000634a08	fsub	d1, d2, d4
0000000000634a0c	bl	0x889424 ; symbol stub for: _atan2
0000000000634a10	add	x0, sp, #0x88
0000000000634a14	bl	__ZN2cs16MatrixTemplate3DIdE9RotateByYEd
0000000000634a18	ldp	d4, d5, [x20]
0000000000634a1c	ldp	d0, d20, [sp, #0xb0]
0000000000634a20	ldp	d7, d6, [sp, #0x98]
0000000000634a24	fmul	d2, d5, d0
0000000000634a28	ldr	d1, [sp, #0x90]
0000000000634a2c	fmadd	d3, d4, d1, d2
0000000000634a30	ldr	d16, [x20, #0x10]
0000000000634a34	ldp	d2, d17, [sp, #0xd0]
0000000000634a38	fmadd	d18, d16, d2, d3
0000000000634a3c	ldr	d3, [sp, #0xf0]
0000000000634a40	ldr	d19, [sp, #0xe0]
0000000000634a44	fadd	d18, d18, d3
0000000000634a48	ldr	d21, [sp, #0xc0]
0000000000634a4c	fmul	d22, d5, d20
0000000000634a50	fmadd	d22, d4, d7, d22
0000000000634a54	fmadd	d22, d16, d17, d22
0000000000634a58	fmul	d5, d5, d21
0000000000634a5c	fmadd	d4, d4, d6, d5
0000000000634a60	ldp	d5, d23, [sp, #0xf8]
0000000000634a64	fadd	d22, d5, d22
0000000000634a68	fmadd	d4, d16, d19, d4
0000000000634a6c	fadd	d4, d23, d4
0000000000634a70	stp	d18, d22, [x20]
0000000000634a74	str	d4, [x20, #0x10]
0000000000634a78	ldp	d4, d16, [x19]
0000000000634a7c	fmul	d18, d0, d16
0000000000634a80	fmadd	d18, d4, d1, d18
0000000000634a84	ldr	d22, [x19, #0x10]
0000000000634a88	fmadd	d18, d22, d2, d18
0000000000634a8c	fadd	d18, d3, d18
0000000000634a90	fmul	d20, d20, d16
0000000000634a94	fmadd	d7, d4, d7, d20
0000000000634a98	fmadd	d7, d22, d17, d7
0000000000634a9c	fadd	d5, d5, d7
0000000000634aa0	fmul	d7, d21, d16
0000000000634aa4	fmadd	d4, d4, d6, d7
0000000000634aa8	fmadd	d4, d22, d19, d4
0000000000634aac	fadd	d4, d23, d4
0000000000634ab0	stp	d18, d5, [x19]
0000000000634ab4	str	d4, [x19, #0x10]
0000000000634ab8	ldp	x8, x9, [x21]
0000000000634abc	cmp	x8, x9
0000000000634ac0	b.eq	0x634b04
0000000000634ac4	ldp	d4, d5, [x8]
0000000000634ac8	fmul	d5, d0, d5
0000000000634acc	fmadd	d4, d4, d1, d5
0000000000634ad0	ldr	d5, [x8, #0x10]
0000000000634ad4	fmadd	d4, d5, d2, d4
0000000000634ad8	fadd	d4, d3, d4
0000000000634adc	ldr	d5, [x20]
0000000000634ae0	fcmp	d4, d5
0000000000634ae4	fcsel	d5, d4, d5, mi
0000000000634ae8	str	d5, [x20]
0000000000634aec	ldr	d5, [x19]
0000000000634af0	fcmp	d5, d4
0000000000634af4	fcsel	d4, d4, d5, mi
0000000000634af8	str	d4, [x19]
0000000000634afc	add	x8, x8, #0x18
0000000000634b00	b	0x634abc
0000000000634b04	mov	x8, sp
0000000000634b08	add	x0, sp, #0x88
0000000000634b0c	bl	__ZNK2cs16MatrixTemplate3DIdE16GetInverseMatrixEv
0000000000634b10	ldp	d0, d1, [x20]
0000000000634b14	ldp	d2, d20, [sp, #0x28]
0000000000634b18	ldp	d6, d3, [sp, #0x10]
0000000000634b1c	fmul	d4, d1, d2
0000000000634b20	ldr	d5, [sp, #0x8]
0000000000634b24	fmadd	d4, d0, d5, d4
0000000000634b28	ldr	d7, [x20, #0x10]
0000000000634b2c	ldp	d16, d17, [sp, #0x48]
0000000000634b30	fmadd	d4, d7, d16, d4
0000000000634b34	ldr	d18, [sp, #0x68]
0000000000634b38	ldr	d19, [sp, #0x58]
0000000000634b3c	fadd	d4, d4, d18
0000000000634b40	ldr	d21, [sp, #0x38]
0000000000634b44	fmul	d22, d1, d20
0000000000634b48	fmadd	d22, d0, d6, d22
0000000000634b4c	fmadd	d22, d7, d17, d22
0000000000634b50	fmul	d1, d1, d21
0000000000634b54	fmadd	d0, d0, d3, d1
0000000000634b58	fmadd	d0, d7, d19, d0
0000000000634b5c	ldp	d1, d7, [sp, #0x70]
0000000000634b60	fadd	d22, d1, d22
0000000000634b64	fadd	d0, d7, d0
0000000000634b68	stp	d4, d22, [x20]
0000000000634b6c	str	d0, [x20, #0x10]
0000000000634b70	ldp	d0, d4, [x19]
0000000000634b74	fmul	d2, d2, d4
0000000000634b78	fmadd	d2, d0, d5, d2
0000000000634b7c	ldr	d5, [x19, #0x10]
0000000000634b80	fmadd	d2, d5, d16, d2
0000000000634b84	fadd	d2, d18, d2
0000000000634b88	fmul	d16, d20, d4
0000000000634b8c	fmadd	d6, d0, d6, d16
0000000000634b90	fmadd	d6, d5, d17, d6
0000000000634b94	fadd	d1, d1, d6
0000000000634b98	fmul	d4, d21, d4
0000000000634b9c	fmadd	d0, d0, d3, d4
0000000000634ba0	fmadd	d0, d5, d19, d0
0000000000634ba4	fadd	d0, d7, d0
0000000000634ba8	stp	d2, d1, [x19]
0000000000634bac	str	d0, [x19, #0x10]
0000000000634bb0	ldur	x0, [x29, #-0x48]
0000000000634bb4	cbz	x0, 0x634bc0
0000000000634bb8	stur	x0, [x29, #-0x40]
0000000000634bbc	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000634bc0	mov	w0, #0x1
0000000000634bc4	ldp	x29, x30, [sp, #0x190]
0000000000634bc8	ldp	x20, x19, [sp, #0x180]
0000000000634bcc	ldp	x22, x21, [sp, #0x170]
0000000000634bd0	ldp	x28, x27, [sp, #0x160]
0000000000634bd4	add	sp, sp, #0x1a0
0000000000634bd8	ret
0000000000634bdc	b	0x634bf0
0000000000634be0	b	0x634bf0
0000000000634be4	b	0x634bf0
0000000000634be8	b	0x634bf0
0000000000634bec	b	0x634bf0
0000000000634bf0	mov	x19, x0
0000000000634bf4	ldur	x0, [x29, #-0x48]
0000000000634bf8	cbz	x0, 0x634c04
0000000000634bfc	stur	x0, [x29, #-0x40]
0000000000634c00	bl	0x889280 ; symbol stub for: __ZdlPv
; ... (truncated 2 instructions)
```

### `cs::FindIntersection3D(cs::PointTemplate3D<double> const&, cs::PointTemplate3D<double> const&, cs::PointTemplate3D<double> const&, cs::PointTemplate3D<double> const&)`

- **符号原名**：`__ZN2cs18FindIntersection3DERKNS_15PointTemplate3DIdEES3_S3_S3_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：248 行

```asm
0000000000635250	stp	d11, d10, [sp, #-0x60]!
0000000000635254	stp	d9, d8, [sp, #0x10]
0000000000635258	stp	x24, x23, [sp, #0x20]
000000000063525c	stp	x22, x21, [sp, #0x30]
0000000000635260	stp	x20, x19, [sp, #0x40]
0000000000635264	stp	x29, x30, [sp, #0x50]
0000000000635268	add	x29, sp, #0x50
000000000063526c	sub	sp, sp, #0x1e0
0000000000635270	mov	x20, x3
0000000000635274	mov	x21, x2
0000000000635278	mov	x22, x1
000000000063527c	mov	x23, x0
0000000000635280	mov	x19, x8
0000000000635284	stp	xzr, xzr, [x29, #-0x68]
0000000000635288	stur	xzr, [x29, #-0x58]
000000000063528c	sub	x0, x29, #0x68
0000000000635290	mov	x1, x23
0000000000635294	bl	__ZNSt3__16vectorIN2cs15PointTemplate3DIdEENS_9allocatorIS3_EEE21__push_back_slow_pathIRKS3_EEvOT_
0000000000635298	ldp	x9, x8, [x29, #-0x60]
000000000063529c	cmp	x9, x8
00000000006352a0	b.eq	0x6352c0
00000000006352a4	ldr	q0, [x22]
00000000006352a8	str	q0, [x9]
00000000006352ac	ldr	d0, [x22, #0x10]
00000000006352b0	str	d0, [x9, #0x10]
00000000006352b4	add	x9, x9, #0x18
00000000006352b8	stur	x9, [x29, #-0x60]
00000000006352bc	b	0x6352d0
00000000006352c0	sub	x0, x29, #0x68
00000000006352c4	mov	x1, x22
00000000006352c8	bl	__ZNSt3__16vectorIN2cs15PointTemplate3DIdEENS_9allocatorIS3_EEE21__push_back_slow_pathIRKS3_EEvOT_
00000000006352cc	ldp	x9, x8, [x29, #-0x60]
00000000006352d0	cmp	x9, x8
00000000006352d4	b.eq	0x6352f4
00000000006352d8	ldr	q0, [x21]
00000000006352dc	str	q0, [x9]
00000000006352e0	ldr	d0, [x21, #0x10]
00000000006352e4	str	d0, [x9, #0x10]
00000000006352e8	add	x8, x9, #0x18
00000000006352ec	stur	x8, [x29, #-0x60]
00000000006352f0	b	0x635300
00000000006352f4	sub	x0, x29, #0x68
00000000006352f8	mov	x1, x21
00000000006352fc	bl	__ZNSt3__16vectorIN2cs15PointTemplate3DIdEENS_9allocatorIS3_EEE21__push_back_slow_pathIRKS3_EEvOT_
0000000000635300	stp	xzr, xzr, [x29, #-0x80]
0000000000635304	stur	xzr, [x29, #-0x70]
0000000000635308	stp	xzr, xzr, [x29, #-0x98]
000000000063530c	stur	xzr, [x29, #-0x88]
0000000000635310	sub	x0, x29, #0x68
0000000000635314	sub	x1, x29, #0x80
0000000000635318	sub	x2, x29, #0x98
000000000063531c	bl	__ZN2cs15PlaneFromPointsERKNSt3__16vectorINS_15PointTemplate3DIdEENS0_9allocatorIS3_EEEERS3_S9_
0000000000635320	mov	x9, #0x0
0000000000635324	adrp	x10, 906 ; 0x9bf000
0000000000635328	add	x10, x10, #0x638
000000000063532c	add	x8, sp, #0x110
0000000000635330	add	x10, x10, #0x10
0000000000635334	str	x10, [sp, #0x110]
0000000000635338	add	x10, sp, #0x110
000000000063533c	mov	x11, #0x3ff0000000000000
0000000000635340	add	x12, sp, #0x110
0000000000635344	cmp	x9, #0x2
0000000000635348	b.hi	0x635370
000000000063534c	mov	w13, #0x28
0000000000635350	mov	w14, #0x2
0000000000635354	str	xzr, [x12, x13]
0000000000635358	str	xzr, [x12, x14, lsl #3]
000000000063535c	add	x14, x14, #0x1
0000000000635360	add	x15, x9, x14
0000000000635364	add	x13, x13, #0x20
0000000000635368	cmp	x15, #0x5
000000000063536c	b.ne	0x635354
0000000000635370	add	x13, x10, x9, lsl #5
0000000000635374	add	x13, x13, x9, lsl #3
0000000000635378	add	x14, x9, #0x1
000000000063537c	str	x11, [x13, #0x8]
0000000000635380	add	x12, x12, #0x28
0000000000635384	mov	x9, x14
0000000000635388	cmp	x14, #0x4
000000000063538c	b.ne	0x635344
0000000000635390	ldur	d10, [x29, #-0x70]
0000000000635394	ldur	q1, [x29, #-0x80]
0000000000635398	ldur	q0, [x8, #0x68]
000000000063539c	str	q1, [sp]
00000000006353a0	fsub.2d	v0, v0, v1
00000000006353a4	stur	q0, [x8, #0x68]
00000000006353a8	ldr	d0, [sp, #0x188]
00000000006353ac	fsub	d0, d0, d10
00000000006353b0	str	d0, [sp, #0x188]
00000000006353b4	ldp	d8, d9, [x29, #-0x90]
00000000006353b8	fmov	d0, d8
00000000006353bc	fmov	d1, d9
00000000006353c0	bl	0x889424 ; symbol stub for: _atan2
00000000006353c4	add	x0, sp, #0x110
00000000006353c8	bl	__ZN2cs16MatrixTemplate3DIdE9RotateByXEd
00000000006353cc	ldur	d0, [x29, #-0x98]
00000000006353d0	ldr	q1, [sp]
00000000006353d4	fadd	d0, d1, d0
00000000006353d8	mov	d1, v1[1]
00000000006353dc	fadd	d1, d1, d8
00000000006353e0	fadd	d2, d10, d9
00000000006353e4	ldr	d3, [sp, #0x138]
00000000006353e8	ldr	d4, [sp, #0x148]
00000000006353ec	fmul	d3, d1, d3
00000000006353f0	ldr	d5, [sp, #0x118]
00000000006353f4	ldr	d6, [sp, #0x128]
00000000006353f8	fmadd	d3, d0, d5, d3
00000000006353fc	ldr	d5, [sp, #0x158]
0000000000635400	ldr	d7, [sp, #0x168]
0000000000635404	fmadd	d3, d2, d5, d3
0000000000635408	fmul	d1, d1, d4
000000000063540c	fmadd	d1, d0, d6, d1
0000000000635410	ldr	d0, [sp, #0x178]
0000000000635414	ldr	d4, [sp, #0x188]
0000000000635418	fadd	d0, d0, d3
000000000063541c	fmadd	d1, d2, d7, d1
0000000000635420	fadd	d1, d4, d1
0000000000635424	bl	0x889424 ; symbol stub for: _atan2
0000000000635428	fneg	d0, d0
000000000063542c	add	x0, sp, #0x110
0000000000635430	bl	__ZN2cs16MatrixTemplate3DIdE9RotateByYEd
0000000000635434	stp	xzr, xzr, [sp, #0xf8]
0000000000635438	str	xzr, [sp, #0x108]
000000000063543c	ldp	d1, d2, [x23]
0000000000635440	ldp	d0, d20, [sp, #0x138]
0000000000635444	ldp	d6, d3, [sp, #0x120]
0000000000635448	fmul	d4, d2, d0
000000000063544c	ldr	d5, [sp, #0x118]
0000000000635450	fmadd	d4, d1, d5, d4
0000000000635454	ldr	d7, [x23, #0x10]
0000000000635458	ldp	d16, d17, [sp, #0x158]
000000000063545c	fmadd	d4, d7, d16, d4
0000000000635460	ldp	d18, d23, [sp, #0x178]
0000000000635464	ldr	d19, [sp, #0x168]
0000000000635468	fadd	d4, d4, d18
000000000063546c	ldr	d21, [sp, #0x148]
0000000000635470	fmul	d22, d2, d20
0000000000635474	fmadd	d22, d1, d6, d22
0000000000635478	fmadd	d22, d7, d17, d22
000000000063547c	ldr	d24, [sp, #0x188]
0000000000635480	fadd	d22, d23, d22
0000000000635484	stp	d4, d22, [sp, #0xe0]
0000000000635488	fmul	d2, d2, d21
000000000063548c	fmadd	d1, d1, d3, d2
0000000000635490	fmadd	d1, d7, d19, d1
0000000000635494	fadd	d1, d24, d1
0000000000635498	str	d1, [sp, #0xf0]
000000000063549c	ldp	d1, d2, [x22]
00000000006354a0	fmul	d4, d0, d2
00000000006354a4	fmadd	d4, d1, d5, d4
00000000006354a8	ldr	d7, [x22, #0x10]
00000000006354ac	fmadd	d4, d7, d16, d4
00000000006354b0	fadd	d4, d18, d4
00000000006354b4	fmul	d22, d20, d2
00000000006354b8	fmadd	d22, d1, d6, d22
00000000006354bc	fmadd	d22, d7, d17, d22
00000000006354c0	fadd	d22, d23, d22
00000000006354c4	stp	d4, d22, [sp, #0xc8]
00000000006354c8	fmul	d2, d21, d2
00000000006354cc	fmadd	d1, d1, d3, d2
00000000006354d0	fmadd	d1, d7, d19, d1
00000000006354d4	fadd	d1, d24, d1
00000000006354d8	str	d1, [sp, #0xd8]
00000000006354dc	ldp	d1, d2, [x21]
00000000006354e0	fmul	d4, d0, d2
00000000006354e4	fmadd	d4, d1, d5, d4
00000000006354e8	ldr	d7, [x21, #0x10]
00000000006354ec	fmadd	d4, d7, d16, d4
00000000006354f0	fadd	d4, d18, d4
00000000006354f4	fmul	d22, d20, d2
00000000006354f8	fmadd	d22, d1, d6, d22
00000000006354fc	fmadd	d22, d7, d17, d22
0000000000635500	fadd	d22, d23, d22
0000000000635504	stp	d4, d22, [sp, #0xb0]
0000000000635508	fmul	d2, d21, d2
000000000063550c	fmadd	d1, d1, d3, d2
0000000000635510	fmadd	d1, d7, d19, d1
0000000000635514	fadd	d1, d24, d1
0000000000635518	str	d1, [sp, #0xc0]
000000000063551c	ldp	d1, d2, [x20]
0000000000635520	fmul	d0, d0, d2
0000000000635524	fmadd	d0, d1, d5, d0
0000000000635528	ldr	d4, [x20, #0x10]
000000000063552c	fmadd	d0, d4, d16, d0
0000000000635530	fadd	d0, d18, d0
0000000000635534	fmul	d5, d20, d2
0000000000635538	fmadd	d5, d1, d6, d5
000000000063553c	fmadd	d5, d4, d17, d5
0000000000635540	fadd	d5, d23, d5
0000000000635544	stp	d0, d5, [sp, #0x98]
0000000000635548	fmul	d0, d21, d2
000000000063554c	fmadd	d0, d1, d3, d0
0000000000635550	fmadd	d0, d4, d19, d0
0000000000635554	fadd	d0, d24, d0
0000000000635558	str	d0, [sp, #0xa8]
000000000063555c	add	x0, sp, #0xe0
0000000000635560	add	x1, sp, #0xc8
0000000000635564	add	x2, sp, #0xb0
0000000000635568	add	x3, sp, #0x98
000000000063556c	add	x4, sp, #0xf8
0000000000635570	bl	__ZN2cs18FindIntersection2DINS_15PointTemplate3DIdEEEEbT_S3_S3_S3_PS3_
0000000000635574	add	x8, sp, #0x10
0000000000635578	add	x0, sp, #0x110
000000000063557c	bl	__ZNK2cs16MatrixTemplate3DIdE16GetInverseMatrixEv
0000000000635580	ldp	d0, d1, [sp, #0xf8]
0000000000635584	ldr	d2, [sp, #0x108]
0000000000635588	ldur	q3, [sp, #0x18]
000000000063558c	ldur	q4, [sp, #0x38]
0000000000635590	fmul.2d	v4, v4, v1[0]
0000000000635594	fmla.2d	v4, v3, v0[0]
0000000000635598	ldur	q3, [sp, #0x58]
000000000063559c	fmla.2d	v4, v3, v2[0]
00000000006355a0	ldur	q3, [sp, #0x78]
00000000006355a4	fadd.2d	v3, v4, v3
00000000006355a8	str	q3, [x19]
00000000006355ac	ldr	d3, [sp, #0x28]
00000000006355b0	ldr	d4, [sp, #0x48]
00000000006355b4	fmul	d1, d1, d4
00000000006355b8	fmadd	d0, d0, d3, d1
00000000006355bc	ldr	d1, [sp, #0x68]
00000000006355c0	fmadd	d0, d2, d1, d0
00000000006355c4	ldr	d1, [sp, #0x88]
00000000006355c8	fadd	d0, d1, d0
00000000006355cc	str	d0, [x19, #0x10]
00000000006355d0	ldur	x0, [x29, #-0x68]
00000000006355d4	cbz	x0, 0x6355e0
00000000006355d8	stur	x0, [x29, #-0x60]
00000000006355dc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006355e0	add	sp, sp, #0x1e0
00000000006355e4	ldp	x29, x30, [sp, #0x50]
00000000006355e8	ldp	x20, x19, [sp, #0x40]
00000000006355ec	ldp	x22, x21, [sp, #0x30]
00000000006355f0	ldp	x24, x23, [sp, #0x20]
00000000006355f4	ldp	d9, d8, [sp, #0x10]
00000000006355f8	ldp	d11, d10, [sp], #0x60
00000000006355fc	ret
0000000000635600	b	0x635614
0000000000635604	b	0x635614
0000000000635608	b	0x635614
000000000063560c	b	0x635614
0000000000635610	b	0x635614
0000000000635614	mov	x19, x0
0000000000635618	ldur	x0, [x29, #-0x68]
000000000063561c	cbz	x0, 0x635628
0000000000635620	stur	x0, [x29, #-0x60]
0000000000635624	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000635628	mov	x0, x19
000000000063562c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cs::csVirtualProgressDialog::MakeProgressString()`

- **符号原名**：`__ZN2cs23csVirtualProgressDialog18MakeProgressStringEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：233 行

```asm
00000000006bf5d8	sub	sp, sp, #0x150
00000000006bf5dc	stp	d9, d8, [sp, #0x110]
00000000006bf5e0	stp	x22, x21, [sp, #0x120]
00000000006bf5e4	stp	x20, x19, [sp, #0x130]
00000000006bf5e8	stp	x29, x30, [sp, #0x140]
00000000006bf5ec	add	x29, sp, #0x140
00000000006bf5f0	mov	x19, x0
00000000006bf5f4	adrp	x8, 741 ; 0x9a4000
00000000006bf5f8	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000006bf5fc	ldr	x8, [x8]
00000000006bf600	stur	x8, [x29, #-0x38]
00000000006bf604	ldr	w0, [x0, #0x4c]
00000000006bf608	ldr	w8, [x19, #0x48]
00000000006bf60c	cmp	w0, w8
00000000006bf610	b.le	0x6bf62c
00000000006bf614	cbz	w8, 0x6bf6a4
00000000006bf618	ldrsb	w8, [x19, #0xaf]
00000000006bf61c	tbnz	w8, #0x1f, 0x6bf71c
00000000006bf620	strb	wzr, [x19, #0x98]
00000000006bf624	strb	wzr, [x19, #0xaf]
00000000006bf628	b	0x6bf6d4
00000000006bf62c	ldr	w9, [x19, #0x44]
00000000006bf630	sub	w10, w0, w9
00000000006bf634	scvtf	d0, w10
00000000006bf638	mov	x10, #0x4059000000000000
00000000006bf63c	fmov	d1, x10
00000000006bf640	fmul	d0, d0, d1
00000000006bf644	sub	w9, w8, w9
00000000006bf648	scvtf	d1, w9
00000000006bf64c	fdiv	d8, d0, d1
00000000006bf650	ldrb	w9, [x19, #0xb0]
00000000006bf654	cbz	w9, 0x6bf704
00000000006bf658	fcmp	d8, #0.0
00000000006bf65c	fmov	d0, #-0.50000000
00000000006bf660	fmov	d1, #0.50000000
00000000006bf664	fcsel	d0, d1, d0, gt
00000000006bf668	fadd	d0, d8, d0
00000000006bf66c	fcvtzs	w0, d0
00000000006bf670	adrp	x1, 637 ; 0x93c000
00000000006bf674	add	x1, x1, #0xc2f ; literal pool for: "%d%% complete"
00000000006bf678	add	x8, sp, #0x60
00000000006bf67c	bl	__ZN2cs8NumToStrEiPKc
00000000006bf680	add	x20, x19, #0x98
00000000006bf684	ldrsb	w8, [x19, #0xaf]
00000000006bf688	tbz	w8, #0x1f, 0x6bf694
00000000006bf68c	ldr	x0, [x20]
00000000006bf690	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006bf694	ldr	q0, [sp, #0x60]
00000000006bf698	str	q0, [x20]
00000000006bf69c	ldr	x8, [sp, #0x70]
00000000006bf6a0	b	0x6bf6d0
00000000006bf6a4	add	x8, sp, #0x88
00000000006bf6a8	mov	w1, #0x0
00000000006bf6ac	bl	__ZN2cs12NumToStr_locEii
00000000006bf6b0	add	x20, x19, #0x98
00000000006bf6b4	ldrsb	w8, [x19, #0xaf]
00000000006bf6b8	tbz	w8, #0x1f, 0x6bf6c4
00000000006bf6bc	ldr	x0, [x20]
00000000006bf6c0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006bf6c4	ldur	q0, [sp, #0x88]
00000000006bf6c8	str	q0, [x20]
00000000006bf6cc	ldr	x8, [sp, #0x98]
00000000006bf6d0	str	x8, [x20, #0x10]
00000000006bf6d4	ldur	x8, [x29, #-0x38]
00000000006bf6d8	adrp	x9, 741 ; 0x9a4000
00000000006bf6dc	ldr	x9, [x9, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000006bf6e0	ldr	x9, [x9]
00000000006bf6e4	cmp	x9, x8
00000000006bf6e8	b.ne	0x6bf900
00000000006bf6ec	ldp	x29, x30, [sp, #0x140]
00000000006bf6f0	ldp	x20, x19, [sp, #0x130]
00000000006bf6f4	ldp	x22, x21, [sp, #0x120]
00000000006bf6f8	ldp	d9, d8, [sp, #0x110]
00000000006bf6fc	add	sp, sp, #0x150
00000000006bf700	ret
00000000006bf704	ldrsb	w9, [x19, #0x97]
00000000006bf708	tbnz	w9, #0x1f, 0x6bf72c
00000000006bf70c	add	x2, x19, #0x80
00000000006bf710	cmp	w9, #0xd
00000000006bf714	b.eq	0x6bf738
00000000006bf718	b	0x6bf770
00000000006bf71c	ldr	x8, [x19, #0x98]
00000000006bf720	strb	wzr, [x8]
00000000006bf724	str	xzr, [x19, #0xa0]
00000000006bf728	b	0x6bf6d4
00000000006bf72c	ldp	x2, x9, [x19, #0x80]
00000000006bf730	cmp	x9, #0xd
00000000006bf734	b.ne	0x6bf770
00000000006bf738	ldr	x9, [x2]
00000000006bf73c	mov	x10, #0x6425
00000000006bf740	movk	x10, #0x6f20, lsl #16
00000000006bf744	movk	x10, #0x2066, lsl #32
00000000006bf748	movk	x10, #0x6425, lsl #48
00000000006bf74c	eor	x9, x9, x10
00000000006bf750	ldur	x10, [x2, #0x5]
00000000006bf754	mov	x11, #0x2520
00000000006bf758	movk	x11, #0x2064, lsl #16
00000000006bf75c	movk	x11, #0x6f64, lsl #32
00000000006bf760	movk	x11, #0x656e, lsl #48
00000000006bf764	eor	x10, x10, x11
00000000006bf768	orr	x9, x9, x10
00000000006bf76c	cbz	x9, 0x6bf7ec
00000000006bf770	stp	x0, x8, [sp]
00000000006bf774	add	x0, sp, #0x88
00000000006bf778	mov	w1, #0x80
00000000006bf77c	bl	0x889940 ; symbol stub for: _snprintf
00000000006bf780	add	x0, x19, #0x98
00000000006bf784	add	x1, sp, #0x88
00000000006bf788	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
00000000006bf78c	fcmp	d8, #0.0
00000000006bf790	fmov	d0, #-0.50000000
00000000006bf794	fmov	d1, #0.50000000
00000000006bf798	fcsel	d0, d1, d0, gt
00000000006bf79c	fadd	d0, d8, d0
00000000006bf7a0	fcvtzs	w0, d0
00000000006bf7a4	adrp	x1, 637 ; 0x93c000
00000000006bf7a8	add	x1, x1, #0xc56 ; literal pool for: " (%d%%)"
00000000006bf7ac	add	x20, sp, #0x60
00000000006bf7b0	add	x8, sp, #0x60
00000000006bf7b4	bl	__ZN2cs8NumToStrEiPKc
00000000006bf7b8	add	x0, x19, #0x98
00000000006bf7bc	ldrb	w8, [sp, #0x77]
00000000006bf7c0	sxtb	w9, w8
00000000006bf7c4	ldp	x10, x11, [sp, #0x60]
00000000006bf7c8	cmp	w9, #0x0
00000000006bf7cc	csel	x1, x10, x20, lt
00000000006bf7d0	csel	x2, x11, x8, lt
00000000006bf7d4	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000006bf7d8	ldrsb	w8, [sp, #0x77]
00000000006bf7dc	tbz	w8, #0x1f, 0x6bf6d4
00000000006bf7e0	ldr	x0, [sp, #0x60]
00000000006bf7e4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006bf7e8	b	0x6bf6d4
00000000006bf7ec	add	x8, sp, #0x28
00000000006bf7f0	mov	w1, #0x0
00000000006bf7f4	bl	__ZN2cs12NumToStr_locEii
00000000006bf7f8	adrp	x1, 637 ; 0x93c000
00000000006bf7fc	add	x1, x1, #0xc4b ; literal pool for: " of "
00000000006bf800	add	x0, sp, #0x28
00000000006bf804	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000006bf808	ldr	q0, [x0]
00000000006bf80c	ldr	x8, [x0, #0x10]
00000000006bf810	str	x8, [sp, #0x50]
00000000006bf814	str	q0, [sp, #0x40]
00000000006bf818	stp	xzr, xzr, [x0, #0x8]
00000000006bf81c	str	xzr, [x0]
00000000006bf820	ldr	w0, [x19, #0x48]
00000000006bf824	add	x20, sp, #0x10
00000000006bf828	add	x8, sp, #0x10
00000000006bf82c	mov	w1, #0x0
00000000006bf830	bl	__ZN2cs12NumToStr_locEii
00000000006bf834	ldrb	w8, [sp, #0x27]
00000000006bf838	sxtb	w9, w8
00000000006bf83c	ldp	x10, x11, [sp, #0x10]
00000000006bf840	cmp	w9, #0x0
00000000006bf844	csel	x1, x10, x20, lt
00000000006bf848	csel	x2, x11, x8, lt
00000000006bf84c	add	x0, sp, #0x40
00000000006bf850	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000006bf854	ldr	q0, [x0]
00000000006bf858	ldr	x8, [x0, #0x10]
00000000006bf85c	str	x8, [sp, #0x70]
00000000006bf860	str	q0, [sp, #0x60]
00000000006bf864	stp	xzr, xzr, [x0, #0x8]
00000000006bf868	str	xzr, [x0]
00000000006bf86c	adrp	x1, 637 ; 0x93c000
00000000006bf870	add	x1, x1, #0xc50 ; literal pool for: " done"
00000000006bf874	add	x0, sp, #0x60
00000000006bf878	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000006bf87c	ldp	x20, x8, [x0]
00000000006bf880	str	x8, [sp, #0x78]
00000000006bf884	ldur	x8, [x0, #0xf]
00000000006bf888	stur	x8, [sp, #0x7f]
00000000006bf88c	ldrb	w21, [x0, #0x17]
00000000006bf890	stp	xzr, xzr, [x0, #0x8]
00000000006bf894	str	xzr, [x0]
00000000006bf898	ldrsb	w8, [x19, #0xaf]
00000000006bf89c	tbz	w8, #0x1f, 0x6bf8a8
00000000006bf8a0	ldr	x0, [x19, #0x98]
00000000006bf8a4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006bf8a8	ldr	x8, [sp, #0x78]
00000000006bf8ac	stp	x20, x8, [x19, #0x98]
00000000006bf8b0	ldur	x8, [sp, #0x7f]
00000000006bf8b4	stur	x8, [x19, #0xa7]
00000000006bf8b8	strb	w21, [x19, #0xaf]
00000000006bf8bc	ldrsb	w8, [sp, #0x77]
00000000006bf8c0	tbz	w8, #0x1f, 0x6bf8cc
00000000006bf8c4	ldr	x0, [sp, #0x60]
00000000006bf8c8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006bf8cc	ldrsb	w8, [sp, #0x27]
00000000006bf8d0	tbz	w8, #0x1f, 0x6bf8dc
00000000006bf8d4	ldr	x0, [sp, #0x10]
00000000006bf8d8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006bf8dc	ldrsb	w8, [sp, #0x57]
00000000006bf8e0	tbz	w8, #0x1f, 0x6bf8ec
00000000006bf8e4	ldr	x0, [sp, #0x40]
00000000006bf8e8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006bf8ec	ldrsb	w8, [sp, #0x3f]
00000000006bf8f0	tbz	w8, #0x1f, 0x6bf78c
00000000006bf8f4	ldr	x0, [sp, #0x28]
00000000006bf8f8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006bf8fc	b	0x6bf78c
00000000006bf900	bl	0x8893a0 ; symbol stub for: ___stack_chk_fail
00000000006bf904	mov	x19, x0
00000000006bf908	ldrsb	w8, [sp, #0x77]
00000000006bf90c	tbz	w8, #0x1f, 0x6bf920
00000000006bf910	ldr	x0, [sp, #0x60]
00000000006bf914	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006bf918	b	0x6bf920
00000000006bf91c	mov	x19, x0
00000000006bf920	ldrsb	w8, [sp, #0x27]
00000000006bf924	tbz	w8, #0x1f, 0x6bf938
00000000006bf928	ldr	x0, [sp, #0x10]
00000000006bf92c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006bf930	b	0x6bf938
00000000006bf934	mov	x19, x0
00000000006bf938	ldrsb	w8, [sp, #0x57]
00000000006bf93c	tbz	w8, #0x1f, 0x6bf950
00000000006bf940	ldr	x0, [sp, #0x40]
00000000006bf944	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006bf948	b	0x6bf950
00000000006bf94c	mov	x19, x0
00000000006bf950	ldrsb	w8, [sp, #0x3f]
00000000006bf954	tbz	w8, #0x1f, 0x6bf974
00000000006bf958	ldr	x0, [sp, #0x28]
00000000006bf95c	b	0x6bf970
00000000006bf960	mov	x19, x0
00000000006bf964	ldrsb	w8, [sp, #0x77]
00000000006bf968	tbz	w8, #0x1f, 0x6bf974
00000000006bf96c	ldr	x0, [sp, #0x60]
00000000006bf970	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006bf974	mov	x0, x19
00000000006bf978	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cs::csCodeNamesMap<unsigned int>::GetText(unsigned int const&) const`

- **符号原名**：`__ZNK2cs14csCodeNamesMapIjE7GetTextERKj`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：219 行

```asm
00000000000308f8	sub	sp, sp, #0x180
00000000000308fc	stp	x22, x21, [sp, #0x150]
0000000000030900	stp	x20, x19, [sp, #0x160]
0000000000030904	stp	x29, x30, [sp, #0x170]
0000000000030908	add	x29, sp, #0x170
000000000003090c	mov	x21, x1
0000000000030910	mov	x20, x0
0000000000030914	mov	x19, x8
0000000000030918	mov	x9, x0
000000000003091c	ldr	x11, [x9, #0x10]!
0000000000030920	cbz	x11, 0x3095c
0000000000030924	ldr	w10, [x21]
0000000000030928	mov	x8, x9
000000000003092c	ldr	w12, [x11, #0x20]
0000000000030930	add	x13, x11, #0x8
0000000000030934	cmp	w12, w10
0000000000030938	csel	x12, x13, x11, lo
000000000003093c	csel	x8, x8, x11, lo
0000000000030940	ldr	x11, [x12]
0000000000030944	cbnz	x11, 0x3092c
0000000000030948	cmp	x8, x9
000000000003094c	b.eq	0x3095c
0000000000030950	ldr	w9, [x8, #0x20]
0000000000030954	cmp	w10, w9
0000000000030958	b.hs	0x309e8
000000000003095c	add	x0, sp, #0x40
0000000000030960	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006Ev
0000000000030964	ldr	w1, [x21]
0000000000030968	add	x0, sp, #0x40
000000000003096c	bl	0x888f8c ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEj
0000000000030970	mov	w8, #0x1
0000000000030974	strb	w8, [x19, #0x17]
0000000000030978	mov	w8, #0x3c
000000000003097c	strh	w8, [x19]
0000000000030980	mov	x8, x20
0000000000030984	ldr	x9, [x8, #0x20]!
0000000000030988	ldrb	w10, [x8, #0x17]
000000000003098c	sxtb	w11, w10
0000000000030990	ldr	x12, [x8, #0x8]
0000000000030994	cmp	w11, #0x0
0000000000030998	csel	x1, x9, x8, lt
000000000003099c	csel	x2, x12, x10, lt
00000000000309a0	mov	x0, x19
00000000000309a4	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000000309a8	ldrsb	w8, [x20, #0x37]
00000000000309ac	tbnz	w8, #0x1f, 0x309bc
00000000000309b0	and	x8, x8, #0xff
00000000000309b4	cbnz	x8, 0x309c4
00000000000309b8	b	0x30b3c
00000000000309bc	ldr	x8, [x20, #0x28]
00000000000309c0	cbz	x8, 0x30b3c
00000000000309c4	ldrsb	w8, [x19, #0x17]
00000000000309c8	tbnz	w8, #0x1f, 0x30a04
00000000000309cc	and	x8, x8, #0xff
00000000000309d0	cbnz	w8, 0x30a0c
00000000000309d4	ldr	q0, [x19]
00000000000309d8	str	q0, [sp, #0x20]
00000000000309dc	ldr	x8, [x19, #0x10]
00000000000309e0	str	x8, [sp, #0x30]
00000000000309e4	b	0x30a24
00000000000309e8	ldr	x1, [x8, #0x28]
00000000000309ec	mov	x0, x19
00000000000309f0	ldp	x29, x30, [sp, #0x170]
00000000000309f4	ldp	x20, x19, [sp, #0x160]
00000000000309f8	ldp	x22, x21, [sp, #0x150]
00000000000309fc	add	sp, sp, #0x180
0000000000030a00	b	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000030a04	ldr	x8, [x19, #0x8]
0000000000030a08	cbz	x8, 0x30af0
0000000000030a0c	sub	x2, x8, #0x1
0000000000030a10	add	x0, sp, #0x20
0000000000030a14	mov	x4, sp
0000000000030a18	mov	x1, x19
0000000000030a1c	mov	x3, #-0x1
0000000000030a20	bl	0x888da0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2ERKS5_mmRKS4_
0000000000030a24	ldrsb	w8, [sp, #0x37]
0000000000030a28	tbnz	w8, #0x1f, 0x30a3c
0000000000030a2c	cmp	w8, #0x1
0000000000030a30	b.ne	0x30a64
0000000000030a34	add	x9, sp, #0x20
0000000000030a38	b	0x30a4c
0000000000030a3c	ldr	x9, [sp, #0x28]
0000000000030a40	cmp	x9, #0x1
0000000000030a44	b.ne	0x30a64
0000000000030a48	ldr	x9, [sp, #0x20]
0000000000030a4c	ldrb	w9, [x9]
0000000000030a50	cmp	w9, #0x20
0000000000030a54	b.ne	0x30a64
0000000000030a58	mov	w20, #0x0
0000000000030a5c	tbz	w8, #0x7, 0x30b18
0000000000030a60	b	0x30b20
0000000000030a64	ldrsb	w8, [x19, #0x17]
0000000000030a68	tbnz	w8, #0x1f, 0x30a88
0000000000030a6c	and	x8, x8, #0xff
0000000000030a70	cbnz	w8, 0x30a90
0000000000030a74	ldr	q0, [x19]
0000000000030a78	str	q0, [sp]
0000000000030a7c	ldr	x8, [x19, #0x10]
0000000000030a80	str	x8, [sp, #0x10]
0000000000030a84	b	0x30aa8
0000000000030a88	ldr	x8, [x19, #0x8]
0000000000030a8c	cbz	x8, 0x30c00
0000000000030a90	sub	x2, x8, #0x1
0000000000030a94	mov	x0, sp
0000000000030a98	sub	x4, x29, #0x28
0000000000030a9c	mov	x1, x19
0000000000030aa0	mov	x3, #-0x1
0000000000030aa4	bl	0x888da0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2ERKS5_mmRKS4_
0000000000030aa8	ldrsb	w8, [sp, #0x17]
0000000000030aac	tbnz	w8, #0x1f, 0x30ac8
0000000000030ab0	cmp	w8, #0x1
0000000000030ab4	b.ne	0x30ae8
0000000000030ab8	ldrb	w8, [sp]
0000000000030abc	cmp	w8, #0x5f
0000000000030ac0	cset	w20, ne
0000000000030ac4	b	0x30b10
0000000000030ac8	ldr	x8, [sp, #0x8]
0000000000030acc	cmp	x8, #0x1
0000000000030ad0	b.ne	0x30b04
0000000000030ad4	ldr	x8, [sp]
0000000000030ad8	ldrb	w8, [x8]
0000000000030adc	cmp	w8, #0x5f
0000000000030ae0	cset	w20, ne
0000000000030ae4	b	0x30b08
0000000000030ae8	mov	w20, #0x1
0000000000030aec	b	0x30b10
0000000000030af0	ldr	x1, [x19]
0000000000030af4	add	x0, sp, #0x20
0000000000030af8	mov	x2, #0x0
0000000000030afc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
0000000000030b00	b	0x30a24
0000000000030b04	mov	w20, #0x1
0000000000030b08	ldr	x0, [sp]
0000000000030b0c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000030b10	ldrb	w8, [sp, #0x37]
0000000000030b14	tbnz	w8, #0x7, 0x30b20
0000000000030b18	cbnz	w20, 0x30b2c
0000000000030b1c	b	0x30b3c
0000000000030b20	ldr	x0, [sp, #0x20]
0000000000030b24	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000030b28	cbz	w20, 0x30b3c
0000000000030b2c	adrp	x1, 2277 ; 0x915000
0000000000030b30	add	x1, x1, #0x6c1 ; literal pool for: " "
0000000000030b34	mov	x0, x19
0000000000030b38	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
0000000000030b3c	add	x8, sp, #0x40
0000000000030b40	add	x20, x8, #0x8
0000000000030b44	add	x21, sp, #0x20
0000000000030b48	add	x8, sp, #0x20
0000000000030b4c	mov	x0, x20
0000000000030b50	bl	__ZNKSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEE3strEv
0000000000030b54	ldrb	w8, [sp, #0x37]
0000000000030b58	sxtb	w9, w8
0000000000030b5c	ldp	x10, x11, [sp, #0x20]
0000000000030b60	cmp	w9, #0x0
0000000000030b64	csel	x1, x10, x21, lt
0000000000030b68	csel	x2, x11, x8, lt
0000000000030b6c	mov	x0, x19
0000000000030b70	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
0000000000030b74	ldrsb	w8, [sp, #0x37]
0000000000030b78	tbz	w8, #0x1f, 0x30b84
0000000000030b7c	ldr	x0, [sp, #0x20]
0000000000030b80	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000030b84	mov	x0, x19
0000000000030b88	mov	w1, #0x3e
0000000000030b8c	bl	0x888d94 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE9push_backEc
0000000000030b90	adrp	x19, 2472 ; 0x9d8000
0000000000030b94	add	x19, x19, #0x6c8
0000000000030b98	ldr	x8, [x19]
0000000000030b9c	str	x8, [sp, #0x40]
0000000000030ba0	ldr	x9, [x19, #0x18]
0000000000030ba4	ldur	x8, [x8, #-0x18]
0000000000030ba8	add	x21, sp, #0x40
0000000000030bac	str	x9, [x21, x8]
0000000000030bb0	adrp	x8, 2472 ; 0x9d8000
0000000000030bb4	add	x8, x8, #0x750
0000000000030bb8	add	x8, x8, #0x10
0000000000030bbc	str	x8, [sp, #0x48]
0000000000030bc0	ldrsb	w8, [sp, #0x9f]
0000000000030bc4	tbz	w8, #0x1f, 0x30bd0
0000000000030bc8	ldr	x0, [sp, #0x88]
0000000000030bcc	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000030bd0	mov	x0, x20
0000000000030bd4	bl	0x88904c ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEED2Ev
0000000000030bd8	add	x1, x19, #0x8
0000000000030bdc	add	x0, sp, #0x40
0000000000030be0	bl	0x888f44 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEED2Ev
0000000000030be4	add	x0, x21, #0x70
0000000000030be8	bl	0x8891c0 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
0000000000030bec	ldp	x29, x30, [sp, #0x170]
0000000000030bf0	ldp	x20, x19, [sp, #0x160]
0000000000030bf4	ldp	x22, x21, [sp, #0x150]
0000000000030bf8	add	sp, sp, #0x180
0000000000030bfc	ret
0000000000030c00	ldr	x1, [x19]
0000000000030c04	mov	x0, sp
0000000000030c08	mov	x2, #0x0
0000000000030c0c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
0000000000030c10	b	0x30aa8
0000000000030c14	b	0x30c1c
0000000000030c18	b	0x30c40
0000000000030c1c	mov	x20, x0
0000000000030c20	ldrsb	w8, [sp, #0x37]
0000000000030c24	tbz	w8, #0x1f, 0x30c44
0000000000030c28	ldr	x0, [sp, #0x20]
0000000000030c2c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000030c30	b	0x30c44
0000000000030c34	b	0x30c40
0000000000030c38	mov	x20, x0
0000000000030c3c	b	0x30c54
0000000000030c40	mov	x20, x0
0000000000030c44	ldrsb	w8, [x19, #0x17]
0000000000030c48	tbz	w8, #0x1f, 0x30c54
0000000000030c4c	ldr	x0, [x19]
0000000000030c50	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000030c54	add	x0, sp, #0x40
0000000000030c58	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEED1Ev
0000000000030c5c	mov	x0, x20
0000000000030c60	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cs::csCodeNamesMap<ccRxnCenterMark>::GetText(ccRxnCenterMark const&) const`

- **符号原名**：`__ZNK2cs14csCodeNamesMapI15ccRxnCenterMarkE7GetTextERKS1_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：219 行

```asm
00000000001256dc	sub	sp, sp, #0x180
00000000001256e0	stp	x22, x21, [sp, #0x150]
00000000001256e4	stp	x20, x19, [sp, #0x160]
00000000001256e8	stp	x29, x30, [sp, #0x170]
00000000001256ec	add	x29, sp, #0x170
00000000001256f0	mov	x21, x1
00000000001256f4	mov	x20, x0
00000000001256f8	mov	x19, x8
00000000001256fc	mov	x9, x0
0000000000125700	ldr	x11, [x9, #0x10]!
0000000000125704	cbz	x11, 0x125740
0000000000125708	ldr	w10, [x21]
000000000012570c	mov	x8, x9
0000000000125710	ldr	w12, [x11, #0x20]
0000000000125714	add	x13, x11, #0x8
0000000000125718	cmp	w12, w10
000000000012571c	csel	x12, x13, x11, lt
0000000000125720	csel	x8, x8, x11, lt
0000000000125724	ldr	x11, [x12]
0000000000125728	cbnz	x11, 0x125710
000000000012572c	cmp	x8, x9
0000000000125730	b.eq	0x125740
0000000000125734	ldr	w9, [x8, #0x20]
0000000000125738	cmp	w10, w9
000000000012573c	b.ge	0x1257cc
0000000000125740	add	x0, sp, #0x40
0000000000125744	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006Ev
0000000000125748	ldr	w1, [x21]
000000000012574c	add	x0, sp, #0x40
0000000000125750	bl	0x888f80 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEi
0000000000125754	mov	w8, #0x1
0000000000125758	strb	w8, [x19, #0x17]
000000000012575c	mov	w8, #0x3c
0000000000125760	strh	w8, [x19]
0000000000125764	mov	x8, x20
0000000000125768	ldr	x9, [x8, #0x20]!
000000000012576c	ldrb	w10, [x8, #0x17]
0000000000125770	sxtb	w11, w10
0000000000125774	ldr	x12, [x8, #0x8]
0000000000125778	cmp	w11, #0x0
000000000012577c	csel	x1, x9, x8, lt
0000000000125780	csel	x2, x12, x10, lt
0000000000125784	mov	x0, x19
0000000000125788	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
000000000012578c	ldrsb	w8, [x20, #0x37]
0000000000125790	tbnz	w8, #0x1f, 0x1257a0
0000000000125794	and	x8, x8, #0xff
0000000000125798	cbnz	x8, 0x1257a8
000000000012579c	b	0x125920
00000000001257a0	ldr	x8, [x20, #0x28]
00000000001257a4	cbz	x8, 0x125920
00000000001257a8	ldrsb	w8, [x19, #0x17]
00000000001257ac	tbnz	w8, #0x1f, 0x1257e8
00000000001257b0	and	x8, x8, #0xff
00000000001257b4	cbnz	w8, 0x1257f0
00000000001257b8	ldr	q0, [x19]
00000000001257bc	str	q0, [sp, #0x20]
00000000001257c0	ldr	x8, [x19, #0x10]
00000000001257c4	str	x8, [sp, #0x30]
00000000001257c8	b	0x125808
00000000001257cc	ldr	x1, [x8, #0x28]
00000000001257d0	mov	x0, x19
00000000001257d4	ldp	x29, x30, [sp, #0x170]
00000000001257d8	ldp	x20, x19, [sp, #0x160]
00000000001257dc	ldp	x22, x21, [sp, #0x150]
00000000001257e0	add	sp, sp, #0x180
00000000001257e4	b	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001257e8	ldr	x8, [x19, #0x8]
00000000001257ec	cbz	x8, 0x1258d4
00000000001257f0	sub	x2, x8, #0x1
00000000001257f4	add	x0, sp, #0x20
00000000001257f8	mov	x4, sp
00000000001257fc	mov	x1, x19
0000000000125800	mov	x3, #-0x1
0000000000125804	bl	0x888da0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2ERKS5_mmRKS4_
0000000000125808	ldrsb	w8, [sp, #0x37]
000000000012580c	tbnz	w8, #0x1f, 0x125820
0000000000125810	cmp	w8, #0x1
0000000000125814	b.ne	0x125848
0000000000125818	add	x9, sp, #0x20
000000000012581c	b	0x125830
0000000000125820	ldr	x9, [sp, #0x28]
0000000000125824	cmp	x9, #0x1
0000000000125828	b.ne	0x125848
000000000012582c	ldr	x9, [sp, #0x20]
0000000000125830	ldrb	w9, [x9]
0000000000125834	cmp	w9, #0x20
0000000000125838	b.ne	0x125848
000000000012583c	mov	w20, #0x0
0000000000125840	tbz	w8, #0x7, 0x1258fc
0000000000125844	b	0x125904
0000000000125848	ldrsb	w8, [x19, #0x17]
000000000012584c	tbnz	w8, #0x1f, 0x12586c
0000000000125850	and	x8, x8, #0xff
0000000000125854	cbnz	w8, 0x125874
0000000000125858	ldr	q0, [x19]
000000000012585c	str	q0, [sp]
0000000000125860	ldr	x8, [x19, #0x10]
0000000000125864	str	x8, [sp, #0x10]
0000000000125868	b	0x12588c
000000000012586c	ldr	x8, [x19, #0x8]
0000000000125870	cbz	x8, 0x1259e4
0000000000125874	sub	x2, x8, #0x1
0000000000125878	mov	x0, sp
000000000012587c	sub	x4, x29, #0x28
0000000000125880	mov	x1, x19
0000000000125884	mov	x3, #-0x1
0000000000125888	bl	0x888da0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2ERKS5_mmRKS4_
000000000012588c	ldrsb	w8, [sp, #0x17]
0000000000125890	tbnz	w8, #0x1f, 0x1258ac
0000000000125894	cmp	w8, #0x1
0000000000125898	b.ne	0x1258cc
000000000012589c	ldrb	w8, [sp]
00000000001258a0	cmp	w8, #0x5f
00000000001258a4	cset	w20, ne
00000000001258a8	b	0x1258f4
00000000001258ac	ldr	x8, [sp, #0x8]
00000000001258b0	cmp	x8, #0x1
00000000001258b4	b.ne	0x1258e8
00000000001258b8	ldr	x8, [sp]
00000000001258bc	ldrb	w8, [x8]
00000000001258c0	cmp	w8, #0x5f
00000000001258c4	cset	w20, ne
00000000001258c8	b	0x1258ec
00000000001258cc	mov	w20, #0x1
00000000001258d0	b	0x1258f4
00000000001258d4	ldr	x1, [x19]
00000000001258d8	add	x0, sp, #0x20
00000000001258dc	mov	x2, #0x0
00000000001258e0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000001258e4	b	0x125808
00000000001258e8	mov	w20, #0x1
00000000001258ec	ldr	x0, [sp]
00000000001258f0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001258f4	ldrb	w8, [sp, #0x37]
00000000001258f8	tbnz	w8, #0x7, 0x125904
00000000001258fc	cbnz	w20, 0x125910
0000000000125900	b	0x125920
0000000000125904	ldr	x0, [sp, #0x20]
0000000000125908	bl	0x889280 ; symbol stub for: __ZdlPv
000000000012590c	cbz	w20, 0x125920
0000000000125910	adrp	x1, 2032 ; 0x915000
0000000000125914	add	x1, x1, #0x6c1 ; literal pool for: " "
0000000000125918	mov	x0, x19
000000000012591c	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
0000000000125920	add	x8, sp, #0x40
0000000000125924	add	x20, x8, #0x8
0000000000125928	add	x21, sp, #0x20
000000000012592c	add	x8, sp, #0x20
0000000000125930	mov	x0, x20
0000000000125934	bl	__ZNKSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEE3strEv
0000000000125938	ldrb	w8, [sp, #0x37]
000000000012593c	sxtb	w9, w8
0000000000125940	ldp	x10, x11, [sp, #0x20]
0000000000125944	cmp	w9, #0x0
0000000000125948	csel	x1, x10, x21, lt
000000000012594c	csel	x2, x11, x8, lt
0000000000125950	mov	x0, x19
0000000000125954	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
0000000000125958	ldrsb	w8, [sp, #0x37]
000000000012595c	tbz	w8, #0x1f, 0x125968
0000000000125960	ldr	x0, [sp, #0x20]
0000000000125964	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000125968	mov	x0, x19
000000000012596c	mov	w1, #0x3e
0000000000125970	bl	0x888d94 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE9push_backEc
0000000000125974	adrp	x19, 2227 ; 0x9d8000
0000000000125978	add	x19, x19, #0x6c8
000000000012597c	ldr	x8, [x19]
0000000000125980	str	x8, [sp, #0x40]
0000000000125984	ldr	x9, [x19, #0x18]
0000000000125988	ldur	x8, [x8, #-0x18]
000000000012598c	add	x21, sp, #0x40
0000000000125990	str	x9, [x21, x8]
0000000000125994	adrp	x8, 2227 ; 0x9d8000
0000000000125998	add	x8, x8, #0x750
000000000012599c	add	x8, x8, #0x10
00000000001259a0	str	x8, [sp, #0x48]
00000000001259a4	ldrsb	w8, [sp, #0x9f]
00000000001259a8	tbz	w8, #0x1f, 0x1259b4
00000000001259ac	ldr	x0, [sp, #0x88]
00000000001259b0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001259b4	mov	x0, x20
00000000001259b8	bl	0x88904c ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEED2Ev
00000000001259bc	add	x1, x19, #0x8
00000000001259c0	add	x0, sp, #0x40
00000000001259c4	bl	0x888f44 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEED2Ev
00000000001259c8	add	x0, x21, #0x70
00000000001259cc	bl	0x8891c0 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
00000000001259d0	ldp	x29, x30, [sp, #0x170]
00000000001259d4	ldp	x20, x19, [sp, #0x160]
00000000001259d8	ldp	x22, x21, [sp, #0x150]
00000000001259dc	add	sp, sp, #0x180
00000000001259e0	ret
00000000001259e4	ldr	x1, [x19]
00000000001259e8	mov	x0, sp
00000000001259ec	mov	x2, #0x0
00000000001259f0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000001259f4	b	0x12588c
00000000001259f8	b	0x125a00
00000000001259fc	b	0x125a24
0000000000125a00	mov	x20, x0
0000000000125a04	ldrsb	w8, [sp, #0x37]
0000000000125a08	tbz	w8, #0x1f, 0x125a28
0000000000125a0c	ldr	x0, [sp, #0x20]
0000000000125a10	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000125a14	b	0x125a28
0000000000125a18	b	0x125a24
0000000000125a1c	mov	x20, x0
0000000000125a20	b	0x125a38
0000000000125a24	mov	x20, x0
0000000000125a28	ldrsb	w8, [x19, #0x17]
0000000000125a2c	tbz	w8, #0x1f, 0x125a38
0000000000125a30	ldr	x0, [x19]
0000000000125a34	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000125a38	add	x0, sp, #0x40
0000000000125a3c	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEED1Ev
0000000000125a40	mov	x0, x20
0000000000125a44	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cs::csCodeNamesMap<ccGStereoCode>::GetText(ccGStereoCode const&) const`

- **符号原名**：`__ZNK2cs14csCodeNamesMapI13ccGStereoCodeE7GetTextERKS1_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：219 行

```asm
000000000012612c	sub	sp, sp, #0x180
0000000000126130	stp	x22, x21, [sp, #0x150]
0000000000126134	stp	x20, x19, [sp, #0x160]
0000000000126138	stp	x29, x30, [sp, #0x170]
000000000012613c	add	x29, sp, #0x170
0000000000126140	mov	x21, x1
0000000000126144	mov	x20, x0
0000000000126148	mov	x19, x8
000000000012614c	mov	x9, x0
0000000000126150	ldr	x11, [x9, #0x10]!
0000000000126154	cbz	x11, 0x126190
0000000000126158	ldr	w10, [x21]
000000000012615c	mov	x8, x9
0000000000126160	ldr	w12, [x11, #0x20]
0000000000126164	add	x13, x11, #0x8
0000000000126168	cmp	w12, w10
000000000012616c	csel	x12, x13, x11, lt
0000000000126170	csel	x8, x8, x11, lt
0000000000126174	ldr	x11, [x12]
0000000000126178	cbnz	x11, 0x126160
000000000012617c	cmp	x8, x9
0000000000126180	b.eq	0x126190
0000000000126184	ldr	w9, [x8, #0x20]
0000000000126188	cmp	w10, w9
000000000012618c	b.ge	0x12621c
0000000000126190	add	x0, sp, #0x40
0000000000126194	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006Ev
0000000000126198	ldr	w1, [x21]
000000000012619c	add	x0, sp, #0x40
00000000001261a0	bl	0x888f80 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEi
00000000001261a4	mov	w8, #0x1
00000000001261a8	strb	w8, [x19, #0x17]
00000000001261ac	mov	w8, #0x3c
00000000001261b0	strh	w8, [x19]
00000000001261b4	mov	x8, x20
00000000001261b8	ldr	x9, [x8, #0x20]!
00000000001261bc	ldrb	w10, [x8, #0x17]
00000000001261c0	sxtb	w11, w10
00000000001261c4	ldr	x12, [x8, #0x8]
00000000001261c8	cmp	w11, #0x0
00000000001261cc	csel	x1, x9, x8, lt
00000000001261d0	csel	x2, x12, x10, lt
00000000001261d4	mov	x0, x19
00000000001261d8	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000001261dc	ldrsb	w8, [x20, #0x37]
00000000001261e0	tbnz	w8, #0x1f, 0x1261f0
00000000001261e4	and	x8, x8, #0xff
00000000001261e8	cbnz	x8, 0x1261f8
00000000001261ec	b	0x126370
00000000001261f0	ldr	x8, [x20, #0x28]
00000000001261f4	cbz	x8, 0x126370
00000000001261f8	ldrsb	w8, [x19, #0x17]
00000000001261fc	tbnz	w8, #0x1f, 0x126238
0000000000126200	and	x8, x8, #0xff
0000000000126204	cbnz	w8, 0x126240
0000000000126208	ldr	q0, [x19]
000000000012620c	str	q0, [sp, #0x20]
0000000000126210	ldr	x8, [x19, #0x10]
0000000000126214	str	x8, [sp, #0x30]
0000000000126218	b	0x126258
000000000012621c	ldr	x1, [x8, #0x28]
0000000000126220	mov	x0, x19
0000000000126224	ldp	x29, x30, [sp, #0x170]
0000000000126228	ldp	x20, x19, [sp, #0x160]
000000000012622c	ldp	x22, x21, [sp, #0x150]
0000000000126230	add	sp, sp, #0x180
0000000000126234	b	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000126238	ldr	x8, [x19, #0x8]
000000000012623c	cbz	x8, 0x126324
0000000000126240	sub	x2, x8, #0x1
0000000000126244	add	x0, sp, #0x20
0000000000126248	mov	x4, sp
000000000012624c	mov	x1, x19
0000000000126250	mov	x3, #-0x1
0000000000126254	bl	0x888da0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2ERKS5_mmRKS4_
0000000000126258	ldrsb	w8, [sp, #0x37]
000000000012625c	tbnz	w8, #0x1f, 0x126270
0000000000126260	cmp	w8, #0x1
0000000000126264	b.ne	0x126298
0000000000126268	add	x9, sp, #0x20
000000000012626c	b	0x126280
0000000000126270	ldr	x9, [sp, #0x28]
0000000000126274	cmp	x9, #0x1
0000000000126278	b.ne	0x126298
000000000012627c	ldr	x9, [sp, #0x20]
0000000000126280	ldrb	w9, [x9]
0000000000126284	cmp	w9, #0x20
0000000000126288	b.ne	0x126298
000000000012628c	mov	w20, #0x0
0000000000126290	tbz	w8, #0x7, 0x12634c
0000000000126294	b	0x126354
0000000000126298	ldrsb	w8, [x19, #0x17]
000000000012629c	tbnz	w8, #0x1f, 0x1262bc
00000000001262a0	and	x8, x8, #0xff
00000000001262a4	cbnz	w8, 0x1262c4
00000000001262a8	ldr	q0, [x19]
00000000001262ac	str	q0, [sp]
00000000001262b0	ldr	x8, [x19, #0x10]
00000000001262b4	str	x8, [sp, #0x10]
00000000001262b8	b	0x1262dc
00000000001262bc	ldr	x8, [x19, #0x8]
00000000001262c0	cbz	x8, 0x126434
00000000001262c4	sub	x2, x8, #0x1
00000000001262c8	mov	x0, sp
00000000001262cc	sub	x4, x29, #0x28
00000000001262d0	mov	x1, x19
00000000001262d4	mov	x3, #-0x1
00000000001262d8	bl	0x888da0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2ERKS5_mmRKS4_
00000000001262dc	ldrsb	w8, [sp, #0x17]
00000000001262e0	tbnz	w8, #0x1f, 0x1262fc
00000000001262e4	cmp	w8, #0x1
00000000001262e8	b.ne	0x12631c
00000000001262ec	ldrb	w8, [sp]
00000000001262f0	cmp	w8, #0x5f
00000000001262f4	cset	w20, ne
00000000001262f8	b	0x126344
00000000001262fc	ldr	x8, [sp, #0x8]
0000000000126300	cmp	x8, #0x1
0000000000126304	b.ne	0x126338
0000000000126308	ldr	x8, [sp]
000000000012630c	ldrb	w8, [x8]
0000000000126310	cmp	w8, #0x5f
0000000000126314	cset	w20, ne
0000000000126318	b	0x12633c
000000000012631c	mov	w20, #0x1
0000000000126320	b	0x126344
0000000000126324	ldr	x1, [x19]
0000000000126328	add	x0, sp, #0x20
000000000012632c	mov	x2, #0x0
0000000000126330	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
0000000000126334	b	0x126258
0000000000126338	mov	w20, #0x1
000000000012633c	ldr	x0, [sp]
0000000000126340	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000126344	ldrb	w8, [sp, #0x37]
0000000000126348	tbnz	w8, #0x7, 0x126354
000000000012634c	cbnz	w20, 0x126360
0000000000126350	b	0x126370
0000000000126354	ldr	x0, [sp, #0x20]
0000000000126358	bl	0x889280 ; symbol stub for: __ZdlPv
000000000012635c	cbz	w20, 0x126370
0000000000126360	adrp	x1, 2031 ; 0x915000
0000000000126364	add	x1, x1, #0x6c1 ; literal pool for: " "
0000000000126368	mov	x0, x19
000000000012636c	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
0000000000126370	add	x8, sp, #0x40
0000000000126374	add	x20, x8, #0x8
0000000000126378	add	x21, sp, #0x20
000000000012637c	add	x8, sp, #0x20
0000000000126380	mov	x0, x20
0000000000126384	bl	__ZNKSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEE3strEv
0000000000126388	ldrb	w8, [sp, #0x37]
000000000012638c	sxtb	w9, w8
0000000000126390	ldp	x10, x11, [sp, #0x20]
0000000000126394	cmp	w9, #0x0
0000000000126398	csel	x1, x10, x21, lt
000000000012639c	csel	x2, x11, x8, lt
00000000001263a0	mov	x0, x19
00000000001263a4	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000001263a8	ldrsb	w8, [sp, #0x37]
00000000001263ac	tbz	w8, #0x1f, 0x1263b8
00000000001263b0	ldr	x0, [sp, #0x20]
00000000001263b4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001263b8	mov	x0, x19
00000000001263bc	mov	w1, #0x3e
00000000001263c0	bl	0x888d94 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE9push_backEc
00000000001263c4	adrp	x19, 2226 ; 0x9d8000
00000000001263c8	add	x19, x19, #0x6c8
00000000001263cc	ldr	x8, [x19]
00000000001263d0	str	x8, [sp, #0x40]
00000000001263d4	ldr	x9, [x19, #0x18]
00000000001263d8	ldur	x8, [x8, #-0x18]
00000000001263dc	add	x21, sp, #0x40
00000000001263e0	str	x9, [x21, x8]
00000000001263e4	adrp	x8, 2226 ; 0x9d8000
00000000001263e8	add	x8, x8, #0x750
00000000001263ec	add	x8, x8, #0x10
00000000001263f0	str	x8, [sp, #0x48]
00000000001263f4	ldrsb	w8, [sp, #0x9f]
00000000001263f8	tbz	w8, #0x1f, 0x126404
00000000001263fc	ldr	x0, [sp, #0x88]
0000000000126400	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000126404	mov	x0, x20
0000000000126408	bl	0x88904c ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEED2Ev
000000000012640c	add	x1, x19, #0x8
0000000000126410	add	x0, sp, #0x40
0000000000126414	bl	0x888f44 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEED2Ev
0000000000126418	add	x0, x21, #0x70
000000000012641c	bl	0x8891c0 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
0000000000126420	ldp	x29, x30, [sp, #0x170]
0000000000126424	ldp	x20, x19, [sp, #0x160]
0000000000126428	ldp	x22, x21, [sp, #0x150]
000000000012642c	add	sp, sp, #0x180
0000000000126430	ret
0000000000126434	ldr	x1, [x19]
0000000000126438	mov	x0, sp
000000000012643c	mov	x2, #0x0
0000000000126440	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
0000000000126444	b	0x1262dc
0000000000126448	b	0x126450
000000000012644c	b	0x126474
0000000000126450	mov	x20, x0
0000000000126454	ldrsb	w8, [sp, #0x37]
0000000000126458	tbz	w8, #0x1f, 0x126478
000000000012645c	ldr	x0, [sp, #0x20]
0000000000126460	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000126464	b	0x126478
0000000000126468	b	0x126474
000000000012646c	mov	x20, x0
0000000000126470	b	0x126488
0000000000126474	mov	x20, x0
0000000000126478	ldrsb	w8, [x19, #0x17]
000000000012647c	tbz	w8, #0x1f, 0x126488
0000000000126480	ldr	x0, [x19]
0000000000126484	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000126488	add	x0, sp, #0x40
000000000012648c	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEED1Ev
0000000000126490	mov	x0, x20
0000000000126494	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cs::csCodeNamesMap<ccTetDbLogic::NormalMode>::GetText(ccTetDbLogic::NormalMode const&) const`

- **符号原名**：`__ZNK2cs14csCodeNamesMapIN12ccTetDbLogic10NormalModeEE7GetTextERKS2_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：219 行

```asm
00000000001df60c	sub	sp, sp, #0x180
00000000001df610	stp	x22, x21, [sp, #0x150]
00000000001df614	stp	x20, x19, [sp, #0x160]
00000000001df618	stp	x29, x30, [sp, #0x170]
00000000001df61c	add	x29, sp, #0x170
00000000001df620	mov	x21, x1
00000000001df624	mov	x20, x0
00000000001df628	mov	x19, x8
00000000001df62c	mov	x9, x0
00000000001df630	ldr	x11, [x9, #0x10]!
00000000001df634	cbz	x11, 0x1df670
00000000001df638	ldr	w10, [x21]
00000000001df63c	mov	x8, x9
00000000001df640	ldr	w12, [x11, #0x20]
00000000001df644	add	x13, x11, #0x8
00000000001df648	cmp	w12, w10
00000000001df64c	csel	x12, x13, x11, lt
00000000001df650	csel	x8, x8, x11, lt
00000000001df654	ldr	x11, [x12]
00000000001df658	cbnz	x11, 0x1df640
00000000001df65c	cmp	x8, x9
00000000001df660	b.eq	0x1df670
00000000001df664	ldr	w9, [x8, #0x20]
00000000001df668	cmp	w10, w9
00000000001df66c	b.ge	0x1df6fc
00000000001df670	add	x0, sp, #0x40
00000000001df674	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006Ev
00000000001df678	ldr	w1, [x21]
00000000001df67c	add	x0, sp, #0x40
00000000001df680	bl	0x888f80 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEi
00000000001df684	mov	w8, #0x1
00000000001df688	strb	w8, [x19, #0x17]
00000000001df68c	mov	w8, #0x3c
00000000001df690	strh	w8, [x19]
00000000001df694	mov	x8, x20
00000000001df698	ldr	x9, [x8, #0x20]!
00000000001df69c	ldrb	w10, [x8, #0x17]
00000000001df6a0	sxtb	w11, w10
00000000001df6a4	ldr	x12, [x8, #0x8]
00000000001df6a8	cmp	w11, #0x0
00000000001df6ac	csel	x1, x9, x8, lt
00000000001df6b0	csel	x2, x12, x10, lt
00000000001df6b4	mov	x0, x19
00000000001df6b8	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000001df6bc	ldrsb	w8, [x20, #0x37]
00000000001df6c0	tbnz	w8, #0x1f, 0x1df6d0
00000000001df6c4	and	x8, x8, #0xff
00000000001df6c8	cbnz	x8, 0x1df6d8
00000000001df6cc	b	0x1df850
00000000001df6d0	ldr	x8, [x20, #0x28]
00000000001df6d4	cbz	x8, 0x1df850
00000000001df6d8	ldrsb	w8, [x19, #0x17]
00000000001df6dc	tbnz	w8, #0x1f, 0x1df718
00000000001df6e0	and	x8, x8, #0xff
00000000001df6e4	cbnz	w8, 0x1df720
00000000001df6e8	ldr	q0, [x19]
00000000001df6ec	str	q0, [sp, #0x20]
00000000001df6f0	ldr	x8, [x19, #0x10]
00000000001df6f4	str	x8, [sp, #0x30]
00000000001df6f8	b	0x1df738
00000000001df6fc	ldr	x1, [x8, #0x28]
00000000001df700	mov	x0, x19
00000000001df704	ldp	x29, x30, [sp, #0x170]
00000000001df708	ldp	x20, x19, [sp, #0x160]
00000000001df70c	ldp	x22, x21, [sp, #0x150]
00000000001df710	add	sp, sp, #0x180
00000000001df714	b	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001df718	ldr	x8, [x19, #0x8]
00000000001df71c	cbz	x8, 0x1df804
00000000001df720	sub	x2, x8, #0x1
00000000001df724	add	x0, sp, #0x20
00000000001df728	mov	x4, sp
00000000001df72c	mov	x1, x19
00000000001df730	mov	x3, #-0x1
00000000001df734	bl	0x888da0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2ERKS5_mmRKS4_
00000000001df738	ldrsb	w8, [sp, #0x37]
00000000001df73c	tbnz	w8, #0x1f, 0x1df750
00000000001df740	cmp	w8, #0x1
00000000001df744	b.ne	0x1df778
00000000001df748	add	x9, sp, #0x20
00000000001df74c	b	0x1df760
00000000001df750	ldr	x9, [sp, #0x28]
00000000001df754	cmp	x9, #0x1
00000000001df758	b.ne	0x1df778
00000000001df75c	ldr	x9, [sp, #0x20]
00000000001df760	ldrb	w9, [x9]
00000000001df764	cmp	w9, #0x20
00000000001df768	b.ne	0x1df778
00000000001df76c	mov	w20, #0x0
00000000001df770	tbz	w8, #0x7, 0x1df82c
00000000001df774	b	0x1df834
00000000001df778	ldrsb	w8, [x19, #0x17]
00000000001df77c	tbnz	w8, #0x1f, 0x1df79c
00000000001df780	and	x8, x8, #0xff
00000000001df784	cbnz	w8, 0x1df7a4
00000000001df788	ldr	q0, [x19]
00000000001df78c	str	q0, [sp]
00000000001df790	ldr	x8, [x19, #0x10]
00000000001df794	str	x8, [sp, #0x10]
00000000001df798	b	0x1df7bc
00000000001df79c	ldr	x8, [x19, #0x8]
00000000001df7a0	cbz	x8, 0x1df914
00000000001df7a4	sub	x2, x8, #0x1
00000000001df7a8	mov	x0, sp
00000000001df7ac	sub	x4, x29, #0x28
00000000001df7b0	mov	x1, x19
00000000001df7b4	mov	x3, #-0x1
00000000001df7b8	bl	0x888da0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2ERKS5_mmRKS4_
00000000001df7bc	ldrsb	w8, [sp, #0x17]
00000000001df7c0	tbnz	w8, #0x1f, 0x1df7dc
00000000001df7c4	cmp	w8, #0x1
00000000001df7c8	b.ne	0x1df7fc
00000000001df7cc	ldrb	w8, [sp]
00000000001df7d0	cmp	w8, #0x5f
00000000001df7d4	cset	w20, ne
00000000001df7d8	b	0x1df824
00000000001df7dc	ldr	x8, [sp, #0x8]
00000000001df7e0	cmp	x8, #0x1
00000000001df7e4	b.ne	0x1df818
00000000001df7e8	ldr	x8, [sp]
00000000001df7ec	ldrb	w8, [x8]
00000000001df7f0	cmp	w8, #0x5f
00000000001df7f4	cset	w20, ne
00000000001df7f8	b	0x1df81c
00000000001df7fc	mov	w20, #0x1
00000000001df800	b	0x1df824
00000000001df804	ldr	x1, [x19]
00000000001df808	add	x0, sp, #0x20
00000000001df80c	mov	x2, #0x0
00000000001df810	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000001df814	b	0x1df738
00000000001df818	mov	w20, #0x1
00000000001df81c	ldr	x0, [sp]
00000000001df820	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001df824	ldrb	w8, [sp, #0x37]
00000000001df828	tbnz	w8, #0x7, 0x1df834
00000000001df82c	cbnz	w20, 0x1df840
00000000001df830	b	0x1df850
00000000001df834	ldr	x0, [sp, #0x20]
00000000001df838	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001df83c	cbz	w20, 0x1df850
00000000001df840	adrp	x1, 1846 ; 0x915000
00000000001df844	add	x1, x1, #0x6c1 ; literal pool for: " "
00000000001df848	mov	x0, x19
00000000001df84c	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000001df850	add	x8, sp, #0x40
00000000001df854	add	x20, x8, #0x8
00000000001df858	add	x21, sp, #0x20
00000000001df85c	add	x8, sp, #0x20
00000000001df860	mov	x0, x20
00000000001df864	bl	__ZNKSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEE3strEv
00000000001df868	ldrb	w8, [sp, #0x37]
00000000001df86c	sxtb	w9, w8
00000000001df870	ldp	x10, x11, [sp, #0x20]
00000000001df874	cmp	w9, #0x0
00000000001df878	csel	x1, x10, x21, lt
00000000001df87c	csel	x2, x11, x8, lt
00000000001df880	mov	x0, x19
00000000001df884	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000001df888	ldrsb	w8, [sp, #0x37]
00000000001df88c	tbz	w8, #0x1f, 0x1df898
00000000001df890	ldr	x0, [sp, #0x20]
00000000001df894	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001df898	mov	x0, x19
00000000001df89c	mov	w1, #0x3e
00000000001df8a0	bl	0x888d94 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE9push_backEc
00000000001df8a4	adrp	x19, 2041 ; 0x9d8000
00000000001df8a8	add	x19, x19, #0x6c8
00000000001df8ac	ldr	x8, [x19]
00000000001df8b0	str	x8, [sp, #0x40]
00000000001df8b4	ldr	x9, [x19, #0x18]
00000000001df8b8	ldur	x8, [x8, #-0x18]
00000000001df8bc	add	x21, sp, #0x40
00000000001df8c0	str	x9, [x21, x8]
00000000001df8c4	adrp	x8, 2041 ; 0x9d8000
00000000001df8c8	add	x8, x8, #0x750
00000000001df8cc	add	x8, x8, #0x10
00000000001df8d0	str	x8, [sp, #0x48]
00000000001df8d4	ldrsb	w8, [sp, #0x9f]
00000000001df8d8	tbz	w8, #0x1f, 0x1df8e4
00000000001df8dc	ldr	x0, [sp, #0x88]
00000000001df8e0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001df8e4	mov	x0, x20
00000000001df8e8	bl	0x88904c ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEED2Ev
00000000001df8ec	add	x1, x19, #0x8
00000000001df8f0	add	x0, sp, #0x40
00000000001df8f4	bl	0x888f44 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEED2Ev
00000000001df8f8	add	x0, x21, #0x70
00000000001df8fc	bl	0x8891c0 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
00000000001df900	ldp	x29, x30, [sp, #0x170]
00000000001df904	ldp	x20, x19, [sp, #0x160]
00000000001df908	ldp	x22, x21, [sp, #0x150]
00000000001df90c	add	sp, sp, #0x180
00000000001df910	ret
00000000001df914	ldr	x1, [x19]
00000000001df918	mov	x0, sp
00000000001df91c	mov	x2, #0x0
00000000001df920	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000001df924	b	0x1df7bc
00000000001df928	b	0x1df930
00000000001df92c	b	0x1df954
00000000001df930	mov	x20, x0
00000000001df934	ldrsb	w8, [sp, #0x37]
00000000001df938	tbz	w8, #0x1f, 0x1df958
00000000001df93c	ldr	x0, [sp, #0x20]
00000000001df940	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001df944	b	0x1df958
00000000001df948	b	0x1df954
00000000001df94c	mov	x20, x0
00000000001df950	b	0x1df968
00000000001df954	mov	x20, x0
00000000001df958	ldrsb	w8, [x19, #0x17]
00000000001df95c	tbz	w8, #0x1f, 0x1df968
00000000001df960	ldr	x0, [x19]
00000000001df964	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001df968	add	x0, sp, #0x40
00000000001df96c	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEED1Ev
00000000001df970	mov	x0, x20
00000000001df974	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cs::csCodeNamesMap<long>::GetText(long const&) const`

- **符号原名**：`__ZNK2cs14csCodeNamesMapIlE7GetTextERKl`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：219 行

```asm
0000000000277928	sub	sp, sp, #0x180
000000000027792c	stp	x22, x21, [sp, #0x150]
0000000000277930	stp	x20, x19, [sp, #0x160]
0000000000277934	stp	x29, x30, [sp, #0x170]
0000000000277938	add	x29, sp, #0x170
000000000027793c	mov	x21, x1
0000000000277940	mov	x20, x0
0000000000277944	mov	x19, x8
0000000000277948	mov	x9, x0
000000000027794c	ldr	x11, [x9, #0x10]!
0000000000277950	cbz	x11, 0x27798c
0000000000277954	ldr	x10, [x21]
0000000000277958	mov	x8, x9
000000000027795c	ldr	x12, [x11, #0x20]
0000000000277960	add	x13, x11, #0x8
0000000000277964	cmp	x12, x10
0000000000277968	csel	x12, x13, x11, lt
000000000027796c	csel	x8, x8, x11, lt
0000000000277970	ldr	x11, [x12]
0000000000277974	cbnz	x11, 0x27795c
0000000000277978	cmp	x8, x9
000000000027797c	b.eq	0x27798c
0000000000277980	ldr	x9, [x8, #0x20]
0000000000277984	cmp	x10, x9
0000000000277988	b.ge	0x277a18
000000000027798c	add	x0, sp, #0x40
0000000000277990	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006Ev
0000000000277994	ldr	x1, [x21]
0000000000277998	add	x0, sp, #0x40
000000000027799c	bl	0x888f98 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEl
00000000002779a0	mov	w8, #0x1
00000000002779a4	strb	w8, [x19, #0x17]
00000000002779a8	mov	w8, #0x3c
00000000002779ac	strh	w8, [x19]
00000000002779b0	mov	x8, x20
00000000002779b4	ldr	x9, [x8, #0x20]!
00000000002779b8	ldrb	w10, [x8, #0x17]
00000000002779bc	sxtb	w11, w10
00000000002779c0	ldr	x12, [x8, #0x8]
00000000002779c4	cmp	w11, #0x0
00000000002779c8	csel	x1, x9, x8, lt
00000000002779cc	csel	x2, x12, x10, lt
00000000002779d0	mov	x0, x19
00000000002779d4	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000002779d8	ldrsb	w8, [x20, #0x37]
00000000002779dc	tbnz	w8, #0x1f, 0x2779ec
00000000002779e0	and	x8, x8, #0xff
00000000002779e4	cbnz	x8, 0x2779f4
00000000002779e8	b	0x277b6c
00000000002779ec	ldr	x8, [x20, #0x28]
00000000002779f0	cbz	x8, 0x277b6c
00000000002779f4	ldrsb	w8, [x19, #0x17]
00000000002779f8	tbnz	w8, #0x1f, 0x277a34
00000000002779fc	and	x8, x8, #0xff
0000000000277a00	cbnz	w8, 0x277a3c
0000000000277a04	ldr	q0, [x19]
0000000000277a08	str	q0, [sp, #0x20]
0000000000277a0c	ldr	x8, [x19, #0x10]
0000000000277a10	str	x8, [sp, #0x30]
0000000000277a14	b	0x277a54
0000000000277a18	ldr	x1, [x8, #0x28]
0000000000277a1c	mov	x0, x19
0000000000277a20	ldp	x29, x30, [sp, #0x170]
0000000000277a24	ldp	x20, x19, [sp, #0x160]
0000000000277a28	ldp	x22, x21, [sp, #0x150]
0000000000277a2c	add	sp, sp, #0x180
0000000000277a30	b	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000277a34	ldr	x8, [x19, #0x8]
0000000000277a38	cbz	x8, 0x277b20
0000000000277a3c	sub	x2, x8, #0x1
0000000000277a40	add	x0, sp, #0x20
0000000000277a44	mov	x4, sp
0000000000277a48	mov	x1, x19
0000000000277a4c	mov	x3, #-0x1
0000000000277a50	bl	0x888da0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2ERKS5_mmRKS4_
0000000000277a54	ldrsb	w8, [sp, #0x37]
0000000000277a58	tbnz	w8, #0x1f, 0x277a6c
0000000000277a5c	cmp	w8, #0x1
0000000000277a60	b.ne	0x277a94
0000000000277a64	add	x9, sp, #0x20
0000000000277a68	b	0x277a7c
0000000000277a6c	ldr	x9, [sp, #0x28]
0000000000277a70	cmp	x9, #0x1
0000000000277a74	b.ne	0x277a94
0000000000277a78	ldr	x9, [sp, #0x20]
0000000000277a7c	ldrb	w9, [x9]
0000000000277a80	cmp	w9, #0x20
0000000000277a84	b.ne	0x277a94
0000000000277a88	mov	w20, #0x0
0000000000277a8c	tbz	w8, #0x7, 0x277b48
0000000000277a90	b	0x277b50
0000000000277a94	ldrsb	w8, [x19, #0x17]
0000000000277a98	tbnz	w8, #0x1f, 0x277ab8
0000000000277a9c	and	x8, x8, #0xff
0000000000277aa0	cbnz	w8, 0x277ac0
0000000000277aa4	ldr	q0, [x19]
0000000000277aa8	str	q0, [sp]
0000000000277aac	ldr	x8, [x19, #0x10]
0000000000277ab0	str	x8, [sp, #0x10]
0000000000277ab4	b	0x277ad8
0000000000277ab8	ldr	x8, [x19, #0x8]
0000000000277abc	cbz	x8, 0x277c30
0000000000277ac0	sub	x2, x8, #0x1
0000000000277ac4	mov	x0, sp
0000000000277ac8	sub	x4, x29, #0x28
0000000000277acc	mov	x1, x19
0000000000277ad0	mov	x3, #-0x1
0000000000277ad4	bl	0x888da0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2ERKS5_mmRKS4_
0000000000277ad8	ldrsb	w8, [sp, #0x17]
0000000000277adc	tbnz	w8, #0x1f, 0x277af8
0000000000277ae0	cmp	w8, #0x1
0000000000277ae4	b.ne	0x277b18
0000000000277ae8	ldrb	w8, [sp]
0000000000277aec	cmp	w8, #0x5f
0000000000277af0	cset	w20, ne
0000000000277af4	b	0x277b40
0000000000277af8	ldr	x8, [sp, #0x8]
0000000000277afc	cmp	x8, #0x1
0000000000277b00	b.ne	0x277b34
0000000000277b04	ldr	x8, [sp]
0000000000277b08	ldrb	w8, [x8]
0000000000277b0c	cmp	w8, #0x5f
0000000000277b10	cset	w20, ne
0000000000277b14	b	0x277b38
0000000000277b18	mov	w20, #0x1
0000000000277b1c	b	0x277b40
0000000000277b20	ldr	x1, [x19]
0000000000277b24	add	x0, sp, #0x20
0000000000277b28	mov	x2, #0x0
0000000000277b2c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
0000000000277b30	b	0x277a54
0000000000277b34	mov	w20, #0x1
0000000000277b38	ldr	x0, [sp]
0000000000277b3c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000277b40	ldrb	w8, [sp, #0x37]
0000000000277b44	tbnz	w8, #0x7, 0x277b50
0000000000277b48	cbnz	w20, 0x277b5c
0000000000277b4c	b	0x277b6c
0000000000277b50	ldr	x0, [sp, #0x20]
0000000000277b54	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000277b58	cbz	w20, 0x277b6c
0000000000277b5c	adrp	x1, 1694 ; 0x915000
0000000000277b60	add	x1, x1, #0x6c1 ; literal pool for: " "
0000000000277b64	mov	x0, x19
0000000000277b68	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
0000000000277b6c	add	x8, sp, #0x40
0000000000277b70	add	x20, x8, #0x8
0000000000277b74	add	x21, sp, #0x20
0000000000277b78	add	x8, sp, #0x20
0000000000277b7c	mov	x0, x20
0000000000277b80	bl	__ZNKSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEE3strEv
0000000000277b84	ldrb	w8, [sp, #0x37]
0000000000277b88	sxtb	w9, w8
0000000000277b8c	ldp	x10, x11, [sp, #0x20]
0000000000277b90	cmp	w9, #0x0
0000000000277b94	csel	x1, x10, x21, lt
0000000000277b98	csel	x2, x11, x8, lt
0000000000277b9c	mov	x0, x19
0000000000277ba0	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
0000000000277ba4	ldrsb	w8, [sp, #0x37]
0000000000277ba8	tbz	w8, #0x1f, 0x277bb4
0000000000277bac	ldr	x0, [sp, #0x20]
0000000000277bb0	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000277bb4	mov	x0, x19
0000000000277bb8	mov	w1, #0x3e
0000000000277bbc	bl	0x888d94 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE9push_backEc
0000000000277bc0	adrp	x19, 1889 ; 0x9d8000
0000000000277bc4	add	x19, x19, #0x6c8
0000000000277bc8	ldr	x8, [x19]
0000000000277bcc	str	x8, [sp, #0x40]
0000000000277bd0	ldr	x9, [x19, #0x18]
0000000000277bd4	ldur	x8, [x8, #-0x18]
0000000000277bd8	add	x21, sp, #0x40
0000000000277bdc	str	x9, [x21, x8]
0000000000277be0	adrp	x8, 1889 ; 0x9d8000
0000000000277be4	add	x8, x8, #0x750
0000000000277be8	add	x8, x8, #0x10
0000000000277bec	str	x8, [sp, #0x48]
0000000000277bf0	ldrsb	w8, [sp, #0x9f]
0000000000277bf4	tbz	w8, #0x1f, 0x277c00
0000000000277bf8	ldr	x0, [sp, #0x88]
0000000000277bfc	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000277c00	mov	x0, x20
0000000000277c04	bl	0x88904c ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEED2Ev
0000000000277c08	add	x1, x19, #0x8
0000000000277c0c	add	x0, sp, #0x40
0000000000277c10	bl	0x888f44 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEED2Ev
0000000000277c14	add	x0, x21, #0x70
0000000000277c18	bl	0x8891c0 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
0000000000277c1c	ldp	x29, x30, [sp, #0x170]
0000000000277c20	ldp	x20, x19, [sp, #0x160]
0000000000277c24	ldp	x22, x21, [sp, #0x150]
0000000000277c28	add	sp, sp, #0x180
0000000000277c2c	ret
0000000000277c30	ldr	x1, [x19]
0000000000277c34	mov	x0, sp
0000000000277c38	mov	x2, #0x0
0000000000277c3c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
0000000000277c40	b	0x277ad8
0000000000277c44	b	0x277c4c
0000000000277c48	b	0x277c70
0000000000277c4c	mov	x20, x0
0000000000277c50	ldrsb	w8, [sp, #0x37]
0000000000277c54	tbz	w8, #0x1f, 0x277c74
0000000000277c58	ldr	x0, [sp, #0x20]
0000000000277c5c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000277c60	b	0x277c74
0000000000277c64	b	0x277c70
0000000000277c68	mov	x20, x0
0000000000277c6c	b	0x277c84
0000000000277c70	mov	x20, x0
0000000000277c74	ldrsb	w8, [x19, #0x17]
0000000000277c78	tbz	w8, #0x1f, 0x277c84
0000000000277c7c	ldr	x0, [x19]
0000000000277c80	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000277c84	add	x0, sp, #0x40
0000000000277c88	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEED1Ev
0000000000277c8c	mov	x0, x20
0000000000277c90	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cs::csCodeNamesMap<ccComparisonPacket::DiffType>::GetText(ccComparisonPacket::DiffType const&) const`

- **符号原名**：`__ZNK2cs14csCodeNamesMapIN18ccComparisonPacket8DiffTypeEE7GetTextERKS2_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：219 行

```asm
0000000000332b0c	sub	sp, sp, #0x180
0000000000332b10	stp	x22, x21, [sp, #0x150]
0000000000332b14	stp	x20, x19, [sp, #0x160]
0000000000332b18	stp	x29, x30, [sp, #0x170]
0000000000332b1c	add	x29, sp, #0x170
0000000000332b20	mov	x21, x1
0000000000332b24	mov	x20, x0
0000000000332b28	mov	x19, x8
0000000000332b2c	mov	x9, x0
0000000000332b30	ldr	x11, [x9, #0x10]!
0000000000332b34	cbz	x11, 0x332b70
0000000000332b38	ldr	w10, [x21]
0000000000332b3c	mov	x8, x9
0000000000332b40	ldr	w12, [x11, #0x20]
0000000000332b44	add	x13, x11, #0x8
0000000000332b48	cmp	w12, w10
0000000000332b4c	csel	x12, x13, x11, lt
0000000000332b50	csel	x8, x8, x11, lt
0000000000332b54	ldr	x11, [x12]
0000000000332b58	cbnz	x11, 0x332b40
0000000000332b5c	cmp	x8, x9
0000000000332b60	b.eq	0x332b70
0000000000332b64	ldr	w9, [x8, #0x20]
0000000000332b68	cmp	w10, w9
0000000000332b6c	b.ge	0x332bfc
0000000000332b70	add	x0, sp, #0x40
0000000000332b74	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006Ev
0000000000332b78	ldr	w1, [x21]
0000000000332b7c	add	x0, sp, #0x40
0000000000332b80	bl	0x888f80 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEi
0000000000332b84	mov	w8, #0x1
0000000000332b88	strb	w8, [x19, #0x17]
0000000000332b8c	mov	w8, #0x3c
0000000000332b90	strh	w8, [x19]
0000000000332b94	mov	x8, x20
0000000000332b98	ldr	x9, [x8, #0x20]!
0000000000332b9c	ldrb	w10, [x8, #0x17]
0000000000332ba0	sxtb	w11, w10
0000000000332ba4	ldr	x12, [x8, #0x8]
0000000000332ba8	cmp	w11, #0x0
0000000000332bac	csel	x1, x9, x8, lt
0000000000332bb0	csel	x2, x12, x10, lt
0000000000332bb4	mov	x0, x19
0000000000332bb8	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
0000000000332bbc	ldrsb	w8, [x20, #0x37]
0000000000332bc0	tbnz	w8, #0x1f, 0x332bd0
0000000000332bc4	and	x8, x8, #0xff
0000000000332bc8	cbnz	x8, 0x332bd8
0000000000332bcc	b	0x332d50
0000000000332bd0	ldr	x8, [x20, #0x28]
0000000000332bd4	cbz	x8, 0x332d50
0000000000332bd8	ldrsb	w8, [x19, #0x17]
0000000000332bdc	tbnz	w8, #0x1f, 0x332c18
0000000000332be0	and	x8, x8, #0xff
0000000000332be4	cbnz	w8, 0x332c20
0000000000332be8	ldr	q0, [x19]
0000000000332bec	str	q0, [sp, #0x20]
0000000000332bf0	ldr	x8, [x19, #0x10]
0000000000332bf4	str	x8, [sp, #0x30]
0000000000332bf8	b	0x332c38
0000000000332bfc	ldr	x1, [x8, #0x28]
0000000000332c00	mov	x0, x19
0000000000332c04	ldp	x29, x30, [sp, #0x170]
0000000000332c08	ldp	x20, x19, [sp, #0x160]
0000000000332c0c	ldp	x22, x21, [sp, #0x150]
0000000000332c10	add	sp, sp, #0x180
0000000000332c14	b	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000332c18	ldr	x8, [x19, #0x8]
0000000000332c1c	cbz	x8, 0x332d04
0000000000332c20	sub	x2, x8, #0x1
0000000000332c24	add	x0, sp, #0x20
0000000000332c28	mov	x4, sp
0000000000332c2c	mov	x1, x19
0000000000332c30	mov	x3, #-0x1
0000000000332c34	bl	0x888da0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2ERKS5_mmRKS4_
0000000000332c38	ldrsb	w8, [sp, #0x37]
0000000000332c3c	tbnz	w8, #0x1f, 0x332c50
0000000000332c40	cmp	w8, #0x1
0000000000332c44	b.ne	0x332c78
0000000000332c48	add	x9, sp, #0x20
0000000000332c4c	b	0x332c60
0000000000332c50	ldr	x9, [sp, #0x28]
0000000000332c54	cmp	x9, #0x1
0000000000332c58	b.ne	0x332c78
0000000000332c5c	ldr	x9, [sp, #0x20]
0000000000332c60	ldrb	w9, [x9]
0000000000332c64	cmp	w9, #0x20
0000000000332c68	b.ne	0x332c78
0000000000332c6c	mov	w20, #0x0
0000000000332c70	tbz	w8, #0x7, 0x332d2c
0000000000332c74	b	0x332d34
0000000000332c78	ldrsb	w8, [x19, #0x17]
0000000000332c7c	tbnz	w8, #0x1f, 0x332c9c
0000000000332c80	and	x8, x8, #0xff
0000000000332c84	cbnz	w8, 0x332ca4
0000000000332c88	ldr	q0, [x19]
0000000000332c8c	str	q0, [sp]
0000000000332c90	ldr	x8, [x19, #0x10]
0000000000332c94	str	x8, [sp, #0x10]
0000000000332c98	b	0x332cbc
0000000000332c9c	ldr	x8, [x19, #0x8]
0000000000332ca0	cbz	x8, 0x332e14
0000000000332ca4	sub	x2, x8, #0x1
0000000000332ca8	mov	x0, sp
0000000000332cac	sub	x4, x29, #0x28
0000000000332cb0	mov	x1, x19
0000000000332cb4	mov	x3, #-0x1
0000000000332cb8	bl	0x888da0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2ERKS5_mmRKS4_
0000000000332cbc	ldrsb	w8, [sp, #0x17]
0000000000332cc0	tbnz	w8, #0x1f, 0x332cdc
0000000000332cc4	cmp	w8, #0x1
0000000000332cc8	b.ne	0x332cfc
0000000000332ccc	ldrb	w8, [sp]
0000000000332cd0	cmp	w8, #0x5f
0000000000332cd4	cset	w20, ne
0000000000332cd8	b	0x332d24
0000000000332cdc	ldr	x8, [sp, #0x8]
0000000000332ce0	cmp	x8, #0x1
0000000000332ce4	b.ne	0x332d18
0000000000332ce8	ldr	x8, [sp]
0000000000332cec	ldrb	w8, [x8]
0000000000332cf0	cmp	w8, #0x5f
0000000000332cf4	cset	w20, ne
0000000000332cf8	b	0x332d1c
0000000000332cfc	mov	w20, #0x1
0000000000332d00	b	0x332d24
0000000000332d04	ldr	x1, [x19]
0000000000332d08	add	x0, sp, #0x20
0000000000332d0c	mov	x2, #0x0
0000000000332d10	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
0000000000332d14	b	0x332c38
0000000000332d18	mov	w20, #0x1
0000000000332d1c	ldr	x0, [sp]
0000000000332d20	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000332d24	ldrb	w8, [sp, #0x37]
0000000000332d28	tbnz	w8, #0x7, 0x332d34
0000000000332d2c	cbnz	w20, 0x332d40
0000000000332d30	b	0x332d50
0000000000332d34	ldr	x0, [sp, #0x20]
0000000000332d38	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000332d3c	cbz	w20, 0x332d50
0000000000332d40	adrp	x1, 1507 ; 0x915000
0000000000332d44	add	x1, x1, #0x6c1 ; literal pool for: " "
0000000000332d48	mov	x0, x19
0000000000332d4c	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
0000000000332d50	add	x8, sp, #0x40
0000000000332d54	add	x20, x8, #0x8
0000000000332d58	add	x21, sp, #0x20
0000000000332d5c	add	x8, sp, #0x20
0000000000332d60	mov	x0, x20
0000000000332d64	bl	__ZNKSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEE3strEv
0000000000332d68	ldrb	w8, [sp, #0x37]
0000000000332d6c	sxtb	w9, w8
0000000000332d70	ldp	x10, x11, [sp, #0x20]
0000000000332d74	cmp	w9, #0x0
0000000000332d78	csel	x1, x10, x21, lt
0000000000332d7c	csel	x2, x11, x8, lt
0000000000332d80	mov	x0, x19
0000000000332d84	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
0000000000332d88	ldrsb	w8, [sp, #0x37]
0000000000332d8c	tbz	w8, #0x1f, 0x332d98
0000000000332d90	ldr	x0, [sp, #0x20]
0000000000332d94	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000332d98	mov	x0, x19
0000000000332d9c	mov	w1, #0x3e
0000000000332da0	bl	0x888d94 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE9push_backEc
0000000000332da4	adrp	x19, 1702 ; 0x9d8000
0000000000332da8	add	x19, x19, #0x6c8
0000000000332dac	ldr	x8, [x19]
0000000000332db0	str	x8, [sp, #0x40]
0000000000332db4	ldr	x9, [x19, #0x18]
0000000000332db8	ldur	x8, [x8, #-0x18]
0000000000332dbc	add	x21, sp, #0x40
0000000000332dc0	str	x9, [x21, x8]
0000000000332dc4	adrp	x8, 1702 ; 0x9d8000
0000000000332dc8	add	x8, x8, #0x750
0000000000332dcc	add	x8, x8, #0x10
0000000000332dd0	str	x8, [sp, #0x48]
0000000000332dd4	ldrsb	w8, [sp, #0x9f]
0000000000332dd8	tbz	w8, #0x1f, 0x332de4
0000000000332ddc	ldr	x0, [sp, #0x88]
0000000000332de0	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000332de4	mov	x0, x20
0000000000332de8	bl	0x88904c ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEED2Ev
0000000000332dec	add	x1, x19, #0x8
0000000000332df0	add	x0, sp, #0x40
0000000000332df4	bl	0x888f44 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEED2Ev
0000000000332df8	add	x0, x21, #0x70
0000000000332dfc	bl	0x8891c0 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
0000000000332e00	ldp	x29, x30, [sp, #0x170]
0000000000332e04	ldp	x20, x19, [sp, #0x160]
0000000000332e08	ldp	x22, x21, [sp, #0x150]
0000000000332e0c	add	sp, sp, #0x180
0000000000332e10	ret
0000000000332e14	ldr	x1, [x19]
0000000000332e18	mov	x0, sp
0000000000332e1c	mov	x2, #0x0
0000000000332e20	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
0000000000332e24	b	0x332cbc
0000000000332e28	b	0x332e30
0000000000332e2c	b	0x332e54
0000000000332e30	mov	x20, x0
0000000000332e34	ldrsb	w8, [sp, #0x37]
0000000000332e38	tbz	w8, #0x1f, 0x332e58
0000000000332e3c	ldr	x0, [sp, #0x20]
0000000000332e40	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000332e44	b	0x332e58
0000000000332e48	b	0x332e54
0000000000332e4c	mov	x20, x0
0000000000332e50	b	0x332e68
0000000000332e54	mov	x20, x0
0000000000332e58	ldrsb	w8, [x19, #0x17]
0000000000332e5c	tbz	w8, #0x1f, 0x332e68
0000000000332e60	ldr	x0, [x19]
0000000000332e64	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000332e68	add	x0, sp, #0x40
0000000000332e6c	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEED1Ev
0000000000332e70	mov	x0, x20
0000000000332e74	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cs::csCodeNamesMap<CDXNodeType>::GetText(CDXNodeType const&) const`

- **符号原名**：`__ZNK2cs14csCodeNamesMapI11CDXNodeTypeE7GetTextERKS1_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：219 行

```asm
00000000003df5ec	sub	sp, sp, #0x180
00000000003df5f0	stp	x22, x21, [sp, #0x150]
00000000003df5f4	stp	x20, x19, [sp, #0x160]
00000000003df5f8	stp	x29, x30, [sp, #0x170]
00000000003df5fc	add	x29, sp, #0x170
00000000003df600	mov	x21, x1
00000000003df604	mov	x20, x0
00000000003df608	mov	x19, x8
00000000003df60c	mov	x9, x0
00000000003df610	ldr	x11, [x9, #0x10]!
00000000003df614	cbz	x11, 0x3df650
00000000003df618	ldr	w10, [x21]
00000000003df61c	mov	x8, x9
00000000003df620	ldr	w12, [x11, #0x20]
00000000003df624	add	x13, x11, #0x8
00000000003df628	cmp	w12, w10
00000000003df62c	csel	x12, x13, x11, lt
00000000003df630	csel	x8, x8, x11, lt
00000000003df634	ldr	x11, [x12]
00000000003df638	cbnz	x11, 0x3df620
00000000003df63c	cmp	x8, x9
00000000003df640	b.eq	0x3df650
00000000003df644	ldr	w9, [x8, #0x20]
00000000003df648	cmp	w10, w9
00000000003df64c	b.ge	0x3df6dc
00000000003df650	add	x0, sp, #0x40
00000000003df654	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006Ev
00000000003df658	ldr	w1, [x21]
00000000003df65c	add	x0, sp, #0x40
00000000003df660	bl	0x888f80 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEi
00000000003df664	mov	w8, #0x1
00000000003df668	strb	w8, [x19, #0x17]
00000000003df66c	mov	w8, #0x3c
00000000003df670	strh	w8, [x19]
00000000003df674	mov	x8, x20
00000000003df678	ldr	x9, [x8, #0x20]!
00000000003df67c	ldrb	w10, [x8, #0x17]
00000000003df680	sxtb	w11, w10
00000000003df684	ldr	x12, [x8, #0x8]
00000000003df688	cmp	w11, #0x0
00000000003df68c	csel	x1, x9, x8, lt
00000000003df690	csel	x2, x12, x10, lt
00000000003df694	mov	x0, x19
00000000003df698	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000003df69c	ldrsb	w8, [x20, #0x37]
00000000003df6a0	tbnz	w8, #0x1f, 0x3df6b0
00000000003df6a4	and	x8, x8, #0xff
00000000003df6a8	cbnz	x8, 0x3df6b8
00000000003df6ac	b	0x3df830
00000000003df6b0	ldr	x8, [x20, #0x28]
00000000003df6b4	cbz	x8, 0x3df830
00000000003df6b8	ldrsb	w8, [x19, #0x17]
00000000003df6bc	tbnz	w8, #0x1f, 0x3df6f8
00000000003df6c0	and	x8, x8, #0xff
00000000003df6c4	cbnz	w8, 0x3df700
00000000003df6c8	ldr	q0, [x19]
00000000003df6cc	str	q0, [sp, #0x20]
00000000003df6d0	ldr	x8, [x19, #0x10]
00000000003df6d4	str	x8, [sp, #0x30]
00000000003df6d8	b	0x3df718
00000000003df6dc	ldr	x1, [x8, #0x28]
00000000003df6e0	mov	x0, x19
00000000003df6e4	ldp	x29, x30, [sp, #0x170]
00000000003df6e8	ldp	x20, x19, [sp, #0x160]
00000000003df6ec	ldp	x22, x21, [sp, #0x150]
00000000003df6f0	add	sp, sp, #0x180
00000000003df6f4	b	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003df6f8	ldr	x8, [x19, #0x8]
00000000003df6fc	cbz	x8, 0x3df7e4
00000000003df700	sub	x2, x8, #0x1
00000000003df704	add	x0, sp, #0x20
00000000003df708	mov	x4, sp
00000000003df70c	mov	x1, x19
00000000003df710	mov	x3, #-0x1
00000000003df714	bl	0x888da0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2ERKS5_mmRKS4_
00000000003df718	ldrsb	w8, [sp, #0x37]
00000000003df71c	tbnz	w8, #0x1f, 0x3df730
00000000003df720	cmp	w8, #0x1
00000000003df724	b.ne	0x3df758
00000000003df728	add	x9, sp, #0x20
00000000003df72c	b	0x3df740
00000000003df730	ldr	x9, [sp, #0x28]
00000000003df734	cmp	x9, #0x1
00000000003df738	b.ne	0x3df758
00000000003df73c	ldr	x9, [sp, #0x20]
00000000003df740	ldrb	w9, [x9]
00000000003df744	cmp	w9, #0x20
00000000003df748	b.ne	0x3df758
00000000003df74c	mov	w20, #0x0
00000000003df750	tbz	w8, #0x7, 0x3df80c
00000000003df754	b	0x3df814
00000000003df758	ldrsb	w8, [x19, #0x17]
00000000003df75c	tbnz	w8, #0x1f, 0x3df77c
00000000003df760	and	x8, x8, #0xff
00000000003df764	cbnz	w8, 0x3df784
00000000003df768	ldr	q0, [x19]
00000000003df76c	str	q0, [sp]
00000000003df770	ldr	x8, [x19, #0x10]
00000000003df774	str	x8, [sp, #0x10]
00000000003df778	b	0x3df79c
00000000003df77c	ldr	x8, [x19, #0x8]
00000000003df780	cbz	x8, 0x3df8f4
00000000003df784	sub	x2, x8, #0x1
00000000003df788	mov	x0, sp
00000000003df78c	sub	x4, x29, #0x28
00000000003df790	mov	x1, x19
00000000003df794	mov	x3, #-0x1
00000000003df798	bl	0x888da0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2ERKS5_mmRKS4_
00000000003df79c	ldrsb	w8, [sp, #0x17]
00000000003df7a0	tbnz	w8, #0x1f, 0x3df7bc
00000000003df7a4	cmp	w8, #0x1
00000000003df7a8	b.ne	0x3df7dc
00000000003df7ac	ldrb	w8, [sp]
00000000003df7b0	cmp	w8, #0x5f
00000000003df7b4	cset	w20, ne
00000000003df7b8	b	0x3df804
00000000003df7bc	ldr	x8, [sp, #0x8]
00000000003df7c0	cmp	x8, #0x1
00000000003df7c4	b.ne	0x3df7f8
00000000003df7c8	ldr	x8, [sp]
00000000003df7cc	ldrb	w8, [x8]
00000000003df7d0	cmp	w8, #0x5f
00000000003df7d4	cset	w20, ne
00000000003df7d8	b	0x3df7fc
00000000003df7dc	mov	w20, #0x1
00000000003df7e0	b	0x3df804
00000000003df7e4	ldr	x1, [x19]
00000000003df7e8	add	x0, sp, #0x20
00000000003df7ec	mov	x2, #0x0
00000000003df7f0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000003df7f4	b	0x3df718
00000000003df7f8	mov	w20, #0x1
00000000003df7fc	ldr	x0, [sp]
00000000003df800	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003df804	ldrb	w8, [sp, #0x37]
00000000003df808	tbnz	w8, #0x7, 0x3df814
00000000003df80c	cbnz	w20, 0x3df820
00000000003df810	b	0x3df830
00000000003df814	ldr	x0, [sp, #0x20]
00000000003df818	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003df81c	cbz	w20, 0x3df830
00000000003df820	adrp	x1, 1334 ; 0x915000
00000000003df824	add	x1, x1, #0x6c1 ; literal pool for: " "
00000000003df828	mov	x0, x19
00000000003df82c	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000003df830	add	x8, sp, #0x40
00000000003df834	add	x20, x8, #0x8
00000000003df838	add	x21, sp, #0x20
00000000003df83c	add	x8, sp, #0x20
00000000003df840	mov	x0, x20
00000000003df844	bl	__ZNKSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEE3strEv
00000000003df848	ldrb	w8, [sp, #0x37]
00000000003df84c	sxtb	w9, w8
00000000003df850	ldp	x10, x11, [sp, #0x20]
00000000003df854	cmp	w9, #0x0
00000000003df858	csel	x1, x10, x21, lt
00000000003df85c	csel	x2, x11, x8, lt
00000000003df860	mov	x0, x19
00000000003df864	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000003df868	ldrsb	w8, [sp, #0x37]
00000000003df86c	tbz	w8, #0x1f, 0x3df878
00000000003df870	ldr	x0, [sp, #0x20]
00000000003df874	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003df878	mov	x0, x19
00000000003df87c	mov	w1, #0x3e
00000000003df880	bl	0x888d94 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE9push_backEc
00000000003df884	adrp	x19, 1529 ; 0x9d8000
00000000003df888	add	x19, x19, #0x6c8
00000000003df88c	ldr	x8, [x19]
00000000003df890	str	x8, [sp, #0x40]
00000000003df894	ldr	x9, [x19, #0x18]
00000000003df898	ldur	x8, [x8, #-0x18]
00000000003df89c	add	x21, sp, #0x40
00000000003df8a0	str	x9, [x21, x8]
00000000003df8a4	adrp	x8, 1529 ; 0x9d8000
00000000003df8a8	add	x8, x8, #0x750
00000000003df8ac	add	x8, x8, #0x10
00000000003df8b0	str	x8, [sp, #0x48]
00000000003df8b4	ldrsb	w8, [sp, #0x9f]
00000000003df8b8	tbz	w8, #0x1f, 0x3df8c4
00000000003df8bc	ldr	x0, [sp, #0x88]
00000000003df8c0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003df8c4	mov	x0, x20
00000000003df8c8	bl	0x88904c ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEED2Ev
00000000003df8cc	add	x1, x19, #0x8
00000000003df8d0	add	x0, sp, #0x40
00000000003df8d4	bl	0x888f44 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEED2Ev
00000000003df8d8	add	x0, x21, #0x70
00000000003df8dc	bl	0x8891c0 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
00000000003df8e0	ldp	x29, x30, [sp, #0x170]
00000000003df8e4	ldp	x20, x19, [sp, #0x160]
00000000003df8e8	ldp	x22, x21, [sp, #0x150]
00000000003df8ec	add	sp, sp, #0x180
00000000003df8f0	ret
00000000003df8f4	ldr	x1, [x19]
00000000003df8f8	mov	x0, sp
00000000003df8fc	mov	x2, #0x0
00000000003df900	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000003df904	b	0x3df79c
00000000003df908	b	0x3df910
00000000003df90c	b	0x3df934
00000000003df910	mov	x20, x0
00000000003df914	ldrsb	w8, [sp, #0x37]
00000000003df918	tbz	w8, #0x1f, 0x3df938
00000000003df91c	ldr	x0, [sp, #0x20]
00000000003df920	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003df924	b	0x3df938
00000000003df928	b	0x3df934
00000000003df92c	mov	x20, x0
00000000003df930	b	0x3df948
00000000003df934	mov	x20, x0
00000000003df938	ldrsb	w8, [x19, #0x17]
00000000003df93c	tbz	w8, #0x1f, 0x3df948
00000000003df940	ldr	x0, [x19]
00000000003df944	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003df948	add	x0, sp, #0x40
00000000003df94c	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEED1Ev
00000000003df950	mov	x0, x20
00000000003df954	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cs::csCodeNamesMap<int>::GetText(int const&) const`

- **符号原名**：`__ZNK2cs14csCodeNamesMapIiE7GetTextERKi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：219 行

```asm
00000000006dd110	sub	sp, sp, #0x180
00000000006dd114	stp	x22, x21, [sp, #0x150]
00000000006dd118	stp	x20, x19, [sp, #0x160]
00000000006dd11c	stp	x29, x30, [sp, #0x170]
00000000006dd120	add	x29, sp, #0x170
00000000006dd124	mov	x21, x1
00000000006dd128	mov	x20, x0
00000000006dd12c	mov	x19, x8
00000000006dd130	mov	x9, x0
00000000006dd134	ldr	x11, [x9, #0x10]!
00000000006dd138	cbz	x11, 0x6dd174
00000000006dd13c	ldr	w10, [x21]
00000000006dd140	mov	x8, x9
00000000006dd144	ldr	w12, [x11, #0x20]
00000000006dd148	add	x13, x11, #0x8
00000000006dd14c	cmp	w12, w10
00000000006dd150	csel	x12, x13, x11, lt
00000000006dd154	csel	x8, x8, x11, lt
00000000006dd158	ldr	x11, [x12]
00000000006dd15c	cbnz	x11, 0x6dd144
00000000006dd160	cmp	x8, x9
00000000006dd164	b.eq	0x6dd174
00000000006dd168	ldr	w9, [x8, #0x20]
00000000006dd16c	cmp	w10, w9
00000000006dd170	b.ge	0x6dd200
00000000006dd174	add	x0, sp, #0x40
00000000006dd178	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006Ev
00000000006dd17c	ldr	w1, [x21]
00000000006dd180	add	x0, sp, #0x40
00000000006dd184	bl	0x888f80 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEi
00000000006dd188	mov	w8, #0x1
00000000006dd18c	strb	w8, [x19, #0x17]
00000000006dd190	mov	w8, #0x3c
00000000006dd194	strh	w8, [x19]
00000000006dd198	mov	x8, x20
00000000006dd19c	ldr	x9, [x8, #0x20]!
00000000006dd1a0	ldrb	w10, [x8, #0x17]
00000000006dd1a4	sxtb	w11, w10
00000000006dd1a8	ldr	x12, [x8, #0x8]
00000000006dd1ac	cmp	w11, #0x0
00000000006dd1b0	csel	x1, x9, x8, lt
00000000006dd1b4	csel	x2, x12, x10, lt
00000000006dd1b8	mov	x0, x19
00000000006dd1bc	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000006dd1c0	ldrsb	w8, [x20, #0x37]
00000000006dd1c4	tbnz	w8, #0x1f, 0x6dd1d4
00000000006dd1c8	and	x8, x8, #0xff
00000000006dd1cc	cbnz	x8, 0x6dd1dc
00000000006dd1d0	b	0x6dd354
00000000006dd1d4	ldr	x8, [x20, #0x28]
00000000006dd1d8	cbz	x8, 0x6dd354
00000000006dd1dc	ldrsb	w8, [x19, #0x17]
00000000006dd1e0	tbnz	w8, #0x1f, 0x6dd21c
00000000006dd1e4	and	x8, x8, #0xff
00000000006dd1e8	cbnz	w8, 0x6dd224
00000000006dd1ec	ldr	q0, [x19]
00000000006dd1f0	str	q0, [sp, #0x20]
00000000006dd1f4	ldr	x8, [x19, #0x10]
00000000006dd1f8	str	x8, [sp, #0x30]
00000000006dd1fc	b	0x6dd23c
00000000006dd200	ldr	x1, [x8, #0x28]
00000000006dd204	mov	x0, x19
00000000006dd208	ldp	x29, x30, [sp, #0x170]
00000000006dd20c	ldp	x20, x19, [sp, #0x160]
00000000006dd210	ldp	x22, x21, [sp, #0x150]
00000000006dd214	add	sp, sp, #0x180
00000000006dd218	b	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000006dd21c	ldr	x8, [x19, #0x8]
00000000006dd220	cbz	x8, 0x6dd308
00000000006dd224	sub	x2, x8, #0x1
00000000006dd228	add	x0, sp, #0x20
00000000006dd22c	mov	x4, sp
00000000006dd230	mov	x1, x19
00000000006dd234	mov	x3, #-0x1
00000000006dd238	bl	0x888da0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2ERKS5_mmRKS4_
00000000006dd23c	ldrsb	w8, [sp, #0x37]
00000000006dd240	tbnz	w8, #0x1f, 0x6dd254
00000000006dd244	cmp	w8, #0x1
00000000006dd248	b.ne	0x6dd27c
00000000006dd24c	add	x9, sp, #0x20
00000000006dd250	b	0x6dd264
00000000006dd254	ldr	x9, [sp, #0x28]
00000000006dd258	cmp	x9, #0x1
00000000006dd25c	b.ne	0x6dd27c
00000000006dd260	ldr	x9, [sp, #0x20]
00000000006dd264	ldrb	w9, [x9]
00000000006dd268	cmp	w9, #0x20
00000000006dd26c	b.ne	0x6dd27c
00000000006dd270	mov	w20, #0x0
00000000006dd274	tbz	w8, #0x7, 0x6dd330
00000000006dd278	b	0x6dd338
00000000006dd27c	ldrsb	w8, [x19, #0x17]
00000000006dd280	tbnz	w8, #0x1f, 0x6dd2a0
00000000006dd284	and	x8, x8, #0xff
00000000006dd288	cbnz	w8, 0x6dd2a8
00000000006dd28c	ldr	q0, [x19]
00000000006dd290	str	q0, [sp]
00000000006dd294	ldr	x8, [x19, #0x10]
00000000006dd298	str	x8, [sp, #0x10]
00000000006dd29c	b	0x6dd2c0
00000000006dd2a0	ldr	x8, [x19, #0x8]
00000000006dd2a4	cbz	x8, 0x6dd418
00000000006dd2a8	sub	x2, x8, #0x1
00000000006dd2ac	mov	x0, sp
00000000006dd2b0	sub	x4, x29, #0x28
00000000006dd2b4	mov	x1, x19
00000000006dd2b8	mov	x3, #-0x1
00000000006dd2bc	bl	0x888da0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2ERKS5_mmRKS4_
00000000006dd2c0	ldrsb	w8, [sp, #0x17]
00000000006dd2c4	tbnz	w8, #0x1f, 0x6dd2e0
00000000006dd2c8	cmp	w8, #0x1
00000000006dd2cc	b.ne	0x6dd300
00000000006dd2d0	ldrb	w8, [sp]
00000000006dd2d4	cmp	w8, #0x5f
00000000006dd2d8	cset	w20, ne
00000000006dd2dc	b	0x6dd328
00000000006dd2e0	ldr	x8, [sp, #0x8]
00000000006dd2e4	cmp	x8, #0x1
00000000006dd2e8	b.ne	0x6dd31c
00000000006dd2ec	ldr	x8, [sp]
00000000006dd2f0	ldrb	w8, [x8]
00000000006dd2f4	cmp	w8, #0x5f
00000000006dd2f8	cset	w20, ne
00000000006dd2fc	b	0x6dd320
00000000006dd300	mov	w20, #0x1
00000000006dd304	b	0x6dd328
00000000006dd308	ldr	x1, [x19]
00000000006dd30c	add	x0, sp, #0x20
00000000006dd310	mov	x2, #0x0
00000000006dd314	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000006dd318	b	0x6dd23c
00000000006dd31c	mov	w20, #0x1
00000000006dd320	ldr	x0, [sp]
00000000006dd324	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006dd328	ldrb	w8, [sp, #0x37]
00000000006dd32c	tbnz	w8, #0x7, 0x6dd338
00000000006dd330	cbnz	w20, 0x6dd344
00000000006dd334	b	0x6dd354
00000000006dd338	ldr	x0, [sp, #0x20]
00000000006dd33c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006dd340	cbz	w20, 0x6dd354
00000000006dd344	adrp	x1, 568 ; 0x915000
00000000006dd348	add	x1, x1, #0x6c1 ; literal pool for: " "
00000000006dd34c	mov	x0, x19
00000000006dd350	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000006dd354	add	x8, sp, #0x40
00000000006dd358	add	x20, x8, #0x8
00000000006dd35c	add	x21, sp, #0x20
00000000006dd360	add	x8, sp, #0x20
00000000006dd364	mov	x0, x20
00000000006dd368	bl	__ZNKSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEE3strEv
00000000006dd36c	ldrb	w8, [sp, #0x37]
00000000006dd370	sxtb	w9, w8
00000000006dd374	ldp	x10, x11, [sp, #0x20]
00000000006dd378	cmp	w9, #0x0
00000000006dd37c	csel	x1, x10, x21, lt
00000000006dd380	csel	x2, x11, x8, lt
00000000006dd384	mov	x0, x19
00000000006dd388	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000006dd38c	ldrsb	w8, [sp, #0x37]
00000000006dd390	tbz	w8, #0x1f, 0x6dd39c
00000000006dd394	ldr	x0, [sp, #0x20]
00000000006dd398	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006dd39c	mov	x0, x19
00000000006dd3a0	mov	w1, #0x3e
00000000006dd3a4	bl	0x888d94 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE9push_backEc
00000000006dd3a8	adrp	x19, 763 ; 0x9d8000
00000000006dd3ac	add	x19, x19, #0x6c8
00000000006dd3b0	ldr	x8, [x19]
00000000006dd3b4	str	x8, [sp, #0x40]
00000000006dd3b8	ldr	x9, [x19, #0x18]
00000000006dd3bc	ldur	x8, [x8, #-0x18]
00000000006dd3c0	add	x21, sp, #0x40
00000000006dd3c4	str	x9, [x21, x8]
00000000006dd3c8	adrp	x8, 763 ; 0x9d8000
00000000006dd3cc	add	x8, x8, #0x750
00000000006dd3d0	add	x8, x8, #0x10
00000000006dd3d4	str	x8, [sp, #0x48]
00000000006dd3d8	ldrsb	w8, [sp, #0x9f]
00000000006dd3dc	tbz	w8, #0x1f, 0x6dd3e8
00000000006dd3e0	ldr	x0, [sp, #0x88]
00000000006dd3e4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006dd3e8	mov	x0, x20
00000000006dd3ec	bl	0x88904c ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEED2Ev
00000000006dd3f0	add	x1, x19, #0x8
00000000006dd3f4	add	x0, sp, #0x40
00000000006dd3f8	bl	0x888f44 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEED2Ev
00000000006dd3fc	add	x0, x21, #0x70
00000000006dd400	bl	0x8891c0 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
00000000006dd404	ldp	x29, x30, [sp, #0x170]
00000000006dd408	ldp	x20, x19, [sp, #0x160]
00000000006dd40c	ldp	x22, x21, [sp, #0x150]
00000000006dd410	add	sp, sp, #0x180
00000000006dd414	ret
00000000006dd418	ldr	x1, [x19]
00000000006dd41c	mov	x0, sp
00000000006dd420	mov	x2, #0x0
00000000006dd424	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000006dd428	b	0x6dd2c0
00000000006dd42c	b	0x6dd434
00000000006dd430	b	0x6dd458
00000000006dd434	mov	x20, x0
00000000006dd438	ldrsb	w8, [sp, #0x37]
00000000006dd43c	tbz	w8, #0x1f, 0x6dd45c
00000000006dd440	ldr	x0, [sp, #0x20]
00000000006dd444	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006dd448	b	0x6dd45c
00000000006dd44c	b	0x6dd458
00000000006dd450	mov	x20, x0
00000000006dd454	b	0x6dd46c
00000000006dd458	mov	x20, x0
00000000006dd45c	ldrsb	w8, [x19, #0x17]
00000000006dd460	tbz	w8, #0x1f, 0x6dd46c
00000000006dd464	ldr	x0, [x19]
00000000006dd468	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006dd46c	add	x0, sp, #0x40
00000000006dd470	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEED1Ev
00000000006dd474	mov	x0, x20
00000000006dd478	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cs::str_findString(char const*, char const*, cs::csMatchCase, cs::csWholeWordOnly, char const*)`

- **符号原名**：`__ZN2cs14str_findStringEPKcS1_NS_11csMatchCaseENS_15csWholeWordOnlyES1_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：212 行

```asm
0000000000388068	sub	sp, sp, #0xa0
000000000038806c	stp	x28, x27, [sp, #0x40]
0000000000388070	stp	x26, x25, [sp, #0x50]
0000000000388074	stp	x24, x23, [sp, #0x60]
0000000000388078	stp	x22, x21, [sp, #0x70]
000000000038807c	stp	x20, x19, [sp, #0x80]
0000000000388080	stp	x29, x30, [sp, #0x90]
0000000000388084	add	x29, sp, #0x90
0000000000388088	cbz	x1, 0x3880c8
000000000038808c	mov	x20, x1
0000000000388090	ldrb	w8, [x1]
0000000000388094	cbz	w8, 0x3880c8
0000000000388098	mov	x19, x4
000000000038809c	mov	x24, x3
00000000003880a0	mov	x26, x0
00000000003880a4	stp	xzr, xzr, [sp, #0x28]
00000000003880a8	str	xzr, [sp, #0x38]
00000000003880ac	stp	xzr, xzr, [sp, #0x10]
00000000003880b0	str	xzr, [sp, #0x20]
00000000003880b4	cbz	w2, 0x3880d0
00000000003880b8	mov	w21, #0x0
00000000003880bc	str	xzr, [sp]
00000000003880c0	mov	w25, #0x0
00000000003880c4	b	0x3881c0
00000000003880c8	mov	x24, #-0x1
00000000003880cc	b	0x388344
00000000003880d0	add	x21, sp, #0x28
00000000003880d4	add	x0, sp, #0x28
00000000003880d8	mov	x1, x26
00000000003880dc	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
00000000003880e0	mov	x22, #0x0
00000000003880e4	ldrsb	w8, [sp, #0x3f]
00000000003880e8	tbnz	w8, #0x1f, 0x388100
00000000003880ec	and	x8, x8, #0xff
00000000003880f0	cmp	x22, x8
00000000003880f4	b.hs	0x388134
00000000003880f8	add	x8, sp, #0x28
00000000003880fc	b	0x388110
0000000000388100	ldr	x8, [sp, #0x30]
0000000000388104	cmp	x22, x8
0000000000388108	b.hs	0x388134
000000000038810c	ldr	x8, [sp, #0x28]
0000000000388110	ldrsb	w0, [x8, x22]
0000000000388114	bl	0x8893d0 ; symbol stub for: ___toupper
0000000000388118	ldrsb	w8, [sp, #0x3f]
000000000038811c	ldr	x9, [sp, #0x28]
0000000000388120	cmp	w8, #0x0
0000000000388124	csel	x8, x9, x21, lt
0000000000388128	strb	w0, [x8, x22]
000000000038812c	add	x22, x22, #0x1
0000000000388130	b	0x3880e4
0000000000388134	add	x21, sp, #0x10
0000000000388138	add	x0, sp, #0x10
000000000038813c	mov	x1, x20
0000000000388140	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
0000000000388144	mov	x20, #0x0
0000000000388148	ldrsb	w25, [sp, #0x27]
000000000038814c	tbnz	w25, #0x1f, 0x388164
0000000000388150	and	x8, x25, #0xff
0000000000388154	cmp	x20, x8
0000000000388158	b.hs	0x388198
000000000038815c	add	x8, sp, #0x10
0000000000388160	b	0x388174
0000000000388164	ldr	x8, [sp, #0x18]
0000000000388168	cmp	x20, x8
000000000038816c	b.hs	0x388198
0000000000388170	ldr	x8, [sp, #0x10]
0000000000388174	ldrsb	w0, [x8, x20]
0000000000388178	bl	0x8893d0 ; symbol stub for: ___toupper
000000000038817c	ldrsb	w8, [sp, #0x27]
0000000000388180	ldr	x9, [sp, #0x10]
0000000000388184	cmp	w8, #0x0
0000000000388188	csel	x8, x9, x21, lt
000000000038818c	strb	w0, [x8, x20]
0000000000388190	add	x20, x20, #0x1
0000000000388194	b	0x388148
0000000000388198	ldrsb	w21, [sp, #0x3f]
000000000038819c	ldr	x8, [sp, #0x28]
00000000003881a0	cmp	w21, #0x0
00000000003881a4	add	x9, sp, #0x28
00000000003881a8	csel	x26, x8, x9, lt
00000000003881ac	ldr	x9, [sp, #0x10]
00000000003881b0	cmp	w25, #0x0
00000000003881b4	add	x8, sp, #0x10
00000000003881b8	str	x9, [sp]
00000000003881bc	csel	x20, x9, x8, lt
00000000003881c0	ldrsb	w23, [x20]
00000000003881c4	str	w21, [sp, #0xc]
00000000003881c8	cbz	w24, 0x3881f0
00000000003881cc	and	w8, w23, #0xffffffdf
00000000003881d0	sub	w8, w8, #0x41
00000000003881d4	sub	w9, w23, #0x30
00000000003881d8	cmp	w9, #0xa
00000000003881dc	and	w8, w8, #0xff
00000000003881e0	ccmp	w8, #0x1a, #0x0, hs
00000000003881e4	b.hs	0x3881f8
00000000003881e8	mov	w27, #0x1
00000000003881ec	b	0x388218
00000000003881f0	mov	w27, #0x0
00000000003881f4	b	0x388264
00000000003881f8	cbz	w23, 0x388214
00000000003881fc	ldrb	w8, [x19]
0000000000388200	cbz	w8, 0x388214
0000000000388204	mov	x0, x19
0000000000388208	mov	x1, x23
000000000038820c	bl	0x889b50 ; symbol stub for: _strchr
0000000000388210	cbnz	x0, 0x3881e8
0000000000388214	mov	w27, #0x0
0000000000388218	mov	x0, x20
000000000038821c	bl	0x889ba4 ; symbol stub for: _strlen
0000000000388220	add	x8, x20, x0
0000000000388224	ldursb	w1, [x8, #-0x1]
0000000000388228	and	w8, w1, #0xffffffdf
000000000038822c	sub	w8, w8, #0x41
0000000000388230	sub	w9, w1, #0x30
0000000000388234	cmp	w9, #0xa
0000000000388238	and	w8, w8, #0xff
000000000038823c	ccmp	w8, #0x1a, #0x0, hs
0000000000388240	b.hs	0x38824c
0000000000388244	mov	w28, #0x1
0000000000388248	b	0x388268
000000000038824c	cbz	w1, 0x388264
0000000000388250	ldrb	w8, [x19]
0000000000388254	cbz	w8, 0x388264
0000000000388258	mov	x0, x19
000000000038825c	bl	0x889b50 ; symbol stub for: _strchr
0000000000388260	cbnz	x0, 0x388244
0000000000388264	mov	w28, #0x0
0000000000388268	mov	x22, x26
000000000038826c	mov	x21, x22
0000000000388270	ldrb	w8, [x22], #0x1
0000000000388274	cbz	w8, 0x388280
0000000000388278	cmp	w8, w23, uxtb
000000000038827c	b.ne	0x38826c
0000000000388280	cbz	w8, 0x388334
0000000000388284	subs	x24, x21, x26
0000000000388288	cset	w8, hi
000000000038828c	and	w8, w27, w8
0000000000388290	cmp	w8, #0x1
0000000000388294	b.ne	0x3882d0
0000000000388298	ldursb	w1, [x21, #-0x1]
000000000038829c	and	w8, w1, #0xffffffdf
00000000003882a0	sub	w8, w8, #0x41
00000000003882a4	sub	w9, w1, #0x30
00000000003882a8	cmp	w9, #0xa
00000000003882ac	and	w8, w8, #0xff
00000000003882b0	ccmp	w8, #0x1a, #0x0, hs
00000000003882b4	b.lo	0x38826c
00000000003882b8	cbz	w1, 0x3882d0
00000000003882bc	ldrb	w8, [x19]
00000000003882c0	cbz	w8, 0x3882d0
00000000003882c4	mov	x0, x19
00000000003882c8	bl	0x889b50 ; symbol stub for: _strchr
00000000003882cc	cbnz	x0, 0x38826c
00000000003882d0	mov	w9, #0x1
00000000003882d4	ldrb	w8, [x21, x9]
00000000003882d8	ldrb	w10, [x20, x9]
00000000003882dc	add	x9, x9, #0x1
00000000003882e0	cmp	w10, #0x0
00000000003882e4	ccmp	w8, #0x0, #0x4, ne
00000000003882e8	ccmp	w8, w10, #0x0, ne
00000000003882ec	b.eq	0x3882d4
00000000003882f0	cbnz	w10, 0x38826c
00000000003882f4	cbz	w28, 0x388338
00000000003882f8	sxtb	w1, w8
00000000003882fc	and	w8, w1, #0xffffffdf
0000000000388300	sub	w8, w8, #0x41
0000000000388304	sub	w9, w1, #0x30
0000000000388308	cmp	w9, #0xa
000000000038830c	and	w8, w8, #0xff
0000000000388310	ccmp	w8, #0x1a, #0x0, hs
0000000000388314	b.lo	0x38826c
0000000000388318	cbz	w1, 0x388338
000000000038831c	ldrb	w8, [x19]
0000000000388320	cbz	w8, 0x388338
0000000000388324	mov	x0, x19
0000000000388328	bl	0x889b50 ; symbol stub for: _strchr
000000000038832c	cbnz	x0, 0x38826c
0000000000388330	b	0x388338
0000000000388334	mov	x24, #-0x1
0000000000388338	ldr	w8, [sp, #0xc]
000000000038833c	tbnz	w25, #0x1f, 0x388368
0000000000388340	tbnz	w8, #0x7, 0x388378
0000000000388344	mov	x0, x24
0000000000388348	ldp	x29, x30, [sp, #0x90]
000000000038834c	ldp	x20, x19, [sp, #0x80]
0000000000388350	ldp	x22, x21, [sp, #0x70]
0000000000388354	ldp	x24, x23, [sp, #0x60]
0000000000388358	ldp	x26, x25, [sp, #0x50]
000000000038835c	ldp	x28, x27, [sp, #0x40]
0000000000388360	add	sp, sp, #0xa0
0000000000388364	ret
0000000000388368	ldr	x0, [sp]
000000000038836c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000388370	ldrb	w8, [sp, #0x3f]
0000000000388374	tbz	w8, #0x7, 0x388344
0000000000388378	ldr	x0, [sp, #0x28]
000000000038837c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000388380	b	0x388344
0000000000388384	b	0x38838c
0000000000388388	b	0x38838c
000000000038838c	mov	x19, x0
0000000000388390	ldrsb	w8, [sp, #0x27]
0000000000388394	tbz	w8, #0x1f, 0x3883a0
0000000000388398	ldr	x0, [sp, #0x10]
000000000038839c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003883a0	ldrsb	w8, [sp, #0x3f]
00000000003883a4	tbz	w8, #0x1f, 0x3883b0
00000000003883a8	ldr	x0, [sp, #0x28]
00000000003883ac	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003883b0	mov	x0, x19
00000000003883b4	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cs::SQLBuilder::ListToOracleINClauses(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN2cs10SQLBuilder21ListToOracleINClausesERKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEES9_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：203 行

```asm
00000000006f6728	sub	sp, sp, #0x190
00000000006f672c	stp	x26, x25, [sp, #0x140]
00000000006f6730	stp	x24, x23, [sp, #0x150]
00000000006f6734	stp	x22, x21, [sp, #0x160]
00000000006f6738	stp	x20, x19, [sp, #0x170]
00000000006f673c	stp	x29, x30, [sp, #0x180]
00000000006f6740	add	x29, sp, #0x180
00000000006f6744	mov	x9, x2
00000000006f6748	mov	x20, x1
00000000006f674c	mov	x21, x0
00000000006f6750	mov	x19, x8
00000000006f6754	stp	xzr, xzr, [x8]
00000000006f6758	str	xzr, [x8, #0x10]
00000000006f675c	stp	xzr, xzr, [x29, #-0x60]
00000000006f6760	stur	xzr, [x29, #-0x50]
00000000006f6764	adrp	x2, 552 ; 0x91e000
00000000006f6768	add	x2, x2, #0x17c ; literal pool for: ", \t\015\n"
00000000006f676c	add	x0, sp, #0x48
00000000006f6770	mov	x1, x9
00000000006f6774	mov	w3, #0x8
00000000006f6778	bl	__ZN2cs11csTokenizerC1ERKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEEPKcj
00000000006f677c	mov	w23, #0x0
00000000006f6780	stp	xzr, xzr, [sp, #0x30]
00000000006f6784	str	xzr, [sp, #0x40]
00000000006f6788	stp	xzr, xzr, [sp, #0x18]
00000000006f678c	add	x24, sp, #0x30
00000000006f6790	adrp	x22, 543 ; 0x915000
00000000006f6794	add	x22, x22, #0x8d3 ; literal pool for: ", "
00000000006f6798	str	xzr, [sp, #0x28]
00000000006f679c	mov	w25, #0x0
00000000006f67a0	add	x0, sp, #0x48
00000000006f67a4	add	x1, sp, #0x30
00000000006f67a8	mov	x2, #0x0
00000000006f67ac	mov	x3, #0x0
00000000006f67b0	bl	__ZN2cs11csTokenizer4NextERNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEEPcS9_
00000000006f67b4	ldrb	w8, [sp, #0x2f]
00000000006f67b8	sxtb	w9, w8
00000000006f67bc	ldr	x10, [sp, #0x20]
00000000006f67c0	cmp	w9, #0x0
00000000006f67c4	csel	x8, x10, x8, lt
00000000006f67c8	cbz	w0, 0x6f68e8
00000000006f67cc	cbz	x8, 0x6f67dc
00000000006f67d0	add	x0, sp, #0x18
00000000006f67d4	mov	x1, x22
00000000006f67d8	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000006f67dc	ldrb	w8, [sp, #0x47]
00000000006f67e0	sxtb	w9, w8
00000000006f67e4	ldp	x10, x11, [sp, #0x30]
00000000006f67e8	cmp	w9, #0x0
00000000006f67ec	csel	x1, x10, x24, lt
00000000006f67f0	csel	x2, x11, x8, lt
00000000006f67f4	add	x0, sp, #0x18
00000000006f67f8	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000006f67fc	add	w25, w25, #0x1
00000000006f6800	ldr	w8, [x21]
00000000006f6804	cmp	w25, w8
00000000006f6808	b.ne	0x6f67a0
00000000006f680c	mov	x8, sp
00000000006f6810	sub	x0, x29, #0x60
00000000006f6814	add	x2, sp, #0x18
00000000006f6818	mov	x1, x20
00000000006f681c	bl	__ZN12_GLOBAL__N_116AppendToINClauseERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_S8_
00000000006f6820	ldursb	w8, [x29, #-0x49]
00000000006f6824	tbz	w8, #0x1f, 0x6f6830
00000000006f6828	ldur	x0, [x29, #-0x60]
00000000006f682c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006f6830	ldr	q0, [sp]
00000000006f6834	stur	q0, [x29, #-0x60]
00000000006f6838	ldr	x8, [sp, #0x10]
00000000006f683c	stur	x8, [x29, #-0x50]
00000000006f6840	ldrsb	w8, [sp, #0x2f]
00000000006f6844	tbnz	w8, #0x1f, 0x6f6854
00000000006f6848	strb	wzr, [sp, #0x18]
00000000006f684c	strb	wzr, [sp, #0x2f]
00000000006f6850	b	0x6f6860
00000000006f6854	ldr	x8, [sp, #0x18]
00000000006f6858	strb	wzr, [x8]
00000000006f685c	str	xzr, [sp, #0x20]
00000000006f6860	add	w23, w23, #0x1
00000000006f6864	ldr	w8, [x21, #0x4]
00000000006f6868	cmp	w23, w8
00000000006f686c	b.ne	0x6f679c
00000000006f6870	ldp	x23, x8, [x19, #0x8]
00000000006f6874	cmp	x23, x8
00000000006f6878	b.eq	0x6f6898
00000000006f687c	ldursb	w8, [x29, #-0x49]
00000000006f6880	tbnz	w8, #0x1f, 0x6f68a8
00000000006f6884	ldur	q0, [x29, #-0x60]
00000000006f6888	ldur	x8, [x29, #-0x50]
00000000006f688c	str	x8, [x23, #0x10]
00000000006f6890	str	q0, [x23]
00000000006f6894	b	0x6f68b4
00000000006f6898	sub	x1, x29, #0x60
00000000006f689c	mov	x0, x19
00000000006f68a0	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE21__push_back_slow_pathIRKS6_EEvOT_
00000000006f68a4	b	0x6f68bc
00000000006f68a8	ldp	x1, x2, [x29, #-0x60]
00000000006f68ac	mov	x0, x23
00000000006f68b0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000006f68b4	add	x8, x23, #0x18
00000000006f68b8	str	x8, [x19, #0x8]
00000000006f68bc	ldursb	w8, [x29, #-0x49]
00000000006f68c0	tbnz	w8, #0x1f, 0x6f68d4
00000000006f68c4	mov	w23, #0x0
00000000006f68c8	sturb	wzr, [x29, #-0x60]
00000000006f68cc	sturb	wzr, [x29, #-0x49]
00000000006f68d0	b	0x6f679c
00000000006f68d4	mov	w23, #0x0
00000000006f68d8	ldur	x8, [x29, #-0x60]
00000000006f68dc	strb	wzr, [x8]
00000000006f68e0	stur	xzr, [x29, #-0x58]
00000000006f68e4	b	0x6f679c
00000000006f68e8	cbz	x8, 0x6f6920
00000000006f68ec	mov	x8, sp
00000000006f68f0	sub	x0, x29, #0x60
00000000006f68f4	add	x2, sp, #0x18
00000000006f68f8	mov	x1, x20
00000000006f68fc	bl	__ZN12_GLOBAL__N_116AppendToINClauseERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_S8_
00000000006f6900	ldursb	w8, [x29, #-0x49]
00000000006f6904	tbz	w8, #0x1f, 0x6f6910
00000000006f6908	ldur	x0, [x29, #-0x60]
00000000006f690c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006f6910	ldr	q0, [sp]
00000000006f6914	stur	q0, [x29, #-0x60]
00000000006f6918	ldr	x8, [sp, #0x10]
00000000006f691c	stur	x8, [x29, #-0x50]
00000000006f6920	ldurb	w9, [x29, #-0x49]
00000000006f6924	sxtb	w8, w9
00000000006f6928	ldur	x2, [x29, #-0x58]
00000000006f692c	cmp	w8, #0x0
00000000006f6930	csel	x9, x2, x9, lt
00000000006f6934	cbz	x9, 0x6f6980
00000000006f6938	ldp	x21, x9, [x19, #0x8]
00000000006f693c	cmp	x21, x9
00000000006f6940	b.eq	0x6f695c
00000000006f6944	tbnz	w8, #0x1f, 0x6f696c
00000000006f6948	ldur	q0, [x29, #-0x60]
00000000006f694c	ldur	x8, [x29, #-0x50]
00000000006f6950	str	x8, [x21, #0x10]
00000000006f6954	str	q0, [x21]
00000000006f6958	b	0x6f6978
00000000006f695c	sub	x1, x29, #0x60
00000000006f6960	mov	x0, x19
00000000006f6964	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE21__push_back_slow_pathIRKS6_EEvOT_
00000000006f6968	b	0x6f6980
00000000006f696c	ldur	x1, [x29, #-0x60]
00000000006f6970	mov	x0, x21
00000000006f6974	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000006f6978	add	x8, x21, #0x18
00000000006f697c	str	x8, [x19, #0x8]
00000000006f6980	ldrsb	w8, [sp, #0x2f]
00000000006f6984	tbz	w8, #0x1f, 0x6f6990
00000000006f6988	ldr	x0, [sp, #0x18]
00000000006f698c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006f6990	ldrsb	w8, [sp, #0x47]
00000000006f6994	tbz	w8, #0x1f, 0x6f69a0
00000000006f6998	ldr	x0, [sp, #0x30]
00000000006f699c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006f69a0	add	x0, sp, #0x48
00000000006f69a4	bl	__ZN2cs11csTokenizerD2Ev
00000000006f69a8	ldursb	w8, [x29, #-0x49]
00000000006f69ac	tbz	w8, #0x1f, 0x6f69b8
00000000006f69b0	ldur	x0, [x29, #-0x60]
00000000006f69b4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006f69b8	ldp	x29, x30, [sp, #0x180]
00000000006f69bc	ldp	x20, x19, [sp, #0x170]
00000000006f69c0	ldp	x22, x21, [sp, #0x160]
00000000006f69c4	ldp	x24, x23, [sp, #0x150]
00000000006f69c8	ldp	x26, x25, [sp, #0x140]
00000000006f69cc	add	sp, sp, #0x190
00000000006f69d0	ret
00000000006f69d4	mov	x20, x0
00000000006f69d8	str	x23, [x19, #0x8]
00000000006f69dc	b	0x6f6a08
00000000006f69e0	mov	x20, x0
00000000006f69e4	str	x21, [x19, #0x8]
00000000006f69e8	b	0x6f6a08
00000000006f69ec	b	0x6f6a04
00000000006f69f0	b	0x6f6a04
00000000006f69f4	b	0x6f6a04
00000000006f69f8	b	0x6f6a04
00000000006f69fc	mov	x20, x0
00000000006f6a00	b	0x6f6a40
00000000006f6a04	mov	x20, x0
00000000006f6a08	ldrsb	w8, [sp, #0x2f]
00000000006f6a0c	tbz	w8, #0x1f, 0x6f6a18
00000000006f6a10	ldr	x0, [sp, #0x18]
00000000006f6a14	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006f6a18	ldrsb	w8, [sp, #0x47]
00000000006f6a1c	tbz	w8, #0x1f, 0x6f6a28
00000000006f6a20	ldr	x0, [sp, #0x30]
00000000006f6a24	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006f6a28	add	x0, sp, #0x48
00000000006f6a2c	bl	__ZN2cs11csTokenizerD2Ev
00000000006f6a30	ldursb	w8, [x29, #-0x49]
00000000006f6a34	tbz	w8, #0x1f, 0x6f6a40
00000000006f6a38	ldur	x0, [x29, #-0x60]
00000000006f6a3c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006f6a40	str	x19, [sp, #0x48]
00000000006f6a44	add	x0, sp, #0x48
00000000006f6a48	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
00000000006f6a4c	mov	x0, x20
00000000006f6a50	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cs::str_ConvertStreamToVectorOfLines(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::vector<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::allocator<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>>&)`

- **符号原名**：`__ZN2cs32str_ConvertStreamToVectorOfLinesERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERNS0_6vectorIS6_NS4_IS6_EEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：202 行

```asm
000000000038a3f8	sub	sp, sp, #0xa0
000000000038a3fc	stp	x28, x27, [sp, #0x40]
000000000038a400	stp	x26, x25, [sp, #0x50]
000000000038a404	stp	x24, x23, [sp, #0x60]
000000000038a408	stp	x22, x21, [sp, #0x70]
000000000038a40c	stp	x20, x19, [sp, #0x80]
000000000038a410	stp	x29, x30, [sp, #0x90]
000000000038a414	add	x29, sp, #0x90
000000000038a418	mov	x19, x1
000000000038a41c	mov	x20, x0
000000000038a420	mov	x25, #-0x5555555555555556
000000000038a424	movk	x25, #0xaaa, lsl #48
000000000038a428	mov	x26, #0x5555555555555555
000000000038a42c	movk	x26, #0x555, lsl #48
000000000038a430	ldrsb	w8, [x0, #0x17]
000000000038a434	ldr	x9, [x0]
000000000038a438	cmp	w8, #0x0
000000000038a43c	csel	x24, x9, x0, lt
000000000038a440	adrp	x1, 1421 ; 0x917000
000000000038a444	add	x1, x1, #0x854 ; literal pool for: "\015\n"
000000000038a448	mov	x0, x24
000000000038a44c	bl	0x889bd4 ; symbol stub for: _strpbrk
000000000038a450	cbz	x0, 0x38a5ac
000000000038a454	mov	x22, x0
000000000038a458	add	x21, x19, #0x10
000000000038a45c	mov	x27, #-0x5555555555555556
000000000038a460	movk	x27, #0xaaab
000000000038a464	mov	w28, #0x18
000000000038a468	adrp	x23, 1421 ; 0x917000
000000000038a46c	add	x23, x23, #0x854 ; literal pool for: "\015\n"
000000000038a470	sub	x2, x22, x24
000000000038a474	mov	x0, sp
000000000038a478	mov	x1, x24
000000000038a47c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006EPKcm
000000000038a480	ldp	x9, x8, [x19, #0x8]
000000000038a484	cmp	x9, x8
000000000038a488	b.hs	0x38a4a8
000000000038a48c	ldr	q0, [sp]
000000000038a490	ldr	x8, [sp, #0x10]
000000000038a494	str	x8, [x9, #0x10]
000000000038a498	str	q0, [x9]
000000000038a49c	add	x8, x9, #0x18
000000000038a4a0	str	x8, [x19, #0x8]
000000000038a4a4	b	0x38a54c
000000000038a4a8	ldr	x10, [x19]
000000000038a4ac	sub	x9, x9, x10
000000000038a4b0	asr	x9, x9, #3
000000000038a4b4	mul	x24, x9, x27
000000000038a4b8	add	x9, x24, #0x1
000000000038a4bc	cmp	x9, x25
000000000038a4c0	b.hi	0x38a6d0
000000000038a4c4	sub	x8, x8, x10
000000000038a4c8	asr	x8, x8, #3
000000000038a4cc	mul	x8, x8, x27
000000000038a4d0	lsl	x10, x8, #1
000000000038a4d4	cmp	x10, x9
000000000038a4d8	csel	x9, x10, x9, hi
000000000038a4dc	cmp	x8, x26
000000000038a4e0	csel	x1, x9, x25, lo
000000000038a4e4	str	x21, [sp, #0x38]
000000000038a4e8	cbz	x1, 0x38a4f8
000000000038a4ec	mov	x0, x21
000000000038a4f0	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorINS_12basic_stringIcNS_11char_traitsIcEENS1_IcEEEEEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERSA_m
000000000038a4f4	b	0x38a4fc
000000000038a4f8	mov	x0, #0x0
000000000038a4fc	madd	x8, x24, x28, x0
000000000038a500	stp	x0, x8, [sp, #0x18]
000000000038a504	madd	x9, x1, x28, x0
000000000038a508	str	x9, [sp, #0x30]
000000000038a50c	ldr	q0, [sp]
000000000038a510	ldr	x9, [sp, #0x10]
000000000038a514	str	x9, [x8, #0x10]
000000000038a518	str	q0, [x8], #0x18
000000000038a51c	stp	xzr, xzr, [sp, #0x8]
000000000038a520	str	xzr, [sp]
000000000038a524	str	x8, [sp, #0x28]
000000000038a528	add	x1, sp, #0x18
000000000038a52c	mov	x0, x19
000000000038a530	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE26__swap_out_circular_bufferERNS_14__split_bufferIS6_RS7_EE
000000000038a534	add	x0, sp, #0x18
000000000038a538	bl	__ZNSt3__114__split_bufferINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEERNS4_IS6_EEED2Ev
000000000038a53c	ldrsb	w8, [sp, #0x17]
000000000038a540	tbz	w8, #0x1f, 0x38a54c
000000000038a544	ldr	x0, [sp]
000000000038a548	bl	0x889280 ; symbol stub for: __ZdlPv
000000000038a54c	ldrb	w8, [x22]
000000000038a550	cmp	w8, #0xa
000000000038a554	b.eq	0x38a568
000000000038a558	cmp	w8, #0xd
000000000038a55c	b.ne	0x38a57c
000000000038a560	mov	w8, #0xa
000000000038a564	b	0x38a56c
000000000038a568	mov	w8, #0xd
000000000038a56c	mov	x9, x22
000000000038a570	ldrb	w10, [x9, #0x1]!
000000000038a574	cmp	w10, w8
000000000038a578	csel	x22, x9, x22, eq
000000000038a57c	ldrsb	w8, [x20, #0x17]
000000000038a580	ldr	x9, [x20]
000000000038a584	cmp	w8, #0x0
000000000038a588	csel	x8, x9, x20, lt
000000000038a58c	sub	w9, w22, w8
000000000038a590	add	w9, w9, #0x1
000000000038a594	add	x24, x8, w9, sxtw
000000000038a598	mov	x0, x24
000000000038a59c	mov	x1, x23
000000000038a5a0	bl	0x889bd4 ; symbol stub for: _strpbrk
000000000038a5a4	mov	x22, x0
000000000038a5a8	cbnz	x0, 0x38a470
000000000038a5ac	mov	x0, sp
000000000038a5b0	mov	x1, x24
000000000038a5b4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000038a5b8	mov	x0, x19
000000000038a5bc	ldr	x8, [x0, #0x10]!
000000000038a5c0	ldur	x9, [x0, #-0x8]
000000000038a5c4	cmp	x9, x8
000000000038a5c8	b.hs	0x38a5e8
000000000038a5cc	ldr	q0, [sp]
000000000038a5d0	ldr	x8, [sp, #0x10]
000000000038a5d4	str	x8, [x9, #0x10]
000000000038a5d8	str	q0, [x9]
000000000038a5dc	add	x8, x9, #0x18
000000000038a5e0	str	x8, [x19, #0x8]
000000000038a5e4	b	0x38a698
000000000038a5e8	ldr	x10, [x19]
000000000038a5ec	sub	x9, x9, x10
000000000038a5f0	asr	x9, x9, #3
000000000038a5f4	mov	x11, #-0x5555555555555556
000000000038a5f8	movk	x11, #0xaaab
000000000038a5fc	mul	x20, x9, x11
000000000038a600	add	x9, x20, #0x1
000000000038a604	cmp	x9, x25
000000000038a608	b.hi	0x38a6dc
000000000038a60c	sub	x8, x8, x10
000000000038a610	asr	x8, x8, #3
000000000038a614	mul	x8, x8, x11
000000000038a618	lsl	x10, x8, #1
000000000038a61c	cmp	x10, x9
000000000038a620	csel	x9, x10, x9, hi
000000000038a624	cmp	x8, x26
000000000038a628	csel	x1, x9, x25, lo
000000000038a62c	str	x0, [sp, #0x38]
000000000038a630	cbz	x1, 0x38a63c
000000000038a634	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorINS_12basic_stringIcNS_11char_traitsIcEENS1_IcEEEEEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERSA_m
000000000038a638	b	0x38a640
000000000038a63c	mov	x0, #0x0
000000000038a640	mov	w8, #0x18
000000000038a644	madd	x9, x20, x8, x0
000000000038a648	stp	x0, x9, [sp, #0x18]
000000000038a64c	madd	x8, x1, x8, x0
000000000038a650	str	x8, [sp, #0x30]
000000000038a654	ldr	q0, [sp]
000000000038a658	ldr	x8, [sp, #0x10]
000000000038a65c	str	x8, [x9, #0x10]
000000000038a660	str	q0, [x9]
000000000038a664	stp	xzr, xzr, [sp, #0x8]
000000000038a668	str	xzr, [sp]
000000000038a66c	add	x8, x9, #0x18
000000000038a670	str	x8, [sp, #0x28]
000000000038a674	add	x1, sp, #0x18
000000000038a678	mov	x0, x19
000000000038a67c	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE26__swap_out_circular_bufferERNS_14__split_bufferIS6_RS7_EE
000000000038a680	add	x0, sp, #0x18
000000000038a684	bl	__ZNSt3__114__split_bufferINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEERNS4_IS6_EEED2Ev
000000000038a688	ldrsb	w8, [sp, #0x17]
000000000038a68c	tbz	w8, #0x1f, 0x38a698
000000000038a690	ldr	x0, [sp]
000000000038a694	bl	0x889280 ; symbol stub for: __ZdlPv
000000000038a698	ldp	x9, x8, [x19]
000000000038a69c	sub	x8, x8, x9
000000000038a6a0	lsr	x8, x8, #3
000000000038a6a4	mov	w9, #0xaaab
000000000038a6a8	movk	w9, #0xaaaa, lsl #16
000000000038a6ac	mul	w0, w8, w9
000000000038a6b0	ldp	x29, x30, [sp, #0x90]
000000000038a6b4	ldp	x20, x19, [sp, #0x80]
000000000038a6b8	ldp	x22, x21, [sp, #0x70]
000000000038a6bc	ldp	x24, x23, [sp, #0x60]
000000000038a6c0	ldp	x26, x25, [sp, #0x50]
000000000038a6c4	ldp	x28, x27, [sp, #0x40]
000000000038a6c8	add	sp, sp, #0xa0
000000000038a6cc	ret
000000000038a6d0	mov	x0, x19
000000000038a6d4	bl	__ZNKSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE20__throw_length_errorB8ue170006Ev
000000000038a6d8	b	0x38a6e4
000000000038a6dc	mov	x0, x19
000000000038a6e0	bl	__ZNKSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE20__throw_length_errorB8ue170006Ev
000000000038a6e4	brk	#0x1
000000000038a6e8	b	0x38a6f4
000000000038a6ec	b	0x38a704
000000000038a6f0	b	0x38a704
000000000038a6f4	mov	x19, x0
000000000038a6f8	add	x0, sp, #0x18
000000000038a6fc	bl	__ZNSt3__114__split_bufferINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEERNS4_IS6_EEED2Ev
000000000038a700	b	0x38a708
000000000038a704	mov	x19, x0
000000000038a708	ldrsb	w8, [sp, #0x17]
000000000038a70c	tbz	w8, #0x1f, 0x38a718
000000000038a710	ldr	x0, [sp]
000000000038a714	bl	0x889280 ; symbol stub for: __ZdlPv
000000000038a718	mov	x0, x19
000000000038a71c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cs::csParseRange(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, int&, int&, Tristate*, Tristate*, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>*)`

- **符号原名**：`__ZN2cs12csParseRangeERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERiS9_P8TristateSB_PS6_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：195 行

```asm
000000000038e0e8	sub	sp, sp, #0xc0
000000000038e0ec	stp	x26, x25, [sp, #0x70]
000000000038e0f0	stp	x24, x23, [sp, #0x80]
000000000038e0f4	stp	x22, x21, [sp, #0x90]
000000000038e0f8	stp	x20, x19, [sp, #0xa0]
000000000038e0fc	stp	x29, x30, [sp, #0xb0]
000000000038e100	add	x29, sp, #0xb0
000000000038e104	mov	x20, x5
000000000038e108	mov	x19, x2
000000000038e10c	mov	x21, x1
000000000038e110	mov	x22, x0
000000000038e114	sub	x8, x29, #0x4c
000000000038e118	cmp	x3, #0x0
000000000038e11c	csel	x24, x8, x3, eq
000000000038e120	sub	x8, x29, #0x50
000000000038e124	cmp	x4, #0x0
000000000038e128	csel	x25, x8, x4, eq
000000000038e12c	mov	w8, #-0x1
000000000038e130	str	w8, [x25]
000000000038e134	str	w8, [x24]
000000000038e138	stp	xzr, xzr, [sp, #0x40]
000000000038e13c	str	xzr, [sp, #0x50]
000000000038e140	stp	xzr, xzr, [sp, #0x20]
000000000038e144	str	xzr, [sp, #0x30]
000000000038e148	mov	w1, #0x2d
000000000038e14c	mov	x2, #0x0
000000000038e150	bl	0x888b3c ; symbol stub for: __ZNKSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE4findEcm
000000000038e154	cmn	x0, #0x1
000000000038e158	b.eq	0x38e26c
000000000038e15c	mov	x23, x0
000000000038e160	add	x0, sp, #0x8
000000000038e164	sub	x4, x29, #0x48
000000000038e168	mov	x1, x22
000000000038e16c	mov	x2, #0x0
000000000038e170	mov	x3, x23
000000000038e174	bl	0x888da0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2ERKS5_mmRKS4_
000000000038e178	ldrsb	w8, [sp, #0x57]
000000000038e17c	tbz	w8, #0x1f, 0x38e188
000000000038e180	ldr	x0, [sp, #0x40]
000000000038e184	bl	0x889280 ; symbol stub for: __ZdlPv
000000000038e188	ldur	q0, [sp, #0x8]
000000000038e18c	str	q0, [sp, #0x40]
000000000038e190	ldr	x8, [sp, #0x18]
000000000038e194	str	x8, [sp, #0x50]
000000000038e198	add	x8, sp, #0x8
000000000038e19c	add	x0, sp, #0x40
000000000038e1a0	bl	__ZN2cs23TrimWhitespaceLeftRightERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000038e1a4	ldrsb	w8, [sp, #0x57]
000000000038e1a8	tbz	w8, #0x1f, 0x38e1b4
000000000038e1ac	ldr	x0, [sp, #0x40]
000000000038e1b0	bl	0x889280 ; symbol stub for: __ZdlPv
000000000038e1b4	ldur	q0, [sp, #0x8]
000000000038e1b8	str	q0, [sp, #0x40]
000000000038e1bc	ldr	x8, [sp, #0x18]
000000000038e1c0	str	x8, [sp, #0x50]
000000000038e1c4	add	x2, x23, #0x1
000000000038e1c8	add	x0, sp, #0x8
000000000038e1cc	sub	x4, x29, #0x48
000000000038e1d0	mov	x1, x22
000000000038e1d4	mov	x3, #-0x1
000000000038e1d8	bl	0x888da0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2ERKS5_mmRKS4_
000000000038e1dc	ldur	q0, [sp, #0x8]
000000000038e1e0	str	q0, [sp, #0x20]
000000000038e1e4	ldr	x8, [sp, #0x18]
000000000038e1e8	str	x8, [sp, #0x30]
000000000038e1ec	add	x8, sp, #0x8
000000000038e1f0	add	x0, sp, #0x20
000000000038e1f4	bl	__ZN2cs23TrimWhitespaceLeftRightERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000038e1f8	ldrsb	w8, [sp, #0x37]
000000000038e1fc	tbz	w8, #0x1f, 0x38e208
000000000038e200	ldr	x0, [sp, #0x20]
000000000038e204	bl	0x889280 ; symbol stub for: __ZdlPv
000000000038e208	ldr	x8, [sp, #0x18]
000000000038e20c	str	x8, [sp, #0x30]
000000000038e210	ldur	q0, [sp, #0x8]
000000000038e214	str	q0, [sp, #0x20]
000000000038e218	ldrb	w9, [sp, #0x57]
000000000038e21c	sxtb	w8, w9
000000000038e220	ldr	x10, [sp, #0x48]
000000000038e224	cmp	w8, #0x0
000000000038e228	csel	x9, x10, x9, lt
000000000038e22c	cmp	x9, #0x0
000000000038e230	cset	w9, ne
000000000038e234	str	w9, [x24]
000000000038e238	ldrb	w9, [sp, #0x37]
000000000038e23c	sxtb	w10, w9
000000000038e240	ldr	x11, [sp, #0x28]
000000000038e244	cmp	w10, #0x0
000000000038e248	csel	x9, x11, x9, lt
000000000038e24c	cmp	x9, #0x0
000000000038e250	cset	w10, ne
000000000038e254	str	w10, [x25]
000000000038e258	ldr	w10, [x24]
000000000038e25c	cmp	w10, #0x1
000000000038e260	b.eq	0x38e2cc
000000000038e264	cbnz	x9, 0x38e2fc
000000000038e268	b	0x38e344
000000000038e26c	add	x8, sp, #0x8
000000000038e270	mov	x0, x22
000000000038e274	bl	__ZN2cs23TrimWhitespaceLeftRightERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000038e278	ldrsb	w8, [sp, #0x57]
000000000038e27c	tbz	w8, #0x1f, 0x38e288
000000000038e280	ldr	x0, [sp, #0x40]
000000000038e284	bl	0x889280 ; symbol stub for: __ZdlPv
000000000038e288	ldr	x8, [sp, #0x18]
000000000038e28c	str	x8, [sp, #0x50]
000000000038e290	ldur	q0, [sp, #0x8]
000000000038e294	str	q0, [sp, #0x40]
000000000038e298	lsr	x9, x8, #56
000000000038e29c	sxtb	w8, w9
000000000038e2a0	ldr	x10, [sp, #0x48]
000000000038e2a4	cmp	w8, #0x0
000000000038e2a8	csel	x9, x10, x9, lt
000000000038e2ac	cmp	x9, #0x0
000000000038e2b0	mov	w9, #-0x1
000000000038e2b4	cneg	w10, w9, ne
000000000038e2b8	str	w10, [x24]
000000000038e2bc	str	w9, [x25]
000000000038e2c0	ldr	w9, [x24]
000000000038e2c4	cmp	w9, #0x1
000000000038e2c8	b.ne	0x38e344
000000000038e2cc	ldr	x9, [sp, #0x40]
000000000038e2d0	cmp	w8, #0x0
000000000038e2d4	add	x8, sp, #0x40
000000000038e2d8	csel	x0, x9, x8, lt
000000000038e2dc	mov	x1, x21
000000000038e2e0	mov	w2, #0x0
000000000038e2e4	mov	x3, #0x0
000000000038e2e8	bl	__ZN2cs20ReadIntegerInAnyBaseEPKcRibPS1_
000000000038e2ec	cbz	w0, 0x38e344
000000000038e2f0	ldr	w8, [x25]
000000000038e2f4	cmp	w8, #0x1
000000000038e2f8	b.ne	0x38e324
000000000038e2fc	ldrsb	w8, [sp, #0x37]
000000000038e300	ldr	x9, [sp, #0x20]
000000000038e304	cmp	w8, #0x0
000000000038e308	add	x8, sp, #0x20
000000000038e30c	csel	x0, x9, x8, lt
000000000038e310	mov	x1, x19
000000000038e314	mov	w2, #0x0
000000000038e318	mov	x3, #0x0
000000000038e31c	bl	__ZN2cs20ReadIntegerInAnyBaseEPKcRibPS1_
000000000038e320	cbz	w0, 0x38e344
000000000038e324	ldr	w8, [x24]
000000000038e328	cmp	w8, #0x1
000000000038e32c	b.ne	0x38e360
000000000038e330	ldr	w9, [x25]
000000000038e334	mov	x8, x21
000000000038e338	cmp	w9, #0x1
000000000038e33c	b.ne	0x38e368
000000000038e340	b	0x38e370
000000000038e344	cbz	x20, 0x38e358
000000000038e348	adrp	x1, 1433 ; 0x927000
000000000038e34c	add	x1, x1, #0xa74 ; literal pool for: "Format is # - #\015\nEither number can be omitted. For hex, use 0x#\015\nEmpty line to quit"
000000000038e350	mov	x0, x20
000000000038e354	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
000000000038e358	mov	w19, #0x0
000000000038e35c	b	0x38e374
000000000038e360	mov	x8, x19
000000000038e364	mov	x19, x21
000000000038e368	ldr	w8, [x8]
000000000038e36c	str	w8, [x19]
000000000038e370	mov	w19, #0x1
000000000038e374	ldrsb	w8, [sp, #0x37]
000000000038e378	tbz	w8, #0x1f, 0x38e384
000000000038e37c	ldr	x0, [sp, #0x20]
000000000038e380	bl	0x889280 ; symbol stub for: __ZdlPv
000000000038e384	ldrsb	w8, [sp, #0x57]
000000000038e388	tbz	w8, #0x1f, 0x38e394
000000000038e38c	ldr	x0, [sp, #0x40]
000000000038e390	bl	0x889280 ; symbol stub for: __ZdlPv
000000000038e394	mov	x0, x19
000000000038e398	ldp	x29, x30, [sp, #0xb0]
000000000038e39c	ldp	x20, x19, [sp, #0xa0]
000000000038e3a0	ldp	x22, x21, [sp, #0x90]
000000000038e3a4	ldp	x24, x23, [sp, #0x80]
000000000038e3a8	ldp	x26, x25, [sp, #0x70]
000000000038e3ac	add	sp, sp, #0xc0
000000000038e3b0	ret
000000000038e3b4	b	0x38e3c8
000000000038e3b8	b	0x38e3c8
000000000038e3bc	b	0x38e3c8
000000000038e3c0	b	0x38e3c8
000000000038e3c4	b	0x38e3c8
000000000038e3c8	mov	x19, x0
000000000038e3cc	ldrsb	w8, [sp, #0x37]
000000000038e3d0	tbz	w8, #0x1f, 0x38e3dc
000000000038e3d4	ldr	x0, [sp, #0x20]
000000000038e3d8	bl	0x889280 ; symbol stub for: __ZdlPv
000000000038e3dc	ldrsb	w8, [sp, #0x57]
000000000038e3e0	tbz	w8, #0x1f, 0x38e3ec
000000000038e3e4	ldr	x0, [sp, #0x40]
000000000038e3e8	bl	0x889280 ; symbol stub for: __ZdlPv
000000000038e3ec	mov	x0, x19
000000000038e3f0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cs::str_contains(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, cs::csMatchCase)`

- **符号原名**：`__ZN2cs12str_containsERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_NS_11csMatchCaseE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：190 行

```asm
0000000000387634	sub	sp, sp, #0xa0
0000000000387638	stp	x28, x27, [sp, #0x40]
000000000038763c	stp	x26, x25, [sp, #0x50]
0000000000387640	stp	x24, x23, [sp, #0x60]
0000000000387644	stp	x22, x21, [sp, #0x70]
0000000000387648	stp	x20, x19, [sp, #0x80]
000000000038764c	stp	x29, x30, [sp, #0x90]
0000000000387650	add	x29, sp, #0x90
0000000000387654	mov	x19, x1
0000000000387658	cbz	w2, 0x3876bc
000000000038765c	ldrb	w8, [x0, #0x17]
0000000000387660	sxtb	w9, w8
0000000000387664	ldr	x10, [x0]
0000000000387668	cmp	w9, #0x0
000000000038766c	csel	x23, x10, x0, lt
0000000000387670	ldrb	w9, [x19, #0x17]
0000000000387674	sxtb	w10, w9
0000000000387678	ldp	x11, x12, [x19]
000000000038767c	cmp	w10, #0x0
0000000000387680	csel	x19, x11, x19, lt
0000000000387684	csel	x20, x12, x9, lt
0000000000387688	cbz	x20, 0x387868
000000000038768c	sxtb	w9, w8
0000000000387690	ldr	x10, [x0, #0x8]
0000000000387694	cmp	w9, #0x0
0000000000387698	csel	x8, x10, x8, lt
000000000038769c	add	x24, x23, x8
00000000003876a0	cmp	x8, x20
00000000003876a4	b.ge	0x3876d8
00000000003876a8	mov	x22, x24
00000000003876ac	sub	x8, x22, x23
00000000003876b0	cmp	x22, x24
00000000003876b4	csinv	x20, x8, xzr, ne
00000000003876b8	b	0x387868
00000000003876bc	ldrsb	w8, [x0, #0x17]
00000000003876c0	tbnz	w8, #0x1f, 0x387720
00000000003876c4	ldr	q0, [x0]
00000000003876c8	str	q0, [sp, #0x20]
00000000003876cc	ldr	x8, [x0, #0x10]
00000000003876d0	str	x8, [sp, #0x30]
00000000003876d4	b	0x38772c
00000000003876d8	ldrsb	w21, [x19]
00000000003876dc	mov	x0, x23
00000000003876e0	sub	x8, x8, x20
00000000003876e4	adds	x2, x8, #0x1
00000000003876e8	b.hs	0x3876a8
00000000003876ec	mov	x1, x21
00000000003876f0	bl	0x889670 ; symbol stub for: _memchr
00000000003876f4	cbz	x0, 0x3876a8
00000000003876f8	mov	x22, x0
00000000003876fc	mov	x1, x19
0000000000387700	mov	x2, x20
0000000000387704	bl	0x88967c ; symbol stub for: _memcmp
0000000000387708	cbz	w0, 0x3876ac
000000000038770c	add	x0, x22, #0x1
0000000000387710	sub	x8, x24, x0
0000000000387714	cmp	x8, x20
0000000000387718	b.ge	0x3876e0
000000000038771c	b	0x3876a8
0000000000387720	ldp	x1, x2, [x0]
0000000000387724	add	x0, sp, #0x20
0000000000387728	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
000000000038772c	ldrsb	w8, [x19, #0x17]
0000000000387730	tbnz	w8, #0x1f, 0x387748
0000000000387734	ldr	q0, [x19]
0000000000387738	str	q0, [sp]
000000000038773c	ldr	x8, [x19, #0x10]
0000000000387740	str	x8, [sp, #0x10]
0000000000387744	b	0x387754
0000000000387748	ldp	x1, x2, [x19]
000000000038774c	mov	x0, sp
0000000000387750	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
0000000000387754	mov	x19, #0x0
0000000000387758	add	x20, sp, #0x20
000000000038775c	ldrsb	w8, [sp, #0x37]
0000000000387760	tbnz	w8, #0x1f, 0x387778
0000000000387764	and	x8, x8, #0xff
0000000000387768	cmp	x19, x8
000000000038776c	b.hs	0x3877ac
0000000000387770	add	x8, sp, #0x20
0000000000387774	b	0x387788
0000000000387778	ldr	x8, [sp, #0x28]
000000000038777c	cmp	x19, x8
0000000000387780	b.hs	0x3877ac
0000000000387784	ldr	x8, [sp, #0x20]
0000000000387788	ldrsb	w0, [x8, x19]
000000000038778c	bl	0x8893d0 ; symbol stub for: ___toupper
0000000000387790	ldrsb	w8, [sp, #0x37]
0000000000387794	ldr	x9, [sp, #0x20]
0000000000387798	cmp	w8, #0x0
000000000038779c	csel	x8, x9, x20, lt
00000000003877a0	strb	w0, [x8, x19]
00000000003877a4	add	x19, x19, #0x1
00000000003877a8	b	0x38775c
00000000003877ac	mov	x19, #0x0
00000000003877b0	mov	x21, sp
00000000003877b4	ldrsb	w8, [sp, #0x17]
00000000003877b8	and	x24, x8, #0xff
00000000003877bc	tbnz	w8, #0x1f, 0x3877d0
00000000003877c0	cmp	x19, x24
00000000003877c4	b.hs	0x387804
00000000003877c8	mov	x8, sp
00000000003877cc	b	0x3877e0
00000000003877d0	ldr	x20, [sp, #0x8]
00000000003877d4	cmp	x19, x20
00000000003877d8	b.hs	0x387808
00000000003877dc	ldr	x8, [sp]
00000000003877e0	ldrsb	w0, [x8, x19]
00000000003877e4	bl	0x8893d0 ; symbol stub for: ___toupper
00000000003877e8	ldrsb	w8, [sp, #0x17]
00000000003877ec	ldr	x9, [sp]
00000000003877f0	cmp	w8, #0x0
00000000003877f4	csel	x8, x9, x21, lt
00000000003877f8	strb	w0, [x8, x19]
00000000003877fc	add	x19, x19, #0x1
0000000000387800	b	0x3877b4
0000000000387804	mov	x20, x24
0000000000387808	sxtb	w9, w24
000000000038780c	ldrb	w8, [sp, #0x37]
0000000000387810	sxtb	w25, w8
0000000000387814	ldr	x10, [sp, #0x20]
0000000000387818	cmp	w25, #0x0
000000000038781c	add	x11, sp, #0x20
0000000000387820	csel	x26, x10, x11, lt
0000000000387824	ldr	x19, [sp]
0000000000387828	cmp	w9, #0x0
000000000038782c	mov	x9, sp
0000000000387830	csel	x21, x19, x9, lt
0000000000387834	cbz	x20, 0x387860
0000000000387838	ldr	x9, [sp, #0x28]
000000000038783c	cmp	w25, #0x0
0000000000387840	csel	x8, x9, x8, lt
0000000000387844	add	x27, x26, x8
0000000000387848	cmp	x8, x20
000000000038784c	b.ge	0x3878ac
0000000000387850	mov	x23, x27
0000000000387854	sub	x8, x23, x26
0000000000387858	cmp	x23, x27
000000000038785c	csinv	x20, x8, xzr, ne
0000000000387860	tbnz	w24, #0x7, 0x387890
0000000000387864	tbnz	w25, #0x7, 0x3878a0
0000000000387868	cmn	x20, #0x1
000000000038786c	cset	w0, ne
0000000000387870	ldp	x29, x30, [sp, #0x90]
0000000000387874	ldp	x20, x19, [sp, #0x80]
0000000000387878	ldp	x22, x21, [sp, #0x70]
000000000038787c	ldp	x24, x23, [sp, #0x60]
0000000000387880	ldp	x26, x25, [sp, #0x50]
0000000000387884	ldp	x28, x27, [sp, #0x40]
0000000000387888	add	sp, sp, #0xa0
000000000038788c	ret
0000000000387890	mov	x0, x19
0000000000387894	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000387898	ldrb	w25, [sp, #0x37]
000000000038789c	tbz	w25, #0x7, 0x387868
00000000003878a0	ldr	x0, [sp, #0x20]
00000000003878a4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003878a8	b	0x387868
00000000003878ac	ldrsb	w22, [x21]
00000000003878b0	mov	x0, x26
00000000003878b4	sub	x8, x8, x20
00000000003878b8	adds	x2, x8, #0x1
00000000003878bc	b.hs	0x387850
00000000003878c0	mov	x1, x22
00000000003878c4	bl	0x889670 ; symbol stub for: _memchr
00000000003878c8	cbz	x0, 0x387850
00000000003878cc	mov	x23, x0
00000000003878d0	mov	x1, x21
00000000003878d4	mov	x2, x20
00000000003878d8	bl	0x88967c ; symbol stub for: _memcmp
00000000003878dc	cbz	w0, 0x387854
00000000003878e0	add	x0, x23, #0x1
00000000003878e4	sub	x8, x27, x0
00000000003878e8	cmp	x8, x20
00000000003878ec	b.ge	0x3878b4
00000000003878f0	b	0x387850
00000000003878f4	mov	x19, x0
00000000003878f8	b	0x387914
00000000003878fc	b	0x387900
0000000000387900	mov	x19, x0
0000000000387904	ldrsb	w8, [sp, #0x17]
0000000000387908	tbz	w8, #0x1f, 0x387914
000000000038790c	ldr	x0, [sp]
0000000000387910	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000387914	ldrsb	w8, [sp, #0x37]
0000000000387918	tbz	w8, #0x1f, 0x387924
000000000038791c	ldr	x0, [sp, #0x20]
0000000000387920	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000387924	mov	x0, x19
0000000000387928	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cs::csCompareTextStreams::DraftNextLine(cs::csTokenizer&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&, int&)`

- **符号原名**：`__ZN2cs20csCompareTextStreams13DraftNextLineERNS_11csTokenizerERNSt3__112basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEERi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：188 行

```asm
00000000003846ec	sub	sp, sp, #0x90
00000000003846f0	stp	x28, x27, [sp, #0x30]
00000000003846f4	stp	x26, x25, [sp, #0x40]
00000000003846f8	stp	x24, x23, [sp, #0x50]
00000000003846fc	stp	x22, x21, [sp, #0x60]
0000000000384700	stp	x20, x19, [sp, #0x70]
0000000000384704	stp	x29, x30, [sp, #0x80]
0000000000384708	add	x29, sp, #0x80
000000000038470c	str	x3, [sp, #0x10]
0000000000384710	mov	x20, x2
0000000000384714	mov	x22, x0
0000000000384718	str	x1, [sp]
000000000038471c	mov	x0, x1
0000000000384720	mov	x1, x2
0000000000384724	mov	x2, #0x0
0000000000384728	mov	x3, #0x0
000000000038472c	bl	__ZN2cs11csTokenizer4NextERNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEEPcS9_
0000000000384730	cbz	w0, 0x3849b4
0000000000384734	str	wzr, [sp, #0xc]
0000000000384738	ldr	x9, [sp, #0x10]
000000000038473c	ldr	w8, [x9]
0000000000384740	add	w8, w8, #0x1
0000000000384744	str	w8, [x9]
0000000000384748	ldr	x23, [x22]
000000000038474c	ldrsb	w9, [x23, #0x27]
0000000000384750	and	x8, x9, #0xff
0000000000384754	tbnz	w9, #0x1f, 0x384760
0000000000384758	mov	x9, x8
000000000038475c	b	0x384764
0000000000384760	ldr	x9, [x23, #0x18]
0000000000384764	ldrb	w21, [x20, #0x17]
0000000000384768	cbz	x9, 0x384808
000000000038476c	sxtb	w9, w21
0000000000384770	sxtb	w10, w8
0000000000384774	ldr	x19, [x20, #0x8]
0000000000384778	cmp	w9, #0x0
000000000038477c	csel	x2, x19, x21, lt
0000000000384780	ldr	x9, [x23, #0x18]
0000000000384784	cmp	w10, #0x0
0000000000384788	csel	x9, x9, x8, lt
000000000038478c	cmp	x2, x9
0000000000384790	b.ne	0x38481c
0000000000384794	add	x9, x23, #0x10
0000000000384798	sxtb	w8, w8
000000000038479c	ldr	x10, [x9]
00000000003847a0	cmp	w8, #0x0
00000000003847a4	csel	x1, x10, x9, lt
00000000003847a8	tbnz	w21, #0x7, 0x384810
00000000003847ac	cbz	x2, 0x3847d8
00000000003847b0	mov	x8, x20
00000000003847b4	mov	x9, x21
00000000003847b8	ldrb	w10, [x8]
00000000003847bc	ldrb	w11, [x1]
00000000003847c0	cmp	w10, w11
00000000003847c4	b.ne	0x38481c
00000000003847c8	add	x8, x8, #0x1
00000000003847cc	add	x1, x1, #0x1
00000000003847d0	subs	x9, x9, #0x1
00000000003847d4	b.ne	0x3847b8
00000000003847d8	ldr	w8, [sp, #0xc]
00000000003847dc	eor	w8, w8, #0x1
00000000003847e0	str	w8, [sp, #0xc]
00000000003847e4	ldr	x0, [sp]
00000000003847e8	mov	x1, x20
00000000003847ec	mov	x2, #0x0
00000000003847f0	mov	x3, #0x0
00000000003847f4	bl	__ZN2cs11csTokenizer4NextERNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEEPcS9_
00000000003847f8	mov	x8, x0
00000000003847fc	mov	w0, #0x0
0000000000384800	tbnz	w8, #0x0, 0x384738
0000000000384804	b	0x3849b4
0000000000384808	ldr	x19, [x20, #0x8]
000000000038480c	b	0x38481c
0000000000384810	ldr	x0, [x20]
0000000000384814	bl	0x88967c ; symbol stub for: _memcmp
0000000000384818	cbz	w0, 0x3847d8
000000000038481c	sxtb	w8, w21
0000000000384820	cmp	w8, #0x0
0000000000384824	csel	x8, x19, x21, lt
0000000000384828	cmp	x8, #0x0
000000000038482c	cset	w8, eq
0000000000384830	ldr	w9, [sp, #0xc]
0000000000384834	orr	w8, w8, w9
0000000000384838	tbnz	w8, #0x0, 0x38486c
000000000038483c	ldrsb	w8, [x23, #0x3f]
0000000000384840	tbnz	w8, #0x1f, 0x384850
0000000000384844	and	x2, x8, #0xff
0000000000384848	cbnz	w2, 0x384858
000000000038484c	b	0x38488c
0000000000384850	ldr	x2, [x23, #0x30]
0000000000384854	cbz	x2, 0x38488c
0000000000384858	add	x0, x23, #0x28
000000000038485c	mov	x1, x20
0000000000384860	mov	w3, #0x1
0000000000384864	bl	__ZN2cs10strn_equalERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_mNS_11csMatchCaseE
0000000000384868	tbz	w0, #0x0, 0x384888
000000000038486c	ldr	x0, [sp]
0000000000384870	mov	x1, x20
0000000000384874	mov	x2, #0x0
0000000000384878	mov	x3, #0x0
000000000038487c	bl	__ZN2cs11csTokenizer4NextERNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEEPcS9_
0000000000384880	tbnz	w0, #0x0, 0x384738
0000000000384884	b	0x3849d4
0000000000384888	ldr	x23, [x22]
000000000038488c	ldr	x19, [x23, #0x40]
0000000000384890	ldr	x8, [x23, #0x48]
0000000000384894	cmp	x19, x8
0000000000384898	b.eq	0x3848fc
000000000038489c	ldrsb	w8, [x19, #0x17]
00000000003848a0	mov	x1, x19
00000000003848a4	tbz	w8, #0x1f, 0x3848ac
00000000003848a8	ldr	x1, [x19]
00000000003848ac	add	x2, x19, #0x18
00000000003848b0	ldrsb	w8, [x19, #0x2f]
00000000003848b4	tbz	w8, #0x1f, 0x3848bc
00000000003848b8	ldr	x2, [x2]
00000000003848bc	add	x8, sp, #0x18
00000000003848c0	mov	x0, x20
00000000003848c4	mov	w3, #0x1
00000000003848c8	mov	w4, #0x0
00000000003848cc	bl	__ZN2cs11str_replaceERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEPKcSA_NS_11csMatchCaseEb
00000000003848d0	ldrsb	w8, [x20, #0x17]
00000000003848d4	tbz	w8, #0x1f, 0x3848e0
00000000003848d8	ldr	x0, [x20]
00000000003848dc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000003848e0	ldur	q0, [sp, #0x18]
00000000003848e4	str	q0, [x20]
00000000003848e8	ldr	x8, [sp, #0x28]
00000000003848ec	str	x8, [x20, #0x10]
00000000003848f0	add	x19, x19, #0x30
00000000003848f4	ldr	x23, [x22]
00000000003848f8	b	0x384890
00000000003848fc	ldr	x8, [x23]
0000000000384900	cbz	x8, 0x3849b0
0000000000384904	sub	x28, x8, #0x8
0000000000384908	ldrsb	w8, [x20, #0x17]
000000000038490c	cmp	w8, #0x0
0000000000384910	ldp	x9, x10, [x20]
0000000000384914	csel	x21, x9, x20, lt
0000000000384918	and	x8, x8, #0xff
000000000038491c	csel	x27, x10, x8, lt
0000000000384920	add	x19, x21, x27
0000000000384924	ldr	x23, [x28, #0x8]!
0000000000384928	cbz	x23, 0x3849b0
000000000038492c	mov	x0, x23
0000000000384930	bl	0x889ba4 ; symbol stub for: _strlen
0000000000384934	cbz	x0, 0x38486c
0000000000384938	mov	x24, x0
000000000038493c	cmp	x27, x0
0000000000384940	b.ge	0x384954
0000000000384944	mov	x8, #-0x1
0000000000384948	cmn	x8, #0x1
000000000038494c	b.eq	0x384924
0000000000384950	b	0x38486c
0000000000384954	ldrsb	w25, [x23]
0000000000384958	mov	x8, x27
000000000038495c	mov	x0, x21
0000000000384960	sub	x8, x8, x24
0000000000384964	adds	x2, x8, #0x1
0000000000384968	b.hs	0x384944
000000000038496c	mov	x1, x25
0000000000384970	bl	0x889670 ; symbol stub for: _memchr
0000000000384974	cbz	x0, 0x384944
0000000000384978	mov	x26, x0
000000000038497c	mov	x1, x23
0000000000384980	mov	x2, x24
0000000000384984	bl	0x88967c ; symbol stub for: _memcmp
0000000000384988	cbz	w0, 0x3849a0
000000000038498c	add	x0, x26, #0x1
0000000000384990	sub	x8, x19, x0
0000000000384994	cmp	x8, x24
0000000000384998	b.ge	0x384960
000000000038499c	b	0x384944
00000000003849a0	cmp	x26, x19
00000000003849a4	b.eq	0x384944
00000000003849a8	sub	x8, x26, x21
00000000003849ac	b	0x384948
00000000003849b0	mov	w0, #0x1
00000000003849b4	ldp	x29, x30, [sp, #0x80]
00000000003849b8	ldp	x20, x19, [sp, #0x70]
00000000003849bc	ldp	x22, x21, [sp, #0x60]
00000000003849c0	ldp	x24, x23, [sp, #0x50]
00000000003849c4	ldp	x26, x25, [sp, #0x40]
00000000003849c8	ldp	x28, x27, [sp, #0x30]
00000000003849cc	add	sp, sp, #0x90
00000000003849d0	ret
00000000003849d4	mov	w0, #0x0
00000000003849d8	b	0x3849b4
```

### `cs::csCodeNamesMapFlags::LookUpTextList(char const*, unsigned int&, cs::csMatchCase, unsigned long, char const*, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>*) const`

- **符号原名**：`__ZNK2cs19csCodeNamesMapFlags14LookUpTextListEPKcRjNS_11csMatchCaseEmS2_PNSt3__112basic_stringIcNS5_11char_traitsIcEENS5_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：187 行

```asm
00000000006ca840	sub	sp, sp, #0x190
00000000006ca844	stp	x28, x27, [sp, #0x130]
00000000006ca848	stp	x26, x25, [sp, #0x140]
00000000006ca84c	stp	x24, x23, [sp, #0x150]
00000000006ca850	stp	x22, x21, [sp, #0x160]
00000000006ca854	stp	x20, x19, [sp, #0x170]
00000000006ca858	stp	x29, x30, [sp, #0x180]
00000000006ca85c	add	x29, sp, #0x180
00000000006ca860	mov	x25, x6
00000000006ca864	mov	x20, x5
00000000006ca868	mov	x21, x4
00000000006ca86c	mov	x22, x3
00000000006ca870	mov	x19, x2
00000000006ca874	mov	x23, x0
00000000006ca878	stp	xzr, xzr, [x29, #-0x70]
00000000006ca87c	stur	xzr, [x29, #-0x60]
00000000006ca880	sub	x8, x29, #0x70
00000000006ca884	cmp	x6, #0x0
00000000006ca888	csel	x24, x8, x6, eq
00000000006ca88c	str	wzr, [x2]
00000000006ca890	ldrb	w8, [x1]
00000000006ca894	cmp	w8, #0x2a
00000000006ca898	b.ne	0x6ca8a4
00000000006ca89c	ldrb	w8, [x1, #0x1]
00000000006ca8a0	cbz	w8, 0x6caa30
00000000006ca8a4	add	x0, sp, #0x20
00000000006ca8a8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000006ca8ac	adrp	x2, 589 ; 0x917000
00000000006ca8b0	add	x2, x2, #0x859 ; literal pool for: ","
00000000006ca8b4	add	x0, sp, #0x38
00000000006ca8b8	add	x1, sp, #0x20
00000000006ca8bc	mov	w3, #0x0
00000000006ca8c0	bl	__ZN2cs11csTokenizerC1ERKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEEPKcj
00000000006ca8c4	ldrsb	w8, [sp, #0x37]
00000000006ca8c8	tbz	w8, #0x1f, 0x6ca8d4
00000000006ca8cc	ldr	x0, [sp, #0x20]
00000000006ca8d0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006ca8d4	add	x8, sp, #0x38
00000000006ca8d8	add	x0, x8, #0x50
00000000006ca8dc	adrp	x1, 587 ; 0x915000
00000000006ca8e0	add	x1, x1, #0x6c1 ; literal pool for: " "
00000000006ca8e4	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
00000000006ca8e8	stp	xzr, xzr, [sp, #0x20]
00000000006ca8ec	str	xzr, [sp, #0x30]
00000000006ca8f0	sub	x8, x29, #0x70
00000000006ca8f4	cmp	x25, #0x0
00000000006ca8f8	csel	x27, x8, x25, eq
00000000006ca8fc	add	x28, sp, #0x20
00000000006ca900	add	x0, sp, #0x38
00000000006ca904	add	x1, sp, #0x20
00000000006ca908	mov	x2, #0x0
00000000006ca90c	mov	x3, #0x0
00000000006ca910	bl	__ZN2cs11csTokenizer4NextERNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEEPcS9_
00000000006ca914	cbz	w0, 0x6ca9e8
00000000006ca918	ldrsb	w8, [sp, #0x37]
00000000006ca91c	ldr	x9, [sp, #0x20]
00000000006ca920	cmp	w8, #0x0
00000000006ca924	csel	x8, x9, x28, lt
00000000006ca928	mov	x9, x8
00000000006ca92c	ldrb	w25, [x9], #0x1
00000000006ca930	cmp	w25, #0x7e
00000000006ca934	csel	x1, x8, x9, ne
00000000006ca938	add	x0, sp, #0x8
00000000006ca93c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000006ca940	add	x1, sp, #0x8
00000000006ca944	mov	x0, x23
00000000006ca948	mov	x2, x22
00000000006ca94c	mov	x3, x21
00000000006ca950	mov	x4, x20
00000000006ca954	bl	__ZNK2cs14csCodeNamesMapIjE10LookUpTextERKNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEENS_11csMatchCaseEmPKc
00000000006ca958	mov	x26, x0
00000000006ca95c	ldrsb	w8, [sp, #0x1f]
00000000006ca960	tbnz	w8, #0x1f, 0x6ca980
00000000006ca964	cbz	x26, 0x6ca98c
00000000006ca968	ldr	w8, [x26]
00000000006ca96c	cmp	w25, #0x7e
00000000006ca970	b.ne	0x6ca9d8
00000000006ca974	ldr	w9, [x19]
00000000006ca978	bic	w8, w9, w8
00000000006ca97c	b	0x6ca9e0
00000000006ca980	ldr	x0, [sp, #0x8]
00000000006ca984	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006ca988	cbnz	x26, 0x6ca968
00000000006ca98c	ldrb	w8, [x27, #0x17]
00000000006ca990	sxtb	w9, w8
00000000006ca994	ldr	x10, [x27, #0x8]
00000000006ca998	cmp	w9, #0x0
00000000006ca99c	csel	x8, x10, x8, lt
00000000006ca9a0	cbz	x8, 0x6ca9b4
00000000006ca9a4	mov	x0, x24
00000000006ca9a8	adrp	x1, 589 ; 0x917000
00000000006ca9ac	add	x1, x1, #0x859 ; literal pool for: ","
00000000006ca9b0	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000006ca9b4	ldrb	w8, [sp, #0x37]
00000000006ca9b8	sxtb	w9, w8
00000000006ca9bc	ldp	x10, x11, [sp, #0x20]
00000000006ca9c0	cmp	w9, #0x0
00000000006ca9c4	csel	x1, x10, x28, lt
00000000006ca9c8	csel	x2, x11, x8, lt
00000000006ca9cc	mov	x0, x24
00000000006ca9d0	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000006ca9d4	b	0x6ca900
00000000006ca9d8	ldr	w9, [x19]
00000000006ca9dc	orr	w8, w9, w8
00000000006ca9e0	str	w8, [x19]
00000000006ca9e4	b	0x6ca900
00000000006ca9e8	ldrsb	w8, [x27, #0x17]
00000000006ca9ec	tbnz	w8, #0x1f, 0x6ca9f8
00000000006ca9f0	and	x8, x8, #0xff
00000000006ca9f4	b	0x6ca9fc
00000000006ca9f8	ldr	x8, [x27, #0x8]
00000000006ca9fc	cmp	x8, #0x0
00000000006caa00	cset	w19, eq
00000000006caa04	ldrsb	w8, [sp, #0x37]
00000000006caa08	tbz	w8, #0x1f, 0x6caa14
00000000006caa0c	ldr	x0, [sp, #0x20]
00000000006caa10	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006caa14	add	x0, sp, #0x38
00000000006caa18	bl	__ZN2cs11csTokenizerD2Ev
00000000006caa1c	ldursb	w8, [x29, #-0x59]
00000000006caa20	tbz	w8, #0x1f, 0x6caa8c
00000000006caa24	ldur	x0, [x29, #-0x70]
00000000006caa28	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006caa2c	b	0x6caa8c
00000000006caa30	ldr	x10, [x23, #0x8]
00000000006caa34	add	x8, x23, #0x10
00000000006caa38	cmp	x10, x8
00000000006caa3c	b.eq	0x6caa88
00000000006caa40	mov	w9, #0x0
00000000006caa44	ldr	w11, [x10, #0x20]
00000000006caa48	orr	w9, w9, w11
00000000006caa4c	str	w9, [x19]
00000000006caa50	ldr	x12, [x10, #0x8]
00000000006caa54	cbz	x12, 0x6caa68
00000000006caa58	mov	x11, x12
00000000006caa5c	ldr	x12, [x12]
00000000006caa60	cbnz	x12, 0x6caa58
00000000006caa64	b	0x6caa7c
00000000006caa68	ldr	x11, [x10, #0x10]
00000000006caa6c	ldr	x12, [x11]
00000000006caa70	cmp	x12, x10
00000000006caa74	mov	x10, x11
00000000006caa78	b.ne	0x6caa68
00000000006caa7c	mov	x10, x11
00000000006caa80	cmp	x11, x8
00000000006caa84	b.ne	0x6caa44
00000000006caa88	mov	w19, #0x1
00000000006caa8c	mov	x0, x19
00000000006caa90	ldp	x29, x30, [sp, #0x180]
00000000006caa94	ldp	x20, x19, [sp, #0x170]
00000000006caa98	ldp	x22, x21, [sp, #0x160]
00000000006caa9c	ldp	x24, x23, [sp, #0x150]
00000000006caaa0	ldp	x26, x25, [sp, #0x140]
00000000006caaa4	ldp	x28, x27, [sp, #0x130]
00000000006caaa8	add	sp, sp, #0x190
00000000006caaac	ret
00000000006caab0	mov	x19, x0
00000000006caab4	b	0x6cab0c
00000000006caab8	mov	x19, x0
00000000006caabc	ldrsb	w8, [sp, #0x37]
00000000006caac0	tbz	w8, #0x1f, 0x6cab14
00000000006caac4	ldr	x0, [sp, #0x20]
00000000006caac8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006caacc	b	0x6cab14
00000000006caad0	mov	x19, x0
00000000006caad4	b	0x6cab14
00000000006caad8	b	0x6caaf8
00000000006caadc	mov	x19, x0
00000000006caae0	ldrsb	w8, [sp, #0x1f]
00000000006caae4	tbz	w8, #0x1f, 0x6caafc
00000000006caae8	ldr	x0, [sp, #0x8]
00000000006caaec	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006caaf0	b	0x6caafc
00000000006caaf4	b	0x6caaf8
00000000006caaf8	mov	x19, x0
00000000006caafc	ldrsb	w8, [sp, #0x37]
00000000006cab00	tbz	w8, #0x1f, 0x6cab0c
00000000006cab04	ldr	x0, [sp, #0x20]
00000000006cab08	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006cab0c	add	x0, sp, #0x38
00000000006cab10	bl	__ZN2cs11csTokenizerD2Ev
00000000006cab14	ldursb	w8, [x29, #-0x59]
00000000006cab18	tbz	w8, #0x1f, 0x6cab24
00000000006cab1c	ldur	x0, [x29, #-0x70]
00000000006cab20	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006cab24	mov	x0, x19
00000000006cab28	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cs::csPeriodicTableInitializer::InitializePeriodicTable(cs::csPeriodicTable&)`

- **符号原名**：`__ZN2cs26csPeriodicTableInitializer23InitializePeriodicTableERNS_15csPeriodicTableE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：184 行

```asm
000000000005620c	stp	x28, x27, [sp, #-0x60]!
0000000000056210	stp	x26, x25, [sp, #0x10]
0000000000056214	stp	x24, x23, [sp, #0x20]
0000000000056218	stp	x22, x21, [sp, #0x30]
000000000005621c	stp	x20, x19, [sp, #0x40]
0000000000056220	stp	x29, x30, [sp, #0x50]
0000000000056224	add	x29, sp, #0x50
0000000000056228	sub	sp, sp, #0x210
000000000005622c	mov	x19, x1
0000000000056230	add	x8, sp, #0xe0
0000000000056234	add	x24, x8, #0x18
0000000000056238	adrp	x25, 2442 ; 0x9e0000
000000000005623c	add	x25, x25, #0x760
0000000000056240	mov	w26, #0x76
0000000000056244	add	x1, x25, #0x60
0000000000056248	ldr	w3, [x25, #0x5c]
000000000005624c	stp	xzr, xzr, [x29, #-0x60]
0000000000056250	add	x2, x1, x3, lsl #2
0000000000056254	stur	xzr, [x29, #-0x68]
0000000000056258	sub	x0, x29, #0x68
000000000005625c	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE16__init_with_sizeB8ue170006IPKiS6_EEvT_T0_m
0000000000056260	ldr	w20, [x25]
0000000000056264	ldr	x1, [x25, #0x8]
0000000000056268	add	x0, sp, #0xc8
000000000005626c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000056270	ldr	x1, [x25, #0x10]
0000000000056274	add	x0, sp, #0xb0
0000000000056278	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000005627c	ldr	d0, [x25, #0x18]
0000000000056280	add	x0, sp, #0xa0
0000000000056284	bl	__ZN9csRealNumC1Ed
0000000000056288	ldr	d0, [x25, #0x20]
000000000005628c	add	x0, sp, #0x90
0000000000056290	bl	__ZN9csRealNumC1Ed
0000000000056294	ldr	d0, [x25, #0x28]
0000000000056298	add	x0, sp, #0x80
000000000005629c	bl	__ZN9csRealNumC1Ed
00000000000562a0	ldr	d0, [x25, #0x30]
00000000000562a4	add	x0, sp, #0x70
00000000000562a8	bl	__ZN9csRealNumC1Ed
00000000000562ac	ldr	d0, [x25, #0x38]
00000000000562b0	add	x0, sp, #0x60
00000000000562b4	bl	__ZN9csRealNumC1Ed
00000000000562b8	ldp	w21, w22, [x25, #0x40]
00000000000562bc	ldr	x23, [x25, #0x48]
00000000000562c0	ldr	d0, [x25, #0x50]
00000000000562c4	add	x0, sp, #0x50
00000000000562c8	bl	__ZN9csRealNumC1Ed
00000000000562cc	ldr	w8, [x25, #0x58]
00000000000562d0	ldp	d0, d1, [sp, #0xa0]
00000000000562d4	ldp	d2, d3, [sp, #0x90]
00000000000562d8	ldp	d4, d5, [sp, #0x80]
00000000000562dc	ldp	d6, d7, [sp, #0x70]
00000000000562e0	ldp	d16, d17, [sp, #0x60]
00000000000562e4	ldp	d18, d19, [sp, #0x50]
00000000000562e8	str	w8, [sp, #0x20]
00000000000562ec	add	x0, sp, #0xe0
00000000000562f0	add	x2, sp, #0xc8
00000000000562f4	stp	d18, d19, [sp, #0x10]
00000000000562f8	stp	d16, d17, [sp]
00000000000562fc	add	x3, sp, #0xb0
0000000000056300	sub	x4, x29, #0x68
0000000000056304	mov	x1, x20
0000000000056308	mov	x5, x21
000000000005630c	mov	x6, x22
0000000000056310	mov	x7, x23
0000000000056314	bl	__ZN2cs9csElementC1EiRKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEES9_RKNS1_6vectorIiNS5_IiEEEE9csRealNumSF_SF_SF_SF_iiPKcSF_i
0000000000056318	ldrsb	w8, [sp, #0xc7]
000000000005631c	tbz	w8, #0x1f, 0x56328
0000000000056320	ldr	x0, [sp, #0xb0]
0000000000056324	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000056328	ldrsb	w8, [sp, #0xdf]
000000000005632c	tbz	w8, #0x1f, 0x56338
0000000000056330	ldr	x0, [sp, #0xc8]
0000000000056334	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000056338	ldr	w1, [x25]
000000000005633c	add	x2, sp, #0xe0
0000000000056340	mov	x0, x19
0000000000056344	bl	__ZN2cs15csPeriodicTable10SetElementEiRKNS_9csElementE
0000000000056348	ldrsb	w8, [sp, #0x1f7]
000000000005634c	tbz	w8, #0x1f, 0x56358
0000000000056350	ldr	x0, [sp, #0x1e0]
0000000000056354	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000056358	ldrsb	w8, [sp, #0x1df]
000000000005635c	tbz	w8, #0x1f, 0x56368
0000000000056360	ldr	x0, [sp, #0x1c8]
0000000000056364	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000056368	ldrsb	w8, [sp, #0x167]
000000000005636c	tbz	w8, #0x1f, 0x56378
0000000000056370	ldr	x0, [sp, #0x150]
0000000000056374	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000056378	ldr	x0, [sp, #0x130]
000000000005637c	cbz	x0, 0x56388
0000000000056380	str	x0, [sp, #0x138]
0000000000056384	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000056388	ldrsb	w8, [sp, #0x12f]
000000000005638c	tbz	w8, #0x1f, 0x56398
0000000000056390	ldr	x0, [sp, #0x118]
0000000000056394	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000056398	str	x24, [sp, #0xc8]
000000000005639c	add	x0, sp, #0xc8
00000000000563a0	bl	__ZNSt3__16vectorIN2cs9csIsotopeENS_9allocatorIS2_EEE16__destroy_vectorclB8ue170006Ev
00000000000563a4	ldur	x0, [x29, #-0x68]
00000000000563a8	cbz	x0, 0x563b4
00000000000563ac	stur	x0, [x29, #-0x60]
00000000000563b0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000563b4	add	x25, x25, #0x70
00000000000563b8	subs	x26, x26, #0x1
00000000000563bc	b.ne	0x56244
00000000000563c0	mov	w21, #0xb7a
00000000000563c4	mov	w22, #0xaf8b
00000000000563c8	movk	w22, #0x8af8, lsl #16
00000000000563cc	mov	w23, #0x118
00000000000563d0	adrp	x24, 2384 ; 0x9a6000
00000000000563d4	add	x24, x24, #0x578
00000000000563d8	ldur	w8, [x24, #-0x10]
00000000000563dc	cmp	w8, #0x1
00000000000563e0	b.lt	0x56404
00000000000563e4	ldp	x10, x9, [x19, #0x8]
00000000000563e8	sub	x9, x9, x10
00000000000563ec	lsr	x9, x9, #3
00000000000563f0	mul	w9, w9, w22
00000000000563f4	cmp	w8, w9
00000000000563f8	madd	x8, x8, x23, x10
00000000000563fc	csel	x20, xzr, x8, ge
0000000000056400	b	0x56408
0000000000056404	mov	x20, #0x0
0000000000056408	ldur	d0, [x24, #-0x8]
000000000005640c	add	x0, sp, #0x40
0000000000056410	bl	__ZN9csRealNumC1Ed
0000000000056414	ldr	d0, [x24]
0000000000056418	add	x0, sp, #0x30
000000000005641c	bl	__ZN9csRealNumC1Ed
0000000000056420	ldr	x1, [x24, #0x8]
0000000000056424	ldp	d0, d1, [sp, #0x40]
0000000000056428	ldp	d2, d3, [sp, #0x30]
000000000005642c	add	x0, sp, #0xe0
0000000000056430	bl	__ZN2cs9csIsotopeC1E9csRealNumS1_PKc
0000000000056434	add	x1, sp, #0xe0
0000000000056438	mov	x0, x20
000000000005643c	bl	__ZN2cs9csElement10AddIsotopeERKNS_9csIsotopeE
0000000000056440	ldrsb	w8, [sp, #0x117]
0000000000056444	tbz	w8, #0x1f, 0x56450
0000000000056448	ldr	x0, [sp, #0x100]
000000000005644c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000056450	add	x24, x24, #0x20
0000000000056454	subs	x21, x21, #0x1
0000000000056458	b.ne	0x563d8
000000000005645c	add	sp, sp, #0x210
0000000000056460	ldp	x29, x30, [sp, #0x50]
0000000000056464	ldp	x20, x19, [sp, #0x40]
0000000000056468	ldp	x22, x21, [sp, #0x30]
000000000005646c	ldp	x24, x23, [sp, #0x20]
0000000000056470	ldp	x26, x25, [sp, #0x10]
0000000000056474	ldp	x28, x27, [sp], #0x60
0000000000056478	ret
000000000005647c	mov	x19, x0
0000000000056480	ldrsb	w8, [sp, #0x117]
0000000000056484	tbz	w8, #0x1f, 0x564e4
0000000000056488	ldr	x0, [sp, #0x100]
000000000005648c	b	0x564e0
0000000000056490	mov	x19, x0
0000000000056494	add	x0, sp, #0xe0
0000000000056498	bl	__ZN2cs9csElementD1Ev
000000000005649c	b	0x564d4
00000000000564a0	mov	x19, x0
00000000000564a4	b	0x564c4
00000000000564a8	mov	x19, x0
00000000000564ac	b	0x564d4
00000000000564b0	mov	x19, x0
00000000000564b4	ldrsb	w8, [sp, #0xc7]
00000000000564b8	tbz	w8, #0x1f, 0x564c4
00000000000564bc	ldr	x0, [sp, #0xb0]
00000000000564c0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000564c4	ldrsb	w8, [sp, #0xdf]
00000000000564c8	tbz	w8, #0x1f, 0x564d4
00000000000564cc	ldr	x0, [sp, #0xc8]
00000000000564d0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000564d4	ldur	x0, [x29, #-0x68]
00000000000564d8	cbz	x0, 0x564e4
00000000000564dc	stur	x0, [x29, #-0x60]
00000000000564e0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000564e4	mov	x0, x19
00000000000564e8	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cs::csPatternInput::ScanToBuffer(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::vector<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::allocator<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>>&, int) const`

- **符号原名**：`__ZNK2cs14csPatternInput12ScanToBufferERKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEERNS1_6vectorIS7_NS5_IS7_EEEEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：182 行

```asm
00000000006d27ac	sub	sp, sp, #0x90
00000000006d27b0	stp	x28, x27, [sp, #0x30]
00000000006d27b4	stp	x26, x25, [sp, #0x40]
00000000006d27b8	stp	x24, x23, [sp, #0x50]
00000000006d27bc	stp	x22, x21, [sp, #0x60]
00000000006d27c0	stp	x20, x19, [sp, #0x70]
00000000006d27c4	stp	x29, x30, [sp, #0x80]
00000000006d27c8	add	x29, sp, #0x80
00000000006d27cc	mov	x21, x3
00000000006d27d0	mov	x19, x2
00000000006d27d4	mov	x22, x1
00000000006d27d8	mov	x20, x0
00000000006d27dc	mov	x0, x2
00000000006d27e0	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE7__clearB8ue170006Ev
00000000006d27e4	ldr	w8, [x20, #0x5c]
00000000006d27e8	cmp	w8, #0x1
00000000006d27ec	b.lt	0x6d2a40
00000000006d27f0	mov	x27, #0x0
00000000006d27f4	ldrsb	w8, [x22, #0x17]
00000000006d27f8	ldr	x9, [x22]
00000000006d27fc	cmp	w8, #0x0
00000000006d2800	csel	x8, x9, x22, lt
00000000006d2804	add	x21, x8, w21, sxtw
00000000006d2808	add	x8, x19, #0x10
00000000006d280c	str	x8, [sp]
00000000006d2810	mov	w28, #0x18
00000000006d2814	mov	x23, #-0x5555555555555556
00000000006d2818	movk	x23, #0xaaab
00000000006d281c	ldr	x8, [x20, #0x28]
00000000006d2820	madd	x1, x27, x28, x8
00000000006d2824	ldrsb	w9, [x1, #0x17]
00000000006d2828	and	x8, x9, #0xff
00000000006d282c	tbnz	w9, #0x1f, 0x6d2838
00000000006d2830	mov	x24, x8
00000000006d2834	b	0x6d283c
00000000006d2838	ldr	w24, [x1, #0x8]
00000000006d283c	ldrb	w9, [x20, #0x60]
00000000006d2840	cbz	w9, 0x6d2878
00000000006d2844	ldrb	w10, [x21]
00000000006d2848	cmp	w10, #0x20
00000000006d284c	b.ne	0x6d2878
00000000006d2850	ldrb	w10, [x21, #0x1]!
00000000006d2854	cmp	w10, #0x20
00000000006d2858	b.eq	0x6d2850
00000000006d285c	mov	x11, x1
00000000006d2860	tbz	w8, #0x7, 0x6d2868
00000000006d2864	ldr	x11, [x1]
00000000006d2868	ldrb	w11, [x11]
00000000006d286c	cmp	w11, #0x20
00000000006d2870	b.ne	0x6d2848
00000000006d2874	sub	x21, x21, #0x1
00000000006d2878	cbz	w24, 0x6d2898
00000000006d287c	tbz	w8, #0x7, 0x6d2884
00000000006d2880	ldr	x1, [x1]
00000000006d2884	ldr	w2, [x20, #0x4]
00000000006d2888	mov	x0, x21
00000000006d288c	bl	__ZN2cs14str_startsWithEPKcS1_NS_11csMatchCaseE
00000000006d2890	cbz	w0, 0x6d2a44
00000000006d2894	ldrb	w9, [x20, #0x60]
00000000006d2898	cbz	w9, 0x6d28b8
00000000006d289c	sxtw	x8, w24
00000000006d28a0	add	x8, x21, x8
00000000006d28a4	sub	x21, x8, #0x1
00000000006d28a8	ldrb	w8, [x21, #0x1]!
00000000006d28ac	cmp	w8, #0x20
00000000006d28b0	b.eq	0x6d28a8
00000000006d28b4	b	0x6d28bc
00000000006d28b8	add	x21, x21, w24, sxtw
00000000006d28bc	ldp	x9, x8, [x19, #0x8]
00000000006d28c0	cmp	x9, x8
00000000006d28c4	mov	x11, #-0x5555555555555556
00000000006d28c8	movk	x11, #0xaaa, lsl #48
00000000006d28cc	b.hs	0x6d28e4
00000000006d28d0	stp	xzr, xzr, [x9, #0x8]
00000000006d28d4	str	xzr, [x9]
00000000006d28d8	add	x22, x9, #0x18
00000000006d28dc	str	x22, [x19, #0x8]
00000000006d28e0	b	0x6d2974
00000000006d28e4	ldr	x10, [x19]
00000000006d28e8	sub	x9, x9, x10
00000000006d28ec	asr	x9, x9, #3
00000000006d28f0	mul	x22, x9, x23
00000000006d28f4	add	x9, x22, #0x1
00000000006d28f8	cmp	x9, x11
00000000006d28fc	b.hi	0x6d2a68
00000000006d2900	sub	x8, x8, x10
00000000006d2904	asr	x8, x8, #3
00000000006d2908	mul	x8, x8, x23
00000000006d290c	lsl	x10, x8, #1
00000000006d2910	cmp	x10, x9
00000000006d2914	csel	x9, x10, x9, hi
00000000006d2918	mov	x10, #0x5555555555555555
00000000006d291c	movk	x10, #0x555, lsl #48
00000000006d2920	cmp	x8, x10
00000000006d2924	csel	x1, x9, x11, lo
00000000006d2928	ldr	x0, [sp]
00000000006d292c	str	x0, [sp, #0x28]
00000000006d2930	cbz	x1, 0x6d293c
00000000006d2934	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorINS_12basic_stringIcNS_11char_traitsIcEENS1_IcEEEEEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERSA_m
00000000006d2938	b	0x6d2940
00000000006d293c	mov	x0, #0x0
00000000006d2940	madd	x8, x22, x28, x0
00000000006d2944	stp	x0, x8, [sp, #0x8]
00000000006d2948	madd	x9, x1, x28, x0
00000000006d294c	str	x9, [sp, #0x20]
00000000006d2950	stp	xzr, xzr, [x8, #0x8]
00000000006d2954	str	xzr, [x8], #0x18
00000000006d2958	str	x8, [sp, #0x18]
00000000006d295c	add	x1, sp, #0x8
00000000006d2960	mov	x0, x19
00000000006d2964	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE26__swap_out_circular_bufferERNS_14__split_bufferIS6_RS7_EE
00000000006d2968	add	x0, sp, #0x8
00000000006d296c	bl	__ZNSt3__114__split_bufferINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEERNS4_IS6_EEED2Ev
00000000006d2970	ldr	x22, [x19, #0x8]
00000000006d2974	sub	x25, x22, #0x18
00000000006d2978	ldp	x8, x9, [x20, #0x28]
00000000006d297c	sub	x9, x9, x8
00000000006d2980	asr	x9, x9, #3
00000000006d2984	mul	x9, x9, x23
00000000006d2988	add	x24, x27, #0x1
00000000006d298c	cmp	x9, x24
00000000006d2990	b.ls	0x6d2a20
00000000006d2994	madd	x1, x24, x28, x8
00000000006d2998	ldrsb	w8, [x1, #0x17]
00000000006d299c	tbnz	w8, #0x1f, 0x6d29a8
00000000006d29a0	cbnz	w8, 0x6d29b4
00000000006d29a4	b	0x6d2a20
00000000006d29a8	ldr	x8, [x1, #0x8]
00000000006d29ac	cbz	x8, 0x6d2a20
00000000006d29b0	ldr	x1, [x1]
00000000006d29b4	ldp	w2, w3, [x20, #0x4]
00000000006d29b8	mov	x0, x21
00000000006d29bc	adrp	x4, 583 ; 0x919000
00000000006d29c0	add	x4, x4, #0x27f ; literal pool for: "_"
00000000006d29c4	bl	__ZN2cs14str_findStringEPKcS1_NS_11csMatchCaseENS_15csWholeWordOnlyES1_
00000000006d29c8	cmn	x0, #0x1
00000000006d29cc	b.eq	0x6d2a44
00000000006d29d0	mov	x26, x0
00000000006d29d4	add	x0, sp, #0x8
00000000006d29d8	mov	x1, x21
00000000006d29dc	mov	x2, x26
00000000006d29e0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006EPKcm
00000000006d29e4	ldursb	w8, [x22, #-0x1]
00000000006d29e8	tbz	w8, #0x1f, 0x6d29f4
00000000006d29ec	ldr	x0, [x25]
00000000006d29f0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006d29f4	ldur	q0, [sp, #0x8]
00000000006d29f8	ldr	x8, [sp, #0x18]
00000000006d29fc	str	x8, [x25, #0x10]
00000000006d2a00	str	q0, [x25]
00000000006d2a04	ldrb	w8, [x20, #0x60]
00000000006d2a08	cbz	w8, 0x6d2a18
00000000006d2a0c	mov	x0, x25
00000000006d2a10	mov	x1, #0x0
00000000006d2a14	bl	__ZN2cs13str_trimRightERNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEPKc
00000000006d2a18	add	x21, x21, x26
00000000006d2a1c	b	0x6d2a2c
00000000006d2a20	mov	x0, x25
00000000006d2a24	mov	x1, x21
00000000006d2a28	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
00000000006d2a2c	ldrsw	x8, [x20, #0x5c]
00000000006d2a30	mov	x27, x24
00000000006d2a34	cmp	x24, x8
00000000006d2a38	b.lt	0x6d281c
00000000006d2a3c	b	0x6d2a44
00000000006d2a40	mov	w27, #0x0
00000000006d2a44	mov	x0, x27
00000000006d2a48	ldp	x29, x30, [sp, #0x80]
00000000006d2a4c	ldp	x20, x19, [sp, #0x70]
00000000006d2a50	ldp	x22, x21, [sp, #0x60]
00000000006d2a54	ldp	x24, x23, [sp, #0x50]
00000000006d2a58	ldp	x26, x25, [sp, #0x40]
00000000006d2a5c	ldp	x28, x27, [sp, #0x30]
00000000006d2a60	add	sp, sp, #0x90
00000000006d2a64	ret
00000000006d2a68	mov	x0, x19
00000000006d2a6c	bl	__ZNKSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE20__throw_length_errorB8ue170006Ev
00000000006d2a70	mov	x19, x0
00000000006d2a74	add	x0, sp, #0x8
00000000006d2a78	bl	__ZNSt3__114__split_bufferINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEERNS4_IS6_EEED2Ev
00000000006d2a7c	mov	x0, x19
00000000006d2a80	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cs::csPeriodicTable::LookupElement(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const`

- **符号原名**：`__ZNK2cs15csPeriodicTable13LookupElementERKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：182 行

```asm
000000000075f224	sub	sp, sp, #0x80
000000000075f228	stp	x28, x27, [sp, #0x20]
000000000075f22c	stp	x26, x25, [sp, #0x30]
000000000075f230	stp	x24, x23, [sp, #0x40]
000000000075f234	stp	x22, x21, [sp, #0x50]
000000000075f238	stp	x20, x19, [sp, #0x60]
000000000075f23c	stp	x29, x30, [sp, #0x70]
000000000075f240	add	x29, sp, #0x70
000000000075f244	mov	x20, x1
000000000075f248	mov	x19, x0
000000000075f24c	add	x0, x0, #0x38
000000000075f250	bl	__ZNKSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEiEENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE4findIS7_EENS_21__tree_const_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEERKT_
000000000075f254	mov	x21, x0
000000000075f258	add	x8, x19, #0x40
000000000075f25c	cmp	x8, x0
000000000075f260	b.eq	0x75f29c
000000000075f264	ldr	w8, [x21, #0x38]
000000000075f268	cmp	w8, #0x1
000000000075f26c	b.lt	0x75f2f0
000000000075f270	ldp	x9, x10, [x19, #0x8]
000000000075f274	sub	x10, x10, x9
000000000075f278	lsr	x10, x10, #3
000000000075f27c	mov	w11, #0xaf8b
000000000075f280	movk	w11, #0x8af8, lsl #16
000000000075f284	mul	w10, w10, w11
000000000075f288	cmp	w8, w10
000000000075f28c	b.ge	0x75f4d4
000000000075f290	mov	w10, #0x118
000000000075f294	madd	x22, x8, x10, x9
000000000075f298	b	0x75f4d8
000000000075f29c	mov	x0, sp
000000000075f2a0	add	x4, sp, #0x18
000000000075f2a4	mov	x1, x20
000000000075f2a8	mov	x2, #0x0
000000000075f2ac	mov	w3, #0x1
000000000075f2b0	bl	0x888da0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2ERKS5_mmRKS4_
000000000075f2b4	ldr	x23, [x21]
000000000075f2b8	cbz	x23, 0x75f304
000000000075f2bc	add	x22, x19, #0x48
000000000075f2c0	mov	x24, x21
000000000075f2c4	add	x1, x23, #0x20
000000000075f2c8	mov	x2, sp
000000000075f2cc	mov	x0, x22
000000000075f2d0	bl	__ZNKSt3__14lessINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEEclB8ue170006ERKS6_S9_
000000000075f2d4	add	x8, x23, #0x8
000000000075f2d8	cmp	w0, #0x0
000000000075f2dc	csel	x8, x8, x23, ne
000000000075f2e0	csel	x24, x24, x23, ne
000000000075f2e4	ldr	x23, [x8]
000000000075f2e8	cbnz	x23, 0x75f2c4
000000000075f2ec	b	0x75f308
000000000075f2f0	mvn	w8, w8
000000000075f2f4	ldr	x9, [x19, #0x20]
000000000075f2f8	mov	w10, #0x118
000000000075f2fc	smaddl	x22, w8, w10, x9
000000000075f300	b	0x75f4d8
000000000075f304	mov	x24, x21
000000000075f308	ldrsb	w8, [sp, #0x17]
000000000075f30c	tbz	w8, #0x1f, 0x75f318
000000000075f310	ldr	x0, [sp]
000000000075f314	bl	0x889280 ; symbol stub for: __ZdlPv
000000000075f318	cmp	x24, x21
000000000075f31c	b.eq	0x75f4d4
000000000075f320	mov	x28, #0x0
000000000075f324	mov	x22, #0x0
000000000075f328	add	x26, x24, #0x20
000000000075f32c	ldrsb	w9, [x24, #0x37]
000000000075f330	mov	x8, x26
000000000075f334	tbz	w9, #0x1f, 0x75f33c
000000000075f338	ldr	x8, [x26]
000000000075f33c	ldrb	w10, [x8]
000000000075f340	ldrb	w8, [x20, #0x17]
000000000075f344	sxtb	w11, w8
000000000075f348	ldr	x12, [x20]
000000000075f34c	cmp	w11, #0x0
000000000075f350	csel	x11, x12, x20, lt
000000000075f354	ldrb	w11, [x11]
000000000075f358	cmp	w10, w11
000000000075f35c	b.ne	0x75f4d8
000000000075f360	and	x23, x9, #0xff
000000000075f364	tbz	w23, #0x7, 0x75f36c
000000000075f368	ldr	x23, [x24, #0x28]
000000000075f36c	cmp	x28, x23
000000000075f370	b.hs	0x75f498
000000000075f374	sxtb	w9, w8
000000000075f378	ldr	x10, [x20, #0x8]
000000000075f37c	cmp	w9, #0x0
000000000075f380	csel	x8, x10, x8, lt
000000000075f384	cmp	x8, x23
000000000075f388	b.lo	0x75f498
000000000075f38c	mov	x0, sp
000000000075f390	add	x4, sp, #0x18
000000000075f394	mov	x1, x20
000000000075f398	mov	x2, #0x0
000000000075f39c	mov	x3, x23
000000000075f3a0	bl	0x888da0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2ERKS5_mmRKS4_
000000000075f3a4	ldrb	w8, [x24, #0x37]
000000000075f3a8	sxtb	w9, w8
000000000075f3ac	ldr	x10, [x24, #0x28]
000000000075f3b0	cmp	w9, #0x0
000000000075f3b4	csel	x2, x10, x8, lt
000000000075f3b8	ldrb	w9, [sp, #0x17]
000000000075f3bc	sxtb	w27, w9
000000000075f3c0	ldr	x10, [sp, #0x8]
000000000075f3c4	cmp	w27, #0x0
000000000075f3c8	csel	x9, x10, x9, lt
000000000075f3cc	cmp	x2, x9
000000000075f3d0	b.ne	0x75f410
000000000075f3d4	ldr	x9, [sp]
000000000075f3d8	cmp	w27, #0x0
000000000075f3dc	mov	x10, sp
000000000075f3e0	csel	x1, x9, x10, lt
000000000075f3e4	tbnz	w8, #0x7, 0x75f41c
000000000075f3e8	cbz	x2, 0x75f438
000000000075f3ec	sub	x8, x8, #0x1
000000000075f3f0	ldrb	w9, [x26], #0x1
000000000075f3f4	ldrb	w10, [x1], #0x1
000000000075f3f8	cmp	w9, w10
000000000075f3fc	cset	w25, eq
000000000075f400	ccmp	x8, #0x0, #0x4, eq
000000000075f404	sub	x8, x8, #0x1
000000000075f408	b.ne	0x75f3f0
000000000075f40c	b	0x75f42c
000000000075f410	mov	w25, #0x0
000000000075f414	tbz	w27, #0x1f, 0x75f430
000000000075f418	b	0x75f440
000000000075f41c	ldr	x0, [x26]
000000000075f420	bl	0x88967c ; symbol stub for: _memcmp
000000000075f424	cmp	w0, #0x0
000000000075f428	cset	w25, eq
000000000075f42c	tbnz	w27, #0x1f, 0x75f440
000000000075f430	cbnz	w25, 0x75f44c
000000000075f434	b	0x75f498
000000000075f438	mov	w25, #0x1
000000000075f43c	tbz	w27, #0x1f, 0x75f430
000000000075f440	ldr	x0, [sp]
000000000075f444	bl	0x889280 ; symbol stub for: __ZdlPv
000000000075f448	cbz	w25, 0x75f498
000000000075f44c	ldr	w8, [x24, #0x38]
000000000075f450	cmp	w8, #0x1
000000000075f454	b.lt	0x75f484
000000000075f458	ldp	x10, x9, [x19, #0x8]
000000000075f45c	sub	x9, x9, x10
000000000075f460	lsr	x9, x9, #3
000000000075f464	mov	w11, #0xaf8b
000000000075f468	movk	w11, #0x8af8, lsl #16
000000000075f46c	mul	w9, w9, w11
000000000075f470	cmp	w8, w9
000000000075f474	mov	w9, #0x118
000000000075f478	madd	x8, x8, x9, x10
000000000075f47c	csel	x22, xzr, x8, ge
000000000075f480	b	0x75f494
000000000075f484	mvn	w8, w8
000000000075f488	ldr	x9, [x19, #0x20]
000000000075f48c	mov	w10, #0x118
000000000075f490	smaddl	x22, w8, w10, x9
000000000075f494	mov	x28, x23
000000000075f498	ldr	x9, [x24, #0x8]
000000000075f49c	cbz	x9, 0x75f4b0
000000000075f4a0	mov	x8, x9
000000000075f4a4	ldr	x9, [x9]
000000000075f4a8	cbnz	x9, 0x75f4a0
000000000075f4ac	b	0x75f4c4
000000000075f4b0	ldr	x8, [x24, #0x10]
000000000075f4b4	ldr	x9, [x8]
000000000075f4b8	cmp	x9, x24
000000000075f4bc	mov	x24, x8
000000000075f4c0	b.ne	0x75f4b0
000000000075f4c4	mov	x24, x8
000000000075f4c8	cmp	x8, x21
000000000075f4cc	b.ne	0x75f328
000000000075f4d0	b	0x75f4d8
000000000075f4d4	mov	x22, #0x0
000000000075f4d8	mov	x0, x22
000000000075f4dc	ldp	x29, x30, [sp, #0x70]
000000000075f4e0	ldp	x20, x19, [sp, #0x60]
000000000075f4e4	ldp	x22, x21, [sp, #0x50]
000000000075f4e8	ldp	x24, x23, [sp, #0x40]
000000000075f4ec	ldp	x26, x25, [sp, #0x30]
000000000075f4f0	ldp	x28, x27, [sp, #0x20]
000000000075f4f4	add	sp, sp, #0x80
000000000075f4f8	ret
```

