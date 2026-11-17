# 类反汇编规范：`HELMToolbarPresenter`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：39

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `HELMToolbarPresenter::HELMToolbarPresenter()` | 410 | Complex |
| `HELMToolbarPresenter::ReadPolymerTypeFromPreferences() const` | 46 | Complex |
| `HELMToolbarPresenter::SetStateOfRNAFilter(HELMToolbarPresenter::RNAFilterType)` | 52 | Complex |
| `HELMToolbarPresenter::HandleLibrariesChanged(cceMonomerLibrary::ChangeType, boost::shared_ptr<cceMonomerLibrary>)` | 89 | Complex |
| `HELMToolbarPresenter::HELMToolbarPresenter()` | 1 | Trivial/Inline |
| `HELMToolbarPresenter::GetDialogClassName() const` | 4 | Trivial/Inline |
| `HELMToolbarPresenter::SortBySymbol(std::__1::vector<boost::shared_ptr<cceMonomerTemplate>, std::__1::allocator<boost::shared_ptr<cceMonomerTemplate>>>&)` | 39 | Complex |
| `HELMToolbarPresenter::CompareMonomersBySymbol(boost::shared_ptr<cceMonomerTemplate>, boost::shared_ptr<cceMonomerTemplate>)` | 81 | Complex |
| `HELMToolbarPresenter::ShouldControlsBeEnabled() const` | 4 | Trivial/Inline |
| `HELMToolbarPresenter::ConnectMonomerLibrariesChangedSignal(std::__1::function<void ()> const&)` | 2 | Trivial/Inline |
| `HELMToolbarPresenter::ConnectReplaceModeChangedSignal(std::__1::function<void ()> const&)` | 2 | Trivial/Inline |
| `HELMToolbarPresenter::PolymerTypeToResidueCode(ccePolymerType)` | 10 | Medium |
| `HELMToolbarPresenter::ResidueCodeToPolymerType(ResidueCodeEnum)` | 9 | Medium |
| `HELMToolbarPresenter::NotifyDocumentSpecificMonomersChanged() const` | 19 | Medium |
| `HELMToolbarPresenter::GetActualSymbolForRNASymbolInSystemLibrary(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, cceMonomerType) const` | 103 | Complex |
| `HELMToolbarPresenter::GetRNAFilterTitleForRibose() const` | 28 | Medium |
| `HELMToolbarPresenter::GetRNAFilterTitleForBase() const` | 28 | Medium |
| `HELMToolbarPresenter::GetRNAFilterTitleForPhosphate() const` | 28 | Medium |
| `HELMToolbarPresenter::GetMonomerTooltip(cceMonomerTemplate const&) const` | 130 | Complex |
| `HELMToolbarPresenter::GetMonomerDisplaySymbol(cceMonomerTemplate const&) const` | 49 | Complex |
| `HELMToolbarPresenter::UpdateTopologyAndStereo()` | 31 | Medium |
| `HELMToolbarPresenter::HandleSequenceHandlerChange()` | 2 | Trivial/Inline |
| `HELMToolbarPresenter::GetMonomerTemplate(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, unsigned int) const` | 61 | Complex |
| `HELMToolbarPresenter::FilterMonomerSet(ccePolymerType, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, HELMToolbarPresenter::RNAFilterType)` | 139 | Complex |
| `HELMToolbarPresenter::FilterMonomerSetByQuery(cceMonomerANDQuery&)` | 166 | Complex |
| `HELMToolbarPresenter::SetDocument(DocumentMac*)` | 113 | Complex |
| `HELMToolbarPresenter::SetStateOfAlphaToggle(bool)` | 52 | Complex |
| `HELMToolbarPresenter::SetStateOfBetaToggle(bool)` | 52 | Complex |
| `HELMToolbarPresenter::SetStateOfLToggle(bool)` | 52 | Complex |
| `HELMToolbarPresenter::SetStateOfDToggle(bool)` | 52 | Complex |
| `HELMToolbarPresenter::SetReplaceMode(bool)` | 62 | Complex |
| `HELMToolbarPresenter::IsReplaceMode() const` | 19 | Medium |
| `HELMToolbarPresenter::IsReplaceModeEnabled() const` | 19 | Medium |
| `HELMToolbarPresenter::SetCurrentMonomerLibrary(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 51 | Complex |
| `HELMToolbarPresenter::SetPolymerType(ccePolymerType)` | 46 | Complex |
| `HELMToolbarPresenter::SetMonomerFilterText(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>)` | 82 | Complex |
| `HELMToolbarPresenter::~HELMToolbarPresenter()` | 1 | Trivial/Inline |
| `HELMToolbarPresenter::~HELMToolbarPresenter()` | 5 | Medium |
| `HELMToolbarPresenter::~HELMToolbarPresenter()` | 44 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `HELMToolbarPresenter::HELMToolbarPresenter()`

- **符号原名**：`__ZN20HELMToolbarPresenterC2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：410 行

```asm
00000000000903b0	sub	sp, sp, #0x130
00000000000903b4	stp	x28, x27, [sp, #0xd0]
00000000000903b8	stp	x26, x25, [sp, #0xe0]
00000000000903bc	stp	x24, x23, [sp, #0xf0]
00000000000903c0	stp	x22, x21, [sp, #0x100]
00000000000903c4	stp	x20, x19, [sp, #0x110]
00000000000903c8	stp	x29, x30, [sp, #0x120]
00000000000903cc	add	x29, sp, #0x120
00000000000903d0	mov	x19, x0
00000000000903d4	bl	__ZN27MonomerLibraryBasePresenterC2Ev
00000000000903d8	adrp	x8, 1519 ; 0x67f000
00000000000903dc	add	x8, x8, #0xfd0
00000000000903e0	str	x8, [x0]
00000000000903e4	add	x26, x0, #0x90
00000000000903e8	stur	xzr, [x0, #0x8c]
00000000000903ec	add	x20, x0, #0xa8
00000000000903f0	stur	xzr, [x0, #0x9c]
00000000000903f4	stur	xzr, [x0, #0x94]
00000000000903f8	str	wzr, [x0, #0xa4]
00000000000903fc	mov	x0, x20
0000000000090400	mov	x1, #0x0
0000000000090404	mov	x2, #0x0
0000000000090408	bl	0x5737e4 ; symbol stub for: __ZN12SubscriptionC1EyP15BroadcasterBase
000000000009040c	add	x21, x19, #0xb8
0000000000090410	mov	x0, x21
0000000000090414	mov	x1, #0x0
0000000000090418	mov	x2, #0x0
000000000009041c	bl	0x5737e4 ; symbol stub for: __ZN12SubscriptionC1EyP15BroadcasterBase
0000000000090420	mov	x22, x19
0000000000090424	stp	xzr, xzr, [x22, #0xc8]!
0000000000090428	adrp	x8, 1520 ; 0x680000
000000000009042c	add	x8, x8, #0x38
0000000000090430	add	x8, x8, #0x10
0000000000090434	mov	x23, x22
0000000000090438	str	x8, [x23, #0x10]!
000000000009043c	movi.2d	v0, #0000000000000000
0000000000090440	stur	q0, [x22, #0x18]
0000000000090444	stur	q0, [x22, #0x28]
0000000000090448	mov	w9, #0x3f800000
000000000009044c	str	w9, [x22, #0x38]
0000000000090450	stp	xzr, xzr, [x22, #0x40]
0000000000090454	mov	w10, #0x1
0000000000090458	stp	xzr, x10, [x22, #0x50]
000000000009045c	mov	x24, x22
0000000000090460	str	x8, [x24, #0x60]!
0000000000090464	stur	q0, [x22, #0x68]
0000000000090468	stur	q0, [x22, #0x78]
000000000009046c	str	w9, [x22, #0x88]
0000000000090470	stp	xzr, xzr, [x22, #0x90]
0000000000090474	stp	xzr, x10, [x22, #0xa0]
0000000000090478	bl	__ZNK20HELMToolbarPresenter30ReadPolymerTypeFromPreferencesEv
000000000009047c	str	w0, [x19, #0x38]
0000000000090480	bl	__ZN17LocatableServiceTI17PreferenceManagerE10GetServiceEv
0000000000090484	mov	x25, x0
0000000000090488	adrp	x1, 1414 ; 0x616000
000000000009048c	add	x1, x1, #0xcf0 ; literal pool for: "StateOfAlphaToggle"
0000000000090490	mov	x0, sp
0000000000090494	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000090498	adrp	x1, 1414 ; 0x616000
000000000009049c	add	x1, x1, #0xd03 ; literal pool for: "HELM Monomer Settings"
00000000000904a0	sub	x0, x29, #0x70
00000000000904a4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000000904a8	mov	x1, sp
00000000000904ac	sub	x3, x29, #0x70
00000000000904b0	mov	x0, x25
00000000000904b4	mov	w2, #0x1
00000000000904b8	bl	__ZN17PreferenceManager20ReadBooleanDefaultedERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEbS8_
00000000000904bc	strb	w0, [x19, #0x8b]
00000000000904c0	ldursb	w8, [x29, #-0x59]
00000000000904c4	tbz	w8, #0x1f, 0x904d0
00000000000904c8	ldur	x0, [x29, #-0x70]
00000000000904cc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000904d0	ldrsb	w8, [sp, #0x17]
00000000000904d4	tbz	w8, #0x1f, 0x904e0
00000000000904d8	ldr	x0, [sp]
00000000000904dc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000904e0	bl	__ZN17LocatableServiceTI17PreferenceManagerE10GetServiceEv
00000000000904e4	mov	x25, x0
00000000000904e8	adrp	x1, 1414 ; 0x616000
00000000000904ec	add	x1, x1, #0xd19 ; literal pool for: "StateOfBetaToggle"
00000000000904f0	mov	x0, sp
00000000000904f4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000000904f8	adrp	x1, 1414 ; 0x616000
00000000000904fc	add	x1, x1, #0xd03 ; literal pool for: "HELM Monomer Settings"
0000000000090500	sub	x0, x29, #0x70
0000000000090504	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000090508	mov	x1, sp
000000000009050c	sub	x3, x29, #0x70
0000000000090510	mov	x0, x25
0000000000090514	mov	w2, #0x0
0000000000090518	bl	__ZN17PreferenceManager20ReadBooleanDefaultedERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEbS8_
000000000009051c	strb	w0, [x19, #0x8a]
0000000000090520	ldursb	w8, [x29, #-0x59]
0000000000090524	tbz	w8, #0x1f, 0x90530
0000000000090528	ldur	x0, [x29, #-0x70]
000000000009052c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000090530	ldrsb	w8, [sp, #0x17]
0000000000090534	tbz	w8, #0x1f, 0x90540
0000000000090538	ldr	x0, [sp]
000000000009053c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000090540	bl	__ZN17LocatableServiceTI17PreferenceManagerE10GetServiceEv
0000000000090544	mov	x25, x0
0000000000090548	adrp	x1, 1414 ; 0x616000
000000000009054c	add	x1, x1, #0xd2b ; literal pool for: "StateOfLToggle"
0000000000090550	mov	x0, sp
0000000000090554	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000090558	adrp	x1, 1414 ; 0x616000
000000000009055c	add	x1, x1, #0xd03 ; literal pool for: "HELM Monomer Settings"
0000000000090560	sub	x0, x29, #0x70
0000000000090564	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000090568	mov	x1, sp
000000000009056c	sub	x3, x29, #0x70
0000000000090570	mov	x0, x25
0000000000090574	mov	w2, #0x1
0000000000090578	bl	__ZN17PreferenceManager20ReadBooleanDefaultedERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEbS8_
000000000009057c	strb	w0, [x19, #0x89]
0000000000090580	ldursb	w8, [x29, #-0x59]
0000000000090584	tbz	w8, #0x1f, 0x90590
0000000000090588	ldur	x0, [x29, #-0x70]
000000000009058c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000090590	ldrsb	w8, [sp, #0x17]
0000000000090594	tbz	w8, #0x1f, 0x905a0
0000000000090598	ldr	x0, [sp]
000000000009059c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000905a0	bl	__ZN17LocatableServiceTI17PreferenceManagerE10GetServiceEv
00000000000905a4	mov	x25, x0
00000000000905a8	adrp	x1, 1414 ; 0x616000
00000000000905ac	add	x1, x1, #0xd3a ; literal pool for: "StateOfDToggle"
00000000000905b0	mov	x0, sp
00000000000905b4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000000905b8	adrp	x1, 1414 ; 0x616000
00000000000905bc	add	x1, x1, #0xd03 ; literal pool for: "HELM Monomer Settings"
00000000000905c0	sub	x0, x29, #0x70
00000000000905c4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000000905c8	mov	x1, sp
00000000000905cc	sub	x3, x29, #0x70
00000000000905d0	mov	x0, x25
00000000000905d4	mov	w2, #0x0
00000000000905d8	bl	__ZN17PreferenceManager20ReadBooleanDefaultedERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEbS8_
00000000000905dc	strb	w0, [x19, #0x88]
00000000000905e0	ldursb	w8, [x29, #-0x59]
00000000000905e4	tbz	w8, #0x1f, 0x905f0
00000000000905e8	ldur	x0, [x29, #-0x70]
00000000000905ec	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000905f0	ldrsb	w8, [sp, #0x17]
00000000000905f4	tbz	w8, #0x1f, 0x90600
00000000000905f8	ldr	x0, [sp]
00000000000905fc	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000090600	bl	__ZN17LocatableServiceTI17PreferenceManagerE10GetServiceEv
0000000000090604	mov	x25, x0
0000000000090608	adrp	x1, 1414 ; 0x616000
000000000009060c	add	x1, x1, #0xd49 ; literal pool for: "RNAFilter"
0000000000090610	mov	x0, sp
0000000000090614	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000090618	adrp	x1, 1414 ; 0x616000
000000000009061c	add	x1, x1, #0xd03 ; literal pool for: "HELM Monomer Settings"
0000000000090620	sub	x0, x29, #0x70
0000000000090624	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000090628	mov	x1, sp
000000000009062c	sub	x3, x29, #0x70
0000000000090630	mov	x0, x25
0000000000090634	mov	w2, #0x1
0000000000090638	bl	__ZN17PreferenceManager20ReadIntegerDefaultedERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEiS8_
000000000009063c	mov	x25, x0
0000000000090640	ldursb	w8, [x29, #-0x59]
0000000000090644	tbz	w8, #0x1f, 0x90650
0000000000090648	ldur	x0, [x29, #-0x70]
000000000009064c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000090650	ldrsb	w8, [sp, #0x17]
0000000000090654	tbz	w8, #0x1f, 0x90660
0000000000090658	ldr	x0, [sp]
000000000009065c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000090660	mov	x0, x19
0000000000090664	mov	x1, x25
0000000000090668	bl	__ZN20HELMToolbarPresenter19SetStateOfRNAFilterENS_13RNAFilterTypeE
000000000009066c	adrp	x1, 1412 ; 0x614000
0000000000090670	add	x1, x1, #0xcff ; literal pool for: ""
0000000000090674	sub	x0, x29, #0x70
0000000000090678	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000009067c	bl	__ZN17LocatableServiceTI17cceMonomerManagerE10GetServiceEv
0000000000090680	sub	x8, x29, #0x88
0000000000090684	bl	0x574de0 ; symbol stub for: __ZNK17cceMonomerManager33GetSharedMonomerLibraryNamespacesEv
0000000000090688	ldp	x1, x8, [x29, #-0x88]
000000000009068c	cmp	x8, x1
0000000000090690	b.eq	0x9069c
0000000000090694	sub	x0, x29, #0x70
0000000000090698	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
000000000009069c	bl	__ZN17LocatableServiceTI17PreferenceManagerE10GetServiceEv
00000000000906a0	mov	x25, x0
00000000000906a4	adrp	x1, 1414 ; 0x616000
00000000000906a8	add	x1, x1, #0xd53 ; literal pool for: "MonomerLibrary"
00000000000906ac	mov	x0, sp
00000000000906b0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000000906b4	adrp	x1, 1414 ; 0x616000
00000000000906b8	add	x1, x1, #0xd03 ; literal pool for: "HELM Monomer Settings"
00000000000906bc	add	x0, sp, #0x68
00000000000906c0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000000906c4	add	x8, sp, #0x80
00000000000906c8	mov	x1, sp
00000000000906cc	sub	x2, x29, #0x70
00000000000906d0	add	x3, sp, #0x68
00000000000906d4	mov	x0, x25
00000000000906d8	bl	__ZN17PreferenceManager19ReadStringDefaultedERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_S8_
00000000000906dc	ldrsb	w8, [sp, #0x7f]
00000000000906e0	tbz	w8, #0x1f, 0x906ec
00000000000906e4	ldr	x0, [sp, #0x68]
00000000000906e8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000906ec	ldrsb	w8, [sp, #0x17]
00000000000906f0	tbz	w8, #0x1f, 0x906fc
00000000000906f4	ldr	x0, [sp]
00000000000906f8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000906fc	ldr	x8, [x19]
0000000000090700	ldr	x8, [x8, #0x30]
0000000000090704	add	x1, sp, #0x80
0000000000090708	mov	x0, x19
000000000009070c	blr	x8
0000000000090710	bl	__ZN17LocatableServiceTI17PreferenceManagerE10GetServiceEv
0000000000090714	mov	x25, x0
0000000000090718	adrp	x1, 1414 ; 0x616000
000000000009071c	add	x1, x1, #0xd62 ; literal pool for: "MonomerFilterText"
0000000000090720	add	x0, sp, #0x68
0000000000090724	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000090728	adrp	x1, 1412 ; 0x614000
000000000009072c	add	x1, x1, #0xcff ; literal pool for: ""
0000000000090730	add	x0, sp, #0x50
0000000000090734	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000090738	adrp	x1, 1414 ; 0x616000
000000000009073c	add	x1, x1, #0xd03 ; literal pool for: "HELM Monomer Settings"
0000000000090740	add	x0, sp, #0x38
0000000000090744	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000090748	mov	x8, sp
000000000009074c	add	x1, sp, #0x68
0000000000090750	add	x2, sp, #0x50
0000000000090754	add	x3, sp, #0x38
0000000000090758	mov	x0, x25
000000000009075c	bl	__ZN17PreferenceManager19ReadStringDefaultedERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_S8_
0000000000090760	ldrsb	w8, [x19, #0xa7]
0000000000090764	tbz	w8, #0x1f, 0x90770
0000000000090768	ldr	x0, [x26]
000000000009076c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000090770	ldr	q0, [sp]
0000000000090774	str	q0, [x26]
0000000000090778	ldr	x8, [sp, #0x10]
000000000009077c	str	x8, [x26, #0x10]
0000000000090780	strb	wzr, [sp, #0x17]
0000000000090784	strb	wzr, [sp]
0000000000090788	ldrsb	w8, [sp, #0x4f]
000000000009078c	tbz	w8, #0x1f, 0x90798
0000000000090790	ldr	x0, [sp, #0x38]
0000000000090794	bl	0x5759a4 ; symbol stub for: __ZdlPv
; ... (truncated 160 instructions)
```

