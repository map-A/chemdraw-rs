# 类反汇编规范：`SequenceGraphRegularGridAdaptor`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：28

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `SequenceGraphRegularGridAdaptor::~SequenceGraphRegularGridAdaptor()` | 60 | Complex |
| `SequenceGraphRegularGridAdaptor::SequenceGraphRegularGridAdaptor(CDFragment const&, bool)` | 161 | Complex |
| `SequenceGraphRegularGridAdaptor::Build()` | 81 | Complex |
| `SequenceGraphRegularGridAdaptor::SequenceGraphRegularGridAdaptor(CDFragment const&, bool)` | 1 | Trivial/Inline |
| `SequenceGraphRegularGridAdaptor::AdjustScale(double) const` | 3 | Trivial/Inline |
| `SequenceGraphRegularGridAdaptor::InitialCleanExpandedResidues(SequenceGraph const&) const` | 516 | Complex |
| `SequenceGraphRegularGridAdaptor::BuildSequenceFragmentBackbones()` | 1021 | Complex |
| `SequenceGraphRegularGridAdaptor::SortSequenceFragments()` | 74 | Complex |
| `SequenceGraphRegularGridAdaptor::BuildGrid()` | 194 | Complex |
| `SequenceGraphRegularGridAdaptor::SortComplementaryPairedSequenceFragments()` | 84 | Complex |
| `SequenceGraphRegularGridAdaptor::AdjustRowsToAvoidOverlap()` | 76 | Complex |
| `SequenceGraphRegularGridAdaptor::CleanUnlinkedBranches()` | 206 | Complex |
| `SequenceGraphRegularGridAdaptor::GetDistanceBetweenConnectionPoints(CDAtom const*, CDAtom const*, SequenceGraph::EdgeType const&) const` | 42 | Complex |
| `SequenceGraphRegularGridAdaptor::SetGridNodeWidthAndHeight(SequenceGraph::Node const*, cceLayoutRegularGrid::Node&)` | 73 | Complex |
| `SequenceGraphRegularGridAdaptor::GetGridNodeFromGraphNode(SequenceGraph::Node const&)` | 35 | Complex |
| `SequenceGraphRegularGridAdaptor::AddNodesOfExpandedResidueToTraversedNodes(CDAtom const*)` | 110 | Complex |
| `SequenceGraphRegularGridAdaptor::FlipExpandedBranchedNodeUpOrDown(bool, SequenceGraph::Node const&)` | 287 | Complex |
| `SequenceGraphRegularGridAdaptor::UpdateMaxDepthAndMaxSecondaryDepth(bool, SequenceGraphRegularGridAdaptor::SequenceFragment&, SequenceGraph::Node const*)` | 64 | Complex |
| `SequenceGraphRegularGridAdaptor::IsUpwardsBranch(SequenceGraph::Node const*, SequenceGraph::Edge const*, cceLayoutRegularGrid::Node const*)` | 181 | Complex |
| `SequenceGraphRegularGridAdaptor::ShouldSkipNode(CDObjectSet<CDAtom> const&, SequenceGraph::Edge const*, SequenceGraph::Node const*)` | 228 | Complex |
| `SequenceGraphRegularGridAdaptor::AdjustRNABase(int, SequenceGraph::Node const*, SequenceGraph::Node const*) const` | 100 | Complex |
| `SequenceGraphRegularGridAdaptor::AddExpandedBackboneNodeToGrid(SequenceGraph::Node const*, SequenceGraph::Node const*, int, int)` | 264 | Complex |
| `SequenceGraphRegularGridAdaptor::AddExpandedBranchedNodeToGrid(SequenceGraph::Node const*, SequenceGraph::Node const*, int, int, bool)` | 237 | Complex |
| `SequenceGraphRegularGridAdaptor::AddContractedNodeToGrid(SequenceGraph::Node const*, SequenceGraph::Node const*, SequenceGraph::Edge const*, int, int, bool)` | 228 | Complex |
| `SequenceGraphRegularGridAdaptor::BuildGridSequenceFromNode(SequenceGraphRegularGridAdaptor::SequenceFragment&, SequenceGraph::Node const*)` | 321 | Complex |
| `SequenceGraphRegularGridAdaptor::FindTopMostNode() const` | 212 | Complex |
| `SequenceGraphRegularGridAdaptor::SplitBackboneByWrapCount(std::__1::deque<CDAtom const*, std::__1::allocator<CDAtom const*>>)` | 471 | Complex |
| `SequenceGraphRegularGridAdaptor::SequenceFragment::~SequenceFragment()` | 15 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `SequenceGraphRegularGridAdaptor::BuildSequenceFragmentBackbones()`

