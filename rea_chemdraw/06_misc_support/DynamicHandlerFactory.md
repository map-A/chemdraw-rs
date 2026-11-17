# 类反汇编规范：`DynamicHandlerFactory`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：6

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `DynamicHandlerFactory::DynamicHandlerFactory(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, EnableStatus (*)(EnableVisitor*), SelectionResult (*)(EnableVisitor*, unsigned int, EnableStatus), bool (*)(boost::shared_ptr<AuxData> const&))` | 24 | Medium |
| `DynamicHandlerFactory::IsAuxDataValid(boost::shared_ptr<AuxData> const&) const` | 6 | Medium |
| `DynamicHandlerFactory::SIsFactoryAvailable(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, boost::shared_ptr<AuxData> const&)` | 19 | Medium |
| `DynamicHandlerFactory::SMakeHandler(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, unsigned int, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 819 | Complex |
| `DynamicHandlerFactory::~DynamicHandlerFactory()` | 1 | Trivial/Inline |
| `DynamicHandlerFactory::~DynamicHandlerFactory()` | 1 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `DynamicHandlerFactory::SMakeHandler(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, unsigned int, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN21DynamicHandlerFactory12SMakeHandlerERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEjS8_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：819 行

```asm
000000000033ada8	stp	x22, x21, [sp, #-0x30]!
000000000033adac	stp	x20, x19, [sp, #0x10]
000000000033adb0	stp	x29, x30, [sp, #0x20]
000000000033adb4	add	x29, sp, #0x20
000000000033adb8	mov	x19, x2
000000000033adbc	mov	x20, x1
000000000033adc0	mov	x21, x0
000000000033adc4	bl	__ZN12CommandStash8InstanceEv
000000000033adc8	mov	x1, x21
000000000033adcc	bl	__ZNK12CommandStash10GetFactoryERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000033add0	cbz	x0, 0x33adf4
000000000033add4	ldr	x8, [x0]
000000000033add8	ldr	x3, [x8, #0x10]
000000000033addc	mov	x1, x20
000000000033ade0	mov	x2, x19
000000000033ade4	ldp	x29, x30, [sp, #0x20]
000000000033ade8	ldp	x20, x19, [sp, #0x10]
000000000033adec	ldp	x22, x21, [sp], #0x30
000000000033adf0	br	x3
000000000033adf4	ldp	x29, x30, [sp, #0x20]
000000000033adf8	ldp	x20, x19, [sp, #0x10]
000000000033adfc	ldp	x22, x21, [sp], #0x30
000000000033ae00	ret
-[CDTemplateToolbarWidgetMenuItemViewController initWithTemplateWrapper:]:
000000000033ae04	sub	sp, sp, #0x40
000000000033ae08	stp	x22, x21, [sp, #0x10]
000000000033ae0c	stp	x20, x19, [sp, #0x20]
000000000033ae10	stp	x29, x30, [sp, #0x30]
000000000033ae14	add	x29, sp, #0x30
000000000033ae18	mov	x20, x2
000000000033ae1c	mov	x21, x0
000000000033ae20	mov	x0, x2
000000000033ae24	bl	0x575fe0 ; symbol stub for: _objc_retain
000000000033ae28	mov	x19, x0
000000000033ae2c	adrp	x8, 910 ; 0x6c8000
000000000033ae30	ldr	x0, [x8, #0x808] ; Objc class ref: bad class ref
000000000033ae34	bl	_objc_msgSend$baseBundle
000000000033ae38	mov	x29, x29
000000000033ae3c	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000033ae40	mov	x22, x0
000000000033ae44	adrp	x8, 910 ; 0x6c8000
000000000033ae48	ldr	x8, [x8, #0xd70] ; Objc class ref: bad class ref
000000000033ae4c	stp	x21, x8, [sp]
000000000033ae50	adrp	x8, 908 ; 0x6c6000
000000000033ae54	ldr	x1, [x8, #0x108]
000000000033ae58	adrp	x2, 889 ; 0x6b3000
000000000033ae5c	add	x2, x2, #0xdf8 ; Objc cfstring ref: @"bad cfstring ref"
000000000033ae60	mov	x0, sp
000000000033ae64	mov	x3, x22
000000000033ae68	bl	0x575f98 ; Objc message: _objc_msgSendSuper2
000000000033ae6c	mov	x21, x0
000000000033ae70	mov	x0, x22
000000000033ae74	bl	0x575fd4 ; symbol stub for: _objc_release
000000000033ae78	cbz	x21, 0x33ae90
000000000033ae7c	adrp	x8, 911 ; 0x6c9000
000000000033ae80	ldrsw	x8, [x8, #0x40]
000000000033ae84	add	x0, x21, x8
000000000033ae88	mov	x1, x20
000000000033ae8c	bl	0x576034 ; symbol stub for: _objc_storeStrong
000000000033ae90	mov	x0, x19
000000000033ae94	bl	0x575fd4 ; symbol stub for: _objc_release
000000000033ae98	mov	x0, x21
000000000033ae9c	ldp	x29, x30, [sp, #0x30]
000000000033aea0	ldp	x20, x19, [sp, #0x20]
000000000033aea4	ldp	x22, x21, [sp, #0x10]
000000000033aea8	add	sp, sp, #0x40
000000000033aeac	ret
000000000033aeb0	mov	x20, x0
000000000033aeb4	mov	x21, x22
000000000033aeb8	b	0x33aec0
000000000033aebc	mov	x20, x0
000000000033aec0	mov	x0, x21
000000000033aec4	bl	0x575fd4 ; symbol stub for: _objc_release
000000000033aec8	mov	x0, x19
000000000033aecc	bl	0x575fd4 ; symbol stub for: _objc_release
000000000033aed0	mov	x0, x20
000000000033aed4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
-[CDTemplateToolbarWidgetMenuItemViewController awakeFromNib]:
000000000033aed8	stp	x22, x21, [sp, #-0x30]!
000000000033aedc	stp	x20, x19, [sp, #0x10]
000000000033aee0	stp	x29, x30, [sp, #0x20]
000000000033aee4	add	x29, sp, #0x20
000000000033aee8	mov	x20, x0
000000000033aeec	adrp	x8, 910 ; 0x6c8000
000000000033aef0	ldr	x0, [x8, #0x800] ; Objc class ref: bad class ref
000000000033aef4	bl	0x575ed8 ; symbol stub for: _objc_alloc
000000000033aef8	mov	x21, x0
000000000033aefc	adrp	x8, 910 ; 0x6c8000
000000000033af00	ldr	x0, [x8, #0x808] ; Objc class ref: bad class ref
000000000033af04	bl	_objc_msgSend$baseBundle
000000000033af08	mov	x29, x29
000000000033af0c	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000033af10	mov	x19, x0
000000000033af14	adrp	x2, 887 ; 0x6b1000
000000000033af18	add	x2, x2, #0x78 ; Objc cfstring ref: @"bad cfstring ref"
000000000033af1c	mov	x0, x21
000000000033af20	mov	x3, x19
000000000033af24	bl	"_objc_msgSend$initWithNibName:bundle:"
000000000033af28	adrp	x8, 911 ; 0x6c9000
000000000033af2c	ldrsw	x21, [x8, #0x44]
000000000033af30	ldr	x8, [x20, x21]
000000000033af34	str	x0, [x20, x21]
000000000033af38	mov	x0, x8
000000000033af3c	bl	0x575fd4 ; symbol stub for: _objc_release
000000000033af40	mov	x0, x19
000000000033af44	bl	0x575fd4 ; symbol stub for: _objc_release
000000000033af48	adrp	x8, 911 ; 0x6c9000
000000000033af4c	ldrsw	x8, [x8, #0x48]
000000000033af50	add	x0, x20, x8
000000000033af54	bl	0x575f8c ; symbol stub for: _objc_loadWeakRetained
000000000033af58	mov	x19, x0
000000000033af5c	ldr	x0, [x20, x21]
000000000033af60	bl	_objc_msgSend$view
000000000033af64	mov	x29, x29
000000000033af68	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000033af6c	mov	x20, x0
000000000033af70	mov	x0, x19
000000000033af74	mov	x2, x20
000000000033af78	bl	"_objc_msgSend$addSubview:"
000000000033af7c	mov	x0, x20
000000000033af80	bl	0x575fd4 ; symbol stub for: _objc_release
000000000033af84	mov	x0, x19
000000000033af88	ldp	x29, x30, [sp, #0x20]
000000000033af8c	ldp	x20, x19, [sp, #0x10]
000000000033af90	ldp	x22, x21, [sp], #0x30
000000000033af94	b	0x575fd4 ; symbol stub for: _objc_release
000000000033af98	mov	x1, x20
000000000033af9c	mov	x20, x0
000000000033afa0	mov	x0, x1
000000000033afa4	bl	0x575fd4 ; symbol stub for: _objc_release
000000000033afa8	b	0x33afb4
000000000033afac	b	0x33afb0
000000000033afb0	mov	x20, x0
000000000033afb4	mov	x0, x19
000000000033afb8	bl	0x575fd4 ; symbol stub for: _objc_release
000000000033afbc	mov	x0, x20
000000000033afc0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
-[CDTemplateToolbarWidgetMenuItemViewController viewWillAppear]:
000000000033afc4	sub	sp, sp, #0x30
000000000033afc8	stp	x20, x19, [sp, #0x10]
000000000033afcc	stp	x29, x30, [sp, #0x20]
000000000033afd0	add	x29, sp, #0x20
000000000033afd4	mov	x19, x0
000000000033afd8	adrp	x8, 910 ; 0x6c8000
000000000033afdc	ldr	x8, [x8, #0xd70] ; Objc class ref: bad class ref
000000000033afe0	stp	x0, x8, [sp]
000000000033afe4	adrp	x8, 910 ; 0x6c8000
000000000033afe8	ldr	x1, [x8, #0x580]
000000000033afec	mov	x0, sp
000000000033aff0	bl	0x575f98 ; Objc message: _objc_msgSendSuper2
000000000033aff4	mov	x0, x19
000000000033aff8	bl	_objc_msgSend$source
000000000033affc	mov	x29, x29
000000000033b000	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000033b004	mov	x20, x0
000000000033b008	bl	0x575fd4 ; symbol stub for: _objc_release
000000000033b00c	cbnz	x20, 0x33b040
000000000033b010	adrp	x8, 910 ; 0x6c9000
000000000033b014	ldrsw	x8, [x8, #0x40]
000000000033b018	ldr	x0, [x19, x8]
000000000033b01c	bl	_objc_msgSend$toolbarSource
000000000033b020	mov	x29, x29
000000000033b024	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000033b028	mov	x20, x0
000000000033b02c	mov	x0, x19
000000000033b030	mov	x2, x20
000000000033b034	bl	"_objc_msgSend$setSource:"
000000000033b038	mov	x0, x20
000000000033b03c	bl	0x575fd4 ; symbol stub for: _objc_release
000000000033b040	mov	x0, x19
000000000033b044	bl	_objc_msgSend$source
000000000033b048	mov	x29, x29
000000000033b04c	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000033b050	mov	x20, x0
000000000033b054	bl	0x575fd4 ; symbol stub for: _objc_release
000000000033b058	cbz	x20, 0x33b080
000000000033b05c	adrp	x3, 888 ; 0x6b3000
000000000033b060	add	x3, x3, #0xe18 ; Objc cfstring ref: @"bad cfstring ref"
000000000033b064	mov	x0, x19
000000000033b068	mov	x2, x19
000000000033b06c	mov	x4, #0x0
000000000033b070	mov	x5, #0x0
000000000033b074	bl	"_objc_msgSend$addObserver:forKeyPath:options:context:"
000000000033b078	mov	x0, x19
000000000033b07c	bl	_objc_msgSend$resizeToFitContents
000000000033b080	mov	x0, x19
000000000033b084	bl	_objc_msgSend$source
000000000033b088	mov	x29, x29
000000000033b08c	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000033b090	mov	x20, x0
000000000033b094	adrp	x8, 910 ; 0x6c9000
000000000033b098	ldrsw	x8, [x8, #0x44]
000000000033b09c	ldr	x0, [x19, x8]
000000000033b0a0	bl	_objc_msgSend$view
000000000033b0a4	mov	x29, x29
000000000033b0a8	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000033b0ac	mov	x19, x0
000000000033b0b0	cmp	x20, #0x0
000000000033b0b4	cset	w2, eq
000000000033b0b8	bl	"_objc_msgSend$setHidden:"
000000000033b0bc	mov	x0, x19
000000000033b0c0	bl	0x575fd4 ; symbol stub for: _objc_release
000000000033b0c4	mov	x0, x20
000000000033b0c8	bl	0x575fd4 ; symbol stub for: _objc_release
000000000033b0cc	ldp	x29, x30, [sp, #0x20]
000000000033b0d0	ldp	x20, x19, [sp, #0x10]
000000000033b0d4	add	sp, sp, #0x30
000000000033b0d8	ret
000000000033b0dc	b	0x33b0f4
000000000033b0e0	mov	x1, x19
000000000033b0e4	mov	x19, x0
000000000033b0e8	mov	x0, x1
000000000033b0ec	bl	0x575fd4 ; symbol stub for: _objc_release
000000000033b0f0	b	0x33b0f8
000000000033b0f4	mov	x19, x0
000000000033b0f8	mov	x0, x20
000000000033b0fc	bl	0x575fd4 ; symbol stub for: _objc_release
000000000033b100	mov	x0, x19
000000000033b104	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
-[CDTemplateToolbarWidgetMenuItemViewController viewDidDisappear]:
000000000033b108	sub	sp, sp, #0x30
000000000033b10c	stp	x20, x19, [sp, #0x10]
000000000033b110	stp	x29, x30, [sp, #0x20]
000000000033b114	add	x29, sp, #0x20
000000000033b118	mov	x19, x0
000000000033b11c	bl	_objc_msgSend$source
000000000033b120	mov	x29, x29
000000000033b124	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000033b128	mov	x20, x0
000000000033b12c	bl	0x575fd4 ; symbol stub for: _objc_release
000000000033b130	cbz	x20, 0x33b148
000000000033b134	adrp	x3, 888 ; 0x6b3000
000000000033b138	add	x3, x3, #0xe18 ; Objc cfstring ref: @"bad cfstring ref"
000000000033b13c	mov	x0, x19
000000000033b140	mov	x2, x19
000000000033b144	bl	"_objc_msgSend$removeObserver:forKeyPath:"
000000000033b148	adrp	x8, 909 ; 0x6c8000
000000000033b14c	ldr	x8, [x8, #0xd70] ; Objc class ref: bad class ref
000000000033b150	stp	x19, x8, [sp]
000000000033b154	adrp	x8, 909 ; 0x6c8000
000000000033b158	ldr	x1, [x8, #0x568]
000000000033b15c	mov	x0, sp
000000000033b160	bl	0x575f98 ; Objc message: _objc_msgSendSuper2
000000000033b164	ldp	x29, x30, [sp, #0x20]
000000000033b168	ldp	x20, x19, [sp, #0x10]
000000000033b16c	add	sp, sp, #0x30
000000000033b170	ret
-[CDTemplateToolbarWidgetMenuItemViewController setSource:]:
000000000033b174	stp	x22, x21, [sp, #-0x30]!
000000000033b178	stp	x20, x19, [sp, #0x10]
; ... (truncated 569 instructions)
```

### `DynamicHandlerFactory::DynamicHandlerFactory(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, EnableStatus (*)(EnableVisitor*), SelectionResult (*)(EnableVisitor*, unsigned int, EnableStatus), bool (*)(boost::shared_ptr<AuxData> const&))`

- **符号原名**：`__ZN21DynamicHandlerFactoryC2ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEPF12EnableStatusP13EnableVisitorEPF15SelectionResultSB_jS9_EPFbRKN5boost10shared_ptrI7AuxDataEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：24 行

```asm
000000000033ace4	stp	x22, x21, [sp, #-0x30]!
000000000033ace8	stp	x20, x19, [sp, #0x10]
000000000033acec	stp	x29, x30, [sp, #0x20]
000000000033acf0	add	x29, sp, #0x20
000000000033acf4	mov	x19, x4
000000000033acf8	mov	x20, x1
000000000033acfc	mov	x21, x0
000000000033ad00	mov	x1, x2
000000000033ad04	mov	x2, x3
000000000033ad08	bl	__ZN13EnableHandlerC2EPF12EnableStatusP13EnableVisitorEPF15SelectionResultS2_jS0_E
000000000033ad0c	adrp	x8, 868 ; 0x69e000
000000000033ad10	add	x8, x8, #0x808
000000000033ad14	add	x8, x8, #0x10
000000000033ad18	str	x8, [x0]
000000000033ad1c	str	x19, [x0, #0x18]
000000000033ad20	bl	__ZN12CommandStash8InstanceEv
000000000033ad24	mov	x1, x20
000000000033ad28	mov	x2, x21
000000000033ad2c	bl	__ZN12CommandStash3AddERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEP21DynamicHandlerFactory
000000000033ad30	mov	x0, x21
000000000033ad34	ldp	x29, x30, [sp, #0x20]
000000000033ad38	ldp	x20, x19, [sp, #0x10]
000000000033ad3c	ldp	x22, x21, [sp], #0x30
000000000033ad40	ret
```

### `DynamicHandlerFactory::SIsFactoryAvailable(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, boost::shared_ptr<AuxData> const&)`

- **符号原名**：`__ZN21DynamicHandlerFactory19SIsFactoryAvailableERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERKN5boost10shared_ptrI7AuxDataEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：19 行

```asm
000000000033ad5c	stp	x20, x19, [sp, #-0x20]!
000000000033ad60	stp	x29, x30, [sp, #0x10]
000000000033ad64	add	x29, sp, #0x10
000000000033ad68	mov	x19, x1
000000000033ad6c	mov	x20, x0
000000000033ad70	bl	__ZN12CommandStash8InstanceEv
000000000033ad74	mov	x1, x20
000000000033ad78	bl	__ZNK12CommandStash10GetFactoryERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000033ad7c	cbz	x0, 0x33ad9c
000000000033ad80	ldr	x1, [x0, #0x18]
000000000033ad84	cbz	x1, 0x33ad98
000000000033ad88	mov	x0, x19
000000000033ad8c	ldp	x29, x30, [sp, #0x10]
000000000033ad90	ldp	x20, x19, [sp], #0x20
000000000033ad94	br	x1
000000000033ad98	mov	w0, #0x1
000000000033ad9c	ldp	x29, x30, [sp, #0x10]
000000000033ada0	ldp	x20, x19, [sp], #0x20
000000000033ada4	ret
```

### `DynamicHandlerFactory::IsAuxDataValid(boost::shared_ptr<AuxData> const&) const`

- **符号原名**：`__ZNK21DynamicHandlerFactory14IsAuxDataValidERKN5boost10shared_ptrI7AuxDataEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：6 行

```asm
000000000033ad44	ldr	x2, [x0, #0x18]
000000000033ad48	cbz	x2, 0x33ad54
000000000033ad4c	mov	x0, x1
000000000033ad50	br	x2
000000000033ad54	mov	w0, #0x1
000000000033ad58	ret
```

