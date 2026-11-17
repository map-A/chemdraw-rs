# 类反汇编规范：`CDXDocumentMerger`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：15

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `CDXDocumentMerger::CDXDocumentMerger(Page&)` | 11 | Medium |
| `CDXDocumentMerger::CDXDocumentMerger(Page&)` | 11 | Medium |
| `CDXDocumentMerger::GetAlignment() const` | 2 | Trivial/Inline |
| `CDXDocumentMerger::SetAlignment(CDXDocumentMerger::Alignment)` | 2 | Trivial/Inline |
| `CDXDocumentMerger::GetTopMargin() const` | 2 | Trivial/Inline |
| `CDXDocumentMerger::SetTopMargin(double)` | 2 | Trivial/Inline |
| `CDXDocumentMerger::GetLeftMargin() const` | 2 | Trivial/Inline |
| `CDXDocumentMerger::SetLeftMargin(double)` | 2 | Trivial/Inline |
| `CDXDocumentMerger::GetPastePreference() const` | 2 | Trivial/Inline |
| `CDXDocumentMerger::SetPastePreference(PastePreference)` | 2 | Trivial/Inline |
| `CDXDocumentMerger::WillSelectMergedObjects() const` | 2 | Trivial/Inline |
| `CDXDocumentMerger::SetSelectMergedObjects(bool)` | 2 | Trivial/Inline |
| `CDXDocumentMerger::GetSourceMimeType() const` | 2 | Trivial/Inline |
| `CDXDocumentMerger::SetSourceMimeType(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>)` | 2 | Trivial/Inline |
| `CDXDocumentMerger::Merge(CDXDocument const&) const` | 138 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `CDXDocumentMerger::Merge(CDXDocument const&) const`

- **符号原名**：`__ZNK17CDXDocumentMerger5MergeERK11CDXDocument`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：138 行

