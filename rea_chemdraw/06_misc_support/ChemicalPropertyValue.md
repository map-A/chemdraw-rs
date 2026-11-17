# 类反汇编规范：`ChemicalPropertyValue`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：15

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ChemicalPropertyValue::IsAvailable() const` | 463 | Complex |
| `ChemicalPropertyValue::ChemicalPropertyValue()` | 18 | Medium |
| `ChemicalPropertyValue::~ChemicalPropertyValue()` | 26 | Medium |
| `ChemicalPropertyValue::~ChemicalPropertyValue()` | 1 | Trivial/Inline |
| `ChemicalPropertyValue::~ChemicalPropertyValue()` | 1 | Trivial/Inline |
| `ChemicalPropertyValue::SetPropertyName(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 2 | Trivial/Inline |
| `ChemicalPropertyValue::SetPropertyValue(StyledString<char> const&)` | 32 | Medium |
| `ChemicalPropertyValue::SetPropertyValue(StyledCaptionText const&)` | 32 | Medium |
| `ChemicalPropertyValue::GetDisplayDelegate() const` | 2 | Trivial/Inline |
| `ChemicalPropertyValue::SetPropertyID(CDXDatumID)` | 2 | Trivial/Inline |
| `ChemicalPropertyValue::IsUpdating() const` | 2 | Trivial/Inline |
| `ChemicalPropertyValue::Update()` | 3 | Trivial/Inline |
| `ChemicalPropertyValue::UpdateSelf()` | 56 | Complex |
| `ChemicalPropertyValue::GetDefaultCaptionStyle() const` | 20 | Medium |
| `ChemicalPropertyValue::SetDisplayDelegate(ChemicalPropertyValueDisplayDelegate*)` | 2 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ChemicalPropertyValue::IsAvailable() const`

- **符号原名**：`__ZNK21ChemicalPropertyValue11IsAvailableEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：463 行

```asm
0000000000057fd8	mov	w0, #0x1
0000000000057fdc	ret
-[CDTemplateToolbarController initWithTemplateWrapper:]:
0000000000057fe0	sub	sp, sp, #0x40
0000000000057fe4	stp	x22, x21, [sp, #0x10]
0000000000057fe8	stp	x20, x19, [sp, #0x20]
0000000000057fec	stp	x29, x30, [sp, #0x30]
0000000000057ff0	add	x29, sp, #0x30
0000000000057ff4	mov	x20, x0
0000000000057ff8	mov	x0, x2
0000000000057ffc	bl	0x575fe0 ; symbol stub for: _objc_retain
0000000000058000	mov	x19, x0
0000000000058004	adrp	x8, 1648 ; 0x6c8000
0000000000058008	ldr	x8, [x8, #0xc68] ; Objc class ref: bad class ref
000000000005800c	stp	x20, x8, [sp]
0000000000058010	adrp	x8, 1646 ; 0x6c6000
0000000000058014	ldr	x1, [x8, #0x1f8]
0000000000058018	adrp	x2, 1625 ; 0x6b1000
000000000005801c	add	x2, x2, #0x18 ; Objc cfstring ref: @"bad cfstring ref"
0000000000058020	mov	x0, sp
0000000000058024	bl	0x575f98 ; Objc message: _objc_msgSendSuper2
0000000000058028	mov	x20, x0
000000000005802c	cbz	x0, 0x5807c
0000000000058030	adrp	x8, 1648 ; 0x6c8000
0000000000058034	ldrsw	x8, [x8, #0xe54]
0000000000058038	add	x0, x20, x8
000000000005803c	mov	x1, x19
0000000000058040	bl	0x576040 ; symbol stub for: _objc_storeWeak
0000000000058044	mov	x29, x29
0000000000058048	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000005804c	mov	x0, x19
0000000000058050	bl	_objc_msgSend$toolbarSource
0000000000058054	mov	x29, x29
0000000000058058	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000005805c	adrp	x8, 1648 ; 0x6c8000
0000000000058060	ldrsw	x9, [x8, #0xe58]
0000000000058064	ldr	x8, [x20, x9]
0000000000058068	str	x0, [x20, x9]
000000000005806c	mov	x0, x8
0000000000058070	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000058074	mov	x0, x19
0000000000058078	bl	0x575fd4 ; symbol stub for: _objc_release
000000000005807c	mov	x0, x19
0000000000058080	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000058084	mov	x0, x20
0000000000058088	ldp	x29, x30, [sp, #0x30]
000000000005808c	ldp	x20, x19, [sp, #0x20]
0000000000058090	ldp	x22, x21, [sp, #0x10]
0000000000058094	add	sp, sp, #0x40
0000000000058098	ret
000000000005809c	mov	x21, x0
00000000000580a0	mov	x0, x19
00000000000580a4	bl	0x575fd4 ; symbol stub for: _objc_release
00000000000580a8	mov	x0, x20
00000000000580ac	bl	0x575fd4 ; symbol stub for: _objc_release
00000000000580b0	b	0x580b8
00000000000580b4	mov	x21, x0
00000000000580b8	mov	x0, x19
00000000000580bc	bl	0x575fd4 ; symbol stub for: _objc_release
00000000000580c0	mov	x0, x21
00000000000580c4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
-[CDTemplateToolbarController dealloc]:
00000000000580c8	sub	sp, sp, #0x40
00000000000580cc	stp	x20, x19, [sp, #0x20]
00000000000580d0	stp	x29, x30, [sp, #0x30]
00000000000580d4	add	x29, sp, #0x30
00000000000580d8	mov	x19, x0
00000000000580dc	adrp	x3, 1625 ; 0x6b1000
00000000000580e0	add	x3, x3, #0x38 ; Objc cfstring ref: @"bad cfstring ref"
00000000000580e4	mov	x2, x0
00000000000580e8	bl	"_objc_msgSend$removeObserver:forKeyPath:"
00000000000580ec	adrp	x3, 1625 ; 0x6b1000
00000000000580f0	add	x3, x3, #0x58 ; Objc cfstring ref: @"bad cfstring ref"
00000000000580f4	mov	x0, x19
00000000000580f8	mov	x2, x19
00000000000580fc	bl	"_objc_msgSend$removeObserver:forKeyPath:"
0000000000058100	adrp	x8, 1648 ; 0x6c8000
0000000000058104	ldr	x8, [x8, #0xc68] ; Objc class ref: bad class ref
0000000000058108	stp	x19, x8, [sp, #0x10]
000000000005810c	adrp	x8, 1645 ; 0x6c5000
0000000000058110	ldr	x1, [x8, #0x7a8]
0000000000058114	add	x0, sp, #0x10
0000000000058118	bl	0x575f98 ; Objc message: _objc_msgSendSuper2
000000000005811c	ldp	x29, x30, [sp, #0x30]
0000000000058120	ldp	x20, x19, [sp, #0x20]
0000000000058124	add	sp, sp, #0x40
0000000000058128	ret
000000000005812c	mov	x20, x0
0000000000058130	adrp	x8, 1648 ; 0x6c8000
0000000000058134	ldr	x8, [x8, #0xc68] ; Objc class ref: bad class ref
0000000000058138	stp	x19, x8, [sp]
000000000005813c	adrp	x8, 1645 ; 0x6c5000
0000000000058140	ldr	x1, [x8, #0x7a8]
0000000000058144	mov	x0, sp
0000000000058148	bl	0x575f98 ; Objc message: _objc_msgSendSuper2
000000000005814c	mov	x0, x20
0000000000058150	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
0000000000058154	bl	___clang_call_terminate
-[CDTemplateToolbarController awakeFromNib]:
0000000000058158	stp	x22, x21, [sp, #-0x30]!
000000000005815c	stp	x20, x19, [sp, #0x10]
0000000000058160	stp	x29, x30, [sp, #0x20]
0000000000058164	add	x29, sp, #0x20
0000000000058168	mov	x19, x0
000000000005816c	adrp	x8, 1648 ; 0x6c8000
0000000000058170	ldr	x0, [x8, #0x800] ; Objc class ref: bad class ref
0000000000058174	bl	0x575ed8 ; symbol stub for: _objc_alloc
0000000000058178	mov	x21, x0
000000000005817c	adrp	x8, 1648 ; 0x6c8000
0000000000058180	ldr	x0, [x8, #0x808] ; Objc class ref: bad class ref
0000000000058184	bl	_objc_msgSend$baseBundle
0000000000058188	mov	x29, x29
000000000005818c	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
0000000000058190	mov	x20, x0
0000000000058194	adrp	x2, 1625 ; 0x6b1000
0000000000058198	add	x2, x2, #0x78 ; Objc cfstring ref: @"bad cfstring ref"
000000000005819c	mov	x0, x21
00000000000581a0	mov	x3, x20
00000000000581a4	bl	"_objc_msgSend$initWithNibName:bundle:"
00000000000581a8	mov	x21, x0
00000000000581ac	mov	x0, x19
00000000000581b0	mov	x2, x21
00000000000581b4	bl	"_objc_msgSend$setContentViewController:"
00000000000581b8	mov	x0, x21
00000000000581bc	bl	0x575fd4 ; symbol stub for: _objc_release
00000000000581c0	mov	x0, x20
00000000000581c4	bl	0x575fd4 ; symbol stub for: _objc_release
00000000000581c8	adrp	x20, 1650 ; 0x6ca000
00000000000581cc	ldr	x5, [x20, #0xb38]
00000000000581d0	adrp	x3, 1625 ; 0x6b1000
00000000000581d4	add	x3, x3, #0x38 ; Objc cfstring ref: @"bad cfstring ref"
00000000000581d8	mov	x0, x19
00000000000581dc	mov	x2, x19
00000000000581e0	mov	x4, #0x0
00000000000581e4	bl	"_objc_msgSend$addObserver:forKeyPath:options:context:"
00000000000581e8	ldr	x5, [x20, #0xb38]
00000000000581ec	adrp	x3, 1625 ; 0x6b1000
00000000000581f0	add	x3, x3, #0x58 ; Objc cfstring ref: @"bad cfstring ref"
00000000000581f4	mov	x0, x19
00000000000581f8	mov	x2, x19
00000000000581fc	mov	x4, #0x0
0000000000058200	bl	"_objc_msgSend$addObserver:forKeyPath:options:context:"
0000000000058204	mov	x0, x19
0000000000058208	ldp	x29, x30, [sp, #0x20]
000000000005820c	ldp	x20, x19, [sp, #0x10]
0000000000058210	ldp	x22, x21, [sp], #0x30
0000000000058214	b	_objc_msgSend$resizeToFitContents
0000000000058218	mov	x19, x0
000000000005821c	mov	x0, x21
0000000000058220	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000058224	b	0x5822c
0000000000058228	mov	x19, x0
000000000005822c	mov	x0, x20
0000000000058230	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000058234	mov	x0, x19
0000000000058238	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
-[CDTemplateToolbarController windowDidLoad]:
000000000005823c	sub	sp, sp, #0x30
0000000000058240	stp	x20, x19, [sp, #0x10]
0000000000058244	stp	x29, x30, [sp, #0x20]
0000000000058248	add	x29, sp, #0x20
000000000005824c	mov	x19, x0
0000000000058250	adrp	x8, 1648 ; 0x6c8000
0000000000058254	ldr	x8, [x8, #0xc68] ; Objc class ref: bad class ref
0000000000058258	stp	x0, x8, [sp]
000000000005825c	adrp	x8, 1648 ; 0x6c8000
0000000000058260	ldr	x1, [x8, #0x668]
0000000000058264	mov	x0, sp
0000000000058268	bl	0x575f98 ; Objc message: _objc_msgSendSuper2
000000000005826c	mov	x0, x19
0000000000058270	bl	_objc_msgSend$synchronizeWindowTitleWithSourceTitle
0000000000058274	adrp	x8, 1648 ; 0x6c8000
0000000000058278	ldrsw	x8, [x8, #0xe58]
000000000005827c	ldr	x20, [x19, x8]
0000000000058280	mov	x0, x19
0000000000058284	bl	_objc_msgSend$contentViewController
0000000000058288	mov	x29, x29
000000000005828c	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
0000000000058290	mov	x19, x0
0000000000058294	mov	x2, x20
0000000000058298	bl	"_objc_msgSend$setRepresentedObject:"
000000000005829c	mov	x0, x19
00000000000582a0	bl	0x575fd4 ; symbol stub for: _objc_release
00000000000582a4	ldp	x29, x30, [sp, #0x20]
00000000000582a8	ldp	x20, x19, [sp, #0x10]
00000000000582ac	add	sp, sp, #0x30
00000000000582b0	ret
00000000000582b4	mov	x20, x0
00000000000582b8	mov	x0, x19
00000000000582bc	bl	0x575fd4 ; symbol stub for: _objc_release
00000000000582c0	mov	x0, x20
00000000000582c4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
-[CDTemplateToolbarController toolbarID]:
00000000000582c8	stp	x20, x19, [sp, #-0x20]!
00000000000582cc	stp	x29, x30, [sp, #0x10]
00000000000582d0	add	x29, sp, #0x10
00000000000582d4	adrp	x8, 1648 ; 0x6c8000
00000000000582d8	ldrsw	x8, [x8, #0xe54]
00000000000582dc	add	x0, x0, x8
00000000000582e0	bl	0x575f8c ; symbol stub for: _objc_loadWeakRetained
00000000000582e4	mov	x19, x0
00000000000582e8	bl	_objc_msgSend$identifier
00000000000582ec	mov	x29, x29
00000000000582f0	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000000582f4	mov	x20, x0
00000000000582f8	mov	x0, x19
00000000000582fc	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000058300	mov	x0, x20
0000000000058304	ldp	x29, x30, [sp, #0x10]
0000000000058308	ldp	x20, x19, [sp], #0x20
000000000005830c	b	0x575f14 ; symbol stub for: _objc_autoreleaseReturnValue
0000000000058310	mov	x20, x0
0000000000058314	mov	x0, x19
0000000000058318	bl	0x575fd4 ; symbol stub for: _objc_release
000000000005831c	mov	x0, x20
0000000000058320	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
-[CDTemplateToolbarController setSource:]:
0000000000058324	stp	x22, x21, [sp, #-0x30]!
0000000000058328	stp	x20, x19, [sp, #0x10]
000000000005832c	stp	x29, x30, [sp, #0x20]
0000000000058330	add	x29, sp, #0x20
0000000000058334	mov	x20, x2
0000000000058338	mov	x22, x0
000000000005833c	mov	x0, x2
0000000000058340	bl	0x575fe0 ; symbol stub for: _objc_retain
0000000000058344	mov	x19, x0
0000000000058348	adrp	x8, 1648 ; 0x6c8000
000000000005834c	ldrsw	x8, [x8, #0xe58]
0000000000058350	add	x21, x22, x8
0000000000058354	mov	x0, x21
0000000000058358	mov	x1, x20
000000000005835c	bl	0x576034 ; symbol stub for: _objc_storeStrong
0000000000058360	ldr	x21, [x21]
0000000000058364	mov	x0, x22
0000000000058368	bl	_objc_msgSend$contentViewController
000000000005836c	mov	x29, x29
0000000000058370	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
0000000000058374	mov	x20, x0
0000000000058378	mov	x2, x21
000000000005837c	bl	"_objc_msgSend$setRepresentedObject:"
0000000000058380	mov	x0, x20
0000000000058384	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000058388	mov	x0, x19
000000000005838c	ldp	x29, x30, [sp, #0x20]
0000000000058390	ldp	x20, x19, [sp, #0x10]
0000000000058394	ldp	x22, x21, [sp], #0x30
0000000000058398	b	0x575fd4 ; symbol stub for: _objc_release
000000000005839c	mov	x21, x0
00000000000583a0	mov	x0, x20
00000000000583a4	bl	0x575fd4 ; symbol stub for: _objc_release
; ... (truncated 213 instructions)
```

### `ChemicalPropertyValue::UpdateSelf()`

- **符号原名**：`__ZN21ChemicalPropertyValue10UpdateSelfEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：56 行

```asm
00000000004cb9bc	sub	sp, sp, #0xa0
00000000004cb9c0	stp	x20, x19, [sp, #0x80]
00000000004cb9c4	stp	x29, x30, [sp, #0x90]
00000000004cb9c8	add	x29, sp, #0x90
00000000004cb9cc	mov	x19, x0
00000000004cb9d0	adrp	x1, 329 ; 0x614000
00000000004cb9d4	add	x1, x1, #0xcff ; literal pool for: ""
00000000004cb9d8	add	x0, sp, #0x28
00000000004cb9dc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000004cb9e0	str	wzr, [sp]
00000000004cb9e4	str	xzr, [sp, #0x8]
00000000004cb9e8	strb	wzr, [sp, #0x10]
00000000004cb9ec	mov	x8, sp
00000000004cb9f0	add	x20, x8, #0x14
00000000004cb9f4	mov	x0, x20
00000000004cb9f8	mov	w1, #0x3
00000000004cb9fc	bl	__ZN7CDColorC1E11ColorMethod
00000000004cba00	sub	x0, x29, #0x20
00000000004cba04	mov	w1, #0x0
00000000004cba08	bl	__ZN7CDColorC1E11ColorMethod
00000000004cba0c	ldur	q0, [x29, #-0x20]
00000000004cba10	str	q0, [x20]
00000000004cba14	add	x0, sp, #0x40
00000000004cba18	add	x1, sp, #0x28
00000000004cba1c	mov	x2, sp
00000000004cba20	bl	__ZN17StyledCaptionTextC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERK19CaptionStyleElement
00000000004cba24	ldrsb	w8, [sp, #0x3f]
00000000004cba28	tbz	w8, #0x1f, 0x4cba34
00000000004cba2c	ldr	x0, [sp, #0x28]
00000000004cba30	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004cba34	add	x1, sp, #0x40
00000000004cba38	mov	x0, x19
00000000004cba3c	bl	__ZN21ChemicalPropertyValue16SetPropertyValueERK17StyledCaptionText
00000000004cba40	ldr	x0, [sp, #0x58]
00000000004cba44	cbz	x0, 0x4cba50
00000000004cba48	str	x0, [sp, #0x60]
00000000004cba4c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004cba50	ldrsb	w8, [sp, #0x57]
00000000004cba54	tbz	w8, #0x1f, 0x4cba60
00000000004cba58	ldr	x0, [sp, #0x40]
00000000004cba5c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004cba60	ldp	x29, x30, [sp, #0x90]
00000000004cba64	ldp	x20, x19, [sp, #0x80]
00000000004cba68	add	sp, sp, #0xa0
00000000004cba6c	ret
00000000004cba70	mov	x19, x0
00000000004cba74	add	x0, sp, #0x40
00000000004cba78	bl	__ZN17StyledCaptionTextD1Ev
00000000004cba7c	b	0x4cba94
00000000004cba80	mov	x19, x0
00000000004cba84	ldrsb	w8, [sp, #0x3f]
00000000004cba88	tbz	w8, #0x1f, 0x4cba94
00000000004cba8c	ldr	x0, [sp, #0x28]
00000000004cba90	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004cba94	mov	x0, x19
00000000004cba98	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `ChemicalPropertyValue::SetPropertyValue(StyledString<char> const&)`

- **符号原名**：`__ZN21ChemicalPropertyValue16SetPropertyValueERK12StyledStringIcE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：32 行

```asm
00000000004cb898	sub	sp, sp, #0x50
00000000004cb89c	stp	x20, x19, [sp, #0x30]
00000000004cb8a0	stp	x29, x30, [sp, #0x40]
00000000004cb8a4	add	x29, sp, #0x40
00000000004cb8a8	mov	x20, x1
00000000004cb8ac	mov	x19, x0
00000000004cb8b0	mov	x0, sp
00000000004cb8b4	bl	__ZN17StyledCaptionTextC1Ev
00000000004cb8b8	add	x1, x20, #0x8
00000000004cb8bc	add	x2, x20, #0x20
00000000004cb8c0	mov	x0, sp
00000000004cb8c4	bl	__ZN17StyledCaptionText14SetCaptionTextERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERKNS0_6vectorI19CaptionStyleElementNS4_ISA_EEEE
00000000004cb8c8	mov	x1, sp
00000000004cb8cc	mov	x0, x19
00000000004cb8d0	bl	__ZN21ChemicalPropertyValue16SetPropertyValueERK17StyledCaptionText
00000000004cb8d4	ldr	x0, [sp, #0x18]
00000000004cb8d8	cbz	x0, 0x4cb8e4
00000000004cb8dc	str	x0, [sp, #0x20]
00000000004cb8e0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004cb8e4	ldrsb	w8, [sp, #0x17]
00000000004cb8e8	tbz	w8, #0x1f, 0x4cb8f4
00000000004cb8ec	ldr	x0, [sp]
00000000004cb8f0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004cb8f4	ldp	x29, x30, [sp, #0x40]
00000000004cb8f8	ldp	x20, x19, [sp, #0x30]
00000000004cb8fc	add	sp, sp, #0x50
00000000004cb900	ret
00000000004cb904	mov	x19, x0
00000000004cb908	mov	x0, sp
00000000004cb90c	bl	__ZN17StyledCaptionTextD1Ev
00000000004cb910	mov	x0, x19
00000000004cb914	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `ChemicalPropertyValue::SetPropertyValue(StyledCaptionText const&)`

- **符号原名**：`__ZN21ChemicalPropertyValue16SetPropertyValueERK17StyledCaptionText`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：32 行

```asm
00000000004cb918	stp	x22, x21, [sp, #-0x30]!
00000000004cb91c	stp	x20, x19, [sp, #0x10]
00000000004cb920	stp	x29, x30, [sp, #0x20]
00000000004cb924	add	x29, sp, #0x20
00000000004cb928	mov	x20, x1
00000000004cb92c	mov	x19, x0
00000000004cb930	add	x21, x0, #0x10
00000000004cb934	mov	x0, x21
00000000004cb938	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000004cb93c	cmp	x21, x20
00000000004cb940	b.eq	0x4cb964
00000000004cb944	add	x0, x19, #0x28
00000000004cb948	ldp	x1, x2, [x20, #0x18]
00000000004cb94c	sub	x8, x2, x1
00000000004cb950	asr	x8, x8, #3
00000000004cb954	mov	x9, #-0x3333333333333334
00000000004cb958	movk	x9, #0xcccd
00000000004cb95c	mul	x3, x8, x9
00000000004cb960	bl	__ZNSt3__16vectorI19CaptionStyleElementNS_9allocatorIS1_EEE18__assign_with_sizeB8ue170006IPS1_S6_EEvT_T0_l
00000000004cb964	ldr	x0, [x19, #0x8]
00000000004cb968	cbz	x0, 0x4cb988
00000000004cb96c	ldr	x8, [x0]
00000000004cb970	ldr	x2, [x8, #0x10]
00000000004cb974	mov	x1, x19
00000000004cb978	ldp	x29, x30, [sp, #0x20]
00000000004cb97c	ldp	x20, x19, [sp, #0x10]
00000000004cb980	ldp	x22, x21, [sp], #0x30
00000000004cb984	br	x2
00000000004cb988	ldp	x29, x30, [sp, #0x20]
00000000004cb98c	ldp	x20, x19, [sp, #0x10]
00000000004cb990	ldp	x22, x21, [sp], #0x30
00000000004cb994	ret
```

### `ChemicalPropertyValue::~ChemicalPropertyValue()`

- **符号原名**：`__ZN21ChemicalPropertyValueD2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：26 行

```asm
00000000004cb820	stp	x20, x19, [sp, #-0x20]!
00000000004cb824	stp	x29, x30, [sp, #0x10]
00000000004cb828	add	x29, sp, #0x10
00000000004cb82c	mov	x19, x0
00000000004cb830	adrp	x8, 482 ; 0x6ad000
00000000004cb834	add	x8, x8, #0xa98
00000000004cb838	str	x8, [x0], #0x70
00000000004cb83c	bl	__ZNSt3__110shared_ptrI16MoleculeAnalyzerED2B8ue170006Ev
00000000004cb840	add	x0, x19, #0x60
00000000004cb844	bl	__ZNSt3__110shared_ptrI14CdSetSelectionED2B8ue170006Ev
00000000004cb848	ldrsb	w8, [x19, #0x57]
00000000004cb84c	tbz	w8, #0x1f, 0x4cb858
00000000004cb850	ldr	x0, [x19, #0x40]
00000000004cb854	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004cb858	ldr	x0, [x19, #0x28]
00000000004cb85c	cbz	x0, 0x4cb868
00000000004cb860	str	x0, [x19, #0x30]
00000000004cb864	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004cb868	ldrsb	w8, [x19, #0x27]
00000000004cb86c	tbz	w8, #0x1f, 0x4cb878
00000000004cb870	ldr	x0, [x19, #0x10]
00000000004cb874	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004cb878	mov	x0, x19
00000000004cb87c	ldp	x29, x30, [sp, #0x10]
00000000004cb880	ldp	x20, x19, [sp], #0x20
00000000004cb884	ret
```

### `ChemicalPropertyValue::GetDefaultCaptionStyle() const`

- **符号原名**：`__ZNK21ChemicalPropertyValue22GetDefaultCaptionStyleEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：20 行

```asm
00000000004cba9c	sub	sp, sp, #0x30
00000000004cbaa0	stp	x20, x19, [sp, #0x10]
00000000004cbaa4	stp	x29, x30, [sp, #0x20]
00000000004cbaa8	add	x29, sp, #0x20
00000000004cbaac	mov	x19, x8
00000000004cbab0	str	wzr, [x8]
00000000004cbab4	str	xzr, [x8, #0x8]
00000000004cbab8	strb	wzr, [x8, #0x10]
00000000004cbabc	add	x0, x8, #0x14
00000000004cbac0	mov	w1, #0x3
00000000004cbac4	bl	__ZN7CDColorC1E11ColorMethod
00000000004cbac8	mov	x0, sp
00000000004cbacc	mov	w1, #0x0
00000000004cbad0	bl	__ZN7CDColorC1E11ColorMethod
00000000004cbad4	ldr	q0, [sp]
00000000004cbad8	stur	q0, [x19, #0x14]
00000000004cbadc	ldp	x29, x30, [sp, #0x20]
00000000004cbae0	ldp	x20, x19, [sp, #0x10]
00000000004cbae4	add	sp, sp, #0x30
00000000004cbae8	ret
```

### `ChemicalPropertyValue::ChemicalPropertyValue()`

- **符号原名**：`__ZN21ChemicalPropertyValueC2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：18 行

```asm
00000000004cb7d8	stp	x20, x19, [sp, #-0x20]!
00000000004cb7dc	stp	x29, x30, [sp, #0x10]
00000000004cb7e0	add	x29, sp, #0x10
00000000004cb7e4	mov	x19, x0
00000000004cb7e8	adrp	x8, 482 ; 0x6ad000
00000000004cb7ec	add	x8, x8, #0xa98
00000000004cb7f0	stp	x8, xzr, [x0], #0x10
00000000004cb7f4	bl	__ZN17StyledCaptionTextC1Ev
00000000004cb7f8	stp	xzr, xzr, [x19, #0x40]
00000000004cb7fc	str	xzr, [x19, #0x50]
00000000004cb800	mov	w8, #0xbb3
00000000004cb804	str	w8, [x19, #0x58]
00000000004cb808	movi.2d	v0, #0000000000000000
00000000004cb80c	stp	q0, q0, [x19, #0x60]
00000000004cb810	mov	x0, x19
00000000004cb814	ldp	x29, x30, [sp, #0x10]
00000000004cb818	ldp	x20, x19, [sp], #0x20
00000000004cb81c	ret
```

