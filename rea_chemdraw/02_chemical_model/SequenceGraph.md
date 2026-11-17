# 类反汇编规范：`SequenceGraph`

- **所属子系统**：`02_chemical_model`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：58

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `SequenceGraph::~SequenceGraph()` | 27 | Medium |
| `SequenceGraph::SequenceGraph(SequenceGraph const&)` | 74 | Complex |
| `SequenceGraph::SequenceGraph(CDObjectSet<CDObject> const&)` | 42 | Complex |
| `SequenceGraph::Build(CDObjectSet<CDObject> const&)` | 37 | Complex |
| `SequenceGraph::SequenceGraph(CDObjectSet<CDObject> const&)` | 1 | Trivial/Inline |
| `SequenceGraph::BuildNodes(CDObjectSet<CDObject> const&)` | 208 | Complex |
| `SequenceGraph::BuildEdges(CDObjectSet<CDObject> const&)` | 174 | Complex |
| `SequenceGraph::BuildOrderedBackbones()` | 151 | Complex |
| `SequenceGraph::BuildUnorderedBranches()` | 98 | Complex |
| `SequenceGraph::BuildBranchNodeBackboneNodeJunctionMap()` | 173 | Complex |
| `SequenceGraph::GetNodeForAtom(CDAtom const&) const` | 17 | Medium |
| `SequenceGraph::GetNodeTypeForAtom(CDAtom const&)` | 145 | Complex |
| `SequenceGraph::AddExpandedNodes(CDAtom&, SequenceGraph::NodeType)` | 62 | Complex |
| `SequenceGraph::AddNode(CDAtom&, SequenceGraph::NodeType)` | 34 | Complex |
| `SequenceGraph::IsBranchedNode(SequenceGraph::Node const&)` | 12 | Medium |
| `SequenceGraph::AddEdge(CDBond&, SequenceGraph::EdgeType)` | 44 | Complex |
| `SequenceGraph::GetEdgeForBond(CDBond const&) const` | 17 | Medium |
| `SequenceGraph::GetEdgeTypeForBond(CDBond const&) const` | 88 | Complex |
| `SequenceGraph::GetNodes() const` | 1 | Trivial/Inline |
| `SequenceGraph::GetNeighborNodes(SequenceGraph::Node const&) const` | 76 | Complex |
| `SequenceGraph::IsBackboneNode(SequenceGraph::Node const&)` | 7 | Medium |
| `SequenceGraph::GetNumEdgesOfType(std::__1::vector<SequenceGraph::Edge const*, std::__1::allocator<SequenceGraph::Edge const*>> const&, SequenceGraph::EdgeType)` | 73 | Complex |
| `SequenceGraph::GetEdgesForNode(SequenceGraph::Node const&) const` | 392 | Complex |
| `SequenceGraph::DFSBackbone(SequenceGraph::Node const&, std::__1::set<SequenceGraph::Node const*, std::__1::less<SequenceGraph::Node const*>, std::__1::allocator<SequenceGraph::Node const*>>&, std::__1::vector<SequenceGraph::Node const*, std::__1::allocator<SequenceGraph::Node const*>>&) const` | 49 | Complex |
| `SequenceGraph::BackboneIsIncorrectlyOrdered(std::__1::vector<SequenceGraph::Node const*, std::__1::allocator<SequenceGraph::Node const*>> const&) const` | 109 | Complex |
| `SequenceGraph::DFSBranch(SequenceGraph::Node const&, std::__1::set<SequenceGraph::Node const*, std::__1::less<SequenceGraph::Node const*>, std::__1::allocator<SequenceGraph::Node const*>>&, std::__1::vector<SequenceGraph::Node const*, std::__1::allocator<SequenceGraph::Node const*>>&) const` | 37 | Complex |
| `SequenceGraph::CollectNodeAndShrubberyAtoms(SequenceGraph::Node const&) const` | 87 | Complex |
| `SequenceGraph::CollectBackboneAndConnectedBranchAtoms(std::__1::vector<SequenceGraph::Node const*, std::__1::allocator<SequenceGraph::Node const*>> const&) const` | 224 | Complex |
| `SequenceGraph::GetBranchContainingNode(SequenceGraph::Node const&) const` | 17 | Medium |
| `SequenceGraph::IsRNABranchNode(SequenceGraph::Node const&)` | 5 | Medium |
| `SequenceGraph::GetBranchesConnectedToBackbone(std::__1::vector<SequenceGraph::Node const*, std::__1::allocator<SequenceGraph::Node const*>> const&) const` | 181 | Complex |
| `SequenceGraph::FindClosestConnectedBranchBackboneJunction(SequenceGraph::Node const&, std::__1::vector<SequenceGraph::Node const*, std::__1::allocator<SequenceGraph::Node const*>> const&) const` | 180 | Complex |
| `SequenceGraph::GetBackboneJunctionsFromBranch(SequenceGraph::Node const&) const` | 34 | Complex |
| `SequenceGraph::FindPendantAlignmentJunctionForBackbone(std::__1::vector<SequenceGraph::Node const*, std::__1::allocator<SequenceGraph::Node const*>> const&) const` | 71 | Complex |
| `SequenceGraph::DFSCustom(SequenceGraph::Node const&, std::__1::set<SequenceGraph::Node const*, std::__1::less<SequenceGraph::Node const*>, std::__1::allocator<SequenceGraph::Node const*>>&, std::__1::vector<SequenceGraph::Node const*, std::__1::allocator<SequenceGraph::Node const*>>&, std::__1::set<SequenceGraph::EdgeType, std::__1::less<SequenceGraph::EdgeType>, std::__1::allocator<SequenceGraph::EdgeType>>&, bool) const` | 313 | Complex |
| `SequenceGraph::GetNodesForEdge(SequenceGraph::Edge const&) const` | 122 | Complex |
| `SequenceGraph::GetBackboneContainingNode(SequenceGraph::Node const&) const` | 4 | Trivial/Inline |
| `SequenceGraph::GetRootNode() const` | 89 | Complex |
| `SequenceGraph::GetSharedEdgeBetweenNodes(SequenceGraph::Node const&, SequenceGraph::Node const&) const` | 76 | Complex |
| `SequenceGraph::GetEdges() const` | 2 | Trivial/Inline |
| `SequenceGraph::IsBranchedEdge(SequenceGraph::Edge const&)` | 5 | Medium |
| `SequenceGraph::IsExpandedBranchedNode(SequenceGraph::Node const&)` | 5 | Medium |
| `SequenceGraph::IsExpandedBackboneNode(SequenceGraph::Node const&)` | 7 | Medium |
| `SequenceGraph::IsRNABackboneNode(SequenceGraph::Node const&)` | 7 | Medium |
| `SequenceGraph::IsInterFragmentHydrogenBond(CDBond const&)` | 20 | Medium |
| `SequenceGraph::IsIntraFragmentHydrogenBond(CDBond const&)` | 20 | Medium |
| `SequenceGraph::GetBaseAttachedToBackboneMonomer(CDAtom const&) const` | 109 | Complex |
| `SequenceGraph::GetBackboneMonomerAttachedToBase(CDAtom const&) const` | 115 | Complex |
| `SequenceGraph::GetOrderedBasesFromOrderedBackbone(std::__1::vector<CDAtom*, std::__1::allocator<CDAtom*>> const&) const` | 82 | Complex |
| `SequenceGraph::GetValidOrderedBases() const` | 158 | Complex |
| `SequenceGraph::GetTrimmedBackbone(std::__1::vector<SequenceGraph::Node const*, std::__1::allocator<SequenceGraph::Node const*>> const&)` | 84 | Complex |
| `SequenceGraph::GetValidOrderedBases(CDFragment const&) const` | 154 | Complex |
| `SequenceGraph::GetBackboneWithHydrogenBonds() const` | 65 | Complex |
| `SequenceGraph::HasOverlap(SequenceGraph::Node const&, SequenceGraph::Node const&) const` | 52 | Complex |
| `SequenceGraph::Node::Node(CDAtom&, SequenceGraph::NodeType)` | 13 | Medium |
| `SequenceGraph::Node::Node(CDAtom&, SequenceGraph::NodeType)` | 13 | Medium |
| `SequenceGraph::Edge::Edge(CDBond&, SequenceGraph::EdgeType)` | 3 | Trivial/Inline |
| `SequenceGraph::Edge::Edge(CDBond&, SequenceGraph::EdgeType)` | 3 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `SequenceGraph::GetEdgesForNode(SequenceGraph::Node const&) const`

