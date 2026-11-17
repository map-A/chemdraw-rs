# 类反汇编规范：`UndoLineHeightTerMac`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：5

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `UndoLineHeightTerMac::UndoLineHeightTerMac(CDText&, int)` | 17 | Medium |
| `UndoLineHeightTerMac::UndoLineHeightTerMac(CDText&, int)` | 17 | Medium |
| `UndoLineHeightTerMac::Perform(Ter&)` | 387 | Complex |
| `UndoLineHeightTerMac::~UndoLineHeightTerMac()` | 1 | Trivial/Inline |
| `UndoLineHeightTerMac::~UndoLineHeightTerMac()` | 5 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `UndoLineHeightTerMac::Perform(Ter&)`

- **符号原名**：`__ZN20UndoLineHeightTerMac7PerformER3Ter`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：387 行

```asm
0000000000349f64	mov	x8, x1
0000000000349f68	ldr	w1, [x0, #0x20]
0000000000349f6c	ldr	x9, [x8]
0000000000349f70	ldr	x2, [x9, #0x140]
0000000000349f74	mov	x0, x8
0000000000349f78	br	x2
-[CDTerDelegate initWithTer:]:
0000000000349f7c	sub	sp, sp, #0x30
0000000000349f80	stp	x20, x19, [sp, #0x10]
0000000000349f84	stp	x29, x30, [sp, #0x20]
0000000000349f88	add	x29, sp, #0x20
0000000000349f8c	mov	x19, x2
0000000000349f90	adrp	x8, 895 ; 0x6c8000
0000000000349f94	ldr	x8, [x8, #0xd80] ; Objc class ref: bad class ref
0000000000349f98	stp	x0, x8, [sp]
0000000000349f9c	adrp	x8, 893 ; 0x6c6000
0000000000349fa0	ldr	x1, [x8, #0x18]
0000000000349fa4	mov	x0, sp
0000000000349fa8	bl	0x575f98 ; Objc message: _objc_msgSendSuper2
0000000000349fac	cbz	x0, 0x349fb4
0000000000349fb0	str	x19, [x0, #0x10]
0000000000349fb4	ldp	x29, x30, [sp, #0x20]
0000000000349fb8	ldp	x20, x19, [sp, #0x10]
0000000000349fbc	add	sp, sp, #0x30
0000000000349fc0	ret
-[CDTerDelegate textView]:
0000000000349fc4	ldr	x0, [x0, #0x8]
0000000000349fc8	b	_objc_msgSend$contentView
-[CDTerDelegate addToView:]:
0000000000349fcc	stp	x22, x21, [sp, #-0x30]!
0000000000349fd0	stp	x20, x19, [sp, #0x10]
0000000000349fd4	stp	x29, x30, [sp, #0x20]
0000000000349fd8	add	x29, sp, #0x20
0000000000349fdc	mov	x20, x0
0000000000349fe0	mov	x0, x2
0000000000349fe4	bl	0x575fe0 ; symbol stub for: _objc_retain
0000000000349fe8	mov	x19, x0
0000000000349fec	adrp	x8, 895 ; 0x6c8000
0000000000349ff0	ldr	x0, [x8, #0xb60] ; Objc class ref: bad class ref
0000000000349ff4	bl	0x575ed8 ; symbol stub for: _objc_alloc
0000000000349ff8	ldr	x2, [x20, #0x10]
0000000000349ffc	bl	"_objc_msgSend$initWithTer:"
000000000034a000	ldr	x8, [x20, #0x8]
000000000034a004	str	x0, [x20, #0x8]
000000000034a008	mov	x0, x8
000000000034a00c	bl	0x575fd4 ; symbol stub for: _objc_release
000000000034a010	ldr	x2, [x20, #0x8]
000000000034a014	mov	x0, x19
000000000034a018	bl	"_objc_msgSend$addSubview:"
000000000034a01c	ldr	x0, [x20, #0x8]
000000000034a020	bl	_objc_msgSend$updateTextViewFrame
000000000034a024	mov	x0, x19
000000000034a028	bl	_objc_msgSend$window
000000000034a02c	mov	x29, x29
000000000034a030	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000034a034	mov	x21, x0
000000000034a038	ldr	x0, [x20, #0x8]
000000000034a03c	bl	_objc_msgSend$contentView
000000000034a040	mov	x29, x29
000000000034a044	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000034a048	mov	x22, x0
000000000034a04c	mov	x0, x21
000000000034a050	mov	x2, x22
000000000034a054	bl	"_objc_msgSend$makeFirstResponder:"
000000000034a058	mov	x0, x22
000000000034a05c	bl	0x575fd4 ; symbol stub for: _objc_release
000000000034a060	mov	x0, x21
000000000034a064	bl	0x575fd4 ; symbol stub for: _objc_release
000000000034a068	ldr	x0, [x20, #0x8]
000000000034a06c	bl	_objc_msgSend$contentView
000000000034a070	mov	x29, x29
000000000034a074	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000034a078	mov	x21, x0
000000000034a07c	mov	x2, x20
000000000034a080	bl	"_objc_msgSend$selectAll:"
000000000034a084	mov	x0, x21
000000000034a088	bl	0x575fd4 ; symbol stub for: _objc_release
000000000034a08c	adrp	x8, 894 ; 0x6c8000
000000000034a090	ldr	x21, [x8, #0x9a0] ; Objc class ref: bad class ref
000000000034a094	ldr	x0, [x20, #0x10]
000000000034a098	bl	__ZNK3Ter9GetCDTextEv
000000000034a09c	ldr	x8, [x0, #0x70]
000000000034a0a0	ldr	x2, [x8, #0x8]
000000000034a0a4	mov	x0, x21
000000000034a0a8	bl	"_objc_msgSend$CDDocumentForDocument:"
000000000034a0ac	mov	x29, x29
000000000034a0b0	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000034a0b4	mov	x21, x0
000000000034a0b8	mov	x2, x20
000000000034a0bc	bl	"_objc_msgSend$objectDidBeginEditing:"
000000000034a0c0	mov	x0, x21
000000000034a0c4	bl	0x575fd4 ; symbol stub for: _objc_release
000000000034a0c8	mov	x0, x19
000000000034a0cc	ldp	x29, x30, [sp, #0x20]
000000000034a0d0	ldp	x20, x19, [sp, #0x10]
000000000034a0d4	ldp	x22, x21, [sp], #0x30
000000000034a0d8	b	0x575fd4 ; symbol stub for: _objc_release
000000000034a0dc	b	0x34a0f4
000000000034a0e0	b	0x34a0f4
000000000034a0e4	mov	x20, x0
000000000034a0e8	mov	x0, x22
000000000034a0ec	bl	0x575fd4 ; symbol stub for: _objc_release
000000000034a0f0	b	0x34a0f8
000000000034a0f4	mov	x20, x0
000000000034a0f8	mov	x0, x21
000000000034a0fc	bl	0x575fd4 ; symbol stub for: _objc_release
000000000034a100	b	0x34a10c
000000000034a104	b	0x34a108
000000000034a108	mov	x20, x0
000000000034a10c	mov	x0, x19
000000000034a110	bl	0x575fd4 ; symbol stub for: _objc_release
000000000034a114	mov	x0, x20
000000000034a118	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
-[CDTerDelegate setJustification:]:
000000000034a11c	ldr	x0, [x0, #0x8]
000000000034a120	b	"_objc_msgSend$setJustification:"
-[CDTerDelegate justification]:
000000000034a124	ldr	x0, [x0, #0x8]
000000000034a128	b	_objc_msgSend$justification
-[CDTerDelegate setLineHeight:]:
000000000034a12c	stp	x24, x23, [sp, #-0x40]!
000000000034a130	stp	x22, x21, [sp, #0x10]
000000000034a134	stp	x20, x19, [sp, #0x20]
000000000034a138	stp	x29, x30, [sp, #0x30]
000000000034a13c	add	x29, sp, #0x30
000000000034a140	mov	x19, x2
000000000034a144	mov	x20, x0
000000000034a148	ldr	x0, [x0, #0x10]
000000000034a14c	bl	__ZNK3Ter9GetCDTextEv
000000000034a150	mov	x21, x0
000000000034a154	mov	w0, #0x28
000000000034a158	bl	0x5759bc ; symbol stub for: __Znwm
000000000034a15c	mov	x22, x0
000000000034a160	ldr	x0, [x20, #0x10]
000000000034a164	bl	__ZNK3Ter9GetCDTextEv
000000000034a168	mov	x23, x0
000000000034a16c	ldr	x0, [x20, #0x8]
000000000034a170	bl	_objc_msgSend$lineHeight
000000000034a174	mov	x24, x0
000000000034a178	ldr	x8, [x23, #0x70]
000000000034a17c	ldr	x1, [x8, #0x8]
000000000034a180	mov	x0, x22
000000000034a184	mov	w2, #0xe0
000000000034a188	bl	__ZN11UndoCommandC2EP11DocumentMaci
000000000034a18c	str	x23, [x22, #0x18]
000000000034a190	adrp	x8, 853 ; 0x69f000
000000000034a194	add	x8, x8, #0x408
000000000034a198	str	x8, [x22]
000000000034a19c	str	w24, [x22, #0x20]
000000000034a1a0	ldr	x8, [x21]
000000000034a1a4	ldr	x8, [x8, #0x1c8]
000000000034a1a8	mov	x0, x21
000000000034a1ac	mov	x1, x22
000000000034a1b0	mov	w2, #0x1
000000000034a1b4	blr	x8
000000000034a1b8	ldr	x0, [x20, #0x8]
000000000034a1bc	mov	x2, x19
000000000034a1c0	ldp	x29, x30, [sp, #0x30]
000000000034a1c4	ldp	x20, x19, [sp, #0x20]
000000000034a1c8	ldp	x22, x21, [sp, #0x10]
000000000034a1cc	ldp	x24, x23, [sp], #0x40
000000000034a1d0	b	"_objc_msgSend$setLineHeight:"
000000000034a1d4	mov	x19, x0
000000000034a1d8	mov	x0, x22
000000000034a1dc	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000034a1e0	mov	x0, x19
000000000034a1e4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
-[CDTerDelegate lineHeight]:
000000000034a1e8	ldr	x0, [x0, #0x8]
000000000034a1ec	b	_objc_msgSend$lineHeight
-[CDTerDelegate endEditing]:
000000000034a1f0	stp	x22, x21, [sp, #-0x30]!
000000000034a1f4	stp	x20, x19, [sp, #0x10]
000000000034a1f8	stp	x29, x30, [sp, #0x20]
000000000034a1fc	add	x29, sp, #0x20
000000000034a200	mov	x20, x0
000000000034a204	ldr	x0, [x0, #0x10]
000000000034a208	bl	__ZNK3Ter9GetCDTextEv
000000000034a20c	ldr	x8, [x0]
000000000034a210	ldr	x8, [x8, #0xb0]
000000000034a214	blr	x8
000000000034a218	adrp	x8, 894 ; 0x6c8000
000000000034a21c	ldr	x19, [x8, #0x9a0] ; Objc class ref: bad class ref
000000000034a220	ldr	x0, [x20, #0x10]
000000000034a224	bl	__ZNK3Ter9GetCDTextEv
000000000034a228	ldr	x8, [x0, #0x70]
000000000034a22c	ldr	x2, [x8, #0x8]
000000000034a230	mov	x0, x19
000000000034a234	bl	"_objc_msgSend$CDDocumentForDocument:"
000000000034a238	mov	x29, x29
000000000034a23c	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000034a240	mov	x19, x0
000000000034a244	cbz	x0, 0x34a2f8
000000000034a248	mov	x0, x19
000000000034a24c	bl	_objc_msgSend$mainPage
000000000034a250	add	x0, x0, #0x518
000000000034a254	bl	__ZNK12CdAllObjects18InvalidateDocumentEv
000000000034a258	mov	x0, x19
000000000034a25c	bl	_objc_msgSend$documentModel
000000000034a260	ldr	x8, [x0]
000000000034a264	ldr	x8, [x8, #0x1d8]
000000000034a268	blr	x8
000000000034a26c	cbz	w0, 0x34a27c
000000000034a270	mov	x0, x19
000000000034a274	bl	_objc_msgSend$mainPage
000000000034a278	bl	__Z13InvalTemplateR4Page
000000000034a27c	ldr	x0, [x20, #0x8]
000000000034a280	bl	_objc_msgSend$superview
000000000034a284	mov	x29, x29
000000000034a288	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000034a28c	mov	x21, x0
000000000034a290	mov	w2, #0x1
000000000034a294	bl	"_objc_msgSend$setNeedsDisplay:"
000000000034a298	mov	x0, x21
000000000034a29c	bl	0x575fd4 ; symbol stub for: _objc_release
000000000034a2a0	ldr	x0, [x20, #0x8]
000000000034a2a4	bl	_objc_msgSend$window
000000000034a2a8	mov	x29, x29
000000000034a2ac	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000034a2b0	mov	x21, x0
000000000034a2b4	ldr	x0, [x20, #0x8]
000000000034a2b8	bl	_objc_msgSend$superview
000000000034a2bc	mov	x29, x29
000000000034a2c0	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
000000000034a2c4	mov	x22, x0
000000000034a2c8	mov	x0, x21
000000000034a2cc	mov	x2, x22
000000000034a2d0	bl	"_objc_msgSend$makeFirstResponder:"
000000000034a2d4	mov	x0, x22
000000000034a2d8	bl	0x575fd4 ; symbol stub for: _objc_release
000000000034a2dc	mov	x0, x21
000000000034a2e0	bl	0x575fd4 ; symbol stub for: _objc_release
000000000034a2e4	ldr	x0, [x20, #0x8]
000000000034a2e8	bl	_objc_msgSend$removeFromSuperview
000000000034a2ec	mov	x0, x19
000000000034a2f0	mov	x2, x20
000000000034a2f4	bl	"_objc_msgSend$objectDidEndEditing:"
000000000034a2f8	mov	x0, x19
000000000034a2fc	ldp	x29, x30, [sp, #0x20]
000000000034a300	ldp	x20, x19, [sp, #0x10]
000000000034a304	ldp	x22, x21, [sp], #0x30
000000000034a308	b	0x575fd4 ; symbol stub for: _objc_release
000000000034a30c	mov	x20, x0
000000000034a310	mov	x0, x22
000000000034a314	bl	0x575fd4 ; symbol stub for: _objc_release
000000000034a318	b	0x34a324
000000000034a31c	b	0x34a320
000000000034a320	mov	x20, x0
000000000034a324	mov	x0, x21
000000000034a328	bl	0x575fd4 ; symbol stub for: _objc_release
; ... (truncated 137 instructions)
```

