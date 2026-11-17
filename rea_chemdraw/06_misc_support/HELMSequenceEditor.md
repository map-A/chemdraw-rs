# 类反汇编规范：`HELMSequenceEditor`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：8

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `HELMSequenceEditor::HELMSequenceEditor(DocumentMac&)` | 2 | Trivial/Inline |
| `HELMSequenceEditor::HELMSequenceEditor(DocumentMac&)` | 2 | Trivial/Inline |
| `HELMSequenceEditor::Insert(std::__1::vector<boost::shared_ptr<cceMonomerTemplate const>, std::__1::allocator<boost::shared_ptr<cceMonomerTemplate const>>> const&)` | 555 | Complex |
| `HELMSequenceEditor::PerformEdit(std::__1::function<void ()>)` | 125 | Complex |
| `HELMSequenceEditor::InsertAt(boost::shared_ptr<cceMonomerTemplate const>, int)` | 144 | Complex |
| `HELMSequenceEditor::Replace(boost::shared_ptr<cceMonomerTemplate const>)` | 167 | Complex |
| `HELMSequenceEditor::GetMonomersInDocument() const` | 117 | Complex |
| `HELMSequenceEditor::MakeMonomersInDocumentActive(std::__1::set<boost::shared_ptr<cceMonomerTemplate const>, std::__1::less<boost::shared_ptr<cceMonomerTemplate const>>, std::__1::allocator<boost::shared_ptr<cceMonomerTemplate const>>> const&)` | 146 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `HELMSequenceEditor::Insert(std::__1::vector<boost::shared_ptr<cceMonomerTemplate const>, std::__1::allocator<boost::shared_ptr<cceMonomerTemplate const>>> const&)`

