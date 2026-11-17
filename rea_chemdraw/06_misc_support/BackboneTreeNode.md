# 类反汇编规范：`BackboneTreeNode`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：7

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `BackboneTreeNode::~BackboneTreeNode()` | 15 | Medium |
| `BackboneTreeNode::BackboneTreeNode(std::__1::vector<SequenceGraph::Node const*, std::__1::allocator<SequenceGraph::Node const*>> const&, unsigned long, CDAtom*)` | 8 | Medium |
| `BackboneTreeNode::BackboneTreeNode(std::__1::vector<SequenceGraph::Node const*, std::__1::allocator<SequenceGraph::Node const*>> const&, unsigned long, CDAtom*)` | 8 | Medium |
| `BackboneTreeNode::EmplaceChild(std::__1::vector<SequenceGraph::Node const*, std::__1::allocator<SequenceGraph::Node const*>> const&, unsigned long, CDAtom*)` | 94 | Complex |
| `BackboneTreeNode::AddCDAtom(CDAtom*)` | 11 | Medium |
| `BackboneTreeNode::RemoveCDAtom(CDAtom*)` | 10 | Medium |
| `BackboneTreeNode::CreateBackboneTree(SequenceGraph const&, std::__1::vector<SequenceGraph::Node const*, std::__1::allocator<SequenceGraph::Node const*>> const&)` | 130 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `BackboneTreeNode::CreateBackboneTree(SequenceGraph const&, std::__1::vector<SequenceGraph::Node const*, std::__1::allocator<SequenceGraph::Node const*>> const&)`

