# 类反汇编规范：`BetterSequenceCleaner`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：9

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `BetterSequenceCleaner::BetterSequenceCleaner()` | 16 | Medium |
| `BetterSequenceCleaner::BetterSequenceCleaner()` | 16 | Medium |
| `BetterSequenceCleaner::CanCleanFragment(CDFragment const&) const` | 152 | Complex |
| `BetterSequenceCleaner::CleanUpFragment(CDFragment&)` | 65 | Complex |
| `BetterSequenceCleaner::CleanUpSelf(CDFragment&) const` | 3145 | Complex |
| `BetterSequenceCleaner::PopulateNonMonomerProps(std::__1::vector<CDFragment*, std::__1::allocator<CDFragment*>> const&, std::__1::map<CDFragment const*, std::__1::set<CDChemicalProperty*, std::__1::less<CDChemicalProperty*>, std::__1::allocator<CDChemicalProperty*>>, std::__1::less<CDFragment const*>, std::__1::allocator<std::__1::pair<CDFragment const* const, std::__1::set<CDChemicalProperty*, std::__1::less<CDChemicalProperty*>, std::__1::allocator<CDChemicalProperty*>>>>>&)` | 282 | Complex |
| `BetterSequenceCleaner::CleanFragments(std::__1::vector<CDFragment*, std::__1::allocator<CDFragment*>> const&)` | 162 | Complex |
| `BetterSequenceCleaner::~BetterSequenceCleaner()` | 1 | Trivial/Inline |
| `BetterSequenceCleaner::~BetterSequenceCleaner()` | 5 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `BetterSequenceCleaner::CleanUpSelf(CDFragment&) const`

- **符号原名**：`__ZNK21BetterSequenceCleaner11CleanUpSelfER10CDFragment`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：3145 行

