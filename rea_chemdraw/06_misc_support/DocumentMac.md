# 类反汇编规范：`DocumentMac`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：6

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `DocumentMac::~DocumentMac()` | 24 | Medium |
| `DocumentMac::DocumentMac(DocViewType)` | 31 | Medium |
| `DocumentMac::DocumentMac(DocViewType)` | 1 | Trivial/Inline |
| `DocumentMac::HandleCompletedContextMenu()` | 4 | Trivial/Inline |
| `DocumentMac::IsWindowVisible() const` | 109 | Complex |
| `DocumentMac::~DocumentMac()` | 25 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `DocumentMac::IsWindowVisible() const`

- **符号原名**：`__ZNK11DocumentMac15IsWindowVisibleEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：109 行

```asm
00000000002bf05c	sub	sp, sp, #0x120
00000000002bf060	stp	x26, x25, [sp, #0xd0]
00000000002bf064	stp	x24, x23, [sp, #0xe0]
00000000002bf068	stp	x22, x21, [sp, #0xf0]
00000000002bf06c	stp	x20, x19, [sp, #0x100]
00000000002bf070	stp	x29, x30, [sp, #0x110]
00000000002bf074	add	x29, sp, #0x110
00000000002bf078	mov	x2, x0
00000000002bf07c	adrp	x8, 955 ; 0x67a000
00000000002bf080	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
00000000002bf084	ldr	x8, [x8]
00000000002bf088	stur	x8, [x29, #-0x48]
00000000002bf08c	adrp	x8, 1033 ; 0x6c8000
00000000002bf090	ldr	x0, [x8, #0x9a0] ; Objc class ref: bad class ref
00000000002bf094	bl	"_objc_msgSend$CDDocumentForDocument:"
00000000002bf098	mov	x29, x29
00000000002bf09c	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000002bf0a0	mov	x19, x0
00000000002bf0a4	bl	_objc_msgSend$windowControllers
00000000002bf0a8	mov	x29, x29
00000000002bf0ac	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000002bf0b0	mov	x20, x0
00000000002bf0b4	bl	_objc_msgSend$count
00000000002bf0b8	mov	x21, x0
00000000002bf0bc	mov	x0, x20
00000000002bf0c0	bl	0x575fd4 ; symbol stub for: _objc_release
00000000002bf0c4	cbz	x21, 0x2bf188
00000000002bf0c8	movi.2d	v0, #0000000000000000
00000000002bf0cc	stp	q0, q0, [sp, #0x20]
00000000002bf0d0	stp	q0, q0, [sp]
00000000002bf0d4	mov	x0, x19
00000000002bf0d8	bl	_objc_msgSend$windowControllers
00000000002bf0dc	mov	x29, x29
00000000002bf0e0	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000002bf0e4	mov	x20, x0
00000000002bf0e8	mov	x2, sp
00000000002bf0ec	add	x3, sp, #0x48
00000000002bf0f0	mov	w4, #0x10
00000000002bf0f4	bl	"_objc_msgSend$countByEnumeratingWithState:objects:count:"
00000000002bf0f8	mov	x21, x0
00000000002bf0fc	cbz	x0, 0x2bf180
00000000002bf100	ldr	x8, [sp, #0x10]
00000000002bf104	ldr	x24, [x8]
00000000002bf108	mov	x25, #0x0
00000000002bf10c	ldr	x8, [sp, #0x10]
00000000002bf110	ldr	x8, [x8]
00000000002bf114	cmp	x8, x24
00000000002bf118	b.eq	0x2bf124
00000000002bf11c	mov	x0, x20
00000000002bf120	bl	0x575f5c ; symbol stub for: _objc_enumerationMutation
00000000002bf124	ldr	x8, [sp, #0x8]
00000000002bf128	ldr	x0, [x8, x25, lsl #3]
00000000002bf12c	bl	_objc_msgSend$window
00000000002bf130	mov	x29, x29
00000000002bf134	bl	0x576004 ; symbol stub for: _objc_retainAutoreleasedReturnValue
00000000002bf138	mov	x22, x0
00000000002bf13c	bl	_objc_msgSend$isVisible
00000000002bf140	mov	x23, x0
00000000002bf144	mov	x0, x22
00000000002bf148	bl	0x575fd4 ; symbol stub for: _objc_release
00000000002bf14c	tbnz	w23, #0x0, 0x2bf17c
00000000002bf150	add	x25, x25, #0x1
00000000002bf154	cmp	x21, x25
00000000002bf158	b.ne	0x2bf10c
00000000002bf15c	mov	x2, sp
00000000002bf160	add	x3, sp, #0x48
00000000002bf164	mov	x0, x20
00000000002bf168	mov	w4, #0x10
00000000002bf16c	bl	"_objc_msgSend$countByEnumeratingWithState:objects:count:"
00000000002bf170	mov	x21, x0
00000000002bf174	cbnz	x0, 0x2bf108
00000000002bf178	b	0x2bf180
00000000002bf17c	mov	w21, #0x1
00000000002bf180	mov	x0, x20
00000000002bf184	bl	0x575fd4 ; symbol stub for: _objc_release
00000000002bf188	mov	x0, x19
00000000002bf18c	bl	0x575fd4 ; symbol stub for: _objc_release
00000000002bf190	ldur	x8, [x29, #-0x48]
00000000002bf194	adrp	x9, 955 ; 0x67a000
00000000002bf198	ldr	x9, [x9, #0xd70] ; literal pool symbol address: ___stack_chk_guard
00000000002bf19c	ldr	x9, [x9]
00000000002bf1a0	cmp	x9, x8
00000000002bf1a4	b.ne	0x2bf1c8
00000000002bf1a8	mov	x0, x21
00000000002bf1ac	ldp	x29, x30, [sp, #0x110]
00000000002bf1b0	ldp	x20, x19, [sp, #0x100]
00000000002bf1b4	ldp	x22, x21, [sp, #0xf0]
00000000002bf1b8	ldp	x24, x23, [sp, #0xe0]
00000000002bf1bc	ldp	x26, x25, [sp, #0xd0]
00000000002bf1c0	add	sp, sp, #0x120
00000000002bf1c4	ret
00000000002bf1c8	bl	0x575ac4 ; symbol stub for: ___stack_chk_fail
00000000002bf1cc	b	0x2bf1f4
00000000002bf1d0	b	0x2bf1f4
00000000002bf1d4	b	0x2bf1dc
00000000002bf1d8	b	0x2bf1f4
00000000002bf1dc	mov	x21, x0
00000000002bf1e0	b	0x2bf200
00000000002bf1e4	mov	x21, x0
00000000002bf1e8	mov	x0, x22
00000000002bf1ec	bl	0x575fd4 ; symbol stub for: _objc_release
00000000002bf1f0	b	0x2bf1f8
00000000002bf1f4	mov	x21, x0
00000000002bf1f8	mov	x0, x20
00000000002bf1fc	bl	0x575fd4 ; symbol stub for: _objc_release
00000000002bf200	mov	x0, x19
00000000002bf204	bl	0x575fd4 ; symbol stub for: _objc_release
00000000002bf208	mov	x0, x21
00000000002bf20c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `DocumentMac::DocumentMac(DocViewType)`

- **符号原名**：`__ZN11DocumentMacC2E11DocViewType`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：31 行

```asm
00000000002bef6c	stp	x22, x21, [sp, #-0x30]!
00000000002bef70	stp	x20, x19, [sp, #0x10]
00000000002bef74	stp	x29, x30, [sp, #0x20]
00000000002bef78	add	x29, sp, #0x20
00000000002bef7c	mov	x19, x0
00000000002bef80	bl	__ZN15DocumentDesktopC2E11DocViewType
00000000002bef84	adrp	x8, 989 ; 0x69b000
00000000002bef88	add	x8, x8, #0x270
00000000002bef8c	str	x8, [x0]
00000000002bef90	strb	wzr, [x0, #0x501]
00000000002bef94	bl	__ZN12DocumentBase4InitEv
00000000002bef98	mov	w0, #0x170
00000000002bef9c	bl	0x5759bc ; symbol stub for: __Znwm
00000000002befa0	mov	x20, x0
00000000002befa4	mov	x1, x19
00000000002befa8	bl	__ZN15SequenceHandlerC1ER12DocumentBase
00000000002befac	str	x20, [x19, #0x260]
00000000002befb0	mov	x0, x19
00000000002befb4	ldp	x29, x30, [sp, #0x20]
00000000002befb8	ldp	x20, x19, [sp, #0x10]
00000000002befbc	ldp	x22, x21, [sp], #0x30
00000000002befc0	ret
00000000002befc4	mov	x21, x0
00000000002befc8	mov	x0, x20
00000000002befcc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002befd0	b	0x2befd8
00000000002befd4	mov	x21, x0
00000000002befd8	mov	x0, x19
00000000002befdc	bl	__ZN15DocumentDesktopD2Ev
00000000002befe0	mov	x0, x21
00000000002befe4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `DocumentMac::~DocumentMac()`

- **符号原名**：`__ZN11DocumentMacD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：25 行

```asm
00000000002bf210	stp	x20, x19, [sp, #-0x20]!
00000000002bf214	stp	x29, x30, [sp, #0x10]
00000000002bf218	add	x29, sp, #0x10
00000000002bf21c	mov	x19, x0
00000000002bf220	adrp	x8, 1003 ; 0x6aa000
00000000002bf224	add	x8, x8, #0x518
00000000002bf228	add	x8, x8, #0x10
00000000002bf22c	str	x8, [x0]
00000000002bf230	add	x0, x0, #0x4e8
00000000002bf234	ldr	x1, [x19, #0x4f0]
00000000002bf238	bl	__ZNSt3__16__treeINS_4pairIP8CDObjectiEENS_4lessIS4_EENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
00000000002bf23c	add	x0, x19, #0x4d0
00000000002bf240	ldr	x1, [x19, #0x4d8]
00000000002bf244	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000002bf248	adrp	x8, 967 ; 0x686000
00000000002bf24c	add	x8, x8, #0x8c8
00000000002bf250	add	x8, x8, #0x10
00000000002bf254	str	x8, [x19, #0x4b8]
00000000002bf258	add	x0, x19, #0x4c8
00000000002bf25c	bl	__ZN5boost6detail12shared_countD2Ev
00000000002bf260	mov	x0, x19
00000000002bf264	bl	__ZN12DocumentBaseD2Ev
00000000002bf268	ldp	x29, x30, [sp, #0x10]
00000000002bf26c	ldp	x20, x19, [sp], #0x20
00000000002bf270	b	0x5759a4 ; symbol stub for: __ZdlPv
```

### `DocumentMac::~DocumentMac()`

- **符号原名**：`__ZN11DocumentMacD1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：24 行

```asm
000000000024a570	stp	x20, x19, [sp, #-0x20]!
000000000024a574	stp	x29, x30, [sp, #0x10]
000000000024a578	add	x29, sp, #0x10
000000000024a57c	mov	x19, x0
000000000024a580	adrp	x8, 1120 ; 0x6aa000
000000000024a584	add	x8, x8, #0x518
000000000024a588	add	x8, x8, #0x10
000000000024a58c	str	x8, [x0]
000000000024a590	add	x0, x0, #0x4e8
000000000024a594	ldr	x1, [x19, #0x4f0]
000000000024a598	bl	__ZNSt3__16__treeINS_4pairIP8CDObjectiEENS_4lessIS4_EENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
000000000024a59c	add	x0, x19, #0x4d0
000000000024a5a0	ldr	x1, [x19, #0x4d8]
000000000024a5a4	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000024a5a8	adrp	x8, 1084 ; 0x686000
000000000024a5ac	add	x8, x8, #0x8c8
000000000024a5b0	add	x8, x8, #0x10
000000000024a5b4	str	x8, [x19, #0x4b8]
000000000024a5b8	add	x0, x19, #0x4c8
000000000024a5bc	bl	__ZN5boost6detail12shared_countD2Ev
000000000024a5c0	mov	x0, x19
000000000024a5c4	ldp	x29, x30, [sp, #0x10]
000000000024a5c8	ldp	x20, x19, [sp], #0x20
000000000024a5cc	b	__ZN12DocumentBaseD2Ev
```