```asm
00000000003c2934	sub	sp, sp, #0xf0
00000000003c2938	stp	x24, x23, [sp, #0xb0]
00000000003c293c	stp	x22, x21, [sp, #0xc0]
00000000003c2940	stp	x20, x19, [sp, #0xd0]
00000000003c2944	stp	x29, x30, [sp, #0xe0]
00000000003c2948	add	x29, sp, #0xe0
00000000003c294c	mov	x20, x1
00000000003c2950	mov	x19, x0
00000000003c2954	adrp	x21, 842 ; 0x70c000
00000000003c2958	add	x21, x21, #0x824
00000000003c295c	ldr	w22, [x21]
00000000003c2960	add	w8, w22, #0x1
00000000003c2964	str	w8, [x21]
00000000003c2968	ldr	x23, [x0]
00000000003c296c	add	x0, x23, #0x518
00000000003c2970	ldr	x8, [x23, #0x518]
00000000003c2974	ldr	x8, [x8, #0xf8]
00000000003c2978	blr	x8
00000000003c297c	ldr	x1, [x23, #0x570]
00000000003c2980	sub	x0, x29, #0x48
00000000003c2984	bl	__ZNSt3__13setIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEEC2B8ue170006ERKS7_
00000000003c2988	add	x8, sp, #0x70
00000000003c298c	sub	x0, x29, #0x48
00000000003c2990	mov	w1, #0x0
00000000003c2994	bl	0x574b28 ; symbol stub for: __ZNK11CDObjectSetI8CDObjectE7GetRectEb
00000000003c2998	ldr	x0, [x19]
00000000003c299c	ldrb	w3, [x19, #0x24]
00000000003c29a0	add	x6, x19, #0x28
00000000003c29a4	ldr	w4, [x19, #0x20]
00000000003c29a8	sub	x2, x29, #0x48
00000000003c29ac	mov	x1, x20
00000000003c29b0	mov	w5, #0x1
00000000003c29b4	bl	__Z14PasteCenterCDXP4PagePK11CDXDocumentRK11CDObjectSetI8CDObjectEb15PastePreferencebRKNSt3__112basic_stringIcNSA_11char_traitsIcEENSA_9allocatorIcEEEE
00000000003c29b8	ldr	x20, [x19]
00000000003c29bc	add	x0, x20, #0x518
00000000003c29c0	ldr	x8, [x20, #0x518]
00000000003c29c4	ldr	x8, [x8, #0xf8]
00000000003c29c8	blr	x8
00000000003c29cc	ldr	x1, [x20, #0x570]
00000000003c29d0	add	x0, sp, #0x58
00000000003c29d4	bl	__ZNSt3__13setIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEEC2B8ue170006ERKS7_
00000000003c29d8	add	x0, sp, #0x58
00000000003c29dc	sub	x1, x29, #0x48
00000000003c29e0	bl	0x573688 ; symbol stub for: __ZN11CDObjectSetI8CDObjectE8SubtractERKS1_
00000000003c29e4	ldr	x8, [sp, #0x68]
00000000003c29e8	cbz	x8, 0x3c2ae0
00000000003c29ec	add	x8, sp, #0x38
00000000003c29f0	add	x0, sp, #0x58
00000000003c29f4	mov	w1, #0x0
00000000003c29f8	bl	0x574b28 ; symbol stub for: __ZNK11CDObjectSetI8CDObjectE7GetRectEb
00000000003c29fc	ldr	d2, [sp, #0x88]
00000000003c2a00	ldr	d1, [sp, #0x78]
00000000003c2a04	fsub	d0, d2, d1
00000000003c2a08	fneg	d3, d0
00000000003c2a0c	fcmp	d0, #0.0
00000000003c2a10	fcsel	d0, d3, d0, mi
00000000003c2a14	adrp	x8, 454 ; 0x588000
00000000003c2a18	ldr	d3, [x8, #0x3a0]
00000000003c2a1c	fcmp	d0, d3
00000000003c2a20	b.ls	0x3c2a44
00000000003c2a24	ldr	d0, [sp, #0x80]
00000000003c2a28	ldr	d4, [sp, #0x70]
00000000003c2a2c	fsub	d4, d0, d4
00000000003c2a30	fneg	d5, d4
00000000003c2a34	fcmp	d4, #0.0
00000000003c2a38	fcsel	d4, d5, d4, mi
00000000003c2a3c	fcmp	d4, d3
00000000003c2a40	b.hi	0x3c2a74
00000000003c2a44	ldr	x0, [x19]
00000000003c2a48	add	x8, sp, #0x8
00000000003c2a4c	bl	__ZNK4Page28GetPageInternRectInOwnCoordsEv
00000000003c2a50	ldur	q0, [sp, #0x18]
00000000003c2a54	ldur	q1, [sp, #0x8]
00000000003c2a58	stp	q1, q0, [sp, #0x70]
00000000003c2a5c	ldr	d1, [x19, #0x18]
00000000003c2a60	ldr	d0, [sp, #0x70]
00000000003c2a64	ldr	d2, [sp, #0x88]
00000000003c2a68	stp	d1, d0, [sp, #0x78]
00000000003c2a6c	fsub	d2, d2, d1
00000000003c2a70	str	d2, [sp, #0x88]
00000000003c2a74	ldr	w8, [x19, #0x8]
00000000003c2a78	cbz	w8, 0x3c2a9c
00000000003c2a7c	fadd	d1, d1, d2
00000000003c2a80	fmov	d2, #0.50000000
00000000003c2a84	fmul	d1, d1, d2
00000000003c2a88	ldr	d3, [sp, #0x40]
00000000003c2a8c	ldr	d4, [sp, #0x50]
00000000003c2a90	fadd	d3, d3, d4
00000000003c2a94	fmul	d2, d3, d2
00000000003c2a98	b	0x3c2aa0
00000000003c2a9c	ldr	d2, [sp, #0x40]
00000000003c2aa0	fsub	d1, d1, d2
00000000003c2aa4	ldr	d2, [sp, #0x38]
00000000003c2aa8	fsub	d0, d0, d2
00000000003c2aac	ldr	d2, [x19, #0x10]
00000000003c2ab0	fadd	d0, d0, d2
00000000003c2ab4	mov	x8, #0x3ff0000000000000
00000000003c2ab8	stp	x8, xzr, [sp, #0x8]
00000000003c2abc	stp	xzr, x8, [sp, #0x18]
00000000003c2ac0	movi	d2, #0000000000000000
00000000003c2ac4	fadd	d1, d1, d2
00000000003c2ac8	fadd	d0, d0, d2
00000000003c2acc	stp	d1, d0, [sp, #0x28]
00000000003c2ad0	add	x0, sp, #0x8
00000000003c2ad4	add	x1, sp, #0x58
00000000003c2ad8	mov	w2, #0x0
00000000003c2adc	bl	__Z13MoveStructureRKN2cs16MatrixTemplate2DIdEER11CDObjectSetI8CDObjectEb
00000000003c2ae0	ldr	x1, [sp, #0x60]
00000000003c2ae4	add	x0, sp, #0x58
00000000003c2ae8	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000003c2aec	ldur	x1, [x29, #-0x40]
00000000003c2af0	sub	x0, x29, #0x48
00000000003c2af4	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000003c2af8	str	w22, [x21]
00000000003c2afc	ldp	x29, x30, [sp, #0xe0]
00000000003c2b00	ldp	x20, x19, [sp, #0xd0]
00000000003c2b04	ldp	x22, x21, [sp, #0xc0]
00000000003c2b08	ldp	x24, x23, [sp, #0xb0]
00000000003c2b0c	add	sp, sp, #0xf0
00000000003c2b10	ret
00000000003c2b14	b	0x3c2b20
00000000003c2b18	b	0x3c2b20
00000000003c2b1c	b	0x3c2b20
00000000003c2b20	mov	x19, x0
00000000003c2b24	ldr	x1, [sp, #0x60]
00000000003c2b28	add	x0, sp, #0x58
00000000003c2b2c	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000003c2b30	b	0x3c2b3c
00000000003c2b34	b	0x3c2b38
00000000003c2b38	mov	x19, x0
00000000003c2b3c	ldur	x1, [x29, #-0x40]
00000000003c2b40	sub	x0, x29, #0x48
00000000003c2b44	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000003c2b48	b	0x3c2b50
00000000003c2b4c	mov	x19, x0
00000000003c2b50	str	w22, [x21]
00000000003c2b54	mov	x0, x19
00000000003c2b58	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `CDXDocumentMerger::CDXDocumentMerger(Page&)`

- **符号原名**：`__ZN17CDXDocumentMergerC2ER4Page`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：11 行

```asm
00000000003c287c	str	x1, [x0]
00000000003c2880	mov	w8, #0x1
00000000003c2884	str	w8, [x0, #0x8]
00000000003c2888	adrp	x8, 462 ; 0x590000
00000000003c288c	ldr	q0, [x8, #0x270]
00000000003c2890	str	q0, [x0, #0x10]
00000000003c2894	str	wzr, [x0, #0x20]
00000000003c2898	strb	wzr, [x0, #0x24]
00000000003c289c	stp	xzr, xzr, [x0, #0x30]
00000000003c28a0	str	xzr, [x0, #0x28]
00000000003c28a4	ret
```

### `CDXDocumentMerger::CDXDocumentMerger(Page&)`

- **符号原名**：`__ZN17CDXDocumentMergerC1ER4Page`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：11 行

```asm
00000000003c28a8	str	x1, [x0]
00000000003c28ac	mov	w8, #0x1
00000000003c28b0	str	w8, [x0, #0x8]
00000000003c28b4	adrp	x8, 462 ; 0x590000
00000000003c28b8	ldr	q0, [x8, #0x270]
00000000003c28bc	str	q0, [x0, #0x10]
00000000003c28c0	str	wzr, [x0, #0x20]
00000000003c28c4	strb	wzr, [x0, #0x24]
00000000003c28c8	stp	xzr, xzr, [x0, #0x30]
00000000003c28cc	str	xzr, [x0, #0x28]
00000000003c28d0	ret
```