```asm
00000000000cbbf4	stp	d15, d14, [sp, #-0xa0]!
00000000000cbbf8	stp	d13, d12, [sp, #0x10]
00000000000cbbfc	stp	d11, d10, [sp, #0x20]
00000000000cbc00	stp	d9, d8, [sp, #0x30]
00000000000cbc04	stp	x28, x27, [sp, #0x40]
00000000000cbc08	stp	x26, x25, [sp, #0x50]
00000000000cbc0c	stp	x24, x23, [sp, #0x60]
00000000000cbc10	stp	x22, x21, [sp, #0x70]
00000000000cbc14	stp	x20, x19, [sp, #0x80]
00000000000cbc18	stp	x29, x30, [sp, #0x90]
00000000000cbc1c	add	x29, sp, #0x90
00000000000cbc20	sub	sp, sp, #0x8a0
00000000000cbc24	mov	x21, x1
00000000000cbc28	str	x0, [sp, #0x10]
00000000000cbc2c	adrp	x8, 1455 ; 0x67a000
00000000000cbc30	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
00000000000cbc34	ldr	x8, [x8]
00000000000cbc38	stur	x8, [x29, #-0xa8]
00000000000cbc3c	bl	__ZNK21BetterSequenceCleaner16CanCleanFragmentERK10CDFragment
00000000000cbc40	tbz	w0, #0x0, 0xce67c
00000000000cbc44	str	x21, [sp, #0x30]
00000000000cbc48	ldr	x22, [x21, #0xf0]!
00000000000cbc4c	add	x19, x21, #0x8
00000000000cbc50	cmp	x22, x19
00000000000cbc54	b.eq	0xce414
00000000000cbc58	mov	x20, #0x0
00000000000cbc5c	add	x24, sp, #0x230
00000000000cbc60	ldr	x0, [x22, #0x20]
00000000000cbc64	cbz	x0, 0xcbc78
00000000000cbc68	ldr	x8, [x0]
00000000000cbc6c	ldr	x8, [x8, #0xc0]
00000000000cbc70	blr	x8
00000000000cbc74	add	x20, x20, w0, uxtw
00000000000cbc78	ldr	x9, [x22, #0x8]
00000000000cbc7c	cbz	x9, 0xcbc90
00000000000cbc80	mov	x8, x9
00000000000cbc84	ldr	x9, [x9]
00000000000cbc88	cbnz	x9, 0xcbc80
00000000000cbc8c	b	0xcbca4
00000000000cbc90	ldr	x8, [x22, #0x10]
00000000000cbc94	ldr	x9, [x8]
00000000000cbc98	cmp	x9, x22
00000000000cbc9c	mov	x22, x8
00000000000cbca0	b.ne	0xcbc90
00000000000cbca4	mov	x22, x8
00000000000cbca8	cmp	x8, x19
00000000000cbcac	b.ne	0xcbc60
00000000000cbcb0	cbz	x20, 0xce414
00000000000cbcb4	ldr	x20, [sp, #0x30]
00000000000cbcb8	ldr	x8, [x20, #0x70]
00000000000cbcbc	ldr	x0, [x8, #0x8]
00000000000cbcc0	bl	__ZN12DocumentBase11GetMainPageEv
00000000000cbcc4	bl	__ZN4Page13ModifiedLassoEv
00000000000cbcc8	add	x8, sp, #0x4b0
00000000000cbccc	str	xzr, [sp, #0x4c0]
00000000000cbcd0	add	x8, x8, #0x8
00000000000cbcd4	str	xzr, [sp, #0x4b8]
00000000000cbcd8	str	x8, [sp, #0x8]
00000000000cbcdc	str	x8, [sp, #0x4b0]
00000000000cbce0	add	x19, sp, #0x630
00000000000cbce4	add	x8, sp, #0x630
00000000000cbce8	mov	x0, x20
00000000000cbcec	bl	__ZNK16CDGroupLikeThing8GetAtomsEv
00000000000cbcf0	ldr	x23, [sp, #0x630]
00000000000cbcf4	add	x19, x19, #0x8
00000000000cbcf8	cmp	x23, x19
00000000000cbcfc	b.eq	0xcbd88
00000000000cbd00	add	x20, sp, #0x4d0
00000000000cbd04	adrp	x22, 1455 ; 0x67a000
00000000000cbd08	ldr	x22, [x22, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000000cbd0c	ldr	x0, [x23, #0x20]
00000000000cbd10	str	x0, [sp, #0x4d0]
00000000000cbd14	ldr	x8, [x0]
00000000000cbd18	ldr	x9, [x8, #0x1f8]
00000000000cbd1c	add	x8, sp, #0x230
00000000000cbd20	blr	x9
00000000000cbd24	str	x20, [sp, #0x78]
00000000000cbd28	add	x0, sp, #0x4b0
00000000000cbd2c	add	x1, sp, #0x4d0
00000000000cbd30	add	x3, sp, #0x78
00000000000cbd34	add	x4, sp, #0x610
00000000000cbd38	mov	x2, x22
00000000000cbd3c	bl	__ZNSt3__16__treeINS_12__value_typeIPK6CDAtomN2cs15PointTemplate3DIdEEEENS_19__map_value_compareIS4_S8_NS_4lessIS4_EELb1EEENS_9allocatorIS8_EEE25__emplace_unique_key_argsIS4_JRKNS_21piecewise_construct_tENS_5tupleIJRKS4_EEENSK_IJEEEEEENS_4pairINS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
00000000000cbd40	ldr	q0, [x24]
00000000000cbd44	stur	q0, [x0, #0x28]
00000000000cbd48	ldr	d0, [sp, #0x240]
00000000000cbd4c	str	d0, [x0, #0x38]
00000000000cbd50	ldr	x9, [x23, #0x8]
00000000000cbd54	cbz	x9, 0xcbd68
00000000000cbd58	mov	x8, x9
00000000000cbd5c	ldr	x9, [x9]
00000000000cbd60	cbnz	x9, 0xcbd58
00000000000cbd64	b	0xcbd7c
00000000000cbd68	ldr	x8, [x23, #0x10]
00000000000cbd6c	ldr	x9, [x8]
00000000000cbd70	cmp	x9, x23
00000000000cbd74	mov	x23, x8
00000000000cbd78	b.ne	0xcbd68
00000000000cbd7c	mov	x23, x8
00000000000cbd80	cmp	x8, x19
00000000000cbd84	b.ne	0xcbd0c
00000000000cbd88	ldr	x1, [sp, #0x638]
00000000000cbd8c	add	x0, sp, #0x630
00000000000cbd90	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000cbd94	ldr	x19, [sp, #0x30]
00000000000cbd98	ldr	x8, [x19, #0x70]
00000000000cbd9c	ldr	x25, [x8, #0x8]
00000000000cbda0	add	x8, sp, #0x630
00000000000cbda4	mov	x0, x19
00000000000cbda8	bl	__ZNK16CDGroupLikeThing8GetAtomsEv
00000000000cbdac	add	x8, sp, #0x490
00000000000cbdb0	add	x0, sp, #0x630
00000000000cbdb4	bl	__ZNK11CDObjectSetI6CDAtomE18GetAveragePositionEv
00000000000cbdb8	ldr	x1, [sp, #0x638]
00000000000cbdbc	add	x0, sp, #0x630
00000000000cbdc0	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000cbdc4	ldr	x1, [x19, #0x70]
00000000000cbdc8	add	x0, sp, #0x230
00000000000cbdcc	mov	x2, x21
00000000000cbdd0	mov	w3, #0x0
00000000000cbdd4	bl	__ZN14CdSetSelectionC2EPK4PageRK11CDObjectSetI8CDObjectEb
00000000000cbdd8	add	x8, sp, #0x218
00000000000cbddc	add	x0, sp, #0x230
00000000000cbde0	bl	__Z17PerceiveAromaticsRK11CdSelection
00000000000cbde4	add	x0, sp, #0x200
00000000000cbde8	mov	x1, x21
00000000000cbdec	bl	__ZNSt3__13setIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEEC2B8ue170006ERKS7_
00000000000cbdf0	ldr	x20, [sp, #0x218]
00000000000cbdf4	add	x8, sp, #0x218
00000000000cbdf8	add	x19, x8, #0x8
00000000000cbdfc	cmp	x20, x19
00000000000cbe00	b.eq	0xcbe54
00000000000cbe04	ldr	x8, [x20, #0x20]
00000000000cbe08	str	x8, [sp, #0x630]
00000000000cbe0c	add	x0, sp, #0x200
00000000000cbe10	add	x1, sp, #0x630
00000000000cbe14	add	x2, sp, #0x630
00000000000cbe18	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
00000000000cbe1c	ldr	x9, [x20, #0x8]
00000000000cbe20	cbz	x9, 0xcbe34
00000000000cbe24	mov	x8, x9
00000000000cbe28	ldr	x9, [x9]
00000000000cbe2c	cbnz	x9, 0xcbe24
00000000000cbe30	b	0xcbe48
00000000000cbe34	ldr	x8, [x20, #0x10]
00000000000cbe38	ldr	x9, [x8]
00000000000cbe3c	cmp	x9, x20
00000000000cbe40	mov	x20, x8
00000000000cbe44	b.ne	0xcbe34
00000000000cbe48	mov	x20, x8
00000000000cbe4c	cmp	x8, x19
00000000000cbe50	b.ne	0xcbe04
00000000000cbe54	ldr	x8, [sp, #0x10]
00000000000cbe58	ldrb	w2, [x8, #0x70]
00000000000cbe5c	add	x19, sp, #0x78
00000000000cbe60	add	x0, sp, #0x78
00000000000cbe64	ldr	x1, [sp, #0x30]
00000000000cbe68	bl	__ZN31SequenceGraphRegularGridAdaptorC1ERK10CDFragmentb
00000000000cbe6c	ldp	x8, x9, [sp, #0x1e0]
00000000000cbe70	cmp	x8, x9
00000000000cbe74	b.eq	0xce3c0
00000000000cbe78	add	x0, x19, #0x28
00000000000cbe7c	str	x0, [sp, #0x60]
00000000000cbe80	bl	__ZNK13SequenceGraph8GetNodesEv
00000000000cbe84	ldp	x19, x20, [x0]
00000000000cbe88	cmp	x19, x20
00000000000cbe8c	b.eq	0xcc2c4
00000000000cbe90	add	x8, sp, #0x630
00000000000cbe94	add	x21, x8, #0x8
00000000000cbe98	ldr	x1, [x19]
00000000000cbe9c	add	x0, sp, #0x78
00000000000cbea0	bl	__ZN31SequenceGraphRegularGridAdaptor24GetGridNodeFromGraphNodeERKN13SequenceGraph4NodeE
00000000000cbea4	cbz	x0, 0xcc2b8
00000000000cbea8	ldr	x8, [x19]
00000000000cbeac	ldr	w9, [x8]
00000000000cbeb0	cmp	w9, #0x8
00000000000cbeb4	b.eq	0xcbf84
00000000000cbeb8	cmp	w9, #0x5
00000000000cbebc	b.ne	0xcc2b8
00000000000cbec0	ldr	x0, [x8, #0x8]
00000000000cbec4	mov	w1, #0x1
00000000000cbec8	bl	__ZN18CDChemicalProperty27GetRAtomFromExpandedResidueERK6CDAtomi
00000000000cbecc	mov	x23, x0
00000000000cbed0	ldr	x8, [x19]
00000000000cbed4	ldr	x0, [x8, #0x8]
00000000000cbed8	mov	w1, #0x2
00000000000cbedc	bl	__ZN18CDChemicalProperty27GetRAtomFromExpandedResidueERK6CDAtomi
00000000000cbee0	mov	x22, x0
00000000000cbee4	cmp	x23, #0x0
00000000000cbee8	ccmp	x0, #0x0, #0x4, ne
00000000000cbeec	b.eq	0xcc2b8
00000000000cbef0	stp	xzr, xzr, [x21]
00000000000cbef4	str	x21, [sp, #0x630]
00000000000cbef8	str	xzr, [sp, #0x4d8]
00000000000cbefc	str	xzr, [sp, #0x4d0]
00000000000cbf00	str	xzr, [sp, #0x4e0]
00000000000cbf04	str	xzr, [sp, #0x618]
00000000000cbf08	str	xzr, [sp, #0x610]
00000000000cbf0c	str	xzr, [sp, #0x620]
00000000000cbf10	add	x2, sp, #0x630
00000000000cbf14	add	x3, sp, #0x4d0
00000000000cbf18	add	x4, sp, #0x610
00000000000cbf1c	mov	x0, x23
00000000000cbf20	mov	x1, x22
00000000000cbf24	bl	__Z28FindShortestPathBetweenAtomsP6CDAtomS0_P11CDObjectSetIS_ERNSt3__16vectorIS0_NS4_9allocatorIS0_EEEERNS5_IP6CDBondNS6_ISB_EEEE
00000000000cbf28	ldr	x9, [sp, #0x4d8]
00000000000cbf2c	ldr	x8, [sp, #0x4d0]
00000000000cbf30	sub	x9, x9, x8
00000000000cbf34	cmp	x9, #0x11
00000000000cbf38	b.lo	0xcc150
00000000000cbf3c	add	x8, x9, x8
00000000000cbf40	ldur	x23, [x8, #-0x10]
00000000000cbf44	ldr	x8, [x22]
00000000000cbf48	ldr	x9, [x8, #0x1f8]
00000000000cbf4c	add	x8, sp, #0x5f8
00000000000cbf50	mov	x0, x22
00000000000cbf54	blr	x9
00000000000cbf58	ldr	d8, [sp, #0x600]
00000000000cbf5c	ldr	x8, [x23]
00000000000cbf60	ldr	x9, [x8, #0x1f8]
00000000000cbf64	add	x8, sp, #0x5e0
00000000000cbf68	mov	x0, x23
00000000000cbf6c	blr	x9
00000000000cbf70	ldr	d0, [sp, #0x5e8]
00000000000cbf74	fsub	d0, d8, d0
00000000000cbf78	fcmp	d0, #0.0
00000000000cbf7c	cset	w24, mi
00000000000cbf80	b	0xcc154
00000000000cbf84	ldr	x22, [x8, #0x8]
00000000000cbf88	stp	xzr, xzr, [x21]
00000000000cbf8c	str	x21, [sp, #0x630]
00000000000cbf90	mov	x0, x22
00000000000cbf94	bl	__ZNK6CDAtom18GetExpandedResidueEv
00000000000cbf98	add	x1, x0, #0x10
00000000000cbf9c	add	x0, sp, #0x630
00000000000cbfa0	bl	__ZN11CDObjectSetI6CDAtomE5UnionERKS_I8CDObjectE
00000000000cbfa4	mov	x0, x22
00000000000cbfa8	mov	w1, #0xf
00000000000cbfac	mov	w2, #0x1
00000000000cbfb0	bl	__ZNK6CDAtom9IsElementEib
00000000000cbfb4	cbz	w0, 0xcc2ac
00000000000cbfb8	mov	x0, x22
00000000000cbfbc	bl	__ZNK6CDAtom16GetChemicalBondsEv
00000000000cbfc0	ldp	x9, x8, [x0]
00000000000cbfc4	sub	x8, x8, x9
00000000000cbfc8	cmp	x8, #0x20
00000000000cbfcc	b.ne	0xcc2ac
00000000000cbfd0	mov	x0, x22
00000000000cbfd4	bl	__ZNK6CDAtom16GetChemicalBondsEv
00000000000cbfd8	ldp	x24, x26, [x0]
; ... (truncated 2895 instructions)
```

