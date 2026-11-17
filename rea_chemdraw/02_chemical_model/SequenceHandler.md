# 类反汇编规范：`SequenceHandler`

- **所属子系统**：`02_chemical_model`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：73

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `SequenceHandler::RNADefaultsData::~RNADefaultsData()` | 16 | Medium |
| `SequenceHandler::~SequenceHandler()` | 29 | Medium |
| `SequenceHandler::SequenceHandler(DocumentBase&)` | 75 | Complex |
| `SequenceHandler::SequenceHandler(DocumentBase&)` | 1 | Trivial/Inline |
| `SequenceHandler::SetCurrentSelectedMonomerAsActiveResidue()` | 25 | Medium |
| `SequenceHandler::SetActiveSequenceResidue(CDAtom*)` | 48 | Complex |
| `SequenceHandler::AdjustActiveResidue()` | 65 | Complex |
| `SequenceHandler::InvalidateActiveSequenceAtoms()` | 58 | Complex |
| `SequenceHandler::GetBiopolymerEditMode() const` | 2 | Trivial/Inline |
| `SequenceHandler::SetBiopolymerEditMode(SequenceHandler::BiopolymerEditMode)` | 73 | Complex |
| `SequenceHandler::SetActiveAtoms(std::__1::set<CDAtom*, std::__1::less<CDAtom*>, std::__1::allocator<CDAtom*>> const&)` | 263 | Complex |
| `SequenceHandler::GetActiveSequenceResidue() const` | 8 | Medium |
| `SequenceHandler::EndBiopolymerEditing(CDAtom*)` | 58 | Complex |
| `SequenceHandler::GetBounds() const` | 58 | Complex |
| `SequenceHandler::SetSequenceStartPosition(cs::PointTemplate3D<double> const&)` | 22 | Medium |
| `SequenceHandler::OnDeleteKey()` | 149 | Complex |
| `SequenceHandler::FindAtomToBeActiveAfterDeletingMultipleAtoms() const` | 261 | Complex |
| `SequenceHandler::DeleteSequenceAtom(CDAtom*)` | 668 | Complex |
| `SequenceHandler::ProcessSpecialKeys(char)` | 85 | Complex |
| `SequenceHandler::WrapSequence()` | 180 | Complex |
| `SequenceHandler::IsInReplaceMode() const` | 4 | Trivial/Inline |
| `SequenceHandler::ProcessSlashKey()` | 127 | Complex |
| `SequenceHandler::ToggleExpansion(CDAtom&)` | 504 | Complex |
| `SequenceHandler::SetActiveBond(CDBond*)` | 145 | Complex |
| `SequenceHandler::DoHotKey(char)` | 18 | Medium |
| `SequenceHandler::MoveToNextResidue()` | 22 | Medium |
| `SequenceHandler::MoveToNextResidueToReplace()` | 25 | Medium |
| `SequenceHandler::Navigate(SequenceHandler::NavigationDirection)` | 1 | Trivial/Inline |
| `SequenceHandler::ToolChanged(ToolID)` | 7 | Medium |
| `SequenceHandler::SubscribeToActiveAtomsChangedBroadcaster(std::__1::function<void ()> const&)` | 2 | Trivial/Inline |
| `SequenceHandler::SubscribeToBiopolymerEditModeChangedBroadcaster(std::__1::function<void ()> const&)` | 2 | Trivial/Inline |
| `SequenceHandler::GetSequenceInsertLocation() const` | 54 | Complex |
| `SequenceHandler::GetActiveSequenceFragment() const` | 9 | Medium |
| `SequenceHandler::CleanUpActiveSequenceFragments(bool)` | 77 | Complex |
| `SequenceHandler::RemoveActiveAtom(CDAtom&)` | 30 | Medium |
| `SequenceHandler::IsActiveAtom(CDAtom const&) const` | 19 | Medium |
| `SequenceHandler::SetActiveMonomerNamespace(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 2 | Trivial/Inline |
| `SequenceHandler::GetActiveMonomerNamespace() const` | 11 | Medium |
| `SequenceHandler::GetActiveBond() const` | 28 | Medium |
| `SequenceHandler::SetRNADefaultsData(SequenceHandler::RNAFilterType, SequenceHandler::RNADefaultsData const&)` | 27 | Medium |
| `SequenceHandler::GetRNADefaultsData(SequenceHandler::RNAFilterType)` | 58 | Complex |
| `SequenceHandler::GetActiveBondAttachmentIndex() const` | 37 | Complex |
| `SequenceHandler::GetActiveSequenceFragments() const` | 94 | Complex |
| `SequenceHandler::CreateResidueWithMonomer(cceMonomer const&, cs::PointTemplate3D<double> const&, CDGroupLikeThing*) const` | 58 | Complex |
| `SequenceHandler::ProcessHELMResidueRNA(SequenceHandler::RNAFilterType, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 206 | Complex |
| `SequenceHandler::ProcessHELMResidueInternal(ccePolymerType, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 537 | Complex |
| `SequenceHandler::ProcessHELMResidue(ccePolymerType, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 64 | Complex |
| `SequenceHandler::InsertHELMMonomer(cceMonomer const&, int, int)` | 734 | Complex |
| `SequenceHandler::ReplaceHELMMonomer(cceMonomer const&)` | 421 | Complex |
| `SequenceHandler::AlignUnlinkedBranches(CDAtom&, cceMonomer const&) const` | 278 | Complex |
| `SequenceHandler::IncompatibleAttachmentPointsException::IncompatibleAttachmentPointsException()` | 11 | Medium |
| `SequenceHandler::IncompatibleAttachmentPointsException::~IncompatibleAttachmentPointsException()` | 1 | Trivial/Inline |
| `SequenceHandler::ReplaceMonomerForAtom(CDAtom&, cceMonomer const&) const` | 636 | Complex |
| `SequenceHandler::AttachTerminusToResidue(CDAtom&, cceMonomerTemplateAttachment const&) const` | 319 | Complex |
| `SequenceHandler::AddMonomerMetadataTagsToResidue(CDAtom&, cceMonomer const&, std::__1::map<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, cceMonomerTemplateAttachment, cceRGroupNumStringLess, std::__1::allocator<std::__1::pair<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const, cceMonomerTemplateAttachment>>> const&) const` | 148 | Complex |
| `SequenceHandler::AttachUnlinkedTerminiToResidue(CDAtom&, std::__1::vector<cceMonomerTemplateAttachment, std::__1::allocator<cceMonomerTemplateAttachment>> const&) const` | 37 | Complex |
| `SequenceHandler::CorrectCappingGroupName(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&)` | 36 | Complex |
| `SequenceHandler::ConnectResidues(CDAtom*, CDAtom*, int, int)` | 63 | Complex |
| `SequenceHandler::GetSingleAndTripleLetterMaps(std::__1::map<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::less<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>, std::__1::allocator<std::__1::pair<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>>>&, std::__1::map<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::less<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>, std::__1::allocator<std::__1::pair<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>>>&)` | 186 | Complex |
| `SequenceHandler::IsAminoAcidNameChangeable(CDAtom*)` | 164 | Complex |
| `SequenceHandler::SwitchAminoAcidType(CDFragment*, CDObjectSet<CDAtom> const&)` | 524 | Complex |
| `SequenceHandler::FindResidueEndAtoms(CDChemicalProperty*)` | 172 | Complex |
| `SequenceHandler::GetCursor() const` | 6 | Medium |
| `SequenceHandler::IsMonomerCompatibleForReplacement(CDAtom const&, cceMonomerTemplate const&)` | 90 | Complex |
| `SequenceHandler::IsHELMTool() const` | 7 | Medium |
| `SequenceHandler::SelectResidue(CDAtom&)` | 40 | Complex |
| `SequenceHandler::SelectResidues(std::__1::set<CDAtom*, std::__1::less<CDAtom*>, std::__1::allocator<CDAtom*>> const&)` | 26 | Medium |
| `SequenceHandler::SelectResidueConnectingBond(CDBond&)` | 1 | Trivial/Inline |
| `SequenceHandler::IsReturnKey(char)` | 4 | Trivial/Inline |
| `SequenceHandler::IncompatibleAttachmentPointsException::IncompatibleAttachmentPointsException()` | 11 | Medium |
| `SequenceHandler::~SequenceHandler()` | 1 | Trivial/Inline |
| `SequenceHandler::~SequenceHandler()` | 5 | Medium |
| `SequenceHandler::IncompatibleAttachmentPointsException::~IncompatibleAttachmentPointsException()` | 5 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `SequenceHandler::InsertHELMMonomer(cceMonomer const&, int, int)`

- **符号原名**：`__ZN15SequenceHandler17InsertHELMMonomerERK10cceMonomerii`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：734 行

```asm
000000000045868c	sub	sp, sp, #0x170
0000000000458690	stp	d9, d8, [sp, #0x100]
0000000000458694	stp	x28, x27, [sp, #0x110]
0000000000458698	stp	x26, x25, [sp, #0x120]
000000000045869c	stp	x24, x23, [sp, #0x130]
00000000004586a0	stp	x22, x21, [sp, #0x140]
00000000004586a4	stp	x20, x19, [sp, #0x150]
00000000004586a8	stp	x29, x30, [sp, #0x160]
00000000004586ac	add	x29, sp, #0x160
00000000004586b0	mov	x25, x3
00000000004586b4	mov	x26, x2
00000000004586b8	mov	x22, x1
00000000004586bc	mov	x21, x0
00000000004586c0	adrp	x8, 546 ; 0x67a000
00000000004586c4	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
00000000004586c8	ldr	x8, [x8]
00000000004586cc	stur	x8, [x29, #-0x68]
00000000004586d0	bl	__Z14GetCurrentToolv
00000000004586d4	mov	x19, x0
00000000004586d8	stur	w0, [x29, #-0xa8]
00000000004586dc	bl	__Z21GetCurrentToolSubTypev
00000000004586e0	mov	x20, x0
00000000004586e4	sturh	w0, [x29, #-0xa4]
00000000004586e8	mov	w0, #0x3
00000000004586ec	mov	w1, #0x1
00000000004586f0	bl	__Z24SetCurrentToolAndSubType6ToolIDs
00000000004586f4	ldr	x0, [x21, #0x8]
00000000004586f8	mov	w1, #0x805
00000000004586fc	bl	__ZNK12DocumentBase14GetDrawSettingE10CDXDatumID
0000000000458700	bl	__ZNK9CDVariant8AsDoubleEv
0000000000458704	fmov	d8, d0
0000000000458708	ldr	x8, [x21, #0x20]
000000000045870c	cmp	x8, #0x1
0000000000458710	b.ne	0x458720
0000000000458714	ldr	x8, [x21, #0x10]
0000000000458718	ldr	x23, [x8, #0x20]
000000000045871c	b	0x458724
0000000000458720	mov	x23, #0x0
0000000000458724	sub	x27, x29, #0xa0
0000000000458728	ldrsb	w8, [x21, #0x6f]
000000000045872c	tbnz	w8, #0x1f, 0x458748
0000000000458730	add	x8, x21, #0x58
0000000000458734	ldr	q0, [x8]
0000000000458738	str	q0, [x27]
000000000045873c	ldr	x8, [x8, #0x10]
0000000000458740	stur	x8, [x29, #-0x90]
0000000000458744	b	0x458754
0000000000458748	ldp	x1, x2, [x21, #0x58]
000000000045874c	sub	x0, x29, #0xa0
0000000000458750	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
0000000000458754	add	x8, sp, #0xa0
0000000000458758	sub	x1, x29, #0xa0
000000000045875c	mov	x0, x22
0000000000458760	bl	__ZN12_GLOBAL__N_130GetAttachmentPointsFromMonomerERK10cceMonomerRKNSt3__112basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEE
0000000000458764	ldursb	w8, [x29, #-0x89]
0000000000458768	tbnz	w8, #0x1f, 0x458774
000000000045876c	cbnz	x23, 0x458780
0000000000458770	b	0x458788
0000000000458774	ldur	x0, [x29, #-0xa0]
0000000000458778	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000045877c	cbz	x23, 0x458788
0000000000458780	mov	x0, x23
0000000000458784	bl	__ZN6CDAtom27SortBondsByAttachmentNumberEv
0000000000458788	ldrb	w8, [x21, #0x50]
000000000045878c	cbz	w8, 0x45879c
0000000000458790	ldur	q0, [x21, #0x38]
0000000000458794	ldr	d1, [x21, #0x48]
0000000000458798	b	0x4587a4
000000000045879c	movi.2d	v0, #0000000000000000
00000000004587a0	movi	d1, #0000000000000000
00000000004587a4	str	q0, [sp, #0x80]
00000000004587a8	str	d1, [sp, #0x90]
00000000004587ac	cbz	x23, 0x4588c0
00000000004587b0	mov	x0, x23
00000000004587b4	bl	__ZNK6CDAtom10IsTerminusEv
00000000004587b8	adrp	x8, 307 ; 0x58b000
00000000004587bc	ldr	d0, [x8, #0x568]
00000000004587c0	fmul	d9, d8, d0
00000000004587c4	cbz	w0, 0x4587d4
00000000004587c8	mov	x0, x23
00000000004587cc	bl	__ZNK6CDAtom13IsHELMMonomerEv
00000000004587d0	tbz	w0, #0x0, 0x4588e0
00000000004587d4	stp	xzr, xzr, [sp, #0x70]
00000000004587d8	add	w1, w26, #0x1
00000000004587dc	add	x2, sp, #0x78
00000000004587e0	add	x3, sp, #0x70
00000000004587e4	mov	x0, x23
00000000004587e8	bl	__ZN14SequenceHelper23CheckResidueAttachPointEP6CDAtomiPP6CDBondPS1_
00000000004587ec	mov	x24, x0
00000000004587f0	add	w0, w25, #0x1
00000000004587f4	add	x8, sp, #0x58
00000000004587f8	bl	0x5758f0 ; symbol stub for: __ZNSt3__19to_stringEi
00000000004587fc	adrp	x2, 445 ; 0x615000
0000000000458800	add	x2, x2, #0xaac ; literal pool for: "R"
0000000000458804	add	x0, sp, #0x58
0000000000458808	mov	x1, #0x0
000000000045880c	bl	0x5754dc ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6insertEmPKc
0000000000458810	ldr	q0, [x0]
0000000000458814	ldr	x8, [x0, #0x10]
0000000000458818	stur	x8, [x29, #-0x90]
000000000045881c	str	q0, [x27]
0000000000458820	stp	xzr, xzr, [x0, #0x8]
0000000000458824	str	xzr, [x0]
0000000000458828	ldrsb	w8, [sp, #0x6f]
000000000045882c	tbz	w8, #0x1f, 0x458838
0000000000458830	ldr	x0, [sp, #0x58]
0000000000458834	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000458838	add	x27, sp, #0xa0
000000000045883c	add	x0, sp, #0xa0
0000000000458840	sub	x1, x29, #0xa0
0000000000458844	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE28cceMonomerTemplateAttachmentEENS_19__map_value_compareIS7_S9_22cceRGroupNumStringLessLb1EEENS5_IS9_EEE4findIS7_EENS_15__tree_iteratorIS9_PNS_11__tree_nodeIS9_PvEElEERKT_
0000000000458848	add	x8, x27, #0x8
000000000045884c	cmp	x8, x0
0000000000458850	cset	w27, ne
0000000000458854	ldr	x0, [sp, #0x70]
0000000000458858	cbz	x0, 0x458a80
000000000045885c	bl	__ZNK6CDAtom13IsHELMMonomerEv
0000000000458860	cbz	w0, 0x458a80
0000000000458864	adrp	x1, 475 ; 0x633000
0000000000458868	add	x1, x1, #0xf10 ; literal pool for: "R1"
000000000045886c	add	x0, sp, #0x58
0000000000458870	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000458874	add	x0, sp, #0xa0
0000000000458878	add	x1, sp, #0x58
000000000045887c	bl	__ZNKSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE28cceMonomerTemplateAttachmentEENS_19__map_value_compareIS7_S9_22cceRGroupNumStringLessLb1EEENS5_IS9_EEE14__count_uniqueIS7_EEmRKT_
0000000000458880	cmp	x0, #0x1
0000000000458884	b.ne	0x458a6c
0000000000458888	adrp	x1, 475 ; 0x633000
000000000045888c	add	x1, x1, #0xf13 ; literal pool for: "R2"
0000000000458890	sub	x0, x29, #0x80
0000000000458894	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000458898	add	x0, sp, #0xa0
000000000045889c	sub	x1, x29, #0x80
00000000004588a0	bl	__ZNKSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE28cceMonomerTemplateAttachmentEENS_19__map_value_compareIS7_S9_22cceRGroupNumStringLessLb1EEENS5_IS9_EEE14__count_uniqueIS7_EEmRKT_
00000000004588a4	cmp	x0, #0x1
00000000004588a8	cset	w27, eq
00000000004588ac	ldursb	w8, [x29, #-0x69]
00000000004588b0	tbz	w8, #0x1f, 0x458a70
00000000004588b4	ldur	x0, [x29, #-0x80]
00000000004588b8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004588bc	b	0x458a70
00000000004588c0	add	x2, sp, #0x80
00000000004588c4	mov	x0, x21
00000000004588c8	mov	x1, x22
00000000004588cc	mov	x3, #0x0
00000000004588d0	bl	__ZNK15SequenceHandler24CreateResidueWithMonomerERK10cceMonomerRKN2cs15PointTemplate3DIdEEP16CDGroupLikeThing
00000000004588d4	mov	x24, x0
00000000004588d8	mov	x23, #0x0
00000000004588dc	b	0x458b40
00000000004588e0	ldr	x8, [sp, #0xb0]
00000000004588e4	cmp	x8, #0x1
00000000004588e8	b.ne	0x4589cc
00000000004588ec	adrp	x1, 475 ; 0x633000
00000000004588f0	add	x1, x1, #0xf10 ; literal pool for: "R1"
00000000004588f4	sub	x0, x29, #0xa0
00000000004588f8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000004588fc	add	x26, sp, #0xa0
0000000000458900	add	x0, sp, #0xa0
0000000000458904	sub	x1, x29, #0xa0
0000000000458908	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE28cceMonomerTemplateAttachmentEENS_19__map_value_compareIS7_S9_22cceRGroupNumStringLessLb1EEENS5_IS9_EEE4findIS7_EENS_15__tree_iteratorIS9_PNS_11__tree_nodeIS9_PvEElEERKT_
000000000045890c	mov	x24, x0
0000000000458910	add	x26, x26, #0x8
0000000000458914	ldursb	w8, [x29, #-0x89]
0000000000458918	tbz	w8, #0x1f, 0x458924
000000000045891c	ldur	x0, [x29, #-0xa0]
0000000000458920	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000458924	cmp	x26, x24
0000000000458928	b.ne	0x458fc8
000000000045892c	adrp	x1, 475 ; 0x633000
0000000000458930	add	x1, x1, #0xf13 ; literal pool for: "R2"
0000000000458934	sub	x0, x29, #0xa0
0000000000458938	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000045893c	add	x0, sp, #0xa0
0000000000458940	sub	x1, x29, #0xa0
0000000000458944	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE28cceMonomerTemplateAttachmentEENS_19__map_value_compareIS7_S9_22cceRGroupNumStringLessLb1EEENS5_IS9_EEE4findIS7_EENS_15__tree_iteratorIS9_PNS_11__tree_nodeIS9_PvEElEERKT_
0000000000458948	mov	x24, x0
000000000045894c	ldursb	w8, [x29, #-0x89]
0000000000458950	tbz	w8, #0x1f, 0x45895c
0000000000458954	ldur	x0, [x29, #-0xa0]
0000000000458958	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000045895c	cmp	x26, x24
0000000000458960	b.eq	0x458f14
0000000000458964	add	x2, sp, #0x80
0000000000458968	mov	x0, x21
000000000045896c	mov	x1, x22
0000000000458970	mov	x3, #0x0
0000000000458974	bl	__ZNK15SequenceHandler24CreateResidueWithMonomerERK10cceMonomerRKN2cs15PointTemplate3DIdEEP16CDGroupLikeThing
0000000000458978	mov	x24, x0
000000000045897c	mov	x0, x23
0000000000458980	bl	__ZNK6CDAtom16GetChemicalBondsEv
0000000000458984	ldr	x8, [x0]
0000000000458988	ldr	x26, [x8]
000000000045898c	mov	x0, x26
0000000000458990	mov	x1, x23
0000000000458994	mov	x2, x24
0000000000458998	mov	x3, #0x0
000000000045899c	bl	__ZN6CDBond18TransferConnectionEP6CDAtomS1_PS_
00000000004589a0	mov	x0, x26
00000000004589a4	bl	__ZNK6CDBond8ModifiedEv
00000000004589a8	ldr	x0, [x26, #0xf8]
00000000004589ac	mov	x1, x24
00000000004589b0	bl	__ZN6CDAtom11MergeGroupsEPS_
00000000004589b4	ldr	x8, [x23]
00000000004589b8	ldr	x8, [x8, #0x270]
00000000004589bc	mov	x0, x23
00000000004589c0	blr	x8
00000000004589c4	mov	x23, x24
00000000004589c8	b	0x458b40
00000000004589cc	add	x2, sp, #0x80
00000000004589d0	mov	x0, x21
00000000004589d4	mov	x1, x22
00000000004589d8	mov	x3, #0x0
00000000004589dc	bl	__ZNK15SequenceHandler24CreateResidueWithMonomerERK10cceMonomerRKN2cs15PointTemplate3DIdEEP16CDGroupLikeThing
00000000004589e0	mov	x24, x0
00000000004589e4	adrp	x1, 475 ; 0x633000
00000000004589e8	add	x1, x1, #0xf10 ; literal pool for: "R1"
00000000004589ec	sub	x0, x29, #0xa0
00000000004589f0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000004589f4	add	x0, sp, #0xa0
00000000004589f8	sub	x1, x29, #0xa0
00000000004589fc	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE28cceMonomerTemplateAttachmentEENS_19__map_value_compareIS7_S9_22cceRGroupNumStringLessLb1EEENS5_IS9_EEE4findIS7_EENS_15__tree_iteratorIS9_PNS_11__tree_nodeIS9_PvEElEERKT_
0000000000458a00	mov	x26, x0
0000000000458a04	ldursb	w8, [x29, #-0x89]
0000000000458a08	tbz	w8, #0x1f, 0x458a14
0000000000458a0c	ldur	x0, [x29, #-0xa0]
0000000000458a10	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000458a14	add	x8, sp, #0xa0
0000000000458a18	add	x8, x8, #0x8
0000000000458a1c	cmp	x8, x26
0000000000458a20	b.eq	0x458a34
0000000000458a24	add	x2, x26, #0x38
0000000000458a28	mov	x0, x21
0000000000458a2c	mov	x1, x24
0000000000458a30	bl	__ZNK15SequenceHandler23AttachTerminusToResidueER6CDAtomRK28cceMonomerTemplateAttachment
0000000000458a34	mov	x0, x23
0000000000458a38	bl	__ZNK6CDAtom16GetChemicalBondsEv
0000000000458a3c	ldr	x8, [x0]
0000000000458a40	ldr	x0, [x8]
0000000000458a44	mov	x1, x24
0000000000458a48	fmov	d0, d9
0000000000458a4c	mov	w2, #0x1
0000000000458a50	bl	__Z14InsertIntoBondP6CDBondP6CDAtomdb
0000000000458a54	ldr	x8, [x23]
0000000000458a58	ldr	x8, [x8, #0x270]
0000000000458a5c	mov	x0, x23
0000000000458a60	blr	x8
0000000000458a64	mov	x23, x24
0000000000458a68	b	0x458b40
0000000000458a6c	mov	w27, #0x0
0000000000458a70	ldrsb	w8, [sp, #0x6f]
; ... (truncated 484 instructions)
```

### `SequenceHandler::DeleteSequenceAtom(CDAtom*)`

- **符号原名**：`__ZN15SequenceHandler18DeleteSequenceAtomEP6CDAtom`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：668 行

```asm
0000000000454fe8	stp	x28, x27, [sp, #-0x60]!
0000000000454fec	stp	x26, x25, [sp, #0x10]
0000000000454ff0	stp	x24, x23, [sp, #0x20]
0000000000454ff4	stp	x22, x21, [sp, #0x30]
0000000000454ff8	stp	x20, x19, [sp, #0x40]
0000000000454ffc	stp	x29, x30, [sp, #0x50]
0000000000455000	add	x29, sp, #0x50
0000000000455004	sub	sp, sp, #0x2e0
0000000000455008	cbz	x1, 0x4558e4
000000000045500c	mov	x19, x1
0000000000455010	mov	x0, x1
0000000000455014	bl	__ZNK6CDAtom9IsResidueEv
0000000000455018	cbz	w0, 0x4558e4
000000000045501c	add	x8, sp, #0x20
0000000000455020	stp	xzr, xzr, [sp, #0x28]
0000000000455024	add	x8, x8, #0x8
0000000000455028	str	x8, [sp, #0x20]
000000000045502c	mov	x0, x19
0000000000455030	bl	__ZNK8CDObject11GetFragmentEv
0000000000455034	mov	x26, x0
0000000000455038	cbz	x0, 0x45505c
000000000045503c	add	x8, x26, #0x98
0000000000455040	add	x9, sp, #0x20
0000000000455044	cmp	x9, x8
0000000000455048	b.eq	0x45505c
000000000045504c	ldr	x1, [x26, #0x98]
0000000000455050	add	x2, x26, #0xa0
0000000000455054	add	x0, sp, #0x20
0000000000455058	bl	__ZNSt3__16__treeINS_12__value_typeI10CDXDatumID9CDVariantEENS_19__map_value_compareIS2_S4_NS_4lessIS2_EELb1EEENS_9allocatorIS4_EEE14__assign_multiINS_21__tree_const_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEEEvT_SJ_
000000000045505c	add	x8, sp, #0x8
0000000000455060	stp	xzr, xzr, [sp, #0x10]
0000000000455064	add	x8, x8, #0x8
0000000000455068	str	x8, [sp, #0x8]
000000000045506c	add	x1, sp, #0x8
0000000000455070	mov	x0, x19
0000000000455074	mov	x2, #0x0
0000000000455078	mov	x3, #0x0
000000000045507c	mov	w4, #0x0
0000000000455080	bl	__ZNK6CDAtom23GetAtomsInSameStructureEP11CDObjectSetIS_ES2_PS0_I6CDBondEb
0000000000455084	add	x0, sp, #0x8
0000000000455088	mov	x1, x19
000000000045508c	bl	__ZN5CDSetI6CDAtom16CDInstanceIDLessIS0_EE6removeEPS0_
0000000000455090	mov	x0, x19
0000000000455094	bl	__ZNK6CDAtom16GetChemicalBondsEv
0000000000455098	ldp	x9, x8, [x0]
000000000045509c	sub	x8, x8, x9
00000000004550a0	cmp	x8, #0x9
00000000004550a4	b.lo	0x4552cc
00000000004550a8	mov	x0, x19
00000000004550ac	bl	__ZNK6CDAtom13IsHELMMonomerEv
00000000004550b0	mov	x21, x0
00000000004550b4	str	x26, [sp]
00000000004550b8	stp	xzr, xzr, [sp, #0x68]
00000000004550bc	str	xzr, [sp, #0x78]
00000000004550c0	stp	xzr, xzr, [x29, #-0x70]
00000000004550c4	stur	xzr, [x29, #-0x60]
00000000004550c8	add	x8, sp, #0x48
00000000004550cc	add	x25, x8, #0x8
00000000004550d0	stp	xzr, xzr, [sp, #0x50]
00000000004550d4	str	x25, [sp, #0x48]
00000000004550d8	mov	x0, x19
00000000004550dc	bl	__ZNK6CDAtom16GetChemicalBondsEv
00000000004550e0	ldr	x26, [x0]
00000000004550e4	sub	x8, x29, #0x70
00000000004550e8	add	x22, x8, #0x10
00000000004550ec	add	x8, sp, #0x68
00000000004550f0	add	x23, x8, #0x10
00000000004550f4	mov	x27, #0x7ffffffffffffff8
00000000004550f8	mov	x28, #0x1fffffffffffffff
00000000004550fc	mov	x0, x19
0000000000455100	bl	__ZNK6CDAtom16GetChemicalBondsEv
0000000000455104	ldr	x8, [x0, #0x8]
0000000000455108	cmp	x26, x8
000000000045510c	b.eq	0x4553ac
0000000000455110	ldr	x8, [x26]
0000000000455114	ldp	x9, x8, [x8, #0xf0]
0000000000455118	cmp	x8, x19
000000000045511c	csel	x10, x9, xzr, eq
0000000000455120	cmp	x9, x19
0000000000455124	csel	x24, x8, x10, eq
0000000000455128	mov	x0, x24
000000000045512c	bl	__ZNK6CDAtom10IsTerminusEv
0000000000455130	cbz	w0, 0x45514c
0000000000455134	ldp	x8, x9, [sp, #0x70]
0000000000455138	cmp	x8, x9
000000000045513c	b.eq	0x4551a4
0000000000455140	str	x24, [x8], #0x8
0000000000455144	str	x8, [sp, #0x70]
0000000000455148	b	0x455244
000000000045514c	ldr	x1, [x26]
0000000000455150	mov	x0, x19
0000000000455154	mov	x2, #0x0
0000000000455158	bl	__ZNK6CDAtom41GetInternalAttachmentPointForExternalBondEPK6CDBondPm
000000000045515c	cmp	x0, #0x0
0000000000455160	cset	w8, ne
0000000000455164	and	w8, w21, w8
0000000000455168	cmp	w8, #0x1
000000000045516c	b.ne	0x455244
0000000000455170	ldr	w8, [x0, #0x13c]
0000000000455174	cmp	w8, #0x3
0000000000455178	b.lt	0x455244
000000000045517c	ldr	x0, [x26]
0000000000455180	bl	__ZNK6CDBond15GetConnectivityEv
0000000000455184	cmp	w0, #0x1
0000000000455188	b.ne	0x45522c
000000000045518c	ldp	x8, x9, [x29, #-0x68]
0000000000455190	cmp	x8, x9
0000000000455194	b.eq	0x45524c
0000000000455198	str	x24, [x8], #0x8
000000000045519c	stur	x8, [x29, #-0x68]
00000000004551a0	b	0x455244
00000000004551a4	ldr	x9, [sp, #0x68]
00000000004551a8	sub	x8, x8, x9
00000000004551ac	asr	x20, x8, #3
00000000004551b0	add	x9, x20, #0x1
00000000004551b4	lsr	x10, x9, #61
00000000004551b8	cbnz	x10, 0x455908
00000000004551bc	asr	x10, x8, #2
00000000004551c0	cmp	x10, x9
00000000004551c4	csel	x9, x10, x9, hi
00000000004551c8	cmp	x8, x27
00000000004551cc	csel	x1, x9, x28, lo
00000000004551d0	cbz	x1, 0x4551e0
00000000004551d4	mov	x0, x23
00000000004551d8	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP6CDAtomEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
00000000004551dc	b	0x4551e4
00000000004551e0	mov	x0, #0x0
00000000004551e4	add	x9, x0, x20, lsl #3
00000000004551e8	mov	x10, x9
00000000004551ec	str	x24, [x10], #0x8
00000000004551f0	ldp	x11, x8, [sp, #0x68]
00000000004551f4	cmp	x8, x11
00000000004551f8	b.eq	0x455210
00000000004551fc	ldr	x12, [x8, #-0x8]!
0000000000455200	str	x12, [x9, #-0x8]!
0000000000455204	cmp	x8, x11
0000000000455208	b.ne	0x4551fc
000000000045520c	ldr	x8, [sp, #0x68]
0000000000455210	add	x11, x0, x1, lsl #3
0000000000455214	stp	x9, x10, [sp, #0x68]
0000000000455218	str	x11, [sp, #0x78]
000000000045521c	cbz	x8, 0x455244
0000000000455220	mov	x0, x8
0000000000455224	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000455228	b	0x455244
000000000045522c	ldr	x8, [x26]
0000000000455230	str	x8, [sp, #0x60]
0000000000455234	add	x0, sp, #0x48
0000000000455238	add	x1, sp, #0x60
000000000045523c	add	x2, sp, #0x60
0000000000455240	bl	__ZNSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
0000000000455244	add	x26, x26, #0x8
0000000000455248	b	0x4550fc
000000000045524c	ldur	x9, [x29, #-0x70]
0000000000455250	sub	x8, x8, x9
0000000000455254	asr	x20, x8, #3
0000000000455258	add	x9, x20, #0x1
000000000045525c	lsr	x10, x9, #61
0000000000455260	cbnz	x10, 0x455920
0000000000455264	asr	x10, x8, #2
0000000000455268	cmp	x10, x9
000000000045526c	csel	x9, x10, x9, hi
0000000000455270	cmp	x8, x27
0000000000455274	csel	x1, x9, x28, lo
0000000000455278	cbz	x1, 0x455288
000000000045527c	mov	x0, x22
0000000000455280	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP6CDAtomEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
0000000000455284	b	0x45528c
0000000000455288	mov	x0, #0x0
000000000045528c	add	x9, x0, x20, lsl #3
0000000000455290	mov	x10, x9
0000000000455294	str	x24, [x10], #0x8
0000000000455298	ldp	x11, x8, [x29, #-0x70]
000000000045529c	cmp	x8, x11
00000000004552a0	b.eq	0x4552b8
00000000004552a4	ldr	x12, [x8, #-0x8]!
00000000004552a8	str	x12, [x9, #-0x8]!
00000000004552ac	cmp	x8, x11
00000000004552b0	b.ne	0x4552a4
00000000004552b4	ldur	x8, [x29, #-0x70]
00000000004552b8	add	x11, x0, x1, lsl #3
00000000004552bc	stp	x9, x10, [x29, #-0x70]
00000000004552c0	stur	x11, [x29, #-0x60]
00000000004552c4	cbnz	x8, 0x455220
00000000004552c8	b	0x455244
00000000004552cc	mov	x0, x19
00000000004552d0	bl	__ZNK6CDAtom16GetChemicalBondsEv
00000000004552d4	ldp	x9, x8, [x0]
00000000004552d8	sub	x8, x8, x9
00000000004552dc	cmp	x8, #0x8
00000000004552e0	b.ne	0x4555d4
00000000004552e4	mov	x0, x19
00000000004552e8	bl	__ZNK6CDAtom16GetChemicalBondsEv
00000000004552ec	ldr	x8, [x0]
00000000004552f0	ldr	x0, [x8]
00000000004552f4	mov	w1, #0x1
00000000004552f8	mov	w2, #0x1
00000000004552fc	bl	__Z8DoDeleteP8CDObjectbb
0000000000455300	sub	x8, x29, #0x70
0000000000455304	stp	xzr, xzr, [x29, #-0x68]
0000000000455308	add	x8, x8, #0x8
000000000045530c	stur	x8, [x29, #-0x70]
0000000000455310	str	x19, [sp, #0x68]
0000000000455314	sub	x0, x29, #0x70
0000000000455318	add	x1, sp, #0x68
000000000045531c	add	x2, sp, #0x68
0000000000455320	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
0000000000455324	mov	x0, x19
0000000000455328	bl	__ZNK6CDAtom16GetChemicalBondsEv
000000000045532c	ldr	x22, [x0]
0000000000455330	mov	x0, x19
0000000000455334	bl	__ZNK6CDAtom16GetChemicalBondsEv
0000000000455338	ldr	x8, [x0, #0x8]
000000000045533c	cmp	x22, x8
0000000000455340	b.eq	0x4555e8
0000000000455344	ldr	x8, [x22]
0000000000455348	str	x8, [sp, #0x68]
000000000045534c	sub	x0, x29, #0x70
0000000000455350	add	x1, sp, #0x68
0000000000455354	add	x2, sp, #0x68
0000000000455358	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000045535c	ldr	x8, [x22]
0000000000455360	ldp	x9, x8, [x8, #0xf0]
0000000000455364	cmp	x8, x19
0000000000455368	csel	x10, x9, xzr, eq
000000000045536c	cmp	x9, x19
0000000000455370	csel	x21, x8, x10, eq
0000000000455374	cbz	x21, 0x4553a4
0000000000455378	mov	x0, x21
000000000045537c	bl	__ZNK6CDAtom16IsUnlinkedBranchEv
0000000000455380	tbnz	w0, #0x0, 0x455390
0000000000455384	mov	x0, x21
0000000000455388	bl	__ZNK6CDAtom10IsTerminusEv
000000000045538c	cbz	w0, 0x4553a4
0000000000455390	str	x21, [sp, #0x68]
0000000000455394	sub	x0, x29, #0x70
0000000000455398	add	x1, sp, #0x68
000000000045539c	add	x2, sp, #0x68
00000000004553a0	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
00000000004553a4	add	x22, x22, #0x8
00000000004553a8	b	0x455330
00000000004553ac	ldr	x20, [sp, #0x48]
00000000004553b0	cmp	x20, x25
00000000004553b4	b.eq	0x455400
00000000004553b8	ldr	x0, [x20, #0x20]
00000000004553bc	mov	w1, #0x1
00000000004553c0	mov	w2, #0x1
00000000004553c4	bl	__Z8DoDeleteP8CDObjectbb
00000000004553c8	ldr	x9, [x20, #0x8]
00000000004553cc	cbz	x9, 0x4553e0
; ... (truncated 418 instructions)
```

### `SequenceHandler::ReplaceMonomerForAtom(CDAtom&, cceMonomer const&) const`

- **符号原名**：`__ZNK15SequenceHandler21ReplaceMonomerForAtomER6CDAtomRK10cceMonomer`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：636 行

```asm
0000000000459e98	stp	x28, x27, [sp, #-0x60]!
0000000000459e9c	stp	x26, x25, [sp, #0x10]
0000000000459ea0	stp	x24, x23, [sp, #0x20]
0000000000459ea4	stp	x22, x21, [sp, #0x30]
0000000000459ea8	stp	x20, x19, [sp, #0x40]
0000000000459eac	stp	x29, x30, [sp, #0x50]
0000000000459eb0	add	x29, sp, #0x50
0000000000459eb4	sub	sp, sp, #0x2c0
0000000000459eb8	mov	x24, x2
0000000000459ebc	mov	x20, x1
0000000000459ec0	mov	x21, x0
0000000000459ec4	mov	x0, x1
0000000000459ec8	bl	__ZNK6CDAtom10IsTerminusEv
0000000000459ecc	cbnz	w0, 0x45a5c8
0000000000459ed0	add	x19, sp, #0x130
0000000000459ed4	add	x8, sp, #0x130
0000000000459ed8	mov	x0, x20
0000000000459edc	bl	__ZNK6CDAtom18GetMonomerTemplateEv
0000000000459ee0	ldr	x23, [sp, #0x130]
0000000000459ee4	add	x22, x19, #0x8
0000000000459ee8	mov	x0, x22
0000000000459eec	bl	__ZN5boost6detail12shared_countD2Ev
0000000000459ef0	cbz	x23, 0x45a5e4
0000000000459ef4	ldp	x1, x8, [x24, #0xd0]
0000000000459ef8	stp	x1, x8, [sp, #0x130]
0000000000459efc	cbz	x8, 0x459f0c
0000000000459f00	add	x8, x8, #0x8
0000000000459f04	mov	w9, #0x1
0000000000459f08	ldadd	w9, w8, [x8]
0000000000459f0c	mov	x0, x20
0000000000459f10	bl	__ZN15SequenceHandler33IsMonomerCompatibleForReplacementERK6CDAtomRK18cceMonomerTemplate
0000000000459f14	mov	x23, x0
0000000000459f18	mov	x0, x22
0000000000459f1c	bl	__ZN5boost6detail12shared_countD2Ev
0000000000459f20	tbz	w23, #0x0, 0x45a648
0000000000459f24	mov	x0, x20
0000000000459f28	bl	__ZN6CDAtom27SortBondsByAttachmentNumberEv
0000000000459f2c	sub	x8, x29, #0x70
0000000000459f30	mov	x0, x24
0000000000459f34	bl	__ZN12_GLOBAL__N_123CreateAtomLabelResolverERK10cceMonomer
0000000000459f38	ldrsb	w8, [x21, #0x6f]
0000000000459f3c	tbnz	w8, #0x1f, 0x459f58
0000000000459f40	add	x8, x21, #0x58
0000000000459f44	ldr	q0, [x8]
0000000000459f48	str	q0, [sp, #0x130]
0000000000459f4c	ldr	x8, [x8, #0x10]
0000000000459f50	str	x8, [sp, #0x140]
0000000000459f54	b	0x459f64
0000000000459f58	ldp	x1, x2, [x21, #0x58]
0000000000459f5c	add	x0, sp, #0x130
0000000000459f60	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
0000000000459f64	sub	x8, x29, #0x88
0000000000459f68	add	x1, sp, #0x130
0000000000459f6c	mov	x0, x24
0000000000459f70	bl	__ZN12_GLOBAL__N_130GetAttachmentPointsFromMonomerERK10cceMonomerRKNSt3__112basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEE
0000000000459f74	ldrsb	w8, [sp, #0x147]
0000000000459f78	tbz	w8, #0x1f, 0x459f84
0000000000459f7c	ldr	x0, [sp, #0x130]
0000000000459f80	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000459f84	sub	x8, x29, #0xa0
0000000000459f88	stp	xzr, xzr, [x29, #-0x98]
0000000000459f8c	add	x8, x8, #0x8
0000000000459f90	stp	x24, x8, [sp, #0x30]
0000000000459f94	stur	x8, [x29, #-0xa0]
0000000000459f98	mov	x0, x20
0000000000459f9c	bl	__ZNK6CDAtom16GetChemicalBondsEv
0000000000459fa0	ldp	x19, x25, [x0]
0000000000459fa4	cmp	x19, x25
0000000000459fa8	b.eq	0x45a020
0000000000459fac	add	x26, sp, #0x40
0000000000459fb0	adrp	x22, 545 ; 0x67a000
0000000000459fb4	ldr	x22, [x22, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000459fb8	ldr	x24, [x19]
0000000000459fbc	ldp	x8, x9, [x24, #0xf0]
0000000000459fc0	cmp	x9, x20
0000000000459fc4	csel	x10, x8, xzr, eq
0000000000459fc8	cmp	x8, x20
0000000000459fcc	csel	x23, x9, x10, eq
0000000000459fd0	mov	x0, x23
0000000000459fd4	mov	x1, x20
0000000000459fd8	bl	__ZN12_GLOBAL__N_121IsDefaultCappingGroupER6CDAtomS1_
0000000000459fdc	cbz	w0, 0x45a014
0000000000459fe0	str	xzr, [sp, #0x40]
0000000000459fe4	add	x2, sp, #0x40
0000000000459fe8	mov	x0, x20
0000000000459fec	mov	x1, x24
0000000000459ff0	bl	__ZNK6CDAtom41GetInternalAttachmentPointForExternalBondEPK6CDBondPm
0000000000459ff4	str	x26, [sp, #0x130]
0000000000459ff8	sub	x0, x29, #0xa0
0000000000459ffc	add	x1, sp, #0x40
000000000045a000	add	x3, sp, #0x130
000000000045a004	sub	x4, x29, #0xb8
000000000045a008	mov	x2, x22
000000000045a00c	bl	__ZNSt3__16__treeINS_12__value_typeImP6CDAtomEENS_19__map_value_compareImS4_NS_4lessImEELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsImJRKNS_21piecewise_construct_tENS_5tupleIJRKmEEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
000000000045a010	str	x23, [x0, #0x28]
000000000045a014	add	x19, x19, #0x8
000000000045a018	cmp	x19, x25
000000000045a01c	b.ne	0x459fb8
000000000045a020	add	x1, x20, #0xb0
000000000045a024	sub	x19, x29, #0xb8
000000000045a028	sub	x0, x29, #0xb8
000000000045a02c	bl	__ZNSt3__13setIP11CDObjectTagNS_4lessIS2_EENS_9allocatorIS2_EEEC2B8ue170006ERKS7_
000000000045a030	ldur	x22, [x29, #-0xb8]
000000000045a034	add	x19, x19, #0x8
000000000045a038	cmp	x22, x19
000000000045a03c	ldr	x23, [sp, #0x30]
000000000045a040	b.eq	0x45a090
000000000045a044	ldr	x1, [x22, #0x20]
000000000045a048	ldr	x8, [x20]
000000000045a04c	ldr	x8, [x8, #0x160]
000000000045a050	mov	x0, x20
000000000045a054	blr	x8
000000000045a058	ldr	x9, [x22, #0x8]
000000000045a05c	cbz	x9, 0x45a070
000000000045a060	mov	x8, x9
000000000045a064	ldr	x9, [x9]
000000000045a068	cbnz	x9, 0x45a060
000000000045a06c	b	0x45a084
000000000045a070	ldr	x8, [x22, #0x10]
000000000045a074	ldr	x9, [x8]
000000000045a078	cmp	x9, x22
000000000045a07c	mov	x22, x8
000000000045a080	b.ne	0x45a070
000000000045a084	mov	x22, x8
000000000045a088	cmp	x8, x19
000000000045a08c	b.ne	0x45a044
000000000045a090	mov	x0, x20
000000000045a094	bl	__ZNK6CDAtom16GetHydrogenBondsEv
000000000045a098	stp	xzr, xzr, [sp, #0x138]
000000000045a09c	str	xzr, [sp, #0x130]
000000000045a0a0	ldp	x1, x2, [x0]
000000000045a0a4	sub	x8, x2, x1
000000000045a0a8	asr	x3, x8, #3
000000000045a0ac	add	x0, sp, #0x130
000000000045a0b0	bl	__ZNSt3__16vectorIP6CDBondNS_9allocatorIS2_EEE16__init_with_sizeB8ue170006IPS2_S7_EEvT_T0_m
000000000045a0b4	ldp	x22, x19, [sp, #0x130]
000000000045a0b8	cmp	x22, x19
000000000045a0bc	b.eq	0x45a0e0
000000000045a0c0	ldr	x0, [x22]
000000000045a0c4	ldr	x8, [x0]
000000000045a0c8	ldr	x8, [x8, #0x270]
000000000045a0cc	blr	x8
000000000045a0d0	add	x22, x22, #0x8
000000000045a0d4	cmp	x22, x19
000000000045a0d8	b.ne	0x45a0c0
000000000045a0dc	ldr	x22, [sp, #0x130]
000000000045a0e0	cbz	x22, 0x45a0f0
000000000045a0e4	str	x22, [sp, #0x138]
000000000045a0e8	mov	x0, x22
000000000045a0ec	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000045a0f0	sub	x8, x29, #0xc8
000000000045a0f4	add	x22, x8, #0x8
000000000045a0f8	ldp	x9, x8, [x23, #0xd0]
000000000045a0fc	stp	x9, x8, [x29, #-0xc8]
000000000045a100	cbz	x8, 0x45a110
000000000045a104	add	x8, x8, #0x8
000000000045a108	mov	w9, #0x1
000000000045a10c	ldadd	w9, w8, [x8]
000000000045a110	sub	x1, x29, #0xc8
000000000045a114	mov	x0, x20
000000000045a118	bl	__ZN6CDAtom18SetMonomerTemplateEN5boost10shared_ptrIK18cceMonomerTemplateEE
000000000045a11c	mov	x0, x22
000000000045a120	bl	__ZN5boost6detail12shared_countD2Ev
000000000045a124	mov	x1, x20
000000000045a128	mov	x2, x23
000000000045a12c	bl	__ZNK15SequenceHandler31AddMonomerMetadataTagsToResidueER6CDAtomRK10cceMonomerRKNSt3__13mapINS5_12basic_stringIcNS5_11char_traitsIcEENS5_9allocatorIcEEEE28cceMonomerTemplateAttachment22cceRGroupNumStringLessNSA_INS5_4pairIKSC_SD_EEEEEE
000000000045a130	sub	x8, x29, #0xe0
000000000045a134	sub	x0, x29, #0x88
000000000045a138	bl	__ZN12_GLOBAL__N_125AttachmentPointsMapToListERKNSt3__13mapINS0_12basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE28cceMonomerTemplateAttachment22cceRGroupNumStringLessNS5_INS0_4pairIKS7_S8_EEEEEE
000000000045a13c	sub	x2, x29, #0xe0
000000000045a140	mov	x0, x21
000000000045a144	mov	x1, x20
000000000045a148	bl	__ZNK15SequenceHandler30AttachUnlinkedTerminiToResidueER6CDAtomRKNSt3__16vectorI28cceMonomerTemplateAttachmentNS2_9allocatorIS4_EEEE
000000000045a14c	mov	x0, x23
000000000045a150	bl	__ZN14MonomerHandler21GetMonomerPolymerTypeERK10cceMonomer
000000000045a154	mov	x22, x0
000000000045a158	bl	__ZN14MonomerHandler21PolymerTypeToAtomTypeE14ccePolymerType
000000000045a15c	mov	x1, x0
000000000045a160	mov	x0, x20
000000000045a164	mov	w2, #0x0
000000000045a168	bl	__ZN6CDAtom7SetTypeE8AtomType25CDXExternalConnectionType
000000000045a16c	add	x19, x23, #0x8
000000000045a170	ldrsb	w8, [x23, #0x1f]
000000000045a174	tbnz	w8, #0x1f, 0x45a18c
000000000045a178	ldr	q0, [x19]
000000000045a17c	stur	q0, [x29, #-0x100]
000000000045a180	ldr	x8, [x19, #0x10]
000000000045a184	stur	x8, [x29, #-0xf0]
000000000045a188	b	0x45a1a0
000000000045a18c	ldp	x1, x2, [x23, #0x8]
000000000045a190	sub	x0, x29, #0x100
000000000045a194	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
000000000045a198	ldrsb	w8, [x23, #0x1f]
000000000045a19c	tbnz	w8, #0x1f, 0x45a5b8
000000000045a1a0	ldr	q0, [x19]
000000000045a1a4	str	q0, [sp, #0x1f0]
000000000045a1a8	ldr	x8, [x19, #0x10]
000000000045a1ac	str	x8, [sp, #0x200]
000000000045a1b0	ldur	w8, [x29, #-0x70]
000000000045a1b4	str	w8, [sp, #0x1d8]
000000000045a1b8	add	x8, sp, #0x1d8
000000000045a1bc	add	x23, x8, #0x10
000000000045a1c0	ldp	x9, x8, [x29, #-0x68]
000000000045a1c4	stp	x9, x8, [sp, #0x1e0]
000000000045a1c8	cbz	x8, 0x45a1d8
000000000045a1cc	add	x8, x8, #0x8
000000000045a1d0	mov	w9, #0x1
000000000045a1d4	ldadd	w9, w8, [x8]
000000000045a1d8	sub	x1, x29, #0x100
000000000045a1dc	add	x2, sp, #0x1f0
000000000045a1e0	add	x4, sp, #0x1d8
000000000045a1e4	mov	x0, x20
000000000045a1e8	mov	w3, #0x0
000000000045a1ec	bl	__ZN6CDAtom8SetAliasENSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES6_b17AtomLabelResolver
000000000045a1f0	mov	x0, x23
000000000045a1f4	bl	__ZN5boost6detail12shared_countD2Ev
000000000045a1f8	ldrsb	w8, [sp, #0x207]
000000000045a1fc	tbz	w8, #0x1f, 0x45a208
000000000045a200	ldr	x0, [sp, #0x1f0]
000000000045a204	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000045a208	ldursb	w8, [x29, #-0xe9]
000000000045a20c	tbz	w8, #0x1f, 0x45a218
000000000045a210	ldur	x0, [x29, #-0x100]
000000000045a214	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000045a218	ldur	x19, [x29, #-0xa0]
000000000045a21c	ldr	x8, [sp, #0x38]
000000000045a220	cmp	x19, x8
000000000045a224	b.eq	0x45a544
000000000045a228	sub	x8, x29, #0x88
000000000045a22c	add	x23, x8, #0x8
000000000045a230	add	x8, sp, #0x40
000000000045a234	add	x10, x8, #0x60
000000000045a238	add	x9, x8, #0x78
000000000045a23c	stp	x9, x10, [sp, #0x18]
000000000045a240	add	x9, x8, #0x30
000000000045a244	add	x8, x8, #0x48
000000000045a248	stp	x8, x9, [sp, #0x8]
000000000045a24c	add	x8, sp, #0xe8
000000000045a250	add	x8, x8, #0x8
000000000045a254	str	x8, [sp, #0x28]
000000000045a258	add	x8, sp, #0x130
000000000045a25c	add	x24, x8, #0x98
000000000045a260	ldr	w0, [x19, #0x20]
000000000045a264	add	x8, sp, #0x40
000000000045a268	mov	x1, #0x0
000000000045a26c	bl	0x5743e4 ; symbol stub for: __ZN2cs8NumToStrEjPKc
000000000045a270	add	x0, sp, #0x40
000000000045a274	mov	x1, #0x0
000000000045a278	adrp	x2, 443 ; 0x615000
000000000045a27c	add	x2, x2, #0xaac ; literal pool for: "R"
; ... (truncated 386 instructions)
```

### `SequenceHandler::ProcessHELMResidueInternal(ccePolymerType, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN15SequenceHandler26ProcessHELMResidueInternalE14ccePolymerTypeRKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEES9_S9_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：537 行

```asm
0000000000457b8c	stp	x28, x27, [sp, #-0x60]!
0000000000457b90	stp	x26, x25, [sp, #0x10]
0000000000457b94	stp	x24, x23, [sp, #0x20]
0000000000457b98	stp	x22, x21, [sp, #0x30]
0000000000457b9c	stp	x20, x19, [sp, #0x40]
0000000000457ba0	stp	x29, x30, [sp, #0x50]
0000000000457ba4	add	x29, sp, #0x50
0000000000457ba8	sub	sp, sp, #0x390
0000000000457bac	mov	x23, x4
0000000000457bb0	mov	x21, x3
0000000000457bb4	mov	x24, x2
0000000000457bb8	mov	x22, x1
0000000000457bbc	mov	x20, x0
0000000000457bc0	mov	x19, x8
0000000000457bc4	ldr	w26, [x0, #0x30]
0000000000457bc8	cbz	w26, 0x457be4
0000000000457bcc	cmp	w26, #0x1
0000000000457bd0	b.ne	0x457bfc
0000000000457bd4	ldr	x8, [x20, #0x20]
0000000000457bd8	cbz	x8, 0x4581dc
0000000000457bdc	mov	w26, #0x1
0000000000457be0	b	0x457bfc
0000000000457be4	ldr	x8, [x20, #0x20]
0000000000457be8	cmp	x8, #0x1
0000000000457bec	b.eq	0x457bf8
0000000000457bf0	ldrb	w8, [x20, #0x50]
0000000000457bf4	cbz	w8, 0x457d00
0000000000457bf8	mov	w26, #0x0
0000000000457bfc	ldr	x8, [x20, #0x8]
0000000000457c00	cbz	x8, 0x457c54
0000000000457c04	ldrsb	w9, [x8, #0x347]
0000000000457c08	tbnz	w9, #0x1f, 0x457c24
0000000000457c0c	add	x8, x8, #0x330
0000000000457c10	ldr	q0, [x8]
0000000000457c14	str	q0, [sp, #0x60]
0000000000457c18	ldr	x8, [x8, #0x10]
0000000000457c1c	str	x8, [sp, #0x70]
0000000000457c20	b	0x457c34
0000000000457c24	ldr	x1, [x8, #0x330]
0000000000457c28	ldr	x2, [x8, #0x338]
0000000000457c2c	add	x0, sp, #0x60
0000000000457c30	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
0000000000457c34	bl	__ZN17LocatableServiceTI17cceMonomerManagerE10GetServiceEv
0000000000457c38	add	x1, sp, #0x60
0000000000457c3c	bl	0x573d54 ; symbol stub for: __ZN17cceMonomerManager28SetContextualInMemoryLibraryERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000457c40	ldrsb	w8, [sp, #0x77]
0000000000457c44	tbz	w8, #0x1f, 0x457c50
0000000000457c48	ldr	x0, [sp, #0x60]
0000000000457c4c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000457c50	ldr	w26, [x20, #0x30]
0000000000457c54	ldrsb	w8, [x24, #0x17]
0000000000457c58	tbnz	w8, #0x1f, 0x457c70
0000000000457c5c	ldr	q0, [x24]
0000000000457c60	stur	q0, [x29, #-0x70]
0000000000457c64	ldr	x8, [x24, #0x10]
0000000000457c68	stur	x8, [x29, #-0x60]
0000000000457c6c	b	0x457c7c
0000000000457c70	ldp	x1, x2, [x24]
0000000000457c74	sub	x0, x29, #0x70
0000000000457c78	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
0000000000457c7c	mov	w25, #0x1
0000000000457c80	cmp	w22, #0x20
0000000000457c84	b.eq	0x457d58
0000000000457c88	cmp	w22, #0x10
0000000000457c8c	b.eq	0x457d58
0000000000457c90	cmp	w22, #0x8
0000000000457c94	b.ne	0x457d54
0000000000457c98	ldrb	w8, [x24, #0x17]
0000000000457c9c	sxtb	w9, w8
0000000000457ca0	ldr	x10, [x24, #0x8]
0000000000457ca4	cmp	w9, #0x0
0000000000457ca8	csel	x8, x10, x8, lt
0000000000457cac	cbz	w26, 0x457cc8
0000000000457cb0	cbz	x8, 0x457d14
0000000000457cb4	sub	x0, x29, #0x70
0000000000457cb8	mov	x1, x24
0000000000457cbc	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
0000000000457cc0	mov	w25, #0x4
0000000000457cc4	b	0x457d58
0000000000457cc8	cbz	x8, 0x457d54
0000000000457ccc	ldrb	w8, [x21, #0x17]
0000000000457cd0	sxtb	w9, w8
0000000000457cd4	ldr	x10, [x21, #0x8]
0000000000457cd8	cmp	w9, #0x0
0000000000457cdc	csel	x8, x10, x8, lt
0000000000457ce0	cbz	x8, 0x457d54
0000000000457ce4	ldrb	w8, [x23, #0x17]
0000000000457ce8	sxtb	w9, w8
0000000000457cec	ldr	x10, [x23, #0x8]
0000000000457cf0	cmp	w9, #0x0
0000000000457cf4	csel	x8, x10, x8, lt
0000000000457cf8	cbnz	x8, 0x457cb4
0000000000457cfc	b	0x457d54
0000000000457d00	ldr	x0, [x20, #0x8]
0000000000457d04	bl	__ZNK12DocumentBase13EmptyDocumentEv
0000000000457d08	cbz	w0, 0x45820c
0000000000457d0c	ldr	w26, [x20, #0x30]
0000000000457d10	b	0x457bcc
0000000000457d14	ldrb	w8, [x21, #0x17]
0000000000457d18	sxtb	w9, w8
0000000000457d1c	ldr	x10, [x21, #0x8]
0000000000457d20	cmp	w9, #0x0
0000000000457d24	csel	x8, x10, x8, lt
0000000000457d28	mov	x1, x21
0000000000457d2c	cbnz	x8, 0x457d4c
0000000000457d30	ldrb	w8, [x23, #0x17]
0000000000457d34	sxtb	w9, w8
0000000000457d38	ldr	x10, [x23, #0x8]
0000000000457d3c	cmp	w9, #0x0
0000000000457d40	csel	x8, x10, x8, lt
0000000000457d44	mov	x1, x23
0000000000457d48	cbz	x8, 0x457d54
0000000000457d4c	sub	x0, x29, #0x70
0000000000457d50	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
0000000000457d54	mov	w25, #0x2
0000000000457d58	ldrsb	w8, [x20, #0x6f]
0000000000457d5c	tbnz	w8, #0x1f, 0x457d78
0000000000457d60	add	x8, x20, #0x58
0000000000457d64	ldr	q0, [x8]
0000000000457d68	str	q0, [sp, #0x20]
0000000000457d6c	ldr	x8, [x8, #0x10]
0000000000457d70	str	x8, [sp, #0x30]
0000000000457d74	b	0x457d84
0000000000457d78	ldp	x1, x2, [x20, #0x58]
0000000000457d7c	add	x0, sp, #0x20
0000000000457d80	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
0000000000457d84	add	x0, sp, #0x60
0000000000457d88	bl	0x573fac ; symbol stub for: __ZN20cceMonomerIdentifierC1Ev
0000000000457d8c	add	x0, sp, #0x60
0000000000457d90	mov	x1, x22
0000000000457d94	bl	0x573f94 ; symbol stub for: __ZN20cceMonomerIdentifier14SetPolymerTypeE14ccePolymerType
0000000000457d98	add	x0, sp, #0x60
0000000000457d9c	mov	x1, x25
0000000000457da0	bl	0x573f88 ; symbol stub for: __ZN20cceMonomerIdentifier14SetMonomerTypeE14cceMonomerType
0000000000457da4	add	x0, sp, #0x60
0000000000457da8	sub	x1, x29, #0x70
0000000000457dac	bl	0x573fa0 ; symbol stub for: __ZN20cceMonomerIdentifier9SetSymbolERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000457db0	add	x0, sp, #0x60
0000000000457db4	add	x1, sp, #0x20
0000000000457db8	bl	0x573f7c ; symbol stub for: __ZN20cceMonomerIdentifier12SetNamespaceERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000457dbc	bl	__ZN17LocatableServiceTI17cceMonomerManagerE10GetServiceEv
0000000000457dc0	add	x1, sp, #0x60
0000000000457dc4	mov	w2, #0x1
0000000000457dc8	mov	x3, #0x0
0000000000457dcc	bl	0x573d0c ; symbol stub for: __ZN17cceMonomerManager13CreateMonomerERK20cceMonomerIdentifier16cceMonomerStatusPKNSt3__16vectorINS4_12basic_stringIcNS4_11char_traitsIcEENS4_9allocatorIcEEEENS9_ISB_EEEE
0000000000457dd0	mov	x1, x0
0000000000457dd4	sub	x0, x29, #0x80
0000000000457dd8	bl	__ZN5boost10shared_ptrI10cceMonomerEC2IS1_EEPT_
0000000000457ddc	ldrsb	w8, [sp, #0xb7]
0000000000457de0	tbz	w8, #0x1f, 0x457dec
0000000000457de4	ldr	x0, [sp, #0xa0]
0000000000457de8	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000457dec	ldrsb	w8, [sp, #0x8f]
0000000000457df0	tbz	w8, #0x1f, 0x457dfc
0000000000457df4	ldr	x0, [sp, #0x78]
0000000000457df8	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000457dfc	ldrsb	w8, [sp, #0x77]
0000000000457e00	tbz	w8, #0x1f, 0x457e0c
0000000000457e04	ldr	x0, [sp, #0x60]
0000000000457e08	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000457e0c	ldrsb	w8, [sp, #0x37]
0000000000457e10	tbz	w8, #0x1f, 0x457e1c
0000000000457e14	ldr	x0, [sp, #0x20]
0000000000457e18	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000457e1c	ldr	x1, [x20, #0x8]
0000000000457e20	sub	x0, x29, #0x98
0000000000457e24	bl	__ZN11DeferUpdateC1EP12DocumentBase
0000000000457e28	mov	x0, x20
0000000000457e2c	bl	__ZNK15SequenceHandler28GetActiveBondAttachmentIndexEv
0000000000457e30	mov	x25, x0
0000000000457e34	ldur	x0, [x29, #-0x80]
0000000000457e38	bl	__ZN12_GLOBAL__N_19IsRNABaseERK10cceMonomer
0000000000457e3c	mov	x24, x0
0000000000457e40	cmp	w26, #0x0
0000000000457e44	cset	w8, eq
0000000000457e48	and	w28, w0, w8
0000000000457e4c	cmp	w28, #0x1
0000000000457e50	b.ne	0x457ed0
0000000000457e54	add	x25, sp, #0x60
0000000000457e58	add	x8, sp, #0x60
0000000000457e5c	mov	w0, #0x0
0000000000457e60	bl	__ZN15SequenceHandler18GetRNADefaultsDataENS_13RNAFilterTypeE
0000000000457e64	add	x2, x25, #0x18
0000000000457e68	add	x0, sp, #0x20
0000000000457e6c	mov	x1, x20
0000000000457e70	bl	__ZN12_GLOBAL__N_121MonomerNamespaceSaverC1ER15SequenceHandlerRKNSt3__112basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEE
0000000000457e74	ldrsb	w8, [sp, #0x8f]
0000000000457e78	tbz	w8, #0x1f, 0x457e84
0000000000457e7c	ldr	x0, [sp, #0x78]
0000000000457e80	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000457e84	ldrsb	w8, [sp, #0x77]
0000000000457e88	tbz	w8, #0x1f, 0x457e94
0000000000457e8c	ldr	x0, [sp, #0x60]
0000000000457e90	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000457e94	adrp	x3, 635 ; 0x6d2000
0000000000457e98	add	x3, x3, #0x518
0000000000457e9c	sub	x8, x29, #0xb8
0000000000457ea0	mov	x0, x20
0000000000457ea4	mov	x1, x22
0000000000457ea8	mov	x2, x23
0000000000457eac	mov	x4, x3
0000000000457eb0	bl	__ZN15SequenceHandler26ProcessHELMResidueInternalE14ccePolymerTypeRKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEES9_S9_
0000000000457eb4	ldursb	w8, [x29, #-0x99]
0000000000457eb8	tbz	w8, #0x1f, 0x457ec4
0000000000457ebc	ldur	x0, [x29, #-0xb0]
0000000000457ec0	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000457ec4	add	x0, sp, #0x20
0000000000457ec8	bl	__ZN12_GLOBAL__N_121MonomerNamespaceSaverD1Ev
0000000000457ecc	mov	w25, #0x2
0000000000457ed0	sub	x8, x29, #0xd0
0000000000457ed4	mov	x0, x20
0000000000457ed8	bl	__ZNK15SequenceHandler25GetSequenceInsertLocationEv
0000000000457edc	ldr	x0, [x20, #0x8]
0000000000457ee0	bl	__ZNK12DocumentBase10AllObjectsEv
0000000000457ee4	bl	__ZNK11CdSelection19GetTitleBeingEditedEv
0000000000457ee8	cbz	x0, 0x457ef8
0000000000457eec	ldr	x0, [x20, #0x8]
0000000000457ef0	mov	w1, #0x0
0000000000457ef4	bl	__ZN12DocumentBase10EndEditingEb
0000000000457ef8	ldr	x8, [x20]
0000000000457efc	ldr	x8, [x8, #0x30]
0000000000457f00	mov	x0, x20
0000000000457f04	blr	x8
0000000000457f08	cbz	w0, 0x457f1c
0000000000457f0c	ldr	x8, [x20, #0x20]
0000000000457f10	cbnz	x8, 0x457f1c
0000000000457f14	ldr	x0, [x20, #0x8]
0000000000457f18	bl	__ZN12DocumentBase15ClearNewObjectsEv
0000000000457f1c	str	wzr, [x19]
0000000000457f20	mov	x23, x19
0000000000457f24	str	xzr, [x23, #0x8]!
0000000000457f28	stp	xzr, xzr, [x19, #0x10]
0000000000457f2c	cbz	w26, 0x457f6c
0000000000457f30	ldur	x1, [x29, #-0x80]
0000000000457f34	add	x8, sp, #0x60
0000000000457f38	mov	x0, x20
0000000000457f3c	bl	__ZN15SequenceHandler18ReplaceHELMMonomerERK10cceMonomer
0000000000457f40	ldr	w8, [sp, #0x60]
0000000000457f44	str	w8, [x19]
0000000000457f48	ldrsb	w8, [x19, #0x1f]
0000000000457f4c	tbz	w8, #0x1f, 0x457f58
0000000000457f50	ldr	x0, [x23]
0000000000457f54	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000457f58	ldur	q0, [sp, #0x68]
0000000000457f5c	str	q0, [x23]
0000000000457f60	ldr	x8, [sp, #0x78]
0000000000457f64	str	x8, [x23, #0x10]
0000000000457f68	b	0x457ffc
0000000000457f6c	sub	x1, x29, #0xd0
0000000000457f70	mov	x0, x20
; ... (truncated 287 instructions)
```

### `SequenceHandler::SwitchAminoAcidType(CDFragment*, CDObjectSet<CDAtom> const&)`

- **符号原名**：`__ZN15SequenceHandler19SwitchAminoAcidTypeEP10CDFragmentRK11CDObjectSetI6CDAtomE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：524 行

```asm
000000000045bb2c	stp	x28, x27, [sp, #-0x60]!
000000000045bb30	stp	x26, x25, [sp, #0x10]
000000000045bb34	stp	x24, x23, [sp, #0x20]
000000000045bb38	stp	x22, x21, [sp, #0x30]
000000000045bb3c	stp	x20, x19, [sp, #0x40]
000000000045bb40	stp	x29, x30, [sp, #0x50]
000000000045bb44	add	x29, sp, #0x50
000000000045bb48	sub	sp, sp, #0x330
000000000045bb4c	cbz	x1, 0x45c230
000000000045bb50	mov	x20, x2
000000000045bb54	mov	x19, x1
000000000045bb58	mov	x0, x1
000000000045bb5c	bl	__ZNK16CDGroupLikeThing10IsSequenceEv
000000000045bb60	cbz	w0, 0x45c230
000000000045bb64	sub	x8, x29, #0x80
000000000045bb68	add	x27, x8, #0x8
000000000045bb6c	stp	xzr, xzr, [x29, #-0x78]
000000000045bb70	stp	xzr, x27, [x29, #-0x88]
000000000045bb74	sub	x8, x29, #0x98
000000000045bb78	add	x8, x8, #0x8
000000000045bb7c	stp	x8, xzr, [x29, #-0x98]
000000000045bb80	stp	x19, x8, [sp, #0x10]
000000000045bb84	sub	x1, x29, #0x80
000000000045bb88	sub	x2, x29, #0x98
000000000045bb8c	bl	__ZN15SequenceHandler28GetSingleAndTripleLetterMapsERNSt3__13mapINS0_12basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES7_NS0_4lessIS7_EENS5_INS0_4pairIKS7_S7_EEEEEESF_
000000000045bb90	sub	x8, x29, #0xb0
000000000045bb94	add	x28, x8, #0x8
000000000045bb98	stp	xzr, xzr, [x29, #-0xa8]
000000000045bb9c	stur	x28, [x29, #-0xb0]
000000000045bba0	ldr	x22, [x20], #0x8
000000000045bba4	cmp	x22, x20
000000000045bba8	b.eq	0x45c20c
000000000045bbac	mov	w19, #0x0
000000000045bbb0	ldr	x0, [x22, #0x20]
000000000045bbb4	bl	__ZNK6CDAtom9IsResidueEv
000000000045bbb8	tbnz	w0, #0x0, 0x45bbd4
000000000045bbbc	ldr	x0, [x22, #0x20]
000000000045bbc0	bl	__ZNK6CDAtom16GetChemicalBondsEv
000000000045bbc4	ldp	x9, x8, [x0]
000000000045bbc8	sub	x8, x8, x9
000000000045bbcc	cmp	x8, #0x8
000000000045bbd0	b.eq	0x45bc30
000000000045bbd4	ldr	x0, [x22, #0x20]
000000000045bbd8	bl	__ZNK6CDAtom9IsPeptideEv
000000000045bbdc	mov	x8, x0
000000000045bbe0	ldr	x0, [x22, #0x20]
000000000045bbe4	cbz	w8, 0x45bc08
000000000045bbe8	ldr	x8, [x0, #0xf8]
000000000045bbec	str	x8, [sp, #0x20]
000000000045bbf0	sub	x0, x29, #0xb0
000000000045bbf4	add	x1, sp, #0x20
000000000045bbf8	add	x2, sp, #0x20
000000000045bbfc	bl	__ZNSt3__16__treeIP6CDText16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000045bc00	mov	w19, #0x1
000000000045bc04	b	0x45bc30
000000000045bc08	bl	__ZNK6CDAtom19IsInExpandedPeptideEv
000000000045bc0c	cbz	w0, 0x45bc30
000000000045bc10	ldr	x0, [x22, #0x20]
000000000045bc14	bl	__ZNK6CDAtom18GetExpandedResidueEv
000000000045bc18	ldr	x8, [x0, #0xe0]
000000000045bc1c	str	x8, [sp, #0x20]
000000000045bc20	sub	x0, x29, #0xb0
000000000045bc24	add	x1, sp, #0x20
000000000045bc28	add	x2, sp, #0x20
000000000045bc2c	bl	__ZNSt3__16__treeIP6CDText16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000045bc30	ldr	x9, [x22, #0x8]
000000000045bc34	cbz	x9, 0x45bc48
000000000045bc38	mov	x8, x9
000000000045bc3c	ldr	x9, [x9]
000000000045bc40	cbnz	x9, 0x45bc38
000000000045bc44	b	0x45bc5c
000000000045bc48	ldr	x8, [x22, #0x10]
000000000045bc4c	ldr	x9, [x8]
000000000045bc50	cmp	x9, x22
000000000045bc54	mov	x22, x8
000000000045bc58	b.ne	0x45bc48
000000000045bc5c	mov	x22, x8
000000000045bc60	cmp	x8, x20
000000000045bc64	b.ne	0x45bbb0
000000000045bc68	ldur	x8, [x29, #-0xa0]
000000000045bc6c	cbz	x8, 0x45c20c
000000000045bc70	str	w19, [sp, #0xc]
000000000045bc74	ldur	x20, [x29, #-0xb0]
000000000045bc78	cmp	x20, x28
000000000045bc7c	b.eq	0x45c1a0
000000000045bc80	sub	x25, x29, #0xd0
000000000045bc84	sub	x21, x29, #0xf0
000000000045bc88	ldr	x22, [x20, #0x20]
000000000045bc8c	ldrsb	w8, [x22, #0x107]
000000000045bc90	tbnz	w8, #0x1f, 0x45bcac
000000000045bc94	add	x8, x22, #0xf0
000000000045bc98	ldr	q0, [x8]
000000000045bc9c	stur	q0, [x29, #-0xd0]
000000000045bca0	ldr	x8, [x8, #0x10]
000000000045bca4	stur	x8, [x29, #-0xc0]
000000000045bca8	b	0x45bcb8
000000000045bcac	ldp	x1, x2, [x22, #0xf0]
000000000045bcb0	sub	x0, x29, #0xd0
000000000045bcb4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
000000000045bcb8	ldursb	w8, [x29, #-0xb9]
000000000045bcbc	tbnz	w8, #0x1f, 0x45bcd4
000000000045bcc0	ldur	q0, [x29, #-0xd0]
000000000045bcc4	stur	q0, [x29, #-0xf0]
000000000045bcc8	ldur	x8, [x29, #-0xc0]
000000000045bccc	stur	x8, [x29, #-0xe0]
000000000045bcd0	b	0x45bce0
000000000045bcd4	ldp	x1, x2, [x29, #-0xd0]
000000000045bcd8	sub	x0, x29, #0xf0
000000000045bcdc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
000000000045bce0	add	x0, sp, #0x20
000000000045bce4	sub	x1, x29, #0xd0
000000000045bce8	adrp	x2, 442 ; 0x615000
000000000045bcec	add	x2, x2, #0x82 ; literal pool for: "("
000000000045bcf0	mov	w3, #0x0
000000000045bcf4	bl	0x5741ec ; symbol stub for: __ZN2cs11csTokenizerC1ERKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEEPKcj
000000000045bcf8	str	xzr, [sp, #0x280]
000000000045bcfc	str	xzr, [sp, #0x278]
000000000045bd00	str	xzr, [sp, #0x288]
000000000045bd04	add	x0, sp, #0x20
000000000045bd08	add	x1, sp, #0x278
000000000045bd0c	mov	x2, #0x0
000000000045bd10	mov	x3, #0x0
000000000045bd14	bl	0x5741d4 ; symbol stub for: __ZN2cs11csTokenizer4NextERNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEEPcS9_
000000000045bd18	ldrb	w8, [sp, #0x28f]
000000000045bd1c	sxtb	w9, w8
000000000045bd20	ldr	x10, [sp, #0x280]
000000000045bd24	cmp	w9, #0x0
000000000045bd28	csel	x8, x10, x8, lt
000000000045bd2c	cmp	x8, #0x1
000000000045bd30	b.ne	0x45bd44
000000000045bd34	sub	x0, x29, #0xf0
000000000045bd38	add	x1, sp, #0x278
000000000045bd3c	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
000000000045bd40	b	0x45bd70
000000000045bd44	bl	__ZN17LocatableServiceTI15NicknameServiceE10GetServiceEv
000000000045bd48	ldr	x8, [x0]
000000000045bd4c	ldr	x8, [x8, #0x38]
000000000045bd50	add	x1, sp, #0x278
000000000045bd54	mov	w2, #0x0
000000000045bd58	mov	x3, #0x0
000000000045bd5c	blr	x8
000000000045bd60	cbz	x0, 0x45bd70
000000000045bd64	add	x1, x0, #0x8
000000000045bd68	sub	x0, x29, #0xf0
000000000045bd6c	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
000000000045bd70	mov	w0, #0x50
000000000045bd74	bl	0x5759bc ; symbol stub for: __Znwm
000000000045bd78	mov	x23, x0
000000000045bd7c	mov	x1, x22
000000000045bd80	bl	__ZN13UndoTitleTextC1EP6CDText
000000000045bd84	ldr	x8, [x22]
000000000045bd88	ldr	x8, [x8, #0x1c8]
000000000045bd8c	mov	x0, x22
000000000045bd90	mov	x1, x23
000000000045bd94	mov	w2, #0x0
000000000045bd98	blr	x8
000000000045bd9c	sub	x0, x29, #0x80
000000000045bda0	sub	x1, x29, #0xf0
000000000045bda4	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_EENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE4findIS7_EENS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEERKT_
000000000045bda8	cmp	x27, x0
000000000045bdac	b.eq	0x45bdf0
000000000045bdb0	stur	x21, [x29, #-0x60]
000000000045bdb4	sub	x0, x29, #0x80
000000000045bdb8	sub	x1, x29, #0xf0
000000000045bdbc	sub	x3, x29, #0x60
000000000045bdc0	sub	x4, x29, #0x68
000000000045bdc4	adrp	x2, 543 ; 0x67a000
000000000045bdc8	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000045bdcc	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_EENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE25__emplace_unique_key_argsIS7_JRKNS_21piecewise_construct_tENS_5tupleIJRKS7_EEENSJ_IJEEEEEENS_4pairINS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
000000000045bdd0	ldrsb	w8, [x0, #0x4f]
000000000045bdd4	tbnz	w8, #0x1f, 0x45be48
000000000045bdd8	add	x8, x0, #0x38
000000000045bddc	ldr	q0, [x8]
000000000045bde0	str	q0, [sp, #0x260]
000000000045bde4	ldr	x8, [x8, #0x10]
000000000045bde8	str	x8, [sp, #0x270]
000000000045bdec	b	0x45be54
000000000045bdf0	sub	x0, x29, #0x98
000000000045bdf4	sub	x1, x29, #0xf0
000000000045bdf8	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_EENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE4findIS7_EENS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEERKT_
000000000045bdfc	ldr	x8, [sp, #0x18]
000000000045be00	cmp	x8, x0
000000000045be04	b.eq	0x45bfbc
000000000045be08	stur	x21, [x29, #-0x60]
000000000045be0c	sub	x0, x29, #0x98
000000000045be10	sub	x1, x29, #0xf0
000000000045be14	sub	x3, x29, #0x60
000000000045be18	sub	x4, x29, #0x68
000000000045be1c	adrp	x2, 543 ; 0x67a000
000000000045be20	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000045be24	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_EENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE25__emplace_unique_key_argsIS7_JRKNS_21piecewise_construct_tENS_5tupleIJRKS7_EEENSJ_IJEEEEEENS_4pairINS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
000000000045be28	ldrsb	w8, [x0, #0x4f]
000000000045be2c	tbnz	w8, #0x1f, 0x45c048
000000000045be30	add	x8, x0, #0x38
000000000045be34	ldr	q0, [x8]
000000000045be38	str	q0, [sp, #0x260]
000000000045be3c	ldr	x8, [x8, #0x10]
000000000045be40	str	x8, [sp, #0x270]
000000000045be44	b	0x45c054
000000000045be48	ldp	x1, x2, [x0, #0x38]
000000000045be4c	add	x0, sp, #0x260
000000000045be50	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
000000000045be54	ldurb	w8, [x29, #-0xb9]
000000000045be58	sxtb	w9, w8
000000000045be5c	ldur	x10, [x29, #-0xd0]
000000000045be60	cmp	w9, #0x0
000000000045be64	csel	x19, x10, x25, lt
000000000045be68	ldurb	w9, [x29, #-0xd9]
000000000045be6c	sxtb	w10, w9
000000000045be70	ldp	x11, x12, [x29, #-0xf0]
000000000045be74	cmp	w10, #0x0
000000000045be78	csel	x24, x11, x21, lt
000000000045be7c	csel	x23, x12, x9, lt
000000000045be80	cbz	x23, 0x45bea8
000000000045be84	sxtb	w9, w8
000000000045be88	ldur	x10, [x29, #-0xc8]
000000000045be8c	cmp	w9, #0x0
000000000045be90	csel	x8, x10, x8, lt
000000000045be94	add	x21, x19, x8
000000000045be98	cmp	x8, x23
000000000045be9c	b.ge	0x45beb0
000000000045bea0	mov	x26, x21
000000000045bea4	b	0x45befc
000000000045bea8	mov	x1, #0x0
000000000045beac	b	0x45bf08
000000000045beb0	ldrsb	w25, [x24]
000000000045beb4	mov	x0, x19
000000000045beb8	sub	x8, x8, x23
000000000045bebc	adds	x2, x8, #0x1
000000000045bec0	b.hs	0x45bef4
000000000045bec4	mov	x1, x25
000000000045bec8	bl	0x575e78 ; symbol stub for: _memchr
000000000045becc	cbz	x0, 0x45bef4
000000000045bed0	mov	x26, x0
000000000045bed4	mov	x1, x24
000000000045bed8	mov	x2, x23
000000000045bedc	bl	0x575e84 ; symbol stub for: _memcmp
000000000045bee0	cbz	w0, 0x45bef8
000000000045bee4	add	x0, x26, #0x1
000000000045bee8	sub	x8, x21, x0
000000000045beec	cmp	x8, x23
000000000045bef0	b.ge	0x45beb8
000000000045bef4	mov	x26, x21
000000000045bef8	sub	x25, x29, #0xd0
000000000045befc	sub	x8, x26, x19
000000000045bf00	cmp	x26, x21
000000000045bf04	csinv	x1, x8, xzr, ne
000000000045bf08	ldrb	w8, [sp, #0x277]
000000000045bf0c	sxtb	w9, w8
000000000045bf10	ldr	x10, [sp, #0x260]
; ... (truncated 274 instructions)
```

### `SequenceHandler::ToggleExpansion(CDAtom&)`

- **符号原名**：`__ZN15SequenceHandler15ToggleExpansionER6CDAtom`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：504 行

```asm
0000000000456088	stp	x28, x27, [sp, #-0x60]!
000000000045608c	stp	x26, x25, [sp, #0x10]
0000000000456090	stp	x24, x23, [sp, #0x20]
0000000000456094	stp	x22, x21, [sp, #0x30]
0000000000456098	stp	x20, x19, [sp, #0x40]
000000000045609c	stp	x29, x30, [sp, #0x50]
00000000004560a0	add	x29, sp, #0x50
00000000004560a4	sub	sp, sp, #0x3d0
00000000004560a8	mov	x20, x1
00000000004560ac	mov	x19, x0
00000000004560b0	ldr	x8, [x0, #0x20]
00000000004560b4	cmp	x8, #0x1
00000000004560b8	b.ne	0x4560c8
00000000004560bc	ldr	x8, [x19, #0x10]
00000000004560c0	ldr	x26, [x8, #0x20]
00000000004560c4	b	0x4560cc
00000000004560c8	mov	x26, #0x0
00000000004560cc	add	x8, sp, #0x40
00000000004560d0	mov	x0, x20
00000000004560d4	bl	__ZN12_GLOBAL__N_120GetNetPositionOfAtomER6CDAtom
00000000004560d8	mov	x0, x20
00000000004560dc	mov	w1, #0x2
00000000004560e0	bl	__ZN12_GLOBAL__N_124GetAtomAtSpecifiedRGroupERK6CDAtomi
00000000004560e4	mov	x21, x0
00000000004560e8	str	x0, [sp, #0x38]
00000000004560ec	cbnz	x0, 0x456104
00000000004560f0	mov	x0, x20
00000000004560f4	mov	w1, #0x1
00000000004560f8	bl	__ZN12_GLOBAL__N_124GetAtomAtSpecifiedRGroupERK6CDAtomi
00000000004560fc	mov	x21, x0
0000000000456100	str	x0, [sp, #0x38]
0000000000456104	mov	x0, x20
0000000000456108	mov	w1, #0x2
000000000045610c	bl	__ZNK6CDAtom30GetExternalBondByAttachmentNumEj
0000000000456110	cbz	x0, 0x45612c
0000000000456114	ldp	x8, x9, [x0, #0xf0]
0000000000456118	cmp	x9, x20
000000000045611c	csel	x10, x8, xzr, eq
0000000000456120	cmp	x8, x20
0000000000456124	csel	x21, x9, x10, eq
0000000000456128	str	x21, [sp, #0x38]
000000000045612c	cbz	x21, 0x456150
0000000000456130	mov	x0, x21
0000000000456134	bl	__ZNK6CDAtom10IsTerminusEv
0000000000456138	tbnz	w0, #0x0, 0x456148
000000000045613c	mov	x0, x21
0000000000456140	bl	__ZNK6CDAtom16IsUnlinkedBranchEv
0000000000456144	cbz	w0, 0x456180
0000000000456148	mov	w21, #0x1
000000000045614c	b	0x456184
0000000000456150	mov	x0, x20
0000000000456154	mov	w1, #0x1
0000000000456158	bl	__ZNK6CDAtom30GetExternalBondByAttachmentNumEj
000000000045615c	cbz	x0, 0x456180
0000000000456160	ldp	x8, x9, [x0, #0xf0]
0000000000456164	cmp	x9, x20
0000000000456168	csel	x10, x8, xzr, eq
000000000045616c	cmp	x8, x20
0000000000456170	csel	x21, x9, x10, eq
0000000000456174	str	x21, [sp, #0x38]
0000000000456178	cbnz	x21, 0x456130
000000000045617c	b	0x456184
0000000000456180	mov	w21, #0x0
0000000000456184	mov	x0, x20
0000000000456188	bl	__ZNK6CDAtom18GetExpandedResidueEv
000000000045618c	mov	x24, x0
0000000000456190	cbz	x0, 0x4561b8
0000000000456194	mov	x0, x24
0000000000456198	mov	w1, #0x1
000000000045619c	bl	__ZNK18CDChemicalProperty15GetExternalBondEj
00000000004561a0	mov	x22, x0
00000000004561a4	mov	x0, x24
00000000004561a8	mov	w1, #0x2
00000000004561ac	bl	__ZNK18CDChemicalProperty15GetExternalBondEj
00000000004561b0	mov	x23, x0
00000000004561b4	b	0x4561c0
00000000004561b8	mov	x23, #0x0
00000000004561bc	mov	x22, #0x0
00000000004561c0	add	x8, sp, #0x20
00000000004561c4	stp	xzr, xzr, [sp, #0x28]
00000000004561c8	add	x27, x8, #0x8
00000000004561cc	str	x27, [sp, #0x20]
00000000004561d0	mov	x0, x20
00000000004561d4	bl	__ZNK6CDAtom18GetExpandedResidueEv
00000000004561d8	cbz	x0, 0x4562b0
00000000004561dc	ldr	x1, [x20, #0x70]
00000000004561e0	add	x2, x0, #0x10
00000000004561e4	add	x0, sp, #0x170
00000000004561e8	mov	w3, #0x0
00000000004561ec	bl	__ZN14CdSetSelectionC2EPK4PageRK11CDObjectSetI8CDObjectEb
00000000004561f0	mov	w8, #0x1
00000000004561f4	strb	w8, [sp, #0x80]
00000000004561f8	add	x8, sp, #0x80
00000000004561fc	add	x25, x8, #0x8
0000000000456200	stp	xzr, xzr, [sp, #0x90]
0000000000456204	add	x8, x8, #0x10
0000000000456208	str	x8, [sp, #0x88]
000000000045620c	add	x0, sp, #0x80
0000000000456210	mov	w1, #0x0
0000000000456214	bl	__ZN15LabelContracter23SetLassoExpandedObjectsEb
0000000000456218	add	x0, sp, #0x80
000000000045621c	add	x1, sp, #0x170
0000000000456220	bl	__ZN15LabelContracter16ContractResiduesERK11CdSelection
0000000000456224	add	x0, sp, #0x20
0000000000456228	mov	x1, x25
000000000045622c	bl	__ZN5CDSetI6CDAtom16CDInstanceIDLessIS0_EE5UnionERKS3_
0000000000456230	ldr	x1, [sp, #0x90]
0000000000456234	mov	x0, x25
0000000000456238	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000045623c	adrp	x8, 553 ; 0x67f000
0000000000456240	add	x8, x8, #0x120
0000000000456244	add	x8, x8, #0x10
0000000000456248	str	x8, [sp, #0x170]
000000000045624c	add	x8, sp, #0x170
0000000000456250	add	x0, x8, #0x238
0000000000456254	ldr	x1, [sp, #0x3b0]
0000000000456258	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000045625c	add	x0, sp, #0x170
0000000000456260	bl	__ZN11CdSelectionD2Ev
0000000000456264	cbz	x24, 0x4563c4
0000000000456268	cbz	x23, 0x456460
000000000045626c	mov	x21, x23
0000000000456270	ldr	x8, [x21, #0xf0]!
0000000000456274	str	x8, [sp, #0x170]
0000000000456278	cbz	x8, 0x456290
000000000045627c	add	x0, sp, #0x20
0000000000456280	add	x1, sp, #0x170
0000000000456284	bl	__ZNKSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE4findIPKS1_EENS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEERKT_
0000000000456288	cmp	x27, x0
000000000045628c	b.ne	0x4564ac
0000000000456290	ldr	x8, [x23, #0xf8]!
0000000000456294	str	x8, [sp, #0x170]
0000000000456298	cbz	x8, 0x45656c
000000000045629c	add	x0, sp, #0x20
00000000004562a0	add	x1, sp, #0x170
00000000004562a4	bl	__ZNKSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE4findIPKS1_EENS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEERKT_
00000000004562a8	mov	x21, x23
00000000004562ac	b	0x4564a4
00000000004562b0	adrp	x25, 694 ; 0x70c000
00000000004562b4	add	x25, x25, #0x768
00000000004562b8	ldrh	w8, [x25]
00000000004562bc	add	w8, w8, #0x1
00000000004562c0	strh	w8, [x25]
00000000004562c4	mov	x8, #0x101
00000000004562c8	movk	x8, #0x1, lsl #16
00000000004562cc	movk	x8, #0xa831, lsl #32
00000000004562d0	movk	x8, #0x1722, lsl #48
00000000004562d4	str	x8, [sp, #0x80]
00000000004562d8	strb	wzr, [sp, #0x88]
00000000004562dc	add	x28, sp, #0x80
00000000004562e0	add	x8, x28, #0x18
00000000004562e4	stp	x8, xzr, [sp, #0x90]
00000000004562e8	add	x8, x28, #0x30
00000000004562ec	stp	xzr, xzr, [sp, #0xb0]
00000000004562f0	stp	xzr, x8, [sp, #0xa0]
00000000004562f4	add	x8, x28, #0x50
00000000004562f8	stp	xzr, xzr, [sp, #0xd0]
00000000004562fc	stp	xzr, x8, [sp, #0xc0]
0000000000456300	add	x8, x28, #0x68
0000000000456304	stp	x8, xzr, [sp, #0xe0]
0000000000456308	add	x8, x28, #0x80
000000000045630c	stp	xzr, xzr, [sp, #0x100]
0000000000456310	stp	xzr, x8, [sp, #0xf0]
0000000000456314	add	x8, x28, #0x98
0000000000456318	stp	x8, xzr, [sp, #0x110]
000000000045631c	stp	xzr, xzr, [sp, #0x120]
0000000000456320	add	x8, x28, #0xb8
0000000000456324	stp	x8, xzr, [sp, #0x130]
0000000000456328	stp	xzr, xzr, [sp, #0x140]
000000000045632c	add	x8, x28, #0xd8
0000000000456330	stp	xzr, xzr, [sp, #0x158]
0000000000456334	str	x8, [sp, #0x150]
0000000000456338	strb	wzr, [sp, #0x168]
000000000045633c	add	x0, sp, #0x80
0000000000456340	mov	w1, #0x0
0000000000456344	bl	__ZN13LabelExpander23SetLassoExpandedObjectsEb
0000000000456348	add	x0, sp, #0x170
000000000045634c	mov	x1, x20
0000000000456350	bl	__ZN16CdSpecificObjectC1EPK8CDObject
0000000000456354	add	x0, sp, #0x80
0000000000456358	add	x1, sp, #0x170
000000000045635c	bl	__ZN13LabelExpander12ExpandLabelsERK11CdSelection
0000000000456360	add	x0, sp, #0x170
0000000000456364	bl	__ZN11CdSelectionD2Ev
0000000000456368	ldr	x8, [x20, #0x70]
000000000045636c	cbz	x8, 0x456674
0000000000456370	ldr	x0, [x8, #0x8]
0000000000456374	cbz	x0, 0x4566d8
0000000000456378	ldr	x8, [x0]
000000000045637c	ldr	x8, [x8, #0xa8]
0000000000456380	mov	w1, #0xe8
0000000000456384	blr	x8
0000000000456388	add	x1, x28, #0x78
000000000045638c	add	x0, sp, #0x170
0000000000456390	bl	__ZNSt3__13setIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEEC2B8ue170006ERKS7_
0000000000456394	add	x0, sp, #0x20
0000000000456398	add	x1, sp, #0x170
000000000045639c	bl	__ZN11CDObjectSetI6CDAtomE5UnionERKS_I8CDObjectE
00000000004563a0	ldr	x1, [sp, #0x178]
00000000004563a4	add	x0, sp, #0x170
00000000004563a8	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000004563ac	add	x0, sp, #0x80
00000000004563b0	bl	__ZN13LabelExpanderD2Ev
00000000004563b4	ldrh	w8, [x25]
00000000004563b8	sub	w8, w8, #0x1
00000000004563bc	strh	w8, [x25]
00000000004563c0	cbnz	x24, 0x456268
00000000004563c4	ldr	x24, [sp, #0x20]
00000000004563c8	cmp	x24, x27
00000000004563cc	b.eq	0x45656c
00000000004563d0	ldr	x23, [x24, #0x20]
00000000004563d4	mov	x0, x23
00000000004563d8	bl	__ZNK6CDAtom18GetExpandedResidueEv
00000000004563dc	ldr	x8, [sp, #0x38]
00000000004563e0	cmp	x0, #0x0
00000000004563e4	ccmp	x8, #0x0, #0x4, ne
00000000004563e8	b.eq	0x456424
00000000004563ec	add	x2, sp, #0x38
00000000004563f0	mov	x0, x23
00000000004563f4	mov	w1, #0x2
00000000004563f8	mov	x3, x21
00000000004563fc	bl	__ZN12_GLOBAL__N_136GetAtomWithAdjacentAtSpecifiedRGroupEP6CDAtomiRS1_b
0000000000456400	mov	x22, x0
0000000000456404	cbnz	x0, 0x4564b4
0000000000456408	add	x2, sp, #0x38
000000000045640c	mov	x0, x23
0000000000456410	mov	w1, #0x1
0000000000456414	mov	x3, x21
0000000000456418	bl	__ZN12_GLOBAL__N_136GetAtomWithAdjacentAtSpecifiedRGroupEP6CDAtomiRS1_b
000000000045641c	mov	x22, x0
0000000000456420	cbnz	x0, 0x4564b4
0000000000456424	ldr	x9, [x24, #0x8]
0000000000456428	cbz	x9, 0x45643c
000000000045642c	mov	x8, x9
0000000000456430	ldr	x9, [x9]
0000000000456434	cbnz	x9, 0x45642c
0000000000456438	b	0x456450
000000000045643c	ldr	x8, [x24, #0x10]
0000000000456440	ldr	x9, [x8]
0000000000456444	cmp	x9, x24
0000000000456448	mov	x24, x8
000000000045644c	b.ne	0x45643c
0000000000456450	mov	x24, x8
0000000000456454	cmp	x8, x27
0000000000456458	b.ne	0x4563d0
000000000045645c	b	0x45656c
0000000000456460	cbz	x22, 0x456570
0000000000456464	mov	x21, x22
0000000000456468	ldr	x8, [x21, #0xf8]!
000000000045646c	str	x8, [sp, #0x170]
; ... (truncated 254 instructions)
```

### `SequenceHandler::ReplaceHELMMonomer(cceMonomer const&)`

- **符号原名**：`__ZN15SequenceHandler18ReplaceHELMMonomerERK10cceMonomer`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：421 行

```asm
0000000000459204	stp	x28, x27, [sp, #-0x60]!
0000000000459208	stp	x26, x25, [sp, #0x10]
000000000045920c	stp	x24, x23, [sp, #0x20]
0000000000459210	stp	x22, x21, [sp, #0x30]
0000000000459214	stp	x20, x19, [sp, #0x40]
0000000000459218	stp	x29, x30, [sp, #0x50]
000000000045921c	add	x29, sp, #0x50
0000000000459220	sub	sp, sp, #0x1a0
0000000000459224	mov	x23, x1
0000000000459228	mov	x24, x0
000000000045922c	mov	x19, x8
0000000000459230	adrp	x8, 545 ; 0x67a000
0000000000459234	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
0000000000459238	ldr	x8, [x8]
000000000045923c	stur	x8, [x29, #-0x60]
0000000000459240	str	wzr, [x19]
0000000000459244	mov	x20, x19
0000000000459248	str	xzr, [x20, #0x8]!
000000000045924c	stp	xzr, xzr, [x19, #0x10]
0000000000459250	bl	__Z14GetCurrentToolv
0000000000459254	mov	x21, x0
0000000000459258	str	w0, [sp, #0xa8]
000000000045925c	bl	__Z21GetCurrentToolSubTypev
0000000000459260	mov	x22, x0
0000000000459264	strh	w0, [sp, #0xac]
0000000000459268	mov	w0, #0x3
000000000045926c	mov	w1, #0x1
0000000000459270	bl	__Z24SetCurrentToolAndSubType6ToolIDs
0000000000459274	add	x8, sp, #0x90
0000000000459278	add	x25, x8, #0x8
000000000045927c	stp	xzr, xzr, [sp, #0x98]
0000000000459280	str	x25, [sp, #0x90]
0000000000459284	ldr	x8, [x24, #0x20]
0000000000459288	cmp	x8, #0x1
000000000045928c	b.ne	0x4592bc
0000000000459290	ldr	x8, [x24, #0x10]
0000000000459294	ldr	x1, [x8, #0x20]
0000000000459298	str	x1, [sp, #0xc8]
000000000045929c	mov	x0, x24
00000000004592a0	mov	x2, x23
00000000004592a4	bl	__ZNK15SequenceHandler21ReplaceMonomerForAtomER6CDAtomRK10cceMonomer
00000000004592a8	add	x0, sp, #0x90
00000000004592ac	add	x1, sp, #0xc8
00000000004592b0	add	x2, sp, #0xc8
00000000004592b4	bl	__ZNSt3__16__treeIP6CDAtomNS_4lessIS2_EENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
00000000004592b8	b	0x45962c
00000000004592bc	add	x8, sp, #0x78
00000000004592c0	add	x26, x8, #0x8
00000000004592c4	stp	xzr, xzr, [sp, #0x80]
00000000004592c8	str	x26, [sp, #0x78]
00000000004592cc	ldr	x28, [x24, #0x10]
00000000004592d0	add	x27, x24, #0x18
00000000004592d4	cmp	x28, x27
00000000004592d8	b.eq	0x459620
00000000004592dc	ldr	x1, [x28, #0x20]
00000000004592e0	str	x1, [sp, #0xc8]
00000000004592e4	mov	x0, x24
00000000004592e8	mov	x2, x23
00000000004592ec	bl	__ZNK15SequenceHandler21ReplaceMonomerForAtomER6CDAtomRK10cceMonomer
00000000004592f0	add	x0, sp, #0x90
00000000004592f4	add	x1, sp, #0xc8
00000000004592f8	add	x2, sp, #0xc8
00000000004592fc	bl	__ZNSt3__16__treeIP6CDAtomNS_4lessIS2_EENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
0000000000459300	ldr	x9, [x28, #0x8]
0000000000459304	cbz	x9, 0x459318
0000000000459308	mov	x8, x9
000000000045930c	ldr	x9, [x9]
0000000000459310	cbnz	x9, 0x459308
0000000000459314	b	0x45932c
0000000000459318	ldr	x8, [x28, #0x10]
000000000045931c	ldr	x9, [x8]
0000000000459320	cmp	x9, x28
0000000000459324	mov	x28, x8
0000000000459328	b.ne	0x459318
000000000045932c	mov	x28, x8
0000000000459330	cmp	x8, x27
0000000000459334	b.ne	0x4592dc
0000000000459338	b	0x459358
000000000045933c	bl	0x5759f8 ; symbol stub for: ___cxa_begin_catch
0000000000459340	add	x0, sp, #0x78
0000000000459344	add	x1, sp, #0xc8
0000000000459348	add	x2, sp, #0xc8
000000000045934c	bl	__ZNSt3__16__treeIP6CDAtomNS_4lessIS2_EENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
0000000000459350	bl	0x575a04 ; symbol stub for: ___cxa_end_catch
0000000000459354	b	0x459300
0000000000459358	ldr	x8, [sp, #0x88]
000000000045935c	cbz	x8, 0x459620
0000000000459360	add	x8, sp, #0x60
0000000000459364	add	x24, x8, #0x8
0000000000459368	stp	xzr, xzr, [sp, #0x68]
000000000045936c	str	x24, [sp, #0x60]
0000000000459370	ldr	x27, [sp, #0x78]
0000000000459374	cmp	x27, x26
0000000000459378	b.eq	0x4593f0
000000000045937c	add	x8, sp, #0xc8
0000000000459380	add	x23, x8, #0x8
0000000000459384	ldr	x0, [x27, #0x20]
0000000000459388	add	x8, sp, #0xc8
000000000045938c	bl	__ZNK6CDAtom18GetMonomerTemplateEv
0000000000459390	ldr	x0, [sp, #0xc8]
0000000000459394	bl	0x574f00 ; symbol stub for: __ZNK18cceMonomerTemplate9GetSymbolEv
0000000000459398	mov	x1, x0
000000000045939c	add	x0, sp, #0x60
00000000004593a0	mov	x2, x1
00000000004593a4	bl	__ZNSt3__16__treeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_4lessIS6_EENS4_IS6_EEE25__emplace_unique_key_argsIS6_JRKS6_EEENS_4pairINS_15__tree_iteratorIS6_PNS_11__tree_nodeIS6_PvEElEEbEERKT_DpOT0_
00000000004593a8	mov	x0, x23
00000000004593ac	bl	__ZN5boost6detail12shared_countD2Ev
00000000004593b0	ldr	x9, [x27, #0x8]
00000000004593b4	cbz	x9, 0x4593c8
00000000004593b8	mov	x8, x9
00000000004593bc	ldr	x9, [x9]
00000000004593c0	cbnz	x9, 0x4593b8
00000000004593c4	b	0x4593dc
00000000004593c8	ldr	x8, [x27, #0x10]
00000000004593cc	ldr	x9, [x8]
00000000004593d0	cmp	x9, x27
00000000004593d4	mov	x27, x8
00000000004593d8	b.ne	0x4593c8
00000000004593dc	mov	x27, x8
00000000004593e0	cmp	x8, x26
00000000004593e4	b.ne	0x459384
00000000004593e8	ldr	x8, [sp, #0x60]
00000000004593ec	b	0x4593f4
00000000004593f0	mov	x8, x24
00000000004593f4	ldrsb	w9, [x8, #0x37]
00000000004593f8	tbnz	w9, #0x1f, 0x459414
00000000004593fc	add	x9, x8, #0x20
0000000000459400	ldr	q0, [x9]
0000000000459404	str	q0, [sp, #0x40]
0000000000459408	ldr	x9, [x9, #0x10]
000000000045940c	str	x9, [sp, #0x50]
0000000000459410	b	0x459424
0000000000459414	ldp	x1, x2, [x8, #0x20]
0000000000459418	add	x0, sp, #0x40
000000000045941c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
0000000000459420	ldr	x8, [sp, #0x60]
0000000000459424	ldr	x9, [x8, #0x8]
0000000000459428	cbz	x9, 0x45943c
000000000045942c	mov	x26, x9
0000000000459430	ldr	x9, [x9]
0000000000459434	cbnz	x9, 0x45942c
0000000000459438	b	0x459450
000000000045943c	ldr	x26, [x8, #0x10]
0000000000459440	ldr	x9, [x26]
0000000000459444	cmp	x9, x8
0000000000459448	mov	x8, x26
000000000045944c	b.ne	0x45943c
0000000000459450	cmp	x26, x24
0000000000459454	b.eq	0x4594cc
0000000000459458	adrp	x23, 446 ; 0x617000
000000000045945c	add	x23, x23, #0x930 ; literal pool for: ", "
0000000000459460	add	x0, sp, #0x40
0000000000459464	mov	x1, x23
0000000000459468	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
000000000045946c	mov	x8, x26
0000000000459470	ldr	x9, [x8, #0x20]!
0000000000459474	ldrb	w10, [x8, #0x17]
0000000000459478	sxtb	w11, w10
000000000045947c	ldr	x12, [x8, #0x8]
0000000000459480	cmp	w11, #0x0
0000000000459484	csel	x1, x9, x8, lt
0000000000459488	csel	x2, x12, x10, lt
000000000045948c	add	x0, sp, #0x40
0000000000459490	bl	0x575494 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
0000000000459494	ldr	x9, [x26, #0x8]
0000000000459498	cbz	x9, 0x4594ac
000000000045949c	mov	x8, x9
00000000004594a0	ldr	x9, [x9]
00000000004594a4	cbnz	x9, 0x45949c
00000000004594a8	b	0x4594c0
00000000004594ac	ldr	x8, [x26, #0x10]
00000000004594b0	ldr	x9, [x8]
00000000004594b4	cmp	x9, x26
00000000004594b8	mov	x26, x8
00000000004594bc	b.ne	0x4594ac
00000000004594c0	mov	x26, x8
00000000004594c4	cmp	x8, x24
00000000004594c8	b.ne	0x459460
00000000004594cc	adrp	x1, 443 ; 0x614000
00000000004594d0	add	x1, x1, #0xcff ; literal pool for: ""
00000000004594d4	add	x0, sp, #0x28
00000000004594d8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000004594dc	ldr	x8, [sp, #0x88]
00000000004594e0	cmp	x8, #0x2
00000000004594e4	b.lo	0x4594f8
00000000004594e8	adrp	x1, 444 ; 0x615000
00000000004594ec	add	x1, x1, #0x698 ; literal pool for: "s"
00000000004594f0	add	x0, sp, #0x28
00000000004594f4	bl	0x5754ac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
00000000004594f8	adrp	x1, 474 ; 0x633000
00000000004594fc	add	x1, x1, #0xeec ; literal pool for: "Unable to replace %d monomer%s (%s)"
0000000000459500	add	x0, sp, #0xc8
0000000000459504	bl	__ZN5boost12basic_formatIcNSt3__111char_traitsIcEENS1_9allocatorIcEEEC2EPKc
0000000000459508	ldr	x8, [sp, #0x88]
000000000045950c	str	x8, [sp, #0x8]
0000000000459510	adrp	x8, 544 ; 0x679000
0000000000459514	ldr	x8, [x8, #0x820] ; literal pool symbol address: __ZN5boost2io6detail13call_put_headIcNSt3__111char_traitsIcEEKmEEvRNS3_13basic_ostreamIT_T0_EEPKv
0000000000459518	add	x9, sp, #0x8
000000000045951c	stp	x9, x8, [sp, #0xb0]
0000000000459520	adrp	x8, 544 ; 0x679000
0000000000459524	ldr	x8, [x8, #0x850] ; literal pool symbol address: __ZN5boost2io6detail13call_put_lastIcNSt3__111char_traitsIcEEKmEEvRNS3_13basic_ostreamIT_T0_EEPKv
0000000000459528	str	x8, [sp, #0xc0]
000000000045952c	add	x0, sp, #0xc8
0000000000459530	add	x1, sp, #0xb0
0000000000459534	bl	__ZN5boost2io6detail9feed_implIcNSt3__111char_traitsIcEENS3_9allocatorIcEERKNS1_10put_holderIcS5_EEEERNS_12basic_formatIT_T0_T1_EESH_T2_
0000000000459538	adrp	x23, 544 ; 0x679000
000000000045953c	ldr	x23, [x23, #0x828] ; literal pool symbol address: __ZN5boost2io6detail13call_put_headIcNSt3__111char_traitsIcEENS3_12basic_stringIcS5_NS3_9allocatorIcEEEEEEvRNS3_13basic_ostreamIT_T0_EEPKv
0000000000459540	add	x8, sp, #0x28
0000000000459544	stp	x8, x23, [sp, #0xb0]
0000000000459548	adrp	x24, 544 ; 0x679000
000000000045954c	ldr	x24, [x24, #0x858] ; literal pool symbol address: __ZN5boost2io6detail13call_put_lastIcNSt3__111char_traitsIcEENS3_12basic_stringIcS5_NS3_9allocatorIcEEEEEEvRNS3_13basic_ostreamIT_T0_EEPKv
0000000000459550	str	x24, [sp, #0xc0]
0000000000459554	add	x1, sp, #0xb0
0000000000459558	bl	__ZN5boost2io6detail9feed_implIcNSt3__111char_traitsIcEENS3_9allocatorIcEERKNS1_10put_holderIcS5_EEEERNS_12basic_formatIT_T0_T1_EESH_T2_
000000000045955c	add	x8, sp, #0x40
0000000000459560	stp	x8, x23, [sp, #0xb0]
0000000000459564	str	x24, [sp, #0xc0]
0000000000459568	add	x1, sp, #0xb0
000000000045956c	bl	__ZN5boost2io6detail9feed_implIcNSt3__111char_traitsIcEENS3_9allocatorIcEERKNS1_10put_holderIcS5_EEEERNS_12basic_formatIT_T0_T1_EESH_T2_
0000000000459570	add	x8, sp, #0x10
0000000000459574	bl	__ZNK5boost12basic_formatIcNSt3__111char_traitsIcEENS1_9allocatorIcEEE3strEv
0000000000459578	ldrb	w8, [sp, #0x180]
000000000045957c	cbz	w8, 0x459590
0000000000459580	add	x8, sp, #0xc8
0000000000459584	add	x0, x8, #0xc0
0000000000459588	bl	0x575884 ; symbol stub for: __ZNSt3__16localeD1Ev
000000000045958c	strb	wzr, [sp, #0x180]
0000000000459590	add	x8, sp, #0xc8
0000000000459594	add	x0, x8, #0x60
0000000000459598	bl	__ZN5boost2io18basic_altstringbufIcNSt3__111char_traitsIcEENS2_9allocatorIcEEED2Ev
000000000045959c	ldrsb	w8, [sp, #0x11f]
00000000004595a0	tbz	w8, #0x1f, 0x4595ac
00000000004595a4	ldr	x0, [sp, #0x108]
00000000004595a8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004595ac	ldr	x0, [sp, #0xe0]
00000000004595b0	cbz	x0, 0x4595b8
00000000004595b4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004595b8	add	x8, sp, #0xc8
00000000004595bc	str	x8, [sp, #0xb0]
00000000004595c0	add	x0, sp, #0xb0
00000000004595c4	bl	__ZNSt3__16vectorIN5boost2io6detail11format_itemIcNS_11char_traitsIcEENS_9allocatorIcEEEENS7_IS9_EEE16__destroy_vectorclB8ue170006Ev
00000000004595c8	ldr	x8, [sp, #0xa0]
00000000004595cc	cbz	x8, 0x459758
00000000004595d0	mov	w8, #0x2
00000000004595d4	str	w8, [x19]
00000000004595d8	add	x1, sp, #0x10
00000000004595dc	mov	x0, x20
00000000004595e0	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000004595e4	ldrsb	w8, [sp, #0x27]
00000000004595e8	tbz	w8, #0x1f, 0x4595f4
; ... (truncated 171 instructions)
```

### `SequenceHandler::AttachTerminusToResidue(CDAtom&, cceMonomerTemplateAttachment const&) const`

- **符号原名**：`__ZNK15SequenceHandler23AttachTerminusToResidueER6CDAtomRK28cceMonomerTemplateAttachment`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：319 行

```asm
000000000045a888	sub	sp, sp, #0x170
000000000045a88c	stp	x28, x27, [sp, #0x110]
000000000045a890	stp	x26, x25, [sp, #0x120]
000000000045a894	stp	x24, x23, [sp, #0x130]
000000000045a898	stp	x22, x21, [sp, #0x140]
000000000045a89c	stp	x20, x19, [sp, #0x150]
000000000045a8a0	stp	x29, x30, [sp, #0x160]
000000000045a8a4	add	x29, sp, #0x160
000000000045a8a8	mov	x20, x2
000000000045a8ac	mov	x21, x1
000000000045a8b0	mov	x19, x0
000000000045a8b4	sub	x26, x29, #0x60
000000000045a8b8	sub	x8, x29, #0x60
000000000045a8bc	mov	x0, x1
000000000045a8c0	bl	__ZNK6CDAtom18GetMonomerTemplateEv
000000000045a8c4	ldur	x8, [x29, #-0x60]
000000000045a8c8	cbz	x8, 0x45ac9c
000000000045a8cc	add	x1, x20, #0x8
000000000045a8d0	mov	x22, sp
000000000045a8d4	mov	x0, sp
000000000045a8d8	sub	x4, x29, #0x78
000000000045a8dc	mov	w2, #0x1
000000000045a8e0	mov	x3, #-0x1
000000000045a8e4	bl	0x575548 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2ERKS5_mmRKS4_
000000000045a8e8	ldrsb	w8, [sp, #0x17]
000000000045a8ec	ldr	x9, [sp]
000000000045a8f0	cmp	w8, #0x0
000000000045a8f4	csel	x0, x9, x22, lt
000000000045a8f8	bl	0x5741a4 ; symbol stub for: __ZN2cs10csStrToIntEPKc
000000000045a8fc	mov	x23, x0
000000000045a900	ldrsb	w8, [sp, #0x17]
000000000045a904	tbz	w8, #0x1f, 0x45a910
000000000045a908	ldr	x0, [sp]
000000000045a90c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000045a910	ldr	x8, [x19, #0x20]
000000000045a914	cmp	x8, #0x1
000000000045a918	b.ne	0x45a928
000000000045a91c	ldr	x8, [x19, #0x10]
000000000045a920	ldr	x25, [x8, #0x20]
000000000045a924	b	0x45a92c
000000000045a928	mov	x25, #0x0
000000000045a92c	ldur	x0, [x29, #-0x60]
000000000045a930	bl	0x574e64 ; symbol stub for: __ZNK18cceMonomerTemplate14GetPolymerTypeEv
000000000045a934	mov	x22, x0
000000000045a938	ldur	x0, [x29, #-0x60]
000000000045a93c	bl	0x574e58 ; symbol stub for: __ZNK18cceMonomerTemplate14GetMonomerTypeEv
000000000045a940	sxtw	x8, w23
000000000045a944	sub	x8, x8, #0x1
000000000045a948	cmp	x8, #0x2
000000000045a94c	mov	w8, #0x7f
000000000045a950	mov	w9, #0x7c
000000000045a954	csel	w9, w9, w8, lo
000000000045a958	cmp	w0, #0x4
000000000045a95c	ccmp	w22, #0x10, #0x4, ne
000000000045a960	mov	w10, #0x20
000000000045a964	ccmp	w22, w10, #0x4, ne
000000000045a968	csel	w24, w8, w9, eq
000000000045a96c	cbnz	x25, 0x45a99c
000000000045a970	cmp	w23, #0x1
000000000045a974	b.ne	0x45a99c
000000000045a978	ldur	x0, [x29, #-0x60]
000000000045a97c	bl	0x574e64 ; symbol stub for: __ZNK18cceMonomerTemplate14GetPolymerTypeEv
000000000045a980	cmp	w0, #0x8
000000000045a984	b.ne	0x45a99c
000000000045a988	ldur	x0, [x29, #-0x60]
000000000045a98c	bl	0x574e58 ; symbol stub for: __ZNK18cceMonomerTemplate14GetMonomerTypeEv
000000000045a990	mov	w8, #0x7c
000000000045a994	cmp	w0, #0x4
000000000045a998	csel	w24, w8, w24, eq
000000000045a99c	ldr	x8, [x21]
000000000045a9a0	ldr	x9, [x8, #0x1f8]
000000000045a9a4	sub	x8, x29, #0x78
000000000045a9a8	mov	x0, x21
000000000045a9ac	blr	x9
000000000045a9b0	cmp	w24, #0x7c
000000000045a9b4	b.ne	0x45aa10
000000000045a9b8	ldr	x0, [x19, #0x8]
000000000045a9bc	mov	w1, #0x805
000000000045a9c0	bl	__ZNK12DocumentBase14GetDrawSettingE10CDXDatumID
000000000045a9c4	bl	__ZNK9CDVariant8AsDoubleEv
000000000045a9c8	adrp	x8, 305 ; 0x58b000
000000000045a9cc	ldr	d1, [x8, #0x568]
000000000045a9d0	fmul	d0, d0, d1
000000000045a9d4	cmp	w23, #0x1
000000000045a9d8	b.eq	0x45a9f0
000000000045a9dc	cmp	w23, #0x2
000000000045a9e0	b.ne	0x45aa10
000000000045a9e4	ldur	d1, [x29, #-0x78]
000000000045a9e8	fadd	d0, d0, d1
000000000045a9ec	b	0x45a9f8
000000000045a9f0	ldur	d1, [x29, #-0x78]
000000000045a9f4	fsub	d0, d1, d0
000000000045a9f8	sub	x8, x29, #0x78
000000000045a9fc	stur	d0, [x29, #-0x78]
000000000045aa00	ldur	q0, [x8, #0x8]
000000000045aa04	movi.2d	v1, #0000000000000000
000000000045aa08	fadd.2d	v0, v0, v1
000000000045aa0c	stur	q0, [x8, #0x8]
000000000045aa10	ldr	x0, [x19, #0x8]
000000000045aa14	bl	__ZN12DocumentBase11GetMainPageEv
000000000045aa18	ldr	x2, [x21, #0x30]
000000000045aa1c	adrp	x8, 310 ; 0x590000
000000000045aa20	add	x8, x8, #0xd94
000000000045aa24	ldr	w25, [x8]
000000000045aa28	sub	x1, x29, #0x78
000000000045aa2c	mov	x3, x25
000000000045aa30	bl	__ZN4Page10MakeCDAtomERKN2cs15PointTemplate3DIdEEP16CDGroupLikeThingi
000000000045aa34	mov	x22, x0
000000000045aa38	mov	x1, x24
000000000045aa3c	mov	w2, #0x0
000000000045aa40	bl	__ZN6CDAtom7SetTypeE8AtomType25CDXExternalConnectionType
000000000045aa44	ldr	x0, [x19, #0x8]
000000000045aa48	cmp	w23, #0x1
000000000045aa4c	b.ne	0x45aa80
000000000045aa50	cmp	w24, #0x7c
000000000045aa54	b.ne	0x45aa80
000000000045aa58	bl	__ZN12DocumentBase11GetMainPageEv
000000000045aa5c	mov	x1, x22
000000000045aa60	mov	x2, x21
000000000045aa64	mov	w3, #0x1
000000000045aa68	mov	w4, #0x1
000000000045aa6c	mov	w5, #-0x1
000000000045aa70	mov	w6, #-0x1
000000000045aa74	mov	x7, x25
000000000045aa78	bl	__ZN4Page10MakeCDBondEP6CDAtomS1_jaaai
000000000045aa7c	b	0x45aaa4
000000000045aa80	bl	__ZN12DocumentBase11GetMainPageEv
000000000045aa84	mov	x1, x21
000000000045aa88	mov	x2, x22
000000000045aa8c	mov	w3, #0x1
000000000045aa90	mov	w4, #0x1
000000000045aa94	mov	w5, #-0x1
000000000045aa98	mov	w6, #-0x1
000000000045aa9c	mov	x7, x25
000000000045aaa0	bl	__ZN4Page10MakeCDBondEP6CDAtomS1_jaaai
000000000045aaa4	mov	x23, x0
000000000045aaa8	cbz	x0, 0x45aaf4
000000000045aaac	mov	x0, x23
000000000045aab0	mov	w1, #0x1
000000000045aab4	bl	__ZN6CDBond15SetConnectivityE15CDXConnectivity
000000000045aab8	mov	x0, sp
000000000045aabc	mov	w1, #0xb4
000000000045aac0	bl	__ZN9CDVariantC1Ei
000000000045aac4	ldr	x8, [x23]
000000000045aac8	ldr	x8, [x8, #0x58]
000000000045aacc	mov	x2, sp
000000000045aad0	mov	x0, x23
000000000045aad4	mov	w1, #0x803
000000000045aad8	blr	x8
000000000045aadc	mov	x0, sp
000000000045aae0	bl	__ZN9CDVariantD1Ev
000000000045aae4	ldr	x8, [x23]
000000000045aae8	ldr	x8, [x8, #0xb0]
000000000045aaec	mov	x0, x23
000000000045aaf0	blr	x8
000000000045aaf4	ldr	x8, [x21]
000000000045aaf8	ldr	x8, [x8, #0x1c0]
000000000045aafc	mov	x0, x21
000000000045ab00	blr	x8
000000000045ab04	ldr	x8, [x22]
000000000045ab08	ldr	x8, [x8, #0x1c0]
000000000045ab0c	mov	x0, x22
000000000045ab10	blr	x8
000000000045ab14	mov	x0, x20
000000000045ab18	bl	0x574fe4 ; symbol stub for: __ZNK28cceMonomerTemplateAttachment15GetCapGroupNameEv
000000000045ab1c	ldrsb	w8, [x0, #0x17]
000000000045ab20	tbnz	w8, #0x1f, 0x45ab38
000000000045ab24	ldr	q0, [x0]
000000000045ab28	ldr	x8, [x0, #0x10]
000000000045ab2c	stur	x8, [x29, #-0x80]
000000000045ab30	stur	q0, [x29, #-0x90]
000000000045ab34	b	0x45ab44
000000000045ab38	ldp	x1, x2, [x0]
000000000045ab3c	sub	x0, x29, #0x90
000000000045ab40	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
000000000045ab44	sub	x8, x29, #0xa8
000000000045ab48	sub	x0, x29, #0x90
000000000045ab4c	bl	__ZN15SequenceHandler23CorrectCappingGroupNameERNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000045ab50	ldursb	w8, [x29, #-0x91]
000000000045ab54	tbz	w8, #0x1f, 0x45ab60
000000000045ab58	ldur	x0, [x29, #-0xa8]
000000000045ab5c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000045ab60	add	x8, sp, #0xa8
000000000045ab64	mov	x0, x20
000000000045ab68	bl	0x574fd8 ; symbol stub for: __ZNK28cceMonomerTemplateAttachment12GetStructureEv
000000000045ab6c	ldr	x8, [sp, #0xa8]
000000000045ab70	cbz	x8, 0x45ac74
000000000045ab74	sub	x1, x29, #0x90
000000000045ab78	mov	x0, x22
000000000045ab7c	bl	__ZN6CDAtom8SetLabelERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000045ab80	ldr	x0, [x19, #0x8]
000000000045ab84	bl	__ZN12DocumentBase11GetMainPageEv
000000000045ab88	ldr	x20, [x0, #0xd8]
000000000045ab8c	ldr	x0, [x19, #0x8]
000000000045ab90	bl	__ZN12DocumentBase11GetMainPageEv
000000000045ab94	mov	x21, x0
000000000045ab98	ldr	x23, [sp, #0xa8]
000000000045ab9c	stp	xzr, xzr, [sp]
000000000045aba0	str	xzr, [sp, #0x10]
000000000045aba4	adrp	x1, 442 ; 0x614000
000000000045aba8	add	x1, x1, #0xcff ; literal pool for: ""
000000000045abac	add	x0, sp, #0x90
000000000045abb0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000045abb4	mov	x5, sp
000000000045abb8	add	x7, sp, #0x90
000000000045abbc	mov	x0, x21
000000000045abc0	mov	x1, x23
000000000045abc4	mov	w2, #0x1
000000000045abc8	mov	w3, #0x4
000000000045abcc	mov	x4, #0x0
000000000045abd0	mov	x6, #0x0
000000000045abd4	bl	__Z7ReadCDXP4PagePK11CDXDocument11CDXReadType15PastePreferencePNSt3__13mapIiP6CDAtomNS6_4lessIiEENS6_9allocatorINS6_4pairIKiS9_EEEEEERKN2cs15PointTemplate3DIdEEPbRKNS6_12basic_stringIcNS6_11char_traitsIcEENSC_IcEEEE
000000000045abd8	ldrsb	w8, [sp, #0xa7]
000000000045abdc	tbz	w8, #0x1f, 0x45abe8
000000000045abe0	ldr	x0, [sp, #0x90]
000000000045abe4	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000045abe8	ldr	x0, [x19, #0x8]
000000000045abec	bl	__ZN12DocumentBase11GetMainPageEv
000000000045abf0	mov	x19, x0
000000000045abf4	ldr	x0, [sp, #0xa8]
000000000045abf8	mov	x8, sp
000000000045abfc	bl	__Z27GetAtomBondTableForDocumentRK11CDXDocument
000000000045ac00	mov	x21, sp
000000000045ac04	mov	x3, sp
000000000045ac08	mov	x0, x22
000000000045ac0c	mov	x1, x19
000000000045ac10	mov	x2, x20
000000000045ac14	bl	__ZN6CDAtom28IntegrateIntoContractedLabelEP4PagemRK13AtomBondTable
000000000045ac18	add	x19, x21, #0x60
000000000045ac1c	add	x0, x21, #0x78
000000000045ac20	ldr	x1, [sp, #0x80]
000000000045ac24	bl	__ZNSt3__16__treeINS_12__value_typeIiPK6CDBondEENS_19__map_value_compareIiS5_NS_4lessIiEELb1EEENS_9allocatorIS5_EEE7destroyEPNS_11__tree_nodeIS5_PvEE
000000000045ac28	ldr	x1, [sp, #0x68]
000000000045ac2c	mov	x0, x19
000000000045ac30	bl	__ZNSt3__16__treeINS_12__value_typeIPK6CDBondiEENS_19__map_value_compareIS4_S5_NS_4lessIS4_EELb1EEENS_9allocatorIS5_EEE7destroyEPNS_11__tree_nodeIS5_PvEE
000000000045ac34	add	x19, x21, #0x30
000000000045ac38	add	x0, x21, #0x48
000000000045ac3c	ldr	x1, [sp, #0x50]
000000000045ac40	bl	__ZNSt3__16__treeINS_12__value_typeIiPK6CDAtomEENS_19__map_value_compareIiS5_NS_4lessIiEELb1EEENS_9allocatorIS5_EEE7destroyEPNS_11__tree_nodeIS5_PvEE
000000000045ac44	ldr	x1, [sp, #0x38]
000000000045ac48	mov	x0, x19
000000000045ac4c	bl	__ZNSt3__16__treeINS_12__value_typeIPK6CDAtomiEENS_19__map_value_compareIS4_S5_NS_4lessIS4_EELb1EEENS_9allocatorIS5_EEE7destroyEPNS_11__tree_nodeIS5_PvEE
000000000045ac50	ldr	x0, [sp, #0x18]
000000000045ac54	cbz	x0, 0x45ac60
000000000045ac58	str	x0, [sp, #0x20]
000000000045ac5c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000045ac60	mov	x8, sp
000000000045ac64	str	x8, [sp, #0x90]
000000000045ac68	add	x0, sp, #0x90
000000000045ac6c	bl	__ZNSt3__16vectorI12AtomTabEntryNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
; ... (truncated 69 instructions)
```

### `SequenceHandler::AlignUnlinkedBranches(CDAtom&, cceMonomer const&) const`

- **符号原名**：`__ZNK15SequenceHandler21AlignUnlinkedBranchesER6CDAtomRK10cceMonomer`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：278 行

```asm
0000000000459898	sub	sp, sp, #0xa0
000000000045989c	stp	x24, x23, [sp, #0x60]
00000000004598a0	stp	x22, x21, [sp, #0x70]
00000000004598a4	stp	x20, x19, [sp, #0x80]
00000000004598a8	stp	x29, x30, [sp, #0x90]
00000000004598ac	add	x29, sp, #0x90
00000000004598b0	mov	x21, x2
00000000004598b4	mov	x19, x1
00000000004598b8	ldrsb	w8, [x0, #0x6f]
00000000004598bc	tbnz	w8, #0x1f, 0x4598d8
00000000004598c0	add	x8, x0, #0x58
00000000004598c4	ldr	q0, [x8]
00000000004598c8	str	q0, [sp, #0x30]
00000000004598cc	ldr	x8, [x8, #0x10]
00000000004598d0	str	x8, [sp, #0x40]
00000000004598d4	b	0x4598e4
00000000004598d8	ldp	x1, x2, [x0, #0x58]
00000000004598dc	add	x0, sp, #0x30
00000000004598e0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000004598e4	add	x8, sp, #0x48
00000000004598e8	add	x1, sp, #0x30
00000000004598ec	mov	x0, x21
00000000004598f0	bl	__ZN12_GLOBAL__N_130GetAttachmentPointsFromMonomerERK10cceMonomerRKNSt3__112basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEE
00000000004598f4	ldrsb	w8, [sp, #0x47]
00000000004598f8	tbz	w8, #0x1f, 0x459904
00000000004598fc	ldr	x0, [sp, #0x30]
0000000000459900	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000459904	mov	x0, x19
0000000000459908	bl	__ZN6CDAtom27SortBondsByAttachmentNumberEv
000000000045990c	mov	x0, x19
0000000000459910	bl	__ZNK6CDAtom16GetChemicalBondsEv
0000000000459914	mov	x20, x0
0000000000459918	stp	xzr, xzr, [sp, #0x38]
000000000045991c	str	xzr, [sp, #0x30]
0000000000459920	ldp	x1, x2, [x0]
0000000000459924	sub	x8, x2, x1
0000000000459928	asr	x3, x8, #3
000000000045992c	add	x0, sp, #0x30
0000000000459930	bl	__ZNSt3__16vectorIP6CDBondNS_9allocatorIS2_EEE16__init_with_sizeB8ue170006IPS2_S7_EEvT_T0_m
0000000000459934	mov	x8, sp
0000000000459938	add	x22, x8, #0x8
000000000045993c	ldp	x23, x8, [x21, #0xd0]
0000000000459940	stp	x23, x8, [sp]
0000000000459944	cbz	x8, 0x459954
0000000000459948	add	x8, x8, #0x8
000000000045994c	mov	w9, #0x1
0000000000459950	ldadd	w9, w8, [x8]
0000000000459954	cbz	x23, 0x459b0c
0000000000459958	mov	x0, x23
000000000045995c	bl	0x574e64 ; symbol stub for: __ZNK18cceMonomerTemplate14GetPolymerTypeEv
0000000000459960	cmp	w0, #0x8
0000000000459964	b.ne	0x459b0c
0000000000459968	mov	x0, x23
000000000045996c	bl	0x574eac ; symbol stub for: __ZNK18cceMonomerTemplate21IsNaturalAnalogRiboseEv
0000000000459970	mov	x21, x0
0000000000459974	mov	x0, x22
0000000000459978	bl	__ZN5boost6detail12shared_countD2Ev
000000000045997c	cbz	w21, 0x459b14
0000000000459980	ldp	x9, x8, [x20]
0000000000459984	sub	x8, x8, x9
0000000000459988	cmp	x8, #0x11
000000000045998c	b.lo	0x459b14
0000000000459990	stp	xzr, xzr, [sp, #0x20]
0000000000459994	add	x2, sp, #0x28
0000000000459998	add	x3, sp, #0x20
000000000045999c	mov	x0, x19
00000000004599a0	mov	w1, #0x3
00000000004599a4	bl	__ZN14SequenceHelper23CheckResidueAttachPointEP6CDAtomiPP6CDBondPS1_
00000000004599a8	ldr	x1, [sp, #0x20]
00000000004599ac	cmp	x1, #0x0
00000000004599b0	cset	w8, ne
00000000004599b4	and	w8, w0, w8
00000000004599b8	tbz	w8, #0x0, 0x459bdc
00000000004599bc	mov	x8, #0x2d18
00000000004599c0	movk	x8, #0x5444, lsl #16
00000000004599c4	movk	x8, #0x21fb, lsl #32
00000000004599c8	movk	x8, #0x3ff9, lsl #48
00000000004599cc	str	x8, [sp, #0x18]
00000000004599d0	ldr	x2, [sp, #0x28]
00000000004599d4	mov	x8, sp
00000000004599d8	add	x3, sp, #0x18
00000000004599dc	mov	x0, x19
00000000004599e0	bl	__ZN14SequenceHelper25CalcPositionAndUpdateBondERK6CDAtomS2_R6CDBondPKd
00000000004599e4	ldr	x0, [sp, #0x20]
00000000004599e8	ldr	x8, [x0]
00000000004599ec	ldr	x8, [x8, #0x200]
00000000004599f0	mov	x1, sp
00000000004599f4	blr	x8
00000000004599f8	ldp	x21, x8, [sp, #0x30]
00000000004599fc	cmp	x21, x8
0000000000459a00	b.eq	0x459a24
0000000000459a04	ldr	x9, [sp, #0x28]
0000000000459a08	ldr	x10, [x21]
0000000000459a0c	cmp	x10, x9
0000000000459a10	b.eq	0x459a24
0000000000459a14	add	x21, x21, #0x8
0000000000459a18	cmp	x21, x8
0000000000459a1c	b.ne	0x459a08
0000000000459a20	mov	x21, x8
0000000000459a24	add	x1, x21, #0x8
0000000000459a28	subs	x22, x8, x1
0000000000459a2c	b.eq	0x459a3c
0000000000459a30	mov	x0, x21
0000000000459a34	mov	x2, x22
0000000000459a38	bl	0x575e9c ; symbol stub for: _memmove
0000000000459a3c	add	x8, x21, x22
0000000000459a40	str	x8, [sp, #0x38]
0000000000459a44	ldp	x9, x8, [x20]
0000000000459a48	sub	x8, x8, x9
0000000000459a4c	cmp	x8, #0x19
0000000000459a50	b.lo	0x459b14
0000000000459a54	stp	xzr, xzr, [sp, #0x20]
0000000000459a58	add	x2, sp, #0x28
0000000000459a5c	add	x3, sp, #0x20
0000000000459a60	mov	x0, x19
0000000000459a64	mov	w1, #0x4
0000000000459a68	bl	__ZN14SequenceHelper23CheckResidueAttachPointEP6CDAtomiPP6CDBondPS1_
0000000000459a6c	ldr	x1, [sp, #0x20]
0000000000459a70	cmp	x1, #0x0
0000000000459a74	cset	w8, ne
0000000000459a78	and	w8, w0, w8
0000000000459a7c	tbz	w8, #0x0, 0x459c20
0000000000459a80	mov	x8, #0x21d2
0000000000459a84	movk	x8, #0x7f33, lsl #16
0000000000459a88	movk	x8, #0xd97c, lsl #32
0000000000459a8c	movk	x8, #0x4012, lsl #48
0000000000459a90	str	x8, [sp, #0x18]
0000000000459a94	ldr	x2, [sp, #0x28]
0000000000459a98	mov	x8, sp
0000000000459a9c	add	x3, sp, #0x18
0000000000459aa0	mov	x0, x19
0000000000459aa4	bl	__ZN14SequenceHelper25CalcPositionAndUpdateBondERK6CDAtomS2_R6CDBondPKd
0000000000459aa8	ldr	x0, [sp, #0x20]
0000000000459aac	ldr	x8, [x0]
0000000000459ab0	ldr	x8, [x8, #0x200]
0000000000459ab4	mov	x1, sp
0000000000459ab8	blr	x8
0000000000459abc	ldp	x20, x8, [sp, #0x30]
0000000000459ac0	cmp	x20, x8
0000000000459ac4	b.eq	0x459ae8
0000000000459ac8	ldr	x9, [sp, #0x28]
0000000000459acc	ldr	x10, [x20]
0000000000459ad0	cmp	x10, x9
0000000000459ad4	b.eq	0x459ae8
0000000000459ad8	add	x20, x20, #0x8
0000000000459adc	cmp	x20, x8
0000000000459ae0	b.ne	0x459acc
0000000000459ae4	mov	x20, x8
0000000000459ae8	add	x1, x20, #0x8
0000000000459aec	subs	x21, x8, x1
0000000000459af0	b.eq	0x459b00
0000000000459af4	mov	x0, x20
0000000000459af8	mov	x2, x21
0000000000459afc	bl	0x575e9c ; symbol stub for: _memmove
0000000000459b00	add	x8, x20, x21
0000000000459b04	str	x8, [sp, #0x38]
0000000000459b08	b	0x459b14
0000000000459b0c	mov	x0, x22
0000000000459b10	bl	__ZN5boost6detail12shared_countD2Ev
0000000000459b14	ldp	x20, x22, [sp, #0x30]
0000000000459b18	cmp	x20, x22
0000000000459b1c	b.eq	0x459ba8
0000000000459b20	ldr	x8, [x20]
0000000000459b24	ldp	x9, x8, [x8, #0xf0]
0000000000459b28	cmp	x8, x19
0000000000459b2c	csel	x10, x9, xzr, eq
0000000000459b30	cmp	x9, x19
0000000000459b34	csel	x21, x8, x10, eq
0000000000459b38	mov	x0, x21
0000000000459b3c	bl	__ZNK6CDAtom16IsUnlinkedBranchEv
0000000000459b40	cbz	w0, 0x459b98
0000000000459b44	ldr	x8, [x19]
0000000000459b48	ldr	x9, [x8, #0x1f8]
0000000000459b4c	mov	x8, sp
0000000000459b50	mov	x0, x19
0000000000459b54	blr	x9
0000000000459b58	ldr	x8, [x21]
0000000000459b5c	ldr	x8, [x8, #0x200]
0000000000459b60	mov	x1, sp
0000000000459b64	mov	x0, x21
0000000000459b68	blr	x8
0000000000459b6c	ldr	x2, [x20]
0000000000459b70	mov	x8, sp
0000000000459b74	mov	x0, x19
0000000000459b78	mov	x1, x21
0000000000459b7c	mov	x3, #0x0
0000000000459b80	bl	__ZN14SequenceHelper25CalcPositionAndUpdateBondERK6CDAtomS2_R6CDBondPKd
0000000000459b84	ldr	x8, [x21]
0000000000459b88	ldr	x8, [x8, #0x200]
0000000000459b8c	mov	x1, sp
0000000000459b90	mov	x0, x21
0000000000459b94	blr	x8
0000000000459b98	add	x20, x20, #0x8
0000000000459b9c	cmp	x20, x22
0000000000459ba0	b.ne	0x459b20
0000000000459ba4	ldr	x20, [sp, #0x30]
0000000000459ba8	cbz	x20, 0x459bb8
0000000000459bac	str	x20, [sp, #0x38]
0000000000459bb0	mov	x0, x20
0000000000459bb4	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000459bb8	ldr	x1, [sp, #0x50]
0000000000459bbc	add	x0, sp, #0x48
0000000000459bc0	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE28cceMonomerTemplateAttachmentEENS_19__map_value_compareIS7_S9_22cceRGroupNumStringLessLb1EEENS5_IS9_EEE7destroyEPNS_11__tree_nodeIS9_PvEE
0000000000459bc4	ldp	x29, x30, [sp, #0x90]
0000000000459bc8	ldp	x20, x19, [sp, #0x80]
0000000000459bcc	ldp	x22, x21, [sp, #0x70]
0000000000459bd0	ldp	x24, x23, [sp, #0x60]
0000000000459bd4	add	sp, sp, #0xa0
0000000000459bd8	ret
0000000000459bdc	mov	w0, #0x10
0000000000459be0	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
0000000000459be4	mov	x20, x0
0000000000459be8	adrp	x1, 474 ; 0x633000
0000000000459bec	add	x1, x1, #0xfe0 ; literal pool for: "The chosen monomer has attachment points inconsistent with insertion."
0000000000459bf0	bl	0x575404 ; symbol stub for: __ZNSt13runtime_errorC2EPKc
0000000000459bf4	adrp	x8, 591 ; 0x6a8000
0000000000459bf8	add	x8, x8, #0x6f8
0000000000459bfc	add	x8, x8, #0x10
0000000000459c00	str	x8, [x20]
0000000000459c04	adrp	x1, 587 ; 0x6a4000
0000000000459c08	add	x1, x1, #0x1b8
0000000000459c0c	adrp	x2, 0 ; 0x459000
0000000000459c10	add	x2, x2, #0xe94
0000000000459c14	mov	x0, x20
0000000000459c18	bl	0x575a58 ; symbol stub for: ___cxa_throw
0000000000459c1c	b	0x459c60
0000000000459c20	mov	w0, #0x10
0000000000459c24	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
0000000000459c28	mov	x20, x0
0000000000459c2c	adrp	x1, 474 ; 0x633000
0000000000459c30	add	x1, x1, #0xfe0 ; literal pool for: "The chosen monomer has attachment points inconsistent with insertion."
0000000000459c34	bl	0x575404 ; symbol stub for: __ZNSt13runtime_errorC2EPKc
0000000000459c38	adrp	x8, 591 ; 0x6a8000
0000000000459c3c	add	x8, x8, #0x6f8
0000000000459c40	add	x8, x8, #0x10
0000000000459c44	str	x8, [x20]
0000000000459c48	adrp	x1, 587 ; 0x6a4000
0000000000459c4c	add	x1, x1, #0x1b8
0000000000459c50	adrp	x2, 0 ; 0x459000
0000000000459c54	add	x2, x2, #0xe94
0000000000459c58	mov	x0, x20
0000000000459c5c	bl	0x575a58 ; symbol stub for: ___cxa_throw
0000000000459c60	brk	#0x1
0000000000459c64	b	0x459c68
0000000000459c68	mov	x19, x0
0000000000459c6c	mov	x0, x20
0000000000459c70	bl	0x575a10 ; symbol stub for: ___cxa_free_exception
0000000000459c74	b	0x459ccc
0000000000459c78	b	0x459cc8
0000000000459c7c	b	0x459cc8
; ... (truncated 28 instructions)
```

### `SequenceHandler::SetActiveAtoms(std::__1::set<CDAtom*, std::__1::less<CDAtom*>, std::__1::allocator<CDAtom*>> const&)`

- **符号原名**：`__ZN15SequenceHandler14SetActiveAtomsERKNSt3__13setIP6CDAtomNS0_4lessIS3_EENS0_9allocatorIS3_EEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：263 行

```asm
00000000004541c4	sub	sp, sp, #0x60
00000000004541c8	stp	x22, x21, [sp, #0x30]
00000000004541cc	stp	x20, x19, [sp, #0x40]
00000000004541d0	stp	x29, x30, [sp, #0x50]
00000000004541d4	add	x29, sp, #0x50
00000000004541d8	mov	x21, x1
00000000004541dc	mov	x19, x0
00000000004541e0	ldr	x8, [x1, #0x10]
00000000004541e4	cmp	x8, #0x2
00000000004541e8	b.lo	0x4541f8
00000000004541ec	ldr	w8, [x19, #0x30]
00000000004541f0	cmp	w8, #0x1
00000000004541f4	b.ne	0x454500
00000000004541f8	add	x20, x19, #0x10
00000000004541fc	add	x0, sp, #0x18
0000000000454200	mov	x1, x20
0000000000454204	bl	__ZNSt3__13setIP6CDAtomNS_4lessIS2_EENS_9allocatorIS2_EEEC2B8ue170006ERKS7_
0000000000454208	ldr	x8, [x21, #0x10]
000000000045420c	ldr	x9, [sp, #0x28]
0000000000454210	cmp	x8, #0x0
0000000000454214	ccmp	x9, #0x0, #0x4, eq
0000000000454218	b.ne	0x4542bc
000000000045421c	cbz	x9, 0x4542e8
0000000000454220	cmp	x9, x8
0000000000454224	b.ne	0x4542e8
0000000000454228	ldr	x9, [sp, #0x18]
000000000045422c	add	x8, sp, #0x18
0000000000454230	add	x8, x8, #0x8
0000000000454234	cmp	x9, x8
0000000000454238	b.eq	0x45442c
000000000045423c	ldr	x10, [x21]
0000000000454240	ldr	x11, [x9, #0x20]
0000000000454244	ldr	x12, [x10, #0x20]
0000000000454248	cmp	x11, x12
000000000045424c	b.ne	0x4542e8
0000000000454250	ldr	x11, [x9, #0x8]
0000000000454254	mov	x12, x9
0000000000454258	cbz	x11, 0x45426c
000000000045425c	mov	x9, x11
0000000000454260	ldr	x11, [x11]
0000000000454264	cbnz	x11, 0x45425c
0000000000454268	b	0x454280
000000000045426c	ldr	x9, [x12, #0x10]
0000000000454270	ldr	x11, [x9]
0000000000454274	cmp	x11, x12
0000000000454278	mov	x12, x9
000000000045427c	b.ne	0x45426c
0000000000454280	ldr	x12, [x10, #0x8]
0000000000454284	cbz	x12, 0x454298
0000000000454288	mov	x11, x12
000000000045428c	ldr	x12, [x12]
0000000000454290	cbnz	x12, 0x454288
0000000000454294	b	0x4542ac
0000000000454298	ldr	x11, [x10, #0x10]
000000000045429c	ldr	x12, [x11]
00000000004542a0	cmp	x12, x10
00000000004542a4	mov	x10, x11
00000000004542a8	b.ne	0x454298
00000000004542ac	mov	x10, x11
00000000004542b0	cmp	x9, x8
00000000004542b4	b.ne	0x454240
00000000004542b8	b	0x45442c
00000000004542bc	add	x0, x19, #0x78
00000000004542c0	bl	__ZN20SequenceMarkerDrawer10InvalidateEv
00000000004542c4	mov	x21, x19
00000000004542c8	ldr	x1, [x21, #0x18]!
00000000004542cc	mov	x0, x20
00000000004542d0	bl	__ZNSt3__16__treeIP6CDAtomNS_4lessIS2_EENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000004542d4	stp	x21, xzr, [x21, #-0x8]
00000000004542d8	stp	xzr, xzr, [x21, #0x8]
00000000004542dc	add	x0, x21, #0x148
00000000004542e0	bl	0x5737d8 ; symbol stub for: __ZN12Subscription11UnsubscribeEv
00000000004542e4	b	0x45442c
00000000004542e8	add	x0, x19, #0x78
00000000004542ec	bl	__ZN20SequenceMarkerDrawer10InvalidateEv
00000000004542f0	mov	x0, x19
00000000004542f4	bl	__ZN15SequenceHandler29InvalidateActiveSequenceAtomsEv
00000000004542f8	ldr	x0, [x19, #0x8]
00000000004542fc	bl	__ZNK12DocumentBase15GetHotKeyObjectEv
0000000000454300	cbz	x0, 0x4543c0
0000000000454304	adrp	x1, 575 ; 0x693000
0000000000454308	add	x1, x1, #0x818
000000000045430c	adrp	x2, 577 ; 0x695000
0000000000454310	add	x2, x2, #0xa68
0000000000454314	mov	x3, #0x0
0000000000454318	bl	0x575a64 ; symbol stub for: ___dynamic_cast
000000000045431c	cbz	x0, 0x4543c0
0000000000454320	ldr	x12, [sp, #0x20]
0000000000454324	cbz	x12, 0x454374
0000000000454328	add	x8, sp, #0x18
000000000045432c	add	x8, x8, #0x8
0000000000454330	mov	x13, x8
0000000000454334	mov	x9, x12
0000000000454338	mov	x10, x13
000000000045433c	ldr	x11, [x12, #0x20]
0000000000454340	add	x12, x12, #0x8
0000000000454344	cmp	x11, x0
0000000000454348	csel	x12, x12, x9, lo
000000000045434c	csel	x13, x13, x9, lo
0000000000454350	ldr	x12, [x12]
0000000000454354	cbnz	x12, 0x454334
0000000000454358	cmp	x13, x8
000000000045435c	b.eq	0x454374
0000000000454360	cmp	x11, x0
0000000000454364	csel	x8, x10, x9, lo
0000000000454368	ldr	x8, [x8, #0x20]
000000000045436c	cmp	x0, x8
0000000000454370	b.hs	0x4543b4
0000000000454374	mov	x8, x21
0000000000454378	ldr	x10, [x8, #0x8]!
000000000045437c	cbz	x10, 0x4543c0
0000000000454380	mov	x9, x8
0000000000454384	ldr	x11, [x10, #0x20]
0000000000454388	add	x12, x10, #0x8
000000000045438c	cmp	x11, x0
0000000000454390	csel	x11, x12, x10, lo
0000000000454394	csel	x9, x9, x10, lo
0000000000454398	ldr	x10, [x11]
000000000045439c	cbnz	x10, 0x454384
00000000004543a0	cmp	x9, x8
00000000004543a4	b.eq	0x4543c0
00000000004543a8	ldr	x8, [x9, #0x20]
00000000004543ac	cmp	x0, x8
00000000004543b0	b.lo	0x4543c0
00000000004543b4	ldr	x0, [x19, #0x8]
00000000004543b8	mov	x1, #0x0
00000000004543bc	bl	__ZN12DocumentBase15SetHotKeyObjectEP8CDObject
00000000004543c0	cmp	x20, x21
00000000004543c4	b.eq	0x4543d8
00000000004543c8	ldr	x1, [x21], #0x8
00000000004543cc	mov	x0, x20
00000000004543d0	mov	x2, x21
00000000004543d4	bl	__ZNSt3__16__treeIP6CDAtomNS_4lessIS2_EENS_9allocatorIS2_EEE14__assign_multiINS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEEEvT_SF_
00000000004543d8	ldr	x8, [x19, #0x20]
00000000004543dc	cmp	x8, #0x1
00000000004543e0	b.ne	0x45441c
00000000004543e4	ldr	x8, [x20]
00000000004543e8	ldr	x21, [x8, #0x20]
00000000004543ec	mov	x0, x21
00000000004543f0	mov	w1, #0x2
00000000004543f4	bl	__ZNK6CDAtom30GetExternalBondByAttachmentNumEj
00000000004543f8	mov	x1, x0
00000000004543fc	cbnz	x1, 0x454410
0000000000454400	mov	x0, x21
0000000000454404	mov	w1, #0x1
0000000000454408	bl	__ZNK6CDAtom30GetExternalBondByAttachmentNumEj
000000000045440c	mov	x1, x0
0000000000454410	mov	x0, x19
0000000000454414	bl	__ZN15SequenceHandler13SetActiveBondEP6CDBond
0000000000454418	b	0x454428
000000000045441c	str	xzr, [x19, #0x28]
0000000000454420	add	x0, x19, #0x160
0000000000454424	bl	0x5737d8 ; symbol stub for: __ZN12Subscription11UnsubscribeEv
0000000000454428	bl	__Z12App_InvalGUIv
000000000045442c	ldr	x8, [sp, #0x28]
0000000000454430	ldr	x9, [x19, #0x20]
0000000000454434	cmp	x8, x9
0000000000454438	b.ne	0x4544d0
000000000045443c	ldr	x9, [sp, #0x18]
0000000000454440	add	x8, sp, #0x18
0000000000454444	add	x8, x8, #0x8
0000000000454448	cmp	x9, x8
000000000045444c	b.eq	0x4544e0
0000000000454450	ldr	x10, [x20]
0000000000454454	ldr	x11, [x9, #0x20]
0000000000454458	ldr	x12, [x10, #0x20]
000000000045445c	cmp	x11, x12
0000000000454460	b.ne	0x4544d0
0000000000454464	ldr	x11, [x9, #0x8]
0000000000454468	mov	x12, x9
000000000045446c	cbz	x11, 0x454480
0000000000454470	mov	x9, x11
0000000000454474	ldr	x11, [x11]
0000000000454478	cbnz	x11, 0x454470
000000000045447c	b	0x454494
0000000000454480	ldr	x9, [x12, #0x10]
0000000000454484	ldr	x11, [x9]
0000000000454488	cmp	x11, x12
000000000045448c	mov	x12, x9
0000000000454490	b.ne	0x454480
0000000000454494	ldr	x12, [x10, #0x8]
0000000000454498	cbz	x12, 0x4544ac
000000000045449c	mov	x11, x12
00000000004544a0	ldr	x12, [x12]
00000000004544a4	cbnz	x12, 0x45449c
00000000004544a8	b	0x4544c0
00000000004544ac	ldr	x11, [x10, #0x10]
00000000004544b0	ldr	x12, [x11]
00000000004544b4	cmp	x12, x10
00000000004544b8	mov	x10, x11
00000000004544bc	b.ne	0x4544ac
00000000004544c0	mov	x10, x11
00000000004544c4	cmp	x9, x8
00000000004544c8	b.ne	0x454454
00000000004544cc	b	0x4544e0
00000000004544d0	add	x0, x19, #0xc0
00000000004544d4	bl	__ZNK11BroadcasterIJEE9BroadcastEv
00000000004544d8	add	x0, x19, #0x78
00000000004544dc	bl	__ZN20SequenceMarkerDrawer10InvalidateEv
00000000004544e0	ldr	x1, [sp, #0x20]
00000000004544e4	add	x0, sp, #0x18
00000000004544e8	bl	__ZNSt3__16__treeIP6CDAtomNS_4lessIS2_EENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000004544ec	ldp	x29, x30, [sp, #0x50]
00000000004544f0	ldp	x20, x19, [sp, #0x40]
00000000004544f4	ldp	x22, x21, [sp, #0x30]
00000000004544f8	add	sp, sp, #0x60
00000000004544fc	ret
0000000000454500	mov	w0, #0x20
0000000000454504	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
0000000000454508	mov	x19, x0
000000000045450c	adrp	x1, 479 ; 0x633000
0000000000454510	add	x1, x1, #0xd64 ; literal pool for: "(newActiveAtoms.size() <= 1) || (GetBiopolymerEditMode() == SequenceHandler::kBiopolymerEditModeReplace)"
0000000000454514	add	x0, sp, #0x18
0000000000454518	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000045451c	adrp	x1, 479 ; 0x633000
0000000000454520	add	x1, x1, #0xdcd ; literal pool for: "/Users/jenkins/workspace/DSK/develop/ChemDrawMac/source/ChemDraw/DLLs/ChemDrawBase/X-Platform/SequenceHandler.cpp"
0000000000454524	mov	x0, sp
0000000000454528	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000045452c	mov	w21, #0x1
0000000000454530	add	x1, sp, #0x18
0000000000454534	mov	x2, sp
0000000000454538	mov	x0, x19
000000000045453c	mov	w3, #0x60a
0000000000454540	bl	0x574060 ; symbol stub for: __ZN22InternalErrorExceptionC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_i
0000000000454544	mov	w21, #0x0
0000000000454548	adrp	x1, 550 ; 0x67a000
000000000045454c	ldr	x1, [x1, #0x878] ; literal pool symbol address: __ZTI22InternalErrorException
0000000000454550	adrp	x2, 549 ; 0x679000
0000000000454554	ldr	x2, [x2, #0x3a0] ; literal pool symbol address: __ZN22InternalErrorExceptionD1Ev
0000000000454558	mov	x0, x19
000000000045455c	bl	0x575a58 ; symbol stub for: ___cxa_throw
0000000000454560	brk	#0x1
0000000000454564	mov	x20, x0
0000000000454568	ldrsb	w8, [sp, #0x17]
000000000045456c	tbz	w8, #0x1f, 0x454578
0000000000454570	ldr	x0, [sp]
0000000000454574	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000454578	ldrsb	w8, [sp, #0x2f]
000000000045457c	tbz	w8, #0x1f, 0x454590
0000000000454580	ldr	x0, [sp, #0x18]
0000000000454584	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000454588	tbnz	w21, #0x0, 0x4545b4
000000000045458c	b	0x4545d8
0000000000454590	cbnz	w21, 0x4545b4
0000000000454594	b	0x4545d8
0000000000454598	mov	x20, x0
000000000045459c	ldrsb	w8, [sp, #0x2f]
00000000004545a0	tbz	w8, #0x1f, 0x4545b4
00000000004545a4	ldr	x0, [sp, #0x18]
00000000004545a8	bl	0x5759a4 ; symbol stub for: __ZdlPv
; ... (truncated 13 instructions)
```

### `SequenceHandler::FindAtomToBeActiveAfterDeletingMultipleAtoms() const`

- **符号原名**：`__ZNK15SequenceHandler44FindAtomToBeActiveAfterDeletingMultipleAtomsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：261 行

```asm
0000000000454bd4	sub	sp, sp, #0x80
0000000000454bd8	stp	x26, x25, [sp, #0x30]
0000000000454bdc	stp	x24, x23, [sp, #0x40]
0000000000454be0	stp	x22, x21, [sp, #0x50]
0000000000454be4	stp	x20, x19, [sp, #0x60]
0000000000454be8	stp	x29, x30, [sp, #0x70]
0000000000454bec	add	x29, sp, #0x70
0000000000454bf0	mov	x19, x0
0000000000454bf4	add	x20, sp, #0x18
0000000000454bf8	add	x8, sp, #0x18
0000000000454bfc	bl	__ZNK15SequenceHandler26GetActiveSequenceFragmentsEv
0000000000454c00	ldp	x1, x21, [sp, #0x20]
0000000000454c04	add	x0, sp, #0x18
0000000000454c08	bl	__ZNSt3__16__treeIP10CDFragmentNS_4lessIS2_EENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000454c0c	cmp	x21, #0x1
0000000000454c10	b.ls	0x454c20
0000000000454c14	mov	x20, #0x0
0000000000454c18	mov	x19, #0x0
0000000000454c1c	b	0x454f6c
0000000000454c20	stp	xzr, xzr, [sp, #0x18]
0000000000454c24	str	xzr, [sp, #0x28]
0000000000454c28	ldr	x24, [x19, #0x10]
0000000000454c2c	add	x23, x19, #0x18
0000000000454c30	str	x20, [sp]
0000000000454c34	cmp	x24, x23
0000000000454c38	b.eq	0x454d10
0000000000454c3c	mov	x20, x24
0000000000454c40	ldr	x21, [x20, #0x20]!
0000000000454c44	mov	x0, x21
0000000000454c48	mov	w1, #0x1
0000000000454c4c	bl	__ZNK6CDAtom30GetExternalBondByAttachmentNumEj
0000000000454c50	mov	x22, x0
0000000000454c54	cbz	x0, 0x454cc4
0000000000454c58	ldp	x8, x9, [x22, #0xf0]
0000000000454c5c	cmp	x9, x21
0000000000454c60	csel	x10, x8, xzr, eq
0000000000454c64	cmp	x8, x21
0000000000454c68	csel	x0, x9, x10, eq
0000000000454c6c	bl	__ZNK6CDAtom10IsTerminusEv
0000000000454c70	tbnz	w0, #0x0, 0x454cc4
0000000000454c74	ldp	x8, x9, [x22, #0xf0]
0000000000454c78	cmp	x9, x21
0000000000454c7c	csel	x10, x8, xzr, eq
0000000000454c80	cmp	x8, x21
0000000000454c84	csel	x8, x9, x10, eq
0000000000454c88	ldr	x10, [x23]
0000000000454c8c	cbz	x10, 0x454cc4
0000000000454c90	mov	x9, x23
0000000000454c94	ldr	x11, [x10, #0x20]
0000000000454c98	add	x12, x10, #0x8
0000000000454c9c	cmp	x11, x8
0000000000454ca0	csel	x11, x12, x10, lo
0000000000454ca4	csel	x9, x9, x10, lo
0000000000454ca8	ldr	x10, [x11]
0000000000454cac	cbnz	x10, 0x454c94
0000000000454cb0	cmp	x9, x23
0000000000454cb4	b.eq	0x454cc4
0000000000454cb8	ldr	x9, [x9, #0x20]
0000000000454cbc	cmp	x9, x8
0000000000454cc0	b.ls	0x454cd0
0000000000454cc4	mov	x0, sp
0000000000454cc8	mov	x1, x20
0000000000454ccc	bl	__ZNSt3__120back_insert_iteratorINS_6vectorIP6CDAtomNS_9allocatorIS3_EEEEEaSB8ue170006ERKS3_
0000000000454cd0	ldr	x9, [x24, #0x8]
0000000000454cd4	cbz	x9, 0x454ce8
0000000000454cd8	mov	x8, x9
0000000000454cdc	ldr	x9, [x9]
0000000000454ce0	cbnz	x9, 0x454cd8
0000000000454ce4	b	0x454cfc
0000000000454ce8	ldr	x8, [x24, #0x10]
0000000000454cec	ldr	x9, [x8]
0000000000454cf0	cmp	x9, x24
0000000000454cf4	mov	x24, x8
0000000000454cf8	b.ne	0x454ce8
0000000000454cfc	mov	x24, x8
0000000000454d00	cmp	x8, x23
0000000000454d04	b.ne	0x454c3c
0000000000454d08	ldp	x8, x9, [sp, #0x18]
0000000000454d0c	b	0x454d18
0000000000454d10	mov	x8, #0x0
0000000000454d14	mov	x9, #0x0
0000000000454d18	sub	x9, x9, x8
0000000000454d1c	cmp	x9, #0x8
0000000000454d20	b.ls	0x454d30
0000000000454d24	mov	x20, #0x0
0000000000454d28	mov	x19, #0x0
0000000000454d2c	b	0x454f5c
0000000000454d30	ldr	x20, [x8]
0000000000454d34	mov	x0, x20
0000000000454d38	mov	w1, #0x1
0000000000454d3c	bl	__ZNK6CDAtom30GetExternalBondByAttachmentNumEj
0000000000454d40	cbz	x0, 0x454d64
0000000000454d44	ldp	x8, x9, [x0, #0xf0]
0000000000454d48	cmp	x9, x20
0000000000454d4c	csel	x10, x8, xzr, eq
0000000000454d50	cmp	x8, x20
0000000000454d54	csel	x20, x9, x10, eq
0000000000454d58	mov	x0, x20
0000000000454d5c	bl	__ZNK6CDAtom10IsTerminusEv
0000000000454d60	tbz	w0, #0x0, 0x454ee8
0000000000454d64	stp	xzr, xzr, [sp]
0000000000454d68	str	xzr, [sp, #0x10]
0000000000454d6c	ldr	x24, [x19, #0x10]
0000000000454d70	cmp	x24, x23
0000000000454d74	b.eq	0x454f2c
0000000000454d78	mov	x8, sp
0000000000454d7c	add	x19, x8, #0x10
0000000000454d80	mov	x21, #0x7ffffffffffffff8
0000000000454d84	mov	x22, #0x1fffffffffffffff
0000000000454d88	ldr	x20, [x24, #0x20]
0000000000454d8c	mov	x0, x20
0000000000454d90	mov	w1, #0x2
0000000000454d94	bl	__ZNK6CDAtom30GetExternalBondByAttachmentNumEj
0000000000454d98	cbz	x0, 0x454e94
0000000000454d9c	ldp	x8, x9, [x0, #0xf0]
0000000000454da0	cmp	x9, x20
0000000000454da4	csel	x10, x8, xzr, eq
0000000000454da8	cmp	x8, x20
0000000000454dac	csel	x20, x9, x10, eq
0000000000454db0	mov	x0, x20
0000000000454db4	bl	__ZNK6CDAtom10IsTerminusEv
0000000000454db8	tbnz	w0, #0x0, 0x454e94
0000000000454dbc	ldr	x9, [x23]
0000000000454dc0	cbz	x9, 0x454df8
0000000000454dc4	mov	x8, x23
0000000000454dc8	ldr	x10, [x9, #0x20]
0000000000454dcc	add	x11, x9, #0x8
0000000000454dd0	cmp	x10, x20
0000000000454dd4	csel	x10, x11, x9, lo
0000000000454dd8	csel	x8, x8, x9, lo
0000000000454ddc	ldr	x9, [x10]
0000000000454de0	cbnz	x9, 0x454dc8
0000000000454de4	cmp	x8, x23
0000000000454de8	b.eq	0x454df8
0000000000454dec	ldr	x8, [x8, #0x20]
0000000000454df0	cmp	x8, x20
0000000000454df4	b.ls	0x454e94
0000000000454df8	ldp	x8, x9, [sp, #0x8]
0000000000454dfc	cmp	x8, x9
0000000000454e00	b.eq	0x454e10
0000000000454e04	str	x20, [x8], #0x8
0000000000454e08	str	x8, [sp, #0x8]
0000000000454e0c	b	0x454e94
0000000000454e10	ldr	x9, [sp]
0000000000454e14	sub	x8, x8, x9
0000000000454e18	asr	x25, x8, #3
0000000000454e1c	add	x9, x25, #0x1
0000000000454e20	lsr	x10, x9, #61
0000000000454e24	cbnz	x10, 0x454f98
0000000000454e28	asr	x10, x8, #2
0000000000454e2c	cmp	x10, x9
0000000000454e30	csel	x9, x10, x9, hi
0000000000454e34	cmp	x8, x21
0000000000454e38	csel	x1, x9, x22, lo
0000000000454e3c	cbz	x1, 0x454e4c
0000000000454e40	mov	x0, x19
0000000000454e44	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP6CDAtomEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
0000000000454e48	b	0x454e50
0000000000454e4c	mov	x0, #0x0
0000000000454e50	add	x9, x0, x25, lsl #3
0000000000454e54	mov	x10, x9
0000000000454e58	str	x20, [x10], #0x8
0000000000454e5c	ldp	x11, x8, [sp]
0000000000454e60	cmp	x8, x11
0000000000454e64	b.eq	0x454e7c
0000000000454e68	ldr	x12, [x8, #-0x8]!
0000000000454e6c	str	x12, [x9, #-0x8]!
0000000000454e70	cmp	x8, x11
0000000000454e74	b.ne	0x454e68
0000000000454e78	ldr	x8, [sp]
0000000000454e7c	add	x11, x0, x1, lsl #3
0000000000454e80	stp	x9, x10, [sp]
0000000000454e84	str	x11, [sp, #0x10]
0000000000454e88	cbz	x8, 0x454e94
0000000000454e8c	mov	x0, x8
0000000000454e90	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000454e94	ldr	x9, [x24, #0x8]
0000000000454e98	cbz	x9, 0x454eac
0000000000454e9c	mov	x8, x9
0000000000454ea0	ldr	x9, [x9]
0000000000454ea4	cbnz	x9, 0x454e9c
0000000000454ea8	b	0x454ec0
0000000000454eac	ldr	x8, [x24, #0x10]
0000000000454eb0	ldr	x9, [x8]
0000000000454eb4	cmp	x9, x24
0000000000454eb8	mov	x24, x8
0000000000454ebc	b.ne	0x454eac
0000000000454ec0	mov	x24, x8
0000000000454ec4	cmp	x8, x23
0000000000454ec8	b.ne	0x454d88
0000000000454ecc	ldp	x0, x8, [sp]
0000000000454ed0	sub	x8, x8, x0
0000000000454ed4	cmp	x8, #0x8
0000000000454ed8	b.ne	0x454f38
0000000000454edc	ldr	x21, [x0]
0000000000454ee0	mov	w22, #0x1
0000000000454ee4	b	0x454f4c
0000000000454ee8	ldr	x9, [x23]
0000000000454eec	cbz	x9, 0x454f90
0000000000454ef0	mov	x8, x23
0000000000454ef4	ldr	x10, [x9, #0x20]
0000000000454ef8	add	x11, x9, #0x8
0000000000454efc	cmp	x10, x20
0000000000454f00	csel	x10, x11, x9, lo
0000000000454f04	csel	x8, x8, x9, lo
0000000000454f08	ldr	x9, [x10]
0000000000454f0c	cbnz	x9, 0x454ef4
0000000000454f10	cmp	x8, x23
0000000000454f14	b.eq	0x454f90
0000000000454f18	cbz	x20, 0x454d64
0000000000454f1c	ldr	x8, [x8, #0x20]
0000000000454f20	cmp	x8, x20
0000000000454f24	b.hi	0x454d28
0000000000454f28	b	0x454d64
0000000000454f2c	mov	x19, #0x0
0000000000454f30	mov	x20, #0x0
0000000000454f34	b	0x454f5c
0000000000454f38	mov	x22, #0x0
0000000000454f3c	mov	x21, #0x0
0000000000454f40	mov	x19, #0x0
0000000000454f44	mov	x20, #0x0
0000000000454f48	cbz	x0, 0x454f5c
0000000000454f4c	str	x0, [sp, #0x8]
0000000000454f50	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000454f54	mov	x19, x22
0000000000454f58	mov	x20, x21
0000000000454f5c	ldr	x0, [sp, #0x18]
0000000000454f60	cbz	x0, 0x454f6c
0000000000454f64	str	x0, [sp, #0x20]
0000000000454f68	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000454f6c	mov	x0, x20
0000000000454f70	mov	x1, x19
0000000000454f74	ldp	x29, x30, [sp, #0x70]
0000000000454f78	ldp	x20, x19, [sp, #0x60]
0000000000454f7c	ldp	x22, x21, [sp, #0x50]
0000000000454f80	ldp	x24, x23, [sp, #0x40]
0000000000454f84	ldp	x26, x25, [sp, #0x30]
0000000000454f88	add	sp, sp, #0x80
0000000000454f8c	ret
0000000000454f90	cbnz	x20, 0x454d28
0000000000454f94	b	0x454d64
0000000000454f98	mov	x0, sp
0000000000454f9c	bl	__ZNKSt3__16vectorIP6CDAtomNS_9allocatorIS2_EEE20__throw_length_errorB8ue170006Ev
0000000000454fa0	brk	#0x1
0000000000454fa4	b	0x454fcc
0000000000454fa8	b	0x454fcc
0000000000454fac	b	0x454fb4
0000000000454fb0	b	0x454fb4
0000000000454fb4	mov	x19, x0
0000000000454fb8	ldr	x0, [sp]
; ... (truncated 11 instructions)
```

### `SequenceHandler::ProcessHELMResidueRNA(SequenceHandler::RNAFilterType, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN15SequenceHandler21ProcessHELMResidueRNAENS_13RNAFilterTypeERKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEES9_S9_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：206 行

```asm
0000000000457854	sub	sp, sp, #0x130
0000000000457858	stp	x28, x27, [sp, #0xd0]
000000000045785c	stp	x26, x25, [sp, #0xe0]
0000000000457860	stp	x24, x23, [sp, #0xf0]
0000000000457864	stp	x22, x21, [sp, #0x100]
0000000000457868	stp	x20, x19, [sp, #0x110]
000000000045786c	stp	x29, x30, [sp, #0x120]
0000000000457870	add	x29, sp, #0x120
0000000000457874	mov	x24, x4
0000000000457878	mov	x23, x3
000000000045787c	mov	x22, x2
0000000000457880	mov	x21, x1
0000000000457884	mov	x20, x0
0000000000457888	mov	x19, x8
000000000045788c	ldr	w8, [x0, #0x30]
0000000000457890	cmp	w8, #0x1
0000000000457894	b.ne	0x4578c4
0000000000457898	adrp	x25, 635 ; 0x6d2000
000000000045789c	add	x25, x25, #0x518
00000000004578a0	cmp	w21, #0x0
00000000004578a4	csel	x8, x24, x25, eq
00000000004578a8	ldrsb	w9, [x8, #0x17]
00000000004578ac	tbnz	w9, #0x1f, 0x4578f0
00000000004578b0	ldr	q0, [x8]
00000000004578b4	stur	q0, [x29, #-0x80]
00000000004578b8	ldr	x8, [x8, #0x10]
00000000004578bc	stur	x8, [x29, #-0x70]
00000000004578c0	b	0x4578fc
00000000004578c4	sub	x8, x29, #0x80
00000000004578c8	mov	x0, x21
00000000004578cc	bl	__ZN15SequenceHandler18GetRNADefaultsDataENS_13RNAFilterTypeE
00000000004578d0	ldrsb	w8, [x20, #0x6f]
00000000004578d4	tbnz	w8, #0x1f, 0x457920
00000000004578d8	add	x8, x20, #0x58
00000000004578dc	ldr	q0, [x8]
00000000004578e0	str	q0, [sp, #0x80]
00000000004578e4	ldr	x8, [x8, #0x10]
00000000004578e8	str	x8, [sp, #0x90]
00000000004578ec	b	0x45792c
00000000004578f0	ldp	x1, x2, [x8]
00000000004578f4	sub	x0, x29, #0x80
00000000004578f8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000004578fc	cmp	w21, #0x2
0000000000457900	csel	x8, x23, x25, eq
0000000000457904	ldrsb	w9, [x8, #0x17]
0000000000457908	tbnz	w9, #0x1f, 0x457a2c
000000000045790c	ldr	q0, [x8]
0000000000457910	str	q0, [sp, #0x50]
0000000000457914	ldr	x8, [x8, #0x10]
0000000000457918	str	x8, [sp, #0x60]
000000000045791c	b	0x457a38
0000000000457920	ldp	x1, x2, [x20, #0x58]
0000000000457924	add	x0, sp, #0x80
0000000000457928	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
000000000045792c	movi.2d	v0, #0000000000000000
0000000000457930	stp	q0, q0, [sp, #0x60]
0000000000457934	str	q0, [sp, #0x50]
0000000000457938	add	x8, sp, #0x50
000000000045793c	add	x0, x8, #0x18
0000000000457940	add	x1, sp, #0x80
0000000000457944	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
0000000000457948	add	x1, sp, #0x50
000000000045794c	mov	x0, x21
0000000000457950	bl	__ZN15SequenceHandler18SetRNADefaultsDataENS_13RNAFilterTypeERKNS_15RNADefaultsDataE
0000000000457954	str	wzr, [x19]
0000000000457958	mov	x25, x19
000000000045795c	str	xzr, [x25, #0x8]!
0000000000457960	stp	xzr, xzr, [x19, #0x10]
0000000000457964	mov	x26, sp
0000000000457968	mov	x8, sp
000000000045796c	mov	w0, #0x1
0000000000457970	bl	__ZN15SequenceHandler18GetRNADefaultsDataENS_13RNAFilterTypeE
0000000000457974	add	x2, x26, #0x18
0000000000457978	add	x0, sp, #0x30
000000000045797c	mov	x1, x20
0000000000457980	bl	__ZN12_GLOBAL__N_121MonomerNamespaceSaverC1ER15SequenceHandlerRKNSt3__112basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEE
0000000000457984	ldrsb	w8, [sp, #0x2f]
0000000000457988	tbz	w8, #0x1f, 0x457994
000000000045798c	ldr	x0, [sp, #0x18]
0000000000457990	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000457994	ldrsb	w8, [sp, #0x17]
0000000000457998	tbz	w8, #0x1f, 0x4579a4
000000000045799c	ldr	x0, [sp]
00000000004579a0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004579a4	mov	x8, sp
00000000004579a8	mov	x0, x20
00000000004579ac	mov	w1, #0x8
00000000004579b0	mov	x2, x22
00000000004579b4	mov	x3, x23
00000000004579b8	mov	x4, x24
00000000004579bc	bl	__ZN15SequenceHandler26ProcessHELMResidueInternalE14ccePolymerTypeRKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEES9_S9_
00000000004579c0	ldr	w8, [sp]
00000000004579c4	str	w8, [x19]
00000000004579c8	ldur	q0, [sp, #0x8]
00000000004579cc	str	q0, [x25]
00000000004579d0	ldr	x8, [sp, #0x18]
00000000004579d4	str	x8, [x25, #0x10]
00000000004579d8	add	x0, sp, #0x30
00000000004579dc	bl	__ZN12_GLOBAL__N_121MonomerNamespaceSaverD1Ev
00000000004579e0	sub	x1, x29, #0x80
00000000004579e4	mov	x0, x21
00000000004579e8	bl	__ZN15SequenceHandler18SetRNADefaultsDataENS_13RNAFilterTypeERKNS_15RNADefaultsDataE
00000000004579ec	ldrsb	w8, [sp, #0x7f]
00000000004579f0	tbz	w8, #0x1f, 0x4579fc
00000000004579f4	ldr	x0, [sp, #0x68]
00000000004579f8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004579fc	ldrsb	w8, [sp, #0x67]
0000000000457a00	tbz	w8, #0x1f, 0x457a0c
0000000000457a04	ldr	x0, [sp, #0x50]
0000000000457a08	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000457a0c	ldrsb	w8, [sp, #0x97]
0000000000457a10	tbz	w8, #0x1f, 0x457a1c
0000000000457a14	ldr	x0, [sp, #0x80]
0000000000457a18	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000457a1c	ldursb	w8, [x29, #-0x51]
0000000000457a20	tbz	w8, #0x1f, 0x457aa4
0000000000457a24	ldur	x0, [x29, #-0x68]
0000000000457a28	b	0x457aa0
0000000000457a2c	ldp	x1, x2, [x8]
0000000000457a30	add	x0, sp, #0x50
0000000000457a34	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
0000000000457a38	cmp	w21, #0x1
0000000000457a3c	csel	x8, x22, x25, eq
0000000000457a40	ldrsb	w9, [x8, #0x17]
0000000000457a44	tbnz	w9, #0x1f, 0x457a5c
0000000000457a48	ldr	q0, [x8]
0000000000457a4c	str	q0, [sp]
0000000000457a50	ldr	x8, [x8, #0x10]
0000000000457a54	str	x8, [sp, #0x10]
0000000000457a58	b	0x457a68
0000000000457a5c	ldp	x1, x2, [x8]
0000000000457a60	mov	x0, sp
0000000000457a64	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
0000000000457a68	mov	x2, sp
0000000000457a6c	add	x3, sp, #0x50
0000000000457a70	sub	x4, x29, #0x80
0000000000457a74	mov	x8, x19
0000000000457a78	mov	x0, x20
0000000000457a7c	mov	w1, #0x8
0000000000457a80	bl	__ZN15SequenceHandler26ProcessHELMResidueInternalE14ccePolymerTypeRKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEES9_S9_
0000000000457a84	ldrsb	w8, [sp, #0x17]
0000000000457a88	tbz	w8, #0x1f, 0x457a94
0000000000457a8c	ldr	x0, [sp]
0000000000457a90	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000457a94	ldrsb	w8, [sp, #0x67]
0000000000457a98	tbz	w8, #0x1f, 0x457aa4
0000000000457a9c	ldr	x0, [sp, #0x50]
0000000000457aa0	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000457aa4	ldursb	w8, [x29, #-0x69]
0000000000457aa8	tbz	w8, #0x1f, 0x457ab4
0000000000457aac	ldur	x0, [x29, #-0x80]
0000000000457ab0	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000457ab4	ldp	x29, x30, [sp, #0x120]
0000000000457ab8	ldp	x20, x19, [sp, #0x110]
0000000000457abc	ldp	x22, x21, [sp, #0x100]
0000000000457ac0	ldp	x24, x23, [sp, #0xf0]
0000000000457ac4	ldp	x26, x25, [sp, #0xe0]
0000000000457ac8	ldp	x28, x27, [sp, #0xd0]
0000000000457acc	add	sp, sp, #0x130
0000000000457ad0	ret
0000000000457ad4	mov	x20, x0
0000000000457ad8	b	0x457b00
0000000000457adc	mov	x20, x0
0000000000457ae0	b	0x457b10
0000000000457ae4	mov	x20, x0
0000000000457ae8	b	0x457b7c
0000000000457aec	mov	x20, x0
0000000000457af0	ldrsb	w8, [sp, #0x17]
0000000000457af4	tbz	w8, #0x1f, 0x457b00
0000000000457af8	ldr	x0, [sp]
0000000000457afc	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000457b00	ldrsb	w8, [sp, #0x67]
0000000000457b04	tbz	w8, #0x1f, 0x457b10
0000000000457b08	ldr	x0, [sp, #0x50]
0000000000457b0c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000457b10	ldursb	w8, [x29, #-0x69]
0000000000457b14	tbz	w8, #0x1f, 0x457b84
0000000000457b18	ldur	x0, [x29, #-0x80]
0000000000457b1c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000457b20	b	0x457b84
0000000000457b24	mov	x20, x0
0000000000457b28	ldrsb	w8, [x19, #0x1f]
0000000000457b2c	tbz	w8, #0x1f, 0x457b64
0000000000457b30	ldr	x0, [x25]
0000000000457b34	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000457b38	b	0x457b64
0000000000457b3c	mov	x20, x0
0000000000457b40	add	x0, sp, #0x30
0000000000457b44	bl	__ZN12_GLOBAL__N_121MonomerNamespaceSaverD1Ev
0000000000457b48	b	0x457b64
0000000000457b4c	mov	x20, x0
0000000000457b50	mov	x0, sp
0000000000457b54	bl	__ZN15SequenceHandler15RNADefaultsDataD1Ev
0000000000457b58	b	0x457b64
0000000000457b5c	b	0x457b60
0000000000457b60	mov	x20, x0
0000000000457b64	add	x0, sp, #0x50
0000000000457b68	bl	__ZN15SequenceHandler15RNADefaultsDataD1Ev
0000000000457b6c	ldrsb	w8, [sp, #0x97]
0000000000457b70	tbz	w8, #0x1f, 0x457b7c
0000000000457b74	ldr	x0, [sp, #0x80]
0000000000457b78	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000457b7c	sub	x0, x29, #0x80
0000000000457b80	bl	__ZN15SequenceHandler15RNADefaultsDataD1Ev
0000000000457b84	mov	x0, x20
0000000000457b88	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `SequenceHandler::GetSingleAndTripleLetterMaps(std::__1::map<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::less<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>, std::__1::allocator<std::__1::pair<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>>>&, std::__1::map<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::less<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>, std::__1::allocator<std::__1::pair<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>>>&)`

- **符号原名**：`__ZN15SequenceHandler28GetSingleAndTripleLetterMapsERNSt3__13mapINS0_12basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES7_NS0_4lessIS7_EENS5_INS0_4pairIKS7_S7_EEEEEESF_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：186 行

```asm
000000000045b5b4	sub	sp, sp, #0xb0
000000000045b5b8	stp	x26, x25, [sp, #0x60]
000000000045b5bc	stp	x24, x23, [sp, #0x70]
000000000045b5c0	stp	x22, x21, [sp, #0x80]
000000000045b5c4	stp	x20, x19, [sp, #0x90]
000000000045b5c8	stp	x29, x30, [sp, #0xa0]
000000000045b5cc	add	x29, sp, #0xa0
000000000045b5d0	mov	x19, x2
000000000045b5d4	mov	x20, x1
000000000045b5d8	mov	x8, sp
000000000045b5dc	bl	__ZN16CHotkeyXMLParser15GetSharedParserEv
000000000045b5e0	ldr	x21, [sp]
000000000045b5e4	adrp	x1, 468 ; 0x62f000
000000000045b5e8	add	x1, x1, #0x5d7 ; literal pool for: "AA1"
000000000045b5ec	add	x0, sp, #0x20
000000000045b5f0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000045b5f4	add	x8, sp, #0x38
000000000045b5f8	add	x1, sp, #0x20
000000000045b5fc	mov	x0, x21
000000000045b600	bl	__ZNK16CHotkeyXMLParser10GetHotkeysERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000045b604	ldrsb	w8, [sp, #0x37]
000000000045b608	tbz	w8, #0x1f, 0x45b614
000000000045b60c	ldr	x0, [sp, #0x20]
000000000045b610	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000045b614	ldr	x21, [sp, #0x8]
000000000045b618	cbz	x21, 0x45b644
000000000045b61c	add	x8, x21, #0x8
000000000045b620	mov	x9, #-0x1
000000000045b624	ldaddal	x9, x8, [x8]
000000000045b628	cbnz	x8, 0x45b644
000000000045b62c	ldr	x8, [x21]
000000000045b630	ldr	x8, [x8, #0x10]
000000000045b634	mov	x0, x21
000000000045b638	blr	x8
000000000045b63c	mov	x0, x21
000000000045b640	bl	0x575794 ; symbol stub for: __ZNSt3__119__shared_weak_count14__release_weakEv
000000000045b644	ldp	x21, x8, [sp, #0x38]
000000000045b648	cmp	x21, x8
000000000045b64c	b.eq	0x45b7f8
000000000045b650	add	x24, sp, #0x20
000000000045b654	mov	x25, sp
000000000045b658	adrp	x22, 543 ; 0x67a000
000000000045b65c	ldr	x22, [x22, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000045b660	adrp	x23, 443 ; 0x616000
000000000045b664	add	x23, x23, #0x98c ; literal pool for: "D-"
000000000045b668	ldr	x8, [x21]
000000000045b66c	ldrsb	w9, [x8, #0x2f]
000000000045b670	tbnz	w9, #0x1f, 0x45b688
000000000045b674	ldr	q0, [x8, #0x18]!
000000000045b678	str	q0, [sp, #0x20]
000000000045b67c	ldr	x8, [x8, #0x10]
000000000045b680	str	x8, [sp, #0x30]
000000000045b684	b	0x45b694
000000000045b688	ldp	x1, x2, [x8, #0x18]
000000000045b68c	add	x0, sp, #0x20
000000000045b690	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
000000000045b694	ldr	x8, [x21]
000000000045b698	ldrsb	w9, [x8, #0x47]
000000000045b69c	tbnz	w9, #0x1f, 0x45b6b4
000000000045b6a0	ldr	q0, [x8, #0x30]!
000000000045b6a4	str	q0, [sp]
000000000045b6a8	ldr	x8, [x8, #0x10]
000000000045b6ac	str	x8, [sp, #0x10]
000000000045b6b0	b	0x45b6c0
000000000045b6b4	ldp	x1, x2, [x8, #0x30]
000000000045b6b8	mov	x0, sp
000000000045b6bc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
000000000045b6c0	stur	x24, [x29, #-0x48]
000000000045b6c4	add	x1, sp, #0x20
000000000045b6c8	sub	x3, x29, #0x48
000000000045b6cc	add	x4, sp, #0x50
000000000045b6d0	mov	x0, x20
000000000045b6d4	mov	x2, x22
000000000045b6d8	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_EENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE25__emplace_unique_key_argsIS7_JRKNS_21piecewise_construct_tENS_5tupleIJRKS7_EEENSJ_IJEEEEEENS_4pairINS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
000000000045b6dc	add	x0, x0, #0x38
000000000045b6e0	mov	x1, sp
000000000045b6e4	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
000000000045b6e8	stur	x25, [x29, #-0x48]
000000000045b6ec	mov	x1, sp
000000000045b6f0	sub	x3, x29, #0x48
000000000045b6f4	add	x4, sp, #0x50
000000000045b6f8	mov	x0, x19
000000000045b6fc	mov	x2, x22
000000000045b700	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_EENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE25__emplace_unique_key_argsIS7_JRKNS_21piecewise_construct_tENS_5tupleIJRKS7_EEENSJ_IJEEEEEENS_4pairINS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
000000000045b704	add	x0, x0, #0x38
000000000045b708	add	x1, sp, #0x20
000000000045b70c	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
000000000045b710	mov	x26, #0x0
000000000045b714	ldrsb	w8, [sp, #0x37]
000000000045b718	tbnz	w8, #0x1f, 0x45b730
000000000045b71c	and	x8, x8, #0xff
000000000045b720	cmp	x26, x8
000000000045b724	b.hs	0x45b764
000000000045b728	add	x8, sp, #0x20
000000000045b72c	b	0x45b740
000000000045b730	ldr	x8, [sp, #0x28]
000000000045b734	cmp	x26, x8
000000000045b738	b.hs	0x45b764
000000000045b73c	ldr	x8, [sp, #0x20]
000000000045b740	ldrsb	w0, [x8, x26]
000000000045b744	bl	0x575ae8 ; symbol stub for: ___tolower
000000000045b748	ldrsb	w8, [sp, #0x37]
000000000045b74c	ldr	x9, [sp, #0x20]
000000000045b750	cmp	w8, #0x0
000000000045b754	csel	x8, x9, x24, lt
000000000045b758	strb	w0, [x8, x26]
000000000045b75c	add	x26, x26, #0x1
000000000045b760	b	0x45b714
000000000045b764	mov	x0, sp
000000000045b768	mov	x1, #0x0
000000000045b76c	mov	x2, x23
000000000045b770	bl	0x5754dc ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6insertEmPKc
000000000045b774	stur	x24, [x29, #-0x48]
000000000045b778	add	x1, sp, #0x20
000000000045b77c	sub	x3, x29, #0x48
000000000045b780	add	x4, sp, #0x50
000000000045b784	mov	x0, x20
000000000045b788	mov	x2, x22
000000000045b78c	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_EENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE25__emplace_unique_key_argsIS7_JRKNS_21piecewise_construct_tENS_5tupleIJRKS7_EEENSJ_IJEEEEEENS_4pairINS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
000000000045b790	add	x0, x0, #0x38
000000000045b794	mov	x1, sp
000000000045b798	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
000000000045b79c	stur	x25, [x29, #-0x48]
000000000045b7a0	mov	x1, sp
000000000045b7a4	sub	x3, x29, #0x48
000000000045b7a8	add	x4, sp, #0x50
000000000045b7ac	mov	x0, x19
000000000045b7b0	mov	x2, x22
000000000045b7b4	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_EENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE25__emplace_unique_key_argsIS7_JRKNS_21piecewise_construct_tENS_5tupleIJRKS7_EEENSJ_IJEEEEEENS_4pairINS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
000000000045b7b8	add	x0, x0, #0x38
000000000045b7bc	add	x1, sp, #0x20
000000000045b7c0	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
000000000045b7c4	ldrsb	w8, [sp, #0x17]
000000000045b7c8	tbz	w8, #0x1f, 0x45b7d4
000000000045b7cc	ldr	x0, [sp]
000000000045b7d0	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000045b7d4	ldrsb	w8, [sp, #0x37]
000000000045b7d8	tbz	w8, #0x1f, 0x45b7e4
000000000045b7dc	ldr	x0, [sp, #0x20]
000000000045b7e0	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000045b7e4	add	x21, x21, #0x8
000000000045b7e8	ldr	x8, [sp, #0x40]
000000000045b7ec	cmp	x21, x8
000000000045b7f0	b.ne	0x45b668
000000000045b7f4	ldr	x21, [sp, #0x38]
000000000045b7f8	cbz	x21, 0x45b808
000000000045b7fc	str	x21, [sp, #0x40]
000000000045b800	mov	x0, x21
000000000045b804	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000045b808	ldp	x29, x30, [sp, #0xa0]
000000000045b80c	ldp	x20, x19, [sp, #0x90]
000000000045b810	ldp	x22, x21, [sp, #0x80]
000000000045b814	ldp	x24, x23, [sp, #0x70]
000000000045b818	ldp	x26, x25, [sp, #0x60]
000000000045b81c	add	sp, sp, #0xb0
000000000045b820	ret
000000000045b824	mov	x19, x0
000000000045b828	ldrsb	w8, [sp, #0x37]
000000000045b82c	tbz	w8, #0x1f, 0x45b840
000000000045b830	ldr	x0, [sp, #0x20]
000000000045b834	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000045b838	b	0x45b840
000000000045b83c	mov	x19, x0
000000000045b840	mov	x0, sp
000000000045b844	bl	__ZNSt3__110shared_ptrIK16CHotkeyXMLParserED2B8ue170006Ev
000000000045b848	b	0x45b894
000000000045b84c	mov	x19, x0
000000000045b850	b	0x45b874
000000000045b854	mov	x19, x0
000000000045b858	b	0x45b884
000000000045b85c	b	0x45b860
000000000045b860	mov	x19, x0
000000000045b864	ldrsb	w8, [sp, #0x17]
000000000045b868	tbz	w8, #0x1f, 0x45b874
000000000045b86c	ldr	x0, [sp]
000000000045b870	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000045b874	ldrsb	w8, [sp, #0x37]
000000000045b878	tbz	w8, #0x1f, 0x45b884
000000000045b87c	ldr	x0, [sp, #0x20]
000000000045b880	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000045b884	ldr	x0, [sp, #0x38]
000000000045b888	cbz	x0, 0x45b894
000000000045b88c	str	x0, [sp, #0x40]
000000000045b890	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000045b894	mov	x0, x19
000000000045b898	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `SequenceHandler::WrapSequence()`

- **符号原名**：`__ZN15SequenceHandler12WrapSequenceEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：180 行

```asm
0000000000455bac	sub	sp, sp, #0xf0
0000000000455bb0	stp	x26, x25, [sp, #0xa0]
0000000000455bb4	stp	x24, x23, [sp, #0xb0]
0000000000455bb8	stp	x22, x21, [sp, #0xc0]
0000000000455bbc	stp	x20, x19, [sp, #0xd0]
0000000000455bc0	stp	x29, x30, [sp, #0xe0]
0000000000455bc4	add	x29, sp, #0xe0
0000000000455bc8	ldr	x8, [x0, #0x20]
0000000000455bcc	cmp	x8, #0x1
0000000000455bd0	b.ne	0x455de8
0000000000455bd4	mov	x19, x0
0000000000455bd8	ldr	x8, [x0, #0x10]
0000000000455bdc	ldr	x20, [x8, #0x20]
0000000000455be0	cbz	x20, 0x455de8
0000000000455be4	mov	x0, x20
0000000000455be8	bl	__ZNK8CDObject11GetFragmentEv
0000000000455bec	cbz	x0, 0x455de8
0000000000455bf0	mov	x0, #0x0
0000000000455bf4	stp	xzr, xzr, [x29, #-0x60]
0000000000455bf8	stur	xzr, [x29, #-0x50]
0000000000455bfc	stp	xzr, xzr, [sp, #0x68]
0000000000455c00	str	xzr, [sp, #0x78]
0000000000455c04	ldr	x8, [x19, #0x20]
0000000000455c08	cmp	x8, #0x1
0000000000455c0c	b.ne	0x455c20
0000000000455c10	ldr	x8, [x19, #0x10]
0000000000455c14	ldr	x0, [x8, #0x20]
0000000000455c18	cbz	x0, 0x455c20
0000000000455c1c	bl	__ZNK8CDObject11GetFragmentEv
0000000000455c20	add	x0, x0, #0xf0
0000000000455c24	sub	x2, x29, #0x60
0000000000455c28	add	x3, sp, #0x68
0000000000455c2c	mov	x1, #0x0
0000000000455c30	bl	__ZN14SequenceHelper30FindShortestPathBetweenTerminiERK11CDObjectSetI8CDObjectEPS0_I6CDAtomERNSt3__16vectorIPS5_NS8_9allocatorISA_EEEERNS9_IP6CDBondNSB_ISG_EEEE
0000000000455c34	stp	xzr, xzr, [sp, #0x50]
0000000000455c38	str	xzr, [sp, #0x60]
0000000000455c3c	ldur	x22, [x29, #-0x60]
0000000000455c40	add	x8, sp, #0x8
0000000000455c44	add	x23, x8, #0x8
0000000000455c48	mov	w24, #0xaaab
0000000000455c4c	movk	w24, #0xaaaa, lsl #16
0000000000455c50	ldur	x8, [x29, #-0x58]
0000000000455c54	cmp	x22, x8
0000000000455c58	b.eq	0x455db8
0000000000455c5c	stp	xzr, xzr, [x23]
0000000000455c60	str	x23, [sp, #0x8]
0000000000455c64	ldr	x0, [x22]
0000000000455c68	bl	__ZNK6CDAtom9IsResidueEv
0000000000455c6c	tbnz	w0, #0x0, 0x455c7c
0000000000455c70	ldr	x0, [x22]
0000000000455c74	bl	__ZNK6CDAtom18GetExpandedResidueEv
0000000000455c78	cbz	x0, 0x455d00
0000000000455c7c	ldr	x8, [x22]
0000000000455c80	stur	x8, [x29, #-0x48]
0000000000455c84	add	x0, sp, #0x8
0000000000455c88	sub	x1, x29, #0x48
0000000000455c8c	sub	x2, x29, #0x48
0000000000455c90	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
0000000000455c94	ldr	x0, [x22]
0000000000455c98	bl	__ZNK6CDAtom18GetExpandedResidueEv
0000000000455c9c	cbz	x0, 0x455cac
0000000000455ca0	add	x1, x0, #0x10
0000000000455ca4	add	x0, sp, #0x8
0000000000455ca8	bl	0x57367c ; symbol stub for: __ZN11CDObjectSetI8CDObjectE5UnionERKS1_
0000000000455cac	ldp	x21, x25, [sp, #0x50]
0000000000455cb0	cmp	x21, x25
0000000000455cb4	b.eq	0x455cf4
0000000000455cb8	ldr	x8, [x21, #0x10]
0000000000455cbc	ldr	x9, [sp, #0x18]
0000000000455cc0	cmp	x8, x9
0000000000455cc4	b.ne	0x455cd8
0000000000455cc8	add	x1, sp, #0x8
0000000000455ccc	mov	x0, x21
0000000000455cd0	bl	__ZNK5CDSetI8CDObject16CDInstanceIDLessIS0_EE8ContainsERKS3_
0000000000455cd4	tbnz	w0, #0x0, 0x455ce8
0000000000455cd8	add	x21, x21, #0x18
0000000000455cdc	cmp	x21, x25
0000000000455ce0	b.ne	0x455cb8
0000000000455ce4	mov	x21, x25
0000000000455ce8	mov	x8, x21
0000000000455cec	ldr	x21, [sp, #0x58]
0000000000455cf0	b	0x455cf8
0000000000455cf4	mov	x8, x21
0000000000455cf8	cmp	x8, x21
0000000000455cfc	b.eq	0x455d1c
0000000000455d00	mov	x21, #0x0
0000000000455d04	ldr	x1, [sp, #0x10]
0000000000455d08	add	x0, sp, #0x8
0000000000455d0c	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000455d10	add	x22, x22, #0x8
0000000000455d14	cbz	x21, 0x455c50
0000000000455d18	b	0x455d58
0000000000455d1c	add	x0, sp, #0x50
0000000000455d20	add	x1, sp, #0x8
0000000000455d24	bl	__ZNSt3__16vectorI11CDObjectSetI8CDObjectENS_9allocatorIS3_EEE9push_backB8ue170006ERKS3_
0000000000455d28	stur	x20, [x29, #-0x48]
0000000000455d2c	add	x0, sp, #0x8
0000000000455d30	sub	x1, x29, #0x48
0000000000455d34	bl	__ZNKSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE4findIPKS1_EENS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEERKT_
0000000000455d38	cmp	x23, x0
0000000000455d3c	b.eq	0x455d00
0000000000455d40	ldp	x9, x8, [sp, #0x50]
0000000000455d44	sub	x8, x8, x9
0000000000455d48	lsr	x8, x8, #3
0000000000455d4c	mul	w8, w8, w24
0000000000455d50	sxtw	x21, w8
0000000000455d54	b	0x455d04
0000000000455d58	ldr	x8, [x19, #0x20]
0000000000455d5c	cmp	x8, #0x1
0000000000455d60	b.ne	0x455d7c
0000000000455d64	ldr	x8, [x19, #0x10]
0000000000455d68	ldr	x0, [x8, #0x20]
0000000000455d6c	cbz	x0, 0x455d7c
0000000000455d70	bl	__ZNK8CDObject11GetFragmentEv
0000000000455d74	mov	x20, x0
0000000000455d78	b	0x455d80
0000000000455d7c	mov	x20, #0x0
0000000000455d80	add	x0, sp, #0x8
0000000000455d84	mov	x1, x21
0000000000455d88	bl	__ZN9CDVariantC1Ei
0000000000455d8c	ldr	x8, [x20]
0000000000455d90	ldr	x8, [x8, #0x58]
0000000000455d94	add	x2, sp, #0x8
0000000000455d98	mov	x0, x20
0000000000455d9c	mov	w1, #0x82b
0000000000455da0	blr	x8
0000000000455da4	add	x0, sp, #0x8
0000000000455da8	bl	__ZN9CDVariantD1Ev
0000000000455dac	mov	x0, x19
0000000000455db0	mov	w1, #0x0
0000000000455db4	bl	__ZN15SequenceHandler30CleanUpActiveSequenceFragmentsEb
0000000000455db8	add	x8, sp, #0x50
0000000000455dbc	str	x8, [sp, #0x8]
0000000000455dc0	add	x0, sp, #0x8
0000000000455dc4	bl	__ZNSt3__16vectorI11CDObjectSetI8CDObjectENS_9allocatorIS3_EEE16__destroy_vectorclB8ue170006Ev
0000000000455dc8	ldr	x0, [sp, #0x68]
0000000000455dcc	cbz	x0, 0x455dd8
0000000000455dd0	str	x0, [sp, #0x70]
0000000000455dd4	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000455dd8	ldur	x0, [x29, #-0x60]
0000000000455ddc	cbz	x0, 0x455de8
0000000000455de0	stur	x0, [x29, #-0x58]
0000000000455de4	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000455de8	mov	w0, #0x0
0000000000455dec	ldp	x29, x30, [sp, #0xe0]
0000000000455df0	ldp	x20, x19, [sp, #0xd0]
0000000000455df4	ldp	x22, x21, [sp, #0xc0]
0000000000455df8	ldp	x24, x23, [sp, #0xb0]
0000000000455dfc	ldp	x26, x25, [sp, #0xa0]
0000000000455e00	add	sp, sp, #0xf0
0000000000455e04	ret
0000000000455e08	mov	x19, x0
0000000000455e0c	add	x0, sp, #0x8
0000000000455e10	bl	__ZN9CDVariantD1Ev
0000000000455e14	b	0x455e44
0000000000455e18	b	0x455e1c
0000000000455e1c	mov	x19, x0
0000000000455e20	b	0x455e44
0000000000455e24	mov	x19, x0
0000000000455e28	b	0x455e54
0000000000455e2c	b	0x455e34
0000000000455e30	b	0x455e34
0000000000455e34	mov	x19, x0
0000000000455e38	ldr	x1, [sp, #0x10]
0000000000455e3c	add	x0, sp, #0x8
0000000000455e40	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000455e44	add	x8, sp, #0x50
0000000000455e48	str	x8, [sp, #0x8]
0000000000455e4c	add	x0, sp, #0x8
0000000000455e50	bl	__ZNSt3__16vectorI11CDObjectSetI8CDObjectENS_9allocatorIS3_EEE16__destroy_vectorclB8ue170006Ev
0000000000455e54	ldr	x0, [sp, #0x68]
0000000000455e58	cbz	x0, 0x455e64
0000000000455e5c	str	x0, [sp, #0x70]
0000000000455e60	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000455e64	ldur	x0, [x29, #-0x60]
0000000000455e68	cbz	x0, 0x455e74
0000000000455e6c	stur	x0, [x29, #-0x58]
0000000000455e70	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000455e74	mov	x0, x19
0000000000455e78	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `SequenceHandler::FindResidueEndAtoms(CDChemicalProperty*)`

- **符号原名**：`__ZN15SequenceHandler19FindResidueEndAtomsEP18CDChemicalProperty`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：172 行

```asm
000000000045c35c	sub	sp, sp, #0xa0
000000000045c360	stp	x28, x27, [sp, #0x40]
000000000045c364	stp	x26, x25, [sp, #0x50]
000000000045c368	stp	x24, x23, [sp, #0x60]
000000000045c36c	stp	x22, x21, [sp, #0x70]
000000000045c370	stp	x20, x19, [sp, #0x80]
000000000045c374	stp	x29, x30, [sp, #0x90]
000000000045c378	add	x29, sp, #0x90
000000000045c37c	mov	x21, x1
000000000045c380	mov	x19, x8
000000000045c384	add	x8, sp, #0x18
000000000045c388	stp	xzr, xzr, [sp, #0x20]
000000000045c38c	add	x22, x8, #0x8
000000000045c390	str	x22, [sp, #0x18]
000000000045c394	add	x20, x1, #0x10
000000000045c398	add	x0, sp, #0x18
000000000045c39c	mov	x1, x20
000000000045c3a0	bl	__ZN11CDObjectSetI6CDAtomE5UnionERKS_I8CDObjectE
000000000045c3a4	stp	xzr, xzr, [sp]
000000000045c3a8	str	xzr, [sp, #0x10]
000000000045c3ac	ldr	x26, [sp, #0x18]
000000000045c3b0	cmp	x26, x22
000000000045c3b4	b.eq	0x45c4f8
000000000045c3b8	add	x23, x21, #0x18
000000000045c3bc	mov	x8, sp
000000000045c3c0	add	x21, x8, #0x10
000000000045c3c4	mov	x24, #0x7ffffffffffffff8
000000000045c3c8	mov	x25, #0x1fffffffffffffff
000000000045c3cc	ldr	x0, [x26, #0x20]
000000000045c3d0	bl	__ZNK6CDAtom16GetChemicalBondsEv
000000000045c3d4	ldr	x27, [x0]
000000000045c3d8	ldr	x0, [x26, #0x20]
000000000045c3dc	bl	__ZNK6CDAtom16GetChemicalBondsEv
000000000045c3e0	ldr	x8, [x0, #0x8]
000000000045c3e4	cmp	x27, x8
000000000045c3e8	b.eq	0x45c4b8
000000000045c3ec	ldr	x8, [x27]
000000000045c3f0	str	x8, [sp, #0x30]
000000000045c3f4	cbz	x8, 0x45c40c
000000000045c3f8	add	x1, sp, #0x30
000000000045c3fc	mov	x0, x20
000000000045c400	bl	__ZNKSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE4findIPKS1_EENS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEERKT_
000000000045c404	cmp	x23, x0
000000000045c408	b.ne	0x45c4b0
000000000045c40c	ldp	x8, x9, [sp, #0x8]
000000000045c410	cmp	x8, x9
000000000045c414	b.eq	0x45c428
000000000045c418	ldr	x9, [x26, #0x20]
000000000045c41c	str	x9, [x8], #0x8
000000000045c420	str	x8, [sp, #0x8]
000000000045c424	b	0x45c4b0
000000000045c428	ldr	x9, [sp]
000000000045c42c	sub	x8, x8, x9
000000000045c430	asr	x28, x8, #3
000000000045c434	add	x9, x28, #0x1
000000000045c438	lsr	x10, x9, #61
000000000045c43c	cbnz	x10, 0x45c5ac
000000000045c440	asr	x10, x8, #2
000000000045c444	cmp	x10, x9
000000000045c448	csel	x9, x10, x9, hi
000000000045c44c	cmp	x8, x24
000000000045c450	csel	x1, x9, x25, lo
000000000045c454	cbz	x1, 0x45c464
000000000045c458	mov	x0, x21
000000000045c45c	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP6CDAtomEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
000000000045c460	b	0x45c468
000000000045c464	mov	x0, #0x0
000000000045c468	add	x9, x0, x28, lsl #3
000000000045c46c	ldr	x8, [x26, #0x20]
000000000045c470	mov	x10, x9
000000000045c474	str	x8, [x10], #0x8
000000000045c478	ldp	x11, x8, [sp]
000000000045c47c	cmp	x8, x11
000000000045c480	b.eq	0x45c498
000000000045c484	ldr	x12, [x8, #-0x8]!
000000000045c488	str	x12, [x9, #-0x8]!
000000000045c48c	cmp	x8, x11
000000000045c490	b.ne	0x45c484
000000000045c494	ldr	x8, [sp]
000000000045c498	add	x11, x0, x1, lsl #3
000000000045c49c	stp	x9, x10, [sp]
000000000045c4a0	str	x11, [sp, #0x10]
000000000045c4a4	cbz	x8, 0x45c4b0
000000000045c4a8	mov	x0, x8
000000000045c4ac	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000045c4b0	add	x27, x27, #0x8
000000000045c4b4	b	0x45c3d8
000000000045c4b8	ldr	x9, [x26, #0x8]
000000000045c4bc	cbz	x9, 0x45c4d0
000000000045c4c0	mov	x8, x9
000000000045c4c4	ldr	x9, [x9]
000000000045c4c8	cbnz	x9, 0x45c4c0
000000000045c4cc	b	0x45c4e4
000000000045c4d0	ldr	x8, [x26, #0x10]
000000000045c4d4	ldr	x9, [x8]
000000000045c4d8	cmp	x9, x26
000000000045c4dc	mov	x26, x8
000000000045c4e0	b.ne	0x45c4d0
000000000045c4e4	mov	x26, x8
000000000045c4e8	cmp	x8, x22
000000000045c4ec	b.ne	0x45c3cc
000000000045c4f0	ldp	x20, x21, [sp]
000000000045c4f4	b	0x45c500
000000000045c4f8	mov	x20, #0x0
000000000045c4fc	mov	x21, #0x0
000000000045c500	mov	x8, x19
000000000045c504	str	xzr, [x8, #0x8]!
000000000045c508	str	xzr, [x19, #0x10]
000000000045c50c	str	x8, [x19]
000000000045c510	sub	x9, x21, x20
000000000045c514	cmp	x9, #0x17
000000000045c518	b.hi	0x45c53c
000000000045c51c	stp	x19, x8, [sp, #0x30]
000000000045c520	cmp	x20, x21
000000000045c524	b.eq	0x45c570
000000000045c528	add	x0, sp, #0x30
000000000045c52c	mov	x1, x20
000000000045c530	bl	__ZNSt3__115insert_iteratorINS_3setIP6CDAtom16CDInstanceIDLessIS2_ENS_9allocatorIS3_EEEEEaSB8ue170006ERKS3_
000000000045c534	add	x20, x20, #0x8
000000000045c538	b	0x45c520
000000000045c53c	mov	x0, sp
000000000045c540	bl	__ZN14SequenceHelper10GetMinTermERKNSt3__16vectorIP6CDAtomNS0_9allocatorIS3_EEEE
000000000045c544	mov	x20, x1
000000000045c548	str	x0, [sp, #0x30]
000000000045c54c	add	x1, sp, #0x30
000000000045c550	add	x2, sp, #0x30
000000000045c554	mov	x0, x19
000000000045c558	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000045c55c	str	x20, [sp, #0x30]
000000000045c560	add	x1, sp, #0x30
000000000045c564	add	x2, sp, #0x30
000000000045c568	mov	x0, x19
000000000045c56c	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000045c570	ldr	x0, [sp]
000000000045c574	cbz	x0, 0x45c580
000000000045c578	str	x0, [sp, #0x8]
000000000045c57c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000045c580	ldr	x1, [sp, #0x20]
000000000045c584	add	x0, sp, #0x18
000000000045c588	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000045c58c	ldp	x29, x30, [sp, #0x90]
000000000045c590	ldp	x20, x19, [sp, #0x80]
000000000045c594	ldp	x22, x21, [sp, #0x70]
000000000045c598	ldp	x24, x23, [sp, #0x60]
000000000045c59c	ldp	x26, x25, [sp, #0x50]
000000000045c5a0	ldp	x28, x27, [sp, #0x40]
000000000045c5a4	add	sp, sp, #0xa0
000000000045c5a8	ret
000000000045c5ac	mov	x0, sp
000000000045c5b0	bl	__ZNKSt3__16vectorIP6CDAtomNS_9allocatorIS2_EEE20__throw_length_errorB8ue170006Ev
000000000045c5b4	brk	#0x1
000000000045c5b8	mov	x20, x0
000000000045c5bc	b	0x45c5f8
000000000045c5c0	b	0x45c5c4
000000000045c5c4	mov	x20, x0
000000000045c5c8	ldr	x1, [x19, #0x8]
000000000045c5cc	mov	x0, x19
000000000045c5d0	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000045c5d4	b	0x45c5e8
000000000045c5d8	b	0x45c5e4
000000000045c5dc	b	0x45c5e4
000000000045c5e0	b	0x45c5e4
000000000045c5e4	mov	x20, x0
000000000045c5e8	ldr	x0, [sp]
000000000045c5ec	cbz	x0, 0x45c5f8
000000000045c5f0	str	x0, [sp, #0x8]
000000000045c5f4	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000045c5f8	ldr	x1, [sp, #0x20]
000000000045c5fc	add	x0, sp, #0x18
000000000045c600	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000045c604	mov	x0, x20
000000000045c608	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `SequenceHandler::IsAminoAcidNameChangeable(CDAtom*)`

- **符号原名**：`__ZN15SequenceHandler25IsAminoAcidNameChangeableEP6CDAtom`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：164 行

```asm
000000000045b89c	sub	sp, sp, #0x190
000000000045b8a0	stp	x28, x27, [sp, #0x160]
000000000045b8a4	stp	x20, x19, [sp, #0x170]
000000000045b8a8	stp	x29, x30, [sp, #0x180]
000000000045b8ac	add	x29, sp, #0x180
000000000045b8b0	mov	x19, x1
000000000045b8b4	mov	x0, x1
000000000045b8b8	bl	__ZNK6CDAtom9IsResidueEv
000000000045b8bc	tbnz	w0, #0x0, 0x45b8d8
000000000045b8c0	mov	x0, x19
000000000045b8c4	bl	__ZNK6CDAtom16GetChemicalBondsEv
000000000045b8c8	ldp	x9, x8, [x0]
000000000045b8cc	sub	x8, x8, x9
000000000045b8d0	cmp	x8, #0x8
000000000045b8d4	b.eq	0x45b924
000000000045b8d8	mov	x0, x19
000000000045b8dc	bl	__ZNK6CDAtom9IsPeptideEv
000000000045b8e0	cbz	w0, 0x45b8ec
000000000045b8e4	add	x8, x19, #0xf8
000000000045b8e8	b	0x45b904
000000000045b8ec	mov	x0, x19
000000000045b8f0	bl	__ZNK6CDAtom19IsInExpandedPeptideEv
000000000045b8f4	cbz	w0, 0x45b924
000000000045b8f8	mov	x0, x19
000000000045b8fc	bl	__ZNK6CDAtom18GetExpandedResidueEv
000000000045b900	add	x8, x0, #0xe0
000000000045b904	ldr	x8, [x8]
000000000045b908	ldrsb	w9, [x8, #0x107]
000000000045b90c	tbnz	w9, #0x1f, 0x45b92c
000000000045b910	ldr	q0, [x8, #0xf0]!
000000000045b914	stur	q0, [x29, #-0x40]
000000000045b918	ldr	x8, [x8, #0x10]
000000000045b91c	stur	x8, [x29, #-0x30]
000000000045b920	b	0x45b938
000000000045b924	mov	w19, #0x0
000000000045b928	b	0x45ba94
000000000045b92c	ldp	x1, x2, [x8, #0xf0]
000000000045b930	sub	x0, x29, #0x40
000000000045b934	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
000000000045b938	ldursb	w8, [x29, #-0x29]
000000000045b93c	tbnz	w8, #0x1f, 0x45b954
000000000045b940	ldur	q0, [x29, #-0x40]
000000000045b944	stur	q0, [x29, #-0x60]
000000000045b948	ldur	x8, [x29, #-0x30]
000000000045b94c	stur	x8, [x29, #-0x50]
000000000045b950	b	0x45b960
000000000045b954	ldp	x1, x2, [x29, #-0x40]
000000000045b958	sub	x0, x29, #0x60
000000000045b95c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
000000000045b960	adrp	x2, 442 ; 0x615000
000000000045b964	add	x2, x2, #0x82 ; literal pool for: "("
000000000045b968	add	x0, sp, #0x48
000000000045b96c	sub	x1, x29, #0x40
000000000045b970	mov	w3, #0x0
000000000045b974	bl	0x5741ec ; symbol stub for: __ZN2cs11csTokenizerC1ERKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEEPKcj
000000000045b978	stp	xzr, xzr, [sp, #0x30]
000000000045b97c	str	xzr, [sp, #0x40]
000000000045b980	add	x0, sp, #0x48
000000000045b984	add	x1, sp, #0x30
000000000045b988	mov	x2, #0x0
000000000045b98c	mov	x3, #0x0
000000000045b990	bl	0x5741d4 ; symbol stub for: __ZN2cs11csTokenizer4NextERNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEEPcS9_
000000000045b994	ldrb	w8, [sp, #0x47]
000000000045b998	sxtb	w9, w8
000000000045b99c	ldr	x10, [sp, #0x38]
000000000045b9a0	cmp	w9, #0x0
000000000045b9a4	csel	x8, x10, x8, lt
000000000045b9a8	cmp	x8, #0x1
000000000045b9ac	b.ne	0x45b9c0
000000000045b9b0	sub	x0, x29, #0x60
000000000045b9b4	add	x1, sp, #0x30
000000000045b9b8	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
000000000045b9bc	b	0x45b9ec
000000000045b9c0	bl	__ZN17LocatableServiceTI15NicknameServiceE10GetServiceEv
000000000045b9c4	ldr	x8, [x0]
000000000045b9c8	ldr	x8, [x8, #0x38]
000000000045b9cc	add	x1, sp, #0x30
000000000045b9d0	mov	w2, #0x0
000000000045b9d4	mov	x3, #0x0
000000000045b9d8	blr	x8
000000000045b9dc	cbz	x0, 0x45b9ec
000000000045b9e0	add	x1, x0, #0x8
000000000045b9e4	sub	x0, x29, #0x60
000000000045b9e8	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
000000000045b9ec	add	x8, sp, #0x18
000000000045b9f0	add	x20, x8, #0x8
000000000045b9f4	stp	xzr, xzr, [sp, #0x20]
000000000045b9f8	stp	xzr, x20, [sp, #0x10]
000000000045b9fc	mov	x8, sp
000000000045ba00	add	x19, x8, #0x8
000000000045ba04	stp	x19, xzr, [sp]
000000000045ba08	add	x1, sp, #0x18
000000000045ba0c	mov	x2, sp
000000000045ba10	bl	__ZN15SequenceHandler28GetSingleAndTripleLetterMapsERNSt3__13mapINS0_12basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES7_NS0_4lessIS7_EENS5_INS0_4pairIKS7_S7_EEEEEESF_
000000000045ba14	add	x0, sp, #0x18
000000000045ba18	sub	x1, x29, #0x60
000000000045ba1c	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_EENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE4findIS7_EENS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEERKT_
000000000045ba20	cmp	x20, x0
000000000045ba24	b.eq	0x45ba30
000000000045ba28	mov	w19, #0x1
000000000045ba2c	b	0x45ba44
000000000045ba30	mov	x0, sp
000000000045ba34	sub	x1, x29, #0x60
000000000045ba38	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_EENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE4findIS7_EENS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEERKT_
000000000045ba3c	cmp	x19, x0
000000000045ba40	cset	w19, ne
000000000045ba44	ldr	x1, [sp, #0x8]
000000000045ba48	mov	x0, sp
000000000045ba4c	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_EENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
000000000045ba50	ldr	x1, [sp, #0x20]
000000000045ba54	add	x0, sp, #0x18
000000000045ba58	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_EENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
000000000045ba5c	ldrsb	w8, [sp, #0x47]
000000000045ba60	tbz	w8, #0x1f, 0x45ba6c
000000000045ba64	ldr	x0, [sp, #0x30]
000000000045ba68	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000045ba6c	add	x0, sp, #0x48
000000000045ba70	bl	__ZN2cs11csTokenizerD2Ev
000000000045ba74	ldursb	w8, [x29, #-0x49]
000000000045ba78	tbz	w8, #0x1f, 0x45ba84
000000000045ba7c	ldur	x0, [x29, #-0x60]
000000000045ba80	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000045ba84	ldursb	w8, [x29, #-0x29]
000000000045ba88	tbz	w8, #0x1f, 0x45ba94
000000000045ba8c	ldur	x0, [x29, #-0x40]
000000000045ba90	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000045ba94	mov	x0, x19
000000000045ba98	ldp	x29, x30, [sp, #0x180]
000000000045ba9c	ldp	x20, x19, [sp, #0x170]
000000000045baa0	ldp	x28, x27, [sp, #0x160]
000000000045baa4	add	sp, sp, #0x190
000000000045baa8	ret
000000000045baac	b	0x45babc
000000000045bab0	mov	x19, x0
000000000045bab4	b	0x45bb14
000000000045bab8	b	0x45babc
000000000045babc	mov	x19, x0
000000000045bac0	ldr	x1, [sp, #0x8]
000000000045bac4	mov	x0, sp
000000000045bac8	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_EENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
000000000045bacc	ldr	x1, [sp, #0x20]
000000000045bad0	add	x0, sp, #0x18
000000000045bad4	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_EENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
000000000045bad8	b	0x45baec
000000000045badc	mov	x19, x0
000000000045bae0	b	0x45bb04
000000000045bae4	b	0x45bae8
000000000045bae8	mov	x19, x0
000000000045baec	ldrsb	w8, [sp, #0x47]
000000000045baf0	tbz	w8, #0x1f, 0x45bafc
000000000045baf4	ldr	x0, [sp, #0x30]
000000000045baf8	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000045bafc	add	x0, sp, #0x48
000000000045bb00	bl	__ZN2cs11csTokenizerD2Ev
000000000045bb04	ldursb	w8, [x29, #-0x49]
000000000045bb08	tbz	w8, #0x1f, 0x45bb14
000000000045bb0c	ldur	x0, [x29, #-0x60]
000000000045bb10	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000045bb14	ldursb	w8, [x29, #-0x29]
000000000045bb18	tbz	w8, #0x1f, 0x45bb24
000000000045bb1c	ldur	x0, [x29, #-0x40]
000000000045bb20	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000045bb24	mov	x0, x19
000000000045bb28	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `SequenceHandler::OnDeleteKey()`

- **符号原名**：`__ZN15SequenceHandler11OnDeleteKeyEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：149 行

```asm
0000000000454828	sub	sp, sp, #0x70
000000000045482c	stp	x26, x25, [sp, #0x20]
0000000000454830	stp	x24, x23, [sp, #0x30]
0000000000454834	stp	x22, x21, [sp, #0x40]
0000000000454838	stp	x20, x19, [sp, #0x50]
000000000045483c	stp	x29, x30, [sp, #0x60]
0000000000454840	add	x29, sp, #0x60
0000000000454844	mov	x19, x0
0000000000454848	ldr	x0, [x0, #0x8]
000000000045484c	bl	__ZN12DocumentBase11GetMainPageEv
0000000000454850	bl	__ZNK4Page20GetEditingTextObjectEv
0000000000454854	cbnz	x0, 0x454a30
0000000000454858	ldr	w20, [x19, #0x30]
000000000045485c	add	x21, x19, #0x10
0000000000454860	add	x0, sp, #0x8
0000000000454864	mov	x1, x21
0000000000454868	bl	__ZNSt3__13setIP6CDAtomNS_4lessIS2_EENS_9allocatorIS2_EEEC2B8ue170006ERKS7_
000000000045486c	ldr	x8, [sp, #0x18]
0000000000454870	cbz	x8, 0x4548cc
0000000000454874	ldr	x8, [x19, #0x20]
0000000000454878	cmp	x8, #0x1
000000000045487c	b.ne	0x454914
0000000000454880	ldr	x8, [x21]
0000000000454884	ldr	x0, [x8, #0x20]
0000000000454888	bl	__ZN12_GLOBAL__N_115FindNextResidueEP6CDAtom
000000000045488c	mov	x22, x0
0000000000454890	cbz	x0, 0x4548c4
0000000000454894	mov	x0, x22
0000000000454898	bl	__ZNK6CDAtom16IsRNABaseMonomerEv
000000000045489c	cbz	w0, 0x4548c4
00000000004548a0	mov	x0, x22
00000000004548a4	bl	__ZNK6CDAtom16GetChemicalBondsEv
00000000004548a8	ldp	x9, x8, [x0]
00000000004548ac	sub	x8, x8, x9
00000000004548b0	cmp	x8, #0x8
00000000004548b4	b.ne	0x4548c4
00000000004548b8	mov	x0, x22
00000000004548bc	bl	__ZN12_GLOBAL__N_115FindNextResidueEP6CDAtom
00000000004548c0	mov	x22, x0
00000000004548c4	mov	w23, #0x0
00000000004548c8	b	0x454928
00000000004548cc	ldr	x0, [x19, #0x8]
00000000004548d0	bl	__ZNK12DocumentBase15GetHotKeyObjectEv
00000000004548d4	cbz	x0, 0x454908
00000000004548d8	adrp	x1, 575 ; 0x693000
00000000004548dc	add	x1, x1, #0x818
00000000004548e0	adrp	x2, 577 ; 0x695000
00000000004548e4	add	x2, x2, #0xa68
00000000004548e8	mov	x3, #0x0
00000000004548ec	bl	0x575a64 ; symbol stub for: ___dynamic_cast
00000000004548f0	str	x0, [sp]
00000000004548f4	cbz	x0, 0x454908
00000000004548f8	add	x0, sp, #0x8
00000000004548fc	mov	x1, sp
0000000000454900	mov	x2, sp
0000000000454904	bl	__ZNSt3__16__treeIP6CDAtomNS_4lessIS2_EENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
0000000000454908	mov	w23, #0x0
000000000045490c	mov	x22, #0x0
0000000000454910	b	0x454928
0000000000454914	mov	x0, x19
0000000000454918	bl	__ZNK15SequenceHandler44FindAtomToBeActiveAfterDeletingMultipleAtomsEv
000000000045491c	mov	x22, x0
0000000000454920	mov	w20, #0x0
0000000000454924	and	w23, w1, #0xff
0000000000454928	ldr	x25, [sp, #0x8]
000000000045492c	add	x8, sp, #0x8
0000000000454930	add	x24, x8, #0x8
0000000000454934	cmp	x25, x24
0000000000454938	b.eq	0x45497c
000000000045493c	ldr	x1, [x25, #0x20]
0000000000454940	bl	__ZN15SequenceHandler18DeleteSequenceAtomEP6CDAtom
0000000000454944	ldr	x9, [x25, #0x8]
0000000000454948	cbz	x9, 0x45495c
000000000045494c	mov	x8, x9
0000000000454950	ldr	x9, [x9]
0000000000454954	cbnz	x9, 0x45494c
0000000000454958	b	0x454970
000000000045495c	ldr	x8, [x25, #0x10]
0000000000454960	ldr	x9, [x8]
0000000000454964	cmp	x9, x25
0000000000454968	mov	x25, x8
000000000045496c	b.ne	0x45495c
0000000000454970	mov	x25, x8
0000000000454974	cmp	x8, x24
0000000000454978	b.ne	0x45493c
000000000045497c	mov	x0, x19
0000000000454980	mov	x1, x22
0000000000454984	bl	__ZN15SequenceHandler24SetActiveSequenceResidueEP6CDAtom
0000000000454988	cbz	w23, 0x4549e8
000000000045498c	ldr	x8, [x19, #0x20]
0000000000454990	cmp	x8, #0x1
0000000000454994	b.ne	0x4549e8
0000000000454998	ldr	x8, [x21]
000000000045499c	ldr	x22, [x8, #0x20]
00000000004549a0	cbz	x22, 0x4549e8
00000000004549a4	mov	x0, x22
00000000004549a8	mov	w1, #0x1
00000000004549ac	bl	__ZNK6CDAtom30GetExternalBondByAttachmentNumEj
00000000004549b0	cbz	x0, 0x4549e4
00000000004549b4	ldp	x8, x9, [x0, #0xf0]
00000000004549b8	cmp	x9, x22
00000000004549bc	csel	x10, x8, xzr, eq
00000000004549c0	cmp	x8, x22
00000000004549c4	csel	x22, x9, x10, eq
00000000004549c8	mov	x0, x22
00000000004549cc	bl	__ZNK6CDAtom10IsTerminusEv
00000000004549d0	cbz	w0, 0x4549e8
00000000004549d4	mov	x0, x19
00000000004549d8	mov	x1, x22
00000000004549dc	bl	__ZN15SequenceHandler24SetActiveSequenceResidueEP6CDAtom
00000000004549e0	b	0x4549e8
00000000004549e4	mov	w20, #0x1
00000000004549e8	ldr	x8, [x19, #0x20]
00000000004549ec	cmp	x8, #0x1
00000000004549f0	b.ne	0x454a00
00000000004549f4	ldr	x8, [x21]
00000000004549f8	ldr	x8, [x8, #0x20]
00000000004549fc	cbnz	x8, 0x454a18
0000000000454a00	ldrb	w8, [x19, #0x50]
0000000000454a04	cbz	w8, 0x454a14
0000000000454a08	mov	w20, #0x0
0000000000454a0c	strb	wzr, [x19, #0x50]
0000000000454a10	b	0x454a18
0000000000454a14	mov	w20, #0x0
0000000000454a18	mov	x0, x19
0000000000454a1c	mov	x1, x20
0000000000454a20	bl	__ZN15SequenceHandler21SetBiopolymerEditModeENS_18BiopolymerEditModeE
0000000000454a24	ldr	x1, [sp, #0x10]
0000000000454a28	add	x0, sp, #0x8
0000000000454a2c	bl	__ZNSt3__16__treeIP6CDAtomNS_4lessIS2_EENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000454a30	mov	w0, #-0x80
0000000000454a34	ldp	x29, x30, [sp, #0x60]
0000000000454a38	ldp	x20, x19, [sp, #0x50]
0000000000454a3c	ldp	x22, x21, [sp, #0x40]
0000000000454a40	ldp	x24, x23, [sp, #0x30]
0000000000454a44	ldp	x26, x25, [sp, #0x20]
0000000000454a48	add	sp, sp, #0x70
0000000000454a4c	ret
0000000000454a50	b	0x454a64
0000000000454a54	b	0x454a64
0000000000454a58	b	0x454a64
0000000000454a5c	b	0x454a64
0000000000454a60	b	0x454a64
0000000000454a64	mov	x19, x0
0000000000454a68	ldr	x1, [sp, #0x10]
0000000000454a6c	add	x0, sp, #0x8
0000000000454a70	bl	__ZNSt3__16__treeIP6CDAtomNS_4lessIS2_EENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000454a74	mov	x0, x19
0000000000454a78	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `SequenceHandler::AddMonomerMetadataTagsToResidue(CDAtom&, cceMonomer const&, std::__1::map<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, cceMonomerTemplateAttachment, cceRGroupNumStringLess, std::__1::allocator<std::__1::pair<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const, cceMonomerTemplateAttachment>>> const&) const`

- **符号原名**：`__ZNK15SequenceHandler31AddMonomerMetadataTagsToResidueER6CDAtomRK10cceMonomerRKNSt3__13mapINS5_12basic_stringIcNS5_11char_traitsIcEENS5_9allocatorIcEEEE28cceMonomerTemplateAttachment22cceRGroupNumStringLessNSA_INS5_4pairIKSC_SD_EEEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：148 行

```asm
000000000045ad84	sub	sp, sp, #0x70
000000000045ad88	stp	x24, x23, [sp, #0x30]
000000000045ad8c	stp	x22, x21, [sp, #0x40]
000000000045ad90	stp	x20, x19, [sp, #0x50]
000000000045ad94	stp	x29, x30, [sp, #0x60]
000000000045ad98	add	x29, sp, #0x60
000000000045ad9c	mov	x20, x2
000000000045ada0	mov	x19, x1
000000000045ada4	add	x9, sp, #0x8
000000000045ada8	ldp	x10, x8, [x2, #0xd0]
000000000045adac	add	x21, x9, #0x8
000000000045adb0	stp	x10, x8, [sp, #0x8]
000000000045adb4	cbz	x8, 0x45adc4
000000000045adb8	add	x8, x8, #0x8
000000000045adbc	mov	w9, #0x1
000000000045adc0	ldadd	w9, w8, [x8]
000000000045adc4	add	x0, sp, #0x18
000000000045adc8	add	x2, sp, #0x8
000000000045adcc	mov	x1, x19
000000000045add0	bl	__ZNK19MonomerTagGenerator21GenerateTagsForObjectER8CDObjectN5boost10shared_ptrIK18cceMonomerTemplateEE
000000000045add4	mov	x0, x21
000000000045add8	bl	__ZN5boost6detail12shared_countD2Ev
000000000045addc	ldrb	w22, [x20, #0xe3]
000000000045ade0	mov	w0, #0x2b0
000000000045ade4	bl	0x5759bc ; symbol stub for: __Znwm
000000000045ade8	mov	x21, x0
000000000045adec	ldr	x23, [x19, #0x70]
000000000045adf0	adrp	x1, 445 ; 0x617000
000000000045adf4	add	x1, x1, #0xc1b ; literal pool for: "monomerInline"
000000000045adf8	add	x0, sp, #0x18
000000000045adfc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000045ae00	add	x2, sp, #0x18
000000000045ae04	mov	x0, x21
000000000045ae08	mov	x1, x23
000000000045ae0c	bl	__ZN11CDObjectTagC1EP4PageRKNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEE
000000000045ae10	ldrsb	w8, [sp, #0x2f]
000000000045ae14	tbz	w8, #0x1f, 0x45ae20
000000000045ae18	ldr	x0, [sp, #0x18]
000000000045ae1c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000045ae20	ldr	x8, [x21]
000000000045ae24	ldr	x8, [x8, #0x28]
000000000045ae28	mov	x0, x21
000000000045ae2c	mov	w1, #0x0
000000000045ae30	blr	x8
000000000045ae34	mov	x0, x21
000000000045ae38	mov	x1, x22
000000000045ae3c	bl	__ZN11CDObjectTag11SetTagValueEi
000000000045ae40	adrp	x1, 445 ; 0x617000
000000000045ae44	add	x1, x1, #0xc1b ; literal pool for: "monomerInline"
000000000045ae48	add	x0, sp, #0x18
000000000045ae4c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000045ae50	ldr	x8, [x19]
000000000045ae54	ldr	x8, [x8, #0x150]
000000000045ae58	add	x1, sp, #0x18
000000000045ae5c	mov	x0, x19
000000000045ae60	mov	x2, x21
000000000045ae64	mov	w3, #0x0
000000000045ae68	blr	x8
000000000045ae6c	ldrsb	w8, [sp, #0x2f]
000000000045ae70	tbz	w8, #0x1f, 0x45ae7c
000000000045ae74	ldr	x0, [sp, #0x18]
000000000045ae78	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000045ae7c	ldr	x8, [x20]
000000000045ae80	ldr	x8, [x8, #0x30]
000000000045ae84	mov	x0, x20
000000000045ae88	blr	x8
000000000045ae8c	ldrb	w8, [x0, #0x17]
000000000045ae90	sxtb	w9, w8
000000000045ae94	ldr	x10, [x0, #0x8]
000000000045ae98	cmp	w9, #0x0
000000000045ae9c	csel	x8, x10, x8, lt
000000000045aea0	cbz	x8, 0x45af44
000000000045aea4	mov	x21, x0
000000000045aea8	mov	w0, #0x2b0
000000000045aeac	bl	0x5759bc ; symbol stub for: __Znwm
000000000045aeb0	mov	x20, x0
000000000045aeb4	ldr	x22, [x19, #0x70]
000000000045aeb8	adrp	x1, 443 ; 0x615000
000000000045aebc	add	x1, x1, #0xa9a ; literal pool for: "monomerAnnotation"
000000000045aec0	add	x0, sp, #0x18
000000000045aec4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000045aec8	add	x2, sp, #0x18
000000000045aecc	mov	x0, x20
000000000045aed0	mov	x1, x22
000000000045aed4	bl	__ZN11CDObjectTagC1EP4PageRKNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEE
000000000045aed8	ldrsb	w8, [sp, #0x2f]
000000000045aedc	tbz	w8, #0x1f, 0x45aee8
000000000045aee0	ldr	x0, [sp, #0x18]
000000000045aee4	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000045aee8	ldr	x8, [x20]
000000000045aeec	ldr	x8, [x8, #0x28]
000000000045aef0	mov	x0, x20
000000000045aef4	mov	w1, #0x0
000000000045aef8	blr	x8
000000000045aefc	mov	x0, x20
000000000045af00	mov	x1, x21
000000000045af04	bl	__ZN11CDObjectTag11SetTagValueERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000045af08	adrp	x1, 443 ; 0x615000
000000000045af0c	add	x1, x1, #0xa9a ; literal pool for: "monomerAnnotation"
000000000045af10	add	x0, sp, #0x18
000000000045af14	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000045af18	ldr	x8, [x19]
000000000045af1c	ldr	x8, [x8, #0x150]
000000000045af20	add	x1, sp, #0x18
000000000045af24	mov	x0, x19
000000000045af28	mov	x2, x20
000000000045af2c	mov	w3, #0x0
000000000045af30	blr	x8
000000000045af34	ldrsb	w8, [sp, #0x2f]
000000000045af38	tbz	w8, #0x1f, 0x45af44
000000000045af3c	ldr	x0, [sp, #0x18]
000000000045af40	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000045af44	ldp	x29, x30, [sp, #0x60]
000000000045af48	ldp	x20, x19, [sp, #0x50]
000000000045af4c	ldp	x22, x21, [sp, #0x40]
000000000045af50	ldp	x24, x23, [sp, #0x30]
000000000045af54	add	sp, sp, #0x70
000000000045af58	ret
000000000045af5c	b	0x45af84
000000000045af60	mov	x19, x0
000000000045af64	ldrsb	w8, [sp, #0x2f]
000000000045af68	tbz	w8, #0x1f, 0x45af7c
000000000045af6c	ldr	x0, [sp, #0x18]
000000000045af70	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000045af74	b	0x45af7c
000000000045af78	mov	x19, x0
000000000045af7c	mov	x0, x20
000000000045af80	b	0x45afb8
000000000045af84	mov	x19, x0
000000000045af88	ldrsb	w8, [sp, #0x2f]
000000000045af8c	tbz	w8, #0x1f, 0x45afbc
000000000045af90	ldr	x0, [sp, #0x18]
000000000045af94	b	0x45afb8
000000000045af98	mov	x19, x0
000000000045af9c	ldrsb	w8, [sp, #0x2f]
000000000045afa0	tbz	w8, #0x1f, 0x45afb4
000000000045afa4	ldr	x0, [sp, #0x18]
000000000045afa8	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000045afac	b	0x45afb4
000000000045afb0	mov	x19, x0
000000000045afb4	mov	x0, x21
000000000045afb8	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000045afbc	mov	x0, x19
000000000045afc0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
000000000045afc4	mov	x19, x0
000000000045afc8	mov	x0, x21
000000000045afcc	bl	__ZN5boost6detail12shared_countD2Ev
000000000045afd0	b	0x45afbc
```

### `SequenceHandler::SetActiveBond(CDBond*)`

- **符号原名**：`__ZN15SequenceHandler13SetActiveBondEP6CDBond`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：145 行

```asm
0000000000456bb0	sub	sp, sp, #0x70
0000000000456bb4	stp	x22, x21, [sp, #0x40]
0000000000456bb8	stp	x20, x19, [sp, #0x50]
0000000000456bbc	stp	x29, x30, [sp, #0x60]
0000000000456bc0	add	x29, sp, #0x60
0000000000456bc4	mov	x19, x0
0000000000456bc8	adrp	x8, 548 ; 0x67a000
0000000000456bcc	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
0000000000456bd0	ldr	x8, [x8]
0000000000456bd4	stur	x8, [x29, #-0x28]
0000000000456bd8	cbz	x1, 0x456c00
0000000000456bdc	ldr	x8, [x1, #0xf0]
0000000000456be0	ldr	x9, [x19, #0x20]
0000000000456be4	cmp	x9, #0x1
0000000000456be8	b.ne	0x456c34
0000000000456bec	ldr	x9, [x19, #0x10]
0000000000456bf0	ldr	x9, [x9, #0x20]
0000000000456bf4	cmp	x8, x9
0000000000456bf8	b.ne	0x456c3c
0000000000456bfc	b	0x456c48
0000000000456c00	str	xzr, [x19, #0x28]
0000000000456c04	ldur	x8, [x29, #-0x28]
0000000000456c08	adrp	x9, 548 ; 0x67a000
0000000000456c0c	ldr	x9, [x9, #0xd70] ; literal pool symbol address: ___stack_chk_guard
0000000000456c10	ldr	x9, [x9]
0000000000456c14	cmp	x9, x8
0000000000456c18	b.ne	0x456ce4
0000000000456c1c	add	x0, x19, #0x160
0000000000456c20	ldp	x29, x30, [sp, #0x60]
0000000000456c24	ldp	x20, x19, [sp, #0x50]
0000000000456c28	ldp	x22, x21, [sp, #0x40]
0000000000456c2c	add	sp, sp, #0x70
0000000000456c30	b	0x5737d8 ; symbol stub for: __ZN12Subscription11UnsubscribeEv
0000000000456c34	cbz	x8, 0x456c48
0000000000456c38	mov	x9, #0x0
0000000000456c3c	ldr	x8, [x1, #0xf8]
0000000000456c40	cmp	x8, x9
0000000000456c44	b.ne	0x456ce8
0000000000456c48	str	x1, [x19, #0x28]
0000000000456c4c	ldr	x0, [x19, #0x8]
0000000000456c50	bl	__ZN12DocumentBase11GetMainPageEv
0000000000456c54	adrp	x8, 594 ; 0x6a8000
0000000000456c58	add	x8, x8, #0x7a0
0000000000456c5c	stp	x8, x19, [sp, #0x18]
0000000000456c60	add	x8, sp, #0x18
0000000000456c64	str	x8, [sp, #0x30]
0000000000456c68	mov	x8, sp
0000000000456c6c	add	x1, sp, #0x18
0000000000456c70	bl	__ZN4Page23SubscribeToObjectChangeERKNSt3__18functionIFvPK8CDObjectNS2_10ChangeTypeEEEE
0000000000456c74	add	x0, x19, #0x160
0000000000456c78	mov	x1, sp
0000000000456c7c	bl	0x5737fc ; symbol stub for: __ZN12SubscriptionaSERKS_
0000000000456c80	mov	x0, sp
0000000000456c84	bl	0x5737f0 ; symbol stub for: __ZN12SubscriptionD1Ev
0000000000456c88	ldr	x0, [sp, #0x30]
0000000000456c8c	add	x8, sp, #0x18
0000000000456c90	cmp	x0, x8
0000000000456c94	b.eq	0x456ca4
0000000000456c98	cbz	x0, 0x456cb8
0000000000456c9c	mov	w8, #0x5
0000000000456ca0	b	0x456cac
0000000000456ca4	mov	w8, #0x4
0000000000456ca8	add	x0, sp, #0x18
0000000000456cac	ldr	x9, [x0]
0000000000456cb0	ldr	x8, [x9, x8, lsl #3]
0000000000456cb4	blr	x8
0000000000456cb8	ldur	x8, [x29, #-0x28]
0000000000456cbc	adrp	x9, 548 ; 0x67a000
0000000000456cc0	ldr	x9, [x9, #0xd70] ; literal pool symbol address: ___stack_chk_guard
0000000000456cc4	ldr	x9, [x9]
0000000000456cc8	cmp	x9, x8
0000000000456ccc	b.ne	0x456ce4
0000000000456cd0	ldp	x29, x30, [sp, #0x60]
0000000000456cd4	ldp	x20, x19, [sp, #0x50]
0000000000456cd8	ldp	x22, x21, [sp, #0x40]
0000000000456cdc	add	sp, sp, #0x70
0000000000456ce0	ret
0000000000456ce4	bl	0x575ac4 ; symbol stub for: ___stack_chk_fail
0000000000456ce8	mov	w0, #0x20
0000000000456cec	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
0000000000456cf0	mov	x19, x0
0000000000456cf4	adrp	x1, 477 ; 0x633000
0000000000456cf8	add	x1, x1, #0xe3f ; literal pool for: "!bond || (bond->GetAtom1() == GetActiveSequenceResidue()) || (bond->GetAtom2() == GetActiveSequenceResidue())"
0000000000456cfc	add	x0, sp, #0x18
0000000000456d00	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000456d04	adrp	x1, 477 ; 0x633000
0000000000456d08	add	x1, x1, #0xdcd ; literal pool for: "/Users/jenkins/workspace/DSK/develop/ChemDrawMac/source/ChemDraw/DLLs/ChemDrawBase/X-Platform/SequenceHandler.cpp"
0000000000456d0c	mov	x0, sp
0000000000456d10	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000456d14	mov	w21, #0x1
0000000000456d18	add	x1, sp, #0x18
0000000000456d1c	mov	x2, sp
0000000000456d20	mov	x0, x19
0000000000456d24	mov	w3, #0x668
0000000000456d28	bl	0x574060 ; symbol stub for: __ZN22InternalErrorExceptionC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_i
0000000000456d2c	mov	w21, #0x0
0000000000456d30	adrp	x1, 548 ; 0x67a000
0000000000456d34	ldr	x1, [x1, #0x878] ; literal pool symbol address: __ZTI22InternalErrorException
0000000000456d38	adrp	x2, 547 ; 0x679000
0000000000456d3c	ldr	x2, [x2, #0x3a0] ; literal pool symbol address: __ZN22InternalErrorExceptionD1Ev
0000000000456d40	mov	x0, x19
0000000000456d44	bl	0x575a58 ; symbol stub for: ___cxa_throw
0000000000456d48	brk	#0x1
0000000000456d4c	mov	x20, x0
0000000000456d50	ldrsb	w8, [sp, #0x17]
0000000000456d54	tbz	w8, #0x1f, 0x456d60
0000000000456d58	ldr	x0, [sp]
0000000000456d5c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000456d60	ldrsb	w8, [sp, #0x2f]
0000000000456d64	tbz	w8, #0x1f, 0x456d78
0000000000456d68	ldr	x0, [sp, #0x18]
0000000000456d6c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000456d70	tbnz	w21, #0x0, 0x456d9c
0000000000456d74	b	0x456dec
0000000000456d78	cbnz	w21, 0x456d9c
0000000000456d7c	b	0x456dec
0000000000456d80	mov	x20, x0
0000000000456d84	ldrsb	w8, [sp, #0x2f]
0000000000456d88	tbz	w8, #0x1f, 0x456d9c
0000000000456d8c	ldr	x0, [sp, #0x18]
0000000000456d90	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000456d94	b	0x456d9c
0000000000456d98	mov	x20, x0
0000000000456d9c	mov	x0, x19
0000000000456da0	bl	0x575a10 ; symbol stub for: ___cxa_free_exception
0000000000456da4	b	0x456dec
0000000000456da8	mov	x20, x0
0000000000456dac	mov	x0, sp
0000000000456db0	bl	0x5737f0 ; symbol stub for: __ZN12SubscriptionD1Ev
0000000000456db4	b	0x456dbc
0000000000456db8	mov	x20, x0
0000000000456dbc	ldr	x0, [sp, #0x30]
0000000000456dc0	add	x8, sp, #0x18
0000000000456dc4	cmp	x0, x8
0000000000456dc8	b.ne	0x456dd8
0000000000456dcc	mov	w8, #0x4
0000000000456dd0	add	x0, sp, #0x18
0000000000456dd4	b	0x456de0
0000000000456dd8	cbz	x0, 0x456dec
0000000000456ddc	mov	w8, #0x5
0000000000456de0	ldr	x9, [x0]
0000000000456de4	ldr	x8, [x9, x8, lsl #3]
0000000000456de8	blr	x8
0000000000456dec	mov	x0, x20
0000000000456df0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `SequenceHandler::ProcessSlashKey()`

- **符号原名**：`__ZN15SequenceHandler15ProcessSlashKeyEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：127 行

```asm
0000000000455e8c	stp	x24, x23, [sp, #-0x40]!
0000000000455e90	stp	x22, x21, [sp, #0x10]
0000000000455e94	stp	x20, x19, [sp, #0x20]
0000000000455e98	stp	x29, x30, [sp, #0x30]
0000000000455e9c	add	x29, sp, #0x30
0000000000455ea0	mov	x19, x0
0000000000455ea4	ldr	x8, [x0, #0x20]
0000000000455ea8	cmp	x8, #0x1
0000000000455eac	b.ne	0x455ebc
0000000000455eb0	ldr	x8, [x19, #0x10]
0000000000455eb4	ldr	x20, [x8, #0x20]
0000000000455eb8	b	0x455ec0
0000000000455ebc	mov	x20, #0x0
0000000000455ec0	ldr	x0, [x19, #0x8]
0000000000455ec4	bl	__ZNK12DocumentBase15GetHotKeyObjectEv
0000000000455ec8	cbz	x0, 0x455eec
0000000000455ecc	adrp	x1, 574 ; 0x693000
0000000000455ed0	add	x1, x1, #0x818
0000000000455ed4	adrp	x2, 576 ; 0x695000
0000000000455ed8	add	x2, x2, #0xa68
0000000000455edc	mov	x3, #0x0
0000000000455ee0	bl	0x575a64 ; symbol stub for: ___dynamic_cast
0000000000455ee4	mov	x21, x0
0000000000455ee8	cbnz	x0, 0x455f40
0000000000455eec	ldr	x0, [x19, #0x8]
0000000000455ef0	bl	__ZNK12DocumentBase15GetHotKeyObjectEv
0000000000455ef4	cbz	x0, 0x455fa8
0000000000455ef8	adrp	x1, 574 ; 0x693000
0000000000455efc	add	x1, x1, #0x818
0000000000455f00	adrp	x2, 579 ; 0x698000
0000000000455f04	add	x2, x2, #0x948
0000000000455f08	mov	x3, #0x0
0000000000455f0c	bl	0x575a64 ; symbol stub for: ___dynamic_cast
0000000000455f10	cbz	x0, 0x455fa8
0000000000455f14	mov	x21, x0
0000000000455f18	mov	x22, x0
0000000000455f1c	ldr	x0, [x22, #0xf0]!
0000000000455f20	bl	__ZNK6CDAtom23IsInExpandedHELMMonomerEv
0000000000455f24	tbnz	w0, #0x0, 0x455f38
0000000000455f28	ldr	x0, [x21, #0xf8]!
0000000000455f2c	bl	__ZNK6CDAtom23IsInExpandedHELMMonomerEv
0000000000455f30	cbz	w0, 0x455fa4
0000000000455f34	mov	x22, x21
0000000000455f38	ldr	x21, [x22]
0000000000455f3c	cbz	x21, 0x455fa4
0000000000455f40	mov	x0, x21
0000000000455f44	bl	__ZNK6CDAtom23IsInExpandedHELMMonomerEv
0000000000455f48	cbz	w0, 0x455f78
0000000000455f4c	mov	x0, x21
0000000000455f50	bl	__ZNK6CDAtom18GetExpandedResidueEv
0000000000455f54	cbz	x20, 0x455f78
0000000000455f58	mov	x22, x0
0000000000455f5c	mov	x0, x20
0000000000455f60	bl	__ZNK6CDAtom23IsInExpandedHELMMonomerEv
0000000000455f64	cbz	w0, 0x455f78
0000000000455f68	mov	x0, x20
0000000000455f6c	bl	__ZNK6CDAtom18GetExpandedResidueEv
0000000000455f70	cmp	x0, x22
0000000000455f74	b.eq	0x456074
0000000000455f78	mov	x0, x20
0000000000455f7c	cmp	x20, x21
0000000000455f80	b.eq	0x455fa8
0000000000455f84	mov	x0, x21
0000000000455f88	bl	__ZN12_GLOBAL__N_126CanAtomsExpansionBeToggledERK6CDAtom
0000000000455f8c	tbz	w0, #0x0, 0x455f9c
0000000000455f90	mov	w24, #0x0
0000000000455f94	mov	x22, x21
0000000000455f98	b	0x455fc4
0000000000455f9c	mov	x0, x21
0000000000455fa0	b	0x455fa8
0000000000455fa4	mov	x0, #0x0
0000000000455fa8	mov	x21, x0
0000000000455fac	cbz	x20, 0x45605c
0000000000455fb0	mov	x0, x20
0000000000455fb4	bl	__ZN12_GLOBAL__N_126CanAtomsExpansionBeToggledERK6CDAtom
0000000000455fb8	cbz	w0, 0x455fec
0000000000455fbc	mov	w24, #0x1
0000000000455fc0	mov	x22, x20
0000000000455fc4	mov	x0, x22
0000000000455fc8	bl	__ZNK6CDAtom13IsHELMMonomerEv
0000000000455fcc	cbz	w0, 0x455ff4
0000000000455fd0	cmp	x20, x22
0000000000455fd4	b.ne	0x45601c
0000000000455fd8	cmp	x21, x22
0000000000455fdc	b.eq	0x45601c
0000000000455fe0	ldr	w8, [x19, #0x30]
0000000000455fe4	cmp	w8, #0x1
0000000000455fe8	b.eq	0x45601c
0000000000455fec	mov	w20, #0x0
0000000000455ff0	b	0x45605c
0000000000455ff4	mov	x23, x0
0000000000455ff8	mov	x0, x19
0000000000455ffc	mov	x1, x22
0000000000456000	bl	__ZN15SequenceHandler15ToggleExpansionER6CDAtom
0000000000456004	tbz	w24, #0x0, 0x45603c
0000000000456008	mov	w20, #0x1
000000000045600c	mov	x0, x19
0000000000456010	mov	w1, #0x1
0000000000456014	bl	__ZN15SequenceHandler21SetBiopolymerEditModeENS_18BiopolymerEditModeE
0000000000456018	b	0x45605c
000000000045601c	mov	x0, x19
0000000000456020	mov	x1, x22
0000000000456024	bl	__ZN15SequenceHandler15ToggleExpansionER6CDAtom
0000000000456028	tbz	w24, #0x0, 0x456058
000000000045602c	mov	x0, x19
0000000000456030	mov	w1, #0x0
0000000000456034	bl	__ZN15SequenceHandler21SetBiopolymerEditModeENS_18BiopolymerEditModeE
0000000000456038	b	0x456058
000000000045603c	cmp	x22, x21
0000000000456040	cset	w8, ne
0000000000456044	orr	w8, w23, w8
0000000000456048	tbnz	w8, #0x0, 0x456058
000000000045604c	ldr	x0, [x19, #0x8]
0000000000456050	mov	x1, #0x0
0000000000456054	bl	__ZN12DocumentBase15SetHotKeyObjectEP8CDObject
0000000000456058	mov	w20, #0x1
000000000045605c	mov	x0, x20
0000000000456060	ldp	x29, x30, [sp, #0x30]
0000000000456064	ldp	x20, x19, [sp, #0x20]
0000000000456068	ldp	x22, x21, [sp, #0x10]
000000000045606c	ldp	x24, x23, [sp], #0x40
0000000000456070	ret
0000000000456074	ldr	x0, [x19, #0x8]
0000000000456078	mov	x1, #0x0
000000000045607c	bl	__ZN12DocumentBase15SetHotKeyObjectEP8CDObject
0000000000456080	mov	x21, #0x0
0000000000456084	b	0x455fb0
```

### `SequenceHandler::GetActiveSequenceFragments() const`

- **符号原名**：`__ZNK15SequenceHandler26GetActiveSequenceFragmentsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：94 行

```asm
00000000004575f4	sub	sp, sp, #0x70
00000000004575f8	stp	x22, x21, [sp, #0x40]
00000000004575fc	stp	x20, x19, [sp, #0x50]
0000000000457600	stp	x29, x30, [sp, #0x60]
0000000000457604	add	x29, sp, #0x60
0000000000457608	mov	x19, x8
000000000045760c	str	xzr, [x8, #0x10]
0000000000457610	str	xzr, [x8, #0x8]!
0000000000457614	str	x8, [x19]
0000000000457618	ldr	x21, [x0, #0x10]
000000000045761c	add	x20, x0, #0x18
0000000000457620	cmp	x21, x20
0000000000457624	b.eq	0x457680
0000000000457628	ldr	x0, [x21, #0x20]
000000000045762c	bl	__ZNK8CDObject11GetFragmentEv
0000000000457630	stur	x0, [x29, #-0x28]
0000000000457634	cbz	x0, 0x457694
0000000000457638	sub	x1, x29, #0x28
000000000045763c	sub	x2, x29, #0x28
0000000000457640	mov	x0, x19
0000000000457644	bl	__ZNSt3__16__treeIP10CDFragmentNS_4lessIS2_EENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
0000000000457648	ldr	x9, [x21, #0x8]
000000000045764c	cbz	x9, 0x457660
0000000000457650	mov	x8, x9
0000000000457654	ldr	x9, [x9]
0000000000457658	cbnz	x9, 0x457650
000000000045765c	b	0x457674
0000000000457660	ldr	x8, [x21, #0x10]
0000000000457664	ldr	x9, [x8]
0000000000457668	cmp	x9, x21
000000000045766c	mov	x21, x8
0000000000457670	b.ne	0x457660
0000000000457674	mov	x21, x8
0000000000457678	cmp	x8, x20
000000000045767c	b.ne	0x457628
0000000000457680	ldp	x29, x30, [sp, #0x60]
0000000000457684	ldp	x20, x19, [sp, #0x50]
0000000000457688	ldp	x22, x21, [sp, #0x40]
000000000045768c	add	sp, sp, #0x70
0000000000457690	ret
0000000000457694	mov	w0, #0x20
0000000000457698	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
000000000045769c	mov	x20, x0
00000000004576a0	adrp	x1, 463 ; 0x626000
00000000004576a4	add	x1, x1, #0x2b6 ; literal pool for: "fragment"
00000000004576a8	add	x0, sp, #0x20
00000000004576ac	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000004576b0	adrp	x1, 476 ; 0x633000
00000000004576b4	add	x1, x1, #0xdcd ; literal pool for: "/Users/jenkins/workspace/DSK/develop/ChemDrawMac/source/ChemDraw/DLLs/ChemDrawBase/X-Platform/SequenceHandler.cpp"
00000000004576b8	add	x0, sp, #0x8
00000000004576bc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000004576c0	mov	w22, #0x1
00000000004576c4	add	x1, sp, #0x20
00000000004576c8	add	x2, sp, #0x8
00000000004576cc	mov	x0, x20
00000000004576d0	mov	w3, #0x6d7
00000000004576d4	bl	0x574060 ; symbol stub for: __ZN22InternalErrorExceptionC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_i
00000000004576d8	mov	w22, #0x0
00000000004576dc	adrp	x1, 547 ; 0x67a000
00000000004576e0	ldr	x1, [x1, #0x878] ; literal pool symbol address: __ZTI22InternalErrorException
00000000004576e4	adrp	x2, 546 ; 0x679000
00000000004576e8	ldr	x2, [x2, #0x3a0] ; literal pool symbol address: __ZN22InternalErrorExceptionD1Ev
00000000004576ec	mov	x0, x20
00000000004576f0	bl	0x575a58 ; symbol stub for: ___cxa_throw
00000000004576f4	brk	#0x1
00000000004576f8	mov	x21, x0
00000000004576fc	ldrsb	w8, [sp, #0x1f]
0000000000457700	tbz	w8, #0x1f, 0x45770c
0000000000457704	ldr	x0, [sp, #0x8]
0000000000457708	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000045770c	ldrsb	w8, [sp, #0x37]
0000000000457710	tbz	w8, #0x1f, 0x457724
0000000000457714	ldr	x0, [sp, #0x20]
0000000000457718	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000045771c	tbnz	w22, #0x0, 0x457748
0000000000457720	b	0x457758
0000000000457724	cbnz	w22, 0x457748
0000000000457728	b	0x457758
000000000045772c	mov	x21, x0
0000000000457730	ldrsb	w8, [sp, #0x37]
0000000000457734	tbz	w8, #0x1f, 0x457748
0000000000457738	ldr	x0, [sp, #0x20]
000000000045773c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000457740	b	0x457748
0000000000457744	mov	x21, x0
0000000000457748	mov	x0, x20
000000000045774c	bl	0x575a10 ; symbol stub for: ___cxa_free_exception
0000000000457750	b	0x457758
0000000000457754	mov	x21, x0
0000000000457758	ldr	x1, [x19, #0x8]
000000000045775c	mov	x0, x19
0000000000457760	bl	__ZNSt3__16__treeIP10CDFragmentNS_4lessIS2_EENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000457764	mov	x0, x21
0000000000457768	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `SequenceHandler::IsMonomerCompatibleForReplacement(CDAtom const&, cceMonomerTemplate const&)`

- **符号原名**：`__ZN15SequenceHandler33IsMonomerCompatibleForReplacementERK6CDAtomRK18cceMonomerTemplate`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：90 行

```asm
000000000045c624	sub	sp, sp, #0x80
000000000045c628	stp	x24, x23, [sp, #0x40]
000000000045c62c	stp	x22, x21, [sp, #0x50]
000000000045c630	stp	x20, x19, [sp, #0x60]
000000000045c634	stp	x29, x30, [sp, #0x70]
000000000045c638	add	x29, sp, #0x70
000000000045c63c	mov	x19, x1
000000000045c640	mov	x20, x0
000000000045c644	bl	__ZNK6CDAtom13IsHELMMonomerEv
000000000045c648	tbnz	w0, #0x0, 0x45c664
000000000045c64c	mov	x0, x20
000000000045c650	bl	__ZNK6CDAtom23IsInExpandedHELMMonomerEv
000000000045c654	tbnz	w0, #0x0, 0x45c664
000000000045c658	mov	x0, x20
000000000045c65c	bl	__ZNK6CDAtom15IsLegacyResidueEv
000000000045c660	cbz	w0, 0x45c738
000000000045c664	mov	x0, x20
000000000045c668	bl	__ZNK6CDAtom16GetChemicalBondsEv
000000000045c66c	ldp	x23, x24, [x0]
000000000045c670	cmp	x23, x24
000000000045c674	b.eq	0x45c734
000000000045c678	adrp	x21, 441 ; 0x615000
000000000045c67c	add	x21, x21, #0xaac ; literal pool for: "R"
000000000045c680	ldr	x8, [x23]
000000000045c684	ldp	x9, x8, [x8, #0xf0]
000000000045c688	cmp	x8, x20
000000000045c68c	csel	x10, x9, xzr, eq
000000000045c690	cmp	x9, x20
000000000045c694	csel	x0, x8, x10, eq
000000000045c698	cbz	x0, 0x45c728
000000000045c69c	bl	__ZNK6CDAtom16IsUnlinkedBranchEv
000000000045c6a0	tbnz	w0, #0x0, 0x45c728
000000000045c6a4	str	xzr, [sp, #0x38]
000000000045c6a8	ldr	x1, [x23]
000000000045c6ac	add	x2, sp, #0x38
000000000045c6b0	mov	x0, x20
000000000045c6b4	bl	__ZNK6CDAtom41GetInternalAttachmentPointForExternalBondEPK6CDBondPm
000000000045c6b8	ldr	x0, [sp, #0x38]
000000000045c6bc	cbz	x0, 0x45c728
000000000045c6c0	add	x8, sp, #0x8
000000000045c6c4	mov	x1, #0x0
000000000045c6c8	bl	0x5743e4 ; symbol stub for: __ZN2cs8NumToStrEjPKc
000000000045c6cc	add	x0, sp, #0x8
000000000045c6d0	mov	x1, #0x0
000000000045c6d4	mov	x2, x21
000000000045c6d8	bl	0x5754dc ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6insertEmPKc
000000000045c6dc	ldr	q0, [x0]
000000000045c6e0	ldr	x8, [x0, #0x10]
000000000045c6e4	str	x8, [sp, #0x30]
000000000045c6e8	str	q0, [sp, #0x20]
000000000045c6ec	stp	xzr, xzr, [x0, #0x8]
000000000045c6f0	str	xzr, [x0]
000000000045c6f4	add	x1, sp, #0x20
000000000045c6f8	mov	x0, x19
000000000045c6fc	bl	0x574e88 ; symbol stub for: __ZNK18cceMonomerTemplate18HasAttachmentPointERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000045c700	mov	x22, x0
000000000045c704	ldrsb	w8, [sp, #0x37]
000000000045c708	tbz	w8, #0x1f, 0x45c714
000000000045c70c	ldr	x0, [sp, #0x20]
000000000045c710	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000045c714	ldrsb	w8, [sp, #0x1f]
000000000045c718	tbz	w8, #0x1f, 0x45c724
000000000045c71c	ldr	x0, [sp, #0x8]
000000000045c720	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000045c724	tbz	w22, #0x0, 0x45c750
000000000045c728	add	x23, x23, #0x8
000000000045c72c	cmp	x23, x24
000000000045c730	b.ne	0x45c680
000000000045c734	mov	w0, #0x1
000000000045c738	ldp	x29, x30, [sp, #0x70]
000000000045c73c	ldp	x20, x19, [sp, #0x60]
000000000045c740	ldp	x22, x21, [sp, #0x50]
000000000045c744	ldp	x24, x23, [sp, #0x40]
000000000045c748	add	sp, sp, #0x80
000000000045c74c	ret
000000000045c750	mov	w0, #0x0
000000000045c754	b	0x45c738
000000000045c758	mov	x19, x0
000000000045c75c	ldrsb	w8, [sp, #0x37]
000000000045c760	tbz	w8, #0x1f, 0x45c774
000000000045c764	ldr	x0, [sp, #0x20]
000000000045c768	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000045c76c	b	0x45c774
000000000045c770	mov	x19, x0
000000000045c774	ldrsb	w8, [sp, #0x1f]
000000000045c778	tbz	w8, #0x1f, 0x45c784
000000000045c77c	ldr	x0, [sp, #0x8]
000000000045c780	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000045c784	mov	x0, x19
000000000045c788	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `SequenceHandler::ProcessSpecialKeys(char)`

- **符号原名**：`__ZN15SequenceHandler18ProcessSpecialKeysEc`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：85 行

```asm
0000000000455a58	stp	x20, x19, [sp, #-0x20]!
0000000000455a5c	stp	x29, x30, [sp, #0x10]
0000000000455a60	add	x29, sp, #0x10
0000000000455a64	mov	x20, x1
0000000000455a68	mov	x19, x0
0000000000455a6c	ldr	x8, [x0]
0000000000455a70	ldr	x8, [x8, #0x38]
0000000000455a74	blr	x8
0000000000455a78	cbz	w0, 0x455a94
0000000000455a7c	mov	w0, #0xb
0000000000455a80	bl	__Z14KB_TestKeyDownh
0000000000455a84	cbz	w0, 0x455a94
0000000000455a88	mov	x0, x19
0000000000455a8c	bl	__ZN15SequenceHandler12WrapSequenceEv
0000000000455a90	b	0x455af8
0000000000455a94	and	w8, w20, #0xfffffffe
0000000000455a98	cmp	w8, #0x1a
0000000000455a9c	b.eq	0x455ab8
0000000000455aa0	ldr	x8, [x19]
0000000000455aa4	ldr	x8, [x8, #0x38]
0000000000455aa8	mov	x0, x19
0000000000455aac	mov	x1, x20
0000000000455ab0	blr	x8
0000000000455ab4	cbz	w0, 0x455b0c
0000000000455ab8	ldr	x8, [x19, #0x20]
0000000000455abc	cmp	x8, #0x1
0000000000455ac0	b.ne	0x455aec
0000000000455ac4	ldr	x8, [x19, #0x10]
0000000000455ac8	ldr	x0, [x8, #0x20]
0000000000455acc	cbz	x0, 0x455aec
0000000000455ad0	ldr	x19, [x19, #0x8]
0000000000455ad4	bl	__ZNK8CDObject11GetFragmentEv
0000000000455ad8	add	x1, x0, #0xf0
0000000000455adc	mov	x0, x19
0000000000455ae0	mov	w2, #0x1
0000000000455ae4	bl	__ZN12DocumentBase17LassoObjectsInSetERK11CDObjectSetI8CDObjectEb
0000000000455ae8	b	0x455af8
0000000000455aec	ldr	x0, [x19, #0x8]
0000000000455af0	mov	w1, #0x0
0000000000455af4	bl	__ZN12DocumentBase10EndEditingEb
0000000000455af8	mov	w8, #0xff80
0000000000455afc	sxth	w0, w8
0000000000455b00	ldp	x29, x30, [sp, #0x10]
0000000000455b04	ldp	x20, x19, [sp], #0x20
0000000000455b08	ret
0000000000455b0c	mov	w8, #0x0
0000000000455b10	cmp	w20, #0x2e
0000000000455b14	b.gt	0x455b58
0000000000455b18	cmp	w20, #0x8
0000000000455b1c	b.eq	0x455b68
0000000000455b20	cmp	w20, #0x19
0000000000455b24	b.ne	0x455afc
0000000000455b28	ldr	x8, [x19, #0x20]
0000000000455b2c	cmp	x8, #0x1
0000000000455b30	b.ne	0x455b98
0000000000455b34	ldr	x8, [x19, #0x10]
0000000000455b38	ldr	x8, [x8, #0x20]
0000000000455b3c	cbz	x8, 0x455afc
0000000000455b40	ldr	w8, [x19, #0x30]
0000000000455b44	mov	x0, x19
0000000000455b48	cmp	w8, #0x1
0000000000455b4c	b.ne	0x455ba0
0000000000455b50	mov	w1, #0x0
0000000000455b54	b	0x455ba4
0000000000455b58	cmp	w20, #0x2f
0000000000455b5c	b.eq	0x455b74
0000000000455b60	cmp	w20, #0x7f
0000000000455b64	b.ne	0x455afc
0000000000455b68	mov	x0, x19
0000000000455b6c	bl	__ZN15SequenceHandler11OnDeleteKeyEv
0000000000455b70	b	0x455af8
0000000000455b74	mov	w0, #0x5f
0000000000455b78	bl	__Z18IsFeatureAvailable7Feature
0000000000455b7c	cbz	w0, 0x455b98
0000000000455b80	mov	x0, x19
0000000000455b84	bl	__ZN15SequenceHandler15ProcessSlashKeyEv
0000000000455b88	mov	w8, #-0x80
0000000000455b8c	cmp	w0, #0x0
0000000000455b90	csel	w8, wzr, w8, ne
0000000000455b94	b	0x455afc
0000000000455b98	mov	w8, #0x0
0000000000455b9c	b	0x455afc
0000000000455ba0	mov	w1, #0x1
0000000000455ba4	bl	__ZN15SequenceHandler21SetBiopolymerEditModeENS_18BiopolymerEditModeE
0000000000455ba8	b	0x455af8
```

### `SequenceHandler::CleanUpActiveSequenceFragments(bool)`

- **符号原名**：`__ZN15SequenceHandler30CleanUpActiveSequenceFragmentsEb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：77 行

```asm
0000000000457170	stp	x28, x27, [sp, #-0x40]!
0000000000457174	stp	x22, x21, [sp, #0x10]
0000000000457178	stp	x20, x19, [sp, #0x20]
000000000045717c	stp	x29, x30, [sp, #0x30]
0000000000457180	add	x29, sp, #0x30
0000000000457184	sub	sp, sp, #0x260
0000000000457188	mov	x19, x1
000000000045718c	sub	x20, x29, #0x48
0000000000457190	sub	x8, x29, #0x48
0000000000457194	bl	__ZNK15SequenceHandler26GetActiveSequenceFragmentsEv
0000000000457198	ldur	x22, [x29, #-0x48]
000000000045719c	add	x21, x20, #0x8
00000000004571a0	cmp	x22, x21
00000000004571a4	b.eq	0x457234
00000000004571a8	ldr	x20, [x22, #0x20]
00000000004571ac	ldr	x0, [x20, #0x70]
00000000004571b0	bl	__ZNK4Page14IsEditingTitleEv
00000000004571b4	tbnz	w0, #0x0, 0x4571fc
00000000004571b8	add	x0, sp, #0x8
00000000004571bc	mov	x1, x20
00000000004571c0	bl	__ZN16CdSpecificObjectC1EPK8CDObject
00000000004571c4	mov	x8, sp
00000000004571c8	bl	__ZN20ObjectCleanupHandler19MakeSequenceCleanerEv
00000000004571cc	ldr	x0, [sp]
00000000004571d0	strb	w19, [x0, #0x8]
00000000004571d4	add	x1, sp, #0x8
00000000004571d8	bl	__ZN15SequenceCleaner7CleanUpERK11CdSelection
00000000004571dc	ldr	x0, [sp]
00000000004571e0	str	xzr, [sp]
00000000004571e4	cbz	x0, 0x4571f4
00000000004571e8	ldr	x8, [x0]
00000000004571ec	ldr	x8, [x8, #0x8]
00000000004571f0	blr	x8
00000000004571f4	add	x0, sp, #0x8
00000000004571f8	bl	__ZN11CdSelectionD2Ev
00000000004571fc	ldr	x9, [x22, #0x8]
0000000000457200	cbz	x9, 0x457214
0000000000457204	mov	x8, x9
0000000000457208	ldr	x9, [x9]
000000000045720c	cbnz	x9, 0x457204
0000000000457210	b	0x457228
0000000000457214	ldr	x8, [x22, #0x10]
0000000000457218	ldr	x9, [x8]
000000000045721c	cmp	x9, x22
0000000000457220	mov	x22, x8
0000000000457224	b.ne	0x457214
0000000000457228	mov	x22, x8
000000000045722c	cmp	x8, x21
0000000000457230	b.ne	0x4571a8
0000000000457234	ldur	x1, [x29, #-0x40]
0000000000457238	sub	x0, x29, #0x48
000000000045723c	bl	__ZNSt3__16__treeIP10CDFragmentNS_4lessIS2_EENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000457240	add	sp, sp, #0x260
0000000000457244	ldp	x29, x30, [sp, #0x30]
0000000000457248	ldp	x20, x19, [sp, #0x20]
000000000045724c	ldp	x22, x21, [sp, #0x10]
0000000000457250	ldp	x28, x27, [sp], #0x40
0000000000457254	ret
0000000000457258	mov	x19, x0
000000000045725c	ldr	x0, [sp]
0000000000457260	str	xzr, [sp]
0000000000457264	cbz	x0, 0x45727c
0000000000457268	ldr	x8, [x0]
000000000045726c	ldr	x8, [x8, #0x8]
0000000000457270	blr	x8
0000000000457274	b	0x45727c
0000000000457278	mov	x19, x0
000000000045727c	add	x0, sp, #0x8
0000000000457280	bl	__ZN11CdSelectionD2Ev
0000000000457284	b	0x457290
0000000000457288	b	0x45728c
000000000045728c	mov	x19, x0
0000000000457290	ldur	x1, [x29, #-0x40]
0000000000457294	sub	x0, x29, #0x48
0000000000457298	bl	__ZNSt3__16__treeIP10CDFragmentNS_4lessIS2_EENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000045729c	mov	x0, x19
00000000004572a0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `SequenceHandler::SequenceHandler(DocumentBase&)`

- **符号原名**：`__ZN15SequenceHandlerC2ER12DocumentBase`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：75 行

```asm
0000000000453c58	stp	x24, x23, [sp, #-0x40]!
0000000000453c5c	stp	x22, x21, [sp, #0x10]
0000000000453c60	stp	x20, x19, [sp, #0x20]
0000000000453c64	stp	x29, x30, [sp, #0x30]
0000000000453c68	add	x29, sp, #0x30
0000000000453c6c	mov	x20, x0
0000000000453c70	adrp	x8, 597 ; 0x6a8000
0000000000453c74	add	x8, x8, #0x6b8
0000000000453c78	stp	x8, x1, [x0]
0000000000453c7c	mov	x23, x0
0000000000453c80	str	xzr, [x23, #0x18]!
0000000000453c84	mov	x19, x0
0000000000453c88	str	x23, [x19, #0x10]!
0000000000453c8c	stp	xzr, xzr, [x0, #0x20]
0000000000453c90	str	wzr, [x0, #0x30]
0000000000453c94	strb	wzr, [x0, #0x38]
0000000000453c98	mov	x24, x0
0000000000453c9c	str	xzr, [x24, #0x58]!
0000000000453ca0	strb	wzr, [x0, #0x50]
0000000000453ca4	mov	w8, #0x1
0000000000453ca8	str	w8, [x0, #0x70]
0000000000453cac	add	x0, x0, #0x78
0000000000453cb0	stp	xzr, xzr, [x20, #0x60]
0000000000453cb4	bl	__ZN20SequenceMarkerDrawerC1ER12DocumentBase
0000000000453cb8	adrp	x8, 557 ; 0x680000
0000000000453cbc	add	x8, x8, #0x38
0000000000453cc0	add	x8, x8, #0x10
0000000000453cc4	mov	x22, x20
0000000000453cc8	str	x8, [x22, #0xc0]!
0000000000453ccc	movi.2d	v0, #0000000000000000
0000000000453cd0	stur	q0, [x22, #0x8]
0000000000453cd4	stur	q0, [x22, #0x18]
0000000000453cd8	mov	w9, #0x3f800000
0000000000453cdc	str	w9, [x22, #0x28]
0000000000453ce0	stp	xzr, xzr, [x22, #0x30]
0000000000453ce4	mov	w10, #0x1
0000000000453ce8	stp	xzr, x10, [x22, #0x40]
0000000000453cec	mov	x21, x22
0000000000453cf0	str	x8, [x21, #0x50]!
0000000000453cf4	stur	q0, [x21, #0x8]
0000000000453cf8	stur	q0, [x21, #0x18]
0000000000453cfc	str	w9, [x22, #0x78]
0000000000453d00	stp	xzr, xzr, [x22, #0x80]
0000000000453d04	stp	xzr, x10, [x22, #0x90]
0000000000453d08	add	x0, x22, #0xa0
0000000000453d0c	mov	x1, #0x0
0000000000453d10	mov	x2, #0x0
0000000000453d14	bl	0x5737e4 ; symbol stub for: __ZN12SubscriptionC1EyP15BroadcasterBase
0000000000453d18	mov	x0, x20
0000000000453d1c	ldp	x29, x30, [sp, #0x30]
0000000000453d20	ldp	x20, x19, [sp, #0x20]
0000000000453d24	ldp	x22, x21, [sp, #0x10]
0000000000453d28	ldp	x24, x23, [sp], #0x40
0000000000453d2c	ret
0000000000453d30	mov	x8, x21
0000000000453d34	mov	x21, x0
0000000000453d38	mov	x0, x8
0000000000453d3c	bl	__ZN11BroadcasterIJEED2Ev
0000000000453d40	mov	x0, x22
0000000000453d44	bl	__ZN11BroadcasterIJEED2Ev
0000000000453d48	add	x0, x20, #0xb0
0000000000453d4c	bl	__ZN5boost8signals217scoped_connectionD2Ev
0000000000453d50	add	x0, x20, #0x80
0000000000453d54	bl	__ZN11DelayedTaskD1Ev
0000000000453d58	b	0x453d60
0000000000453d5c	mov	x21, x0
0000000000453d60	ldrsb	w8, [x20, #0x6f]
0000000000453d64	tbz	w8, #0x1f, 0x453d70
0000000000453d68	ldr	x0, [x24]
0000000000453d6c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000453d70	ldr	x1, [x23]
0000000000453d74	mov	x0, x19
0000000000453d78	bl	__ZNSt3__16__treeIP6CDAtomNS_4lessIS2_EENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000453d7c	mov	x0, x21
0000000000453d80	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `SequenceHandler::SetBiopolymerEditMode(SequenceHandler::BiopolymerEditMode)`

- **符号原名**：`__ZN15SequenceHandler21SetBiopolymerEditModeENS_18BiopolymerEditModeE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：73 行

```asm
00000000004540a0	sub	sp, sp, #0x50
00000000004540a4	stp	x22, x21, [sp, #0x20]
00000000004540a8	stp	x20, x19, [sp, #0x30]
00000000004540ac	stp	x29, x30, [sp, #0x40]
00000000004540b0	add	x29, sp, #0x40
00000000004540b4	ldr	w8, [x0, #0x30]
00000000004540b8	cmp	w8, w1
00000000004540bc	b.eq	0x454198
00000000004540c0	mov	x21, x1
00000000004540c4	mov	x19, x0
00000000004540c8	add	x20, x0, #0x78
00000000004540cc	mov	x0, x20
00000000004540d0	bl	__ZN20SequenceMarkerDrawer10InvalidateEv
00000000004540d4	ldr	w8, [x19, #0x30]
00000000004540d8	cmp	w8, #0x1
00000000004540dc	b.ne	0x454114
00000000004540e0	ldr	x8, [x19, #0x20]
00000000004540e4	cmp	x8, #0x2
00000000004540e8	b.lo	0x454114
00000000004540ec	add	x8, sp, #0x8
00000000004540f0	stp	xzr, xzr, [sp, #0x10]
00000000004540f4	add	x8, x8, #0x8
00000000004540f8	str	x8, [sp, #0x8]
00000000004540fc	add	x1, sp, #0x8
0000000000454100	mov	x0, x19
0000000000454104	bl	__ZN15SequenceHandler14SetActiveAtomsERKNSt3__13setIP6CDAtomNS0_4lessIS3_EENS0_9allocatorIS3_EEEE
0000000000454108	ldr	x1, [sp, #0x10]
000000000045410c	add	x0, sp, #0x8
0000000000454110	bl	__ZNSt3__16__treeIP6CDAtomNS_4lessIS2_EENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000454114	str	w21, [x19, #0x30]
0000000000454118	mov	x0, x19
000000000045411c	bl	__ZN15SequenceHandler19AdjustActiveResidueEv
0000000000454120	mov	x0, x19
0000000000454124	bl	__ZN15SequenceHandler29InvalidateActiveSequenceAtomsEv
0000000000454128	cbnz	w21, 0x454188
000000000045412c	ldr	x8, [x19, #0x20]
0000000000454130	cmp	x8, #0x1
0000000000454134	b.ne	0x454188
0000000000454138	ldr	x8, [x19, #0x10]
000000000045413c	ldr	x8, [x8, #0x20]
0000000000454140	cbz	x8, 0x454188
0000000000454144	bl	__Z14GetCurrentToolv
0000000000454148	mov	x21, x0
000000000045414c	bl	__Z21GetCurrentToolSubTypev
0000000000454150	cmp	w21, #0x28
0000000000454154	b.ne	0x454188
0000000000454158	sub	w8, w0, #0x6
000000000045415c	and	w8, w8, #0xffff
0000000000454160	cmp	w8, #0x3
0000000000454164	b.hi	0x454188
0000000000454168	ldr	x8, [x19, #0x20]
000000000045416c	cmp	x8, #0x1
0000000000454170	b.ne	0x454180
0000000000454174	ldr	x8, [x19, #0x10]
0000000000454178	ldr	x1, [x8, #0x20]
000000000045417c	b	0x454184
0000000000454180	mov	x1, #0x0
0000000000454184	bl	__ZN15SequenceHandler20EndBiopolymerEditingEP6CDAtom
0000000000454188	add	x0, x19, #0x110
000000000045418c	bl	__ZNK11BroadcasterIJEE9BroadcastEv
0000000000454190	mov	x0, x20
0000000000454194	bl	__ZN20SequenceMarkerDrawer10InvalidateEv
0000000000454198	ldp	x29, x30, [sp, #0x40]
000000000045419c	ldp	x20, x19, [sp, #0x30]
00000000004541a0	ldp	x22, x21, [sp, #0x20]
00000000004541a4	add	sp, sp, #0x50
00000000004541a8	ret
00000000004541ac	mov	x19, x0
00000000004541b0	ldr	x1, [sp, #0x10]
00000000004541b4	add	x0, sp, #0x8
00000000004541b8	bl	__ZNSt3__16__treeIP6CDAtomNS_4lessIS2_EENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000004541bc	mov	x0, x19
00000000004541c0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `SequenceHandler::AdjustActiveResidue()`

- **符号原名**：`__ZN15SequenceHandler19AdjustActiveResidueEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：65 行

```asm
0000000000453eac	stp	x22, x21, [sp, #-0x30]!
0000000000453eb0	stp	x20, x19, [sp, #0x10]
0000000000453eb4	stp	x29, x30, [sp, #0x20]
0000000000453eb8	add	x29, sp, #0x20
0000000000453ebc	ldr	x8, [x0, #0x20]
0000000000453ec0	cmp	x8, #0x1
0000000000453ec4	b.ne	0x453efc
0000000000453ec8	mov	x19, x0
0000000000453ecc	ldr	x8, [x0, #0x10]
0000000000453ed0	ldr	x20, [x8, #0x20]
0000000000453ed4	cbz	x20, 0x453efc
0000000000453ed8	mov	x0, x20
0000000000453edc	bl	__ZNK6CDAtom16GetChemicalBondsEv
0000000000453ee0	ldp	x9, x8, [x0]
0000000000453ee4	sub	x8, x8, x9
0000000000453ee8	cmp	x8, #0x8
0000000000453eec	b.ne	0x453efc
0000000000453ef0	mov	x0, x20
0000000000453ef4	bl	__ZNK6CDAtom13IsHELMMonomerEv
0000000000453ef8	tbz	w0, #0x0, 0x453f0c
0000000000453efc	ldp	x29, x30, [sp, #0x20]
0000000000453f00	ldp	x20, x19, [sp, #0x10]
0000000000453f04	ldp	x22, x21, [sp], #0x30
0000000000453f08	ret
0000000000453f0c	mov	x0, x20
0000000000453f10	bl	__ZNK6CDAtom16GetChemicalBondsEv
0000000000453f14	ldr	x8, [x0]
0000000000453f18	ldr	x8, [x8]
0000000000453f1c	ldr	x21, [x8, #0xf0]
0000000000453f20	mov	x0, x20
0000000000453f24	bl	__ZNK6CDAtom16GetChemicalBondsEv
0000000000453f28	ldr	x8, [x0]
0000000000453f2c	ldr	x8, [x8]
0000000000453f30	ldr	x8, [x8, #0xf8]
0000000000453f34	ldr	w9, [x19, #0x30]
0000000000453f38	cmp	w9, #0x1
0000000000453f3c	b.ne	0x453f54
0000000000453f40	cmp	x21, x20
0000000000453f44	b.eq	0x453f80
0000000000453f48	cmp	x8, x20
0000000000453f4c	b.ne	0x453f98
0000000000453f50	b	0x453f68
0000000000453f54	cmp	x8, x20
0000000000453f58	b.ne	0x453f98
0000000000453f5c	mov	x0, x20
0000000000453f60	bl	__ZNK6CDAtom18GetExpandedResidueEv
0000000000453f64	cbnz	x0, 0x453f98
0000000000453f68	mov	x0, x20
0000000000453f6c	bl	__ZNK6CDAtom16GetChemicalBondsEv
0000000000453f70	ldr	x8, [x0]
0000000000453f74	ldr	x8, [x8]
0000000000453f78	add	x8, x8, #0xf0
0000000000453f7c	b	0x453f94
0000000000453f80	mov	x0, x20
0000000000453f84	bl	__ZNK6CDAtom16GetChemicalBondsEv
0000000000453f88	ldr	x8, [x0]
0000000000453f8c	ldr	x8, [x8]
0000000000453f90	add	x8, x8, #0xf8
0000000000453f94	ldr	x20, [x8]
0000000000453f98	mov	x0, x19
0000000000453f9c	mov	x1, x20
0000000000453fa0	ldp	x29, x30, [sp, #0x20]
0000000000453fa4	ldp	x20, x19, [sp, #0x10]
0000000000453fa8	ldp	x22, x21, [sp], #0x30
0000000000453fac	b	__ZN15SequenceHandler24SetActiveSequenceResidueEP6CDAtom
```

### `SequenceHandler::ProcessHELMResidue(ccePolymerType, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN15SequenceHandler18ProcessHELMResidueE14ccePolymerTypeRKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：64 行

```asm
00000000004584fc	sub	sp, sp, #0x60
0000000000458500	stp	x22, x21, [sp, #0x30]
0000000000458504	stp	x20, x19, [sp, #0x40]
0000000000458508	stp	x29, x30, [sp, #0x50]
000000000045850c	add	x29, sp, #0x50
0000000000458510	cmp	w1, #0x8
0000000000458514	b.eq	0x458538
0000000000458518	adrp	x3, 634 ; 0x6d2000
000000000045851c	add	x3, x3, #0x518
0000000000458520	mov	x4, x3
0000000000458524	ldp	x29, x30, [sp, #0x50]
0000000000458528	ldp	x20, x19, [sp, #0x40]
000000000045852c	ldp	x22, x21, [sp, #0x30]
0000000000458530	add	sp, sp, #0x60
0000000000458534	b	__ZN15SequenceHandler26ProcessHELMResidueInternalE14ccePolymerTypeRKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEES9_S9_
0000000000458538	mov	w0, #0x20
000000000045853c	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
0000000000458540	mov	x19, x0
0000000000458544	adrp	x1, 475 ; 0x633000
0000000000458548	add	x1, x1, #0xead ; literal pool for: "polymerType != kccePolymerType_RNA"
000000000045854c	add	x0, sp, #0x18
0000000000458550	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000458554	adrp	x1, 475 ; 0x633000
0000000000458558	add	x1, x1, #0xdcd ; literal pool for: "/Users/jenkins/workspace/DSK/develop/ChemDrawMac/source/ChemDraw/DLLs/ChemDrawBase/X-Platform/SequenceHandler.cpp"
000000000045855c	mov	x0, sp
0000000000458560	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000458564	mov	w21, #0x1
0000000000458568	add	x1, sp, #0x18
000000000045856c	mov	x2, sp
0000000000458570	mov	x0, x19
0000000000458574	mov	w3, #0x75d
0000000000458578	bl	0x574060 ; symbol stub for: __ZN22InternalErrorExceptionC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_i
000000000045857c	mov	w21, #0x0
0000000000458580	adrp	x1, 546 ; 0x67a000
0000000000458584	ldr	x1, [x1, #0x878] ; literal pool symbol address: __ZTI22InternalErrorException
0000000000458588	adrp	x2, 545 ; 0x679000
000000000045858c	ldr	x2, [x2, #0x3a0] ; literal pool symbol address: __ZN22InternalErrorExceptionD1Ev
0000000000458590	mov	x0, x19
0000000000458594	bl	0x575a58 ; symbol stub for: ___cxa_throw
0000000000458598	brk	#0x1
000000000045859c	mov	x20, x0
00000000004585a0	ldrsb	w8, [sp, #0x17]
00000000004585a4	tbz	w8, #0x1f, 0x4585b0
00000000004585a8	ldr	x0, [sp]
00000000004585ac	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004585b0	ldrsb	w8, [sp, #0x2f]
00000000004585b4	tbz	w8, #0x1f, 0x4585c8
00000000004585b8	ldr	x0, [sp, #0x18]
00000000004585bc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004585c0	tbnz	w21, #0x0, 0x4585ec
00000000004585c4	b	0x4585f4
00000000004585c8	cbnz	w21, 0x4585ec
00000000004585cc	b	0x4585f4
00000000004585d0	mov	x20, x0
00000000004585d4	ldrsb	w8, [sp, #0x2f]
00000000004585d8	tbz	w8, #0x1f, 0x4585ec
00000000004585dc	ldr	x0, [sp, #0x18]
00000000004585e0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004585e4	b	0x4585ec
00000000004585e8	mov	x20, x0
00000000004585ec	mov	x0, x19
00000000004585f0	bl	0x575a10 ; symbol stub for: ___cxa_free_exception
00000000004585f4	mov	x0, x20
00000000004585f8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `SequenceHandler::ConnectResidues(CDAtom*, CDAtom*, int, int)`

- **符号原名**：`__ZN15SequenceHandler15ConnectResiduesEP6CDAtomS1_ii`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：63 行

```asm
000000000045b4b8	sub	sp, sp, #0x50
000000000045b4bc	stp	x22, x21, [sp, #0x20]
000000000045b4c0	stp	x20, x19, [sp, #0x30]
000000000045b4c4	stp	x29, x30, [sp, #0x40]
000000000045b4c8	add	x29, sp, #0x40
000000000045b4cc	mov	x21, x4
000000000045b4d0	mov	x19, x2
000000000045b4d4	mov	x20, x1
000000000045b4d8	add	w1, w3, #0x1
000000000045b4dc	add	x2, sp, #0x18
000000000045b4e0	add	x3, sp, #0x8
000000000045b4e4	mov	x0, x20
000000000045b4e8	bl	__ZN14SequenceHelper23CheckResidueAttachPointEP6CDAtomiPP6CDBondPS1_
000000000045b4ec	cbz	w0, 0x45b598
000000000045b4f0	add	w1, w21, #0x1
000000000045b4f4	add	x2, sp, #0x10
000000000045b4f8	mov	x3, sp
000000000045b4fc	mov	x0, x19
000000000045b500	bl	__ZN14SequenceHelper23CheckResidueAttachPointEP6CDAtomiPP6CDBondPS1_
000000000045b504	cbz	w0, 0x45b598
000000000045b508	ldr	x0, [sp, #0x8]
000000000045b50c	bl	__ZNK6CDAtom10IsTerminusEv
000000000045b510	tbnz	w0, #0x0, 0x45b520
000000000045b514	ldr	x0, [sp, #0x8]
000000000045b518	bl	__ZNK6CDAtom16IsUnlinkedBranchEv
000000000045b51c	cbz	w0, 0x45b598
000000000045b520	ldr	x0, [sp]
000000000045b524	bl	__ZNK6CDAtom10IsTerminusEv
000000000045b528	tbnz	w0, #0x0, 0x45b538
000000000045b52c	ldr	x0, [sp]
000000000045b530	bl	__ZNK6CDAtom16IsUnlinkedBranchEv
000000000045b534	cbz	w0, 0x45b598
000000000045b538	ldr	x8, [x20, #0x30]
000000000045b53c	ldr	x9, [x19, #0x30]
000000000045b540	cmp	x8, x9
000000000045b544	cset	w21, eq
000000000045b548	ldp	x3, x0, [sp, #0x10]
000000000045b54c	ldr	x1, [sp, #0x8]
000000000045b550	mov	x2, x19
000000000045b554	bl	__ZN6CDBond18TransferConnectionEP6CDAtomS1_PS_
000000000045b558	ldr	x0, [sp, #0x18]
000000000045b55c	mov	x1, x21
000000000045b560	bl	__ZN6CDBond22AdjustBondConnectivityEb
000000000045b564	ldr	x0, [sp, #0x8]
000000000045b568	ldr	x8, [x0]
000000000045b56c	ldr	x8, [x8, #0x270]
000000000045b570	blr	x8
000000000045b574	ldr	x0, [sp]
000000000045b578	ldr	x8, [x0]
000000000045b57c	ldr	x8, [x8, #0x270]
000000000045b580	blr	x8
000000000045b584	mov	x0, x20
000000000045b588	mov	x1, x19
000000000045b58c	bl	__ZN6CDAtom11MergeGroupsEPS_
000000000045b590	mov	w8, #0x0
000000000045b594	b	0x45b59c
000000000045b598	mov	w8, #0xffce
000000000045b59c	sxth	w0, w8
000000000045b5a0	ldp	x29, x30, [sp, #0x40]
000000000045b5a4	ldp	x20, x19, [sp, #0x30]
000000000045b5a8	ldp	x22, x21, [sp, #0x20]
000000000045b5ac	add	sp, sp, #0x50
000000000045b5b0	ret
```

### `SequenceHandler::InvalidateActiveSequenceAtoms()`

- **符号原名**：`__ZN15SequenceHandler29InvalidateActiveSequenceAtomsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：58 行

```asm
0000000000453fb0	sub	sp, sp, #0x80
0000000000453fb4	stp	x24, x23, [sp, #0x40]
0000000000453fb8	stp	x22, x21, [sp, #0x50]
0000000000453fbc	stp	x20, x19, [sp, #0x60]
0000000000453fc0	stp	x29, x30, [sp, #0x70]
0000000000453fc4	add	x29, sp, #0x70
0000000000453fc8	ldr	x23, [x0, #0x10]
0000000000453fcc	add	x22, x0, #0x18
0000000000453fd0	cmp	x23, x22
0000000000453fd4	b.eq	0x454080
0000000000453fd8	mov	x19, x0
0000000000453fdc	adrp	x8, 328 ; 0x59b000
0000000000453fe0	ldr	q0, [x8, #0x780]
0000000000453fe4	str	q0, [sp]
0000000000453fe8	ldr	x20, [x23, #0x20]
0000000000453fec	mov	x0, x20
0000000000453ff0	bl	__ZNK8CDObject8GetScaleEv
0000000000453ff4	mov	x21, x0
0000000000453ff8	add	x8, sp, #0x10
0000000000453ffc	mov	x0, x20
0000000000454000	bl	__ZNK8CDObject19GetCurLogicalBoundsEv
0000000000454004	ldp	q1, q0, [sp]
0000000000454008	add.4s	v0, v0, v1
000000000045400c	str	q0, [sp, #0x10]
0000000000454010	add	x8, sp, #0x20
0000000000454014	add	x1, sp, #0x10
0000000000454018	mov	x0, x21
000000000045401c	bl	__ZNK8DocScale15CurToInternRectERKN2cs12RectTemplateIiEE
0000000000454020	ldr	d0, [sp, #0x20]
0000000000454024	ldr	q1, [sp, #0x30]
0000000000454028	fsub	d0, d1, d0
000000000045402c	dup.2d	v0, v0[0]
0000000000454030	fadd.2d	v0, v1, v0
0000000000454034	str	q0, [sp, #0x30]
0000000000454038	ldr	x0, [x19, #0x8]
000000000045403c	bl	__ZN12DocumentBase11GetMainPageEv
0000000000454040	add	x1, sp, #0x20
0000000000454044	bl	__ZNK4Page11InvalWindowERKN2cs12RectTemplateIdEE
0000000000454048	ldr	x9, [x23, #0x8]
000000000045404c	cbz	x9, 0x454060
0000000000454050	mov	x8, x9
0000000000454054	ldr	x9, [x9]
0000000000454058	cbnz	x9, 0x454050
000000000045405c	b	0x454074
0000000000454060	ldr	x8, [x23, #0x10]
0000000000454064	ldr	x9, [x8]
0000000000454068	cmp	x9, x23
000000000045406c	mov	x23, x8
0000000000454070	b.ne	0x454060
0000000000454074	mov	x23, x8
0000000000454078	cmp	x8, x22
000000000045407c	b.ne	0x453fe8
0000000000454080	ldp	x29, x30, [sp, #0x70]
0000000000454084	ldp	x20, x19, [sp, #0x60]
0000000000454088	ldp	x22, x21, [sp, #0x50]
000000000045408c	ldp	x24, x23, [sp, #0x40]
0000000000454090	add	sp, sp, #0x80
0000000000454094	ret
```

### `SequenceHandler::EndBiopolymerEditing(CDAtom*)`

- **符号原名**：`__ZN15SequenceHandler20EndBiopolymerEditingEP6CDAtom`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：58 行

```asm
0000000000454600	stp	x20, x19, [sp, #-0x20]!
0000000000454604	stp	x29, x30, [sp, #0x10]
0000000000454608	add	x29, sp, #0x10
000000000045460c	sub	sp, sp, #0x250
0000000000454610	cbz	x1, 0x4546a4
0000000000454614	mov	x19, x1
0000000000454618	ldr	x8, [x1, #0xf8]
000000000045461c	cbz	x8, 0x4546a4
0000000000454620	ldr	x8, [x19]
0000000000454624	ldr	x8, [x8, #0xb0]
0000000000454628	mov	x0, x19
000000000045462c	blr	x8
0000000000454630	ldr	x8, [x19]
0000000000454634	ldr	x8, [x8, #0xb8]
0000000000454638	mov	x0, x19
000000000045463c	blr	x8
0000000000454640	ldr	x0, [x19, #0x30]
0000000000454644	cbz	x0, 0x4546a4
0000000000454648	adrp	x1, 591 ; 0x6a3000
000000000045464c	add	x1, x1, #0xc78
0000000000454650	adrp	x2, 557 ; 0x681000
0000000000454654	add	x2, x2, #0x400
0000000000454658	mov	x3, #0x0
000000000045465c	bl	0x575a64 ; symbol stub for: ___dynamic_cast
0000000000454660	cbz	x0, 0x4546a4
0000000000454664	mov	x1, x0
0000000000454668	add	x0, sp, #0x10
000000000045466c	bl	__ZN16CdSpecificObjectC1EPK8CDObject
0000000000454670	add	x8, sp, #0x8
0000000000454674	bl	__ZN20ObjectCleanupHandler19MakeSequenceCleanerEv
0000000000454678	ldr	x0, [sp, #0x8]
000000000045467c	add	x1, sp, #0x10
0000000000454680	bl	__ZN15SequenceCleaner7CleanUpERK11CdSelection
0000000000454684	ldr	x0, [sp, #0x8]
0000000000454688	str	xzr, [sp, #0x8]
000000000045468c	cbz	x0, 0x45469c
0000000000454690	ldr	x8, [x0]
0000000000454694	ldr	x8, [x8, #0x8]
0000000000454698	blr	x8
000000000045469c	add	x0, sp, #0x10
00000000004546a0	bl	__ZN11CdSelectionD2Ev
00000000004546a4	add	sp, sp, #0x250
00000000004546a8	ldp	x29, x30, [sp, #0x10]
00000000004546ac	ldp	x20, x19, [sp], #0x20
00000000004546b0	ret
00000000004546b4	mov	x19, x0
00000000004546b8	ldr	x0, [sp, #0x8]
00000000004546bc	str	xzr, [sp, #0x8]
00000000004546c0	cbz	x0, 0x4546d8
00000000004546c4	ldr	x8, [x0]
00000000004546c8	ldr	x8, [x8, #0x8]
00000000004546cc	blr	x8
00000000004546d0	b	0x4546d8
00000000004546d4	mov	x19, x0
00000000004546d8	add	x0, sp, #0x10
00000000004546dc	bl	__ZN11CdSelectionD2Ev
00000000004546e0	mov	x0, x19
00000000004546e4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `SequenceHandler::GetBounds() const`

- **符号原名**：`__ZNK15SequenceHandler9GetBoundsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：58 行

```asm
00000000004546e8	sub	sp, sp, #0x70
00000000004546ec	stp	x22, x21, [sp, #0x40]
00000000004546f0	stp	x20, x19, [sp, #0x50]
00000000004546f4	stp	x29, x30, [sp, #0x60]
00000000004546f8	add	x29, sp, #0x60
00000000004546fc	mov	x20, x8
0000000000454700	movi.2d	v0, #0000000000000000
0000000000454704	stp	q0, q0, [x8]
0000000000454708	ldr	x8, [x0, #0x20]
000000000045470c	cmp	x8, #0x1
0000000000454710	b.ne	0x4547bc
0000000000454714	mov	x19, x0
0000000000454718	ldr	x8, [x0, #0x10]
000000000045471c	ldr	x0, [x8, #0x20]
0000000000454720	cbz	x0, 0x4547bc
0000000000454724	ldr	x8, [x0]
0000000000454728	ldr	x9, [x8, #0x1d0]
000000000045472c	add	x8, sp, #0x20
0000000000454730	blr	x9
0000000000454734	ldp	q0, q1, [sp, #0x20]
0000000000454738	stp	q0, q1, [x20]
000000000045473c	ldr	x8, [x19, #0x20]
0000000000454740	cmp	x8, #0x1
0000000000454744	b.ne	0x454754
0000000000454748	ldr	x8, [x19, #0x10]
000000000045474c	ldr	x0, [x8, #0x20]
0000000000454750	b	0x454758
0000000000454754	mov	x0, #0x0
0000000000454758	bl	__ZNK6CDAtom16GetChemicalBondsEv
000000000045475c	ldr	x21, [x0]
0000000000454760	ldr	x8, [x19, #0x20]
0000000000454764	cmp	x8, #0x1
0000000000454768	b.ne	0x454778
000000000045476c	ldr	x8, [x19, #0x10]
0000000000454770	ldr	x0, [x8, #0x20]
0000000000454774	b	0x45477c
0000000000454778	mov	x0, #0x0
000000000045477c	bl	__ZNK6CDAtom16GetChemicalBondsEv
0000000000454780	ldr	x8, [x0, #0x8]
0000000000454784	cmp	x21, x8
0000000000454788	b.eq	0x4547bc
000000000045478c	ldr	x0, [x21], #0x8
0000000000454790	ldr	x8, [x0]
0000000000454794	ldr	x9, [x8, #0x1d0]
0000000000454798	mov	x8, sp
000000000045479c	blr	x9
00000000004547a0	add	x8, sp, #0x20
00000000004547a4	mov	x1, sp
00000000004547a8	mov	x0, x20
00000000004547ac	bl	__ZN2csorERKNS_12RectTemplateIdEES3_
00000000004547b0	ldp	q0, q1, [sp, #0x20]
00000000004547b4	stp	q0, q1, [x20]
00000000004547b8	b	0x454760
00000000004547bc	ldp	x29, x30, [sp, #0x60]
00000000004547c0	ldp	x20, x19, [sp, #0x50]
00000000004547c4	ldp	x22, x21, [sp, #0x40]
00000000004547c8	add	sp, sp, #0x70
00000000004547cc	ret
```

### `SequenceHandler::GetRNADefaultsData(SequenceHandler::RNAFilterType)`

- **符号原名**：`__ZN15SequenceHandler18GetRNADefaultsDataENS_13RNAFilterTypeE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：58 行

```asm
0000000000457478	stp	x20, x19, [sp, #-0x20]!
000000000045747c	stp	x29, x30, [sp, #0x10]
0000000000457480	add	x29, sp, #0x10
0000000000457484	mov	x19, x8
0000000000457488	adrp	x8, 696 ; 0x70f000
000000000045748c	ldr	x8, [x8, #0x698]
0000000000457490	cbz	x8, 0x4574d0
0000000000457494	adrp	x9, 696 ; 0x70f000
0000000000457498	add	x9, x9, #0x698
000000000045749c	mov	x20, x9
00000000004574a0	ldr	w10, [x8, #0x20]
00000000004574a4	add	x11, x8, #0x8
00000000004574a8	cmp	w10, w0
00000000004574ac	csel	x10, x11, x8, lt
00000000004574b0	csel	x20, x20, x8, lt
00000000004574b4	ldr	x8, [x10]
00000000004574b8	cbnz	x8, 0x4574a0
00000000004574bc	cmp	x20, x9
00000000004574c0	b.eq	0x4574d0
00000000004574c4	ldr	w8, [x20, #0x20]
00000000004574c8	cmp	w8, w0
00000000004574cc	b.le	0x4574e8
00000000004574d0	movi.2d	v0, #0000000000000000
00000000004574d4	stp	q0, q0, [x19, #0x10]
00000000004574d8	str	q0, [x19]
00000000004574dc	ldp	x29, x30, [sp, #0x10]
00000000004574e0	ldp	x20, x19, [sp], #0x20
00000000004574e4	ret
00000000004574e8	ldrsb	w8, [x20, #0x3f]
00000000004574ec	tbnz	w8, #0x1f, 0x457508
00000000004574f0	add	x8, x20, #0x28
00000000004574f4	ldr	q0, [x8]
00000000004574f8	ldr	x8, [x8, #0x10]
00000000004574fc	str	x8, [x19, #0x10]
0000000000457500	str	q0, [x19]
0000000000457504	b	0x457514
0000000000457508	ldp	x1, x2, [x20, #0x28]
000000000045750c	mov	x0, x19
0000000000457510	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
0000000000457514	add	x0, x19, #0x18
0000000000457518	ldrsb	w8, [x20, #0x57]
000000000045751c	tbnz	w8, #0x1f, 0x457538
0000000000457520	add	x8, x20, #0x40
0000000000457524	ldr	q0, [x8]
0000000000457528	ldr	x8, [x8, #0x10]
000000000045752c	str	x8, [x0, #0x10]
0000000000457530	str	q0, [x0]
0000000000457534	b	0x4574dc
0000000000457538	ldp	x1, x2, [x20, #0x40]
000000000045753c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
0000000000457540	b	0x4574dc
0000000000457544	mov	x20, x0
0000000000457548	ldrsb	w8, [x19, #0x17]
000000000045754c	tbz	w8, #0x1f, 0x457558
0000000000457550	ldr	x0, [x19]
0000000000457554	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000457558	mov	x0, x20
000000000045755c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `SequenceHandler::CreateResidueWithMonomer(cceMonomer const&, cs::PointTemplate3D<double> const&, CDGroupLikeThing*) const`

- **符号原名**：`__ZNK15SequenceHandler24CreateResidueWithMonomerERK10cceMonomerRKN2cs15PointTemplate3DIdEEP16CDGroupLikeThing`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：58 行

```asm
000000000045776c	sub	sp, sp, #0x50
0000000000457770	stp	x22, x21, [sp, #0x20]
0000000000457774	stp	x20, x19, [sp, #0x30]
0000000000457778	stp	x29, x30, [sp, #0x40]
000000000045777c	add	x29, sp, #0x40
0000000000457780	mov	x19, x3
0000000000457784	mov	x21, x2
0000000000457788	mov	x20, x1
000000000045778c	ldr	x0, [x0, #0x8]
0000000000457790	bl	__ZN12DocumentBase11GetMainPageEv
0000000000457794	adrp	x8, 313 ; 0x590000
0000000000457798	add	x8, x8, #0xd94
000000000045779c	ldr	w3, [x8]
00000000004577a0	mov	x1, x21
00000000004577a4	mov	x2, x19
00000000004577a8	bl	__ZN4Page10MakeCDAtomERKN2cs15PointTemplate3DIdEEP16CDGroupLikeThingi
00000000004577ac	mov	x19, x0
00000000004577b0	mov	x0, x20
00000000004577b4	bl	__ZN14MonomerHandler21GetMonomerPolymerTypeERK10cceMonomer
00000000004577b8	bl	__ZN14MonomerHandler21PolymerTypeToAtomTypeE14ccePolymerType
00000000004577bc	mov	x1, x0
00000000004577c0	mov	x0, x19
00000000004577c4	mov	w2, #0x0
00000000004577c8	bl	__ZN6CDAtom7SetTypeE8AtomType25CDXExternalConnectionType
00000000004577cc	add	x8, sp, #0x10
00000000004577d0	add	x0, x8, #0x8
00000000004577d4	ldp	x21, x8, [x20, #0xd0]
00000000004577d8	stp	x21, x8, [sp, #0x10]
00000000004577dc	cbz	x8, 0x4577ec
00000000004577e0	add	x8, x8, #0x8
00000000004577e4	mov	w9, #0x1
00000000004577e8	ldadd	w9, w8, [x8]
00000000004577ec	bl	__ZN5boost6detail12shared_countD2Ev
00000000004577f0	cbz	x21, 0x457828
00000000004577f4	mov	x8, sp
00000000004577f8	add	x21, x8, #0x8
00000000004577fc	ldp	x9, x8, [x20, #0xd0]
0000000000457800	stp	x9, x8, [sp]
0000000000457804	cbz	x8, 0x457814
0000000000457808	add	x8, x8, #0x8
000000000045780c	mov	w9, #0x1
0000000000457810	ldadd	w9, w8, [x8]
0000000000457814	mov	x1, sp
0000000000457818	mov	x0, x19
000000000045781c	bl	__ZN6CDAtom18SetMonomerTemplateEN5boost10shared_ptrIK18cceMonomerTemplateEE
0000000000457820	mov	x0, x21
0000000000457824	bl	__ZN5boost6detail12shared_countD2Ev
0000000000457828	mov	x0, x19
000000000045782c	ldp	x29, x30, [sp, #0x40]
0000000000457830	ldp	x20, x19, [sp, #0x30]
0000000000457834	ldp	x22, x21, [sp, #0x20]
0000000000457838	add	sp, sp, #0x50
000000000045783c	ret
0000000000457840	mov	x19, x0
0000000000457844	mov	x0, x21
0000000000457848	bl	__ZN5boost6detail12shared_countD2Ev
000000000045784c	mov	x0, x19
0000000000457850	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `SequenceHandler::GetSequenceInsertLocation() const`

- **符号原名**：`__ZNK15SequenceHandler25GetSequenceInsertLocationEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：54 行

```asm
0000000000457074	sub	sp, sp, #0x50
0000000000457078	stp	x20, x19, [sp, #0x30]
000000000045707c	stp	x29, x30, [sp, #0x40]
0000000000457080	add	x29, sp, #0x40
0000000000457084	mov	x20, x0
0000000000457088	mov	x19, x8
000000000045708c	stp	xzr, xzr, [x8]
0000000000457090	str	xzr, [x8, #0x10]
0000000000457094	ldr	x8, [x0, #0x20]
0000000000457098	cmp	x8, #0x1
000000000045709c	b.ne	0x4570cc
00000000004570a0	ldr	x8, [x20, #0x10]
00000000004570a4	ldr	x0, [x8, #0x20]
00000000004570a8	cbz	x0, 0x4570cc
00000000004570ac	ldr	x8, [x0]
00000000004570b0	ldr	x9, [x8, #0x1f8]
00000000004570b4	mov	x8, sp
00000000004570b8	blr	x9
00000000004570bc	ldr	q0, [sp]
00000000004570c0	str	q0, [x19]
00000000004570c4	ldr	d0, [sp, #0x10]
00000000004570c8	b	0x4570e0
00000000004570cc	ldrb	w8, [x20, #0x50]
00000000004570d0	cbz	w8, 0x4570e8
00000000004570d4	ldur	q0, [x20, #0x38]
00000000004570d8	str	q0, [x19]
00000000004570dc	ldr	d0, [x20, #0x48]
00000000004570e0	str	d0, [x19, #0x10]
00000000004570e4	b	0x45713c
00000000004570e8	ldr	x0, [x20, #0x8]
00000000004570ec	ldr	x8, [x0]
00000000004570f0	ldr	x9, [x8, #0x70]
00000000004570f4	add	x8, sp, #0x20
00000000004570f8	blr	x9
00000000004570fc	ldr	x0, [x20, #0x8]
0000000000457100	bl	__ZN12DocumentBase11GetMainPageEv
0000000000457104	ldr	x0, [x0, #0x2b0]
0000000000457108	mov	x8, sp
000000000045710c	add	x1, sp, #0x20
0000000000457110	bl	__ZNK8DocScale15CurToInternRectERKN2cs12RectTemplateIiEE
0000000000457114	ldp	d1, d0, [sp]
0000000000457118	ldr	d2, [sp, #0x10]
000000000045711c	fadd	d1, d1, d2
0000000000457120	fmov	d2, #0.50000000
0000000000457124	fmul	d1, d1, d2
0000000000457128	str	xzr, [x19, #0x10]
000000000045712c	adrp	x8, 307 ; 0x58a000
0000000000457130	ldr	d2, [x8, #0xda0]
0000000000457134	fadd	d0, d0, d2
0000000000457138	stp	d0, d1, [x19]
000000000045713c	ldp	x29, x30, [sp, #0x40]
0000000000457140	ldp	x20, x19, [sp, #0x30]
0000000000457144	add	sp, sp, #0x50
0000000000457148	ret
```

### `SequenceHandler::SetActiveSequenceResidue(CDAtom*)`

- **符号原名**：`__ZN15SequenceHandler24SetActiveSequenceResidueEP6CDAtom`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：48 行

```asm
0000000000453dec	sub	sp, sp, #0x50
0000000000453df0	stp	x20, x19, [sp, #0x30]
0000000000453df4	stp	x29, x30, [sp, #0x40]
0000000000453df8	add	x29, sp, #0x40
0000000000453dfc	mov	x19, x0
0000000000453e00	adrp	x8, 551 ; 0x67a000
0000000000453e04	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
0000000000453e08	ldr	x8, [x8]
0000000000453e0c	stur	x8, [x29, #-0x18]
0000000000453e10	cbz	x1, 0x453e3c
0000000000453e14	str	x1, [sp, #0x20]
0000000000453e18	add	x0, sp, #0x8
0000000000453e1c	add	x1, sp, #0x20
0000000000453e20	mov	x3, sp
0000000000453e24	mov	w2, #0x1
0000000000453e28	bl	__ZNSt3__13setIP6CDAtomNS_4lessIS2_EENS_9allocatorIS2_EEEC2B8ue170006ESt16initializer_listIS2_ERKS4_
0000000000453e2c	add	x1, sp, #0x8
0000000000453e30	mov	x0, x19
0000000000453e34	bl	__ZN15SequenceHandler14SetActiveAtomsERKNSt3__13setIP6CDAtomNS0_4lessIS3_EENS0_9allocatorIS3_EEEE
0000000000453e38	b	0x453e58
0000000000453e3c	add	x8, sp, #0x8
0000000000453e40	stp	xzr, xzr, [sp, #0x10]
0000000000453e44	add	x8, x8, #0x8
0000000000453e48	str	x8, [sp, #0x8]
0000000000453e4c	add	x1, sp, #0x8
0000000000453e50	mov	x0, x19
0000000000453e54	bl	__ZN15SequenceHandler14SetActiveAtomsERKNSt3__13setIP6CDAtomNS0_4lessIS3_EENS0_9allocatorIS3_EEEE
0000000000453e58	ldr	x1, [sp, #0x10]
0000000000453e5c	add	x0, sp, #0x8
0000000000453e60	bl	__ZNSt3__16__treeIP6CDAtomNS_4lessIS2_EENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000453e64	ldur	x8, [x29, #-0x18]
0000000000453e68	adrp	x9, 551 ; 0x67a000
0000000000453e6c	ldr	x9, [x9, #0xd70] ; literal pool symbol address: ___stack_chk_guard
0000000000453e70	ldr	x9, [x9]
0000000000453e74	cmp	x9, x8
0000000000453e78	b.ne	0x453e8c
0000000000453e7c	ldp	x29, x30, [sp, #0x40]
0000000000453e80	ldp	x20, x19, [sp, #0x30]
0000000000453e84	add	sp, sp, #0x50
0000000000453e88	ret
0000000000453e8c	bl	0x575ac4 ; symbol stub for: ___stack_chk_fail
0000000000453e90	b	0x453e94
0000000000453e94	mov	x19, x0
0000000000453e98	ldr	x1, [sp, #0x10]
0000000000453e9c	add	x0, sp, #0x8
0000000000453ea0	bl	__ZNSt3__16__treeIP6CDAtomNS_4lessIS2_EENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000453ea4	mov	x0, x19
0000000000453ea8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `SequenceHandler::SelectResidue(CDAtom&)`

- **符号原名**：`__ZN15SequenceHandler13SelectResidueER6CDAtom`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：40 行

```asm
000000000045c7a8	sub	sp, sp, #0x50
000000000045c7ac	stp	x20, x19, [sp, #0x30]
000000000045c7b0	stp	x29, x30, [sp, #0x40]
000000000045c7b4	add	x29, sp, #0x40
000000000045c7b8	mov	x19, x0
000000000045c7bc	adrp	x8, 542 ; 0x67a000
000000000045c7c0	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
000000000045c7c4	ldr	x8, [x8]
000000000045c7c8	stur	x8, [x29, #-0x18]
000000000045c7cc	str	x1, [sp, #0x20]
000000000045c7d0	add	x0, sp, #0x8
000000000045c7d4	add	x1, sp, #0x20
000000000045c7d8	mov	x3, sp
000000000045c7dc	mov	w2, #0x1
000000000045c7e0	bl	__ZNSt3__13setIP6CDAtomNS_4lessIS2_EENS_9allocatorIS2_EEEC2B8ue170006ESt16initializer_listIS2_ERKS4_
000000000045c7e4	ldr	x8, [x19]
000000000045c7e8	ldr	x8, [x8, #0x18]
000000000045c7ec	add	x1, sp, #0x8
000000000045c7f0	mov	x0, x19
000000000045c7f4	blr	x8
000000000045c7f8	ldr	x1, [sp, #0x10]
000000000045c7fc	add	x0, sp, #0x8
000000000045c800	bl	__ZNSt3__16__treeIP6CDAtomNS_4lessIS2_EENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000045c804	ldur	x8, [x29, #-0x18]
000000000045c808	adrp	x9, 542 ; 0x67a000
000000000045c80c	ldr	x9, [x9, #0xd70] ; literal pool symbol address: ___stack_chk_guard
000000000045c810	ldr	x9, [x9]
000000000045c814	cmp	x9, x8
000000000045c818	b.ne	0x45c82c
000000000045c81c	ldp	x29, x30, [sp, #0x40]
000000000045c820	ldp	x20, x19, [sp, #0x30]
000000000045c824	add	sp, sp, #0x50
000000000045c828	ret
000000000045c82c	bl	0x575ac4 ; symbol stub for: ___stack_chk_fail
000000000045c830	mov	x19, x0
000000000045c834	ldr	x1, [sp, #0x10]
000000000045c838	add	x0, sp, #0x8
000000000045c83c	bl	__ZNSt3__16__treeIP6CDAtomNS_4lessIS2_EENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000045c840	mov	x0, x19
000000000045c844	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `SequenceHandler::GetActiveBondAttachmentIndex() const`

- **符号原名**：`__ZNK15SequenceHandler28GetActiveBondAttachmentIndexEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：37 行

```asm
0000000000457560	stp	x22, x21, [sp, #-0x30]!
0000000000457564	stp	x20, x19, [sp, #0x10]
0000000000457568	stp	x29, x30, [sp, #0x20]
000000000045756c	add	x29, sp, #0x20
0000000000457570	mov	x20, x0
0000000000457574	bl	__ZNK15SequenceHandler13GetActiveBondEv
0000000000457578	ldr	x8, [x20, #0x20]
000000000045757c	cmp	x8, #0x1
0000000000457580	b.ne	0x4575e0
0000000000457584	mov	x19, x0
0000000000457588	mov	w0, #0x1
000000000045758c	cbz	x19, 0x4575e4
0000000000457590	ldr	x8, [x20, #0x10]
0000000000457594	ldr	x20, [x8, #0x20]
0000000000457598	cbz	x20, 0x4575e4
000000000045759c	mov	x0, x20
00000000004575a0	bl	__ZN6CDAtom27SortBondsByAttachmentNumberEv
00000000004575a4	mov	x21, #0x0
00000000004575a8	mov	x0, x20
00000000004575ac	bl	__ZNK6CDAtom16GetChemicalBondsEv
00000000004575b0	ldp	x9, x8, [x0]
00000000004575b4	sub	x8, x8, x9
00000000004575b8	cmp	x21, x8, asr #3
00000000004575bc	b.hs	0x4575e0
00000000004575c0	add	x21, x21, #0x1
00000000004575c4	mov	x0, x20
00000000004575c8	mov	x1, x21
00000000004575cc	bl	__ZNK6CDAtom30GetExternalBondByAttachmentNumEj
00000000004575d0	cmp	x0, x19
00000000004575d4	b.ne	0x4575a8
00000000004575d8	sub	w0, w21, #0x1
00000000004575dc	b	0x4575e4
00000000004575e0	mov	w0, #0x1
00000000004575e4	ldp	x29, x30, [sp, #0x20]
00000000004575e8	ldp	x20, x19, [sp, #0x10]
00000000004575ec	ldp	x22, x21, [sp], #0x30
00000000004575f0	ret
```

### `SequenceHandler::AttachUnlinkedTerminiToResidue(CDAtom&, std::__1::vector<cceMonomerTemplateAttachment, std::__1::allocator<cceMonomerTemplateAttachment>> const&) const`

- **符号原名**：`__ZNK15SequenceHandler30AttachUnlinkedTerminiToResidueER6CDAtomRKNSt3__16vectorI28cceMonomerTemplateAttachmentNS2_9allocatorIS4_EEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：37 行

```asm
000000000045b194	stp	x22, x21, [sp, #-0x30]!
000000000045b198	stp	x20, x19, [sp, #0x10]
000000000045b19c	stp	x29, x30, [sp, #0x20]
000000000045b1a0	add	x29, sp, #0x20
000000000045b1a4	mov	x19, x2
000000000045b1a8	mov	x20, x1
000000000045b1ac	mov	x21, x0
000000000045b1b0	ldr	x22, [x2]
000000000045b1b4	mov	x0, x1
000000000045b1b8	bl	__ZNK6CDAtom16GetChemicalBondsEv
000000000045b1bc	ldp	x9, x8, [x0]
000000000045b1c0	sub	x8, x8, x9
000000000045b1c4	asr	x9, x8, #3
000000000045b1c8	ldp	x11, x10, [x19]
000000000045b1cc	sub	x11, x10, x11
000000000045b1d0	asr	x11, x11, #5
000000000045b1d4	mov	x12, #-0x3333333333333334
000000000045b1d8	movk	x12, #0xcccd
000000000045b1dc	mul	x11, x11, x12
000000000045b1e0	cmp	x11, x8, asr #3
000000000045b1e4	csel	x8, x11, x9, lo
000000000045b1e8	mov	w9, #0xa0
000000000045b1ec	madd	x22, x8, x9, x22
000000000045b1f0	cmp	x22, x10
000000000045b1f4	b.eq	0x45b218
000000000045b1f8	mov	x0, x21
000000000045b1fc	mov	x1, x20
000000000045b200	mov	x2, x22
000000000045b204	bl	__ZNK15SequenceHandler23AttachTerminusToResidueER6CDAtomRK28cceMonomerTemplateAttachment
000000000045b208	add	x22, x22, #0xa0
000000000045b20c	ldr	x8, [x19, #0x8]
000000000045b210	cmp	x22, x8
000000000045b214	b.ne	0x45b1f8
000000000045b218	ldp	x29, x30, [sp, #0x20]
000000000045b21c	ldp	x20, x19, [sp, #0x10]
000000000045b220	ldp	x22, x21, [sp], #0x30
000000000045b224	ret
```

### `SequenceHandler::CorrectCappingGroupName(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&)`

- **符号原名**：`__ZN15SequenceHandler23CorrectCappingGroupNameERNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：36 行

```asm
000000000045b428	stp	x20, x19, [sp, #-0x20]!
000000000045b42c	stp	x29, x30, [sp, #0x10]
000000000045b430	add	x29, sp, #0x10
000000000045b434	mov	x20, x0
000000000045b438	mov	x19, x8
000000000045b43c	ldrsb	w8, [x0, #0x17]
000000000045b440	tbnz	w8, #0x1f, 0x45b454
000000000045b444	mov	x9, x20
000000000045b448	cmp	w8, #0x1
000000000045b44c	b.eq	0x45b464
000000000045b450	b	0x45b488
000000000045b454	ldr	x9, [x20, #0x8]
000000000045b458	cmp	x9, #0x1
000000000045b45c	b.ne	0x45b4a4
000000000045b460	ldr	x9, [x20]
000000000045b464	ldrb	w9, [x9]
000000000045b468	cmp	w9, #0x4f
000000000045b46c	b.ne	0x45b484
000000000045b470	adrp	x1, 442 ; 0x615000
000000000045b474	add	x1, x1, #0x755 ; literal pool for: "OH"
000000000045b478	mov	x0, x20
000000000045b47c	bl	0x5754ac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
000000000045b480	ldrb	w8, [x20, #0x17]
000000000045b484	tbnz	w8, #0x7, 0x45b4a4
000000000045b488	ldr	q0, [x20]
000000000045b48c	str	q0, [x19]
000000000045b490	ldr	x8, [x20, #0x10]
000000000045b494	str	x8, [x19, #0x10]
000000000045b498	ldp	x29, x30, [sp, #0x10]
000000000045b49c	ldp	x20, x19, [sp], #0x20
000000000045b4a0	ret
000000000045b4a4	ldp	x1, x2, [x20]
000000000045b4a8	mov	x0, x19
000000000045b4ac	ldp	x29, x30, [sp, #0x10]
000000000045b4b0	ldp	x20, x19, [sp], #0x20
000000000045b4b4	b	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
```

