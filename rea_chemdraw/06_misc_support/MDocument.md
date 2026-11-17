# 类反汇编规范：`MDocument`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：22

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `MDocument::MDocument(CDDocument*)` | 719 | Complex |
| `MDocument::MDocument(CDDocument*)` | 27 | Medium |
| `MDocument::~MDocument()` | 49 | Complex |
| `MDocument::~MDocument()` | 1 | Trivial/Inline |
| `MDocument::~MDocument()` | 5 | Medium |
| `MDocument::PushUndoStack()` | 51 | Complex |
| `MDocument::DoZoom(cs::PointTemplate3D<double> const&, double, bool)` | 112 | Complex |
| `MDocument::SetUndoLabel(int)` | 14 | Medium |
| `MDocument::CanPasteClipBoard(bool) const` | 337 | Complex |
| `MDocument::SetMySize()` | 56 | Complex |
| `MDocument::HandleEditingTitleChangedForPage(Page const&)` | 35 | Complex |
| `MDocument::GetDrawingPaneRect() const` | 85 | Complex |
| `MDocument::NotifySelectionChanged()` | 23 | Medium |
| `MDocument::NotifyContentChanged(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 23 | Medium |
| `MDocument::SelectWindow()` | 29 | Medium |
| `MDocument::GetUserVisibleTitle() const` | 23 | Medium |
| `MDocument::TrackRulerBox(cs::RectTemplate<int> const&) const` | 13 | Medium |
| `MDocument::CenterObjectsToViewPort(CdSelection const&)` | 100 | Complex |
| `MDocument::ScrollObjectsIntoView(CdSelection const&)` | 67 | Complex |
| `MDocument::IsMonomerEditorBased() const` | 19 | Medium |
| `MDocument::HasOpenSheetDialog() const` | 35 | Complex |
| `MDocument::Save()` | 48 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `MDocument::MDocument(CDDocument*)`

- **符号原名**：`__ZN9MDocumentC1EP10CDDocument`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：719 行

```asm
00000000001548d8	b	__ZN9MDocumentC2EP10CDDocument
-[CDDocument dealloc]:
00000000001548dc	sub	sp, sp, #0x40
00000000001548e0	stp	x20, x19, [sp, #0x20]
00000000001548e4	stp	x29, x30, [sp, #0x30]
00000000001548e8	add	x29, sp, #0x30
00000000001548ec	mov	x19, x0
00000000001548f0	bl	__ZN18DocumentController19GetSharedControllerEv
00000000001548f4	adrp	x8, 1396 ; 0x6c8000
00000000001548f8	ldrsw	x20, [x8, #0xf40]
00000000001548fc	ldr	x1, [x19, x20]
0000000000154900	bl	__ZN18DocumentController14RemoveDocumentEP11DocumentMac
0000000000154904	ldr	x0, [x19, x20]
0000000000154908	cbz	x0, 0x154918
000000000015490c	ldr	x8, [x0]
0000000000154910	ldr	x8, [x8, #0x8]
0000000000154914	blr	x8
0000000000154918	adrp	x8, 1396 ; 0x6c8000
000000000015491c	ldr	x8, [x8, #0xcf0] ; Objc class ref: bad class ref
0000000000154920	stp	x19, x8, [sp, #0x10]
0000000000154924	adrp	x8, 1393 ; 0x6c5000
0000000000154928	ldr	x1, [x8, #0x7a8]
000000000015492c	add	x0, sp, #0x10
0000000000154930	bl	0x575f98 ; Objc message: _objc_msgSendSuper2
0000000000154934	ldp	x29, x30, [sp, #0x30]
0000000000154938	ldp	x20, x19, [sp, #0x20]
000000000015493c	add	sp, sp, #0x40
0000000000154940	ret
0000000000154944	mov	x20, x0
0000000000154948	adrp	x8, 1396 ; 0x6c8000
000000000015494c	ldr	x8, [x8, #0xcf0] ; Objc class ref: bad class ref
0000000000154950	stp	x19, x8, [sp]
0000000000154954	adrp	x8, 1393 ; 0x6c5000
0000000000154958	ldr	x1, [x8, #0x7a8]
000000000015495c	mov	x0, sp
0000000000154960	bl	0x575f98 ; Objc message: _objc_msgSendSuper2
0000000000154964	mov	x0, x20
0000000000154968	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
000000000015496c	bl	___clang_call_terminate
-[CDDocument validateMenuItem:]:
0000000000154970	sub	sp, sp, #0x50
0000000000154974	stp	x24, x23, [sp, #0x10]
0000000000154978	stp	x22, x21, [sp, #0x20]
000000000015497c	stp	x20, x19, [sp, #0x30]
0000000000154980	stp	x29, x30, [sp, #0x40]
0000000000154984	add	x29, sp, #0x40
0000000000154988	mov	x20, x0
000000000015498c	mov	x0, x2
0000000000154990	bl	0x575fe0 ; symbol stub for: _objc_retain
0000000000154994	mov	x19, x0
0000000000154998	mov	x0, x20
000000000015499c	bl	_objc_msgSend$fileURL
00000000001549a0	mov	x29, x29
00000000001549a4	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000001549a8	mov	x21, x0
00000000001549ac	cbz	x0, 0x1549e0
00000000001549b0	mov	x0, x20
00000000001549b4	bl	_objc_msgSend$fileURL
00000000001549b8	mov	x29, x29
00000000001549bc	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000001549c0	mov	x22, x0
00000000001549c4	bl	_objc_msgSend$isFileURL
00000000001549c8	mov	x23, x0
00000000001549cc	mov	x0, x22
00000000001549d0	bl	0x575fd4 ; symbol stub for: _objc_release
00000000001549d4	mov	x0, x21
00000000001549d8	bl	0x575fd4 ; symbol stub for: _objc_release
00000000001549dc	tbz	w23, #0x0, 0x154a08
00000000001549e0	adrp	x8, 1396 ; 0x6c8000
00000000001549e4	ldr	x8, [x8, #0xcf0] ; Objc class ref: bad class ref
00000000001549e8	stp	x20, x8, [sp]
00000000001549ec	adrp	x8, 1396 ; 0x6c8000
00000000001549f0	ldr	x1, [x8, #0x4d8]
00000000001549f4	mov	x0, sp
00000000001549f8	mov	x2, x19
00000000001549fc	bl	0x575f98 ; Objc message: _objc_msgSendSuper2
0000000000154a00	mov	x20, x0
0000000000154a04	b	0x154a6c
0000000000154a08	mov	x0, x19
0000000000154a0c	bl	_objc_msgSend$action
0000000000154a10	adrp	x8, 1394 ; 0x6c6000
0000000000154a14	ldr	x8, [x8, #0xfa0]
0000000000154a18	cmp	x0, x8
0000000000154a1c	b.eq	0x154a68
0000000000154a20	mov	x0, x19
0000000000154a24	bl	_objc_msgSend$action
0000000000154a28	adrp	x8, 1394 ; 0x6c6000
0000000000154a2c	ldr	x8, [x8, #0x8e8]
0000000000154a30	cmp	x0, x8
0000000000154a34	b.eq	0x154a68
0000000000154a38	mov	x0, x19
0000000000154a3c	bl	_objc_msgSend$action
0000000000154a40	adrp	x8, 1395 ; 0x6c7000
0000000000154a44	ldr	x8, [x8, #0xb8]
0000000000154a48	cmp	x0, x8
0000000000154a4c	b.eq	0x154a68
0000000000154a50	mov	x0, x19
0000000000154a54	bl	_objc_msgSend$action
0000000000154a58	adrp	x8, 1393 ; 0x6c5000
0000000000154a5c	ldr	x8, [x8, #0x180]
0000000000154a60	cmp	x0, x8
0000000000154a64	b.ne	0x1549e0
0000000000154a68	mov	w20, #0x0
0000000000154a6c	mov	x0, x19
0000000000154a70	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000154a74	mov	x0, x20
0000000000154a78	ldp	x29, x30, [sp, #0x40]
0000000000154a7c	ldp	x20, x19, [sp, #0x30]
0000000000154a80	ldp	x22, x21, [sp, #0x20]
0000000000154a84	ldp	x24, x23, [sp, #0x10]
0000000000154a88	add	sp, sp, #0x50
0000000000154a8c	ret
0000000000154a90	mov	x20, x0
0000000000154a94	mov	x0, x22
0000000000154a98	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000154a9c	b	0x154aa4
0000000000154aa0	mov	x20, x0
0000000000154aa4	mov	x0, x21
0000000000154aa8	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000154aac	b	0x154ab4
0000000000154ab0	mov	x20, x0
0000000000154ab4	mov	x0, x19
0000000000154ab8	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000154abc	mov	x0, x20
0000000000154ac0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
-[CDDocument defaultDraftName]:
0000000000154ac4	sub	sp, sp, #0x30
0000000000154ac8	stp	x20, x19, [sp, #0x10]
0000000000154acc	stp	x29, x30, [sp, #0x20]
0000000000154ad0	add	x29, sp, #0x20
0000000000154ad4	mov	x19, x0
0000000000154ad8	bl	_objc_msgSend$documentModel
0000000000154adc	ldrb	w8, [x0, #0x2a7]
0000000000154ae0	sxtb	w9, w8
0000000000154ae4	ldr	x10, [x0, #0x298]
0000000000154ae8	cmp	w9, #0x0
0000000000154aec	csel	x8, x10, x8, lt
0000000000154af0	cbz	x8, 0x154b1c
0000000000154af4	adrp	x8, 1396 ; 0x6c8000
0000000000154af8	ldr	x20, [x8, #0x778] ; Objc class ref: bad class ref
0000000000154afc	mov	x0, x19
0000000000154b00	bl	_objc_msgSend$documentModel
0000000000154b04	add	x2, x0, #0x290
0000000000154b08	mov	x0, x20
0000000000154b0c	bl	"_objc_msgSend$stringWithStdUTF8String:"
0000000000154b10	mov	x29, x29
0000000000154b14	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
0000000000154b18	b	0x154b40
0000000000154b1c	adrp	x8, 1396 ; 0x6c8000
0000000000154b20	ldr	x8, [x8, #0xcf0] ; Objc class ref: bad class ref
0000000000154b24	stp	x19, x8, [sp]
0000000000154b28	adrp	x8, 1393 ; 0x6c5000
0000000000154b2c	ldr	x1, [x8, #0x7d8]
0000000000154b30	mov	x0, sp
0000000000154b34	bl	0x575f98 ; Objc message: _objc_msgSendSuper2
0000000000154b38	mov	x29, x29
0000000000154b3c	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
0000000000154b40	ldp	x29, x30, [sp, #0x20]
0000000000154b44	ldp	x20, x19, [sp, #0x10]
0000000000154b48	add	sp, sp, #0x30
0000000000154b4c	b	0x575f14 ; symbol stub for: _objc_autoreleaseReturnValue
-[CDDocument documentModel]:
0000000000154b50	adrp	x8, 1396 ; 0x6c8000
0000000000154b54	ldrsw	x8, [x8, #0xf40]
0000000000154b58	ldr	x0, [x0, x8]
0000000000154b5c	ret
-[CDDocument mainPage]:
0000000000154b60	adrp	x8, 1396 ; 0x6c8000
0000000000154b64	ldrsw	x8, [x8, #0xf40]
0000000000154b68	ldr	x0, [x0, x8]
0000000000154b6c	b	__ZN12DocumentBase11GetMainPageEv
-[CDDocument numberOfPages]:
0000000000154b70	adrp	x8, 1396 ; 0x6c8000
0000000000154b74	ldrsw	x8, [x8, #0xf40]
0000000000154b78	ldr	x8, [x0, x8]
0000000000154b7c	ldp	x8, x9, [x8, #0x188]
0000000000154b80	sub	x8, x9, x8
0000000000154b84	asr	x0, x8, #3
0000000000154b88	ret
-[CDDocument setSelectedPageIndex:]:
0000000000154b8c	sub	sp, sp, #0x50
0000000000154b90	stp	x24, x23, [sp, #0x10]
0000000000154b94	stp	x22, x21, [sp, #0x20]
0000000000154b98	stp	x20, x19, [sp, #0x30]
0000000000154b9c	stp	x29, x30, [sp, #0x40]
0000000000154ba0	add	x29, sp, #0x40
0000000000154ba4	mov	x19, x2
0000000000154ba8	mov	x20, x0
0000000000154bac	adrp	x8, 1396 ; 0x6c8000
0000000000154bb0	ldrsw	x23, [x8, #0xf40]
0000000000154bb4	ldr	x0, [x0, x23]
0000000000154bb8	ldp	x9, x8, [x0, #0x188]
0000000000154bbc	sub	x8, x8, x9
0000000000154bc0	cmp	x2, x8, asr #3
0000000000154bc4	b.hs	0x154be4
0000000000154bc8	mov	x1, x19
0000000000154bcc	ldp	x29, x30, [sp, #0x40]
0000000000154bd0	ldp	x20, x19, [sp, #0x30]
0000000000154bd4	ldp	x22, x21, [sp, #0x20]
0000000000154bd8	ldp	x24, x23, [sp, #0x10]
0000000000154bdc	add	sp, sp, #0x50
0000000000154be0	b	__ZN12DocumentBase10SetCurPageEi
0000000000154be4	mov	x21, x1
0000000000154be8	adrp	x8, 1396 ; 0x6c8000
0000000000154bec	ldr	x0, [x8, #0x860] ; Objc class ref: bad class ref
0000000000154bf0	bl	_objc_msgSend$currentHandler
0000000000154bf4	mov	x29, x29
0000000000154bf8	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
0000000000154bfc	mov	x22, x0
0000000000154c00	adrp	x8, 1374 ; 0x6b2000
0000000000154c04	add	x8, x8, #0x258 ; Objc cfstring ref: @"bad cfstring ref"
0000000000154c08	str	x8, [sp]
0000000000154c0c	adrp	x4, 1374 ; 0x6b2000
0000000000154c10	add	x4, x4, #0x238 ; Objc cfstring ref: @"bad cfstring ref"
0000000000154c14	adrp	x6, 1373 ; 0x6b1000
0000000000154c18	add	x6, x6, #0x4b8 ; Objc cfstring ref: @"bad cfstring ref"
0000000000154c1c	mov	x2, x21
0000000000154c20	mov	x3, x20
0000000000154c24	mov	w5, #0x12a
0000000000154c28	bl	"_objc_msgSend$handleFailureInMethod:object:file:lineNumber:description:"
0000000000154c2c	mov	x0, x22
0000000000154c30	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000154c34	ldr	x0, [x20, x23]
0000000000154c38	b	0x154bc8
0000000000154c3c	mov	x19, x0
0000000000154c40	mov	x0, x22
0000000000154c44	bl	0x575fd4 ; symbol stub for: _objc_release
0000000000154c48	mov	x0, x19
0000000000154c4c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
-[CDDocument selectedPageIndex]:
0000000000154c50	adrp	x8, 1396 ; 0x6c8000
0000000000154c54	ldrsw	x8, [x8, #0xf40]
0000000000154c58	ldr	x8, [x0, x8]
0000000000154c5c	ldrsw	x0, [x8, #0x2f8]
0000000000154c60	ret
-[CDDocument setNilValueForKey:]:
0000000000154c64	sub	sp, sp, #0x30
0000000000154c68	stp	x20, x19, [sp, #0x10]
0000000000154c6c	stp	x29, x30, [sp, #0x20]
0000000000154c70	add	x29, sp, #0x20
0000000000154c74	mov	x20, x0
0000000000154c78	mov	x0, x2
0000000000154c7c	bl	0x575fe0 ; symbol stub for: _objc_retain
0000000000154c80	mov	x19, x0
0000000000154c84	adrp	x2, 1374 ; 0x6b2000
0000000000154c88	add	x2, x2, #0x278 ; Objc cfstring ref: @"bad cfstring ref"
0000000000154c8c	bl	"_objc_msgSend$isEqualToString:"
0000000000154c90	tbnz	w0, #0x0, 0x154cb4
0000000000154c94	adrp	x8, 1396 ; 0x6c8000
0000000000154c98	ldr	x8, [x8, #0xcf0] ; Objc class ref: bad class ref
; ... (truncated 469 instructions)
```

### `MDocument::CanPasteClipBoard(bool) const`

- **符号原名**：`__ZNK9MDocument17CanPasteClipBoardEb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：337 行

```asm
000000000015c904	sub	sp, sp, #0xc0
000000000015c908	stp	x28, x27, [sp, #0x60]
000000000015c90c	stp	x26, x25, [sp, #0x70]
000000000015c910	stp	x24, x23, [sp, #0x80]
000000000015c914	stp	x22, x21, [sp, #0x90]
000000000015c918	stp	x20, x19, [sp, #0xa0]
000000000015c91c	stp	x29, x30, [sp, #0xb0]
000000000015c920	add	x29, sp, #0xb0
000000000015c924	mov	x20, x1
000000000015c928	mov	x19, x0
000000000015c92c	adrp	x8, 1310 ; 0x67a000
000000000015c930	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
000000000015c934	ldr	x8, [x8]
000000000015c938	str	x8, [sp, #0x58]
000000000015c93c	adrp	x8, 1396 ; 0x6d0000
000000000015c940	add	x8, x8, #0x6c0
000000000015c944	ldaprb	w8, [x8]
000000000015c948	tbz	w8, #0x0, 0x15cadc
000000000015c94c	adrp	x8, 1396 ; 0x6d0000
000000000015c950	add	x8, x8, #0x6d0
000000000015c954	ldaprb	w8, [x8]
000000000015c958	tbz	w8, #0x0, 0x15cb9c
000000000015c95c	add	x0, x19, #0x508
000000000015c960	bl	0x575f8c ; symbol stub for: _objc_loadWeakRetained
000000000015c964	mov	x21, x0
000000000015c968	bl	_objc_msgSend$activeTextEditor
000000000015c96c	mov	x22, x0
000000000015c970	mov	x0, x21
000000000015c974	bl	0x575fd4 ; symbol stub for: _objc_release
000000000015c978	cbz	x22, 0x15ca0c
000000000015c97c	mov	x0, x22
000000000015c980	bl	__ZNK6TerMac10GetTerViewEv
000000000015c984	mov	x29, x29
000000000015c988	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000015c98c	mov	x21, x0
000000000015c990	bl	_objc_msgSend$contentView
000000000015c994	mov	x29, x29
000000000015c998	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000015c99c	mov	x22, x0
000000000015c9a0	bl	_objc_msgSend$readablePasteboardTypes
000000000015c9a4	mov	x29, x29
000000000015c9a8	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000015c9ac	mov	x20, x0
000000000015c9b0	mov	x0, x22
000000000015c9b4	bl	0x575fd4 ; symbol stub for: _objc_release
000000000015c9b8	mov	x0, x21
000000000015c9bc	bl	0x575fd4 ; symbol stub for: _objc_release
000000000015c9c0	adrp	x8, 1388 ; 0x6c8000
000000000015c9c4	ldr	x0, [x8, #0x928] ; Objc class ref: bad class ref
000000000015c9c8	bl	_objc_msgSend$generalPasteboard
000000000015c9cc	mov	x29, x29
000000000015c9d0	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000015c9d4	mov	x21, x0
000000000015c9d8	mov	x2, x20
000000000015c9dc	bl	"_objc_msgSend$availableTypeFromArray:"
000000000015c9e0	mov	x29, x29
000000000015c9e4	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000015c9e8	mov	x19, x0
000000000015c9ec	bl	0x575fd4 ; symbol stub for: _objc_release
000000000015c9f0	cmp	x19, #0x0
000000000015c9f4	cset	w19, ne
000000000015c9f8	mov	x0, x21
000000000015c9fc	bl	0x575fd4 ; symbol stub for: _objc_release
000000000015ca00	mov	x0, x20
000000000015ca04	bl	0x575fd4 ; symbol stub for: _objc_release
000000000015ca08	b	0x15ca50
000000000015ca0c	adrp	x23, 1388 ; 0x6c8000
000000000015ca10	ldr	x0, [x23, #0x928] ; Objc class ref: bad class ref
000000000015ca14	bl	_objc_msgSend$generalPasteboard
000000000015ca18	mov	x29, x29
000000000015ca1c	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000015ca20	mov	x21, x0
000000000015ca24	adrp	x8, 1396 ; 0x6d0000
000000000015ca28	ldr	x2, [x8, #0x6b8]
000000000015ca2c	bl	"_objc_msgSend$availableTypeFromArray:"
000000000015ca30	mov	x29, x29
000000000015ca34	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000015ca38	mov	x22, x0
000000000015ca3c	bl	0x575fd4 ; symbol stub for: _objc_release
000000000015ca40	mov	x0, x21
000000000015ca44	bl	0x575fd4 ; symbol stub for: _objc_release
000000000015ca48	cbz	x22, 0x15ca8c
000000000015ca4c	mov	w19, #0x1
000000000015ca50	ldr	x8, [sp, #0x58]
000000000015ca54	adrp	x9, 1310 ; 0x67a000
000000000015ca58	ldr	x9, [x9, #0xd70] ; literal pool symbol address: ___stack_chk_guard
000000000015ca5c	ldr	x9, [x9]
000000000015ca60	cmp	x9, x8
000000000015ca64	b.ne	0x15cd24
000000000015ca68	mov	x0, x19
000000000015ca6c	ldp	x29, x30, [sp, #0xb0]
000000000015ca70	ldp	x20, x19, [sp, #0xa0]
000000000015ca74	ldp	x22, x21, [sp, #0x90]
000000000015ca78	ldp	x24, x23, [sp, #0x80]
000000000015ca7c	ldp	x26, x25, [sp, #0x70]
000000000015ca80	ldp	x28, x27, [sp, #0x60]
000000000015ca84	add	sp, sp, #0xc0
000000000015ca88	ret
000000000015ca8c	cbz	w20, 0x15caa8
000000000015ca90	mov	x0, x19
000000000015ca94	bl	__ZNK12DocumentBase10AllObjectsEv
000000000015ca98	bl	__ZNK11CdSelection19GetTitleBeingEditedEv
000000000015ca9c	cbz	x0, 0x15caa8
000000000015caa0	mov	w19, #0x0
000000000015caa4	b	0x15ca50
000000000015caa8	ldr	x0, [x23, #0x928]
000000000015caac	bl	_objc_msgSend$generalPasteboard
000000000015cab0	mov	x29, x29
000000000015cab4	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000015cab8	mov	x20, x0
000000000015cabc	adrp	x8, 1396 ; 0x6d0000
000000000015cac0	ldr	x2, [x8, #0x6c8]
000000000015cac4	bl	"_objc_msgSend$availableTypeFromArray:"
000000000015cac8	mov	x29, x29
000000000015cacc	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000015cad0	mov	x21, x0
000000000015cad4	mov	x19, x0
000000000015cad8	b	0x15c9f0
000000000015cadc	adrp	x0, 1396 ; 0x6d0000
000000000015cae0	add	x0, x0, #0x6c0
000000000015cae4	bl	0x575a34 ; symbol stub for: ___cxa_guard_acquire
000000000015cae8	cbz	w0, 0x15c94c
000000000015caec	adrp	x23, 1388 ; 0x6c8000
000000000015caf0	ldr	x0, [x23, #0x778] ; Objc class ref: bad class ref
000000000015caf4	mov	w2, #0x5854
000000000015caf8	movk	w2, #0x5445, lsl #16
000000000015cafc	bl	"_objc_msgSend$stringWithUTIFromOSType:"
000000000015cb00	mov	x29, x29
000000000015cb04	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000015cb08	mov	x21, x0
000000000015cb0c	str	x0, [sp, #0x40]
000000000015cb10	ldr	x0, [x23, #0x778]
000000000015cb14	mov	w2, #0x796c
000000000015cb18	movk	w2, #0x7374, lsl #16
000000000015cb1c	bl	"_objc_msgSend$stringWithUTIFromOSType:"
000000000015cb20	mov	x29, x29
000000000015cb24	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000015cb28	mov	x22, x0
000000000015cb2c	str	x0, [sp, #0x48]
000000000015cb30	ldr	x0, [x23, #0x778]
000000000015cb34	mov	w2, #0x4620
000000000015cb38	movk	w2, #0x5254, lsl #16
000000000015cb3c	bl	"_objc_msgSend$stringWithUTIFromOSType:"
000000000015cb40	mov	x29, x29
000000000015cb44	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000015cb48	mov	x23, x0
000000000015cb4c	str	x0, [sp, #0x50]
000000000015cb50	adrp	x8, 1388 ; 0x6c8000
000000000015cb54	ldr	x0, [x8, #0x7d0] ; Objc class ref: bad class ref
000000000015cb58	add	x2, sp, #0x40
000000000015cb5c	mov	w3, #0x3
000000000015cb60	bl	"_objc_msgSend$arrayWithObjects:count:"
000000000015cb64	mov	x29, x29
000000000015cb68	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000015cb6c	adrp	x8, 1396 ; 0x6d0000
000000000015cb70	str	x0, [x8, #0x6b8]
000000000015cb74	mov	x0, x23
000000000015cb78	bl	0x575fd4 ; symbol stub for: _objc_release
000000000015cb7c	mov	x0, x22
000000000015cb80	bl	0x575fd4 ; symbol stub for: _objc_release
000000000015cb84	mov	x0, x21
000000000015cb88	bl	0x575fd4 ; symbol stub for: _objc_release
000000000015cb8c	adrp	x0, 1396 ; 0x6d0000
000000000015cb90	add	x0, x0, #0x6c0
000000000015cb94	bl	0x575a40 ; symbol stub for: ___cxa_guard_release
000000000015cb98	b	0x15c94c
000000000015cb9c	adrp	x0, 1396 ; 0x6d0000
000000000015cba0	add	x0, x0, #0x6d0
000000000015cba4	bl	0x575a34 ; symbol stub for: ___cxa_guard_acquire
000000000015cba8	cbz	w0, 0x15c95c
000000000015cbac	adrp	x28, 1388 ; 0x6c8000
000000000015cbb0	ldr	x0, [x28, #0x778] ; Objc class ref: bad class ref
000000000015cbb4	mov	w2, #0x4354
000000000015cbb8	movk	w2, #0x5049, lsl #16
000000000015cbbc	bl	"_objc_msgSend$stringWithUTIFromOSType:"
000000000015cbc0	mov	x29, x29
000000000015cbc4	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000015cbc8	mov	x21, x0
000000000015cbcc	str	x0, [sp]
000000000015cbd0	ldr	x0, [x28, #0x778]
000000000015cbd4	mov	w2, #0x5255
000000000015cbd8	movk	w2, #0x5354, lsl #16
000000000015cbdc	bl	"_objc_msgSend$stringWithUTIFromOSType:"
000000000015cbe0	mov	x29, x29
000000000015cbe4	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000015cbe8	mov	x22, x0
000000000015cbec	str	x0, [sp, #0x8]
000000000015cbf0	ldr	x0, [x28, #0x778]
000000000015cbf4	mov	w2, #0x4946
000000000015cbf8	movk	w2, #0x4344, lsl #16
000000000015cbfc	bl	"_objc_msgSend$stringWithUTIFromOSType:"
000000000015cc00	mov	x29, x29
000000000015cc04	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000015cc08	mov	x23, x0
000000000015cc0c	str	x0, [sp, #0x10]
000000000015cc10	ldr	x0, [x28, #0x778]
000000000015cc14	mov	w2, #0x7343
000000000015cc18	movk	w2, #0x7377, lsl #16
000000000015cc1c	bl	"_objc_msgSend$stringWithUTIFromOSType:"
000000000015cc20	mov	x29, x29
000000000015cc24	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000015cc28	mov	x24, x0
000000000015cc2c	str	x0, [sp, #0x18]
000000000015cc30	ldr	x0, [x28, #0x778]
000000000015cc34	mov	w2, #0x7344
000000000015cc38	movk	w2, #0x7377, lsl #16
000000000015cc3c	bl	"_objc_msgSend$stringWithUTIFromOSType:"
000000000015cc40	mov	x29, x29
000000000015cc44	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000015cc48	mov	x25, x0
000000000015cc4c	str	x0, [sp, #0x20]
000000000015cc50	ldr	x0, [x28, #0x778]
000000000015cc54	mov	w2, #0x4620
000000000015cc58	movk	w2, #0x5044, lsl #16
000000000015cc5c	bl	"_objc_msgSend$stringWithUTIFromOSType:"
000000000015cc60	mov	x29, x29
000000000015cc64	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000015cc68	mov	x26, x0
000000000015cc6c	str	x0, [sp, #0x28]
000000000015cc70	ldr	x0, [x28, #0x778]
000000000015cc74	mov	w2, #0x4646
000000000015cc78	movk	w2, #0x5449, lsl #16
000000000015cc7c	bl	"_objc_msgSend$stringWithUTIFromOSType:"
000000000015cc80	mov	x29, x29
000000000015cc84	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000015cc88	mov	x27, x0
000000000015cc8c	str	x0, [sp, #0x30]
000000000015cc90	ldr	x0, [x28, #0x778]
000000000015cc94	mov	w2, #0x494c
000000000015cc98	movk	w2, #0x534d, lsl #16
000000000015cc9c	bl	"_objc_msgSend$stringWithUTIFromOSType:"
000000000015cca0	mov	x29, x29
000000000015cca4	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000015cca8	mov	x28, x0
000000000015ccac	str	x0, [sp, #0x38]
000000000015ccb0	adrp	x8, 1388 ; 0x6c8000
000000000015ccb4	ldr	x0, [x8, #0x7d0] ; Objc class ref: bad class ref
000000000015ccb8	mov	x2, sp
000000000015ccbc	mov	w3, #0x8
000000000015ccc0	bl	"_objc_msgSend$arrayWithObjects:count:"
000000000015ccc4	mov	x29, x29
000000000015ccc8	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000015cccc	adrp	x8, 1396 ; 0x6d0000
000000000015ccd0	str	x0, [x8, #0x6c8]
000000000015ccd4	mov	x0, x28
000000000015ccd8	bl	0x575fd4 ; symbol stub for: _objc_release
000000000015ccdc	mov	x0, x27
000000000015cce0	bl	0x575fd4 ; symbol stub for: _objc_release
000000000015cce4	mov	x0, x26
000000000015cce8	bl	0x575fd4 ; symbol stub for: _objc_release
; ... (truncated 87 instructions)
```

### `MDocument::DoZoom(cs::PointTemplate3D<double> const&, double, bool)`

- **符号原名**：`__ZN9MDocument6DoZoomERKN2cs15PointTemplate3DIdEEdb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：112 行

```asm
000000000015c70c	sub	sp, sp, #0x70
000000000015c710	stp	d9, d8, [sp, #0x20]
000000000015c714	stp	x24, x23, [sp, #0x30]
000000000015c718	stp	x22, x21, [sp, #0x40]
000000000015c71c	stp	x20, x19, [sp, #0x50]
000000000015c720	stp	x29, x30, [sp, #0x60]
000000000015c724	add	x29, sp, #0x60
000000000015c728	mov	x21, x2
000000000015c72c	fmov	d8, d0
000000000015c730	mov	x20, x1
000000000015c734	mov	x22, x0
000000000015c738	adrp	x8, 1310 ; 0x67a000
000000000015c73c	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
000000000015c740	ldr	x8, [x8]
000000000015c744	str	x8, [sp, #0x18]
000000000015c748	add	x19, x0, #0x508
000000000015c74c	mov	x0, x19
000000000015c750	bl	0x575f8c ; symbol stub for: _objc_loadWeakRetained
000000000015c754	mov	x23, x0
000000000015c758	adrp	x2, 1366 ; 0x6b2000
000000000015c75c	add	x2, x2, #0x858 ; Objc cfstring ref: @"bad cfstring ref"
000000000015c760	bl	"_objc_msgSend$willChangeValueForKey:"
000000000015c764	mov	x0, x23
000000000015c768	bl	0x575fd4 ; symbol stub for: _objc_release
000000000015c76c	mov	x0, x22
000000000015c770	mov	x1, x20
000000000015c774	fmov	d0, d8
000000000015c778	mov	x2, x21
000000000015c77c	bl	__ZN12DocumentBase6DoZoomERKN2cs15PointTemplate3DIdEEdb
000000000015c780	mov	x0, x19
000000000015c784	bl	0x575f8c ; symbol stub for: _objc_loadWeakRetained
000000000015c788	mov	x21, x0
000000000015c78c	adrp	x2, 1366 ; 0x6b2000
000000000015c790	add	x2, x2, #0x858 ; Objc cfstring ref: @"bad cfstring ref"
000000000015c794	bl	"_objc_msgSend$didChangeValueForKey:"
000000000015c798	mov	x0, x21
000000000015c79c	bl	0x575fd4 ; symbol stub for: _objc_release
000000000015c7a0	adrp	x8, 1366 ; 0x6b2000
000000000015c7a4	add	x8, x8, #0x1d8 ; Objc cfstring ref: @"bad cfstring ref"
000000000015c7a8	str	x8, [sp, #0x8]
000000000015c7ac	adrp	x8, 1388 ; 0x6c8000
000000000015c7b0	ldr	x0, [x8, #0x9e8] ; Objc class ref: bad class ref
000000000015c7b4	ldp	d0, d1, [x20]
000000000015c7b8	bl	"_objc_msgSend$valueWithPoint:"
000000000015c7bc	mov	x29, x29
000000000015c7c0	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000015c7c4	mov	x21, x0
000000000015c7c8	str	x0, [sp, #0x10]
000000000015c7cc	adrp	x8, 1388 ; 0x6c8000
000000000015c7d0	ldr	x0, [x8, #0x828] ; Objc class ref: bad class ref
000000000015c7d4	add	x2, sp, #0x10
000000000015c7d8	add	x3, sp, #0x8
000000000015c7dc	mov	w4, #0x1
000000000015c7e0	bl	"_objc_msgSend$dictionaryWithObjects:forKeys:count:"
000000000015c7e4	mov	x29, x29
000000000015c7e8	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000015c7ec	mov	x20, x0
000000000015c7f0	mov	x0, x21
000000000015c7f4	bl	0x575fd4 ; symbol stub for: _objc_release
000000000015c7f8	adrp	x8, 1388 ; 0x6c8000
000000000015c7fc	ldr	x0, [x8, #0x970] ; Objc class ref: bad class ref
000000000015c800	bl	_objc_msgSend$defaultCenter
000000000015c804	mov	x29, x29
000000000015c808	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000015c80c	mov	x21, x0
000000000015c810	mov	x0, x19
000000000015c814	bl	0x575f8c ; symbol stub for: _objc_loadWeakRetained
000000000015c818	mov	x22, x0
000000000015c81c	adrp	x2, 1366 ; 0x6b2000
000000000015c820	add	x2, x2, #0x1b8 ; Objc cfstring ref: @"bad cfstring ref"
000000000015c824	mov	x0, x21
000000000015c828	mov	x3, x22
000000000015c82c	mov	x4, x20
000000000015c830	bl	"_objc_msgSend$postNotificationName:object:userInfo:"
000000000015c834	mov	x0, x22
000000000015c838	bl	0x575fd4 ; symbol stub for: _objc_release
000000000015c83c	mov	x0, x21
000000000015c840	bl	0x575fd4 ; symbol stub for: _objc_release
000000000015c844	mov	x0, x20
000000000015c848	bl	0x575fd4 ; symbol stub for: _objc_release
000000000015c84c	ldr	x8, [sp, #0x18]
000000000015c850	adrp	x9, 1310 ; 0x67a000
000000000015c854	ldr	x9, [x9, #0xd70] ; literal pool symbol address: ___stack_chk_guard
000000000015c858	ldr	x9, [x9]
000000000015c85c	cmp	x9, x8
000000000015c860	b.ne	0x15c880
000000000015c864	ldp	x29, x30, [sp, #0x60]
000000000015c868	ldp	x20, x19, [sp, #0x50]
000000000015c86c	ldp	x22, x21, [sp, #0x40]
000000000015c870	ldp	x24, x23, [sp, #0x30]
000000000015c874	ldp	d9, d8, [sp, #0x20]
000000000015c878	add	sp, sp, #0x70
000000000015c87c	ret
000000000015c880	bl	0x575ac4 ; symbol stub for: ___stack_chk_fail
000000000015c884	mov	x19, x0
000000000015c888	mov	x0, x22
000000000015c88c	bl	0x575fd4 ; symbol stub for: _objc_release
000000000015c890	mov	x0, x21
000000000015c894	bl	0x575fd4 ; symbol stub for: _objc_release
000000000015c898	b	0x15c8a0
000000000015c89c	mov	x19, x0
000000000015c8a0	mov	x0, x20
000000000015c8a4	b	0x15c8c0
000000000015c8a8	b	0x15c8ac
000000000015c8ac	mov	x19, x0
000000000015c8b0	mov	x0, x21
000000000015c8b4	b	0x15c8c0
000000000015c8b8	mov	x19, x0
000000000015c8bc	mov	x0, x23
000000000015c8c0	bl	0x575fd4 ; symbol stub for: _objc_release
000000000015c8c4	mov	x0, x19
000000000015c8c8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `MDocument::CenterObjectsToViewPort(CdSelection const&)`

- **符号原名**：`__ZN9MDocument23CenterObjectsToViewPortERK11CdSelection`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：100 行

```asm
000000000015d2c4	sub	sp, sp, #0xd0
000000000015d2c8	stp	d15, d14, [sp, #0x60]
000000000015d2cc	stp	d13, d12, [sp, #0x70]
000000000015d2d0	stp	d11, d10, [sp, #0x80]
000000000015d2d4	stp	d9, d8, [sp, #0x90]
000000000015d2d8	stp	x22, x21, [sp, #0xa0]
000000000015d2dc	stp	x20, x19, [sp, #0xb0]
000000000015d2e0	stp	x29, x30, [sp, #0xc0]
000000000015d2e4	add	x29, sp, #0xc0
000000000015d2e8	mov	x20, x1
000000000015d2ec	mov	x21, x0
000000000015d2f0	adrp	x8, 1387 ; 0x6c8000
000000000015d2f4	ldr	x0, [x8, #0x9c0] ; Objc class ref: bad class ref
000000000015d2f8	mov	x2, x21
000000000015d2fc	bl	"_objc_msgSend$viewControllerForDocument:"
000000000015d300	mov	x29, x29
000000000015d304	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000015d308	mov	x19, x0
000000000015d30c	cbz	x0, 0x15d3f4
000000000015d310	mov	x0, x21
000000000015d314	bl	__ZN12DocumentBase11GetMainPageEv
000000000015d318	mov	x21, x0
000000000015d31c	add	x8, sp, #0x40
000000000015d320	mov	x0, x20
000000000015d324	bl	__ZNK11CdSelection23GetObjectsLogicalBoundsEv
000000000015d328	ldp	d12, d13, [sp, #0x40]
000000000015d32c	ldp	d14, d15, [sp, #0x50]
000000000015d330	mov	x0, x19
000000000015d334	bl	_objc_msgSend$documentView
000000000015d338	mov	x29, x29
000000000015d33c	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000015d340	mov	x22, x0
000000000015d344	bl	_objc_msgSend$visibleRect
000000000015d348	fmov	d8, d0
000000000015d34c	fmov	d10, d1
000000000015d350	fmov	d9, d2
000000000015d354	fmov	d11, d3
000000000015d358	mov	x0, x22
000000000015d35c	bl	0x575fd4 ; symbol stub for: _objc_release
000000000015d360	fcvtzs	w8, d10
000000000015d364	fcvtzs	w9, d8
000000000015d368	fadd	d0, d10, d11
000000000015d36c	fcvtzs	w10, d0
000000000015d370	fadd	d0, d8, d9
000000000015d374	fcvtzs	w11, d0
000000000015d378	stp	w8, w9, [sp, #0x30]
000000000015d37c	stp	w10, w11, [sp, #0x38]
000000000015d380	ldr	x0, [x21, #0x2b0]
000000000015d384	mov	x8, sp
000000000015d388	add	x1, sp, #0x30
000000000015d38c	bl	__ZNK8DocScale15CurToInternRectERKN2cs12RectTemplateIiEE
000000000015d390	fadd	d0, d13, d15
000000000015d394	fmov	d1, #0.50000000
000000000015d398	fmul	d0, d0, d1
000000000015d39c	fadd	d2, d12, d14
000000000015d3a0	fmul	d1, d2, d1
000000000015d3a4	ldp	d3, d2, [sp]
000000000015d3a8	ldp	d5, d4, [sp, #0x10]
000000000015d3ac	fadd	d2, d2, d4
000000000015d3b0	fmov	d4, #0.50000000
000000000015d3b4	fmul	d2, d2, d4
000000000015d3b8	fadd	d3, d3, d5
000000000015d3bc	fmul	d3, d3, d4
000000000015d3c0	mov	x8, #0x3ff0000000000000
000000000015d3c4	stp	x8, xzr, [sp]
000000000015d3c8	stp	xzr, x8, [sp, #0x10]
000000000015d3cc	fsub	d0, d2, d0
000000000015d3d0	fsub	d1, d3, d1
000000000015d3d4	movi	d2, #0000000000000000
000000000015d3d8	fadd	d0, d0, d2
000000000015d3dc	fadd	d1, d1, d2
000000000015d3e0	stp	d0, d1, [sp, #0x20]
000000000015d3e4	mov	x1, sp
000000000015d3e8	mov	x0, x20
000000000015d3ec	mov	w2, #0x1
000000000015d3f0	bl	__Z13MoveStructureRK11CdSelectionRKN2cs16MatrixTemplate2DIdEEb
000000000015d3f4	mov	x0, x19
000000000015d3f8	bl	0x575fd4 ; symbol stub for: _objc_release
000000000015d3fc	ldp	x29, x30, [sp, #0xc0]
000000000015d400	ldp	x20, x19, [sp, #0xb0]
000000000015d404	ldp	x22, x21, [sp, #0xa0]
000000000015d408	ldp	d9, d8, [sp, #0x90]
000000000015d40c	ldp	d11, d10, [sp, #0x80]
000000000015d410	ldp	d13, d12, [sp, #0x70]
000000000015d414	ldp	d15, d14, [sp, #0x60]
000000000015d418	add	sp, sp, #0xd0
000000000015d41c	ret
000000000015d420	b	0x15d440
000000000015d424	b	0x15d440
000000000015d428	mov	x20, x0
000000000015d42c	mov	x0, x22
000000000015d430	bl	0x575fd4 ; symbol stub for: _objc_release
000000000015d434	b	0x15d444
000000000015d438	b	0x15d440
000000000015d43c	b	0x15d440
000000000015d440	mov	x20, x0
000000000015d444	mov	x0, x19
000000000015d448	bl	0x575fd4 ; symbol stub for: _objc_release
000000000015d44c	mov	x0, x20
000000000015d450	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `MDocument::GetDrawingPaneRect() const`

- **符号原名**：`__ZNK9MDocument18GetDrawingPaneRectEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：85 行

```asm
000000000015cfb4	stp	d15, d14, [sp, #-0x70]!
000000000015cfb8	stp	d13, d12, [sp, #0x10]
000000000015cfbc	stp	d11, d10, [sp, #0x20]
000000000015cfc0	stp	d9, d8, [sp, #0x30]
000000000015cfc4	stp	x22, x21, [sp, #0x40]
000000000015cfc8	stp	x20, x19, [sp, #0x50]
000000000015cfcc	stp	x29, x30, [sp, #0x60]
000000000015cfd0	add	x29, sp, #0x60
000000000015cfd4	mov	x21, x0
000000000015cfd8	mov	x20, x8
000000000015cfdc	adrp	x8, 1388 ; 0x6c8000
000000000015cfe0	ldr	x0, [x8, #0x9c0] ; Objc class ref: bad class ref
000000000015cfe4	mov	x2, x21
000000000015cfe8	bl	"_objc_msgSend$viewControllerForDocument:"
000000000015cfec	mov	x29, x29
000000000015cff0	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000015cff4	mov	x19, x0
000000000015cff8	cbz	x0, 0x15d0a4
000000000015cffc	mov	x0, x19
000000000015d000	bl	_objc_msgSend$documentView
000000000015d004	mov	x29, x29
000000000015d008	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000015d00c	mov	x21, x0
000000000015d010	bl	_objc_msgSend$bounds
000000000015d014	fmov	d8, d0
000000000015d018	fmov	d9, d1
000000000015d01c	fmov	d10, d2
000000000015d020	fmov	d11, d3
000000000015d024	mov	x0, x21
000000000015d028	bl	0x575fd4 ; symbol stub for: _objc_release
000000000015d02c	mov	x0, x19
000000000015d030	bl	_objc_msgSend$documentView
000000000015d034	mov	x29, x29
000000000015d038	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000015d03c	mov	x21, x0
000000000015d040	bl	_objc_msgSend$visibleRect
000000000015d044	fmov	d12, d0
000000000015d048	fmov	d13, d1
000000000015d04c	fmov	d14, d2
000000000015d050	fmov	d15, d3
000000000015d054	mov	x0, x21
000000000015d058	bl	0x575fd4 ; symbol stub for: _objc_release
000000000015d05c	fmov	d0, d8
000000000015d060	fmov	d1, d9
000000000015d064	fmov	d2, d10
000000000015d068	fmov	d3, d11
000000000015d06c	fmov	d4, d12
000000000015d070	fmov	d5, d13
000000000015d074	fmov	d6, d14
000000000015d078	fmov	d7, d15
000000000015d07c	bl	0x573058 ; symbol stub for: _NSIntersectionRect
000000000015d080	fcvtzs	w8, d1
000000000015d084	fcvtzs	w9, d0
000000000015d088	fadd	d1, d1, d3
000000000015d08c	fcvtzs	w10, d1
000000000015d090	fadd	d0, d0, d2
000000000015d094	fcvtzs	w11, d0
000000000015d098	stp	w8, w9, [x20]
000000000015d09c	stp	w10, w11, [x20, #0x8]
000000000015d0a0	b	0x15d0b0
000000000015d0a4	mov	x8, x20
000000000015d0a8	mov	x0, x21
000000000015d0ac	bl	__ZNK12DocumentBase18GetDrawingPaneRectEv
000000000015d0b0	mov	x0, x19
000000000015d0b4	ldp	x29, x30, [sp, #0x60]
000000000015d0b8	ldp	x20, x19, [sp, #0x50]
000000000015d0bc	ldp	x22, x21, [sp, #0x40]
000000000015d0c0	ldp	d9, d8, [sp, #0x30]
000000000015d0c4	ldp	d11, d10, [sp, #0x20]
000000000015d0c8	ldp	d13, d12, [sp, #0x10]
000000000015d0cc	ldp	d15, d14, [sp], #0x70
000000000015d0d0	b	0x575fd4 ; symbol stub for: _objc_release
000000000015d0d4	b	0x15d0f4
000000000015d0d8	b	0x15d0f4
000000000015d0dc	b	0x15d0e4
000000000015d0e0	b	0x15d0f4
000000000015d0e4	mov	x20, x0
000000000015d0e8	mov	x0, x21
000000000015d0ec	bl	0x575fd4 ; symbol stub for: _objc_release
000000000015d0f0	b	0x15d0f8
000000000015d0f4	mov	x20, x0
000000000015d0f8	mov	x0, x19
000000000015d0fc	bl	0x575fd4 ; symbol stub for: _objc_release
000000000015d100	mov	x0, x20
000000000015d104	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `MDocument::ScrollObjectsIntoView(CdSelection const&)`

- **符号原名**：`__ZN9MDocument21ScrollObjectsIntoViewERK11CdSelection`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：67 行

```asm
000000000015d454	sub	sp, sp, #0x60
000000000015d458	stp	d11, d10, [sp, #0x10]
000000000015d45c	stp	d9, d8, [sp, #0x20]
000000000015d460	stp	x22, x21, [sp, #0x30]
000000000015d464	stp	x20, x19, [sp, #0x40]
000000000015d468	stp	x29, x30, [sp, #0x50]
000000000015d46c	add	x29, sp, #0x50
000000000015d470	mov	x19, x0
000000000015d474	mov	x8, sp
000000000015d478	mov	x0, x1
000000000015d47c	bl	__ZNK11CdSelection26GetObjectsCurLogicalBoundsEv
000000000015d480	ldr	w8, [sp, #0xc]
000000000015d484	ldr	w10, [sp, #0x4]
000000000015d488	cmp	w8, w10
000000000015d48c	b.eq	0x15d520
000000000015d490	ldr	w9, [sp, #0x8]
000000000015d494	ldr	w11, [sp]
000000000015d498	cmp	w9, w11
000000000015d49c	b.eq	0x15d520
000000000015d4a0	sub	w10, w10, #0x10
000000000015d4a4	sub	w11, w11, #0x10
000000000015d4a8	stp	w11, w10, [sp]
000000000015d4ac	add	w8, w8, #0x10
000000000015d4b0	add	w9, w9, #0x10
000000000015d4b4	stp	w9, w8, [sp, #0x8]
000000000015d4b8	mov	x0, sp
000000000015d4bc	bl	__ZN17CoreGraphicsUtils15CurRectToCGRectERKN2cs12RectTemplateIiEE
000000000015d4c0	fmov	d8, d0
000000000015d4c4	fmov	d9, d1
000000000015d4c8	fmov	d10, d2
000000000015d4cc	fmov	d11, d3
000000000015d4d0	adrp	x8, 1387 ; 0x6c8000
000000000015d4d4	ldr	x0, [x8, #0x9c0] ; Objc class ref: bad class ref
000000000015d4d8	mov	x2, x19
000000000015d4dc	bl	"_objc_msgSend$viewControllerForDocument:"
000000000015d4e0	mov	x29, x29
000000000015d4e4	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000015d4e8	mov	x19, x0
000000000015d4ec	bl	_objc_msgSend$documentView
000000000015d4f0	mov	x29, x29
000000000015d4f4	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000015d4f8	mov	x20, x0
000000000015d4fc	fmov	d0, d8
000000000015d500	fmov	d1, d9
000000000015d504	fmov	d2, d10
000000000015d508	fmov	d3, d11
000000000015d50c	bl	"_objc_msgSend$scrollRectToVisible:"
000000000015d510	mov	x0, x20
000000000015d514	bl	0x575fd4 ; symbol stub for: _objc_release
000000000015d518	mov	x0, x19
000000000015d51c	bl	0x575fd4 ; symbol stub for: _objc_release
000000000015d520	ldp	x29, x30, [sp, #0x50]
000000000015d524	ldp	x20, x19, [sp, #0x40]
000000000015d528	ldp	x22, x21, [sp, #0x30]
000000000015d52c	ldp	d9, d8, [sp, #0x20]
000000000015d530	ldp	d11, d10, [sp, #0x10]
000000000015d534	add	sp, sp, #0x60
000000000015d538	ret
000000000015d53c	mov	x21, x0
000000000015d540	mov	x0, x20
000000000015d544	bl	0x575fd4 ; symbol stub for: _objc_release
000000000015d548	b	0x15d550
000000000015d54c	mov	x21, x0
000000000015d550	mov	x0, x19
000000000015d554	bl	0x575fd4 ; symbol stub for: _objc_release
000000000015d558	mov	x0, x21
000000000015d55c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `MDocument::SetMySize()`

- **符号原名**：`__ZN9MDocument9SetMySizeEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：56 行

```asm
000000000015ce48	stp	x22, x21, [sp, #-0x30]!
000000000015ce4c	stp	x20, x19, [sp, #0x10]
000000000015ce50	stp	x29, x30, [sp, #0x20]
000000000015ce54	add	x29, sp, #0x20
000000000015ce58	add	x20, x0, #0x508
000000000015ce5c	mov	x0, x20
000000000015ce60	bl	0x575f8c ; symbol stub for: _objc_loadWeakRetained
000000000015ce64	mov	x19, x0
000000000015ce68	bl	_objc_msgSend$editorViewController
000000000015ce6c	mov	x29, x29
000000000015ce70	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000015ce74	mov	x21, x0
000000000015ce78	bl	0x575fd4 ; symbol stub for: _objc_release
000000000015ce7c	mov	x0, x19
000000000015ce80	bl	0x575fd4 ; symbol stub for: _objc_release
000000000015ce84	cbz	x21, 0x15cedc
000000000015ce88	mov	x0, x20
000000000015ce8c	bl	0x575f8c ; symbol stub for: _objc_loadWeakRetained
000000000015ce90	mov	x19, x0
000000000015ce94	bl	_objc_msgSend$editorViewController
000000000015ce98	mov	x29, x29
000000000015ce9c	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000015cea0	mov	x20, x0
000000000015cea4	bl	_objc_msgSend$documentView
000000000015cea8	mov	x29, x29
000000000015ceac	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000015ceb0	mov	x21, x0
000000000015ceb4	bl	_objc_msgSend$invalidateIntrinsicContentSize
000000000015ceb8	mov	x0, x21
000000000015cebc	bl	0x575fd4 ; symbol stub for: _objc_release
000000000015cec0	mov	x0, x20
000000000015cec4	bl	0x575fd4 ; symbol stub for: _objc_release
000000000015cec8	mov	x0, x19
000000000015cecc	ldp	x29, x30, [sp, #0x20]
000000000015ced0	ldp	x20, x19, [sp, #0x10]
000000000015ced4	ldp	x22, x21, [sp], #0x30
000000000015ced8	b	0x575fd4 ; symbol stub for: _objc_release
000000000015cedc	ldp	x29, x30, [sp, #0x20]
000000000015cee0	ldp	x20, x19, [sp, #0x10]
000000000015cee4	ldp	x22, x21, [sp], #0x30
000000000015cee8	ret
000000000015ceec	mov	x1, x21
000000000015cef0	mov	x21, x0
000000000015cef4	mov	x0, x1
000000000015cef8	bl	0x575fd4 ; symbol stub for: _objc_release
000000000015cefc	b	0x15cf04
000000000015cf00	mov	x21, x0
000000000015cf04	mov	x0, x20
000000000015cf08	bl	0x575fd4 ; symbol stub for: _objc_release
000000000015cf0c	b	0x15cf18
000000000015cf10	b	0x15cf14
000000000015cf14	mov	x21, x0
000000000015cf18	mov	x0, x19
000000000015cf1c	bl	0x575fd4 ; symbol stub for: _objc_release
000000000015cf20	mov	x0, x21
000000000015cf24	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `MDocument::PushUndoStack()`

- **符号原名**：`__ZN9MDocument13PushUndoStackEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：51 行

```asm
000000000015c640	stp	x22, x21, [sp, #-0x30]!
000000000015c644	stp	x20, x19, [sp, #0x10]
000000000015c648	stp	x29, x30, [sp, #0x20]
000000000015c64c	add	x29, sp, #0x20
000000000015c650	mov	x19, x0
000000000015c654	ldr	x20, [x0, #0xc8]
000000000015c658	bl	__ZN12DocumentBase13PushUndoStackEv
000000000015c65c	ldr	x8, [x19, #0xc8]
000000000015c660	cmp	x8, x20
000000000015c664	b.ls	0x15c6d4
000000000015c668	add	x21, x19, #0x508
000000000015c66c	mov	x0, x21
000000000015c670	bl	0x575f8c ; symbol stub for: _objc_loadWeakRetained
000000000015c674	mov	x20, x0
000000000015c678	bl	_objc_msgSend$undoManager
000000000015c67c	mov	x29, x29
000000000015c680	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000015c684	mov	x19, x0
000000000015c688	mov	x0, x20
000000000015c68c	bl	0x575fd4 ; symbol stub for: _objc_release
000000000015c690	cbz	x19, 0x15c6c0
000000000015c694	mov	x0, x21
000000000015c698	bl	0x575f8c ; symbol stub for: _objc_loadWeakRetained
000000000015c69c	mov	x20, x0
000000000015c6a0	adrp	x8, 1386 ; 0x6c6000
000000000015c6a4	ldr	x3, [x8, #0xc58]
000000000015c6a8	mov	x0, x19
000000000015c6ac	mov	x2, x20
000000000015c6b0	mov	x4, #0x0
000000000015c6b4	bl	"_objc_msgSend$registerUndoWithTarget:selector:object:"
000000000015c6b8	mov	x0, x20
000000000015c6bc	bl	0x575fd4 ; symbol stub for: _objc_release
000000000015c6c0	mov	x0, x19
000000000015c6c4	ldp	x29, x30, [sp, #0x20]
000000000015c6c8	ldp	x20, x19, [sp, #0x10]
000000000015c6cc	ldp	x22, x21, [sp], #0x30
000000000015c6d0	b	0x575fd4 ; symbol stub for: _objc_release
000000000015c6d4	ldp	x29, x30, [sp, #0x20]
000000000015c6d8	ldp	x20, x19, [sp, #0x10]
000000000015c6dc	ldp	x22, x21, [sp], #0x30
000000000015c6e0	ret
000000000015c6e4	mov	x21, x0
000000000015c6e8	mov	x0, x20
000000000015c6ec	bl	0x575fd4 ; symbol stub for: _objc_release
000000000015c6f0	mov	x20, x19
000000000015c6f4	b	0x15c6fc
000000000015c6f8	mov	x21, x0
000000000015c6fc	mov	x0, x20
000000000015c700	bl	0x575fd4 ; symbol stub for: _objc_release
000000000015c704	mov	x0, x21
000000000015c708	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `MDocument::~MDocument()`

- **符号原名**：`__ZN9MDocumentD2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：49 行

```asm
000000000015c564	stp	x22, x21, [sp, #-0x30]!
000000000015c568	stp	x20, x19, [sp, #0x10]
000000000015c56c	stp	x29, x30, [sp, #0x20]
000000000015c570	add	x29, sp, #0x20
000000000015c574	mov	x19, x0
000000000015c578	adrp	x8, 1322 ; 0x686000
000000000015c57c	add	x8, x8, #0x648
000000000015c580	str	x8, [x0]
000000000015c584	adrp	x8, 1388 ; 0x6c8000
000000000015c588	ldr	x0, [x8, #0x7b0] ; Objc class ref: bad class ref
000000000015c58c	bl	_objc_msgSend$sharedDocumentController
000000000015c590	mov	x29, x29
000000000015c594	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000015c598	mov	x20, x0
000000000015c59c	add	x21, x19, #0x508
000000000015c5a0	mov	x0, x21
000000000015c5a4	bl	0x575f8c ; symbol stub for: _objc_loadWeakRetained
000000000015c5a8	mov	x22, x0
000000000015c5ac	mov	x0, x20
000000000015c5b0	mov	x2, x22
000000000015c5b4	bl	"_objc_msgSend$removeDocument:"
000000000015c5b8	mov	x0, x22
000000000015c5bc	bl	0x575fd4 ; symbol stub for: _objc_release
000000000015c5c0	mov	x0, x20
000000000015c5c4	bl	0x575fd4 ; symbol stub for: _objc_release
000000000015c5c8	mov	x0, x21
000000000015c5cc	bl	0x575f44 ; symbol stub for: _objc_destroyWeak
000000000015c5d0	adrp	x8, 1358 ; 0x6aa000
000000000015c5d4	add	x8, x8, #0x518
000000000015c5d8	add	x8, x8, #0x10
000000000015c5dc	str	x8, [x19]
000000000015c5e0	add	x0, x19, #0x4e8
000000000015c5e4	ldr	x1, [x19, #0x4f0]
000000000015c5e8	bl	__ZNSt3__16__treeINS_4pairIP8CDObjectiEENS_4lessIS4_EENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
000000000015c5ec	add	x0, x19, #0x4d0
000000000015c5f0	ldr	x1, [x19, #0x4d8]
000000000015c5f4	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000015c5f8	adrp	x8, 1322 ; 0x686000
000000000015c5fc	add	x8, x8, #0x8c8
000000000015c600	add	x8, x8, #0x10
000000000015c604	str	x8, [x19, #0x4b8]
000000000015c608	add	x0, x19, #0x4c8
000000000015c60c	bl	__ZN5boost6detail12shared_countD2Ev
000000000015c610	mov	x0, x19
000000000015c614	ldp	x29, x30, [sp, #0x20]
000000000015c618	ldp	x20, x19, [sp, #0x10]
000000000015c61c	ldp	x22, x21, [sp], #0x30
000000000015c620	b	__ZN12DocumentBaseD2Ev
000000000015c624	bl	___clang_call_terminate
```

### `MDocument::Save()`

- **符号原名**：`__ZN9MDocument4SaveEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：48 行

```asm
000000000015d638	stp	x22, x21, [sp, #-0x30]!
000000000015d63c	stp	x20, x19, [sp, #0x10]
000000000015d640	stp	x29, x30, [sp, #0x20]
000000000015d644	add	x29, sp, #0x20
000000000015d648	mov	x20, x0
000000000015d64c	bl	__ZNK12DocumentBase7GetFileEv
000000000015d650	cbz	x0, 0x15d68c
000000000015d654	mov	x0, x20
000000000015d658	bl	__ZNK12DocumentBase7GetFileEv
000000000015d65c	bl	__ZNK6CwFile8GetNSURLEv
000000000015d660	mov	x29, x29
000000000015d664	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000015d668	mov	x19, x0
000000000015d66c	add	x0, x20, #0x508
000000000015d670	bl	0x575f8c ; symbol stub for: _objc_loadWeakRetained
000000000015d674	mov	x21, x0
000000000015d678	mov	x2, x19
000000000015d67c	bl	"_objc_msgSend$setFileURL:"
000000000015d680	mov	x0, x21
000000000015d684	bl	0x575fd4 ; symbol stub for: _objc_release
000000000015d688	b	0x15d6a0
000000000015d68c	add	x0, x20, #0x508
000000000015d690	bl	0x575f8c ; symbol stub for: _objc_loadWeakRetained
000000000015d694	mov	x19, x0
000000000015d698	mov	x2, #0x0
000000000015d69c	bl	"_objc_msgSend$setFileURL:"
000000000015d6a0	mov	x0, x19
000000000015d6a4	bl	0x575fd4 ; symbol stub for: _objc_release
000000000015d6a8	add	x0, x20, #0x508
000000000015d6ac	bl	0x575f8c ; symbol stub for: _objc_loadWeakRetained
000000000015d6b0	mov	x19, x0
000000000015d6b4	mov	x2, #0x0
000000000015d6b8	bl	"_objc_msgSend$saveDocument:"
000000000015d6bc	mov	x0, x19
000000000015d6c0	ldp	x29, x30, [sp, #0x20]
000000000015d6c4	ldp	x20, x19, [sp, #0x10]
000000000015d6c8	ldp	x22, x21, [sp], #0x30
000000000015d6cc	b	0x575fd4 ; symbol stub for: _objc_release
000000000015d6d0	b	0x15d6e4
000000000015d6d4	mov	x20, x0
000000000015d6d8	mov	x0, x21
000000000015d6dc	bl	0x575fd4 ; symbol stub for: _objc_release
000000000015d6e0	b	0x15d6e8
000000000015d6e4	mov	x20, x0
000000000015d6e8	mov	x0, x19
000000000015d6ec	bl	0x575fd4 ; symbol stub for: _objc_release
000000000015d6f0	mov	x0, x20
000000000015d6f4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `MDocument::HandleEditingTitleChangedForPage(Page const&)`

- **符号原名**：`__ZN9MDocument32HandleEditingTitleChangedForPageERK4Page`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：35 行

```asm
000000000015cf28	stp	x22, x21, [sp, #-0x30]!
000000000015cf2c	stp	x20, x19, [sp, #0x10]
000000000015cf30	stp	x29, x30, [sp, #0x20]
000000000015cf34	add	x29, sp, #0x20
000000000015cf38	mov	x21, x1
000000000015cf3c	mov	x22, x0
000000000015cf40	add	x20, x0, #0x508
000000000015cf44	mov	x0, x20
000000000015cf48	bl	0x575f8c ; symbol stub for: _objc_loadWeakRetained
000000000015cf4c	mov	x19, x0
000000000015cf50	adrp	x2, 1366 ; 0x6b2000
000000000015cf54	add	x2, x2, #0x878 ; Objc cfstring ref: @"bad cfstring ref"
000000000015cf58	bl	"_objc_msgSend$willChangeValueForKey:"
000000000015cf5c	mov	x0, x19
000000000015cf60	bl	0x575fd4 ; symbol stub for: _objc_release
000000000015cf64	mov	x0, x22
000000000015cf68	mov	x1, x21
000000000015cf6c	bl	__ZN12DocumentBase32HandleEditingTitleChangedForPageERK4Page
000000000015cf70	mov	x0, x20
000000000015cf74	bl	0x575f8c ; symbol stub for: _objc_loadWeakRetained
000000000015cf78	mov	x19, x0
000000000015cf7c	adrp	x2, 1366 ; 0x6b2000
000000000015cf80	add	x2, x2, #0x878 ; Objc cfstring ref: @"bad cfstring ref"
000000000015cf84	bl	"_objc_msgSend$didChangeValueForKey:"
000000000015cf88	mov	x0, x19
000000000015cf8c	ldp	x29, x30, [sp, #0x20]
000000000015cf90	ldp	x20, x19, [sp, #0x10]
000000000015cf94	ldp	x22, x21, [sp], #0x30
000000000015cf98	b	0x575fd4 ; symbol stub for: _objc_release
000000000015cf9c	b	0x15cfa0
000000000015cfa0	mov	x20, x0
000000000015cfa4	mov	x0, x19
000000000015cfa8	bl	0x575fd4 ; symbol stub for: _objc_release
000000000015cfac	mov	x0, x20
000000000015cfb0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `MDocument::HasOpenSheetDialog() const`

- **符号原名**：`__ZNK9MDocument18HasOpenSheetDialogEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：35 行

```asm
000000000015d5ac	stp	x22, x21, [sp, #-0x30]!
000000000015d5b0	stp	x20, x19, [sp, #0x10]
000000000015d5b4	stp	x29, x30, [sp, #0x20]
000000000015d5b8	add	x29, sp, #0x20
000000000015d5bc	add	x0, x0, #0x508
000000000015d5c0	bl	0x575f8c ; symbol stub for: _objc_loadWeakRetained
000000000015d5c4	mov	x19, x0
000000000015d5c8	bl	_objc_msgSend$windowForSheet
000000000015d5cc	mov	x29, x29
000000000015d5d0	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000015d5d4	mov	x20, x0
000000000015d5d8	bl	_objc_msgSend$attachedSheet
000000000015d5dc	mov	x29, x29
000000000015d5e0	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000015d5e4	cmp	x0, #0x0
000000000015d5e8	cset	w21, ne
000000000015d5ec	bl	0x575fd4 ; symbol stub for: _objc_release
000000000015d5f0	mov	x0, x20
000000000015d5f4	bl	0x575fd4 ; symbol stub for: _objc_release
000000000015d5f8	mov	x0, x19
000000000015d5fc	bl	0x575fd4 ; symbol stub for: _objc_release
000000000015d600	mov	x0, x21
000000000015d604	ldp	x29, x30, [sp, #0x20]
000000000015d608	ldp	x20, x19, [sp, #0x10]
000000000015d60c	ldp	x22, x21, [sp], #0x30
000000000015d610	ret
000000000015d614	mov	x21, x0
000000000015d618	mov	x0, x20
000000000015d61c	bl	0x575fd4 ; symbol stub for: _objc_release
000000000015d620	b	0x15d628
000000000015d624	mov	x21, x0
000000000015d628	mov	x0, x19
000000000015d62c	bl	0x575fd4 ; symbol stub for: _objc_release
000000000015d630	mov	x0, x21
000000000015d634	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `MDocument::SelectWindow()`

- **符号原名**：`__ZN9MDocument12SelectWindowEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：29 行

```asm
000000000015d1c0	stp	x22, x21, [sp, #-0x30]!
000000000015d1c4	stp	x20, x19, [sp, #0x10]
000000000015d1c8	stp	x29, x30, [sp, #0x20]
000000000015d1cc	add	x29, sp, #0x20
000000000015d1d0	add	x0, x0, #0x508
000000000015d1d4	bl	0x575f8c ; symbol stub for: _objc_loadWeakRetained
000000000015d1d8	mov	x19, x0
000000000015d1dc	bl	_objc_msgSend$windowForSheet
000000000015d1e0	mov	x29, x29
000000000015d1e4	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000015d1e8	mov	x20, x0
000000000015d1ec	mov	x2, #0x0
000000000015d1f0	bl	"_objc_msgSend$deminiaturize:"
000000000015d1f4	mov	x0, x20
000000000015d1f8	bl	0x575fd4 ; symbol stub for: _objc_release
000000000015d1fc	mov	x0, x19
000000000015d200	ldp	x29, x30, [sp, #0x20]
000000000015d204	ldp	x20, x19, [sp, #0x10]
000000000015d208	ldp	x22, x21, [sp], #0x30
000000000015d20c	b	0x575fd4 ; symbol stub for: _objc_release
000000000015d210	mov	x21, x0
000000000015d214	mov	x0, x20
000000000015d218	bl	0x575fd4 ; symbol stub for: _objc_release
000000000015d21c	b	0x15d224
000000000015d220	mov	x21, x0
000000000015d224	mov	x0, x19
000000000015d228	bl	0x575fd4 ; symbol stub for: _objc_release
000000000015d22c	mov	x0, x21
000000000015d230	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `MDocument::MDocument(CDDocument*)`

- **符号原名**：`__ZN9MDocumentC2EP10CDDocument`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：27 行

```asm
000000000015c4f8	stp	x20, x19, [sp, #-0x20]!
000000000015c4fc	stp	x29, x30, [sp, #0x10]
000000000015c500	add	x29, sp, #0x10
000000000015c504	mov	x19, x0
000000000015c508	mov	x0, x1
000000000015c50c	bl	0x575fe0 ; symbol stub for: _objc_retain
000000000015c510	mov	x20, x0
000000000015c514	mov	x0, x19
000000000015c518	mov	w1, #0x0
000000000015c51c	bl	__ZN11DocumentMacC2E11DocViewType
000000000015c520	adrp	x8, 1322 ; 0x686000
000000000015c524	add	x8, x8, #0x648
000000000015c528	str	x8, [x19]
000000000015c52c	add	x0, x19, #0x508
000000000015c530	mov	x1, x20
000000000015c534	bl	0x575f80 ; symbol stub for: _objc_initWeak
000000000015c538	mov	x0, x20
000000000015c53c	bl	0x575fd4 ; symbol stub for: _objc_release
000000000015c540	mov	x0, x19
000000000015c544	ldp	x29, x30, [sp, #0x10]
000000000015c548	ldp	x20, x19, [sp], #0x20
000000000015c54c	ret
000000000015c550	mov	x19, x0
000000000015c554	mov	x0, x20
000000000015c558	bl	0x575fd4 ; symbol stub for: _objc_release
000000000015c55c	mov	x0, x19
000000000015c560	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `MDocument::NotifySelectionChanged()`

- **符号原名**：`__ZN9MDocument22NotifySelectionChangedEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：23 行

```asm
000000000015d108	stp	x20, x19, [sp, #-0x20]!
000000000015d10c	stp	x29, x30, [sp, #0x10]
000000000015d110	add	x29, sp, #0x10
000000000015d114	bl	__ZN15DocumentDesktop22NotifySelectionChangedEv
000000000015d118	adrp	x8, 1387 ; 0x6c8000
000000000015d11c	ldr	x0, [x8, #0x970] ; Objc class ref: bad class ref
000000000015d120	bl	_objc_msgSend$defaultCenter
000000000015d124	mov	x29, x29
000000000015d128	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000015d12c	mov	x19, x0
000000000015d130	adrp	x2, 1365 ; 0x6b2000
000000000015d134	add	x2, x2, #0x218 ; Objc cfstring ref: @"bad cfstring ref"
000000000015d138	mov	x3, #0x0
000000000015d13c	bl	"_objc_msgSend$postNotificationName:object:"
000000000015d140	mov	x0, x19
000000000015d144	ldp	x29, x30, [sp, #0x10]
000000000015d148	ldp	x20, x19, [sp], #0x20
000000000015d14c	b	0x575fd4 ; symbol stub for: _objc_release
000000000015d150	mov	x20, x0
000000000015d154	mov	x0, x19
000000000015d158	bl	0x575fd4 ; symbol stub for: _objc_release
000000000015d15c	mov	x0, x20
000000000015d160	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `MDocument::NotifyContentChanged(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN9MDocument20NotifyContentChangedERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：23 行

```asm
000000000015d164	stp	x20, x19, [sp, #-0x20]!
000000000015d168	stp	x29, x30, [sp, #0x10]
000000000015d16c	add	x29, sp, #0x10
000000000015d170	bl	__ZN12DocumentBase20NotifyContentChangedERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
000000000015d174	adrp	x8, 1387 ; 0x6c8000
000000000015d178	ldr	x0, [x8, #0x970] ; Objc class ref: bad class ref
000000000015d17c	bl	_objc_msgSend$defaultCenter
000000000015d180	mov	x29, x29
000000000015d184	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000015d188	mov	x19, x0
000000000015d18c	adrp	x2, 1365 ; 0x6b2000
000000000015d190	add	x2, x2, #0x1f8 ; Objc cfstring ref: @"bad cfstring ref"
000000000015d194	mov	x3, #0x0
000000000015d198	bl	"_objc_msgSend$postNotificationName:object:"
000000000015d19c	mov	x0, x19
000000000015d1a0	ldp	x29, x30, [sp, #0x10]
000000000015d1a4	ldp	x20, x19, [sp], #0x20
000000000015d1a8	b	0x575fd4 ; symbol stub for: _objc_release
000000000015d1ac	mov	x20, x0
000000000015d1b0	mov	x0, x19
000000000015d1b4	bl	0x575fd4 ; symbol stub for: _objc_release
000000000015d1b8	mov	x0, x20
000000000015d1bc	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `MDocument::GetUserVisibleTitle() const`

- **符号原名**：`__ZNK9MDocument19GetUserVisibleTitleEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：23 行

```asm
000000000015d234	stp	x20, x19, [sp, #-0x20]!
000000000015d238	stp	x29, x30, [sp, #0x10]
000000000015d23c	add	x29, sp, #0x10
000000000015d240	add	x0, x0, #0x508
000000000015d244	bl	0x575f8c ; symbol stub for: _objc_loadWeakRetained
000000000015d248	mov	x19, x0
000000000015d24c	bl	_objc_msgSend$displayName
000000000015d250	mov	x29, x29
000000000015d254	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000015d258	mov	x20, x0
000000000015d25c	mov	x0, x19
000000000015d260	bl	0x575fd4 ; symbol stub for: _objc_release
000000000015d264	mov	x0, x20
000000000015d268	bl	0x575fd4 ; symbol stub for: _objc_release
000000000015d26c	mov	x0, x20
000000000015d270	ldp	x29, x30, [sp, #0x10]
000000000015d274	ldp	x20, x19, [sp], #0x20
000000000015d278	ret
000000000015d27c	mov	x20, x0
000000000015d280	mov	x0, x19
000000000015d284	bl	0x575fd4 ; symbol stub for: _objc_release
000000000015d288	mov	x0, x20
000000000015d28c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `MDocument::IsMonomerEditorBased() const`

- **符号原名**：`__ZNK9MDocument20IsMonomerEditorBasedEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：19 行

```asm
000000000015d560	stp	x20, x19, [sp, #-0x20]!
000000000015d564	stp	x29, x30, [sp, #0x10]
000000000015d568	add	x29, sp, #0x10
000000000015d56c	add	x0, x0, #0x508
000000000015d570	bl	0x575f8c ; symbol stub for: _objc_loadWeakRetained
000000000015d574	mov	x19, x0
000000000015d578	bl	_objc_msgSend$isMonomerEditorBased
000000000015d57c	mov	x20, x0
000000000015d580	mov	x0, x19
000000000015d584	bl	0x575fd4 ; symbol stub for: _objc_release
000000000015d588	mov	x0, x20
000000000015d58c	ldp	x29, x30, [sp, #0x10]
000000000015d590	ldp	x20, x19, [sp], #0x20
000000000015d594	ret
000000000015d598	mov	x20, x0
000000000015d59c	mov	x0, x19
000000000015d5a0	bl	0x575fd4 ; symbol stub for: _objc_release
000000000015d5a4	mov	x0, x20
000000000015d5a8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `MDocument::SetUndoLabel(int)`

- **符号原名**：`__ZN9MDocument12SetUndoLabelEi`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：14 行

```asm
000000000015c8cc	stp	x20, x19, [sp, #-0x20]!
000000000015c8d0	stp	x29, x30, [sp, #0x10]
000000000015c8d4	add	x29, sp, #0x10
000000000015c8d8	mov	x19, x0
000000000015c8dc	bl	__ZN12DocumentBase12SetUndoLabelEi
000000000015c8e0	ldr	w8, [x19, #0x274]
000000000015c8e4	cmp	w8, #0x0
000000000015c8e8	b.le	0x15c8f8
000000000015c8ec	ldp	x29, x30, [sp, #0x10]
000000000015c8f0	ldp	x20, x19, [sp], #0x20
000000000015c8f4	ret
000000000015c8f8	ldp	x29, x30, [sp, #0x10]
000000000015c8fc	ldp	x20, x19, [sp], #0x20
000000000015c900	b	__Z14App_InvalMenusv
```

### `MDocument::TrackRulerBox(cs::RectTemplate<int> const&) const`

- **符号原名**：`__ZNK9MDocument13TrackRulerBoxERKN2cs12RectTemplateIiEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：13 行

```asm
000000000015d290	sub	sp, sp, #0x30
000000000015d294	stp	x20, x19, [sp, #0x10]
000000000015d298	stp	x29, x30, [sp, #0x20]
000000000015d29c	add	x29, sp, #0x20
000000000015d2a0	mov	x19, x0
000000000015d2a4	mov	x8, sp
000000000015d2a8	bl	__ZNK12DocumentBase27RestrictCoordinatesToWindowERKN2cs12RectTemplateIiEE
000000000015d2ac	ldr	q0, [sp]
000000000015d2b0	str	q0, [x19, #0x1f0]
000000000015d2b4	ldp	x29, x30, [sp, #0x20]
000000000015d2b8	ldp	x20, x19, [sp, #0x10]
000000000015d2bc	add	sp, sp, #0x30
000000000015d2c0	ret
```

### `MDocument::~MDocument()`

- **符号原名**：`__ZN9MDocumentD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
000000000015c62c	stp	x29, x30, [sp, #-0x10]!
000000000015c630	mov	x29, sp
000000000015c634	bl	__ZN9MDocumentD2Ev
000000000015c638	ldp	x29, x30, [sp], #0x10
000000000015c63c	b	0x5759a4 ; symbol stub for: __ZdlPv
```

