# 类反汇编规范：`MDLConnTab`

- **所属子系统**：`02_chemical_model`
- **二进制来源**：`CoreChemistry`
- **方法总数**：88

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `MDLConnTab::~MDLConnTab()` | 73 | Complex |
| `MDLConnTab::Read3DFeatures(CDXObject const*)` | 958 | Complex |
| `MDLConnTab::ReconnectBondsBetweenSGroups(std::__1::map<int, int, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, int>>>&, std::__1::map<int, std::__1::set<int, std::__1::less<int>, std::__1::allocator<int>>, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, std::__1::set<int, std::__1::less<int>, std::__1::allocator<int>>>>>&)` | 71 | Complex |
| `MDLConnTab::ReadBond(CDXBond const*, std::__1::map<int, int, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, int>>>&, std::__1::map<int, std::__1::set<int, std::__1::less<int>, std::__1::allocator<int>>, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, std::__1::set<int, std::__1::less<int>, std::__1::allocator<int>>>>>&, CDXNode const*, MDLConnTabSGroup&, int*, std::__1::set<CDXNode const*, CDXless<CDXNode const*>, std::__1::allocator<CDXNode const*>>*)` | 721 | Complex |
| `MDLConnTab::ReadBrackets(CDXObject const*, std::__1::map<int, int, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, int>>>&, CDXObjectsRange&, bool)` | 76 | Complex |
| `MDLConnTab::ReadBracket(CDXObject const*, CDXBracketedGroup const*, std::__1::map<int, int, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, int>>>&, MDLConnTabSGroup*, CDXObjectsRange const&, std::__1::vector<int, std::__1::allocator<int>>&, bool)` | 1214 | Complex |
| `MDLConnTab::ReadDataSGroups(CDXObject const*, std::__1::map<int, int, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, int>>>&, CDXObjectsRange&)` | 944 | Complex |
| `MDLConnTab::ReadObjectTag(CDXObject const&, std::__1::vector<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::allocator<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>> const&, int)` | 288 | Complex |
| `MDLConnTab::ReadDataSGroup(CDXObject const&, MDLConnTabSGroup&, CDXChemicalProperty const*, CDXText const&)` | 445 | Complex |
| `MDLConnTab::SequenceBondedsGroups(MDLConnTabSGroup&)` | 88 | Complex |
| `MDLConnTab::MakeFragmentCollection(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::set<int, std::__1::less<int>, std::__1::allocator<int>> const&)` | 44 | Complex |
| `MDLConnTab::CleanRacRelCollectionNames()` | 449 | Complex |
| `MDLConnTab::GenerateSGroupAttachmentPoints()` | 18 | Medium |
| `MDLConnTab::CleanupLeftoverBonds(MDLConnTabBond&, int, std::__1::map<int, int, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, int>>>&, std::__1::map<int, std::__1::set<int, std::__1::less<int>, std::__1::allocator<int>>, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, std::__1::set<int, std::__1::less<int>, std::__1::allocator<int>>>>>&)` | 220 | Complex |
| `MDLConnTab::ReadFragment(CDXObject const*, std::__1::map<int, int, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, int>>>&, std::__1::map<int, std::__1::set<int, std::__1::less<int>, std::__1::allocator<int>>, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, std::__1::set<int, std::__1::less<int>, std::__1::allocator<int>>>>>&, std::__1::map<int, int, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, int>>>&, std::__1::vector<MDLConnTabRGroup, std::__1::allocator<MDLConnTabRGroup>>*, CDXNode const*, bool)` | 3182 | Complex |
| `MDLConnTab::SetAANum(int, int)` | 13 | Medium |
| `MDLConnTab::PossiblyConvertTopLevelRelativeFlag(CDXObject const*)` | 84 | Complex |
| `MDLConnTab::ConnTabToString(int) const` | 5713 | Complex |
| `MDLConnTab::ConnTabV3000ToString() const` | 435 | Complex |
| `MDLConnTab::DoV3000Atoms(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&) const` | 128 | Complex |
| `MDLConnTab::DoV3000Bonds() const` | 547 | Complex |
| `MDLConnTab::DoV3000SGroups() const` | 1902 | Complex |
| `MDLConnTab::DoV3000Features() const` | 769 | Complex |
| `MDLConnTab::DoV3000Collections() const` | 296 | Complex |
| `MDLConnTab::DoV3000Atom(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&, MDLConnTabAtom const&) const` | 1010 | Complex |
| `MDLConnTab::Bond(int) const` | 12 | Medium |
| `MDLConnTab::Atom(int) const` | 12 | Medium |
| `MDLConnTab::GenerateCDXTree(CDXObject*, CDXPage*, int&, std::__1::map<int, std::__1::vector<int, std::__1::allocator<int>>, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, std::__1::vector<int, std::__1::allocator<int>>>>>*, bool, std::__1::map<int, CDXFragment*, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, CDXFragment*>>>*, std::__1::vector<std::__1::pair<int, int>, std::__1::allocator<std::__1::pair<int, int>>>*) const` | 295 | Complex |
| `MDLConnTab::GetFragmentAtoms(unsigned long) const` | 17 | Medium |
| `MDLConnTab::ResolveChiralOnWrite()` | 56 | Complex |
| `MDLConnTab::ResolveChiralOnRead() const` | 2 | Trivial/Inline |
| `MDLConnTab::LoadFragments(std::__1::set<int, std::__1::less<int>, std::__1::allocator<int>>&, int) const` | 81 | Complex |
| `MDLConnTab::LoadFragments() const` | 173 | Complex |
| `MDLConnTab::LoadReactionComponents(CDXPage&) const` | 329 | Complex |
| `MDLConnTab::operator CDXObject*() const` | 67 | Complex |
| `MDLConnTab::Atom(int)` | 12 | Medium |
| `MDLConnTab::FindSGroup(int, istreamTracker&)` | 59 | Complex |
| `MDLConnTab::FindOrAddCollection(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 103 | Complex |
| `MDLConnTab::HasCollection(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 40 | Complex |
| `MDLConnTab::ParseAtomListBlock(istreamTracker&)` | 341 | Complex |
| `MDLConnTab::ParseConnTabV3000RLogic(istreamTracker&, int)` | 206 | Complex |
| `MDLConnTab::AddMissingBondsToSuperatomSGroups()` | 202 | Complex |
| `MDLConnTab::Bond(int)` | 12 | Medium |
| `MDLConnTab::ProcessCumuleneLabelsAndMethylGroups()` | 56 | Complex |
| `MDLConnTab::ParseConnTabV3000(istreamTracker&)` | 4393 | Complex |
| `MDLConnTab::IsFieldNameChemicallySignficant(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 56 | Complex |
| `MDLConnTab::ParseConnTab(istreamTracker&)` | 3660 | Complex |
| `MDLConnTab::GetChemicallySignificantFieldNames() const` | 2 | Trivial/Inline |
| `MDLConnTab::SetChemicallySignificantFieldNames(std::__1::vector<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::allocator<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>> const&)` | 84 | Complex |
| `MDLConnTab::MDLConnTab(bool, MDLReadESCMode, MDLWriteESCMode, std::__1::vector<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::allocator<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>> const*)` | 234 | Complex |
| `MDLConnTab::MDLConnTab(bool, MDLReadESCMode, MDLWriteESCMode, std::__1::vector<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::allocator<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>> const*)` | 1 | Trivial/Inline |
| `MDLConnTab::SetChiral(bool)` | 7 | Medium |
| `MDLConnTab::operator=(MDLConnTab const&)` | 200 | Complex |
| `MDLConnTab::SetActualChiral(bool)` | 34 | Complex |
| `MDLConnTab::MDLConnTab(MDLConnTab const&)` | 134 | Complex |
| `MDLConnTab::MDLConnTab(MDLConnTab const&)` | 1 | Trivial/Inline |
| `MDLConnTab::GetPreferredCDXBondLength() const` | 2 | Trivial/Inline |
| `MDLConnTab::SetPreferredCDXBondLength(double)` | 2 | Trivial/Inline |
| `MDLConnTab::SetVersion(MDLConnTabVersion)` | 15 | Medium |
| `MDLConnTab::RequiresV3000() const` | 25 | Medium |
| `MDLConnTab::GetVersion() const` | 2 | Trivial/Inline |
| `MDLConnTab::LabelCumulenes() const` | 2 | Trivial/Inline |
| `MDLConnTab::GetReadESCMode() const` | 2 | Trivial/Inline |
| `MDLConnTab::GetWriteESCMode() const` | 2 | Trivial/Inline |
| `MDLConnTab::DoRgToCdx(MoleculeGenerator&) const` | 1 | Trivial/Inline |
| `MDLConnTab::ShowWarning(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, int, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 1 | Trivial/Inline |
| `MDLConnTab::Atoms() const` | 2 | Trivial/Inline |
| `MDLConnTab::Bonds() const` | 2 | Trivial/Inline |
| `MDLConnTab::STexts() const` | 2 | Trivial/Inline |
| `MDLConnTab::RGroupLogics() const` | 2 | Trivial/Inline |
| `MDLConnTab::SGroups() const` | 2 | Trivial/Inline |
| `MDLConnTab::IsChiral() const` | 2 | Trivial/Inline |
| `MDLConnTab::NumRxnComponents() const` | 2 | Trivial/Inline |
| `MDLConnTab::NumReactants() const` | 2 | Trivial/Inline |
| `MDLConnTab::NumProducts() const` | 2 | Trivial/Inline |
| `MDLConnTab::NumIntermediates() const` | 2 | Trivial/Inline |
| `MDLConnTab::FoundMEnd() const` | 2 | Trivial/Inline |
| `MDLConnTab::CheckAtomNum(int, istreamTracker const&) const` | 51 | Complex |
| `MDLConnTab::CheckBondNum(int, istreamTracker const&) const` | 51 | Complex |
| `MDLConnTab::GetTemplates() const` | 2 | Trivial/Inline |
| `MDLConnTab::GetFragmentCount() const` | 7 | Medium |
| `MDLConnTab::GetAtomsFragment(unsigned long) const` | 34 | Complex |
| `MDLConnTab::AddWrittenProperty(CDXChemicalProperty const*)` | 11 | Medium |
| `MDLConnTab::IsWrittenProperty(CDXChemicalProperty const*) const` | 20 | Medium |
| `MDLConnTab::~MDLConnTab()` | 1 | Trivial/Inline |
| `MDLConnTab::~MDLConnTab()` | 5 | Medium |
| `MDLConnTab::IgnoreChiralFlag() const` | 9 | Medium |
| `MDLConnTab::GenerateCCMolecule(int, ccErr**) const` | 167 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `MDLConnTab::ConnTabToString(int) const`

- **符号原名**：`__ZNK10MDLConnTab15ConnTabToStringEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5713 行

```asm
000000000017d050	stp	d9, d8, [sp, #-0x70]!
000000000017d054	stp	x28, x27, [sp, #0x10]
000000000017d058	stp	x26, x25, [sp, #0x20]
000000000017d05c	stp	x24, x23, [sp, #0x30]
000000000017d060	stp	x22, x21, [sp, #0x40]
000000000017d064	stp	x20, x19, [sp, #0x50]
000000000017d068	stp	x29, x30, [sp, #0x60]
000000000017d06c	add	x29, sp, #0x60
000000000017d070	sub	sp, sp, #0xc70
000000000017d074	mov	x21, x8
000000000017d078	ldp	x9, x8, [x0, #0x98]
000000000017d07c	sub	x8, x8, x9
000000000017d080	asr	x8, x8, #3
000000000017d084	mov	x9, #0x1bad
000000000017d088	movk	x9, #0x914c, lsl #16
000000000017d08c	movk	x9, #0xbacf, lsl #32
000000000017d090	movk	x9, #0x14c1, lsl #48
000000000017d094	mul	x8, x8, x9
000000000017d098	cmp	x8, #0x3e7
000000000017d09c	b.hi	0x181980
000000000017d0a0	ldp	x9, x8, [x0, #0xb0]
000000000017d0a4	sub	x8, x8, x9
000000000017d0a8	asr	x8, x8, #4
000000000017d0ac	mov	x9, #-0x3333333333333334
000000000017d0b0	movk	x9, #0xcccd
000000000017d0b4	mul	x8, x8, x9
000000000017d0b8	cmp	x8, #0x3e8
000000000017d0bc	b.hs	0x181980
000000000017d0c0	mov	x22, x1
000000000017d0c4	str	x0, [sp, #0x8]
000000000017d0c8	add	x0, sp, #0xb58
000000000017d0cc	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006Ev
000000000017d0d0	add	x0, sp, #0xa50
000000000017d0d4	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006Ev
000000000017d0d8	add	x0, sp, #0x948
000000000017d0dc	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006Ev
000000000017d0e0	add	x0, sp, #0x840
000000000017d0e4	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006Ev
000000000017d0e8	add	x0, sp, #0x738
000000000017d0ec	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006Ev
000000000017d0f0	add	x0, sp, #0x630
000000000017d0f4	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006Ev
000000000017d0f8	add	x0, sp, #0x528
000000000017d0fc	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006Ev
000000000017d100	ldr	x8, [sp, #0xb58]
000000000017d104	ldur	x8, [x8, #-0x18]
000000000017d108	add	x9, sp, #0xb58
000000000017d10c	add	x8, x9, x8
000000000017d110	mov	w9, #0x3
000000000017d114	str	x9, [x8, #0x18]
000000000017d118	ldr	x19, [sp, #0x8]
000000000017d11c	ldr	x1, [x19, #0x88]
000000000017d120	add	x0, sp, #0xb58
000000000017d124	bl	0x888fa4 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEm
000000000017d128	ldr	x8, [x0]
000000000017d12c	ldur	x8, [x8, #-0x18]
000000000017d130	add	x8, x0, x8
000000000017d134	mov	w9, #0x3
000000000017d138	str	x9, [x8, #0x18]
000000000017d13c	ldr	x1, [x19, #0x90]
000000000017d140	bl	0x888fa4 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEm
000000000017d144	ldr	x8, [x0]
000000000017d148	ldur	x8, [x8, #-0x18]
000000000017d14c	add	x8, x0, x8
000000000017d150	mov	w9, #0x3
000000000017d154	str	x9, [x8, #0x18]
000000000017d158	ldr	x1, [x19, #0x10]
000000000017d15c	bl	0x888fa4 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEm
000000000017d160	adrp	x1, 1950 ; 0x91b000
000000000017d164	add	x1, x1, #0xa0f ; literal pool for: "  0"
000000000017d168	mov	w2, #0x3
000000000017d16c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000017d170	mov	x19, x0
000000000017d174	ldr	x8, [x0]
000000000017d178	ldur	x8, [x8, #-0x18]
000000000017d17c	add	x8, x0, x8
000000000017d180	mov	w9, #0x3
000000000017d184	str	x9, [x8, #0x18]
000000000017d188	ldr	x0, [sp, #0x8]
000000000017d18c	bl	__ZNK10MDLConnTab8IsChiralEv
000000000017d190	mov	x1, x0
000000000017d194	mov	x0, x19
000000000017d198	bl	0x888f80 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEi
000000000017d19c	ldr	x8, [x0]
000000000017d1a0	ldur	x8, [x8, #-0x18]
000000000017d1a4	add	x8, x0, x8
000000000017d1a8	mov	w9, #0x3
000000000017d1ac	str	x9, [x8, #0x18]
000000000017d1b0	ldr	x19, [sp, #0x8]
000000000017d1b4	ldr	x1, [x19, #0x20]
000000000017d1b8	bl	0x888fa4 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEm
000000000017d1bc	ldr	x8, [x19, #0x28]
000000000017d1c0	cbz	x8, 0x17d244
000000000017d1c4	ldr	x9, [sp, #0xb58]
000000000017d1c8	ldur	x9, [x9, #-0x18]
000000000017d1cc	add	x10, sp, #0xb58
000000000017d1d0	add	x9, x10, x9
000000000017d1d4	mov	w10, #0x3
000000000017d1d8	str	x10, [x9, #0x18]
000000000017d1dc	add	x1, x8, #0x1
000000000017d1e0	add	x0, sp, #0xb58
000000000017d1e4	bl	0x888fa4 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEm
000000000017d1e8	ldr	x8, [x0]
000000000017d1ec	ldur	x8, [x8, #-0x18]
000000000017d1f0	add	x8, x0, x8
000000000017d1f4	mov	w9, #0x3
000000000017d1f8	str	x9, [x8, #0x18]
000000000017d1fc	ldr	x19, [sp, #0x8]
000000000017d200	ldr	x1, [x19, #0x30]
000000000017d204	bl	0x888fa4 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEm
000000000017d208	ldr	x8, [x0]
000000000017d20c	ldur	x8, [x8, #-0x18]
000000000017d210	add	x8, x0, x8
000000000017d214	mov	w9, #0x3
000000000017d218	str	x9, [x8, #0x18]
000000000017d21c	ldr	x1, [x19, #0x38]
000000000017d220	bl	0x888fa4 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEm
000000000017d224	ldr	x8, [x0]
000000000017d228	ldur	x8, [x8, #-0x18]
000000000017d22c	add	x8, x0, x8
000000000017d230	mov	w9, #0x3
000000000017d234	str	x9, [x8, #0x18]
000000000017d238	ldr	x1, [x19, #0x40]
000000000017d23c	bl	0x888fa4 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEm
000000000017d240	b	0x17d288
000000000017d244	adrp	x1, 1950 ; 0x91b000
000000000017d248	add	x1, x1, #0xa0f ; literal pool for: "  0"
000000000017d24c	add	x0, sp, #0xb58
000000000017d250	mov	w2, #0x3
000000000017d254	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000017d258	adrp	x1, 1950 ; 0x91b000
000000000017d25c	add	x1, x1, #0xa0f ; literal pool for: "  0"
000000000017d260	mov	w2, #0x3
000000000017d264	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000017d268	adrp	x1, 1950 ; 0x91b000
000000000017d26c	add	x1, x1, #0xa0f ; literal pool for: "  0"
000000000017d270	mov	w2, #0x3
000000000017d274	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000017d278	adrp	x1, 1950 ; 0x91b000
000000000017d27c	add	x1, x1, #0xa0f ; literal pool for: "  0"
000000000017d280	mov	w2, #0x3
000000000017d284	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000017d288	adrp	x1, 1950 ; 0x91b000
000000000017d28c	add	x1, x1, #0xa13 ; literal pool for: "999"
000000000017d290	add	x0, sp, #0xb58
000000000017d294	mov	w2, #0x3
000000000017d298	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000017d29c	adrp	x1, 1950 ; 0x91b000
000000000017d2a0	add	x1, x1, #0xa17 ; literal pool for: " V2000"
000000000017d2a4	mov	w2, #0x6
000000000017d2a8	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000017d2ac	mov	x19, x0
000000000017d2b0	add	x20, sp, #0x4f0
000000000017d2b4	add	x8, sp, #0x4f0
000000000017d2b8	bl	__Z10GetTextEOLv
000000000017d2bc	ldrb	w8, [sp, #0x507]
000000000017d2c0	sxtb	w9, w8
000000000017d2c4	ldr	x10, [sp, #0x4f0]
000000000017d2c8	ldr	x11, [sp, #0x4f8]
000000000017d2cc	cmp	w9, #0x0
000000000017d2d0	csel	x1, x10, x20, lt
000000000017d2d4	csel	x2, x11, x8, lt
000000000017d2d8	mov	x0, x19
000000000017d2dc	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000017d2e0	ldrsb	w8, [sp, #0x507]
000000000017d2e4	tbz	w8, #0x1f, 0x17d2f0
000000000017d2e8	ldr	x0, [sp, #0x4f0]
000000000017d2ec	bl	0x889280 ; symbol stub for: __ZdlPv
000000000017d2f0	adrp	x1, 1950 ; 0x91b000
000000000017d2f4	add	x1, x1, #0xa1e ; literal pool for: "CHG"
000000000017d2f8	add	x0, sp, #0x4b0
000000000017d2fc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000017d300	add	x9, sp, #0x180
000000000017d304	ldrsb	w8, [sp, #0x4c7]
000000000017d308	adrp	x19, 2014 ; 0x95b000
000000000017d30c	tbnz	w8, #0x1f, 0x17d338
000000000017d310	ldr	q0, [x9, #0x330]
000000000017d314	str	q0, [x9, #0x370]
000000000017d318	ldr	x8, [sp, #0x4c0]
000000000017d31c	str	x8, [sp, #0x500]
000000000017d320	ldr	d0, [x19, #0xc48]
000000000017d324	str	d0, [sp, #0x508]
000000000017d328	str	xzr, [sp, #0x520]
000000000017d32c	str	xzr, [sp, #0x510]
000000000017d330	str	xzr, [sp, #0x518]
000000000017d334	b	0x17d36c
000000000017d338	ldr	x1, [sp, #0x4b0]
000000000017d33c	ldr	x2, [sp, #0x4b8]
000000000017d340	add	x0, sp, #0x4f0
000000000017d344	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
000000000017d348	ldrsb	w8, [sp, #0x4c7]
000000000017d34c	ldr	d0, [x19, #0xc48]
000000000017d350	str	d0, [sp, #0x508]
000000000017d354	str	xzr, [sp, #0x520]
000000000017d358	str	xzr, [sp, #0x510]
000000000017d35c	str	xzr, [sp, #0x518]
000000000017d360	tbz	w8, #0x1f, 0x17d36c
000000000017d364	ldr	x0, [sp, #0x4b0]
000000000017d368	bl	0x889280 ; symbol stub for: __ZdlPv
000000000017d36c	adrp	x1, 1950 ; 0x91b000
000000000017d370	add	x1, x1, #0xa22 ; literal pool for: "RAD"
000000000017d374	add	x0, sp, #0x470
000000000017d378	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000017d37c	ldrsb	w8, [sp, #0x487]
000000000017d380	tbnz	w8, #0x1f, 0x17d3b0
000000000017d384	add	x8, sp, #0x180
000000000017d388	ldr	q0, [x8, #0x2f0]
000000000017d38c	str	q0, [x8, #0x330]
000000000017d390	ldr	x8, [sp, #0x480]
000000000017d394	str	x8, [sp, #0x4c0]
000000000017d398	ldr	d0, [x19, #0xc48]
000000000017d39c	str	d0, [sp, #0x4c8]
000000000017d3a0	str	xzr, [sp, #0x4e0]
000000000017d3a4	str	xzr, [sp, #0x4d0]
000000000017d3a8	str	xzr, [sp, #0x4d8]
000000000017d3ac	b	0x17d3e4
000000000017d3b0	ldr	x1, [sp, #0x470]
000000000017d3b4	ldr	x2, [sp, #0x478]
000000000017d3b8	add	x0, sp, #0x4b0
000000000017d3bc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
000000000017d3c0	ldrsb	w8, [sp, #0x487]
000000000017d3c4	ldr	d0, [x19, #0xc48]
000000000017d3c8	str	d0, [sp, #0x4c8]
000000000017d3cc	str	xzr, [sp, #0x4e0]
000000000017d3d0	str	xzr, [sp, #0x4d0]
000000000017d3d4	str	xzr, [sp, #0x4d8]
000000000017d3d8	tbz	w8, #0x1f, 0x17d3e4
000000000017d3dc	ldr	x0, [sp, #0x470]
000000000017d3e0	bl	0x889280 ; symbol stub for: __ZdlPv
000000000017d3e4	adrp	x1, 1950 ; 0x91b000
000000000017d3e8	add	x1, x1, #0xa26 ; literal pool for: "ISO"
000000000017d3ec	add	x0, sp, #0x430
000000000017d3f0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000017d3f4	ldrsb	w8, [sp, #0x447]
000000000017d3f8	tbnz	w8, #0x1f, 0x17d428
000000000017d3fc	add	x8, sp, #0x180
000000000017d400	ldr	q0, [x8, #0x2b0]
000000000017d404	str	q0, [x8, #0x2f0]
000000000017d408	ldr	x8, [sp, #0x440]
000000000017d40c	str	x8, [sp, #0x480]
000000000017d410	ldr	d0, [x19, #0xc48]
000000000017d414	str	d0, [sp, #0x488]
000000000017d418	str	xzr, [sp, #0x4a0]
000000000017d41c	str	xzr, [sp, #0x490]
000000000017d420	str	xzr, [sp, #0x498]
000000000017d424	b	0x17d45c
000000000017d428	ldr	x1, [sp, #0x430]
000000000017d42c	ldr	x2, [sp, #0x438]
000000000017d430	add	x0, sp, #0x470
000000000017d434	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
; ... (truncated 5463 instructions)
```

### `MDLConnTab::ParseConnTabV3000(istreamTracker&)`

- **符号原名**：`__ZN10MDLConnTab17ParseConnTabV3000ER14istreamTracker`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：4393 行

```asm
0000000000525540	stp	d9, d8, [sp, #-0x70]!
0000000000525544	stp	x28, x27, [sp, #0x10]
0000000000525548	stp	x26, x25, [sp, #0x20]
000000000052554c	stp	x24, x23, [sp, #0x30]
0000000000525550	stp	x22, x21, [sp, #0x40]
0000000000525554	stp	x20, x19, [sp, #0x50]
0000000000525558	stp	x29, x30, [sp, #0x60]
000000000052555c	add	x29, sp, #0x60
0000000000525560	sub	sp, sp, #0x610
0000000000525564	mov	x19, x1
0000000000525568	mov	x27, x0
000000000052556c	mov	x0, x1
0000000000525570	bl	__ZNK14istreamTracker3eofEv
0000000000525574	tbnz	w0, #0x0, 0x529174
0000000000525578	add	x8, sp, #0x260
000000000052557c	mov	x0, x19
0000000000525580	mov	x1, #0x0
0000000000525584	mov	w2, #0x11
0000000000525588	bl	__ZNK14istreamTracker6substrEmm
000000000052558c	ldrsb	w8, [sp, #0x277]
0000000000525590	tbnz	w8, #0x1f, 0x5255e8
0000000000525594	cmp	w8, #0x11
0000000000525598	b.ne	0x5292e4
000000000052559c	mov	x8, #0x204d
00000000005255a0	movk	x8, #0x5620, lsl #16
00000000005255a4	movk	x8, #0x3033, lsl #32
00000000005255a8	movk	x8, #0x4220, lsl #48
00000000005255ac	ldr	x9, [sp, #0x260]
00000000005255b0	ldr	x10, [sp, #0x268]
00000000005255b4	eor	x8, x9, x8
00000000005255b8	mov	x9, #0x4745
00000000005255bc	movk	x9, #0x4e49, lsl #16
00000000005255c0	movk	x9, #0x4320, lsl #32
00000000005255c4	movk	x9, #0x4154, lsl #48
00000000005255c8	eor	x9, x10, x9
00000000005255cc	ldrb	w10, [sp, #0x270]
00000000005255d0	mov	w11, #0x42
00000000005255d4	eor	x10, x10, x11
00000000005255d8	orr	x8, x8, x9
00000000005255dc	orr	x8, x8, x10
00000000005255e0	cbz	x8, 0x525640
00000000005255e4	b	0x5292e4
00000000005255e8	ldr	x8, [sp, #0x268]
00000000005255ec	ldr	x0, [sp, #0x260]
00000000005255f0	cmp	x8, #0x11
00000000005255f4	b.ne	0x5292e0
00000000005255f8	mov	x8, #0x204d
00000000005255fc	movk	x8, #0x5620, lsl #16
0000000000525600	movk	x8, #0x3033, lsl #32
0000000000525604	movk	x8, #0x4220, lsl #48
0000000000525608	ldp	x9, x10, [x0]
000000000052560c	eor	x8, x9, x8
0000000000525610	mov	x9, #0x4745
0000000000525614	movk	x9, #0x4e49, lsl #16
0000000000525618	movk	x9, #0x4320, lsl #32
000000000052561c	movk	x9, #0x4154, lsl #48
0000000000525620	eor	x9, x10, x9
0000000000525624	ldrb	w10, [x0, #0x10]
0000000000525628	mov	w11, #0x42
000000000052562c	eor	x10, x10, x11
0000000000525630	orr	x8, x8, x9
0000000000525634	orr	x20, x8, x10
0000000000525638	bl	0x889280 ; symbol stub for: __ZdlPv
000000000052563c	cbnz	x20, 0x5292e4
0000000000525640	mov	x0, x19
0000000000525644	bl	__ZN14istreamTracker7getlineEv
0000000000525648	mov	x0, x19
000000000052564c	bl	__ZNK14istreamTracker3eofEv
0000000000525650	tbnz	w0, #0x0, 0x529174
0000000000525654	mov	w24, #0x204d
0000000000525658	movk	w24, #0x4520, lsl #16
000000000052565c	add	x8, sp, #0x260
0000000000525660	mov	x0, x19
0000000000525664	mov	x1, #0x0
0000000000525668	mov	w2, #0x6
000000000052566c	bl	__ZNK14istreamTracker6substrEmm
0000000000525670	ldrsb	w8, [sp, #0x277]
0000000000525674	tbnz	w8, #0x1f, 0x5256a0
0000000000525678	cmp	w8, #0x6
000000000052567c	b.ne	0x5256d8
0000000000525680	ldr	w8, [sp, #0x260]
0000000000525684	eor	w8, w8, w24
0000000000525688	ldrh	w9, [sp, #0x264]
000000000052568c	mov	w10, #0x444e
0000000000525690	eor	w9, w9, w10
0000000000525694	orr	w8, w8, w9
0000000000525698	cbnz	w8, 0x5256d8
000000000052569c	b	0x529174
00000000005256a0	ldr	x8, [sp, #0x268]
00000000005256a4	ldr	x0, [sp, #0x260]
00000000005256a8	cmp	x8, #0x6
00000000005256ac	b.ne	0x5256d4
00000000005256b0	ldr	w8, [x0]
00000000005256b4	eor	w8, w8, w24
00000000005256b8	ldrh	w9, [x0, #0x4]
00000000005256bc	mov	w10, #0x444e
00000000005256c0	eor	w9, w9, w10
00000000005256c4	orr	w20, w8, w9
00000000005256c8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005256cc	cbnz	w20, 0x5256d8
00000000005256d0	b	0x529174
00000000005256d4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005256d8	add	x26, sp, #0x260
00000000005256dc	add	x8, sp, #0x260
00000000005256e0	mov	x0, x19
00000000005256e4	mov	x1, #0x0
00000000005256e8	mov	w2, #0xd
00000000005256ec	bl	__ZNK14istreamTracker6substrEmm
00000000005256f0	ldrsb	w8, [sp, #0x277]
00000000005256f4	tbnz	w8, #0x1f, 0x52573c
00000000005256f8	cmp	w8, #0xd
00000000005256fc	b.ne	0x52939c
0000000000525700	ldr	x8, [sp, #0x260]
0000000000525704	mov	x9, #0x204d
0000000000525708	movk	x9, #0x5620, lsl #16
000000000052570c	movk	x9, #0x3033, lsl #32
0000000000525710	movk	x9, #0x4320, lsl #48
0000000000525714	eor	x8, x8, x9
0000000000525718	ldur	x9, [x26, #0x5]
000000000052571c	mov	x10, #0x2030
0000000000525720	movk	x10, #0x4f43, lsl #16
0000000000525724	movk	x10, #0x4e55, lsl #32
0000000000525728	movk	x10, #0x5354, lsl #48
000000000052572c	eor	x9, x9, x10
0000000000525730	orr	x8, x8, x9
0000000000525734	cbz	x8, 0x525788
0000000000525738	b	0x52939c
000000000052573c	ldr	x8, [sp, #0x268]
0000000000525740	ldr	x0, [sp, #0x260]
0000000000525744	cmp	x8, #0xd
0000000000525748	b.ne	0x529398
000000000052574c	ldr	x8, [x0]
0000000000525750	mov	x9, #0x204d
0000000000525754	movk	x9, #0x5620, lsl #16
0000000000525758	movk	x9, #0x3033, lsl #32
000000000052575c	movk	x9, #0x4320, lsl #48
0000000000525760	eor	x8, x8, x9
0000000000525764	ldur	x9, [x0, #0x5]
0000000000525768	mov	x10, #0x2030
000000000052576c	movk	x10, #0x4f43, lsl #16
0000000000525770	movk	x10, #0x4e55, lsl #32
0000000000525774	movk	x10, #0x5354, lsl #48
0000000000525778	eor	x9, x9, x10
000000000052577c	orr	x20, x8, x9
0000000000525780	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000525784	cbnz	x20, 0x52939c
0000000000525788	sub	x8, x29, #0x90
000000000052578c	mov	x0, x19
0000000000525790	mov	w1, #0xe
0000000000525794	mov	x2, #-0x1
0000000000525798	bl	__ZNK14istreamTracker6substrEmm
000000000052579c	add	x0, sp, #0x4d0
00000000005257a0	sub	x1, x29, #0x90
00000000005257a4	mov	w2, #0x8
00000000005257a8	bl	__ZNSt3__119basic_istringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006ERKNS_12basic_stringIcS2_S4_EEj
00000000005257ac	add	x1, x27, #0x88
00000000005257b0	add	x0, sp, #0x4d0
00000000005257b4	str	x1, [sp, #0x120]
00000000005257b8	bl	0x888ecc ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEErsERm
00000000005257bc	add	x1, x27, #0x90
00000000005257c0	add	x0, sp, #0x4d0
00000000005257c4	str	x1, [sp, #0x110]
00000000005257c8	bl	0x888ecc ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEErsERm
00000000005257cc	add	x21, x27, #0x20
00000000005257d0	add	x0, sp, #0x4d0
00000000005257d4	mov	x1, x21
00000000005257d8	bl	0x888ecc ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEErsERm
00000000005257dc	str	wzr, [sp, #0x4cc]
00000000005257e0	add	x0, sp, #0x4d0
00000000005257e4	add	x1, sp, #0x4cc
00000000005257e8	bl	0x888eb4 ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEErsERi
00000000005257ec	add	x1, x27, #0x18
00000000005257f0	add	x0, sp, #0x4d0
00000000005257f4	bl	0x888e90 ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEErsERb
00000000005257f8	mov	w8, #0x1
00000000005257fc	strb	w8, [x27, #0x17c]
0000000000525800	ldr	x1, [x27, #0x88]
0000000000525804	cbnz	x1, 0x525824
0000000000525808	ldr	x8, [sp, #0x110]
000000000052580c	ldr	x8, [x8]
0000000000525810	cbnz	x8, 0x525824
0000000000525814	ldr	x8, [x27, #0x10]
0000000000525818	cbnz	x8, 0x525824
000000000052581c	ldr	x8, [x21]
0000000000525820	cbz	x8, 0x525844
0000000000525824	add	x0, x27, #0x98
0000000000525828	bl	__ZNSt3__16vectorI14MDLConnTabAtomNS_9allocatorIS1_EEE6resizeEm
000000000052582c	add	x0, x27, #0xb0
0000000000525830	ldr	x1, [x27, #0x90]
0000000000525834	bl	__ZNSt3__16vectorI14MDLConnTabBondNS_9allocatorIS1_EEE6resizeEm
0000000000525838	add	x0, x27, #0x110
000000000052583c	ldr	x1, [x27, #0x20]
0000000000525840	bl	__ZNSt3__16vectorI16MDLConnTabSGroupNS_9allocatorIS1_EEE7reserveEm
0000000000525844	add	x8, sp, #0x248
0000000000525848	add	x10, x8, #0xac
000000000052584c	add	x11, x8, #0xa0
0000000000525850	add	x9, x8, #0x88
0000000000525854	stp	x9, x10, [sp, #0xb0]
0000000000525858	add	x9, x8, #0x68
000000000052585c	str	x9, [sp, #0xa8]
0000000000525860	add	x9, x8, #0x64
0000000000525864	stp	x9, x11, [sp, #0xc0]
0000000000525868	add	x8, x8, #0x60
000000000052586c	str	x8, [sp, #0xd0]
0000000000525870	add	x8, sp, #0x4b0
0000000000525874	add	x8, x8, #0x8
0000000000525878	str	xzr, [sp, #0x4c0]
000000000052587c	str	xzr, [sp, #0x4b8]
0000000000525880	str	x8, [sp, #0x4b0]
0000000000525884	add	x8, sp, #0x498
0000000000525888	add	x8, x8, #0x8
000000000052588c	str	xzr, [sp, #0x4a8]
0000000000525890	str	xzr, [sp, #0x4a0]
0000000000525894	str	x8, [sp, #0x498]
0000000000525898	str	xzr, [sp, #0x488]
000000000052589c	str	xzr, [sp, #0x480]
00000000005258a0	str	xzr, [sp, #0x490]
00000000005258a4	ldursb	w8, [x29, #-0x79]
00000000005258a8	tbnz	w8, #0x1f, 0x5258b8
00000000005258ac	sturb	wzr, [x29, #-0x90]
00000000005258b0	sturb	wzr, [x29, #-0x79]
00000000005258b4	b	0x5258c4
00000000005258b8	ldur	x8, [x29, #-0x90]
00000000005258bc	strb	wzr, [x8]
00000000005258c0	stur	xzr, [x29, #-0x88]
00000000005258c4	str	wzr, [sp, #0x12c]
00000000005258c8	str	wzr, [sp, #0x13c]
00000000005258cc	add	x10, x19, #0x8
00000000005258d0	add	x8, sp, #0x1c0
00000000005258d4	add	x9, x8, #0x8
00000000005258d8	str	x9, [sp, #0x158]
00000000005258dc	add	x9, x8, #0x20
00000000005258e0	str	x9, [sp, #0x130]
00000000005258e4	add	x9, x8, #0x38
00000000005258e8	str	x9, [sp, #0x180]
00000000005258ec	add	x9, x8, #0x48
00000000005258f0	stp	x10, x9, [sp, #0x1b0]
00000000005258f4	adrp	x9, 1151 ; 0x9a4000
00000000005258f8	ldr	x9, [x9, #0xa08] ; literal pool symbol address: __ZTTNSt3__119basic_istringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEE
00000000005258fc	ldr	x10, [x9]
0000000000525900	ldr	x9, [x9, #0x18]
0000000000525904	stp	x9, x10, [sp, #0x1a0]
0000000000525908	add	x21, sp, #0x260
000000000052590c	add	x10, x21, #0x10
0000000000525910	add	x9, x21, #0x78
0000000000525914	stp	x9, x10, [sp, #0x190]
0000000000525918	add	x9, x27, #0x128
000000000052591c	str	x9, [sp, #0x100]
0000000000525920	add	x9, x27, #0x110
0000000000525924	str	x9, [sp, #0xe8]
; ... (truncated 4143 instructions)
```

### `MDLConnTab::ParseConnTab(istreamTracker&)`

- **符号原名**：`__ZN10MDLConnTab12ParseConnTabER14istreamTracker`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：3660 行

```asm
000000000052ace4	stp	d9, d8, [sp, #-0x70]!
000000000052ace8	stp	x28, x27, [sp, #0x10]
000000000052acec	stp	x26, x25, [sp, #0x20]
000000000052acf0	stp	x24, x23, [sp, #0x30]
000000000052acf4	stp	x22, x21, [sp, #0x40]
000000000052acf8	stp	x20, x19, [sp, #0x50]
000000000052acfc	stp	x29, x30, [sp, #0x60]
000000000052ad00	add	x29, sp, #0x60
000000000052ad04	sub	sp, sp, #0x2c0
000000000052ad08	mov	x20, x1
000000000052ad0c	mov	x21, x0
000000000052ad10	mov	x0, x1
000000000052ad14	bl	__ZN14istreamTracker7getlineEv
000000000052ad18	add	x19, x20, #0x8
000000000052ad1c	mov	x0, x19
000000000052ad20	mov	x1, #0x0
000000000052ad24	mov	w2, #0x3
000000000052ad28	bl	__Z6getintRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEmm
000000000052ad2c	mov	x22, x0
000000000052ad30	mov	x0, x19
000000000052ad34	mov	w1, #0x3
000000000052ad38	mov	w2, #0x3
000000000052ad3c	bl	__Z6getintRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEmm
000000000052ad40	mov	x23, x0
000000000052ad44	mov	x0, x20
000000000052ad48	bl	__ZNK14istreamTracker3eofEv
000000000052ad4c	cbnz	w0, 0x52e024
000000000052ad50	tbnz	w22, #0x1f, 0x52dfd0
000000000052ad54	ldrb	w8, [x20, #0x1f]
000000000052ad58	sxtb	w9, w8
000000000052ad5c	ldr	x10, [x20, #0x10]
000000000052ad60	cmp	w9, #0x0
000000000052ad64	csel	x8, x10, x8, lt
000000000052ad68	cmp	x8, #0x5
000000000052ad6c	b.ls	0x52dfd0
000000000052ad70	lsr	w8, w23, #4
000000000052ad74	cmp	w8, #0x270
000000000052ad78	b.hi	0x52e078
000000000052ad7c	lsr	w8, w22, #4
000000000052ad80	cmp	w8, #0x271
000000000052ad84	b.hs	0x52e078
000000000052ad88	mov	w8, w22
000000000052ad8c	mov	w9, w23
000000000052ad90	stp	x8, x9, [x21, #0x88]
000000000052ad94	str	w22, [x20, #0x24]
000000000052ad98	mov	x0, x19
000000000052ad9c	mov	w1, #0x6
000000000052ada0	mov	w2, #0x3
000000000052ada4	bl	__Z6getintRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEmm
000000000052ada8	sxtw	x8, w0
000000000052adac	str	x8, [x21, #0x10]
000000000052adb0	ldrsb	w8, [x20, #0x1f]
000000000052adb4	tbnz	w8, #0x1f, 0x52adcc
000000000052adb8	and	w9, w8, #0xff
000000000052adbc	mov	x8, x19
000000000052adc0	cmp	w9, #0xe
000000000052adc4	b.hi	0x52addc
000000000052adc8	b	0x52adec
000000000052adcc	ldr	x8, [x20, #0x10]
000000000052add0	cmp	x8, #0xe
000000000052add4	b.ls	0x52adec
000000000052add8	ldr	x8, [x19]
000000000052addc	ldrb	w8, [x8, #0xe]
000000000052ade0	cmp	w8, #0x31
000000000052ade4	cset	w8, eq
000000000052ade8	b	0x52adf0
000000000052adec	mov	w8, #0x0
000000000052adf0	strb	w8, [x21, #0x18]
000000000052adf4	mov	w8, #0x1
000000000052adf8	strb	w8, [x21, #0x17c]
000000000052adfc	mov	x0, x19
000000000052ae00	mov	w1, #0xf
000000000052ae04	mov	w2, #0x3
000000000052ae08	bl	__Z6getintRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEmm
000000000052ae0c	sxtw	x8, w0
000000000052ae10	str	x8, [x21, #0x20]
000000000052ae14	mov	x0, x19
000000000052ae18	mov	w1, #0x12
000000000052ae1c	mov	w2, #0x3
000000000052ae20	bl	__Z6getintRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEmm
000000000052ae24	sub	w8, w0, #0x1
000000000052ae28	sxtw	x8, w8
000000000052ae2c	str	x8, [x21, #0x28]
000000000052ae30	mov	x0, x19
000000000052ae34	mov	w1, #0x15
000000000052ae38	mov	w2, #0x3
000000000052ae3c	bl	__Z6getintRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEmm
000000000052ae40	sxtw	x8, w0
000000000052ae44	str	x8, [x21, #0x30]
000000000052ae48	mov	x0, x19
000000000052ae4c	mov	w1, #0x18
000000000052ae50	mov	w2, #0x3
000000000052ae54	bl	__Z6getintRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEmm
000000000052ae58	sxtw	x8, w0
000000000052ae5c	str	x8, [x21, #0x38]
000000000052ae60	mov	x0, x19
000000000052ae64	mov	w1, #0x1b
000000000052ae68	mov	w2, #0x3
000000000052ae6c	bl	__Z6getintRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEmm
000000000052ae70	sxtw	x8, w0
000000000052ae74	str	x8, [x21, #0x40]
000000000052ae78	strb	wzr, [x21, #0x4c]
000000000052ae7c	ldrb	w8, [x20, #0x1f]
000000000052ae80	sxtb	w9, w8
000000000052ae84	ldr	x10, [x20, #0x10]
000000000052ae88	cmp	w9, #0x0
000000000052ae8c	csel	x8, x10, x8, lt
000000000052ae90	cmp	x8, #0x27
000000000052ae94	b.lo	0x52af1c
000000000052ae98	add	x8, sp, #0x90
000000000052ae9c	mov	x0, x20
000000000052aea0	mov	w1, #0x22
000000000052aea4	mov	w2, #0x5
000000000052aea8	bl	__ZNK14istreamTracker6substrEmm
000000000052aeac	ldrsb	w8, [sp, #0xa7]
000000000052aeb0	tbnz	w8, #0x1f, 0x52aee0
000000000052aeb4	cmp	w8, #0x5
000000000052aeb8	b.ne	0x52af1c
000000000052aebc	ldr	w8, [sp, #0x90]
000000000052aec0	mov	w9, #0x3256
000000000052aec4	movk	w9, #0x3030, lsl #16
000000000052aec8	eor	w8, w8, w9
000000000052aecc	ldrb	w9, [sp, #0x94]
000000000052aed0	eor	w9, w9, #0x30
000000000052aed4	orr	w8, w8, w9
000000000052aed8	cbnz	w8, 0x52af1c
000000000052aedc	b	0x52af10
000000000052aee0	ldp	x0, x8, [sp, #0x90]
000000000052aee4	cmp	x8, #0x5
000000000052aee8	b.ne	0x52af18
000000000052aeec	ldr	w8, [x0]
000000000052aef0	mov	w9, #0x3256
000000000052aef4	movk	w9, #0x3030, lsl #16
000000000052aef8	eor	w8, w8, w9
000000000052aefc	ldrb	w9, [x0, #0x4]
000000000052af00	eor	w9, w9, #0x30
000000000052af04	orr	w22, w8, w9
000000000052af08	bl	0x889280 ; symbol stub for: __ZdlPv
000000000052af0c	cbnz	w22, 0x52af1c
000000000052af10	mov	w8, #0x1
000000000052af14	b	0x52aff0
000000000052af18	bl	0x889280 ; symbol stub for: __ZdlPv
000000000052af1c	ldr	x8, [x21, #0x88]
000000000052af20	cbnz	x8, 0x52afec
000000000052af24	ldr	x8, [x21, #0x90]
000000000052af28	cbnz	x8, 0x52afec
000000000052af2c	ldrb	w8, [x20, #0x1f]
000000000052af30	sxtb	w9, w8
000000000052af34	ldr	x10, [x20, #0x10]
000000000052af38	cmp	w9, #0x0
000000000052af3c	csel	x8, x10, x8, lt
000000000052af40	cmp	x8, #0x27
000000000052af44	b.lo	0x52afec
000000000052af48	add	x8, sp, #0x90
000000000052af4c	mov	x0, x20
000000000052af50	mov	w1, #0x22
000000000052af54	mov	w2, #0x5
000000000052af58	bl	__ZNK14istreamTracker6substrEmm
000000000052af5c	ldrsb	w8, [sp, #0xa7]
000000000052af60	tbnz	w8, #0x1f, 0x52af94
000000000052af64	cmp	w8, #0x5
000000000052af68	b.ne	0x52afec
000000000052af6c	ldr	w8, [sp, #0x90]
000000000052af70	mov	w9, #0x3256
000000000052af74	movk	w9, #0x3030, lsl #16
000000000052af78	orr	w9, w9, #0x100
000000000052af7c	eor	w8, w8, w9
000000000052af80	ldrb	w9, [sp, #0x94]
000000000052af84	eor	w9, w9, #0x30
000000000052af88	orr	w8, w8, w9
000000000052af8c	cbnz	w8, 0x52afec
000000000052af90	b	0x52afc8
000000000052af94	ldp	x0, x8, [sp, #0x90]
000000000052af98	cmp	x8, #0x5
000000000052af9c	b.ne	0x52afe8
000000000052afa0	ldr	w8, [x0]
000000000052afa4	mov	w9, #0x3256
000000000052afa8	movk	w9, #0x3030, lsl #16
000000000052afac	orr	w9, w9, #0x100
000000000052afb0	eor	w8, w8, w9
000000000052afb4	ldrb	w9, [x0, #0x4]
000000000052afb8	eor	w9, w9, #0x30
000000000052afbc	orr	w22, w8, w9
000000000052afc0	bl	0x889280 ; symbol stub for: __ZdlPv
000000000052afc4	cbnz	w22, 0x52afec
000000000052afc8	mov	w8, #0x2
000000000052afcc	str	w8, [x21, #0x48]
000000000052afd0	mov	x0, x20
000000000052afd4	bl	__ZN14istreamTracker7getlineEv
000000000052afd8	mov	x0, x21
000000000052afdc	mov	x1, x20
000000000052afe0	bl	__ZN10MDLConnTab17ParseConnTabV3000ER14istreamTracker
000000000052afe4	b	0x52b148
000000000052afe8	bl	0x889280 ; symbol stub for: __ZdlPv
000000000052afec	mov	w8, #0x0
000000000052aff0	str	w8, [x21, #0x48]
000000000052aff4	ldr	x1, [x21, #0x88]
000000000052aff8	cbnz	x1, 0x52b014
000000000052affc	ldr	x8, [x21, #0x90]
000000000052b000	cbnz	x8, 0x52b014
000000000052b004	ldr	x8, [x21, #0x10]
000000000052b008	cbnz	x8, 0x52b014
000000000052b00c	ldr	x8, [x21, #0x20]
000000000052b010	cbz	x8, 0x52b124
000000000052b014	add	x22, x21, #0x98
000000000052b018	mov	x0, x22
000000000052b01c	bl	__ZNSt3__16vectorI14MDLConnTabAtomNS_9allocatorIS1_EEE7reserveEm
000000000052b020	ldr	x23, [x21, #0x88]
000000000052b024	stur	x20, [x29, #-0x88]
000000000052b028	stur	wzr, [x29, #-0x80]
000000000052b02c	stur	x21, [x29, #-0x78]
000000000052b030	cbz	x23, 0x52b05c
000000000052b034	add	x8, sp, #0x90
000000000052b038	sub	x0, x29, #0x88
000000000052b03c	bl	__ZN16MDLConnTabReaderI14MDLConnTabAtomEclEv
000000000052b040	add	x1, sp, #0x90
000000000052b044	mov	x0, x22
000000000052b048	bl	__ZNSt3__16vectorI14MDLConnTabAtomNS_9allocatorIS1_EEE9push_backB8ue170006EOS1_
000000000052b04c	add	x0, sp, #0x90
000000000052b050	bl	__ZN14MDLConnTabAtomD2Ev
000000000052b054	subs	x23, x23, #0x1
000000000052b058	b.ne	0x52b034
000000000052b05c	add	x22, x21, #0xb0
000000000052b060	ldr	x1, [x21, #0x90]
000000000052b064	mov	x0, x22
000000000052b068	bl	__ZNSt3__16vectorI14MDLConnTabBondNS_9allocatorIS1_EEE7reserveEm
000000000052b06c	ldr	x23, [x21, #0x90]
000000000052b070	stur	x20, [x29, #-0xa0]
000000000052b074	stur	wzr, [x29, #-0x98]
000000000052b078	stur	x21, [x29, #-0x90]
000000000052b07c	cbz	x23, 0x52b0a8
000000000052b080	add	x8, sp, #0x90
000000000052b084	sub	x0, x29, #0xa0
000000000052b088	bl	__ZN16MDLConnTabReaderI14MDLConnTabBondEclEv
000000000052b08c	add	x1, sp, #0x90
000000000052b090	mov	x0, x22
000000000052b094	bl	__ZNSt3__16vectorI14MDLConnTabBondNS_9allocatorIS1_EEE9push_backB8ue170006EOS1_
000000000052b098	add	x0, sp, #0x90
000000000052b09c	bl	__ZN14MDLConnTabBondD2Ev
000000000052b0a0	subs	x23, x23, #0x1
000000000052b0a4	b.ne	0x52b080
000000000052b0a8	ldr	x8, [x21, #0x10]
000000000052b0ac	cbz	x8, 0x52b0d0
000000000052b0b0	mov	x22, #0x0
000000000052b0b4	mov	x0, x21
000000000052b0b8	mov	x1, x20
000000000052b0bc	bl	__ZN10MDLConnTab18ParseAtomListBlockER14istreamTracker
000000000052b0c0	add	x22, x22, #0x1
000000000052b0c4	ldr	x8, [x21, #0x10]
000000000052b0c8	cmp	x8, x22
; ... (truncated 3410 instructions)
```

### `MDLConnTab::ReadFragment(CDXObject const*, std::__1::map<int, int, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, int>>>&, std::__1::map<int, std::__1::set<int, std::__1::less<int>, std::__1::allocator<int>>, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, std::__1::set<int, std::__1::less<int>, std::__1::allocator<int>>>>>&, std::__1::map<int, int, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, int>>>&, std::__1::vector<MDLConnTabRGroup, std::__1::allocator<MDLConnTabRGroup>>*, CDXNode const*, bool)`

- **符号原名**：`__ZN10MDLConnTab12ReadFragmentEPK9CDXObjectRNSt3__13mapIiiNS3_4lessIiEENS3_9allocatorINS3_4pairIKiiEEEEEERNS4_IiNS3_3setIiS6_NS7_IiEEEES6_NS7_INS8_IS9_SG_EEEEEESD_PNS3_6vectorI16MDLConnTabRGroupNS7_ISM_EEEEPK7CDXNodeb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：3182 行

```asm
0000000000178004	stp	d9, d8, [sp, #-0x70]!
0000000000178008	stp	x28, x27, [sp, #0x10]
000000000017800c	stp	x26, x25, [sp, #0x20]
0000000000178010	stp	x24, x23, [sp, #0x30]
0000000000178014	stp	x22, x21, [sp, #0x40]
0000000000178018	stp	x20, x19, [sp, #0x50]
000000000017801c	stp	x29, x30, [sp, #0x60]
0000000000178020	add	x29, sp, #0x60
0000000000178024	sub	sp, sp, #0x7d0
0000000000178028	str	w7, [sp, #0xc0]
000000000017802c	str	x4, [sp, #0xb0]
0000000000178030	stp	x3, x2, [sp, #0xc8]
0000000000178034	adrp	x8, 2092 ; 0x9a4000
0000000000178038	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
000000000017803c	ldr	x8, [x8]
0000000000178040	stur	x8, [x29, #-0x70]
0000000000178044	str	x1, [sp, #0x70]
0000000000178048	cbz	x1, 0x17ac4c
000000000017804c	mov	x24, x5
0000000000178050	mov	x19, x0
0000000000178054	str	x6, [sp, #0xe8]
0000000000178058	ldp	x9, x8, [x0, #0x110]
000000000017805c	sub	x8, x8, x9
0000000000178060	lsr	x8, x8, #3
0000000000178064	mov	w9, #0xb587
0000000000178068	movk	w9, #0x586f, lsl #16
000000000017806c	mov	w10, #0x1
0000000000178070	str	w10, [sp, #0x7c]
0000000000178074	madd	w20, w8, w9, w10
0000000000178078	adrp	x1, 1955 ; 0x91b000
000000000017807c	add	x1, x1, #0x7f1 ; literal pool for: "SUP"
0000000000178080	add	x0, sp, #0x470
0000000000178084	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000178088	add	x0, sp, #0x190
000000000017808c	add	x2, sp, #0x470
0000000000178090	mov	x1, x20
0000000000178094	bl	__ZN16MDLConnTabSGroupC1EiRKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000178098	ldrsb	w8, [sp, #0x487]
000000000017809c	ldr	x20, [sp, #0xe8]
00000000001780a0	tbz	w8, #0x1f, 0x1780ac
00000000001780a4	ldr	x0, [sp, #0x470]
00000000001780a8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001780ac	str	x19, [sp, #0xf0]
00000000001780b0	str	x24, [sp, #0xb8]
00000000001780b4	cbz	x20, 0x178540
00000000001780b8	ldp	x9, x8, [x19, #0x110]
00000000001780bc	sub	x8, x8, x9
00000000001780c0	lsr	x8, x8, #3
00000000001780c4	mov	w9, #0xb587
00000000001780c8	movk	w9, #0x586f, lsl #16
00000000001780cc	ldr	w10, [sp, #0x7c]
00000000001780d0	madd	w8, w8, w9, w10
00000000001780d4	str	w8, [sp, #0x1a0]
00000000001780d8	str	xzr, [sp, #0x348]
00000000001780dc	add	x1, sp, #0x348
00000000001780e0	mov	x0, x20
00000000001780e4	bl	__Z12GetNodesTextPK7CDXNodePPK7CDXText
00000000001780e8	ldrb	w8, [x0, #0x17]
00000000001780ec	sxtb	w9, w8
00000000001780f0	ldr	x10, [x0, #0x8]
00000000001780f4	cmp	w9, #0x0
00000000001780f8	csel	x8, x10, x8, lt
00000000001780fc	ldr	x1, [sp, #0x348]
0000000000178100	cmp	x8, #0x0
0000000000178104	ccmp	x1, #0x0, #0x4, ne
0000000000178108	b.eq	0x178114
000000000017810c	add	x0, sp, #0x190
0000000000178110	bl	__ZN12_GLOBAL__N_120SetDataSGroupDisplayER16MDLConnTabSGroupRK7CDXText
0000000000178114	add	x8, sp, #0x698
0000000000178118	ldr	x0, [sp, #0xe8]
000000000017811c	mov	x1, #0x0
0000000000178120	mov	w2, #0x1
0000000000178124	bl	__Z34GetNodesTextWithSuperSubFormattingPK7CDXNodePNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEEb
0000000000178128	add	x8, sp, #0x470
000000000017812c	add	x0, sp, #0x698
0000000000178130	bl	__ZN12_GLOBAL__N_126ReplaceLineEndingsWithTabsERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000178134	add	x8, sp, #0x190
0000000000178138	add	x20, x8, #0x68
000000000017813c	ldrsb	w8, [sp, #0x20f]
0000000000178140	tbz	w8, #0x1f, 0x17814c
0000000000178144	ldr	x0, [sp, #0x1f8]
0000000000178148	bl	0x889280 ; symbol stub for: __ZdlPv
000000000017814c	ldr	q0, [sp, #0x470]
0000000000178150	str	q0, [x20]
0000000000178154	ldr	x8, [sp, #0x480]
0000000000178158	str	x8, [x20, #0x10]
000000000017815c	strb	wzr, [sp, #0x487]
0000000000178160	strb	wzr, [sp, #0x470]
0000000000178164	ldrsb	w8, [sp, #0x6af]
0000000000178168	tbz	w8, #0x1f, 0x178174
000000000017816c	ldr	x0, [sp, #0x698]
0000000000178170	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000178174	ldr	x8, [sp, #0xe8]
0000000000178178	ldr	w8, [x8, #0x168]
000000000017817c	sub	w8, w8, #0x5
0000000000178180	cmp	w8, #0x7
0000000000178184	b.hi	0x17820c
0000000000178188	adrp	x1, 1949 ; 0x915000
000000000017818c	add	x1, x1, #0xede ; literal pool for: "DNA"
0000000000178190	adrp	x9, 2021 ; 0x95d000
0000000000178194	add	x9, x9, #0x550
0000000000178198	adr	x10, #16
000000000017819c	ldrb	w11, [x9, x8]
00000000001781a0	add	x10, x10, x11, lsl #2
00000000001781a4	br	x10
00000000001781a8	ldrsb	w8, [sp, #0x20f]
00000000001781ac	tbnz	w8, #0x1f, 0x1781d0
00000000001781b0	cbnz	w8, 0x1781dc
00000000001781b4	b	0x1781f8
00000000001781b8	adrp	x1, 1955 ; 0x91b000
00000000001781bc	add	x1, x1, #0x7fc ; literal pool for: "LGRP"
00000000001781c0	b	0x178200
00000000001781c4	adrp	x1, 1952 ; 0x918000
00000000001781c8	add	x1, x1, #0xdc1 ; literal pool for: "RNA"
00000000001781cc	b	0x178200
00000000001781d0	ldr	x8, [sp, #0x200]
00000000001781d4	cbz	x8, 0x1781f8
00000000001781d8	ldr	x20, [sp, #0x1f8]
00000000001781dc	ldrb	w8, [x20]
00000000001781e0	sub	w8, w8, #0x61
00000000001781e4	cmp	w8, #0x1a
00000000001781e8	b.hs	0x1781f8
00000000001781ec	adrp	x1, 1955 ; 0x91b000
00000000001781f0	add	x1, x1, #0x7f8 ; literal pool for: "dAA"
00000000001781f4	b	0x178200
00000000001781f8	adrp	x1, 1955 ; 0x91b000
00000000001781fc	add	x1, x1, #0x7f5 ; literal pool for: "AA"
0000000000178200	add	x8, sp, #0x190
0000000000178204	add	x0, x8, #0x170
0000000000178208	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
000000000017820c	ldr	x20, [sp, #0xe8]
0000000000178210	ldrb	w8, [x20, #0xf0]
0000000000178214	tst	w8, #0x3
0000000000178218	b.eq	0x178540
000000000017821c	str	xzr, [sp, #0x478]
0000000000178220	str	xzr, [sp, #0x470]
0000000000178224	str	xzr, [sp, #0x480]
0000000000178228	str	xzr, [sp, #0x6a0]
000000000017822c	str	xzr, [sp, #0x698]
0000000000178230	str	xzr, [sp, #0x6a8]
0000000000178234	ldr	x0, [sp, #0x70]
0000000000178238	mov	w1, #0x8004
000000000017823c	bl	__ZNK9CDXObject16ContainedObjectsE10CDXDatumID
0000000000178240	mov	x21, x0
0000000000178244	mov	x20, x1
0000000000178248	cmp	x0, x1
000000000017824c	b.eq	0x178514
0000000000178250	add	x8, sp, #0x190
0000000000178254	add	x22, x8, #0x170
0000000000178258	add	x8, sp, #0x698
000000000017825c	add	x23, x8, #0x10
0000000000178260	add	x8, sp, #0x470
0000000000178264	adrp	x24, 2141 ; 0x9d5000
0000000000178268	add	x24, x24, #0x3e0
000000000017826c	add	x25, x8, #0x10
0000000000178270	adrp	x26, 2118 ; 0x9be000
0000000000178274	add	x26, x26, #0xc00
0000000000178278	ldr	x0, [x21, #0x28]
000000000017827c	cbz	x0, 0x1784dc
0000000000178280	mov	x1, x24
0000000000178284	mov	x2, x26
0000000000178288	mov	x3, #0x0
000000000017828c	bl	0x889340 ; symbol stub for: ___dynamic_cast
0000000000178290	cbz	x0, 0x1784dc
0000000000178294	mov	x27, x0
0000000000178298	ldr	w8, [x0, #0x13c]
000000000017829c	cmp	w8, #0xc
00000000001782a0	b.ne	0x1784dc
00000000001782a4	ldr	w8, [x27, #0x168]
00000000001782a8	cmp	w8, #0x3
00000000001782ac	b.eq	0x1784dc
00000000001782b0	ldp	x8, x9, [x27, #0x1e8]
00000000001782b4	cmp	x8, x9
00000000001782b8	b.eq	0x1784dc
00000000001782bc	ldrb	w8, [x27, #0xf0]
00000000001782c0	tst	w8, #0x3
00000000001782c4	b.eq	0x1784dc
00000000001782c8	str	xzr, [sp, #0x348]
00000000001782cc	ldr	x8, [x27, #0x1d0]
00000000001782d0	ldr	x0, [x8]
00000000001782d4	add	x1, sp, #0x348
00000000001782d8	mov	x2, #0x0
00000000001782dc	bl	__Z19GetIDOfExternalBondPK7CDXBondPS1_PK7CDXNode
00000000001782e0	ldr	x8, [sp, #0x348]
00000000001782e4	cbz	x8, 0x178420
00000000001782e8	ldrsb	w10, [sp, #0x317]
00000000001782ec	tbnz	w10, #0x1f, 0x178300
00000000001782f0	mov	x9, x22
00000000001782f4	cmp	w10, #0x4
00000000001782f8	b.eq	0x178310
00000000001782fc	b	0x178324
0000000000178300	ldr	x9, [sp, #0x308]
0000000000178304	cmp	x9, #0x4
0000000000178308	b.ne	0x178324
000000000017830c	ldr	x9, [sp, #0x300]
0000000000178310	ldr	w9, [x9]
0000000000178314	mov	w10, #0x474c
0000000000178318	movk	w10, #0x5052, lsl #16
000000000017831c	cmp	w9, w10
0000000000178320	b.eq	0x178420
0000000000178324	str	x8, [sp, #0x110]
0000000000178328	add	x0, sp, #0x110
000000000017832c	bl	__ZNK14CDXBondChecker11IsCrossLinkEv
0000000000178330	tbnz	w0, #0x0, 0x1784dc
0000000000178334	ldr	x8, [sp, #0x348]
0000000000178338	ldr	x9, [x8, #0x160]
000000000017833c	ldr	w9, [x9, #0x168]
0000000000178340	cmp	w9, #0x9
0000000000178344	b.eq	0x178358
0000000000178348	ldr	x8, [x8, #0x168]
000000000017834c	ldr	w8, [x8, #0x168]
0000000000178350	cmp	w8, #0x9
0000000000178354	b.ne	0x178420
0000000000178358	add	x0, sp, #0x110
000000000017835c	bl	__ZNK14CDXBondChecker12IsHorizontalEv
0000000000178360	tbnz	w0, #0x0, 0x178420
0000000000178364	ldr	x28, [x27, #0x1e8]
0000000000178368	ldr	x8, [sp, #0x6a0]
000000000017836c	ldr	x9, [sp, #0x6a8]
0000000000178370	cmp	x8, x9
0000000000178374	b.eq	0x178388
0000000000178378	ldr	x9, [x28]
000000000017837c	str	x9, [x8], #0x8
0000000000178380	str	x8, [sp, #0x6a0]
0000000000178384	b	0x178420
0000000000178388	ldr	x9, [sp, #0x698]
000000000017838c	sub	x8, x8, x9
0000000000178390	asr	x19, x8, #3
0000000000178394	add	x9, x19, #0x1
0000000000178398	lsr	x10, x9, #61
000000000017839c	cbnz	x10, 0x17adc4
00000000001783a0	asr	x10, x8, #2
00000000001783a4	cmp	x10, x9
00000000001783a8	csel	x9, x10, x9, hi
00000000001783ac	mov	x10, #0x7ffffffffffffff8
00000000001783b0	cmp	x8, x10
00000000001783b4	mov	x8, #0x1fffffffffffffff
00000000001783b8	csel	x1, x9, x8, lo
00000000001783bc	cbz	x1, 0x1783cc
00000000001783c0	mov	x0, x23
00000000001783c4	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIPK7CDXNodeEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS8_m
00000000001783c8	b	0x1783d0
00000000001783cc	mov	x0, #0x0
00000000001783d0	add	x9, x0, x19, lsl #3
00000000001783d4	ldr	x8, [x28]
00000000001783d8	mov	x10, x9
00000000001783dc	str	x8, [x10], #0x8
00000000001783e0	ldr	x8, [sp, #0x6a0]
00000000001783e4	ldr	x11, [sp, #0x698]
00000000001783e8	cmp	x8, x11
; ... (truncated 2932 instructions)
```

### `MDLConnTab::DoV3000SGroups() const`

- **符号原名**：`__ZNK10MDLConnTab14DoV3000SGroupsEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：1902 行

```asm
0000000000183aec	stp	x28, x27, [sp, #-0x60]!
0000000000183af0	stp	x26, x25, [sp, #0x10]
0000000000183af4	stp	x24, x23, [sp, #0x20]
0000000000183af8	stp	x22, x21, [sp, #0x30]
0000000000183afc	stp	x20, x19, [sp, #0x40]
0000000000183b00	stp	x29, x30, [sp, #0x50]
0000000000183b04	add	x29, sp, #0x50
0000000000183b08	sub	sp, sp, #0x300
0000000000183b0c	stp	xzr, xzr, [x8]
0000000000183b10	str	x8, [sp, #0x18]
0000000000183b14	str	xzr, [x8, #0x10]
0000000000183b18	ldp	x8, x9, [x0, #0x110]
0000000000183b1c	str	x0, [sp, #0x48]
0000000000183b20	cmp	x8, x9
0000000000183b24	b.eq	0x18549c
0000000000183b28	sub	x8, x29, #0x70
0000000000183b2c	bl	__Z10GetTextEOLv
0000000000183b30	adrp	x2, 1944 ; 0x91b000
0000000000183b34	add	x2, x2, #0xdc3 ; literal pool for: "M  V30 BEGIN SGROUP"
0000000000183b38	sub	x0, x29, #0x70
0000000000183b3c	mov	x1, #0x0
0000000000183b40	bl	0x888d28 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6insertEmPKc
0000000000183b44	ldr	q0, [x0]
0000000000183b48	ldr	x8, [x0, #0x10]
0000000000183b4c	str	x8, [sp, #0x70]
0000000000183b50	str	q0, [sp, #0x60]
0000000000183b54	stp	xzr, xzr, [x0, #0x8]
0000000000183b58	str	xzr, [x0]
0000000000183b5c	ldrb	w8, [sp, #0x77]
0000000000183b60	sxtb	w9, w8
0000000000183b64	ldp	x10, x11, [sp, #0x60]
0000000000183b68	cmp	w9, #0x0
0000000000183b6c	add	x9, sp, #0x60
0000000000183b70	csel	x1, x10, x9, lt
0000000000183b74	csel	x2, x11, x8, lt
0000000000183b78	ldr	x0, [sp, #0x18]
0000000000183b7c	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
0000000000183b80	ldrsb	w8, [sp, #0x77]
0000000000183b84	tbz	w8, #0x1f, 0x183b90
0000000000183b88	ldr	x0, [sp, #0x60]
0000000000183b8c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000183b90	ldursb	w8, [x29, #-0x59]
0000000000183b94	tbz	w8, #0x1f, 0x183ba0
0000000000183b98	ldur	x0, [x29, #-0x70]
0000000000183b9c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000183ba0	ldr	x9, [sp, #0x48]
0000000000183ba4	ldp	x24, x8, [x9, #0x110]
0000000000183ba8	cmp	x8, x24
0000000000183bac	b.eq	0x185424
0000000000183bb0	mov	x26, #0x0
0000000000183bb4	add	x27, sp, #0x60
0000000000183bb8	add	x21, x27, #0x8
0000000000183bbc	sub	x8, x29, #0xa0
0000000000183bc0	add	x8, x8, #0x8
0000000000183bc4	str	x8, [sp, #0x10]
0000000000183bc8	sub	x8, x29, #0x70
0000000000183bcc	adrp	x9, 2133 ; 0x9d8000
0000000000183bd0	add	x9, x9, #0x6c8
0000000000183bd4	add	x8, x8, #0x10
0000000000183bd8	str	x8, [sp, #0x38]
0000000000183bdc	ldr	x22, [x9]
0000000000183be0	ldr	x10, [x9, #0x18]
0000000000183be4	add	x8, x27, #0x70
0000000000183be8	stp	x8, x10, [sp, #0x50]
0000000000183bec	mov	w20, #0x1b8
0000000000183bf0	adrp	x8, 2133 ; 0x9d8000
0000000000183bf4	add	x8, x8, #0x750
0000000000183bf8	add	x8, x8, #0x10
0000000000183bfc	str	x8, [sp, #0x8]
0000000000183c00	madd	x28, x26, x20, x24
0000000000183c04	stp	xzr, xzr, [x29, #-0x68]
0000000000183c08	stur	xzr, [x29, #-0x70]
0000000000183c0c	mov	x19, x26
0000000000183c10	mov	x26, x28
0000000000183c14	ldr	x1, [x26, #0x20]!
0000000000183c18	str	x28, [sp, #0x28]
0000000000183c1c	ldr	x2, [x28, #0x28]!
0000000000183c20	sub	x8, x2, x1
0000000000183c24	asr	x3, x8, #2
0000000000183c28	sub	x0, x29, #0x70
0000000000183c2c	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE16__init_with_sizeB8ue170006IPiS5_EEvT_T0_m
0000000000183c30	madd	x25, x19, x20, x24
0000000000183c34	stp	xzr, xzr, [x29, #-0x80]
0000000000183c38	stur	xzr, [x29, #-0x88]
0000000000183c3c	ldr	x1, [x25, #0x38]!
0000000000183c40	mov	w23, #0x1b8
0000000000183c44	mov	x20, x25
0000000000183c48	ldr	x2, [x20, #0x8]!
0000000000183c4c	sub	x8, x2, x1
0000000000183c50	asr	x3, x8, #2
0000000000183c54	sub	x0, x29, #0x88
0000000000183c58	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE16__init_with_sizeB8ue170006IPiS5_EEvT_T0_m
0000000000183c5c	str	x19, [sp, #0x20]
0000000000183c60	str	x24, [sp, #0x40]
0000000000183c64	madd	x9, x19, x23, x24
0000000000183c68	ldr	w8, [x9, #0x8]!
0000000000183c6c	str	x9, [sp, #0x30]
0000000000183c70	cmp	w8, #0xc
0000000000183c74	adrp	x24, 1938 ; 0x915000
0000000000183c78	add	x24, x24, #0x6c1 ; literal pool for: " "
0000000000183c7c	b.ne	0x183f70
0000000000183c80	stp	xzr, xzr, [x21]
0000000000183c84	str	x21, [sp, #0x60]
0000000000183c88	ldr	x8, [sp, #0x10]
0000000000183c8c	stp	xzr, xzr, [x8]
0000000000183c90	stur	x8, [x29, #-0xa0]
0000000000183c94	ldr	x9, [x28]
0000000000183c98	ldr	x8, [x26]
0000000000183c9c	cmp	x9, x8
0000000000183ca0	b.eq	0x183cd8
0000000000183ca4	mov	x23, #0x0
0000000000183ca8	mov	x19, #0x0
0000000000183cac	add	x1, x8, x23
0000000000183cb0	add	x0, sp, #0x60
0000000000183cb4	mov	x2, x1
0000000000183cb8	bl	__ZNSt3__16__treeIiNS_4lessIiEENS_9allocatorIiEEE25__emplace_unique_key_argsIiJRKiEEENS_4pairINS_15__tree_iteratorIiPNS_11__tree_nodeIiPvEElEEbEERKT_DpOT0_
0000000000183cbc	add	x19, x19, #0x1
0000000000183cc0	ldr	x9, [x28]
0000000000183cc4	ldr	x8, [x26]
0000000000183cc8	sub	x9, x9, x8
0000000000183ccc	add	x23, x23, #0x4
0000000000183cd0	cmp	x19, x9, asr #2
0000000000183cd4	b.lo	0x183cac
0000000000183cd8	ldr	x9, [x20]
0000000000183cdc	ldr	x8, [x25]
0000000000183ce0	cmp	x9, x8
0000000000183ce4	b.eq	0x183f58
0000000000183ce8	mov	x26, #0x0
0000000000183cec	add	x1, x8, x26, lsl #2
0000000000183cf0	sub	x0, x29, #0xa0
0000000000183cf4	mov	x2, x1
0000000000183cf8	bl	__ZNSt3__16__treeIiNS_4lessIiEENS_9allocatorIiEEE25__emplace_unique_key_argsIiJRKiEEENS_4pairINS_15__tree_iteratorIiPNS_11__tree_nodeIiPvEElEEbEERKT_DpOT0_
0000000000183cfc	ldr	x8, [x25]
0000000000183d00	ldrsw	x8, [x8, x26, lsl #2]
0000000000183d04	sub	x28, x8, #0x1
0000000000183d08	ldr	x8, [sp, #0x48]
0000000000183d0c	ldr	x8, [x8, #0xb0]
0000000000183d10	mov	w9, #0x50
0000000000183d14	madd	x8, x28, x9, x8
0000000000183d18	ldr	w8, [x8, #0x4]
0000000000183d1c	stur	w8, [x29, #-0xc0]
0000000000183d20	ldr	x12, [sp, #0x68]
0000000000183d24	cbz	x12, 0x183d6c
0000000000183d28	mov	x13, x21
0000000000183d2c	mov	x9, x12
0000000000183d30	mov	x10, x13
0000000000183d34	ldr	w11, [x12, #0x1c]
0000000000183d38	add	x12, x12, #0x8
0000000000183d3c	cmp	w11, w8
0000000000183d40	csel	x12, x12, x9, lt
0000000000183d44	csel	x13, x13, x9, lt
0000000000183d48	ldr	x12, [x12]
0000000000183d4c	cbnz	x12, 0x183d2c
0000000000183d50	cmp	x13, x21
0000000000183d54	b.eq	0x183d6c
0000000000183d58	cmp	w11, w8
0000000000183d5c	csel	x9, x10, x9, lt
0000000000183d60	ldr	w9, [x9, #0x1c]
0000000000183d64	cmp	w8, w9
0000000000183d68	b.ge	0x183e24
0000000000183d6c	add	x0, sp, #0x60
0000000000183d70	sub	x1, x29, #0xc0
0000000000183d74	sub	x2, x29, #0xc0
0000000000183d78	bl	__ZNSt3__16__treeIiNS_4lessIiEENS_9allocatorIiEEE25__emplace_unique_key_argsIiJRKiEEENS_4pairINS_15__tree_iteratorIiPNS_11__tree_nodeIiPvEElEEbEERKT_DpOT0_
0000000000183d7c	ldp	x9, x8, [x29, #-0x68]
0000000000183d80	cmp	x9, x8
0000000000183d84	b.hs	0x183d98
0000000000183d88	ldur	w8, [x29, #-0xc0]
0000000000183d8c	str	w8, [x9], #0x4
0000000000183d90	stur	x9, [x29, #-0x68]
0000000000183d94	b	0x183e24
0000000000183d98	ldur	x0, [x29, #-0x70]
0000000000183d9c	sub	x10, x9, x0
0000000000183da0	asr	x23, x10, #2
0000000000183da4	add	x10, x23, #0x1
0000000000183da8	lsr	x11, x10, #62
0000000000183dac	cbnz	x11, 0x1854bc
0000000000183db0	sub	x8, x8, x0
0000000000183db4	asr	x11, x8, #1
0000000000183db8	cmp	x11, x10
0000000000183dbc	csel	x10, x11, x10, hi
0000000000183dc0	mov	x11, #0x7ffffffffffffffc
0000000000183dc4	cmp	x8, x11
0000000000183dc8	mov	x8, #0x3fffffffffffffff
0000000000183dcc	csel	x1, x10, x8, lo
0000000000183dd0	cbz	x1, 0x183de8
0000000000183dd4	ldr	x0, [sp, #0x38]
0000000000183dd8	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIiEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
0000000000183ddc	mov	x8, x0
0000000000183de0	ldp	x0, x9, [x29, #-0x70]
0000000000183de4	b	0x183dec
0000000000183de8	mov	x8, #0x0
0000000000183dec	add	x10, x8, x23, lsl #2
0000000000183df0	ldur	w12, [x29, #-0xc0]
0000000000183df4	mov	x11, x10
0000000000183df8	str	w12, [x11], #0x4
0000000000183dfc	cmp	x9, x0
0000000000183e00	b.eq	0x183e10
0000000000183e04	ldr	w12, [x9, #-0x4]!
0000000000183e08	str	w12, [x10, #-0x4]!
0000000000183e0c	b	0x183dfc
0000000000183e10	add	x8, x8, x1, lsl #2
0000000000183e14	stp	x10, x11, [x29, #-0x70]
0000000000183e18	stur	x8, [x29, #-0x60]
0000000000183e1c	cbz	x0, 0x183e24
0000000000183e20	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000183e24	ldr	x8, [sp, #0x48]
0000000000183e28	ldr	x8, [x8, #0xb0]
0000000000183e2c	mov	w9, #0x50
0000000000183e30	madd	x8, x28, x9, x8
0000000000183e34	ldr	w8, [x8, #0x8]
0000000000183e38	stur	w8, [x29, #-0xe0]
0000000000183e3c	ldr	x12, [sp, #0x68]
0000000000183e40	cbz	x12, 0x183e88
0000000000183e44	mov	x13, x21
0000000000183e48	mov	x9, x12
0000000000183e4c	mov	x10, x13
0000000000183e50	ldr	w11, [x12, #0x1c]
0000000000183e54	add	x12, x12, #0x8
0000000000183e58	cmp	w11, w8
0000000000183e5c	csel	x12, x12, x9, lt
0000000000183e60	csel	x13, x13, x9, lt
0000000000183e64	ldr	x12, [x12]
0000000000183e68	cbnz	x12, 0x183e48
0000000000183e6c	cmp	x13, x21
0000000000183e70	b.eq	0x183e88
0000000000183e74	cmp	w11, w8
0000000000183e78	csel	x9, x10, x9, lt
0000000000183e7c	ldr	w9, [x9, #0x1c]
0000000000183e80	cmp	w8, w9
0000000000183e84	b.ge	0x183f40
0000000000183e88	add	x0, sp, #0x60
0000000000183e8c	sub	x1, x29, #0xe0
0000000000183e90	sub	x2, x29, #0xe0
0000000000183e94	bl	__ZNSt3__16__treeIiNS_4lessIiEENS_9allocatorIiEEE25__emplace_unique_key_argsIiJRKiEEENS_4pairINS_15__tree_iteratorIiPNS_11__tree_nodeIiPvEElEEbEERKT_DpOT0_
0000000000183e98	ldp	x9, x8, [x29, #-0x68]
0000000000183e9c	cmp	x9, x8
0000000000183ea0	b.hs	0x183eb4
0000000000183ea4	ldur	w8, [x29, #-0xe0]
0000000000183ea8	str	w8, [x9], #0x4
0000000000183eac	stur	x9, [x29, #-0x68]
0000000000183eb0	b	0x183f40
0000000000183eb4	ldur	x0, [x29, #-0x70]
0000000000183eb8	sub	x10, x9, x0
0000000000183ebc	asr	x23, x10, #2
0000000000183ec0	add	x10, x23, #0x1
0000000000183ec4	lsr	x11, x10, #62
0000000000183ec8	cbnz	x11, 0x1854c8
0000000000183ecc	sub	x8, x8, x0
0000000000183ed0	asr	x11, x8, #1
; ... (truncated 1652 instructions)
```

### `MDLConnTab::ReadBracket(CDXObject const*, CDXBracketedGroup const*, std::__1::map<int, int, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, int>>>&, MDLConnTabSGroup*, CDXObjectsRange const&, std::__1::vector<int, std::__1::allocator<int>>&, bool)`

- **符号原名**：`__ZN10MDLConnTab11ReadBracketEPK9CDXObjectPK17CDXBracketedGroupRNSt3__13mapIiiNS6_4lessIiEENS6_9allocatorINS6_4pairIKiiEEEEEEP16MDLConnTabSGroupRK15CDXObjectsRangeRNS6_6vectorIiNSA_IiEEEEb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：1214 行

```asm
00000000001721c4	stp	d9, d8, [sp, #-0x70]!
00000000001721c8	stp	x28, x27, [sp, #0x10]
00000000001721cc	stp	x26, x25, [sp, #0x20]
00000000001721d0	stp	x24, x23, [sp, #0x30]
00000000001721d4	stp	x22, x21, [sp, #0x40]
00000000001721d8	stp	x20, x19, [sp, #0x50]
00000000001721dc	stp	x29, x30, [sp, #0x60]
00000000001721e0	add	x29, sp, #0x60
00000000001721e4	sub	sp, sp, #0x500
00000000001721e8	str	x5, [sp, #0x50]
00000000001721ec	cbz	x2, 0x173374
00000000001721f0	mov	x23, x2
00000000001721f4	ldr	w8, [x2, #0x48]
00000000001721f8	mov	w9, #0x11
00000000001721fc	cmp	w8, #0x0
0000000000172200	csel	w26, w9, w8, eq
0000000000172204	subs	w21, w26, #0x3
0000000000172208	b.lt	0x173374
000000000017220c	mov	x19, x7
0000000000172210	mov	x28, x6
0000000000172214	mov	x27, x4
0000000000172218	mov	x22, x3
000000000017221c	mov	x20, x1
0000000000172220	mov	x24, x0
0000000000172224	ldp	x9, x8, [x0, #0x110]
0000000000172228	sub	x8, x8, x9
000000000017222c	lsr	x8, x8, #3
0000000000172230	mov	w9, #0xb587
0000000000172234	movk	w9, #0x586f, lsl #16
0000000000172238	mov	w10, #0x1
000000000017223c	str	w10, [sp, #0x2c]
0000000000172240	madd	w25, w8, w9, w10
0000000000172244	adrp	x1, 1961 ; 0x91b000
0000000000172248	add	x1, x1, #0x7f1 ; literal pool for: "SUP"
000000000017224c	add	x0, sp, #0x80
0000000000172250	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000172254	add	x0, sp, #0x338
0000000000172258	add	x2, sp, #0x80
000000000017225c	mov	x1, x25
0000000000172260	bl	__ZN16MDLConnTabSGroupC1EiRKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000172264	ldrsb	w8, [sp, #0x97]
0000000000172268	tbz	w8, #0x1f, 0x172274
000000000017226c	ldr	x0, [sp, #0x80]
0000000000172270	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000172274	str	x27, [sp, #0x60]
0000000000172278	str	x20, [sp, #0x48]
000000000017227c	add	x20, sp, #0x238
0000000000172280	cmp	w21, #0xf
0000000000172284	b.hi	0x172330
0000000000172288	adrp	x8, 2027 ; 0x95d000
000000000017228c	add	x8, x8, #0x540
0000000000172290	adr	x9, #16
0000000000172294	ldrb	w10, [x8, x21]
0000000000172298	add	x9, x9, x10, lsl #2
000000000017229c	br	x9
00000000001722a0	mov	w8, #0x2
00000000001722a4	b	0x17232c
00000000001722a8	mov	w8, #0xe
00000000001722ac	b	0x17232c
00000000001722b0	mov	w8, #0xa
00000000001722b4	b	0x17232c
00000000001722b8	adrp	x8, 2027 ; 0x95d000
00000000001722bc	ldr	d0, [x8, #0x530]
00000000001722c0	b	0x172318
00000000001722c4	mov	w8, #0xb
00000000001722c8	b	0x17232c
00000000001722cc	mov	w8, #0x7
00000000001722d0	b	0x17232c
00000000001722d4	mov	w8, #0x4
00000000001722d8	b	0x17232c
00000000001722dc	mov	w8, #0xd
00000000001722e0	b	0x17232c
00000000001722e4	mov	w8, #0x5
00000000001722e8	b	0x17232c
00000000001722ec	mov	w8, #0x6
00000000001722f0	b	0x17232c
00000000001722f4	mov	w8, #0x3
00000000001722f8	b	0x17232c
00000000001722fc	adrp	x8, 2027 ; 0x95d000
0000000000172300	ldr	d0, [x8, #0x520]
0000000000172304	b	0x172318
0000000000172308	mov	w8, #0x1
000000000017230c	b	0x17232c
0000000000172310	adrp	x8, 2027 ; 0x95d000
0000000000172314	ldr	d0, [x8, #0x528]
0000000000172318	str	d0, [x20, #0x108]
000000000017231c	b	0x172330
0000000000172320	mov	w8, #0x9
0000000000172324	b	0x17232c
0000000000172328	mov	w8, #0x8
000000000017232c	str	w8, [sp, #0x340]
0000000000172330	str	w26, [sp, #0x3c]
0000000000172334	str	x23, [sp, #0x40]
0000000000172338	ldrsw	x8, [x23, #0x4c]
000000000017233c	cmp	w8, #0x2
0000000000172340	b.hi	0x172354
0000000000172344	adrp	x9, 2027 ; 0x95d000
0000000000172348	add	x9, x9, #0x5f0
000000000017234c	ldr	w8, [x9, x8, lsl #2]
0000000000172350	str	w8, [sp, #0x34c]
0000000000172354	add	x8, x24, #0x110
0000000000172358	str	x8, [sp, #0x30]
000000000017235c	str	x24, [sp, #0x58]
0000000000172360	add	x26, x24, #0x158
0000000000172364	mov	w8, #0x1
0000000000172368	mov	x21, x8
000000000017236c	tst	w8, #0x1
0000000000172370	csel	x25, x26, x22, ne
0000000000172374	mov	x23, x25
0000000000172378	ldr	x27, [x23], #0x8
000000000017237c	cmp	x27, x23
0000000000172380	b.eq	0x172408
0000000000172384	ldr	w9, [x27, #0x20]
0000000000172388	ldr	x8, [x27, #0x8]
000000000017238c	cbz	w9, 0x1723bc
0000000000172390	cbz	x8, 0x1723a4
0000000000172394	mov	x24, x8
0000000000172398	ldr	x8, [x8]
000000000017239c	cbnz	x8, 0x172394
00000000001723a0	b	0x1723fc
00000000001723a4	ldr	x24, [x27, #0x10]
00000000001723a8	ldr	x8, [x24]
00000000001723ac	cmp	x8, x27
00000000001723b0	mov	x27, x24
00000000001723b4	b.ne	0x1723a4
00000000001723b8	b	0x1723fc
00000000001723bc	mov	x9, x27
00000000001723c0	cbz	x8, 0x1723d4
00000000001723c4	mov	x24, x8
00000000001723c8	ldr	x8, [x8]
00000000001723cc	cbnz	x8, 0x1723c4
00000000001723d0	b	0x1723e8
00000000001723d4	ldr	x24, [x9, #0x10]
00000000001723d8	ldr	x8, [x24]
00000000001723dc	cmp	x8, x9
00000000001723e0	mov	x9, x24
00000000001723e4	b.ne	0x1723d4
00000000001723e8	mov	x0, x25
00000000001723ec	mov	x1, x27
00000000001723f0	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE21__remove_node_pointerEPNS_11__tree_nodeIS2_PvEE
00000000001723f4	mov	x0, x27
00000000001723f8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001723fc	mov	x27, x24
0000000000172400	cmp	x24, x23
0000000000172404	b.ne	0x172384
0000000000172408	mov	w8, #0x0
000000000017240c	tbnz	w21, #0x0, 0x172368
0000000000172410	mov	w8, #-0x1
0000000000172414	str	w8, [sp, #0x268]
0000000000172418	add	x8, sp, #0x250
000000000017241c	add	x9, x8, #0x60
0000000000172420	stp	xzr, xzr, [x20, #0x80]
0000000000172424	stp	x9, xzr, [x20, #0x70]
0000000000172428	movi.2d	v0, #0000000000000000
000000000017242c	stur	q0, [x20, #0x38]
0000000000172430	stur	q0, [x20, #0x48]
0000000000172434	stur	q0, [x20, #0x58]
0000000000172438	str	xzr, [x20, #0x68]
000000000017243c	str	x9, [sp, #0x70]
0000000000172440	stur	xzr, [x20, #0x8d]
0000000000172444	adrp	x9, 2128 ; 0x9c2000
0000000000172448	add	x9, x9, #0x350
000000000017244c	ldr	x10, [sp, #0x48]
0000000000172450	stp	x10, x26, [x20, #0x20]
0000000000172454	str	x9, [x20, #0x18]
0000000000172458	ldr	x9, [sp, #0x58]
000000000017245c	stp	x9, x22, [x20, #0x98]
0000000000172460	add	x21, sp, #0x338
0000000000172464	ldr	x9, [sp, #0x60]
0000000000172468	stp	x21, x9, [x20, #0xa8]
000000000017246c	add	x9, x8, #0xa8
0000000000172470	stp	x9, xzr, [x20, #0xb8]
0000000000172474	add	x9, x8, #0xc0
0000000000172478	stp	xzr, xzr, [x20, #0xd8]
000000000017247c	stp	xzr, x9, [x20, #0xc8]
0000000000172480	add	x8, x8, #0xd8
0000000000172484	stp	xzr, xzr, [x20, #0xf0]
0000000000172488	str	x8, [x20, #0xe8]
000000000017248c	add	x0, sp, #0x250
0000000000172490	ldr	x23, [sp, #0x40]
0000000000172494	mov	x1, x23
0000000000172498	bl	__ZN18CDXBracketExpander8PerceiveEPK17CDXBracketedGroup
000000000017249c	add	x2, x21, #0x20
00000000001724a0	add	x0, sp, #0x250
00000000001724a4	mov	x1, x23
00000000001724a8	str	x2, [sp, #0x68]
00000000001724ac	bl	__ZNK18CDXBracketExpander17GetContainedAtomsEPK17CDXBracketedGroupRNSt3__16vectorIiNS3_9allocatorIiEEEE
00000000001724b0	ldp	x0, x1, [x20, #0x120]
00000000001724b4	cmp	x0, x1
00000000001724b8	b.eq	0x173364
00000000001724bc	cbz	w19, 0x1724d4
00000000001724c0	sub	x8, x1, x0
00000000001724c4	ldp	x10, x9, [x23, #0x30]
00000000001724c8	sub	x9, x9, x10
00000000001724cc	cmp	x8, x9
00000000001724d0	b.lo	0x173364
00000000001724d4	add	x2, sp, #0x80
00000000001724d8	bl	0x8890e8 ; symbol stub for: __ZNSt3__16__sortIRNS_6__lessIiiEEPiEEvT0_S5_T_
00000000001724dc	str	x28, [sp, #0x20]
00000000001724e0	ldrb	w8, [sp, #0x2cc]
00000000001724e4	cbz	w8, 0x1724f0
00000000001724e8	mov	w8, #0x1
00000000001724ec	str	w8, [sp, #0x4a0]
00000000001724f0	ldp	x8, x9, [x20, #0x40]
00000000001724f4	sub	x9, x9, x8
00000000001724f8	cmp	x9, #0x10
00000000001724fc	b.lo	0x172818
0000000000172500	mov	x23, #0x0
0000000000172504	add	x9, sp, #0x338
0000000000172508	add	x10, x9, #0x90
000000000017250c	str	x10, [sp, #0x18]
0000000000172510	add	x19, x9, #0xa0
0000000000172514	mov	x27, #0x3ef0000000000000
0000000000172518	mov	x28, #-0x4110000000000000
000000000017251c	mov	x24, #0x1fffffffffffffff
0000000000172520	lsl	x9, x23, #4
0000000000172524	ldr	w8, [x8, x9]
0000000000172528	scvtf	d0, w8
000000000017252c	fmov	d1, x27
0000000000172530	fmul	d8, d0, d1
0000000000172534	ldp	x10, x8, [x20, #0x198]
0000000000172538	cmp	x10, x8
000000000017253c	b.hs	0x172550
0000000000172540	str	d8, [x10], #0x8
0000000000172544	str	x10, [x20, #0x198]
0000000000172548	mov	x9, x10
000000000017254c	b	0x1725d8
0000000000172550	ldr	x0, [x20, #0x190]
0000000000172554	sub	x9, x10, x0
0000000000172558	asr	x21, x9, #3
000000000017255c	add	x9, x21, #0x1
0000000000172560	lsr	x11, x9, #61
0000000000172564	cbnz	x11, 0x1733bc
0000000000172568	sub	x8, x8, x0
000000000017256c	asr	x11, x8, #2
0000000000172570	cmp	x11, x9
0000000000172574	csel	x9, x11, x9, hi
0000000000172578	mov	x11, #0x7ffffffffffffff8
000000000017257c	cmp	x8, x11
0000000000172580	csel	x1, x9, x24, lo
0000000000172584	cbz	x1, 0x17259c
0000000000172588	mov	x0, x19
000000000017258c	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIdEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
0000000000172590	mov	x8, x0
0000000000172594	ldp	x0, x10, [x20, #0x190]
0000000000172598	b	0x1725a0
000000000017259c	mov	x8, #0x0
00000000001725a0	add	x11, x8, x21, lsl #3
00000000001725a4	mov	x9, x11
00000000001725a8	str	d8, [x9], #0x8
; ... (truncated 964 instructions)
```

### `MDLConnTab::DoV3000Atom(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&, MDLConnTabAtom const&) const`

- **符号原名**：`__ZNK10MDLConnTab11DoV3000AtomERNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERK14MDLConnTabAtom`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：1010 行

```asm
0000000000186948	sub	sp, sp, #0x1e0
000000000018694c	stp	x28, x27, [sp, #0x180]
0000000000186950	stp	x26, x25, [sp, #0x190]
0000000000186954	stp	x24, x23, [sp, #0x1a0]
0000000000186958	stp	x22, x21, [sp, #0x1b0]
000000000018695c	stp	x20, x19, [sp, #0x1c0]
0000000000186960	stp	x29, x30, [sp, #0x1d0]
0000000000186964	add	x29, sp, #0x1d0
0000000000186968	mov	x21, x2
000000000018696c	mov	x20, x1
0000000000186970	mov	x19, x8
0000000000186974	stp	xzr, xzr, [x8]
0000000000186978	str	xzr, [x8, #0x10]
000000000018697c	add	x0, sp, #0x60
0000000000186980	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006Ev
0000000000186984	ldr	w1, [x21]
0000000000186988	add	x0, sp, #0x60
000000000018698c	bl	0x888f80 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEi
0000000000186990	adrp	x1, 1935 ; 0x915000
0000000000186994	add	x1, x1, #0x6c1 ; literal pool for: " "
0000000000186998	mov	w2, #0x1
000000000018699c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001869a0	ldr	x8, [x21, #0x70]
00000000001869a4	cbz	x8, 0x186a9c
00000000001869a8	ldp	x9, x8, [x8]
00000000001869ac	cmp	x9, x8
00000000001869b0	b.eq	0x186a9c
00000000001869b4	ldrb	w8, [x21, #0x6d]
00000000001869b8	cbz	w8, 0x1869d0
00000000001869bc	adrp	x1, 1938 ; 0x918000
00000000001869c0	add	x1, x1, #0xeec ; literal pool for: "NOT "
00000000001869c4	add	x0, sp, #0x60
00000000001869c8	mov	w2, #0x4
00000000001869cc	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001869d0	adrp	x1, 1937 ; 0x917000
00000000001869d4	add	x1, x1, #0x84f ; literal pool for: "["
00000000001869d8	add	x0, sp, #0x60
00000000001869dc	mov	w2, #0x1
00000000001869e0	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001869e4	ldr	x8, [x21, #0x70]
00000000001869e8	ldp	x23, x24, [x8]
00000000001869ec	cmp	x23, x24
00000000001869f0	b.eq	0x186a84
00000000001869f4	mov	w26, #0x0
00000000001869f8	sub	x25, x29, #0x68
00000000001869fc	adrp	x22, 1937 ; 0x917000
0000000000186a00	add	x22, x22, #0x859 ; literal pool for: ","
0000000000186a04	ldr	w0, [x23]
0000000000186a08	sub	x8, x29, #0x68
0000000000186a0c	bl	__Z23MDLAtomicNumberToSymboli
0000000000186a10	ldurb	w8, [x29, #-0x51]
0000000000186a14	sxtb	w9, w8
0000000000186a18	ldur	x10, [x29, #-0x60]
0000000000186a1c	cmp	w9, #0x0
0000000000186a20	csel	x11, x10, x8, lt
0000000000186a24	cbz	x11, 0x186a6c
0000000000186a28	tbz	w26, #0x0, 0x186a48
0000000000186a2c	add	x0, sp, #0x60
0000000000186a30	mov	x1, x22
0000000000186a34	mov	w2, #0x1
0000000000186a38	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000186a3c	ldurb	w8, [x29, #-0x51]
0000000000186a40	ldur	x10, [x29, #-0x60]
0000000000186a44	mov	x9, x8
0000000000186a48	sxtb	w9, w9
0000000000186a4c	ldur	x11, [x29, #-0x68]
0000000000186a50	cmp	w9, #0x0
0000000000186a54	csel	x1, x11, x25, lt
0000000000186a58	csel	x2, x10, x8, lt
0000000000186a5c	add	x0, sp, #0x60
0000000000186a60	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000186a64	mov	w26, #0x1
0000000000186a68	ldurb	w9, [x29, #-0x51]
0000000000186a6c	tbz	w9, #0x7, 0x186a78
0000000000186a70	ldur	x0, [x29, #-0x68]
0000000000186a74	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000186a78	add	x23, x23, #0x4
0000000000186a7c	cmp	x23, x24
0000000000186a80	b.ne	0x186a04
0000000000186a84	adrp	x1, 1937 ; 0x917000
0000000000186a88	add	x1, x1, #0x857 ; literal pool for: "]"
0000000000186a8c	add	x0, sp, #0x60
0000000000186a90	mov	w2, #0x1
0000000000186a94	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000186a98	b	0x186bac
0000000000186a9c	ldr	x22, [x21, #0x78]
0000000000186aa0	cbz	x22, 0x186b24
0000000000186aa4	ldrsb	w8, [x22, #0x17]
0000000000186aa8	tbnz	w8, #0x1f, 0x186b1c
0000000000186aac	and	x8, x8, #0xff
0000000000186ab0	cbz	x8, 0x186b24
0000000000186ab4	mov	x0, x22
0000000000186ab8	mov	w1, #0x20
0000000000186abc	mov	x2, #0x0
0000000000186ac0	bl	0x888b3c ; symbol stub for: __ZNKSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE4findEcm
0000000000186ac4	cmn	x0, #0x1
0000000000186ac8	b.eq	0x186b50
0000000000186acc	adrp	x0, 1935 ; 0x915000
0000000000186ad0	add	x0, x0, #0x2e4 ; literal pool for: "\""
0000000000186ad4	sub	x8, x29, #0x68
0000000000186ad8	mov	x1, x22
0000000000186adc	bl	0x8891e4 ; symbol stub for: __ZNSt3__1plIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_12basic_stringIT_T0_T1_EEPKS6_RKS9_
0000000000186ae0	adrp	x1, 1935 ; 0x915000
0000000000186ae4	add	x1, x1, #0x2e4 ; literal pool for: "\""
0000000000186ae8	sub	x0, x29, #0x68
0000000000186aec	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
0000000000186af0	ldr	q0, [x0]
0000000000186af4	ldr	x8, [x0, #0x10]
0000000000186af8	str	x8, [sp, #0x50]
0000000000186afc	str	q0, [sp, #0x40]
0000000000186b00	stp	xzr, xzr, [x0, #0x8]
0000000000186b04	str	xzr, [x0]
0000000000186b08	ldursb	w8, [x29, #-0x51]
0000000000186b0c	tbz	w8, #0x1f, 0x186b78
0000000000186b10	ldur	x0, [x29, #-0x68]
0000000000186b14	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000186b18	b	0x186b78
0000000000186b1c	ldr	x8, [x22, #0x8]
0000000000186b20	cbnz	x8, 0x186ab4
0000000000186b24	mov	x8, x21
0000000000186b28	ldr	x9, [x8, #0x20]!
0000000000186b2c	ldrb	w10, [x8, #0x17]
0000000000186b30	sxtb	w11, w10
0000000000186b34	ldr	x12, [x8, #0x8]
0000000000186b38	cmp	w11, #0x0
0000000000186b3c	csel	x1, x9, x8, lt
0000000000186b40	csel	x2, x12, x10, lt
0000000000186b44	add	x0, sp, #0x60
0000000000186b48	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000186b4c	b	0x186bac
0000000000186b50	ldrsb	w8, [x22, #0x17]
0000000000186b54	tbnz	w8, #0x1f, 0x186b6c
0000000000186b58	ldr	q0, [x22]
0000000000186b5c	ldr	x8, [x22, #0x10]
0000000000186b60	str	x8, [sp, #0x50]
0000000000186b64	str	q0, [sp, #0x40]
0000000000186b68	b	0x186b78
0000000000186b6c	ldp	x1, x2, [x22]
0000000000186b70	add	x0, sp, #0x40
0000000000186b74	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
0000000000186b78	ldrb	w8, [sp, #0x57]
0000000000186b7c	sxtb	w9, w8
0000000000186b80	ldp	x10, x11, [sp, #0x40]
0000000000186b84	cmp	w9, #0x0
0000000000186b88	add	x9, sp, #0x40
0000000000186b8c	csel	x1, x10, x9, lt
0000000000186b90	csel	x2, x11, x8, lt
0000000000186b94	add	x0, sp, #0x60
0000000000186b98	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000186b9c	ldrsb	w8, [sp, #0x57]
0000000000186ba0	tbz	w8, #0x1f, 0x186bac
0000000000186ba4	ldr	x0, [sp, #0x40]
0000000000186ba8	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000186bac	adrp	x1, 1935 ; 0x915000
0000000000186bb0	add	x1, x1, #0x6c1 ; literal pool for: " "
0000000000186bb4	add	x0, sp, #0x60
0000000000186bb8	mov	w2, #0x1
0000000000186bbc	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000186bc0	ldr	x8, [x0]
0000000000186bc4	ldur	x8, [x8, #-0x18]
0000000000186bc8	add	x8, x0, x8
0000000000186bcc	ldr	w9, [x8, #0x8]
0000000000186bd0	mov	w10, #0x404
0000000000186bd4	orr	w9, w9, w10
0000000000186bd8	str	w9, [x8, #0x8]
0000000000186bdc	ldr	d0, [x21, #0x8]
0000000000186be0	bl	0x888f68 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEd
0000000000186be4	adrp	x1, 1935 ; 0x915000
0000000000186be8	add	x1, x1, #0x6c1 ; literal pool for: " "
0000000000186bec	mov	w2, #0x1
0000000000186bf0	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000186bf4	ldr	x8, [x0]
0000000000186bf8	ldur	x8, [x8, #-0x18]
0000000000186bfc	add	x8, x0, x8
0000000000186c00	ldr	w9, [x8, #0x8]
0000000000186c04	mov	w10, #0x404
0000000000186c08	orr	w9, w9, w10
0000000000186c0c	str	w9, [x8, #0x8]
0000000000186c10	ldr	d0, [x21, #0x10]
0000000000186c14	bl	0x888f68 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEd
0000000000186c18	adrp	x1, 1935 ; 0x915000
0000000000186c1c	add	x1, x1, #0x6c1 ; literal pool for: " "
0000000000186c20	mov	w2, #0x1
0000000000186c24	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000186c28	ldr	x8, [x0]
0000000000186c2c	ldur	x8, [x8, #-0x18]
0000000000186c30	add	x8, x0, x8
0000000000186c34	ldr	w9, [x8, #0x8]
0000000000186c38	mov	w10, #0x404
0000000000186c3c	orr	w9, w9, w10
0000000000186c40	str	w9, [x8, #0x8]
0000000000186c44	ldr	d0, [x21, #0x18]
0000000000186c48	bl	0x888f68 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEd
0000000000186c4c	adrp	x1, 1935 ; 0x915000
0000000000186c50	add	x1, x1, #0x6c1 ; literal pool for: " "
0000000000186c54	mov	w2, #0x1
0000000000186c58	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000186c5c	ldr	w1, [x21, #0x64]
0000000000186c60	bl	0x888f80 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEi
0000000000186c64	add	x8, sp, #0x60
0000000000186c68	add	x22, x8, #0x8
0000000000186c6c	sub	x8, x29, #0x68
0000000000186c70	mov	x0, x22
0000000000186c74	bl	__ZNKSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEE3strEv
0000000000186c78	ldr	w0, [x21, #0x3c]
0000000000186c7c	cbz	w0, 0x186cfc
0000000000186c80	add	x8, sp, #0x20
0000000000186c84	mov	x1, #0x0
0000000000186c88	bl	__ZN2cs8NumToStrEiPKc
0000000000186c8c	adrp	x2, 1941 ; 0x91b000
0000000000186c90	add	x2, x2, #0xc7f ; literal pool for: " CHG="
0000000000186c94	add	x0, sp, #0x20
0000000000186c98	mov	x1, #0x0
0000000000186c9c	bl	0x888d28 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6insertEmPKc
0000000000186ca0	ldr	q0, [x0]
0000000000186ca4	ldr	x8, [x0, #0x10]
0000000000186ca8	str	x8, [sp, #0x50]
0000000000186cac	str	q0, [sp, #0x40]
0000000000186cb0	stp	xzr, xzr, [x0, #0x8]
0000000000186cb4	str	xzr, [x0]
0000000000186cb8	ldrb	w8, [sp, #0x57]
0000000000186cbc	sxtb	w9, w8
0000000000186cc0	ldp	x10, x11, [sp, #0x40]
0000000000186cc4	cmp	w9, #0x0
0000000000186cc8	add	x9, sp, #0x40
0000000000186ccc	csel	x1, x10, x9, lt
0000000000186cd0	csel	x2, x11, x8, lt
0000000000186cd4	sub	x0, x29, #0x68
0000000000186cd8	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
0000000000186cdc	ldrsb	w8, [sp, #0x57]
0000000000186ce0	tbz	w8, #0x1f, 0x186cec
0000000000186ce4	ldr	x0, [sp, #0x40]
0000000000186ce8	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000186cec	ldrsb	w8, [sp, #0x37]
0000000000186cf0	tbz	w8, #0x1f, 0x186cfc
0000000000186cf4	ldr	x0, [sp, #0x20]
0000000000186cf8	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000186cfc	ldr	w0, [x21, #0x40]
0000000000186d00	cbz	w0, 0x186d80
0000000000186d04	add	x8, sp, #0x20
0000000000186d08	mov	x1, #0x0
0000000000186d0c	bl	__ZN2cs8NumToStrEiPKc
0000000000186d10	adrp	x2, 1941 ; 0x91b000
0000000000186d14	add	x2, x2, #0xc85 ; literal pool for: " RAD="
0000000000186d18	add	x0, sp, #0x20
0000000000186d1c	mov	x1, #0x0
0000000000186d20	bl	0x888d28 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6insertEmPKc
0000000000186d24	ldr	q0, [x0]
0000000000186d28	ldr	x8, [x0, #0x10]
0000000000186d2c	str	x8, [sp, #0x50]
; ... (truncated 760 instructions)
```

### `MDLConnTab::Read3DFeatures(CDXObject const*)`

- **符号原名**：`__ZN10MDLConnTab14Read3DFeaturesEPK9CDXObject`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：958 行

```asm
00000000001703bc	sub	sp, sp, #0x180
00000000001703c0	stp	x28, x27, [sp, #0x120]
00000000001703c4	stp	x26, x25, [sp, #0x130]
00000000001703c8	stp	x24, x23, [sp, #0x140]
00000000001703cc	stp	x22, x21, [sp, #0x150]
00000000001703d0	stp	x20, x19, [sp, #0x160]
00000000001703d4	stp	x29, x30, [sp, #0x170]
00000000001703d8	add	x29, sp, #0x170
00000000001703dc	str	x0, [sp, #0x38]
00000000001703e0	sub	x8, x29, #0x70
00000000001703e4	add	x27, x8, #0x8
00000000001703e8	stp	xzr, xzr, [x29, #-0x68]
00000000001703ec	stp	xzr, x27, [x29, #-0x78]
00000000001703f0	sub	x8, x29, #0x88
00000000001703f4	add	x8, x8, #0x8
00000000001703f8	stp	x8, xzr, [x29, #-0x88]
00000000001703fc	str	x1, [sp, #0x18]
0000000000170400	mov	x0, x1
0000000000170404	mov	w1, #0x801b
0000000000170408	bl	__ZNK9CDXObject16ContainedObjectsE10CDXDatumID
000000000017040c	mov	x24, x0
0000000000170410	cmp	x0, x1
0000000000170414	str	x1, [sp, #0x30]
0000000000170418	b.eq	0x1704b8
000000000017041c	add	x20, sp, #0x68
0000000000170420	adrp	x19, 2100 ; 0x9a4000
0000000000170424	ldr	x19, [x19, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000170428	mov	w21, #0x1bad
000000000017042c	movk	w21, #0x914c, lsl #16
0000000000170430	mov	x23, x24
0000000000170434	ldur	x25, [x29, #-0x60]
0000000000170438	ldr	x8, [sp, #0x38]
000000000017043c	ldp	x28, x26, [x8, #0x98]
0000000000170440	ldr	x8, [x23, #0x28]
0000000000170444	ldr	w8, [x8, #0x8]
0000000000170448	str	w8, [sp, #0x68]
000000000017044c	str	x20, [sp, #0x80]
0000000000170450	sub	x0, x29, #0x70
0000000000170454	add	x1, sp, #0x68
0000000000170458	add	x3, sp, #0x80
000000000017045c	add	x4, sp, #0x50
0000000000170460	mov	x2, x19
0000000000170464	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJOiEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
0000000000170468	sub	x8, x26, x28
000000000017046c	lsr	x8, x8, #3
0000000000170470	madd	w8, w8, w21, w25
0000000000170474	add	w8, w8, #0x1
0000000000170478	str	w8, [x0, #0x20]
000000000017047c	ldr	x9, [x23, #0x8]
0000000000170480	cbz	x9, 0x170494
0000000000170484	mov	x8, x9
0000000000170488	ldr	x9, [x9]
000000000017048c	cbnz	x9, 0x170484
0000000000170490	b	0x1704a8
0000000000170494	ldr	x8, [x23, #0x10]
0000000000170498	ldr	x9, [x8]
000000000017049c	cmp	x9, x23
00000000001704a0	mov	x23, x8
00000000001704a4	b.ne	0x170494
00000000001704a8	mov	x23, x8
00000000001704ac	ldr	x9, [sp, #0x30]
00000000001704b0	cmp	x8, x9
00000000001704b4	b.ne	0x170434
00000000001704b8	ldr	x0, [sp, #0x18]
00000000001704bc	mov	w1, #0x801c
00000000001704c0	bl	__ZNK9CDXObject16ContainedObjectsE10CDXDatumID
00000000001704c4	mov	x21, x0
00000000001704c8	mov	x22, x1
00000000001704cc	cmp	x0, x1
00000000001704d0	str	x1, [sp, #0x20]
00000000001704d4	b.eq	0x170574
00000000001704d8	add	x20, sp, #0x68
00000000001704dc	adrp	x19, 2100 ; 0x9a4000
00000000001704e0	ldr	x19, [x19, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000001704e4	mov	w23, #0x1bad
00000000001704e8	movk	w23, #0x914c, lsl #16
00000000001704ec	mov	x25, x21
00000000001704f0	ldur	x26, [x29, #-0x60]
00000000001704f4	ldr	x8, [sp, #0x38]
00000000001704f8	ldp	x22, x28, [x8, #0x98]
00000000001704fc	ldr	x8, [x25, #0x28]
0000000000170500	ldr	w8, [x8, #0x8]
0000000000170504	str	w8, [sp, #0x68]
0000000000170508	str	x20, [sp, #0x80]
000000000017050c	sub	x0, x29, #0x70
0000000000170510	add	x1, sp, #0x68
0000000000170514	add	x3, sp, #0x80
0000000000170518	add	x4, sp, #0x50
000000000017051c	mov	x2, x19
0000000000170520	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJOiEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
0000000000170524	sub	x8, x28, x22
0000000000170528	lsr	x8, x8, #3
000000000017052c	madd	w8, w8, w23, w26
0000000000170530	add	w8, w8, #0x1
0000000000170534	str	w8, [x0, #0x20]
0000000000170538	ldr	x9, [x25, #0x8]
000000000017053c	cbz	x9, 0x170550
0000000000170540	mov	x8, x9
0000000000170544	ldr	x9, [x9]
0000000000170548	cbnz	x9, 0x170540
000000000017054c	b	0x170564
0000000000170550	ldr	x8, [x25, #0x10]
0000000000170554	ldr	x9, [x8]
0000000000170558	cmp	x9, x25
000000000017055c	mov	x25, x8
0000000000170560	b.ne	0x170550
0000000000170564	mov	x25, x8
0000000000170568	ldr	x22, [sp, #0x20]
000000000017056c	cmp	x8, x22
0000000000170570	b.ne	0x1704f0
0000000000170574	ldr	x28, [sp, #0x30]
0000000000170578	cmp	x24, x28
000000000017057c	b.eq	0x1709c4
0000000000170580	ldr	x9, [sp, #0x38]
0000000000170584	add	x11, x9, #0x158
0000000000170588	add	x23, x9, #0x160
000000000017058c	add	x8, sp, #0x80
0000000000170590	add	x10, x8, #0x38
0000000000170594	str	x10, [sp]
0000000000170598	add	x10, x8, #0x48
000000000017059c	stp	x10, x11, [sp, #0x40]
00000000001705a0	add	x9, x9, #0x128
00000000001705a4	add	x8, x8, #0x8
00000000001705a8	stp	x9, x8, [sp, #0x8]
00000000001705ac	mov	w25, #0x2
00000000001705b0	adrp	x26, 2100 ; 0x9a4000
00000000001705b4	ldr	x26, [x26, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000001705b8	ldr	x20, [x24, #0x28]
00000000001705bc	cbz	x20, 0x170978
00000000001705c0	mov	x0, x20
00000000001705c4	adrp	x1, 2149 ; 0x9d5000
00000000001705c8	add	x1, x1, #0x3e0
00000000001705cc	adrp	x2, 2150 ; 0x9d6000
00000000001705d0	add	x2, x2, #0xaf8
00000000001705d4	mov	x3, #0x0
00000000001705d8	bl	0x889340 ; symbol stub for: ___dynamic_cast
00000000001705dc	cbz	x0, 0x170978
00000000001705e0	mov	x19, x0
00000000001705e4	ldr	w8, [x20, #0x8]
00000000001705e8	str	w8, [sp, #0x68]
00000000001705ec	add	x8, sp, #0x68
00000000001705f0	str	x8, [sp, #0x80]
00000000001705f4	sub	x0, x29, #0x88
00000000001705f8	add	x1, sp, #0x68
00000000001705fc	add	x3, sp, #0x80
0000000000170600	add	x4, sp, #0x50
0000000000170604	mov	x2, x26
0000000000170608	bl	__ZNSt3__16__treeINS_12__value_typeIiPK11CDXGeometryEENS_19__map_value_compareIiS5_NS_4lessIiEELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJOiEEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
000000000017060c	str	x19, [x0, #0x28]
0000000000170610	ldr	x8, [sp, #0x10]
0000000000170614	movi.2d	v0, #0000000000000000
0000000000170618	stur	q0, [x8, #0x49]
000000000017061c	stp	q0, q0, [x8, #0x30]
0000000000170620	stp	q0, q0, [x8, #0x10]
0000000000170624	str	q0, [x8]
0000000000170628	ldr	w8, [x19, #0x138]
000000000017062c	neg	w8, w8
0000000000170630	stp	w8, w25, [sp, #0x80]
0000000000170634	str	w25, [sp, #0x2c]
0000000000170638	ldr	d0, [x19, #0x140]
000000000017063c	str	d0, [sp, #0xd0]
0000000000170640	ldp	x28, x8, [x19, #0x150]
0000000000170644	cmp	x28, x8
0000000000170648	b.eq	0x1708a0
000000000017064c	ldr	x10, [x23]
0000000000170650	cbz	x10, 0x17068c
0000000000170654	ldr	w8, [x28]
0000000000170658	mov	x9, x23
000000000017065c	ldr	w11, [x10, #0x1c]
0000000000170660	add	x12, x10, #0x8
0000000000170664	cmp	w11, w8
0000000000170668	csel	x11, x12, x10, lt
000000000017066c	csel	x9, x9, x10, lt
0000000000170670	ldr	x10, [x11]
0000000000170674	cbnz	x10, 0x17065c
0000000000170678	cmp	x9, x23
000000000017067c	b.eq	0x17068c
0000000000170680	ldr	w9, [x9, #0x1c]
0000000000170684	cmp	w8, w9
0000000000170688	b.ge	0x170788
000000000017068c	ldur	x12, [x29, #-0x68]
0000000000170690	cbz	x12, 0x170f48
0000000000170694	ldr	w8, [x28]
0000000000170698	mov	x13, x27
000000000017069c	mov	x9, x12
00000000001706a0	mov	x10, x13
00000000001706a4	ldr	w11, [x12, #0x1c]
00000000001706a8	add	x12, x12, #0x8
00000000001706ac	cmp	w11, w8
00000000001706b0	csel	x12, x12, x9, lt
00000000001706b4	csel	x13, x13, x9, lt
00000000001706b8	ldr	x12, [x12]
00000000001706bc	cbnz	x12, 0x17069c
00000000001706c0	cmp	x13, x27
00000000001706c4	b.eq	0x170f48
00000000001706c8	cmp	w11, w8
00000000001706cc	csel	x9, x10, x9, lt
00000000001706d0	ldr	w9, [x9, #0x1c]
00000000001706d4	cmp	w8, w9
00000000001706d8	b.lt	0x170f48
00000000001706dc	str	x28, [sp, #0x68]
00000000001706e0	sub	x0, x29, #0x70
00000000001706e4	add	x3, sp, #0x68
00000000001706e8	add	x4, sp, #0x50
00000000001706ec	mov	x1, x28
00000000001706f0	mov	x2, x26
00000000001706f4	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
00000000001706f8	ldr	w8, [x0, #0x20]
00000000001706fc	cbz	w8, 0x171010
0000000000170700	str	x28, [sp, #0x68]
0000000000170704	sub	x0, x29, #0x70
0000000000170708	add	x3, sp, #0x68
000000000017070c	add	x4, sp, #0x50
0000000000170710	mov	x1, x28
0000000000170714	mov	x2, x26
0000000000170718	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000017071c	mov	x20, x0
0000000000170720	ldp	x9, x8, [sp, #0xc0]
0000000000170724	cmp	x9, x8
0000000000170728	b.eq	0x17073c
000000000017072c	ldr	w8, [x20, #0x20]
0000000000170730	str	w8, [x9], #0x4
0000000000170734	str	x9, [sp, #0xc0]
0000000000170738	b	0x170888
000000000017073c	ldr	x0, [sp, #0xb8]
0000000000170740	sub	x8, x9, x0
0000000000170744	asr	x25, x8, #2
0000000000170748	add	x10, x25, #0x1
000000000017074c	lsr	x11, x10, #62
0000000000170750	cbnz	x11, 0x1710d8
0000000000170754	asr	x11, x8, #1
0000000000170758	cmp	x11, x10
000000000017075c	csel	x10, x11, x10, hi
0000000000170760	mov	x11, #0x7ffffffffffffffc
0000000000170764	cmp	x8, x11
0000000000170768	mov	x8, #0x3fffffffffffffff
000000000017076c	csel	x1, x10, x8, lo
0000000000170770	cbz	x1, 0x170824
0000000000170774	ldr	x0, [sp, #0x40]
0000000000170778	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIiEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
000000000017077c	mov	x8, x0
0000000000170780	ldp	x0, x9, [sp, #0xb8]
0000000000170784	b	0x170828
0000000000170788	str	x28, [sp, #0x68]
000000000017078c	add	x3, sp, #0x68
0000000000170790	add	x4, sp, #0x50
0000000000170794	ldr	x0, [sp, #0x48]
0000000000170798	mov	x1, x28
000000000017079c	mov	x2, x26
00000000001707a0	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
; ... (truncated 708 instructions)
```

### `MDLConnTab::ReadDataSGroups(CDXObject const*, std::__1::map<int, int, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, int>>>&, CDXObjectsRange&)`

- **符号原名**：`__ZN10MDLConnTab15ReadDataSGroupsEPK9CDXObjectRNSt3__13mapIiiNS3_4lessIiEENS3_9allocatorINS3_4pairIKiiEEEEEER15CDXObjectsRange`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：944 行

```asm
00000000001734bc	stp	x28, x27, [sp, #-0x60]!
00000000001734c0	stp	x26, x25, [sp, #0x10]
00000000001734c4	stp	x24, x23, [sp, #0x20]
00000000001734c8	stp	x22, x21, [sp, #0x30]
00000000001734cc	stp	x20, x19, [sp, #0x40]
00000000001734d0	stp	x29, x30, [sp, #0x50]
00000000001734d4	add	x29, sp, #0x50
00000000001734d8	sub	sp, sp, #0x2d0
00000000001734dc	adrp	x8, 2097 ; 0x9a4000
00000000001734e0	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000001734e4	ldr	x8, [x8]
00000000001734e8	stur	x8, [x29, #-0x60]
00000000001734ec	ldp	x23, x8, [x3]
00000000001734f0	cmp	x23, x8
00000000001734f4	b.eq	0x1741dc
00000000001734f8	mov	x20, x3
00000000001734fc	mov	x22, x1
0000000000173500	mov	x25, x0
0000000000173504	str	wzr, [sp, #0x6c]
0000000000173508	add	x10, x0, #0x110
000000000017350c	add	x8, x0, #0x158
0000000000173510	stp	x8, x2, [sp, #0x80]
0000000000173514	add	x27, x0, #0x160
0000000000173518	add	x8, sp, #0xb0
000000000017351c	add	x9, x8, #0x20
0000000000173520	stp	x9, x10, [sp, #0x50]
0000000000173524	add	x9, x8, #0x30
0000000000173528	str	x9, [sp, #0x60]
000000000017352c	add	x24, x2, #0x8
0000000000173530	add	x9, x8, #0x38
0000000000173534	str	x9, [sp]
0000000000173538	add	x9, x8, #0x48
000000000017353c	str	x9, [sp, #0x78]
0000000000173540	add	x10, x8, #0x68
0000000000173544	add	x9, sp, #0x98
0000000000173548	add	x26, x9, #0x8
000000000017354c	add	x11, x8, #0x170
0000000000173550	add	x8, x8, #0x1a0
0000000000173554	stp	x10, x8, [sp, #0x40]
0000000000173558	sub	x8, x29, #0xa8
000000000017355c	add	x9, x8, #0x18
0000000000173560	stp	x9, x11, [sp, #0x28]
0000000000173564	sub	x9, x29, #0x78
0000000000173568	add	x11, x9, #0x10
000000000017356c	add	x10, x8, #0x30
0000000000173570	stp	x10, x11, [sp, #0x18]
0000000000173574	add	x10, x8, #0x10
0000000000173578	add	x8, x9, #0x18
000000000017357c	stp	x8, x10, [sp, #0x8]
0000000000173580	adrp	x19, 2145 ; 0x9d4000
0000000000173584	add	x19, x19, #0xef0
0000000000173588	str	x0, [sp, #0x90]
000000000017358c	ldr	x0, [x23, #0x28]
0000000000173590	cbz	x0, 0x174108
0000000000173594	adrp	x1, 2146 ; 0x9d5000
0000000000173598	add	x1, x1, #0x3e0
000000000017359c	mov	x2, x19
00000000001735a0	mov	x3, #0x0
00000000001735a4	bl	0x889340 ; symbol stub for: ___dynamic_cast
00000000001735a8	cbz	x0, 0x174108
00000000001735ac	mov	x28, x0
00000000001735b0	bl	__ZNK19CDXChemicalProperty16ShouldWriteToMDLEv
00000000001735b4	cbz	w0, 0x174108
00000000001735b8	mov	x0, x25
00000000001735bc	mov	x1, x28
00000000001735c0	bl	__ZNK10MDLConnTab17IsWrittenPropertyEPK19CDXChemicalProperty
00000000001735c4	tbnz	w0, #0x0, 0x174108
00000000001735c8	ldr	w1, [x28, #0x4c]
00000000001735cc	mov	x0, x22
00000000001735d0	bl	__ZNK9CDXObject17FindByIDRecursiveEi
00000000001735d4	cbz	x0, 0x174108
00000000001735d8	adrp	x1, 2146 ; 0x9d5000
00000000001735dc	add	x1, x1, #0x3e0
00000000001735e0	adrp	x2, 2130 ; 0x9c5000
00000000001735e4	add	x2, x2, #0xd90
00000000001735e8	mov	x3, #0x0
00000000001735ec	bl	0x889340 ; symbol stub for: ___dynamic_cast
00000000001735f0	cbz	x0, 0x174108
00000000001735f4	str	x0, [sp, #0x70]
00000000001735f8	add	x25, x28, #0x30
00000000001735fc	add	x0, sp, #0xb0
0000000000173600	adrp	x1, 1957 ; 0x918000
0000000000173604	add	x1, x1, #0xdb1 ; literal pool for: "Residue"
0000000000173608	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000017360c	add	x1, sp, #0xb0
0000000000173610	mov	x0, x25
0000000000173614	mov	w2, #0x1
0000000000173618	bl	__ZN2cs12str_containsERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_NS_11csMatchCaseE
000000000017361c	mov	x21, x0
0000000000173620	ldrsb	w8, [sp, #0xc7]
0000000000173624	tbz	w8, #0x1f, 0x173630
0000000000173628	ldr	x0, [sp, #0xb0]
000000000017362c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000173630	mov	w19, #0x1
0000000000173634	cbz	w21, 0x17399c
0000000000173638	ldr	x9, [sp, #0x90]
000000000017363c	ldp	x9, x8, [x9, #0x110]
0000000000173640	sub	x8, x8, x9
0000000000173644	lsr	x8, x8, #3
0000000000173648	mov	w9, #0xb587
000000000017364c	movk	w9, #0x586f, lsl #16
0000000000173650	madd	w21, w8, w9, w19
0000000000173654	sub	x0, x29, #0xa8
0000000000173658	adrp	x1, 1960 ; 0x91b000
000000000017365c	add	x1, x1, #0x7f1 ; literal pool for: "SUP"
0000000000173660	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000173664	add	x0, sp, #0xb0
0000000000173668	sub	x2, x29, #0xa8
000000000017366c	mov	x1, x21
0000000000173670	bl	__ZN16MDLConnTabSGroupC1EiRKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000173674	ldursb	w8, [x29, #-0x91]
0000000000173678	ldr	x21, [sp, #0x70]
000000000017367c	tbz	w8, #0x1f, 0x173688
0000000000173680	ldur	x0, [x29, #-0xa8]
0000000000173684	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000173688	ldr	x9, [sp, #0x90]
000000000017368c	ldp	x9, x8, [x9, #0x110]
0000000000173690	sub	x8, x8, x9
0000000000173694	lsr	x8, x8, #3
0000000000173698	mov	w9, #0xb587
000000000017369c	movk	w9, #0x586f, lsl #16
00000000001736a0	madd	w8, w8, w9, w19
00000000001736a4	str	w8, [sp, #0xc0]
00000000001736a8	mov	w8, #0x1
00000000001736ac	strb	w8, [sp, #0xc8]
00000000001736b0	mov	x0, x21
00000000001736b4	bl	__ZNK7CDXText7GetTextEv
00000000001736b8	ldrsb	w8, [x0, #0x17]
00000000001736bc	ldr	x9, [x0]
00000000001736c0	cmp	w8, #0x0
00000000001736c4	csel	x1, x9, x0, lt
00000000001736c8	ldr	x0, [sp, #0x40]
00000000001736cc	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
00000000001736d0	add	x0, sp, #0xb0
00000000001736d4	mov	x1, x21
00000000001736d8	bl	__ZN12_GLOBAL__N_120SetDataSGroupDisplayER16MDLConnTabSGroupRK7CDXText
00000000001736dc	stp	xzr, xzr, [x26]
00000000001736e0	str	x26, [sp, #0x98]
00000000001736e4	ldp	x21, x8, [x28, #0x60]
00000000001736e8	cmp	x21, x8
00000000001736ec	b.eq	0x173c94
00000000001736f0	str	xzr, [sp, #0x38]
00000000001736f4	ldr	x10, [x27]
00000000001736f8	cbz	x10, 0x1738ec
00000000001736fc	ldr	w1, [x21]
0000000000173700	mov	x9, x27
0000000000173704	ldr	w11, [x10, #0x1c]
0000000000173708	add	x12, x10, #0x8
000000000017370c	cmp	w11, w1
0000000000173710	csel	x11, x12, x10, lt
0000000000173714	csel	x9, x9, x10, lt
0000000000173718	ldr	x10, [x11]
000000000017371c	cbnz	x10, 0x173704
0000000000173720	cmp	x9, x27
0000000000173724	b.eq	0x1738ec
0000000000173728	ldr	w9, [x9, #0x1c]
000000000017372c	cmp	w1, w9
0000000000173730	b.lt	0x1738ec
0000000000173734	ldrb	w8, [sp, #0x237]
0000000000173738	sxtb	w9, w8
000000000017373c	ldr	x10, [sp, #0x228]
0000000000173740	cmp	w9, #0x0
0000000000173744	csel	x8, x10, x8, lt
0000000000173748	cbnz	x8, 0x173810
000000000017374c	mov	x0, x22
0000000000173750	bl	__ZNK9CDXObject17FindByIDRecursiveEi
0000000000173754	cbz	x0, 0x1737f8
0000000000173758	adrp	x1, 2146 ; 0x9d5000
000000000017375c	add	x1, x1, #0x3e0
0000000000173760	adrp	x2, 2123 ; 0x9be000
0000000000173764	add	x2, x2, #0xc00
0000000000173768	mov	x3, #0x0
000000000017376c	bl	0x889340 ; symbol stub for: ___dynamic_cast
0000000000173770	cbz	x0, 0x1737f8
0000000000173774	ldr	x0, [x0, #0x28]
0000000000173778	cbz	x0, 0x1737f4
000000000017377c	adrp	x1, 2146 ; 0x9d5000
0000000000173780	add	x1, x1, #0x3e0
0000000000173784	adrp	x2, 2146 ; 0x9d5000
0000000000173788	add	x2, x2, #0x1e0
000000000017378c	mov	x3, #0x0
0000000000173790	bl	0x889340 ; symbol stub for: ___dynamic_cast
0000000000173794	cbz	x0, 0x1737f4
0000000000173798	str	x0, [sp, #0x38]
000000000017379c	ldr	w8, [x0, #0x150]
00000000001737a0	cmp	w8, #0x1
00000000001737a4	b.ne	0x1737f8
00000000001737a8	sub	x8, x29, #0xa8
00000000001737ac	mov	x0, x25
00000000001737b0	adrp	x1, 1957 ; 0x918000
00000000001737b4	add	x1, x1, #0xdb1 ; literal pool for: "Residue"
00000000001737b8	adrp	x2, 1954 ; 0x915000
00000000001737bc	add	x2, x2, #0x2f9 ; literal pool for: ""
00000000001737c0	mov	w3, #0x1
00000000001737c4	mov	w4, #0x0
00000000001737c8	bl	__ZN2cs11str_replaceERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEPKcSA_NS_11csMatchCaseEb
00000000001737cc	ldurb	w8, [x29, #-0x91]
00000000001737d0	sxtb	w9, w8
00000000001737d4	ldur	x10, [x29, #-0xa0]
00000000001737d8	cmp	w9, #0x0
00000000001737dc	csel	x8, x10, x8, lt
00000000001737e0	cbz	x8, 0x1738fc
00000000001737e4	sub	x1, x29, #0xa8
00000000001737e8	ldr	x0, [sp, #0x30]
00000000001737ec	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000001737f0	b	0x17390c
00000000001737f4	str	xzr, [sp, #0x38]
00000000001737f8	ldrb	w8, [sp, #0x237]
00000000001737fc	sxtb	w9, w8
0000000000173800	ldr	x10, [sp, #0x228]
0000000000173804	cmp	w9, #0x0
0000000000173808	csel	x8, x10, x8, lt
000000000017380c	cbz	x8, 0x173c98
0000000000173810	stur	x21, [x29, #-0xa8]
0000000000173814	sub	x3, x29, #0xa8
0000000000173818	sub	x4, x29, #0xb8
000000000017381c	ldr	x0, [sp, #0x80]
0000000000173820	mov	x1, x21
0000000000173824	adrp	x2, 2097 ; 0x9a4000
0000000000173828	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000017382c	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
0000000000173830	ldr	w10, [x0, #0x20]
0000000000173834	stur	w10, [x29, #-0x78]
0000000000173838	ldp	x9, x8, [sp, #0xd8]
000000000017383c	cmp	x9, x8
0000000000173840	b.eq	0x173850
0000000000173844	str	w10, [x9], #0x4
0000000000173848	str	x9, [sp, #0xd8]
000000000017384c	b	0x1738d8
0000000000173850	ldr	x0, [sp, #0xd0]
0000000000173854	sub	x8, x9, x0
0000000000173858	asr	x19, x8, #2
000000000017385c	add	x11, x19, #0x1
0000000000173860	lsr	x12, x11, #62
0000000000173864	cbnz	x12, 0x174224
0000000000173868	asr	x12, x8, #1
000000000017386c	cmp	x12, x11
0000000000173870	csel	x11, x12, x11, hi
0000000000173874	mov	x12, #0x7ffffffffffffffc
0000000000173878	cmp	x8, x12
000000000017387c	mov	x8, #0x3fffffffffffffff
0000000000173880	csel	x1, x11, x8, lo
0000000000173884	cbz	x1, 0x1738a0
0000000000173888	ldr	x0, [sp, #0x60]
000000000017388c	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIiEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
0000000000173890	mov	x8, x0
0000000000173894	ldp	x0, x9, [sp, #0xd0]
0000000000173898	ldur	w10, [x29, #-0x78]
000000000017389c	b	0x1738a4
00000000001738a0	mov	x8, #0x0
; ... (truncated 694 instructions)
```

### `MDLConnTab::DoV3000Features() const`

- **符号原名**：`__ZNK10MDLConnTab15DoV3000FeaturesEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：769 行

```asm
00000000001858a4	stp	x28, x27, [sp, #-0x60]!
00000000001858a8	stp	x26, x25, [sp, #0x10]
00000000001858ac	stp	x24, x23, [sp, #0x20]
00000000001858b0	stp	x22, x21, [sp, #0x30]
00000000001858b4	stp	x20, x19, [sp, #0x40]
00000000001858b8	stp	x29, x30, [sp, #0x50]
00000000001858bc	add	x29, sp, #0x50
00000000001858c0	sub	sp, sp, #0x220
00000000001858c4	mov	x23, x8
00000000001858c8	stp	xzr, xzr, [x8]
00000000001858cc	str	xzr, [x8, #0x10]
00000000001858d0	ldp	x8, x9, [x0, #0x128]
00000000001858d4	cmp	x8, x9
00000000001858d8	b.eq	0x1861d8
00000000001858dc	mov	x20, x0
00000000001858e0	sub	x8, x29, #0xa0
00000000001858e4	str	x23, [sp, #0x8]
00000000001858e8	bl	__Z10GetTextEOLv
00000000001858ec	adrp	x2, 1942 ; 0x91b000
00000000001858f0	add	x2, x2, #0xf1e ; literal pool for: "M  V30 BEGIN OBJ3D"
00000000001858f4	sub	x0, x29, #0xa0
00000000001858f8	mov	x1, #0x0
00000000001858fc	bl	0x888d28 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6insertEmPKc
0000000000185900	add	x28, sp, #0xb0
0000000000185904	ldr	q0, [x0]
0000000000185908	ldr	x8, [x0, #0x10]
000000000018590c	stur	x8, [x29, #-0x70]
0000000000185910	str	q0, [x28, #0x140]
0000000000185914	stp	xzr, xzr, [x0, #0x8]
0000000000185918	str	xzr, [x0]
000000000018591c	ldurb	w8, [x29, #-0x69]
0000000000185920	sxtb	w9, w8
0000000000185924	ldp	x10, x11, [x29, #-0x80]
0000000000185928	cmp	w9, #0x0
000000000018592c	sub	x9, x29, #0x80
0000000000185930	csel	x1, x10, x9, lt
0000000000185934	csel	x2, x11, x8, lt
0000000000185938	mov	x0, x23
000000000018593c	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
0000000000185940	ldursb	w8, [x29, #-0x69]
0000000000185944	tbz	w8, #0x1f, 0x185950
0000000000185948	ldur	x0, [x29, #-0x80]
000000000018594c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000185950	ldursb	w8, [x29, #-0x89]
0000000000185954	tbz	w8, #0x1f, 0x185960
0000000000185958	ldur	x0, [x29, #-0xa0]
000000000018595c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000185960	ldp	x24, x8, [x20, #0x128]
0000000000185964	str	x8, [sp, #0x10]
0000000000185968	cmp	x24, x8
000000000018596c	b.eq	0x186160
0000000000185970	mov	x21, #0x0
0000000000185974	adrp	x22, 1936 ; 0x915000
0000000000185978	add	x22, x22, #0x6c1 ; literal pool for: " "
000000000018597c	adrp	x27, 1936 ; 0x915000
0000000000185980	add	x27, x27, #0x2e4 ; literal pool for: "\""
0000000000185984	sub	x25, x29, #0xa0
0000000000185988	mov	x19, #0x1bad
000000000018598c	movk	x19, #0x914c, lsl #16
0000000000185990	movk	x19, #0xbacf, lsl #32
0000000000185994	movk	x19, #0x14c1, lsl #48
0000000000185998	adrp	x26, 1942 ; 0x91b000
000000000018599c	add	x26, x26, #0xf45 ; literal pool for: " O3D."
00000000001859a0	add	x21, x21, #0x1
00000000001859a4	add	x8, sp, #0x78
00000000001859a8	mov	x0, x21
00000000001859ac	mov	x1, #0x0
00000000001859b0	bl	__ZN2cs8NumToStrEjPKc
00000000001859b4	add	x0, sp, #0x78
00000000001859b8	mov	x1, x22
00000000001859bc	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000001859c0	ldr	q0, [x0]
00000000001859c4	ldr	x8, [x0, #0x10]
00000000001859c8	str	x8, [sp, #0xa0]
00000000001859cc	str	q0, [sp, #0x90]
00000000001859d0	stp	xzr, xzr, [x0, #0x8]
00000000001859d4	str	xzr, [x0]
00000000001859d8	ldr	w0, [x24]
00000000001859dc	add	x8, sp, #0x60
00000000001859e0	mov	x1, #0x0
00000000001859e4	bl	__ZN2cs8NumToStrEiPKc
00000000001859e8	ldrb	w8, [sp, #0x77]
00000000001859ec	sxtb	w9, w8
00000000001859f0	ldp	x10, x11, [sp, #0x60]
00000000001859f4	cmp	w9, #0x0
00000000001859f8	add	x9, sp, #0x60
00000000001859fc	csel	x1, x10, x9, lt
0000000000185a00	csel	x2, x11, x8, lt
0000000000185a04	add	x0, sp, #0x90
0000000000185a08	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
0000000000185a0c	ldr	q0, [x0]
0000000000185a10	ldr	x8, [x0, #0x10]
0000000000185a14	str	x8, [sp, #0xc0]
0000000000185a18	str	q0, [x28]
0000000000185a1c	stp	xzr, xzr, [x0, #0x8]
0000000000185a20	str	xzr, [x0]
0000000000185a24	add	x0, sp, #0xb0
0000000000185a28	mov	x1, x22
0000000000185a2c	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
0000000000185a30	ldr	q0, [x0]
0000000000185a34	ldr	x8, [x0, #0x10]
0000000000185a38	str	x8, [sp, #0xe0]
0000000000185a3c	str	q0, [x28, #0x20]
0000000000185a40	stp	xzr, xzr, [x0, #0x8]
0000000000185a44	str	xzr, [x0]
0000000000185a48	ldr	w0, [x24, #0x4]
0000000000185a4c	add	x8, sp, #0x48
0000000000185a50	mov	x1, #0x0
0000000000185a54	bl	__ZN2cs8NumToStrEiPKc
0000000000185a58	ldrb	w8, [sp, #0x5f]
0000000000185a5c	sxtb	w9, w8
0000000000185a60	ldp	x10, x11, [sp, #0x48]
0000000000185a64	cmp	w9, #0x0
0000000000185a68	add	x9, sp, #0x48
0000000000185a6c	csel	x1, x10, x9, lt
0000000000185a70	csel	x2, x11, x8, lt
0000000000185a74	add	x0, sp, #0xd0
0000000000185a78	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
0000000000185a7c	ldr	q0, [x0]
0000000000185a80	ldr	x8, [x0, #0x10]
0000000000185a84	str	x8, [sp, #0x100]
0000000000185a88	str	q0, [x28, #0x40]
0000000000185a8c	stp	xzr, xzr, [x0, #0x8]
0000000000185a90	str	xzr, [x0]
0000000000185a94	add	x0, sp, #0xf0
0000000000185a98	mov	x1, x22
0000000000185a9c	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
0000000000185aa0	ldr	q0, [x0]
0000000000185aa4	ldr	x8, [x0, #0x10]
0000000000185aa8	str	x8, [sp, #0x120]
0000000000185aac	str	q0, [x28, #0x60]
0000000000185ab0	stp	xzr, xzr, [x0, #0x8]
0000000000185ab4	str	xzr, [x0]
0000000000185ab8	add	x0, sp, #0x110
0000000000185abc	mov	x1, x27
0000000000185ac0	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
0000000000185ac4	ldr	q0, [x0]
0000000000185ac8	ldr	x8, [x0, #0x10]
0000000000185acc	str	x8, [sp, #0x140]
0000000000185ad0	str	q0, [x28, #0x80]
0000000000185ad4	stp	xzr, xzr, [x0, #0x8]
0000000000185ad8	str	xzr, [x0]
0000000000185adc	mov	x8, x24
0000000000185ae0	ldr	x9, [x8, #0x8]!
0000000000185ae4	ldrb	w10, [x8, #0x17]
0000000000185ae8	sxtb	w11, w10
0000000000185aec	ldr	x12, [x8, #0x8]
0000000000185af0	cmp	w11, #0x0
0000000000185af4	csel	x1, x9, x8, lt
0000000000185af8	csel	x2, x12, x10, lt
0000000000185afc	add	x0, sp, #0x130
0000000000185b00	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
0000000000185b04	ldr	q0, [x0]
0000000000185b08	ldr	x8, [x0, #0x10]
0000000000185b0c	str	x8, [sp, #0x160]
0000000000185b10	str	q0, [x28, #0xa0]
0000000000185b14	stp	xzr, xzr, [x0, #0x8]
0000000000185b18	str	xzr, [x0]
0000000000185b1c	add	x0, sp, #0x150
0000000000185b20	mov	x1, x27
0000000000185b24	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
0000000000185b28	ldr	q0, [x0]
0000000000185b2c	ldr	x8, [x0, #0x10]
0000000000185b30	stur	x8, [x29, #-0xf0]
0000000000185b34	str	q0, [x28, #0xc0]
0000000000185b38	stp	xzr, xzr, [x0, #0x8]
0000000000185b3c	str	xzr, [x0]
0000000000185b40	sub	x0, x29, #0x100
0000000000185b44	mov	x1, x22
0000000000185b48	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
0000000000185b4c	ldr	q0, [x0]
0000000000185b50	ldr	x8, [x0, #0x10]
0000000000185b54	stur	x8, [x29, #-0xd0]
0000000000185b58	str	q0, [x28, #0xe0]
0000000000185b5c	stp	xzr, xzr, [x0, #0x8]
0000000000185b60	str	xzr, [x0]
0000000000185b64	add	x0, x24, #0x50
0000000000185b68	add	x8, sp, #0x30
0000000000185b6c	mov	x1, #0x0
0000000000185b70	bl	__ZN2cs8NumToStrERKdPKc
0000000000185b74	ldrb	w8, [sp, #0x47]
0000000000185b78	sxtb	w9, w8
0000000000185b7c	ldp	x10, x11, [sp, #0x30]
0000000000185b80	cmp	w9, #0x0
0000000000185b84	add	x9, sp, #0x30
0000000000185b88	csel	x1, x10, x9, lt
0000000000185b8c	csel	x2, x11, x8, lt
0000000000185b90	sub	x0, x29, #0xe0
0000000000185b94	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
0000000000185b98	ldr	q0, [x0]
0000000000185b9c	ldr	x8, [x0, #0x10]
0000000000185ba0	stur	x8, [x29, #-0xb0]
0000000000185ba4	str	q0, [x28, #0x100]
0000000000185ba8	stp	xzr, xzr, [x0, #0x8]
0000000000185bac	str	xzr, [x0]
0000000000185bb0	sub	x0, x29, #0xc0
0000000000185bb4	mov	x1, x22
0000000000185bb8	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
0000000000185bbc	ldr	q0, [x0]
0000000000185bc0	ldr	x8, [x0, #0x10]
0000000000185bc4	stur	x8, [x29, #-0x90]
0000000000185bc8	str	q0, [x28, #0x120]
0000000000185bcc	stp	xzr, xzr, [x0, #0x8]
0000000000185bd0	str	xzr, [x0]
0000000000185bd4	add	x0, x24, #0x58
0000000000185bd8	add	x8, sp, #0x18
0000000000185bdc	mov	x1, #0x0
0000000000185be0	bl	__ZN2cs8NumToStrERKdPKc
0000000000185be4	ldrb	w8, [sp, #0x2f]
0000000000185be8	sxtb	w9, w8
0000000000185bec	ldp	x10, x11, [sp, #0x18]
0000000000185bf0	cmp	w9, #0x0
0000000000185bf4	add	x9, sp, #0x18
0000000000185bf8	csel	x1, x10, x9, lt
0000000000185bfc	csel	x2, x11, x8, lt
0000000000185c00	sub	x0, x29, #0xa0
0000000000185c04	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
0000000000185c08	ldr	q0, [x0]
0000000000185c0c	ldr	x8, [x0, #0x10]
0000000000185c10	stur	x8, [x29, #-0x70]
0000000000185c14	str	q0, [x28, #0x140]
0000000000185c18	stp	xzr, xzr, [x0, #0x8]
0000000000185c1c	str	xzr, [x0]
0000000000185c20	ldrsb	w8, [sp, #0x2f]
0000000000185c24	tbz	w8, #0x1f, 0x185c30
0000000000185c28	ldr	x0, [sp, #0x18]
0000000000185c2c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000185c30	ldursb	w8, [x29, #-0x89]
0000000000185c34	tbz	w8, #0x1f, 0x185c40
0000000000185c38	ldur	x0, [x29, #-0xa0]
0000000000185c3c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000185c40	ldursb	w8, [x29, #-0xa9]
0000000000185c44	tbz	w8, #0x1f, 0x185c50
0000000000185c48	ldur	x0, [x29, #-0xc0]
0000000000185c4c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000185c50	ldrsb	w8, [sp, #0x47]
0000000000185c54	tbz	w8, #0x1f, 0x185c60
0000000000185c58	ldr	x0, [sp, #0x30]
0000000000185c5c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000185c60	ldursb	w8, [x29, #-0xc9]
0000000000185c64	tbz	w8, #0x1f, 0x185c70
0000000000185c68	ldur	x0, [x29, #-0xe0]
0000000000185c6c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000185c70	ldursb	w8, [x29, #-0xe9]
0000000000185c74	tbz	w8, #0x1f, 0x185c80
0000000000185c78	ldur	x0, [x29, #-0x100]
0000000000185c7c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000185c80	ldrsb	w8, [sp, #0x167]
0000000000185c84	tbz	w8, #0x1f, 0x185c90
0000000000185c88	ldr	x0, [sp, #0x150]
; ... (truncated 519 instructions)
```

### `MDLConnTab::ReadBond(CDXBond const*, std::__1::map<int, int, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, int>>>&, std::__1::map<int, std::__1::set<int, std::__1::less<int>, std::__1::allocator<int>>, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, std::__1::set<int, std::__1::less<int>, std::__1::allocator<int>>>>>&, CDXNode const*, MDLConnTabSGroup&, int*, std::__1::set<CDXNode const*, CDXless<CDXNode const*>, std::__1::allocator<CDXNode const*>>*)`

- **符号原名**：`__ZN10MDLConnTab8ReadBondEPK7CDXBondRNSt3__13mapIiiNS3_4lessIiEENS3_9allocatorINS3_4pairIKiiEEEEEERNS4_IiNS3_3setIiS6_NS7_IiEEEES6_NS7_INS8_IS9_SG_EEEEEEPK7CDXNodeR16MDLConnTabSGroupPiPNSE_ISN_7CDXlessISN_ENS7_ISN_EEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：721 行

```asm
0000000000171550	sub	sp, sp, #0x120
0000000000171554	stp	x28, x27, [sp, #0xc0]
0000000000171558	stp	x26, x25, [sp, #0xd0]
000000000017155c	stp	x24, x23, [sp, #0xe0]
0000000000171560	stp	x22, x21, [sp, #0xf0]
0000000000171564	stp	x20, x19, [sp, #0x100]
0000000000171568	stp	x29, x30, [sp, #0x110]
000000000017156c	add	x29, sp, #0x110
0000000000171570	mov	x23, x7
0000000000171574	mov	x27, x6
0000000000171578	stp	x3, x5, [sp, #0x10]
000000000017157c	mov	x22, x4
0000000000171580	str	x2, [sp, #0x8]
0000000000171584	mov	x20, x1
0000000000171588	mov	x26, x0
000000000017158c	ldr	w8, [x1, #0x8]
0000000000171590	stur	w8, [x29, #-0x64]
0000000000171594	stur	xzr, [x29, #-0x70]
0000000000171598	ldr	w28, [x6]
000000000017159c	add	x0, sp, #0x50
00000000001715a0	bl	__ZN14MDLConnTabBondC1Ev
00000000001715a4	str	x26, [sp, #0x20]
00000000001715a8	ldp	x8, x9, [x26, #0xb0]!
00000000001715ac	sub	x8, x9, x8
00000000001715b0	lsr	x8, x8, #4
00000000001715b4	mov	w9, #0xcccd
00000000001715b8	movk	w9, #0xcccc, lsl #16
00000000001715bc	mov	w10, #0x1
00000000001715c0	madd	w8, w8, w9, w10
00000000001715c4	str	w8, [sp, #0x50]
00000000001715c8	add	x24, x26, #0xa8
00000000001715cc	add	x25, x20, #0x138
00000000001715d0	ldr	x8, [x26, #0xb0]
00000000001715d4	cbz	x8, 0x171604
00000000001715d8	ldr	w9, [x25]
00000000001715dc	mov	x10, x8
00000000001715e0	ldr	w11, [x10, #0x1c]
00000000001715e4	cmp	w9, w11
00000000001715e8	b.lt	0x1715f8
00000000001715ec	cmp	w11, w9
00000000001715f0	b.ge	0x171610
00000000001715f4	add	x10, x10, #0x8
00000000001715f8	ldr	x10, [x10]
00000000001715fc	cbnz	x10, 0x1715e0
0000000000171600	b	0x171640
0000000000171604	add	x19, x20, #0x13c
0000000000171608	cbnz	x22, 0x171670
000000000017160c	b	0x1719b0
0000000000171610	str	x25, [sp, #0x28]
0000000000171614	adrp	x2, 2099 ; 0x9a4000
0000000000171618	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000017161c	add	x3, sp, #0x28
0000000000171620	add	x4, sp, #0x48
0000000000171624	mov	x0, x24
0000000000171628	mov	x1, x25
000000000017162c	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
0000000000171630	ldr	w8, [x0, #0x20]
0000000000171634	str	w8, [sp, #0x54]
0000000000171638	ldr	x8, [sp, #0x20]
000000000017163c	ldr	x8, [x8, #0x160]
0000000000171640	add	x19, x20, #0x13c
0000000000171644	cbz	x8, 0x17166c
0000000000171648	ldr	w9, [x19]
000000000017164c	ldr	w10, [x8, #0x1c]
0000000000171650	cmp	w9, w10
0000000000171654	b.lt	0x171664
0000000000171658	cmp	w10, w9
000000000017165c	b.ge	0x1716f0
0000000000171660	add	x8, x8, #0x8
0000000000171664	ldr	x8, [x8]
0000000000171668	cbnz	x8, 0x17164c
000000000017166c	cbz	x22, 0x1719b0
0000000000171670	sub	x1, x29, #0x70
0000000000171674	mov	x0, x20
0000000000171678	mov	x2, #0x0
000000000017167c	bl	__Z19GetIDOfExternalBondPK7CDXBondPS1_PK7CDXNode
0000000000171680	stur	w0, [x29, #-0x64]
0000000000171684	ldp	w8, w21, [sp, #0x54]
0000000000171688	cbz	w8, 0x171690
000000000017168c	cbnz	w21, 0x171878
0000000000171690	ldr	x9, [x22, #0x200]
0000000000171694	cbz	x9, 0x1717b8
0000000000171698	ldrsw	x14, [x27]
000000000017169c	ldp	x10, x11, [x9]
00000000001716a0	sub	x9, x11, x10
00000000001716a4	cmp	x14, x9, asr #2
00000000001716a8	b.hs	0x1717b8
00000000001716ac	ldp	x9, x11, [x22, #0x1e8]
00000000001716b0	cmp	x9, x11
00000000001716b4	b.eq	0x1717b8
00000000001716b8	ldp	x12, x13, [x22, #0x1d0]
00000000001716bc	sub	x14, x14, #0x1
00000000001716c0	cmp	x12, x13
00000000001716c4	b.eq	0x1717b8
00000000001716c8	ldr	x15, [x12]
00000000001716cc	ldr	w15, [x15, #0x8]
00000000001716d0	ldr	w16, [x10, x14, lsl #2]
00000000001716d4	cmp	w15, w16
00000000001716d8	b.eq	0x171720
00000000001716dc	add	x9, x9, #0x8
00000000001716e0	add	x12, x12, #0x8
00000000001716e4	cmp	x9, x11
00000000001716e8	b.ne	0x1716c0
00000000001716ec	b	0x1717b8
00000000001716f0	str	x19, [sp, #0x28]
00000000001716f4	adrp	x2, 2099 ; 0x9a4000
00000000001716f8	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000001716fc	add	x3, sp, #0x28
0000000000171700	add	x4, sp, #0x48
0000000000171704	mov	x0, x24
0000000000171708	mov	x1, x19
000000000017170c	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
0000000000171710	ldr	w8, [x0, #0x20]
0000000000171714	str	w8, [sp, #0x58]
0000000000171718	cbnz	x22, 0x171670
000000000017171c	b	0x1719b0
0000000000171720	cbz	w8, 0x171768
0000000000171724	cbnz	w21, 0x1717a4
0000000000171728	ldr	x8, [x9]
000000000017172c	ldr	w8, [x8, #0x8]
0000000000171730	str	w8, [sp, #0x48]
0000000000171734	add	x8, sp, #0x48
0000000000171738	str	x8, [sp, #0x28]
000000000017173c	adrp	x2, 2099 ; 0x9a4000
0000000000171740	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000171744	add	x1, sp, #0x48
0000000000171748	add	x3, sp, #0x28
000000000017174c	sub	x4, x29, #0x60
0000000000171750	mov	x0, x24
0000000000171754	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJOiEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
0000000000171758	ldr	w21, [x0, #0x20]
000000000017175c	str	w21, [sp, #0x58]
0000000000171760	ldr	w8, [sp, #0x54]
0000000000171764	b	0x1717a4
0000000000171768	ldr	x8, [x9]
000000000017176c	ldr	w8, [x8, #0x8]
0000000000171770	str	w8, [sp, #0x48]
0000000000171774	add	x8, sp, #0x48
0000000000171778	str	x8, [sp, #0x28]
000000000017177c	adrp	x2, 2099 ; 0x9a4000
0000000000171780	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000171784	add	x1, sp, #0x48
0000000000171788	add	x3, sp, #0x28
000000000017178c	sub	x4, x29, #0x60
0000000000171790	mov	x0, x24
0000000000171794	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJOiEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
0000000000171798	ldr	w8, [x0, #0x20]
000000000017179c	str	w8, [sp, #0x54]
00000000001717a0	ldr	w21, [sp, #0x58]
00000000001717a4	cbz	w8, 0x1717b8
00000000001717a8	cbz	w21, 0x1717b8
00000000001717ac	ldr	w9, [x27]
00000000001717b0	add	w9, w9, #0x1
00000000001717b4	str	w9, [x27]
00000000001717b8	cbz	w8, 0x1717c0
00000000001717bc	cbnz	w21, 0x171878
00000000001717c0	ldr	w10, [x27]
00000000001717c4	ldp	x9, x11, [x22, #0x1e8]
00000000001717c8	sub	x11, x11, x9
00000000001717cc	lsr	x11, x11, #3
00000000001717d0	cmp	w10, w11
00000000001717d4	b.gt	0x171878
00000000001717d8	cbz	w8, 0x17182c
00000000001717dc	cbnz	w21, 0x171878
00000000001717e0	sub	w8, w10, #0x1
00000000001717e4	ldr	x8, [x9, w8, sxtw #3]
00000000001717e8	ldr	w8, [x8, #0x8]
00000000001717ec	str	w8, [sp, #0x48]
00000000001717f0	add	x8, sp, #0x48
00000000001717f4	str	x8, [sp, #0x28]
00000000001717f8	adrp	x2, 2099 ; 0x9a4000
00000000001717fc	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000171800	add	x1, sp, #0x48
0000000000171804	add	x3, sp, #0x28
0000000000171808	sub	x4, x29, #0x60
000000000017180c	mov	x0, x24
0000000000171810	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJOiEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
0000000000171814	ldr	w21, [x0, #0x20]
0000000000171818	str	w21, [sp, #0x58]
000000000017181c	ldr	w8, [x27]
0000000000171820	add	w8, w8, #0x1
0000000000171824	str	w8, [x27]
0000000000171828	b	0x171878
000000000017182c	sub	w8, w10, #0x1
0000000000171830	ldr	x8, [x9, w8, sxtw #3]
0000000000171834	ldr	w8, [x8, #0x8]
0000000000171838	str	w8, [sp, #0x48]
000000000017183c	add	x8, sp, #0x48
0000000000171840	str	x8, [sp, #0x28]
0000000000171844	adrp	x2, 2099 ; 0x9a4000
0000000000171848	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000017184c	add	x1, sp, #0x48
0000000000171850	add	x3, sp, #0x28
0000000000171854	sub	x4, x29, #0x60
0000000000171858	mov	x0, x24
000000000017185c	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJOiEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
0000000000171860	ldr	w8, [x0, #0x20]
0000000000171864	str	w8, [sp, #0x54]
0000000000171868	ldr	w8, [x27]
000000000017186c	add	w8, w8, #0x1
0000000000171870	str	w8, [x27]
0000000000171874	ldr	w21, [sp, #0x58]
0000000000171878	cmp	w28, #0x1
000000000017187c	b.ne	0x1718c4
0000000000171880	cbz	w21, 0x1718c4
0000000000171884	ldr	x8, [x20, #0x160]
0000000000171888	ldr	w8, [x8, #0x13c]
000000000017188c	cmp	w8, #0xc
0000000000171890	b.ne	0x1718c4
0000000000171894	ldr	w8, [x22, #0x8]
0000000000171898	str	w8, [sp, #0x48]
000000000017189c	add	x8, sp, #0x48
00000000001718a0	str	x8, [sp, #0x28]
00000000001718a4	adrp	x2, 2099 ; 0x9a4000
00000000001718a8	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000001718ac	add	x1, sp, #0x48
00000000001718b0	add	x3, sp, #0x28
00000000001718b4	sub	x4, x29, #0x60
00000000001718b8	mov	x0, x24
00000000001718bc	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJOiEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
00000000001718c0	b	0x171910
00000000001718c4	cmp	w28, #0x1
00000000001718c8	b.ne	0x171914
00000000001718cc	ldr	w21, [sp, #0x54]
00000000001718d0	cbz	w21, 0x171914
00000000001718d4	ldr	x8, [x20, #0x168]
00000000001718d8	ldr	w8, [x8, #0x13c]
00000000001718dc	cmp	w8, #0xc
00000000001718e0	b.ne	0x171914
00000000001718e4	ldr	w8, [x22, #0x8]
00000000001718e8	str	w8, [sp, #0x48]
00000000001718ec	add	x8, sp, #0x48
00000000001718f0	str	x8, [sp, #0x28]
00000000001718f4	adrp	x2, 2099 ; 0x9a4000
00000000001718f8	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000001718fc	add	x1, sp, #0x48
0000000000171900	add	x3, sp, #0x28
0000000000171904	sub	x4, x29, #0x60
0000000000171908	mov	x0, x24
000000000017190c	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJOiEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
0000000000171910	str	w21, [x0, #0x20]
0000000000171914	add	x21, sp, #0x50
0000000000171918	ldr	w8, [sp, #0x58]
000000000017191c	cbz	w8, 0x171964
0000000000171920	ldr	x8, [x20, #0x160]
0000000000171924	ldr	w8, [x8, #0x13c]
0000000000171928	cmp	w8, #0xc
000000000017192c	b.ne	0x171964
0000000000171930	sub	x8, x29, #0x64
0000000000171934	str	x8, [sp, #0x28]
; ... (truncated 471 instructions)
```

### `MDLConnTab::DoV3000Bonds() const`

- **符号原名**：`__ZNK10MDLConnTab12DoV3000BondsEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：547 行

```asm
0000000000183260	sub	sp, sp, #0x180
0000000000183264	stp	x28, x27, [sp, #0x120]
0000000000183268	stp	x26, x25, [sp, #0x130]
000000000018326c	stp	x24, x23, [sp, #0x140]
0000000000183270	stp	x22, x21, [sp, #0x150]
0000000000183274	stp	x20, x19, [sp, #0x160]
0000000000183278	stp	x29, x30, [sp, #0x170]
000000000018327c	add	x29, sp, #0x170
0000000000183280	mov	x19, x8
0000000000183284	stp	xzr, xzr, [x8]
0000000000183288	str	xzr, [x8, #0x10]
000000000018328c	ldp	x8, x9, [x0, #0xb0]
0000000000183290	cmp	x8, x9
0000000000183294	b.eq	0x183900
0000000000183298	mov	x20, x0
000000000018329c	sub	x8, x29, #0x90
00000000001832a0	bl	__Z10GetTextEOLv
00000000001832a4	adrp	x2, 1944 ; 0x91b000
00000000001832a8	add	x2, x2, #0xd2a ; literal pool for: "M  V30 BEGIN BOND"
00000000001832ac	sub	x0, x29, #0x90
00000000001832b0	mov	x1, #0x0
00000000001832b4	bl	0x888d28 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6insertEmPKc
00000000001832b8	ldr	q0, [x0]
00000000001832bc	ldr	x8, [x0, #0x10]
00000000001832c0	stur	x8, [x29, #-0x60]
00000000001832c4	stur	q0, [x29, #-0x70]
00000000001832c8	stp	xzr, xzr, [x0, #0x8]
00000000001832cc	str	xzr, [x0]
00000000001832d0	ldurb	w8, [x29, #-0x59]
00000000001832d4	sxtb	w9, w8
00000000001832d8	ldp	x10, x11, [x29, #-0x70]
00000000001832dc	cmp	w9, #0x0
00000000001832e0	sub	x9, x29, #0x70
00000000001832e4	csel	x1, x10, x9, lt
00000000001832e8	csel	x2, x11, x8, lt
00000000001832ec	mov	x0, x19
00000000001832f0	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000001832f4	ldursb	w8, [x29, #-0x59]
00000000001832f8	tbz	w8, #0x1f, 0x183304
00000000001832fc	ldur	x0, [x29, #-0x70]
0000000000183300	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000183304	ldursb	w8, [x29, #-0x79]
0000000000183308	tbz	w8, #0x1f, 0x183314
000000000018330c	ldur	x0, [x29, #-0x90]
0000000000183310	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000183314	ldp	x25, x26, [x20, #0xb0]
0000000000183318	cmp	x25, x26
000000000018331c	b.eq	0x183888
0000000000183320	adrp	x21, 1938 ; 0x915000
0000000000183324	add	x21, x21, #0x6c1 ; literal pool for: " "
0000000000183328	sub	x22, x29, #0xb0
000000000018332c	sub	x27, x29, #0x90
0000000000183330	mov	w23, #0x128
0000000000183334	ldr	w0, [x25]
0000000000183338	add	x8, sp, #0x48
000000000018333c	mov	x1, #0x0
0000000000183340	bl	__ZN2cs8NumToStrEiPKc
0000000000183344	add	x0, sp, #0x48
0000000000183348	mov	x1, x21
000000000018334c	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
0000000000183350	ldr	q0, [x0]
0000000000183354	ldr	x8, [x0, #0x10]
0000000000183358	str	x8, [sp, #0x70]
000000000018335c	str	q0, [sp, #0x60]
0000000000183360	stp	xzr, xzr, [x0, #0x8]
0000000000183364	str	xzr, [x0]
0000000000183368	ldr	w0, [x25, #0xc]
000000000018336c	add	x8, sp, #0x30
0000000000183370	mov	x1, #0x0
0000000000183374	bl	__ZN2cs8NumToStrEiPKc
0000000000183378	ldrb	w8, [sp, #0x47]
000000000018337c	sxtb	w9, w8
0000000000183380	ldp	x10, x11, [sp, #0x30]
0000000000183384	cmp	w9, #0x0
0000000000183388	add	x9, sp, #0x30
000000000018338c	csel	x1, x10, x9, lt
0000000000183390	csel	x2, x11, x8, lt
0000000000183394	add	x0, sp, #0x60
0000000000183398	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
000000000018339c	ldr	q0, [x0]
00000000001833a0	ldr	x8, [x0, #0x10]
00000000001833a4	str	x8, [sp, #0x90]
00000000001833a8	str	q0, [sp, #0x80]
00000000001833ac	stp	xzr, xzr, [x0, #0x8]
00000000001833b0	str	xzr, [x0]
00000000001833b4	add	x0, sp, #0x80
00000000001833b8	mov	x1, x21
00000000001833bc	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000001833c0	ldr	q0, [x0]
00000000001833c4	ldr	x8, [x0, #0x10]
00000000001833c8	str	x8, [sp, #0xb0]
00000000001833cc	str	q0, [sp, #0xa0]
00000000001833d0	stp	xzr, xzr, [x0, #0x8]
00000000001833d4	str	xzr, [x0]
00000000001833d8	ldr	w0, [x25, #0x4]
00000000001833dc	add	x8, sp, #0x18
00000000001833e0	mov	x1, #0x0
00000000001833e4	bl	__ZN2cs8NumToStrEiPKc
00000000001833e8	ldrb	w8, [sp, #0x2f]
00000000001833ec	sxtb	w9, w8
00000000001833f0	ldp	x10, x11, [sp, #0x18]
00000000001833f4	cmp	w9, #0x0
00000000001833f8	add	x9, sp, #0x18
00000000001833fc	csel	x1, x10, x9, lt
0000000000183400	csel	x2, x11, x8, lt
0000000000183404	add	x0, sp, #0xa0
0000000000183408	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
000000000018340c	ldr	q0, [x0]
0000000000183410	ldr	x8, [x0, #0x10]
0000000000183414	stur	x8, [x29, #-0xa0]
0000000000183418	stur	q0, [x29, #-0xb0]
000000000018341c	stp	xzr, xzr, [x0, #0x8]
0000000000183420	str	xzr, [x0]
0000000000183424	sub	x0, x29, #0xb0
0000000000183428	mov	x1, x21
000000000018342c	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
0000000000183430	ldr	q0, [x0]
0000000000183434	ldr	x8, [x0, #0x10]
0000000000183438	stur	x8, [x29, #-0x80]
000000000018343c	stur	q0, [x29, #-0x90]
0000000000183440	stp	xzr, xzr, [x0, #0x8]
0000000000183444	str	xzr, [x0]
0000000000183448	ldr	w0, [x25, #0x8]
000000000018344c	mov	x8, sp
0000000000183450	mov	x1, #0x0
0000000000183454	bl	__ZN2cs8NumToStrEiPKc
0000000000183458	ldrb	w8, [sp, #0x17]
000000000018345c	sxtb	w9, w8
0000000000183460	ldp	x10, x11, [sp]
0000000000183464	cmp	w9, #0x0
0000000000183468	mov	x9, sp
000000000018346c	csel	x1, x10, x9, lt
0000000000183470	csel	x2, x11, x8, lt
0000000000183474	sub	x0, x29, #0x90
0000000000183478	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
000000000018347c	ldr	q0, [x0]
0000000000183480	ldr	x8, [x0, #0x10]
0000000000183484	stur	x8, [x29, #-0x60]
0000000000183488	stur	q0, [x29, #-0x70]
000000000018348c	stp	xzr, xzr, [x0, #0x8]
0000000000183490	str	xzr, [x0]
0000000000183494	ldrsb	w8, [sp, #0x17]
0000000000183498	tbz	w8, #0x1f, 0x1834a4
000000000018349c	ldr	x0, [sp]
00000000001834a0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001834a4	ldursb	w8, [x29, #-0x79]
00000000001834a8	tbz	w8, #0x1f, 0x1834b4
00000000001834ac	ldur	x0, [x29, #-0x90]
00000000001834b0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001834b4	ldursb	w8, [x29, #-0x99]
00000000001834b8	tbz	w8, #0x1f, 0x1834c4
00000000001834bc	ldur	x0, [x29, #-0xb0]
00000000001834c0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001834c4	ldrsb	w8, [sp, #0x2f]
00000000001834c8	tbz	w8, #0x1f, 0x1834d4
00000000001834cc	ldr	x0, [sp, #0x18]
00000000001834d0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001834d4	ldrsb	w8, [sp, #0xb7]
00000000001834d8	tbz	w8, #0x1f, 0x1834e4
00000000001834dc	ldr	x0, [sp, #0xa0]
00000000001834e0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001834e4	ldrsb	w8, [sp, #0x97]
00000000001834e8	tbz	w8, #0x1f, 0x1834f4
00000000001834ec	ldr	x0, [sp, #0x80]
00000000001834f0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001834f4	ldrsb	w8, [sp, #0x47]
00000000001834f8	tbz	w8, #0x1f, 0x183504
00000000001834fc	ldr	x0, [sp, #0x30]
0000000000183500	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000183504	ldrsb	w8, [sp, #0x77]
0000000000183508	tbz	w8, #0x1f, 0x183514
000000000018350c	ldr	x0, [sp, #0x60]
0000000000183510	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000183514	ldrsb	w8, [sp, #0x5f]
0000000000183518	tbz	w8, #0x1f, 0x183524
000000000018351c	ldr	x0, [sp, #0x48]
0000000000183520	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000183524	ldr	w8, [x25, #0x10]
0000000000183528	adrp	x1, 1944 ; 0x91b000
000000000018352c	add	x1, x1, #0xd3c ; literal pool for: " CFG=1"
0000000000183530	cmp	w8, #0x1
0000000000183534	b.eq	0x18357c
0000000000183538	ldr	w9, [x25, #0xc]
000000000018353c	cmp	w9, #0x1
0000000000183540	b.ne	0x183554
0000000000183544	adrp	x1, 1944 ; 0x91b000
0000000000183548	add	x1, x1, #0xd43 ; literal pool for: " CFG=2"
000000000018354c	cmp	w8, #0x4
0000000000183550	b.eq	0x18357c
0000000000183554	cmp	w9, #0x2
0000000000183558	b.ne	0x18356c
000000000018355c	adrp	x1, 1944 ; 0x91b000
0000000000183560	add	x1, x1, #0xd43 ; literal pool for: " CFG=2"
0000000000183564	cmp	w8, #0x3
0000000000183568	b.eq	0x18357c
000000000018356c	adrp	x1, 1944 ; 0x91b000
0000000000183570	add	x1, x1, #0xd4a ; literal pool for: " CFG=3"
0000000000183574	cmp	w8, #0x6
0000000000183578	b.ne	0x183584
000000000018357c	sub	x0, x29, #0x70
0000000000183580	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
0000000000183584	ldr	w8, [x25, #0x14]
0000000000183588	cmp	w8, #0x1
000000000018358c	b.eq	0x1835a4
0000000000183590	cmp	w8, #0x2
0000000000183594	b.ne	0x1835b4
0000000000183598	adrp	x1, 1944 ; 0x91b000
000000000018359c	add	x1, x1, #0xd59 ; literal pool for: " TOPO=2"
00000000001835a0	b	0x1835ac
00000000001835a4	adrp	x1, 1944 ; 0x91b000
00000000001835a8	add	x1, x1, #0xd51 ; literal pool for: " TOPO=1"
00000000001835ac	sub	x0, x29, #0x70
00000000001835b0	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000001835b4	ldr	w0, [x25, #0x18]
00000000001835b8	cbz	w0, 0x183634
00000000001835bc	sub	x8, x29, #0xb0
00000000001835c0	mov	x1, #0x0
00000000001835c4	bl	__ZN2cs8NumToStrEiPKc
00000000001835c8	sub	x0, x29, #0xb0
00000000001835cc	mov	x1, #0x0
00000000001835d0	adrp	x2, 1944 ; 0x91b000
00000000001835d4	add	x2, x2, #0xd61 ; literal pool for: " RXCTR="
00000000001835d8	bl	0x888d28 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6insertEmPKc
00000000001835dc	ldr	q0, [x0]
00000000001835e0	ldr	x8, [x0, #0x10]
00000000001835e4	stur	x8, [x29, #-0x80]
00000000001835e8	stur	q0, [x29, #-0x90]
00000000001835ec	stp	xzr, xzr, [x0, #0x8]
00000000001835f0	str	xzr, [x0]
00000000001835f4	ldurb	w8, [x29, #-0x79]
00000000001835f8	sxtb	w9, w8
00000000001835fc	ldp	x10, x11, [x29, #-0x90]
0000000000183600	cmp	w9, #0x0
0000000000183604	csel	x1, x10, x27, lt
0000000000183608	csel	x2, x11, x8, lt
000000000018360c	sub	x0, x29, #0x70
0000000000183610	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
0000000000183614	ldursb	w8, [x29, #-0x79]
0000000000183618	tbz	w8, #0x1f, 0x183624
000000000018361c	ldur	x0, [x29, #-0x90]
0000000000183620	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000183624	ldursb	w8, [x29, #-0x99]
0000000000183628	tbz	w8, #0x1f, 0x183634
000000000018362c	ldur	x0, [x29, #-0xb0]
0000000000183630	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000183634	ldrb	w8, [x25, #0x1c]
0000000000183638	cbz	w8, 0x18364c
000000000018363c	sub	x0, x29, #0x70
0000000000183640	adrp	x1, 1944 ; 0x91b000
0000000000183644	add	x1, x1, #0xca7 ; literal pool for: " STBOX=1"
; ... (truncated 297 instructions)
```

### `MDLConnTab::CleanRacRelCollectionNames()`

- **符号原名**：`__ZN10MDLConnTab26CleanRacRelCollectionNamesEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：449 行

```asm
00000000001753dc	sub	sp, sp, #0x1a0
00000000001753e0	stp	x28, x27, [sp, #0x140]
00000000001753e4	stp	x26, x25, [sp, #0x150]
00000000001753e8	stp	x24, x23, [sp, #0x160]
00000000001753ec	stp	x22, x21, [sp, #0x170]
00000000001753f0	stp	x20, x19, [sp, #0x180]
00000000001753f4	stp	x29, x30, [sp, #0x190]
00000000001753f8	add	x29, sp, #0x190
00000000001753fc	adrp	x8, 2095 ; 0x9a4000
0000000000175400	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
0000000000175404	ldr	x8, [x8]
0000000000175408	stur	x8, [x29, #-0x68]
000000000017540c	stp	xzr, xzr, [x29, #-0x98]
0000000000175410	stur	xzr, [x29, #-0x88]
0000000000175414	ldp	x21, x8, [x0, #0x140]
0000000000175418	cmp	x21, x8
000000000017541c	b.eq	0x1759e4
0000000000175420	mov	x20, x0
0000000000175424	add	x19, x0, #0x140
0000000000175428	mov	x25, #0x444d
000000000017542c	movk	x25, #0x564c, lsl #16
0000000000175430	movk	x25, #0x3033, lsl #32
0000000000175434	movk	x25, #0x532f, lsl #48
0000000000175438	mov	x27, #0x4554
000000000017543c	movk	x27, #0x4552, lsl #16
0000000000175440	movk	x27, #0x5f4c, lsl #32
0000000000175444	movk	x27, #0x5246, lsl #48
0000000000175448	mov	x26, #0x465f
000000000017544c	movk	x26, #0x4f52, lsl #16
0000000000175450	movk	x26, #0x544d, lsl #32
0000000000175454	movk	x26, #0x4741, lsl #48
0000000000175458	add	x8, sp, #0x50
000000000017545c	add	x10, x8, #0x90
0000000000175460	add	x9, x8, #0x78
0000000000175464	stp	x9, x10, [sp, #0x40]
0000000000175468	add	x10, x8, #0x60
000000000017546c	add	x9, x8, #0x48
0000000000175470	stp	x9, x10, [sp, #0x30]
0000000000175474	add	x9, x8, #0x30
0000000000175478	add	x8, x8, #0x18
000000000017547c	stp	x8, x9, [sp, #0x20]
0000000000175480	add	x9, x0, #0x180
0000000000175484	add	x8, x0, #0x190
0000000000175488	stp	x9, x8, [sp, #0x8]
000000000017548c	adrp	x28, 1958 ; 0x91b000
0000000000175490	add	x28, x28, #0x847 ; literal pool for: "MDLV30/STERAC"
0000000000175494	adrp	x22, 1958 ; 0x91b000
0000000000175498	add	x22, x22, #0x879 ; literal pool for: "MDLV30/STEREL"
000000000017549c	add	x8, x0, #0x188
00000000001754a0	str	x8, [sp, #0x18]
00000000001754a4	ldrsb	w8, [x21, #0x17]
00000000001754a8	tbnz	w8, #0x1f, 0x1755ec
00000000001754ac	cmp	w8, #0x15
00000000001754b0	b.ne	0x1759b4
00000000001754b4	ldp	x8, x9, [x21]
00000000001754b8	eor	x8, x8, x25
00000000001754bc	mov	x10, #0x4554
00000000001754c0	movk	x10, #0x4152, lsl #16
00000000001754c4	movk	x10, #0x5f43, lsl #32
00000000001754c8	movk	x10, #0x5246, lsl #48
00000000001754cc	eor	x9, x9, x10
00000000001754d0	ldur	x10, [x21, #0xd]
00000000001754d4	eor	x10, x10, x26
00000000001754d8	orr	x8, x8, x9
00000000001754dc	orr	x8, x8, x10
00000000001754e0	cbz	x8, 0x1756cc
00000000001754e4	ldp	x8, x9, [x21]
00000000001754e8	eor	x8, x8, x25
00000000001754ec	eor	x9, x9, x27
00000000001754f0	ldur	x10, [x21, #0xd]
00000000001754f4	eor	x10, x10, x26
00000000001754f8	orr	x9, x8, x9
00000000001754fc	mov	x8, x21
0000000000175500	orr	x9, x9, x10
0000000000175504	cbz	x9, 0x17564c
0000000000175508	ldp	x9, x10, [x8]
000000000017550c	eor	x9, x9, x25
0000000000175510	mov	x11, #0x4554
0000000000175514	movk	x11, #0x4241, lsl #16
0000000000175518	movk	x11, #0x5f53, lsl #32
000000000017551c	movk	x11, #0x5246, lsl #48
0000000000175520	eor	x10, x10, x11
0000000000175524	ldur	x8, [x8, #0xd]
0000000000175528	eor	x8, x8, x26
000000000017552c	orr	x9, x9, x10
0000000000175530	orr	x8, x9, x8
0000000000175534	cbnz	x8, 0x1759b4
0000000000175538	mov	x0, x21
000000000017553c	adrp	x1, 1958 ; 0x91b000
0000000000175540	add	x1, x1, #0x8ab ; literal pool for: "MDLV30/STEABS"
0000000000175544	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
0000000000175548	ldr	x8, [x21, #0x28]
000000000017554c	cbz	x8, 0x1759b4
0000000000175550	sub	x0, x29, #0x80
0000000000175554	adrp	x1, 1958 ; 0x91b000
0000000000175558	add	x1, x1, #0x8b9 ; literal pool for: "MDLV30/TAGABS"
000000000017555c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000175560	add	x2, x21, #0x18
0000000000175564	add	x8, sp, #0x50
0000000000175568	sub	x1, x29, #0x80
000000000017556c	bl	__ZN10MDLConnTab22MakeFragmentCollectionERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERKNS0_3setIiNS0_4lessIiEENS4_IiEEEE
0000000000175570	sub	x0, x29, #0x98
0000000000175574	add	x1, sp, #0x50
0000000000175578	bl	__ZNSt3__16vectorI20MDLConnTabCollectionNS_9allocatorIS1_EEE9push_backB8ue170006EOS1_
000000000017557c	ldr	x1, [sp, #0xe8]
0000000000175580	ldr	x0, [sp, #0x48]
0000000000175584	bl	__ZNSt3__16__treeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_4lessIS6_EENS4_IS6_EEE7destroyEPNS_11__tree_nodeIS6_PvEE
0000000000175588	ldr	x1, [sp, #0xd0]
000000000017558c	ldr	x0, [sp, #0x40]
0000000000175590	bl	__ZNSt3__16__treeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_4lessIS6_EENS4_IS6_EEE7destroyEPNS_11__tree_nodeIS6_PvEE
0000000000175594	ldr	x1, [sp, #0xb8]
0000000000175598	ldr	x0, [sp, #0x38]
000000000017559c	bl	__ZNSt3__16__treeIiNS_4lessIiEENS_9allocatorIiEEE7destroyEPNS_11__tree_nodeIiPvEE
00000000001755a0	ldr	x1, [sp, #0xa0]
00000000001755a4	ldr	x0, [sp, #0x30]
00000000001755a8	bl	__ZNSt3__16__treeIiNS_4lessIiEENS_9allocatorIiEEE7destroyEPNS_11__tree_nodeIiPvEE
00000000001755ac	ldr	x1, [sp, #0x88]
00000000001755b0	ldr	x0, [sp, #0x28]
00000000001755b4	bl	__ZNSt3__16__treeIiNS_4lessIiEENS_9allocatorIiEEE7destroyEPNS_11__tree_nodeIiPvEE
00000000001755b8	ldr	x1, [sp, #0x70]
00000000001755bc	ldr	x0, [sp, #0x20]
00000000001755c0	bl	__ZNSt3__16__treeIiNS_4lessIiEENS_9allocatorIiEEE7destroyEPNS_11__tree_nodeIiPvEE
00000000001755c4	ldrsb	w8, [sp, #0x67]
00000000001755c8	tbz	w8, #0x1f, 0x1755d4
00000000001755cc	ldr	x0, [sp, #0x50]
00000000001755d0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001755d4	ldursb	w8, [x29, #-0x69]
00000000001755d8	tbz	w8, #0x1f, 0x1755e4
00000000001755dc	ldur	x0, [x29, #-0x80]
00000000001755e0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001755e4	ldr	x8, [sp, #0x8]
00000000001755e8	b	0x1759a8
00000000001755ec	ldr	x8, [x21, #0x8]
00000000001755f0	cmp	x8, #0x15
00000000001755f4	b.ne	0x1759b4
00000000001755f8	ldr	x8, [x21]
00000000001755fc	ldp	x9, x10, [x8]
0000000000175600	eor	x9, x9, x25
0000000000175604	mov	x11, #0x4554
0000000000175608	movk	x11, #0x4152, lsl #16
000000000017560c	movk	x11, #0x5f43, lsl #32
0000000000175610	movk	x11, #0x5246, lsl #48
0000000000175614	eor	x10, x10, x11
0000000000175618	ldur	x11, [x8, #0xd]
000000000017561c	eor	x11, x11, x26
0000000000175620	orr	x9, x9, x10
0000000000175624	orr	x9, x9, x11
0000000000175628	cbz	x9, 0x1756cc
000000000017562c	ldp	x9, x10, [x8]
0000000000175630	eor	x9, x9, x25
0000000000175634	eor	x10, x10, x27
0000000000175638	ldur	x11, [x8, #0xd]
000000000017563c	eor	x11, x11, x26
0000000000175640	orr	x9, x9, x10
0000000000175644	orr	x9, x9, x11
0000000000175648	cbnz	x9, 0x175508
000000000017564c	mov	w23, #0x1
0000000000175650	sub	x8, x29, #0x80
0000000000175654	mov	x0, x23
0000000000175658	mov	x1, #0x0
000000000017565c	bl	__ZN2cs8NumToStrEiPKc
0000000000175660	sub	x0, x29, #0x80
0000000000175664	mov	x1, #0x0
0000000000175668	mov	x2, x22
000000000017566c	bl	0x888d28 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6insertEmPKc
0000000000175670	ldr	q0, [x0]
0000000000175674	ldr	x8, [x0, #0x10]
0000000000175678	str	x8, [sp, #0x60]
000000000017567c	str	q0, [sp, #0x50]
0000000000175680	stp	xzr, xzr, [x0, #0x8]
0000000000175684	str	xzr, [x0]
0000000000175688	add	x1, sp, #0x50
000000000017568c	mov	x0, x20
0000000000175690	bl	__ZN10MDLConnTab13HasCollectionERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000175694	mov	x24, x0
0000000000175698	ldrsb	w8, [sp, #0x67]
000000000017569c	tbz	w8, #0x1f, 0x1756a8
00000000001756a0	ldr	x0, [sp, #0x50]
00000000001756a4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001756a8	ldursb	w8, [x29, #-0x69]
00000000001756ac	tbz	w8, #0x1f, 0x1756b8
00000000001756b0	ldur	x0, [x29, #-0x80]
00000000001756b4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001756b8	tbz	w24, #0x0, 0x17587c
00000000001756bc	add	w23, w23, #0x1
00000000001756c0	cmp	w23, #0x3e8
00000000001756c4	b.ne	0x175650
00000000001756c8	b	0x175908
00000000001756cc	mov	w23, #0x1
00000000001756d0	sub	x8, x29, #0x80
00000000001756d4	mov	x0, x23
00000000001756d8	mov	x1, #0x0
00000000001756dc	bl	__ZN2cs8NumToStrEiPKc
00000000001756e0	sub	x0, x29, #0x80
00000000001756e4	mov	x1, #0x0
00000000001756e8	mov	x2, x28
00000000001756ec	bl	0x888d28 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6insertEmPKc
00000000001756f0	ldr	q0, [x0]
00000000001756f4	ldr	x8, [x0, #0x10]
00000000001756f8	str	x8, [sp, #0x60]
00000000001756fc	str	q0, [sp, #0x50]
0000000000175700	stp	xzr, xzr, [x0, #0x8]
0000000000175704	str	xzr, [x0]
0000000000175708	add	x1, sp, #0x50
000000000017570c	mov	x0, x20
0000000000175710	bl	__ZN10MDLConnTab13HasCollectionERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000175714	mov	x24, x0
0000000000175718	ldrsb	w8, [sp, #0x67]
000000000017571c	tbz	w8, #0x1f, 0x175728
0000000000175720	ldr	x0, [sp, #0x50]
0000000000175724	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000175728	ldursb	w8, [x29, #-0x69]
000000000017572c	tbz	w8, #0x1f, 0x175738
0000000000175730	ldur	x0, [x29, #-0x80]
0000000000175734	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000175738	tbz	w24, #0x0, 0x17574c
000000000017573c	add	w23, w23, #0x1
0000000000175740	cmp	w23, #0x3e8
0000000000175744	b.ne	0x1756d0
0000000000175748	b	0x1757d8
000000000017574c	add	x8, sp, #0x50
0000000000175750	mov	x0, x23
0000000000175754	mov	x1, #0x0
0000000000175758	bl	__ZN2cs8NumToStrEiPKc
000000000017575c	add	x0, sp, #0x50
0000000000175760	mov	x1, #0x0
0000000000175764	mov	x2, x28
0000000000175768	bl	0x888d28 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6insertEmPKc
000000000017576c	sub	x9, x29, #0x80
0000000000175770	ldp	x23, x8, [x0]
0000000000175774	stur	x8, [x29, #-0x80]
0000000000175778	ldur	x8, [x0, #0xf]
000000000017577c	stur	x8, [x9, #0x7]
0000000000175780	sub	x27, x29, #0x80
0000000000175784	ldrb	w24, [x0, #0x17]
0000000000175788	stp	xzr, xzr, [x0, #0x8]
000000000017578c	str	xzr, [x0]
0000000000175790	ldrsb	w8, [x21, #0x17]
0000000000175794	tbz	w8, #0x1f, 0x1757a0
0000000000175798	ldr	x0, [x21]
000000000017579c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001757a0	str	x23, [x21]
00000000001757a4	ldur	x8, [x29, #-0x80]
00000000001757a8	str	x8, [x21, #0x8]
00000000001757ac	ldur	x8, [x27, #0x7]
00000000001757b0	stur	x8, [x21, #0xf]
00000000001757b4	strb	w24, [x21, #0x17]
00000000001757b8	ldrsb	w8, [sp, #0x67]
00000000001757bc	tbz	w8, #0x1f, 0x1757c8
00000000001757c0	ldr	x0, [sp, #0x50]
; ... (truncated 199 instructions)
```

### `MDLConnTab::ReadDataSGroup(CDXObject const&, MDLConnTabSGroup&, CDXChemicalProperty const*, CDXText const&)`

- **符号原名**：`__ZN10MDLConnTab14ReadDataSGroupERK9CDXObjectR16MDLConnTabSGroupPK19CDXChemicalPropertyRK7CDXText`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：445 行

```asm
0000000000174a60	sub	sp, sp, #0x110
0000000000174a64	stp	x28, x27, [sp, #0xb0]
0000000000174a68	stp	x26, x25, [sp, #0xc0]
0000000000174a6c	stp	x24, x23, [sp, #0xd0]
0000000000174a70	stp	x22, x21, [sp, #0xe0]
0000000000174a74	stp	x20, x19, [sp, #0xf0]
0000000000174a78	stp	x29, x30, [sp, #0x100]
0000000000174a7c	add	x29, sp, #0x100
0000000000174a80	mov	x22, x4
0000000000174a84	mov	x24, x3
0000000000174a88	mov	x19, x2
0000000000174a8c	mov	x25, x1
0000000000174a90	mov	x21, x0
0000000000174a94	mov	w8, #0xc
0000000000174a98	str	w8, [x2, #0x8]
0000000000174a9c	cbz	x3, 0x174aa8
0000000000174aa0	ldrb	w8, [x24, #0x49]
0000000000174aa4	strb	w8, [x19, #0x19]
0000000000174aa8	mov	x0, x22
0000000000174aac	bl	__ZNK7CDXText7GetTextEv
0000000000174ab0	ldrsb	w8, [x0, #0x17]
0000000000174ab4	ldr	x9, [x0]
0000000000174ab8	cmp	w8, #0x0
0000000000174abc	csel	x1, x9, x0, lt
0000000000174ac0	add	x0, sp, #0x60
0000000000174ac4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000174ac8	add	x0, sp, #0x60
0000000000174acc	mov	x1, #0x0
0000000000174ad0	bl	__ZN2cs12str_trimLeftERNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEPKc
0000000000174ad4	mov	x0, x22
0000000000174ad8	bl	__ZN21CDXAttachedDataHelper22ReadQueryOperatorIndexERK7CDXText
0000000000174adc	str	w0, [sp, #0x14]
0000000000174ae0	mov	x0, x22
0000000000174ae4	bl	__ZN21CDXAttachedDataHelper15ReadTagPositionERK7CDXText
0000000000174ae8	str	w0, [sp, #0x10]
0000000000174aec	stp	xzr, xzr, [sp, #0x48]
0000000000174af0	str	xzr, [sp, #0x58]
0000000000174af4	cbz	x24, 0x174c68
0000000000174af8	add	x1, x24, #0x30
0000000000174afc	add	x0, x19, #0xc0
0000000000174b00	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
0000000000174b04	add	x8, sp, #0x80
0000000000174b08	mov	x0, x24
0000000000174b0c	mov	x1, x25
0000000000174b10	bl	__Z30GetAllObjectTagsOnBasisObjectsRK19CDXChemicalPropertyRK9CDXObject
0000000000174b14	ldp	x25, x20, [sp, #0x80]
0000000000174b18	cmp	x25, x20
0000000000174b1c	b.eq	0x174c54
0000000000174b20	mov	x28, #0x7461
0000000000174b24	movk	x28, #0x6174, lsl #16
0000000000174b28	movk	x28, #0x6863, lsl #32
0000000000174b2c	movk	x28, #0x6465, lsl #48
0000000000174b30	mov	w23, #0x6144
0000000000174b34	movk	w23, #0x6174, lsl #16
0000000000174b38	adrp	x26, 2145 ; 0x9d5000
0000000000174b3c	add	x26, x26, #0x3e0
0000000000174b40	adrp	x27, 2129 ; 0x9c5000
0000000000174b44	add	x27, x27, #0xd90
0000000000174b48	ldrb	w8, [sp, #0x5f]
0000000000174b4c	sxtb	w9, w8
0000000000174b50	ldr	x10, [sp, #0x50]
0000000000174b54	cmp	w9, #0x0
0000000000174b58	csel	x8, x10, x8, lt
0000000000174b5c	cbnz	x8, 0x174c50
0000000000174b60	ldr	x8, [x25]
0000000000174b64	add	x9, x8, #0x140
0000000000174b68	ldrsb	w10, [x8, #0x157]
0000000000174b6c	tbnz	w10, #0x1f, 0x174b7c
0000000000174b70	cmp	w10, #0xc
0000000000174b74	b.eq	0x174b8c
0000000000174b78	b	0x174c44
0000000000174b7c	ldr	x10, [x8, #0x148]
0000000000174b80	cmp	x10, #0xc
0000000000174b84	b.ne	0x174c44
0000000000174b88	ldr	x9, [x9]
0000000000174b8c	ldr	x10, [x9]
0000000000174b90	eor	x10, x10, x28
0000000000174b94	ldr	w9, [x9, #0x8]
0000000000174b98	eor	x9, x9, x23
0000000000174b9c	orr	x9, x10, x9
0000000000174ba0	cbnz	x9, 0x174c44
0000000000174ba4	ldr	w9, [x8, #0x15c]
0000000000174ba8	ldr	w10, [x24, #0x8]
0000000000174bac	cmp	w9, w10
0000000000174bb0	b.ne	0x174c44
0000000000174bb4	ldr	x8, [x8, #0x10]
0000000000174bb8	cbz	x8, 0x174c44
0000000000174bbc	stp	x22, x21, [sp]
0000000000174bc0	ldr	x21, [x8, #0x8]
0000000000174bc4	add	x22, x8, #0x10
0000000000174bc8	cmp	x21, x22
0000000000174bcc	b.eq	0x174c24
0000000000174bd0	ldr	x0, [x21, #0x28]
0000000000174bd4	cbz	x0, 0x174bec
0000000000174bd8	mov	x1, x26
0000000000174bdc	mov	x2, x27
0000000000174be0	mov	x3, #0x0
0000000000174be4	bl	0x889340 ; symbol stub for: ___dynamic_cast
0000000000174be8	cbnz	x0, 0x174c2c
0000000000174bec	ldr	x9, [x21, #0x8]
0000000000174bf0	cbz	x9, 0x174c04
0000000000174bf4	mov	x8, x9
0000000000174bf8	ldr	x9, [x9]
0000000000174bfc	cbnz	x9, 0x174bf4
0000000000174c00	b	0x174c18
0000000000174c04	ldr	x8, [x21, #0x10]
0000000000174c08	ldr	x9, [x8]
0000000000174c0c	cmp	x9, x21
0000000000174c10	mov	x21, x8
0000000000174c14	b.ne	0x174c04
0000000000174c18	mov	x21, x8
0000000000174c1c	cmp	x8, x22
0000000000174c20	b.ne	0x174bd0
0000000000174c24	ldp	x22, x21, [sp]
0000000000174c28	b	0x174c44
0000000000174c2c	bl	__ZNK7CDXText7GetTextEv
0000000000174c30	mov	x1, x0
0000000000174c34	ldp	x22, x21, [sp]
0000000000174c38	add	x0, sp, #0x48
0000000000174c3c	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
0000000000174c40	ldr	x20, [sp, #0x88]
0000000000174c44	add	x25, x25, #0x8
0000000000174c48	cmp	x25, x20
0000000000174c4c	b.ne	0x174b48
0000000000174c50	ldr	x25, [sp, #0x80]
0000000000174c54	cbz	x25, 0x174c78
0000000000174c58	str	x25, [sp, #0x88]
0000000000174c5c	mov	x0, x25
0000000000174c60	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000174c64	b	0x174c78
0000000000174c68	add	x0, x19, #0xc0
0000000000174c6c	adrp	x1, 1957 ; 0x919000
0000000000174c70	add	x1, x1, #0x1d4 ; literal pool for: "Text"
0000000000174c74	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
0000000000174c78	add	x8, sp, #0x80
0000000000174c7c	add	x0, sp, #0x60
0000000000174c80	add	x2, sp, #0x48
0000000000174c84	ldr	w1, [sp, #0x14]
0000000000174c88	bl	__ZN21CDXAttachedDataHelper22GetDataFromDisplayTextERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEiS8_
0000000000174c8c	ldrsb	w8, [sp, #0x77]
0000000000174c90	tbz	w8, #0x1f, 0x174c9c
0000000000174c94	ldr	x0, [sp, #0x60]
0000000000174c98	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000174c9c	ldr	q0, [sp, #0x80]
0000000000174ca0	str	q0, [sp, #0x60]
0000000000174ca4	ldr	x8, [sp, #0x90]
0000000000174ca8	str	x8, [sp, #0x70]
0000000000174cac	add	x0, sp, #0x60
0000000000174cb0	mov	x1, #0x0
0000000000174cb4	bl	__ZN2cs12str_trimLeftERNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEPKc
0000000000174cb8	mov	x26, #-0x5555555555555556
0000000000174cbc	movk	x26, #0xaaa, lsl #48
0000000000174cc0	add	x24, x19, #0x148
0000000000174cc4	add	x25, x19, #0x158
0000000000174cc8	mov	x23, #-0x5555555555555556
0000000000174ccc	movk	x23, #0xaaab
0000000000174cd0	mov	x27, #0x5555555555555555
0000000000174cd4	movk	x27, #0x555, lsl #48
0000000000174cd8	mov	w28, #0x18
0000000000174cdc	ldrsb	w9, [sp, #0x77]
0000000000174ce0	and	x8, x9, #0xff
0000000000174ce4	tbnz	w9, #0x1f, 0x174cf4
0000000000174ce8	cmp	w8, #0x46
0000000000174cec	b.hs	0x174d00
0000000000174cf0	b	0x174e20
0000000000174cf4	ldr	x9, [sp, #0x68]
0000000000174cf8	cmp	x9, #0x45
0000000000174cfc	b.ls	0x174e24
0000000000174d00	add	x0, sp, #0x30
0000000000174d04	add	x1, sp, #0x60
0000000000174d08	add	x4, sp, #0x80
0000000000174d0c	mov	x2, #0x0
0000000000174d10	mov	w3, #0x45
0000000000174d14	bl	0x888da0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2ERKS5_mmRKS4_
0000000000174d18	ldp	x9, x8, [x19, #0x150]
0000000000174d1c	cmp	x9, x8
0000000000174d20	b.hs	0x174d40
0000000000174d24	ldr	q0, [sp, #0x30]
0000000000174d28	ldr	x8, [sp, #0x40]
0000000000174d2c	str	x8, [x9, #0x10]
0000000000174d30	str	q0, [x9]
0000000000174d34	add	x8, x9, #0x18
0000000000174d38	str	x8, [x19, #0x150]
0000000000174d3c	b	0x174de4
0000000000174d40	ldr	x10, [x24]
0000000000174d44	sub	x9, x9, x10
0000000000174d48	asr	x9, x9, #3
0000000000174d4c	mul	x20, x9, x23
0000000000174d50	add	x9, x20, #0x1
0000000000174d54	cmp	x9, x26
0000000000174d58	b.hi	0x174fd8
0000000000174d5c	sub	x8, x8, x10
0000000000174d60	asr	x8, x8, #3
0000000000174d64	mul	x8, x8, x23
0000000000174d68	lsl	x10, x8, #1
0000000000174d6c	cmp	x10, x9
0000000000174d70	csel	x9, x10, x9, hi
0000000000174d74	cmp	x8, x27
0000000000174d78	csel	x1, x9, x26, lo
0000000000174d7c	str	x25, [sp, #0xa0]
0000000000174d80	cbz	x1, 0x174d90
0000000000174d84	mov	x0, x25
0000000000174d88	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorINS_12basic_stringIcNS_11char_traitsIcEENS1_IcEEEEEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERSA_m
0000000000174d8c	b	0x174d94
0000000000174d90	mov	x0, #0x0
0000000000174d94	madd	x8, x20, x28, x0
0000000000174d98	stp	x0, x8, [sp, #0x80]
0000000000174d9c	madd	x9, x1, x28, x0
0000000000174da0	str	x9, [sp, #0x98]
0000000000174da4	ldr	q0, [sp, #0x30]
0000000000174da8	ldr	x9, [sp, #0x40]
0000000000174dac	str	x9, [x8, #0x10]
0000000000174db0	str	q0, [x8], #0x18
0000000000174db4	stp	xzr, xzr, [sp, #0x38]
0000000000174db8	str	xzr, [sp, #0x30]
0000000000174dbc	str	x8, [sp, #0x90]
0000000000174dc0	add	x1, sp, #0x80
0000000000174dc4	mov	x0, x24
0000000000174dc8	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE26__swap_out_circular_bufferERNS_14__split_bufferIS6_RS7_EE
0000000000174dcc	add	x0, sp, #0x80
0000000000174dd0	bl	__ZNSt3__114__split_bufferINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEERNS4_IS6_EEED2Ev
0000000000174dd4	ldrsb	w8, [sp, #0x47]
0000000000174dd8	tbz	w8, #0x1f, 0x174de4
0000000000174ddc	ldr	x0, [sp, #0x30]
0000000000174de0	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000174de4	add	x0, sp, #0x80
0000000000174de8	add	x1, sp, #0x60
0000000000174dec	add	x4, sp, #0x30
0000000000174df0	mov	w2, #0x45
0000000000174df4	mov	x3, #-0x1
0000000000174df8	bl	0x888da0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2ERKS5_mmRKS4_
0000000000174dfc	ldrsb	w8, [sp, #0x77]
0000000000174e00	tbz	w8, #0x1f, 0x174e0c
0000000000174e04	ldr	x0, [sp, #0x60]
0000000000174e08	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000174e0c	ldr	q0, [sp, #0x80]
0000000000174e10	str	q0, [sp, #0x60]
0000000000174e14	ldr	x8, [sp, #0x90]
0000000000174e18	str	x8, [sp, #0x70]
0000000000174e1c	b	0x174cdc
0000000000174e20	mov	x9, x8
0000000000174e24	cbz	x9, 0x174e90
0000000000174e28	ldrb	w9, [x19, #0x127]
0000000000174e2c	sxtb	w10, w9
0000000000174e30	ldr	x11, [x19, #0x118]
0000000000174e34	cmp	w10, #0x0
0000000000174e38	csel	x9, x11, x9, lt
0000000000174e3c	cbz	x9, 0x174e48
0000000000174e40	mov	w9, #0x46
0000000000174e44	strb	w9, [x19, #0xd8]
; ... (truncated 195 instructions)
```

### `MDLConnTab::ConnTabV3000ToString() const`

- **符号原名**：`__ZNK10MDLConnTab20ConnTabV3000ToStringEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：435 行

```asm
0000000000182994	sub	sp, sp, #0xd0
0000000000182998	stp	x22, x21, [sp, #0xa0]
000000000018299c	stp	x20, x19, [sp, #0xb0]
00000000001829a0	stp	x29, x30, [sp, #0xc0]
00000000001829a4	add	x29, sp, #0xc0
00000000001829a8	mov	x20, x0
00000000001829ac	mov	x19, x8
00000000001829b0	sub	x8, x29, #0x38
00000000001829b4	bl	__Z10GetTextEOLv
00000000001829b8	adrp	x2, 1945 ; 0x91b000
00000000001829bc	add	x2, x2, #0xc3b ; literal pool for: "M  V30 BEGIN CTAB"
00000000001829c0	sub	x0, x29, #0x38
00000000001829c4	mov	x1, #0x0
00000000001829c8	bl	0x888d28 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6insertEmPKc
00000000001829cc	ldr	q0, [x0]
00000000001829d0	ldr	x8, [x0, #0x10]
00000000001829d4	str	x8, [x19, #0x10]
00000000001829d8	str	q0, [x19]
00000000001829dc	stp	xzr, xzr, [x0, #0x8]
00000000001829e0	str	xzr, [x0]
00000000001829e4	ldursb	w8, [x29, #-0x21]
00000000001829e8	tbz	w8, #0x1f, 0x1829f4
00000000001829ec	ldur	x0, [x29, #-0x38]
00000000001829f0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001829f4	stp	xzr, xzr, [x29, #-0x38]
00000000001829f8	stur	xzr, [x29, #-0x28]
00000000001829fc	adrp	x1, 1942 ; 0x918000
0000000000182a00	add	x1, x1, #0x5a4 ; literal pool for: "M  V30 COUNTS "
0000000000182a04	sub	x21, x29, #0x50
0000000000182a08	sub	x0, x29, #0x50
0000000000182a0c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000182a10	ldurb	w8, [x29, #-0x39]
0000000000182a14	sxtb	w9, w8
0000000000182a18	ldp	x10, x11, [x29, #-0x50]
0000000000182a1c	cmp	w9, #0x0
0000000000182a20	csel	x1, x10, x21, lt
0000000000182a24	csel	x2, x11, x8, lt
0000000000182a28	mov	x0, x19
0000000000182a2c	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
0000000000182a30	ldursb	w8, [x29, #-0x39]
0000000000182a34	tbz	w8, #0x1f, 0x182a40
0000000000182a38	ldur	x0, [x29, #-0x50]
0000000000182a3c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000182a40	ldr	w0, [x20, #0x88]
0000000000182a44	add	x8, sp, #0x50
0000000000182a48	mov	x1, #0x0
0000000000182a4c	bl	__ZN2cs8NumToStrEjPKc
0000000000182a50	adrp	x1, 1939 ; 0x915000
0000000000182a54	add	x1, x1, #0x6c1 ; literal pool for: " "
0000000000182a58	add	x0, sp, #0x50
0000000000182a5c	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
0000000000182a60	ldr	q0, [x0]
0000000000182a64	ldr	x8, [x0, #0x10]
0000000000182a68	stur	x8, [x29, #-0x40]
0000000000182a6c	stur	q0, [x29, #-0x50]
0000000000182a70	stp	xzr, xzr, [x0, #0x8]
0000000000182a74	str	xzr, [x0]
0000000000182a78	ldurb	w8, [x29, #-0x39]
0000000000182a7c	sxtb	w9, w8
0000000000182a80	ldp	x10, x11, [x29, #-0x50]
0000000000182a84	cmp	w9, #0x0
0000000000182a88	sub	x9, x29, #0x50
0000000000182a8c	csel	x1, x10, x9, lt
0000000000182a90	csel	x2, x11, x8, lt
0000000000182a94	mov	x0, x19
0000000000182a98	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
0000000000182a9c	ldursb	w8, [x29, #-0x39]
0000000000182aa0	tbz	w8, #0x1f, 0x182aac
0000000000182aa4	ldur	x0, [x29, #-0x50]
0000000000182aa8	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000182aac	ldrsb	w8, [sp, #0x67]
0000000000182ab0	tbz	w8, #0x1f, 0x182abc
0000000000182ab4	ldr	x0, [sp, #0x50]
0000000000182ab8	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000182abc	ldr	w0, [x20, #0x90]
0000000000182ac0	add	x8, sp, #0x50
0000000000182ac4	mov	x1, #0x0
0000000000182ac8	bl	__ZN2cs8NumToStrEjPKc
0000000000182acc	adrp	x1, 1939 ; 0x915000
0000000000182ad0	add	x1, x1, #0x6c1 ; literal pool for: " "
0000000000182ad4	add	x0, sp, #0x50
0000000000182ad8	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
0000000000182adc	ldr	q0, [x0]
0000000000182ae0	ldr	x8, [x0, #0x10]
0000000000182ae4	stur	x8, [x29, #-0x40]
0000000000182ae8	stur	q0, [x29, #-0x50]
0000000000182aec	stp	xzr, xzr, [x0, #0x8]
0000000000182af0	str	xzr, [x0]
0000000000182af4	ldurb	w8, [x29, #-0x39]
0000000000182af8	sxtb	w9, w8
0000000000182afc	ldp	x10, x11, [x29, #-0x50]
0000000000182b00	cmp	w9, #0x0
0000000000182b04	sub	x9, x29, #0x50
0000000000182b08	csel	x1, x10, x9, lt
0000000000182b0c	csel	x2, x11, x8, lt
0000000000182b10	mov	x0, x19
0000000000182b14	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
0000000000182b18	ldursb	w8, [x29, #-0x39]
0000000000182b1c	tbz	w8, #0x1f, 0x182b28
0000000000182b20	ldur	x0, [x29, #-0x50]
0000000000182b24	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000182b28	ldrsb	w8, [sp, #0x67]
0000000000182b2c	tbz	w8, #0x1f, 0x182b38
0000000000182b30	ldr	x0, [sp, #0x50]
0000000000182b34	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000182b38	ldp	x9, x8, [x20, #0x110]
0000000000182b3c	sub	x8, x8, x9
0000000000182b40	lsr	x8, x8, #3
0000000000182b44	mov	w9, #0xb587
0000000000182b48	movk	w9, #0x586f, lsl #16
0000000000182b4c	mul	w0, w8, w9
0000000000182b50	add	x8, sp, #0x50
0000000000182b54	mov	x1, #0x0
0000000000182b58	bl	__ZN2cs8NumToStrEjPKc
0000000000182b5c	adrp	x1, 1939 ; 0x915000
0000000000182b60	add	x1, x1, #0x6c1 ; literal pool for: " "
0000000000182b64	add	x0, sp, #0x50
0000000000182b68	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
0000000000182b6c	ldr	q0, [x0]
0000000000182b70	ldr	x8, [x0, #0x10]
0000000000182b74	stur	x8, [x29, #-0x40]
0000000000182b78	stur	q0, [x29, #-0x50]
0000000000182b7c	stp	xzr, xzr, [x0, #0x8]
0000000000182b80	str	xzr, [x0]
0000000000182b84	ldurb	w8, [x29, #-0x39]
0000000000182b88	sxtb	w9, w8
0000000000182b8c	ldp	x10, x11, [x29, #-0x50]
0000000000182b90	cmp	w9, #0x0
0000000000182b94	sub	x9, x29, #0x50
0000000000182b98	csel	x1, x10, x9, lt
0000000000182b9c	csel	x2, x11, x8, lt
0000000000182ba0	mov	x0, x19
0000000000182ba4	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
0000000000182ba8	ldursb	w8, [x29, #-0x39]
0000000000182bac	tbz	w8, #0x1f, 0x182bb8
0000000000182bb0	ldur	x0, [x29, #-0x50]
0000000000182bb4	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000182bb8	ldrsb	w8, [sp, #0x67]
0000000000182bbc	tbz	w8, #0x1f, 0x182bc8
0000000000182bc0	ldr	x0, [sp, #0x50]
0000000000182bc4	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000182bc8	ldp	x9, x8, [x20, #0x128]
0000000000182bcc	sub	x8, x8, x9
0000000000182bd0	lsr	x8, x8, #3
0000000000182bd4	mov	w9, #0x4ec5
0000000000182bd8	movk	w9, #0xc4ec, lsl #16
0000000000182bdc	mul	w0, w8, w9
0000000000182be0	add	x8, sp, #0x18
0000000000182be4	mov	x1, #0x0
0000000000182be8	bl	__ZN2cs8NumToStrEjPKc
0000000000182bec	adrp	x1, 1939 ; 0x915000
0000000000182bf0	add	x1, x1, #0x6c1 ; literal pool for: " "
0000000000182bf4	add	x0, sp, #0x18
0000000000182bf8	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
0000000000182bfc	ldr	q0, [x0]
0000000000182c00	ldr	x8, [x0, #0x10]
0000000000182c04	str	x8, [sp, #0x40]
0000000000182c08	str	q0, [sp, #0x30]
0000000000182c0c	stp	xzr, xzr, [x0, #0x8]
0000000000182c10	str	xzr, [x0]
0000000000182c14	mov	x0, x20
0000000000182c18	bl	__ZNK10MDLConnTab8IsChiralEv
0000000000182c1c	adrp	x8, 1942 ; 0x918000
0000000000182c20	add	x8, x8, #0x62e ; literal pool for: "0"
0000000000182c24	adrp	x9, 1941 ; 0x917000
0000000000182c28	add	x9, x9, #0x987 ; literal pool for: "1"
0000000000182c2c	cmp	w0, #0x0
0000000000182c30	csel	x1, x9, x8, ne
0000000000182c34	add	x0, sp, #0x30
0000000000182c38	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
0000000000182c3c	ldr	q0, [x0]
0000000000182c40	ldr	x8, [x0, #0x10]
0000000000182c44	str	x8, [sp, #0x60]
0000000000182c48	str	q0, [sp, #0x50]
0000000000182c4c	stp	xzr, xzr, [x0, #0x8]
0000000000182c50	str	xzr, [x0]
0000000000182c54	mov	x21, sp
0000000000182c58	mov	x8, sp
0000000000182c5c	bl	__Z10GetTextEOLv
0000000000182c60	ldrb	w8, [sp, #0x17]
0000000000182c64	sxtb	w9, w8
0000000000182c68	ldp	x10, x11, [sp]
0000000000182c6c	cmp	w9, #0x0
0000000000182c70	csel	x1, x10, x21, lt
0000000000182c74	csel	x2, x11, x8, lt
0000000000182c78	add	x0, sp, #0x50
0000000000182c7c	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
0000000000182c80	ldr	q0, [x0]
0000000000182c84	ldr	x8, [x0, #0x10]
0000000000182c88	stur	x8, [x29, #-0x40]
0000000000182c8c	stur	q0, [x29, #-0x50]
0000000000182c90	stp	xzr, xzr, [x0, #0x8]
0000000000182c94	str	xzr, [x0]
0000000000182c98	ldurb	w8, [x29, #-0x39]
0000000000182c9c	sxtb	w9, w8
0000000000182ca0	ldp	x10, x11, [x29, #-0x50]
0000000000182ca4	cmp	w9, #0x0
0000000000182ca8	sub	x9, x29, #0x50
0000000000182cac	csel	x1, x10, x9, lt
0000000000182cb0	csel	x2, x11, x8, lt
0000000000182cb4	mov	x0, x19
0000000000182cb8	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
0000000000182cbc	ldursb	w8, [x29, #-0x39]
0000000000182cc0	tbz	w8, #0x1f, 0x182ccc
0000000000182cc4	ldur	x0, [x29, #-0x50]
0000000000182cc8	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000182ccc	ldrsb	w8, [sp, #0x17]
0000000000182cd0	tbz	w8, #0x1f, 0x182cdc
0000000000182cd4	ldr	x0, [sp]
0000000000182cd8	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000182cdc	ldrsb	w8, [sp, #0x67]
0000000000182ce0	tbz	w8, #0x1f, 0x182cec
0000000000182ce4	ldr	x0, [sp, #0x50]
0000000000182ce8	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000182cec	ldrsb	w8, [sp, #0x47]
0000000000182cf0	tbz	w8, #0x1f, 0x182cfc
0000000000182cf4	ldr	x0, [sp, #0x30]
0000000000182cf8	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000182cfc	ldrsb	w8, [sp, #0x2f]
0000000000182d00	tbz	w8, #0x1f, 0x182d0c
0000000000182d04	ldr	x0, [sp, #0x18]
0000000000182d08	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000182d0c	sub	x21, x29, #0x50
0000000000182d10	sub	x8, x29, #0x50
0000000000182d14	sub	x1, x29, #0x38
0000000000182d18	mov	x0, x20
0000000000182d1c	bl	__ZNK10MDLConnTab12DoV3000AtomsERNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000182d20	ldurb	w8, [x29, #-0x39]
0000000000182d24	sxtb	w9, w8
0000000000182d28	ldp	x10, x11, [x29, #-0x50]
0000000000182d2c	cmp	w9, #0x0
0000000000182d30	csel	x1, x10, x21, lt
0000000000182d34	csel	x2, x11, x8, lt
0000000000182d38	mov	x0, x19
0000000000182d3c	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
0000000000182d40	ldursb	w8, [x29, #-0x39]
0000000000182d44	tbz	w8, #0x1f, 0x182d50
0000000000182d48	ldur	x0, [x29, #-0x50]
0000000000182d4c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000182d50	sub	x21, x29, #0x50
0000000000182d54	sub	x8, x29, #0x50
0000000000182d58	mov	x0, x20
0000000000182d5c	bl	__ZNK10MDLConnTab12DoV3000BondsEv
0000000000182d60	ldurb	w8, [x29, #-0x39]
0000000000182d64	sxtb	w9, w8
0000000000182d68	ldp	x10, x11, [x29, #-0x50]
0000000000182d6c	cmp	w9, #0x0
0000000000182d70	csel	x1, x10, x21, lt
0000000000182d74	csel	x2, x11, x8, lt
0000000000182d78	mov	x0, x19
; ... (truncated 185 instructions)
```

### `MDLConnTab::ParseAtomListBlock(istreamTracker&)`

- **符号原名**：`__ZN10MDLConnTab18ParseAtomListBlockER14istreamTracker`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：341 行

```asm
0000000000524130	sub	sp, sp, #0xa0
0000000000524134	stp	x26, x25, [sp, #0x50]
0000000000524138	stp	x24, x23, [sp, #0x60]
000000000052413c	stp	x22, x21, [sp, #0x70]
0000000000524140	stp	x20, x19, [sp, #0x80]
0000000000524144	stp	x29, x30, [sp, #0x90]
0000000000524148	add	x29, sp, #0x90
000000000052414c	mov	x20, x1
0000000000524150	mov	x21, x0
0000000000524154	ldr	w8, [x1, #0x20]
0000000000524158	add	w8, w8, #0x1
000000000052415c	str	w8, [x1, #0x20]
0000000000524160	ldr	x0, [x1]
0000000000524164	add	x19, x1, #0x8
0000000000524168	ldrsb	w2, [x1, #0x28]
000000000052416c	ldrb	w3, [x1, #0x29]
0000000000524170	mov	x1, x19
0000000000524174	bl	__Z8getline1RNSt3__113basic_istreamIcNS_11char_traitsIcEEEERNS_12basic_stringIcS2_NS_9allocatorIcEEEEcb
0000000000524178	mov	x0, x20
000000000052417c	bl	__ZNK14istreamTracker3eofEv
0000000000524180	cbnz	w0, 0x524520
0000000000524184	ldrb	w8, [x20, #0x1f]
0000000000524188	sxtb	w9, w8
000000000052418c	ldr	x10, [x20, #0x10]
0000000000524190	cmp	w9, #0x0
0000000000524194	csel	x8, x10, x8, lt
0000000000524198	cmp	x8, #0x9
000000000052419c	b.ls	0x524574
00000000005241a0	mov	x0, x19
00000000005241a4	mov	x1, #0x0
00000000005241a8	mov	w2, #0x3
00000000005241ac	bl	__Z6getintRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEmm
00000000005241b0	mov	x22, x0
00000000005241b4	mov	x0, x21
00000000005241b8	mov	x1, x22
00000000005241bc	mov	x2, x20
00000000005241c0	bl	__ZNK10MDLConnTab12CheckAtomNumEiRK14istreamTracker
00000000005241c4	sxtw	x8, w22
00000000005241c8	sub	x22, x8, #0x1
00000000005241cc	ldr	x23, [x21, #0x98]
00000000005241d0	ldrsb	w8, [x20, #0x1f]
00000000005241d4	ldr	x9, [x20, #0x8]
00000000005241d8	cmp	w8, #0x0
00000000005241dc	csel	x8, x9, x19, lt
00000000005241e0	ldrb	w8, [x8, #0x4]
00000000005241e4	cmp	w8, #0x54
00000000005241e8	cset	w8, eq
00000000005241ec	mov	w9, #0x128
00000000005241f0	madd	x9, x22, x9, x23
00000000005241f4	strb	w8, [x9, #0x6d]
00000000005241f8	ldrsb	w8, [x20, #0x1f]
00000000005241fc	ldr	x9, [x20, #0x8]
0000000000524200	cmp	w8, #0x0
0000000000524204	csel	x8, x9, x19, lt
0000000000524208	ldrsb	w24, [x8, #0x9]
000000000052420c	cmp	w24, #0x31
0000000000524210	b.lt	0x524498
0000000000524214	sub	w21, w24, #0x30
0000000000524218	mov	w8, #0x128
000000000052421c	madd	x8, x22, x8, x23
0000000000524220	add	x0, x8, #0x20
0000000000524224	mov	x1, #0x0
0000000000524228	mov	x2, #-0x1
000000000052422c	bl	0x888cc8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE5eraseEmm
0000000000524230	stp	xzr, xzr, [sp, #0x30]
0000000000524234	str	xzr, [sp, #0x40]
0000000000524238	add	x0, sp, #0x30
000000000052423c	mov	x1, x21
0000000000524240	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE7reserveEm
0000000000524244	add	x8, sp, #0x18
0000000000524248	mov	x0, x20
000000000052424c	mov	w1, #0xa
0000000000524250	mov	x2, #-0x1
0000000000524254	bl	__ZNK14istreamTracker6substrEmm
0000000000524258	mov	x21, #0x0
000000000052425c	add	x8, sp, #0x30
0000000000524260	str	x8, [sp]
0000000000524264	sub	w24, w24, #0x2f
0000000000524268	add	x0, sp, #0x18
000000000052426c	mov	x1, x21
0000000000524270	mov	w2, #0x4
0000000000524274	bl	__Z6getintRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEmm
0000000000524278	stur	w0, [x29, #-0x44]
000000000052427c	mov	x0, sp
0000000000524280	sub	x1, x29, #0x44
0000000000524284	bl	__ZNSt3__120back_insert_iteratorINS_6vectorIiNS_9allocatorIiEEEEEaSB8ue170006EOi
0000000000524288	add	x21, x21, #0x4
000000000052428c	sub	w24, w24, #0x1
0000000000524290	cmp	w24, #0x1
0000000000524294	b.hi	0x524268
0000000000524298	ldrsb	w8, [sp, #0x2f]
000000000052429c	tbz	w8, #0x1f, 0x5242a8
00000000005242a0	ldr	x0, [sp, #0x18]
00000000005242a4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005242a8	mov	w8, #0x128
00000000005242ac	madd	x8, x22, x8, x23
00000000005242b0	add	x21, x8, #0x70
00000000005242b4	mov	x0, x21
00000000005242b8	bl	__Z13DeleteAndNullINSt3__16vectorIiNS0_9allocatorIiEEEEEvRPT_
00000000005242bc	mov	w0, #0x18
00000000005242c0	bl	0x889298 ; symbol stub for: __Znwm
00000000005242c4	stp	xzr, xzr, [x0, #0x8]
00000000005242c8	str	xzr, [x0]
00000000005242cc	str	x0, [x21]
00000000005242d0	ldp	x22, x8, [sp, #0x30]
00000000005242d4	cmp	x22, x8
00000000005242d8	b.eq	0x524488
00000000005242dc	mov	x24, #0x7ffffffffffffffc
00000000005242e0	mov	x25, #0x3fffffffffffffff
00000000005242e4	ldr	w9, [x22]
00000000005242e8	sub	w8, w9, #0x1
00000000005242ec	cmp	w8, #0x65
00000000005242f0	b.hi	0x524318
00000000005242f4	ldr	x23, [x21]
00000000005242f8	ldr	x10, [x23, #0x8]
00000000005242fc	mov	x8, x23
0000000000524300	ldr	x11, [x8, #0x10]!
0000000000524304	cmp	x10, x11
0000000000524308	b.eq	0x524364
000000000052430c	str	w9, [x10], #0x4
0000000000524310	str	x10, [x23, #0x8]
0000000000524314	b	0x524474
0000000000524318	add	x8, sp, #0x18
000000000052431c	mov	x0, x9
0000000000524320	bl	__Z23MDLAtomicNumberToSymboli
0000000000524324	ldrb	w8, [sp, #0x2f]
0000000000524328	sxtb	w9, w8
000000000052432c	ldr	x10, [sp, #0x20]
0000000000524330	cmp	w9, #0x0
0000000000524334	csel	x8, x10, x8, lt
0000000000524338	cbz	x8, 0x5244b4
000000000052433c	ldr	x23, [x21]
0000000000524340	ldr	x9, [x23, #0x8]
0000000000524344	mov	x8, x23
0000000000524348	ldr	x10, [x8, #0x10]!
000000000052434c	cmp	x9, x10
0000000000524350	b.eq	0x5243ac
0000000000524354	ldr	w8, [x22]
0000000000524358	str	w8, [x9], #0x4
000000000052435c	str	x9, [x23, #0x8]
0000000000524360	b	0x524464
0000000000524364	ldr	x0, [x23]
0000000000524368	sub	x11, x10, x0
000000000052436c	asr	x26, x11, #2
0000000000524370	add	x12, x26, #0x1
0000000000524374	lsr	x13, x12, #62
0000000000524378	cbnz	x13, 0x524514
000000000052437c	asr	x13, x11, #1
0000000000524380	cmp	x13, x12
0000000000524384	csel	x12, x13, x12, hi
0000000000524388	cmp	x11, x24
000000000052438c	csel	x1, x12, x25, lo
0000000000524390	cbz	x1, 0x5243f0
0000000000524394	mov	x0, x8
0000000000524398	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIiEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
000000000052439c	mov	x8, x0
00000000005243a0	ldp	x0, x10, [x23]
00000000005243a4	ldr	w9, [x22]
00000000005243a8	b	0x5243f4
00000000005243ac	ldr	x0, [x23]
00000000005243b0	sub	x10, x9, x0
00000000005243b4	asr	x26, x10, #2
00000000005243b8	add	x11, x26, #0x1
00000000005243bc	lsr	x12, x11, #62
00000000005243c0	cbnz	x12, 0x524508
00000000005243c4	asr	x12, x10, #1
00000000005243c8	cmp	x12, x11
00000000005243cc	csel	x11, x12, x11, hi
00000000005243d0	cmp	x10, x24
00000000005243d4	csel	x1, x11, x25, lo
00000000005243d8	cbz	x1, 0x524428
00000000005243dc	mov	x0, x8
00000000005243e0	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIiEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
00000000005243e4	mov	x8, x0
00000000005243e8	ldp	x0, x9, [x23]
00000000005243ec	b	0x52442c
00000000005243f0	mov	x8, #0x0
00000000005243f4	add	x11, x8, x26, lsl #2
00000000005243f8	mov	x12, x11
00000000005243fc	str	w9, [x12], #0x4
0000000000524400	cmp	x10, x0
0000000000524404	b.eq	0x524414
0000000000524408	ldr	w9, [x10, #-0x4]!
000000000052440c	str	w9, [x11, #-0x4]!
0000000000524410	b	0x524400
0000000000524414	add	x8, x8, x1, lsl #2
0000000000524418	stp	x11, x12, [x23]
000000000052441c	str	x8, [x23, #0x10]
0000000000524420	cbnz	x0, 0x524470
0000000000524424	b	0x524474
0000000000524428	mov	x8, #0x0
000000000052442c	add	x10, x8, x26, lsl #2
0000000000524430	ldr	w12, [x22]
0000000000524434	mov	x11, x10
0000000000524438	str	w12, [x11], #0x4
000000000052443c	cmp	x9, x0
0000000000524440	b.eq	0x524450
0000000000524444	ldr	w12, [x9, #-0x4]!
0000000000524448	str	w12, [x10, #-0x4]!
000000000052444c	b	0x52443c
0000000000524450	add	x8, x8, x1, lsl #2
0000000000524454	stp	x10, x11, [x23]
0000000000524458	str	x8, [x23, #0x10]
000000000052445c	cbz	x0, 0x524464
0000000000524460	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000524464	ldrsb	w8, [sp, #0x2f]
0000000000524468	tbz	w8, #0x1f, 0x524474
000000000052446c	ldr	x0, [sp, #0x18]
0000000000524470	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000524474	add	x22, x22, #0x4
0000000000524478	ldr	x8, [sp, #0x38]
000000000052447c	cmp	x22, x8
0000000000524480	b.ne	0x5242e4
0000000000524484	ldr	x22, [sp, #0x30]
0000000000524488	cbz	x22, 0x524498
000000000052448c	str	x22, [sp, #0x38]
0000000000524490	mov	x0, x22
0000000000524494	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000524498	ldp	x29, x30, [sp, #0x90]
000000000052449c	ldp	x20, x19, [sp, #0x80]
00000000005244a0	ldp	x22, x21, [sp, #0x70]
00000000005244a4	ldp	x24, x23, [sp, #0x60]
00000000005244a8	ldp	x26, x25, [sp, #0x50]
00000000005244ac	add	sp, sp, #0xa0
00000000005244b0	ret
00000000005244b4	mov	w0, #0x30
00000000005244b8	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
00000000005244bc	mov	x21, x0
00000000005244c0	adrp	x1, 1033 ; 0x92d000
00000000005244c4	add	x1, x1, #0xf06 ; literal pool for: "Atomic number must be at least 1 but less than 118."
00000000005244c8	mov	x0, sp
00000000005244cc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000005244d0	ldr	w2, [x20, #0x20]
00000000005244d4	mov	w20, #0x1
00000000005244d8	mov	x1, sp
00000000005244dc	mov	x0, x21
00000000005244e0	mov	x3, x19
00000000005244e4	bl	__ZN11ffTextErrorC2ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEiS8_
00000000005244e8	mov	w20, #0x0
00000000005244ec	adrp	x1, 1180 ; 0x9c0000
00000000005244f0	add	x1, x1, #0x148
00000000005244f4	adrp	x2, -1035 ; 0x119000
00000000005244f8	add	x2, x2, #0xd48
00000000005244fc	mov	x0, x21
0000000000524500	bl	0x889334 ; symbol stub for: ___cxa_throw
0000000000524504	b	0x5245c4
0000000000524508	mov	x0, x23
000000000052450c	bl	__ZNKSt3__16vectorIiNS_9allocatorIiEEE20__throw_length_errorB8ue170006Ev
0000000000524510	b	0x5245c4
0000000000524514	mov	x0, x23
; ... (truncated 91 instructions)
```

### `MDLConnTab::LoadReactionComponents(CDXPage&) const`

- **符号原名**：`__ZNK10MDLConnTab22LoadReactionComponentsER7CDXPage`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：329 行

```asm
00000000005216b4	sub	sp, sp, #0xd0
00000000005216b8	stp	x28, x27, [sp, #0x70]
00000000005216bc	stp	x26, x25, [sp, #0x80]
00000000005216c0	stp	x24, x23, [sp, #0x90]
00000000005216c4	stp	x22, x21, [sp, #0xa0]
00000000005216c8	stp	x20, x19, [sp, #0xb0]
00000000005216cc	stp	x29, x30, [sp, #0xc0]
00000000005216d0	add	x29, sp, #0xc0
00000000005216d4	mov	x19, x1
00000000005216d8	mov	x21, x0
00000000005216dc	bl	__ZNK10MDLConnTab5AtomsEv
00000000005216e0	ldp	x8, x9, [x0]
00000000005216e4	cmp	x8, x9
00000000005216e8	b.eq	0x521718
00000000005216ec	mov	x0, x21
00000000005216f0	bl	__ZNK10MDLConnTab5AtomsEv
00000000005216f4	ldp	x8, x9, [x0]
00000000005216f8	cmp	x8, x9
00000000005216fc	b.eq	0x521720
0000000000521700	ldr	w10, [x8, #0x5c]
0000000000521704	sub	w10, w10, #0x1
0000000000521708	cmp	w10, #0x3
000000000052170c	b.hs	0x521718
0000000000521710	add	x8, x8, #0x128
0000000000521714	b	0x5216f8
0000000000521718	mov	w20, #0x0
000000000052171c	b	0x521b1c
0000000000521720	stp	xzr, xzr, [sp, #0x48]
0000000000521724	str	xzr, [sp, #0x58]
0000000000521728	stp	xzr, xzr, [sp, #0x30]
000000000052172c	str	xzr, [sp, #0x40]
0000000000521730	stp	xzr, xzr, [sp, #0x18]
0000000000521734	str	xzr, [sp, #0x28]
0000000000521738	mov	x0, x21
000000000052173c	bl	__ZNK10MDLConnTab5AtomsEv
0000000000521740	ldp	x28, x22, [x0]
0000000000521744	cmp	x28, x22
0000000000521748	b.eq	0x5219f8
000000000052174c	mov	w20, #0x0
0000000000521750	add	x21, x21, #0x1c8
0000000000521754	add	x8, sp, #0x18
0000000000521758	add	x9, x8, #0x10
000000000052175c	add	x8, sp, #0x30
0000000000521760	add	x8, x8, #0x10
0000000000521764	stp	x8, x9, [sp, #0x8]
0000000000521768	add	x8, sp, #0x48
000000000052176c	add	x8, x8, #0x10
0000000000521770	str	x8, [sp]
0000000000521774	adrp	x25, 1155 ; 0x9a4000
0000000000521778	ldr	x25, [x25, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000052177c	mov	x23, #0x7ffffffffffffffc
0000000000521780	mov	x24, #0x3fffffffffffffff
0000000000521784	add	x26, x28, #0x60
0000000000521788	stur	x26, [x29, #-0x58]
000000000052178c	sub	x3, x29, #0x58
0000000000521790	add	x4, sp, #0x60
0000000000521794	mov	x0, x21
0000000000521798	mov	x1, x26
000000000052179c	mov	x2, x25
00000000005217a0	bl	__ZNSt3__16__treeINS_12__value_typeIiP11CDXFragmentEENS_19__map_value_compareIiS4_NS_4lessIiEELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
00000000005217a4	ldr	x8, [x0, #0x28]
00000000005217a8	cbz	x8, 0x5217bc
00000000005217ac	add	x28, x28, #0x128
00000000005217b0	cmp	x28, x22
00000000005217b4	b.ne	0x521784
00000000005217b8	b	0x5219fc
00000000005217bc	mov	w0, #0x158
00000000005217c0	bl	0x889298 ; symbol stub for: __Znwm
00000000005217c4	mov	x27, x0
00000000005217c8	add	w20, w20, #0x1
00000000005217cc	mov	x1, x20
00000000005217d0	bl	__ZN11CDXFragmentC1Ei
00000000005217d4	stur	x26, [x29, #-0x58]
00000000005217d8	sub	x3, x29, #0x58
00000000005217dc	add	x4, sp, #0x60
00000000005217e0	mov	x0, x21
00000000005217e4	mov	x1, x26
00000000005217e8	mov	x2, x25
00000000005217ec	bl	__ZNSt3__16__treeINS_12__value_typeIiP11CDXFragmentEENS_19__map_value_compareIiS4_NS_4lessIiEELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
00000000005217f0	str	x27, [x0, #0x28]
00000000005217f4	stur	x26, [x29, #-0x58]
00000000005217f8	sub	x3, x29, #0x58
00000000005217fc	add	x4, sp, #0x60
0000000000521800	mov	x0, x21
0000000000521804	mov	x1, x26
0000000000521808	mov	x2, x25
000000000052180c	bl	__ZNSt3__16__treeINS_12__value_typeIiP11CDXFragmentEENS_19__map_value_compareIiS4_NS_4lessIiEELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
0000000000521810	ldr	x1, [x0, #0x28]
0000000000521814	mov	x0, x19
0000000000521818	bl	__ZN9CDXObject8AddChildEPS_
000000000052181c	ldr	w8, [x28, #0x5c]
0000000000521820	cmp	w8, #0x3
0000000000521824	b.eq	0x521868
0000000000521828	cmp	w8, #0x2
000000000052182c	b.eq	0x521850
0000000000521830	cmp	w8, #0x1
0000000000521834	b.ne	0x5217ac
0000000000521838	ldp	x9, x8, [sp, #0x50]
000000000052183c	cmp	x9, x8
0000000000521840	b.eq	0x521908
0000000000521844	str	w20, [x9], #0x4
0000000000521848	str	x9, [sp, #0x50]
000000000052184c	b	0x5217ac
0000000000521850	ldp	x9, x8, [sp, #0x20]
0000000000521854	cmp	x9, x8
0000000000521858	b.eq	0x521880
000000000052185c	str	w20, [x9], #0x4
0000000000521860	str	x9, [sp, #0x20]
0000000000521864	b	0x5217ac
0000000000521868	ldp	x9, x8, [sp, #0x38]
000000000052186c	cmp	x9, x8
0000000000521870	b.eq	0x5218c4
0000000000521874	str	w20, [x9], #0x4
0000000000521878	str	x9, [sp, #0x38]
000000000052187c	b	0x5217ac
0000000000521880	ldr	x0, [sp, #0x18]
0000000000521884	sub	x8, x9, x0
0000000000521888	asr	x26, x8, #2
000000000052188c	add	x10, x26, #0x1
0000000000521890	lsr	x11, x10, #62
0000000000521894	cbnz	x11, 0x521b48
0000000000521898	asr	x11, x8, #1
000000000052189c	cmp	x11, x10
00000000005218a0	csel	x10, x11, x10, hi
00000000005218a4	cmp	x8, x23
00000000005218a8	csel	x1, x10, x24, lo
00000000005218ac	cbz	x1, 0x52194c
00000000005218b0	ldr	x0, [sp, #0x10]
00000000005218b4	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIiEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
00000000005218b8	mov	x8, x0
00000000005218bc	ldp	x0, x9, [sp, #0x18]
00000000005218c0	b	0x521950
00000000005218c4	ldr	x0, [sp, #0x30]
00000000005218c8	sub	x8, x9, x0
00000000005218cc	asr	x26, x8, #2
00000000005218d0	add	x10, x26, #0x1
00000000005218d4	lsr	x11, x10, #62
00000000005218d8	cbnz	x11, 0x521b50
00000000005218dc	asr	x11, x8, #1
00000000005218e0	cmp	x11, x10
00000000005218e4	csel	x10, x11, x10, hi
00000000005218e8	cmp	x8, x23
00000000005218ec	csel	x1, x10, x24, lo
00000000005218f0	cbz	x1, 0x521984
00000000005218f4	ldr	x0, [sp, #0x8]
00000000005218f8	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIiEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
00000000005218fc	mov	x8, x0
0000000000521900	ldp	x0, x9, [sp, #0x30]
0000000000521904	b	0x521988
0000000000521908	ldr	x0, [sp, #0x48]
000000000052190c	sub	x8, x9, x0
0000000000521910	asr	x26, x8, #2
0000000000521914	add	x10, x26, #0x1
0000000000521918	lsr	x11, x10, #62
000000000052191c	cbnz	x11, 0x521b40
0000000000521920	asr	x11, x8, #1
0000000000521924	cmp	x11, x10
0000000000521928	csel	x10, x11, x10, hi
000000000052192c	cmp	x8, x23
0000000000521930	csel	x1, x10, x24, lo
0000000000521934	cbz	x1, 0x5219bc
0000000000521938	ldr	x0, [sp]
000000000052193c	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIiEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
0000000000521940	mov	x8, x0
0000000000521944	ldp	x0, x9, [sp, #0x48]
0000000000521948	b	0x5219c0
000000000052194c	mov	x8, #0x0
0000000000521950	add	x10, x8, x26, lsl #2
0000000000521954	mov	x11, x10
0000000000521958	str	w20, [x11], #0x4
000000000052195c	cmp	x9, x0
0000000000521960	b.eq	0x521970
0000000000521964	ldr	w12, [x9, #-0x4]!
0000000000521968	str	w12, [x10, #-0x4]!
000000000052196c	b	0x52195c
0000000000521970	add	x8, x8, x1, lsl #2
0000000000521974	stp	x10, x11, [sp, #0x18]
0000000000521978	str	x8, [sp, #0x28]
000000000052197c	cbnz	x0, 0x5219f0
0000000000521980	b	0x5217ac
0000000000521984	mov	x8, #0x0
0000000000521988	add	x10, x8, x26, lsl #2
000000000052198c	mov	x11, x10
0000000000521990	str	w20, [x11], #0x4
0000000000521994	cmp	x9, x0
0000000000521998	b.eq	0x5219a8
000000000052199c	ldr	w12, [x9, #-0x4]!
00000000005219a0	str	w12, [x10, #-0x4]!
00000000005219a4	b	0x521994
00000000005219a8	add	x8, x8, x1, lsl #2
00000000005219ac	stp	x10, x11, [sp, #0x30]
00000000005219b0	str	x8, [sp, #0x40]
00000000005219b4	cbnz	x0, 0x5219f0
00000000005219b8	b	0x5217ac
00000000005219bc	mov	x8, #0x0
00000000005219c0	add	x10, x8, x26, lsl #2
00000000005219c4	mov	x11, x10
00000000005219c8	str	w20, [x11], #0x4
00000000005219cc	cmp	x9, x0
00000000005219d0	b.eq	0x5219e0
00000000005219d4	ldr	w12, [x9, #-0x4]!
00000000005219d8	str	w12, [x10, #-0x4]!
00000000005219dc	b	0x5219cc
00000000005219e0	add	x8, x8, x1, lsl #2
00000000005219e4	stp	x10, x11, [sp, #0x48]
00000000005219e8	str	x8, [sp, #0x58]
00000000005219ec	cbz	x0, 0x5217ac
00000000005219f0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005219f4	b	0x5217ac
00000000005219f8	mov	w20, #0x0
00000000005219fc	ldp	x8, x9, [sp, #0x30]
0000000000521a00	cmp	x8, x9
0000000000521a04	b.eq	0x521aa0
0000000000521a08	mov	w0, #0x108
0000000000521a0c	bl	0x889298 ; symbol stub for: __Znwm
0000000000521a10	mov	x22, x0
0000000000521a14	add	w1, w20, #0x1
0000000000521a18	bl	__ZN15CDXReactionStepC1Ei
0000000000521a1c	mov	x0, x19
0000000000521a20	mov	x1, x22
0000000000521a24	bl	__ZN9CDXObject8AddChildEPS_
0000000000521a28	mov	w0, #0x108
0000000000521a2c	bl	0x889298 ; symbol stub for: __Znwm
0000000000521a30	mov	x21, x0
0000000000521a34	add	w20, w20, #0x2
0000000000521a38	mov	x1, x20
0000000000521a3c	bl	__ZN15CDXReactionStepC1Ei
0000000000521a40	mov	x0, x19
0000000000521a44	mov	x1, x21
0000000000521a48	bl	__ZN9CDXObject8AddChildEPS_
0000000000521a4c	add	x0, x22, #0x30
0000000000521a50	ldp	x1, x2, [sp, #0x48]
0000000000521a54	sub	x8, x2, x1
0000000000521a58	asr	x3, x8, #2
0000000000521a5c	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE18__assign_with_sizeB8ue170006IPiS5_EEvT_T0_l
0000000000521a60	add	x0, x22, #0x48
0000000000521a64	ldp	x1, x2, [sp, #0x30]
0000000000521a68	sub	x8, x2, x1
0000000000521a6c	asr	x3, x8, #2
0000000000521a70	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE18__assign_with_sizeB8ue170006IPiS5_EEvT_T0_l
0000000000521a74	add	x0, x21, #0x30
0000000000521a78	ldp	x1, x2, [sp, #0x30]
0000000000521a7c	sub	x8, x2, x1
0000000000521a80	asr	x3, x8, #2
0000000000521a84	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE18__assign_with_sizeB8ue170006IPiS5_EEvT_T0_l
0000000000521a88	add	x0, x21, #0x48
0000000000521a8c	ldp	x1, x2, [sp, #0x18]
0000000000521a90	sub	x8, x2, x1
0000000000521a94	asr	x3, x8, #2
0000000000521a98	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE18__assign_with_sizeB8ue170006IPiS5_EEvT_T0_l
; ... (truncated 79 instructions)
```

### `MDLConnTab::DoV3000Collections() const`

- **符号原名**：`__ZNK10MDLConnTab18DoV3000CollectionsEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：296 行

```asm
00000000001864a8	sub	sp, sp, #0x120
00000000001864ac	stp	x28, x27, [sp, #0xc0]
00000000001864b0	stp	x26, x25, [sp, #0xd0]
00000000001864b4	stp	x24, x23, [sp, #0xe0]
00000000001864b8	stp	x22, x21, [sp, #0xf0]
00000000001864bc	stp	x20, x19, [sp, #0x100]
00000000001864c0	stp	x29, x30, [sp, #0x110]
00000000001864c4	add	x29, sp, #0x110
00000000001864c8	stp	xzr, xzr, [x8]
00000000001864cc	str	xzr, [x8, #0x10]
00000000001864d0	ldp	x20, x27, [x0, #0x140]
00000000001864d4	cmp	x20, x27
00000000001864d8	b.eq	0x186810
00000000001864dc	mov	x19, x8
00000000001864e0	adrp	x21, 1941 ; 0x91b000
00000000001864e4	add	x21, x21, #0xf7b ; literal pool for: "ATOMS"
00000000001864e8	adrp	x22, 1941 ; 0x91b000
00000000001864ec	add	x22, x22, #0xf81 ; literal pool for: "BONDS"
00000000001864f0	stp	xzr, xzr, [x29, #-0x68]
00000000001864f4	stur	xzr, [x29, #-0x58]
00000000001864f8	adrp	x23, 1941 ; 0x91b000
00000000001864fc	add	x23, x23, #0xf87 ; literal pool for: "SGROUPS"
0000000000186500	adrp	x24, 1941 ; 0x91b000
0000000000186504	add	x24, x24, #0xf8f ; literal pool for: "OBJ3DS"
0000000000186508	adrp	x25, 1941 ; 0x91b000
000000000018650c	add	x25, x25, #0xf96 ; literal pool for: "MEMBERS"
0000000000186510	adrp	x26, 1941 ; 0x91b000
0000000000186514	add	x26, x26, #0xf9e ; literal pool for: "RGROUPS"
0000000000186518	ldrsb	w8, [x20, #0x17]
000000000018651c	tbnz	w8, #0x1f, 0x186534
0000000000186520	ldr	q0, [x20]
0000000000186524	ldr	x8, [x20, #0x10]
0000000000186528	stur	x8, [x29, #-0x70]
000000000018652c	stur	q0, [x29, #-0x80]
0000000000186530	b	0x186540
0000000000186534	ldp	x1, x2, [x20]
0000000000186538	sub	x0, x29, #0x80
000000000018653c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
0000000000186540	add	x0, sp, #0x70
0000000000186544	mov	x1, x21
0000000000186548	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000018654c	add	x3, x20, #0x18
0000000000186550	sub	x1, x29, #0x80
0000000000186554	add	x2, sp, #0x70
0000000000186558	mov	x0, x20
000000000018655c	bl	__ZNK20MDLConnTabCollection11WriteOneSetIiEEvRNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEERKS7_RKNS1_3setIT_NS1_4lessISC_EENS5_ISC_EEEE
0000000000186560	ldrsb	w8, [sp, #0x87]
0000000000186564	tbz	w8, #0x1f, 0x186570
0000000000186568	ldr	x0, [sp, #0x70]
000000000018656c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000186570	add	x0, sp, #0x70
0000000000186574	mov	x1, x22
0000000000186578	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000018657c	add	x3, x20, #0x30
0000000000186580	sub	x1, x29, #0x80
0000000000186584	add	x2, sp, #0x70
0000000000186588	mov	x0, x20
000000000018658c	bl	__ZNK20MDLConnTabCollection11WriteOneSetIiEEvRNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEERKS7_RKNS1_3setIT_NS1_4lessISC_EENS5_ISC_EEEE
0000000000186590	ldrsb	w8, [sp, #0x87]
0000000000186594	tbz	w8, #0x1f, 0x1865a0
0000000000186598	ldr	x0, [sp, #0x70]
000000000018659c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001865a0	add	x0, sp, #0x70
00000000001865a4	mov	x1, x23
00000000001865a8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001865ac	add	x3, x20, #0x48
00000000001865b0	sub	x1, x29, #0x80
00000000001865b4	add	x2, sp, #0x70
00000000001865b8	mov	x0, x20
00000000001865bc	bl	__ZNK20MDLConnTabCollection11WriteOneSetIiEEvRNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEERKS7_RKNS1_3setIT_NS1_4lessISC_EENS5_ISC_EEEE
00000000001865c0	ldrsb	w8, [sp, #0x87]
00000000001865c4	tbz	w8, #0x1f, 0x1865d0
00000000001865c8	ldr	x0, [sp, #0x70]
00000000001865cc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001865d0	add	x0, sp, #0x70
00000000001865d4	mov	x1, x24
00000000001865d8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001865dc	add	x3, x20, #0x60
00000000001865e0	sub	x1, x29, #0x80
00000000001865e4	add	x2, sp, #0x70
00000000001865e8	mov	x0, x20
00000000001865ec	bl	__ZNK20MDLConnTabCollection11WriteOneSetIiEEvRNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEERKS7_RKNS1_3setIT_NS1_4lessISC_EENS5_ISC_EEEE
00000000001865f0	ldrsb	w8, [sp, #0x87]
00000000001865f4	tbz	w8, #0x1f, 0x186600
00000000001865f8	ldr	x0, [sp, #0x70]
00000000001865fc	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000186600	add	x0, sp, #0x70
0000000000186604	mov	x1, x25
0000000000186608	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000018660c	add	x3, x20, #0x78
0000000000186610	sub	x1, x29, #0x80
0000000000186614	add	x2, sp, #0x70
0000000000186618	mov	x0, x20
000000000018661c	bl	__ZNK20MDLConnTabCollection11WriteOneSetINSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEEEEvRS7_RKS7_RKNS1_3setIT_NS1_4lessISC_EENS5_ISC_EEEE
0000000000186620	ldrsb	w8, [sp, #0x87]
0000000000186624	tbz	w8, #0x1f, 0x186630
0000000000186628	ldr	x0, [sp, #0x70]
000000000018662c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000186630	add	x0, sp, #0x70
0000000000186634	mov	x1, x26
0000000000186638	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000018663c	add	x3, x20, #0x90
0000000000186640	sub	x1, x29, #0x80
0000000000186644	add	x2, sp, #0x70
0000000000186648	mov	x0, x20
000000000018664c	bl	__ZNK20MDLConnTabCollection11WriteOneSetINSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEEEEvRS7_RKS7_RKNS1_3setIT_NS1_4lessISC_EENS5_ISC_EEEE
0000000000186650	ldrsb	w8, [sp, #0x87]
0000000000186654	tbz	w8, #0x1f, 0x186660
0000000000186658	ldr	x0, [sp, #0x70]
000000000018665c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000186660	sub	x0, x29, #0x68
0000000000186664	sub	x1, x29, #0x80
0000000000186668	bl	__ZL12AddV3000LineRNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEERKS5_
000000000018666c	ldursb	w8, [x29, #-0x69]
0000000000186670	tbz	w8, #0x1f, 0x18667c
0000000000186674	ldur	x0, [x29, #-0x80]
0000000000186678	bl	0x889280 ; symbol stub for: __ZdlPv
000000000018667c	add	x20, x20, #0xa8
0000000000186680	cmp	x20, x27
0000000000186684	b.ne	0x186518
0000000000186688	ldurb	w9, [x29, #-0x51]
000000000018668c	sxtb	w8, w9
0000000000186690	ldur	x10, [x29, #-0x60]
0000000000186694	cmp	w8, #0x0
0000000000186698	csel	x9, x10, x9, lt
000000000018669c	cbz	x9, 0x186804
00000000001866a0	add	x8, sp, #0x18
00000000001866a4	bl	__Z10GetTextEOLv
00000000001866a8	adrp	x2, 1941 ; 0x91b000
00000000001866ac	add	x2, x2, #0xfa6 ; literal pool for: "M  V30 BEGIN COLLECTION"
00000000001866b0	add	x0, sp, #0x18
00000000001866b4	mov	x1, #0x0
00000000001866b8	bl	0x888d28 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6insertEmPKc
00000000001866bc	ldr	q0, [x0]
00000000001866c0	ldr	x8, [x0, #0x10]
00000000001866c4	str	x8, [sp, #0x40]
00000000001866c8	str	q0, [sp, #0x30]
00000000001866cc	stp	xzr, xzr, [x0, #0x8]
00000000001866d0	str	xzr, [x0]
00000000001866d4	ldurb	w8, [x29, #-0x51]
00000000001866d8	sxtb	w9, w8
00000000001866dc	ldp	x10, x11, [x29, #-0x68]
00000000001866e0	cmp	w9, #0x0
00000000001866e4	sub	x9, x29, #0x68
00000000001866e8	csel	x1, x10, x9, lt
00000000001866ec	csel	x2, x11, x8, lt
00000000001866f0	add	x0, sp, #0x30
00000000001866f4	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000001866f8	ldr	q0, [x0]
00000000001866fc	ldr	x8, [x0, #0x10]
0000000000186700	str	x8, [sp, #0x60]
0000000000186704	str	q0, [sp, #0x50]
0000000000186708	stp	xzr, xzr, [x0, #0x8]
000000000018670c	str	xzr, [x0]
0000000000186710	adrp	x1, 1941 ; 0x91b000
0000000000186714	add	x1, x1, #0xfbe ; literal pool for: "M  V30 END COLLECTION"
0000000000186718	add	x0, sp, #0x50
000000000018671c	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
0000000000186720	ldr	q0, [x0]
0000000000186724	ldr	x8, [x0, #0x10]
0000000000186728	str	x8, [sp, #0x80]
000000000018672c	str	q0, [sp, #0x70]
0000000000186730	stp	xzr, xzr, [x0, #0x8]
0000000000186734	str	xzr, [x0]
0000000000186738	mov	x20, sp
000000000018673c	mov	x8, sp
0000000000186740	bl	__Z10GetTextEOLv
0000000000186744	ldrb	w8, [sp, #0x17]
0000000000186748	sxtb	w9, w8
000000000018674c	ldp	x10, x11, [sp]
0000000000186750	cmp	w9, #0x0
0000000000186754	csel	x1, x10, x20, lt
0000000000186758	csel	x2, x11, x8, lt
000000000018675c	add	x0, sp, #0x70
0000000000186760	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
0000000000186764	ldr	q0, [x0]
0000000000186768	ldr	x8, [x0, #0x10]
000000000018676c	stur	x8, [x29, #-0x70]
0000000000186770	stur	q0, [x29, #-0x80]
0000000000186774	stp	xzr, xzr, [x0, #0x8]
0000000000186778	str	xzr, [x0]
000000000018677c	ldurb	w8, [x29, #-0x69]
0000000000186780	sxtb	w9, w8
0000000000186784	ldp	x10, x11, [x29, #-0x80]
0000000000186788	cmp	w9, #0x0
000000000018678c	sub	x9, x29, #0x80
0000000000186790	csel	x1, x10, x9, lt
0000000000186794	csel	x2, x11, x8, lt
0000000000186798	mov	x0, x19
000000000018679c	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000001867a0	ldursb	w8, [x29, #-0x69]
00000000001867a4	tbz	w8, #0x1f, 0x1867b0
00000000001867a8	ldur	x0, [x29, #-0x80]
00000000001867ac	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001867b0	ldrsb	w8, [sp, #0x17]
00000000001867b4	tbz	w8, #0x1f, 0x1867c0
00000000001867b8	ldr	x0, [sp]
00000000001867bc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001867c0	ldrsb	w8, [sp, #0x87]
00000000001867c4	tbz	w8, #0x1f, 0x1867d0
00000000001867c8	ldr	x0, [sp, #0x70]
00000000001867cc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001867d0	ldrsb	w8, [sp, #0x67]
00000000001867d4	tbz	w8, #0x1f, 0x1867e0
00000000001867d8	ldr	x0, [sp, #0x50]
00000000001867dc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001867e0	ldrsb	w8, [sp, #0x47]
00000000001867e4	tbz	w8, #0x1f, 0x1867f0
00000000001867e8	ldr	x0, [sp, #0x30]
00000000001867ec	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001867f0	ldrsb	w8, [sp, #0x2f]
00000000001867f4	tbz	w8, #0x1f, 0x186800
00000000001867f8	ldr	x0, [sp, #0x18]
00000000001867fc	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000186800	ldurb	w8, [x29, #-0x51]
0000000000186804	tbz	w8, #0x7, 0x186810
0000000000186808	ldur	x0, [x29, #-0x68]
000000000018680c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000186810	ldp	x29, x30, [sp, #0x110]
0000000000186814	ldp	x20, x19, [sp, #0x100]
0000000000186818	ldp	x22, x21, [sp, #0xf0]
000000000018681c	ldp	x24, x23, [sp, #0xe0]
0000000000186820	ldp	x26, x25, [sp, #0xd0]
0000000000186824	ldp	x28, x27, [sp, #0xc0]
0000000000186828	add	sp, sp, #0x120
000000000018682c	ret
0000000000186830	mov	x20, x0
0000000000186834	ldursb	w8, [x29, #-0x69]
0000000000186838	tbz	w8, #0x1f, 0x18684c
000000000018683c	ldur	x0, [x29, #-0x80]
0000000000186840	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000186844	b	0x18684c
0000000000186848	mov	x20, x0
000000000018684c	ldrsb	w8, [sp, #0x17]
0000000000186850	tbz	w8, #0x1f, 0x186864
0000000000186854	ldr	x0, [sp]
0000000000186858	bl	0x889280 ; symbol stub for: __ZdlPv
000000000018685c	b	0x186864
0000000000186860	mov	x20, x0
0000000000186864	ldrsb	w8, [sp, #0x87]
0000000000186868	tbz	w8, #0x1f, 0x18687c
000000000018686c	ldr	x0, [sp, #0x70]
0000000000186870	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000186874	b	0x18687c
0000000000186878	mov	x20, x0
000000000018687c	ldrsb	w8, [sp, #0x67]
0000000000186880	tbz	w8, #0x1f, 0x186894
0000000000186884	ldr	x0, [sp, #0x50]
0000000000186888	bl	0x889280 ; symbol stub for: __ZdlPv
000000000018688c	b	0x186894
; ... (truncated 46 instructions)
```

### `MDLConnTab::GenerateCDXTree(CDXObject*, CDXPage*, int&, std::__1::map<int, std::__1::vector<int, std::__1::allocator<int>>, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, std::__1::vector<int, std::__1::allocator<int>>>>>*, bool, std::__1::map<int, CDXFragment*, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, CDXFragment*>>>*, std::__1::vector<std::__1::pair<int, int>, std::__1::allocator<std::__1::pair<int, int>>>*) const`

- **符号原名**：`__ZNK10MDLConnTab15GenerateCDXTreeEP9CDXObjectP7CDXPageRiPNSt3__13mapIiNS5_6vectorIiNS5_9allocatorIiEEEENS5_4lessIiEENS8_INS5_4pairIKiSA_EEEEEEbPNS6_IiP11CDXFragmentSC_NS8_INSD_ISE_SK_EEEEEEPNS7_INSD_IiiEENS8_ISP_EEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：295 行

```asm
0000000000517ba0	stp	x28, x27, [sp, #-0x60]!
0000000000517ba4	stp	x26, x25, [sp, #0x10]
0000000000517ba8	stp	x24, x23, [sp, #0x20]
0000000000517bac	stp	x22, x21, [sp, #0x30]
0000000000517bb0	stp	x20, x19, [sp, #0x40]
0000000000517bb4	stp	x29, x30, [sp, #0x50]
0000000000517bb8	add	x29, sp, #0x50
0000000000517bbc	sub	sp, sp, #0x3f0
0000000000517bc0	mov	x26, x7
0000000000517bc4	mov	x20, x6
0000000000517bc8	mov	x19, x5
0000000000517bcc	mov	x24, x4
0000000000517bd0	mov	x23, x3
0000000000517bd4	mov	x25, x2
0000000000517bd8	mov	x27, x1
0000000000517bdc	mov	x22, x0
0000000000517be0	bl	__ZNK10MDLConnTab5AtomsEv
0000000000517be4	ldp	x8, x9, [x0]
0000000000517be8	cmp	x8, x9
0000000000517bec	b.ne	0x517c10
0000000000517bf0	ldp	x8, x9, [x22, #0x128]
0000000000517bf4	cmp	x8, x9
0000000000517bf8	b.ne	0x517c10
0000000000517bfc	mov	x0, x22
0000000000517c00	bl	__ZNK10MDLConnTab7SGroupsEv
0000000000517c04	ldp	x8, x9, [x0]
0000000000517c08	cmp	x8, x9
0000000000517c0c	b.eq	0x517ee4
0000000000517c10	cbz	x20, 0x517c1c
0000000000517c14	mov	x21, #0x0
0000000000517c18	b	0x517c44
0000000000517c1c	mov	w0, #0x158
0000000000517c20	bl	0x889298 ; symbol stub for: __Znwm
0000000000517c24	mov	x21, x0
0000000000517c28	ldr	w8, [x23]
0000000000517c2c	add	w1, w8, #0x1
0000000000517c30	str	w1, [x23]
0000000000517c34	bl	__ZN11CDXFragmentC1Ei
0000000000517c38	mov	x0, x27
0000000000517c3c	mov	x1, x21
0000000000517c40	bl	__ZN9CDXObject8AddChildEPS_
0000000000517c44	mov	x0, x22
0000000000517c48	bl	__ZNK10MDLConnTab5AtomsEv
0000000000517c4c	mov	x27, x0
0000000000517c50	mov	x0, x22
0000000000517c54	bl	__ZNK10MDLConnTab25GetPreferredCDXBondLengthEv
0000000000517c58	adrp	x8, 1092 ; 0x95b000
0000000000517c5c	ldr	d1, [x8, #0xbe8]
0000000000517c60	ldrb	w5, [x22, #0x170]
0000000000517c64	fdiv	d0, d0, d1
0000000000517c68	add	x0, sp, #0x1e0
0000000000517c6c	mov	x1, x27
0000000000517c70	mov	w2, #0x1
0000000000517c74	mov	w3, #-0x1
0000000000517c78	mov	w4, #-0x1
0000000000517c7c	bl	__ZN11RangeFinderI14MDLConnTabAtomEC2ERKNSt3__16vectorIS0_NS2_9allocatorIS0_EEEEdiiib
0000000000517c80	str	x26, [sp]
0000000000517c84	add	x0, sp, #0x40
0000000000517c88	add	x4, sp, #0x1e0
0000000000517c8c	mov	x1, x22
0000000000517c90	mov	x2, x21
0000000000517c94	mov	x3, x25
0000000000517c98	mov	x5, x23
0000000000517c9c	mov	x6, x24
0000000000517ca0	mov	x7, x20
0000000000517ca4	bl	__ZN17MoleculeGeneratorC2ERK10MDLConnTabP11CDXFragmentP7CDXPageRK11RangeFinderI14MDLConnTabAtomERiPNSt3__13mapIiNSD_6vectorIiNSD_9allocatorIiEEEENSD_4lessIiEENSG_INSD_4pairIKiSI_EEEEEEPNSE_IiS4_SK_NSG_INSL_ISM_S4_EEEEEEPNSF_INSL_IiiEENSG_ISV_EEEE
0000000000517ca8	ldr	x8, [x22]
0000000000517cac	ldr	x8, [x8, #0x18]
0000000000517cb0	add	x1, sp, #0x40
0000000000517cb4	mov	x0, x22
0000000000517cb8	blr	x8
0000000000517cbc	stp	xzr, xzr, [sp, #0x28]
0000000000517cc0	str	xzr, [sp, #0x38]
0000000000517cc4	mov	x0, x22
0000000000517cc8	bl	__ZNK10MDLConnTab7SGroupsEv
0000000000517ccc	add	x1, sp, #0x28
0000000000517cd0	bl	__Z33SortSGroupsByContainmentHierarchyRKNSt3__16vectorI16MDLConnTabSGroupNS_9allocatorIS1_EEEERS4_
0000000000517cd4	stp	xzr, xzr, [sp, #0x10]
0000000000517cd8	str	xzr, [sp, #0x20]
0000000000517cdc	ldp	x23, x26, [sp, #0x28]
0000000000517ce0	add	x8, sp, #0x10
0000000000517ce4	str	x8, [sp, #0x228]
0000000000517ce8	cmp	x23, x26
0000000000517cec	b.eq	0x517d80
0000000000517cf0	add	x0, sp, #0x230
0000000000517cf4	mov	x1, x23
0000000000517cf8	bl	__ZN16MDLConnTabSGroupC2ERKS_
0000000000517cfc	add	x0, sp, #0x228
0000000000517d00	add	x1, sp, #0x230
0000000000517d04	bl	__ZZN12_GLOBAL__N_122SeparateTagDataSgroupsERNSt3__16vectorI16MDLConnTabSGroupNS0_9allocatorIS2_EEEEENK3$_1clIS2_EEDaT_
0000000000517d08	mov	x24, x0
0000000000517d0c	add	x0, sp, #0x230
0000000000517d10	bl	__ZN16MDLConnTabSGroupD2Ev
0000000000517d14	tbnz	w24, #0x0, 0x517d2c
0000000000517d18	add	x23, x23, #0x1b8
0000000000517d1c	cmp	x23, x26
0000000000517d20	b.ne	0x517cf0
0000000000517d24	mov	x23, x26
0000000000517d28	b	0x517d80
0000000000517d2c	cmp	x23, x26
0000000000517d30	b.eq	0x517d80
0000000000517d34	add	x24, x23, #0x1b8
0000000000517d38	cmp	x24, x26
0000000000517d3c	b.eq	0x517d80
0000000000517d40	add	x0, sp, #0x230
0000000000517d44	mov	x1, x24
0000000000517d48	bl	__ZN16MDLConnTabSGroupC2ERKS_
0000000000517d4c	add	x0, sp, #0x228
0000000000517d50	add	x1, sp, #0x230
0000000000517d54	bl	__ZZN12_GLOBAL__N_122SeparateTagDataSgroupsERNSt3__16vectorI16MDLConnTabSGroupNS0_9allocatorIS2_EEEEENK3$_1clIS2_EEDaT_
0000000000517d58	mov	x25, x0
0000000000517d5c	add	x0, sp, #0x230
0000000000517d60	bl	__ZN16MDLConnTabSGroupD2Ev
0000000000517d64	tbnz	w25, #0x0, 0x517d78
0000000000517d68	mov	x0, x23
0000000000517d6c	mov	x1, x24
0000000000517d70	bl	__ZN16MDLConnTabSGroupaSEOS_
0000000000517d74	add	x23, x23, #0x1b8
0000000000517d78	add	x24, x24, #0x1b8
0000000000517d7c	b	0x517d38
0000000000517d80	ldr	x2, [sp, #0x30]
0000000000517d84	add	x0, sp, #0x28
0000000000517d88	mov	x1, x23
0000000000517d8c	bl	__ZNSt3__16vectorI16MDLConnTabSGroupNS_9allocatorIS1_EEE5eraseENS_11__wrap_iterIPKS1_EES8_
0000000000517d90	add	x0, sp, #0x40
0000000000517d94	add	x1, sp, #0x28
0000000000517d98	bl	__ZN17MoleculeGenerator9DoSGroupsERNSt3__16vectorI16MDLConnTabSGroupNS0_9allocatorIS2_EEEE
0000000000517d9c	mov	x0, x22
0000000000517da0	bl	__ZNK10MDLConnTab5AtomsEv
0000000000517da4	ldr	x23, [x0]
0000000000517da8	mov	x0, x22
0000000000517dac	bl	__ZNK10MDLConnTab5AtomsEv
0000000000517db0	ldr	x24, [x0, #0x8]
0000000000517db4	cmp	x23, x24
0000000000517db8	b.eq	0x517dd0
0000000000517dbc	add	x0, sp, #0x40
0000000000517dc0	mov	x1, x23
0000000000517dc4	bl	__ZN17MoleculeGeneratorclERK14MDLConnTabAtom
0000000000517dc8	add	x23, x23, #0x128
0000000000517dcc	b	0x517db4
0000000000517dd0	mov	x0, x22
0000000000517dd4	bl	__ZNK10MDLConnTab5BondsEv
0000000000517dd8	ldr	x23, [x0]
0000000000517ddc	mov	x0, x22
0000000000517de0	bl	__ZNK10MDLConnTab5BondsEv
0000000000517de4	ldr	x24, [x0, #0x8]
0000000000517de8	cmp	x23, x24
0000000000517dec	b.eq	0x517e04
0000000000517df0	add	x0, sp, #0x40
0000000000517df4	mov	x1, x23
0000000000517df8	bl	__ZN17MoleculeGeneratorclERK14MDLConnTabBond
0000000000517dfc	add	x23, x23, #0x50
0000000000517e00	b	0x517de8
0000000000517e04	add	x0, sp, #0x40
0000000000517e08	add	x1, sp, #0x28
0000000000517e0c	bl	__ZN17MoleculeGenerator13DoSGroupsDataERNSt3__16vectorI16MDLConnTabSGroupNS0_9allocatorIS2_EEEE
0000000000517e10	ldr	x0, [sp, #0x40]
0000000000517e14	bl	__Z20FixNestingOfBracketsP7CDXPage
0000000000517e18	add	x1, x22, #0x128
0000000000517e1c	add	x0, sp, #0x40
0000000000517e20	bl	__ZN17MoleculeGenerator17Convert3DFeaturesERKNSt3__16vectorI19MDLConnTab3DFeatureNS0_9allocatorIS2_EEEE
0000000000517e24	add	x0, sp, #0x40
0000000000517e28	bl	__ZN17MoleculeGenerator27ConvertTemplatesToFragmentsEv
0000000000517e2c	ldr	x22, [sp, #0x60]
0000000000517e30	ldr	x8, [sp, #0x68]
0000000000517e34	cmp	x22, x8
0000000000517e38	b.eq	0x517e50
0000000000517e3c	ldr	x1, [x22]
0000000000517e40	add	x0, sp, #0x40
0000000000517e44	bl	__ZN17MoleculeGenerator29AssignOneFragmentBondOrderingEP7CDXNode
0000000000517e48	add	x22, x22, #0x8
0000000000517e4c	b	0x517e30
0000000000517e50	add	x0, sp, #0x40
0000000000517e54	bl	__ZN17MoleculeGenerator23TranslateCaretPositionsEv
0000000000517e58	add	x0, sp, #0x40
0000000000517e5c	mov	x1, x21
0000000000517e60	mov	x2, x20
0000000000517e64	bl	__ZN17MoleculeGenerator21DoExternalConnectionsEP11CDXFragmentPNSt3__13mapIiS1_NS2_4lessIiEENS2_9allocatorINS2_4pairIKiS1_EEEEEE
0000000000517e68	add	x0, sp, #0x40
0000000000517e6c	bl	__ZN17MoleculeGenerator14DoMulticentersEv
0000000000517e70	add	x0, sp, #0x40
0000000000517e74	bl	__ZN17MoleculeGenerator32InterpretEnhancedStereochemistryEv
0000000000517e78	add	x0, sp, #0x40
0000000000517e7c	mov	x1, x21
0000000000517e80	mov	x2, x20
0000000000517e84	mov	x3, x19
0000000000517e88	bl	__ZN17MoleculeGenerator16ProcessFragmentsEP11CDXFragmentPNSt3__13mapIiS1_NS2_4lessIiEENS2_9allocatorINS2_4pairIKiS1_EEEEEEb
0000000000517e8c	add	x19, sp, #0x28
0000000000517e90	add	x20, sp, #0x10
0000000000517e94	add	x0, sp, #0x40
0000000000517e98	add	x1, sp, #0x28
0000000000517e9c	add	x2, sp, #0x10
0000000000517ea0	bl	__ZN17MoleculeGenerator27GenerateSGroupObjectTagDataERKNSt3__16vectorI16MDLConnTabSGroupNS0_9allocatorIS2_EEEES7_
0000000000517ea4	str	x20, [sp, #0x230]
0000000000517ea8	add	x0, sp, #0x230
0000000000517eac	bl	__ZNSt3__16vectorI16MDLConnTabSGroupNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
0000000000517eb0	str	x19, [sp, #0x230]
0000000000517eb4	add	x0, sp, #0x230
0000000000517eb8	bl	__ZNSt3__16vectorI16MDLConnTabSGroupNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
0000000000517ebc	add	x0, sp, #0x40
0000000000517ec0	bl	__ZN17MoleculeGeneratorD2Ev
0000000000517ec4	add	sp, sp, #0x3f0
0000000000517ec8	ldp	x29, x30, [sp, #0x50]
0000000000517ecc	ldp	x20, x19, [sp, #0x40]
0000000000517ed0	ldp	x22, x21, [sp, #0x30]
0000000000517ed4	ldp	x24, x23, [sp, #0x20]
0000000000517ed8	ldp	x26, x25, [sp, #0x10]
0000000000517edc	ldp	x28, x27, [sp], #0x60
0000000000517ee0	ret
0000000000517ee4	mov	w0, #0x1b8
0000000000517ee8	bl	0x889298 ; symbol stub for: __Znwm
0000000000517eec	mov	x20, x0
0000000000517ef0	ldr	w8, [x23]
0000000000517ef4	add	w19, w8, #0x1
0000000000517ef8	str	w19, [x23]
0000000000517efc	adrp	x1, 1022 ; 0x915000
0000000000517f00	add	x1, x1, #0x2f9 ; literal pool for: ""
0000000000517f04	add	x0, sp, #0x230
0000000000517f08	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000517f0c	add	x2, sp, #0x230
0000000000517f10	mov	x0, x20
0000000000517f14	mov	x1, x19
0000000000517f18	bl	__ZN7CDXTextC1EiRKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000517f1c	ldrsb	w8, [sp, #0x247]
0000000000517f20	tbz	w8, #0x1f, 0x517f2c
0000000000517f24	ldr	x0, [sp, #0x230]
0000000000517f28	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000517f2c	mov	x0, x27
0000000000517f30	mov	x1, x20
0000000000517f34	bl	__ZN9CDXObject8AddChildEPS_
0000000000517f38	adrp	x1, 1046 ; 0x92d000
0000000000517f3c	add	x1, x1, #0xd77 ; literal pool for: "No-Structure"
0000000000517f40	add	x0, sp, #0x230
0000000000517f44	bl	__ZN9CDXStringC1EPKc
0000000000517f48	add	x1, sp, #0x230
0000000000517f4c	mov	x0, x20
0000000000517f50	bl	__ZN7CDXText7SetTextERK9CDXString
0000000000517f54	ldr	x0, [sp, #0x248]
0000000000517f58	cbz	x0, 0x517f64
0000000000517f5c	str	x0, [sp, #0x250]
0000000000517f60	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000517f64	ldrsb	w8, [sp, #0x247]
0000000000517f68	tbz	w8, #0x1f, 0x517ec4
0000000000517f6c	ldr	x0, [sp, #0x230]
0000000000517f70	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000517f74	b	0x517ec4
0000000000517f78	mov	x19, x0
0000000000517f7c	add	x0, sp, #0x230
0000000000517f80	bl	__ZN9CDXStringD1Ev
0000000000517f84	b	0x518034
; ... (truncated 45 instructions)
```

### `MDLConnTab::ReadObjectTag(CDXObject const&, std::__1::vector<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::allocator<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>> const&, int)`

- **符号原名**：`__ZN10MDLConnTab13ReadObjectTagERK9CDXObjectRKNSt3__16vectorINS3_12basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEENS8_ISA_EEEEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：288 行

```asm
00000000001745e0	stp	x28, x27, [sp, #-0x60]!
00000000001745e4	stp	x26, x25, [sp, #0x10]
00000000001745e8	stp	x24, x23, [sp, #0x20]
00000000001745ec	stp	x22, x21, [sp, #0x30]
00000000001745f0	stp	x20, x19, [sp, #0x40]
00000000001745f4	stp	x29, x30, [sp, #0x50]
00000000001745f8	add	x29, sp, #0x50
00000000001745fc	sub	sp, sp, #0x270
0000000000174600	str	w3, [sp, #0x34]
0000000000174604	mov	x24, x2
0000000000174608	mov	x21, x0
000000000017460c	ldr	x9, [x0, #0x1b8]
0000000000174610	cbz	x9, 0x17464c
0000000000174614	add	x10, x21, #0x1b8
0000000000174618	mov	x8, x10
000000000017461c	ldr	x11, [x9, #0x20]
0000000000174620	add	x12, x9, #0x8
0000000000174624	cmp	x11, x1
0000000000174628	csel	x11, x12, x9, lo
000000000017462c	csel	x8, x8, x9, lo
0000000000174630	ldr	x9, [x11]
0000000000174634	cbnz	x9, 0x17461c
0000000000174638	cmp	x8, x10
000000000017463c	b.eq	0x17464c
0000000000174640	ldr	x8, [x8, #0x20]
0000000000174644	cmp	x8, x1
0000000000174648	b.ls	0x1749bc
000000000017464c	str	x1, [sp]
0000000000174650	mov	x0, x1
0000000000174654	mov	w1, #0x8011
0000000000174658	bl	__ZNK9CDXObject16ContainedObjectsE10CDXDatumID
000000000017465c	ldp	x20, x8, [x24]
0000000000174660	str	x8, [sp, #0x28]
0000000000174664	cmp	x20, x8
0000000000174668	b.eq	0x1749a4
000000000017466c	mov	x26, x0
0000000000174670	mov	x23, x1
0000000000174674	add	x10, x21, #0x110
0000000000174678	add	x8, sp, #0x50
000000000017467c	add	x9, x8, #0xc0
0000000000174680	stp	x10, x9, [sp, #0x18]
0000000000174684	add	x9, x8, #0x148
0000000000174688	add	x8, x8, #0x158
000000000017468c	stp	x8, x9, [sp, #0x8]
0000000000174690	adrp	x28, 2145 ; 0x9d5000
0000000000174694	add	x28, x28, #0x3e0
0000000000174698	adrp	x25, 2146 ; 0x9d6000
000000000017469c	add	x25, x25, #0x8b0
00000000001746a0	cmp	x26, x23
00000000001746a4	b.eq	0x174994
00000000001746a8	mov	x22, x26
00000000001746ac	ldr	x0, [x22, #0x28]
00000000001746b0	cbz	x0, 0x17488c
00000000001746b4	mov	x1, x28
00000000001746b8	mov	x2, x25
00000000001746bc	mov	x3, #0x0
00000000001746c0	bl	0x889340 ; symbol stub for: ___dynamic_cast
00000000001746c4	cbz	x0, 0x17488c
00000000001746c8	mov	x27, x0
00000000001746cc	ldrsb	w8, [x0, #0x17f]
00000000001746d0	tbnz	w8, #0x1f, 0x1746ec
00000000001746d4	add	x8, x27, #0x168
00000000001746d8	ldr	q0, [x8]
00000000001746dc	stur	q0, [x29, #-0xa0]
00000000001746e0	ldr	x8, [x8, #0x10]
00000000001746e4	stur	x8, [x29, #-0x90]
00000000001746e8	b	0x1746f8
00000000001746ec	ldp	x1, x2, [x27, #0x168]
00000000001746f0	sub	x0, x29, #0xa0
00000000001746f4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000001746f8	sub	x8, x29, #0xb8
00000000001746fc	sub	x0, x29, #0xa0
0000000000174700	bl	__ZN2cs23TrimWhitespaceLeftRightERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000174704	ldursb	w8, [x29, #-0xa1]
0000000000174708	tbz	w8, #0x1f, 0x174714
000000000017470c	ldur	x0, [x29, #-0xb8]
0000000000174710	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000174714	ldrb	w8, [x27, #0x157]
0000000000174718	sxtb	w9, w8
000000000017471c	ldr	x10, [x27, #0x148]
0000000000174720	cmp	w9, #0x0
0000000000174724	csel	x2, x10, x8, lt
0000000000174728	ldrb	w10, [x20, #0x17]
000000000017472c	sxtb	w9, w10
0000000000174730	ldr	x11, [x20, #0x8]
0000000000174734	cmp	w9, #0x0
0000000000174738	csel	x10, x11, x10, lt
000000000017473c	cmp	x2, x10
0000000000174740	b.ne	0x174874
0000000000174744	add	x27, x27, #0x140
0000000000174748	ldr	x10, [x20]
000000000017474c	cmp	w9, #0x0
0000000000174750	csel	x1, x10, x20, lt
0000000000174754	tbnz	w8, #0x7, 0x174784
0000000000174758	cbz	x2, 0x174790
000000000017475c	mov	x9, x27
0000000000174760	ldrb	w10, [x9]
0000000000174764	ldrb	w11, [x1]
0000000000174768	cmp	w10, w11
000000000017476c	b.ne	0x174874
0000000000174770	add	x9, x9, #0x1
0000000000174774	add	x1, x1, #0x1
0000000000174778	subs	x8, x8, #0x1
000000000017477c	b.ne	0x174760
0000000000174780	b	0x174790
0000000000174784	ldr	x0, [x27]
0000000000174788	bl	0x88967c ; symbol stub for: _memcmp
000000000017478c	cbnz	w0, 0x174874
0000000000174790	ldurb	w8, [x29, #-0x89]
0000000000174794	sxtb	w9, w8
0000000000174798	ldur	x10, [x29, #-0x98]
000000000017479c	cmp	w9, #0x0
00000000001747a0	csel	x8, x10, x8, lt
00000000001747a4	cbz	x8, 0x174874
00000000001747a8	ldp	x19, x24, [x21, #0x110]
00000000001747ac	sub	x0, x29, #0x80
00000000001747b0	adrp	x1, 1959 ; 0x91b000
00000000001747b4	add	x1, x1, #0x7f1 ; literal pool for: "SUP"
00000000001747b8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000001747bc	sub	x8, x24, x19
00000000001747c0	lsr	x8, x8, #3
00000000001747c4	mov	w24, #0x1
00000000001747c8	mov	w9, #0xb587
00000000001747cc	movk	w9, #0x586f, lsl #16
00000000001747d0	madd	w1, w8, w9, w24
00000000001747d4	add	x0, sp, #0x50
00000000001747d8	sub	x2, x29, #0x80
00000000001747dc	bl	__ZN16MDLConnTabSGroupC1EiRKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000001747e0	ldursb	w8, [x29, #-0x69]
00000000001747e4	mov	x19, #-0x5555555555555556
00000000001747e8	movk	x19, #0xaaa, lsl #48
00000000001747ec	tbz	w8, #0x1f, 0x1747f8
00000000001747f0	ldur	x0, [x29, #-0x80]
00000000001747f4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001747f8	ldp	x9, x8, [x21, #0x110]
00000000001747fc	sub	x8, x8, x9
0000000000174800	lsr	x8, x8, #3
0000000000174804	mov	w9, #0xb587
0000000000174808	movk	w9, #0x586f, lsl #16
000000000017480c	madd	w8, w8, w9, w24
0000000000174810	str	w8, [sp, #0x60]
0000000000174814	mov	w8, #0xc
0000000000174818	str	w8, [sp, #0x58]
000000000017481c	mov	w8, #0x20
0000000000174820	strb	w8, [sp, #0x194]
0000000000174824	ldr	w8, [sp, #0x34]
0000000000174828	str	w8, [sp, #0x1b0]
000000000017482c	ldr	x0, [sp, #0x20]
0000000000174830	mov	x1, x27
0000000000174834	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
0000000000174838	mov	x24, #-0x5555555555555556
000000000017483c	movk	x24, #0xaaab
0000000000174840	add	x8, sp, #0x38
0000000000174844	sub	x0, x29, #0xa0
0000000000174848	bl	__ZN2cs23TrimWhitespaceLeftRightERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000017484c	ldp	x9, x8, [sp, #0x1a0]
0000000000174850	cmp	x9, x8
0000000000174854	b.hs	0x1748c8
0000000000174858	ldur	q0, [sp, #0x38]
000000000017485c	ldr	x8, [sp, #0x48]
0000000000174860	str	x8, [x9, #0x10]
0000000000174864	str	q0, [x9]
0000000000174868	add	x8, x9, #0x18
000000000017486c	str	x8, [sp, #0x1a0]
0000000000174870	b	0x174978
0000000000174874	mov	w27, #0x1
0000000000174878	ldursb	w8, [x29, #-0x89]
000000000017487c	tbz	w8, #0x1f, 0x174888
0000000000174880	ldur	x0, [x29, #-0xa0]
0000000000174884	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000174888	cbz	w27, 0x174994
000000000017488c	ldr	x9, [x22, #0x8]
0000000000174890	cbz	x9, 0x1748a4
0000000000174894	mov	x8, x9
0000000000174898	ldr	x9, [x9]
000000000017489c	cbnz	x9, 0x174894
00000000001748a0	b	0x1748b8
00000000001748a4	ldr	x8, [x22, #0x10]
00000000001748a8	ldr	x9, [x8]
00000000001748ac	cmp	x9, x22
00000000001748b0	mov	x22, x8
00000000001748b4	b.ne	0x1748a4
00000000001748b8	mov	x22, x8
00000000001748bc	cmp	x8, x23
00000000001748c0	b.ne	0x1746ac
00000000001748c4	b	0x174994
00000000001748c8	ldr	x10, [sp, #0x198]
00000000001748cc	sub	x9, x9, x10
00000000001748d0	asr	x9, x9, #3
00000000001748d4	mul	x27, x9, x24
00000000001748d8	add	x9, x27, #0x1
00000000001748dc	cmp	x9, x19
00000000001748e0	b.hi	0x1749dc
00000000001748e4	sub	x8, x8, x10
00000000001748e8	asr	x8, x8, #3
00000000001748ec	mul	x8, x8, x24
00000000001748f0	lsl	x10, x8, #1
00000000001748f4	cmp	x10, x9
00000000001748f8	csel	x9, x10, x9, hi
00000000001748fc	mov	x10, #0x5555555555555555
0000000000174900	movk	x10, #0x555, lsl #48
0000000000174904	cmp	x8, x10
0000000000174908	csel	x1, x9, x19, lo
000000000017490c	ldr	x0, [sp, #0x8]
0000000000174910	stur	x0, [x29, #-0x60]
0000000000174914	cbz	x1, 0x174920
0000000000174918	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorINS_12basic_stringIcNS_11char_traitsIcEENS1_IcEEEEEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERSA_m
000000000017491c	b	0x174924
0000000000174920	mov	x0, #0x0
0000000000174924	mov	w9, #0x18
0000000000174928	madd	x8, x27, x9, x0
000000000017492c	stp	x0, x8, [x29, #-0x80]
0000000000174930	madd	x9, x1, x9, x0
0000000000174934	stur	x9, [x29, #-0x68]
0000000000174938	ldur	q0, [sp, #0x38]
000000000017493c	ldr	x9, [sp, #0x48]
0000000000174940	str	x9, [x8, #0x10]
0000000000174944	str	q0, [x8], #0x18
0000000000174948	stp	xzr, xzr, [sp, #0x40]
000000000017494c	str	xzr, [sp, #0x38]
0000000000174950	stur	x8, [x29, #-0x70]
0000000000174954	sub	x1, x29, #0x80
0000000000174958	ldr	x0, [sp, #0x10]
000000000017495c	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE26__swap_out_circular_bufferERNS_14__split_bufferIS6_RS7_EE
0000000000174960	sub	x0, x29, #0x80
0000000000174964	bl	__ZNSt3__114__split_bufferINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEERNS4_IS6_EEED2Ev
0000000000174968	ldrsb	w8, [sp, #0x4f]
000000000017496c	tbz	w8, #0x1f, 0x174978
0000000000174970	ldr	x0, [sp, #0x38]
0000000000174974	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000174978	add	x1, sp, #0x50
000000000017497c	ldr	x0, [sp, #0x18]
0000000000174980	bl	__ZNSt3__16vectorI16MDLConnTabSGroupNS_9allocatorIS1_EEE9push_backB8ue170006ERKS1_
0000000000174984	add	x0, sp, #0x50
0000000000174988	bl	__ZN16MDLConnTabSGroupD2Ev
000000000017498c	mov	w27, #0x0
0000000000174990	b	0x174878
0000000000174994	add	x20, x20, #0x18
0000000000174998	ldr	x8, [sp, #0x28]
000000000017499c	cmp	x20, x8
00000000001749a0	b.ne	0x1746a0
00000000001749a4	add	x0, x21, #0x1b0
00000000001749a8	ldr	x8, [sp]
00000000001749ac	str	x8, [sp, #0x50]
00000000001749b0	add	x1, sp, #0x50
00000000001749b4	add	x2, sp, #0x50
00000000001749b8	bl	__ZNSt3__16__treeIPK9CDXObjectNS_4lessIS3_EENS_9allocatorIS3_EEE25__emplace_unique_key_argsIS3_JS3_EEENS_4pairINS_15__tree_iteratorIS3_PNS_11__tree_nodeIS3_PvEElEEbEERKT_DpOT0_
00000000001749bc	add	sp, sp, #0x270
00000000001749c0	ldp	x29, x30, [sp, #0x50]
00000000001749c4	ldp	x20, x19, [sp, #0x40]
; ... (truncated 38 instructions)
```

### `MDLConnTab::MDLConnTab(bool, MDLReadESCMode, MDLWriteESCMode, std::__1::vector<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::allocator<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>> const*)`

- **符号原名**：`__ZN10MDLConnTabC2Eb14MDLReadESCMode15MDLWriteESCModePKNSt3__16vectorINS2_12basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEENS7_IS9_EEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：234 行

```asm
000000000059df78	sub	sp, sp, #0x120
000000000059df7c	stp	x28, x27, [sp, #0xc0]
000000000059df80	stp	x26, x25, [sp, #0xd0]
000000000059df84	stp	x24, x23, [sp, #0xe0]
000000000059df88	stp	x22, x21, [sp, #0xf0]
000000000059df8c	stp	x20, x19, [sp, #0x100]
000000000059df90	stp	x29, x30, [sp, #0x110]
000000000059df94	add	x29, sp, #0x110
000000000059df98	mov	x19, x0
000000000059df9c	adrp	x8, 1031 ; 0x9a4000
000000000059dfa0	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
000000000059dfa4	ldr	x8, [x8]
000000000059dfa8	stur	x8, [x29, #-0x60]
000000000059dfac	adrp	x8, 1071 ; 0x9cc000
000000000059dfb0	add	x8, x8, #0x940
000000000059dfb4	str	x8, [x0]
000000000059dfb8	str	wzr, [x0, #0x1c]
000000000059dfbc	mov	x21, x0
000000000059dfc0	str	xzr, [x21, #0x50]!
000000000059dfc4	stp	xzr, xzr, [x0, #0x58]
000000000059dfc8	mov	x20, x0
000000000059dfcc	str	xzr, [x20, #0x70]!
000000000059dfd0	movi.2d	v0, #0000000000000000
000000000059dfd4	mov	x23, x0
000000000059dfd8	str	q0, [x23, #0x98]!
000000000059dfdc	mov	x24, x0
000000000059dfe0	str	q0, [x24, #0xc8]!
000000000059dfe4	stp	xzr, xzr, [x0, #0x78]
000000000059dfe8	mov	x25, x0
000000000059dfec	str	q0, [x25, #0xf8]!
000000000059dff0	add	x22, x0, #0x160
000000000059dff4	stp	xzr, xzr, [x0, #0x160]
000000000059dff8	stur	q0, [x0, #0xa8]
000000000059dffc	stur	q0, [x0, #0xb8]
000000000059e000	stur	q0, [x0, #0xd8]
000000000059e004	stur	q0, [x0, #0xe8]
000000000059e008	stp	q0, q0, [x23, #0x70]
000000000059e00c	stp	q0, q0, [x23, #0x90]
000000000059e010	str	q0, [x23, #0xb0]
000000000059e014	str	x22, [x0, #0x158]
000000000059e018	strb	w1, [x0, #0x171]
000000000059e01c	str	w2, [x0, #0x174]
000000000059e020	str	w3, [x0, #0x178]
000000000059e024	add	x28, x0, #0x1b8
000000000059e028	stp	x28, xzr, [x0, #0x1b0]
000000000059e02c	add	x8, x0, #0x1d0
000000000059e030	stp	xzr, xzr, [x0, #0x1d0]
000000000059e034	stp	xzr, x8, [x0, #0x1c0]
000000000059e038	str	x8, [sp, #0x60]
000000000059e03c	stp	xzr, xzr, [x0, #0x1e0]
000000000059e040	add	x26, x0, #0x200
000000000059e044	stp	x26, xzr, [x0, #0x1f8]
000000000059e048	str	xzr, [x0, #0x208]
000000000059e04c	str	xzr, [x0, #0x1f0]
000000000059e050	add	x27, x0, #0x218
000000000059e054	str	xzr, [x0, #0x218]
000000000059e058	str	xzr, [x0, #0x220]
000000000059e05c	str	x27, [x0, #0x210]
000000000059e060	str	xzr, [x0, #0x10]
000000000059e064	strh	wzr, [x0, #0x18]
000000000059e068	strh	wzr, [x0, #0x17c]
000000000059e06c	str	xzr, [x0, #0x40]
000000000059e070	stp	q0, q0, [x0, #0x20]
000000000059e074	stp	xzr, xzr, [x0, #0x88]
000000000059e078	stp	q0, q0, [x0, #0x180]
000000000059e07c	str	q0, [x0, #0x1a0]
000000000059e080	mov	w8, #0x1
000000000059e084	str	w8, [x0, #0x48]
000000000059e088	strb	wzr, [x0, #0x4c]
000000000059e08c	str	xzr, [x0, #0x68]
000000000059e090	adrp	x9, 1097 ; 0x9e7000
000000000059e094	add	x9, x9, #0x338
000000000059e098	ldr	d0, [x9]
000000000059e09c	str	d0, [x0, #0x8]
000000000059e0a0	strb	w8, [x0, #0x170]
000000000059e0a4	cbz	x4, 0x59e0b8
000000000059e0a8	mov	x0, x19
000000000059e0ac	mov	x1, x4
000000000059e0b0	bl	__ZN10MDLConnTab34SetChemicallySignificantFieldNamesERKNSt3__16vectorINS0_12basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEENS5_IS7_EEEE
000000000059e0b4	b	0x59e138
000000000059e0b8	stp	x28, x22, [sp, #0x50]
000000000059e0bc	adrp	x1, 917 ; 0x933000
000000000059e0c0	add	x1, x1, #0xa7e ; literal pool for: "ISOMER"
000000000059e0c4	add	x22, sp, #0x68
000000000059e0c8	add	x0, sp, #0x68
000000000059e0cc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000059e0d0	add	x22, x22, #0x18
000000000059e0d4	adrp	x1, 917 ; 0x933000
000000000059e0d8	add	x1, x1, #0xa85 ; literal pool for: "STEREOLABEL"
000000000059e0dc	mov	x0, x22
000000000059e0e0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000059e0e4	add	x28, sp, #0x68
000000000059e0e8	add	x22, x28, #0x30
000000000059e0ec	adrp	x1, 917 ; 0x933000
000000000059e0f0	add	x1, x1, #0xa91 ; literal pool for: "CHIRALITY"
000000000059e0f4	mov	x0, x22
000000000059e0f8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000059e0fc	add	x2, x28, #0x48
000000000059e100	add	x1, sp, #0x68
000000000059e104	mov	x0, x20
000000000059e108	mov	w3, #0x3
000000000059e10c	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE18__assign_with_sizeB8ue170006IPKS6_SB_EEvT_T0_l
000000000059e110	mov	x20, #0x0
000000000059e114	add	x21, sp, #0x68
000000000059e118	add	x8, x21, x20
000000000059e11c	ldrsb	w9, [x8, #0x47]
000000000059e120	tbz	w9, #0x1f, 0x59e12c
000000000059e124	ldr	x0, [x8, #0x30]
000000000059e128	bl	0x889280 ; symbol stub for: __ZdlPv
000000000059e12c	sub	x20, x20, #0x18
000000000059e130	cmn	x20, #0x48
000000000059e134	b.ne	0x59e118
000000000059e138	ldur	x8, [x29, #-0x60]
000000000059e13c	adrp	x9, 1030 ; 0x9a4000
000000000059e140	ldr	x9, [x9, #0xc18] ; literal pool symbol address: ___stack_chk_guard
000000000059e144	ldr	x9, [x9]
000000000059e148	cmp	x9, x8
000000000059e14c	b.ne	0x59e174
000000000059e150	mov	x0, x19
000000000059e154	ldp	x29, x30, [sp, #0x110]
000000000059e158	ldp	x20, x19, [sp, #0x100]
000000000059e15c	ldp	x22, x21, [sp, #0xf0]
000000000059e160	ldp	x24, x23, [sp, #0xe0]
000000000059e164	ldp	x26, x25, [sp, #0xd0]
000000000059e168	ldp	x28, x27, [sp, #0xc0]
000000000059e16c	add	sp, sp, #0x120
000000000059e170	ret
000000000059e174	bl	0x8893a0 ; symbol stub for: ___stack_chk_fail
000000000059e178	stp	x25, x24, [sp, #0x38]
000000000059e17c	str	x23, [sp, #0x48]
000000000059e180	stp	x0, x21, [sp, #0x28]
000000000059e184	mov	x21, #0x0
000000000059e188	add	x22, sp, #0x68
000000000059e18c	add	x8, x22, x21
000000000059e190	ldrsb	w9, [x8, #0x47]
000000000059e194	tbz	w9, #0x1f, 0x59e1a0
000000000059e198	ldr	x0, [x8, #0x30]
000000000059e19c	bl	0x889280 ; symbol stub for: __ZdlPv
000000000059e1a0	sub	x21, x21, #0x18
000000000059e1a4	cmn	x21, #0x48
000000000059e1a8	b.ne	0x59e18c
000000000059e1ac	b	0x59e1f8
000000000059e1b0	b	0x59e1b8
000000000059e1b4	stp	x28, x22, [sp, #0x50]
000000000059e1b8	stp	x25, x24, [sp, #0x38]
000000000059e1bc	str	x23, [sp, #0x48]
000000000059e1c0	stp	x0, x21, [sp, #0x28]
000000000059e1c4	b	0x59e1f8
000000000059e1c8	stp	x25, x24, [sp, #0x38]
000000000059e1cc	str	x23, [sp, #0x48]
000000000059e1d0	stp	x0, x21, [sp, #0x28]
000000000059e1d4	add	x21, sp, #0x68
000000000059e1d8	sub	x23, x22, #0x18
000000000059e1dc	ldursb	w8, [x22, #-0x1]
000000000059e1e0	tbz	w8, #0x1f, 0x59e1ec
000000000059e1e4	ldur	x0, [x22, #-0x18]
000000000059e1e8	bl	0x889280 ; symbol stub for: __ZdlPv
000000000059e1ec	mov	x22, x23
000000000059e1f0	cmp	x23, x21
000000000059e1f4	b.ne	0x59e1d8
000000000059e1f8	add	x9, x19, #0xb0
000000000059e1fc	add	x8, x19, #0xe0
000000000059e200	stp	x8, x9, [sp, #0x18]
000000000059e204	add	x9, x19, #0x110
000000000059e208	add	x8, x19, #0x128
000000000059e20c	stp	x8, x9, [sp, #0x8]
000000000059e210	add	x28, x19, #0x140
000000000059e214	add	x22, x19, #0x158
000000000059e218	add	x23, x19, #0x1b0
000000000059e21c	add	x24, x19, #0x1c8
000000000059e220	add	x21, x19, #0x1e0
000000000059e224	add	x25, x19, #0x1f8
000000000059e228	ldr	x1, [x27]
000000000059e22c	add	x0, x19, #0x210
000000000059e230	bl	__ZNSt3__16__treeIPK19CDXChemicalPropertyNS_4lessIS3_EENS_9allocatorIS3_EEE7destroyEPNS_11__tree_nodeIS3_PvEE
000000000059e234	ldr	x1, [x26]
000000000059e238	mov	x0, x25
000000000059e23c	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_3setIiNS_4lessIiEENS_9allocatorIiEEEEEENS_19__map_value_compareIiS8_S4_Lb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
000000000059e240	str	x21, [sp, #0x68]
000000000059e244	add	x0, sp, #0x68
000000000059e248	bl	__ZNSt3__16vectorINS_3setIiNS_4lessIiEENS_9allocatorIiEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
000000000059e24c	ldr	x8, [sp, #0x60]
000000000059e250	ldr	x1, [x8]
000000000059e254	mov	x0, x24
000000000059e258	bl	__ZNSt3__16__treeINS_12__value_typeIiP11CDXFragmentEENS_19__map_value_compareIiS4_NS_4lessIiEELb1EEENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
000000000059e25c	ldr	x8, [sp, #0x50]
000000000059e260	ldr	x1, [x8]
000000000059e264	mov	x0, x23
000000000059e268	bl	__ZNSt3__16__treeIPK9CDXObjectNS_4lessIS3_EENS_9allocatorIS3_EEE7destroyEPNS_11__tree_nodeIS3_PvEE
000000000059e26c	ldr	x8, [sp, #0x58]
000000000059e270	ldr	x1, [x8]
000000000059e274	mov	x0, x22
000000000059e278	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000059e27c	str	x28, [sp, #0x68]
000000000059e280	add	x0, sp, #0x68
000000000059e284	bl	__ZNSt3__16vectorI20MDLConnTabCollectionNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
000000000059e288	ldr	x8, [sp, #0x8]
000000000059e28c	str	x8, [sp, #0x68]
000000000059e290	add	x0, sp, #0x68
000000000059e294	bl	__ZNSt3__16vectorI19MDLConnTab3DFeatureNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
000000000059e298	ldr	x8, [sp, #0x10]
000000000059e29c	str	x8, [sp, #0x68]
000000000059e2a0	add	x0, sp, #0x68
000000000059e2a4	bl	__ZNSt3__16vectorI16MDLConnTabSGroupNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
000000000059e2a8	ldr	x8, [sp, #0x38]
000000000059e2ac	str	x8, [sp, #0x68]
000000000059e2b0	add	x0, sp, #0x68
000000000059e2b4	bl	__ZNSt3__16vectorI21MDLConnTabRGroupLogicNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
000000000059e2b8	ldr	x8, [sp, #0x18]
000000000059e2bc	str	x8, [sp, #0x68]
000000000059e2c0	add	x0, sp, #0x68
000000000059e2c4	bl	__ZNSt3__16vectorI15MDLConnTabSTextNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
000000000059e2c8	ldr	x8, [sp, #0x40]
000000000059e2cc	str	x8, [sp, #0x68]
000000000059e2d0	add	x0, sp, #0x68
000000000059e2d4	bl	__ZNSt3__16vectorI21MDLConnTabGroupAbbrevNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
000000000059e2d8	ldr	x8, [sp, #0x20]
000000000059e2dc	str	x8, [sp, #0x68]
000000000059e2e0	add	x0, sp, #0x68
000000000059e2e4	bl	__ZNSt3__16vectorI14MDLConnTabBondNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
000000000059e2e8	ldr	x8, [sp, #0x48]
000000000059e2ec	str	x8, [sp, #0x68]
000000000059e2f0	add	x0, sp, #0x68
000000000059e2f4	bl	__ZNSt3__16vectorI14MDLConnTabAtomNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
000000000059e2f8	str	x20, [sp, #0x68]
000000000059e2fc	add	x0, sp, #0x68
000000000059e300	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
000000000059e304	ldr	x8, [sp, #0x30]
000000000059e308	ldr	x0, [x8]
000000000059e30c	cbz	x0, 0x59e318
000000000059e310	str	x0, [x19, #0x58]
000000000059e314	bl	0x889280 ; symbol stub for: __ZdlPv
000000000059e318	ldr	x0, [sp, #0x28]
000000000059e31c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `MDLConnTab::CleanupLeftoverBonds(MDLConnTabBond&, int, std::__1::map<int, int, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, int>>>&, std::__1::map<int, std::__1::set<int, std::__1::less<int>, std::__1::allocator<int>>, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, std::__1::set<int, std::__1::less<int>, std::__1::allocator<int>>>>>&)`

- **符号原名**：`__ZN10MDLConnTab20CleanupLeftoverBondsER14MDLConnTabBondiRNSt3__13mapIiiNS2_4lessIiEENS2_9allocatorINS2_4pairIKiiEEEEEERNS3_IiNS2_3setIiS5_NS6_IiEEEES5_NS6_INS7_IS8_SF_EEEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：220 行

```asm
0000000000177c10	sub	sp, sp, #0x80
0000000000177c14	stp	x28, x27, [sp, #0x20]
0000000000177c18	stp	x26, x25, [sp, #0x30]
0000000000177c1c	stp	x24, x23, [sp, #0x40]
0000000000177c20	stp	x22, x21, [sp, #0x50]
0000000000177c24	stp	x20, x19, [sp, #0x60]
0000000000177c28	stp	x29, x30, [sp, #0x70]
0000000000177c2c	add	x29, sp, #0x70
0000000000177c30	mov	x23, x4
0000000000177c34	mov	x19, x3
0000000000177c38	mov	x20, x1
0000000000177c3c	mov	x21, x0
0000000000177c40	str	w2, [sp, #0xc]
0000000000177c44	mov	x8, x3
0000000000177c48	ldr	x10, [x8, #0x8]!
0000000000177c4c	cbz	x10, 0x177c84
0000000000177c50	mov	x9, x8
0000000000177c54	ldr	w11, [x10, #0x1c]
0000000000177c58	add	x12, x10, #0x8
0000000000177c5c	cmp	w11, w2
0000000000177c60	csel	x11, x12, x10, lt
0000000000177c64	csel	x9, x9, x10, lt
0000000000177c68	ldr	x10, [x11]
0000000000177c6c	cbnz	x10, 0x177c54
0000000000177c70	cmp	x9, x8
0000000000177c74	b.eq	0x177c84
0000000000177c78	ldr	w8, [x9, #0x1c]
0000000000177c7c	cmp	w8, w2
0000000000177c80	b.le	0x177dec
0000000000177c84	mov	w26, #0x0
0000000000177c88	mov	x24, x23
0000000000177c8c	ldr	x10, [x24, #0x8]!
0000000000177c90	cbz	x10, 0x177f60
0000000000177c94	ldr	w8, [sp, #0xc]
0000000000177c98	mov	x9, x24
0000000000177c9c	ldr	w11, [x10, #0x20]
0000000000177ca0	add	x12, x10, #0x8
0000000000177ca4	cmp	w11, w8
0000000000177ca8	csel	x11, x12, x10, lt
0000000000177cac	csel	x9, x9, x10, lt
0000000000177cb0	ldr	x10, [x11]
0000000000177cb4	cbnz	x10, 0x177c9c
0000000000177cb8	cmp	x9, x24
0000000000177cbc	b.eq	0x177f60
0000000000177cc0	ldr	w9, [x9, #0x20]
0000000000177cc4	cmp	w8, w9
0000000000177cc8	b.lt	0x177f60
0000000000177ccc	add	x27, sp, #0xc
0000000000177cd0	str	x27, [sp, #0x18]
0000000000177cd4	adrp	x2, 2093 ; 0x9a4000
0000000000177cd8	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000177cdc	add	x1, sp, #0xc
0000000000177ce0	add	x3, sp, #0x18
0000000000177ce4	add	x4, sp, #0x10
0000000000177ce8	mov	x0, x23
0000000000177cec	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_3setIiNS_4lessIiEENS_9allocatorIiEEEEEENS_19__map_value_compareIiS8_S4_Lb1EEENS5_IS8_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
0000000000177cf0	ldr	x8, [x0, #0x38]
0000000000177cf4	cmp	x8, #0x2
0000000000177cf8	b.hi	0x177f60
0000000000177cfc	ldr	w1, [x20]
0000000000177d00	mov	x0, x21
0000000000177d04	bl	__ZN10MDLConnTab4BondEi
0000000000177d08	mov	x22, x0
0000000000177d0c	str	x27, [sp, #0x18]
0000000000177d10	adrp	x25, 2093 ; 0x9a4000
0000000000177d14	ldr	x25, [x25, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000177d18	add	x1, sp, #0xc
0000000000177d1c	add	x3, sp, #0x18
0000000000177d20	add	x4, sp, #0x10
0000000000177d24	mov	x0, x23
0000000000177d28	mov	x2, x25
0000000000177d2c	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_3setIiNS_4lessIiEENS_9allocatorIiEEEEEENS_19__map_value_compareIiS8_S4_Lb1EEENS5_IS8_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
0000000000177d30	ldr	x28, [x0, #0x28]
0000000000177d34	str	x27, [sp, #0x18]
0000000000177d38	add	x1, sp, #0xc
0000000000177d3c	add	x3, sp, #0x18
0000000000177d40	add	x4, sp, #0x10
0000000000177d44	mov	x0, x23
0000000000177d48	mov	x2, x25
0000000000177d4c	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_3setIiNS_4lessIiEENS_9allocatorIiEEEEEENS_19__map_value_compareIiS8_S4_Lb1EEENS5_IS8_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
0000000000177d50	ldr	x8, [x0, #0x38]
0000000000177d54	cmp	x8, #0x1
0000000000177d58	b.ne	0x177e20
0000000000177d5c	cbz	w26, 0x177f60
0000000000177d60	ldr	w8, [x22, #0x4]
0000000000177d64	ldr	w9, [x28, #0x1c]
0000000000177d68	cmp	w8, w9
0000000000177d6c	b.ne	0x177ed4
0000000000177d70	ldr	w9, [x20, #0x4]
0000000000177d74	ldr	w8, [x22, #0x8]
0000000000177d78	cmp	w9, w8
0000000000177d7c	b.eq	0x177f60
0000000000177d80	ldr	w9, [x20, #0x8]
0000000000177d84	cmp	w9, w8
0000000000177d88	b.eq	0x177f60
0000000000177d8c	ldr	x0, [x23]
0000000000177d90	lsl	x2, x8, #32
0000000000177d94	mov	x1, x24
0000000000177d98	bl	__ZNSt3__17find_ifB8ue170006INS_14__map_iteratorINS_15__tree_iteratorINS_12__value_typeIiNS_3setIiNS_4lessIiEENS_9allocatorIiEEEEEEPNS_11__tree_nodeISA_PvEElEEEENS_6__bindI26FindAtomInBondIdToAtomsMapJRKNS_12placeholders4__phILi1EEERiEEEEET_SQ_SQ_T0_
0000000000177d9c	cmp	x24, x0
0000000000177da0	b.eq	0x177f60
0000000000177da4	ldr	w9, [x20, #0x4]
0000000000177da8	ldr	w8, [x22, #0x4]
0000000000177dac	cmp	w9, w8
0000000000177db0	b.eq	0x177f54
0000000000177db4	ldr	w9, [x20, #0x8]
0000000000177db8	cmp	w9, w8
0000000000177dbc	b.eq	0x177f54
0000000000177dc0	ldr	w1, [x22, #0x8]
0000000000177dc4	mov	x0, x21
0000000000177dc8	bl	__ZN10MDLConnTab4AtomEi
0000000000177dcc	add	x0, x0, #0x20
0000000000177dd0	adrp	x1, 1956 ; 0x91b000
0000000000177dd4	add	x1, x1, #0x957 ; literal pool for: "Pol"
0000000000177dd8	bl	__ZNSt3__1neB8ue170006IcNS_11char_traitsIcEENS_9allocatorIcEEEEbRKNS_12basic_stringIT_T0_T1_EEPKS6_
0000000000177ddc	cbz	w0, 0x177f54
0000000000177de0	ldr	w8, [x22, #0x4]
0000000000177de4	str	w8, [x20, #0x4]
0000000000177de8	b	0x177f54
0000000000177dec	add	x8, sp, #0xc
0000000000177df0	str	x8, [sp, #0x18]
0000000000177df4	adrp	x2, 2093 ; 0x9a4000
0000000000177df8	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000177dfc	add	x1, sp, #0xc
0000000000177e00	add	x3, sp, #0x18
0000000000177e04	add	x4, sp, #0x10
0000000000177e08	mov	x0, x19
0000000000177e0c	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
0000000000177e10	ldr	w8, [x0, #0x20]
0000000000177e14	str	w8, [x20]
0000000000177e18	mov	w26, #0x1
0000000000177e1c	b	0x177c88
0000000000177e20	ldr	w8, [x28, #0x1c]
0000000000177e24	str	w8, [x20, #0x4]
0000000000177e28	ldr	x10, [x28, #0x8]
0000000000177e2c	cbz	x10, 0x177e40
0000000000177e30	mov	x9, x10
0000000000177e34	ldr	x10, [x10]
0000000000177e38	cbnz	x10, 0x177e30
0000000000177e3c	b	0x177e54
0000000000177e40	ldr	x9, [x28, #0x10]
0000000000177e44	ldr	x10, [x9]
0000000000177e48	cmp	x10, x28
0000000000177e4c	mov	x28, x9
0000000000177e50	b.ne	0x177e40
0000000000177e54	ldr	w9, [x9, #0x1c]
0000000000177e58	str	w9, [x20, #0x8]
0000000000177e5c	ldp	w10, w11, [x22, #0x4]
0000000000177e60	cmp	w8, w10
0000000000177e64	ccmp	w9, w11, #0x0, eq
0000000000177e68	b.eq	0x177f60
0000000000177e6c	ldrsw	x8, [x20]
0000000000177e70	ldr	x9, [x21, #0x90]
0000000000177e74	cmp	x9, x8
0000000000177e78	b.hs	0x177ec4
0000000000177e7c	add	x0, x21, #0xb0
0000000000177e80	mov	x1, x20
0000000000177e84	bl	__ZNSt3__16vectorI14MDLConnTabBondNS_9allocatorIS1_EEE9push_backB8ue170006ERKS1_
0000000000177e88	ldr	x8, [x21, #0x90]
0000000000177e8c	add	x8, x8, #0x1
0000000000177e90	str	x8, [x21, #0x90]
0000000000177e94	ldr	w20, [x20]
0000000000177e98	add	x8, sp, #0xc
0000000000177e9c	str	x8, [sp, #0x18]
0000000000177ea0	adrp	x2, 2093 ; 0x9a4000
0000000000177ea4	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000177ea8	add	x1, sp, #0xc
0000000000177eac	add	x3, sp, #0x18
0000000000177eb0	add	x4, sp, #0x10
0000000000177eb4	mov	x0, x19
0000000000177eb8	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
0000000000177ebc	str	w20, [x0, #0x20]
0000000000177ec0	b	0x177f60
0000000000177ec4	mov	x0, x22
0000000000177ec8	mov	x1, x20
0000000000177ecc	bl	__ZN14MDLConnTabBondaSERKS_
0000000000177ed0	b	0x177f60
0000000000177ed4	ldr	w10, [x22, #0x8]
0000000000177ed8	cmp	w10, w9
0000000000177edc	b.ne	0x177f60
0000000000177ee0	ldr	w9, [x20, #0x4]
0000000000177ee4	cmp	w9, w8
0000000000177ee8	b.eq	0x177f60
0000000000177eec	ldr	w9, [x20, #0x8]
0000000000177ef0	cmp	w9, w8
0000000000177ef4	b.eq	0x177f60
0000000000177ef8	ldr	x0, [x23]
0000000000177efc	lsl	x2, x8, #32
0000000000177f00	mov	x1, x24
0000000000177f04	bl	__ZNSt3__17find_ifB8ue170006INS_14__map_iteratorINS_15__tree_iteratorINS_12__value_typeIiNS_3setIiNS_4lessIiEENS_9allocatorIiEEEEEEPNS_11__tree_nodeISA_PvEElEEEENS_6__bindI26FindAtomInBondIdToAtomsMapJRKNS_12placeholders4__phILi1EEERiEEEEET_SQ_SQ_T0_
0000000000177f08	cmp	x24, x0
0000000000177f0c	b.eq	0x177f60
0000000000177f10	ldr	w9, [x20, #0x8]
0000000000177f14	ldr	w8, [x22, #0x8]
0000000000177f18	cmp	w9, w8
0000000000177f1c	b.eq	0x177f54
0000000000177f20	ldr	w9, [x20, #0x4]
0000000000177f24	cmp	w9, w8
0000000000177f28	b.eq	0x177f54
0000000000177f2c	ldr	w1, [x22, #0x4]
0000000000177f30	mov	x0, x21
0000000000177f34	bl	__ZN10MDLConnTab4AtomEi
0000000000177f38	add	x0, x0, #0x20
0000000000177f3c	adrp	x1, 1956 ; 0x91b000
0000000000177f40	add	x1, x1, #0x957 ; literal pool for: "Pol"
0000000000177f44	bl	__ZNSt3__1neB8ue170006IcNS_11char_traitsIcEENS_9allocatorIcEEEEbRKNS_12basic_stringIT_T0_T1_EEPKS6_
0000000000177f48	cbz	w0, 0x177f54
0000000000177f4c	ldr	w8, [x22, #0x8]
0000000000177f50	str	w8, [x20, #0x8]
0000000000177f54	ldp	w8, w9, [x20, #0x4]
0000000000177f58	cmp	w8, w9
0000000000177f5c	b.ne	0x177e6c
0000000000177f60	ldp	x29, x30, [sp, #0x70]
0000000000177f64	ldp	x20, x19, [sp, #0x60]
0000000000177f68	ldp	x22, x21, [sp, #0x50]
0000000000177f6c	ldp	x24, x23, [sp, #0x40]
0000000000177f70	ldp	x26, x25, [sp, #0x30]
0000000000177f74	ldp	x28, x27, [sp, #0x20]
0000000000177f78	add	sp, sp, #0x80
0000000000177f7c	ret
```

### `MDLConnTab::ParseConnTabV3000RLogic(istreamTracker&, int)`

- **符号原名**：`__ZN10MDLConnTab23ParseConnTabV3000RLogicER14istreamTrackeri`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：206 行

```asm
0000000000524684	sub	sp, sp, #0x1b0
0000000000524688	stp	x28, x27, [sp, #0x170]
000000000052468c	stp	x22, x21, [sp, #0x180]
0000000000524690	stp	x20, x19, [sp, #0x190]
0000000000524694	stp	x29, x30, [sp, #0x1a0]
0000000000524698	add	x29, sp, #0x1a0
000000000052469c	mov	x21, x2
00000000005246a0	mov	x19, x1
00000000005246a4	mov	x20, x0
00000000005246a8	add	x8, sp, #0x28
00000000005246ac	mov	x0, x1
00000000005246b0	mov	x1, #0x0
00000000005246b4	mov	w2, #0xd
00000000005246b8	bl	__ZNK14istreamTracker6substrEmm
00000000005246bc	ldrsb	w8, [sp, #0x3f]
00000000005246c0	tbnz	w8, #0x1f, 0x524708
00000000005246c4	cmp	w8, #0xd
00000000005246c8	b.ne	0x524944
00000000005246cc	ldr	x8, [sp, #0x28]
00000000005246d0	mov	x9, #0x204d
00000000005246d4	movk	x9, #0x5620, lsl #16
00000000005246d8	movk	x9, #0x3033, lsl #32
00000000005246dc	movk	x9, #0x5220, lsl #48
00000000005246e0	eor	x8, x8, x9
00000000005246e4	ldur	x9, [sp, #0x2d]
00000000005246e8	mov	x10, #0x2030
00000000005246ec	movk	x10, #0x4c52, lsl #16
00000000005246f0	movk	x10, #0x474f, lsl #32
00000000005246f4	movk	x10, #0x4349, lsl #48
00000000005246f8	eor	x9, x9, x10
00000000005246fc	orr	x8, x8, x9
0000000000524700	cbnz	x8, 0x524944
0000000000524704	b	0x524750
0000000000524708	ldp	x0, x8, [sp, #0x28]
000000000052470c	cmp	x8, #0xd
0000000000524710	b.ne	0x524940
0000000000524714	ldr	x8, [x0]
0000000000524718	mov	x9, #0x204d
000000000052471c	movk	x9, #0x5620, lsl #16
0000000000524720	movk	x9, #0x3033, lsl #32
0000000000524724	movk	x9, #0x5220, lsl #48
0000000000524728	eor	x8, x8, x9
000000000052472c	ldur	x9, [x0, #0x5]
0000000000524730	mov	x10, #0x2030
0000000000524734	movk	x10, #0x4c52, lsl #16
0000000000524738	movk	x10, #0x474f, lsl #32
000000000052473c	movk	x10, #0x4349, lsl #48
0000000000524740	eor	x9, x9, x10
0000000000524744	orr	x22, x8, x9
0000000000524748	bl	0x889280 ; symbol stub for: __ZdlPv
000000000052474c	cbnz	x22, 0x524944
0000000000524750	stp	xzr, xzr, [x29, #-0x40]
0000000000524754	stp	xzr, xzr, [x29, #-0x50]
0000000000524758	sub	x8, x29, #0x68
000000000052475c	mov	x0, x19
0000000000524760	mov	w1, #0xe
0000000000524764	mov	x2, #-0x1
0000000000524768	bl	__ZNK14istreamTracker6substrEmm
000000000052476c	add	x0, sp, #0x28
0000000000524770	sub	x1, x29, #0x68
0000000000524774	mov	w2, #0x8
0000000000524778	bl	__ZNSt3__119basic_istringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006ERKNS_12basic_stringIcS2_S4_EEj
000000000052477c	add	x0, sp, #0x28
0000000000524780	sub	x1, x29, #0x34
0000000000524784	bl	0x888eb4 ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEErsERi
0000000000524788	add	x0, sp, #0x28
000000000052478c	sub	x1, x29, #0x38
0000000000524790	bl	0x888eb4 ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEErsERi
0000000000524794	add	x0, sp, #0x28
0000000000524798	sub	x1, x29, #0x50
000000000052479c	bl	__ZNSt3__1rsB8ue170006IcNS_11char_traitsIcEENS_9allocatorIcEEEERNS_13basic_istreamIT_T0_EES9_RNS_12basic_stringIS6_S7_T1_EE
00000000005247a0	ldursb	w9, [x29, #-0x39]
00000000005247a4	and	w8, w9, #0xff
00000000005247a8	tbnz	w9, #0x1f, 0x5247c4
00000000005247ac	cmp	w8, #0x2
00000000005247b0	b.eq	0x524834
00000000005247b4	cmp	w8, #0xc
00000000005247b8	b.ne	0x52484c
00000000005247bc	sub	x9, x29, #0x50
00000000005247c0	b	0x5247f0
00000000005247c4	ldur	x9, [x29, #-0x48]
00000000005247c8	cmp	x9, #0x2
00000000005247cc	b.ne	0x5247e4
00000000005247d0	ldur	x10, [x29, #-0x50]
00000000005247d4	ldrh	w10, [x10]
00000000005247d8	mov	w11, #0x2222
00000000005247dc	cmp	w10, w11
00000000005247e0	b.eq	0x524820
00000000005247e4	cmp	x9, #0xc
00000000005247e8	b.ne	0x52484c
00000000005247ec	ldur	x9, [x29, #-0x50]
00000000005247f0	ldr	x10, [x9]
00000000005247f4	mov	x11, #0x7126
00000000005247f8	movk	x11, #0x6f75, lsl #16
00000000005247fc	movk	x11, #0x3b74, lsl #32
0000000000524800	movk	x11, #0x7126, lsl #48
0000000000524804	eor	x10, x10, x11
0000000000524808	ldr	w9, [x9, #0x8]
000000000052480c	mov	w11, #0x6f75
0000000000524810	movk	w11, #0x3b74, lsl #16
0000000000524814	eor	x9, x9, x11
0000000000524818	orr	x9, x10, x9
000000000052481c	cbnz	x9, 0x52484c
0000000000524820	tbz	w8, #0x7, 0x524844
0000000000524824	ldur	x8, [x29, #-0x50]
0000000000524828	strb	wzr, [x8]
000000000052482c	stur	xzr, [x29, #-0x48]
0000000000524830	b	0x52484c
0000000000524834	ldurh	w8, [x29, #-0x50]
0000000000524838	mov	w9, #0x2222
000000000052483c	cmp	w8, w9
0000000000524840	b.ne	0x52484c
0000000000524844	sturb	wzr, [x29, #-0x50]
0000000000524848	sturb	wzr, [x29, #-0x39]
000000000052484c	mov	x22, sp
0000000000524850	mov	x0, sp
0000000000524854	bl	__ZN21MDLConnTabRGroupLogicC1Ev
0000000000524858	ldur	w8, [x29, #-0x34]
000000000052485c	stp	w21, w8, [sp]
0000000000524860	ldur	w8, [x29, #-0x38]
0000000000524864	cmp	w8, #0x0
0000000000524868	cset	w8, ne
000000000052486c	strb	w8, [sp, #0x8]
0000000000524870	add	x0, x22, #0x10
0000000000524874	sub	x1, x29, #0x50
0000000000524878	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
000000000052487c	mov	x0, sp
0000000000524880	bl	__ZNK21MDLConnTabRGroupLogic9IsDefaultEv
0000000000524884	tbnz	w0, #0x0, 0x5248ac
0000000000524888	add	x0, x20, #0xf8
000000000052488c	ldp	x8, x9, [x20, #0x100]
0000000000524890	cmp	x8, x9
0000000000524894	b.eq	0x5248a4
0000000000524898	mov	x1, sp
000000000052489c	bl	__ZNSt3__16vectorI21MDLConnTabRGroupLogicNS_9allocatorIS1_EEE22__construct_one_at_endB8ue170006IJRKS1_EEEvDpOT_
00000000005248a0	b	0x5248ac
00000000005248a4	mov	x1, sp
00000000005248a8	bl	__ZNSt3__16vectorI21MDLConnTabRGroupLogicNS_9allocatorIS1_EEE21__push_back_slow_pathIRKS1_EEvOT_
00000000005248ac	mov	x0, x19
00000000005248b0	bl	__ZN14istreamTracker7getlineEv
00000000005248b4	ldrsb	w8, [sp, #0x27]
00000000005248b8	tbz	w8, #0x1f, 0x5248c4
00000000005248bc	ldr	x0, [sp, #0x10]
00000000005248c0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005248c4	adrp	x20, 1152 ; 0x9a4000
00000000005248c8	ldr	x20, [x20, #0xa08] ; literal pool symbol address: __ZTTNSt3__119basic_istringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEE
00000000005248cc	ldr	x8, [x20]
00000000005248d0	str	x8, [sp, #0x28]
00000000005248d4	ldr	x9, [x20, #0x18]
00000000005248d8	ldur	x8, [x8, #-0x18]
00000000005248dc	add	x21, sp, #0x28
00000000005248e0	str	x9, [x21, x8]
00000000005248e4	add	x19, x21, #0x10
00000000005248e8	adrp	x8, 1204 ; 0x9d8000
00000000005248ec	add	x8, x8, #0x750
00000000005248f0	add	x8, x8, #0x10
00000000005248f4	str	x8, [sp, #0x38]
00000000005248f8	ldrsb	w8, [sp, #0x8f]
00000000005248fc	tbz	w8, #0x1f, 0x524908
0000000000524900	ldr	x0, [sp, #0x78]
0000000000524904	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000524908	mov	x0, x19
000000000052490c	bl	0x88904c ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEED2Ev
0000000000524910	add	x1, x20, #0x8
0000000000524914	add	x0, sp, #0x28
0000000000524918	bl	0x888e84 ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEED2Ev
000000000052491c	add	x0, x21, #0x78
0000000000524920	bl	0x8891c0 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
0000000000524924	ldursb	w8, [x29, #-0x51]
0000000000524928	tbz	w8, #0x1f, 0x524934
000000000052492c	ldur	x0, [x29, #-0x68]
0000000000524930	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000524934	ldursb	w8, [x29, #-0x39]
0000000000524938	tbz	w8, #0x1f, 0x524944
000000000052493c	ldur	x0, [x29, #-0x50]
0000000000524940	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000524944	ldp	x29, x30, [sp, #0x1a0]
0000000000524948	ldp	x20, x19, [sp, #0x190]
000000000052494c	ldp	x22, x21, [sp, #0x180]
0000000000524950	ldp	x28, x27, [sp, #0x170]
0000000000524954	add	sp, sp, #0x1b0
0000000000524958	ret
000000000052495c	b	0x524970
0000000000524960	mov	x19, x0
0000000000524964	b	0x524994
0000000000524968	mov	x19, x0
000000000052496c	b	0x5249a4
0000000000524970	mov	x19, x0
0000000000524974	b	0x52498c
0000000000524978	mov	x19, x0
000000000052497c	ldrsb	w8, [sp, #0x27]
0000000000524980	tbz	w8, #0x1f, 0x52498c
0000000000524984	ldr	x0, [sp, #0x10]
0000000000524988	bl	0x889280 ; symbol stub for: __ZdlPv
000000000052498c	add	x0, sp, #0x28
0000000000524990	bl	__ZNSt3__119basic_istringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEED1Ev
0000000000524994	ldursb	w8, [x29, #-0x51]
0000000000524998	tbz	w8, #0x1f, 0x5249a4
000000000052499c	ldur	x0, [x29, #-0x68]
00000000005249a0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005249a4	ldursb	w8, [x29, #-0x39]
00000000005249a8	tbz	w8, #0x1f, 0x5249b4
00000000005249ac	ldur	x0, [x29, #-0x50]
00000000005249b0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005249b4	mov	x0, x19
00000000005249b8	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `MDLConnTab::AddMissingBondsToSuperatomSGroups()`

- **符号原名**：`__ZN10MDLConnTab33AddMissingBondsToSuperatomSGroupsEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：202 行

```asm
00000000005249d0	sub	sp, sp, #0x90
00000000005249d4	stp	x28, x27, [sp, #0x30]
00000000005249d8	stp	x26, x25, [sp, #0x40]
00000000005249dc	stp	x24, x23, [sp, #0x50]
00000000005249e0	stp	x22, x21, [sp, #0x60]
00000000005249e4	stp	x20, x19, [sp, #0x70]
00000000005249e8	stp	x29, x30, [sp, #0x80]
00000000005249ec	add	x29, sp, #0x80
00000000005249f0	ldp	x22, x10, [x0, #0x110]
00000000005249f4	cmp	x22, x10
00000000005249f8	b.eq	0x524cb0
00000000005249fc	mov	x19, x0
0000000000524a00	add	x8, sp, #0x18
0000000000524a04	add	x24, x8, #0x8
0000000000524a08	mov	w26, #0x50
0000000000524a0c	str	x10, [sp]
0000000000524a10	ldr	w8, [x22, #0x8]
0000000000524a14	cbz	w8, 0x524a28
0000000000524a18	add	x22, x22, #0x1b8
0000000000524a1c	cmp	x22, x10
0000000000524a20	b.ne	0x524a10
0000000000524a24	b	0x524cb0
0000000000524a28	ldp	x1, x2, [x22, #0x20]
0000000000524a2c	cmp	x1, x2
0000000000524a30	b.eq	0x524a18
0000000000524a34	mov	x20, x22
0000000000524a38	ldp	x8, x9, [x20, #0x38]!
0000000000524a3c	cmp	x8, x9
0000000000524a40	b.ne	0x524a18
0000000000524a44	add	x0, sp, #0x18
0000000000524a48	add	x3, sp, #0x10
0000000000524a4c	bl	__ZNSt3__13setIiNS_4lessIiEENS_9allocatorIiEEEC2B8ue170006INS_11__wrap_iterIPiEEEET_SA_RKS2_
0000000000524a50	ldp	x25, x27, [x22, #0x20]
0000000000524a54	cmp	x25, x27
0000000000524a58	b.eq	0x524c9c
0000000000524a5c	ldr	x8, [sp, #0x20]
0000000000524a60	mov	x9, x25
0000000000524a64	ldr	w10, [x9]
0000000000524a68	cmp	w10, #0x1
0000000000524a6c	b.lt	0x524a7c
0000000000524a70	ldr	x11, [x19, #0x88]
0000000000524a74	cmp	x11, x10
0000000000524a78	b.hs	0x524a8c
0000000000524a7c	add	x9, x9, #0x4
0000000000524a80	cmp	x9, x27
0000000000524a84	b.ne	0x524a64
0000000000524a88	b	0x524c9c
0000000000524a8c	sub	w11, w10, #0x1
0000000000524a90	ldr	x12, [x19, #0x98]
0000000000524a94	mov	w13, #0x128
0000000000524a98	umaddl	x12, w11, w13, x12
0000000000524a9c	ldp	x11, x12, [x12, #0x110]
0000000000524aa0	cmp	x11, x12
0000000000524aa4	b.eq	0x524a7c
0000000000524aa8	ldr	w13, [x11]
0000000000524aac	cmp	w13, #0x1
0000000000524ab0	b.lt	0x524b24
0000000000524ab4	ldr	x14, [x19, #0x90]
0000000000524ab8	cmp	x14, x13
0000000000524abc	b.lo	0x524b24
0000000000524ac0	sub	w13, w13, #0x1
0000000000524ac4	ldr	x14, [x19, #0xb0]
0000000000524ac8	umaddl	x13, w13, w26, x14
0000000000524acc	ldp	w14, w13, [x13, #0x4]
0000000000524ad0	cmp	w14, w10
0000000000524ad4	csel	w13, w13, w14, eq
0000000000524ad8	cbz	x8, 0x524b2c
0000000000524adc	mov	x17, x24
0000000000524ae0	mov	x0, x8
0000000000524ae4	mov	x14, x0
0000000000524ae8	mov	x15, x17
0000000000524aec	ldr	w16, [x0, #0x1c]
0000000000524af0	add	x17, x0, #0x8
0000000000524af4	cmp	w16, w13
0000000000524af8	csel	x0, x17, x0, lt
0000000000524afc	csel	x17, x15, x14, lt
0000000000524b00	ldr	x0, [x0]
0000000000524b04	cbnz	x0, 0x524ae4
0000000000524b08	cmp	x17, x24
0000000000524b0c	b.eq	0x524b2c
0000000000524b10	cmp	w16, w13
0000000000524b14	csel	x14, x15, x14, lt
0000000000524b18	ldr	w14, [x14, #0x1c]
0000000000524b1c	cmp	w13, w14
0000000000524b20	b.lt	0x524b2c
0000000000524b24	add	x11, x11, #0x4
0000000000524b28	b	0x524aa0
0000000000524b2c	add	x8, x22, #0x48
0000000000524b30	str	x8, [sp, #0x8]
0000000000524b34	ldr	w8, [x25]
0000000000524b38	cmp	w8, #0x1
0000000000524b3c	b.lt	0x524b4c
0000000000524b40	ldr	x9, [x19, #0x88]
0000000000524b44	cmp	x9, x8
0000000000524b48	b.hs	0x524b5c
0000000000524b4c	add	x25, x25, #0x4
0000000000524b50	cmp	x25, x27
0000000000524b54	b.ne	0x524b34
0000000000524b58	b	0x524c9c
0000000000524b5c	sub	w8, w8, #0x1
0000000000524b60	ldr	x9, [x19, #0x98]
0000000000524b64	mov	w10, #0x128
0000000000524b68	umaddl	x8, w8, w10, x9
0000000000524b6c	ldp	x28, x21, [x8, #0x110]
0000000000524b70	cmp	x28, x21
0000000000524b74	b.eq	0x524b4c
0000000000524b78	ldr	w9, [x28]
0000000000524b7c	subs	w8, w9, #0x1
0000000000524b80	b.lt	0x524c94
0000000000524b84	ldr	x10, [x19, #0x90]
0000000000524b88	cmp	x10, x9
0000000000524b8c	b.lo	0x524c94
0000000000524b90	ldr	x10, [x19, #0xb0]
0000000000524b94	umaddl	x8, w8, w26, x10
0000000000524b98	ldr	w10, [x25]
0000000000524b9c	ldp	w11, w8, [x8, #0x4]
0000000000524ba0	cmp	w11, w10
0000000000524ba4	csel	w8, w8, w11, eq
0000000000524ba8	ldr	x13, [sp, #0x20]
0000000000524bac	cbz	x13, 0x524bf4
0000000000524bb0	mov	x14, x24
0000000000524bb4	mov	x10, x13
0000000000524bb8	mov	x11, x14
0000000000524bbc	ldr	w12, [x13, #0x1c]
0000000000524bc0	add	x13, x13, #0x8
0000000000524bc4	cmp	w12, w8
0000000000524bc8	csel	x13, x13, x10, lt
0000000000524bcc	csel	x14, x14, x10, lt
0000000000524bd0	ldr	x13, [x13]
0000000000524bd4	cbnz	x13, 0x524bb4
0000000000524bd8	cmp	x14, x24
0000000000524bdc	b.eq	0x524bf4
0000000000524be0	cmp	w12, w8
0000000000524be4	csel	x10, x11, x10, lt
0000000000524be8	ldr	w10, [x10, #0x1c]
0000000000524bec	cmp	w8, w10
0000000000524bf0	b.ge	0x524c94
0000000000524bf4	ldp	x10, x8, [x22, #0x40]
0000000000524bf8	cmp	x10, x8
0000000000524bfc	b.eq	0x524c0c
0000000000524c00	str	w9, [x10], #0x4
0000000000524c04	str	x10, [x22, #0x40]
0000000000524c08	b	0x524c94
0000000000524c0c	ldr	x0, [x20]
0000000000524c10	sub	x8, x10, x0
0000000000524c14	asr	x23, x8, #2
0000000000524c18	add	x11, x23, #0x1
0000000000524c1c	lsr	x12, x11, #62
0000000000524c20	cbnz	x12, 0x524cd0
0000000000524c24	asr	x12, x8, #1
0000000000524c28	cmp	x12, x11
0000000000524c2c	csel	x11, x12, x11, hi
0000000000524c30	mov	x12, #0x7ffffffffffffffc
0000000000524c34	cmp	x8, x12
0000000000524c38	mov	x8, #0x3fffffffffffffff
0000000000524c3c	csel	x1, x11, x8, lo
0000000000524c40	cbz	x1, 0x524c5c
0000000000524c44	ldr	x0, [sp, #0x8]
0000000000524c48	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIiEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
0000000000524c4c	mov	x8, x0
0000000000524c50	ldp	x0, x10, [x22, #0x38]
0000000000524c54	ldr	w9, [x28]
0000000000524c58	b	0x524c60
0000000000524c5c	mov	x8, #0x0
0000000000524c60	add	x11, x8, x23, lsl #2
0000000000524c64	mov	x12, x11
0000000000524c68	str	w9, [x12], #0x4
0000000000524c6c	cmp	x10, x0
0000000000524c70	b.eq	0x524c80
0000000000524c74	ldr	w9, [x10, #-0x4]!
0000000000524c78	str	w9, [x11, #-0x4]!
0000000000524c7c	b	0x524c6c
0000000000524c80	add	x8, x8, x1, lsl #2
0000000000524c84	stp	x11, x12, [x22, #0x38]
0000000000524c88	str	x8, [x22, #0x48]
0000000000524c8c	cbz	x0, 0x524c94
0000000000524c90	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000524c94	add	x28, x28, #0x4
0000000000524c98	b	0x524b70
0000000000524c9c	ldr	x1, [sp, #0x20]
0000000000524ca0	add	x0, sp, #0x18
0000000000524ca4	bl	__ZNSt3__16__treeIiNS_4lessIiEENS_9allocatorIiEEE7destroyEPNS_11__tree_nodeIiPvEE
0000000000524ca8	ldr	x10, [sp]
0000000000524cac	b	0x524a18
0000000000524cb0	ldp	x29, x30, [sp, #0x80]
0000000000524cb4	ldp	x20, x19, [sp, #0x70]
0000000000524cb8	ldp	x22, x21, [sp, #0x60]
0000000000524cbc	ldp	x24, x23, [sp, #0x50]
0000000000524cc0	ldp	x26, x25, [sp, #0x40]
0000000000524cc4	ldp	x28, x27, [sp, #0x30]
0000000000524cc8	add	sp, sp, #0x90
0000000000524ccc	ret
0000000000524cd0	mov	x0, x20
0000000000524cd4	bl	__ZNKSt3__16vectorIiNS_9allocatorIiEEE20__throw_length_errorB8ue170006Ev
0000000000524cd8	brk	#0x1
0000000000524cdc	b	0x524ce0
0000000000524ce0	mov	x19, x0
0000000000524ce4	ldr	x1, [sp, #0x20]
0000000000524ce8	add	x0, sp, #0x18
0000000000524cec	bl	__ZNSt3__16__treeIiNS_4lessIiEENS_9allocatorIiEEE7destroyEPNS_11__tree_nodeIiPvEE
0000000000524cf0	mov	x0, x19
0000000000524cf4	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `MDLConnTab::operator=(MDLConnTab const&)`

- **符号原名**：`__ZN10MDLConnTabaSERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：200 行

```asm
000000000059e340	stp	x24, x23, [sp, #-0x40]!
000000000059e344	stp	x22, x21, [sp, #0x10]
000000000059e348	stp	x20, x19, [sp, #0x20]
000000000059e34c	stp	x29, x30, [sp, #0x30]
000000000059e350	add	x29, sp, #0x30
000000000059e354	mov	x20, x1
000000000059e358	mov	x19, x0
000000000059e35c	ldr	d0, [x1, #0x8]
000000000059e360	str	d0, [x0, #0x8]
000000000059e364	ldr	x8, [x1, #0x10]
000000000059e368	str	x8, [x0, #0x10]
000000000059e36c	ldrh	w8, [x1, #0x18]
000000000059e370	strh	w8, [x0, #0x18]
000000000059e374	ldr	w8, [x1, #0x1c]
000000000059e378	str	w8, [x0, #0x1c]
000000000059e37c	ldrh	w8, [x1, #0x17c]
000000000059e380	strh	w8, [x0, #0x17c]
000000000059e384	ldr	q0, [x1, #0x180]
000000000059e388	str	q0, [x0, #0x180]
000000000059e38c	ldr	q0, [x1, #0x190]
000000000059e390	str	q0, [x0, #0x190]
000000000059e394	ldr	q0, [x1, #0x1a0]
000000000059e398	str	q0, [x0, #0x1a0]
000000000059e39c	ldr	q0, [x1, #0x20]
000000000059e3a0	str	q0, [x0, #0x20]
000000000059e3a4	ldr	q0, [x1, #0x30]
000000000059e3a8	str	q0, [x0, #0x30]
000000000059e3ac	ldr	x8, [x1, #0x40]
000000000059e3b0	str	x8, [x0, #0x40]
000000000059e3b4	ldr	w8, [x1, #0x48]
000000000059e3b8	str	w8, [x0, #0x48]
000000000059e3bc	ldrb	w8, [x1, #0x4c]
000000000059e3c0	strb	w8, [x0, #0x4c]
000000000059e3c4	ldr	w8, [x1, #0x68]
000000000059e3c8	str	w8, [x0, #0x68]
000000000059e3cc	cmp	x0, x1
000000000059e3d0	b.eq	0x59e51c
000000000059e3d4	add	x0, x19, #0x50
000000000059e3d8	ldp	x1, x2, [x20, #0x50]
000000000059e3dc	sub	x8, x2, x1
000000000059e3e0	asr	x8, x8, #3
000000000059e3e4	mov	x9, #-0x5555555555555556
000000000059e3e8	movk	x9, #0xaaab
000000000059e3ec	mul	x3, x8, x9
000000000059e3f0	bl	__ZNSt3__16vectorI13sgBondCleanupNS_9allocatorIS1_EEE18__assign_with_sizeB8ue170006IPS1_S6_EEvT_T0_l
000000000059e3f4	mov	x21, x20
000000000059e3f8	ldr	x1, [x21, #0x98]!
000000000059e3fc	ldur	q0, [x21, #-0x10]
000000000059e400	stur	q0, [x19, #0x88]
000000000059e404	add	x0, x19, #0x98
000000000059e408	ldr	x2, [x21, #0x8]
000000000059e40c	sub	x8, x2, x1
000000000059e410	asr	x8, x8, #3
000000000059e414	mov	x9, #0x1bad
000000000059e418	movk	x9, #0x914c, lsl #16
000000000059e41c	movk	x9, #0xbacf, lsl #32
000000000059e420	movk	x9, #0x14c1, lsl #48
000000000059e424	mul	x3, x8, x9
000000000059e428	bl	__ZNSt3__16vectorI14MDLConnTabAtomNS_9allocatorIS1_EEE18__assign_with_sizeB8ue170006IPS1_S6_EEvT_T0_l
000000000059e42c	add	x0, x19, #0xb0
000000000059e430	ldp	x1, x2, [x21, #0x18]
000000000059e434	sub	x8, x2, x1
000000000059e438	asr	x8, x8, #4
000000000059e43c	mov	x22, #-0x3333333333333334
000000000059e440	movk	x22, #0xcccd
000000000059e444	mul	x3, x8, x22
000000000059e448	bl	__ZNSt3__16vectorI14MDLConnTabBondNS_9allocatorIS1_EEE18__assign_with_sizeB8ue170006IPS1_S6_EEvT_T0_l
000000000059e44c	add	x0, x19, #0xc8
000000000059e450	ldp	x1, x2, [x21, #0x30]
000000000059e454	sub	x8, x2, x1
000000000059e458	asr	x3, x8, #5
000000000059e45c	bl	__ZNSt3__16vectorI21MDLConnTabGroupAbbrevNS_9allocatorIS1_EEE18__assign_with_sizeB8ue170006IPS1_S6_EEvT_T0_l
000000000059e460	add	x0, x19, #0xe0
000000000059e464	ldp	x1, x2, [x21, #0x48]
000000000059e468	sub	x8, x2, x1
000000000059e46c	asr	x8, x8, #3
000000000059e470	mul	x3, x8, x22
000000000059e474	bl	__ZNSt3__16vectorI15MDLConnTabSTextNS_9allocatorIS1_EEE18__assign_with_sizeB8ue170006IPS1_S6_EEvT_T0_l
000000000059e478	add	x0, x19, #0xf8
000000000059e47c	ldp	x1, x2, [x21, #0x60]
000000000059e480	sub	x8, x2, x1
000000000059e484	asr	x8, x8, #3
000000000059e488	mul	x3, x8, x22
000000000059e48c	bl	__ZNSt3__16vectorI21MDLConnTabRGroupLogicNS_9allocatorIS1_EEE18__assign_with_sizeB8ue170006IPS1_S6_EEvT_T0_l
000000000059e490	add	x0, x19, #0x110
000000000059e494	ldp	x1, x2, [x21, #0x78]
000000000059e498	sub	x8, x2, x1
000000000059e49c	asr	x8, x8, #3
000000000059e4a0	mov	x9, #0xb587
000000000059e4a4	movk	x9, #0x586f, lsl #16
000000000059e4a8	movk	x9, #0x86fb, lsl #32
000000000059e4ac	movk	x9, #0x6fb5, lsl #48
000000000059e4b0	mul	x3, x8, x9
000000000059e4b4	bl	__ZNSt3__16vectorI16MDLConnTabSGroupNS_9allocatorIS1_EEE18__assign_with_sizeB8ue170006IPS1_S6_EEvT_T0_l
000000000059e4b8	add	x0, x19, #0x128
000000000059e4bc	ldp	x1, x2, [x21, #0x90]
000000000059e4c0	sub	x8, x2, x1
000000000059e4c4	asr	x8, x8, #3
000000000059e4c8	mov	x9, #0x4ec5
000000000059e4cc	movk	x9, #0xc4ec, lsl #16
000000000059e4d0	movk	x9, #0xec4e, lsl #32
000000000059e4d4	movk	x9, #0x4ec4, lsl #48
000000000059e4d8	mul	x3, x8, x9
000000000059e4dc	bl	__ZNSt3__16vectorI19MDLConnTab3DFeatureNS_9allocatorIS1_EEE18__assign_with_sizeB8ue170006IPS1_S6_EEvT_T0_l
000000000059e4e0	add	x0, x19, #0x140
000000000059e4e4	ldp	x1, x2, [x21, #0xa8]
000000000059e4e8	sub	x8, x2, x1
000000000059e4ec	asr	x8, x8, #3
000000000059e4f0	mov	x9, #0xcf3d
000000000059e4f4	movk	x9, #0x3cf3, lsl #16
000000000059e4f8	movk	x9, #0xf3cf, lsl #32
000000000059e4fc	movk	x9, #0xcf3c, lsl #48
000000000059e500	mul	x3, x8, x9
000000000059e504	bl	__ZNSt3__16vectorI20MDLConnTabCollectionNS_9allocatorIS1_EEE18__assign_with_sizeB8ue170006IPS1_S6_EEvT_T0_l
000000000059e508	add	x0, x19, #0x158
000000000059e50c	ldr	x1, [x21, #0xc0]
000000000059e510	add	x2, x21, #0xc8
000000000059e514	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE14__assign_multiINS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEEEvT_SH_
000000000059e518	b	0x59e528
000000000059e51c	ldur	q0, [x20, #0x88]
000000000059e520	stur	q0, [x19, #0x88]
000000000059e524	add	x21, x20, #0x98
000000000059e528	ldrh	w8, [x20, #0x170]
000000000059e52c	strh	w8, [x19, #0x170]
000000000059e530	add	x8, x20, #0x174
000000000059e534	add	x9, x19, #0x174
000000000059e538	ldr	d0, [x8]
000000000059e53c	str	d0, [x9]
000000000059e540	ldr	w8, [x20, #0x6c]
000000000059e544	str	w8, [x19, #0x6c]
000000000059e548	cmp	x19, x20
000000000059e54c	b.eq	0x59e5b8
000000000059e550	add	x0, x19, #0x1e0
000000000059e554	ldp	x1, x2, [x20, #0x1e0]
000000000059e558	sub	x8, x2, x1
000000000059e55c	asr	x8, x8, #3
000000000059e560	mov	x22, #-0x5555555555555556
000000000059e564	movk	x22, #0xaaab
000000000059e568	mul	x3, x8, x22
000000000059e56c	bl	__ZNSt3__16vectorINS_3setIiNS_4lessIiEENS_9allocatorIiEEEENS4_IS6_EEE18__assign_with_sizeB8ue170006IPS6_SA_EEvT_T0_l
000000000059e570	add	x0, x19, #0x1c8
000000000059e574	ldr	x1, [x20, #0x1c8]
000000000059e578	add	x2, x20, #0x1d0
000000000059e57c	bl	__ZNSt3__16__treeINS_12__value_typeIiP11CDXFragmentEENS_19__map_value_compareIiS4_NS_4lessIiEELb1EEENS_9allocatorIS4_EEE14__assign_multiINS_21__tree_const_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEEEvT_SJ_
000000000059e580	add	x0, x19, #0x1f8
000000000059e584	ldr	x1, [x20, #0x1f8]
000000000059e588	add	x2, x20, #0x200
000000000059e58c	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_3setIiNS_4lessIiEENS_9allocatorIiEEEEEENS_19__map_value_compareIiS8_S4_Lb1EEENS5_IS8_EEE14__assign_multiINS_21__tree_const_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEEEvT_SK_
000000000059e590	add	x0, x19, #0x70
000000000059e594	ldp	x1, x2, [x20, #0x70]
000000000059e598	sub	x8, x2, x1
000000000059e59c	asr	x8, x8, #3
000000000059e5a0	mul	x3, x8, x22
000000000059e5a4	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE18__assign_with_sizeB8ue170006IPS6_SA_EEvT_T0_l
000000000059e5a8	add	x0, x19, #0x1b0
000000000059e5ac	ldr	x1, [x20, #0x1b0]
000000000059e5b0	add	x2, x20, #0x1b8
000000000059e5b4	bl	__ZNSt3__16__treeIPK9CDXObjectNS_4lessIS3_EENS_9allocatorIS3_EEE14__assign_multiINS_21__tree_const_iteratorIS3_PNS_11__tree_nodeIS3_PvEElEEEEvT_SG_
000000000059e5b8	ldp	x9, x8, [x19, #0x98]
000000000059e5bc	cmp	x8, x9
000000000059e5c0	b.eq	0x59e620
000000000059e5c4	mov	x20, #0x0
000000000059e5c8	mov	w22, #0x110
000000000059e5cc	mov	x23, #0x1bad
000000000059e5d0	movk	x23, #0x914c, lsl #16
000000000059e5d4	movk	x23, #0xbacf, lsl #32
000000000059e5d8	movk	x23, #0x14c1, lsl #48
000000000059e5dc	ldr	x10, [x21]
000000000059e5e0	cmp	x9, x10
000000000059e5e4	b.eq	0x59e604
000000000059e5e8	add	x8, x10, x22
000000000059e5ec	add	x0, x9, x22
000000000059e5f0	ldp	x1, x2, [x8]
000000000059e5f4	sub	x8, x2, x1
000000000059e5f8	asr	x3, x8, #2
000000000059e5fc	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE18__assign_with_sizeB8ue170006IPiS5_EEvT_T0_l
000000000059e600	ldp	x9, x8, [x19, #0x98]
000000000059e604	add	x20, x20, #0x1
000000000059e608	sub	x10, x8, x9
000000000059e60c	asr	x10, x10, #3
000000000059e610	mul	x10, x10, x23
000000000059e614	add	x22, x22, #0x128
000000000059e618	cmp	x10, x20
000000000059e61c	b.hi	0x59e5dc
000000000059e620	ldrb	w8, [x19, #0x17c]
000000000059e624	cbnz	w8, 0x59e648
000000000059e628	mov	x0, x19
000000000059e62c	bl	__ZN10MDLConnTab20ResolveChiralOnWriteEv
000000000059e630	ldrb	w8, [x19, #0x17c]
000000000059e634	cbnz	w8, 0x59e644
000000000059e638	strb	w0, [x19, #0x19]
000000000059e63c	mov	w8, #0x1
000000000059e640	strb	w8, [x19, #0x17c]
000000000059e644	strb	w0, [x19, #0x18]
000000000059e648	mov	x0, x19
000000000059e64c	ldp	x29, x30, [sp, #0x30]
000000000059e650	ldp	x20, x19, [sp, #0x20]
000000000059e654	ldp	x22, x21, [sp, #0x10]
000000000059e658	ldp	x24, x23, [sp], #0x40
000000000059e65c	ret
```

### `MDLConnTab::LoadFragments() const`

- **符号原名**：`__ZNK10MDLConnTab13LoadFragmentsEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：173 行

```asm
00000000005212e8	sub	sp, sp, #0xb0
00000000005212ec	stp	x28, x27, [sp, #0x50]
00000000005212f0	stp	x26, x25, [sp, #0x60]
00000000005212f4	stp	x24, x23, [sp, #0x70]
00000000005212f8	stp	x22, x21, [sp, #0x80]
00000000005212fc	stp	x20, x19, [sp, #0x90]
0000000000521300	stp	x29, x30, [sp, #0xa0]
0000000000521304	add	x29, sp, #0xa0
0000000000521308	mov	x19, x0
000000000052130c	add	x8, sp, #0x38
0000000000521310	stp	xzr, xzr, [sp, #0x40]
0000000000521314	add	x24, x8, #0x8
0000000000521318	str	x24, [sp, #0x38]
000000000052131c	bl	__ZNK10MDLConnTab5BondsEv
0000000000521320	ldr	x25, [x0]
0000000000521324	add	x20, x19, #0x1f8
0000000000521328	adrp	x21, 1155 ; 0x9a4000
000000000052132c	ldr	x21, [x21, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000521330	mov	x0, x19
0000000000521334	bl	__ZNK10MDLConnTab5BondsEv
0000000000521338	ldr	x8, [x0, #0x8]
000000000052133c	cmp	x25, x8
0000000000521340	b.eq	0x5213b4
0000000000521344	ldrb	w8, [x25, #0x3b]
0000000000521348	cbnz	w8, 0x5213ac
000000000052134c	add	x22, x25, #0x4
0000000000521350	str	x22, [sp, #0x20]
0000000000521354	add	x3, sp, #0x20
0000000000521358	add	x4, sp, #0x8
000000000052135c	mov	x0, x20
0000000000521360	mov	x1, x22
0000000000521364	mov	x2, x21
0000000000521368	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_3setIiNS_4lessIiEENS_9allocatorIiEEEEEENS_19__map_value_compareIiS8_S4_Lb1EEENS5_IS8_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
000000000052136c	add	x0, x0, #0x28
0000000000521370	add	x23, x25, #0x8
0000000000521374	mov	x1, x23
0000000000521378	mov	x2, x23
000000000052137c	bl	__ZNSt3__16__treeIiNS_4lessIiEENS_9allocatorIiEEE25__emplace_unique_key_argsIiJRKiEEENS_4pairINS_15__tree_iteratorIiPNS_11__tree_nodeIiPvEElEEbEERKT_DpOT0_
0000000000521380	str	x23, [sp, #0x20]
0000000000521384	add	x3, sp, #0x20
0000000000521388	add	x4, sp, #0x8
000000000052138c	mov	x0, x20
0000000000521390	mov	x1, x23
0000000000521394	mov	x2, x21
0000000000521398	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_3setIiNS_4lessIiEENS_9allocatorIiEEEEEENS_19__map_value_compareIiS8_S4_Lb1EEENS5_IS8_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
000000000052139c	add	x0, x0, #0x28
00000000005213a0	mov	x1, x22
00000000005213a4	mov	x2, x22
00000000005213a8	bl	__ZNSt3__16__treeIiNS_4lessIiEENS_9allocatorIiEEE25__emplace_unique_key_argsIiJRKiEEENS_4pairINS_15__tree_iteratorIiPNS_11__tree_nodeIiPvEElEEbEERKT_DpOT0_
00000000005213ac	add	x25, x25, #0x50
00000000005213b0	b	0x521330
00000000005213b4	mov	x0, x19
00000000005213b8	bl	__ZNK10MDLConnTab5AtomsEv
00000000005213bc	ldr	x21, [x0]
00000000005213c0	add	x8, sp, #0x8
00000000005213c4	add	x22, x8, #0x8
00000000005213c8	add	x8, sp, #0x20
00000000005213cc	add	x23, x8, #0x8
00000000005213d0	add	x20, x19, #0x1e0
00000000005213d4	mov	x25, #0x1bad
00000000005213d8	movk	x25, #0x914c, lsl #16
00000000005213dc	movk	x25, #0xbacf, lsl #32
00000000005213e0	movk	x25, #0x14c1, lsl #48
00000000005213e4	mov	x0, x19
00000000005213e8	bl	__ZNK10MDLConnTab5AtomsEv
00000000005213ec	ldr	x8, [x0, #0x8]
00000000005213f0	cmp	x21, x8
00000000005213f4	b.eq	0x521518
00000000005213f8	add	x0, sp, #0x20
00000000005213fc	add	x1, sp, #0x38
0000000000521400	bl	__ZNSt3__13setIiNS_4lessIiEENS_9allocatorIiEEEC2B8ue170006ERKS5_
0000000000521404	ldr	w2, [x21]
0000000000521408	add	x1, sp, #0x38
000000000052140c	mov	x0, x19
0000000000521410	bl	__ZNK10MDLConnTab13LoadFragmentsERNSt3__13setIiNS0_4lessIiEENS0_9allocatorIiEEEEi
0000000000521414	stp	xzr, xzr, [x22]
0000000000521418	str	x22, [sp, #0x8]
000000000052141c	ldr	x26, [sp, #0x38]
0000000000521420	cmp	x26, x24
0000000000521424	b.eq	0x5214d8
0000000000521428	ldr	w8, [x26, #0x1c]
000000000052142c	str	w8, [sp, #0x4]
0000000000521430	ldr	x12, [sp, #0x28]
0000000000521434	cbz	x12, 0x52147c
0000000000521438	mov	x13, x23
000000000052143c	mov	x9, x12
0000000000521440	mov	x10, x13
0000000000521444	ldr	w11, [x12, #0x1c]
0000000000521448	add	x12, x12, #0x8
000000000052144c	cmp	w11, w8
0000000000521450	csel	x12, x12, x9, lt
0000000000521454	csel	x13, x13, x9, lt
0000000000521458	ldr	x12, [x12]
000000000052145c	cbnz	x12, 0x52143c
0000000000521460	cmp	x13, x23
0000000000521464	b.eq	0x52147c
0000000000521468	cmp	w11, w8
000000000052146c	csel	x9, x10, x9, lt
0000000000521470	ldr	w9, [x9, #0x1c]
0000000000521474	cmp	w9, w8
0000000000521478	b.le	0x52148c
000000000052147c	add	x0, sp, #0x8
0000000000521480	add	x1, sp, #0x4
0000000000521484	add	x2, sp, #0x4
0000000000521488	bl	__ZNSt3__16__treeIiNS_4lessIiEENS_9allocatorIiEEE25__emplace_unique_key_argsIiJRKiEEENS_4pairINS_15__tree_iteratorIiPNS_11__tree_nodeIiPvEElEEbEERKT_DpOT0_
000000000052148c	ldr	x9, [x26, #0x8]
0000000000521490	cbz	x9, 0x5214a4
0000000000521494	mov	x8, x9
0000000000521498	ldr	x9, [x9]
000000000052149c	cbnz	x9, 0x521494
00000000005214a0	b	0x5214b8
00000000005214a4	ldr	x8, [x26, #0x10]
00000000005214a8	ldr	x9, [x8]
00000000005214ac	cmp	x9, x26
00000000005214b0	mov	x26, x8
00000000005214b4	b.ne	0x5214a4
00000000005214b8	mov	x26, x8
00000000005214bc	cmp	x8, x24
00000000005214c0	b.ne	0x521428
00000000005214c4	ldr	x8, [sp, #0x18]
00000000005214c8	cbz	x8, 0x5214d8
00000000005214cc	add	x1, sp, #0x8
00000000005214d0	mov	x0, x20
00000000005214d4	bl	__ZNSt3__16vectorINS_3setIiNS_4lessIiEENS_9allocatorIiEEEENS4_IS6_EEE9push_backB8ue170006ERKS6_
00000000005214d8	ldr	x26, [sp, #0x48]
00000000005214dc	mov	x0, x19
00000000005214e0	bl	__ZNK10MDLConnTab5AtomsEv
00000000005214e4	ldp	x9, x8, [x0]
00000000005214e8	sub	x8, x8, x9
00000000005214ec	asr	x8, x8, #3
00000000005214f0	mul	x27, x8, x25
00000000005214f4	ldr	x1, [sp, #0x10]
00000000005214f8	add	x0, sp, #0x8
00000000005214fc	bl	__ZNSt3__16__treeIiNS_4lessIiEENS_9allocatorIiEEE7destroyEPNS_11__tree_nodeIiPvEE
0000000000521500	ldr	x1, [sp, #0x28]
0000000000521504	add	x0, sp, #0x20
0000000000521508	bl	__ZNSt3__16__treeIiNS_4lessIiEENS_9allocatorIiEEE7destroyEPNS_11__tree_nodeIiPvEE
000000000052150c	add	x21, x21, #0x128
0000000000521510	cmp	x26, x27
0000000000521514	b.ne	0x5213e4
0000000000521518	ldr	x1, [sp, #0x40]
000000000052151c	add	x0, sp, #0x38
0000000000521520	bl	__ZNSt3__16__treeIiNS_4lessIiEENS_9allocatorIiEEE7destroyEPNS_11__tree_nodeIiPvEE
0000000000521524	ldp	x29, x30, [sp, #0xa0]
0000000000521528	ldp	x20, x19, [sp, #0x90]
000000000052152c	ldp	x22, x21, [sp, #0x80]
0000000000521530	ldp	x24, x23, [sp, #0x70]
0000000000521534	ldp	x26, x25, [sp, #0x60]
0000000000521538	ldp	x28, x27, [sp, #0x50]
000000000052153c	add	sp, sp, #0xb0
0000000000521540	ret
0000000000521544	b	0x521564
0000000000521548	b	0x521564
000000000052154c	mov	x19, x0
0000000000521550	b	0x52157c
0000000000521554	b	0x521564
0000000000521558	b	0x521564
000000000052155c	b	0x52156c
0000000000521560	b	0x521564
0000000000521564	mov	x19, x0
0000000000521568	b	0x521588
000000000052156c	mov	x19, x0
0000000000521570	ldr	x1, [sp, #0x10]
0000000000521574	add	x0, sp, #0x8
0000000000521578	bl	__ZNSt3__16__treeIiNS_4lessIiEENS_9allocatorIiEEE7destroyEPNS_11__tree_nodeIiPvEE
000000000052157c	ldr	x1, [sp, #0x28]
0000000000521580	add	x0, sp, #0x20
0000000000521584	bl	__ZNSt3__16__treeIiNS_4lessIiEENS_9allocatorIiEEE7destroyEPNS_11__tree_nodeIiPvEE
0000000000521588	ldr	x1, [sp, #0x40]
000000000052158c	add	x0, sp, #0x38
0000000000521590	bl	__ZNSt3__16__treeIiNS_4lessIiEENS_9allocatorIiEEE7destroyEPNS_11__tree_nodeIiPvEE
0000000000521594	mov	x0, x19
0000000000521598	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `MDLConnTab::GenerateCCMolecule(int, ccErr**) const`

- **符号原名**：`__ZNK10MDLConnTab18GenerateCCMoleculeEiPP5ccErr`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：167 行

```asm
00000000006f0140	sub	sp, sp, #0x120
00000000006f0144	stp	x24, x23, [sp, #0xe0]
00000000006f0148	stp	x22, x21, [sp, #0xf0]
00000000006f014c	stp	x20, x19, [sp, #0x100]
00000000006f0150	stp	x29, x30, [sp, #0x110]
00000000006f0154	add	x29, sp, #0x110
00000000006f0158	mov	x21, x2
00000000006f015c	mov	x22, x1
00000000006f0160	mov	x20, x0
00000000006f0164	mov	w0, #0x118
00000000006f0168	bl	0x889298 ; symbol stub for: __Znwm
00000000006f016c	mov	x19, x0
00000000006f0170	bl	__ZN10ccMoleculeC1Ev
00000000006f0174	add	x0, sp, #0x20
00000000006f0178	mov	x1, x20
00000000006f017c	mov	x2, x22
00000000006f0180	mov	x3, x19
00000000006f0184	bl	__ZN19CcMoleculeGeneratorC2ERK10MDLConnTabiP10ccMolecule
00000000006f0188	stp	xzr, xzr, [sp, #0x8]
00000000006f018c	str	xzr, [sp, #0x18]
00000000006f0190	mov	x0, x20
00000000006f0194	bl	__ZNK10MDLConnTab7SGroupsEv
00000000006f0198	add	x1, sp, #0x8
00000000006f019c	bl	__Z33SortSGroupsByContainmentHierarchyRKNSt3__16vectorI16MDLConnTabSGroupNS_9allocatorIS1_EEEERS4_
00000000006f01a0	add	x0, sp, #0x20
00000000006f01a4	add	x1, sp, #0x8
00000000006f01a8	bl	__ZN19CcMoleculeGenerator22NoteIgnoredParentAtomsERKNSt3__16vectorI16MDLConnTabSGroupNS0_9allocatorIS2_EEEE
00000000006f01ac	mov	x0, x20
00000000006f01b0	bl	__ZNK10MDLConnTab5AtomsEv
00000000006f01b4	ldp	x9, x8, [x0]
00000000006f01b8	sub	x8, x8, x9
00000000006f01bc	asr	x8, x8, #3
00000000006f01c0	mov	x9, #0x1bad
00000000006f01c4	movk	x9, #0x914c, lsl #16
00000000006f01c8	movk	x9, #0xbacf, lsl #32
00000000006f01cc	movk	x9, #0x14c1, lsl #48
00000000006f01d0	mul	x1, x8, x9
00000000006f01d4	add	x0, x19, #0xe0
00000000006f01d8	bl	__ZNSt3__16vectorIP6ccAtomNS_9allocatorIS2_EEE7reserveEm
00000000006f01dc	mov	x0, x20
00000000006f01e0	bl	__ZNK10MDLConnTab5BondsEv
00000000006f01e4	ldp	x9, x8, [x0]
00000000006f01e8	sub	x8, x8, x9
00000000006f01ec	asr	x8, x8, #4
00000000006f01f0	mov	x9, #-0x3333333333333334
00000000006f01f4	movk	x9, #0xcccd
00000000006f01f8	mul	x1, x8, x9
00000000006f01fc	add	x0, x19, #0xf8
00000000006f0200	bl	__ZNSt3__16vectorIP6ccBondNS_9allocatorIS2_EEE7reserveEm
00000000006f0204	mov	x0, x20
00000000006f0208	bl	__ZNK10MDLConnTab5AtomsEv
00000000006f020c	ldr	x22, [x0]
00000000006f0210	mov	x0, x20
00000000006f0214	bl	__ZNK10MDLConnTab5AtomsEv
00000000006f0218	ldr	x23, [x0, #0x8]
00000000006f021c	cmp	x22, x23
00000000006f0220	b.eq	0x6f0238
00000000006f0224	add	x0, sp, #0x20
00000000006f0228	mov	x1, x22
00000000006f022c	bl	__ZN19CcMoleculeGeneratorclERK14MDLConnTabAtom
00000000006f0230	add	x22, x22, #0x128
00000000006f0234	b	0x6f021c
00000000006f0238	mov	x0, x20
00000000006f023c	bl	__ZNK10MDLConnTab5BondsEv
00000000006f0240	ldr	x22, [x0]
00000000006f0244	mov	x0, x20
00000000006f0248	bl	__ZNK10MDLConnTab5BondsEv
00000000006f024c	ldr	x23, [x0, #0x8]
00000000006f0250	cmp	x22, x23
00000000006f0254	b.eq	0x6f026c
00000000006f0258	add	x0, sp, #0x20
00000000006f025c	mov	x1, x22
00000000006f0260	bl	__ZN19CcMoleculeGeneratorclERK14MDLConnTabBond
00000000006f0264	add	x22, x22, #0x50
00000000006f0268	b	0x6f0250
00000000006f026c	add	x0, sp, #0x20
00000000006f0270	bl	__ZN19CcMoleculeGenerator32InterpretEnhancedStereochemistryEv
00000000006f0274	mov	x22, x0
00000000006f0278	add	x1, x20, #0x128
00000000006f027c	add	x0, sp, #0x20
00000000006f0280	bl	__ZN19CcMoleculeGenerator17Convert3DFeaturesERKNSt3__16vectorI19MDLConnTab3DFeatureNS0_9allocatorIS2_EEEE
00000000006f0284	add	x0, sp, #0x20
00000000006f0288	bl	__ZN19CcMoleculeGenerator22ValidateHydrogenCountsEv
00000000006f028c	add	x0, sp, #0x20
00000000006f0290	add	x1, sp, #0x8
00000000006f0294	bl	__ZN19CcMoleculeGenerator14ConvertSGroupsERKNSt3__16vectorI16MDLConnTabSGroupNS0_9allocatorIS2_EEEE
00000000006f0298	add	x0, sp, #0x20
00000000006f029c	bl	__ZN19CcMoleculeGenerator21ConvertRingMemAsDrawnEv
00000000006f02a0	ldr	x8, [x19]
00000000006f02a4	ldr	x8, [x8, #0x60]
00000000006f02a8	mov	x0, x19
00000000006f02ac	mov	w1, #0x2
00000000006f02b0	mov	x2, x21
00000000006f02b4	blr	x8
00000000006f02b8	tbz	w0, #0x0, 0x6f0304
00000000006f02bc	add	x0, sp, #0x20
00000000006f02c0	bl	__ZN19CcMoleculeGenerator16ValidateValencesEv
00000000006f02c4	ldr	x8, [x20]
00000000006f02c8	ldr	x8, [x8, #0x40]
00000000006f02cc	mov	x0, x20
00000000006f02d0	blr	x8
00000000006f02d4	ldr	w8, [x19, #0x30]
00000000006f02d8	and	w8, w8, #0xfffffeff
00000000006f02dc	mov	w9, #0x100
00000000006f02e0	cmp	w0, #0x0
00000000006f02e4	csel	w9, w9, wzr, ne
00000000006f02e8	orr	w8, w8, w9
00000000006f02ec	str	w8, [x19, #0x30]
00000000006f02f0	add	x0, sp, #0x20
00000000006f02f4	mov	x1, x22
00000000006f02f8	bl	__ZN19CcMoleculeGenerator33SetDefaultEnhancedStereochemistryEb
00000000006f02fc	mov	x20, #0x0
00000000006f0300	b	0x6f030c
00000000006f0304	mov	x20, x19
00000000006f0308	mov	x19, #0x0
00000000006f030c	add	x8, sp, #0x8
00000000006f0310	stur	x8, [x29, #-0x38]
00000000006f0314	sub	x0, x29, #0x38
00000000006f0318	bl	__ZNSt3__16vectorI16MDLConnTabSGroupNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000006f031c	add	x21, sp, #0x20
00000000006f0320	add	x0, x21, #0xa0
00000000006f0324	ldr	x1, [sp, #0xc8]
00000000006f0328	bl	__ZNSt3__16__treeIiNS_4lessIiEENS_9allocatorIiEEE7destroyEPNS_11__tree_nodeIiPvEE
00000000006f032c	add	x0, x21, #0x48
00000000006f0330	bl	__ZN5ccSetD1Ev
00000000006f0334	ldr	x0, [sp, #0x48]
00000000006f0338	cbz	x0, 0x6f0344
00000000006f033c	str	x0, [sp, #0x50]
00000000006f0340	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006f0344	ldr	x0, [sp, #0x30]
00000000006f0348	cbz	x0, 0x6f0354
00000000006f034c	str	x0, [sp, #0x38]
00000000006f0350	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006f0354	cbz	x20, 0x6f0368
00000000006f0358	ldr	x8, [x20]
00000000006f035c	ldr	x8, [x8, #0x8]
00000000006f0360	mov	x0, x20
00000000006f0364	blr	x8
00000000006f0368	mov	x0, x19
00000000006f036c	ldp	x29, x30, [sp, #0x110]
00000000006f0370	ldp	x20, x19, [sp, #0x100]
00000000006f0374	ldp	x22, x21, [sp, #0xf0]
00000000006f0378	ldp	x24, x23, [sp, #0xe0]
00000000006f037c	add	sp, sp, #0x120
00000000006f0380	ret
00000000006f0384	mov	x20, x0
00000000006f0388	b	0x6f03c4
00000000006f038c	mov	x20, x0
00000000006f0390	mov	x0, x19
00000000006f0394	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006f0398	b	0x6f03d4
00000000006f039c	b	0x6f03a8
00000000006f03a0	b	0x6f03a8
00000000006f03a4	b	0x6f03a8
00000000006f03a8	mov	x20, x0
00000000006f03ac	add	x8, sp, #0x8
00000000006f03b0	stur	x8, [x29, #-0x38]
00000000006f03b4	sub	x0, x29, #0x38
00000000006f03b8	bl	__ZNSt3__16vectorI16MDLConnTabSGroupNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000006f03bc	add	x0, sp, #0x20
00000000006f03c0	bl	__ZN19CcMoleculeGeneratorD1Ev
00000000006f03c4	ldr	x8, [x19]
00000000006f03c8	ldr	x8, [x8, #0x8]
00000000006f03cc	mov	x0, x19
00000000006f03d0	blr	x8
00000000006f03d4	mov	x0, x20
00000000006f03d8	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `MDLConnTab::MDLConnTab(MDLConnTab const&)`

- **符号原名**：`__ZN10MDLConnTabC2ERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：134 行

```asm
000000000059e6e8	sub	sp, sp, #0xa0
000000000059e6ec	stp	x28, x27, [sp, #0x40]
000000000059e6f0	stp	x26, x25, [sp, #0x50]
000000000059e6f4	stp	x24, x23, [sp, #0x60]
000000000059e6f8	stp	x22, x21, [sp, #0x70]
000000000059e6fc	stp	x20, x19, [sp, #0x80]
000000000059e700	stp	x29, x30, [sp, #0x90]
000000000059e704	add	x29, sp, #0x90
000000000059e708	mov	x19, x0
000000000059e70c	adrp	x8, 1070 ; 0x9cc000
000000000059e710	add	x8, x8, #0x940
000000000059e714	str	x8, [x0]
000000000059e718	stp	xzr, xzr, [x0, #0x58]
000000000059e71c	str	xzr, [x0, #0x50]
000000000059e720	mov	x20, x0
000000000059e724	str	xzr, [x20, #0x70]!
000000000059e728	stp	xzr, xzr, [x0, #0x78]
000000000059e72c	movi.2d	v0, #0000000000000000
000000000059e730	mov	x21, x0
000000000059e734	str	q0, [x21, #0x98]!
000000000059e738	add	x22, x0, #0x158
000000000059e73c	add	x8, x0, #0x160
000000000059e740	stp	xzr, xzr, [x0, #0x160]
000000000059e744	stur	q0, [x0, #0xa8]
000000000059e748	stur	q0, [x0, #0xb8]
000000000059e74c	stur	q0, [x0, #0xc8]
000000000059e750	stur	q0, [x0, #0xd8]
000000000059e754	stur	q0, [x0, #0xe8]
000000000059e758	stur	q0, [x0, #0xf8]
000000000059e75c	stp	q0, q0, [x21, #0x70]
000000000059e760	stp	q0, q0, [x21, #0x90]
000000000059e764	str	q0, [x21, #0xb0]
000000000059e768	str	x8, [x0, #0x158]
000000000059e76c	add	x23, x0, #0x1b0
000000000059e770	add	x8, x0, #0x1b8
000000000059e774	stp	x8, xzr, [x0, #0x1b0]
000000000059e778	add	x24, x0, #0x1c8
000000000059e77c	add	x8, x0, #0x1d0
000000000059e780	stp	xzr, xzr, [x0, #0x1d0]
000000000059e784	stp	xzr, x8, [x0, #0x1c0]
000000000059e788	add	x25, x0, #0x1e0
000000000059e78c	stp	xzr, xzr, [x0, #0x1e0]
000000000059e790	add	x27, x0, #0x1f8
000000000059e794	add	x8, x0, #0x200
000000000059e798	str	xzr, [x0, #0x208]
000000000059e79c	stp	x8, xzr, [x0, #0x1f8]
000000000059e7a0	str	xzr, [x0, #0x1f0]
000000000059e7a4	add	x28, x0, #0x210
000000000059e7a8	add	x8, x0, #0x218
000000000059e7ac	str	xzr, [x0, #0x218]
000000000059e7b0	str	xzr, [x0, #0x220]
000000000059e7b4	str	x8, [x0, #0x210]
000000000059e7b8	bl	__ZN10MDLConnTabaSERKS_
000000000059e7bc	mov	x0, x19
000000000059e7c0	ldp	x29, x30, [sp, #0x90]
000000000059e7c4	ldp	x20, x19, [sp, #0x80]
000000000059e7c8	ldp	x22, x21, [sp, #0x70]
000000000059e7cc	ldp	x24, x23, [sp, #0x60]
000000000059e7d0	ldp	x26, x25, [sp, #0x50]
000000000059e7d4	ldp	x28, x27, [sp, #0x40]
000000000059e7d8	add	sp, sp, #0xa0
000000000059e7dc	ret
000000000059e7e0	stp	x21, x20, [sp, #0x20]
000000000059e7e4	mov	x21, x22
000000000059e7e8	mov	x22, x23
000000000059e7ec	mov	x23, x24
000000000059e7f0	mov	x24, x27
000000000059e7f4	mov	x8, x28
000000000059e7f8	str	x0, [sp, #0x30]
000000000059e7fc	add	x26, x19, #0x140
000000000059e800	add	x27, x19, #0x128
000000000059e804	add	x28, x19, #0x110
000000000059e808	add	x20, x19, #0xf8
000000000059e80c	add	x10, x19, #0xe0
000000000059e810	add	x9, x19, #0xc8
000000000059e814	stp	x10, x9, [sp, #0x8]
000000000059e818	ldr	x1, [x19, #0x218]
000000000059e81c	add	x9, x19, #0xb0
000000000059e820	str	x9, [sp, #0x18]
000000000059e824	mov	x0, x8
000000000059e828	bl	__ZNSt3__16__treeIPK19CDXChemicalPropertyNS_4lessIS3_EENS_9allocatorIS3_EEE7destroyEPNS_11__tree_nodeIS3_PvEE
000000000059e82c	ldr	x1, [x19, #0x200]
000000000059e830	mov	x0, x24
000000000059e834	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_3setIiNS_4lessIiEENS_9allocatorIiEEEEEENS_19__map_value_compareIiS8_S4_Lb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
000000000059e838	str	x25, [sp, #0x38]
000000000059e83c	add	x0, sp, #0x38
000000000059e840	bl	__ZNSt3__16vectorINS_3setIiNS_4lessIiEENS_9allocatorIiEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
000000000059e844	ldr	x1, [x19, #0x1d0]
000000000059e848	mov	x0, x23
000000000059e84c	bl	__ZNSt3__16__treeINS_12__value_typeIiP11CDXFragmentEENS_19__map_value_compareIiS4_NS_4lessIiEELb1EEENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
000000000059e850	ldr	x1, [x19, #0x1b8]
000000000059e854	mov	x0, x22
000000000059e858	bl	__ZNSt3__16__treeIPK9CDXObjectNS_4lessIS3_EENS_9allocatorIS3_EEE7destroyEPNS_11__tree_nodeIS3_PvEE
000000000059e85c	ldr	x1, [x19, #0x160]
000000000059e860	mov	x0, x21
000000000059e864	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000059e868	str	x26, [sp, #0x38]
000000000059e86c	add	x0, sp, #0x38
000000000059e870	bl	__ZNSt3__16vectorI20MDLConnTabCollectionNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
000000000059e874	str	x27, [sp, #0x38]
000000000059e878	add	x0, sp, #0x38
000000000059e87c	bl	__ZNSt3__16vectorI19MDLConnTab3DFeatureNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
000000000059e880	str	x28, [sp, #0x38]
000000000059e884	add	x0, sp, #0x38
000000000059e888	bl	__ZNSt3__16vectorI16MDLConnTabSGroupNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
000000000059e88c	str	x20, [sp, #0x38]
000000000059e890	add	x0, sp, #0x38
000000000059e894	bl	__ZNSt3__16vectorI21MDLConnTabRGroupLogicNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
000000000059e898	ldr	x8, [sp, #0x8]
000000000059e89c	str	x8, [sp, #0x38]
000000000059e8a0	add	x0, sp, #0x38
000000000059e8a4	bl	__ZNSt3__16vectorI15MDLConnTabSTextNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
000000000059e8a8	ldr	x8, [sp, #0x10]
000000000059e8ac	str	x8, [sp, #0x38]
000000000059e8b0	add	x0, sp, #0x38
000000000059e8b4	bl	__ZNSt3__16vectorI21MDLConnTabGroupAbbrevNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
000000000059e8b8	ldr	x8, [sp, #0x18]
000000000059e8bc	str	x8, [sp, #0x38]
000000000059e8c0	add	x0, sp, #0x38
000000000059e8c4	bl	__ZNSt3__16vectorI14MDLConnTabBondNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
000000000059e8c8	ldr	x8, [sp, #0x20]
000000000059e8cc	str	x8, [sp, #0x38]
000000000059e8d0	add	x0, sp, #0x38
000000000059e8d4	bl	__ZNSt3__16vectorI14MDLConnTabAtomNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
000000000059e8d8	ldr	x8, [sp, #0x28]
000000000059e8dc	str	x8, [sp, #0x38]
000000000059e8e0	add	x0, sp, #0x38
000000000059e8e4	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
000000000059e8e8	ldr	x0, [x19, #0x50]
000000000059e8ec	cbz	x0, 0x59e8f8
000000000059e8f0	str	x0, [x19, #0x58]
000000000059e8f4	bl	0x889280 ; symbol stub for: __ZdlPv
000000000059e8f8	ldr	x0, [sp, #0x30]
000000000059e8fc	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `MDLConnTab::DoV3000Atoms(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&) const`

- **符号原名**：`__ZNK10MDLConnTab12DoV3000AtomsERNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：128 行

```asm
0000000000183060	sub	sp, sp, #0x80
0000000000183064	stp	x24, x23, [sp, #0x40]
0000000000183068	stp	x22, x21, [sp, #0x50]
000000000018306c	stp	x20, x19, [sp, #0x60]
0000000000183070	stp	x29, x30, [sp, #0x70]
0000000000183074	add	x29, sp, #0x70
0000000000183078	mov	x20, x1
000000000018307c	mov	x21, x0
0000000000183080	mov	x19, x8
0000000000183084	stp	xzr, xzr, [x8]
0000000000183088	str	xzr, [x8, #0x10]
000000000018308c	add	x8, sp, #0x8
0000000000183090	bl	__Z10GetTextEOLv
0000000000183094	adrp	x2, 1944 ; 0x91b000
0000000000183098	add	x2, x2, #0xc5d ; literal pool for: "M  V30 BEGIN ATOM"
000000000018309c	add	x0, sp, #0x8
00000000001830a0	mov	x1, #0x0
00000000001830a4	bl	0x888d28 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6insertEmPKc
00000000001830a8	ldr	q0, [x0]
00000000001830ac	ldr	x8, [x0, #0x10]
00000000001830b0	str	x8, [sp, #0x30]
00000000001830b4	str	q0, [sp, #0x20]
00000000001830b8	stp	xzr, xzr, [x0, #0x8]
00000000001830bc	str	xzr, [x0]
00000000001830c0	ldrb	w8, [sp, #0x37]
00000000001830c4	sxtb	w9, w8
00000000001830c8	ldp	x10, x11, [sp, #0x20]
00000000001830cc	cmp	w9, #0x0
00000000001830d0	add	x9, sp, #0x20
00000000001830d4	csel	x1, x10, x9, lt
00000000001830d8	csel	x2, x11, x8, lt
00000000001830dc	mov	x0, x19
00000000001830e0	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000001830e4	ldrsb	w8, [sp, #0x37]
00000000001830e8	tbz	w8, #0x1f, 0x1830f4
00000000001830ec	ldr	x0, [sp, #0x20]
00000000001830f0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001830f4	ldrsb	w8, [sp, #0x1f]
00000000001830f8	tbz	w8, #0x1f, 0x183104
00000000001830fc	ldr	x0, [sp, #0x8]
0000000000183100	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000183104	ldp	x22, x21, [x21, #0x98]
0000000000183108	cmp	x22, x21
000000000018310c	b.eq	0x183160
0000000000183110	add	x23, sp, #0x20
0000000000183114	add	x8, sp, #0x20
0000000000183118	mov	x1, x20
000000000018311c	mov	x2, x22
0000000000183120	bl	__ZNK10MDLConnTab11DoV3000AtomERNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERK14MDLConnTabAtom
0000000000183124	ldrb	w8, [sp, #0x37]
0000000000183128	sxtb	w9, w8
000000000018312c	ldp	x10, x11, [sp, #0x20]
0000000000183130	cmp	w9, #0x0
0000000000183134	csel	x1, x10, x23, lt
0000000000183138	csel	x2, x11, x8, lt
000000000018313c	mov	x0, x19
0000000000183140	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
0000000000183144	ldrsb	w8, [sp, #0x37]
0000000000183148	tbz	w8, #0x1f, 0x183154
000000000018314c	ldr	x0, [sp, #0x20]
0000000000183150	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000183154	add	x22, x22, #0x128
0000000000183158	cmp	x22, x21
000000000018315c	b.ne	0x183114
0000000000183160	add	x8, sp, #0x8
0000000000183164	bl	__Z10GetTextEOLv
0000000000183168	adrp	x2, 1944 ; 0x91b000
000000000018316c	add	x2, x2, #0xc6f ; literal pool for: "M  V30 END ATOM"
0000000000183170	add	x0, sp, #0x8
0000000000183174	mov	x1, #0x0
0000000000183178	bl	0x888d28 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6insertEmPKc
000000000018317c	ldr	q0, [x0]
0000000000183180	ldr	x8, [x0, #0x10]
0000000000183184	str	x8, [sp, #0x30]
0000000000183188	str	q0, [sp, #0x20]
000000000018318c	stp	xzr, xzr, [x0, #0x8]
0000000000183190	str	xzr, [x0]
0000000000183194	ldrb	w8, [sp, #0x37]
0000000000183198	sxtb	w9, w8
000000000018319c	ldp	x10, x11, [sp, #0x20]
00000000001831a0	cmp	w9, #0x0
00000000001831a4	add	x9, sp, #0x20
00000000001831a8	csel	x1, x10, x9, lt
00000000001831ac	csel	x2, x11, x8, lt
00000000001831b0	mov	x0, x19
00000000001831b4	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000001831b8	ldrsb	w8, [sp, #0x37]
00000000001831bc	tbz	w8, #0x1f, 0x1831c8
00000000001831c0	ldr	x0, [sp, #0x20]
00000000001831c4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001831c8	ldrsb	w8, [sp, #0x1f]
00000000001831cc	tbz	w8, #0x1f, 0x1831d8
00000000001831d0	ldr	x0, [sp, #0x8]
00000000001831d4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001831d8	ldp	x29, x30, [sp, #0x70]
00000000001831dc	ldp	x20, x19, [sp, #0x60]
00000000001831e0	ldp	x22, x21, [sp, #0x50]
00000000001831e4	ldp	x24, x23, [sp, #0x40]
00000000001831e8	add	sp, sp, #0x80
00000000001831ec	ret
00000000001831f0	b	0x1831fc
00000000001831f4	b	0x183214
00000000001831f8	b	0x183244
00000000001831fc	mov	x20, x0
0000000000183200	ldrsb	w8, [sp, #0x37]
0000000000183204	tbz	w8, #0x1f, 0x183218
0000000000183208	ldr	x0, [sp, #0x20]
000000000018320c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000183210	b	0x183218
0000000000183214	mov	x20, x0
0000000000183218	ldrsb	w8, [sp, #0x1f]
000000000018321c	tbz	w8, #0x1f, 0x183248
0000000000183220	ldr	x0, [sp, #0x8]
0000000000183224	b	0x18323c
0000000000183228	b	0x183244
000000000018322c	mov	x20, x0
0000000000183230	ldrsb	w8, [sp, #0x37]
0000000000183234	tbz	w8, #0x1f, 0x183248
0000000000183238	ldr	x0, [sp, #0x20]
000000000018323c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000183240	b	0x183248
0000000000183244	mov	x20, x0
0000000000183248	ldrsb	w8, [x19, #0x17]
000000000018324c	tbz	w8, #0x1f, 0x183258
0000000000183250	ldr	x0, [x19]
0000000000183254	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000183258	mov	x0, x20
000000000018325c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `MDLConnTab::FindOrAddCollection(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN10MDLConnTab19FindOrAddCollectionERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：103 行

```asm
0000000000523ef4	sub	sp, sp, #0x120
0000000000523ef8	stp	x26, x25, [sp, #0xd0]
0000000000523efc	stp	x24, x23, [sp, #0xe0]
0000000000523f00	stp	x22, x21, [sp, #0xf0]
0000000000523f04	stp	x20, x19, [sp, #0x100]
0000000000523f08	stp	x29, x30, [sp, #0x110]
0000000000523f0c	add	x29, sp, #0x110
0000000000523f10	mov	x21, x1
0000000000523f14	mov	x19, x0
0000000000523f18	ldp	x20, x22, [x0, #0x140]
0000000000523f1c	ldrsb	w8, [x1, #0x17]
0000000000523f20	tbnz	w8, #0x1f, 0x523f38
0000000000523f24	ldr	q0, [x21]
0000000000523f28	stur	q0, [x29, #-0x60]
0000000000523f2c	ldr	x8, [x21, #0x10]
0000000000523f30	stur	x8, [x29, #-0x50]
0000000000523f34	b	0x523f44
0000000000523f38	ldp	x1, x2, [x21]
0000000000523f3c	sub	x0, x29, #0x60
0000000000523f40	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
0000000000523f44	cmp	x20, x22
0000000000523f48	b.eq	0x523f6c
0000000000523f4c	sub	x0, x29, #0x60
0000000000523f50	mov	x1, x20
0000000000523f54	bl	__ZNK16CollectionNameIsclERK20MDLConnTabCollection
0000000000523f58	tbnz	w0, #0x0, 0x523f6c
0000000000523f5c	add	x20, x20, #0xa8
0000000000523f60	cmp	x20, x22
0000000000523f64	b.ne	0x523f4c
0000000000523f68	mov	x20, x22
0000000000523f6c	ldursb	w8, [x29, #-0x49]
0000000000523f70	tbz	w8, #0x1f, 0x523f7c
0000000000523f74	ldur	x0, [x29, #-0x60]
0000000000523f78	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000523f7c	ldr	x8, [x19, #0x148]
0000000000523f80	cmp	x20, x8
0000000000523f84	b.ne	0x52405c
0000000000523f88	stp	xzr, xzr, [sp, #0x8]
0000000000523f8c	add	x20, sp, #0x8
0000000000523f90	add	x8, x20, #0x20
0000000000523f94	stp	xzr, xzr, [sp, #0x28]
0000000000523f98	stp	xzr, x8, [sp, #0x18]
0000000000523f9c	add	x8, x20, #0x38
0000000000523fa0	stp	x8, xzr, [sp, #0x38]
0000000000523fa4	add	x8, x20, #0x50
0000000000523fa8	stp	xzr, xzr, [sp, #0x58]
0000000000523fac	stp	xzr, x8, [sp, #0x48]
0000000000523fb0	add	x8, x20, #0x68
0000000000523fb4	stp	x8, xzr, [sp, #0x68]
0000000000523fb8	add	x8, x20, #0x80
0000000000523fbc	stp	xzr, xzr, [sp, #0x88]
0000000000523fc0	stp	xzr, x8, [sp, #0x78]
0000000000523fc4	add	x8, x20, #0x98
0000000000523fc8	stp	xzr, xzr, [sp, #0xa0]
0000000000523fcc	str	x8, [sp, #0x98]
0000000000523fd0	add	x0, sp, #0x8
0000000000523fd4	mov	x1, x21
0000000000523fd8	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
0000000000523fdc	add	x0, x19, #0x140
0000000000523fe0	add	x1, sp, #0x8
0000000000523fe4	bl	__ZNSt3__16vectorI20MDLConnTabCollectionNS_9allocatorIS1_EEE9push_backB8ue170006ERKS1_
0000000000523fe8	add	x21, x20, #0x18
0000000000523fec	add	x22, x20, #0x30
0000000000523ff0	add	x23, x20, #0x48
0000000000523ff4	add	x24, x20, #0x60
0000000000523ff8	add	x25, x20, #0x78
0000000000523ffc	add	x0, x20, #0x90
0000000000524000	ldr	x8, [x19, #0x148]
0000000000524004	sub	x20, x8, #0xa8
0000000000524008	ldr	x1, [sp, #0xa0]
000000000052400c	bl	__ZNSt3__16__treeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_4lessIS6_EENS4_IS6_EEE7destroyEPNS_11__tree_nodeIS6_PvEE
0000000000524010	ldr	x1, [sp, #0x88]
0000000000524014	mov	x0, x25
0000000000524018	bl	__ZNSt3__16__treeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_4lessIS6_EENS4_IS6_EEE7destroyEPNS_11__tree_nodeIS6_PvEE
000000000052401c	ldr	x1, [sp, #0x70]
0000000000524020	mov	x0, x24
0000000000524024	bl	__ZNSt3__16__treeIiNS_4lessIiEENS_9allocatorIiEEE7destroyEPNS_11__tree_nodeIiPvEE
0000000000524028	ldr	x1, [sp, #0x58]
000000000052402c	mov	x0, x23
0000000000524030	bl	__ZNSt3__16__treeIiNS_4lessIiEENS_9allocatorIiEEE7destroyEPNS_11__tree_nodeIiPvEE
0000000000524034	ldr	x1, [sp, #0x40]
0000000000524038	mov	x0, x22
000000000052403c	bl	__ZNSt3__16__treeIiNS_4lessIiEENS_9allocatorIiEEE7destroyEPNS_11__tree_nodeIiPvEE
0000000000524040	ldr	x1, [sp, #0x28]
0000000000524044	mov	x0, x21
0000000000524048	bl	__ZNSt3__16__treeIiNS_4lessIiEENS_9allocatorIiEEE7destroyEPNS_11__tree_nodeIiPvEE
000000000052404c	ldrsb	w8, [sp, #0x1f]
0000000000524050	tbz	w8, #0x1f, 0x52405c
0000000000524054	ldr	x0, [sp, #0x8]
0000000000524058	bl	0x889280 ; symbol stub for: __ZdlPv
000000000052405c	mov	x0, x20
0000000000524060	ldp	x29, x30, [sp, #0x110]
0000000000524064	ldp	x20, x19, [sp, #0x100]
0000000000524068	ldp	x22, x21, [sp, #0xf0]
000000000052406c	ldp	x24, x23, [sp, #0xe0]
0000000000524070	ldp	x26, x25, [sp, #0xd0]
0000000000524074	add	sp, sp, #0x120
0000000000524078	ret
000000000052407c	mov	x19, x0
0000000000524080	add	x0, sp, #0x8
0000000000524084	bl	__ZN20MDLConnTabCollectionD1Ev
0000000000524088	mov	x0, x19
000000000052408c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `MDLConnTab::SequenceBondedsGroups(MDLConnTabSGroup&)`

- **符号原名**：`__ZN10MDLConnTab21SequenceBondedsGroupsER16MDLConnTabSGroup`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：88 行

```asm
0000000000175154	stp	x24, x23, [sp, #-0x40]!
0000000000175158	stp	x22, x21, [sp, #0x10]
000000000017515c	stp	x20, x19, [sp, #0x20]
0000000000175160	stp	x29, x30, [sp, #0x30]
0000000000175164	add	x29, sp, #0x30
0000000000175168	mov	x19, x1
000000000017516c	mov	x20, x0
0000000000175170	ldr	w8, [x1, #0x4]
0000000000175174	cbnz	w8, 0x1751d0
0000000000175178	add	x8, x19, #0x170
000000000017517c	ldrsb	w9, [x19, #0x187]
0000000000175180	tbnz	w9, #0x1f, 0x175198
0000000000175184	and	w9, w9, #0xff
0000000000175188	cbz	w9, 0x1751d0
000000000017518c	cmp	w9, #0x4
0000000000175190	b.eq	0x1751ac
0000000000175194	b	0x1751c0
0000000000175198	ldr	x9, [x19, #0x178]
000000000017519c	cbz	x9, 0x1751d0
00000000001751a0	cmp	x9, #0x4
00000000001751a4	b.ne	0x1751c0
00000000001751a8	ldr	x8, [x8]
00000000001751ac	ldr	w8, [x8]
00000000001751b0	mov	w9, #0x474c
00000000001751b4	movk	w9, #0x5052, lsl #16
00000000001751b8	cmp	w8, w9
00000000001751bc	b.eq	0x1751d0
00000000001751c0	ldr	w8, [x20, #0x68]
00000000001751c4	add	w8, w8, #0x1
00000000001751c8	str	w8, [x20, #0x68]
00000000001751cc	str	w8, [x19, #0x4]
00000000001751d0	ldp	x22, x9, [x19, #0x38]
00000000001751d4	cmp	x22, x9
00000000001751d8	b.eq	0x1752a0
00000000001751dc	mov	w23, #0x474c
00000000001751e0	movk	w23, #0x5052, lsl #16
00000000001751e4	ldr	x8, [x20, #0x118]
00000000001751e8	ldr	x21, [x20, #0x110]
00000000001751ec	cmp	x21, x8
00000000001751f0	b.eq	0x175294
00000000001751f4	ldr	w9, [x21, #0x4]
00000000001751f8	cmp	w9, #0x0
00000000001751fc	b.le	0x175210
0000000000175200	add	x21, x21, #0x1b8
0000000000175204	cmp	x21, x8
0000000000175208	b.ne	0x1751f4
000000000017520c	b	0x175290
0000000000175210	add	x9, x21, #0x170
0000000000175214	ldrsb	w10, [x21, #0x187]
0000000000175218	tbnz	w10, #0x1f, 0x175230
000000000017521c	and	w10, w10, #0xff
0000000000175220	cbz	w10, 0x175200
0000000000175224	cmp	w10, #0x4
0000000000175228	b.eq	0x175244
000000000017522c	b	0x175250
0000000000175230	ldr	x10, [x21, #0x178]
0000000000175234	cbz	x10, 0x175200
0000000000175238	cmp	x10, #0x4
000000000017523c	b.ne	0x175250
0000000000175240	ldr	x9, [x9]
0000000000175244	ldr	w9, [x9]
0000000000175248	cmp	w9, w23
000000000017524c	b.eq	0x175200
0000000000175250	ldp	x9, x10, [x21, #0x38]
0000000000175254	cmp	x9, x10
0000000000175258	b.eq	0x175200
000000000017525c	ldr	w11, [x22]
0000000000175260	ldr	w12, [x9]
0000000000175264	cmp	w11, w12
0000000000175268	b.eq	0x17527c
000000000017526c	add	x9, x9, #0x4
0000000000175270	cmp	x9, x10
0000000000175274	b.ne	0x175260
0000000000175278	b	0x175200
000000000017527c	mov	x0, x20
0000000000175280	mov	x1, x21
0000000000175284	bl	__ZN10MDLConnTab21SequenceBondedsGroupsER16MDLConnTabSGroup
0000000000175288	ldr	x8, [x20, #0x118]
000000000017528c	b	0x175200
0000000000175290	ldr	x9, [x19, #0x40]
0000000000175294	add	x22, x22, #0x4
0000000000175298	cmp	x22, x9
000000000017529c	b.ne	0x1751e8
00000000001752a0	ldp	x29, x30, [sp, #0x30]
00000000001752a4	ldp	x20, x19, [sp, #0x20]
00000000001752a8	ldp	x22, x21, [sp, #0x10]
00000000001752ac	ldp	x24, x23, [sp], #0x40
00000000001752b0	ret
```

### `MDLConnTab::PossiblyConvertTopLevelRelativeFlag(CDXObject const*)`

- **符号原名**：`__ZN10MDLConnTab35PossiblyConvertTopLevelRelativeFlagEPK9CDXObject`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：84 行

```asm
000000000017c268	sub	sp, sp, #0x90
000000000017c26c	stp	x24, x23, [sp, #0x50]
000000000017c270	stp	x22, x21, [sp, #0x60]
000000000017c274	stp	x20, x19, [sp, #0x70]
000000000017c278	stp	x29, x30, [sp, #0x80]
000000000017c27c	add	x29, sp, #0x80
000000000017c280	mov	x19, x1
000000000017c284	ldr	x8, [x0]
000000000017c288	ldr	x8, [x8, #0x30]
000000000017c28c	blr	x8
000000000017c290	cmp	w0, #0x3
000000000017c294	b.ne	0x17c378
000000000017c298	sub	x1, x29, #0x31
000000000017c29c	sub	x2, x29, #0x32
000000000017c2a0	sub	x3, x29, #0x33
000000000017c2a4	mov	x0, x19
000000000017c2a8	bl	__Z19AnyAbsRacRelMarkersPK9CDXObjectRbS2_S2_
000000000017c2ac	ldurb	w8, [x29, #-0x33]
000000000017c2b0	cbz	w8, 0x17c378
000000000017c2b4	adrp	x22, 2118 ; 0x9c2000
000000000017c2b8	add	x22, x22, #0x450
000000000017c2bc	add	x8, x22, #0x10
000000000017c2c0	stp	x8, x19, [sp, #0x18]
000000000017c2c4	stp	xzr, xzr, [sp, #0x30]
000000000017c2c8	str	xzr, [sp, #0x28]
000000000017c2cc	str	wzr, [sp, #0x40]
000000000017c2d0	adrp	x19, 2137 ; 0x9d5000
000000000017c2d4	add	x19, x19, #0x3e0
000000000017c2d8	adrp	x20, 2137 ; 0x9d5000
000000000017c2dc	add	x20, x20, #0x4f8
000000000017c2e0	mov	w23, #0x3
000000000017c2e4	mov	w24, #0x1
000000000017c2e8	add	x0, sp, #0x18
000000000017c2ec	add	x1, sp, #0x10
000000000017c2f0	bl	__ZN9CdxWalker4NextERPK9CDXObject
000000000017c2f4	cbz	w0, 0x17c360
000000000017c2f8	ldr	x0, [sp, #0x10]
000000000017c2fc	cbz	x0, 0x17c2e8
000000000017c300	mov	x1, x19
000000000017c304	mov	x2, x20
000000000017c308	mov	x3, #0x0
000000000017c30c	bl	0x889340 ; symbol stub for: ___dynamic_cast
000000000017c310	cbz	x0, 0x17c2e8
000000000017c314	mov	x21, x0
000000000017c318	str	xzr, [sp, #0x8]
000000000017c31c	add	x1, sp, #0x8
000000000017c320	mov	x2, #0x0
000000000017c324	bl	__Z19GetIDOfExternalBondPK7CDXBondPS1_PK7CDXNode
000000000017c328	ldr	x8, [sp, #0x8]
000000000017c32c	cmp	x8, #0x0
000000000017c330	csel	x8, x21, x8, eq
000000000017c334	ldr	w9, [x8, #0x144]
000000000017c338	cmp	w9, #0x3
000000000017c33c	ccmp	w9, #0x6, #0x4, ne
000000000017c340	b.ne	0x17c2e8
000000000017c344	ldr	x8, [x8, #0x160]
000000000017c348	cbz	x8, 0x17c2e8
000000000017c34c	ldr	w9, [x8, #0x258]
000000000017c350	cbnz	w9, 0x17c2e8
000000000017c354	str	w23, [x8, #0x258]
000000000017c358	strh	w24, [x8, #0x25c]
000000000017c35c	b	0x17c2e8
000000000017c360	add	x8, x22, #0x10
000000000017c364	str	x8, [sp, #0x18]
000000000017c368	ldr	x0, [sp, #0x28]
000000000017c36c	cbz	x0, 0x17c378
000000000017c370	str	x0, [sp, #0x30]
000000000017c374	bl	0x889280 ; symbol stub for: __ZdlPv
000000000017c378	ldp	x29, x30, [sp, #0x80]
000000000017c37c	ldp	x20, x19, [sp, #0x70]
000000000017c380	ldp	x22, x21, [sp, #0x60]
000000000017c384	ldp	x24, x23, [sp, #0x50]
000000000017c388	add	sp, sp, #0x90
000000000017c38c	ret
000000000017c390	b	0x17c394
000000000017c394	mov	x19, x0
000000000017c398	add	x8, x22, #0x10
000000000017c39c	str	x8, [sp, #0x18]
000000000017c3a0	ldr	x0, [sp, #0x28]
000000000017c3a4	cbz	x0, 0x17c3b0
000000000017c3a8	str	x0, [sp, #0x30]
000000000017c3ac	bl	0x889280 ; symbol stub for: __ZdlPv
000000000017c3b0	mov	x0, x19
000000000017c3b4	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `MDLConnTab::SetChemicallySignificantFieldNames(std::__1::vector<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::allocator<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>> const&)`

- **符号原名**：`__ZN10MDLConnTab34SetChemicallySignificantFieldNamesERKNSt3__16vectorINS0_12basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEENS5_IS7_EEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：84 行

```asm
00000000005321b4	sub	sp, sp, #0x70
00000000005321b8	stp	x26, x25, [sp, #0x20]
00000000005321bc	stp	x24, x23, [sp, #0x30]
00000000005321c0	stp	x22, x21, [sp, #0x40]
00000000005321c4	stp	x20, x19, [sp, #0x50]
00000000005321c8	stp	x29, x30, [sp, #0x60]
00000000005321cc	add	x29, sp, #0x60
00000000005321d0	mov	x21, x1
00000000005321d4	mov	x19, x0
00000000005321d8	add	x20, x0, #0x70
00000000005321dc	mov	x0, x20
00000000005321e0	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE7__clearB8ue170006Ev
00000000005321e4	ldp	x22, x23, [x21]
00000000005321e8	cmp	x22, x23
00000000005321ec	b.eq	0x5322bc
00000000005321f0	mov	x24, sp
00000000005321f4	ldrsb	w8, [x22, #0x17]
00000000005321f8	tbnz	w8, #0x1f, 0x532210
00000000005321fc	ldr	q0, [x22]
0000000000532200	ldr	x8, [x22, #0x10]
0000000000532204	str	x8, [sp, #0x10]
0000000000532208	str	q0, [sp]
000000000053220c	b	0x53221c
0000000000532210	ldp	x1, x2, [x22]
0000000000532214	mov	x0, sp
0000000000532218	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
000000000053221c	ldrb	w8, [sp, #0x17]
0000000000532220	sxtb	w9, w8
0000000000532224	ldp	x10, x11, [sp]
0000000000532228	add	x11, x10, x11
000000000053222c	add	x8, x24, x8
0000000000532230	cmp	w9, #0x0
0000000000532234	csel	x21, x11, x8, lt
0000000000532238	csel	x25, x10, x24, lt
000000000053223c	cmp	x25, x21
0000000000532240	b.eq	0x532254
0000000000532244	ldrsb	w0, [x25]
0000000000532248	bl	0x8893d0 ; symbol stub for: ___toupper
000000000053224c	strb	w0, [x25], #0x1
0000000000532250	b	0x53223c
0000000000532254	ldp	x21, x8, [x19, #0x78]
0000000000532258	cmp	x21, x8
000000000053225c	b.eq	0x53227c
0000000000532260	ldrsb	w8, [sp, #0x17]
0000000000532264	tbnz	w8, #0x1f, 0x53228c
0000000000532268	ldr	q0, [sp]
000000000053226c	ldr	x8, [sp, #0x10]
0000000000532270	str	x8, [x21, #0x10]
0000000000532274	str	q0, [x21]
0000000000532278	b	0x532298
000000000053227c	mov	x1, sp
0000000000532280	mov	x0, x20
0000000000532284	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE21__push_back_slow_pathIRKS6_EEvOT_
0000000000532288	b	0x5322a0
000000000053228c	ldp	x1, x2, [sp]
0000000000532290	mov	x0, x21
0000000000532294	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
0000000000532298	add	x8, x21, #0x18
000000000053229c	str	x8, [x19, #0x78]
00000000005322a0	ldrsb	w8, [sp, #0x17]
00000000005322a4	tbz	w8, #0x1f, 0x5322b0
00000000005322a8	ldr	x0, [sp]
00000000005322ac	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005322b0	add	x22, x22, #0x18
00000000005322b4	cmp	x22, x23
00000000005322b8	b.ne	0x5321f4
00000000005322bc	ldp	x29, x30, [sp, #0x60]
00000000005322c0	ldp	x20, x19, [sp, #0x50]
00000000005322c4	ldp	x22, x21, [sp, #0x40]
00000000005322c8	ldp	x24, x23, [sp, #0x30]
00000000005322cc	ldp	x26, x25, [sp, #0x20]
00000000005322d0	add	sp, sp, #0x70
00000000005322d4	ret
00000000005322d8	mov	x20, x0
00000000005322dc	str	x21, [x19, #0x78]
00000000005322e0	b	0x5322ec
00000000005322e4	b	0x5322e8
00000000005322e8	mov	x20, x0
00000000005322ec	ldrsb	w8, [sp, #0x17]
00000000005322f0	tbz	w8, #0x1f, 0x5322fc
00000000005322f4	ldr	x0, [sp]
00000000005322f8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005322fc	mov	x0, x20
0000000000532300	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `MDLConnTab::LoadFragments(std::__1::set<int, std::__1::less<int>, std::__1::allocator<int>>&, int) const`

- **符号原名**：`__ZNK10MDLConnTab13LoadFragmentsERNSt3__13setIiNS0_4lessIiEENS0_9allocatorIiEEEEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：81 行

```asm
00000000005211a4	sub	sp, sp, #0x60
00000000005211a8	stp	x24, x23, [sp, #0x20]
00000000005211ac	stp	x22, x21, [sp, #0x30]
00000000005211b0	stp	x20, x19, [sp, #0x40]
00000000005211b4	stp	x29, x30, [sp, #0x50]
00000000005211b8	add	x29, sp, #0x50
00000000005211bc	mov	x19, x1
00000000005211c0	mov	x20, x0
00000000005211c4	str	w2, [sp, #0xc]
00000000005211c8	mov	x21, x1
00000000005211cc	ldr	x9, [x21, #0x8]!
00000000005211d0	cbz	x9, 0x521208
00000000005211d4	mov	x8, x21
00000000005211d8	ldr	w10, [x9, #0x1c]
00000000005211dc	add	x11, x9, #0x8
00000000005211e0	cmp	w10, w2
00000000005211e4	csel	x10, x11, x9, lt
00000000005211e8	csel	x8, x8, x9, lt
00000000005211ec	ldr	x9, [x10]
00000000005211f0	cbnz	x9, 0x5211d8
00000000005211f4	cmp	x8, x21
00000000005211f8	b.eq	0x521208
00000000005211fc	ldr	w8, [x8, #0x1c]
0000000000521200	cmp	w8, w2
0000000000521204	b.le	0x5212d0
0000000000521208	add	x22, sp, #0xc
000000000052120c	add	x1, sp, #0xc
0000000000521210	add	x2, sp, #0xc
0000000000521214	mov	x0, x19
0000000000521218	bl	__ZNSt3__16__treeIiNS_4lessIiEENS_9allocatorIiEEE25__emplace_unique_key_argsIiJRKiEEENS_4pairINS_15__tree_iteratorIiPNS_11__tree_nodeIiPvEElEEbEERKT_DpOT0_
000000000052121c	add	x0, x20, #0x1f8
0000000000521220	str	x22, [sp, #0x18]
0000000000521224	adrp	x2, 1155 ; 0x9a4000
0000000000521228	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000052122c	add	x1, sp, #0xc
0000000000521230	add	x3, sp, #0x18
0000000000521234	add	x4, sp, #0x10
0000000000521238	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_3setIiNS_4lessIiEENS_9allocatorIiEEEEEENS_19__map_value_compareIiS8_S4_Lb1EEENS5_IS8_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
000000000052123c	ldr	x23, [x0, #0x28]
0000000000521240	add	x22, x0, #0x30
0000000000521244	cmp	x23, x22
0000000000521248	b.eq	0x5212d0
000000000052124c	ldr	w2, [x23, #0x1c]
0000000000521250	ldr	x9, [x21]
0000000000521254	cbz	x9, 0x52128c
0000000000521258	mov	x8, x21
000000000052125c	ldr	w10, [x9, #0x1c]
0000000000521260	add	x11, x9, #0x8
0000000000521264	cmp	w10, w2
0000000000521268	csel	x10, x11, x9, lt
000000000052126c	csel	x8, x8, x9, lt
0000000000521270	ldr	x9, [x10]
0000000000521274	cbnz	x9, 0x52125c
0000000000521278	cmp	x8, x21
000000000052127c	b.eq	0x52128c
0000000000521280	ldr	w8, [x8, #0x1c]
0000000000521284	cmp	w8, w2
0000000000521288	b.le	0x521298
000000000052128c	mov	x0, x20
0000000000521290	mov	x1, x19
0000000000521294	bl	__ZNK10MDLConnTab13LoadFragmentsERNSt3__13setIiNS0_4lessIiEENS0_9allocatorIiEEEEi
0000000000521298	ldr	x9, [x23, #0x8]
000000000052129c	cbz	x9, 0x5212b0
00000000005212a0	mov	x8, x9
00000000005212a4	ldr	x9, [x9]
00000000005212a8	cbnz	x9, 0x5212a0
00000000005212ac	b	0x5212c4
00000000005212b0	ldr	x8, [x23, #0x10]
00000000005212b4	ldr	x9, [x8]
00000000005212b8	cmp	x9, x23
00000000005212bc	mov	x23, x8
00000000005212c0	b.ne	0x5212b0
00000000005212c4	mov	x23, x8
00000000005212c8	cmp	x8, x22
00000000005212cc	b.ne	0x52124c
00000000005212d0	ldp	x29, x30, [sp, #0x50]
00000000005212d4	ldp	x20, x19, [sp, #0x40]
00000000005212d8	ldp	x22, x21, [sp, #0x30]
00000000005212dc	ldp	x24, x23, [sp, #0x20]
00000000005212e0	add	sp, sp, #0x60
00000000005212e4	ret
```

### `MDLConnTab::ReadBrackets(CDXObject const*, std::__1::map<int, int, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, int>>>&, CDXObjectsRange&, bool)`

- **符号原名**：`__ZN10MDLConnTab12ReadBracketsEPK9CDXObjectRNSt3__13mapIiiNS3_4lessIiEENS3_9allocatorINS3_4pairIKiiEEEEEER15CDXObjectsRangeb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：76 行

```asm
0000000000172094	sub	sp, sp, #0x80
0000000000172098	stp	x28, x27, [sp, #0x20]
000000000017209c	stp	x26, x25, [sp, #0x30]
00000000001720a0	stp	x24, x23, [sp, #0x40]
00000000001720a4	stp	x22, x21, [sp, #0x50]
00000000001720a8	stp	x20, x19, [sp, #0x60]
00000000001720ac	stp	x29, x30, [sp, #0x70]
00000000001720b0	add	x29, sp, #0x70
00000000001720b4	mov	x19, x4
00000000001720b8	mov	x20, x3
00000000001720bc	mov	x21, x2
00000000001720c0	mov	x22, x1
00000000001720c4	mov	x23, x0
00000000001720c8	mov	x0, x1
00000000001720cc	mov	w1, #0x8017
00000000001720d0	bl	__ZNK9CDXObject16ContainedObjectsE10CDXDatumID
00000000001720d4	cmp	x0, x1
00000000001720d8	b.eq	0x172188
00000000001720dc	mov	x27, x0
00000000001720e0	mov	x24, x1
00000000001720e4	adrp	x25, 2147 ; 0x9d5000
00000000001720e8	add	x25, x25, #0x3e0
00000000001720ec	adrp	x26, 2135 ; 0x9c9000
00000000001720f0	add	x26, x26, #0x2d8
00000000001720f4	stp	xzr, xzr, [sp, #0x8]
00000000001720f8	str	xzr, [sp, #0x18]
00000000001720fc	ldr	x0, [x27, #0x28]
0000000000172100	cbz	x0, 0x17211c
0000000000172104	mov	x1, x25
0000000000172108	mov	x2, x26
000000000017210c	mov	x3, #0x0
0000000000172110	bl	0x889340 ; symbol stub for: ___dynamic_cast
0000000000172114	mov	x2, x0
0000000000172118	b	0x172120
000000000017211c	mov	x2, #0x0
0000000000172120	add	x6, sp, #0x8
0000000000172124	mov	x0, x23
0000000000172128	mov	x1, x22
000000000017212c	mov	x3, x21
0000000000172130	mov	x4, #0x0
0000000000172134	mov	x5, x20
0000000000172138	mov	x7, x19
000000000017213c	bl	__ZN10MDLConnTab11ReadBracketEPK9CDXObjectPK17CDXBracketedGroupRNSt3__13mapIiiNS6_4lessIiEENS6_9allocatorINS6_4pairIKiiEEEEEEP16MDLConnTabSGroupRK15CDXObjectsRangeRNS6_6vectorIiNSA_IiEEEEb
0000000000172140	ldr	x0, [sp, #0x8]
0000000000172144	cbz	x0, 0x172150
0000000000172148	str	x0, [sp, #0x10]
000000000017214c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000172150	ldr	x9, [x27, #0x8]
0000000000172154	cbz	x9, 0x172168
0000000000172158	mov	x8, x9
000000000017215c	ldr	x9, [x9]
0000000000172160	cbnz	x9, 0x172158
0000000000172164	b	0x17217c
0000000000172168	ldr	x8, [x27, #0x10]
000000000017216c	ldr	x9, [x8]
0000000000172170	cmp	x9, x27
0000000000172174	mov	x27, x8
0000000000172178	b.ne	0x172168
000000000017217c	mov	x27, x8
0000000000172180	cmp	x8, x24
0000000000172184	b.ne	0x1720f4
0000000000172188	ldp	x29, x30, [sp, #0x70]
000000000017218c	ldp	x20, x19, [sp, #0x60]
0000000000172190	ldp	x22, x21, [sp, #0x50]
0000000000172194	ldp	x24, x23, [sp, #0x40]
0000000000172198	ldp	x26, x25, [sp, #0x30]
000000000017219c	ldp	x28, x27, [sp, #0x20]
00000000001721a0	add	sp, sp, #0x80
00000000001721a4	ret
00000000001721a8	mov	x19, x0
00000000001721ac	ldr	x0, [sp, #0x8]
00000000001721b0	cbz	x0, 0x1721bc
00000000001721b4	str	x0, [sp, #0x10]
00000000001721b8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001721bc	mov	x0, x19
00000000001721c0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `MDLConnTab::~MDLConnTab()`

- **符号原名**：`__ZN10MDLConnTabD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：73 行

```asm
00000000000a9bc4	sub	sp, sp, #0x30
00000000000a9bc8	stp	x20, x19, [sp, #0x10]
00000000000a9bcc	stp	x29, x30, [sp, #0x20]
00000000000a9bd0	add	x29, sp, #0x20
00000000000a9bd4	mov	x19, x0
00000000000a9bd8	adrp	x8, 2339 ; 0x9cc000
00000000000a9bdc	add	x8, x8, #0x930
00000000000a9be0	add	x8, x8, #0x10
00000000000a9be4	str	x8, [x0]
00000000000a9be8	add	x0, x0, #0x210
00000000000a9bec	ldr	x1, [x19, #0x218]
00000000000a9bf0	bl	__ZNSt3__16__treeIPK19CDXChemicalPropertyNS_4lessIS3_EENS_9allocatorIS3_EEE7destroyEPNS_11__tree_nodeIS3_PvEE
00000000000a9bf4	add	x0, x19, #0x1f8
00000000000a9bf8	ldr	x1, [x19, #0x200]
00000000000a9bfc	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_3setIiNS_4lessIiEENS_9allocatorIiEEEEEENS_19__map_value_compareIiS8_S4_Lb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
00000000000a9c00	add	x8, x19, #0x1e0
00000000000a9c04	str	x8, [sp, #0x8]
00000000000a9c08	add	x0, sp, #0x8
00000000000a9c0c	bl	__ZNSt3__16vectorINS_3setIiNS_4lessIiEENS_9allocatorIiEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
00000000000a9c10	add	x0, x19, #0x1c8
00000000000a9c14	ldr	x1, [x19, #0x1d0]
00000000000a9c18	bl	__ZNSt3__16__treeINS_12__value_typeIiP11CDXFragmentEENS_19__map_value_compareIiS4_NS_4lessIiEELb1EEENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
00000000000a9c1c	add	x0, x19, #0x1b0
00000000000a9c20	ldr	x1, [x19, #0x1b8]
00000000000a9c24	bl	__ZNSt3__16__treeIPK9CDXObjectNS_4lessIS3_EENS_9allocatorIS3_EEE7destroyEPNS_11__tree_nodeIS3_PvEE
00000000000a9c28	add	x0, x19, #0x158
00000000000a9c2c	ldr	x1, [x19, #0x160]
00000000000a9c30	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000a9c34	add	x8, x19, #0x140
00000000000a9c38	str	x8, [sp, #0x8]
00000000000a9c3c	add	x0, sp, #0x8
00000000000a9c40	bl	__ZNSt3__16vectorI20MDLConnTabCollectionNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000000a9c44	add	x8, x19, #0x128
00000000000a9c48	str	x8, [sp, #0x8]
00000000000a9c4c	add	x0, sp, #0x8
00000000000a9c50	bl	__ZNSt3__16vectorI19MDLConnTab3DFeatureNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000000a9c54	add	x8, x19, #0x110
00000000000a9c58	str	x8, [sp, #0x8]
00000000000a9c5c	add	x0, sp, #0x8
00000000000a9c60	bl	__ZNSt3__16vectorI16MDLConnTabSGroupNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000000a9c64	add	x8, x19, #0xf8
00000000000a9c68	str	x8, [sp, #0x8]
00000000000a9c6c	add	x0, sp, #0x8
00000000000a9c70	bl	__ZNSt3__16vectorI21MDLConnTabRGroupLogicNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000000a9c74	add	x8, x19, #0xe0
00000000000a9c78	str	x8, [sp, #0x8]
00000000000a9c7c	add	x0, sp, #0x8
00000000000a9c80	bl	__ZNSt3__16vectorI15MDLConnTabSTextNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000000a9c84	add	x8, x19, #0xc8
00000000000a9c88	str	x8, [sp, #0x8]
00000000000a9c8c	add	x0, sp, #0x8
00000000000a9c90	bl	__ZNSt3__16vectorI21MDLConnTabGroupAbbrevNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000000a9c94	add	x8, x19, #0xb0
00000000000a9c98	str	x8, [sp, #0x8]
00000000000a9c9c	add	x0, sp, #0x8
00000000000a9ca0	bl	__ZNSt3__16vectorI14MDLConnTabBondNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000000a9ca4	add	x8, x19, #0x98
00000000000a9ca8	str	x8, [sp, #0x8]
00000000000a9cac	add	x0, sp, #0x8
00000000000a9cb0	bl	__ZNSt3__16vectorI14MDLConnTabAtomNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000000a9cb4	add	x8, x19, #0x70
00000000000a9cb8	str	x8, [sp, #0x8]
00000000000a9cbc	add	x0, sp, #0x8
00000000000a9cc0	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
00000000000a9cc4	ldr	x0, [x19, #0x50]
00000000000a9cc8	cbz	x0, 0xa9cd4
00000000000a9ccc	str	x0, [x19, #0x58]
00000000000a9cd0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000a9cd4	mov	x0, x19
00000000000a9cd8	ldp	x29, x30, [sp, #0x20]
00000000000a9cdc	ldp	x20, x19, [sp, #0x10]
00000000000a9ce0	add	sp, sp, #0x30
00000000000a9ce4	ret
```

### `MDLConnTab::ReconnectBondsBetweenSGroups(std::__1::map<int, int, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, int>>>&, std::__1::map<int, std::__1::set<int, std::__1::less<int>, std::__1::allocator<int>>, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, std::__1::set<int, std::__1::less<int>, std::__1::allocator<int>>>>>&)`

- **符号原名**：`__ZN10MDLConnTab28ReconnectBondsBetweenSGroupsERNSt3__13mapIiiNS0_4lessIiEENS0_9allocatorINS0_4pairIKiiEEEEEERNS1_IiNS0_3setIiS3_NS4_IiEEEES3_NS4_INS5_IS6_SD_EEEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：71 行

```asm
0000000000171434	sub	sp, sp, #0x60
0000000000171438	stp	x24, x23, [sp, #0x20]
000000000017143c	stp	x22, x21, [sp, #0x30]
0000000000171440	stp	x20, x19, [sp, #0x40]
0000000000171444	stp	x29, x30, [sp, #0x50]
0000000000171448	add	x29, sp, #0x50
000000000017144c	mov	x19, x2
0000000000171450	mov	x20, x1
0000000000171454	mov	x21, x0
0000000000171458	stp	xzr, xzr, [sp, #0x8]
000000000017145c	str	xzr, [sp, #0x18]
0000000000171460	ldp	x1, x2, [x0, #0x50]
0000000000171464	sub	x8, x2, x1
0000000000171468	asr	x8, x8, #3
000000000017146c	mov	x9, #-0x5555555555555556
0000000000171470	movk	x9, #0xaaab
0000000000171474	mul	x3, x8, x9
0000000000171478	add	x0, sp, #0x8
000000000017147c	bl	__ZNSt3__16vectorI13sgBondCleanupNS_9allocatorIS1_EEE16__init_with_sizeB8ue170006IPS1_S6_EEvT_T0_m
0000000000171480	ldr	x8, [x21, #0x50]
0000000000171484	str	x8, [x21, #0x58]
0000000000171488	ldp	x22, x8, [sp, #0x8]
000000000017148c	cmp	x22, x8
0000000000171490	b.eq	0x17150c
0000000000171494	mov	x23, #0xb587
0000000000171498	movk	x23, #0x586f, lsl #16
000000000017149c	movk	x23, #0x86fb, lsl #32
00000000001714a0	movk	x23, #0x6fb5, lsl #48
00000000001714a4	mov	w24, #0x1b8
00000000001714a8	ldp	x9, x10, [x21, #0x110]
00000000001714ac	sub	x10, x10, x9
00000000001714b0	asr	x10, x10, #3
00000000001714b4	mul	x11, x10, x23
00000000001714b8	ldr	w10, [x22, #0x8]
00000000001714bc	sxtw	x12, w10
00000000001714c0	subs	w10, w10, #0x1
00000000001714c4	ccmp	x11, x12, #0x0, ge
00000000001714c8	b.lo	0x1714fc
00000000001714cc	umaddl	x5, w10, w24, x9
00000000001714d0	ldr	w8, [x22, #0xc]
00000000001714d4	str	w8, [sp, #0x4]
00000000001714d8	ldr	x1, [x22]
00000000001714dc	ldr	x4, [x22, #0x10]
00000000001714e0	add	x6, sp, #0x4
00000000001714e4	mov	x0, x21
00000000001714e8	mov	x2, x20
00000000001714ec	mov	x3, x19
00000000001714f0	mov	x7, #0x0
00000000001714f4	bl	__ZN10MDLConnTab8ReadBondEPK7CDXBondRNSt3__13mapIiiNS3_4lessIiEENS3_9allocatorINS3_4pairIKiiEEEEEERNS4_IiNS3_3setIiS6_NS7_IiEEEES6_NS7_INS8_IS9_SG_EEEEEEPK7CDXNodeR16MDLConnTabSGroupPiPNSE_ISN_7CDXlessISN_ENS7_ISN_EEEE
00000000001714f8	ldr	x8, [sp, #0x10]
00000000001714fc	add	x22, x22, #0x18
0000000000171500	cmp	x22, x8
0000000000171504	b.ne	0x1714a8
0000000000171508	ldr	x22, [sp, #0x8]
000000000017150c	cbz	x22, 0x17151c
0000000000171510	str	x22, [sp, #0x10]
0000000000171514	mov	x0, x22
0000000000171518	bl	0x889280 ; symbol stub for: __ZdlPv
000000000017151c	ldp	x29, x30, [sp, #0x50]
0000000000171520	ldp	x20, x19, [sp, #0x40]
0000000000171524	ldp	x22, x21, [sp, #0x30]
0000000000171528	ldp	x24, x23, [sp, #0x20]
000000000017152c	add	sp, sp, #0x60
0000000000171530	ret
0000000000171534	mov	x19, x0
0000000000171538	ldr	x0, [sp, #0x8]
000000000017153c	cbz	x0, 0x171548
0000000000171540	str	x0, [sp, #0x10]
0000000000171544	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000171548	mov	x0, x19
000000000017154c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `MDLConnTab::operator CDXObject*() const`

- **符号原名**：`__ZNK10MDLConnTabcvP9CDXObjectEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：67 行

```asm
0000000000521bd8	sub	sp, sp, #0x40
0000000000521bdc	stp	x22, x21, [sp, #0x10]
0000000000521be0	stp	x20, x19, [sp, #0x20]
0000000000521be4	stp	x29, x30, [sp, #0x30]
0000000000521be8	add	x29, sp, #0x30
0000000000521bec	mov	x20, x0
0000000000521bf0	mov	w0, #0x2b8
0000000000521bf4	bl	0x889298 ; symbol stub for: __Znwm
0000000000521bf8	mov	x19, x0
0000000000521bfc	mov	w1, #0x0
0000000000521c00	bl	__ZN11CDXDocumentC1Ei
0000000000521c04	ldr	w8, [x19, #0x228]
0000000000521c08	orr	w8, w8, #0x2000
0000000000521c0c	str	w8, [x19, #0x228]
0000000000521c10	ldr	d0, [x20, #0x8]
0000000000521c14	fcvtzs	w8, d0, #0x10
0000000000521c18	str	w8, [x19, #0x128]
0000000000521c1c	mov	w0, #0xf8
0000000000521c20	bl	0x889298 ; symbol stub for: __Znwm
0000000000521c24	mov	x21, x0
0000000000521c28	mov	w1, #0x0
0000000000521c2c	bl	__ZN7CDXPageC1Ei
0000000000521c30	mov	x0, x19
0000000000521c34	mov	x1, x21
0000000000521c38	bl	__ZN9CDXObject8AddChildEPS_
0000000000521c3c	mov	x0, x20
0000000000521c40	mov	x1, x21
0000000000521c44	bl	__ZNK10MDLConnTab22LoadReactionComponentsER7CDXPage
0000000000521c48	str	w0, [sp, #0xc]
0000000000521c4c	mov	x0, x20
0000000000521c50	bl	__ZNK10MDLConnTab13LoadFragmentsEv
0000000000521c54	add	x8, x20, #0x1c8
0000000000521c58	ldr	x9, [x20, #0x1d8]
0000000000521c5c	cmp	x9, #0x0
0000000000521c60	csel	x6, xzr, x8, eq
0000000000521c64	add	x3, sp, #0xc
0000000000521c68	mov	x0, x20
0000000000521c6c	mov	x1, x21
0000000000521c70	mov	x2, x21
0000000000521c74	mov	x4, #0x0
0000000000521c78	mov	w5, #0x1
0000000000521c7c	mov	x7, #0x0
0000000000521c80	bl	__ZNK10MDLConnTab15GenerateCDXTreeEP9CDXObjectP7CDXPageRiPNSt3__13mapIiNS5_6vectorIiNS5_9allocatorIiEEEENS5_4lessIiEENS8_INS5_4pairIKiSA_EEEEEEbPNS6_IiP11CDXFragmentSC_NS8_INSD_ISE_SK_EEEEEEPNS7_INSD_IiiEENS8_ISP_EEEE
0000000000521c84	mov	x0, x19
0000000000521c88	bl	__ZN11CDXDocument21NormalizeTextEncodingEv
0000000000521c8c	mov	x0, x19
0000000000521c90	ldp	x29, x30, [sp, #0x30]
0000000000521c94	ldp	x20, x19, [sp, #0x20]
0000000000521c98	ldp	x22, x21, [sp, #0x10]
0000000000521c9c	add	sp, sp, #0x40
0000000000521ca0	ret
0000000000521ca4	mov	x20, x0
0000000000521ca8	mov	x0, x21
0000000000521cac	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000521cb0	b	0x521ccc
0000000000521cb4	mov	x20, x0
0000000000521cb8	mov	x0, x19
0000000000521cbc	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000521cc0	b	0x521cdc
0000000000521cc4	b	0x521cc8
0000000000521cc8	mov	x20, x0
0000000000521ccc	ldr	x8, [x19]
0000000000521cd0	ldr	x8, [x8, #0x48]
0000000000521cd4	mov	x0, x19
0000000000521cd8	blr	x8
0000000000521cdc	mov	x0, x20
0000000000521ce0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `MDLConnTab::FindSGroup(int, istreamTracker&)`

- **符号原名**：`__ZN10MDLConnTab10FindSGroupEiR14istreamTracker`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：59 行

```asm
0000000000523e08	sub	sp, sp, #0x50
0000000000523e0c	stp	x22, x21, [sp, #0x20]
0000000000523e10	stp	x20, x19, [sp, #0x30]
0000000000523e14	stp	x29, x30, [sp, #0x40]
0000000000523e18	add	x29, sp, #0x40
0000000000523e1c	mov	x8, x0
0000000000523e20	ldr	x0, [x0, #0x110]
0000000000523e24	ldr	x8, [x8, #0x118]
0000000000523e28	cmp	x0, x8
0000000000523e2c	b.eq	0x523ea0
0000000000523e30	ldr	w9, [x0]
0000000000523e34	cmp	w9, w1
0000000000523e38	b.eq	0x523ea0
0000000000523e3c	add	x0, x0, #0x1b8
0000000000523e40	cmp	x0, x8
0000000000523e44	b.ne	0x523e30
0000000000523e48	mov	x20, x2
0000000000523e4c	mov	w0, #0x30
0000000000523e50	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
0000000000523e54	mov	x19, x0
0000000000523e58	adrp	x1, 1034 ; 0x92d000
0000000000523e5c	add	x1, x1, #0xeea ; literal pool for: "Can't find specified SGroup"
0000000000523e60	add	x0, sp, #0x8
0000000000523e64	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000523e68	ldr	w2, [x20, #0x20]
0000000000523e6c	add	x3, x20, #0x8
0000000000523e70	mov	w21, #0x1
0000000000523e74	add	x1, sp, #0x8
0000000000523e78	mov	x0, x19
0000000000523e7c	bl	__ZN11ffTextErrorC2ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEiS8_
0000000000523e80	mov	w21, #0x0
0000000000523e84	adrp	x1, 1181 ; 0x9c0000
0000000000523e88	add	x1, x1, #0x148
0000000000523e8c	adrp	x2, -1034 ; 0x119000
0000000000523e90	add	x2, x2, #0xd48
0000000000523e94	mov	x0, x19
0000000000523e98	bl	0x889334 ; symbol stub for: ___cxa_throw
0000000000523e9c	brk	#0x1
0000000000523ea0	cmp	x0, x8
0000000000523ea4	b.eq	0x523e48
0000000000523ea8	ldp	x29, x30, [sp, #0x40]
0000000000523eac	ldp	x20, x19, [sp, #0x30]
0000000000523eb0	ldp	x22, x21, [sp, #0x20]
0000000000523eb4	add	sp, sp, #0x50
0000000000523eb8	ret
0000000000523ebc	mov	x20, x0
0000000000523ec0	ldrsb	w8, [sp, #0x1f]
0000000000523ec4	tbz	w8, #0x1f, 0x523ed8
0000000000523ec8	ldr	x0, [sp, #0x8]
0000000000523ecc	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000523ed0	tbnz	w21, #0x0, 0x523ee4
0000000000523ed4	b	0x523eec
0000000000523ed8	cbnz	w21, 0x523ee4
0000000000523edc	b	0x523eec
0000000000523ee0	mov	x20, x0
0000000000523ee4	mov	x0, x19
0000000000523ee8	bl	0x8892ec ; symbol stub for: ___cxa_free_exception
0000000000523eec	mov	x0, x20
0000000000523ef0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `MDLConnTab::ResolveChiralOnWrite()`

- **符号原名**：`__ZN10MDLConnTab20ResolveChiralOnWriteEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：56 行

```asm
00000000005210bc	stp	x20, x19, [sp, #-0x20]!
00000000005210c0	stp	x29, x30, [sp, #0x10]
00000000005210c4	add	x29, sp, #0x10
00000000005210c8	mov	x19, x0
00000000005210cc	ldrb	w8, [x0, #0x17c]
00000000005210d0	cbz	w8, 0x5210e4
00000000005210d4	ldrb	w8, [x19, #0x18]
00000000005210d8	cmp	w8, #0x0
00000000005210dc	cset	w0, ne
00000000005210e0	b	0x521120
00000000005210e4	ldr	x8, [x19]
00000000005210e8	ldr	x8, [x8, #0x30]
00000000005210ec	mov	x0, x19
00000000005210f0	blr	x8
00000000005210f4	cmp	w0, #0x3
00000000005210f8	b.ne	0x521108
00000000005210fc	ldr	x8, [x19, #0x180]
0000000000521100	cmp	x8, #0x0
0000000000521104	b	0x521118
0000000000521108	ldrb	w8, [x19, #0x17d]
000000000052110c	cbz	w8, 0x52112c
0000000000521110	ldr	w8, [x19, #0x1c]
0000000000521114	cmp	w8, #0x1
0000000000521118	cset	w0, ne
000000000052111c	strb	w0, [x19, #0x18]
0000000000521120	ldp	x29, x30, [sp, #0x10]
0000000000521124	ldp	x20, x19, [sp], #0x20
0000000000521128	ret
000000000052112c	ldrb	w8, [x19, #0x18]
0000000000521130	cbz	w8, 0x52113c
0000000000521134	mov	w0, #0x1
0000000000521138	b	0x521120
000000000052113c	ldr	x8, [x19, #0x188]
0000000000521140	cbnz	x8, 0x521194
0000000000521144	ldr	x8, [x19, #0x190]
0000000000521148	cbnz	x8, 0x521194
000000000052114c	ldp	x8, x9, [x19, #0x198]
0000000000521150	cmn	x8, x9
0000000000521154	b.ne	0x521194
0000000000521158	ldr	x8, [x19, #0x180]
000000000052115c	cbnz	x8, 0x521134
0000000000521160	ldr	x8, [x19, #0x90]
0000000000521164	cbz	x8, 0x521194
0000000000521168	ldr	x9, [x19, #0xb0]
000000000052116c	add	x9, x9, #0x10
0000000000521170	ldr	w10, [x9]
0000000000521174	cmp	w10, #0x1
0000000000521178	ccmp	w10, #0x6, #0x4, ne
000000000052117c	b.eq	0x521134
0000000000521180	mov	w0, #0x0
0000000000521184	add	x9, x9, #0x50
0000000000521188	subs	x8, x8, #0x1
000000000052118c	b.ne	0x521170
0000000000521190	b	0x521120
0000000000521194	mov	w0, #0x0
0000000000521198	b	0x521120
```