### `UndoLineHeightTerMac::UndoLineHeightTerMac(CDText&, int)`

- **符号原名**：`__ZN20UndoLineHeightTerMacC2ER6CDTexti`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：17 行

```asm
0000000000349edc	stp	x20, x19, [sp, #-0x20]!
0000000000349ee0	stp	x29, x30, [sp, #0x10]
0000000000349ee4	add	x29, sp, #0x10
0000000000349ee8	mov	x19, x2
0000000000349eec	mov	x20, x1
0000000000349ef0	ldr	x8, [x1, #0x70]
0000000000349ef4	ldr	x1, [x8, #0x8]
0000000000349ef8	mov	w2, #0xe0
0000000000349efc	bl	__ZN11UndoCommandC2EP11DocumentMaci
0000000000349f00	str	x20, [x0, #0x18]
0000000000349f04	adrp	x8, 854 ; 0x69f000
0000000000349f08	add	x8, x8, #0x408
0000000000349f0c	str	x8, [x0]
0000000000349f10	str	w19, [x0, #0x20]
0000000000349f14	ldp	x29, x30, [sp, #0x10]
0000000000349f18	ldp	x20, x19, [sp], #0x20
0000000000349f1c	ret
```

### `UndoLineHeightTerMac::UndoLineHeightTerMac(CDText&, int)`