### `BetterSequenceCleaner::PopulateNonMonomerProps(std::__1::vector<CDFragment*, std::__1::allocator<CDFragment*>> const&, std::__1::map<CDFragment const*, std::__1::set<CDChemicalProperty*, std::__1::less<CDChemicalProperty*>, std::__1::allocator<CDChemicalProperty*>>, std::__1::less<CDFragment const*>, std::__1::allocator<std::__1::pair<CDFragment const* const, std::__1::set<CDChemicalProperty*, std::__1::less<CDChemicalProperty*>, std::__1::allocator<CDChemicalProperty*>>>>>&)`

- **符号原名**：`__ZN21BetterSequenceCleaner23PopulateNonMonomerPropsERKNSt3__16vectorIP10CDFragmentNS0_9allocatorIS3_EEEERNS0_3mapIPKS2_NS0_3setIP18CDChemicalPropertyNS0_4lessISE_EENS4_ISE_EEEENSF_ISB_EENS4_INS0_4pairIKSB_SI_EEEEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：282 行

```asm
00000000000cee14	sub	sp, sp, #0x170
00000000000cee18	stp	x28, x27, [sp, #0x110]
00000000000cee1c	stp	x26, x25, [sp, #0x120]
00000000000cee20	stp	x24, x23, [sp, #0x130]
00000000000cee24	stp	x22, x21, [sp, #0x140]
00000000000cee28	stp	x20, x19, [sp, #0x150]
00000000000cee2c	stp	x29, x30, [sp, #0x160]
00000000000cee30	add	x29, sp, #0x160
00000000000cee34	str	x2, [sp, #0x10]
00000000000cee38	ldp	x19, x20, [x1]
00000000000cee3c	cmp	x19, x20
00000000000cee40	b.eq	0xcf1b0
00000000000cee44	add	x8, sp, #0x40
00000000000cee48	add	x8, x8, #0x8
00000000000cee4c	str	x8, [sp, #0x18]
00000000000cee50	sub	x8, x29, #0x78
00000000000cee54	add	x28, x8, #0x8
00000000000cee58	sub	x8, x29, #0x90
00000000000cee5c	add	x26, x8, #0x8
00000000000cee60	sub	x8, x29, #0xa8
00000000000cee64	add	x22, x8, #0x8
00000000000cee68	add	x8, sp, #0x80
00000000000cee6c	adrp	x9, 1218 ; 0x590000
00000000000cee70	add	x9, x9, #0xd94
00000000000cee74	ldr	w9, [x9]
00000000000cee78	str	w9, [sp, #0x34]
00000000000cee7c	add	x21, x8, #0x8
00000000000cee80	str	x20, [sp, #0x8]
00000000000cee84	str	x26, [sp, #0x28]
00000000000cee88	ldr	x1, [x19]
00000000000cee8c	str	x1, [sp, #0x58]
00000000000cee90	bl	__ZNK21BetterSequenceCleaner16CanCleanFragmentERK10CDFragment
00000000000cee94	cbz	w0, 0xcf1a4
00000000000cee98	str	x19, [sp, #0x20]
00000000000cee9c	ldr	x0, [sp, #0x58]
00000000000ceea0	ldr	x8, [sp, #0x18]
00000000000ceea4	stp	xzr, xzr, [x8]
00000000000ceea8	stp	x0, x8, [sp, #0x38]
00000000000ceeac	stp	xzr, xzr, [x28]
00000000000ceeb0	stur	x28, [x29, #-0x78]
00000000000ceeb4	sub	x8, x29, #0x90
00000000000ceeb8	bl	__ZNK16CDGroupLikeThing8GetAtomsEv
00000000000ceebc	ldur	x20, [x29, #-0x90]
00000000000ceec0	cmp	x20, x26
00000000000ceec4	b.eq	0xcf114
00000000000ceec8	ldr	x24, [x20, #0x20]
00000000000ceecc	stur	x24, [x29, #-0xa8]
00000000000ceed0	cbz	x24, 0xceee8
00000000000ceed4	sub	x0, x29, #0x78
00000000000ceed8	sub	x1, x29, #0xa8
00000000000ceedc	bl	__ZNKSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE4findIPKS1_EENS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEERKT_
00000000000ceee0	cmp	x28, x0
00000000000ceee4	b.ne	0xcf0dc
00000000000ceee8	mov	x0, x24
00000000000ceeec	bl	__ZN12_GLOBAL__N_116IsNonMonomerAtomERK6CDAtom
00000000000ceef0	cbz	w0, 0xcf0dc
00000000000ceef4	stur	x24, [x29, #-0xa8]
00000000000ceef8	sub	x0, x29, #0x78
00000000000ceefc	sub	x1, x29, #0xa8
00000000000cef00	sub	x2, x29, #0xa8
00000000000cef04	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
00000000000cef08	stp	xzr, xzr, [x22]
00000000000cef0c	stur	x22, [x29, #-0xa8]
00000000000cef10	str	x24, [sp, #0xa0]
00000000000cef14	sub	x0, x29, #0xa8
00000000000cef18	add	x1, sp, #0xa0
00000000000cef1c	add	x2, sp, #0xa0
00000000000cef20	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
00000000000cef24	sub	x1, x29, #0xa8
00000000000cef28	mov	x0, x24
00000000000cef2c	bl	__ZN12_GLOBAL__N_132GetAllConnectedNonMonomerObjectsERK6CDAtomR11CDObjectSetI8CDObjectE
00000000000cef30	str	wzr, [sp, #0x80]
00000000000cef34	add	x0, sp, #0xa0
00000000000cef38	add	x1, sp, #0x80
00000000000cef3c	sub	x3, x29, #0x60
00000000000cef40	mov	w2, #0x1
00000000000cef44	bl	__ZNSt3__13setI23CDXChemicalPropertyTypeNS_4lessIS1_EENS_9allocatorIS1_EEEC2B8ue170006ESt16initializer_listIS1_ERKS3_
00000000000cef48	ldr	x8, [sp, #0x38]
00000000000cef4c	ldr	x0, [x8, #0x70]
00000000000cef50	add	x1, sp, #0xa0
00000000000cef54	mov	x2, #0x0
00000000000cef58	ldr	w3, [sp, #0x34]
00000000000cef5c	bl	__ZN4Page22MakeCDChemicalPropertyERKNSt3__13setI23CDXChemicalPropertyTypeNS0_4lessIS2_EENS0_9allocatorIS2_EEEEP12StyledStringIcEi
00000000000cef60	str	x0, [sp, #0x98]
00000000000cef64	ldr	x8, [x0]
00000000000cef68	ldr	x8, [x8, #0x70]
00000000000cef6c	sub	x1, x29, #0xa8
00000000000cef70	blr	x8
00000000000cef74	ldr	x19, [sp, #0x98]
00000000000cef78	add	x0, sp, #0x80
00000000000cef7c	adrp	x1, 1353 ; 0x617000
00000000000cef80	add	x1, x1, #0x557 ; literal pool for: "Residue"
00000000000cef84	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000000cef88	add	x0, x19, #0xe8
00000000000cef8c	add	x1, sp, #0x80
00000000000cef90	bl	0x575560 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000000cef94	ldrsb	w8, [sp, #0x97]
00000000000cef98	tbz	w8, #0x1f, 0xcefa4
00000000000cef9c	ldr	x0, [sp, #0x80]
00000000000cefa0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000cefa4	ldr	x19, [sp, #0x98]
00000000000cefa8	ldr	x8, [x24]
00000000000cefac	ldr	x9, [x8, #0x1f8]
00000000000cefb0	add	x8, sp, #0x60
00000000000cefb4	mov	x0, x24
00000000000cefb8	blr	x9
00000000000cefbc	ldr	q0, [sp, #0x60]
00000000000cefc0	stur	q0, [x19, #0x88]
00000000000cefc4	ldr	d0, [sp, #0x70]
00000000000cefc8	str	d0, [x19, #0x98]
00000000000cefcc	stp	xzr, xzr, [x21]
00000000000cefd0	str	x21, [sp, #0x80]
00000000000cefd4	add	x0, sp, #0x80
00000000000cefd8	sub	x1, x29, #0xa8
00000000000cefdc	bl	__ZN11CDObjectSetI6CDAtomE5UnionERKS_I8CDObjectE
00000000000cefe0	ldr	x23, [sp, #0x80]
00000000000cefe4	cmp	x23, x21
00000000000cefe8	b.eq	0xcf0a4
00000000000cefec	mov	w24, #0x1
00000000000ceff0	ldr	x25, [x23, #0x20]
00000000000ceff4	stur	x25, [x29, #-0x60]
00000000000ceff8	sub	x0, x29, #0x78
00000000000ceffc	sub	x1, x29, #0x60
00000000000cf000	sub	x2, x29, #0x60
00000000000cf004	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
00000000000cf008	mov	x0, x25
00000000000cf00c	bl	__ZNK6CDAtom16GetChemicalBondsEv
00000000000cf010	ldp	x19, x27, [x0]
00000000000cf014	cmp	x19, x27
00000000000cf018	b.eq	0xcf06c
00000000000cf01c	ldr	x26, [x19]
00000000000cf020	ldp	x8, x9, [x26, #0xf0]
00000000000cf024	cmp	x9, x25
00000000000cf028	csel	x10, x8, xzr, eq
00000000000cf02c	cmp	x8, x25
00000000000cf030	csel	x8, x9, x10, eq
00000000000cf034	stur	x8, [x29, #-0x60]
00000000000cf038	cbz	x8, 0xcf050
00000000000cf03c	sub	x0, x29, #0xa8
00000000000cf040	sub	x1, x29, #0x60
00000000000cf044	bl	__ZNKSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE4findIPKS1_EENS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEERKT_
00000000000cf048	cmp	x22, x0
00000000000cf04c	b.ne	0xcf064
00000000000cf050	ldr	x0, [sp, #0x98]
00000000000cf054	mov	x1, x26
00000000000cf058	mov	x2, x24
00000000000cf05c	bl	__ZN18CDChemicalProperty15AddExternalBondER6CDBondj
00000000000cf060	add	w24, w24, #0x1
00000000000cf064	add	x19, x19, #0x8
00000000000cf068	b	0xcf014
00000000000cf06c	ldr	x9, [x23, #0x8]
00000000000cf070	cbz	x9, 0xcf084
00000000000cf074	mov	x8, x9
00000000000cf078	ldr	x9, [x9]
00000000000cf07c	cbnz	x9, 0xcf074
00000000000cf080	b	0xcf098
00000000000cf084	ldr	x8, [x23, #0x10]
00000000000cf088	ldr	x9, [x8]
00000000000cf08c	cmp	x9, x23
00000000000cf090	mov	x23, x8
00000000000cf094	b.ne	0xcf084
00000000000cf098	mov	x23, x8
00000000000cf09c	cmp	x8, x21
00000000000cf0a0	b.ne	0xceff0
00000000000cf0a4	add	x0, sp, #0x40
00000000000cf0a8	add	x1, sp, #0x98
00000000000cf0ac	add	x2, sp, #0x98
00000000000cf0b0	bl	__ZNSt3__16__treeIP18CDChemicalPropertyNS_4lessIS2_EENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
00000000000cf0b4	ldr	x1, [sp, #0x88]
00000000000cf0b8	add	x0, sp, #0x80
00000000000cf0bc	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000cf0c0	ldr	x1, [sp, #0xa8]
00000000000cf0c4	add	x0, sp, #0xa0
00000000000cf0c8	bl	__ZNSt3__16__treeI23CDXChemicalPropertyTypeNS_4lessIS1_EENS_9allocatorIS1_EEE7destroyEPNS_11__tree_nodeIS1_PvEE
00000000000cf0cc	ldur	x1, [x29, #-0xa0]
00000000000cf0d0	sub	x0, x29, #0xa8
00000000000cf0d4	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000cf0d8	ldr	x26, [sp, #0x28]
00000000000cf0dc	ldr	x9, [x20, #0x8]
00000000000cf0e0	cbz	x9, 0xcf0f4
00000000000cf0e4	mov	x8, x9
00000000000cf0e8	ldr	x9, [x9]
00000000000cf0ec	cbnz	x9, 0xcf0e4
00000000000cf0f0	b	0xcf108
00000000000cf0f4	ldr	x8, [x20, #0x10]
00000000000cf0f8	ldr	x9, [x8]
00000000000cf0fc	cmp	x9, x20
00000000000cf100	mov	x20, x8
00000000000cf104	b.ne	0xcf0f4
00000000000cf108	mov	x20, x8
00000000000cf10c	cmp	x8, x26
00000000000cf110	b.ne	0xceec8
00000000000cf114	ldur	x1, [x29, #-0x88]
00000000000cf118	sub	x0, x29, #0x90
00000000000cf11c	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000cf120	ldur	x1, [x29, #-0x70]
00000000000cf124	sub	x0, x29, #0x78
00000000000cf128	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000cf12c	add	x8, sp, #0x58
00000000000cf130	stur	x8, [x29, #-0x78]
00000000000cf134	add	x1, sp, #0x58
00000000000cf138	sub	x3, x29, #0x78
00000000000cf13c	sub	x4, x29, #0x90
00000000000cf140	ldr	x0, [sp, #0x10]
00000000000cf144	adrp	x2, 1451 ; 0x67a000
00000000000cf148	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000000cf14c	bl	__ZNSt3__16__treeINS_12__value_typeIPK10CDFragmentNS_3setIP18CDChemicalPropertyNS_4lessIS7_EENS_9allocatorIS7_EEEEEENS_19__map_value_compareIS4_SD_NS8_IS4_EELb1EEENSA_ISD_EEE25__emplace_unique_key_argsIS4_JRKNS_21piecewise_construct_tENS_5tupleIJRKS4_EEENSN_IJEEEEEENS_4pairINS_15__tree_iteratorISD_PNS_11__tree_nodeISD_PvEElEEbEERKT_DpOT0_
00000000000cf150	mov	x23, x0
00000000000cf154	ldr	x1, [x23, #0x30]!
00000000000cf158	sub	x24, x23, #0x8
00000000000cf15c	mov	x0, x24
00000000000cf160	bl	__ZNSt3__16__treeIP18CDChemicalPropertyNS_4lessIS2_EENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000cf164	ldp	x8, x1, [sp, #0x40]
00000000000cf168	stp	x8, x1, [x23, #-0x8]
00000000000cf16c	ldr	x8, [sp, #0x50]
00000000000cf170	str	x8, [x23, #0x8]
00000000000cf174	ldr	x19, [sp, #0x20]
00000000000cf178	ldr	x20, [sp, #0x8]
00000000000cf17c	cbz	x8, 0xcf198
00000000000cf180	str	x23, [x1, #0x10]
00000000000cf184	ldr	x8, [sp, #0x18]
00000000000cf188	str	x8, [sp, #0x40]
00000000000cf18c	stp	xzr, xzr, [x8]
00000000000cf190	mov	x1, #0x0
00000000000cf194	b	0xcf19c
00000000000cf198	str	x23, [x24]
00000000000cf19c	add	x0, sp, #0x40
00000000000cf1a0	bl	__ZNSt3__16__treeIP18CDChemicalPropertyNS_4lessIS2_EENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000cf1a4	add	x19, x19, #0x8
00000000000cf1a8	cmp	x19, x20
00000000000cf1ac	b.ne	0xcee88
00000000000cf1b0	ldp	x29, x30, [sp, #0x160]
00000000000cf1b4	ldp	x20, x19, [sp, #0x150]
00000000000cf1b8	ldp	x22, x21, [sp, #0x140]
00000000000cf1bc	ldp	x24, x23, [sp, #0x130]
00000000000cf1c0	ldp	x26, x25, [sp, #0x120]
00000000000cf1c4	ldp	x28, x27, [sp, #0x110]
00000000000cf1c8	add	sp, sp, #0x170
00000000000cf1cc	ret
00000000000cf1d0	mov	x19, x0
00000000000cf1d4	b	0xcf268
00000000000cf1d8	mov	x19, x0
00000000000cf1dc	b	0xcf25c
00000000000cf1e0	b	0xcf228
00000000000cf1e4	b	0xcf228
00000000000cf1e8	mov	x19, x0
00000000000cf1ec	ldrsb	w8, [sp, #0x97]
00000000000cf1f0	tbz	w8, #0x1f, 0xcf238
00000000000cf1f4	ldr	x0, [sp, #0x80]
00000000000cf1f8	bl	0x5759a4 ; symbol stub for: __ZdlPv
; ... (truncated 32 instructions)
```

### `BetterSequenceCleaner::CleanFragments(std::__1::vector<CDFragment*, std::__1::allocator<CDFragment*>> const&)`

- **符号原名**：`__ZN21BetterSequenceCleaner14CleanFragmentsERKNSt3__16vectorIP10CDFragmentNS0_9allocatorIS3_EEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：162 行

```asm
00000000000cf27c	sub	sp, sp, #0x110
00000000000cf280	stp	x28, x27, [sp, #0xb0]
00000000000cf284	stp	x26, x25, [sp, #0xc0]
00000000000cf288	stp	x24, x23, [sp, #0xd0]
00000000000cf28c	stp	x22, x21, [sp, #0xe0]
00000000000cf290	stp	x20, x19, [sp, #0xf0]
00000000000cf294	stp	x29, x30, [sp, #0x100]
00000000000cf298	add	x29, sp, #0x100
00000000000cf29c	add	x8, sp, #0x80
00000000000cf2a0	add	x8, x8, #0x8
00000000000cf2a4	stp	xzr, xzr, [sp, #0x88]
00000000000cf2a8	str	x8, [sp, #0x80]
00000000000cf2ac	ldp	x22, x23, [x1]
00000000000cf2b0	cmp	x22, x23
00000000000cf2b4	b.eq	0xcf480
00000000000cf2b8	mov	x20, x1
00000000000cf2bc	mov	x19, x0
00000000000cf2c0	sub	x24, x29, #0x60
00000000000cf2c4	adrp	x21, 1451 ; 0x67a000
00000000000cf2c8	ldr	x21, [x21, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000000cf2cc	mov	w25, #0x1
00000000000cf2d0	ldr	x8, [x22]
00000000000cf2d4	stur	x8, [x29, #-0x60]
00000000000cf2d8	str	x24, [sp]
00000000000cf2dc	add	x0, sp, #0x80
00000000000cf2e0	sub	x1, x29, #0x60
00000000000cf2e4	mov	x3, sp
00000000000cf2e8	add	x4, sp, #0x78
00000000000cf2ec	mov	x2, x21
00000000000cf2f0	bl	__ZNSt3__16__treeINS_12__value_typeIPK10CDFragmentbEENS_19__map_value_compareIS4_S5_NS_4lessIS4_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS4_JRKNS_21piecewise_construct_tENS_5tupleIJRKS4_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
00000000000cf2f4	strb	w25, [x0, #0x28]
00000000000cf2f8	add	x22, x22, #0x8
00000000000cf2fc	cmp	x22, x23
00000000000cf300	b.ne	0xcf2d0
00000000000cf304	ldp	x24, x25, [x20]
00000000000cf308	cmp	x24, x25
00000000000cf30c	b.eq	0xcf480
00000000000cf310	add	x21, x19, #0x10
00000000000cf314	add	x26, sp, #0x78
00000000000cf318	adrp	x22, 1451 ; 0x67a000
00000000000cf31c	ldr	x22, [x22, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000000cf320	add	x27, sp, #0x70
00000000000cf324	ldr	x1, [x24]
00000000000cf328	str	x1, [sp, #0x78]
00000000000cf32c	bl	__ZNK21BetterSequenceCleaner16CanCleanFragmentERK10CDFragment
00000000000cf330	tbnz	w0, #0x0, 0xcf3c4
00000000000cf334	str	x26, [sp]
00000000000cf338	add	x0, sp, #0x80
00000000000cf33c	add	x1, sp, #0x78
00000000000cf340	mov	x3, sp
00000000000cf344	sub	x4, x29, #0x60
00000000000cf348	mov	x2, x22
00000000000cf34c	bl	__ZNSt3__16__treeINS_12__value_typeIPK10CDFragmentbEENS_19__map_value_compareIS4_S5_NS_4lessIS4_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS4_JRKNS_21piecewise_construct_tENS_5tupleIJRKS4_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
00000000000cf350	strb	wzr, [x0, #0x28]
00000000000cf354	ldr	x1, [sp, #0x78]
00000000000cf358	mov	x0, x21
00000000000cf35c	bl	__ZNK28ComplementaryFragmentNetwork8GetGroupERK10CDFragment
00000000000cf360	cbz	x0, 0xcf3c4
00000000000cf364	ldr	x1, [sp, #0x78]
00000000000cf368	mov	x8, sp
00000000000cf36c	bl	__ZNK28ComplementaryFragmentNetwork14ConnectedGroup14GetComplementsERK10CDFragment
00000000000cf370	ldp	x23, x28, [sp]
00000000000cf374	cmp	x23, x28
00000000000cf378	b.eq	0xcf3b4
00000000000cf37c	ldr	x8, [x23]
00000000000cf380	str	x8, [sp, #0x70]
00000000000cf384	stur	x27, [x29, #-0x60]
00000000000cf388	add	x0, sp, #0x80
00000000000cf38c	add	x1, sp, #0x70
00000000000cf390	sub	x3, x29, #0x60
00000000000cf394	sub	x4, x29, #0x68
00000000000cf398	mov	x2, x22
00000000000cf39c	bl	__ZNSt3__16__treeINS_12__value_typeIPK10CDFragmentbEENS_19__map_value_compareIS4_S5_NS_4lessIS4_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS4_JRKNS_21piecewise_construct_tENS_5tupleIJRKS4_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
00000000000cf3a0	strb	wzr, [x0, #0x28]
00000000000cf3a4	add	x23, x23, #0x8
00000000000cf3a8	cmp	x23, x28
00000000000cf3ac	b.ne	0xcf37c
00000000000cf3b0	ldr	x23, [sp]
00000000000cf3b4	cbz	x23, 0xcf3c4
00000000000cf3b8	str	x23, [sp, #0x8]
00000000000cf3bc	mov	x0, x23
00000000000cf3c0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000cf3c4	add	x24, x24, #0x8
00000000000cf3c8	cmp	x24, x25
00000000000cf3cc	b.ne	0xcf324
00000000000cf3d0	ldp	x21, x22, [x20]
00000000000cf3d4	cmp	x21, x22
00000000000cf3d8	b.eq	0xcf480
00000000000cf3dc	sub	x23, x29, #0x60
00000000000cf3e0	adrp	x20, 1451 ; 0x67a000
00000000000cf3e4	ldr	x20, [x20, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000000cf3e8	ldr	x8, [x21]
00000000000cf3ec	stur	x8, [x29, #-0x60]
00000000000cf3f0	str	x23, [sp]
00000000000cf3f4	add	x0, sp, #0x80
00000000000cf3f8	sub	x1, x29, #0x60
00000000000cf3fc	mov	x3, sp
00000000000cf400	add	x4, sp, #0x78
00000000000cf404	mov	x2, x20
00000000000cf408	bl	__ZNSt3__16__treeINS_12__value_typeIPK10CDFragmentbEENS_19__map_value_compareIS4_S5_NS_4lessIS4_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS4_JRKNS_21piecewise_construct_tENS_5tupleIJRKS4_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
00000000000cf40c	ldrb	w8, [x0, #0x28]
00000000000cf410	cbz	w8, 0xcf424
00000000000cf414	ldur	x1, [x29, #-0x60]
00000000000cf418	mov	x0, x19
00000000000cf41c	bl	__ZN21BetterSequenceCleaner15CleanUpFragmentER10CDFragment
00000000000cf420	b	0xcf474
00000000000cf424	mov	x0, sp
00000000000cf428	bl	__ZN21LegacySequenceCleanerC1Ev
00000000000cf42c	ldur	x1, [x29, #-0x60]
00000000000cf430	mov	x0, sp
00000000000cf434	bl	__ZN21LegacySequenceCleaner15CleanUpFragmentER10CDFragment
00000000000cf438	ldr	x8, [x19, #0x48]
00000000000cf43c	cbz	x8, 0xcf46c
00000000000cf440	ldur	x1, [x29, #-0x60]
00000000000cf444	ldr	x9, [x8, #0x20]
00000000000cf448	cmp	x9, x1
00000000000cf44c	b.hi	0xcf458
00000000000cf450	b.hs	0xcf464
00000000000cf454	add	x8, x8, #0x8
00000000000cf458	ldr	x8, [x8]
00000000000cf45c	cbnz	x8, 0xcf444
00000000000cf460	b	0xcf46c
00000000000cf464	add	x0, sp, #0x78
00000000000cf468	bl	__ZNK17RNAHairpinCleaner14CleanUpHairpinER10CDFragment
00000000000cf46c	mov	x0, sp
00000000000cf470	bl	__ZN15SequenceCleanerD2Ev
00000000000cf474	add	x21, x21, #0x8
00000000000cf478	cmp	x21, x22
00000000000cf47c	b.ne	0xcf3e8
00000000000cf480	ldr	x1, [sp, #0x88]
00000000000cf484	add	x0, sp, #0x80
00000000000cf488	bl	__ZNSt3__16__treeINS_12__value_typeIPK10CDFragmentbEENS_19__map_value_compareIS4_S5_NS_4lessIS4_EELb1EEENS_9allocatorIS5_EEE7destroyEPNS_11__tree_nodeIS5_PvEE
00000000000cf48c	ldp	x29, x30, [sp, #0x100]
00000000000cf490	ldp	x20, x19, [sp, #0xf0]
00000000000cf494	ldp	x22, x21, [sp, #0xe0]
00000000000cf498	ldp	x24, x23, [sp, #0xd0]
00000000000cf49c	ldp	x26, x25, [sp, #0xc0]
00000000000cf4a0	ldp	x28, x27, [sp, #0xb0]
00000000000cf4a4	add	sp, sp, #0x110
00000000000cf4a8	ret
00000000000cf4ac	b	0xcf4b0
00000000000cf4b0	mov	x19, x0
00000000000cf4b4	mov	x0, sp
00000000000cf4b8	bl	__ZN15SequenceCleanerD2Ev
00000000000cf4bc	b	0xcf4f0
00000000000cf4c0	b	0xcf4d4
00000000000cf4c4	b	0xcf4d4
00000000000cf4c8	b	0xcf4d4
00000000000cf4cc	b	0xcf4d4
00000000000cf4d0	b	0xcf4d4
00000000000cf4d4	mov	x19, x0
00000000000cf4d8	b	0xcf4f0
00000000000cf4dc	mov	x19, x0
00000000000cf4e0	ldr	x0, [sp]
00000000000cf4e4	cbz	x0, 0xcf4f0
00000000000cf4e8	str	x0, [sp, #0x8]
00000000000cf4ec	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000cf4f0	ldr	x1, [sp, #0x88]
00000000000cf4f4	add	x0, sp, #0x80
00000000000cf4f8	bl	__ZNSt3__16__treeINS_12__value_typeIPK10CDFragmentbEENS_19__map_value_compareIS4_S5_NS_4lessIS4_EELb1EEENS_9allocatorIS5_EEE7destroyEPNS_11__tree_nodeIS5_PvEE
00000000000cf4fc	mov	x0, x19
00000000000cf500	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `BetterSequenceCleaner::CanCleanFragment(CDFragment const&) const`

- **符号原名**：`__ZNK21BetterSequenceCleaner16CanCleanFragmentERK10CDFragment`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：152 行

```asm
00000000000cb890	sub	sp, sp, #0x100
00000000000cb894	stp	x24, x23, [sp, #0xc0]
00000000000cb898	stp	x22, x21, [sp, #0xd0]
00000000000cb89c	stp	x20, x19, [sp, #0xe0]
00000000000cb8a0	stp	x29, x30, [sp, #0xf0]
00000000000cb8a4	add	x29, sp, #0xf0
00000000000cb8a8	mov	x19, x1
00000000000cb8ac	ldr	x0, [x1, #0x70]
00000000000cb8b0	mov	w1, #0x833
00000000000cb8b4	bl	__ZNK4Page14GetDrawSettingE10CDXDatumID
00000000000cb8b8	add	x8, sp, #0x20
00000000000cb8bc	bl	__ZNK9CDVariant8AsStringEv
00000000000cb8c0	ldrsb	w8, [sp, #0x37]
00000000000cb8c4	tbnz	w8, #0x1f, 0xcb8fc
00000000000cb8c8	cmp	w8, #0x7
00000000000cb8cc	b.ne	0xcb970
00000000000cb8d0	ldr	w8, [sp, #0x20]
00000000000cb8d4	mov	w9, #0x7267
00000000000cb8d8	movk	w9, #0x7061, lsl #16
00000000000cb8dc	eor	w8, w8, w9
00000000000cb8e0	ldur	w9, [sp, #0x23]
00000000000cb8e4	mov	w10, #0x6870
00000000000cb8e8	movk	w10, #0x6369, lsl #16
00000000000cb8ec	eor	w9, w9, w10
00000000000cb8f0	orr	w8, w8, w9
00000000000cb8f4	cbnz	w8, 0xcb970
00000000000cb8f8	b	0xcb934
00000000000cb8fc	ldp	x0, x8, [sp, #0x20]
00000000000cb900	cmp	x8, #0x7
00000000000cb904	b.ne	0xcb96c
00000000000cb908	ldr	w8, [x0]
00000000000cb90c	mov	w9, #0x7267
00000000000cb910	movk	w9, #0x7061, lsl #16
00000000000cb914	eor	w8, w8, w9
00000000000cb918	ldur	w9, [x0, #0x3]
00000000000cb91c	mov	w10, #0x6870
00000000000cb920	movk	w10, #0x6369, lsl #16
00000000000cb924	eor	w9, w9, w10
00000000000cb928	orr	w20, w8, w9
00000000000cb92c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000cb930	cbnz	w20, 0xcb970
00000000000cb934	mov	x0, x19
00000000000cb938	bl	__ZNK16CDGroupLikeThing10IsSequenceEv
00000000000cb93c	cbz	w0, 0xcb970
00000000000cb940	ldr	x8, [x19, #0x70]
00000000000cb944	add	x0, x8, #0x518
00000000000cb948	bl	__ZNK11CdSelection18GetBracketAnalyzerEv
00000000000cb94c	add	x19, x19, #0xf0
00000000000cb950	sub	x8, x29, #0x48
00000000000cb954	mov	x1, x19
00000000000cb958	bl	__ZNK15BracketAnalyzer30GetEnclosingBracketsAndChargesERK11CDObjectSetI8CDObjectE
00000000000cb95c	ldur	x8, [x29, #-0x38]
00000000000cb960	cbz	x8, 0xcb990
00000000000cb964	mov	w19, #0x0
00000000000cb968	b	0xcba98
00000000000cb96c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000cb970	mov	w19, #0x0
00000000000cb974	and	w0, w19, #0x1
00000000000cb978	ldp	x29, x30, [sp, #0xf0]
00000000000cb97c	ldp	x20, x19, [sp, #0xe0]
00000000000cb980	ldp	x22, x21, [sp, #0xd0]
00000000000cb984	ldp	x24, x23, [sp, #0xc0]
00000000000cb988	add	sp, sp, #0x100
00000000000cb98c	ret
00000000000cb990	add	x0, sp, #0x20
00000000000cb994	mov	x1, x19
00000000000cb998	bl	__ZN13SequenceGraphC1ERK11CDObjectSetI8CDObjectE
00000000000cb99c	add	x0, sp, #0x20
00000000000cb9a0	bl	__ZNK13SequenceGraph8GetNodesEv
00000000000cb9a4	ldp	x9, x8, [x0]
00000000000cb9a8	cmp	x8, x9
00000000000cb9ac	b.eq	0xcba4c
00000000000cb9b0	add	x0, sp, #0x20
00000000000cb9b4	bl	__ZNK13SequenceGraph8GetNodesEv
00000000000cb9b8	ldp	x20, x21, [x0]
00000000000cb9bc	cmp	x20, x21
00000000000cb9c0	b.eq	0xcba4c
00000000000cb9c4	mov	w19, #0x0
00000000000cb9c8	ldr	x1, [x20]
00000000000cb9cc	add	x8, sp, #0x8
00000000000cb9d0	add	x0, sp, #0x20
00000000000cb9d4	bl	__ZNK13SequenceGraph15GetEdgesForNodeERKNS_4NodeE
00000000000cb9d8	ldp	x23, x22, [sp, #0x8]
00000000000cb9dc	ldr	x8, [x20]
00000000000cb9e0	ldr	x0, [x8, #0x8]
00000000000cb9e4	bl	__ZNK6CDAtom13IsHELMMonomerEv
00000000000cb9e8	tbnz	w0, #0x0, 0xcb9fc
00000000000cb9ec	ldr	x8, [x20]
00000000000cb9f0	ldr	x0, [x8, #0x8]
00000000000cb9f4	bl	__ZNK6CDAtom23IsInExpandedHELMMonomerEv
00000000000cb9f8	cbz	w0, 0xcba00
00000000000cb9fc	mov	w19, #0x1
00000000000cba00	sub	x8, x22, x23
00000000000cba04	cmp	x8, #0x41
00000000000cba08	b.lo	0xcba1c
00000000000cba0c	ldr	x8, [x20]
00000000000cba10	ldr	x0, [x8, #0x8]
00000000000cba14	bl	__ZNK6CDAtom13IsBlobMonomerEv
00000000000cba18	cbz	w0, 0xcba3c
00000000000cba1c	ldr	x0, [sp, #0x8]
00000000000cba20	cbz	x0, 0xcba2c
00000000000cba24	str	x0, [sp, #0x10]
00000000000cba28	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000cba2c	add	x20, x20, #0x10
00000000000cba30	cmp	x20, x21
00000000000cba34	b.ne	0xcb9c8
00000000000cba38	b	0xcba50
00000000000cba3c	ldr	x0, [sp, #0x8]
00000000000cba40	cbz	x0, 0xcba4c
00000000000cba44	str	x0, [sp, #0x10]
00000000000cba48	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000cba4c	mov	w19, #0x0
00000000000cba50	add	x20, sp, #0x20
00000000000cba54	add	x0, x20, #0x60
00000000000cba58	bl	__ZNSt3__112__hash_tableINS_17__hash_value_typeIPKN13SequenceGraph4NodeENS_3setIS5_NS_4lessIS5_EENS_9allocatorIS5_EEEEEENS_22__unordered_map_hasherIS5_SC_NS_4hashIS5_EENS_8equal_toIS5_EELb1EEENS_21__unordered_map_equalIS5_SC_SH_SF_Lb1EEENS9_ISC_EEED2Ev
00000000000cba5c	add	x8, x20, #0x48
00000000000cba60	str	x8, [sp, #0x8]
00000000000cba64	add	x0, sp, #0x8
00000000000cba68	bl	__ZNSt3__16vectorINS0_IPKN13SequenceGraph4NodeENS_9allocatorIS4_EEEENS5_IS7_EEE16__destroy_vectorclB8ue170006Ev
00000000000cba6c	add	x8, x20, #0x30
00000000000cba70	str	x8, [sp, #0x8]
00000000000cba74	add	x0, sp, #0x8
00000000000cba78	bl	__ZNSt3__16vectorINS0_IPKN13SequenceGraph4NodeENS_9allocatorIS4_EEEENS5_IS7_EEE16__destroy_vectorclB8ue170006Ev
00000000000cba7c	add	x8, x20, #0x18
00000000000cba80	str	x8, [sp, #0x8]
00000000000cba84	add	x0, sp, #0x8
00000000000cba88	bl	__ZNSt3__16vectorINS_10shared_ptrIKN13SequenceGraph4EdgeEEENS_9allocatorIS5_EEE16__destroy_vectorclB8ue170006Ev
00000000000cba8c	str	x20, [sp, #0x8]
00000000000cba90	add	x0, sp, #0x8
00000000000cba94	bl	__ZNSt3__16vectorINS_10shared_ptrIKN13SequenceGraph4NodeEEENS_9allocatorIS5_EEE16__destroy_vectorclB8ue170006Ev
00000000000cba98	ldur	x1, [x29, #-0x40]
00000000000cba9c	sub	x0, x29, #0x48
00000000000cbaa0	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000cbaa4	b	0xcb974
00000000000cbaa8	b	0xcbab8
00000000000cbaac	b	0xcbab8
00000000000cbab0	mov	x19, x0
00000000000cbab4	b	0xcbadc
00000000000cbab8	mov	x19, x0
00000000000cbabc	b	0xcbad4
00000000000cbac0	mov	x19, x0
00000000000cbac4	ldr	x0, [sp, #0x8]
00000000000cbac8	cbz	x0, 0xcbad4
00000000000cbacc	str	x0, [sp, #0x10]
00000000000cbad0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000cbad4	add	x0, sp, #0x20
00000000000cbad8	bl	__ZN13SequenceGraphD1Ev
00000000000cbadc	ldur	x1, [x29, #-0x40]
00000000000cbae0	sub	x0, x29, #0x48
00000000000cbae4	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000000cbae8	mov	x0, x19
00000000000cbaec	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `BetterSequenceCleaner::CleanUpFragment(CDFragment&)`

- **符号原名**：`__ZN21BetterSequenceCleaner15CleanUpFragmentER10CDFragment`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：65 行

```asm
00000000000cbaf0	sub	sp, sp, #0xa0
00000000000cbaf4	stp	x20, x19, [sp, #0x80]
00000000000cbaf8	stp	x29, x30, [sp, #0x90]
00000000000cbafc	add	x29, sp, #0x90
00000000000cbb00	mov	x19, x1
00000000000cbb04	mov	x20, x0
00000000000cbb08	mov	x0, x1
00000000000cbb0c	bl	__ZNK16CDGroupLikeThing10IsSequenceEv
00000000000cbb10	cbz	w0, 0xcbb60
00000000000cbb14	add	x0, x20, #0x10
00000000000cbb18	mov	x1, x19
00000000000cbb1c	bl	__ZNK28ComplementaryFragmentNetwork8ContainsERK10CDFragment
00000000000cbb20	tbz	w0, #0x0, 0xcbb2c
00000000000cbb24	mov	w8, #0x1
00000000000cbb28	b	0xcbb50
00000000000cbb2c	ldr	x8, [x20, #0x48]
00000000000cbb30	cbz	x8, 0xcbb50
00000000000cbb34	ldr	x9, [x8, #0x20]
00000000000cbb38	cmp	x9, x19
00000000000cbb3c	b.hi	0xcbb48
00000000000cbb40	b.hs	0xcbb24
00000000000cbb44	add	x8, x8, #0x8
00000000000cbb48	ldr	x8, [x8]
00000000000cbb4c	cbnz	x8, 0xcbb34
00000000000cbb50	strb	w8, [x20, #0x70]
00000000000cbb54	mov	x0, x20
00000000000cbb58	mov	x1, x19
00000000000cbb5c	bl	__ZNK21BetterSequenceCleaner11CleanUpSelfER10CDFragment
00000000000cbb60	ldp	x29, x30, [sp, #0x90]
00000000000cbb64	ldp	x20, x19, [sp, #0x80]
00000000000cbb68	add	sp, sp, #0xa0
00000000000cbb6c	ret
00000000000cbb70	bl	0x5759f8 ; symbol stub for: ___cxa_begin_catch
00000000000cbb74	add	x0, sp, #0x10
00000000000cbb78	bl	__ZN21LegacySequenceCleanerC1Ev
00000000000cbb7c	add	x0, sp, #0x10
00000000000cbb80	mov	x1, x19
00000000000cbb84	bl	__ZN21LegacySequenceCleaner15CleanUpFragmentER10CDFragment
00000000000cbb88	ldr	x8, [x20, #0x48]
00000000000cbb8c	cbz	x8, 0xcbbbc
00000000000cbb90	ldr	x9, [x8, #0x20]
00000000000cbb94	cmp	x9, x19
00000000000cbb98	b.hi	0xcbba4
00000000000cbb9c	b.hs	0xcbbb0
00000000000cbba0	add	x8, x8, #0x8
00000000000cbba4	ldr	x8, [x8]
00000000000cbba8	cbnz	x8, 0xcbb90
00000000000cbbac	b	0xcbbbc
00000000000cbbb0	add	x0, sp, #0x8
00000000000cbbb4	mov	x1, x19
00000000000cbbb8	bl	__ZNK17RNAHairpinCleaner14CleanUpHairpinER10CDFragment
00000000000cbbbc	add	x0, sp, #0x10
00000000000cbbc0	bl	__ZN15SequenceCleanerD2Ev
00000000000cbbc4	bl	0x575a04 ; symbol stub for: ___cxa_end_catch
00000000000cbbc8	b	0xcbb60
00000000000cbbcc	b	0xcbbd0
00000000000cbbd0	mov	x19, x0
00000000000cbbd4	add	x0, sp, #0x10
00000000000cbbd8	bl	__ZN15SequenceCleanerD2Ev
00000000000cbbdc	b	0xcbbe4
00000000000cbbe0	mov	x19, x0
00000000000cbbe4	bl	0x575a04 ; symbol stub for: ___cxa_end_catch
00000000000cbbe8	mov	x0, x19
00000000000cbbec	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
00000000000cbbf0	bl	___clang_call_terminate
```

### `BetterSequenceCleaner::BetterSequenceCleaner()`

- **符号原名**：`__ZN21BetterSequenceCleanerC2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：16 行

```asm
00000000000cb810	movi.2d	v0, #0000000000000000
00000000000cb814	stp	q0, q0, [x0, #0x20]
00000000000cb818	str	q0, [x0, #0x10]
00000000000cb81c	mov	x8, x0
00000000000cb820	str	xzr, [x8, #0x48]!
00000000000cb824	str	x8, [x0, #0x40]
00000000000cb828	str	xzr, [x0, #0x68]
00000000000cb82c	mov	x8, x0
00000000000cb830	str	xzr, [x8, #0x60]!
00000000000cb834	stp	xzr, x8, [x0, #0x50]
00000000000cb838	adrp	x8, 1463 ; 0x682000
00000000000cb83c	add	x8, x8, #0x320
00000000000cb840	str	x8, [x0]
00000000000cb844	strb	wzr, [x0, #0x70]
00000000000cb848	strb	wzr, [x0, #0x8]
00000000000cb84c	ret
```

### `BetterSequenceCleaner::BetterSequenceCleaner()`

- **符号原名**：`__ZN21BetterSequenceCleanerC1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：16 行

```asm
00000000000cb850	movi.2d	v0, #0000000000000000
00000000000cb854	stp	q0, q0, [x0, #0x20]
00000000000cb858	str	q0, [x0, #0x10]
00000000000cb85c	mov	x8, x0
00000000000cb860	str	xzr, [x8, #0x48]!
00000000000cb864	str	x8, [x0, #0x40]
00000000000cb868	str	xzr, [x0, #0x68]
00000000000cb86c	mov	x8, x0
00000000000cb870	str	xzr, [x8, #0x60]!
00000000000cb874	stp	xzr, x8, [x0, #0x50]
00000000000cb878	adrp	x8, 1463 ; 0x682000
00000000000cb87c	add	x8, x8, #0x320
00000000000cb880	str	x8, [x0]
00000000000cb884	strb	wzr, [x0, #0x70]
00000000000cb888	strb	wzr, [x0, #0x8]
00000000000cb88c	ret
```

### `BetterSequenceCleaner::~BetterSequenceCleaner()`

- **符号原名**：`__ZN21BetterSequenceCleanerD0Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：5 行

```asm
00000000000cf508	stp	x29, x30, [sp, #-0x10]!
00000000000cf50c	mov	x29, sp
00000000000cf510	bl	__ZN15SequenceCleanerD2Ev
00000000000cf514	ldp	x29, x30, [sp], #0x10
00000000000cf518	b	0x5759a4 ; symbol stub for: __ZdlPv
```

