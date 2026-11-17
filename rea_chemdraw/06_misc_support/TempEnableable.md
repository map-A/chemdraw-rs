# 类反汇编规范：`TempEnableable`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：4

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `TempEnableable::~TempEnableable()` | 1 | Trivial/Inline |
| `TempEnableable::~TempEnableable()` | 5 | Medium |
| `TempEnableable::Enable(EnableStatus)` | 2 | Trivial/Inline |
| `TempEnableable::Select(SelectionStatus)` | 587 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `TempEnableable::Select(SelectionStatus)`

- **符号原名**：`__ZN14TempEnableable6SelectE15SelectionStatus`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：587 行

```asm
000000000009f590	str	w1, [x0, #0x14]
000000000009f594	ret
-[CDTemplateToolbarDocumentSource initWithTemplateWrapper:]:
000000000009f598	sub	sp, sp, #0x50
000000000009f59c	stp	x24, x23, [sp, #0x10]
000000000009f5a0	stp	x22, x21, [sp, #0x20]
000000000009f5a4	stp	x20, x19, [sp, #0x30]
000000000009f5a8	stp	x29, x30, [sp, #0x40]
000000000009f5ac	add	x29, sp, #0x40
000000000009f5b0	mov	x20, x0
000000000009f5b4	mov	x0, x2
000000000009f5b8	bl	0x575fe0 ; symbol stub for: _objc_retain
000000000009f5bc	mov	x19, x0
000000000009f5c0	adrp	x8, 1577 ; 0x6c8000
000000000009f5c4	ldr	x8, [x8, #0xc98] ; Objc class ref: bad class ref
000000000009f5c8	stp	x20, x8, [sp]
000000000009f5cc	adrp	x8, 1575 ; 0x6c6000
000000000009f5d0	ldr	x1, [x8, #0x18]
000000000009f5d4	mov	x20, #0x0
000000000009f5d8	mov	x0, sp
000000000009f5dc	bl	0x575f98 ; Objc message: _objc_msgSendSuper2
000000000009f5e0	mov	x20, x0
000000000009f5e4	cbz	x0, 0x9f6c4
000000000009f5e8	mov	x8, #-0x1
000000000009f5ec	str	x8, [x20, #0x18]
000000000009f5f0	add	x21, x0, #0x20
000000000009f5f4	mov	x0, x21
000000000009f5f8	mov	x1, x19
000000000009f5fc	bl	0x576040 ; symbol stub for: _objc_storeWeak
000000000009f600	adrp	x8, 1577 ; 0x6c8000
000000000009f604	ldr	x0, [x8, #0x780] ; Objc class ref: bad class ref
000000000009f608	bl	_objc_msgSend$sharedTemplateManager
000000000009f60c	mov	x29, x29
000000000009f610	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000009f614	mov	x22, x0
000000000009f618	bl	_objc_msgSend$templateToolSelection
000000000009f61c	mov	x29, x29
000000000009f620	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000009f624	mov	x23, x0
000000000009f628	mov	x0, x21
000000000009f62c	bl	0x575f8c ; symbol stub for: _objc_loadWeakRetained
000000000009f630	mov	x24, x0
000000000009f634	bl	0x575fd4 ; symbol stub for: _objc_release
000000000009f638	mov	x0, x23
000000000009f63c	bl	0x575fd4 ; symbol stub for: _objc_release
000000000009f640	mov	x0, x22
000000000009f644	bl	0x575fd4 ; symbol stub for: _objc_release
000000000009f648	cmp	x23, x24
000000000009f64c	b.ne	0x9f66c
000000000009f650	mov	x0, x21
000000000009f654	bl	0x575f8c ; symbol stub for: _objc_loadWeakRetained
000000000009f658	mov	x22, x0
000000000009f65c	bl	_objc_msgSend$selectedTemplateToolIndex
000000000009f660	str	x0, [x20, #0x18]
000000000009f664	mov	x0, x22
000000000009f668	bl	0x575fd4 ; symbol stub for: _objc_release
000000000009f66c	adrp	x21, 1579 ; 0x6ca000
000000000009f670	ldr	x5, [x21, #0xf60]
000000000009f674	adrp	x3, 1554 ; 0x6b1000
000000000009f678	add	x3, x3, #0x2f8 ; Objc cfstring ref: @"bad cfstring ref"
000000000009f67c	mov	x0, x20
000000000009f680	mov	x2, x20
000000000009f684	mov	x4, #0x0
000000000009f688	bl	"_objc_msgSend$addObserver:forKeyPath:options:context:"
000000000009f68c	ldr	x5, [x21, #0xf60]
000000000009f690	adrp	x3, 1554 ; 0x6b1000
000000000009f694	add	x3, x3, #0x318 ; Objc cfstring ref: @"bad cfstring ref"
000000000009f698	mov	x0, x20
000000000009f69c	mov	x2, x20
000000000009f6a0	mov	x4, #0x0
000000000009f6a4	bl	"_objc_msgSend$addObserver:forKeyPath:options:context:"
000000000009f6a8	ldr	x5, [x21, #0xf60]
000000000009f6ac	adrp	x3, 1554 ; 0x6b1000
000000000009f6b0	add	x3, x3, #0x338 ; Objc cfstring ref: @"bad cfstring ref"
000000000009f6b4	mov	x0, x20
000000000009f6b8	mov	x2, x20
000000000009f6bc	mov	x4, #0x0
000000000009f6c0	bl	"_objc_msgSend$addObserver:forKeyPath:options:context:"
000000000009f6c4	mov	x0, x19
000000000009f6c8	bl	0x575fd4 ; symbol stub for: _objc_release
000000000009f6cc	mov	x0, x20
000000000009f6d0	ldp	x29, x30, [sp, #0x40]
000000000009f6d4	ldp	x20, x19, [sp, #0x30]
000000000009f6d8	ldp	x22, x21, [sp, #0x20]
000000000009f6dc	ldp	x24, x23, [sp, #0x10]
000000000009f6e0	add	sp, sp, #0x50
000000000009f6e4	ret
000000000009f6e8	b	0x9f6ec
000000000009f6ec	mov	x21, x0
000000000009f6f0	mov	x0, x22
000000000009f6f4	bl	0x575fd4 ; symbol stub for: _objc_release
000000000009f6f8	b	0x9f700
000000000009f6fc	mov	x21, x0
000000000009f700	mov	x0, x19
000000000009f704	bl	0x575fd4 ; symbol stub for: _objc_release
000000000009f708	mov	x0, x20
000000000009f70c	bl	0x575fd4 ; symbol stub for: _objc_release
000000000009f710	mov	x0, x21
000000000009f714	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
-[CDTemplateToolbarDocumentSource dealloc]:
000000000009f718	sub	sp, sp, #0x40
000000000009f71c	stp	x20, x19, [sp, #0x20]
000000000009f720	stp	x29, x30, [sp, #0x30]
000000000009f724	add	x29, sp, #0x30
000000000009f728	mov	x19, x0
000000000009f72c	adrp	x3, 1554 ; 0x6b1000
000000000009f730	add	x3, x3, #0x2f8 ; Objc cfstring ref: @"bad cfstring ref"
000000000009f734	mov	x2, x0
000000000009f738	bl	"_objc_msgSend$removeObserver:forKeyPath:"
000000000009f73c	adrp	x3, 1554 ; 0x6b1000
000000000009f740	add	x3, x3, #0x318 ; Objc cfstring ref: @"bad cfstring ref"
000000000009f744	mov	x0, x19
000000000009f748	mov	x2, x19
000000000009f74c	bl	"_objc_msgSend$removeObserver:forKeyPath:"
000000000009f750	adrp	x3, 1554 ; 0x6b1000
000000000009f754	add	x3, x3, #0x338 ; Objc cfstring ref: @"bad cfstring ref"
000000000009f758	mov	x0, x19
000000000009f75c	mov	x2, x19
000000000009f760	bl	"_objc_msgSend$removeObserver:forKeyPath:"
000000000009f764	adrp	x8, 1577 ; 0x6c8000
000000000009f768	ldr	x8, [x8, #0xc98] ; Objc class ref: bad class ref
000000000009f76c	stp	x19, x8, [sp, #0x10]
000000000009f770	adrp	x8, 1574 ; 0x6c5000
000000000009f774	ldr	x1, [x8, #0x7a8]
000000000009f778	add	x0, sp, #0x10
000000000009f77c	bl	0x575f98 ; Objc message: _objc_msgSendSuper2
000000000009f780	ldp	x29, x30, [sp, #0x30]
000000000009f784	ldp	x20, x19, [sp, #0x20]
000000000009f788	add	sp, sp, #0x40
000000000009f78c	ret
000000000009f790	mov	x20, x0
000000000009f794	adrp	x8, 1577 ; 0x6c8000
000000000009f798	ldr	x8, [x8, #0xc98] ; Objc class ref: bad class ref
000000000009f79c	stp	x19, x8, [sp]
000000000009f7a0	adrp	x8, 1574 ; 0x6c5000
000000000009f7a4	ldr	x1, [x8, #0x7a8]
000000000009f7a8	mov	x0, sp
000000000009f7ac	bl	0x575f98 ; Objc message: _objc_msgSendSuper2
000000000009f7b0	mov	x0, x20
000000000009f7b4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
000000000009f7b8	bl	___clang_call_terminate
-[CDTemplateToolbarDocumentSource observeValueForKeyPath:ofObject:change:context:]:
000000000009f7bc	sub	sp, sp, #0x50
000000000009f7c0	stp	x24, x23, [sp, #0x10]
000000000009f7c4	stp	x22, x21, [sp, #0x20]
000000000009f7c8	stp	x20, x19, [sp, #0x30]
000000000009f7cc	stp	x29, x30, [sp, #0x40]
000000000009f7d0	add	x29, sp, #0x40
000000000009f7d4	mov	x23, x5
000000000009f7d8	mov	x21, x4
000000000009f7dc	mov	x20, x3
000000000009f7e0	mov	x22, x0
000000000009f7e4	mov	x0, x2
000000000009f7e8	bl	0x575fe0 ; symbol stub for: _objc_retain
000000000009f7ec	mov	x19, x0
000000000009f7f0	mov	x0, x20
000000000009f7f4	bl	0x575fe0 ; symbol stub for: _objc_retain
000000000009f7f8	mov	x20, x0
000000000009f7fc	mov	x0, x21
000000000009f800	bl	0x575fe0 ; symbol stub for: _objc_retain
000000000009f804	mov	x21, x0
000000000009f808	adrp	x8, 1579 ; 0x6ca000
000000000009f80c	ldr	x8, [x8, #0xf60]
000000000009f810	cmp	x8, x23
000000000009f814	b.eq	0x9f848
000000000009f818	adrp	x8, 1577 ; 0x6c8000
000000000009f81c	ldr	x8, [x8, #0xc98] ; Objc class ref: bad class ref
000000000009f820	stp	x22, x8, [sp]
000000000009f824	adrp	x8, 1575 ; 0x6c6000
000000000009f828	ldr	x1, [x8, #0xad0]
000000000009f82c	mov	x0, sp
000000000009f830	mov	x2, x19
000000000009f834	mov	x3, x20
000000000009f838	mov	x4, x21
000000000009f83c	mov	x5, x23
000000000009f840	bl	0x575f98 ; Objc message: _objc_msgSendSuper2
000000000009f844	b	0x9f87c
000000000009f848	add	x0, x22, #0x20
000000000009f84c	bl	0x575f8c ; symbol stub for: _objc_loadWeakRetained
000000000009f850	mov	x23, x0
000000000009f854	bl	_objc_msgSend$templateDocument
000000000009f858	mov	x29, x29
000000000009f85c	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000009f860	mov	x24, x0
000000000009f864	bl	0x575fd4 ; symbol stub for: _objc_release
000000000009f868	mov	x0, x23
000000000009f86c	bl	0x575fd4 ; symbol stub for: _objc_release
000000000009f870	cbz	x24, 0x9f87c
000000000009f874	mov	x0, x22
000000000009f878	bl	_objc_msgSend$updateFromTemplateDocument
000000000009f87c	mov	x0, x21
000000000009f880	bl	0x575fd4 ; symbol stub for: _objc_release
000000000009f884	mov	x0, x20
000000000009f888	bl	0x575fd4 ; symbol stub for: _objc_release
000000000009f88c	mov	x0, x19
000000000009f890	bl	0x575fd4 ; symbol stub for: _objc_release
000000000009f894	ldp	x29, x30, [sp, #0x40]
000000000009f898	ldp	x20, x19, [sp, #0x30]
000000000009f89c	ldp	x22, x21, [sp, #0x20]
000000000009f8a0	ldp	x24, x23, [sp, #0x10]
000000000009f8a4	add	sp, sp, #0x50
000000000009f8a8	ret
000000000009f8ac	mov	x22, x0
000000000009f8b0	mov	x0, x23
000000000009f8b4	bl	0x575fd4 ; symbol stub for: _objc_release
000000000009f8b8	b	0x9f8c0
000000000009f8bc	mov	x22, x0
000000000009f8c0	mov	x0, x21
000000000009f8c4	bl	0x575fd4 ; symbol stub for: _objc_release
000000000009f8c8	mov	x0, x20
000000000009f8cc	bl	0x575fd4 ; symbol stub for: _objc_release
000000000009f8d0	mov	x0, x19
000000000009f8d4	bl	0x575fd4 ; symbol stub for: _objc_release
000000000009f8d8	mov	x0, x22
000000000009f8dc	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
-[CDTemplateToolbarDocumentSource title]:
000000000009f8e0	stp	x20, x19, [sp, #-0x20]!
000000000009f8e4	stp	x29, x30, [sp, #0x10]
000000000009f8e8	add	x29, sp, #0x10
000000000009f8ec	add	x0, x0, #0x20
000000000009f8f0	bl	0x575f8c ; symbol stub for: _objc_loadWeakRetained
000000000009f8f4	mov	x19, x0
000000000009f8f8	bl	_objc_msgSend$templateName
000000000009f8fc	mov	x29, x29
000000000009f900	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000009f904	mov	x20, x0
000000000009f908	mov	x0, x19
000000000009f90c	bl	0x575fd4 ; symbol stub for: _objc_release
000000000009f910	mov	x0, x20
000000000009f914	ldp	x29, x30, [sp, #0x10]
000000000009f918	ldp	x20, x19, [sp], #0x20
000000000009f91c	b	0x575f14 ; symbol stub for: _objc_autoreleaseReturnValue
000000000009f920	mov	x20, x0
000000000009f924	mov	x0, x19
000000000009f928	bl	0x575fd4 ; symbol stub for: _objc_release
000000000009f92c	mov	x0, x20
000000000009f930	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
-[CDTemplateToolbarDocumentSource setSelectedPageIndex:]:
000000000009f934	stp	x22, x21, [sp, #-0x30]!
000000000009f938	stp	x20, x19, [sp, #0x10]
000000000009f93c	stp	x29, x30, [sp, #0x20]
000000000009f940	add	x29, sp, #0x20
000000000009f944	str	x2, [x0, #0x18]
000000000009f948	cmn	x2, #0x1
000000000009f94c	b.eq	0x9f9d4
000000000009f950	mov	x20, x2
000000000009f954	mov	x19, x0
000000000009f958	mov	w0, #0x9
000000000009f95c	mov	w1, #0x0
000000000009f960	mov	w2, #0x1
; ... (truncated 337 instructions)
```

### `TempEnableable::~TempEnableable()`

- **符号原名**：`__ZN14TempEnableableD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
000000000009f56c	stp	x29, x30, [sp, #-0x10]!
000000000009f570	mov	x29, sp
000000000009f574	bl	__ZN10EnableableD2Ev
000000000009f578	ldp	x29, x30, [sp], #0x10
000000000009f57c	b	0x5759a4 ; symbol stub for: __ZdlPv
```

