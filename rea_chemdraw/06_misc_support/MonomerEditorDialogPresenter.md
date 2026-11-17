# 类反汇编规范：`MonomerEditorDialogPresenter`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：43

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `MonomerEditorDialogPresenter::MonomerEditorDialogPresenter(cceMonomerTemplate const&)` | 87 | Complex |
| `MonomerEditorDialogPresenter::GetAttachmentPointLabels() const` | 17 | Medium |
| `MonomerEditorDialogPresenter::UpdateStructureEditableStatus()` | 25 | Medium |
| `MonomerEditorDialogPresenter::MonomerEditorDialogPresenter(cceMonomerTemplate const&)` | 1 | Trivial/Inline |
| `MonomerEditorDialogPresenter::GetDialogClassName() const` | 4 | Trivial/Inline |
| `MonomerEditorDialogPresenter::SetMode(MonomerEditorDialogPresenter::Mode)` | 2 | Trivial/Inline |
| `MonomerEditorDialogPresenter::GetTitle() const` | 9 | Medium |
| `MonomerEditorDialogPresenter::GetSymbol() const` | 20 | Medium |
| `MonomerEditorDialogPresenter::SetSymbol(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 27 | Medium |
| `MonomerEditorDialogPresenter::IsSymbolEditable() const` | 4 | Trivial/Inline |
| `MonomerEditorDialogPresenter::GetFullName() const` | 20 | Medium |
| `MonomerEditorDialogPresenter::SetFullName(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 2 | Trivial/Inline |
| `MonomerEditorDialogPresenter::GetPolymerType() const` | 37 | Complex |
| `MonomerEditorDialogPresenter::SetPolymerType(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 169 | Complex |
| `MonomerEditorDialogPresenter::IsPolymerTypeEditable() const` | 4 | Trivial/Inline |
| `MonomerEditorDialogPresenter::UpdateNaturalAnalogForCurrentPolymerAndMonomerTypes()` | 59 | Complex |
| `MonomerEditorDialogPresenter::GetNaturalAnalog() const` | 35 | Complex |
| `MonomerEditorDialogPresenter::SetNaturalAnalog(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 56 | Complex |
| `MonomerEditorDialogPresenter::GetNaturalAnalogsForCurrentPolymerAndMonomerTypes() const` | 51 | Complex |
| `MonomerEditorDialogPresenter::GetMonomerType() const` | 20 | Medium |
| `MonomerEditorDialogPresenter::SetMonomerType(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 72 | Complex |
| `MonomerEditorDialogPresenter::GetMonomerTypesForCurrentPolymerType() const` | 131 | Complex |
| `MonomerEditorDialogPresenter::GetVersion() const` | 9 | Medium |
| `MonomerEditorDialogPresenter::GetVersionNumber() const` | 57 | Complex |
| `MonomerEditorDialogPresenter::GetCDXML() const` | 18 | Medium |
| `MonomerEditorDialogPresenter::IsStructureEditable() const` | 16 | Medium |
| `MonomerEditorDialogPresenter::SetCDXML(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 136 | Complex |
| `MonomerEditorDialogPresenter::GetSelectedAttachmentPoint() const` | 12 | Medium |
| `MonomerEditorDialogPresenter::SetSelectedAttachmentPoint(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 19 | Medium |
| `MonomerEditorDialogPresenter::AreAttachmentPointsEditable() const` | 27 | Medium |
| `MonomerEditorDialogPresenter::GetAttachmentPointCapName() const` | 64 | Complex |
| `MonomerEditorDialogPresenter::SetAttachmentPointCapName(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 69 | Complex |
| `MonomerEditorDialogPresenter::GetAttachmentPointCDXML() const` | 55 | Complex |
| `MonomerEditorDialogPresenter::SetAttachmentPointCDXML(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 113 | Complex |
| `MonomerEditorDialogPresenter::GetSaveButtonLabel() const` | 43 | Complex |
| `MonomerEditorDialogPresenter::GetUpdatedMonomer() const` | 8 | Medium |
| `MonomerEditorDialogPresenter::SaveAsNewVersion()` | 154 | Complex |
| `MonomerEditorDialogPresenter::Validate() const` | 171 | Complex |
| `MonomerEditorDialogPresenter::UpdateCollectionType()` | 133 | Complex |
| `MonomerEditorDialogPresenter::GetMonomerNotEditableText() const` | 12 | Medium |
| `MonomerEditorDialogPresenter::ConnectStructureViewChangedSignal(boost::signals2::slot<void (bool), boost::function<void (bool)>> const&)` | 3 | Trivial/Inline |
| `MonomerEditorDialogPresenter::~MonomerEditorDialogPresenter()` | 29 | Medium |
| `MonomerEditorDialogPresenter::~MonomerEditorDialogPresenter()` | 30 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `MonomerEditorDialogPresenter::Validate() const`

- **符号原名**：`__ZNK28MonomerEditorDialogPresenter8ValidateEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：171 行

```asm
00000000000532a4	sub	sp, sp, #0x110
00000000000532a8	stp	x22, x21, [sp, #0xe0]
00000000000532ac	stp	x20, x19, [sp, #0xf0]
00000000000532b0	stp	x29, x30, [sp, #0x100]
00000000000532b4	add	x29, sp, #0x100
00000000000532b8	mov	x19, x0
00000000000532bc	bl	__ZN17LocatableServiceTI17cceMonomerManagerE10GetServiceEv
00000000000532c0	mov	x20, x0
00000000000532c4	add	x19, x19, #0x28
00000000000532c8	mov	x0, x19
00000000000532cc	bl	0x574e10 ; symbol stub for: __ZNK18cceMonomerTemplate12GetNamespaceEv
00000000000532d0	mov	x1, x0
00000000000532d4	sub	x8, x29, #0x30
00000000000532d8	mov	x0, x20
00000000000532dc	bl	0x574d5c ; symbol stub for: __ZNK17cceMonomerManager10GetLibraryERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000000532e0	ldur	x8, [x29, #-0x30]
00000000000532e4	cbz	x8, 0x533e8
00000000000532e8	sub	x0, x29, #0x50
00000000000532ec	bl	0x57412c ; symbol stub for: __ZN27cceMonomerTemplateValidatorC1Ev
00000000000532f0	ldur	x2, [x29, #-0x30]
00000000000532f4	sub	x0, x29, #0x50
00000000000532f8	mov	x1, x19
00000000000532fc	bl	0x574114 ; symbol stub for: __ZN27cceMonomerTemplateValidator15CanAddToLibraryERK18cceMonomerTemplateRK17cceMonomerLibrary
0000000000053300	mov	x19, x0
0000000000053304	tbnz	w0, #0x0, 0x533b0
0000000000053308	adrp	x1, 1475 ; 0x616000
000000000005330c	add	x1, x1, #0xb ; literal pool for: "Monomer could not be saved\n"
0000000000053310	sub	x0, x29, #0x68
0000000000053314	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000053318	add	x8, sp, #0x20
000000000005331c	sub	x0, x29, #0x50
0000000000053320	bl	0x574fcc ; symbol stub for: __ZNK27cceMonomerTemplateValidator19GetValidationErrorsEv
0000000000053324	add	x20, sp, #0x20
0000000000053328	add	x8, sp, #0x80
000000000005332c	add	x0, sp, #0x20
0000000000053330	bl	0x574120 ; symbol stub for: __ZN27cceMonomerTemplateValidator24FormatValidationMessagesERKNSt3__16vectorINS0_12basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEENS5_IS7_EEEE
0000000000053334	str	x20, [sp, #0x8]
0000000000053338	add	x0, sp, #0x8
000000000005333c	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
0000000000053340	add	x0, sp, #0x20
0000000000053344	bl	__ZN14AlertPresenterC1Ev
0000000000053348	add	x8, sp, #0x8
000000000005334c	sub	x0, x29, #0x68
0000000000053350	add	x1, sp, #0x80
0000000000053354	bl	__ZNSt3__1plB8ue170006IcNS_11char_traitsIcEENS_9allocatorIcEEEENS_12basic_stringIT_T0_T1_EERKS9_SB_
0000000000053358	add	x0, sp, #0x20
000000000005335c	add	x1, sp, #0x8
0000000000053360	bl	__ZN14AlertPresenter10SetMessageERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000053364	ldrsb	w8, [sp, #0x1f]
0000000000053368	tbz	w8, #0x1f, 0x53374
000000000005336c	ldr	x0, [sp, #0x8]
0000000000053370	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000053374	add	x0, sp, #0x20
0000000000053378	mov	w1, #0x0
000000000005337c	bl	__ZN14AlertPresenter9SetIconIDEs
0000000000053380	add	x0, sp, #0x20
0000000000053384	bl	__ZNK14AlertPresenter7PresentEv
0000000000053388	add	x0, sp, #0x20
000000000005338c	bl	__ZN14AlertPresenterD1Ev
0000000000053390	ldrsb	w8, [sp, #0x97]
0000000000053394	tbz	w8, #0x1f, 0x533a0
0000000000053398	ldr	x0, [sp, #0x80]
000000000005339c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000533a0	ldursb	w8, [x29, #-0x51]
00000000000533a4	tbz	w8, #0x1f, 0x533b0
00000000000533a8	ldur	x0, [x29, #-0x68]
00000000000533ac	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000533b0	sub	x8, x29, #0x50
00000000000533b4	add	x8, x8, #0x8
00000000000533b8	str	x8, [sp, #0x20]
00000000000533bc	add	x0, sp, #0x20
00000000000533c0	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
00000000000533c4	sub	x8, x29, #0x30
00000000000533c8	add	x0, x8, #0x8
00000000000533cc	bl	__ZN5boost6detail12shared_countD2Ev
00000000000533d0	mov	x0, x19
00000000000533d4	ldp	x29, x30, [sp, #0x100]
00000000000533d8	ldp	x20, x19, [sp, #0xf0]
00000000000533dc	ldp	x22, x21, [sp, #0xe0]
00000000000533e0	add	sp, sp, #0x110
00000000000533e4	ret
00000000000533e8	mov	w0, #0x20
00000000000533ec	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
00000000000533f0	mov	x20, x0
00000000000533f4	adrp	x1, 1474 ; 0x615000
00000000000533f8	add	x1, x1, #0xf3e ; literal pool for: "library"
00000000000533fc	add	x0, sp, #0x20
0000000000053400	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000053404	adrp	x1, 1474 ; 0x615000
0000000000053408	add	x1, x1, #0xf46 ; literal pool for: "/Users/jenkins/workspace/DSK/develop/ChemDrawMac/source/ChemDraw/DLLs/ChemDrawBase/X-Platform/MonomerEditorDialogPresenter.cpp"
000000000005340c	sub	x0, x29, #0x50
0000000000053410	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000053414	mov	w21, #0x1
0000000000053418	add	x1, sp, #0x20
000000000005341c	sub	x2, x29, #0x50
0000000000053420	mov	x0, x20
0000000000053424	mov	w3, #0x2cf
0000000000053428	bl	0x574060 ; symbol stub for: __ZN22InternalErrorExceptionC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_i
000000000005342c	mov	w21, #0x0
0000000000053430	adrp	x1, 1575 ; 0x67a000
0000000000053434	ldr	x1, [x1, #0x878] ; literal pool symbol address: __ZTI22InternalErrorException
0000000000053438	adrp	x2, 1574 ; 0x679000
000000000005343c	ldr	x2, [x2, #0x3a0] ; literal pool symbol address: __ZN22InternalErrorExceptionD1Ev
0000000000053440	mov	x0, x20
0000000000053444	bl	0x575a58 ; symbol stub for: ___cxa_throw
0000000000053448	brk	#0x1
000000000005344c	mov	x19, x0
0000000000053450	ldursb	w8, [x29, #-0x39]
0000000000053454	tbz	w8, #0x1f, 0x53460
0000000000053458	ldur	x0, [x29, #-0x50]
000000000005345c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000053460	ldrsb	w8, [sp, #0x37]
0000000000053464	tbz	w8, #0x1f, 0x53478
0000000000053468	ldr	x0, [sp, #0x20]
000000000005346c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000053470	tbnz	w21, #0x0, 0x534e0
0000000000053474	b	0x53534
0000000000053478	cbnz	w21, 0x534e0
000000000005347c	b	0x53534
0000000000053480	mov	x19, x0
0000000000053484	ldrsb	w8, [sp, #0x37]
0000000000053488	tbz	w8, #0x1f, 0x534e0
000000000005348c	ldr	x0, [sp, #0x20]
0000000000053490	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000053494	b	0x534e0
0000000000053498	mov	x19, x0
000000000005349c	ldrsb	w8, [sp, #0x1f]
00000000000534a0	tbz	w8, #0x1f, 0x534f0
00000000000534a4	ldr	x0, [sp, #0x8]
00000000000534a8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000534ac	b	0x534f0
00000000000534b0	b	0x534ec
00000000000534b4	mov	x19, x0
00000000000534b8	b	0x534f8
00000000000534bc	mov	x19, x0
00000000000534c0	str	x20, [sp, #0x8]
00000000000534c4	add	x0, sp, #0x8
00000000000534c8	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
00000000000534cc	b	0x53508
00000000000534d0	mov	x19, x0
00000000000534d4	b	0x53508
00000000000534d8	b	0x5351c
00000000000534dc	mov	x19, x0
00000000000534e0	mov	x0, x20
00000000000534e4	bl	0x575a10 ; symbol stub for: ___cxa_free_exception
00000000000534e8	b	0x53534
00000000000534ec	mov	x19, x0
00000000000534f0	add	x0, sp, #0x20
00000000000534f4	bl	__ZN14AlertPresenterD1Ev
00000000000534f8	ldrsb	w8, [sp, #0x97]
00000000000534fc	tbz	w8, #0x1f, 0x53508
0000000000053500	ldr	x0, [sp, #0x80]
0000000000053504	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000053508	ldursb	w8, [x29, #-0x51]
000000000005350c	tbz	w8, #0x1f, 0x53520
0000000000053510	ldur	x0, [x29, #-0x68]
0000000000053514	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000053518	b	0x53520
000000000005351c	mov	x19, x0
0000000000053520	sub	x8, x29, #0x50
0000000000053524	add	x8, x8, #0x8
0000000000053528	str	x8, [sp, #0x20]
000000000005352c	add	x0, sp, #0x20
0000000000053530	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
0000000000053534	sub	x8, x29, #0x30
0000000000053538	add	x0, x8, #0x8
000000000005353c	bl	__ZN5boost6detail12shared_countD2Ev
0000000000053540	mov	x0, x19
0000000000053544	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
0000000000053548	mov	x19, x0
000000000005354c	b	0x53534
```

### `MonomerEditorDialogPresenter::SetPolymerType(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN28MonomerEditorDialogPresenter14SetPolymerTypeERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：169 行

```asm
0000000000051acc	sub	sp, sp, #0x50
0000000000051ad0	stp	x22, x21, [sp, #0x20]
0000000000051ad4	stp	x20, x19, [sp, #0x30]
0000000000051ad8	stp	x29, x30, [sp, #0x40]
0000000000051adc	add	x29, sp, #0x40
0000000000051ae0	ldr	w8, [x0, #0x20]
0000000000051ae4	cmp	w8, #0x1
0000000000051ae8	b.ne	0x51d10
0000000000051aec	mov	x22, x1
0000000000051af0	mov	x19, x0
0000000000051af4	add	x20, x0, #0x28
0000000000051af8	mov	x0, x20
0000000000051afc	bl	0x574e64 ; symbol stub for: __ZNK18cceMonomerTemplate14GetPolymerTypeEv
0000000000051b00	mov	x21, x0
0000000000051b04	ldrb	w8, [x22, #0x17]
0000000000051b08	tbnz	w8, #0x7, 0x51b54
0000000000051b0c	sub	w8, w8, #0x3
0000000000051b10	cmp	w8, #0x6
0000000000051b14	b.hi	0x51cf4
0000000000051b18	adrp	x9, 1335 ; 0x588000
0000000000051b1c	add	x9, x9, #0xd80
0000000000051b20	adr	x10, #16
0000000000051b24	ldrb	w11, [x9, x8]
0000000000051b28	add	x10, x10, x11, lsl #2
0000000000051b2c	br	x10
0000000000051b30	ldrh	w8, [x22]
0000000000051b34	mov	w9, #0x4e52
0000000000051b38	eor	w8, w8, w9
0000000000051b3c	ldrb	w9, [x22, #0x2]
0000000000051b40	mov	w10, #0x41
0000000000051b44	eor	w9, w9, w10
0000000000051b48	orr	w8, w8, w9
0000000000051b4c	cbz	w8, 0x51ba0
0000000000051b50	b	0x51cf4
0000000000051b54	ldr	x8, [x22, #0x8]
0000000000051b58	sub	x8, x8, #0x3
0000000000051b5c	cmp	x8, #0x6
0000000000051b60	b.hi	0x51cf4
0000000000051b64	adrp	x9, 1335 ; 0x588000
0000000000051b68	add	x9, x9, #0xd87
0000000000051b6c	adr	x10, #16
0000000000051b70	ldrb	w11, [x9, x8]
0000000000051b74	add	x10, x10, x11, lsl #2
0000000000051b78	br	x10
0000000000051b7c	ldr	x8, [x22]
0000000000051b80	ldrh	w9, [x8]
0000000000051b84	mov	w10, #0x4e52
0000000000051b88	eor	w9, w9, w10
0000000000051b8c	ldrb	w8, [x8, #0x2]
0000000000051b90	mov	w10, #0x41
0000000000051b94	eor	w8, w8, w10
0000000000051b98	orr	w8, w9, w8
0000000000051b9c	cbnz	w8, 0x51cf4
0000000000051ba0	mov	w1, #0x8
0000000000051ba4	b	0x51c8c
0000000000051ba8	ldr	w8, [x22]
0000000000051bac	mov	w9, #0x6550
0000000000051bb0	movk	w9, #0x7470, lsl #16
0000000000051bb4	eor	w8, w8, w9
0000000000051bb8	ldur	w9, [x22, #0x3]
0000000000051bbc	mov	w10, #0x6974
0000000000051bc0	movk	w10, #0x6564, lsl #16
0000000000051bc4	eor	w9, w9, w10
0000000000051bc8	orr	w8, w8, w9
0000000000051bcc	cbz	w8, 0x51c30
0000000000051bd0	b	0x51cf4
0000000000051bd4	ldr	x8, [x22]
0000000000051bd8	mov	x9, #0x6843
0000000000051bdc	movk	x9, #0x6d65, lsl #16
0000000000051be0	movk	x9, #0x7369, lsl #32
0000000000051be4	movk	x9, #0x7274, lsl #48
0000000000051be8	eor	x8, x8, x9
0000000000051bec	ldrb	w9, [x22, #0x8]
0000000000051bf0	mov	w10, #0x79
0000000000051bf4	eor	x9, x9, x10
0000000000051bf8	orr	x8, x8, x9
0000000000051bfc	cbz	x8, 0x51c88
0000000000051c00	b	0x51cf4
0000000000051c04	ldr	x8, [x22]
0000000000051c08	ldr	w9, [x8]
0000000000051c0c	mov	w10, #0x6550
0000000000051c10	movk	w10, #0x7470, lsl #16
0000000000051c14	eor	w9, w9, w10
0000000000051c18	ldur	w8, [x8, #0x3]
0000000000051c1c	mov	w10, #0x6974
0000000000051c20	movk	w10, #0x6564, lsl #16
0000000000051c24	eor	w8, w8, w10
0000000000051c28	orr	w8, w9, w8
0000000000051c2c	cbnz	w8, 0x51cf4
0000000000051c30	mov	w1, #0x4
0000000000051c34	b	0x51c8c
0000000000051c38	ldr	x22, [x22]
0000000000051c3c	ldr	w8, [x22]
0000000000051c40	mov	w9, #0x6c42
0000000000051c44	movk	w9, #0x626f, lsl #16
0000000000051c48	cmp	w8, w9
0000000000051c4c	b.ne	0x51cf4
0000000000051c50	mov	w1, #0x20
0000000000051c54	b	0x51c8c
0000000000051c58	ldr	x8, [x22]
0000000000051c5c	ldr	x9, [x8]
0000000000051c60	mov	x10, #0x6843
0000000000051c64	movk	x10, #0x6d65, lsl #16
0000000000051c68	movk	x10, #0x7369, lsl #32
0000000000051c6c	movk	x10, #0x7274, lsl #48
0000000000051c70	eor	x9, x9, x10
0000000000051c74	ldrb	w8, [x8, #0x8]
0000000000051c78	mov	w10, #0x79
0000000000051c7c	eor	x8, x8, x10
0000000000051c80	orr	x8, x9, x8
0000000000051c84	cbnz	x8, 0x51cf4
0000000000051c88	mov	w1, #0x10
0000000000051c8c	cmp	w21, w1
0000000000051c90	b.eq	0x51ce0
0000000000051c94	mov	x0, x20
0000000000051c98	bl	0x573dfc ; symbol stub for: __ZN18cceMonomerTemplate14SetPolymerTypeE14ccePolymerType
0000000000051c9c	cmp	w21, #0x20
0000000000051ca0	b.ne	0x51cd8
0000000000051ca4	ldr	w8, [x19, #0x48]
0000000000051ca8	cbnz	w8, 0x51cd8
0000000000051cac	adrp	x1, 1475 ; 0x614000
0000000000051cb0	add	x1, x1, #0xcff ; literal pool for: ""
0000000000051cb4	add	x0, sp, #0x8
0000000000051cb8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000051cbc	add	x1, sp, #0x8
0000000000051cc0	mov	x0, x20
0000000000051cc4	bl	0x573e68 ; symbol stub for: __ZN18cceMonomerTemplate8SetCDXMLERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000051cc8	ldrsb	w8, [sp, #0x1f]
0000000000051ccc	tbz	w8, #0x1f, 0x51cd8
0000000000051cd0	ldr	x0, [sp, #0x8]
0000000000051cd4	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000051cd8	mov	x0, x19
0000000000051cdc	bl	__ZN28MonomerEditorDialogPresenter51UpdateNaturalAnalogForCurrentPolymerAndMonomerTypesEv
0000000000051ce0	ldp	x29, x30, [sp, #0x40]
0000000000051ce4	ldp	x20, x19, [sp, #0x30]
0000000000051ce8	ldp	x22, x21, [sp, #0x20]
0000000000051cec	add	sp, sp, #0x50
0000000000051cf0	ret
0000000000051cf4	mov	w0, #0x10
0000000000051cf8	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
0000000000051cfc	mov	x20, x0
0000000000051d00	adrp	x1, 1477 ; 0x616000
0000000000051d04	add	x1, x1, #0x42 ; literal pool for: "Incorrect polymer type"
0000000000051d08	bl	0x5753ec ; symbol stub for: __ZNSt13runtime_errorC1EPKc
0000000000051d0c	b	0x51d28
0000000000051d10	mov	w0, #0x10
0000000000051d14	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
0000000000051d18	mov	x20, x0
0000000000051d1c	adrp	x1, 1476 ; 0x615000
0000000000051d20	add	x1, x1, #0xeed ; literal pool for: "The polymer type is not editable"
0000000000051d24	bl	0x5753ec ; symbol stub for: __ZNSt13runtime_errorC1EPKc
0000000000051d28	adrp	x1, 1577 ; 0x67a000
0000000000051d2c	ldr	x1, [x1, #0x968] ; literal pool symbol address: __ZTISt13runtime_error
0000000000051d30	adrp	x2, 1577 ; 0x67a000
0000000000051d34	ldr	x2, [x2, #0x2e8] ; literal pool symbol address: __ZNSt13runtime_errorD1Ev
0000000000051d38	mov	x0, x20
0000000000051d3c	bl	0x575a58 ; symbol stub for: ___cxa_throw
0000000000051d40	mov	x19, x0
0000000000051d44	ldrsb	w8, [sp, #0x1f]
0000000000051d48	tbz	w8, #0x1f, 0x51d68
0000000000051d4c	ldr	x0, [sp, #0x8]
0000000000051d50	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000051d54	b	0x51d68
0000000000051d58	b	0x51d5c
0000000000051d5c	mov	x19, x0
0000000000051d60	mov	x0, x20
0000000000051d64	bl	0x575a10 ; symbol stub for: ___cxa_free_exception
0000000000051d68	mov	x0, x19
0000000000051d6c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `MonomerEditorDialogPresenter::SaveAsNewVersion()`

- **符号原名**：`__ZN28MonomerEditorDialogPresenter16SaveAsNewVersionEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：154 行

```asm
000000000005303c	sub	sp, sp, #0xc0
0000000000053040	stp	x22, x21, [sp, #0x90]
0000000000053044	stp	x20, x19, [sp, #0xa0]
0000000000053048	stp	x29, x30, [sp, #0xb0]
000000000005304c	add	x29, sp, #0xb0
0000000000053050	mov	x19, x0
0000000000053054	add	x20, x0, #0x28
0000000000053058	mov	x0, x20
000000000005305c	mov	w1, #0x0
0000000000053060	bl	0x573dd8 ; symbol stub for: __ZN18cceMonomerTemplate13SetDeprecatedEb
0000000000053064	mov	x0, x19
0000000000053068	bl	__ZNK28MonomerEditorDialogPresenter16GetVersionNumberEv
000000000005306c	str	w0, [sp, #0x8]
0000000000053070	add	x1, sp, #0x8
0000000000053074	mov	x0, x20
0000000000053078	bl	0x573db4 ; symbol stub for: __ZN18cceMonomerTemplate10SetVersionERKj
000000000005307c	mov	x0, x19
0000000000053080	bl	__ZNK28MonomerEditorDialogPresenter8ValidateEv
0000000000053084	mov	w21, #0x0
0000000000053088	cbz	w0, 0x53108
000000000005308c	bl	__ZN17LocatableServiceTI17cceMonomerManagerE10GetServiceEv
0000000000053090	mov	x21, x0
0000000000053094	mov	x0, x20
0000000000053098	bl	0x574e10 ; symbol stub for: __ZNK18cceMonomerTemplate12GetNamespaceEv
000000000005309c	mov	x1, x0
00000000000530a0	sub	x8, x29, #0x30
00000000000530a4	mov	x0, x21
00000000000530a8	bl	0x574d5c ; symbol stub for: __ZNK17cceMonomerManager10GetLibraryERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000000530ac	ldur	x0, [x29, #-0x30]
00000000000530b0	cbz	x0, 0x53120
00000000000530b4	sub	x21, x29, #0x48
00000000000530b8	sub	x8, x29, #0x48
00000000000530bc	mov	x1, x20
00000000000530c0	bl	0x573ca0 ; symbol stub for: __ZN17cceMonomerLibrary18AddMonomerTemplateERK18cceMonomerTemplate
00000000000530c4	add	x8, sp, #0x8
00000000000530c8	add	x0, x8, #0x8
00000000000530cc	add	x20, x21, #0x8
00000000000530d0	ldp	x8, x9, [x29, #-0x48]
00000000000530d4	stp	xzr, xzr, [x29, #-0x48]
00000000000530d8	ldr	x10, [x19, #0x240]
00000000000530dc	str	x8, [x19, #0x240]
00000000000530e0	ldr	x8, [x19, #0x248]
00000000000530e4	str	x9, [x19, #0x248]
00000000000530e8	stp	x10, x8, [sp, #0x8]
00000000000530ec	bl	__ZN5boost6detail12shared_countD2Ev
00000000000530f0	mov	x0, x20
00000000000530f4	bl	__ZN5boost6detail12shared_countD2Ev
00000000000530f8	mov	w21, #0x1
00000000000530fc	sub	x8, x29, #0x30
0000000000053100	add	x0, x8, #0x8
0000000000053104	bl	__ZN5boost6detail12shared_countD2Ev
0000000000053108	mov	x0, x21
000000000005310c	ldp	x29, x30, [sp, #0xb0]
0000000000053110	ldp	x20, x19, [sp, #0xa0]
0000000000053114	ldp	x22, x21, [sp, #0x90]
0000000000053118	add	sp, sp, #0xc0
000000000005311c	ret
0000000000053120	mov	w0, #0x20
0000000000053124	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
0000000000053128	mov	x20, x0
000000000005312c	adrp	x1, 1474 ; 0x615000
0000000000053130	add	x1, x1, #0xf3e ; literal pool for: "library"
0000000000053134	add	x0, sp, #0x8
0000000000053138	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000005313c	adrp	x1, 1474 ; 0x615000
0000000000053140	add	x1, x1, #0xf46 ; literal pool for: "/Users/jenkins/workspace/DSK/develop/ChemDrawMac/source/ChemDraw/DLLs/ChemDrawBase/X-Platform/MonomerEditorDialogPresenter.cpp"
0000000000053144	sub	x0, x29, #0x48
0000000000053148	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000005314c	mov	w21, #0x1
0000000000053150	add	x1, sp, #0x8
0000000000053154	sub	x2, x29, #0x48
0000000000053158	mov	x0, x20
000000000005315c	mov	w3, #0x27e
0000000000053160	bl	0x574060 ; symbol stub for: __ZN22InternalErrorExceptionC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_i
0000000000053164	mov	w21, #0x0
0000000000053168	adrp	x1, 1575 ; 0x67a000
000000000005316c	ldr	x1, [x1, #0x878] ; literal pool symbol address: __ZTI22InternalErrorException
0000000000053170	adrp	x2, 1574 ; 0x679000
0000000000053174	ldr	x2, [x2, #0x3a0] ; literal pool symbol address: __ZN22InternalErrorExceptionD1Ev
0000000000053178	mov	x0, x20
000000000005317c	bl	0x575a58 ; symbol stub for: ___cxa_throw
0000000000053180	brk	#0x1
0000000000053184	mov	x19, x0
0000000000053188	ldursb	w8, [x29, #-0x31]
000000000005318c	tbz	w8, #0x1f, 0x53198
0000000000053190	ldur	x0, [x29, #-0x48]
0000000000053194	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000053198	ldrsb	w8, [sp, #0x1f]
000000000005319c	tbz	w8, #0x1f, 0x531b0
00000000000531a0	ldr	x0, [sp, #0x8]
00000000000531a4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000531a8	tbnz	w21, #0x0, 0x531d4
00000000000531ac	b	0x531dc
00000000000531b0	cbnz	w21, 0x531d4
00000000000531b4	b	0x531dc
00000000000531b8	mov	x19, x0
00000000000531bc	ldrsb	w8, [sp, #0x1f]
00000000000531c0	tbz	w8, #0x1f, 0x531d4
00000000000531c4	ldr	x0, [sp, #0x8]
00000000000531c8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000531cc	b	0x531d4
00000000000531d0	mov	x19, x0
00000000000531d4	mov	x0, x20
00000000000531d8	bl	0x575a10 ; symbol stub for: ___cxa_free_exception
00000000000531dc	sub	x8, x29, #0x30
00000000000531e0	add	x0, x8, #0x8
00000000000531e4	bl	__ZN5boost6detail12shared_countD2Ev
00000000000531e8	mov	x0, x19
00000000000531ec	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
00000000000531f0	mov	x19, x1
00000000000531f4	bl	0x5759f8 ; symbol stub for: ___cxa_begin_catch
00000000000531f8	cmp	w19, #0x2
00000000000531fc	b.ne	0x5322c
0000000000053200	add	x8, sp, #0x8
0000000000053204	bl	__ZN14AlertPresenter26AlertPresenterForExceptionERKSt9exception
0000000000053208	add	x0, sp, #0x8
000000000005320c	mov	w1, #0x0
0000000000053210	bl	__ZN14AlertPresenter9SetIconIDEs
0000000000053214	add	x0, sp, #0x8
0000000000053218	bl	__ZNK14AlertPresenter7PresentEv
000000000005321c	add	x0, sp, #0x8
0000000000053220	bl	__ZN14AlertPresenterD1Ev
0000000000053224	bl	0x575a04 ; symbol stub for: ___cxa_end_catch
0000000000053228	b	0x53254
000000000005322c	add	x8, sp, #0x8
0000000000053230	bl	__ZN14AlertPresenter29AlertPresenterForUnknownErrorEv
0000000000053234	add	x0, sp, #0x8
0000000000053238	mov	w1, #0x0
000000000005323c	bl	__ZN14AlertPresenter9SetIconIDEs
0000000000053240	add	x0, sp, #0x8
0000000000053244	bl	__ZNK14AlertPresenter7PresentEv
0000000000053248	add	x0, sp, #0x8
000000000005324c	bl	__ZN14AlertPresenterD1Ev
0000000000053250	bl	0x575a04 ; symbol stub for: ___cxa_end_catch
0000000000053254	mov	w21, #0x0
0000000000053258	b	0x530fc
000000000005325c	b	0x53268
0000000000053260	mov	x19, x0
0000000000053264	b	0x53284
0000000000053268	mov	x19, x0
000000000005326c	b	0x531dc
0000000000053270	mov	x19, x0
0000000000053274	b	0x53298
0000000000053278	mov	x19, x0
000000000005327c	add	x0, sp, #0x8
0000000000053280	bl	__ZN14AlertPresenterD1Ev
0000000000053284	bl	0x575a04 ; symbol stub for: ___cxa_end_catch
0000000000053288	b	0x531dc
000000000005328c	mov	x19, x0
0000000000053290	add	x0, sp, #0x8
0000000000053294	bl	__ZN14AlertPresenterD1Ev
0000000000053298	bl	0x575a04 ; symbol stub for: ___cxa_end_catch
000000000005329c	b	0x531dc
00000000000532a0	bl	___clang_call_terminate
```

### `MonomerEditorDialogPresenter::SetCDXML(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN28MonomerEditorDialogPresenter8SetCDXMLERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：136 行

```asm
00000000000527b4	sub	sp, sp, #0x90
00000000000527b8	stp	x24, x23, [sp, #0x50]
00000000000527bc	stp	x22, x21, [sp, #0x60]
00000000000527c0	stp	x20, x19, [sp, #0x70]
00000000000527c4	stp	x29, x30, [sp, #0x80]
00000000000527c8	add	x29, sp, #0x80
00000000000527cc	mov	x20, x1
00000000000527d0	mov	x19, x0
00000000000527d4	bl	__ZNK28MonomerEditorDialogPresenter19IsStructureEditableEv
00000000000527d8	cbz	w0, 0x527f8
00000000000527dc	mov	x0, x19
00000000000527e0	bl	__ZNK28MonomerEditorDialogPresenter19IsStructureEditableEv
00000000000527e4	cbz	w0, 0x52800
00000000000527e8	add	x0, x19, #0x28
00000000000527ec	add	x8, sp, #0x30
00000000000527f0	bl	0x574ed0 ; symbol stub for: __ZNK18cceMonomerTemplate24GetAttachmentPointLabelsEv
00000000000527f4	b	0x52808
00000000000527f8	mov	w19, #0x1
00000000000527fc	b	0x52960
0000000000052800	stp	xzr, xzr, [sp, #0x30]
0000000000052804	str	xzr, [sp, #0x40]
0000000000052808	add	x21, x19, #0x28
000000000005280c	mov	x0, x21
0000000000052810	mov	x1, x20
0000000000052814	bl	0x573e68 ; symbol stub for: __ZN18cceMonomerTemplate8SetCDXMLERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000052818	mov	x0, x19
000000000005281c	bl	__ZNK28MonomerEditorDialogPresenter19IsStructureEditableEv
0000000000052820	cbz	w0, 0x52838
0000000000052824	add	x8, sp, #0x18
0000000000052828	mov	x0, x21
000000000005282c	bl	0x574ed0 ; symbol stub for: __ZNK18cceMonomerTemplate24GetAttachmentPointLabelsEv
0000000000052830	ldp	x20, x21, [sp, #0x18]
0000000000052834	b	0x52848
0000000000052838	mov	x20, #0x0
000000000005283c	mov	x21, #0x0
0000000000052840	stp	xzr, xzr, [sp, #0x18]
0000000000052844	str	xzr, [sp, #0x28]
0000000000052848	ldp	x22, x23, [sp, #0x30]
000000000005284c	sub	x8, x23, x22
0000000000052850	sub	x9, x21, x20
0000000000052854	cmp	x8, x9
0000000000052858	b.ne	0x52890
000000000005285c	cmp	x22, x23
0000000000052860	b.eq	0x52884
0000000000052864	mov	x0, sp
0000000000052868	mov	x1, x22
000000000005286c	mov	x2, x20
0000000000052870	bl	__ZNKSt3__110__equal_toclB8ue170006INS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_EEbRKT_RKT0_
0000000000052874	cbz	w0, 0x5288c
0000000000052878	add	x22, x22, #0x18
000000000005287c	add	x20, x20, #0x18
0000000000052880	b	0x5285c
0000000000052884	mov	w19, #0x0
0000000000052888	b	0x52940
000000000005288c	ldp	x20, x21, [sp, #0x18]
0000000000052890	ldrsb	w8, [x19, #0x227]
0000000000052894	tbnz	w8, #0x1f, 0x528b0
0000000000052898	add	x8, x19, #0x210
000000000005289c	ldr	q0, [x8]
00000000000528a0	str	q0, [sp]
00000000000528a4	ldr	x8, [x8, #0x10]
00000000000528a8	str	x8, [sp, #0x10]
00000000000528ac	b	0x528c0
00000000000528b0	ldr	x1, [x19, #0x210]
00000000000528b4	ldr	x2, [x19, #0x218]
00000000000528b8	mov	x0, sp
00000000000528bc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000000528c0	mov	x2, sp
00000000000528c4	sub	x3, x29, #0x38
00000000000528c8	mov	x0, x20
00000000000528cc	mov	x1, x21
00000000000528d0	bl	__ZNSt3__111__find_implB8ue170006IPKNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES8_S6_NS_10__identityEEET_SA_T0_RKT1_RT2_
00000000000528d4	sub	x8, x0, x20
00000000000528d8	add	x20, x20, x8
00000000000528dc	ldr	x21, [sp, #0x20]
00000000000528e0	ldrsb	w8, [sp, #0x17]
00000000000528e4	tbz	w8, #0x1f, 0x528f0
00000000000528e8	ldr	x0, [sp]
00000000000528ec	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000528f0	cmp	x20, x21
00000000000528f4	b.ne	0x5293c
00000000000528f8	ldp	x1, x8, [sp, #0x18]
00000000000528fc	cmp	x1, x8
0000000000052900	b.eq	0x52910
0000000000052904	mov	x0, x19
0000000000052908	bl	__ZN28MonomerEditorDialogPresenter26SetSelectedAttachmentPointERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000005290c	b	0x5293c
0000000000052910	adrp	x1, 1474 ; 0x614000
0000000000052914	add	x1, x1, #0xcff ; literal pool for: ""
0000000000052918	mov	x0, sp
000000000005291c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000052920	mov	x1, sp
0000000000052924	mov	x0, x19
0000000000052928	bl	__ZN28MonomerEditorDialogPresenter26SetSelectedAttachmentPointERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000005292c	ldrsb	w8, [sp, #0x17]
0000000000052930	tbz	w8, #0x1f, 0x5293c
0000000000052934	ldr	x0, [sp]
0000000000052938	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000005293c	mov	w19, #0x1
0000000000052940	add	x8, sp, #0x18
0000000000052944	str	x8, [sp]
0000000000052948	mov	x0, sp
000000000005294c	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
0000000000052950	add	x8, sp, #0x30
0000000000052954	str	x8, [sp, #0x18]
0000000000052958	add	x0, sp, #0x18
000000000005295c	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
0000000000052960	mov	x0, x19
0000000000052964	ldp	x29, x30, [sp, #0x80]
0000000000052968	ldp	x20, x19, [sp, #0x70]
000000000005296c	ldp	x22, x21, [sp, #0x60]
0000000000052970	ldp	x24, x23, [sp, #0x50]
0000000000052974	add	sp, sp, #0x90
0000000000052978	ret
000000000005297c	mov	x19, x0
0000000000052980	ldrsb	w8, [sp, #0x17]
0000000000052984	tbz	w8, #0x1f, 0x529a0
0000000000052988	ldr	x0, [sp]
000000000005298c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000052990	b	0x529a0
0000000000052994	b	0x5299c
0000000000052998	b	0x5299c
000000000005299c	mov	x19, x0
00000000000529a0	add	x8, sp, #0x18
00000000000529a4	str	x8, [sp]
00000000000529a8	mov	x0, sp
00000000000529ac	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
00000000000529b0	b	0x529bc
00000000000529b4	b	0x529b8
00000000000529b8	mov	x19, x0
00000000000529bc	add	x8, sp, #0x30
00000000000529c0	str	x8, [sp, #0x18]
00000000000529c4	add	x0, sp, #0x18
00000000000529c8	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
00000000000529cc	mov	x0, x19
00000000000529d0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `MonomerEditorDialogPresenter::UpdateCollectionType()`

- **符号原名**：`__ZN28MonomerEditorDialogPresenter20UpdateCollectionTypeEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：133 行

```asm
0000000000053550	sub	sp, sp, #0xd0
0000000000053554	stp	x22, x21, [sp, #0xa0]
0000000000053558	stp	x20, x19, [sp, #0xb0]
000000000005355c	stp	x29, x30, [sp, #0xc0]
0000000000053560	add	x29, sp, #0xc0
0000000000053564	mov	x20, x0
0000000000053568	add	x19, x0, #0x28
000000000005356c	mov	x0, x19
0000000000053570	bl	0x574e64 ; symbol stub for: __ZNK18cceMonomerTemplate14GetPolymerTypeEv
0000000000053574	cmp	w0, #0x20
0000000000053578	ccmp	w0, #0x10, #0x4, ne
000000000005357c	b.ne	0x535ac
0000000000053580	stp	xzr, xzr, [sp, #0x30]
0000000000053584	str	xzr, [sp, #0x40]
0000000000053588	add	x20, sp, #0x30
000000000005358c	add	x2, sp, #0x30
0000000000053590	mov	x0, x19
0000000000053594	mov	w1, #0x0
0000000000053598	bl	0x573e50 ; symbol stub for: __ZN18cceMonomerTemplate27SetCollectionTypeAndMembersENS_14CollectionTypeERKNSt3__16vectorINS_16CollectionMemberENS1_9allocatorIS3_EEEE
000000000005359c	str	x20, [sp, #0x8]
00000000000535a0	add	x0, sp, #0x8
00000000000535a4	bl	__ZNSt3__16vectorIN18cceMonomerTemplate16CollectionMemberENS_9allocatorIS2_EEE16__destroy_vectorclB8ue170006Ev
00000000000535a8	b	0x536cc
00000000000535ac	bl	__ZN17LocatableServiceTI17cceMonomerManagerE10GetServiceEv
00000000000535b0	mov	x21, x0
00000000000535b4	mov	x0, x19
00000000000535b8	bl	0x574e10 ; symbol stub for: __ZNK18cceMonomerTemplate12GetNamespaceEv
00000000000535bc	mov	x1, x0
00000000000535c0	sub	x22, x29, #0x38
00000000000535c4	sub	x8, x29, #0x38
00000000000535c8	mov	x0, x21
00000000000535cc	bl	0x574d5c ; symbol stub for: __ZNK17cceMonomerManager10GetLibraryERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000000535d0	ldur	x8, [x29, #-0x38]
00000000000535d4	cbz	x8, 0x536c4
00000000000535d8	add	x8, sp, #0x30
00000000000535dc	mov	x0, x19
00000000000535e0	bl	0x574ea0 ; symbol stub for: __ZNK18cceMonomerTemplate19GetUniqueIdentifierEv
00000000000535e4	add	x0, sp, #0x30
00000000000535e8	mov	w1, #0x0
00000000000535ec	bl	0x573f70 ; symbol stub for: __ZN20cceMonomerIdentifier10SetVersionEj
00000000000535f0	ldur	x0, [x29, #-0x38]
00000000000535f4	add	x8, sp, #0x20
00000000000535f8	add	x1, sp, #0x30
00000000000535fc	mov	w2, #0x1
0000000000053600	bl	0x574d08 ; symbol stub for: __ZNK17cceMonomerLibrary10GetMonomerERK20cceMonomerIdentifierNS_15DeprecationModeE
0000000000053604	ldr	x8, [sp, #0x20]
0000000000053608	cbz	x8, 0x53660
000000000005360c	ldr	w9, [x20, #0x48]
0000000000053610	cbnz	w9, 0x5364c
0000000000053614	ldr	w9, [x8, #0x20]
0000000000053618	cbz	w9, 0x5364c
000000000005361c	adrp	x1, 1473 ; 0x614000
0000000000053620	add	x1, x1, #0xcff ; literal pool for: ""
0000000000053624	add	x0, sp, #0x8
0000000000053628	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000005362c	add	x1, sp, #0x8
0000000000053630	mov	x0, x19
0000000000053634	bl	0x573e68 ; symbol stub for: __ZN18cceMonomerTemplate8SetCDXMLERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000053638	ldrsb	w8, [sp, #0x1f]
000000000005363c	tbz	w8, #0x1f, 0x53648
0000000000053640	ldr	x0, [sp, #0x8]
0000000000053644	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000053648	ldr	x8, [sp, #0x20]
000000000005364c	ldr	w1, [x8, #0x20]
0000000000053650	add	x2, x8, #0x28
0000000000053654	mov	x0, x19
0000000000053658	bl	0x573e50 ; symbol stub for: __ZN18cceMonomerTemplate27SetCollectionTypeAndMembersENS_14CollectionTypeERKNSt3__16vectorINS_16CollectionMemberENS1_9allocatorIS3_EEEE
000000000005365c	b	0x53688
0000000000053660	stp	xzr, xzr, [sp, #0x8]
0000000000053664	str	xzr, [sp, #0x18]
0000000000053668	add	x20, sp, #0x8
000000000005366c	add	x2, sp, #0x8
0000000000053670	mov	x0, x19
0000000000053674	mov	w1, #0x0
0000000000053678	bl	0x573e50 ; symbol stub for: __ZN18cceMonomerTemplate27SetCollectionTypeAndMembersENS_14CollectionTypeERKNSt3__16vectorINS_16CollectionMemberENS1_9allocatorIS3_EEEE
000000000005367c	stur	x20, [x29, #-0x28]
0000000000053680	sub	x0, x29, #0x28
0000000000053684	bl	__ZNSt3__16vectorIN18cceMonomerTemplate16CollectionMemberENS_9allocatorIS2_EEE16__destroy_vectorclB8ue170006Ev
0000000000053688	add	x8, sp, #0x20
000000000005368c	add	x0, x8, #0x8
0000000000053690	bl	__ZN5boost6detail12shared_countD2Ev
0000000000053694	ldrsb	w8, [sp, #0x87]
0000000000053698	tbz	w8, #0x1f, 0x536a4
000000000005369c	ldr	x0, [sp, #0x70]
00000000000536a0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000536a4	ldrsb	w8, [sp, #0x5f]
00000000000536a8	tbz	w8, #0x1f, 0x536b4
00000000000536ac	ldr	x0, [sp, #0x48]
00000000000536b0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000536b4	ldrsb	w8, [sp, #0x47]
00000000000536b8	tbz	w8, #0x1f, 0x536c4
00000000000536bc	ldr	x0, [sp, #0x30]
00000000000536c0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000536c4	add	x0, x22, #0x8
00000000000536c8	bl	__ZN5boost6detail12shared_countD2Ev
00000000000536cc	ldp	x29, x30, [sp, #0xc0]
00000000000536d0	ldp	x20, x19, [sp, #0xb0]
00000000000536d4	ldp	x22, x21, [sp, #0xa0]
00000000000536d8	add	sp, sp, #0xd0
00000000000536dc	ret
00000000000536e0	mov	x19, x0
00000000000536e4	ldrsb	w8, [sp, #0x1f]
00000000000536e8	tbz	w8, #0x1f, 0x53714
00000000000536ec	ldr	x0, [sp, #0x8]
00000000000536f0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000536f4	b	0x53714
00000000000536f8	b	0x53710
00000000000536fc	mov	x19, x0
0000000000053700	stur	x20, [x29, #-0x28]
0000000000053704	sub	x0, x29, #0x28
0000000000053708	bl	__ZNSt3__16vectorIN18cceMonomerTemplate16CollectionMemberENS_9allocatorIS2_EEE16__destroy_vectorclB8ue170006Ev
000000000005370c	b	0x53714
0000000000053710	mov	x19, x0
0000000000053714	add	x8, sp, #0x20
0000000000053718	add	x0, x8, #0x8
000000000005371c	bl	__ZN5boost6detail12shared_countD2Ev
0000000000053720	b	0x5372c
0000000000053724	b	0x53728
0000000000053728	mov	x19, x0
000000000005372c	add	x0, sp, #0x30
0000000000053730	bl	__ZN20cceMonomerIdentifierD1Ev
0000000000053734	b	0x5373c
0000000000053738	mov	x19, x0
000000000005373c	sub	x8, x29, #0x38
0000000000053740	add	x0, x8, #0x8
0000000000053744	bl	__ZN5boost6detail12shared_countD2Ev
0000000000053748	b	0x5375c
000000000005374c	mov	x19, x0
0000000000053750	str	x20, [sp, #0x8]
0000000000053754	add	x0, sp, #0x8
0000000000053758	bl	__ZNSt3__16vectorIN18cceMonomerTemplate16CollectionMemberENS_9allocatorIS2_EEE16__destroy_vectorclB8ue170006Ev
000000000005375c	mov	x0, x19
0000000000053760	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `MonomerEditorDialogPresenter::GetMonomerTypesForCurrentPolymerType() const`

- **符号原名**：`__ZNK28MonomerEditorDialogPresenter36GetMonomerTypesForCurrentPolymerTypeEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：131 行

```asm
0000000000052418	sub	sp, sp, #0xc0
000000000005241c	stp	x28, x27, [sp, #0x60]
0000000000052420	stp	x26, x25, [sp, #0x70]
0000000000052424	stp	x24, x23, [sp, #0x80]
0000000000052428	stp	x22, x21, [sp, #0x90]
000000000005242c	stp	x20, x19, [sp, #0xa0]
0000000000052430	stp	x29, x30, [sp, #0xb0]
0000000000052434	add	x29, sp, #0xb0
0000000000052438	mov	x19, x8
000000000005243c	add	x0, x0, #0x28
0000000000052440	add	x8, sp, #0x20
0000000000052444	bl	0x574eb8 ; symbol stub for: __ZNK18cceMonomerTemplate22GetAllowedMonomerTypesEv
0000000000052448	stp	xzr, xzr, [x19]
000000000005244c	str	xzr, [x19, #0x10]
0000000000052450	ldp	x20, x22, [sp, #0x20]
0000000000052454	cmp	x20, x22
0000000000052458	b.eq	0x52594
000000000005245c	adrp	x24, 1475 ; 0x615000
0000000000052460	add	x24, x24, #0xf0e ; literal pool for: "Unspecified"
0000000000052464	adrp	x25, 1476 ; 0x616000
0000000000052468	add	x25, x25, #0x60 ; literal pool for: "Backbone"
000000000005246c	add	x21, x19, #0x10
0000000000052470	mov	x26, #-0x5555555555555556
0000000000052474	movk	x26, #0xaaab
0000000000052478	mov	w28, #0x18
000000000005247c	adrp	x27, 1476 ; 0x616000
0000000000052480	add	x27, x27, #0x59 ; literal pool for: "Branch"
0000000000052484	ldr	w8, [x20]
0000000000052488	cmp	w8, #0x2
000000000005248c	csel	x9, x25, x24, eq
0000000000052490	cmp	w8, #0x4
0000000000052494	csel	x1, x27, x9, eq
0000000000052498	add	x0, sp, #0x8
000000000005249c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000000524a0	ldp	x9, x8, [x19, #0x8]
00000000000524a4	cmp	x9, x8
00000000000524a8	mov	x11, #-0x5555555555555556
00000000000524ac	movk	x11, #0xaaa, lsl #48
00000000000524b0	b.hs	0x524d0
00000000000524b4	ldur	q0, [sp, #0x8]
00000000000524b8	ldr	x8, [sp, #0x18]
00000000000524bc	str	x8, [x9, #0x10]
00000000000524c0	str	q0, [x9]
00000000000524c4	add	x8, x9, #0x18
00000000000524c8	str	x8, [x19, #0x8]
00000000000524cc	b	0x52584
00000000000524d0	ldr	x10, [x19]
00000000000524d4	sub	x9, x9, x10
00000000000524d8	asr	x9, x9, #3
00000000000524dc	mul	x23, x9, x26
00000000000524e0	add	x9, x23, #0x1
00000000000524e4	cmp	x9, x11
00000000000524e8	b.hi	0x525c4
00000000000524ec	sub	x8, x8, x10
00000000000524f0	asr	x8, x8, #3
00000000000524f4	mul	x8, x8, x26
00000000000524f8	lsl	x10, x8, #1
00000000000524fc	cmp	x10, x9
0000000000052500	csel	x9, x10, x9, hi
0000000000052504	mov	x10, #0x5555555555555555
0000000000052508	movk	x10, #0x555, lsl #48
000000000005250c	cmp	x8, x10
0000000000052510	mov	x8, #-0x5555555555555556
0000000000052514	movk	x8, #0xaaa, lsl #48
0000000000052518	csel	x1, x9, x8, lo
000000000005251c	str	x21, [sp, #0x58]
0000000000052520	cbz	x1, 0x52530
0000000000052524	mov	x0, x21
0000000000052528	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorINS_12basic_stringIcNS_11char_traitsIcEENS1_IcEEEEEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERSA_m
000000000005252c	b	0x52534
0000000000052530	mov	x0, #0x0
0000000000052534	madd	x8, x23, x28, x0
0000000000052538	stp	x0, x8, [sp, #0x38]
000000000005253c	madd	x9, x1, x28, x0
0000000000052540	str	x9, [sp, #0x50]
0000000000052544	ldur	q0, [sp, #0x8]
0000000000052548	ldr	x9, [sp, #0x18]
000000000005254c	str	x9, [x8, #0x10]
0000000000052550	str	q0, [x8], #0x18
0000000000052554	stp	xzr, xzr, [sp, #0x10]
0000000000052558	str	xzr, [sp, #0x8]
000000000005255c	str	x8, [sp, #0x48]
0000000000052560	add	x1, sp, #0x38
0000000000052564	mov	x0, x19
0000000000052568	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE26__swap_out_circular_bufferERNS_14__split_bufferIS6_RS7_EE
000000000005256c	add	x0, sp, #0x38
0000000000052570	bl	__ZNSt3__114__split_bufferINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEERNS4_IS6_EEED2Ev
0000000000052574	ldrsb	w8, [sp, #0x1f]
0000000000052578	tbz	w8, #0x1f, 0x52584
000000000005257c	ldr	x0, [sp, #0x8]
0000000000052580	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000052584	add	x20, x20, #0x4
0000000000052588	cmp	x20, x22
000000000005258c	b.ne	0x52484
0000000000052590	ldr	x20, [sp, #0x20]
0000000000052594	cbz	x20, 0x525a4
0000000000052598	str	x20, [sp, #0x28]
000000000005259c	mov	x0, x20
00000000000525a0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000525a4	ldp	x29, x30, [sp, #0xb0]
00000000000525a8	ldp	x20, x19, [sp, #0xa0]
00000000000525ac	ldp	x22, x21, [sp, #0x90]
00000000000525b0	ldp	x24, x23, [sp, #0x80]
00000000000525b4	ldp	x26, x25, [sp, #0x70]
00000000000525b8	ldp	x28, x27, [sp, #0x60]
00000000000525bc	add	sp, sp, #0xc0
00000000000525c0	ret
00000000000525c4	mov	x0, x19
00000000000525c8	bl	__ZNKSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE20__throw_length_errorB8ue170006Ev
00000000000525cc	brk	#0x1
00000000000525d0	b	0x525e4
00000000000525d4	mov	x20, x0
00000000000525d8	add	x0, sp, #0x38
00000000000525dc	bl	__ZNSt3__114__split_bufferINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEERNS4_IS6_EEED2Ev
00000000000525e0	b	0x525e8
00000000000525e4	mov	x20, x0
00000000000525e8	ldrsb	w8, [sp, #0x1f]
00000000000525ec	tbz	w8, #0x1f, 0x52600
00000000000525f0	ldr	x0, [sp, #0x8]
00000000000525f4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000525f8	b	0x52600
00000000000525fc	mov	x20, x0
0000000000052600	str	x19, [sp, #0x8]
0000000000052604	add	x0, sp, #0x8
0000000000052608	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
000000000005260c	ldr	x0, [sp, #0x20]
0000000000052610	cbz	x0, 0x5261c
0000000000052614	str	x0, [sp, #0x28]
0000000000052618	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000005261c	mov	x0, x20
0000000000052620	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `MonomerEditorDialogPresenter::SetAttachmentPointCDXML(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN28MonomerEditorDialogPresenter23SetAttachmentPointCDXMLERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：113 行

```asm
0000000000052dac	sub	sp, sp, #0x110
0000000000052db0	stp	x22, x21, [sp, #0xe0]
0000000000052db4	stp	x20, x19, [sp, #0xf0]
0000000000052db8	stp	x29, x30, [sp, #0x100]
0000000000052dbc	add	x29, sp, #0x100
0000000000052dc0	mov	x20, x1
0000000000052dc4	add	x19, x0, #0x28
0000000000052dc8	add	x21, x0, #0x210
0000000000052dcc	mov	x0, x19
0000000000052dd0	mov	x1, x21
0000000000052dd4	bl	0x574e88 ; symbol stub for: __ZNK18cceMonomerTemplate18HasAttachmentPointERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000052dd8	cbz	w0, 0x52ee4
0000000000052ddc	add	x8, sp, #0x40
0000000000052de0	mov	x0, x19
0000000000052de4	mov	x1, x21
0000000000052de8	bl	0x574e7c ; symbol stub for: __ZNK18cceMonomerTemplate18GetAttachmentPointERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000052dec	add	x8, sp, #0x10
0000000000052df0	add	x0, sp, #0x40
0000000000052df4	bl	0x574fd8 ; symbol stub for: __ZNK28cceMonomerTemplateAttachment12GetStructureEv
0000000000052df8	ldr	x0, [sp, #0x10]
0000000000052dfc	add	x8, sp, #0x28
0000000000052e00	bl	0x573310 ; symbol stub for: __Z19GetConnectionPointsPK11CDXDocument
0000000000052e04	add	x8, sp, #0x10
0000000000052e08	add	x0, x8, #0x8
0000000000052e0c	bl	__ZN5boost6detail12shared_countD2Ev
0000000000052e10	add	x0, sp, #0x40
0000000000052e14	mov	x1, x20
0000000000052e18	bl	0x574174 ; symbol stub for: __ZN28cceMonomerTemplateAttachment8SetCDXMLERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000052e1c	mov	x8, sp
0000000000052e20	add	x0, sp, #0x40
0000000000052e24	bl	0x574fd8 ; symbol stub for: __ZNK28cceMonomerTemplateAttachment12GetStructureEv
0000000000052e28	ldr	x0, [sp]
0000000000052e2c	add	x8, sp, #0x10
0000000000052e30	bl	0x573310 ; symbol stub for: __Z19GetConnectionPointsPK11CDXDocument
0000000000052e34	mov	x8, sp
0000000000052e38	add	x0, x8, #0x8
0000000000052e3c	bl	__ZN5boost6detail12shared_countD2Ev
0000000000052e40	add	x1, sp, #0x40
0000000000052e44	mov	x0, x19
0000000000052e48	bl	0x573e38 ; symbol stub for: __ZN18cceMonomerTemplate21UpdateAttachmentPointERK28cceMonomerTemplateAttachment
0000000000052e4c	ldp	x0, x8, [sp, #0x28]
0000000000052e50	sub	x9, x8, x0
0000000000052e54	ldp	x8, x10, [sp, #0x10]
0000000000052e58	sub	x10, x10, x8
0000000000052e5c	cmp	x9, x10
0000000000052e60	cset	w19, ne
0000000000052e64	cbz	x8, 0x52e78
0000000000052e68	str	x8, [sp, #0x18]
0000000000052e6c	mov	x0, x8
0000000000052e70	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000052e74	ldr	x0, [sp, #0x28]
0000000000052e78	cbz	x0, 0x52e84
0000000000052e7c	str	x0, [sp, #0x30]
0000000000052e80	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000052e84	add	x8, sp, #0x40
0000000000052e88	add	x0, x8, #0x98
0000000000052e8c	bl	__ZN5boost6detail12shared_countD2Ev
0000000000052e90	ldrsb	w8, [sp, #0xcf]
0000000000052e94	tbz	w8, #0x1f, 0x52ea0
0000000000052e98	ldr	x0, [sp, #0xb8]
0000000000052e9c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000052ea0	ldrsb	w8, [sp, #0xa7]
0000000000052ea4	tbz	w8, #0x1f, 0x52eb0
0000000000052ea8	ldr	x0, [sp, #0x90]
0000000000052eac	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000052eb0	ldrsb	w8, [sp, #0x8f]
0000000000052eb4	tbz	w8, #0x1f, 0x52ec0
0000000000052eb8	ldr	x0, [sp, #0x78]
0000000000052ebc	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000052ec0	ldrsb	w8, [sp, #0x77]
0000000000052ec4	tbz	w8, #0x1f, 0x52ed0
0000000000052ec8	ldr	x0, [sp, #0x60]
0000000000052ecc	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000052ed0	ldrsb	w8, [sp, #0x5f]
0000000000052ed4	tbz	w8, #0x1f, 0x52ee8
0000000000052ed8	ldr	x0, [sp, #0x48]
0000000000052edc	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000052ee0	b	0x52ee8
0000000000052ee4	mov	w19, #0x0
0000000000052ee8	mov	x0, x19
0000000000052eec	ldp	x29, x30, [sp, #0x100]
0000000000052ef0	ldp	x20, x19, [sp, #0xf0]
0000000000052ef4	ldp	x22, x21, [sp, #0xe0]
0000000000052ef8	add	sp, sp, #0x110
0000000000052efc	ret
0000000000052f00	mov	x19, x0
0000000000052f04	ldr	x0, [sp, #0x10]
0000000000052f08	cbz	x0, 0x52f34
0000000000052f0c	str	x0, [sp, #0x18]
0000000000052f10	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000052f14	b	0x52f34
0000000000052f18	mov	x19, x0
0000000000052f1c	mov	x8, sp
0000000000052f20	add	x0, x8, #0x8
0000000000052f24	bl	__ZN5boost6detail12shared_countD2Ev
0000000000052f28	b	0x52f34
0000000000052f2c	b	0x52f30
0000000000052f30	mov	x19, x0
0000000000052f34	ldr	x0, [sp, #0x28]
0000000000052f38	cbz	x0, 0x52f60
0000000000052f3c	str	x0, [sp, #0x30]
0000000000052f40	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000052f44	b	0x52f60
0000000000052f48	mov	x19, x0
0000000000052f4c	add	x8, sp, #0x10
0000000000052f50	add	x0, x8, #0x8
0000000000052f54	bl	__ZN5boost6detail12shared_countD2Ev
0000000000052f58	b	0x52f60
0000000000052f5c	mov	x19, x0
0000000000052f60	add	x0, sp, #0x40
0000000000052f64	bl	__ZN28cceMonomerTemplateAttachmentD1Ev
0000000000052f68	mov	x0, x19
0000000000052f6c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `MonomerEditorDialogPresenter::MonomerEditorDialogPresenter(cceMonomerTemplate const&)`

- **符号原名**：`__ZN28MonomerEditorDialogPresenterC2ERK18cceMonomerTemplate`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：87 行

```asm
000000000005169c	sub	sp, sp, #0x50
00000000000516a0	stp	x22, x21, [sp, #0x20]
00000000000516a4	stp	x20, x19, [sp, #0x30]
00000000000516a8	stp	x29, x30, [sp, #0x40]
00000000000516ac	add	x29, sp, #0x40
00000000000516b0	mov	x21, x1
00000000000516b4	mov	x19, x0
00000000000516b8	bl	__ZN15DialogPresenterC2Ev
00000000000516bc	adrp	x8, 1580 ; 0x67d000
00000000000516c0	add	x8, x8, #0xdd8
00000000000516c4	str	x8, [x0]
00000000000516c8	str	wzr, [x0, #0x20]
00000000000516cc	add	x20, x0, #0x28
00000000000516d0	mov	x0, x20
00000000000516d4	mov	x1, x21
00000000000516d8	bl	0x573e80 ; symbol stub for: __ZN18cceMonomerTemplateC1ERKS_
00000000000516dc	add	x21, x19, #0x210
00000000000516e0	add	x0, x19, #0x250
00000000000516e4	movi.2d	v0, #0000000000000000
00000000000516e8	stp	q0, q0, [x19, #0x230]
00000000000516ec	stp	q0, q0, [x19, #0x210]
00000000000516f0	mov	x1, sp
00000000000516f4	add	x2, sp, #0x18
00000000000516f8	bl	__ZN5boost8signals26signalIFvbENS0_19optional_last_valueIvEEiNSt3__14lessIiEENS_8functionIS2_EENS8_IFvRKNS0_10connectionEbEEENS0_5mutexEEC2ERKS4_RKS7_
00000000000516fc	mov	x0, x19
0000000000051700	bl	__ZNK28MonomerEditorDialogPresenter19IsStructureEditableEv
0000000000051704	cbz	w0, 0x5172c
0000000000051708	mov	x8, sp
000000000005170c	mov	x0, x20
0000000000051710	bl	0x574ed0 ; symbol stub for: __ZNK18cceMonomerTemplate24GetAttachmentPointLabelsEv
0000000000051714	ldp	x1, x8, [sp]
0000000000051718	cmp	x8, x1
000000000005171c	b.eq	0x51734
0000000000051720	mov	x0, x21
0000000000051724	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
0000000000051728	b	0x51744
000000000005172c	stp	xzr, xzr, [sp]
0000000000051730	str	xzr, [sp, #0x10]
0000000000051734	adrp	x1, 1475 ; 0x614000
0000000000051738	add	x1, x1, #0xcff ; literal pool for: ""
000000000005173c	mov	x0, x21
0000000000051740	bl	0x5754ac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
0000000000051744	mov	x0, x19
0000000000051748	bl	__ZN28MonomerEditorDialogPresenter29UpdateStructureEditableStatusEv
000000000005174c	mov	x8, sp
0000000000051750	str	x8, [sp, #0x18]
0000000000051754	add	x0, sp, #0x18
0000000000051758	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
000000000005175c	mov	x0, x19
0000000000051760	ldp	x29, x30, [sp, #0x40]
0000000000051764	ldp	x20, x19, [sp, #0x30]
0000000000051768	ldp	x22, x21, [sp, #0x20]
000000000005176c	add	sp, sp, #0x50
0000000000051770	ret
0000000000051774	mov	x22, x0
0000000000051778	b	0x517b8
000000000005177c	mov	x22, x0
0000000000051780	b	0x517e8
0000000000051784	mov	x22, x0
0000000000051788	b	0x517a0
000000000005178c	mov	x22, x0
0000000000051790	mov	x8, sp
0000000000051794	str	x8, [sp, #0x18]
0000000000051798	add	x0, sp, #0x18
000000000005179c	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
00000000000517a0	adrp	x8, 1580 ; 0x67d000
00000000000517a4	add	x8, x8, #0xe38
00000000000517a8	add	x8, x8, #0x10
00000000000517ac	str	x8, [x19, #0x250]
00000000000517b0	add	x0, x19, #0x260
00000000000517b4	bl	__ZN5boost6detail12shared_countD2Ev
00000000000517b8	add	x0, x19, #0x248
00000000000517bc	bl	__ZN5boost6detail12shared_countD2Ev
00000000000517c0	ldrsb	w8, [x19, #0x23f]
00000000000517c4	tbz	w8, #0x1f, 0x517d0
00000000000517c8	ldr	x0, [x19, #0x228]
00000000000517cc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000517d0	ldrsb	w8, [x19, #0x227]
00000000000517d4	tbz	w8, #0x1f, 0x517e0
00000000000517d8	ldr	x0, [x21]
00000000000517dc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000517e0	mov	x0, x20
00000000000517e4	bl	__ZN18cceMonomerTemplateD2Ev
00000000000517e8	mov	x0, x19
00000000000517ec	bl	__ZN9PresenterD2Ev
00000000000517f0	mov	x0, x22
00000000000517f4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `MonomerEditorDialogPresenter::SetMonomerType(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN28MonomerEditorDialogPresenter14SetMonomerTypeERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：72 行

```asm
00000000000522f8	stp	x22, x21, [sp, #-0x30]!
00000000000522fc	stp	x20, x19, [sp, #0x10]
0000000000052300	stp	x29, x30, [sp, #0x20]
0000000000052304	add	x29, sp, #0x20
0000000000052308	mov	x19, x0
000000000005230c	ldrsb	w8, [x1, #0x17]
0000000000052310	tbnz	w8, #0x1f, 0x5232c
0000000000052314	and	w8, w8, #0xff
0000000000052318	cmp	w8, #0x6
000000000005231c	b.eq	0x52380
0000000000052320	cmp	w8, #0x8
0000000000052324	b.eq	0x52344
0000000000052328	b	0x52378
000000000005232c	ldr	x8, [x1, #0x8]
0000000000052330	cmp	x8, #0x6
0000000000052334	b.eq	0x523a4
0000000000052338	cmp	x8, #0x8
000000000005233c	b.ne	0x52378
0000000000052340	ldr	x1, [x1]
0000000000052344	ldr	x8, [x1]
0000000000052348	rev	x8, x8
000000000005234c	mov	x9, #0x6e65
0000000000052350	movk	x9, #0x626f, lsl #16
0000000000052354	movk	x9, #0x636b, lsl #32
0000000000052358	movk	x9, #0x4261, lsl #48
000000000005235c	cmp	x8, x9
0000000000052360	cset	w8, hi
0000000000052364	cset	w9, lo
0000000000052368	cmp	w8, w9
000000000005236c	mov	w8, #0x1
0000000000052370	cinc	w20, w8, eq
0000000000052374	b	0x523d4
0000000000052378	mov	w20, #0x1
000000000005237c	b	0x523d4
0000000000052380	ldr	w8, [x1]
0000000000052384	mov	w9, #0x7242
0000000000052388	movk	w9, #0x6e61, lsl #16
000000000005238c	eor	w8, w8, w9
0000000000052390	ldrh	w9, [x1, #0x4]
0000000000052394	mov	w10, #0x6863
0000000000052398	eor	w9, w9, w10
000000000005239c	orr	w8, w8, w9
00000000000523a0	b	0x523c8
00000000000523a4	ldr	x8, [x1]
00000000000523a8	ldr	w9, [x8]
00000000000523ac	mov	w10, #0x7242
00000000000523b0	movk	w10, #0x6e61, lsl #16
00000000000523b4	eor	w9, w9, w10
00000000000523b8	ldrh	w8, [x8, #0x4]
00000000000523bc	mov	w10, #0x6863
00000000000523c0	eor	w8, w8, w10
00000000000523c4	orr	w8, w9, w8
00000000000523c8	cmp	w8, #0x0
00000000000523cc	mov	w8, #0x4
00000000000523d0	csinc	w20, w8, wzr, eq
00000000000523d4	add	x21, x19, #0x28
00000000000523d8	mov	x0, x21
00000000000523dc	bl	0x574e58 ; symbol stub for: __ZNK18cceMonomerTemplate14GetMonomerTypeEv
00000000000523e0	cmp	w0, w20
00000000000523e4	b.ne	0x523f8
00000000000523e8	ldp	x29, x30, [sp, #0x20]
00000000000523ec	ldp	x20, x19, [sp, #0x10]
00000000000523f0	ldp	x22, x21, [sp], #0x30
00000000000523f4	ret
00000000000523f8	mov	x0, x21
00000000000523fc	mov	x1, x20
0000000000052400	bl	0x573df0 ; symbol stub for: __ZN18cceMonomerTemplate14SetMonomerTypeE14cceMonomerType
0000000000052404	mov	x0, x19
0000000000052408	ldp	x29, x30, [sp, #0x20]
000000000005240c	ldp	x20, x19, [sp, #0x10]
0000000000052410	ldp	x22, x21, [sp], #0x30
0000000000052414	b	__ZN28MonomerEditorDialogPresenter51UpdateNaturalAnalogForCurrentPolymerAndMonomerTypesEv
```

### `MonomerEditorDialogPresenter::SetAttachmentPointCapName(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN28MonomerEditorDialogPresenter25SetAttachmentPointCapNameERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：69 行

```asm
0000000000052bbc	sub	sp, sp, #0xe0
0000000000052bc0	stp	x22, x21, [sp, #0xb0]
0000000000052bc4	stp	x20, x19, [sp, #0xc0]
0000000000052bc8	stp	x29, x30, [sp, #0xd0]
0000000000052bcc	add	x29, sp, #0xd0
0000000000052bd0	mov	x20, x1
0000000000052bd4	add	x19, x0, #0x28
0000000000052bd8	add	x21, x0, #0x210
0000000000052bdc	mov	x0, x19
0000000000052be0	mov	x1, x21
0000000000052be4	bl	0x574e88 ; symbol stub for: __ZNK18cceMonomerTemplate18HasAttachmentPointERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000052be8	cbz	w0, 0x52c94
0000000000052bec	add	x8, sp, #0x10
0000000000052bf0	mov	x0, x19
0000000000052bf4	mov	x1, x21
0000000000052bf8	bl	0x574e7c ; symbol stub for: __ZNK18cceMonomerTemplate18GetAttachmentPointERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000052bfc	mov	x8, sp
0000000000052c00	add	x0, sp, #0x10
0000000000052c04	bl	0x574fd8 ; symbol stub for: __ZNK28cceMonomerTemplateAttachment12GetStructureEv
0000000000052c08	mov	x21, sp
0000000000052c0c	add	x0, sp, #0x10
0000000000052c10	mov	x1, sp
0000000000052c14	bl	0x57415c ; symbol stub for: __ZN28cceMonomerTemplateAttachment12SetStructureERKN5boost10shared_ptrIK11CDXDocumentEE
0000000000052c18	add	x0, x21, #0x8
0000000000052c1c	bl	__ZN5boost6detail12shared_countD2Ev
0000000000052c20	add	x0, sp, #0x10
0000000000052c24	mov	x1, x20
0000000000052c28	bl	0x574168 ; symbol stub for: __ZN28cceMonomerTemplateAttachment15SetCapGroupNameERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000052c2c	add	x20, sp, #0x10
0000000000052c30	add	x1, sp, #0x10
0000000000052c34	mov	x0, x19
0000000000052c38	bl	0x573e38 ; symbol stub for: __ZN18cceMonomerTemplate21UpdateAttachmentPointERK28cceMonomerTemplateAttachment
0000000000052c3c	add	x0, x20, #0x98
0000000000052c40	bl	__ZN5boost6detail12shared_countD2Ev
0000000000052c44	ldrsb	w8, [sp, #0x9f]
0000000000052c48	tbz	w8, #0x1f, 0x52c54
0000000000052c4c	ldr	x0, [sp, #0x88]
0000000000052c50	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000052c54	ldrsb	w8, [sp, #0x77]
0000000000052c58	tbz	w8, #0x1f, 0x52c64
0000000000052c5c	ldr	x0, [sp, #0x60]
0000000000052c60	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000052c64	ldrsb	w8, [sp, #0x5f]
0000000000052c68	tbz	w8, #0x1f, 0x52c74
0000000000052c6c	ldr	x0, [sp, #0x48]
0000000000052c70	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000052c74	ldrsb	w8, [sp, #0x47]
0000000000052c78	tbz	w8, #0x1f, 0x52c84
0000000000052c7c	ldr	x0, [sp, #0x30]
0000000000052c80	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000052c84	ldrsb	w8, [sp, #0x2f]
0000000000052c88	tbz	w8, #0x1f, 0x52c94
0000000000052c8c	ldr	x0, [sp, #0x18]
0000000000052c90	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000052c94	ldp	x29, x30, [sp, #0xd0]
0000000000052c98	ldp	x20, x19, [sp, #0xc0]
0000000000052c9c	ldp	x22, x21, [sp, #0xb0]
0000000000052ca0	add	sp, sp, #0xe0
0000000000052ca4	ret
0000000000052ca8	mov	x19, x0
0000000000052cac	add	x0, x21, #0x8
0000000000052cb0	bl	__ZN5boost6detail12shared_countD2Ev
0000000000052cb4	b	0x52cc0
0000000000052cb8	b	0x52cbc
0000000000052cbc	mov	x19, x0
0000000000052cc0	add	x0, sp, #0x10
0000000000052cc4	bl	__ZN28cceMonomerTemplateAttachmentD1Ev
0000000000052cc8	mov	x0, x19
0000000000052ccc	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `MonomerEditorDialogPresenter::GetAttachmentPointCapName() const`

- **符号原名**：`__ZNK28MonomerEditorDialogPresenter25GetAttachmentPointCapNameEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：64 行

```asm
0000000000052abc	sub	sp, sp, #0xd0
0000000000052ac0	stp	x22, x21, [sp, #0xa0]
0000000000052ac4	stp	x20, x19, [sp, #0xb0]
0000000000052ac8	stp	x29, x30, [sp, #0xc0]
0000000000052acc	add	x29, sp, #0xc0
0000000000052ad0	mov	x19, x8
0000000000052ad4	add	x20, x0, #0x28
0000000000052ad8	add	x21, x0, #0x210
0000000000052adc	mov	x0, x20
0000000000052ae0	mov	x1, x21
0000000000052ae4	bl	0x574e88 ; symbol stub for: __ZNK18cceMonomerTemplate18HasAttachmentPointERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000052ae8	tbz	w0, #0x0, 0x52b20
0000000000052aec	mov	x8, sp
0000000000052af0	mov	x0, x20
0000000000052af4	mov	x1, x21
0000000000052af8	bl	0x574e7c ; symbol stub for: __ZNK18cceMonomerTemplate18GetAttachmentPointERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000052afc	mov	x0, sp
0000000000052b00	bl	0x574fe4 ; symbol stub for: __ZNK28cceMonomerTemplateAttachment15GetCapGroupNameEv
0000000000052b04	ldrsb	w8, [x0, #0x17]
0000000000052b08	tbnz	w8, #0x1f, 0x52b2c
0000000000052b0c	ldr	q0, [x0]
0000000000052b10	ldr	x8, [x0, #0x10]
0000000000052b14	str	x8, [x19, #0x10]
0000000000052b18	str	q0, [x19]
0000000000052b1c	b	0x52b38
0000000000052b20	stp	xzr, xzr, [x19]
0000000000052b24	str	xzr, [x19, #0x10]
0000000000052b28	b	0x52b94
0000000000052b2c	ldp	x1, x2, [x0]
0000000000052b30	mov	x0, x19
0000000000052b34	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
0000000000052b38	mov	x8, sp
0000000000052b3c	add	x0, x8, #0x98
0000000000052b40	bl	__ZN5boost6detail12shared_countD2Ev
0000000000052b44	ldrsb	w8, [sp, #0x8f]
0000000000052b48	tbz	w8, #0x1f, 0x52b54
0000000000052b4c	ldr	x0, [sp, #0x78]
0000000000052b50	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000052b54	ldrsb	w8, [sp, #0x67]
0000000000052b58	tbz	w8, #0x1f, 0x52b64
0000000000052b5c	ldr	x0, [sp, #0x50]
0000000000052b60	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000052b64	ldrsb	w8, [sp, #0x4f]
0000000000052b68	tbz	w8, #0x1f, 0x52b74
0000000000052b6c	ldr	x0, [sp, #0x38]
0000000000052b70	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000052b74	ldrsb	w8, [sp, #0x37]
0000000000052b78	tbz	w8, #0x1f, 0x52b84
0000000000052b7c	ldr	x0, [sp, #0x20]
0000000000052b80	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000052b84	ldrsb	w8, [sp, #0x1f]
0000000000052b88	tbz	w8, #0x1f, 0x52b94
0000000000052b8c	ldr	x0, [sp, #0x8]
0000000000052b90	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000052b94	ldp	x29, x30, [sp, #0xc0]
0000000000052b98	ldp	x20, x19, [sp, #0xb0]
0000000000052b9c	ldp	x22, x21, [sp, #0xa0]
0000000000052ba0	add	sp, sp, #0xd0
0000000000052ba4	ret
0000000000052ba8	mov	x19, x0
0000000000052bac	mov	x0, sp
0000000000052bb0	bl	__ZN28cceMonomerTemplateAttachmentD1Ev
0000000000052bb4	mov	x0, x19
0000000000052bb8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `MonomerEditorDialogPresenter::UpdateNaturalAnalogForCurrentPolymerAndMonomerTypes()`

- **符号原名**：`__ZN28MonomerEditorDialogPresenter51UpdateNaturalAnalogForCurrentPolymerAndMonomerTypesEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：59 行

```asm
0000000000051d80	sub	sp, sp, #0x70
0000000000051d84	stp	x22, x21, [sp, #0x40]
0000000000051d88	stp	x20, x19, [sp, #0x50]
0000000000051d8c	stp	x29, x30, [sp, #0x60]
0000000000051d90	add	x29, sp, #0x60
0000000000051d94	mov	x19, x0
0000000000051d98	add	x8, sp, #0x20
0000000000051d9c	bl	__ZNK28MonomerEditorDialogPresenter49GetNaturalAnalogsForCurrentPolymerAndMonomerTypesEv
0000000000051da0	ldp	x20, x21, [sp, #0x20]
0000000000051da4	add	x8, sp, #0x8
0000000000051da8	mov	x0, x19
0000000000051dac	bl	__ZNK28MonomerEditorDialogPresenter16GetNaturalAnalogEv
0000000000051db0	add	x2, sp, #0x8
0000000000051db4	sub	x3, x29, #0x28
0000000000051db8	mov	x0, x20
0000000000051dbc	mov	x1, x21
0000000000051dc0	bl	__ZNSt3__111__find_implB8ue170006IPNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_S6_NS_10__identityEEET_S9_T0_RKT1_RT2_
0000000000051dc4	mov	x20, x0
0000000000051dc8	ldrsb	w8, [sp, #0x1f]
0000000000051dcc	tbz	w8, #0x1f, 0x51dd8
0000000000051dd0	ldr	x0, [sp, #0x8]
0000000000051dd4	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000051dd8	ldr	x8, [sp, #0x28]
0000000000051ddc	cmp	x20, x8
0000000000051de0	b.ne	0x51e10
0000000000051de4	adrp	x1, 1475 ; 0x614000
0000000000051de8	add	x1, x1, #0xcff ; literal pool for: ""
0000000000051dec	add	x0, sp, #0x8
0000000000051df0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000051df4	add	x0, x19, #0x28
0000000000051df8	add	x1, sp, #0x8
0000000000051dfc	bl	0x573e14 ; symbol stub for: __ZN18cceMonomerTemplate16SetNaturalAnalogERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000051e00	ldrsb	w8, [sp, #0x1f]
0000000000051e04	tbz	w8, #0x1f, 0x51e10
0000000000051e08	ldr	x0, [sp, #0x8]
0000000000051e0c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000051e10	add	x8, sp, #0x20
0000000000051e14	str	x8, [sp, #0x8]
0000000000051e18	add	x0, sp, #0x8
0000000000051e1c	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
0000000000051e20	ldp	x29, x30, [sp, #0x60]
0000000000051e24	ldp	x20, x19, [sp, #0x50]
0000000000051e28	ldp	x22, x21, [sp, #0x40]
0000000000051e2c	add	sp, sp, #0x70
0000000000051e30	ret
0000000000051e34	mov	x19, x0
0000000000051e38	ldrsb	w8, [sp, #0x1f]
0000000000051e3c	tbz	w8, #0x1f, 0x51e54
0000000000051e40	ldr	x0, [sp, #0x8]
0000000000051e44	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000051e48	b	0x51e54
0000000000051e4c	b	0x51e50
0000000000051e50	mov	x19, x0
0000000000051e54	add	x8, sp, #0x20
0000000000051e58	str	x8, [sp, #0x8]
0000000000051e5c	add	x0, sp, #0x8
0000000000051e60	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
0000000000051e64	mov	x0, x19
0000000000051e68	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `MonomerEditorDialogPresenter::GetVersionNumber() const`

- **符号原名**：`__ZNK28MonomerEditorDialogPresenter16GetVersionNumberEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：57 行

```asm
0000000000052648	sub	sp, sp, #0xa0
000000000005264c	stp	x22, x21, [sp, #0x70]
0000000000052650	stp	x20, x19, [sp, #0x80]
0000000000052654	stp	x29, x30, [sp, #0x90]
0000000000052658	add	x29, sp, #0x90
000000000005265c	mov	x19, x0
0000000000052660	bl	__ZN17LocatableServiceTI17cceMonomerManagerE10GetServiceEv
0000000000052664	mov	x20, x0
0000000000052668	add	x19, x19, #0x28
000000000005266c	mov	x0, x19
0000000000052670	bl	0x574e10 ; symbol stub for: __ZNK18cceMonomerTemplate12GetNamespaceEv
0000000000052674	mov	x1, x0
0000000000052678	sub	x21, x29, #0x30
000000000005267c	sub	x8, x29, #0x30
0000000000052680	mov	x0, x20
0000000000052684	bl	0x574d5c ; symbol stub for: __ZNK17cceMonomerManager10GetLibraryERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000052688	ldur	x20, [x29, #-0x30]
000000000005268c	cbz	x20, 0x526e0
0000000000052690	add	x8, sp, #0x8
0000000000052694	mov	x0, x19
0000000000052698	bl	0x574ea0 ; symbol stub for: __ZNK18cceMonomerTemplate19GetUniqueIdentifierEv
000000000005269c	add	x1, sp, #0x8
00000000000526a0	mov	x0, x20
00000000000526a4	bl	0x574d50 ; symbol stub for: __ZNK17cceMonomerLibrary32GetNextVersionForMonomerTemplateE20cceMonomerIdentifier
00000000000526a8	mov	x19, x0
00000000000526ac	ldrsb	w8, [sp, #0x5f]
00000000000526b0	tbz	w8, #0x1f, 0x526bc
00000000000526b4	ldr	x0, [sp, #0x48]
00000000000526b8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000526bc	ldrsb	w8, [sp, #0x37]
00000000000526c0	tbz	w8, #0x1f, 0x526cc
00000000000526c4	ldr	x0, [sp, #0x20]
00000000000526c8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000526cc	ldrsb	w8, [sp, #0x1f]
00000000000526d0	tbz	w8, #0x1f, 0x526e4
00000000000526d4	ldr	x0, [sp, #0x8]
00000000000526d8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000526dc	b	0x526e4
00000000000526e0	mov	w19, #0x1
00000000000526e4	add	x0, x21, #0x8
00000000000526e8	bl	__ZN5boost6detail12shared_countD2Ev
00000000000526ec	mov	x0, x19
00000000000526f0	ldp	x29, x30, [sp, #0x90]
00000000000526f4	ldp	x20, x19, [sp, #0x80]
00000000000526f8	ldp	x22, x21, [sp, #0x70]
00000000000526fc	add	sp, sp, #0xa0
0000000000052700	ret
0000000000052704	mov	x19, x0
0000000000052708	add	x0, sp, #0x8
000000000005270c	bl	__ZN20cceMonomerIdentifierD1Ev
0000000000052710	b	0x52718
0000000000052714	mov	x19, x0
0000000000052718	sub	x8, x29, #0x30
000000000005271c	add	x0, x8, #0x8
0000000000052720	bl	__ZN5boost6detail12shared_countD2Ev
0000000000052724	mov	x0, x19
0000000000052728	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `MonomerEditorDialogPresenter::SetNaturalAnalog(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN28MonomerEditorDialogPresenter16SetNaturalAnalogERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：56 行

```asm
0000000000051ef8	sub	sp, sp, #0x40
0000000000051efc	stp	x20, x19, [sp, #0x20]
0000000000051f00	stp	x29, x30, [sp, #0x30]
0000000000051f04	add	x29, sp, #0x30
0000000000051f08	ldrsb	w9, [x1, #0x17]
0000000000051f0c	tbnz	w9, #0x1f, 0x51f20
0000000000051f10	mov	x8, x1
0000000000051f14	cmp	w9, #0xb
0000000000051f18	b.eq	0x51f30
0000000000051f1c	b	0x51f68
0000000000051f20	ldr	x8, [x1, #0x8]
0000000000051f24	cmp	x8, #0xb
0000000000051f28	b.ne	0x51f68
0000000000051f2c	ldr	x8, [x1]
0000000000051f30	ldr	x9, [x8]
0000000000051f34	mov	x10, #0x6e55
0000000000051f38	movk	x10, #0x7073, lsl #16
0000000000051f3c	movk	x10, #0x6365, lsl #32
0000000000051f40	movk	x10, #0x6669, lsl #48
0000000000051f44	eor	x9, x9, x10
0000000000051f48	ldur	x8, [x8, #0x3]
0000000000051f4c	mov	x10, #0x6570
0000000000051f50	movk	x10, #0x6963, lsl #16
0000000000051f54	movk	x10, #0x6966, lsl #32
0000000000051f58	movk	x10, #0x6465, lsl #48
0000000000051f5c	eor	x8, x8, x10
0000000000051f60	orr	x8, x9, x8
0000000000051f64	cbz	x8, 0x51f7c
0000000000051f68	add	x0, x0, #0x28
0000000000051f6c	ldp	x29, x30, [sp, #0x30]
0000000000051f70	ldp	x20, x19, [sp, #0x20]
0000000000051f74	add	sp, sp, #0x40
0000000000051f78	b	0x573e14 ; symbol stub for: __ZN18cceMonomerTemplate16SetNaturalAnalogERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000051f7c	add	x19, x0, #0x28
0000000000051f80	adrp	x1, 1475 ; 0x614000
0000000000051f84	add	x1, x1, #0xcff ; literal pool for: ""
0000000000051f88	add	x0, sp, #0x8
0000000000051f8c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000051f90	add	x1, sp, #0x8
0000000000051f94	mov	x0, x19
0000000000051f98	bl	0x573e14 ; symbol stub for: __ZN18cceMonomerTemplate16SetNaturalAnalogERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000051f9c	ldrsb	w8, [sp, #0x1f]
0000000000051fa0	tbz	w8, #0x1f, 0x51fac
0000000000051fa4	ldr	x0, [sp, #0x8]
0000000000051fa8	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000051fac	ldp	x29, x30, [sp, #0x30]
0000000000051fb0	ldp	x20, x19, [sp, #0x20]
0000000000051fb4	add	sp, sp, #0x40
0000000000051fb8	ret
0000000000051fbc	mov	x19, x0
0000000000051fc0	ldrsb	w8, [sp, #0x1f]
0000000000051fc4	tbz	w8, #0x1f, 0x51fd0
0000000000051fc8	ldr	x0, [sp, #0x8]
0000000000051fcc	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000051fd0	mov	x0, x19
0000000000051fd4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `MonomerEditorDialogPresenter::GetAttachmentPointCDXML() const`

- **符号原名**：`__ZNK28MonomerEditorDialogPresenter23GetAttachmentPointCDXMLEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：55 行

```asm
0000000000052cd0	sub	sp, sp, #0xd0
0000000000052cd4	stp	x22, x21, [sp, #0xa0]
0000000000052cd8	stp	x20, x19, [sp, #0xb0]
0000000000052cdc	stp	x29, x30, [sp, #0xc0]
0000000000052ce0	add	x29, sp, #0xc0
0000000000052ce4	mov	x19, x8
0000000000052ce8	add	x20, x0, #0x28
0000000000052cec	add	x21, x0, #0x210
0000000000052cf0	mov	x0, x20
0000000000052cf4	mov	x1, x21
0000000000052cf8	bl	0x574e88 ; symbol stub for: __ZNK18cceMonomerTemplate18HasAttachmentPointERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000052cfc	tbz	w0, #0x0, 0x52d7c
0000000000052d00	mov	x22, sp
0000000000052d04	mov	x8, sp
0000000000052d08	mov	x0, x20
0000000000052d0c	mov	x1, x21
0000000000052d10	bl	0x574e7c ; symbol stub for: __ZNK18cceMonomerTemplate18GetAttachmentPointERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000052d14	mov	x0, sp
0000000000052d18	mov	x8, x19
0000000000052d1c	bl	0x574ff0 ; symbol stub for: __ZNK28cceMonomerTemplateAttachment37GetCDXMLWithAttachmentPointsAsRGroupsEv
0000000000052d20	add	x0, x22, #0x98
0000000000052d24	bl	__ZN5boost6detail12shared_countD2Ev
0000000000052d28	ldrsb	w8, [sp, #0x8f]
0000000000052d2c	tbz	w8, #0x1f, 0x52d38
0000000000052d30	ldr	x0, [sp, #0x78]
0000000000052d34	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000052d38	ldrsb	w8, [sp, #0x67]
0000000000052d3c	tbz	w8, #0x1f, 0x52d48
0000000000052d40	ldr	x0, [sp, #0x50]
0000000000052d44	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000052d48	ldrsb	w8, [sp, #0x4f]
0000000000052d4c	tbz	w8, #0x1f, 0x52d58
0000000000052d50	ldr	x0, [sp, #0x38]
0000000000052d54	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000052d58	ldrsb	w8, [sp, #0x37]
0000000000052d5c	tbz	w8, #0x1f, 0x52d68
0000000000052d60	ldr	x0, [sp, #0x20]
0000000000052d64	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000052d68	ldrsb	w8, [sp, #0x1f]
0000000000052d6c	tbz	w8, #0x1f, 0x52d84
0000000000052d70	ldr	x0, [sp, #0x8]
0000000000052d74	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000052d78	b	0x52d84
0000000000052d7c	stp	xzr, xzr, [x19]
0000000000052d80	str	xzr, [x19, #0x10]
0000000000052d84	ldp	x29, x30, [sp, #0xc0]
0000000000052d88	ldp	x20, x19, [sp, #0xb0]
0000000000052d8c	ldp	x22, x21, [sp, #0xa0]
0000000000052d90	add	sp, sp, #0xd0
0000000000052d94	ret
0000000000052d98	mov	x19, x0
0000000000052d9c	mov	x0, sp
0000000000052da0	bl	__ZN28cceMonomerTemplateAttachmentD1Ev
0000000000052da4	mov	x0, x19
0000000000052da8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `MonomerEditorDialogPresenter::GetNaturalAnalogsForCurrentPolymerAndMonomerTypes() const`

- **符号原名**：`__ZNK28MonomerEditorDialogPresenter49GetNaturalAnalogsForCurrentPolymerAndMonomerTypesEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：51 行

```asm
0000000000051fd8	sub	sp, sp, #0x50
0000000000051fdc	stp	x22, x21, [sp, #0x20]
0000000000051fe0	stp	x20, x19, [sp, #0x30]
0000000000051fe4	stp	x29, x30, [sp, #0x40]
0000000000051fe8	add	x29, sp, #0x40
0000000000051fec	mov	x20, x0
0000000000051ff0	mov	x19, x8
0000000000051ff4	bl	__ZN17LocatableServiceTI17cceMonomerManagerE10GetServiceEv
0000000000051ff8	mov	x21, x0
0000000000051ffc	add	x20, x20, #0x28
0000000000052000	mov	x0, x20
0000000000052004	bl	0x574e64 ; symbol stub for: __ZNK18cceMonomerTemplate14GetPolymerTypeEv
0000000000052008	mov	x22, x0
000000000005200c	mov	x0, x20
0000000000052010	bl	0x574e58 ; symbol stub for: __ZNK18cceMonomerTemplate14GetMonomerTypeEv
0000000000052014	mov	x2, x0
0000000000052018	mov	x8, x19
000000000005201c	mov	x0, x21
0000000000052020	mov	x1, x22
0000000000052024	mov	x3, #0x0
0000000000052028	bl	0x574d80 ; symbol stub for: __ZNK17cceMonomerManager17GetNaturalAnalogsE14ccePolymerType14cceMonomerTypePKNSt3__16vectorINS2_12basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEENS7_IS9_EEEE
000000000005202c	ldr	x20, [x19]
0000000000052030	adrp	x1, 1475 ; 0x615000
0000000000052034	add	x1, x1, #0xf0e ; literal pool for: "Unspecified"
0000000000052038	add	x0, sp, #0x8
000000000005203c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000052040	add	x2, sp, #0x8
0000000000052044	mov	x0, x19
0000000000052048	mov	x1, x20
000000000005204c	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE6insertENS_11__wrap_iterIPKS6_EEOS6_
0000000000052050	ldrsb	w8, [sp, #0x1f]
0000000000052054	tbz	w8, #0x1f, 0x52060
0000000000052058	ldr	x0, [sp, #0x8]
000000000005205c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000052060	ldp	x29, x30, [sp, #0x40]
0000000000052064	ldp	x20, x19, [sp, #0x30]
0000000000052068	ldp	x22, x21, [sp, #0x20]
000000000005206c	add	sp, sp, #0x50
0000000000052070	ret
0000000000052074	mov	x20, x0
0000000000052078	ldrsb	w8, [sp, #0x1f]
000000000005207c	tbz	w8, #0x1f, 0x52090
0000000000052080	ldr	x0, [sp, #0x8]
0000000000052084	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000052088	b	0x52090
000000000005208c	mov	x20, x0
0000000000052090	str	x19, [sp, #0x8]
0000000000052094	add	x0, sp, #0x8
0000000000052098	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
000000000005209c	mov	x0, x20
00000000000520a0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `MonomerEditorDialogPresenter::GetSaveButtonLabel() const`

- **符号原名**：`__ZNK28MonomerEditorDialogPresenter18GetSaveButtonLabelEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：43 行

```asm
0000000000052f70	sub	sp, sp, #0x40
0000000000052f74	stp	x20, x19, [sp, #0x20]
0000000000052f78	stp	x29, x30, [sp, #0x30]
0000000000052f7c	add	x29, sp, #0x30
0000000000052f80	mov	x19, x8
0000000000052f84	ldr	w8, [x0, #0x20]
0000000000052f88	cbz	w8, 0x52fa8
0000000000052f8c	adrp	x1, 1475 ; 0x615000
0000000000052f90	add	x1, x1, #0xf2b ; literal pool for: "Create New Monomer"
0000000000052f94	mov	x0, x19
0000000000052f98	ldp	x29, x30, [sp, #0x30]
0000000000052f9c	ldp	x20, x19, [sp, #0x20]
0000000000052fa0	add	sp, sp, #0x40
0000000000052fa4	b	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000052fa8	bl	__ZNK28MonomerEditorDialogPresenter16GetVersionNumberEv
0000000000052fac	add	x8, sp, #0x8
0000000000052fb0	bl	0x5758fc ; symbol stub for: __ZNSt3__19to_stringEj
0000000000052fb4	adrp	x2, 1475 ; 0x615000
0000000000052fb8	add	x2, x2, #0xf1a ; literal pool for: "Save as Version "
0000000000052fbc	add	x0, sp, #0x8
0000000000052fc0	mov	x1, #0x0
0000000000052fc4	bl	0x5754dc ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6insertEmPKc
0000000000052fc8	ldr	q0, [x0]
0000000000052fcc	ldr	x8, [x0, #0x10]
0000000000052fd0	str	x8, [x19, #0x10]
0000000000052fd4	str	q0, [x19]
0000000000052fd8	stp	xzr, xzr, [x0, #0x8]
0000000000052fdc	str	xzr, [x0]
0000000000052fe0	ldrsb	w8, [sp, #0x1f]
0000000000052fe4	tbz	w8, #0x1f, 0x52ff0
0000000000052fe8	ldr	x0, [sp, #0x8]
0000000000052fec	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000052ff0	ldp	x29, x30, [sp, #0x30]
0000000000052ff4	ldp	x20, x19, [sp, #0x20]
0000000000052ff8	add	sp, sp, #0x40
0000000000052ffc	ret
0000000000053000	mov	x19, x0
0000000000053004	ldrsb	w8, [sp, #0x1f]
0000000000053008	tbz	w8, #0x1f, 0x53014
000000000005300c	ldr	x0, [sp, #0x8]
0000000000053010	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000053014	mov	x0, x19
0000000000053018	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `MonomerEditorDialogPresenter::GetPolymerType() const`

- **符号原名**：`__ZNK28MonomerEditorDialogPresenter14GetPolymerTypeEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：37 行

```asm
0000000000051a38	stp	x20, x19, [sp, #-0x20]!
0000000000051a3c	stp	x29, x30, [sp, #0x10]
0000000000051a40	add	x29, sp, #0x10
0000000000051a44	mov	x19, x8
0000000000051a48	add	x0, x0, #0x28
0000000000051a4c	bl	0x574e64 ; symbol stub for: __ZNK18cceMonomerTemplate14GetPolymerTypeEv
0000000000051a50	sub	w8, w0, #0x4
0000000000051a54	extr	w8, w0, w8, #0x2
0000000000051a58	cmp	w8, #0x8
0000000000051a5c	b.hs	0x51a88
0000000000051a60	mov	w9, #0x8b
0000000000051a64	lsr	w9, w9, w8
0000000000051a68	tbz	w9, #0x0, 0x51a88
0000000000051a6c	adrp	x9, 1581 ; 0x67e000
0000000000051a70	add	x9, x9, #0x358
0000000000051a74	ldr	x1, [x9, w8, sxtw #3]
0000000000051a78	mov	x0, x19
0000000000051a7c	ldp	x29, x30, [sp, #0x10]
0000000000051a80	ldp	x20, x19, [sp], #0x20
0000000000051a84	b	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000051a88	mov	w0, #0x10
0000000000051a8c	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
0000000000051a90	mov	x19, x0
0000000000051a94	adrp	x1, 1477 ; 0x616000
0000000000051a98	add	x1, x1, #0x42 ; literal pool for: "Incorrect polymer type"
0000000000051a9c	bl	0x5753ec ; symbol stub for: __ZNSt13runtime_errorC1EPKc
0000000000051aa0	adrp	x1, 1577 ; 0x67a000
0000000000051aa4	ldr	x1, [x1, #0x968] ; literal pool symbol address: __ZTISt13runtime_error
0000000000051aa8	adrp	x2, 1577 ; 0x67a000
0000000000051aac	ldr	x2, [x2, #0x2e8] ; literal pool symbol address: __ZNSt13runtime_errorD1Ev
0000000000051ab0	mov	x0, x19
0000000000051ab4	bl	0x575a58 ; symbol stub for: ___cxa_throw
0000000000051ab8	mov	x20, x0
0000000000051abc	mov	x0, x19
0000000000051ac0	bl	0x575a10 ; symbol stub for: ___cxa_free_exception
0000000000051ac4	mov	x0, x20
0000000000051ac8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `MonomerEditorDialogPresenter::GetNaturalAnalog() const`

- **符号原名**：`__ZNK28MonomerEditorDialogPresenter16GetNaturalAnalogEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：35 行

```asm
0000000000051e6c	stp	x20, x19, [sp, #-0x20]!
0000000000051e70	stp	x29, x30, [sp, #0x10]
0000000000051e74	add	x29, sp, #0x10
0000000000051e78	mov	x19, x8
0000000000051e7c	add	x20, x0, #0x28
0000000000051e80	mov	x0, x20
0000000000051e84	bl	0x574e70 ; symbol stub for: __ZNK18cceMonomerTemplate16GetNaturalAnalogEv
0000000000051e88	ldrb	w8, [x0, #0x17]
0000000000051e8c	sxtb	w9, w8
0000000000051e90	ldr	x10, [x0, #0x8]
0000000000051e94	cmp	w9, #0x0
0000000000051e98	csel	x8, x10, x8, lt
0000000000051e9c	cbz	x8, 0x51ecc
0000000000051ea0	mov	x0, x20
0000000000051ea4	bl	0x574e70 ; symbol stub for: __ZNK18cceMonomerTemplate16GetNaturalAnalogEv
0000000000051ea8	ldrsb	w8, [x0, #0x17]
0000000000051eac	tbnz	w8, #0x1f, 0x51ee4
0000000000051eb0	ldr	q0, [x0]
0000000000051eb4	ldr	x8, [x0, #0x10]
0000000000051eb8	str	x8, [x19, #0x10]
0000000000051ebc	str	q0, [x19]
0000000000051ec0	ldp	x29, x30, [sp, #0x10]
0000000000051ec4	ldp	x20, x19, [sp], #0x20
0000000000051ec8	ret
0000000000051ecc	adrp	x1, 1476 ; 0x615000
0000000000051ed0	add	x1, x1, #0xf0e ; literal pool for: "Unspecified"
0000000000051ed4	mov	x0, x19
0000000000051ed8	ldp	x29, x30, [sp, #0x10]
0000000000051edc	ldp	x20, x19, [sp], #0x20
0000000000051ee0	b	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000051ee4	ldp	x1, x2, [x0]
0000000000051ee8	mov	x0, x19
0000000000051eec	ldp	x29, x30, [sp, #0x10]
0000000000051ef0	ldp	x20, x19, [sp], #0x20
0000000000051ef4	b	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
```

### `MonomerEditorDialogPresenter::~MonomerEditorDialogPresenter()`

- **符号原名**：`__ZN28MonomerEditorDialogPresenterD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：30 行

```asm
0000000000053864	stp	x20, x19, [sp, #-0x20]!
0000000000053868	stp	x29, x30, [sp, #0x10]
000000000005386c	add	x29, sp, #0x10
0000000000053870	mov	x19, x0
0000000000053874	adrp	x8, 1578 ; 0x67d000
0000000000053878	add	x8, x8, #0xdd8
000000000005387c	str	x8, [x0]
0000000000053880	adrp	x8, 1578 ; 0x67d000
0000000000053884	add	x8, x8, #0xe38
0000000000053888	add	x8, x8, #0x10
000000000005388c	str	x8, [x0, #0x250]
0000000000053890	add	x0, x0, #0x260
0000000000053894	bl	__ZN5boost6detail12shared_countD2Ev
0000000000053898	add	x0, x19, #0x248
000000000005389c	bl	__ZN5boost6detail12shared_countD2Ev
00000000000538a0	ldrsb	w8, [x19, #0x23f]
00000000000538a4	tbz	w8, #0x1f, 0x538b0
00000000000538a8	ldr	x0, [x19, #0x228]
00000000000538ac	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000538b0	ldrsb	w8, [x19, #0x227]
00000000000538b4	tbz	w8, #0x1f, 0x538c0
00000000000538b8	ldr	x0, [x19, #0x210]
00000000000538bc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000538c0	add	x0, x19, #0x28
00000000000538c4	bl	__ZN18cceMonomerTemplateD2Ev
00000000000538c8	mov	x0, x19
00000000000538cc	bl	__ZN9PresenterD2Ev
00000000000538d0	ldp	x29, x30, [sp, #0x10]
00000000000538d4	ldp	x20, x19, [sp], #0x20
00000000000538d8	b	0x5759a4 ; symbol stub for: __ZdlPv
```

### `MonomerEditorDialogPresenter::~MonomerEditorDialogPresenter()`

- **符号原名**：`__ZN28MonomerEditorDialogPresenterD1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：29 行

```asm
00000000000537f0	stp	x20, x19, [sp, #-0x20]!
00000000000537f4	stp	x29, x30, [sp, #0x10]
00000000000537f8	add	x29, sp, #0x10
00000000000537fc	mov	x19, x0
0000000000053800	adrp	x8, 1578 ; 0x67d000
0000000000053804	add	x8, x8, #0xdd8
0000000000053808	str	x8, [x0]
000000000005380c	adrp	x8, 1578 ; 0x67d000
0000000000053810	add	x8, x8, #0xe38
0000000000053814	add	x8, x8, #0x10
0000000000053818	str	x8, [x0, #0x250]
000000000005381c	add	x0, x0, #0x260
0000000000053820	bl	__ZN5boost6detail12shared_countD2Ev
0000000000053824	add	x0, x19, #0x248
0000000000053828	bl	__ZN5boost6detail12shared_countD2Ev
000000000005382c	ldrsb	w8, [x19, #0x23f]
0000000000053830	tbz	w8, #0x1f, 0x5383c
0000000000053834	ldr	x0, [x19, #0x228]
0000000000053838	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000005383c	ldrsb	w8, [x19, #0x227]
0000000000053840	tbz	w8, #0x1f, 0x5384c
0000000000053844	ldr	x0, [x19, #0x210]
0000000000053848	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000005384c	add	x0, x19, #0x28
0000000000053850	bl	__ZN18cceMonomerTemplateD2Ev
0000000000053854	mov	x0, x19
0000000000053858	ldp	x29, x30, [sp, #0x10]
000000000005385c	ldp	x20, x19, [sp], #0x20
0000000000053860	b	__ZN9PresenterD2Ev
```

### `MonomerEditorDialogPresenter::SetSymbol(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN28MonomerEditorDialogPresenter9SetSymbolERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：27 行

```asm
0000000000051964	stp	x20, x19, [sp, #-0x20]!
0000000000051968	stp	x29, x30, [sp, #0x10]
000000000005196c	add	x29, sp, #0x10
0000000000051970	ldr	w8, [x0, #0x20]
0000000000051974	cmp	w8, #0x1
0000000000051978	b.ne	0x5198c
000000000005197c	add	x0, x0, #0x28
0000000000051980	ldp	x29, x30, [sp, #0x10]
0000000000051984	ldp	x20, x19, [sp], #0x20
0000000000051988	b	0x573e74 ; symbol stub for: __ZN18cceMonomerTemplate9SetSymbolERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000005198c	mov	w0, #0x10
0000000000051990	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
0000000000051994	mov	x19, x0
0000000000051998	adrp	x1, 1476 ; 0x615000
000000000005199c	add	x1, x1, #0xed2 ; literal pool for: "The symbol is not editable"
00000000000519a0	bl	0x5753ec ; symbol stub for: __ZNSt13runtime_errorC1EPKc
00000000000519a4	adrp	x1, 1577 ; 0x67a000
00000000000519a8	ldr	x1, [x1, #0x968] ; literal pool symbol address: __ZTISt13runtime_error
00000000000519ac	adrp	x2, 1577 ; 0x67a000
00000000000519b0	ldr	x2, [x2, #0x2e8] ; literal pool symbol address: __ZNSt13runtime_errorD1Ev
00000000000519b4	mov	x0, x19
00000000000519b8	bl	0x575a58 ; symbol stub for: ___cxa_throw
00000000000519bc	mov	x20, x0
00000000000519c0	mov	x0, x19
00000000000519c4	bl	0x575a10 ; symbol stub for: ___cxa_free_exception
00000000000519c8	mov	x0, x20
00000000000519cc	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `MonomerEditorDialogPresenter::AreAttachmentPointsEditable() const`

- **符号原名**：`__ZNK28MonomerEditorDialogPresenter27AreAttachmentPointsEditableEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：27 行

```asm
0000000000052a50	sub	sp, sp, #0x40
0000000000052a54	stp	x20, x19, [sp, #0x20]
0000000000052a58	stp	x29, x30, [sp, #0x30]
0000000000052a5c	add	x29, sp, #0x30
0000000000052a60	mov	x19, x0
0000000000052a64	bl	__ZNK28MonomerEditorDialogPresenter19IsStructureEditableEv
0000000000052a68	cbz	w0, 0x52a80
0000000000052a6c	add	x0, x19, #0x28
0000000000052a70	mov	x8, sp
0000000000052a74	bl	0x574ed0 ; symbol stub for: __ZNK18cceMonomerTemplate24GetAttachmentPointLabelsEv
0000000000052a78	ldp	x8, x9, [sp]
0000000000052a7c	b	0x52a90
0000000000052a80	mov	x9, #0x0
0000000000052a84	mov	x8, #0x0
0000000000052a88	stp	xzr, xzr, [sp]
0000000000052a8c	str	xzr, [sp, #0x10]
0000000000052a90	cmp	x8, x9
0000000000052a94	cset	w19, ne
0000000000052a98	mov	x8, sp
0000000000052a9c	str	x8, [sp, #0x18]
0000000000052aa0	add	x0, sp, #0x18
0000000000052aa4	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
0000000000052aa8	mov	x0, x19
0000000000052aac	ldp	x29, x30, [sp, #0x30]
0000000000052ab0	ldp	x20, x19, [sp, #0x20]
0000000000052ab4	add	sp, sp, #0x40
0000000000052ab8	ret
```

### `MonomerEditorDialogPresenter::UpdateStructureEditableStatus()`

- **符号原名**：`__ZN28MonomerEditorDialogPresenter29UpdateStructureEditableStatusEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：25 行

```asm
000000000005183c	stp	x20, x19, [sp, #-0x20]!
0000000000051840	stp	x29, x30, [sp, #0x10]
0000000000051844	add	x29, sp, #0x10
0000000000051848	mov	x19, x0
000000000005184c	add	x0, x0, #0x28
0000000000051850	bl	0x574e64 ; symbol stub for: __ZNK18cceMonomerTemplate14GetPolymerTypeEv
0000000000051854	mov	x20, x0
0000000000051858	add	x0, x19, #0x228
000000000005185c	cmp	w20, #0x20
0000000000051860	b.ne	0x51874
0000000000051864	adrp	x1, 1476 ; 0x615000
0000000000051868	add	x1, x1, #0xfc5 ; literal pool for: "Blob structure cannot be edited"
000000000005186c	bl	0x5754ac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
0000000000051870	b	0x51888
0000000000051874	adrp	x1, 1476 ; 0x615000
0000000000051878	add	x1, x1, #0xfe5 ; literal pool for: "Collection structure cannot be edited"
000000000005187c	bl	0x5754ac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
0000000000051880	mov	x0, x19
0000000000051884	bl	__ZN28MonomerEditorDialogPresenter20UpdateCollectionTypeEv
0000000000051888	cmp	w20, #0x20
000000000005188c	cset	w1, eq
0000000000051890	ldr	x0, [x19, #0x258]
0000000000051894	ldp	x29, x30, [sp, #0x10]
0000000000051898	ldp	x20, x19, [sp], #0x20
000000000005189c	b	__ZN5boost8signals26detail11signal_implIFvbENS0_19optional_last_valueIvEEiNSt3__14lessIiEENS_8functionIS3_EENS9_IFvRKNS0_10connectionEbEEENS0_5mutexEEclEb
```

### `MonomerEditorDialogPresenter::GetSymbol() const`

- **符号原名**：`__ZNK28MonomerEditorDialogPresenter9GetSymbolEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：20 行

```asm
0000000000051914	stp	x20, x19, [sp, #-0x20]!
0000000000051918	stp	x29, x30, [sp, #0x10]
000000000005191c	add	x29, sp, #0x10
0000000000051920	mov	x19, x8
0000000000051924	add	x0, x0, #0x28
0000000000051928	bl	0x574f00 ; symbol stub for: __ZNK18cceMonomerTemplate9GetSymbolEv
000000000005192c	ldrsb	w8, [x0, #0x17]
0000000000051930	tbnz	w8, #0x1f, 0x51950
0000000000051934	ldr	q0, [x0]
0000000000051938	ldr	x8, [x0, #0x10]
000000000005193c	str	x8, [x19, #0x10]
0000000000051940	str	q0, [x19]
0000000000051944	ldp	x29, x30, [sp, #0x10]
0000000000051948	ldp	x20, x19, [sp], #0x20
000000000005194c	ret
0000000000051950	ldp	x1, x2, [x0]
0000000000051954	mov	x0, x19
0000000000051958	ldp	x29, x30, [sp, #0x10]
000000000005195c	ldp	x20, x19, [sp], #0x20
0000000000051960	b	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
```

### `MonomerEditorDialogPresenter::GetFullName() const`

- **符号原名**：`__ZNK28MonomerEditorDialogPresenter11GetFullNameEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：20 行

```asm
00000000000519e0	stp	x20, x19, [sp, #-0x20]!
00000000000519e4	stp	x29, x30, [sp, #0x10]
00000000000519e8	add	x29, sp, #0x10
00000000000519ec	mov	x19, x8
00000000000519f0	add	x0, x0, #0x28
00000000000519f4	bl	0x574e04 ; symbol stub for: __ZNK18cceMonomerTemplate11GetFullNameEv
00000000000519f8	ldrsb	w8, [x0, #0x17]
00000000000519fc	tbnz	w8, #0x1f, 0x51a1c
0000000000051a00	ldr	q0, [x0]
0000000000051a04	ldr	x8, [x0, #0x10]
0000000000051a08	str	x8, [x19, #0x10]
0000000000051a0c	str	q0, [x19]
0000000000051a10	ldp	x29, x30, [sp, #0x10]
0000000000051a14	ldp	x20, x19, [sp], #0x20
0000000000051a18	ret
0000000000051a1c	ldp	x1, x2, [x0]
0000000000051a20	mov	x0, x19
0000000000051a24	ldp	x29, x30, [sp, #0x10]
0000000000051a28	ldp	x20, x19, [sp], #0x20
0000000000051a2c	b	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
```

### `MonomerEditorDialogPresenter::GetMonomerType() const`

- **符号原名**：`__ZNK28MonomerEditorDialogPresenter14GetMonomerTypeEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：20 行

```asm
00000000000522a8	stp	x20, x19, [sp, #-0x20]!
00000000000522ac	stp	x29, x30, [sp, #0x10]
00000000000522b0	add	x29, sp, #0x10
00000000000522b4	mov	x19, x8
00000000000522b8	add	x0, x0, #0x28
00000000000522bc	bl	0x574e58 ; symbol stub for: __ZNK18cceMonomerTemplate14GetMonomerTypeEv
00000000000522c0	adrp	x8, 1475 ; 0x615000
00000000000522c4	add	x8, x8, #0xf0e ; literal pool for: "Unspecified"
00000000000522c8	adrp	x9, 1476 ; 0x616000
00000000000522cc	add	x9, x9, #0x60 ; literal pool for: "Backbone"
00000000000522d0	cmp	w0, #0x2
00000000000522d4	csel	x8, x9, x8, eq
00000000000522d8	adrp	x9, 1476 ; 0x616000
00000000000522dc	add	x9, x9, #0x59 ; literal pool for: "Branch"
00000000000522e0	cmp	w0, #0x4
00000000000522e4	csel	x1, x9, x8, eq
00000000000522e8	mov	x0, x19
00000000000522ec	ldp	x29, x30, [sp, #0x10]
00000000000522f0	ldp	x20, x19, [sp], #0x20
00000000000522f4	b	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
```

### `MonomerEditorDialogPresenter::SetSelectedAttachmentPoint(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN28MonomerEditorDialogPresenter26SetSelectedAttachmentPointERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：19 行

```asm
0000000000052a04	stp	x20, x19, [sp, #-0x20]!
0000000000052a08	stp	x29, x30, [sp, #0x10]
0000000000052a0c	add	x29, sp, #0x10
0000000000052a10	mov	x19, x1
0000000000052a14	mov	x20, x0
0000000000052a18	add	x0, x0, #0x28
0000000000052a1c	bl	0x574e88 ; symbol stub for: __ZNK18cceMonomerTemplate18HasAttachmentPointERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
0000000000052a20	mov	x8, x0
0000000000052a24	add	x0, x20, #0x210
0000000000052a28	cbz	w8, 0x52a3c
0000000000052a2c	mov	x1, x19
0000000000052a30	ldp	x29, x30, [sp, #0x10]
0000000000052a34	ldp	x20, x19, [sp], #0x20
0000000000052a38	b	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
0000000000052a3c	adrp	x1, 1474 ; 0x614000
0000000000052a40	add	x1, x1, #0xcff ; literal pool for: ""
0000000000052a44	ldp	x29, x30, [sp, #0x10]
0000000000052a48	ldp	x20, x19, [sp], #0x20
0000000000052a4c	b	0x5754ac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
```

### `MonomerEditorDialogPresenter::GetCDXML() const`

- **符号原名**：`__ZNK28MonomerEditorDialogPresenter8GetCDXMLEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：18 行

```asm
000000000005272c	stp	x20, x19, [sp, #-0x20]!
0000000000052730	stp	x29, x30, [sp, #0x10]
0000000000052734	add	x29, sp, #0x10
0000000000052738	mov	x20, x0
000000000005273c	mov	x19, x8
0000000000052740	bl	__ZNK28MonomerEditorDialogPresenter19IsStructureEditableEv
0000000000052744	cbz	w0, 0x5275c
0000000000052748	add	x0, x20, #0x28
000000000005274c	mov	x8, x19
0000000000052750	ldp	x29, x30, [sp, #0x10]
0000000000052754	ldp	x20, x19, [sp], #0x20
0000000000052758	b	0x574ee8 ; symbol stub for: __ZNK18cceMonomerTemplate37GetCDXMLWithAttachmentPointsAsRGroupsEv
000000000005275c	adrp	x1, 1474 ; 0x614000
0000000000052760	add	x1, x1, #0xcff ; literal pool for: ""
0000000000052764	mov	x0, x19
0000000000052768	ldp	x29, x30, [sp, #0x10]
000000000005276c	ldp	x20, x19, [sp], #0x20
0000000000052770	b	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
```

### `MonomerEditorDialogPresenter::GetAttachmentPointLabels() const`

- **符号原名**：`__ZNK28MonomerEditorDialogPresenter24GetAttachmentPointLabelsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：17 行

```asm
00000000000517f8	stp	x20, x19, [sp, #-0x20]!
00000000000517fc	stp	x29, x30, [sp, #0x10]
0000000000051800	add	x29, sp, #0x10
0000000000051804	mov	x20, x0
0000000000051808	mov	x19, x8
000000000005180c	bl	__ZNK28MonomerEditorDialogPresenter19IsStructureEditableEv
0000000000051810	cbz	w0, 0x51828
0000000000051814	add	x0, x20, #0x28
0000000000051818	mov	x8, x19
000000000005181c	ldp	x29, x30, [sp, #0x10]
0000000000051820	ldp	x20, x19, [sp], #0x20
0000000000051824	b	0x574ed0 ; symbol stub for: __ZNK18cceMonomerTemplate24GetAttachmentPointLabelsEv
0000000000051828	stp	xzr, xzr, [x19]
000000000005182c	str	xzr, [x19, #0x10]
0000000000051830	ldp	x29, x30, [sp, #0x10]
0000000000051834	ldp	x20, x19, [sp], #0x20
0000000000051838	ret
```

### `MonomerEditorDialogPresenter::IsStructureEditable() const`

- **符号原名**：`__ZNK28MonomerEditorDialogPresenter19IsStructureEditableEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：16 行

```asm
0000000000052774	stp	x20, x19, [sp, #-0x20]!
0000000000052778	stp	x29, x30, [sp, #0x10]
000000000005277c	add	x29, sp, #0x10
0000000000052780	add	x19, x0, #0x28
0000000000052784	mov	x0, x19
0000000000052788	bl	0x574e64 ; symbol stub for: __ZNK18cceMonomerTemplate14GetPolymerTypeEv
000000000005278c	cmp	w0, #0x20
0000000000052790	b.ne	0x5279c
0000000000052794	mov	w0, #0x0
0000000000052798	b	0x527a8
000000000005279c	mov	x0, x19
00000000000527a0	bl	0x574e28 ; symbol stub for: __ZNK18cceMonomerTemplate12IsCollectionEv
00000000000527a4	eor	w0, w0, #0x1
00000000000527a8	ldp	x29, x30, [sp, #0x10]
00000000000527ac	ldp	x20, x19, [sp], #0x20
00000000000527b0	ret
```

### `MonomerEditorDialogPresenter::GetSelectedAttachmentPoint() const`

- **符号原名**：`__ZNK28MonomerEditorDialogPresenter26GetSelectedAttachmentPointEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：12 行

```asm
00000000000529d4	ldrsb	w9, [x0, #0x227]
00000000000529d8	tbnz	w9, #0x1f, 0x529f4
00000000000529dc	add	x9, x0, #0x210
00000000000529e0	ldr	q0, [x9]
00000000000529e4	str	q0, [x8]
00000000000529e8	ldr	x9, [x9, #0x10]
00000000000529ec	str	x9, [x8, #0x10]
00000000000529f0	ret
00000000000529f4	ldr	x1, [x0, #0x210]
00000000000529f8	ldr	x2, [x0, #0x218]
00000000000529fc	mov	x0, x8
0000000000052a00	b	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
```

### `MonomerEditorDialogPresenter::GetMonomerNotEditableText() const`

- **符号原名**：`__ZNK28MonomerEditorDialogPresenter25GetMonomerNotEditableTextEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：12 行

```asm
0000000000053764	ldrsb	w9, [x0, #0x23f]
0000000000053768	tbnz	w9, #0x1f, 0x53784
000000000005376c	add	x9, x0, #0x228
0000000000053770	ldr	q0, [x9]
0000000000053774	str	q0, [x8]
0000000000053778	ldr	x9, [x9, #0x10]
000000000005377c	str	x9, [x8, #0x10]
0000000000053780	ret
0000000000053784	ldr	x1, [x0, #0x228]
0000000000053788	ldr	x2, [x0, #0x230]
000000000005378c	mov	x0, x8
0000000000053790	b	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
```

### `MonomerEditorDialogPresenter::GetTitle() const`

- **符号原名**：`__ZNK28MonomerEditorDialogPresenter8GetTitleEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：9 行

```asm
00000000000518f0	ldr	w9, [x0, #0x20]
00000000000518f4	adrp	x10, 1476 ; 0x615000
00000000000518f8	add	x10, x10, #0xec5 ; literal pool for: "Edit Monomer"
00000000000518fc	adrp	x11, 1476 ; 0x615000
0000000000051900	add	x11, x11, #0xeb6 ; literal pool for: "Create Monomer"
0000000000051904	cmp	w9, #0x1
0000000000051908	csel	x1, x11, x10, eq
000000000005190c	mov	x0, x8
0000000000051910	b	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
```

### `MonomerEditorDialogPresenter::GetVersion() const`

- **符号原名**：`__ZNK28MonomerEditorDialogPresenter10GetVersionEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：9 行

```asm
0000000000052624	stp	x20, x19, [sp, #-0x20]!
0000000000052628	stp	x29, x30, [sp, #0x10]
000000000005262c	add	x29, sp, #0x10
0000000000052630	mov	x19, x8
0000000000052634	bl	__ZNK28MonomerEditorDialogPresenter16GetVersionNumberEv
0000000000052638	mov	x8, x19
000000000005263c	ldp	x29, x30, [sp, #0x10]
0000000000052640	ldp	x20, x19, [sp], #0x20
0000000000052644	b	0x5758fc ; symbol stub for: __ZNSt3__19to_stringEj
```

### `MonomerEditorDialogPresenter::GetUpdatedMonomer() const`

- **符号原名**：`__ZNK28MonomerEditorDialogPresenter17GetUpdatedMonomerEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：8 行

```asm
000000000005301c	ldr	x10, [x0, #0x240]
0000000000053020	ldr	x9, [x0, #0x248]
0000000000053024	stp	x10, x9, [x8]
0000000000053028	cbz	x9, 0x53038
000000000005302c	add	x8, x9, #0x8
0000000000053030	mov	w9, #0x1
0000000000053034	ldadd	w9, w8, [x8]
0000000000053038	ret
```