- **符号原名**：`__ZN18HELMSequenceEditor6InsertERKNSt3__16vectorIN5boost10shared_ptrIK18cceMonomerTemplateEENS0_9allocatorIS6_EEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：555 行

```asm
00000000003bfd74	sub	sp, sp, #0x160
00000000003bfd78	stp	x28, x27, [sp, #0x100]
00000000003bfd7c	stp	x26, x25, [sp, #0x110]
00000000003bfd80	stp	x24, x23, [sp, #0x120]
00000000003bfd84	stp	x22, x21, [sp, #0x130]
00000000003bfd88	stp	x20, x19, [sp, #0x140]
00000000003bfd8c	stp	x29, x30, [sp, #0x150]
00000000003bfd90	add	x29, sp, #0x150
00000000003bfd94	mov	x21, x1
00000000003bfd98	mov	x20, x0
00000000003bfd9c	mov	x25, x8
00000000003bfda0	adrp	x8, 699 ; 0x67a000
00000000003bfda4	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
00000000003bfda8	ldr	x8, [x8]
00000000003bfdac	stur	x8, [x29, #-0x60]
00000000003bfdb0	str	wzr, [x25]
00000000003bfdb4	mov	x26, x25
00000000003bfdb8	str	xzr, [x26, #0x8]!
00000000003bfdbc	stp	xzr, xzr, [x25, #0x10]
00000000003bfdc0	ldr	x8, [x0]
00000000003bfdc4	ldr	x0, [x8, #0x260]
00000000003bfdc8	bl	__ZNK15SequenceHandler28GetActiveBondAttachmentIndexEv
00000000003bfdcc	str	w0, [sp, #0x4c]
00000000003bfdd0	ldp	x24, x23, [x21]
00000000003bfdd4	sub	x22, x23, x24
00000000003bfdd8	asr	x8, x22, #4
00000000003bfddc	sub	x8, x8, #0x1
00000000003bfde0	cmp	x8, #0x3
00000000003bfde4	b.hs	0x3c02ec
00000000003bfde8	cmp	x22, #0x10
00000000003bfdec	b.ne	0x3bfe5c
00000000003bfdf0	sub	x8, x29, #0x78
00000000003bfdf4	add	x21, x8, #0x8
00000000003bfdf8	ldp	x19, x8, [x24]
00000000003bfdfc	stp	x19, x8, [x29, #-0x78]
00000000003bfe00	cbz	x8, 0x3bfe10
00000000003bfe04	add	x8, x8, #0x8
00000000003bfe08	mov	w9, #0x1
00000000003bfe0c	ldadd	w9, w8, [x8]
00000000003bfe10	stp	xzr, xzr, [sp, #0x30]
00000000003bfe14	str	xzr, [sp, #0x40]
00000000003bfe18	add	x8, sp, #0x30
00000000003bfe1c	str	x8, [sp, #0xa0]
00000000003bfe20	strb	wzr, [sp, #0xa8]
00000000003bfe24	mov	w0, #0x10
00000000003bfe28	bl	0x5759bc ; symbol stub for: __Znwm
00000000003bfe2c	stp	x0, x0, [sp, #0x30]
00000000003bfe30	add	x8, x0, #0x10
00000000003bfe34	str	x8, [sp, #0x40]
00000000003bfe38	ldur	x9, [x29, #-0x70]
00000000003bfe3c	stp	x19, x9, [x0]
00000000003bfe40	cbz	x9, 0x3bfe50
00000000003bfe44	add	x9, x9, #0x8
00000000003bfe48	mov	w10, #0x1
00000000003bfe4c	ldadd	w10, w9, [x9]
00000000003bfe50	str	x8, [sp, #0x38]
00000000003bfe54	mov	x0, x21
00000000003bfe58	b	0x3c025c
00000000003bfe5c	stp	x26, x25, [sp, #0x20]
00000000003bfe60	stp	xzr, xzr, [sp, #0x70]
00000000003bfe64	stp	xzr, xzr, [sp, #0x60]
00000000003bfe68	stp	xzr, xzr, [sp, #0x50]
00000000003bfe6c	cmp	x24, x23
00000000003bfe70	b.eq	0x3c0358
00000000003bfe74	mov	x27, #0x0
00000000003bfe78	mov	x21, #0x0
00000000003bfe7c	mov	x28, #0x0
00000000003bfe80	add	x8, sp, #0xa0
00000000003bfe84	add	x25, x8, #0x8
00000000003bfe88	add	x8, sp, #0x50
00000000003bfe8c	add	x9, x8, #0x8
00000000003bfe90	add	x8, sp, #0x60
00000000003bfe94	add	x8, x8, #0x8
00000000003bfe98	stp	x9, x8, [sp, #0x8]
00000000003bfe9c	add	x8, sp, #0x70
00000000003bfea0	add	x8, x8, #0x8
00000000003bfea4	str	x8, [sp, #0x18]
00000000003bfea8	mov	w19, #0x1
00000000003bfeac	ldr	x0, [x24]
00000000003bfeb0	bl	0x574e70 ; symbol stub for: __ZNK18cceMonomerTemplate16GetNaturalAnalogEv
00000000003bfeb4	ldrsb	w8, [x0, #0x17]
00000000003bfeb8	tbnz	w8, #0x1f, 0x3bfed0
00000000003bfebc	ldr	q0, [x0]
00000000003bfec0	ldr	x8, [x0, #0x10]
00000000003bfec4	str	x8, [sp, #0xb0]
00000000003bfec8	str	q0, [sp, #0xa0]
00000000003bfecc	b	0x3bfedc
00000000003bfed0	ldp	x1, x2, [x0]
00000000003bfed4	add	x0, sp, #0xa0
00000000003bfed8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000003bfedc	ldr	x0, [x24]
00000000003bfee0	bl	0x574e64 ; symbol stub for: __ZNK18cceMonomerTemplate14GetPolymerTypeEv
00000000003bfee4	cmp	w0, #0x8
00000000003bfee8	b.ne	0x3bfefc
00000000003bfeec	add	x0, sp, #0xa0
00000000003bfef0	bl	0x573e2c ; symbol stub for: __ZN18cceMonomerTemplate21IsNaturalAnalogRiboseERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000003bfef4	mov	x26, x0
00000000003bfef8	b	0x3bff00
00000000003bfefc	mov	w26, #0x0
00000000003bff00	ldrsb	w8, [sp, #0xb7]
00000000003bff04	tbnz	w8, #0x1f, 0x3bff40
00000000003bff08	cbz	w26, 0x3bff4c
00000000003bff0c	ldp	x26, x8, [x24]
00000000003bff10	str	x8, [sp, #0xa8]
00000000003bff14	cbz	x8, 0x3bff24
00000000003bff18	add	x8, x8, #0x8
00000000003bff1c	ldadd	w19, w8, [x8]
00000000003bff20	ldr	x8, [sp, #0xa8]
00000000003bff24	ldr	x9, [sp, #0x78]
00000000003bff28	stp	x26, x8, [sp, #0x70]
00000000003bff2c	stp	x27, x9, [sp, #0xa0]
00000000003bff30	mov	x0, x25
00000000003bff34	bl	__ZN5boost6detail12shared_countD2Ev
00000000003bff38	mov	x27, x26
00000000003bff3c	b	0x3bffe0
00000000003bff40	ldr	x0, [sp, #0xa0]
00000000003bff44	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003bff48	cbnz	w26, 0x3bff0c
00000000003bff4c	ldr	x0, [x24]
00000000003bff50	bl	0x574e58 ; symbol stub for: __ZNK18cceMonomerTemplate14GetMonomerTypeEv
00000000003bff54	mov	x26, x0
00000000003bff58	ldr	x0, [x24]
00000000003bff5c	bl	0x574e64 ; symbol stub for: __ZNK18cceMonomerTemplate14GetPolymerTypeEv
00000000003bff60	cmp	w0, #0x8
00000000003bff64	b.ne	0x3bffa4
00000000003bff68	cmp	w26, #0x4
00000000003bff6c	b.ne	0x3bffa4
00000000003bff70	ldp	x26, x8, [x24]
00000000003bff74	str	x8, [sp, #0xa8]
00000000003bff78	cbz	x8, 0x3bff88
00000000003bff7c	add	x8, x8, #0x8
00000000003bff80	ldadd	w19, w8, [x8]
00000000003bff84	ldr	x8, [sp, #0xa8]
00000000003bff88	ldr	x9, [sp, #0x68]
00000000003bff8c	stp	x26, x8, [sp, #0x60]
00000000003bff90	stp	x21, x9, [sp, #0xa0]
00000000003bff94	mov	x0, x25
00000000003bff98	bl	__ZN5boost6detail12shared_countD2Ev
00000000003bff9c	mov	x21, x26
00000000003bffa0	b	0x3bffe0
00000000003bffa4	mov	x0, x24
00000000003bffa8	bl	__ZN12_GLOBAL__N_114IsRNAPhosphateERKN5boost10shared_ptrIK18cceMonomerTemplateEE
00000000003bffac	cbz	w0, 0x3bffe0
00000000003bffb0	ldp	x26, x8, [x24]
00000000003bffb4	str	x8, [sp, #0xa8]
00000000003bffb8	cbz	x8, 0x3bffc8
00000000003bffbc	add	x8, x8, #0x8
00000000003bffc0	ldadd	w19, w8, [x8]
00000000003bffc4	ldr	x8, [sp, #0xa8]
00000000003bffc8	ldr	x9, [sp, #0x58]
00000000003bffcc	stp	x26, x8, [sp, #0x50]
00000000003bffd0	stp	x28, x9, [sp, #0xa0]
00000000003bffd4	mov	x0, x25
00000000003bffd8	bl	__ZN5boost6detail12shared_countD2Ev
00000000003bffdc	mov	x28, x26
00000000003bffe0	add	x24, x24, #0x10
00000000003bffe4	cmp	x24, x23
00000000003bffe8	b.ne	0x3bfeac
00000000003bffec	cmp	x22, #0x20
00000000003bfff0	b.ne	0x3c00b4
00000000003bfff4	cbz	x27, 0x3c0360
00000000003bfff8	cbz	x21, 0x3c0190
00000000003bfffc	ldr	x8, [sp, #0x78]
00000000003c0000	stp	x27, x8, [sp, #0xa0]
00000000003c0004	cbz	x8, 0x3c0014
00000000003c0008	add	x8, x8, #0x8
00000000003c000c	mov	w9, #0x1
00000000003c0010	ldadd	w9, w8, [x8]
00000000003c0014	ldr	x8, [sp, #0x68]
00000000003c0018	stp	x21, x8, [sp, #0xb0]
00000000003c001c	ldp	x26, x25, [sp, #0x20]
00000000003c0020	cbz	x8, 0x3c0030
00000000003c0024	add	x8, x8, #0x8
00000000003c0028	mov	w9, #0x1
00000000003c002c	ldadd	w9, w8, [x8]
00000000003c0030	stp	xzr, xzr, [sp, #0x30]
00000000003c0034	str	xzr, [sp, #0x40]
00000000003c0038	add	x8, sp, #0x30
00000000003c003c	stur	x8, [x29, #-0x78]
00000000003c0040	sturb	wzr, [x29, #-0x70]
00000000003c0044	mov	w0, #0x20
00000000003c0048	bl	0x5759bc ; symbol stub for: __Znwm
00000000003c004c	mov	x8, #0x0
00000000003c0050	stp	x0, x0, [sp, #0x30]
00000000003c0054	add	x9, x0, #0x20
00000000003c0058	str	x9, [sp, #0x40]
00000000003c005c	add	x9, sp, #0xa0
00000000003c0060	mov	w10, #0x1
00000000003c0064	add	x12, x0, x8
00000000003c0068	add	x11, x9, x8
00000000003c006c	ldp	x13, x11, [x11]
00000000003c0070	stp	x13, x11, [x12]
00000000003c0074	cbz	x11, 0x3c0080
00000000003c0078	add	x11, x11, #0x8
00000000003c007c	ldadd	w10, w11, [x11]
00000000003c0080	add	x8, x8, #0x10
00000000003c0084	cmp	x8, #0x20
00000000003c0088	b.ne	0x3c0064
00000000003c008c	add	x8, x0, x8
00000000003c0090	str	x8, [sp, #0x38]
00000000003c0094	mov	w19, #0x18
00000000003c0098	add	x21, sp, #0xa0
00000000003c009c	add	x0, x21, x19
00000000003c00a0	bl	__ZN5boost6detail12shared_countD2Ev
00000000003c00a4	sub	x19, x19, #0x10
00000000003c00a8	cmn	x19, #0x8
00000000003c00ac	b.ne	0x3c009c
00000000003c00b0	b	0x3c0248
00000000003c00b4	cbz	x27, 0x3c03c4
00000000003c00b8	cbz	x21, 0x3c03c4
00000000003c00bc	cbz	x28, 0x3c03c4
00000000003c00c0	ldr	x8, [sp, #0x78]
00000000003c00c4	stp	x27, x8, [sp, #0xa0]
00000000003c00c8	cbz	x8, 0x3c00d8
00000000003c00cc	add	x8, x8, #0x8
00000000003c00d0	mov	w9, #0x1
00000000003c00d4	ldadd	w9, w8, [x8]
00000000003c00d8	ldr	x8, [sp, #0x68]
00000000003c00dc	stp	x21, x8, [sp, #0xb0]
00000000003c00e0	ldp	x26, x25, [sp, #0x20]
00000000003c00e4	cbz	x8, 0x3c00f4
00000000003c00e8	add	x8, x8, #0x8
00000000003c00ec	mov	w9, #0x1
00000000003c00f0	ldadd	w9, w8, [x8]
00000000003c00f4	ldr	x8, [sp, #0x58]
00000000003c00f8	stp	x28, x8, [sp, #0xc0]
00000000003c00fc	cbz	x8, 0x3c010c
00000000003c0100	add	x8, x8, #0x8
00000000003c0104	mov	w9, #0x1
00000000003c0108	ldadd	w9, w8, [x8]
00000000003c010c	stp	xzr, xzr, [sp, #0x30]
00000000003c0110	str	xzr, [sp, #0x40]
00000000003c0114	add	x8, sp, #0x30
00000000003c0118	stur	x8, [x29, #-0x78]
00000000003c011c	sturb	wzr, [x29, #-0x70]
00000000003c0120	mov	w0, #0x30
00000000003c0124	bl	0x5759bc ; symbol stub for: __Znwm
00000000003c0128	mov	x8, #0x0
00000000003c012c	stp	x0, x0, [sp, #0x30]
00000000003c0130	add	x9, x0, #0x30
00000000003c0134	str	x9, [sp, #0x40]
00000000003c0138	add	x9, sp, #0xa0
00000000003c013c	mov	w10, #0x1
00000000003c0140	add	x12, x0, x8
00000000003c0144	add	x11, x9, x8
00000000003c0148	ldp	x13, x11, [x11]
00000000003c014c	stp	x13, x11, [x12]
00000000003c0150	cbz	x11, 0x3c015c
00000000003c0154	add	x11, x11, #0x8
00000000003c0158	ldadd	w10, w11, [x11]
; ... (truncated 305 instructions)
```

### `HELMSequenceEditor::Replace(boost::shared_ptr<cceMonomerTemplate const>)`

- **符号原名**：`__ZN18HELMSequenceEditor7ReplaceEN5boost10shared_ptrIK18cceMonomerTemplateEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：167 行

```asm
00000000003c0a54	stp	x28, x27, [sp, #-0x60]!
00000000003c0a58	stp	x26, x25, [sp, #0x10]
00000000003c0a5c	stp	x24, x23, [sp, #0x20]
00000000003c0a60	stp	x22, x21, [sp, #0x30]
00000000003c0a64	stp	x20, x19, [sp, #0x40]
00000000003c0a68	stp	x29, x30, [sp, #0x50]
00000000003c0a6c	add	x29, sp, #0x50
00000000003c0a70	sub	sp, sp, #0x2e0
00000000003c0a74	mov	x20, x1
00000000003c0a78	mov	x21, x0
00000000003c0a7c	mov	x19, x8
00000000003c0a80	bl	__ZN17LocatableServiceTI17cceMonomerManagerE10GetServiceEv
00000000003c0a84	mov	x0, x20
00000000003c0a88	bl	0x573d18 ; symbol stub for: __ZN17cceMonomerManager13CreateMonomerERKN5boost10shared_ptrIK18cceMonomerTemplateEE
00000000003c0a8c	ldr	x8, [x21]
00000000003c0a90	ldr	x20, [x8, #0x260]
00000000003c0a94	ldr	x8, [x20, #0x20]
00000000003c0a98	cbz	x8, 0x3c0c0c
00000000003c0a9c	mov	x1, x0
00000000003c0aa0	adrp	x23, 844 ; 0x70c000
00000000003c0aa4	add	x23, x23, #0x768
00000000003c0aa8	ldrh	w8, [x23]
00000000003c0aac	add	w8, w8, #0x1
00000000003c0ab0	strh	w8, [x23]
00000000003c0ab4	mov	x8, x19
00000000003c0ab8	mov	x0, x20
00000000003c0abc	bl	__ZN15SequenceHandler18ReplaceHELMMonomerERK10cceMonomer
00000000003c0ac0	sub	x21, x29, #0x68
00000000003c0ac4	sub	x8, x29, #0x68
00000000003c0ac8	mov	x0, x20
00000000003c0acc	bl	__ZNK15SequenceHandler26GetActiveSequenceFragmentsEv
00000000003c0ad0	ldur	x25, [x29, #-0x68]
00000000003c0ad4	add	x24, x21, #0x8
00000000003c0ad8	cmp	x25, x24
00000000003c0adc	b.eq	0x3c0bcc
00000000003c0ae0	add	x8, sp, #0x58
00000000003c0ae4	add	x21, x8, #0x238
00000000003c0ae8	adrp	x8, 703 ; 0x67f000
00000000003c0aec	add	x8, x8, #0x120
00000000003c0af0	add	x26, x8, #0x10
00000000003c0af4	ldr	x8, [x25, #0x20]
00000000003c0af8	ldr	x22, [x8, #0x70]
00000000003c0afc	add	x1, x8, #0xf0
00000000003c0b00	sub	x0, x29, #0x80
00000000003c0b04	bl	__ZNSt3__13setIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEEC2B8ue170006ERKS7_
00000000003c0b08	add	x8, sp, #0x20
00000000003c0b0c	sub	x1, x29, #0x80
00000000003c0b10	mov	x0, x22
00000000003c0b14	bl	__ZN15BracketAnalyzer31GetExtendedSelectionForBracketsER4PageRK11CDObjectSetI8CDObjectE
00000000003c0b18	add	x0, sp, #0x58
00000000003c0b1c	add	x2, sp, #0x20
00000000003c0b20	mov	x1, x22
00000000003c0b24	mov	w3, #0x0
00000000003c0b28	bl	__ZN14CdSetSelectionC2EPK4PageRK11CDObjectSetI8CDObjectEb
00000000003c0b2c	ldr	x1, [sp, #0x28]
00000000003c0b30	add	x0, sp, #0x20
00000000003c0b34	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000003c0b38	add	x0, sp, #0x20
00000000003c0b3c	add	x1, sp, #0x58
00000000003c0b40	bl	__ZN15BracketAnalyzerC1ERK11CdSelection
00000000003c0b44	add	x8, sp, #0x8
00000000003c0b48	add	x0, sp, #0x20
00000000003c0b4c	bl	__Z21GetBracketOrientationRK15BracketAnalyzer
00000000003c0b50	add	x0, sp, #0x20
00000000003c0b54	add	x1, sp, #0x8
00000000003c0b58	bl	__Z16RelocateBracketsRK15BracketAnalyzerPNSt3__13mapIP9CDBracketbNS2_4lessIS5_EENS2_9allocatorINS2_4pairIKS5_bEEEEEE
00000000003c0b5c	ldr	x1, [sp, #0x10]
00000000003c0b60	add	x0, sp, #0x8
00000000003c0b64	bl	__ZNSt3__16__treeINS_12__value_typeIP9CDBracketbEENS_19__map_value_compareIS3_S4_NS_4lessIS3_EELb1EEENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
00000000003c0b68	add	x0, sp, #0x20
00000000003c0b6c	bl	__ZN15BracketAnalyzerD1Ev
00000000003c0b70	str	x26, [sp, #0x58]
00000000003c0b74	ldr	x1, [sp, #0x298]
00000000003c0b78	mov	x0, x21
00000000003c0b7c	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000003c0b80	add	x0, sp, #0x58
00000000003c0b84	bl	__ZN11CdSelectionD2Ev
00000000003c0b88	ldur	x1, [x29, #-0x78]
00000000003c0b8c	sub	x0, x29, #0x80
00000000003c0b90	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000003c0b94	ldr	x9, [x25, #0x8]
00000000003c0b98	cbz	x9, 0x3c0bac
00000000003c0b9c	mov	x8, x9
00000000003c0ba0	ldr	x9, [x9]
00000000003c0ba4	cbnz	x9, 0x3c0b9c
00000000003c0ba8	b	0x3c0bc0
00000000003c0bac	ldr	x8, [x25, #0x10]
00000000003c0bb0	ldr	x9, [x8]
00000000003c0bb4	cmp	x9, x25
00000000003c0bb8	mov	x25, x8
00000000003c0bbc	b.ne	0x3c0bac
00000000003c0bc0	mov	x25, x8
00000000003c0bc4	cmp	x8, x24
00000000003c0bc8	b.ne	0x3c0af4
00000000003c0bcc	ldur	x1, [x29, #-0x60]
00000000003c0bd0	sub	x0, x29, #0x68
00000000003c0bd4	bl	__ZNSt3__16__treeIP10CDFragmentNS_4lessIS2_EENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000003c0bd8	mov	x0, x20
00000000003c0bdc	bl	__ZN15SequenceHandler26MoveToNextResidueToReplaceEv
00000000003c0be0	ldrh	w8, [x23]
00000000003c0be4	sub	w8, w8, #0x1
00000000003c0be8	strh	w8, [x23]
00000000003c0bec	add	sp, sp, #0x2e0
00000000003c0bf0	ldp	x29, x30, [sp, #0x50]
00000000003c0bf4	ldp	x20, x19, [sp, #0x40]
00000000003c0bf8	ldp	x22, x21, [sp, #0x30]
00000000003c0bfc	ldp	x24, x23, [sp, #0x20]
00000000003c0c00	ldp	x26, x25, [sp, #0x10]
00000000003c0c04	ldp	x28, x27, [sp], #0x60
00000000003c0c08	ret
00000000003c0c0c	mov	w0, #0x10
00000000003c0c10	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
00000000003c0c14	mov	x19, x0
00000000003c0c18	adrp	x1, 626 ; 0x632000
00000000003c0c1c	add	x1, x1, #0x124 ; literal pool for: "Choose a monomer to replace or a position to insert"
00000000003c0c20	bl	0x5753ec ; symbol stub for: __ZNSt13runtime_errorC1EPKc
00000000003c0c24	adrp	x1, 698 ; 0x67a000
00000000003c0c28	ldr	x1, [x1, #0x968] ; literal pool symbol address: __ZTISt13runtime_error
00000000003c0c2c	adrp	x2, 698 ; 0x67a000
00000000003c0c30	ldr	x2, [x2, #0x2e8] ; literal pool symbol address: __ZNSt13runtime_errorD1Ev
00000000003c0c34	mov	x0, x19
00000000003c0c38	bl	0x575a58 ; symbol stub for: ___cxa_throw
00000000003c0c3c	mov	x20, x0
00000000003c0c40	mov	x0, x19
00000000003c0c44	bl	0x575a10 ; symbol stub for: ___cxa_free_exception
00000000003c0c48	b	0x3c0ce0
00000000003c0c4c	b	0x3c0c50
00000000003c0c50	mov	x20, x0
00000000003c0c54	b	0x3c0cc4
00000000003c0c58	mov	x20, x0
00000000003c0c5c	b	0x3c0cd4
00000000003c0c60	mov	x20, x0
00000000003c0c64	ldr	x1, [sp, #0x10]
00000000003c0c68	add	x0, sp, #0x8
00000000003c0c6c	bl	__ZNSt3__16__treeINS_12__value_typeIP9CDBracketbEENS_19__map_value_compareIS3_S4_NS_4lessIS3_EELb1EEENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
00000000003c0c70	b	0x3c0c78
00000000003c0c74	mov	x20, x0
00000000003c0c78	add	x0, sp, #0x20
00000000003c0c7c	bl	__ZN15BracketAnalyzerD1Ev
00000000003c0c80	b	0x3c0c88
00000000003c0c84	mov	x20, x0
00000000003c0c88	add	x0, sp, #0x58
00000000003c0c8c	bl	__ZN14CdSetSelectionD1Ev
00000000003c0c90	b	0x3c0cac
00000000003c0c94	mov	x20, x0
00000000003c0c98	ldr	x1, [sp, #0x28]
00000000003c0c9c	add	x0, sp, #0x20
00000000003c0ca0	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000003c0ca4	b	0x3c0cac
00000000003c0ca8	mov	x20, x0
00000000003c0cac	ldur	x1, [x29, #-0x78]
00000000003c0cb0	sub	x0, x29, #0x80
00000000003c0cb4	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000003c0cb8	ldur	x1, [x29, #-0x60]
00000000003c0cbc	sub	x0, x29, #0x68
00000000003c0cc0	bl	__ZNSt3__16__treeIP10CDFragmentNS_4lessIS2_EENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000003c0cc4	ldrsb	w8, [x19, #0x1f]
00000000003c0cc8	tbz	w8, #0x1f, 0x3c0cd4
00000000003c0ccc	ldr	x0, [x19, #0x8]
00000000003c0cd0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003c0cd4	ldrh	w8, [x23]
00000000003c0cd8	sub	w8, w8, #0x1
00000000003c0cdc	strh	w8, [x23]
00000000003c0ce0	mov	x0, x20
00000000003c0ce4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
00000000003c0ce8	mov	x20, x0
00000000003c0cec	b	0x3c0cb8
```

### `HELMSequenceEditor::MakeMonomersInDocumentActive(std::__1::set<boost::shared_ptr<cceMonomerTemplate const>, std::__1::less<boost::shared_ptr<cceMonomerTemplate const>>, std::__1::allocator<boost::shared_ptr<cceMonomerTemplate const>>> const&)`

- **符号原名**：`__ZN18HELMSequenceEditor28MakeMonomersInDocumentActiveERKNSt3__13setIN5boost10shared_ptrIK18cceMonomerTemplateEENS0_4lessIS6_EENS0_9allocatorIS6_EEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：146 行

```asm
00000000003c0ec4	sub	sp, sp, #0xa0
00000000003c0ec8	stp	x24, x23, [sp, #0x60]
00000000003c0ecc	stp	x22, x21, [sp, #0x70]
00000000003c0ed0	stp	x20, x19, [sp, #0x80]
00000000003c0ed4	stp	x29, x30, [sp, #0x90]
00000000003c0ed8	add	x29, sp, #0x90
00000000003c0edc	mov	x19, x1
00000000003c0ee0	ldr	x0, [x0]
00000000003c0ee4	ldr	x20, [x0, #0x260]
00000000003c0ee8	add	x8, sp, #0x48
00000000003c0eec	add	x8, x8, #0x8
00000000003c0ef0	stp	xzr, xzr, [sp, #0x50]
00000000003c0ef4	str	x8, [sp, #0x48]
00000000003c0ef8	bl	__ZNK12DocumentBase10AllObjectsEv
00000000003c0efc	mov	x21, x0
00000000003c0f00	ldr	x8, [x0]
00000000003c0f04	ldr	x8, [x8, #0xe8]
00000000003c0f08	blr	x8
00000000003c0f0c	ldr	x21, [x21, #0x20]
00000000003c0f10	ldr	x23, [x21], #0x8
00000000003c0f14	cmp	x23, x21
00000000003c0f18	b.eq	0x3c0fdc
00000000003c0f1c	add	x22, x19, #0x8
00000000003c0f20	add	x8, sp, #0x30
00000000003c0f24	add	x19, x8, #0x8
00000000003c0f28	ldr	x0, [x23, #0x20]
00000000003c0f2c	str	x0, [sp, #0x40]
00000000003c0f30	bl	__ZNK6CDAtom13IsHELMMonomerEv
00000000003c0f34	cbz	w0, 0x3c0fa4
00000000003c0f38	ldr	x0, [sp, #0x40]
00000000003c0f3c	add	x8, sp, #0x30
00000000003c0f40	bl	__ZNK6CDAtom18GetMonomerTemplateEv
00000000003c0f44	ldr	x8, [sp, #0x30]
00000000003c0f48	cbz	x8, 0x3c1018
00000000003c0f4c	ldr	x10, [x22]
00000000003c0f50	cbz	x10, 0x3c0f9c
00000000003c0f54	ldr	x8, [sp, #0x38]
00000000003c0f58	mov	x9, x22
00000000003c0f5c	ldr	x11, [x10, #0x28]
00000000003c0f60	add	x12, x10, #0x8
00000000003c0f64	cmp	x11, x8
00000000003c0f68	csel	x11, x12, x10, lo
00000000003c0f6c	csel	x9, x9, x10, lo
00000000003c0f70	ldr	x10, [x11]
00000000003c0f74	cbnz	x10, 0x3c0f5c
00000000003c0f78	cmp	x9, x22
00000000003c0f7c	b.eq	0x3c0f9c
00000000003c0f80	ldr	x9, [x9, #0x28]
00000000003c0f84	cmp	x8, x9
00000000003c0f88	b.lo	0x3c0f9c
00000000003c0f8c	add	x0, sp, #0x48
00000000003c0f90	add	x1, sp, #0x40
00000000003c0f94	add	x2, sp, #0x40
00000000003c0f98	bl	__ZNSt3__16__treeIP6CDAtomNS_4lessIS2_EENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
00000000003c0f9c	mov	x0, x19
00000000003c0fa0	bl	__ZN5boost6detail12shared_countD2Ev
00000000003c0fa4	ldr	x9, [x23, #0x8]
00000000003c0fa8	cbz	x9, 0x3c0fbc
00000000003c0fac	mov	x8, x9
00000000003c0fb0	ldr	x9, [x9]
00000000003c0fb4	cbnz	x9, 0x3c0fac
00000000003c0fb8	b	0x3c0fd0
00000000003c0fbc	ldr	x8, [x23, #0x10]
00000000003c0fc0	ldr	x9, [x8]
00000000003c0fc4	cmp	x9, x23
00000000003c0fc8	mov	x23, x8
00000000003c0fcc	b.ne	0x3c0fbc
00000000003c0fd0	mov	x23, x8
00000000003c0fd4	cmp	x8, x21
00000000003c0fd8	b.ne	0x3c0f28
00000000003c0fdc	mov	x0, x20
00000000003c0fe0	mov	w1, #0x1
00000000003c0fe4	bl	__ZN15SequenceHandler21SetBiopolymerEditModeENS_18BiopolymerEditModeE
00000000003c0fe8	add	x1, sp, #0x48
00000000003c0fec	mov	x0, x20
00000000003c0ff0	bl	__ZN15SequenceHandler14SetActiveAtomsERKNSt3__13setIP6CDAtomNS0_4lessIS3_EENS0_9allocatorIS3_EEEE
00000000003c0ff4	ldr	x1, [sp, #0x50]
00000000003c0ff8	add	x0, sp, #0x48
00000000003c0ffc	bl	__ZNSt3__16__treeIP6CDAtomNS_4lessIS2_EENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000003c1000	ldp	x29, x30, [sp, #0x90]
00000000003c1004	ldp	x20, x19, [sp, #0x80]
00000000003c1008	ldp	x22, x21, [sp, #0x70]
00000000003c100c	ldp	x24, x23, [sp, #0x60]
00000000003c1010	add	sp, sp, #0xa0
00000000003c1014	ret
00000000003c1018	mov	w0, #0x20
00000000003c101c	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
00000000003c1020	mov	x20, x0
00000000003c1024	adrp	x1, 625 ; 0x632000
00000000003c1028	add	x1, x1, #0x158 ; literal pool for: "monomerTemplate != nullptr"
00000000003c102c	add	x0, sp, #0x18
00000000003c1030	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003c1034	adrp	x1, 625 ; 0x632000
00000000003c1038	add	x1, x1, #0x173 ; literal pool for: "/Users/jenkins/workspace/DSK/develop/ChemDrawMac/source/ChemDraw/DLLs/ChemDrawBase/X-Platform/HELMSequenceEditor.cpp"
00000000003c103c	mov	x0, sp
00000000003c1040	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003c1044	mov	w22, #0x1
00000000003c1048	add	x1, sp, #0x18
00000000003c104c	mov	x2, sp
00000000003c1050	mov	x0, x20
00000000003c1054	mov	w3, #0x171
00000000003c1058	bl	0x574060 ; symbol stub for: __ZN22InternalErrorExceptionC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_i
00000000003c105c	mov	w22, #0x0
00000000003c1060	adrp	x1, 697 ; 0x67a000
00000000003c1064	ldr	x1, [x1, #0x878] ; literal pool symbol address: __ZTI22InternalErrorException
00000000003c1068	adrp	x2, 696 ; 0x679000
00000000003c106c	ldr	x2, [x2, #0x3a0] ; literal pool symbol address: __ZN22InternalErrorExceptionD1Ev
00000000003c1070	mov	x0, x20
00000000003c1074	bl	0x575a58 ; symbol stub for: ___cxa_throw
00000000003c1078	brk	#0x1
00000000003c107c	mov	x21, x0
00000000003c1080	b	0x3c10e4
00000000003c1084	b	0x3c10f4
00000000003c1088	b	0x3c10f4
00000000003c108c	mov	x21, x0
00000000003c1090	ldrsb	w8, [sp, #0x17]
00000000003c1094	tbz	w8, #0x1f, 0x3c10a0
00000000003c1098	ldr	x0, [sp]
00000000003c109c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003c10a0	ldrsb	w8, [sp, #0x2f]
00000000003c10a4	tbz	w8, #0x1f, 0x3c10b8
00000000003c10a8	ldr	x0, [sp, #0x18]
00000000003c10ac	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003c10b0	tbnz	w22, #0x0, 0x3c10dc
00000000003c10b4	b	0x3c10e4
00000000003c10b8	cbnz	w22, 0x3c10dc
00000000003c10bc	b	0x3c10e4
00000000003c10c0	mov	x21, x0
00000000003c10c4	ldrsb	w8, [sp, #0x2f]
00000000003c10c8	tbz	w8, #0x1f, 0x3c10dc
00000000003c10cc	ldr	x0, [sp, #0x18]
00000000003c10d0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003c10d4	b	0x3c10dc
00000000003c10d8	mov	x21, x0
00000000003c10dc	mov	x0, x20
00000000003c10e0	bl	0x575a10 ; symbol stub for: ___cxa_free_exception
00000000003c10e4	mov	x0, x19
00000000003c10e8	bl	__ZN5boost6detail12shared_countD2Ev
00000000003c10ec	b	0x3c10f8
00000000003c10f0	b	0x3c10f4
00000000003c10f4	mov	x21, x0
00000000003c10f8	ldr	x1, [sp, #0x50]
00000000003c10fc	add	x0, sp, #0x48
00000000003c1100	bl	__ZNSt3__16__treeIP6CDAtomNS_4lessIS2_EENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000003c1104	mov	x0, x21
00000000003c1108	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `HELMSequenceEditor::InsertAt(boost::shared_ptr<cceMonomerTemplate const>, int)`

- **符号原名**：`__ZN18HELMSequenceEditor8InsertAtEN5boost10shared_ptrIK18cceMonomerTemplateEEi`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：144 行

```asm
00000000003c0814	stp	x28, x27, [sp, #-0x50]!
00000000003c0818	stp	x24, x23, [sp, #0x10]
00000000003c081c	stp	x22, x21, [sp, #0x20]
00000000003c0820	stp	x20, x19, [sp, #0x30]
00000000003c0824	stp	x29, x30, [sp, #0x40]
00000000003c0828	add	x29, sp, #0x40
00000000003c082c	sub	sp, sp, #0x2e0
00000000003c0830	mov	x19, x2
00000000003c0834	mov	x21, x1
00000000003c0838	ldr	x8, [x0]
00000000003c083c	ldr	x20, [x8, #0x260]
00000000003c0840	mov	x0, x20
00000000003c0844	bl	__ZNK15SequenceHandler24GetActiveSequenceResidueEv
00000000003c0848	mov	x22, x0
00000000003c084c	cbnz	w19, 0x3c086c
00000000003c0850	cbz	x22, 0x3c086c
00000000003c0854	mov	x0, x22
00000000003c0858	bl	__ZNK6CDAtom18GetHELMMonomerTypeEv
00000000003c085c	cmp	w0, #0x1
00000000003c0860	b.ne	0x3c0870
00000000003c0864	mov	w22, #0x1
00000000003c0868	b	0x3c0884
00000000003c086c	cbz	x22, 0x3c0884
00000000003c0870	mov	x0, x22
00000000003c0874	bl	__ZNK6CDAtom18GetHELMMonomerTypeEv
00000000003c0878	cmp	w0, #0x4
00000000003c087c	cset	w8, eq
00000000003c0880	lsl	w22, w8, #1
00000000003c0884	bl	__ZN17LocatableServiceTI17cceMonomerManagerE10GetServiceEv
00000000003c0888	mov	x0, x21
00000000003c088c	bl	0x573d18 ; symbol stub for: __ZN17cceMonomerManager13CreateMonomerERKN5boost10shared_ptrIK18cceMonomerTemplateEE
00000000003c0890	mov	x1, x0
00000000003c0894	mov	x0, x20
00000000003c0898	mov	x2, x19
00000000003c089c	mov	x3, x22
00000000003c08a0	bl	__ZN15SequenceHandler17InsertHELMMonomerERK10cceMonomerii
00000000003c08a4	mov	x19, x0
00000000003c08a8	sub	x21, x29, #0x58
00000000003c08ac	sub	x8, x29, #0x58
00000000003c08b0	mov	x0, x20
00000000003c08b4	bl	__ZNK15SequenceHandler26GetActiveSequenceFragmentsEv
00000000003c08b8	ldur	x23, [x29, #-0x58]
00000000003c08bc	add	x22, x21, #0x8
00000000003c08c0	cmp	x23, x22
00000000003c08c4	b.eq	0x3c09b4
00000000003c08c8	add	x8, sp, #0x58
00000000003c08cc	add	x20, x8, #0x238
00000000003c08d0	adrp	x8, 703 ; 0x67f000
00000000003c08d4	add	x8, x8, #0x120
00000000003c08d8	add	x24, x8, #0x10
00000000003c08dc	ldr	x8, [x23, #0x20]
00000000003c08e0	ldr	x21, [x8, #0x70]
00000000003c08e4	add	x1, x8, #0xf0
00000000003c08e8	sub	x0, x29, #0x70
00000000003c08ec	bl	__ZNSt3__13setIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEEC2B8ue170006ERKS7_
00000000003c08f0	add	x8, sp, #0x20
00000000003c08f4	sub	x1, x29, #0x70
00000000003c08f8	mov	x0, x21
00000000003c08fc	bl	__ZN15BracketAnalyzer31GetExtendedSelectionForBracketsER4PageRK11CDObjectSetI8CDObjectE
00000000003c0900	add	x0, sp, #0x58
00000000003c0904	add	x2, sp, #0x20
00000000003c0908	mov	x1, x21
00000000003c090c	mov	w3, #0x0
00000000003c0910	bl	__ZN14CdSetSelectionC2EPK4PageRK11CDObjectSetI8CDObjectEb
00000000003c0914	ldr	x1, [sp, #0x28]
00000000003c0918	add	x0, sp, #0x20
00000000003c091c	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000003c0920	add	x0, sp, #0x20
00000000003c0924	add	x1, sp, #0x58
00000000003c0928	bl	__ZN15BracketAnalyzerC1ERK11CdSelection
00000000003c092c	add	x8, sp, #0x8
00000000003c0930	add	x0, sp, #0x20
00000000003c0934	bl	__Z21GetBracketOrientationRK15BracketAnalyzer
00000000003c0938	add	x0, sp, #0x20
00000000003c093c	add	x1, sp, #0x8
00000000003c0940	bl	__Z16RelocateBracketsRK15BracketAnalyzerPNSt3__13mapIP9CDBracketbNS2_4lessIS5_EENS2_9allocatorINS2_4pairIKS5_bEEEEEE
00000000003c0944	ldr	x1, [sp, #0x10]
00000000003c0948	add	x0, sp, #0x8
00000000003c094c	bl	__ZNSt3__16__treeINS_12__value_typeIP9CDBracketbEENS_19__map_value_compareIS3_S4_NS_4lessIS3_EELb1EEENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
00000000003c0950	add	x0, sp, #0x20
00000000003c0954	bl	__ZN15BracketAnalyzerD1Ev
00000000003c0958	str	x24, [sp, #0x58]
00000000003c095c	ldr	x1, [sp, #0x298]
00000000003c0960	mov	x0, x20
00000000003c0964	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000003c0968	add	x0, sp, #0x58
00000000003c096c	bl	__ZN11CdSelectionD2Ev
00000000003c0970	ldur	x1, [x29, #-0x68]
00000000003c0974	sub	x0, x29, #0x70
00000000003c0978	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000003c097c	ldr	x9, [x23, #0x8]
00000000003c0980	cbz	x9, 0x3c0994
00000000003c0984	mov	x8, x9
00000000003c0988	ldr	x9, [x9]
00000000003c098c	cbnz	x9, 0x3c0984
00000000003c0990	b	0x3c09a8
00000000003c0994	ldr	x8, [x23, #0x10]
00000000003c0998	ldr	x9, [x8]
00000000003c099c	cmp	x9, x23
00000000003c09a0	mov	x23, x8
00000000003c09a4	b.ne	0x3c0994
00000000003c09a8	mov	x23, x8
00000000003c09ac	cmp	x8, x22
00000000003c09b0	b.ne	0x3c08dc
00000000003c09b4	ldur	x1, [x29, #-0x50]
00000000003c09b8	sub	x0, x29, #0x58
00000000003c09bc	bl	__ZNSt3__16__treeIP10CDFragmentNS_4lessIS2_EENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000003c09c0	mov	x0, x19
00000000003c09c4	add	sp, sp, #0x2e0
00000000003c09c8	ldp	x29, x30, [sp, #0x40]
00000000003c09cc	ldp	x20, x19, [sp, #0x30]
00000000003c09d0	ldp	x22, x21, [sp, #0x20]
00000000003c09d4	ldp	x24, x23, [sp, #0x10]
00000000003c09d8	ldp	x28, x27, [sp], #0x50
00000000003c09dc	ret
00000000003c09e0	mov	x19, x0
00000000003c09e4	ldr	x1, [sp, #0x10]
00000000003c09e8	add	x0, sp, #0x8
00000000003c09ec	bl	__ZNSt3__16__treeINS_12__value_typeIP9CDBracketbEENS_19__map_value_compareIS3_S4_NS_4lessIS3_EELb1EEENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
00000000003c09f0	b	0x3c09f8
00000000003c09f4	mov	x19, x0
00000000003c09f8	add	x0, sp, #0x20
00000000003c09fc	bl	__ZN15BracketAnalyzerD1Ev
00000000003c0a00	b	0x3c0a08
00000000003c0a04	mov	x19, x0
00000000003c0a08	add	x0, sp, #0x58
00000000003c0a0c	bl	__ZN14CdSetSelectionD1Ev
00000000003c0a10	b	0x3c0a2c
00000000003c0a14	mov	x19, x0
00000000003c0a18	ldr	x1, [sp, #0x28]
00000000003c0a1c	add	x0, sp, #0x20
00000000003c0a20	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000003c0a24	b	0x3c0a2c
00000000003c0a28	mov	x19, x0
00000000003c0a2c	ldur	x1, [x29, #-0x68]
00000000003c0a30	sub	x0, x29, #0x70
00000000003c0a34	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000003c0a38	ldur	x1, [x29, #-0x50]
00000000003c0a3c	sub	x0, x29, #0x58
00000000003c0a40	bl	__ZNSt3__16__treeIP10CDFragmentNS_4lessIS2_EENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000003c0a44	mov	x0, x19
00000000003c0a48	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
00000000003c0a4c	mov	x19, x0
00000000003c0a50	b	0x3c0a38
```

### `HELMSequenceEditor::PerformEdit(std::__1::function<void ()>)`

- **符号原名**：`__ZN18HELMSequenceEditor11PerformEditENSt3__18functionIFvvEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：125 行

```asm
00000000003c0620	sub	sp, sp, #0x90
00000000003c0624	stp	x24, x23, [sp, #0x50]
00000000003c0628	stp	x22, x21, [sp, #0x60]
00000000003c062c	stp	x20, x19, [sp, #0x70]
00000000003c0630	stp	x29, x30, [sp, #0x80]
00000000003c0634	add	x29, sp, #0x80
00000000003c0638	mov	x19, x1
00000000003c063c	mov	x21, x0
00000000003c0640	adrp	x23, 844 ; 0x70c000
00000000003c0644	add	x23, x23, #0x768
00000000003c0648	ldrh	w8, [x23]
00000000003c064c	add	w8, w8, #0x1
00000000003c0650	strh	w8, [x23]
00000000003c0654	ldr	x22, [x0]
00000000003c0658	ldr	x20, [x22, #0x260]
00000000003c065c	ldr	x8, [x20, #0x20]
00000000003c0660	cmp	x8, #0x1
00000000003c0664	b.eq	0x3c0670
00000000003c0668	ldrb	w8, [x20, #0x50]
00000000003c066c	cbz	w8, 0x3c0738
00000000003c0670	mov	x0, x20
00000000003c0674	stp	xzr, xzr, [sp]
00000000003c0678	str	xzr, [sp, #0x10]
00000000003c067c	bl	__ZNK15SequenceHandler24GetActiveSequenceResidueEv
00000000003c0680	cbz	x0, 0x3c06ac
00000000003c0684	ldr	x0, [x22, #0x260]
00000000003c0688	bl	__ZNK15SequenceHandler24GetActiveSequenceResidueEv
00000000003c068c	ldr	x8, [x0]
00000000003c0690	ldr	x9, [x8, #0x1f8]
00000000003c0694	add	x8, sp, #0x20
00000000003c0698	blr	x9
00000000003c069c	ldr	q0, [sp, #0x20]
00000000003c06a0	str	q0, [sp]
00000000003c06a4	ldr	d0, [sp, #0x30]
00000000003c06a8	b	0x3c06c4
00000000003c06ac	ldr	x8, [x22, #0x260]
00000000003c06b0	ldrb	w9, [x8, #0x50]
00000000003c06b4	cbz	w9, 0x3c0750
00000000003c06b8	ldr	d0, [x8, #0x48]
00000000003c06bc	ldur	q1, [x8, #0x38]
00000000003c06c0	str	q1, [sp]
00000000003c06c4	str	d0, [sp, #0x10]
00000000003c06c8	ldr	x0, [x21]
00000000003c06cc	bl	__ZNK12DocumentBase10AllObjectsEv
00000000003c06d0	bl	__ZNK11CdSelection19GetTitleBeingEditedEv
00000000003c06d4	cbz	x0, 0x3c06e4
00000000003c06d8	ldr	x0, [x21]
00000000003c06dc	mov	w1, #0x0
00000000003c06e0	bl	__ZN12DocumentBase10EndEditingEb
00000000003c06e4	ldr	x8, [x20, #0x20]
00000000003c06e8	cbnz	x8, 0x3c06f4
00000000003c06ec	ldr	x0, [x21]
00000000003c06f0	bl	__ZN12DocumentBase15ClearNewObjectsEv
00000000003c06f4	mov	x1, sp
00000000003c06f8	mov	x0, x20
00000000003c06fc	bl	__ZN15SequenceHandler24SetSequenceStartPositionERKN2cs15PointTemplate3DIdEE
00000000003c0700	ldr	x0, [x19, #0x18]
00000000003c0704	cbz	x0, 0x3c07a8
00000000003c0708	ldr	x8, [x0]
00000000003c070c	ldr	x8, [x8, #0x30]
00000000003c0710	blr	x8
00000000003c0714	ldrh	w8, [x23]
00000000003c0718	sub	w8, w8, #0x1
00000000003c071c	strh	w8, [x23]
00000000003c0720	ldp	x29, x30, [sp, #0x80]
00000000003c0724	ldp	x20, x19, [sp, #0x70]
00000000003c0728	ldp	x22, x21, [sp, #0x60]
00000000003c072c	ldp	x24, x23, [sp, #0x50]
00000000003c0730	add	sp, sp, #0x90
00000000003c0734	ret
00000000003c0738	mov	x0, x22
00000000003c073c	bl	__ZNK12DocumentBase13EmptyDocumentEv
00000000003c0740	cbz	w0, 0x3c07b0
00000000003c0744	ldr	x22, [x21]
00000000003c0748	ldr	x0, [x22, #0x260]
00000000003c074c	b	0x3c0674
00000000003c0750	ldr	x8, [x22]
00000000003c0754	ldr	x9, [x8, #0x70]
00000000003c0758	add	x8, sp, #0x40
00000000003c075c	mov	x0, x22
00000000003c0760	blr	x9
00000000003c0764	mov	x0, x22
00000000003c0768	bl	__ZNK12DocumentBase11GetMainPageEv
00000000003c076c	ldr	x0, [x0, #0x2b0]
00000000003c0770	add	x8, sp, #0x20
00000000003c0774	add	x1, sp, #0x40
00000000003c0778	bl	__ZNK8DocScale15CurToInternRectERKN2cs12RectTemplateIiEE
00000000003c077c	ldp	d1, d0, [sp, #0x20]
00000000003c0780	ldr	d2, [sp, #0x30]
00000000003c0784	fadd	d1, d1, d2
00000000003c0788	fmov	d2, #0.50000000
00000000003c078c	fmul	d1, d1, d2
00000000003c0790	str	xzr, [sp, #0x10]
00000000003c0794	adrp	x8, 458 ; 0x58a000
00000000003c0798	ldr	d2, [x8, #0xda0]
00000000003c079c	fadd	d0, d0, d2
00000000003c07a0	stp	d0, d1, [sp]
00000000003c07a4	b	0x3c06c8
00000000003c07a8	bl	__ZNSt3__125__throw_bad_function_callB8ue170006Ev
00000000003c07ac	b	0x3c07e0
00000000003c07b0	mov	w0, #0x10
00000000003c07b4	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
00000000003c07b8	mov	x20, x0
00000000003c07bc	adrp	x1, 626 ; 0x632000
00000000003c07c0	add	x1, x1, #0x124 ; literal pool for: "Choose a monomer to replace or a position to insert"
00000000003c07c4	bl	0x5753ec ; symbol stub for: __ZNSt13runtime_errorC1EPKc
00000000003c07c8	adrp	x1, 698 ; 0x67a000
00000000003c07cc	ldr	x1, [x1, #0x968] ; literal pool symbol address: __ZTISt13runtime_error
00000000003c07d0	adrp	x2, 698 ; 0x67a000
00000000003c07d4	ldr	x2, [x2, #0x2e8] ; literal pool symbol address: __ZNSt13runtime_errorD1Ev
00000000003c07d8	mov	x0, x20
00000000003c07dc	bl	0x575a58 ; symbol stub for: ___cxa_throw
00000000003c07e0	brk	#0x1
00000000003c07e4	b	0x3c07fc
00000000003c07e8	mov	x19, x0
00000000003c07ec	mov	x0, x20
00000000003c07f0	bl	0x575a10 ; symbol stub for: ___cxa_free_exception
00000000003c07f4	b	0x3c0800
00000000003c07f8	b	0x3c07fc
00000000003c07fc	mov	x19, x0
00000000003c0800	ldrh	w8, [x23]
00000000003c0804	sub	w8, w8, #0x1
00000000003c0808	strh	w8, [x23]
00000000003c080c	mov	x0, x19
00000000003c0810	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `HELMSequenceEditor::GetMonomersInDocument() const`

- **符号原名**：`__ZNK18HELMSequenceEditor21GetMonomersInDocumentEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：117 行

```asm
00000000003c0cf0	sub	sp, sp, #0x80
00000000003c0cf4	stp	x24, x23, [sp, #0x40]
00000000003c0cf8	stp	x22, x21, [sp, #0x50]
00000000003c0cfc	stp	x20, x19, [sp, #0x60]
00000000003c0d00	stp	x29, x30, [sp, #0x70]
00000000003c0d04	add	x29, sp, #0x70
00000000003c0d08	mov	x19, x8
00000000003c0d0c	str	xzr, [x8, #0x10]
00000000003c0d10	str	xzr, [x8, #0x8]!
00000000003c0d14	str	x8, [x19]
00000000003c0d18	ldr	x0, [x0]
00000000003c0d1c	bl	__ZNK12DocumentBase10AllObjectsEv
00000000003c0d20	mov	x20, x0
00000000003c0d24	ldr	x8, [x0]
00000000003c0d28	ldr	x8, [x8, #0xe8]
00000000003c0d2c	blr	x8
00000000003c0d30	ldr	x22, [x20, #0x20]
00000000003c0d34	ldr	x23, [x22], #0x8
00000000003c0d38	cmp	x23, x22
00000000003c0d3c	b.eq	0x3c0dbc
00000000003c0d40	add	x8, sp, #0x30
00000000003c0d44	add	x20, x8, #0x8
00000000003c0d48	ldr	x21, [x23, #0x20]
00000000003c0d4c	mov	x0, x21
00000000003c0d50	bl	__ZNK6CDAtom13IsHELMMonomerEv
00000000003c0d54	cbz	w0, 0x3c0d84
00000000003c0d58	add	x8, sp, #0x30
00000000003c0d5c	mov	x0, x21
00000000003c0d60	bl	__ZNK6CDAtom18GetMonomerTemplateEv
00000000003c0d64	ldr	x8, [sp, #0x30]
00000000003c0d68	cbz	x8, 0x3c0dd4
00000000003c0d6c	add	x1, sp, #0x30
00000000003c0d70	add	x2, sp, #0x30
00000000003c0d74	mov	x0, x19
00000000003c0d78	bl	__ZNSt3__16__treeIN5boost10shared_ptrIK18cceMonomerTemplateEENS_4lessIS5_EENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS5_JRKS5_EEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
00000000003c0d7c	mov	x0, x20
00000000003c0d80	bl	__ZN5boost6detail12shared_countD2Ev
00000000003c0d84	ldr	x9, [x23, #0x8]
00000000003c0d88	cbz	x9, 0x3c0d9c
00000000003c0d8c	mov	x8, x9
00000000003c0d90	ldr	x9, [x9]
00000000003c0d94	cbnz	x9, 0x3c0d8c
00000000003c0d98	b	0x3c0db0
00000000003c0d9c	ldr	x8, [x23, #0x10]
00000000003c0da0	ldr	x9, [x8]
00000000003c0da4	cmp	x9, x23
00000000003c0da8	mov	x23, x8
00000000003c0dac	b.ne	0x3c0d9c
00000000003c0db0	mov	x23, x8
00000000003c0db4	cmp	x8, x22
00000000003c0db8	b.ne	0x3c0d48
00000000003c0dbc	ldp	x29, x30, [sp, #0x70]
00000000003c0dc0	ldp	x20, x19, [sp, #0x60]
00000000003c0dc4	ldp	x22, x21, [sp, #0x50]
00000000003c0dc8	ldp	x24, x23, [sp, #0x40]
00000000003c0dcc	add	sp, sp, #0x80
00000000003c0dd0	ret
00000000003c0dd4	mov	w0, #0x20
00000000003c0dd8	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
00000000003c0ddc	mov	x21, x0
00000000003c0de0	adrp	x1, 626 ; 0x632000
00000000003c0de4	add	x1, x1, #0x158 ; literal pool for: "monomerTemplate != nullptr"
00000000003c0de8	add	x0, sp, #0x18
00000000003c0dec	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003c0df0	adrp	x1, 626 ; 0x632000
00000000003c0df4	add	x1, x1, #0x173 ; literal pool for: "/Users/jenkins/workspace/DSK/develop/ChemDrawMac/source/ChemDraw/DLLs/ChemDrawBase/X-Platform/HELMSequenceEditor.cpp"
00000000003c0df8	mov	x0, sp
00000000003c0dfc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000003c0e00	mov	w23, #0x1
00000000003c0e04	add	x1, sp, #0x18
00000000003c0e08	mov	x2, sp
00000000003c0e0c	mov	x0, x21
00000000003c0e10	mov	w3, #0x158
00000000003c0e14	bl	0x574060 ; symbol stub for: __ZN22InternalErrorExceptionC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_i
00000000003c0e18	mov	w23, #0x0
00000000003c0e1c	adrp	x1, 698 ; 0x67a000
00000000003c0e20	ldr	x1, [x1, #0x878] ; literal pool symbol address: __ZTI22InternalErrorException
00000000003c0e24	adrp	x2, 697 ; 0x679000
00000000003c0e28	ldr	x2, [x2, #0x3a0] ; literal pool symbol address: __ZN22InternalErrorExceptionD1Ev
00000000003c0e2c	mov	x0, x21
00000000003c0e30	bl	0x575a58 ; symbol stub for: ___cxa_throw
00000000003c0e34	brk	#0x1
00000000003c0e38	b	0x3c0eac
00000000003c0e3c	mov	x22, x0
00000000003c0e40	ldrsb	w8, [sp, #0x17]
00000000003c0e44	tbz	w8, #0x1f, 0x3c0e50
00000000003c0e48	ldr	x0, [sp]
00000000003c0e4c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003c0e50	ldrsb	w8, [sp, #0x2f]
00000000003c0e54	tbz	w8, #0x1f, 0x3c0e68
00000000003c0e58	ldr	x0, [sp, #0x18]
00000000003c0e5c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003c0e60	tbnz	w23, #0x0, 0x3c0e8c
00000000003c0e64	b	0x3c0e9c
00000000003c0e68	cbnz	w23, 0x3c0e8c
00000000003c0e6c	b	0x3c0e9c
00000000003c0e70	mov	x22, x0
00000000003c0e74	ldrsb	w8, [sp, #0x2f]
00000000003c0e78	tbz	w8, #0x1f, 0x3c0e8c
00000000003c0e7c	ldr	x0, [sp, #0x18]
00000000003c0e80	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000003c0e84	b	0x3c0e8c
00000000003c0e88	mov	x22, x0
00000000003c0e8c	mov	x0, x21
00000000003c0e90	bl	0x575a10 ; symbol stub for: ___cxa_free_exception
00000000003c0e94	b	0x3c0e9c
00000000003c0e98	mov	x22, x0
00000000003c0e9c	mov	x0, x20
00000000003c0ea0	bl	__ZN5boost6detail12shared_countD2Ev
00000000003c0ea4	b	0x3c0eb0
00000000003c0ea8	b	0x3c0eac
00000000003c0eac	mov	x22, x0
00000000003c0eb0	ldr	x1, [x19, #0x8]
00000000003c0eb4	mov	x0, x19
00000000003c0eb8	bl	__ZNSt3__16__treeIN5boost10shared_ptrIK18cceMonomerTemplateEENS_4lessIS5_EENS_9allocatorIS5_EEE7destroyEPNS_11__tree_nodeIS5_PvEE
00000000003c0ebc	mov	x0, x22
00000000003c0ec0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

