# 类反汇编规范：`SequenceHelper`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：20

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `SequenceHelper::CheckResidueAttachPoint(CDAtom*, int, CDBond**, CDAtom**)` | 22 | Medium |
| `SequenceHelper::FindTerminalAtoms(CDObjectSet<CDAtom>&, CDObjectSet<CDBond> const&, std::__1::vector<CDObjectSet<CDObject>, std::__1::allocator<CDObjectSet<CDObject>>> const&)` | 141 | Complex |
| `SequenceHelper::CollectAtomsOfMonomer(CDAtom&)` | 30 | Medium |
| `SequenceHelper::FindPrimaryAtomForMonomer(CDAtom&)` | 32 | Medium |
| `SequenceHelper::GetMonomerPosition(CDAtom const&)` | 30 | Medium |
| `SequenceHelper::GetBoundsOfExpandedResidue(CDAtom const&)` | 157 | Complex |
| `SequenceHelper::GetObjectsInResidue(std::__1::vector<CDAtom*, std::__1::allocator<CDAtom*>> const&, CDAtom*, CDObjectSet<CDObject>&)` | 326 | Complex |
| `SequenceHelper::AddObjectsInResidue(std::__1::vector<CDObjectSet<CDObject>, std::__1::allocator<CDObjectSet<CDObject>>>&, CDAtom*, CDObjectSet<CDObject>&, CDObjectSet<CDAtom> const&)` | 61 | Complex |
| `SequenceHelper::GetOrderedSequenceTermini(CDObjectSet<CDAtom>&)` | 477 | Complex |
| `SequenceHelper::FindTermini(CDObjectSet<CDObject> const&)` | 512 | Complex |
| `SequenceHelper::FindShortestPathBetweenTermini(CDObjectSet<CDObject> const&, CDObjectSet<CDAtom>*, std::__1::vector<CDAtom*, std::__1::allocator<CDAtom*>>&, std::__1::vector<CDBond*, std::__1::allocator<CDBond*>>&)` | 36 | Complex |
| `SequenceHelper::GetMinTerm(std::__1::vector<CDAtom*, std::__1::allocator<CDAtom*>> const&)` | 29 | Medium |
| `SequenceHelper::GetDisconnectedSequenceSections(CDObjectSet<CDObject> const&, std::__1::vector<CDObjectSet<CDObject>, std::__1::allocator<CDObjectSet<CDObject>>>&)` | 130 | Complex |
| `SequenceHelper::GetBackboneAtomsAndBonds(CDObjectSet<CDBond> const&, CDObjectSet<CDObject> const&, std::__1::vector<CDAtom*, std::__1::allocator<CDAtom*>>&, std::__1::vector<CDBond*, std::__1::allocator<CDBond*>>&)` | 179 | Complex |
| `SequenceHelper::GetObjectsInResidueAndShrubbery(std::__1::vector<CDAtom*, std::__1::allocator<CDAtom*>> const&, CDAtom&)` | 133 | Complex |
| `SequenceHelper::GetBackboneAtomsWithinResidue(std::__1::vector<CDAtom*, std::__1::allocator<CDAtom*>> const&, CDObjectSet<CDObject> const&, CDObjectSet<CDAtom>&, std::__1::vector<CDAtom*, std::__1::allocator<CDAtom*>>&)` | 143 | Complex |
| `SequenceHelper::UpdateFragmentBounds(CDFragment*)` | 112 | Complex |
| `SequenceHelper::CalcPositionAndUpdateBond(CDAtom const&, CDAtom const&, CDBond&, double const*)` | 88 | Complex |
| `SequenceHelper::GetBridgedBonds(CDObjectSet<CDObject> const&)` | 63 | Complex |
| `SequenceHelper::GetSequenceGraphs(std::__1::vector<CDFragment*, std::__1::allocator<CDFragment*>> const&)` | 35 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `SequenceHelper::FindTermini(CDObjectSet<CDObject> const&)`

