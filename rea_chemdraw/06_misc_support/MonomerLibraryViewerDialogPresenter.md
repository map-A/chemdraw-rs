# 类反汇编规范：`MonomerLibraryViewerDialogPresenter`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：42

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `MonomerLibraryViewerDialogPresenter::SetCurrentMonomerLibrary(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 88 | Complex |
| `MonomerLibraryViewerDialogPresenter::HandleLibraryChanged(cceMonomerLibrary::ChangeType, boost::shared_ptr<cceMonomerLibrary>)` | 1 | Trivial/Inline |
| `MonomerLibraryViewerDialogPresenter::FilterMonomers()` | 274 | Complex |
| `MonomerLibraryViewerDialogPresenter::SetPolymerType(ccePolymerType)` | 2 | Trivial/Inline |
| `MonomerLibraryViewerDialogPresenter::SetShowDeprecated(bool)` | 9 | Medium |
| `MonomerLibraryViewerDialogPresenter::SetDestinationLibrary(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 2 | Trivial/Inline |
| `MonomerLibraryViewerDialogPresenter::GetDestinationLibrary() const` | 11 | Medium |
| `MonomerLibraryViewerDialogPresenter::SetFilterOptions(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 20 | Medium |
| `MonomerLibraryViewerDialogPresenter::GetFilterText() const` | 2 | Trivial/Inline |
| `MonomerLibraryViewerDialogPresenter::GetFilterCDXML() const` | 2 | Trivial/Inline |
| `MonomerLibraryViewerDialogPresenter::GetFilterNaturalAnalog() const` | 2 | Trivial/Inline |
| `MonomerLibraryViewerDialogPresenter::SetSelectedMonomer(cceMonomerTemplate const*)` | 29 | Medium |
| `MonomerLibraryViewerDialogPresenter::ClearSelectedMonomer()` | 12 | Medium |
| `MonomerLibraryViewerDialogPresenter::GetSelectedMonomer() const` | 7 | Medium |
| `MonomerLibraryViewerDialogPresenter::GetFilteredMonomers() const` | 2 | Trivial/Inline |
| `MonomerLibraryViewerDialogPresenter::SetCopyMode(MonomerLibraryViewerDialogPresenter::CopyMode)` | 2 | Trivial/Inline |
| `MonomerLibraryViewerDialogPresenter::GetCopyMode() const` | 2 | Trivial/Inline |
| `MonomerLibraryViewerDialogPresenter::IsResetFilterButtonEnabled() const` | 23 | Medium |
| `MonomerLibraryViewerDialogPresenter::IsEditMonomerButtonEnabled() const` | 1 | Trivial/Inline |
| `MonomerLibraryViewerDialogPresenter::IsSelectedMonomerEditable() const` | 54 | Complex |
| `MonomerLibraryViewerDialogPresenter::IsCopyOrMoveMonomerButtonEnabled() const` | 12 | Medium |
| `MonomerLibraryViewerDialogPresenter::IsMonomerSelected() const` | 4 | Trivial/Inline |
| `MonomerLibraryViewerDialogPresenter::IsDeprecateActivateButtonEnabled() const` | 12 | Medium |
| `MonomerLibraryViewerDialogPresenter::GetDeprecateActivateButtonText() const` | 39 | Complex |
| `MonomerLibraryViewerDialogPresenter::GetEditableMonomerLibraries() const` | 69 | Complex |
| `MonomerLibraryViewerDialogPresenter::GetDialogClassName() const` | 4 | Trivial/Inline |
| `MonomerLibraryViewerDialogPresenter::IsCopyModeAllowed(MonomerLibraryViewerDialogPresenter::CopyMode) const` | 99 | Complex |
| `MonomerLibraryViewerDialogPresenter::CopyOrMoveSelectedMonomer()` | 213 | Complex |
| `MonomerLibraryViewerDialogPresenter::ValidateBeforeCopy(cceMonomerTemplate const&) const` | 197 | Complex |
| `MonomerLibraryViewerDialogPresenter::ToggleSelectedMonomerDeprecatedStatus()` | 55 | Complex |
| `MonomerLibraryViewerDialogPresenter::ConnectMonomerCollectionChangedSignal(boost::signals2::slot<void (std::__1::vector<boost::shared_ptr<cceMonomerTemplate>, std::__1::allocator<boost::shared_ptr<cceMonomerTemplate>>> const&), boost::function<void (std::__1::vector<boost::shared_ptr<cceMonomerTemplate>, std::__1::allocator<boost::shared_ptr<cceMonomerTemplate>>> const&)>> const&)` | 3 | Trivial/Inline |
| `MonomerLibraryViewerDialogPresenter::GetPreviewDocument() const` | 118 | Complex |
| `MonomerLibraryViewerDialogPresenter::GetPolymerTypeHavingMostMonomers()` | 132 | Complex |
| `MonomerLibraryViewerDialogPresenter::GetAnalogTypesForPolymerType(ccePolymerType) const` | 62 | Complex |
| `MonomerLibraryViewerDialogPresenter::GetNaturalAnalogText(cceMonomerTemplate const&)` | 45 | Complex |
| `MonomerLibraryViewerDialogPresenter::GetMonomerTypeText(cceMonomerTemplate const&)` | 23 | Medium |
| `MonomerLibraryViewerDialogPresenter::GetMonomerDeprecationStatusString(cceMonomerTemplate const&)` | 15 | Medium |
| `MonomerLibraryViewerDialogPresenter::~MonomerLibraryViewerDialogPresenter()` | 1 | Trivial/Inline |
| `MonomerLibraryViewerDialogPresenter::~MonomerLibraryViewerDialogPresenter()` | 5 | Medium |
| `MonomerLibraryViewerDialogPresenter::~MonomerLibraryViewerDialogPresenter()` | 60 | Complex |
| `MonomerLibraryViewerDialogPresenter::MonomerLibraryViewerDialogPresenter()` | 56 | Complex |
| `MonomerLibraryViewerDialogPresenter::MonomerLibraryViewerDialogPresenter() (.cold.1)` | 26 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `MonomerLibraryViewerDialogPresenter::FilterMonomers()`

- **符号原名**：`__ZN35MonomerLibraryViewerDialogPresenter14FilterMonomersEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：274 行

```asm
00000000002818f4	stp	x28, x27, [sp, #-0x60]!
00000000002818f8	stp	x26, x25, [sp, #0x10]
00000000002818fc	stp	x24, x23, [sp, #0x20]
0000000000281900	stp	x22, x21, [sp, #0x30]
0000000000281904	stp	x20, x19, [sp, #0x40]
0000000000281908	stp	x29, x30, [sp, #0x50]
000000000028190c	add	x29, sp, #0x50
0000000000281910	sub	sp, sp, #0x250
0000000000281914	mov	x20, x0
0000000000281918	add	x8, sp, #0xd0
000000000028191c	add	x19, x8, #0x8
0000000000281920	ldp	x23, x8, [x0, #0xd0]
0000000000281924	stp	x23, x8, [sp, #0xd0]
0000000000281928	cbz	x8, 0x281938
000000000028192c	add	x8, x8, #0x8
0000000000281930	mov	w9, #0x1
0000000000281934	ldadd	w9, w8, [x8]
0000000000281938	add	x0, sp, #0x28
000000000028193c	bl	0x573da8 ; symbol stub for: __ZN18cceMonomerANDQueryC1Ev
0000000000281940	ldr	w8, [x20, #0x38]
0000000000281944	str	w8, [sp, #0x30]
0000000000281948	ldrsb	w8, [x20, #0xcf]
000000000028194c	tbnz	w8, #0x1f, 0x28195c
0000000000281950	and	x8, x8, #0xff
0000000000281954	cbnz	x8, 0x281964
0000000000281958	b	0x281974
000000000028195c	ldr	x8, [x20, #0xc0]
0000000000281960	cbz	x8, 0x281974
0000000000281964	add	x1, x20, #0xb8
0000000000281968	add	x0, sp, #0x28
000000000028196c	mov	w2, #0x0
0000000000281970	bl	0x573d9c ; symbol stub for: __ZN18cceMonomerANDQuery16SetNaturalAnalogERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEb
0000000000281974	ldrsb	w8, [x20, #0xb7]
0000000000281978	tbnz	w8, #0x1f, 0x281988
000000000028197c	and	x8, x8, #0xff
0000000000281980	cbnz	x8, 0x281990
0000000000281984	b	0x281b2c
0000000000281988	ldr	x8, [x20, #0xa8]
000000000028198c	cbz	x8, 0x281b2c
0000000000281990	add	x1, x20, #0xa0
0000000000281994	stp	xzr, xzr, [sp, #0x8]
0000000000281998	add	x0, sp, #0x130
000000000028199c	mov	w2, #0x8
00000000002819a0	bl	__ZNSt3__119basic_istringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006ERKNS_12basic_stringIcS2_S4_EEj
00000000002819a4	adrp	x1, 916 ; 0x615000
00000000002819a8	add	x1, x1, #0xd3d ; literal pool for: "chemical/x-cdxml"
00000000002819ac	add	x0, sp, #0x118
00000000002819b0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002819b4	stp	xzr, xzr, [sp, #0x108]
00000000002819b8	stp	xzr, xzr, [sp, #0xf8]
00000000002819bc	add	x8, sp, #0xe0
00000000002819c0	add	x0, sp, #0x130
00000000002819c4	add	x1, sp, #0x118
00000000002819c8	add	x2, sp, #0x110
00000000002819cc	add	x4, sp, #0xf8
00000000002819d0	mov	w3, #0x0
00000000002819d4	bl	0x573268 ; symbol stub for: __Z13ffReadAnyFilePNSt3__113basic_istreamIcNS_11char_traitsIcEEEERKNS_12basic_stringIcS2_NS_9allocatorIcEEEERNS_10unique_ptrI9CDXObjectNS_14default_deleteISC_EEEEiPS8_
00000000002819d8	ldrsb	w8, [sp, #0xf7]
00000000002819dc	tbz	w8, #0x1f, 0x2819e8
00000000002819e0	ldr	x0, [sp, #0xe0]
00000000002819e4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002819e8	ldr	x0, [sp, #0x110]
00000000002819ec	str	xzr, [sp, #0x110]
00000000002819f0	cbz	x0, 0x281a14
00000000002819f4	adrp	x1, 1017 ; 0x67a000
00000000002819f8	ldr	x1, [x1, #0x8e8] ; literal pool symbol address: __ZTI9CDXObject
00000000002819fc	adrp	x2, 1017 ; 0x67a000
0000000000281a00	ldr	x2, [x2, #0x748] ; literal pool symbol address: __ZTI11CDXDocument
0000000000281a04	mov	x3, #0x0
0000000000281a08	bl	0x575a64 ; symbol stub for: ___dynamic_cast
0000000000281a0c	mov	x1, x0
0000000000281a10	b	0x281a18
0000000000281a14	mov	x1, #0x0
0000000000281a18	sub	x21, x29, #0x60
0000000000281a1c	sub	x0, x29, #0x60
0000000000281a20	bl	__ZN5boost10shared_ptrI11CDXDocumentEC2IS1_EEPT_
0000000000281a24	ldp	x24, x25, [x29, #-0x60]
0000000000281a28	stp	xzr, xzr, [x29, #-0x60]
0000000000281a2c	add	x0, x21, #0x8
0000000000281a30	stp	x24, x25, [sp, #0x8]
0000000000281a34	bl	__ZN5boost6detail12shared_countD2Ev
0000000000281a38	ldrsb	w8, [sp, #0x10f]
0000000000281a3c	tbz	w8, #0x1f, 0x281a48
0000000000281a40	ldr	x0, [sp, #0xf8]
0000000000281a44	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000281a48	add	x21, sp, #0x8
0000000000281a4c	ldr	x0, [sp, #0x110]
0000000000281a50	str	xzr, [sp, #0x110]
0000000000281a54	cbz	x0, 0x281a64
0000000000281a58	ldr	x8, [x0]
0000000000281a5c	ldr	x8, [x8, #0x48]
0000000000281a60	blr	x8
0000000000281a64	add	x21, x21, #0x8
0000000000281a68	ldrsb	w8, [sp, #0x12f]
0000000000281a6c	tbz	w8, #0x1f, 0x281a78
0000000000281a70	ldr	x0, [sp, #0x118]
0000000000281a74	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000281a78	adrp	x27, 1017 ; 0x67a000
0000000000281a7c	ldr	x27, [x27, #0x9e8] ; literal pool symbol address: __ZTTNSt3__119basic_istringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEE
0000000000281a80	ldr	x8, [x27]
0000000000281a84	str	x8, [sp, #0x130]
0000000000281a88	ldr	x9, [x27, #0x18]
0000000000281a8c	ldur	x8, [x8, #-0x18]
0000000000281a90	add	x26, sp, #0x130
0000000000281a94	str	x9, [x26, x8]
0000000000281a98	add	x22, x26, #0x10
0000000000281a9c	adrp	x8, 1017 ; 0x67a000
0000000000281aa0	ldr	x8, [x8, #0xab8] ; literal pool symbol address: __ZTVNSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEEE
0000000000281aa4	add	x8, x8, #0x10
0000000000281aa8	str	x8, [sp, #0x140]
0000000000281aac	ldrsb	w8, [sp, #0x197]
0000000000281ab0	tbz	w8, #0x1f, 0x281abc
0000000000281ab4	ldr	x0, [sp, #0x180]
0000000000281ab8	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000281abc	mov	x0, x22
0000000000281ac0	bl	0x57574c ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEED2Ev
0000000000281ac4	add	x1, x27, #0x8
0000000000281ac8	add	x0, sp, #0x130
0000000000281acc	bl	0x575608 ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEED2Ev
0000000000281ad0	add	x0, x26, #0x78
0000000000281ad4	bl	0x5758e4 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
0000000000281ad8	add	x8, sp, #0x18
0000000000281adc	add	x22, x8, #0x8
0000000000281ae0	stp	x24, x25, [sp, #0x18]
0000000000281ae4	stp	xzr, xzr, [sp, #0x8]
0000000000281ae8	mov	x0, x21
0000000000281aec	bl	__ZN5boost6detail12shared_countD2Ev
0000000000281af0	add	x0, x26, #0x8
0000000000281af4	str	x25, [sp, #0x138]
0000000000281af8	cbz	x25, 0x281b10
0000000000281afc	add	x8, x25, #0x8
0000000000281b00	mov	w9, #0x1
0000000000281b04	ldadd	w9, w8, [x8]
0000000000281b08	ldr	x8, [sp, #0x138]
0000000000281b0c	b	0x281b14
0000000000281b10	mov	x8, #0x0
0000000000281b14	ldp	x9, x10, [sp, #0x88]
0000000000281b18	stp	x24, x8, [sp, #0x88]
0000000000281b1c	stp	x9, x10, [sp, #0x130]
0000000000281b20	bl	__ZN5boost6detail12shared_countD2Ev
0000000000281b24	mov	x0, x22
0000000000281b28	bl	__ZN5boost6detail12shared_countD2Ev
0000000000281b2c	ldr	x8, [x20]
0000000000281b30	ldr	x9, [x8, #0x48]
0000000000281b34	add	x24, sp, #0x130
0000000000281b38	add	x8, sp, #0x130
0000000000281b3c	add	x1, sp, #0x28
0000000000281b40	mov	x0, x20
0000000000281b44	blr	x9
0000000000281b48	add	x22, sp, #0x130
0000000000281b4c	add	x21, x20, #0x100
0000000000281b50	mov	x0, x21
0000000000281b54	bl	__ZNSt3__16vectorIN5boost10shared_ptrI18cceMonomerTemplateEENS_9allocatorIS4_EEE13__vdeallocateEv
0000000000281b58	ldr	q0, [x22]
0000000000281b5c	str	q0, [x20, #0x100]
0000000000281b60	ldr	x8, [sp, #0x140]
0000000000281b64	str	x8, [x20, #0x110]
0000000000281b68	stp	xzr, xzr, [sp, #0x130]
0000000000281b6c	str	xzr, [sp, #0x140]
0000000000281b70	str	x24, [sp, #0x118]
0000000000281b74	add	x0, sp, #0x118
0000000000281b78	bl	__ZNSt3__16vectorIN5boost10shared_ptrI18cceMonomerTemplateEENS_9allocatorIS4_EEE16__destroy_vectorclB8ue170006Ev
0000000000281b7c	ldrsb	w8, [x20, #0x9f]
0000000000281b80	tbnz	w8, #0x1f, 0x281b90
0000000000281b84	and	x8, x8, #0xff
0000000000281b88	cbnz	x8, 0x281b98
0000000000281b8c	b	0x281bd8
0000000000281b90	ldr	x8, [x20, #0x90]
0000000000281b94	cbz	x8, 0x281bd8
0000000000281b98	add	x1, x20, #0x88
0000000000281b9c	add	x24, sp, #0x130
0000000000281ba0	add	x8, sp, #0x130
0000000000281ba4	mov	x0, x20
0000000000281ba8	bl	__ZN27MonomerLibraryBasePresenter19SubfilterMonomerSetERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000281bac	mov	x0, x21
0000000000281bb0	bl	__ZNSt3__16vectorIN5boost10shared_ptrI18cceMonomerTemplateEENS_9allocatorIS4_EEE13__vdeallocateEv
0000000000281bb4	ldr	q0, [x22]
0000000000281bb8	str	q0, [x20, #0x100]
0000000000281bbc	ldr	x8, [sp, #0x140]
0000000000281bc0	str	x8, [x20, #0x110]
0000000000281bc4	stp	xzr, xzr, [sp, #0x130]
0000000000281bc8	str	xzr, [sp, #0x140]
0000000000281bcc	str	x24, [sp, #0x118]
0000000000281bd0	add	x0, sp, #0x118
0000000000281bd4	bl	__ZNSt3__16vectorIN5boost10shared_ptrI18cceMonomerTemplateEENS_9allocatorIS4_EEE16__destroy_vectorclB8ue170006Ev
0000000000281bd8	ldp	x9, x8, [x20, #0x100]
0000000000281bdc	cmp	x9, x8
0000000000281be0	b.eq	0x281c00
0000000000281be4	ldr	x10, [x9]
0000000000281be8	cmp	x10, x23
0000000000281bec	b.eq	0x281c00
0000000000281bf0	add	x9, x9, #0x10
0000000000281bf4	cmp	x9, x8
0000000000281bf8	b.ne	0x281be4
0000000000281bfc	mov	x9, x8
0000000000281c00	cmp	x9, x8
0000000000281c04	b.ne	0x281c20
0000000000281c08	ldp	x8, x9, [x20, #0xd0]
0000000000281c0c	stp	xzr, xzr, [x20, #0xd0]
0000000000281c10	add	x10, sp, #0x130
0000000000281c14	add	x0, x10, #0x8
0000000000281c18	stp	x8, x9, [sp, #0x130]
0000000000281c1c	bl	__ZN5boost6detail12shared_countD2Ev
0000000000281c20	ldr	x0, [x20, #0x120]
0000000000281c24	mov	x1, x21
0000000000281c28	bl	__ZN5boost8signals26detail11signal_implIFvRKNSt3__16vectorINS_10shared_ptrI18cceMonomerTemplateEENS3_9allocatorIS7_EEEEENS0_19optional_last_valueIvEEiNS3_4lessIiEENS_8functionISD_EENSI_IFvRKNS0_10connectionESC_EEENS0_5mutexEEclESC_
0000000000281c2c	add	x20, sp, #0x28
0000000000281c30	add	x0, x20, #0xa0
0000000000281c34	bl	__ZN5boost6detail12shared_countD2Ev
0000000000281c38	add	x0, x20, #0x90
0000000000281c3c	bl	__ZN5boost6detail12shared_countD2Ev
0000000000281c40	add	x0, x20, #0x80
0000000000281c44	bl	__ZN5boost6detail12shared_countD2Ev
0000000000281c48	add	x0, x20, #0x68
0000000000281c4c	bl	__ZN5boost6detail12shared_countD2Ev
0000000000281c50	add	x8, x20, #0x48
0000000000281c54	str	x8, [sp, #0x130]
0000000000281c58	add	x0, sp, #0x130
0000000000281c5c	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
0000000000281c60	ldrsb	w8, [sp, #0x6f]
0000000000281c64	tbz	w8, #0x1f, 0x281c70
0000000000281c68	ldr	x0, [sp, #0x58]
0000000000281c6c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000281c70	ldrsb	w8, [sp, #0x57]
0000000000281c74	tbz	w8, #0x1f, 0x281c80
0000000000281c78	ldr	x0, [sp, #0x40]
0000000000281c7c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000281c80	mov	x0, x19
0000000000281c84	bl	__ZN5boost6detail12shared_countD2Ev
0000000000281c88	add	sp, sp, #0x250
0000000000281c8c	ldp	x29, x30, [sp, #0x50]
0000000000281c90	ldp	x20, x19, [sp, #0x40]
0000000000281c94	ldp	x22, x21, [sp, #0x30]
0000000000281c98	ldp	x24, x23, [sp, #0x20]
0000000000281c9c	ldp	x26, x25, [sp, #0x10]
0000000000281ca0	ldp	x28, x27, [sp], #0x60
0000000000281ca4	ret
0000000000281ca8	b	0x281cc4
0000000000281cac	mov	x20, x0
0000000000281cb0	b	0x281d10
0000000000281cb4	mov	x20, x0
0000000000281cb8	b	0x281d18
0000000000281cbc	b	0x281cc4
0000000000281cc0	b	0x281cc4
0000000000281cc4	mov	x20, x0
0000000000281cc8	b	0x281d24
0000000000281ccc	mov	x20, x0
0000000000281cd0	b	0x281d2c
0000000000281cd4	mov	x20, x0
0000000000281cd8	ldrsb	w8, [sp, #0x10f]
; ... (truncated 24 instructions)
```

### `MonomerLibraryViewerDialogPresenter::CopyOrMoveSelectedMonomer()`

- **符号原名**：`__ZN35MonomerLibraryViewerDialogPresenter25CopyOrMoveSelectedMonomerEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：213 行

```asm
00000000002823d0	sub	sp, sp, #0xd0
00000000002823d4	stp	x22, x21, [sp, #0xa0]
00000000002823d8	stp	x20, x19, [sp, #0xb0]
00000000002823dc	stp	x29, x30, [sp, #0xc0]
00000000002823e0	add	x29, sp, #0xc0
00000000002823e4	mov	x19, x0
00000000002823e8	mov	x8, sp
00000000002823ec	add	x21, x8, #0x8
00000000002823f0	ldp	x1, x8, [x0, #0xd0]
00000000002823f4	stp	x1, x8, [sp]
00000000002823f8	cbz	x8, 0x282408
00000000002823fc	add	x8, x8, #0x8
0000000000282400	mov	w9, #0x1
0000000000282404	ldadd	w9, w8, [x8]
0000000000282408	mov	x0, x19
000000000028240c	bl	__ZNK35MonomerLibraryViewerDialogPresenter18ValidateBeforeCopyERK18cceMonomerTemplate
0000000000282410	mov	x0, x21
0000000000282414	bl	__ZN5boost6detail12shared_countD2Ev
0000000000282418	bl	__ZN17LocatableServiceTI17cceMonomerManagerE10GetServiceEv
000000000028241c	mov	x20, x0
0000000000282420	ldrsb	w8, [x19, #0xff]
0000000000282424	tbnz	w8, #0x1f, 0x282440
0000000000282428	add	x8, x19, #0xe8
000000000028242c	ldr	q0, [x8]
0000000000282430	str	q0, [sp]
0000000000282434	ldr	x8, [x8, #0x10]
0000000000282438	str	x8, [sp, #0x10]
000000000028243c	b	0x28244c
0000000000282440	ldp	x1, x2, [x19, #0xe8]
0000000000282444	mov	x0, sp
0000000000282448	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
000000000028244c	sub	x8, x29, #0x30
0000000000282450	mov	x1, sp
0000000000282454	mov	x0, x20
0000000000282458	bl	0x574d5c ; symbol stub for: __ZNK17cceMonomerManager10GetLibraryERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000028245c	ldrsb	w8, [sp, #0x17]
0000000000282460	tbz	w8, #0x1f, 0x28246c
0000000000282464	ldr	x0, [sp]
0000000000282468	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000028246c	ldur	x0, [x29, #-0x30]
0000000000282470	mov	x8, sp
0000000000282474	add	x21, x8, #0x8
0000000000282478	ldp	x1, x8, [x19, #0xd0]
000000000028247c	stp	x1, x8, [sp]
0000000000282480	cbz	x8, 0x282490
0000000000282484	add	x8, x8, #0x8
0000000000282488	mov	w9, #0x1
000000000028248c	ldadd	w9, w8, [x8]
0000000000282490	sub	x20, x29, #0x40
0000000000282494	sub	x8, x29, #0x40
0000000000282498	bl	0x573ca0 ; symbol stub for: __ZN17cceMonomerLibrary18AddMonomerTemplateERK18cceMonomerTemplate
000000000028249c	add	x0, x20, #0x8
00000000002824a0	bl	__ZN5boost6detail12shared_countD2Ev
00000000002824a4	mov	x0, x21
00000000002824a8	bl	__ZN5boost6detail12shared_countD2Ev
00000000002824ac	mov	x0, x19
00000000002824b0	bl	__ZNK27MonomerLibraryBasePresenter39IsCurrentMonomerLibraryDocumentSpecificEv
00000000002824b4	tbnz	w0, #0x0, 0x2824c4
00000000002824b8	ldr	w8, [x19, #0xe0]
00000000002824bc	cmp	w8, #0x1
00000000002824c0	b.ne	0x2825a4
00000000002824c4	bl	__ZN17LocatableServiceTI17cceMonomerManagerE10GetServiceEv
00000000002824c8	mov	x20, x0
00000000002824cc	ldrsb	w8, [x19, #0x37]
00000000002824d0	tbnz	w8, #0x1f, 0x2824ec
00000000002824d4	add	x8, x19, #0x20
00000000002824d8	ldr	q0, [x8]
00000000002824dc	str	q0, [sp]
00000000002824e0	ldr	x8, [x8, #0x10]
00000000002824e4	str	x8, [sp, #0x10]
00000000002824e8	b	0x2824f8
00000000002824ec	ldp	x1, x2, [x19, #0x20]
00000000002824f0	mov	x0, sp
00000000002824f4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000002824f8	sub	x8, x29, #0x50
00000000002824fc	mov	x1, sp
0000000000282500	mov	x0, x20
0000000000282504	bl	0x574d5c ; symbol stub for: __ZNK17cceMonomerManager10GetLibraryERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000282508	ldrsb	w8, [sp, #0x17]
000000000028250c	tbz	w8, #0x1f, 0x282518
0000000000282510	ldr	x0, [sp]
0000000000282514	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000282518	ldur	x20, [x29, #-0x50]
000000000028251c	add	x8, sp, #0x60
0000000000282520	add	x21, x8, #0x8
0000000000282524	ldp	x0, x8, [x19, #0xd0]
0000000000282528	stp	x0, x8, [sp, #0x60]
000000000028252c	cbz	x8, 0x28253c
0000000000282530	add	x8, x8, #0x8
0000000000282534	mov	w9, #0x1
0000000000282538	ldadd	w9, w8, [x8]
000000000028253c	mov	x8, sp
0000000000282540	bl	0x574ea0 ; symbol stub for: __ZNK18cceMonomerTemplate19GetUniqueIdentifierEv
0000000000282544	ldr	x8, [x20]
0000000000282548	ldr	x8, [x8, #0x40]
000000000028254c	mov	x1, sp
0000000000282550	mov	x0, x20
0000000000282554	blr	x8
0000000000282558	ldrsb	w8, [sp, #0x57]
000000000028255c	tbz	w8, #0x1f, 0x282568
0000000000282560	ldr	x0, [sp, #0x40]
0000000000282564	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000282568	ldrsb	w8, [sp, #0x2f]
000000000028256c	tbz	w8, #0x1f, 0x282578
0000000000282570	ldr	x0, [sp, #0x18]
0000000000282574	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000282578	ldrsb	w8, [sp, #0x17]
000000000028257c	tbz	w8, #0x1f, 0x282588
0000000000282580	ldr	x0, [sp]
0000000000282584	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000282588	mov	x0, x21
000000000028258c	bl	__ZN5boost6detail12shared_countD2Ev
0000000000282590	mov	x0, x19
0000000000282594	bl	__ZN35MonomerLibraryViewerDialogPresenter14FilterMonomersEv
0000000000282598	sub	x8, x29, #0x50
000000000028259c	add	x0, x8, #0x8
00000000002825a0	bl	__ZN5boost6detail12shared_countD2Ev
00000000002825a4	sub	x8, x29, #0x30
00000000002825a8	add	x0, x8, #0x8
00000000002825ac	bl	__ZN5boost6detail12shared_countD2Ev
00000000002825b0	ldp	x29, x30, [sp, #0xc0]
00000000002825b4	ldp	x20, x19, [sp, #0xb0]
00000000002825b8	ldp	x22, x21, [sp, #0xa0]
00000000002825bc	add	sp, sp, #0xd0
00000000002825c0	ret
00000000002825c4	b	0x282628
00000000002825c8	b	0x282708
00000000002825cc	mov	x19, x1
00000000002825d0	mov	x20, x0
00000000002825d4	b	0x2825fc
00000000002825d8	mov	x19, x1
00000000002825dc	mov	x20, x0
00000000002825e0	mov	x0, sp
00000000002825e4	bl	__ZN20cceMonomerIdentifierD1Ev
00000000002825e8	b	0x2825f4
00000000002825ec	mov	x19, x1
00000000002825f0	mov	x20, x0
00000000002825f4	mov	x0, x21
00000000002825f8	bl	__ZN5boost6detail12shared_countD2Ev
00000000002825fc	sub	x8, x29, #0x50
0000000000282600	add	x0, x8, #0x8
0000000000282604	b	0x282640
0000000000282608	mov	x19, x1
000000000028260c	mov	x20, x0
0000000000282610	ldrsb	w8, [sp, #0x17]
0000000000282614	tbz	w8, #0x1f, 0x282644
0000000000282618	ldr	x0, [sp]
000000000028261c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000282620	b	0x282644
0000000000282624	b	0x282628
0000000000282628	mov	x19, x1
000000000028262c	mov	x20, x0
0000000000282630	b	0x282644
0000000000282634	mov	x19, x1
0000000000282638	mov	x20, x0
000000000028263c	mov	x0, x21
0000000000282640	bl	__ZN5boost6detail12shared_countD2Ev
0000000000282644	sub	x8, x29, #0x30
0000000000282648	add	x0, x8, #0x8
000000000028264c	bl	__ZN5boost6detail12shared_countD2Ev
0000000000282650	mov	x0, x20
0000000000282654	bl	0x5759f8 ; symbol stub for: ___cxa_begin_catch
0000000000282658	cmp	w19, #0x2
000000000028265c	b.ne	0x282680
0000000000282660	mov	x8, sp
0000000000282664	bl	__ZN14AlertPresenter26AlertPresenterForExceptionERKSt9exception
0000000000282668	mov	x0, sp
000000000028266c	mov	w1, #0x0
0000000000282670	bl	__ZN14AlertPresenter9SetIconIDEs
0000000000282674	mov	x0, sp
0000000000282678	bl	__ZNK14AlertPresenter7PresentEv
000000000028267c	b	0x28269c
0000000000282680	mov	x8, sp
0000000000282684	bl	__ZN14AlertPresenter29AlertPresenterForUnknownErrorEv
0000000000282688	mov	x0, sp
000000000028268c	mov	w1, #0x0
0000000000282690	bl	__ZN14AlertPresenter9SetIconIDEs
0000000000282694	mov	x0, sp
0000000000282698	bl	__ZNK14AlertPresenter7PresentEv
000000000028269c	mov	x0, sp
00000000002826a0	bl	__ZN14AlertPresenterD1Ev
00000000002826a4	bl	0x575a04 ; symbol stub for: ___cxa_end_catch
00000000002826a8	b	0x2825b0
00000000002826ac	mov	x19, x0
00000000002826b0	b	0x2826c8
00000000002826b4	mov	x19, x0
00000000002826b8	b	0x2826dc
00000000002826bc	mov	x19, x0
00000000002826c0	mov	x0, sp
00000000002826c4	bl	__ZN14AlertPresenterD1Ev
00000000002826c8	bl	0x575a04 ; symbol stub for: ___cxa_end_catch
00000000002826cc	b	0x2826e0
00000000002826d0	mov	x19, x0
00000000002826d4	mov	x0, sp
00000000002826d8	bl	__ZN14AlertPresenterD1Ev
00000000002826dc	bl	0x575a04 ; symbol stub for: ___cxa_end_catch
00000000002826e0	mov	x0, x19
00000000002826e4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
00000000002826e8	bl	___clang_call_terminate
00000000002826ec	mov	x19, x1
00000000002826f0	mov	x20, x0
00000000002826f4	ldrsb	w8, [sp, #0x17]
00000000002826f8	tbz	w8, #0x1f, 0x282650
00000000002826fc	ldr	x0, [sp]
0000000000282700	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000282704	b	0x282650
0000000000282708	mov	x19, x1
000000000028270c	mov	x20, x0
0000000000282710	b	0x282650
0000000000282714	mov	x19, x1
0000000000282718	mov	x20, x0
000000000028271c	mov	x0, x21
0000000000282720	b	0x28264c
```

### `MonomerLibraryViewerDialogPresenter::ValidateBeforeCopy(cceMonomerTemplate const&) const`

- **符号原名**：`__ZNK35MonomerLibraryViewerDialogPresenter18ValidateBeforeCopyERK18cceMonomerTemplate`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：197 行

```asm
0000000000282724	sub	sp, sp, #0x80
0000000000282728	stp	x22, x21, [sp, #0x50]
000000000028272c	stp	x20, x19, [sp, #0x60]
0000000000282730	stp	x29, x30, [sp, #0x70]
0000000000282734	add	x29, sp, #0x70
0000000000282738	mov	x19, x1
000000000028273c	mov	x20, x0
0000000000282740	adrp	x1, 934 ; 0x628000
0000000000282744	add	x1, x1, #0x36c ; literal pool for: "Error saving the monomer\n"
0000000000282748	add	x0, sp, #0x38
000000000028274c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000282750	mov	x0, x19
0000000000282754	bl	0x574e34 ; symbol stub for: __ZNK18cceMonomerTemplate12IsDeprecatedEv
0000000000282758	cbnz	w0, 0x282904
000000000028275c	add	x8, sp, #0x20
0000000000282760	mov	x0, x20
0000000000282764	bl	__ZNK27MonomerLibraryBasePresenter24GetCurrentMonomerLibraryEv
0000000000282768	ldrb	w9, [sp, #0x37]
000000000028276c	sxtb	w8, w9
0000000000282770	ldr	x10, [sp, #0x28]
0000000000282774	cmp	w8, #0x0
0000000000282778	csel	x9, x10, x9, lt
000000000028277c	cbz	x9, 0x2827a8
0000000000282780	bl	__ZN17LocatableServiceTI17cceMonomerManagerE10GetServiceEv
0000000000282784	mov	x21, x0
0000000000282788	ldrsb	w8, [x20, #0x37]
000000000028278c	tbnz	w8, #0x1f, 0x2827b4
0000000000282790	add	x8, x20, #0x20
0000000000282794	ldr	q0, [x8]
0000000000282798	str	q0, [sp]
000000000028279c	ldr	x8, [x8, #0x10]
00000000002827a0	str	x8, [sp, #0x10]
00000000002827a4	b	0x2827c0
00000000002827a8	mov	w21, #0x1
00000000002827ac	tbz	w8, #0x7, 0x2827f0
00000000002827b0	b	0x2827e8
00000000002827b4	ldp	x1, x2, [x20, #0x20]
00000000002827b8	mov	x0, sp
00000000002827bc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000002827c0	mov	x1, sp
00000000002827c4	mov	x0, x21
00000000002827c8	bl	0x574d68 ; symbol stub for: __ZNK17cceMonomerManager13LibraryExistsERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000002827cc	eor	w21, w0, #0x1
00000000002827d0	ldrsb	w8, [sp, #0x17]
00000000002827d4	tbz	w8, #0x1f, 0x2827e0
00000000002827d8	ldr	x0, [sp]
00000000002827dc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002827e0	ldrb	w8, [sp, #0x37]
00000000002827e4	tbz	w8, #0x7, 0x2827f0
00000000002827e8	ldr	x0, [sp, #0x20]
00000000002827ec	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002827f0	cbnz	w21, 0x282938
00000000002827f4	ldrsb	w8, [x20, #0xff]
00000000002827f8	tbnz	w8, #0x1f, 0x282814
00000000002827fc	add	x8, x20, #0xe8
0000000000282800	ldr	q0, [x8]
0000000000282804	str	q0, [sp, #0x20]
0000000000282808	ldr	x8, [x8, #0x10]
000000000028280c	str	x8, [sp, #0x30]
0000000000282810	b	0x282820
0000000000282814	ldp	x1, x2, [x20, #0xe8]
0000000000282818	add	x0, sp, #0x20
000000000028281c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
0000000000282820	ldrsb	w8, [sp, #0x37]
0000000000282824	tbnz	w8, #0x1f, 0x282864
0000000000282828	cbz	w8, 0x282870
000000000028282c	ldr	x0, [x20, #0x60]
0000000000282830	cbz	x0, 0x2828b4
0000000000282834	mov	x1, x19
0000000000282838	bl	0x574d2c ; symbol stub for: __ZNK17cceMonomerLibrary15ContainsMonomerERK18cceMonomerTemplate
000000000028283c	tbz	w0, #0x0, 0x2828b4
0000000000282840	ldrsb	w8, [sp, #0x4f]
0000000000282844	tbz	w8, #0x1f, 0x282850
0000000000282848	ldr	x0, [sp, #0x38]
000000000028284c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000282850	ldp	x29, x30, [sp, #0x70]
0000000000282854	ldp	x20, x19, [sp, #0x60]
0000000000282858	ldp	x22, x21, [sp, #0x50]
000000000028285c	add	sp, sp, #0x80
0000000000282860	ret
0000000000282864	ldp	x0, x21, [sp, #0x20]
0000000000282868	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000028286c	cbnz	x21, 0x28282c
0000000000282870	adrp	x1, 934 ; 0x628000
0000000000282874	add	x1, x1, #0x3d8 ; literal pool for: "The destination database does not exist"
0000000000282878	add	x8, sp, #0x20
000000000028287c	add	x0, sp, #0x38
0000000000282880	bl	__ZNSt3__1plB8ue170006IcNS_11char_traitsIcEENS_9allocatorIcEEEENS_12basic_stringIT_T0_T1_EERKS9_PKS6_
0000000000282884	mov	w0, #0x10
0000000000282888	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
000000000028288c	mov	x20, x0
0000000000282890	add	x1, sp, #0x20
0000000000282894	bl	0x5753f8 ; symbol stub for: __ZNSt13runtime_errorC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000282898	adrp	x1, 1016 ; 0x67a000
000000000028289c	ldr	x1, [x1, #0x968] ; literal pool symbol address: __ZTISt13runtime_error
00000000002828a0	adrp	x2, 1016 ; 0x67a000
00000000002828a4	ldr	x2, [x2, #0x2e8] ; literal pool symbol address: __ZNSt13runtime_errorD1Ev
00000000002828a8	mov	x0, x20
00000000002828ac	bl	0x575a58 ; symbol stub for: ___cxa_throw
00000000002828b0	b	0x282984
00000000002828b4	mov	w0, #0x10
00000000002828b8	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
00000000002828bc	mov	x20, x0
00000000002828c0	adrp	x1, 934 ; 0x628000
00000000002828c4	add	x1, x1, #0x400 ; literal pool for: "A monomer must be selected before it can be moved"
00000000002828c8	add	x8, sp, #0x20
00000000002828cc	add	x0, sp, #0x38
00000000002828d0	bl	__ZNSt3__1plB8ue170006IcNS_11char_traitsIcEENS_9allocatorIcEEEENS_12basic_stringIT_T0_T1_EERKS9_PKS6_
00000000002828d4	mov	w21, #0x1
00000000002828d8	add	x1, sp, #0x20
00000000002828dc	mov	x0, x20
00000000002828e0	bl	0x5753f8 ; symbol stub for: __ZNSt13runtime_errorC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000002828e4	mov	w21, #0x0
00000000002828e8	adrp	x1, 1016 ; 0x67a000
00000000002828ec	ldr	x1, [x1, #0x968] ; literal pool symbol address: __ZTISt13runtime_error
00000000002828f0	adrp	x2, 1016 ; 0x67a000
00000000002828f4	ldr	x2, [x2, #0x2e8] ; literal pool symbol address: __ZNSt13runtime_errorD1Ev
00000000002828f8	mov	x0, x20
00000000002828fc	bl	0x575a58 ; symbol stub for: ___cxa_throw
0000000000282900	b	0x282984
0000000000282904	mov	w0, #0x10
0000000000282908	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
000000000028290c	mov	x20, x0
0000000000282910	adrp	x1, 934 ; 0x628000
0000000000282914	add	x1, x1, #0x386 ; literal pool for: "A deprecated monomer cannot be moved or copied"
0000000000282918	bl	0x5753ec ; symbol stub for: __ZNSt13runtime_errorC1EPKc
000000000028291c	adrp	x1, 1016 ; 0x67a000
0000000000282920	ldr	x1, [x1, #0x968] ; literal pool symbol address: __ZTISt13runtime_error
0000000000282924	adrp	x2, 1016 ; 0x67a000
0000000000282928	ldr	x2, [x2, #0x2e8] ; literal pool symbol address: __ZNSt13runtime_errorD1Ev
000000000028292c	mov	x0, x20
0000000000282930	bl	0x575a58 ; symbol stub for: ___cxa_throw
0000000000282934	b	0x282984
0000000000282938	mov	w0, #0x10
000000000028293c	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
0000000000282940	mov	x20, x0
0000000000282944	adrp	x1, 934 ; 0x628000
0000000000282948	add	x1, x1, #0x3b5 ; literal pool for: "The source database does not exist"
000000000028294c	add	x8, sp, #0x20
0000000000282950	add	x0, sp, #0x38
0000000000282954	bl	__ZNSt3__1plB8ue170006IcNS_11char_traitsIcEENS_9allocatorIcEEEENS_12basic_stringIT_T0_T1_EERKS9_PKS6_
0000000000282958	mov	w21, #0x1
000000000028295c	add	x1, sp, #0x20
0000000000282960	mov	x0, x20
0000000000282964	bl	0x5753f8 ; symbol stub for: __ZNSt13runtime_errorC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000282968	mov	w21, #0x0
000000000028296c	adrp	x1, 1016 ; 0x67a000
0000000000282970	ldr	x1, [x1, #0x968] ; literal pool symbol address: __ZTISt13runtime_error
0000000000282974	adrp	x2, 1016 ; 0x67a000
0000000000282978	ldr	x2, [x2, #0x2e8] ; literal pool symbol address: __ZNSt13runtime_errorD1Ev
000000000028297c	mov	x0, x20
0000000000282980	bl	0x575a58 ; symbol stub for: ___cxa_throw
0000000000282984	brk	#0x1
0000000000282988	b	0x2829cc
000000000028298c	b	0x2829cc
0000000000282990	mov	x19, x0
0000000000282994	mov	x0, x20
0000000000282998	bl	0x575a10 ; symbol stub for: ___cxa_free_exception
000000000028299c	b	0x2829d0
00000000002829a0	b	0x282a1c
00000000002829a4	b	0x282a1c
00000000002829a8	b	0x2829e4
00000000002829ac	b	0x282a08
00000000002829b0	b	0x282a08
00000000002829b4	mov	x19, x0
00000000002829b8	ldrsb	w8, [sp, #0x17]
00000000002829bc	tbz	w8, #0x1f, 0x2829d0
00000000002829c0	ldr	x0, [sp]
00000000002829c4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002829c8	b	0x2829d0
00000000002829cc	mov	x19, x0
00000000002829d0	ldrsb	w8, [sp, #0x37]
00000000002829d4	tbz	w8, #0x1f, 0x282a20
00000000002829d8	ldr	x0, [sp, #0x20]
00000000002829dc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002829e0	b	0x282a20
00000000002829e4	mov	x19, x0
00000000002829e8	ldrsb	w8, [sp, #0x37]
00000000002829ec	tbz	w8, #0x1f, 0x282a00
00000000002829f0	ldr	x0, [sp, #0x20]
00000000002829f4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002829f8	tbnz	w21, #0x0, 0x282a0c
00000000002829fc	b	0x282a20
0000000000282a00	cbnz	w21, 0x282a0c
0000000000282a04	b	0x282a20
0000000000282a08	mov	x19, x0
0000000000282a0c	mov	x0, x20
0000000000282a10	bl	0x575a10 ; symbol stub for: ___cxa_free_exception
0000000000282a14	b	0x282a20
0000000000282a18	b	0x282a1c
0000000000282a1c	mov	x19, x0
0000000000282a20	ldrsb	w8, [sp, #0x4f]
0000000000282a24	tbz	w8, #0x1f, 0x282a30
0000000000282a28	ldr	x0, [sp, #0x38]
0000000000282a2c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000282a30	mov	x0, x19
0000000000282a34	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `MonomerLibraryViewerDialogPresenter::GetPolymerTypeHavingMostMonomers()`

- **符号原名**：`__ZN35MonomerLibraryViewerDialogPresenter32GetPolymerTypeHavingMostMonomersEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：132 行

```asm
0000000000282cf8	sub	sp, sp, #0x70
0000000000282cfc	stp	x20, x19, [sp, #0x50]
0000000000282d00	stp	x29, x30, [sp, #0x60]
0000000000282d04	add	x29, sp, #0x60
0000000000282d08	mov	x19, x0
0000000000282d0c	add	x8, sp, #0x30
0000000000282d10	stp	xzr, xzr, [sp, #0x38]
0000000000282d14	add	x8, x8, #0x8
0000000000282d18	str	x8, [sp, #0x30]
0000000000282d1c	mov	w20, #0x4
0000000000282d20	add	x8, sp, #0x8
0000000000282d24	mov	w1, #0x4
0000000000282d28	mov	w2, #0x2
0000000000282d2c	bl	__ZN27MonomerLibraryBasePresenter16FilterMonomerSetE14ccePolymerType14cceMonomerType
0000000000282d30	ldp	x9, x8, [sp, #0x8]
0000000000282d34	sub	x8, x8, x9
0000000000282d38	asr	x8, x8, #4
0000000000282d3c	str	x8, [sp, #0x20]
0000000000282d40	str	w20, [sp, #0x28]
0000000000282d44	add	x0, sp, #0x30
0000000000282d48	add	x1, sp, #0x20
0000000000282d4c	add	x2, sp, #0x20
0000000000282d50	bl	__ZNSt3__16__treeINS_12__value_typeIm14ccePolymerTypeEENS_19__map_value_compareImS3_NS_7greaterImEELb1EEENS_9allocatorIS3_EEE25__emplace_unique_key_argsImJNS_4pairImS2_EEEEENSC_INS_15__tree_iteratorIS3_PNS_11__tree_nodeIS3_PvEElEEbEERKT_DpOT0_
0000000000282d54	add	x8, sp, #0x8
0000000000282d58	stur	x8, [x29, #-0x18]
0000000000282d5c	sub	x0, x29, #0x18
0000000000282d60	bl	__ZNSt3__16vectorIN5boost10shared_ptrI18cceMonomerTemplateEENS_9allocatorIS4_EEE16__destroy_vectorclB8ue170006Ev
0000000000282d64	mov	w20, #0x8
0000000000282d68	add	x8, sp, #0x8
0000000000282d6c	mov	x0, x19
0000000000282d70	mov	w1, #0x8
0000000000282d74	mov	w2, #0x7
0000000000282d78	bl	__ZN27MonomerLibraryBasePresenter16FilterMonomerSetE14ccePolymerType14cceMonomerType
0000000000282d7c	ldp	x9, x8, [sp, #0x8]
0000000000282d80	sub	x8, x8, x9
0000000000282d84	asr	x8, x8, #4
0000000000282d88	str	x8, [sp, #0x20]
0000000000282d8c	str	w20, [sp, #0x28]
0000000000282d90	add	x0, sp, #0x30
0000000000282d94	add	x1, sp, #0x20
0000000000282d98	add	x2, sp, #0x20
0000000000282d9c	bl	__ZNSt3__16__treeINS_12__value_typeIm14ccePolymerTypeEENS_19__map_value_compareImS3_NS_7greaterImEELb1EEENS_9allocatorIS3_EEE25__emplace_unique_key_argsImJNS_4pairImS2_EEEEENSC_INS_15__tree_iteratorIS3_PNS_11__tree_nodeIS3_PvEElEEbEERKT_DpOT0_
0000000000282da0	add	x8, sp, #0x8
0000000000282da4	stur	x8, [x29, #-0x18]
0000000000282da8	sub	x0, x29, #0x18
0000000000282dac	bl	__ZNSt3__16vectorIN5boost10shared_ptrI18cceMonomerTemplateEENS_9allocatorIS4_EEE16__destroy_vectorclB8ue170006Ev
0000000000282db0	mov	w20, #0x10
0000000000282db4	add	x8, sp, #0x8
0000000000282db8	mov	x0, x19
0000000000282dbc	mov	w1, #0x10
0000000000282dc0	mov	w2, #0x7
0000000000282dc4	bl	__ZN27MonomerLibraryBasePresenter16FilterMonomerSetE14ccePolymerType14cceMonomerType
0000000000282dc8	ldp	x9, x8, [sp, #0x8]
0000000000282dcc	sub	x8, x8, x9
0000000000282dd0	asr	x8, x8, #4
0000000000282dd4	str	x8, [sp, #0x20]
0000000000282dd8	str	w20, [sp, #0x28]
0000000000282ddc	add	x0, sp, #0x30
0000000000282de0	add	x1, sp, #0x20
0000000000282de4	add	x2, sp, #0x20
0000000000282de8	bl	__ZNSt3__16__treeINS_12__value_typeIm14ccePolymerTypeEENS_19__map_value_compareImS3_NS_7greaterImEELb1EEENS_9allocatorIS3_EEE25__emplace_unique_key_argsImJNS_4pairImS2_EEEEENSC_INS_15__tree_iteratorIS3_PNS_11__tree_nodeIS3_PvEElEEbEERKT_DpOT0_
0000000000282dec	add	x8, sp, #0x8
0000000000282df0	stur	x8, [x29, #-0x18]
0000000000282df4	sub	x0, x29, #0x18
0000000000282df8	bl	__ZNSt3__16vectorIN5boost10shared_ptrI18cceMonomerTemplateEENS_9allocatorIS4_EEE16__destroy_vectorclB8ue170006Ev
0000000000282dfc	mov	w20, #0x20
0000000000282e00	add	x8, sp, #0x8
0000000000282e04	mov	x0, x19
0000000000282e08	mov	w1, #0x20
0000000000282e0c	mov	w2, #0x7
0000000000282e10	bl	__ZN27MonomerLibraryBasePresenter16FilterMonomerSetE14ccePolymerType14cceMonomerType
0000000000282e14	ldp	x9, x8, [sp, #0x8]
0000000000282e18	sub	x8, x8, x9
0000000000282e1c	asr	x8, x8, #4
0000000000282e20	str	x8, [sp, #0x20]
0000000000282e24	str	w20, [sp, #0x28]
0000000000282e28	add	x0, sp, #0x30
0000000000282e2c	add	x1, sp, #0x20
0000000000282e30	add	x2, sp, #0x20
0000000000282e34	bl	__ZNSt3__16__treeINS_12__value_typeIm14ccePolymerTypeEENS_19__map_value_compareImS3_NS_7greaterImEELb1EEENS_9allocatorIS3_EEE25__emplace_unique_key_argsImJNS_4pairImS2_EEEEENSC_INS_15__tree_iteratorIS3_PNS_11__tree_nodeIS3_PvEElEEbEERKT_DpOT0_
0000000000282e38	add	x8, sp, #0x8
0000000000282e3c	stur	x8, [x29, #-0x18]
0000000000282e40	sub	x0, x29, #0x18
0000000000282e44	bl	__ZNSt3__16vectorIN5boost10shared_ptrI18cceMonomerTemplateEENS_9allocatorIS4_EEE16__destroy_vectorclB8ue170006Ev
0000000000282e48	mov	w20, #0x1
0000000000282e4c	add	x8, sp, #0x8
0000000000282e50	mov	x0, x19
0000000000282e54	mov	w1, #0x1
0000000000282e58	mov	w2, #0x7
0000000000282e5c	bl	__ZN27MonomerLibraryBasePresenter16FilterMonomerSetE14ccePolymerType14cceMonomerType
0000000000282e60	ldp	x9, x8, [sp, #0x8]
0000000000282e64	sub	x8, x8, x9
0000000000282e68	asr	x8, x8, #4
0000000000282e6c	str	x8, [sp, #0x20]
0000000000282e70	str	w20, [sp, #0x28]
0000000000282e74	add	x0, sp, #0x30
0000000000282e78	add	x1, sp, #0x20
0000000000282e7c	add	x2, sp, #0x20
0000000000282e80	bl	__ZNSt3__16__treeINS_12__value_typeIm14ccePolymerTypeEENS_19__map_value_compareImS3_NS_7greaterImEELb1EEENS_9allocatorIS3_EEE25__emplace_unique_key_argsImJNS_4pairImS2_EEEEENSC_INS_15__tree_iteratorIS3_PNS_11__tree_nodeIS3_PvEElEEbEERKT_DpOT0_
0000000000282e84	add	x8, sp, #0x8
0000000000282e88	stur	x8, [x29, #-0x18]
0000000000282e8c	sub	x0, x29, #0x18
0000000000282e90	bl	__ZNSt3__16vectorIN5boost10shared_ptrI18cceMonomerTemplateEENS_9allocatorIS4_EEE16__destroy_vectorclB8ue170006Ev
0000000000282e94	ldp	x8, x1, [sp, #0x30]
0000000000282e98	ldr	w19, [x8, #0x28]
0000000000282e9c	add	x0, sp, #0x30
0000000000282ea0	bl	__ZNSt3__16__treeINS_12__value_typeIm14ccePolymerTypeEENS_19__map_value_compareImS3_NS_7greaterImEELb1EEENS_9allocatorIS3_EEE7destroyEPNS_11__tree_nodeIS3_PvEE
0000000000282ea4	mov	x0, x19
0000000000282ea8	ldp	x29, x30, [sp, #0x60]
0000000000282eac	ldp	x20, x19, [sp, #0x50]
0000000000282eb0	add	sp, sp, #0x70
0000000000282eb4	ret
0000000000282eb8	b	0x282ed8
0000000000282ebc	b	0x282ef0
0000000000282ec0	b	0x282ed8
0000000000282ec4	b	0x282ef0
0000000000282ec8	b	0x282ed8
0000000000282ecc	b	0x282ef0
0000000000282ed0	b	0x282ed8
0000000000282ed4	b	0x282ef0
0000000000282ed8	mov	x19, x0
0000000000282edc	add	x8, sp, #0x8
0000000000282ee0	stur	x8, [x29, #-0x18]
0000000000282ee4	sub	x0, x29, #0x18
0000000000282ee8	bl	__ZNSt3__16vectorIN5boost10shared_ptrI18cceMonomerTemplateEENS_9allocatorIS4_EEE16__destroy_vectorclB8ue170006Ev
0000000000282eec	b	0x282ef4
0000000000282ef0	mov	x19, x0
0000000000282ef4	ldr	x1, [sp, #0x38]
0000000000282ef8	add	x0, sp, #0x30
0000000000282efc	bl	__ZNSt3__16__treeINS_12__value_typeIm14ccePolymerTypeEENS_19__map_value_compareImS3_NS_7greaterImEELb1EEENS_9allocatorIS3_EEE7destroyEPNS_11__tree_nodeIS3_PvEE
0000000000282f00	mov	x0, x19
0000000000282f04	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `MonomerLibraryViewerDialogPresenter::GetPreviewDocument() const`

- **符号原名**：`__ZNK35MonomerLibraryViewerDialogPresenter18GetPreviewDocumentEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：118 行

```asm
0000000000282b20	sub	sp, sp, #0xa0
0000000000282b24	stp	x22, x21, [sp, #0x70]
0000000000282b28	stp	x20, x19, [sp, #0x80]
0000000000282b2c	stp	x29, x30, [sp, #0x90]
0000000000282b30	add	x29, sp, #0x90
0000000000282b34	mov	x20, x0
0000000000282b38	mov	x19, x8
0000000000282b3c	sub	x0, x29, #0x40
0000000000282b40	bl	__ZN24LocatableServiceRebinderI19AlertDisplayService25AlertDisplayServiceSilentEC2Ev
0000000000282b44	bl	__ZN15DocumentFactory16GetSharedFactoryEv
0000000000282b48	ldr	x8, [x0]
0000000000282b4c	ldr	x9, [x8, #0x10]
0000000000282b50	add	x8, sp, #0x8
0000000000282b54	mov	x1, #0x0
0000000000282b58	mov	x2, #0x0
0000000000282b5c	blr	x9
0000000000282b60	ldr	x21, [sp, #0x8]
0000000000282b64	str	x21, [x19]
0000000000282b68	cbz	x21, 0x282b8c
0000000000282b6c	mov	w0, #0x20
0000000000282b70	bl	0x5759bc ; symbol stub for: __Znwm
0000000000282b74	adrp	x8, 1045 ; 0x697000
0000000000282b78	add	x8, x8, #0xa68
0000000000282b7c	add	x8, x8, #0x10
0000000000282b80	stp	x8, xzr, [x0]
0000000000282b84	stp	xzr, x21, [x0, #0x10]
0000000000282b88	b	0x282b90
0000000000282b8c	mov	x0, #0x0
0000000000282b90	str	x0, [x19, #0x8]
0000000000282b94	add	x8, sp, #0x8
0000000000282b98	add	x21, x8, #0x8
0000000000282b9c	ldp	x0, x8, [x20, #0xd0]
0000000000282ba0	stp	x0, x8, [sp, #0x8]
0000000000282ba4	cbz	x8, 0x282bb4
0000000000282ba8	add	x8, x8, #0x8
0000000000282bac	mov	w9, #0x1
0000000000282bb0	ldadd	w9, w8, [x8]
0000000000282bb4	bl	0x574e40 ; symbol stub for: __ZNK18cceMonomerTemplate12IsExpandableEv
0000000000282bb8	mov	x22, x0
0000000000282bbc	mov	x0, x21
0000000000282bc0	bl	__ZN5boost6detail12shared_countD2Ev
0000000000282bc4	cbz	w22, 0x282c60
0000000000282bc8	add	x8, sp, #0x8
0000000000282bcc	add	x21, x8, #0x8
0000000000282bd0	ldp	x0, x8, [x20, #0xd0]
0000000000282bd4	stp	x0, x8, [sp, #0x8]
0000000000282bd8	cbz	x8, 0x282be8
0000000000282bdc	add	x8, x8, #0x8
0000000000282be0	mov	w9, #0x1
0000000000282be4	ldadd	w9, w8, [x8]
0000000000282be8	add	x8, sp, #0x38
0000000000282bec	bl	0x574ee8 ; symbol stub for: __ZNK18cceMonomerTemplate37GetCDXMLWithAttachmentPointsAsRGroupsEv
0000000000282bf0	mov	x0, x21
0000000000282bf4	bl	__ZN5boost6detail12shared_countD2Ev
0000000000282bf8	add	x0, sp, #0x8
0000000000282bfc	bl	__ZN12DataImporterC1Ev
0000000000282c00	add	x0, sp, #0x8
0000000000282c04	mov	w1, #0x784d
0000000000282c08	movk	w1, #0x4364, lsl #16
0000000000282c0c	bl	__ZN12DataImporter18SetSpecifiedFormatE14FinderFileType
0000000000282c10	add	x0, sp, #0x8
0000000000282c14	mov	w1, #0x0
0000000000282c18	bl	__ZN12DataImporter22SetFormatDetectionModeENS_19FormatDetectionModeE
0000000000282c1c	add	x0, sp, #0x8
0000000000282c20	mov	w1, #0x0
0000000000282c24	bl	__ZN12DataImporter18SetPastePreferenceE15PastePreference
0000000000282c28	ldr	x0, [x19]
0000000000282c2c	bl	__ZN12DocumentBase11GetMainPageEv
0000000000282c30	mov	x2, x0
0000000000282c34	add	x0, sp, #0x8
0000000000282c38	add	x1, sp, #0x38
0000000000282c3c	bl	__ZN12DataImporter6ImportERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEER4Page
0000000000282c40	ldrsb	w8, [sp, #0x1f]
0000000000282c44	tbz	w8, #0x1f, 0x282c50
0000000000282c48	ldr	x0, [sp, #0x8]
0000000000282c4c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000282c50	ldrsb	w8, [sp, #0x4f]
0000000000282c54	tbz	w8, #0x1f, 0x282c60
0000000000282c58	ldr	x0, [sp, #0x38]
0000000000282c5c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000282c60	sub	x0, x29, #0x40
0000000000282c64	bl	__ZN24LocatableServiceRebinderI19AlertDisplayService25AlertDisplayServiceSilentED2Ev
0000000000282c68	ldp	x29, x30, [sp, #0x90]
0000000000282c6c	ldp	x20, x19, [sp, #0x80]
0000000000282c70	ldp	x22, x21, [sp, #0x70]
0000000000282c74	add	sp, sp, #0xa0
0000000000282c78	ret
0000000000282c7c	mov	x20, x0
0000000000282c80	b	0x282cd0
0000000000282c84	b	0x282ca4
0000000000282c88	mov	x20, x0
0000000000282c8c	str	xzr, [sp, #0x8]
0000000000282c90	ldr	x8, [x21]
0000000000282c94	ldr	x8, [x8, #0x8]
0000000000282c98	mov	x0, x21
0000000000282c9c	blr	x8
0000000000282ca0	b	0x282ce8
0000000000282ca4	mov	x20, x0
0000000000282ca8	mov	x0, x21
0000000000282cac	bl	__ZN5boost6detail12shared_countD2Ev
0000000000282cb0	b	0x282ce0
0000000000282cb4	mov	x20, x0
0000000000282cb8	b	0x282ce8
0000000000282cbc	mov	x20, x0
0000000000282cc0	ldrsb	w8, [sp, #0x1f]
0000000000282cc4	tbz	w8, #0x1f, 0x282cd0
0000000000282cc8	ldr	x0, [sp, #0x8]
0000000000282ccc	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000282cd0	ldrsb	w8, [sp, #0x4f]
0000000000282cd4	tbz	w8, #0x1f, 0x282ce0
0000000000282cd8	ldr	x0, [sp, #0x38]
0000000000282cdc	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000282ce0	mov	x0, x19
0000000000282ce4	bl	__ZNSt3__110shared_ptrI11DocumentMacED2B8ue170006Ev
0000000000282ce8	sub	x0, x29, #0x40
0000000000282cec	bl	__ZN24LocatableServiceRebinderI19AlertDisplayService25AlertDisplayServiceSilentED2Ev
0000000000282cf0	mov	x0, x20
0000000000282cf4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `MonomerLibraryViewerDialogPresenter::IsCopyModeAllowed(MonomerLibraryViewerDialogPresenter::CopyMode) const`

- **符号原名**：`__ZNK35MonomerLibraryViewerDialogPresenter17IsCopyModeAllowedENS_8CopyModeE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：99 行

```asm
0000000000282244	sub	sp, sp, #0x70
0000000000282248	stp	x22, x21, [sp, #0x40]
000000000028224c	stp	x20, x19, [sp, #0x50]
0000000000282250	stp	x29, x30, [sp, #0x60]
0000000000282254	add	x29, sp, #0x60
0000000000282258	mov	x20, x1
000000000028225c	mov	x19, x0
0000000000282260	bl	__ZNK27MonomerLibraryBasePresenter39IsCurrentMonomerLibraryDocumentSpecificEv
0000000000282264	cbz	w20, 0x282298
0000000000282268	tbnz	w0, #0x0, 0x282374
000000000028226c	mov	x0, x19
0000000000282270	bl	__ZNK27MonomerLibraryBasePresenter31IsCurrentMonomerLibraryEditableEv
0000000000282274	cbz	w0, 0x282378
0000000000282278	ldrsb	w8, [x19, #0x37]
000000000028227c	tbnz	w8, #0x1f, 0x2822a4
0000000000282280	add	x8, x19, #0x20
0000000000282284	ldr	q0, [x8]
0000000000282288	str	q0, [sp, #0x20]
000000000028228c	ldr	x8, [x8, #0x10]
0000000000282290	str	x8, [sp, #0x30]
0000000000282294	b	0x2822b0
0000000000282298	tbz	w0, #0x0, 0x282374
000000000028229c	mov	w0, #0x0
00000000002822a0	b	0x282378
00000000002822a4	ldp	x1, x2, [x19, #0x20]
00000000002822a8	add	x0, sp, #0x20
00000000002822ac	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000002822b0	ldrsb	w8, [x19, #0xff]
00000000002822b4	tbnz	w8, #0x1f, 0x2822d0
00000000002822b8	add	x8, x19, #0xe8
00000000002822bc	ldr	q0, [x8]
00000000002822c0	str	q0, [sp]
00000000002822c4	ldr	x8, [x8, #0x10]
00000000002822c8	str	x8, [sp, #0x10]
00000000002822cc	b	0x2822dc
00000000002822d0	ldp	x1, x2, [x19, #0xe8]
00000000002822d4	mov	x0, sp
00000000002822d8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000002822dc	ldrb	w8, [sp, #0x37]
00000000002822e0	sxtb	w19, w8
00000000002822e4	ldr	x9, [sp, #0x28]
00000000002822e8	cmp	w19, #0x0
00000000002822ec	csel	x2, x9, x8, lt
00000000002822f0	ldrb	w9, [sp, #0x17]
00000000002822f4	sxtb	w20, w9
00000000002822f8	ldr	x10, [sp, #0x8]
00000000002822fc	cmp	w20, #0x0
0000000000282300	csel	x9, x10, x9, lt
0000000000282304	cmp	x2, x9
0000000000282308	b.ne	0x28234c
000000000028230c	ldr	x9, [sp]
0000000000282310	cmp	w20, #0x0
0000000000282314	mov	x10, sp
0000000000282318	csel	x1, x9, x10, lt
000000000028231c	tbnz	w19, #0x1f, 0x282358
0000000000282320	cbz	x2, 0x28238c
0000000000282324	sub	x8, x8, #0x1
0000000000282328	add	x9, sp, #0x20
000000000028232c	ldrb	w10, [x9], #0x1
0000000000282330	ldrb	w11, [x1], #0x1
0000000000282334	cmp	w10, w11
0000000000282338	cset	w21, eq
000000000028233c	ccmp	x8, #0x0, #0x4, eq
0000000000282340	sub	x8, x8, #0x1
0000000000282344	b.ne	0x28232c
0000000000282348	b	0x282368
000000000028234c	mov	w21, #0x0
0000000000282350	tbz	w20, #0x1f, 0x28236c
0000000000282354	b	0x282394
0000000000282358	ldr	x0, [sp, #0x20]
000000000028235c	bl	0x575e84 ; symbol stub for: _memcmp
0000000000282360	cmp	w0, #0x0
0000000000282364	cset	w21, eq
0000000000282368	tbnz	w20, #0x1f, 0x282394
000000000028236c	tbnz	w19, #0x7, 0x2823a4
0000000000282370	tbnz	w21, #0x0, 0x28229c
0000000000282374	mov	w0, #0x1
0000000000282378	ldp	x29, x30, [sp, #0x60]
000000000028237c	ldp	x20, x19, [sp, #0x50]
0000000000282380	ldp	x22, x21, [sp, #0x40]
0000000000282384	add	sp, sp, #0x70
0000000000282388	ret
000000000028238c	mov	w21, #0x1
0000000000282390	tbz	w20, #0x1f, 0x28236c
0000000000282394	ldr	x0, [sp]
0000000000282398	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000028239c	ldrb	w19, [sp, #0x37]
00000000002823a0	tbz	w19, #0x7, 0x282370
00000000002823a4	ldr	x0, [sp, #0x20]
00000000002823a8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002823ac	tbnz	w21, #0x0, 0x28229c
00000000002823b0	b	0x282374
00000000002823b4	mov	x19, x0
00000000002823b8	ldrsb	w8, [sp, #0x37]
00000000002823bc	tbz	w8, #0x1f, 0x2823c8
00000000002823c0	ldr	x0, [sp, #0x20]
00000000002823c4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002823c8	mov	x0, x19
00000000002823cc	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `MonomerLibraryViewerDialogPresenter::SetCurrentMonomerLibrary(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN35MonomerLibraryViewerDialogPresenter24SetCurrentMonomerLibraryERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：88 行

```asm
00000000002816e8	sub	sp, sp, #0xc0
00000000002816ec	stp	x24, x23, [sp, #0x80]
00000000002816f0	stp	x22, x21, [sp, #0x90]
00000000002816f4	stp	x20, x19, [sp, #0xa0]
00000000002816f8	stp	x29, x30, [sp, #0xb0]
00000000002816fc	add	x29, sp, #0xb0
0000000000281700	mov	x19, x0
0000000000281704	bl	__ZN27MonomerLibraryBasePresenter24SetCurrentMonomerLibraryERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000281708	add	x20, x19, #0x130
000000000028170c	mov	x0, x20
0000000000281710	bl	__ZNK5boost8signals210connection9connectedEv
0000000000281714	cbz	w0, 0x281720
0000000000281718	mov	x0, x20
000000000028171c	bl	__ZNK5boost8signals210connection10disconnectEv
0000000000281720	bl	__ZN17LocatableServiceTI17cceMonomerManagerE10GetServiceEv
0000000000281724	mov	x21, x0
0000000000281728	ldrsb	w8, [x19, #0x37]
000000000028172c	tbnz	w8, #0x1f, 0x281748
0000000000281730	add	x8, x19, #0x20
0000000000281734	ldr	q0, [x8]
0000000000281738	str	q0, [sp, #0x20]
000000000028173c	ldr	x8, [x8, #0x10]
0000000000281740	str	x8, [sp, #0x30]
0000000000281744	b	0x281754
0000000000281748	ldp	x1, x2, [x19, #0x20]
000000000028174c	add	x0, sp, #0x20
0000000000281750	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
0000000000281754	sub	x8, x29, #0x48
0000000000281758	add	x1, sp, #0x20
000000000028175c	mov	x0, x21
0000000000281760	bl	0x574d5c ; symbol stub for: __ZNK17cceMonomerManager10GetLibraryERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000281764	ldrsb	w8, [sp, #0x37]
0000000000281768	tbz	w8, #0x1f, 0x281774
000000000028176c	ldr	x0, [sp, #0x20]
0000000000281770	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000281774	ldur	x21, [x29, #-0x48]
0000000000281778	cbz	x21, 0x2817d8
000000000028177c	adrp	x8, 0 ; 0x281000
0000000000281780	add	x8, x8, #0x8f0
0000000000281784	stp	x8, xzr, [sp, #0x8]
0000000000281788	str	x19, [sp, #0x18]
000000000028178c	add	x0, sp, #0x20
0000000000281790	add	x1, sp, #0x8
0000000000281794	bl	__ZN5boost8signals24slotIFvN17cceMonomerLibrary10ChangeTypeENS_10shared_ptrIS2_EEENS_8functionIS6_EEEC2INS_3_bi6bind_tINSB_11unspecifiedENS_4_mfi2mfIM35MonomerLibraryViewerDialogPresenterFvS3_S5_EvSG_JS3_S5_EEENSB_4listIJNSB_5valueIPSG_EENS_3argILi1EEENSO_ILi2EEEEEEEEEERKT_
0000000000281798	add	x23, sp, #0x58
000000000028179c	add	x22, sp, #0x20
00000000002817a0	add	x8, sp, #0x58
00000000002817a4	add	x1, sp, #0x20
00000000002817a8	mov	x0, x21
00000000002817ac	bl	0x573cb8 ; symbol stub for: __ZN17cceMonomerLibrary27ConnectLibraryChangedSignalERKN5boost8signals24slotIFvNS_10ChangeTypeENS0_10shared_ptrIS_EEENS0_8functionIS6_EEEE
00000000002817b0	add	x1, sp, #0x58
00000000002817b4	mov	x0, x20
00000000002817b8	bl	__ZN5boost8signals217scoped_connectionaSEONS0_10connectionE
00000000002817bc	add	x0, x23, #0x8
00000000002817c0	bl	__ZN5boost6detail10weak_countD2Ev
00000000002817c4	add	x0, x22, #0x18
00000000002817c8	bl	__ZN5boost10function_nIvJN17cceMonomerLibrary10ChangeTypeENS_10shared_ptrIS1_EEEED2Ev
00000000002817cc	stur	x22, [x29, #-0x38]
00000000002817d0	sub	x0, x29, #0x38
00000000002817d4	bl	__ZNSt3__16vectorIN5boost7variantINS1_8weak_ptrINS1_8signals26detail17trackable_pointeeEEEJNS3_IvEENS5_21foreign_void_weak_ptrEEEENS_9allocatorISA_EEE16__destroy_vectorclB8ue170006Ev
00000000002817d8	mov	x0, x19
00000000002817dc	bl	__ZN35MonomerLibraryViewerDialogPresenter14FilterMonomersEv
00000000002817e0	sub	x8, x29, #0x48
00000000002817e4	add	x0, x8, #0x8
00000000002817e8	bl	__ZN5boost6detail12shared_countD2Ev
00000000002817ec	ldp	x29, x30, [sp, #0xb0]
00000000002817f0	ldp	x20, x19, [sp, #0xa0]
00000000002817f4	ldp	x22, x21, [sp, #0x90]
00000000002817f8	ldp	x24, x23, [sp, #0x80]
00000000002817fc	add	sp, sp, #0xc0
0000000000281800	ret
0000000000281804	mov	x19, x0
0000000000281808	add	x0, sp, #0x20
000000000028180c	bl	__ZN5boost8signals24slotIFvN17cceMonomerLibrary10ChangeTypeENS_10shared_ptrIS2_EEENS_8functionIS6_EEED1Ev
0000000000281810	b	0x28181c
0000000000281814	b	0x281818
0000000000281818	mov	x19, x0
000000000028181c	sub	x8, x29, #0x48
0000000000281820	add	x0, x8, #0x8
0000000000281824	bl	__ZN5boost6detail12shared_countD2Ev
0000000000281828	mov	x0, x19
000000000028182c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
0000000000281830	mov	x19, x0
0000000000281834	ldrsb	w8, [sp, #0x37]
0000000000281838	tbz	w8, #0x1f, 0x281828
000000000028183c	ldr	x0, [sp, #0x20]
0000000000281840	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000281844	b	0x281828
```

### `MonomerLibraryViewerDialogPresenter::GetEditableMonomerLibraries() const`

- **符号原名**：`__ZNK35MonomerLibraryViewerDialogPresenter27GetEditableMonomerLibrariesEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：69 行

```asm
0000000000282120	sub	sp, sp, #0x70
0000000000282124	stp	x24, x23, [sp, #0x30]
0000000000282128	stp	x22, x21, [sp, #0x40]
000000000028212c	stp	x20, x19, [sp, #0x50]
0000000000282130	stp	x29, x30, [sp, #0x60]
0000000000282134	add	x29, sp, #0x60
0000000000282138	mov	x19, x8
000000000028213c	stp	xzr, xzr, [x8]
0000000000282140	str	xzr, [x8, #0x10]
0000000000282144	bl	__ZN17LocatableServiceTI17cceMonomerManagerE10GetServiceEv
0000000000282148	add	x8, sp, #0x18
000000000028214c	bl	0x574dbc ; symbol stub for: __ZNK17cceMonomerManager25GetSharedMonomerLibrariesEv
0000000000282150	ldp	x21, x22, [sp, #0x18]
0000000000282154	cmp	x21, x22
0000000000282158	b.eq	0x2821d4
000000000028215c	add	x8, sp, #0x8
0000000000282160	add	x20, x8, #0x8
0000000000282164	mov	w23, #0x1
0000000000282168	ldr	x0, [x21]
000000000028216c	str	x0, [sp, #0x8]
0000000000282170	ldr	x8, [x21, #0x8]
0000000000282174	str	x8, [sp, #0x10]
0000000000282178	cbz	x8, 0x282184
000000000028217c	add	x8, x8, #0x8
0000000000282180	ldadd	w23, w8, [x8]
0000000000282184	ldr	x8, [x0]
0000000000282188	ldr	x8, [x8, #0x20]
000000000028218c	blr	x8
0000000000282190	cbnz	w0, 0x2821c0
0000000000282194	ldr	x0, [sp, #0x8]
0000000000282198	bl	0x574d20 ; symbol stub for: __ZNK17cceMonomerLibrary12GetNamespaceEv
000000000028219c	mov	x1, x0
00000000002821a0	ldp	x8, x9, [x19, #0x8]
00000000002821a4	cmp	x8, x9
00000000002821a8	b.eq	0x2821b8
00000000002821ac	mov	x0, x19
00000000002821b0	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE22__construct_one_at_endB8ue170006IJRKS6_EEEvDpOT_
00000000002821b4	b	0x2821c0
00000000002821b8	mov	x0, x19
00000000002821bc	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE21__push_back_slow_pathIRKS6_EEvOT_
00000000002821c0	mov	x0, x20
00000000002821c4	bl	__ZN5boost6detail12shared_countD2Ev
00000000002821c8	add	x21, x21, #0x10
00000000002821cc	cmp	x21, x22
00000000002821d0	b.ne	0x282168
00000000002821d4	add	x8, sp, #0x18
00000000002821d8	str	x8, [sp, #0x8]
00000000002821dc	add	x0, sp, #0x8
00000000002821e0	bl	__ZNSt3__16vectorIN5boost10shared_ptrI17cceMonomerLibraryEENS_9allocatorIS4_EEE16__destroy_vectorclB8ue170006Ev
00000000002821e4	ldp	x29, x30, [sp, #0x60]
00000000002821e8	ldp	x20, x19, [sp, #0x50]
00000000002821ec	ldp	x22, x21, [sp, #0x40]
00000000002821f0	ldp	x24, x23, [sp, #0x30]
00000000002821f4	add	sp, sp, #0x70
00000000002821f8	ret
00000000002821fc	mov	x21, x0
0000000000282200	b	0x282220
0000000000282204	mov	x21, x0
0000000000282208	mov	x0, x20
000000000028220c	bl	__ZN5boost6detail12shared_countD2Ev
0000000000282210	add	x8, sp, #0x18
0000000000282214	str	x8, [sp, #0x8]
0000000000282218	add	x0, sp, #0x8
000000000028221c	bl	__ZNSt3__16vectorIN5boost10shared_ptrI17cceMonomerLibraryEENS_9allocatorIS4_EEE16__destroy_vectorclB8ue170006Ev
0000000000282220	str	x19, [sp, #0x18]
0000000000282224	add	x0, sp, #0x18
0000000000282228	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
000000000028222c	mov	x0, x21
0000000000282230	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `MonomerLibraryViewerDialogPresenter::GetAnalogTypesForPolymerType(ccePolymerType) const`

- **符号原名**：`__ZNK35MonomerLibraryViewerDialogPresenter28GetAnalogTypesForPolymerTypeE14ccePolymerType`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：62 行

```asm
0000000000282f08	sub	sp, sp, #0x50
0000000000282f0c	stp	x22, x21, [sp, #0x20]
0000000000282f10	stp	x20, x19, [sp, #0x30]
0000000000282f14	stp	x29, x30, [sp, #0x40]
0000000000282f18	add	x29, sp, #0x40
0000000000282f1c	mov	x19, x1
0000000000282f20	mov	x21, x0
0000000000282f24	mov	x20, x8
0000000000282f28	bl	__ZN17LocatableServiceTI17cceMonomerManagerE10GetServiceEv
0000000000282f2c	mov	x8, sp
0000000000282f30	bl	0x574de0 ; symbol stub for: __ZNK17cceMonomerManager33GetSharedMonomerLibraryNamespacesEv
0000000000282f34	ldr	x0, [x21, #0x60]
0000000000282f38	cbz	x0, 0x282f9c
0000000000282f3c	bl	0x574d38 ; symbol stub for: __ZNK17cceMonomerLibrary15IsMemoryLibraryEv
0000000000282f40	cbz	w0, 0x282f9c
0000000000282f44	ldr	x0, [x21, #0x60]
0000000000282f48	bl	0x574d20 ; symbol stub for: __ZNK17cceMonomerLibrary12GetNamespaceEv
0000000000282f4c	mov	x8, x0
0000000000282f50	ldp	x21, x9, [sp, #0x8]
0000000000282f54	cmp	x21, x9
0000000000282f58	b.eq	0x282f78
0000000000282f5c	ldrsb	w9, [x8, #0x17]
0000000000282f60	tbnz	w9, #0x1f, 0x282f88
0000000000282f64	ldr	q0, [x8]
0000000000282f68	ldr	x8, [x8, #0x10]
0000000000282f6c	str	x8, [x21, #0x10]
0000000000282f70	str	q0, [x21]
0000000000282f74	b	0x282f94
0000000000282f78	mov	x0, sp
0000000000282f7c	mov	x1, x8
0000000000282f80	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE21__push_back_slow_pathIRKS6_EEvOT_
0000000000282f84	b	0x282f9c
0000000000282f88	ldp	x1, x2, [x8]
0000000000282f8c	mov	x0, x21
0000000000282f90	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
0000000000282f94	add	x8, x21, #0x18
0000000000282f98	str	x8, [sp, #0x8]
0000000000282f9c	bl	__ZN17LocatableServiceTI17cceMonomerManagerE10GetServiceEv
0000000000282fa0	mov	x21, sp
0000000000282fa4	mov	x3, sp
0000000000282fa8	mov	x8, x20
0000000000282fac	mov	x1, x19
0000000000282fb0	mov	w2, #0x7
0000000000282fb4	bl	0x574d80 ; symbol stub for: __ZNK17cceMonomerManager17GetNaturalAnalogsE14ccePolymerType14cceMonomerTypePKNSt3__16vectorINS2_12basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEENS7_IS9_EEEE
0000000000282fb8	str	x21, [sp, #0x18]
0000000000282fbc	add	x0, sp, #0x18
0000000000282fc0	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
0000000000282fc4	ldp	x29, x30, [sp, #0x40]
0000000000282fc8	ldp	x20, x19, [sp, #0x30]
0000000000282fcc	ldp	x22, x21, [sp, #0x20]
0000000000282fd0	add	sp, sp, #0x50
0000000000282fd4	ret
0000000000282fd8	mov	x19, x0
0000000000282fdc	str	x21, [sp, #0x8]
0000000000282fe0	b	0x282fe8
0000000000282fe4	mov	x19, x0
0000000000282fe8	mov	x8, sp
0000000000282fec	str	x8, [sp, #0x18]
0000000000282ff0	add	x0, sp, #0x18
0000000000282ff4	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
0000000000282ff8	mov	x0, x19
0000000000282ffc	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `MonomerLibraryViewerDialogPresenter::~MonomerLibraryViewerDialogPresenter()`

- **符号原名**：`__ZN35MonomerLibraryViewerDialogPresenterD2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：60 行

```asm
0000000000283288	sub	sp, sp, #0x30
000000000028328c	stp	x20, x19, [sp, #0x10]
0000000000283290	stp	x29, x30, [sp, #0x20]
0000000000283294	add	x29, sp, #0x20
0000000000283298	mov	x19, x0
000000000028329c	adrp	x8, 1044 ; 0x697000
00000000002832a0	add	x8, x8, #0x670
00000000002832a4	str	x8, [x0]
00000000002832a8	add	x0, x0, #0x130
00000000002832ac	bl	__ZN5boost8signals217scoped_connectionD2Ev
00000000002832b0	adrp	x8, 1044 ; 0x697000
00000000002832b4	add	x8, x8, #0x738
00000000002832b8	add	x8, x8, #0x10
00000000002832bc	str	x8, [x19, #0x118]
00000000002832c0	add	x0, x19, #0x128
00000000002832c4	bl	__ZN5boost6detail12shared_countD2Ev
00000000002832c8	add	x8, x19, #0x100
00000000002832cc	str	x8, [sp, #0x8]
00000000002832d0	add	x0, sp, #0x8
00000000002832d4	bl	__ZNSt3__16vectorIN5boost10shared_ptrI18cceMonomerTemplateEENS_9allocatorIS4_EEE16__destroy_vectorclB8ue170006Ev
00000000002832d8	ldrsb	w8, [x19, #0xff]
00000000002832dc	tbz	w8, #0x1f, 0x2832e8
00000000002832e0	ldr	x0, [x19, #0xe8]
00000000002832e4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002832e8	add	x0, x19, #0xd8
00000000002832ec	bl	__ZN5boost6detail12shared_countD2Ev
00000000002832f0	ldrsb	w8, [x19, #0xcf]
00000000002832f4	tbz	w8, #0x1f, 0x283300
00000000002832f8	ldr	x0, [x19, #0xb8]
00000000002832fc	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000283300	ldrsb	w8, [x19, #0xb7]
0000000000283304	tbz	w8, #0x1f, 0x283310
0000000000283308	ldr	x0, [x19, #0xa0]
000000000028330c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000283310	ldrsb	w8, [x19, #0x9f]
0000000000283314	tbz	w8, #0x1f, 0x283320
0000000000283318	ldr	x0, [x19, #0x88]
000000000028331c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000283320	adrp	x8, 1065 ; 0x6ac000
0000000000283324	add	x8, x8, #0xf88
0000000000283328	add	x8, x8, #0x10
000000000028332c	str	x8, [x19]
0000000000283330	add	x0, x19, #0x78
0000000000283334	bl	__ZN5boost8signals217scoped_connectionD2Ev
0000000000283338	add	x0, x19, #0x68
000000000028333c	bl	__ZN5boost6detail12shared_countD2Ev
0000000000283340	add	x8, x19, #0x40
0000000000283344	str	x8, [sp, #0x8]
0000000000283348	add	x0, sp, #0x8
000000000028334c	bl	__ZNSt3__16vectorIN5boost10shared_ptrI18cceMonomerTemplateEENS_9allocatorIS4_EEE16__destroy_vectorclB8ue170006Ev
0000000000283350	ldrsb	w8, [x19, #0x37]
0000000000283354	tbz	w8, #0x1f, 0x283360
0000000000283358	ldr	x0, [x19, #0x20]
000000000028335c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000283360	mov	x0, x19
0000000000283364	bl	__ZN9PresenterD2Ev
0000000000283368	ldp	x29, x30, [sp, #0x20]
000000000028336c	ldp	x20, x19, [sp, #0x10]
0000000000283370	add	sp, sp, #0x30
0000000000283374	ret
```

### `MonomerLibraryViewerDialogPresenter::MonomerLibraryViewerDialogPresenter()`

- **符号原名**：`__ZN35MonomerLibraryViewerDialogPresenterC2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：56 行

```asm
00000000003e0ab0	sub	sp, sp, #0x60
00000000003e0ab4	stp	x24, x23, [sp, #0x20]
00000000003e0ab8	stp	x22, x21, [sp, #0x30]
00000000003e0abc	stp	x20, x19, [sp, #0x40]
00000000003e0ac0	stp	x29, x30, [sp, #0x50]
00000000003e0ac4	add	x29, sp, #0x50
00000000003e0ac8	mov	x19, x0
00000000003e0acc	bl	__ZN27MonomerLibraryBasePresenterC2Ev
00000000003e0ad0	adrp	x8, 695 ; 0x697000
00000000003e0ad4	add	x8, x8, #0x660
00000000003e0ad8	movi.2d	v0, #0000000000000000
00000000003e0adc	mov	x20, x0
00000000003e0ae0	str	q0, [x20, #0x88]!
00000000003e0ae4	mov	x21, x0
00000000003e0ae8	str	q0, [x21, #0xb8]!
00000000003e0aec	add	x8, x8, #0x10
00000000003e0af0	str	x8, [x0]
00000000003e0af4	mov	x24, x0
00000000003e0af8	str	q0, [x24, #0xe8]!
00000000003e0afc	add	x22, x0, #0xa0
00000000003e0b00	add	x0, x0, #0x118
00000000003e0b04	stur	q0, [x19, #0x98]
00000000003e0b08	stur	q0, [x19, #0xa8]
00000000003e0b0c	stur	q0, [x19, #0xc8]
00000000003e0b10	str	xzr, [x19, #0xd8]
00000000003e0b14	stur	q0, [x19, #0xf8]
00000000003e0b18	str	q0, [x24, #0x20]
00000000003e0b1c	add	x1, sp, #0x10
00000000003e0b20	add	x2, sp, #0x8
00000000003e0b24	bl	__ZN5boost8signals26signalIFvRKNSt3__16vectorINS_10shared_ptrI18cceMonomerTemplateEENS2_9allocatorIS6_EEEEENS0_19optional_last_valueIvEEiNS2_4lessIiEENS_8functionISC_EENSH_IFvRKNS0_10connectionESB_EEENS0_5mutexEEC2ERKSE_RKSG_
00000000003e0b28	stp	xzr, xzr, [x19, #0x130]
00000000003e0b2c	mov	x0, x19
00000000003e0b30	ldp	x29, x30, [sp, #0x50]
00000000003e0b34	ldp	x20, x19, [sp, #0x40]
00000000003e0b38	ldp	x22, x21, [sp, #0x30]
00000000003e0b3c	ldp	x24, x23, [sp, #0x20]
00000000003e0b40	add	sp, sp, #0x60
00000000003e0b44	ret
00000000003e0b48	mov	x23, x0
00000000003e0b4c	add	x8, x19, #0x100
00000000003e0b50	str	x8, [sp, #0x18]
00000000003e0b54	add	x0, sp, #0x18
00000000003e0b58	bl	__ZNSt3__16vectorIN5boost10shared_ptrI18cceMonomerTemplateEENS_9allocatorIS4_EEE16__destroy_vectorclB8ue170006Ev
00000000003e0b5c	ldrsb	w8, [x19, #0xff]
00000000003e0b60	tbz	w8, #0x1f, 0x3e0b6c
00000000003e0b64	ldr	x0, [x24]
00000000003e0b68	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003e0b6c	mov	x0, x19
00000000003e0b70	mov	x1, x21
00000000003e0b74	mov	x2, x22
00000000003e0b78	mov	x3, x20
00000000003e0b7c	bl	__ZN35MonomerLibraryViewerDialogPresenterC2Ev.cold.1
00000000003e0b80	mov	x0, x19
00000000003e0b84	bl	__ZN27MonomerLibraryBasePresenterD2Ev
00000000003e0b88	mov	x0, x23
00000000003e0b8c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `MonomerLibraryViewerDialogPresenter::ToggleSelectedMonomerDeprecatedStatus()`

- **符号原名**：`__ZN35MonomerLibraryViewerDialogPresenter37ToggleSelectedMonomerDeprecatedStatusEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：55 行

```asm
0000000000282a38	sub	sp, sp, #0xa0
0000000000282a3c	stp	x22, x21, [sp, #0x70]
0000000000282a40	stp	x20, x19, [sp, #0x80]
0000000000282a44	stp	x29, x30, [sp, #0x90]
0000000000282a48	add	x29, sp, #0x90
0000000000282a4c	mov	x20, x0
0000000000282a50	sub	x8, x29, #0x30
0000000000282a54	add	x19, x8, #0x8
0000000000282a58	ldp	x22, x8, [x0, #0xd0]
0000000000282a5c	stp	x22, x8, [x29, #-0x30]
0000000000282a60	cbz	x8, 0x282a70
0000000000282a64	add	x8, x8, #0x8
0000000000282a68	mov	w9, #0x1
0000000000282a6c	ldadd	w9, w8, [x8]
0000000000282a70	ldr	x21, [x20, #0x60]
0000000000282a74	add	x8, sp, #0x8
0000000000282a78	mov	x0, x22
0000000000282a7c	bl	0x574ea0 ; symbol stub for: __ZNK18cceMonomerTemplate19GetUniqueIdentifierEv
0000000000282a80	mov	x0, x22
0000000000282a84	bl	0x574e34 ; symbol stub for: __ZNK18cceMonomerTemplate12IsDeprecatedEv
0000000000282a88	eor	w2, w0, #0x1
0000000000282a8c	add	x1, sp, #0x8
0000000000282a90	mov	x0, x21
0000000000282a94	bl	0x573cac ; symbol stub for: __ZN17cceMonomerLibrary20SetMonomerDeprecatedERK20cceMonomerIdentifierb
0000000000282a98	ldrsb	w8, [sp, #0x5f]
0000000000282a9c	tbz	w8, #0x1f, 0x282aa8
0000000000282aa0	ldr	x0, [sp, #0x48]
0000000000282aa4	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000282aa8	ldrsb	w8, [sp, #0x37]
0000000000282aac	tbz	w8, #0x1f, 0x282ab8
0000000000282ab0	ldr	x0, [sp, #0x20]
0000000000282ab4	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000282ab8	ldrsb	w8, [sp, #0x1f]
0000000000282abc	tbz	w8, #0x1f, 0x282ac8
0000000000282ac0	ldr	x0, [sp, #0x8]
0000000000282ac4	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000282ac8	mov	x0, x20
0000000000282acc	bl	__ZN35MonomerLibraryViewerDialogPresenter14FilterMonomersEv
0000000000282ad0	mov	x0, x19
0000000000282ad4	bl	__ZN5boost6detail12shared_countD2Ev
0000000000282ad8	ldp	x29, x30, [sp, #0x90]
0000000000282adc	ldp	x20, x19, [sp, #0x80]
0000000000282ae0	ldp	x22, x21, [sp, #0x70]
0000000000282ae4	add	sp, sp, #0xa0
0000000000282ae8	ret
0000000000282aec	b	0x282af0
0000000000282af0	mov	x20, x0
0000000000282af4	b	0x282b04
0000000000282af8	mov	x20, x0
0000000000282afc	add	x0, sp, #0x8
0000000000282b00	bl	__ZN20cceMonomerIdentifierD1Ev
0000000000282b04	mov	x0, x19
0000000000282b08	bl	__ZN5boost6detail12shared_countD2Ev
0000000000282b0c	mov	x0, x20
0000000000282b10	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `MonomerLibraryViewerDialogPresenter::IsSelectedMonomerEditable() const`

- **符号原名**：`__ZNK35MonomerLibraryViewerDialogPresenter25IsSelectedMonomerEditableEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：54 行

```asm
0000000000281f3c	sub	sp, sp, #0x50
0000000000281f40	stp	x22, x21, [sp, #0x20]
0000000000281f44	stp	x20, x19, [sp, #0x30]
0000000000281f48	stp	x29, x30, [sp, #0x40]
0000000000281f4c	add	x29, sp, #0x40
0000000000281f50	mov	x20, x0
0000000000281f54	bl	__ZNK27MonomerLibraryBasePresenter15CanEditMonomersEv
0000000000281f58	cbz	w0, 0x281f98
0000000000281f5c	ldr	x0, [x20, #0xd0]
0000000000281f60	cbz	x0, 0x281f98
0000000000281f64	add	x9, sp, #0x10
0000000000281f68	ldr	x8, [x20, #0xd8]
0000000000281f6c	add	x19, x9, #0x8
0000000000281f70	stp	x0, x8, [sp, #0x10]
0000000000281f74	cbz	x8, 0x281f84
0000000000281f78	add	x8, x8, #0x8
0000000000281f7c	mov	w9, #0x1
0000000000281f80	ldadd	w9, w8, [x8]
0000000000281f84	bl	0x574e64 ; symbol stub for: __ZNK18cceMonomerTemplate14GetPolymerTypeEv
0000000000281f88	cmp	w0, #0x20
0000000000281f8c	b.ne	0x281fa0
0000000000281f90	mov	w20, #0x0
0000000000281f94	b	0x281fd0
0000000000281f98	mov	w20, #0x0
0000000000281f9c	b	0x281fd8
0000000000281fa0	mov	x8, sp
0000000000281fa4	add	x21, x8, #0x8
0000000000281fa8	ldp	x0, x8, [x20, #0xd0]
0000000000281fac	stp	x0, x8, [sp]
0000000000281fb0	cbz	x8, 0x281fc0
0000000000281fb4	add	x8, x8, #0x8
0000000000281fb8	mov	w9, #0x1
0000000000281fbc	ldadd	w9, w8, [x8]
0000000000281fc0	bl	0x574e28 ; symbol stub for: __ZNK18cceMonomerTemplate12IsCollectionEv
0000000000281fc4	eor	w20, w0, #0x1
0000000000281fc8	mov	x0, x21
0000000000281fcc	bl	__ZN5boost6detail12shared_countD2Ev
0000000000281fd0	mov	x0, x19
0000000000281fd4	bl	__ZN5boost6detail12shared_countD2Ev
0000000000281fd8	mov	x0, x20
0000000000281fdc	ldp	x29, x30, [sp, #0x40]
0000000000281fe0	ldp	x20, x19, [sp, #0x30]
0000000000281fe4	ldp	x22, x21, [sp, #0x20]
0000000000281fe8	add	sp, sp, #0x50
0000000000281fec	ret
0000000000281ff0	mov	x20, x0
0000000000281ff4	mov	x0, x21
0000000000281ff8	bl	__ZN5boost6detail12shared_countD2Ev
0000000000281ffc	b	0x282004
0000000000282000	mov	x20, x0
0000000000282004	mov	x0, x19
0000000000282008	bl	__ZN5boost6detail12shared_countD2Ev
000000000028200c	mov	x0, x20
0000000000282010	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `MonomerLibraryViewerDialogPresenter::GetNaturalAnalogText(cceMonomerTemplate const&)`

- **符号原名**：`__ZN35MonomerLibraryViewerDialogPresenter20GetNaturalAnalogTextERK18cceMonomerTemplate`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：45 行

```asm
0000000000283000	sub	sp, sp, #0x40
0000000000283004	stp	x20, x19, [sp, #0x20]
0000000000283008	stp	x29, x30, [sp, #0x30]
000000000028300c	add	x29, sp, #0x30
0000000000283010	mov	x19, x8
0000000000283014	bl	0x574e70 ; symbol stub for: __ZNK18cceMonomerTemplate16GetNaturalAnalogEv
0000000000283018	ldrsb	w8, [x0, #0x17]
000000000028301c	tbnz	w8, #0x1f, 0x283034
0000000000283020	ldr	q0, [x0]
0000000000283024	ldr	x8, [x0, #0x10]
0000000000283028	str	x8, [sp, #0x10]
000000000028302c	str	q0, [sp]
0000000000283030	b	0x283040
0000000000283034	ldp	x1, x2, [x0]
0000000000283038	mov	x0, sp
000000000028303c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
0000000000283040	ldrsb	w8, [sp, #0x17]
0000000000283044	tbnz	w8, #0x1f, 0x283060
0000000000283048	cbz	w8, 0x283068
000000000028304c	ldr	q0, [sp]
0000000000283050	str	q0, [x19]
0000000000283054	ldr	x8, [sp, #0x10]
0000000000283058	str	x8, [x19, #0x10]
000000000028305c	b	0x283088
0000000000283060	ldr	x8, [sp, #0x8]
0000000000283064	cbnz	x8, 0x28304c
0000000000283068	adrp	x1, 914 ; 0x615000
000000000028306c	add	x1, x1, #0xf0e ; literal pool for: "Unspecified"
0000000000283070	mov	x0, x19
0000000000283074	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000283078	ldrsb	w8, [sp, #0x17]
000000000028307c	tbz	w8, #0x1f, 0x283088
0000000000283080	ldr	x0, [sp]
0000000000283084	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000283088	ldp	x29, x30, [sp, #0x30]
000000000028308c	ldp	x20, x19, [sp, #0x20]
0000000000283090	add	sp, sp, #0x40
0000000000283094	ret
0000000000283098	mov	x19, x0
000000000028309c	ldrsb	w8, [sp, #0x17]
00000000002830a0	tbz	w8, #0x1f, 0x2830ac
00000000002830a4	ldr	x0, [sp]
00000000002830a8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002830ac	mov	x0, x19
00000000002830b0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `MonomerLibraryViewerDialogPresenter::GetDeprecateActivateButtonText() const`

- **符号原名**：`__ZNK35MonomerLibraryViewerDialogPresenter30GetDeprecateActivateButtonTextEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：39 行

```asm
0000000000282084	sub	sp, sp, #0x40
0000000000282088	stp	x22, x21, [sp, #0x10]
000000000028208c	stp	x20, x19, [sp, #0x20]
0000000000282090	stp	x29, x30, [sp, #0x30]
0000000000282094	add	x29, sp, #0x30
0000000000282098	mov	x9, x0
000000000028209c	mov	x19, x8
00000000002820a0	ldr	x0, [x0, #0xd0]
00000000002820a4	cbz	x0, 0x2820e8
00000000002820a8	mov	x10, sp
00000000002820ac	ldr	x8, [x9, #0xd8]
00000000002820b0	add	x20, x10, #0x8
00000000002820b4	stp	x0, x8, [sp]
00000000002820b8	cbz	x8, 0x2820c8
00000000002820bc	add	x8, x8, #0x8
00000000002820c0	mov	w9, #0x1
00000000002820c4	ldadd	w9, w8, [x8]
00000000002820c8	bl	0x574e34 ; symbol stub for: __ZNK18cceMonomerTemplate12IsDeprecatedEv
00000000002820cc	mov	x21, x0
00000000002820d0	mov	x0, x20
00000000002820d4	bl	__ZN5boost6detail12shared_countD2Ev
00000000002820d8	tbz	w21, #0x0, 0x2820e8
00000000002820dc	adrp	x1, 916 ; 0x616000
00000000002820e0	add	x1, x1, #0xfa8 ; literal pool for: "Activate"
00000000002820e4	b	0x2820f0
00000000002820e8	adrp	x1, 934 ; 0x628000
00000000002820ec	add	x1, x1, #0x347 ; literal pool for: "Deprecate"
00000000002820f0	mov	x0, x19
00000000002820f4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002820f8	ldp	x29, x30, [sp, #0x30]
00000000002820fc	ldp	x20, x19, [sp, #0x20]
0000000000282100	ldp	x22, x21, [sp, #0x10]
0000000000282104	add	sp, sp, #0x40
0000000000282108	ret
000000000028210c	mov	x19, x0
0000000000282110	mov	x0, x20
0000000000282114	bl	__ZN5boost6detail12shared_countD2Ev
0000000000282118	mov	x0, x19
000000000028211c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `MonomerLibraryViewerDialogPresenter::SetSelectedMonomer(cceMonomerTemplate const*)`

- **符号原名**：`__ZN35MonomerLibraryViewerDialogPresenter18SetSelectedMonomerEPK18cceMonomerTemplate`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：29 行

```asm
0000000000281e04	sub	sp, sp, #0x20
0000000000281e08	stp	x29, x30, [sp, #0x10]
0000000000281e0c	add	x29, sp, #0x10
0000000000281e10	mov	x8, x1
0000000000281e14	ldp	x1, x9, [x0, #0x100]
0000000000281e18	cmp	x1, x9
0000000000281e1c	b.eq	0x281e3c
0000000000281e20	ldr	x10, [x1]
0000000000281e24	cmp	x10, x8
0000000000281e28	b.eq	0x281e3c
0000000000281e2c	add	x1, x1, #0x10
0000000000281e30	cmp	x1, x9
0000000000281e34	b.ne	0x281e20
0000000000281e38	b	0x281e54
0000000000281e3c	cmp	x1, x9
0000000000281e40	b.eq	0x281e54
0000000000281e44	add	x0, x0, #0xd0
0000000000281e48	ldp	x29, x30, [sp, #0x10]
0000000000281e4c	add	sp, sp, #0x20
0000000000281e50	b	__ZN5boost10shared_ptrI18cceMonomerTemplateEaSERKS2_
0000000000281e54	ldp	x8, x9, [x0, #0xd0]
0000000000281e58	stp	xzr, xzr, [x0, #0xd0]
0000000000281e5c	mov	x10, sp
0000000000281e60	add	x0, x10, #0x8
0000000000281e64	stp	x8, x9, [sp]
0000000000281e68	bl	__ZN5boost6detail12shared_countD2Ev
0000000000281e6c	ldp	x29, x30, [sp, #0x10]
0000000000281e70	add	sp, sp, #0x20
0000000000281e74	ret
```

### `MonomerLibraryViewerDialogPresenter::MonomerLibraryViewerDialogPresenter() (.cold.1)`

- **符号原名**：`__ZN35MonomerLibraryViewerDialogPresenterC2Ev.cold.1`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：26 行

```asm
0000000000572698	stp	x22, x21, [sp, #-0x30]!
000000000057269c	stp	x20, x19, [sp, #0x10]
00000000005726a0	stp	x29, x30, [sp, #0x20]
00000000005726a4	add	x29, sp, #0x20
00000000005726a8	mov	x19, x3
00000000005726ac	mov	x21, x2
00000000005726b0	mov	x22, x1
00000000005726b4	mov	x20, x0
00000000005726b8	add	x0, x0, #0xd8
00000000005726bc	bl	__ZN5boost6detail12shared_countD2Ev
00000000005726c0	ldrsb	w8, [x20, #0xcf]
00000000005726c4	tbz	w8, #0x1f, 0x5726d0
00000000005726c8	ldr	x0, [x22]
00000000005726cc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000005726d0	ldrsb	w8, [x20, #0xb7]
00000000005726d4	tbz	w8, #0x1f, 0x5726e0
00000000005726d8	ldr	x0, [x21]
00000000005726dc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000005726e0	ldrsb	w8, [x20, #0x9f]
00000000005726e4	tbz	w8, #0x1f, 0x5726f0
00000000005726e8	ldr	x0, [x19]
00000000005726ec	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000005726f0	ldp	x29, x30, [sp, #0x20]
00000000005726f4	ldp	x20, x19, [sp, #0x10]
00000000005726f8	ldp	x22, x21, [sp], #0x30
00000000005726fc	ret
```

### `MonomerLibraryViewerDialogPresenter::IsResetFilterButtonEnabled() const`

- **符号原名**：`__ZNK35MonomerLibraryViewerDialogPresenter26IsResetFilterButtonEnabledEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：23 行

```asm
0000000000281edc	ldrsb	w8, [x0, #0x9f]
0000000000281ee0	tbnz	w8, #0x1f, 0x281ef0
0000000000281ee4	and	x8, x8, #0xff
0000000000281ee8	cbnz	x8, 0x281f08
0000000000281eec	b	0x281ef8
0000000000281ef0	ldr	x8, [x0, #0x90]
0000000000281ef4	cbnz	x8, 0x281f08
0000000000281ef8	ldrsb	w8, [x0, #0xb7]
0000000000281efc	tbnz	w8, #0x1f, 0x281f10
0000000000281f00	and	x8, x8, #0xff
0000000000281f04	cbz	x8, 0x281f18
0000000000281f08	mov	w0, #0x1
0000000000281f0c	ret
0000000000281f10	ldr	x8, [x0, #0xa8]
0000000000281f14	cbnz	x8, 0x281f08
0000000000281f18	ldrsb	w8, [x0, #0xcf]
0000000000281f1c	tbnz	w8, #0x1f, 0x281f28
0000000000281f20	and	x8, x8, #0xff
0000000000281f24	b	0x281f2c
0000000000281f28	ldr	x8, [x0, #0xc0]
0000000000281f2c	cmp	x8, #0x0
0000000000281f30	cset	w0, ne
0000000000281f34	ret
```

### `MonomerLibraryViewerDialogPresenter::GetMonomerTypeText(cceMonomerTemplate const&)`

- **符号原名**：`__ZN35MonomerLibraryViewerDialogPresenter18GetMonomerTypeTextERK18cceMonomerTemplate`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：23 行

```asm
00000000002830b4	stp	x20, x19, [sp, #-0x20]!
00000000002830b8	stp	x29, x30, [sp, #0x10]
00000000002830bc	add	x29, sp, #0x10
00000000002830c0	mov	x20, x0
00000000002830c4	mov	x19, x8
00000000002830c8	bl	0x574e58 ; symbol stub for: __ZNK18cceMonomerTemplate14GetMonomerTypeEv
00000000002830cc	cmp	w0, #0x4
00000000002830d0	b.ne	0x2830e0
00000000002830d4	adrp	x1, 915 ; 0x616000
00000000002830d8	add	x1, x1, #0x59 ; literal pool for: "Branch"
00000000002830dc	b	0x283100
00000000002830e0	mov	x0, x20
00000000002830e4	bl	0x574e58 ; symbol stub for: __ZNK18cceMonomerTemplate14GetMonomerTypeEv
00000000002830e8	adrp	x8, 914 ; 0x615000
00000000002830ec	add	x8, x8, #0xf0e ; literal pool for: "Unspecified"
00000000002830f0	adrp	x9, 915 ; 0x616000
00000000002830f4	add	x9, x9, #0x60 ; literal pool for: "Backbone"
00000000002830f8	cmp	w0, #0x2
00000000002830fc	csel	x1, x9, x8, eq
0000000000283100	mov	x0, x19
0000000000283104	ldp	x29, x30, [sp, #0x10]
0000000000283108	ldp	x20, x19, [sp], #0x20
000000000028310c	b	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
```

### `MonomerLibraryViewerDialogPresenter::SetFilterOptions(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN35MonomerLibraryViewerDialogPresenter16SetFilterOptionsERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_S8_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：20 行

```asm
0000000000281d9c	stp	x22, x21, [sp, #-0x30]!
0000000000281da0	stp	x20, x19, [sp, #0x10]
0000000000281da4	stp	x29, x30, [sp, #0x20]
0000000000281da8	add	x29, sp, #0x20
0000000000281dac	mov	x19, x3
0000000000281db0	mov	x20, x2
0000000000281db4	mov	x21, x0
0000000000281db8	add	x0, x0, #0x88
0000000000281dbc	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
0000000000281dc0	add	x0, x21, #0xa0
0000000000281dc4	mov	x1, x20
0000000000281dc8	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
0000000000281dcc	add	x0, x21, #0xb8
0000000000281dd0	mov	x1, x19
0000000000281dd4	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
0000000000281dd8	mov	x0, x21
0000000000281ddc	ldp	x29, x30, [sp, #0x20]
0000000000281de0	ldp	x20, x19, [sp, #0x10]
0000000000281de4	ldp	x22, x21, [sp], #0x30
0000000000281de8	b	__ZN35MonomerLibraryViewerDialogPresenter14FilterMonomersEv
```

### `MonomerLibraryViewerDialogPresenter::GetMonomerDeprecationStatusString(cceMonomerTemplate const&)`

- **符号原名**：`__ZN35MonomerLibraryViewerDialogPresenter33GetMonomerDeprecationStatusStringERK18cceMonomerTemplate`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：15 行

```asm
0000000000283110	stp	x20, x19, [sp, #-0x20]!
0000000000283114	stp	x29, x30, [sp, #0x10]
0000000000283118	add	x29, sp, #0x10
000000000028311c	mov	x19, x8
0000000000283120	bl	0x574e34 ; symbol stub for: __ZNK18cceMonomerTemplate12IsDeprecatedEv
0000000000283124	adrp	x8, 933 ; 0x628000
0000000000283128	add	x8, x8, #0x436 ; literal pool for: "No"
000000000028312c	adrp	x9, 933 ; 0x628000
0000000000283130	add	x9, x9, #0x432 ; literal pool for: "Yes"
0000000000283134	cmp	w0, #0x0
0000000000283138	csel	x1, x9, x8, ne
000000000028313c	mov	x0, x19
0000000000283140	ldp	x29, x30, [sp, #0x10]
0000000000283144	ldp	x20, x19, [sp], #0x20
0000000000283148	b	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
```

### `MonomerLibraryViewerDialogPresenter::ClearSelectedMonomer()`

- **符号原名**：`__ZN35MonomerLibraryViewerDialogPresenter20ClearSelectedMonomerEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：12 行

```asm
0000000000281e78	sub	sp, sp, #0x20
0000000000281e7c	stp	x29, x30, [sp, #0x10]
0000000000281e80	add	x29, sp, #0x10
0000000000281e84	ldp	x8, x9, [x0, #0xd0]
0000000000281e88	stp	xzr, xzr, [x0, #0xd0]
0000000000281e8c	mov	x10, sp
0000000000281e90	add	x0, x10, #0x8
0000000000281e94	stp	x8, x9, [sp]
0000000000281e98	bl	__ZN5boost6detail12shared_countD2Ev
0000000000281e9c	ldp	x29, x30, [sp, #0x10]
0000000000281ea0	add	sp, sp, #0x20
0000000000281ea4	ret
```

### `MonomerLibraryViewerDialogPresenter::IsCopyOrMoveMonomerButtonEnabled() const`

- **符号原名**：`__ZNK35MonomerLibraryViewerDialogPresenter32IsCopyOrMoveMonomerButtonEnabledEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：12 行

```asm
0000000000282014	ldr	x8, [x0, #0xd0]
0000000000282018	cbz	x8, 0x28202c
000000000028201c	ldrsb	w8, [x0, #0xff]
0000000000282020	tbnz	w8, #0x1f, 0x282034
0000000000282024	and	x8, x8, #0xff
0000000000282028	b	0x282038
000000000028202c	mov	w0, #0x0
0000000000282030	ret
0000000000282034	ldr	x8, [x0, #0xf0]
0000000000282038	cmp	x8, #0x0
000000000028203c	cset	w0, ne
0000000000282040	ret
```

### `MonomerLibraryViewerDialogPresenter::IsDeprecateActivateButtonEnabled() const`

- **符号原名**：`__ZNK35MonomerLibraryViewerDialogPresenter32IsDeprecateActivateButtonEnabledEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：12 行

```asm
0000000000282054	stp	x20, x19, [sp, #-0x20]!
0000000000282058	stp	x29, x30, [sp, #0x10]
000000000028205c	add	x29, sp, #0x10
0000000000282060	mov	x19, x0
0000000000282064	bl	__ZNK27MonomerLibraryBasePresenter15CanEditMonomersEv
0000000000282068	cbz	w0, 0x282078
000000000028206c	ldr	x8, [x19, #0xd0]
0000000000282070	cmp	x8, #0x0
0000000000282074	cset	w0, ne
0000000000282078	ldp	x29, x30, [sp, #0x10]
000000000028207c	ldp	x20, x19, [sp], #0x20
0000000000282080	ret
```

### `MonomerLibraryViewerDialogPresenter::GetDestinationLibrary() const`

- **符号原名**：`__ZNK35MonomerLibraryViewerDialogPresenter21GetDestinationLibraryEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：11 行

```asm
0000000000281d70	ldrsb	w9, [x0, #0xff]
0000000000281d74	tbnz	w9, #0x1f, 0x281d90
0000000000281d78	add	x9, x0, #0xe8
0000000000281d7c	ldr	q0, [x9]
0000000000281d80	str	q0, [x8]
0000000000281d84	ldr	x9, [x9, #0x10]
0000000000281d88	str	x9, [x8, #0x10]
0000000000281d8c	ret
0000000000281d90	ldp	x1, x2, [x0, #0xe8]
0000000000281d94	mov	x0, x8
0000000000281d98	b	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
```

### `MonomerLibraryViewerDialogPresenter::SetShowDeprecated(bool)`

- **符号原名**：`__ZN35MonomerLibraryViewerDialogPresenter17SetShowDeprecatedEb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：9 行

```asm
0000000000281d44	stp	x20, x19, [sp, #-0x20]!
0000000000281d48	stp	x29, x30, [sp, #0x10]
0000000000281d4c	add	x29, sp, #0x10
0000000000281d50	mov	x19, x0
0000000000281d54	bl	__ZN27MonomerLibraryBasePresenter17SetShowDeprecatedEb
0000000000281d58	mov	x0, x19
0000000000281d5c	ldp	x29, x30, [sp, #0x10]
0000000000281d60	ldp	x20, x19, [sp], #0x20
0000000000281d64	b	__ZN35MonomerLibraryViewerDialogPresenter14FilterMonomersEv
```

### `MonomerLibraryViewerDialogPresenter::GetSelectedMonomer() const`

- **符号原名**：`__ZNK35MonomerLibraryViewerDialogPresenter18GetSelectedMonomerEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：7 行

```asm
0000000000281ea8	ldp	x10, x9, [x0, #0xd0]
0000000000281eac	stp	x10, x9, [x8]
0000000000281eb0	cbz	x9, 0x281ec0
0000000000281eb4	add	x8, x9, #0x8
0000000000281eb8	mov	w9, #0x1
0000000000281ebc	ldadd	w9, w8, [x8]
0000000000281ec0	ret
```

### `MonomerLibraryViewerDialogPresenter::~MonomerLibraryViewerDialogPresenter()`

- **符号原名**：`__ZN35MonomerLibraryViewerDialogPresenterD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
0000000000283150	stp	x29, x30, [sp, #-0x10]!
0000000000283154	mov	x29, sp
0000000000283158	bl	__ZN35MonomerLibraryViewerDialogPresenterD2Ev
000000000028315c	ldp	x29, x30, [sp], #0x10
0000000000283160	b	0x5759a4 ; symbol stub for: __ZdlPv
```