- **符号原名**：`__ZN20UndoLineHeightTerMacC1ER6CDTexti`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：17 行

```asm
0000000000349f20	stp	x20, x19, [sp, #-0x20]!
0000000000349f24	stp	x29, x30, [sp, #0x10]
0000000000349f28	add	x29, sp, #0x10
0000000000349f2c	mov	x19, x2
0000000000349f30	mov	x20, x1
0000000000349f34	ldr	x8, [x1, #0x70]
0000000000349f38	ldr	x1, [x8, #0x8]
0000000000349f3c	mov	w2, #0xe0
0000000000349f40	bl	__ZN11UndoCommandC2EP11DocumentMaci
0000000000349f44	str	x20, [x0, #0x18]
0000000000349f48	adrp	x8, 854 ; 0x69f000
0000000000349f4c	add	x8, x8, #0x408
0000000000349f50	str	x8, [x0]
0000000000349f54	str	w19, [x0, #0x20]
0000000000349f58	ldp	x29, x30, [sp, #0x10]
0000000000349f5c	ldp	x20, x19, [sp], #0x20
0000000000349f60	ret
```

### `UndoLineHeightTerMac::~UndoLineHeightTerMac()`

- **符号原名**：`__ZN20UndoLineHeightTerMacD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
000000000034ca3c	stp	x29, x30, [sp, #-0x10]!
000000000034ca40	mov	x29, sp
000000000034ca44	bl	__ZN11UndoCommandD2Ev
000000000034ca48	ldp	x29, x30, [sp], #0x10
000000000034ca4c	b	0x5759a4 ; symbol stub for: __ZdlPv
```