- **符号原名**：`__ZN14SequenceHelper11FindTerminiERK11CDObjectSetI8CDObjectE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：512 行

```asm
000000000047f614	sub	sp, sp, #0x110
000000000047f618	stp	x28, x27, [sp, #0xb0]
000000000047f61c	stp	x26, x25, [sp, #0xc0]
000000000047f620	stp	x24, x23, [sp, #0xd0]
000000000047f624	stp	x22, x21, [sp, #0xe0]
000000000047f628	stp	x20, x19, [sp, #0xf0]
000000000047f62c	stp	x29, x30, [sp, #0x100]
000000000047f630	add	x29, sp, #0x100
000000000047f634	mov	x21, x0
000000000047f638	mov	x19, x8
000000000047f63c	stp	xzr, xzr, [x29, #-0x68]
000000000047f640	stur	xzr, [x29, #-0x58]
000000000047f644	add	x8, sp, #0x80
000000000047f648	add	x8, x8, #0x8
000000000047f64c	stp	xzr, xzr, [sp, #0x88]
000000000047f650	stp	xzr, x8, [sp, #0x78]
000000000047f654	add	x8, sp, #0x68
000000000047f658	add	x8, x8, #0x8
000000000047f65c	stp	x8, xzr, [sp, #0x68]
000000000047f660	add	x8, sp, #0x50
000000000047f664	add	x8, x8, #0x8
000000000047f668	stp	xzr, xzr, [sp, #0x58]
000000000047f66c	stp	xzr, x8, [sp, #0x48]
000000000047f670	add	x8, sp, #0x38
000000000047f674	add	x8, x8, #0x8
000000000047f678	stp	x8, xzr, [sp, #0x38]
000000000047f67c	ldr	x26, [x21], #0x8
000000000047f680	cmp	x26, x21
000000000047f684	b.eq	0x47f8a0
000000000047f688	sub	x8, x29, #0x68
000000000047f68c	add	x20, x8, #0x10
000000000047f690	add	x8, sp, #0x20
000000000047f694	add	x25, x8, #0x8
000000000047f698	adrp	x22, 532 ; 0x693000
000000000047f69c	add	x22, x22, #0x818
000000000047f6a0	adrp	x23, 534 ; 0x695000
000000000047f6a4	add	x23, x23, #0xa68
000000000047f6a8	ldr	x0, [x26, #0x20]
000000000047f6ac	cbz	x0, 0x47f7bc
000000000047f6b0	mov	x1, x22
000000000047f6b4	mov	x2, x23
000000000047f6b8	mov	x3, #0x0
000000000047f6bc	bl	0x575a64 ; symbol stub for: ___dynamic_cast
000000000047f6c0	cbz	x0, 0x47f7bc
000000000047f6c4	mov	x24, x0
000000000047f6c8	str	x0, [sp, #0x20]
000000000047f6cc	add	x0, sp, #0x68
000000000047f6d0	add	x1, sp, #0x20
000000000047f6d4	add	x2, sp, #0x20
000000000047f6d8	bl	__ZNSt3__16__treeIP8CDObject6CDlessNS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000047f6dc	ldr	w8, [x24, #0x138]
000000000047f6e0	cmp	w8, #0x9
000000000047f6e4	b.ne	0x47f778
000000000047f6e8	mov	x0, x24
000000000047f6ec	bl	__ZNK6CDAtom18GetExpandedResidueEv
000000000047f6f0	cbz	x0, 0x47f7a8
000000000047f6f4	add	x1, x0, #0x10
000000000047f6f8	add	x0, sp, #0x20
000000000047f6fc	bl	__ZNSt3__13setIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEEC2B8ue170006ERKS7_
000000000047f700	mov	x0, x24
000000000047f704	bl	__ZNK6CDAtom16GetChemicalBondsEv
000000000047f708	ldp	x9, x8, [x0]
000000000047f70c	sub	x8, x8, x9
000000000047f710	cmp	x8, #0x8
000000000047f714	b.ne	0x47f79c
000000000047f718	mov	x0, x24
000000000047f71c	bl	__ZNK6CDAtom16GetChemicalBondsEv
000000000047f720	ldr	x8, [x0]
000000000047f724	ldr	x27, [x8]
000000000047f728	ldr	x8, [x27, #0xf0]
000000000047f72c	str	x8, [sp, #0x8]
000000000047f730	cbz	x8, 0x47f79c
000000000047f734	add	x0, sp, #0x20
000000000047f738	add	x1, sp, #0x8
000000000047f73c	bl	__ZNKSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE4findIPKS1_EENS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEERKT_
000000000047f740	cmp	x25, x0
000000000047f744	b.eq	0x47f79c
000000000047f748	ldr	x8, [x27, #0xf8]
000000000047f74c	str	x8, [sp, #0x8]
000000000047f750	cbz	x8, 0x47f79c
000000000047f754	add	x0, sp, #0x20
000000000047f758	add	x1, sp, #0x8
000000000047f75c	bl	__ZNKSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE4findIPKS1_EENS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEERKT_
000000000047f760	cmp	x25, x0
000000000047f764	b.eq	0x47f79c
000000000047f768	ldr	x1, [sp, #0x28]
000000000047f76c	add	x0, sp, #0x20
000000000047f770	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000047f774	b	0x47f7bc
000000000047f778	mov	x0, x24
000000000047f77c	bl	__ZNK6CDAtom10IsTerminusEv
000000000047f780	cbz	w0, 0x47f7f8
000000000047f784	str	x24, [sp, #0x20]
000000000047f788	add	x0, sp, #0x50
000000000047f78c	add	x1, sp, #0x20
000000000047f790	add	x2, sp, #0x20
000000000047f794	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000047f798	b	0x47f7bc
000000000047f79c	ldr	x1, [sp, #0x28]
000000000047f7a0	add	x0, sp, #0x20
000000000047f7a4	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000047f7a8	str	x24, [sp, #0x20]
000000000047f7ac	add	x0, sp, #0x38
000000000047f7b0	add	x1, sp, #0x20
000000000047f7b4	add	x2, sp, #0x20
000000000047f7b8	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000047f7bc	ldr	x9, [x26, #0x8]
000000000047f7c0	cbz	x9, 0x47f7d4
000000000047f7c4	mov	x8, x9
000000000047f7c8	ldr	x9, [x9]
000000000047f7cc	cbnz	x9, 0x47f7c4
000000000047f7d0	b	0x47f7e8
000000000047f7d4	ldr	x8, [x26, #0x10]
000000000047f7d8	ldr	x9, [x8]
000000000047f7dc	cmp	x9, x26
000000000047f7e0	mov	x26, x8
000000000047f7e4	b.ne	0x47f7d4
000000000047f7e8	mov	x26, x8
000000000047f7ec	cmp	x8, x21
000000000047f7f0	b.ne	0x47f6a8
000000000047f7f4	b	0x47f8c8
000000000047f7f8	mov	x0, x24
000000000047f7fc	bl	__ZNK6CDAtom16GetChemicalBondsEv
000000000047f800	ldr	x27, [x0]
000000000047f804	mov	x0, x24
000000000047f808	bl	__ZNK6CDAtom16GetChemicalBondsEv
000000000047f80c	ldr	x8, [x0, #0x8]
000000000047f810	cmp	x27, x8
000000000047f814	b.eq	0x47f7bc
000000000047f818	ldr	x0, [x27]
000000000047f81c	bl	__ZNK6CDBond21HasCyclicConnectivityEv
000000000047f820	ldr	x1, [x27]
000000000047f824	cbnz	w0, 0x47f854
000000000047f828	mov	x0, x1
000000000047f82c	bl	__ZNK6CDBond22HasBridgedConnectivityEv
000000000047f830	cbz	w0, 0x47f84c
000000000047f834	ldr	x8, [x27]
000000000047f838	str	x8, [sp, #0x20]
000000000047f83c	add	x0, sp, #0x80
000000000047f840	add	x1, sp, #0x20
000000000047f844	add	x2, sp, #0x20
000000000047f848	bl	__ZNSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000047f84c	add	x27, x27, #0x8
000000000047f850	b	0x47f804
000000000047f854	ldp	x22, x21, [x1, #0xf0]
000000000047f858	mov	x0, x22
000000000047f85c	bl	__ZNK6CDAtom30GetInternalAtomForExternalBondEPK6CDBond
000000000047f860	mov	x23, x0
000000000047f864	ldr	x1, [x27]
000000000047f868	mov	x0, x21
000000000047f86c	bl	__ZNK6CDAtom30GetInternalAtomForExternalBondEPK6CDBond
000000000047f870	cbz	x23, 0x47f8a8
000000000047f874	mov	x0, x23
000000000047f878	mov	w1, #0x7
000000000047f87c	mov	w2, #0x1
000000000047f880	bl	__ZNK6CDAtom9IsElementEib
000000000047f884	cbz	w0, 0x47f8a8
000000000047f888	ldp	x8, x9, [x29, #-0x60]
000000000047f88c	cmp	x8, x9
000000000047f890	b.eq	0x47fb7c
000000000047f894	str	x22, [x8], #0x8
000000000047f898	stur	x8, [x29, #-0x60]
000000000047f89c	b	0x47fc08
000000000047f8a0	mov	x8, #0x0
000000000047f8a4	b	0x47f8d4
000000000047f8a8	ldr	x8, [x27]
000000000047f8ac	ldr	x21, [x8, #0xf8]
000000000047f8b0	ldp	x8, x9, [x29, #-0x60]
000000000047f8b4	cmp	x8, x9
000000000047f8b8	b.hs	0x47fa48
000000000047f8bc	str	x21, [x8], #0x8
000000000047f8c0	stur	x8, [x29, #-0x60]
000000000047f8c4	b	0x47faec
000000000047f8c8	ldr	x8, [sp, #0x48]
000000000047f8cc	cmp	x8, #0x2
000000000047f8d0	b.eq	0x47f8e4
000000000047f8d4	cmp	x8, #0x3
000000000047f8d8	b.lo	0x47f8fc
000000000047f8dc	ldr	x8, [sp, #0x90]
000000000047f8e0	cbnz	x8, 0x47f8fc
000000000047f8e4	ldr	x8, [sp, #0x60]
000000000047f8e8	cbnz	x8, 0x47f8fc
000000000047f8ec	add	x0, sp, #0x38
000000000047f8f0	mov	x8, x19
000000000047f8f4	bl	__ZN14SequenceHelper25GetOrderedSequenceTerminiER11CDObjectSetI6CDAtomE
000000000047f8f8	b	0x47fcc0
000000000047f8fc	add	x0, sp, #0x50
000000000047f900	add	x1, sp, #0x38
000000000047f904	bl	__ZN5CDSetI6CDAtom16CDInstanceIDLessIS0_EE5UnionERKS3_
000000000047f908	ldr	x8, [sp, #0x60]
000000000047f90c	cmp	x8, #0x1
000000000047f910	b.hi	0x47fa20
000000000047f914	stp	xzr, xzr, [sp, #0x20]
000000000047f918	str	xzr, [sp, #0x30]
000000000047f91c	ldr	x8, [sp, #0x78]
000000000047f920	cbz	x8, 0x47f9f4
000000000047f924	add	x8, sp, #0x8
000000000047f928	add	x23, x8, #0x8
000000000047f92c	adrp	x20, 532 ; 0x693000
000000000047f930	add	x20, x20, #0x818
000000000047f934	adrp	x21, 534 ; 0x695000
000000000047f938	add	x21, x21, #0xa68
000000000047f93c	ldr	x8, [sp, #0x68]
000000000047f940	ldr	x0, [x8, #0x20]
000000000047f944	cbz	x0, 0x47f960
000000000047f948	mov	x1, x20
000000000047f94c	mov	x2, x21
000000000047f950	mov	x3, #0x0
000000000047f954	bl	0x575a64 ; symbol stub for: ___dynamic_cast
000000000047f958	mov	x22, x0
000000000047f95c	b	0x47f964
000000000047f960	mov	x22, #0x0
000000000047f964	str	x22, [sp, #0x8]
000000000047f968	add	x0, sp, #0x68
000000000047f96c	add	x1, sp, #0x8
000000000047f970	bl	__ZNSt3__16__treeIP8CDObject6CDlessNS_9allocatorIS2_EEE14__erase_uniqueIS2_EEmRKT_
000000000047f974	stp	xzr, xzr, [x23]
000000000047f978	str	x23, [sp, #0x8]
000000000047f97c	add	x0, sp, #0x20
000000000047f980	add	x2, sp, #0x8
000000000047f984	add	x3, sp, #0x38
000000000047f988	mov	x1, x22
000000000047f98c	bl	__ZN14SequenceHelper19AddObjectsInResidueERNSt3__16vectorI11CDObjectSetI8CDObjectENS0_9allocatorIS4_EEEEP6CDAtomRS4_RKS2_IS9_E
000000000047f990	ldr	x22, [sp, #0x8]
000000000047f994	cmp	x22, x23
000000000047f998	b.eq	0x47f9e0
000000000047f99c	add	x1, x22, #0x20
000000000047f9a0	add	x0, sp, #0x68
000000000047f9a4	bl	__ZNSt3__16__treeIP8CDObject6CDlessNS_9allocatorIS2_EEE14__erase_uniqueIS2_EEmRKT_
000000000047f9a8	ldr	x9, [x22, #0x8]
000000000047f9ac	cbz	x9, 0x47f9c0
000000000047f9b0	mov	x8, x9
000000000047f9b4	ldr	x9, [x9]
000000000047f9b8	cbnz	x9, 0x47f9b0
000000000047f9bc	b	0x47f9d4
000000000047f9c0	ldr	x8, [x22, #0x10]
000000000047f9c4	ldr	x9, [x8]
000000000047f9c8	cmp	x9, x22
000000000047f9cc	mov	x22, x8
000000000047f9d0	b.ne	0x47f9c0
000000000047f9d4	mov	x22, x8
000000000047f9d8	cmp	x8, x23
000000000047f9dc	b.ne	0x47f99c
000000000047f9e0	ldr	x1, [sp, #0x10]
000000000047f9e4	add	x0, sp, #0x8
000000000047f9e8	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000047f9ec	ldr	x8, [sp, #0x78]
000000000047f9f0	cbnz	x8, 0x47f93c
000000000047f9f4	add	x20, sp, #0x20
000000000047f9f8	add	x0, sp, #0x50
; ... (truncated 262 instructions)
```

### `SequenceHelper::GetOrderedSequenceTermini(CDObjectSet<CDAtom>&)`

- **符号原名**：`__ZN14SequenceHelper25GetOrderedSequenceTerminiER11CDObjectSetI6CDAtomE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：477 行

```asm
000000000047eea0	sub	sp, sp, #0xf0
000000000047eea4	stp	x28, x27, [sp, #0x90]
000000000047eea8	stp	x26, x25, [sp, #0xa0]
000000000047eeac	stp	x24, x23, [sp, #0xb0]
000000000047eeb0	stp	x22, x21, [sp, #0xc0]
000000000047eeb4	stp	x20, x19, [sp, #0xd0]
000000000047eeb8	stp	x29, x30, [sp, #0xe0]
000000000047eebc	add	x29, sp, #0xe0
000000000047eec0	mov	x20, x0
000000000047eec4	mov	x19, x8
000000000047eec8	stp	xzr, xzr, [x8]
000000000047eecc	str	xzr, [x8, #0x10]
000000000047eed0	mov	x0, x8
000000000047eed4	mov	w1, #0x2
000000000047eed8	bl	__ZNSt3__16vectorIP6CDAtomNS_9allocatorIS2_EEE6resizeEm
000000000047eedc	sub	x8, x29, #0x68
000000000047eee0	stp	xzr, xzr, [x29, #-0x60]
000000000047eee4	add	x23, x8, #0x8
000000000047eee8	stur	x23, [x29, #-0x68]
000000000047eeec	add	x8, sp, #0x60
000000000047eef0	add	x24, x8, #0x8
000000000047eef4	stp	xzr, xzr, [sp, #0x68]
000000000047eef8	stp	xzr, x24, [sp, #0x58]
000000000047eefc	add	x8, sp, #0x48
000000000047ef00	add	x8, x8, #0x8
000000000047ef04	stp	x8, xzr, [sp, #0x48]
000000000047ef08	add	x8, sp, #0x30
000000000047ef0c	add	x8, x8, #0x8
000000000047ef10	stp	xzr, xzr, [sp, #0x38]
000000000047ef14	str	x8, [sp, #0x30]
000000000047ef18	mov	x25, x20
000000000047ef1c	ldr	x27, [x25], #0x8
000000000047ef20	cmp	x27, x25
000000000047ef24	b.eq	0x47f324
000000000047ef28	mov	w28, #0x2733
000000000047ef2c	mov	x26, x27
000000000047ef30	ldr	x0, [x26, #0x20]!
000000000047ef34	bl	__ZNK6CDAtom13IsHELMMonomerEv
000000000047ef38	mov	x8, x0
000000000047ef3c	ldr	x0, [x26]
000000000047ef40	cbz	w8, 0x47ef94
000000000047ef44	bl	__ZNK6CDAtom17IsBackboneMonomerEv
000000000047ef48	cbz	w0, 0x47ef5c
000000000047ef4c	ldr	x0, [x26]
000000000047ef50	mov	w1, #0x1
000000000047ef54	bl	__ZNK6CDAtom30GetExternalBondByAttachmentNumEj
000000000047ef58	cbz	x0, 0x47f0d8
000000000047ef5c	ldr	x0, [x26]
000000000047ef60	bl	__ZNK6CDAtom17IsBackboneMonomerEv
000000000047ef64	cbz	w0, 0x47f2bc
000000000047ef68	ldr	x0, [x26]
000000000047ef6c	mov	w1, #0x2
000000000047ef70	bl	__ZNK6CDAtom30GetExternalBondByAttachmentNumEj
000000000047ef74	cbnz	x0, 0x47f2bc
000000000047ef78	ldr	x8, [x26]
000000000047ef7c	str	x8, [sp, #0x18]
000000000047ef80	add	x0, sp, #0x60
000000000047ef84	add	x1, sp, #0x18
000000000047ef88	add	x2, sp, #0x18
000000000047ef8c	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000047ef90	b	0x47f2bc
000000000047ef94	bl	__ZNK6CDAtom21GetBondToAdjacentHeadEv
000000000047ef98	mov	x8, x0
000000000047ef9c	ldr	x0, [x26]
000000000047efa0	cbz	x8, 0x47f040
000000000047efa4	ldp	x9, x8, [x8, #0xf0]
000000000047efa8	cmp	x8, x0
000000000047efac	csel	x10, x9, xzr, eq
000000000047efb0	cmp	x9, x0
000000000047efb4	csel	x21, x8, x10, eq
000000000047efb8	mov	x0, x21
000000000047efbc	mov	w1, #0x2
000000000047efc0	bl	__ZNK6CDAtom30GetExternalBondByAttachmentNumEj
000000000047efc4	cbz	x0, 0x47eff8
000000000047efc8	ldp	x8, x9, [x0, #0xf0]
000000000047efcc	cmp	x9, x21
000000000047efd0	csel	x10, x8, xzr, eq
000000000047efd4	cmp	x8, x21
000000000047efd8	csel	x22, x9, x10, eq
000000000047efdc	cbz	x22, 0x47eff8
000000000047efe0	mov	x0, x22
000000000047efe4	bl	__ZNK6CDAtom10IsTerminusEv
000000000047efe8	cbz	w0, 0x47eff8
000000000047efec	ldr	x8, [x26]
000000000047eff0	cmp	x22, x8
000000000047eff4	b.eq	0x47f290
000000000047eff8	mov	x0, x21
000000000047effc	bl	__ZNK6CDAtom19IsInExpandedPeptideEv
000000000047f000	tbnz	w0, #0x0, 0x47f010
000000000047f004	mov	x0, x21
000000000047f008	bl	__ZNK6CDAtom9IsPeptideEv
000000000047f00c	cbz	w0, 0x47f074
000000000047f010	ldr	x0, [x26]
000000000047f014	mov	w1, #0x1
000000000047f018	mov	w2, #0x1
000000000047f01c	bl	__ZNK6CDAtom9IsElementEib
000000000047f020	cbz	w0, 0x47f074
000000000047f024	ldr	x8, [x26]
000000000047f028	str	x8, [sp, #0x18]
000000000047f02c	sub	x0, x29, #0x68
000000000047f030	add	x1, sp, #0x18
000000000047f034	add	x2, sp, #0x18
000000000047f038	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000047f03c	b	0x47f1cc
000000000047f040	bl	__ZNK6CDAtom21GetBondToAdjacentTailEv
000000000047f044	mov	x21, x0
000000000047f048	ldr	x0, [x26]
000000000047f04c	bl	__ZNK6CDAtom9IsLabeledEv
000000000047f050	cbz	w0, 0x47f128
000000000047f054	ldr	x8, [x26]
000000000047f058	ldr	x10, [x8, #0xf8]
000000000047f05c	add	x9, x10, #0xf0
000000000047f060	ldrsb	w11, [x10, #0x107]
000000000047f064	tbnz	w11, #0x1f, 0x47f0f4
000000000047f068	cmp	w11, #0x2
000000000047f06c	b.eq	0x47f104
000000000047f070	b	0x47f128
000000000047f074	mov	x0, x21
000000000047f078	bl	__ZNK6CDAtom22IsInExpandedNucleotideEv
000000000047f07c	tbnz	w0, #0x0, 0x47f08c
000000000047f080	mov	x0, x21
000000000047f084	bl	__ZNK6CDAtom12IsNucleotideEv
000000000047f088	cbz	w0, 0x47f0bc
000000000047f08c	ldr	x0, [x26]
000000000047f090	mov	w1, #0x8
000000000047f094	mov	w2, #0x1
000000000047f098	bl	__ZNK6CDAtom9IsElementEib
000000000047f09c	cbz	w0, 0x47f0bc
000000000047f0a0	ldr	x8, [x26]
000000000047f0a4	str	x8, [sp, #0x18]
000000000047f0a8	sub	x0, x29, #0x68
000000000047f0ac	add	x1, sp, #0x18
000000000047f0b0	add	x2, sp, #0x18
000000000047f0b4	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000047f0b8	b	0x47f1cc
000000000047f0bc	ldr	x8, [x26]
000000000047f0c0	str	x8, [sp, #0x18]
000000000047f0c4	add	x0, sp, #0x48
000000000047f0c8	add	x1, sp, #0x18
000000000047f0cc	add	x2, sp, #0x18
000000000047f0d0	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000047f0d4	b	0x47f1cc
000000000047f0d8	ldr	x8, [x26]
000000000047f0dc	str	x8, [sp, #0x18]
000000000047f0e0	sub	x0, x29, #0x68
000000000047f0e4	add	x1, sp, #0x18
000000000047f0e8	add	x2, sp, #0x18
000000000047f0ec	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000047f0f0	b	0x47f2bc
000000000047f0f4	ldr	x10, [x10, #0xf8]
000000000047f0f8	cmp	x10, #0x2
000000000047f0fc	b.ne	0x47f128
000000000047f100	ldr	x9, [x9]
000000000047f104	ldrh	w9, [x9]
000000000047f108	mov	w10, #0x2735
000000000047f10c	cmp	w9, w10
000000000047f110	b.ne	0x47f128
000000000047f114	str	x8, [sp, #0x18]
000000000047f118	sub	x0, x29, #0x68
000000000047f11c	add	x1, sp, #0x18
000000000047f120	add	x2, sp, #0x18
000000000047f124	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000047f128	cbz	x21, 0x47f1cc
000000000047f12c	ldr	x8, [x26]
000000000047f130	ldp	x9, x10, [x21, #0xf0]
000000000047f134	cmp	x10, x8
000000000047f138	csel	x11, x9, xzr, eq
000000000047f13c	cmp	x9, x8
000000000047f140	csel	x21, x10, x11, eq
000000000047f144	mov	x0, x21
000000000047f148	mov	w1, #0x1
000000000047f14c	bl	__ZNK6CDAtom30GetExternalBondByAttachmentNumEj
000000000047f150	cbz	x0, 0x47f184
000000000047f154	ldp	x8, x9, [x0, #0xf0]
000000000047f158	cmp	x9, x21
000000000047f15c	csel	x10, x8, xzr, eq
000000000047f160	cmp	x8, x21
000000000047f164	csel	x22, x9, x10, eq
000000000047f168	cbz	x22, 0x47f184
000000000047f16c	mov	x0, x22
000000000047f170	bl	__ZNK6CDAtom10IsTerminusEv
000000000047f174	cbz	w0, 0x47f184
000000000047f178	ldr	x8, [x26]
000000000047f17c	cmp	x22, x8
000000000047f180	b.eq	0x47f2a8
000000000047f184	mov	x0, x21
000000000047f188	bl	__ZNK6CDAtom19IsInExpandedPeptideEv
000000000047f18c	tbnz	w0, #0x0, 0x47f19c
000000000047f190	mov	x0, x21
000000000047f194	bl	__ZNK6CDAtom9IsPeptideEv
000000000047f198	cbz	w0, 0x47f1f8
000000000047f19c	ldr	x0, [x26]
000000000047f1a0	mov	w1, #0x8
000000000047f1a4	mov	w2, #0x1
000000000047f1a8	bl	__ZNK6CDAtom9IsElementEib
000000000047f1ac	cbz	w0, 0x47f1f8
000000000047f1b0	ldr	x8, [x26]
000000000047f1b4	str	x8, [sp, #0x18]
000000000047f1b8	add	x0, sp, #0x60
000000000047f1bc	add	x1, sp, #0x18
000000000047f1c0	add	x2, sp, #0x18
000000000047f1c4	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000047f1c8	b	0x47f2bc
000000000047f1cc	ldr	x0, [x26]
000000000047f1d0	bl	__ZNK6CDAtom9IsLabeledEv
000000000047f1d4	cbz	w0, 0x47f2bc
000000000047f1d8	ldr	x8, [x26]
000000000047f1dc	ldr	x10, [x8, #0xf8]
000000000047f1e0	add	x9, x10, #0xf0
000000000047f1e4	ldrsb	w11, [x10, #0x107]
000000000047f1e8	tbnz	w11, #0x1f, 0x47f240
000000000047f1ec	cmp	w11, #0x2
000000000047f1f0	b.eq	0x47f250
000000000047f1f4	b	0x47f2bc
000000000047f1f8	mov	x0, x21
000000000047f1fc	bl	__ZNK6CDAtom22IsInExpandedNucleotideEv
000000000047f200	tbnz	w0, #0x0, 0x47f210
000000000047f204	mov	x0, x21
000000000047f208	bl	__ZNK6CDAtom12IsNucleotideEv
000000000047f20c	cbz	w0, 0x47f274
000000000047f210	ldr	x0, [x26]
000000000047f214	mov	w1, #0x1
000000000047f218	mov	w2, #0x1
000000000047f21c	bl	__ZNK6CDAtom9IsElementEib
000000000047f220	cbz	w0, 0x47f274
000000000047f224	ldr	x8, [x26]
000000000047f228	str	x8, [sp, #0x18]
000000000047f22c	add	x0, sp, #0x60
000000000047f230	add	x1, sp, #0x18
000000000047f234	add	x2, sp, #0x18
000000000047f238	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000047f23c	b	0x47f2bc
000000000047f240	ldr	x10, [x10, #0xf8]
000000000047f244	cmp	x10, #0x2
000000000047f248	b.ne	0x47f2bc
000000000047f24c	ldr	x9, [x9]
000000000047f250	ldrh	w9, [x9]
000000000047f254	cmp	w9, w28
000000000047f258	b.ne	0x47f2bc
000000000047f25c	str	x8, [sp, #0x18]
000000000047f260	add	x0, sp, #0x60
000000000047f264	add	x1, sp, #0x18
000000000047f268	add	x2, sp, #0x18
000000000047f26c	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000047f270	b	0x47f2bc
000000000047f274	ldr	x8, [x26]
000000000047f278	str	x8, [sp, #0x18]
000000000047f27c	add	x0, sp, #0x30
000000000047f280	add	x1, sp, #0x18
000000000047f284	add	x2, sp, #0x18
; ... (truncated 227 instructions)
```

### `SequenceHelper::GetObjectsInResidue(std::__1::vector<CDAtom*, std::__1::allocator<CDAtom*>> const&, CDAtom*, CDObjectSet<CDObject>&)`

- **符号原名**：`__ZN14SequenceHelper19GetObjectsInResidueERKNSt3__16vectorIP6CDAtomNS0_9allocatorIS3_EEEES3_R11CDObjectSetI8CDObjectE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：326 行

```asm
000000000047e894	sub	sp, sp, #0xb0
000000000047e898	stp	x28, x27, [sp, #0x50]
000000000047e89c	stp	x26, x25, [sp, #0x60]
000000000047e8a0	stp	x24, x23, [sp, #0x70]
000000000047e8a4	stp	x22, x21, [sp, #0x80]
000000000047e8a8	stp	x20, x19, [sp, #0x90]
000000000047e8ac	stp	x29, x30, [sp, #0xa0]
000000000047e8b0	add	x29, sp, #0xa0
000000000047e8b4	mov	x19, x2
000000000047e8b8	mov	x21, x1
000000000047e8bc	str	x0, [sp, #0x10]
000000000047e8c0	mov	x0, x1
000000000047e8c4	bl	__ZNK6CDAtom16GetChemicalBondsEv
000000000047e8c8	ldp	x9, x8, [x0]
000000000047e8cc	sub	x8, x8, x9
000000000047e8d0	cmp	x8, #0x10
000000000047e8d4	b.ne	0x47e8e4
000000000047e8d8	mov	x0, x21
000000000047e8dc	bl	__ZNK6CDAtom9IsResidueEv
000000000047e8e0	cbnz	w0, 0x47e908
000000000047e8e4	mov	x0, x21
000000000047e8e8	bl	__ZNK6CDAtom16GetChemicalBondsEv
000000000047e8ec	ldp	x9, x8, [x0]
000000000047e8f0	sub	x8, x8, x9
000000000047e8f4	cmp	x8, #0x8
000000000047e8f8	b.ne	0x47e920
000000000047e8fc	mov	x0, x21
000000000047e900	bl	__ZNK6CDAtom10IsTerminusEv
000000000047e904	cbz	w0, 0x47e920
000000000047e908	str	x21, [sp, #0x30]
000000000047e90c	add	x1, sp, #0x30
000000000047e910	add	x2, sp, #0x30
000000000047e914	mov	x0, x19
000000000047e918	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000047e91c	b	0x47ed30
000000000047e920	str	x21, [sp, #0x30]
000000000047e924	add	x20, sp, #0x30
000000000047e928	add	x1, sp, #0x30
000000000047e92c	add	x2, sp, #0x30
000000000047e930	mov	x0, x19
000000000047e934	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000047e938	add	x8, x20, #0x8
000000000047e93c	stp	xzr, xzr, [sp, #0x38]
000000000047e940	str	x8, [sp, #0x30]
000000000047e944	mov	x0, x21
000000000047e948	bl	__ZNK6CDAtom18GetExpandedResidueEv
000000000047e94c	str	x21, [sp, #0x8]
000000000047e950	cbz	x0, 0x47e990
000000000047e954	add	x1, x0, #0x10
000000000047e958	mov	x0, x19
000000000047e95c	bl	0x57367c ; symbol stub for: __ZN11CDObjectSetI8CDObjectE5UnionERKS1_
000000000047e960	ldr	x8, [sp, #0x10]
000000000047e964	ldp	x22, x20, [x8]
000000000047e968	ldr	x8, [sp, #0x30]
000000000047e96c	add	x9, sp, #0x30
000000000047e970	stp	x9, x8, [sp, #0x18]
000000000047e974	cmp	x22, x20
000000000047e978	b.eq	0x47ea14
000000000047e97c	add	x0, sp, #0x18
000000000047e980	mov	x1, x22
000000000047e984	bl	__ZNSt3__115insert_iteratorINS_3setIP6CDAtom16CDInstanceIDLessIS2_ENS_9allocatorIS3_EEEEEaSB8ue170006ERKS3_
000000000047e988	add	x22, x22, #0x8
000000000047e98c	b	0x47e974
000000000047e990	ldr	w8, [x21, #0x138]
000000000047e994	cmp	w8, #0x5
000000000047e998	b.lt	0x47e9cc
000000000047e99c	ldr	x8, [sp, #0x10]
000000000047e9a0	ldp	x22, x20, [x8]
000000000047e9a4	ldr	x8, [sp, #0x30]
000000000047e9a8	add	x9, sp, #0x30
000000000047e9ac	stp	x9, x8, [sp, #0x18]
000000000047e9b0	cmp	x22, x20
000000000047e9b4	b.eq	0x47e9cc
000000000047e9b8	add	x0, sp, #0x18
000000000047e9bc	mov	x1, x22
000000000047e9c0	bl	__ZNSt3__115insert_iteratorINS_3setIP6CDAtom16CDInstanceIDLessIS2_ENS_9allocatorIS3_EEEEEaSB8ue170006ERKS3_
000000000047e9c4	add	x22, x22, #0x8
000000000047e9c8	b	0x47e9b0
000000000047e9cc	ldr	x8, [sp, #0x10]
000000000047e9d0	ldp	x20, x21, [x8]
000000000047e9d4	cmp	x20, x21
000000000047e9d8	b.eq	0x47ea14
000000000047e9dc	ldr	x0, [x20]
000000000047e9e0	bl	__ZNK6CDAtom18GetExpandedResidueEv
000000000047e9e4	ldr	x8, [x20]
000000000047e9e8	cbnz	x0, 0x47e9f8
000000000047e9ec	ldr	w9, [x8, #0x138]
000000000047e9f0	cmp	w9, #0x5
000000000047e9f4	b.lt	0x47ea0c
000000000047e9f8	str	x8, [sp, #0x18]
000000000047e9fc	add	x0, sp, #0x30
000000000047ea00	add	x1, sp, #0x18
000000000047ea04	add	x2, sp, #0x18
000000000047ea08	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000047ea0c	add	x20, x20, #0x8
000000000047ea10	b	0x47e9d4
000000000047ea14	add	x8, sp, #0x18
000000000047ea18	stp	xzr, xzr, [sp, #0x20]
000000000047ea1c	add	x26, x8, #0x8
000000000047ea20	str	x26, [sp, #0x18]
000000000047ea24	add	x0, sp, #0x30
000000000047ea28	mov	x1, x19
000000000047ea2c	bl	__ZN11CDObjectSetI6CDAtomE8SubtractERKS_I8CDObjectE
000000000047ea30	mov	x27, x19
000000000047ea34	ldr	x28, [x27], #0x8
000000000047ea38	cmp	x28, x27
000000000047ea3c	b.eq	0x47eb24
000000000047ea40	adrp	x22, 533 ; 0x693000
000000000047ea44	add	x22, x22, #0x818
000000000047ea48	adrp	x23, 535 ; 0x695000
000000000047ea4c	add	x23, x23, #0xa68
000000000047ea50	ldr	x0, [x28, #0x20]
000000000047ea54	cbz	x0, 0x47eaec
000000000047ea58	mov	x1, x22
000000000047ea5c	mov	x2, x23
000000000047ea60	mov	x3, #0x0
000000000047ea64	bl	0x575a64 ; symbol stub for: ___dynamic_cast
000000000047ea68	cbz	x0, 0x47eaec
000000000047ea6c	mov	x24, x0
000000000047ea70	bl	__ZNK6CDAtom16GetChemicalBondsEv
000000000047ea74	ldp	x20, x21, [x0]
000000000047ea78	cmp	x20, x21
000000000047ea7c	b.eq	0x47eaec
000000000047ea80	ldr	x25, [x20]
000000000047ea84	cbz	x25, 0x47eae4
000000000047ea88	mov	x0, x25
000000000047ea8c	bl	__ZNK6CDBond22HasBridgedConnectivityEv
000000000047ea90	tbnz	w0, #0x0, 0x47eaa0
000000000047ea94	mov	x0, x25
000000000047ea98	bl	__ZNK6CDBond21HasCyclicConnectivityEv
000000000047ea9c	cbz	w0, 0x47eae4
000000000047eaa0	ldp	x8, x9, [x25, #0xf0]
000000000047eaa4	cmp	x9, x24
000000000047eaa8	csel	x10, x8, xzr, eq
000000000047eaac	cmp	x8, x24
000000000047eab0	csel	x25, x9, x10, eq
000000000047eab4	str	x25, [sp, #0x48]
000000000047eab8	cbz	x25, 0x47ead0
000000000047eabc	add	x1, sp, #0x48
000000000047eac0	mov	x0, x19
000000000047eac4	bl	__ZNKSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE4findIPKS1_EENS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEERKT_
000000000047eac8	cmp	x27, x0
000000000047eacc	b.ne	0x47eae4
000000000047ead0	str	x25, [sp, #0x48]
000000000047ead4	add	x0, sp, #0x30
000000000047ead8	add	x1, sp, #0x48
000000000047eadc	add	x2, sp, #0x48
000000000047eae0	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000047eae4	add	x20, x20, #0x8
000000000047eae8	b	0x47ea78
000000000047eaec	ldr	x9, [x28, #0x8]
000000000047eaf0	cbz	x9, 0x47eb04
000000000047eaf4	mov	x8, x9
000000000047eaf8	ldr	x9, [x9]
000000000047eafc	cbnz	x9, 0x47eaf4
000000000047eb00	b	0x47eb18
000000000047eb04	ldr	x8, [x28, #0x10]
000000000047eb08	ldr	x9, [x8]
000000000047eb0c	cmp	x9, x28
000000000047eb10	mov	x28, x8
000000000047eb14	b.ne	0x47eb04
000000000047eb18	mov	x28, x8
000000000047eb1c	cmp	x8, x27
000000000047eb20	b.ne	0x47ea50
000000000047eb24	ldr	x21, [sp, #0x8]
000000000047eb28	mov	x0, x21
000000000047eb2c	bl	__ZNK8CDObject11GetFragmentEv
000000000047eb30	ldr	x20, [x0, #0xf0]
000000000047eb34	add	x28, x0, #0xf8
000000000047eb38	cmp	x20, x28
000000000047eb3c	b.eq	0x47ec2c
000000000047eb40	adrp	x22, 533 ; 0x693000
000000000047eb44	add	x22, x22, #0x818
000000000047eb48	adrp	x23, 535 ; 0x695000
000000000047eb4c	add	x23, x23, #0xa68
000000000047eb50	ldr	x0, [x20, #0x20]
000000000047eb54	cbz	x0, 0x47ebf4
000000000047eb58	mov	x1, x22
000000000047eb5c	mov	x2, x23
000000000047eb60	mov	x3, #0x0
000000000047eb64	bl	0x575a64 ; symbol stub for: ___dynamic_cast
000000000047eb68	cbz	x0, 0x47ebf4
000000000047eb6c	mov	x24, x0
000000000047eb70	ldr	x8, [sp, #0x10]
000000000047eb74	ldp	x9, x8, [x8]
000000000047eb78	cmp	x9, x8
000000000047eb7c	b.eq	0x47eb98
000000000047eb80	ldr	x9, [x9]
000000000047eb84	cmp	x24, x9
000000000047eb88	b.eq	0x47eba0
000000000047eb8c	ldur	x8, [x8, #-0x8]
000000000047eb90	cmp	x24, x8
000000000047eb94	b.eq	0x47eba0
000000000047eb98	mov	w25, #0x0
000000000047eb9c	b	0x47ebac
000000000047eba0	mov	x0, x24
000000000047eba4	bl	__ZNK6CDAtom10IsTerminusEv
000000000047eba8	mov	x25, x0
000000000047ebac	str	x24, [sp, #0x48]
000000000047ebb0	add	x1, sp, #0x48
000000000047ebb4	mov	x0, x19
000000000047ebb8	bl	__ZNKSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE4findIPKS1_EENS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEERKT_
000000000047ebbc	cmp	x27, x0
000000000047ebc0	b.ne	0x47ebf4
000000000047ebc4	tbnz	w25, #0x0, 0x47ebe0
000000000047ebc8	mov	x0, x24
000000000047ebcc	bl	__ZNK6CDAtom9IsResidueEv
000000000047ebd0	tbnz	w0, #0x0, 0x47ebe0
000000000047ebd4	mov	x0, x24
000000000047ebd8	bl	__ZNK6CDAtom18GetExpandedResidueEv
000000000047ebdc	cbz	x0, 0x47ebf4
000000000047ebe0	str	x24, [sp, #0x48]
000000000047ebe4	add	x0, sp, #0x30
000000000047ebe8	add	x1, sp, #0x48
000000000047ebec	add	x2, sp, #0x48
000000000047ebf0	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000047ebf4	ldr	x9, [x20, #0x8]
000000000047ebf8	cbz	x9, 0x47ec0c
000000000047ebfc	mov	x8, x9
000000000047ec00	ldr	x9, [x9]
000000000047ec04	cbnz	x9, 0x47ebfc
000000000047ec08	b	0x47ec20
000000000047ec0c	ldr	x8, [x20, #0x10]
000000000047ec10	ldr	x9, [x8]
000000000047ec14	cmp	x9, x20
000000000047ec18	mov	x20, x8
000000000047ec1c	b.ne	0x47ec0c
000000000047ec20	mov	x20, x8
000000000047ec24	cmp	x8, x28
000000000047ec28	b.ne	0x47eb50
000000000047ec2c	add	x1, sp, #0x18
000000000047ec30	add	x2, sp, #0x30
000000000047ec34	mov	x0, x21
000000000047ec38	mov	x3, #0x0
000000000047ec3c	mov	w4, #0x1
000000000047ec40	bl	__ZNK6CDAtom19GetAtomsConnectedToEP11CDObjectSetIS_EPKS1_PKS0_I6CDBondEb
000000000047ec44	ldr	x20, [sp, #0x18]
000000000047ec48	cmp	x20, x26
000000000047ec4c	b.eq	0x47ed18
000000000047ec50	ldr	x8, [x20, #0x20]
000000000047ec54	str	x8, [sp, #0x48]
000000000047ec58	add	x1, sp, #0x48
000000000047ec5c	add	x2, sp, #0x48
000000000047ec60	mov	x0, x19
000000000047ec64	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000047ec68	ldr	x0, [x20, #0x20]
000000000047ec6c	bl	__ZNK6CDAtom16GetChemicalBondsEv
000000000047ec70	ldr	x21, [x0]
000000000047ec74	ldr	x0, [x20, #0x20]
000000000047ec78	bl	__ZNK6CDAtom16GetChemicalBondsEv
; ... (truncated 76 instructions)
```

### `SequenceHelper::GetBackboneAtomsAndBonds(CDObjectSet<CDBond> const&, CDObjectSet<CDObject> const&, std::__1::vector<CDAtom*, std::__1::allocator<CDAtom*>>&, std::__1::vector<CDBond*, std::__1::allocator<CDBond*>>&)`

- **符号原名**：`__ZN14SequenceHelper24GetBackboneAtomsAndBondsERK11CDObjectSetI6CDBondERKS0_I8CDObjectERNSt3__16vectorIP6CDAtomNS9_9allocatorISC_EEEERNSA_IPS1_NSD_ISH_EEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：179 行

```asm
00000000004802d8	sub	sp, sp, #0x90
00000000004802dc	stp	x28, x27, [sp, #0x30]
00000000004802e0	stp	x26, x25, [sp, #0x40]
00000000004802e4	stp	x24, x23, [sp, #0x50]
00000000004802e8	stp	x22, x21, [sp, #0x60]
00000000004802ec	stp	x20, x19, [sp, #0x70]
00000000004802f0	stp	x29, x30, [sp, #0x80]
00000000004802f4	add	x29, sp, #0x80
00000000004802f8	mov	x19, x3
00000000004802fc	mov	x20, x2
0000000000480300	mov	x21, x1
0000000000480304	mov	x22, x0
0000000000480308	stp	xzr, xzr, [sp, #0x18]
000000000048030c	str	xzr, [sp, #0x28]
0000000000480310	ldr	x28, [x22], #0x8
0000000000480314	cmp	x28, x22
0000000000480318	b.eq	0x4804f4
000000000048031c	add	x27, x21, #0x8
0000000000480320	ldp	x8, x9, [sp, #0x18]
0000000000480324	cmp	x8, x9
0000000000480328	b.ne	0x4804c4
000000000048032c	ldr	x23, [x28, #0x20]
0000000000480330	mov	x0, x23
0000000000480334	bl	__ZNK6CDBond21HasCyclicConnectivityEv
0000000000480338	cbz	w0, 0x48048c
000000000048033c	ldr	x8, [x23, #0xf0]
0000000000480340	str	x8, [sp]
0000000000480344	cbz	x8, 0x48048c
0000000000480348	mov	x1, sp
000000000048034c	mov	x0, x21
0000000000480350	bl	__ZNKSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE4findIPKS1_EENS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEERKT_
0000000000480354	cmp	x27, x0
0000000000480358	b.eq	0x48048c
000000000048035c	ldr	x8, [x23, #0xf8]
0000000000480360	str	x8, [sp]
0000000000480364	cbz	x8, 0x48048c
0000000000480368	mov	x1, sp
000000000048036c	mov	x0, x21
0000000000480370	bl	__ZNKSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE4findIPKS1_EENS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEERKT_
0000000000480374	cmp	x27, x0
0000000000480378	b.eq	0x48048c
000000000048037c	ldp	x25, x24, [x23, #0xf0]
0000000000480380	mov	x0, x25
0000000000480384	bl	__ZNK6CDAtom13IsHELMMonomerEv
0000000000480388	tbnz	w0, #0x0, 0x4804c4
000000000048038c	mov	x0, x25
0000000000480390	bl	__ZNK6CDAtom23IsInExpandedHELMMonomerEv
0000000000480394	tbnz	w0, #0x0, 0x4804c4
0000000000480398	mov	x0, x24
000000000048039c	bl	__ZNK6CDAtom13IsHELMMonomerEv
00000000004803a0	tbnz	w0, #0x0, 0x4804c4
00000000004803a4	mov	x0, x24
00000000004803a8	bl	__ZNK6CDAtom23IsInExpandedHELMMonomerEv
00000000004803ac	tbnz	w0, #0x0, 0x4804c4
00000000004803b0	mov	x0, x25
00000000004803b4	bl	__ZNK6CDAtom9IsResidueEv
00000000004803b8	cbz	w0, 0x4803f0
00000000004803bc	mov	x0, x25
00000000004803c0	bl	__ZNK6CDAtom16GetChemicalBondsEv
00000000004803c4	ldp	x8, x9, [x0]
00000000004803c8	cmp	x8, x9
00000000004803cc	b.eq	0x4803f0
00000000004803d0	mov	x0, x25
00000000004803d4	bl	__ZNK6CDAtom16GetChemicalBondsEv
00000000004803d8	ldr	x8, [x0]
00000000004803dc	ldr	x1, [x8]
00000000004803e0	mov	x0, x25
00000000004803e4	bl	__ZNK6CDAtom30GetInternalAtomForExternalBondEPK6CDBond
00000000004803e8	mov	x26, x0
00000000004803ec	b	0x4803f8
00000000004803f0	mov	x25, #0x0
00000000004803f4	mov	x26, #0x0
00000000004803f8	mov	x0, x24
00000000004803fc	bl	__ZNK6CDAtom9IsResidueEv
0000000000480400	cbz	w0, 0x480434
0000000000480404	mov	x0, x24
0000000000480408	bl	__ZNK6CDAtom16GetChemicalBondsEv
000000000048040c	ldp	x8, x9, [x0]
0000000000480410	cmp	x8, x9
0000000000480414	b.eq	0x480434
0000000000480418	mov	x0, x24
000000000048041c	bl	__ZNK6CDAtom16GetChemicalBondsEv
0000000000480420	ldr	x8, [x0]
0000000000480424	ldr	x1, [x8]
0000000000480428	mov	x0, x24
000000000048042c	bl	__ZNK6CDAtom30GetInternalAtomForExternalBondEPK6CDBond
0000000000480430	b	0x48043c
0000000000480434	mov	x24, #0x0
0000000000480438	mov	x0, #0x0
000000000048043c	cmp	x0, #0x0
0000000000480440	cset	w8, ne
0000000000480444	cmp	x26, #0x0
0000000000480448	cset	w9, ne
000000000048044c	tst	w8, w9
0000000000480450	csel	x25, x0, x25, ne
0000000000480454	csel	x24, x26, x24, ne
0000000000480458	cbz	x25, 0x48048c
000000000048045c	cbz	x24, 0x48048c
0000000000480460	add	x0, sp, #0x18
0000000000480464	mov	w1, #0x2
0000000000480468	bl	__ZNSt3__16vectorIP6CDAtomNS_9allocatorIS2_EEE6resizeEm
000000000048046c	ldr	x0, [x23, #0xf0]
0000000000480470	add	x2, sp, #0x18
0000000000480474	mov	x1, x25
0000000000480478	bl	__ZN12_GLOBAL__N_110GetTerminiEP6CDAtomS1_RNSt3__16vectorIS1_NS2_9allocatorIS1_EEEE
000000000048047c	ldr	x0, [x23, #0xf8]
0000000000480480	add	x2, sp, #0x18
0000000000480484	mov	x1, x24
0000000000480488	bl	__ZN12_GLOBAL__N_110GetTerminiEP6CDAtomS1_RNSt3__16vectorIS1_NS2_9allocatorIS1_EEEE
000000000048048c	ldr	x9, [x28, #0x8]
0000000000480490	cbz	x9, 0x4804a4
0000000000480494	mov	x8, x9
0000000000480498	ldr	x9, [x9]
000000000048049c	cbnz	x9, 0x480494
00000000004804a0	b	0x4804b8
00000000004804a4	ldr	x8, [x28, #0x10]
00000000004804a8	ldr	x9, [x8]
00000000004804ac	cmp	x9, x28
00000000004804b0	mov	x28, x8
00000000004804b4	b.ne	0x4804a4
00000000004804b8	mov	x28, x8
00000000004804bc	cmp	x8, x22
00000000004804c0	b.ne	0x480320
00000000004804c4	ldp	x0, x8, [sp, #0x18]
00000000004804c8	cmp	x0, x8
00000000004804cc	b.eq	0x4804f4
00000000004804d0	mov	x9, x0
00000000004804d4	ldr	x10, [x9]
00000000004804d8	cbz	x10, 0x4804ec
00000000004804dc	add	x9, x9, #0x8
00000000004804e0	cmp	x9, x8
00000000004804e4	b.ne	0x4804d4
00000000004804e8	mov	x9, x8
00000000004804ec	cmp	x9, x8
00000000004804f0	b.eq	0x480524
00000000004804f4	mov	x8, sp
00000000004804f8	mov	x0, x21
00000000004804fc	bl	__ZN14SequenceHelper11FindTerminiERK11CDObjectSetI8CDObjectE
0000000000480500	ldr	x0, [sp, #0x18]
0000000000480504	cbz	x0, 0x480514
0000000000480508	str	x0, [sp, #0x20]
000000000048050c	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000480510	str	xzr, [sp, #0x20]
0000000000480514	ldp	x0, x8, [sp]
0000000000480518	stp	x0, x8, [sp, #0x18]
000000000048051c	ldr	x9, [sp, #0x10]
0000000000480520	str	x9, [sp, #0x28]
0000000000480524	sub	x8, x8, x0
0000000000480528	cmp	x8, #0x9
000000000048052c	b.lo	0x48054c
0000000000480530	ldp	x8, x1, [x0]
0000000000480534	mov	x0, x8
0000000000480538	mov	x2, #0x0
000000000048053c	mov	x3, x20
0000000000480540	mov	x4, x19
0000000000480544	bl	__Z28FindShortestPathBetweenAtomsP6CDAtomS0_P11CDObjectSetIS_ERNSt3__16vectorIS0_NS4_9allocatorIS0_EEEERNS5_IP6CDBondNS6_ISB_EEEE
0000000000480548	ldr	x0, [sp, #0x18]
000000000048054c	cbz	x0, 0x480558
0000000000480550	str	x0, [sp, #0x20]
0000000000480554	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000480558	ldp	x29, x30, [sp, #0x80]
000000000048055c	ldp	x20, x19, [sp, #0x70]
0000000000480560	ldp	x22, x21, [sp, #0x60]
0000000000480564	ldp	x24, x23, [sp, #0x50]
0000000000480568	ldp	x26, x25, [sp, #0x40]
000000000048056c	ldp	x28, x27, [sp, #0x30]
0000000000480570	add	sp, sp, #0x90
0000000000480574	ret
0000000000480578	b	0x480588
000000000048057c	b	0x480588
0000000000480580	b	0x480588
0000000000480584	b	0x480588
0000000000480588	mov	x19, x0
000000000048058c	ldr	x0, [sp, #0x18]
0000000000480590	cbz	x0, 0x48059c
0000000000480594	str	x0, [sp, #0x20]
0000000000480598	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000048059c	mov	x0, x19
00000000004805a0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `SequenceHelper::GetBoundsOfExpandedResidue(CDAtom const&)`

- **符号原名**：`__ZN14SequenceHelper26GetBoundsOfExpandedResidueERK6CDAtom`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：157 行

```asm
000000000047e620	sub	sp, sp, #0x80
000000000047e624	stp	d11, d10, [sp, #0x30]
000000000047e628	stp	d9, d8, [sp, #0x40]
000000000047e62c	stp	x22, x21, [sp, #0x50]
000000000047e630	stp	x20, x19, [sp, #0x60]
000000000047e634	stp	x29, x30, [sp, #0x70]
000000000047e638	add	x29, sp, #0x70
000000000047e63c	mov	x20, x0
000000000047e640	mov	x19, x8
000000000047e644	bl	__ZNK6CDAtom18GetExpandedResidueEv
000000000047e648	cbz	x0, 0x47e830
000000000047e64c	ldr	x8, [x20]
000000000047e650	ldr	x9, [x8, #0x1f8]
000000000047e654	add	x8, sp, #0x18
000000000047e658	mov	x0, x20
000000000047e65c	blr	x9
000000000047e660	ldr	d8, [sp, #0x18]
000000000047e664	ldr	x8, [x20]
000000000047e668	ldr	x9, [x8, #0x1f8]
000000000047e66c	add	x8, sp, #0x18
000000000047e670	mov	x0, x20
000000000047e674	blr	x9
000000000047e678	ldr	d9, [sp, #0x18]
000000000047e67c	ldr	x8, [x20]
000000000047e680	ldr	x9, [x8, #0x1f8]
000000000047e684	add	x8, sp, #0x18
000000000047e688	mov	x0, x20
000000000047e68c	blr	x9
000000000047e690	ldr	d10, [sp, #0x20]
000000000047e694	ldr	x8, [x20]
000000000047e698	ldr	x9, [x8, #0x1f8]
000000000047e69c	add	x21, sp, #0x18
000000000047e6a0	add	x8, sp, #0x18
000000000047e6a4	mov	x0, x20
000000000047e6a8	blr	x9
000000000047e6ac	ldr	d11, [sp, #0x20]
000000000047e6b0	movi.2d	v0, #0000000000000000
000000000047e6b4	stp	q0, q0, [x19]
000000000047e6b8	add	x21, x21, #0x8
000000000047e6bc	stp	xzr, xzr, [sp, #0x20]
000000000047e6c0	str	x21, [sp, #0x18]
000000000047e6c4	mov	x0, x20
000000000047e6c8	bl	__ZNK6CDAtom18GetExpandedResidueEv
000000000047e6cc	add	x1, x0, #0x10
000000000047e6d0	add	x0, sp, #0x18
000000000047e6d4	bl	__ZN11CDObjectSetI6CDAtomE5UnionERKS_I8CDObjectE
000000000047e6d8	ldr	x22, [sp, #0x18]
000000000047e6dc	cmp	x22, x21
000000000047e6e0	b.eq	0x47e800
000000000047e6e4	ldr	x20, [x22, #0x20]
000000000047e6e8	ldr	x8, [x20]
000000000047e6ec	ldr	x9, [x8, #0x1f8]
000000000047e6f0	mov	x8, sp
000000000047e6f4	mov	x0, x20
000000000047e6f8	blr	x9
000000000047e6fc	ldr	d0, [sp]
000000000047e700	fcmp	d0, d8
000000000047e704	b.pl	0x47e720
000000000047e708	ldr	x8, [x20]
000000000047e70c	ldr	x9, [x8, #0x1f8]
000000000047e710	mov	x8, sp
000000000047e714	mov	x0, x20
000000000047e718	blr	x9
000000000047e71c	ldr	d8, [sp]
000000000047e720	ldr	x8, [x20]
000000000047e724	ldr	x9, [x8, #0x1f8]
000000000047e728	mov	x8, sp
000000000047e72c	mov	x0, x20
000000000047e730	blr	x9
000000000047e734	ldr	d0, [sp]
000000000047e738	fcmp	d0, d9
000000000047e73c	b.le	0x47e758
000000000047e740	ldr	x8, [x20]
000000000047e744	ldr	x9, [x8, #0x1f8]
000000000047e748	mov	x8, sp
000000000047e74c	mov	x0, x20
000000000047e750	blr	x9
000000000047e754	ldr	d9, [sp]
000000000047e758	ldr	x8, [x20]
000000000047e75c	ldr	x9, [x8, #0x1f8]
000000000047e760	mov	x8, sp
000000000047e764	mov	x0, x20
000000000047e768	blr	x9
000000000047e76c	ldr	d0, [sp, #0x8]
000000000047e770	fcmp	d0, d10
000000000047e774	b.pl	0x47e790
000000000047e778	ldr	x8, [x20]
000000000047e77c	ldr	x9, [x8, #0x1f8]
000000000047e780	mov	x8, sp
000000000047e784	mov	x0, x20
000000000047e788	blr	x9
000000000047e78c	ldr	d10, [sp, #0x8]
000000000047e790	ldr	x8, [x20]
000000000047e794	ldr	x9, [x8, #0x1f8]
000000000047e798	mov	x8, sp
000000000047e79c	mov	x0, x20
000000000047e7a0	blr	x9
000000000047e7a4	ldr	d0, [sp, #0x8]
000000000047e7a8	fcmp	d0, d11
000000000047e7ac	b.le	0x47e7c8
000000000047e7b0	ldr	x8, [x20]
000000000047e7b4	ldr	x9, [x8, #0x1f8]
000000000047e7b8	mov	x8, sp
000000000047e7bc	mov	x0, x20
000000000047e7c0	blr	x9
000000000047e7c4	ldr	d11, [sp, #0x8]
000000000047e7c8	ldr	x9, [x22, #0x8]
000000000047e7cc	cbz	x9, 0x47e7e0
000000000047e7d0	mov	x8, x9
000000000047e7d4	ldr	x9, [x9]
000000000047e7d8	cbnz	x9, 0x47e7d0
000000000047e7dc	b	0x47e7f4
000000000047e7e0	ldr	x8, [x22, #0x10]
000000000047e7e4	ldr	x9, [x8]
000000000047e7e8	cmp	x9, x22
000000000047e7ec	mov	x22, x8
000000000047e7f0	b.ne	0x47e7e0
000000000047e7f4	mov	x22, x8
000000000047e7f8	cmp	x8, x21
000000000047e7fc	b.ne	0x47e6e4
000000000047e800	stp	d10, d8, [x19]
000000000047e804	stp	d11, d9, [x19, #0x10]
000000000047e808	ldr	x1, [sp, #0x20]
000000000047e80c	add	x0, sp, #0x18
000000000047e810	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000047e814	ldp	x29, x30, [sp, #0x70]
000000000047e818	ldp	x20, x19, [sp, #0x60]
000000000047e81c	ldp	x22, x21, [sp, #0x50]
000000000047e820	ldp	d9, d8, [sp, #0x40]
000000000047e824	ldp	d11, d10, [sp, #0x30]
000000000047e828	add	sp, sp, #0x80
000000000047e82c	ret
000000000047e830	ldr	x8, [x20]
000000000047e834	ldr	x1, [x8, #0x1d0]
000000000047e838	mov	x8, x19
000000000047e83c	mov	x0, x20
000000000047e840	ldp	x29, x30, [sp, #0x70]
000000000047e844	ldp	x20, x19, [sp, #0x60]
000000000047e848	ldp	x22, x21, [sp, #0x50]
000000000047e84c	ldp	d9, d8, [sp, #0x40]
000000000047e850	ldp	d11, d10, [sp, #0x30]
000000000047e854	add	sp, sp, #0x80
000000000047e858	br	x1
000000000047e85c	b	0x47e87c
000000000047e860	b	0x47e87c
000000000047e864	b	0x47e87c
000000000047e868	b	0x47e87c
000000000047e86c	b	0x47e87c
000000000047e870	b	0x47e87c
000000000047e874	b	0x47e87c
000000000047e878	b	0x47e87c
000000000047e87c	mov	x19, x0
000000000047e880	ldr	x1, [sp, #0x20]
000000000047e884	add	x0, sp, #0x18
000000000047e888	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000047e88c	mov	x0, x19
000000000047e890	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `SequenceHelper::GetBackboneAtomsWithinResidue(std::__1::vector<CDAtom*, std::__1::allocator<CDAtom*>> const&, CDObjectSet<CDObject> const&, CDObjectSet<CDAtom>&, std::__1::vector<CDAtom*, std::__1::allocator<CDAtom*>>&)`

- **符号原名**：`__ZN14SequenceHelper29GetBackboneAtomsWithinResidueERKNSt3__16vectorIP6CDAtomNS0_9allocatorIS3_EEEERK11CDObjectSetI8CDObjectERS9_IS2_ERS6_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：143 行

```asm
0000000000480838	sub	sp, sp, #0x70
000000000048083c	stp	x28, x27, [sp, #0x10]
0000000000480840	stp	x26, x25, [sp, #0x20]
0000000000480844	stp	x24, x23, [sp, #0x30]
0000000000480848	stp	x22, x21, [sp, #0x40]
000000000048084c	stp	x20, x19, [sp, #0x50]
0000000000480850	stp	x29, x30, [sp, #0x60]
0000000000480854	add	x29, sp, #0x60
0000000000480858	mov	x19, x3
000000000048085c	mov	x20, x2
0000000000480860	mov	x21, x0
0000000000480864	mov	x0, x2
0000000000480868	bl	__ZN11CDObjectSetI6CDAtomE5UnionERKS_I8CDObjectE
000000000048086c	ldr	x8, [x20, #0x10]
0000000000480870	cmp	x8, #0x1
0000000000480874	b.ne	0x4808a0
0000000000480878	ldr	x20, [x20]
000000000048087c	mov	x0, x19
0000000000480880	ldr	x9, [x0, #0x10]!
0000000000480884	ldur	x8, [x0, #-0x8]
0000000000480888	cmp	x8, x9
000000000048088c	b.eq	0x4809a8
0000000000480890	ldr	x9, [x20, #0x20]
0000000000480894	str	x9, [x8], #0x8
0000000000480898	str	x8, [x19, #0x8]
000000000048089c	b	0x480a4c
00000000004808a0	ldp	x23, x8, [x21]
00000000004808a4	cmp	x23, x8
00000000004808a8	b.eq	0x480a4c
00000000004808ac	add	x24, x20, #0x8
00000000004808b0	add	x22, x19, #0x10
00000000004808b4	mov	x25, #0x7ffffffffffffff8
00000000004808b8	mov	x26, #0x1fffffffffffffff
00000000004808bc	ldp	x9, x8, [x19]
00000000004808c0	sub	x8, x8, x9
00000000004808c4	ldr	x9, [x20, #0x10]
00000000004808c8	cmp	x9, x8, asr #3
00000000004808cc	b.lo	0x480a4c
00000000004808d0	ldr	x8, [x23]
00000000004808d4	str	x8, [sp, #0x8]
00000000004808d8	cbz	x8, 0x480994
00000000004808dc	add	x1, sp, #0x8
00000000004808e0	mov	x0, x20
00000000004808e4	bl	__ZNKSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE4findIPKS1_EENS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEERKT_
00000000004808e8	cmp	x24, x0
00000000004808ec	b.eq	0x480994
00000000004808f0	ldp	x8, x9, [x19, #0x8]
00000000004808f4	cmp	x8, x9
00000000004808f8	b.eq	0x48090c
00000000004808fc	ldr	x9, [x23]
0000000000480900	str	x9, [x8], #0x8
0000000000480904	str	x8, [x19, #0x8]
0000000000480908	b	0x480994
000000000048090c	ldr	x9, [x19]
0000000000480910	sub	x8, x8, x9
0000000000480914	asr	x27, x8, #3
0000000000480918	add	x9, x27, #0x1
000000000048091c	lsr	x10, x9, #61
0000000000480920	cbnz	x10, 0x480a6c
0000000000480924	asr	x10, x8, #2
0000000000480928	cmp	x10, x9
000000000048092c	csel	x9, x10, x9, hi
0000000000480930	cmp	x8, x25
0000000000480934	csel	x1, x9, x26, lo
0000000000480938	cbz	x1, 0x480948
000000000048093c	mov	x0, x22
0000000000480940	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP6CDAtomEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
0000000000480944	b	0x48094c
0000000000480948	mov	x0, #0x0
000000000048094c	add	x9, x0, x27, lsl #3
0000000000480950	ldr	x8, [x23]
0000000000480954	mov	x10, x9
0000000000480958	str	x8, [x10], #0x8
000000000048095c	ldp	x11, x8, [x19]
0000000000480960	cmp	x8, x11
0000000000480964	b.eq	0x48097c
0000000000480968	ldr	x12, [x8, #-0x8]!
000000000048096c	str	x12, [x9, #-0x8]!
0000000000480970	cmp	x8, x11
0000000000480974	b.ne	0x480968
0000000000480978	ldr	x8, [x19]
000000000048097c	add	x11, x0, x1, lsl #3
0000000000480980	stp	x9, x10, [x19]
0000000000480984	str	x11, [x19, #0x10]
0000000000480988	cbz	x8, 0x480994
000000000048098c	mov	x0, x8
0000000000480990	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000480994	add	x23, x23, #0x8
0000000000480998	ldr	x8, [x21, #0x8]
000000000048099c	cmp	x23, x8
00000000004809a0	b.ne	0x4808bc
00000000004809a4	b	0x480a4c
00000000004809a8	ldr	x9, [x19]
00000000004809ac	sub	x8, x8, x9
00000000004809b0	asr	x21, x8, #3
00000000004809b4	add	x9, x21, #0x1
00000000004809b8	lsr	x10, x9, #61
00000000004809bc	cbnz	x10, 0x480a6c
00000000004809c0	asr	x10, x8, #2
00000000004809c4	cmp	x10, x9
00000000004809c8	csel	x9, x10, x9, hi
00000000004809cc	mov	x10, #0x7ffffffffffffff8
00000000004809d0	mov	x11, #0x1fffffffffffffff
00000000004809d4	cmp	x8, x10
00000000004809d8	csel	x1, x9, x11, lo
00000000004809dc	cbz	x1, 0x4809e8
00000000004809e0	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP6CDAtomEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
00000000004809e4	b	0x4809ec
00000000004809e8	mov	x0, #0x0
00000000004809ec	add	x9, x0, x21, lsl #3
00000000004809f0	add	x8, x0, x1, lsl #3
00000000004809f4	ldr	x11, [x20, #0x20]
00000000004809f8	mov	x10, x9
00000000004809fc	str	x11, [x10], #0x8
0000000000480a00	ldp	x11, x0, [x19]
0000000000480a04	cmp	x0, x11
0000000000480a08	b.eq	0x480a20
0000000000480a0c	ldr	x12, [x0, #-0x8]!
0000000000480a10	str	x12, [x9, #-0x8]!
0000000000480a14	cmp	x0, x11
0000000000480a18	b.ne	0x480a0c
0000000000480a1c	ldr	x0, [x19]
0000000000480a20	stp	x9, x10, [x19]
0000000000480a24	str	x8, [x19, #0x10]
0000000000480a28	cbz	x0, 0x480a4c
0000000000480a2c	ldp	x29, x30, [sp, #0x60]
0000000000480a30	ldp	x20, x19, [sp, #0x50]
0000000000480a34	ldp	x22, x21, [sp, #0x40]
0000000000480a38	ldp	x24, x23, [sp, #0x30]
0000000000480a3c	ldp	x26, x25, [sp, #0x20]
0000000000480a40	ldp	x28, x27, [sp, #0x10]
0000000000480a44	add	sp, sp, #0x70
0000000000480a48	b	0x5759a4 ; symbol stub for: __ZdlPv
0000000000480a4c	ldp	x29, x30, [sp, #0x60]
0000000000480a50	ldp	x20, x19, [sp, #0x50]
0000000000480a54	ldp	x22, x21, [sp, #0x40]
0000000000480a58	ldp	x24, x23, [sp, #0x30]
0000000000480a5c	ldp	x26, x25, [sp, #0x20]
0000000000480a60	ldp	x28, x27, [sp, #0x10]
0000000000480a64	add	sp, sp, #0x70
0000000000480a68	ret
0000000000480a6c	mov	x0, x19
0000000000480a70	bl	__ZNKSt3__16vectorIP6CDAtomNS_9allocatorIS2_EEE20__throw_length_errorB8ue170006Ev
```

### `SequenceHelper::FindTerminalAtoms(CDObjectSet<CDAtom>&, CDObjectSet<CDBond> const&, std::__1::vector<CDObjectSet<CDObject>, std::__1::allocator<CDObjectSet<CDObject>>> const&)`

- **符号原名**：`__ZN14SequenceHelper17FindTerminalAtomsER11CDObjectSetI6CDAtomERKS0_I6CDBondERKNSt3__16vectorIS0_I8CDObjectENS8_9allocatorISB_EEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：141 行

```asm
000000000047e27c	sub	sp, sp, #0xc0
000000000047e280	stp	x28, x27, [sp, #0x60]
000000000047e284	stp	x26, x25, [sp, #0x70]
000000000047e288	stp	x24, x23, [sp, #0x80]
000000000047e28c	stp	x22, x21, [sp, #0x90]
000000000047e290	stp	x20, x19, [sp, #0xa0]
000000000047e294	stp	x29, x30, [sp, #0xb0]
000000000047e298	add	x29, sp, #0xb0
000000000047e29c	str	x0, [sp]
000000000047e2a0	ldp	x22, x8, [x2]
000000000047e2a4	cmp	x22, x8
000000000047e2a8	b.eq	0x47e440
000000000047e2ac	mov	x19, x2
000000000047e2b0	mov	x20, x1
000000000047e2b4	add	x8, sp, #0x38
000000000047e2b8	add	x24, x8, #0x8
000000000047e2bc	add	x8, sp, #0x20
000000000047e2c0	add	x25, x8, #0x8
000000000047e2c4	add	x26, sp, #0x8
000000000047e2c8	add	x27, x26, #0x8
000000000047e2cc	stp	xzr, xzr, [x24]
000000000047e2d0	str	x24, [sp, #0x38]
000000000047e2d4	add	x0, sp, #0x38
000000000047e2d8	mov	x1, x22
000000000047e2dc	bl	__ZN11CDObjectSetI6CDBondE5UnionERKS_I8CDObjectE
000000000047e2e0	stp	xzr, xzr, [x25]
000000000047e2e4	str	x25, [sp, #0x20]
000000000047e2e8	add	x0, sp, #0x20
000000000047e2ec	mov	x1, x22
000000000047e2f0	bl	__ZN11CDObjectSetI6CDAtomE5UnionERKS_I8CDObjectE
000000000047e2f4	stp	xzr, xzr, [x27]
000000000047e2f8	str	x27, [sp, #0x8]
000000000047e2fc	ldr	x28, [sp, #0x20]
000000000047e300	cmp	x28, x25
000000000047e304	b.eq	0x47e370
000000000047e308	ldr	x0, [x28, #0x20]
000000000047e30c	bl	__ZNK6CDAtom16GetChemicalBondsEv
000000000047e310	ldp	x23, x21, [x0]
000000000047e314	ldr	x8, [sp, #0x8]
000000000047e318	stp	x26, x8, [sp, #0x50]
000000000047e31c	cmp	x23, x21
000000000047e320	b.eq	0x47e338
000000000047e324	add	x0, sp, #0x50
000000000047e328	mov	x1, x23
000000000047e32c	bl	__ZNSt3__115insert_iteratorINS_3setIP6CDBond16CDInstanceIDLessIS2_ENS_9allocatorIS3_EEEEEaSB8ue170006ERKS3_
000000000047e330	add	x23, x23, #0x8
000000000047e334	b	0x47e31c
000000000047e338	ldr	x9, [x28, #0x8]
000000000047e33c	cbz	x9, 0x47e350
000000000047e340	mov	x8, x9
000000000047e344	ldr	x9, [x9]
000000000047e348	cbnz	x9, 0x47e340
000000000047e34c	b	0x47e364
000000000047e350	ldr	x8, [x28, #0x10]
000000000047e354	ldr	x9, [x8]
000000000047e358	cmp	x9, x28
000000000047e35c	mov	x28, x8
000000000047e360	b.ne	0x47e350
000000000047e364	mov	x28, x8
000000000047e368	cmp	x8, x25
000000000047e36c	b.ne	0x47e308
000000000047e370	add	x0, sp, #0x38
000000000047e374	mov	x1, x20
000000000047e378	bl	__ZN5CDSetI6CDBond16CDInstanceIDLessIS0_EE8SubtractERKS3_
000000000047e37c	add	x0, sp, #0x8
000000000047e380	mov	x1, x20
000000000047e384	bl	__ZN5CDSetI6CDBond16CDInstanceIDLessIS0_EE8SubtractERKS3_
000000000047e388	ldr	x8, [sp, #0x18]
000000000047e38c	ldr	x9, [sp, #0x48]
000000000047e390	sub	x8, x8, x9
000000000047e394	cmp	x8, #0x1
000000000047e398	b.hi	0x47e40c
000000000047e39c	add	x0, sp, #0x8
000000000047e3a0	add	x1, sp, #0x38
000000000047e3a4	bl	__ZN5CDSetI6CDBond16CDInstanceIDLessIS0_EE8SubtractERKS3_
000000000047e3a8	ldr	x8, [sp, #0x18]
000000000047e3ac	cbz	x8, 0x47e40c
000000000047e3b0	ldr	x8, [sp, #0x8]
000000000047e3b4	ldr	x21, [x8, #0x20]
000000000047e3b8	ldr	x8, [x21, #0xf0]
000000000047e3bc	str	x8, [sp, #0x50]
000000000047e3c0	cbz	x8, 0x47e3f4
000000000047e3c4	add	x0, sp, #0x20
000000000047e3c8	add	x1, sp, #0x50
000000000047e3cc	bl	__ZNKSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE4findIPKS1_EENS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEERKT_
000000000047e3d0	cmp	x25, x0
000000000047e3d4	b.eq	0x47e3f4
000000000047e3d8	ldr	x8, [x21, #0xf0]
000000000047e3dc	str	x8, [sp, #0x50]
000000000047e3e0	add	x1, sp, #0x50
000000000047e3e4	add	x2, sp, #0x50
000000000047e3e8	ldr	x0, [sp]
000000000047e3ec	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000047e3f0	b	0x47e40c
000000000047e3f4	ldr	x8, [x21, #0xf8]
000000000047e3f8	str	x8, [sp, #0x50]
000000000047e3fc	add	x1, sp, #0x50
000000000047e400	add	x2, sp, #0x50
000000000047e404	ldr	x0, [sp]
000000000047e408	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000047e40c	ldr	x1, [sp, #0x10]
000000000047e410	add	x0, sp, #0x8
000000000047e414	bl	__ZNSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000047e418	ldr	x1, [sp, #0x28]
000000000047e41c	add	x0, sp, #0x20
000000000047e420	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000047e424	ldr	x1, [sp, #0x40]
000000000047e428	add	x0, sp, #0x38
000000000047e42c	bl	__ZNSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000047e430	add	x22, x22, #0x18
000000000047e434	ldr	x8, [x19, #0x8]
000000000047e438	cmp	x22, x8
000000000047e43c	b.ne	0x47e2cc
000000000047e440	ldp	x29, x30, [sp, #0xb0]
000000000047e444	ldp	x20, x19, [sp, #0xa0]
000000000047e448	ldp	x22, x21, [sp, #0x90]
000000000047e44c	ldp	x24, x23, [sp, #0x80]
000000000047e450	ldp	x26, x25, [sp, #0x70]
000000000047e454	ldp	x28, x27, [sp, #0x60]
000000000047e458	add	sp, sp, #0xc0
000000000047e45c	ret
000000000047e460	b	0x47e480
000000000047e464	b	0x47e480
000000000047e468	mov	x19, x0
000000000047e46c	b	0x47e490
000000000047e470	mov	x19, x0
000000000047e474	b	0x47e49c
000000000047e478	b	0x47e480
000000000047e47c	b	0x47e480
000000000047e480	mov	x19, x0
000000000047e484	ldr	x1, [sp, #0x10]
000000000047e488	add	x0, sp, #0x8
000000000047e48c	bl	__ZNSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000047e490	ldr	x1, [sp, #0x28]
000000000047e494	add	x0, sp, #0x20
000000000047e498	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000047e49c	ldr	x1, [sp, #0x40]
000000000047e4a0	add	x0, sp, #0x38
000000000047e4a4	bl	__ZNSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000047e4a8	mov	x0, x19
000000000047e4ac	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `SequenceHelper::GetObjectsInResidueAndShrubbery(std::__1::vector<CDAtom*, std::__1::allocator<CDAtom*>> const&, CDAtom&)`

- **符号原名**：`__ZN14SequenceHelper31GetObjectsInResidueAndShrubberyERKNSt3__16vectorIP6CDAtomNS0_9allocatorIS3_EEEERS2_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：133 行

```asm
0000000000480624	sub	sp, sp, #0x80
0000000000480628	stp	x24, x23, [sp, #0x40]
000000000048062c	stp	x22, x21, [sp, #0x50]
0000000000480630	stp	x20, x19, [sp, #0x60]
0000000000480634	stp	x29, x30, [sp, #0x70]
0000000000480638	add	x29, sp, #0x70
000000000048063c	mov	x20, x1
0000000000480640	mov	x22, x0
0000000000480644	mov	x19, x8
0000000000480648	mov	x23, x8
000000000048064c	str	xzr, [x23, #0x8]!
0000000000480650	str	xzr, [x8, #0x10]
0000000000480654	str	x23, [x8]
0000000000480658	mov	x2, x8
000000000048065c	bl	__ZN14SequenceHelper19GetObjectsInResidueERKNSt3__16vectorIP6CDAtomNS0_9allocatorIS3_EEEES3_R11CDObjectSetI8CDObjectE
0000000000480660	add	x8, sp, #0x20
0000000000480664	add	x9, x8, #0x8
0000000000480668	stp	xzr, xzr, [sp, #0x28]
000000000048066c	str	x9, [sp, #0x20]
0000000000480670	ldp	x21, x22, [x22]
0000000000480674	stp	x8, x9, [sp, #0x8]
0000000000480678	cmp	x21, x22
000000000048067c	b.eq	0x480694
0000000000480680	add	x0, sp, #0x8
0000000000480684	mov	x1, x21
0000000000480688	bl	__ZNSt3__115insert_iteratorINS_3setIP6CDAtom16CDInstanceIDLessIS2_ENS_9allocatorIS3_EEEEEaSB8ue170006ERKS3_
000000000048068c	add	x21, x21, #0x8
0000000000480690	b	0x480678
0000000000480694	add	x0, sp, #0x20
0000000000480698	mov	x1, x19
000000000048069c	bl	__ZN11CDObjectSetI6CDAtomE8SubtractERKS_I8CDObjectE
00000000004806a0	add	x8, sp, #0x8
00000000004806a4	stp	xzr, xzr, [sp, #0x10]
00000000004806a8	add	x21, x8, #0x8
00000000004806ac	str	x21, [sp, #0x8]
00000000004806b0	add	x1, sp, #0x8
00000000004806b4	add	x2, sp, #0x20
00000000004806b8	mov	x0, x20
00000000004806bc	mov	x3, #0x0
00000000004806c0	mov	w4, #0x1
00000000004806c4	bl	__ZNK6CDAtom19GetAtomsConnectedToEP11CDObjectSetIS_EPKS1_PKS0_I6CDBondEb
00000000004806c8	ldr	x20, [sp, #0x8]
00000000004806cc	cmp	x20, x21
00000000004806d0	b.eq	0x4807b4
00000000004806d4	ldr	x8, [x20, #0x20]
00000000004806d8	str	x8, [sp, #0x38]
00000000004806dc	add	x1, sp, #0x38
00000000004806e0	add	x2, sp, #0x38
00000000004806e4	mov	x0, x19
00000000004806e8	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
00000000004806ec	ldr	x0, [x20, #0x20]
00000000004806f0	bl	__ZNK6CDAtom16GetChemicalBondsEv
00000000004806f4	ldr	x22, [x0]
00000000004806f8	ldr	x0, [x20, #0x20]
00000000004806fc	bl	__ZNK6CDAtom16GetChemicalBondsEv
0000000000480700	ldr	x8, [x0, #0x8]
0000000000480704	cmp	x22, x8
0000000000480708	b.eq	0x48077c
000000000048070c	ldr	x8, [x22]
0000000000480710	ldr	x9, [x20, #0x20]
0000000000480714	ldp	x10, x8, [x8, #0xf0]
0000000000480718	cmp	x8, x9
000000000048071c	csel	x11, x10, xzr, eq
0000000000480720	cmp	x10, x9
0000000000480724	csel	x24, x8, x11, eq
0000000000480728	str	x24, [sp, #0x38]
000000000048072c	cbz	x24, 0x480774
0000000000480730	add	x0, sp, #0x8
0000000000480734	add	x1, sp, #0x38
0000000000480738	bl	__ZNKSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE4findIPKS1_EENS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEERKT_
000000000048073c	cmp	x21, x0
0000000000480740	b.ne	0x48075c
0000000000480744	str	x24, [sp, #0x38]
0000000000480748	add	x1, sp, #0x38
000000000048074c	mov	x0, x19
0000000000480750	bl	__ZNKSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE4findIPKS1_EENS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEERKT_
0000000000480754	cmp	x23, x0
0000000000480758	b.eq	0x480774
000000000048075c	ldr	x8, [x22]
0000000000480760	str	x8, [sp, #0x38]
0000000000480764	add	x1, sp, #0x38
0000000000480768	add	x2, sp, #0x38
000000000048076c	mov	x0, x19
0000000000480770	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
0000000000480774	add	x22, x22, #0x8
0000000000480778	b	0x4806f8
000000000048077c	ldr	x9, [x20, #0x8]
0000000000480780	cbz	x9, 0x480794
0000000000480784	mov	x8, x9
0000000000480788	ldr	x9, [x9]
000000000048078c	cbnz	x9, 0x480784
0000000000480790	b	0x4807a8
0000000000480794	ldr	x8, [x20, #0x10]
0000000000480798	ldr	x9, [x8]
000000000048079c	cmp	x9, x20
00000000004807a0	mov	x20, x8
00000000004807a4	b.ne	0x480794
00000000004807a8	mov	x20, x8
00000000004807ac	cmp	x8, x21
00000000004807b0	b.ne	0x4806d4
00000000004807b4	ldr	x1, [sp, #0x10]
00000000004807b8	add	x0, sp, #0x8
00000000004807bc	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000004807c0	ldr	x1, [sp, #0x28]
00000000004807c4	add	x0, sp, #0x20
00000000004807c8	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000004807cc	ldp	x29, x30, [sp, #0x70]
00000000004807d0	ldp	x20, x19, [sp, #0x60]
00000000004807d4	ldp	x22, x21, [sp, #0x50]
00000000004807d8	ldp	x24, x23, [sp, #0x40]
00000000004807dc	add	sp, sp, #0x80
00000000004807e0	ret
00000000004807e4	b	0x480808
00000000004807e8	b	0x4807fc
00000000004807ec	mov	x20, x0
00000000004807f0	b	0x480824
00000000004807f4	b	0x480808
00000000004807f8	b	0x480808
00000000004807fc	mov	x20, x0
0000000000480800	b	0x480818
0000000000480804	b	0x480808
0000000000480808	mov	x20, x0
000000000048080c	ldr	x1, [sp, #0x10]
0000000000480810	add	x0, sp, #0x8
0000000000480814	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000480818	ldr	x1, [sp, #0x28]
000000000048081c	add	x0, sp, #0x20
0000000000480820	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000480824	ldr	x1, [x19, #0x8]
0000000000480828	mov	x0, x19
000000000048082c	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000480830	mov	x0, x20
0000000000480834	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `SequenceHelper::GetDisconnectedSequenceSections(CDObjectSet<CDObject> const&, std::__1::vector<CDObjectSet<CDObject>, std::__1::allocator<CDObjectSet<CDObject>>>&)`

- **符号原名**：`__ZN14SequenceHelper31GetDisconnectedSequenceSectionsERK11CDObjectSetI8CDObjectERNSt3__16vectorIS2_NS5_9allocatorIS2_EEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：130 行

```asm
000000000047fff0	sub	sp, sp, #0x90
000000000047fff4	stp	x24, x23, [sp, #0x50]
000000000047fff8	stp	x22, x21, [sp, #0x60]
000000000047fffc	stp	x20, x19, [sp, #0x70]
0000000000480000	stp	x29, x30, [sp, #0x80]
0000000000480004	add	x29, sp, #0x80
0000000000480008	mov	x19, x1
000000000048000c	mov	x1, x0
0000000000480010	add	x8, sp, #0x30
0000000000480014	stp	xzr, xzr, [sp, #0x38]
0000000000480018	add	x8, x8, #0x8
000000000048001c	str	x8, [sp, #0x30]
0000000000480020	add	x0, sp, #0x30
0000000000480024	bl	__ZN11CDObjectSetI6CDAtomE5UnionERKS_I8CDObjectE
0000000000480028	ldr	x8, [sp, #0x40]
000000000048002c	cbz	x8, 0x480140
0000000000480030	add	x8, sp, #0x18
0000000000480034	add	x20, x8, #0x8
0000000000480038	mov	x8, sp
000000000048003c	add	x21, x8, #0x8
0000000000480040	ldr	x8, [sp, #0x30]
0000000000480044	ldr	x0, [x8, #0x20]
0000000000480048	stp	xzr, xzr, [x20]
000000000048004c	str	x20, [sp, #0x18]
0000000000480050	add	x1, sp, #0x18
0000000000480054	mov	x2, #0x0
0000000000480058	mov	x3, #0x0
000000000048005c	mov	w4, #0x1
0000000000480060	bl	__ZNK6CDAtom19GetAtomsConnectedToEP11CDObjectSetIS_EPKS1_PKS0_I6CDBondEb
0000000000480064	add	x0, sp, #0x30
0000000000480068	add	x1, sp, #0x18
000000000048006c	bl	__ZN5CDSetI6CDAtom16CDInstanceIDLessIS0_EE8SubtractERKS3_
0000000000480070	stp	xzr, xzr, [x21]
0000000000480074	str	x21, [sp]
0000000000480078	ldr	x22, [sp, #0x18]
000000000048007c	cmp	x22, x20
0000000000480080	b.eq	0x480114
0000000000480084	ldr	x8, [x22, #0x20]
0000000000480088	stur	x8, [x29, #-0x38]
000000000048008c	mov	x0, sp
0000000000480090	sub	x1, x29, #0x38
0000000000480094	sub	x2, x29, #0x38
0000000000480098	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000048009c	ldr	x0, [x22, #0x20]
00000000004800a0	bl	__ZNK6CDAtom16GetChemicalBondsEv
00000000004800a4	ldr	x23, [x0]
00000000004800a8	ldr	x0, [x22, #0x20]
00000000004800ac	bl	__ZNK6CDAtom16GetChemicalBondsEv
00000000004800b0	ldr	x8, [x0, #0x8]
00000000004800b4	cmp	x23, x8
00000000004800b8	b.eq	0x4800dc
00000000004800bc	ldr	x8, [x23]
00000000004800c0	stur	x8, [x29, #-0x38]
00000000004800c4	mov	x0, sp
00000000004800c8	sub	x1, x29, #0x38
00000000004800cc	sub	x2, x29, #0x38
00000000004800d0	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
00000000004800d4	add	x23, x23, #0x8
00000000004800d8	b	0x4800a8
00000000004800dc	ldr	x9, [x22, #0x8]
00000000004800e0	cbz	x9, 0x4800f4
00000000004800e4	mov	x8, x9
00000000004800e8	ldr	x9, [x9]
00000000004800ec	cbnz	x9, 0x4800e4
00000000004800f0	b	0x480108
00000000004800f4	ldr	x8, [x22, #0x10]
00000000004800f8	ldr	x9, [x8]
00000000004800fc	cmp	x9, x22
0000000000480100	mov	x22, x8
0000000000480104	b.ne	0x4800f4
0000000000480108	mov	x22, x8
000000000048010c	cmp	x8, x20
0000000000480110	b.ne	0x480084
0000000000480114	mov	x1, sp
0000000000480118	mov	x0, x19
000000000048011c	bl	__ZNSt3__16vectorI11CDObjectSetI8CDObjectENS_9allocatorIS3_EEE9push_backB8ue170006ERKS3_
0000000000480120	ldr	x1, [sp, #0x8]
0000000000480124	mov	x0, sp
0000000000480128	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000048012c	ldr	x1, [sp, #0x20]
0000000000480130	add	x0, sp, #0x18
0000000000480134	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000480138	ldr	x8, [sp, #0x40]
000000000048013c	cbnz	x8, 0x480040
0000000000480140	ldp	x0, x1, [x19]
0000000000480144	subs	x8, x1, x0
0000000000480148	asr	x8, x8, #3
000000000048014c	mov	x9, #-0x5555555555555556
0000000000480150	movk	x9, #0xaaab
0000000000480154	mul	x8, x8, x9
0000000000480158	clz	x8, x8
000000000048015c	mov	w9, #0x7e
0000000000480160	sub	x8, x9, x8, lsl #1
0000000000480164	adrp	x9, 0 ; 0x480000
0000000000480168	add	x9, x9, #0x1f8
000000000048016c	str	x9, [sp, #0x18]
0000000000480170	cmp	x1, x0
0000000000480174	csel	x3, xzr, x8, eq
0000000000480178	add	x2, sp, #0x18
000000000048017c	mov	w4, #0x1
0000000000480180	bl	__ZNSt3__111__introsortINS_17_ClassicAlgPolicyERPFbRK11CDObjectSetI8CDObjectES6_EPS4_Lb0EEEvT1_SB_T0_NS_15iterator_traitsISB_E15difference_typeEb
0000000000480184	ldr	x1, [sp, #0x38]
0000000000480188	add	x0, sp, #0x30
000000000048018c	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000480190	ldp	x29, x30, [sp, #0x80]
0000000000480194	ldp	x20, x19, [sp, #0x70]
0000000000480198	ldp	x22, x21, [sp, #0x60]
000000000048019c	ldp	x24, x23, [sp, #0x50]
00000000004801a0	add	sp, sp, #0x90
00000000004801a4	ret
00000000004801a8	mov	x19, x0
00000000004801ac	b	0x4801e4
00000000004801b0	b	0x4801c8
00000000004801b4	mov	x19, x0
00000000004801b8	b	0x4801d8
00000000004801bc	b	0x4801c8
00000000004801c0	b	0x4801c8
00000000004801c4	b	0x4801c8
00000000004801c8	mov	x19, x0
00000000004801cc	ldr	x1, [sp, #0x8]
00000000004801d0	mov	x0, sp
00000000004801d4	bl	__ZNSt3__16__treeIP8CDObject16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000004801d8	ldr	x1, [sp, #0x20]
00000000004801dc	add	x0, sp, #0x18
00000000004801e0	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000004801e4	ldr	x1, [sp, #0x38]
00000000004801e8	add	x0, sp, #0x30
00000000004801ec	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000004801f0	mov	x0, x19
00000000004801f4	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `SequenceHelper::UpdateFragmentBounds(CDFragment*)`

- **符号原名**：`__ZN14SequenceHelper20UpdateFragmentBoundsEP10CDFragment`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：112 行

```asm
0000000000480a74	sub	sp, sp, #0x70
0000000000480a78	stp	x22, x21, [sp, #0x40]
0000000000480a7c	stp	x20, x19, [sp, #0x50]
0000000000480a80	stp	x29, x30, [sp, #0x60]
0000000000480a84	add	x29, sp, #0x60
0000000000480a88	cbz	x0, 0x480b08
0000000000480a8c	mov	x19, x0
0000000000480a90	ldr	x0, [x0, #0x70]
0000000000480a94	cbz	x0, 0x480b6c
0000000000480a98	adrp	x8, 652 ; 0x70c000
0000000000480a9c	add	x8, x8, #0x768
0000000000480aa0	ldrh	w8, [x8]
0000000000480aa4	cbnz	w8, 0x480af0
0000000000480aa8	ldrb	w8, [x19, #0x3c]
0000000000480aac	cbz	w8, 0x480af0
0000000000480ab0	ldr	x8, [x19]
0000000000480ab4	ldr	x9, [x8, #0x1d0]
0000000000480ab8	mov	x8, sp
0000000000480abc	mov	x0, x19
0000000000480ac0	blr	x9
0000000000480ac4	mov	x0, x19
0000000000480ac8	bl	__ZNK8CDObject18GetInternToleranceEv
0000000000480acc	dup.2d	v0, v0[0]
0000000000480ad0	ldp	q1, q2, [sp]
0000000000480ad4	fsub.2d	v1, v1, v0
0000000000480ad8	fadd.2d	v0, v0, v2
0000000000480adc	stp	q1, q0, [sp]
0000000000480ae0	ldr	x0, [x19, #0x70]
0000000000480ae4	mov	x1, sp
0000000000480ae8	bl	__ZN4Page12ModifiedRectERKN2cs12RectTemplateIdEE
0000000000480aec	ldr	x0, [x19, #0x70]
0000000000480af0	bl	__ZNK4Page10InvalLassoEv
0000000000480af4	ldp	x29, x30, [sp, #0x60]
0000000000480af8	ldp	x20, x19, [sp, #0x50]
0000000000480afc	ldp	x22, x21, [sp, #0x40]
0000000000480b00	add	sp, sp, #0x70
0000000000480b04	ret
0000000000480b08	mov	w0, #0x20
0000000000480b0c	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
0000000000480b10	mov	x19, x0
0000000000480b14	adrp	x1, 436 ; 0x634000
0000000000480b18	add	x1, x1, #0xbea ; literal pool for: "frag"
0000000000480b1c	mov	x0, sp
0000000000480b20	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000480b24	adrp	x1, 436 ; 0x634000
0000000000480b28	add	x1, x1, #0xbef ; literal pool for: "/Users/jenkins/workspace/DSK/develop/ChemDrawMac/source/ChemDraw/DLLs/ChemDrawBase/X-Platform/SequenceHelper.cpp"
0000000000480b2c	add	x0, sp, #0x28
0000000000480b30	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000480b34	mov	w21, #0x1
0000000000480b38	mov	x1, sp
0000000000480b3c	add	x2, sp, #0x28
0000000000480b40	mov	x0, x19
0000000000480b44	mov	w3, #0x31f
0000000000480b48	bl	0x574060 ; symbol stub for: __ZN22InternalErrorExceptionC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_i
0000000000480b4c	mov	w21, #0x0
0000000000480b50	adrp	x1, 506 ; 0x67a000
0000000000480b54	ldr	x1, [x1, #0x878] ; literal pool symbol address: __ZTI22InternalErrorException
0000000000480b58	adrp	x2, 505 ; 0x679000
0000000000480b5c	ldr	x2, [x2, #0x3a0] ; literal pool symbol address: __ZN22InternalErrorExceptionD1Ev
0000000000480b60	mov	x0, x19
0000000000480b64	bl	0x575a58 ; symbol stub for: ___cxa_throw
0000000000480b68	b	0x480bcc
0000000000480b6c	mov	w0, #0x20
0000000000480b70	bl	0x5759d4 ; symbol stub for: ___cxa_allocate_exception
0000000000480b74	mov	x19, x0
0000000000480b78	adrp	x1, 436 ; 0x634000
0000000000480b7c	add	x1, x1, #0xc60 ; literal pool for: "frag->GetPage()"
0000000000480b80	mov	x0, sp
0000000000480b84	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000480b88	adrp	x1, 436 ; 0x634000
0000000000480b8c	add	x1, x1, #0xbef ; literal pool for: "/Users/jenkins/workspace/DSK/develop/ChemDrawMac/source/ChemDraw/DLLs/ChemDrawBase/X-Platform/SequenceHelper.cpp"
0000000000480b90	add	x0, sp, #0x28
0000000000480b94	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000480b98	mov	w21, #0x1
0000000000480b9c	mov	x1, sp
0000000000480ba0	add	x2, sp, #0x28
0000000000480ba4	mov	x0, x19
0000000000480ba8	mov	w3, #0x320
0000000000480bac	bl	0x574060 ; symbol stub for: __ZN22InternalErrorExceptionC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_i
0000000000480bb0	mov	w21, #0x0
0000000000480bb4	adrp	x1, 506 ; 0x67a000
0000000000480bb8	ldr	x1, [x1, #0x878] ; literal pool symbol address: __ZTI22InternalErrorException
0000000000480bbc	adrp	x2, 505 ; 0x679000
0000000000480bc0	ldr	x2, [x2, #0x3a0] ; literal pool symbol address: __ZN22InternalErrorExceptionD1Ev
0000000000480bc4	mov	x0, x19
0000000000480bc8	bl	0x575a58 ; symbol stub for: ___cxa_throw
0000000000480bcc	brk	#0x1
0000000000480bd0	b	0x480bd8
0000000000480bd4	b	0x480c04
0000000000480bd8	mov	x20, x0
0000000000480bdc	ldrsb	w8, [sp, #0x3f]
0000000000480be0	tbz	w8, #0x1f, 0x480bec
0000000000480be4	ldr	x0, [sp, #0x28]
0000000000480be8	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000480bec	ldrsb	w8, [sp, #0x17]
0000000000480bf0	tbz	w8, #0x1f, 0x480bfc
0000000000480bf4	ldr	x0, [sp]
0000000000480bf8	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000480bfc	tbnz	w21, #0x0, 0x480c24
0000000000480c00	b	0x480c2c
0000000000480c04	mov	x20, x0
0000000000480c08	ldrsb	w8, [sp, #0x17]
0000000000480c0c	tbz	w8, #0x1f, 0x480c24
0000000000480c10	ldr	x0, [sp]
0000000000480c14	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000480c18	b	0x480c24
0000000000480c1c	b	0x480c20
0000000000480c20	mov	x20, x0
0000000000480c24	mov	x0, x19
0000000000480c28	bl	0x575a10 ; symbol stub for: ___cxa_free_exception
0000000000480c2c	mov	x0, x20
0000000000480c30	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `SequenceHelper::CalcPositionAndUpdateBond(CDAtom const&, CDAtom const&, CDBond&, double const*)`

- **符号原名**：`__ZN14SequenceHelper25CalcPositionAndUpdateBondERK6CDAtomS2_R6CDBondPKd`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：88 行

```asm
0000000000480c34	sub	sp, sp, #0xb0
0000000000480c38	stp	d13, d12, [sp, #0x40]
0000000000480c3c	stp	d11, d10, [sp, #0x50]
0000000000480c40	stp	d9, d8, [sp, #0x60]
0000000000480c44	stp	x24, x23, [sp, #0x70]
0000000000480c48	stp	x22, x21, [sp, #0x80]
0000000000480c4c	stp	x20, x19, [sp, #0x90]
0000000000480c50	stp	x29, x30, [sp, #0xa0]
0000000000480c54	add	x29, sp, #0xa0
0000000000480c58	mov	x19, x2
0000000000480c5c	mov	x22, x1
0000000000480c60	mov	x21, x0
0000000000480c64	mov	x20, x8
0000000000480c68	mov	w8, #0xff
0000000000480c6c	strb	w8, [sp, #0x3f]
0000000000480c70	stp	xzr, xzr, [x20, #0x8]
0000000000480c74	str	xzr, [x20]
0000000000480c78	cbz	x3, 0x480ce8
0000000000480c7c	mov	x23, x3
0000000000480c80	stp	xzr, xzr, [sp, #0x20]
0000000000480c84	str	xzr, [sp, #0x30]
0000000000480c88	ldr	x8, [x21]
0000000000480c8c	ldr	x9, [x8, #0x1f8]
0000000000480c90	add	x8, sp, #0x8
0000000000480c94	mov	x0, x21
0000000000480c98	blr	x9
0000000000480c9c	add	x1, sp, #0x8
0000000000480ca0	add	x2, sp, #0x3f
0000000000480ca4	add	x3, sp, #0x20
0000000000480ca8	mov	x0, x21
0000000000480cac	bl	__ZNK6CDAtom13GetHitAtomPosERKN2cs15PointTemplate3DIdEEPaPS2_
0000000000480cb0	ldr	d8, [x23]
0000000000480cb4	ldp	d10, d11, [sp, #0x20]
0000000000480cb8	ldr	d12, [sp, #0x30]
0000000000480cbc	mov	x0, x21
0000000000480cc0	mov	x1, x22
0000000000480cc4	bl	__ZNK6CDAtom30CalculateDesiredDistanceToAtomERKS_
0000000000480cc8	fmov	d9, d0
0000000000480ccc	fmov	d0, d8
0000000000480cd0	bl	0x575aac ; symbol stub for: ___sincos_stret
0000000000480cd4	fmadd	d1, d9, d1, d10
0000000000480cd8	fmadd	d0, d9, d0, d11
0000000000480cdc	stp	d1, d0, [x20]
0000000000480ce0	str	d12, [x20, #0x10]
0000000000480ce4	b	0x480d44
0000000000480ce8	stp	xzr, xzr, [sp, #0x20]
0000000000480cec	str	xzr, [sp, #0x30]
0000000000480cf0	mov	x0, x21
0000000000480cf4	mov	x1, x22
0000000000480cf8	bl	__ZNK6CDAtom30CalculateDesiredDistanceToAtomERKS_
0000000000480cfc	fmov	d8, d0
0000000000480d00	ldr	x8, [x21]
0000000000480d04	ldr	x9, [x8, #0x1f8]
0000000000480d08	add	x8, sp, #0x8
0000000000480d0c	mov	x0, x21
0000000000480d10	blr	x9
0000000000480d14	add	x1, sp, #0x8
0000000000480d18	add	x2, sp, #0x3f
0000000000480d1c	add	x5, sp, #0x20
0000000000480d20	mov	x0, x21
0000000000480d24	fmov	d0, d8
0000000000480d28	mov	x3, x20
0000000000480d2c	mov	w4, #0x1
0000000000480d30	bl	__ZNK6CDAtom16CalcBestPositionERKN2cs15PointTemplate3DIdEEdPaPS2_iPNSt3__16vectorIdNS7_9allocatorIdEEEE
0000000000480d34	ldr	x0, [sp, #0x20]
0000000000480d38	cbz	x0, 0x480d44
0000000000480d3c	str	x0, [sp, #0x28]
0000000000480d40	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000480d44	ldrsb	w8, [sp, #0x3f]
0000000000480d48	str	w8, [x19, #0x100]
0000000000480d4c	mov	w8, #-0x1
0000000000480d50	str	w8, [x19, #0x104]
0000000000480d54	ldp	x29, x30, [sp, #0xa0]
0000000000480d58	ldp	x20, x19, [sp, #0x90]
0000000000480d5c	ldp	x22, x21, [sp, #0x80]
0000000000480d60	ldp	x24, x23, [sp, #0x70]
0000000000480d64	ldp	d9, d8, [sp, #0x60]
0000000000480d68	ldp	d11, d10, [sp, #0x50]
0000000000480d6c	ldp	d13, d12, [sp, #0x40]
0000000000480d70	add	sp, sp, #0xb0
0000000000480d74	ret
0000000000480d78	mov	x19, x0
0000000000480d7c	ldr	x0, [sp, #0x20]
0000000000480d80	cbz	x0, 0x480d8c
0000000000480d84	str	x0, [sp, #0x28]
0000000000480d88	bl	0x5759a4 ; symbol stub for: __ZdlPv
0000000000480d8c	mov	x0, x19
0000000000480d90	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `SequenceHelper::GetBridgedBonds(CDObjectSet<CDObject> const&)`

- **符号原名**：`__ZN14SequenceHelper15GetBridgedBondsERK11CDObjectSetI8CDObjectE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：63 行

```asm
0000000000480d94	sub	sp, sp, #0x50
0000000000480d98	stp	x22, x21, [sp, #0x20]
0000000000480d9c	stp	x20, x19, [sp, #0x30]
0000000000480da0	stp	x29, x30, [sp, #0x40]
0000000000480da4	add	x29, sp, #0x40
0000000000480da8	mov	x1, x0
0000000000480dac	mov	x19, x8
0000000000480db0	str	xzr, [x8, #0x10]
0000000000480db4	str	xzr, [x8, #0x8]!
0000000000480db8	str	x8, [x19]
0000000000480dbc	mov	x8, sp
0000000000480dc0	add	x20, x8, #0x8
0000000000480dc4	stp	xzr, xzr, [sp, #0x8]
0000000000480dc8	str	x20, [sp]
0000000000480dcc	mov	x0, sp
0000000000480dd0	bl	__ZN11CDObjectSetI6CDBondE5UnionERKS_I8CDObjectE
0000000000480dd4	ldr	x21, [sp]
0000000000480dd8	cmp	x21, x20
0000000000480ddc	b.eq	0x480e48
0000000000480de0	ldr	x0, [x21, #0x20]
0000000000480de4	bl	__ZNK6CDBond21HasCyclicConnectivityEv
0000000000480de8	tbnz	w0, #0x0, 0x480df8
0000000000480dec	ldr	x0, [x21, #0x20]
0000000000480df0	bl	__ZNK6CDBond22HasBridgedConnectivityEv
0000000000480df4	cbz	w0, 0x480e10
0000000000480df8	ldr	x8, [x21, #0x20]
0000000000480dfc	str	x8, [sp, #0x18]
0000000000480e00	add	x1, sp, #0x18
0000000000480e04	add	x2, sp, #0x18
0000000000480e08	mov	x0, x19
0000000000480e0c	bl	__ZNSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
0000000000480e10	ldr	x9, [x21, #0x8]
0000000000480e14	cbz	x9, 0x480e28
0000000000480e18	mov	x8, x9
0000000000480e1c	ldr	x9, [x9]
0000000000480e20	cbnz	x9, 0x480e18
0000000000480e24	b	0x480e3c
0000000000480e28	ldr	x8, [x21, #0x10]
0000000000480e2c	ldr	x9, [x8]
0000000000480e30	cmp	x9, x21
0000000000480e34	mov	x21, x8
0000000000480e38	b.ne	0x480e28
0000000000480e3c	mov	x21, x8
0000000000480e40	cmp	x8, x20
0000000000480e44	b.ne	0x480de0
0000000000480e48	ldr	x1, [sp, #0x8]
0000000000480e4c	mov	x0, sp
0000000000480e50	bl	__ZNSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000480e54	ldp	x29, x30, [sp, #0x40]
0000000000480e58	ldp	x20, x19, [sp, #0x30]
0000000000480e5c	ldp	x22, x21, [sp, #0x20]
0000000000480e60	add	sp, sp, #0x50
0000000000480e64	ret
0000000000480e68	b	0x480e6c
0000000000480e6c	mov	x20, x0
0000000000480e70	ldr	x1, [sp, #0x8]
0000000000480e74	mov	x0, sp
0000000000480e78	bl	__ZNSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000480e7c	ldr	x1, [x19, #0x8]
0000000000480e80	mov	x0, x19
0000000000480e84	bl	__ZNSt3__16__treeIP6CDBond16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
0000000000480e88	mov	x0, x20
0000000000480e8c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `SequenceHelper::AddObjectsInResidue(std::__1::vector<CDObjectSet<CDObject>, std::__1::allocator<CDObjectSet<CDObject>>>&, CDAtom*, CDObjectSet<CDObject>&, CDObjectSet<CDAtom> const&)`

- **符号原名**：`__ZN14SequenceHelper19AddObjectsInResidueERNSt3__16vectorI11CDObjectSetI8CDObjectENS0_9allocatorIS4_EEEEP6CDAtomRS4_RKS2_IS9_E`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：61 行

```asm
000000000047edac	sub	sp, sp, #0x50
000000000047edb0	stp	x22, x21, [sp, #0x20]
000000000047edb4	stp	x20, x19, [sp, #0x30]
000000000047edb8	stp	x29, x30, [sp, #0x40]
000000000047edbc	add	x29, sp, #0x40
000000000047edc0	mov	x8, x3
000000000047edc4	mov	x19, x2
000000000047edc8	mov	x21, x1
000000000047edcc	mov	x20, x0
000000000047edd0	stp	xzr, xzr, [sp]
000000000047edd4	str	xzr, [sp, #0x10]
000000000047edd8	ldr	x1, [x8], #0x8
000000000047eddc	add	x0, sp, #0x18
000000000047ede0	mov	x3, sp
000000000047ede4	mov	x2, x8
000000000047ede8	bl	__ZNKSt3__111__copy_loopINS_17_ClassicAlgPolicyEEclB8ue170006INS_21__tree_const_iteratorIP6CDAtomPNS_11__tree_nodeIS6_PvEElEESB_NS_20back_insert_iteratorINS_6vectorIS6_NS_9allocatorIS6_EEEEEEEENS_4pairIT_T1_EESJ_T0_SK_
000000000047edec	mov	x0, sp
000000000047edf0	mov	x1, x21
000000000047edf4	mov	x2, x19
000000000047edf8	bl	__ZN14SequenceHelper19GetObjectsInResidueERKNSt3__16vectorIP6CDAtomNS0_9allocatorIS3_EEEES3_R11CDObjectSetI8CDObjectE
000000000047edfc	ldp	x21, x22, [x20]
000000000047ee00	cmp	x21, x22
000000000047ee04	b.eq	0x47ee44
000000000047ee08	ldr	x8, [x21, #0x10]
000000000047ee0c	ldr	x9, [x19, #0x10]
000000000047ee10	cmp	x8, x9
000000000047ee14	b.ne	0x47ee28
000000000047ee18	mov	x0, x21
000000000047ee1c	mov	x1, x19
000000000047ee20	bl	__ZNK5CDSetI8CDObject16CDInstanceIDLessIS0_EE8ContainsERKS3_
000000000047ee24	tbnz	w0, #0x0, 0x47ee38
000000000047ee28	add	x21, x21, #0x18
000000000047ee2c	cmp	x21, x22
000000000047ee30	b.ne	0x47ee08
000000000047ee34	mov	x21, x22
000000000047ee38	mov	x8, x21
000000000047ee3c	ldr	x21, [x20, #0x8]
000000000047ee40	b	0x47ee48
000000000047ee44	mov	x8, x21
000000000047ee48	cmp	x8, x21
000000000047ee4c	b.ne	0x47ee5c
000000000047ee50	mov	x0, x20
000000000047ee54	mov	x1, x19
000000000047ee58	bl	__ZNSt3__16vectorI11CDObjectSetI8CDObjectENS_9allocatorIS3_EEE9push_backB8ue170006ERKS3_
000000000047ee5c	ldr	x0, [sp]
000000000047ee60	cbz	x0, 0x47ee6c
000000000047ee64	str	x0, [sp, #0x8]
000000000047ee68	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000047ee6c	ldp	x29, x30, [sp, #0x40]
000000000047ee70	ldp	x20, x19, [sp, #0x30]
000000000047ee74	ldp	x22, x21, [sp, #0x20]
000000000047ee78	add	sp, sp, #0x50
000000000047ee7c	ret
000000000047ee80	b	0x47ee84
000000000047ee84	mov	x19, x0
000000000047ee88	ldr	x0, [sp]
000000000047ee8c	cbz	x0, 0x47ee98
000000000047ee90	str	x0, [sp, #0x8]
000000000047ee94	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000047ee98	mov	x0, x19
000000000047ee9c	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `SequenceHelper::FindShortestPathBetweenTermini(CDObjectSet<CDObject> const&, CDObjectSet<CDAtom>*, std::__1::vector<CDAtom*, std::__1::allocator<CDAtom*>>&, std::__1::vector<CDBond*, std::__1::allocator<CDBond*>>&)`

- **符号原名**：`__ZN14SequenceHelper30FindShortestPathBetweenTerminiERK11CDObjectSetI8CDObjectEPS0_I6CDAtomERNSt3__16vectorIPS5_NS8_9allocatorISA_EEEERNS9_IP6CDBondNSB_ISG_EEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：36 行

```asm
000000000047fe14	sub	sp, sp, #0x50
000000000047fe18	stp	x22, x21, [sp, #0x20]
000000000047fe1c	stp	x20, x19, [sp, #0x30]
000000000047fe20	stp	x29, x30, [sp, #0x40]
000000000047fe24	add	x29, sp, #0x40
000000000047fe28	mov	x19, x3
000000000047fe2c	mov	x20, x2
000000000047fe30	mov	x21, x1
000000000047fe34	add	x8, sp, #0x8
000000000047fe38	bl	__ZN14SequenceHelper11FindTerminiERK11CDObjectSetI8CDObjectE
000000000047fe3c	ldp	x0, x8, [sp, #0x8]
000000000047fe40	sub	x8, x8, x0
000000000047fe44	cmp	x8, #0x9
000000000047fe48	b.lo	0x47fe68
000000000047fe4c	ldp	x8, x1, [x0]
000000000047fe50	mov	x0, x8
000000000047fe54	mov	x2, x21
000000000047fe58	mov	x3, x20
000000000047fe5c	mov	x4, x19
000000000047fe60	bl	__Z28FindShortestPathBetweenAtomsP6CDAtomS0_P11CDObjectSetIS_ERNSt3__16vectorIS0_NS4_9allocatorIS0_EEEERNS5_IP6CDBondNS6_ISB_EEEE
000000000047fe64	ldr	x0, [sp, #0x8]
000000000047fe68	cbz	x0, 0x47fe74
000000000047fe6c	str	x0, [sp, #0x10]
000000000047fe70	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000047fe74	ldp	x29, x30, [sp, #0x40]
000000000047fe78	ldp	x20, x19, [sp, #0x30]
000000000047fe7c	ldp	x22, x21, [sp, #0x20]
000000000047fe80	add	sp, sp, #0x50
000000000047fe84	ret
000000000047fe88	mov	x19, x0
000000000047fe8c	ldr	x0, [sp, #0x8]
000000000047fe90	cbz	x0, 0x47fe9c
000000000047fe94	str	x0, [sp, #0x10]
000000000047fe98	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000047fe9c	mov	x0, x19
000000000047fea0	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `SequenceHelper::GetSequenceGraphs(std::__1::vector<CDFragment*, std::__1::allocator<CDFragment*>> const&)`

- **符号原名**：`__ZN14SequenceHelper17GetSequenceGraphsERKNSt3__16vectorIP10CDFragmentNS0_9allocatorIS3_EEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：35 行

```asm
0000000000480e90	sub	sp, sp, #0x40
0000000000480e94	stp	x22, x21, [sp, #0x10]
0000000000480e98	stp	x20, x19, [sp, #0x20]
0000000000480e9c	stp	x29, x30, [sp, #0x30]
0000000000480ea0	add	x29, sp, #0x30
0000000000480ea4	mov	x20, x0
0000000000480ea8	mov	x19, x8
0000000000480eac	stp	xzr, xzr, [x8]
0000000000480eb0	str	xzr, [x8, #0x10]
0000000000480eb4	ldp	x9, x8, [x0]
0000000000480eb8	sub	x8, x8, x9
0000000000480ebc	asr	x1, x8, #3
0000000000480ec0	mov	x0, x19
0000000000480ec4	bl	__ZNSt3__16vectorI13SequenceGraphNS_9allocatorIS1_EEE7reserveEm
0000000000480ec8	ldp	x21, x20, [x20]
0000000000480ecc	cmp	x21, x20
0000000000480ed0	b.eq	0x480eec
0000000000480ed4	ldr	x8, [x21]
0000000000480ed8	add	x1, x8, #0xf0
0000000000480edc	mov	x0, x19
0000000000480ee0	bl	__ZNSt3__16vectorI13SequenceGraphNS_9allocatorIS1_EEE12emplace_backIJRK11CDObjectSetI8CDObjectEEEERS1_DpOT_
0000000000480ee4	add	x21, x21, #0x8
0000000000480ee8	b	0x480ecc
0000000000480eec	ldp	x29, x30, [sp, #0x30]
0000000000480ef0	ldp	x20, x19, [sp, #0x20]
0000000000480ef4	ldp	x22, x21, [sp, #0x10]
0000000000480ef8	add	sp, sp, #0x40
0000000000480efc	ret
0000000000480f00	b	0x480f04
0000000000480f04	mov	x20, x0
0000000000480f08	str	x19, [sp, #0x8]
0000000000480f0c	add	x0, sp, #0x8
0000000000480f10	bl	__ZNSt3__16vectorI13SequenceGraphNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
0000000000480f14	mov	x0, x20
0000000000480f18	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `SequenceHelper::FindPrimaryAtomForMonomer(CDAtom&)`

- **符号原名**：`__ZN14SequenceHelper25FindPrimaryAtomForMonomerER6CDAtom`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：32 行

```asm
000000000047e528	sub	sp, sp, #0x50
000000000047e52c	stp	x22, x21, [sp, #0x20]
000000000047e530	stp	x20, x19, [sp, #0x30]
000000000047e534	stp	x29, x30, [sp, #0x40]
000000000047e538	add	x29, sp, #0x40
000000000047e53c	mov	x19, x0
000000000047e540	bl	__ZNK6CDAtom18GetExpandedResidueEv
000000000047e544	cbz	x0, 0x47e590
000000000047e548	mov	x20, x0
000000000047e54c	add	x8, sp, #0x8
000000000047e550	bl	__ZNK18CDChemicalProperty16GetExternalBondsEv
000000000047e554	ldp	x1, x21, [sp, #0x10]
000000000047e558	add	x0, sp, #0x8
000000000047e55c	bl	__ZNSt3__16__treeINS_12__value_typeIjP6CDBondEENS_19__map_value_compareIjS4_NS_4lessIjEELb1EEENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
000000000047e560	cbz	x21, 0x47e590
000000000047e564	add	x8, sp, #0x8
000000000047e568	mov	x0, x20
000000000047e56c	bl	__ZNK18CDChemicalProperty16GetExternalBondsEv
000000000047e570	ldp	x8, x1, [sp, #0x8]
000000000047e574	ldr	w20, [x8, #0x20]
000000000047e578	add	x0, sp, #0x8
000000000047e57c	bl	__ZNSt3__16__treeINS_12__value_typeIjP6CDBondEENS_19__map_value_compareIjS4_NS_4lessIjEELb1EEENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
000000000047e580	mov	x0, x19
000000000047e584	mov	x1, x20
000000000047e588	bl	__ZN18CDChemicalProperty27GetRAtomFromExpandedResidueERK6CDAtomi
000000000047e58c	cbnz	x0, 0x47e594
000000000047e590	mov	x0, x19
000000000047e594	ldp	x29, x30, [sp, #0x40]
000000000047e598	ldp	x20, x19, [sp, #0x30]
000000000047e59c	ldp	x22, x21, [sp, #0x20]
000000000047e5a0	add	sp, sp, #0x50
000000000047e5a4	ret
```

### `SequenceHelper::CollectAtomsOfMonomer(CDAtom&)`

- **符号原名**：`__ZN14SequenceHelper21CollectAtomsOfMonomerER6CDAtom`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：30 行

```asm
000000000047e4b0	sub	sp, sp, #0x30
000000000047e4b4	stp	x20, x19, [sp, #0x10]
000000000047e4b8	stp	x29, x30, [sp, #0x20]
000000000047e4bc	add	x29, sp, #0x20
000000000047e4c0	mov	x20, x0
000000000047e4c4	mov	x19, x8
000000000047e4c8	str	xzr, [x8, #0x10]
000000000047e4cc	str	xzr, [x8, #0x8]!
000000000047e4d0	str	x8, [x19]
000000000047e4d4	bl	__ZNK6CDAtom18GetExpandedResidueEv
000000000047e4d8	cbz	x0, 0x47e4ec
000000000047e4dc	add	x1, x0, #0x10
000000000047e4e0	mov	x0, x19
000000000047e4e4	bl	__ZN11CDObjectSetI6CDAtomE5UnionERKS_I8CDObjectE
000000000047e4e8	b	0x47e500
000000000047e4ec	str	x20, [sp, #0x8]
000000000047e4f0	add	x1, sp, #0x8
000000000047e4f4	add	x2, sp, #0x8
000000000047e4f8	mov	x0, x19
000000000047e4fc	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000047e500	ldp	x29, x30, [sp, #0x20]
000000000047e504	ldp	x20, x19, [sp, #0x10]
000000000047e508	add	sp, sp, #0x30
000000000047e50c	ret
000000000047e510	mov	x20, x0
000000000047e514	ldr	x1, [x19, #0x8]
000000000047e518	mov	x0, x19
000000000047e51c	bl	__ZNSt3__16__treeIP6CDAtom16CDInstanceIDLessIS1_ENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
000000000047e520	mov	x0, x20
000000000047e524	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `SequenceHelper::GetMonomerPosition(CDAtom const&)`

- **符号原名**：`__ZN14SequenceHelper18GetMonomerPositionERK6CDAtom`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：30 行

```asm
000000000047e5a8	sub	sp, sp, #0x40
000000000047e5ac	stp	x20, x19, [sp, #0x20]
000000000047e5b0	stp	x29, x30, [sp, #0x30]
000000000047e5b4	add	x29, sp, #0x30
000000000047e5b8	mov	x20, x0
000000000047e5bc	mov	x19, x8
000000000047e5c0	bl	__ZNK6CDAtom18GetExpandedResidueEv
000000000047e5c4	cbz	x0, 0x47e600
000000000047e5c8	mov	x8, sp
000000000047e5cc	mov	x0, x20
000000000047e5d0	bl	__ZN14SequenceHelper26GetBoundsOfExpandedResidueERK6CDAtom
000000000047e5d4	ldp	q0, q1, [sp]
000000000047e5d8	fadd.2d	v0, v0, v1
000000000047e5dc	fmov.2d	v1, #0.50000000
000000000047e5e0	fmul.2d	v0, v0, v1
000000000047e5e4	ext.16b	v0, v0, v0, #0x8
000000000047e5e8	str	q0, [x19]
000000000047e5ec	str	xzr, [x19, #0x10]
000000000047e5f0	ldp	x29, x30, [sp, #0x30]
000000000047e5f4	ldp	x20, x19, [sp, #0x20]
000000000047e5f8	add	sp, sp, #0x40
000000000047e5fc	ret
000000000047e600	ldr	x8, [x20]
000000000047e604	ldr	x1, [x8, #0x1f8]
000000000047e608	mov	x8, x19
000000000047e60c	mov	x0, x20
000000000047e610	ldp	x29, x30, [sp, #0x30]
000000000047e614	ldp	x20, x19, [sp, #0x20]
000000000047e618	add	sp, sp, #0x40
000000000047e61c	br	x1
```

### `SequenceHelper::GetMinTerm(std::__1::vector<CDAtom*, std::__1::allocator<CDAtom*>> const&)`

- **符号原名**：`__ZN14SequenceHelper10GetMinTermERKNSt3__16vectorIP6CDAtomNS0_9allocatorIS3_EEEE`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：29 行

```asm
000000000047fea4	sub	sp, sp, #0x60
000000000047fea8	stp	x29, x30, [sp, #0x50]
000000000047feac	add	x29, sp, #0x50
000000000047feb0	ldr	x8, [x0]
000000000047feb4	ldp	x9, x10, [x8]
000000000047feb8	stp	x9, x10, [x29, #-0x20]
000000000047febc	ldr	x8, [x8, #0x10]
000000000047fec0	stp	x9, x8, [sp, #0x20]
000000000047fec4	stp	x10, x8, [sp, #0x10]
000000000047fec8	ldur	q0, [x29, #-0x20]
000000000047fecc	stur	q0, [x29, #-0x10]
000000000047fed0	mov	w8, #0x7fffffff
000000000047fed4	str	x8, [sp, #0x8]
000000000047fed8	sub	x0, x29, #0x20
000000000047fedc	sub	x1, x29, #0x10
000000000047fee0	add	x2, sp, #0x8
000000000047fee4	bl	__ZN12_GLOBAL__N_119GetMinTermExtractedERNSt3__14pairIP6CDAtomS3_EES5_Rm
000000000047fee8	add	x0, sp, #0x20
000000000047feec	sub	x1, x29, #0x10
000000000047fef0	add	x2, sp, #0x8
000000000047fef4	bl	__ZN12_GLOBAL__N_119GetMinTermExtractedERNSt3__14pairIP6CDAtomS3_EES5_Rm
000000000047fef8	add	x0, sp, #0x10
000000000047fefc	sub	x1, x29, #0x10
000000000047ff00	add	x2, sp, #0x8
000000000047ff04	bl	__ZN12_GLOBAL__N_119GetMinTermExtractedERNSt3__14pairIP6CDAtomS3_EES5_Rm
000000000047ff08	ldp	x0, x1, [x29, #-0x10]
000000000047ff0c	ldp	x29, x30, [sp, #0x50]
000000000047ff10	add	sp, sp, #0x60
000000000047ff14	ret
```

### `SequenceHelper::CheckResidueAttachPoint(CDAtom*, int, CDBond**, CDAtom**)`

- **符号原名**：`__ZN14SequenceHelper23CheckResidueAttachPointEP6CDAtomiPP6CDBondPS1_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：22 行

```asm
000000000047e224	stp	x22, x21, [sp, #-0x30]!
000000000047e228	stp	x20, x19, [sp, #0x10]
000000000047e22c	stp	x29, x30, [sp, #0x20]
000000000047e230	add	x29, sp, #0x20
000000000047e234	mov	x19, x3
000000000047e238	mov	x21, x2
000000000047e23c	mov	x20, x0
000000000047e240	bl	__ZNK6CDAtom30GetExternalBondByAttachmentNumEj
000000000047e244	str	x0, [x21]
000000000047e248	cbz	x0, 0x47e264
000000000047e24c	ldp	x8, x9, [x0, #0xf0]
000000000047e250	cmp	x9, x20
000000000047e254	csel	x10, x8, xzr, eq
000000000047e258	cmp	x8, x20
000000000047e25c	csel	x8, x9, x10, eq
000000000047e260	str	x8, [x19]
000000000047e264	cmp	x0, #0x0
000000000047e268	cset	w0, ne
000000000047e26c	ldp	x29, x30, [sp, #0x20]
000000000047e270	ldp	x20, x19, [sp, #0x10]
000000000047e274	ldp	x22, x21, [sp], #0x30
000000000047e278	ret
```