### `HELMToolbarPresenter::FilterMonomerSetByQuery(cceMonomerANDQuery&)`

- **符号原名**：`__ZN20HELMToolbarPresenter23FilterMonomerSetByQueryER18cceMonomerANDQuery`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：166 行

```asm
0000000000091c00	sub	sp, sp, #0x110
0000000000091c04	stp	x24, x23, [sp, #0xd0]
0000000000091c08	stp	x22, x21, [sp, #0xe0]
0000000000091c0c	stp	x20, x19, [sp, #0xf0]
0000000000091c10	stp	x29, x30, [sp, #0x100]
0000000000091c14	add	x29, sp, #0x100
0000000000091c18	mov	x20, x0
0000000000091c1c	mov	x19, x8
0000000000091c20	add	x22, sp, #0x28
0000000000091c24	add	x8, sp, #0x28
0000000000091c28	bl	__ZN27MonomerLibraryBasePresenter23FilterMonomerSetByQueryER18cceMonomerANDQuery
0000000000091c2c	add	x21, x20, #0x40
0000000000091c30	mov	x0, x21
0000000000091c34	bl	__ZNSt3__16vectorIN5boost10shared_ptrI18cceMonomerTemplateEENS_9allocatorIS4_EEE13__vdeallocateEv
0000000000091c38	ldur	q0, [sp, #0x28]
0000000000091c3c	str	q0, [x20, #0x40]
0000000000091c40	ldr	x8, [sp, #0x38]
0000000000091c44	str	x8, [x20, #0x50]
0000000000091c48	stp	xzr, xzr, [sp, #0x28]
0000000000091c4c	str	xzr, [sp, #0x38]
0000000000091c50	str	x22, [sp, #0x10]
0000000000091c54	add	x0, sp, #0x10
0000000000091c58	bl	__ZNSt3__16vectorIN5boost10shared_ptrI18cceMonomerTemplateEENS_9allocatorIS4_EEE16__destroy_vectorclB8ue170006Ev
0000000000091c5c	ldr	w8, [x20, #0x38]
0000000000091c60	cmp	w8, #0x4
0000000000091c64	b.ne	0x91dfc
0000000000091c68	mov	x0, x20
0000000000091c6c	bl	__ZN20HELMToolbarPresenter23UpdateTopologyAndStereoEv
0000000000091c70	add	x0, sp, #0x28
0000000000091c74	bl	0x573da8 ; symbol stub for: __ZN18cceMonomerANDQueryC1Ev
0000000000091c78	ldr	d0, [x20, #0x58]
0000000000091c7c	str	d0, [sp, #0x38]
0000000000091c80	add	x22, sp, #0x10
0000000000091c84	add	x8, sp, #0x10
0000000000091c88	add	x1, sp, #0x28
0000000000091c8c	mov	x0, x21
0000000000091c90	mov	w2, #0x0
0000000000091c94	mov	w3, #0x0
0000000000091c98	bl	0x573d30 ; symbol stub for: __ZN17cceMonomerManager14FilterMonomersERKNSt3__16vectorIN5boost10shared_ptrI18cceMonomerTemplateEENS0_9allocatorIS5_EEEER18cceMonomerANDQuery13cceFilterModeb
0000000000091c9c	mov	x0, x21
0000000000091ca0	bl	__ZNSt3__16vectorIN5boost10shared_ptrI18cceMonomerTemplateEENS_9allocatorIS4_EEE13__vdeallocateEv
0000000000091ca4	ldr	q0, [sp, #0x10]
0000000000091ca8	str	q0, [x20, #0x40]
0000000000091cac	ldr	x8, [sp, #0x20]
0000000000091cb0	str	x8, [x20, #0x50]
0000000000091cb4	stp	xzr, xzr, [sp, #0x10]
0000000000091cb8	str	xzr, [sp, #0x20]
0000000000091cbc	str	x22, [sp]
0000000000091cc0	mov	x0, sp
0000000000091cc4	bl	__ZNSt3__16vectorIN5boost10shared_ptrI18cceMonomerTemplateEENS_9allocatorIS4_EEE16__destroy_vectorclB8ue170006Ev
0000000000091cc8	ldp	w22, w23, [x20, #0x58]
0000000000091ccc	mov	x0, x20
0000000000091cd0	bl	__ZNK27MonomerLibraryBasePresenter14CanAddMonomersEv
0000000000091cd4	tbnz	w0, #0x0, 0x91da8
0000000000091cd8	mov	x0, x20
0000000000091cdc	bl	__ZNK27MonomerLibraryBasePresenter15CanEditMonomersEv
0000000000091ce0	tbnz	w0, #0x0, 0x91da8
0000000000091ce4	tbnz	w23, #0x2, 0x91da8
0000000000091ce8	tbz	w22, #0x0, 0x91da8
0000000000091cec	adrp	x1, 1413 ; 0x616000
0000000000091cf0	add	x1, x1, #0xd8b ; literal pool for: "G"
0000000000091cf4	add	x0, sp, #0x10
0000000000091cf8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000091cfc	mov	x8, sp
0000000000091d00	add	x1, sp, #0x10
0000000000091d04	mov	x0, x20
0000000000091d08	mov	w2, #0x0
0000000000091d0c	bl	__ZNK20HELMToolbarPresenter18GetMonomerTemplateERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEj
0000000000091d10	ldrsb	w8, [sp, #0x27]
0000000000091d14	tbz	w8, #0x1f, 0x91d20
0000000000091d18	ldr	x0, [sp, #0x10]
0000000000091d1c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000091d20	ldr	x23, [sp]
0000000000091d24	cbz	x23, 0x91d9c
0000000000091d28	mov	w0, #0x1e8
0000000000091d2c	bl	0x5759bc ; symbol stub for: __Znwm
0000000000091d30	mov	x22, x0
0000000000091d34	mov	x1, x23
0000000000091d38	bl	0x573e80 ; symbol stub for: __ZN18cceMonomerTemplateC1ERKS_
0000000000091d3c	add	x0, sp, #0x10
0000000000091d40	mov	x1, x22
0000000000091d44	bl	__ZN5boost10shared_ptrI18cceMonomerTemplateEC2IS1_EEPT_
0000000000091d48	ldp	x8, x9, [x20, #0x48]
0000000000091d4c	cmp	x8, x9
0000000000091d50	b.eq	0x91d80
0000000000091d54	ldr	x9, [sp, #0x10]
0000000000091d58	str	x9, [x8]
0000000000091d5c	ldr	x9, [sp, #0x18]
0000000000091d60	str	x9, [x8, #0x8]
0000000000091d64	cbz	x9, 0x91d74
0000000000091d68	add	x9, x9, #0x8
0000000000091d6c	mov	w10, #0x1
0000000000091d70	ldadd	w10, w9, [x9]
0000000000091d74	add	x8, x8, #0x10
0000000000091d78	str	x8, [x20, #0x48]
0000000000091d7c	b	0x91d90
0000000000091d80	add	x22, sp, #0x10
0000000000091d84	add	x1, sp, #0x10
0000000000091d88	mov	x0, x21
0000000000091d8c	bl	__ZNSt3__16vectorIN5boost10shared_ptrI18cceMonomerTemplateEENS_9allocatorIS4_EEE21__push_back_slow_pathIRKS4_EEvOT_
0000000000091d90	add	x8, sp, #0x10
0000000000091d94	add	x0, x8, #0x8
0000000000091d98	bl	__ZN5boost6detail12shared_countD2Ev
0000000000091d9c	mov	x8, sp
0000000000091da0	add	x0, x8, #0x8
0000000000091da4	bl	__ZN5boost6detail12shared_countD2Ev
0000000000091da8	add	x21, sp, #0x28
0000000000091dac	add	x0, x21, #0xa0
0000000000091db0	bl	__ZN5boost6detail12shared_countD2Ev
0000000000091db4	add	x0, x21, #0x90
0000000000091db8	bl	__ZN5boost6detail12shared_countD2Ev
0000000000091dbc	add	x0, x21, #0x80
0000000000091dc0	bl	__ZN5boost6detail12shared_countD2Ev
0000000000091dc4	add	x0, x21, #0x68
0000000000091dc8	bl	__ZN5boost6detail12shared_countD2Ev
0000000000091dcc	add	x8, x21, #0x48
0000000000091dd0	str	x8, [sp, #0x10]
0000000000091dd4	add	x0, sp, #0x10
0000000000091dd8	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
0000000000091ddc	ldrsb	w8, [sp, #0x6f]
0000000000091de0	tbz	w8, #0x1f, 0x91dec
0000000000091de4	ldr	x0, [sp, #0x58]
0000000000091de8	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000091dec	ldrsb	w8, [sp, #0x57]
0000000000091df0	tbz	w8, #0x1f, 0x91dfc
0000000000091df4	ldr	x0, [sp, #0x40]
0000000000091df8	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000091dfc	stp	xzr, xzr, [x19]
0000000000091e00	str	xzr, [x19, #0x10]
0000000000091e04	ldp	x1, x2, [x20, #0x40]
0000000000091e08	sub	x8, x2, x1
0000000000091e0c	asr	x3, x8, #4
0000000000091e10	mov	x0, x19
0000000000091e14	bl	__ZNSt3__16vectorIN5boost10shared_ptrI18cceMonomerTemplateEENS_9allocatorIS4_EEE16__init_with_sizeB8ue170006IPS4_S9_EEvT_T0_m
0000000000091e18	ldp	x29, x30, [sp, #0x100]
0000000000091e1c	ldp	x20, x19, [sp, #0xf0]
0000000000091e20	ldp	x22, x21, [sp, #0xe0]
0000000000091e24	ldp	x24, x23, [sp, #0xd0]
0000000000091e28	add	sp, sp, #0x110
0000000000091e2c	ret
0000000000091e30	mov	x19, x0
0000000000091e34	add	x0, x22, #0x8
0000000000091e38	bl	__ZN5boost6detail12shared_countD2Ev
0000000000091e3c	b	0x91e70
0000000000091e40	mov	x19, x0
0000000000091e44	mov	x0, x22
0000000000091e48	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000091e4c	b	0x91e70
0000000000091e50	mov	x19, x0
0000000000091e54	ldrsb	w8, [sp, #0x27]
0000000000091e58	tbz	w8, #0x1f, 0x91e88
0000000000091e5c	ldr	x0, [sp, #0x10]
0000000000091e60	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000091e64	b	0x91e88
0000000000091e68	b	0x91e84
0000000000091e6c	mov	x19, x0
0000000000091e70	mov	x8, sp
0000000000091e74	add	x0, x8, #0x8
0000000000091e78	bl	__ZN5boost6detail12shared_countD2Ev
0000000000091e7c	b	0x91e88
0000000000091e80	b	0x91e84
0000000000091e84	mov	x19, x0
0000000000091e88	add	x0, sp, #0x28
0000000000091e8c	bl	__ZN18cceMonomerANDQueryD1Ev
0000000000091e90	mov	x0, x19
0000000000091e94	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `HELMToolbarPresenter::FilterMonomerSet(ccePolymerType, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, HELMToolbarPresenter::RNAFilterType)`

- **符号原名**：`__ZN20HELMToolbarPresenter16FilterMonomerSetE14ccePolymerTypeRKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEENS_13RNAFilterTypeE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：139 行