- **符号原名**：`__ZN31SequenceGraphRegularGridAdaptor30BuildSequenceFragmentBackbonesEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：1021 行

```asm
00000000002eeb60	stp	d9, d8, [sp, #-0x70]!
00000000002eeb64	stp	x28, x27, [sp, #0x10]
00000000002eeb68	stp	x26, x25, [sp, #0x20]
00000000002eeb6c	stp	x24, x23, [sp, #0x30]
00000000002eeb70	stp	x22, x21, [sp, #0x40]
00000000002eeb74	stp	x20, x19, [sp, #0x50]
00000000002eeb78	stp	x29, x30, [sp, #0x60]
00000000002eeb7c	add	x29, sp, #0x60
00000000002eeb80	sub	sp, sp, #0x250
00000000002eeb84	mov	x22, x0
00000000002eeb88	ldr	x0, [x0, #0x8]
00000000002eeb8c	ldr	x8, [x0]
00000000002eeb90	ldr	x8, [x8, #0x50]
00000000002eeb94	mov	w1, #0x82b
00000000002eeb98	blr	x8
00000000002eeb9c	bl	__ZNK9CDVariant5AsIntEv
00000000002eeba0	str	w0, [sp, #0x5c]
00000000002eeba4	ldp	x21, x8, [x22, #0x58]
00000000002eeba8	str	x8, [sp, #0x50]
00000000002eebac	cmp	x21, x8
00000000002eebb0	b.eq	0x2ef370
00000000002eebb4	add	x10, x22, #0x28
00000000002eebb8	add	x8, sp, #0xf0
00000000002eebbc	add	x24, x8, #0x8
00000000002eebc0	add	x25, x8, #0x18
00000000002eebc4	add	x11, x8, #0x40
00000000002eebc8	add	x9, x8, #0x60
00000000002eebcc	stp	x9, x11, [sp, #0x40]
00000000002eebd0	add	x26, x8, #0x68
00000000002eebd4	add	x9, x22, #0x138
00000000002eebd8	add	x8, sp, #0xc0
00000000002eebdc	add	x8, x8, #0x8
00000000002eebe0	stp	x8, x10, [sp, #0x78]
00000000002eebe4	sub	x8, x29, #0x80
00000000002eebe8	add	x8, x8, #0x8
00000000002eebec	stp	x8, x9, [sp, #0x68]
00000000002eebf0	add	x27, x22, #0x108
00000000002eebf4	add	x9, x22, #0x168
00000000002eebf8	add	x8, x22, #0x178
00000000002eebfc	stp	x8, x9, [sp, #0x8]
00000000002eec00	stp	x24, x22, [sp, #0x30]
00000000002eec04	stp	x26, x25, [sp, #0x20]
00000000002eec08	str	x27, [sp, #0x18]
00000000002eec0c	stp	xzr, xzr, [sp, #0x190]
00000000002eec10	str	xzr, [sp, #0x188]
00000000002eec14	ldp	x1, x2, [x21]
00000000002eec18	sub	x8, x2, x1
00000000002eec1c	asr	x3, x8, #3
00000000002eec20	add	x0, sp, #0x188
00000000002eec24	bl	__ZNSt3__16vectorIPKN13SequenceGraph4NodeENS_9allocatorIS4_EEE16__init_with_sizeB8ue170006IPS4_S9_EEvT_T0_m
00000000002eec28	ldp	x19, x20, [sp, #0x188]
00000000002eec2c	cmp	x19, x20
00000000002eec30	b.eq	0x2ef34c
00000000002eec34	stp	xzr, xzr, [x24]
00000000002eec38	str	x24, [sp, #0xf0]
00000000002eec3c	movi.2d	v0, #0000000000000000
00000000002eec40	stp	q0, q0, [x25]
00000000002eec44	mov	w8, #0x3f800000
00000000002eec48	str	w8, [sp, #0x128]
00000000002eec4c	ldr	x8, [sp, #0x48]
00000000002eec50	stp	xzr, xzr, [x8, #0x8]
00000000002eec54	str	xzr, [x8]
00000000002eec58	str	wzr, [x8, #0x18]
00000000002eec5c	ldr	x8, [sp, #0x40]
00000000002eec60	stp	q0, q0, [x8]
00000000002eec64	str	q0, [x8, #0x20]
00000000002eec68	str	xzr, [x8, #0x30]
00000000002eec6c	ldr	x8, [x19]
00000000002eec70	ldr	x8, [x8, #0x8]
00000000002eec74	str	x8, [sp, #0xc0]
00000000002eec78	add	x0, sp, #0xf0
00000000002eec7c	add	x1, sp, #0xc0
00000000002eec80	add	x2, sp, #0xc0
00000000002eec84	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
00000000002eec88	add	x19, x19, #0x8
00000000002eec8c	cmp	x19, x20
00000000002eec90	b.ne	0x2eec6c
00000000002eec94	ldr	x8, [sp, #0x188]
00000000002eec98	ldr	x8, [x8]
00000000002eec9c	ldr	x19, [x8, #0x8]
00000000002eeca0	cbz	x19, 0x2ef6dc
00000000002eeca4	ldr	x0, [sp, #0x80]
00000000002eeca8	mov	x1, x19
00000000002eecac	bl	__ZNK13SequenceGraph14GetNodeForAtomERK6CDAtom
00000000002eecb0	cbz	x0, 0x2ef740
00000000002eecb4	ldr	x0, [sp, #0x80]
00000000002eecb8	mov	x1, x19
00000000002eecbc	bl	__ZNK13SequenceGraph14GetNodeForAtomERK6CDAtom
00000000002eecc0	str	x0, [sp, #0x130]
00000000002eecc4	movi.2d	v0, #0000000000000000
00000000002eecc8	stp	q0, q0, [sp, #0xd0]
00000000002eeccc	str	q0, [sp, #0xc0]
00000000002eecd0	ldp	x19, x20, [sp, #0x188]
00000000002eecd4	cmp	x19, x20
00000000002eecd8	b.eq	0x2eecfc
00000000002eecdc	ldr	x8, [x19]
00000000002eece0	ldr	x8, [x8, #0x8]
00000000002eece4	stur	x8, [x29, #-0x80]
00000000002eece8	add	x0, sp, #0xc0
00000000002eecec	sub	x1, x29, #0x80
00000000002eecf0	bl	__ZNSt3__15dequeIPK6CDAtomNS_9allocatorIS3_EEE9push_backEOS3_
00000000002eecf4	add	x19, x19, #0x8
00000000002eecf8	b	0x2eecd4
00000000002eecfc	str	x21, [sp, #0x60]
00000000002eed00	add	x1, sp, #0xc0
00000000002eed04	mov	x0, x26
00000000002eed08	bl	__ZNSt3__15dequeIPK6CDAtomNS_9allocatorIS3_EEE13__move_assignERS6_NS_17integral_constantIbLb1EEE
00000000002eed0c	add	x0, sp, #0xc0
00000000002eed10	bl	__ZNSt3__15dequeIPK6CDAtomNS_9allocatorIS3_EEED2B8ue170006Ev
00000000002eed14	ldp	x8, x9, [sp, #0x160]
00000000002eed18	cmp	x9, x8
00000000002eed1c	ldr	x20, [sp, #0x80]
00000000002eed20	ldr	x22, [sp, #0x70]
00000000002eed24	b.eq	0x2ef14c
00000000002eed28	ldp	x9, x10, [sp, #0x178]
00000000002eed2c	lsr	x11, x9, #6
00000000002eed30	and	x11, x11, #0x3fffffffffffff8
00000000002eed34	add	x26, x8, x11
00000000002eed38	ldr	x11, [x26]
00000000002eed3c	and	x12, x9, #0x1ff
00000000002eed40	add	x28, x11, x12, lsl #3
00000000002eed44	add	x9, x10, x9
00000000002eed48	lsr	x10, x9, #6
00000000002eed4c	and	x10, x10, #0x3fffffffffffff8
00000000002eed50	ldr	x8, [x8, x10]
00000000002eed54	and	x9, x9, #0x1ff
00000000002eed58	add	x24, x8, x9, lsl #3
00000000002eed5c	cmp	x28, x24
00000000002eed60	b.eq	0x2ef14c
00000000002eed64	ldr	x27, [x28]
00000000002eed68	cbz	x27, 0x2ef4e8
00000000002eed6c	mov	x0, x20
00000000002eed70	mov	x1, x27
00000000002eed74	bl	__ZNK13SequenceGraph14GetNodeForAtomERK6CDAtom
00000000002eed78	str	x0, [sp, #0xb8]
00000000002eed7c	cbz	x0, 0x2ef54c
00000000002eed80	add	x1, sp, #0xb8
00000000002eed84	mov	x0, x22
00000000002eed88	bl	__ZNSt3__16__treeIPKN13SequenceGraph4NodeEN31SequenceGraphRegularGridAdaptor17CompareByObjectIDENS_9allocatorIS4_EEE14__erase_uniqueIS4_EEmRKT_
00000000002eed8c	ldr	d8, [sp, #0x150]
00000000002eed90	ldr	w21, [sp, #0x140]
00000000002eed94	ldr	x8, [x27]
00000000002eed98	ldr	x9, [x8, #0x1f8]
00000000002eed9c	add	x8, sp, #0xc0
00000000002eeda0	mov	x0, x27
00000000002eeda4	blr	x9
00000000002eeda8	ldr	d9, [sp, #0xc8]
00000000002eedac	ldr	x0, [sp, #0xb8]
00000000002eedb0	bl	__ZN13SequenceGraph22IsExpandedBackboneNodeERKNS_4NodeE
00000000002eedb4	cbz	w0, 0x2ef0d0
00000000002eedb8	ldr	x8, [sp, #0x78]
00000000002eedbc	stp	xzr, xzr, [x8]
00000000002eedc0	str	x8, [sp, #0xc0]
00000000002eedc4	mov	x0, x27
00000000002eedc8	bl	__ZNK6CDAtom18GetExpandedResidueEv
00000000002eedcc	add	x1, x0, #0x10
00000000002eedd0	add	x0, sp, #0xc0
00000000002eedd4	bl	__ZN11CDObjectSetI6CDAtomE5UnionERKS_I8CDObjectE
00000000002eedd8	mov	x0, x27
00000000002eeddc	mov	w1, #0x1
00000000002eede0	bl	__ZN18CDChemicalProperty27GetRAtomFromExpandedResidueERK6CDAtomi
00000000002eede4	mov	x25, x0
00000000002eede8	mov	x0, x27
00000000002eedec	mov	w1, #0x2
00000000002eedf0	bl	__ZN18CDChemicalProperty27GetRAtomFromExpandedResidueERK6CDAtomi
00000000002eedf4	cbz	x25, 0x2ef0b8
00000000002eedf8	mov	x19, x0
00000000002eedfc	cbz	x0, 0x2ef0b8
00000000002eee00	mov	x0, x20
00000000002eee04	mov	x1, x25
00000000002eee08	bl	__ZNK13SequenceGraph14GetNodeForAtomERK6CDAtom
00000000002eee0c	mov	x20, x0
00000000002eee10	cbz	x0, 0x2ef678
00000000002eee14	mov	x0, x25
00000000002eee18	bl	__ZNK6CDAtom18GetExpandedResidueEv
00000000002eee1c	mov	w1, #0x1
00000000002eee20	bl	__ZNK18CDChemicalProperty15GetExternalBondEj
00000000002eee24	mov	x23, x0
00000000002eee28	cbz	x0, 0x2ef614
00000000002eee2c	ldr	x8, [sp, #0x68]
00000000002eee30	stp	xzr, xzr, [x8]
00000000002eee34	stp	xzr, x8, [x29, #-0x88]
00000000002eee38	stp	xzr, xzr, [x29, #-0x98]
00000000002eee3c	stp	xzr, xzr, [x29, #-0xb0]
00000000002eee40	stur	xzr, [x29, #-0xa0]
00000000002eee44	sub	x2, x29, #0x80
00000000002eee48	sub	x3, x29, #0x98
00000000002eee4c	sub	x4, x29, #0xb0
00000000002eee50	mov	x0, x25
00000000002eee54	mov	x1, x19
00000000002eee58	bl	__Z28FindShortestPathBetweenAtomsP6CDAtomS0_P11CDObjectSetIS_ERNSt3__16vectorIS0_NS4_9allocatorIS0_EEEERNS5_IP6CDBondNS6_ISB_EEEE
00000000002eee5c	ldr	w8, [x20]
00000000002eee60	cmp	w8, #0x5
00000000002eee64	b.ne	0x2eeec4
00000000002eee68	ldp	x8, x9, [x29, #-0x98]
00000000002eee6c	sub	x9, x9, x8
00000000002eee70	cmp	x9, #0x11
00000000002eee74	b.lo	0x2eef24
00000000002eee78	add	x8, x9, x8
00000000002eee7c	ldur	x22, [x8, #-0x10]
00000000002eee80	ldr	x8, [x19]
00000000002eee84	ldr	x9, [x8, #0x1f8]
00000000002eee88	sub	x8, x29, #0xc8
00000000002eee8c	mov	x0, x19
00000000002eee90	blr	x9
00000000002eee94	ldur	d9, [x29, #-0xc0]
00000000002eee98	ldr	x8, [x22]
00000000002eee9c	ldr	x9, [x8, #0x1f8]
00000000002eeea0	sub	x8, x29, #0xe0
00000000002eeea4	mov	x0, x22
00000000002eeea8	blr	x9
00000000002eeeac	ldur	d0, [x29, #-0xd8]
00000000002eeeb0	fsub	d0, d9, d0
00000000002eeeb4	fcmp	d0, #0.0
00000000002eeeb8	cset	w22, mi
00000000002eeebc	ldr	w8, [x20]
00000000002eeec0	b	0x2eeec8
00000000002eeec4	mov	w22, #0x0
00000000002eeec8	cmp	w8, #0x6
00000000002eeecc	b.ne	0x2eef28
00000000002eeed0	mov	x0, x27
00000000002eeed4	mov	w1, #0x3
00000000002eeed8	bl	__ZN18CDChemicalProperty27GetRAtomFromExpandedResidueERK6CDAtomi
00000000002eeedc	mov	x19, x0
00000000002eeee0	cbz	x0, 0x2eef28
00000000002eeee4	ldr	x8, [x25]
00000000002eeee8	ldr	x9, [x8, #0x1f8]
00000000002eeeec	sub	x8, x29, #0xc8
00000000002eeef0	mov	x0, x25
00000000002eeef4	blr	x9
00000000002eeef8	ldur	d9, [x29, #-0xc0]
00000000002eeefc	ldr	x8, [x19]
00000000002eef00	ldr	x9, [x8, #0x1f8]
00000000002eef04	sub	x8, x29, #0xe0
00000000002eef08	mov	x0, x19
00000000002eef0c	blr	x9
00000000002eef10	ldur	d0, [x29, #-0xd8]
00000000002eef14	fsub	d0, d9, d0
00000000002eef18	fcmp	d0, #0.0
00000000002eef1c	cset	w22, gt
00000000002eef20	b	0x2eef28
00000000002eef24	mov	w22, #0x0
00000000002eef28	ldp	x8, x9, [x23, #0xf0]
00000000002eef2c	cmp	x9, x25
00000000002eef30	csel	x10, x8, xzr, eq
00000000002eef34	cmp	x8, x25
00000000002eef38	csel	x19, x9, x10, eq
00000000002eef3c	ldr	x0, [sp, #0x80]
00000000002eef40	mov	x1, x19
00000000002eef44	bl	__ZNK13SequenceGraph14GetNodeForAtomERK6CDAtom
; ... (truncated 771 instructions)
```

### `SequenceGraphRegularGridAdaptor::InitialCleanExpandedResidues(SequenceGraph const&) const`

- **符号原名**：`__ZNK31SequenceGraphRegularGridAdaptor28InitialCleanExpandedResiduesERK13SequenceGraph`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：516 行

```asm
00000000002ee350	sub	sp, sp, #0x170
00000000002ee354	stp	d13, d12, [sp, #0xe0]
00000000002ee358	stp	d11, d10, [sp, #0xf0]
00000000002ee35c	stp	d9, d8, [sp, #0x100]
00000000002ee360	stp	x28, x27, [sp, #0x110]
00000000002ee364	stp	x26, x25, [sp, #0x120]
00000000002ee368	stp	x24, x23, [sp, #0x130]
00000000002ee36c	stp	x22, x21, [sp, #0x140]
00000000002ee370	stp	x20, x19, [sp, #0x150]
00000000002ee374	stp	x29, x30, [sp, #0x160]
00000000002ee378	add	x29, sp, #0x160
00000000002ee37c	mov	x19, x1
00000000002ee380	add	x8, sp, #0x48
00000000002ee384	stp	xzr, xzr, [sp, #0x50]
00000000002ee388	add	x25, x8, #0x8
00000000002ee38c	str	x25, [sp, #0x48]
00000000002ee390	mov	x0, x1
00000000002ee394	bl	__ZNK13SequenceGraph8GetNodesEv
00000000002ee398	ldp	x26, x27, [x0]
00000000002ee39c	cmp	x26, x27
00000000002ee3a0	b.eq	0x2ee968
00000000002ee3a4	add	x8, sp, #0x60
00000000002ee3a8	add	x28, x8, #0x8
00000000002ee3ac	sub	x8, x29, #0xa0
00000000002ee3b0	add	x8, x8, #0x10
00000000002ee3b4	str	x8, [sp]
00000000002ee3b8	add	x8, sp, #0x8
00000000002ee3bc	add	x20, x8, #0x8
00000000002ee3c0	movi	d8, #0000000000000000
00000000002ee3c4	adrp	x8, 668 ; 0x58a000
00000000002ee3c8	ldr	d9, [x8, #0xa90]
00000000002ee3cc	adrp	x8, 669 ; 0x58b000
00000000002ee3d0	ldr	d10, [x8, #0x6f8]
00000000002ee3d4	ldr	x8, [x26]
00000000002ee3d8	cbz	x8, 0x2eea04
00000000002ee3dc	ldr	x0, [x8, #0x8]
00000000002ee3e0	bl	__ZNK6CDAtom18GetExpandedResidueEv
00000000002ee3e4	str	x0, [sp, #0x40]
00000000002ee3e8	cbz	x0, 0x2ee6e8
00000000002ee3ec	ldr	x11, [sp, #0x50]
00000000002ee3f0	cbz	x11, 0x2ee438
00000000002ee3f4	mov	x12, x25
00000000002ee3f8	mov	x8, x11
00000000002ee3fc	mov	x9, x12
00000000002ee400	ldr	x10, [x11, #0x20]
00000000002ee404	add	x11, x11, #0x8
00000000002ee408	cmp	x10, x0
00000000002ee40c	csel	x11, x11, x8, lo
00000000002ee410	csel	x12, x12, x8, lo
00000000002ee414	ldr	x11, [x11]
00000000002ee418	cbnz	x11, 0x2ee3f8
00000000002ee41c	cmp	x12, x25
00000000002ee420	b.eq	0x2ee438
00000000002ee424	cmp	x10, x0
00000000002ee428	csel	x8, x9, x8, lo
00000000002ee42c	ldr	x8, [x8, #0x20]
00000000002ee430	cmp	x0, x8
00000000002ee434	b.hs	0x2ee6e8
00000000002ee438	add	x0, sp, #0x48
00000000002ee43c	add	x1, sp, #0x40
00000000002ee440	add	x2, sp, #0x40
00000000002ee444	bl	__ZNSt3__16__treeIP18CDChemicalPropertyNS_4lessIS2_EENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
00000000002ee448	ldr	x8, [x26]
00000000002ee44c	ldr	x0, [x8, #0x8]
00000000002ee450	bl	__ZN14SequenceHelper25FindPrimaryAtomForMonomerER6CDAtom
00000000002ee454	mov	x21, x0
00000000002ee458	cbz	x0, 0x2ee9a0
00000000002ee45c	mov	x0, x21
00000000002ee460	bl	__ZNK6CDAtom18GetExpandedResidueEv
00000000002ee464	ldr	x8, [sp, #0x40]
00000000002ee468	cmp	x0, x8
00000000002ee46c	b.ne	0x2ee9a0
00000000002ee470	ldr	x8, [x21]
00000000002ee474	ldr	x9, [x8, #0x1f8]
00000000002ee478	add	x8, sp, #0x20
00000000002ee47c	mov	x0, x21
00000000002ee480	blr	x9
00000000002ee484	ldr	x1, [x26]
00000000002ee488	add	x8, sp, #0x8
00000000002ee48c	mov	x0, x19
00000000002ee490	bl	__ZNK13SequenceGraph28CollectNodeAndShrubberyAtomsERKNS_4NodeE
00000000002ee494	ldr	x0, [x26]
00000000002ee498	bl	__ZN13SequenceGraph22IsExpandedBackboneNodeERKNS_4NodeE
00000000002ee49c	cbz	w0, 0x2ee5e0
00000000002ee4a0	ldr	x23, [sp, #0x40]
00000000002ee4a4	mov	x0, x21
00000000002ee4a8	mov	w1, #0x1
00000000002ee4ac	bl	__ZN18CDChemicalProperty27GetRAtomFromExpandedResidueERK6CDAtomi
00000000002ee4b0	mov	x22, x0
00000000002ee4b4	mov	x0, x21
00000000002ee4b8	mov	w1, #0x2
00000000002ee4bc	bl	__ZN18CDChemicalProperty27GetRAtomFromExpandedResidueERK6CDAtomi
00000000002ee4c0	mov	x24, x0
00000000002ee4c4	cbz	x22, 0x2ee614
00000000002ee4c8	cbz	x24, 0x2ee614
00000000002ee4cc	ldr	x8, [x24]
00000000002ee4d0	ldr	x9, [x8, #0x1f8]
00000000002ee4d4	add	x8, sp, #0x60
00000000002ee4d8	mov	x0, x24
00000000002ee4dc	blr	x9
00000000002ee4e0	ldr	d11, [sp, #0x68]
00000000002ee4e4	ldr	x8, [x22]
00000000002ee4e8	ldr	x9, [x8, #0x1f8]
00000000002ee4ec	sub	x8, x29, #0xa0
00000000002ee4f0	mov	x0, x22
00000000002ee4f4	blr	x9
00000000002ee4f8	ldur	d12, [x29, #-0x98]
00000000002ee4fc	ldr	x8, [x24]
00000000002ee500	ldr	x9, [x8, #0x1f8]
00000000002ee504	add	x8, sp, #0xa8
00000000002ee508	mov	x0, x24
00000000002ee50c	blr	x9
00000000002ee510	ldr	d13, [sp, #0xa8]
00000000002ee514	ldr	x8, [x22]
00000000002ee518	ldr	x9, [x8, #0x1f8]
00000000002ee51c	add	x8, sp, #0x90
00000000002ee520	mov	x0, x22
00000000002ee524	blr	x9
00000000002ee528	fsub	d0, d11, d12
00000000002ee52c	ldr	d1, [sp, #0x90]
00000000002ee530	fsub	d1, d13, d1
00000000002ee534	bl	0x575b54 ; symbol stub for: _atan2
00000000002ee538	bl	0x575aac ; symbol stub for: ___sincos_stret
00000000002ee53c	fmul	d2, d0, d8
00000000002ee540	fadd	d3, d1, d2
00000000002ee544	fnmsub	d4, d1, d8, d0
00000000002ee548	stp	d3, d4, [sp, #0x60]
00000000002ee54c	fmadd	d3, d1, d8, d0
00000000002ee550	mov	x8, #-0x8000000000000000
00000000002ee554	fmov	d4, x8
00000000002ee558	fmul	d0, d0, d4
00000000002ee55c	fadd	d4, d1, d0
00000000002ee560	stp	d3, d4, [sp, #0x70]
00000000002ee564	fmadd	d2, d1, d8, d2
00000000002ee568	fmadd	d0, d1, d8, d0
00000000002ee56c	stp	d2, d0, [sp, #0x80]
00000000002ee570	ldr	x23, [sp, #0x8]
00000000002ee574	cmp	x23, x20
00000000002ee578	b.eq	0x2ee634
00000000002ee57c	ldr	x22, [x23, #0x20]
00000000002ee580	ldr	x8, [x22]
00000000002ee584	ldr	x8, [x8, #0x2e0]
00000000002ee588	add	x1, sp, #0x60
00000000002ee58c	mov	x0, x22
00000000002ee590	blr	x8
00000000002ee594	ldr	x8, [x22]
00000000002ee598	ldr	x8, [x8, #0x1c0]
00000000002ee59c	mov	x0, x22
00000000002ee5a0	blr	x8
00000000002ee5a4	ldr	x9, [x23, #0x8]
00000000002ee5a8	cbz	x9, 0x2ee5bc
00000000002ee5ac	mov	x8, x9
00000000002ee5b0	ldr	x9, [x9]
00000000002ee5b4	cbnz	x9, 0x2ee5ac
00000000002ee5b8	b	0x2ee5d0
00000000002ee5bc	ldr	x8, [x23, #0x10]
00000000002ee5c0	ldr	x9, [x8]
00000000002ee5c4	cmp	x9, x23
00000000002ee5c8	mov	x23, x8
00000000002ee5cc	b.ne	0x2ee5bc
00000000002ee5d0	mov	x23, x8
00000000002ee5d4	cmp	x8, x20
00000000002ee5d8	b.ne	0x2ee57c
00000000002ee5dc	b	0x2ee634
00000000002ee5e0	ldr	x0, [x26]
00000000002ee5e4	bl	__ZN13SequenceGraph22IsExpandedBranchedNodeERKNS_4NodeE
00000000002ee5e8	cbz	w0, 0x2ee5f8
00000000002ee5ec	ldr	x0, [x26]
00000000002ee5f0	bl	__ZN13SequenceGraph15IsRNABranchNodeERKNS_4NodeE
00000000002ee5f4	tbz	w0, #0x0, 0x2ee6f8
00000000002ee5f8	ldr	x0, [x26]
00000000002ee5fc	bl	__ZN13SequenceGraph15IsRNABranchNodeERKNS_4NodeE
00000000002ee600	cbz	w0, 0x2ee6dc
00000000002ee604	ldr	x23, [sp, #0x40]
00000000002ee608	mov	x0, x21
00000000002ee60c	fmov	d0, d10
00000000002ee610	b	0x2ee628
00000000002ee614	cmp	x24, #0x0
00000000002ee618	csel	x0, x24, x22, ne
00000000002ee61c	fcsel	d0, d9, d8, ne
00000000002ee620	orr	x8, x24, x22
00000000002ee624	cbz	x8, 0x2ee634
00000000002ee628	add	x2, sp, #0x8
00000000002ee62c	mov	x1, x23
00000000002ee630	bl	__ZN12_GLOBAL__N_134RotateExpandedResidueToTargetAngleER6CDAtomR18CDChemicalPropertyR11CDObjectSetIS0_Ed
00000000002ee634	ldr	x8, [x21]
00000000002ee638	ldr	x9, [x8, #0x1f8]
00000000002ee63c	sub	x8, x29, #0xa0
00000000002ee640	mov	x0, x21
00000000002ee644	blr	x9
00000000002ee648	stp	xzr, xzr, [x28]
00000000002ee64c	mov	x8, #0x3ff0000000000000
00000000002ee650	str	x8, [sp, #0x60]
00000000002ee654	str	x8, [sp, #0x78]
00000000002ee658	ldr	q0, [sp, #0x20]
00000000002ee65c	ldur	q1, [x29, #-0xa0]
00000000002ee660	fsub.2d	v0, v0, v1
00000000002ee664	movi.2d	v1, #0000000000000000
00000000002ee668	fadd.2d	v0, v0, v1
00000000002ee66c	str	q0, [sp, #0x80]
00000000002ee670	ldr	x22, [sp, #0x8]
00000000002ee674	cmp	x22, x20
00000000002ee678	b.eq	0x2ee6dc
00000000002ee67c	ldr	x21, [x22, #0x20]
00000000002ee680	ldr	x8, [x21]
00000000002ee684	ldr	x8, [x8, #0x2e0]
00000000002ee688	add	x1, sp, #0x60
00000000002ee68c	mov	x0, x21
00000000002ee690	blr	x8
00000000002ee694	ldr	x8, [x21]
00000000002ee698	ldr	x8, [x8, #0x1c0]
00000000002ee69c	mov	x0, x21
00000000002ee6a0	blr	x8
00000000002ee6a4	ldr	x9, [x22, #0x8]
00000000002ee6a8	cbz	x9, 0x2ee6bc
00000000002ee6ac	mov	x8, x9
00000000002ee6b0	ldr	x9, [x9]
00000000002ee6b4	cbnz	x9, 0x2ee6ac
00000000002ee6b8	b	0x2ee6d0
00000000002ee6bc	ldr	x8, [x22, #0x10]
00000000002ee6c0	ldr	x9, [x8]
00000000002ee6c4	cmp	x9, x22
00000000002ee6c8	mov	x22, x8
00000000002ee6cc	b.ne	0x2ee6bc
00000000002ee6d0	mov	x22, x8
00000000002ee6d4	cmp	x8, x20
00000000002ee6d8	b.ne	0x2ee67c
00000000002ee6dc	ldr	x1, [sp, #0x10]
00000000002ee6e0	add	x0, sp, #0x8
00000000002ee6e4	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000002ee6e8	add	x26, x26, #0x10
00000000002ee6ec	cmp	x26, x27
00000000002ee6f0	b.ne	0x2ee3d4
00000000002ee6f4	b	0x2ee968
00000000002ee6f8	ldr	x22, [sp, #0x40]
00000000002ee6fc	add	x8, sp, #0x60
00000000002ee700	mov	x0, x22
00000000002ee704	bl	__ZNK18CDChemicalProperty16GetExternalBondsEv
00000000002ee708	ldr	x8, [sp, #0x70]
00000000002ee70c	cmp	x8, #0x1
00000000002ee710	b.ne	0x2ee72c
00000000002ee714	ldr	x8, [x22, #0xe0]
00000000002ee718	cbz	x8, 0x2ee72c
00000000002ee71c	ldrsb	w9, [x8, #0x107]
00000000002ee720	tbnz	w9, #0x1f, 0x2ee73c
00000000002ee724	and	x22, x9, #0xff
00000000002ee728	b	0x2ee740
00000000002ee72c	ldr	x1, [sp, #0x68]
00000000002ee730	add	x0, sp, #0x60
00000000002ee734	bl	__ZNSt3__16__treeINS_12__value_typeIjP6CDBondEENS_19__map_value_compareIjS4_NS_4lessIjEELb1EEENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
; ... (truncated 266 instructions)
```

### `SequenceGraphRegularGridAdaptor::SplitBackboneByWrapCount(std::__1::deque<CDAtom const*, std::__1::allocator<CDAtom const*>>)`

- **符号原名**：`__ZN31SequenceGraphRegularGridAdaptor24SplitBackboneByWrapCountENSt3__15dequeIPK6CDAtomNS0_9allocatorIS4_EEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：471 行

```asm
00000000002f3630	sub	sp, sp, #0xe0
00000000002f3634	stp	d9, d8, [sp, #0x70]
00000000002f3638	stp	x28, x27, [sp, #0x80]
00000000002f363c	stp	x26, x25, [sp, #0x90]
00000000002f3640	stp	x24, x23, [sp, #0xa0]
00000000002f3644	stp	x22, x21, [sp, #0xb0]
00000000002f3648	stp	x20, x19, [sp, #0xc0]
00000000002f364c	stp	x29, x30, [sp, #0xd0]
00000000002f3650	add	x29, sp, #0xd0
00000000002f3654	ldrb	w8, [x0, #0xb0]
00000000002f3658	cbnz	w8, 0x2f3bc0
00000000002f365c	mov	x19, x1
00000000002f3660	mov	x23, x0
00000000002f3664	ldr	x0, [x0, #0x8]
00000000002f3668	ldr	x8, [x0]
00000000002f366c	ldr	x8, [x8, #0x50]
00000000002f3670	mov	w1, #0x82b
00000000002f3674	blr	x8
00000000002f3678	bl	__ZNK9CDVariant5AsIntEv
00000000002f367c	cmp	w0, #0x1
00000000002f3680	b.lt	0x2f3c24
00000000002f3684	ldr	x8, [x19, #0x28]
00000000002f3688	cbz	x8, 0x2f3b2c
00000000002f368c	mov	x21, x0
00000000002f3690	add	x22, x23, #0x28
00000000002f3694	add	x24, x23, #0x108
00000000002f3698	add	x9, x23, #0x168
00000000002f369c	add	x8, x23, #0x178
00000000002f36a0	stp	x8, x9, [sp]
00000000002f36a4	adrp	x8, 663 ; 0x58a000
00000000002f36a8	ldr	q0, [x8, #0xe90]
00000000002f36ac	str	q0, [sp, #0x10]
00000000002f36b0	add	x28, sp, #0x20
00000000002f36b4	adrp	x26, 903 ; 0x67a000
00000000002f36b8	ldr	x26, [x26, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000002f36bc	mov	w0, #0x98
00000000002f36c0	bl	0x5759bc ; symbol stub for: __Znwm
00000000002f36c4	add	x8, x0, #0x8
00000000002f36c8	movi.2d	v0, #0000000000000000
00000000002f36cc	stp	q0, q0, [x0, #0x20]
00000000002f36d0	stp	q0, q0, [x0]
00000000002f36d4	stp	q0, q0, [x0, #0x40]
00000000002f36d8	str	x8, [x0]
00000000002f36dc	stur	q0, [x0, #0x28]
00000000002f36e0	stur	q0, [x0, #0x18]
00000000002f36e4	mov	w8, #0x3f800000
00000000002f36e8	str	w8, [x0, #0x38]
00000000002f36ec	stp	xzr, xzr, [x0, #0x40]
00000000002f36f0	str	wzr, [x0, #0x58]
00000000002f36f4	str	xzr, [x0, #0x50]
00000000002f36f8	stp	q0, q0, [x0, #0x60]
00000000002f36fc	str	q0, [x0, #0x80]
00000000002f3700	str	xzr, [x0, #0x90]
00000000002f3704	str	x0, [sp, #0x28]
00000000002f3708	ldr	x8, [x19, #0x20]
00000000002f370c	lsr	x9, x8, #6
00000000002f3710	ldr	x10, [x19, #0x8]
00000000002f3714	and	x9, x9, #0x3fffffffffffff8
00000000002f3718	ldr	x9, [x10, x9]
00000000002f371c	and	x8, x8, #0x1ff
00000000002f3720	ldr	x1, [x9, x8, lsl #3]
00000000002f3724	mov	x0, x22
00000000002f3728	bl	__ZNK13SequenceGraph14GetNodeForAtomERK6CDAtom
00000000002f372c	mov	w25, #0x0
00000000002f3730	ldr	x8, [sp, #0x28]
00000000002f3734	str	x0, [x8, #0x40]
00000000002f3738	ldr	x8, [x19, #0x28]
00000000002f373c	cbz	x8, 0x2f39ac
00000000002f3740	ldr	x8, [x19, #0x8]
00000000002f3744	ldr	x9, [x19, #0x20]
00000000002f3748	lsr	x10, x9, #6
00000000002f374c	and	x10, x10, #0x3fffffffffffff8
00000000002f3750	ldr	x8, [x8, x10]
00000000002f3754	and	x9, x9, #0x1ff
00000000002f3758	ldr	x1, [x8, x9, lsl #3]
00000000002f375c	str	x1, [sp, #0x20]
00000000002f3760	mov	x0, x22
00000000002f3764	bl	__ZNK13SequenceGraph14GetNodeForAtomERK6CDAtom
00000000002f3768	mov	x27, x0
00000000002f376c	cbz	x0, 0x2f3b50
00000000002f3770	ldr	x0, [sp, #0x20]
00000000002f3774	bl	__ZNK6CDAtom21IsRNAPhosphateMonomerEv
00000000002f3778	tbnz	w0, #0x0, 0x2f3798
00000000002f377c	ldr	x0, [sp, #0x20]
00000000002f3780	bl	__ZNK6CDAtom9IsPeptideEv
00000000002f3784	tbnz	w0, #0x0, 0x2f3798
00000000002f3788	ldr	w8, [x27]
00000000002f378c	cmp	w8, #0x5
00000000002f3790	ccmp	w8, #0x8, #0x4, ne
00000000002f3794	b.ne	0x2f3854
00000000002f3798	ldr	x27, [sp, #0x28]
00000000002f379c	ldr	w8, [x27, #0x54]
00000000002f37a0	add	w8, w8, #0x1
00000000002f37a4	str	w8, [x27, #0x54]
00000000002f37a8	add	w25, w25, #0x1
00000000002f37ac	ldr	x8, [sp, #0x20]
00000000002f37b0	str	x8, [sp, #0x48]
00000000002f37b4	cbz	x8, 0x2f37d4
00000000002f37b8	add	x1, sp, #0x48
00000000002f37bc	mov	x0, x27
00000000002f37c0	bl	__ZNKSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE4findIPKS1_EENS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEERKT_
00000000002f37c4	add	x8, x27, #0x8
00000000002f37c8	cmp	x8, x0
00000000002f37cc	b.ne	0x2f3848
00000000002f37d0	ldp	x8, x27, [sp, #0x20]
00000000002f37d4	str	x8, [sp, #0x48]
00000000002f37d8	add	x1, sp, #0x48
00000000002f37dc	add	x2, sp, #0x48
00000000002f37e0	mov	x0, x27
00000000002f37e4	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
00000000002f37e8	ldr	x20, [sp, #0x28]
00000000002f37ec	str	x28, [sp, #0x48]
00000000002f37f0	add	x1, sp, #0x20
00000000002f37f4	add	x3, sp, #0x48
00000000002f37f8	add	x4, sp, #0x30
00000000002f37fc	mov	x0, x24
00000000002f3800	mov	x2, x26
00000000002f3804	bl	__ZNSt3__16__treeINS_12__value_typeIPK6CDAtomPN31SequenceGraphRegularGridAdaptor16SequenceFragmentEEENS_19__map_value_compareIS4_S8_NS_4lessIS4_EELb1EEENS_9allocatorIS8_EEE25__emplace_unique_key_argsIS4_JRKNS_21piecewise_construct_tENS_5tupleIJRKS4_EEENSK_IJEEEEEENS_4pairINS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
00000000002f3808	str	x20, [x0, #0x28]
00000000002f380c	ldr	x8, [sp, #0x28]
00000000002f3810	add	x0, x8, #0x68
00000000002f3814	add	x1, sp, #0x20
00000000002f3818	bl	__ZNSt3__15dequeIPK6CDAtomNS_9allocatorIS3_EEE9push_backERKS3_
00000000002f381c	ldr	x8, [sp, #0x28]
00000000002f3820	ldr	w9, [x8, #0x50]
00000000002f3824	add	w9, w9, #0x1
00000000002f3828	str	w9, [x8, #0x50]
00000000002f382c	ldr	q0, [x19, #0x20]
00000000002f3830	ldr	q1, [sp, #0x10]
00000000002f3834	add.2d	v0, v0, v1
00000000002f3838	str	q0, [x19, #0x20]
00000000002f383c	mov	x0, x19
00000000002f3840	mov	w1, #0x1
00000000002f3844	bl	__ZNSt3__15dequeIPK6CDAtomNS_9allocatorIS3_EEE26__maybe_remove_front_spareB8ue170006Eb
00000000002f3848	cmp	w25, w21
00000000002f384c	b.lt	0x2f3738
00000000002f3850	b	0x2f385c
00000000002f3854	ldr	x27, [sp, #0x28]
00000000002f3858	b	0x2f37ac
00000000002f385c	ldr	x8, [x19, #0x28]
00000000002f3860	cmp	x8, #0x1
00000000002f3864	b.ne	0x2f39ac
00000000002f3868	ldr	x8, [x19, #0x8]
00000000002f386c	ldr	x9, [x19, #0x20]
00000000002f3870	lsr	x10, x9, #6
00000000002f3874	and	x10, x10, #0x3fffffffffffff8
00000000002f3878	ldr	x8, [x8, x10]
00000000002f387c	and	x9, x9, #0x1ff
00000000002f3880	ldr	x0, [x8, x9, lsl #3]
00000000002f3884	bl	__ZNK6CDAtom9IsResidueEv
00000000002f3888	tbnz	w0, #0x0, 0x2f39ac
00000000002f388c	ldr	x8, [x19, #0x8]
00000000002f3890	ldr	x9, [x19, #0x20]
00000000002f3894	lsr	x10, x9, #6
00000000002f3898	and	x10, x10, #0x3fffffffffffff8
00000000002f389c	ldr	x8, [x8, x10]
00000000002f38a0	and	x9, x9, #0x1ff
00000000002f38a4	ldr	x0, [x8, x9, lsl #3]
00000000002f38a8	bl	__ZNK6CDAtom10IsTerminusEv
00000000002f38ac	cbz	w0, 0x2f39ac
00000000002f38b0	ldr	x27, [sp, #0x28]
00000000002f38b4	ldr	x8, [x19, #0x8]
00000000002f38b8	ldr	x10, [x19, #0x20]
00000000002f38bc	lsr	x9, x10, #9
00000000002f38c0	ldr	x11, [x8, x9, lsl #3]
00000000002f38c4	and	x10, x10, #0x1ff
00000000002f38c8	ldr	x11, [x11, x10, lsl #3]
00000000002f38cc	str	x11, [sp, #0x48]
00000000002f38d0	cbz	x11, 0x2f3900
00000000002f38d4	add	x1, sp, #0x48
00000000002f38d8	mov	x0, x27
00000000002f38dc	bl	__ZNKSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE4findIPKS1_EENS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEERKT_
00000000002f38e0	add	x8, x27, #0x8
00000000002f38e4	cmp	x8, x0
00000000002f38e8	b.ne	0x2f39ac
00000000002f38ec	ldr	x27, [sp, #0x28]
00000000002f38f0	ldr	x8, [x19, #0x8]
00000000002f38f4	ldr	x10, [x19, #0x20]
00000000002f38f8	lsr	x9, x10, #9
00000000002f38fc	and	x10, x10, #0x1ff
00000000002f3900	ldr	x8, [x8, x9, lsl #3]
00000000002f3904	ldr	x8, [x8, x10, lsl #3]
00000000002f3908	str	x8, [sp, #0x48]
00000000002f390c	add	x1, sp, #0x48
00000000002f3910	add	x2, sp, #0x48
00000000002f3914	mov	x0, x27
00000000002f3918	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
00000000002f391c	ldr	x20, [sp, #0x28]
00000000002f3920	ldr	x8, [x19, #0x8]
00000000002f3924	ldr	x9, [x19, #0x20]
00000000002f3928	lsr	x10, x9, #6
00000000002f392c	and	x10, x10, #0x3fffffffffffff8
00000000002f3930	ldr	x8, [x8, x10]
00000000002f3934	and	x9, x9, #0x1ff
00000000002f3938	add	x1, x8, x9, lsl #3
00000000002f393c	str	x1, [sp, #0x48]
00000000002f3940	add	x3, sp, #0x48
00000000002f3944	add	x4, sp, #0x30
00000000002f3948	mov	x0, x24
00000000002f394c	mov	x2, x26
00000000002f3950	bl	__ZNSt3__16__treeINS_12__value_typeIPK6CDAtomPN31SequenceGraphRegularGridAdaptor16SequenceFragmentEEENS_19__map_value_compareIS4_S8_NS_4lessIS4_EELb1EEENS_9allocatorIS8_EEE25__emplace_unique_key_argsIS4_JRKNS_21piecewise_construct_tENS_5tupleIJRKS4_EEENSK_IJEEEEEENS_4pairINS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
00000000002f3954	str	x20, [x0, #0x28]
00000000002f3958	ldr	x8, [sp, #0x28]
00000000002f395c	add	x0, x8, #0x68
00000000002f3960	ldr	x8, [x19, #0x8]
00000000002f3964	ldr	x9, [x19, #0x20]
00000000002f3968	lsr	x10, x9, #6
00000000002f396c	and	x10, x10, #0x3fffffffffffff8
00000000002f3970	ldr	x8, [x8, x10]
00000000002f3974	and	x9, x9, #0x1ff
00000000002f3978	add	x1, x8, x9, lsl #3
00000000002f397c	bl	__ZNSt3__15dequeIPK6CDAtomNS_9allocatorIS3_EEE9push_backERKS3_
00000000002f3980	ldr	x8, [sp, #0x28]
00000000002f3984	ldr	w9, [x8, #0x50]
00000000002f3988	add	w9, w9, #0x1
00000000002f398c	str	w9, [x8, #0x50]
00000000002f3990	ldr	q0, [x19, #0x20]
00000000002f3994	ldr	q1, [sp, #0x10]
00000000002f3998	add.2d	v0, v0, v1
00000000002f399c	str	q0, [x19, #0x20]
00000000002f39a0	mov	x0, x19
00000000002f39a4	mov	w1, #0x1
00000000002f39a8	bl	__ZNSt3__15dequeIPK6CDAtomNS_9allocatorIS3_EEE26__maybe_remove_front_spareB8ue170006Eb
00000000002f39ac	ldr	x25, [sp, #0x28]
00000000002f39b0	ldp	x8, x9, [x25, #0x70]
00000000002f39b4	cmp	x9, x8
00000000002f39b8	b.eq	0x2f3a44
00000000002f39bc	mov	x28, x23
00000000002f39c0	ldp	x9, x10, [x25, #0x88]
00000000002f39c4	lsr	x11, x9, #6
00000000002f39c8	and	x11, x11, #0x3fffffffffffff8
00000000002f39cc	add	x27, x8, x11
00000000002f39d0	ldr	x11, [x27]
00000000002f39d4	and	x12, x9, #0x1ff
00000000002f39d8	add	x23, x11, x12, lsl #3
00000000002f39dc	add	x9, x10, x9
00000000002f39e0	lsr	x10, x9, #6
00000000002f39e4	and	x10, x10, #0x3fffffffffffff8
00000000002f39e8	ldr	x8, [x8, x10]
00000000002f39ec	and	x9, x9, #0x1ff
00000000002f39f0	add	x20, x8, x9, lsl #3
00000000002f39f4	movi	d8, #0000000000000000
00000000002f39f8	cmp	x23, x20
00000000002f39fc	b.eq	0x2f3a50
00000000002f3a00	ldr	x0, [x23]
00000000002f3a04	ldr	x8, [x0]
00000000002f3a08	ldr	x9, [x8, #0x1f8]
00000000002f3a0c	add	x8, sp, #0x48
00000000002f3a10	blr	x9
00000000002f3a14	add	x23, x23, #0x8
; ... (truncated 221 instructions)
```

### `SequenceGraphRegularGridAdaptor::BuildGridSequenceFromNode(SequenceGraphRegularGridAdaptor::SequenceFragment&, SequenceGraph::Node const*)`

- **符号原名**：`__ZN31SequenceGraphRegularGridAdaptor25BuildGridSequenceFromNodeERNS_16SequenceFragmentEPKN13SequenceGraph4NodeE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：321 行

```asm
00000000002f2d30	sub	sp, sp, #0xd0
00000000002f2d34	stp	x28, x27, [sp, #0x70]
00000000002f2d38	stp	x26, x25, [sp, #0x80]
00000000002f2d3c	stp	x24, x23, [sp, #0x90]
00000000002f2d40	stp	x22, x21, [sp, #0xa0]
00000000002f2d44	stp	x20, x19, [sp, #0xb0]
00000000002f2d48	stp	x29, x30, [sp, #0xc0]
00000000002f2d4c	add	x29, sp, #0xc0
00000000002f2d50	stur	x2, [x29, #-0x58]
00000000002f2d54	cbz	x2, 0x2f3074
00000000002f2d58	mov	x19, x1
00000000002f2d5c	mov	x20, x0
00000000002f2d60	ldr	x24, [x2, #0x8]
00000000002f2d64	add	x0, x0, #0xc0
00000000002f2d68	sub	x1, x29, #0x58
00000000002f2d6c	sub	x2, x29, #0x58
00000000002f2d70	bl	__ZNSt3__16__treeIPKN13SequenceGraph4NodeENS_4lessIS4_EENS_9allocatorIS4_EEE25__emplace_unique_key_argsIS4_JRKS4_EEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
00000000002f2d74	ldur	x0, [x29, #-0x58]
00000000002f2d78	bl	__ZN13SequenceGraph22IsExpandedBranchedNodeERKNS_4NodeE
00000000002f2d7c	tbnz	w0, #0x0, 0x2f2d8c
00000000002f2d80	ldur	x0, [x29, #-0x58]
00000000002f2d84	bl	__ZN13SequenceGraph22IsExpandedBackboneNodeERKNS_4NodeE
00000000002f2d88	cbz	w0, 0x2f2d98
00000000002f2d8c	mov	x0, x20
00000000002f2d90	mov	x1, x24
00000000002f2d94	bl	__ZN31SequenceGraphRegularGridAdaptor41AddNodesOfExpandedResidueToTraversedNodesEPK6CDAtom
00000000002f2d98	ldur	x0, [x29, #-0x58]
00000000002f2d9c	bl	__ZN13SequenceGraph14IsBackboneNodeERKNS_4NodeE
00000000002f2da0	cbz	w0, 0x2f2dc4
00000000002f2da4	str	x24, [sp, #0x50]
00000000002f2da8	cbz	x24, 0x2f2dd4
00000000002f2dac	add	x1, sp, #0x50
00000000002f2db0	mov	x0, x19
00000000002f2db4	bl	__ZNKSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE4findIPKS1_EENS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEERKT_
00000000002f2db8	add	x8, x19, #0x8
00000000002f2dbc	cmp	x8, x0
00000000002f2dc0	b.eq	0x2f2dd4
00000000002f2dc4	add	x0, x19, #0x18
00000000002f2dc8	sub	x1, x29, #0x58
00000000002f2dcc	sub	x2, x29, #0x58
00000000002f2dd0	bl	__ZNSt3__112__hash_tableIPKN13SequenceGraph4NodeENS_4hashIS4_EENS_8equal_toIS4_EENS_9allocatorIS4_EEE25__emplace_unique_key_argsIS4_JRKS4_EEENS_4pairINS_15__hash_iteratorIPNS_11__hash_nodeIS4_PvEEEEbEERKT_DpOT0_
00000000002f2dd4	add	x23, x20, #0x28
00000000002f2dd8	ldur	x1, [x29, #-0x58]
00000000002f2ddc	add	x8, sp, #0x50
00000000002f2de0	mov	x0, x23
00000000002f2de4	bl	__ZNK13SequenceGraph15GetEdgesForNodeERKNS_4NodeE
00000000002f2de8	ldp	x22, x21, [sp, #0x50]
00000000002f2dec	cmp	x22, x21
00000000002f2df0	b.eq	0x2f3044
00000000002f2df4	add	x8, x20, #0xd8
00000000002f2df8	stp	x21, x8, [sp, #0x8]
00000000002f2dfc	add	x8, x19, #0x8
00000000002f2e00	str	x8, [sp]
00000000002f2e04	ldr	x2, [x22]
00000000002f2e08	str	x2, [sp, #0x30]
00000000002f2e0c	ldur	x3, [x29, #-0x58]
00000000002f2e10	mov	x0, x20
00000000002f2e14	mov	x1, x19
00000000002f2e18	bl	__ZN31SequenceGraphRegularGridAdaptor14ShouldSkipNodeERK11CDObjectSetI6CDAtomEPKN13SequenceGraph4EdgeEPKNS5_4NodeE
00000000002f2e1c	tbnz	w0, #0x0, 0x2f3034
00000000002f2e20	add	x1, sp, #0x30
00000000002f2e24	add	x2, sp, #0x30
00000000002f2e28	ldr	x0, [sp, #0x10]
00000000002f2e2c	bl	__ZNSt3__16__treeIPKN13SequenceGraph4EdgeENS_4lessIS4_EENS_9allocatorIS4_EEE25__emplace_unique_key_argsIS4_JRKS4_EEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
00000000002f2e30	ldr	x1, [sp, #0x30]
00000000002f2e34	mov	x0, x24
00000000002f2e38	bl	__ZN12_GLOBAL__N_119GetNextAtomFromEdgeERK6CDAtomPKN13SequenceGraph4EdgeE
00000000002f2e3c	mov	x1, x0
00000000002f2e40	mov	x0, x23
00000000002f2e44	bl	__ZNK13SequenceGraph14GetNodeForAtomERK6CDAtom
00000000002f2e48	mov	x25, x0
00000000002f2e4c	ldr	x8, [sp, #0x30]
00000000002f2e50	ldr	w8, [x8]
00000000002f2e54	cmp	w8, #0x1
00000000002f2e58	b.ne	0x2f2e74
00000000002f2e5c	mov	x0, x25
00000000002f2e60	bl	__ZN13SequenceGraph14IsBackboneNodeERKNS_4NodeE
00000000002f2e64	cbz	w0, 0x2f2e74
00000000002f2e68	ldur	x0, [x29, #-0x58]
00000000002f2e6c	bl	__ZN13SequenceGraph14IsBackboneNodeERKNS_4NodeE
00000000002f2e70	tbnz	w0, #0x0, 0x2f3034
00000000002f2e74	ldr	x8, [x20, #0xc8]
00000000002f2e78	cbz	x8, 0x2f2e9c
00000000002f2e7c	ldr	x9, [x8, #0x20]
00000000002f2e80	cmp	x25, x9
00000000002f2e84	b.lo	0x2f2e94
00000000002f2e88	cmp	x9, x25
00000000002f2e8c	b.hs	0x2f3034
00000000002f2e90	add	x8, x8, #0x8
00000000002f2e94	ldr	x8, [x8]
00000000002f2e98	cbnz	x8, 0x2f2e7c
00000000002f2e9c	ldur	x1, [x29, #-0x58]
00000000002f2ea0	mov	x0, x20
00000000002f2ea4	bl	__ZN31SequenceGraphRegularGridAdaptor24GetGridNodeFromGraphNodeERKN13SequenceGraph4NodeE
00000000002f2ea8	mov	x28, x0
00000000002f2eac	ldp	w27, w26, [x0]
00000000002f2eb0	mov	x0, x25
00000000002f2eb4	bl	__ZN13SequenceGraph22IsExpandedBackboneNodeERKNS_4NodeE
00000000002f2eb8	cbz	w0, 0x2f2f64
00000000002f2ebc	ldur	x0, [x29, #-0x58]
00000000002f2ec0	bl	__ZN13SequenceGraph14IsBackboneNodeERKNS_4NodeE
00000000002f2ec4	cbz	w0, 0x2f2f64
00000000002f2ec8	mov	x21, x23
00000000002f2ecc	mov	x23, x24
00000000002f2ed0	ldr	x0, [x25, #0x8]
00000000002f2ed4	mov	w1, #0x1
00000000002f2ed8	bl	__ZN18CDChemicalProperty27GetRAtomFromExpandedResidueERK6CDAtomi
00000000002f2edc	mov	x24, x0
00000000002f2ee0	ldr	x0, [x25, #0x8]
00000000002f2ee4	mov	w1, #0x2
00000000002f2ee8	bl	__ZN18CDChemicalProperty27GetRAtomFromExpandedResidueERK6CDAtomi
00000000002f2eec	mov	x28, x0
00000000002f2ef0	orr	x8, x24, x0
00000000002f2ef4	cbz	x8, 0x2f2f50
00000000002f2ef8	str	x24, [sp, #0x38]
00000000002f2efc	cbz	x24, 0x2f2f18
00000000002f2f00	add	x1, sp, #0x38
00000000002f2f04	mov	x0, x19
00000000002f2f08	bl	__ZNKSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE4findIPKS1_EENS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEERKT_
00000000002f2f0c	ldr	x8, [sp]
00000000002f2f10	cmp	x8, x0
00000000002f2f14	b.ne	0x2f2f38
00000000002f2f18	str	x28, [sp, #0x38]
00000000002f2f1c	cbz	x28, 0x2f2f54
00000000002f2f20	add	x1, sp, #0x38
00000000002f2f24	mov	x0, x19
00000000002f2f28	bl	__ZNKSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE4findIPKS1_EENS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEERKT_
00000000002f2f2c	ldr	x8, [sp]
00000000002f2f30	cmp	x8, x0
00000000002f2f34	b.eq	0x2f2f50
00000000002f2f38	ldur	x1, [x29, #-0x58]
00000000002f2f3c	mov	x0, x20
00000000002f2f40	mov	x2, x25
00000000002f2f44	mov	x3, x27
00000000002f2f48	mov	x4, x26
00000000002f2f4c	bl	__ZN31SequenceGraphRegularGridAdaptor29AddExpandedBackboneNodeToGridEPKN13SequenceGraph4NodeES3_ii
00000000002f2f50	mov	w28, #0x0
00000000002f2f54	mov	x24, x23
00000000002f2f58	mov	x23, x21
00000000002f2f5c	ldr	x21, [sp, #0x8]
00000000002f2f60	b	0x2f3010
00000000002f2f64	ldur	x1, [x29, #-0x58]
00000000002f2f68	ldr	x2, [sp, #0x30]
00000000002f2f6c	mov	x0, x20
00000000002f2f70	mov	x3, x28
00000000002f2f74	bl	__ZN31SequenceGraphRegularGridAdaptor15IsUpwardsBranchEPKN13SequenceGraph4NodeEPKNS0_4EdgeEPKN20cceLayoutRegularGrid4NodeE
00000000002f2f78	mov	x28, x0
00000000002f2f7c	ldr	x0, [x19, #0x40]
00000000002f2f80	ldur	x8, [x29, #-0x58]
00000000002f2f84	cmp	x0, x8
00000000002f2f88	b.ne	0x2f2fc8
00000000002f2f8c	bl	__ZN13SequenceGraph22IsExpandedBranchedNodeERKNS_4NodeE
00000000002f2f90	cbz	w0, 0x2f2fc8
00000000002f2f94	ldur	x8, [x29, #-0x58]
00000000002f2f98	ldr	x0, [x8, #0x8]
00000000002f2f9c	mov	w1, #0x1
00000000002f2fa0	bl	__ZN18CDChemicalProperty27GetRAtomFromExpandedResidueERK6CDAtomi
00000000002f2fa4	mov	x1, x0
00000000002f2fa8	cbz	x1, 0x2f30d8
00000000002f2fac	mov	x0, x23
00000000002f2fb0	bl	__ZNK13SequenceGraph14GetNodeForAtomERK6CDAtom
00000000002f2fb4	mov	x2, x0
00000000002f2fb8	cbz	x0, 0x2f2fc8
00000000002f2fbc	mov	x0, x20
00000000002f2fc0	mov	x1, x28
00000000002f2fc4	bl	__ZN31SequenceGraphRegularGridAdaptor32FlipExpandedBranchedNodeUpOrDownEbRKN13SequenceGraph4NodeE
00000000002f2fc8	mov	x0, x25
00000000002f2fcc	bl	__ZN13SequenceGraph22IsExpandedBranchedNodeERKNS_4NodeE
00000000002f2fd0	ldur	x1, [x29, #-0x58]
00000000002f2fd4	cbz	w0, 0x2f2ff4
00000000002f2fd8	mov	x0, x20
00000000002f2fdc	mov	x2, x25
00000000002f2fe0	mov	x3, x27
00000000002f2fe4	mov	x4, x26
00000000002f2fe8	mov	x5, x28
00000000002f2fec	bl	__ZN31SequenceGraphRegularGridAdaptor29AddExpandedBranchedNodeToGridEPKN13SequenceGraph4NodeES3_iib
00000000002f2ff0	b	0x2f3010
00000000002f2ff4	ldr	x3, [sp, #0x30]
00000000002f2ff8	mov	x0, x20
00000000002f2ffc	mov	x2, x25
00000000002f3000	mov	x4, x27
00000000002f3004	mov	x5, x26
00000000002f3008	mov	x6, x28
00000000002f300c	bl	__ZN31SequenceGraphRegularGridAdaptor23AddContractedNodeToGridEPKN13SequenceGraph4NodeES3_PKNS0_4EdgeEiib
00000000002f3010	mov	x0, x20
00000000002f3014	mov	x1, x28
00000000002f3018	mov	x2, x19
00000000002f301c	mov	x3, x25
00000000002f3020	bl	__ZN31SequenceGraphRegularGridAdaptor34UpdateMaxDepthAndMaxSecondaryDepthEbRNS_16SequenceFragmentEPKN13SequenceGraph4NodeE
00000000002f3024	mov	x0, x20
00000000002f3028	mov	x1, x19
00000000002f302c	mov	x2, x25
00000000002f3030	bl	__ZN31SequenceGraphRegularGridAdaptor25BuildGridSequenceFromNodeERNS_16SequenceFragmentEPKN13SequenceGraph4NodeE
00000000002f3034	add	x22, x22, #0x8
00000000002f3038	cmp	x22, x21
00000000002f303c	b.ne	0x2f2e04
00000000002f3040	ldr	x22, [sp, #0x50]
00000000002f3044	cbz	x22, 0x2f3054
00000000002f3048	str	x22, [sp, #0x58]
00000000002f304c	mov	x0, x22
00000000002f3050	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002f3054	ldp	x29, x30, [sp, #0xc0]
00000000002f3058	ldp	x20, x19, [sp, #0xb0]
00000000002f305c	ldp	x22, x21, [sp, #0xa0]
00000000002f3060	ldp	x24, x23, [sp, #0x90]
00000000002f3064	ldp	x26, x25, [sp, #0x80]
00000000002f3068	ldp	x28, x27, [sp, #0x70]
00000000002f306c	add	sp, sp, #0xd0
00000000002f3070	ret
00000000002f3074	mov	w0, #0x20
00000000002f3078	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
00000000002f307c	mov	x20, x0
00000000002f3080	adrp	x1, 825 ; 0x62c000
00000000002f3084	add	x1, x1, #0x31b ; literal pool for: "refNode"
00000000002f3088	add	x0, sp, #0x50
00000000002f308c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002f3090	adrp	x1, 825 ; 0x62c000
00000000002f3094	add	x1, x1, #0x135 ; literal pool for: "/Users/jenkins/workspace/DSK/develop/ChemDrawMac/source/ChemDraw/DLLs/ChemDrawBase/X-Platform/SequenceGraphRegularGridAdaptor.cpp"
00000000002f3098	add	x0, sp, #0x38
00000000002f309c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002f30a0	mov	w21, #0x1
00000000002f30a4	add	x1, sp, #0x50
00000000002f30a8	add	x2, sp, #0x38
00000000002f30ac	mov	x0, x20
00000000002f30b0	mov	w3, #0x5b5
00000000002f30b4	bl	0x574060 ; symbol stub for: __ZN22InternalErrorExceptionC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_i
00000000002f30b8	mov	w21, #0x0
00000000002f30bc	adrp	x1, 903 ; 0x67a000
00000000002f30c0	ldr	x1, [x1, #0x878] ; literal pool symbol address: __ZTI22InternalErrorException
00000000002f30c4	adrp	x2, 902 ; 0x679000
00000000002f30c8	ldr	x2, [x2, #0x3a0] ; literal pool symbol address: __ZN22InternalErrorExceptionD1Ev
00000000002f30cc	mov	x0, x20
00000000002f30d0	bl	0x575a58 ; symbol stub for: ___cxa_throw
00000000002f30d4	b	0x2f3138
00000000002f30d8	mov	w0, #0x20
00000000002f30dc	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
00000000002f30e0	mov	x20, x0
00000000002f30e4	adrp	x1, 825 ; 0x62c000
00000000002f30e8	add	x1, x1, #0x323 ; literal pool for: "r1Atom"
00000000002f30ec	add	x0, sp, #0x38
00000000002f30f0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002f30f4	adrp	x1, 825 ; 0x62c000
00000000002f30f8	add	x1, x1, #0x135 ; literal pool for: "/Users/jenkins/workspace/DSK/develop/ChemDrawMac/source/ChemDraw/DLLs/ChemDrawBase/X-Platform/SequenceGraphRegularGridAdaptor.cpp"
00000000002f30fc	add	x0, sp, #0x18
00000000002f3100	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002f3104	mov	w21, #0x1
00000000002f3108	add	x1, sp, #0x38
00000000002f310c	add	x2, sp, #0x18
00000000002f3110	mov	x0, x20
00000000002f3114	mov	w3, #0x5eb
; ... (truncated 71 instructions)
```

### `SequenceGraphRegularGridAdaptor::FlipExpandedBranchedNodeUpOrDown(bool, SequenceGraph::Node const&)`

- **符号原名**：`__ZN31SequenceGraphRegularGridAdaptor32FlipExpandedBranchedNodeUpOrDownEbRKN13SequenceGraph4NodeE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：287 行

```asm
00000000002f0fbc	sub	sp, sp, #0x140
00000000002f0fc0	stp	x24, x23, [sp, #0x100]
00000000002f0fc4	stp	x22, x21, [sp, #0x110]
00000000002f0fc8	stp	x20, x19, [sp, #0x120]
00000000002f0fcc	stp	x29, x30, [sp, #0x130]
00000000002f0fd0	add	x29, sp, #0x130
00000000002f0fd4	mov	x19, x2
00000000002f0fd8	mov	x20, x1
00000000002f0fdc	mov	x21, x0
00000000002f0fe0	ldr	x0, [x2, #0x8]
00000000002f0fe4	bl	__ZNK6CDAtom18GetExpandedResidueEv
00000000002f0fe8	cbz	x0, 0x2f131c
00000000002f0fec	ldr	x0, [x19, #0x8]
00000000002f0ff0	bl	__ZNK6CDAtom18GetExpandedResidueEv
00000000002f0ff4	sub	x8, x29, #0x48
00000000002f0ff8	bl	__ZN22ExpandedRNABaseCleaner39GetHydrogenBondedAtomsInExpandedResidueERK18CDChemicalProperty
00000000002f0ffc	ldr	w8, [x19]
00000000002f1000	cmp	w8, #0x7
00000000002f1004	b.ne	0x2f1014
00000000002f1008	ldp	x0, x8, [x29, #-0x48]
00000000002f100c	cmp	x0, x8
00000000002f1010	b.ne	0x2f12f8
00000000002f1014	ldr	x0, [x19, #0x8]
00000000002f1018	sub	x8, x29, #0x70
00000000002f101c	bl	__ZN14SequenceHelper26GetBoundsOfExpandedResidueERK6CDAtom
00000000002f1020	ldur	q1, [x29, #-0x70]
00000000002f1024	ldur	q0, [x29, #-0x60]
00000000002f1028	stp	q0, q1, [sp]
00000000002f102c	ldr	x0, [x19, #0x8]
00000000002f1030	bl	__ZNK6CDAtom18GetExpandedResidueEv
00000000002f1034	ldr	x8, [x21, #0xb8]
00000000002f1038	ldr	x8, [x8, #0x8]
00000000002f103c	str	x8, [sp, #0x90]
00000000002f1040	cbz	x8, 0x2f1108
00000000002f1044	mov	x22, x0
00000000002f1048	add	x0, x0, #0x10
00000000002f104c	add	x1, sp, #0x90
00000000002f1050	bl	__ZNKSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE4findIPKS1_EENS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEERKT_
00000000002f1054	add	x8, x22, #0x18
00000000002f1058	cmp	x8, x0
00000000002f105c	b.eq	0x2f1108
00000000002f1060	ldr	x20, [x19, #0x8]
00000000002f1064	mov	x0, x20
00000000002f1068	bl	__ZNK6CDAtom18GetExpandedResidueEv
00000000002f106c	mov	w1, #0x1
00000000002f1070	bl	__ZNK18CDChemicalProperty15GetExternalBondEj
00000000002f1074	mov	x22, x0
00000000002f1078	ldr	x0, [x19, #0x8]
00000000002f107c	bl	__ZNK6CDAtom18GetExpandedResidueEv
00000000002f1080	mov	w1, #0x2
00000000002f1084	bl	__ZNK18CDChemicalProperty15GetExternalBondEj
00000000002f1088	mov	x23, x0
00000000002f108c	add	x21, x21, #0x28
00000000002f1090	mov	x0, x21
00000000002f1094	mov	x1, x22
00000000002f1098	bl	__ZNK13SequenceGraph14GetEdgeForBondERK6CDBond
00000000002f109c	mov	x22, x0
00000000002f10a0	mov	x0, x21
00000000002f10a4	mov	x1, x23
00000000002f10a8	bl	__ZNK13SequenceGraph14GetEdgeForBondERK6CDBond
00000000002f10ac	mov	x21, x0
00000000002f10b0	cbz	x22, 0x2f10d0
00000000002f10b4	mov	x0, x22
00000000002f10b8	bl	__ZN13SequenceGraph14IsBranchedEdgeERKNS_4EdgeE
00000000002f10bc	cbz	w0, 0x2f10d0
00000000002f10c0	ldr	x0, [x19, #0x8]
00000000002f10c4	mov	w1, #0x1
00000000002f10c8	bl	__ZN18CDChemicalProperty27GetRAtomFromExpandedResidueERK6CDAtomi
00000000002f10cc	mov	x20, x0
00000000002f10d0	cbz	x21, 0x2f10f0
00000000002f10d4	mov	x0, x21
00000000002f10d8	bl	__ZN13SequenceGraph14IsBranchedEdgeERKNS_4EdgeE
00000000002f10dc	cbz	w0, 0x2f10f0
00000000002f10e0	ldr	x0, [x19, #0x8]
00000000002f10e4	mov	w1, #0x2
00000000002f10e8	bl	__ZN18CDChemicalProperty27GetRAtomFromExpandedResidueERK6CDAtomi
00000000002f10ec	mov	x20, x0
00000000002f10f0	ldr	x8, [x20]
00000000002f10f4	ldr	x9, [x8, #0x1f8]
00000000002f10f8	add	x8, sp, #0x90
00000000002f10fc	mov	x0, x20
00000000002f1100	blr	x9
00000000002f1104	b	0x2f1120
00000000002f1108	cbz	w20, 0x2f1144
00000000002f110c	ldr	x0, [x19, #0x8]
00000000002f1110	ldr	x8, [x0]
00000000002f1114	ldr	x9, [x8, #0x1f8]
00000000002f1118	add	x8, sp, #0x90
00000000002f111c	blr	x9
00000000002f1120	ldr	d0, [sp, #0x98]
00000000002f1124	ldur	d1, [x29, #-0x70]
00000000002f1128	ldur	d2, [x29, #-0x60]
00000000002f112c	fadd	d1, d1, d2
00000000002f1130	fmov	d2, #0.50000000
00000000002f1134	fmul	d1, d1, d2
00000000002f1138	fcmp	d0, d1
00000000002f113c	b.mi	0x2f1178
00000000002f1140	b	0x2f12f4
00000000002f1144	ldr	x0, [x19, #0x8]
00000000002f1148	ldr	x8, [x0]
00000000002f114c	ldr	x9, [x8, #0x1f8]
00000000002f1150	add	x8, sp, #0x90
00000000002f1154	blr	x9
00000000002f1158	ldr	d0, [sp, #0x98]
00000000002f115c	ldur	d1, [x29, #-0x70]
00000000002f1160	ldur	d2, [x29, #-0x60]
00000000002f1164	fadd	d1, d1, d2
00000000002f1168	fmov	d2, #0.50000000
00000000002f116c	fmul	d1, d1, d2
00000000002f1170	fcmp	d0, d1
00000000002f1174	b.le	0x2f12f4
00000000002f1178	ldp	q1, q0, [sp]
00000000002f117c	fadd.2d	v0, v0, v1
00000000002f1180	fmov.2d	v1, #0.50000000
00000000002f1184	fmul.2d	v2, v0, v1
00000000002f1188	mov	d0, v2[1]
00000000002f118c	movi	d1, #0000000000000000
00000000002f1190	fsub	d0, d1, d0
00000000002f1194	str	q2, [sp, #0x10]
00000000002f1198	fsub	d1, d1, d2
00000000002f119c	adrp	x8, 666 ; 0x58b000
00000000002f11a0	ldr	q2, [x8, #0xee0]
00000000002f11a4	adrp	x8, 666 ; 0x58b000
00000000002f11a8	ldr	q3, [x8, #0xef0]
00000000002f11ac	stp	q2, q3, [sp, #0x90]
00000000002f11b0	adrp	x8, 676 ; 0x595000
00000000002f11b4	ldr	d2, [x8, #0xe20]
00000000002f11b8	fmul	d2, d1, d2
00000000002f11bc	fsub	d2, d2, d0
00000000002f11c0	adrp	x8, 676 ; 0x595000
00000000002f11c4	ldr	d3, [x8, #0xe28]
00000000002f11c8	fmul	d0, d0, d3
00000000002f11cc	fsub	d0, d0, d1
00000000002f11d0	stp	d2, d0, [sp, #0xb0]
00000000002f11d4	add	x8, sp, #0x78
00000000002f11d8	add	x20, x8, #0x8
00000000002f11dc	stp	xzr, xzr, [sp, #0x80]
00000000002f11e0	str	x20, [sp, #0x78]
00000000002f11e4	ldr	x0, [x19, #0x8]
00000000002f11e8	bl	__ZNK6CDAtom18GetExpandedResidueEv
00000000002f11ec	add	x1, x0, #0x10
00000000002f11f0	add	x0, sp, #0x78
00000000002f11f4	bl	__ZN11CDObjectSetI6CDAtomE5UnionERKS_I8CDObjectE
00000000002f11f8	ldr	x21, [sp, #0x78]
00000000002f11fc	cmp	x21, x20
00000000002f1200	b.eq	0x2f1250
00000000002f1204	ldr	x0, [x21, #0x20]
00000000002f1208	ldr	x8, [x0]
00000000002f120c	ldr	x8, [x8, #0x2e0]
00000000002f1210	add	x1, sp, #0x90
00000000002f1214	blr	x8
00000000002f1218	ldr	x9, [x21, #0x8]
00000000002f121c	cbz	x9, 0x2f1230
00000000002f1220	mov	x8, x9
00000000002f1224	ldr	x9, [x9]
00000000002f1228	cbnz	x9, 0x2f1220
00000000002f122c	b	0x2f1244
00000000002f1230	ldr	x8, [x21, #0x10]
00000000002f1234	ldr	x9, [x8]
00000000002f1238	cmp	x9, x21
00000000002f123c	mov	x21, x8
00000000002f1240	b.ne	0x2f1230
00000000002f1244	mov	x21, x8
00000000002f1248	cmp	x8, x20
00000000002f124c	b.ne	0x2f1204
00000000002f1250	mov	x8, #0x3ff0000000000000
00000000002f1254	stp	x8, xzr, [sp, #0x48]
00000000002f1258	stp	xzr, x8, [sp, #0x58]
00000000002f125c	ldr	x0, [x19, #0x8]
00000000002f1260	add	x8, sp, #0x20
00000000002f1264	bl	__ZN14SequenceHelper26GetBoundsOfExpandedResidueERK6CDAtom
00000000002f1268	ldp	q0, q1, [sp, #0x20]
00000000002f126c	fadd.2d	v0, v0, v1
00000000002f1270	fmov.2d	v1, #-0.50000000
00000000002f1274	fmul.2d	v0, v0, v1
00000000002f1278	ldr	q1, [sp, #0x10]
00000000002f127c	fadd.2d	v0, v1, v0
00000000002f1280	movi.2d	v1, #0000000000000000
00000000002f1284	fadd.2d	v0, v0, v1
00000000002f1288	ext.16b	v0, v0, v0, #0x8
00000000002f128c	stur	q0, [sp, #0x68]
00000000002f1290	ldr	x19, [sp, #0x78]
00000000002f1294	cmp	x19, x20
00000000002f1298	b.eq	0x2f12e8
00000000002f129c	ldr	x0, [x19, #0x20]
00000000002f12a0	ldr	x8, [x0]
00000000002f12a4	ldr	x8, [x8, #0x2e0]
00000000002f12a8	add	x1, sp, #0x48
00000000002f12ac	blr	x8
00000000002f12b0	ldr	x9, [x19, #0x8]
00000000002f12b4	cbz	x9, 0x2f12c8
00000000002f12b8	mov	x8, x9
00000000002f12bc	ldr	x9, [x9]
00000000002f12c0	cbnz	x9, 0x2f12b8
00000000002f12c4	b	0x2f12dc
00000000002f12c8	ldr	x8, [x19, #0x10]
00000000002f12cc	ldr	x9, [x8]
00000000002f12d0	cmp	x9, x19
00000000002f12d4	mov	x19, x8
00000000002f12d8	b.ne	0x2f12c8
00000000002f12dc	mov	x19, x8
00000000002f12e0	cmp	x8, x20
00000000002f12e4	b.ne	0x2f129c
00000000002f12e8	ldr	x1, [sp, #0x80]
00000000002f12ec	add	x0, sp, #0x78
00000000002f12f0	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000002f12f4	ldur	x0, [x29, #-0x48]
00000000002f12f8	cbz	x0, 0x2f1304
00000000002f12fc	stur	x0, [x29, #-0x40]
00000000002f1300	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002f1304	ldp	x29, x30, [sp, #0x130]
00000000002f1308	ldp	x20, x19, [sp, #0x120]
00000000002f130c	ldp	x22, x21, [sp, #0x110]
00000000002f1310	ldp	x24, x23, [sp, #0x100]
00000000002f1314	add	sp, sp, #0x140
00000000002f1318	ret
00000000002f131c	mov	w0, #0x20
00000000002f1320	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
00000000002f1324	mov	x20, x0
00000000002f1328	adrp	x1, 827 ; 0x62c000
00000000002f132c	add	x1, x1, #0x214 ; literal pool for: "node.GetCDAtom()->IsInExpandedResidue()"
00000000002f1330	add	x0, sp, #0x90
00000000002f1334	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002f1338	adrp	x1, 827 ; 0x62c000
00000000002f133c	add	x1, x1, #0x135 ; literal pool for: "/Users/jenkins/workspace/DSK/develop/ChemDrawMac/source/ChemDraw/DLLs/ChemDrawBase/X-Platform/SequenceGraphRegularGridAdaptor.cpp"
00000000002f1340	add	x0, sp, #0x48
00000000002f1344	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002f1348	mov	w21, #0x1
00000000002f134c	add	x1, sp, #0x90
00000000002f1350	add	x2, sp, #0x48
00000000002f1354	mov	x0, x20
00000000002f1358	mov	w3, #0x36b
00000000002f135c	bl	0x574060 ; symbol stub for: __ZN22InternalErrorExceptionC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_i
00000000002f1360	mov	w21, #0x0
00000000002f1364	adrp	x1, 905 ; 0x67a000
00000000002f1368	ldr	x1, [x1, #0x878] ; literal pool symbol address: __ZTI22InternalErrorException
00000000002f136c	adrp	x2, 904 ; 0x679000
00000000002f1370	ldr	x2, [x2, #0x3a0] ; literal pool symbol address: __ZN22InternalErrorExceptionD1Ev
00000000002f1374	mov	x0, x20
00000000002f1378	bl	0x575a58 ; symbol stub for: ___cxa_throw
00000000002f137c	brk	#0x1
00000000002f1380	b	0x2f1404
00000000002f1384	b	0x2f1404
00000000002f1388	mov	x19, x0
00000000002f138c	ldrsb	w8, [sp, #0x5f]
00000000002f1390	tbz	w8, #0x1f, 0x2f139c
00000000002f1394	ldr	x0, [sp, #0x48]
00000000002f1398	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002f139c	ldrsb	w8, [sp, #0xa7]
00000000002f13a0	tbz	w8, #0x1f, 0x2f13b4
; ... (truncated 37 instructions)
```

### `SequenceGraphRegularGridAdaptor::AddExpandedBackboneNodeToGrid(SequenceGraph::Node const*, SequenceGraph::Node const*, int, int)`

- **符号原名**：`__ZN31SequenceGraphRegularGridAdaptor29AddExpandedBackboneNodeToGridEPKN13SequenceGraph4NodeES3_ii`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：264 行

```asm
00000000002f1e48	sub	sp, sp, #0xe0
00000000002f1e4c	stp	x24, x23, [sp, #0xa0]
00000000002f1e50	stp	x22, x21, [sp, #0xb0]
00000000002f1e54	stp	x20, x19, [sp, #0xc0]
00000000002f1e58	stp	x29, x30, [sp, #0xd0]
00000000002f1e5c	add	x29, sp, #0xd0
00000000002f1e60	mov	x22, x4
00000000002f1e64	mov	x21, x3
00000000002f1e68	mov	x20, x2
00000000002f1e6c	mov	x24, x1
00000000002f1e70	mov	x19, x0
00000000002f1e74	bl	__ZN31SequenceGraphRegularGridAdaptor24GetGridNodeFromGraphNodeERKN13SequenceGraph4NodeE
00000000002f1e78	mov	x23, x0
00000000002f1e7c	stp	xzr, xzr, [x29, #-0x58]
00000000002f1e80	stur	wzr, [x29, #-0x40]
00000000002f1e84	stur	xzr, [x29, #-0x48]
00000000002f1e88	sub	x2, x29, #0x58
00000000002f1e8c	mov	x0, x19
00000000002f1e90	mov	x1, x20
00000000002f1e94	bl	__ZN31SequenceGraphRegularGridAdaptor25SetGridNodeWidthAndHeightEPKN13SequenceGraph4NodeERN20cceLayoutRegularGrid4NodeE
00000000002f1e98	mov	x0, x24
00000000002f1e9c	bl	__ZN13SequenceGraph22IsExpandedBackboneNodeERKNS_4NodeE
00000000002f1ea0	cbz	w0, 0x2f1f30
00000000002f1ea4	ldr	x0, [x24, #0x8]
00000000002f1ea8	bl	__ZNK6CDAtom18GetExpandedResidueEv
00000000002f1eac	mov	w1, #0x2
00000000002f1eb0	bl	__ZNK18CDChemicalProperty15GetExternalBondEj
00000000002f1eb4	mov	x24, x0
00000000002f1eb8	ldr	x0, [x20, #0x8]
00000000002f1ebc	bl	__ZNK6CDAtom18GetExpandedResidueEv
00000000002f1ec0	mov	w1, #0x1
00000000002f1ec4	bl	__ZNK18CDChemicalProperty15GetExternalBondEj
00000000002f1ec8	cmp	x24, x0
00000000002f1ecc	b.ne	0x2f2130
00000000002f1ed0	ldur	d0, [x29, #-0x50]
00000000002f1ed4	fmov	d1, #0.50000000
00000000002f1ed8	fmul	d0, d0, d1
00000000002f1edc	ldr	d2, [x23, #0x8]
00000000002f1ee0	fmul	d1, d2, d1
00000000002f1ee4	fadd	d0, d0, d1
00000000002f1ee8	frintp	d1, d0
00000000002f1eec	ldr	d0, [x19, #0x180]
00000000002f1ef0	adrp	x8, 676 ; 0x595000
00000000002f1ef4	ldr	d2, [x8, #0xe30]
00000000002f1ef8	fmul	d2, d0, d2
00000000002f1efc	fadd	d1, d2, d1
00000000002f1f00	fcvtzs	w8, d1
00000000002f1f04	add	w22, w8, w22
00000000002f1f08	ldr	w8, [x20]
00000000002f1f0c	cmp	w8, #0x8
00000000002f1f10	b.ne	0x2f1f84
00000000002f1f14	adrp	x8, 676 ; 0x595000
00000000002f1f18	ldr	d1, [x8, #0xe40]
00000000002f1f1c	fmul	d0, d0, d1
00000000002f1f20	scvtf	d1, w22
00000000002f1f24	fadd	d0, d0, d1
00000000002f1f28	fcvtzs	w22, d0
00000000002f1f2c	b	0x2f1f84
00000000002f1f30	ldr	w8, [x24]
00000000002f1f34	cmp	w8, #0xa
00000000002f1f38	mov	x8, #0x4089000000000000
00000000002f1f3c	fmov	d0, x8
00000000002f1f40	adrp	x8, 676 ; 0x595000
00000000002f1f44	ldr	d1, [x8, #0xe30]
00000000002f1f48	fcsel	d0, d1, d0, eq
00000000002f1f4c	ldur	d1, [x29, #-0x50]
00000000002f1f50	ldr	d2, [x19, #0x180]
00000000002f1f54	fmul	d0, d2, d0
00000000002f1f58	fadd	d0, d1, d0
00000000002f1f5c	fcvtzs	w8, d0
00000000002f1f60	cmp	w8, #0x0
00000000002f1f64	cinc	w8, w8, lt
00000000002f1f68	add	w8, w22, w8, asr #1
00000000002f1f6c	scvtf	d0, w8
00000000002f1f70	adrp	x8, 676 ; 0x595000
00000000002f1f74	ldr	d1, [x8, #0xe38]
00000000002f1f78	fmul	d1, d2, d1
00000000002f1f7c	fadd	d0, d1, d0
00000000002f1f80	fcvtps	w22, d0
00000000002f1f84	sub	x24, x29, #0x58
00000000002f1f88	ldr	x1, [x20, #0x8]
00000000002f1f8c	mov	x0, x19
00000000002f1f90	bl	__ZN31SequenceGraphRegularGridAdaptor41AddNodesOfExpandedResidueToTraversedNodesEPK6CDAtom
00000000002f1f94	add	x23, x19, #0x10
00000000002f1f98	sub	x1, x29, #0x58
00000000002f1f9c	mov	x0, x23
00000000002f1fa0	mov	x2, x21
00000000002f1fa4	mov	x3, x22
00000000002f1fa8	bl	0x573f4c ; symbol stub for: __ZN20cceLayoutRegularGrid16SetNodesPositionERNS_4NodeEii
00000000002f1fac	sub	x2, x29, #0x58
00000000002f1fb0	mov	x0, x19
00000000002f1fb4	mov	x1, x20
00000000002f1fb8	bl	__ZN31SequenceGraphRegularGridAdaptor25SetGridNodeWidthAndHeightEPKN13SequenceGraph4NodeERN20cceLayoutRegularGrid4NodeE
00000000002f1fbc	sub	x1, x29, #0x58
00000000002f1fc0	mov	x0, x23
00000000002f1fc4	bl	0x573f40 ; symbol stub for: __ZN20cceLayoutRegularGrid11AddGridNodeERKNS_4NodeE
00000000002f1fc8	ldr	x0, [x20, #0x8]
00000000002f1fcc	mov	w1, #0x1
00000000002f1fd0	bl	__ZN18CDChemicalProperty27GetRAtomFromExpandedResidueERK6CDAtomi
00000000002f1fd4	cbz	x0, 0x2f2040
00000000002f1fd8	mov	x21, x0
00000000002f1fdc	add	x20, x19, #0x28
00000000002f1fe0	mov	x0, x20
00000000002f1fe4	mov	x1, x21
00000000002f1fe8	bl	__ZNK13SequenceGraph14GetNodeForAtomERK6CDAtom
00000000002f1fec	cbz	x0, 0x2f20cc
00000000002f1ff0	mov	x0, x20
00000000002f1ff4	mov	x1, x21
00000000002f1ff8	bl	__ZNK13SequenceGraph14GetNodeForAtomERK6CDAtom
00000000002f1ffc	ldur	q0, [x29, #-0x58]
00000000002f2000	ldr	q1, [x24, #0x10]
00000000002f2004	stp	q0, q1, [sp, #0x20]
00000000002f2008	str	x0, [sp, #0x48]
00000000002f200c	add	x0, x19, #0xf0
00000000002f2010	add	x8, sp, #0x48
00000000002f2014	str	x8, [sp, #0x60]
00000000002f2018	adrp	x2, 904 ; 0x67a000
00000000002f201c	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000002f2020	add	x1, sp, #0x48
00000000002f2024	add	x3, sp, #0x60
00000000002f2028	sub	x4, x29, #0x38
00000000002f202c	bl	__ZNSt3__16__treeINS_12__value_typeIPKN13SequenceGraph4NodeEN20cceLayoutRegularGrid4NodeEEENS_19__map_value_compareIS5_S8_NS_4lessIS5_EELb1EEENS_9allocatorIS8_EEE25__emplace_unique_key_argsIS5_JRKNS_21piecewise_construct_tENS_5tupleIJRKS5_EEENSK_IJEEEEEENS_4pairINS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
00000000002f2030	ldr	q0, [sp, #0x20]
00000000002f2034	stur	q0, [x0, #0x28]
00000000002f2038	ldur	q0, [sp, #0x2c]
00000000002f203c	b	0x2f20b0
00000000002f2040	ldr	x0, [x20, #0x8]
00000000002f2044	mov	w1, #0x2
00000000002f2048	bl	__ZN18CDChemicalProperty27GetRAtomFromExpandedResidueERK6CDAtomi
00000000002f204c	mov	x20, x0
00000000002f2050	add	x21, x19, #0x28
00000000002f2054	mov	x0, x21
00000000002f2058	mov	x1, x20
00000000002f205c	bl	__ZNK13SequenceGraph14GetNodeForAtomERK6CDAtom
00000000002f2060	cbz	x0, 0x2f2194
00000000002f2064	mov	x0, x21
00000000002f2068	mov	x1, x20
00000000002f206c	bl	__ZNK13SequenceGraph14GetNodeForAtomERK6CDAtom
00000000002f2070	ldur	q0, [x29, #-0x58]
00000000002f2074	ldr	q1, [x24, #0x10]
00000000002f2078	stp	q0, q1, [sp]
00000000002f207c	str	x0, [sp, #0x48]
00000000002f2080	add	x0, x19, #0xf0
00000000002f2084	add	x8, sp, #0x48
00000000002f2088	str	x8, [sp, #0x60]
00000000002f208c	adrp	x2, 904 ; 0x67a000
00000000002f2090	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000002f2094	add	x1, sp, #0x48
00000000002f2098	add	x3, sp, #0x60
00000000002f209c	sub	x4, x29, #0x38
00000000002f20a0	bl	__ZNSt3__16__treeINS_12__value_typeIPKN13SequenceGraph4NodeEN20cceLayoutRegularGrid4NodeEEENS_19__map_value_compareIS5_S8_NS_4lessIS5_EELb1EEENS_9allocatorIS8_EEE25__emplace_unique_key_argsIS5_JRKNS_21piecewise_construct_tENS_5tupleIJRKS5_EEENSK_IJEEEEEENS_4pairINS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
00000000002f20a4	ldr	q0, [sp]
00000000002f20a8	stur	q0, [x0, #0x28]
00000000002f20ac	ldur	q0, [sp, #0xc]
00000000002f20b0	stur	q0, [x0, #0x34]
00000000002f20b4	ldp	x29, x30, [sp, #0xd0]
00000000002f20b8	ldp	x20, x19, [sp, #0xc0]
00000000002f20bc	ldp	x22, x21, [sp, #0xb0]
00000000002f20c0	ldp	x24, x23, [sp, #0xa0]
00000000002f20c4	add	sp, sp, #0xe0
00000000002f20c8	ret
00000000002f20cc	mov	w0, #0x20
00000000002f20d0	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
00000000002f20d4	mov	x19, x0
00000000002f20d8	adrp	x1, 826 ; 0x62c000
00000000002f20dc	add	x1, x1, #0x2d4 ; literal pool for: "graph.GetNodeForAtom(*r1Atom)"
00000000002f20e0	add	x0, sp, #0x60
00000000002f20e4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002f20e8	adrp	x1, 826 ; 0x62c000
00000000002f20ec	add	x1, x1, #0x135 ; literal pool for: "/Users/jenkins/workspace/DSK/develop/ChemDrawMac/source/ChemDraw/DLLs/ChemDrawBase/X-Platform/SequenceGraphRegularGridAdaptor.cpp"
00000000002f20f0	add	x0, sp, #0x48
00000000002f20f4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002f20f8	mov	w21, #0x1
00000000002f20fc	add	x1, sp, #0x60
00000000002f2100	add	x2, sp, #0x48
00000000002f2104	mov	x0, x19
00000000002f2108	mov	w3, #0x4e9
00000000002f210c	bl	0x574060 ; symbol stub for: __ZN22InternalErrorExceptionC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_i
00000000002f2110	mov	w21, #0x0
00000000002f2114	adrp	x1, 904 ; 0x67a000
00000000002f2118	ldr	x1, [x1, #0x878] ; literal pool symbol address: __ZTI22InternalErrorException
00000000002f211c	adrp	x2, 903 ; 0x679000
00000000002f2120	ldr	x2, [x2, #0x3a0] ; literal pool symbol address: __ZN22InternalErrorExceptionD1Ev
00000000002f2124	mov	x0, x19
00000000002f2128	bl	0x575a58 ; symbol stub for: ___cxa_throw
00000000002f212c	b	0x2f21f4
00000000002f2130	mov	w0, #0x20
00000000002f2134	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
00000000002f2138	mov	x19, x0
00000000002f213c	adrp	x1, 826 ; 0x62c000
00000000002f2140	add	x1, x1, #0x269 ; literal pool for: "bondBetweenPrevResidueAndCurrentResidue == nextNode->GetCDAtom()->GetExpandedResidue()->GetExternalBond(1)"
00000000002f2144	add	x0, sp, #0x60
00000000002f2148	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002f214c	adrp	x1, 826 ; 0x62c000
00000000002f2150	add	x1, x1, #0x135 ; literal pool for: "/Users/jenkins/workspace/DSK/develop/ChemDrawMac/source/ChemDraw/DLLs/ChemDrawBase/X-Platform/SequenceGraphRegularGridAdaptor.cpp"
00000000002f2154	add	x0, sp, #0x48
00000000002f2158	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002f215c	mov	w21, #0x1
00000000002f2160	add	x1, sp, #0x60
00000000002f2164	add	x2, sp, #0x48
00000000002f2168	mov	x0, x19
00000000002f216c	mov	w3, #0x4cc
00000000002f2170	bl	0x574060 ; symbol stub for: __ZN22InternalErrorExceptionC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_i
00000000002f2174	mov	w21, #0x0
00000000002f2178	adrp	x1, 904 ; 0x67a000
00000000002f217c	ldr	x1, [x1, #0x878] ; literal pool symbol address: __ZTI22InternalErrorException
00000000002f2180	adrp	x2, 903 ; 0x679000
00000000002f2184	ldr	x2, [x2, #0x3a0] ; literal pool symbol address: __ZN22InternalErrorExceptionD1Ev
00000000002f2188	mov	x0, x19
00000000002f218c	bl	0x575a58 ; symbol stub for: ___cxa_throw
00000000002f2190	b	0x2f21f4
00000000002f2194	mov	w0, #0x20
00000000002f2198	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
00000000002f219c	mov	x19, x0
00000000002f21a0	adrp	x1, 826 ; 0x62c000
00000000002f21a4	add	x1, x1, #0x2f2 ; literal pool for: "graph.GetNodeForAtom(*r2Atom)"
00000000002f21a8	add	x0, sp, #0x60
00000000002f21ac	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002f21b0	adrp	x1, 826 ; 0x62c000
00000000002f21b4	add	x1, x1, #0x135 ; literal pool for: "/Users/jenkins/workspace/DSK/develop/ChemDrawMac/source/ChemDraw/DLLs/ChemDrawBase/X-Platform/SequenceGraphRegularGridAdaptor.cpp"
00000000002f21b8	add	x0, sp, #0x48
00000000002f21bc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002f21c0	mov	w21, #0x1
00000000002f21c4	add	x1, sp, #0x60
00000000002f21c8	add	x2, sp, #0x48
00000000002f21cc	mov	x0, x19
00000000002f21d0	mov	w3, #0x4ef
00000000002f21d4	bl	0x574060 ; symbol stub for: __ZN22InternalErrorExceptionC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_i
00000000002f21d8	mov	w21, #0x0
00000000002f21dc	adrp	x1, 904 ; 0x67a000
00000000002f21e0	ldr	x1, [x1, #0x878] ; literal pool symbol address: __ZTI22InternalErrorException
00000000002f21e4	adrp	x2, 903 ; 0x679000
00000000002f21e8	ldr	x2, [x2, #0x3a0] ; literal pool symbol address: __ZN22InternalErrorExceptionD1Ev
00000000002f21ec	mov	x0, x19
00000000002f21f0	bl	0x575a58 ; symbol stub for: ___cxa_throw
00000000002f21f4	brk	#0x1
00000000002f21f8	b	0x2f2208
00000000002f21fc	b	0x2f2234
00000000002f2200	b	0x2f2208
00000000002f2204	b	0x2f2234
00000000002f2208	mov	x20, x0
00000000002f220c	ldrsb	w8, [sp, #0x5f]
00000000002f2210	tbz	w8, #0x1f, 0x2f221c
00000000002f2214	ldr	x0, [sp, #0x48]
00000000002f2218	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002f221c	ldrsb	w8, [sp, #0x77]
00000000002f2220	tbz	w8, #0x1f, 0x2f222c
00000000002f2224	ldr	x0, [sp, #0x60]
00000000002f2228	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002f222c	tbnz	w21, #0x0, 0x2f2258
; ... (truncated 14 instructions)
```

### `SequenceGraphRegularGridAdaptor::AddExpandedBranchedNodeToGrid(SequenceGraph::Node const*, SequenceGraph::Node const*, int, int, bool)`

- **符号原名**：`__ZN31SequenceGraphRegularGridAdaptor29AddExpandedBranchedNodeToGridEPKN13SequenceGraph4NodeES3_iib`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：237 行

```asm
00000000002f2268	sub	sp, sp, #0x140
00000000002f226c	stp	d11, d10, [sp, #0xc0]
00000000002f2270	stp	d9, d8, [sp, #0xd0]
00000000002f2274	stp	x28, x27, [sp, #0xe0]
00000000002f2278	stp	x26, x25, [sp, #0xf0]
00000000002f227c	stp	x24, x23, [sp, #0x100]
00000000002f2280	stp	x22, x21, [sp, #0x110]
00000000002f2284	stp	x20, x19, [sp, #0x120]
00000000002f2288	stp	x29, x30, [sp, #0x130]
00000000002f228c	add	x29, sp, #0x130
00000000002f2290	mov	x23, x5
00000000002f2294	mov	x21, x4
00000000002f2298	str	w3, [sp, #0x8]
00000000002f229c	mov	x19, x2
00000000002f22a0	mov	x24, x1
00000000002f22a4	mov	x20, x0
00000000002f22a8	bl	__ZN31SequenceGraphRegularGridAdaptor24GetGridNodeFromGraphNodeERKN13SequenceGraph4NodeE
00000000002f22ac	mov	x26, x0
00000000002f22b0	stp	xzr, xzr, [sp, #0x70]
00000000002f22b4	str	wzr, [sp, #0x88]
00000000002f22b8	str	xzr, [sp, #0x80]
00000000002f22bc	ldr	x1, [x19, #0x8]
00000000002f22c0	mov	x0, x20
00000000002f22c4	bl	__ZN31SequenceGraphRegularGridAdaptor41AddNodesOfExpandedResidueToTraversedNodesEPK6CDAtom
00000000002f22c8	str	w21, [sp, #0xc]
00000000002f22cc	mov	w8, #0x1
00000000002f22d0	cbz	w23, 0x2f22e8
00000000002f22d4	strb	w8, [x26, #0x19]
00000000002f22d8	add	x8, sp, #0x70
00000000002f22dc	add	x8, x8, #0x1b
00000000002f22e0	fmov	d8, #-1.00000000
00000000002f22e4	b	0x2f22f8
00000000002f22e8	strb	w8, [x26, #0x1b]
00000000002f22ec	add	x8, sp, #0x70
00000000002f22f0	add	x8, x8, #0x19
00000000002f22f4	fmov	d8, #1.00000000
00000000002f22f8	mov	w9, #0x1
00000000002f22fc	strb	w9, [x8]
00000000002f2300	ldr	x0, [x24, #0x8]
00000000002f2304	add	x8, sp, #0x90
00000000002f2308	bl	__ZNK8CDObject19GetCurLogicalBoundsEv
00000000002f230c	ldr	w27, [sp, #0x98]
00000000002f2310	ldr	w28, [sp, #0x90]
00000000002f2314	ldr	x0, [x19, #0x8]
00000000002f2318	bl	__ZNK6CDAtom16GetChemicalBondsEv
00000000002f231c	ldp	x21, x22, [x0]
00000000002f2320	ldr	x0, [x19, #0x8]
00000000002f2324	add	x8, sp, #0x50
00000000002f2328	bl	__ZN14SequenceHelper26GetBoundsOfExpandedResidueERK6CDAtom
00000000002f232c	mov	x0, x19
00000000002f2330	bl	__ZN13SequenceGraph15IsRNABranchNodeERKNS_4NodeE
00000000002f2334	mov	x25, x0
00000000002f2338	mov	x0, x24
00000000002f233c	bl	__ZN13SequenceGraph22IsExpandedBackboneNodeERKNS_4NodeE
00000000002f2340	cbz	w0, 0x2f2408
00000000002f2344	add	x0, x20, #0x28
00000000002f2348	mov	x1, x24
00000000002f234c	mov	x2, x19
00000000002f2350	bl	__ZNK13SequenceGraph25GetSharedEdgeBetweenNodesERKNS_4NodeES2_
00000000002f2354	cbz	x0, 0x2f2558
00000000002f2358	mov	x26, x0
00000000002f235c	ldr	x0, [x24, #0x8]
00000000002f2360	bl	__ZNK6CDAtom18GetExpandedResidueEv
00000000002f2364	ldr	x1, [x26, #0x8]
00000000002f2368	bl	__ZN18CDChemicalProperty15GetInternalAtomERS_R6CDBond
00000000002f236c	mov	x26, x0
00000000002f2370	ldr	x0, [x24, #0x8]
00000000002f2374	mov	w1, #0x3
00000000002f2378	bl	__ZN18CDChemicalProperty27GetRAtomFromExpandedResidueERK6CDAtomi
00000000002f237c	mov	x27, x0
00000000002f2380	add	x8, sp, #0x90
00000000002f2384	mov	x0, x26
00000000002f2388	bl	__ZN14SequenceHelper26GetBoundsOfExpandedResidueERK6CDAtom
00000000002f238c	ldr	d0, [sp, #0xa8]
00000000002f2390	ldr	d1, [sp, #0x98]
00000000002f2394	fsub	d0, d0, d1
00000000002f2398	mov	x0, x26
00000000002f239c	fmov	d1, d0
00000000002f23a0	bl	__ZN12_GLOBAL__N_140GetDepthOfVerticalSliceOfExpandedResidueERK6CDAtomdd
00000000002f23a4	cmp	x27, #0x0
00000000002f23a8	cset	w8, ne
00000000002f23ac	and	w8, w25, w8
00000000002f23b0	cmp	w8, #0x1
00000000002f23b4	b.ne	0x2f2440
00000000002f23b8	cmp	x27, x26
00000000002f23bc	ldr	w27, [sp, #0xc]
00000000002f23c0	b.ne	0x2f2444
00000000002f23c4	ldr	x0, [x19, #0x8]
00000000002f23c8	ldr	x8, [x0]
00000000002f23cc	ldr	x9, [x8, #0x1e0]
00000000002f23d0	add	x8, sp, #0x90
00000000002f23d4	blr	x9
00000000002f23d8	ldr	d0, [sp, #0x98]
00000000002f23dc	ldr	d1, [sp, #0xa8]
00000000002f23e0	fadd	d0, d0, d1
00000000002f23e4	fmov	d1, #0.50000000
00000000002f23e8	fmul	d1, d0, d1
00000000002f23ec	ldr	d0, [sp, #0x58]
00000000002f23f0	ldr	d2, [sp, #0x68]
00000000002f23f4	fsub	d0, d1, d0
00000000002f23f8	fsub	d1, d2, d1
00000000002f23fc	mov	x0, x26
00000000002f2400	bl	__ZN12_GLOBAL__N_140GetDepthOfVerticalSliceOfExpandedResidueERK6CDAtomdd
00000000002f2404	b	0x2f2444
00000000002f2408	sub	x8, x22, x21
00000000002f240c	sub	w9, w27, w28
00000000002f2410	scvtf	d0, w9
00000000002f2414	cmp	x8, #0x8
00000000002f2418	movi	d1, #0000000000000000
00000000002f241c	fcsel	d9, d1, d0, eq
00000000002f2420	mov	x0, x24
00000000002f2424	bl	__ZN13SequenceGraph22IsExpandedBranchedNodeERKNS_4NodeE
00000000002f2428	ldr	w27, [sp, #0xc]
00000000002f242c	cbz	w0, 0x2f244c
00000000002f2430	ldr	d0, [x26, #0x10]
00000000002f2434	fmov	d1, #0.50000000
00000000002f2438	fmul	d9, d0, d1
00000000002f243c	b	0x2f244c
00000000002f2440	ldr	w27, [sp, #0xc]
00000000002f2444	cmp	w23, #0x0
00000000002f2448	fcsel	d9, d1, d0, ne
00000000002f244c	ldr	d0, [x20, #0x180]
00000000002f2450	adrp	x8, 662 ; 0x588000
00000000002f2454	ldr	d1, [x8, #0x570]
00000000002f2458	fmul	d10, d0, d1
00000000002f245c	cbz	w25, 0x2f247c
00000000002f2460	mov	x0, x20
00000000002f2464	mov	x1, x27
00000000002f2468	mov	x2, x24
00000000002f246c	mov	x3, x19
00000000002f2470	bl	__ZNK31SequenceGraphRegularGridAdaptor13AdjustRNABaseEiPKN13SequenceGraph4NodeES3_
00000000002f2474	mov	x27, x0
00000000002f2478	b	0x2f2494
00000000002f247c	ldr	d0, [sp, #0x60]
00000000002f2480	ldr	d1, [sp, #0x50]
00000000002f2484	fsub	d0, d0, d1
00000000002f2488	fmov	d1, #0.50000000
00000000002f248c	fmul	d0, d0, d1
00000000002f2490	fadd	d10, d0, d10
00000000002f2494	fcvtzs	w21, d10
00000000002f2498	mov	x0, x20
00000000002f249c	mov	x1, x23
00000000002f24a0	mov	x2, x19
00000000002f24a4	bl	__ZN31SequenceGraphRegularGridAdaptor32FlipExpandedBranchedNodeUpOrDownEbRKN13SequenceGraph4NodeE
00000000002f24a8	scvtf	d0, w21
00000000002f24ac	fadd	d0, d9, d0
00000000002f24b0	ldr	w8, [sp, #0x8]
00000000002f24b4	scvtf	d1, w8
00000000002f24b8	fmadd	d0, d8, d0, d1
00000000002f24bc	fcvtzs	w2, d0
00000000002f24c0	add	x22, x20, #0x10
00000000002f24c4	add	x1, sp, #0x70
00000000002f24c8	mov	x0, x22
00000000002f24cc	mov	x3, x27
00000000002f24d0	bl	0x573f4c ; symbol stub for: __ZN20cceLayoutRegularGrid16SetNodesPositionERNS_4NodeEii
00000000002f24d4	add	x2, sp, #0x70
00000000002f24d8	mov	x0, x20
00000000002f24dc	mov	x1, x19
00000000002f24e0	bl	__ZN31SequenceGraphRegularGridAdaptor25SetGridNodeWidthAndHeightEPKN13SequenceGraph4NodeERN20cceLayoutRegularGrid4NodeE
00000000002f24e4	add	x1, sp, #0x70
00000000002f24e8	mov	x0, x22
00000000002f24ec	bl	0x573f40 ; symbol stub for: __ZN20cceLayoutRegularGrid11AddGridNodeERKNS_4NodeE
00000000002f24f0	ldp	q0, q1, [sp, #0x70]
00000000002f24f4	stp	q0, q1, [sp, #0x10]
00000000002f24f8	str	x19, [sp, #0x38]
00000000002f24fc	add	x0, x20, #0xf0
00000000002f2500	add	x8, sp, #0x38
00000000002f2504	str	x8, [sp, #0x90]
00000000002f2508	adrp	x2, 904 ; 0x67a000
00000000002f250c	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000002f2510	add	x1, sp, #0x38
00000000002f2514	add	x3, sp, #0x90
00000000002f2518	sub	x4, x29, #0x80
00000000002f251c	bl	__ZNSt3__16__treeINS_12__value_typeIPKN13SequenceGraph4NodeEN20cceLayoutRegularGrid4NodeEEENS_19__map_value_compareIS5_S8_NS_4lessIS5_EELb1EEENS_9allocatorIS8_EEE25__emplace_unique_key_argsIS5_JRKNS_21piecewise_construct_tENS_5tupleIJRKS5_EEENSK_IJEEEEEENS_4pairINS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
00000000002f2520	ldr	q0, [sp, #0x10]
00000000002f2524	stur	q0, [x0, #0x28]
00000000002f2528	ldur	q0, [sp, #0x1c]
00000000002f252c	stur	q0, [x0, #0x34]
00000000002f2530	ldp	x29, x30, [sp, #0x130]
00000000002f2534	ldp	x20, x19, [sp, #0x120]
00000000002f2538	ldp	x22, x21, [sp, #0x110]
00000000002f253c	ldp	x24, x23, [sp, #0x100]
00000000002f2540	ldp	x26, x25, [sp, #0xf0]
00000000002f2544	ldp	x28, x27, [sp, #0xe0]
00000000002f2548	ldp	d9, d8, [sp, #0xd0]
00000000002f254c	ldp	d11, d10, [sp, #0xc0]
00000000002f2550	add	sp, sp, #0x140
00000000002f2554	ret
00000000002f2558	mov	w0, #0x20
00000000002f255c	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
00000000002f2560	mov	x19, x0
00000000002f2564	adrp	x1, 826 ; 0x62c000
00000000002f2568	add	x1, x1, #0x310 ; literal pool for: "sharedEdge"
00000000002f256c	add	x0, sp, #0x90
00000000002f2570	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002f2574	adrp	x1, 826 ; 0x62c000
00000000002f2578	add	x1, x1, #0x135 ; literal pool for: "/Users/jenkins/workspace/DSK/develop/ChemDrawMac/source/ChemDraw/DLLs/ChemDrawBase/X-Platform/SequenceGraphRegularGridAdaptor.cpp"
00000000002f257c	add	x0, sp, #0x38
00000000002f2580	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002f2584	mov	w21, #0x1
00000000002f2588	add	x1, sp, #0x90
00000000002f258c	add	x2, sp, #0x38
00000000002f2590	mov	x0, x19
00000000002f2594	mov	w3, #0x51d
00000000002f2598	bl	0x574060 ; symbol stub for: __ZN22InternalErrorExceptionC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_i
00000000002f259c	mov	w21, #0x0
00000000002f25a0	adrp	x1, 904 ; 0x67a000
00000000002f25a4	ldr	x1, [x1, #0x878] ; literal pool symbol address: __ZTI22InternalErrorException
00000000002f25a8	adrp	x2, 903 ; 0x679000
00000000002f25ac	ldr	x2, [x2, #0x3a0] ; literal pool symbol address: __ZN22InternalErrorExceptionD1Ev
00000000002f25b0	mov	x0, x19
00000000002f25b4	bl	0x575a58 ; symbol stub for: ___cxa_throw
00000000002f25b8	brk	#0x1
00000000002f25bc	mov	x20, x0
00000000002f25c0	ldrsb	w8, [sp, #0x4f]
00000000002f25c4	tbz	w8, #0x1f, 0x2f25d0
00000000002f25c8	ldr	x0, [sp, #0x38]
00000000002f25cc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002f25d0	ldrsb	w8, [sp, #0xa7]
00000000002f25d4	tbz	w8, #0x1f, 0x2f25e8
00000000002f25d8	ldr	x0, [sp, #0x90]
00000000002f25dc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002f25e0	tbnz	w21, #0x0, 0x2f260c
00000000002f25e4	b	0x2f2614
00000000002f25e8	cbnz	w21, 0x2f260c
00000000002f25ec	b	0x2f2614
00000000002f25f0	mov	x20, x0
00000000002f25f4	ldrsb	w8, [sp, #0xa7]
00000000002f25f8	tbz	w8, #0x1f, 0x2f260c
00000000002f25fc	ldr	x0, [sp, #0x90]
00000000002f2600	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002f2604	b	0x2f260c
00000000002f2608	mov	x20, x0
00000000002f260c	mov	x0, x19
00000000002f2610	bl	0x575a10 ; symbol stub for: ___cxa_free_exception
00000000002f2614	mov	x0, x20
00000000002f2618	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `SequenceGraphRegularGridAdaptor::ShouldSkipNode(CDObjectSet<CDAtom> const&, SequenceGraph::Edge const*, SequenceGraph::Node const*)`

- **符号原名**：`__ZN31SequenceGraphRegularGridAdaptor14ShouldSkipNodeERK11CDObjectSetI6CDAtomEPKN13SequenceGraph4EdgeEPKNS5_4NodeE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：228 行

```asm
00000000002f1928	sub	sp, sp, #0xa0
00000000002f192c	stp	x26, x25, [sp, #0x50]
00000000002f1930	stp	x24, x23, [sp, #0x60]
00000000002f1934	stp	x22, x21, [sp, #0x70]
00000000002f1938	stp	x20, x19, [sp, #0x80]
00000000002f193c	stp	x29, x30, [sp, #0x90]
00000000002f1940	add	x29, sp, #0x90
00000000002f1944	mov	x22, x3
00000000002f1948	mov	x20, x2
00000000002f194c	mov	x24, x1
00000000002f1950	mov	x23, x0
00000000002f1954	ldr	x0, [x3, #0x8]
00000000002f1958	mov	x1, x2
00000000002f195c	bl	__ZN12_GLOBAL__N_119GetNextAtomFromEdgeERK6CDAtomPKN13SequenceGraph4EdgeE
00000000002f1960	mov	x26, x0
00000000002f1964	add	x21, x23, #0x28
00000000002f1968	mov	x0, x21
00000000002f196c	mov	x1, x26
00000000002f1970	bl	__ZNK13SequenceGraph14GetNodeForAtomERK6CDAtom
00000000002f1974	mov	w25, #0x1
00000000002f1978	cbz	x20, 0x2f1998
00000000002f197c	cbz	x22, 0x2f1998
00000000002f1980	mov	x19, x0
00000000002f1984	cbz	x0, 0x2f1998
00000000002f1988	ldr	x0, [x20, #0x8]
00000000002f198c	bl	__ZNK6CDBond14IsHydrogenBondEv
00000000002f1990	tbz	w0, #0x0, 0x2f19b8
00000000002f1994	mov	w25, #0x1
00000000002f1998	mov	x0, x25
00000000002f199c	ldp	x29, x30, [sp, #0x90]
00000000002f19a0	ldp	x20, x19, [sp, #0x80]
00000000002f19a4	ldp	x22, x21, [sp, #0x70]
00000000002f19a8	ldp	x24, x23, [sp, #0x60]
00000000002f19ac	ldp	x26, x25, [sp, #0x50]
00000000002f19b0	add	sp, sp, #0xa0
00000000002f19b4	ret
00000000002f19b8	mov	x0, x22
00000000002f19bc	bl	__ZN13SequenceGraph14IsBackboneNodeERKNS_4NodeE
00000000002f19c0	cbz	w0, 0x2f19e8
00000000002f19c4	ldr	x8, [x22, #0x8]
00000000002f19c8	str	x8, [sp, #0x38]
00000000002f19cc	cbz	x8, 0x2f1994
00000000002f19d0	add	x1, sp, #0x38
00000000002f19d4	mov	x0, x24
00000000002f19d8	bl	__ZNKSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE4findIPKS1_EENS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEERKT_
00000000002f19dc	add	x8, x24, #0x8
00000000002f19e0	cmp	x8, x0
00000000002f19e4	b.eq	0x2f1994
00000000002f19e8	mov	x0, x19
00000000002f19ec	bl	__ZN13SequenceGraph14IsBackboneNodeERKNS_4NodeE
00000000002f19f0	cbz	w0, 0x2f1a10
00000000002f19f4	str	x26, [sp, #0x38]
00000000002f19f8	add	x1, sp, #0x38
00000000002f19fc	mov	x0, x24
00000000002f1a00	bl	__ZNKSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE4findIPKS1_EENS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEERKT_
00000000002f1a04	add	x8, x24, #0x8
00000000002f1a08	cmp	x8, x0
00000000002f1a0c	b.eq	0x2f1994
00000000002f1a10	ldr	x8, [x23, #0xe0]
00000000002f1a14	cbz	x8, 0x2f1a34
00000000002f1a18	ldr	x9, [x8, #0x20]
00000000002f1a1c	cmp	x9, x20
00000000002f1a20	b.hi	0x2f1a2c
00000000002f1a24	b.hs	0x2f1994
00000000002f1a28	add	x8, x8, #0x8
00000000002f1a2c	ldr	x8, [x8]
00000000002f1a30	cbnz	x8, 0x2f1a18
00000000002f1a34	ldr	w8, [x20]
00000000002f1a38	cmp	w8, #0x6
00000000002f1a3c	b.eq	0x2f1994
00000000002f1a40	mov	x0, x22
00000000002f1a44	bl	__ZN13SequenceGraph14IsBranchedNodeERKNS_4NodeE
00000000002f1a48	tbnz	w0, #0x0, 0x2f1a58
00000000002f1a4c	mov	x0, x22
00000000002f1a50	bl	__ZN13SequenceGraph15IsRNABranchNodeERKNS_4NodeE
00000000002f1a54	cbz	w0, 0x2f1ac0
00000000002f1a58	mov	x0, x19
00000000002f1a5c	bl	__ZN13SequenceGraph15IsRNABranchNodeERKNS_4NodeE
00000000002f1a60	cbz	w0, 0x2f1ac0
00000000002f1a64	add	x8, sp, #0x38
00000000002f1a68	mov	x0, x21
00000000002f1a6c	mov	x1, x19
00000000002f1a70	bl	__ZNK13SequenceGraph15GetEdgesForNodeERKNS_4NodeE
00000000002f1a74	ldp	x20, x22, [sp, #0x38]
00000000002f1a78	cmp	x20, x22
00000000002f1a7c	b.eq	0x2f1b74
00000000002f1a80	mov	w23, #0x0
00000000002f1a84	ldr	x1, [x20]
00000000002f1a88	ldr	x0, [x19, #0x8]
00000000002f1a8c	bl	__ZN12_GLOBAL__N_119GetNextAtomFromEdgeERK6CDAtomPKN13SequenceGraph4EdgeE
00000000002f1a90	mov	x1, x0
00000000002f1a94	mov	x0, x21
00000000002f1a98	bl	__ZNK13SequenceGraph14GetNodeForAtomERK6CDAtom
00000000002f1a9c	bl	__ZN13SequenceGraph14IsBackboneNodeERKNS_4NodeE
00000000002f1aa0	cmp	w0, #0x0
00000000002f1aa4	csinc	w23, w23, wzr, eq
00000000002f1aa8	add	x20, x20, #0x8
00000000002f1aac	cmp	x20, x22
00000000002f1ab0	b.ne	0x2f1a84
00000000002f1ab4	ldr	x20, [sp, #0x38]
00000000002f1ab8	and	w19, w23, #0x1
00000000002f1abc	b	0x2f1b78
00000000002f1ac0	mov	x0, x19
00000000002f1ac4	bl	__ZN13SequenceGraph15IsRNABranchNodeERKNS_4NodeE
00000000002f1ac8	cbz	w0, 0x2f1bc4
00000000002f1acc	ldr	x0, [x19, #0x8]
00000000002f1ad0	bl	__ZNK6CDAtom18GetExpandedResidueEv
00000000002f1ad4	cbz	x0, 0x2f1b34
00000000002f1ad8	ldr	x0, [x19, #0x8]
00000000002f1adc	bl	__ZNK6CDAtom18GetExpandedResidueEv
00000000002f1ae0	add	x8, sp, #0x38
00000000002f1ae4	bl	__ZNK18CDChemicalProperty16GetExternalBondsEv
00000000002f1ae8	ldp	x1, x21, [sp, #0x40]
00000000002f1aec	add	x0, sp, #0x38
00000000002f1af0	bl	__ZNSt3__16__treeINS_12__value_typeIjP6CDBondEENS_19__map_value_compareIjS4_NS_4lessIjEELb1EEENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
00000000002f1af4	cmp	x21, #0x2
00000000002f1af8	b.lo	0x2f1b34
00000000002f1afc	ldr	x0, [x19, #0x8]
00000000002f1b00	bl	__ZNK6CDAtom18GetExpandedResidueEv
00000000002f1b04	add	x8, sp, #0x38
00000000002f1b08	bl	__ZNK18CDChemicalProperty16GetExternalBondsEv
00000000002f1b0c	ldr	x8, [sp, #0x48]
00000000002f1b10	cbz	x8, 0x2f1bcc
00000000002f1b14	ldp	x8, x1, [sp, #0x38]
00000000002f1b18	ldr	x8, [x8, #0x28]
00000000002f1b1c	ldr	x9, [x20, #0x8]
00000000002f1b20	cmp	x8, x9
00000000002f1b24	cset	w25, ne
00000000002f1b28	add	x0, sp, #0x38
00000000002f1b2c	bl	__ZNSt3__16__treeINS_12__value_typeIjP6CDBondEENS_19__map_value_compareIjS4_NS_4lessIjEELb1EEENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
00000000002f1b30	b	0x2f1998
00000000002f1b34	ldr	x0, [x19, #0x8]
00000000002f1b38	bl	__ZNK6CDAtom18GetExpandedResidueEv
00000000002f1b3c	cbnz	x0, 0x2f1bc4
00000000002f1b40	ldr	x0, [x19, #0x8]
00000000002f1b44	bl	__ZNK6CDAtom16GetChemicalBondsEv
00000000002f1b48	ldp	x9, x8, [x0]
00000000002f1b4c	sub	x8, x8, x9
00000000002f1b50	cmp	x8, #0x9
00000000002f1b54	b.lo	0x2f1bc4
00000000002f1b58	ldr	x0, [x19, #0x8]
00000000002f1b5c	mov	w1, #0x1
00000000002f1b60	bl	__ZNK6CDAtom30GetExternalBondByAttachmentNumEj
00000000002f1b64	cbz	x0, 0x2f1b94
00000000002f1b68	ldr	x8, [x20, #0x8]
00000000002f1b6c	cmp	x0, x8
00000000002f1b70	b	0x2f1b8c
00000000002f1b74	mov	w19, #0x0
00000000002f1b78	cbz	x20, 0x2f1b88
00000000002f1b7c	str	x20, [sp, #0x40]
00000000002f1b80	mov	x0, x20
00000000002f1b84	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002f1b88	cmp	w19, #0x0
00000000002f1b8c	cset	w25, ne
00000000002f1b90	b	0x2f1998
00000000002f1b94	ldr	x8, [x19, #0x8]
00000000002f1b98	ldr	x8, [x8, #0xf8]
00000000002f1b9c	cbz	x8, 0x2f1bc4
00000000002f1ba0	ldr	x0, [x8, #0x1b0]
00000000002f1ba4	cbz	x0, 0x2f1bc4
00000000002f1ba8	bl	__ZN11LabelParser19GetContractedParserEv
00000000002f1bac	cbz	x0, 0x2f1bc4
00000000002f1bb0	ldr	x8, [x0, #0x48]
00000000002f1bb4	ldr	x8, [x8, #0x28]
00000000002f1bb8	ldr	x9, [x20, #0x8]
00000000002f1bbc	cmp	x8, x9
00000000002f1bc0	b	0x2f1b8c
00000000002f1bc4	mov	w25, #0x0
00000000002f1bc8	b	0x2f1998
00000000002f1bcc	mov	w0, #0x20
00000000002f1bd0	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
00000000002f1bd4	mov	x19, x0
00000000002f1bd8	adrp	x1, 827 ; 0x62c000
00000000002f1bdc	add	x1, x1, #0x24d ; literal pool for: "externalBondsMap.size() > 0"
00000000002f1be0	add	x0, sp, #0x20
00000000002f1be4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002f1be8	adrp	x1, 827 ; 0x62c000
00000000002f1bec	add	x1, x1, #0x135 ; literal pool for: "/Users/jenkins/workspace/DSK/develop/ChemDrawMac/source/ChemDraw/DLLs/ChemDrawBase/X-Platform/SequenceGraphRegularGridAdaptor.cpp"
00000000002f1bf0	add	x0, sp, #0x8
00000000002f1bf4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002f1bf8	mov	w21, #0x1
00000000002f1bfc	add	x1, sp, #0x20
00000000002f1c00	add	x2, sp, #0x8
00000000002f1c04	mov	x0, x19
00000000002f1c08	mov	w3, #0x46a
00000000002f1c0c	bl	0x574060 ; symbol stub for: __ZN22InternalErrorExceptionC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_i
00000000002f1c10	mov	w21, #0x0
00000000002f1c14	adrp	x1, 905 ; 0x67a000
00000000002f1c18	ldr	x1, [x1, #0x878] ; literal pool symbol address: __ZTI22InternalErrorException
00000000002f1c1c	adrp	x2, 904 ; 0x679000
00000000002f1c20	ldr	x2, [x2, #0x3a0] ; literal pool symbol address: __ZN22InternalErrorExceptionD1Ev
00000000002f1c24	mov	x0, x19
00000000002f1c28	bl	0x575a58 ; symbol stub for: ___cxa_throw
00000000002f1c2c	brk	#0x1
00000000002f1c30	mov	x20, x0
00000000002f1c34	ldrsb	w8, [sp, #0x1f]
00000000002f1c38	tbz	w8, #0x1f, 0x2f1c44
00000000002f1c3c	ldr	x0, [sp, #0x8]
00000000002f1c40	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002f1c44	ldrsb	w8, [sp, #0x37]
00000000002f1c48	tbz	w8, #0x1f, 0x2f1c5c
00000000002f1c4c	ldr	x0, [sp, #0x20]
00000000002f1c50	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002f1c54	tbnz	w21, #0x0, 0x2f1c80
00000000002f1c58	b	0x2f1c88
00000000002f1c5c	cbnz	w21, 0x2f1c80
00000000002f1c60	b	0x2f1c88
00000000002f1c64	mov	x20, x0
00000000002f1c68	ldrsb	w8, [sp, #0x37]
00000000002f1c6c	tbz	w8, #0x1f, 0x2f1c80
00000000002f1c70	ldr	x0, [sp, #0x20]
00000000002f1c74	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002f1c78	b	0x2f1c80
00000000002f1c7c	mov	x20, x0
00000000002f1c80	mov	x0, x19
00000000002f1c84	bl	0x575a10 ; symbol stub for: ___cxa_free_exception
00000000002f1c88	ldr	x1, [sp, #0x40]
00000000002f1c8c	add	x0, sp, #0x38
00000000002f1c90	bl	__ZNSt3__16__treeINS_12__value_typeIjP6CDBondEENS_19__map_value_compareIjS4_NS_4lessIjEELb1EEENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
00000000002f1c94	b	0x2f1cb0
00000000002f1c98	b	0x2f1c9c
00000000002f1c9c	mov	x20, x0
00000000002f1ca0	ldr	x0, [sp, #0x38]
00000000002f1ca4	cbz	x0, 0x2f1cb0
00000000002f1ca8	str	x0, [sp, #0x40]
00000000002f1cac	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002f1cb0	mov	x0, x20
00000000002f1cb4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `SequenceGraphRegularGridAdaptor::AddContractedNodeToGrid(SequenceGraph::Node const*, SequenceGraph::Node const*, SequenceGraph::Edge const*, int, int, bool)`

- **符号原名**：`__ZN31SequenceGraphRegularGridAdaptor23AddContractedNodeToGridEPKN13SequenceGraph4NodeES3_PKNS0_4EdgeEiib`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：228 行

```asm
00000000002f29a0	sub	sp, sp, #0x110
00000000002f29a4	stp	d11, d10, [sp, #0x90]
00000000002f29a8	stp	d9, d8, [sp, #0xa0]
00000000002f29ac	stp	x28, x27, [sp, #0xb0]
00000000002f29b0	stp	x26, x25, [sp, #0xc0]
00000000002f29b4	stp	x24, x23, [sp, #0xd0]
00000000002f29b8	stp	x22, x21, [sp, #0xe0]
00000000002f29bc	stp	x20, x19, [sp, #0xf0]
00000000002f29c0	stp	x29, x30, [sp, #0x100]
00000000002f29c4	add	x29, sp, #0x100
00000000002f29c8	mov	x24, x6
00000000002f29cc	mov	x21, x5
00000000002f29d0	mov	x22, x4
00000000002f29d4	mov	x26, x3
00000000002f29d8	mov	x19, x2
00000000002f29dc	mov	x23, x1
00000000002f29e0	mov	x20, x0
00000000002f29e4	bl	__ZN31SequenceGraphRegularGridAdaptor24GetGridNodeFromGraphNodeERKN13SequenceGraph4NodeE
00000000002f29e8	stp	xzr, xzr, [sp, #0x48]
00000000002f29ec	str	wzr, [sp, #0x60]
00000000002f29f0	str	xzr, [sp, #0x58]
00000000002f29f4	ldr	w9, [x26]
00000000002f29f8	cmp	w9, #0x5
00000000002f29fc	b.hi	0x2f2ca0
00000000002f2a00	mov	x25, x0
00000000002f2a04	mov	w8, #0x1
00000000002f2a08	lsl	w9, w8, w9
00000000002f2a0c	mov	w10, #0x31
00000000002f2a10	tst	w9, w10
00000000002f2a14	b.eq	0x2f2a60
00000000002f2a18	strb	w8, [x25, #0x1a]
00000000002f2a1c	strb	w8, [sp, #0x60]
00000000002f2a20	mov	x0, x23
00000000002f2a24	bl	__ZN13SequenceGraph22IsExpandedBackboneNodeERKNS_4NodeE
00000000002f2a28	cbz	w0, 0x2f2a84
00000000002f2a2c	ldr	w8, [x19]
00000000002f2a30	cmp	w8, #0xa
00000000002f2a34	cset	w8, eq
00000000002f2a38	adrp	x9, 675 ; 0x595000
00000000002f2a3c	add	x9, x9, #0xe80
00000000002f2a40	ldr	d0, [x9, w8, uxtw #3]
00000000002f2a44	ldr	d1, [x25, #0x8]
00000000002f2a48	fmov	d2, #0.50000000
00000000002f2a4c	fmul	d1, d1, d2
00000000002f2a50	ldr	d2, [x20, #0x180]
00000000002f2a54	fmul	d0, d2, d0
00000000002f2a58	fadd	d0, d1, d0
00000000002f2a5c	b	0x2f2a94
00000000002f2a60	tst	w9, #0xc
00000000002f2a64	b.eq	0x2f2ca0
00000000002f2a68	cbz	w24, 0x2f2aa4
00000000002f2a6c	mov	w8, #0x1
00000000002f2a70	strb	w8, [x25, #0x19]
00000000002f2a74	add	x8, sp, #0x48
00000000002f2a78	add	x8, x8, #0x1b
00000000002f2a7c	mov	w27, #-0x1
00000000002f2a80	b	0x2f2ab4
00000000002f2a84	ldr	d0, [x20, #0x180]
00000000002f2a88	mov	x8, #0x4089000000000000
00000000002f2a8c	fmov	d1, x8
00000000002f2a90	fmul	d0, d0, d1
00000000002f2a94	scvtf	d1, w21
00000000002f2a98	fadd	d0, d0, d1
00000000002f2a9c	fcvtzs	w21, d0
00000000002f2aa0	b	0x2f2ca0
00000000002f2aa4	mov	w27, #0x1
00000000002f2aa8	strb	w27, [x25, #0x1b]
00000000002f2aac	add	x8, sp, #0x48
00000000002f2ab0	add	x8, x8, #0x19
00000000002f2ab4	mov	w9, #0x1
00000000002f2ab8	strb	w9, [x8]
00000000002f2abc	mov	x0, x23
00000000002f2ac0	bl	__ZN13SequenceGraph22IsExpandedBackboneNodeERKNS_4NodeE
00000000002f2ac4	cbz	w0, 0x2f2be0
00000000002f2ac8	ldr	x0, [x23, #0x8]
00000000002f2acc	bl	__ZNK6CDAtom18GetExpandedResidueEv
00000000002f2ad0	ldr	x1, [x26, #0x8]
00000000002f2ad4	bl	__ZN18CDChemicalProperty15GetInternalAtomERS_R6CDBond
00000000002f2ad8	mov	x25, x0
00000000002f2adc	ldr	x0, [x23, #0x8]
00000000002f2ae0	mov	w1, #0x3
00000000002f2ae4	bl	__ZN18CDChemicalProperty27GetRAtomFromExpandedResidueERK6CDAtomi
00000000002f2ae8	mov	x26, x0
00000000002f2aec	add	x8, sp, #0x68
00000000002f2af0	mov	x0, x25
00000000002f2af4	bl	__ZN14SequenceHelper26GetBoundsOfExpandedResidueERK6CDAtom
00000000002f2af8	ldr	d0, [sp, #0x80]
00000000002f2afc	ldr	d1, [sp, #0x70]
00000000002f2b00	fsub	d0, d0, d1
00000000002f2b04	mov	x0, x25
00000000002f2b08	fmov	d1, d0
00000000002f2b0c	bl	__ZN12_GLOBAL__N_140GetDepthOfVerticalSliceOfExpandedResidueERK6CDAtomdd
00000000002f2b10	fmov	d8, d0
00000000002f2b14	fmov	d9, d1
00000000002f2b18	cbz	x26, 0x2f2bbc
00000000002f2b1c	cmp	x26, x25
00000000002f2b20	b.ne	0x2f2bbc
00000000002f2b24	ldr	x0, [x19, #0x8]
00000000002f2b28	ldr	x8, [x0]
00000000002f2b2c	ldr	x9, [x8, #0x1e0]
00000000002f2b30	add	x8, sp, #0x68
00000000002f2b34	blr	x9
00000000002f2b38	ldr	d0, [sp, #0x70]
00000000002f2b3c	ldr	d1, [sp, #0x80]
00000000002f2b40	fadd	d0, d0, d1
00000000002f2b44	fmov	d9, #0.50000000
00000000002f2b48	fmul	d8, d0, d9
00000000002f2b4c	ldr	x0, [x19, #0x8]
00000000002f2b50	ldr	x8, [x0]
00000000002f2b54	ldr	x9, [x8, #0x1e0]
00000000002f2b58	add	x8, sp, #0x28
00000000002f2b5c	blr	x9
00000000002f2b60	ldr	d0, [sp, #0x30]
00000000002f2b64	fsub	d8, d8, d0
00000000002f2b68	ldr	x0, [x19, #0x8]
00000000002f2b6c	ldr	x8, [x0]
00000000002f2b70	ldr	x9, [x8, #0x1e0]
00000000002f2b74	add	x8, sp, #0x68
00000000002f2b78	blr	x9
00000000002f2b7c	ldr	d10, [sp, #0x80]
00000000002f2b80	ldr	x0, [x19, #0x8]
00000000002f2b84	ldr	x8, [x0]
00000000002f2b88	ldr	x9, [x8, #0x1e0]
00000000002f2b8c	add	x8, sp, #0x28
00000000002f2b90	blr	x9
00000000002f2b94	ldr	d0, [sp, #0x30]
00000000002f2b98	ldr	d1, [sp, #0x40]
00000000002f2b9c	fadd	d0, d0, d1
00000000002f2ba0	fmul	d0, d0, d9
00000000002f2ba4	fsub	d1, d10, d0
00000000002f2ba8	mov	x0, x25
00000000002f2bac	fmov	d0, d8
00000000002f2bb0	bl	__ZN12_GLOBAL__N_140GetDepthOfVerticalSliceOfExpandedResidueERK6CDAtomdd
00000000002f2bb4	fmov	d8, d0
00000000002f2bb8	fmov	d9, d1
00000000002f2bbc	ldr	d10, [x20, #0x180]
00000000002f2bc0	mov	x0, x19
00000000002f2bc4	bl	__ZN13SequenceGraph15IsRNABranchNodeERKNS_4NodeE
00000000002f2bc8	cbz	w0, 0x2f2c20
00000000002f2bcc	ldr	d0, [x20, #0x180]
00000000002f2bd0	adrp	x8, 675 ; 0x595000
00000000002f2bd4	ldr	d1, [x8, #0xe18]
00000000002f2bd8	fmul	d0, d0, d1
00000000002f2bdc	b	0x2f2c2c
00000000002f2be0	mov	x0, x23
00000000002f2be4	bl	__ZN13SequenceGraph22IsExpandedBranchedNodeERKNS_4NodeE
00000000002f2be8	cbz	w0, 0x2f2c6c
00000000002f2bec	scvtf	d0, w27
00000000002f2bf0	ldr	d1, [x25, #0x10]
00000000002f2bf4	fmov	d2, #0.50000000
00000000002f2bf8	fmul	d1, d1, d2
00000000002f2bfc	ldr	d2, [x20, #0x180]
00000000002f2c00	mov	x8, #0x4089000000000000
00000000002f2c04	fmov	d3, x8
00000000002f2c08	fmul	d2, d2, d3
00000000002f2c0c	fadd	d1, d1, d2
00000000002f2c10	scvtf	d2, w22
00000000002f2c14	fmadd	d0, d0, d1, d2
00000000002f2c18	fcvtzs	w22, d0
00000000002f2c1c	b	0x2f2ca0
00000000002f2c20	mov	x8, #0x4089000000000000
00000000002f2c24	fmov	d0, x8
00000000002f2c28	fmul	d0, d10, d0
00000000002f2c2c	fcvtzs	w8, d0
00000000002f2c30	scvtf	d0, w27
00000000002f2c34	scvtf	d1, w8
00000000002f2c38	scvtf	d2, w22
00000000002f2c3c	cmp	w24, #0x0
00000000002f2c40	fcsel	d3, d9, d8, ne
00000000002f2c44	fadd	d1, d3, d1
00000000002f2c48	fmadd	d0, d0, d1, d2
00000000002f2c4c	fcvtzs	w22, d0
00000000002f2c50	mov	x0, x20
00000000002f2c54	mov	x1, x21
00000000002f2c58	mov	x2, x23
00000000002f2c5c	mov	x3, x19
00000000002f2c60	bl	__ZNK31SequenceGraphRegularGridAdaptor13AdjustRNABaseEiPKN13SequenceGraph4NodeES3_
00000000002f2c64	mov	x21, x0
00000000002f2c68	b	0x2f2ca0
00000000002f2c6c	add	x0, x20, #0x120
00000000002f2c70	ldr	w8, [x26]
00000000002f2c74	str	w8, [sp, #0x28]
00000000002f2c78	add	x8, sp, #0x28
00000000002f2c7c	str	x8, [sp, #0x68]
00000000002f2c80	adrp	x2, 904 ; 0x67a000
00000000002f2c84	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000002f2c88	add	x1, sp, #0x28
00000000002f2c8c	add	x3, sp, #0x68
00000000002f2c90	sub	x4, x29, #0x78
00000000002f2c94	bl	__ZNSt3__16__treeINS_12__value_typeIN13SequenceGraph8EdgeTypeEiEENS_19__map_value_compareIS3_S4_NS_4lessIS3_EELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIS3_JRKNS_21piecewise_construct_tENS_5tupleIJOS3_EEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
00000000002f2c98	ldr	w8, [x0, #0x20]
00000000002f2c9c	madd	w22, w8, w27, w22
00000000002f2ca0	add	x23, x20, #0x10
00000000002f2ca4	add	x1, sp, #0x48
00000000002f2ca8	mov	x0, x23
00000000002f2cac	mov	x2, x22
00000000002f2cb0	mov	x3, x21
00000000002f2cb4	bl	0x573f4c ; symbol stub for: __ZN20cceLayoutRegularGrid16SetNodesPositionERNS_4NodeEii
00000000002f2cb8	add	x1, sp, #0x48
00000000002f2cbc	mov	x0, x23
00000000002f2cc0	bl	0x573f40 ; symbol stub for: __ZN20cceLayoutRegularGrid11AddGridNodeERKNS_4NodeE
00000000002f2cc4	ldur	q0, [sp, #0x48]
00000000002f2cc8	ldur	q1, [sp, #0x58]
00000000002f2ccc	stp	q0, q1, [sp]
00000000002f2cd0	str	x19, [sp, #0x28]
00000000002f2cd4	add	x0, x20, #0xf0
00000000002f2cd8	add	x8, sp, #0x28
00000000002f2cdc	str	x8, [sp, #0x68]
00000000002f2ce0	adrp	x2, 904 ; 0x67a000
00000000002f2ce4	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000002f2ce8	add	x1, sp, #0x28
00000000002f2cec	add	x3, sp, #0x68
00000000002f2cf0	sub	x4, x29, #0x78
00000000002f2cf4	bl	__ZNSt3__16__treeINS_12__value_typeIPKN13SequenceGraph4NodeEN20cceLayoutRegularGrid4NodeEEENS_19__map_value_compareIS5_S8_NS_4lessIS5_EELb1EEENS_9allocatorIS8_EEE25__emplace_unique_key_argsIS5_JRKNS_21piecewise_construct_tENS_5tupleIJRKS5_EEENSK_IJEEEEEENS_4pairINS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
00000000002f2cf8	ldr	q0, [sp]
00000000002f2cfc	stur	q0, [x0, #0x28]
00000000002f2d00	ldur	q0, [sp, #0xc]
00000000002f2d04	stur	q0, [x0, #0x34]
00000000002f2d08	ldp	x29, x30, [sp, #0x100]
00000000002f2d0c	ldp	x20, x19, [sp, #0xf0]
00000000002f2d10	ldp	x22, x21, [sp, #0xe0]
00000000002f2d14	ldp	x24, x23, [sp, #0xd0]
00000000002f2d18	ldp	x26, x25, [sp, #0xc0]
00000000002f2d1c	ldp	x28, x27, [sp, #0xb0]
00000000002f2d20	ldp	d9, d8, [sp, #0xa0]
00000000002f2d24	ldp	d11, d10, [sp, #0x90]
00000000002f2d28	add	sp, sp, #0x110
00000000002f2d2c	ret
```

### `SequenceGraphRegularGridAdaptor::FindTopMostNode() const`

- **符号原名**：`__ZNK31SequenceGraphRegularGridAdaptor15FindTopMostNodeEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：212 行

```asm
00000000002f32e0	sub	sp, sp, #0xc0
00000000002f32e4	stp	d9, d8, [sp, #0x50]
00000000002f32e8	stp	x28, x27, [sp, #0x60]
00000000002f32ec	stp	x26, x25, [sp, #0x70]
00000000002f32f0	stp	x24, x23, [sp, #0x80]
00000000002f32f4	stp	x22, x21, [sp, #0x90]
00000000002f32f8	stp	x20, x19, [sp, #0xa0]
00000000002f32fc	stp	x29, x30, [sp, #0xb0]
00000000002f3300	add	x29, sp, #0xb0
00000000002f3304	mov	x19, x0
00000000002f3308	stp	xzr, xzr, [sp, #0x38]
00000000002f330c	str	xzr, [sp, #0x48]
00000000002f3310	add	x8, sp, #0x20
00000000002f3314	add	x24, x8, #0x8
00000000002f3318	stp	xzr, xzr, [sp, #0x28]
00000000002f331c	str	x24, [sp, #0x20]
00000000002f3320	ldr	x26, [x0, #0x138]
00000000002f3324	add	x25, x0, #0x140
00000000002f3328	cmp	x26, x25
00000000002f332c	b.eq	0x2f3520
00000000002f3330	add	x21, x19, #0x28
00000000002f3334	add	x8, sp, #0x38
00000000002f3338	add	x22, x8, #0x10
00000000002f333c	mov	x28, #0x1fffffffffffffff
00000000002f3340	ldr	x23, [x26, #0x20]
00000000002f3344	mov	x0, x23
00000000002f3348	bl	__ZN13SequenceGraph14IsBranchedNodeERKNS_4NodeE
00000000002f334c	tbz	w0, #0x0, 0x2f34e8
00000000002f3350	add	x8, sp, #0x8
00000000002f3354	mov	x0, x21
00000000002f3358	mov	x1, x23
00000000002f335c	bl	__ZNK13SequenceGraph15GetEdgesForNodeERKNS_4NodeE
00000000002f3360	add	x0, sp, #0x8
00000000002f3364	mov	w1, #0x2
00000000002f3368	bl	__ZN13SequenceGraph17GetNumEdgesOfTypeERKNSt3__16vectorIPKNS_4EdgeENS0_9allocatorIS4_EEEENS_8EdgeTypeE
00000000002f336c	cmp	w0, #0x1
00000000002f3370	b.gt	0x2f34d0
00000000002f3374	ldr	x0, [x23, #0x8]
00000000002f3378	bl	__ZNK6CDAtom21GetBondToAdjacentTailEv
00000000002f337c	cbz	x0, 0x2f33a4
00000000002f3380	ldr	x8, [x23, #0x8]
00000000002f3384	ldp	x9, x10, [x0, #0xf0]
00000000002f3388	cmp	x10, x8
00000000002f338c	csel	x11, x9, xzr, eq
00000000002f3390	cmp	x9, x8
00000000002f3394	csel	x0, x10, x11, eq
00000000002f3398	bl	__ZNK6CDAtom16IsUnlinkedBranchEv
00000000002f339c	eor	w27, w0, #0x1
00000000002f33a0	b	0x2f33a8
00000000002f33a4	mov	w27, #0x0
00000000002f33a8	ldr	x0, [x23, #0x8]
00000000002f33ac	bl	__ZNK6CDAtom18GetExpandedResidueEv
00000000002f33b0	cbz	x0, 0x2f343c
00000000002f33b4	ldr	x0, [x23, #0x8]
00000000002f33b8	bl	__ZNK6CDAtom18GetExpandedResidueEv
00000000002f33bc	ldr	x11, [sp, #0x28]
00000000002f33c0	cbz	x11, 0x2f3408
00000000002f33c4	mov	x12, x24
00000000002f33c8	mov	x8, x11
00000000002f33cc	mov	x9, x12
00000000002f33d0	ldr	x10, [x11, #0x20]
00000000002f33d4	add	x11, x11, #0x8
00000000002f33d8	cmp	x10, x0
00000000002f33dc	csel	x11, x11, x8, lo
00000000002f33e0	csel	x12, x12, x8, lo
00000000002f33e4	ldr	x11, [x11]
00000000002f33e8	cbnz	x11, 0x2f33c8
00000000002f33ec	cmp	x12, x24
00000000002f33f0	b.eq	0x2f3408
00000000002f33f4	cmp	x10, x0
00000000002f33f8	csel	x8, x9, x8, lo
00000000002f33fc	ldr	x8, [x8, #0x20]
00000000002f3400	cmp	x0, x8
00000000002f3404	b.hs	0x2f34d0
00000000002f3408	ldr	x0, [x23, #0x8]
00000000002f340c	bl	__ZNK6CDAtom18GetExpandedResidueEv
00000000002f3410	str	x0, [sp]
00000000002f3414	add	x0, sp, #0x20
00000000002f3418	mov	x1, sp
00000000002f341c	mov	x2, sp
00000000002f3420	bl	__ZNSt3__16__treeIP18CDChemicalPropertyNS_4lessIS2_EENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
00000000002f3424	ldp	x8, x9, [sp, #0x40]
00000000002f3428	cmp	x8, x9
00000000002f342c	b.eq	0x2f3448
00000000002f3430	str	x23, [x8], #0x8
00000000002f3434	str	x8, [sp, #0x40]
00000000002f3438	b	0x2f34d0
00000000002f343c	cbnz	w27, 0x2f34d0
00000000002f3440	mov	x20, x23
00000000002f3444	b	0x2f34d4
00000000002f3448	ldr	x9, [sp, #0x38]
00000000002f344c	sub	x8, x8, x9
00000000002f3450	asr	x27, x8, #3
00000000002f3454	add	x9, x27, #0x1
00000000002f3458	lsr	x10, x9, #61
00000000002f345c	cbnz	x10, 0x2f35c4
00000000002f3460	asr	x10, x8, #2
00000000002f3464	cmp	x10, x9
00000000002f3468	csel	x9, x10, x9, hi
00000000002f346c	mov	x10, #0x7ffffffffffffff8
00000000002f3470	cmp	x8, x10
00000000002f3474	csel	x1, x9, x28, lo
00000000002f3478	cbz	x1, 0x2f3488
00000000002f347c	mov	x0, x22
00000000002f3480	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIPKN13SequenceGraph4NodeEEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS9_m
00000000002f3484	b	0x2f348c
00000000002f3488	mov	x0, #0x0
00000000002f348c	add	x9, x0, x27, lsl #3
00000000002f3490	mov	x10, x9
00000000002f3494	str	x23, [x10], #0x8
00000000002f3498	ldp	x11, x8, [sp, #0x38]
00000000002f349c	cmp	x8, x11
00000000002f34a0	b.eq	0x2f34b8
00000000002f34a4	ldr	x12, [x8, #-0x8]!
00000000002f34a8	str	x12, [x9, #-0x8]!
00000000002f34ac	cmp	x8, x11
00000000002f34b0	b.ne	0x2f34a4
00000000002f34b4	ldr	x8, [sp, #0x38]
00000000002f34b8	add	x11, x0, x1, lsl #3
00000000002f34bc	stp	x9, x10, [sp, #0x38]
00000000002f34c0	str	x11, [sp, #0x48]
00000000002f34c4	cbz	x8, 0x2f34d0
00000000002f34c8	mov	x0, x8
00000000002f34cc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002f34d0	mov	w27, #0x1
00000000002f34d4	ldr	x0, [sp, #0x8]
00000000002f34d8	cbz	x0, 0x2f34e4
00000000002f34dc	str	x0, [sp, #0x10]
00000000002f34e0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002f34e4	cbz	w27, 0x2f3580
00000000002f34e8	ldr	x9, [x26, #0x8]
00000000002f34ec	cbz	x9, 0x2f3500
00000000002f34f0	mov	x8, x9
00000000002f34f4	ldr	x9, [x9]
00000000002f34f8	cbnz	x9, 0x2f34f0
00000000002f34fc	b	0x2f3514
00000000002f3500	ldr	x8, [x26, #0x10]
00000000002f3504	ldr	x9, [x8]
00000000002f3508	cmp	x9, x26
00000000002f350c	mov	x26, x8
00000000002f3510	b.ne	0x2f3500
00000000002f3514	mov	x26, x8
00000000002f3518	cmp	x8, x25
00000000002f351c	b.ne	0x2f3340
00000000002f3520	ldp	x8, x9, [sp, #0x38]
00000000002f3524	sub	x9, x9, x8
00000000002f3528	asr	x9, x9, #3
00000000002f352c	cmp	x9, #0x1
00000000002f3530	b.eq	0x2f357c
00000000002f3534	cmp	x9, #0x2
00000000002f3538	b.ne	0x2f3574
00000000002f353c	ldr	x8, [x8]
00000000002f3540	ldr	x0, [x8, #0x8]
00000000002f3544	bl	__ZNK6CDAtom18GetExpandedResidueEv
00000000002f3548	ldr	d8, [x0, #0x90]
00000000002f354c	ldr	x8, [sp, #0x38]
00000000002f3550	ldr	x8, [x8, #0x8]
00000000002f3554	ldr	x0, [x8, #0x8]
00000000002f3558	bl	__ZNK6CDAtom18GetExpandedResidueEv
00000000002f355c	ldr	d0, [x0, #0x90]
00000000002f3560	ldr	x8, [sp, #0x38]
00000000002f3564	fcmp	d8, d0
00000000002f3568	b.mi	0x2f357c
00000000002f356c	add	x8, x8, #0x8
00000000002f3570	b	0x2f357c
00000000002f3574	ldr	x8, [x19, #0x138]
00000000002f3578	add	x8, x8, #0x20
00000000002f357c	ldr	x20, [x8]
00000000002f3580	ldr	x1, [sp, #0x28]
00000000002f3584	add	x0, sp, #0x20
00000000002f3588	bl	__ZNSt3__16__treeIP18CDChemicalPropertyNS_4lessIS2_EENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000002f358c	ldr	x0, [sp, #0x38]
00000000002f3590	cbz	x0, 0x2f359c
00000000002f3594	str	x0, [sp, #0x40]
00000000002f3598	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002f359c	mov	x0, x20
00000000002f35a0	ldp	x29, x30, [sp, #0xb0]
00000000002f35a4	ldp	x20, x19, [sp, #0xa0]
00000000002f35a8	ldp	x22, x21, [sp, #0x90]
00000000002f35ac	ldp	x24, x23, [sp, #0x80]
00000000002f35b0	ldp	x26, x25, [sp, #0x70]
00000000002f35b4	ldp	x28, x27, [sp, #0x60]
00000000002f35b8	ldp	d9, d8, [sp, #0x50]
00000000002f35bc	add	sp, sp, #0xc0
00000000002f35c0	ret
00000000002f35c4	add	x0, sp, #0x38
00000000002f35c8	bl	__ZNKSt3__16vectorIPKN13SequenceGraph4NodeENS_9allocatorIS4_EEE20__throw_length_errorB8ue170006Ev
00000000002f35cc	brk	#0x1
00000000002f35d0	b	0x2f3608
00000000002f35d4	b	0x2f3608
00000000002f35d8	b	0x2f35f0
00000000002f35dc	b	0x2f35f0
00000000002f35e0	b	0x2f35f0
00000000002f35e4	b	0x2f35f0
00000000002f35e8	b	0x2f35f0
00000000002f35ec	b	0x2f3608
00000000002f35f0	mov	x19, x0
00000000002f35f4	ldr	x0, [sp, #0x8]
00000000002f35f8	cbz	x0, 0x2f360c
00000000002f35fc	str	x0, [sp, #0x10]
00000000002f3600	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002f3604	b	0x2f360c
00000000002f3608	mov	x19, x0
00000000002f360c	ldr	x1, [sp, #0x28]
00000000002f3610	add	x0, sp, #0x20
00000000002f3614	bl	__ZNSt3__16__treeIP18CDChemicalPropertyNS_4lessIS2_EENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000002f3618	ldr	x0, [sp, #0x38]
00000000002f361c	cbz	x0, 0x2f3628
00000000002f3620	str	x0, [sp, #0x40]
00000000002f3624	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002f3628	mov	x0, x19
00000000002f362c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `SequenceGraphRegularGridAdaptor::CleanUnlinkedBranches()`

- **符号原名**：`__ZN31SequenceGraphRegularGridAdaptor21CleanUnlinkedBranchesEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：206 行

```asm
00000000002f0204	sub	sp, sp, #0x120
00000000002f0208	stp	d9, d8, [sp, #0xb0]
00000000002f020c	stp	x28, x27, [sp, #0xc0]
00000000002f0210	stp	x26, x25, [sp, #0xd0]
00000000002f0214	stp	x24, x23, [sp, #0xe0]
00000000002f0218	stp	x22, x21, [sp, #0xf0]
00000000002f021c	stp	x20, x19, [sp, #0x100]
00000000002f0220	stp	x29, x30, [sp, #0x110]
00000000002f0224	add	x29, sp, #0x110
00000000002f0228	mov	x19, x0
00000000002f022c	add	x0, x0, #0x28
00000000002f0230	str	x0, [sp, #0x18]
00000000002f0234	bl	__ZNK13SequenceGraph8GetNodesEv
00000000002f0238	ldp	x22, x21, [x0]
00000000002f023c	cmp	x22, x21
00000000002f0240	b.eq	0x2f04f0
00000000002f0244	add	x8, x19, #0x10
00000000002f0248	str	x8, [sp, #0x28]
00000000002f024c	add	x8, x19, #0xf0
00000000002f0250	str	x8, [sp, #0x10]
00000000002f0254	adrp	x8, 664 ; 0x588000
00000000002f0258	ldr	d8, [x8, #0x570]
00000000002f025c	str	x21, [sp, #0x8]
00000000002f0260	ldr	x1, [x22]
00000000002f0264	ldr	w8, [x1]
00000000002f0268	cmp	w8, #0xb
00000000002f026c	b.eq	0x2f04e4
00000000002f0270	add	x8, sp, #0x78
00000000002f0274	ldr	x0, [sp, #0x18]
00000000002f0278	bl	__ZNK13SequenceGraph15GetEdgesForNodeERKNS_4NodeE
00000000002f027c	ldp	x24, x20, [sp, #0x78]
00000000002f0280	cmp	x24, x20
00000000002f0284	b.eq	0x2f04d4
00000000002f0288	str	wzr, [sp, #0x24]
00000000002f028c	ldr	x21, [x24]
00000000002f0290	ldr	w8, [x21]
00000000002f0294	cmp	w8, #0x6
00000000002f0298	b.ne	0x2f04c0
00000000002f029c	ldr	x1, [x22]
00000000002f02a0	mov	x0, x19
00000000002f02a4	bl	__ZN31SequenceGraphRegularGridAdaptor24GetGridNodeFromGraphNodeERKN13SequenceGraph4NodeE
00000000002f02a8	mov	x28, x0
00000000002f02ac	cbz	x0, 0x2f04c0
00000000002f02b0	ldp	w27, w26, [x28]
00000000002f02b4	stp	w26, w27, [sp, #0x70]
00000000002f02b8	str	wzr, [sp, #0x68]
00000000002f02bc	stp	xzr, xzr, [sp, #0x58]
00000000002f02c0	str	xzr, [sp, #0x50]
00000000002f02c4	ldr	x8, [x21, #0x8]
00000000002f02c8	ldr	x9, [x22]
00000000002f02cc	ldr	x9, [x9, #0x8]
00000000002f02d0	ldp	x10, x8, [x8, #0xf0]
00000000002f02d4	cmp	x8, x9
00000000002f02d8	csel	x11, x10, xzr, eq
00000000002f02dc	cmp	x10, x9
00000000002f02e0	csel	x1, x8, x11, eq
00000000002f02e4	ldr	x0, [sp, #0x18]
00000000002f02e8	bl	__ZNK13SequenceGraph14GetNodeForAtomERK6CDAtom
00000000002f02ec	mov	x25, x0
00000000002f02f0	ldr	d9, [x19, #0x180]
00000000002f02f4	ldr	x0, [x22]
00000000002f02f8	bl	__ZN13SequenceGraph14IsBackboneNodeERKNS_4NodeE
00000000002f02fc	fmul	d0, d9, d8
00000000002f0300	fcvtps	w23, d0
00000000002f0304	cbz	w0, 0x2f0330
00000000002f0308	ldrb	w8, [x28, #0x19]
00000000002f030c	cbz	w8, 0x2f03d0
00000000002f0310	ldrb	w8, [x28, #0x1b]
00000000002f0314	ldr	w21, [sp, #0x24]
00000000002f0318	cbnz	w8, 0x2f03e0
00000000002f031c	add	w27, w27, w23
00000000002f0320	str	w27, [sp, #0x74]
00000000002f0324	mov	w8, #0x1
00000000002f0328	strb	w8, [x28, #0x1b]
00000000002f032c	b	0x2f03e0
00000000002f0330	ldr	x0, [x22]
00000000002f0334	bl	__ZN13SequenceGraph14IsBranchedNodeERKNS_4NodeE
00000000002f0338	tbnz	w0, #0x0, 0x2f0348
00000000002f033c	ldr	x0, [x22]
00000000002f0340	bl	__ZN13SequenceGraph15IsRNABranchNodeERKNS_4NodeE
00000000002f0344	cbz	w0, 0x2f03dc
00000000002f0348	ldr	x0, [x21, #0x8]
00000000002f034c	ldr	x8, [x22]
00000000002f0350	ldr	x1, [x8, #0x8]
00000000002f0354	bl	__ZNK6CDBond24GetAttachmentPointNumberERK6CDAtom
00000000002f0358	sub	w0, w0, #0x1
00000000002f035c	cmp	w0, #0x3
00000000002f0360	ldr	w21, [sp, #0x24]
00000000002f0364	b.hi	0x2f0380
00000000002f0368	add	x1, sp, #0x74
00000000002f036c	add	x2, sp, #0x70
00000000002f0370	mov	x3, x28
00000000002f0374	mov	x4, x23
00000000002f0378	bl	__ZN12_GLOBAL__N_125FindAvailableGridPositionENS_9DirectionERiS1_RN20cceLayoutRegularGrid4NodeEi
00000000002f037c	ldp	w26, w27, [sp, #0x70]
00000000002f0380	ldr	w8, [x28, #0x4]
00000000002f0384	cmp	w8, w26
00000000002f0388	b.ne	0x2f03e0
00000000002f038c	ldr	w8, [x28]
00000000002f0390	cmp	w8, w27
00000000002f0394	b.ne	0x2f03e0
00000000002f0398	mov	w26, #0x0
00000000002f039c	add	x1, sp, #0x74
00000000002f03a0	add	x2, sp, #0x70
00000000002f03a4	mov	x0, x26
00000000002f03a8	mov	x3, x28
00000000002f03ac	mov	x4, x23
00000000002f03b0	bl	__ZN12_GLOBAL__N_125FindAvailableGridPositionENS_9DirectionERiS1_RN20cceLayoutRegularGrid4NodeEi
00000000002f03b4	tbnz	w0, #0x0, 0x2f03c8
00000000002f03b8	add	w8, w26, #0x1
00000000002f03bc	cmp	w26, #0x3
00000000002f03c0	mov	x26, x8
00000000002f03c4	b.lo	0x2f039c
00000000002f03c8	ldp	w26, w27, [sp, #0x70]
00000000002f03cc	b	0x2f03e0
00000000002f03d0	sub	w27, w27, w23
00000000002f03d4	mov	w8, #0x1
00000000002f03d8	strb	w8, [x28, #0x19]
00000000002f03dc	ldr	w21, [sp, #0x24]
00000000002f03e0	ldp	w9, w8, [x28]
00000000002f03e4	cmp	w8, w26
00000000002f03e8	ccmp	w9, w27, #0x0, eq
00000000002f03ec	b.ne	0x2f0460
00000000002f03f0	cmp	w21, #0x3
00000000002f03f4	b.hi	0x2f0458
00000000002f03f8	mul	w8, w23, w23
00000000002f03fc	lsr	w8, w8, #1
00000000002f0400	scvtf	d0, w8
00000000002f0404	fsqrt	d0, d0
00000000002f0408	fcvtzs	w8, d0
00000000002f040c	mov	w9, w21
00000000002f0410	adrp	x12, 677 ; 0x595000
00000000002f0414	add	x12, x12, #0xe48
00000000002f0418	adr	x10, #16
00000000002f041c	ldrb	w11, [x12, x9]
00000000002f0420	add	x10, x10, x11, lsl #2
00000000002f0424	br	x10
00000000002f0428	add	w26, w26, w8
00000000002f042c	b	0x2f044c
00000000002f0430	add	w26, w26, w8
00000000002f0434	b	0x2f043c
00000000002f0438	sub	w26, w26, w8
00000000002f043c	str	w26, [sp, #0x70]
00000000002f0440	add	w27, w27, w8
00000000002f0444	b	0x2f0454
00000000002f0448	sub	w26, w26, w8
00000000002f044c	str	w26, [sp, #0x70]
00000000002f0450	sub	w27, w27, w8
00000000002f0454	str	w27, [sp, #0x74]
00000000002f0458	add	w21, w21, #0x1
00000000002f045c	str	w21, [sp, #0x24]
00000000002f0460	add	x1, sp, #0x50
00000000002f0464	ldr	x0, [sp, #0x28]
00000000002f0468	mov	x2, x27
00000000002f046c	mov	x3, x26
00000000002f0470	bl	0x573f4c ; symbol stub for: __ZN20cceLayoutRegularGrid16SetNodesPositionERNS_4NodeEii
00000000002f0474	add	x1, sp, #0x50
00000000002f0478	ldr	x0, [sp, #0x28]
00000000002f047c	bl	0x573f40 ; symbol stub for: __ZN20cceLayoutRegularGrid11AddGridNodeERKNS_4NodeE
00000000002f0480	ldp	q0, q1, [sp, #0x50]
00000000002f0484	stp	q0, q1, [sp, #0x30]
00000000002f0488	stur	x25, [x29, #-0x80]
00000000002f048c	sub	x8, x29, #0x80
00000000002f0490	stur	x8, [x29, #-0x70]
00000000002f0494	sub	x1, x29, #0x80
00000000002f0498	sub	x3, x29, #0x70
00000000002f049c	sub	x4, x29, #0x78
00000000002f04a0	ldr	x0, [sp, #0x10]
00000000002f04a4	adrp	x2, 906 ; 0x67a000
00000000002f04a8	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000002f04ac	bl	__ZNSt3__16__treeINS_12__value_typeIPKN13SequenceGraph4NodeEN20cceLayoutRegularGrid4NodeEEENS_19__map_value_compareIS5_S8_NS_4lessIS5_EELb1EEENS_9allocatorIS8_EEE25__emplace_unique_key_argsIS5_JRKNS_21piecewise_construct_tENS_5tupleIJRKS5_EEENSK_IJEEEEEENS_4pairINS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
00000000002f04b0	ldr	q0, [sp, #0x30]
00000000002f04b4	stur	q0, [x0, #0x28]
00000000002f04b8	ldur	q0, [sp, #0x3c]
00000000002f04bc	stur	q0, [x0, #0x34]
00000000002f04c0	add	x24, x24, #0x8
00000000002f04c4	cmp	x24, x20
00000000002f04c8	b.ne	0x2f028c
00000000002f04cc	ldr	x24, [sp, #0x78]
00000000002f04d0	ldr	x21, [sp, #0x8]
00000000002f04d4	cbz	x24, 0x2f04e4
00000000002f04d8	str	x24, [sp, #0x80]
00000000002f04dc	mov	x0, x24
00000000002f04e0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002f04e4	add	x22, x22, #0x10
00000000002f04e8	cmp	x22, x21
00000000002f04ec	b.ne	0x2f0260
00000000002f04f0	ldp	x29, x30, [sp, #0x110]
00000000002f04f4	ldp	x20, x19, [sp, #0x100]
00000000002f04f8	ldp	x22, x21, [sp, #0xf0]
00000000002f04fc	ldp	x24, x23, [sp, #0xe0]
00000000002f0500	ldp	x26, x25, [sp, #0xd0]
00000000002f0504	ldp	x28, x27, [sp, #0xc0]
00000000002f0508	ldp	d9, d8, [sp, #0xb0]
00000000002f050c	add	sp, sp, #0x120
00000000002f0510	ret
00000000002f0514	b	0x2f0520
00000000002f0518	b	0x2f0520
00000000002f051c	b	0x2f0520
00000000002f0520	mov	x19, x0
00000000002f0524	ldr	x0, [sp, #0x78]
00000000002f0528	cbz	x0, 0x2f0534
00000000002f052c	str	x0, [sp, #0x80]
00000000002f0530	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002f0534	mov	x0, x19
00000000002f0538	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `SequenceGraphRegularGridAdaptor::BuildGrid()`

- **符号原名**：`__ZN31SequenceGraphRegularGridAdaptor9BuildGridEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：194 行

```asm
00000000002efc7c	sub	sp, sp, #0xd0
00000000002efc80	stp	x28, x27, [sp, #0x70]
00000000002efc84	stp	x26, x25, [sp, #0x80]
00000000002efc88	stp	x24, x23, [sp, #0x90]
00000000002efc8c	stp	x22, x21, [sp, #0xa0]
00000000002efc90	stp	x20, x19, [sp, #0xb0]
00000000002efc94	stp	x29, x30, [sp, #0xc0]
00000000002efc98	add	x29, sp, #0xc0
00000000002efc9c	mov	x19, x0
00000000002efca0	add	x0, x0, #0xd8
00000000002efca4	mov	x20, x19
00000000002efca8	ldr	x1, [x20, #0xe0]!
00000000002efcac	bl	__ZNSt3__16__treeIPKN13SequenceGraph4EdgeENS_4lessIS4_EENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
00000000002efcb0	str	x20, [x19, #0xd8]
00000000002efcb4	str	xzr, [x20]
00000000002efcb8	mov	x20, x19
00000000002efcbc	ldr	x1, [x20, #0xc8]!
00000000002efcc0	str	xzr, [x20, #0x20]
00000000002efcc4	sub	x0, x20, #0x8
00000000002efcc8	bl	__ZNSt3__16__treeIPKN13SequenceGraph4NodeENS_4lessIS4_EENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
00000000002efccc	stp	x20, xzr, [x20, #-0x8]
00000000002efcd0	str	xzr, [x20, #0x8]
00000000002efcd4	ldur	x8, [x20, #-0x10]
00000000002efcd8	cbnz	x8, 0x2efebc
00000000002efcdc	ldp	x26, x27, [x19, #0x168]
00000000002efce0	cmp	x26, x27
00000000002efce4	b.eq	0x2efd0c
00000000002efce8	mov	x8, x26
00000000002efcec	ldr	x9, [x8]
00000000002efcf0	ldr	x9, [x9, #0x40]
00000000002efcf4	ldr	w10, [x9]
00000000002efcf8	cmp	w10, #0xb
00000000002efcfc	b.ne	0x2efd70
00000000002efd00	add	x8, x8, #0x8
00000000002efd04	cmp	x8, x27
00000000002efd08	b.ne	0x2efcec
00000000002efd0c	mov	w0, #0x20
00000000002efd10	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
00000000002efd14	mov	x19, x0
00000000002efd18	adrp	x1, 808 ; 0x617000
00000000002efd1c	add	x1, x1, #0xb21 ; literal pool for: "rootNode"
00000000002efd20	add	x0, sp, #0x28
00000000002efd24	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002efd28	adrp	x1, 829 ; 0x62c000
00000000002efd2c	add	x1, x1, #0x135 ; literal pool for: "/Users/jenkins/workspace/DSK/develop/ChemDrawMac/source/ChemDraw/DLLs/ChemDrawBase/X-Platform/SequenceGraphRegularGridAdaptor.cpp"
00000000002efd30	add	x0, sp, #0x48
00000000002efd34	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002efd38	mov	w21, #0x1
00000000002efd3c	add	x1, sp, #0x28
00000000002efd40	add	x2, sp, #0x48
00000000002efd44	mov	x0, x19
00000000002efd48	mov	w3, #0x618
00000000002efd4c	bl	0x574060 ; symbol stub for: __ZN22InternalErrorExceptionC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_i
00000000002efd50	mov	w21, #0x0
00000000002efd54	adrp	x1, 907 ; 0x67a000
00000000002efd58	ldr	x1, [x1, #0x878] ; literal pool symbol address: __ZTI22InternalErrorException
00000000002efd5c	adrp	x2, 906 ; 0x679000
00000000002efd60	ldr	x2, [x2, #0x3a0] ; literal pool symbol address: __ZN22InternalErrorExceptionD1Ev
00000000002efd64	mov	x0, x19
00000000002efd68	bl	0x575a58 ; symbol stub for: ___cxa_throw
00000000002efd6c	b	0x2eff1c
00000000002efd70	str	x9, [x19, #0xb8]
00000000002efd74	cmp	x26, x27
00000000002efd78	b.eq	0x2efe9c
00000000002efd7c	add	x20, x19, #0x10
00000000002efd80	add	x21, x19, #0xf0
00000000002efd84	add	x28, sp, #0x60
00000000002efd88	adrp	x22, 907 ; 0x67a000
00000000002efd8c	ldr	x22, [x22, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000002efd90	ldr	x8, [x26]
00000000002efd94	ldr	x23, [x8, #0x40]
00000000002efd98	ldr	w24, [x8, #0x58]
00000000002efd9c	ldr	x0, [x23, #0x8]
00000000002efda0	bl	__ZNK6CDAtom21GetBondToAdjacentTailEv
00000000002efda4	str	wzr, [sp, #0x40]
00000000002efda8	stp	xzr, xzr, [sp, #0x30]
00000000002efdac	str	xzr, [sp, #0x28]
00000000002efdb0	ldr	w8, [x23]
00000000002efdb4	cmp	w8, #0xa
00000000002efdb8	b.ne	0x2efde0
00000000002efdbc	mov	x25, x0
00000000002efdc0	cbz	x0, 0x2efe18
00000000002efdc4	mov	x0, x25
00000000002efdc8	bl	__ZNK6CDBond22HasBridgedConnectivityEv
00000000002efdcc	cbz	w0, 0x2efdf8
00000000002efdd0	mov	w3, #0x0
00000000002efdd4	mov	w8, #0x1
00000000002efdd8	strb	w8, [sp, #0x41]
00000000002efddc	b	0x2efe1c
00000000002efde0	ldr	d0, [x19, #0x180]
00000000002efde4	mov	x8, #0x4089000000000000
00000000002efde8	fmov	d1, x8
00000000002efdec	fmul	d0, d0, d1
00000000002efdf0	fcvtzs	w3, d0
00000000002efdf4	b	0x2efe1c
00000000002efdf8	mov	x0, x25
00000000002efdfc	bl	__ZNK6CDBond15GetConnectivityEv
00000000002efe00	cmp	w0, #0x3
00000000002efe04	b.ne	0x2efe18
00000000002efe08	mov	w3, #0x0
00000000002efe0c	mov	w8, #0x1
00000000002efe10	strb	w8, [sp, #0x40]
00000000002efe14	b	0x2efe1c
00000000002efe18	mov	w3, #0x0
00000000002efe1c	add	x1, sp, #0x28
00000000002efe20	mov	x0, x20
00000000002efe24	mov	x2, x24
00000000002efe28	bl	0x573f4c ; symbol stub for: __ZN20cceLayoutRegularGrid16SetNodesPositionERNS_4NodeEii
00000000002efe2c	add	x2, sp, #0x28
00000000002efe30	mov	x0, x19
00000000002efe34	mov	x1, x23
00000000002efe38	bl	__ZN31SequenceGraphRegularGridAdaptor25SetGridNodeWidthAndHeightEPKN13SequenceGraph4NodeERN20cceLayoutRegularGrid4NodeE
00000000002efe3c	add	x1, sp, #0x28
00000000002efe40	mov	x0, x20
00000000002efe44	bl	0x573f40 ; symbol stub for: __ZN20cceLayoutRegularGrid11AddGridNodeERKNS_4NodeE
00000000002efe48	ldur	q0, [sp, #0x28]
00000000002efe4c	ldur	q1, [sp, #0x38]
00000000002efe50	stp	q0, q1, [sp]
00000000002efe54	str	x23, [sp, #0x60]
00000000002efe58	str	x28, [sp, #0x48]
00000000002efe5c	add	x1, sp, #0x60
00000000002efe60	add	x3, sp, #0x48
00000000002efe64	sub	x4, x29, #0x58
00000000002efe68	mov	x0, x21
00000000002efe6c	mov	x2, x22
00000000002efe70	bl	__ZNSt3__16__treeINS_12__value_typeIPKN13SequenceGraph4NodeEN20cceLayoutRegularGrid4NodeEEENS_19__map_value_compareIS5_S8_NS_4lessIS5_EELb1EEENS_9allocatorIS8_EEE25__emplace_unique_key_argsIS5_JRKNS_21piecewise_construct_tENS_5tupleIJRKS5_EEENSK_IJEEEEEENS_4pairINS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
00000000002efe74	ldr	q0, [sp]
00000000002efe78	stur	q0, [x0, #0x28]
00000000002efe7c	ldur	q0, [sp, #0xc]
00000000002efe80	stur	q0, [x0, #0x34]
00000000002efe84	ldr	x1, [x26], #0x8
00000000002efe88	mov	x0, x19
00000000002efe8c	mov	x2, x23
00000000002efe90	bl	__ZN31SequenceGraphRegularGridAdaptor25BuildGridSequenceFromNodeERNS_16SequenceFragmentEPKN13SequenceGraph4NodeE
00000000002efe94	cmp	x26, x27
00000000002efe98	b.ne	0x2efd90
00000000002efe9c	ldp	x29, x30, [sp, #0xc0]
00000000002efea0	ldp	x20, x19, [sp, #0xb0]
00000000002efea4	ldp	x22, x21, [sp, #0xa0]
00000000002efea8	ldp	x24, x23, [sp, #0x90]
00000000002efeac	ldp	x26, x25, [sp, #0x80]
00000000002efeb0	ldp	x28, x27, [sp, #0x70]
00000000002efeb4	add	sp, sp, #0xd0
00000000002efeb8	ret
00000000002efebc	mov	w0, #0x20
00000000002efec0	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
00000000002efec4	mov	x19, x0
00000000002efec8	adrp	x1, 829 ; 0x62c000
00000000002efecc	add	x1, x1, #0x32a ; literal pool for: "!rootNode"
00000000002efed0	add	x0, sp, #0x28
00000000002efed4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002efed8	adrp	x1, 829 ; 0x62c000
00000000002efedc	add	x1, x1, #0x135 ; literal pool for: "/Users/jenkins/workspace/DSK/develop/ChemDrawMac/source/ChemDraw/DLLs/ChemDrawBase/X-Platform/SequenceGraphRegularGridAdaptor.cpp"
00000000002efee0	add	x0, sp, #0x48
00000000002efee4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002efee8	mov	w21, #0x1
00000000002efeec	add	x1, sp, #0x28
00000000002efef0	add	x2, sp, #0x48
00000000002efef4	mov	x0, x19
00000000002efef8	mov	w3, #0x60d
00000000002efefc	bl	0x574060 ; symbol stub for: __ZN22InternalErrorExceptionC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_i
00000000002eff00	mov	w21, #0x0
00000000002eff04	adrp	x1, 907 ; 0x67a000
00000000002eff08	ldr	x1, [x1, #0x878] ; literal pool symbol address: __ZTI22InternalErrorException
00000000002eff0c	adrp	x2, 906 ; 0x679000
00000000002eff10	ldr	x2, [x2, #0x3a0] ; literal pool symbol address: __ZN22InternalErrorExceptionD1Ev
00000000002eff14	mov	x0, x19
00000000002eff18	bl	0x575a58 ; symbol stub for: ___cxa_throw
00000000002eff1c	brk	#0x1
00000000002eff20	b	0x2eff2c
00000000002eff24	b	0x2eff58
00000000002eff28	b	0x2eff70
00000000002eff2c	mov	x20, x0
00000000002eff30	ldrsb	w8, [sp, #0x5f]
00000000002eff34	tbz	w8, #0x1f, 0x2eff40
00000000002eff38	ldr	x0, [sp, #0x48]
00000000002eff3c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002eff40	ldrsb	w8, [sp, #0x3f]
00000000002eff44	tbz	w8, #0x1f, 0x2eff50
00000000002eff48	ldr	x0, [sp, #0x28]
00000000002eff4c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002eff50	tbnz	w21, #0x0, 0x2eff74
00000000002eff54	b	0x2eff7c
00000000002eff58	mov	x20, x0
00000000002eff5c	ldrsb	w8, [sp, #0x3f]
00000000002eff60	tbz	w8, #0x1f, 0x2eff74
00000000002eff64	ldr	x0, [sp, #0x28]
00000000002eff68	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002eff6c	b	0x2eff74
00000000002eff70	mov	x20, x0
00000000002eff74	mov	x0, x19
00000000002eff78	bl	0x575a10 ; symbol stub for: ___cxa_free_exception
00000000002eff7c	mov	x0, x20
00000000002eff80	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `SequenceGraphRegularGridAdaptor::IsUpwardsBranch(SequenceGraph::Node const*, SequenceGraph::Edge const*, cceLayoutRegularGrid::Node const*)`

- **符号原名**：`__ZN31SequenceGraphRegularGridAdaptor15IsUpwardsBranchEPKN13SequenceGraph4NodeEPKNS0_4EdgeEPKN20cceLayoutRegularGrid4NodeE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：181 行

```asm
00000000002f157c	sub	sp, sp, #0x80
00000000002f1580	stp	d9, d8, [sp, #0x30]
00000000002f1584	stp	x24, x23, [sp, #0x40]
00000000002f1588	stp	x22, x21, [sp, #0x50]
00000000002f158c	stp	x20, x19, [sp, #0x60]
00000000002f1590	stp	x29, x30, [sp, #0x70]
00000000002f1594	add	x29, sp, #0x70
00000000002f1598	ldrb	w8, [x3, #0x1b]
00000000002f159c	cbz	w8, 0x2f15a8
00000000002f15a0	mov	w0, #0x1
00000000002f15a4	b	0x2f15c4
00000000002f15a8	ldrb	w8, [x3, #0x19]
00000000002f15ac	cbnz	w8, 0x2f15c0
00000000002f15b0	mov	x19, x2
00000000002f15b4	ldr	w8, [x2]
00000000002f15b8	cmp	w8, #0x3
00000000002f15bc	b.ne	0x2f15e0
00000000002f15c0	mov	w0, #0x0
00000000002f15c4	ldp	x29, x30, [sp, #0x70]
00000000002f15c8	ldp	x20, x19, [sp, #0x60]
00000000002f15cc	ldp	x22, x21, [sp, #0x50]
00000000002f15d0	ldp	x24, x23, [sp, #0x40]
00000000002f15d4	ldp	d9, d8, [sp, #0x30]
00000000002f15d8	add	sp, sp, #0x80
00000000002f15dc	ret
00000000002f15e0	mov	x21, x0
00000000002f15e4	ldrb	w8, [x0, #0xb0]
00000000002f15e8	cbnz	w8, 0x2f15a0
00000000002f15ec	mov	x20, x1
00000000002f15f0	ldr	w8, [x1]
00000000002f15f4	cmp	w8, #0x8
00000000002f15f8	b.eq	0x2f15a0
00000000002f15fc	ldr	x0, [x20, #0x8]
00000000002f1600	mov	x1, x19
00000000002f1604	bl	__ZN12_GLOBAL__N_119GetNextAtomFromEdgeERK6CDAtomPKN13SequenceGraph4EdgeE
00000000002f1608	mov	x22, x0
00000000002f160c	ldr	x0, [x20, #0x8]
00000000002f1610	add	x8, sp, #0x18
00000000002f1614	bl	__ZNK6CDAtom20GetHELMNaturalAnalogEv
00000000002f1618	adrp	x1, 805 ; 0x616000
00000000002f161c	add	x1, x1, #0xd82 ; literal pool for: "P"
00000000002f1620	add	x0, sp, #0x18
00000000002f1624	bl	__ZNSt3__1eqB8ue170006IcNS_11char_traitsIcEENS_9allocatorIcEEEEbRKNS_12basic_stringIT_T0_T1_EEPKS6_
00000000002f1628	mov	x23, x0
00000000002f162c	ldrsb	w8, [sp, #0x2f]
00000000002f1630	tbz	w8, #0x1f, 0x2f163c
00000000002f1634	ldr	x0, [sp, #0x18]
00000000002f1638	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002f163c	cbz	w23, 0x2f1654
00000000002f1640	cbz	x22, 0x2f1720
00000000002f1644	mov	x0, x22
00000000002f1648	bl	__ZNK6CDAtom18GetExpandedResidueEv
00000000002f164c	cbnz	x0, 0x2f15a0
00000000002f1650	b	0x2f1720
00000000002f1654	mov	x0, x20
00000000002f1658	bl	__ZN13SequenceGraph22IsExpandedBackboneNodeERKNS_4NodeE
00000000002f165c	cbz	w0, 0x2f1720
00000000002f1660	ldr	x0, [x20, #0x8]
00000000002f1664	bl	__ZN12_GLOBAL__N_130GetDepthOfExpandedBackboneNodeERK6CDAtom
00000000002f1668	fmov	d8, d0
00000000002f166c	fmov	d9, d1
00000000002f1670	ldr	x0, [x20, #0x8]
00000000002f1674	bl	__ZNK6CDAtom18GetExpandedResidueEv
00000000002f1678	mov	w1, #0x2
00000000002f167c	bl	__ZNK18CDChemicalProperty15GetExternalBondEj
00000000002f1680	mov	x22, x0
00000000002f1684	ldr	x0, [x20, #0x8]
00000000002f1688	bl	__ZNK6CDAtom18GetExpandedResidueEv
00000000002f168c	mov	w1, #0x3
00000000002f1690	bl	__ZNK18CDChemicalProperty15GetExternalBondEj
00000000002f1694	ldr	x8, [x19, #0x8]
00000000002f1698	cmp	x8, x22
00000000002f169c	b.eq	0x2f1710
00000000002f16a0	cbz	x0, 0x2f1720
00000000002f16a4	cmp	x8, x0
00000000002f16a8	b.ne	0x2f1720
00000000002f16ac	ldr	x0, [x20, #0x8]
00000000002f16b0	mov	w1, #0x3
00000000002f16b4	bl	__ZN18CDChemicalProperty27GetRAtomFromExpandedResidueERK6CDAtomi
00000000002f16b8	mov	x23, x0
00000000002f16bc	ldr	x0, [x20, #0x8]
00000000002f16c0	mov	w1, #0x2
00000000002f16c4	bl	__ZN18CDChemicalProperty27GetRAtomFromExpandedResidueERK6CDAtomi
00000000002f16c8	cbz	x0, 0x2f1774
00000000002f16cc	cbz	x23, 0x2f1774
00000000002f16d0	mov	x22, x0
00000000002f16d4	ldr	x8, [x23]
00000000002f16d8	ldr	x9, [x8, #0x1f8]
00000000002f16dc	add	x8, sp, #0x18
00000000002f16e0	mov	x0, x23
00000000002f16e4	blr	x9
00000000002f16e8	ldr	d8, [sp, #0x20]
00000000002f16ec	ldr	x8, [x22]
00000000002f16f0	ldr	x9, [x8, #0x1f8]
00000000002f16f4	mov	x8, sp
00000000002f16f8	mov	x0, x22
00000000002f16fc	blr	x9
00000000002f1700	ldr	d0, [sp, #0x8]
00000000002f1704	fcmp	d8, d0
00000000002f1708	b.lt	0x2f15a0
00000000002f170c	b	0x2f1720
00000000002f1710	frintm	d0, d9
00000000002f1714	frintm	d1, d8
00000000002f1718	fcmp	d0, d1
00000000002f171c	b.mi	0x2f15a0
00000000002f1720	mov	x0, x20
00000000002f1724	bl	__ZN13SequenceGraph14IsBackboneNodeERKNS_4NodeE
00000000002f1728	cbz	w0, 0x2f15c4
00000000002f172c	add	x0, x21, #0x28
00000000002f1730	add	x8, sp, #0x18
00000000002f1734	mov	x1, x20
00000000002f1738	bl	__ZNK13SequenceGraph15GetEdgesForNodeERKNS_4NodeE
00000000002f173c	add	x0, sp, #0x18
00000000002f1740	mov	w1, #0x3
00000000002f1744	bl	__ZN13SequenceGraph17GetNumEdgesOfTypeERKNSt3__16vectorIPKNS_4EdgeENS0_9allocatorIS4_EEEENS_8EdgeTypeE
00000000002f1748	mov	x20, x0
00000000002f174c	ldr	x0, [sp, #0x18]
00000000002f1750	cbz	x0, 0x2f175c
00000000002f1754	str	x0, [sp, #0x20]
00000000002f1758	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002f175c	cmp	w20, #0x1
00000000002f1760	b.lt	0x2f15c0
00000000002f1764	ldr	w8, [x19]
00000000002f1768	cmp	w8, #0x3
00000000002f176c	b.ne	0x2f15a0
00000000002f1770	b	0x2f15c0
00000000002f1774	mov	w0, #0x20
00000000002f1778	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
00000000002f177c	mov	x19, x0
00000000002f1780	adrp	x1, 827 ; 0x62c000
00000000002f1784	add	x1, x1, #0x23c ; literal pool for: "r2Atom && r3Atom"
00000000002f1788	add	x0, sp, #0x18
00000000002f178c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002f1790	adrp	x1, 827 ; 0x62c000
00000000002f1794	add	x1, x1, #0x135 ; literal pool for: "/Users/jenkins/workspace/DSK/develop/ChemDrawMac/source/ChemDraw/DLLs/ChemDrawBase/X-Platform/SequenceGraphRegularGridAdaptor.cpp"
00000000002f1798	mov	x0, sp
00000000002f179c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002f17a0	mov	w21, #0x1
00000000002f17a4	add	x1, sp, #0x18
00000000002f17a8	mov	x2, sp
00000000002f17ac	mov	x0, x19
00000000002f17b0	mov	w3, #0x41c
00000000002f17b4	bl	0x574060 ; symbol stub for: __ZN22InternalErrorExceptionC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_i
00000000002f17b8	mov	w21, #0x0
00000000002f17bc	adrp	x1, 905 ; 0x67a000
00000000002f17c0	ldr	x1, [x1, #0x878] ; literal pool symbol address: __ZTI22InternalErrorException
00000000002f17c4	adrp	x2, 904 ; 0x679000
00000000002f17c8	ldr	x2, [x2, #0x3a0] ; literal pool symbol address: __ZN22InternalErrorExceptionD1Ev
00000000002f17cc	mov	x0, x19
00000000002f17d0	bl	0x575a58 ; symbol stub for: ___cxa_throw
00000000002f17d4	brk	#0x1
00000000002f17d8	mov	x20, x0
00000000002f17dc	ldrsb	w8, [sp, #0x17]
00000000002f17e0	tbz	w8, #0x1f, 0x2f17ec
00000000002f17e4	ldr	x0, [sp]
00000000002f17e8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002f17ec	ldrsb	w8, [sp, #0x2f]
00000000002f17f0	tbz	w8, #0x1f, 0x2f1804
00000000002f17f4	ldr	x0, [sp, #0x18]
00000000002f17f8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002f17fc	tbnz	w21, #0x0, 0x2f1828
00000000002f1800	b	0x2f1848
00000000002f1804	cbnz	w21, 0x2f1828
00000000002f1808	b	0x2f1848
00000000002f180c	mov	x20, x0
00000000002f1810	ldrsb	w8, [sp, #0x2f]
00000000002f1814	tbz	w8, #0x1f, 0x2f1828
00000000002f1818	ldr	x0, [sp, #0x18]
00000000002f181c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002f1820	b	0x2f1828
00000000002f1824	mov	x20, x0
00000000002f1828	mov	x0, x19
00000000002f182c	bl	0x575a10 ; symbol stub for: ___cxa_free_exception
00000000002f1830	b	0x2f1848
00000000002f1834	mov	x20, x0
00000000002f1838	ldr	x0, [sp, #0x18]
00000000002f183c	cbz	x0, 0x2f1848
00000000002f1840	str	x0, [sp, #0x20]
00000000002f1844	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002f1848	mov	x0, x20
00000000002f184c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `SequenceGraphRegularGridAdaptor::SequenceGraphRegularGridAdaptor(CDFragment const&, bool)`

- **符号原名**：`__ZN31SequenceGraphRegularGridAdaptorC2ERK10CDFragmentb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：161 行

```asm
00000000002edf78	sub	sp, sp, #0xc0
00000000002edf7c	stp	x28, x27, [sp, #0x60]
00000000002edf80	stp	x26, x25, [sp, #0x70]
00000000002edf84	stp	x24, x23, [sp, #0x80]
00000000002edf88	stp	x22, x21, [sp, #0x90]
00000000002edf8c	stp	x20, x19, [sp, #0xa0]
00000000002edf90	stp	x29, x30, [sp, #0xb0]
00000000002edf94	add	x29, sp, #0xb0
00000000002edf98	mov	x22, x2
00000000002edf9c	mov	x19, x0
00000000002edfa0	stp	xzr, x1, [x0]
00000000002edfa4	mov	x8, x0
00000000002edfa8	str	xzr, [x8, #0x10]!
00000000002edfac	stp	xzr, xzr, [x0, #0x18]
00000000002edfb0	add	x0, x0, #0x28
00000000002edfb4	add	x1, x1, #0xf0
00000000002edfb8	stp	x0, x8, [sp, #0x38]
00000000002edfbc	bl	__ZN13SequenceGraphC1ERK11CDObjectSetI8CDObjectE
00000000002edfc0	mov	x27, x19
00000000002edfc4	str	xzr, [x27, #0xc8]!
00000000002edfc8	mov	x21, x19
00000000002edfcc	str	x27, [x21, #0xc0]!
00000000002edfd0	sturb	w22, [x21, #-0x10]
00000000002edfd4	stur	xzr, [x21, #-0x8]
00000000002edfd8	mov	x28, x21
00000000002edfdc	str	xzr, [x28, #0x20]!
00000000002edfe0	str	xzr, [x21, #0x10]
00000000002edfe4	mov	x8, x21
00000000002edfe8	str	x28, [x8, #0x18]!
00000000002edfec	str	x8, [sp, #0x30]
00000000002edff0	str	xzr, [x21, #0x28]
00000000002edff4	mov	x20, x21
00000000002edff8	str	xzr, [x20, #0x38]!
00000000002edffc	mov	x8, x21
00000000002ee000	str	x20, [x8, #0x30]!
00000000002ee004	str	x8, [sp, #0x28]
00000000002ee008	str	xzr, [x21, #0x40]
00000000002ee00c	mov	x26, x21
00000000002ee010	str	xzr, [x26, #0x50]!
00000000002ee014	mov	x24, x21
00000000002ee018	str	x26, [x24, #0x48]!
00000000002ee01c	mov	x22, x21
00000000002ee020	str	xzr, [x22, #0x68]!
00000000002ee024	mov	x25, x21
00000000002ee028	str	x22, [x25, #0x60]!
00000000002ee02c	str	xzr, [x21, #0x58]
00000000002ee030	mov	x23, x21
00000000002ee034	str	xzr, [x23, #0x80]!
00000000002ee038	stp	xzr, x23, [x21, #0x70]
00000000002ee03c	add	x8, x21, #0x98
00000000002ee040	stp	xzr, xzr, [x21, #0x98]
00000000002ee044	stp	xzr, x8, [x21, #0x88]
00000000002ee048	str	x8, [sp, #0x20]
00000000002ee04c	stp	xzr, xzr, [x21, #0xa8]
00000000002ee050	mov	x8, #0x3ff0000000000000
00000000002ee054	stp	xzr, x8, [x21, #0xb8]
00000000002ee058	ldur	x8, [x21, #-0xb8]
00000000002ee05c	ldr	x0, [x8, #0x70]
00000000002ee060	mov	w1, #0x833
00000000002ee064	bl	__ZNK4Page14GetDrawSettingE10CDXDatumID
00000000002ee068	add	x8, sp, #0x48
00000000002ee06c	bl	__ZNK9CDVariant8AsStringEv
00000000002ee070	ldrsb	w8, [sp, #0x5f]
00000000002ee074	tbnz	w8, #0x1f, 0x2ee0ac
00000000002ee078	cmp	w8, #0x7
00000000002ee07c	b.ne	0x2ee118
00000000002ee080	ldr	w8, [sp, #0x48]
00000000002ee084	mov	w9, #0x7267
00000000002ee088	movk	w9, #0x7061, lsl #16
00000000002ee08c	eor	w8, w8, w9
00000000002ee090	ldur	w9, [sp, #0x4b]
00000000002ee094	mov	w10, #0x6870
00000000002ee098	movk	w10, #0x6369, lsl #16
00000000002ee09c	eor	w9, w9, w10
00000000002ee0a0	orr	w8, w8, w9
00000000002ee0a4	cbnz	w8, 0x2ee118
00000000002ee0a8	b	0x2ee0ec
00000000002ee0ac	ldp	x0, x8, [sp, #0x48]
00000000002ee0b0	cmp	x8, #0x7
00000000002ee0b4	b.ne	0x2ee114
00000000002ee0b8	ldr	w8, [x0]
00000000002ee0bc	mov	w9, #0x7267
00000000002ee0c0	movk	w9, #0x7061, lsl #16
00000000002ee0c4	eor	w8, w8, w9
00000000002ee0c8	ldur	w9, [x0, #0x3]
00000000002ee0cc	mov	w10, #0x6870
00000000002ee0d0	movk	w10, #0x6369, lsl #16
00000000002ee0d4	eor	w9, w9, w10
00000000002ee0d8	orr	w8, w8, w9
00000000002ee0dc	str	w8, [sp, #0x18]
00000000002ee0e0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002ee0e4	ldr	w8, [sp, #0x18]
00000000002ee0e8	cbnz	w8, 0x2ee118
00000000002ee0ec	ldr	x8, [x19, #0x8]
00000000002ee0f0	ldr	x0, [x8, #0x70]
00000000002ee0f4	mov	w1, #0x805
00000000002ee0f8	bl	__ZNK4Page14GetDrawSettingE10CDXDatumID
00000000002ee0fc	bl	__ZNK9CDVariant8AsDoubleEv
00000000002ee100	adrp	x8, 672 ; 0x58e000
00000000002ee104	ldr	d1, [x8, #0xcd8]
00000000002ee108	fdiv	d0, d0, d1
00000000002ee10c	str	d0, [x19, #0x180]
00000000002ee110	b	0x2ee118
00000000002ee114	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002ee118	mov	x0, x19
00000000002ee11c	bl	__ZN31SequenceGraphRegularGridAdaptor5BuildEv
00000000002ee120	mov	x0, x19
00000000002ee124	ldp	x29, x30, [sp, #0xb0]
00000000002ee128	ldp	x20, x19, [sp, #0xa0]
00000000002ee12c	ldp	x22, x21, [sp, #0x90]
00000000002ee130	ldp	x24, x23, [sp, #0x80]
00000000002ee134	ldp	x26, x25, [sp, #0x70]
00000000002ee138	ldp	x28, x27, [sp, #0x60]
00000000002ee13c	add	sp, sp, #0xc0
00000000002ee140	ret
00000000002ee144	b	0x2ee154
00000000002ee148	b	0x2ee154
00000000002ee14c	str	x0, [sp, #0x18]
00000000002ee150	b	0x2ee1d4
00000000002ee154	add	x8, x21, #0x78
00000000002ee158	stp	x8, x0, [sp, #0x10]
00000000002ee15c	add	x8, x21, #0x90
00000000002ee160	str	x8, [sp, #0x8]
00000000002ee164	add	x8, x21, #0xa8
00000000002ee168	str	x8, [sp, #0x48]
00000000002ee16c	add	x0, sp, #0x48
00000000002ee170	bl	__ZNSt3__16vectorINS_10unique_ptrIN31SequenceGraphRegularGridAdaptor16SequenceFragmentENS_14default_deleteIS3_EEEENS_9allocatorIS6_EEE16__destroy_vectorclB8ue170006Ev
00000000002ee174	ldr	x8, [sp, #0x20]
00000000002ee178	ldr	x1, [x8]
00000000002ee17c	ldr	x0, [sp, #0x8]
00000000002ee180	bl	__ZNSt3__16__treeIPKN13SequenceGraph4NodeENS_4lessIS4_EENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
00000000002ee184	ldr	x1, [x23]
00000000002ee188	ldr	x0, [sp, #0x10]
00000000002ee18c	bl	__ZNSt3__16__treeIPKN13SequenceGraph4NodeEN31SequenceGraphRegularGridAdaptor17CompareByObjectIDENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
00000000002ee190	ldr	x1, [x22]
00000000002ee194	mov	x0, x25
00000000002ee198	bl	__ZNSt3__16__treeINS_12__value_typeIN13SequenceGraph8EdgeTypeEiEENS_19__map_value_compareIS3_S4_NS_4lessIS3_EELb1EEENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
00000000002ee19c	ldr	x1, [x26]
00000000002ee1a0	mov	x0, x24
00000000002ee1a4	bl	__ZNSt3__16__treeINS_12__value_typeIPK6CDAtomPN31SequenceGraphRegularGridAdaptor16SequenceFragmentEEENS_19__map_value_compareIS4_S8_NS_4lessIS4_EELb1EEENS_9allocatorIS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
00000000002ee1a8	ldr	x1, [x20]
00000000002ee1ac	ldr	x0, [sp, #0x28]
00000000002ee1b0	bl	__ZNSt3__16__treeINS_12__value_typeIPKN13SequenceGraph4NodeEN20cceLayoutRegularGrid4NodeEEENS_19__map_value_compareIS5_S8_NS_4lessIS5_EELb1EEENS_9allocatorIS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
00000000002ee1b4	ldr	x1, [x28]
00000000002ee1b8	ldr	x0, [sp, #0x30]
00000000002ee1bc	bl	__ZNSt3__16__treeIPKN13SequenceGraph4EdgeENS_4lessIS4_EENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
00000000002ee1c0	ldr	x1, [x27]
00000000002ee1c4	mov	x0, x21
00000000002ee1c8	bl	__ZNSt3__16__treeIPKN13SequenceGraph4NodeENS_4lessIS4_EENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
00000000002ee1cc	ldr	x0, [sp, #0x38]
00000000002ee1d0	bl	__ZN13SequenceGraphD1Ev
00000000002ee1d4	ldr	x8, [sp, #0x40]
00000000002ee1d8	ldr	x0, [x8]
00000000002ee1dc	cbz	x0, 0x2ee1e8
00000000002ee1e0	str	x0, [x19, #0x18]
00000000002ee1e4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002ee1e8	mov	x0, x19
00000000002ee1ec	mov	x1, #0x0
00000000002ee1f0	bl	__ZNSt3__110unique_ptrI16BackboneTreeNodeNS_14default_deleteIS1_EEE5resetB8ue170006EPS1_
00000000002ee1f4	ldr	x0, [sp, #0x18]
00000000002ee1f8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `SequenceGraphRegularGridAdaptor::AddNodesOfExpandedResidueToTraversedNodes(CDAtom const*)`

- **符号原名**：`__ZN31SequenceGraphRegularGridAdaptor41AddNodesOfExpandedResidueToTraversedNodesEPK6CDAtom`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：110 行

```asm
00000000002f0e04	sub	sp, sp, #0x80
00000000002f0e08	stp	x22, x21, [sp, #0x50]
00000000002f0e0c	stp	x20, x19, [sp, #0x60]
00000000002f0e10	stp	x29, x30, [sp, #0x70]
00000000002f0e14	add	x29, sp, #0x70
00000000002f0e18	mov	x19, x1
00000000002f0e1c	mov	x20, x0
00000000002f0e20	mov	x0, x1
00000000002f0e24	bl	__ZNK6CDAtom18GetExpandedResidueEv
00000000002f0e28	cbz	x0, 0x2f0ecc
00000000002f0e2c	add	x8, sp, #0x38
00000000002f0e30	stp	xzr, xzr, [sp, #0x40]
00000000002f0e34	add	x21, x8, #0x8
00000000002f0e38	str	x21, [sp, #0x38]
00000000002f0e3c	mov	x0, x19
00000000002f0e40	bl	__ZNK6CDAtom18GetExpandedResidueEv
00000000002f0e44	add	x1, x0, #0x10
00000000002f0e48	add	x0, sp, #0x38
00000000002f0e4c	bl	__ZN11CDObjectSetI6CDAtomE5UnionERKS_I8CDObjectE
00000000002f0e50	ldr	x22, [sp, #0x38]
00000000002f0e54	cmp	x22, x21
00000000002f0e58	b.eq	0x2f0ec0
00000000002f0e5c	add	x19, x20, #0x28
00000000002f0e60	add	x20, x20, #0xc0
00000000002f0e64	ldr	x1, [x22, #0x20]
00000000002f0e68	mov	x0, x19
00000000002f0e6c	bl	__ZNK13SequenceGraph14GetNodeForAtomERK6CDAtom
00000000002f0e70	str	x0, [sp, #0x30]
00000000002f0e74	cbz	x0, 0x2f0ee0
00000000002f0e78	add	x1, sp, #0x30
00000000002f0e7c	add	x2, sp, #0x30
00000000002f0e80	mov	x0, x20
00000000002f0e84	bl	__ZNSt3__16__treeIPKN13SequenceGraph4NodeENS_4lessIS4_EENS_9allocatorIS4_EEE25__emplace_unique_key_argsIS4_JRKS4_EEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
00000000002f0e88	ldr	x9, [x22, #0x8]
00000000002f0e8c	cbz	x9, 0x2f0ea0
00000000002f0e90	mov	x8, x9
00000000002f0e94	ldr	x9, [x9]
00000000002f0e98	cbnz	x9, 0x2f0e90
00000000002f0e9c	b	0x2f0eb4
00000000002f0ea0	ldr	x8, [x22, #0x10]
00000000002f0ea4	ldr	x9, [x8]
00000000002f0ea8	cmp	x9, x22
00000000002f0eac	mov	x22, x8
00000000002f0eb0	b.ne	0x2f0ea0
00000000002f0eb4	mov	x22, x8
00000000002f0eb8	cmp	x8, x21
00000000002f0ebc	b.ne	0x2f0e64
00000000002f0ec0	ldr	x1, [sp, #0x40]
00000000002f0ec4	add	x0, sp, #0x38
00000000002f0ec8	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000002f0ecc	ldp	x29, x30, [sp, #0x70]
00000000002f0ed0	ldp	x20, x19, [sp, #0x60]
00000000002f0ed4	ldp	x22, x21, [sp, #0x50]
00000000002f0ed8	add	sp, sp, #0x80
00000000002f0edc	ret
00000000002f0ee0	mov	w0, #0x20
00000000002f0ee4	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
00000000002f0ee8	mov	x19, x0
00000000002f0eec	adrp	x1, 828 ; 0x62c000
00000000002f0ef0	add	x1, x1, #0x20f ; literal pool for: "node"
00000000002f0ef4	add	x0, sp, #0x18
00000000002f0ef8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002f0efc	adrp	x1, 828 ; 0x62c000
00000000002f0f00	add	x1, x1, #0x135 ; literal pool for: "/Users/jenkins/workspace/DSK/develop/ChemDrawMac/source/ChemDraw/DLLs/ChemDrawBase/X-Platform/SequenceGraphRegularGridAdaptor.cpp"
00000000002f0f04	mov	x0, sp
00000000002f0f08	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002f0f0c	mov	w21, #0x1
00000000002f0f10	add	x1, sp, #0x18
00000000002f0f14	mov	x2, sp
00000000002f0f18	mov	x0, x19
00000000002f0f1c	mov	w3, #0x35d
00000000002f0f20	bl	0x574060 ; symbol stub for: __ZN22InternalErrorExceptionC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_i
00000000002f0f24	mov	w21, #0x0
00000000002f0f28	adrp	x1, 906 ; 0x67a000
00000000002f0f2c	ldr	x1, [x1, #0x878] ; literal pool symbol address: __ZTI22InternalErrorException
00000000002f0f30	adrp	x2, 905 ; 0x679000
00000000002f0f34	ldr	x2, [x2, #0x3a0] ; literal pool symbol address: __ZN22InternalErrorExceptionD1Ev
00000000002f0f38	mov	x0, x19
00000000002f0f3c	bl	0x575a58 ; symbol stub for: ___cxa_throw
00000000002f0f40	brk	#0x1
00000000002f0f44	b	0x2f0fa4
00000000002f0f48	mov	x20, x0
00000000002f0f4c	ldrsb	w8, [sp, #0x17]
00000000002f0f50	tbz	w8, #0x1f, 0x2f0f5c
00000000002f0f54	ldr	x0, [sp]
00000000002f0f58	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002f0f5c	ldrsb	w8, [sp, #0x2f]
00000000002f0f60	tbz	w8, #0x1f, 0x2f0f74
00000000002f0f64	ldr	x0, [sp, #0x18]
00000000002f0f68	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002f0f6c	tbnz	w21, #0x0, 0x2f0f98
00000000002f0f70	b	0x2f0fa8
00000000002f0f74	cbnz	w21, 0x2f0f98
00000000002f0f78	b	0x2f0fa8
00000000002f0f7c	mov	x20, x0
00000000002f0f80	ldrsb	w8, [sp, #0x2f]
00000000002f0f84	tbz	w8, #0x1f, 0x2f0f98
00000000002f0f88	ldr	x0, [sp, #0x18]
00000000002f0f8c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002f0f90	b	0x2f0f98
00000000002f0f94	mov	x20, x0
00000000002f0f98	mov	x0, x19
00000000002f0f9c	bl	0x575a10 ; symbol stub for: ___cxa_free_exception
00000000002f0fa0	b	0x2f0fa8
00000000002f0fa4	mov	x20, x0
00000000002f0fa8	ldr	x1, [sp, #0x40]
00000000002f0fac	add	x0, sp, #0x38
00000000002f0fb0	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000002f0fb4	mov	x0, x20
00000000002f0fb8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `SequenceGraphRegularGridAdaptor::AdjustRNABase(int, SequenceGraph::Node const*, SequenceGraph::Node const*) const`

- **符号原名**：`__ZNK31SequenceGraphRegularGridAdaptor13AdjustRNABaseEiPKN13SequenceGraph4NodeES3_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：100 行

```asm
00000000002f1cb8	sub	sp, sp, #0x90
00000000002f1cbc	stp	d9, d8, [sp, #0x50]
00000000002f1cc0	stp	x22, x21, [sp, #0x60]
00000000002f1cc4	stp	x20, x19, [sp, #0x70]
00000000002f1cc8	stp	x29, x30, [sp, #0x80]
00000000002f1ccc	add	x29, sp, #0x80
00000000002f1cd0	mov	x22, x3
00000000002f1cd4	mov	x20, x2
00000000002f1cd8	mov	x19, x1
00000000002f1cdc	add	x0, x0, #0x28
00000000002f1ce0	mov	x1, x2
00000000002f1ce4	mov	x2, x3
00000000002f1ce8	bl	__ZNK13SequenceGraph25GetSharedEdgeBetweenNodesERKNS_4NodeES2_
00000000002f1cec	cbz	x0, 0x2f1e2c
00000000002f1cf0	mov	x21, x0
00000000002f1cf4	ldr	w8, [x0]
00000000002f1cf8	cmp	w8, #0x3
00000000002f1cfc	b.ne	0x2f1e2c
00000000002f1d00	ldr	x0, [x20, #0x8]
00000000002f1d04	bl	__ZNK6CDAtom18GetExpandedResidueEv
00000000002f1d08	cbz	x0, 0x2f1d18
00000000002f1d0c	ldr	x0, [x22, #0x8]
00000000002f1d10	bl	__ZNK6CDAtom18GetExpandedResidueEv
00000000002f1d14	cbz	x0, 0x2f1d54
00000000002f1d18	ldr	x0, [x22, #0x8]
00000000002f1d1c	bl	__ZNK6CDAtom18GetExpandedResidueEv
00000000002f1d20	ldr	x8, [x21, #0x8]
00000000002f1d24	ldr	x9, [x8, #0xf0]
00000000002f1d28	str	x9, [sp, #0x38]
00000000002f1d2c	cbz	x9, 0x2f1d8c
00000000002f1d30	mov	x22, x0
00000000002f1d34	add	x0, x0, #0x10
00000000002f1d38	add	x1, sp, #0x38
00000000002f1d3c	bl	__ZNKSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE4findIPKS1_EENS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEERKT_
00000000002f1d40	add	x9, x22, #0x18
00000000002f1d44	ldr	x8, [x21, #0x8]
00000000002f1d48	cmp	x9, x0
00000000002f1d4c	b.ne	0x2f1d94
00000000002f1d50	b	0x2f1d8c
00000000002f1d54	ldr	x0, [x20, #0x8]
00000000002f1d58	bl	__ZNK6CDAtom18GetExpandedResidueEv
00000000002f1d5c	ldr	x8, [x21, #0x8]
00000000002f1d60	ldr	x9, [x8, #0xf0]
00000000002f1d64	str	x9, [sp, #0x38]
00000000002f1d68	cbz	x9, 0x2f1d94
00000000002f1d6c	mov	x22, x0
00000000002f1d70	add	x0, x0, #0x10
00000000002f1d74	add	x1, sp, #0x38
00000000002f1d78	bl	__ZNKSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE4findIPKS1_EENS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEERKT_
00000000002f1d7c	add	x9, x22, #0x18
00000000002f1d80	ldr	x8, [x21, #0x8]
00000000002f1d84	cmp	x9, x0
00000000002f1d88	b.eq	0x2f1d94
00000000002f1d8c	add	x8, x8, #0xf0
00000000002f1d90	b	0x2f1d98
00000000002f1d94	add	x8, x8, #0xf8
00000000002f1d98	ldr	x21, [x8]
00000000002f1d9c	cbz	x21, 0x2f1e2c
00000000002f1da0	ldr	x0, [x20, #0x8]
00000000002f1da4	mov	w1, #0x1
00000000002f1da8	bl	__ZN18CDChemicalProperty27GetRAtomFromExpandedResidueERK6CDAtomi
00000000002f1dac	mov	x22, x0
00000000002f1db0	ldr	x0, [x20, #0x8]
00000000002f1db4	mov	w1, #0x2
00000000002f1db8	bl	__ZN18CDChemicalProperty27GetRAtomFromExpandedResidueERK6CDAtomi
00000000002f1dbc	cbz	x22, 0x2f1e2c
00000000002f1dc0	mov	x20, x0
00000000002f1dc4	cbz	x0, 0x2f1e2c
00000000002f1dc8	ldr	x8, [x21]
00000000002f1dcc	ldr	x9, [x8, #0x1f8]
00000000002f1dd0	add	x8, sp, #0x38
00000000002f1dd4	mov	x0, x21
00000000002f1dd8	blr	x9
00000000002f1ddc	ldr	d8, [sp, #0x38]
00000000002f1de0	ldr	x8, [x22]
00000000002f1de4	ldr	x9, [x8, #0x1f8]
00000000002f1de8	add	x8, sp, #0x20
00000000002f1dec	mov	x0, x22
00000000002f1df0	blr	x9
00000000002f1df4	ldr	d9, [sp, #0x20]
00000000002f1df8	ldr	x8, [x20]
00000000002f1dfc	ldr	x9, [x8, #0x1f8]
00000000002f1e00	add	x8, sp, #0x8
00000000002f1e04	mov	x0, x20
00000000002f1e08	blr	x9
00000000002f1e0c	ldr	d0, [sp, #0x8]
00000000002f1e10	fadd	d0, d9, d0
00000000002f1e14	fmov	d1, #-0.50000000
00000000002f1e18	fmul	d0, d0, d1
00000000002f1e1c	fadd	d0, d8, d0
00000000002f1e20	scvtf	d1, w19
00000000002f1e24	fadd	d0, d0, d1
00000000002f1e28	fcvtzs	w19, d0
00000000002f1e2c	mov	x0, x19
00000000002f1e30	ldp	x29, x30, [sp, #0x80]
00000000002f1e34	ldp	x20, x19, [sp, #0x70]
00000000002f1e38	ldp	x22, x21, [sp, #0x60]
00000000002f1e3c	ldp	d9, d8, [sp, #0x50]
00000000002f1e40	add	sp, sp, #0x90
00000000002f1e44	ret
```

### `SequenceGraphRegularGridAdaptor::SortComplementaryPairedSequenceFragments()`

- **符号原名**：`__ZN31SequenceGraphRegularGridAdaptor40SortComplementaryPairedSequenceFragmentsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：84 行

```asm
00000000002eff84	sub	sp, sp, #0xa0
00000000002eff88	stp	x22, x21, [sp, #0x70]
00000000002eff8c	stp	x20, x19, [sp, #0x80]
00000000002eff90	stp	x29, x30, [sp, #0x90]
00000000002eff94	add	x29, sp, #0x90
00000000002eff98	mov	x19, x0
00000000002eff9c	add	x20, x0, #0x28
00000000002effa0	mov	x0, x20
00000000002effa4	bl	__ZNK13SequenceGraph28GetBackboneWithHydrogenBondsEv
00000000002effa8	cbz	x0, 0x2f0098
00000000002effac	mov	x1, x0
00000000002effb0	ldr	x0, [x19]
00000000002effb4	cbnz	x0, 0x2f0040
00000000002effb8	add	x22, sp, #0x8
00000000002effbc	add	x8, sp, #0x8
00000000002effc0	mov	x0, x20
00000000002effc4	bl	__ZN16BackboneTreeNode18CreateBackboneTreeERK13SequenceGraphRKNSt3__16vectorIPKNS0_4NodeENS3_9allocatorIS7_EEEE
00000000002effc8	mov	w0, #0x58
00000000002effcc	bl	0x5759bc ; symbol stub for: __Znwm
00000000002effd0	mov	x20, x0
00000000002effd4	ldur	q0, [sp, #0x8]
00000000002effd8	str	q0, [x0]
00000000002effdc	ldr	x8, [sp, #0x18]
00000000002effe0	str	x8, [x0, #0x10]
00000000002effe4	stp	xzr, xzr, [sp, #0x8]
00000000002effe8	str	xzr, [sp, #0x18]
00000000002effec	ldur	q0, [sp, #0x20]
00000000002efff0	stur	q0, [x0, #0x18]
00000000002efff4	ldr	x8, [sp, #0x30]
00000000002efff8	add	x0, x0, #0x30
00000000002efffc	add	x21, x22, #0x30
00000000002f0000	str	x8, [x20, #0x28]
00000000002f0004	mov	x1, x21
00000000002f0008	bl	__ZNSt3__112__hash_tableIP6CDAtomNS_4hashIS2_EENS_8equal_toIS2_EENS_9allocatorIS2_EEEC2EOS9_
00000000002f000c	stur	xzr, [x29, #-0x30]
00000000002f0010	mov	x0, x19
00000000002f0014	mov	x1, x20
00000000002f0018	bl	__ZNSt3__110unique_ptrI16BackboneTreeNodeNS_14default_deleteIS1_EEE5resetB8ue170006EPS1_
00000000002f001c	sub	x0, x29, #0x30
00000000002f0020	mov	x1, #0x0
00000000002f0024	bl	__ZNSt3__110unique_ptrI16BackboneTreeNodeNS_14default_deleteIS1_EEE5resetB8ue170006EPS1_
00000000002f0028	mov	x0, x21
00000000002f002c	bl	__ZNSt3__112__hash_tableIP6CDAtomNS_4hashIS2_EENS_8equal_toIS2_EENS_9allocatorIS2_EEED2Ev
00000000002f0030	stur	x22, [x29, #-0x28]
00000000002f0034	sub	x0, x29, #0x28
00000000002f0038	bl	__ZNSt3__16vectorINS_10unique_ptrI16BackboneTreeNodeNS_14default_deleteIS2_EEEENS_9allocatorIS5_EEE16__destroy_vectorclB8ue170006Ev
00000000002f003c	ldr	x0, [x19]
00000000002f0040	add	x20, sp, #0x8
00000000002f0044	stp	xzr, xzr, [sp, #0x10]
00000000002f0048	add	x8, x20, #0x8
00000000002f004c	str	x8, [sp, #0x8]
00000000002f0050	add	x2, sp, #0x8
00000000002f0054	mov	x1, #0x0
00000000002f0058	bl	__ZN12_GLOBAL__N_119AddToBackboneDepthsERK16BackboneTreeNodemRNSt3__13mapIPKN13SequenceGraph4NodeEmNS3_4lessIS8_EENS3_9allocatorINS3_4pairIKS8_mEEEEEE
00000000002f005c	ldp	x0, x1, [x19, #0x168]
00000000002f0060	subs	x8, x1, x0
00000000002f0064	asr	x8, x8, #3
00000000002f0068	clz	x8, x8
00000000002f006c	mov	w9, #0x7e
00000000002f0070	sub	x8, x9, x8, lsl #1
00000000002f0074	stur	x20, [x29, #-0x28]
00000000002f0078	cmp	x1, x0
00000000002f007c	csel	x3, xzr, x8, eq
00000000002f0080	sub	x2, x29, #0x28
00000000002f0084	mov	w4, #0x1
00000000002f0088	bl	__ZNSt3__111__introsortINS_17_ClassicAlgPolicyERZN31SequenceGraphRegularGridAdaptor40SortComplementaryPairedSequenceFragmentsEvE3$_0PNS_10unique_ptrINS2_16SequenceFragmentENS_14default_deleteIS6_EEEELb0EEEvT1_SB_T0_NS_15iterator_traitsISB_E15difference_typeEb
00000000002f008c	ldr	x1, [sp, #0x10]
00000000002f0090	add	x0, sp, #0x8
00000000002f0094	bl	__ZNSt3__16__treeINS_12__value_typeIPKN13SequenceGraph4NodeEmEENS_19__map_value_compareIS5_S6_NS_4lessIS5_EELb1EEENS_9allocatorIS6_EEE7destroyEPNS_11__tree_nodeIS6_PvEE
00000000002f0098	ldp	x29, x30, [sp, #0x90]
00000000002f009c	ldp	x20, x19, [sp, #0x80]
00000000002f00a0	ldp	x22, x21, [sp, #0x70]
00000000002f00a4	add	sp, sp, #0xa0
00000000002f00a8	ret
00000000002f00ac	mov	x19, x0
00000000002f00b0	add	x0, sp, #0x8
00000000002f00b4	bl	__ZN16BackboneTreeNodeD1Ev
00000000002f00b8	b	0x2f00cc
00000000002f00bc	mov	x19, x0
00000000002f00c0	ldr	x1, [sp, #0x10]
00000000002f00c4	add	x0, sp, #0x8
00000000002f00c8	bl	__ZNSt3__16__treeINS_12__value_typeIPKN13SequenceGraph4NodeEmEENS_19__map_value_compareIS5_S6_NS_4lessIS5_EELb1EEENS_9allocatorIS6_EEE7destroyEPNS_11__tree_nodeIS6_PvEE
00000000002f00cc	mov	x0, x19
00000000002f00d0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `SequenceGraphRegularGridAdaptor::Build()`

- **符号原名**：`__ZN31SequenceGraphRegularGridAdaptor5BuildEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：81 行

```asm
00000000002ee1fc	sub	sp, sp, #0x60
00000000002ee200	stp	x24, x23, [sp, #0x20]
00000000002ee204	stp	x22, x21, [sp, #0x30]
00000000002ee208	stp	x20, x19, [sp, #0x40]
00000000002ee20c	stp	x29, x30, [sp, #0x50]
00000000002ee210	add	x29, sp, #0x50
00000000002ee214	mov	x19, x0
00000000002ee218	ldr	d0, [x0, #0x180]
00000000002ee21c	adrp	x8, 674 ; 0x590000
00000000002ee220	ldr	d1, [x8, #0x30]
00000000002ee224	fmul	d0, d0, d1
00000000002ee228	fcvtzs	w22, d0
00000000002ee22c	add	x20, x0, #0x120
00000000002ee230	mov	w8, #0x2
00000000002ee234	str	w8, [sp, #0xc]
00000000002ee238	add	x23, sp, #0xc
00000000002ee23c	str	x23, [sp, #0x18]
00000000002ee240	adrp	x21, 908 ; 0x67a000
00000000002ee244	ldr	x21, [x21, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000002ee248	add	x1, sp, #0xc
00000000002ee24c	add	x3, sp, #0x18
00000000002ee250	add	x4, sp, #0x10
00000000002ee254	mov	x0, x20
00000000002ee258	mov	x2, x21
00000000002ee25c	bl	__ZNSt3__16__treeINS_12__value_typeIN13SequenceGraph8EdgeTypeEiEENS_19__map_value_compareIS3_S4_NS_4lessIS3_EELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIS3_JRKNS_21piecewise_construct_tENS_5tupleIJOS3_EEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
00000000002ee260	str	w22, [x0, #0x20]
00000000002ee264	ldr	d0, [x19, #0x180]
00000000002ee268	adrp	x8, 679 ; 0x595000
00000000002ee26c	ldr	d1, [x8, #0xe18]
00000000002ee270	fmul	d0, d0, d1
00000000002ee274	fcvtzs	w22, d0
00000000002ee278	mov	w8, #0x3
00000000002ee27c	str	w8, [sp, #0xc]
00000000002ee280	str	x23, [sp, #0x18]
00000000002ee284	add	x1, sp, #0xc
00000000002ee288	add	x3, sp, #0x18
00000000002ee28c	add	x4, sp, #0x10
00000000002ee290	mov	x0, x20
00000000002ee294	mov	x2, x21
00000000002ee298	bl	__ZNSt3__16__treeINS_12__value_typeIN13SequenceGraph8EdgeTypeEiEENS_19__map_value_compareIS3_S4_NS_4lessIS3_EELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIS3_JRKNS_21piecewise_construct_tENS_5tupleIJOS3_EEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
00000000002ee29c	str	w22, [x0, #0x20]
00000000002ee2a0	add	x20, x19, #0x28
00000000002ee2a4	mov	x0, x20
00000000002ee2a8	bl	__ZNK13SequenceGraph8GetNodesEv
00000000002ee2ac	ldp	x22, x23, [x0]
00000000002ee2b0	cmp	x22, x23
00000000002ee2b4	b.eq	0x2ee2dc
00000000002ee2b8	add	x21, x19, #0x138
00000000002ee2bc	ldr	x8, [x22], #0x10
00000000002ee2c0	str	x8, [sp, #0x18]
00000000002ee2c4	add	x1, sp, #0x18
00000000002ee2c8	add	x2, sp, #0x18
00000000002ee2cc	mov	x0, x21
00000000002ee2d0	bl	__ZNSt3__16__treeIPKN13SequenceGraph4NodeEN31SequenceGraphRegularGridAdaptor17CompareByObjectIDENS_9allocatorIS4_EEE25__emplace_unique_key_argsIS4_JS4_EEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
00000000002ee2d4	cmp	x22, x23
00000000002ee2d8	b.ne	0x2ee2bc
00000000002ee2dc	mov	x1, x20
00000000002ee2e0	bl	__ZNK31SequenceGraphRegularGridAdaptor28InitialCleanExpandedResiduesERK13SequenceGraph
00000000002ee2e4	mov	x0, x19
00000000002ee2e8	bl	__ZN31SequenceGraphRegularGridAdaptor30BuildSequenceFragmentBackbonesEv
00000000002ee2ec	mov	x0, x19
00000000002ee2f0	bl	__ZN31SequenceGraphRegularGridAdaptor21SortSequenceFragmentsEv
00000000002ee2f4	ldp	x9, x8, [x19, #0x168]
00000000002ee2f8	cmp	x8, x9
00000000002ee2fc	b.eq	0x2ee328
00000000002ee300	mov	x0, x19
00000000002ee304	bl	__ZN31SequenceGraphRegularGridAdaptor9BuildGridEv
00000000002ee308	ldrb	w8, [x19, #0xb0]
00000000002ee30c	cbz	w8, 0x2ee318
00000000002ee310	mov	x0, x19
00000000002ee314	bl	__ZN31SequenceGraphRegularGridAdaptor40SortComplementaryPairedSequenceFragmentsEv
00000000002ee318	mov	x0, x19
00000000002ee31c	bl	__ZN31SequenceGraphRegularGridAdaptor24AdjustRowsToAvoidOverlapEv
00000000002ee320	mov	x0, x19
00000000002ee324	bl	__ZN31SequenceGraphRegularGridAdaptor21CleanUnlinkedBranchesEv
00000000002ee328	ldp	x29, x30, [sp, #0x50]
00000000002ee32c	ldp	x20, x19, [sp, #0x40]
00000000002ee330	ldp	x22, x21, [sp, #0x30]
00000000002ee334	ldp	x24, x23, [sp, #0x20]
00000000002ee338	add	sp, sp, #0x60
00000000002ee33c	ret
```

### `SequenceGraphRegularGridAdaptor::AdjustRowsToAvoidOverlap()`

- **符号原名**：`__ZN31SequenceGraphRegularGridAdaptor24AdjustRowsToAvoidOverlapEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：76 行

```asm
00000000002f00d4	sub	sp, sp, #0x80
00000000002f00d8	stp	d9, d8, [sp, #0x20]
00000000002f00dc	stp	x26, x25, [sp, #0x30]
00000000002f00e0	stp	x24, x23, [sp, #0x40]
00000000002f00e4	stp	x22, x21, [sp, #0x50]
00000000002f00e8	stp	x20, x19, [sp, #0x60]
00000000002f00ec	stp	x29, x30, [sp, #0x70]
00000000002f00f0	add	x29, sp, #0x70
00000000002f00f4	ldp	x23, x24, [x0, #0x168]
00000000002f00f8	cmp	x23, x24
00000000002f00fc	b.eq	0x2f01e4
00000000002f0100	mov	x19, x0
00000000002f0104	add	x20, x0, #0xf0
00000000002f0108	movi	d0, #0000000000000000
00000000002f010c	adrp	x8, 672 ; 0x590000
00000000002f0110	ldr	d8, [x8, #0x30]
00000000002f0114	add	x25, sp, #0x8
00000000002f0118	adrp	x21, 906 ; 0x67a000
00000000002f011c	ldr	x21, [x21, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000002f0120	ldr	x9, [x19, #0x168]
00000000002f0124	ldr	x8, [x23]
00000000002f0128	ldr	x9, [x9]
00000000002f012c	cmp	x8, x9
00000000002f0130	b.eq	0x2f0154
00000000002f0134	ldr	w9, [x8, #0x4c]
00000000002f0138	scvtf	d1, w9
00000000002f013c	fadd	d0, d0, d1
00000000002f0140	ldr	w9, [x8, #0x58]
00000000002f0144	scvtf	d1, w9
00000000002f0148	fadd	d0, d0, d1
00000000002f014c	fcvtzs	w9, d0
00000000002f0150	str	w9, [x8, #0x58]
00000000002f0154	ldr	x26, [x8, #0x28]
00000000002f0158	cbz	x26, 0x2f01bc
00000000002f015c	ldr	x1, [x26, #0x10]
00000000002f0160	str	x1, [sp, #0x8]
00000000002f0164	mov	x0, x19
00000000002f0168	bl	__ZN31SequenceGraphRegularGridAdaptor24GetGridNodeFromGraphNodeERKN13SequenceGraph4NodeE
00000000002f016c	mov	x22, x0
00000000002f0170	ldr	x8, [x23]
00000000002f0174	ldr	w8, [x8, #0x58]
00000000002f0178	ldr	w9, [x0]
00000000002f017c	add	w8, w9, w8
00000000002f0180	str	w8, [x0]
00000000002f0184	str	x25, [sp, #0x18]
00000000002f0188	add	x1, sp, #0x8
00000000002f018c	add	x3, sp, #0x18
00000000002f0190	add	x4, sp, #0x10
00000000002f0194	mov	x0, x20
00000000002f0198	mov	x2, x21
00000000002f019c	bl	__ZNSt3__16__treeINS_12__value_typeIPKN13SequenceGraph4NodeEN20cceLayoutRegularGrid4NodeEEENS_19__map_value_compareIS5_S8_NS_4lessIS5_EELb1EEENS_9allocatorIS8_EEE25__emplace_unique_key_argsIS5_JRKNS_21piecewise_construct_tENS_5tupleIJRKS5_EEENSK_IJEEEEEENS_4pairINS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
00000000002f01a0	ldr	q0, [x22]
00000000002f01a4	ldur	q1, [x22, #0xc]
00000000002f01a8	stur	q1, [x0, #0x34]
00000000002f01ac	stur	q0, [x0, #0x28]
00000000002f01b0	ldr	x26, [x26]
00000000002f01b4	cbnz	x26, 0x2f015c
00000000002f01b8	ldr	x8, [x23]
00000000002f01bc	ldr	w9, [x8, #0x58]
00000000002f01c0	ldr	w8, [x8, #0x48]
00000000002f01c4	add	w8, w8, w9
00000000002f01c8	scvtf	d0, w8
00000000002f01cc	ldr	d1, [x19, #0x180]
00000000002f01d0	fmul	d1, d1, d8
00000000002f01d4	fadd	d0, d1, d0
00000000002f01d8	add	x23, x23, #0x8
00000000002f01dc	cmp	x23, x24
00000000002f01e0	b.ne	0x2f0120
00000000002f01e4	ldp	x29, x30, [sp, #0x70]
00000000002f01e8	ldp	x20, x19, [sp, #0x60]
00000000002f01ec	ldp	x22, x21, [sp, #0x50]
00000000002f01f0	ldp	x24, x23, [sp, #0x40]
00000000002f01f4	ldp	x26, x25, [sp, #0x30]
00000000002f01f8	ldp	d9, d8, [sp, #0x20]
00000000002f01fc	add	sp, sp, #0x80
00000000002f0200	ret
```

### `SequenceGraphRegularGridAdaptor::SortSequenceFragments()`

- **符号原名**：`__ZN31SequenceGraphRegularGridAdaptor21SortSequenceFragmentsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：74 行

```asm
00000000002efb54	stp	x24, x23, [sp, #-0x40]!
00000000002efb58	stp	x22, x21, [sp, #0x10]
00000000002efb5c	stp	x20, x19, [sp, #0x20]
00000000002efb60	stp	x29, x30, [sp, #0x30]
00000000002efb64	add	x29, sp, #0x30
00000000002efb68	mov	x19, x0
00000000002efb6c	ldr	x0, [x0, #0x168]
00000000002efb70	ldr	x1, [x19, #0x170]
00000000002efb74	subs	x8, x1, x0
00000000002efb78	asr	x8, x8, #3
00000000002efb7c	clz	x8, x8
00000000002efb80	mov	w9, #0x7e
00000000002efb84	sub	x8, x9, x8, lsl #1
00000000002efb88	cmp	x1, x0
00000000002efb8c	csel	x2, xzr, x8, eq
00000000002efb90	mov	w3, #0x1
00000000002efb94	bl	__ZNSt3__111__introsortINS_17_ClassicAlgPolicyERZN31SequenceGraphRegularGridAdaptor21SortSequenceFragmentsEvE3$_1PNS_10unique_ptrINS2_16SequenceFragmentENS_14default_deleteIS6_EEEELb0EEEvT1_SB_T0_NS_15iterator_traitsISB_E15difference_typeEb
00000000002efb98	ldp	x21, x22, [x19, #0x168]
00000000002efb9c	sub	x8, x22, x21
00000000002efba0	asr	x23, x8, #3
00000000002efba4	cmp	x8, #0x1
00000000002efba8	b.lt	0x2efbc0
00000000002efbac	mov	x0, x23
00000000002efbb0	bl	__ZNSt3__120get_temporary_bufferB8ue170006INS_10unique_ptrIN31SequenceGraphRegularGridAdaptor16SequenceFragmentENS_14default_deleteIS3_EEEEEENS_4pairIPT_lEEl
00000000002efbb4	mov	x20, x0
00000000002efbb8	mov	x4, x1
00000000002efbbc	b	0x2efbc8
00000000002efbc0	mov	x20, #0x0
00000000002efbc4	mov	x4, #0x0
00000000002efbc8	mov	x0, x21
00000000002efbcc	mov	x1, x22
00000000002efbd0	mov	x2, x23
00000000002efbd4	mov	x3, x20
00000000002efbd8	bl	__ZNSt3__113__stable_sortINS_17_ClassicAlgPolicyERZN31SequenceGraphRegularGridAdaptor21SortSequenceFragmentsEvE3$_2NS_11__wrap_iterIPNS_10unique_ptrINS2_16SequenceFragmentENS_14default_deleteIS7_EEEEEEEEvT1_SD_T0_NS_15iterator_traitsISD_E15difference_typeEPNSG_10value_typeEl
00000000002efbdc	cbz	x20, 0x2efbe8
00000000002efbe0	mov	x0, x20
00000000002efbe4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002efbe8	ldr	x8, [x19, #0x8]
00000000002efbec	ldrb	w8, [x8, #0x21a]
00000000002efbf0	cbz	w8, 0x2efc30
00000000002efbf4	ldp	x9, x8, [x19, #0x168]
00000000002efbf8	cmp	x9, x8
00000000002efbfc	b.eq	0x2efc30
00000000002efc00	sub	x8, x8, #0x8
00000000002efc04	cmp	x8, x9
00000000002efc08	b.ls	0x2efc30
00000000002efc0c	add	x9, x9, #0x8
00000000002efc10	ldur	x10, [x9, #-0x8]
00000000002efc14	ldr	x11, [x8]
00000000002efc18	stur	x11, [x9, #-0x8]
00000000002efc1c	str	x10, [x8], #-0x8
00000000002efc20	add	x10, x9, #0x8
00000000002efc24	cmp	x9, x8
00000000002efc28	mov	x9, x10
00000000002efc2c	b.lo	0x2efc10
00000000002efc30	ldrb	w8, [x19, #0xb0]
00000000002efc34	cbz	w8, 0x2efc50
00000000002efc38	mov	x0, x19
00000000002efc3c	ldp	x29, x30, [sp, #0x30]
00000000002efc40	ldp	x20, x19, [sp, #0x20]
00000000002efc44	ldp	x22, x21, [sp, #0x10]
00000000002efc48	ldp	x24, x23, [sp], #0x40
00000000002efc4c	b	__ZN31SequenceGraphRegularGridAdaptor40SortComplementaryPairedSequenceFragmentsEv
00000000002efc50	ldp	x29, x30, [sp, #0x30]
00000000002efc54	ldp	x20, x19, [sp, #0x20]
00000000002efc58	ldp	x22, x21, [sp, #0x10]
00000000002efc5c	ldp	x24, x23, [sp], #0x40
00000000002efc60	ret
00000000002efc64	mov	x19, x0
00000000002efc68	cbz	x20, 0x2efc74
00000000002efc6c	mov	x0, x20
00000000002efc70	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000002efc74	mov	x0, x19
00000000002efc78	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `SequenceGraphRegularGridAdaptor::SetGridNodeWidthAndHeight(SequenceGraph::Node const*, cceLayoutRegularGrid::Node&)`

- **符号原名**：`__ZN31SequenceGraphRegularGridAdaptor25SetGridNodeWidthAndHeightEPKN13SequenceGraph4NodeERN20cceLayoutRegularGrid4NodeE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：73 行

```asm
00000000002f0c54	sub	sp, sp, #0x70
00000000002f0c58	stp	d9, d8, [sp, #0x20]
00000000002f0c5c	stp	x24, x23, [sp, #0x30]
00000000002f0c60	stp	x22, x21, [sp, #0x40]
00000000002f0c64	stp	x20, x19, [sp, #0x50]
00000000002f0c68	stp	x29, x30, [sp, #0x60]
00000000002f0c6c	add	x29, sp, #0x60
00000000002f0c70	mov	x19, x2
00000000002f0c74	mov	x21, x1
00000000002f0c78	mov	x20, x0
00000000002f0c7c	mov	x0, x1
00000000002f0c80	bl	__ZN13SequenceGraph22IsExpandedBackboneNodeERKNS_4NodeE
00000000002f0c84	cbz	w0, 0x2f0d10
00000000002f0c88	ldr	x0, [x21, #0x8]
00000000002f0c8c	mov	w1, #0x1
00000000002f0c90	bl	__ZN18CDChemicalProperty27GetRAtomFromExpandedResidueERK6CDAtomi
00000000002f0c94	mov	x22, x0
00000000002f0c98	ldr	x0, [x21, #0x8]
00000000002f0c9c	mov	w1, #0x2
00000000002f0ca0	bl	__ZN18CDChemicalProperty27GetRAtomFromExpandedResidueERK6CDAtomi
00000000002f0ca4	mov	x24, x0
00000000002f0ca8	ldr	x0, [x21, #0x8]
00000000002f0cac	mov	w1, #0x3
00000000002f0cb0	bl	__ZN18CDChemicalProperty27GetRAtomFromExpandedResidueERK6CDAtomi
00000000002f0cb4	movi	d8, #0000000000000000
00000000002f0cb8	cmp	x22, #0x0
00000000002f0cbc	ccmp	x24, #0x0, #0x4, ne
00000000002f0cc0	b.eq	0x2f0d44
00000000002f0cc4	mov	x23, x0
00000000002f0cc8	mov	x0, x21
00000000002f0ccc	bl	__ZN13SequenceGraph22IsExpandedBackboneNodeERKNS_4NodeE
00000000002f0cd0	cbz	w0, 0x2f0d44
00000000002f0cd4	str	wzr, [sp]
00000000002f0cd8	mov	x3, sp
00000000002f0cdc	mov	x1, x22
00000000002f0ce0	mov	x2, x24
00000000002f0ce4	bl	__ZNK31SequenceGraphRegularGridAdaptor34GetDistanceBetweenConnectionPointsEPK6CDAtomS2_RKN13SequenceGraph8EdgeTypeE
00000000002f0ce8	fmov	d9, d0
00000000002f0cec	cbz	x23, 0x2f0d48
00000000002f0cf0	mov	w8, #0x2
00000000002f0cf4	str	w8, [sp]
00000000002f0cf8	mov	x3, sp
00000000002f0cfc	mov	x1, x22
00000000002f0d00	mov	x2, x23
00000000002f0d04	bl	__ZNK31SequenceGraphRegularGridAdaptor34GetDistanceBetweenConnectionPointsEPK6CDAtomS2_RKN13SequenceGraph8EdgeTypeE
00000000002f0d08	fmov	d8, d0
00000000002f0d0c	b	0x2f0d48
00000000002f0d10	mov	x0, x21
00000000002f0d14	bl	__ZN13SequenceGraph22IsExpandedBranchedNodeERKNS_4NodeE
00000000002f0d18	movi	d8, #0000000000000000
00000000002f0d1c	movi	d9, #0000000000000000
00000000002f0d20	cbz	w0, 0x2f0d48
00000000002f0d24	ldr	x0, [x21, #0x8]
00000000002f0d28	mov	x8, sp
00000000002f0d2c	bl	__ZN14SequenceHelper26GetBoundsOfExpandedResidueERK6CDAtom
00000000002f0d30	ldp	d0, d1, [sp, #0x10]
00000000002f0d34	ldp	d2, d3, [sp]
00000000002f0d38	fsub	d8, d0, d2
00000000002f0d3c	fsub	d9, d1, d3
00000000002f0d40	b	0x2f0d48
00000000002f0d44	movi	d9, #0000000000000000
00000000002f0d48	add	x0, x20, #0x10
00000000002f0d4c	mov	x1, x19
00000000002f0d50	fmov	d0, d9
00000000002f0d54	fmov	d1, d8
00000000002f0d58	bl	0x573f58 ; symbol stub for: __ZN20cceLayoutRegularGrid21SetNodeWidthAndHeightERNS_4NodeEdd
00000000002f0d5c	ldp	x29, x30, [sp, #0x60]
00000000002f0d60	ldp	x20, x19, [sp, #0x50]
00000000002f0d64	ldp	x22, x21, [sp, #0x40]
00000000002f0d68	ldp	x24, x23, [sp, #0x30]
00000000002f0d6c	ldp	d9, d8, [sp, #0x20]
00000000002f0d70	add	sp, sp, #0x70
00000000002f0d74	ret
```

### `SequenceGraphRegularGridAdaptor::UpdateMaxDepthAndMaxSecondaryDepth(bool, SequenceGraphRegularGridAdaptor::SequenceFragment&, SequenceGraph::Node const*)`

- **符号原名**：`__ZN31SequenceGraphRegularGridAdaptor34UpdateMaxDepthAndMaxSecondaryDepthEbRNS_16SequenceFragmentEPKN13SequenceGraph4NodeE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：64 行

```asm
00000000002f1438	sub	sp, sp, #0x50
00000000002f143c	stp	x22, x21, [sp, #0x20]
00000000002f1440	stp	x20, x19, [sp, #0x30]
00000000002f1444	stp	x29, x30, [sp, #0x40]
00000000002f1448	add	x29, sp, #0x40
00000000002f144c	mov	x21, x3
00000000002f1450	mov	x19, x2
00000000002f1454	mov	x20, x1
00000000002f1458	mov	x22, x0
00000000002f145c	mov	x0, x3
00000000002f1460	bl	__ZN13SequenceGraph22IsExpandedBackboneNodeERKNS_4NodeE
00000000002f1464	cbz	w0, 0x2f14c0
00000000002f1468	ldr	x20, [x21, #0x8]
00000000002f146c	mov	x8, sp
00000000002f1470	mov	x0, x20
00000000002f1474	bl	__ZN14SequenceHelper26GetBoundsOfExpandedResidueERK6CDAtom
00000000002f1478	ldr	d0, [sp, #0x18]
00000000002f147c	ldr	d1, [sp, #0x8]
00000000002f1480	fsub	d0, d0, d1
00000000002f1484	mov	x0, x20
00000000002f1488	fmov	d1, d0
00000000002f148c	bl	__ZN12_GLOBAL__N_140GetDepthOfVerticalSliceOfExpandedResidueERK6CDAtomdd
00000000002f1490	ldr	w8, [x19, #0x48]
00000000002f1494	scvtf	d2, w8
00000000002f1498	fcmp	d0, d2
00000000002f149c	b.le	0x2f14a8
00000000002f14a0	fcvtzs	w8, d0
00000000002f14a4	str	w8, [x19, #0x48]
00000000002f14a8	ldr	w8, [x19, #0x4c]
00000000002f14ac	scvtf	d0, w8
00000000002f14b0	fcmp	d1, d0
00000000002f14b4	b.le	0x2f1524
00000000002f14b8	fcvtzs	w8, d1
00000000002f14bc	b	0x2f1504
00000000002f14c0	mov	x0, x22
00000000002f14c4	mov	x1, x21
00000000002f14c8	bl	__ZN31SequenceGraphRegularGridAdaptor24GetGridNodeFromGraphNodeERKN13SequenceGraph4NodeE
00000000002f14cc	ldr	w8, [x0]
00000000002f14d0	cmp	w8, #0x0
00000000002f14d4	cneg	w8, w8, mi
00000000002f14d8	scvtf	d0, w8
00000000002f14dc	ldr	d1, [x0, #0x10]
00000000002f14e0	fmov	d2, #0.50000000
00000000002f14e4	fmul	d1, d1, d2
00000000002f14e8	fadd	d0, d1, d0
00000000002f14ec	cbz	w20, 0x2f150c
00000000002f14f0	ldr	w8, [x19, #0x4c]
00000000002f14f4	scvtf	d1, w8
00000000002f14f8	fcmp	d0, d1
00000000002f14fc	b.le	0x2f1524
00000000002f1500	fcvtzs	w8, d0
00000000002f1504	str	w8, [x19, #0x4c]
00000000002f1508	b	0x2f1524
00000000002f150c	ldr	w8, [x19, #0x48]
00000000002f1510	scvtf	d1, w8
00000000002f1514	fcmp	d0, d1
00000000002f1518	b.le	0x2f1524
00000000002f151c	fcvtzs	w8, d0
00000000002f1520	str	w8, [x19, #0x48]
00000000002f1524	ldp	x29, x30, [sp, #0x40]
00000000002f1528	ldp	x20, x19, [sp, #0x30]
00000000002f152c	ldp	x22, x21, [sp, #0x20]
00000000002f1530	add	sp, sp, #0x50
00000000002f1534	ret
```

### `SequenceGraphRegularGridAdaptor::~SequenceGraphRegularGridAdaptor()`

- **符号原名**：`__ZN31SequenceGraphRegularGridAdaptorD2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：60 行

```asm
00000000000d0f60	sub	sp, sp, #0x30
00000000000d0f64	stp	x20, x19, [sp, #0x10]
00000000000d0f68	stp	x29, x30, [sp, #0x20]
00000000000d0f6c	add	x29, sp, #0x20
00000000000d0f70	mov	x19, x0
00000000000d0f74	add	x8, x0, #0x168
00000000000d0f78	str	x8, [sp, #0x8]
00000000000d0f7c	add	x0, sp, #0x8
00000000000d0f80	bl	__ZNSt3__16vectorINS_10unique_ptrIN31SequenceGraphRegularGridAdaptor16SequenceFragmentENS_14default_deleteIS3_EEEENS_9allocatorIS6_EEE16__destroy_vectorclB8ue170006Ev
00000000000d0f84	add	x0, x19, #0x150
00000000000d0f88	ldr	x1, [x19, #0x158]
00000000000d0f8c	bl	__ZNSt3__16__treeIPKN13SequenceGraph4NodeENS_4lessIS4_EENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
00000000000d0f90	add	x0, x19, #0x138
00000000000d0f94	ldr	x1, [x19, #0x140]
00000000000d0f98	bl	__ZNSt3__16__treeIPKN13SequenceGraph4NodeEN31SequenceGraphRegularGridAdaptor17CompareByObjectIDENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
00000000000d0f9c	add	x0, x19, #0x120
00000000000d0fa0	ldr	x1, [x19, #0x128]
00000000000d0fa4	bl	__ZNSt3__16__treeINS_12__value_typeIN13SequenceGraph8EdgeTypeEiEENS_19__map_value_compareIS3_S4_NS_4lessIS3_EELb1EEENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
00000000000d0fa8	add	x0, x19, #0x108
00000000000d0fac	ldr	x1, [x19, #0x110]
00000000000d0fb0	bl	__ZNSt3__16__treeINS_12__value_typeIPK6CDAtomPN31SequenceGraphRegularGridAdaptor16SequenceFragmentEEENS_19__map_value_compareIS4_S8_NS_4lessIS4_EELb1EEENS_9allocatorIS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
00000000000d0fb4	add	x0, x19, #0xf0
00000000000d0fb8	ldr	x1, [x19, #0xf8]
00000000000d0fbc	bl	__ZNSt3__16__treeINS_12__value_typeIPKN13SequenceGraph4NodeEN20cceLayoutRegularGrid4NodeEEENS_19__map_value_compareIS5_S8_NS_4lessIS5_EELb1EEENS_9allocatorIS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
00000000000d0fc0	add	x0, x19, #0xd8
00000000000d0fc4	ldr	x1, [x19, #0xe0]
00000000000d0fc8	bl	__ZNSt3__16__treeIPKN13SequenceGraph4EdgeENS_4lessIS4_EENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
00000000000d0fcc	add	x0, x19, #0xc0
00000000000d0fd0	ldr	x1, [x19, #0xc8]
00000000000d0fd4	bl	__ZNSt3__16__treeIPKN13SequenceGraph4NodeENS_4lessIS4_EENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
00000000000d0fd8	add	x20, x19, #0x28
00000000000d0fdc	add	x0, x19, #0x88
00000000000d0fe0	bl	__ZNSt3__112__hash_tableINS_17__hash_value_typeIPKN13SequenceGraph4NodeENS_3setIS5_NS_4lessIS5_EENS_9allocatorIS5_EEEEEENS_22__unordered_map_hasherIS5_SC_NS_4hashIS5_EENS_8equal_toIS5_EELb1EEENS_21__unordered_map_equalIS5_SC_SH_SF_Lb1EEENS9_ISC_EEED2Ev
00000000000d0fe4	add	x8, x19, #0x70
00000000000d0fe8	str	x8, [sp, #0x8]
00000000000d0fec	add	x0, sp, #0x8
00000000000d0ff0	bl	__ZNSt3__16vectorINS0_IPKN13SequenceGraph4NodeENS_9allocatorIS4_EEEENS5_IS7_EEE16__destroy_vectorclB8ue170006Ev
00000000000d0ff4	add	x8, x19, #0x58
00000000000d0ff8	str	x8, [sp, #0x8]
00000000000d0ffc	add	x0, sp, #0x8
00000000000d1000	bl	__ZNSt3__16vectorINS0_IPKN13SequenceGraph4NodeENS_9allocatorIS4_EEEENS5_IS7_EEE16__destroy_vectorclB8ue170006Ev
00000000000d1004	add	x8, x19, #0x40
00000000000d1008	str	x8, [sp, #0x8]
00000000000d100c	add	x0, sp, #0x8
00000000000d1010	bl	__ZNSt3__16vectorINS_10shared_ptrIKN13SequenceGraph4EdgeEEENS_9allocatorIS5_EEE16__destroy_vectorclB8ue170006Ev
00000000000d1014	str	x20, [sp, #0x8]
00000000000d1018	add	x0, sp, #0x8
00000000000d101c	bl	__ZNSt3__16vectorINS_10shared_ptrIKN13SequenceGraph4NodeEEENS_9allocatorIS5_EEE16__destroy_vectorclB8ue170006Ev
00000000000d1020	ldr	x0, [x19, #0x10]
00000000000d1024	cbz	x0, 0xd1030
00000000000d1028	str	x0, [x19, #0x18]
00000000000d102c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000000d1030	mov	x0, x19
00000000000d1034	mov	x1, #0x0
00000000000d1038	bl	__ZNSt3__110unique_ptrI16BackboneTreeNodeNS_14default_deleteIS1_EEE5resetB8ue170006EPS1_
00000000000d103c	mov	x0, x19
00000000000d1040	ldp	x29, x30, [sp, #0x20]
00000000000d1044	ldp	x20, x19, [sp, #0x10]
00000000000d1048	add	sp, sp, #0x30
00000000000d104c	ret
```

### `SequenceGraphRegularGridAdaptor::GetDistanceBetweenConnectionPoints(CDAtom const*, CDAtom const*, SequenceGraph::EdgeType const&) const`

- **符号原名**：`__ZNK31SequenceGraphRegularGridAdaptor34GetDistanceBetweenConnectionPointsEPK6CDAtomS2_RKN13SequenceGraph8EdgeTypeE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：42 行

```asm
00000000002f0bac	sub	sp, sp, #0x60
00000000002f0bb0	stp	d9, d8, [sp, #0x30]
00000000002f0bb4	stp	x20, x19, [sp, #0x40]
00000000002f0bb8	stp	x29, x30, [sp, #0x50]
00000000002f0bbc	add	x29, sp, #0x50
00000000002f0bc0	movi	d0, #0000000000000000
00000000002f0bc4	cbz	x1, 0x2f0c40
00000000002f0bc8	cbz	x2, 0x2f0c40
00000000002f0bcc	mov	x19, x1
00000000002f0bd0	ldr	w8, [x3]
00000000002f0bd4	cbz	w8, 0x2f0c0c
00000000002f0bd8	ldr	x8, [x2]
00000000002f0bdc	ldr	x9, [x8, #0x1f8]
00000000002f0be0	add	x8, sp, #0x18
00000000002f0be4	mov	x0, x2
00000000002f0be8	blr	x9
00000000002f0bec	ldr	d8, [sp, #0x20]
00000000002f0bf0	ldr	x8, [x19]
00000000002f0bf4	ldr	x9, [x8, #0x1f8]
00000000002f0bf8	mov	x8, sp
00000000002f0bfc	mov	x0, x19
00000000002f0c00	blr	x9
00000000002f0c04	ldr	d0, [sp, #0x8]
00000000002f0c08	b	0x2f0c3c
00000000002f0c0c	ldr	x8, [x2]
00000000002f0c10	ldr	x9, [x8, #0x1f8]
00000000002f0c14	add	x8, sp, #0x18
00000000002f0c18	mov	x0, x2
00000000002f0c1c	blr	x9
00000000002f0c20	ldr	d8, [sp, #0x18]
00000000002f0c24	ldr	x8, [x19]
00000000002f0c28	ldr	x9, [x8, #0x1f8]
00000000002f0c2c	mov	x8, sp
00000000002f0c30	mov	x0, x19
00000000002f0c34	blr	x9
00000000002f0c38	ldr	d0, [sp]
00000000002f0c3c	fabd	d0, d8, d0
00000000002f0c40	ldp	x29, x30, [sp, #0x50]
00000000002f0c44	ldp	x20, x19, [sp, #0x40]
00000000002f0c48	ldp	d9, d8, [sp, #0x30]
00000000002f0c4c	add	sp, sp, #0x60
00000000002f0c50	ret
```

### `SequenceGraphRegularGridAdaptor::GetGridNodeFromGraphNode(SequenceGraph::Node const&)`

- **符号原名**：`__ZN31SequenceGraphRegularGridAdaptor24GetGridNodeFromGraphNodeERKN13SequenceGraph4NodeE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：35 行

```asm
00000000002f0d78	sub	sp, sp, #0x30
00000000002f0d7c	stp	x29, x30, [sp, #0x20]
00000000002f0d80	add	x29, sp, #0x20
00000000002f0d84	mov	x8, x0
00000000002f0d88	ldr	x9, [x8, #0xf8]!
00000000002f0d8c	cbz	x9, 0x2f0dc8
00000000002f0d90	sub	x0, x8, #0x8
00000000002f0d94	mov	x10, x8
00000000002f0d98	ldr	x11, [x9, #0x20]
00000000002f0d9c	add	x12, x9, #0x8
00000000002f0da0	cmp	x11, x1
00000000002f0da4	csel	x11, x12, x9, lo
00000000002f0da8	csel	x10, x10, x9, lo
00000000002f0dac	ldr	x9, [x11]
00000000002f0db0	cbnz	x9, 0x2f0d98
00000000002f0db4	cmp	x10, x8
00000000002f0db8	b.eq	0x2f0dc8
00000000002f0dbc	ldr	x8, [x10, #0x20]
00000000002f0dc0	cmp	x8, x1
00000000002f0dc4	b.ls	0x2f0dd0
00000000002f0dc8	mov	x0, #0x0
00000000002f0dcc	b	0x2f0df8
00000000002f0dd0	str	x1, [sp, #0x8]
00000000002f0dd4	add	x8, sp, #0x8
00000000002f0dd8	stur	x8, [x29, #-0x8]
00000000002f0ddc	adrp	x2, 906 ; 0x67a000
00000000002f0de0	ldr	x2, [x2, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000002f0de4	add	x1, sp, #0x8
00000000002f0de8	sub	x3, x29, #0x8
00000000002f0dec	add	x4, sp, #0x10
00000000002f0df0	bl	__ZNSt3__16__treeINS_12__value_typeIPKN13SequenceGraph4NodeEN20cceLayoutRegularGrid4NodeEEENS_19__map_value_compareIS5_S8_NS_4lessIS5_EELb1EEENS_9allocatorIS8_EEE25__emplace_unique_key_argsIS5_JRKNS_21piecewise_construct_tENS_5tupleIJOS5_EEENSK_IJEEEEEENS_4pairINS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
00000000002f0df4	add	x0, x0, #0x28
00000000002f0df8	ldp	x29, x30, [sp, #0x20]
00000000002f0dfc	add	sp, sp, #0x30
00000000002f0e00	ret
```

### `SequenceGraphRegularGridAdaptor::SequenceFragment::~SequenceFragment()`

- **符号原名**：`__ZN31SequenceGraphRegularGridAdaptor16SequenceFragmentD1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：15 行

```asm
00000000002f3d8c	stp	x20, x19, [sp, #-0x20]!
00000000002f3d90	stp	x29, x30, [sp, #0x10]
00000000002f3d94	add	x29, sp, #0x10
00000000002f3d98	mov	x19, x0
00000000002f3d9c	add	x0, x0, #0x68
00000000002f3da0	bl	__ZNSt3__15dequeIPK6CDAtomNS_9allocatorIS3_EEED2B8ue170006Ev
00000000002f3da4	add	x0, x19, #0x18
00000000002f3da8	bl	__ZNSt3__112__hash_tableIPKN13SequenceGraph4NodeENS_4hashIS4_EENS_8equal_toIS4_EENS_9allocatorIS4_EEED2Ev
00000000002f3dac	ldr	x1, [x19, #0x8]
00000000002f3db0	mov	x0, x19
00000000002f3db4	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000002f3db8	mov	x0, x19
00000000002f3dbc	ldp	x29, x30, [sp, #0x10]
00000000002f3dc0	ldp	x20, x19, [sp], #0x20
00000000002f3dc4	ret
```

