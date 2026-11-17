# 类反汇编规范：`cceMonomerTemplate`

- **所属子系统**：`02_chemical_model`
- **二进制来源**：`ChemDrawBase/CoreChemistry`
- **方法总数**：106

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `cceMonomerTemplate::~cceMonomerTemplate()` | 69 | Complex |
| `cceMonomerTemplate::cceMonomerTemplate()` | 82 | Complex |
| `cceMonomerTemplate::cceMonomerTemplate()` | 1 | Trivial/Inline |
| `cceMonomerTemplate::cceMonomerTemplate(cceMonomerTemplate const&)` | 355 | Complex |
| `cceMonomerTemplate::GetMoleculeForSearching(CDXDocument const*, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>*)` | 111 | Complex |
| `cceMonomerTemplate::GetStructure() const` | 15 | Medium |
| `cceMonomerTemplate::cceMonomerTemplate(cceMonomerTemplate const&)` | 1 | Trivial/Inline |
| `cceMonomerTemplate::GetNamespace() const` | 2 | Trivial/Inline |
| `cceMonomerTemplate::SetNamespace(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 2 | Trivial/Inline |
| `cceMonomerTemplate::GetId() const` | 2 | Trivial/Inline |
| `cceMonomerTemplate::SetId(unsigned int)` | 2 | Trivial/Inline |
| `cceMonomerTemplate::GetSymbol() const` | 2 | Trivial/Inline |
| `cceMonomerTemplate::SetSymbol(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 2 | Trivial/Inline |
| `cceMonomerTemplate::GetFullName() const` | 2 | Trivial/Inline |
| `cceMonomerTemplate::SetFullName(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 2 | Trivial/Inline |
| `cceMonomerTemplate::GetNaturalAnalog() const` | 2 | Trivial/Inline |
| `cceMonomerTemplate::SetNaturalAnalog(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 2 | Trivial/Inline |
| `cceMonomerTemplate::GetPolymerType() const` | 2 | Trivial/Inline |
| `cceMonomerTemplate::SetPolymerType(ccePolymerType)` | 29 | Medium |
| `cceMonomerTemplate::ResetMonomerTypeIfNeeded()` | 48 | Complex |
| `cceMonomerTemplate::ResetTopologyAndStereo()` | 11 | Medium |
| `cceMonomerTemplate::IsBlob() const` | 4 | Trivial/Inline |
| `cceMonomerTemplate::InitializeAsBlobTemplate()` | 105 | Complex |
| `cceMonomerTemplate::GetMonomerType() const` | 2 | Trivial/Inline |
| `cceMonomerTemplate::SetMonomerType(cceMonomerType)` | 2 | Trivial/Inline |
| `cceMonomerTemplate::GetAllowedMonomerTypes() const` | 36 | Complex |
| `cceMonomerTemplate::GetAttachmentPoints() const` | 2 | Trivial/Inline |
| `cceMonomerTemplate::SetTopologyType(TemplateTopologyType)` | 2 | Trivial/Inline |
| `cceMonomerTemplate::SetStereoType(TemplateStereoType)` | 2 | Trivial/Inline |
| `cceMonomerTemplate::GetVersion() const` | 2 | Trivial/Inline |
| `cceMonomerTemplate::SetVersion(unsigned int const&)` | 3 | Trivial/Inline |
| `cceMonomerTemplate::GetCreatedDate() const` | 79 | Complex |
| `cceMonomerTemplate::SetCreatedDate(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 2 | Trivial/Inline |
| `cceMonomerTemplate::GetAuthor() const` | 2 | Trivial/Inline |
| `cceMonomerTemplate::SetAuthor(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 2 | Trivial/Inline |
| `cceMonomerTemplate::GetCDXML() const` | 31 | Medium |
| `cceMonomerTemplate::UpdateCachedStructure() const` | 96 | Complex |
| `cceMonomerTemplate::GetCDXMLWithAttachmentPointsAsRGroups() const` | 27 | Medium |
| `cceMonomerTemplate::GetStructureWithAttachmentPointsAsRGroups() const` | 53 | Complex |
| `cceMonomerTemplate::SetCDXML(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 77 | Complex |
| `cceMonomerTemplate::ThrowIfBlob(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 26 | Medium |
| `cceMonomerTemplate::ThrowIfCollection(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 25 | Medium |
| `cceMonomerTemplate::UpdateAttachmentPoints()` | 399 | Complex |
| `cceMonomerTemplate::SetStructure(CDXDocument const&)` | 108 | Complex |
| `cceMonomerTemplate::GetTopologyType() const` | 16 | Medium |
| `cceMonomerTemplate::SetTopologyType(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 170 | Complex |
| `cceMonomerTemplate::GetStereoType() const` | 16 | Medium |
| `cceMonomerTemplate::SetStereoType(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 161 | Complex |
| `cceMonomerTemplate::GetFormula() const` | 45 | Complex |
| `cceMonomerTemplate::SetFormula(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 43 | Complex |
| `cceMonomerTemplate::GetTemplateAsTargetSubstructureScreen() const` | 63 | Complex |
| `cceMonomerTemplate::SetTemplateAsTargetSubstructureScreen(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 2 | Trivial/Inline |
| `cceMonomerTemplate::SetMolfile(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 77 | Complex |
| `cceMonomerTemplate::GetMolfile() const` | 58 | Complex |
| `cceMonomerTemplate::SetResolvedToSharedLibrary(bool)` | 2 | Trivial/Inline |
| `cceMonomerTemplate::IsResolvedToSharedLibrary() const` | 2 | Trivial/Inline |
| `cceMonomerTemplate::GetSMILES() const` | 180 | Complex |
| `cceMonomerTemplate::IsDeprecated() const` | 2 | Trivial/Inline |
| `cceMonomerTemplate::SetDeprecated(bool)` | 2 | Trivial/Inline |
| `cceMonomerTemplate::IsExpandable() const` | 9 | Medium |
| `cceMonomerTemplate::IsCollection() const` | 4 | Trivial/Inline |
| `cceMonomerTemplate::GetAttachmentPointLabels() const` | 46 | Complex |
| `cceMonomerTemplate::HasAttachmentPoint(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 12 | Medium |
| `cceMonomerTemplate::GetAttachmentPoint(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 54 | Complex |
| `cceMonomerTemplate::UpdateAttachmentPoint(cceMonomerTemplateAttachment const&)` | 142 | Complex |
| `cceMonomerTemplate::IsNaturalAnalogRibose() const` | 2 | Trivial/Inline |
| `cceMonomerTemplate::IsNaturalAnalogRibose(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 139 | Complex |
| `cceMonomerTemplate::IsNaturalAnalogPhosphate() const` | 2 | Trivial/Inline |
| `cceMonomerTemplate::IsNaturalAnalogPhosphate(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 48 | Complex |
| `cceMonomerTemplate::IsNaturalAnalogRiboseOrPhosphate() const` | 15 | Medium |
| `cceMonomerTemplate::IsNaturalAnalogBase(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 241 | Complex |
| `cceMonomerTemplate::GetStreamFormat() const` | 2 | Trivial/Inline |
| `cceMonomerTemplate::SerializeToRapidJsonObject(rapidjson::MemoryPoolAllocator<rapidjson::CrtAllocator>&) const` | 1048 | Complex |
| `cceMonomerTemplate::DeserializeFromRapidJsonObject(rapidjson::GenericValue<rapidjson::UTF8<char>, rapidjson::MemoryPoolAllocator<rapidjson::CrtAllocator>> const&)` | 1147 | Complex |
| `cceMonomerTemplate::CollectionMember::CollectionMember()` | 4 | Trivial/Inline |
| `cceMonomerTemplate::NormalizeCollection()` | 68 | Complex |
| `cceMonomerTemplate::DeserializeAttachmentsFromJSON(rapidjson::GenericValue<rapidjson::UTF8<char>, rapidjson::MemoryPoolAllocator<rapidjson::CrtAllocator>> const&)` | 110 | Complex |
| `cceMonomerTemplate::CreateTemplateFromCCMolecule(cceMonomerIdentifier const&, ccMolecule const&)` | 323 | Complex |
| `cceMonomerTemplate::GetDefaultCapGroupName(unsigned long) const` | 41 | Complex |
| `cceMonomerTemplate::Dump(unsigned long, std::__1::basic_ostream<char, std::__1::char_traits<char>>&, bool) const` | 298 | Complex |
| `cceMonomerTemplate::IsValid() const` | 33 | Complex |
| `cceMonomerTemplate::HasInlineGroup(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 116 | Complex |
| `cceMonomerTemplate::GenerateObjectsForDuplicateSearch(bool, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&, boost::shared_ptr<ccAbasQuery>&, std::__1::map<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, boost::shared_ptr<ccAbasQuery>, std::__1::less<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>, std::__1::allocator<std::__1::pair<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const, boost::shared_ptr<ccAbasQuery>>>>&) const` | 112 | Complex |
| `cceMonomerTemplate::GenerateFormulaAndAbasSearchObjects(boost::shared_ptr<CDXDocument const> const&, bool, bool, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&, boost::shared_ptr<ccAbasQuery>&)` | 78 | Complex |
| `cceMonomerTemplate::GenerateAbasSearchObjects(boost::shared_ptr<CDXDocument const> const&, bool, bool, boost::shared_ptr<ccAbasQuery>&)` | 63 | Complex |
| `cceMonomerTemplate::GenerateScreenAndAbasSearchObjects(boost::shared_ptr<CDXDocument const> const&, bool, bool, boost::shared_ptr<ccScreen const>&, boost::shared_ptr<ccAbasQuery>&)` | 80 | Complex |
| `cceMonomerTemplate::DoesTemplateHitQuery(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, boost::shared_ptr<ccAbasQuery>&)` | 76 | Complex |
| `cceMonomerTemplate::DoTemplateAttachmentsHitQuery(std::__1::map<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, boost::shared_ptr<ccAbasQuery>, std::__1::less<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>, std::__1::allocator<std::__1::pair<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const, boost::shared_ptr<ccAbasQuery>>>>&)` | 41 | Complex |
| `cceMonomerTemplate::SmilesToMonomerCDXML(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 83 | Complex |
| `cceMonomerTemplate::GetUniqueIdentifier() const` | 30 | Medium |
| `cceMonomerTemplate::CollectionsMatch(cceMonomerTemplate const&) const` | 32 | Medium |
| `cceMonomerTemplate::SetCollectionTypeAndMembers(cceMonomerTemplate::CollectionType, std::__1::vector<cceMonomerTemplate::CollectionMember, std::__1::allocator<cceMonomerTemplate::CollectionMember>> const&)` | 30 | Medium |
| `cceMonomerTemplate::CollectionMember::CollectionMember()` | 4 | Trivial/Inline |
| `cceMonomerTemplate::CollectionMember::CollectionMember(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, double)` | 23 | Medium |
| `cceMonomerTemplate::CollectionMember::CollectionMember(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, double)` | 23 | Medium |
| `cceMonomerTemplate::CollectionMember::operator<(cceMonomerTemplate::CollectionMember const&) const` | 62 | Complex |
| `cceMonomerTemplate::CollectionMember::operator==(cceMonomerTemplate::CollectionMember const&) const` | 44 | Complex |
| `cceMonomerTemplate::GetCanonicalSMILES() const` | 79 | Complex |
| `cceMonomerTemplate::GetCanonicalStructureIdentifier() const` | 96 | Complex |
| `cceMonomerTemplate::SubscribeToTemplateRemovedFromLibrary(std::__1::function<void ()> const&)` | 2 | Trivial/Inline |
| `cceMonomerTemplate::NotifyTemplateRemovedFromLibrary() const` | 2 | Trivial/Inline |
| `cceMonomerTemplate::CollectionMember* std::__1::__uninitialized_allocator_copy_impl[abi:ue170006]<std::__1::allocator<cceMonomerTemplate::CollectionMember>, cceMonomerTemplate::CollectionMember*, cceMonomerTemplate::CollectionMember*, cceMonomerTemplate::CollectionMember*>(std::__1::allocator<cceMonomerTemplate::CollectionMember>&, cceMonomerTemplate::CollectionMember*, cceMonomerTemplate::CollectionMember*, cceMonomerTemplate::CollectionMember*)` | 50 | Complex |
| `cceMonomerTemplate::~cceMonomerTemplate()` | 69 | Complex |
| `cceMonomerTemplate::CollectionMember* std::__1::__partition_with_equals_on_left[abi:ue170006]<std::__1::_ClassicAlgPolicy, cceMonomerTemplate::CollectionMember*, std::__1::__less<void, void>&>(cceMonomerTemplate::CollectionMember*, cceMonomerTemplate::CollectionMember*, std::__1::__less<void, void>&)` | 98 | Complex |
| `cceMonomerTemplate::CollectionMember* std::__1::__partial_sort_impl[abi:ue170006]<std::__1::_ClassicAlgPolicy, std::__1::__less<void, void>&, cceMonomerTemplate::CollectionMember*, cceMonomerTemplate::CollectionMember*>(cceMonomerTemplate::CollectionMember*, cceMonomerTemplate::CollectionMember*, cceMonomerTemplate::CollectionMember*, std::__1::__less<void, void>&)` | 77 | Complex |
| `cceMonomerTemplate::CollectionMember* std::__1::__floyd_sift_down[abi:ue170006]<std::__1::_ClassicAlgPolicy, std::__1::__less<void, void>&, cceMonomerTemplate::CollectionMember*>(cceMonomerTemplate::CollectionMember*, std::__1::__less<void, void>&, std::__1::iterator_traits<cceMonomerTemplate::CollectionMember*>::difference_type)` | 52 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `cceMonomerTemplate::DeserializeFromRapidJsonObject(rapidjson::GenericValue<rapidjson::UTF8<char>, rapidjson::MemoryPoolAllocator<rapidjson::CrtAllocator>> const&)`

- **符号原名**：`__ZN18cceMonomerTemplate30DeserializeFromRapidJsonObjectERKN9rapidjson12GenericValueINS0_4UTF8IcEENS0_19MemoryPoolAllocatorINS0_12CrtAllocatorEEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：1147 行

```asm
00000000002af0a0	sub	sp, sp, #0xc0
00000000002af0a4	stp	x28, x27, [sp, #0x60]
00000000002af0a8	stp	x26, x25, [sp, #0x70]
00000000002af0ac	stp	x24, x23, [sp, #0x80]
00000000002af0b0	stp	x22, x21, [sp, #0x90]
00000000002af0b4	stp	x20, x19, [sp, #0xa0]
00000000002af0b8	stp	x29, x30, [sp, #0xb0]
00000000002af0bc	add	x29, sp, #0xb0
00000000002af0c0	mov	x20, x1
00000000002af0c4	mov	x19, x0
00000000002af0c8	adrp	x8, 1781 ; 0x9a4000
00000000002af0cc	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000002af0d0	ldr	x8, [x8]
00000000002af0d4	str	x8, [sp, #0x58]
00000000002af0d8	str	wzr, [x0]
00000000002af0dc	adrp	x21, 1638 ; 0x915000
00000000002af0e0	add	x21, x21, #0x6d2 ; literal pool for: "id"
00000000002af0e4	mov	x0, x1
00000000002af0e8	mov	x1, x21
00000000002af0ec	bl	__ZNK9rapidjson12GenericValueINS_4UTF8IcEENS_19MemoryPoolAllocatorINS_12CrtAllocatorEEEE10FindMemberEPKc
00000000002af0f0	ldr	x8, [x20, #0x8]
00000000002af0f4	ldr	w9, [x20]
00000000002af0f8	mov	w10, #0x30
00000000002af0fc	madd	x8, x9, x10, x8
00000000002af100	cmp	x8, x0
00000000002af104	b.eq	0x2af1e4
00000000002af108	stp	x21, xzr, [sp, #0x28]
00000000002af10c	mov	w22, #0x405
00000000002af110	strh	w22, [sp, #0x36]
00000000002af114	str	xzr, [sp, #0x20]
00000000002af118	mov	w23, #0x2
00000000002af11c	str	w23, [sp, #0x20]
00000000002af120	add	x1, sp, #0x20
00000000002af124	mov	x0, x20
00000000002af128	bl	__ZN9rapidjson12GenericValueINS_4UTF8IcEENS_19MemoryPoolAllocatorINS_12CrtAllocatorEEEEixIS5_EERS6_RKNS0_IS2_T_EE
00000000002af12c	ldrh	w8, [x0, #0x16]
00000000002af130	tbz	w8, #0x5, 0x2af1e4
00000000002af134	stp	x21, xzr, [sp, #0x28]
00000000002af138	strh	w22, [sp, #0x36]
00000000002af13c	str	xzr, [sp, #0x20]
00000000002af140	str	w23, [sp, #0x20]
00000000002af144	add	x1, sp, #0x20
00000000002af148	mov	x0, x20
00000000002af14c	bl	__ZN9rapidjson12GenericValueINS_4UTF8IcEENS_19MemoryPoolAllocatorINS_12CrtAllocatorEEEEixIS5_EERS6_RKNS0_IS2_T_EE
00000000002af150	ldrh	w8, [x0, #0x16]
00000000002af154	tbnz	w8, #0x5, 0x2af1b8
00000000002af158	stp	x21, xzr, [sp, #0x28]
00000000002af15c	mov	w22, #0x405
00000000002af160	strh	w22, [sp, #0x36]
00000000002af164	str	xzr, [sp, #0x20]
00000000002af168	mov	w23, #0x2
00000000002af16c	str	w23, [sp, #0x20]
00000000002af170	add	x1, sp, #0x20
00000000002af174	mov	x0, x20
00000000002af178	bl	__ZN9rapidjson12GenericValueINS_4UTF8IcEENS_19MemoryPoolAllocatorINS_12CrtAllocatorEEEEixIS5_EERS6_RKNS0_IS2_T_EE
00000000002af17c	ldrh	w8, [x0, #0x16]
00000000002af180	tbz	w8, #0xa, 0x2af1e4
00000000002af184	stp	x21, xzr, [sp, #0x28]
00000000002af188	strh	w22, [sp, #0x36]
00000000002af18c	str	xzr, [sp, #0x20]
00000000002af190	str	w23, [sp, #0x20]
00000000002af194	add	x1, sp, #0x20
00000000002af198	mov	x0, x20
00000000002af19c	bl	__ZN9rapidjson12GenericValueINS_4UTF8IcEENS_19MemoryPoolAllocatorINS_12CrtAllocatorEEEEixIS5_EERS6_RKNS0_IS2_T_EE
00000000002af1a0	ldrh	w8, [x0, #0x16]
00000000002af1a4	ldr	x9, [x0, #0x8]
00000000002af1a8	tst	w8, #0x1000
00000000002af1ac	csel	x0, x9, x0, eq
00000000002af1b0	bl	0x88943c ; symbol stub for: _atoi
00000000002af1b4	b	0x2af1e0
00000000002af1b8	stp	x21, xzr, [sp, #0x28]
00000000002af1bc	mov	w8, #0x405
00000000002af1c0	strh	w8, [sp, #0x36]
00000000002af1c4	str	xzr, [sp, #0x20]
00000000002af1c8	mov	w8, #0x2
00000000002af1cc	str	w8, [sp, #0x20]
00000000002af1d0	add	x1, sp, #0x20
00000000002af1d4	mov	x0, x20
00000000002af1d8	bl	__ZN9rapidjson12GenericValueINS_4UTF8IcEENS_19MemoryPoolAllocatorINS_12CrtAllocatorEEEEixIS5_EERS6_RKNS0_IS2_T_EE
00000000002af1dc	ldr	w0, [x0]
00000000002af1e0	str	w0, [x19]
00000000002af1e4	ldrsb	w8, [x19, #0x6f]
00000000002af1e8	tbnz	w8, #0x1f, 0x2af1f8
00000000002af1ec	strb	wzr, [x19, #0x58]
00000000002af1f0	strb	wzr, [x19, #0x6f]
00000000002af1f4	b	0x2af204
00000000002af1f8	ldr	x8, [x19, #0x58]
00000000002af1fc	strb	wzr, [x8]
00000000002af200	str	xzr, [x19, #0x60]
00000000002af204	adrp	x21, 1642 ; 0x919000
00000000002af208	add	x21, x21, #0x10e ; literal pool for: "name"
00000000002af20c	mov	x0, x20
00000000002af210	mov	x1, x21
00000000002af214	bl	__ZNK9rapidjson12GenericValueINS_4UTF8IcEENS_19MemoryPoolAllocatorINS_12CrtAllocatorEEEE10FindMemberEPKc
00000000002af218	ldr	x8, [x20, #0x8]
00000000002af21c	ldr	w9, [x20]
00000000002af220	mov	w10, #0x30
00000000002af224	madd	x8, x9, x10, x8
00000000002af228	cmp	x8, x0
00000000002af22c	b.eq	0x2af294
00000000002af230	stp	x21, xzr, [sp, #0x28]
00000000002af234	mov	w23, #0x405
00000000002af238	strh	w23, [sp, #0x36]
00000000002af23c	str	xzr, [sp, #0x20]
00000000002af240	mov	w24, #0x4
00000000002af244	str	w24, [sp, #0x20]
00000000002af248	add	x1, sp, #0x20
00000000002af24c	mov	x0, x20
00000000002af250	bl	__ZN9rapidjson12GenericValueINS_4UTF8IcEENS_19MemoryPoolAllocatorINS_12CrtAllocatorEEEEixIS5_EERS6_RKNS0_IS2_T_EE
00000000002af254	ldrh	w8, [x0, #0x16]
00000000002af258	tbz	w8, #0xa, 0x2af294
00000000002af25c	add	x22, x19, #0x58
00000000002af260	stp	x21, xzr, [sp, #0x28]
00000000002af264	strh	w23, [sp, #0x36]
00000000002af268	str	xzr, [sp, #0x20]
00000000002af26c	str	w24, [sp, #0x20]
00000000002af270	add	x1, sp, #0x20
00000000002af274	mov	x0, x20
00000000002af278	bl	__ZN9rapidjson12GenericValueINS_4UTF8IcEENS_19MemoryPoolAllocatorINS_12CrtAllocatorEEEEixIS5_EERS6_RKNS0_IS2_T_EE
00000000002af27c	ldrh	w8, [x0, #0x16]
00000000002af280	ldr	x9, [x0, #0x8]
00000000002af284	tst	w8, #0x1000
00000000002af288	csel	x1, x9, x0, eq
00000000002af28c	mov	x0, x22
00000000002af290	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
00000000002af294	ldrsb	w8, [x19, #0x87]
00000000002af298	tbnz	w8, #0x1f, 0x2af2a8
00000000002af29c	strb	wzr, [x19, #0x70]
00000000002af2a0	strb	wzr, [x19, #0x87]
00000000002af2a4	b	0x2af2b4
00000000002af2a8	ldr	x8, [x19, #0x70]
00000000002af2ac	strb	wzr, [x8]
00000000002af2b0	str	xzr, [x19, #0x78]
00000000002af2b4	adrp	x21, 1649 ; 0x920000
00000000002af2b8	add	x21, x21, #0x711 ; literal pool for: "naturalAnalog"
00000000002af2bc	mov	x0, x20
00000000002af2c0	mov	x1, x21
00000000002af2c4	bl	__ZNK9rapidjson12GenericValueINS_4UTF8IcEENS_19MemoryPoolAllocatorINS_12CrtAllocatorEEEE10FindMemberEPKc
00000000002af2c8	ldr	x8, [x20, #0x8]
00000000002af2cc	ldr	w9, [x20]
00000000002af2d0	mov	w10, #0x30
00000000002af2d4	madd	x8, x9, x10, x8
00000000002af2d8	cmp	x8, x0
00000000002af2dc	b.eq	0x2af428
00000000002af2e0	stp	x21, xzr, [sp, #0x28]
00000000002af2e4	mov	w23, #0x405
00000000002af2e8	strh	w23, [sp, #0x36]
00000000002af2ec	str	xzr, [sp, #0x20]
00000000002af2f0	mov	w24, #0xd
00000000002af2f4	str	w24, [sp, #0x20]
00000000002af2f8	add	x1, sp, #0x20
00000000002af2fc	mov	x0, x20
00000000002af300	bl	__ZN9rapidjson12GenericValueINS_4UTF8IcEENS_19MemoryPoolAllocatorINS_12CrtAllocatorEEEEixIS5_EERS6_RKNS0_IS2_T_EE
00000000002af304	ldrh	w8, [x0, #0x16]
00000000002af308	tbz	w8, #0xa, 0x2af428
00000000002af30c	add	x22, x19, #0x70
00000000002af310	stp	x21, xzr, [sp, #0x28]
00000000002af314	strh	w23, [sp, #0x36]
00000000002af318	str	xzr, [sp, #0x20]
00000000002af31c	str	w24, [sp, #0x20]
00000000002af320	add	x1, sp, #0x20
00000000002af324	mov	x0, x20
00000000002af328	bl	__ZN9rapidjson12GenericValueINS_4UTF8IcEENS_19MemoryPoolAllocatorINS_12CrtAllocatorEEEEixIS5_EERS6_RKNS0_IS2_T_EE
00000000002af32c	ldrh	w8, [x0, #0x16]
00000000002af330	ldr	x9, [x0, #0x8]
00000000002af334	tst	w8, #0x1000
00000000002af338	csel	x1, x9, x0, eq
00000000002af33c	mov	x0, x22
00000000002af340	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
00000000002af344	add	x0, sp, #0x40
00000000002af348	bl	0x88913c ; symbol stub for: __ZNSt3__16localeC1Ev
00000000002af34c	add	x0, sp, #0x20
00000000002af350	add	x1, sp, #0x40
00000000002af354	bl	0x889130 ; symbol stub for: __ZNSt3__16localeC1ERKS0_
00000000002af358	ldrsb	w8, [x19, #0x87]
00000000002af35c	cmp	w8, #0x0
00000000002af360	ldp	x9, x10, [x19, #0x70]
00000000002af364	csel	x23, x9, x22, lt
00000000002af368	and	x8, x8, #0xff
00000000002af36c	csel	x24, x10, x8, lt
00000000002af370	cbz	x24, 0x2af3bc
00000000002af374	sub	x8, x24, #0x1
00000000002af378	mov	w9, #0x3
00000000002af37c	cmp	x8, #0x3
00000000002af380	csel	x8, x8, x9, lo
00000000002af384	add	x25, x8, #0x1
00000000002af388	adrp	x21, 1649 ; 0x920000
00000000002af38c	add	x21, x21, #0x508 ; literal pool for: "null"
00000000002af390	mov	x22, x23
00000000002af394	add	x0, sp, #0x20
00000000002af398	mov	x1, x22
00000000002af39c	mov	x2, x21
00000000002af3a0	bl	__ZNK5boost9algorithm9is_iequalclIccEEbRKT_RKT0_
00000000002af3a4	cbz	w0, 0x2af408
00000000002af3a8	add	x22, x22, #0x1
00000000002af3ac	add	x21, x21, #0x1
00000000002af3b0	subs	x25, x25, #0x1
00000000002af3b4	b.ne	0x2af394
00000000002af3b8	b	0x2af3c8
00000000002af3bc	adrp	x21, 1649 ; 0x920000
00000000002af3c0	add	x21, x21, #0x508 ; literal pool for: "null"
00000000002af3c4	mov	x22, x23
00000000002af3c8	adrp	x25, 1649 ; 0x920000
00000000002af3cc	add	x25, x25, #0x50c ; literal pool for: ""
00000000002af3d0	add	x0, sp, #0x20
00000000002af3d4	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
00000000002af3d8	add	x0, sp, #0x40
00000000002af3dc	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
00000000002af3e0	cmp	x21, x25
00000000002af3e4	b.ne	0x2af428
00000000002af3e8	add	x8, x23, x24
00000000002af3ec	cmp	x22, x8
00000000002af3f0	b.ne	0x2af428
00000000002af3f4	ldrsb	w8, [x19, #0x87]
00000000002af3f8	tbnz	w8, #0x1f, 0x2af41c
00000000002af3fc	strb	wzr, [x19, #0x70]
00000000002af400	strb	wzr, [x19, #0x87]
00000000002af404	b	0x2af428
00000000002af408	add	x0, sp, #0x20
00000000002af40c	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
00000000002af410	add	x0, sp, #0x40
00000000002af414	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
00000000002af418	b	0x2af428
00000000002af41c	ldr	x8, [x19, #0x70]
00000000002af420	strb	wzr, [x8]
00000000002af424	str	xzr, [x19, #0x78]
00000000002af428	mov	w22, #0x1
00000000002af42c	str	w22, [x19, #0x88]
00000000002af430	adrp	x21, 1649 ; 0x920000
00000000002af434	add	x21, x21, #0x71f ; literal pool for: "polymerType"
00000000002af438	mov	x0, x20
00000000002af43c	mov	x1, x21
00000000002af440	bl	__ZNK9rapidjson12GenericValueINS_4UTF8IcEENS_19MemoryPoolAllocatorINS_12CrtAllocatorEEEE10FindMemberEPKc
00000000002af444	ldr	x8, [x20, #0x8]
00000000002af448	ldr	w9, [x20]
00000000002af44c	mov	w10, #0x30
00000000002af450	madd	x8, x9, x10, x8
00000000002af454	cmp	x8, x0
00000000002af458	b.eq	0x2af4d8
00000000002af45c	stp	x21, xzr, [sp, #0x28]
00000000002af460	mov	w23, #0x405
00000000002af464	strh	w23, [sp, #0x36]
00000000002af468	str	xzr, [sp, #0x20]
00000000002af46c	mov	w24, #0xb
00000000002af470	str	w24, [sp, #0x20]
00000000002af474	add	x1, sp, #0x20
00000000002af478	mov	x0, x20
00000000002af47c	bl	__ZN9rapidjson12GenericValueINS_4UTF8IcEENS_19MemoryPoolAllocatorINS_12CrtAllocatorEEEEixIS5_EERS6_RKNS0_IS2_T_EE
00000000002af480	ldrh	w8, [x0, #0x16]
00000000002af484	tbz	w8, #0xa, 0x2af4d8
; ... (truncated 897 instructions)
```

### `cceMonomerTemplate::SerializeToRapidJsonObject(rapidjson::MemoryPoolAllocator<rapidjson::CrtAllocator>&) const`

- **符号原名**：`__ZNK18cceMonomerTemplate26SerializeToRapidJsonObjectERN9rapidjson19MemoryPoolAllocatorINS0_12CrtAllocatorEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：1048 行

```asm
00000000002adf98	sub	sp, sp, #0x180
00000000002adf9c	stp	x28, x27, [sp, #0x120]
00000000002adfa0	stp	x26, x25, [sp, #0x130]
00000000002adfa4	stp	x24, x23, [sp, #0x140]
00000000002adfa8	stp	x22, x21, [sp, #0x150]
00000000002adfac	stp	x20, x19, [sp, #0x160]
00000000002adfb0	stp	x29, x30, [sp, #0x170]
00000000002adfb4	add	x29, sp, #0x170
00000000002adfb8	mov	x20, x1
00000000002adfbc	mov	x21, x0
00000000002adfc0	mov	x27, x8
00000000002adfc4	adrp	x8, 1783 ; 0x9a4000
00000000002adfc8	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000002adfcc	ldr	x8, [x8]
00000000002adfd0	stur	x8, [x29, #-0x60]
00000000002adfd4	mov	w0, #0x18
00000000002adfd8	bl	0x889298 ; symbol stub for: __Znwm
00000000002adfdc	mov	x1, x0
00000000002adfe0	stp	xzr, xzr, [x0, #0x8]
00000000002adfe4	str	xzr, [x0]
00000000002adfe8	mov	w8, #0x3
00000000002adfec	strh	w8, [x0, #0x16]
00000000002adff0	mov	x0, x27
00000000002adff4	bl	__ZN5boost10shared_ptrIN9rapidjson12GenericValueINS1_4UTF8IcEENS1_19MemoryPoolAllocatorINS1_12CrtAllocatorEEEEEEC2IS8_EEPT_
00000000002adff8	ldr	x0, [x27]
00000000002adffc	ldr	w2, [x21]
00000000002ae000	str	xzr, [sp, #0x60]
00000000002ae004	mov	w8, #0x405
00000000002ae008	strh	w8, [sp, #0x66]
00000000002ae00c	adrp	x8, 1639 ; 0x915000
00000000002ae010	add	x8, x8, #0x6d2 ; literal pool for: "id"
00000000002ae014	stp	xzr, x8, [sp, #0x50]
00000000002ae018	mov	w8, #0x2
00000000002ae01c	str	w8, [sp, #0x50]
00000000002ae020	add	x1, sp, #0x50
00000000002ae024	mov	x3, x20
00000000002ae028	bl	__ZN9rapidjson12GenericValueINS_4UTF8IcEENS_19MemoryPoolAllocatorINS_12CrtAllocatorEEEE9AddMemberIyEENS_8internal9DisableIfINS8_15RemoveSfinaeTagIPFRNS8_9SfinaeTagENS8_6OrExprINS8_9IsPointerIT_EENS8_14IsGenericValueISF_EEEEEE4TypeERS6_E4TypeESO_SF_RS5_
00000000002ae02c	ldr	x22, [x27]
00000000002ae030	add	x23, x21, #0x58
00000000002ae034	ldrsb	w8, [x21, #0x6f]
00000000002ae038	tbz	w8, #0x1f, 0x2ae040
00000000002ae03c	ldr	x23, [x23]
00000000002ae040	mov	x0, x23
00000000002ae044	bl	0x889ba4 ; symbol stub for: _strlen
00000000002ae048	stp	x23, xzr, [x29, #-0x70]
00000000002ae04c	mov	w8, #0x405
00000000002ae050	sturh	w8, [x29, #-0x62]
00000000002ae054	stur	xzr, [x29, #-0x78]
00000000002ae058	stur	w0, [x29, #-0x78]
00000000002ae05c	str	xzr, [sp, #0x60]
00000000002ae060	strh	w8, [sp, #0x66]
00000000002ae064	adrp	x8, 1643 ; 0x919000
00000000002ae068	add	x8, x8, #0x10e ; literal pool for: "name"
00000000002ae06c	stp	xzr, x8, [sp, #0x50]
00000000002ae070	mov	w8, #0x4
00000000002ae074	str	w8, [sp, #0x50]
00000000002ae078	add	x1, sp, #0x50
00000000002ae07c	sub	x2, x29, #0x78
00000000002ae080	mov	x0, x22
00000000002ae084	mov	x3, x20
00000000002ae088	bl	__ZN9rapidjson12GenericValueINS_4UTF8IcEENS_19MemoryPoolAllocatorINS_12CrtAllocatorEEEE9AddMemberERS6_S7_RS5_
00000000002ae08c	ldr	x22, [x27]
00000000002ae090	add	x23, x21, #0x70
00000000002ae094	ldrsb	w8, [x21, #0x87]
00000000002ae098	tbz	w8, #0x1f, 0x2ae0a0
00000000002ae09c	ldr	x23, [x23]
00000000002ae0a0	mov	x0, x23
00000000002ae0a4	bl	0x889ba4 ; symbol stub for: _strlen
00000000002ae0a8	stp	x23, xzr, [x29, #-0x70]
00000000002ae0ac	mov	w8, #0x405
00000000002ae0b0	sturh	w8, [x29, #-0x62]
00000000002ae0b4	stur	xzr, [x29, #-0x78]
00000000002ae0b8	stur	w0, [x29, #-0x78]
00000000002ae0bc	str	xzr, [sp, #0x60]
00000000002ae0c0	strh	w8, [sp, #0x66]
00000000002ae0c4	adrp	x8, 1650 ; 0x920000
00000000002ae0c8	add	x8, x8, #0x711 ; literal pool for: "naturalAnalog"
00000000002ae0cc	stp	xzr, x8, [sp, #0x50]
00000000002ae0d0	mov	w8, #0xd
00000000002ae0d4	str	w8, [sp, #0x50]
00000000002ae0d8	add	x1, sp, #0x50
00000000002ae0dc	sub	x2, x29, #0x78
00000000002ae0e0	mov	x0, x22
00000000002ae0e4	mov	x3, x20
00000000002ae0e8	bl	__ZN9rapidjson12GenericValueINS_4UTF8IcEENS_19MemoryPoolAllocatorINS_12CrtAllocatorEEEE9AddMemberERS6_S7_RS5_
00000000002ae0ec	ldr	x23, [x27]
00000000002ae0f0	stp	xzr, xzr, [x29, #-0x78]
00000000002ae0f4	add	x22, x21, #0x88
00000000002ae0f8	stur	xzr, [x29, #-0x68]
00000000002ae0fc	add	x19, sp, #0x38
00000000002ae100	add	x8, sp, #0x38
00000000002ae104	mov	x0, x22
00000000002ae108	bl	__Z20GetPolymerTypeStringRK14ccePolymerType
00000000002ae10c	ldrsb	w8, [sp, #0x4f]
00000000002ae110	ldr	x9, [sp, #0x38]
00000000002ae114	cmp	w8, #0x0
00000000002ae118	csel	x24, x9, x19, lt
00000000002ae11c	mov	x0, x24
00000000002ae120	bl	0x889ba4 ; symbol stub for: _strlen
00000000002ae124	mov	x25, x0
00000000002ae128	cmp	w25, #0x15
00000000002ae12c	b.hi	0x2ae14c
00000000002ae130	mov	w8, #0x1c05
00000000002ae134	sturh	w8, [x29, #-0x62]
00000000002ae138	mov	w8, #0x15
00000000002ae13c	sub	w8, w8, w25
00000000002ae140	sturb	w8, [x29, #-0x63]
00000000002ae144	sub	x26, x29, #0x78
00000000002ae148	b	0x2ae16c
00000000002ae14c	mov	w8, #0xc05
00000000002ae150	sturh	w8, [x29, #-0x62]
00000000002ae154	stur	w25, [x29, #-0x78]
00000000002ae158	add	w1, w25, #0x1
00000000002ae15c	mov	x0, x20
00000000002ae160	bl	__ZN9rapidjson19MemoryPoolAllocatorINS_12CrtAllocatorEE6MallocEm
00000000002ae164	mov	x26, x0
00000000002ae168	stur	x0, [x29, #-0x70]
00000000002ae16c	and	x2, x25, #0xffffffff
00000000002ae170	mov	x0, x26
00000000002ae174	mov	x1, x24
00000000002ae178	bl	0x889688 ; symbol stub for: _memcpy
00000000002ae17c	strb	wzr, [x26, w25, uxtw]
00000000002ae180	str	xzr, [sp, #0x60]
00000000002ae184	mov	w8, #0x405
00000000002ae188	strh	w8, [sp, #0x66]
00000000002ae18c	adrp	x8, 1650 ; 0x920000
00000000002ae190	add	x8, x8, #0x71f ; literal pool for: "polymerType"
00000000002ae194	stp	xzr, x8, [sp, #0x50]
00000000002ae198	mov	w8, #0xb
00000000002ae19c	str	w8, [sp, #0x50]
00000000002ae1a0	add	x1, sp, #0x50
00000000002ae1a4	sub	x2, x29, #0x78
00000000002ae1a8	mov	x0, x23
00000000002ae1ac	mov	x3, x20
00000000002ae1b0	bl	__ZN9rapidjson12GenericValueINS_4UTF8IcEENS_19MemoryPoolAllocatorINS_12CrtAllocatorEEEE9AddMemberERS6_S7_RS5_
00000000002ae1b4	ldrsb	w8, [sp, #0x4f]
00000000002ae1b8	tbz	w8, #0x1f, 0x2ae1c4
00000000002ae1bc	ldr	x0, [sp, #0x38]
00000000002ae1c0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002ae1c4	ldr	x23, [x27]
00000000002ae1c8	stp	xzr, xzr, [x29, #-0x78]
00000000002ae1cc	stur	xzr, [x29, #-0x68]
00000000002ae1d0	ldr	w8, [x21, #0x8c]
00000000002ae1d4	adrp	x9, 1640 ; 0x916000
00000000002ae1d8	add	x9, x9, #0x1dc ; literal pool for: "Unspecified"
00000000002ae1dc	adrp	x10, 1650 ; 0x920000
00000000002ae1e0	add	x10, x10, #0x740 ; literal pool for: "Branch"
00000000002ae1e4	cmp	w8, #0x4
00000000002ae1e8	csel	x9, x10, x9, eq
00000000002ae1ec	adrp	x10, 1650 ; 0x920000
00000000002ae1f0	add	x10, x10, #0x737 ; literal pool for: "Backbone"
00000000002ae1f4	cmp	w8, #0x2
00000000002ae1f8	csel	x1, x10, x9, eq
00000000002ae1fc	add	x19, sp, #0x38
00000000002ae200	add	x0, sp, #0x38
00000000002ae204	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002ae208	ldrsb	w8, [sp, #0x4f]
00000000002ae20c	ldr	x9, [sp, #0x38]
00000000002ae210	cmp	w8, #0x0
00000000002ae214	csel	x24, x9, x19, lt
00000000002ae218	mov	x0, x24
00000000002ae21c	bl	0x889ba4 ; symbol stub for: _strlen
00000000002ae220	mov	x25, x0
00000000002ae224	cmp	w25, #0x15
00000000002ae228	b.hi	0x2ae248
00000000002ae22c	mov	w8, #0x1c05
00000000002ae230	sturh	w8, [x29, #-0x62]
00000000002ae234	mov	w8, #0x15
00000000002ae238	sub	w8, w8, w25
00000000002ae23c	sturb	w8, [x29, #-0x63]
00000000002ae240	sub	x26, x29, #0x78
00000000002ae244	b	0x2ae268
00000000002ae248	mov	w8, #0xc05
00000000002ae24c	sturh	w8, [x29, #-0x62]
00000000002ae250	stur	w25, [x29, #-0x78]
00000000002ae254	add	w1, w25, #0x1
00000000002ae258	mov	x0, x20
00000000002ae25c	bl	__ZN9rapidjson19MemoryPoolAllocatorINS_12CrtAllocatorEE6MallocEm
00000000002ae260	mov	x26, x0
00000000002ae264	stur	x0, [x29, #-0x70]
00000000002ae268	and	x2, x25, #0xffffffff
00000000002ae26c	mov	x0, x26
00000000002ae270	mov	x1, x24
00000000002ae274	bl	0x889688 ; symbol stub for: _memcpy
00000000002ae278	strb	wzr, [x26, w25, uxtw]
00000000002ae27c	str	xzr, [sp, #0x60]
00000000002ae280	mov	w8, #0x405
00000000002ae284	strh	w8, [sp, #0x66]
00000000002ae288	adrp	x8, 1650 ; 0x920000
00000000002ae28c	add	x8, x8, #0x72b ; literal pool for: "monomerType"
00000000002ae290	stp	xzr, x8, [sp, #0x50]
00000000002ae294	mov	w8, #0xb
00000000002ae298	str	w8, [sp, #0x50]
00000000002ae29c	add	x1, sp, #0x50
00000000002ae2a0	sub	x2, x29, #0x78
00000000002ae2a4	mov	x0, x23
00000000002ae2a8	mov	x3, x20
00000000002ae2ac	bl	__ZN9rapidjson12GenericValueINS_4UTF8IcEENS_19MemoryPoolAllocatorINS_12CrtAllocatorEEEE9AddMemberERS6_S7_RS5_
00000000002ae2b0	ldrsb	w8, [sp, #0x4f]
00000000002ae2b4	tbz	w8, #0x1f, 0x2ae2c0
00000000002ae2b8	ldr	x0, [sp, #0x38]
00000000002ae2bc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002ae2c0	ldr	x23, [x27]
00000000002ae2c4	mov	x0, x21
00000000002ae2c8	bl	__ZNK18cceMonomerTemplate14GetCreatedDateEv
00000000002ae2cc	ldrsb	w8, [x0, #0x17]
00000000002ae2d0	ldr	x9, [x0]
00000000002ae2d4	cmp	w8, #0x0
00000000002ae2d8	csel	x24, x9, x0, lt
00000000002ae2dc	mov	x0, x24
00000000002ae2e0	bl	0x889ba4 ; symbol stub for: _strlen
00000000002ae2e4	stp	x24, xzr, [x29, #-0x70]
00000000002ae2e8	mov	w8, #0x405
00000000002ae2ec	sturh	w8, [x29, #-0x62]
00000000002ae2f0	stur	xzr, [x29, #-0x78]
00000000002ae2f4	stur	w0, [x29, #-0x78]
00000000002ae2f8	str	xzr, [sp, #0x60]
00000000002ae2fc	strh	w8, [sp, #0x66]
00000000002ae300	adrp	x8, 1650 ; 0x920000
00000000002ae304	add	x8, x8, #0x747 ; literal pool for: "createDate"
00000000002ae308	stp	xzr, x8, [sp, #0x50]
00000000002ae30c	mov	w8, #0xa
00000000002ae310	str	w8, [sp, #0x50]
00000000002ae314	add	x1, sp, #0x50
00000000002ae318	sub	x2, x29, #0x78
00000000002ae31c	mov	x0, x23
00000000002ae320	mov	x3, x20
00000000002ae324	bl	__ZN9rapidjson12GenericValueINS_4UTF8IcEENS_19MemoryPoolAllocatorINS_12CrtAllocatorEEEE9AddMemberERS6_S7_RS5_
00000000002ae328	ldr	x23, [x27]
00000000002ae32c	mov	x0, x21
00000000002ae330	bl	__ZNK18cceMonomerTemplate10GetMolfileEv
00000000002ae334	ldrsb	w8, [x0, #0x17]
00000000002ae338	ldr	x9, [x0]
00000000002ae33c	cmp	w8, #0x0
00000000002ae340	csel	x24, x9, x0, lt
00000000002ae344	mov	x0, x24
00000000002ae348	bl	0x889ba4 ; symbol stub for: _strlen
00000000002ae34c	stp	x24, xzr, [x29, #-0x70]
00000000002ae350	mov	w8, #0x405
00000000002ae354	sturh	w8, [x29, #-0x62]
00000000002ae358	stur	xzr, [x29, #-0x78]
00000000002ae35c	stur	w0, [x29, #-0x78]
00000000002ae360	str	xzr, [sp, #0x60]
00000000002ae364	strh	w8, [sp, #0x66]
00000000002ae368	adrp	x8, 1650 ; 0x920000
00000000002ae36c	add	x8, x8, #0x752 ; literal pool for: "molfile"
00000000002ae370	stp	xzr, x8, [sp, #0x50]
00000000002ae374	mov	w8, #0x7
00000000002ae378	str	w8, [sp, #0x50]
00000000002ae37c	add	x1, sp, #0x50
; ... (truncated 798 instructions)
```

### `cceMonomerTemplate::UpdateAttachmentPoints()`

- **符号原名**：`__ZN18cceMonomerTemplate22UpdateAttachmentPointsEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：399 行

```asm
00000000002abe58	sub	sp, sp, #0x1f0
00000000002abe5c	stp	x28, x27, [sp, #0x190]
00000000002abe60	stp	x26, x25, [sp, #0x1a0]
00000000002abe64	stp	x24, x23, [sp, #0x1b0]
00000000002abe68	stp	x22, x21, [sp, #0x1c0]
00000000002abe6c	stp	x20, x19, [sp, #0x1d0]
00000000002abe70	stp	x29, x30, [sp, #0x1e0]
00000000002abe74	add	x29, sp, #0x1e0
00000000002abe78	mov	x19, x0
00000000002abe7c	bl	__ZNK18cceMonomerTemplate21UpdateCachedStructureEv
00000000002abe80	add	x8, sp, #0x50
00000000002abe84	add	x20, x8, #0x8
00000000002abe88	ldp	x0, x8, [x19, #0x138]
00000000002abe8c	stp	x0, x8, [sp, #0x50]
00000000002abe90	cbz	x8, 0x2abea0
00000000002abe94	add	x8, x8, #0x8
00000000002abe98	mov	w9, #0x1
00000000002abe9c	ldadd	w9, w8, [x8]
00000000002abea0	sub	x8, x29, #0xb0
00000000002abea4	stp	xzr, xzr, [x29, #-0xa8]
00000000002abea8	add	x26, x8, #0x8
00000000002abeac	stur	x26, [x29, #-0xb0]
00000000002abeb0	add	x8, sp, #0x90
00000000002abeb4	bl	__Z19GetConnectionPointsPK11CDXDocument
00000000002abeb8	ldp	x21, x23, [sp, #0x90]
00000000002abebc	cmp	x21, x23
00000000002abec0	b.eq	0x2abf60
00000000002abec4	adrp	x22, 1642 ; 0x915000
00000000002abec8	add	x22, x22, #0x3cf ; literal pool for: "R"
00000000002abecc	ldr	x8, [x21]
00000000002abed0	ldr	w9, [x8, #0x13c]
00000000002abed4	cmp	w9, #0xc
00000000002abed8	b.ne	0x2abf50
00000000002abedc	ldrb	w0, [x8, #0x16c]
00000000002abee0	sub	w8, w0, #0x1
00000000002abee4	cmp	w8, #0x8
00000000002abee8	b.hi	0x2abf50
00000000002abeec	sub	x8, x29, #0x98
00000000002abef0	mov	x1, #0x0
00000000002abef4	bl	__ZN2cs8NumToStrEiPKc
00000000002abef8	sub	x0, x29, #0x98
00000000002abefc	mov	x1, #0x0
00000000002abf00	mov	x2, x22
00000000002abf04	bl	0x888d28 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6insertEmPKc
00000000002abf08	ldr	q0, [x0]
00000000002abf0c	ldr	x8, [x0, #0x10]
00000000002abf10	stur	x8, [x29, #-0x70]
00000000002abf14	stur	q0, [x29, #-0x80]
00000000002abf18	stp	xzr, xzr, [x0, #0x8]
00000000002abf1c	str	xzr, [x0]
00000000002abf20	ldursb	w8, [x29, #-0x81]
00000000002abf24	tbz	w8, #0x1f, 0x2abf30
00000000002abf28	ldur	x0, [x29, #-0x98]
00000000002abf2c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002abf30	sub	x0, x29, #0xb0
00000000002abf34	sub	x1, x29, #0x80
00000000002abf38	sub	x2, x29, #0x80
00000000002abf3c	bl	__ZNSt3__16__treeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_4lessIS6_EENS4_IS6_EEE25__emplace_unique_key_argsIS6_JRKS6_EEENS_4pairINS_15__tree_iteratorIS6_PNS_11__tree_nodeIS6_PvEElEEbEERKT_DpOT0_
00000000002abf40	ldursb	w8, [x29, #-0x69]
00000000002abf44	tbz	w8, #0x1f, 0x2abf50
00000000002abf48	ldur	x0, [x29, #-0x80]
00000000002abf4c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002abf50	add	x21, x21, #0x8
00000000002abf54	cmp	x21, x23
00000000002abf58	b.ne	0x2abecc
00000000002abf5c	ldr	x21, [sp, #0x90]
00000000002abf60	cbz	x21, 0x2abf70
00000000002abf64	str	x21, [sp, #0x98]
00000000002abf68	mov	x0, x21
00000000002abf6c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002abf70	mov	x0, x20
00000000002abf74	bl	__ZN5boost6detail12shared_countD2Ev
00000000002abf78	add	x20, x19, #0xc0
00000000002abf7c	sub	x0, x29, #0x80
00000000002abf80	mov	x1, x20
00000000002abf84	bl	__ZNSt3__13mapINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE28cceMonomerTemplateAttachment22cceRGroupNumStringLessNS4_INS_4pairIKS6_S7_EEEEEC2B8ue170006ERKSD_
00000000002abf88	mov	x21, x19
00000000002abf8c	ldr	x1, [x21, #0xc8]!
00000000002abf90	mov	x0, x20
00000000002abf94	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE28cceMonomerTemplateAttachmentEENS_19__map_value_compareIS7_S9_22cceRGroupNumStringLessLb1EEENS5_IS9_EEE7destroyEPNS_11__tree_nodeIS9_PvEE
00000000002abf98	stp	x21, xzr, [x21, #-0x8]
00000000002abf9c	str	xzr, [x21, #0x8]
00000000002abfa0	ldur	x28, [x29, #-0xb0]
00000000002abfa4	cmp	x28, x26
00000000002abfa8	b.eq	0x2ac34c
00000000002abfac	sub	x8, x29, #0x80
00000000002abfb0	add	x27, x8, #0x8
00000000002abfb4	add	x8, sp, #0x90
00000000002abfb8	add	x21, x8, #0x8
00000000002abfbc	add	x10, x8, #0x50
00000000002abfc0	add	x25, x8, #0x20
00000000002abfc4	add	x22, x8, #0x38
00000000002abfc8	add	x9, x8, #0x68
00000000002abfcc	stp	x9, x10, [sp, #0x28]
00000000002abfd0	add	x10, x8, #0x78
00000000002abfd4	add	x9, x8, #0x90
00000000002abfd8	stp	x9, x10, [sp, #0x18]
00000000002abfdc	add	x8, x8, #0x98
00000000002abfe0	stp	x20, x8, [sp, #0x8]
00000000002abfe4	add	x23, x28, #0x20
00000000002abfe8	sub	x0, x29, #0x80
00000000002abfec	mov	x1, x23
00000000002abff0	bl	__ZNKSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE28cceMonomerTemplateAttachmentEENS_19__map_value_compareIS7_S9_22cceRGroupNumStringLessLb1EEENS5_IS9_EEE4findIS7_EENS_21__tree_const_iteratorIS9_PNS_11__tree_nodeIS9_PvEElEERKT_
00000000002abff4	mov	x24, x0
00000000002abff8	cmp	x27, x0
00000000002abffc	b.eq	0x2ac080
00000000002ac000	str	x23, [sp, #0x90]
00000000002ac004	add	x3, sp, #0x90
00000000002ac008	sub	x4, x29, #0x98
00000000002ac00c	mov	x0, x20
00000000002ac010	mov	x1, x23
00000000002ac014	adrp	x2, 1784 ; 0x9a4000
00000000002ac018	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000002ac01c	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE28cceMonomerTemplateAttachmentEENS_19__map_value_compareIS7_S9_22cceRGroupNumStringLessLb1EEENS5_IS9_EEE25__emplace_unique_key_argsIS7_JRKNS_21piecewise_construct_tENS_5tupleIJRKS7_EEENSJ_IJEEEEEENS_4pairINS_15__tree_iteratorIS9_PNS_11__tree_nodeIS9_PvEElEEbEERKT_DpOT0_
00000000002ac020	mov	x23, x0
00000000002ac024	ldr	x8, [x24, #0x38]
00000000002ac028	str	x8, [x0, #0x38]
00000000002ac02c	add	x0, x0, #0x40
00000000002ac030	add	x1, x24, #0x40
00000000002ac034	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000002ac038	add	x0, x23, #0x58
00000000002ac03c	add	x1, x24, #0x58
00000000002ac040	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000002ac044	add	x0, x23, #0x70
00000000002ac048	add	x1, x24, #0x70
00000000002ac04c	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000002ac050	add	x0, x23, #0x88
00000000002ac054	add	x1, x24, #0x88
00000000002ac058	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000002ac05c	ldr	q0, [x24, #0xa0]
00000000002ac060	str	q0, [x23, #0xa0]
00000000002ac064	add	x0, x23, #0xb0
00000000002ac068	add	x1, x24, #0xb0
00000000002ac06c	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000002ac070	add	x0, x23, #0xc8
00000000002ac074	add	x1, x24, #0xc8
00000000002ac078	bl	__ZN5boost10shared_ptrIK11CDXDocumentEaSERKS3_
00000000002ac07c	b	0x2ac314
00000000002ac080	add	x0, sp, #0x90
00000000002ac084	bl	__ZN28cceMonomerTemplateAttachmentC1Ev
00000000002ac088	add	x0, sp, #0x90
00000000002ac08c	mov	x1, x19
00000000002ac090	bl	__ZN28cceMonomerTemplateAttachment16SetSourceMonomerERK18cceMonomerTemplate
00000000002ac094	mov	x0, x21
00000000002ac098	mov	x1, x23
00000000002ac09c	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000002ac0a0	ldrsb	w8, [x28, #0x37]
00000000002ac0a4	tbnz	w8, #0x1f, 0x2ac0bc
00000000002ac0a8	ldr	q0, [x23]
00000000002ac0ac	str	q0, [sp, #0x70]
00000000002ac0b0	ldr	x8, [x23, #0x10]
00000000002ac0b4	str	x8, [sp, #0x80]
00000000002ac0b8	b	0x2ac0c8
00000000002ac0bc	ldp	x1, x2, [x28, #0x20]
00000000002ac0c0	add	x0, sp, #0x70
00000000002ac0c4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000002ac0c8	add	x0, sp, #0x70
00000000002ac0cc	bl	__Z24GetRGroupNumberFromLabelNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE
00000000002ac0d0	mov	x24, x0
00000000002ac0d4	ldrsb	w8, [sp, #0x87]
00000000002ac0d8	tbz	w8, #0x1f, 0x2ac0e4
00000000002ac0dc	ldr	x0, [sp, #0x70]
00000000002ac0e0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002ac0e4	sxtw	x1, w24
00000000002ac0e8	sub	x8, x29, #0x98
00000000002ac0ec	mov	x0, x19
00000000002ac0f0	bl	__ZNK18cceMonomerTemplate22GetDefaultCapGroupNameEm
00000000002ac0f4	add	x0, sp, #0x90
00000000002ac0f8	sub	x1, x29, #0x98
00000000002ac0fc	bl	__ZN28cceMonomerTemplateAttachment15SetCapGroupNameERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000002ac100	ldrsb	w9, [x28, #0x37]
00000000002ac104	and	x8, x9, #0xff
00000000002ac108	tbnz	w9, #0x1f, 0x2ac118
00000000002ac10c	mov	x9, x8
00000000002ac110	cbnz	x9, 0x2ac120
00000000002ac114	b	0x2ac230
00000000002ac118	ldr	x9, [x28, #0x28]
00000000002ac11c	cbz	x9, 0x2ac230
00000000002ac120	ldurb	w9, [x29, #-0x81]
00000000002ac124	sxtb	w10, w9
00000000002ac128	ldur	x11, [x29, #-0x90]
00000000002ac12c	cmp	w10, #0x0
00000000002ac130	csel	x9, x11, x9, lt
00000000002ac134	cbz	x9, 0x2ac230
00000000002ac138	mov	x20, x27
00000000002ac13c	mov	x27, x26
00000000002ac140	mov	x26, x21
00000000002ac144	mov	x21, x19
00000000002ac148	mov	x19, x22
00000000002ac14c	mov	x22, x25
00000000002ac150	sxtb	w9, w8
00000000002ac154	ldr	x10, [x28, #0x28]
00000000002ac158	cmp	w9, #0x0
00000000002ac15c	csel	x24, x10, x8, lt
00000000002ac160	add	x1, x24, #0x1
00000000002ac164	add	x0, sp, #0x38
00000000002ac168	sub	x2, x29, #0x60
00000000002ac16c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ENS_24__uninitialized_size_tagEmRKS4_
00000000002ac170	ldrsb	w8, [sp, #0x4f]
00000000002ac174	ldr	x9, [sp, #0x38]
00000000002ac178	cmp	w8, #0x0
00000000002ac17c	add	x8, sp, #0x38
00000000002ac180	csel	x25, x9, x8, lt
00000000002ac184	cbz	x24, 0x2ac1a4
00000000002ac188	ldrsb	w8, [x28, #0x37]
00000000002ac18c	ldr	x9, [x28, #0x20]
00000000002ac190	cmp	w8, #0x0
00000000002ac194	csel	x1, x9, x23, lt
00000000002ac198	mov	x0, x25
00000000002ac19c	mov	x2, x24
00000000002ac1a0	bl	0x889694 ; symbol stub for: _memmove
00000000002ac1a4	mov	w8, #0x2d
00000000002ac1a8	strh	w8, [x25, x24]
00000000002ac1ac	ldurb	w8, [x29, #-0x81]
00000000002ac1b0	sxtb	w9, w8
00000000002ac1b4	ldp	x10, x11, [x29, #-0x98]
00000000002ac1b8	cmp	w9, #0x0
00000000002ac1bc	sub	x9, x29, #0x98
00000000002ac1c0	csel	x1, x10, x9, lt
00000000002ac1c4	csel	x2, x11, x8, lt
00000000002ac1c8	add	x0, sp, #0x38
00000000002ac1cc	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000002ac1d0	ldr	q0, [x0]
00000000002ac1d4	ldr	x8, [x0, #0x10]
00000000002ac1d8	str	x8, [sp, #0x60]
00000000002ac1dc	str	q0, [sp, #0x50]
00000000002ac1e0	stp	xzr, xzr, [x0, #0x8]
00000000002ac1e4	str	xzr, [x0]
00000000002ac1e8	add	x1, sp, #0x50
00000000002ac1ec	ldr	x0, [sp, #0x30]
00000000002ac1f0	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000002ac1f4	mov	x25, x22
00000000002ac1f8	ldrsb	w8, [sp, #0x67]
00000000002ac1fc	mov	x22, x19
00000000002ac200	tbz	w8, #0x1f, 0x2ac20c
00000000002ac204	ldr	x0, [sp, #0x50]
00000000002ac208	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002ac20c	ldrsb	w8, [sp, #0x4f]
00000000002ac210	mov	x19, x21
00000000002ac214	tbz	w8, #0x1f, 0x2ac220
00000000002ac218	ldr	x0, [sp, #0x38]
00000000002ac21c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002ac220	mov	x21, x26
00000000002ac224	mov	x26, x27
00000000002ac228	mov	x27, x20
00000000002ac22c	ldr	x20, [sp, #0x8]
00000000002ac230	str	x23, [sp, #0x50]
00000000002ac234	add	x3, sp, #0x50
00000000002ac238	add	x4, sp, #0x38
00000000002ac23c	mov	x0, x20
; ... (truncated 149 instructions)
```

### `cceMonomerTemplate::cceMonomerTemplate(cceMonomerTemplate const&)`

- **符号原名**：`__ZN18cceMonomerTemplateC2ERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：355 行

```asm
00000000002aaa20	sub	sp, sp, #0xb0
00000000002aaa24	stp	x28, x27, [sp, #0x50]
00000000002aaa28	stp	x26, x25, [sp, #0x60]
00000000002aaa2c	stp	x24, x23, [sp, #0x70]
00000000002aaa30	stp	x22, x21, [sp, #0x80]
00000000002aaa34	stp	x20, x19, [sp, #0x90]
00000000002aaa38	stp	x29, x30, [sp, #0xa0]
00000000002aaa3c	add	x29, sp, #0xa0
00000000002aaa40	mov	x27, x1
00000000002aaa44	mov	x19, x0
00000000002aaa48	ldr	w8, [x1]
00000000002aaa4c	mov	x20, x0
00000000002aaa50	str	w8, [x20], #0x8
00000000002aaa54	ldrsb	w8, [x1, #0x1f]
00000000002aaa58	tbnz	w8, #0x1f, 0x2aaa74
00000000002aaa5c	add	x8, x27, #0x8
00000000002aaa60	ldr	q0, [x8]
00000000002aaa64	ldr	x8, [x8, #0x10]
00000000002aaa68	str	x8, [x20, #0x10]
00000000002aaa6c	str	q0, [x20]
00000000002aaa70	b	0x2aaa80
00000000002aaa74	ldp	x1, x2, [x27, #0x8]
00000000002aaa78	mov	x0, x20
00000000002aaa7c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000002aaa80	ldr	w8, [x27, #0x20]
00000000002aaa84	mov	x21, x19
00000000002aaa88	str	xzr, [x21, #0x28]!
00000000002aaa8c	stur	w8, [x21, #-0x8]
00000000002aaa90	stp	xzr, xzr, [x21, #0x8]
00000000002aaa94	ldp	x1, x2, [x27, #0x28]
00000000002aaa98	sub	x8, x2, x1
00000000002aaa9c	asr	x3, x8, #5
00000000002aaaa0	mov	x0, x21
00000000002aaaa4	str	x20, [sp, #0x30]
00000000002aaaa8	bl	__ZNSt3__16vectorIN18cceMonomerTemplate16CollectionMemberENS_9allocatorIS2_EEE16__init_with_sizeB8ue170006IPS2_S7_EEvT_T0_m
00000000002aaaac	mov	x22, x19
00000000002aaab0	str	xzr, [x22, #0x40]!
00000000002aaab4	stp	xzr, xzr, [x22, #0x8]
00000000002aaab8	ldp	x1, x2, [x27, #0x40]
00000000002aaabc	sub	x8, x2, x1
00000000002aaac0	asr	x3, x8, #5
00000000002aaac4	mov	x0, x22
00000000002aaac8	bl	__ZNSt3__16vectorIN18cceMonomerTemplate16CollectionMemberENS_9allocatorIS2_EEE16__init_with_sizeB8ue170006IPS2_S7_EEvT_T0_m
00000000002aaacc	add	x28, x19, #0x58
00000000002aaad0	ldrsb	w8, [x27, #0x6f]
00000000002aaad4	tbnz	w8, #0x1f, 0x2aaaf0
00000000002aaad8	add	x8, x27, #0x58
00000000002aaadc	ldr	q0, [x8]
00000000002aaae0	ldr	x8, [x8, #0x10]
00000000002aaae4	str	x8, [x28, #0x10]
00000000002aaae8	str	q0, [x28]
00000000002aaaec	b	0x2aaafc
00000000002aaaf0	ldp	x1, x2, [x27, #0x58]
00000000002aaaf4	mov	x0, x28
00000000002aaaf8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000002aaafc	add	x23, x19, #0x70
00000000002aab00	ldrsb	w8, [x27, #0x87]
00000000002aab04	str	x28, [sp, #0x28]
00000000002aab08	tbnz	w8, #0x1f, 0x2aab24
00000000002aab0c	add	x8, x27, #0x70
00000000002aab10	ldr	q0, [x8]
00000000002aab14	ldr	x8, [x8, #0x10]
00000000002aab18	str	x8, [x23, #0x10]
00000000002aab1c	str	q0, [x23]
00000000002aab20	b	0x2aab30
00000000002aab24	ldp	x1, x2, [x27, #0x70]
00000000002aab28	mov	x0, x23
00000000002aab2c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000002aab30	ldr	d0, [x27, #0x88]
00000000002aab34	str	d0, [x19, #0x88]
00000000002aab38	add	x24, x19, #0x90
00000000002aab3c	ldrsb	w8, [x27, #0xa7]
00000000002aab40	str	x23, [sp, #0x20]
00000000002aab44	tbnz	w8, #0x1f, 0x2aab60
00000000002aab48	add	x8, x27, #0x90
00000000002aab4c	ldr	q0, [x8]
00000000002aab50	ldr	x8, [x8, #0x10]
00000000002aab54	str	x8, [x24, #0x10]
00000000002aab58	str	q0, [x24]
00000000002aab5c	b	0x2aab6c
00000000002aab60	ldp	x1, x2, [x27, #0x90]
00000000002aab64	mov	x0, x24
00000000002aab68	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000002aab6c	add	x25, x19, #0xa8
00000000002aab70	ldrsb	w8, [x27, #0xbf]
00000000002aab74	str	x24, [sp, #0x18]
00000000002aab78	tbnz	w8, #0x1f, 0x2aab94
00000000002aab7c	add	x8, x27, #0xa8
00000000002aab80	ldr	q0, [x8]
00000000002aab84	ldr	x8, [x8, #0x10]
00000000002aab88	str	x8, [x25, #0x10]
00000000002aab8c	str	q0, [x25]
00000000002aab90	b	0x2aaba0
00000000002aab94	ldp	x1, x2, [x27, #0xa8]
00000000002aab98	mov	x0, x25
00000000002aab9c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000002aaba0	add	x26, x19, #0xc0
00000000002aaba4	add	x1, x27, #0xc0
00000000002aaba8	mov	x0, x26
00000000002aabac	str	x25, [sp, #0x10]
00000000002aabb0	bl	__ZNSt3__13mapINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE28cceMonomerTemplateAttachment22cceRGroupNumStringLessNS4_INS_4pairIKS6_S7_EEEEEC2B8ue170006ERKSD_
00000000002aabb4	add	x9, x19, #0xd8
00000000002aabb8	ldrsb	w8, [x27, #0xef]
00000000002aabbc	str	x26, [sp, #0x38]
00000000002aabc0	tbnz	w8, #0x1f, 0x2aabdc
00000000002aabc4	add	x8, x27, #0xd8
00000000002aabc8	ldr	q0, [x8]
00000000002aabcc	ldr	x8, [x8, #0x10]
00000000002aabd0	str	x8, [x9, #0x10]
00000000002aabd4	str	q0, [x9]
00000000002aabd8	b	0x2aabf0
00000000002aabdc	ldp	x1, x2, [x27, #0xd8]
00000000002aabe0	mov	x23, x9
00000000002aabe4	mov	x0, x9
00000000002aabe8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000002aabec	mov	x9, x23
00000000002aabf0	str	x9, [sp, #0x8]
00000000002aabf4	ldr	w8, [x27, #0xf0]
00000000002aabf8	str	w8, [x19, #0xf0]
00000000002aabfc	ldrb	w8, [x27, #0xf4]
00000000002aac00	strb	w8, [x19, #0xf4]
00000000002aac04	ldr	w8, [x27, #0xf8]
00000000002aac08	str	w8, [x19, #0xf8]
00000000002aac0c	ldrb	w8, [x27, #0xfc]
00000000002aac10	strb	w8, [x19, #0xfc]
00000000002aac14	ldr	d0, [x27, #0x100]
00000000002aac18	str	d0, [x19, #0x100]
00000000002aac1c	add	x23, x19, #0x108
00000000002aac20	ldrsb	w8, [x27, #0x11f]
00000000002aac24	tbnz	w8, #0x1f, 0x2aac40
00000000002aac28	add	x8, x27, #0x108
00000000002aac2c	ldr	q0, [x8]
00000000002aac30	ldr	x8, [x8, #0x10]
00000000002aac34	str	x8, [x23, #0x10]
00000000002aac38	str	q0, [x23]
00000000002aac3c	b	0x2aac4c
00000000002aac40	ldp	x1, x2, [x27, #0x108]
00000000002aac44	mov	x0, x23
00000000002aac48	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000002aac4c	add	x24, x19, #0x120
00000000002aac50	ldrsb	w8, [x27, #0x137]
00000000002aac54	tbnz	w8, #0x1f, 0x2aac70
00000000002aac58	add	x8, x27, #0x120
00000000002aac5c	ldr	q0, [x8]
00000000002aac60	ldr	x8, [x8, #0x10]
00000000002aac64	str	x8, [x24, #0x10]
00000000002aac68	str	q0, [x24]
00000000002aac6c	b	0x2aac7c
00000000002aac70	ldp	x1, x2, [x27, #0x120]
00000000002aac74	mov	x0, x24
00000000002aac78	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000002aac7c	ldr	x8, [x27, #0x138]
00000000002aac80	str	x8, [x19, #0x138]
00000000002aac84	ldr	x8, [x27, #0x140]
00000000002aac88	str	x8, [x19, #0x140]
00000000002aac8c	cbz	x8, 0x2aac9c
00000000002aac90	add	x8, x8, #0x8
00000000002aac94	mov	w9, #0x1
00000000002aac98	ldadd	w9, w8, [x8]
00000000002aac9c	add	x25, x19, #0x148
00000000002aaca0	ldrsb	w8, [x27, #0x15f]
00000000002aaca4	tbnz	w8, #0x1f, 0x2aacc0
00000000002aaca8	add	x8, x27, #0x148
00000000002aacac	ldr	q0, [x8]
00000000002aacb0	ldr	x8, [x8, #0x10]
00000000002aacb4	str	x8, [x25, #0x10]
00000000002aacb8	str	q0, [x25]
00000000002aacbc	b	0x2aaccc
00000000002aacc0	ldp	x1, x2, [x27, #0x148]
00000000002aacc4	mov	x0, x25
00000000002aacc8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000002aaccc	add	x26, x19, #0x160
00000000002aacd0	ldrsb	w8, [x27, #0x177]
00000000002aacd4	tbnz	w8, #0x1f, 0x2aacf0
00000000002aacd8	add	x8, x27, #0x160
00000000002aacdc	ldr	q0, [x8]
00000000002aace0	ldr	x8, [x8, #0x10]
00000000002aace4	str	x8, [x26, #0x10]
00000000002aace8	str	q0, [x26]
00000000002aacec	b	0x2aacfc
00000000002aacf0	ldp	x1, x2, [x27, #0x160]
00000000002aacf4	mov	x0, x26
00000000002aacf8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000002aacfc	add	x28, x19, #0x178
00000000002aad00	ldrsb	w8, [x27, #0x18f]
00000000002aad04	tbnz	w8, #0x1f, 0x2aad20
00000000002aad08	add	x8, x27, #0x178
00000000002aad0c	ldr	q0, [x8]
00000000002aad10	ldr	x8, [x8, #0x10]
00000000002aad14	str	x8, [x28, #0x10]
00000000002aad18	str	q0, [x28]
00000000002aad1c	b	0x2aad2c
00000000002aad20	ldp	x1, x2, [x27, #0x178]
00000000002aad24	mov	x0, x28
00000000002aad28	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000002aad2c	ldr	w8, [x27, #0x190]
00000000002aad30	str	w8, [x19, #0x190]
00000000002aad34	adrp	x8, 1817 ; 0x9c3000
00000000002aad38	add	x8, x8, #0x8a8
00000000002aad3c	add	x8, x8, #0x10
00000000002aad40	str	x8, [x19, #0x198]
00000000002aad44	movi.2d	v0, #0000000000000000
00000000002aad48	stp	q0, q0, [x19, #0x1a0]
00000000002aad4c	mov	w8, #0x3f800000
00000000002aad50	str	w8, [x19, #0x1c0]
00000000002aad54	stp	xzr, xzr, [x19, #0x1c8]
00000000002aad58	mov	w8, #0x1
00000000002aad5c	stp	xzr, x8, [x19, #0x1d8]
00000000002aad60	ldr	x27, [x19, #0xc0]
00000000002aad64	add	x20, x19, #0xc8
00000000002aad68	cmp	x27, x20
00000000002aad6c	b.eq	0x2aadb4
00000000002aad70	add	x0, x27, #0x38
00000000002aad74	mov	x1, x19
00000000002aad78	bl	__ZN28cceMonomerTemplateAttachment16SetSourceMonomerERK18cceMonomerTemplate
00000000002aad7c	ldr	x9, [x27, #0x8]
00000000002aad80	cbz	x9, 0x2aad94
00000000002aad84	mov	x8, x9
00000000002aad88	ldr	x9, [x9]
00000000002aad8c	cbnz	x9, 0x2aad84
00000000002aad90	b	0x2aada8
00000000002aad94	ldr	x8, [x27, #0x10]
00000000002aad98	ldr	x9, [x8]
00000000002aad9c	cmp	x9, x27
00000000002aada0	mov	x27, x8
00000000002aada4	b.ne	0x2aad94
00000000002aada8	mov	x27, x8
00000000002aadac	cmp	x8, x20
00000000002aadb0	b.ne	0x2aad70
00000000002aadb4	mov	x0, x19
00000000002aadb8	bl	__ZNK18cceMonomerTemplate21UpdateCachedStructureEv
00000000002aadbc	add	x8, sp, #0x40
00000000002aadc0	add	x27, x8, #0x8
00000000002aadc4	ldp	x0, x8, [x19, #0x138]
00000000002aadc8	stp	x0, x8, [sp, #0x40]
00000000002aadcc	cbz	x8, 0x2aaddc
00000000002aadd0	add	x8, x8, #0x8
00000000002aadd4	mov	w9, #0x1
00000000002aadd8	ldadd	w9, w8, [x8]
00000000002aaddc	mov	x1, x24
00000000002aade0	bl	__ZN18cceMonomerTemplate23GetMoleculeForSearchingEPK11CDXDocumentPNSt3__112basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEE
00000000002aade4	mov	x20, x0
00000000002aade8	mov	x0, x27
00000000002aadec	bl	__ZN5boost6detail12shared_countD2Ev
00000000002aadf0	cbz	x20, 0x2aae04
00000000002aadf4	ldr	x8, [x20]
00000000002aadf8	ldr	x8, [x8, #0x8]
00000000002aadfc	mov	x0, x20
00000000002aae00	blr	x8
00000000002aae04	mov	x0, x19
; ... (truncated 105 instructions)
```

### `cceMonomerTemplate::CreateTemplateFromCCMolecule(cceMonomerIdentifier const&, ccMolecule const&)`

- **符号原名**：`__ZN18cceMonomerTemplate28CreateTemplateFromCCMoleculeERK20cceMonomerIdentifierRK10ccMolecule`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：323 行

```asm
00000000002b074c	sub	sp, sp, #0xf0
00000000002b0750	stp	x26, x25, [sp, #0xa0]
00000000002b0754	stp	x24, x23, [sp, #0xb0]
00000000002b0758	stp	x22, x21, [sp, #0xc0]
00000000002b075c	stp	x20, x19, [sp, #0xd0]
00000000002b0760	stp	x29, x30, [sp, #0xe0]
00000000002b0764	add	x29, sp, #0xe0
00000000002b0768	mov	x21, x1
00000000002b076c	mov	x22, x0
00000000002b0770	mov	x19, x8
00000000002b0774	mov	w0, #0x1e8
00000000002b0778	bl	0x889298 ; symbol stub for: __Znwm
00000000002b077c	mov	x20, x0
00000000002b0780	bl	__ZN18cceMonomerTemplateC2Ev
00000000002b0784	mov	x0, x22
00000000002b0788	bl	__ZNK20cceMonomerIdentifier9GetSymbolEv
00000000002b078c	mov	x1, x0
00000000002b0790	add	x0, x20, #0x8
00000000002b0794	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000002b0798	mov	x0, x22
00000000002b079c	bl	__ZNK20cceMonomerIdentifier14GetPolymerTypeEv
00000000002b07a0	mov	x1, x0
00000000002b07a4	mov	x0, x20
00000000002b07a8	bl	__ZN18cceMonomerTemplate14SetPolymerTypeE14ccePolymerType
00000000002b07ac	mov	x0, x22
00000000002b07b0	bl	__ZNK20cceMonomerIdentifier14GetMonomerTypeEv
00000000002b07b4	str	w0, [x20, #0x8c]
00000000002b07b8	mov	x0, x22
00000000002b07bc	bl	__ZNK20cceMonomerIdentifier12GetNamespaceEv
00000000002b07c0	mov	x1, x0
00000000002b07c4	add	x0, x20, #0xd8
00000000002b07c8	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000002b07cc	mov	x0, x21
00000000002b07d0	mov	x1, #0x0
00000000002b07d4	mov	x2, #0x0
00000000002b07d8	mov	x3, #0x0
00000000002b07dc	mov	w4, #0x0
00000000002b07e0	mov	w5, #0x0
00000000002b07e4	mov	x6, #0x0
00000000002b07e8	mov	x7, #0x0
00000000002b07ec	bl	__Z15CcMoleculeToCdxRK20ccMoleculeOrReactionPKcPNSt3__13mapIPK10ccMoleculeNS4_6vectorIiNS4_9allocatorIiEEEENS4_4lessIS8_EENSA_INS4_4pairIKS8_SC_EEEEEESK_jbPK8ccRect2DPK17ccDrawingSettings
00000000002b07f0	mov	x1, x0
00000000002b07f4	add	x0, sp, #0x20
00000000002b07f8	bl	__ZN5boost10shared_ptrI11CDXDocumentEC2IS1_EEPT_
00000000002b07fc	ldr	x0, [sp, #0x20]
00000000002b0800	cbz	x0, 0x2b0b5c
00000000002b0804	add	x8, sp, #0x8
00000000002b0808	bl	__Z40ConvertRGroupsToExternalConnectionPointsP11CDXDocument
00000000002b080c	ldr	x1, [sp, #0x20]
00000000002b0810	mov	x0, x20
00000000002b0814	bl	__ZN18cceMonomerTemplate12SetStructureERK11CDXDocument
00000000002b0818	mov	x0, x22
00000000002b081c	bl	__ZNK20cceMonomerIdentifier14GetPolymerTypeEv
00000000002b0820	cmp	w0, #0x8
00000000002b0824	b.ne	0x2b0b4c
00000000002b0828	ldr	w8, [x20, #0x88]
00000000002b082c	cmp	w8, #0x8
00000000002b0830	b.ne	0x2b0b4c
00000000002b0834	ldr	w22, [x20, #0x8c]
00000000002b0838	mov	w8, #0x4
00000000002b083c	str	w8, [x20, #0x8c]
00000000002b0840	add	x0, sp, #0x30
00000000002b0844	mov	x1, x20
00000000002b0848	bl	__ZN35NucleicAcidBaseHydrogenBondAnalyzerC1ERK18cceMonomerTemplate
00000000002b084c	str	w22, [x20, #0x8c]
00000000002b0850	add	x0, sp, #0x30
00000000002b0854	bl	__ZNK35NucleicAcidBaseHydrogenBondAnalyzer23GetDerivedNaturalAnalogEv
00000000002b0858	ldr	w8, [x0]
00000000002b085c	ldr	w9, [x20, #0x8c]
00000000002b0860	cmp	w9, #0x4
00000000002b0864	b.eq	0x2b0990
00000000002b0868	cbnz	w8, 0x2b0990
00000000002b086c	mov	w8, #0x2
00000000002b0870	str	w8, [x20, #0x8c]
00000000002b0874	mov	x0, x21
00000000002b0878	mov	w1, #0x0
00000000002b087c	bl	__ZNK10ccMolecule11GetRingInfoEN10ccRingInfo14PerceptionTypeE
00000000002b0880	mov	x23, x0
00000000002b0884	ldr	w22, [x0, #0x59c]
00000000002b0888	tbz	w22, #0x1f, 0x2b089c
00000000002b088c	add	x0, x23, #0x548
00000000002b0890	bl	__ZNK5ccSet14CountTotalBitsEv
00000000002b0894	mov	x22, x0
00000000002b0898	str	w0, [x23, #0x59c]
00000000002b089c	add	x8, sp, #0x30
00000000002b08a0	mov	x0, x23
00000000002b08a4	mov	w1, #0x5
00000000002b08a8	mov	w2, #0x0
00000000002b08ac	bl	__ZNK10ccRingInfo11RingsOfSizeEiNS_8RingTypeE
00000000002b08b0	ldr	w23, [sp, #0x84]
00000000002b08b4	tbz	w23, #0x1f, 0x2b08c8
00000000002b08b8	add	x0, sp, #0x30
00000000002b08bc	bl	__ZNK5ccSet14CountTotalBitsEv
00000000002b08c0	mov	x23, x0
00000000002b08c4	str	w0, [sp, #0x84]
00000000002b08c8	add	x0, sp, #0x30
00000000002b08cc	bl	__ZN5ccSetD1Ev
00000000002b08d0	add	x8, sp, #0x30
00000000002b08d4	mov	x0, x21
00000000002b08d8	mov	w1, #0xf
00000000002b08dc	mov	w2, #0x0
00000000002b08e0	bl	__ZNK10ccMolecule14GetAtomsOfTypeEib
00000000002b08e4	ldr	w24, [sp, #0x84]
00000000002b08e8	tbz	w24, #0x1f, 0x2b08fc
00000000002b08ec	add	x0, sp, #0x30
00000000002b08f0	bl	__ZNK5ccSet14CountTotalBitsEv
00000000002b08f4	mov	x24, x0
00000000002b08f8	str	w0, [sp, #0x84]
00000000002b08fc	add	x0, sp, #0x30
00000000002b0900	bl	__ZN5ccSetD1Ev
00000000002b0904	add	x8, sp, #0x30
00000000002b0908	mov	x0, x21
00000000002b090c	mov	w1, #0x21
00000000002b0910	mov	w2, #0x0
00000000002b0914	bl	__ZNK10ccMolecule14GetAtomsOfTypeEib
00000000002b0918	ldr	w25, [sp, #0x84]
00000000002b091c	tbz	w25, #0x1f, 0x2b0930
00000000002b0920	add	x0, sp, #0x30
00000000002b0924	bl	__ZNK5ccSet14CountTotalBitsEv
00000000002b0928	mov	x25, x0
00000000002b092c	str	w0, [sp, #0x84]
00000000002b0930	add	x0, sp, #0x30
00000000002b0934	bl	__ZN5ccSetD1Ev
00000000002b0938	mov	x0, x21
00000000002b093c	bl	__ZNK10ccMolecule16GetAromaticBondsEv
00000000002b0940	mov	x21, x0
00000000002b0944	ldr	w8, [x0, #0x54]
00000000002b0948	tbz	w8, #0x1f, 0x2b095c
00000000002b094c	mov	x0, x21
00000000002b0950	bl	__ZNK5ccSet14CountTotalBitsEv
00000000002b0954	mov	x8, x0
00000000002b0958	str	w0, [x21, #0x54]
00000000002b095c	ldp	x11, x10, [sp, #0x8]
00000000002b0960	subs	x9, x10, x11
00000000002b0964	b.eq	0x2b09ec
00000000002b0968	add	x11, x11, #0x8
00000000002b096c	ldur	x12, [x11, #-0x8]
00000000002b0970	ldrb	w12, [x12, #0x16c]
00000000002b0974	cmp	w12, #0x3
00000000002b0978	ccmp	x11, x10, #0x4, ne
00000000002b097c	add	x11, x11, #0x8
00000000002b0980	b.ne	0x2b096c
00000000002b0984	cmp	w12, #0x3
00000000002b0988	cset	w10, eq
00000000002b098c	b	0x2b09f0
00000000002b0990	mov	w9, #0x4
00000000002b0994	str	w9, [x20, #0x8c]
00000000002b0998	sub	w8, w8, #0x1
00000000002b099c	cmp	w8, #0x3
00000000002b09a0	b.hi	0x2b0b4c
00000000002b09a4	adrp	x9, 1712 ; 0x960000
00000000002b09a8	add	x9, x9, #0xc80
00000000002b09ac	adr	x10, #16
00000000002b09b0	ldrb	w11, [x9, x8]
00000000002b09b4	add	x10, x10, x11, lsl #2
00000000002b09b8	br	x10
00000000002b09bc	adrp	x1, 1648 ; 0x920000
00000000002b09c0	add	x1, x1, #0x83d ; literal pool for: "G"
00000000002b09c4	sub	x0, x29, #0x58
00000000002b09c8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002b09cc	add	x8, sp, #0x30
00000000002b09d0	sub	x0, x29, #0x58
00000000002b09d4	mov	w1, #0x4
00000000002b09d8	bl	__ZN12_GLOBAL__N_145GetNaturalAnalogForRNASymbolInSystemLibrariesERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE14cceMonomerType
00000000002b09dc	add	x0, x20, #0x70
00000000002b09e0	add	x1, sp, #0x30
00000000002b09e4	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000002b09e8	b	0x2b0b2c
00000000002b09ec	mov	x10, #0x0
00000000002b09f0	cmp	w22, #0x1
00000000002b09f4	cset	w11, lt
00000000002b09f8	cmp	w23, #0x0
00000000002b09fc	mov	w12, #0x3
00000000002b0a00	csinc	x12, x12, xzr, ne
00000000002b0a04	cmp	w22, #0x0
00000000002b0a08	csel	x12, x12, xzr, gt
00000000002b0a0c	orr	x13, x11, #0x2
00000000002b0a10	cmp	w24, #0x0
00000000002b0a14	csel	x11, x11, x13, eq
00000000002b0a18	cmp	w25, #0x0
00000000002b0a1c	cinc	x11, x11, ne
00000000002b0a20	cmp	w8, #0x0
00000000002b0a24	cinc	x8, x11, ne
00000000002b0a28	cmp	x9, #0x10
00000000002b0a2c	cinc	x9, x12, hi
00000000002b0a30	cinc	x8, x8, lo
00000000002b0a34	add	x9, x9, x10
00000000002b0a38	cmp	x9, x8
00000000002b0a3c	b.hs	0x2b0a70
00000000002b0a40	adrp	x1, 1638 ; 0x916000
00000000002b0a44	add	x1, x1, #0x58c ; literal pool for: "P"
00000000002b0a48	sub	x0, x29, #0x58
00000000002b0a4c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002b0a50	add	x8, sp, #0x30
00000000002b0a54	sub	x0, x29, #0x58
00000000002b0a58	mov	w1, #0x2
00000000002b0a5c	bl	__ZN12_GLOBAL__N_145GetNaturalAnalogForRNASymbolInSystemLibrariesERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE14cceMonomerType
00000000002b0a60	add	x0, x20, #0x70
00000000002b0a64	add	x1, sp, #0x30
00000000002b0a68	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000002b0a6c	b	0x2b0b2c
00000000002b0a70	adrp	x1, 1637 ; 0x915000
00000000002b0a74	add	x1, x1, #0x3cf ; literal pool for: "R"
00000000002b0a78	sub	x0, x29, #0x58
00000000002b0a7c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002b0a80	add	x8, sp, #0x30
00000000002b0a84	sub	x0, x29, #0x58
00000000002b0a88	mov	w1, #0x2
00000000002b0a8c	bl	__ZN12_GLOBAL__N_145GetNaturalAnalogForRNASymbolInSystemLibrariesERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE14cceMonomerType
00000000002b0a90	add	x0, x20, #0x70
00000000002b0a94	add	x1, sp, #0x30
00000000002b0a98	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000002b0a9c	b	0x2b0b2c
00000000002b0aa0	adrp	x1, 1643 ; 0x91b000
00000000002b0aa4	add	x1, x1, #0xc03 ; literal pool for: "A"
00000000002b0aa8	sub	x0, x29, #0x58
00000000002b0aac	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002b0ab0	add	x8, sp, #0x30
00000000002b0ab4	sub	x0, x29, #0x58
00000000002b0ab8	mov	w1, #0x4
00000000002b0abc	bl	__ZN12_GLOBAL__N_145GetNaturalAnalogForRNASymbolInSystemLibrariesERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE14cceMonomerType
00000000002b0ac0	add	x0, x20, #0x70
00000000002b0ac4	add	x1, sp, #0x30
00000000002b0ac8	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000002b0acc	b	0x2b0b2c
00000000002b0ad0	adrp	x1, 1638 ; 0x916000
00000000002b0ad4	add	x1, x1, #0xd2a ; literal pool for: "U"
00000000002b0ad8	sub	x0, x29, #0x58
00000000002b0adc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002b0ae0	add	x8, sp, #0x30
00000000002b0ae4	sub	x0, x29, #0x58
00000000002b0ae8	mov	w1, #0x4
00000000002b0aec	bl	__ZN12_GLOBAL__N_145GetNaturalAnalogForRNASymbolInSystemLibrariesERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE14cceMonomerType
00000000002b0af0	add	x0, x20, #0x70
00000000002b0af4	add	x1, sp, #0x30
00000000002b0af8	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000002b0afc	b	0x2b0b2c
00000000002b0b00	adrp	x1, 1638 ; 0x916000
00000000002b0b04	add	x1, x1, #0x4a8 ; literal pool for: "C"
00000000002b0b08	sub	x0, x29, #0x58
00000000002b0b0c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002b0b10	add	x8, sp, #0x30
00000000002b0b14	sub	x0, x29, #0x58
00000000002b0b18	mov	w1, #0x4
00000000002b0b1c	bl	__ZN12_GLOBAL__N_145GetNaturalAnalogForRNASymbolInSystemLibrariesERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE14cceMonomerType
00000000002b0b20	add	x0, x20, #0x70
00000000002b0b24	add	x1, sp, #0x30
00000000002b0b28	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000002b0b2c	ldrsb	w8, [sp, #0x47]
00000000002b0b30	tbz	w8, #0x1f, 0x2b0b3c
; ... (truncated 73 instructions)
```

### `cceMonomerTemplate::Dump(unsigned long, std::__1::basic_ostream<char, std::__1::char_traits<char>>&, bool) const`

- **符号原名**：`__ZNK18cceMonomerTemplate4DumpEmRNSt3__113basic_ostreamIcNS0_11char_traitsIcEEEEb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：298 行

```asm
00000000002b0cfc	sub	sp, sp, #0x50
00000000002b0d00	stp	x22, x21, [sp, #0x20]
00000000002b0d04	stp	x20, x19, [sp, #0x30]
00000000002b0d08	stp	x29, x30, [sp, #0x40]
00000000002b0d0c	add	x29, sp, #0x40
00000000002b0d10	mov	x21, x3
00000000002b0d14	mov	x20, x2
00000000002b0d18	mov	x19, x0
00000000002b0d1c	add	x22, sp, #0x8
00000000002b0d20	add	x0, sp, #0x8
00000000002b0d24	mov	w2, #0x20
00000000002b0d28	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006Emc
00000000002b0d2c	ldrb	w8, [sp, #0x1f]
00000000002b0d30	sxtb	w9, w8
00000000002b0d34	ldp	x10, x11, [sp, #0x8]
00000000002b0d38	cmp	w9, #0x0
00000000002b0d3c	csel	x1, x10, x22, lt
00000000002b0d40	csel	x2, x11, x8, lt
00000000002b0d44	mov	x0, x20
00000000002b0d48	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000002b0d4c	adrp	x1, 1648 ; 0x920000
00000000002b0d50	add	x1, x1, #0x539 ; literal pool for: "MonomerTemplate: "
00000000002b0d54	mov	w2, #0x11
00000000002b0d58	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000002b0d5c	ldrb	w8, [sp, #0x1f]
00000000002b0d60	sxtb	w9, w8
00000000002b0d64	ldp	x10, x11, [sp, #0x8]
00000000002b0d68	cmp	w9, #0x0
00000000002b0d6c	add	x9, sp, #0x8
00000000002b0d70	csel	x1, x10, x9, lt
00000000002b0d74	csel	x2, x11, x8, lt
00000000002b0d78	mov	x0, x20
00000000002b0d7c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000002b0d80	adrp	x1, 1648 ; 0x920000
00000000002b0d84	add	x1, x1, #0x54b ; literal pool for: "FullName = "
00000000002b0d88	mov	w2, #0xb
00000000002b0d8c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000002b0d90	mov	x8, x19
00000000002b0d94	ldr	x9, [x8, #0x58]!
00000000002b0d98	ldrb	w10, [x8, #0x17]
00000000002b0d9c	sxtb	w11, w10
00000000002b0da0	ldr	x12, [x8, #0x8]
00000000002b0da4	cmp	w11, #0x0
00000000002b0da8	csel	x1, x9, x8, lt
00000000002b0dac	csel	x2, x12, x10, lt
00000000002b0db0	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000002b0db4	adrp	x1, 1640 ; 0x918000
00000000002b0db8	add	x1, x1, #0xff8 ; literal pool for: "\n"
00000000002b0dbc	mov	w2, #0x1
00000000002b0dc0	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000002b0dc4	tbnz	w21, #0x0, 0x2b1164
00000000002b0dc8	ldrb	w8, [sp, #0x1f]
00000000002b0dcc	sxtb	w9, w8
00000000002b0dd0	ldp	x10, x11, [sp, #0x8]
00000000002b0dd4	cmp	w9, #0x0
00000000002b0dd8	add	x9, sp, #0x8
00000000002b0ddc	csel	x1, x10, x9, lt
00000000002b0de0	csel	x2, x11, x8, lt
00000000002b0de4	mov	x0, x20
00000000002b0de8	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000002b0dec	adrp	x1, 1640 ; 0x918000
00000000002b0df0	add	x1, x1, #0xff8 ; literal pool for: "\n"
00000000002b0df4	mov	w2, #0x1
00000000002b0df8	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000002b0dfc	ldrb	w8, [sp, #0x1f]
00000000002b0e00	sxtb	w9, w8
00000000002b0e04	ldp	x10, x11, [sp, #0x8]
00000000002b0e08	cmp	w9, #0x0
00000000002b0e0c	add	x9, sp, #0x8
00000000002b0e10	csel	x1, x10, x9, lt
00000000002b0e14	csel	x2, x11, x8, lt
00000000002b0e18	mov	x0, x20
00000000002b0e1c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000002b0e20	adrp	x1, 1648 ; 0x920000
00000000002b0e24	add	x1, x1, #0x557 ; literal pool for: "Namespace = "
00000000002b0e28	mov	w2, #0xc
00000000002b0e2c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000002b0e30	mov	x8, x19
00000000002b0e34	ldr	x9, [x8, #0xd8]!
00000000002b0e38	ldrb	w10, [x8, #0x17]
00000000002b0e3c	sxtb	w11, w10
00000000002b0e40	ldr	x12, [x8, #0x8]
00000000002b0e44	cmp	w11, #0x0
00000000002b0e48	csel	x1, x9, x8, lt
00000000002b0e4c	csel	x2, x12, x10, lt
00000000002b0e50	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000002b0e54	adrp	x1, 1640 ; 0x918000
00000000002b0e58	add	x1, x1, #0xff8 ; literal pool for: "\n"
00000000002b0e5c	mov	w2, #0x1
00000000002b0e60	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000002b0e64	ldrb	w8, [sp, #0x1f]
00000000002b0e68	sxtb	w9, w8
00000000002b0e6c	ldp	x10, x11, [sp, #0x8]
00000000002b0e70	cmp	w9, #0x0
00000000002b0e74	add	x9, sp, #0x8
00000000002b0e78	csel	x1, x10, x9, lt
00000000002b0e7c	csel	x2, x11, x8, lt
00000000002b0e80	mov	x0, x20
00000000002b0e84	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000002b0e88	adrp	x1, 1648 ; 0x920000
00000000002b0e8c	add	x1, x1, #0x564 ; literal pool for: "ID = "
00000000002b0e90	mov	w2, #0x5
00000000002b0e94	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000002b0e98	ldr	w1, [x19]
00000000002b0e9c	bl	0x888f8c ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEj
00000000002b0ea0	adrp	x1, 1640 ; 0x918000
00000000002b0ea4	add	x1, x1, #0xff8 ; literal pool for: "\n"
00000000002b0ea8	mov	w2, #0x1
00000000002b0eac	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000002b0eb0	ldrb	w8, [sp, #0x1f]
00000000002b0eb4	sxtb	w9, w8
00000000002b0eb8	ldp	x10, x11, [sp, #0x8]
00000000002b0ebc	cmp	w9, #0x0
00000000002b0ec0	add	x9, sp, #0x8
00000000002b0ec4	csel	x1, x10, x9, lt
00000000002b0ec8	csel	x2, x11, x8, lt
00000000002b0ecc	mov	x0, x20
00000000002b0ed0	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000002b0ed4	adrp	x1, 1648 ; 0x920000
00000000002b0ed8	add	x1, x1, #0x56a ; literal pool for: "NaturalAnalog = "
00000000002b0edc	mov	w2, #0x10
00000000002b0ee0	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000002b0ee4	mov	x8, x19
00000000002b0ee8	ldr	x9, [x8, #0x70]!
00000000002b0eec	ldrb	w10, [x8, #0x17]
00000000002b0ef0	sxtb	w11, w10
00000000002b0ef4	ldr	x12, [x8, #0x8]
00000000002b0ef8	cmp	w11, #0x0
00000000002b0efc	csel	x1, x9, x8, lt
00000000002b0f00	csel	x2, x12, x10, lt
00000000002b0f04	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000002b0f08	adrp	x1, 1640 ; 0x918000
00000000002b0f0c	add	x1, x1, #0xff8 ; literal pool for: "\n"
00000000002b0f10	mov	w2, #0x1
00000000002b0f14	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000002b0f18	ldrb	w8, [sp, #0x1f]
00000000002b0f1c	sxtb	w9, w8
00000000002b0f20	ldp	x10, x11, [sp, #0x8]
00000000002b0f24	cmp	w9, #0x0
00000000002b0f28	add	x9, sp, #0x8
00000000002b0f2c	csel	x1, x10, x9, lt
00000000002b0f30	csel	x2, x11, x8, lt
00000000002b0f34	mov	x0, x20
00000000002b0f38	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000002b0f3c	adrp	x1, 1648 ; 0x920000
00000000002b0f40	add	x1, x1, #0x57b ; literal pool for: "PolymerType = "
00000000002b0f44	mov	w2, #0xe
00000000002b0f48	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000002b0f4c	ldr	w1, [x19, #0x88]
00000000002b0f50	bl	0x888f80 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEi
00000000002b0f54	adrp	x1, 1640 ; 0x918000
00000000002b0f58	add	x1, x1, #0xff8 ; literal pool for: "\n"
00000000002b0f5c	mov	w2, #0x1
00000000002b0f60	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000002b0f64	ldrb	w8, [sp, #0x1f]
00000000002b0f68	sxtb	w9, w8
00000000002b0f6c	ldp	x10, x11, [sp, #0x8]
00000000002b0f70	cmp	w9, #0x0
00000000002b0f74	add	x9, sp, #0x8
00000000002b0f78	csel	x1, x10, x9, lt
00000000002b0f7c	csel	x2, x11, x8, lt
00000000002b0f80	mov	x0, x20
00000000002b0f84	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000002b0f88	adrp	x1, 1648 ; 0x920000
00000000002b0f8c	add	x1, x1, #0x58a ; literal pool for: "MonomerType = "
00000000002b0f90	mov	w2, #0xe
00000000002b0f94	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000002b0f98	ldr	w1, [x19, #0x8c]
00000000002b0f9c	bl	0x888f80 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEi
00000000002b0fa0	adrp	x1, 1640 ; 0x918000
00000000002b0fa4	add	x1, x1, #0xff8 ; literal pool for: "\n"
00000000002b0fa8	mov	w2, #0x1
00000000002b0fac	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000002b0fb0	ldrb	w8, [sp, #0x1f]
00000000002b0fb4	sxtb	w9, w8
00000000002b0fb8	ldp	x10, x11, [sp, #0x8]
00000000002b0fbc	cmp	w9, #0x0
00000000002b0fc0	add	x9, sp, #0x8
00000000002b0fc4	csel	x1, x10, x9, lt
00000000002b0fc8	csel	x2, x11, x8, lt
00000000002b0fcc	mov	x0, x20
00000000002b0fd0	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000002b0fd4	adrp	x1, 1648 ; 0x920000
00000000002b0fd8	add	x1, x1, #0x599 ; literal pool for: "DateCreated = "
00000000002b0fdc	mov	w2, #0xe
00000000002b0fe0	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000002b0fe4	mov	x21, x0
00000000002b0fe8	mov	x0, x19
00000000002b0fec	bl	__ZNK18cceMonomerTemplate14GetCreatedDateEv
00000000002b0ff0	ldrb	w8, [x0, #0x17]
00000000002b0ff4	sxtb	w9, w8
00000000002b0ff8	ldp	x10, x11, [x0]
00000000002b0ffc	cmp	w9, #0x0
00000000002b1000	csel	x1, x10, x0, lt
00000000002b1004	csel	x2, x11, x8, lt
00000000002b1008	mov	x0, x21
00000000002b100c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000002b1010	adrp	x1, 1639 ; 0x918000
00000000002b1014	add	x1, x1, #0xff8 ; literal pool for: "\n"
00000000002b1018	mov	w2, #0x1
00000000002b101c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000002b1020	ldrb	w8, [sp, #0x1f]
00000000002b1024	sxtb	w9, w8
00000000002b1028	ldp	x10, x11, [sp, #0x8]
00000000002b102c	cmp	w9, #0x0
00000000002b1030	add	x9, sp, #0x8
00000000002b1034	csel	x1, x10, x9, lt
00000000002b1038	csel	x2, x11, x8, lt
00000000002b103c	mov	x0, x20
00000000002b1040	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000002b1044	adrp	x1, 1647 ; 0x920000
00000000002b1048	add	x1, x1, #0x5a8 ; literal pool for: "TemplateAsTargetSubstructureScreen = "
00000000002b104c	mov	w2, #0x25
00000000002b1050	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000002b1054	mov	x21, x0
00000000002b1058	mov	x0, x19
00000000002b105c	bl	__ZNK18cceMonomerTemplate37GetTemplateAsTargetSubstructureScreenEv
00000000002b1060	ldrb	w8, [x0, #0x17]
00000000002b1064	sxtb	w9, w8
00000000002b1068	ldp	x10, x11, [x0]
00000000002b106c	cmp	w9, #0x0
00000000002b1070	csel	x1, x10, x0, lt
00000000002b1074	csel	x2, x11, x8, lt
00000000002b1078	mov	x0, x21
00000000002b107c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000002b1080	adrp	x1, 1639 ; 0x918000
00000000002b1084	add	x1, x1, #0xff8 ; literal pool for: "\n"
00000000002b1088	mov	w2, #0x1
00000000002b108c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000002b1090	ldrb	w8, [sp, #0x1f]
00000000002b1094	sxtb	w9, w8
00000000002b1098	ldp	x10, x11, [sp, #0x8]
00000000002b109c	cmp	w9, #0x0
00000000002b10a0	add	x9, sp, #0x8
00000000002b10a4	csel	x1, x10, x9, lt
00000000002b10a8	csel	x2, x11, x8, lt
00000000002b10ac	mov	x0, x20
00000000002b10b0	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000002b10b4	adrp	x1, 1647 ; 0x920000
00000000002b10b8	add	x1, x1, #0x5ce ; literal pool for: "Formula = "
00000000002b10bc	mov	w2, #0xa
00000000002b10c0	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000002b10c4	mov	x21, x0
00000000002b10c8	mov	x0, x19
00000000002b10cc	bl	__ZNK18cceMonomerTemplate10GetFormulaEv
00000000002b10d0	ldrb	w8, [x0, #0x17]
00000000002b10d4	sxtb	w9, w8
00000000002b10d8	ldp	x10, x11, [x0]
00000000002b10dc	cmp	w9, #0x0
00000000002b10e0	csel	x1, x10, x0, lt
; ... (truncated 48 instructions)
```

### `cceMonomerTemplate::IsNaturalAnalogBase(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN18cceMonomerTemplate19IsNaturalAnalogBaseERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：241 行

```asm
00000000002adbcc	sub	sp, sp, #0x70
00000000002adbd0	stp	x22, x21, [sp, #0x40]
00000000002adbd4	stp	x20, x19, [sp, #0x50]
00000000002adbd8	stp	x29, x30, [sp, #0x60]
00000000002adbdc	add	x29, sp, #0x60
00000000002adbe0	mov	x19, x0
00000000002adbe4	add	x0, sp, #0x30
00000000002adbe8	bl	0x88913c ; symbol stub for: __ZNSt3__16localeC1Ev
00000000002adbec	sub	x0, x29, #0x28
00000000002adbf0	add	x1, sp, #0x30
00000000002adbf4	bl	0x889130 ; symbol stub for: __ZNSt3__16localeC1ERKS0_
00000000002adbf8	ldrsb	w8, [x19, #0x17]
00000000002adbfc	cmp	w8, #0x0
00000000002adc00	ldp	x9, x10, [x19]
00000000002adc04	csel	x20, x9, x19, lt
00000000002adc08	and	x8, x8, #0xff
00000000002adc0c	csel	x21, x10, x8, lt
00000000002adc10	cbz	x21, 0x2adc34
00000000002adc14	adrp	x2, 1640 ; 0x915000
00000000002adc18	add	x2, x2, #0x4ad ; literal pool for: "a"
00000000002adc1c	sub	x0, x29, #0x28
00000000002adc20	mov	x1, x20
00000000002adc24	bl	__ZNK5boost9algorithm9is_iequalclIccEEbRKT_RKT0_
00000000002adc28	tbz	w0, #0x0, 0x2adc58
00000000002adc2c	add	x22, x20, #0x1
00000000002adc30	b	0x2adc38
00000000002adc34	mov	x22, x20
00000000002adc38	add	x20, x20, x21
00000000002adc3c	sub	x0, x29, #0x28
00000000002adc40	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
00000000002adc44	cmp	x21, #0x0
00000000002adc48	ccmp	x22, x20, #0x0, ne
00000000002adc4c	b.ne	0x2adc60
00000000002adc50	mov	w19, #0x1
00000000002adc54	b	0x2adef0
00000000002adc58	sub	x0, x29, #0x28
00000000002adc5c	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
00000000002adc60	add	x0, sp, #0x28
00000000002adc64	bl	0x88913c ; symbol stub for: __ZNSt3__16localeC1Ev
00000000002adc68	sub	x0, x29, #0x28
00000000002adc6c	add	x1, sp, #0x28
00000000002adc70	bl	0x889130 ; symbol stub for: __ZNSt3__16localeC1ERKS0_
00000000002adc74	ldrsb	w8, [x19, #0x17]
00000000002adc78	cmp	w8, #0x0
00000000002adc7c	ldp	x9, x10, [x19]
00000000002adc80	csel	x20, x9, x19, lt
00000000002adc84	and	x8, x8, #0xff
00000000002adc88	csel	x21, x10, x8, lt
00000000002adc8c	cbz	x21, 0x2adcb0
00000000002adc90	adrp	x2, 1640 ; 0x915000
00000000002adc94	add	x2, x2, #0x4d2 ; literal pool for: "c"
00000000002adc98	sub	x0, x29, #0x28
00000000002adc9c	mov	x1, x20
00000000002adca0	bl	__ZNK5boost9algorithm9is_iequalclIccEEbRKT_RKT0_
00000000002adca4	tbz	w0, #0x0, 0x2adcd0
00000000002adca8	add	x22, x20, #0x1
00000000002adcac	b	0x2adcb4
00000000002adcb0	mov	x22, x20
00000000002adcb4	sub	x0, x29, #0x28
00000000002adcb8	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
00000000002adcbc	cbz	x21, 0x2adcd8
00000000002adcc0	add	x8, x20, x21
00000000002adcc4	cmp	x22, x8
00000000002adcc8	b.eq	0x2add4c
00000000002adccc	b	0x2adcd8
00000000002adcd0	sub	x0, x29, #0x28
00000000002adcd4	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
00000000002adcd8	add	x0, sp, #0x20
00000000002adcdc	bl	0x88913c ; symbol stub for: __ZNSt3__16localeC1Ev
00000000002adce0	sub	x0, x29, #0x28
00000000002adce4	add	x1, sp, #0x20
00000000002adce8	bl	0x889130 ; symbol stub for: __ZNSt3__16localeC1ERKS0_
00000000002adcec	ldrsb	w8, [x19, #0x17]
00000000002adcf0	cmp	w8, #0x0
00000000002adcf4	ldp	x9, x10, [x19]
00000000002adcf8	csel	x20, x9, x19, lt
00000000002adcfc	and	x8, x8, #0xff
00000000002add00	csel	x21, x10, x8, lt
00000000002add04	cbz	x21, 0x2add28
00000000002add08	adrp	x2, 1650 ; 0x91f000
00000000002add0c	add	x2, x2, #0x9f1 ; literal pool for: "t"
00000000002add10	sub	x0, x29, #0x28
00000000002add14	mov	x1, x20
00000000002add18	bl	__ZNK5boost9algorithm9is_iequalclIccEEbRKT_RKT0_
00000000002add1c	tbz	w0, #0x0, 0x2add54
00000000002add20	add	x22, x20, #0x1
00000000002add24	b	0x2add2c
00000000002add28	mov	x22, x20
00000000002add2c	sub	x0, x29, #0x28
00000000002add30	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
00000000002add34	cbz	x21, 0x2add5c
00000000002add38	add	x8, x20, x21
00000000002add3c	cmp	x22, x8
00000000002add40	b.ne	0x2add5c
00000000002add44	add	x0, sp, #0x20
00000000002add48	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
00000000002add4c	mov	w19, #0x1
00000000002add50	b	0x2adee8
00000000002add54	sub	x0, x29, #0x28
00000000002add58	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
00000000002add5c	add	x0, sp, #0x18
00000000002add60	bl	0x88913c ; symbol stub for: __ZNSt3__16localeC1Ev
00000000002add64	sub	x0, x29, #0x28
00000000002add68	add	x1, sp, #0x18
00000000002add6c	bl	0x889130 ; symbol stub for: __ZNSt3__16localeC1ERKS0_
00000000002add70	ldrsb	w8, [x19, #0x17]
00000000002add74	cmp	w8, #0x0
00000000002add78	ldp	x9, x10, [x19]
00000000002add7c	csel	x20, x9, x19, lt
00000000002add80	and	x8, x8, #0xff
00000000002add84	csel	x21, x10, x8, lt
00000000002add88	cbz	x21, 0x2addac
00000000002add8c	adrp	x2, 1644 ; 0x919000
00000000002add90	add	x2, x2, #0x68f ; literal pool for: "g"
00000000002add94	sub	x0, x29, #0x28
00000000002add98	mov	x1, x20
00000000002add9c	bl	__ZNK5boost9algorithm9is_iequalclIccEEbRKT_RKT0_
00000000002adda0	tbz	w0, #0x0, 0x2addd0
00000000002adda4	add	x22, x20, #0x1
00000000002adda8	b	0x2addb0
00000000002addac	mov	x22, x20
00000000002addb0	sub	x0, x29, #0x28
00000000002addb4	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
00000000002addb8	cbz	x21, 0x2addd8
00000000002addbc	add	x8, x20, x21
00000000002addc0	cmp	x22, x8
00000000002addc4	b.ne	0x2addd8
00000000002addc8	mov	w19, #0x1
00000000002addcc	b	0x2aded8
00000000002addd0	sub	x0, x29, #0x28
00000000002addd4	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
00000000002addd8	add	x0, sp, #0x10
00000000002adddc	bl	0x88913c ; symbol stub for: __ZNSt3__16localeC1Ev
00000000002adde0	sub	x0, x29, #0x28
00000000002adde4	add	x1, sp, #0x10
00000000002adde8	bl	0x889130 ; symbol stub for: __ZNSt3__16localeC1ERKS0_
00000000002addec	ldrsb	w8, [x19, #0x17]
00000000002addf0	cmp	w8, #0x0
00000000002addf4	ldp	x9, x10, [x19]
00000000002addf8	csel	x20, x9, x19, lt
00000000002addfc	and	x8, x8, #0xff
00000000002ade00	csel	x21, x10, x8, lt
00000000002ade04	cbz	x21, 0x2ade28
00000000002ade08	adrp	x2, 1643 ; 0x918000
00000000002ade0c	add	x2, x2, #0xe73 ; literal pool for: "u"
00000000002ade10	sub	x0, x29, #0x28
00000000002ade14	mov	x1, x20
00000000002ade18	bl	__ZNK5boost9algorithm9is_iequalclIccEEbRKT_RKT0_
00000000002ade1c	tbz	w0, #0x0, 0x2ade4c
00000000002ade20	add	x22, x20, #0x1
00000000002ade24	b	0x2ade2c
00000000002ade28	mov	x22, x20
00000000002ade2c	sub	x0, x29, #0x28
00000000002ade30	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
00000000002ade34	cbz	x21, 0x2ade54
00000000002ade38	add	x8, x20, x21
00000000002ade3c	cmp	x22, x8
00000000002ade40	b.ne	0x2ade54
00000000002ade44	mov	w19, #0x1
00000000002ade48	b	0x2aded0
00000000002ade4c	sub	x0, x29, #0x28
00000000002ade50	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
00000000002ade54	add	x0, sp, #0x8
00000000002ade58	bl	0x88913c ; symbol stub for: __ZNSt3__16localeC1Ev
00000000002ade5c	sub	x0, x29, #0x28
00000000002ade60	add	x1, sp, #0x8
00000000002ade64	bl	0x889130 ; symbol stub for: __ZNSt3__16localeC1ERKS0_
00000000002ade68	ldrsb	w8, [x19, #0x17]
00000000002ade6c	cmp	w8, #0x0
00000000002ade70	ldp	x9, x10, [x19]
00000000002ade74	csel	x19, x9, x19, lt
00000000002ade78	and	x8, x8, #0xff
00000000002ade7c	csel	x20, x10, x8, lt
00000000002ade80	cbz	x20, 0x2adea4
00000000002ade84	adrp	x2, 1647 ; 0x91c000
00000000002ade88	add	x2, x2, #0x7ee ; literal pool for: "i"
00000000002ade8c	sub	x0, x29, #0x28
00000000002ade90	mov	x1, x19
00000000002ade94	bl	__ZNK5boost9algorithm9is_iequalclIccEEbRKT_RKT0_
00000000002ade98	cbz	w0, 0x2adebc
00000000002ade9c	add	x8, x19, #0x1
00000000002adea0	b	0x2adea8
00000000002adea4	mov	x8, x19
00000000002adea8	add	x9, x19, x20
00000000002adeac	cmp	x20, #0x0
00000000002adeb0	ccmp	x8, x9, #0x0, ne
00000000002adeb4	cset	w19, eq
00000000002adeb8	b	0x2adec0
00000000002adebc	mov	w19, #0x0
00000000002adec0	sub	x0, x29, #0x28
00000000002adec4	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
00000000002adec8	add	x0, sp, #0x8
00000000002adecc	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
00000000002aded0	add	x0, sp, #0x10
00000000002aded4	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
00000000002aded8	add	x0, sp, #0x18
00000000002adedc	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
00000000002adee0	add	x0, sp, #0x20
00000000002adee4	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
00000000002adee8	add	x0, sp, #0x28
00000000002adeec	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
00000000002adef0	add	x0, sp, #0x30
00000000002adef4	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
00000000002adef8	mov	x0, x19
00000000002adefc	ldp	x29, x30, [sp, #0x60]
00000000002adf00	ldp	x20, x19, [sp, #0x50]
00000000002adf04	ldp	x22, x21, [sp, #0x40]
00000000002adf08	add	sp, sp, #0x70
00000000002adf0c	ret
00000000002adf10	mov	x19, x0
00000000002adf14	sub	x0, x29, #0x28
00000000002adf18	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
00000000002adf1c	add	x0, sp, #0x8
00000000002adf20	b	0x2adf2c
00000000002adf24	mov	x19, x0
00000000002adf28	sub	x0, x29, #0x28
00000000002adf2c	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
00000000002adf30	add	x0, sp, #0x10
00000000002adf34	b	0x2adf40
00000000002adf38	mov	x19, x0
00000000002adf3c	sub	x0, x29, #0x28
00000000002adf40	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
00000000002adf44	add	x0, sp, #0x18
00000000002adf48	b	0x2adf54
00000000002adf4c	mov	x19, x0
00000000002adf50	sub	x0, x29, #0x28
00000000002adf54	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
00000000002adf58	add	x0, sp, #0x20
00000000002adf5c	b	0x2adf68
00000000002adf60	mov	x19, x0
00000000002adf64	sub	x0, x29, #0x28
00000000002adf68	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
00000000002adf6c	add	x0, sp, #0x28
00000000002adf70	b	0x2adf7c
00000000002adf74	mov	x19, x0
00000000002adf78	sub	x0, x29, #0x28
00000000002adf7c	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
00000000002adf80	add	x0, sp, #0x30
00000000002adf84	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
00000000002adf88	mov	x0, x19
00000000002adf8c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cceMonomerTemplate::GetSMILES() const`

- **符号原名**：`__ZNK18cceMonomerTemplate9GetSMILESEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：180 行

```asm
00000000002ad110	sub	sp, sp, #0x180
00000000002ad114	stp	x28, x27, [sp, #0x120]
00000000002ad118	stp	x26, x25, [sp, #0x130]
00000000002ad11c	stp	x24, x23, [sp, #0x140]
00000000002ad120	stp	x22, x21, [sp, #0x150]
00000000002ad124	stp	x20, x19, [sp, #0x160]
00000000002ad128	stp	x29, x30, [sp, #0x170]
00000000002ad12c	add	x29, sp, #0x170
00000000002ad130	mov	x21, x0
00000000002ad134	ldrsb	w8, [x0, #0x177]
00000000002ad138	tbnz	w8, #0x1f, 0x2ad144
00000000002ad13c	and	x8, x8, #0xff
00000000002ad140	b	0x2ad148
00000000002ad144	ldr	x8, [x21, #0x168]
00000000002ad148	add	x20, x21, #0x160
00000000002ad14c	cbnz	x8, 0x2ad310
00000000002ad150	sub	x23, x29, #0x60
00000000002ad154	sub	x8, x29, #0x60
00000000002ad158	mov	x0, x21
00000000002ad15c	bl	__ZNK18cceMonomerTemplate41GetStructureWithAttachmentPointsAsRGroupsEv
00000000002ad160	ldur	x1, [x29, #-0x60]
00000000002ad164	cbz	x1, 0x2ad308
00000000002ad168	add	x0, sp, #0x78
00000000002ad16c	mov	w2, #0x0
00000000002ad170	mov	w3, #0xff
00000000002ad174	bl	__ZN6CdxMolC1EPK11CDXDocument17TransferOwnershipi
00000000002ad178	add	x0, sp, #0x78
00000000002ad17c	mov	w1, #0x1
00000000002ad180	bl	__ZN6CdxMol18TakeOwnershipOfMolEb
00000000002ad184	cbz	x0, 0x2ad1a8
00000000002ad188	adrp	x1, 1813 ; 0x9c2000
00000000002ad18c	add	x1, x1, #0x98
00000000002ad190	adrp	x2, 1832 ; 0x9d5000
00000000002ad194	add	x2, x2, #0xc68
00000000002ad198	mov	x3, #0x0
00000000002ad19c	bl	0x889340 ; symbol stub for: ___dynamic_cast
00000000002ad1a0	mov	x19, x0
00000000002ad1a4	b	0x2ad1ac
00000000002ad1a8	mov	x19, #0x0
00000000002ad1ac	add	x8, sp, #0x60
00000000002ad1b0	mov	x0, x19
00000000002ad1b4	mov	w1, #0x0
00000000002ad1b8	mov	x2, #0x0
00000000002ad1bc	bl	__Z13ccMolToSmilesRK20ccMoleculeOrReactionjPP5ccErr
00000000002ad1c0	add	x8, sp, #0x48
00000000002ad1c4	add	x8, x8, #0x8
00000000002ad1c8	stp	xzr, xzr, [sp, #0x50]
00000000002ad1cc	str	x8, [sp, #0x48]
00000000002ad1d0	ldr	x25, [x21, #0xc0]
00000000002ad1d4	add	x24, x21, #0xc8
00000000002ad1d8	cmp	x25, x24
00000000002ad1dc	b.eq	0x2ad288
00000000002ad1e0	add	x8, sp, #0x8
00000000002ad1e4	add	x22, x8, #0x8
00000000002ad1e8	add	x0, x25, #0x38
00000000002ad1ec	add	x8, sp, #0x8
00000000002ad1f0	bl	__ZNK28cceMonomerTemplateAttachment12GetStructureEv
00000000002ad1f4	ldr	x26, [sp, #0x8]
00000000002ad1f8	ldrsb	w8, [x25, #0x37]
00000000002ad1fc	tbnz	w8, #0x1f, 0x2ad218
00000000002ad200	add	x8, x25, #0x20
00000000002ad204	ldr	q0, [x8]
00000000002ad208	str	q0, [sp, #0x20]
00000000002ad20c	ldr	x8, [x8, #0x10]
00000000002ad210	str	x8, [sp, #0x30]
00000000002ad214	b	0x2ad224
00000000002ad218	ldp	x1, x2, [x25, #0x20]
00000000002ad21c	add	x0, sp, #0x20
00000000002ad220	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000002ad224	str	x26, [sp, #0x38]
00000000002ad228	add	x0, sp, #0x48
00000000002ad22c	add	x1, sp, #0x20
00000000002ad230	add	x2, sp, #0x20
00000000002ad234	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEPK11CDXDocumentEENS_19__map_value_compareIS7_SB_NS_4lessIS7_EELb1EEENS5_ISB_EEE25__emplace_unique_key_argsIS7_JNS_4pairIS7_SA_EEEEENSJ_INS_15__tree_iteratorISB_PNS_11__tree_nodeISB_PvEElEEbEERKT_DpOT0_
00000000002ad238	ldrsb	w8, [sp, #0x37]
00000000002ad23c	tbz	w8, #0x1f, 0x2ad248
00000000002ad240	ldr	x0, [sp, #0x20]
00000000002ad244	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002ad248	mov	x0, x22
00000000002ad24c	bl	__ZN5boost6detail12shared_countD2Ev
00000000002ad250	ldr	x9, [x25, #0x8]
00000000002ad254	cbz	x9, 0x2ad268
00000000002ad258	mov	x8, x9
00000000002ad25c	ldr	x9, [x9]
00000000002ad260	cbnz	x9, 0x2ad258
00000000002ad264	b	0x2ad27c
00000000002ad268	ldr	x8, [x25, #0x10]
00000000002ad26c	ldr	x9, [x8]
00000000002ad270	cmp	x9, x25
00000000002ad274	mov	x25, x8
00000000002ad278	b.ne	0x2ad268
00000000002ad27c	mov	x25, x8
00000000002ad280	cmp	x8, x24
00000000002ad284	b.ne	0x2ad1e8
00000000002ad288	add	x0, sp, #0x20
00000000002ad28c	add	x1, sp, #0x60
00000000002ad290	bl	__ZN22ccSmilesExtendedEditorC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000002ad294	add	x8, sp, #0x8
00000000002ad298	add	x0, sp, #0x20
00000000002ad29c	add	x1, sp, #0x48
00000000002ad2a0	bl	__ZNK22ccSmilesExtendedEditor42ConvertToHELMSpecificMonomerExtendedSmilesERKNSt3__13mapINS0_12basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEPK11CDXDocumentNS0_4lessIS7_EENS5_INS0_4pairIKS7_SA_EEEEEE
00000000002ad2a4	ldrsb	w8, [x21, #0x177]
00000000002ad2a8	tbz	w8, #0x1f, 0x2ad2b4
00000000002ad2ac	ldr	x0, [x20]
00000000002ad2b0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002ad2b4	ldur	q0, [sp, #0x8]
00000000002ad2b8	str	q0, [x20]
00000000002ad2bc	ldr	x8, [sp, #0x18]
00000000002ad2c0	str	x8, [x20, #0x10]
00000000002ad2c4	ldrsb	w8, [sp, #0x37]
00000000002ad2c8	tbz	w8, #0x1f, 0x2ad2d4
00000000002ad2cc	ldr	x0, [sp, #0x20]
00000000002ad2d0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002ad2d4	ldr	x1, [sp, #0x50]
00000000002ad2d8	add	x0, sp, #0x48
00000000002ad2dc	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEPK11CDXDocumentEENS_19__map_value_compareIS7_SB_NS_4lessIS7_EELb1EEENS5_ISB_EEE7destroyEPNS_11__tree_nodeISB_PvEE
00000000002ad2e0	ldrsb	w8, [sp, #0x77]
00000000002ad2e4	tbz	w8, #0x1f, 0x2ad2f0
00000000002ad2e8	ldr	x0, [sp, #0x60]
00000000002ad2ec	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002ad2f0	ldr	x8, [x19]
00000000002ad2f4	ldr	x8, [x8, #0x8]
00000000002ad2f8	mov	x0, x19
00000000002ad2fc	blr	x8
00000000002ad300	add	x0, sp, #0x78
00000000002ad304	bl	__ZN6CdxMolD1Ev
00000000002ad308	add	x0, x23, #0x8
00000000002ad30c	bl	__ZN5boost6detail12shared_countD2Ev
00000000002ad310	mov	x0, x20
00000000002ad314	ldp	x29, x30, [sp, #0x170]
00000000002ad318	ldp	x20, x19, [sp, #0x160]
00000000002ad31c	ldp	x22, x21, [sp, #0x150]
00000000002ad320	ldp	x24, x23, [sp, #0x140]
00000000002ad324	ldp	x26, x25, [sp, #0x130]
00000000002ad328	ldp	x28, x27, [sp, #0x120]
00000000002ad32c	add	sp, sp, #0x180
00000000002ad330	ret
00000000002ad334	mov	x20, x0
00000000002ad338	ldrsb	w8, [sp, #0x37]
00000000002ad33c	tbz	w8, #0x1f, 0x2ad394
00000000002ad340	ldr	x0, [sp, #0x20]
00000000002ad344	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002ad348	b	0x2ad394
00000000002ad34c	b	0x2ad390
00000000002ad350	mov	x20, x0
00000000002ad354	b	0x2ad3b0
00000000002ad358	mov	x20, x0
00000000002ad35c	b	0x2ad3c4
00000000002ad360	mov	x20, x0
00000000002ad364	b	0x2ad3cc
00000000002ad368	mov	x20, x0
00000000002ad36c	b	0x2ad384
00000000002ad370	mov	x20, x0
00000000002ad374	ldrsb	w8, [sp, #0x37]
00000000002ad378	tbz	w8, #0x1f, 0x2ad384
00000000002ad37c	ldr	x0, [sp, #0x20]
00000000002ad380	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002ad384	mov	x0, x22
00000000002ad388	bl	__ZN5boost6detail12shared_countD2Ev
00000000002ad38c	b	0x2ad394
00000000002ad390	mov	x20, x0
00000000002ad394	ldr	x1, [sp, #0x50]
00000000002ad398	add	x0, sp, #0x48
00000000002ad39c	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEPK11CDXDocumentEENS_19__map_value_compareIS7_SB_NS_4lessIS7_EELb1EEENS5_ISB_EEE7destroyEPNS_11__tree_nodeISB_PvEE
00000000002ad3a0	ldrsb	w8, [sp, #0x77]
00000000002ad3a4	tbz	w8, #0x1f, 0x2ad3b0
00000000002ad3a8	ldr	x0, [sp, #0x60]
00000000002ad3ac	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002ad3b0	cbz	x19, 0x2ad3c4
00000000002ad3b4	ldr	x8, [x19]
00000000002ad3b8	ldr	x8, [x8, #0x8]
00000000002ad3bc	mov	x0, x19
00000000002ad3c0	blr	x8
00000000002ad3c4	add	x0, sp, #0x78
00000000002ad3c8	bl	__ZN6CdxMolD1Ev
00000000002ad3cc	sub	x8, x29, #0x60
00000000002ad3d0	add	x0, x8, #0x8
00000000002ad3d4	bl	__ZN5boost6detail12shared_countD2Ev
00000000002ad3d8	mov	x0, x20
00000000002ad3dc	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cceMonomerTemplate::SetTopologyType(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN18cceMonomerTemplate15SetTopologyTypeERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：170 行

```asm
00000000002ac714	sub	sp, sp, #0xe0
00000000002ac718	stp	x22, x21, [sp, #0xb0]
00000000002ac71c	stp	x20, x19, [sp, #0xc0]
00000000002ac720	stp	x29, x30, [sp, #0xd0]
00000000002ac724	add	x29, sp, #0xd0
00000000002ac728	mov	x19, x1
00000000002ac72c	mov	x20, x0
00000000002ac730	adrp	x8, 1784 ; 0x9a4000
00000000002ac734	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000002ac738	ldr	x8, [x8]
00000000002ac73c	stur	x8, [x29, #-0x28]
00000000002ac740	adrp	x8, 1854 ; 0x9ea000
00000000002ac744	add	x8, x8, #0xe0
00000000002ac748	ldaprb	w8, [x8]
00000000002ac74c	tbz	w8, #0x0, 0x2ac7a8
00000000002ac750	adrp	x0, 1854 ; 0x9ea000
00000000002ac754	add	x0, x0, #0xc8
00000000002ac758	mov	x1, x19
00000000002ac75c	bl	__ZNKSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE20TemplateTopologyTypeEENS_19__map_value_compareIS7_S9_NS_4lessIS7_EELb1EEENS5_IS9_EEE14__count_uniqueIS7_EEmRKT_
00000000002ac760	cbz	x0, 0x2ac8b8
00000000002ac764	adrp	x0, 1854 ; 0x9ea000
00000000002ac768	add	x0, x0, #0xc8
00000000002ac76c	mov	x1, x19
00000000002ac770	bl	__ZNSt3__13mapINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE20TemplateTopologyTypeNS_4lessIS6_EENS4_INS_4pairIKS6_S7_EEEEE2atERSB_
00000000002ac774	ldr	w8, [x0]
00000000002ac778	str	w8, [x20, #0x100]
00000000002ac77c	ldur	x8, [x29, #-0x28]
00000000002ac780	adrp	x9, 1784 ; 0x9a4000
00000000002ac784	ldr	x9, [x9, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000002ac788	ldr	x9, [x9]
00000000002ac78c	cmp	x9, x8
00000000002ac790	b.ne	0x2ac908
00000000002ac794	ldp	x29, x30, [sp, #0xd0]
00000000002ac798	ldp	x20, x19, [sp, #0xc0]
00000000002ac79c	ldp	x22, x21, [sp, #0xb0]
00000000002ac7a0	add	sp, sp, #0xe0
00000000002ac7a4	ret
00000000002ac7a8	adrp	x0, 1854 ; 0x9ea000
00000000002ac7ac	add	x0, x0, #0xe0
00000000002ac7b0	bl	0x889310 ; symbol stub for: ___cxa_guard_acquire
00000000002ac7b4	cbz	w0, 0x2ac750
00000000002ac7b8	adrp	x1, 1641 ; 0x915000
00000000002ac7bc	add	x1, x1, #0x406 ; literal pool for: "alpha"
00000000002ac7c0	add	x21, sp, #0x8
00000000002ac7c4	add	x0, sp, #0x8
00000000002ac7c8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002ac7cc	mov	w8, #0x1
00000000002ac7d0	str	w8, [sp, #0x20]
00000000002ac7d4	add	x21, x21, #0x20
00000000002ac7d8	adrp	x1, 1641 ; 0x915000
00000000002ac7dc	add	x1, x1, #0x40f ; literal pool for: "beta"
00000000002ac7e0	mov	x0, x21
00000000002ac7e4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002ac7e8	mov	w8, #0x2
00000000002ac7ec	str	w8, [sp, #0x40]
00000000002ac7f0	add	x22, sp, #0x8
00000000002ac7f4	add	x21, x22, #0x40
00000000002ac7f8	adrp	x1, 1641 ; 0x915000
00000000002ac7fc	add	x1, x1, #0x4b3 ; literal pool for: "gamma"
00000000002ac800	mov	x0, x21
00000000002ac804	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002ac808	mov	w8, #0x4
00000000002ac80c	str	w8, [sp, #0x60]
00000000002ac810	add	x21, x22, #0x60
00000000002ac814	adrp	x1, 1652 ; 0x920000
00000000002ac818	add	x1, x1, #0x6c0 ; literal pool for: "undetermined"
00000000002ac81c	mov	x0, x21
00000000002ac820	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002ac824	mov	w8, #0x8
00000000002ac828	str	w8, [sp, #0x80]
00000000002ac82c	add	x8, sp, #0x8
00000000002ac830	add	x21, x8, #0x80
00000000002ac834	adrp	x1, 1652 ; 0x920000
00000000002ac838	add	x1, x1, #0x6cd ; literal pool for: "all"
00000000002ac83c	mov	x0, x21
00000000002ac840	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002ac844	mov	w8, #0xf
00000000002ac848	str	w8, [sp, #0xa0]
00000000002ac84c	adrp	x0, 1854 ; 0x9ea000
00000000002ac850	add	x0, x0, #0xc8
00000000002ac854	add	x21, sp, #0x8
00000000002ac858	add	x1, sp, #0x8
00000000002ac85c	mov	x3, sp
00000000002ac860	mov	w2, #0x5
00000000002ac864	bl	__ZNSt3__13mapINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE20TemplateTopologyTypeNS_4lessIS6_EENS4_INS_4pairIKS6_S7_EEEEEC2B8ue170006ESt16initializer_listISC_ERKS9_
00000000002ac868	mov	x22, #0x0
00000000002ac86c	add	x8, x21, x22
00000000002ac870	ldrsb	w9, [x8, #0x97]
00000000002ac874	tbz	w9, #0x1f, 0x2ac880
00000000002ac878	ldr	x0, [x8, #0x80]
00000000002ac87c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002ac880	sub	x22, x22, #0x20
00000000002ac884	cmn	x22, #0xa0
00000000002ac888	b.ne	0x2ac86c
00000000002ac88c	adrp	x0, 7 ; 0x2b3000
00000000002ac890	add	x0, x0, #0x2dc
00000000002ac894	adrp	x1, 1854 ; 0x9ea000
00000000002ac898	add	x1, x1, #0xc8
00000000002ac89c	adrp	x2, -684 ; 0x0
00000000002ac8a0	add	x2, x2, #0x0
00000000002ac8a4	bl	0x8892bc ; symbol stub for: ___cxa_atexit
00000000002ac8a8	adrp	x0, 1854 ; 0x9ea000
00000000002ac8ac	add	x0, x0, #0xe0
00000000002ac8b0	bl	0x88931c ; symbol stub for: ___cxa_guard_release
00000000002ac8b4	b	0x2ac750
00000000002ac8b8	mov	w0, #0x10
00000000002ac8bc	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
00000000002ac8c0	mov	x20, x0
00000000002ac8c4	adrp	x0, 1652 ; 0x920000
00000000002ac8c8	add	x0, x0, #0x6d1 ; literal pool for: "Incorrect topology type string: "
00000000002ac8cc	add	x8, sp, #0x8
00000000002ac8d0	mov	x1, x19
00000000002ac8d4	bl	0x8891e4 ; symbol stub for: __ZNSt3__1plIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_12basic_stringIT_T0_T1_EEPKS6_RKS9_
00000000002ac8d8	mov	w21, #0x1
00000000002ac8dc	add	x1, sp, #0x8
00000000002ac8e0	mov	x0, x20
00000000002ac8e4	bl	0x888c38 ; symbol stub for: __ZNSt13runtime_errorC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000002ac8e8	mov	w21, #0x0
00000000002ac8ec	adrp	x1, 1784 ; 0x9a4000
00000000002ac8f0	ldr	x1, [x1, #0x9c8] ; literal pool symbol address: __ZTISt13runtime_error
00000000002ac8f4	adrp	x2, 1784 ; 0x9a4000
00000000002ac8f8	ldr	x2, [x2, #0x460] ; literal pool symbol address: __ZNSt13runtime_errorD1Ev
00000000002ac8fc	mov	x0, x20
00000000002ac900	bl	0x889334 ; symbol stub for: ___cxa_throw
00000000002ac904	brk	#0x1
00000000002ac908	bl	0x8893a0 ; symbol stub for: ___stack_chk_fail
00000000002ac90c	mov	x19, x0
00000000002ac910	mov	x20, #0x0
00000000002ac914	add	x8, x21, x20
00000000002ac918	ldrsb	w9, [x8, #0x97]
00000000002ac91c	tbz	w9, #0x1f, 0x2ac928
00000000002ac920	ldr	x0, [x8, #0x80]
00000000002ac924	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002ac928	sub	x20, x20, #0x20
00000000002ac92c	cmn	x20, #0xa0
00000000002ac930	b.ne	0x2ac914
00000000002ac934	b	0x2ac974
00000000002ac938	b	0x2ac944
00000000002ac93c	b	0x2ac944
00000000002ac940	b	0x2ac944
00000000002ac944	mov	x19, x0
00000000002ac948	add	x20, sp, #0x8
00000000002ac94c	sub	x22, x21, #0x20
00000000002ac950	ldursb	w8, [x21, #-0x9]
00000000002ac954	tbz	w8, #0x1f, 0x2ac960
00000000002ac958	ldur	x0, [x21, #-0x20]
00000000002ac95c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002ac960	mov	x21, x22
00000000002ac964	cmp	x22, x20
00000000002ac968	b.ne	0x2ac94c
00000000002ac96c	b	0x2ac974
00000000002ac970	mov	x19, x0
00000000002ac974	adrp	x0, 1854 ; 0x9ea000
00000000002ac978	add	x0, x0, #0xe0
00000000002ac97c	bl	0x889304 ; symbol stub for: ___cxa_guard_abort
00000000002ac980	b	0x2ac9b4
00000000002ac984	mov	x19, x0
00000000002ac988	ldrsb	w8, [sp, #0x1f]
00000000002ac98c	tbz	w8, #0x1f, 0x2ac9a0
00000000002ac990	ldr	x0, [sp, #0x8]
00000000002ac994	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002ac998	tbnz	w21, #0x0, 0x2ac9ac
00000000002ac99c	b	0x2ac9b4
00000000002ac9a0	cbnz	w21, 0x2ac9ac
00000000002ac9a4	b	0x2ac9b4
00000000002ac9a8	mov	x19, x0
00000000002ac9ac	mov	x0, x20
00000000002ac9b0	bl	0x8892ec ; symbol stub for: ___cxa_free_exception
00000000002ac9b4	mov	x0, x19
00000000002ac9b8	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cceMonomerTemplate::SetStereoType(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN18cceMonomerTemplate13SetStereoTypeERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：161 行

```asm
00000000002ac9fc	sub	sp, sp, #0xc0
00000000002aca00	stp	x22, x21, [sp, #0x90]
00000000002aca04	stp	x20, x19, [sp, #0xa0]
00000000002aca08	stp	x29, x30, [sp, #0xb0]
00000000002aca0c	add	x29, sp, #0xb0
00000000002aca10	mov	x19, x1
00000000002aca14	mov	x20, x0
00000000002aca18	adrp	x8, 1784 ; 0x9a4000
00000000002aca1c	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000002aca20	ldr	x8, [x8]
00000000002aca24	stur	x8, [x29, #-0x28]
00000000002aca28	adrp	x8, 1854 ; 0x9ea000
00000000002aca2c	add	x8, x8, #0x100
00000000002aca30	ldaprb	w8, [x8]
00000000002aca34	tbz	w8, #0x0, 0x2aca90
00000000002aca38	adrp	x0, 1854 ; 0x9ea000
00000000002aca3c	add	x0, x0, #0xe8
00000000002aca40	mov	x1, x19
00000000002aca44	bl	__ZNKSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE18TemplateStereoTypeEENS_19__map_value_compareIS7_S9_NS_4lessIS7_EELb1EEENS5_IS9_EEE14__count_uniqueIS7_EEmRKT_
00000000002aca48	cbz	x0, 0x2acb80
00000000002aca4c	adrp	x0, 1854 ; 0x9ea000
00000000002aca50	add	x0, x0, #0xe8
00000000002aca54	mov	x1, x19
00000000002aca58	bl	__ZNSt3__13mapINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE18TemplateStereoTypeNS_4lessIS6_EENS4_INS_4pairIKS6_S7_EEEEE2atERSB_
00000000002aca5c	ldr	w8, [x0]
00000000002aca60	str	w8, [x20, #0x104]
00000000002aca64	ldur	x8, [x29, #-0x28]
00000000002aca68	adrp	x9, 1784 ; 0x9a4000
00000000002aca6c	ldr	x9, [x9, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000002aca70	ldr	x9, [x9]
00000000002aca74	cmp	x9, x8
00000000002aca78	b.ne	0x2acbd0
00000000002aca7c	ldp	x29, x30, [sp, #0xb0]
00000000002aca80	ldp	x20, x19, [sp, #0xa0]
00000000002aca84	ldp	x22, x21, [sp, #0x90]
00000000002aca88	add	sp, sp, #0xc0
00000000002aca8c	ret
00000000002aca90	adrp	x0, 1854 ; 0x9ea000
00000000002aca94	add	x0, x0, #0x100
00000000002aca98	bl	0x889310 ; symbol stub for: ___cxa_guard_acquire
00000000002aca9c	cbz	w0, 0x2aca38
00000000002acaa0	adrp	x1, 1651 ; 0x91f000
00000000002acaa4	add	x1, x1, #0xa0b ; literal pool for: "l"
00000000002acaa8	add	x21, sp, #0x8
00000000002acaac	add	x0, sp, #0x8
00000000002acab0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002acab4	mov	w8, #0x1
00000000002acab8	str	w8, [sp, #0x20]
00000000002acabc	add	x21, x21, #0x20
00000000002acac0	adrp	x1, 1645 ; 0x919000
00000000002acac4	add	x1, x1, #0x870 ; literal pool for: "d"
00000000002acac8	mov	x0, x21
00000000002acacc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002acad0	mov	w8, #0x2
00000000002acad4	str	w8, [sp, #0x40]
00000000002acad8	add	x22, sp, #0x8
00000000002acadc	add	x21, x22, #0x40
00000000002acae0	adrp	x1, 1652 ; 0x920000
00000000002acae4	add	x1, x1, #0x6c0 ; literal pool for: "undetermined"
00000000002acae8	mov	x0, x21
00000000002acaec	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002acaf0	mov	w8, #0x4
00000000002acaf4	str	w8, [sp, #0x60]
00000000002acaf8	add	x21, x22, #0x60
00000000002acafc	adrp	x1, 1652 ; 0x920000
00000000002acb00	add	x1, x1, #0x6cd ; literal pool for: "all"
00000000002acb04	mov	x0, x21
00000000002acb08	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002acb0c	mov	w8, #0x7
00000000002acb10	str	w8, [sp, #0x80]
00000000002acb14	adrp	x0, 1854 ; 0x9ea000
00000000002acb18	add	x0, x0, #0xe8
00000000002acb1c	add	x21, sp, #0x8
00000000002acb20	add	x1, sp, #0x8
00000000002acb24	mov	x3, sp
00000000002acb28	mov	w2, #0x4
00000000002acb2c	bl	__ZNSt3__13mapINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE18TemplateStereoTypeNS_4lessIS6_EENS4_INS_4pairIKS6_S7_EEEEEC2B8ue170006ESt16initializer_listISC_ERKS9_
00000000002acb30	mov	x22, #0x0
00000000002acb34	add	x8, x21, x22
00000000002acb38	ldrsb	w9, [x8, #0x77]
00000000002acb3c	tbz	w9, #0x1f, 0x2acb48
00000000002acb40	ldr	x0, [x8, #0x60]
00000000002acb44	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002acb48	sub	x22, x22, #0x20
00000000002acb4c	cmn	x22, #0x80
00000000002acb50	b.ne	0x2acb34
00000000002acb54	adrp	x0, 7 ; 0x2b3000
00000000002acb58	add	x0, x0, #0x880
00000000002acb5c	adrp	x1, 1854 ; 0x9ea000
00000000002acb60	add	x1, x1, #0xe8
00000000002acb64	adrp	x2, -684 ; 0x0
00000000002acb68	add	x2, x2, #0x0
00000000002acb6c	bl	0x8892bc ; symbol stub for: ___cxa_atexit
00000000002acb70	adrp	x0, 1854 ; 0x9ea000
00000000002acb74	add	x0, x0, #0x100
00000000002acb78	bl	0x88931c ; symbol stub for: ___cxa_guard_release
00000000002acb7c	b	0x2aca38
00000000002acb80	mov	w0, #0x10
00000000002acb84	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
00000000002acb88	mov	x20, x0
00000000002acb8c	adrp	x0, 1652 ; 0x920000
00000000002acb90	add	x0, x0, #0x6f2 ; literal pool for: "Incorrect stereo type string: "
00000000002acb94	add	x8, sp, #0x8
00000000002acb98	mov	x1, x19
00000000002acb9c	bl	0x8891e4 ; symbol stub for: __ZNSt3__1plIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_12basic_stringIT_T0_T1_EEPKS6_RKS9_
00000000002acba0	mov	w21, #0x1
00000000002acba4	add	x1, sp, #0x8
00000000002acba8	mov	x0, x20
00000000002acbac	bl	0x888c38 ; symbol stub for: __ZNSt13runtime_errorC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000002acbb0	mov	w21, #0x0
00000000002acbb4	adrp	x1, 1784 ; 0x9a4000
00000000002acbb8	ldr	x1, [x1, #0x9c8] ; literal pool symbol address: __ZTISt13runtime_error
00000000002acbbc	adrp	x2, 1784 ; 0x9a4000
00000000002acbc0	ldr	x2, [x2, #0x460] ; literal pool symbol address: __ZNSt13runtime_errorD1Ev
00000000002acbc4	mov	x0, x20
00000000002acbc8	bl	0x889334 ; symbol stub for: ___cxa_throw
00000000002acbcc	brk	#0x1
00000000002acbd0	bl	0x8893a0 ; symbol stub for: ___stack_chk_fail
00000000002acbd4	mov	x19, x0
00000000002acbd8	mov	x20, #0x0
00000000002acbdc	add	x8, x21, x20
00000000002acbe0	ldrsb	w9, [x8, #0x77]
00000000002acbe4	tbz	w9, #0x1f, 0x2acbf0
00000000002acbe8	ldr	x0, [x8, #0x60]
00000000002acbec	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002acbf0	sub	x20, x20, #0x20
00000000002acbf4	cmn	x20, #0x80
00000000002acbf8	b.ne	0x2acbdc
00000000002acbfc	b	0x2acc38
00000000002acc00	b	0x2acc08
00000000002acc04	b	0x2acc08
00000000002acc08	mov	x19, x0
00000000002acc0c	add	x20, sp, #0x8
00000000002acc10	sub	x22, x21, #0x20
00000000002acc14	ldursb	w8, [x21, #-0x9]
00000000002acc18	tbz	w8, #0x1f, 0x2acc24
00000000002acc1c	ldur	x0, [x21, #-0x20]
00000000002acc20	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002acc24	mov	x21, x22
00000000002acc28	cmp	x22, x20
00000000002acc2c	b.ne	0x2acc10
00000000002acc30	b	0x2acc38
00000000002acc34	mov	x19, x0
00000000002acc38	adrp	x0, 1854 ; 0x9ea000
00000000002acc3c	add	x0, x0, #0x100
00000000002acc40	bl	0x889304 ; symbol stub for: ___cxa_guard_abort
00000000002acc44	b	0x2acc78
00000000002acc48	mov	x19, x0
00000000002acc4c	ldrsb	w8, [sp, #0x1f]
00000000002acc50	tbz	w8, #0x1f, 0x2acc64
00000000002acc54	ldr	x0, [sp, #0x8]
00000000002acc58	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002acc5c	tbnz	w21, #0x0, 0x2acc70
00000000002acc60	b	0x2acc78
00000000002acc64	cbnz	w21, 0x2acc70
00000000002acc68	b	0x2acc78
00000000002acc6c	mov	x19, x0
00000000002acc70	mov	x0, x20
00000000002acc74	bl	0x8892ec ; symbol stub for: ___cxa_free_exception
00000000002acc78	mov	x0, x19
00000000002acc7c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cceMonomerTemplate::UpdateAttachmentPoint(cceMonomerTemplateAttachment const&)`

- **符号原名**：`__ZN18cceMonomerTemplate21UpdateAttachmentPointERK28cceMonomerTemplateAttachment`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：142 行

```asm
00000000002ad5e4	sub	sp, sp, #0x100
00000000002ad5e8	stp	x22, x21, [sp, #0xd0]
00000000002ad5ec	stp	x20, x19, [sp, #0xe0]
00000000002ad5f0	stp	x29, x30, [sp, #0xf0]
00000000002ad5f4	add	x29, sp, #0xf0
00000000002ad5f8	mov	x21, x1
00000000002ad5fc	mov	x19, x0
00000000002ad600	ldrsb	w8, [x1, #0x1f]
00000000002ad604	tbnz	w8, #0x1f, 0x2ad620
00000000002ad608	add	x8, x21, #0x8
00000000002ad60c	ldr	q0, [x8]
00000000002ad610	stur	q0, [x29, #-0x50]
00000000002ad614	ldr	x8, [x8, #0x10]
00000000002ad618	stur	x8, [x29, #-0x40]
00000000002ad61c	b	0x2ad62c
00000000002ad620	ldp	x1, x2, [x21, #0x8]
00000000002ad624	sub	x0, x29, #0x50
00000000002ad628	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000002ad62c	add	x20, x19, #0xc0
00000000002ad630	sub	x1, x29, #0x50
00000000002ad634	mov	x0, x20
00000000002ad638	bl	__ZNKSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE28cceMonomerTemplateAttachmentEENS_19__map_value_compareIS7_S9_22cceRGroupNumStringLessLb1EEENS5_IS9_EEE4findIS7_EENS_21__tree_const_iteratorIS9_PNS_11__tree_nodeIS9_PvEElEERKT_
00000000002ad63c	add	x8, x19, #0xc8
00000000002ad640	cmp	x8, x0
00000000002ad644	b.eq	0x2ad768
00000000002ad648	mov	x0, sp
00000000002ad64c	mov	x1, x21
00000000002ad650	bl	__ZN28cceMonomerTemplateAttachmentC2ERKS_
00000000002ad654	mov	x0, sp
00000000002ad658	mov	x1, x19
00000000002ad65c	bl	__ZN28cceMonomerTemplateAttachment16SetSourceMonomerERK18cceMonomerTemplate
00000000002ad660	sub	x8, x29, #0x50
00000000002ad664	stur	x8, [x29, #-0x28]
00000000002ad668	adrp	x2, 1783 ; 0x9a4000
00000000002ad66c	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000002ad670	sub	x1, x29, #0x50
00000000002ad674	sub	x3, x29, #0x28
00000000002ad678	sub	x4, x29, #0x30
00000000002ad67c	mov	x0, x20
00000000002ad680	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE28cceMonomerTemplateAttachmentEENS_19__map_value_compareIS7_S9_22cceRGroupNumStringLessLb1EEENS5_IS9_EEE25__emplace_unique_key_argsIS7_JRKNS_21piecewise_construct_tENS_5tupleIJRKS7_EEENSJ_IJEEEEEENS_4pairINS_15__tree_iteratorIS9_PNS_11__tree_nodeIS9_PvEElEEbEERKT_DpOT0_
00000000002ad684	mov	x19, x0
00000000002ad688	ldr	x8, [sp]
00000000002ad68c	str	x8, [x0, #0x38]
00000000002ad690	add	x0, x0, #0x40
00000000002ad694	mov	x20, sp
00000000002ad698	add	x1, x20, #0x8
00000000002ad69c	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000002ad6a0	add	x0, x19, #0x58
00000000002ad6a4	add	x1, x20, #0x20
00000000002ad6a8	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000002ad6ac	add	x0, x19, #0x70
00000000002ad6b0	mov	x20, sp
00000000002ad6b4	add	x1, x20, #0x38
00000000002ad6b8	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000002ad6bc	add	x0, x19, #0x88
00000000002ad6c0	add	x1, x20, #0x50
00000000002ad6c4	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000002ad6c8	ldur	q0, [sp, #0x68]
00000000002ad6cc	str	q0, [x19, #0xa0]
00000000002ad6d0	add	x0, x19, #0xb0
00000000002ad6d4	mov	x20, sp
00000000002ad6d8	add	x1, x20, #0x78
00000000002ad6dc	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000002ad6e0	add	x0, x19, #0xc8
00000000002ad6e4	add	x1, x20, #0x90
00000000002ad6e8	bl	__ZN5boost10shared_ptrIK11CDXDocumentEaSERKS3_
00000000002ad6ec	add	x0, x20, #0x98
00000000002ad6f0	bl	__ZN5boost6detail12shared_countD2Ev
00000000002ad6f4	ldrsb	w8, [sp, #0x8f]
00000000002ad6f8	tbz	w8, #0x1f, 0x2ad704
00000000002ad6fc	ldr	x0, [sp, #0x78]
00000000002ad700	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002ad704	ldrsb	w8, [sp, #0x67]
00000000002ad708	tbz	w8, #0x1f, 0x2ad714
00000000002ad70c	ldr	x0, [sp, #0x50]
00000000002ad710	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002ad714	ldrsb	w8, [sp, #0x4f]
00000000002ad718	tbz	w8, #0x1f, 0x2ad724
00000000002ad71c	ldr	x0, [sp, #0x38]
00000000002ad720	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002ad724	ldrsb	w8, [sp, #0x37]
00000000002ad728	tbz	w8, #0x1f, 0x2ad734
00000000002ad72c	ldr	x0, [sp, #0x20]
00000000002ad730	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002ad734	ldrsb	w8, [sp, #0x1f]
00000000002ad738	tbz	w8, #0x1f, 0x2ad744
00000000002ad73c	ldr	x0, [sp, #0x8]
00000000002ad740	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002ad744	ldursb	w8, [x29, #-0x39]
00000000002ad748	tbz	w8, #0x1f, 0x2ad754
00000000002ad74c	ldur	x0, [x29, #-0x50]
00000000002ad750	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002ad754	ldp	x29, x30, [sp, #0xf0]
00000000002ad758	ldp	x20, x19, [sp, #0xe0]
00000000002ad75c	ldp	x22, x21, [sp, #0xd0]
00000000002ad760	add	sp, sp, #0x100
00000000002ad764	ret
00000000002ad768	mov	w0, #0x10
00000000002ad76c	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
00000000002ad770	mov	x19, x0
00000000002ad774	adrp	x0, 1651 ; 0x920000
00000000002ad778	add	x0, x0, #0x4d6 ; literal pool for: "The monomer does not have an attachment point "
00000000002ad77c	mov	x8, sp
00000000002ad780	sub	x1, x29, #0x50
00000000002ad784	bl	0x8891e4 ; symbol stub for: __ZNSt3__1plIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_12basic_stringIT_T0_T1_EEPKS6_RKS9_
00000000002ad788	mov	w21, #0x1
00000000002ad78c	mov	x1, sp
00000000002ad790	mov	x0, x19
00000000002ad794	bl	0x888c38 ; symbol stub for: __ZNSt13runtime_errorC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000002ad798	mov	w21, #0x0
00000000002ad79c	adrp	x1, 1783 ; 0x9a4000
00000000002ad7a0	ldr	x1, [x1, #0x9c8] ; literal pool symbol address: __ZTISt13runtime_error
00000000002ad7a4	adrp	x2, 1783 ; 0x9a4000
00000000002ad7a8	ldr	x2, [x2, #0x460] ; literal pool symbol address: __ZNSt13runtime_errorD1Ev
00000000002ad7ac	mov	x0, x19
00000000002ad7b0	bl	0x889334 ; symbol stub for: ___cxa_throw
00000000002ad7b4	brk	#0x1
00000000002ad7b8	mov	x20, x0
00000000002ad7bc	ldrsb	w8, [sp, #0x17]
00000000002ad7c0	tbz	w8, #0x1f, 0x2ad7d4
00000000002ad7c4	ldr	x0, [sp]
00000000002ad7c8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002ad7cc	tbnz	w21, #0x0, 0x2ad7e0
00000000002ad7d0	b	0x2ad804
00000000002ad7d4	cbnz	w21, 0x2ad7e0
00000000002ad7d8	b	0x2ad804
00000000002ad7dc	mov	x20, x0
00000000002ad7e0	mov	x0, x19
00000000002ad7e4	bl	0x8892ec ; symbol stub for: ___cxa_free_exception
00000000002ad7e8	b	0x2ad804
00000000002ad7ec	b	0x2ad7f0
00000000002ad7f0	mov	x20, x0
00000000002ad7f4	b	0x2ad804
00000000002ad7f8	mov	x20, x0
00000000002ad7fc	mov	x0, sp
00000000002ad800	bl	__ZN28cceMonomerTemplateAttachmentD1Ev
00000000002ad804	ldursb	w8, [x29, #-0x39]
00000000002ad808	tbz	w8, #0x1f, 0x2ad814
00000000002ad80c	ldur	x0, [x29, #-0x50]
00000000002ad810	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002ad814	mov	x0, x20
00000000002ad818	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cceMonomerTemplate::IsNaturalAnalogRibose(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN18cceMonomerTemplate21IsNaturalAnalogRiboseERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：139 行

```asm
00000000002ad89c	sub	sp, sp, #0x60
00000000002ad8a0	stp	x24, x23, [sp, #0x20]
00000000002ad8a4	stp	x22, x21, [sp, #0x30]
00000000002ad8a8	stp	x20, x19, [sp, #0x40]
00000000002ad8ac	stp	x29, x30, [sp, #0x50]
00000000002ad8b0	add	x29, sp, #0x50
00000000002ad8b4	mov	x19, x0
00000000002ad8b8	add	x0, sp, #0x10
00000000002ad8bc	bl	0x88913c ; symbol stub for: __ZNSt3__16localeC1Ev
00000000002ad8c0	add	x0, sp, #0x18
00000000002ad8c4	add	x1, sp, #0x10
00000000002ad8c8	bl	0x889130 ; symbol stub for: __ZNSt3__16localeC1ERKS0_
00000000002ad8cc	ldrsb	w8, [x19, #0x17]
00000000002ad8d0	cmp	w8, #0x0
00000000002ad8d4	ldp	x9, x10, [x19]
00000000002ad8d8	csel	x20, x9, x19, lt
00000000002ad8dc	and	x8, x8, #0xff
00000000002ad8e0	csel	x21, x10, x8, lt
00000000002ad8e4	cbz	x21, 0x2ad908
00000000002ad8e8	adrp	x2, 1640 ; 0x915000
00000000002ad8ec	add	x2, x2, #0x4a5 ; literal pool for: "r"
00000000002ad8f0	add	x0, sp, #0x18
00000000002ad8f4	mov	x1, x20
00000000002ad8f8	bl	__ZNK5boost9algorithm9is_iequalclIccEEbRKT_RKT0_
00000000002ad8fc	tbz	w0, #0x0, 0x2ad92c
00000000002ad900	add	x22, x20, #0x1
00000000002ad904	b	0x2ad90c
00000000002ad908	mov	x22, x20
00000000002ad90c	add	x20, x20, x21
00000000002ad910	add	x0, sp, #0x18
00000000002ad914	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
00000000002ad918	cmp	x21, #0x0
00000000002ad91c	ccmp	x22, x20, #0x0, ne
00000000002ad920	b.ne	0x2ad934
00000000002ad924	mov	w19, #0x1
00000000002ad928	b	0x2ada60
00000000002ad92c	add	x0, sp, #0x18
00000000002ad930	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
00000000002ad934	add	x0, sp, #0x8
00000000002ad938	bl	0x88913c ; symbol stub for: __ZNSt3__16localeC1Ev
00000000002ad93c	add	x0, sp, #0x18
00000000002ad940	add	x1, sp, #0x8
00000000002ad944	bl	0x889130 ; symbol stub for: __ZNSt3__16localeC1ERKS0_
00000000002ad948	ldrsb	w8, [x19, #0x17]
00000000002ad94c	cmp	w8, #0x0
00000000002ad950	ldp	x9, x10, [x19]
00000000002ad954	csel	x20, x9, x19, lt
00000000002ad958	and	x8, x8, #0xff
00000000002ad95c	csel	x21, x10, x8, lt
00000000002ad960	cbz	x21, 0x2ad984
00000000002ad964	adrp	x2, 1644 ; 0x919000
00000000002ad968	add	x2, x2, #0x870 ; literal pool for: "d"
00000000002ad96c	add	x0, sp, #0x18
00000000002ad970	mov	x1, x20
00000000002ad974	bl	__ZNK5boost9algorithm9is_iequalclIccEEbRKT_RKT0_
00000000002ad978	tbz	w0, #0x0, 0x2ad9a8
00000000002ad97c	add	x22, x20, #0x1
00000000002ad980	b	0x2ad988
00000000002ad984	mov	x22, x20
00000000002ad988	add	x0, sp, #0x18
00000000002ad98c	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
00000000002ad990	cbz	x21, 0x2ad9b0
00000000002ad994	add	x8, x20, x21
00000000002ad998	cmp	x22, x8
00000000002ad99c	b.ne	0x2ad9b0
00000000002ad9a0	mov	w19, #0x1
00000000002ad9a4	b	0x2ada58
00000000002ad9a8	add	x0, sp, #0x18
00000000002ad9ac	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
00000000002ad9b0	mov	x0, sp
00000000002ad9b4	bl	0x88913c ; symbol stub for: __ZNSt3__16localeC1Ev
00000000002ad9b8	add	x0, sp, #0x18
00000000002ad9bc	mov	x1, sp
00000000002ad9c0	bl	0x889130 ; symbol stub for: __ZNSt3__16localeC1ERKS0_
00000000002ad9c4	ldrsb	w8, [x19, #0x17]
00000000002ad9c8	cmp	w8, #0x0
00000000002ad9cc	ldp	x9, x10, [x19]
00000000002ad9d0	csel	x19, x9, x19, lt
00000000002ad9d4	and	x8, x8, #0xff
00000000002ad9d8	csel	x20, x10, x8, lt
00000000002ad9dc	cbz	x20, 0x2ada28
00000000002ad9e0	mov	x21, #0x0
00000000002ad9e4	cmp	x20, #0x1
00000000002ad9e8	mov	w8, #0x2
00000000002ad9ec	csinc	x22, x8, xzr, ne
00000000002ad9f0	adrp	x23, 1651 ; 0x920000
00000000002ad9f4	add	x23, x23, #0x505 ; literal pool for: "dr"
00000000002ad9f8	add	x2, x23, x21
00000000002ad9fc	add	x1, x19, x21
00000000002ada00	add	x0, sp, #0x18
00000000002ada04	bl	__ZNK5boost9algorithm9is_iequalclIccEEbRKT_RKT0_
00000000002ada08	cbz	w0, 0x2ada44
00000000002ada0c	add	x21, x21, #0x1
00000000002ada10	cmp	x22, x21
00000000002ada14	b.ne	0x2ad9f8
00000000002ada18	cmp	x21, #0x2
00000000002ada1c	cset	w8, eq
00000000002ada20	add	x9, x19, x21
00000000002ada24	b	0x2ada30
00000000002ada28	mov	w8, #0x0
00000000002ada2c	mov	x9, x19
00000000002ada30	add	x10, x19, x20
00000000002ada34	cmp	x9, x10
00000000002ada38	cset	w9, eq
00000000002ada3c	and	w19, w8, w9
00000000002ada40	b	0x2ada48
00000000002ada44	mov	w19, #0x0
00000000002ada48	add	x0, sp, #0x18
00000000002ada4c	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
00000000002ada50	mov	x0, sp
00000000002ada54	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
00000000002ada58	add	x0, sp, #0x8
00000000002ada5c	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
00000000002ada60	add	x0, sp, #0x10
00000000002ada64	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
00000000002ada68	mov	x0, x19
00000000002ada6c	ldp	x29, x30, [sp, #0x50]
00000000002ada70	ldp	x20, x19, [sp, #0x40]
00000000002ada74	ldp	x22, x21, [sp, #0x30]
00000000002ada78	ldp	x24, x23, [sp, #0x20]
00000000002ada7c	add	sp, sp, #0x60
00000000002ada80	ret
00000000002ada84	mov	x19, x0
00000000002ada88	add	x0, sp, #0x18
00000000002ada8c	b	0x2adaac
00000000002ada90	mov	x19, x0
00000000002ada94	add	x0, sp, #0x18
00000000002ada98	b	0x2adab4
00000000002ada9c	mov	x19, x0
00000000002adaa0	add	x0, sp, #0x18
00000000002adaa4	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
00000000002adaa8	mov	x0, sp
00000000002adaac	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
00000000002adab0	add	x0, sp, #0x8
00000000002adab4	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
00000000002adab8	add	x0, sp, #0x10
00000000002adabc	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
00000000002adac0	mov	x0, x19
00000000002adac4	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cceMonomerTemplate::HasInlineGroup(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const`

- **符号原名**：`__ZNK18cceMonomerTemplate14HasInlineGroupERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：116 行

```asm
00000000002b1228	sub	sp, sp, #0x60
00000000002b122c	stp	x24, x23, [sp, #0x20]
00000000002b1230	stp	x22, x21, [sp, #0x30]
00000000002b1234	stp	x20, x19, [sp, #0x40]
00000000002b1238	stp	x29, x30, [sp, #0x50]
00000000002b123c	add	x29, sp, #0x50
00000000002b1240	ldr	x24, [x0, #0xc0]
00000000002b1244	add	x22, x0, #0xc8
00000000002b1248	cmp	x24, x22
00000000002b124c	b.eq	0x2b13b8
00000000002b1250	mov	x19, x1
00000000002b1254	mov	x23, sp
00000000002b1258	ldrsb	w8, [x24, #0x57]
00000000002b125c	tbnz	w8, #0x1f, 0x2b1278
00000000002b1260	add	x8, x24, #0x40
00000000002b1264	ldr	q0, [x8]
00000000002b1268	str	q0, [sp]
00000000002b126c	ldr	x8, [x8, #0x10]
00000000002b1270	str	x8, [sp, #0x10]
00000000002b1274	b	0x2b1284
00000000002b1278	ldp	x1, x2, [x24, #0x40]
00000000002b127c	mov	x0, sp
00000000002b1280	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000002b1284	mov	x20, #0x0
00000000002b1288	ldrsb	w8, [sp, #0x17]
00000000002b128c	tbnz	w8, #0x1f, 0x2b12a4
00000000002b1290	and	x8, x8, #0xff
00000000002b1294	cmp	x20, x8
00000000002b1298	b.hs	0x2b12d8
00000000002b129c	mov	x8, sp
00000000002b12a0	b	0x2b12b4
00000000002b12a4	ldr	x2, [sp, #0x8]
00000000002b12a8	cmp	x20, x2
00000000002b12ac	b.hs	0x2b1330
00000000002b12b0	ldr	x8, [sp]
00000000002b12b4	ldrsb	w0, [x8, x20]
00000000002b12b8	bl	0x8893d0 ; symbol stub for: ___toupper
00000000002b12bc	ldrsb	w8, [sp, #0x17]
00000000002b12c0	ldr	x9, [sp]
00000000002b12c4	cmp	w8, #0x0
00000000002b12c8	csel	x8, x9, x23, lt
00000000002b12cc	strb	w0, [x8, x20]
00000000002b12d0	add	x20, x20, #0x1
00000000002b12d4	b	0x2b1288
00000000002b12d8	ldrb	w9, [x19, #0x17]
00000000002b12dc	sxtb	w10, w9
00000000002b12e0	ldr	x11, [x19, #0x8]
00000000002b12e4	cmp	w10, #0x0
00000000002b12e8	csel	x9, x11, x9, lt
00000000002b12ec	cmp	x9, x8
00000000002b12f0	b.ne	0x2b1380
00000000002b12f4	cbz	w8, 0x2b13c0
00000000002b12f8	mov	x9, #0x0
00000000002b12fc	ldr	x11, [x19]
00000000002b1300	cmp	w10, #0x0
00000000002b1304	csel	x10, x11, x19, lt
00000000002b1308	sub	x8, x8, #0x1
00000000002b130c	ldrb	w11, [x23, x9]
00000000002b1310	ldrb	w12, [x10, x9]
00000000002b1314	cmp	w11, w12
00000000002b1318	ccmp	x8, x9, #0x4, eq
00000000002b131c	add	x9, x9, #0x1
00000000002b1320	b.ne	0x2b130c
00000000002b1324	cmp	w11, w12
00000000002b1328	b.ne	0x2b1380
00000000002b132c	b	0x2b13c0
00000000002b1330	ldrb	w9, [x19, #0x17]
00000000002b1334	sxtb	w8, w9
00000000002b1338	ldr	x10, [x19, #0x8]
00000000002b133c	cmp	w8, #0x0
00000000002b1340	csel	x9, x10, x9, lt
00000000002b1344	cmp	x2, x9
00000000002b1348	b.ne	0x2b1378
00000000002b134c	ldr	x9, [x19]
00000000002b1350	cmp	w8, #0x0
00000000002b1354	csel	x1, x9, x19, lt
00000000002b1358	ldr	x20, [sp]
00000000002b135c	mov	x0, x20
00000000002b1360	bl	0x88967c ; symbol stub for: _memcmp
00000000002b1364	mov	x21, x0
00000000002b1368	mov	x0, x20
00000000002b136c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002b1370	cbnz	w21, 0x2b1380
00000000002b1374	b	0x2b13c0
00000000002b1378	ldr	x0, [sp]
00000000002b137c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002b1380	ldr	x9, [x24, #0x8]
00000000002b1384	cbz	x9, 0x2b1398
00000000002b1388	mov	x8, x9
00000000002b138c	ldr	x9, [x9]
00000000002b1390	cbnz	x9, 0x2b1388
00000000002b1394	b	0x2b13ac
00000000002b1398	ldr	x8, [x24, #0x10]
00000000002b139c	ldr	x9, [x8]
00000000002b13a0	cmp	x9, x24
00000000002b13a4	mov	x24, x8
00000000002b13a8	b.ne	0x2b1398
00000000002b13ac	mov	x24, x8
00000000002b13b0	cmp	x8, x22
00000000002b13b4	b.ne	0x2b1258
00000000002b13b8	mov	w0, #0x0
00000000002b13bc	b	0x2b13c4
00000000002b13c0	mov	w0, #0x1
00000000002b13c4	ldp	x29, x30, [sp, #0x50]
00000000002b13c8	ldp	x20, x19, [sp, #0x40]
00000000002b13cc	ldp	x22, x21, [sp, #0x30]
00000000002b13d0	ldp	x24, x23, [sp, #0x20]
00000000002b13d4	add	sp, sp, #0x60
00000000002b13d8	ret
00000000002b13dc	mov	x19, x0
00000000002b13e0	ldrsb	w8, [sp, #0x17]
00000000002b13e4	tbz	w8, #0x1f, 0x2b13f0
00000000002b13e8	ldr	x0, [sp]
00000000002b13ec	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002b13f0	mov	x0, x19
00000000002b13f4	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cceMonomerTemplate::GenerateObjectsForDuplicateSearch(bool, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&, boost::shared_ptr<ccAbasQuery>&, std::__1::map<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, boost::shared_ptr<ccAbasQuery>, std::__1::less<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>, std::__1::allocator<std::__1::pair<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const, boost::shared_ptr<ccAbasQuery>>>>&) const`

- **符号原名**：`__ZNK18cceMonomerTemplate33GenerateObjectsForDuplicateSearchEbRNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERN5boost10shared_ptrI11ccAbasQueryEERNS0_3mapIS6_SB_NS0_4lessIS6_EENS4_INS0_4pairIKS6_SB_EEEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：112 行

```asm
00000000002b13f8	sub	sp, sp, #0x90
00000000002b13fc	stp	x26, x25, [sp, #0x40]
00000000002b1400	stp	x24, x23, [sp, #0x50]
00000000002b1404	stp	x22, x21, [sp, #0x60]
00000000002b1408	stp	x20, x19, [sp, #0x70]
00000000002b140c	stp	x29, x30, [sp, #0x80]
00000000002b1410	add	x29, sp, #0x80
00000000002b1414	mov	x19, x4
00000000002b1418	mov	x23, x3
00000000002b141c	mov	x24, x2
00000000002b1420	mov	x20, x1
00000000002b1424	mov	x21, x0
00000000002b1428	bl	__ZNK18cceMonomerTemplate21UpdateCachedStructureEv
00000000002b142c	add	x8, sp, #0x8
00000000002b1430	add	x22, x8, #0x8
00000000002b1434	ldp	x9, x8, [x21, #0x138]
00000000002b1438	stp	x9, x8, [sp, #0x8]
00000000002b143c	cbz	x8, 0x2b144c
00000000002b1440	add	x8, x8, #0x8
00000000002b1444	mov	w9, #0x1
00000000002b1448	ldadd	w9, w8, [x8]
00000000002b144c	add	x0, sp, #0x8
00000000002b1450	mov	x1, x20
00000000002b1454	mov	w2, #0x1
00000000002b1458	mov	x3, x24
00000000002b145c	mov	x4, x23
00000000002b1460	bl	__ZN18cceMonomerTemplate35GenerateFormulaAndAbasSearchObjectsERKN5boost10shared_ptrIK11CDXDocumentEEbbRNSt3__112basic_stringIcNS7_11char_traitsIcEENS7_9allocatorIcEEEERNS1_I11ccAbasQueryEE
00000000002b1464	mov	x23, x0
00000000002b1468	mov	x0, x22
00000000002b146c	bl	__ZN5boost6detail12shared_countD2Ev
00000000002b1470	tbz	w23, #0x0, 0x2b1554
00000000002b1474	ldr	x26, [x21, #0xc0]
00000000002b1478	add	x25, x21, #0xc8
00000000002b147c	cmp	x26, x25
00000000002b1480	b.eq	0x2b1544
00000000002b1484	add	x8, sp, #0x8
00000000002b1488	add	x22, x8, #0x8
00000000002b148c	add	x23, x8, #0x20
00000000002b1490	add	x8, sp, #0x30
00000000002b1494	add	x21, x8, #0x8
00000000002b1498	add	x0, x26, #0x38
00000000002b149c	stp	xzr, xzr, [sp, #0x30]
00000000002b14a0	add	x8, sp, #0x8
00000000002b14a4	bl	__ZNK28cceMonomerTemplateAttachment12GetStructureEv
00000000002b14a8	add	x0, sp, #0x8
00000000002b14ac	add	x3, sp, #0x30
00000000002b14b0	mov	x1, x20
00000000002b14b4	mov	w2, #0x1
00000000002b14b8	bl	__ZN18cceMonomerTemplate25GenerateAbasSearchObjectsERKN5boost10shared_ptrIK11CDXDocumentEEbbRNS1_I11ccAbasQueryEE
00000000002b14bc	mov	x24, x0
00000000002b14c0	mov	x0, x22
00000000002b14c4	bl	__ZN5boost6detail12shared_countD2Ev
00000000002b14c8	tbz	w24, #0x0, 0x2b154c
00000000002b14cc	add	x1, x26, #0x20
00000000002b14d0	add	x0, sp, #0x8
00000000002b14d4	add	x2, sp, #0x30
00000000002b14d8	bl	__ZNSt3__14pairINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEN5boost10shared_ptrI11ccAbasQueryEEEC2B8ue170006IRKS6_RSA_LPv0EEEOT_OT0_
00000000002b14dc	add	x1, sp, #0x8
00000000002b14e0	add	x2, sp, #0x8
00000000002b14e4	mov	x0, x19
00000000002b14e8	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEN5boost10shared_ptrI11ccAbasQueryEEEENS_19__map_value_compareIS7_SC_NS_4lessIS7_EELb1EEENS5_ISC_EEE25__emplace_unique_key_argsIS7_JNS_4pairIS7_SB_EEEEENSK_INS_15__tree_iteratorISC_PNS_11__tree_nodeISC_PvEElEEbEERKT_DpOT0_
00000000002b14ec	mov	x0, x23
00000000002b14f0	bl	__ZN5boost6detail12shared_countD2Ev
00000000002b14f4	ldrsb	w8, [sp, #0x1f]
00000000002b14f8	tbz	w8, #0x1f, 0x2b1504
00000000002b14fc	ldr	x0, [sp, #0x8]
00000000002b1500	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002b1504	mov	x0, x21
00000000002b1508	bl	__ZN5boost6detail12shared_countD2Ev
00000000002b150c	ldr	x9, [x26, #0x8]
00000000002b1510	cbz	x9, 0x2b1524
00000000002b1514	mov	x8, x9
00000000002b1518	ldr	x9, [x9]
00000000002b151c	cbnz	x9, 0x2b1514
00000000002b1520	b	0x2b1538
00000000002b1524	ldr	x8, [x26, #0x10]
00000000002b1528	ldr	x9, [x8]
00000000002b152c	cmp	x9, x26
00000000002b1530	mov	x26, x8
00000000002b1534	b.ne	0x2b1524
00000000002b1538	mov	x26, x8
00000000002b153c	cmp	x8, x25
00000000002b1540	b.ne	0x2b1498
00000000002b1544	mov	w0, #0x1
00000000002b1548	b	0x2b1558
00000000002b154c	mov	x0, x21
00000000002b1550	bl	__ZN5boost6detail12shared_countD2Ev
00000000002b1554	mov	w0, #0x0
00000000002b1558	ldp	x29, x30, [sp, #0x80]
00000000002b155c	ldp	x20, x19, [sp, #0x70]
00000000002b1560	ldp	x22, x21, [sp, #0x60]
00000000002b1564	ldp	x24, x23, [sp, #0x50]
00000000002b1568	ldp	x26, x25, [sp, #0x40]
00000000002b156c	add	sp, sp, #0x90
00000000002b1570	ret
00000000002b1574	mov	x19, x0
00000000002b1578	mov	x0, x22
00000000002b157c	b	0x2b15ac
00000000002b1580	mov	x19, x0
00000000002b1584	add	x0, sp, #0x8
00000000002b1588	bl	__ZNSt3__14pairINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEN5boost10shared_ptrI11ccAbasQueryEEED1Ev
00000000002b158c	b	0x2b15a8
00000000002b1590	b	0x2b15a4
00000000002b1594	mov	x19, x0
00000000002b1598	mov	x0, x22
00000000002b159c	bl	__ZN5boost6detail12shared_countD2Ev
00000000002b15a0	b	0x2b15a8
00000000002b15a4	mov	x19, x0
00000000002b15a8	mov	x0, x21
00000000002b15ac	bl	__ZN5boost6detail12shared_countD2Ev
00000000002b15b0	mov	x0, x19
00000000002b15b4	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cceMonomerTemplate::GetMoleculeForSearching(CDXDocument const*, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>*)`

- **符号原名**：`__ZN18cceMonomerTemplate23GetMoleculeForSearchingEPK11CDXDocumentPNSt3__112basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：111 行

```asm
00000000002aafac	sub	sp, sp, #0x60
00000000002aafb0	stp	x26, x25, [sp, #0x10]
00000000002aafb4	stp	x24, x23, [sp, #0x20]
00000000002aafb8	stp	x22, x21, [sp, #0x30]
00000000002aafbc	stp	x20, x19, [sp, #0x40]
00000000002aafc0	stp	x29, x30, [sp, #0x50]
00000000002aafc4	add	x29, sp, #0x50
00000000002aafc8	cbz	x0, 0x2ab10c
00000000002aafcc	mov	x19, x1
00000000002aafd0	mov	x20, x0
00000000002aafd4	mov	w0, #0x18
00000000002aafd8	bl	0x889298 ; symbol stub for: __Znwm
00000000002aafdc	mov	x21, x0
00000000002aafe0	mov	x24, x0
00000000002aafe4	str	xzr, [x24, #0x8]!
00000000002aafe8	str	xzr, [x0, #0x10]
00000000002aafec	str	x24, [x0]
00000000002aaff0	str	x0, [sp, #0x8]
00000000002aaff4	mov	x8, sp
00000000002aaff8	mov	x0, x20
00000000002aaffc	mov	x1, x21
00000000002ab000	mov	x2, #0x0
00000000002ab004	mov	w3, #0x24
00000000002ab008	mov	x4, #0x0
00000000002ab00c	mov	x5, #0x0
00000000002ab010	bl	__Z15CdxToCcMoleculePK11CDXDocumentPNSt3__18multimapIi15ccComponentAtomNS2_4lessIiEENS2_9allocatorINS2_4pairIKiS4_EEEEEEPNS3_Ii15ccComponentBondS6_NS7_INS8_IS9_SE_EEEEEEjPNS2_6vectorINS2_12basic_stringIcNS2_11char_traitsIcEENS7_IcEEEENS7_ISO_EEEEPP5ccErr
00000000002ab014	ldr	x8, [sp]
00000000002ab018	cbz	x8, 0x2ab0fc
00000000002ab01c	ldr	x26, [x21]
00000000002ab020	cmp	x26, x24
00000000002ab024	b.eq	0x2ab0d8
00000000002ab028	adrp	x21, 1834 ; 0x9d5000
00000000002ab02c	add	x21, x21, #0x3e0
00000000002ab030	adrp	x22, 1811 ; 0x9be000
00000000002ab034	add	x22, x22, #0xc00
00000000002ab038	mov	w25, #0x9
00000000002ab03c	ldr	w1, [x26, #0x20]
00000000002ab040	mov	x0, x20
00000000002ab044	bl	__ZNK9CDXObject17FindByIDRecursiveEi
00000000002ab048	cbz	x0, 0x2ab0a0
00000000002ab04c	mov	x1, x21
00000000002ab050	mov	x2, x22
00000000002ab054	mov	x3, #0x0
00000000002ab058	bl	0x889340 ; symbol stub for: ___dynamic_cast
00000000002ab05c	cbz	x0, 0x2ab0a0
00000000002ab060	mov	x23, x0
00000000002ab064	ldr	w8, [x0, #0x13c]
00000000002ab068	cmp	w8, #0xc
00000000002ab06c	b.ne	0x2ab0a0
00000000002ab070	ldrsb	w8, [x23, #0x16c]
00000000002ab074	cmp	w8, #0x1
00000000002ab078	b.lt	0x2ab0a0
00000000002ab07c	ldr	x0, [x26, #0x28]
00000000002ab080	ldr	w1, [x26, #0x30]
00000000002ab084	ldr	x8, [x0]
00000000002ab088	ldr	x8, [x8, #0x190]
00000000002ab08c	blr	x8
00000000002ab090	str	w25, [x0, #0x14]
00000000002ab094	ldrsb	w8, [x23, #0x16c]
00000000002ab098	add	w8, w8, #0x13
00000000002ab09c	str	w8, [x0, #0x38]
00000000002ab0a0	ldr	x9, [x26, #0x8]
00000000002ab0a4	cbz	x9, 0x2ab0b8
00000000002ab0a8	mov	x8, x9
00000000002ab0ac	ldr	x9, [x9]
00000000002ab0b0	cbnz	x9, 0x2ab0a8
00000000002ab0b4	b	0x2ab0cc
00000000002ab0b8	ldr	x8, [x26, #0x10]
00000000002ab0bc	ldr	x9, [x8]
00000000002ab0c0	cmp	x9, x26
00000000002ab0c4	mov	x26, x8
00000000002ab0c8	b.ne	0x2ab0b8
00000000002ab0cc	mov	x26, x8
00000000002ab0d0	cmp	x8, x24
00000000002ab0d4	b.ne	0x2ab03c
00000000002ab0d8	cbz	x19, 0x2ab0fc
00000000002ab0dc	ldr	x0, [sp]
00000000002ab0e0	ldr	x8, [x0]
00000000002ab0e4	ldr	x8, [x8, #0x110]
00000000002ab0e8	mov	x1, #0x0
00000000002ab0ec	blr	x8
00000000002ab0f0	mov	x1, x0
00000000002ab0f4	mov	x0, x19
00000000002ab0f8	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000002ab0fc	ldr	x19, [sp]
00000000002ab100	add	x0, sp, #0x8
00000000002ab104	bl	__ZN5boost10scoped_ptrINSt3__18multimapIi15ccComponentAtomNS1_4lessIiEENS1_9allocatorINS1_4pairIKiS3_EEEEEEED2Ev
00000000002ab108	b	0x2ab110
00000000002ab10c	mov	x19, #0x0
00000000002ab110	mov	x0, x19
00000000002ab114	ldp	x29, x30, [sp, #0x50]
00000000002ab118	ldp	x20, x19, [sp, #0x40]
00000000002ab11c	ldp	x22, x21, [sp, #0x30]
00000000002ab120	ldp	x24, x23, [sp, #0x20]
00000000002ab124	ldp	x26, x25, [sp, #0x10]
00000000002ab128	add	sp, sp, #0x60
00000000002ab12c	ret
00000000002ab130	b	0x2ab13c
00000000002ab134	mov	x19, x0
00000000002ab138	b	0x2ab158
00000000002ab13c	mov	x19, x0
00000000002ab140	ldr	x0, [sp]
00000000002ab144	str	xzr, [sp]
00000000002ab148	cbz	x0, 0x2ab158
00000000002ab14c	ldr	x8, [x0]
00000000002ab150	ldr	x8, [x8, #0x8]
00000000002ab154	blr	x8
00000000002ab158	add	x0, sp, #0x8
00000000002ab15c	bl	__ZN5boost10scoped_ptrINSt3__18multimapIi15ccComponentAtomNS1_4lessIiEENS1_9allocatorINS1_4pairIKiS3_EEEEEEED2Ev
00000000002ab160	mov	x0, x19
00000000002ab164	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cceMonomerTemplate::DeserializeAttachmentsFromJSON(rapidjson::GenericValue<rapidjson::UTF8<char>, rapidjson::MemoryPoolAllocator<rapidjson::CrtAllocator>> const&)`

- **符号原名**：`__ZN18cceMonomerTemplate30DeserializeAttachmentsFromJSONERKN9rapidjson12GenericValueINS0_4UTF8IcEENS0_19MemoryPoolAllocatorINS0_12CrtAllocatorEEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：110 行

```asm
00000000002b0594	sub	sp, sp, #0x140
00000000002b0598	stp	x28, x27, [sp, #0xe0]
00000000002b059c	stp	x26, x25, [sp, #0xf0]
00000000002b05a0	stp	x24, x23, [sp, #0x100]
00000000002b05a4	stp	x22, x21, [sp, #0x110]
00000000002b05a8	stp	x20, x19, [sp, #0x120]
00000000002b05ac	stp	x29, x30, [sp, #0x130]
00000000002b05b0	add	x29, sp, #0x130
00000000002b05b4	ldr	w8, [x1]
00000000002b05b8	cbz	w8, 0x2b0718
00000000002b05bc	mov	x19, x1
00000000002b05c0	mov	x20, x0
00000000002b05c4	ldr	x21, [x1, #0x8]
00000000002b05c8	add	x10, x0, #0xc0
00000000002b05cc	add	x8, sp, #0x28
00000000002b05d0	add	x23, x8, #0x8
00000000002b05d4	add	x9, x8, #0x20
00000000002b05d8	stp	x9, x10, [sp, #0x18]
00000000002b05dc	add	x10, x8, #0x38
00000000002b05e0	add	x26, x8, #0x50
00000000002b05e4	add	x9, x8, #0x68
00000000002b05e8	stp	x9, x10, [sp, #0x8]
00000000002b05ec	add	x27, x8, #0x78
00000000002b05f0	add	x28, x8, #0x90
00000000002b05f4	add	x22, x8, #0x98
00000000002b05f8	mov	w25, #0x18
00000000002b05fc	add	x0, sp, #0x28
00000000002b0600	bl	__ZN28cceMonomerTemplateAttachmentC1Ev
00000000002b0604	add	x0, sp, #0x28
00000000002b0608	mov	x1, x21
00000000002b060c	bl	__ZN28cceMonomerTemplateAttachment30DeserializeFromRapidJsonObjectERKN9rapidjson12GenericValueINS0_4UTF8IcEENS0_19MemoryPoolAllocatorINS0_12CrtAllocatorEEEEE
00000000002b0610	add	x0, sp, #0x28
00000000002b0614	mov	x1, x20
00000000002b0618	bl	__ZN28cceMonomerTemplateAttachment16SetSourceMonomerERK18cceMonomerTemplate
00000000002b061c	add	x0, sp, #0x28
00000000002b0620	bl	__ZNK28cceMonomerTemplateAttachment7IsValidEv
00000000002b0624	cbz	w0, 0x2b06a8
00000000002b0628	stur	x23, [x29, #-0x60]
00000000002b062c	sub	x3, x29, #0x60
00000000002b0630	sub	x4, x29, #0x68
00000000002b0634	ldr	x0, [sp, #0x20]
00000000002b0638	mov	x1, x23
00000000002b063c	adrp	x2, 1780 ; 0x9a4000
00000000002b0640	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000002b0644	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE28cceMonomerTemplateAttachmentEENS_19__map_value_compareIS7_S9_22cceRGroupNumStringLessLb1EEENS5_IS9_EEE25__emplace_unique_key_argsIS7_JRKNS_21piecewise_construct_tENS_5tupleIJRKS7_EEENSJ_IJEEEEEENS_4pairINS_15__tree_iteratorIS9_PNS_11__tree_nodeIS9_PvEElEEbEERKT_DpOT0_
00000000002b0648	mov	x24, x0
00000000002b064c	ldr	x8, [sp, #0x28]
00000000002b0650	str	x8, [x0, #0x38]
00000000002b0654	add	x0, x0, #0x40
00000000002b0658	mov	x1, x23
00000000002b065c	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000002b0660	add	x0, x24, #0x58
00000000002b0664	ldr	x1, [sp, #0x18]
00000000002b0668	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000002b066c	add	x0, x24, #0x70
00000000002b0670	ldr	x1, [sp, #0x10]
00000000002b0674	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000002b0678	add	x0, x24, #0x88
00000000002b067c	mov	x1, x26
00000000002b0680	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000002b0684	ldr	x8, [sp, #0x8]
00000000002b0688	ldr	q0, [x8]
00000000002b068c	str	q0, [x24, #0xa0]
00000000002b0690	add	x0, x24, #0xb0
00000000002b0694	mov	x1, x27
00000000002b0698	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000002b069c	add	x0, x24, #0xc8
00000000002b06a0	mov	x1, x28
00000000002b06a4	bl	__ZN5boost10shared_ptrIK11CDXDocumentEaSERKS3_
00000000002b06a8	mov	x0, x22
00000000002b06ac	bl	__ZN5boost6detail12shared_countD2Ev
00000000002b06b0	ldrsb	w8, [sp, #0xb7]
00000000002b06b4	tbz	w8, #0x1f, 0x2b06c0
00000000002b06b8	ldr	x0, [sp, #0xa0]
00000000002b06bc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002b06c0	ldrsb	w8, [sp, #0x8f]
00000000002b06c4	tbz	w8, #0x1f, 0x2b06d0
00000000002b06c8	ldr	x0, [sp, #0x78]
00000000002b06cc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002b06d0	ldrsb	w8, [sp, #0x77]
00000000002b06d4	tbz	w8, #0x1f, 0x2b06e0
00000000002b06d8	ldr	x0, [sp, #0x60]
00000000002b06dc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002b06e0	ldrsb	w8, [sp, #0x5f]
00000000002b06e4	tbz	w8, #0x1f, 0x2b06f0
00000000002b06e8	ldr	x0, [sp, #0x48]
00000000002b06ec	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002b06f0	ldrsb	w8, [sp, #0x47]
00000000002b06f4	tbz	w8, #0x1f, 0x2b0700
00000000002b06f8	ldr	x0, [sp, #0x30]
00000000002b06fc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002b0700	add	x21, x21, #0x18
00000000002b0704	ldr	x8, [x19, #0x8]
00000000002b0708	ldr	w9, [x19]
00000000002b070c	madd	x8, x9, x25, x8
00000000002b0710	cmp	x21, x8
00000000002b0714	b.ne	0x2b05fc
00000000002b0718	ldp	x29, x30, [sp, #0x130]
00000000002b071c	ldp	x20, x19, [sp, #0x120]
00000000002b0720	ldp	x22, x21, [sp, #0x110]
00000000002b0724	ldp	x24, x23, [sp, #0x100]
00000000002b0728	ldp	x26, x25, [sp, #0xf0]
00000000002b072c	ldp	x28, x27, [sp, #0xe0]
00000000002b0730	add	sp, sp, #0x140
00000000002b0734	ret
00000000002b0738	mov	x19, x0
00000000002b073c	add	x0, sp, #0x28
00000000002b0740	bl	__ZN28cceMonomerTemplateAttachmentD1Ev
00000000002b0744	mov	x0, x19
00000000002b0748	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cceMonomerTemplate::SetStructure(CDXDocument const&)`

- **符号原名**：`__ZN18cceMonomerTemplate12SetStructureERK11CDXDocument`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：108 行

```asm
00000000002ac494	sub	sp, sp, #0x70
00000000002ac498	stp	x22, x21, [sp, #0x40]
00000000002ac49c	stp	x20, x19, [sp, #0x50]
00000000002ac4a0	stp	x29, x30, [sp, #0x60]
00000000002ac4a4	add	x29, sp, #0x60
00000000002ac4a8	mov	x20, x1
00000000002ac4ac	mov	x19, x0
00000000002ac4b0	adrp	x1, 1652 ; 0x920000
00000000002ac4b4	add	x1, x1, #0x3ee ; literal pool for: "A blob's structure cannot be set"
00000000002ac4b8	add	x0, sp, #0x28
00000000002ac4bc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002ac4c0	add	x1, sp, #0x28
00000000002ac4c4	mov	x0, x19
00000000002ac4c8	bl	__ZN18cceMonomerTemplate11ThrowIfBlobERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000002ac4cc	ldrsb	w8, [sp, #0x3f]
00000000002ac4d0	tbz	w8, #0x1f, 0x2ac4dc
00000000002ac4d4	ldr	x0, [sp, #0x28]
00000000002ac4d8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002ac4dc	adrp	x1, 1652 ; 0x920000
00000000002ac4e0	add	x1, x1, #0x40f ; literal pool for: "A collection monomer's structure cannot be set"
00000000002ac4e4	add	x0, sp, #0x28
00000000002ac4e8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002ac4ec	add	x1, sp, #0x28
00000000002ac4f0	mov	x0, x19
00000000002ac4f4	bl	__ZN18cceMonomerTemplate17ThrowIfCollectionERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000002ac4f8	ldrsb	w8, [sp, #0x3f]
00000000002ac4fc	tbz	w8, #0x1f, 0x2ac508
00000000002ac500	ldr	x0, [sp, #0x28]
00000000002ac504	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002ac508	mov	w0, #0x2b8
00000000002ac50c	bl	0x889298 ; symbol stub for: __Znwm
00000000002ac510	mov	x21, x0
00000000002ac514	mov	x1, x20
00000000002ac518	bl	__ZN11CDXDocumentC1ERKS_
00000000002ac51c	add	x20, sp, #0x18
00000000002ac520	add	x0, sp, #0x18
00000000002ac524	mov	x1, x21
00000000002ac528	bl	__ZN5boost10shared_ptrI11CDXDocumentEC2IS1_EEPT_
00000000002ac52c	add	x8, sp, #0x28
00000000002ac530	add	x0, x8, #0x8
00000000002ac534	add	x20, x20, #0x8
00000000002ac538	ldp	x8, x9, [sp, #0x18]
00000000002ac53c	stp	xzr, xzr, [sp, #0x18]
00000000002ac540	ldp	x10, x11, [x19, #0x138]
00000000002ac544	stp	x8, x9, [x19, #0x138]
00000000002ac548	stp	x10, x11, [sp, #0x28]
00000000002ac54c	bl	__ZN5boost6detail12shared_countD2Ev
00000000002ac550	mov	x0, x20
00000000002ac554	bl	__ZN5boost6detail12shared_countD2Ev
00000000002ac558	ldr	x0, [x19, #0x138]
00000000002ac55c	mov	x8, sp
00000000002ac560	bl	__Z40ConvertRGroupsToExternalConnectionPointsP11CDXDocument
00000000002ac564	ldr	x0, [sp]
00000000002ac568	cbz	x0, 0x2ac574
00000000002ac56c	str	x0, [sp, #0x8]
00000000002ac570	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002ac574	ldrsb	w8, [x19, #0x18f]
00000000002ac578	tbnz	w8, #0x1f, 0x2ac588
00000000002ac57c	strb	wzr, [x19, #0x178]
00000000002ac580	strb	wzr, [x19, #0x18f]
00000000002ac584	b	0x2ac594
00000000002ac588	ldr	x8, [x19, #0x178]
00000000002ac58c	strb	wzr, [x8]
00000000002ac590	str	xzr, [x19, #0x180]
00000000002ac594	ldrsb	w8, [x19, #0x15f]
00000000002ac598	tbnz	w8, #0x1f, 0x2ac5a8
00000000002ac59c	strb	wzr, [x19, #0x148]
00000000002ac5a0	strb	wzr, [x19, #0x15f]
00000000002ac5a4	b	0x2ac5b4
00000000002ac5a8	ldr	x8, [x19, #0x148]
00000000002ac5ac	strb	wzr, [x8]
00000000002ac5b0	str	xzr, [x19, #0x150]
00000000002ac5b4	ldrsb	w8, [x19, #0x177]
00000000002ac5b8	tbnz	w8, #0x1f, 0x2ac5c8
00000000002ac5bc	strb	wzr, [x19, #0x160]
00000000002ac5c0	strb	wzr, [x19, #0x177]
00000000002ac5c4	b	0x2ac5d4
00000000002ac5c8	ldr	x8, [x19, #0x160]
00000000002ac5cc	strb	wzr, [x8]
00000000002ac5d0	str	xzr, [x19, #0x168]
00000000002ac5d4	mov	x0, x19
00000000002ac5d8	bl	__ZN18cceMonomerTemplate22UpdateAttachmentPointsEv
00000000002ac5dc	ldr	w8, [x19, #0x88]
00000000002ac5e0	cmp	w8, #0x4
00000000002ac5e4	cset	w8, eq
00000000002ac5e8	dup.2s	v0, w8
00000000002ac5ec	shl.2s	v0, v0, #0x1f
00000000002ac5f0	adrp	x8, 1716 ; 0x960000
00000000002ac5f4	ldr	d1, [x8, #0xc78]
00000000002ac5f8	cmge.2s	v0, v0, #0
00000000002ac5fc	and.8b	v0, v0, v1
00000000002ac600	str	d0, [x19, #0x100]
00000000002ac604	ldp	x29, x30, [sp, #0x60]
00000000002ac608	ldp	x20, x19, [sp, #0x50]
00000000002ac60c	ldp	x22, x21, [sp, #0x40]
00000000002ac610	add	sp, sp, #0x70
00000000002ac614	ret
00000000002ac618	mov	x19, x0
00000000002ac61c	mov	x0, x21
00000000002ac620	b	0x2ac638
00000000002ac624	b	0x2ac628
00000000002ac628	mov	x19, x0
00000000002ac62c	ldrsb	w8, [sp, #0x3f]
00000000002ac630	tbz	w8, #0x1f, 0x2ac63c
00000000002ac634	ldr	x0, [sp, #0x28]
00000000002ac638	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002ac63c	mov	x0, x19
00000000002ac640	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cceMonomerTemplate::InitializeAsBlobTemplate()`

- **符号原名**：`__ZN18cceMonomerTemplate24InitializeAsBlobTemplateEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：105 行

```asm
00000000002ab3c4	stp	x20, x19, [sp, #-0x20]!
00000000002ab3c8	stp	x29, x30, [sp, #0x10]
00000000002ab3cc	add	x29, sp, #0x10
00000000002ab3d0	mov	x19, x0
00000000002ab3d4	add	x20, x0, #0x160
00000000002ab3d8	adrp	x1, 1653 ; 0x920000
00000000002ab3dc	add	x1, x1, #0x5e3 ; literal pool for: "[R1][*]([R3])([R4])([R5])([R6])([R7])([R8])([R9])[R2]"
00000000002ab3e0	mov	x0, x20
00000000002ab3e4	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
00000000002ab3e8	adrp	x8, 1855 ; 0x9ea000
00000000002ab3ec	add	x8, x8, #0xa0
00000000002ab3f0	ldaprb	w8, [x8]
00000000002ab3f4	tbz	w8, #0x0, 0x2ab4a8
00000000002ab3f8	add	x0, x19, #0x138
00000000002ab3fc	adrp	x1, 1855 ; 0x9ea000
00000000002ab400	add	x1, x1, #0x90
00000000002ab404	bl	__ZN5boost10shared_ptrI11CDXDocumentEaSERKS2_
00000000002ab408	adrp	x8, 1855 ; 0x9ea000
00000000002ab40c	add	x8, x8, #0xc0
00000000002ab410	ldaprb	w8, [x8]
00000000002ab414	tbz	w8, #0x0, 0x2ab4ec
00000000002ab418	add	x0, x19, #0xc0
00000000002ab41c	adrp	x2, 1855 ; 0x9ea000
00000000002ab420	add	x2, x2, #0xa8
00000000002ab424	cmp	x0, x2
00000000002ab428	b.eq	0x2ab434
00000000002ab42c	ldr	x1, [x2], #0x8
00000000002ab430	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE28cceMonomerTemplateAttachmentEENS_19__map_value_compareIS7_S9_22cceRGroupNumStringLessLb1EEENS5_IS9_EEE14__assign_multiINS_21__tree_const_iteratorIS9_PNS_11__tree_nodeIS9_PvEElEEEEvT_SM_
00000000002ab434	ldrsb	w8, [x19, #0x18f]
00000000002ab438	tbnz	w8, #0x1f, 0x2ab448
00000000002ab43c	strb	wzr, [x19, #0x178]
00000000002ab440	strb	wzr, [x19, #0x18f]
00000000002ab444	b	0x2ab454
00000000002ab448	ldr	x8, [x19, #0x178]
00000000002ab44c	strb	wzr, [x8]
00000000002ab450	str	xzr, [x19, #0x180]
00000000002ab454	ldrsb	w8, [x19, #0x15f]
00000000002ab458	tbnz	w8, #0x1f, 0x2ab468
00000000002ab45c	strb	wzr, [x19, #0x148]
00000000002ab460	strb	wzr, [x19, #0x15f]
00000000002ab464	b	0x2ab474
00000000002ab468	ldr	x8, [x19, #0x148]
00000000002ab46c	strb	wzr, [x8]
00000000002ab470	str	xzr, [x19, #0x150]
00000000002ab474	ldrsb	w8, [x19, #0x137]
00000000002ab478	tbnz	w8, #0x1f, 0x2ab488
00000000002ab47c	strb	wzr, [x19, #0x120]
00000000002ab480	strb	wzr, [x19, #0x137]
00000000002ab484	b	0x2ab494
00000000002ab488	ldr	x8, [x19, #0x120]
00000000002ab48c	strb	wzr, [x8]
00000000002ab490	str	xzr, [x19, #0x128]
00000000002ab494	mov	w8, #0x1
00000000002ab498	str	w8, [x19, #0x8c]
00000000002ab49c	ldp	x29, x30, [sp, #0x10]
00000000002ab4a0	ldp	x20, x19, [sp], #0x20
00000000002ab4a4	ret
00000000002ab4a8	adrp	x0, 1855 ; 0x9ea000
00000000002ab4ac	add	x0, x0, #0xa0
00000000002ab4b0	bl	0x889310 ; symbol stub for: ___cxa_guard_acquire
00000000002ab4b4	cbz	w0, 0x2ab3f8
00000000002ab4b8	mov	x0, x20
00000000002ab4bc	bl	__ZN12_GLOBAL__N_121GetStructureForSMILESERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000002ab4c0	adrp	x0, 0 ; 0x2ab000
00000000002ab4c4	add	x0, x0, #0x1a8
00000000002ab4c8	adrp	x1, 1855 ; 0x9ea000
00000000002ab4cc	add	x1, x1, #0x90
00000000002ab4d0	adrp	x2, -683 ; 0x0
00000000002ab4d4	add	x2, x2, #0x0
00000000002ab4d8	bl	0x8892bc ; symbol stub for: ___cxa_atexit
00000000002ab4dc	adrp	x0, 1855 ; 0x9ea000
00000000002ab4e0	add	x0, x0, #0xa0
00000000002ab4e4	bl	0x88931c ; symbol stub for: ___cxa_guard_release
00000000002ab4e8	b	0x2ab3f8
00000000002ab4ec	adrp	x0, 1855 ; 0x9ea000
00000000002ab4f0	add	x0, x0, #0xc0
00000000002ab4f4	bl	0x889310 ; symbol stub for: ___cxa_guard_acquire
00000000002ab4f8	cbz	w0, 0x2ab418
00000000002ab4fc	mov	x0, x19
00000000002ab500	bl	__ZN18cceMonomerTemplate22UpdateAttachmentPointsEv
00000000002ab504	mov	x1, x0
00000000002ab508	adrp	x0, 1855 ; 0x9ea000
00000000002ab50c	add	x0, x0, #0xa8
00000000002ab510	bl	__ZNSt3__13mapINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE28cceMonomerTemplateAttachment22cceRGroupNumStringLessNS4_INS_4pairIKS6_S7_EEEEEC2B8ue170006ERKSD_
00000000002ab514	adrp	x0, 0 ; 0x2ab000
00000000002ab518	add	x0, x0, #0x1d0
00000000002ab51c	adrp	x1, 1855 ; 0x9ea000
00000000002ab520	add	x1, x1, #0xa8
00000000002ab524	adrp	x2, -683 ; 0x0
00000000002ab528	add	x2, x2, #0x0
00000000002ab52c	bl	0x8892bc ; symbol stub for: ___cxa_atexit
00000000002ab530	adrp	x0, 1855 ; 0x9ea000
00000000002ab534	add	x0, x0, #0xc0
00000000002ab538	bl	0x88931c ; symbol stub for: ___cxa_guard_release
00000000002ab53c	b	0x2ab418
00000000002ab540	mov	x19, x0
00000000002ab544	adrp	x0, 1855 ; 0x9ea000
00000000002ab548	add	x0, x0, #0xa0
00000000002ab54c	b	0x2ab55c
00000000002ab550	mov	x19, x0
00000000002ab554	adrp	x0, 1855 ; 0x9ea000
00000000002ab558	add	x0, x0, #0xc0
00000000002ab55c	bl	0x889304 ; symbol stub for: ___cxa_guard_abort
00000000002ab560	mov	x0, x19
00000000002ab564	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cceMonomerTemplate::CollectionMember* std::__1::__partition_with_equals_on_left[abi:ue170006]<std::__1::_ClassicAlgPolicy, cceMonomerTemplate::CollectionMember*, std::__1::__less<void, void>&>(cceMonomerTemplate::CollectionMember*, cceMonomerTemplate::CollectionMember*, std::__1::__less<void, void>&)`

- **符号原名**：`__ZNSt3__131__partition_with_equals_on_leftB8ue170006INS_17_ClassicAlgPolicyEPN18cceMonomerTemplate16CollectionMemberERNS_6__lessIvvEEEET0_S8_S8_T1_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：98 行

```asm
00000000002b72e4	sub	sp, sp, #0x70
00000000002b72e8	stp	d9, d8, [sp, #0x30]
00000000002b72ec	stp	x22, x21, [sp, #0x40]
00000000002b72f0	stp	x20, x19, [sp, #0x50]
00000000002b72f4	stp	x29, x30, [sp, #0x60]
00000000002b72f8	add	x29, sp, #0x60
00000000002b72fc	mov	x21, x1
00000000002b7300	mov	x19, x0
00000000002b7304	str	x1, [sp, #0x20]
00000000002b7308	ldr	q0, [x0]
00000000002b730c	str	q0, [sp]
00000000002b7310	ldr	x8, [x0, #0x10]
00000000002b7314	str	x8, [sp, #0x10]
00000000002b7318	stp	xzr, xzr, [x0, #0x8]
00000000002b731c	str	xzr, [x0]
00000000002b7320	ldr	d8, [x0, #0x18]
00000000002b7324	str	d8, [sp, #0x18]
00000000002b7328	sub	x1, x1, #0x20
00000000002b732c	mov	x0, sp
00000000002b7330	bl	__ZNK18cceMonomerTemplate16CollectionMemberltERKS0_
00000000002b7334	tbz	w0, #0x0, 0x2b7358
00000000002b7338	mov	x20, x19
00000000002b733c	add	x20, x20, #0x20
00000000002b7340	str	x20, [sp, #0x28]
00000000002b7344	mov	x0, sp
00000000002b7348	mov	x1, x20
00000000002b734c	bl	__ZNK18cceMonomerTemplate16CollectionMemberltERKS0_
00000000002b7350	tbz	w0, #0x0, 0x2b733c
00000000002b7354	b	0x2b7380
00000000002b7358	add	x8, x19, #0x20
00000000002b735c	mov	x20, x8
00000000002b7360	str	x8, [sp, #0x28]
00000000002b7364	cmp	x8, x21
00000000002b7368	b.hs	0x2b7380
00000000002b736c	mov	x0, sp
00000000002b7370	mov	x1, x20
00000000002b7374	bl	__ZNK18cceMonomerTemplate16CollectionMemberltERKS0_
00000000002b7378	add	x8, x20, #0x20
00000000002b737c	cbz	w0, 0x2b735c
00000000002b7380	cmp	x20, x21
00000000002b7384	b.hs	0x2b73e8
00000000002b7388	sub	x21, x21, #0x20
00000000002b738c	str	x21, [sp, #0x20]
00000000002b7390	mov	x0, sp
00000000002b7394	mov	x1, x21
00000000002b7398	bl	__ZNK18cceMonomerTemplate16CollectionMemberltERKS0_
00000000002b739c	tbnz	w0, #0x0, 0x2b7388
00000000002b73a0	b	0x2b73e8
00000000002b73a4	add	x0, sp, #0x28
00000000002b73a8	add	x1, sp, #0x20
00000000002b73ac	bl	__ZNSt3__18_IterOpsINS_17_ClassicAlgPolicyEE9iter_swapB8ue170006IRPN18cceMonomerTemplate16CollectionMemberES7_EEvOT_OT0_
00000000002b73b0	ldr	x20, [sp, #0x28]
00000000002b73b4	add	x20, x20, #0x20
00000000002b73b8	str	x20, [sp, #0x28]
00000000002b73bc	mov	x0, sp
00000000002b73c0	mov	x1, x20
00000000002b73c4	bl	__ZNK18cceMonomerTemplate16CollectionMemberltERKS0_
00000000002b73c8	cbz	w0, 0x2b73b4
00000000002b73cc	ldr	x21, [sp, #0x20]
00000000002b73d0	sub	x21, x21, #0x20
00000000002b73d4	str	x21, [sp, #0x20]
00000000002b73d8	mov	x0, sp
00000000002b73dc	mov	x1, x21
00000000002b73e0	bl	__ZNK18cceMonomerTemplate16CollectionMemberltERKS0_
00000000002b73e4	tbnz	w0, #0x0, 0x2b73d0
00000000002b73e8	cmp	x20, x21
00000000002b73ec	b.lo	0x2b73a4
00000000002b73f0	sub	x21, x20, #0x20
00000000002b73f4	cmp	x21, x19
00000000002b73f8	b.eq	0x2b742c
00000000002b73fc	ldrsb	w8, [x19, #0x17]
00000000002b7400	tbz	w8, #0x1f, 0x2b740c
00000000002b7404	ldr	x0, [x19]
00000000002b7408	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002b740c	ldr	q0, [x21]
00000000002b7410	ldr	x8, [x21, #0x10]
00000000002b7414	str	x8, [x19, #0x10]
00000000002b7418	str	q0, [x19]
00000000002b741c	sturb	wzr, [x20, #-0x9]
00000000002b7420	sturb	wzr, [x20, #-0x20]
00000000002b7424	ldur	d0, [x20, #-0x8]
00000000002b7428	str	d0, [x19, #0x18]
00000000002b742c	ldursb	w8, [x20, #-0x9]
00000000002b7430	tbz	w8, #0x1f, 0x2b743c
00000000002b7434	ldr	x0, [x21]
00000000002b7438	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002b743c	ldr	q0, [sp]
00000000002b7440	ldr	x8, [sp, #0x10]
00000000002b7444	str	x8, [x21, #0x10]
00000000002b7448	str	q0, [x21]
00000000002b744c	stur	d8, [x20, #-0x8]
00000000002b7450	ldr	x0, [sp, #0x28]
00000000002b7454	ldp	x29, x30, [sp, #0x60]
00000000002b7458	ldp	x20, x19, [sp, #0x50]
00000000002b745c	ldp	x22, x21, [sp, #0x40]
00000000002b7460	ldp	d9, d8, [sp, #0x30]
00000000002b7464	add	sp, sp, #0x70
00000000002b7468	ret
```

### `cceMonomerTemplate::UpdateCachedStructure() const`

- **符号原名**：`__ZNK18cceMonomerTemplate21UpdateCachedStructureEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：96 行

```asm
00000000002ab998	sub	sp, sp, #0x80
00000000002ab99c	stp	x22, x21, [sp, #0x50]
00000000002ab9a0	stp	x20, x19, [sp, #0x60]
00000000002ab9a4	stp	x29, x30, [sp, #0x70]
00000000002ab9a8	add	x29, sp, #0x70
00000000002ab9ac	ldr	x8, [x0, #0x138]
00000000002ab9b0	cbz	x8, 0x2ab9c8
00000000002ab9b4	ldp	x29, x30, [sp, #0x70]
00000000002ab9b8	ldp	x20, x19, [sp, #0x60]
00000000002ab9bc	ldp	x22, x21, [sp, #0x50]
00000000002ab9c0	add	sp, sp, #0x80
00000000002ab9c4	ret
00000000002ab9c8	mov	x19, x0
00000000002ab9cc	ldrsb	w8, [x0, #0x18f]
00000000002ab9d0	tbnz	w8, #0x1f, 0x2aba08
00000000002ab9d4	and	x8, x8, #0xff
00000000002ab9d8	cbz	x8, 0x2aba10
00000000002ab9dc	add	x20, x19, #0x178
00000000002ab9e0	adrp	x1, 1642 ; 0x915000
00000000002ab9e4	add	x1, x1, #0x745 ; literal pool for: "chemical/x-cdxml"
00000000002ab9e8	add	x0, sp, #0x18
00000000002ab9ec	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002ab9f0	add	x21, sp, #0x30
00000000002ab9f4	add	x8, sp, #0x30
00000000002ab9f8	add	x1, sp, #0x18
00000000002ab9fc	mov	x0, x20
00000000002aba00	bl	__Z20ConvertToCDXDocumentRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_
00000000002aba04	b	0x2aba54
00000000002aba08	ldr	x8, [x19, #0x180]
00000000002aba0c	cbnz	x8, 0x2ab9dc
00000000002aba10	ldrsb	w8, [x19, #0x15f]
00000000002aba14	tbnz	w8, #0x1f, 0x2aba24
00000000002aba18	and	x8, x8, #0xff
00000000002aba1c	cbnz	x8, 0x2aba2c
00000000002aba20	b	0x2aba90
00000000002aba24	ldr	x8, [x19, #0x150]
00000000002aba28	cbz	x8, 0x2aba90
00000000002aba2c	add	x20, x19, #0x148
00000000002aba30	adrp	x1, 1646 ; 0x919000
00000000002aba34	add	x1, x1, #0x9f4 ; literal pool for: "chemical/x-mdl-molfile"
00000000002aba38	add	x0, sp, #0x18
00000000002aba3c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002aba40	add	x21, sp, #0x30
00000000002aba44	add	x8, sp, #0x30
00000000002aba48	add	x1, sp, #0x18
00000000002aba4c	mov	x0, x20
00000000002aba50	bl	__Z20ConvertToCDXDocumentRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_
00000000002aba54	sub	x8, x29, #0x30
00000000002aba58	add	x0, x8, #0x8
00000000002aba5c	add	x20, x21, #0x8
00000000002aba60	ldp	x8, x9, [sp, #0x30]
00000000002aba64	stp	xzr, xzr, [sp, #0x30]
00000000002aba68	ldp	x10, x11, [x19, #0x138]
00000000002aba6c	stp	x8, x9, [x19, #0x138]
00000000002aba70	stp	x10, x11, [x29, #-0x30]
00000000002aba74	bl	__ZN5boost6detail12shared_countD2Ev
00000000002aba78	mov	x0, x20
00000000002aba7c	bl	__ZN5boost6detail12shared_countD2Ev
00000000002aba80	ldrsb	w8, [sp, #0x2f]
00000000002aba84	tbz	w8, #0x1f, 0x2aba90
00000000002aba88	ldr	x0, [sp, #0x18]
00000000002aba8c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002aba90	ldr	x0, [x19, #0x138]
00000000002aba94	cbz	x0, 0x2ab9b4
00000000002aba98	mov	x8, sp
00000000002aba9c	bl	__Z40ConvertRGroupsToExternalConnectionPointsP11CDXDocument
00000000002abaa0	ldr	x0, [sp]
00000000002abaa4	cbz	x0, 0x2abab0
00000000002abaa8	str	x0, [sp, #0x8]
00000000002abaac	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002abab0	ldr	w8, [x19, #0x88]
00000000002abab4	cmp	w8, #0x4
00000000002abab8	b.ne	0x2abad4
00000000002ababc	ldr	w8, [x19, #0x8c]
00000000002abac0	cmp	w8, #0x2
00000000002abac4	b.ne	0x2ab9b4
00000000002abac8	ldr	x0, [x19, #0x138]
00000000002abacc	bl	__Z21AdjustR1R2OrientationR11CDXDocument
00000000002abad0	ldr	w8, [x19, #0x88]
00000000002abad4	cmp	w8, #0x8
00000000002abad8	b.ne	0x2ab9b4
00000000002abadc	ldr	w8, [x19, #0x8c]
00000000002abae0	cmp	w8, #0x4
00000000002abae4	b.ne	0x2ab9b4
00000000002abae8	ldr	x0, [x19, #0x138]
00000000002abaec	mov	x1, x19
00000000002abaf0	bl	__Z21AdjustBaseOrientationR11CDXDocumentRK18cceMonomerTemplate
00000000002abaf4	b	0x2ab9b4
00000000002abaf8	b	0x2abafc
00000000002abafc	mov	x19, x0
00000000002abb00	ldrsb	w8, [sp, #0x2f]
00000000002abb04	tbz	w8, #0x1f, 0x2abb10
00000000002abb08	ldr	x0, [sp, #0x18]
00000000002abb0c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002abb10	mov	x0, x19
00000000002abb14	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cceMonomerTemplate::GetCanonicalStructureIdentifier() const`

- **符号原名**：`__ZNK18cceMonomerTemplate31GetCanonicalStructureIdentifierEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：96 行

```asm
00000000002b22a4	sub	sp, sp, #0x130
00000000002b22a8	stp	x28, x27, [sp, #0xd0]
00000000002b22ac	stp	x26, x25, [sp, #0xe0]
00000000002b22b0	stp	x24, x23, [sp, #0xf0]
00000000002b22b4	stp	x22, x21, [sp, #0x100]
00000000002b22b8	stp	x20, x19, [sp, #0x110]
00000000002b22bc	stp	x29, x30, [sp, #0x120]
00000000002b22c0	add	x29, sp, #0x120
00000000002b22c4	mov	x20, x0
00000000002b22c8	mov	x19, x8
00000000002b22cc	bl	__ZNK18cceMonomerTemplate18GetCanonicalSMILESEv
00000000002b22d0	ldr	x26, [x20, #0xc0]
00000000002b22d4	add	x23, x20, #0xc8
00000000002b22d8	cmp	x26, x23
00000000002b22dc	b.eq	0x2b23bc
00000000002b22e0	add	x24, sp, #0x18
00000000002b22e4	add	x20, x24, #0x18
00000000002b22e8	adrp	x21, 1646 ; 0x920000
00000000002b22ec	add	x21, x21, #0x649 ; literal pool for: "|"
00000000002b22f0	adrp	x22, 1638 ; 0x918000
00000000002b22f4	add	x22, x22, #0x660 ; literal pool for: ":"
00000000002b22f8	mov	x25, sp
00000000002b22fc	add	x1, x26, #0x20
00000000002b2300	add	x0, sp, #0x18
00000000002b2304	bl	__ZNSt3__14pairIKNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE28cceMonomerTemplateAttachmentEC2B8ue170006ERKS9_
00000000002b2308	mov	x0, x19
00000000002b230c	mov	x1, x21
00000000002b2310	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000002b2314	ldrb	w8, [sp, #0x2f]
00000000002b2318	sxtb	w9, w8
00000000002b231c	ldp	x10, x11, [sp, #0x18]
00000000002b2320	cmp	w9, #0x0
00000000002b2324	csel	x1, x10, x24, lt
00000000002b2328	csel	x2, x11, x8, lt
00000000002b232c	mov	x0, x19
00000000002b2330	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000002b2334	mov	x0, x19
00000000002b2338	mov	x1, x22
00000000002b233c	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000002b2340	mov	x8, sp
00000000002b2344	mov	x0, x20
00000000002b2348	bl	__ZNK28cceMonomerTemplateAttachment26GetCanonicalCapGroupSMILESEv
00000000002b234c	ldrb	w8, [sp, #0x17]
00000000002b2350	sxtb	w9, w8
00000000002b2354	ldp	x10, x11, [sp]
00000000002b2358	cmp	w9, #0x0
00000000002b235c	csel	x1, x10, x25, lt
00000000002b2360	csel	x2, x11, x8, lt
00000000002b2364	mov	x0, x19
00000000002b2368	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000002b236c	ldrsb	w8, [sp, #0x17]
00000000002b2370	tbz	w8, #0x1f, 0x2b237c
00000000002b2374	ldr	x0, [sp]
00000000002b2378	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002b237c	add	x0, sp, #0x18
00000000002b2380	bl	__ZNSt3__14pairIKNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE28cceMonomerTemplateAttachmentED2Ev
00000000002b2384	ldr	x9, [x26, #0x8]
00000000002b2388	cbz	x9, 0x2b239c
00000000002b238c	mov	x8, x9
00000000002b2390	ldr	x9, [x9]
00000000002b2394	cbnz	x9, 0x2b238c
00000000002b2398	b	0x2b23b0
00000000002b239c	ldr	x8, [x26, #0x10]
00000000002b23a0	ldr	x9, [x8]
00000000002b23a4	cmp	x9, x26
00000000002b23a8	mov	x26, x8
00000000002b23ac	b.ne	0x2b239c
00000000002b23b0	mov	x26, x8
00000000002b23b4	cmp	x8, x23
00000000002b23b8	b.ne	0x2b22fc
00000000002b23bc	ldp	x29, x30, [sp, #0x120]
00000000002b23c0	ldp	x20, x19, [sp, #0x110]
00000000002b23c4	ldp	x22, x21, [sp, #0x100]
00000000002b23c8	ldp	x24, x23, [sp, #0xf0]
00000000002b23cc	ldp	x26, x25, [sp, #0xe0]
00000000002b23d0	ldp	x28, x27, [sp, #0xd0]
00000000002b23d4	add	sp, sp, #0x130
00000000002b23d8	ret
00000000002b23dc	b	0x2b2400
00000000002b23e0	mov	x20, x0
00000000002b23e4	b	0x2b240c
00000000002b23e8	mov	x20, x0
00000000002b23ec	ldrsb	w8, [sp, #0x17]
00000000002b23f0	tbz	w8, #0x1f, 0x2b2404
00000000002b23f4	ldr	x0, [sp]
00000000002b23f8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002b23fc	b	0x2b2404
00000000002b2400	mov	x20, x0
00000000002b2404	add	x0, sp, #0x18
00000000002b2408	bl	__ZNSt3__14pairIKNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE28cceMonomerTemplateAttachmentED2Ev
00000000002b240c	ldrsb	w8, [x19, #0x17]
00000000002b2410	tbz	w8, #0x1f, 0x2b241c
00000000002b2414	ldr	x0, [x19]
00000000002b2418	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002b241c	mov	x0, x20
00000000002b2420	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cceMonomerTemplate::SmilesToMonomerCDXML(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN18cceMonomerTemplate20SmilesToMonomerCDXMLERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：83 行

```asm
00000000002b1b38	sub	sp, sp, #0x60
00000000002b1b3c	stp	x20, x19, [sp, #0x40]
00000000002b1b40	stp	x29, x30, [sp, #0x50]
00000000002b1b44	add	x29, sp, #0x50
00000000002b1b48	mov	x19, x8
00000000002b1b4c	mov	w1, #0x0
00000000002b1b50	mov	x2, #0x0
00000000002b1b54	mov	x3, #0x0
00000000002b1b58	mov	x4, #0x0
00000000002b1b5c	bl	__Z13ccSmilesToMolRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEjPiS8_PP5ccErr
00000000002b1b60	cbz	x0, 0x2b1b84
00000000002b1b64	adrp	x1, 1809 ; 0x9c2000
00000000002b1b68	add	x1, x1, #0x98
00000000002b1b6c	adrp	x2, 1828 ; 0x9d5000
00000000002b1b70	add	x2, x2, #0xc68
00000000002b1b74	mov	x3, #0x0
00000000002b1b78	bl	0x889340 ; symbol stub for: ___dynamic_cast
00000000002b1b7c	mov	x1, x0
00000000002b1b80	b	0x2b1b88
00000000002b1b84	mov	x1, #0x0
00000000002b1b88	sub	x0, x29, #0x20
00000000002b1b8c	bl	__ZN5boost10shared_ptrI10ccMoleculeEC2IS1_EEPT_
00000000002b1b90	ldur	x0, [x29, #-0x20]
00000000002b1b94	cbz	x0, 0x2b1c18
00000000002b1b98	movi	d0, #0000000000000000
00000000002b1b9c	mov	w1, #0x600
00000000002b1ba0	mov	x2, #0x0
00000000002b1ba4	mov	x3, #0x0
00000000002b1ba8	mov	x4, #0x0
00000000002b1bac	mov	x5, #0x0
00000000002b1bb0	mov	x6, #0x0
00000000002b1bb4	bl	__Z11SDG_CleanUpP10ccMoleculejPK5ccSetS3_dP9SdgStylesP14csTimeout_BaseP12sdgException
00000000002b1bb8	ldur	x0, [x29, #-0x20]
00000000002b1bbc	mov	x1, #0x0
00000000002b1bc0	mov	x2, #0x0
00000000002b1bc4	mov	x3, #0x0
00000000002b1bc8	mov	w4, #0x0
00000000002b1bcc	mov	w5, #0x0
00000000002b1bd0	mov	x6, #0x0
00000000002b1bd4	mov	x7, #0x0
00000000002b1bd8	bl	__Z15CcMoleculeToCdxRK20ccMoleculeOrReactionPKcPNSt3__13mapIPK10ccMoleculeNS4_6vectorIiNS4_9allocatorIiEEEENS4_4lessIS8_EENSA_INS4_4pairIKS8_SC_EEEEEESK_jbPK8ccRect2DPK17ccDrawingSettings
00000000002b1bdc	mov	x1, x0
00000000002b1be0	add	x0, sp, #0x20
00000000002b1be4	bl	__ZN5boost10shared_ptrI11CDXDocumentEC2IS1_EEPT_
00000000002b1be8	ldr	x0, [sp, #0x20]
00000000002b1bec	cbz	x0, 0x2b1c24
00000000002b1bf0	add	x8, sp, #0x8
00000000002b1bf4	bl	__Z40ConvertRGroupsToExternalConnectionPointsP11CDXDocument
00000000002b1bf8	ldr	x0, [sp, #0x8]
00000000002b1bfc	cbz	x0, 0x2b1c08
00000000002b1c00	str	x0, [sp, #0x10]
00000000002b1c04	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002b1c08	ldr	x0, [sp, #0x20]
00000000002b1c0c	mov	x8, x19
00000000002b1c10	bl	__Z14GetCDXMLStringRK11CDXDocument
00000000002b1c14	b	0x2b1c2c
00000000002b1c18	stp	xzr, xzr, [x19]
00000000002b1c1c	str	xzr, [x19, #0x10]
00000000002b1c20	b	0x2b1c38
00000000002b1c24	stp	xzr, xzr, [x19]
00000000002b1c28	str	xzr, [x19, #0x10]
00000000002b1c2c	add	x8, sp, #0x20
00000000002b1c30	add	x0, x8, #0x8
00000000002b1c34	bl	__ZN5boost6detail12shared_countD2Ev
00000000002b1c38	sub	x8, x29, #0x20
00000000002b1c3c	add	x0, x8, #0x8
00000000002b1c40	bl	__ZN5boost6detail12shared_countD2Ev
00000000002b1c44	ldp	x29, x30, [sp, #0x50]
00000000002b1c48	ldp	x20, x19, [sp, #0x40]
00000000002b1c4c	add	sp, sp, #0x60
00000000002b1c50	ret
00000000002b1c54	b	0x2b1c6c
00000000002b1c58	mov	x19, x0
00000000002b1c5c	add	x8, sp, #0x20
00000000002b1c60	add	x0, x8, #0x8
00000000002b1c64	bl	__ZN5boost6detail12shared_countD2Ev
00000000002b1c68	b	0x2b1c70
00000000002b1c6c	mov	x19, x0
00000000002b1c70	sub	x8, x29, #0x20
00000000002b1c74	add	x0, x8, #0x8
00000000002b1c78	bl	__ZN5boost6detail12shared_countD2Ev
00000000002b1c7c	mov	x0, x19
00000000002b1c80	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cceMonomerTemplate::cceMonomerTemplate()`

- **符号原名**：`__ZN18cceMonomerTemplateC2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：82 行

```asm
00000000002aa8d4	sub	sp, sp, #0x50
00000000002aa8d8	stp	x24, x23, [sp, #0x10]
00000000002aa8dc	stp	x22, x21, [sp, #0x20]
00000000002aa8e0	stp	x20, x19, [sp, #0x30]
00000000002aa8e4	stp	x29, x30, [sp, #0x40]
00000000002aa8e8	add	x29, sp, #0x40
00000000002aa8ec	mov	x19, x0
00000000002aa8f0	str	wzr, [x0]
00000000002aa8f4	mov	x21, x0
00000000002aa8f8	str	xzr, [x21, #0x8]!
00000000002aa8fc	movi.2d	v0, #0000000000000000
00000000002aa900	mov	x22, x0
00000000002aa904	str	q0, [x22, #0x28]!
00000000002aa908	add	x23, x0, #0x40
00000000002aa90c	stp	xzr, xzr, [x0, #0x10]
00000000002aa910	str	wzr, [x0, #0x20]
00000000002aa914	stur	q0, [x0, #0x38]
00000000002aa918	stur	q0, [x0, #0x48]
00000000002aa91c	stur	q0, [x0, #0x58]
00000000002aa920	stur	q0, [x0, #0x68]
00000000002aa924	stur	q0, [x0, #0x78]
00000000002aa928	movi.2s	v0, #0x1
00000000002aa92c	add	x0, x0, #0x90
00000000002aa930	str	d0, [x19, #0x88]
00000000002aa934	adrp	x1, 1654 ; 0x920000
00000000002aa938	add	x1, x1, #0x392 ; literal pool for: "Revvity Inc."
00000000002aa93c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002aa940	stp	xzr, xzr, [x19, #0xa8]
00000000002aa944	stp	xzr, xzr, [x19, #0xd0]
00000000002aa948	mov	x8, x19
00000000002aa94c	str	xzr, [x8, #0xc8]!
00000000002aa950	stp	xzr, x8, [x19, #0xb8]
00000000002aa954	stp	xzr, xzr, [x19, #0xe0]
00000000002aa958	mov	w8, #0x1
00000000002aa95c	str	w8, [x19, #0xf0]
00000000002aa960	strb	wzr, [x19, #0xf4]
00000000002aa964	str	wzr, [x19, #0xf8]
00000000002aa968	strb	wzr, [x19, #0xfc]
00000000002aa96c	movi.2d	v0, #0000000000000000
00000000002aa970	stp	q0, q0, [x19, #0x100]
00000000002aa974	stp	q0, q0, [x19, #0x120]
00000000002aa978	stp	q0, q0, [x19, #0x140]
00000000002aa97c	stp	q0, q0, [x19, #0x160]
00000000002aa980	str	q0, [x19, #0x180]
00000000002aa984	adrp	x9, 1817 ; 0x9c3000
00000000002aa988	add	x9, x9, #0x8a8
00000000002aa98c	str	w8, [x19, #0x190]
00000000002aa990	add	x9, x9, #0x10
00000000002aa994	str	x9, [x19, #0x198]
00000000002aa998	stp	q0, q0, [x19, #0x1a0]
00000000002aa99c	mov	w9, #0x3f800000
00000000002aa9a0	str	w9, [x19, #0x1c0]
00000000002aa9a4	stp	xzr, xzr, [x19, #0x1c8]
00000000002aa9a8	stp	xzr, x8, [x19, #0x1d8]
00000000002aa9ac	mov	x0, x19
00000000002aa9b0	ldp	x29, x30, [sp, #0x40]
00000000002aa9b4	ldp	x20, x19, [sp, #0x30]
00000000002aa9b8	ldp	x22, x21, [sp, #0x20]
00000000002aa9bc	ldp	x24, x23, [sp, #0x10]
00000000002aa9c0	add	sp, sp, #0x50
00000000002aa9c4	ret
00000000002aa9c8	mov	x20, x0
00000000002aa9cc	ldrsb	w8, [x19, #0x87]
00000000002aa9d0	tbz	w8, #0x1f, 0x2aa9dc
00000000002aa9d4	ldr	x0, [x19, #0x70]
00000000002aa9d8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002aa9dc	ldrsb	w8, [x19, #0x6f]
00000000002aa9e0	tbz	w8, #0x1f, 0x2aa9ec
00000000002aa9e4	ldr	x0, [x19, #0x58]
00000000002aa9e8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002aa9ec	str	x23, [sp, #0x8]
00000000002aa9f0	add	x0, sp, #0x8
00000000002aa9f4	bl	__ZNSt3__16vectorIN18cceMonomerTemplate16CollectionMemberENS_9allocatorIS2_EEE16__destroy_vectorclB8ue170006Ev
00000000002aa9f8	str	x22, [sp, #0x8]
00000000002aa9fc	add	x0, sp, #0x8
00000000002aaa00	bl	__ZNSt3__16vectorIN18cceMonomerTemplate16CollectionMemberENS_9allocatorIS2_EEE16__destroy_vectorclB8ue170006Ev
00000000002aaa04	ldrsb	w8, [x19, #0x1f]
00000000002aaa08	tbz	w8, #0x1f, 0x2aaa14
00000000002aaa0c	ldr	x0, [x21]
00000000002aaa10	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002aaa14	mov	x0, x20
00000000002aaa18	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cceMonomerTemplate::GenerateScreenAndAbasSearchObjects(boost::shared_ptr<CDXDocument const> const&, bool, bool, boost::shared_ptr<ccScreen const>&, boost::shared_ptr<ccAbasQuery>&)`

- **符号原名**：`__ZN18cceMonomerTemplate34GenerateScreenAndAbasSearchObjectsERKN5boost10shared_ptrIK11CDXDocumentEEbbRNS1_IK8ccScreenEERNS1_I11ccAbasQueryEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：80 行

```asm
00000000002b1824	sub	sp, sp, #0x80
00000000002b1828	stp	x26, x25, [sp, #0x30]
00000000002b182c	stp	x24, x23, [sp, #0x40]
00000000002b1830	stp	x22, x21, [sp, #0x50]
00000000002b1834	stp	x20, x19, [sp, #0x60]
00000000002b1838	stp	x29, x30, [sp, #0x70]
00000000002b183c	add	x29, sp, #0x70
00000000002b1840	ldr	x0, [x0]
00000000002b1844	cbz	x0, 0x2b1924
00000000002b1848	mov	x19, x4
00000000002b184c	mov	x20, x3
00000000002b1850	mov	x21, x2
00000000002b1854	mov	x22, x1
00000000002b1858	mov	x1, #0x0
00000000002b185c	bl	__ZN18cceMonomerTemplate23GetMoleculeForSearchingEPK11CDXDocumentPNSt3__112basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEE
00000000002b1860	mov	x1, x0
00000000002b1864	add	x25, sp, #0x10
00000000002b1868	add	x0, sp, #0x10
00000000002b186c	bl	__ZN5boost10shared_ptrI20ccMoleculeOrReactionEC2IS1_EEPT_
00000000002b1870	ldr	x0, [sp, #0x10]
00000000002b1874	cbz	x0, 0x2b1914
00000000002b1878	mov	x24, sp
00000000002b187c	mov	x8, sp
00000000002b1880	mov	x1, x22
00000000002b1884	mov	x2, x21
00000000002b1888	bl	__ZN10cceMonomer9GetScreenERK20ccMoleculeOrReactionbb
00000000002b188c	add	x8, sp, #0x20
00000000002b1890	add	x23, x8, #0x8
00000000002b1894	add	x24, x24, #0x8
00000000002b1898	ldp	x8, x9, [sp]
00000000002b189c	stp	xzr, xzr, [sp]
00000000002b18a0	ldp	x10, x11, [x20]
00000000002b18a4	stp	x8, x9, [x20]
00000000002b18a8	stp	x10, x11, [sp, #0x20]
00000000002b18ac	mov	x0, x23
00000000002b18b0	bl	__ZN5boost6detail12shared_countD2Ev
00000000002b18b4	mov	x0, x24
00000000002b18b8	bl	__ZN5boost6detail12shared_countD2Ev
00000000002b18bc	ldr	x0, [sp, #0x10]
00000000002b18c0	mov	x24, sp
00000000002b18c4	mov	x8, sp
00000000002b18c8	mov	x1, x22
00000000002b18cc	mov	x2, x21
00000000002b18d0	bl	__ZN10cceMonomer12GetAbasQueryERK20ccMoleculeOrReactionbb
00000000002b18d4	add	x21, x24, #0x8
00000000002b18d8	ldp	x8, x9, [sp]
00000000002b18dc	stp	xzr, xzr, [sp]
00000000002b18e0	ldp	x10, x11, [x19]
00000000002b18e4	stp	x8, x9, [x19]
00000000002b18e8	stp	x10, x11, [sp, #0x20]
00000000002b18ec	mov	x0, x23
00000000002b18f0	bl	__ZN5boost6detail12shared_countD2Ev
00000000002b18f4	mov	x0, x21
00000000002b18f8	bl	__ZN5boost6detail12shared_countD2Ev
00000000002b18fc	ldr	x8, [x20]
00000000002b1900	cbz	x8, 0x2b1914
00000000002b1904	ldr	x8, [x19]
00000000002b1908	cmp	x8, #0x0
00000000002b190c	cset	w19, ne
00000000002b1910	b	0x2b1918
00000000002b1914	mov	w19, #0x0
00000000002b1918	add	x0, x25, #0x8
00000000002b191c	bl	__ZN5boost6detail12shared_countD2Ev
00000000002b1920	b	0x2b1928
00000000002b1924	mov	w19, #0x0
00000000002b1928	mov	x0, x19
00000000002b192c	ldp	x29, x30, [sp, #0x70]
00000000002b1930	ldp	x20, x19, [sp, #0x60]
00000000002b1934	ldp	x22, x21, [sp, #0x50]
00000000002b1938	ldp	x24, x23, [sp, #0x40]
00000000002b193c	ldp	x26, x25, [sp, #0x30]
00000000002b1940	add	sp, sp, #0x80
00000000002b1944	ret
00000000002b1948	b	0x2b194c
00000000002b194c	mov	x19, x0
00000000002b1950	add	x8, sp, #0x10
00000000002b1954	add	x0, x8, #0x8
00000000002b1958	bl	__ZN5boost6detail12shared_countD2Ev
00000000002b195c	mov	x0, x19
00000000002b1960	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cceMonomerTemplate::GetCreatedDate() const`

- **符号原名**：`__ZNK18cceMonomerTemplate14GetCreatedDateEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：79 行

```asm
00000000002ab634	sub	sp, sp, #0x180
00000000002ab638	stp	x28, x27, [sp, #0x140]
00000000002ab63c	stp	x22, x21, [sp, #0x150]
00000000002ab640	stp	x20, x19, [sp, #0x160]
00000000002ab644	stp	x29, x30, [sp, #0x170]
00000000002ab648	add	x29, sp, #0x170
00000000002ab64c	mov	x20, x0
00000000002ab650	ldrsb	w8, [x0, #0xbf]
00000000002ab654	tbnz	w8, #0x1f, 0x2ab660
00000000002ab658	and	x8, x8, #0xff
00000000002ab65c	b	0x2ab664
00000000002ab660	ldr	x8, [x20, #0xb0]
00000000002ab664	add	x19, x20, #0xa8
00000000002ab668	cbnz	x8, 0x2ab738
00000000002ab66c	add	x21, sp, #0x28
00000000002ab670	add	x0, sp, #0x28
00000000002ab674	bl	__ZNSt3__118basic_stringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006Ev
00000000002ab678	mov	x0, #0x0
00000000002ab67c	bl	0x889c4c ; symbol stub for: _time
00000000002ab680	str	x0, [sp, #0x20]
00000000002ab684	add	x0, sp, #0x20
00000000002ab688	bl	0x8895e0 ; symbol stub for: _gmtime
00000000002ab68c	add	x8, x21, #0x10
00000000002ab690	adrp	x9, 1653 ; 0x920000
00000000002ab694	add	x9, x9, #0x39f ; literal pool for: "%FT%TZ"
00000000002ab698	stp	x0, x9, [sp, #0x8]
00000000002ab69c	add	x1, sp, #0x8
00000000002ab6a0	mov	x0, x8
00000000002ab6a4	bl	__ZNSt3__1lsB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_RKNS_9__iom_t10IS4_EE
00000000002ab6a8	add	x8, sp, #0x28
00000000002ab6ac	add	x21, x8, #0x18
00000000002ab6b0	add	x8, sp, #0x8
00000000002ab6b4	mov	x0, x21
00000000002ab6b8	bl	__ZNKSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEE3strEv
00000000002ab6bc	ldrsb	w8, [x20, #0xbf]
00000000002ab6c0	tbz	w8, #0x1f, 0x2ab6cc
00000000002ab6c4	ldr	x0, [x19]
00000000002ab6c8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002ab6cc	ldur	q0, [sp, #0x8]
00000000002ab6d0	str	q0, [x19]
00000000002ab6d4	ldr	x8, [sp, #0x18]
00000000002ab6d8	str	x8, [x19, #0x10]
00000000002ab6dc	adrp	x20, 1837 ; 0x9d8000
00000000002ab6e0	add	x20, x20, #0x860
00000000002ab6e4	ldr	x8, [x20]
00000000002ab6e8	str	x8, [sp, #0x28]
00000000002ab6ec	ldur	x8, [x8, #-0x18]
00000000002ab6f0	add	x22, sp, #0x28
00000000002ab6f4	ldp	x9, x10, [x20, #0x40]
00000000002ab6f8	str	x9, [x22, x8]
00000000002ab6fc	adrp	x8, 1837 ; 0x9d8000
00000000002ab700	add	x8, x8, #0x750
00000000002ab704	add	x8, x8, #0x10
00000000002ab708	stp	x10, x8, [sp, #0x38]
00000000002ab70c	ldrsb	w8, [sp, #0x97]
00000000002ab710	tbz	w8, #0x1f, 0x2ab71c
00000000002ab714	ldr	x0, [sp, #0x80]
00000000002ab718	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002ab71c	mov	x0, x21
00000000002ab720	bl	0x88904c ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEED2Ev
00000000002ab724	add	x1, x20, #0x8
00000000002ab728	add	x0, sp, #0x28
00000000002ab72c	bl	0x88901c ; symbol stub for: __ZNSt3__114basic_iostreamIcNS_11char_traitsIcEEED2Ev
00000000002ab730	add	x0, x22, #0x80
00000000002ab734	bl	0x8891c0 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
00000000002ab738	mov	x0, x19
00000000002ab73c	ldp	x29, x30, [sp, #0x170]
00000000002ab740	ldp	x20, x19, [sp, #0x160]
00000000002ab744	ldp	x22, x21, [sp, #0x150]
00000000002ab748	ldp	x28, x27, [sp, #0x140]
00000000002ab74c	add	sp, sp, #0x180
00000000002ab750	ret
00000000002ab754	b	0x2ab75c
00000000002ab758	b	0x2ab75c
00000000002ab75c	mov	x19, x0
00000000002ab760	add	x0, sp, #0x28
00000000002ab764	bl	__ZNSt3__118basic_stringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEED1Ev
00000000002ab768	mov	x0, x19
00000000002ab76c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cceMonomerTemplate::GetCanonicalSMILES() const`

- **符号原名**：`__ZNK18cceMonomerTemplate18GetCanonicalSMILESEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：79 行

```asm
00000000002b2168	sub	sp, sp, #0x50
00000000002b216c	stp	x22, x21, [sp, #0x20]
00000000002b2170	stp	x20, x19, [sp, #0x30]
00000000002b2174	stp	x29, x30, [sp, #0x40]
00000000002b2178	add	x29, sp, #0x40
00000000002b217c	mov	x19, x8
00000000002b2180	add	x8, sp, #0x10
00000000002b2184	bl	__ZNK18cceMonomerTemplate41GetStructureWithAttachmentPointsAsRGroupsEv
00000000002b2188	ldr	x0, [sp, #0x10]
00000000002b218c	add	x8, sp, #0x8
00000000002b2190	mov	x1, #0x0
00000000002b2194	mov	x2, #0x0
00000000002b2198	mov	w3, #0x4
00000000002b219c	mov	x4, #0x0
00000000002b21a0	mov	x5, #0x0
00000000002b21a4	bl	__Z15CdxToCcMoleculePK11CDXDocumentPNSt3__18multimapIi15ccComponentAtomNS2_4lessIiEENS2_9allocatorINS2_4pairIKiS4_EEEEEEPNS3_Ii15ccComponentBondS6_NS7_INS8_IS9_SE_EEEEEEjPNS2_6vectorINS2_12basic_stringIcNS2_11char_traitsIcEENS7_IcEEEENS7_ISO_EEEEPP5ccErr
00000000002b21a8	ldr	x0, [sp, #0x8]
00000000002b21ac	ldr	x8, [x0]
00000000002b21b0	ldr	x9, [x8, #0x100]
00000000002b21b4	mov	x8, x19
00000000002b21b8	mov	w1, #0x20
00000000002b21bc	blr	x9
00000000002b21c0	ldrb	w8, [x19, #0x17]
00000000002b21c4	sxtb	w9, w8
00000000002b21c8	ldr	x10, [x19, #0x8]
00000000002b21cc	cmp	w9, #0x0
00000000002b21d0	csel	x8, x10, x8, lt
00000000002b21d4	cbz	x8, 0x2b2210
00000000002b21d8	ldr	x0, [sp, #0x8]
00000000002b21dc	str	xzr, [sp, #0x8]
00000000002b21e0	cbz	x0, 0x2b21f0
00000000002b21e4	ldr	x8, [x0]
00000000002b21e8	ldr	x8, [x8, #0x8]
00000000002b21ec	blr	x8
00000000002b21f0	add	x8, sp, #0x10
00000000002b21f4	add	x0, x8, #0x8
00000000002b21f8	bl	__ZN5boost6detail12shared_countD2Ev
00000000002b21fc	ldp	x29, x30, [sp, #0x40]
00000000002b2200	ldp	x20, x19, [sp, #0x30]
00000000002b2204	ldp	x22, x21, [sp, #0x20]
00000000002b2208	add	sp, sp, #0x50
00000000002b220c	ret
00000000002b2210	mov	w0, #0x10
00000000002b2214	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
00000000002b2218	mov	x21, x0
00000000002b221c	adrp	x1, 1646 ; 0x920000
00000000002b2220	add	x1, x1, #0x619 ; literal pool for: "Unable to generate canonical SMILES for monomer"
00000000002b2224	bl	0x888c2c ; symbol stub for: __ZNSt13runtime_errorC1EPKc
00000000002b2228	adrp	x1, 1778 ; 0x9a4000
00000000002b222c	ldr	x1, [x1, #0x9c8] ; literal pool symbol address: __ZTISt13runtime_error
00000000002b2230	adrp	x2, 1778 ; 0x9a4000
00000000002b2234	ldr	x2, [x2, #0x460] ; literal pool symbol address: __ZNSt13runtime_errorD1Ev
00000000002b2238	mov	x0, x21
00000000002b223c	bl	0x889334 ; symbol stub for: ___cxa_throw
00000000002b2240	brk	#0x1
00000000002b2244	mov	x20, x0
00000000002b2248	b	0x2b2258
00000000002b224c	mov	x20, x0
00000000002b2250	mov	x0, x21
00000000002b2254	bl	0x8892ec ; symbol stub for: ___cxa_free_exception
00000000002b2258	ldrsb	w8, [x19, #0x17]
00000000002b225c	tbz	w8, #0x1f, 0x2b2270
00000000002b2260	ldr	x0, [x19]
00000000002b2264	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002b2268	b	0x2b2270
00000000002b226c	mov	x20, x0
00000000002b2270	ldr	x0, [sp, #0x8]
00000000002b2274	str	xzr, [sp, #0x8]
00000000002b2278	cbz	x0, 0x2b2290
00000000002b227c	ldr	x8, [x0]
00000000002b2280	ldr	x8, [x8, #0x8]
00000000002b2284	blr	x8
00000000002b2288	b	0x2b2290
00000000002b228c	mov	x20, x0
00000000002b2290	add	x8, sp, #0x10
00000000002b2294	add	x0, x8, #0x8
00000000002b2298	bl	__ZN5boost6detail12shared_countD2Ev
00000000002b229c	mov	x0, x20
00000000002b22a0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cceMonomerTemplate::GenerateFormulaAndAbasSearchObjects(boost::shared_ptr<CDXDocument const> const&, bool, bool, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&, boost::shared_ptr<ccAbasQuery>&)`

- **符号原名**：`__ZN18cceMonomerTemplate35GenerateFormulaAndAbasSearchObjectsERKN5boost10shared_ptrIK11CDXDocumentEEbbRNSt3__112basic_stringIcNS7_11char_traitsIcEENS7_9allocatorIcEEEERNS1_I11ccAbasQueryEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：78 行

```asm
00000000002b15b8	sub	sp, sp, #0x70
00000000002b15bc	stp	x24, x23, [sp, #0x30]
00000000002b15c0	stp	x22, x21, [sp, #0x40]
00000000002b15c4	stp	x20, x19, [sp, #0x50]
00000000002b15c8	stp	x29, x30, [sp, #0x60]
00000000002b15cc	add	x29, sp, #0x60
00000000002b15d0	ldr	x0, [x0]
00000000002b15d4	cbz	x0, 0x2b16b4
00000000002b15d8	mov	x19, x4
00000000002b15dc	mov	x20, x3
00000000002b15e0	mov	x21, x2
00000000002b15e4	mov	x22, x1
00000000002b15e8	mov	x1, #0x0
00000000002b15ec	bl	__ZN18cceMonomerTemplate23GetMoleculeForSearchingEPK11CDXDocumentPNSt3__112basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEE
00000000002b15f0	mov	x1, x0
00000000002b15f4	add	x23, sp, #0x10
00000000002b15f8	add	x0, sp, #0x10
00000000002b15fc	bl	__ZN5boost10shared_ptrI20ccMoleculeOrReactionEC2IS1_EEPT_
00000000002b1600	ldr	x0, [sp, #0x10]
00000000002b1604	cbz	x0, 0x2b16a4
00000000002b1608	ldr	x8, [x0]
00000000002b160c	ldr	x8, [x8, #0x78]
00000000002b1610	mov	w1, #0x1
00000000002b1614	blr	x8
00000000002b1618	ldr	x0, [sp, #0x10]
00000000002b161c	ldr	x8, [x0]
00000000002b1620	ldr	x8, [x8, #0x110]
00000000002b1624	mov	x1, #0x0
00000000002b1628	blr	x8
00000000002b162c	mov	x1, x0
00000000002b1630	mov	x0, x20
00000000002b1634	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000002b1638	ldr	x0, [sp, #0x10]
00000000002b163c	mov	x24, sp
00000000002b1640	mov	x8, sp
00000000002b1644	mov	x1, x22
00000000002b1648	mov	x2, x21
00000000002b164c	bl	__ZN10cceMonomer12GetAbasQueryERK20ccMoleculeOrReactionbb
00000000002b1650	add	x8, sp, #0x20
00000000002b1654	add	x0, x8, #0x8
00000000002b1658	add	x21, x24, #0x8
00000000002b165c	ldp	x8, x9, [sp]
00000000002b1660	stp	xzr, xzr, [sp]
00000000002b1664	ldp	x10, x11, [x19]
00000000002b1668	stp	x8, x9, [x19]
00000000002b166c	stp	x10, x11, [sp, #0x20]
00000000002b1670	bl	__ZN5boost6detail12shared_countD2Ev
00000000002b1674	mov	x0, x21
00000000002b1678	bl	__ZN5boost6detail12shared_countD2Ev
00000000002b167c	ldrb	w8, [x20, #0x17]
00000000002b1680	sxtb	w9, w8
00000000002b1684	ldr	x10, [x20, #0x8]
00000000002b1688	cmp	w9, #0x0
00000000002b168c	csel	x8, x10, x8, lt
00000000002b1690	cbz	x8, 0x2b16a4
00000000002b1694	ldr	x8, [x19]
00000000002b1698	cmp	x8, #0x0
00000000002b169c	cset	w19, ne
00000000002b16a0	b	0x2b16a8
00000000002b16a4	mov	w19, #0x0
00000000002b16a8	add	x0, x23, #0x8
00000000002b16ac	bl	__ZN5boost6detail12shared_countD2Ev
00000000002b16b0	b	0x2b16b8
00000000002b16b4	mov	w19, #0x0
00000000002b16b8	mov	x0, x19
00000000002b16bc	ldp	x29, x30, [sp, #0x60]
00000000002b16c0	ldp	x20, x19, [sp, #0x50]
00000000002b16c4	ldp	x22, x21, [sp, #0x40]
00000000002b16c8	ldp	x24, x23, [sp, #0x30]
00000000002b16cc	add	sp, sp, #0x70
00000000002b16d0	ret
00000000002b16d4	b	0x2b16d8
00000000002b16d8	mov	x19, x0
00000000002b16dc	add	x8, sp, #0x10
00000000002b16e0	add	x0, x8, #0x8
00000000002b16e4	bl	__ZN5boost6detail12shared_countD2Ev
00000000002b16e8	mov	x0, x19
00000000002b16ec	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cceMonomerTemplate::SetCDXML(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN18cceMonomerTemplate8SetCDXMLERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：77 行

```asm
00000000002abc58	sub	sp, sp, #0x40
00000000002abc5c	stp	x20, x19, [sp, #0x20]
00000000002abc60	stp	x29, x30, [sp, #0x30]
00000000002abc64	add	x29, sp, #0x30
00000000002abc68	mov	x20, x1
00000000002abc6c	mov	x19, x0
00000000002abc70	adrp	x1, 1653 ; 0x920000
00000000002abc74	add	x1, x1, #0x3a6 ; literal pool for: "A blob's cdxml cannot be set"
00000000002abc78	add	x0, sp, #0x8
00000000002abc7c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002abc80	add	x1, sp, #0x8
00000000002abc84	mov	x0, x19
00000000002abc88	bl	__ZN18cceMonomerTemplate11ThrowIfBlobERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000002abc8c	ldrsb	w8, [sp, #0x1f]
00000000002abc90	tbz	w8, #0x1f, 0x2abc9c
00000000002abc94	ldr	x0, [sp, #0x8]
00000000002abc98	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002abc9c	adrp	x1, 1653 ; 0x920000
00000000002abca0	add	x1, x1, #0x3c3 ; literal pool for: "A collection monomer's cdxml cannot be set"
00000000002abca4	add	x0, sp, #0x8
00000000002abca8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002abcac	add	x1, sp, #0x8
00000000002abcb0	mov	x0, x19
00000000002abcb4	bl	__ZN18cceMonomerTemplate17ThrowIfCollectionERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000002abcb8	ldrsb	w8, [sp, #0x1f]
00000000002abcbc	tbz	w8, #0x1f, 0x2abcc8
00000000002abcc0	ldr	x0, [sp, #0x8]
00000000002abcc4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002abcc8	add	x0, x19, #0x178
00000000002abccc	mov	x1, x20
00000000002abcd0	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000002abcd4	ldrsb	w8, [x19, #0x15f]
00000000002abcd8	tbnz	w8, #0x1f, 0x2abce8
00000000002abcdc	strb	wzr, [x19, #0x148]
00000000002abce0	strb	wzr, [x19, #0x15f]
00000000002abce4	b	0x2abcf4
00000000002abce8	ldr	x8, [x19, #0x148]
00000000002abcec	strb	wzr, [x8]
00000000002abcf0	str	xzr, [x19, #0x150]
00000000002abcf4	ldp	x8, x9, [x19, #0x138]
00000000002abcf8	stp	xzr, xzr, [x19, #0x138]
00000000002abcfc	add	x10, sp, #0x8
00000000002abd00	add	x0, x10, #0x8
00000000002abd04	stp	x8, x9, [sp, #0x8]
00000000002abd08	bl	__ZN5boost6detail12shared_countD2Ev
00000000002abd0c	ldrsb	w8, [x19, #0x177]
00000000002abd10	tbnz	w8, #0x1f, 0x2abd20
00000000002abd14	strb	wzr, [x19, #0x160]
00000000002abd18	strb	wzr, [x19, #0x177]
00000000002abd1c	b	0x2abd2c
00000000002abd20	ldr	x8, [x19, #0x160]
00000000002abd24	strb	wzr, [x8]
00000000002abd28	str	xzr, [x19, #0x168]
00000000002abd2c	mov	x0, x19
00000000002abd30	bl	__ZN18cceMonomerTemplate22UpdateAttachmentPointsEv
00000000002abd34	ldr	w8, [x19, #0x88]
00000000002abd38	cmp	w8, #0x4
00000000002abd3c	cset	w8, eq
00000000002abd40	dup.2s	v0, w8
00000000002abd44	shl.2s	v0, v0, #0x1f
00000000002abd48	adrp	x8, 1717 ; 0x960000
00000000002abd4c	ldr	d1, [x8, #0xc78]
00000000002abd50	cmge.2s	v0, v0, #0
00000000002abd54	and.8b	v0, v0, v1
00000000002abd58	str	d0, [x19, #0x100]
00000000002abd5c	ldp	x29, x30, [sp, #0x30]
00000000002abd60	ldp	x20, x19, [sp, #0x20]
00000000002abd64	add	sp, sp, #0x40
00000000002abd68	ret
00000000002abd6c	b	0x2abd70
00000000002abd70	mov	x19, x0
00000000002abd74	ldrsb	w8, [sp, #0x1f]
00000000002abd78	tbz	w8, #0x1f, 0x2abd84
00000000002abd7c	ldr	x0, [sp, #0x8]
00000000002abd80	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002abd84	mov	x0, x19
00000000002abd88	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cceMonomerTemplate::SetMolfile(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN18cceMonomerTemplate10SetMolfileERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：77 行

```asm
00000000002acee4	sub	sp, sp, #0x40
00000000002acee8	stp	x20, x19, [sp, #0x20]
00000000002aceec	stp	x29, x30, [sp, #0x30]
00000000002acef0	add	x29, sp, #0x30
00000000002acef4	mov	x20, x1
00000000002acef8	mov	x19, x0
00000000002acefc	adrp	x1, 1652 ; 0x920000
00000000002acf00	add	x1, x1, #0x48a ; literal pool for: "A blob's molfile cannot be set"
00000000002acf04	add	x0, sp, #0x8
00000000002acf08	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002acf0c	add	x1, sp, #0x8
00000000002acf10	mov	x0, x19
00000000002acf14	bl	__ZN18cceMonomerTemplate11ThrowIfBlobERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000002acf18	ldrsb	w8, [sp, #0x1f]
00000000002acf1c	tbz	w8, #0x1f, 0x2acf28
00000000002acf20	ldr	x0, [sp, #0x8]
00000000002acf24	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002acf28	adrp	x1, 1652 ; 0x920000
00000000002acf2c	add	x1, x1, #0x4a9 ; literal pool for: "A collection monomer's molfile cannot be set"
00000000002acf30	add	x0, sp, #0x8
00000000002acf34	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002acf38	add	x1, sp, #0x8
00000000002acf3c	mov	x0, x19
00000000002acf40	bl	__ZN18cceMonomerTemplate17ThrowIfCollectionERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000002acf44	ldrsb	w8, [sp, #0x1f]
00000000002acf48	tbz	w8, #0x1f, 0x2acf54
00000000002acf4c	ldr	x0, [sp, #0x8]
00000000002acf50	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002acf54	add	x0, x19, #0x148
00000000002acf58	mov	x1, x20
00000000002acf5c	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000002acf60	ldrsb	w8, [x19, #0x18f]
00000000002acf64	tbnz	w8, #0x1f, 0x2acf74
00000000002acf68	strb	wzr, [x19, #0x178]
00000000002acf6c	strb	wzr, [x19, #0x18f]
00000000002acf70	b	0x2acf80
00000000002acf74	ldr	x8, [x19, #0x178]
00000000002acf78	strb	wzr, [x8]
00000000002acf7c	str	xzr, [x19, #0x180]
00000000002acf80	ldp	x8, x9, [x19, #0x138]
00000000002acf84	stp	xzr, xzr, [x19, #0x138]
00000000002acf88	add	x10, sp, #0x8
00000000002acf8c	add	x0, x10, #0x8
00000000002acf90	stp	x8, x9, [sp, #0x8]
00000000002acf94	bl	__ZN5boost6detail12shared_countD2Ev
00000000002acf98	ldrsb	w8, [x19, #0x177]
00000000002acf9c	tbnz	w8, #0x1f, 0x2acfac
00000000002acfa0	strb	wzr, [x19, #0x160]
00000000002acfa4	strb	wzr, [x19, #0x177]
00000000002acfa8	b	0x2acfb8
00000000002acfac	ldr	x8, [x19, #0x160]
00000000002acfb0	strb	wzr, [x8]
00000000002acfb4	str	xzr, [x19, #0x168]
00000000002acfb8	mov	x0, x19
00000000002acfbc	bl	__ZN18cceMonomerTemplate22UpdateAttachmentPointsEv
00000000002acfc0	ldr	w8, [x19, #0x88]
00000000002acfc4	cmp	w8, #0x4
00000000002acfc8	cset	w8, eq
00000000002acfcc	dup.2s	v0, w8
00000000002acfd0	shl.2s	v0, v0, #0x1f
00000000002acfd4	adrp	x8, 1716 ; 0x960000
00000000002acfd8	ldr	d1, [x8, #0xc78]
00000000002acfdc	cmge.2s	v0, v0, #0
00000000002acfe0	and.8b	v0, v0, v1
00000000002acfe4	str	d0, [x19, #0x100]
00000000002acfe8	ldp	x29, x30, [sp, #0x30]
00000000002acfec	ldp	x20, x19, [sp, #0x20]
00000000002acff0	add	sp, sp, #0x40
00000000002acff4	ret
00000000002acff8	b	0x2acffc
00000000002acffc	mov	x19, x0
00000000002ad000	ldrsb	w8, [sp, #0x1f]
00000000002ad004	tbz	w8, #0x1f, 0x2ad010
00000000002ad008	ldr	x0, [sp, #0x8]
00000000002ad00c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002ad010	mov	x0, x19
00000000002ad014	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cceMonomerTemplate::CollectionMember* std::__1::__partial_sort_impl[abi:ue170006]<std::__1::_ClassicAlgPolicy, std::__1::__less<void, void>&, cceMonomerTemplate::CollectionMember*, cceMonomerTemplate::CollectionMember*>(cceMonomerTemplate::CollectionMember*, cceMonomerTemplate::CollectionMember*, cceMonomerTemplate::CollectionMember*, std::__1::__less<void, void>&)`

- **符号原名**：`__ZNSt3__119__partial_sort_implB8ue170006INS_17_ClassicAlgPolicyERNS_6__lessIvvEEPN18cceMonomerTemplate16CollectionMemberES7_EET1_S8_S8_T2_OT0_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：77 行

```asm
00000000002b7948	sub	sp, sp, #0x60
00000000002b794c	stp	x26, x25, [sp, #0x10]
00000000002b7950	stp	x24, x23, [sp, #0x20]
00000000002b7954	stp	x22, x21, [sp, #0x30]
00000000002b7958	stp	x20, x19, [sp, #0x40]
00000000002b795c	stp	x29, x30, [sp, #0x50]
00000000002b7960	add	x29, sp, #0x50
00000000002b7964	mov	x21, x2
00000000002b7968	str	x0, [sp, #0x8]
00000000002b796c	cmp	x0, x1
00000000002b7970	b.eq	0x2b7a5c
00000000002b7974	mov	x19, x3
00000000002b7978	mov	x20, x1
00000000002b797c	mov	x22, x0
00000000002b7980	sub	x25, x1, x0
00000000002b7984	asr	x23, x25, #5
00000000002b7988	cmp	x25, #0x21
00000000002b798c	b.lt	0x2b79c0
00000000002b7990	sub	x8, x23, #0x2
00000000002b7994	lsr	x8, x8, #1
00000000002b7998	add	x26, x8, #0x1
00000000002b799c	add	x24, x22, x8, lsl #5
00000000002b79a0	mov	x0, x22
00000000002b79a4	mov	x1, x19
00000000002b79a8	mov	x2, x23
00000000002b79ac	mov	x3, x24
00000000002b79b0	bl	__ZNSt3__111__sift_downB8ue170006INS_17_ClassicAlgPolicyERNS_6__lessIvvEEPN18cceMonomerTemplate16CollectionMemberEEEvT1_OT0_NS_15iterator_traitsIS8_E15difference_typeES8_
00000000002b79b4	sub	x24, x24, #0x20
00000000002b79b8	sub	x26, x26, #0x1
00000000002b79bc	cbnz	x26, 0x2b79a0
00000000002b79c0	str	x20, [sp]
00000000002b79c4	cmp	x20, x21
00000000002b79c8	b.eq	0x2b7a20
00000000002b79cc	mov	x22, x20
00000000002b79d0	ldr	x1, [sp, #0x8]
00000000002b79d4	mov	x0, x22
00000000002b79d8	bl	__ZNK18cceMonomerTemplate16CollectionMemberltERKS0_
00000000002b79dc	cbz	w0, 0x2b7a04
00000000002b79e0	mov	x0, sp
00000000002b79e4	add	x1, sp, #0x8
00000000002b79e8	bl	__ZNSt3__18_IterOpsINS_17_ClassicAlgPolicyEE9iter_swapB8ue170006IRPN18cceMonomerTemplate16CollectionMemberES7_EEvOT_OT0_
00000000002b79ec	ldr	x0, [sp, #0x8]
00000000002b79f0	mov	x1, x19
00000000002b79f4	mov	x2, x23
00000000002b79f8	mov	x3, x0
00000000002b79fc	bl	__ZNSt3__111__sift_downB8ue170006INS_17_ClassicAlgPolicyERNS_6__lessIvvEEPN18cceMonomerTemplate16CollectionMemberEEEvT1_OT0_NS_15iterator_traitsIS8_E15difference_typeES8_
00000000002b7a00	ldr	x22, [sp]
00000000002b7a04	add	x22, x22, #0x20
00000000002b7a08	str	x22, [sp]
00000000002b7a0c	cmp	x22, x21
00000000002b7a10	b.ne	0x2b79d0
00000000002b7a14	ldr	x22, [sp, #0x8]
00000000002b7a18	sub	x25, x20, x22
00000000002b7a1c	b	0x2b7a24
00000000002b7a20	mov	x21, x20
00000000002b7a24	cmp	x25, #0x21
00000000002b7a28	b.lt	0x2b7a5c
00000000002b7a2c	lsr	x21, x25, #5
00000000002b7a30	mov	x0, x22
00000000002b7a34	mov	x1, x20
00000000002b7a38	mov	x2, x19
00000000002b7a3c	mov	x3, x21
00000000002b7a40	bl	__ZNSt3__110__pop_heapB8ue170006INS_17_ClassicAlgPolicyENS_6__lessIvvEEPN18cceMonomerTemplate16CollectionMemberEEEvT1_S7_RT0_NS_15iterator_traitsIS7_E15difference_typeE
00000000002b7a44	sub	x20, x20, #0x20
00000000002b7a48	sub	x8, x21, #0x1
00000000002b7a4c	cmp	x21, #0x2
00000000002b7a50	mov	x21, x8
00000000002b7a54	b.hi	0x2b7a30
00000000002b7a58	ldr	x21, [sp]
00000000002b7a5c	mov	x0, x21
00000000002b7a60	ldp	x29, x30, [sp, #0x50]
00000000002b7a64	ldp	x20, x19, [sp, #0x40]
00000000002b7a68	ldp	x22, x21, [sp, #0x30]
00000000002b7a6c	ldp	x24, x23, [sp, #0x20]
00000000002b7a70	ldp	x26, x25, [sp, #0x10]
00000000002b7a74	add	sp, sp, #0x60
00000000002b7a78	ret
```

### `cceMonomerTemplate::DoesTemplateHitQuery(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, boost::shared_ptr<ccAbasQuery>&)`

- **符号原名**：`__ZN18cceMonomerTemplate20DoesTemplateHitQueryERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERN5boost10shared_ptrI11ccAbasQueryEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：76 行

```asm
00000000002b1964	sub	sp, sp, #0x40
00000000002b1968	stp	x22, x21, [sp, #0x10]
00000000002b196c	stp	x20, x19, [sp, #0x20]
00000000002b1970	stp	x29, x30, [sp, #0x30]
00000000002b1974	add	x29, sp, #0x30
00000000002b1978	mov	x19, x2
00000000002b197c	mov	x21, x1
00000000002b1980	mov	x20, x0
00000000002b1984	bl	__ZNK18cceMonomerTemplate10GetFormulaEv
00000000002b1988	ldrb	w8, [x21, #0x17]
00000000002b198c	sxtb	w9, w8
00000000002b1990	ldr	x10, [x21, #0x8]
00000000002b1994	cmp	w9, #0x0
00000000002b1998	csel	x2, x10, x8, lt
00000000002b199c	ldrb	w10, [x0, #0x17]
00000000002b19a0	sxtb	w9, w10
00000000002b19a4	ldr	x11, [x0, #0x8]
00000000002b19a8	cmp	w9, #0x0
00000000002b19ac	csel	x10, x11, x10, lt
00000000002b19b0	cmp	x2, x10
00000000002b19b4	b.ne	0x2b1a64
00000000002b19b8	ldr	x10, [x0]
00000000002b19bc	cmp	w9, #0x0
00000000002b19c0	csel	x1, x10, x0, lt
00000000002b19c4	tbnz	w8, #0x7, 0x2b19f0
00000000002b19c8	cbz	x2, 0x2b19fc
00000000002b19cc	ldrb	w9, [x21]
00000000002b19d0	ldrb	w10, [x1]
00000000002b19d4	cmp	w9, w10
00000000002b19d8	b.ne	0x2b1a64
00000000002b19dc	add	x21, x21, #0x1
00000000002b19e0	add	x1, x1, #0x1
00000000002b19e4	subs	x8, x8, #0x1
00000000002b19e8	b.ne	0x2b19cc
00000000002b19ec	b	0x2b19fc
00000000002b19f0	ldr	x0, [x21]
00000000002b19f4	bl	0x88967c ; symbol stub for: _memcmp
00000000002b19f8	cbnz	w0, 0x2b1a64
00000000002b19fc	mov	x0, x20
00000000002b1a00	bl	__ZNK18cceMonomerTemplate21UpdateCachedStructureEv
00000000002b1a04	mov	x8, sp
00000000002b1a08	add	x21, x8, #0x8
00000000002b1a0c	ldp	x0, x8, [x20, #0x138]
00000000002b1a10	stp	x0, x8, [sp]
00000000002b1a14	cbz	x8, 0x2b1a24
00000000002b1a18	add	x8, x8, #0x8
00000000002b1a1c	mov	w9, #0x1
00000000002b1a20	ldadd	w9, w8, [x8]
00000000002b1a24	cbz	x0, 0x2b1a5c
00000000002b1a28	mov	x1, #0x0
00000000002b1a2c	bl	__ZN18cceMonomerTemplate23GetMoleculeForSearchingEPK11CDXDocumentPNSt3__112basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEE
00000000002b1a30	mov	x1, x0
00000000002b1a34	cbz	x1, 0x2b1a5c
00000000002b1a38	ldr	x0, [x19]
00000000002b1a3c	mov	w2, #0x1
00000000002b1a40	mov	w3, #0x0
00000000002b1a44	bl	__ZN11ccAbasQuery13TargetMatchesEPK20ccMoleculeOrReaction17TransferOwnershipb
00000000002b1a48	tbz	w0, #0x0, 0x2b1a5c
00000000002b1a4c	mov	x0, x21
00000000002b1a50	bl	__ZN5boost6detail12shared_countD2Ev
00000000002b1a54	mov	w0, #0x1
00000000002b1a58	b	0x2b1a68
00000000002b1a5c	mov	x0, x21
00000000002b1a60	bl	__ZN5boost6detail12shared_countD2Ev
00000000002b1a64	mov	w0, #0x0
00000000002b1a68	ldp	x29, x30, [sp, #0x30]
00000000002b1a6c	ldp	x20, x19, [sp, #0x20]
00000000002b1a70	ldp	x22, x21, [sp, #0x10]
00000000002b1a74	add	sp, sp, #0x40
00000000002b1a78	ret
00000000002b1a7c	b	0x2b1a80
00000000002b1a80	mov	x19, x0
00000000002b1a84	mov	x0, x21
00000000002b1a88	bl	__ZN5boost6detail12shared_countD2Ev
00000000002b1a8c	mov	x0, x19
00000000002b1a90	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cceMonomerTemplate::~cceMonomerTemplate()`

- **符号原名**：`__ZN18cceMonomerTemplateD2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：69 行

```asm
00000000000430d0	sub	sp, sp, #0x30
00000000000430d4	stp	x20, x19, [sp, #0x10]
00000000000430d8	stp	x29, x30, [sp, #0x20]
00000000000430dc	add	x29, sp, #0x20
00000000000430e0	mov	x19, x0
00000000000430e4	add	x0, x0, #0x198
00000000000430e8	bl	__ZN11BroadcasterIJEED2Ev
00000000000430ec	ldrsb	w8, [x19, #0x18f]
00000000000430f0	tbz	w8, #0x1f, 0x430fc
00000000000430f4	ldr	x0, [x19, #0x178]
00000000000430f8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000430fc	ldrsb	w8, [x19, #0x177]
0000000000043100	tbz	w8, #0x1f, 0x4310c
0000000000043104	ldr	x0, [x19, #0x160]
0000000000043108	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000004310c	ldrsb	w8, [x19, #0x15f]
0000000000043110	tbz	w8, #0x1f, 0x4311c
0000000000043114	ldr	x0, [x19, #0x148]
0000000000043118	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000004311c	add	x0, x19, #0x140
0000000000043120	bl	__ZN5boost6detail12shared_countD2Ev
0000000000043124	ldrsb	w8, [x19, #0x137]
0000000000043128	tbz	w8, #0x1f, 0x43134
000000000004312c	ldr	x0, [x19, #0x120]
0000000000043130	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000043134	ldrsb	w8, [x19, #0x11f]
0000000000043138	tbz	w8, #0x1f, 0x43144
000000000004313c	ldr	x0, [x19, #0x108]
0000000000043140	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000043144	ldrsb	w8, [x19, #0xef]
0000000000043148	tbz	w8, #0x1f, 0x43154
000000000004314c	ldr	x0, [x19, #0xd8]
0000000000043150	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000043154	add	x0, x19, #0xc0
0000000000043158	ldr	x1, [x19, #0xc8]
000000000004315c	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE28cceMonomerTemplateAttachmentEENS_19__map_value_compareIS7_S9_22cceRGroupNumStringLessLb1EEENS5_IS9_EEE7destroyEPNS_11__tree_nodeIS9_PvEE
0000000000043160	ldrsb	w8, [x19, #0xbf]
0000000000043164	tbz	w8, #0x1f, 0x43170
0000000000043168	ldr	x0, [x19, #0xa8]
000000000004316c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000043170	ldrsb	w8, [x19, #0xa7]
0000000000043174	tbz	w8, #0x1f, 0x43180
0000000000043178	ldr	x0, [x19, #0x90]
000000000004317c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000043180	ldrsb	w8, [x19, #0x87]
0000000000043184	tbz	w8, #0x1f, 0x43190
0000000000043188	ldr	x0, [x19, #0x70]
000000000004318c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000043190	ldrsb	w8, [x19, #0x6f]
0000000000043194	tbz	w8, #0x1f, 0x431a0
0000000000043198	ldr	x0, [x19, #0x58]
000000000004319c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000431a0	add	x8, x19, #0x40
00000000000431a4	str	x8, [sp, #0x8]
00000000000431a8	add	x0, sp, #0x8
00000000000431ac	bl	__ZNSt3__16vectorIN18cceMonomerTemplate16CollectionMemberENS_9allocatorIS2_EEE16__destroy_vectorclB8ue170006Ev
00000000000431b0	add	x8, x19, #0x28
00000000000431b4	str	x8, [sp, #0x8]
00000000000431b8	add	x0, sp, #0x8
00000000000431bc	bl	__ZNSt3__16vectorIN18cceMonomerTemplate16CollectionMemberENS_9allocatorIS2_EEE16__destroy_vectorclB8ue170006Ev
00000000000431c0	ldrsb	w8, [x19, #0x1f]
00000000000431c4	tbz	w8, #0x1f, 0x431d0
00000000000431c8	ldr	x0, [x19, #0x8]
00000000000431cc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000431d0	mov	x0, x19
00000000000431d4	ldp	x29, x30, [sp, #0x20]
00000000000431d8	ldp	x20, x19, [sp, #0x10]
00000000000431dc	add	sp, sp, #0x30
00000000000431e0	ret
```

### `cceMonomerTemplate::~cceMonomerTemplate()`

- **符号原名**：`__ZN18cceMonomerTemplateD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：69 行

```asm
00000000002b6134	sub	sp, sp, #0x30
00000000002b6138	stp	x20, x19, [sp, #0x10]
00000000002b613c	stp	x29, x30, [sp, #0x20]
00000000002b6140	add	x29, sp, #0x20
00000000002b6144	mov	x19, x0
00000000002b6148	add	x0, x0, #0x198
00000000002b614c	bl	__ZN11BroadcasterIJEED2Ev
00000000002b6150	ldrsb	w8, [x19, #0x18f]
00000000002b6154	tbz	w8, #0x1f, 0x2b6160
00000000002b6158	ldr	x0, [x19, #0x178]
00000000002b615c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002b6160	ldrsb	w8, [x19, #0x177]
00000000002b6164	tbz	w8, #0x1f, 0x2b6170
00000000002b6168	ldr	x0, [x19, #0x160]
00000000002b616c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002b6170	ldrsb	w8, [x19, #0x15f]
00000000002b6174	tbz	w8, #0x1f, 0x2b6180
00000000002b6178	ldr	x0, [x19, #0x148]
00000000002b617c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002b6180	add	x0, x19, #0x140
00000000002b6184	bl	__ZN5boost6detail12shared_countD2Ev
00000000002b6188	ldrsb	w8, [x19, #0x137]
00000000002b618c	tbz	w8, #0x1f, 0x2b6198
00000000002b6190	ldr	x0, [x19, #0x120]
00000000002b6194	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002b6198	ldrsb	w8, [x19, #0x11f]
00000000002b619c	tbz	w8, #0x1f, 0x2b61a8
00000000002b61a0	ldr	x0, [x19, #0x108]
00000000002b61a4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002b61a8	ldrsb	w8, [x19, #0xef]
00000000002b61ac	tbz	w8, #0x1f, 0x2b61b8
00000000002b61b0	ldr	x0, [x19, #0xd8]
00000000002b61b4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002b61b8	add	x0, x19, #0xc0
00000000002b61bc	ldr	x1, [x19, #0xc8]
00000000002b61c0	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE28cceMonomerTemplateAttachmentEENS_19__map_value_compareIS7_S9_22cceRGroupNumStringLessLb1EEENS5_IS9_EEE7destroyEPNS_11__tree_nodeIS9_PvEE
00000000002b61c4	ldrsb	w8, [x19, #0xbf]
00000000002b61c8	tbz	w8, #0x1f, 0x2b61d4
00000000002b61cc	ldr	x0, [x19, #0xa8]
00000000002b61d0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002b61d4	ldrsb	w8, [x19, #0xa7]
00000000002b61d8	tbz	w8, #0x1f, 0x2b61e4
00000000002b61dc	ldr	x0, [x19, #0x90]
00000000002b61e0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002b61e4	ldrsb	w8, [x19, #0x87]
00000000002b61e8	tbz	w8, #0x1f, 0x2b61f4
00000000002b61ec	ldr	x0, [x19, #0x70]
00000000002b61f0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002b61f4	ldrsb	w8, [x19, #0x6f]
00000000002b61f8	tbz	w8, #0x1f, 0x2b6204
00000000002b61fc	ldr	x0, [x19, #0x58]
00000000002b6200	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002b6204	add	x8, x19, #0x40
00000000002b6208	str	x8, [sp, #0x8]
00000000002b620c	add	x0, sp, #0x8
00000000002b6210	bl	__ZNSt3__16vectorIN18cceMonomerTemplate16CollectionMemberENS_9allocatorIS2_EEE16__destroy_vectorclB8ue170006Ev
00000000002b6214	add	x8, x19, #0x28
00000000002b6218	str	x8, [sp, #0x8]
00000000002b621c	add	x0, sp, #0x8
00000000002b6220	bl	__ZNSt3__16vectorIN18cceMonomerTemplate16CollectionMemberENS_9allocatorIS2_EEE16__destroy_vectorclB8ue170006Ev
00000000002b6224	ldrsb	w8, [x19, #0x1f]
00000000002b6228	tbz	w8, #0x1f, 0x2b6234
00000000002b622c	ldr	x0, [x19, #0x8]
00000000002b6230	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002b6234	mov	x0, x19
00000000002b6238	ldp	x29, x30, [sp, #0x20]
00000000002b623c	ldp	x20, x19, [sp, #0x10]
00000000002b6240	add	sp, sp, #0x30
00000000002b6244	ret
```

### `cceMonomerTemplate::NormalizeCollection()`

- **符号原名**：`__ZN18cceMonomerTemplate19NormalizeCollectionEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：68 行

```asm
00000000002b0484	sub	sp, sp, #0x30
00000000002b0488	stp	x20, x19, [sp, #0x10]
00000000002b048c	stp	x29, x30, [sp, #0x20]
00000000002b0490	add	x29, sp, #0x20
00000000002b0494	ldr	w8, [x0, #0x20]
00000000002b0498	cbz	w8, 0x2b0584
00000000002b049c	mov	x19, x0
00000000002b04a0	add	x0, x0, #0x40
00000000002b04a4	ldp	x1, x2, [x19, #0x28]
00000000002b04a8	sub	x8, x2, x1
00000000002b04ac	asr	x3, x8, #5
00000000002b04b0	bl	__ZNSt3__16vectorIN18cceMonomerTemplate16CollectionMemberENS_9allocatorIS2_EEE18__assign_with_sizeB8ue170006IPS2_S7_EEvT_T0_l
00000000002b04b4	ldr	w8, [x19, #0x20]
00000000002b04b8	cmp	w8, #0x2
00000000002b04bc	b.eq	0x2b04f4
00000000002b04c0	cmp	w8, #0x1
00000000002b04c4	b.ne	0x2b0584
00000000002b04c8	ldp	x0, x1, [x19, #0x40]
00000000002b04cc	cmp	x0, x1
00000000002b04d0	b.eq	0x2b0584
00000000002b04d4	movi	d0, #0000000000000000
00000000002b04d8	mov	x8, x0
00000000002b04dc	ldr	d1, [x8, #0x18]
00000000002b04e0	fadd	d0, d0, d1
00000000002b04e4	add	x8, x8, #0x20
00000000002b04e8	cmp	x8, x1
00000000002b04ec	b.ne	0x2b04dc
00000000002b04f0	b	0x2b0524
00000000002b04f4	ldp	x0, x1, [x19, #0x40]
00000000002b04f8	cmp	x0, x1
00000000002b04fc	b.eq	0x2b0570
00000000002b0500	mov	x8, #0x7fefffffffffffff
00000000002b0504	fmov	d0, x8
00000000002b0508	mov	x8, x0
00000000002b050c	ldr	d1, [x8, #0x18]
00000000002b0510	fcmp	d0, d1
00000000002b0514	fcsel	d0, d0, d1, mi
00000000002b0518	add	x8, x8, #0x20
00000000002b051c	cmp	x8, x1
00000000002b0520	b.ne	0x2b050c
00000000002b0524	fcmp	d0, #0.0
00000000002b0528	b.eq	0x2b0584
00000000002b052c	cmp	x0, x1
00000000002b0530	b.eq	0x2b0574
00000000002b0534	mov	x8, x0
00000000002b0538	ldr	d1, [x8, #0x18]
00000000002b053c	fdiv	d1, d1, d0
00000000002b0540	str	d1, [x8, #0x18]
00000000002b0544	add	x8, x8, #0x20
00000000002b0548	cmp	x8, x1
00000000002b054c	b.ne	0x2b0538
00000000002b0550	subs	x8, x1, x0
00000000002b0554	cmp	x1, x0
00000000002b0558	b.eq	0x2b0574
00000000002b055c	asr	x8, x8, #5
00000000002b0560	clz	x8, x8
00000000002b0564	mov	w9, #0x7e
00000000002b0568	sub	x3, x9, x8, lsl #1
00000000002b056c	b	0x2b0578
00000000002b0570	mov	x1, x0
00000000002b0574	mov	x3, #0x0
00000000002b0578	add	x2, sp, #0x8
00000000002b057c	mov	w4, #0x1
00000000002b0580	bl	__ZNSt3__111__introsortINS_17_ClassicAlgPolicyERNS_6__lessIvvEEPN18cceMonomerTemplate16CollectionMemberELb0EEEvT1_S8_T0_NS_15iterator_traitsIS8_E15difference_typeEb
00000000002b0584	ldp	x29, x30, [sp, #0x20]
00000000002b0588	ldp	x20, x19, [sp, #0x10]
00000000002b058c	add	sp, sp, #0x30
00000000002b0590	ret
```

### `cceMonomerTemplate::GetTemplateAsTargetSubstructureScreen() const`

- **符号原名**：`__ZNK18cceMonomerTemplate37GetTemplateAsTargetSubstructureScreenEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：63 行

```asm
00000000002acde0	sub	sp, sp, #0x50
00000000002acde4	stp	x22, x21, [sp, #0x20]
00000000002acde8	stp	x20, x19, [sp, #0x30]
00000000002acdec	stp	x29, x30, [sp, #0x40]
00000000002acdf0	add	x29, sp, #0x40
00000000002acdf4	mov	x20, x0
00000000002acdf8	ldrsb	w8, [x0, #0x11f]
00000000002acdfc	tbnz	w8, #0x1f, 0x2ace08
00000000002ace00	and	x8, x8, #0xff
00000000002ace04	b	0x2ace0c
00000000002ace08	ldr	x8, [x20, #0x110]
00000000002ace0c	add	x19, x20, #0x108
00000000002ace10	cbnz	x8, 0x2ace94
00000000002ace14	mov	x0, x20
00000000002ace18	bl	__ZNK18cceMonomerTemplate21UpdateCachedStructureEv
00000000002ace1c	add	x8, sp, #0x8
00000000002ace20	add	x22, x8, #0x8
00000000002ace24	ldp	x0, x8, [x20, #0x138]
00000000002ace28	stp	x0, x8, [sp, #0x8]
00000000002ace2c	cbz	x8, 0x2ace3c
00000000002ace30	add	x8, x8, #0x8
00000000002ace34	mov	w9, #0x1
00000000002ace38	ldadd	w9, w8, [x8]
00000000002ace3c	mov	x1, #0x0
00000000002ace40	bl	__ZN18cceMonomerTemplate23GetMoleculeForSearchingEPK11CDXDocumentPNSt3__112basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEE
00000000002ace44	mov	x21, x0
00000000002ace48	mov	x0, x22
00000000002ace4c	bl	__ZN5boost6detail12shared_countD2Ev
00000000002ace50	add	x8, sp, #0x8
00000000002ace54	mov	x0, x21
00000000002ace58	mov	w1, #0x0
00000000002ace5c	mov	w2, #0x0
00000000002ace60	bl	__ZN10cceMonomer20GetScreenForMoleculeERK20ccMoleculeOrReactionbb
00000000002ace64	ldrsb	w8, [x20, #0x11f]
00000000002ace68	tbz	w8, #0x1f, 0x2ace74
00000000002ace6c	ldr	x0, [x19]
00000000002ace70	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002ace74	ldur	q0, [sp, #0x8]
00000000002ace78	str	q0, [x19]
00000000002ace7c	ldr	x8, [sp, #0x18]
00000000002ace80	str	x8, [x19, #0x10]
00000000002ace84	ldr	x8, [x21]
00000000002ace88	ldr	x8, [x8, #0x8]
00000000002ace8c	mov	x0, x21
00000000002ace90	blr	x8
00000000002ace94	mov	x0, x19
00000000002ace98	ldp	x29, x30, [sp, #0x40]
00000000002ace9c	ldp	x20, x19, [sp, #0x30]
00000000002acea0	ldp	x22, x21, [sp, #0x20]
00000000002acea4	add	sp, sp, #0x50
00000000002acea8	ret
00000000002aceac	mov	x19, x0
00000000002aceb0	cbz	x21, 0x2aced4
00000000002aceb4	ldr	x8, [x21]
00000000002aceb8	ldr	x8, [x8, #0x8]
00000000002acebc	mov	x0, x21
00000000002acec0	blr	x8
00000000002acec4	b	0x2aced4
00000000002acec8	mov	x19, x0
00000000002acecc	mov	x0, x22
00000000002aced0	bl	__ZN5boost6detail12shared_countD2Ev
00000000002aced4	mov	x0, x19
00000000002aced8	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cceMonomerTemplate::GenerateAbasSearchObjects(boost::shared_ptr<CDXDocument const> const&, bool, bool, boost::shared_ptr<ccAbasQuery>&)`

- **符号原名**：`__ZN18cceMonomerTemplate25GenerateAbasSearchObjectsERKN5boost10shared_ptrIK11CDXDocumentEEbbRNS1_I11ccAbasQueryEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：63 行

```asm
00000000002b16f0	sub	sp, sp, #0x70
00000000002b16f4	stp	x24, x23, [sp, #0x30]
00000000002b16f8	stp	x22, x21, [sp, #0x40]
00000000002b16fc	stp	x20, x19, [sp, #0x50]
00000000002b1700	stp	x29, x30, [sp, #0x60]
00000000002b1704	add	x29, sp, #0x60
00000000002b1708	ldr	x0, [x0]
00000000002b170c	cbz	x0, 0x2b17a0
00000000002b1710	mov	x19, x3
00000000002b1714	mov	x20, x2
00000000002b1718	mov	x21, x1
00000000002b171c	mov	x1, #0x0
00000000002b1720	bl	__ZN18cceMonomerTemplate23GetMoleculeForSearchingEPK11CDXDocumentPNSt3__112basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEE
00000000002b1724	mov	x1, x0
00000000002b1728	add	x22, sp, #0x10
00000000002b172c	add	x0, sp, #0x10
00000000002b1730	bl	__ZN5boost10shared_ptrI20ccMoleculeOrReactionEC2IS1_EEPT_
00000000002b1734	ldr	x0, [sp, #0x10]
00000000002b1738	cbz	x0, 0x2b17a8
00000000002b173c	ldr	x8, [x0]
00000000002b1740	ldr	x8, [x8, #0x78]
00000000002b1744	mov	w1, #0x1
00000000002b1748	blr	x8
00000000002b174c	ldr	x0, [sp, #0x10]
00000000002b1750	mov	x23, sp
00000000002b1754	mov	x8, sp
00000000002b1758	mov	x1, x21
00000000002b175c	mov	x2, x20
00000000002b1760	bl	__ZN10cceMonomer12GetAbasQueryERK20ccMoleculeOrReactionbb
00000000002b1764	add	x8, sp, #0x20
00000000002b1768	add	x0, x8, #0x8
00000000002b176c	add	x20, x23, #0x8
00000000002b1770	ldp	x8, x9, [sp]
00000000002b1774	stp	xzr, xzr, [sp]
00000000002b1778	ldp	x10, x11, [x19]
00000000002b177c	stp	x8, x9, [x19]
00000000002b1780	stp	x10, x11, [sp, #0x20]
00000000002b1784	bl	__ZN5boost6detail12shared_countD2Ev
00000000002b1788	mov	x0, x20
00000000002b178c	bl	__ZN5boost6detail12shared_countD2Ev
00000000002b1790	ldr	x8, [x19]
00000000002b1794	cmp	x8, #0x0
00000000002b1798	cset	w19, ne
00000000002b179c	b	0x2b17ac
00000000002b17a0	mov	w19, #0x0
00000000002b17a4	b	0x2b17b4
00000000002b17a8	mov	w19, #0x0
00000000002b17ac	add	x0, x22, #0x8
00000000002b17b0	bl	__ZN5boost6detail12shared_countD2Ev
00000000002b17b4	mov	x0, x19
00000000002b17b8	ldp	x29, x30, [sp, #0x60]
00000000002b17bc	ldp	x20, x19, [sp, #0x50]
00000000002b17c0	ldp	x22, x21, [sp, #0x40]
00000000002b17c4	ldp	x24, x23, [sp, #0x30]
00000000002b17c8	add	sp, sp, #0x70
00000000002b17cc	ret
00000000002b17d0	b	0x2b17d4
00000000002b17d4	mov	x19, x0
00000000002b17d8	add	x8, sp, #0x10
00000000002b17dc	add	x0, x8, #0x8
00000000002b17e0	bl	__ZN5boost6detail12shared_countD2Ev
00000000002b17e4	mov	x0, x19
00000000002b17e8	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cceMonomerTemplate::CollectionMember::operator<(cceMonomerTemplate::CollectionMember const&) const`

- **符号原名**：`__ZNK18cceMonomerTemplate16CollectionMemberltERKS0_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：62 行

```asm
00000000002b1fc0	stp	x24, x23, [sp, #-0x40]!
00000000002b1fc4	stp	x22, x21, [sp, #0x10]
00000000002b1fc8	stp	x20, x19, [sp, #0x20]
00000000002b1fcc	stp	x29, x30, [sp, #0x30]
00000000002b1fd0	add	x29, sp, #0x30
00000000002b1fd4	mov	x20, x0
00000000002b1fd8	ldrb	w23, [x0, #0x17]
00000000002b1fdc	sxtb	w8, w23
00000000002b1fe0	ldr	x9, [x0, #0x8]
00000000002b1fe4	cmp	w8, #0x0
00000000002b1fe8	csel	x19, x9, x23, lt
00000000002b1fec	ldrb	w8, [x1, #0x17]
00000000002b1ff0	sxtb	w9, w8
00000000002b1ff4	cmp	w9, #0x0
00000000002b1ff8	ldp	x10, x9, [x1]
00000000002b1ffc	csel	x24, x9, x8, lt
00000000002b2000	csel	x22, x10, x1, lt
00000000002b2004	cmp	x19, x24
00000000002b2008	b.ne	0x2b205c
00000000002b200c	mov	x21, x1
00000000002b2010	tbnz	w23, #0x7, 0x2b2048
00000000002b2014	cbz	x19, 0x2b2094
00000000002b2018	mov	x8, x22
00000000002b201c	mov	x9, x20
00000000002b2020	mov	x10, x23
00000000002b2024	ldrb	w11, [x9]
00000000002b2028	ldrb	w12, [x8]
00000000002b202c	cmp	w11, w12
00000000002b2030	b.ne	0x2b205c
00000000002b2034	add	x9, x9, #0x1
00000000002b2038	add	x8, x8, #0x1
00000000002b203c	subs	x10, x10, #0x1
00000000002b2040	b.ne	0x2b2024
00000000002b2044	b	0x2b2094
00000000002b2048	ldr	x0, [x20]
00000000002b204c	mov	x1, x22
00000000002b2050	mov	x2, x19
00000000002b2054	bl	0x88967c ; symbol stub for: _memcmp
00000000002b2058	cbz	w0, 0x2b2094
00000000002b205c	sxtb	w8, w23
00000000002b2060	ldr	x9, [x20]
00000000002b2064	cmp	w8, #0x0
00000000002b2068	csel	x0, x9, x20, lt
00000000002b206c	cmp	x24, x19
00000000002b2070	csel	x2, x24, x19, lo
00000000002b2074	mov	x1, x22
00000000002b2078	bl	0x88967c ; symbol stub for: _memcmp
00000000002b207c	cmp	x19, x24
00000000002b2080	cset	w8, lo
00000000002b2084	cmp	w0, #0x0
00000000002b2088	cset	w9, lt
00000000002b208c	csel	w0, w8, w9, eq
00000000002b2090	b	0x2b20a4
00000000002b2094	ldr	d0, [x20, #0x18]
00000000002b2098	ldr	d1, [x21, #0x18]
00000000002b209c	fcmp	d0, d1
00000000002b20a0	cset	w0, mi
00000000002b20a4	ldp	x29, x30, [sp, #0x30]
00000000002b20a8	ldp	x20, x19, [sp, #0x20]
00000000002b20ac	ldp	x22, x21, [sp, #0x10]
00000000002b20b0	ldp	x24, x23, [sp], #0x40
00000000002b20b4	ret
```

### `cceMonomerTemplate::GetMolfile() const`

- **符号原名**：`__ZNK18cceMonomerTemplate10GetMolfileEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：58 行

```asm
00000000002ad018	stp	x22, x21, [sp, #-0x30]!
00000000002ad01c	stp	x20, x19, [sp, #0x10]
00000000002ad020	stp	x29, x30, [sp, #0x20]
00000000002ad024	add	x29, sp, #0x20
00000000002ad028	sub	sp, sp, #0x2f0
00000000002ad02c	mov	x20, x0
00000000002ad030	ldrsb	w8, [x0, #0x15f]
00000000002ad034	tbnz	w8, #0x1f, 0x2ad040
00000000002ad038	and	x8, x8, #0xff
00000000002ad03c	b	0x2ad044
00000000002ad040	ldr	x8, [x20, #0x150]
00000000002ad044	add	x19, x20, #0x148
00000000002ad048	cbnz	x8, 0x2ad0bc
00000000002ad04c	sub	x21, x29, #0x30
00000000002ad050	sub	x8, x29, #0x30
00000000002ad054	mov	x0, x20
00000000002ad058	bl	__ZNK18cceMonomerTemplate41GetStructureWithAttachmentPointsAsRGroupsEv
00000000002ad05c	ldur	x1, [x29, #-0x30]
00000000002ad060	cbz	x1, 0x2ad0b4
00000000002ad064	add	x0, sp, #0x20
00000000002ad068	mov	w2, #0x3
00000000002ad06c	bl	__ZN10MDLMolFileC1EPK9CDXObject15MDLWriteESCMode
00000000002ad070	add	x0, sp, #0x20
00000000002ad074	mov	w1, #0x2
00000000002ad078	bl	__ZN10MDLMolFile10SetVersionE17MDLConnTabVersion
00000000002ad07c	add	x8, sp, #0x8
00000000002ad080	add	x0, sp, #0x20
00000000002ad084	mov	w1, #0x7f
00000000002ad088	bl	__ZNK10MDLMolFile3strEi
00000000002ad08c	ldrsb	w8, [x20, #0x15f]
00000000002ad090	tbz	w8, #0x1f, 0x2ad09c
00000000002ad094	ldr	x0, [x19]
00000000002ad098	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002ad09c	ldur	q0, [sp, #0x8]
00000000002ad0a0	str	q0, [x19]
00000000002ad0a4	ldr	x8, [sp, #0x18]
00000000002ad0a8	str	x8, [x19, #0x10]
00000000002ad0ac	add	x0, sp, #0x20
00000000002ad0b0	bl	__ZN10MDLMolFileD1Ev
00000000002ad0b4	add	x0, x21, #0x8
00000000002ad0b8	bl	__ZN5boost6detail12shared_countD2Ev
00000000002ad0bc	mov	x0, x19
00000000002ad0c0	add	sp, sp, #0x2f0
00000000002ad0c4	ldp	x29, x30, [sp, #0x20]
00000000002ad0c8	ldp	x20, x19, [sp, #0x10]
00000000002ad0cc	ldp	x22, x21, [sp], #0x30
00000000002ad0d0	ret
00000000002ad0d4	b	0x2ad0d8
00000000002ad0d8	mov	x19, x0
00000000002ad0dc	add	x0, sp, #0x20
00000000002ad0e0	bl	__ZN10MDLMolFileD1Ev
00000000002ad0e4	b	0x2ad0ec
00000000002ad0e8	mov	x19, x0
00000000002ad0ec	sub	x8, x29, #0x30
00000000002ad0f0	add	x0, x8, #0x8
00000000002ad0f4	bl	__ZN5boost6detail12shared_countD2Ev
00000000002ad0f8	mov	x0, x19
00000000002ad0fc	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cceMonomerTemplate::GetAttachmentPoint(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const`

- **符号原名**：`__ZNK18cceMonomerTemplate18GetAttachmentPointERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：54 行

```asm
00000000002ad50c	sub	sp, sp, #0x50
00000000002ad510	stp	x22, x21, [sp, #0x20]
00000000002ad514	stp	x20, x19, [sp, #0x30]
00000000002ad518	stp	x29, x30, [sp, #0x40]
00000000002ad51c	add	x29, sp, #0x40
00000000002ad520	mov	x20, x1
00000000002ad524	mov	x21, x0
00000000002ad528	mov	x19, x8
00000000002ad52c	add	x0, x0, #0xc0
00000000002ad530	bl	__ZNKSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE28cceMonomerTemplateAttachmentEENS_19__map_value_compareIS7_S9_22cceRGroupNumStringLessLb1EEENS5_IS9_EEE4findIS7_EENS_21__tree_const_iteratorIS9_PNS_11__tree_nodeIS9_PvEElEERKT_
00000000002ad534	add	x8, x21, #0xc8
00000000002ad538	cmp	x8, x0
00000000002ad53c	b.eq	0x2ad55c
00000000002ad540	add	x1, x0, #0x38
00000000002ad544	mov	x0, x19
00000000002ad548	ldp	x29, x30, [sp, #0x40]
00000000002ad54c	ldp	x20, x19, [sp, #0x30]
00000000002ad550	ldp	x22, x21, [sp, #0x20]
00000000002ad554	add	sp, sp, #0x50
00000000002ad558	b	__ZN28cceMonomerTemplateAttachmentC2ERKS_
00000000002ad55c	mov	w0, #0x10
00000000002ad560	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
00000000002ad564	mov	x19, x0
00000000002ad568	adrp	x0, 1651 ; 0x920000
00000000002ad56c	add	x0, x0, #0x4d6 ; literal pool for: "The monomer does not have an attachment point "
00000000002ad570	add	x8, sp, #0x8
00000000002ad574	mov	x1, x20
00000000002ad578	bl	0x8891e4 ; symbol stub for: __ZNSt3__1plIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_12basic_stringIT_T0_T1_EEPKS6_RKS9_
00000000002ad57c	mov	w21, #0x1
00000000002ad580	add	x1, sp, #0x8
00000000002ad584	mov	x0, x19
00000000002ad588	bl	0x888c38 ; symbol stub for: __ZNSt13runtime_errorC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000002ad58c	mov	w21, #0x0
00000000002ad590	adrp	x1, 1783 ; 0x9a4000
00000000002ad594	ldr	x1, [x1, #0x9c8] ; literal pool symbol address: __ZTISt13runtime_error
00000000002ad598	adrp	x2, 1783 ; 0x9a4000
00000000002ad59c	ldr	x2, [x2, #0x460] ; literal pool symbol address: __ZNSt13runtime_errorD1Ev
00000000002ad5a0	mov	x0, x19
00000000002ad5a4	bl	0x889334 ; symbol stub for: ___cxa_throw
00000000002ad5a8	brk	#0x1
00000000002ad5ac	mov	x20, x0
00000000002ad5b0	ldrsb	w8, [sp, #0x1f]
00000000002ad5b4	tbz	w8, #0x1f, 0x2ad5c8
00000000002ad5b8	ldr	x0, [sp, #0x8]
00000000002ad5bc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002ad5c0	tbnz	w21, #0x0, 0x2ad5d4
00000000002ad5c4	b	0x2ad5dc
00000000002ad5c8	cbnz	w21, 0x2ad5d4
00000000002ad5cc	b	0x2ad5dc
00000000002ad5d0	mov	x20, x0
00000000002ad5d4	mov	x0, x19
00000000002ad5d8	bl	0x8892ec ; symbol stub for: ___cxa_free_exception
00000000002ad5dc	mov	x0, x20
00000000002ad5e0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cceMonomerTemplate::GetStructureWithAttachmentPointsAsRGroups() const`

- **符号原名**：`__ZNK18cceMonomerTemplate41GetStructureWithAttachmentPointsAsRGroupsEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：53 行

```asm
00000000002abb84	sub	sp, sp, #0x60
00000000002abb88	stp	x22, x21, [sp, #0x30]
00000000002abb8c	stp	x20, x19, [sp, #0x40]
00000000002abb90	stp	x29, x30, [sp, #0x50]
00000000002abb94	add	x29, sp, #0x50
00000000002abb98	mov	x22, x0
00000000002abb9c	mov	x19, x8
00000000002abba0	stp	xzr, xzr, [x8]
00000000002abba4	bl	__ZNK18cceMonomerTemplate21UpdateCachedStructureEv
00000000002abba8	add	x8, sp, #0x20
00000000002abbac	add	x20, x8, #0x8
00000000002abbb0	ldp	x21, x8, [x22, #0x138]
00000000002abbb4	stp	x21, x8, [sp, #0x20]
00000000002abbb8	cbz	x8, 0x2abbc8
00000000002abbbc	add	x8, x8, #0x8
00000000002abbc0	mov	w9, #0x1
00000000002abbc4	ldadd	w9, w8, [x8]
00000000002abbc8	cbz	x21, 0x2abc08
00000000002abbcc	mov	w0, #0x2b8
00000000002abbd0	bl	0x889298 ; symbol stub for: __Znwm
00000000002abbd4	mov	x22, x0
00000000002abbd8	mov	x1, x21
00000000002abbdc	bl	__ZN11CDXDocumentC1ERKS_
00000000002abbe0	mov	x0, x19
00000000002abbe4	mov	x1, x22
00000000002abbe8	bl	__ZN5boost10shared_ptrI11CDXDocumentE5resetIS1_EEvPT_
00000000002abbec	ldr	x0, [x19]
00000000002abbf0	add	x8, sp, #0x8
00000000002abbf4	bl	__Z40ConvertExternalConnectionPointsToRGroupsP11CDXDocument
00000000002abbf8	ldr	x0, [sp, #0x8]
00000000002abbfc	cbz	x0, 0x2abc08
00000000002abc00	str	x0, [sp, #0x10]
00000000002abc04	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002abc08	mov	x0, x20
00000000002abc0c	bl	__ZN5boost6detail12shared_countD2Ev
00000000002abc10	ldp	x29, x30, [sp, #0x50]
00000000002abc14	ldp	x20, x19, [sp, #0x40]
00000000002abc18	ldp	x22, x21, [sp, #0x30]
00000000002abc1c	add	sp, sp, #0x60
00000000002abc20	ret
00000000002abc24	mov	x21, x0
00000000002abc28	mov	x0, x22
00000000002abc2c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002abc30	b	0x2abc40
00000000002abc34	mov	x21, x0
00000000002abc38	b	0x2abc48
00000000002abc3c	mov	x21, x0
00000000002abc40	mov	x0, x20
00000000002abc44	bl	__ZN5boost6detail12shared_countD2Ev
00000000002abc48	add	x0, x19, #0x8
00000000002abc4c	bl	__ZN5boost6detail12shared_countD2Ev
00000000002abc50	mov	x0, x21
00000000002abc54	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