- **符号原名**：`__ZN16BackboneTreeNode18CreateBackboneTreeERK13SequenceGraphRKNSt3__16vectorIPKNS0_4NodeENS3_9allocatorIS7_EEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：130 行

```asm
00000000002fbe68	sub	sp, sp, #0xb0
00000000002fbe6c	stp	x24, x23, [sp, #0x70]
00000000002fbe70	stp	x22, x21, [sp, #0x80]
00000000002fbe74	stp	x20, x19, [sp, #0x90]
00000000002fbe78	stp	x29, x30, [sp, #0xa0]
00000000002fbe7c	add	x29, sp, #0xa0
00000000002fbe80	mov	x21, x1
00000000002fbe84	mov	x20, x0
00000000002fbe88	mov	x19, x8
00000000002fbe8c	movi.2d	v0, #0000000000000000
00000000002fbe90	stp	q0, q0, [sp, #0x40]
00000000002fbe94	str	q0, [sp, #0x30]
00000000002fbe98	add	x8, sp, #0x18
00000000002fbe9c	add	x8, x8, #0x8
00000000002fbea0	stp	xzr, xzr, [sp, #0x20]
00000000002fbea4	stp	xzr, x8, [sp, #0x10]
00000000002fbea8	mov	x8, sp
00000000002fbeac	add	x8, x8, #0x8
00000000002fbeb0	stp	x8, xzr, [sp]
00000000002fbeb4	stp	xzr, xzr, [x19]
00000000002fbeb8	stp	xzr, x1, [x19, #0x10]
00000000002fbebc	stp	q0, q0, [x19, #0x20]
00000000002fbec0	str	q0, [x19, #0x40]
00000000002fbec4	mov	w8, #0x3f800000
00000000002fbec8	str	w8, [x19, #0x50]
00000000002fbecc	stur	x19, [x29, #-0x38]
00000000002fbed0	add	x0, sp, #0x30
00000000002fbed4	sub	x1, x29, #0x38
00000000002fbed8	bl	__ZNSt3__15dequeIP16BackboneTreeNodeNS_9allocatorIS2_EEE9push_backEOS2_
00000000002fbedc	stur	x21, [x29, #-0x38]
00000000002fbee0	add	x0, sp, #0x18
00000000002fbee4	sub	x1, x29, #0x38
00000000002fbee8	sub	x2, x29, #0x38
00000000002fbeec	bl	__ZNSt3__16__treeIPKNS_6vectorIPKN13SequenceGraph4NodeENS_9allocatorIS5_EEEENS_4lessISA_EENS6_ISA_EEE25__emplace_unique_key_argsISA_JSA_EEENS_4pairINS_15__tree_iteratorISA_PNS_11__tree_nodeISA_PvEElEEbEERKT_DpOT0_
00000000002fbef0	ldr	x8, [sp, #0x58]
00000000002fbef4	cbz	x8, 0x2fbfe8
00000000002fbef8	ldr	x9, [sp, #0x38]
00000000002fbefc	ldr	x10, [sp, #0x50]
00000000002fbf00	lsr	x11, x10, #6
00000000002fbf04	and	x11, x11, #0x3fffffffffffff8
00000000002fbf08	ldr	x11, [x9, x11]
00000000002fbf0c	and	x12, x10, #0x1ff
00000000002fbf10	ldr	x21, [x11, x12, lsl #3]
00000000002fbf14	sub	x8, x8, #0x1
00000000002fbf18	add	x10, x10, #0x1
00000000002fbf1c	stp	x10, x8, [sp, #0x50]
00000000002fbf20	cmp	x10, #0x400
00000000002fbf24	b.lo	0x2fbf48
00000000002fbf28	ldr	x0, [x9]
00000000002fbf2c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002fbf30	ldr	x8, [sp, #0x38]
00000000002fbf34	ldr	x9, [sp, #0x50]
00000000002fbf38	add	x8, x8, #0x8
00000000002fbf3c	sub	x9, x9, #0x200
00000000002fbf40	str	x8, [sp, #0x38]
00000000002fbf44	str	x9, [sp, #0x50]
00000000002fbf48	ldr	x22, [x21, #0x18]
00000000002fbf4c	ldp	x8, x9, [x22]
00000000002fbf50	cmp	x9, x8
00000000002fbf54	b.eq	0x2fbfc0
00000000002fbf58	mov	x23, #0x0
00000000002fbf5c	add	x24, x21, #0x30
00000000002fbf60	ldr	x8, [x8, x23, lsl #3]
00000000002fbf64	ldr	x8, [x8, #0x8]
00000000002fbf68	stur	x8, [x29, #-0x38]
00000000002fbf6c	sub	x1, x29, #0x38
00000000002fbf70	sub	x2, x29, #0x38
00000000002fbf74	mov	x0, x24
00000000002fbf78	bl	__ZNSt3__112__hash_tableIP6CDAtomNS_4hashIS2_EENS_8equal_toIS2_EENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__hash_iteratorIPNS_11__hash_nodeIS2_PvEEEEbEERKT_DpOT0_
00000000002fbf7c	ldp	x8, x9, [x22]
00000000002fbf80	sub	x9, x9, x8
00000000002fbf84	cmp	x23, x9, asr #3
00000000002fbf88	b.hs	0x2fc020
00000000002fbf8c	ldr	x4, [x8, x23, lsl #3]
00000000002fbf90	add	x2, sp, #0x18
00000000002fbf94	mov	x3, sp
00000000002fbf98	mov	x0, x20
00000000002fbf9c	mov	x1, x21
00000000002fbfa0	mov	x5, #0x0
00000000002fbfa4	mov	x6, x23
00000000002fbfa8	bl	__ZN12_GLOBAL__N_19VisitNodeERK13SequenceGraphR16BackboneTreeNodeRNSt3__13setIPKNS5_6vectorIPKNS0_4NodeENS5_9allocatorISA_EEEENS5_4lessISF_EENSB_ISF_EEEERNS6_INS5_7variantIJP6CDAtomP18CDChemicalPropertyEEENSG_ISQ_EENSB_ISQ_EEEESA_SA_m
00000000002fbfac	add	x23, x23, #0x1
00000000002fbfb0	ldp	x8, x9, [x22]
00000000002fbfb4	sub	x9, x9, x8
00000000002fbfb8	cmp	x23, x9, asr #3
00000000002fbfbc	b.lo	0x2fbf60
00000000002fbfc0	ldp	x22, x21, [x21]
00000000002fbfc4	cmp	x22, x21
00000000002fbfc8	b.eq	0x2fbef0
00000000002fbfcc	ldr	x8, [x22]
00000000002fbfd0	stur	x8, [x29, #-0x38]
00000000002fbfd4	add	x0, sp, #0x30
00000000002fbfd8	sub	x1, x29, #0x38
00000000002fbfdc	bl	__ZNSt3__15dequeIP16BackboneTreeNodeNS_9allocatorIS2_EEE9push_backEOS2_
00000000002fbfe0	add	x22, x22, #0x8
00000000002fbfe4	b	0x2fbfc4
00000000002fbfe8	ldr	x1, [sp, #0x8]
00000000002fbfec	mov	x0, sp
00000000002fbff0	bl	__ZNSt3__16__treeINS_7variantIJP6CDAtomP18CDChemicalPropertyEEENS_4lessIS6_EENS_9allocatorIS6_EEE7destroyEPNS_11__tree_nodeIS6_PvEE
00000000002fbff4	ldr	x1, [sp, #0x20]
00000000002fbff8	add	x0, sp, #0x18
00000000002fbffc	bl	__ZNSt3__16__treeIPKNS_6vectorIPKN13SequenceGraph4NodeENS_9allocatorIS5_EEEENS_4lessISA_EENS6_ISA_EEE7destroyEPNS_11__tree_nodeISA_PvEE
00000000002fc000	add	x0, sp, #0x30
00000000002fc004	bl	__ZNSt3__15dequeIP16BackboneTreeNodeNS_9allocatorIS2_EEED2B8ue170006Ev
00000000002fc008	ldp	x29, x30, [sp, #0xa0]
00000000002fc00c	ldp	x20, x19, [sp, #0x90]
00000000002fc010	ldp	x22, x21, [sp, #0x80]
00000000002fc014	ldp	x24, x23, [sp, #0x70]
00000000002fc018	add	sp, sp, #0xb0
00000000002fc01c	ret
00000000002fc020	mov	x0, x22
00000000002fc024	bl	__ZNKSt3__16vectorIPKN13SequenceGraph4NodeENS_9allocatorIS4_EEE20__throw_out_of_rangeB8ue170006Ev
00000000002fc028	brk	#0x1
00000000002fc02c	b	0x2fc03c
00000000002fc030	b	0x2fc03c
00000000002fc034	b	0x2fc03c
00000000002fc038	b	0x2fc03c
00000000002fc03c	mov	x20, x0
00000000002fc040	mov	x0, x19
00000000002fc044	bl	__ZN16BackboneTreeNodeD1Ev
00000000002fc048	ldr	x1, [sp, #0x8]
00000000002fc04c	mov	x0, sp
00000000002fc050	bl	__ZNSt3__16__treeINS_7variantIJP6CDAtomP18CDChemicalPropertyEEENS_4lessIS6_EENS_9allocatorIS6_EEE7destroyEPNS_11__tree_nodeIS6_PvEE
00000000002fc054	ldr	x1, [sp, #0x20]
00000000002fc058	add	x0, sp, #0x18
00000000002fc05c	bl	__ZNSt3__16__treeIPKNS_6vectorIPKN13SequenceGraph4NodeENS_9allocatorIS5_EEEENS_4lessISA_EENS6_ISA_EEE7destroyEPNS_11__tree_nodeISA_PvEE
00000000002fc060	add	x0, sp, #0x30
00000000002fc064	bl	__ZNSt3__15dequeIP16BackboneTreeNodeNS_9allocatorIS2_EEED2B8ue170006Ev
00000000002fc068	mov	x0, x20
00000000002fc06c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `BackboneTreeNode::EmplaceChild(std::__1::vector<SequenceGraph::Node const*, std::__1::allocator<SequenceGraph::Node const*>> const&, unsigned long, CDAtom*)`

- **符号原名**：`__ZN16BackboneTreeNode12EmplaceChildERKNSt3__16vectorIPKN13SequenceGraph4NodeENS0_9allocatorIS5_EEEEmP6CDAtom`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：94 行

```asm
00000000002fbc9c	sub	sp, sp, #0x70
00000000002fbca0	stp	x24, x23, [sp, #0x30]
00000000002fbca4	stp	x22, x21, [sp, #0x40]
00000000002fbca8	stp	x20, x19, [sp, #0x50]
00000000002fbcac	stp	x29, x30, [sp, #0x60]
00000000002fbcb0	add	x29, sp, #0x60
00000000002fbcb4	mov	x21, x3
00000000002fbcb8	mov	x22, x2
00000000002fbcbc	mov	x23, x1
00000000002fbcc0	mov	x19, x0
00000000002fbcc4	mov	w0, #0x58
00000000002fbcc8	bl	0x5759bc ; symbol stub for: __Znwm
00000000002fbccc	mov	x20, x0
00000000002fbcd0	stp	xzr, xzr, [x0]
00000000002fbcd4	stp	xzr, x23, [x0, #0x10]
00000000002fbcd8	stp	x22, x21, [x0, #0x20]
00000000002fbcdc	movi.2d	v0, #0000000000000000
00000000002fbce0	stp	q0, q0, [x0, #0x30]
00000000002fbce4	mov	w8, #0x3f800000
00000000002fbce8	str	w8, [x0, #0x50]
00000000002fbcec	str	x0, [sp]
00000000002fbcf0	mov	x0, x19
00000000002fbcf4	ldr	x10, [x0, #0x10]!
00000000002fbcf8	ldur	x9, [x0, #-0x8]
00000000002fbcfc	cmp	x9, x10
00000000002fbd00	b.hs	0x2fbd14
00000000002fbd04	str	xzr, [sp]
00000000002fbd08	str	x20, [x9], #0x8
00000000002fbd0c	str	x9, [x19, #0x8]
00000000002fbd10	b	0x2fbdcc
00000000002fbd14	ldr	x8, [x19]
00000000002fbd18	sub	x11, x9, x8
00000000002fbd1c	asr	x21, x11, #3
00000000002fbd20	add	x11, x21, #0x1
00000000002fbd24	lsr	x12, x11, #61
00000000002fbd28	cbnz	x12, 0x2fbdf0
00000000002fbd2c	mov	x12, #0x7ffffffffffffff8
00000000002fbd30	sub	x10, x10, x8
00000000002fbd34	asr	x13, x10, #2
00000000002fbd38	cmp	x13, x11
00000000002fbd3c	csel	x11, x13, x11, hi
00000000002fbd40	cmp	x10, x12
00000000002fbd44	mov	x10, #0x1fffffffffffffff
00000000002fbd48	csel	x1, x11, x10, lo
00000000002fbd4c	str	x0, [sp, #0x28]
00000000002fbd50	cbz	x1, 0x2fbd60
00000000002fbd54	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorINS_10unique_ptrI16BackboneTreeNodeNS_14default_deleteIS3_EEEEEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERSA_m
00000000002fbd58	ldp	x8, x9, [x19]
00000000002fbd5c	b	0x2fbd64
00000000002fbd60	mov	x0, #0x0
00000000002fbd64	add	x10, x0, x21, lsl #3
00000000002fbd68	add	x11, x0, x1, lsl #3
00000000002fbd6c	str	x11, [sp, #0x20]
00000000002fbd70	str	xzr, [sp]
00000000002fbd74	mov	x11, x10
00000000002fbd78	str	x20, [x11], #0x8
00000000002fbd7c	str	x11, [sp, #0x18]
00000000002fbd80	cmp	x9, x8
00000000002fbd84	b.eq	0x2fbda8
00000000002fbd88	ldr	x11, [x9, #-0x8]!
00000000002fbd8c	str	xzr, [x9]
00000000002fbd90	str	x11, [x10, #-0x8]!
00000000002fbd94	cmp	x9, x8
00000000002fbd98	b.ne	0x2fbd88
00000000002fbd9c	ldp	x9, x8, [x19]
00000000002fbda0	ldr	x11, [sp, #0x18]
00000000002fbda4	b	0x2fbdac
00000000002fbda8	mov	x9, x8
00000000002fbdac	stp	x10, x11, [x19]
00000000002fbdb0	ldr	x10, [x19, #0x10]
00000000002fbdb4	ldr	x11, [sp, #0x20]
00000000002fbdb8	str	x11, [x19, #0x10]
00000000002fbdbc	stp	x8, x10, [sp, #0x18]
00000000002fbdc0	stp	x9, x9, [sp, #0x8]
00000000002fbdc4	add	x0, sp, #0x8
00000000002fbdc8	bl	__ZNSt3__114__split_bufferINS_10unique_ptrI16BackboneTreeNodeNS_14default_deleteIS2_EEEERNS_9allocatorIS5_EEED2Ev
00000000002fbdcc	mov	x0, sp
00000000002fbdd0	mov	x1, #0x0
00000000002fbdd4	bl	__ZNSt3__110unique_ptrI16BackboneTreeNodeNS_14default_deleteIS1_EEE5resetB8ue170006EPS1_
00000000002fbdd8	ldp	x29, x30, [sp, #0x60]
00000000002fbddc	ldp	x20, x19, [sp, #0x50]
00000000002fbde0	ldp	x22, x21, [sp, #0x40]
00000000002fbde4	ldp	x24, x23, [sp, #0x30]
00000000002fbde8	add	sp, sp, #0x70
00000000002fbdec	ret
00000000002fbdf0	mov	x0, x19
00000000002fbdf4	bl	__ZNKSt3__16vectorINS_10unique_ptrI16BackboneTreeNodeNS_14default_deleteIS2_EEEENS_9allocatorIS5_EEE20__throw_length_errorB8ue170006Ev
00000000002fbdf8	brk	#0x1
00000000002fbdfc	mov	x19, x0
00000000002fbe00	mov	x0, sp
00000000002fbe04	mov	x1, #0x0
00000000002fbe08	bl	__ZNSt3__110unique_ptrI16BackboneTreeNodeNS_14default_deleteIS1_EEE5resetB8ue170006EPS1_
00000000002fbe0c	mov	x0, x19
00000000002fbe10	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `BackboneTreeNode::~BackboneTreeNode()`

- **符号原名**：`__ZN16BackboneTreeNodeD1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：15 行

```asm
00000000002f0aec	sub	sp, sp, #0x30
00000000002f0af0	stp	x20, x19, [sp, #0x10]
00000000002f0af4	stp	x29, x30, [sp, #0x20]
00000000002f0af8	add	x29, sp, #0x20
00000000002f0afc	mov	x19, x0
00000000002f0b00	add	x0, x0, #0x30
00000000002f0b04	bl	__ZNSt3__112__hash_tableIP6CDAtomNS_4hashIS2_EENS_8equal_toIS2_EENS_9allocatorIS2_EEED2Ev
00000000002f0b08	str	x19, [sp, #0x8]
00000000002f0b0c	add	x0, sp, #0x8
00000000002f0b10	bl	__ZNSt3__16vectorINS_10unique_ptrI16BackboneTreeNodeNS_14default_deleteIS2_EEEENS_9allocatorIS5_EEE16__destroy_vectorclB8ue170006Ev
00000000002f0b14	mov	x0, x19
00000000002f0b18	ldp	x29, x30, [sp, #0x20]
00000000002f0b1c	ldp	x20, x19, [sp, #0x10]
00000000002f0b20	add	sp, sp, #0x30
00000000002f0b24	ret
```

### `BackboneTreeNode::AddCDAtom(CDAtom*)`

- **符号原名**：`__ZN16BackboneTreeNode9AddCDAtomEP6CDAtom`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：11 行

```asm
00000000002fbe14	sub	sp, sp, #0x20
00000000002fbe18	stp	x29, x30, [sp, #0x10]
00000000002fbe1c	add	x29, sp, #0x10
00000000002fbe20	str	x1, [sp, #0x8]
00000000002fbe24	add	x0, x0, #0x30
00000000002fbe28	add	x1, sp, #0x8
00000000002fbe2c	add	x2, sp, #0x8
00000000002fbe30	bl	__ZNSt3__112__hash_tableIP6CDAtomNS_4hashIS2_EENS_8equal_toIS2_EENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__hash_iteratorIPNS_11__hash_nodeIS2_PvEEEEbEERKT_DpOT0_
00000000002fbe34	ldp	x29, x30, [sp, #0x10]
00000000002fbe38	add	sp, sp, #0x20
00000000002fbe3c	ret
```

### `BackboneTreeNode::RemoveCDAtom(CDAtom*)`

- **符号原名**：`__ZN16BackboneTreeNode12RemoveCDAtomEP6CDAtom`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：10 行

```asm
00000000002fbe40	sub	sp, sp, #0x20
00000000002fbe44	stp	x29, x30, [sp, #0x10]
00000000002fbe48	add	x29, sp, #0x10
00000000002fbe4c	str	x1, [sp, #0x8]
00000000002fbe50	add	x0, x0, #0x30
00000000002fbe54	add	x1, sp, #0x8
00000000002fbe58	bl	__ZNSt3__112__hash_tableIP6CDAtomNS_4hashIS2_EENS_8equal_toIS2_EENS_9allocatorIS2_EEE14__erase_uniqueIS2_EEmRKT_
00000000002fbe5c	ldp	x29, x30, [sp, #0x10]
00000000002fbe60	add	sp, sp, #0x20
00000000002fbe64	ret
```

### `BackboneTreeNode::BackboneTreeNode(std::__1::vector<SequenceGraph::Node const*, std::__1::allocator<SequenceGraph::Node const*>> const&, unsigned long, CDAtom*)`

- **符号原名**：`__ZN16BackboneTreeNodeC2ERKNSt3__16vectorIPKN13SequenceGraph4NodeENS0_9allocatorIS5_EEEEmP6CDAtom`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：8 行

```asm
00000000002fbc5c	stp	xzr, xzr, [x0]
00000000002fbc60	stp	xzr, x1, [x0, #0x10]
00000000002fbc64	stp	x2, x3, [x0, #0x20]
00000000002fbc68	movi.2d	v0, #0000000000000000
00000000002fbc6c	stp	q0, q0, [x0, #0x30]
00000000002fbc70	mov	w8, #0x3f800000
00000000002fbc74	str	w8, [x0, #0x50]
00000000002fbc78	ret
```

### `BackboneTreeNode::BackboneTreeNode(std::__1::vector<SequenceGraph::Node const*, std::__1::allocator<SequenceGraph::Node const*>> const&, unsigned long, CDAtom*)`

- **符号原名**：`__ZN16BackboneTreeNodeC1ERKNSt3__16vectorIPKN13SequenceGraph4NodeENS0_9allocatorIS5_EEEEmP6CDAtom`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：8 行

```asm
00000000002fbc7c	stp	xzr, xzr, [x0]
00000000002fbc80	stp	xzr, x1, [x0, #0x10]
00000000002fbc84	stp	x2, x3, [x0, #0x20]
00000000002fbc88	movi.2d	v0, #0000000000000000
00000000002fbc8c	stp	q0, q0, [x0, #0x30]
00000000002fbc90	mov	w8, #0x3f800000
00000000002fbc94	str	w8, [x0, #0x50]
00000000002fbc98	ret
```