- **符号原名**：`__ZNK13SequenceGraph15GetEdgesForNodeERKNS_4NodeE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：392 行

```asm
00000000004d2c28	sub	sp, sp, #0xc0
00000000004d2c2c	stp	x28, x27, [sp, #0x60]
00000000004d2c30	stp	x26, x25, [sp, #0x70]
00000000004d2c34	stp	x24, x23, [sp, #0x80]
00000000004d2c38	stp	x22, x21, [sp, #0x90]
00000000004d2c3c	stp	x20, x19, [sp, #0xa0]
00000000004d2c40	stp	x29, x30, [sp, #0xb0]
00000000004d2c44	add	x29, sp, #0xb0
00000000004d2c48	mov	x20, x0
00000000004d2c4c	mov	x27, x8
00000000004d2c50	ldr	x22, [x1, #0x8]
00000000004d2c54	stp	xzr, xzr, [sp, #0x40]
00000000004d2c58	str	xzr, [sp, #0x50]
00000000004d2c5c	mov	x0, x22
00000000004d2c60	bl	__ZNK6CDAtom18GetExpandedResidueEv
00000000004d2c64	mov	x21, x0
00000000004d2c68	str	x27, [sp]
00000000004d2c6c	cbz	x0, 0x4d2f74
00000000004d2c70	add	x8, sp, #0x28
00000000004d2c74	stp	xzr, xzr, [sp, #0x30]
00000000004d2c78	add	x8, x8, #0x8
00000000004d2c7c	str	x8, [sp, #0x28]
00000000004d2c80	add	x19, sp, #0x10
00000000004d2c84	add	x8, sp, #0x10
00000000004d2c88	mov	x0, x21
00000000004d2c8c	bl	__ZNK18CDChemicalProperty16GetExternalBondsEv
00000000004d2c90	ldr	x27, [sp, #0x10]
00000000004d2c94	add	x24, x19, #0x8
00000000004d2c98	cmp	x27, x24
00000000004d2c9c	b.eq	0x4d2da0
00000000004d2ca0	add	x8, sp, #0x40
00000000004d2ca4	add	x22, x8, #0x10
00000000004d2ca8	mov	x25, #0x7ffffffffffffff8
00000000004d2cac	mov	x26, #0x1fffffffffffffff
00000000004d2cb0	add	x23, x27, #0x28
00000000004d2cb4	ldp	x8, x9, [sp, #0x48]
00000000004d2cb8	cmp	x8, x9
00000000004d2cbc	b.eq	0x4d2cd0
00000000004d2cc0	ldr	x9, [x23]
00000000004d2cc4	str	x9, [x8], #0x8
00000000004d2cc8	str	x8, [sp, #0x48]
00000000004d2ccc	b	0x4d2d58
00000000004d2cd0	ldr	x9, [sp, #0x40]
00000000004d2cd4	sub	x8, x8, x9
00000000004d2cd8	asr	x28, x8, #3
00000000004d2cdc	add	x9, x28, #0x1
00000000004d2ce0	lsr	x10, x9, #61
00000000004d2ce4	cbnz	x10, 0x4d318c
00000000004d2ce8	asr	x10, x8, #2
00000000004d2cec	cmp	x10, x9
00000000004d2cf0	csel	x9, x10, x9, hi
00000000004d2cf4	cmp	x8, x25
00000000004d2cf8	csel	x1, x9, x26, lo
00000000004d2cfc	cbz	x1, 0x4d2d0c
00000000004d2d00	mov	x0, x22
00000000004d2d04	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP6CDBondEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
00000000004d2d08	b	0x4d2d10
00000000004d2d0c	mov	x0, #0x0
00000000004d2d10	add	x9, x0, x28, lsl #3
00000000004d2d14	ldr	x8, [x23]
00000000004d2d18	mov	x10, x9
00000000004d2d1c	str	x8, [x10], #0x8
00000000004d2d20	ldp	x11, x8, [sp, #0x40]
00000000004d2d24	cmp	x8, x11
00000000004d2d28	b.eq	0x4d2d40
00000000004d2d2c	ldr	x12, [x8, #-0x8]!
00000000004d2d30	str	x12, [x9, #-0x8]!
00000000004d2d34	cmp	x8, x11
00000000004d2d38	b.ne	0x4d2d2c
00000000004d2d3c	ldr	x8, [sp, #0x40]
00000000004d2d40	add	x11, x0, x1, lsl #3
00000000004d2d44	stp	x9, x10, [sp, #0x40]
00000000004d2d48	str	x11, [sp, #0x50]
00000000004d2d4c	cbz	x8, 0x4d2d58
00000000004d2d50	mov	x0, x8
00000000004d2d54	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004d2d58	add	x0, sp, #0x28
00000000004d2d5c	mov	x1, x23
00000000004d2d60	mov	x2, x23
00000000004d2d64	bl	__ZNSt3__16__treeIP6CDBondNS_4lessIS2_EENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
00000000004d2d68	ldr	x9, [x27, #0x8]
00000000004d2d6c	cbz	x9, 0x4d2d80
00000000004d2d70	mov	x8, x9
00000000004d2d74	ldr	x9, [x9]
00000000004d2d78	cbnz	x9, 0x4d2d70
00000000004d2d7c	b	0x4d2d94
00000000004d2d80	ldr	x8, [x27, #0x10]
00000000004d2d84	ldr	x9, [x8]
00000000004d2d88	cmp	x9, x27
00000000004d2d8c	mov	x27, x8
00000000004d2d90	b.ne	0x4d2d80
00000000004d2d94	mov	x27, x8
00000000004d2d98	cmp	x8, x24
00000000004d2d9c	b.ne	0x4d2cb0
00000000004d2da0	ldr	x1, [sp, #0x18]
00000000004d2da4	add	x19, sp, #0x10
00000000004d2da8	add	x0, sp, #0x10
00000000004d2dac	bl	__ZNSt3__16__treeINS_12__value_typeIjP6CDBondEENS_19__map_value_compareIjS4_NS_4lessIjEELb1EEENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
00000000004d2db0	add	x23, x19, #0x8
00000000004d2db4	stp	xzr, xzr, [sp, #0x18]
00000000004d2db8	str	x23, [sp, #0x10]
00000000004d2dbc	add	x1, x21, #0x10
00000000004d2dc0	add	x0, sp, #0x10
00000000004d2dc4	bl	__ZN11CDObjectSetI6CDAtomE5UnionERKS_I8CDObjectE
00000000004d2dc8	ldr	x27, [sp]
00000000004d2dcc	ldr	x26, [sp, #0x10]
00000000004d2dd0	cmp	x26, x23
00000000004d2dd4	b.eq	0x4d2f58
00000000004d2dd8	add	x8, sp, #0x40
00000000004d2ddc	add	x21, x8, #0x10
00000000004d2de0	mov	x24, #0x7ffffffffffffff8
00000000004d2de4	mov	x25, #0x1fffffffffffffff
00000000004d2de8	ldr	x22, [x26, #0x20]
00000000004d2dec	mov	x0, x22
00000000004d2df0	bl	__ZNK6CDAtom16GetChemicalBondsEv
00000000004d2df4	ldp	x27, x28, [x0]
00000000004d2df8	cmp	x27, x28
00000000004d2dfc	b.eq	0x4d2f1c
00000000004d2e00	ldr	x8, [x27]
00000000004d2e04	str	x8, [sp, #0x8]
00000000004d2e08	ldr	x9, [sp, #0x30]
00000000004d2e0c	cbz	x9, 0x4d2e30
00000000004d2e10	ldr	x10, [x9, #0x20]
00000000004d2e14	cmp	x8, x10
00000000004d2e18	b.lo	0x4d2e28
00000000004d2e1c	cmp	x10, x8
00000000004d2e20	b.hs	0x4d2f14
00000000004d2e24	add	x9, x9, #0x8
00000000004d2e28	ldr	x9, [x9]
00000000004d2e2c	cbnz	x9, 0x4d2e10
00000000004d2e30	ldp	x9, x8, [x8, #0xf0]
00000000004d2e34	cmp	x8, x22
00000000004d2e38	csel	x10, x9, xzr, eq
00000000004d2e3c	cmp	x9, x22
00000000004d2e40	csel	x8, x8, x10, eq
00000000004d2e44	str	x8, [sp, #0x58]
00000000004d2e48	cbz	x8, 0x4d2e60
00000000004d2e4c	add	x0, sp, #0x10
00000000004d2e50	add	x1, sp, #0x58
00000000004d2e54	bl	__ZNKSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE4findIPKS1_EENS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEERKT_
00000000004d2e58	cmp	x23, x0
00000000004d2e5c	b.ne	0x4d2f14
00000000004d2e60	ldp	x8, x9, [sp, #0x48]
00000000004d2e64	cmp	x8, x9
00000000004d2e68	b.eq	0x4d2e7c
00000000004d2e6c	ldr	x9, [sp, #0x8]
00000000004d2e70	str	x9, [x8], #0x8
00000000004d2e74	str	x8, [sp, #0x48]
00000000004d2e78	b	0x4d2f04
00000000004d2e7c	ldr	x9, [sp, #0x40]
00000000004d2e80	sub	x8, x8, x9
00000000004d2e84	asr	x19, x8, #3
00000000004d2e88	add	x9, x19, #0x1
00000000004d2e8c	lsr	x10, x9, #61
00000000004d2e90	cbnz	x10, 0x4d3180
00000000004d2e94	asr	x10, x8, #2
00000000004d2e98	cmp	x10, x9
00000000004d2e9c	csel	x9, x10, x9, hi
00000000004d2ea0	cmp	x8, x24
00000000004d2ea4	csel	x1, x9, x25, lo
00000000004d2ea8	cbz	x1, 0x4d2eb8
00000000004d2eac	mov	x0, x21
00000000004d2eb0	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP6CDBondEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
00000000004d2eb4	b	0x4d2ebc
00000000004d2eb8	mov	x0, #0x0
00000000004d2ebc	add	x9, x0, x19, lsl #3
00000000004d2ec0	ldr	x8, [sp, #0x8]
00000000004d2ec4	mov	x10, x9
00000000004d2ec8	str	x8, [x10], #0x8
00000000004d2ecc	ldp	x11, x8, [sp, #0x40]
00000000004d2ed0	cmp	x8, x11
00000000004d2ed4	b.eq	0x4d2eec
00000000004d2ed8	ldr	x12, [x8, #-0x8]!
00000000004d2edc	str	x12, [x9, #-0x8]!
00000000004d2ee0	cmp	x8, x11
00000000004d2ee4	b.ne	0x4d2ed8
00000000004d2ee8	ldr	x8, [sp, #0x40]
00000000004d2eec	add	x11, x0, x1, lsl #3
00000000004d2ef0	stp	x9, x10, [sp, #0x40]
00000000004d2ef4	str	x11, [sp, #0x50]
00000000004d2ef8	cbz	x8, 0x4d2f04
00000000004d2efc	mov	x0, x8
00000000004d2f00	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004d2f04	add	x0, sp, #0x28
00000000004d2f08	add	x1, sp, #0x8
00000000004d2f0c	add	x2, sp, #0x8
00000000004d2f10	bl	__ZNSt3__16__treeIP6CDBondNS_4lessIS2_EENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
00000000004d2f14	add	x27, x27, #0x8
00000000004d2f18	b	0x4d2df8
00000000004d2f1c	ldr	x9, [x26, #0x8]
00000000004d2f20	ldr	x27, [sp]
00000000004d2f24	cbz	x9, 0x4d2f38
00000000004d2f28	mov	x8, x9
00000000004d2f2c	ldr	x9, [x9]
00000000004d2f30	cbnz	x9, 0x4d2f28
00000000004d2f34	b	0x4d2f4c
00000000004d2f38	ldr	x8, [x26, #0x10]
00000000004d2f3c	ldr	x9, [x8]
00000000004d2f40	cmp	x9, x26
00000000004d2f44	mov	x26, x8
00000000004d2f48	b.ne	0x4d2f38
00000000004d2f4c	mov	x26, x8
00000000004d2f50	cmp	x8, x23
00000000004d2f54	b.ne	0x4d2de8
00000000004d2f58	ldr	x1, [sp, #0x18]
00000000004d2f5c	add	x0, sp, #0x10
00000000004d2f60	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000004d2f64	ldr	x1, [sp, #0x30]
00000000004d2f68	add	x0, sp, #0x28
00000000004d2f6c	bl	__ZNSt3__16__treeIP6CDBondNS_4lessIS2_EENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000004d2f70	b	0x4d3044
00000000004d2f74	mov	x0, x22
00000000004d2f78	bl	__ZNK6CDAtom16GetChemicalBondsEv
00000000004d2f7c	ldp	x22, x23, [x0]
00000000004d2f80	cmp	x22, x23
00000000004d2f84	b.eq	0x4d3044
00000000004d2f88	add	x8, sp, #0x40
00000000004d2f8c	add	x21, x8, #0x10
00000000004d2f90	mov	x24, #0x7ffffffffffffff8
00000000004d2f94	mov	x25, #0x1fffffffffffffff
00000000004d2f98	ldr	x26, [x22]
00000000004d2f9c	ldp	x8, x9, [sp, #0x48]
00000000004d2fa0	cmp	x8, x9
00000000004d2fa4	b.eq	0x4d2fb4
00000000004d2fa8	str	x26, [x8], #0x8
00000000004d2fac	str	x8, [sp, #0x48]
00000000004d2fb0	b	0x4d3038
00000000004d2fb4	ldr	x9, [sp, #0x40]
00000000004d2fb8	sub	x8, x8, x9
00000000004d2fbc	asr	x19, x8, #3
00000000004d2fc0	add	x9, x19, #0x1
00000000004d2fc4	lsr	x10, x9, #61
00000000004d2fc8	cbnz	x10, 0x4d3198
00000000004d2fcc	asr	x10, x8, #2
00000000004d2fd0	cmp	x10, x9
00000000004d2fd4	csel	x9, x10, x9, hi
00000000004d2fd8	cmp	x8, x24
00000000004d2fdc	csel	x1, x9, x25, lo
00000000004d2fe0	cbz	x1, 0x4d2ff0
00000000004d2fe4	mov	x0, x21
00000000004d2fe8	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP6CDBondEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
00000000004d2fec	b	0x4d2ff4
00000000004d2ff0	mov	x0, #0x0
00000000004d2ff4	add	x9, x0, x19, lsl #3
00000000004d2ff8	mov	x10, x9
00000000004d2ffc	str	x26, [x10], #0x8
00000000004d3000	ldp	x11, x8, [sp, #0x40]
00000000004d3004	cmp	x8, x11
00000000004d3008	b.eq	0x4d3020
00000000004d300c	ldr	x12, [x8, #-0x8]!
; ... (truncated 142 instructions)
```

### `SequenceGraph::DFSCustom(SequenceGraph::Node const&, std::__1::set<SequenceGraph::Node const*, std::__1::less<SequenceGraph::Node const*>, std::__1::allocator<SequenceGraph::Node const*>>&, std::__1::vector<SequenceGraph::Node const*, std::__1::allocator<SequenceGraph::Node const*>>&, std::__1::set<SequenceGraph::EdgeType, std::__1::less<SequenceGraph::EdgeType>, std::__1::allocator<SequenceGraph::EdgeType>>&, bool) const`

- **符号原名**：`__ZNK13SequenceGraph9DFSCustomERKNS_4NodeERNSt3__13setIPS1_NS3_4lessIS5_EENS3_9allocatorIS5_EEEERNS3_6vectorIS5_S9_EERNS4_INS_8EdgeTypeENS6_ISF_EENS8_ISF_EEEEb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：313 行

```asm
00000000004d4284	sub	sp, sp, #0x90
00000000004d4288	stp	x28, x27, [sp, #0x30]
00000000004d428c	stp	x26, x25, [sp, #0x40]
00000000004d4290	stp	x24, x23, [sp, #0x50]
00000000004d4294	stp	x22, x21, [sp, #0x60]
00000000004d4298	stp	x20, x19, [sp, #0x70]
00000000004d429c	stp	x29, x30, [sp, #0x80]
00000000004d42a0	add	x29, sp, #0x80
00000000004d42a4	mov	x20, x5
00000000004d42a8	mov	x21, x4
00000000004d42ac	mov	x19, x3
00000000004d42b0	mov	x22, x2
00000000004d42b4	mov	x24, x1
00000000004d42b8	mov	x23, x0
00000000004d42bc	ldr	w8, [x1]
00000000004d42c0	cmp	w8, #0xa
00000000004d42c4	mov	w9, #0x1
00000000004d42c8	lsl	w8, w9, w8
00000000004d42cc	mov	w9, #0x565
00000000004d42d0	and	w8, w8, w9
00000000004d42d4	ccmp	w8, #0x0, #0x4, ls
00000000004d42d8	cbz	w5, 0x4d4478
00000000004d42dc	b.eq	0x4d4664
00000000004d42e0	str	x24, [sp, #0x18]
00000000004d42e4	add	x1, sp, #0x18
00000000004d42e8	add	x2, sp, #0x18
00000000004d42ec	mov	x0, x22
00000000004d42f0	bl	__ZNSt3__16__treeIPKN13SequenceGraph4NodeENS_4lessIS4_EENS_9allocatorIS4_EEE25__emplace_unique_key_argsIS4_JS4_EEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
00000000004d42f4	ldr	x0, [x24, #0x8]
00000000004d42f8	bl	__ZNK6CDAtom18GetExpandedResidueEv
00000000004d42fc	cbz	x0, 0x4d4480
00000000004d4300	mov	x25, x0
00000000004d4304	add	x26, sp, #0x18
00000000004d4308	add	x8, sp, #0x18
00000000004d430c	bl	__ZNK18CDChemicalProperty16GetExternalBondsEv
00000000004d4310	ldp	x1, x27, [sp, #0x20]
00000000004d4314	add	x0, sp, #0x18
00000000004d4318	bl	__ZNSt3__16__treeINS_12__value_typeIjP6CDBondEENS_19__map_value_compareIjS4_NS_4lessIjEELb1EEENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
00000000004d431c	cbz	x27, 0x4d4480
00000000004d4320	ldr	x0, [x24, #0x8]
00000000004d4324	add	x8, sp, #0x18
00000000004d4328	bl	__ZN14SequenceHelper21CollectAtomsOfMonomerER6CDAtom
00000000004d432c	ldr	x27, [sp, #0x18]
00000000004d4330	add	x26, x26, #0x8
00000000004d4334	cmp	x27, x26
00000000004d4338	b.eq	0x4d440c
00000000004d433c	ldr	x10, [x27, #0x20]
00000000004d4340	ldp	x8, x9, [x23]
00000000004d4344	mov	x11, x8
00000000004d4348	cmp	x8, x9
00000000004d434c	b.eq	0x4d4374
00000000004d4350	mov	x11, x8
00000000004d4354	ldr	x12, [x11]
00000000004d4358	ldr	x12, [x12, #0x8]
00000000004d435c	cmp	x12, x10
00000000004d4360	b.eq	0x4d4374
00000000004d4364	add	x11, x11, #0x10
00000000004d4368	cmp	x11, x9
00000000004d436c	b.ne	0x4d4354
00000000004d4370	b	0x4d43d4
00000000004d4374	cmp	x11, x9
00000000004d4378	b.eq	0x4d43d4
00000000004d437c	ldr	x11, [x11]
00000000004d4380	cbz	x11, 0x4d43d4
00000000004d4384	cmp	x8, x9
00000000004d4388	b.eq	0x4d43ac
00000000004d438c	ldr	x11, [x8]
00000000004d4390	ldr	x11, [x11, #0x8]
00000000004d4394	cmp	x11, x10
00000000004d4398	b.eq	0x4d43ac
00000000004d439c	add	x8, x8, #0x10
00000000004d43a0	cmp	x8, x9
00000000004d43a4	b.ne	0x4d438c
00000000004d43a8	b	0x4d43bc
00000000004d43ac	cmp	x8, x9
00000000004d43b0	b.eq	0x4d43bc
00000000004d43b4	ldr	x8, [x8]
00000000004d43b8	b	0x4d43c0
00000000004d43bc	mov	x8, #0x0
00000000004d43c0	str	x8, [sp]
00000000004d43c4	mov	x1, sp
00000000004d43c8	mov	x2, sp
00000000004d43cc	mov	x0, x22
00000000004d43d0	bl	__ZNSt3__16__treeIPKN13SequenceGraph4NodeENS_4lessIS4_EENS_9allocatorIS4_EEE25__emplace_unique_key_argsIS4_JS4_EEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
00000000004d43d4	ldr	x9, [x27, #0x8]
00000000004d43d8	cbz	x9, 0x4d43ec
00000000004d43dc	mov	x8, x9
00000000004d43e0	ldr	x9, [x9]
00000000004d43e4	cbnz	x9, 0x4d43dc
00000000004d43e8	b	0x4d4400
00000000004d43ec	ldr	x8, [x27, #0x10]
00000000004d43f0	ldr	x9, [x8]
00000000004d43f4	cmp	x9, x27
00000000004d43f8	mov	x27, x8
00000000004d43fc	b.ne	0x4d43ec
00000000004d4400	mov	x27, x8
00000000004d4404	cmp	x8, x26
00000000004d4408	b.ne	0x4d433c
00000000004d440c	ldr	x1, [sp, #0x20]
00000000004d4410	add	x0, sp, #0x18
00000000004d4414	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000004d4418	add	x8, sp, #0x18
00000000004d441c	mov	x0, x25
00000000004d4420	bl	__ZNK18CDChemicalProperty16GetExternalBondsEv
00000000004d4424	ldp	x8, x1, [sp, #0x18]
00000000004d4428	ldr	w25, [x8, #0x20]
00000000004d442c	add	x0, sp, #0x18
00000000004d4430	bl	__ZNSt3__16__treeINS_12__value_typeIjP6CDBondEENS_19__map_value_compareIjS4_NS_4lessIjEELb1EEENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
00000000004d4434	ldr	x0, [x24, #0x8]
00000000004d4438	mov	x1, x25
00000000004d443c	bl	__ZN18CDChemicalProperty27GetRAtomFromExpandedResidueERK6CDAtomi
00000000004d4440	cbz	x0, 0x4d4560
00000000004d4444	ldp	x8, x9, [x23]
00000000004d4448	mov	x10, x8
00000000004d444c	cmp	x8, x9
00000000004d4450	b.eq	0x4d44e4
00000000004d4454	mov	x10, x8
00000000004d4458	ldr	x11, [x10]
00000000004d445c	ldr	x11, [x11, #0x8]
00000000004d4460	cmp	x11, x0
00000000004d4464	b.eq	0x4d44e4
00000000004d4468	add	x10, x10, #0x10
00000000004d446c	cmp	x10, x9
00000000004d4470	b.ne	0x4d4458
00000000004d4474	b	0x4d4560
00000000004d4478	b.ne	0x4d4664
00000000004d447c	b	0x4d42e0
00000000004d4480	mov	x0, x19
00000000004d4484	ldr	x8, [x0, #0x10]!
00000000004d4488	ldur	x10, [x0, #-0x8]
00000000004d448c	cmp	x10, x8
00000000004d4490	b.hs	0x4d44a0
00000000004d4494	str	x24, [x10], #0x8
00000000004d4498	str	x10, [x19, #0x8]
00000000004d449c	b	0x4d4560
00000000004d44a0	ldr	x9, [x19]
00000000004d44a4	sub	x10, x10, x9
00000000004d44a8	asr	x25, x10, #3
00000000004d44ac	add	x10, x25, #0x1
00000000004d44b0	lsr	x11, x10, #61
00000000004d44b4	cbnz	x11, 0x4d472c
00000000004d44b8	mov	x11, #0x7ffffffffffffff8
00000000004d44bc	sub	x8, x8, x9
00000000004d44c0	asr	x9, x8, #2
00000000004d44c4	cmp	x9, x10
00000000004d44c8	csel	x9, x9, x10, hi
00000000004d44cc	cmp	x8, x11
00000000004d44d0	mov	x8, #0x1fffffffffffffff
00000000004d44d4	csel	x1, x9, x8, lo
00000000004d44d8	cbz	x1, 0x4d451c
00000000004d44dc	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIPKN13SequenceGraph4NodeEEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS9_m
00000000004d44e0	b	0x4d4520
00000000004d44e4	cmp	x10, x9
00000000004d44e8	b.eq	0x4d4560
00000000004d44ec	ldr	x10, [x10]
00000000004d44f0	cbz	x10, 0x4d4560
00000000004d44f4	cmp	x8, x9
00000000004d44f8	b.eq	0x4d4684
00000000004d44fc	ldr	x10, [x8]
00000000004d4500	ldr	x10, [x10, #0x8]
00000000004d4504	cmp	x10, x0
00000000004d4508	b.eq	0x4d4684
00000000004d450c	add	x8, x8, #0x10
00000000004d4510	cmp	x8, x9
00000000004d4514	b.ne	0x4d44fc
00000000004d4518	b	0x4d4694
00000000004d451c	mov	x0, #0x0
00000000004d4520	add	x9, x0, x25, lsl #3
00000000004d4524	add	x8, x0, x1, lsl #3
00000000004d4528	mov	x10, x9
00000000004d452c	str	x24, [x10], #0x8
00000000004d4530	ldp	x11, x0, [x19]
00000000004d4534	cmp	x0, x11
00000000004d4538	b.eq	0x4d4550
00000000004d453c	ldr	x12, [x0, #-0x8]!
00000000004d4540	str	x12, [x9, #-0x8]!
00000000004d4544	cmp	x0, x11
00000000004d4548	b.ne	0x4d453c
00000000004d454c	ldr	x0, [x19]
00000000004d4550	stp	x9, x10, [x19]
00000000004d4554	str	x8, [x19, #0x10]
00000000004d4558	cbz	x0, 0x4d4560
00000000004d455c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004d4560	add	x8, sp, #0x18
00000000004d4564	mov	x0, x23
00000000004d4568	mov	x1, x24
00000000004d456c	bl	__ZNK13SequenceGraph15GetEdgesForNodeERKNS_4NodeE
00000000004d4570	ldp	x24, x26, [sp, #0x18]
00000000004d4574	cmp	x24, x26
00000000004d4578	b.eq	0x4d4654
00000000004d457c	ldr	x8, [x21, #0x8]
00000000004d4580	cbz	x8, 0x4d4644
00000000004d4584	ldr	x1, [x24]
00000000004d4588	ldr	w9, [x1]
00000000004d458c	ldr	w10, [x8, #0x1c]
00000000004d4590	cmp	w9, w10
00000000004d4594	b.lt	0x4d45a4
00000000004d4598	cmp	w10, w9
00000000004d459c	b.ge	0x4d45b0
00000000004d45a0	add	x8, x8, #0x8
00000000004d45a4	ldr	x8, [x8]
00000000004d45a8	cbnz	x8, 0x4d458c
00000000004d45ac	b	0x4d4644
00000000004d45b0	mov	x8, sp
00000000004d45b4	mov	x0, x23
00000000004d45b8	bl	__ZNK13SequenceGraph15GetNodesForEdgeERKNS_4EdgeE
00000000004d45bc	ldp	x0, x8, [sp]
00000000004d45c0	cmp	x0, x8
00000000004d45c4	b.eq	0x4d4614
00000000004d45c8	ldr	x9, [x22, #0x8]
00000000004d45cc	mov	x10, x0
00000000004d45d0	ldr	x25, [x10]
00000000004d45d4	cbz	x9, 0x4d4618
00000000004d45d8	mov	x11, x9
00000000004d45dc	ldr	x12, [x11, #0x20]
00000000004d45e0	cmp	x25, x12
00000000004d45e4	b.lo	0x4d45f4
00000000004d45e8	cmp	x12, x25
00000000004d45ec	b.hs	0x4d4600
00000000004d45f0	add	x11, x11, #0x8
00000000004d45f4	ldr	x11, [x11]
00000000004d45f8	cbnz	x11, 0x4d45dc
00000000004d45fc	b	0x4d4618
00000000004d4600	mov	x25, #0x0
00000000004d4604	add	x10, x10, #0x8
00000000004d4608	cmp	x10, x8
00000000004d460c	b.ne	0x4d45d0
00000000004d4610	b	0x4d4618
00000000004d4614	mov	x25, #0x0
00000000004d4618	cbz	x0, 0x4d4624
00000000004d461c	str	x0, [sp, #0x8]
00000000004d4620	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004d4624	cbz	x25, 0x4d4644
00000000004d4628	mov	x0, x23
00000000004d462c	mov	x1, x25
00000000004d4630	mov	x2, x22
00000000004d4634	mov	x3, x19
00000000004d4638	mov	x4, x21
00000000004d463c	mov	x5, x20
00000000004d4640	bl	__ZNK13SequenceGraph9DFSCustomERKNS_4NodeERNSt3__13setIPS1_NS3_4lessIS5_EENS3_9allocatorIS5_EEEERNS3_6vectorIS5_S9_EERNS4_INS_8EdgeTypeENS6_ISF_EENS8_ISF_EEEEb
00000000004d4644	add	x24, x24, #0x8
00000000004d4648	cmp	x24, x26
00000000004d464c	b.ne	0x4d457c
00000000004d4650	ldr	x24, [sp, #0x18]
00000000004d4654	cbz	x24, 0x4d4664
00000000004d4658	str	x24, [sp, #0x20]
00000000004d465c	mov	x0, x24
00000000004d4660	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004d4664	ldp	x29, x30, [sp, #0x80]
00000000004d4668	ldp	x20, x19, [sp, #0x70]
; ... (truncated 63 instructions)
```

### `SequenceGraph::CollectBackboneAndConnectedBranchAtoms(std::__1::vector<SequenceGraph::Node const*, std::__1::allocator<SequenceGraph::Node const*>> const&) const`

- **符号原名**：`__ZNK13SequenceGraph38CollectBackboneAndConnectedBranchAtomsERKNSt3__16vectorIPKNS_4NodeENS0_9allocatorIS4_EEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：224 行

```asm
00000000004d36b0	sub	sp, sp, #0xb0
00000000004d36b4	stp	x28, x27, [sp, #0x50]
00000000004d36b8	stp	x26, x25, [sp, #0x60]
00000000004d36bc	stp	x24, x23, [sp, #0x70]
00000000004d36c0	stp	x22, x21, [sp, #0x80]
00000000004d36c4	stp	x20, x19, [sp, #0x90]
00000000004d36c8	stp	x29, x30, [sp, #0xa0]
00000000004d36cc	add	x29, sp, #0xa0
00000000004d36d0	mov	x19, x8
00000000004d36d4	mov	x23, x8
00000000004d36d8	str	xzr, [x23, #0x8]!
00000000004d36dc	str	xzr, [x8, #0x10]
00000000004d36e0	str	x23, [x8]
00000000004d36e4	add	x8, sp, #0x30
00000000004d36e8	add	x25, x8, #0x8
00000000004d36ec	stp	xzr, xzr, [sp, #0x38]
00000000004d36f0	str	x25, [sp, #0x30]
00000000004d36f4	ldp	x24, x26, [x1]
00000000004d36f8	cmp	x24, x26
00000000004d36fc	b.eq	0x4d3960
00000000004d3700	mov	x20, x0
00000000004d3704	add	x8, sp, #0x18
00000000004d3708	add	x21, x8, #0x8
00000000004d370c	ldr	x22, [x24]
00000000004d3710	add	x8, sp, #0x18
00000000004d3714	mov	x0, x20
00000000004d3718	mov	x1, x22
00000000004d371c	bl	__ZNK13SequenceGraph28CollectNodeAndShrubberyAtomsERKNS_4NodeE
00000000004d3720	add	x1, sp, #0x18
00000000004d3724	mov	x0, x19
00000000004d3728	bl	__ZN5CDSetI6CDAtom16CDInstanceIDLessIS0_EE5UnionERKS3_
00000000004d372c	ldr	x1, [sp, #0x20]
00000000004d3730	add	x0, sp, #0x18
00000000004d3734	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000004d3738	add	x8, sp, #0x18
00000000004d373c	mov	x0, x20
00000000004d3740	mov	x1, x22
00000000004d3744	bl	__ZNK13SequenceGraph16GetNeighborNodesERKNS_4NodeE
00000000004d3748	ldr	x1, [sp, #0x18]
00000000004d374c	add	x0, sp, #0x30
00000000004d3750	mov	x2, x21
00000000004d3754	bl	__ZNSt3__13setIPKN13SequenceGraph4NodeENS_4lessIS4_EENS_9allocatorIS4_EEE6insertB8ue170006INS_21__tree_const_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEEEvT_SH_
00000000004d3758	ldr	x1, [sp, #0x20]
00000000004d375c	add	x0, sp, #0x18
00000000004d3760	bl	__ZNSt3__16__treeIPKN13SequenceGraph4NodeENS_4lessIS4_EENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
00000000004d3764	add	x24, x24, #0x8
00000000004d3768	cmp	x24, x26
00000000004d376c	b.ne	0x4d370c
00000000004d3770	ldr	x26, [sp, #0x30]
00000000004d3774	add	x8, sp, #0x18
00000000004d3778	add	x24, x8, #0x8
00000000004d377c	stp	xzr, xzr, [sp, #0x20]
00000000004d3780	str	x24, [sp, #0x18]
00000000004d3784	cmp	x26, x25
00000000004d3788	b.eq	0x4d3970
00000000004d378c	add	x21, x20, #0x48
00000000004d3790	mov	x8, sp
00000000004d3794	add	x22, x8, #0x8
00000000004d3798	mov	w27, #0x1
00000000004d379c	mov	w28, #0x29a
00000000004d37a0	ldr	x0, [x26, #0x20]
00000000004d37a4	ldr	w8, [x0]
00000000004d37a8	cmp	w8, #0x9
00000000004d37ac	lsl	w8, w27, w8
00000000004d37b0	and	w8, w8, w28
00000000004d37b4	ccmp	w8, #0x0, #0x4, ls
00000000004d37b8	b.eq	0x4d37f0
00000000004d37bc	mov	x1, x21
00000000004d37c0	bl	__ZN12_GLOBAL__N_119FindContainerOfNodeERKN13SequenceGraph4NodeERKNSt3__16vectorINS5_IPS2_NS4_9allocatorIS6_EEEENS7_IS9_EEEE
00000000004d37c4	ldp	x1, x2, [x0]
00000000004d37c8	mov	x0, sp
00000000004d37cc	add	x3, sp, #0x48
00000000004d37d0	bl	__ZNSt3__13setIPKN13SequenceGraph4NodeENS_4lessIS4_EENS_9allocatorIS4_EEEC2B8ue170006INS_11__wrap_iterIPKS4_EEEET_SF_RKS6_
00000000004d37d4	ldr	x1, [sp]
00000000004d37d8	add	x0, sp, #0x18
00000000004d37dc	mov	x2, x22
00000000004d37e0	bl	__ZNSt3__13setIPKN13SequenceGraph4NodeENS_4lessIS4_EENS_9allocatorIS4_EEE6insertB8ue170006INS_21__tree_const_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEEEvT_SH_
00000000004d37e4	ldr	x1, [sp, #0x8]
00000000004d37e8	mov	x0, sp
00000000004d37ec	bl	__ZNSt3__16__treeIPKN13SequenceGraph4NodeENS_4lessIS4_EENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
00000000004d37f0	ldr	x9, [x26, #0x8]
00000000004d37f4	cbz	x9, 0x4d3808
00000000004d37f8	mov	x8, x9
00000000004d37fc	ldr	x9, [x9]
00000000004d3800	cbnz	x9, 0x4d37f8
00000000004d3804	b	0x4d381c
00000000004d3808	ldr	x8, [x26, #0x10]
00000000004d380c	ldr	x9, [x8]
00000000004d3810	cmp	x9, x26
00000000004d3814	mov	x26, x8
00000000004d3818	b.ne	0x4d3808
00000000004d381c	mov	x26, x8
00000000004d3820	cmp	x8, x25
00000000004d3824	b.ne	0x4d37a0
00000000004d3828	ldr	x26, [sp, #0x18]
00000000004d382c	cmp	x26, x24
00000000004d3830	b.eq	0x4d3970
00000000004d3834	mov	w22, #0x1
00000000004d3838	mov	w25, #0x565
00000000004d383c	ldr	x21, [x26, #0x20]
00000000004d3840	ldr	w8, [x21]
00000000004d3844	cmp	w8, #0x7
00000000004d3848	ccmp	w8, #0x1, #0x4, ne
00000000004d384c	b.ne	0x4d38fc
00000000004d3850	ldr	x0, [x21, #0x8]
00000000004d3854	bl	__ZN12_GLOBAL__N_135FindPrimaryExternalAttachmentOfAtomERK6CDAtom
00000000004d3858	cbz	x0, 0x4d38fc
00000000004d385c	ldp	x8, x9, [x20]
00000000004d3860	mov	x10, x8
00000000004d3864	cmp	x8, x9
00000000004d3868	b.eq	0x4d3890
00000000004d386c	mov	x10, x8
00000000004d3870	ldr	x11, [x10]
00000000004d3874	ldr	x11, [x11, #0x8]
00000000004d3878	cmp	x11, x0
00000000004d387c	b.eq	0x4d3890
00000000004d3880	add	x10, x10, #0x10
00000000004d3884	cmp	x10, x9
00000000004d3888	b.ne	0x4d3870
00000000004d388c	b	0x4d38fc
00000000004d3890	cmp	x10, x9
00000000004d3894	b.eq	0x4d38fc
00000000004d3898	ldr	x10, [x10]
00000000004d389c	cbz	x10, 0x4d38fc
00000000004d38a0	ldr	x10, [x8]
00000000004d38a4	cmp	x8, x9
00000000004d38a8	b.eq	0x4d38cc
00000000004d38ac	ldr	x9, [x10, #0x8]
00000000004d38b0	cmp	x9, x0
00000000004d38b4	b.eq	0x4d38cc
00000000004d38b8	add	x8, x8, #0x10
00000000004d38bc	ldr	x10, [x8], #0x10
00000000004d38c0	ldr	x9, [x10, #0x8]
00000000004d38c4	cmp	x9, x0
00000000004d38c8	b.ne	0x4d38bc
00000000004d38cc	ldr	w8, [x10]
00000000004d38d0	cmp	w8, #0xa
00000000004d38d4	lsl	w8, w22, w8
00000000004d38d8	and	w8, w8, w25
00000000004d38dc	ccmp	w8, #0x0, #0x4, ls
00000000004d38e0	b.eq	0x4d38fc
00000000004d38e4	str	x0, [sp]
00000000004d38e8	mov	x1, sp
00000000004d38ec	mov	x0, x19
00000000004d38f0	bl	__ZNKSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE4findIPKS1_EENS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEERKT_
00000000004d38f4	cmp	x23, x0
00000000004d38f8	b.eq	0x4d3924
00000000004d38fc	mov	x8, sp
00000000004d3900	mov	x0, x20
00000000004d3904	mov	x1, x21
00000000004d3908	bl	__ZNK13SequenceGraph28CollectNodeAndShrubberyAtomsERKNS_4NodeE
00000000004d390c	mov	x1, sp
00000000004d3910	mov	x0, x19
00000000004d3914	bl	__ZN5CDSetI6CDAtom16CDInstanceIDLessIS0_EE5UnionERKS3_
00000000004d3918	ldr	x1, [sp, #0x8]
00000000004d391c	mov	x0, sp
00000000004d3920	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000004d3924	ldr	x9, [x26, #0x8]
00000000004d3928	cbz	x9, 0x4d393c
00000000004d392c	mov	x8, x9
00000000004d3930	ldr	x9, [x9]
00000000004d3934	cbnz	x9, 0x4d392c
00000000004d3938	b	0x4d3950
00000000004d393c	ldr	x8, [x26, #0x10]
00000000004d3940	ldr	x9, [x8]
00000000004d3944	cmp	x9, x26
00000000004d3948	mov	x26, x8
00000000004d394c	b.ne	0x4d393c
00000000004d3950	mov	x26, x8
00000000004d3954	cmp	x8, x24
00000000004d3958	b.ne	0x4d383c
00000000004d395c	b	0x4d3970
00000000004d3960	add	x8, sp, #0x18
00000000004d3964	stp	xzr, xzr, [sp, #0x20]
00000000004d3968	add	x8, x8, #0x8
00000000004d396c	str	x8, [sp, #0x18]
00000000004d3970	ldr	x1, [sp, #0x20]
00000000004d3974	add	x0, sp, #0x18
00000000004d3978	bl	__ZNSt3__16__treeIPKN13SequenceGraph4NodeENS_4lessIS4_EENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
00000000004d397c	ldr	x1, [sp, #0x38]
00000000004d3980	add	x0, sp, #0x30
00000000004d3984	bl	__ZNSt3__16__treeIPKN13SequenceGraph4NodeENS_4lessIS4_EENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
00000000004d3988	ldp	x29, x30, [sp, #0xa0]
00000000004d398c	ldp	x20, x19, [sp, #0x90]
00000000004d3990	ldp	x22, x21, [sp, #0x80]
00000000004d3994	ldp	x24, x23, [sp, #0x70]
00000000004d3998	ldp	x26, x25, [sp, #0x60]
00000000004d399c	ldp	x28, x27, [sp, #0x50]
00000000004d39a0	add	sp, sp, #0xb0
00000000004d39a4	ret
00000000004d39a8	b	0x4d3a00
00000000004d39ac	b	0x4d3a00
00000000004d39b0	mov	x20, x0
00000000004d39b4	ldr	x1, [sp, #0x8]
00000000004d39b8	mov	x0, sp
00000000004d39bc	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000004d39c0	b	0x4d3a04
00000000004d39c4	b	0x4d3a00
00000000004d39c8	mov	x20, x0
00000000004d39cc	ldr	x1, [sp, #0x8]
00000000004d39d0	mov	x0, sp
00000000004d39d4	bl	__ZNSt3__16__treeIPKN13SequenceGraph4NodeENS_4lessIS4_EENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
00000000004d39d8	b	0x4d3a04
00000000004d39dc	b	0x4d3a00
00000000004d39e0	b	0x4d39f8
00000000004d39e4	mov	x20, x0
00000000004d39e8	ldr	x1, [sp, #0x20]
00000000004d39ec	add	x0, sp, #0x18
00000000004d39f0	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000004d39f4	b	0x4d3a10
00000000004d39f8	mov	x20, x0
00000000004d39fc	b	0x4d3a10
00000000004d3a00	mov	x20, x0
00000000004d3a04	ldr	x1, [sp, #0x20]
00000000004d3a08	add	x0, sp, #0x18
00000000004d3a0c	bl	__ZNSt3__16__treeIPKN13SequenceGraph4NodeENS_4lessIS4_EENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
00000000004d3a10	ldr	x1, [sp, #0x38]
00000000004d3a14	add	x0, sp, #0x30
00000000004d3a18	bl	__ZNSt3__16__treeIPKN13SequenceGraph4NodeENS_4lessIS4_EENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
00000000004d3a1c	ldr	x1, [x19, #0x8]
00000000004d3a20	mov	x0, x19
00000000004d3a24	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000004d3a28	mov	x0, x20
00000000004d3a2c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `SequenceGraph::BuildNodes(CDObjectSet<CDObject> const&)`

- **符号原名**：`__ZN13SequenceGraph10BuildNodesERK11CDObjectSetI8CDObjectE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：208 行

```asm
00000000004d1698	sub	sp, sp, #0xb0
00000000004d169c	stp	x28, x27, [sp, #0x50]
00000000004d16a0	stp	x26, x25, [sp, #0x60]
00000000004d16a4	stp	x24, x23, [sp, #0x70]
00000000004d16a8	stp	x22, x21, [sp, #0x80]
00000000004d16ac	stp	x20, x19, [sp, #0x90]
00000000004d16b0	stp	x29, x30, [sp, #0xa0]
00000000004d16b4	add	x29, sp, #0xa0
00000000004d16b8	mov	x19, x1
00000000004d16bc	mov	x20, x0
00000000004d16c0	add	x8, sp, #0x38
00000000004d16c4	stp	xzr, xzr, [sp, #0x40]
00000000004d16c8	add	x24, x8, #0x8
00000000004d16cc	str	x24, [sp, #0x38]
00000000004d16d0	add	x0, sp, #0x38
00000000004d16d4	bl	__ZN11CDObjectSetI6CDAtomE5UnionERKS_I8CDObjectE
00000000004d16d8	ldr	x26, [sp, #0x38]
00000000004d16dc	cmp	x26, x24
00000000004d16e0	b.eq	0x4d18ac
00000000004d16e4	add	x25, x19, #0x8
00000000004d16e8	ldr	x0, [x26, #0x20]
00000000004d16ec	bl	__ZNK6CDAtom9IsResidueEv
00000000004d16f0	cbz	w0, 0x4d1700
00000000004d16f4	ldr	x0, [x26, #0x20]
00000000004d16f8	bl	__ZNK6CDAtom18GetExpandedResidueEv
00000000004d16fc	cbnz	x0, 0x4d18d8
00000000004d1700	ldr	x0, [x26, #0x20]
00000000004d1704	ldp	x8, x9, [x20]
00000000004d1708	cmp	x8, x9
00000000004d170c	b.eq	0x4d1730
00000000004d1710	ldr	x10, [x8]
00000000004d1714	ldr	x10, [x10, #0x8]
00000000004d1718	cmp	x10, x0
00000000004d171c	b.eq	0x4d1730
00000000004d1720	add	x8, x8, #0x10
00000000004d1724	cmp	x8, x9
00000000004d1728	b.ne	0x4d1710
00000000004d172c	b	0x4d1740
00000000004d1730	cmp	x8, x9
00000000004d1734	b.eq	0x4d1740
00000000004d1738	ldr	x8, [x8]
00000000004d173c	cbnz	x8, 0x4d1774
00000000004d1740	bl	__ZN13SequenceGraph18GetNodeTypeForAtomERK6CDAtom
00000000004d1744	mov	x21, x0
00000000004d1748	ldr	x0, [x26, #0x20]
00000000004d174c	bl	__ZNK6CDAtom18GetExpandedResidueEv
00000000004d1750	ldr	x1, [x26, #0x20]
00000000004d1754	cbz	x0, 0x4d1768
00000000004d1758	mov	x0, x20
00000000004d175c	mov	x2, x21
00000000004d1760	bl	__ZN13SequenceGraph16AddExpandedNodesER6CDAtomNS_8NodeTypeE
00000000004d1764	b	0x4d1774
00000000004d1768	mov	x0, x20
00000000004d176c	mov	x2, x21
00000000004d1770	bl	__ZN13SequenceGraph7AddNodeER6CDAtomNS_8NodeTypeE
00000000004d1774	ldr	x0, [x26, #0x20]
00000000004d1778	bl	__ZNK6CDAtom16GetChemicalBondsEv
00000000004d177c	stp	xzr, xzr, [sp, #0x28]
00000000004d1780	str	xzr, [sp, #0x20]
00000000004d1784	ldp	x1, x2, [x0]
00000000004d1788	sub	x8, x2, x1
00000000004d178c	asr	x3, x8, #3
00000000004d1790	add	x0, sp, #0x20
00000000004d1794	bl	__ZNSt3__16vectorIP6CDBondNS_9allocatorIS2_EEE16__init_with_sizeB8ue170006IPS2_S7_EEvT_T0_m
00000000004d1798	ldp	x21, x27, [sp, #0x20]
00000000004d179c	cmp	x21, x27
00000000004d17a0	b.eq	0x4d1864
00000000004d17a4	ldr	x8, [x21]
00000000004d17a8	ldr	x9, [x26, #0x20]
00000000004d17ac	ldp	x10, x8, [x8, #0xf0]
00000000004d17b0	cmp	x8, x9
00000000004d17b4	csel	x11, x10, xzr, eq
00000000004d17b8	cmp	x10, x9
00000000004d17bc	csel	x22, x8, x11, eq
00000000004d17c0	ldp	x8, x9, [x20]
00000000004d17c4	cmp	x8, x9
00000000004d17c8	b.eq	0x4d17ec
00000000004d17cc	ldr	x10, [x8]
00000000004d17d0	ldr	x10, [x10, #0x8]
00000000004d17d4	cmp	x10, x22
00000000004d17d8	b.eq	0x4d17ec
00000000004d17dc	add	x8, x8, #0x10
00000000004d17e0	cmp	x8, x9
00000000004d17e4	b.ne	0x4d17cc
00000000004d17e8	b	0x4d17fc
00000000004d17ec	cmp	x8, x9
00000000004d17f0	b.eq	0x4d17fc
00000000004d17f4	ldr	x8, [x8]
00000000004d17f8	cbnz	x8, 0x4d1854
00000000004d17fc	str	x22, [sp, #0x8]
00000000004d1800	cbz	x22, 0x4d1854
00000000004d1804	add	x1, sp, #0x8
00000000004d1808	mov	x0, x19
00000000004d180c	bl	__ZNKSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE4findIPKS1_EENS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEERKT_
00000000004d1810	cmp	x25, x0
00000000004d1814	b.eq	0x4d1854
00000000004d1818	mov	x0, x22
00000000004d181c	bl	__ZN13SequenceGraph18GetNodeTypeForAtomERK6CDAtom
00000000004d1820	mov	x23, x0
00000000004d1824	mov	x0, x22
00000000004d1828	bl	__ZNK6CDAtom18GetExpandedResidueEv
00000000004d182c	cbz	x0, 0x4d1844
00000000004d1830	mov	x0, x20
00000000004d1834	mov	x1, x22
00000000004d1838	mov	x2, x23
00000000004d183c	bl	__ZN13SequenceGraph16AddExpandedNodesER6CDAtomNS_8NodeTypeE
00000000004d1840	b	0x4d1854
00000000004d1844	mov	x0, x20
00000000004d1848	mov	x1, x22
00000000004d184c	mov	x2, x23
00000000004d1850	bl	__ZN13SequenceGraph7AddNodeER6CDAtomNS_8NodeTypeE
00000000004d1854	add	x21, x21, #0x8
00000000004d1858	cmp	x21, x27
00000000004d185c	b.ne	0x4d17a4
00000000004d1860	ldr	x21, [sp, #0x20]
00000000004d1864	cbz	x21, 0x4d1874
00000000004d1868	str	x21, [sp, #0x28]
00000000004d186c	mov	x0, x21
00000000004d1870	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004d1874	ldr	x9, [x26, #0x8]
00000000004d1878	cbz	x9, 0x4d188c
00000000004d187c	mov	x8, x9
00000000004d1880	ldr	x9, [x9]
00000000004d1884	cbnz	x9, 0x4d187c
00000000004d1888	b	0x4d18a0
00000000004d188c	ldr	x8, [x26, #0x10]
00000000004d1890	ldr	x9, [x8]
00000000004d1894	cmp	x9, x26
00000000004d1898	mov	x26, x8
00000000004d189c	b.ne	0x4d188c
00000000004d18a0	mov	x26, x8
00000000004d18a4	cmp	x8, x24
00000000004d18a8	b.ne	0x4d16e8
00000000004d18ac	ldr	x1, [sp, #0x40]
00000000004d18b0	add	x0, sp, #0x38
00000000004d18b4	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000004d18b8	ldp	x29, x30, [sp, #0xa0]
00000000004d18bc	ldp	x20, x19, [sp, #0x90]
00000000004d18c0	ldp	x22, x21, [sp, #0x80]
00000000004d18c4	ldp	x24, x23, [sp, #0x70]
00000000004d18c8	ldp	x26, x25, [sp, #0x60]
00000000004d18cc	ldp	x28, x27, [sp, #0x50]
00000000004d18d0	add	sp, sp, #0xb0
00000000004d18d4	ret
00000000004d18d8	mov	w0, #0x20
00000000004d18dc	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
00000000004d18e0	mov	x19, x0
00000000004d18e4	adrp	x1, 361 ; 0x63a000
00000000004d18e8	add	x1, x1, #0x722 ; literal pool for: "!(monomer->IsResidue() && monomer->IsInExpandedResidue())"
00000000004d18ec	add	x0, sp, #0x20
00000000004d18f0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000004d18f4	adrp	x1, 361 ; 0x63a000
00000000004d18f8	add	x1, x1, #0x75c ; literal pool for: "/Users/jenkins/workspace/DSK/develop/ChemDrawMac/source/ChemDraw/DLLs/ChemDrawBase/X-Platform/SequenceGraph.cpp"
00000000004d18fc	add	x0, sp, #0x8
00000000004d1900	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000004d1904	mov	w21, #0x1
00000000004d1908	add	x1, sp, #0x20
00000000004d190c	add	x2, sp, #0x8
00000000004d1910	mov	x0, x19
00000000004d1914	mov	w3, #0x173
00000000004d1918	bl	0x574060 ; symbol stub for: __ZN22InternalErrorExceptionC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_i
00000000004d191c	mov	w21, #0x0
00000000004d1920	adrp	x1, 425 ; 0x67a000
00000000004d1924	ldr	x1, [x1, #0x878] ; literal pool symbol address: __ZTI22InternalErrorException
00000000004d1928	adrp	x2, 424 ; 0x679000
00000000004d192c	ldr	x2, [x2, #0x3a0] ; literal pool symbol address: __ZN22InternalErrorExceptionD1Ev
00000000004d1930	mov	x0, x19
00000000004d1934	bl	0x575a58 ; symbol stub for: ___cxa_throw
00000000004d1938	brk	#0x1
00000000004d193c	b	0x4d19a4
00000000004d1940	mov	x20, x0
00000000004d1944	ldrsb	w8, [sp, #0x1f]
00000000004d1948	tbz	w8, #0x1f, 0x4d1954
00000000004d194c	ldr	x0, [sp, #0x8]
00000000004d1950	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004d1954	ldrsb	w8, [sp, #0x37]
00000000004d1958	tbz	w8, #0x1f, 0x4d196c
00000000004d195c	ldr	x0, [sp, #0x20]
00000000004d1960	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004d1964	tbnz	w21, #0x0, 0x4d1990
00000000004d1968	b	0x4d19c4
00000000004d196c	cbnz	w21, 0x4d1990
00000000004d1970	b	0x4d19c4
00000000004d1974	mov	x20, x0
00000000004d1978	ldrsb	w8, [sp, #0x37]
00000000004d197c	tbz	w8, #0x1f, 0x4d1990
00000000004d1980	ldr	x0, [sp, #0x20]
00000000004d1984	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004d1988	b	0x4d1990
00000000004d198c	mov	x20, x0
00000000004d1990	mov	x0, x19
00000000004d1994	bl	0x575a10 ; symbol stub for: ___cxa_free_exception
00000000004d1998	b	0x4d19c4
00000000004d199c	b	0x4d19a4
00000000004d19a0	b	0x4d19a4
00000000004d19a4	mov	x20, x0
00000000004d19a8	b	0x4d19c4
00000000004d19ac	b	0x4d19b0
00000000004d19b0	mov	x20, x0
00000000004d19b4	ldr	x0, [sp, #0x20]
00000000004d19b8	cbz	x0, 0x4d19c4
00000000004d19bc	str	x0, [sp, #0x28]
00000000004d19c0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004d19c4	ldr	x1, [sp, #0x40]
00000000004d19c8	add	x0, sp, #0x38
00000000004d19cc	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000004d19d0	mov	x0, x20
00000000004d19d4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `SequenceGraph::GetBranchesConnectedToBackbone(std::__1::vector<SequenceGraph::Node const*, std::__1::allocator<SequenceGraph::Node const*>> const&) const`

- **符号原名**：`__ZNK13SequenceGraph30GetBranchesConnectedToBackboneERKNSt3__16vectorIPKNS_4NodeENS0_9allocatorIS4_EEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：181 行

```asm
00000000004d3b3c	sub	sp, sp, #0xc0
00000000004d3b40	stp	x26, x25, [sp, #0x70]
00000000004d3b44	stp	x24, x23, [sp, #0x80]
00000000004d3b48	stp	x22, x21, [sp, #0x90]
00000000004d3b4c	stp	x20, x19, [sp, #0xa0]
00000000004d3b50	stp	x29, x30, [sp, #0xb0]
00000000004d3b54	add	x29, sp, #0xb0
00000000004d3b58	mov	x21, x1
00000000004d3b5c	mov	x20, x0
00000000004d3b60	mov	x19, x8
00000000004d3b64	ldr	x1, [x1]
00000000004d3b68	ldr	x2, [x21, #0x8]
00000000004d3b6c	add	x22, sp, #0x38
00000000004d3b70	add	x0, sp, #0x50
00000000004d3b74	add	x3, sp, #0x38
00000000004d3b78	bl	__ZNSt3__13setIPKN13SequenceGraph4NodeENS_4lessIS4_EENS_9allocatorIS4_EEEC2B8ue170006INS_11__wrap_iterIPKS4_EEEET_SF_RKS6_
00000000004d3b7c	add	x22, x22, #0x8
00000000004d3b80	stp	xzr, xzr, [sp, #0x40]
00000000004d3b84	str	x22, [sp, #0x38]
00000000004d3b88	ldp	x23, x21, [x21]
00000000004d3b8c	cmp	x23, x21
00000000004d3b90	b.eq	0x4d3d44
00000000004d3b94	add	x8, sp, #0x20
00000000004d3b98	add	x24, x8, #0x8
00000000004d3b9c	ldr	x1, [x23]
00000000004d3ba0	add	x8, sp, #0x20
00000000004d3ba4	mov	x0, x20
00000000004d3ba8	bl	__ZNK13SequenceGraph16GetNeighborNodesERKNS_4NodeE
00000000004d3bac	ldr	x25, [sp, #0x20]
00000000004d3bb0	cmp	x25, x24
00000000004d3bb4	b.eq	0x4d3c30
00000000004d3bb8	ldr	x8, [x25, #0x20]
00000000004d3bbc	str	x8, [sp, #0x8]
00000000004d3bc0	ldr	x9, [sp, #0x58]
00000000004d3bc4	cbz	x9, 0x4d3be8
00000000004d3bc8	ldr	x10, [x9, #0x20]
00000000004d3bcc	cmp	x8, x10
00000000004d3bd0	b.lo	0x4d3be0
00000000004d3bd4	cmp	x10, x8
00000000004d3bd8	b.hs	0x4d3bf8
00000000004d3bdc	add	x9, x9, #0x8
00000000004d3be0	ldr	x9, [x9]
00000000004d3be4	cbnz	x9, 0x4d3bc8
00000000004d3be8	add	x0, sp, #0x38
00000000004d3bec	add	x1, sp, #0x8
00000000004d3bf0	add	x2, sp, #0x8
00000000004d3bf4	bl	__ZNSt3__16__treeIPKN13SequenceGraph4NodeENS_4lessIS4_EENS_9allocatorIS4_EEE25__emplace_unique_key_argsIS4_JRKS4_EEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
00000000004d3bf8	ldr	x9, [x25, #0x8]
00000000004d3bfc	cbz	x9, 0x4d3c10
00000000004d3c00	mov	x8, x9
00000000004d3c04	ldr	x9, [x9]
00000000004d3c08	cbnz	x9, 0x4d3c00
00000000004d3c0c	b	0x4d3c24
00000000004d3c10	ldr	x8, [x25, #0x10]
00000000004d3c14	ldr	x9, [x8]
00000000004d3c18	cmp	x9, x25
00000000004d3c1c	mov	x25, x8
00000000004d3c20	b.ne	0x4d3c10
00000000004d3c24	mov	x25, x8
00000000004d3c28	cmp	x8, x24
00000000004d3c2c	b.ne	0x4d3bb8
00000000004d3c30	ldr	x1, [sp, #0x28]
00000000004d3c34	add	x0, sp, #0x20
00000000004d3c38	bl	__ZNSt3__16__treeIPKN13SequenceGraph4NodeENS_4lessIS4_EENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
00000000004d3c3c	add	x23, x23, #0x8
00000000004d3c40	cmp	x23, x21
00000000004d3c44	b.ne	0x4d3b9c
00000000004d3c48	ldr	x23, [sp, #0x38]
00000000004d3c4c	stp	xzr, xzr, [x19, #0x8]
00000000004d3c50	str	xzr, [x19]
00000000004d3c54	add	x8, sp, #0x20
00000000004d3c58	add	x8, x8, #0x8
00000000004d3c5c	stp	xzr, xzr, [sp, #0x28]
00000000004d3c60	str	x8, [sp, #0x20]
00000000004d3c64	cmp	x23, x22
00000000004d3c68	b.eq	0x4d3d64
00000000004d3c6c	add	x20, x20, #0x48
00000000004d3c70	add	x8, sp, #0x8
00000000004d3c74	add	x21, x8, #0x8
00000000004d3c78	mov	w24, #0x1
00000000004d3c7c	mov	w25, #0x29a
00000000004d3c80	ldr	x0, [x23, #0x20]
00000000004d3c84	ldr	w8, [x0]
00000000004d3c88	cmp	w8, #0x9
00000000004d3c8c	lsl	w8, w24, w8
00000000004d3c90	and	w8, w8, w25
00000000004d3c94	ccmp	w8, #0x0, #0x4, ls
00000000004d3c98	b.eq	0x4d3d04
00000000004d3c9c	ldr	x8, [sp, #0x28]
00000000004d3ca0	cbz	x8, 0x4d3cc4
00000000004d3ca4	ldr	x9, [x8, #0x20]
00000000004d3ca8	cmp	x0, x9
00000000004d3cac	b.lo	0x4d3cbc
00000000004d3cb0	cmp	x9, x0
00000000004d3cb4	b.hs	0x4d3d04
00000000004d3cb8	add	x8, x8, #0x8
00000000004d3cbc	ldr	x8, [x8]
00000000004d3cc0	cbnz	x8, 0x4d3ca4
00000000004d3cc4	mov	x1, x20
00000000004d3cc8	bl	__ZN12_GLOBAL__N_119FindContainerOfNodeERKN13SequenceGraph4NodeERKNSt3__16vectorINS5_IPS2_NS4_9allocatorIS6_EEEENS7_IS9_EEEE
00000000004d3ccc	ldp	x1, x2, [x0]
00000000004d3cd0	add	x0, sp, #0x8
00000000004d3cd4	sub	x3, x29, #0x48
00000000004d3cd8	bl	__ZNSt3__13setIPKN13SequenceGraph4NodeENS_4lessIS4_EENS_9allocatorIS4_EEEC2B8ue170006INS_11__wrap_iterIPKS4_EEEET_SF_RKS6_
00000000004d3cdc	ldr	x1, [sp, #0x8]
00000000004d3ce0	add	x0, sp, #0x20
00000000004d3ce4	mov	x2, x21
00000000004d3ce8	bl	__ZNSt3__13setIPKN13SequenceGraph4NodeENS_4lessIS4_EENS_9allocatorIS4_EEE6insertB8ue170006INS_21__tree_const_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEEEvT_SH_
00000000004d3cec	add	x1, sp, #0x8
00000000004d3cf0	mov	x0, x19
00000000004d3cf4	bl	__ZNSt3__16vectorINS_3setIPKN13SequenceGraph4NodeENS_4lessIS5_EENS_9allocatorIS5_EEEENS8_ISA_EEE9push_backB8ue170006ERKSA_
00000000004d3cf8	ldr	x1, [sp, #0x10]
00000000004d3cfc	add	x0, sp, #0x8
00000000004d3d00	bl	__ZNSt3__16__treeIPKN13SequenceGraph4NodeENS_4lessIS4_EENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
00000000004d3d04	ldr	x9, [x23, #0x8]
00000000004d3d08	cbz	x9, 0x4d3d1c
00000000004d3d0c	mov	x8, x9
00000000004d3d10	ldr	x9, [x9]
00000000004d3d14	cbnz	x9, 0x4d3d0c
00000000004d3d18	b	0x4d3d30
00000000004d3d1c	ldr	x8, [x23, #0x10]
00000000004d3d20	ldr	x9, [x8]
00000000004d3d24	cmp	x9, x23
00000000004d3d28	mov	x23, x8
00000000004d3d2c	b.ne	0x4d3d1c
00000000004d3d30	mov	x23, x8
00000000004d3d34	cmp	x8, x22
00000000004d3d38	b.ne	0x4d3c80
00000000004d3d3c	ldr	x1, [sp, #0x28]
00000000004d3d40	b	0x4d3d68
00000000004d3d44	mov	x1, #0x0
00000000004d3d48	stp	xzr, xzr, [x19]
00000000004d3d4c	str	xzr, [x19, #0x10]
00000000004d3d50	add	x8, sp, #0x20
00000000004d3d54	add	x8, x8, #0x8
00000000004d3d58	stp	xzr, xzr, [sp, #0x28]
00000000004d3d5c	str	x8, [sp, #0x20]
00000000004d3d60	b	0x4d3d68
00000000004d3d64	mov	x1, #0x0
00000000004d3d68	add	x0, sp, #0x20
00000000004d3d6c	bl	__ZNSt3__16__treeIPKN13SequenceGraph4NodeENS_4lessIS4_EENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
00000000004d3d70	ldr	x1, [sp, #0x40]
00000000004d3d74	add	x0, sp, #0x38
00000000004d3d78	bl	__ZNSt3__16__treeIPKN13SequenceGraph4NodeENS_4lessIS4_EENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
00000000004d3d7c	ldr	x1, [sp, #0x58]
00000000004d3d80	add	x0, sp, #0x50
00000000004d3d84	bl	__ZNSt3__16__treeIPKN13SequenceGraph4NodeENS_4lessIS4_EENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
00000000004d3d88	ldp	x29, x30, [sp, #0xb0]
00000000004d3d8c	ldp	x20, x19, [sp, #0xa0]
00000000004d3d90	ldp	x22, x21, [sp, #0x90]
00000000004d3d94	ldp	x24, x23, [sp, #0x80]
00000000004d3d98	ldp	x26, x25, [sp, #0x70]
00000000004d3d9c	add	sp, sp, #0xc0
00000000004d3da0	ret
00000000004d3da4	mov	x20, x0
00000000004d3da8	ldr	x1, [sp, #0x10]
00000000004d3dac	add	x0, sp, #0x8
00000000004d3db0	bl	__ZNSt3__16__treeIPKN13SequenceGraph4NodeENS_4lessIS4_EENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
00000000004d3db4	b	0x4d3dbc
00000000004d3db8	mov	x20, x0
00000000004d3dbc	ldr	x1, [sp, #0x28]
00000000004d3dc0	add	x0, sp, #0x20
00000000004d3dc4	bl	__ZNSt3__16__treeIPKN13SequenceGraph4NodeENS_4lessIS4_EENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
00000000004d3dc8	str	x19, [sp, #0x20]
00000000004d3dcc	add	x0, sp, #0x20
00000000004d3dd0	bl	__ZNSt3__16vectorINS_3setIPKN13SequenceGraph4NodeENS_4lessIS5_EENS_9allocatorIS5_EEEENS8_ISA_EEE16__destroy_vectorclB8ue170006Ev
00000000004d3dd4	b	0x4d3df0
00000000004d3dd8	mov	x20, x0
00000000004d3ddc	b	0x4d3df0
00000000004d3de0	mov	x20, x0
00000000004d3de4	ldr	x1, [sp, #0x28]
00000000004d3de8	add	x0, sp, #0x20
00000000004d3dec	bl	__ZNSt3__16__treeIPKN13SequenceGraph4NodeENS_4lessIS4_EENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
00000000004d3df0	ldr	x1, [sp, #0x40]
00000000004d3df4	add	x0, sp, #0x38
00000000004d3df8	bl	__ZNSt3__16__treeIPKN13SequenceGraph4NodeENS_4lessIS4_EENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
00000000004d3dfc	ldr	x1, [sp, #0x58]
00000000004d3e00	add	x0, sp, #0x50
00000000004d3e04	bl	__ZNSt3__16__treeIPKN13SequenceGraph4NodeENS_4lessIS4_EENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
00000000004d3e08	mov	x0, x20
00000000004d3e0c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `SequenceGraph::FindClosestConnectedBranchBackboneJunction(SequenceGraph::Node const&, std::__1::vector<SequenceGraph::Node const*, std::__1::allocator<SequenceGraph::Node const*>> const&) const`

- **符号原名**：`__ZNK13SequenceGraph42FindClosestConnectedBranchBackboneJunctionERKNS_4NodeERKNSt3__16vectorIPS1_NS3_9allocatorIS5_EEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：180 行

```asm
00000000004d3e10	sub	sp, sp, #0x120
00000000004d3e14	stp	d9, d8, [sp, #0xb0]
00000000004d3e18	stp	x28, x27, [sp, #0xc0]
00000000004d3e1c	stp	x26, x25, [sp, #0xd0]
00000000004d3e20	stp	x24, x23, [sp, #0xe0]
00000000004d3e24	stp	x22, x21, [sp, #0xf0]
00000000004d3e28	stp	x20, x19, [sp, #0x100]
00000000004d3e2c	stp	x29, x30, [sp, #0x110]
00000000004d3e30	add	x29, sp, #0x110
00000000004d3e34	mov	x20, x1
00000000004d3e38	mov	x19, x0
00000000004d3e3c	ldp	x1, x2, [x2]
00000000004d3e40	sub	x0, x29, #0x80
00000000004d3e44	add	x3, sp, #0x78
00000000004d3e48	bl	__ZNSt3__13setIPKN13SequenceGraph4NodeENS_4lessIS4_EENS_9allocatorIS4_EEEC2B8ue170006INS_11__wrap_iterIPKS4_EEEET_SF_RKS6_
00000000004d3e4c	add	x21, sp, #0x78
00000000004d3e50	add	x8, sp, #0x78
00000000004d3e54	mov	x0, x19
00000000004d3e58	mov	x1, x20
00000000004d3e5c	bl	__ZNK13SequenceGraph16GetNeighborNodesERKNS_4NodeE
00000000004d3e60	ldr	x27, [sp, #0x78]
00000000004d3e64	add	x8, x21, #0x8
00000000004d3e68	str	x8, [sp, #0x10]
00000000004d3e6c	cmp	x27, x8
00000000004d3e70	b.eq	0x4d403c
00000000004d3e74	mov	x21, #0x0
00000000004d3e78	mov	x24, #0x0
00000000004d3e7c	add	x8, x19, #0x48
00000000004d3e80	str	x8, [sp, #0x8]
00000000004d3e84	add	x8, sp, #0x60
00000000004d3e88	add	x25, x8, #0x8
00000000004d3e8c	add	x8, sp, #0x48
00000000004d3e90	add	x26, x8, #0x8
00000000004d3e94	ldr	x0, [x27, #0x20]
00000000004d3e98	ldr	w8, [x0]
00000000004d3e9c	cmp	w8, #0x9
00000000004d3ea0	mov	w9, #0x1
00000000004d3ea4	lsl	w8, w9, w8
00000000004d3ea8	mov	w9, #0x29a
00000000004d3eac	and	w8, w8, w9
00000000004d3eb0	ccmp	w8, #0x0, #0x4, ls
00000000004d3eb4	b.eq	0x4d3ffc
00000000004d3eb8	ldr	x1, [sp, #0x8]
00000000004d3ebc	bl	__ZN12_GLOBAL__N_119FindContainerOfNodeERKN13SequenceGraph4NodeERKNSt3__16vectorINS5_IPS2_NS4_9allocatorIS6_EEEENS7_IS9_EEEE
00000000004d3ec0	ldp	x1, x2, [x0]
00000000004d3ec4	add	x0, sp, #0x60
00000000004d3ec8	add	x3, sp, #0x48
00000000004d3ecc	bl	__ZNSt3__13setIPKN13SequenceGraph4NodeENS_4lessIS4_EENS_9allocatorIS4_EEEC2B8ue170006INS_11__wrap_iterIPKS4_EEEET_SF_RKS6_
00000000004d3ed0	ldr	x28, [sp, #0x60]
00000000004d3ed4	cmp	x28, x25
00000000004d3ed8	b.eq	0x4d3ff0
00000000004d3edc	ldr	x23, [x28, #0x20]
00000000004d3ee0	add	x8, sp, #0x48
00000000004d3ee4	mov	x0, x19
00000000004d3ee8	mov	x1, x23
00000000004d3eec	bl	__ZNK13SequenceGraph30GetBackboneJunctionsFromBranchERKNS_4NodeE
00000000004d3ef0	ldr	x22, [sp, #0x48]
00000000004d3ef4	cmp	x22, x26
00000000004d3ef8	b.eq	0x4d3fac
00000000004d3efc	ldr	x20, [x22, #0x20]
00000000004d3f00	ldur	x8, [x29, #-0x78]
00000000004d3f04	cbz	x8, 0x4d3f28
00000000004d3f08	ldr	x9, [x8, #0x20]
00000000004d3f0c	cmp	x20, x9
00000000004d3f10	b.lo	0x4d3f20
00000000004d3f14	cmp	x9, x20
00000000004d3f18	b.hs	0x4d3f74
00000000004d3f1c	add	x8, x8, #0x8
00000000004d3f20	ldr	x8, [x8]
00000000004d3f24	cbnz	x8, 0x4d3f08
00000000004d3f28	cbz	x24, 0x4d3f6c
00000000004d3f2c	ldr	x0, [x20, #0x8]
00000000004d3f30	ldr	x8, [x0]
00000000004d3f34	ldr	x9, [x8, #0x1f8]
00000000004d3f38	add	x8, sp, #0x30
00000000004d3f3c	blr	x9
00000000004d3f40	ldr	d8, [sp, #0x38]
00000000004d3f44	ldr	x0, [x24, #0x8]
00000000004d3f48	ldr	x8, [x0]
00000000004d3f4c	ldr	x9, [x8, #0x1f8]
00000000004d3f50	add	x8, sp, #0x18
00000000004d3f54	blr	x9
00000000004d3f58	ldr	d0, [sp, #0x20]
00000000004d3f5c	fcmp	d8, d0
00000000004d3f60	csel	x24, x24, x20, le
00000000004d3f64	csel	x21, x21, x23, le
00000000004d3f68	b	0x4d3f74
00000000004d3f6c	mov	x24, x20
00000000004d3f70	mov	x21, x23
00000000004d3f74	ldr	x9, [x22, #0x8]
00000000004d3f78	cbz	x9, 0x4d3f8c
00000000004d3f7c	mov	x8, x9
00000000004d3f80	ldr	x9, [x9]
00000000004d3f84	cbnz	x9, 0x4d3f7c
00000000004d3f88	b	0x4d3fa0
00000000004d3f8c	ldr	x8, [x22, #0x10]
00000000004d3f90	ldr	x9, [x8]
00000000004d3f94	cmp	x9, x22
00000000004d3f98	mov	x22, x8
00000000004d3f9c	b.ne	0x4d3f8c
00000000004d3fa0	mov	x22, x8
00000000004d3fa4	cmp	x8, x26
00000000004d3fa8	b.ne	0x4d3efc
00000000004d3fac	ldr	x1, [sp, #0x50]
00000000004d3fb0	add	x0, sp, #0x48
00000000004d3fb4	bl	__ZNSt3__16__treeIPKN13SequenceGraph4NodeENS_4lessIS4_EENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
00000000004d3fb8	ldr	x9, [x28, #0x8]
00000000004d3fbc	cbz	x9, 0x4d3fd0
00000000004d3fc0	mov	x8, x9
00000000004d3fc4	ldr	x9, [x9]
00000000004d3fc8	cbnz	x9, 0x4d3fc0
00000000004d3fcc	b	0x4d3fe4
00000000004d3fd0	ldr	x8, [x28, #0x10]
00000000004d3fd4	ldr	x9, [x8]
00000000004d3fd8	cmp	x9, x28
00000000004d3fdc	mov	x28, x8
00000000004d3fe0	b.ne	0x4d3fd0
00000000004d3fe4	mov	x28, x8
00000000004d3fe8	cmp	x8, x25
00000000004d3fec	b.ne	0x4d3edc
00000000004d3ff0	ldr	x1, [sp, #0x68]
00000000004d3ff4	add	x0, sp, #0x60
00000000004d3ff8	bl	__ZNSt3__16__treeIPKN13SequenceGraph4NodeENS_4lessIS4_EENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
00000000004d3ffc	ldr	x9, [x27, #0x8]
00000000004d4000	cbz	x9, 0x4d4014
00000000004d4004	mov	x8, x9
00000000004d4008	ldr	x9, [x9]
00000000004d400c	cbnz	x9, 0x4d4004
00000000004d4010	b	0x4d4028
00000000004d4014	ldr	x8, [x27, #0x10]
00000000004d4018	ldr	x9, [x8]
00000000004d401c	cmp	x9, x27
00000000004d4020	mov	x27, x8
00000000004d4024	b.ne	0x4d4014
00000000004d4028	mov	x27, x8
00000000004d402c	ldr	x9, [sp, #0x10]
00000000004d4030	cmp	x8, x9
00000000004d4034	b.ne	0x4d3e94
00000000004d4038	b	0x4d4044
00000000004d403c	mov	x24, #0x0
00000000004d4040	mov	x21, #0x0
00000000004d4044	ldr	x1, [sp, #0x80]
00000000004d4048	add	x0, sp, #0x78
00000000004d404c	bl	__ZNSt3__16__treeIPKN13SequenceGraph4NodeENS_4lessIS4_EENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
00000000004d4050	ldur	x1, [x29, #-0x78]
00000000004d4054	sub	x0, x29, #0x80
00000000004d4058	bl	__ZNSt3__16__treeIPKN13SequenceGraph4NodeENS_4lessIS4_EENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
00000000004d405c	mov	x0, x21
00000000004d4060	mov	x1, x24
00000000004d4064	ldp	x29, x30, [sp, #0x110]
00000000004d4068	ldp	x20, x19, [sp, #0x100]
00000000004d406c	ldp	x22, x21, [sp, #0xf0]
00000000004d4070	ldp	x24, x23, [sp, #0xe0]
00000000004d4074	ldp	x26, x25, [sp, #0xd0]
00000000004d4078	ldp	x28, x27, [sp, #0xc0]
00000000004d407c	ldp	d9, d8, [sp, #0xb0]
00000000004d4080	add	sp, sp, #0x120
00000000004d4084	ret
00000000004d4088	mov	x19, x0
00000000004d408c	b	0x4d40cc
00000000004d4090	mov	x19, x0
00000000004d4094	b	0x4d40c0
00000000004d4098	mov	x19, x0
00000000004d409c	b	0x4d40b4
00000000004d40a0	b	0x4d40a4
00000000004d40a4	mov	x19, x0
00000000004d40a8	ldr	x1, [sp, #0x50]
00000000004d40ac	add	x0, sp, #0x48
00000000004d40b0	bl	__ZNSt3__16__treeIPKN13SequenceGraph4NodeENS_4lessIS4_EENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
00000000004d40b4	ldr	x1, [sp, #0x68]
00000000004d40b8	add	x0, sp, #0x60
00000000004d40bc	bl	__ZNSt3__16__treeIPKN13SequenceGraph4NodeENS_4lessIS4_EENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
00000000004d40c0	ldr	x1, [sp, #0x80]
00000000004d40c4	add	x0, sp, #0x78
00000000004d40c8	bl	__ZNSt3__16__treeIPKN13SequenceGraph4NodeENS_4lessIS4_EENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
00000000004d40cc	ldur	x1, [x29, #-0x78]
00000000004d40d0	sub	x0, x29, #0x80
00000000004d40d4	bl	__ZNSt3__16__treeIPKN13SequenceGraph4NodeENS_4lessIS4_EENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
00000000004d40d8	mov	x0, x19
00000000004d40dc	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `SequenceGraph::BuildEdges(CDObjectSet<CDObject> const&)`

- **符号原名**：`__ZN13SequenceGraph10BuildEdgesERK11CDObjectSetI8CDObjectE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：174 行

```asm
00000000004d19d8	sub	sp, sp, #0xa0
00000000004d19dc	stp	x26, x25, [sp, #0x50]
00000000004d19e0	stp	x24, x23, [sp, #0x60]
00000000004d19e4	stp	x22, x21, [sp, #0x70]
00000000004d19e8	stp	x20, x19, [sp, #0x80]
00000000004d19ec	stp	x29, x30, [sp, #0x90]
00000000004d19f0	add	x29, sp, #0x90
00000000004d19f4	mov	x19, x1
00000000004d19f8	mov	x20, x0
00000000004d19fc	add	x21, sp, #0x30
00000000004d1a00	add	x8, sp, #0x30
00000000004d1a04	mov	x0, x1
00000000004d1a08	bl	__ZN14SequenceHelper15GetBridgedBondsERK11CDObjectSetI8CDObjectE
00000000004d1a0c	add	x8, sp, #0x18
00000000004d1a10	add	x8, x8, #0x8
00000000004d1a14	stp	xzr, xzr, [sp, #0x20]
00000000004d1a18	str	x8, [sp, #0x18]
00000000004d1a1c	ldr	x24, [sp, #0x30]
00000000004d1a20	add	x21, x21, #0x8
00000000004d1a24	cmp	x24, x21
00000000004d1a28	b.eq	0x4d1b44
00000000004d1a2c	mov	w22, #0x14d
00000000004d1a30	adrp	x23, 204 ; 0x59d000
00000000004d1a34	add	x23, x23, #0x24c
00000000004d1a38	ldr	x1, [x24, #0x20]
00000000004d1a3c	ldp	x8, x9, [x20]
00000000004d1a40	mov	x10, x8
00000000004d1a44	cmp	x8, x9
00000000004d1a48	b.eq	0x4d1a74
00000000004d1a4c	ldr	x11, [x1, #0xf0]
00000000004d1a50	mov	x10, x8
00000000004d1a54	ldr	x12, [x10]
00000000004d1a58	ldr	x12, [x12, #0x8]
00000000004d1a5c	cmp	x12, x11
00000000004d1a60	b.eq	0x4d1a74
00000000004d1a64	add	x10, x10, #0x10
00000000004d1a68	cmp	x10, x9
00000000004d1a6c	b.ne	0x4d1a54
00000000004d1a70	b	0x4d1a84
00000000004d1a74	cmp	x10, x9
00000000004d1a78	b.eq	0x4d1a84
00000000004d1a7c	ldr	x10, [x10]
00000000004d1a80	b	0x4d1a88
00000000004d1a84	mov	x10, #0x0
00000000004d1a88	cmp	x8, x9
00000000004d1a8c	b.eq	0x4d1ab4
00000000004d1a90	ldr	x11, [x1, #0xf8]
00000000004d1a94	ldr	x12, [x8]
00000000004d1a98	ldr	x12, [x12, #0x8]
00000000004d1a9c	cmp	x12, x11
00000000004d1aa0	b.eq	0x4d1ab4
00000000004d1aa4	add	x8, x8, #0x10
00000000004d1aa8	cmp	x8, x9
00000000004d1aac	b.ne	0x4d1a94
00000000004d1ab0	b	0x4d1b0c
00000000004d1ab4	cmp	x8, x9
00000000004d1ab8	b.eq	0x4d1b0c
00000000004d1abc	cbz	x10, 0x4d1b0c
00000000004d1ac0	ldr	x8, [x8]
00000000004d1ac4	cbz	x8, 0x4d1b0c
00000000004d1ac8	ldr	w9, [x10]
00000000004d1acc	sub	w9, w9, #0x1
00000000004d1ad0	cmp	w9, #0x9
00000000004d1ad4	b.hs	0x4d1ae0
00000000004d1ad8	lsr	w9, w22, w9
00000000004d1adc	tbnz	w9, #0x0, 0x4d1b00
00000000004d1ae0	ldr	w8, [x8]
00000000004d1ae4	sub	w8, w8, #0x1
00000000004d1ae8	cmp	w8, #0x9
00000000004d1aec	b.hs	0x4d1af8
00000000004d1af0	ldr	w2, [x23, w8, sxtw #2]
00000000004d1af4	b	0x4d1b04
00000000004d1af8	mov	w2, #0x1
00000000004d1afc	b	0x4d1b04
00000000004d1b00	mov	w2, #0x2
00000000004d1b04	mov	x0, x20
00000000004d1b08	bl	__ZN13SequenceGraph7AddEdgeER6CDBondNS_8EdgeTypeE
00000000004d1b0c	ldr	x9, [x24, #0x8]
00000000004d1b10	cbz	x9, 0x4d1b24
00000000004d1b14	mov	x8, x9
00000000004d1b18	ldr	x9, [x9]
00000000004d1b1c	cbnz	x9, 0x4d1b14
00000000004d1b20	b	0x4d1b38
00000000004d1b24	ldr	x8, [x24, #0x10]
00000000004d1b28	ldr	x9, [x8]
00000000004d1b2c	cmp	x9, x24
00000000004d1b30	mov	x24, x8
00000000004d1b34	b.ne	0x4d1b24
00000000004d1b38	mov	x24, x8
00000000004d1b3c	cmp	x8, x21
00000000004d1b40	b.ne	0x4d1a38
00000000004d1b44	ldp	x23, x24, [x20]
00000000004d1b48	cmp	x23, x24
00000000004d1b4c	b.eq	0x4d1c18
00000000004d1b50	add	x25, x19, #0x8
00000000004d1b54	ldr	x8, [x23]
00000000004d1b58	ldr	x0, [x8, #0x8]
00000000004d1b5c	mov	x8, sp
00000000004d1b60	bl	__ZNK6CDAtom11GetAllBondsEv
00000000004d1b64	ldp	x21, x26, [sp]
00000000004d1b68	cmp	x21, x26
00000000004d1b6c	b.eq	0x4d1bfc
00000000004d1b70	ldr	x8, [x21]
00000000004d1b74	ldp	x9, x10, [x20, #0x18]
00000000004d1b78	cmp	x9, x10
00000000004d1b7c	b.eq	0x4d1ba0
00000000004d1b80	ldr	x11, [x9]
00000000004d1b84	ldr	x11, [x11, #0x8]
00000000004d1b88	cmp	x11, x8
00000000004d1b8c	b.eq	0x4d1ba0
00000000004d1b90	add	x9, x9, #0x10
00000000004d1b94	cmp	x9, x10
00000000004d1b98	b.ne	0x4d1b80
00000000004d1b9c	b	0x4d1bb0
00000000004d1ba0	cmp	x9, x10
00000000004d1ba4	b.eq	0x4d1bb0
00000000004d1ba8	ldr	x9, [x9]
00000000004d1bac	cbnz	x9, 0x4d1bec
00000000004d1bb0	str	x8, [sp, #0x48]
00000000004d1bb4	cbz	x8, 0x4d1bec
00000000004d1bb8	add	x1, sp, #0x48
00000000004d1bbc	mov	x0, x19
00000000004d1bc0	bl	__ZNKSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE4findIPKS1_EENS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEERKT_
00000000004d1bc4	cmp	x25, x0
00000000004d1bc8	b.eq	0x4d1bec
00000000004d1bcc	ldr	x22, [x21]
00000000004d1bd0	mov	x0, x20
00000000004d1bd4	mov	x1, x22
00000000004d1bd8	bl	__ZNK13SequenceGraph18GetEdgeTypeForBondERK6CDBond
00000000004d1bdc	mov	x2, x0
00000000004d1be0	mov	x0, x20
00000000004d1be4	mov	x1, x22
00000000004d1be8	bl	__ZN13SequenceGraph7AddEdgeER6CDBondNS_8EdgeTypeE
00000000004d1bec	add	x21, x21, #0x8
00000000004d1bf0	cmp	x21, x26
00000000004d1bf4	b.ne	0x4d1b70
00000000004d1bf8	ldr	x21, [sp]
00000000004d1bfc	cbz	x21, 0x4d1c0c
00000000004d1c00	str	x21, [sp, #0x8]
00000000004d1c04	mov	x0, x21
00000000004d1c08	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004d1c0c	add	x23, x23, #0x10
00000000004d1c10	cmp	x23, x24
00000000004d1c14	b.ne	0x4d1b54
00000000004d1c18	ldr	x1, [sp, #0x20]
00000000004d1c1c	add	x0, sp, #0x18
00000000004d1c20	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000004d1c24	ldr	x1, [sp, #0x38]
00000000004d1c28	add	x0, sp, #0x30
00000000004d1c2c	bl	__ZNSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000004d1c30	ldp	x29, x30, [sp, #0x90]
00000000004d1c34	ldp	x20, x19, [sp, #0x80]
00000000004d1c38	ldp	x22, x21, [sp, #0x70]
00000000004d1c3c	ldp	x24, x23, [sp, #0x60]
00000000004d1c40	ldp	x26, x25, [sp, #0x50]
00000000004d1c44	add	sp, sp, #0xa0
00000000004d1c48	ret
00000000004d1c4c	b	0x4d1c50
00000000004d1c50	mov	x19, x0
00000000004d1c54	b	0x4d1c70
00000000004d1c58	b	0x4d1c5c
00000000004d1c5c	mov	x19, x0
00000000004d1c60	ldr	x0, [sp]
00000000004d1c64	cbz	x0, 0x4d1c70
00000000004d1c68	str	x0, [sp, #0x8]
00000000004d1c6c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004d1c70	ldr	x1, [sp, #0x20]
00000000004d1c74	add	x0, sp, #0x18
00000000004d1c78	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000004d1c7c	ldr	x1, [sp, #0x38]
00000000004d1c80	add	x0, sp, #0x30
00000000004d1c84	bl	__ZNSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000004d1c88	mov	x0, x19
00000000004d1c8c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `SequenceGraph::BuildBranchNodeBackboneNodeJunctionMap()`

- **符号原名**：`__ZN13SequenceGraph38BuildBranchNodeBackboneNodeJunctionMapEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：173 行

```asm
00000000004d2074	sub	sp, sp, #0xb0
00000000004d2078	stp	x28, x27, [sp, #0x50]
00000000004d207c	stp	x26, x25, [sp, #0x60]
00000000004d2080	stp	x24, x23, [sp, #0x70]
00000000004d2084	stp	x22, x21, [sp, #0x80]
00000000004d2088	stp	x20, x19, [sp, #0x90]
00000000004d208c	stp	x29, x30, [sp, #0xa0]
00000000004d2090	add	x29, sp, #0xa0
00000000004d2094	ldp	x24, x23, [x0]
00000000004d2098	cmp	x24, x23
00000000004d209c	b.eq	0x4d22d0
00000000004d20a0	mov	x19, x0
00000000004d20a4	add	x8, sp, #0x18
00000000004d20a8	add	x26, x8, #0x8
00000000004d20ac	add	x20, x0, #0x60
00000000004d20b0	mov	w27, #0x1
00000000004d20b4	mov	w25, #0x29a
00000000004d20b8	mov	w28, #0x565
00000000004d20bc	adrp	x21, 424 ; 0x67a000
00000000004d20c0	ldr	x21, [x21, #0x558] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000004d20c4	str	x23, [sp]
00000000004d20c8	ldp	x22, x8, [x24]
00000000004d20cc	stp	x22, x8, [sp, #0x30]
00000000004d20d0	cbz	x8, 0x4d20dc
00000000004d20d4	add	x8, x8, #0x8
00000000004d20d8	ldadd	x27, x8, [x8]
00000000004d20dc	ldr	w8, [x22]
00000000004d20e0	cmp	w8, #0x9
00000000004d20e4	lsl	w8, w27, w8
00000000004d20e8	and	w8, w8, w25
00000000004d20ec	ccmp	w8, #0x0, #0x4, ls
00000000004d20f0	b.eq	0x4d2294
00000000004d20f4	ldr	x0, [x22, #0x8]
00000000004d20f8	bl	__ZN14SequenceHelper25FindPrimaryAtomForMonomerER6CDAtom
00000000004d20fc	cbz	x0, 0x4d2294
00000000004d2100	ldr	x8, [x22, #0x8]
00000000004d2104	cmp	x0, x8
00000000004d2108	b.ne	0x4d2294
00000000004d210c	add	x8, sp, #0x18
00000000004d2110	mov	x0, x19
00000000004d2114	mov	x1, x22
00000000004d2118	bl	__ZNK13SequenceGraph16GetNeighborNodesERKNS_4NodeE
00000000004d211c	ldr	x25, [sp, #0x18]
00000000004d2120	cmp	x25, x26
00000000004d2124	b.eq	0x4d2280
00000000004d2128	ldr	x8, [x25, #0x20]
00000000004d212c	str	x8, [sp, #0x10]
00000000004d2130	ldr	w9, [x8]
00000000004d2134	cmp	w9, #0xa
00000000004d2138	lsl	w9, w27, w9
00000000004d213c	and	w9, w9, w28
00000000004d2140	ccmp	w9, #0x0, #0x4, ls
00000000004d2144	b.eq	0x4d2218
00000000004d2148	ldr	x0, [x8, #0x8]
00000000004d214c	bl	__ZN14SequenceHelper25FindPrimaryAtomForMonomerER6CDAtom
00000000004d2150	mov	x23, x0
00000000004d2154	cbz	x0, 0x4d21e4
00000000004d2158	ldp	x8, x9, [x19]
00000000004d215c	cmp	x8, x9
00000000004d2160	b.eq	0x4d2184
00000000004d2164	ldr	x10, [x8]
00000000004d2168	ldr	x10, [x10, #0x8]
00000000004d216c	cmp	x10, x23
00000000004d2170	b.eq	0x4d2184
00000000004d2174	add	x8, x8, #0x10
00000000004d2178	cmp	x8, x9
00000000004d217c	b.ne	0x4d2164
00000000004d2180	b	0x4d21e4
00000000004d2184	cmp	x8, x9
00000000004d2188	b.eq	0x4d21e4
00000000004d218c	ldr	x8, [x8]
00000000004d2190	cbz	x8, 0x4d21e4
00000000004d2194	str	x22, [sp, #0x8]
00000000004d2198	add	x8, sp, #0x8
00000000004d219c	str	x8, [sp, #0x48]
00000000004d21a0	add	x1, sp, #0x8
00000000004d21a4	add	x3, sp, #0x48
00000000004d21a8	add	x4, sp, #0x40
00000000004d21ac	mov	x0, x20
00000000004d21b0	mov	x2, x21
00000000004d21b4	bl	__ZNSt3__112__hash_tableINS_17__hash_value_typeIPKN13SequenceGraph4NodeENS_3setIS5_NS_4lessIS5_EENS_9allocatorIS5_EEEEEENS_22__unordered_map_hasherIS5_SC_NS_4hashIS5_EENS_8equal_toIS5_EELb1EEENS_21__unordered_map_equalIS5_SC_SH_SF_Lb1EEENS9_ISC_EEE25__emplace_unique_key_argsIS5_JRKNS_21piecewise_construct_tENS_5tupleIJOS5_EEENSR_IJEEEEEENS_4pairINS_15__hash_iteratorIPNS_11__hash_nodeISC_PvEEEEbEERKT_DpOT0_
00000000004d21b8	ldp	x8, x9, [x19]
00000000004d21bc	cmp	x8, x9
00000000004d21c0	b.eq	0x4d2254
00000000004d21c4	ldr	x10, [x8]
00000000004d21c8	ldr	x10, [x10, #0x8]
00000000004d21cc	cmp	x10, x23
00000000004d21d0	b.eq	0x4d2254
00000000004d21d4	add	x8, x8, #0x10
00000000004d21d8	cmp	x8, x9
00000000004d21dc	b.ne	0x4d21c4
00000000004d21e0	b	0x4d2264
00000000004d21e4	str	x22, [sp, #0x8]
00000000004d21e8	add	x8, sp, #0x8
00000000004d21ec	str	x8, [sp, #0x48]
00000000004d21f0	add	x1, sp, #0x8
00000000004d21f4	add	x3, sp, #0x48
00000000004d21f8	add	x4, sp, #0x40
00000000004d21fc	mov	x0, x20
00000000004d2200	mov	x2, x21
00000000004d2204	bl	__ZNSt3__112__hash_tableINS_17__hash_value_typeIPKN13SequenceGraph4NodeENS_3setIS5_NS_4lessIS5_EENS_9allocatorIS5_EEEEEENS_22__unordered_map_hasherIS5_SC_NS_4hashIS5_EENS_8equal_toIS5_EELb1EEENS_21__unordered_map_equalIS5_SC_SH_SF_Lb1EEENS9_ISC_EEE25__emplace_unique_key_argsIS5_JRKNS_21piecewise_construct_tENS_5tupleIJOS5_EEENSR_IJEEEEEENS_4pairINS_15__hash_iteratorIPNS_11__hash_nodeISC_PvEEEEbEERKT_DpOT0_
00000000004d2208	add	x0, x0, #0x18
00000000004d220c	add	x1, sp, #0x10
00000000004d2210	add	x2, sp, #0x10
00000000004d2214	bl	__ZNSt3__16__treeIPKN13SequenceGraph4NodeENS_4lessIS4_EENS_9allocatorIS4_EEE25__emplace_unique_key_argsIS4_JRKS4_EEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
00000000004d2218	ldr	x9, [x25, #0x8]
00000000004d221c	cbz	x9, 0x4d2230
00000000004d2220	mov	x8, x9
00000000004d2224	ldr	x9, [x9]
00000000004d2228	cbnz	x9, 0x4d2220
00000000004d222c	b	0x4d2244
00000000004d2230	ldr	x8, [x25, #0x10]
00000000004d2234	ldr	x9, [x8]
00000000004d2238	cmp	x9, x25
00000000004d223c	mov	x25, x8
00000000004d2240	b.ne	0x4d2230
00000000004d2244	mov	x25, x8
00000000004d2248	cmp	x8, x26
00000000004d224c	b.ne	0x4d2128
00000000004d2250	b	0x4d2280
00000000004d2254	cmp	x8, x9
00000000004d2258	b.eq	0x4d2264
00000000004d225c	ldr	x8, [x8]
00000000004d2260	b	0x4d2268
00000000004d2264	mov	x8, #0x0
00000000004d2268	add	x0, x0, #0x18
00000000004d226c	str	x8, [sp, #0x48]
00000000004d2270	add	x1, sp, #0x48
00000000004d2274	add	x2, sp, #0x48
00000000004d2278	bl	__ZNSt3__16__treeIPKN13SequenceGraph4NodeENS_4lessIS4_EENS_9allocatorIS4_EEE25__emplace_unique_key_argsIS4_JS4_EEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
00000000004d227c	b	0x4d2218
00000000004d2280	ldr	x1, [sp, #0x20]
00000000004d2284	add	x0, sp, #0x18
00000000004d2288	bl	__ZNSt3__16__treeIPKN13SequenceGraph4NodeENS_4lessIS4_EENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
00000000004d228c	ldr	x23, [sp]
00000000004d2290	mov	w25, #0x29a
00000000004d2294	ldr	x22, [sp, #0x38]
00000000004d2298	cbz	x22, 0x4d22c4
00000000004d229c	add	x8, x22, #0x8
00000000004d22a0	mov	x9, #-0x1
00000000004d22a4	ldaddal	x9, x8, [x8]
00000000004d22a8	cbnz	x8, 0x4d22c4
00000000004d22ac	ldr	x8, [x22]
00000000004d22b0	ldr	x8, [x8, #0x10]
00000000004d22b4	mov	x0, x22
00000000004d22b8	blr	x8
00000000004d22bc	mov	x0, x22
00000000004d22c0	bl	0x575794 ; symbol stub for: __ZNSt3__119__shared_weak_count14__release_weakEv
00000000004d22c4	add	x24, x24, #0x10
00000000004d22c8	cmp	x24, x23
00000000004d22cc	b.ne	0x4d20c8
00000000004d22d0	ldp	x29, x30, [sp, #0xa0]
00000000004d22d4	ldp	x20, x19, [sp, #0x90]
00000000004d22d8	ldp	x22, x21, [sp, #0x80]
00000000004d22dc	ldp	x24, x23, [sp, #0x70]
00000000004d22e0	ldp	x26, x25, [sp, #0x60]
00000000004d22e4	ldp	x28, x27, [sp, #0x50]
00000000004d22e8	add	sp, sp, #0xb0
00000000004d22ec	ret
00000000004d22f0	b	0x4d22fc
00000000004d22f4	b	0x4d2308
00000000004d22f8	b	0x4d2308
00000000004d22fc	mov	x19, x0
00000000004d2300	b	0x4d2318
00000000004d2304	b	0x4d2308
00000000004d2308	mov	x19, x0
00000000004d230c	ldr	x1, [sp, #0x20]
00000000004d2310	add	x0, sp, #0x18
00000000004d2314	bl	__ZNSt3__16__treeIPKN13SequenceGraph4NodeENS_4lessIS4_EENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
00000000004d2318	add	x0, sp, #0x30
00000000004d231c	bl	__ZNSt3__110shared_ptrIKN13SequenceGraph4NodeEED2B8ue170006Ev
00000000004d2320	mov	x0, x19
00000000004d2324	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `SequenceGraph::GetValidOrderedBases() const`

- **符号原名**：`__ZNK13SequenceGraph20GetValidOrderedBasesEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：158 行

```asm
00000000004d5554	sub	sp, sp, #0xc0
00000000004d5558	stp	x22, x21, [sp, #0x90]
00000000004d555c	stp	x20, x19, [sp, #0xa0]
00000000004d5560	stp	x29, x30, [sp, #0xb0]
00000000004d5564	add	x29, sp, #0xb0
00000000004d5568	mov	x19, x8
00000000004d556c	stp	xzr, xzr, [x29, #-0x38]
00000000004d5570	stur	xzr, [x29, #-0x28]
00000000004d5574	sub	x8, x29, #0x50
00000000004d5578	add	x8, x8, #0x8
00000000004d557c	stp	xzr, xzr, [x29, #-0x48]
00000000004d5580	stur	x8, [x29, #-0x50]
00000000004d5584	add	x8, sp, #0x48
00000000004d5588	add	x8, x8, #0x8
00000000004d558c	stp	xzr, xzr, [sp, #0x50]
00000000004d5590	stp	xzr, x8, [sp, #0x40]
00000000004d5594	add	x8, sp, #0x30
00000000004d5598	add	x8, x8, #0x8
00000000004d559c	stp	x8, xzr, [sp, #0x30]
00000000004d55a0	ldp	x21, x22, [x0, #0x30]
00000000004d55a4	cmp	x21, x22
00000000004d55a8	b.eq	0x4d568c
00000000004d55ac	mov	x20, x0
00000000004d55b0	add	x8, sp, #0x18
00000000004d55b4	mov	x0, x21
00000000004d55b8	bl	__ZN13SequenceGraph18GetTrimmedBackboneERKNSt3__16vectorIPKNS_4NodeENS0_9allocatorIS4_EEEE
00000000004d55bc	mov	x8, sp
00000000004d55c0	add	x1, sp, #0x18
00000000004d55c4	mov	x0, x20
00000000004d55c8	bl	__ZNK13SequenceGraph34GetOrderedBasesFromOrderedBackboneERKNSt3__16vectorIP6CDAtomNS0_9allocatorIS3_EEEE
00000000004d55cc	ldp	x0, x8, [sp]
00000000004d55d0	cmp	x0, x8
00000000004d55d4	b.eq	0x4d5624
00000000004d55d8	mov	x0, sp
00000000004d55dc	bl	__ZN12_GLOBAL__N_135HasInterFragmentHydrogenBondedBasesERKNSt3__16vectorIP6CDAtomNS0_9allocatorIS3_EEEE
00000000004d55e0	cbz	w0, 0x4d55f4
00000000004d55e4	sub	x0, x29, #0x50
00000000004d55e8	mov	x1, sp
00000000004d55ec	mov	x2, sp
00000000004d55f0	bl	__ZNSt3__16__treeINS_6vectorIP6CDAtomNS_9allocatorIS3_EEEENS_4lessIS6_EENS4_IS6_EEE25__emplace_unique_key_argsIS6_JRKS6_EEENS_4pairINS_15__tree_iteratorIS6_PNS_11__tree_nodeIS6_PvEElEEbEERKT_DpOT0_
00000000004d55f4	mov	x0, sp
00000000004d55f8	bl	__ZN12_GLOBAL__N_135HasIntraFragmentHydrogenBondedBasesERKNSt3__16vectorIP6CDAtomNS0_9allocatorIS3_EEEE
00000000004d55fc	cbz	w0, 0x4d5610
00000000004d5600	add	x0, sp, #0x48
00000000004d5604	mov	x1, sp
00000000004d5608	mov	x2, sp
00000000004d560c	bl	__ZNSt3__16__treeINS_6vectorIP6CDAtomNS_9allocatorIS3_EEEENS_4lessIS6_EENS4_IS6_EEE25__emplace_unique_key_argsIS6_JRKS6_EEENS_4pairINS_15__tree_iteratorIS6_PNS_11__tree_nodeIS6_PvEElEEbEERKT_DpOT0_
00000000004d5610	add	x0, sp, #0x30
00000000004d5614	mov	x1, sp
00000000004d5618	mov	x2, sp
00000000004d561c	bl	__ZNSt3__16__treeINS_6vectorIP6CDAtomNS_9allocatorIS3_EEEENS_4lessIS6_EENS4_IS6_EEE25__emplace_unique_key_argsIS6_JRKS6_EEENS_4pairINS_15__tree_iteratorIS6_PNS_11__tree_nodeIS6_PvEElEEbEERKT_DpOT0_
00000000004d5620	ldr	x0, [sp]
00000000004d5624	cbz	x0, 0x4d5630
00000000004d5628	str	x0, [sp, #0x8]
00000000004d562c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004d5630	ldr	x0, [sp, #0x18]
00000000004d5634	cbz	x0, 0x4d5640
00000000004d5638	str	x0, [sp, #0x20]
00000000004d563c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004d5640	add	x21, x21, #0x18
00000000004d5644	cmp	x21, x22
00000000004d5648	b.ne	0x4d55b0
00000000004d564c	ldr	x8, [sp, #0x40]
00000000004d5650	cmp	x8, #0x1
00000000004d5654	b.ne	0x4d568c
00000000004d5658	ldr	x8, [sp, #0x30]
00000000004d565c	add	x9, x8, #0x20
00000000004d5660	sub	x10, x29, #0x38
00000000004d5664	cmp	x10, x9
00000000004d5668	b.eq	0x4d56ec
00000000004d566c	ldp	x1, x2, [x8, #0x20]
00000000004d5670	sub	x8, x2, x1
00000000004d5674	asr	x3, x8, #3
00000000004d5678	sub	x0, x29, #0x38
00000000004d567c	bl	__ZNSt3__16vectorIP6CDAtomNS_9allocatorIS2_EEE18__assign_with_sizeB8ue170006IPS2_S7_EEvT_T0_l
00000000004d5680	ldp	x10, x9, [x29, #-0x38]
00000000004d5684	ldur	x8, [x29, #-0x28]
00000000004d5688	b	0x4d56f8
00000000004d568c	ldur	x8, [x29, #-0x40]
00000000004d5690	cmp	x8, #0x1
00000000004d5694	b.ne	0x4d56bc
00000000004d5698	ldur	x8, [x29, #-0x50]
00000000004d569c	stp	xzr, xzr, [x19, #0x8]
00000000004d56a0	str	xzr, [x19]
00000000004d56a4	ldp	x1, x2, [x8, #0x20]
00000000004d56a8	sub	x8, x2, x1
00000000004d56ac	asr	x3, x8, #3
00000000004d56b0	mov	x0, x19
00000000004d56b4	bl	__ZNSt3__16vectorIP6CDAtomNS_9allocatorIS2_EEE16__init_with_sizeB8ue170006IPS2_S7_EEvT_T0_m
00000000004d56b8	b	0x4d5708
00000000004d56bc	ldr	x8, [sp, #0x58]
00000000004d56c0	cmp	x8, #0x1
00000000004d56c4	b.ne	0x4d56ec
00000000004d56c8	ldr	x8, [sp, #0x48]
00000000004d56cc	stp	xzr, xzr, [x19, #0x8]
00000000004d56d0	str	xzr, [x19]
00000000004d56d4	ldp	x1, x2, [x8, #0x20]
00000000004d56d8	sub	x8, x2, x1
00000000004d56dc	asr	x3, x8, #3
00000000004d56e0	mov	x0, x19
00000000004d56e4	bl	__ZNSt3__16vectorIP6CDAtomNS_9allocatorIS2_EEE16__init_with_sizeB8ue170006IPS2_S7_EEvT_T0_m
00000000004d56e8	b	0x4d5708
00000000004d56ec	mov	x8, #0x0
00000000004d56f0	mov	x9, #0x0
00000000004d56f4	mov	x10, #0x0
00000000004d56f8	stp	x10, x9, [x19]
00000000004d56fc	str	x8, [x19, #0x10]
00000000004d5700	stp	xzr, xzr, [x29, #-0x30]
00000000004d5704	stur	xzr, [x29, #-0x38]
00000000004d5708	ldr	x1, [sp, #0x38]
00000000004d570c	add	x0, sp, #0x30
00000000004d5710	bl	__ZNSt3__16__treeINS_6vectorIP6CDAtomNS_9allocatorIS3_EEEENS_4lessIS6_EENS4_IS6_EEE7destroyEPNS_11__tree_nodeIS6_PvEE
00000000004d5714	ldr	x1, [sp, #0x50]
00000000004d5718	add	x0, sp, #0x48
00000000004d571c	bl	__ZNSt3__16__treeINS_6vectorIP6CDAtomNS_9allocatorIS3_EEEENS_4lessIS6_EENS4_IS6_EEE7destroyEPNS_11__tree_nodeIS6_PvEE
00000000004d5720	ldur	x1, [x29, #-0x48]
00000000004d5724	sub	x0, x29, #0x50
00000000004d5728	bl	__ZNSt3__16__treeINS_6vectorIP6CDAtomNS_9allocatorIS3_EEEENS_4lessIS6_EENS4_IS6_EEE7destroyEPNS_11__tree_nodeIS6_PvEE
00000000004d572c	ldur	x0, [x29, #-0x38]
00000000004d5730	cbz	x0, 0x4d573c
00000000004d5734	stur	x0, [x29, #-0x30]
00000000004d5738	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004d573c	ldp	x29, x30, [sp, #0xb0]
00000000004d5740	ldp	x20, x19, [sp, #0xa0]
00000000004d5744	ldp	x22, x21, [sp, #0x90]
00000000004d5748	add	sp, sp, #0xc0
00000000004d574c	ret
00000000004d5750	b	0x4d5764
00000000004d5754	b	0x4d5764
00000000004d5758	b	0x4d5764
00000000004d575c	mov	x19, x0
00000000004d5760	b	0x4d5780
00000000004d5764	mov	x19, x0
00000000004d5768	b	0x4d5790
00000000004d576c	mov	x19, x0
00000000004d5770	ldr	x0, [sp]
00000000004d5774	cbz	x0, 0x4d5780
00000000004d5778	str	x0, [sp, #0x8]
00000000004d577c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004d5780	ldr	x0, [sp, #0x18]
00000000004d5784	cbz	x0, 0x4d5790
00000000004d5788	str	x0, [sp, #0x20]
00000000004d578c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004d5790	ldr	x1, [sp, #0x38]
00000000004d5794	add	x0, sp, #0x30
00000000004d5798	bl	__ZNSt3__16__treeINS_6vectorIP6CDAtomNS_9allocatorIS3_EEEENS_4lessIS6_EENS4_IS6_EEE7destroyEPNS_11__tree_nodeIS6_PvEE
00000000004d579c	ldr	x1, [sp, #0x50]
00000000004d57a0	add	x0, sp, #0x48
00000000004d57a4	bl	__ZNSt3__16__treeINS_6vectorIP6CDAtomNS_9allocatorIS3_EEEENS_4lessIS6_EENS4_IS6_EEE7destroyEPNS_11__tree_nodeIS6_PvEE
00000000004d57a8	ldur	x1, [x29, #-0x48]
00000000004d57ac	sub	x0, x29, #0x50
00000000004d57b0	bl	__ZNSt3__16__treeINS_6vectorIP6CDAtomNS_9allocatorIS3_EEEENS_4lessIS6_EENS4_IS6_EEE7destroyEPNS_11__tree_nodeIS6_PvEE
00000000004d57b4	ldur	x0, [x29, #-0x38]
00000000004d57b8	cbz	x0, 0x4d57c4
00000000004d57bc	stur	x0, [x29, #-0x30]
00000000004d57c0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004d57c4	mov	x0, x19
00000000004d57c8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `SequenceGraph::GetValidOrderedBases(CDFragment const&) const`

- **符号原名**：`__ZNK13SequenceGraph20GetValidOrderedBasesERK10CDFragment`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：154 行

```asm
00000000004d5b94	sub	sp, sp, #0xb0
00000000004d5b98	stp	x28, x27, [sp, #0x50]
00000000004d5b9c	stp	x26, x25, [sp, #0x60]
00000000004d5ba0	stp	x24, x23, [sp, #0x70]
00000000004d5ba4	stp	x22, x21, [sp, #0x80]
00000000004d5ba8	stp	x20, x19, [sp, #0x90]
00000000004d5bac	stp	x29, x30, [sp, #0xa0]
00000000004d5bb0	add	x29, sp, #0xa0
00000000004d5bb4	mov	x25, x8
00000000004d5bb8	stp	xzr, xzr, [x8]
00000000004d5bbc	str	xzr, [x8, #0x10]
00000000004d5bc0	ldp	x22, x8, [x0, #0x30]
00000000004d5bc4	str	x8, [sp]
00000000004d5bc8	cmp	x22, x8
00000000004d5bcc	b.eq	0x4d5d74
00000000004d5bd0	mov	x20, x1
00000000004d5bd4	mov	x21, x0
00000000004d5bd8	add	x8, sp, #0x38
00000000004d5bdc	add	x26, x8, #0x8
00000000004d5be0	add	x8, sp, #0x20
00000000004d5be4	mov	x0, x22
00000000004d5be8	bl	__ZN13SequenceGraph18GetTrimmedBackboneERKNSt3__16vectorIPKNS_4NodeENS0_9allocatorIS4_EEEE
00000000004d5bec	add	x8, sp, #0x8
00000000004d5bf0	add	x1, sp, #0x20
00000000004d5bf4	mov	x0, x21
00000000004d5bf8	bl	__ZNK13SequenceGraph34GetOrderedBasesFromOrderedBackboneERKNSt3__16vectorIP6CDAtomNS0_9allocatorIS3_EEEE
00000000004d5bfc	ldp	x23, x27, [sp, #0x8]
00000000004d5c00	cmp	x23, x27
00000000004d5c04	b.eq	0x4d5d44
00000000004d5c08	ldr	x24, [x23]
00000000004d5c0c	mov	x0, x24
00000000004d5c10	bl	__ZNK6CDAtom9IsResidueEv
00000000004d5c14	cbz	w0, 0x4d5c70
00000000004d5c18	mov	x0, x24
00000000004d5c1c	bl	__ZNK6CDAtom16GetHydrogenBondsEv
00000000004d5c20	ldr	x28, [x0]
00000000004d5c24	mov	x0, x24
00000000004d5c28	bl	__ZNK6CDAtom16GetHydrogenBondsEv
00000000004d5c2c	ldr	x19, [x0, #0x8]
00000000004d5c30	cmp	x28, x19
00000000004d5c34	b.eq	0x4d5d0c
00000000004d5c38	ldr	x24, [x28]
00000000004d5c3c	mov	x0, x24
00000000004d5c40	bl	__ZN13SequenceGraph27IsInterFragmentHydrogenBondERK6CDBond
00000000004d5c44	cbz	w0, 0x4d5c68
00000000004d5c48	ldr	x0, [x24, #0xf0]
00000000004d5c4c	bl	__ZNK8CDObject11GetFragmentEv
00000000004d5c50	cmp	x0, x20
00000000004d5c54	b.eq	0x4d5d28
00000000004d5c58	ldr	x0, [x24, #0xf8]
00000000004d5c5c	bl	__ZNK8CDObject11GetFragmentEv
00000000004d5c60	cmp	x0, x20
00000000004d5c64	b.eq	0x4d5d28
00000000004d5c68	add	x28, x28, #0x8
00000000004d5c6c	b	0x4d5c30
00000000004d5c70	mov	x0, x24
00000000004d5c74	bl	__ZNK6CDAtom18GetExpandedResidueEv
00000000004d5c78	cbz	x0, 0x4d5d0c
00000000004d5c7c	mov	x0, x24
00000000004d5c80	bl	__ZNK6CDAtom18GetExpandedResidueEv
00000000004d5c84	add	x8, sp, #0x38
00000000004d5c88	bl	__ZN12_GLOBAL__N_146CollectHydrogenBondsConnectedToExpandedResidueERK18CDChemicalProperty
00000000004d5c8c	ldr	x28, [sp, #0x38]
00000000004d5c90	cmp	x28, x26
00000000004d5c94	b.eq	0x4d5d00
00000000004d5c98	ldr	x24, [x28, #0x20]
00000000004d5c9c	mov	x0, x24
00000000004d5ca0	bl	__ZN13SequenceGraph27IsInterFragmentHydrogenBondERK6CDBond
00000000004d5ca4	cbz	w0, 0x4d5cc8
00000000004d5ca8	ldr	x0, [x24, #0xf0]
00000000004d5cac	bl	__ZNK8CDObject11GetFragmentEv
00000000004d5cb0	cmp	x0, x20
00000000004d5cb4	b.eq	0x4d5d1c
00000000004d5cb8	ldr	x0, [x24, #0xf8]
00000000004d5cbc	bl	__ZNK8CDObject11GetFragmentEv
00000000004d5cc0	cmp	x0, x20
00000000004d5cc4	b.eq	0x4d5d1c
00000000004d5cc8	ldr	x9, [x28, #0x8]
00000000004d5ccc	cbz	x9, 0x4d5ce0
00000000004d5cd0	mov	x8, x9
00000000004d5cd4	ldr	x9, [x9]
00000000004d5cd8	cbnz	x9, 0x4d5cd0
00000000004d5cdc	b	0x4d5cf4
00000000004d5ce0	ldr	x8, [x28, #0x10]
00000000004d5ce4	ldr	x9, [x8]
00000000004d5ce8	cmp	x9, x28
00000000004d5cec	mov	x28, x8
00000000004d5cf0	b.ne	0x4d5ce0
00000000004d5cf4	mov	x28, x8
00000000004d5cf8	cmp	x8, x26
00000000004d5cfc	b.ne	0x4d5c98
00000000004d5d00	ldr	x1, [sp, #0x40]
00000000004d5d04	add	x0, sp, #0x38
00000000004d5d08	bl	__ZNSt3__16__treeIP6CDBondNS_4lessIS2_EENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000004d5d0c	add	x23, x23, #0x8
00000000004d5d10	cmp	x23, x27
00000000004d5d14	b.ne	0x4d5c08
00000000004d5d18	b	0x4d5d40
00000000004d5d1c	ldr	x1, [sp, #0x40]
00000000004d5d20	add	x0, sp, #0x38
00000000004d5d24	bl	__ZNSt3__16__treeIP6CDBondNS_4lessIS2_EENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000004d5d28	mov	x0, x25
00000000004d5d2c	ldr	x1, [x25, #0x8]
00000000004d5d30	ldp	x2, x3, [sp, #0x8]
00000000004d5d34	sub	x8, x3, x2
00000000004d5d38	asr	x4, x8, #3
00000000004d5d3c	bl	__ZNSt3__16vectorIP6CDAtomNS_9allocatorIS2_EEE18__insert_with_sizeB8ue170006INS_11__wrap_iterIPKS2_EESA_EENS7_IPS2_EESA_T_T0_l
00000000004d5d40	ldr	x23, [sp, #0x8]
00000000004d5d44	cbz	x23, 0x4d5d54
00000000004d5d48	str	x23, [sp, #0x10]
00000000004d5d4c	mov	x0, x23
00000000004d5d50	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004d5d54	ldr	x0, [sp, #0x20]
00000000004d5d58	cbz	x0, 0x4d5d64
00000000004d5d5c	str	x0, [sp, #0x28]
00000000004d5d60	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004d5d64	add	x22, x22, #0x18
00000000004d5d68	ldr	x8, [sp]
00000000004d5d6c	cmp	x22, x8
00000000004d5d70	b.ne	0x4d5be0
00000000004d5d74	ldp	x29, x30, [sp, #0xa0]
00000000004d5d78	ldp	x20, x19, [sp, #0x90]
00000000004d5d7c	ldp	x22, x21, [sp, #0x80]
00000000004d5d80	ldp	x24, x23, [sp, #0x70]
00000000004d5d84	ldp	x26, x25, [sp, #0x60]
00000000004d5d88	ldp	x28, x27, [sp, #0x50]
00000000004d5d8c	add	sp, sp, #0xb0
00000000004d5d90	ret
00000000004d5d94	b	0x4d5dc0
00000000004d5d98	mov	x20, x0
00000000004d5d9c	b	0x4d5dd4
00000000004d5da0	mov	x20, x0
00000000004d5da4	b	0x4d5de4
00000000004d5da8	b	0x4d5dc0
00000000004d5dac	mov	x20, x0
00000000004d5db0	ldr	x1, [sp, #0x40]
00000000004d5db4	add	x0, sp, #0x38
00000000004d5db8	bl	__ZNSt3__16__treeIP6CDBondNS_4lessIS2_EENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000004d5dbc	b	0x4d5dc4
00000000004d5dc0	mov	x20, x0
00000000004d5dc4	ldr	x0, [sp, #0x8]
00000000004d5dc8	cbz	x0, 0x4d5dd4
00000000004d5dcc	str	x0, [sp, #0x10]
00000000004d5dd0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004d5dd4	ldr	x0, [sp, #0x20]
00000000004d5dd8	cbz	x0, 0x4d5de4
00000000004d5ddc	str	x0, [sp, #0x28]
00000000004d5de0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004d5de4	ldr	x0, [x25]
00000000004d5de8	cbz	x0, 0x4d5df4
00000000004d5dec	str	x0, [x25, #0x8]
00000000004d5df0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004d5df4	mov	x0, x20
00000000004d5df8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `SequenceGraph::BuildOrderedBackbones()`

- **符号原名**：`__ZN13SequenceGraph21BuildOrderedBackbonesEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：151 行

```asm
00000000004d1c90	sub	sp, sp, #0xa0
00000000004d1c94	stp	x28, x27, [sp, #0x40]
00000000004d1c98	stp	x26, x25, [sp, #0x50]
00000000004d1c9c	stp	x24, x23, [sp, #0x60]
00000000004d1ca0	stp	x22, x21, [sp, #0x70]
00000000004d1ca4	stp	x20, x19, [sp, #0x80]
00000000004d1ca8	stp	x29, x30, [sp, #0x90]
00000000004d1cac	add	x29, sp, #0x90
00000000004d1cb0	add	x8, sp, #0x28
00000000004d1cb4	add	x8, x8, #0x8
00000000004d1cb8	stp	xzr, xzr, [sp, #0x30]
00000000004d1cbc	str	x8, [sp, #0x28]
00000000004d1cc0	ldp	x24, x25, [x0]
00000000004d1cc4	cmp	x24, x25
00000000004d1cc8	b.eq	0x4d1e7c
00000000004d1ccc	mov	x19, x0
00000000004d1cd0	add	x20, x0, #0x30
00000000004d1cd4	mov	w26, #0x1
00000000004d1cd8	mov	w27, #0x565
00000000004d1cdc	mov	x28, #-0x1
00000000004d1ce0	ldp	x21, x8, [x24]
00000000004d1ce4	stp	x21, x8, [sp, #0x18]
00000000004d1ce8	cbz	x8, 0x4d1cf4
00000000004d1cec	add	x8, x8, #0x8
00000000004d1cf0	ldadd	x26, x8, [x8]
00000000004d1cf4	mov	x8, sp
00000000004d1cf8	mov	x0, x19
00000000004d1cfc	mov	x1, x21
00000000004d1d00	bl	__ZNK13SequenceGraph15GetEdgesForNodeERKNS_4NodeE
00000000004d1d04	mov	x0, sp
00000000004d1d08	mov	w1, #0x0
00000000004d1d0c	bl	__ZN13SequenceGraph17GetNumEdgesOfTypeERKNSt3__16vectorIPKNS_4EdgeENS0_9allocatorIS4_EEEENS_8EdgeTypeE
00000000004d1d10	mov	x22, x0
00000000004d1d14	ldr	x0, [sp]
00000000004d1d18	cbz	x0, 0x4d1d24
00000000004d1d1c	str	x0, [sp, #0x8]
00000000004d1d20	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004d1d24	mov	x8, sp
00000000004d1d28	mov	x0, x19
00000000004d1d2c	mov	x1, x21
00000000004d1d30	bl	__ZNK13SequenceGraph15GetEdgesForNodeERKNS_4NodeE
00000000004d1d34	mov	x0, sp
00000000004d1d38	mov	w1, #0x5
00000000004d1d3c	bl	__ZN13SequenceGraph17GetNumEdgesOfTypeERKNSt3__16vectorIPKNS_4EdgeENS0_9allocatorIS4_EEEENS_8EdgeTypeE
00000000004d1d40	mov	x23, x0
00000000004d1d44	ldr	x0, [sp]
00000000004d1d48	cbz	x0, 0x4d1d54
00000000004d1d4c	str	x0, [sp, #0x8]
00000000004d1d50	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004d1d54	ldr	w8, [x21]
00000000004d1d58	cmp	w8, #0xa
00000000004d1d5c	lsl	w8, w26, w8
00000000004d1d60	and	w8, w8, w27
00000000004d1d64	ccmp	w8, #0x0, #0x4, ls
00000000004d1d68	add	w8, w23, w22
00000000004d1d6c	ccmp	w8, #0x1, #0x0, ne
00000000004d1d70	b.gt	0x4d1e3c
00000000004d1d74	ldr	x8, [sp, #0x30]
00000000004d1d78	cbz	x8, 0x4d1d9c
00000000004d1d7c	ldr	x9, [x8, #0x20]
00000000004d1d80	cmp	x21, x9
00000000004d1d84	b.lo	0x4d1d94
00000000004d1d88	cmp	x9, x21
00000000004d1d8c	b.hs	0x4d1e3c
00000000004d1d90	add	x8, x8, #0x8
00000000004d1d94	ldr	x8, [x8]
00000000004d1d98	cbnz	x8, 0x4d1d7c
00000000004d1d9c	stp	xzr, xzr, [sp]
00000000004d1da0	str	xzr, [sp, #0x10]
00000000004d1da4	add	x2, sp, #0x28
00000000004d1da8	mov	x3, sp
00000000004d1dac	mov	x0, x19
00000000004d1db0	mov	x1, x21
00000000004d1db4	bl	__ZNK13SequenceGraph11DFSBackboneERKNS_4NodeERNSt3__13setIPS1_NS3_4lessIS5_EENS3_9allocatorIS5_EEEERNS3_6vectorIS5_S9_EE
00000000004d1db8	mov	x1, sp
00000000004d1dbc	mov	x0, x19
00000000004d1dc0	bl	__ZNK13SequenceGraph28BackboneIsIncorrectlyOrderedERKNSt3__16vectorIPKNS_4NodeENS0_9allocatorIS4_EEEE
00000000004d1dc4	cbz	w0, 0x4d1e04
00000000004d1dc8	ldp	x9, x8, [sp]
00000000004d1dcc	cmp	x9, x8
00000000004d1dd0	b.eq	0x4d1e04
00000000004d1dd4	sub	x8, x8, #0x8
00000000004d1dd8	cmp	x8, x9
00000000004d1ddc	b.ls	0x4d1e04
00000000004d1de0	add	x9, x9, #0x8
00000000004d1de4	ldur	x10, [x9, #-0x8]
00000000004d1de8	ldr	x11, [x8]
00000000004d1dec	stur	x11, [x9, #-0x8]
00000000004d1df0	str	x10, [x8], #-0x8
00000000004d1df4	add	x10, x9, #0x8
00000000004d1df8	cmp	x9, x8
00000000004d1dfc	mov	x9, x10
00000000004d1e00	b.lo	0x4d1de4
00000000004d1e04	ldp	x8, x9, [x19, #0x38]
00000000004d1e08	cmp	x8, x9
00000000004d1e0c	b.eq	0x4d1e20
00000000004d1e10	mov	x1, sp
00000000004d1e14	mov	x0, x20
00000000004d1e18	bl	__ZNSt3__16vectorINS0_IPKN13SequenceGraph4NodeENS_9allocatorIS4_EEEENS5_IS7_EEE22__construct_one_at_endB8ue170006IJRKS7_EEEvDpOT_
00000000004d1e1c	b	0x4d1e2c
00000000004d1e20	mov	x1, sp
00000000004d1e24	mov	x0, x20
00000000004d1e28	bl	__ZNSt3__16vectorINS0_IPKN13SequenceGraph4NodeENS_9allocatorIS4_EEEENS5_IS7_EEE21__push_back_slow_pathIRKS7_EEvOT_
00000000004d1e2c	ldr	x0, [sp]
00000000004d1e30	cbz	x0, 0x4d1e3c
00000000004d1e34	str	x0, [sp, #0x8]
00000000004d1e38	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004d1e3c	ldr	x21, [sp, #0x20]
00000000004d1e40	cbz	x21, 0x4d1e68
00000000004d1e44	add	x8, x21, #0x8
00000000004d1e48	ldaddal	x28, x8, [x8]
00000000004d1e4c	cbnz	x8, 0x4d1e68
00000000004d1e50	ldr	x8, [x21]
00000000004d1e54	ldr	x8, [x8, #0x10]
00000000004d1e58	mov	x0, x21
00000000004d1e5c	blr	x8
00000000004d1e60	mov	x0, x21
00000000004d1e64	bl	0x575794 ; symbol stub for: __ZNSt3__119__shared_weak_count14__release_weakEv
00000000004d1e68	add	x24, x24, #0x10
00000000004d1e6c	cmp	x24, x25
00000000004d1e70	b.ne	0x4d1ce0
00000000004d1e74	ldr	x1, [sp, #0x30]
00000000004d1e78	b	0x4d1e80
00000000004d1e7c	mov	x1, #0x0
00000000004d1e80	add	x0, sp, #0x28
00000000004d1e84	bl	__ZNSt3__16__treeIPKN13SequenceGraph4NodeENS_4lessIS4_EENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
00000000004d1e88	ldp	x29, x30, [sp, #0x90]
00000000004d1e8c	ldp	x20, x19, [sp, #0x80]
00000000004d1e90	ldp	x22, x21, [sp, #0x70]
00000000004d1e94	ldp	x24, x23, [sp, #0x60]
00000000004d1e98	ldp	x26, x25, [sp, #0x50]
00000000004d1e9c	ldp	x28, x27, [sp, #0x40]
00000000004d1ea0	add	sp, sp, #0xa0
00000000004d1ea4	ret
00000000004d1ea8	b	0x4d1eb4
00000000004d1eac	b	0x4d1eb4
00000000004d1eb0	b	0x4d1ecc
00000000004d1eb4	mov	x19, x0
00000000004d1eb8	ldr	x0, [sp]
00000000004d1ebc	cbz	x0, 0x4d1ed0
00000000004d1ec0	str	x0, [sp, #0x8]
00000000004d1ec4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004d1ec8	b	0x4d1ed0
00000000004d1ecc	mov	x19, x0
00000000004d1ed0	add	x0, sp, #0x18
00000000004d1ed4	bl	__ZNSt3__110shared_ptrIKN13SequenceGraph4NodeEED2B8ue170006Ev
00000000004d1ed8	ldr	x1, [sp, #0x30]
00000000004d1edc	add	x0, sp, #0x28
00000000004d1ee0	bl	__ZNSt3__16__treeIPKN13SequenceGraph4NodeENS_4lessIS4_EENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
00000000004d1ee4	mov	x0, x19
00000000004d1ee8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `SequenceGraph::GetNodeTypeForAtom(CDAtom const&)`

- **符号原名**：`__ZN13SequenceGraph18GetNodeTypeForAtomERK6CDAtom`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：145 行

```asm
00000000004d236c	sub	sp, sp, #0x40
00000000004d2370	stp	x20, x19, [sp, #0x20]
00000000004d2374	stp	x29, x30, [sp, #0x30]
00000000004d2378	add	x29, sp, #0x30
00000000004d237c	mov	x19, x0
00000000004d2380	bl	__ZNK6CDAtom18GetExpandedResidueEv
00000000004d2384	cbz	x0, 0x4d23b0
00000000004d2388	ldr	w8, [x19, #0x138]
00000000004d238c	cmp	w8, #0x9
00000000004d2390	b.eq	0x4d23a8
00000000004d2394	mov	x0, x19
00000000004d2398	bl	__ZNK6CDAtom18GetExpandedResidueEv
00000000004d239c	bl	__ZNK18CDChemicalProperty17GetConnectionTypeEv
00000000004d23a0	cmp	w0, #0x9
00000000004d23a4	b.ne	0x4d23d8
00000000004d23a8	mov	w20, #0xa
00000000004d23ac	b	0x4d2580
00000000004d23b0	mov	x0, x19
00000000004d23b4	bl	__ZNK6CDAtom9IsPeptideEv
00000000004d23b8	tbz	w0, #0x0, 0x4d23c4
00000000004d23bc	mov	w20, #0x0
00000000004d23c0	b	0x4d2580
00000000004d23c4	mov	x0, x19
00000000004d23c8	bl	__ZNK6CDAtom13IsBlobMonomerEv
00000000004d23cc	tbz	w0, #0x0, 0x4d2428
00000000004d23d0	mov	w20, #0x4
00000000004d23d4	b	0x4d2580
00000000004d23d8	ldr	w8, [x19, #0x138]
00000000004d23dc	cmp	w8, #0xc
00000000004d23e0	b.eq	0x4d23f8
00000000004d23e4	mov	x0, x19
00000000004d23e8	bl	__ZNK6CDAtom18GetExpandedResidueEv
00000000004d23ec	bl	__ZNK18CDChemicalProperty17GetConnectionTypeEv
00000000004d23f0	cmp	w0, #0xc
00000000004d23f4	b.ne	0x4d2468
00000000004d23f8	mov	x0, x19
00000000004d23fc	bl	__ZNK6CDAtom18GetExpandedResidueEv
00000000004d2400	add	x8, sp, #0x8
00000000004d2404	bl	__ZNK18CDChemicalProperty16GetExternalBondsEv
00000000004d2408	ldp	x1, x19, [sp, #0x10]
00000000004d240c	add	x0, sp, #0x8
00000000004d2410	bl	__ZNSt3__16__treeINS_12__value_typeIjP6CDBondEENS_19__map_value_compareIjS4_NS_4lessIjEELb1EEENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
00000000004d2414	cmp	x19, #0x1
00000000004d2418	mov	w8, #0x9
00000000004d241c	mov	w9, #0xb
00000000004d2420	csel	w20, w9, w8, eq
00000000004d2424	b	0x4d2580
00000000004d2428	mov	x0, x19
00000000004d242c	bl	__ZNK6CDAtom13IsChemMonomerEv
00000000004d2430	tbz	w0, #0x0, 0x4d243c
00000000004d2434	mov	w20, #0x3
00000000004d2438	b	0x4d2580
00000000004d243c	mov	x0, x19
00000000004d2440	bl	__ZNK6CDAtom12IsRNAMonomerEv
00000000004d2444	cbz	w0, 0x4d24c0
00000000004d2448	mov	x0, x19
00000000004d244c	bl	__ZNK6CDAtom21IsRNAPhosphateMonomerEv
00000000004d2450	tbnz	w0, #0x0, 0x4d2460
00000000004d2454	mov	x0, x19
00000000004d2458	bl	__ZNK6CDAtom18IsRNARiboseMonomerEv
00000000004d245c	cbz	w0, 0x4d2548
00000000004d2460	mov	w20, #0x2
00000000004d2464	b	0x4d2580
00000000004d2468	mov	x0, x19
00000000004d246c	bl	__ZNK6CDAtom18GetExpandedResidueEv
00000000004d2470	bl	__ZNK18CDChemicalProperty17GetConnectionTypeEv
00000000004d2474	mov	w20, #0x9
00000000004d2478	cmp	w0, #0xd
00000000004d247c	b.eq	0x4d2580
00000000004d2480	ldr	w8, [x19, #0x138]
00000000004d2484	cmp	w8, #0xd
00000000004d2488	b.eq	0x4d2580
00000000004d248c	mov	x0, x19
00000000004d2490	bl	__ZNK6CDAtom18GetExpandedResidueEv
00000000004d2494	bl	__ZNK18CDChemicalProperty17GetConnectionTypeEv
00000000004d2498	cbnz	w0, 0x4d24e0
00000000004d249c	mov	x0, x19
00000000004d24a0	bl	__ZNK6CDAtom18GetExpandedResidueEv
00000000004d24a4	add	x0, x0, #0xe8
00000000004d24a8	adrp	x1, 325 ; 0x617000
00000000004d24ac	add	x1, x1, #0x557 ; literal pool for: "Residue"
00000000004d24b0	bl	__ZNSt3__1eqB8ue170006IcNS_11char_traitsIcEENS_9allocatorIcEEEEbRKNS_12basic_stringIT_T0_T1_EEPKS6_
00000000004d24b4	tbz	w0, #0x0, 0x4d24e0
00000000004d24b8	mov	w20, #0x9
00000000004d24bc	b	0x4d2580
00000000004d24c0	ldr	w8, [x19, #0x138]
00000000004d24c4	mov	w9, #0xa
00000000004d24c8	cmp	w8, #0xc
00000000004d24cc	mov	w10, #0xb
00000000004d24d0	cinc	w10, w10, ne
00000000004d24d4	cmp	w8, #0x9
00000000004d24d8	csel	w20, w9, w10, eq
00000000004d24dc	b	0x4d2580
00000000004d24e0	mov	x0, x19
00000000004d24e4	bl	__ZNK6CDAtom18GetExpandedResidueEv
00000000004d24e8	bl	__ZNK18CDChemicalProperty17GetConnectionTypeEv
00000000004d24ec	cmp	w0, #0x6
00000000004d24f0	b.ne	0x4d24fc
00000000004d24f4	mov	w20, #0x5
00000000004d24f8	b	0x4d2580
00000000004d24fc	mov	x0, x19
00000000004d2500	bl	__ZN12_GLOBAL__N_120IsInExpandedRNAOrDNAERK6CDAtom
00000000004d2504	cbz	w0, 0x4d2550
00000000004d2508	add	x8, sp, #0x8
00000000004d250c	mov	x0, x19
00000000004d2510	bl	__ZNK6CDAtom20GetHELMNaturalAnalogEv
00000000004d2514	mov	x0, x19
00000000004d2518	bl	__ZNK6CDAtom18GetHELMMonomerTypeEv
00000000004d251c	cmp	w0, #0x2
00000000004d2520	b.ne	0x4d2558
00000000004d2524	adrp	x1, 324 ; 0x616000
00000000004d2528	add	x1, x1, #0xd82 ; literal pool for: "P"
00000000004d252c	add	x0, sp, #0x8
00000000004d2530	bl	__ZNSt3__1eqB8ue170006IcNS_11char_traitsIcEENS_9allocatorIcEEEEbRKNS_12basic_stringIT_T0_T1_EEPKS6_
00000000004d2534	mov	w8, #0x6
00000000004d2538	mov	w9, #0x8
00000000004d253c	cmp	w0, #0x0
00000000004d2540	csel	w20, w9, w8, ne
00000000004d2544	b	0x4d2570
00000000004d2548	mov	w20, #0x1
00000000004d254c	b	0x4d2580
00000000004d2550	mov	w20, #0xc
00000000004d2554	b	0x4d2580
00000000004d2558	mov	x0, x19
00000000004d255c	bl	__ZNK6CDAtom18GetHELMMonomerTypeEv
00000000004d2560	mov	w8, #0xc
00000000004d2564	mov	w9, #0x7
00000000004d2568	cmp	w0, #0x4
00000000004d256c	csel	w20, w9, w8, eq
00000000004d2570	ldrsb	w8, [sp, #0x1f]
00000000004d2574	tbz	w8, #0x1f, 0x4d2580
00000000004d2578	ldr	x0, [sp, #0x8]
00000000004d257c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004d2580	mov	x0, x20
00000000004d2584	ldp	x29, x30, [sp, #0x30]
00000000004d2588	ldp	x20, x19, [sp, #0x20]
00000000004d258c	add	sp, sp, #0x40
00000000004d2590	ret
00000000004d2594	mov	x19, x0
00000000004d2598	ldrsb	w8, [sp, #0x1f]
00000000004d259c	tbz	w8, #0x1f, 0x4d25a8
00000000004d25a0	ldr	x0, [sp, #0x8]
00000000004d25a4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004d25a8	mov	x0, x19
00000000004d25ac	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `SequenceGraph::GetNodesForEdge(SequenceGraph::Edge const&) const`

- **符号原名**：`__ZNK13SequenceGraph15GetNodesForEdgeERKNS_4EdgeE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：122 行

```asm
00000000004d4768	stp	x22, x21, [sp, #-0x30]!
00000000004d476c	stp	x20, x19, [sp, #0x10]
00000000004d4770	stp	x29, x30, [sp, #0x20]
00000000004d4774	add	x29, sp, #0x20
00000000004d4778	mov	x19, x8
00000000004d477c	stp	xzr, xzr, [x8, #0x8]
00000000004d4780	str	xzr, [x8]
00000000004d4784	ldr	x10, [x1, #0x8]
00000000004d4788	ldp	x8, x9, [x0]
00000000004d478c	mov	x11, x8
00000000004d4790	cmp	x8, x9
00000000004d4794	b.eq	0x4d47c0
00000000004d4798	ldr	x12, [x10, #0xf0]
00000000004d479c	mov	x11, x8
00000000004d47a0	ldr	x13, [x11]
00000000004d47a4	ldr	x13, [x13, #0x8]
00000000004d47a8	cmp	x13, x12
00000000004d47ac	b.eq	0x4d47c0
00000000004d47b0	add	x11, x11, #0x10
00000000004d47b4	cmp	x11, x9
00000000004d47b8	b.ne	0x4d47a0
00000000004d47bc	b	0x4d47d0
00000000004d47c0	cmp	x11, x9
00000000004d47c4	b.eq	0x4d47d0
00000000004d47c8	ldr	x21, [x11]
00000000004d47cc	b	0x4d47d4
00000000004d47d0	mov	x21, #0x0
00000000004d47d4	cmp	x8, x9
00000000004d47d8	b.eq	0x4d4800
00000000004d47dc	ldr	x10, [x10, #0xf8]
00000000004d47e0	ldr	x11, [x8]
00000000004d47e4	ldr	x11, [x11, #0x8]
00000000004d47e8	cmp	x11, x10
00000000004d47ec	b.eq	0x4d4800
00000000004d47f0	add	x8, x8, #0x10
00000000004d47f4	cmp	x8, x9
00000000004d47f8	b.ne	0x4d47e0
00000000004d47fc	b	0x4d4814
00000000004d4800	cmp	x8, x9
00000000004d4804	b.eq	0x4d4814
00000000004d4808	ldr	x20, [x8]
00000000004d480c	cbnz	x21, 0x4d481c
00000000004d4810	b	0x4d4868
00000000004d4814	mov	x20, #0x0
00000000004d4818	cbz	x21, 0x4d4868
00000000004d481c	add	x0, x19, #0x10
00000000004d4820	mov	w1, #0x1
00000000004d4824	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIPKN13SequenceGraph4NodeEEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS9_m
00000000004d4828	add	x9, x0, x1, lsl #3
00000000004d482c	mov	x10, x0
00000000004d4830	str	x21, [x10], #0x8
00000000004d4834	ldp	x11, x8, [x19]
00000000004d4838	cmp	x8, x11
00000000004d483c	b.eq	0x4d4854
00000000004d4840	ldr	x12, [x8, #-0x8]!
00000000004d4844	str	x12, [x0, #-0x8]!
00000000004d4848	cmp	x8, x11
00000000004d484c	b.ne	0x4d4840
00000000004d4850	ldr	x8, [x19]
00000000004d4854	stp	x0, x10, [x19]
00000000004d4858	str	x9, [x19, #0x10]
00000000004d485c	cbz	x8, 0x4d4868
00000000004d4860	mov	x0, x8
00000000004d4864	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004d4868	cbz	x20, 0x4d4888
00000000004d486c	mov	x0, x19
00000000004d4870	ldr	x9, [x0, #0x10]!
00000000004d4874	ldur	x8, [x0, #-0x8]
00000000004d4878	cmp	x8, x9
00000000004d487c	b.eq	0x4d4898
00000000004d4880	str	x20, [x8], #0x8
00000000004d4884	str	x8, [x19, #0x8]
00000000004d4888	ldp	x29, x30, [sp, #0x20]
00000000004d488c	ldp	x20, x19, [sp, #0x10]
00000000004d4890	ldp	x22, x21, [sp], #0x30
00000000004d4894	ret
00000000004d4898	ldr	x9, [x19]
00000000004d489c	sub	x8, x8, x9
00000000004d48a0	asr	x21, x8, #3
00000000004d48a4	add	x9, x21, #0x1
00000000004d48a8	lsr	x10, x9, #61
00000000004d48ac	cbnz	x10, 0x4d4928
00000000004d48b0	asr	x10, x8, #2
00000000004d48b4	cmp	x10, x9
00000000004d48b8	csel	x9, x10, x9, hi
00000000004d48bc	mov	x10, #0x7ffffffffffffff8
00000000004d48c0	mov	x11, #0x1fffffffffffffff
00000000004d48c4	cmp	x8, x10
00000000004d48c8	csel	x1, x9, x11, lo
00000000004d48cc	cbz	x1, 0x4d48d8
00000000004d48d0	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIPKN13SequenceGraph4NodeEEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS9_m
00000000004d48d4	b	0x4d48dc
00000000004d48d8	mov	x0, #0x0
00000000004d48dc	add	x9, x0, x21, lsl #3
00000000004d48e0	add	x8, x0, x1, lsl #3
00000000004d48e4	mov	x10, x9
00000000004d48e8	str	x20, [x10], #0x8
00000000004d48ec	ldp	x11, x0, [x19]
00000000004d48f0	cmp	x0, x11
00000000004d48f4	b.eq	0x4d490c
00000000004d48f8	ldr	x12, [x0, #-0x8]!
00000000004d48fc	str	x12, [x9, #-0x8]!
00000000004d4900	cmp	x0, x11
00000000004d4904	b.ne	0x4d48f8
00000000004d4908	ldr	x0, [x19]
00000000004d490c	stp	x9, x10, [x19]
00000000004d4910	str	x8, [x19, #0x10]
00000000004d4914	cbz	x0, 0x4d4888
00000000004d4918	ldp	x29, x30, [sp, #0x20]
00000000004d491c	ldp	x20, x19, [sp, #0x10]
00000000004d4920	ldp	x22, x21, [sp], #0x30
00000000004d4924	b	0x5759a4 ; symbol stub for: __ZdlPv
00000000004d4928	mov	x0, x19
00000000004d492c	bl	__ZNKSt3__16vectorIPKN13SequenceGraph4NodeENS_9allocatorIS4_EEE20__throw_length_errorB8ue170006Ev
00000000004d4930	brk	#0x1
00000000004d4934	mov	x20, x0
00000000004d4938	ldr	x0, [x19]
00000000004d493c	cbz	x0, 0x4d4948
00000000004d4940	str	x0, [x19, #0x8]
00000000004d4944	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004d4948	mov	x0, x20
00000000004d494c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `SequenceGraph::GetBackboneMonomerAttachedToBase(CDAtom const&) const`

- **符号原名**：`__ZNK13SequenceGraph32GetBackboneMonomerAttachedToBaseERK6CDAtom`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：115 行

```asm
00000000004d5240	sub	sp, sp, #0x60
00000000004d5244	stp	x22, x21, [sp, #0x30]
00000000004d5248	stp	x20, x19, [sp, #0x40]
00000000004d524c	stp	x29, x30, [sp, #0x50]
00000000004d5250	add	x29, sp, #0x50
00000000004d5254	ldp	x8, x9, [x0]
00000000004d5258	cmp	x8, x9
00000000004d525c	b.eq	0x4d52e0
00000000004d5260	ldr	x10, [x8]
00000000004d5264	ldr	x10, [x10, #0x8]
00000000004d5268	cmp	x10, x1
00000000004d526c	b.eq	0x4d52e0
00000000004d5270	add	x8, x8, #0x10
00000000004d5274	cmp	x8, x9
00000000004d5278	b.ne	0x4d5260
00000000004d527c	mov	w0, #0x20
00000000004d5280	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
00000000004d5284	mov	x19, x0
00000000004d5288	adrp	x1, 327 ; 0x61c000
00000000004d528c	add	x1, x1, #0x30c ; literal pool for: "baseNode"
00000000004d5290	add	x0, sp, #0x18
00000000004d5294	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000004d5298	adrp	x1, 357 ; 0x63a000
00000000004d529c	add	x1, x1, #0x75c ; literal pool for: "/Users/jenkins/workspace/DSK/develop/ChemDrawMac/source/ChemDraw/DLLs/ChemDrawBase/X-Platform/SequenceGraph.cpp"
00000000004d52a0	mov	x0, sp
00000000004d52a4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000004d52a8	mov	w21, #0x1
00000000004d52ac	add	x1, sp, #0x18
00000000004d52b0	mov	x2, sp
00000000004d52b4	mov	x0, x19
00000000004d52b8	mov	w3, #0x588
00000000004d52bc	bl	0x574060 ; symbol stub for: __ZN22InternalErrorExceptionC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_i
00000000004d52c0	mov	w21, #0x0
00000000004d52c4	adrp	x1, 421 ; 0x67a000
00000000004d52c8	ldr	x1, [x1, #0x878] ; literal pool symbol address: __ZTI22InternalErrorException
00000000004d52cc	adrp	x2, 420 ; 0x679000
00000000004d52d0	ldr	x2, [x2, #0x3a0] ; literal pool symbol address: __ZN22InternalErrorExceptionD1Ev
00000000004d52d4	mov	x0, x19
00000000004d52d8	bl	0x575a58 ; symbol stub for: ___cxa_throw
00000000004d52dc	brk	#0x1
00000000004d52e0	cmp	x8, x9
00000000004d52e4	b.eq	0x4d527c
00000000004d52e8	ldr	x19, [x8]
00000000004d52ec	cbz	x19, 0x4d527c
00000000004d52f0	add	x20, sp, #0x18
00000000004d52f4	add	x8, sp, #0x18
00000000004d52f8	mov	x1, x19
00000000004d52fc	bl	__ZNK13SequenceGraph30GetBackboneJunctionsFromBranchERKNS_4NodeE
00000000004d5300	ldr	x22, [sp, #0x18]
00000000004d5304	add	x21, x20, #0x8
00000000004d5308	cmp	x22, x21
00000000004d530c	b.eq	0x4d535c
00000000004d5310	ldr	x20, [x22, #0x20]
00000000004d5314	mov	x0, x20
00000000004d5318	mov	x1, x19
00000000004d531c	bl	__ZN12_GLOBAL__N_127IsMonomerPrimaryOwnerOfBaseERKN13SequenceGraph4NodeES3_
00000000004d5320	cbnz	w0, 0x4d5364
00000000004d5324	ldr	x9, [x22, #0x8]
00000000004d5328	cbz	x9, 0x4d533c
00000000004d532c	mov	x8, x9
00000000004d5330	ldr	x9, [x9]
00000000004d5334	cbnz	x9, 0x4d532c
00000000004d5338	b	0x4d5350
00000000004d533c	ldr	x8, [x22, #0x10]
00000000004d5340	ldr	x9, [x8]
00000000004d5344	cmp	x9, x22
00000000004d5348	mov	x22, x8
00000000004d534c	b.ne	0x4d533c
00000000004d5350	mov	x22, x8
00000000004d5354	cmp	x8, x21
00000000004d5358	b.ne	0x4d5310
00000000004d535c	mov	x19, #0x0
00000000004d5360	b	0x4d5370
00000000004d5364	ldr	x0, [x20, #0x8]
00000000004d5368	bl	__ZN14SequenceHelper25FindPrimaryAtomForMonomerER6CDAtom
00000000004d536c	mov	x19, x0
00000000004d5370	ldr	x1, [sp, #0x20]
00000000004d5374	add	x0, sp, #0x18
00000000004d5378	bl	__ZNSt3__16__treeIPKN13SequenceGraph4NodeENS_4lessIS4_EENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
00000000004d537c	mov	x0, x19
00000000004d5380	ldp	x29, x30, [sp, #0x50]
00000000004d5384	ldp	x20, x19, [sp, #0x40]
00000000004d5388	ldp	x22, x21, [sp, #0x30]
00000000004d538c	add	sp, sp, #0x60
00000000004d5390	ret
00000000004d5394	b	0x4d53e4
00000000004d5398	mov	x20, x0
00000000004d539c	ldrsb	w8, [sp, #0x17]
00000000004d53a0	tbz	w8, #0x1f, 0x4d53ac
00000000004d53a4	ldr	x0, [sp]
00000000004d53a8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004d53ac	ldrsb	w8, [sp, #0x2f]
00000000004d53b0	tbz	w8, #0x1f, 0x4d53c4
00000000004d53b4	ldr	x0, [sp, #0x18]
00000000004d53b8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004d53bc	tbnz	w21, #0x0, 0x4d53fc
00000000004d53c0	b	0x4d5404
00000000004d53c4	cbnz	w21, 0x4d53fc
00000000004d53c8	b	0x4d5404
00000000004d53cc	mov	x20, x0
00000000004d53d0	ldrsb	w8, [sp, #0x2f]
00000000004d53d4	tbz	w8, #0x1f, 0x4d53fc
00000000004d53d8	ldr	x0, [sp, #0x18]
00000000004d53dc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004d53e0	b	0x4d53fc
00000000004d53e4	mov	x20, x0
00000000004d53e8	ldr	x1, [sp, #0x20]
00000000004d53ec	add	x0, sp, #0x18
00000000004d53f0	bl	__ZNSt3__16__treeIPKN13SequenceGraph4NodeENS_4lessIS4_EENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
00000000004d53f4	b	0x4d5404
00000000004d53f8	mov	x20, x0
00000000004d53fc	mov	x0, x19
00000000004d5400	bl	0x575a10 ; symbol stub for: ___cxa_free_exception
00000000004d5404	mov	x0, x20
00000000004d5408	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `SequenceGraph::BackboneIsIncorrectlyOrdered(std::__1::vector<SequenceGraph::Node const*, std::__1::allocator<SequenceGraph::Node const*>> const&) const`

- **符号原名**：`__ZNK13SequenceGraph28BackboneIsIncorrectlyOrderedERKNSt3__16vectorIPKNS_4NodeENS0_9allocatorIS4_EEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：109 行

```asm
00000000004d330c	sub	sp, sp, #0x80
00000000004d3310	stp	x26, x25, [sp, #0x30]
00000000004d3314	stp	x24, x23, [sp, #0x40]
00000000004d3318	stp	x22, x21, [sp, #0x50]
00000000004d331c	stp	x20, x19, [sp, #0x60]
00000000004d3320	stp	x29, x30, [sp, #0x70]
00000000004d3324	add	x29, sp, #0x70
00000000004d3328	ldp	x8, x9, [x1]
00000000004d332c	sub	x9, x9, x8
00000000004d3330	cmp	x9, #0x10
00000000004d3334	b.lo	0x4d33dc
00000000004d3338	ldr	x9, [x8]
00000000004d333c	cbz	x9, 0x4d33dc
00000000004d3340	ldr	x9, [x8, #0x8]
00000000004d3344	cbz	x9, 0x4d33dc
00000000004d3348	mov	x19, x1
00000000004d334c	mov	x20, x0
00000000004d3350	mov	x24, #0x0
00000000004d3354	mov	w25, #0x0
00000000004d3358	add	x8, x8, x24, lsl #3
00000000004d335c	ldp	x22, x21, [x8]
00000000004d3360	cmp	x22, #0x0
00000000004d3364	ccmp	x21, #0x0, #0x4, ne
00000000004d3368	b.eq	0x4d33fc
00000000004d336c	mov	x0, x20
00000000004d3370	mov	x1, x22
00000000004d3374	mov	x2, x21
00000000004d3378	bl	__ZNK13SequenceGraph25GetSharedEdgeBetweenNodesERKNS_4NodeES2_
00000000004d337c	cbz	x0, 0x4d33b4
00000000004d3380	mov	x23, x0
00000000004d3384	mov	x0, x22
00000000004d3388	mov	w1, #0x2
00000000004d338c	bl	__ZN12_GLOBAL__N_133GetBackboneBondByAttachmentNumberERKN13SequenceGraph4NodeEi
00000000004d3390	mov	x22, x0
00000000004d3394	mov	x0, x21
00000000004d3398	mov	w1, #0x1
00000000004d339c	bl	__ZN12_GLOBAL__N_133GetBackboneBondByAttachmentNumberERKN13SequenceGraph4NodeEi
00000000004d33a0	ldr	x8, [x23, #0x8]
00000000004d33a4	sub	w9, w25, #0x1
00000000004d33a8	cmp	x22, x8
00000000004d33ac	ccmp	x0, x8, #0x4, ne
00000000004d33b0	csinc	w25, w9, w25, ne
00000000004d33b4	add	x24, x24, #0x1
00000000004d33b8	ldp	x8, x9, [x19]
00000000004d33bc	sub	x9, x9, x8
00000000004d33c0	asr	x9, x9, #3
00000000004d33c4	sub	x9, x9, #0x1
00000000004d33c8	cmp	x9, x24
00000000004d33cc	b.hi	0x4d3358
00000000004d33d0	cmp	w25, #0x1
00000000004d33d4	cset	w0, lt
00000000004d33d8	b	0x4d33e0
00000000004d33dc	mov	w0, #0x0
00000000004d33e0	ldp	x29, x30, [sp, #0x70]
00000000004d33e4	ldp	x20, x19, [sp, #0x60]
00000000004d33e8	ldp	x22, x21, [sp, #0x50]
00000000004d33ec	ldp	x24, x23, [sp, #0x40]
00000000004d33f0	ldp	x26, x25, [sp, #0x30]
00000000004d33f4	add	sp, sp, #0x80
00000000004d33f8	ret
00000000004d33fc	mov	w0, #0x20
00000000004d3400	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
00000000004d3404	mov	x19, x0
00000000004d3408	adrp	x1, 359 ; 0x63a000
00000000004d340c	add	x1, x1, #0x7cc ; literal pool for: "node1 && node2"
00000000004d3410	add	x0, sp, #0x18
00000000004d3414	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000004d3418	adrp	x1, 359 ; 0x63a000
00000000004d341c	add	x1, x1, #0x75c ; literal pool for: "/Users/jenkins/workspace/DSK/develop/ChemDrawMac/source/ChemDraw/DLLs/ChemDrawBase/X-Platform/SequenceGraph.cpp"
00000000004d3420	mov	x0, sp
00000000004d3424	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000004d3428	mov	w21, #0x1
00000000004d342c	add	x1, sp, #0x18
00000000004d3430	mov	x2, sp
00000000004d3434	mov	x0, x19
00000000004d3438	mov	w3, #0x697
00000000004d343c	bl	0x574060 ; symbol stub for: __ZN22InternalErrorExceptionC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_i
00000000004d3440	mov	w21, #0x0
00000000004d3444	adrp	x1, 423 ; 0x67a000
00000000004d3448	ldr	x1, [x1, #0x878] ; literal pool symbol address: __ZTI22InternalErrorException
00000000004d344c	adrp	x2, 422 ; 0x679000
00000000004d3450	ldr	x2, [x2, #0x3a0] ; literal pool symbol address: __ZN22InternalErrorExceptionD1Ev
00000000004d3454	mov	x0, x19
00000000004d3458	bl	0x575a58 ; symbol stub for: ___cxa_throw
00000000004d345c	brk	#0x1
00000000004d3460	mov	x20, x0
00000000004d3464	ldrsb	w8, [sp, #0x17]
00000000004d3468	tbz	w8, #0x1f, 0x4d3474
00000000004d346c	ldr	x0, [sp]
00000000004d3470	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004d3474	ldrsb	w8, [sp, #0x2f]
00000000004d3478	tbz	w8, #0x1f, 0x4d348c
00000000004d347c	ldr	x0, [sp, #0x18]
00000000004d3480	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004d3484	tbnz	w21, #0x0, 0x4d34b0
00000000004d3488	b	0x4d34b8
00000000004d348c	cbnz	w21, 0x4d34b0
00000000004d3490	b	0x4d34b8
00000000004d3494	mov	x20, x0
00000000004d3498	ldrsb	w8, [sp, #0x2f]
00000000004d349c	tbz	w8, #0x1f, 0x4d34b0
00000000004d34a0	ldr	x0, [sp, #0x18]
00000000004d34a4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004d34a8	b	0x4d34b0
00000000004d34ac	mov	x20, x0
00000000004d34b0	mov	x0, x19
00000000004d34b4	bl	0x575a10 ; symbol stub for: ___cxa_free_exception
00000000004d34b8	mov	x0, x20
00000000004d34bc	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `SequenceGraph::GetBaseAttachedToBackboneMonomer(CDAtom const&) const`

- **符号原名**：`__ZNK13SequenceGraph32GetBaseAttachedToBackboneMonomerERK6CDAtom`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：109 行

```asm
00000000004d503c	sub	sp, sp, #0x60
00000000004d5040	stp	x24, x23, [sp, #0x20]
00000000004d5044	stp	x22, x21, [sp, #0x30]
00000000004d5048	stp	x20, x19, [sp, #0x40]
00000000004d504c	stp	x29, x30, [sp, #0x50]
00000000004d5050	add	x29, sp, #0x50
00000000004d5054	mov	x19, x0
00000000004d5058	ldp	x8, x9, [x0]
00000000004d505c	cmp	x8, x9
00000000004d5060	b.eq	0x4d5084
00000000004d5064	ldr	x10, [x8]
00000000004d5068	ldr	x10, [x10, #0x8]
00000000004d506c	cmp	x10, x1
00000000004d5070	b.eq	0x4d5084
00000000004d5074	add	x8, x8, #0x10
00000000004d5078	cmp	x8, x9
00000000004d507c	b.ne	0x4d5064
00000000004d5080	b	0x4d51b0
00000000004d5084	cmp	x8, x9
00000000004d5088	b.eq	0x4d51b0
00000000004d508c	ldr	x21, [x8]
00000000004d5090	cbz	x21, 0x4d51b0
00000000004d5094	add	x8, sp, #0x8
00000000004d5098	mov	x0, x19
00000000004d509c	mov	x1, x21
00000000004d50a0	bl	__ZNK13SequenceGraph15GetEdgesForNodeERKNS_4NodeE
00000000004d50a4	ldp	x20, x24, [sp, #0x8]
00000000004d50a8	cmp	x20, x24
00000000004d50ac	b.eq	0x4d517c
00000000004d50b0	ldr	x8, [x20]
00000000004d50b4	ldr	x10, [x8, #0x8]
00000000004d50b8	ldp	x8, x9, [x19]
00000000004d50bc	mov	x11, x8
00000000004d50c0	cmp	x8, x9
00000000004d50c4	b.eq	0x4d50f0
00000000004d50c8	ldr	x12, [x10, #0xf0]
00000000004d50cc	mov	x11, x8
00000000004d50d0	ldr	x13, [x11]
00000000004d50d4	ldr	x13, [x13, #0x8]
00000000004d50d8	cmp	x13, x12
00000000004d50dc	b.eq	0x4d50f0
00000000004d50e0	add	x11, x11, #0x10
00000000004d50e4	cmp	x11, x9
00000000004d50e8	b.ne	0x4d50d0
00000000004d50ec	b	0x4d5100
00000000004d50f0	cmp	x11, x9
00000000004d50f4	b.eq	0x4d5100
00000000004d50f8	ldr	x22, [x11]
00000000004d50fc	b	0x4d5104
00000000004d5100	mov	x22, #0x0
00000000004d5104	cmp	x8, x9
00000000004d5108	b.eq	0x4d5130
00000000004d510c	ldr	x10, [x10, #0xf8]
00000000004d5110	ldr	x11, [x8]
00000000004d5114	ldr	x11, [x11, #0x8]
00000000004d5118	cmp	x11, x10
00000000004d511c	b.eq	0x4d5130
00000000004d5120	add	x8, x8, #0x10
00000000004d5124	cmp	x8, x9
00000000004d5128	b.ne	0x4d5110
00000000004d512c	b	0x4d5168
00000000004d5130	cmp	x8, x9
00000000004d5134	b.eq	0x4d5168
00000000004d5138	cbz	x22, 0x4d5168
00000000004d513c	ldr	x23, [x8]
00000000004d5140	cbz	x23, 0x4d5168
00000000004d5144	mov	x0, x21
00000000004d5148	mov	x1, x22
00000000004d514c	bl	__ZN12_GLOBAL__N_127IsMonomerPrimaryOwnerOfBaseERKN13SequenceGraph4NodeES3_
00000000004d5150	cbnz	w0, 0x4d5188
00000000004d5154	mov	x0, x21
00000000004d5158	mov	x1, x23
00000000004d515c	bl	__ZN12_GLOBAL__N_127IsMonomerPrimaryOwnerOfBaseERKN13SequenceGraph4NodeES3_
00000000004d5160	mov	x22, x23
00000000004d5164	tbnz	w0, #0x0, 0x4d5188
00000000004d5168	add	x20, x20, #0x8
00000000004d516c	cmp	x20, x24
00000000004d5170	b.ne	0x4d50b0
00000000004d5174	mov	w21, #0x1
00000000004d5178	b	0x4d5198
00000000004d517c	mov	w21, #0x1
00000000004d5180	cbnz	x20, 0x4d51a0
00000000004d5184	b	0x4d51ac
00000000004d5188	ldr	x0, [x22, #0x8]
00000000004d518c	bl	__ZN14SequenceHelper25FindPrimaryAtomForMonomerER6CDAtom
00000000004d5190	mov	x19, x0
00000000004d5194	mov	w21, #0x0
00000000004d5198	ldr	x20, [sp, #0x8]
00000000004d519c	cbz	x20, 0x4d51ac
00000000004d51a0	str	x20, [sp, #0x10]
00000000004d51a4	mov	x0, x20
00000000004d51a8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004d51ac	cbz	w21, 0x4d51b4
00000000004d51b0	mov	x19, #0x0
00000000004d51b4	mov	x0, x19
00000000004d51b8	ldp	x29, x30, [sp, #0x50]
00000000004d51bc	ldp	x20, x19, [sp, #0x40]
00000000004d51c0	ldp	x22, x21, [sp, #0x30]
00000000004d51c4	ldp	x24, x23, [sp, #0x20]
00000000004d51c8	add	sp, sp, #0x60
00000000004d51cc	ret
00000000004d51d0	b	0x4d51d4
00000000004d51d4	mov	x19, x0
00000000004d51d8	ldr	x0, [sp, #0x8]
00000000004d51dc	cbz	x0, 0x4d51e8
00000000004d51e0	str	x0, [sp, #0x10]
00000000004d51e4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004d51e8	mov	x0, x19
00000000004d51ec	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `SequenceGraph::BuildUnorderedBranches()`

- **符号原名**：`__ZN13SequenceGraph22BuildUnorderedBranchesEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：98 行

```asm
00000000004d1eec	sub	sp, sp, #0x90
00000000004d1ef0	stp	x26, x25, [sp, #0x40]
00000000004d1ef4	stp	x24, x23, [sp, #0x50]
00000000004d1ef8	stp	x22, x21, [sp, #0x60]
00000000004d1efc	stp	x20, x19, [sp, #0x70]
00000000004d1f00	stp	x29, x30, [sp, #0x80]
00000000004d1f04	add	x29, sp, #0x80
00000000004d1f08	add	x8, sp, #0x28
00000000004d1f0c	add	x8, x8, #0x8
00000000004d1f10	stp	xzr, xzr, [sp, #0x30]
00000000004d1f14	str	x8, [sp, #0x28]
00000000004d1f18	ldp	x22, x23, [x0]
00000000004d1f1c	cmp	x22, x23
00000000004d1f20	b.eq	0x4d201c
00000000004d1f24	mov	x19, x0
00000000004d1f28	add	x20, x0, #0x48
00000000004d1f2c	mov	w24, #0x1
00000000004d1f30	mov	w25, #0x29a
00000000004d1f34	mov	x26, #-0x1
00000000004d1f38	ldp	x1, x8, [x22]
00000000004d1f3c	stp	x1, x8, [sp, #0x18]
00000000004d1f40	cbz	x8, 0x4d1f4c
00000000004d1f44	add	x8, x8, #0x8
00000000004d1f48	ldadd	x24, x8, [x8]
00000000004d1f4c	ldr	w8, [x1]
00000000004d1f50	cmp	w8, #0x9
00000000004d1f54	lsl	w8, w24, w8
00000000004d1f58	and	w8, w8, w25
00000000004d1f5c	ccmp	w8, #0x0, #0x4, ls
00000000004d1f60	b.eq	0x4d1fdc
00000000004d1f64	ldr	x8, [sp, #0x30]
00000000004d1f68	cbz	x8, 0x4d1f8c
00000000004d1f6c	ldr	x9, [x8, #0x20]
00000000004d1f70	cmp	x1, x9
00000000004d1f74	b.lo	0x4d1f84
00000000004d1f78	cmp	x9, x1
00000000004d1f7c	b.hs	0x4d1fdc
00000000004d1f80	add	x8, x8, #0x8
00000000004d1f84	ldr	x8, [x8]
00000000004d1f88	cbnz	x8, 0x4d1f6c
00000000004d1f8c	stp	xzr, xzr, [sp]
00000000004d1f90	str	xzr, [sp, #0x10]
00000000004d1f94	add	x2, sp, #0x28
00000000004d1f98	mov	x3, sp
00000000004d1f9c	mov	x0, x19
00000000004d1fa0	bl	__ZNK13SequenceGraph9DFSBranchERKNS_4NodeERNSt3__13setIPS1_NS3_4lessIS5_EENS3_9allocatorIS5_EEEERNS3_6vectorIS5_S9_EE
00000000004d1fa4	ldp	x8, x9, [x19, #0x50]
00000000004d1fa8	cmp	x8, x9
00000000004d1fac	b.eq	0x4d1fc0
00000000004d1fb0	mov	x1, sp
00000000004d1fb4	mov	x0, x20
00000000004d1fb8	bl	__ZNSt3__16vectorINS0_IPKN13SequenceGraph4NodeENS_9allocatorIS4_EEEENS5_IS7_EEE22__construct_one_at_endB8ue170006IJRKS7_EEEvDpOT_
00000000004d1fbc	b	0x4d1fcc
00000000004d1fc0	mov	x1, sp
00000000004d1fc4	mov	x0, x20
00000000004d1fc8	bl	__ZNSt3__16vectorINS0_IPKN13SequenceGraph4NodeENS_9allocatorIS4_EEEENS5_IS7_EEE21__push_back_slow_pathIRKS7_EEvOT_
00000000004d1fcc	ldr	x0, [sp]
00000000004d1fd0	cbz	x0, 0x4d1fdc
00000000004d1fd4	str	x0, [sp, #0x8]
00000000004d1fd8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004d1fdc	ldr	x21, [sp, #0x20]
00000000004d1fe0	cbz	x21, 0x4d2008
00000000004d1fe4	add	x8, x21, #0x8
00000000004d1fe8	ldaddal	x26, x8, [x8]
00000000004d1fec	cbnz	x8, 0x4d2008
00000000004d1ff0	ldr	x8, [x21]
00000000004d1ff4	ldr	x8, [x8, #0x10]
00000000004d1ff8	mov	x0, x21
00000000004d1ffc	blr	x8
00000000004d2000	mov	x0, x21
00000000004d2004	bl	0x575794 ; symbol stub for: __ZNSt3__119__shared_weak_count14__release_weakEv
00000000004d2008	add	x22, x22, #0x10
00000000004d200c	cmp	x22, x23
00000000004d2010	b.ne	0x4d1f38
00000000004d2014	ldr	x1, [sp, #0x30]
00000000004d2018	b	0x4d2020
00000000004d201c	mov	x1, #0x0
00000000004d2020	add	x0, sp, #0x28
00000000004d2024	bl	__ZNSt3__16__treeIPKN13SequenceGraph4NodeENS_4lessIS4_EENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
00000000004d2028	ldp	x29, x30, [sp, #0x80]
00000000004d202c	ldp	x20, x19, [sp, #0x70]
00000000004d2030	ldp	x22, x21, [sp, #0x60]
00000000004d2034	ldp	x24, x23, [sp, #0x50]
00000000004d2038	ldp	x26, x25, [sp, #0x40]
00000000004d203c	add	sp, sp, #0x90
00000000004d2040	ret
00000000004d2044	mov	x19, x0
00000000004d2048	ldr	x0, [sp]
00000000004d204c	cbz	x0, 0x4d2058
00000000004d2050	str	x0, [sp, #0x8]
00000000004d2054	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004d2058	add	x0, sp, #0x18
00000000004d205c	bl	__ZNSt3__110shared_ptrIKN13SequenceGraph4NodeEED2B8ue170006Ev
00000000004d2060	ldr	x1, [sp, #0x30]
00000000004d2064	add	x0, sp, #0x28
00000000004d2068	bl	__ZNSt3__16__treeIPKN13SequenceGraph4NodeENS_4lessIS4_EENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
00000000004d206c	mov	x0, x19
00000000004d2070	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `SequenceGraph::GetRootNode() const`

- **符号原名**：`__ZNK13SequenceGraph11GetRootNodeEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：89 行

```asm
00000000004d4ca0	sub	sp, sp, #0x70
00000000004d4ca4	stp	d9, d8, [sp, #0x30]
00000000004d4ca8	stp	x22, x21, [sp, #0x40]
00000000004d4cac	stp	x20, x19, [sp, #0x50]
00000000004d4cb0	stp	x29, x30, [sp, #0x60]
00000000004d4cb4	add	x29, sp, #0x60
00000000004d4cb8	ldp	x20, x21, [x0, #0x30]
00000000004d4cbc	cmp	x20, x21
00000000004d4cc0	b.eq	0x4d4d40
00000000004d4cc4	mov	x19, #0x0
00000000004d4cc8	mov	x8, #0x7fefffffffffffff
00000000004d4ccc	fmov	d8, x8
00000000004d4cd0	ldr	x8, [x20]
00000000004d4cd4	ldr	x22, [x8]
00000000004d4cd8	ldr	x0, [x22, #0x8]
00000000004d4cdc	ldr	x8, [x0]
00000000004d4ce0	ldr	x9, [x8, #0x1f8]
00000000004d4ce4	add	x8, sp, #0x18
00000000004d4ce8	blr	x9
00000000004d4cec	ldr	d0, [sp, #0x20]
00000000004d4cf0	fcmp	d0, d8
00000000004d4cf4	b.pl	0x4d4d14
00000000004d4cf8	ldr	x0, [x22, #0x8]
00000000004d4cfc	ldr	x8, [x0]
00000000004d4d00	ldr	x9, [x8, #0x1f8]
00000000004d4d04	add	x8, sp, #0x18
00000000004d4d08	blr	x9
00000000004d4d0c	ldr	d8, [sp, #0x20]
00000000004d4d10	mov	x19, x22
00000000004d4d14	add	x20, x20, #0x18
00000000004d4d18	cmp	x20, x21
00000000004d4d1c	b.ne	0x4d4cd0
00000000004d4d20	cbz	x19, 0x4d4d40
00000000004d4d24	mov	x0, x19
00000000004d4d28	ldp	x29, x30, [sp, #0x60]
00000000004d4d2c	ldp	x20, x19, [sp, #0x50]
00000000004d4d30	ldp	x22, x21, [sp, #0x40]
00000000004d4d34	ldp	d9, d8, [sp, #0x30]
00000000004d4d38	add	sp, sp, #0x70
00000000004d4d3c	ret
00000000004d4d40	mov	w0, #0x20
00000000004d4d44	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
00000000004d4d48	mov	x19, x0
00000000004d4d4c	adrp	x1, 323 ; 0x617000
00000000004d4d50	add	x1, x1, #0xb21 ; literal pool for: "rootNode"
00000000004d4d54	add	x0, sp, #0x18
00000000004d4d58	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000004d4d5c	adrp	x1, 358 ; 0x63a000
00000000004d4d60	add	x1, x1, #0x75c ; literal pool for: "/Users/jenkins/workspace/DSK/develop/ChemDrawMac/source/ChemDraw/DLLs/ChemDrawBase/X-Platform/SequenceGraph.cpp"
00000000004d4d64	mov	x0, sp
00000000004d4d68	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000004d4d6c	mov	w21, #0x1
00000000004d4d70	add	x1, sp, #0x18
00000000004d4d74	mov	x2, sp
00000000004d4d78	mov	x0, x19
00000000004d4d7c	mov	w3, #0x41e
00000000004d4d80	bl	0x574060 ; symbol stub for: __ZN22InternalErrorExceptionC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_i
00000000004d4d84	mov	w21, #0x0
00000000004d4d88	adrp	x1, 422 ; 0x67a000
00000000004d4d8c	ldr	x1, [x1, #0x878] ; literal pool symbol address: __ZTI22InternalErrorException
00000000004d4d90	adrp	x2, 421 ; 0x679000
00000000004d4d94	ldr	x2, [x2, #0x3a0] ; literal pool symbol address: __ZN22InternalErrorExceptionD1Ev
00000000004d4d98	mov	x0, x19
00000000004d4d9c	bl	0x575a58 ; symbol stub for: ___cxa_throw
00000000004d4da0	brk	#0x1
00000000004d4da4	mov	x20, x0
00000000004d4da8	ldrsb	w8, [sp, #0x17]
00000000004d4dac	tbz	w8, #0x1f, 0x4d4db8
00000000004d4db0	ldr	x0, [sp]
00000000004d4db4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004d4db8	ldrsb	w8, [sp, #0x2f]
00000000004d4dbc	tbz	w8, #0x1f, 0x4d4dd0
00000000004d4dc0	ldr	x0, [sp, #0x18]
00000000004d4dc4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004d4dc8	tbnz	w21, #0x0, 0x4d4df4
00000000004d4dcc	b	0x4d4dfc
00000000004d4dd0	cbnz	w21, 0x4d4df4
00000000004d4dd4	b	0x4d4dfc
00000000004d4dd8	mov	x20, x0
00000000004d4ddc	ldrsb	w8, [sp, #0x2f]
00000000004d4de0	tbz	w8, #0x1f, 0x4d4df4
00000000004d4de4	ldr	x0, [sp, #0x18]
00000000004d4de8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004d4dec	b	0x4d4df4
00000000004d4df0	mov	x20, x0
00000000004d4df4	mov	x0, x19
00000000004d4df8	bl	0x575a10 ; symbol stub for: ___cxa_free_exception
00000000004d4dfc	mov	x0, x20
00000000004d4e00	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `SequenceGraph::GetEdgeTypeForBond(CDBond const&) const`

- **符号原名**：`__ZNK13SequenceGraph18GetEdgeTypeForBondERK6CDBond`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：88 行

```asm
00000000004d2854	ldp	x8, x9, [x0]
00000000004d2858	mov	x10, x8
00000000004d285c	cmp	x8, x9
00000000004d2860	b.eq	0x4d288c
00000000004d2864	ldr	x11, [x1, #0xf0]
00000000004d2868	mov	x10, x8
00000000004d286c	ldr	x12, [x10]
00000000004d2870	ldr	x12, [x12, #0x8]
00000000004d2874	cmp	x12, x11
00000000004d2878	b.eq	0x4d288c
00000000004d287c	add	x10, x10, #0x10
00000000004d2880	cmp	x10, x9
00000000004d2884	b.ne	0x4d286c
00000000004d2888	b	0x4d289c
00000000004d288c	cmp	x10, x9
00000000004d2890	b.eq	0x4d289c
00000000004d2894	ldr	x10, [x10]
00000000004d2898	b	0x4d28a0
00000000004d289c	mov	x10, #0x0
00000000004d28a0	cmp	x8, x9
00000000004d28a4	b.eq	0x4d28cc
00000000004d28a8	ldr	x11, [x1, #0xf8]
00000000004d28ac	ldr	x12, [x8]
00000000004d28b0	ldr	x12, [x12, #0x8]
00000000004d28b4	cmp	x12, x11
00000000004d28b8	b.eq	0x4d28cc
00000000004d28bc	add	x8, x8, #0x10
00000000004d28c0	cmp	x8, x9
00000000004d28c4	b.ne	0x4d28ac
00000000004d28c8	b	0x4d29a4
00000000004d28cc	cmp	x8, x9
00000000004d28d0	b.eq	0x4d29a4
00000000004d28d4	mov	w0, #0x7
00000000004d28d8	cbz	x10, 0x4d29a0
00000000004d28dc	ldr	x9, [x8]
00000000004d28e0	cbz	x9, 0x4d29a0
00000000004d28e4	ldr	w8, [x10]
00000000004d28e8	mov	w0, #0x5
00000000004d28ec	cmp	w8, #0xa
00000000004d28f0	b.eq	0x4d29a0
00000000004d28f4	ldr	w9, [x9]
00000000004d28f8	cmp	w9, #0xa
00000000004d28fc	b.eq	0x4d29a0
00000000004d2900	mov	w0, #0x6
00000000004d2904	cmp	w8, #0xb
00000000004d2908	b.eq	0x4d29a0
00000000004d290c	sxtw	x9, w9
00000000004d2910	cmp	w9, #0xb
00000000004d2914	b.eq	0x4d29a0
00000000004d2918	mov	w0, #0x3
00000000004d291c	subs	w10, w8, #0x1
00000000004d2920	b.eq	0x4d29a0
00000000004d2924	cmp	w8, #0x7
00000000004d2928	b.eq	0x4d29a0
00000000004d292c	mov	w0, #0x3
00000000004d2930	cmp	w9, #0x1
00000000004d2934	b.eq	0x4d29a0
00000000004d2938	cmp	w9, #0x7
00000000004d293c	b.eq	0x4d29a0
00000000004d2940	cmp	w10, #0x9
00000000004d2944	b.hs	0x4d2954
00000000004d2948	mov	w11, #0x10d
00000000004d294c	lsr	w10, w11, w10
00000000004d2950	tbnz	w10, #0x0, 0x4d29ac
00000000004d2954	sub	w10, w9, #0x1
00000000004d2958	cmp	w10, #0x9
00000000004d295c	b.hs	0x4d296c
00000000004d2960	mov	w11, #0x10d
00000000004d2964	lsr	w10, w11, w10
00000000004d2968	tbnz	w10, #0x0, 0x4d29ac
00000000004d296c	mov	w0, #0x7
00000000004d2970	cmp	w8, #0x8
00000000004d2974	b.hi	0x4d29a0
00000000004d2978	mov	w10, #0x1
00000000004d297c	lsl	w8, w10, w8
00000000004d2980	mov	w10, #0x165
00000000004d2984	tst	w8, w10
00000000004d2988	b.eq	0x4d29a0
00000000004d298c	cmp	w9, #0x9
00000000004d2990	b.hs	0x4d29a4
00000000004d2994	adrp	x8, 203 ; 0x59d000
00000000004d2998	add	x8, x8, #0x270
00000000004d299c	ldr	w0, [x8, x9, lsl #2]
00000000004d29a0	ret
00000000004d29a4	mov	w0, #0x7
00000000004d29a8	ret
00000000004d29ac	mov	w0, #0x2
00000000004d29b0	ret
```

### `SequenceGraph::CollectNodeAndShrubberyAtoms(SequenceGraph::Node const&) const`

- **符号原名**：`__ZNK13SequenceGraph28CollectNodeAndShrubberyAtomsERKNS_4NodeE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：87 行

```asm
00000000004d3554	sub	sp, sp, #0x60
00000000004d3558	stp	x22, x21, [sp, #0x30]
00000000004d355c	stp	x20, x19, [sp, #0x40]
00000000004d3560	stp	x29, x30, [sp, #0x50]
00000000004d3564	add	x29, sp, #0x50
00000000004d3568	mov	x20, x1
00000000004d356c	mov	x21, x0
00000000004d3570	mov	x19, x8
00000000004d3574	str	xzr, [x8, #0x10]
00000000004d3578	str	xzr, [x8, #0x8]!
00000000004d357c	str	x8, [x19]
00000000004d3580	ldr	x0, [x1, #0x8]
00000000004d3584	add	x8, sp, #0x18
00000000004d3588	bl	__ZN14SequenceHelper21CollectAtomsOfMonomerER6CDAtom
00000000004d358c	add	x1, sp, #0x18
00000000004d3590	mov	x0, x19
00000000004d3594	bl	__ZN5CDSetI6CDAtom16CDInstanceIDLessIS0_EE5UnionERKS3_
00000000004d3598	ldr	x1, [sp, #0x20]
00000000004d359c	add	x0, sp, #0x18
00000000004d35a0	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000004d35a4	add	x22, sp, #0x18
00000000004d35a8	add	x8, sp, #0x18
00000000004d35ac	mov	x0, x21
00000000004d35b0	mov	x1, x20
00000000004d35b4	bl	__ZNK13SequenceGraph16GetNeighborNodesERKNS_4NodeE
00000000004d35b8	ldr	x21, [sp, #0x18]
00000000004d35bc	add	x20, x22, #0x8
00000000004d35c0	cmp	x21, x20
00000000004d35c4	b.eq	0x4d3638
00000000004d35c8	ldr	x8, [x21, #0x20]
00000000004d35cc	cbz	x8, 0x4d3600
00000000004d35d0	ldr	w9, [x8]
00000000004d35d4	cmp	w9, #0xb
00000000004d35d8	b.lo	0x4d3600
00000000004d35dc	ldr	x0, [x8, #0x8]
00000000004d35e0	mov	x8, sp
00000000004d35e4	bl	__ZN14SequenceHelper21CollectAtomsOfMonomerER6CDAtom
00000000004d35e8	mov	x1, sp
00000000004d35ec	mov	x0, x19
00000000004d35f0	bl	__ZN5CDSetI6CDAtom16CDInstanceIDLessIS0_EE5UnionERKS3_
00000000004d35f4	ldr	x1, [sp, #0x8]
00000000004d35f8	mov	x0, sp
00000000004d35fc	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000004d3600	ldr	x9, [x21, #0x8]
00000000004d3604	cbz	x9, 0x4d3618
00000000004d3608	mov	x8, x9
00000000004d360c	ldr	x9, [x9]
00000000004d3610	cbnz	x9, 0x4d3608
00000000004d3614	b	0x4d362c
00000000004d3618	ldr	x8, [x21, #0x10]
00000000004d361c	ldr	x9, [x8]
00000000004d3620	cmp	x9, x21
00000000004d3624	mov	x21, x8
00000000004d3628	b.ne	0x4d3618
00000000004d362c	mov	x21, x8
00000000004d3630	cmp	x8, x20
00000000004d3634	b.ne	0x4d35c8
00000000004d3638	ldr	x1, [sp, #0x20]
00000000004d363c	add	x0, sp, #0x18
00000000004d3640	bl	__ZNSt3__16__treeIPKN13SequenceGraph4NodeENS_4lessIS4_EENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
00000000004d3644	ldp	x29, x30, [sp, #0x50]
00000000004d3648	ldp	x20, x19, [sp, #0x40]
00000000004d364c	ldp	x22, x21, [sp, #0x30]
00000000004d3650	add	sp, sp, #0x60
00000000004d3654	ret
00000000004d3658	b	0x4d3670
00000000004d365c	mov	x20, x0
00000000004d3660	ldr	x1, [sp, #0x20]
00000000004d3664	add	x0, sp, #0x18
00000000004d3668	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000004d366c	b	0x4d369c
00000000004d3670	mov	x20, x0
00000000004d3674	b	0x4d369c
00000000004d3678	mov	x20, x0
00000000004d367c	ldr	x1, [sp, #0x8]
00000000004d3680	mov	x0, sp
00000000004d3684	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000004d3688	b	0x4d3690
00000000004d368c	mov	x20, x0
00000000004d3690	ldr	x1, [sp, #0x20]
00000000004d3694	add	x0, sp, #0x18
00000000004d3698	bl	__ZNSt3__16__treeIPKN13SequenceGraph4NodeENS_4lessIS4_EENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
00000000004d369c	ldr	x1, [x19, #0x8]
00000000004d36a0	mov	x0, x19
00000000004d36a4	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000004d36a8	mov	x0, x20
00000000004d36ac	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `SequenceGraph::GetTrimmedBackbone(std::__1::vector<SequenceGraph::Node const*, std::__1::allocator<SequenceGraph::Node const*>> const&)`

- **符号原名**：`__ZN13SequenceGraph18GetTrimmedBackboneERKNSt3__16vectorIPKNS_4NodeENS0_9allocatorIS4_EEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：84 行

```asm
00000000004d57cc	stp	x26, x25, [sp, #-0x50]!
00000000004d57d0	stp	x24, x23, [sp, #0x10]
00000000004d57d4	stp	x22, x21, [sp, #0x20]
00000000004d57d8	stp	x20, x19, [sp, #0x30]
00000000004d57dc	stp	x29, x30, [sp, #0x40]
00000000004d57e0	add	x29, sp, #0x40
00000000004d57e4	stp	xzr, xzr, [x8]
00000000004d57e8	str	xzr, [x8, #0x10]
00000000004d57ec	ldp	x21, x22, [x0]
00000000004d57f0	cmp	x21, x22
00000000004d57f4	b.eq	0x4d58d4
00000000004d57f8	mov	x19, x8
00000000004d57fc	add	x20, x8, #0x10
00000000004d5800	mov	x23, #0x7ffffffffffffff8
00000000004d5804	mov	x24, #0x1fffffffffffffff
00000000004d5808	ldr	x25, [x21]
00000000004d580c	ldr	x0, [x25, #0x8]
00000000004d5810	bl	__ZNK6CDAtom13IsHELMMonomerEv
00000000004d5814	tbnz	w0, #0x0, 0x4d5824
00000000004d5818	ldr	x0, [x25, #0x8]
00000000004d581c	bl	__ZNK6CDAtom23IsInExpandedHELMMonomerEv
00000000004d5820	cbz	w0, 0x4d58c8
00000000004d5824	ldr	x25, [x25, #0x8]
00000000004d5828	ldp	x9, x8, [x19, #0x8]
00000000004d582c	cmp	x9, x8
00000000004d5830	b.hs	0x4d5840
00000000004d5834	str	x25, [x9], #0x8
00000000004d5838	str	x9, [x19, #0x8]
00000000004d583c	b	0x4d58c8
00000000004d5840	ldr	x10, [x19]
00000000004d5844	sub	x9, x9, x10
00000000004d5848	asr	x26, x9, #3
00000000004d584c	add	x9, x26, #0x1
00000000004d5850	lsr	x11, x9, #61
00000000004d5854	cbnz	x11, 0x4d58ec
00000000004d5858	sub	x8, x8, x10
00000000004d585c	asr	x10, x8, #2
00000000004d5860	cmp	x10, x9
00000000004d5864	csel	x9, x10, x9, hi
00000000004d5868	cmp	x8, x23
00000000004d586c	csel	x1, x9, x24, lo
00000000004d5870	cbz	x1, 0x4d5880
00000000004d5874	mov	x0, x20
00000000004d5878	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP6CDAtomEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
00000000004d587c	b	0x4d5884
00000000004d5880	mov	x0, #0x0
00000000004d5884	add	x9, x0, x26, lsl #3
00000000004d5888	mov	x10, x9
00000000004d588c	str	x25, [x10], #0x8
00000000004d5890	ldp	x11, x8, [x19]
00000000004d5894	cmp	x8, x11
00000000004d5898	b.eq	0x4d58b0
00000000004d589c	ldr	x12, [x8, #-0x8]!
00000000004d58a0	str	x12, [x9, #-0x8]!
00000000004d58a4	cmp	x8, x11
00000000004d58a8	b.ne	0x4d589c
00000000004d58ac	ldr	x8, [x19]
00000000004d58b0	add	x11, x0, x1, lsl #3
00000000004d58b4	stp	x9, x10, [x19]
00000000004d58b8	str	x11, [x19, #0x10]
00000000004d58bc	cbz	x8, 0x4d58c8
00000000004d58c0	mov	x0, x8
00000000004d58c4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004d58c8	add	x21, x21, #0x8
00000000004d58cc	cmp	x21, x22
00000000004d58d0	b.ne	0x4d5808
00000000004d58d4	ldp	x29, x30, [sp, #0x40]
00000000004d58d8	ldp	x20, x19, [sp, #0x30]
00000000004d58dc	ldp	x22, x21, [sp, #0x20]
00000000004d58e0	ldp	x24, x23, [sp, #0x10]
00000000004d58e4	ldp	x26, x25, [sp], #0x50
00000000004d58e8	ret
00000000004d58ec	mov	x0, x19
00000000004d58f0	bl	__ZNKSt3__16vectorIP6CDAtomNS_9allocatorIS2_EEE20__throw_length_errorB8ue170006Ev
00000000004d58f4	brk	#0x1
00000000004d58f8	b	0x4d5900
00000000004d58fc	b	0x4d5900
00000000004d5900	mov	x20, x0
00000000004d5904	ldr	x0, [x19]
00000000004d5908	cbz	x0, 0x4d5914
00000000004d590c	str	x0, [x19, #0x8]
00000000004d5910	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004d5914	mov	x0, x20
00000000004d5918	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `SequenceGraph::GetOrderedBasesFromOrderedBackbone(std::__1::vector<CDAtom*, std::__1::allocator<CDAtom*>> const&) const`

- **符号原名**：`__ZNK13SequenceGraph34GetOrderedBasesFromOrderedBackboneERKNSt3__16vectorIP6CDAtomNS0_9allocatorIS3_EEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：82 行

```asm
00000000004d540c	stp	x28, x27, [sp, #-0x60]!
00000000004d5410	stp	x26, x25, [sp, #0x10]
00000000004d5414	stp	x24, x23, [sp, #0x20]
00000000004d5418	stp	x22, x21, [sp, #0x30]
00000000004d541c	stp	x20, x19, [sp, #0x40]
00000000004d5420	stp	x29, x30, [sp, #0x50]
00000000004d5424	add	x29, sp, #0x50
00000000004d5428	stp	xzr, xzr, [x8]
00000000004d542c	str	xzr, [x8, #0x10]
00000000004d5430	ldp	x23, x24, [x1]
00000000004d5434	cmp	x23, x24
00000000004d5438	b.eq	0x4d550c
00000000004d543c	mov	x20, x0
00000000004d5440	mov	x19, x8
00000000004d5444	add	x21, x8, #0x10
00000000004d5448	mov	x25, #0x7ffffffffffffff8
00000000004d544c	mov	x26, #0x1fffffffffffffff
00000000004d5450	ldr	x1, [x23]
00000000004d5454	mov	x0, x20
00000000004d5458	bl	__ZNK13SequenceGraph32GetBaseAttachedToBackboneMonomerERK6CDAtom
00000000004d545c	mov	x22, x0
00000000004d5460	cbz	x0, 0x4d5500
00000000004d5464	ldp	x8, x9, [x19, #0x8]
00000000004d5468	cmp	x8, x9
00000000004d546c	b.eq	0x4d547c
00000000004d5470	str	x22, [x8], #0x8
00000000004d5474	str	x8, [x19, #0x8]
00000000004d5478	b	0x4d5500
00000000004d547c	ldr	x9, [x19]
00000000004d5480	sub	x8, x8, x9
00000000004d5484	asr	x27, x8, #3
00000000004d5488	add	x9, x27, #0x1
00000000004d548c	lsr	x10, x9, #61
00000000004d5490	cbnz	x10, 0x4d5528
00000000004d5494	asr	x10, x8, #2
00000000004d5498	cmp	x10, x9
00000000004d549c	csel	x9, x10, x9, hi
00000000004d54a0	cmp	x8, x25
00000000004d54a4	csel	x1, x9, x26, lo
00000000004d54a8	cbz	x1, 0x4d54b8
00000000004d54ac	mov	x0, x21
00000000004d54b0	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP6CDAtomEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
00000000004d54b4	b	0x4d54bc
00000000004d54b8	mov	x0, #0x0
00000000004d54bc	add	x9, x0, x27, lsl #3
00000000004d54c0	mov	x10, x9
00000000004d54c4	str	x22, [x10], #0x8
00000000004d54c8	ldp	x11, x8, [x19]
00000000004d54cc	cmp	x8, x11
00000000004d54d0	b.eq	0x4d54e8
00000000004d54d4	ldr	x12, [x8, #-0x8]!
00000000004d54d8	str	x12, [x9, #-0x8]!
00000000004d54dc	cmp	x8, x11
00000000004d54e0	b.ne	0x4d54d4
00000000004d54e4	ldr	x8, [x19]
00000000004d54e8	add	x11, x0, x1, lsl #3
00000000004d54ec	stp	x9, x10, [x19]
00000000004d54f0	str	x11, [x19, #0x10]
00000000004d54f4	cbz	x8, 0x4d5500
00000000004d54f8	mov	x0, x8
00000000004d54fc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004d5500	add	x23, x23, #0x8
00000000004d5504	cmp	x23, x24
00000000004d5508	b.ne	0x4d5450
00000000004d550c	ldp	x29, x30, [sp, #0x50]
00000000004d5510	ldp	x20, x19, [sp, #0x40]
00000000004d5514	ldp	x22, x21, [sp, #0x30]
00000000004d5518	ldp	x24, x23, [sp, #0x20]
00000000004d551c	ldp	x26, x25, [sp, #0x10]
00000000004d5520	ldp	x28, x27, [sp], #0x60
00000000004d5524	ret
00000000004d5528	mov	x0, x19
00000000004d552c	bl	__ZNKSt3__16vectorIP6CDAtomNS_9allocatorIS2_EEE20__throw_length_errorB8ue170006Ev
00000000004d5530	brk	#0x1
00000000004d5534	b	0x4d5538
00000000004d5538	mov	x20, x0
00000000004d553c	ldr	x0, [x19]
00000000004d5540	cbz	x0, 0x4d554c
00000000004d5544	str	x0, [x19, #0x8]
00000000004d5548	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004d554c	mov	x0, x20
00000000004d5550	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `SequenceGraph::GetNeighborNodes(SequenceGraph::Node const&) const`

- **符号原名**：`__ZNK13SequenceGraph16GetNeighborNodesERKNS_4NodeE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：76 行

```asm
00000000004d29b8	sub	sp, sp, #0x90
00000000004d29bc	stp	x26, x25, [sp, #0x40]
00000000004d29c0	stp	x24, x23, [sp, #0x50]
00000000004d29c4	stp	x22, x21, [sp, #0x60]
00000000004d29c8	stp	x20, x19, [sp, #0x70]
00000000004d29cc	stp	x29, x30, [sp, #0x80]
00000000004d29d0	add	x29, sp, #0x80
00000000004d29d4	mov	x20, x1
00000000004d29d8	mov	x21, x0
00000000004d29dc	mov	x19, x8
00000000004d29e0	str	xzr, [x8, #0x10]
00000000004d29e4	str	xzr, [x8, #0x8]!
00000000004d29e8	str	x8, [x19]
00000000004d29ec	add	x8, sp, #0x28
00000000004d29f0	bl	__ZNK13SequenceGraph15GetEdgesForNodeERKNS_4NodeE
00000000004d29f4	ldp	x22, x24, [sp, #0x28]
00000000004d29f8	cmp	x22, x24
00000000004d29fc	b.eq	0x4d2a74
00000000004d2a00	ldr	x1, [x22]
00000000004d2a04	add	x8, sp, #0x10
00000000004d2a08	mov	x0, x21
00000000004d2a0c	bl	__ZNK13SequenceGraph15GetNodesForEdgeERKNS_4EdgeE
00000000004d2a10	ldp	x23, x25, [sp, #0x10]
00000000004d2a14	cmp	x23, x25
00000000004d2a18	b.eq	0x4d2a54
00000000004d2a1c	ldr	x8, [x23]
00000000004d2a20	str	x8, [sp, #0x8]
00000000004d2a24	ldr	x0, [x20, #0x8]
00000000004d2a28	ldr	x1, [x8, #0x8]
00000000004d2a2c	bl	__ZN12_GLOBAL__N_119AreAtomsSameMonomerERK6CDAtomS2_
00000000004d2a30	tbnz	w0, #0x0, 0x4d2a44
00000000004d2a34	add	x1, sp, #0x8
00000000004d2a38	add	x2, sp, #0x8
00000000004d2a3c	mov	x0, x19
00000000004d2a40	bl	__ZNSt3__16__treeIPKN13SequenceGraph4NodeENS_4lessIS4_EENS_9allocatorIS4_EEE25__emplace_unique_key_argsIS4_JRKS4_EEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
00000000004d2a44	add	x23, x23, #0x8
00000000004d2a48	cmp	x23, x25
00000000004d2a4c	b.ne	0x4d2a1c
00000000004d2a50	ldr	x23, [sp, #0x10]
00000000004d2a54	cbz	x23, 0x4d2a64
00000000004d2a58	str	x23, [sp, #0x18]
00000000004d2a5c	mov	x0, x23
00000000004d2a60	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004d2a64	add	x22, x22, #0x8
00000000004d2a68	cmp	x22, x24
00000000004d2a6c	b.ne	0x4d2a00
00000000004d2a70	ldr	x22, [sp, #0x28]
00000000004d2a74	cbz	x22, 0x4d2a84
00000000004d2a78	str	x22, [sp, #0x30]
00000000004d2a7c	mov	x0, x22
00000000004d2a80	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004d2a84	ldp	x29, x30, [sp, #0x80]
00000000004d2a88	ldp	x20, x19, [sp, #0x70]
00000000004d2a8c	ldp	x22, x21, [sp, #0x60]
00000000004d2a90	ldp	x24, x23, [sp, #0x50]
00000000004d2a94	ldp	x26, x25, [sp, #0x40]
00000000004d2a98	add	sp, sp, #0x90
00000000004d2a9c	ret
00000000004d2aa0	mov	x20, x0
00000000004d2aa4	b	0x4d2ad4
00000000004d2aa8	mov	x20, x0
00000000004d2aac	b	0x4d2ac4
00000000004d2ab0	mov	x20, x0
00000000004d2ab4	ldr	x0, [sp, #0x10]
00000000004d2ab8	cbz	x0, 0x4d2ac4
00000000004d2abc	str	x0, [sp, #0x18]
00000000004d2ac0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004d2ac4	ldr	x0, [sp, #0x28]
00000000004d2ac8	cbz	x0, 0x4d2ad4
00000000004d2acc	str	x0, [sp, #0x30]
00000000004d2ad0	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004d2ad4	ldr	x1, [x19, #0x8]
00000000004d2ad8	mov	x0, x19
00000000004d2adc	bl	__ZNSt3__16__treeIPKN13SequenceGraph4NodeENS_4lessIS4_EENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
00000000004d2ae0	mov	x0, x20
00000000004d2ae4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `SequenceGraph::GetSharedEdgeBetweenNodes(SequenceGraph::Node const&, SequenceGraph::Node const&) const`

- **符号原名**：`__ZNK13SequenceGraph25GetSharedEdgeBetweenNodesERKNS_4NodeES2_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：76 行

```asm
00000000004d4e04	sub	sp, sp, #0x70
00000000004d4e08	stp	x20, x19, [sp, #0x50]
00000000004d4e0c	stp	x29, x30, [sp, #0x60]
00000000004d4e10	add	x29, sp, #0x60
00000000004d4e14	mov	x19, x2
00000000004d4e18	mov	x20, x0
00000000004d4e1c	sub	x8, x29, #0x28
00000000004d4e20	bl	__ZNK13SequenceGraph15GetEdgesForNodeERKNS_4NodeE
00000000004d4e24	add	x8, sp, #0x20
00000000004d4e28	mov	x0, x20
00000000004d4e2c	mov	x1, x19
00000000004d4e30	bl	__ZNK13SequenceGraph15GetEdgesForNodeERKNS_4NodeE
00000000004d4e34	add	x8, sp, #0x8
00000000004d4e38	add	x8, x8, #0x8
00000000004d4e3c	stp	xzr, xzr, [sp, #0x10]
00000000004d4e40	str	x8, [sp, #0x8]
00000000004d4e44	ldp	x19, x20, [x29, #-0x28]
00000000004d4e48	cmp	x19, x20
00000000004d4e4c	b.eq	0x4d4e70
00000000004d4e50	ldr	x8, [x19]
00000000004d4e54	str	x8, [sp]
00000000004d4e58	add	x0, sp, #0x8
00000000004d4e5c	mov	x1, sp
00000000004d4e60	mov	x2, sp
00000000004d4e64	bl	__ZNSt3__16__treeIPKN13SequenceGraph4EdgeENS_4lessIS4_EENS_9allocatorIS4_EEE25__emplace_unique_key_argsIS4_JRKS4_EEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
00000000004d4e68	add	x19, x19, #0x8
00000000004d4e6c	b	0x4d4e48
00000000004d4e70	ldp	x8, x9, [sp, #0x20]
00000000004d4e74	ldr	x1, [sp, #0x10]
00000000004d4e78	cmp	x8, x9
00000000004d4e7c	b.eq	0x4d4eb4
00000000004d4e80	cbz	x1, 0x4d4eac
00000000004d4e84	ldr	x19, [x8]
00000000004d4e88	mov	x10, x1
00000000004d4e8c	ldr	x11, [x10, #0x20]
00000000004d4e90	cmp	x19, x11
00000000004d4e94	b.lo	0x4d4ea4
00000000004d4e98	cmp	x11, x19
00000000004d4e9c	b.hs	0x4d4eb8
00000000004d4ea0	add	x10, x10, #0x8
00000000004d4ea4	ldr	x10, [x10]
00000000004d4ea8	cbnz	x10, 0x4d4e8c
00000000004d4eac	add	x8, x8, #0x8
00000000004d4eb0	b	0x4d4e78
00000000004d4eb4	mov	x19, #0x0
00000000004d4eb8	add	x0, sp, #0x8
00000000004d4ebc	bl	__ZNSt3__16__treeIPKN13SequenceGraph4EdgeENS_4lessIS4_EENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
00000000004d4ec0	ldr	x0, [sp, #0x20]
00000000004d4ec4	cbz	x0, 0x4d4ed0
00000000004d4ec8	str	x0, [sp, #0x28]
00000000004d4ecc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004d4ed0	ldur	x0, [x29, #-0x28]
00000000004d4ed4	cbz	x0, 0x4d4ee0
00000000004d4ed8	stur	x0, [x29, #-0x20]
00000000004d4edc	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004d4ee0	mov	x0, x19
00000000004d4ee4	ldp	x29, x30, [sp, #0x60]
00000000004d4ee8	ldp	x20, x19, [sp, #0x50]
00000000004d4eec	add	sp, sp, #0x70
00000000004d4ef0	ret
00000000004d4ef4	mov	x19, x0
00000000004d4ef8	b	0x4d4f1c
00000000004d4efc	mov	x19, x0
00000000004d4f00	ldr	x1, [sp, #0x10]
00000000004d4f04	add	x0, sp, #0x8
00000000004d4f08	bl	__ZNSt3__16__treeIPKN13SequenceGraph4EdgeENS_4lessIS4_EENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
00000000004d4f0c	ldr	x0, [sp, #0x20]
00000000004d4f10	cbz	x0, 0x4d4f1c
00000000004d4f14	str	x0, [sp, #0x28]
00000000004d4f18	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004d4f1c	ldur	x0, [x29, #-0x28]
00000000004d4f20	cbz	x0, 0x4d4f2c
00000000004d4f24	stur	x0, [x29, #-0x20]
00000000004d4f28	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004d4f2c	mov	x0, x19
00000000004d4f30	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `SequenceGraph::SequenceGraph(SequenceGraph const&)`

- **符号原名**：`__ZN13SequenceGraphC2ERKS_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：74 行

```asm
00000000000cfc44	sub	sp, sp, #0x50
00000000000cfc48	stp	x24, x23, [sp, #0x10]
00000000000cfc4c	stp	x22, x21, [sp, #0x20]
00000000000cfc50	stp	x20, x19, [sp, #0x30]
00000000000cfc54	stp	x29, x30, [sp, #0x40]
00000000000cfc58	add	x29, sp, #0x40
00000000000cfc5c	mov	x21, x1
00000000000cfc60	mov	x19, x0
00000000000cfc64	stp	xzr, xzr, [x0, #0x8]
00000000000cfc68	str	xzr, [x0]
00000000000cfc6c	ldr	x1, [x1]
00000000000cfc70	ldr	x2, [x21, #0x8]
00000000000cfc74	sub	x8, x2, x1
00000000000cfc78	asr	x3, x8, #4
00000000000cfc7c	bl	__ZNSt3__16vectorINS_10shared_ptrIKN13SequenceGraph4NodeEEENS_9allocatorIS5_EEE16__init_with_sizeB8ue170006IPS5_SA_EEvT_T0_m
00000000000cfc80	mov	x20, x19
00000000000cfc84	str	xzr, [x20, #0x18]!
00000000000cfc88	stp	xzr, xzr, [x20, #0x8]
00000000000cfc8c	ldp	x1, x2, [x21, #0x18]
00000000000cfc90	sub	x8, x2, x1
00000000000cfc94	asr	x3, x8, #4
00000000000cfc98	mov	x0, x20
00000000000cfc9c	bl	__ZNSt3__16vectorINS_10shared_ptrIKN13SequenceGraph4EdgeEEENS_9allocatorIS5_EEE16__init_with_sizeB8ue170006IPS5_SA_EEvT_T0_m
00000000000cfca0	mov	x22, x19
00000000000cfca4	str	xzr, [x22, #0x30]!
00000000000cfca8	stp	xzr, xzr, [x22, #0x8]
00000000000cfcac	ldp	x1, x2, [x21, #0x30]
00000000000cfcb0	sub	x8, x2, x1
00000000000cfcb4	asr	x8, x8, #3
00000000000cfcb8	mov	x24, #-0x5555555555555556
00000000000cfcbc	movk	x24, #0xaaab
00000000000cfcc0	mul	x3, x8, x24
00000000000cfcc4	mov	x0, x22
00000000000cfcc8	bl	__ZNSt3__16vectorINS0_IPKN13SequenceGraph4NodeENS_9allocatorIS4_EEEENS5_IS7_EEE16__init_with_sizeB8ue170006IPS7_SB_EEvT_T0_m
00000000000cfccc	mov	x23, x19
00000000000cfcd0	str	xzr, [x23, #0x48]!
00000000000cfcd4	stp	xzr, xzr, [x23, #0x8]
00000000000cfcd8	ldp	x1, x2, [x21, #0x48]
00000000000cfcdc	sub	x8, x2, x1
00000000000cfce0	asr	x8, x8, #3
00000000000cfce4	mul	x3, x8, x24
00000000000cfce8	mov	x0, x23
00000000000cfcec	bl	__ZNSt3__16vectorINS0_IPKN13SequenceGraph4NodeENS_9allocatorIS4_EEEENS5_IS7_EEE16__init_with_sizeB8ue170006IPS7_SB_EEvT_T0_m
00000000000cfcf0	add	x0, x19, #0x60
00000000000cfcf4	add	x1, x21, #0x60
00000000000cfcf8	bl	__ZNSt3__113unordered_mapIPKN13SequenceGraph4NodeENS_3setIS4_NS_4lessIS4_EENS_9allocatorIS4_EEEENS_4hashIS4_EENS_8equal_toIS4_EENS8_INS_4pairIKS4_SA_EEEEEC2ERKSJ_
00000000000cfcfc	mov	x0, x19
00000000000cfd00	ldp	x29, x30, [sp, #0x40]
00000000000cfd04	ldp	x20, x19, [sp, #0x30]
00000000000cfd08	ldp	x22, x21, [sp, #0x20]
00000000000cfd0c	ldp	x24, x23, [sp, #0x10]
00000000000cfd10	add	sp, sp, #0x50
00000000000cfd14	ret
00000000000cfd18	mov	x21, x0
00000000000cfd1c	str	x23, [sp, #0x8]
00000000000cfd20	add	x0, sp, #0x8
00000000000cfd24	bl	__ZNSt3__16vectorINS0_IPKN13SequenceGraph4NodeENS_9allocatorIS4_EEEENS5_IS7_EEE16__destroy_vectorclB8ue170006Ev
00000000000cfd28	b	0xcfd30
00000000000cfd2c	mov	x21, x0
00000000000cfd30	str	x22, [sp, #0x8]
00000000000cfd34	add	x0, sp, #0x8
00000000000cfd38	bl	__ZNSt3__16vectorINS0_IPKN13SequenceGraph4NodeENS_9allocatorIS4_EEEENS5_IS7_EEE16__destroy_vectorclB8ue170006Ev
00000000000cfd3c	b	0xcfd44
00000000000cfd40	mov	x21, x0
00000000000cfd44	str	x20, [sp, #0x8]
00000000000cfd48	add	x0, sp, #0x8
00000000000cfd4c	bl	__ZNSt3__16vectorINS_10shared_ptrIKN13SequenceGraph4EdgeEEENS_9allocatorIS5_EEE16__destroy_vectorclB8ue170006Ev
00000000000cfd50	b	0xcfd58
00000000000cfd54	mov	x21, x0
00000000000cfd58	str	x19, [sp, #0x8]
00000000000cfd5c	add	x0, sp, #0x8
00000000000cfd60	bl	__ZNSt3__16vectorINS_10shared_ptrIKN13SequenceGraph4NodeEEENS_9allocatorIS5_EEE16__destroy_vectorclB8ue170006Ev
00000000000cfd64	mov	x0, x21
00000000000cfd68	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `SequenceGraph::GetNumEdgesOfType(std::__1::vector<SequenceGraph::Edge const*, std::__1::allocator<SequenceGraph::Edge const*>> const&, SequenceGraph::EdgeType)`

- **符号原名**：`__ZN13SequenceGraph17GetNumEdgesOfTypeERKNSt3__16vectorIPKNS_4EdgeENS0_9allocatorIS4_EEEENS_8EdgeTypeE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：73 行

```asm
00000000004d2b04	sub	sp, sp, #0x60
00000000004d2b08	stp	x22, x21, [sp, #0x30]
00000000004d2b0c	stp	x20, x19, [sp, #0x40]
00000000004d2b10	stp	x29, x30, [sp, #0x50]
00000000004d2b14	add	x29, sp, #0x50
00000000004d2b18	ldp	x8, x9, [x0]
00000000004d2b1c	cmp	x8, x9
00000000004d2b20	b.eq	0x4d2b4c
00000000004d2b24	mov	w0, #0x0
00000000004d2b28	ldr	x10, [x8]
00000000004d2b2c	cbz	x10, 0x4d2b64
00000000004d2b30	ldr	w10, [x10]
00000000004d2b34	cmp	w10, w1
00000000004d2b38	cinc	w0, w0, eq
00000000004d2b3c	add	x8, x8, #0x8
00000000004d2b40	cmp	x8, x9
00000000004d2b44	b.ne	0x4d2b28
00000000004d2b48	b	0x4d2b50
00000000004d2b4c	mov	w0, #0x0
00000000004d2b50	ldp	x29, x30, [sp, #0x50]
00000000004d2b54	ldp	x20, x19, [sp, #0x40]
00000000004d2b58	ldp	x22, x21, [sp, #0x30]
00000000004d2b5c	add	sp, sp, #0x60
00000000004d2b60	ret
00000000004d2b64	mov	w0, #0x20
00000000004d2b68	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
00000000004d2b6c	mov	x19, x0
00000000004d2b70	adrp	x1, 346 ; 0x62c000
00000000004d2b74	add	x1, x1, #0x4da ; literal pool for: "edge"
00000000004d2b78	add	x0, sp, #0x18
00000000004d2b7c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000004d2b80	adrp	x1, 360 ; 0x63a000
00000000004d2b84	add	x1, x1, #0x75c ; literal pool for: "/Users/jenkins/workspace/DSK/develop/ChemDrawMac/source/ChemDraw/DLLs/ChemDrawBase/X-Platform/SequenceGraph.cpp"
00000000004d2b88	mov	x0, sp
00000000004d2b8c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000004d2b90	mov	w21, #0x1
00000000004d2b94	add	x1, sp, #0x18
00000000004d2b98	mov	x2, sp
00000000004d2b9c	mov	x0, x19
00000000004d2ba0	mov	w3, #0x550
00000000004d2ba4	bl	0x574060 ; symbol stub for: __ZN22InternalErrorExceptionC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_i
00000000004d2ba8	mov	w21, #0x0
00000000004d2bac	adrp	x1, 424 ; 0x67a000
00000000004d2bb0	ldr	x1, [x1, #0x878] ; literal pool symbol address: __ZTI22InternalErrorException
00000000004d2bb4	adrp	x2, 423 ; 0x679000
00000000004d2bb8	ldr	x2, [x2, #0x3a0] ; literal pool symbol address: __ZN22InternalErrorExceptionD1Ev
00000000004d2bbc	mov	x0, x19
00000000004d2bc0	bl	0x575a58 ; symbol stub for: ___cxa_throw
00000000004d2bc4	brk	#0x1
00000000004d2bc8	mov	x20, x0
00000000004d2bcc	ldrsb	w8, [sp, #0x17]
00000000004d2bd0	tbz	w8, #0x1f, 0x4d2bdc
00000000004d2bd4	ldr	x0, [sp]
00000000004d2bd8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004d2bdc	ldrsb	w8, [sp, #0x2f]
00000000004d2be0	tbz	w8, #0x1f, 0x4d2bf4
00000000004d2be4	ldr	x0, [sp, #0x18]
00000000004d2be8	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004d2bec	tbnz	w21, #0x0, 0x4d2c18
00000000004d2bf0	b	0x4d2c20
00000000004d2bf4	cbnz	w21, 0x4d2c18
00000000004d2bf8	b	0x4d2c20
00000000004d2bfc	mov	x20, x0
00000000004d2c00	ldrsb	w8, [sp, #0x2f]
00000000004d2c04	tbz	w8, #0x1f, 0x4d2c18
00000000004d2c08	ldr	x0, [sp, #0x18]
00000000004d2c0c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004d2c10	b	0x4d2c18
00000000004d2c14	mov	x20, x0
00000000004d2c18	mov	x0, x19
00000000004d2c1c	bl	0x575a10 ; symbol stub for: ___cxa_free_exception
00000000004d2c20	mov	x0, x20
00000000004d2c24	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `SequenceGraph::FindPendantAlignmentJunctionForBackbone(std::__1::vector<SequenceGraph::Node const*, std::__1::allocator<SequenceGraph::Node const*>> const&) const`

- **符号原名**：`__ZNK13SequenceGraph39FindPendantAlignmentJunctionForBackboneERKNSt3__16vectorIPKNS_4NodeENS0_9allocatorIS4_EEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：71 行

```asm
00000000004d4168	sub	sp, sp, #0x50
00000000004d416c	stp	x22, x21, [sp, #0x20]
00000000004d4170	stp	x20, x19, [sp, #0x30]
00000000004d4174	stp	x29, x30, [sp, #0x40]
00000000004d4178	add	x29, sp, #0x40
00000000004d417c	mov	x2, x1
00000000004d4180	mov	x21, x0
00000000004d4184	ldr	x8, [x1, #0x8]
00000000004d4188	ldur	x1, [x8, #-0x8]
00000000004d418c	bl	__ZNK13SequenceGraph42FindClosestConnectedBranchBackboneJunctionERKNS_4NodeERKNSt3__16vectorIPS1_NS3_9allocatorIS5_EEEE
00000000004d4190	cmp	x0, #0x0
00000000004d4194	ccmp	x1, #0x0, #0x4, ne
00000000004d4198	b.eq	0x4d4260
00000000004d419c	mov	x20, x0
00000000004d41a0	mov	x19, x1
00000000004d41a4	ldr	w8, [x0]
00000000004d41a8	cmp	w8, #0x7
00000000004d41ac	ccmp	w8, #0x1, #0x4, ne
00000000004d41b0	b.ne	0x4d4268
00000000004d41b4	add	x22, sp, #0x8
00000000004d41b8	add	x8, sp, #0x8
00000000004d41bc	mov	x0, x21
00000000004d41c0	mov	x1, x20
00000000004d41c4	bl	__ZNK13SequenceGraph16GetNeighborNodesERKNS_4NodeE
00000000004d41c8	ldr	x9, [sp, #0x8]
00000000004d41cc	add	x8, x22, #0x8
00000000004d41d0	cmp	x9, x8
00000000004d41d4	b.eq	0x4d4238
00000000004d41d8	mov	w10, #0x1
00000000004d41dc	mov	w11, #0x218
00000000004d41e0	ldr	x12, [x9, #0x20]
00000000004d41e4	ldr	w12, [x12]
00000000004d41e8	cmp	w12, #0x9
00000000004d41ec	lsl	w12, w10, w12
00000000004d41f0	and	w12, w12, w11
00000000004d41f4	ccmp	w12, #0x0, #0x4, ls
00000000004d41f8	b.ne	0x4d4238
00000000004d41fc	ldr	x13, [x9, #0x8]
00000000004d4200	cbz	x13, 0x4d4214
00000000004d4204	mov	x12, x13
00000000004d4208	ldr	x13, [x13]
00000000004d420c	cbnz	x13, 0x4d4204
00000000004d4210	b	0x4d4228
00000000004d4214	ldr	x12, [x9, #0x10]
00000000004d4218	ldr	x13, [x12]
00000000004d421c	cmp	x13, x9
00000000004d4220	mov	x9, x12
00000000004d4224	b.ne	0x4d4214
00000000004d4228	mov	x9, x12
00000000004d422c	cmp	x12, x8
00000000004d4230	b.ne	0x4d41e0
00000000004d4234	b	0x4d4254
00000000004d4238	cmp	x9, x8
00000000004d423c	b.eq	0x4d4254
00000000004d4240	ldr	x20, [x9, #0x20]
00000000004d4244	ldr	x1, [sp, #0x10]
00000000004d4248	add	x0, sp, #0x8
00000000004d424c	bl	__ZNSt3__16__treeIPKN13SequenceGraph4NodeENS_4lessIS4_EENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
00000000004d4250	b	0x4d4268
00000000004d4254	ldr	x1, [sp, #0x10]
00000000004d4258	add	x0, sp, #0x8
00000000004d425c	bl	__ZNSt3__16__treeIPKN13SequenceGraph4NodeENS_4lessIS4_EENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
00000000004d4260	mov	x19, #0x0
00000000004d4264	mov	x20, #0x0
00000000004d4268	mov	x0, x20
00000000004d426c	mov	x1, x19
00000000004d4270	ldp	x29, x30, [sp, #0x40]
00000000004d4274	ldp	x20, x19, [sp, #0x30]
00000000004d4278	ldp	x22, x21, [sp, #0x20]
00000000004d427c	add	sp, sp, #0x50
00000000004d4280	ret
```

### `SequenceGraph::GetBackboneWithHydrogenBonds() const`

- **符号原名**：`__ZNK13SequenceGraph28GetBackboneWithHydrogenBondsEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：65 行

```asm
00000000004d5dfc	sub	sp, sp, #0x70
00000000004d5e00	stp	x24, x23, [sp, #0x30]
00000000004d5e04	stp	x22, x21, [sp, #0x40]
00000000004d5e08	stp	x20, x19, [sp, #0x50]
00000000004d5e0c	stp	x29, x30, [sp, #0x60]
00000000004d5e10	add	x29, sp, #0x60
00000000004d5e14	ldp	x20, x23, [x0, #0x30]
00000000004d5e18	cmp	x20, x23
00000000004d5e1c	b.eq	0x4d5ea4
00000000004d5e20	mov	x19, x0
00000000004d5e24	mov	x21, #0x0
00000000004d5e28	add	x8, sp, #0x18
00000000004d5e2c	mov	x0, x20
00000000004d5e30	bl	__ZN13SequenceGraph18GetTrimmedBackboneERKNSt3__16vectorIPKNS_4NodeENS0_9allocatorIS4_EEEE
00000000004d5e34	mov	x8, sp
00000000004d5e38	add	x1, sp, #0x18
00000000004d5e3c	mov	x0, x19
00000000004d5e40	bl	__ZNK13SequenceGraph34GetOrderedBasesFromOrderedBackboneERKNSt3__16vectorIP6CDAtomNS0_9allocatorIS3_EEEE
00000000004d5e44	mov	x0, sp
00000000004d5e48	bl	__ZN12_GLOBAL__N_135HasIntraFragmentHydrogenBondedBasesERKNSt3__16vectorIP6CDAtomNS0_9allocatorIS3_EEEE
00000000004d5e4c	mov	x22, x0
00000000004d5e50	tbz	w0, #0x0, 0x4d5e5c
00000000004d5e54	mov	x24, x20
00000000004d5e58	b	0x4d5e70
00000000004d5e5c	cbnz	x21, 0x4d5e70
00000000004d5e60	mov	x0, sp
00000000004d5e64	bl	__ZN12_GLOBAL__N_135HasInterFragmentHydrogenBondedBasesERKNSt3__16vectorIP6CDAtomNS0_9allocatorIS3_EEEE
00000000004d5e68	cmp	w0, #0x0
00000000004d5e6c	csel	x21, x20, xzr, ne
00000000004d5e70	ldr	x0, [sp]
00000000004d5e74	cbz	x0, 0x4d5e80
00000000004d5e78	str	x0, [sp, #0x8]
00000000004d5e7c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004d5e80	ldr	x0, [sp, #0x18]
00000000004d5e84	cbz	x0, 0x4d5e90
00000000004d5e88	str	x0, [sp, #0x20]
00000000004d5e8c	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004d5e90	tbnz	w22, #0x0, 0x4d5eac
00000000004d5e94	add	x20, x20, #0x18
00000000004d5e98	cmp	x20, x23
00000000004d5e9c	b.ne	0x4d5e28
00000000004d5ea0	b	0x4d5eb0
00000000004d5ea4	mov	x21, #0x0
00000000004d5ea8	b	0x4d5eb0
00000000004d5eac	mov	x21, x24
00000000004d5eb0	mov	x0, x21
00000000004d5eb4	ldp	x29, x30, [sp, #0x60]
00000000004d5eb8	ldp	x20, x19, [sp, #0x50]
00000000004d5ebc	ldp	x22, x21, [sp, #0x40]
00000000004d5ec0	ldp	x24, x23, [sp, #0x30]
00000000004d5ec4	add	sp, sp, #0x70
00000000004d5ec8	ret
00000000004d5ecc	mov	x19, x0
00000000004d5ed0	b	0x4d5ee8
00000000004d5ed4	mov	x19, x0
00000000004d5ed8	ldr	x0, [sp]
00000000004d5edc	cbz	x0, 0x4d5ee8
00000000004d5ee0	str	x0, [sp, #0x8]
00000000004d5ee4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004d5ee8	ldr	x0, [sp, #0x18]
00000000004d5eec	cbz	x0, 0x4d5ef8
00000000004d5ef0	str	x0, [sp, #0x20]
00000000004d5ef4	bl	0x5759a4 ; symbol stub for: __ZdlPv
00000000004d5ef8	mov	x0, x19
00000000004d5efc	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `SequenceGraph::AddExpandedNodes(CDAtom&, SequenceGraph::NodeType)`

- **符号原名**：`__ZN13SequenceGraph16AddExpandedNodesER6CDAtomNS_8NodeTypeE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：62 行

```asm
00000000004d25b0	sub	sp, sp, #0x50
00000000004d25b4	stp	x22, x21, [sp, #0x20]
00000000004d25b8	stp	x20, x19, [sp, #0x30]
00000000004d25bc	stp	x29, x30, [sp, #0x40]
00000000004d25c0	add	x29, sp, #0x40
00000000004d25c4	mov	x19, x2
00000000004d25c8	mov	x20, x0
00000000004d25cc	add	x21, sp, #0x8
00000000004d25d0	add	x8, sp, #0x8
00000000004d25d4	mov	x0, x1
00000000004d25d8	bl	__ZN14SequenceHelper21CollectAtomsOfMonomerER6CDAtom
00000000004d25dc	ldr	x22, [sp, #0x8]
00000000004d25e0	add	x21, x21, #0x8
00000000004d25e4	cmp	x22, x21
00000000004d25e8	b.eq	0x4d2670
00000000004d25ec	ldr	x1, [x22, #0x20]
00000000004d25f0	ldp	x8, x9, [x20]
00000000004d25f4	cmp	x8, x9
00000000004d25f8	b.eq	0x4d261c
00000000004d25fc	ldr	x10, [x8]
00000000004d2600	ldr	x10, [x10, #0x8]
00000000004d2604	cmp	x10, x1
00000000004d2608	b.eq	0x4d261c
00000000004d260c	add	x8, x8, #0x10
00000000004d2610	cmp	x8, x9
00000000004d2614	b.ne	0x4d25fc
00000000004d2618	b	0x4d262c
00000000004d261c	cmp	x8, x9
00000000004d2620	b.eq	0x4d262c
00000000004d2624	ldr	x8, [x8]
00000000004d2628	cbnz	x8, 0x4d2638
00000000004d262c	mov	x0, x20
00000000004d2630	mov	x2, x19
00000000004d2634	bl	__ZN13SequenceGraph7AddNodeER6CDAtomNS_8NodeTypeE
00000000004d2638	ldr	x9, [x22, #0x8]
00000000004d263c	cbz	x9, 0x4d2650
00000000004d2640	mov	x8, x9
00000000004d2644	ldr	x9, [x9]
00000000004d2648	cbnz	x9, 0x4d2640
00000000004d264c	b	0x4d2664
00000000004d2650	ldr	x8, [x22, #0x10]
00000000004d2654	ldr	x9, [x8]
00000000004d2658	cmp	x9, x22
00000000004d265c	mov	x22, x8
00000000004d2660	b.ne	0x4d2650
00000000004d2664	mov	x22, x8
00000000004d2668	cmp	x8, x21
00000000004d266c	b.ne	0x4d25ec
00000000004d2670	ldr	x1, [sp, #0x10]
00000000004d2674	add	x0, sp, #0x8
00000000004d2678	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000004d267c	ldp	x29, x30, [sp, #0x40]
00000000004d2680	ldp	x20, x19, [sp, #0x30]
00000000004d2684	ldp	x22, x21, [sp, #0x20]
00000000004d2688	add	sp, sp, #0x50
00000000004d268c	ret
00000000004d2690	mov	x19, x0
00000000004d2694	ldr	x1, [sp, #0x10]
00000000004d2698	add	x0, sp, #0x8
00000000004d269c	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000004d26a0	mov	x0, x19
00000000004d26a4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `SequenceGraph::HasOverlap(SequenceGraph::Node const&, SequenceGraph::Node const&) const`

- **符号原名**：`__ZNK13SequenceGraph10HasOverlapERKNS_4NodeES2_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：52 行

```asm
00000000004d5f48	sub	sp, sp, #0x90
00000000004d5f4c	stp	x20, x19, [sp, #0x70]
00000000004d5f50	stp	x29, x30, [sp, #0x80]
00000000004d5f54	add	x29, sp, #0x80
00000000004d5f58	mov	x19, x2
00000000004d5f5c	mov	x20, x0
00000000004d5f60	sub	x8, x29, #0x28
00000000004d5f64	bl	__ZNK13SequenceGraph28CollectNodeAndShrubberyAtomsERKNS_4NodeE
00000000004d5f68	add	x8, sp, #0x40
00000000004d5f6c	mov	x0, x20
00000000004d5f70	mov	x1, x19
00000000004d5f74	bl	__ZNK13SequenceGraph28CollectNodeAndShrubberyAtomsERKNS_4NodeE
00000000004d5f78	ldur	x8, [x29, #-0x18]
00000000004d5f7c	ldr	x9, [sp, #0x50]
00000000004d5f80	cmp	x8, #0x0
00000000004d5f84	ccmp	x9, #0x0, #0x4, ne
00000000004d5f88	b.ne	0x4d5f94
00000000004d5f8c	mov	w19, #0x0
00000000004d5f90	b	0x4d5fbc
00000000004d5f94	add	x8, sp, #0x20
00000000004d5f98	sub	x0, x29, #0x28
00000000004d5f9c	bl	__ZN12_GLOBAL__N_117GetAtomsInkBoundsER11CDObjectSetI6CDAtomE
00000000004d5fa0	mov	x8, sp
00000000004d5fa4	add	x0, sp, #0x40
00000000004d5fa8	bl	__ZN12_GLOBAL__N_117GetAtomsInkBoundsER11CDObjectSetI6CDAtomE
00000000004d5fac	add	x0, sp, #0x20
00000000004d5fb0	mov	x1, sp
00000000004d5fb4	bl	__ZN2cs12RectTemplateIdE12IntersectionERKS1_
00000000004d5fb8	mov	x19, x0
00000000004d5fbc	ldr	x1, [sp, #0x48]
00000000004d5fc0	add	x0, sp, #0x40
00000000004d5fc4	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000004d5fc8	ldur	x1, [x29, #-0x20]
00000000004d5fcc	sub	x0, x29, #0x28
00000000004d5fd0	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000004d5fd4	mov	x0, x19
00000000004d5fd8	ldp	x29, x30, [sp, #0x80]
00000000004d5fdc	ldp	x20, x19, [sp, #0x70]
00000000004d5fe0	add	sp, sp, #0x90
00000000004d5fe4	ret
00000000004d5fe8	b	0x4d5fec
00000000004d5fec	mov	x19, x0
00000000004d5ff0	ldr	x1, [sp, #0x48]
00000000004d5ff4	add	x0, sp, #0x40
00000000004d5ff8	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000004d5ffc	b	0x4d6004
00000000004d6000	mov	x19, x0
00000000004d6004	ldur	x1, [x29, #-0x20]
00000000004d6008	sub	x0, x29, #0x28
00000000004d600c	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000004d6010	mov	x0, x19
00000000004d6014	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `SequenceGraph::DFSBackbone(SequenceGraph::Node const&, std::__1::set<SequenceGraph::Node const*, std::__1::less<SequenceGraph::Node const*>, std::__1::allocator<SequenceGraph::Node const*>>&, std::__1::vector<SequenceGraph::Node const*, std::__1::allocator<SequenceGraph::Node const*>>&) const`

- **符号原名**：`__ZNK13SequenceGraph11DFSBackboneERKNS_4NodeERNSt3__13setIPS1_NS3_4lessIS5_EENS3_9allocatorIS5_EEEERNS3_6vectorIS5_S9_EE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：49 行

```asm
00000000004d3248	sub	sp, sp, #0x60
00000000004d324c	stp	x22, x21, [sp, #0x30]
00000000004d3250	stp	x20, x19, [sp, #0x40]
00000000004d3254	stp	x29, x30, [sp, #0x50]
00000000004d3258	add	x29, sp, #0x50
00000000004d325c	mov	x19, x3
00000000004d3260	mov	x20, x2
00000000004d3264	mov	x21, x1
00000000004d3268	mov	x22, x0
00000000004d326c	adrp	x8, 423 ; 0x67a000
00000000004d3270	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
00000000004d3274	ldr	x8, [x8]
00000000004d3278	str	x8, [sp, #0x28]
00000000004d327c	adrp	x8, 183 ; 0x58a000
00000000004d3280	ldr	d0, [x8, #0xda8]
00000000004d3284	str	d0, [sp, #0x20]
00000000004d3288	add	x0, sp, #0x8
00000000004d328c	add	x1, sp, #0x20
00000000004d3290	mov	x3, sp
00000000004d3294	mov	w2, #0x2
00000000004d3298	bl	__ZNSt3__13setIN13SequenceGraph8EdgeTypeENS_4lessIS2_EENS_9allocatorIS2_EEEC2B8ue170006ESt16initializer_listIS2_ERKS4_
00000000004d329c	add	x4, sp, #0x8
00000000004d32a0	mov	x0, x22
00000000004d32a4	mov	x1, x21
00000000004d32a8	mov	x2, x20
00000000004d32ac	mov	x3, x19
00000000004d32b0	mov	w5, #0x1
00000000004d32b4	bl	__ZNK13SequenceGraph9DFSCustomERKNS_4NodeERNSt3__13setIPS1_NS3_4lessIS5_EENS3_9allocatorIS5_EEEERNS3_6vectorIS5_S9_EERNS4_INS_8EdgeTypeENS6_ISF_EENS8_ISF_EEEEb
00000000004d32b8	ldr	x1, [sp, #0x10]
00000000004d32bc	add	x0, sp, #0x8
00000000004d32c0	bl	__ZNSt3__16__treeIN13SequenceGraph8EdgeTypeENS_4lessIS2_EENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000004d32c4	ldr	x8, [sp, #0x28]
00000000004d32c8	adrp	x9, 423 ; 0x67a000
00000000004d32cc	ldr	x9, [x9, #0xd70] ; literal pool symbol address: ___stack_chk_guard
00000000004d32d0	ldr	x9, [x9]
00000000004d32d4	cmp	x9, x8
00000000004d32d8	b.ne	0x4d32f0
00000000004d32dc	ldp	x29, x30, [sp, #0x50]
00000000004d32e0	ldp	x20, x19, [sp, #0x40]
00000000004d32e4	ldp	x22, x21, [sp, #0x30]
00000000004d32e8	add	sp, sp, #0x60
00000000004d32ec	ret
00000000004d32f0	bl	0x575ac4 ; symbol stub for: ___stack_chk_fail
00000000004d32f4	mov	x19, x0
00000000004d32f8	ldr	x1, [sp, #0x10]
00000000004d32fc	add	x0, sp, #0x8
00000000004d3300	bl	__ZNSt3__16__treeIN13SequenceGraph8EdgeTypeENS_4lessIS2_EENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000004d3304	mov	x0, x19
00000000004d3308	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `SequenceGraph::AddEdge(CDBond&, SequenceGraph::EdgeType)`

- **符号原名**：`__ZN13SequenceGraph7AddEdgeER6CDBondNS_8EdgeTypeE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：44 行

```asm
00000000004d2760	sub	sp, sp, #0x40
00000000004d2764	stp	x22, x21, [sp, #0x10]
00000000004d2768	stp	x20, x19, [sp, #0x20]
00000000004d276c	stp	x29, x30, [sp, #0x30]
00000000004d2770	add	x29, sp, #0x30
00000000004d2774	mov	x19, x2
00000000004d2778	mov	x20, x1
00000000004d277c	add	x21, x0, #0x18
00000000004d2780	mov	w0, #0x28
00000000004d2784	bl	0x5759bc ; symbol stub for: __Znwm
00000000004d2788	str	xzr, [x0, #0x10]
00000000004d278c	adrp	x8, 475 ; 0x6ad000
00000000004d2790	add	x8, x8, #0xe80
00000000004d2794	add	x8, x8, #0x10
00000000004d2798	stp	x8, xzr, [x0]
00000000004d279c	str	x20, [x0, #0x20]
00000000004d27a0	str	x0, [sp, #0x8]
00000000004d27a4	str	w19, [x0, #0x18]!
00000000004d27a8	str	x0, [sp]
00000000004d27ac	mov	x1, sp
00000000004d27b0	mov	x0, x21
00000000004d27b4	bl	__ZNSt3__16vectorINS_10shared_ptrIKN13SequenceGraph4EdgeEEENS_9allocatorIS5_EEE12emplace_backIJNS1_IS3_EEEEERS5_DpOT_
00000000004d27b8	ldr	x19, [sp, #0x8]
00000000004d27bc	cbz	x19, 0x4d27e8
00000000004d27c0	add	x8, x19, #0x8
00000000004d27c4	mov	x9, #-0x1
00000000004d27c8	ldaddal	x9, x8, [x8]
00000000004d27cc	cbnz	x8, 0x4d27e8
00000000004d27d0	ldr	x8, [x19]
00000000004d27d4	ldr	x8, [x8, #0x10]
00000000004d27d8	mov	x0, x19
00000000004d27dc	blr	x8
00000000004d27e0	mov	x0, x19
00000000004d27e4	bl	0x575794 ; symbol stub for: __ZNSt3__119__shared_weak_count14__release_weakEv
00000000004d27e8	ldp	x29, x30, [sp, #0x30]
00000000004d27ec	ldp	x20, x19, [sp, #0x20]
00000000004d27f0	ldp	x22, x21, [sp, #0x10]
00000000004d27f4	add	sp, sp, #0x40
00000000004d27f8	ret
00000000004d27fc	mov	x19, x0
00000000004d2800	mov	x0, sp
00000000004d2804	bl	__ZNSt3__110shared_ptrIN13SequenceGraph4EdgeEED2B8ue170006Ev
00000000004d2808	mov	x0, x19
00000000004d280c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `SequenceGraph::SequenceGraph(CDObjectSet<CDObject> const&)`

- **符号原名**：`__ZN13SequenceGraphC2ERK11CDObjectSetI8CDObjectE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：42 行

```asm
00000000004d1558	sub	sp, sp, #0x50
00000000004d155c	stp	x24, x23, [sp, #0x10]
00000000004d1560	stp	x22, x21, [sp, #0x20]
00000000004d1564	stp	x20, x19, [sp, #0x30]
00000000004d1568	stp	x29, x30, [sp, #0x40]
00000000004d156c	add	x29, sp, #0x40
00000000004d1570	mov	x19, x0
00000000004d1574	movi.2d	v0, #0000000000000000
00000000004d1578	stp	q0, q0, [x0, #0x60]
00000000004d157c	stp	q0, q0, [x0, #0x40]
00000000004d1580	stp	q0, q0, [x0, #0x20]
00000000004d1584	stp	q0, q0, [x0]
00000000004d1588	mov	w8, #0x3f800000
00000000004d158c	str	w8, [x0, #0x80]
00000000004d1590	bl	__ZN13SequenceGraph5BuildERK11CDObjectSetI8CDObjectE
00000000004d1594	mov	x0, x19
00000000004d1598	ldp	x29, x30, [sp, #0x40]
00000000004d159c	ldp	x20, x19, [sp, #0x30]
00000000004d15a0	ldp	x22, x21, [sp, #0x20]
00000000004d15a4	ldp	x24, x23, [sp, #0x10]
00000000004d15a8	add	sp, sp, #0x50
00000000004d15ac	ret
00000000004d15b0	mov	x20, x0
00000000004d15b4	add	x0, x19, #0x60
00000000004d15b8	add	x21, x19, #0x48
00000000004d15bc	add	x22, x19, #0x30
00000000004d15c0	add	x23, x19, #0x18
00000000004d15c4	bl	__ZNSt3__112__hash_tableINS_17__hash_value_typeIPKN13SequenceGraph4NodeENS_3setIS5_NS_4lessIS5_EENS_9allocatorIS5_EEEEEENS_22__unordered_map_hasherIS5_SC_NS_4hashIS5_EENS_8equal_toIS5_EELb1EEENS_21__unordered_map_equalIS5_SC_SH_SF_Lb1EEENS9_ISC_EEED2Ev
00000000004d15c8	str	x21, [sp, #0x8]
00000000004d15cc	add	x0, sp, #0x8
00000000004d15d0	bl	__ZNSt3__16vectorINS0_IPKN13SequenceGraph4NodeENS_9allocatorIS4_EEEENS5_IS7_EEE16__destroy_vectorclB8ue170006Ev
00000000004d15d4	str	x22, [sp, #0x8]
00000000004d15d8	add	x0, sp, #0x8
00000000004d15dc	bl	__ZNSt3__16vectorINS0_IPKN13SequenceGraph4NodeENS_9allocatorIS4_EEEENS5_IS7_EEE16__destroy_vectorclB8ue170006Ev
00000000004d15e0	str	x23, [sp, #0x8]
00000000004d15e4	add	x0, sp, #0x8
00000000004d15e8	bl	__ZNSt3__16vectorINS_10shared_ptrIKN13SequenceGraph4EdgeEEENS_9allocatorIS5_EEE16__destroy_vectorclB8ue170006Ev
00000000004d15ec	str	x19, [sp, #0x8]
00000000004d15f0	add	x0, sp, #0x8
00000000004d15f4	bl	__ZNSt3__16vectorINS_10shared_ptrIKN13SequenceGraph4NodeEEENS_9allocatorIS5_EEE16__destroy_vectorclB8ue170006Ev
00000000004d15f8	mov	x0, x20
00000000004d15fc	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `SequenceGraph::Build(CDObjectSet<CDObject> const&)`

- **符号原名**：`__ZN13SequenceGraph5BuildERK11CDObjectSetI8CDObjectE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：37 行

```asm
00000000004d1600	stp	x22, x21, [sp, #-0x30]!
00000000004d1604	stp	x20, x19, [sp, #0x10]
00000000004d1608	stp	x29, x30, [sp, #0x20]
00000000004d160c	add	x29, sp, #0x20
00000000004d1610	mov	x20, x1
00000000004d1614	mov	x19, x0
00000000004d1618	ldp	x21, x0, [x0]
00000000004d161c	cmp	x21, x0
00000000004d1620	b.eq	0x4d1638
00000000004d1624	sub	x0, x0, #0x10
00000000004d1628	bl	__ZNSt3__110shared_ptrIKN13SequenceGraph4NodeEED2B8ue170006Ev
00000000004d162c	cmp	x0, x21
00000000004d1630	b.ne	0x4d1624
00000000004d1634	str	x21, [x19, #0x8]
00000000004d1638	ldp	x21, x0, [x19, #0x18]
00000000004d163c	cmp	x21, x0
00000000004d1640	b.eq	0x4d1658
00000000004d1644	sub	x0, x0, #0x10
00000000004d1648	bl	__ZNSt3__110shared_ptrIKN13SequenceGraph4EdgeEED2B8ue170006Ev
00000000004d164c	cmp	x0, x21
00000000004d1650	b.ne	0x4d1644
00000000004d1654	str	x21, [x19, #0x20]
00000000004d1658	mov	x0, x19
00000000004d165c	mov	x1, x20
00000000004d1660	bl	__ZN13SequenceGraph10BuildNodesERK11CDObjectSetI8CDObjectE
00000000004d1664	mov	x0, x19
00000000004d1668	mov	x1, x20
00000000004d166c	bl	__ZN13SequenceGraph10BuildEdgesERK11CDObjectSetI8CDObjectE
00000000004d1670	mov	x0, x19
00000000004d1674	bl	__ZN13SequenceGraph21BuildOrderedBackbonesEv
00000000004d1678	mov	x0, x19
00000000004d167c	bl	__ZN13SequenceGraph22BuildUnorderedBranchesEv
00000000004d1680	mov	x0, x19
00000000004d1684	ldp	x29, x30, [sp, #0x20]
00000000004d1688	ldp	x20, x19, [sp, #0x10]
00000000004d168c	ldp	x22, x21, [sp], #0x30
00000000004d1690	b	__ZN13SequenceGraph38BuildBranchNodeBackboneNodeJunctionMapEv
```

### `SequenceGraph::DFSBranch(SequenceGraph::Node const&, std::__1::set<SequenceGraph::Node const*, std::__1::less<SequenceGraph::Node const*>, std::__1::allocator<SequenceGraph::Node const*>>&, std::__1::vector<SequenceGraph::Node const*, std::__1::allocator<SequenceGraph::Node const*>>&) const`

- **符号原名**：`__ZNK13SequenceGraph9DFSBranchERKNS_4NodeERNSt3__13setIPS1_NS3_4lessIS5_EENS3_9allocatorIS5_EEEERNS3_6vectorIS5_S9_EE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：37 行

```asm
00000000004d34c0	sub	sp, sp, #0x50
00000000004d34c4	stp	x22, x21, [sp, #0x20]
00000000004d34c8	stp	x20, x19, [sp, #0x30]
00000000004d34cc	stp	x29, x30, [sp, #0x40]
00000000004d34d0	add	x29, sp, #0x40
00000000004d34d4	mov	x19, x3
00000000004d34d8	mov	x20, x2
00000000004d34dc	mov	x21, x1
00000000004d34e0	mov	x22, x0
00000000004d34e4	mov	w8, #0x2
00000000004d34e8	str	w8, [sp, #0x4]
00000000004d34ec	add	x0, sp, #0x8
00000000004d34f0	add	x1, sp, #0x4
00000000004d34f4	mov	x3, sp
00000000004d34f8	mov	w2, #0x1
00000000004d34fc	bl	__ZNSt3__13setIN13SequenceGraph8EdgeTypeENS_4lessIS2_EENS_9allocatorIS2_EEEC2B8ue170006ESt16initializer_listIS2_ERKS4_
00000000004d3500	add	x4, sp, #0x8
00000000004d3504	mov	x0, x22
00000000004d3508	mov	x1, x21
00000000004d350c	mov	x2, x20
00000000004d3510	mov	x3, x19
00000000004d3514	mov	w5, #0x0
00000000004d3518	bl	__ZNK13SequenceGraph9DFSCustomERKNS_4NodeERNSt3__13setIPS1_NS3_4lessIS5_EENS3_9allocatorIS5_EEEERNS3_6vectorIS5_S9_EERNS4_INS_8EdgeTypeENS6_ISF_EENS8_ISF_EEEEb
00000000004d351c	ldr	x1, [sp, #0x10]
00000000004d3520	add	x0, sp, #0x8
00000000004d3524	bl	__ZNSt3__16__treeIN13SequenceGraph8EdgeTypeENS_4lessIS2_EENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000004d3528	ldp	x29, x30, [sp, #0x40]
00000000004d352c	ldp	x20, x19, [sp, #0x30]
00000000004d3530	ldp	x22, x21, [sp, #0x20]
00000000004d3534	add	sp, sp, #0x50
00000000004d3538	ret
00000000004d353c	mov	x19, x0
00000000004d3540	ldr	x1, [sp, #0x10]
00000000004d3544	add	x0, sp, #0x8
00000000004d3548	bl	__ZNSt3__16__treeIN13SequenceGraph8EdgeTypeENS_4lessIS2_EENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000004d354c	mov	x0, x19
00000000004d3550	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `SequenceGraph::AddNode(CDAtom&, SequenceGraph::NodeType)`

- **符号原名**：`__ZN13SequenceGraph7AddNodeER6CDAtomNS_8NodeTypeE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：34 行

```asm
00000000004d26a8	sub	sp, sp, #0x40
00000000004d26ac	stp	x20, x19, [sp, #0x20]
00000000004d26b0	stp	x29, x30, [sp, #0x30]
00000000004d26b4	add	x29, sp, #0x30
00000000004d26b8	mov	x19, x0
00000000004d26bc	str	w2, [sp, #0x14]
00000000004d26c0	mov	x8, sp
00000000004d26c4	add	x0, sp, #0x18
00000000004d26c8	add	x2, sp, #0x14
00000000004d26cc	bl	__ZNSt3__115allocate_sharedB8ue170006IN13SequenceGraph4NodeENS_9allocatorIS2_EEJR6CDAtomRNS1_8NodeTypeEEvEENS_10shared_ptrIT_EERKT0_DpOT1_
00000000004d26d0	mov	x1, sp
00000000004d26d4	mov	x0, x19
00000000004d26d8	bl	__ZNSt3__16vectorINS_10shared_ptrIKN13SequenceGraph4NodeEEENS_9allocatorIS5_EEE12emplace_backIJNS1_IS3_EEEEERS5_DpOT_
00000000004d26dc	ldr	x19, [sp, #0x8]
00000000004d26e0	cbz	x19, 0x4d270c
00000000004d26e4	add	x8, x19, #0x8
00000000004d26e8	mov	x9, #-0x1
00000000004d26ec	ldaddal	x9, x8, [x8]
00000000004d26f0	cbnz	x8, 0x4d270c
00000000004d26f4	ldr	x8, [x19]
00000000004d26f8	ldr	x8, [x8, #0x10]
00000000004d26fc	mov	x0, x19
00000000004d2700	blr	x8
00000000004d2704	mov	x0, x19
00000000004d2708	bl	0x575794 ; symbol stub for: __ZNSt3__119__shared_weak_count14__release_weakEv
00000000004d270c	ldp	x29, x30, [sp, #0x30]
00000000004d2710	ldp	x20, x19, [sp, #0x20]
00000000004d2714	add	sp, sp, #0x40
00000000004d2718	ret
00000000004d271c	mov	x19, x0
00000000004d2720	mov	x0, sp
00000000004d2724	bl	__ZNSt3__110shared_ptrIN13SequenceGraph4NodeEED2B8ue170006Ev
00000000004d2728	mov	x0, x19
00000000004d272c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `SequenceGraph::GetBackboneJunctionsFromBranch(SequenceGraph::Node const&) const`

- **符号原名**：`__ZNK13SequenceGraph30GetBackboneJunctionsFromBranchERKNS_4NodeE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：34 行

```asm
00000000004d40e0	sub	sp, sp, #0x40
00000000004d40e4	stp	x22, x21, [sp, #0x10]
00000000004d40e8	stp	x20, x19, [sp, #0x20]
00000000004d40ec	stp	x29, x30, [sp, #0x30]
00000000004d40f0	add	x29, sp, #0x30
00000000004d40f4	mov	x21, x1
00000000004d40f8	mov	x19, x8
00000000004d40fc	add	x20, x0, #0x60
00000000004d4100	str	x1, [sp, #0x8]
00000000004d4104	add	x1, sp, #0x8
00000000004d4108	mov	x0, x20
00000000004d410c	bl	__ZNKSt3__112__hash_tableINS_17__hash_value_typeIPKN13SequenceGraph4NodeENS_3setIS5_NS_4lessIS5_EENS_9allocatorIS5_EEEEEENS_22__unordered_map_hasherIS5_SC_NS_4hashIS5_EENS_8equal_toIS5_EELb1EEENS_21__unordered_map_equalIS5_SC_SH_SF_Lb1EEENS9_ISC_EEE4findIS5_EENS_21__hash_const_iteratorIPNS_11__hash_nodeISC_PvEEEERKT_
00000000004d4110	cbz	x0, 0x4d4138
00000000004d4114	str	x21, [sp, #0x8]
00000000004d4118	add	x1, sp, #0x8
00000000004d411c	mov	x0, x20
00000000004d4120	bl	__ZNKSt3__112__hash_tableINS_17__hash_value_typeIPKN13SequenceGraph4NodeENS_3setIS5_NS_4lessIS5_EENS_9allocatorIS5_EEEEEENS_22__unordered_map_hasherIS5_SC_NS_4hashIS5_EENS_8equal_toIS5_EELb1EEENS_21__unordered_map_equalIS5_SC_SH_SF_Lb1EEENS9_ISC_EEE4findIS5_EENS_21__hash_const_iteratorIPNS_11__hash_nodeISC_PvEEEERKT_
00000000004d4124	cbz	x0, 0x4d415c
00000000004d4128	add	x1, x0, #0x18
00000000004d412c	mov	x0, x19
00000000004d4130	bl	__ZNSt3__13setIPKN13SequenceGraph4NodeENS_4lessIS4_EENS_9allocatorIS4_EEEC2B8ue170006ERKS9_
00000000004d4134	b	0x4d4148
00000000004d4138	str	xzr, [x19, #0x10]
00000000004d413c	mov	x8, x19
00000000004d4140	str	xzr, [x8, #0x8]!
00000000004d4144	str	x8, [x19]
00000000004d4148	ldp	x29, x30, [sp, #0x30]
00000000004d414c	ldp	x20, x19, [sp, #0x20]
00000000004d4150	ldp	x22, x21, [sp, #0x10]
00000000004d4154	add	sp, sp, #0x40
00000000004d4158	ret
00000000004d415c	adrp	x0, 358 ; 0x63a000
00000000004d4160	add	x0, x0, #0x7db ; literal pool for: "unordered_map::at: key not found"
00000000004d4164	bl	__ZNSt3__120__throw_out_of_rangeB8ue170006EPKc
```

### `SequenceGraph::~SequenceGraph()`

- **符号原名**：`__ZN13SequenceGraphD1Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：27 行

```asm
00000000000a6c40	sub	sp, sp, #0x30
00000000000a6c44	stp	x20, x19, [sp, #0x10]
00000000000a6c48	stp	x29, x30, [sp, #0x20]
00000000000a6c4c	add	x29, sp, #0x20
00000000000a6c50	mov	x19, x0
00000000000a6c54	add	x0, x0, #0x60
00000000000a6c58	bl	__ZNSt3__112__hash_tableINS_17__hash_value_typeIPKN13SequenceGraph4NodeENS_3setIS5_NS_4lessIS5_EENS_9allocatorIS5_EEEEEENS_22__unordered_map_hasherIS5_SC_NS_4hashIS5_EENS_8equal_toIS5_EELb1EEENS_21__unordered_map_equalIS5_SC_SH_SF_Lb1EEENS9_ISC_EEED2Ev
00000000000a6c5c	add	x8, x19, #0x48
00000000000a6c60	str	x8, [sp, #0x8]
00000000000a6c64	add	x0, sp, #0x8
00000000000a6c68	bl	__ZNSt3__16vectorINS0_IPKN13SequenceGraph4NodeENS_9allocatorIS4_EEEENS5_IS7_EEE16__destroy_vectorclB8ue170006Ev
00000000000a6c6c	add	x8, x19, #0x30
00000000000a6c70	str	x8, [sp, #0x8]
00000000000a6c74	add	x0, sp, #0x8
00000000000a6c78	bl	__ZNSt3__16vectorINS0_IPKN13SequenceGraph4NodeENS_9allocatorIS4_EEEENS5_IS7_EEE16__destroy_vectorclB8ue170006Ev
00000000000a6c7c	add	x8, x19, #0x18
00000000000a6c80	str	x8, [sp, #0x8]
00000000000a6c84	add	x0, sp, #0x8
00000000000a6c88	bl	__ZNSt3__16vectorINS_10shared_ptrIKN13SequenceGraph4EdgeEEENS_9allocatorIS5_EEE16__destroy_vectorclB8ue170006Ev
00000000000a6c8c	str	x19, [sp, #0x8]
00000000000a6c90	add	x0, sp, #0x8
00000000000a6c94	bl	__ZNSt3__16vectorINS_10shared_ptrIKN13SequenceGraph4NodeEEENS_9allocatorIS5_EEE16__destroy_vectorclB8ue170006Ev
00000000000a6c98	mov	x0, x19
00000000000a6c9c	ldp	x29, x30, [sp, #0x20]
00000000000a6ca0	ldp	x20, x19, [sp, #0x10]
00000000000a6ca4	add	sp, sp, #0x30
00000000000a6ca8	ret
```

### `SequenceGraph::IsInterFragmentHydrogenBond(CDBond const&)`

- **符号原名**：`__ZN13SequenceGraph27IsInterFragmentHydrogenBondERK6CDBond`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：20 行

```asm
00000000004d4f9c	stp	x22, x21, [sp, #-0x30]!
00000000004d4fa0	stp	x20, x19, [sp, #0x10]
00000000004d4fa4	stp	x29, x30, [sp, #0x20]
00000000004d4fa8	add	x29, sp, #0x20
00000000004d4fac	mov	x19, x0
00000000004d4fb0	ldr	x0, [x0, #0xf0]
00000000004d4fb4	bl	__ZNK8CDObject11GetFragmentEv
00000000004d4fb8	mov	x20, x0
00000000004d4fbc	ldr	x0, [x19, #0xf8]
00000000004d4fc0	bl	__ZNK8CDObject11GetFragmentEv
00000000004d4fc4	mov	x21, x0
00000000004d4fc8	mov	x0, x19
00000000004d4fcc	bl	__ZNK6CDBond14IsHydrogenBondEv
00000000004d4fd0	cmp	x20, x21
00000000004d4fd4	cset	w8, ne
00000000004d4fd8	and	w0, w0, w8
00000000004d4fdc	ldp	x29, x30, [sp, #0x20]
00000000004d4fe0	ldp	x20, x19, [sp, #0x10]
00000000004d4fe4	ldp	x22, x21, [sp], #0x30
00000000004d4fe8	ret
```

### `SequenceGraph::IsIntraFragmentHydrogenBond(CDBond const&)`

- **符号原名**：`__ZN13SequenceGraph27IsIntraFragmentHydrogenBondERK6CDBond`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：20 行

```asm
00000000004d4fec	stp	x22, x21, [sp, #-0x30]!
00000000004d4ff0	stp	x20, x19, [sp, #0x10]
00000000004d4ff4	stp	x29, x30, [sp, #0x20]
00000000004d4ff8	add	x29, sp, #0x20
00000000004d4ffc	mov	x19, x0
00000000004d5000	ldr	x0, [x0, #0xf0]
00000000004d5004	bl	__ZNK8CDObject11GetFragmentEv
00000000004d5008	mov	x20, x0
00000000004d500c	ldr	x0, [x19, #0xf8]
00000000004d5010	bl	__ZNK8CDObject11GetFragmentEv
00000000004d5014	mov	x21, x0
00000000004d5018	mov	x0, x19
00000000004d501c	bl	__ZNK6CDBond14IsHydrogenBondEv
00000000004d5020	cmp	x20, x21
00000000004d5024	cset	w8, eq
00000000004d5028	and	w0, w0, w8
00000000004d502c	ldp	x29, x30, [sp, #0x20]
00000000004d5030	ldp	x20, x19, [sp, #0x10]
00000000004d5034	ldp	x22, x21, [sp], #0x30
00000000004d5038	ret
```

