# 类反汇编规范：`MonomerLibraryBasePresenter`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：23

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `MonomerLibraryBasePresenter::~MonomerLibraryBasePresenter()` | 26 | Medium |
| `MonomerLibraryBasePresenter::MonomerLibraryBasePresenter()` | 94 | Complex |
| `MonomerLibraryBasePresenter::IsCurrentMonomerLibraryDocumentSpecific() const` | 38 | Complex |
| `MonomerLibraryBasePresenter::GetCurrentMonomerLibrary() const` | 31 | Medium |
| `MonomerLibraryBasePresenter::CanEditMonomers() const` | 18 | Medium |
| `MonomerLibraryBasePresenter::IsCurrentMonomerLibraryEditable() const` | 11 | Medium |
| `MonomerLibraryBasePresenter::CanAddMonomers() const` | 18 | Medium |
| `MonomerLibraryBasePresenter::GetSelectedPolymerType(int) const` | 8 | Medium |
| `MonomerLibraryBasePresenter::GetPolymerTypeIndex(ccePolymerType) const` | 11 | Medium |
| `MonomerLibraryBasePresenter::SetShowDeprecated(bool)` | 2 | Trivial/Inline |
| `MonomerLibraryBasePresenter::GetShowDeprecated() const` | 2 | Trivial/Inline |
| `MonomerLibraryBasePresenter::GetDeprecatedMode() const` | 3 | Trivial/Inline |
| `MonomerLibraryBasePresenter::FilterMonomerSet(ccePolymerType, cceMonomerType)` | 53 | Complex |
| `MonomerLibraryBasePresenter::GetLibraryNameByUserFacingName(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 43 | Complex |
| `MonomerLibraryBasePresenter::FilterMonomerSetByQuery(cceMonomerANDQuery&)` | 58 | Complex |
| `MonomerLibraryBasePresenter::SubfilterMonomerSet(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 81 | Complex |
| `MonomerLibraryBasePresenter::SetNamespace(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 17 | Medium |
| `MonomerLibraryBasePresenter::GetMonomerLibraryNames()` | 95 | Complex |
| `MonomerLibraryBasePresenter::SetCurrentMonomerLibrary(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 36 | Complex |
| `MonomerLibraryBasePresenter::SetCurrentMonomerLibrary(boost::shared_ptr<cceMonomerLibrary> const&)` | 2 | Trivial/Inline |
| `MonomerLibraryBasePresenter::SetPolymerType(ccePolymerType)` | 2 | Trivial/Inline |
| `MonomerLibraryBasePresenter::~MonomerLibraryBasePresenter()` | 1 | Trivial/Inline |
| `MonomerLibraryBasePresenter::~MonomerLibraryBasePresenter()` | 1 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `MonomerLibraryBasePresenter::GetMonomerLibraryNames()`

- **符号原名**：`__ZN27MonomerLibraryBasePresenter22GetMonomerLibraryNamesEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：95 行

```asm
00000000004bab80	sub	sp, sp, #0x60
00000000004bab84	stp	x20, x19, [sp, #0x40]
00000000004bab88	stp	x29, x30, [sp, #0x50]
00000000004bab8c	add	x29, sp, #0x50
00000000004bab90	mov	x19, x8
00000000004bab94	bl	__ZN17LocatableServiceTI17cceMonomerManagerE10GetServiceEv
00000000004bab98	mov	x8, x19
00000000004bab9c	bl	0x574de0 ; symbol stub for: __ZNK17cceMonomerManager33GetSharedMonomerLibraryNamespacesEv
00000000004baba0	adrp	x1, 348 ; 0x616000
00000000004baba4	add	x1, x1, #0xe12 ; literal pool for: "Document"
00000000004baba8	mov	x0, sp
00000000004babac	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000004babb0	mov	x0, x19
00000000004babb4	ldr	x9, [x0, #0x10]!
00000000004babb8	ldur	x10, [x0, #-0x8]
00000000004babbc	cmp	x10, x9
00000000004babc0	b.hs	0x4babe0
00000000004babc4	ldr	q0, [sp]
00000000004babc8	ldr	x8, [sp, #0x10]
00000000004babcc	str	x8, [x10, #0x10]
00000000004babd0	str	q0, [x10]
00000000004babd4	add	x8, x10, #0x18
00000000004babd8	str	x8, [x19, #0x8]
00000000004babdc	b	0x4baca0
00000000004babe0	mov	x8, #-0x5555555555555556
00000000004babe4	movk	x8, #0xaaa, lsl #48
00000000004babe8	ldr	x11, [x19]
00000000004babec	sub	x10, x10, x11
00000000004babf0	asr	x10, x10, #3
00000000004babf4	mov	x12, #-0x5555555555555556
00000000004babf8	movk	x12, #0xaaab
00000000004babfc	mul	x20, x10, x12
00000000004bac00	add	x10, x20, #0x1
00000000004bac04	cmp	x10, x8
00000000004bac08	b.hi	0x4bacb0
00000000004bac0c	sub	x9, x9, x11
00000000004bac10	asr	x9, x9, #3
00000000004bac14	mul	x9, x9, x12
00000000004bac18	lsl	x11, x9, #1
00000000004bac1c	cmp	x11, x10
00000000004bac20	csel	x10, x11, x10, hi
00000000004bac24	mov	x11, #0x5555555555555555
00000000004bac28	movk	x11, #0x555, lsl #48
00000000004bac2c	cmp	x9, x11
00000000004bac30	csel	x1, x10, x8, lo
00000000004bac34	str	x0, [sp, #0x38]
00000000004bac38	cbz	x1, 0x4bac44
00000000004bac3c	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorINS_12basic_stringIcNS_11char_traitsIcEENS1_IcEEEEEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERSA_m
00000000004bac40	b	0x4bac48
00000000004bac44	mov	x0, #0x0
00000000004bac48	mov	w8, #0x18
00000000004bac4c	madd	x9, x20, x8, x0
00000000004bac50	stp	x0, x9, [sp, #0x18]
00000000004bac54	madd	x8, x1, x8, x0
00000000004bac58	str	x8, [sp, #0x30]
00000000004bac5c	ldr	q0, [sp]
00000000004bac60	ldr	x8, [sp, #0x10]
00000000004bac64	str	x8, [x9, #0x10]
00000000004bac68	str	q0, [x9]
00000000004bac6c	stp	xzr, xzr, [sp, #0x8]
00000000004bac70	str	xzr, [sp]
00000000004bac74	add	x8, x9, #0x18
00000000004bac78	str	x8, [sp, #0x28]
00000000004bac7c	add	x1, sp, #0x18
00000000004bac80	mov	x0, x19
00000000004bac84	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE26__swap_out_circular_bufferERNS_14__split_bufferIS6_RS7_EE
00000000004bac88	add	x0, sp, #0x18
00000000004bac8c	bl	__ZNSt3__114__split_bufferINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEERNS4_IS6_EEED2Ev
00000000004bac90	ldrsb	w8, [sp, #0x17]
00000000004bac94	tbz	w8, #0x1f, 0x4baca0
00000000004bac98	ldr	x0, [sp]
00000000004bac9c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004baca0	ldp	x29, x30, [sp, #0x50]
00000000004baca4	ldp	x20, x19, [sp, #0x40]
00000000004baca8	add	sp, sp, #0x60
00000000004bacac	ret
00000000004bacb0	mov	x0, x19
00000000004bacb4	bl	__ZNKSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE20__throw_length_errorB8ue170006Ev
00000000004bacb8	brk	#0x1
00000000004bacbc	mov	x20, x0
00000000004bacc0	add	x0, sp, #0x18
00000000004bacc4	bl	__ZNSt3__114__split_bufferINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEERNS4_IS6_EEED2Ev
00000000004bacc8	b	0x4bacd0
00000000004baccc	mov	x20, x0
00000000004bacd0	ldrsb	w8, [sp, #0x17]
00000000004bacd4	tbz	w8, #0x1f, 0x4bace8
00000000004bacd8	ldr	x0, [sp]
00000000004bacdc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004bace0	b	0x4bace8
00000000004bace4	mov	x20, x0
00000000004bace8	str	x19, [sp]
00000000004bacec	mov	x0, sp
00000000004bacf0	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
00000000004bacf4	mov	x0, x20
00000000004bacf8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `MonomerLibraryBasePresenter::MonomerLibraryBasePresenter()`

- **符号原名**：`__ZN27MonomerLibraryBasePresenterC2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：94 行

```asm
00000000004ba3a4	sub	sp, sp, #0xc0
00000000004ba3a8	stp	x26, x25, [sp, #0x70]
00000000004ba3ac	stp	x24, x23, [sp, #0x80]
00000000004ba3b0	stp	x22, x21, [sp, #0x90]
00000000004ba3b4	stp	x20, x19, [sp, #0xa0]
00000000004ba3b8	stp	x29, x30, [sp, #0xb0]
00000000004ba3bc	add	x29, sp, #0xb0
00000000004ba3c0	mov	x19, x0
00000000004ba3c4	bl	__ZN15DialogPresenterC2Ev
00000000004ba3c8	adrp	x8, 498 ; 0x6ac000
00000000004ba3cc	add	x8, x8, #0xf98
00000000004ba3d0	str	x8, [x0]
00000000004ba3d4	mov	x23, x0
00000000004ba3d8	str	xzr, [x23, #0x20]!
00000000004ba3dc	stp	xzr, xzr, [x0, #0x28]
00000000004ba3e0	mov	w8, #0x3f
00000000004ba3e4	str	w8, [x0, #0x38]
00000000004ba3e8	movi.2d	v0, #0000000000000000
00000000004ba3ec	mov	x24, x0
00000000004ba3f0	str	q0, [x24, #0x40]!
00000000004ba3f4	mov	x20, x0
00000000004ba3f8	str	xzr, [x20, #0x78]!
00000000004ba3fc	str	xzr, [x0, #0x80]
00000000004ba400	stp	q0, q0, [x0, #0x50]
00000000004ba404	strb	wzr, [x0, #0x70]
00000000004ba408	bl	__ZN18DocumentController19GetSharedControllerEv
00000000004ba40c	mov	x22, x0
00000000004ba410	mov	x25, sp
00000000004ba414	add	x21, x25, #0x18
00000000004ba418	movi.2d	v0, #0000000000000000
00000000004ba41c	stp	q0, q0, [sp]
00000000004ba420	adrp	x8, 499 ; 0x6ad000
00000000004ba424	add	x8, x8, #0x0
00000000004ba428	orr	x8, x8, #0x1
00000000004ba42c	stp	x8, x19, [sp, #0x50]
00000000004ba430	add	x0, sp, #0x50
00000000004ba434	mov	x1, x21
00000000004ba438	bl	__ZN5boost10function_nIvJR12DocumentBaseEE4swapERS3_
00000000004ba43c	add	x0, sp, #0x50
00000000004ba440	bl	__ZN5boost10function_nIvJR12DocumentBaseEED2Ev
00000000004ba444	add	x26, sp, #0x40
00000000004ba448	mov	x25, sp
00000000004ba44c	add	x8, sp, #0x40
00000000004ba450	mov	x1, sp
00000000004ba454	mov	x0, x22
00000000004ba458	bl	__ZN18DocumentController28ConnectClosingDocumentSignalERKN5boost8signals24slotIFvR12DocumentBaseENS0_8functionIS5_EEEE
00000000004ba45c	add	x1, sp, #0x40
00000000004ba460	mov	x0, x20
00000000004ba464	bl	__ZN5boost8signals217scoped_connectionaSEONS0_10connectionE
00000000004ba468	add	x0, x26, #0x8
00000000004ba46c	bl	__ZN5boost6detail10weak_countD2Ev
00000000004ba470	mov	x0, x21
00000000004ba474	bl	__ZN5boost10function_nIvJR12DocumentBaseEED2Ev
00000000004ba478	str	x25, [sp, #0x50]
00000000004ba47c	add	x0, sp, #0x50
00000000004ba480	bl	__ZNSt3__16vectorIN5boost7variantINS1_8weak_ptrINS1_8signals26detail17trackable_pointeeEEEJNS3_IvEENS5_21foreign_void_weak_ptrEEEENS_9allocatorISA_EEE16__destroy_vectorclB8ue170006Ev
00000000004ba484	mov	x0, x19
00000000004ba488	ldp	x29, x30, [sp, #0xb0]
00000000004ba48c	ldp	x20, x19, [sp, #0xa0]
00000000004ba490	ldp	x22, x21, [sp, #0x90]
00000000004ba494	ldp	x24, x23, [sp, #0x80]
00000000004ba498	ldp	x26, x25, [sp, #0x70]
00000000004ba49c	add	sp, sp, #0xc0
00000000004ba4a0	ret
00000000004ba4a4	mov	x21, x0
00000000004ba4a8	mov	x0, sp
00000000004ba4ac	bl	__ZN5boost8signals24slotIFvR12DocumentBaseENS_8functionIS4_EEED1Ev
00000000004ba4b0	b	0x4ba4e0
00000000004ba4b4	mov	x22, x21
00000000004ba4b8	mov	x21, x0
00000000004ba4bc	add	x0, sp, #0x50
00000000004ba4c0	bl	__ZN5boost10function_nIvJR12DocumentBaseEED2Ev
00000000004ba4c4	mov	x0, x22
00000000004ba4c8	bl	__ZN5boost10function_nIvJR12DocumentBaseEED2Ev
00000000004ba4cc	str	x25, [sp, #0x50]
00000000004ba4d0	add	x0, sp, #0x50
00000000004ba4d4	bl	__ZNSt3__16vectorIN5boost7variantINS1_8weak_ptrINS1_8signals26detail17trackable_pointeeEEEJNS3_IvEENS5_21foreign_void_weak_ptrEEEENS_9allocatorISA_EEE16__destroy_vectorclB8ue170006Ev
00000000004ba4d8	b	0x4ba4e0
00000000004ba4dc	mov	x21, x0
00000000004ba4e0	mov	x0, x20
00000000004ba4e4	bl	__ZN5boost8signals217scoped_connectionD2Ev
00000000004ba4e8	add	x0, x19, #0x68
00000000004ba4ec	bl	__ZN5boost6detail12shared_countD2Ev
00000000004ba4f0	str	x24, [sp]
00000000004ba4f4	mov	x0, sp
00000000004ba4f8	bl	__ZNSt3__16vectorIN5boost10shared_ptrI18cceMonomerTemplateEENS_9allocatorIS4_EEE16__destroy_vectorclB8ue170006Ev
00000000004ba4fc	ldrsb	w8, [x19, #0x37]
00000000004ba500	tbz	w8, #0x1f, 0x4ba50c
00000000004ba504	ldr	x0, [x23]
00000000004ba508	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004ba50c	mov	x0, x19
00000000004ba510	bl	__ZN9PresenterD2Ev
00000000004ba514	mov	x0, x21
00000000004ba518	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `MonomerLibraryBasePresenter::SubfilterMonomerSet(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN27MonomerLibraryBasePresenter19SubfilterMonomerSetERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：81 行

```asm
00000000004ba9f8	sub	sp, sp, #0xe0
00000000004ba9fc	stp	x22, x21, [sp, #0xb0]
00000000004baa00	stp	x20, x19, [sp, #0xc0]
00000000004baa04	stp	x29, x30, [sp, #0xd0]
00000000004baa08	add	x29, sp, #0xd0
00000000004baa0c	mov	x20, x0
00000000004baa10	mov	x19, x8
00000000004baa14	ldrb	w8, [x1, #0x17]
00000000004baa18	sxtb	w9, w8
00000000004baa1c	ldr	x10, [x1, #0x8]
00000000004baa20	cmp	w9, #0x0
00000000004baa24	csel	x8, x10, x8, lt
00000000004baa28	cbz	x8, 0x4baaf8
00000000004baa2c	mov	x21, x1
00000000004baa30	mov	x22, sp
00000000004baa34	mov	x0, sp
00000000004baa38	bl	0x573da8 ; symbol stub for: __ZN18cceMonomerANDQueryC1Ev
00000000004baa3c	ldr	w8, [x20, #0x38]
00000000004baa40	mov	w9, #0x7
00000000004baa44	stp	w8, w9, [sp, #0x8]
00000000004baa48	add	x0, x22, #0x18
00000000004baa4c	mov	x1, x21
00000000004baa50	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000004baa54	add	x0, x22, #0x30
00000000004baa58	mov	x1, x21
00000000004baa5c	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000004baa60	ldrb	w8, [x20, #0x70]
00000000004baa64	eor	w8, w8, #0x1
00000000004baa68	str	w8, [sp, #0x4]
00000000004baa6c	mov	w8, #0x1
00000000004baa70	strb	w8, [sp, #0x70]
00000000004baa74	bl	__ZN17LocatableServiceTI17cceMonomerManagerE10GetServiceEv
00000000004baa78	add	x0, x20, #0x40
00000000004baa7c	mov	x20, sp
00000000004baa80	mov	x1, sp
00000000004baa84	mov	x8, x19
00000000004baa88	mov	w2, #0x2
00000000004baa8c	mov	w3, #0x1
00000000004baa90	bl	0x573d30 ; symbol stub for: __ZN17cceMonomerManager14FilterMonomersERKNSt3__16vectorIN5boost10shared_ptrI18cceMonomerTemplateEENS0_9allocatorIS5_EEEER18cceMonomerANDQuery13cceFilterModeb
00000000004baa94	add	x0, x20, #0xa0
00000000004baa98	bl	__ZN5boost6detail12shared_countD2Ev
00000000004baa9c	add	x0, x20, #0x90
00000000004baaa0	bl	__ZN5boost6detail12shared_countD2Ev
00000000004baaa4	add	x0, x20, #0x80
00000000004baaa8	bl	__ZN5boost6detail12shared_countD2Ev
00000000004baaac	add	x0, x20, #0x68
00000000004baab0	bl	__ZN5boost6detail12shared_countD2Ev
00000000004baab4	add	x8, x20, #0x48
00000000004baab8	stur	x8, [x29, #-0x28]
00000000004baabc	sub	x0, x29, #0x28
00000000004baac0	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
00000000004baac4	ldrsb	w8, [sp, #0x47]
00000000004baac8	tbz	w8, #0x1f, 0x4baad4
00000000004baacc	ldr	x0, [sp, #0x30]
00000000004baad0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004baad4	ldrsb	w8, [sp, #0x2f]
00000000004baad8	tbz	w8, #0x1f, 0x4baae4
00000000004baadc	ldr	x0, [sp, #0x18]
00000000004baae0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004baae4	ldp	x29, x30, [sp, #0xd0]
00000000004baae8	ldp	x20, x19, [sp, #0xc0]
00000000004baaec	ldp	x22, x21, [sp, #0xb0]
00000000004baaf0	add	sp, sp, #0xe0
00000000004baaf4	ret
00000000004baaf8	stp	xzr, xzr, [x19]
00000000004baafc	str	xzr, [x19, #0x10]
00000000004bab00	ldp	x1, x2, [x20, #0x40]
00000000004bab04	sub	x8, x2, x1
00000000004bab08	asr	x3, x8, #4
00000000004bab0c	mov	x0, x19
00000000004bab10	ldp	x29, x30, [sp, #0xd0]
00000000004bab14	ldp	x20, x19, [sp, #0xc0]
00000000004bab18	ldp	x22, x21, [sp, #0xb0]
00000000004bab1c	add	sp, sp, #0xe0
00000000004bab20	b	__ZNSt3__16vectorIN5boost10shared_ptrI18cceMonomerTemplateEENS_9allocatorIS4_EEE16__init_with_sizeB8ue170006IPS4_S9_EEvT_T0_m
00000000004bab24	b	0x4bab28
00000000004bab28	mov	x19, x0
00000000004bab2c	mov	x0, sp
00000000004bab30	bl	__ZN18cceMonomerANDQueryD1Ev
00000000004bab34	mov	x0, x19
00000000004bab38	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `MonomerLibraryBasePresenter::FilterMonomerSetByQuery(cceMonomerANDQuery&)`

- **符号原名**：`__ZN27MonomerLibraryBasePresenter23FilterMonomerSetByQueryER18cceMonomerANDQuery`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：58 行

```asm
00000000004ba910	sub	sp, sp, #0x70
00000000004ba914	stp	x22, x21, [sp, #0x40]
00000000004ba918	stp	x20, x19, [sp, #0x50]
00000000004ba91c	stp	x29, x30, [sp, #0x60]
00000000004ba920	add	x29, sp, #0x60
00000000004ba924	mov	x21, x1
00000000004ba928	mov	x20, x0
00000000004ba92c	mov	x19, x8
00000000004ba930	add	x2, x0, #0x20
00000000004ba934	add	x0, sp, #0x20
00000000004ba938	mov	w1, #0x1
00000000004ba93c	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEEC2EmRKS6_
00000000004ba940	ldrb	w8, [x20, #0x70]
00000000004ba944	eor	w8, w8, #0x1
00000000004ba948	str	w8, [x21, #0x4]
00000000004ba94c	bl	__ZN17LocatableServiceTI17cceMonomerManagerE10GetServiceEv
00000000004ba950	add	x22, sp, #0x8
00000000004ba954	add	x8, sp, #0x8
00000000004ba958	add	x3, sp, #0x20
00000000004ba95c	mov	x1, x21
00000000004ba960	mov	w2, #0x1
00000000004ba964	mov	w4, #0x0
00000000004ba968	bl	0x574d74 ; symbol stub for: __ZNK17cceMonomerManager14FilterMonomersER18cceMonomerANDQuerybPKNSt3__16vectorINS2_12basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEENS7_IS9_EEEE13cceFilterMode
00000000004ba96c	add	x0, x20, #0x40
00000000004ba970	bl	__ZNSt3__16vectorIN5boost10shared_ptrI18cceMonomerTemplateEENS_9allocatorIS4_EEE13__vdeallocateEv
00000000004ba974	ldur	q0, [sp, #0x8]
00000000004ba978	str	q0, [x20, #0x40]
00000000004ba97c	ldr	x8, [sp, #0x18]
00000000004ba980	str	x8, [x20, #0x50]
00000000004ba984	stp	xzr, xzr, [sp, #0x8]
00000000004ba988	str	xzr, [sp, #0x18]
00000000004ba98c	stur	x22, [x29, #-0x28]
00000000004ba990	sub	x0, x29, #0x28
00000000004ba994	bl	__ZNSt3__16vectorIN5boost10shared_ptrI18cceMonomerTemplateEENS_9allocatorIS4_EEE16__destroy_vectorclB8ue170006Ev
00000000004ba998	stp	xzr, xzr, [x19]
00000000004ba99c	str	xzr, [x19, #0x10]
00000000004ba9a0	ldp	x1, x2, [x20, #0x40]
00000000004ba9a4	sub	x8, x2, x1
00000000004ba9a8	asr	x3, x8, #4
00000000004ba9ac	mov	x0, x19
00000000004ba9b0	bl	__ZNSt3__16vectorIN5boost10shared_ptrI18cceMonomerTemplateEENS_9allocatorIS4_EEE16__init_with_sizeB8ue170006IPS4_S9_EEvT_T0_m
00000000004ba9b4	add	x8, sp, #0x20
00000000004ba9b8	str	x8, [sp, #0x8]
00000000004ba9bc	add	x0, sp, #0x8
00000000004ba9c0	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
00000000004ba9c4	ldp	x29, x30, [sp, #0x60]
00000000004ba9c8	ldp	x20, x19, [sp, #0x50]
00000000004ba9cc	ldp	x22, x21, [sp, #0x40]
00000000004ba9d0	add	sp, sp, #0x70
00000000004ba9d4	ret
00000000004ba9d8	b	0x4ba9dc
00000000004ba9dc	mov	x19, x0
00000000004ba9e0	add	x8, sp, #0x20
00000000004ba9e4	str	x8, [sp, #0x8]
00000000004ba9e8	add	x0, sp, #0x8
00000000004ba9ec	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
00000000004ba9f0	mov	x0, x19
00000000004ba9f4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `MonomerLibraryBasePresenter::FilterMonomerSet(ccePolymerType, cceMonomerType)`

- **符号原名**：`__ZN27MonomerLibraryBasePresenter16FilterMonomerSetE14ccePolymerType14cceMonomerType`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：53 行

```asm
00000000004ba790	sub	sp, sp, #0xe0
00000000004ba794	stp	x22, x21, [sp, #0xb0]
00000000004ba798	stp	x20, x19, [sp, #0xc0]
00000000004ba79c	stp	x29, x30, [sp, #0xd0]
00000000004ba7a0	add	x29, sp, #0xd0
00000000004ba7a4	mov	x19, x2
00000000004ba7a8	mov	x20, x0
00000000004ba7ac	mov	x21, x8
00000000004ba7b0	str	w1, [x0, #0x38]
00000000004ba7b4	str	xzr, [x0, #0x58]
00000000004ba7b8	mov	x22, sp
00000000004ba7bc	mov	x0, sp
00000000004ba7c0	bl	0x573da8 ; symbol stub for: __ZN18cceMonomerANDQueryC1Ev
00000000004ba7c4	ldr	w8, [x20, #0x38]
00000000004ba7c8	stp	w8, w19, [sp, #0x8]
00000000004ba7cc	mov	w9, #0x1
00000000004ba7d0	str	w9, [sp]
00000000004ba7d4	ldr	x8, [x20]
00000000004ba7d8	ldr	x9, [x8, #0x48]
00000000004ba7dc	mov	x1, sp
00000000004ba7e0	mov	x8, x21
00000000004ba7e4	mov	x0, x20
00000000004ba7e8	blr	x9
00000000004ba7ec	add	x0, x22, #0xa0
00000000004ba7f0	bl	__ZN5boost6detail12shared_countD2Ev
00000000004ba7f4	add	x0, x22, #0x90
00000000004ba7f8	bl	__ZN5boost6detail12shared_countD2Ev
00000000004ba7fc	add	x0, x22, #0x80
00000000004ba800	bl	__ZN5boost6detail12shared_countD2Ev
00000000004ba804	add	x0, x22, #0x68
00000000004ba808	bl	__ZN5boost6detail12shared_countD2Ev
00000000004ba80c	add	x8, x22, #0x48
00000000004ba810	stur	x8, [x29, #-0x28]
00000000004ba814	sub	x0, x29, #0x28
00000000004ba818	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
00000000004ba81c	ldrsb	w8, [sp, #0x47]
00000000004ba820	tbz	w8, #0x1f, 0x4ba82c
00000000004ba824	ldr	x0, [sp, #0x30]
00000000004ba828	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004ba82c	ldrsb	w8, [sp, #0x2f]
00000000004ba830	tbz	w8, #0x1f, 0x4ba83c
00000000004ba834	ldr	x0, [sp, #0x18]
00000000004ba838	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004ba83c	ldp	x29, x30, [sp, #0xd0]
00000000004ba840	ldp	x20, x19, [sp, #0xc0]
00000000004ba844	ldp	x22, x21, [sp, #0xb0]
00000000004ba848	add	sp, sp, #0xe0
00000000004ba84c	ret
00000000004ba850	mov	x19, x0
00000000004ba854	mov	x0, sp
00000000004ba858	bl	__ZN18cceMonomerANDQueryD1Ev
00000000004ba85c	mov	x0, x19
00000000004ba860	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `MonomerLibraryBasePresenter::GetLibraryNameByUserFacingName(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const`

- **符号原名**：`__ZNK27MonomerLibraryBasePresenter30GetLibraryNameByUserFacingNameERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：43 行

```asm
00000000004ba864	ldrsb	w9, [x1, #0x17]
00000000004ba868	tbnz	w9, #0x1f, 0x4ba8a0
00000000004ba86c	ldr	x10, [x1]
00000000004ba870	mov	x11, #0x6f44
00000000004ba874	movk	x11, #0x7563, lsl #16
00000000004ba878	movk	x11, #0x656d, lsl #32
00000000004ba87c	movk	x11, #0x746e, lsl #48
00000000004ba880	cmp	w9, #0x8
00000000004ba884	ccmp	x10, x11, #0x0, eq
00000000004ba888	b.eq	0x4ba8c8
00000000004ba88c	ldr	q0, [x1]
00000000004ba890	str	q0, [x8]
00000000004ba894	ldr	x9, [x1, #0x10]
00000000004ba898	str	x9, [x8, #0x10]
00000000004ba89c	ret
00000000004ba8a0	ldp	x1, x2, [x1]
00000000004ba8a4	cmp	x2, #0x8
00000000004ba8a8	b.ne	0x4ba908
00000000004ba8ac	ldr	x9, [x1]
00000000004ba8b0	mov	x10, #0x6f44
00000000004ba8b4	movk	x10, #0x7563, lsl #16
00000000004ba8b8	movk	x10, #0x656d, lsl #32
00000000004ba8bc	movk	x10, #0x746e, lsl #48
00000000004ba8c0	cmp	x9, x10
00000000004ba8c4	b.ne	0x4ba908
00000000004ba8c8	ldr	x9, [x0, #0x8]
00000000004ba8cc	cbz	x9, 0x4ba8f0
00000000004ba8d0	ldrsb	w10, [x9, #0x347]
00000000004ba8d4	tbnz	w10, #0x1f, 0x4ba900
00000000004ba8d8	add	x9, x9, #0x330
00000000004ba8dc	ldr	q0, [x9]
00000000004ba8e0	ldr	x9, [x9, #0x10]
00000000004ba8e4	str	x9, [x8, #0x10]
00000000004ba8e8	str	q0, [x8]
00000000004ba8ec	ret
00000000004ba8f0	adrp	x1, 346 ; 0x614000
00000000004ba8f4	add	x1, x1, #0xcff ; literal pool for: ""
00000000004ba8f8	mov	x0, x8
00000000004ba8fc	b	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000004ba900	ldr	x1, [x9, #0x330]
00000000004ba904	ldr	x2, [x9, #0x338]
00000000004ba908	mov	x0, x8
00000000004ba90c	b	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
```

### `MonomerLibraryBasePresenter::IsCurrentMonomerLibraryDocumentSpecific() const`

- **符号原名**：`__ZNK27MonomerLibraryBasePresenter39IsCurrentMonomerLibraryDocumentSpecificEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：38 行

```asm
00000000004ba558	sub	sp, sp, #0x40
00000000004ba55c	stp	x20, x19, [sp, #0x20]
00000000004ba560	stp	x29, x30, [sp, #0x30]
00000000004ba564	add	x29, sp, #0x30
00000000004ba568	add	x8, sp, #0x8
00000000004ba56c	bl	__ZNK27MonomerLibraryBasePresenter24GetCurrentMonomerLibraryEv
00000000004ba570	ldrsb	w8, [sp, #0x1f]
00000000004ba574	tbnz	w8, #0x1f, 0x4ba5a0
00000000004ba578	cmp	w8, #0x8
00000000004ba57c	b.ne	0x4ba5cc
00000000004ba580	ldr	x8, [sp, #0x8]
00000000004ba584	mov	x9, #0x6f44
00000000004ba588	movk	x9, #0x7563, lsl #16
00000000004ba58c	movk	x9, #0x656d, lsl #32
00000000004ba590	movk	x9, #0x746e, lsl #48
00000000004ba594	cmp	x8, x9
00000000004ba598	cset	w19, eq
00000000004ba59c	b	0x4ba5dc
00000000004ba5a0	ldp	x0, x8, [sp, #0x8]
00000000004ba5a4	cmp	x8, #0x8
00000000004ba5a8	b.ne	0x4ba5d4
00000000004ba5ac	ldr	x8, [x0]
00000000004ba5b0	mov	x9, #0x6f44
00000000004ba5b4	movk	x9, #0x7563, lsl #16
00000000004ba5b8	movk	x9, #0x656d, lsl #32
00000000004ba5bc	movk	x9, #0x746e, lsl #48
00000000004ba5c0	cmp	x8, x9
00000000004ba5c4	cset	w19, eq
00000000004ba5c8	b	0x4ba5d8
00000000004ba5cc	mov	w19, #0x0
00000000004ba5d0	b	0x4ba5dc
00000000004ba5d4	mov	w19, #0x0
00000000004ba5d8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004ba5dc	mov	x0, x19
00000000004ba5e0	ldp	x29, x30, [sp, #0x30]
00000000004ba5e4	ldp	x20, x19, [sp, #0x20]
00000000004ba5e8	add	sp, sp, #0x40
00000000004ba5ec	ret
```

### `MonomerLibraryBasePresenter::SetCurrentMonomerLibrary(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN27MonomerLibraryBasePresenter24SetCurrentMonomerLibraryERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：36 行

```asm
00000000004bacfc	sub	sp, sp, #0x50
00000000004bad00	stp	x20, x19, [sp, #0x30]
00000000004bad04	stp	x29, x30, [sp, #0x40]
00000000004bad08	add	x29, sp, #0x40
00000000004bad0c	mov	x19, x0
00000000004bad10	add	x8, sp, #0x18
00000000004bad14	bl	__ZNK27MonomerLibraryBasePresenter30GetLibraryNameByUserFacingNameERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000004bad18	add	x1, sp, #0x18
00000000004bad1c	mov	x0, x19
00000000004bad20	bl	__ZN27MonomerLibraryBasePresenter12SetNamespaceERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000004bad24	bl	__ZN17LocatableServiceTI17cceMonomerManagerE10GetServiceEv
00000000004bad28	add	x20, sp, #0x8
00000000004bad2c	add	x8, sp, #0x8
00000000004bad30	add	x1, sp, #0x18
00000000004bad34	bl	0x574d5c ; symbol stub for: __ZNK17cceMonomerManager10GetLibraryERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000004bad38	add	x0, x19, #0x60
00000000004bad3c	add	x1, sp, #0x8
00000000004bad40	bl	__ZN5boost10shared_ptrI17cceMonomerLibraryEaSERKS2_
00000000004bad44	add	x0, x20, #0x8
00000000004bad48	bl	__ZN5boost6detail12shared_countD2Ev
00000000004bad4c	ldrsb	w8, [sp, #0x2f]
00000000004bad50	tbz	w8, #0x1f, 0x4bad5c
00000000004bad54	ldr	x0, [sp, #0x18]
00000000004bad58	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004bad5c	ldp	x29, x30, [sp, #0x40]
00000000004bad60	ldp	x20, x19, [sp, #0x30]
00000000004bad64	add	sp, sp, #0x50
00000000004bad68	ret
00000000004bad6c	b	0x4bad70
00000000004bad70	mov	x19, x0
00000000004bad74	ldrsb	w8, [sp, #0x2f]
00000000004bad78	tbz	w8, #0x1f, 0x4bad84
00000000004bad7c	ldr	x0, [sp, #0x18]
00000000004bad80	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004bad84	mov	x0, x19
00000000004bad88	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `MonomerLibraryBasePresenter::GetCurrentMonomerLibrary() const`

- **符号原名**：`__ZNK27MonomerLibraryBasePresenter24GetCurrentMonomerLibraryEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：31 行

```asm
00000000004ba5f0	stp	x20, x19, [sp, #-0x20]!
00000000004ba5f4	stp	x29, x30, [sp, #0x10]
00000000004ba5f8	add	x29, sp, #0x10
00000000004ba5fc	mov	x20, x0
00000000004ba600	mov	x19, x8
00000000004ba604	stp	xzr, xzr, [x8]
00000000004ba608	str	xzr, [x8, #0x10]
00000000004ba60c	ldr	x0, [x0, #0x60]
00000000004ba610	cbz	x0, 0x4ba61c
00000000004ba614	bl	0x574d38 ; symbol stub for: __ZNK17cceMonomerLibrary15IsMemoryLibraryEv
00000000004ba618	cbz	w0, 0x4ba630
00000000004ba61c	adrp	x1, 348 ; 0x616000
00000000004ba620	add	x1, x1, #0xe12 ; literal pool for: "Document"
00000000004ba624	mov	x0, x19
00000000004ba628	bl	0x5754ac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
00000000004ba62c	b	0x4ba644
00000000004ba630	ldr	x0, [x20, #0x60]
00000000004ba634	bl	0x574d20 ; symbol stub for: __ZNK17cceMonomerLibrary12GetNamespaceEv
00000000004ba638	mov	x1, x0
00000000004ba63c	mov	x0, x19
00000000004ba640	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000004ba644	ldp	x29, x30, [sp, #0x10]
00000000004ba648	ldp	x20, x19, [sp], #0x20
00000000004ba64c	ret
00000000004ba650	mov	x20, x0
00000000004ba654	ldrsb	w8, [x19, #0x17]
00000000004ba658	tbz	w8, #0x1f, 0x4ba664
00000000004ba65c	ldr	x0, [x19]
00000000004ba660	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004ba664	mov	x0, x20
00000000004ba668	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `MonomerLibraryBasePresenter::~MonomerLibraryBasePresenter()`

- **符号原名**：`__ZN27MonomerLibraryBasePresenterD2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：26 行

```asm
0000000000090d88	sub	sp, sp, #0x30
0000000000090d8c	stp	x20, x19, [sp, #0x10]
0000000000090d90	stp	x29, x30, [sp, #0x20]
0000000000090d94	add	x29, sp, #0x20
0000000000090d98	mov	x19, x0
0000000000090d9c	adrp	x8, 1564 ; 0x6ac000
0000000000090da0	add	x8, x8, #0xf88
0000000000090da4	add	x8, x8, #0x10
0000000000090da8	str	x8, [x0], #0x78
0000000000090dac	bl	__ZN5boost8signals217scoped_connectionD2Ev
0000000000090db0	add	x0, x19, #0x68
0000000000090db4	bl	__ZN5boost6detail12shared_countD2Ev
0000000000090db8	add	x8, x19, #0x40
0000000000090dbc	str	x8, [sp, #0x8]
0000000000090dc0	add	x0, sp, #0x8
0000000000090dc4	bl	__ZNSt3__16vectorIN5boost10shared_ptrI18cceMonomerTemplateEENS_9allocatorIS4_EEE16__destroy_vectorclB8ue170006Ev
0000000000090dc8	ldrsb	w8, [x19, #0x37]
0000000000090dcc	tbz	w8, #0x1f, 0x90dd8
0000000000090dd0	ldr	x0, [x19, #0x20]
0000000000090dd4	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000090dd8	mov	x0, x19
0000000000090ddc	bl	__ZN9PresenterD2Ev
0000000000090de0	ldp	x29, x30, [sp, #0x20]
0000000000090de4	ldp	x20, x19, [sp, #0x10]
0000000000090de8	add	sp, sp, #0x30
0000000000090dec	ret
```

### `MonomerLibraryBasePresenter::CanEditMonomers() const`

- **符号原名**：`__ZNK27MonomerLibraryBasePresenter15CanEditMonomersEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：18 行

```asm
00000000004ba66c	stp	x20, x19, [sp, #-0x20]!
00000000004ba670	stp	x29, x30, [sp, #0x10]
00000000004ba674	add	x29, sp, #0x10
00000000004ba678	mov	x19, x0
00000000004ba67c	bl	__ZNK27MonomerLibraryBasePresenter39IsCurrentMonomerLibraryDocumentSpecificEv
00000000004ba680	tbz	w0, #0x0, 0x4ba68c
00000000004ba684	mov	w0, #0x0
00000000004ba688	b	0x4ba6a8
00000000004ba68c	ldr	x0, [x19, #0x60]
00000000004ba690	cbz	x0, 0x4ba6a8
00000000004ba694	ldr	x8, [x0]
00000000004ba698	ldr	x8, [x8, #0x20]
00000000004ba69c	blr	x8
00000000004ba6a0	cmp	w0, #0x0
00000000004ba6a4	cset	w0, eq
00000000004ba6a8	ldp	x29, x30, [sp, #0x10]
00000000004ba6ac	ldp	x20, x19, [sp], #0x20
00000000004ba6b0	ret
```

### `MonomerLibraryBasePresenter::CanAddMonomers() const`

- **符号原名**：`__ZNK27MonomerLibraryBasePresenter14CanAddMonomersEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：18 行

```asm
00000000004ba6e0	stp	x20, x19, [sp, #-0x20]!
00000000004ba6e4	stp	x29, x30, [sp, #0x10]
00000000004ba6e8	add	x29, sp, #0x10
00000000004ba6ec	mov	x19, x0
00000000004ba6f0	bl	__ZNK27MonomerLibraryBasePresenter39IsCurrentMonomerLibraryDocumentSpecificEv
00000000004ba6f4	tbz	w0, #0x0, 0x4ba700
00000000004ba6f8	mov	w0, #0x0
00000000004ba6fc	b	0x4ba71c
00000000004ba700	ldr	x0, [x19, #0x60]
00000000004ba704	cbz	x0, 0x4ba71c
00000000004ba708	ldr	x8, [x0]
00000000004ba70c	ldr	x8, [x8, #0x20]
00000000004ba710	blr	x8
00000000004ba714	cmp	w0, #0x0
00000000004ba718	cset	w0, eq
00000000004ba71c	ldp	x29, x30, [sp, #0x10]
00000000004ba720	ldp	x20, x19, [sp], #0x20
00000000004ba724	ret
```

### `MonomerLibraryBasePresenter::SetNamespace(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN27MonomerLibraryBasePresenter12SetNamespaceERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：17 行

```asm
00000000004bab3c	stp	x20, x19, [sp, #-0x20]!
00000000004bab40	stp	x29, x30, [sp, #0x10]
00000000004bab44	add	x29, sp, #0x10
00000000004bab48	mov	x19, x1
00000000004bab4c	mov	x20, x0
00000000004bab50	add	x0, x0, #0x20
00000000004bab54	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000004bab58	ldr	x8, [x20, #0x8]
00000000004bab5c	cbz	x8, 0x4bab74
00000000004bab60	ldr	x0, [x8, #0x260]
00000000004bab64	mov	x1, x19
00000000004bab68	ldp	x29, x30, [sp, #0x10]
00000000004bab6c	ldp	x20, x19, [sp], #0x20
00000000004bab70	b	__ZN15SequenceHandler25SetActiveMonomerNamespaceERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000004bab74	ldp	x29, x30, [sp, #0x10]
00000000004bab78	ldp	x20, x19, [sp], #0x20
00000000004bab7c	ret
```

### `MonomerLibraryBasePresenter::IsCurrentMonomerLibraryEditable() const`

- **符号原名**：`__ZNK27MonomerLibraryBasePresenter31IsCurrentMonomerLibraryEditableEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：11 行

```asm
00000000004ba6b4	stp	x29, x30, [sp, #-0x10]!
00000000004ba6b8	mov	x29, sp
00000000004ba6bc	ldr	x0, [x0, #0x60]
00000000004ba6c0	cbz	x0, 0x4ba6d8
00000000004ba6c4	ldr	x8, [x0]
00000000004ba6c8	ldr	x8, [x8, #0x20]
00000000004ba6cc	blr	x8
00000000004ba6d0	cmp	w0, #0x0
00000000004ba6d4	cset	w0, eq
00000000004ba6d8	ldp	x29, x30, [sp], #0x10
00000000004ba6dc	ret
```

### `MonomerLibraryBasePresenter::GetPolymerTypeIndex(ccePolymerType) const`

- **符号原名**：`__ZNK27MonomerLibraryBasePresenter19GetPolymerTypeIndexE14ccePolymerType`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：11 行

```asm
00000000004ba748	sub	w8, w1, #0x4
00000000004ba74c	extr	w8, w1, w8, #0x2
00000000004ba750	sub	w8, w8, #0x1
00000000004ba754	cmp	w8, #0x6
00000000004ba758	b.hi	0x4ba76c
00000000004ba75c	adrp	x9, 226 ; 0x59c000
00000000004ba760	add	x9, x9, #0xc60
00000000004ba764	ldr	w0, [x9, w8, sxtw #2]
00000000004ba768	ret
00000000004ba76c	mov	w0, #0x0
00000000004ba770	ret
```

### `MonomerLibraryBasePresenter::GetSelectedPolymerType(int) const`

- **符号原名**：`__ZNK27MonomerLibraryBasePresenter22GetSelectedPolymerTypeEi`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：8 行

```asm
00000000004ba728	cmp	w1, #0x4
00000000004ba72c	b.hi	0x4ba740
00000000004ba730	adrp	x8, 226 ; 0x59c000
00000000004ba734	add	x8, x8, #0xc4c
00000000004ba738	ldr	w0, [x8, w1, sxtw #2]
00000000004ba73c	ret
00000000004ba740	mov	w0, #0x1
00000000004ba744	ret
```