```asm
000000000009195c	sub	sp, sp, #0xf0
0000000000091960	stp	x22, x21, [sp, #0xc0]
0000000000091964	stp	x20, x19, [sp, #0xd0]
0000000000091968	stp	x29, x30, [sp, #0xe0]
000000000009196c	add	x29, sp, #0xe0
0000000000091970	mov	x21, x3
0000000000091974	mov	x22, x1
0000000000091978	mov	x19, x0
000000000009197c	mov	x20, x8
0000000000091980	str	w1, [x0, #0x38]
0000000000091984	add	x8, sp, #0x18
0000000000091988	mov	x1, x2
000000000009198c	bl	__ZNK27MonomerLibraryBasePresenter30GetLibraryNameByUserFacingNameERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000091990	add	x1, sp, #0x18
0000000000091994	mov	x0, x19
0000000000091998	bl	__ZN27MonomerLibraryBasePresenter12SetNamespaceERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000009199c	ldrsb	w8, [sp, #0x2f]
00000000000919a0	tbz	w8, #0x1f, 0x919ac
00000000000919a4	ldr	x0, [sp, #0x18]
00000000000919a8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000919ac	add	x0, sp, #0x18
00000000000919b0	bl	0x573da8 ; symbol stub for: __ZN18cceMonomerANDQueryC1Ev
00000000000919b4	str	w22, [sp, #0x20]
00000000000919b8	str	wzr, [sp, #0x18]
00000000000919bc	cmp	w22, #0x8
00000000000919c0	b.ne	0x91aa8
00000000000919c4	cbz	w21, 0x91a04
00000000000919c8	cmp	w21, #0x1
00000000000919cc	b.eq	0x91aa0
00000000000919d0	cmp	w21, #0x2
00000000000919d4	b.ne	0x91aa8
00000000000919d8	mov	w8, #0x2
00000000000919dc	str	w8, [sp, #0x24]
00000000000919e0	adrp	x1, 1413 ; 0x616000
00000000000919e4	add	x1, x1, #0xd82 ; literal pool for: "P"
00000000000919e8	mov	x0, sp
00000000000919ec	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000000919f0	add	x0, sp, #0x18
00000000000919f4	mov	x1, sp
00000000000919f8	mov	w2, #0x0
00000000000919fc	bl	0x573d9c ; symbol stub for: __ZN18cceMonomerANDQuery16SetNaturalAnalogERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEb
0000000000091a00	b	0x91a8c
0000000000091a04	mov	w8, #0x2
0000000000091a08	str	w8, [sp, #0x24]
0000000000091a0c	adrp	x1, 1412 ; 0x615000
0000000000091a10	add	x1, x1, #0xaac ; literal pool for: "R"
0000000000091a14	mov	x0, sp
0000000000091a18	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000091a1c	add	x0, sp, #0x18
0000000000091a20	mov	x1, sp
0000000000091a24	mov	w2, #0x0
0000000000091a28	bl	0x573d9c ; symbol stub for: __ZN18cceMonomerANDQuery16SetNaturalAnalogERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEb
0000000000091a2c	ldrsb	w8, [sp, #0x17]
0000000000091a30	tbz	w8, #0x1f, 0x91a3c
0000000000091a34	ldr	x0, [sp]
0000000000091a38	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000091a3c	adrp	x1, 1412 ; 0x615000
0000000000091a40	add	x1, x1, #0x903 ; literal pool for: "D"
0000000000091a44	mov	x0, sp
0000000000091a48	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000091a4c	add	x0, sp, #0x18
0000000000091a50	mov	x1, sp
0000000000091a54	mov	w2, #0x1
0000000000091a58	bl	0x573d9c ; symbol stub for: __ZN18cceMonomerANDQuery16SetNaturalAnalogERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEb
0000000000091a5c	ldrsb	w8, [sp, #0x17]
0000000000091a60	tbz	w8, #0x1f, 0x91a6c
0000000000091a64	ldr	x0, [sp]
0000000000091a68	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000091a6c	adrp	x1, 1413 ; 0x616000
0000000000091a70	add	x1, x1, #0xd88 ; literal pool for: "dR"
0000000000091a74	mov	x0, sp
0000000000091a78	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000091a7c	add	x0, sp, #0x18
0000000000091a80	mov	x1, sp
0000000000091a84	mov	w2, #0x1
0000000000091a88	bl	0x573d9c ; symbol stub for: __ZN18cceMonomerANDQuery16SetNaturalAnalogERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEb
0000000000091a8c	ldrsb	w8, [sp, #0x17]
0000000000091a90	tbz	w8, #0x1f, 0x91aa8
0000000000091a94	ldr	x0, [sp]
0000000000091a98	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000091a9c	b	0x91aa8
0000000000091aa0	mov	w8, #0x4
0000000000091aa4	str	w8, [sp, #0x24]
0000000000091aa8	ldr	x8, [x19]
0000000000091aac	ldr	x9, [x8, #0x48]
0000000000091ab0	add	x21, sp, #0x18
0000000000091ab4	add	x1, sp, #0x18
0000000000091ab8	mov	x8, x20
0000000000091abc	mov	x0, x19
0000000000091ac0	blr	x9
0000000000091ac4	add	x0, x21, #0xa0
0000000000091ac8	bl	__ZN5boost6detail12shared_countD2Ev
0000000000091acc	add	x0, x21, #0x90
0000000000091ad0	bl	__ZN5boost6detail12shared_countD2Ev
0000000000091ad4	add	x0, x21, #0x80
0000000000091ad8	bl	__ZN5boost6detail12shared_countD2Ev
0000000000091adc	add	x0, x21, #0x68
0000000000091ae0	bl	__ZN5boost6detail12shared_countD2Ev
0000000000091ae4	add	x8, x21, #0x48
0000000000091ae8	str	x8, [sp]
0000000000091aec	mov	x0, sp
0000000000091af0	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
0000000000091af4	ldrsb	w8, [sp, #0x5f]
0000000000091af8	tbz	w8, #0x1f, 0x91b04
0000000000091afc	ldr	x0, [sp, #0x48]
0000000000091b00	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000091b04	ldrsb	w8, [sp, #0x47]
0000000000091b08	tbz	w8, #0x1f, 0x91b14
0000000000091b0c	ldr	x0, [sp, #0x30]
0000000000091b10	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000091b14	ldp	x29, x30, [sp, #0xe0]
0000000000091b18	ldp	x20, x19, [sp, #0xd0]
0000000000091b1c	ldp	x22, x21, [sp, #0xc0]
0000000000091b20	add	sp, sp, #0xf0
0000000000091b24	ret
0000000000091b28	b	0x91b40
0000000000091b2c	b	0x91b5c
0000000000091b30	b	0x91b40
0000000000091b34	b	0x91b5c
0000000000091b38	b	0x91b40
0000000000091b3c	b	0x91b5c
0000000000091b40	mov	x19, x0
0000000000091b44	ldrsb	w8, [sp, #0x17]
0000000000091b48	tbz	w8, #0x1f, 0x91b60
0000000000091b4c	ldr	x0, [sp]
0000000000091b50	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000091b54	b	0x91b60
0000000000091b58	b	0x91b5c
0000000000091b5c	mov	x19, x0
0000000000091b60	add	x0, sp, #0x18
0000000000091b64	bl	__ZN18cceMonomerANDQueryD1Ev
0000000000091b68	b	0x91b80
0000000000091b6c	mov	x19, x0
0000000000091b70	ldrsb	w8, [sp, #0x2f]
0000000000091b74	tbz	w8, #0x1f, 0x91b80
0000000000091b78	ldr	x0, [sp, #0x18]
0000000000091b7c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000091b80	mov	x0, x19
0000000000091b84	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `HELMToolbarPresenter::GetMonomerTooltip(cceMonomerTemplate const&) const`

- **符号原名**：`__ZNK20HELMToolbarPresenter17GetMonomerTooltipERK18cceMonomerTemplate`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：130 行

```asm
0000000000091518	sub	sp, sp, #0xb0
000000000009151c	stp	x24, x23, [sp, #0x70]
0000000000091520	stp	x22, x21, [sp, #0x80]
0000000000091524	stp	x20, x19, [sp, #0x90]
0000000000091528	stp	x29, x30, [sp, #0xa0]
000000000009152c	add	x29, sp, #0xa0
0000000000091530	mov	x20, x1
0000000000091534	mov	x19, x8
0000000000091538	mov	x0, x1
000000000009153c	bl	0x574f00 ; symbol stub for: __ZNK18cceMonomerTemplate9GetSymbolEv
0000000000091540	mov	x22, x0
0000000000091544	ldrb	w8, [x0, #0x17]
0000000000091548	sxtb	w9, w8
000000000009154c	ldr	x10, [x0, #0x8]
0000000000091550	cmp	w9, #0x0
0000000000091554	csel	x21, x10, x8, lt
0000000000091558	add	x1, x21, #0x2
000000000009155c	add	x23, sp, #0x18
0000000000091560	add	x0, sp, #0x18
0000000000091564	mov	x2, sp
0000000000091568	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ENS_24__uninitialized_size_tagEmRKS4_
000000000009156c	ldrsb	w8, [sp, #0x2f]
0000000000091570	ldr	x9, [sp, #0x18]
0000000000091574	cmp	w8, #0x0
0000000000091578	csel	x23, x9, x23, lt
000000000009157c	cbz	x21, 0x9159c
0000000000091580	ldrsb	w8, [x22, #0x17]
0000000000091584	ldr	x9, [x22]
0000000000091588	cmp	w8, #0x0
000000000009158c	csel	x1, x9, x22, lt
0000000000091590	mov	x0, x23
0000000000091594	mov	x2, x21
0000000000091598	bl	0x575e9c ; symbol stub for: _memmove
000000000009159c	add	x8, x23, x21
00000000000915a0	mov	w9, #0x2820
00000000000915a4	strh	w9, [x8]
00000000000915a8	strb	wzr, [x8, #0x2]
00000000000915ac	mov	x0, x20
00000000000915b0	bl	0x574e04 ; symbol stub for: __ZNK18cceMonomerTemplate11GetFullNameEv
00000000000915b4	ldrb	w8, [x0, #0x17]
00000000000915b8	sxtb	w9, w8
00000000000915bc	ldp	x10, x11, [x0]
00000000000915c0	cmp	w9, #0x0
00000000000915c4	csel	x1, x10, x0, lt
00000000000915c8	csel	x2, x11, x8, lt
00000000000915cc	add	x0, sp, #0x18
00000000000915d0	bl	0x575494 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
00000000000915d4	ldr	q0, [x0]
00000000000915d8	ldr	x8, [x0, #0x10]
00000000000915dc	str	x8, [sp, #0x40]
00000000000915e0	str	q0, [sp, #0x30]
00000000000915e4	stp	xzr, xzr, [x0, #0x8]
00000000000915e8	str	xzr, [x0]
00000000000915ec	adrp	x1, 1413 ; 0x616000
00000000000915f0	add	x1, x1, #0xd84 ; literal pool for: ") v"
00000000000915f4	add	x0, sp, #0x30
00000000000915f8	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000000915fc	ldr	q0, [x0]
0000000000091600	ldr	x8, [x0, #0x10]
0000000000091604	str	x8, [sp, #0x60]
0000000000091608	str	q0, [sp, #0x50]
000000000009160c	stp	xzr, xzr, [x0, #0x8]
0000000000091610	str	xzr, [x0]
0000000000091614	mov	x0, x20
0000000000091618	bl	0x574df8 ; symbol stub for: __ZNK18cceMonomerTemplate10GetVersionEv
000000000009161c	ldr	w0, [x0]
0000000000091620	mov	x20, sp
0000000000091624	mov	x8, sp
0000000000091628	bl	0x5758fc ; symbol stub for: __ZNSt3__19to_stringEj
000000000009162c	ldrb	w8, [sp, #0x17]
0000000000091630	sxtb	w9, w8
0000000000091634	ldp	x10, x11, [sp]
0000000000091638	cmp	w9, #0x0
000000000009163c	csel	x1, x10, x20, lt
0000000000091640	csel	x2, x11, x8, lt
0000000000091644	add	x0, sp, #0x50
0000000000091648	bl	0x575494 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
000000000009164c	ldr	q0, [x0]
0000000000091650	str	q0, [x19]
0000000000091654	ldr	x8, [x0, #0x10]
0000000000091658	str	x8, [x19, #0x10]
000000000009165c	stp	xzr, xzr, [x0, #0x8]
0000000000091660	str	xzr, [x0]
0000000000091664	ldrsb	w8, [sp, #0x17]
0000000000091668	tbz	w8, #0x1f, 0x91674
000000000009166c	ldr	x0, [sp]
0000000000091670	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000091674	ldrsb	w8, [sp, #0x67]
0000000000091678	tbz	w8, #0x1f, 0x91684
000000000009167c	ldr	x0, [sp, #0x50]
0000000000091680	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000091684	ldrsb	w8, [sp, #0x47]
0000000000091688	tbz	w8, #0x1f, 0x91694
000000000009168c	ldr	x0, [sp, #0x30]
0000000000091690	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000091694	ldrsb	w8, [sp, #0x2f]
0000000000091698	tbz	w8, #0x1f, 0x916a4
000000000009169c	ldr	x0, [sp, #0x18]
00000000000916a0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000916a4	ldp	x29, x30, [sp, #0xa0]
00000000000916a8	ldp	x20, x19, [sp, #0x90]
00000000000916ac	ldp	x22, x21, [sp, #0x80]
00000000000916b0	ldp	x24, x23, [sp, #0x70]
00000000000916b4	add	sp, sp, #0xb0
00000000000916b8	ret
00000000000916bc	mov	x19, x0
00000000000916c0	ldrsb	w8, [sp, #0x17]
00000000000916c4	tbz	w8, #0x1f, 0x916e0
00000000000916c8	ldr	x0, [sp]
00000000000916cc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000916d0	b	0x916e0
00000000000916d4	mov	x19, x0
00000000000916d8	b	0x916f0
00000000000916dc	mov	x19, x0
00000000000916e0	ldrsb	w8, [sp, #0x67]
00000000000916e4	tbz	w8, #0x1f, 0x916f0
00000000000916e8	ldr	x0, [sp, #0x50]
00000000000916ec	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000916f0	ldrsb	w8, [sp, #0x47]
00000000000916f4	tbz	w8, #0x1f, 0x91708
00000000000916f8	ldr	x0, [sp, #0x30]
00000000000916fc	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000091700	b	0x91708
0000000000091704	mov	x19, x0
0000000000091708	ldrsb	w8, [sp, #0x2f]
000000000009170c	tbz	w8, #0x1f, 0x91718
0000000000091710	ldr	x0, [sp, #0x18]
0000000000091714	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000091718	mov	x0, x19
000000000009171c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `HELMToolbarPresenter::SetDocument(DocumentMac*)`

- **符号原名**：`__ZN20HELMToolbarPresenter11SetDocumentEP11DocumentMac`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：113 行

```asm
0000000000091e98	sub	sp, sp, #0x60
0000000000091e9c	stp	x20, x19, [sp, #0x40]
0000000000091ea0	stp	x29, x30, [sp, #0x50]
0000000000091ea4	add	x29, sp, #0x50
0000000000091ea8	adrp	x8, 1513 ; 0x67a000
0000000000091eac	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
0000000000091eb0	ldr	x8, [x8]
0000000000091eb4	stur	x8, [x29, #-0x18]
0000000000091eb8	ldr	x8, [x0, #0x8]
0000000000091ebc	cmp	x8, x1
0000000000091ec0	b.eq	0x91fdc
0000000000091ec4	mov	x20, x1
0000000000091ec8	mov	x19, x0
0000000000091ecc	bl	__ZN9Presenter11SetDocumentEP11DocumentMac
0000000000091ed0	ldr	w8, [x19, #0x38]
0000000000091ed4	sub	w8, w8, #0x1
0000000000091ed8	cmp	w8, #0x2
0000000000091edc	b.lo	0x91ee8
0000000000091ee0	mov	x0, x19
0000000000091ee4	bl	__ZNK20HELMToolbarPresenter37NotifyDocumentSpecificMonomersChangedEv
0000000000091ee8	cbz	x20, 0x91f44
0000000000091eec	ldr	x20, [x20, #0x260]
0000000000091ef0	adrp	x8, 1519 ; 0x680000
0000000000091ef4	add	x8, x8, #0xc0
0000000000091ef8	stp	x8, x19, [sp, #0x18]
0000000000091efc	add	x8, sp, #0x18
0000000000091f00	str	x8, [sp, #0x30]
0000000000091f04	add	x8, sp, #0x8
0000000000091f08	add	x1, sp, #0x18
0000000000091f0c	mov	x0, x20
0000000000091f10	bl	__ZN15SequenceHandler40SubscribeToActiveAtomsChangedBroadcasterERKNSt3__18functionIFvvEEE
0000000000091f14	add	x0, x19, #0xa8
0000000000091f18	add	x1, sp, #0x8
0000000000091f1c	bl	0x5737fc ; symbol stub for: __ZN12SubscriptionaSERKS_
0000000000091f20	add	x0, sp, #0x8
0000000000091f24	bl	0x5737f0 ; symbol stub for: __ZN12SubscriptionD1Ev
0000000000091f28	ldr	x0, [sp, #0x30]
0000000000091f2c	add	x8, sp, #0x18
0000000000091f30	cmp	x0, x8
0000000000091f34	b.eq	0x91f58
0000000000091f38	cbz	x0, 0x91f6c
0000000000091f3c	mov	w8, #0x5
0000000000091f40	b	0x91f60
0000000000091f44	add	x0, x19, #0xa8
0000000000091f48	bl	0x5737d8 ; symbol stub for: __ZN12Subscription11UnsubscribeEv
0000000000091f4c	add	x0, x19, #0xb8
0000000000091f50	bl	0x5737d8 ; symbol stub for: __ZN12Subscription11UnsubscribeEv
0000000000091f54	b	0x91fd4
0000000000091f58	mov	w8, #0x4
0000000000091f5c	add	x0, sp, #0x18
0000000000091f60	ldr	x9, [x0]
0000000000091f64	ldr	x8, [x9, x8, lsl #3]
0000000000091f68	blr	x8
0000000000091f6c	adrp	x8, 1519 ; 0x680000
0000000000091f70	add	x8, x8, #0x140
0000000000091f74	stp	x8, x19, [sp, #0x18]
0000000000091f78	add	x8, sp, #0x18
0000000000091f7c	str	x8, [sp, #0x30]
0000000000091f80	add	x8, sp, #0x8
0000000000091f84	add	x1, sp, #0x18
0000000000091f88	mov	x0, x20
0000000000091f8c	bl	__ZN15SequenceHandler47SubscribeToBiopolymerEditModeChangedBroadcasterERKNSt3__18functionIFvvEEE
0000000000091f90	add	x0, x19, #0xb8
0000000000091f94	add	x1, sp, #0x8
0000000000091f98	bl	0x5737fc ; symbol stub for: __ZN12SubscriptionaSERKS_
0000000000091f9c	add	x0, sp, #0x8
0000000000091fa0	bl	0x5737f0 ; symbol stub for: __ZN12SubscriptionD1Ev
0000000000091fa4	ldr	x0, [sp, #0x30]
0000000000091fa8	add	x8, sp, #0x18
0000000000091fac	cmp	x0, x8
0000000000091fb0	b.eq	0x91fc0
0000000000091fb4	cbz	x0, 0x91fd4
0000000000091fb8	mov	w8, #0x5
0000000000091fbc	b	0x91fc8
0000000000091fc0	mov	w8, #0x4
0000000000091fc4	add	x0, sp, #0x18
0000000000091fc8	ldr	x9, [x0]
0000000000091fcc	ldr	x8, [x9, x8, lsl #3]
0000000000091fd0	blr	x8
0000000000091fd4	add	x0, x19, #0x128
0000000000091fd8	bl	__ZNK11BroadcasterIJEE9BroadcastEv
0000000000091fdc	ldur	x8, [x29, #-0x18]
0000000000091fe0	adrp	x9, 1513 ; 0x67a000
0000000000091fe4	ldr	x9, [x9, #0xd70] ; literal pool symbol address: ___stack_chk_guard
0000000000091fe8	ldr	x9, [x9]
0000000000091fec	cmp	x9, x8
0000000000091ff0	b.ne	0x92004
0000000000091ff4	ldp	x29, x30, [sp, #0x50]
0000000000091ff8	ldp	x20, x19, [sp, #0x40]
0000000000091ffc	add	sp, sp, #0x60
0000000000092000	ret
0000000000092004	bl	0x575ac4 ; symbol stub for: ___stack_chk_fail
0000000000092008	b	0x92010
000000000009200c	b	0x92020
0000000000092010	mov	x19, x0
0000000000092014	add	x0, sp, #0x8
0000000000092018	bl	0x5737f0 ; symbol stub for: __ZN12SubscriptionD1Ev
000000000009201c	b	0x92024
0000000000092020	mov	x19, x0
0000000000092024	ldr	x0, [sp, #0x30]
0000000000092028	add	x8, sp, #0x18
000000000009202c	cmp	x0, x8
0000000000092030	b.ne	0x92040
0000000000092034	mov	w8, #0x4
0000000000092038	add	x0, sp, #0x18
000000000009203c	b	0x92048
0000000000092040	cbz	x0, 0x92054
0000000000092044	mov	w8, #0x5
0000000000092048	ldr	x9, [x0]
000000000009204c	ldr	x8, [x9, x8, lsl #3]
0000000000092050	blr	x8
0000000000092054	mov	x0, x19
0000000000092058	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `HELMToolbarPresenter::GetActualSymbolForRNASymbolInSystemLibrary(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, cceMonomerType) const`

- **符号原名**：`__ZNK20HELMToolbarPresenter42GetActualSymbolForRNASymbolInSystemLibraryERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE14cceMonomerType`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：103 行

```asm
000000000009122c	sub	sp, sp, #0xc0
0000000000091230	stp	x24, x23, [sp, #0x80]
0000000000091234	stp	x22, x21, [sp, #0x90]
0000000000091238	stp	x20, x19, [sp, #0xa0]
000000000009123c	stp	x29, x30, [sp, #0xb0]
0000000000091240	add	x29, sp, #0xb0
0000000000091244	mov	x21, x2
0000000000091248	mov	x20, x1
000000000009124c	mov	x19, x8
0000000000091250	add	x0, sp, #0x28
0000000000091254	bl	0x573fac ; symbol stub for: __ZN20cceMonomerIdentifierC1Ev
0000000000091258	add	x0, sp, #0x28
000000000009125c	mov	x1, x20
0000000000091260	bl	0x573fa0 ; symbol stub for: __ZN20cceMonomerIdentifier9SetSymbolERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000091264	add	x0, sp, #0x28
0000000000091268	mov	w1, #0x8
000000000009126c	bl	0x573f94 ; symbol stub for: __ZN20cceMonomerIdentifier14SetPolymerTypeE14ccePolymerType
0000000000091270	add	x0, sp, #0x28
0000000000091274	mov	x1, x21
0000000000091278	bl	0x573f88 ; symbol stub for: __ZN20cceMonomerIdentifier14SetMonomerTypeE14cceMonomerType
000000000009127c	bl	__ZN17LocatableServiceTI17cceMonomerManagerE10GetServiceEv
0000000000091280	add	x8, sp, #0x10
0000000000091284	bl	0x574d98 ; symbol stub for: __ZNK17cceMonomerManager18GetSystemLibrariesEv
0000000000091288	ldp	x22, x23, [sp, #0x10]
000000000009128c	cmp	x22, x23
0000000000091290	b.eq	0x912cc
0000000000091294	mov	x8, sp
0000000000091298	add	x21, x8, #0x8
000000000009129c	ldr	x0, [x22]
00000000000912a0	mov	x8, sp
00000000000912a4	add	x1, sp, #0x28
00000000000912a8	mov	w2, #0x0
00000000000912ac	bl	0x574d08 ; symbol stub for: __ZNK17cceMonomerLibrary10GetMonomerERK20cceMonomerIdentifierNS_15DeprecationModeE
00000000000912b0	ldr	x0, [sp]
00000000000912b4	cbnz	x0, 0x912e8
00000000000912b8	mov	x0, x21
00000000000912bc	bl	__ZN5boost6detail12shared_countD2Ev
00000000000912c0	add	x22, x22, #0x10
00000000000912c4	cmp	x22, x23
00000000000912c8	b.ne	0x9129c
00000000000912cc	ldrsb	w8, [x20, #0x17]
00000000000912d0	tbnz	w8, #0x1f, 0x91308
00000000000912d4	ldr	q0, [x20]
00000000000912d8	str	q0, [x19]
00000000000912dc	ldr	x8, [x20, #0x10]
00000000000912e0	str	x8, [x19, #0x10]
00000000000912e4	b	0x9132c
00000000000912e8	bl	0x574f00 ; symbol stub for: __ZNK18cceMonomerTemplate9GetSymbolEv
00000000000912ec	ldrsb	w8, [x0, #0x17]
00000000000912f0	tbnz	w8, #0x1f, 0x91318
00000000000912f4	ldr	q0, [x0]
00000000000912f8	ldr	x8, [x0, #0x10]
00000000000912fc	str	x8, [x19, #0x10]
0000000000091300	str	q0, [x19]
0000000000091304	b	0x91324
0000000000091308	ldp	x1, x2, [x20]
000000000009130c	mov	x0, x19
0000000000091310	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
0000000000091314	b	0x9132c
0000000000091318	ldp	x1, x2, [x0]
000000000009131c	mov	x0, x19
0000000000091320	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
0000000000091324	mov	x0, x21
0000000000091328	bl	__ZN5boost6detail12shared_countD2Ev
000000000009132c	add	x8, sp, #0x10
0000000000091330	str	x8, [sp]
0000000000091334	mov	x0, sp
0000000000091338	bl	__ZNSt3__16vectorIN5boost10shared_ptrI17cceMonomerLibraryEENS_9allocatorIS4_EEE16__destroy_vectorclB8ue170006Ev
000000000009133c	ldrsb	w8, [sp, #0x7f]
0000000000091340	tbz	w8, #0x1f, 0x9134c
0000000000091344	ldr	x0, [sp, #0x68]
0000000000091348	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000009134c	ldrsb	w8, [sp, #0x57]
0000000000091350	tbz	w8, #0x1f, 0x9135c
0000000000091354	ldr	x0, [sp, #0x40]
0000000000091358	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000009135c	ldrsb	w8, [sp, #0x3f]
0000000000091360	tbz	w8, #0x1f, 0x9136c
0000000000091364	ldr	x0, [sp, #0x28]
0000000000091368	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000009136c	ldp	x29, x30, [sp, #0xb0]
0000000000091370	ldp	x20, x19, [sp, #0xa0]
0000000000091374	ldp	x22, x21, [sp, #0x90]
0000000000091378	ldp	x24, x23, [sp, #0x80]
000000000009137c	add	sp, sp, #0xc0
0000000000091380	ret
0000000000091384	b	0x913a4
0000000000091388	mov	x19, x0
000000000009138c	mov	x0, x21
0000000000091390	bl	__ZN5boost6detail12shared_countD2Ev
0000000000091394	b	0x913a8
0000000000091398	b	0x9139c
000000000009139c	mov	x19, x0
00000000000913a0	b	0x913b8
00000000000913a4	mov	x19, x0
00000000000913a8	add	x8, sp, #0x10
00000000000913ac	str	x8, [sp]
00000000000913b0	mov	x0, sp
00000000000913b4	bl	__ZNSt3__16vectorIN5boost10shared_ptrI17cceMonomerLibraryEENS_9allocatorIS4_EEE16__destroy_vectorclB8ue170006Ev
00000000000913b8	add	x0, sp, #0x28
00000000000913bc	bl	__ZN20cceMonomerIdentifierD1Ev
00000000000913c0	mov	x0, x19
00000000000913c4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `HELMToolbarPresenter::HandleLibrariesChanged(cceMonomerLibrary::ChangeType, boost::shared_ptr<cceMonomerLibrary>)`

- **符号原名**：`__ZN20HELMToolbarPresenter22HandleLibrariesChangedEN17cceMonomerLibrary10ChangeTypeEN5boost10shared_ptrIS0_EE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：89 行

```asm
0000000000090ba0	sub	sp, sp, #0x40
0000000000090ba4	stp	x20, x19, [sp, #0x20]
0000000000090ba8	stp	x29, x30, [sp, #0x30]
0000000000090bac	add	x29, sp, #0x30
0000000000090bb0	cmp	w1, #0x4
0000000000090bb4	b.hi	0x90cd8
0000000000090bb8	mov	x20, x2
0000000000090bbc	mov	x19, x0
0000000000090bc0	mov	w8, w1
0000000000090bc4	adrp	x9, 1273 ; 0x589000
0000000000090bc8	add	x9, x9, #0xe78
0000000000090bcc	adr	x10, #16
0000000000090bd0	ldrb	w11, [x9, x8]
0000000000090bd4	add	x10, x10, x11, lsl #2
0000000000090bd8	br	x10
0000000000090bdc	add	x0, x19, #0xd8
0000000000090be0	b	0x90c30
0000000000090be4	ldr	x0, [x20]
0000000000090be8	bl	0x574d38 ; symbol stub for: __ZNK17cceMonomerLibrary15IsMemoryLibraryEv
0000000000090bec	cbz	w0, 0x90c0c
0000000000090bf0	mov	x0, x19
0000000000090bf4	bl	__ZNK27MonomerLibraryBasePresenter39IsCurrentMonomerLibraryDocumentSpecificEv
0000000000090bf8	cbz	w0, 0x90cd8
0000000000090bfc	ldr	w8, [x19, #0x38]
0000000000090c00	sub	w8, w8, #0x1
0000000000090c04	cmp	w8, #0x2
0000000000090c08	b.lo	0x90cd8
0000000000090c0c	ldr	x0, [x20]
0000000000090c10	bl	0x574d20 ; symbol stub for: __ZNK17cceMonomerLibrary12GetNamespaceEv
0000000000090c14	mov	x1, x0
0000000000090c18	mov	x20, x19
0000000000090c1c	ldr	x8, [x20], #0xd8
0000000000090c20	ldr	x8, [x8, #0x30]
0000000000090c24	mov	x0, x19
0000000000090c28	blr	x8
0000000000090c2c	mov	x0, x20
0000000000090c30	ldp	x29, x30, [sp, #0x30]
0000000000090c34	ldp	x20, x19, [sp, #0x20]
0000000000090c38	add	sp, sp, #0x40
0000000000090c3c	b	__ZNK11BroadcasterIJEE9BroadcastEv
0000000000090c40	ldr	x0, [x20]
0000000000090c44	bl	0x574d38 ; symbol stub for: __ZNK17cceMonomerLibrary15IsMemoryLibraryEv
0000000000090c48	tbnz	w0, #0x0, 0x90ca0
0000000000090c4c	ldr	x8, [x20]
0000000000090c50	ldr	x9, [x19, #0x60]
0000000000090c54	cmp	x8, x9
0000000000090c58	b.ne	0x90ca0
0000000000090c5c	bl	__ZN17LocatableServiceTI17cceMonomerManagerE10GetServiceEv
0000000000090c60	mov	x20, sp
0000000000090c64	mov	x8, sp
0000000000090c68	bl	0x574dbc ; symbol stub for: __ZNK17cceMonomerManager25GetSharedMonomerLibrariesEv
0000000000090c6c	ldp	x8, x9, [sp]
0000000000090c70	cmp	x9, x8
0000000000090c74	b.eq	0x90c94
0000000000090c78	ldr	x0, [x8]
0000000000090c7c	bl	0x574d20 ; symbol stub for: __ZNK17cceMonomerLibrary12GetNamespaceEv
0000000000090c80	mov	x1, x0
0000000000090c84	ldr	x8, [x19]
0000000000090c88	ldr	x8, [x8, #0x30]
0000000000090c8c	mov	x0, x19
0000000000090c90	blr	x8
0000000000090c94	str	x20, [sp, #0x18]
0000000000090c98	add	x0, sp, #0x18
0000000000090c9c	bl	__ZNSt3__16vectorIN5boost10shared_ptrI17cceMonomerLibraryEENS_9allocatorIS4_EEE16__destroy_vectorclB8ue170006Ev
0000000000090ca0	bl	__Z33FrontDocumentForInformationPanelsv
0000000000090ca4	mov	x1, x0
0000000000090ca8	mov	x20, x19
0000000000090cac	ldr	x8, [x20], #0xd8
0000000000090cb0	ldr	x8, [x8, #0x10]
0000000000090cb4	mov	x0, x19
0000000000090cb8	blr	x8
0000000000090cbc	mov	x0, x20
0000000000090cc0	bl	__ZNK11BroadcasterIJEE9BroadcastEv
0000000000090cc4	b	0x90cd8
0000000000090cc8	ldr	x8, [x20]
0000000000090ccc	ldr	x9, [x19, #0x60]
0000000000090cd0	cmp	x8, x9
0000000000090cd4	b.eq	0x90bdc
0000000000090cd8	ldp	x29, x30, [sp, #0x30]
0000000000090cdc	ldp	x20, x19, [sp, #0x20]
0000000000090ce0	add	sp, sp, #0x40
0000000000090ce4	ret
0000000000090ce8	mov	x19, x0
0000000000090cec	mov	x8, sp
0000000000090cf0	str	x8, [sp, #0x18]
0000000000090cf4	add	x0, sp, #0x18
0000000000090cf8	bl	__ZNSt3__16vectorIN5boost10shared_ptrI17cceMonomerLibraryEENS_9allocatorIS4_EEE16__destroy_vectorclB8ue170006Ev
0000000000090cfc	mov	x0, x19
0000000000090d00	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `HELMToolbarPresenter::SetMonomerFilterText(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>)`

- **符号原名**：`__ZN20HELMToolbarPresenter20SetMonomerFilterTextENSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：82 行

```asm
00000000000926b0	sub	sp, sp, #0x60
00000000000926b4	stp	x22, x21, [sp, #0x30]
00000000000926b8	stp	x20, x19, [sp, #0x40]
00000000000926bc	stp	x29, x30, [sp, #0x50]
00000000000926c0	add	x29, sp, #0x50
00000000000926c4	mov	x19, x1
00000000000926c8	add	x20, x0, #0x90
00000000000926cc	ldrb	w8, [x1, #0x17]
00000000000926d0	sxtb	w9, w8
00000000000926d4	ldr	x10, [x1, #0x8]
00000000000926d8	cmp	w9, #0x0
00000000000926dc	csel	x2, x10, x8, lt
00000000000926e0	ldrb	w10, [x0, #0xa7]
00000000000926e4	sxtb	w9, w10
00000000000926e8	ldr	x11, [x0, #0x98]
00000000000926ec	cmp	w9, #0x0
00000000000926f0	csel	x10, x11, x10, lt
00000000000926f4	cmp	x2, x10
00000000000926f8	b.ne	0x92748
00000000000926fc	ldr	x10, [x20]
0000000000092700	cmp	w9, #0x0
0000000000092704	csel	x1, x10, x20, lt
0000000000092708	tbnz	w8, #0x7, 0x9273c
000000000009270c	cbz	x2, 0x927b0
0000000000092710	sub	x8, x8, #0x1
0000000000092714	mov	x9, x19
0000000000092718	ldrb	w10, [x9], #0x1
000000000009271c	ldrb	w11, [x1], #0x1
0000000000092720	cmp	w10, w11
0000000000092724	ccmp	x8, #0x0, #0x4, eq
0000000000092728	sub	x8, x8, #0x1
000000000009272c	b.ne	0x92718
0000000000092730	cmp	w10, w11
0000000000092734	b.ne	0x92748
0000000000092738	b	0x927b0
000000000009273c	ldr	x0, [x19]
0000000000092740	bl	0x575e84 ; symbol stub for: _memcmp
0000000000092744	cbz	w0, 0x927b0
0000000000092748	bl	__ZN17LocatableServiceTI17PreferenceManagerE10GetServiceEv
000000000009274c	mov	x21, x0
0000000000092750	adrp	x1, 1412 ; 0x616000
0000000000092754	add	x1, x1, #0xd62 ; literal pool for: "MonomerFilterText"
0000000000092758	add	x0, sp, #0x18
000000000009275c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000092760	adrp	x1, 1412 ; 0x616000
0000000000092764	add	x1, x1, #0xd03 ; literal pool for: "HELM Monomer Settings"
0000000000092768	mov	x0, sp
000000000009276c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000092770	add	x1, sp, #0x18
0000000000092774	mov	x3, sp
0000000000092778	mov	x0, x21
000000000009277c	mov	x2, x19
0000000000092780	bl	__ZN17PreferenceManager11WriteStringERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_S8_
0000000000092784	ldrsb	w8, [sp, #0x17]
0000000000092788	tbz	w8, #0x1f, 0x92794
000000000009278c	ldr	x0, [sp]
0000000000092790	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000092794	ldrsb	w8, [sp, #0x2f]
0000000000092798	tbz	w8, #0x1f, 0x927a4
000000000009279c	ldr	x0, [sp, #0x18]
00000000000927a0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000927a4	mov	x0, x20
00000000000927a8	mov	x1, x19
00000000000927ac	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000000927b0	ldp	x29, x30, [sp, #0x50]
00000000000927b4	ldp	x20, x19, [sp, #0x40]
00000000000927b8	ldp	x22, x21, [sp, #0x30]
00000000000927bc	add	sp, sp, #0x60
00000000000927c0	ret
00000000000927c4	mov	x19, x0
00000000000927c8	ldrsb	w8, [sp, #0x17]
00000000000927cc	tbz	w8, #0x1f, 0x927e0
00000000000927d0	ldr	x0, [sp]
00000000000927d4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000927d8	b	0x927e0
00000000000927dc	mov	x19, x0
00000000000927e0	ldrsb	w8, [sp, #0x2f]
00000000000927e4	tbz	w8, #0x1f, 0x927f0
00000000000927e8	ldr	x0, [sp, #0x18]
00000000000927ec	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000927f0	mov	x0, x19
00000000000927f4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `HELMToolbarPresenter::CompareMonomersBySymbol(boost::shared_ptr<cceMonomerTemplate>, boost::shared_ptr<cceMonomerTemplate>)`

- **符号原名**：`__ZN20HELMToolbarPresenter23CompareMonomersBySymbolEN5boost10shared_ptrI18cceMonomerTemplateEES3_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：81 行

```asm
0000000000090ea0	stp	x24, x23, [sp, #-0x40]!
0000000000090ea4	stp	x22, x21, [sp, #0x10]
0000000000090ea8	stp	x20, x19, [sp, #0x20]
0000000000090eac	stp	x29, x30, [sp, #0x30]
0000000000090eb0	add	x29, sp, #0x30
0000000000090eb4	mov	x19, x1
0000000000090eb8	mov	x20, x0
0000000000090ebc	ldr	x0, [x0]
0000000000090ec0	bl	0x574f00 ; symbol stub for: __ZNK18cceMonomerTemplate9GetSymbolEv
0000000000090ec4	ldrsb	w8, [x0, #0x17]
0000000000090ec8	ldr	x9, [x0]
0000000000090ecc	cmp	w8, #0x0
0000000000090ed0	csel	x21, x9, x0, lt
0000000000090ed4	ldr	x0, [x20]
0000000000090ed8	bl	0x574e70 ; symbol stub for: __ZNK18cceMonomerTemplate16GetNaturalAnalogEv
0000000000090edc	ldrsb	w8, [x0, #0x17]
0000000000090ee0	ldr	x9, [x0]
0000000000090ee4	cmp	w8, #0x0
0000000000090ee8	csel	x1, x9, x0, lt
0000000000090eec	mov	x0, x21
0000000000090ef0	bl	0x5762a4 ; symbol stub for: _strcmp
0000000000090ef4	mov	x23, x0
0000000000090ef8	ldr	x0, [x19]
0000000000090efc	bl	0x574f00 ; symbol stub for: __ZNK18cceMonomerTemplate9GetSymbolEv
0000000000090f00	ldrsb	w8, [x0, #0x17]
0000000000090f04	ldr	x9, [x0]
0000000000090f08	cmp	w8, #0x0
0000000000090f0c	csel	x21, x9, x0, lt
0000000000090f10	ldr	x0, [x19]
0000000000090f14	bl	0x574e70 ; symbol stub for: __ZNK18cceMonomerTemplate16GetNaturalAnalogEv
0000000000090f18	ldrsb	w8, [x0, #0x17]
0000000000090f1c	ldr	x9, [x0]
0000000000090f20	cmp	w8, #0x0
0000000000090f24	csel	x1, x9, x0, lt
0000000000090f28	mov	x0, x21
0000000000090f2c	bl	0x5762a4 ; symbol stub for: _strcmp
0000000000090f30	mov	x21, x0
0000000000090f34	ldr	x0, [x20]
0000000000090f38	bl	0x574e58 ; symbol stub for: __ZNK18cceMonomerTemplate14GetMonomerTypeEv
0000000000090f3c	mov	x22, x0
0000000000090f40	ldr	x0, [x19]
0000000000090f44	bl	0x574e58 ; symbol stub for: __ZNK18cceMonomerTemplate14GetMonomerTypeEv
0000000000090f48	mov	x8, x0
0000000000090f4c	cmp	w23, #0x0
0000000000090f50	cset	w0, eq
0000000000090f54	orr	w9, w23, w21
0000000000090f58	cbnz	w9, 0x90f90
0000000000090f5c	cmp	w22, w8
0000000000090f60	b.ne	0x90fc0
0000000000090f64	ldr	x0, [x20]
0000000000090f68	ldr	w8, [x0, #0xf8]
0000000000090f6c	ldr	x9, [x19]
0000000000090f70	ldr	w9, [x9, #0xf8]
0000000000090f74	cmp	w8, w9
0000000000090f78	b.ne	0x90fcc
0000000000090f7c	bl	0x574e04 ; symbol stub for: __ZNK18cceMonomerTemplate11GetFullNameEv
0000000000090f80	mov	x20, x0
0000000000090f84	ldr	x0, [x19]
0000000000090f88	bl	0x574e04 ; symbol stub for: __ZNK18cceMonomerTemplate11GetFullNameEv
0000000000090f8c	b	0x90fac
0000000000090f90	ccmp	w21, #0x0, #0x4, ne
0000000000090f94	b.eq	0x90fd0
0000000000090f98	ldr	x0, [x20]
0000000000090f9c	bl	0x574f00 ; symbol stub for: __ZNK18cceMonomerTemplate9GetSymbolEv
0000000000090fa0	mov	x20, x0
0000000000090fa4	ldr	x0, [x19]
0000000000090fa8	bl	0x574f00 ; symbol stub for: __ZNK18cceMonomerTemplate9GetSymbolEv
0000000000090fac	mov	x1, x0
0000000000090fb0	mov	x0, x20
0000000000090fb4	bl	0x5742f4 ; symbol stub for: __ZN2cs17str_compareNoCaseERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_
0000000000090fb8	lsr	w0, w0, #31
0000000000090fbc	b	0x90fd0
0000000000090fc0	cmp	w22, #0x2
0000000000090fc4	cset	w0, eq
0000000000090fc8	b	0x90fd0
0000000000090fcc	cset	w0, lo
0000000000090fd0	ldp	x29, x30, [sp, #0x30]
0000000000090fd4	ldp	x20, x19, [sp, #0x20]
0000000000090fd8	ldp	x22, x21, [sp, #0x10]
0000000000090fdc	ldp	x24, x23, [sp], #0x40
0000000000090fe0	ret
```

### `HELMToolbarPresenter::SetReplaceMode(bool)`

- **符号原名**：`__ZN20HELMToolbarPresenter14SetReplaceModeEb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：62 行

```asm
000000000009239c	sub	sp, sp, #0x60
00000000000923a0	stp	x22, x21, [sp, #0x30]
00000000000923a4	stp	x20, x19, [sp, #0x40]
00000000000923a8	stp	x29, x30, [sp, #0x50]
00000000000923ac	add	x29, sp, #0x50
00000000000923b0	ldr	x8, [x0, #0x8]
00000000000923b4	cbz	x8, 0x923d0
00000000000923b8	ldr	x0, [x8, #0x260]
00000000000923bc	ldp	x29, x30, [sp, #0x50]
00000000000923c0	ldp	x20, x19, [sp, #0x40]
00000000000923c4	ldp	x22, x21, [sp, #0x30]
00000000000923c8	add	sp, sp, #0x60
00000000000923cc	b	__ZN15SequenceHandler21SetBiopolymerEditModeENS_18BiopolymerEditModeE
00000000000923d0	mov	w0, #0x20
00000000000923d4	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
00000000000923d8	mov	x19, x0
00000000000923dc	adrp	x1, 1412 ; 0x616000
00000000000923e0	add	x1, x1, #0xd8d ; literal pool for: "GetDocument()"
00000000000923e4	add	x0, sp, #0x18
00000000000923e8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000000923ec	adrp	x1, 1412 ; 0x616000
00000000000923f0	add	x1, x1, #0xd9b ; literal pool for: "/Users/jenkins/workspace/DSK/develop/ChemDrawMac/source/ChemDraw/DLLs/ChemDrawBase/X-Platform/HELMToolbarPresenter.cpp"
00000000000923f4	mov	x0, sp
00000000000923f8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000000923fc	mov	w21, #0x1
0000000000092400	add	x1, sp, #0x18
0000000000092404	mov	x2, sp
0000000000092408	mov	x0, x19
000000000009240c	mov	w3, #0x2c6
0000000000092410	bl	0x574060 ; symbol stub for: __ZN22InternalErrorExceptionC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_i
0000000000092414	mov	w21, #0x0
0000000000092418	adrp	x1, 1512 ; 0x67a000
000000000009241c	ldr	x1, [x1, #0x878] ; literal pool symbol address: __ZTI22InternalErrorException
0000000000092420	adrp	x2, 1511 ; 0x679000
0000000000092424	ldr	x2, [x2, #0x3a0] ; literal pool symbol address: __ZN22InternalErrorExceptionD1Ev
0000000000092428	mov	x0, x19
000000000009242c	bl	0x575a58 ; symbol stub for: ___cxa_throw
0000000000092430	brk	#0x1
0000000000092434	mov	x20, x0
0000000000092438	ldrsb	w8, [sp, #0x17]
000000000009243c	tbz	w8, #0x1f, 0x92448
0000000000092440	ldr	x0, [sp]
0000000000092444	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000092448	ldrsb	w8, [sp, #0x2f]
000000000009244c	tbz	w8, #0x1f, 0x92460
0000000000092450	ldr	x0, [sp, #0x18]
0000000000092454	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000092458	tbnz	w21, #0x0, 0x92484
000000000009245c	b	0x9248c
0000000000092460	cbnz	w21, 0x92484
0000000000092464	b	0x9248c
0000000000092468	mov	x20, x0
000000000009246c	ldrsb	w8, [sp, #0x2f]
0000000000092470	tbz	w8, #0x1f, 0x92484
0000000000092474	ldr	x0, [sp, #0x18]
0000000000092478	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000009247c	b	0x92484
0000000000092480	mov	x20, x0
0000000000092484	mov	x0, x19
0000000000092488	bl	0x575a10 ; symbol stub for: ___cxa_free_exception
000000000009248c	mov	x0, x20
0000000000092490	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `HELMToolbarPresenter::GetMonomerTemplate(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, unsigned int) const`

- **符号原名**：`__ZNK20HELMToolbarPresenter18GetMonomerTemplateERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEj`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：61 行

```asm
0000000000091868	sub	sp, sp, #0xa0
000000000009186c	stp	x22, x21, [sp, #0x70]
0000000000091870	stp	x20, x19, [sp, #0x80]
0000000000091874	stp	x29, x30, [sp, #0x90]
0000000000091878	add	x29, sp, #0x90
000000000009187c	mov	x20, x2
0000000000091880	mov	x22, x1
0000000000091884	mov	x21, x0
0000000000091888	mov	x19, x8
000000000009188c	add	x2, x0, #0x20
0000000000091890	sub	x0, x29, #0x38
0000000000091894	mov	w1, #0x1
0000000000091898	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEEC2EmRKS6_
000000000009189c	mov	x0, sp
00000000000918a0	bl	0x573fac ; symbol stub for: __ZN20cceMonomerIdentifierC1Ev
00000000000918a4	mov	x0, sp
00000000000918a8	mov	x1, x22
00000000000918ac	bl	0x573fa0 ; symbol stub for: __ZN20cceMonomerIdentifier9SetSymbolERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000000918b0	ldr	w1, [x21, #0x38]
00000000000918b4	mov	x0, sp
00000000000918b8	bl	0x573f94 ; symbol stub for: __ZN20cceMonomerIdentifier14SetPolymerTypeE14ccePolymerType
00000000000918bc	mov	x0, sp
00000000000918c0	mov	x1, x20
00000000000918c4	bl	0x573f70 ; symbol stub for: __ZN20cceMonomerIdentifier10SetVersionEj
00000000000918c8	bl	__ZN17LocatableServiceTI17cceMonomerManagerE10GetServiceEv
00000000000918cc	mov	x1, sp
00000000000918d0	sub	x2, x29, #0x38
00000000000918d4	mov	x8, x19
00000000000918d8	bl	0x574d8c ; symbol stub for: __ZNK17cceMonomerManager18GetMonomerTemplateERK20cceMonomerIdentifierPKNSt3__16vectorINS3_12basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEENS8_ISA_EEEE
00000000000918dc	ldrsb	w8, [sp, #0x57]
00000000000918e0	tbz	w8, #0x1f, 0x918ec
00000000000918e4	ldr	x0, [sp, #0x40]
00000000000918e8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000918ec	ldrsb	w8, [sp, #0x2f]
00000000000918f0	tbz	w8, #0x1f, 0x918fc
00000000000918f4	ldr	x0, [sp, #0x18]
00000000000918f8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000918fc	ldrsb	w8, [sp, #0x17]
0000000000091900	tbz	w8, #0x1f, 0x9190c
0000000000091904	ldr	x0, [sp]
0000000000091908	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000009190c	sub	x8, x29, #0x38
0000000000091910	str	x8, [sp]
0000000000091914	mov	x0, sp
0000000000091918	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
000000000009191c	ldp	x29, x30, [sp, #0x90]
0000000000091920	ldp	x20, x19, [sp, #0x80]
0000000000091924	ldp	x22, x21, [sp, #0x70]
0000000000091928	add	sp, sp, #0xa0
000000000009192c	ret
0000000000091930	mov	x19, x0
0000000000091934	b	0x91944
0000000000091938	mov	x19, x0
000000000009193c	mov	x0, sp
0000000000091940	bl	__ZN20cceMonomerIdentifierD1Ev
0000000000091944	sub	x8, x29, #0x38
0000000000091948	str	x8, [sp]
000000000009194c	mov	x0, sp
0000000000091950	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
0000000000091954	mov	x0, x19
0000000000091958	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `HELMToolbarPresenter::SetStateOfRNAFilter(HELMToolbarPresenter::RNAFilterType)`

- **符号原名**：`__ZN20HELMToolbarPresenter19SetStateOfRNAFilterENS_13RNAFilterTypeE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：52 行

```asm
0000000000090ad0	sub	sp, sp, #0x60
0000000000090ad4	stp	x22, x21, [sp, #0x30]
0000000000090ad8	stp	x20, x19, [sp, #0x40]
0000000000090adc	stp	x29, x30, [sp, #0x50]
0000000000090ae0	add	x29, sp, #0x50
0000000000090ae4	ldr	w8, [x0, #0x8c]
0000000000090ae8	cmp	w8, w1
0000000000090aec	b.eq	0x90b58
0000000000090af0	mov	x19, x1
0000000000090af4	mov	x20, x0
0000000000090af8	bl	__ZN17LocatableServiceTI17PreferenceManagerE10GetServiceEv
0000000000090afc	mov	x21, x0
0000000000090b00	adrp	x1, 1414 ; 0x616000
0000000000090b04	add	x1, x1, #0xd49 ; literal pool for: "RNAFilter"
0000000000090b08	add	x0, sp, #0x18
0000000000090b0c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000090b10	adrp	x1, 1414 ; 0x616000
0000000000090b14	add	x1, x1, #0xd03 ; literal pool for: "HELM Monomer Settings"
0000000000090b18	mov	x0, sp
0000000000090b1c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000090b20	add	x1, sp, #0x18
0000000000090b24	mov	x3, sp
0000000000090b28	mov	x0, x21
0000000000090b2c	mov	x2, x19
0000000000090b30	bl	__ZN17PreferenceManager12WriteIntegerERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEiS8_
0000000000090b34	ldrsb	w8, [sp, #0x17]
0000000000090b38	tbz	w8, #0x1f, 0x90b44
0000000000090b3c	ldr	x0, [sp]
0000000000090b40	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000090b44	ldrsb	w8, [sp, #0x2f]
0000000000090b48	tbz	w8, #0x1f, 0x90b54
0000000000090b4c	ldr	x0, [sp, #0x18]
0000000000090b50	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000090b54	str	w19, [x20, #0x8c]
0000000000090b58	ldp	x29, x30, [sp, #0x50]
0000000000090b5c	ldp	x20, x19, [sp, #0x40]
0000000000090b60	ldp	x22, x21, [sp, #0x30]
0000000000090b64	add	sp, sp, #0x60
0000000000090b68	ret
0000000000090b6c	mov	x19, x0
0000000000090b70	ldrsb	w8, [sp, #0x17]
0000000000090b74	tbz	w8, #0x1f, 0x90b88
0000000000090b78	ldr	x0, [sp]
0000000000090b7c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000090b80	b	0x90b88
0000000000090b84	mov	x19, x0
0000000000090b88	ldrsb	w8, [sp, #0x2f]
0000000000090b8c	tbz	w8, #0x1f, 0x90b98
0000000000090b90	ldr	x0, [sp, #0x18]
0000000000090b94	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000090b98	mov	x0, x19
0000000000090b9c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `HELMToolbarPresenter::SetStateOfAlphaToggle(bool)`

- **符号原名**：`__ZN20HELMToolbarPresenter21SetStateOfAlphaToggleEb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：52 行

```asm
000000000009205c	sub	sp, sp, #0x60
0000000000092060	stp	x22, x21, [sp, #0x30]
0000000000092064	stp	x20, x19, [sp, #0x40]
0000000000092068	stp	x29, x30, [sp, #0x50]
000000000009206c	add	x29, sp, #0x50
0000000000092070	ldrb	w8, [x0, #0x8b]
0000000000092074	cmp	w8, w1
0000000000092078	b.eq	0x920e4
000000000009207c	mov	x19, x1
0000000000092080	mov	x20, x0
0000000000092084	bl	__ZN17LocatableServiceTI17PreferenceManagerE10GetServiceEv
0000000000092088	mov	x21, x0
000000000009208c	adrp	x1, 1412 ; 0x616000
0000000000092090	add	x1, x1, #0xcf0 ; literal pool for: "StateOfAlphaToggle"
0000000000092094	add	x0, sp, #0x18
0000000000092098	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000009209c	adrp	x1, 1412 ; 0x616000
00000000000920a0	add	x1, x1, #0xd03 ; literal pool for: "HELM Monomer Settings"
00000000000920a4	mov	x0, sp
00000000000920a8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000000920ac	add	x1, sp, #0x18
00000000000920b0	mov	x3, sp
00000000000920b4	mov	x0, x21
00000000000920b8	mov	x2, x19
00000000000920bc	bl	__ZN17PreferenceManager12WriteBooleanERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEbS8_
00000000000920c0	ldrsb	w8, [sp, #0x17]
00000000000920c4	tbz	w8, #0x1f, 0x920d0
00000000000920c8	ldr	x0, [sp]
00000000000920cc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000920d0	ldrsb	w8, [sp, #0x2f]
00000000000920d4	tbz	w8, #0x1f, 0x920e0
00000000000920d8	ldr	x0, [sp, #0x18]
00000000000920dc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000920e0	strb	w19, [x20, #0x8b]
00000000000920e4	ldp	x29, x30, [sp, #0x50]
00000000000920e8	ldp	x20, x19, [sp, #0x40]
00000000000920ec	ldp	x22, x21, [sp, #0x30]
00000000000920f0	add	sp, sp, #0x60
00000000000920f4	ret
00000000000920f8	mov	x19, x0
00000000000920fc	ldrsb	w8, [sp, #0x17]
0000000000092100	tbz	w8, #0x1f, 0x92114
0000000000092104	ldr	x0, [sp]
0000000000092108	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000009210c	b	0x92114
0000000000092110	mov	x19, x0
0000000000092114	ldrsb	w8, [sp, #0x2f]
0000000000092118	tbz	w8, #0x1f, 0x92124
000000000009211c	ldr	x0, [sp, #0x18]
0000000000092120	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000092124	mov	x0, x19
0000000000092128	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `HELMToolbarPresenter::SetStateOfBetaToggle(bool)`

- **符号原名**：`__ZN20HELMToolbarPresenter20SetStateOfBetaToggleEb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：52 行

```asm
000000000009212c	sub	sp, sp, #0x60
0000000000092130	stp	x22, x21, [sp, #0x30]
0000000000092134	stp	x20, x19, [sp, #0x40]
0000000000092138	stp	x29, x30, [sp, #0x50]
000000000009213c	add	x29, sp, #0x50
0000000000092140	ldrb	w8, [x0, #0x8a]
0000000000092144	cmp	w8, w1
0000000000092148	b.eq	0x921b4
000000000009214c	mov	x19, x1
0000000000092150	mov	x20, x0
0000000000092154	bl	__ZN17LocatableServiceTI17PreferenceManagerE10GetServiceEv
0000000000092158	mov	x21, x0
000000000009215c	adrp	x1, 1412 ; 0x616000
0000000000092160	add	x1, x1, #0xd19 ; literal pool for: "StateOfBetaToggle"
0000000000092164	add	x0, sp, #0x18
0000000000092168	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000009216c	adrp	x1, 1412 ; 0x616000
0000000000092170	add	x1, x1, #0xd03 ; literal pool for: "HELM Monomer Settings"
0000000000092174	mov	x0, sp
0000000000092178	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000009217c	add	x1, sp, #0x18
0000000000092180	mov	x3, sp
0000000000092184	mov	x0, x21
0000000000092188	mov	x2, x19
000000000009218c	bl	__ZN17PreferenceManager12WriteBooleanERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEbS8_
0000000000092190	ldrsb	w8, [sp, #0x17]
0000000000092194	tbz	w8, #0x1f, 0x921a0
0000000000092198	ldr	x0, [sp]
000000000009219c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000921a0	ldrsb	w8, [sp, #0x2f]
00000000000921a4	tbz	w8, #0x1f, 0x921b0
00000000000921a8	ldr	x0, [sp, #0x18]
00000000000921ac	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000921b0	strb	w19, [x20, #0x8a]
00000000000921b4	ldp	x29, x30, [sp, #0x50]
00000000000921b8	ldp	x20, x19, [sp, #0x40]
00000000000921bc	ldp	x22, x21, [sp, #0x30]
00000000000921c0	add	sp, sp, #0x60
00000000000921c4	ret
00000000000921c8	mov	x19, x0
00000000000921cc	ldrsb	w8, [sp, #0x17]
00000000000921d0	tbz	w8, #0x1f, 0x921e4
00000000000921d4	ldr	x0, [sp]
00000000000921d8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000921dc	b	0x921e4
00000000000921e0	mov	x19, x0
00000000000921e4	ldrsb	w8, [sp, #0x2f]
00000000000921e8	tbz	w8, #0x1f, 0x921f4
00000000000921ec	ldr	x0, [sp, #0x18]
00000000000921f0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000921f4	mov	x0, x19
00000000000921f8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `HELMToolbarPresenter::SetStateOfLToggle(bool)`

- **符号原名**：`__ZN20HELMToolbarPresenter17SetStateOfLToggleEb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：52 行

```asm
00000000000921fc	sub	sp, sp, #0x60
0000000000092200	stp	x22, x21, [sp, #0x30]
0000000000092204	stp	x20, x19, [sp, #0x40]
0000000000092208	stp	x29, x30, [sp, #0x50]
000000000009220c	add	x29, sp, #0x50
0000000000092210	ldrb	w8, [x0, #0x89]
0000000000092214	cmp	w8, w1
0000000000092218	b.eq	0x92284
000000000009221c	mov	x19, x1
0000000000092220	mov	x20, x0
0000000000092224	bl	__ZN17LocatableServiceTI17PreferenceManagerE10GetServiceEv
0000000000092228	mov	x21, x0
000000000009222c	adrp	x1, 1412 ; 0x616000
0000000000092230	add	x1, x1, #0xd2b ; literal pool for: "StateOfLToggle"
0000000000092234	add	x0, sp, #0x18
0000000000092238	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000009223c	adrp	x1, 1412 ; 0x616000
0000000000092240	add	x1, x1, #0xd03 ; literal pool for: "HELM Monomer Settings"
0000000000092244	mov	x0, sp
0000000000092248	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000009224c	add	x1, sp, #0x18
0000000000092250	mov	x3, sp
0000000000092254	mov	x0, x21
0000000000092258	mov	x2, x19
000000000009225c	bl	__ZN17PreferenceManager12WriteBooleanERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEbS8_
0000000000092260	ldrsb	w8, [sp, #0x17]
0000000000092264	tbz	w8, #0x1f, 0x92270
0000000000092268	ldr	x0, [sp]
000000000009226c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000092270	ldrsb	w8, [sp, #0x2f]
0000000000092274	tbz	w8, #0x1f, 0x92280
0000000000092278	ldr	x0, [sp, #0x18]
000000000009227c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000092280	strb	w19, [x20, #0x89]
0000000000092284	ldp	x29, x30, [sp, #0x50]
0000000000092288	ldp	x20, x19, [sp, #0x40]
000000000009228c	ldp	x22, x21, [sp, #0x30]
0000000000092290	add	sp, sp, #0x60
0000000000092294	ret
0000000000092298	mov	x19, x0
000000000009229c	ldrsb	w8, [sp, #0x17]
00000000000922a0	tbz	w8, #0x1f, 0x922b4
00000000000922a4	ldr	x0, [sp]
00000000000922a8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000922ac	b	0x922b4
00000000000922b0	mov	x19, x0
00000000000922b4	ldrsb	w8, [sp, #0x2f]
00000000000922b8	tbz	w8, #0x1f, 0x922c4
00000000000922bc	ldr	x0, [sp, #0x18]
00000000000922c0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000922c4	mov	x0, x19
00000000000922c8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `HELMToolbarPresenter::SetStateOfDToggle(bool)`

- **符号原名**：`__ZN20HELMToolbarPresenter17SetStateOfDToggleEb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：52 行

```asm
00000000000922cc	sub	sp, sp, #0x60
00000000000922d0	stp	x22, x21, [sp, #0x30]
00000000000922d4	stp	x20, x19, [sp, #0x40]
00000000000922d8	stp	x29, x30, [sp, #0x50]
00000000000922dc	add	x29, sp, #0x50
00000000000922e0	ldrb	w8, [x0, #0x88]
00000000000922e4	cmp	w8, w1
00000000000922e8	b.eq	0x92354
00000000000922ec	mov	x19, x1
00000000000922f0	mov	x20, x0
00000000000922f4	bl	__ZN17LocatableServiceTI17PreferenceManagerE10GetServiceEv
00000000000922f8	mov	x21, x0
00000000000922fc	adrp	x1, 1412 ; 0x616000
0000000000092300	add	x1, x1, #0xd3a ; literal pool for: "StateOfDToggle"
0000000000092304	add	x0, sp, #0x18
0000000000092308	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000009230c	adrp	x1, 1412 ; 0x616000
0000000000092310	add	x1, x1, #0xd03 ; literal pool for: "HELM Monomer Settings"
0000000000092314	mov	x0, sp
0000000000092318	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000009231c	add	x1, sp, #0x18
0000000000092320	mov	x3, sp
0000000000092324	mov	x0, x21
0000000000092328	mov	x2, x19
000000000009232c	bl	__ZN17PreferenceManager12WriteBooleanERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEbS8_
0000000000092330	ldrsb	w8, [sp, #0x17]
0000000000092334	tbz	w8, #0x1f, 0x92340
0000000000092338	ldr	x0, [sp]
000000000009233c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000092340	ldrsb	w8, [sp, #0x2f]
0000000000092344	tbz	w8, #0x1f, 0x92350
0000000000092348	ldr	x0, [sp, #0x18]
000000000009234c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000092350	strb	w19, [x20, #0x88]
0000000000092354	ldp	x29, x30, [sp, #0x50]
0000000000092358	ldp	x20, x19, [sp, #0x40]
000000000009235c	ldp	x22, x21, [sp, #0x30]
0000000000092360	add	sp, sp, #0x60
0000000000092364	ret
0000000000092368	mov	x19, x0
000000000009236c	ldrsb	w8, [sp, #0x17]
0000000000092370	tbz	w8, #0x1f, 0x92384
0000000000092374	ldr	x0, [sp]
0000000000092378	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000009237c	b	0x92384
0000000000092380	mov	x19, x0
0000000000092384	ldrsb	w8, [sp, #0x2f]
0000000000092388	tbz	w8, #0x1f, 0x92394
000000000009238c	ldr	x0, [sp, #0x18]
0000000000092390	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000092394	mov	x0, x19
0000000000092398	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `HELMToolbarPresenter::SetCurrentMonomerLibrary(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN20HELMToolbarPresenter24SetCurrentMonomerLibraryERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：51 行

```asm
000000000009252c	sub	sp, sp, #0x50
0000000000092530	stp	x20, x19, [sp, #0x30]
0000000000092534	stp	x29, x30, [sp, #0x40]
0000000000092538	add	x29, sp, #0x40
000000000009253c	mov	x19, x1
0000000000092540	bl	__ZN27MonomerLibraryBasePresenter24SetCurrentMonomerLibraryERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000092544	adrp	x1, 1412 ; 0x616000
0000000000092548	add	x1, x1, #0xe12 ; literal pool for: "Document"
000000000009254c	mov	x0, x19
0000000000092550	bl	0x5752f0 ; symbol stub for: __ZNKSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE7compareEPKc
0000000000092554	cbz	w0, 0x925b4
0000000000092558	bl	__ZN17LocatableServiceTI17PreferenceManagerE10GetServiceEv
000000000009255c	mov	x20, x0
0000000000092560	adrp	x1, 1412 ; 0x616000
0000000000092564	add	x1, x1, #0xd53 ; literal pool for: "MonomerLibrary"
0000000000092568	add	x0, sp, #0x18
000000000009256c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000092570	adrp	x1, 1412 ; 0x616000
0000000000092574	add	x1, x1, #0xd03 ; literal pool for: "HELM Monomer Settings"
0000000000092578	mov	x0, sp
000000000009257c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000092580	add	x1, sp, #0x18
0000000000092584	mov	x3, sp
0000000000092588	mov	x0, x20
000000000009258c	mov	x2, x19
0000000000092590	bl	__ZN17PreferenceManager11WriteStringERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_S8_
0000000000092594	ldrsb	w8, [sp, #0x17]
0000000000092598	tbz	w8, #0x1f, 0x925a4
000000000009259c	ldr	x0, [sp]
00000000000925a0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000925a4	ldrsb	w8, [sp, #0x2f]
00000000000925a8	tbz	w8, #0x1f, 0x925b4
00000000000925ac	ldr	x0, [sp, #0x18]
00000000000925b0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000925b4	ldp	x29, x30, [sp, #0x40]
00000000000925b8	ldp	x20, x19, [sp, #0x30]
00000000000925bc	add	sp, sp, #0x50
00000000000925c0	ret
00000000000925c4	mov	x19, x0
00000000000925c8	ldrsb	w8, [sp, #0x17]
00000000000925cc	tbz	w8, #0x1f, 0x925e0
00000000000925d0	ldr	x0, [sp]
00000000000925d4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000925d8	b	0x925e0
00000000000925dc	mov	x19, x0
00000000000925e0	ldrsb	w8, [sp, #0x2f]
00000000000925e4	tbz	w8, #0x1f, 0x925f0
00000000000925e8	ldr	x0, [sp, #0x18]
00000000000925ec	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000925f0	mov	x0, x19
00000000000925f4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `HELMToolbarPresenter::GetMonomerDisplaySymbol(cceMonomerTemplate const&) const`

- **符号原名**：`__ZNK20HELMToolbarPresenter23GetMonomerDisplaySymbolERK18cceMonomerTemplate`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：49 行

```asm
0000000000091720	sub	sp, sp, #0x40
0000000000091724	stp	x20, x19, [sp, #0x20]
0000000000091728	stp	x29, x30, [sp, #0x30]
000000000009172c	add	x29, sp, #0x30
0000000000091730	mov	x0, x1
0000000000091734	mov	x19, x8
0000000000091738	bl	0x574f00 ; symbol stub for: __ZNK18cceMonomerTemplate9GetSymbolEv
000000000009173c	ldrsb	w8, [x0, #0x17]
0000000000091740	tbnz	w8, #0x1f, 0x91758
0000000000091744	ldr	q0, [x0]
0000000000091748	ldr	x8, [x0, #0x10]
000000000009174c	str	x8, [x19, #0x10]
0000000000091750	str	q0, [x19]
0000000000091754	b	0x91764
0000000000091758	ldp	x1, x2, [x0]
000000000009175c	mov	x0, x19
0000000000091760	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
0000000000091764	ldrb	w8, [x19, #0x17]
0000000000091768	sxtb	w9, w8
000000000009176c	ldr	x10, [x19, #0x8]
0000000000091770	cmp	w9, #0x0
0000000000091774	csel	x8, x10, x8, lt
0000000000091778	cmp	x8, #0x7
000000000009177c	b.lo	0x917b8
0000000000091780	mov	x0, sp
0000000000091784	add	x4, sp, #0x18
0000000000091788	mov	x1, x19
000000000009178c	mov	x2, #0x0
0000000000091790	mov	w3, #0x6
0000000000091794	bl	0x575548 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2ERKS5_mmRKS4_
0000000000091798	ldrsb	w8, [x19, #0x17]
000000000009179c	tbz	w8, #0x1f, 0x917a8
00000000000917a0	ldr	x0, [x19]
00000000000917a4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000917a8	ldr	q0, [sp]
00000000000917ac	str	q0, [x19]
00000000000917b0	ldr	x8, [sp, #0x10]
00000000000917b4	str	x8, [x19, #0x10]
00000000000917b8	ldp	x29, x30, [sp, #0x30]
00000000000917bc	ldp	x20, x19, [sp, #0x20]
00000000000917c0	add	sp, sp, #0x40
00000000000917c4	ret
00000000000917c8	mov	x20, x0
00000000000917cc	ldrsb	w8, [x19, #0x17]
00000000000917d0	tbz	w8, #0x1f, 0x917dc
00000000000917d4	ldr	x0, [x19]
00000000000917d8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000917dc	mov	x0, x20
00000000000917e0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `HELMToolbarPresenter::ReadPolymerTypeFromPreferences() const`

- **符号原名**：`__ZNK20HELMToolbarPresenter30ReadPolymerTypeFromPreferencesEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：46 行

```asm
0000000000090a18	sub	sp, sp, #0x50
0000000000090a1c	stp	x20, x19, [sp, #0x30]
0000000000090a20	stp	x29, x30, [sp, #0x40]
0000000000090a24	add	x29, sp, #0x40
0000000000090a28	bl	__ZN17LocatableServiceTI17PreferenceManagerE10GetServiceEv
0000000000090a2c	mov	x19, x0
0000000000090a30	adrp	x1, 1414 ; 0x616000
0000000000090a34	add	x1, x1, #0xe1b ; literal pool for: "PolymerType"
0000000000090a38	add	x0, sp, #0x18
0000000000090a3c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000090a40	adrp	x1, 1414 ; 0x616000
0000000000090a44	add	x1, x1, #0xd03 ; literal pool for: "HELM Monomer Settings"
0000000000090a48	mov	x0, sp
0000000000090a4c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000090a50	add	x1, sp, #0x18
0000000000090a54	mov	x3, sp
0000000000090a58	mov	x0, x19
0000000000090a5c	mov	w2, #0x1
0000000000090a60	bl	__ZN17PreferenceManager20ReadIntegerDefaultedERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEiS8_
0000000000090a64	mov	x19, x0
0000000000090a68	ldrsb	w8, [sp, #0x17]
0000000000090a6c	tbz	w8, #0x1f, 0x90a78
0000000000090a70	ldr	x0, [sp]
0000000000090a74	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000090a78	ldrsb	w8, [sp, #0x2f]
0000000000090a7c	tbz	w8, #0x1f, 0x90a88
0000000000090a80	ldr	x0, [sp, #0x18]
0000000000090a84	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000090a88	mov	x0, x19
0000000000090a8c	ldp	x29, x30, [sp, #0x40]
0000000000090a90	ldp	x20, x19, [sp, #0x30]
0000000000090a94	add	sp, sp, #0x50
0000000000090a98	ret
0000000000090a9c	mov	x19, x0
0000000000090aa0	ldrsb	w8, [sp, #0x17]
0000000000090aa4	tbz	w8, #0x1f, 0x90ab8
0000000000090aa8	ldr	x0, [sp]
0000000000090aac	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000090ab0	b	0x90ab8
0000000000090ab4	mov	x19, x0
0000000000090ab8	ldrsb	w8, [sp, #0x2f]
0000000000090abc	tbz	w8, #0x1f, 0x90ac8
0000000000090ac0	ldr	x0, [sp, #0x18]
0000000000090ac4	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000090ac8	mov	x0, x19
0000000000090acc	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `HELMToolbarPresenter::SetPolymerType(ccePolymerType)`

- **符号原名**：`__ZN20HELMToolbarPresenter14SetPolymerTypeE14ccePolymerType`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：46 行

```asm
00000000000925f8	sub	sp, sp, #0x50
00000000000925fc	stp	x20, x19, [sp, #0x30]
0000000000092600	stp	x29, x30, [sp, #0x40]
0000000000092604	add	x29, sp, #0x40
0000000000092608	mov	x19, x1
000000000009260c	str	w1, [x0, #0x38]
0000000000092610	bl	__ZN17LocatableServiceTI17PreferenceManagerE10GetServiceEv
0000000000092614	mov	x20, x0
0000000000092618	adrp	x1, 1412 ; 0x616000
000000000009261c	add	x1, x1, #0xe1b ; literal pool for: "PolymerType"
0000000000092620	add	x0, sp, #0x18
0000000000092624	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000092628	adrp	x1, 1412 ; 0x616000
000000000009262c	add	x1, x1, #0xd03 ; literal pool for: "HELM Monomer Settings"
0000000000092630	mov	x0, sp
0000000000092634	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000092638	add	x1, sp, #0x18
000000000009263c	mov	x3, sp
0000000000092640	mov	x0, x20
0000000000092644	mov	x2, x19
0000000000092648	bl	__ZN17PreferenceManager12WriteIntegerERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEiS8_
000000000009264c	ldrsb	w8, [sp, #0x17]
0000000000092650	tbz	w8, #0x1f, 0x9265c
0000000000092654	ldr	x0, [sp]
0000000000092658	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000009265c	ldrsb	w8, [sp, #0x2f]
0000000000092660	tbz	w8, #0x1f, 0x9266c
0000000000092664	ldr	x0, [sp, #0x18]
0000000000092668	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000009266c	ldp	x29, x30, [sp, #0x40]
0000000000092670	ldp	x20, x19, [sp, #0x30]
0000000000092674	add	sp, sp, #0x50
0000000000092678	ret
000000000009267c	mov	x19, x0
0000000000092680	ldrsb	w8, [sp, #0x17]
0000000000092684	tbz	w8, #0x1f, 0x92698
0000000000092688	ldr	x0, [sp]
000000000009268c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000092690	b	0x92698
0000000000092694	mov	x19, x0
0000000000092698	ldrsb	w8, [sp, #0x2f]
000000000009269c	tbz	w8, #0x1f, 0x926a8
00000000000926a0	ldr	x0, [sp, #0x18]
00000000000926a4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000926a8	mov	x0, x19
00000000000926ac	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `HELMToolbarPresenter::~HELMToolbarPresenter()`

- **符号原名**：`__ZN20HELMToolbarPresenterD2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：44 行

```asm
0000000000093410	sub	sp, sp, #0x30
0000000000093414	stp	x20, x19, [sp, #0x10]
0000000000093418	stp	x29, x30, [sp, #0x20]
000000000009341c	add	x29, sp, #0x20
0000000000093420	mov	x19, x0
0000000000093424	adrp	x8, 1516 ; 0x67f000
0000000000093428	add	x8, x8, #0xfd0
000000000009342c	str	x8, [x0]
0000000000093430	add	x0, x0, #0x128
0000000000093434	bl	__ZN11BroadcasterIJEED2Ev
0000000000093438	add	x0, x19, #0xd8
000000000009343c	bl	__ZN11BroadcasterIJEED2Ev
0000000000093440	add	x0, x19, #0xc8
0000000000093444	bl	__ZN5boost8signals217scoped_connectionD2Ev
0000000000093448	add	x0, x19, #0xb8
000000000009344c	bl	0x5737f0 ; symbol stub for: __ZN12SubscriptionD1Ev
0000000000093450	add	x0, x19, #0xa8
0000000000093454	bl	0x5737f0 ; symbol stub for: __ZN12SubscriptionD1Ev
0000000000093458	ldrsb	w8, [x19, #0xa7]
000000000009345c	tbz	w8, #0x1f, 0x93468
0000000000093460	ldr	x0, [x19, #0x90]
0000000000093464	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000093468	adrp	x8, 1561 ; 0x6ac000
000000000009346c	add	x8, x8, #0xf88
0000000000093470	add	x8, x8, #0x10
0000000000093474	str	x8, [x19]
0000000000093478	add	x0, x19, #0x78
000000000009347c	bl	__ZN5boost8signals217scoped_connectionD2Ev
0000000000093480	add	x0, x19, #0x68
0000000000093484	bl	__ZN5boost6detail12shared_countD2Ev
0000000000093488	add	x8, x19, #0x40
000000000009348c	str	x8, [sp, #0x8]
0000000000093490	add	x0, sp, #0x8
0000000000093494	bl	__ZNSt3__16vectorIN5boost10shared_ptrI18cceMonomerTemplateEENS_9allocatorIS4_EEE16__destroy_vectorclB8ue170006Ev
0000000000093498	ldrsb	w8, [x19, #0x37]
000000000009349c	tbz	w8, #0x1f, 0x934a8
00000000000934a0	ldr	x0, [x19, #0x20]
00000000000934a4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000934a8	mov	x0, x19
00000000000934ac	bl	__ZN9PresenterD2Ev
00000000000934b0	ldp	x29, x30, [sp, #0x20]
00000000000934b4	ldp	x20, x19, [sp, #0x10]
00000000000934b8	add	sp, sp, #0x30
00000000000934bc	ret
```

### `HELMToolbarPresenter::SortBySymbol(std::__1::vector<boost::shared_ptr<cceMonomerTemplate>, std::__1::allocator<boost::shared_ptr<cceMonomerTemplate>>>&)`

- **符号原名**：`__ZN20HELMToolbarPresenter12SortBySymbolERNSt3__16vectorIN5boost10shared_ptrI18cceMonomerTemplateEENS0_9allocatorIS5_EEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：39 行

```asm
0000000000090e04	sub	sp, sp, #0x30
0000000000090e08	stp	x20, x19, [sp, #0x10]
0000000000090e0c	stp	x29, x30, [sp, #0x20]
0000000000090e10	add	x29, sp, #0x20
0000000000090e14	mov	x20, x1
0000000000090e18	mov	x19, x8
0000000000090e1c	ldr	x1, [x1, #0x8]
0000000000090e20	ldr	x0, [x20]
0000000000090e24	subs	x8, x1, x0
0000000000090e28	asr	x3, x8, #4
0000000000090e2c	b.eq	0x90e80
0000000000090e30	adrp	x8, 0 ; 0x90000
0000000000090e34	add	x8, x8, #0xea0
0000000000090e38	str	x8, [sp, #0x8]
0000000000090e3c	clz	x8, x3
0000000000090e40	mov	w9, #0x7e
0000000000090e44	sub	x3, x9, x8, lsl #1
0000000000090e48	add	x2, sp, #0x8
0000000000090e4c	mov	w4, #0x1
0000000000090e50	bl	__ZNSt3__111__introsortINS_17_ClassicAlgPolicyERPFbN5boost10shared_ptrI18cceMonomerTemplateEES5_EPS5_Lb0EEEvT1_SA_T0_NS_15iterator_traitsISA_E15difference_typeEb
0000000000090e54	stp	xzr, xzr, [x19]
0000000000090e58	str	xzr, [x19, #0x10]
0000000000090e5c	ldp	x1, x2, [x20]
0000000000090e60	sub	x8, x2, x1
0000000000090e64	asr	x3, x8, #4
0000000000090e68	mov	x0, x19
0000000000090e6c	bl	__ZNSt3__16vectorIN5boost10shared_ptrI18cceMonomerTemplateEENS_9allocatorIS4_EEE16__init_with_sizeB8ue170006IPS4_S9_EEvT_T0_m
0000000000090e70	ldp	x29, x30, [sp, #0x20]
0000000000090e74	ldp	x20, x19, [sp, #0x10]
0000000000090e78	add	sp, sp, #0x30
0000000000090e7c	ret
0000000000090e80	stp	xzr, xzr, [x19]
0000000000090e84	str	xzr, [x19, #0x10]
0000000000090e88	mov	x0, x19
0000000000090e8c	mov	x2, x1
0000000000090e90	ldp	x29, x30, [sp, #0x20]
0000000000090e94	ldp	x20, x19, [sp, #0x10]
0000000000090e98	add	sp, sp, #0x30
0000000000090e9c	b	__ZNSt3__16vectorIN5boost10shared_ptrI18cceMonomerTemplateEENS_9allocatorIS4_EEE16__init_with_sizeB8ue170006IPS4_S9_EEvT_T0_m
```

### `HELMToolbarPresenter::UpdateTopologyAndStereo()`

- **符号原名**：`__ZN20HELMToolbarPresenter23UpdateTopologyAndStereoEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：31 行

```asm
00000000000917e4	str	xzr, [x0, #0x58]
00000000000917e8	ldr	w8, [x0, #0x38]
00000000000917ec	cmp	w8, #0x4
00000000000917f0	b.ne	0x9185c
00000000000917f4	mov	w8, #0xf
00000000000917f8	str	w8, [x0, #0x58]
00000000000917fc	ldrb	w9, [x0, #0x8b]
0000000000091800	ldrb	w8, [x0, #0x8a]
0000000000091804	cbz	w9, 0x9181c
0000000000091808	mov	w9, #0x1
000000000009180c	str	w9, [x0, #0x58]
0000000000091810	cbz	w8, 0x91828
0000000000091814	mov	w8, #0x3
0000000000091818	b	0x91824
000000000009181c	cbz	w8, 0x91828
0000000000091820	mov	w8, #0x2
0000000000091824	str	w8, [x0, #0x58]
0000000000091828	mov	w8, #0x7
000000000009182c	str	w8, [x0, #0x5c]
0000000000091830	ldrb	w9, [x0, #0x89]
0000000000091834	ldrb	w8, [x0, #0x88]
0000000000091838	cbz	w9, 0x91850
000000000009183c	mov	w9, #0x1
0000000000091840	str	w9, [x0, #0x5c]
0000000000091844	cbz	w8, 0x9185c
0000000000091848	mov	w8, #0x3
000000000009184c	b	0x91858
0000000000091850	cbz	w8, 0x9185c
0000000000091854	mov	w8, #0x2
0000000000091858	str	w8, [x0, #0x5c]
000000000009185c	ret
```

### `HELMToolbarPresenter::GetRNAFilterTitleForRibose() const`

- **符号原名**：`__ZNK20HELMToolbarPresenter26GetRNAFilterTitleForRiboseEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：28 行

```asm
00000000000913c8	sub	sp, sp, #0x40
00000000000913cc	stp	x20, x19, [sp, #0x20]
00000000000913d0	stp	x29, x30, [sp, #0x30]
00000000000913d4	add	x29, sp, #0x30
00000000000913d8	mov	x19, x8
00000000000913dc	adrp	x1, 1412 ; 0x615000
00000000000913e0	add	x1, x1, #0xaac ; literal pool for: "R"
00000000000913e4	add	x0, sp, #0x8
00000000000913e8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000000913ec	add	x1, sp, #0x8
00000000000913f0	mov	x8, x19
00000000000913f4	mov	w2, #0x2
00000000000913f8	bl	__ZNK20HELMToolbarPresenter42GetActualSymbolForRNASymbolInSystemLibraryERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE14cceMonomerType
00000000000913fc	ldrsb	w8, [sp, #0x1f]
0000000000091400	tbz	w8, #0x1f, 0x9140c
0000000000091404	ldr	x0, [sp, #0x8]
0000000000091408	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000009140c	ldp	x29, x30, [sp, #0x30]
0000000000091410	ldp	x20, x19, [sp, #0x20]
0000000000091414	add	sp, sp, #0x40
0000000000091418	ret
000000000009141c	mov	x19, x0
0000000000091420	ldrsb	w8, [sp, #0x1f]
0000000000091424	tbz	w8, #0x1f, 0x91430
0000000000091428	ldr	x0, [sp, #0x8]
000000000009142c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000091430	mov	x0, x19
0000000000091434	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `HELMToolbarPresenter::GetRNAFilterTitleForBase() const`

- **符号原名**：`__ZNK20HELMToolbarPresenter24GetRNAFilterTitleForBaseEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：28 行

```asm
0000000000091438	sub	sp, sp, #0x40
000000000009143c	stp	x20, x19, [sp, #0x20]
0000000000091440	stp	x29, x30, [sp, #0x30]
0000000000091444	add	x29, sp, #0x30
0000000000091448	mov	x19, x8
000000000009144c	adrp	x1, 1413 ; 0x616000
0000000000091450	add	x1, x1, #0xd80 ; literal pool for: "A"
0000000000091454	add	x0, sp, #0x8
0000000000091458	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000009145c	add	x1, sp, #0x8
0000000000091460	mov	x8, x19
0000000000091464	mov	w2, #0x4
0000000000091468	bl	__ZNK20HELMToolbarPresenter42GetActualSymbolForRNASymbolInSystemLibraryERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE14cceMonomerType
000000000009146c	ldrsb	w8, [sp, #0x1f]
0000000000091470	tbz	w8, #0x1f, 0x9147c
0000000000091474	ldr	x0, [sp, #0x8]
0000000000091478	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000009147c	ldp	x29, x30, [sp, #0x30]
0000000000091480	ldp	x20, x19, [sp, #0x20]
0000000000091484	add	sp, sp, #0x40
0000000000091488	ret
000000000009148c	mov	x19, x0
0000000000091490	ldrsb	w8, [sp, #0x1f]
0000000000091494	tbz	w8, #0x1f, 0x914a0
0000000000091498	ldr	x0, [sp, #0x8]
000000000009149c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000914a0	mov	x0, x19
00000000000914a4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `HELMToolbarPresenter::GetRNAFilterTitleForPhosphate() const`

- **符号原名**：`__ZNK20HELMToolbarPresenter29GetRNAFilterTitleForPhosphateEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：28 行

```asm
00000000000914a8	sub	sp, sp, #0x40
00000000000914ac	stp	x20, x19, [sp, #0x20]
00000000000914b0	stp	x29, x30, [sp, #0x30]
00000000000914b4	add	x29, sp, #0x30
00000000000914b8	mov	x19, x8
00000000000914bc	adrp	x1, 1413 ; 0x616000
00000000000914c0	add	x1, x1, #0xd82 ; literal pool for: "P"
00000000000914c4	add	x0, sp, #0x8
00000000000914c8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000000914cc	add	x1, sp, #0x8
00000000000914d0	mov	x8, x19
00000000000914d4	mov	w2, #0x2
00000000000914d8	bl	__ZNK20HELMToolbarPresenter42GetActualSymbolForRNASymbolInSystemLibraryERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE14cceMonomerType
00000000000914dc	ldrsb	w8, [sp, #0x1f]
00000000000914e0	tbz	w8, #0x1f, 0x914ec
00000000000914e4	ldr	x0, [sp, #0x8]
00000000000914e8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000914ec	ldp	x29, x30, [sp, #0x30]
00000000000914f0	ldp	x20, x19, [sp, #0x20]
00000000000914f4	add	sp, sp, #0x40
00000000000914f8	ret
00000000000914fc	mov	x19, x0
0000000000091500	ldrsb	w8, [sp, #0x1f]
0000000000091504	tbz	w8, #0x1f, 0x91510
0000000000091508	ldr	x0, [sp, #0x8]
000000000009150c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000091510	mov	x0, x19
0000000000091514	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `HELMToolbarPresenter::NotifyDocumentSpecificMonomersChanged() const`

- **符号原名**：`__ZNK20HELMToolbarPresenter37NotifyDocumentSpecificMonomersChangedEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：19 行

```asm
00000000000911e0	stp	x20, x19, [sp, #-0x20]!
00000000000911e4	stp	x29, x30, [sp, #0x10]
00000000000911e8	add	x29, sp, #0x10
00000000000911ec	mov	x19, x0
00000000000911f0	bl	__ZNK27MonomerLibraryBasePresenter39IsCurrentMonomerLibraryDocumentSpecificEv
00000000000911f4	cbz	w0, 0x91210
00000000000911f8	ldr	x0, [x19, #0x8]
00000000000911fc	cbz	x0, 0x91210
0000000000091200	ldr	x8, [x0]
0000000000091204	ldr	x8, [x8, #0x208]
0000000000091208	blr	x8
000000000009120c	tbz	w0, #0x0, 0x9121c
0000000000091210	ldp	x29, x30, [sp, #0x10]
0000000000091214	ldp	x20, x19, [sp], #0x20
0000000000091218	ret
000000000009121c	add	x0, x19, #0xd8
0000000000091220	ldp	x29, x30, [sp, #0x10]
0000000000091224	ldp	x20, x19, [sp], #0x20
0000000000091228	b	__ZNK11BroadcasterIJEE9BroadcastEv
```

### `HELMToolbarPresenter::IsReplaceMode() const`

- **符号原名**：`__ZNK20HELMToolbarPresenter13IsReplaceModeEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：19 行

```asm
0000000000092494	stp	x20, x19, [sp, #-0x20]!
0000000000092498	stp	x29, x30, [sp, #0x10]
000000000009249c	add	x29, sp, #0x10
00000000000924a0	ldr	x8, [x0, #0x8]
00000000000924a4	cbz	x8, 0x924d0
00000000000924a8	mov	x19, x0
00000000000924ac	bl	__Z14GetCurrentToolv
00000000000924b0	cmp	w0, #0x28
00000000000924b4	b.ne	0x924d0
00000000000924b8	ldr	x8, [x19, #0x8]
00000000000924bc	ldr	x0, [x8, #0x260]
00000000000924c0	bl	__ZNK15SequenceHandler21GetBiopolymerEditModeEv
00000000000924c4	cmp	w0, #0x1
00000000000924c8	cset	w0, eq
00000000000924cc	b	0x924d4
00000000000924d0	mov	w0, #0x0
00000000000924d4	ldp	x29, x30, [sp, #0x10]
00000000000924d8	ldp	x20, x19, [sp], #0x20
00000000000924dc	ret
```

### `HELMToolbarPresenter::IsReplaceModeEnabled() const`

- **符号原名**：`__ZNK20HELMToolbarPresenter20IsReplaceModeEnabledEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：19 行

```asm
00000000000924e0	stp	x20, x19, [sp, #-0x20]!
00000000000924e4	stp	x29, x30, [sp, #0x10]
00000000000924e8	add	x29, sp, #0x10
00000000000924ec	ldr	x8, [x0, #0x8]
00000000000924f0	cbz	x8, 0x9251c
00000000000924f4	mov	x19, x0
00000000000924f8	bl	__Z14GetCurrentToolv
00000000000924fc	cmp	w0, #0x28
0000000000092500	b.ne	0x9251c
0000000000092504	ldr	x8, [x19, #0x8]
0000000000092508	ldr	x8, [x8, #0x260]
000000000009250c	ldr	x8, [x8, #0x20]
0000000000092510	cmp	x8, #0x0
0000000000092514	cset	w0, ne
0000000000092518	b	0x92520
000000000009251c	mov	w0, #0x0
0000000000092520	ldp	x29, x30, [sp, #0x10]
0000000000092524	ldp	x20, x19, [sp], #0x20
0000000000092528	ret
```

### `HELMToolbarPresenter::PolymerTypeToResidueCode(ccePolymerType)`

- **符号原名**：`__ZN20HELMToolbarPresenter24PolymerTypeToResidueCodeE14ccePolymerType`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：10 行

```asm
0000000000091194	sub	w8, w0, #0x4
0000000000091198	extr	w8, w0, w8, #0x2
000000000009119c	cmp	w8, #0x7
00000000000911a0	b.hi	0x911b4
00000000000911a4	adrp	x9, 1273 ; 0x58a000
00000000000911a8	add	x9, x9, #0x160
00000000000911ac	ldr	w0, [x9, w8, sxtw #2]
00000000000911b0	ret
00000000000911b4	mov	w0, #0x0
00000000000911b8	ret
```

### `HELMToolbarPresenter::ResidueCodeToPolymerType(ResidueCodeEnum)`

- **符号原名**：`__ZN20HELMToolbarPresenter24ResidueCodeToPolymerTypeE15ResidueCodeEnum`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：9 行

```asm
00000000000911bc	sub	w8, w0, #0x6
00000000000911c0	cmp	w8, #0x3
00000000000911c4	b.hi	0x911d8
00000000000911c8	adrp	x9, 1273 ; 0x58a000
00000000000911cc	add	x9, x9, #0x180
00000000000911d0	ldr	w0, [x9, w8, sxtw #2]
00000000000911d4	ret
00000000000911d8	mov	w0, #0x1
00000000000911dc	ret
```

### `HELMToolbarPresenter::~HELMToolbarPresenter()`

- **符号原名**：`__ZN20HELMToolbarPresenterD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
00000000000927fc	stp	x29, x30, [sp, #-0x10]!
0000000000092800	mov	x29, sp
0000000000092804	bl	__ZN20HELMToolbarPresenterD2Ev
0000000000092808	ldp	x29, x30, [sp], #0x10
000000000009280c	b	0x5759a4 ; symbol stub for: __ZdlPv
```

