# 类反汇编规范：`DocumentPropertiesDialogPresenter`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：29

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `DocumentPropertiesDialogPresenter::DocumentPropertiesDialogPresenter(DocumentMac&)` | 46 | Complex |
| `DocumentPropertiesDialogPresenter::DocumentPropertiesDialogPresenter(DocumentMac&)` | 1 | Trivial/Inline |
| `DocumentPropertiesDialogPresenter::GetDialogClassName() const` | 4 | Trivial/Inline |
| `DocumentPropertiesDialogPresenter::ValidateDocumentProperties() const` | 45 | Complex |
| `DocumentPropertiesDialogPresenter::RefinedPropertyCollectionFromViewModel() const` | 101 | Complex |
| `DocumentPropertiesDialogPresenter::StoreDocumentPropertiesToDocument() const` | 124 | Complex |
| `DocumentPropertiesDialogPresenter::IndexOfProperty(DocumentProperty const&) const` | 41 | Complex |
| `DocumentPropertiesDialogPresenter::CheckForExisitingProperty(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, unsigned long) const` | 55 | Complex |
| `DocumentPropertiesDialogPresenter::AddDocumentProperty(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 46 | Complex |
| `DocumentPropertiesDialogPresenter::DeleteDocumentProperty(unsigned long)` | 2 | Trivial/Inline |
| `DocumentPropertiesDialogPresenter::SortDocumentPropertiesByName(DocumentPropertiesDialogPresenter::SortOrder)` | 68 | Complex |
| `DocumentPropertiesDialogPresenter::SortDocumentPropertiesByValue(DocumentPropertiesDialogPresenter::SortOrder)` | 68 | Complex |
| `DocumentPropertiesDialogPresenter::SortDocumentPropertiesByType(DocumentPropertiesDialogPresenter::SortOrder)` | 68 | Complex |
| `DocumentPropertiesDialogPresenter::SortDocumentPropertiesByRule(DocumentPropertiesDialogPresenter::SortOrder)` | 68 | Complex |
| `DocumentPropertiesDialogPresenter::SortDocumentPropertiesByStatus(DocumentPropertiesDialogPresenter::SortOrder)` | 90 | Complex |
| `DocumentPropertiesDialogPresenter::SetDocumentPropertyName(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, unsigned long)` | 56 | Complex |
| `DocumentPropertiesDialogPresenter::SetDocumentPropertyValue(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, unsigned long)` | 56 | Complex |
| `DocumentPropertiesDialogPresenter::SetDocumentPropertyTypeFromMenuIndex(unsigned long, unsigned long)` | 56 | Complex |
| `DocumentPropertiesDialogPresenter::SetDocumentPropertyRuleFromMenuIndex(unsigned long, unsigned long)` | 56 | Complex |
| `DocumentPropertiesDialogPresenter::GetDocumentPropertyName(unsigned long) const` | 37 | Complex |
| `DocumentPropertiesDialogPresenter::GetDocumentPropertyValue(unsigned long) const` | 38 | Complex |
| `DocumentPropertiesDialogPresenter::GetMenuIndexFromDocumentPropertyType(unsigned long) const` | 21 | Medium |
| `DocumentPropertiesDialogPresenter::GetMenuIndexFromDocumentPropertyRule(unsigned long) const` | 21 | Medium |
| `DocumentPropertiesDialogPresenter::GetDocumentPropertyStatus(unsigned long) const` | 128 | Complex |
| `DocumentPropertiesDialogPresenter::GetDocumentPropertyStatusTooltipMessage(unsigned long) const` | 73 | Complex |
| `DocumentPropertiesDialogPresenter::GetPropertiesCount() const` | 9 | Medium |
| `DocumentPropertiesDialogPresenter::GetMaxSupportedPropertyMessage() const` | 58 | Complex |
| `DocumentPropertiesDialogPresenter::~DocumentPropertiesDialogPresenter()` | 18 | Medium |
| `DocumentPropertiesDialogPresenter::~DocumentPropertiesDialogPresenter()` | 19 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `DocumentPropertiesDialogPresenter::GetDocumentPropertyStatus(unsigned long) const`

- **符号原名**：`__ZNK33DocumentPropertiesDialogPresenter25GetDocumentPropertyStatusEm`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：128 行

```asm
000000000018ac28	sub	sp, sp, #0x90
000000000018ac2c	stp	x22, x21, [sp, #0x60]
000000000018ac30	stp	x20, x19, [sp, #0x70]
000000000018ac34	stp	x29, x30, [sp, #0x80]
000000000018ac38	add	x29, sp, #0x80
000000000018ac3c	mov	x19, x1
000000000018ac40	mov	x21, x0
000000000018ac44	add	x20, x0, #0x20
000000000018ac48	add	x8, sp, #0x20
000000000018ac4c	mov	x0, x20
000000000018ac50	bl	__ZNK26DocumentPropertyCollection13GetPropertiesEv
000000000018ac54	ldr	x8, [sp, #0x20]
000000000018ac58	mov	w9, #0x38
000000000018ac5c	madd	x8, x19, x9, x8
000000000018ac60	ldrsb	w9, [x8, #0x17]
000000000018ac64	tbnz	w9, #0x1f, 0x18ac7c
000000000018ac68	ldr	q0, [x8]
000000000018ac6c	ldr	x8, [x8, #0x10]
000000000018ac70	str	x8, [sp, #0x50]
000000000018ac74	str	q0, [sp, #0x40]
000000000018ac78	b	0x18ac88
000000000018ac7c	ldp	x1, x2, [x8]
000000000018ac80	add	x0, sp, #0x40
000000000018ac84	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
000000000018ac88	add	x8, sp, #0x20
000000000018ac8c	str	x8, [sp, #0x8]
000000000018ac90	add	x0, sp, #0x8
000000000018ac94	bl	__ZNSt3__16vectorI16DocumentPropertyNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
000000000018ac98	ldrb	w8, [sp, #0x57]
000000000018ac9c	sxtb	w9, w8
000000000018aca0	ldr	x10, [sp, #0x48]
000000000018aca4	cmp	w9, #0x0
000000000018aca8	csel	x8, x10, x8, lt
000000000018acac	cbz	x8, 0x18acc8
000000000018acb0	add	x1, sp, #0x40
000000000018acb4	mov	x0, x21
000000000018acb8	bl	__ZNK33DocumentPropertiesDialogPresenter25CheckForExisitingPropertyERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEm
000000000018acbc	tbz	w0, #0x0, 0x18ad00
000000000018acc0	mov	w19, #0x2
000000000018acc4	b	0x18ad98
000000000018acc8	add	x8, sp, #0x8
000000000018accc	mov	x0, x20
000000000018acd0	bl	__ZNK26DocumentPropertyCollection13GetPropertiesEv
000000000018acd4	ldr	x8, [sp, #0x8]
000000000018acd8	mov	w9, #0x38
000000000018acdc	madd	x9, x19, x9, x8
000000000018ace0	add	x8, x9, #0x18
000000000018ace4	ldrsb	w9, [x9, #0x2f]
000000000018ace8	tbnz	w9, #0x1f, 0x18ad50
000000000018acec	ldr	q0, [x8]
000000000018acf0	ldr	x8, [x8, #0x10]
000000000018acf4	str	x8, [sp, #0x30]
000000000018acf8	str	q0, [sp, #0x20]
000000000018acfc	b	0x18ad5c
000000000018ad00	add	x8, sp, #0x20
000000000018ad04	mov	x0, x20
000000000018ad08	bl	__ZNK26DocumentPropertyCollection13GetPropertiesEv
000000000018ad0c	ldr	x8, [sp, #0x20]
000000000018ad10	mov	w9, #0x38
000000000018ad14	madd	x0, x19, x9, x8
000000000018ad18	bl	__ZNK16DocumentProperty8ValidateEv
000000000018ad1c	mov	x19, x0
000000000018ad20	add	x8, sp, #0x20
000000000018ad24	str	x8, [sp, #0x8]
000000000018ad28	add	x0, sp, #0x8
000000000018ad2c	bl	__ZNSt3__16vectorI16DocumentPropertyNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
000000000018ad30	cmp	w19, #0x4
000000000018ad34	b.hs	0x18ad48
000000000018ad38	adrp	x8, 1028 ; 0x58e000
000000000018ad3c	add	x8, x8, #0xb10
000000000018ad40	ldr	w19, [x8, w19, sxtw #2]
000000000018ad44	b	0x18ad98
000000000018ad48	mov	w19, #0x0
000000000018ad4c	b	0x18ad98
000000000018ad50	ldp	x1, x2, [x8]
000000000018ad54	add	x0, sp, #0x20
000000000018ad58	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
000000000018ad5c	add	x8, sp, #0x8
000000000018ad60	stur	x8, [x29, #-0x28]
000000000018ad64	sub	x0, x29, #0x28
000000000018ad68	bl	__ZNSt3__16vectorI16DocumentPropertyNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
000000000018ad6c	ldrsb	w8, [sp, #0x37]
000000000018ad70	tbnz	w8, #0x1f, 0x18ad84
000000000018ad74	mov	w9, #0x3
000000000018ad78	cmp	w8, #0x0
000000000018ad7c	csel	w19, wzr, w9, eq
000000000018ad80	b	0x18ad98
000000000018ad84	ldp	x0, x8, [sp, #0x20]
000000000018ad88	cmp	x8, #0x0
000000000018ad8c	mov	w8, #0x3
000000000018ad90	csel	w19, wzr, w8, eq
000000000018ad94	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000018ad98	ldrsb	w8, [sp, #0x57]
000000000018ad9c	tbz	w8, #0x1f, 0x18ada8
000000000018ada0	ldr	x0, [sp, #0x40]
000000000018ada4	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000018ada8	mov	x0, x19
000000000018adac	ldp	x29, x30, [sp, #0x80]
000000000018adb0	ldp	x20, x19, [sp, #0x70]
000000000018adb4	ldp	x22, x21, [sp, #0x60]
000000000018adb8	add	sp, sp, #0x90
000000000018adbc	ret
000000000018adc0	mov	x19, x0
000000000018adc4	add	x8, sp, #0x8
000000000018adc8	stur	x8, [x29, #-0x28]
000000000018adcc	sub	x0, x29, #0x28
000000000018add0	b	0x18ade4
000000000018add4	mov	x19, x0
000000000018add8	add	x8, sp, #0x20
000000000018addc	str	x8, [sp, #0x8]
000000000018ade0	add	x0, sp, #0x8
000000000018ade4	bl	__ZNSt3__16vectorI16DocumentPropertyNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
000000000018ade8	b	0x18ae10
000000000018adec	b	0x18ae0c
000000000018adf0	b	0x18ae0c
000000000018adf4	mov	x19, x0
000000000018adf8	add	x8, sp, #0x20
000000000018adfc	str	x8, [sp, #0x8]
000000000018ae00	add	x0, sp, #0x8
000000000018ae04	bl	__ZNSt3__16vectorI16DocumentPropertyNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
000000000018ae08	b	0x18ae20
000000000018ae0c	mov	x19, x0
000000000018ae10	ldrsb	w8, [sp, #0x57]
000000000018ae14	tbz	w8, #0x1f, 0x18ae20
000000000018ae18	ldr	x0, [sp, #0x40]
000000000018ae1c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000018ae20	mov	x0, x19
000000000018ae24	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `DocumentPropertiesDialogPresenter::StoreDocumentPropertiesToDocument() const`

- **符号原名**：`__ZNK33DocumentPropertiesDialogPresenter33StoreDocumentPropertiesToDocumentEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：124 行

```asm
0000000000189c4c	sub	sp, sp, #0x70
0000000000189c50	stp	x22, x21, [sp, #0x40]
0000000000189c54	stp	x20, x19, [sp, #0x50]
0000000000189c58	stp	x29, x30, [sp, #0x60]
0000000000189c5c	add	x29, sp, #0x60
0000000000189c60	ldr	x19, [x0, #0x8]
0000000000189c64	add	x8, sp, #0x20
0000000000189c68	bl	__ZNK33DocumentPropertiesDialogPresenter38RefinedPropertyCollectionFromViewModelEv
0000000000189c6c	stp	xzr, xzr, [sp, #0x8]
0000000000189c70	str	xzr, [sp, #0x18]
0000000000189c74	ldr	x1, [x19, #0x2c8]
0000000000189c78	ldr	x2, [x19, #0x2d0]
0000000000189c7c	sub	x8, x2, x1
0000000000189c80	asr	x8, x8, #3
0000000000189c84	mov	x9, #0x6db7
0000000000189c88	movk	x9, #0xb6db, lsl #16
0000000000189c8c	movk	x9, #0xdb6d, lsl #32
0000000000189c90	movk	x9, #0x6db6, lsl #48
0000000000189c94	mul	x3, x8, x9
0000000000189c98	add	x0, sp, #0x8
0000000000189c9c	bl	__ZNSt3__16vectorI16DocumentPropertyNS_9allocatorIS1_EEE16__init_with_sizeB8ue170006IPS1_S6_EEvT_T0_m
0000000000189ca0	ldp	x20, x22, [sp, #0x8]
0000000000189ca4	sub	x8, x22, x20
0000000000189ca8	ldp	x21, x9, [sp, #0x20]
0000000000189cac	sub	x9, x9, x21
0000000000189cb0	cmp	x8, x9
0000000000189cb4	b.ne	0x189cdc
0000000000189cb8	cmp	x20, x22
0000000000189cbc	b.eq	0x189dac
0000000000189cc0	mov	x0, x20
0000000000189cc4	mov	x1, x21
0000000000189cc8	bl	__ZNK16DocumentPropertyeqERKS_
0000000000189ccc	cbz	w0, 0x189cdc
0000000000189cd0	add	x20, x20, #0x38
0000000000189cd4	add	x21, x21, #0x38
0000000000189cd8	b	0x189cb8
0000000000189cdc	add	x8, sp, #0x8
0000000000189ce0	stur	x8, [x29, #-0x28]
0000000000189ce4	sub	x0, x29, #0x28
0000000000189ce8	bl	__ZNSt3__16vectorI16DocumentPropertyNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
0000000000189cec	mov	w0, #0x38
0000000000189cf0	bl	0x5759bc ; symbol stub for: __Znwm
0000000000189cf4	mov	x20, x0
0000000000189cf8	stp	xzr, xzr, [sp, #0x8]
0000000000189cfc	str	xzr, [sp, #0x18]
0000000000189d00	ldr	x1, [x19, #0x2c8]
0000000000189d04	ldr	x2, [x19, #0x2d0]
0000000000189d08	sub	x8, x2, x1
0000000000189d0c	asr	x8, x8, #3
0000000000189d10	mov	x9, #0x6db7
0000000000189d14	movk	x9, #0xb6db, lsl #16
0000000000189d18	movk	x9, #0xdb6d, lsl #32
0000000000189d1c	movk	x9, #0x6db6, lsl #48
0000000000189d20	mul	x3, x8, x9
0000000000189d24	add	x0, sp, #0x8
0000000000189d28	bl	__ZNSt3__16vectorI16DocumentPropertyNS_9allocatorIS1_EEE16__init_with_sizeB8ue170006IPS1_S6_EEvT_T0_m
0000000000189d2c	add	x21, sp, #0x8
0000000000189d30	add	x2, sp, #0x8
0000000000189d34	mov	x0, x20
0000000000189d38	mov	x1, x19
0000000000189d3c	bl	__ZN36UndoUpdateDocumentPropertyCollectionC1ER11DocumentMacRK26DocumentPropertyCollection
0000000000189d40	mov	x0, x19
0000000000189d44	mov	x1, x20
0000000000189d48	mov	w2, #0x1
0000000000189d4c	bl	__ZN12DocumentBase12UndoByObjectEP11UndoCommandb
0000000000189d50	add	x20, x19, #0x2c8
0000000000189d54	add	x8, sp, #0x8
0000000000189d58	stur	x8, [x29, #-0x28]
0000000000189d5c	sub	x0, x29, #0x28
0000000000189d60	bl	__ZNSt3__16vectorI16DocumentPropertyNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
0000000000189d64	add	x8, sp, #0x20
0000000000189d68	cmp	x20, x8
0000000000189d6c	b.eq	0x189d98
0000000000189d70	ldp	x1, x2, [sp, #0x20]
0000000000189d74	sub	x8, x2, x1
0000000000189d78	asr	x8, x8, #3
0000000000189d7c	mov	x9, #0x6db7
0000000000189d80	movk	x9, #0xb6db, lsl #16
0000000000189d84	movk	x9, #0xdb6d, lsl #32
0000000000189d88	movk	x9, #0x6db6, lsl #48
0000000000189d8c	mul	x3, x8, x9
0000000000189d90	mov	x0, x20
0000000000189d94	bl	__ZNSt3__16vectorI16DocumentPropertyNS_9allocatorIS1_EEE18__assign_with_sizeB8ue170006IPS1_S6_EEvT_T0_l
0000000000189d98	ldr	x8, [x19]
0000000000189d9c	ldr	x8, [x8, #0xe0]
0000000000189da0	mov	x0, x19
0000000000189da4	blr	x8
0000000000189da8	b	0x189dbc
0000000000189dac	add	x8, sp, #0x8
0000000000189db0	stur	x8, [x29, #-0x28]
0000000000189db4	sub	x0, x29, #0x28
0000000000189db8	bl	__ZNSt3__16vectorI16DocumentPropertyNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
0000000000189dbc	add	x8, sp, #0x20
0000000000189dc0	str	x8, [sp, #0x8]
0000000000189dc4	add	x0, sp, #0x8
0000000000189dc8	bl	__ZNSt3__16vectorI16DocumentPropertyNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
0000000000189dcc	ldp	x29, x30, [sp, #0x60]
0000000000189dd0	ldp	x20, x19, [sp, #0x50]
0000000000189dd4	ldp	x22, x21, [sp, #0x40]
0000000000189dd8	add	sp, sp, #0x70
0000000000189ddc	ret
0000000000189de0	mov	x19, x0
0000000000189de4	add	x8, sp, #0x8
0000000000189de8	stur	x8, [x29, #-0x28]
0000000000189dec	sub	x0, x29, #0x28
0000000000189df0	bl	__ZNSt3__16vectorI16DocumentPropertyNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
0000000000189df4	b	0x189e24
0000000000189df8	mov	x19, x0
0000000000189dfc	stur	x21, [x29, #-0x28]
0000000000189e00	sub	x0, x29, #0x28
0000000000189e04	bl	__ZNSt3__16vectorI16DocumentPropertyNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
0000000000189e08	b	0x189e10
0000000000189e0c	mov	x19, x0
0000000000189e10	mov	x0, x20
0000000000189e14	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000189e18	b	0x189e24
0000000000189e1c	b	0x189e20
0000000000189e20	mov	x19, x0
0000000000189e24	add	x8, sp, #0x20
0000000000189e28	str	x8, [sp, #0x8]
0000000000189e2c	add	x0, sp, #0x8
0000000000189e30	bl	__ZNSt3__16vectorI16DocumentPropertyNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
0000000000189e34	mov	x0, x19
0000000000189e38	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `DocumentPropertiesDialogPresenter::RefinedPropertyCollectionFromViewModel() const`

- **符号原名**：`__ZNK33DocumentPropertiesDialogPresenter38RefinedPropertyCollectionFromViewModelEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：101 行

```asm
0000000000189940	sub	sp, sp, #0x90
0000000000189944	stp	x22, x21, [sp, #0x60]
0000000000189948	stp	x20, x19, [sp, #0x70]
000000000018994c	stp	x29, x30, [sp, #0x80]
0000000000189950	add	x29, sp, #0x80
0000000000189954	mov	x19, x8
0000000000189958	add	x0, x0, #0x20
000000000018995c	sub	x8, x29, #0x38
0000000000189960	bl	__ZNK26DocumentPropertyCollection13GetPropertiesEv
0000000000189964	ldp	x20, x21, [x29, #-0x38]
0000000000189968	adrp	x1, 1163 ; 0x614000
000000000018996c	add	x1, x1, #0xcff ; literal pool for: ""
0000000000189970	add	x0, sp, #0x18
0000000000189974	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000189978	ldrsb	w8, [sp, #0x2f]
000000000018997c	tbnz	w8, #0x1f, 0x189994
0000000000189980	ldur	q0, [sp, #0x18]
0000000000189984	str	q0, [sp, #0x30]
0000000000189988	ldr	x8, [sp, #0x28]
000000000018998c	str	x8, [sp, #0x40]
0000000000189990	b	0x1899a0
0000000000189994	ldp	x1, x2, [sp, #0x18]
0000000000189998	add	x0, sp, #0x30
000000000018999c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000001899a0	add	x2, sp, #0x30
00000000001899a4	mov	x0, x20
00000000001899a8	mov	x1, x21
00000000001899ac	bl	__ZNSt3__19remove_ifB8ue170006INS_11__wrap_iterIP16DocumentPropertyEENS2_13CompareByNameEEET_S6_S6_T0_
00000000001899b0	mov	x1, x0
00000000001899b4	ldur	x2, [x29, #-0x30]
00000000001899b8	sub	x0, x29, #0x38
00000000001899bc	bl	__ZNSt3__16vectorI16DocumentPropertyNS_9allocatorIS1_EEE5eraseENS_11__wrap_iterIPKS1_EES8_
00000000001899c0	ldrsb	w8, [sp, #0x47]
00000000001899c4	tbz	w8, #0x1f, 0x1899d0
00000000001899c8	ldr	x0, [sp, #0x30]
00000000001899cc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001899d0	ldrsb	w8, [sp, #0x2f]
00000000001899d4	tbz	w8, #0x1f, 0x1899e0
00000000001899d8	ldr	x0, [sp, #0x18]
00000000001899dc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000001899e0	mov	x0, x19
00000000001899e4	bl	__ZN26DocumentPropertyCollectionC1Ev
00000000001899e8	stp	xzr, xzr, [sp]
00000000001899ec	str	xzr, [sp, #0x10]
00000000001899f0	ldp	x1, x2, [x29, #-0x38]
00000000001899f4	sub	x8, x2, x1
00000000001899f8	asr	x8, x8, #3
00000000001899fc	mov	x9, #0x6db7
0000000000189a00	movk	x9, #0xb6db, lsl #16
0000000000189a04	movk	x9, #0xdb6d, lsl #32
0000000000189a08	movk	x9, #0x6db6, lsl #48
0000000000189a0c	mul	x3, x8, x9
0000000000189a10	mov	x0, sp
0000000000189a14	bl	__ZNSt3__16vectorI16DocumentPropertyNS_9allocatorIS1_EEE16__init_with_sizeB8ue170006IPS1_S6_EEvT_T0_m
0000000000189a18	mov	x21, sp
0000000000189a1c	mov	x1, sp
0000000000189a20	mov	x0, x19
0000000000189a24	bl	__ZN26DocumentPropertyCollection13SetPropertiesENSt3__16vectorI16DocumentPropertyNS0_9allocatorIS2_EEEE
0000000000189a28	str	x21, [sp, #0x18]
0000000000189a2c	add	x0, sp, #0x18
0000000000189a30	bl	__ZNSt3__16vectorI16DocumentPropertyNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
0000000000189a34	sub	x8, x29, #0x38
0000000000189a38	str	x8, [sp, #0x18]
0000000000189a3c	add	x0, sp, #0x18
0000000000189a40	bl	__ZNSt3__16vectorI16DocumentPropertyNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
0000000000189a44	ldp	x29, x30, [sp, #0x80]
0000000000189a48	ldp	x20, x19, [sp, #0x70]
0000000000189a4c	ldp	x22, x21, [sp, #0x60]
0000000000189a50	add	sp, sp, #0x90
0000000000189a54	ret
0000000000189a58	mov	x20, x0
0000000000189a5c	b	0x189aa4
0000000000189a60	mov	x20, x0
0000000000189a64	str	x21, [sp, #0x18]
0000000000189a68	add	x0, sp, #0x18
0000000000189a6c	bl	__ZNSt3__16vectorI16DocumentPropertyNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
0000000000189a70	b	0x189a78
0000000000189a74	mov	x20, x0
0000000000189a78	str	x19, [sp, #0x18]
0000000000189a7c	add	x0, sp, #0x18
0000000000189a80	bl	__ZNSt3__16vectorI16DocumentPropertyNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
0000000000189a84	b	0x189abc
0000000000189a88	b	0x189ab8
0000000000189a8c	b	0x189a90
0000000000189a90	mov	x20, x0
0000000000189a94	ldrsb	w8, [sp, #0x47]
0000000000189a98	tbz	w8, #0x1f, 0x189aa4
0000000000189a9c	ldr	x0, [sp, #0x30]
0000000000189aa0	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000189aa4	ldrsb	w8, [sp, #0x2f]
0000000000189aa8	tbz	w8, #0x1f, 0x189abc
0000000000189aac	ldr	x0, [sp, #0x18]
0000000000189ab0	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000189ab4	b	0x189abc
0000000000189ab8	mov	x20, x0
0000000000189abc	sub	x8, x29, #0x38
0000000000189ac0	str	x8, [sp, #0x18]
0000000000189ac4	add	x0, sp, #0x18
0000000000189ac8	bl	__ZNSt3__16vectorI16DocumentPropertyNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
0000000000189acc	mov	x0, x20
0000000000189ad0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `DocumentPropertiesDialogPresenter::SortDocumentPropertiesByStatus(DocumentPropertiesDialogPresenter::SortOrder)`

- **符号原名**：`__ZN33DocumentPropertiesDialogPresenter30SortDocumentPropertiesByStatusENS_9SortOrderE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：90 行

```asm
000000000018a50c	sub	sp, sp, #0xc0
000000000018a510	stp	x24, x23, [sp, #0x80]
000000000018a514	stp	x22, x21, [sp, #0x90]
000000000018a518	stp	x20, x19, [sp, #0xa0]
000000000018a51c	stp	x29, x30, [sp, #0xb0]
000000000018a520	add	x29, sp, #0xb0
000000000018a524	mov	x22, x1
000000000018a528	mov	x23, x0
000000000018a52c	add	x19, x0, #0x20
000000000018a530	sub	x8, x29, #0x50
000000000018a534	mov	x0, x19
000000000018a538	bl	__ZNK26DocumentPropertyCollection13GetPropertiesEv
000000000018a53c	ldp	x20, x21, [x29, #-0x50]
000000000018a540	add	x0, sp, #0x18
000000000018a544	mov	x1, x23
000000000018a548	mov	x2, x22
000000000018a54c	bl	__ZN51CompareByStatusForDocumentPropertiesDialogPresenterC2ERK33DocumentPropertiesDialogPresenterNS0_9SortOrderE
000000000018a550	subs	x8, x21, x20
000000000018a554	asr	x8, x8, #3
000000000018a558	mov	x22, #0x6db7
000000000018a55c	movk	x22, #0xb6db, lsl #16
000000000018a560	movk	x22, #0xdb6d, lsl #32
000000000018a564	movk	x22, #0x6db6, lsl #48
000000000018a568	mul	x8, x8, x22
000000000018a56c	clz	x8, x8
000000000018a570	mov	w9, #0x7e
000000000018a574	sub	x8, x9, x8, lsl #1
000000000018a578	cmp	x21, x20
000000000018a57c	csel	x3, xzr, x8, eq
000000000018a580	add	x23, sp, #0x18
000000000018a584	add	x2, sp, #0x18
000000000018a588	mov	x0, x20
000000000018a58c	mov	x1, x21
000000000018a590	mov	w4, #0x1
000000000018a594	bl	__ZNSt3__111__introsortINS_17_ClassicAlgPolicyER51CompareByStatusForDocumentPropertiesDialogPresenterP16DocumentPropertyLb0EEEvT1_S6_T0_NS_15iterator_traitsIS6_E15difference_typeEb
000000000018a598	adrp	x8, 1279 ; 0x689000
000000000018a59c	add	x8, x8, #0x778
000000000018a5a0	add	x8, x8, #0x10
000000000018a5a4	add	x20, x23, #0x10
000000000018a5a8	adrp	x9, 1279 ; 0x689000
000000000018a5ac	add	x9, x9, #0x640
000000000018a5b0	str	x8, [sp, #0x18]
000000000018a5b4	str	x9, [sp, #0x28]
000000000018a5b8	add	x8, x23, #0x30
000000000018a5bc	stur	x8, [x29, #-0x38]
000000000018a5c0	sub	x0, x29, #0x38
000000000018a5c4	bl	__ZNSt3__16vectorI16DocumentPropertyNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
000000000018a5c8	mov	x0, x20
000000000018a5cc	bl	__ZN9PresenterD2Ev
000000000018a5d0	stp	xzr, xzr, [sp]
000000000018a5d4	str	xzr, [sp, #0x10]
000000000018a5d8	ldp	x1, x2, [x29, #-0x50]
000000000018a5dc	sub	x8, x2, x1
000000000018a5e0	asr	x8, x8, #3
000000000018a5e4	mul	x3, x8, x22
000000000018a5e8	mov	x0, sp
000000000018a5ec	bl	__ZNSt3__16vectorI16DocumentPropertyNS_9allocatorIS1_EEE16__init_with_sizeB8ue170006IPS1_S6_EEvT_T0_m
000000000018a5f0	mov	x20, sp
000000000018a5f4	mov	x1, sp
000000000018a5f8	mov	x0, x19
000000000018a5fc	bl	__ZN26DocumentPropertyCollection13SetPropertiesENSt3__16vectorI16DocumentPropertyNS0_9allocatorIS2_EEEE
000000000018a600	stur	x20, [x29, #-0x38]
000000000018a604	sub	x0, x29, #0x38
000000000018a608	bl	__ZNSt3__16vectorI16DocumentPropertyNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
000000000018a60c	sub	x8, x29, #0x50
000000000018a610	stur	x8, [x29, #-0x38]
000000000018a614	sub	x0, x29, #0x38
000000000018a618	bl	__ZNSt3__16vectorI16DocumentPropertyNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
000000000018a61c	ldp	x29, x30, [sp, #0xb0]
000000000018a620	ldp	x20, x19, [sp, #0xa0]
000000000018a624	ldp	x22, x21, [sp, #0x90]
000000000018a628	ldp	x24, x23, [sp, #0x80]
000000000018a62c	add	sp, sp, #0xc0
000000000018a630	ret
000000000018a634	mov	x19, x0
000000000018a638	stur	x20, [x29, #-0x38]
000000000018a63c	sub	x0, x29, #0x38
000000000018a640	bl	__ZNSt3__16vectorI16DocumentPropertyNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
000000000018a644	b	0x18a65c
000000000018a648	mov	x19, x0
000000000018a64c	add	x0, sp, #0x18
000000000018a650	bl	__ZN51CompareByStatusForDocumentPropertiesDialogPresenterD1Ev
000000000018a654	b	0x18a65c
000000000018a658	mov	x19, x0
000000000018a65c	sub	x8, x29, #0x50
000000000018a660	stur	x8, [x29, #-0x38]
000000000018a664	sub	x0, x29, #0x38
000000000018a668	bl	__ZNSt3__16vectorI16DocumentPropertyNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
000000000018a66c	mov	x0, x19
000000000018a670	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `DocumentPropertiesDialogPresenter::GetDocumentPropertyStatusTooltipMessage(unsigned long) const`

- **符号原名**：`__ZNK33DocumentPropertiesDialogPresenter39GetDocumentPropertyStatusTooltipMessageEm`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：73 行

```asm
000000000018ae28	sub	sp, sp, #0x50
000000000018ae2c	stp	x22, x21, [sp, #0x20]
000000000018ae30	stp	x20, x19, [sp, #0x30]
000000000018ae34	stp	x29, x30, [sp, #0x40]
000000000018ae38	add	x29, sp, #0x40
000000000018ae3c	mov	x20, x1
000000000018ae40	mov	x21, x0
000000000018ae44	mov	x19, x8
000000000018ae48	adrp	x1, 1162 ; 0x614000
000000000018ae4c	add	x1, x1, #0xcff ; literal pool for: ""
000000000018ae50	mov	x0, x8
000000000018ae54	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000018ae58	mov	x0, x21
000000000018ae5c	mov	x1, x20
000000000018ae60	bl	__ZNK33DocumentPropertiesDialogPresenter25GetDocumentPropertyStatusEm
000000000018ae64	sub	w8, w0, #0x1
000000000018ae68	cmp	w8, #0x4
000000000018ae6c	b.hi	0x18af08
000000000018ae70	adrp	x9, 1028 ; 0x58e000
000000000018ae74	add	x9, x9, #0x970
000000000018ae78	adr	x10, #16
000000000018ae7c	ldrb	w11, [x9, x8]
000000000018ae80	add	x10, x10, x11, lsl #2
000000000018ae84	br	x10
000000000018ae88	adrp	x1, 1170 ; 0x61c000
000000000018ae8c	add	x1, x1, #0x64 ; literal pool for: "The supplied value is not of the selected type"
000000000018ae90	add	x0, sp, #0x8
000000000018ae94	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000018ae98	b	0x18aee8
000000000018ae9c	adrp	x1, 1170 ; 0x61c000
000000000018aea0	add	x1, x1, #0xd ; literal pool for: "Name cannot be empty or all white space"
000000000018aea4	add	x0, sp, #0x8
000000000018aea8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000018aeac	b	0x18aee8
000000000018aeb0	adrp	x1, 1170 ; 0x61c000
000000000018aeb4	add	x1, x1, #0x93 ; literal pool for: "Required property value is not set"
000000000018aeb8	add	x0, sp, #0x8
000000000018aebc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000018aec0	b	0x18aee8
000000000018aec4	adrp	x1, 1170 ; 0x61c000
000000000018aec8	add	x1, x1, #0xb6 ; literal pool for: "Recommended property value is not set"
000000000018aecc	add	x0, sp, #0x8
000000000018aed0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000018aed4	b	0x18aee8
000000000018aed8	adrp	x1, 1170 ; 0x61c000
000000000018aedc	add	x1, x1, #0x35 ; literal pool for: "There is already a property with the same name"
000000000018aee0	add	x0, sp, #0x8
000000000018aee4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000018aee8	ldrsb	w8, [x19, #0x17]
000000000018aeec	tbz	w8, #0x1f, 0x18aef8
000000000018aef0	ldr	x0, [x19]
000000000018aef4	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000018aef8	ldur	q0, [sp, #0x8]
000000000018aefc	str	q0, [x19]
000000000018af00	ldr	x8, [sp, #0x18]
000000000018af04	str	x8, [x19, #0x10]
000000000018af08	ldp	x29, x30, [sp, #0x40]
000000000018af0c	ldp	x20, x19, [sp, #0x30]
000000000018af10	ldp	x22, x21, [sp, #0x20]
000000000018af14	add	sp, sp, #0x50
000000000018af18	ret
000000000018af1c	b	0x18af30
000000000018af20	b	0x18af30
000000000018af24	b	0x18af30
000000000018af28	b	0x18af30
000000000018af2c	b	0x18af30
000000000018af30	mov	x20, x0
000000000018af34	ldrsb	w8, [x19, #0x17]
000000000018af38	tbz	w8, #0x1f, 0x18af44
000000000018af3c	ldr	x0, [x19]
000000000018af40	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000018af44	mov	x0, x20
000000000018af48	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `DocumentPropertiesDialogPresenter::SortDocumentPropertiesByName(DocumentPropertiesDialogPresenter::SortOrder)`

- **符号原名**：`__ZN33DocumentPropertiesDialogPresenter28SortDocumentPropertiesByNameENS_9SortOrderE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：68 行

```asm
000000000018a0bc	sub	sp, sp, #0x80
000000000018a0c0	stp	x22, x21, [sp, #0x50]
000000000018a0c4	stp	x20, x19, [sp, #0x60]
000000000018a0c8	stp	x29, x30, [sp, #0x70]
000000000018a0cc	add	x29, sp, #0x70
000000000018a0d0	mov	x20, x1
000000000018a0d4	add	x19, x0, #0x20
000000000018a0d8	add	x8, sp, #0x30
000000000018a0dc	mov	x0, x19
000000000018a0e0	bl	__ZNK26DocumentPropertyCollection13GetPropertiesEv
000000000018a0e4	ldp	x0, x1, [sp, #0x30]
000000000018a0e8	subs	x8, x1, x0
000000000018a0ec	asr	x8, x8, #3
000000000018a0f0	mov	x21, #0x6db7
000000000018a0f4	movk	x21, #0xb6db, lsl #16
000000000018a0f8	movk	x21, #0xdb6d, lsl #32
000000000018a0fc	movk	x21, #0x6db6, lsl #48
000000000018a100	mul	x8, x8, x21
000000000018a104	clz	x8, x8
000000000018a108	mov	w9, #0x7e
000000000018a10c	sub	x8, x9, x8, lsl #1
000000000018a110	str	w20, [sp, #0x28]
000000000018a114	adrp	x9, 1279 ; 0x689000
000000000018a118	add	x9, x9, #0x688
000000000018a11c	add	x9, x9, #0x10
000000000018a120	str	x9, [sp, #0x20]
000000000018a124	cmp	x1, x0
000000000018a128	csel	x3, xzr, x8, eq
000000000018a12c	add	x2, sp, #0x20
000000000018a130	mov	w4, #0x1
000000000018a134	bl	__ZNSt3__111__introsortINS_17_ClassicAlgPolicyER49CompareByNameForDocumentPropertiesDialogPresenterP16DocumentPropertyLb0EEEvT1_S6_T0_NS_15iterator_traitsIS6_E15difference_typeEb
000000000018a138	stp	xzr, xzr, [sp, #0x8]
000000000018a13c	str	xzr, [sp, #0x18]
000000000018a140	ldp	x1, x2, [sp, #0x30]
000000000018a144	sub	x8, x2, x1
000000000018a148	asr	x8, x8, #3
000000000018a14c	mul	x3, x8, x21
000000000018a150	add	x0, sp, #0x8
000000000018a154	bl	__ZNSt3__16vectorI16DocumentPropertyNS_9allocatorIS1_EEE16__init_with_sizeB8ue170006IPS1_S6_EEvT_T0_m
000000000018a158	add	x20, sp, #0x8
000000000018a15c	add	x1, sp, #0x8
000000000018a160	mov	x0, x19
000000000018a164	bl	__ZN26DocumentPropertyCollection13SetPropertiesENSt3__16vectorI16DocumentPropertyNS0_9allocatorIS2_EEEE
000000000018a168	stur	x20, [x29, #-0x28]
000000000018a16c	sub	x0, x29, #0x28
000000000018a170	bl	__ZNSt3__16vectorI16DocumentPropertyNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
000000000018a174	add	x8, sp, #0x30
000000000018a178	stur	x8, [x29, #-0x28]
000000000018a17c	sub	x0, x29, #0x28
000000000018a180	bl	__ZNSt3__16vectorI16DocumentPropertyNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
000000000018a184	ldp	x29, x30, [sp, #0x70]
000000000018a188	ldp	x20, x19, [sp, #0x60]
000000000018a18c	ldp	x22, x21, [sp, #0x50]
000000000018a190	add	sp, sp, #0x80
000000000018a194	ret
000000000018a198	mov	x19, x0
000000000018a19c	stur	x20, [x29, #-0x28]
000000000018a1a0	sub	x0, x29, #0x28
000000000018a1a4	bl	__ZNSt3__16vectorI16DocumentPropertyNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
000000000018a1a8	b	0x18a1b4
000000000018a1ac	b	0x18a1b0
000000000018a1b0	mov	x19, x0
000000000018a1b4	add	x8, sp, #0x30
000000000018a1b8	stur	x8, [x29, #-0x28]
000000000018a1bc	sub	x0, x29, #0x28
000000000018a1c0	bl	__ZNSt3__16vectorI16DocumentPropertyNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
000000000018a1c4	mov	x0, x19
000000000018a1c8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `DocumentPropertiesDialogPresenter::SortDocumentPropertiesByValue(DocumentPropertiesDialogPresenter::SortOrder)`

- **符号原名**：`__ZN33DocumentPropertiesDialogPresenter29SortDocumentPropertiesByValueENS_9SortOrderE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：68 行

```asm
000000000018a1d0	sub	sp, sp, #0x80
000000000018a1d4	stp	x22, x21, [sp, #0x50]
000000000018a1d8	stp	x20, x19, [sp, #0x60]
000000000018a1dc	stp	x29, x30, [sp, #0x70]
000000000018a1e0	add	x29, sp, #0x70
000000000018a1e4	mov	x20, x1
000000000018a1e8	add	x19, x0, #0x20
000000000018a1ec	add	x8, sp, #0x30
000000000018a1f0	mov	x0, x19
000000000018a1f4	bl	__ZNK26DocumentPropertyCollection13GetPropertiesEv
000000000018a1f8	ldp	x0, x1, [sp, #0x30]
000000000018a1fc	subs	x8, x1, x0
000000000018a200	asr	x8, x8, #3
000000000018a204	mov	x21, #0x6db7
000000000018a208	movk	x21, #0xb6db, lsl #16
000000000018a20c	movk	x21, #0xdb6d, lsl #32
000000000018a210	movk	x21, #0x6db6, lsl #48
000000000018a214	mul	x8, x8, x21
000000000018a218	clz	x8, x8
000000000018a21c	mov	w9, #0x7e
000000000018a220	sub	x8, x9, x8, lsl #1
000000000018a224	str	w20, [sp, #0x28]
000000000018a228	adrp	x9, 1279 ; 0x689000
000000000018a22c	add	x9, x9, #0x6d0
000000000018a230	add	x9, x9, #0x10
000000000018a234	str	x9, [sp, #0x20]
000000000018a238	cmp	x1, x0
000000000018a23c	csel	x3, xzr, x8, eq
000000000018a240	add	x2, sp, #0x20
000000000018a244	mov	w4, #0x1
000000000018a248	bl	__ZNSt3__111__introsortINS_17_ClassicAlgPolicyER50CompareByValueForDocumentPropertiesDialogPresenterP16DocumentPropertyLb0EEEvT1_S6_T0_NS_15iterator_traitsIS6_E15difference_typeEb
000000000018a24c	stp	xzr, xzr, [sp, #0x8]
000000000018a250	str	xzr, [sp, #0x18]
000000000018a254	ldp	x1, x2, [sp, #0x30]
000000000018a258	sub	x8, x2, x1
000000000018a25c	asr	x8, x8, #3
000000000018a260	mul	x3, x8, x21
000000000018a264	add	x0, sp, #0x8
000000000018a268	bl	__ZNSt3__16vectorI16DocumentPropertyNS_9allocatorIS1_EEE16__init_with_sizeB8ue170006IPS1_S6_EEvT_T0_m
000000000018a26c	add	x20, sp, #0x8
000000000018a270	add	x1, sp, #0x8
000000000018a274	mov	x0, x19
000000000018a278	bl	__ZN26DocumentPropertyCollection13SetPropertiesENSt3__16vectorI16DocumentPropertyNS0_9allocatorIS2_EEEE
000000000018a27c	stur	x20, [x29, #-0x28]
000000000018a280	sub	x0, x29, #0x28
000000000018a284	bl	__ZNSt3__16vectorI16DocumentPropertyNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
000000000018a288	add	x8, sp, #0x30
000000000018a28c	stur	x8, [x29, #-0x28]
000000000018a290	sub	x0, x29, #0x28
000000000018a294	bl	__ZNSt3__16vectorI16DocumentPropertyNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
000000000018a298	ldp	x29, x30, [sp, #0x70]
000000000018a29c	ldp	x20, x19, [sp, #0x60]
000000000018a2a0	ldp	x22, x21, [sp, #0x50]
000000000018a2a4	add	sp, sp, #0x80
000000000018a2a8	ret
000000000018a2ac	mov	x19, x0
000000000018a2b0	stur	x20, [x29, #-0x28]
000000000018a2b4	sub	x0, x29, #0x28
000000000018a2b8	bl	__ZNSt3__16vectorI16DocumentPropertyNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
000000000018a2bc	b	0x18a2c8
000000000018a2c0	b	0x18a2c4
000000000018a2c4	mov	x19, x0
000000000018a2c8	add	x8, sp, #0x30
000000000018a2cc	stur	x8, [x29, #-0x28]
000000000018a2d0	sub	x0, x29, #0x28
000000000018a2d4	bl	__ZNSt3__16vectorI16DocumentPropertyNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
000000000018a2d8	mov	x0, x19
000000000018a2dc	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `DocumentPropertiesDialogPresenter::SortDocumentPropertiesByType(DocumentPropertiesDialogPresenter::SortOrder)`

- **符号原名**：`__ZN33DocumentPropertiesDialogPresenter28SortDocumentPropertiesByTypeENS_9SortOrderE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：68 行

```asm
000000000018a2e4	sub	sp, sp, #0x80
000000000018a2e8	stp	x22, x21, [sp, #0x50]
000000000018a2ec	stp	x20, x19, [sp, #0x60]
000000000018a2f0	stp	x29, x30, [sp, #0x70]
000000000018a2f4	add	x29, sp, #0x70
000000000018a2f8	mov	x20, x1
000000000018a2fc	add	x19, x0, #0x20
000000000018a300	add	x8, sp, #0x30
000000000018a304	mov	x0, x19
000000000018a308	bl	__ZNK26DocumentPropertyCollection13GetPropertiesEv
000000000018a30c	ldp	x0, x1, [sp, #0x30]
000000000018a310	subs	x8, x1, x0
000000000018a314	asr	x8, x8, #3
000000000018a318	mov	x21, #0x6db7
000000000018a31c	movk	x21, #0xb6db, lsl #16
000000000018a320	movk	x21, #0xdb6d, lsl #32
000000000018a324	movk	x21, #0x6db6, lsl #48
000000000018a328	mul	x8, x8, x21
000000000018a32c	clz	x8, x8
000000000018a330	mov	w9, #0x7e
000000000018a334	sub	x8, x9, x8, lsl #1
000000000018a338	str	w20, [sp, #0x28]
000000000018a33c	adrp	x9, 1279 ; 0x689000
000000000018a340	add	x9, x9, #0x708
000000000018a344	add	x9, x9, #0x10
000000000018a348	str	x9, [sp, #0x20]
000000000018a34c	cmp	x1, x0
000000000018a350	csel	x3, xzr, x8, eq
000000000018a354	add	x2, sp, #0x20
000000000018a358	mov	w4, #0x1
000000000018a35c	bl	__ZNSt3__111__introsortINS_17_ClassicAlgPolicyER49CompareByTypeForDocumentPropertiesDialogPresenterP16DocumentPropertyLb0EEEvT1_S6_T0_NS_15iterator_traitsIS6_E15difference_typeEb
000000000018a360	stp	xzr, xzr, [sp, #0x8]
000000000018a364	str	xzr, [sp, #0x18]
000000000018a368	ldp	x1, x2, [sp, #0x30]
000000000018a36c	sub	x8, x2, x1
000000000018a370	asr	x8, x8, #3
000000000018a374	mul	x3, x8, x21
000000000018a378	add	x0, sp, #0x8
000000000018a37c	bl	__ZNSt3__16vectorI16DocumentPropertyNS_9allocatorIS1_EEE16__init_with_sizeB8ue170006IPS1_S6_EEvT_T0_m
000000000018a380	add	x20, sp, #0x8
000000000018a384	add	x1, sp, #0x8
000000000018a388	mov	x0, x19
000000000018a38c	bl	__ZN26DocumentPropertyCollection13SetPropertiesENSt3__16vectorI16DocumentPropertyNS0_9allocatorIS2_EEEE
000000000018a390	stur	x20, [x29, #-0x28]
000000000018a394	sub	x0, x29, #0x28
000000000018a398	bl	__ZNSt3__16vectorI16DocumentPropertyNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
000000000018a39c	add	x8, sp, #0x30
000000000018a3a0	stur	x8, [x29, #-0x28]
000000000018a3a4	sub	x0, x29, #0x28
000000000018a3a8	bl	__ZNSt3__16vectorI16DocumentPropertyNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
000000000018a3ac	ldp	x29, x30, [sp, #0x70]
000000000018a3b0	ldp	x20, x19, [sp, #0x60]
000000000018a3b4	ldp	x22, x21, [sp, #0x50]
000000000018a3b8	add	sp, sp, #0x80
000000000018a3bc	ret
000000000018a3c0	mov	x19, x0
000000000018a3c4	stur	x20, [x29, #-0x28]
000000000018a3c8	sub	x0, x29, #0x28
000000000018a3cc	bl	__ZNSt3__16vectorI16DocumentPropertyNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
000000000018a3d0	b	0x18a3dc
000000000018a3d4	b	0x18a3d8
000000000018a3d8	mov	x19, x0
000000000018a3dc	add	x8, sp, #0x30
000000000018a3e0	stur	x8, [x29, #-0x28]
000000000018a3e4	sub	x0, x29, #0x28
000000000018a3e8	bl	__ZNSt3__16vectorI16DocumentPropertyNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
000000000018a3ec	mov	x0, x19
000000000018a3f0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `DocumentPropertiesDialogPresenter::SortDocumentPropertiesByRule(DocumentPropertiesDialogPresenter::SortOrder)`

- **符号原名**：`__ZN33DocumentPropertiesDialogPresenter28SortDocumentPropertiesByRuleENS_9SortOrderE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：68 行

```asm
000000000018a3f8	sub	sp, sp, #0x80
000000000018a3fc	stp	x22, x21, [sp, #0x50]
000000000018a400	stp	x20, x19, [sp, #0x60]
000000000018a404	stp	x29, x30, [sp, #0x70]
000000000018a408	add	x29, sp, #0x70
000000000018a40c	mov	x20, x1
000000000018a410	add	x19, x0, #0x20
000000000018a414	add	x8, sp, #0x30
000000000018a418	mov	x0, x19
000000000018a41c	bl	__ZNK26DocumentPropertyCollection13GetPropertiesEv
000000000018a420	ldp	x0, x1, [sp, #0x30]
000000000018a424	subs	x8, x1, x0
000000000018a428	asr	x8, x8, #3
000000000018a42c	mov	x21, #0x6db7
000000000018a430	movk	x21, #0xb6db, lsl #16
000000000018a434	movk	x21, #0xdb6d, lsl #32
000000000018a438	movk	x21, #0x6db6, lsl #48
000000000018a43c	mul	x8, x8, x21
000000000018a440	clz	x8, x8
000000000018a444	mov	w9, #0x7e
000000000018a448	sub	x8, x9, x8, lsl #1
000000000018a44c	str	w20, [sp, #0x28]
000000000018a450	adrp	x9, 1279 ; 0x689000
000000000018a454	add	x9, x9, #0x740
000000000018a458	add	x9, x9, #0x10
000000000018a45c	str	x9, [sp, #0x20]
000000000018a460	cmp	x1, x0
000000000018a464	csel	x3, xzr, x8, eq
000000000018a468	add	x2, sp, #0x20
000000000018a46c	mov	w4, #0x1
000000000018a470	bl	__ZNSt3__111__introsortINS_17_ClassicAlgPolicyER49CompareByRuleForDocumentPropertiesDialogPresenterP16DocumentPropertyLb0EEEvT1_S6_T0_NS_15iterator_traitsIS6_E15difference_typeEb
000000000018a474	stp	xzr, xzr, [sp, #0x8]
000000000018a478	str	xzr, [sp, #0x18]
000000000018a47c	ldp	x1, x2, [sp, #0x30]
000000000018a480	sub	x8, x2, x1
000000000018a484	asr	x8, x8, #3
000000000018a488	mul	x3, x8, x21
000000000018a48c	add	x0, sp, #0x8
000000000018a490	bl	__ZNSt3__16vectorI16DocumentPropertyNS_9allocatorIS1_EEE16__init_with_sizeB8ue170006IPS1_S6_EEvT_T0_m
000000000018a494	add	x20, sp, #0x8
000000000018a498	add	x1, sp, #0x8
000000000018a49c	mov	x0, x19
000000000018a4a0	bl	__ZN26DocumentPropertyCollection13SetPropertiesENSt3__16vectorI16DocumentPropertyNS0_9allocatorIS2_EEEE
000000000018a4a4	stur	x20, [x29, #-0x28]
000000000018a4a8	sub	x0, x29, #0x28
000000000018a4ac	bl	__ZNSt3__16vectorI16DocumentPropertyNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
000000000018a4b0	add	x8, sp, #0x30
000000000018a4b4	stur	x8, [x29, #-0x28]
000000000018a4b8	sub	x0, x29, #0x28
000000000018a4bc	bl	__ZNSt3__16vectorI16DocumentPropertyNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
000000000018a4c0	ldp	x29, x30, [sp, #0x70]
000000000018a4c4	ldp	x20, x19, [sp, #0x60]
000000000018a4c8	ldp	x22, x21, [sp, #0x50]
000000000018a4cc	add	sp, sp, #0x80
000000000018a4d0	ret
000000000018a4d4	mov	x19, x0
000000000018a4d8	stur	x20, [x29, #-0x28]
000000000018a4dc	sub	x0, x29, #0x28
000000000018a4e0	bl	__ZNSt3__16vectorI16DocumentPropertyNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
000000000018a4e4	b	0x18a4f0
000000000018a4e8	b	0x18a4ec
000000000018a4ec	mov	x19, x0
000000000018a4f0	add	x8, sp, #0x30
000000000018a4f4	stur	x8, [x29, #-0x28]
000000000018a4f8	sub	x0, x29, #0x28
000000000018a4fc	bl	__ZNSt3__16vectorI16DocumentPropertyNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
000000000018a500	mov	x0, x19
000000000018a504	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `DocumentPropertiesDialogPresenter::GetMaxSupportedPropertyMessage() const`

- **符号原名**：`__ZNK33DocumentPropertiesDialogPresenter30GetMaxSupportedPropertyMessageEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：58 行

```asm
000000000018af70	sub	sp, sp, #0x150
000000000018af74	stp	x22, x21, [sp, #0x120]
000000000018af78	stp	x20, x19, [sp, #0x130]
000000000018af7c	stp	x29, x30, [sp, #0x140]
000000000018af80	add	x29, sp, #0x140
000000000018af84	mov	x19, x8
000000000018af88	add	x20, sp, #0x8
000000000018af8c	add	x0, sp, #0x8
000000000018af90	bl	__ZNSt3__118basic_stringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006Ev
000000000018af94	add	x0, x20, #0x10
000000000018af98	adrp	x1, 1169 ; 0x61b000
000000000018af9c	add	x1, x1, #0xfd6 ; literal pool for: "A maximum of "
000000000018afa0	mov	w2, #0xd
000000000018afa4	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000018afa8	mov	w1, #0x64
000000000018afac	bl	0x5756c8 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEi
000000000018afb0	adrp	x1, 1169 ; 0x61b000
000000000018afb4	add	x1, x1, #0xfe4 ; literal pool for: " properties are supported in a document."
000000000018afb8	mov	w2, #0x28
000000000018afbc	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000018afc0	add	x21, sp, #0x8
000000000018afc4	add	x20, x21, #0x18
000000000018afc8	mov	x8, x19
000000000018afcc	mov	x0, x20
000000000018afd0	bl	0x575314 ; symbol stub for: __ZNKSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEE3strEv
000000000018afd4	adrp	x19, 1264 ; 0x67a000
000000000018afd8	ldr	x19, [x19, #0x9e0] ; literal pool symbol address: __ZTTNSt3__118basic_stringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEE
000000000018afdc	ldr	x8, [x19]
000000000018afe0	str	x8, [sp, #0x8]
000000000018afe4	ldur	x8, [x8, #-0x18]
000000000018afe8	ldp	x9, x10, [x19, #0x40]
000000000018afec	str	x9, [x21, x8]
000000000018aff0	adrp	x8, 1264 ; 0x67a000
000000000018aff4	ldr	x8, [x8, #0xab8] ; literal pool symbol address: __ZTVNSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEEE
000000000018aff8	add	x8, x8, #0x10
000000000018affc	stp	x10, x8, [sp, #0x18]
000000000018b000	ldrsb	w8, [sp, #0x77]
000000000018b004	tbz	w8, #0x1f, 0x18b010
000000000018b008	ldr	x0, [sp, #0x60]
000000000018b00c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000018b010	mov	x0, x20
000000000018b014	bl	0x57574c ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEED2Ev
000000000018b018	add	x1, x19, #0x8
000000000018b01c	add	x19, sp, #0x8
000000000018b020	add	x0, sp, #0x8
000000000018b024	bl	0x575710 ; symbol stub for: __ZNSt3__114basic_iostreamIcNS_11char_traitsIcEEED2Ev
000000000018b028	add	x0, x19, #0x80
000000000018b02c	bl	0x5758e4 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
000000000018b030	ldp	x29, x30, [sp, #0x140]
000000000018b034	ldp	x20, x19, [sp, #0x130]
000000000018b038	ldp	x22, x21, [sp, #0x120]
000000000018b03c	add	sp, sp, #0x150
000000000018b040	ret
000000000018b044	mov	x19, x0
000000000018b048	add	x0, sp, #0x8
000000000018b04c	bl	__ZNSt3__118basic_stringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEED1Ev
000000000018b050	mov	x0, x19
000000000018b054	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `DocumentPropertiesDialogPresenter::SetDocumentPropertyName(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, unsigned long)`

- **符号原名**：`__ZN33DocumentPropertiesDialogPresenter23SetDocumentPropertyNameERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEm`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：56 行

```asm
000000000018a6d4	sub	sp, sp, #0x70
000000000018a6d8	stp	x22, x21, [sp, #0x40]
000000000018a6dc	stp	x20, x19, [sp, #0x50]
000000000018a6e0	stp	x29, x30, [sp, #0x60]
000000000018a6e4	add	x29, sp, #0x60
000000000018a6e8	mov	x20, x2
000000000018a6ec	mov	x21, x1
000000000018a6f0	add	x19, x0, #0x20
000000000018a6f4	add	x8, sp, #0x20
000000000018a6f8	mov	x0, x19
000000000018a6fc	bl	__ZNK26DocumentPropertyCollection13GetPropertiesEv
000000000018a700	ldr	x8, [sp, #0x20]
000000000018a704	mov	w9, #0x38
000000000018a708	madd	x0, x20, x9, x8
000000000018a70c	mov	x1, x21
000000000018a710	bl	__ZN16DocumentProperty7SetNameERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000018a714	stp	xzr, xzr, [sp, #0x8]
000000000018a718	str	xzr, [sp, #0x18]
000000000018a71c	ldp	x1, x2, [sp, #0x20]
000000000018a720	sub	x8, x2, x1
000000000018a724	asr	x8, x8, #3
000000000018a728	mov	x9, #0x6db7
000000000018a72c	movk	x9, #0xb6db, lsl #16
000000000018a730	movk	x9, #0xdb6d, lsl #32
000000000018a734	movk	x9, #0x6db6, lsl #48
000000000018a738	mul	x3, x8, x9
000000000018a73c	add	x0, sp, #0x8
000000000018a740	bl	__ZNSt3__16vectorI16DocumentPropertyNS_9allocatorIS1_EEE16__init_with_sizeB8ue170006IPS1_S6_EEvT_T0_m
000000000018a744	add	x20, sp, #0x8
000000000018a748	add	x1, sp, #0x8
000000000018a74c	mov	x0, x19
000000000018a750	bl	__ZN26DocumentPropertyCollection13SetPropertiesENSt3__16vectorI16DocumentPropertyNS0_9allocatorIS2_EEEE
000000000018a754	stur	x20, [x29, #-0x28]
000000000018a758	sub	x0, x29, #0x28
000000000018a75c	bl	__ZNSt3__16vectorI16DocumentPropertyNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
000000000018a760	add	x8, sp, #0x20
000000000018a764	stur	x8, [x29, #-0x28]
000000000018a768	sub	x0, x29, #0x28
000000000018a76c	bl	__ZNSt3__16vectorI16DocumentPropertyNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
000000000018a770	ldp	x29, x30, [sp, #0x60]
000000000018a774	ldp	x20, x19, [sp, #0x50]
000000000018a778	ldp	x22, x21, [sp, #0x40]
000000000018a77c	add	sp, sp, #0x70
000000000018a780	ret
000000000018a784	mov	x19, x0
000000000018a788	stur	x20, [x29, #-0x28]
000000000018a78c	sub	x0, x29, #0x28
000000000018a790	bl	__ZNSt3__16vectorI16DocumentPropertyNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
000000000018a794	b	0x18a79c
000000000018a798	mov	x19, x0
000000000018a79c	add	x8, sp, #0x20
000000000018a7a0	stur	x8, [x29, #-0x28]
000000000018a7a4	sub	x0, x29, #0x28
000000000018a7a8	bl	__ZNSt3__16vectorI16DocumentPropertyNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
000000000018a7ac	mov	x0, x19
000000000018a7b0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `DocumentPropertiesDialogPresenter::SetDocumentPropertyValue(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, unsigned long)`

- **符号原名**：`__ZN33DocumentPropertiesDialogPresenter24SetDocumentPropertyValueERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEm`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：56 行

```asm
000000000018a7b4	sub	sp, sp, #0x70
000000000018a7b8	stp	x22, x21, [sp, #0x40]
000000000018a7bc	stp	x20, x19, [sp, #0x50]
000000000018a7c0	stp	x29, x30, [sp, #0x60]
000000000018a7c4	add	x29, sp, #0x60
000000000018a7c8	mov	x20, x2
000000000018a7cc	mov	x21, x1
000000000018a7d0	add	x19, x0, #0x20
000000000018a7d4	add	x8, sp, #0x20
000000000018a7d8	mov	x0, x19
000000000018a7dc	bl	__ZNK26DocumentPropertyCollection13GetPropertiesEv
000000000018a7e0	ldr	x8, [sp, #0x20]
000000000018a7e4	mov	w9, #0x38
000000000018a7e8	madd	x0, x20, x9, x8
000000000018a7ec	mov	x1, x21
000000000018a7f0	bl	__ZN16DocumentProperty8SetValueERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000018a7f4	stp	xzr, xzr, [sp, #0x8]
000000000018a7f8	str	xzr, [sp, #0x18]
000000000018a7fc	ldp	x1, x2, [sp, #0x20]
000000000018a800	sub	x8, x2, x1
000000000018a804	asr	x8, x8, #3
000000000018a808	mov	x9, #0x6db7
000000000018a80c	movk	x9, #0xb6db, lsl #16
000000000018a810	movk	x9, #0xdb6d, lsl #32
000000000018a814	movk	x9, #0x6db6, lsl #48
000000000018a818	mul	x3, x8, x9
000000000018a81c	add	x0, sp, #0x8
000000000018a820	bl	__ZNSt3__16vectorI16DocumentPropertyNS_9allocatorIS1_EEE16__init_with_sizeB8ue170006IPS1_S6_EEvT_T0_m
000000000018a824	add	x20, sp, #0x8
000000000018a828	add	x1, sp, #0x8
000000000018a82c	mov	x0, x19
000000000018a830	bl	__ZN26DocumentPropertyCollection13SetPropertiesENSt3__16vectorI16DocumentPropertyNS0_9allocatorIS2_EEEE
000000000018a834	stur	x20, [x29, #-0x28]
000000000018a838	sub	x0, x29, #0x28
000000000018a83c	bl	__ZNSt3__16vectorI16DocumentPropertyNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
000000000018a840	add	x8, sp, #0x20
000000000018a844	stur	x8, [x29, #-0x28]
000000000018a848	sub	x0, x29, #0x28
000000000018a84c	bl	__ZNSt3__16vectorI16DocumentPropertyNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
000000000018a850	ldp	x29, x30, [sp, #0x60]
000000000018a854	ldp	x20, x19, [sp, #0x50]
000000000018a858	ldp	x22, x21, [sp, #0x40]
000000000018a85c	add	sp, sp, #0x70
000000000018a860	ret
000000000018a864	mov	x19, x0
000000000018a868	stur	x20, [x29, #-0x28]
000000000018a86c	sub	x0, x29, #0x28
000000000018a870	bl	__ZNSt3__16vectorI16DocumentPropertyNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
000000000018a874	b	0x18a87c
000000000018a878	mov	x19, x0
000000000018a87c	add	x8, sp, #0x20
000000000018a880	stur	x8, [x29, #-0x28]
000000000018a884	sub	x0, x29, #0x28
000000000018a888	bl	__ZNSt3__16vectorI16DocumentPropertyNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
000000000018a88c	mov	x0, x19
000000000018a890	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `DocumentPropertiesDialogPresenter::SetDocumentPropertyTypeFromMenuIndex(unsigned long, unsigned long)`

- **符号原名**：`__ZN33DocumentPropertiesDialogPresenter36SetDocumentPropertyTypeFromMenuIndexEmm`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：56 行

```asm
000000000018a894	sub	sp, sp, #0x70
000000000018a898	stp	x22, x21, [sp, #0x40]
000000000018a89c	stp	x20, x19, [sp, #0x50]
000000000018a8a0	stp	x29, x30, [sp, #0x60]
000000000018a8a4	add	x29, sp, #0x60
000000000018a8a8	mov	x20, x2
000000000018a8ac	mov	x21, x1
000000000018a8b0	add	x19, x0, #0x20
000000000018a8b4	add	x8, sp, #0x20
000000000018a8b8	mov	x0, x19
000000000018a8bc	bl	__ZNK26DocumentPropertyCollection13GetPropertiesEv
000000000018a8c0	ldr	x8, [sp, #0x20]
000000000018a8c4	mov	w9, #0x38
000000000018a8c8	madd	x0, x20, x9, x8
000000000018a8cc	mov	x1, x21
000000000018a8d0	bl	__ZN16DocumentProperty7SetTypeENS_20DocumentPropertyTypeE
000000000018a8d4	stp	xzr, xzr, [sp, #0x8]
000000000018a8d8	str	xzr, [sp, #0x18]
000000000018a8dc	ldp	x1, x2, [sp, #0x20]
000000000018a8e0	sub	x8, x2, x1
000000000018a8e4	asr	x8, x8, #3
000000000018a8e8	mov	x9, #0x6db7
000000000018a8ec	movk	x9, #0xb6db, lsl #16
000000000018a8f0	movk	x9, #0xdb6d, lsl #32
000000000018a8f4	movk	x9, #0x6db6, lsl #48
000000000018a8f8	mul	x3, x8, x9
000000000018a8fc	add	x0, sp, #0x8
000000000018a900	bl	__ZNSt3__16vectorI16DocumentPropertyNS_9allocatorIS1_EEE16__init_with_sizeB8ue170006IPS1_S6_EEvT_T0_m
000000000018a904	add	x20, sp, #0x8
000000000018a908	add	x1, sp, #0x8
000000000018a90c	mov	x0, x19
000000000018a910	bl	__ZN26DocumentPropertyCollection13SetPropertiesENSt3__16vectorI16DocumentPropertyNS0_9allocatorIS2_EEEE
000000000018a914	stur	x20, [x29, #-0x28]
000000000018a918	sub	x0, x29, #0x28
000000000018a91c	bl	__ZNSt3__16vectorI16DocumentPropertyNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
000000000018a920	add	x8, sp, #0x20
000000000018a924	stur	x8, [x29, #-0x28]
000000000018a928	sub	x0, x29, #0x28
000000000018a92c	bl	__ZNSt3__16vectorI16DocumentPropertyNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
000000000018a930	ldp	x29, x30, [sp, #0x60]
000000000018a934	ldp	x20, x19, [sp, #0x50]
000000000018a938	ldp	x22, x21, [sp, #0x40]
000000000018a93c	add	sp, sp, #0x70
000000000018a940	ret
000000000018a944	mov	x19, x0
000000000018a948	stur	x20, [x29, #-0x28]
000000000018a94c	sub	x0, x29, #0x28
000000000018a950	bl	__ZNSt3__16vectorI16DocumentPropertyNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
000000000018a954	b	0x18a95c
000000000018a958	mov	x19, x0
000000000018a95c	add	x8, sp, #0x20
000000000018a960	stur	x8, [x29, #-0x28]
000000000018a964	sub	x0, x29, #0x28
000000000018a968	bl	__ZNSt3__16vectorI16DocumentPropertyNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
000000000018a96c	mov	x0, x19
000000000018a970	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `DocumentPropertiesDialogPresenter::SetDocumentPropertyRuleFromMenuIndex(unsigned long, unsigned long)`

- **符号原名**：`__ZN33DocumentPropertiesDialogPresenter36SetDocumentPropertyRuleFromMenuIndexEmm`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：56 行

```asm
000000000018a974	sub	sp, sp, #0x70
000000000018a978	stp	x22, x21, [sp, #0x40]
000000000018a97c	stp	x20, x19, [sp, #0x50]
000000000018a980	stp	x29, x30, [sp, #0x60]
000000000018a984	add	x29, sp, #0x60
000000000018a988	mov	x20, x2
000000000018a98c	mov	x21, x1
000000000018a990	add	x19, x0, #0x20
000000000018a994	add	x8, sp, #0x20
000000000018a998	mov	x0, x19
000000000018a99c	bl	__ZNK26DocumentPropertyCollection13GetPropertiesEv
000000000018a9a0	ldr	x8, [sp, #0x20]
000000000018a9a4	mov	w9, #0x38
000000000018a9a8	madd	x0, x20, x9, x8
000000000018a9ac	mov	x1, x21
000000000018a9b0	bl	__ZN16DocumentProperty7SetRuleENS_20DocumentPropertyRuleE
000000000018a9b4	stp	xzr, xzr, [sp, #0x8]
000000000018a9b8	str	xzr, [sp, #0x18]
000000000018a9bc	ldp	x1, x2, [sp, #0x20]
000000000018a9c0	sub	x8, x2, x1
000000000018a9c4	asr	x8, x8, #3
000000000018a9c8	mov	x9, #0x6db7
000000000018a9cc	movk	x9, #0xb6db, lsl #16
000000000018a9d0	movk	x9, #0xdb6d, lsl #32
000000000018a9d4	movk	x9, #0x6db6, lsl #48
000000000018a9d8	mul	x3, x8, x9
000000000018a9dc	add	x0, sp, #0x8
000000000018a9e0	bl	__ZNSt3__16vectorI16DocumentPropertyNS_9allocatorIS1_EEE16__init_with_sizeB8ue170006IPS1_S6_EEvT_T0_m
000000000018a9e4	add	x20, sp, #0x8
000000000018a9e8	add	x1, sp, #0x8
000000000018a9ec	mov	x0, x19
000000000018a9f0	bl	__ZN26DocumentPropertyCollection13SetPropertiesENSt3__16vectorI16DocumentPropertyNS0_9allocatorIS2_EEEE
000000000018a9f4	stur	x20, [x29, #-0x28]
000000000018a9f8	sub	x0, x29, #0x28
000000000018a9fc	bl	__ZNSt3__16vectorI16DocumentPropertyNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
000000000018aa00	add	x8, sp, #0x20
000000000018aa04	stur	x8, [x29, #-0x28]
000000000018aa08	sub	x0, x29, #0x28
000000000018aa0c	bl	__ZNSt3__16vectorI16DocumentPropertyNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
000000000018aa10	ldp	x29, x30, [sp, #0x60]
000000000018aa14	ldp	x20, x19, [sp, #0x50]
000000000018aa18	ldp	x22, x21, [sp, #0x40]
000000000018aa1c	add	sp, sp, #0x70
000000000018aa20	ret
000000000018aa24	mov	x19, x0
000000000018aa28	stur	x20, [x29, #-0x28]
000000000018aa2c	sub	x0, x29, #0x28
000000000018aa30	bl	__ZNSt3__16vectorI16DocumentPropertyNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
000000000018aa34	b	0x18aa3c
000000000018aa38	mov	x19, x0
000000000018aa3c	add	x8, sp, #0x20
000000000018aa40	stur	x8, [x29, #-0x28]
000000000018aa44	sub	x0, x29, #0x28
000000000018aa48	bl	__ZNSt3__16vectorI16DocumentPropertyNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
000000000018aa4c	mov	x0, x19
000000000018aa50	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `DocumentPropertiesDialogPresenter::CheckForExisitingProperty(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, unsigned long) const`

- **符号原名**：`__ZNK33DocumentPropertiesDialogPresenter25CheckForExisitingPropertyERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEm`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：55 行

```asm
0000000000189ee0	sub	sp, sp, #0x70
0000000000189ee4	stp	x22, x21, [sp, #0x40]
0000000000189ee8	stp	x20, x19, [sp, #0x50]
0000000000189eec	stp	x29, x30, [sp, #0x60]
0000000000189ef0	add	x29, sp, #0x60
0000000000189ef4	mov	x20, x1
0000000000189ef8	add	x0, x0, #0x20
0000000000189efc	add	x8, sp, #0x20
0000000000189f00	bl	__ZNK26DocumentPropertyCollection13GetPropertiesEv
0000000000189f04	ldp	x19, x21, [sp, #0x20]
0000000000189f08	ldrsb	w8, [x20, #0x17]
0000000000189f0c	tbnz	w8, #0x1f, 0x189f24
0000000000189f10	ldr	q0, [x20]
0000000000189f14	str	q0, [sp]
0000000000189f18	ldr	x8, [x20, #0x10]
0000000000189f1c	str	x8, [sp, #0x10]
0000000000189f20	b	0x189f30
0000000000189f24	ldp	x1, x2, [x20]
0000000000189f28	mov	x0, sp
0000000000189f2c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
0000000000189f30	cmp	x19, x21
0000000000189f34	b.eq	0x189f5c
0000000000189f38	mov	x20, #0x0
0000000000189f3c	mov	x0, sp
0000000000189f40	mov	x1, x19
0000000000189f44	bl	__ZN16DocumentProperty13CompareByNameclERKS_
0000000000189f48	add	x20, x20, w0, uxtw
0000000000189f4c	add	x19, x19, #0x38
0000000000189f50	cmp	x19, x21
0000000000189f54	b.ne	0x189f3c
0000000000189f58	b	0x189f60
0000000000189f5c	mov	x20, #0x0
0000000000189f60	ldrsb	w8, [sp, #0x17]
0000000000189f64	tbz	w8, #0x1f, 0x189f70
0000000000189f68	ldr	x0, [sp]
0000000000189f6c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000189f70	cmp	x20, #0x1
0000000000189f74	cset	w19, hi
0000000000189f78	add	x8, sp, #0x20
0000000000189f7c	stur	x8, [x29, #-0x28]
0000000000189f80	sub	x0, x29, #0x28
0000000000189f84	bl	__ZNSt3__16vectorI16DocumentPropertyNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
0000000000189f88	mov	x0, x19
0000000000189f8c	ldp	x29, x30, [sp, #0x60]
0000000000189f90	ldp	x20, x19, [sp, #0x50]
0000000000189f94	ldp	x22, x21, [sp, #0x40]
0000000000189f98	add	sp, sp, #0x70
0000000000189f9c	ret
0000000000189fa0	mov	x19, x0
0000000000189fa4	add	x8, sp, #0x20
0000000000189fa8	stur	x8, [x29, #-0x28]
0000000000189fac	sub	x0, x29, #0x28
0000000000189fb0	bl	__ZNSt3__16vectorI16DocumentPropertyNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
0000000000189fb4	mov	x0, x19
0000000000189fb8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `DocumentPropertiesDialogPresenter::DocumentPropertiesDialogPresenter(DocumentMac&)`

- **符号原名**：`__ZN33DocumentPropertiesDialogPresenterC2ER11DocumentMac`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：46 行

```asm
00000000001897c0	sub	sp, sp, #0x40
00000000001897c4	stp	x22, x21, [sp, #0x10]
00000000001897c8	stp	x20, x19, [sp, #0x20]
00000000001897cc	stp	x29, x30, [sp, #0x30]
00000000001897d0	add	x29, sp, #0x30
00000000001897d4	mov	x21, x1
00000000001897d8	mov	x19, x0
00000000001897dc	bl	__ZN15DialogPresenterC2Ev
00000000001897e0	adrp	x8, 1280 ; 0x689000
00000000001897e4	add	x8, x8, #0x640
00000000001897e8	str	x8, [x0]
00000000001897ec	mov	x20, x0
00000000001897f0	str	xzr, [x20, #0x20]!
00000000001897f4	stp	xzr, xzr, [x0, #0x28]
00000000001897f8	ldr	x1, [x21, #0x2c8]
00000000001897fc	ldr	x2, [x21, #0x2d0]
0000000000189800	sub	x8, x2, x1
0000000000189804	asr	x8, x8, #3
0000000000189808	mov	x9, #0x6db7
000000000018980c	movk	x9, #0xb6db, lsl #16
0000000000189810	movk	x9, #0xdb6d, lsl #32
0000000000189814	movk	x9, #0x6db6, lsl #48
0000000000189818	mul	x3, x8, x9
000000000018981c	mov	x0, x20
0000000000189820	bl	__ZNSt3__16vectorI16DocumentPropertyNS_9allocatorIS1_EEE16__init_with_sizeB8ue170006IPS1_S6_EEvT_T0_m
0000000000189824	ldr	x8, [x19]
0000000000189828	ldr	x8, [x8, #0x10]
000000000018982c	mov	x0, x19
0000000000189830	mov	x1, x21
0000000000189834	blr	x8
0000000000189838	mov	x0, x19
000000000018983c	ldp	x29, x30, [sp, #0x30]
0000000000189840	ldp	x20, x19, [sp, #0x20]
0000000000189844	ldp	x22, x21, [sp, #0x10]
0000000000189848	add	sp, sp, #0x40
000000000018984c	ret
0000000000189850	mov	x21, x0
0000000000189854	str	x20, [sp, #0x8]
0000000000189858	add	x0, sp, #0x8
000000000018985c	bl	__ZNSt3__16vectorI16DocumentPropertyNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
0000000000189860	b	0x189868
0000000000189864	mov	x21, x0
0000000000189868	mov	x0, x19
000000000018986c	bl	__ZN9PresenterD2Ev
0000000000189870	mov	x0, x21
0000000000189874	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `DocumentPropertiesDialogPresenter::AddDocumentProperty(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN33DocumentPropertiesDialogPresenter19AddDocumentPropertyERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：46 行

```asm
0000000000189fbc	sub	sp, sp, #0x70
0000000000189fc0	stp	x20, x19, [sp, #0x50]
0000000000189fc4	stp	x29, x30, [sp, #0x60]
0000000000189fc8	add	x29, sp, #0x60
0000000000189fcc	mov	x20, x1
0000000000189fd0	mov	x19, x0
0000000000189fd4	adrp	x1, 1163 ; 0x614000
0000000000189fd8	add	x1, x1, #0xcff ; literal pool for: ""
0000000000189fdc	mov	x0, sp
0000000000189fe0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000189fe4	add	x0, sp, #0x18
0000000000189fe8	mov	x2, sp
0000000000189fec	mov	x1, x20
0000000000189ff0	mov	w3, #0x0
0000000000189ff4	mov	w4, #0x0
0000000000189ff8	bl	__ZN16DocumentPropertyC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_NS_20DocumentPropertyTypeENS_20DocumentPropertyRuleE
0000000000189ffc	ldrsb	w8, [sp, #0x17]
000000000018a000	tbz	w8, #0x1f, 0x18a00c
000000000018a004	ldr	x0, [sp]
000000000018a008	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000018a00c	add	x0, x19, #0x20
000000000018a010	add	x1, sp, #0x18
000000000018a014	bl	__ZN26DocumentPropertyCollection11AddPropertyERK16DocumentProperty
000000000018a018	ldrsb	w8, [sp, #0x47]
000000000018a01c	tbz	w8, #0x1f, 0x18a028
000000000018a020	ldr	x0, [sp, #0x30]
000000000018a024	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000018a028	ldrsb	w8, [sp, #0x2f]
000000000018a02c	tbz	w8, #0x1f, 0x18a038
000000000018a030	ldr	x0, [sp, #0x18]
000000000018a034	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000018a038	ldp	x29, x30, [sp, #0x60]
000000000018a03c	ldp	x20, x19, [sp, #0x50]
000000000018a040	add	sp, sp, #0x70
000000000018a044	ret
000000000018a048	mov	x19, x0
000000000018a04c	add	x0, sp, #0x18
000000000018a050	bl	__ZN16DocumentPropertyD1Ev
000000000018a054	b	0x18a06c
000000000018a058	mov	x19, x0
000000000018a05c	ldrsb	w8, [sp, #0x17]
000000000018a060	tbz	w8, #0x1f, 0x18a06c
000000000018a064	ldr	x0, [sp]
000000000018a068	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000018a06c	mov	x0, x19
000000000018a070	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `DocumentPropertiesDialogPresenter::ValidateDocumentProperties() const`

- **符号原名**：`__ZNK33DocumentPropertiesDialogPresenter26ValidateDocumentPropertiesEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：45 行

```asm
000000000018988c	sub	sp, sp, #0xb0
0000000000189890	stp	x22, x21, [sp, #0x80]
0000000000189894	stp	x20, x19, [sp, #0x90]
0000000000189898	stp	x29, x30, [sp, #0xa0]
000000000018989c	add	x29, sp, #0xa0
00000000001898a0	add	x1, x0, #0x20
00000000001898a4	mov	x20, sp
00000000001898a8	mov	x0, sp
00000000001898ac	bl	__ZN35DocumentPropertyCollectionValidatorC1ERK26DocumentPropertyCollection
00000000001898b0	add	x21, x20, #0x18
00000000001898b4	ldp	x8, x9, [sp, #0x18]
00000000001898b8	cmp	x8, x9
00000000001898bc	b.ne	0x1898cc
00000000001898c0	ldp	x8, x9, [sp]
00000000001898c4	cmp	x8, x9
00000000001898c8	b.eq	0x189930
00000000001898cc	mov	w19, #0x1
00000000001898d0	add	x8, x20, #0x60
00000000001898d4	stur	x8, [x29, #-0x28]
00000000001898d8	sub	x0, x29, #0x28
00000000001898dc	bl	__ZNSt3__16vectorI16DocumentPropertyNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000001898e0	add	x8, x20, #0x48
00000000001898e4	stur	x8, [x29, #-0x28]
00000000001898e8	sub	x0, x29, #0x28
00000000001898ec	bl	__ZNSt3__16vectorI16DocumentPropertyNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000001898f0	add	x8, x20, #0x30
00000000001898f4	stur	x8, [x29, #-0x28]
00000000001898f8	sub	x0, x29, #0x28
00000000001898fc	bl	__ZNSt3__16vectorI16DocumentPropertyNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
0000000000189900	stur	x21, [x29, #-0x28]
0000000000189904	sub	x0, x29, #0x28
0000000000189908	bl	__ZNSt3__16vectorI16DocumentPropertyNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
000000000018990c	stur	x20, [x29, #-0x28]
0000000000189910	sub	x0, x29, #0x28
0000000000189914	bl	__ZNSt3__16vectorI16DocumentPropertyNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
0000000000189918	mov	x0, x19
000000000018991c	ldp	x29, x30, [sp, #0xa0]
0000000000189920	ldp	x20, x19, [sp, #0x90]
0000000000189924	ldp	x22, x21, [sp, #0x80]
0000000000189928	add	sp, sp, #0xb0
000000000018992c	ret
0000000000189930	ldp	x8, x9, [sp, #0x60]
0000000000189934	cmp	x8, x9
0000000000189938	cset	w19, ne
000000000018993c	b	0x1898d0
```

### `DocumentPropertiesDialogPresenter::IndexOfProperty(DocumentProperty const&) const`

- **符号原名**：`__ZNK33DocumentPropertiesDialogPresenter15IndexOfPropertyERK16DocumentProperty`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：41 行

```asm
0000000000189e3c	sub	sp, sp, #0x50
0000000000189e40	stp	x22, x21, [sp, #0x20]
0000000000189e44	stp	x20, x19, [sp, #0x30]
0000000000189e48	stp	x29, x30, [sp, #0x40]
0000000000189e4c	add	x29, sp, #0x40
0000000000189e50	mov	x20, x1
0000000000189e54	add	x0, x0, #0x20
0000000000189e58	mov	x21, sp
0000000000189e5c	mov	x8, sp
0000000000189e60	bl	__ZNK26DocumentPropertyCollection13GetPropertiesEv
0000000000189e64	ldp	x19, x22, [sp]
0000000000189e68	cmp	x19, x22
0000000000189e6c	b.eq	0x189e9c
0000000000189e70	mov	x0, x19
0000000000189e74	mov	x1, x20
0000000000189e78	bl	__ZNK16DocumentPropertyeqERKS_
0000000000189e7c	tbnz	w0, #0x0, 0x189e90
0000000000189e80	add	x19, x19, #0x38
0000000000189e84	cmp	x19, x22
0000000000189e88	b.ne	0x189e70
0000000000189e8c	mov	x19, x22
0000000000189e90	mov	x8, x19
0000000000189e94	ldr	x19, [sp]
0000000000189e98	b	0x189ea0
0000000000189e9c	mov	x8, x19
0000000000189ea0	sub	x8, x8, x19
0000000000189ea4	asr	x8, x8, #3
0000000000189ea8	mov	x9, #0x6db7
0000000000189eac	movk	x9, #0xb6db, lsl #16
0000000000189eb0	movk	x9, #0xdb6d, lsl #32
0000000000189eb4	movk	x9, #0x6db6, lsl #48
0000000000189eb8	mul	x19, x8, x9
0000000000189ebc	str	x21, [sp, #0x18]
0000000000189ec0	add	x0, sp, #0x18
0000000000189ec4	bl	__ZNSt3__16vectorI16DocumentPropertyNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
0000000000189ec8	mov	x0, x19
0000000000189ecc	ldp	x29, x30, [sp, #0x40]
0000000000189ed0	ldp	x20, x19, [sp, #0x30]
0000000000189ed4	ldp	x22, x21, [sp, #0x20]
0000000000189ed8	add	sp, sp, #0x50
0000000000189edc	ret
```

### `DocumentPropertiesDialogPresenter::GetDocumentPropertyValue(unsigned long) const`

- **符号原名**：`__ZNK33DocumentPropertiesDialogPresenter24GetDocumentPropertyValueEm`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：38 行

```asm
000000000018aae8	sub	sp, sp, #0x40
000000000018aaec	stp	x20, x19, [sp, #0x20]
000000000018aaf0	stp	x29, x30, [sp, #0x30]
000000000018aaf4	add	x29, sp, #0x30
000000000018aaf8	mov	x20, x1
000000000018aafc	mov	x19, x8
000000000018ab00	add	x0, x0, #0x20
000000000018ab04	mov	x8, sp
000000000018ab08	bl	__ZNK26DocumentPropertyCollection13GetPropertiesEv
000000000018ab0c	ldr	x8, [sp]
000000000018ab10	mov	w9, #0x38
000000000018ab14	madd	x9, x20, x9, x8
000000000018ab18	add	x8, x9, #0x18
000000000018ab1c	ldrsb	w9, [x9, #0x2f]
000000000018ab20	tbnz	w9, #0x1f, 0x18ab38
000000000018ab24	ldr	q0, [x8]
000000000018ab28	ldr	x8, [x8, #0x10]
000000000018ab2c	str	x8, [x19, #0x10]
000000000018ab30	str	q0, [x19]
000000000018ab34	b	0x18ab44
000000000018ab38	ldp	x1, x2, [x8]
000000000018ab3c	mov	x0, x19
000000000018ab40	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
000000000018ab44	mov	x8, sp
000000000018ab48	str	x8, [sp, #0x18]
000000000018ab4c	add	x0, sp, #0x18
000000000018ab50	bl	__ZNSt3__16vectorI16DocumentPropertyNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
000000000018ab54	ldp	x29, x30, [sp, #0x30]
000000000018ab58	ldp	x20, x19, [sp, #0x20]
000000000018ab5c	add	sp, sp, #0x40
000000000018ab60	ret
000000000018ab64	mov	x19, x0
000000000018ab68	mov	x8, sp
000000000018ab6c	str	x8, [sp, #0x18]
000000000018ab70	add	x0, sp, #0x18
000000000018ab74	bl	__ZNSt3__16vectorI16DocumentPropertyNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
000000000018ab78	mov	x0, x19
000000000018ab7c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `DocumentPropertiesDialogPresenter::GetDocumentPropertyName(unsigned long) const`

- **符号原名**：`__ZNK33DocumentPropertiesDialogPresenter23GetDocumentPropertyNameEm`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：37 行

```asm
000000000018aa54	sub	sp, sp, #0x40
000000000018aa58	stp	x20, x19, [sp, #0x20]
000000000018aa5c	stp	x29, x30, [sp, #0x30]
000000000018aa60	add	x29, sp, #0x30
000000000018aa64	mov	x20, x1
000000000018aa68	mov	x19, x8
000000000018aa6c	add	x0, x0, #0x20
000000000018aa70	mov	x8, sp
000000000018aa74	bl	__ZNK26DocumentPropertyCollection13GetPropertiesEv
000000000018aa78	ldr	x8, [sp]
000000000018aa7c	mov	w9, #0x38
000000000018aa80	madd	x8, x20, x9, x8
000000000018aa84	ldrsb	w9, [x8, #0x17]
000000000018aa88	tbnz	w9, #0x1f, 0x18aaa0
000000000018aa8c	ldr	q0, [x8]
000000000018aa90	ldr	x8, [x8, #0x10]
000000000018aa94	str	x8, [x19, #0x10]
000000000018aa98	str	q0, [x19]
000000000018aa9c	b	0x18aaac
000000000018aaa0	ldp	x1, x2, [x8]
000000000018aaa4	mov	x0, x19
000000000018aaa8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
000000000018aaac	mov	x8, sp
000000000018aab0	str	x8, [sp, #0x18]
000000000018aab4	add	x0, sp, #0x18
000000000018aab8	bl	__ZNSt3__16vectorI16DocumentPropertyNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
000000000018aabc	ldp	x29, x30, [sp, #0x30]
000000000018aac0	ldp	x20, x19, [sp, #0x20]
000000000018aac4	add	sp, sp, #0x40
000000000018aac8	ret
000000000018aacc	mov	x19, x0
000000000018aad0	mov	x8, sp
000000000018aad4	str	x8, [sp, #0x18]
000000000018aad8	add	x0, sp, #0x18
000000000018aadc	bl	__ZNSt3__16vectorI16DocumentPropertyNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
000000000018aae0	mov	x0, x19
000000000018aae4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `DocumentPropertiesDialogPresenter::GetMenuIndexFromDocumentPropertyType(unsigned long) const`

- **符号原名**：`__ZNK33DocumentPropertiesDialogPresenter36GetMenuIndexFromDocumentPropertyTypeEm`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：21 行

```asm
000000000018ab80	sub	sp, sp, #0x40
000000000018ab84	stp	x20, x19, [sp, #0x20]
000000000018ab88	stp	x29, x30, [sp, #0x30]
000000000018ab8c	add	x29, sp, #0x30
000000000018ab90	mov	x19, x1
000000000018ab94	add	x0, x0, #0x20
000000000018ab98	mov	x20, sp
000000000018ab9c	mov	x8, sp
000000000018aba0	bl	__ZNK26DocumentPropertyCollection13GetPropertiesEv
000000000018aba4	ldr	x8, [sp]
000000000018aba8	mov	w9, #0x38
000000000018abac	madd	x8, x19, x9, x8
000000000018abb0	ldr	w19, [x8, #0x30]
000000000018abb4	str	x20, [sp, #0x18]
000000000018abb8	add	x0, sp, #0x18
000000000018abbc	bl	__ZNSt3__16vectorI16DocumentPropertyNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
000000000018abc0	mov	x0, x19
000000000018abc4	ldp	x29, x30, [sp, #0x30]
000000000018abc8	ldp	x20, x19, [sp, #0x20]
000000000018abcc	add	sp, sp, #0x40
000000000018abd0	ret
```

### `DocumentPropertiesDialogPresenter::GetMenuIndexFromDocumentPropertyRule(unsigned long) const`

- **符号原名**：`__ZNK33DocumentPropertiesDialogPresenter36GetMenuIndexFromDocumentPropertyRuleEm`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：21 行

```asm
000000000018abd4	sub	sp, sp, #0x40
000000000018abd8	stp	x20, x19, [sp, #0x20]
000000000018abdc	stp	x29, x30, [sp, #0x30]
000000000018abe0	add	x29, sp, #0x30
000000000018abe4	mov	x19, x1
000000000018abe8	add	x0, x0, #0x20
000000000018abec	mov	x20, sp
000000000018abf0	mov	x8, sp
000000000018abf4	bl	__ZNK26DocumentPropertyCollection13GetPropertiesEv
000000000018abf8	ldr	x8, [sp]
000000000018abfc	mov	w9, #0x38
000000000018ac00	madd	x8, x19, x9, x8
000000000018ac04	ldr	w19, [x8, #0x34]
000000000018ac08	str	x20, [sp, #0x18]
000000000018ac0c	add	x0, sp, #0x18
000000000018ac10	bl	__ZNSt3__16vectorI16DocumentPropertyNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
000000000018ac14	mov	x0, x19
000000000018ac18	ldp	x29, x30, [sp, #0x30]
000000000018ac1c	ldp	x20, x19, [sp, #0x20]
000000000018ac20	add	sp, sp, #0x40
000000000018ac24	ret
```

### `DocumentPropertiesDialogPresenter::~DocumentPropertiesDialogPresenter()`

- **符号原名**：`__ZN33DocumentPropertiesDialogPresenterD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：19 行

```asm
000000000018b1ac	sub	sp, sp, #0x30
000000000018b1b0	stp	x20, x19, [sp, #0x10]
000000000018b1b4	stp	x29, x30, [sp, #0x20]
000000000018b1b8	add	x29, sp, #0x20
000000000018b1bc	mov	x19, x0
000000000018b1c0	adrp	x8, 1278 ; 0x689000
000000000018b1c4	add	x8, x8, #0x640
000000000018b1c8	mov	x9, x0
000000000018b1cc	str	x8, [x9], #0x20
000000000018b1d0	str	x9, [sp, #0x8]
000000000018b1d4	add	x0, sp, #0x8
000000000018b1d8	bl	__ZNSt3__16vectorI16DocumentPropertyNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
000000000018b1dc	mov	x0, x19
000000000018b1e0	bl	__ZN9PresenterD2Ev
000000000018b1e4	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000018b1e8	ldp	x29, x30, [sp, #0x20]
000000000018b1ec	ldp	x20, x19, [sp, #0x10]
000000000018b1f0	add	sp, sp, #0x30
000000000018b1f4	ret
```

### `DocumentPropertiesDialogPresenter::~DocumentPropertiesDialogPresenter()`

- **符号原名**：`__ZN33DocumentPropertiesDialogPresenterD1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：18 行

```asm
000000000018b164	sub	sp, sp, #0x30
000000000018b168	stp	x20, x19, [sp, #0x10]
000000000018b16c	stp	x29, x30, [sp, #0x20]
000000000018b170	add	x29, sp, #0x20
000000000018b174	mov	x19, x0
000000000018b178	adrp	x8, 1278 ; 0x689000
000000000018b17c	add	x8, x8, #0x640
000000000018b180	mov	x9, x0
000000000018b184	str	x8, [x9], #0x20
000000000018b188	str	x9, [sp, #0x8]
000000000018b18c	add	x0, sp, #0x8
000000000018b190	bl	__ZNSt3__16vectorI16DocumentPropertyNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
000000000018b194	mov	x0, x19
000000000018b198	bl	__ZN9PresenterD2Ev
000000000018b19c	ldp	x29, x30, [sp, #0x20]
000000000018b1a0	ldp	x20, x19, [sp, #0x10]
000000000018b1a4	add	sp, sp, #0x30
000000000018b1a8	ret
```

### `DocumentPropertiesDialogPresenter::GetPropertiesCount() const`

- **符号原名**：`__ZNK33DocumentPropertiesDialogPresenter18GetPropertiesCountEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：9 行

```asm
000000000018af4c	ldp	x9, x8, [x0, #0x20]
000000000018af50	sub	x8, x8, x9
000000000018af54	asr	x8, x8, #3
000000000018af58	mov	x9, #0x6db7
000000000018af5c	movk	x9, #0xb6db, lsl #16
000000000018af60	movk	x9, #0xdb6d, lsl #32
000000000018af64	movk	x9, #0x6db6, lsl #48
000000000018af68	mul	x0, x8, x9
000000000018af6c	ret
```

