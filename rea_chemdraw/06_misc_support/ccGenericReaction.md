# 类反汇编规范：`ccGenericReaction`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：33

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ccGenericReaction::AtomsThatAreRNodes(ccMolecule const*) const` | 19 | Medium |
| `ccGenericReaction::RNodesInComponent(ccMolecule const*) const` | 19 | Medium |
| `ccGenericReaction::ccGenericReaction()` | 51 | Complex |
| `ccGenericReaction::Clear()` | 68 | Complex |
| `ccGenericReaction::ccGenericReaction()` | 1 | Trivial/Inline |
| `ccGenericReaction::ccGenericReaction(ccReaction const&)` | 51 | Complex |
| `ccGenericReaction::ccGenericReaction(ccReaction const&)` | 1 | Trivial/Inline |
| `ccGenericReaction::ccGenericReaction(ccGenericReaction const&)` | 132 | Complex |
| `ccGenericReaction::operator=(ccGenericReaction const&)` | 19 | Medium |
| `ccGenericReaction::ccGenericReaction(ccGenericReaction const&)` | 1 | Trivial/Inline |
| `ccGenericReaction::~ccGenericReaction()` | 59 | Complex |
| `ccGenericReaction::~ccGenericReaction()` | 1 | Trivial/Inline |
| `ccGenericReaction::~ccGenericReaction()` | 5 | Medium |
| `ccGenericReaction::operator=(ccReaction const&)` | 14 | Medium |
| `ccGenericReaction::Empty()` | 9 | Medium |
| `ccGenericReaction::Clone(unsigned int) const` | 30 | Medium |
| `ccGenericReaction::Modified()` | 1 | Trivial/Inline |
| `ccGenericReaction::IsLoaded(bool) const` | 34 | Complex |
| `ccGenericReaction::Analyze_Priv(ccErr**)` | 96 | Complex |
| `ccGenericReaction::ParseReaction()` | 1324 | Complex |
| `ccGenericReaction::PerceiveComponentRoles()` | 1000 | Complex |
| `ccGenericReaction::CheckComponentRoles()` | 859 | Complex |
| `ccGenericReaction::MoveNonGenericsIntoSeparateComponents()` | 195 | Complex |
| `ccGenericReaction::PerceiveComponentSymmetries()` | 421 | Complex |
| `ccGenericReaction::EnsureRsAreFullyMapped()` | 194 | Complex |
| `ccGenericReaction::Validate(unsigned int, ccErr**, ccErr**, bool*) const` | 198 | Complex |
| `ccGenericReaction::Exception::~Exception()` | 1 | Trivial/Inline |
| `ccGenericReaction::AtomsRNode(ccMolecule*, int) const` | 36 | Complex |
| `ccGenericReaction::Dump(unsigned int, int) const` | 517 | Complex |
| `ccGenericReaction::RNodesAtoms(ccMolecule*, int) const` | 51 | Complex |
| `ccGenericReaction::ObjType() const` | 2 | Trivial/Inline |
| `ccGenericReaction::Dump() const` | 3 | Trivial/Inline |
| `ccGenericReaction::Exception::~Exception()` | 5 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ccGenericReaction::ParseReaction()`

- **符号原名**：`__ZN17ccGenericReaction13ParseReactionEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：1324 行

```asm
00000000002a126c	stp	x28, x27, [sp, #-0x60]!
00000000002a1270	stp	x26, x25, [sp, #0x10]
00000000002a1274	stp	x24, x23, [sp, #0x20]
00000000002a1278	stp	x22, x21, [sp, #0x30]
00000000002a127c	stp	x20, x19, [sp, #0x40]
00000000002a1280	stp	x29, x30, [sp, #0x50]
00000000002a1284	add	x29, sp, #0x50
00000000002a1288	sub	sp, sp, #0x280
00000000002a128c	mov	x27, x0
00000000002a1290	ldr	x8, [x0]
00000000002a1294	ldr	x8, [x8, #0x128]
00000000002a1298	blr	x8
00000000002a129c	cbnz	w0, 0x2a24a0
00000000002a12a0	add	x28, x27, #0x160
00000000002a12a4	add	x19, x27, #0x168
00000000002a12a8	ldr	x1, [x27, #0x168]
00000000002a12ac	mov	x0, x28
00000000002a12b0	bl	__ZNSt3__16__treeINS_12__value_typeIP14ccReactionUnit5ccSetEENS_19__map_value_compareIS3_S5_NS_4lessIS3_EELb1EEENS_9allocatorIS5_EEE7destroyEPNS_11__tree_nodeIS5_PvEE
00000000002a12b4	stp	xzr, xzr, [x27, #0x168]
00000000002a12b8	str	x19, [x27, #0x160]
00000000002a12bc	mov	x0, x27
00000000002a12c0	bl	__ZN20ccMoleculeOrReaction14GetRGroupTableEv
00000000002a12c4	stp	x28, x0, [sp, #0x18]
00000000002a12c8	stp	xzr, xzr, [x29, #-0xe8]
00000000002a12cc	stur	xzr, [x29, #-0xd8]
00000000002a12d0	stp	xzr, xzr, [x29, #-0x100]
00000000002a12d4	stur	xzr, [x29, #-0xf0]
00000000002a12d8	add	x8, sp, #0x170
00000000002a12dc	add	x23, x8, #0x8
00000000002a12e0	stp	xzr, xzr, [sp, #0x178]
00000000002a12e4	str	x23, [sp, #0x170]
00000000002a12e8	ldp	x22, x8, [x27, #0xe8]
00000000002a12ec	cmp	x22, x8
00000000002a12f0	str	x27, [sp, #0x10]
00000000002a12f4	b.eq	0x2a1604
00000000002a12f8	add	x24, sp, #0xc0
00000000002a12fc	adrp	x19, 1795 ; 0x9a4000
00000000002a1300	ldr	x19, [x19, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000002a1304	mov	x25, #0x7ffffffffffffff8
00000000002a1308	mov	x26, #0x1fffffffffffffff
00000000002a130c	ldr	x8, [x22]
00000000002a1310	ldr	x9, [x8]
00000000002a1314	cbz	x9, 0x2a1408
00000000002a1318	ldp	x10, x11, [x9]
00000000002a131c	cmp	x10, x11
00000000002a1320	b.eq	0x2a1408
00000000002a1324	str	x9, [sp, #0xc0]
00000000002a1328	str	x24, [sp, #0x118]
00000000002a132c	add	x0, sp, #0x170
00000000002a1330	add	x1, sp, #0xc0
00000000002a1334	add	x3, sp, #0x118
00000000002a1338	add	x4, sp, #0x68
00000000002a133c	mov	x2, x19
00000000002a1340	bl	__ZNSt3__16__treeINS_12__value_typeIP14ccReactionUnitNS_6vectorIS3_NS_9allocatorIS3_EEEEEENS_19__map_value_compareIS3_S8_NS_4lessIS3_EELb1EEENS5_IS8_EEE25__emplace_unique_key_argsIS3_JRKNS_21piecewise_construct_tENS_5tupleIJOS3_EEENSJ_IJEEEEEENS_4pairINS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
00000000002a1344	mov	x20, x0
00000000002a1348	ldr	x8, [x22]
00000000002a134c	ldr	x27, [x8, #0x18]
00000000002a1350	ldr	x9, [x0, #0x30]
00000000002a1354	ldr	x8, [x0, #0x38]!
00000000002a1358	cmp	x9, x8
00000000002a135c	b.hs	0x2a1370
00000000002a1360	str	x27, [x9], #0x8
00000000002a1364	str	x9, [x20, #0x30]
00000000002a1368	ldr	x27, [sp, #0x10]
00000000002a136c	b	0x2a1404
00000000002a1370	add	x21, x20, #0x28
00000000002a1374	ldr	x10, [x21]
00000000002a1378	sub	x9, x9, x10
00000000002a137c	asr	x28, x9, #3
00000000002a1380	add	x9, x28, #0x1
00000000002a1384	lsr	x11, x9, #61
00000000002a1388	cbnz	x11, 0x2a2488
00000000002a138c	sub	x8, x8, x10
00000000002a1390	asr	x10, x8, #2
00000000002a1394	cmp	x10, x9
00000000002a1398	csel	x9, x10, x9, hi
00000000002a139c	cmp	x8, x25
00000000002a13a0	csel	x1, x9, x26, lo
00000000002a13a4	cbz	x1, 0x2a13b0
00000000002a13a8	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP14ccReactionUnitEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
00000000002a13ac	b	0x2a13b4
00000000002a13b0	mov	x0, #0x0
00000000002a13b4	add	x9, x0, x28, lsl #3
00000000002a13b8	mov	x10, x9
00000000002a13bc	str	x27, [x10], #0x8
00000000002a13c0	ldp	x11, x8, [x20, #0x28]
00000000002a13c4	cmp	x8, x11
00000000002a13c8	b.eq	0x2a13e8
00000000002a13cc	ldp	x27, x28, [sp, #0x10]
00000000002a13d0	ldr	x12, [x8, #-0x8]!
00000000002a13d4	str	x12, [x9, #-0x8]!
00000000002a13d8	cmp	x8, x11
00000000002a13dc	b.ne	0x2a13d0
00000000002a13e0	ldr	x8, [x21]
00000000002a13e4	b	0x2a13ec
00000000002a13e8	ldp	x27, x28, [sp, #0x10]
00000000002a13ec	add	x11, x0, x1, lsl #3
00000000002a13f0	stp	x9, x10, [x20, #0x28]
00000000002a13f4	str	x11, [x20, #0x38]
00000000002a13f8	cbz	x8, 0x2a1404
00000000002a13fc	mov	x0, x8
00000000002a1400	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002a1404	ldr	x8, [x22]
00000000002a1408	ldr	x9, [x8, #0x8]
00000000002a140c	cbz	x9, 0x2a1500
00000000002a1410	ldp	x10, x11, [x9]
00000000002a1414	cmp	x10, x11
00000000002a1418	b.eq	0x2a1500
00000000002a141c	str	x9, [sp, #0xc0]
00000000002a1420	str	x24, [sp, #0x118]
00000000002a1424	add	x0, sp, #0x170
00000000002a1428	add	x1, sp, #0xc0
00000000002a142c	add	x3, sp, #0x118
00000000002a1430	add	x4, sp, #0x68
00000000002a1434	mov	x2, x19
00000000002a1438	bl	__ZNSt3__16__treeINS_12__value_typeIP14ccReactionUnitNS_6vectorIS3_NS_9allocatorIS3_EEEEEENS_19__map_value_compareIS3_S8_NS_4lessIS3_EELb1EEENS5_IS8_EEE25__emplace_unique_key_argsIS3_JRKNS_21piecewise_construct_tENS_5tupleIJOS3_EEENSJ_IJEEEEEENS_4pairINS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
00000000002a143c	mov	x20, x0
00000000002a1440	ldr	x8, [x22]
00000000002a1444	ldr	x27, [x8, #0x18]
00000000002a1448	ldr	x9, [x0, #0x30]
00000000002a144c	ldr	x8, [x0, #0x38]!
00000000002a1450	cmp	x9, x8
00000000002a1454	b.hs	0x2a1468
00000000002a1458	str	x27, [x9], #0x8
00000000002a145c	str	x9, [x20, #0x30]
00000000002a1460	ldr	x27, [sp, #0x10]
00000000002a1464	b	0x2a14fc
00000000002a1468	add	x21, x20, #0x28
00000000002a146c	ldr	x10, [x21]
00000000002a1470	sub	x9, x9, x10
00000000002a1474	asr	x28, x9, #3
00000000002a1478	add	x9, x28, #0x1
00000000002a147c	lsr	x11, x9, #61
00000000002a1480	cbnz	x11, 0x2a2470
00000000002a1484	sub	x8, x8, x10
00000000002a1488	asr	x10, x8, #2
00000000002a148c	cmp	x10, x9
00000000002a1490	csel	x9, x10, x9, hi
00000000002a1494	cmp	x8, x25
00000000002a1498	csel	x1, x9, x26, lo
00000000002a149c	cbz	x1, 0x2a14a8
00000000002a14a0	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP14ccReactionUnitEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
00000000002a14a4	b	0x2a14ac
00000000002a14a8	mov	x0, #0x0
00000000002a14ac	add	x9, x0, x28, lsl #3
00000000002a14b0	mov	x10, x9
00000000002a14b4	str	x27, [x10], #0x8
00000000002a14b8	ldp	x11, x8, [x20, #0x28]
00000000002a14bc	cmp	x8, x11
00000000002a14c0	b.eq	0x2a14e0
00000000002a14c4	ldp	x27, x28, [sp, #0x10]
00000000002a14c8	ldr	x12, [x8, #-0x8]!
00000000002a14cc	str	x12, [x9, #-0x8]!
00000000002a14d0	cmp	x8, x11
00000000002a14d4	b.ne	0x2a14c8
00000000002a14d8	ldr	x8, [x21]
00000000002a14dc	b	0x2a14e4
00000000002a14e0	ldp	x27, x28, [sp, #0x10]
00000000002a14e4	add	x11, x0, x1, lsl #3
00000000002a14e8	stp	x9, x10, [x20, #0x28]
00000000002a14ec	str	x11, [x20, #0x38]
00000000002a14f0	cbz	x8, 0x2a14fc
00000000002a14f4	mov	x0, x8
00000000002a14f8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002a14fc	ldr	x8, [x22]
00000000002a1500	ldr	x8, [x8, #0x10]
00000000002a1504	cbz	x8, 0x2a15f4
00000000002a1508	ldp	x9, x10, [x8]
00000000002a150c	cmp	x9, x10
00000000002a1510	b.eq	0x2a15f4
00000000002a1514	str	x8, [sp, #0xc0]
00000000002a1518	str	x24, [sp, #0x118]
00000000002a151c	add	x0, sp, #0x170
00000000002a1520	add	x1, sp, #0xc0
00000000002a1524	add	x3, sp, #0x118
00000000002a1528	add	x4, sp, #0x68
00000000002a152c	mov	x2, x19
00000000002a1530	bl	__ZNSt3__16__treeINS_12__value_typeIP14ccReactionUnitNS_6vectorIS3_NS_9allocatorIS3_EEEEEENS_19__map_value_compareIS3_S8_NS_4lessIS3_EELb1EEENS5_IS8_EEE25__emplace_unique_key_argsIS3_JRKNS_21piecewise_construct_tENS_5tupleIJOS3_EEENSJ_IJEEEEEENS_4pairINS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
00000000002a1534	mov	x20, x0
00000000002a1538	ldr	x8, [x22]
00000000002a153c	ldr	x27, [x8, #0x18]
00000000002a1540	ldr	x9, [x0, #0x30]
00000000002a1544	ldr	x8, [x0, #0x38]!
00000000002a1548	cmp	x9, x8
00000000002a154c	b.hs	0x2a1560
00000000002a1550	str	x27, [x9], #0x8
00000000002a1554	str	x9, [x20, #0x30]
00000000002a1558	ldr	x27, [sp, #0x10]
00000000002a155c	b	0x2a15f4
00000000002a1560	add	x21, x20, #0x28
00000000002a1564	ldr	x10, [x21]
00000000002a1568	sub	x9, x9, x10
00000000002a156c	asr	x28, x9, #3
00000000002a1570	add	x9, x28, #0x1
00000000002a1574	lsr	x11, x9, #61
00000000002a1578	cbnz	x11, 0x2a247c
00000000002a157c	sub	x8, x8, x10
00000000002a1580	asr	x10, x8, #2
00000000002a1584	cmp	x10, x9
00000000002a1588	csel	x9, x10, x9, hi
00000000002a158c	cmp	x8, x25
00000000002a1590	csel	x1, x9, x26, lo
00000000002a1594	cbz	x1, 0x2a15a0
00000000002a1598	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP14ccReactionUnitEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
00000000002a159c	b	0x2a15a4
00000000002a15a0	mov	x0, #0x0
00000000002a15a4	add	x9, x0, x28, lsl #3
00000000002a15a8	mov	x10, x9
00000000002a15ac	str	x27, [x10], #0x8
00000000002a15b0	ldp	x11, x8, [x20, #0x28]
00000000002a15b4	cmp	x8, x11
00000000002a15b8	b.eq	0x2a15d8
00000000002a15bc	ldp	x27, x28, [sp, #0x10]
00000000002a15c0	ldr	x12, [x8, #-0x8]!
00000000002a15c4	str	x12, [x9, #-0x8]!
00000000002a15c8	cmp	x8, x11
00000000002a15cc	b.ne	0x2a15c0
00000000002a15d0	ldr	x8, [x21]
00000000002a15d4	b	0x2a15dc
00000000002a15d8	ldp	x27, x28, [sp, #0x10]
00000000002a15dc	add	x11, x0, x1, lsl #3
00000000002a15e0	stp	x9, x10, [x20, #0x28]
00000000002a15e4	str	x11, [x20, #0x38]
00000000002a15e8	cbz	x8, 0x2a15f4
00000000002a15ec	mov	x0, x8
00000000002a15f0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002a15f4	add	x22, x22, #0x8
00000000002a15f8	ldr	x8, [x27, #0xf0]
00000000002a15fc	cmp	x22, x8
00000000002a1600	b.ne	0x2a130c
00000000002a1604	add	x8, sp, #0x118
00000000002a1608	add	x19, x8, #0x8
00000000002a160c	stp	xzr, xzr, [sp, #0x120]
00000000002a1610	str	x19, [sp, #0x118]
00000000002a1614	add	x8, sp, #0xc0
00000000002a1618	add	x8, x8, #0x8
00000000002a161c	stp	xzr, xzr, [sp, #0xc8]
00000000002a1620	str	x8, [sp, #0xc0]
00000000002a1624	ldp	x21, x8, [x27, #0xd0]
00000000002a1628	cmp	x21, x8
00000000002a162c	b.eq	0x2a1b44
00000000002a1630	sub	x8, x29, #0x100
00000000002a1634	add	x20, x8, #0x10
00000000002a1638	mov	x22, #0x7ffffffffffffff8
00000000002a163c	mov	x24, #0x1fffffffffffffff
00000000002a1640	ldr	x12, [sp, #0x178]
00000000002a1644	cbz	x12, 0x2a1690
00000000002a1648	ldr	x8, [x21]
00000000002a164c	mov	x13, x23
00000000002a1650	mov	x9, x12
; ... (truncated 1074 instructions)
```

### `ccGenericReaction::PerceiveComponentRoles()`

- **符号原名**：`__ZN17ccGenericReaction22PerceiveComponentRolesEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：1000 行

```asm
00000000002a271c	stp	x28, x27, [sp, #-0x60]!
00000000002a2720	stp	x26, x25, [sp, #0x10]
00000000002a2724	stp	x24, x23, [sp, #0x20]
00000000002a2728	stp	x22, x21, [sp, #0x30]
00000000002a272c	stp	x20, x19, [sp, #0x40]
00000000002a2730	stp	x29, x30, [sp, #0x50]
00000000002a2734	add	x29, sp, #0x50
00000000002a2738	sub	sp, sp, #0x200
00000000002a273c	ldp	x20, x8, [x0, #0xe8]
00000000002a2740	cmp	x20, x8
00000000002a2744	b.eq	0x2a3384
00000000002a2748	mov	x22, x0
00000000002a274c	ldp	x8, x9, [x0, #0xd0]
00000000002a2750	cmp	x8, x9
00000000002a2754	b.eq	0x2a3384
00000000002a2758	sub	x8, x29, #0x80
00000000002a275c	add	x19, x8, #0x8
00000000002a2760	stp	xzr, xzr, [x29, #-0x78]
00000000002a2764	stp	xzr, x19, [x29, #-0x88]
00000000002a2768	sub	x8, x29, #0x98
00000000002a276c	add	x23, x8, #0x8
00000000002a2770	stp	x23, xzr, [x29, #-0x98]
00000000002a2774	sub	x0, x29, #0xf0
00000000002a2778	mov	w1, #-0x1
00000000002a277c	bl	__ZN5ccSetC1Ei
00000000002a2780	mov	w21, #0x0
00000000002a2784	cmp	w21, #0x1
00000000002a2788	b.eq	0x2a2798
00000000002a278c	cbnz	w21, 0x2a27a4
00000000002a2790	ldr	x8, [x20]
00000000002a2794	b	0x2a27ac
00000000002a2798	ldr	x8, [x20]
00000000002a279c	add	x8, x8, #0x8
00000000002a27a0	b	0x2a27ac
00000000002a27a4	ldr	x8, [x20]
00000000002a27a8	add	x8, x8, #0x10
00000000002a27ac	ldr	x8, [x8]
00000000002a27b0	str	x8, [sp, #0xf0]
00000000002a27b4	cbz	x8, 0x2a27c8
00000000002a27b8	sub	x0, x29, #0x80
00000000002a27bc	add	x1, sp, #0xf0
00000000002a27c0	add	x2, sp, #0xf0
00000000002a27c4	bl	__ZNSt3__16__treeIP14ccReactionUnitNS_4lessIS2_EENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
00000000002a27c8	add	w21, w21, #0x1
00000000002a27cc	cmp	w21, #0x3
00000000002a27d0	b.ne	0x2a2784
00000000002a27d4	ldr	x8, [x20]
00000000002a27d8	ldr	x8, [x8, #0x18]
00000000002a27dc	cbz	x8, 0x2a2800
00000000002a27e0	ldp	x9, x10, [x8]
00000000002a27e4	cmp	x9, x10
00000000002a27e8	b.eq	0x2a2800
00000000002a27ec	str	x8, [sp, #0xf0]
00000000002a27f0	sub	x0, x29, #0x98
00000000002a27f4	add	x1, sp, #0xf0
00000000002a27f8	add	x2, sp, #0xf0
00000000002a27fc	bl	__ZNSt3__16__treeIP14ccReactionUnitNS_4lessIS2_EENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
00000000002a2800	sub	x0, x29, #0xf0
00000000002a2804	bl	__ZN5ccSetD1Ev
00000000002a2808	add	x20, x20, #0x8
00000000002a280c	ldr	x8, [x22, #0xf0]
00000000002a2810	cmp	x20, x8
00000000002a2814	b.ne	0x2a2774
00000000002a2818	ldur	x20, [x29, #-0x80]
00000000002a281c	add	x8, sp, #0x148
00000000002a2820	add	x8, x8, #0x8
00000000002a2824	stp	xzr, xzr, [sp, #0x150]
00000000002a2828	str	x8, [sp, #0x148]
00000000002a282c	cmp	x20, x19
00000000002a2830	b.eq	0x2a28d4
00000000002a2834	ldur	x12, [x29, #-0x90]
00000000002a2838	cbz	x12, 0x2a2894
00000000002a283c	add	x1, x20, #0x20
00000000002a2840	ldr	x8, [x1]
00000000002a2844	mov	x13, x23
00000000002a2848	mov	x9, x12
00000000002a284c	mov	x10, x13
00000000002a2850	ldr	x11, [x12, #0x20]
00000000002a2854	add	x12, x12, #0x8
00000000002a2858	cmp	x11, x8
00000000002a285c	csel	x12, x12, x9, lo
00000000002a2860	csel	x13, x13, x9, lo
00000000002a2864	ldr	x12, [x12]
00000000002a2868	cbnz	x12, 0x2a2848
00000000002a286c	cmp	x13, x23
00000000002a2870	b.eq	0x2a2894
00000000002a2874	cmp	x11, x8
00000000002a2878	csel	x9, x10, x9, lo
00000000002a287c	ldr	x9, [x9, #0x20]
00000000002a2880	cmp	x8, x9
00000000002a2884	b.lo	0x2a2894
00000000002a2888	add	x0, sp, #0x148
00000000002a288c	mov	x2, x1
00000000002a2890	bl	__ZNSt3__16__treeIP14ccReactionUnitNS_4lessIS2_EENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
00000000002a2894	ldr	x9, [x20, #0x8]
00000000002a2898	cbz	x9, 0x2a28ac
00000000002a289c	mov	x8, x9
00000000002a28a0	ldr	x9, [x9]
00000000002a28a4	cbnz	x9, 0x2a289c
00000000002a28a8	b	0x2a28c0
00000000002a28ac	ldr	x8, [x20, #0x10]
00000000002a28b0	ldr	x9, [x8]
00000000002a28b4	cmp	x9, x20
00000000002a28b8	mov	x20, x8
00000000002a28bc	b.ne	0x2a28ac
00000000002a28c0	mov	x20, x8
00000000002a28c4	cmp	x8, x19
00000000002a28c8	b.ne	0x2a2834
00000000002a28cc	ldr	x8, [sp, #0x158]
00000000002a28d0	b	0x2a28d8
00000000002a28d4	mov	x8, #0x0
00000000002a28d8	ldur	x9, [x29, #-0x70]
00000000002a28dc	cmp	x9, x8
00000000002a28e0	b.eq	0x2a3400
00000000002a28e4	str	x22, [sp, #0x8]
00000000002a28e8	sub	x0, x29, #0xf0
00000000002a28ec	mov	w1, #-0x1
00000000002a28f0	bl	__ZN5ccSetC1Ei
00000000002a28f4	ldur	x25, [x29, #-0x80]
00000000002a28f8	cmp	x25, x19
00000000002a28fc	b.eq	0x2a2a90
00000000002a2900	ldr	x8, [sp, #0x8]
00000000002a2904	add	x21, x8, #0x148
00000000002a2908	add	x20, x8, #0x1f0
00000000002a290c	add	x24, sp, #0xe8
00000000002a2910	adrp	x22, 1794 ; 0x9a4000
00000000002a2914	ldr	x22, [x22, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000002a2918	mov	w26, #0x5
00000000002a291c	add	x0, sp, #0xf0
00000000002a2920	mov	w1, #-0x1
00000000002a2924	bl	__ZN5ccSetC1Ei
00000000002a2928	ldur	x12, [x29, #-0x90]
00000000002a292c	ldr	x8, [x25, #0x20]
00000000002a2930	cbz	x12, 0x2a2978
00000000002a2934	mov	x13, x23
00000000002a2938	mov	x9, x12
00000000002a293c	mov	x10, x13
00000000002a2940	ldr	x11, [x12, #0x20]
00000000002a2944	add	x12, x12, #0x8
00000000002a2948	cmp	x11, x8
00000000002a294c	csel	x12, x12, x9, lo
00000000002a2950	csel	x13, x13, x9, lo
00000000002a2954	ldr	x12, [x12]
00000000002a2958	cbnz	x12, 0x2a2938
00000000002a295c	cmp	x13, x23
00000000002a2960	b.eq	0x2a2978
00000000002a2964	cmp	x11, x8
00000000002a2968	csel	x9, x10, x9, lo
00000000002a296c	ldr	x9, [x9, #0x20]
00000000002a2970	cmp	x8, x9
00000000002a2974	b.hs	0x2a2a44
00000000002a2978	ldr	x27, [x8]
00000000002a297c	ldr	x8, [x8, #0x8]
00000000002a2980	cmp	x27, x8
00000000002a2984	b.eq	0x2a2a44
00000000002a2988	ldr	x8, [x27]
00000000002a298c	str	x8, [sp, #0xe8]
00000000002a2990	str	x24, [sp, #0x20]
00000000002a2994	add	x1, sp, #0xe8
00000000002a2998	add	x3, sp, #0x20
00000000002a299c	add	x4, sp, #0xd0
00000000002a29a0	mov	x0, x21
00000000002a29a4	mov	x2, x22
00000000002a29a8	bl	__ZNSt3__16__treeINS_12__value_typeIPK10ccMolecule5ccSetEENS_19__map_value_compareIS4_S6_NS_4lessIS4_EELb1EEENS_9allocatorIS6_EEE25__emplace_unique_key_argsIS4_JRKNS_21piecewise_construct_tENS_5tupleIJRKS4_EEENSI_IJEEEEEENS_4pairINS_15__tree_iteratorIS6_PNS_11__tree_nodeIS6_PvEElEEbEERKT_DpOT0_
00000000002a29ac	ldr	w8, [x0, #0x78]
00000000002a29b0	cmn	w8, #0x1
00000000002a29b4	b.eq	0x2a2a38
00000000002a29b8	ldur	w8, [x29, #-0xa0]
00000000002a29bc	cmn	w8, #0x1
00000000002a29c0	b.eq	0x2a29f0
00000000002a29c4	str	x24, [sp, #0x20]
00000000002a29c8	add	x1, sp, #0xe8
00000000002a29cc	add	x3, sp, #0x20
00000000002a29d0	add	x4, sp, #0xd0
00000000002a29d4	mov	x0, x21
00000000002a29d8	mov	x2, x22
00000000002a29dc	bl	__ZNSt3__16__treeINS_12__value_typeIPK10ccMolecule5ccSetEENS_19__map_value_compareIS4_S6_NS_4lessIS4_EELb1EEENS_9allocatorIS6_EEE25__emplace_unique_key_argsIS4_JRKNS_21piecewise_construct_tENS_5tupleIJRKS4_EEENSI_IJEEEEEENS_4pairINS_15__tree_iteratorIS6_PNS_11__tree_nodeIS6_PvEElEEbEERKT_DpOT0_
00000000002a29e0	add	x1, x0, #0x28
00000000002a29e4	sub	x0, x29, #0xf0
00000000002a29e8	bl	__ZNK5ccSet10IntersectsERKS_
00000000002a29ec	cbnz	w0, 0x2a3268
00000000002a29f0	str	x24, [sp, #0x20]
00000000002a29f4	add	x1, sp, #0xe8
00000000002a29f8	add	x3, sp, #0x20
00000000002a29fc	add	x4, sp, #0xd0
00000000002a2a00	mov	x0, x20
00000000002a2a04	mov	x2, x22
00000000002a2a08	bl	__ZNSt3__16__treeINS_12__value_typeIP10ccMoleculejEENS_19__map_value_compareIS3_S4_NS_4lessIS3_EELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIS3_JRKNS_21piecewise_construct_tENS_5tupleIJRKS3_EEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
00000000002a2a0c	str	w26, [x0, #0x28]
00000000002a2a10	str	x24, [sp, #0x20]
00000000002a2a14	add	x1, sp, #0xe8
00000000002a2a18	add	x3, sp, #0x20
00000000002a2a1c	add	x4, sp, #0xd0
00000000002a2a20	mov	x0, x21
00000000002a2a24	mov	x2, x22
00000000002a2a28	bl	__ZNSt3__16__treeINS_12__value_typeIPK10ccMolecule5ccSetEENS_19__map_value_compareIS4_S6_NS_4lessIS4_EELb1EEENS_9allocatorIS6_EEE25__emplace_unique_key_argsIS4_JRKNS_21piecewise_construct_tENS_5tupleIJRKS4_EEENSI_IJEEEEEENS_4pairINS_15__tree_iteratorIS6_PNS_11__tree_nodeIS6_PvEElEEbEERKT_DpOT0_
00000000002a2a2c	add	x1, x0, #0x28
00000000002a2a30	add	x0, sp, #0xf0
00000000002a2a34	bl	__ZN5ccSetpLERKS_
00000000002a2a38	add	x27, x27, #0x8
00000000002a2a3c	ldr	x8, [x25, #0x20]
00000000002a2a40	b	0x2a297c
00000000002a2a44	sub	x0, x29, #0xf0
00000000002a2a48	add	x1, sp, #0xf0
00000000002a2a4c	bl	__ZN5ccSetpLERKS_
00000000002a2a50	add	x0, sp, #0xf0
00000000002a2a54	bl	__ZN5ccSetD1Ev
00000000002a2a58	ldr	x9, [x25, #0x8]
00000000002a2a5c	cbz	x9, 0x2a2a70
00000000002a2a60	mov	x8, x9
00000000002a2a64	ldr	x9, [x9]
00000000002a2a68	cbnz	x9, 0x2a2a60
00000000002a2a6c	b	0x2a2a84
00000000002a2a70	ldr	x8, [x25, #0x10]
00000000002a2a74	ldr	x9, [x8]
00000000002a2a78	cmp	x9, x25
00000000002a2a7c	mov	x25, x8
00000000002a2a80	b.ne	0x2a2a70
00000000002a2a84	mov	x25, x8
00000000002a2a88	cmp	x8, x19
00000000002a2a8c	b.ne	0x2a291c
00000000002a2a90	add	x0, sp, #0xf0
00000000002a2a94	sub	x1, x29, #0x98
00000000002a2a98	bl	__ZNSt3__13setIP14ccReactionUnitNS_4lessIS2_EENS_9allocatorIS2_EEEC2B8ue170006ERKS7_
00000000002a2a9c	ldr	x8, [sp, #0x100]
00000000002a2aa0	cbz	x8, 0x2a2e78
00000000002a2aa4	add	x9, sp, #0xf0
00000000002a2aa8	add	x9, x9, #0x8
00000000002a2aac	str	x9, [sp, #0x18]
00000000002a2ab0	ldr	x9, [sp, #0x8]
00000000002a2ab4	add	x20, x9, #0x148
00000000002a2ab8	add	x21, x9, #0x1f0
00000000002a2abc	add	x27, x9, #0x1f8
00000000002a2ac0	ldr	x9, [x9, #0xf0]
00000000002a2ac4	adrp	x22, 1794 ; 0x9a4000
00000000002a2ac8	ldr	x22, [x22, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000002a2acc	ldr	x10, [sp, #0x8]
00000000002a2ad0	ldr	x19, [x10, #0xe8]
00000000002a2ad4	cmp	x19, x9
00000000002a2ad8	b.eq	0x2a2e74
00000000002a2adc	ldr	x8, [sp, #0xf8]
00000000002a2ae0	cbz	x8, 0x2a2bbc
00000000002a2ae4	ldr	x9, [x19]
00000000002a2ae8	ldr	x15, [x9, #0x18]
00000000002a2aec	ldr	x13, [sp, #0x18]
00000000002a2af0	mov	x14, x8
00000000002a2af4	mov	x10, x14
00000000002a2af8	mov	x11, x13
00000000002a2afc	ldr	x12, [x14, #0x20]
00000000002a2b00	add	x13, x14, #0x8
; ... (truncated 750 instructions)
```

### `ccGenericReaction::CheckComponentRoles()`

- **符号原名**：`__ZN17ccGenericReaction19CheckComponentRolesEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：859 行

```asm
00000000002a36bc	stp	x28, x27, [sp, #-0x60]!
00000000002a36c0	stp	x26, x25, [sp, #0x10]
00000000002a36c4	stp	x24, x23, [sp, #0x20]
00000000002a36c8	stp	x22, x21, [sp, #0x30]
00000000002a36cc	stp	x20, x19, [sp, #0x40]
00000000002a36d0	stp	x29, x30, [sp, #0x50]
00000000002a36d4	add	x29, sp, #0x50
00000000002a36d8	sub	sp, sp, #0x1b0
00000000002a36dc	mov	x19, x0
00000000002a36e0	bl	__ZN20ccMoleculeOrReaction14GetRGroupTableEv
00000000002a36e4	mov	x27, x0
00000000002a36e8	ldr	x21, [x19, #0x190]
00000000002a36ec	add	x26, x19, #0x198
00000000002a36f0	cmp	x21, x26
00000000002a36f4	b.eq	0x2a378c
00000000002a36f8	add	x20, x19, #0x178
00000000002a36fc	adrp	x22, 1793 ; 0x9a4000
00000000002a3700	ldr	x22, [x22, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000002a3704	add	x1, x21, #0x20
00000000002a3708	stur	x1, [x29, #-0xb8]
00000000002a370c	sub	x3, x29, #0xb8
00000000002a3710	add	x4, sp, #0xf0
00000000002a3714	mov	x0, x20
00000000002a3718	mov	x2, x22
00000000002a371c	bl	__ZNSt3__16__treeINS_12__value_typeIPK10ccMolecule5ccSetEENS_19__map_value_compareIS4_S6_NS_4lessIS4_EELb1EEENS_9allocatorIS6_EEE25__emplace_unique_key_argsIS4_JRKNS_21piecewise_construct_tENS_5tupleIJRKS4_EEENSI_IJEEEEEENS_4pairINS_15__tree_iteratorIS6_PNS_11__tree_nodeIS6_PvEElEEbEERKT_DpOT0_
00000000002a3720	add	x23, x0, #0x28
00000000002a3724	ldr	x0, [x21, #0x20]
00000000002a3728	bl	__ZNK10ccMolecule12GetAlphaSetsEv
00000000002a372c	sub	x8, x29, #0xb8
00000000002a3730	mov	x1, x23
00000000002a3734	bl	__ZNK5ccAlf8Alpha_AAERK5ccSet
00000000002a3738	sub	x0, x29, #0xb8
00000000002a373c	mov	x1, x23
00000000002a3740	bl	__ZNK5ccSet10IntersectsERKS_
00000000002a3744	mov	x23, x0
00000000002a3748	sub	x0, x29, #0xb8
00000000002a374c	bl	__ZN5ccSetD1Ev
00000000002a3750	cbnz	w23, 0x2a4080
00000000002a3754	ldr	x9, [x21, #0x8]
00000000002a3758	cbz	x9, 0x2a376c
00000000002a375c	mov	x8, x9
00000000002a3760	ldr	x9, [x9]
00000000002a3764	cbnz	x9, 0x2a375c
00000000002a3768	b	0x2a3780
00000000002a376c	ldr	x8, [x21, #0x10]
00000000002a3770	ldr	x9, [x8]
00000000002a3774	cmp	x9, x21
00000000002a3778	mov	x21, x8
00000000002a377c	b.ne	0x2a376c
00000000002a3780	mov	x21, x8
00000000002a3784	cmp	x8, x26
00000000002a3788	b.ne	0x2a3704
00000000002a378c	ldp	x28, x8, [x19, #0xd0]
00000000002a3790	cmp	x28, x8
00000000002a3794	b.eq	0x2a38a8
00000000002a3798	add	x22, x19, #0x148
00000000002a379c	mov	w20, #0x1
00000000002a37a0	adrp	x24, 1793 ; 0x9a4000
00000000002a37a4	ldr	x24, [x24, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000002a37a8	sub	x0, x29, #0xb8
00000000002a37ac	mov	w1, #-0x1
00000000002a37b0	bl	__ZN5ccSetC1Ei
00000000002a37b4	ldr	x8, [x28]
00000000002a37b8	ldr	x23, [x8]
00000000002a37bc	ldr	x9, [x8, #0x8]
00000000002a37c0	cmp	x23, x9
00000000002a37c4	b.eq	0x2a3888
00000000002a37c8	ldr	x11, [x26]
00000000002a37cc	cbz	x11, 0x2a3880
00000000002a37d0	ldr	x9, [x23]
00000000002a37d4	mov	x10, x26
00000000002a37d8	ldr	x12, [x11, #0x20]
00000000002a37dc	add	x13, x11, #0x8
00000000002a37e0	cmp	x12, x9
00000000002a37e4	csel	x12, x13, x11, lo
00000000002a37e8	csel	x10, x10, x11, lo
00000000002a37ec	ldr	x11, [x12]
00000000002a37f0	cbnz	x11, 0x2a37d8
00000000002a37f4	cmp	x10, x26
00000000002a37f8	b.eq	0x2a3880
00000000002a37fc	ldr	x10, [x10, #0x20]
00000000002a3800	cmp	x9, x10
00000000002a3804	b.lo	0x2a3880
00000000002a3808	str	x23, [sp, #0xd0]
00000000002a380c	add	x3, sp, #0xd0
00000000002a3810	add	x4, sp, #0xb0
00000000002a3814	mov	x0, x22
00000000002a3818	mov	x1, x23
00000000002a381c	mov	x2, x24
00000000002a3820	bl	__ZNSt3__16__treeINS_12__value_typeIPK10ccMolecule5ccSetEENS_19__map_value_compareIS4_S6_NS_4lessIS4_EELb1EEENS_9allocatorIS6_EEE25__emplace_unique_key_argsIS4_JRKNS_21piecewise_construct_tENS_5tupleIJRKS4_EEENSI_IJEEEEEENS_4pairINS_15__tree_iteratorIS6_PNS_11__tree_nodeIS6_PvEElEEbEERKT_DpOT0_
00000000002a3824	add	x0, x0, #0x28
00000000002a3828	add	x8, sp, #0xf0
00000000002a382c	sub	x1, x29, #0xb8
00000000002a3830	bl	__ZNK5ccSetanERKS_
00000000002a3834	add	x0, sp, #0xf0
00000000002a3838	mov	w1, #-0x1
00000000002a383c	bl	__ZNK5ccSet7NextMemEi
00000000002a3840	mov	x25, x0
00000000002a3844	add	x0, sp, #0xf0
00000000002a3848	bl	__ZN5ccSetD1Ev
00000000002a384c	cmn	w25, #0x1
00000000002a3850	b.ne	0x2a3d44
00000000002a3854	str	x23, [sp, #0xf0]
00000000002a3858	add	x3, sp, #0xf0
00000000002a385c	add	x4, sp, #0xd0
00000000002a3860	mov	x0, x22
00000000002a3864	mov	x1, x23
00000000002a3868	mov	x2, x24
00000000002a386c	bl	__ZNSt3__16__treeINS_12__value_typeIPK10ccMolecule5ccSetEENS_19__map_value_compareIS4_S6_NS_4lessIS4_EELb1EEENS_9allocatorIS6_EEE25__emplace_unique_key_argsIS4_JRKNS_21piecewise_construct_tENS_5tupleIJRKS4_EEENSI_IJEEEEEENS_4pairINS_15__tree_iteratorIS6_PNS_11__tree_nodeIS6_PvEElEEbEERKT_DpOT0_
00000000002a3870	add	x1, x0, #0x28
00000000002a3874	sub	x0, x29, #0xb8
00000000002a3878	bl	__ZN5ccSetpLERKS_
00000000002a387c	ldr	x8, [x28]
00000000002a3880	add	x23, x23, #0x8
00000000002a3884	b	0x2a37bc
00000000002a3888	sub	x0, x29, #0xb8
00000000002a388c	bl	__ZN5ccSetD1Ev
00000000002a3890	add	x28, x28, #0x8
00000000002a3894	add	w20, w20, #0x1
00000000002a3898	ldr	x8, [x19, #0xd8]
00000000002a389c	cmp	x28, x8
00000000002a38a0	b.ne	0x2a37a8
00000000002a38a4	b	0x2a38ac
00000000002a38a8	mov	w20, #0x1
00000000002a38ac	str	x27, [sp]
00000000002a38b0	ldp	x28, x8, [x19, #0xe8]
00000000002a38b4	cmp	x28, x8
00000000002a38b8	b.eq	0x2a3a9c
00000000002a38bc	add	x23, x19, #0x1f0
00000000002a38c0	add	x22, x19, #0x148
00000000002a38c4	adrp	x24, 1793 ; 0x9a4000
00000000002a38c8	ldr	x24, [x24, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000002a38cc	sub	x0, x29, #0xb8
00000000002a38d0	mov	w1, #-0x1
00000000002a38d4	bl	__ZN5ccSetC1Ei
00000000002a38d8	mov	w27, #0x0
00000000002a38dc	mov	w26, #0x0
00000000002a38e0	cmp	w27, #0x1
00000000002a38e4	b.eq	0x2a38f4
00000000002a38e8	cbnz	w27, 0x2a3900
00000000002a38ec	ldr	x8, [x28]
00000000002a38f0	b	0x2a3908
00000000002a38f4	ldr	x8, [x28]
00000000002a38f8	add	x8, x8, #0x8
00000000002a38fc	b	0x2a3908
00000000002a3900	ldr	x8, [x28]
00000000002a3904	add	x8, x8, #0x10
00000000002a3908	ldr	x21, [x8]
00000000002a390c	cbz	x21, 0x2a3990
00000000002a3910	ldr	x25, [x21]
00000000002a3914	ldr	x8, [x21, #0x8]
00000000002a3918	cmp	x25, x8
00000000002a391c	b.eq	0x2a3990
00000000002a3920	str	x25, [sp, #0xf0]
00000000002a3924	add	x3, sp, #0xf0
00000000002a3928	add	x4, sp, #0xd0
00000000002a392c	mov	x0, x23
00000000002a3930	mov	x1, x25
00000000002a3934	mov	x2, x24
00000000002a3938	bl	__ZNSt3__16__treeINS_12__value_typeIP10ccMoleculejEENS_19__map_value_compareIS3_S4_NS_4lessIS3_EELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIS3_JRKNS_21piecewise_construct_tENS_5tupleIJRKS3_EEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
00000000002a393c	ldrb	w8, [x0, #0x28]
00000000002a3940	tbz	w8, #0x0, 0x2a3984
00000000002a3944	ldr	x8, [x28]
00000000002a3948	ldr	x8, [x8, #0x18]
00000000002a394c	cbz	x8, 0x2a3abc
00000000002a3950	ldp	x9, x8, [x8]
00000000002a3954	cmp	x9, x8
00000000002a3958	b.eq	0x2a3abc
00000000002a395c	str	x25, [sp, #0xf0]
00000000002a3960	add	x3, sp, #0xf0
00000000002a3964	add	x4, sp, #0xd0
00000000002a3968	mov	x0, x22
00000000002a396c	mov	x1, x25
00000000002a3970	mov	x2, x24
00000000002a3974	bl	__ZNSt3__16__treeINS_12__value_typeIPK10ccMolecule5ccSetEENS_19__map_value_compareIS4_S6_NS_4lessIS4_EELb1EEENS_9allocatorIS6_EEE25__emplace_unique_key_argsIS4_JRKNS_21piecewise_construct_tENS_5tupleIJRKS4_EEENSI_IJEEEEEENS_4pairINS_15__tree_iteratorIS6_PNS_11__tree_nodeIS6_PvEElEEbEERKT_DpOT0_
00000000002a3978	add	x1, x0, #0x28
00000000002a397c	sub	x0, x29, #0xb8
00000000002a3980	bl	__ZN5ccSetpLERKS_
00000000002a3984	add	x25, x25, #0x8
00000000002a3988	add	w26, w26, #0x1
00000000002a398c	b	0x2a3914
00000000002a3990	add	w27, w27, #0x1
00000000002a3994	cmp	w27, #0x3
00000000002a3998	b.ne	0x2a38e0
00000000002a399c	ldr	x8, [x28]
00000000002a39a0	ldr	x27, [x8, #0x18]
00000000002a39a4	cbz	x27, 0x2a3a84
00000000002a39a8	ldp	x25, x8, [x27]
00000000002a39ac	cmp	x25, x8
00000000002a39b0	b.eq	0x2a3a84
00000000002a39b4	add	w26, w26, #0x1
00000000002a39b8	str	x25, [sp, #0xf0]
00000000002a39bc	add	x3, sp, #0xf0
00000000002a39c0	add	x4, sp, #0xd0
00000000002a39c4	mov	x0, x23
00000000002a39c8	mov	x1, x25
00000000002a39cc	mov	x2, x24
00000000002a39d0	bl	__ZNSt3__16__treeINS_12__value_typeIP10ccMoleculejEENS_19__map_value_compareIS3_S4_NS_4lessIS3_EELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIS3_JRKNS_21piecewise_construct_tENS_5tupleIJRKS3_EEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
00000000002a39d4	ldrb	w8, [x0, #0x28]
00000000002a39d8	tbz	w8, #0x1, 0x2a3a70
00000000002a39dc	ldr	x8, [x28]
00000000002a39e0	ldr	x9, [x8, #0x18]
00000000002a39e4	cbz	x9, 0x2a39f4
00000000002a39e8	ldp	x10, x9, [x9]
00000000002a39ec	cmp	x10, x9
00000000002a39f0	b.ne	0x2a3a1c
00000000002a39f4	ldr	x9, [x8, #0x8]
00000000002a39f8	cbz	x9, 0x2a3a08
00000000002a39fc	ldp	x10, x9, [x9]
00000000002a3a00	cmp	x10, x9
00000000002a3a04	b.ne	0x2a3a1c
00000000002a3a08	ldr	x8, [x8, #0x10]
00000000002a3a0c	cbz	x8, 0x2a3c00
00000000002a3a10	ldp	x9, x8, [x8]
00000000002a3a14	cmp	x9, x8
00000000002a3a18	b.eq	0x2a3c00
00000000002a3a1c	str	x25, [sp, #0xf0]
00000000002a3a20	add	x3, sp, #0xf0
00000000002a3a24	add	x4, sp, #0xd0
00000000002a3a28	mov	x0, x22
00000000002a3a2c	mov	x1, x25
00000000002a3a30	mov	x2, x24
00000000002a3a34	bl	__ZNSt3__16__treeINS_12__value_typeIPK10ccMolecule5ccSetEENS_19__map_value_compareIS4_S6_NS_4lessIS4_EELb1EEENS_9allocatorIS6_EEE25__emplace_unique_key_argsIS4_JRKNS_21piecewise_construct_tENS_5tupleIJRKS4_EEENSI_IJEEEEEENS_4pairINS_15__tree_iteratorIS6_PNS_11__tree_nodeIS6_PvEElEEbEERKT_DpOT0_
00000000002a3a38	ldr	w8, [x0, #0x78]
00000000002a3a3c	cmn	w8, #0x1
00000000002a3a40	b.ne	0x2a3a70
00000000002a3a44	str	x25, [sp, #0xf0]
00000000002a3a48	add	x3, sp, #0xf0
00000000002a3a4c	add	x4, sp, #0xd0
00000000002a3a50	mov	x0, x22
00000000002a3a54	mov	x1, x25
00000000002a3a58	mov	x2, x24
00000000002a3a5c	bl	__ZNSt3__16__treeINS_12__value_typeIPK10ccMolecule5ccSetEENS_19__map_value_compareIS4_S6_NS_4lessIS4_EELb1EEENS_9allocatorIS6_EEE25__emplace_unique_key_argsIS4_JRKNS_21piecewise_construct_tENS_5tupleIJRKS4_EEENSI_IJEEEEEENS_4pairINS_15__tree_iteratorIS6_PNS_11__tree_nodeIS6_PvEElEEbEERKT_DpOT0_
00000000002a3a60	add	x1, x0, #0x28
00000000002a3a64	sub	x0, x29, #0xb8
00000000002a3a68	bl	__ZNK5ccSet8ContainsERKS_
00000000002a3a6c	tbz	w0, #0x0, 0x2a3f00
00000000002a3a70	add	x25, x25, #0x8
00000000002a3a74	ldr	x8, [x27, #0x8]
00000000002a3a78	add	w26, w26, #0x1
00000000002a3a7c	cmp	x25, x8
00000000002a3a80	b.ne	0x2a39b8
00000000002a3a84	sub	x0, x29, #0xb8
00000000002a3a88	bl	__ZN5ccSetD1Ev
00000000002a3a8c	add	x28, x28, #0x8
00000000002a3a90	ldr	x8, [x19, #0xf0]
00000000002a3a94	cmp	x28, x8
00000000002a3a98	b.ne	0x2a38cc
00000000002a3a9c	add	sp, sp, #0x1b0
00000000002a3aa0	ldp	x29, x30, [sp, #0x50]
; ... (truncated 609 instructions)
```

### `ccGenericReaction::Dump(unsigned int, int) const`

- **符号原名**：`__ZNK17ccGenericReaction4DumpEji`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：517 行

```asm
00000000002a5d9c	sub	sp, sp, #0x1b0
00000000002a5da0	stp	x28, x27, [sp, #0x150]
00000000002a5da4	stp	x26, x25, [sp, #0x160]
00000000002a5da8	stp	x24, x23, [sp, #0x170]
00000000002a5dac	stp	x22, x21, [sp, #0x180]
00000000002a5db0	stp	x20, x19, [sp, #0x190]
00000000002a5db4	stp	x29, x30, [sp, #0x1a0]
00000000002a5db8	add	x29, sp, #0x1a0
00000000002a5dbc	mov	x22, x2
00000000002a5dc0	mov	x24, x1
00000000002a5dc4	mov	x21, x0
00000000002a5dc8	ldrb	w8, [x0, #0x114]
00000000002a5dcc	cbz	w8, 0x2a645c
00000000002a5dd0	mov	x0, x21
00000000002a5dd4	bl	__ZN20ccMoleculeOrReaction14GetRGroupTableEv
00000000002a5dd8	str	x0, [sp, #0x40]
00000000002a5ddc	adrp	x19, 1872 ; 0x9f5000
00000000002a5de0	add	x19, x19, #0x968
00000000002a5de4	adrp	x1, 1659 ; 0x920000
00000000002a5de8	add	x1, x1, #0x248 ; literal pool for: " - - - - - - - - -\n"
00000000002a5dec	mov	x0, x19
00000000002a5df0	bl	__ZN8ccOutputlsEPKc
00000000002a5df4	adrp	x1, 1659 ; 0x920000
00000000002a5df8	add	x1, x1, #0x25c ; literal pool for: "Generic Reaction (loaded = "
00000000002a5dfc	mov	x0, x19
00000000002a5e00	bl	__ZN8ccOutputlsEPKc
00000000002a5e04	mov	x19, x0
00000000002a5e08	mov	x0, x21
00000000002a5e0c	mov	w1, #0x1
00000000002a5e10	bl	__ZNK17ccGenericReaction8IsLoadedEb
00000000002a5e14	mov	w8, #0x46
00000000002a5e18	mov	w9, #0x54
00000000002a5e1c	cmp	w0, #0x0
00000000002a5e20	csel	w1, w9, w8, ne
00000000002a5e24	mov	x0, x19
00000000002a5e28	bl	__ZN8ccOutputlsEc
00000000002a5e2c	adrp	x1, 1659 ; 0x920000
00000000002a5e30	add	x1, x1, #0x278 ; literal pool for: "):\n"
00000000002a5e34	bl	__ZN8ccOutputlsEPKc
00000000002a5e38	ldrb	w8, [x21, #0x115]
00000000002a5e3c	cbz	w8, 0x2a5ef4
00000000002a5e40	adrp	x0, 1872 ; 0x9f5000
00000000002a5e44	add	x0, x0, #0x968
00000000002a5e48	adrp	x1, 1659 ; 0x920000
00000000002a5e4c	add	x1, x1, #0x27c ; literal pool for: "Overall reaction R-symmetry is: "
00000000002a5e50	bl	__ZN8ccOutputlsEPKc
00000000002a5e54	mov	x19, x0
00000000002a5e58	add	x0, x21, #0x220
00000000002a5e5c	add	x20, sp, #0xb0
00000000002a5e60	add	x8, sp, #0xb0
00000000002a5e64	ldr	x1, [sp, #0x40]
00000000002a5e68	bl	__ZNK18ccClippingSymmetry24DescribeClippingSymmetryEPK13ccRGroupTable
00000000002a5e6c	ldrsb	w8, [sp, #0xc7]
00000000002a5e70	ldr	x9, [sp, #0xb0]
00000000002a5e74	cmp	w8, #0x0
00000000002a5e78	csel	x1, x9, x20, lt
00000000002a5e7c	mov	x0, x19
00000000002a5e80	bl	__ZN8ccOutputlsEPKc
00000000002a5e84	mov	x19, x0
00000000002a5e88	ldr	w8, [x0, #0x74]
00000000002a5e8c	cbnz	w8, 0x2a5ee4
00000000002a5e90	ldr	x8, [x19, #0x78]!
00000000002a5e94	ldur	x8, [x8, #-0x18]
00000000002a5e98	add	x0, x19, x8
00000000002a5e9c	add	x8, sp, #0x50
00000000002a5ea0	bl	0x888b84 ; symbol stub for: __ZNKSt3__18ios_base6getlocEv
00000000002a5ea4	adrp	x1, 1791 ; 0x9a4000
00000000002a5ea8	ldr	x1, [x1, #0x768] ; literal pool symbol address: __ZNSt3__15ctypeIcE2idE
00000000002a5eac	add	x0, sp, #0x50
00000000002a5eb0	bl	0x888b78 ; symbol stub for: __ZNKSt3__16locale9use_facetERNS0_2idE
00000000002a5eb4	ldr	x8, [x0]
00000000002a5eb8	ldr	x8, [x8, #0x38]
00000000002a5ebc	mov	w1, #0xa
00000000002a5ec0	blr	x8
00000000002a5ec4	mov	x23, x0
00000000002a5ec8	add	x0, sp, #0x50
00000000002a5ecc	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
00000000002a5ed0	mov	x0, x19
00000000002a5ed4	mov	x1, x23
00000000002a5ed8	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
00000000002a5edc	mov	x0, x19
00000000002a5ee0	bl	0x888f08 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5flushEv
00000000002a5ee4	ldrsb	w8, [sp, #0xc7]
00000000002a5ee8	tbz	w8, #0x1f, 0x2a5ef4
00000000002a5eec	ldr	x0, [sp, #0xb0]
00000000002a5ef0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002a5ef4	adrp	x23, 1872 ; 0x9f5000
00000000002a5ef8	add	x23, x23, #0x968
00000000002a5efc	adrp	x1, 1659 ; 0x920000
00000000002a5f00	add	x1, x1, #0x29d ; literal pool for: "RxnUnit Comp# Rct Prd   R#'s       R Atoms"
00000000002a5f04	mov	x0, x23
00000000002a5f08	bl	__ZN8ccOutputlsEPKc
00000000002a5f0c	ldrb	w8, [x21, #0x115]
00000000002a5f10	cbz	w8, 0x2a5f28
00000000002a5f14	adrp	x0, 1872 ; 0x9f5000
00000000002a5f18	add	x0, x0, #0x968
00000000002a5f1c	adrp	x1, 1659 ; 0x920000
00000000002a5f20	add	x1, x1, #0x2c8 ; literal pool for: "    ClipSym"
00000000002a5f24	bl	__ZN8ccOutputlsEPKc
00000000002a5f28	ldr	w8, [x23, #0x74]
00000000002a5f2c	cbnz	w8, 0x2a5f8c
00000000002a5f30	mov	x8, x23
00000000002a5f34	ldr	x9, [x8, #0x78]!
00000000002a5f38	ldur	x9, [x9, #-0x18]
00000000002a5f3c	add	x0, x8, x9
00000000002a5f40	add	x8, sp, #0xb0
00000000002a5f44	bl	0x888b84 ; symbol stub for: __ZNKSt3__18ios_base6getlocEv
00000000002a5f48	adrp	x1, 1791 ; 0x9a4000
00000000002a5f4c	ldr	x1, [x1, #0x768] ; literal pool symbol address: __ZNSt3__15ctypeIcE2idE
00000000002a5f50	add	x0, sp, #0xb0
00000000002a5f54	bl	0x888b78 ; symbol stub for: __ZNKSt3__16locale9use_facetERNS0_2idE
00000000002a5f58	ldr	x8, [x0]
00000000002a5f5c	ldr	x8, [x8, #0x38]
00000000002a5f60	mov	w1, #0xa
00000000002a5f64	blr	x8
00000000002a5f68	mov	x19, x0
00000000002a5f6c	add	x0, sp, #0xb0
00000000002a5f70	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
00000000002a5f74	add	x20, x23, #0x78
00000000002a5f78	mov	x0, x20
00000000002a5f7c	mov	x1, x19
00000000002a5f80	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
00000000002a5f84	mov	x0, x20
00000000002a5f88	bl	0x888f08 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5flushEv
00000000002a5f8c	stp	w24, w22, [sp, #0x38]
00000000002a5f90	ldp	x27, x8, [x21, #0xd0]
00000000002a5f94	cmp	x27, x8
00000000002a5f98	b.eq	0x2a6300
00000000002a5f9c	add	x9, sp, #0xb0
00000000002a5fa0	add	x9, x9, #0x10
00000000002a5fa4	str	x9, [sp, #0x48]
00000000002a5fa8	add	x22, x21, #0x1f8
00000000002a5fac	add	x25, x21, #0x210
00000000002a5fb0	mov	w26, #0x54
00000000002a5fb4	mov	w28, #0x46
00000000002a5fb8	ldr	x9, [x27]
00000000002a5fbc	ldp	x24, x9, [x9]
00000000002a5fc0	cmp	x24, x9
00000000002a5fc4	b.eq	0x2a62f4
00000000002a5fc8	ldr	x1, [x24]
00000000002a5fcc	mov	x0, x21
00000000002a5fd0	bl	__ZNK10ccReaction16GetMolsComponentEPK10ccMolecule
00000000002a5fd4	mov	x19, x0
00000000002a5fd8	strb	wzr, [sp, #0xb0]
00000000002a5fdc	str	wzr, [sp, #0xb4]
00000000002a5fe0	strh	wzr, [sp, #0xb8]
00000000002a5fe4	mov	w8, #0x78
00000000002a5fe8	str	w8, [sp, #0xbc]
00000000002a5fec	ldr	x0, [sp, #0x48]
00000000002a5ff0	adrp	x1, 1650 ; 0x917000
00000000002a5ff4	add	x1, x1, #0x83b ; literal pool for: "%d"
00000000002a5ff8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002a5ffc	ldr	x1, [x24]
00000000002a6000	mov	x0, x21
00000000002a6004	bl	__ZNK17ccGenericReaction17RNodesInComponentEPK10ccMolecule
00000000002a6008	add	x8, sp, #0x50
00000000002a600c	add	x1, sp, #0xb0
00000000002a6010	bl	__ZNK5ccSet9SetToTextERK12csDumpFormat
00000000002a6014	ldr	x1, [x24]
00000000002a6018	mov	x0, x21
00000000002a601c	bl	__ZNK17ccGenericReaction18AtomsThatAreRNodesEPK10ccMolecule
00000000002a6020	sub	x8, x29, #0x80
00000000002a6024	add	x1, sp, #0xb0
00000000002a6028	bl	__ZNK5ccSet9SetToTextERK12csDumpFormat
00000000002a602c	sub	x8, x29, #0x98
00000000002a6030	add	x0, sp, #0x50
00000000002a6034	mov	w1, #0xe
00000000002a6038	mov	w2, #0x20
00000000002a603c	mov	w4, #0x0
00000000002a6040	mov	w3, #0x2
00000000002a6044	bl	__ZN2cs12str_padSidesERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEicNS_14csTruncateModeEb
00000000002a6048	ldrsb	w8, [sp, #0x67]
00000000002a604c	tbz	w8, #0x1f, 0x2a6058
00000000002a6050	ldr	x0, [sp, #0x50]
00000000002a6054	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002a6058	sub	x8, x29, #0x98
00000000002a605c	ldr	q0, [x8]
00000000002a6060	str	q0, [sp, #0x50]
00000000002a6064	ldur	x8, [x29, #-0x88]
00000000002a6068	str	x8, [sp, #0x60]
00000000002a606c	sub	x8, x29, #0x98
00000000002a6070	sub	x0, x29, #0x80
00000000002a6074	mov	w1, #0xe
00000000002a6078	mov	w2, #0x20
00000000002a607c	mov	w3, #0x2
00000000002a6080	mov	w4, #0x1
00000000002a6084	bl	__ZN2cs12str_padSidesERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEicNS_14csTruncateModeEb
00000000002a6088	ldursb	w8, [x29, #-0x69]
00000000002a608c	tbz	w8, #0x1f, 0x2a6098
00000000002a6090	ldur	x0, [x29, #-0x80]
00000000002a6094	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002a6098	sub	x8, x29, #0x98
00000000002a609c	ldr	q0, [x8]
00000000002a60a0	stur	q0, [x29, #-0x80]
00000000002a60a4	ldur	x8, [x29, #-0x88]
00000000002a60a8	stur	x8, [x29, #-0x70]
00000000002a60ac	ldr	x8, [x21, #0xd0]
00000000002a60b0	sub	x8, x27, x8
00000000002a60b4	ldr	x11, [x21, #0x1f8]
00000000002a60b8	cbz	x11, 0x2a6100
00000000002a60bc	ldr	x10, [x24]
00000000002a60c0	mov	x9, x22
00000000002a60c4	mov	x12, x11
00000000002a60c8	ldr	x13, [x12, #0x20]
00000000002a60cc	add	x14, x12, #0x8
00000000002a60d0	cmp	x13, x10
00000000002a60d4	csel	x13, x14, x12, lo
00000000002a60d8	csel	x9, x9, x12, lo
00000000002a60dc	ldr	x12, [x13]
00000000002a60e0	cbnz	x12, 0x2a60c8
00000000002a60e4	cmp	x9, x22
00000000002a60e8	b.eq	0x2a60f8
00000000002a60ec	ldr	x12, [x9, #0x20]
00000000002a60f0	cmp	x12, x10
00000000002a60f4	b.ls	0x2a6108
00000000002a60f8	mov	w9, #0x0
00000000002a60fc	b	0x2a610c
00000000002a6100	mov	w9, #0x0
00000000002a6104	b	0x2a6140
00000000002a6108	ldr	w9, [x9, #0x28]
00000000002a610c	mov	x12, x22
00000000002a6110	ldr	x13, [x11, #0x20]
00000000002a6114	add	x14, x11, #0x8
00000000002a6118	cmp	x13, x10
00000000002a611c	csel	x13, x14, x11, lo
00000000002a6120	csel	x12, x12, x11, lo
00000000002a6124	ldr	x11, [x13]
00000000002a6128	cbnz	x11, 0x2a6110
00000000002a612c	cmp	x12, x22
00000000002a6130	b.eq	0x2a6140
00000000002a6134	ldr	x11, [x12, #0x20]
00000000002a6138	cmp	x11, x10
00000000002a613c	b.ls	0x2a62e8
00000000002a6140	mov	w10, #0x0
00000000002a6144	asr	x8, x8, #3
00000000002a6148	ldrsb	w11, [sp, #0x67]
00000000002a614c	ldr	x12, [sp, #0x50]
00000000002a6150	cmp	w11, #0x0
00000000002a6154	add	x11, sp, #0x50
00000000002a6158	csel	x11, x12, x11, lt
00000000002a615c	ldursb	w12, [x29, #-0x69]
00000000002a6160	ldur	x13, [x29, #-0x80]
00000000002a6164	cmp	w12, #0x0
00000000002a6168	sub	x12, x29, #0x80
00000000002a616c	csel	x12, x13, x12, lt
00000000002a6170	stp	x11, x12, [sp, #0x20]
00000000002a6174	tst	w10, #0x2
00000000002a6178	csel	x10, x28, x26, eq
00000000002a617c	tst	w9, #0x1
00000000002a6180	csel	x9, x28, x26, eq
; ... (truncated 267 instructions)
```

### `ccGenericReaction::PerceiveComponentSymmetries()`

- **符号原名**：`__ZN17ccGenericReaction27PerceiveComponentSymmetriesEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：421 行

```asm
00000000002a4734	stp	x28, x27, [sp, #-0x60]!
00000000002a4738	stp	x26, x25, [sp, #0x10]
00000000002a473c	stp	x24, x23, [sp, #0x20]
00000000002a4740	stp	x22, x21, [sp, #0x30]
00000000002a4744	stp	x20, x19, [sp, #0x40]
00000000002a4748	stp	x29, x30, [sp, #0x50]
00000000002a474c	add	x29, sp, #0x50
00000000002a4750	sub	sp, sp, #0x210
00000000002a4754	mov	x20, x0
00000000002a4758	add	x0, x0, #0x208
00000000002a475c	add	x19, x20, #0x210
00000000002a4760	ldr	x1, [x20, #0x210]
00000000002a4764	str	x0, [sp, #0x8]
00000000002a4768	bl	__ZNSt3__16__treeINS_12__value_typeIPK10ccMolecule18ccClippingSymmetryEENS_19__map_value_compareIS4_S6_NS_4lessIS4_EELb1EEENS_9allocatorIS6_EEE7destroyEPNS_11__tree_nodeIS6_PvEE
00000000002a476c	str	x19, [x20, #0x208]
00000000002a4770	str	xzr, [x20, #0x218]
00000000002a4774	str	xzr, [x20, #0x210]
00000000002a4778	ldp	x21, x8, [x20, #0xb8]
00000000002a477c	cmp	x21, x8
00000000002a4780	b.eq	0x2a4c48
00000000002a4784	mov	x23, #0x8ba3
00000000002a4788	movk	x23, #0xba2e, lsl #16
00000000002a478c	movk	x23, #0xa2e8, lsl #32
00000000002a4790	movk	x23, #0x2e8b, lsl #48
00000000002a4794	mov	w22, #0x58
00000000002a4798	str	x20, [sp]
00000000002a479c	stp	xzr, xzr, [sp, #0x20]
00000000002a47a0	str	xzr, [sp, #0x18]
00000000002a47a4	ldr	x24, [x21]
00000000002a47a8	mov	x0, x20
00000000002a47ac	bl	__ZN20ccMoleculeOrReaction14GetRGroupTableEv
00000000002a47b0	mov	x25, x0
00000000002a47b4	mov	w8, #0x20
00000000002a47b8	movk	w8, #0x4, lsl #16
00000000002a47bc	str	w8, [sp, #0x138]
00000000002a47c0	sub	x0, x29, #0x78
00000000002a47c4	add	x2, sp, #0x138
00000000002a47c8	mov	x1, x24
00000000002a47cc	mov	x3, #0x0
00000000002a47d0	mov	x4, #0x0
00000000002a47d4	mov	w5, #0x0
00000000002a47d8	mov	x6, #0x0
00000000002a47dc	mov	x7, #0x0
00000000002a47e0	bl	__ZN10ccSymmetryC1ERK10ccMoleculeRKjPK5ccSetS7_tPK14ccColoringDataSA_
00000000002a47e4	sub	x0, x29, #0x78
00000000002a47e8	mov	w1, #0x0
00000000002a47ec	bl	__ZNK10ccSymmetry8PerceiveEb
00000000002a47f0	ldp	x19, x8, [sp, #0x18]
00000000002a47f4	cmp	x8, x19
00000000002a47f8	b.eq	0x2a4820
00000000002a47fc	sub	x26, x8, #0x58
00000000002a4800	mov	x20, x26
00000000002a4804	ldr	x8, [x20], #-0x58
00000000002a4808	ldr	x8, [x8]
00000000002a480c	mov	x0, x26
00000000002a4810	blr	x8
00000000002a4814	cmp	x26, x19
00000000002a4818	mov	x26, x20
00000000002a481c	b.ne	0x2a4804
00000000002a4820	str	x19, [sp, #0x20]
00000000002a4824	add	x0, sp, #0x18
00000000002a4828	adrp	x1, 1873 ; 0x9f5000
00000000002a482c	add	x1, x1, #0xca0
00000000002a4830	bl	__ZNSt3__16vectorI5ccSetNS_9allocatorIS1_EEE9push_backB8ue170006ERKS1_
00000000002a4834	sub	x8, x29, #0xd0
00000000002a4838	mov	x0, x24
00000000002a483c	mov	w1, #0xe5
00000000002a4840	mov	w2, #0x0
00000000002a4844	bl	__ZNK10ccMolecule14GetAtomsOfTypeEib
00000000002a4848	sub	x0, x29, #0x78
00000000002a484c	bl	__ZNK10ccSymmetry18AllEquivalentAtomsEv
00000000002a4850	add	x8, sp, #0x138
00000000002a4854	sub	x1, x29, #0xd0
00000000002a4858	bl	__ZNK5ccSetanERKS_
00000000002a485c	add	x0, sp, #0x138
00000000002a4860	mov	w1, #-0x1
00000000002a4864	bl	__ZNK5ccSet7NextMemEi
00000000002a4868	mov	x26, x0
00000000002a486c	cmn	w26, #0x1
00000000002a4870	b.eq	0x2a4954
00000000002a4874	add	x0, sp, #0xe0
00000000002a4878	mov	w1, #-0x1
00000000002a487c	bl	__ZN5ccSetC1Ei
00000000002a4880	sub	x0, x29, #0x78
00000000002a4884	mov	x1, x26
00000000002a4888	bl	__ZNK10ccSymmetry17AtomsEquivalentToEi
00000000002a488c	mov	x27, x0
00000000002a4890	ldr	w0, [x0, #0x54]
00000000002a4894	tbz	w0, #0x1f, 0x2a48a4
00000000002a4898	mov	x0, x27
00000000002a489c	bl	__ZNK5ccSet14CountTotalBitsEv
00000000002a48a0	str	w0, [x27, #0x54]
00000000002a48a4	cmp	w0, #0x1
00000000002a48a8	b.gt	0x2a48d4
00000000002a48ac	ldr	x27, [sp, #0x18]
00000000002a48b0	mov	x0, x25
00000000002a48b4	mov	x1, x24
00000000002a48b8	mov	x2, x26
00000000002a48bc	bl	__ZNK13ccRGroupTable12AtomsRNumberERK10ccMoleculei
00000000002a48c0	mov	x1, x0
00000000002a48c4	mov	x0, x27
00000000002a48c8	mov	w2, #0x1
00000000002a48cc	bl	__ZN5ccSet6SetMemEib
00000000002a48d0	b	0x2a4938
00000000002a48d4	mov	x0, x27
00000000002a48d8	mov	w1, #-0x1
00000000002a48dc	bl	__ZNK5ccSet7NextMemEi
00000000002a48e0	mov	x28, x0
00000000002a48e4	cmn	w28, #0x1
00000000002a48e8	b.eq	0x2a4920
00000000002a48ec	mov	x0, x25
00000000002a48f0	mov	x1, x24
00000000002a48f4	mov	x2, x28
00000000002a48f8	bl	__ZNK13ccRGroupTable12AtomsRNumberERK10ccMoleculei
00000000002a48fc	mov	x1, x0
00000000002a4900	add	x0, sp, #0xe0
00000000002a4904	mov	w2, #0x1
00000000002a4908	bl	__ZN5ccSet6SetMemEib
00000000002a490c	mov	x0, x27
00000000002a4910	mov	x1, x28
00000000002a4914	bl	__ZNK5ccSet7NextMemEi
00000000002a4918	mov	x28, x0
00000000002a491c	b	0x2a48e4
00000000002a4920	add	x0, sp, #0x18
00000000002a4924	add	x1, sp, #0xe0
00000000002a4928	bl	__ZNSt3__16vectorI5ccSetNS_9allocatorIS1_EEE9push_backB8ue170006ERKS1_
00000000002a492c	add	x0, sp, #0x138
00000000002a4930	mov	x1, x27
00000000002a4934	bl	__ZN5ccSetmIERKS_
00000000002a4938	add	x0, sp, #0xe0
00000000002a493c	bl	__ZN5ccSetD1Ev
00000000002a4940	add	x0, sp, #0x138
00000000002a4944	mov	x1, x26
00000000002a4948	bl	__ZNK5ccSet7NextMemEi
00000000002a494c	mov	x26, x0
00000000002a4950	b	0x2a486c
00000000002a4954	add	x8, sp, #0xe0
00000000002a4958	sub	x0, x29, #0xd0
00000000002a495c	add	x1, sp, #0x138
00000000002a4960	bl	__ZNK5ccSetmiERKS_
00000000002a4964	add	x0, sp, #0xe0
00000000002a4968	mov	w1, #-0x1
00000000002a496c	bl	__ZNK5ccSet7NextMemEi
00000000002a4970	mov	x26, x0
00000000002a4974	cmn	w26, #0x1
00000000002a4978	b.eq	0x2a49b4
00000000002a497c	ldr	x27, [sp, #0x18]
00000000002a4980	mov	x0, x25
00000000002a4984	mov	x1, x24
00000000002a4988	mov	x2, x26
00000000002a498c	bl	__ZNK13ccRGroupTable12AtomsRNumberERK10ccMoleculei
00000000002a4990	mov	x1, x0
00000000002a4994	mov	x0, x27
00000000002a4998	mov	w2, #0x1
00000000002a499c	bl	__ZN5ccSet6SetMemEib
00000000002a49a0	add	x0, sp, #0xe0
00000000002a49a4	mov	x1, x26
00000000002a49a8	bl	__ZNK5ccSet7NextMemEi
00000000002a49ac	mov	x26, x0
00000000002a49b0	b	0x2a4974
00000000002a49b4	str	x21, [sp, #0x10]
00000000002a49b8	add	x0, sp, #0x88
00000000002a49bc	mov	w1, #-0x1
00000000002a49c0	bl	__ZN5ccSetC1Ei
00000000002a49c4	ldp	x8, x9, [sp, #0x18]
00000000002a49c8	sub	x10, x9, x8
00000000002a49cc	asr	x10, x10, #3
00000000002a49d0	mul	x10, x10, x23
00000000002a49d4	cmp	x10, #0x2
00000000002a49d8	b.lo	0x2a4ae0
00000000002a49dc	mov	w21, #0xb0
00000000002a49e0	mov	w24, #0x1
00000000002a49e4	mov	w28, #0x2
00000000002a49e8	add	x20, x24, #0x1
00000000002a49ec	sub	x10, x9, x8
00000000002a49f0	asr	x10, x10, #3
00000000002a49f4	mul	x10, x10, x23
00000000002a49f8	cmp	x10, x20
00000000002a49fc	b.ls	0x2a4acc
00000000002a4a00	madd	x25, x24, x22, x8
00000000002a4a04	madd	x9, x24, x22, x8
00000000002a4a08	add	x19, x9, #0x54
00000000002a4a0c	mov	x27, x21
00000000002a4a10	mov	x26, x28
00000000002a4a14	add	x1, x8, x27
00000000002a4a18	add	x0, sp, #0x30
00000000002a4a1c	bl	__ZN5ccSetC1ERKS_
00000000002a4a20	add	x0, sp, #0x30
00000000002a4a24	mov	x1, x25
00000000002a4a28	bl	__ZNK5ccSet10IntersectsERKS_
00000000002a4a2c	tbz	w0, #0x0, 0x2a4a78
00000000002a4a30	add	x0, sp, #0x88
00000000002a4a34	mov	x1, x26
00000000002a4a38	mov	w2, #0x1
00000000002a4a3c	bl	__ZN5ccSet6SetMemEib
00000000002a4a40	add	x0, sp, #0x30
00000000002a4a44	mov	x1, x25
00000000002a4a48	bl	__ZNK5ccSeteqERKS_
00000000002a4a4c	tbnz	w0, #0x0, 0x2a4a78
00000000002a4a50	add	x1, sp, #0x30
00000000002a4a54	mov	x0, x25
00000000002a4a58	bl	__ZN5ccSetaNERKS_
00000000002a4a5c	ldr	w0, [x19]
00000000002a4a60	tbz	w0, #0x1f, 0x2a4a70
00000000002a4a64	mov	x0, x25
00000000002a4a68	bl	__ZNK5ccSet14CountTotalBitsEv
00000000002a4a6c	str	w0, [x19]
00000000002a4a70	cmp	w0, #0x1
00000000002a4a74	b.le	0x2a4aa4
00000000002a4a78	add	x0, sp, #0x30
00000000002a4a7c	bl	__ZN5ccSetD1Ev
00000000002a4a80	add	x26, x26, #0x1
00000000002a4a84	ldp	x8, x9, [sp, #0x18]
00000000002a4a88	sub	x10, x9, x8
00000000002a4a8c	asr	x10, x10, #3
00000000002a4a90	mul	x10, x10, x23
00000000002a4a94	add	x27, x27, #0x58
00000000002a4a98	cmp	x10, x26
00000000002a4a9c	b.hi	0x2a4a14
00000000002a4aa0	b	0x2a4acc
00000000002a4aa4	add	x0, sp, #0x88
00000000002a4aa8	mov	x1, x24
00000000002a4aac	mov	w2, #0x1
00000000002a4ab0	bl	__ZN5ccSet6SetMemEib
00000000002a4ab4	add	x0, sp, #0x30
00000000002a4ab8	bl	__ZN5ccSetD1Ev
00000000002a4abc	ldp	x8, x9, [sp, #0x18]
00000000002a4ac0	sub	x10, x9, x8
00000000002a4ac4	asr	x10, x10, #3
00000000002a4ac8	mul	x10, x10, x23
00000000002a4acc	add	x28, x28, #0x1
00000000002a4ad0	add	x21, x21, #0x58
00000000002a4ad4	mov	x24, x20
00000000002a4ad8	cmp	x10, x20
00000000002a4adc	b.hi	0x2a49e8
00000000002a4ae0	add	x0, sp, #0x88
00000000002a4ae4	bl	__ZNK5ccSet7LastMemEv
00000000002a4ae8	mov	x24, x0
00000000002a4aec	ldr	x21, [sp, #0x10]
00000000002a4af0	ldr	x0, [sp, #0x18]
00000000002a4af4	cmn	w24, #0x1
00000000002a4af8	b.eq	0x2a4b64
00000000002a4afc	smaddl	x1, w24, w22, x0
00000000002a4b00	bl	__ZN5ccSetpLERKS_
00000000002a4b04	sxtw	x8, w24
00000000002a4b08	ldp	x9, x1, [sp, #0x18]
00000000002a4b0c	smaddl	x2, w8, w22, x9
00000000002a4b10	add	x0, x2, #0x58
00000000002a4b14	bl	__ZNSt3__121__unwrap_and_dispatchB8ue170006INS_10__overloadINS_11__move_loopINS_17_ClassicAlgPolicyEEENS_14__move_trivialEEEP5ccSetS8_S8_Li0EEENS_4pairIT0_T2_EESA_T1_SB_
00000000002a4b18	mov	x25, x1
; ... (truncated 171 instructions)
```

### `ccGenericReaction::Validate(unsigned int, ccErr**, ccErr**, bool*) const`

- **符号原名**：`__ZNK17ccGenericReaction8ValidateEjPP5ccErrS2_Pb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：198 行

```asm
00000000002a50d0	sub	sp, sp, #0x140
00000000002a50d4	stp	x28, x27, [sp, #0xe0]
00000000002a50d8	stp	x26, x25, [sp, #0xf0]
00000000002a50dc	stp	x24, x23, [sp, #0x100]
00000000002a50e0	stp	x22, x21, [sp, #0x110]
00000000002a50e4	stp	x20, x19, [sp, #0x120]
00000000002a50e8	stp	x29, x30, [sp, #0x130]
00000000002a50ec	add	x29, sp, #0x130
00000000002a50f0	mov	x19, x2
00000000002a50f4	mov	x20, x0
00000000002a50f8	bl	__ZNK10ccReaction8ValidateEjPP5ccErrS2_Pb
00000000002a50fc	cbz	w0, 0x2a5324
00000000002a5100	mov	x0, x20
00000000002a5104	mov	x1, x19
00000000002a5108	bl	__ZN17ccGenericReaction12Analyze_PrivEPP5ccErr
00000000002a510c	cbz	w0, 0x2a5324
00000000002a5110	mov	x0, x20
00000000002a5114	bl	__ZN20ccMoleculeOrReaction14GetRGroupTableEv
00000000002a5118	ldp	x9, x8, [x0]
00000000002a511c	sub	x8, x8, x9
00000000002a5120	lsr	x8, x8, #4
00000000002a5124	mov	w9, #0xcccd
00000000002a5128	movk	w9, #0xcccc, lsl #16
00000000002a512c	mul	w8, w8, w9
00000000002a5130	cbz	w8, 0x2a534c
00000000002a5134	ldp	x26, x8, [x20, #0xb8]
00000000002a5138	cmp	x26, x8
00000000002a513c	b.eq	0x2a534c
00000000002a5140	mov	x27, x0
00000000002a5144	str	x19, [sp, #0x20]
00000000002a5148	ldr	x0, [x26]
00000000002a514c	mov	w1, #0x20
00000000002a5150	mov	w2, #0x10
00000000002a5154	mov	w3, #0x0
00000000002a5158	mov	x4, #0x0
00000000002a515c	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
00000000002a5160	mov	x22, x0
00000000002a5164	ldr	x23, [x26]
00000000002a5168	add	x8, sp, #0x28
00000000002a516c	mov	w0, #0xe5
00000000002a5170	mov	w1, #0xdc
00000000002a5174	bl	__Z9ccMakeSetii
00000000002a5178	add	x8, sp, #0x80
00000000002a517c	add	x1, sp, #0x28
00000000002a5180	mov	x0, x23
00000000002a5184	mov	w2, #0x0
00000000002a5188	bl	__ZNK10ccMolecule14GetAtomsOfTypeERK5ccSetb
00000000002a518c	add	x0, sp, #0x28
00000000002a5190	bl	__ZN5ccSetD1Ev
00000000002a5194	ldp	x9, x8, [x27]
00000000002a5198	sub	x8, x8, x9
00000000002a519c	lsr	x8, x8, #4
00000000002a51a0	mov	w9, #0xcccd
00000000002a51a4	movk	w9, #0xcccc, lsl #16
00000000002a51a8	mul	w8, w8, w9
00000000002a51ac	cmp	w8, #0x1
00000000002a51b0	b.lt	0x2a5304
00000000002a51b4	mov	x23, #0x0
00000000002a51b8	mov	x0, x27
00000000002a51bc	mov	x1, x23
00000000002a51c0	bl	__ZNK13ccRGroupTable15InternalToLabelEi
00000000002a51c4	mov	x25, x0
00000000002a51c8	mov	x0, x20
00000000002a51cc	bl	__ZN20ccMoleculeOrReaction14GetRGroupTableEv
00000000002a51d0	ldr	x19, [x0]
00000000002a51d4	add	x0, sp, #0x80
00000000002a51d8	mov	w1, #-0x1
00000000002a51dc	bl	__ZNK5ccSet7NextMemEi
00000000002a51e0	mov	x24, x0
00000000002a51e4	mov	w8, #0x50
00000000002a51e8	madd	x28, x23, x8, x19
00000000002a51ec	madd	x8, x23, x8, x19
00000000002a51f0	add	x19, x8, #0x8
00000000002a51f4	add	x21, x8, #0x10
00000000002a51f8	cmn	w24, #0x1
00000000002a51fc	b.eq	0x2a52e0
00000000002a5200	ldr	x0, [x26]
00000000002a5204	ldr	x8, [x0]
00000000002a5208	ldr	x8, [x8, #0x190]
00000000002a520c	mov	x1, x24
00000000002a5210	blr	x8
00000000002a5214	bl	__ZNK6ccAtom8GetLabelEv
00000000002a5218	ldrb	w8, [x0, #0x17]
00000000002a521c	sxtb	w9, w8
00000000002a5220	ldr	x10, [x0, #0x8]
00000000002a5224	cmp	w9, #0x0
00000000002a5228	csel	x2, x10, x8, lt
00000000002a522c	ldrb	w10, [x25, #0x17]
00000000002a5230	sxtb	w9, w10
00000000002a5234	ldr	x11, [x25, #0x8]
00000000002a5238	cmp	w9, #0x0
00000000002a523c	csel	x10, x11, x10, lt
00000000002a5240	cmp	x2, x10
00000000002a5244	b.ne	0x2a52cc
00000000002a5248	ldr	x10, [x25]
00000000002a524c	cmp	w9, #0x0
00000000002a5250	csel	x1, x10, x25, lt
00000000002a5254	tbnz	w8, #0x7, 0x2a5280
00000000002a5258	cbz	x2, 0x2a528c
00000000002a525c	ldrb	w9, [x0]
00000000002a5260	ldrb	w10, [x1]
00000000002a5264	cmp	w9, w10
00000000002a5268	b.ne	0x2a52cc
00000000002a526c	add	x0, x0, #0x1
00000000002a5270	add	x1, x1, #0x1
00000000002a5274	subs	x8, x8, #0x1
00000000002a5278	b.ne	0x2a525c
00000000002a527c	b	0x2a528c
00000000002a5280	ldr	x0, [x0]
00000000002a5284	bl	0x88967c ; symbol stub for: _memcmp
00000000002a5288	cbnz	w0, 0x2a52cc
00000000002a528c	ldr	x8, [x22, #0x38]
00000000002a5290	mov	w9, #0x38
00000000002a5294	smull	x9, w24, w9
00000000002a5298	ldr	w8, [x8, x9]
00000000002a529c	ldr	w9, [x28]
00000000002a52a0	cmp	w8, w9
00000000002a52a4	b.eq	0x2a52cc
00000000002a52a8	ldr	x8, [x21]
00000000002a52ac	ldr	x9, [x19]
00000000002a52b0	sub	x8, x8, x9
00000000002a52b4	lsr	x8, x8, #3
00000000002a52b8	mov	w9, #0xfafb
00000000002a52bc	movk	w9, #0xfafa, lsl #16
00000000002a52c0	mul	w8, w8, w9
00000000002a52c4	cmp	w8, #0x1
00000000002a52c8	b.ge	0x2a5354
00000000002a52cc	add	x0, sp, #0x80
00000000002a52d0	mov	x1, x24
00000000002a52d4	bl	__ZNK5ccSet7NextMemEi
00000000002a52d8	mov	x24, x0
00000000002a52dc	b	0x2a51f8
00000000002a52e0	add	x23, x23, #0x1
00000000002a52e4	ldp	x9, x8, [x27]
00000000002a52e8	sub	x8, x8, x9
00000000002a52ec	lsr	x8, x8, #4
00000000002a52f0	mov	w9, #0xcccd
00000000002a52f4	movk	w9, #0xcccc, lsl #16
00000000002a52f8	mul	w8, w8, w9
00000000002a52fc	cmp	x23, w8, sxtw
00000000002a5300	b.lt	0x2a51b8
00000000002a5304	add	x0, sp, #0x80
00000000002a5308	bl	__ZN5ccSetD1Ev
00000000002a530c	add	x26, x26, #0x8
00000000002a5310	ldr	x8, [x20, #0xc0]
00000000002a5314	mov	w22, #0x1
00000000002a5318	cmp	x26, x8
00000000002a531c	b.ne	0x2a5148
00000000002a5320	b	0x2a5328
00000000002a5324	mov	w22, #0x0
00000000002a5328	mov	x0, x22
00000000002a532c	ldp	x29, x30, [sp, #0x130]
00000000002a5330	ldp	x20, x19, [sp, #0x120]
00000000002a5334	ldp	x22, x21, [sp, #0x110]
00000000002a5338	ldp	x24, x23, [sp, #0x100]
00000000002a533c	ldp	x26, x25, [sp, #0xf0]
00000000002a5340	ldp	x28, x27, [sp, #0xe0]
00000000002a5344	add	sp, sp, #0x140
00000000002a5348	ret
00000000002a534c	mov	w22, #0x1
00000000002a5350	b	0x2a5328
00000000002a5354	mov	w0, #0x60
00000000002a5358	bl	0x889298 ; symbol stub for: __Znwm
00000000002a535c	mov	x20, x0
00000000002a5360	sxtw	x8, w24
00000000002a5364	ldr	x9, [x22, #0x38]
00000000002a5368	mov	w10, #0x38
00000000002a536c	smull	x8, w8, w10
00000000002a5370	ldr	w8, [x9, x8]
00000000002a5374	ldr	w9, [x28]
00000000002a5378	stp	x9, x8, [sp, #0x8]
00000000002a537c	str	x24, [sp]
00000000002a5380	adrp	x1, 1659 ; 0x920000
00000000002a5384	add	x1, x1, #0x3c ; literal pool for: "R-node atom %d should have %d attachments (has %d)"
00000000002a5388	bl	__ZN5ccErrC1EPKcz
00000000002a538c	ldr	x0, [sp, #0x20]
00000000002a5390	mov	x1, x20
00000000002a5394	bl	__Z6SetFREPP5ccErrS0_
00000000002a5398	mov	x22, x0
00000000002a539c	add	x0, sp, #0x80
00000000002a53a0	bl	__ZN5ccSetD1Ev
00000000002a53a4	b	0x2a5328
00000000002a53a8	mov	x19, x0
00000000002a53ac	mov	x0, x20
00000000002a53b0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002a53b4	b	0x2a53d8
00000000002a53b8	mov	x19, x0
00000000002a53bc	add	x0, sp, #0x28
00000000002a53c0	b	0x2a53dc
00000000002a53c4	b	0x2a53d4
00000000002a53c8	b	0x2a53d4
00000000002a53cc	b	0x2a53d4
00000000002a53d0	b	0x2a53d4
00000000002a53d4	mov	x19, x0
00000000002a53d8	add	x0, sp, #0x80
00000000002a53dc	bl	__ZN5ccSetD1Ev
00000000002a53e0	mov	x0, x19
00000000002a53e4	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccGenericReaction::MoveNonGenericsIntoSeparateComponents()`

- **符号原名**：`__ZN17ccGenericReaction37MoveNonGenericsIntoSeparateComponentsEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：195 行

```asm
00000000002a4428	sub	sp, sp, #0x190
00000000002a442c	stp	x28, x27, [sp, #0x130]
00000000002a4430	stp	x26, x25, [sp, #0x140]
00000000002a4434	stp	x24, x23, [sp, #0x150]
00000000002a4438	stp	x22, x21, [sp, #0x160]
00000000002a443c	stp	x20, x19, [sp, #0x170]
00000000002a4440	stp	x29, x30, [sp, #0x180]
00000000002a4444	add	x29, sp, #0x180
00000000002a4448	ldr	x26, [x0, #0x190]
00000000002a444c	add	x25, x0, #0x198
00000000002a4450	cmp	x26, x25
00000000002a4454	b.eq	0x2a46a8
00000000002a4458	mov	x19, x0
00000000002a445c	mov	w28, #0x0
00000000002a4460	mov	x27, sp
00000000002a4464	ldr	x20, [x26, #0x20]
00000000002a4468	mov	x0, x19
00000000002a446c	mov	x1, x20
00000000002a4470	bl	__ZNK17ccGenericReaction18AtomsThatAreRNodesEPK10ccMolecule
00000000002a4474	mov	x22, x0
00000000002a4478	sub	x0, x29, #0xb8
00000000002a447c	mov	w1, #-0x1
00000000002a4480	bl	__ZN5ccSetC1Ei
00000000002a4484	add	x0, sp, #0x70
00000000002a4488	mov	w1, #-0x1
00000000002a448c	bl	__ZN5ccSetC1Ei
00000000002a4490	ldr	x8, [x20]
00000000002a4494	ldr	x8, [x8, #0x130]
00000000002a4498	mov	x0, x20
00000000002a449c	blr	x8
00000000002a44a0	mov	x1, x0
00000000002a44a4	add	x0, sp, #0x18
00000000002a44a8	bl	__ZN5ccSetC1Ei
00000000002a44ac	add	x0, sp, #0x18
00000000002a44b0	mov	w1, #-0x1
00000000002a44b4	bl	__ZN5ccSet4FillEi
00000000002a44b8	mov	x0, x20
00000000002a44bc	mov	w1, #0x20
00000000002a44c0	mov	w2, #0x10
00000000002a44c4	mov	w3, #0x0
00000000002a44c8	mov	x4, #0x0
00000000002a44cc	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
00000000002a44d0	mov	x21, x0
00000000002a44d4	ldr	w8, [sp, #0x68]
00000000002a44d8	cmn	w8, #0x1
00000000002a44dc	b.eq	0x2a455c
00000000002a44e0	add	x0, sp, #0x18
00000000002a44e4	mov	w1, #-0x1
00000000002a44e8	bl	__ZNK5ccSet7NextMemEi
00000000002a44ec	mov	x23, x0
00000000002a44f0	mov	x0, x21
00000000002a44f4	bl	__ZNK5ccAdj11GetFragInfoEv
00000000002a44f8	mov	x1, x23
00000000002a44fc	bl	__ZNK10ccFragInfo15GetAtomsFragNumEi
00000000002a4500	mov	x23, x0
00000000002a4504	mov	x0, x21
00000000002a4508	bl	__ZNK5ccAdj11GetFragInfoEv
00000000002a450c	add	x0, x0, #0x18
00000000002a4510	mov	x1, x23
00000000002a4514	bl	__ZNK10ccSetArrayixEi
00000000002a4518	mov	x24, x0
00000000002a451c	add	x0, sp, #0x18
00000000002a4520	mov	x1, x24
00000000002a4524	bl	__ZN5ccSetmIERKS_
00000000002a4528	sub	x0, x29, #0xb8
00000000002a452c	mov	x1, x23
00000000002a4530	mov	w2, #0x1
00000000002a4534	bl	__ZN5ccSet6SetMemEib
00000000002a4538	mov	x0, x24
00000000002a453c	mov	x1, x22
00000000002a4540	bl	__ZNK5ccSet10IntersectsERKS_
00000000002a4544	cbz	w0, 0x2a44d4
00000000002a4548	add	x0, sp, #0x70
00000000002a454c	mov	x1, x23
00000000002a4550	mov	w2, #0x1
00000000002a4554	bl	__ZN5ccSet6SetMemEib
00000000002a4558	b	0x2a44d4
00000000002a455c	ldr	w8, [sp, #0xc0]
00000000002a4560	cmn	w8, #0x1
00000000002a4564	b.eq	0x2a4654
00000000002a4568	ldur	w0, [x29, #-0x64]
00000000002a456c	tbz	w0, #0x1f, 0x2a457c
00000000002a4570	sub	x0, x29, #0xb8
00000000002a4574	bl	__ZNK5ccSet14CountTotalBitsEv
00000000002a4578	stur	w0, [x29, #-0x64]
00000000002a457c	cmp	w0, #0x1
00000000002a4580	b.eq	0x2a4654
00000000002a4584	ldr	w0, [sp, #0xc4]
00000000002a4588	tbz	w0, #0x1f, 0x2a4598
00000000002a458c	add	x0, sp, #0x70
00000000002a4590	bl	__ZNK5ccSet14CountTotalBitsEv
00000000002a4594	str	w0, [sp, #0xc4]
00000000002a4598	cmp	w0, #0x1
00000000002a459c	b.eq	0x2a4654
00000000002a45a0	ldur	w23, [x29, #-0x64]
00000000002a45a4	tbz	w23, #0x1f, 0x2a45b8
00000000002a45a8	sub	x0, x29, #0xb8
00000000002a45ac	bl	__ZNK5ccSet14CountTotalBitsEv
00000000002a45b0	mov	x23, x0
00000000002a45b4	stur	w0, [x29, #-0x64]
00000000002a45b8	stp	xzr, xzr, [sp]
00000000002a45bc	str	xzr, [sp, #0x10]
00000000002a45c0	add	x0, sp, #0x70
00000000002a45c4	mov	w1, #-0x1
00000000002a45c8	bl	__ZNK5ccSet7NextMemEi
00000000002a45cc	mov	x22, x0
00000000002a45d0	add	w23, w23, #0x1
00000000002a45d4	cmn	w22, #0x1
00000000002a45d8	b.eq	0x2a461c
00000000002a45dc	mov	x0, x21
00000000002a45e0	bl	__ZNK5ccAdj11GetFragInfoEv
00000000002a45e4	add	x0, x0, #0x18
00000000002a45e8	mov	x1, x22
00000000002a45ec	bl	__ZNK10ccSetArrayixEi
00000000002a45f0	mov	x1, x0
00000000002a45f4	mov	x0, sp
00000000002a45f8	bl	__ZNSt3__16vectorI5ccSetNS_9allocatorIS1_EEE9push_backB8ue170006ERKS1_
00000000002a45fc	sub	w23, w23, #0x1
00000000002a4600	cmp	w23, #0x3
00000000002a4604	b.lt	0x2a461c
00000000002a4608	add	x0, sp, #0x70
00000000002a460c	mov	x1, x22
00000000002a4610	bl	__ZNK5ccSet7NextMemEi
00000000002a4614	mov	x22, x0
00000000002a4618	b	0x2a45d4
00000000002a461c	ldr	x21, [sp]
00000000002a4620	ldr	x8, [sp, #0x8]
00000000002a4624	cmp	x21, x8
00000000002a4628	b.eq	0x2a4644
00000000002a462c	mov	x0, x19
00000000002a4630	mov	x1, x21
00000000002a4634	mov	x2, x20
00000000002a4638	bl	__ZN10ccReaction25MoveAtomsIntoNewComponentERK5ccSetP10ccMolecule
00000000002a463c	add	x21, x21, #0x58
00000000002a4640	b	0x2a4620
00000000002a4644	stur	x27, [x29, #-0x60]
00000000002a4648	sub	x0, x29, #0x60
00000000002a464c	bl	__ZNSt3__16vectorI5ccSetNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000002a4650	mov	w28, #0x1
00000000002a4654	add	x0, sp, #0x18
00000000002a4658	bl	__ZN5ccSetD1Ev
00000000002a465c	add	x0, sp, #0x70
00000000002a4660	bl	__ZN5ccSetD1Ev
00000000002a4664	sub	x0, x29, #0xb8
00000000002a4668	bl	__ZN5ccSetD1Ev
00000000002a466c	ldr	x9, [x26, #0x8]
00000000002a4670	cbz	x9, 0x2a4684
00000000002a4674	mov	x8, x9
00000000002a4678	ldr	x9, [x9]
00000000002a467c	cbnz	x9, 0x2a4674
00000000002a4680	b	0x2a4698
00000000002a4684	ldr	x8, [x26, #0x10]
00000000002a4688	ldr	x9, [x8]
00000000002a468c	cmp	x9, x26
00000000002a4690	mov	x26, x8
00000000002a4694	b.ne	0x2a4684
00000000002a4698	mov	x26, x8
00000000002a469c	cmp	x8, x25
00000000002a46a0	b.ne	0x2a4464
00000000002a46a4	b	0x2a46ac
00000000002a46a8	mov	w28, #0x0
00000000002a46ac	and	w0, w28, #0x1
00000000002a46b0	ldp	x29, x30, [sp, #0x180]
00000000002a46b4	ldp	x20, x19, [sp, #0x170]
00000000002a46b8	ldp	x22, x21, [sp, #0x160]
00000000002a46bc	ldp	x24, x23, [sp, #0x150]
00000000002a46c0	ldp	x26, x25, [sp, #0x140]
00000000002a46c4	ldp	x28, x27, [sp, #0x130]
00000000002a46c8	add	sp, sp, #0x190
00000000002a46cc	ret
00000000002a46d0	b	0x2a4710
00000000002a46d4	b	0x2a46f4
00000000002a46d8	b	0x2a4710
00000000002a46dc	mov	x19, x0
00000000002a46e0	b	0x2a4724
00000000002a46e4	b	0x2a4710
00000000002a46e8	mov	x19, x0
00000000002a46ec	b	0x2a471c
00000000002a46f0	b	0x2a46f4
00000000002a46f4	mov	x19, x0
00000000002a46f8	mov	x8, sp
00000000002a46fc	stur	x8, [x29, #-0x60]
00000000002a4700	sub	x0, x29, #0x60
00000000002a4704	bl	__ZNSt3__16vectorI5ccSetNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000002a4708	b	0x2a4714
00000000002a470c	b	0x2a4710
00000000002a4710	mov	x19, x0
00000000002a4714	add	x0, sp, #0x18
00000000002a4718	bl	__ZN5ccSetD1Ev
00000000002a471c	add	x0, sp, #0x70
00000000002a4720	bl	__ZN5ccSetD1Ev
00000000002a4724	sub	x0, x29, #0xb8
00000000002a4728	bl	__ZN5ccSetD1Ev
00000000002a472c	mov	x0, x19
00000000002a4730	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccGenericReaction::EnsureRsAreFullyMapped()`

- **符号原名**：`__ZN17ccGenericReaction22EnsureRsAreFullyMappedEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：194 行

```asm
00000000002a4dc8	sub	sp, sp, #0x80
00000000002a4dcc	stp	x26, x25, [sp, #0x30]
00000000002a4dd0	stp	x24, x23, [sp, #0x40]
00000000002a4dd4	stp	x22, x21, [sp, #0x50]
00000000002a4dd8	stp	x20, x19, [sp, #0x60]
00000000002a4ddc	stp	x29, x30, [sp, #0x70]
00000000002a4de0	add	x29, sp, #0x70
00000000002a4de4	mov	x19, x0
00000000002a4de8	ldp	x24, x8, [x0, #0xb8]
00000000002a4dec	cmp	x24, x8
00000000002a4df0	b.eq	0x2a4f18
00000000002a4df4	ldr	x1, [x24]
00000000002a4df8	mov	x0, x19
00000000002a4dfc	bl	__ZNK17ccGenericReaction18AtomsThatAreRNodesEPK10ccMolecule
00000000002a4e00	mov	x20, x0
00000000002a4e04	ldr	x1, [x24]
00000000002a4e08	mov	x0, x19
00000000002a4e0c	bl	__ZNK17ccGenericReaction18AtomsThatAreRNodesEPK10ccMolecule
00000000002a4e10	mov	x0, x20
00000000002a4e14	mov	w1, #-0x1
00000000002a4e18	bl	__ZNK5ccSet7NextMemEi
00000000002a4e1c	cmn	w0, #0x1
00000000002a4e20	b.eq	0x2a4ed4
00000000002a4e24	mov	x20, x0
00000000002a4e28	ldr	x8, [x24]
00000000002a4e2c	str	x8, [sp, #0x20]
00000000002a4e30	str	w20, [sp, #0x28]
00000000002a4e34	add	x1, sp, #0x20
00000000002a4e38	mov	x0, x19
00000000002a4e3c	bl	__ZNK10ccReaction10GetAtomMapERK15ccComponentAtom
00000000002a4e40	mov	x21, x0
00000000002a4e44	ldr	x23, [x21], #0x8
00000000002a4e48	cmp	x23, x21
00000000002a4e4c	b.eq	0x2a4eb4
00000000002a4e50	ldr	x1, [x24]
00000000002a4e54	mov	x0, x19
00000000002a4e58	mov	x2, x20
00000000002a4e5c	bl	__ZNK17ccGenericReaction10AtomsRNodeEP10ccMoleculei
00000000002a4e60	mov	x22, x0
00000000002a4e64	ldr	x1, [x23, #0x20]
00000000002a4e68	ldr	w2, [x23, #0x28]
00000000002a4e6c	mov	x0, x19
00000000002a4e70	bl	__ZNK17ccGenericReaction10AtomsRNodeEP10ccMoleculei
00000000002a4e74	cmp	w22, w0
00000000002a4e78	b.ne	0x2a4ee0
00000000002a4e7c	ldr	x9, [x23, #0x8]
00000000002a4e80	cbz	x9, 0x2a4e94
00000000002a4e84	mov	x8, x9
00000000002a4e88	ldr	x9, [x9]
00000000002a4e8c	cbnz	x9, 0x2a4e84
00000000002a4e90	b	0x2a4ea8
00000000002a4e94	ldr	x8, [x23, #0x10]
00000000002a4e98	ldr	x9, [x8]
00000000002a4e9c	cmp	x9, x23
00000000002a4ea0	mov	x23, x8
00000000002a4ea4	b.ne	0x2a4e94
00000000002a4ea8	mov	x23, x8
00000000002a4eac	cmp	x8, x21
00000000002a4eb0	b.ne	0x2a4e50
00000000002a4eb4	ldr	x1, [x24]
00000000002a4eb8	mov	x0, x19
00000000002a4ebc	bl	__ZNK17ccGenericReaction18AtomsThatAreRNodesEPK10ccMolecule
00000000002a4ec0	mov	x1, x20
00000000002a4ec4	bl	__ZNK5ccSet7NextMemEi
00000000002a4ec8	mov	x20, x0
00000000002a4ecc	cmn	w0, #0x1
00000000002a4ed0	b.ne	0x2a4e28
00000000002a4ed4	add	x24, x24, #0x8
00000000002a4ed8	ldr	x8, [x19, #0xc0]
00000000002a4edc	b	0x2a4dec
00000000002a4ee0	mov	x0, x19
00000000002a4ee4	bl	__ZN10ccReaction10ClearAaMapEv
00000000002a4ee8	mov	x0, x19
00000000002a4eec	mov	x1, #0x0
00000000002a4ef0	mov	w2, #0x0
00000000002a4ef4	mov	w3, #0x0
00000000002a4ef8	bl	__ZN10ccReaction15MakeAtomAtomMapEP9csTimeouttj
00000000002a4efc	ldp	x29, x30, [sp, #0x70]
00000000002a4f00	ldp	x20, x19, [sp, #0x60]
00000000002a4f04	ldp	x22, x21, [sp, #0x50]
00000000002a4f08	ldp	x24, x23, [sp, #0x40]
00000000002a4f0c	ldp	x26, x25, [sp, #0x30]
00000000002a4f10	add	sp, sp, #0x80
00000000002a4f14	ret
00000000002a4f18	ldr	x23, [x19, #0xb8]
00000000002a4f1c	cmp	x23, x24
00000000002a4f20	b.eq	0x2a4efc
00000000002a4f24	mov	w24, #0x0
00000000002a4f28	ldr	x1, [x23]
00000000002a4f2c	mov	x0, x19
00000000002a4f30	bl	__ZNK17ccGenericReaction18AtomsThatAreRNodesEPK10ccMolecule
00000000002a4f34	mov	x20, x0
00000000002a4f38	ldr	x1, [x23]
00000000002a4f3c	mov	x0, x19
00000000002a4f40	bl	__ZNK17ccGenericReaction18AtomsThatAreRNodesEPK10ccMolecule
00000000002a4f44	mov	x0, x20
00000000002a4f48	mov	w1, #-0x1
00000000002a4f4c	bl	__ZNK5ccSet7NextMemEi
00000000002a4f50	cmn	w0, #0x1
00000000002a4f54	b.eq	0x2a5094
00000000002a4f58	mov	x20, x0
00000000002a4f5c	ldr	x8, [x23]
00000000002a4f60	str	x8, [sp, #0x20]
00000000002a4f64	str	w20, [sp, #0x28]
00000000002a4f68	add	x1, sp, #0x20
00000000002a4f6c	mov	x0, x19
00000000002a4f70	bl	__ZNK10ccReaction10GetAtomMapERK15ccComponentAtom
00000000002a4f74	ldr	x8, [x0, #0x10]
00000000002a4f78	cbz	x8, 0x2a4fa0
00000000002a4f7c	ldr	x1, [x23]
00000000002a4f80	mov	x0, x19
00000000002a4f84	bl	__ZNK17ccGenericReaction18AtomsThatAreRNodesEPK10ccMolecule
00000000002a4f88	mov	x1, x20
00000000002a4f8c	bl	__ZNK5ccSet7NextMemEi
00000000002a4f90	mov	x20, x0
00000000002a4f94	cmn	w0, #0x1
00000000002a4f98	b.ne	0x2a4f5c
00000000002a4f9c	b	0x2a5094
00000000002a4fa0	ldr	x25, [x19, #0xb8]
00000000002a4fa4	ldr	x8, [x19, #0xc0]
00000000002a4fa8	cmp	x25, x8
00000000002a4fac	b.eq	0x2a4f7c
00000000002a4fb0	ldr	x1, [x25]
00000000002a4fb4	ldr	x8, [x23]
00000000002a4fb8	cmp	x1, x8
00000000002a4fbc	b.eq	0x2a508c
00000000002a4fc0	mov	x0, x19
00000000002a4fc4	bl	__ZNK17ccGenericReaction18AtomsThatAreRNodesEPK10ccMolecule
00000000002a4fc8	mov	x21, x0
00000000002a4fcc	ldr	x1, [x25]
00000000002a4fd0	mov	x0, x19
00000000002a4fd4	bl	__ZNK17ccGenericReaction18AtomsThatAreRNodesEPK10ccMolecule
00000000002a4fd8	mov	x0, x21
00000000002a4fdc	mov	w1, #-0x1
00000000002a4fe0	bl	__ZNK5ccSet7NextMemEi
00000000002a4fe4	cmn	w0, #0x1
00000000002a4fe8	b.eq	0x2a508c
00000000002a4fec	mov	x21, x0
00000000002a4ff0	ldr	x1, [x23]
00000000002a4ff4	mov	x0, x19
00000000002a4ff8	mov	x2, x20
00000000002a4ffc	bl	__ZNK17ccGenericReaction10AtomsRNodeEP10ccMoleculei
00000000002a5000	mov	x22, x0
00000000002a5004	ldr	x1, [x25]
00000000002a5008	mov	x0, x19
00000000002a500c	mov	x2, x21
00000000002a5010	bl	__ZNK17ccGenericReaction10AtomsRNodeEP10ccMoleculei
00000000002a5014	cmp	w22, w0
00000000002a5018	b.ne	0x2a506c
00000000002a501c	ldr	x1, [x23]
00000000002a5020	mov	x0, x19
00000000002a5024	bl	__ZNK10ccReaction17GetComponentsUnitEPK10ccMolecule
00000000002a5028	mov	x22, x0
00000000002a502c	ldr	x1, [x25]
00000000002a5030	mov	x0, x19
00000000002a5034	bl	__ZNK10ccReaction17GetComponentsUnitEPK10ccMolecule
00000000002a5038	cmp	x22, x0
00000000002a503c	b.eq	0x2a506c
00000000002a5040	ldr	x8, [x23]
00000000002a5044	str	x8, [sp, #0x10]
00000000002a5048	str	w20, [sp, #0x18]
00000000002a504c	ldr	x8, [x25]
00000000002a5050	str	x8, [sp]
00000000002a5054	str	w21, [sp, #0x8]
00000000002a5058	add	x1, sp, #0x10
00000000002a505c	mov	x2, sp
00000000002a5060	mov	x0, x19
00000000002a5064	bl	__ZN10ccReaction14AddAtomMappingERK15ccComponentAtomS2_
00000000002a5068	mov	w24, #0x1
00000000002a506c	ldr	x1, [x25]
00000000002a5070	mov	x0, x19
00000000002a5074	bl	__ZNK17ccGenericReaction18AtomsThatAreRNodesEPK10ccMolecule
00000000002a5078	mov	x1, x21
00000000002a507c	bl	__ZNK5ccSet7NextMemEi
00000000002a5080	mov	x21, x0
00000000002a5084	cmn	w0, #0x1
00000000002a5088	b.ne	0x2a4ff0
00000000002a508c	add	x25, x25, #0x8
00000000002a5090	b	0x2a4fa4
00000000002a5094	add	x23, x23, #0x8
00000000002a5098	ldr	x8, [x19, #0xc0]
00000000002a509c	cmp	x23, x8
00000000002a50a0	b.ne	0x2a4f28
00000000002a50a4	tbz	w24, #0x0, 0x2a4efc
00000000002a50a8	mov	x0, x19
00000000002a50ac	bl	__ZN10ccReaction20ClearReactionCentersEv
00000000002a50b0	mov	x0, x19
00000000002a50b4	bl	__ZNK10ccReaction19UndefineAdvancedMapEv
00000000002a50b8	mov	x0, x19
00000000002a50bc	mov	w1, #0x4
00000000002a50c0	mov	w2, #0x0
00000000002a50c4	mov	x3, #0x0
00000000002a50c8	bl	__ZN10ccReaction15MakeAdvancedMapENS_21GenerateCtrInfo_FlagsEtP9csTimeout
00000000002a50cc	b	0x2a4efc
```

### `ccGenericReaction::ccGenericReaction(ccGenericReaction const&)`

- **符号原名**：`__ZN17ccGenericReactionC2ERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：132 行

```asm
00000000002a0c28	sub	sp, sp, #0xa0
00000000002a0c2c	stp	x28, x27, [sp, #0x40]
00000000002a0c30	stp	x26, x25, [sp, #0x50]
00000000002a0c34	stp	x24, x23, [sp, #0x60]
00000000002a0c38	stp	x22, x21, [sp, #0x70]
00000000002a0c3c	stp	x20, x19, [sp, #0x80]
00000000002a0c40	stp	x29, x30, [sp, #0x90]
00000000002a0c44	add	x29, sp, #0x90
00000000002a0c48	mov	x27, x1
00000000002a0c4c	mov	x19, x0
00000000002a0c50	bl	__ZN10ccReactionC2Ev
00000000002a0c54	adrp	x8, 1827 ; 0x9c3000
00000000002a0c58	add	x8, x8, #0x690
00000000002a0c5c	str	x8, [x0]
00000000002a0c60	movi.2d	v0, #0000000000000000
00000000002a0c64	str	q0, [x0, #0x120]
00000000002a0c68	add	x8, x0, #0x120
00000000002a0c6c	str	x8, [x0, #0x118]
00000000002a0c70	add	x21, x0, #0x130
00000000002a0c74	mov	x8, x21
00000000002a0c78	str	q0, [x8, #0x8]!
00000000002a0c7c	add	x9, x0, #0x118
00000000002a0c80	str	x8, [x0, #0x130]
00000000002a0c84	add	x8, x0, #0x148
00000000002a0c88	str	x8, [sp, #0x20]
00000000002a0c8c	add	x8, x0, #0x150
00000000002a0c90	str	q0, [x0, #0x150]
00000000002a0c94	str	x8, [x0, #0x148]
00000000002a0c98	add	x20, x0, #0x160
00000000002a0c9c	mov	x8, x20
00000000002a0ca0	str	q0, [x8, #0x8]!
00000000002a0ca4	str	x8, [x0, #0x160]
00000000002a0ca8	add	x8, x0, #0x178
00000000002a0cac	stp	x8, x9, [sp, #0x28]
00000000002a0cb0	add	x8, x0, #0x180
00000000002a0cb4	str	q0, [x0, #0x180]
00000000002a0cb8	str	x8, [x0, #0x178]
00000000002a0cbc	add	x23, x0, #0x190
00000000002a0cc0	mov	x8, x23
00000000002a0cc4	str	q0, [x8, #0x8]!
00000000002a0cc8	str	x8, [x0, #0x190]
00000000002a0ccc	add	x9, x0, #0x1a8
00000000002a0cd0	add	x8, x0, #0x1b0
00000000002a0cd4	str	x8, [x0, #0x1a8]
00000000002a0cd8	add	x25, x0, #0x1c0
00000000002a0cdc	add	x28, x0, #0x1f0
00000000002a0ce0	mov	x8, x28
00000000002a0ce4	str	q0, [x8, #0x8]!
00000000002a0ce8	stp	q0, q0, [x0, #0x1b0]
00000000002a0cec	stp	q0, q0, [x0, #0x1d0]
00000000002a0cf0	str	x8, [x0, #0x1f0]
00000000002a0cf4	add	x8, x0, #0x208
00000000002a0cf8	stp	x9, x8, [sp, #0x10]
00000000002a0cfc	add	x8, x0, #0x210
00000000002a0d00	str	x8, [x0, #0x208]
00000000002a0d04	add	x26, x0, #0x220
00000000002a0d08	stp	q0, q0, [x0, #0x210]
00000000002a0d0c	str	xzr, [x0, #0x230]
00000000002a0d10	add	x22, x0, #0x238
00000000002a0d14	add	x8, x0, #0x240
00000000002a0d18	str	xzr, [x0, #0x240]
00000000002a0d1c	str	xzr, [x0, #0x248]
00000000002a0d20	str	x8, [x0, #0x238]
00000000002a0d24	add	x24, x0, #0x250
00000000002a0d28	add	x8, x0, #0x258
00000000002a0d2c	str	xzr, [x0, #0x258]
00000000002a0d30	str	xzr, [x0, #0x260]
00000000002a0d34	str	x8, [x0, #0x250]
00000000002a0d38	mov	x1, x27
00000000002a0d3c	bl	__ZN17ccGenericReactionaSERKS_
00000000002a0d40	mov	x0, x19
00000000002a0d44	ldp	x29, x30, [sp, #0x90]
00000000002a0d48	ldp	x20, x19, [sp, #0x80]
00000000002a0d4c	ldp	x22, x21, [sp, #0x70]
00000000002a0d50	ldp	x24, x23, [sp, #0x60]
00000000002a0d54	ldp	x26, x25, [sp, #0x50]
00000000002a0d58	ldp	x28, x27, [sp, #0x40]
00000000002a0d5c	add	sp, sp, #0xa0
00000000002a0d60	ret
00000000002a0d64	mov	x27, x25
00000000002a0d68	stp	x20, x21, [sp]
00000000002a0d6c	ldr	x25, [sp, #0x10]
00000000002a0d70	ldr	x21, [sp, #0x20]
00000000002a0d74	mov	x20, x0
00000000002a0d78	ldr	x1, [x19, #0x258]
00000000002a0d7c	mov	x0, x24
00000000002a0d80	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_3mapIP10ccMolecule5ccSetNS_4lessIS4_EENS_9allocatorINS_4pairIKS4_S5_EEEEEEEENS_19__map_value_compareIiSE_NS6_IiEELb1EEENS8_ISE_EEE7destroyEPNS_11__tree_nodeISE_PvEE
00000000002a0d84	ldr	x1, [x19, #0x240]
00000000002a0d88	mov	x0, x22
00000000002a0d8c	bl	__ZNSt3__16__treeINS_12__value_typeI15ccComponentAtomiEENS_19__map_value_compareIS2_S3_NS_4lessIS2_EELb1EEENS_9allocatorIS3_EEE7destroyEPNS_11__tree_nodeIS3_PvEE
00000000002a0d90	str	x26, [sp, #0x38]
00000000002a0d94	add	x0, sp, #0x38
00000000002a0d98	bl	__ZNSt3__16vectorI5ccSetNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000002a0d9c	ldr	x1, [x19, #0x210]
00000000002a0da0	ldr	x0, [sp, #0x18]
00000000002a0da4	bl	__ZNSt3__16__treeINS_12__value_typeIPK10ccMolecule18ccClippingSymmetryEENS_19__map_value_compareIS4_S6_NS_4lessIS4_EELb1EEENS_9allocatorIS6_EEE7destroyEPNS_11__tree_nodeIS6_PvEE
00000000002a0da8	ldr	x1, [x19, #0x1f8]
00000000002a0dac	mov	x0, x28
00000000002a0db0	bl	__ZNSt3__16__treeINS_12__value_typeIP10ccMoleculejEENS_19__map_value_compareIS3_S4_NS_4lessIS3_EELb1EEENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
00000000002a0db4	ldr	x0, [x19, #0x1d8]
00000000002a0db8	cbz	x0, 0x2a0dc4
00000000002a0dbc	str	x0, [x19, #0x1e0]
00000000002a0dc0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002a0dc4	ldr	x0, [x27]
00000000002a0dc8	cbz	x0, 0x2a0dd4
00000000002a0dcc	str	x0, [x19, #0x1c8]
00000000002a0dd0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002a0dd4	ldr	x1, [x19, #0x1b0]
00000000002a0dd8	mov	x0, x25
00000000002a0ddc	bl	__ZNSt3__16__treeIP10ccMoleculeNS_4lessIS2_EENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000002a0de0	ldr	x1, [x19, #0x198]
00000000002a0de4	mov	x0, x23
00000000002a0de8	bl	__ZNSt3__16__treeIP10ccMoleculeNS_4lessIS2_EENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000002a0dec	ldr	x1, [x19, #0x180]
00000000002a0df0	ldr	x0, [sp, #0x28]
00000000002a0df4	bl	__ZNSt3__16__treeINS_12__value_typeIPK10ccMolecule5ccSetEENS_19__map_value_compareIS4_S6_NS_4lessIS4_EELb1EEENS_9allocatorIS6_EEE7destroyEPNS_11__tree_nodeIS6_PvEE
00000000002a0df8	ldr	x1, [x19, #0x168]
00000000002a0dfc	ldr	x0, [sp]
00000000002a0e00	bl	__ZNSt3__16__treeINS_12__value_typeIP14ccReactionUnit5ccSetEENS_19__map_value_compareIS3_S5_NS_4lessIS3_EELb1EEENS_9allocatorIS5_EEE7destroyEPNS_11__tree_nodeIS5_PvEE
00000000002a0e04	ldr	x1, [x19, #0x150]
00000000002a0e08	mov	x0, x21
00000000002a0e0c	bl	__ZNSt3__16__treeINS_12__value_typeIPK10ccMolecule5ccSetEENS_19__map_value_compareIS4_S6_NS_4lessIS4_EELb1EEENS_9allocatorIS6_EEE7destroyEPNS_11__tree_nodeIS6_PvEE
00000000002a0e10	ldr	x1, [x19, #0x138]
00000000002a0e14	ldr	x0, [sp, #0x8]
00000000002a0e18	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_6vectorIP10ccMoleculeNS_9allocatorIS4_EEEEEENS_19__map_value_compareIiS8_NS_4lessIiEELb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
00000000002a0e1c	ldr	x1, [x19, #0x120]
00000000002a0e20	ldr	x0, [sp, #0x30]
00000000002a0e24	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_3setIP10ccMoleculeNS_4lessIS4_EENS_9allocatorIS4_EEEEEENS_19__map_value_compareIiSA_NS5_IiEELb1EEENS7_ISA_EEE7destroyEPNS_11__tree_nodeISA_PvEE
00000000002a0e28	mov	x0, x19
00000000002a0e2c	bl	__ZN10ccReactionD2Ev
00000000002a0e30	mov	x0, x20
00000000002a0e34	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccGenericReaction::Analyze_Priv(ccErr**)`

- **符号原名**：`__ZN17ccGenericReaction12Analyze_PrivEPP5ccErr`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：96 行

```asm
00000000002a10ec	sub	sp, sp, #0x50
00000000002a10f0	stp	x22, x21, [sp, #0x20]
00000000002a10f4	stp	x20, x19, [sp, #0x30]
00000000002a10f8	stp	x29, x30, [sp, #0x40]
00000000002a10fc	add	x29, sp, #0x40
00000000002a1100	ldrb	w8, [x0, #0x115]
00000000002a1104	cbz	w8, 0x2a1110
00000000002a1108	mov	w21, #0x1
00000000002a110c	b	0x2a11bc
00000000002a1110	mov	x19, x1
00000000002a1114	mov	x20, x0
00000000002a1118	mov	w1, #0x0
00000000002a111c	mov	x2, x19
00000000002a1120	mov	w3, #0x10
00000000002a1124	mov	x4, #0x0
00000000002a1128	bl	__ZNK10ccReaction8ValidateEjPP5ccErrS2_Pb
00000000002a112c	mov	w21, #0x0
00000000002a1130	cbz	w0, 0x2a11bc
00000000002a1134	mov	w21, #0x1
00000000002a1138	strb	wzr, [x20, #0x114]
00000000002a113c	mov	x0, x20
00000000002a1140	bl	__ZN17ccGenericReaction5ClearEv
00000000002a1144	mov	x0, x20
00000000002a1148	bl	__ZN17ccGenericReaction13ParseReactionEv
00000000002a114c	mov	x0, x20
00000000002a1150	bl	__ZN17ccGenericReaction22PerceiveComponentRolesEv
00000000002a1154	mov	x0, x20
00000000002a1158	bl	__ZN17ccGenericReaction19CheckComponentRolesEv
00000000002a115c	strb	w21, [x20, #0x114]
00000000002a1160	mov	x0, x20
00000000002a1164	bl	__ZN17ccGenericReaction37MoveNonGenericsIntoSeparateComponentsEv
00000000002a1168	tbnz	w0, #0x0, 0x2a1138
00000000002a116c	mov	x0, x20
00000000002a1170	bl	__ZN17ccGenericReaction27PerceiveComponentSymmetriesEv
00000000002a1174	mov	x0, x20
00000000002a1178	bl	__ZN17ccGenericReaction22EnsureRsAreFullyMappedEv
00000000002a117c	mov	w21, #0x1
00000000002a1180	strb	w21, [x20, #0x115]
00000000002a1184	ldr	x8, [x20, #0x1a0]
00000000002a1188	cbnz	x8, 0x2a11bc
00000000002a118c	adrp	x1, 1663 ; 0x920000
00000000002a1190	add	x1, x1, #0x1a ; literal pool for: "Reaction has no variable features"
00000000002a1194	add	x0, sp, #0x8
00000000002a1198	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000002a119c	add	x1, sp, #0x8
00000000002a11a0	mov	x0, x19
00000000002a11a4	bl	__Z6SetFREPP5ccErrRKNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEE
00000000002a11a8	mov	x21, x0
00000000002a11ac	ldrsb	w8, [sp, #0x1f]
00000000002a11b0	tbz	w8, #0x1f, 0x2a11bc
00000000002a11b4	ldr	x0, [sp, #0x8]
00000000002a11b8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002a11bc	mov	x0, x21
00000000002a11c0	ldp	x29, x30, [sp, #0x40]
00000000002a11c4	ldp	x20, x19, [sp, #0x30]
00000000002a11c8	ldp	x22, x21, [sp, #0x20]
00000000002a11cc	add	sp, sp, #0x50
00000000002a11d0	ret
00000000002a11d4	mov	x20, x0
00000000002a11d8	ldrsb	w8, [sp, #0x1f]
00000000002a11dc	tbz	w8, #0x1f, 0x2a11e8
00000000002a11e0	ldr	x0, [sp, #0x8]
00000000002a11e4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002a11e8	mov	x0, x20
00000000002a11ec	bl	0x888b00 ; symbol stub for: __Unwind_Resume
00000000002a11f0	b	0x2a11f4
00000000002a11f4	mov	x20, x0
00000000002a11f8	cmp	w1, #0x1
00000000002a11fc	b.ne	0x2a11e8
00000000002a1200	mov	x0, x20
00000000002a1204	bl	0x8892d4 ; symbol stub for: ___cxa_begin_catch
00000000002a1208	mov	x20, x0
00000000002a120c	mov	w0, #0x60
00000000002a1210	bl	0x889298 ; symbol stub for: __Znwm
00000000002a1214	mov	x21, x0
00000000002a1218	ldr	x8, [x20]
00000000002a121c	ldr	x8, [x8, #0x10]
00000000002a1220	mov	x0, x20
00000000002a1224	blr	x8
00000000002a1228	mov	x1, x0
00000000002a122c	mov	x0, x21
00000000002a1230	bl	__ZN5ccErrC1EPKcz
00000000002a1234	mov	x0, x19
00000000002a1238	mov	x1, x21
00000000002a123c	bl	__Z6SetFREPP5ccErrS0_
00000000002a1240	mov	x21, x0
00000000002a1244	bl	0x8892e0 ; symbol stub for: ___cxa_end_catch
00000000002a1248	b	0x2a11bc
00000000002a124c	mov	x20, x0
00000000002a1250	mov	x0, x21
00000000002a1254	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002a1258	b	0x2a1260
00000000002a125c	mov	x20, x0
00000000002a1260	bl	0x8892e0 ; symbol stub for: ___cxa_end_catch
00000000002a1264	b	0x2a11e8
00000000002a1268	bl	___clang_call_terminate
```

### `ccGenericReaction::Clear()`

- **符号原名**：`__ZN17ccGenericReaction5ClearEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：68 行

```asm
00000000002a0a44	stp	x20, x19, [sp, #-0x20]!
00000000002a0a48	stp	x29, x30, [sp, #0x10]
00000000002a0a4c	add	x29, sp, #0x10
00000000002a0a50	mov	x19, x0
00000000002a0a54	add	x0, x0, #0x238
00000000002a0a58	add	x20, x19, #0x240
00000000002a0a5c	ldr	x1, [x19, #0x240]
00000000002a0a60	bl	__ZNSt3__16__treeINS_12__value_typeI15ccComponentAtomiEENS_19__map_value_compareIS2_S3_NS_4lessIS2_EELb1EEENS_9allocatorIS3_EEE7destroyEPNS_11__tree_nodeIS3_PvEE
00000000002a0a64	str	x20, [x19, #0x238]
00000000002a0a68	str	xzr, [x19, #0x248]
00000000002a0a6c	str	xzr, [x19, #0x240]
00000000002a0a70	add	x0, x19, #0x190
00000000002a0a74	add	x20, x19, #0x198
00000000002a0a78	ldr	x1, [x19, #0x198]
00000000002a0a7c	bl	__ZNSt3__16__treeIP10ccMoleculeNS_4lessIS2_EENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000002a0a80	stp	xzr, xzr, [x19, #0x198]
00000000002a0a84	str	x20, [x19, #0x190]
00000000002a0a88	ldr	x8, [x19, #0x1c0]
00000000002a0a8c	str	x8, [x19, #0x1c8]
00000000002a0a90	add	x0, x19, #0x1a8
00000000002a0a94	add	x20, x19, #0x1b0
00000000002a0a98	ldr	x1, [x19, #0x1b0]
00000000002a0a9c	bl	__ZNSt3__16__treeIP10ccMoleculeNS_4lessIS2_EENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000002a0aa0	stp	xzr, xzr, [x19, #0x1b0]
00000000002a0aa4	str	x20, [x19, #0x1a8]
00000000002a0aa8	ldr	x8, [x19, #0x1d8]
00000000002a0aac	str	x8, [x19, #0x1e0]
00000000002a0ab0	add	x0, x19, #0x178
00000000002a0ab4	add	x20, x19, #0x180
00000000002a0ab8	ldr	x1, [x19, #0x180]
00000000002a0abc	bl	__ZNSt3__16__treeINS_12__value_typeIPK10ccMolecule5ccSetEENS_19__map_value_compareIS4_S6_NS_4lessIS4_EELb1EEENS_9allocatorIS6_EEE7destroyEPNS_11__tree_nodeIS6_PvEE
00000000002a0ac0	stp	xzr, xzr, [x19, #0x180]
00000000002a0ac4	str	x20, [x19, #0x178]
00000000002a0ac8	add	x0, x19, #0x118
00000000002a0acc	add	x20, x19, #0x120
00000000002a0ad0	ldr	x1, [x19, #0x120]
00000000002a0ad4	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_3setIP10ccMoleculeNS_4lessIS4_EENS_9allocatorIS4_EEEEEENS_19__map_value_compareIiSA_NS5_IiEELb1EEENS7_ISA_EEE7destroyEPNS_11__tree_nodeISA_PvEE
00000000002a0ad8	stp	xzr, xzr, [x19, #0x120]
00000000002a0adc	str	x20, [x19, #0x118]
00000000002a0ae0	add	x0, x19, #0x130
00000000002a0ae4	add	x20, x19, #0x138
00000000002a0ae8	ldr	x1, [x19, #0x138]
00000000002a0aec	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_6vectorIP10ccMoleculeNS_9allocatorIS4_EEEEEENS_19__map_value_compareIiS8_NS_4lessIiEELb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
00000000002a0af0	stp	xzr, xzr, [x19, #0x138]
00000000002a0af4	str	x20, [x19, #0x130]
00000000002a0af8	add	x0, x19, #0x148
00000000002a0afc	add	x20, x19, #0x150
00000000002a0b00	ldr	x1, [x19, #0x150]
00000000002a0b04	bl	__ZNSt3__16__treeINS_12__value_typeIPK10ccMolecule5ccSetEENS_19__map_value_compareIS4_S6_NS_4lessIS4_EELb1EEENS_9allocatorIS6_EEE7destroyEPNS_11__tree_nodeIS6_PvEE
00000000002a0b08	stp	xzr, xzr, [x19, #0x150]
00000000002a0b0c	str	x20, [x19, #0x148]
00000000002a0b10	add	x0, x19, #0x1f0
00000000002a0b14	add	x20, x19, #0x1f8
00000000002a0b18	ldr	x1, [x19, #0x1f8]
00000000002a0b1c	bl	__ZNSt3__16__treeINS_12__value_typeIP10ccMoleculejEENS_19__map_value_compareIS3_S4_NS_4lessIS3_EELb1EEENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
00000000002a0b20	stp	xzr, xzr, [x19, #0x1f8]
00000000002a0b24	str	x20, [x19, #0x1f0]
00000000002a0b28	add	x0, x19, #0x250
00000000002a0b2c	add	x20, x19, #0x258
00000000002a0b30	ldr	x1, [x19, #0x258]
00000000002a0b34	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_3mapIP10ccMolecule5ccSetNS_4lessIS4_EENS_9allocatorINS_4pairIKS4_S5_EEEEEEEENS_19__map_value_compareIiSE_NS6_IiEELb1EEENS8_ISE_EEE7destroyEPNS_11__tree_nodeISE_PvEE
00000000002a0b38	str	x20, [x19, #0x250]
00000000002a0b3c	str	xzr, [x19, #0x260]
00000000002a0b40	str	xzr, [x19, #0x258]
00000000002a0b44	strh	wzr, [x19, #0x114]
00000000002a0b48	ldp	x29, x30, [sp, #0x10]
00000000002a0b4c	ldp	x20, x19, [sp], #0x20
00000000002a0b50	ret
```

### `ccGenericReaction::~ccGenericReaction()`

- **符号原名**：`__ZN17ccGenericReactionD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：59 行

```asm
00000000002a0e88	sub	sp, sp, #0x30
00000000002a0e8c	stp	x20, x19, [sp, #0x10]
00000000002a0e90	stp	x29, x30, [sp, #0x20]
00000000002a0e94	add	x29, sp, #0x20
00000000002a0e98	mov	x19, x0
00000000002a0e9c	adrp	x8, 1827 ; 0x9c3000
00000000002a0ea0	add	x8, x8, #0x690
00000000002a0ea4	str	x8, [x0]
00000000002a0ea8	add	x0, x0, #0x250
00000000002a0eac	ldr	x1, [x19, #0x258]
00000000002a0eb0	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_3mapIP10ccMolecule5ccSetNS_4lessIS4_EENS_9allocatorINS_4pairIKS4_S5_EEEEEEEENS_19__map_value_compareIiSE_NS6_IiEELb1EEENS8_ISE_EEE7destroyEPNS_11__tree_nodeISE_PvEE
00000000002a0eb4	add	x0, x19, #0x238
00000000002a0eb8	ldr	x1, [x19, #0x240]
00000000002a0ebc	bl	__ZNSt3__16__treeINS_12__value_typeI15ccComponentAtomiEENS_19__map_value_compareIS2_S3_NS_4lessIS2_EELb1EEENS_9allocatorIS3_EEE7destroyEPNS_11__tree_nodeIS3_PvEE
00000000002a0ec0	add	x8, x19, #0x220
00000000002a0ec4	str	x8, [sp, #0x8]
00000000002a0ec8	add	x0, sp, #0x8
00000000002a0ecc	bl	__ZNSt3__16vectorI5ccSetNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000002a0ed0	add	x0, x19, #0x208
00000000002a0ed4	ldr	x1, [x19, #0x210]
00000000002a0ed8	bl	__ZNSt3__16__treeINS_12__value_typeIPK10ccMolecule18ccClippingSymmetryEENS_19__map_value_compareIS4_S6_NS_4lessIS4_EELb1EEENS_9allocatorIS6_EEE7destroyEPNS_11__tree_nodeIS6_PvEE
00000000002a0edc	add	x0, x19, #0x1f0
00000000002a0ee0	ldr	x1, [x19, #0x1f8]
00000000002a0ee4	bl	__ZNSt3__16__treeINS_12__value_typeIP10ccMoleculejEENS_19__map_value_compareIS3_S4_NS_4lessIS3_EELb1EEENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
00000000002a0ee8	ldr	x0, [x19, #0x1d8]
00000000002a0eec	cbz	x0, 0x2a0ef8
00000000002a0ef0	str	x0, [x19, #0x1e0]
00000000002a0ef4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002a0ef8	ldr	x0, [x19, #0x1c0]
00000000002a0efc	cbz	x0, 0x2a0f08
00000000002a0f00	str	x0, [x19, #0x1c8]
00000000002a0f04	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002a0f08	add	x0, x19, #0x1a8
00000000002a0f0c	ldr	x1, [x19, #0x1b0]
00000000002a0f10	bl	__ZNSt3__16__treeIP10ccMoleculeNS_4lessIS2_EENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000002a0f14	add	x0, x19, #0x190
00000000002a0f18	ldr	x1, [x19, #0x198]
00000000002a0f1c	bl	__ZNSt3__16__treeIP10ccMoleculeNS_4lessIS2_EENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000002a0f20	add	x0, x19, #0x178
00000000002a0f24	ldr	x1, [x19, #0x180]
00000000002a0f28	bl	__ZNSt3__16__treeINS_12__value_typeIPK10ccMolecule5ccSetEENS_19__map_value_compareIS4_S6_NS_4lessIS4_EELb1EEENS_9allocatorIS6_EEE7destroyEPNS_11__tree_nodeIS6_PvEE
00000000002a0f2c	add	x0, x19, #0x160
00000000002a0f30	ldr	x1, [x19, #0x168]
00000000002a0f34	bl	__ZNSt3__16__treeINS_12__value_typeIP14ccReactionUnit5ccSetEENS_19__map_value_compareIS3_S5_NS_4lessIS3_EELb1EEENS_9allocatorIS5_EEE7destroyEPNS_11__tree_nodeIS5_PvEE
00000000002a0f38	add	x0, x19, #0x148
00000000002a0f3c	ldr	x1, [x19, #0x150]
00000000002a0f40	bl	__ZNSt3__16__treeINS_12__value_typeIPK10ccMolecule5ccSetEENS_19__map_value_compareIS4_S6_NS_4lessIS4_EELb1EEENS_9allocatorIS6_EEE7destroyEPNS_11__tree_nodeIS6_PvEE
00000000002a0f44	add	x0, x19, #0x130
00000000002a0f48	ldr	x1, [x19, #0x138]
00000000002a0f4c	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_6vectorIP10ccMoleculeNS_9allocatorIS4_EEEEEENS_19__map_value_compareIiS8_NS_4lessIiEELb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
00000000002a0f50	add	x0, x19, #0x118
00000000002a0f54	ldr	x1, [x19, #0x120]
00000000002a0f58	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_3setIP10ccMoleculeNS_4lessIS4_EENS_9allocatorIS4_EEEEEENS_19__map_value_compareIiSA_NS5_IiEELb1EEENS7_ISA_EEE7destroyEPNS_11__tree_nodeISA_PvEE
00000000002a0f5c	mov	x0, x19
00000000002a0f60	bl	__ZN10ccReactionD2Ev
00000000002a0f64	ldp	x29, x30, [sp, #0x20]
00000000002a0f68	ldp	x20, x19, [sp, #0x10]
00000000002a0f6c	add	sp, sp, #0x30
00000000002a0f70	ret
```

### `ccGenericReaction::ccGenericReaction()`

- **符号原名**：`__ZN17ccGenericReactionC2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：51 行

```asm
00000000002a0978	stp	x20, x19, [sp, #-0x20]!
00000000002a097c	stp	x29, x30, [sp, #0x10]
00000000002a0980	add	x29, sp, #0x10
00000000002a0984	mov	x19, x0
00000000002a0988	bl	__ZN10ccReactionC2Ev
00000000002a098c	adrp	x8, 1827 ; 0x9c3000
00000000002a0990	add	x8, x8, #0x690
00000000002a0994	str	x8, [x0]
00000000002a0998	movi.2d	v0, #0000000000000000
00000000002a099c	str	q0, [x0, #0x120]
00000000002a09a0	add	x8, x0, #0x120
00000000002a09a4	str	x8, [x0, #0x118]
00000000002a09a8	add	x8, x0, #0x130
00000000002a09ac	str	q0, [x8, #0x8]!
00000000002a09b0	str	x8, [x0, #0x130]
00000000002a09b4	add	x8, x0, #0x150
00000000002a09b8	str	q0, [x0, #0x150]
00000000002a09bc	str	x8, [x0, #0x148]
00000000002a09c0	add	x8, x0, #0x160
00000000002a09c4	str	q0, [x8, #0x8]!
00000000002a09c8	str	x8, [x0, #0x160]
00000000002a09cc	add	x8, x0, #0x180
00000000002a09d0	str	q0, [x0, #0x180]
00000000002a09d4	str	x8, [x0, #0x178]
00000000002a09d8	add	x8, x0, #0x190
00000000002a09dc	str	q0, [x8, #0x8]!
00000000002a09e0	str	x8, [x0, #0x190]
00000000002a09e4	add	x8, x0, #0x1b0
00000000002a09e8	str	x8, [x0, #0x1a8]
00000000002a09ec	add	x8, x0, #0x1f0
00000000002a09f0	str	q0, [x8, #0x8]!
00000000002a09f4	stp	q0, q0, [x0, #0x1b0]
00000000002a09f8	stp	q0, q0, [x0, #0x1d0]
00000000002a09fc	str	x8, [x0, #0x1f0]
00000000002a0a00	add	x8, x0, #0x210
00000000002a0a04	str	x8, [x0, #0x208]
00000000002a0a08	stp	q0, q0, [x0, #0x210]
00000000002a0a0c	str	xzr, [x0, #0x230]
00000000002a0a10	add	x8, x0, #0x240
00000000002a0a14	str	xzr, [x0, #0x240]
00000000002a0a18	str	xzr, [x0, #0x248]
00000000002a0a1c	str	x8, [x0, #0x238]
00000000002a0a20	add	x8, x0, #0x258
00000000002a0a24	str	xzr, [x0, #0x258]
00000000002a0a28	str	xzr, [x0, #0x260]
00000000002a0a2c	str	x8, [x0, #0x250]
00000000002a0a30	bl	__ZN17ccGenericReaction5ClearEv
00000000002a0a34	mov	x0, x19
00000000002a0a38	ldp	x29, x30, [sp, #0x10]
00000000002a0a3c	ldp	x20, x19, [sp], #0x20
00000000002a0a40	ret
```

### `ccGenericReaction::ccGenericReaction(ccReaction const&)`

- **符号原名**：`__ZN17ccGenericReactionC2ERK10ccReaction`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：51 行

```asm
00000000002a0b58	stp	x20, x19, [sp, #-0x20]!
00000000002a0b5c	stp	x29, x30, [sp, #0x10]
00000000002a0b60	add	x29, sp, #0x10
00000000002a0b64	mov	x19, x0
00000000002a0b68	bl	__ZN10ccReactionC2ERKS_
00000000002a0b6c	adrp	x8, 1827 ; 0x9c3000
00000000002a0b70	add	x8, x8, #0x690
00000000002a0b74	str	x8, [x0]
00000000002a0b78	movi.2d	v0, #0000000000000000
00000000002a0b7c	str	q0, [x0, #0x120]
00000000002a0b80	add	x8, x0, #0x120
00000000002a0b84	str	x8, [x0, #0x118]
00000000002a0b88	add	x8, x0, #0x130
00000000002a0b8c	str	q0, [x8, #0x8]!
00000000002a0b90	str	x8, [x0, #0x130]
00000000002a0b94	add	x8, x0, #0x150
00000000002a0b98	str	q0, [x0, #0x150]
00000000002a0b9c	str	x8, [x0, #0x148]
00000000002a0ba0	add	x8, x0, #0x160
00000000002a0ba4	str	q0, [x8, #0x8]!
00000000002a0ba8	str	x8, [x0, #0x160]
00000000002a0bac	add	x8, x0, #0x180
00000000002a0bb0	str	q0, [x0, #0x180]
00000000002a0bb4	str	x8, [x0, #0x178]
00000000002a0bb8	add	x8, x0, #0x190
00000000002a0bbc	str	q0, [x8, #0x8]!
00000000002a0bc0	str	x8, [x0, #0x190]
00000000002a0bc4	add	x8, x0, #0x1b0
00000000002a0bc8	str	x8, [x0, #0x1a8]
00000000002a0bcc	add	x8, x0, #0x1f0
00000000002a0bd0	str	q0, [x8, #0x8]!
00000000002a0bd4	stp	q0, q0, [x0, #0x1b0]
00000000002a0bd8	stp	q0, q0, [x0, #0x1d0]
00000000002a0bdc	str	x8, [x0, #0x1f0]
00000000002a0be0	add	x8, x0, #0x210
00000000002a0be4	str	x8, [x0, #0x208]
00000000002a0be8	stp	q0, q0, [x0, #0x210]
00000000002a0bec	str	xzr, [x0, #0x230]
00000000002a0bf0	add	x8, x0, #0x240
00000000002a0bf4	str	xzr, [x0, #0x240]
00000000002a0bf8	str	xzr, [x0, #0x248]
00000000002a0bfc	str	x8, [x0, #0x238]
00000000002a0c00	add	x8, x0, #0x258
00000000002a0c04	str	xzr, [x0, #0x258]
00000000002a0c08	str	xzr, [x0, #0x260]
00000000002a0c0c	str	x8, [x0, #0x250]
00000000002a0c10	bl	__ZN17ccGenericReaction5ClearEv
00000000002a0c14	mov	x0, x19
00000000002a0c18	ldp	x29, x30, [sp, #0x10]
00000000002a0c1c	ldp	x20, x19, [sp], #0x20
00000000002a0c20	ret
```

### `ccGenericReaction::RNodesAtoms(ccMolecule*, int) const`

- **符号原名**：`__ZNK17ccGenericReaction11RNodesAtomsEP10ccMoleculei`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：51 行

```asm
00000000002a65b0	stp	x24, x23, [sp, #-0x40]!
00000000002a65b4	stp	x22, x21, [sp, #0x10]
00000000002a65b8	stp	x20, x19, [sp, #0x20]
00000000002a65bc	stp	x29, x30, [sp, #0x30]
00000000002a65c0	add	x29, sp, #0x30
00000000002a65c4	mov	x20, x2
00000000002a65c8	mov	x21, x1
00000000002a65cc	mov	x22, x0
00000000002a65d0	mov	x19, x8
00000000002a65d4	ldr	x8, [x0]
00000000002a65d8	ldr	x8, [x8, #0x130]
00000000002a65dc	blr	x8
00000000002a65e0	mov	x1, x0
00000000002a65e4	mov	x0, x19
00000000002a65e8	bl	__ZN5ccSetC1Ei
00000000002a65ec	mov	x0, x22
00000000002a65f0	mov	x1, x21
00000000002a65f4	bl	__ZNK17ccGenericReaction18AtomsThatAreRNodesEPK10ccMolecule
00000000002a65f8	mov	x23, x0
00000000002a65fc	mov	w1, #-0x1
00000000002a6600	bl	__ZNK5ccSet7NextMemEi
00000000002a6604	mov	x24, x0
00000000002a6608	cmn	w24, #0x1
00000000002a660c	b.eq	0x2a664c
00000000002a6610	mov	x0, x22
00000000002a6614	mov	x1, x21
00000000002a6618	mov	x2, x24
00000000002a661c	bl	__ZNK17ccGenericReaction10AtomsRNodeEP10ccMoleculei
00000000002a6620	cmp	w0, w20
00000000002a6624	b.ne	0x2a6638
00000000002a6628	mov	x0, x19
00000000002a662c	mov	x1, x24
00000000002a6630	mov	w2, #0x1
00000000002a6634	bl	__ZN5ccSet6SetMemEib
00000000002a6638	mov	x0, x23
00000000002a663c	mov	x1, x24
00000000002a6640	bl	__ZNK5ccSet7NextMemEi
00000000002a6644	mov	x24, x0
00000000002a6648	b	0x2a6608
00000000002a664c	ldp	x29, x30, [sp, #0x30]
00000000002a6650	ldp	x20, x19, [sp, #0x20]
00000000002a6654	ldp	x22, x21, [sp, #0x10]
00000000002a6658	ldp	x24, x23, [sp], #0x40
00000000002a665c	ret
00000000002a6660	b	0x2a6668
00000000002a6664	b	0x2a6668
00000000002a6668	mov	x20, x0
00000000002a666c	mov	x0, x19
00000000002a6670	bl	__ZN5ccSetD1Ev
00000000002a6674	mov	x0, x20
00000000002a6678	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccGenericReaction::AtomsRNode(ccMolecule*, int) const`

- **符号原名**：`__ZNK17ccGenericReaction10AtomsRNodeEP10ccMoleculei`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：36 行

```asm
00000000002a5430	sub	sp, sp, #0x40
00000000002a5434	stp	x22, x21, [sp, #0x10]
00000000002a5438	stp	x20, x19, [sp, #0x20]
00000000002a543c	stp	x29, x30, [sp, #0x30]
00000000002a5440	add	x29, sp, #0x30
00000000002a5444	mov	x20, x2
00000000002a5448	mov	x21, x1
00000000002a544c	mov	x19, x0
00000000002a5450	ldr	x8, [x1]
00000000002a5454	ldr	x8, [x8, #0x190]
00000000002a5458	mov	x0, x1
00000000002a545c	mov	x1, x2
00000000002a5460	blr	x8
00000000002a5464	ldr	w8, [x0, #0x14]
00000000002a5468	cmp	w8, #0xdc
00000000002a546c	b.eq	0x2a5480
00000000002a5470	cmp	w8, #0xe5
00000000002a5474	b.eq	0x2a5480
00000000002a5478	bl	__ZNK6ccAtom10AsLinkNodeEv
00000000002a547c	cbz	x0, 0x2a54a8
00000000002a5480	add	x0, x19, #0x238
00000000002a5484	str	x21, [sp]
00000000002a5488	str	w20, [sp, #0x8]
00000000002a548c	mov	x1, sp
00000000002a5490	bl	__ZNKSt3__16__treeINS_12__value_typeI15ccComponentAtomiEENS_19__map_value_compareIS2_S3_NS_4lessIS2_EELb1EEENS_9allocatorIS3_EEE4findIS2_EENS_21__tree_const_iteratorIS3_PNS_11__tree_nodeIS3_PvEElEERKT_
00000000002a5494	add	x8, x19, #0x240
00000000002a5498	cmp	x8, x0
00000000002a549c	b.eq	0x2a54a8
00000000002a54a0	ldr	w0, [x0, #0x30]
00000000002a54a4	b	0x2a54ac
00000000002a54a8	mov	w0, #-0x1
00000000002a54ac	ldp	x29, x30, [sp, #0x30]
00000000002a54b0	ldp	x20, x19, [sp, #0x20]
00000000002a54b4	ldp	x22, x21, [sp, #0x10]
00000000002a54b8	add	sp, sp, #0x40
00000000002a54bc	ret
```

### `ccGenericReaction::IsLoaded(bool) const`

- **符号原名**：`__ZNK17ccGenericReaction8IsLoadedEb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：34 行

```asm
00000000002a1064	stp	x20, x19, [sp, #-0x20]!
00000000002a1068	stp	x29, x30, [sp, #0x10]
00000000002a106c	add	x29, sp, #0x10
00000000002a1070	mov	x19, x1
00000000002a1074	bl	__ZN20ccMoleculeOrReaction14GetRGroupTableEv
00000000002a1078	ldp	x9, x8, [x0]
00000000002a107c	sub	x8, x8, x9
00000000002a1080	asr	x8, x8, #4
00000000002a1084	mov	x10, #-0x3333333333333334
00000000002a1088	movk	x10, #0xcccd
00000000002a108c	mul	x8, x8, x10
00000000002a1090	cmp	w8, #0x1
00000000002a1094	b.lt	0x2a10dc
00000000002a1098	and	x8, x8, #0xffffffff
00000000002a109c	add	x9, x9, #0x10
00000000002a10a0	mov	w10, #0xfafb
00000000002a10a4	movk	w10, #0xfafa, lsl #16
00000000002a10a8	ldp	x12, x11, [x9, #-0x8]
00000000002a10ac	sub	x11, x11, x12
00000000002a10b0	lsr	x11, x11, #3
00000000002a10b4	mul	w11, w11, w10
00000000002a10b8	cmp	w11, #0x0
00000000002a10bc	cset	w11, ne
00000000002a10c0	cmp	w11, w19
00000000002a10c4	b.ne	0x2a10d8
00000000002a10c8	add	x9, x9, #0x50
00000000002a10cc	subs	x8, x8, #0x1
00000000002a10d0	b.ne	0x2a10a8
00000000002a10d4	b	0x2a10dc
00000000002a10d8	eor	w19, w19, #0x1
00000000002a10dc	mov	x0, x19
00000000002a10e0	ldp	x29, x30, [sp, #0x10]
00000000002a10e4	ldp	x20, x19, [sp], #0x20
00000000002a10e8	ret
```

### `ccGenericReaction::Clone(unsigned int) const`

- **符号原名**：`__ZNK17ccGenericReaction5CloneEj`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：30 行

```asm
00000000002a0fe8	stp	x22, x21, [sp, #-0x30]!
00000000002a0fec	stp	x20, x19, [sp, #0x10]
00000000002a0ff0	stp	x29, x30, [sp, #0x20]
00000000002a0ff4	add	x29, sp, #0x20
00000000002a0ff8	mov	x20, x1
00000000002a0ffc	mov	x21, x0
00000000002a1000	mov	w0, #0x268
00000000002a1004	bl	0x889298 ; symbol stub for: __Znwm
00000000002a1008	mov	x19, x0
00000000002a100c	bl	__ZN17ccGenericReactionC2Ev
00000000002a1010	mov	x0, x19
00000000002a1014	mov	x1, x21
00000000002a1018	mov	x2, x20
00000000002a101c	bl	__ZN10ccReaction5SetToERKS_j
00000000002a1020	mov	x0, x19
00000000002a1024	ldp	x29, x30, [sp, #0x20]
00000000002a1028	ldp	x20, x19, [sp, #0x10]
00000000002a102c	ldp	x22, x21, [sp], #0x30
00000000002a1030	ret
00000000002a1034	mov	x20, x0
00000000002a1038	ldr	x8, [x19]
00000000002a103c	ldr	x8, [x8, #0x8]
00000000002a1040	mov	x0, x19
00000000002a1044	blr	x8
00000000002a1048	b	0x2a1058
00000000002a104c	mov	x20, x0
00000000002a1050	mov	x0, x19
00000000002a1054	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002a1058	mov	x0, x20
00000000002a105c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccGenericReaction::AtomsThatAreRNodes(ccMolecule const*) const`

- **符号原名**：`__ZNK17ccGenericReaction18AtomsThatAreRNodesEPK10ccMolecule`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：19 行

```asm
0000000000295898	ldr	x9, [x0, #0x180]
000000000029589c	cbz	x9, 0x2958d8
00000000002958a0	add	x10, x0, #0x180
00000000002958a4	mov	x8, x10
00000000002958a8	ldr	x11, [x9, #0x20]
00000000002958ac	add	x12, x9, #0x8
00000000002958b0	cmp	x11, x1
00000000002958b4	csel	x11, x12, x9, lo
00000000002958b8	csel	x8, x8, x9, lo
00000000002958bc	ldr	x9, [x11]
00000000002958c0	cbnz	x9, 0x2958a8
00000000002958c4	cmp	x8, x10
00000000002958c8	b.eq	0x2958d8
00000000002958cc	ldr	x9, [x8, #0x20]
00000000002958d0	cmp	x9, x1
00000000002958d4	b.ls	0x2958dc
00000000002958d8	b	__ZN5ccSet11GetKNullSetEv
00000000002958dc	add	x0, x8, #0x28
00000000002958e0	ret
```

### `ccGenericReaction::RNodesInComponent(ccMolecule const*) const`

- **符号原名**：`__ZNK17ccGenericReaction17RNodesInComponentEPK10ccMolecule`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：19 行

```asm
0000000000296638	ldr	x9, [x0, #0x150]
000000000029663c	cbz	x9, 0x296678
0000000000296640	add	x10, x0, #0x150
0000000000296644	mov	x8, x10
0000000000296648	ldr	x11, [x9, #0x20]
000000000029664c	add	x12, x9, #0x8
0000000000296650	cmp	x11, x1
0000000000296654	csel	x11, x12, x9, lo
0000000000296658	csel	x8, x8, x9, lo
000000000029665c	ldr	x9, [x11]
0000000000296660	cbnz	x9, 0x296648
0000000000296664	cmp	x8, x10
0000000000296668	b.eq	0x296678
000000000029666c	ldr	x9, [x8, #0x20]
0000000000296670	cmp	x9, x1
0000000000296674	b.ls	0x29667c
0000000000296678	b	__ZN5ccSet11GetKNullSetEv
000000000029667c	add	x0, x8, #0x28
0000000000296680	ret
```

### `ccGenericReaction::operator=(ccGenericReaction const&)`

- **符号原名**：`__ZN17ccGenericReactionaSERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：19 行

```asm
00000000002a0e38	stp	x20, x19, [sp, #-0x20]!
00000000002a0e3c	stp	x29, x30, [sp, #0x10]
00000000002a0e40	add	x29, sp, #0x10
00000000002a0e44	mov	x20, x1
00000000002a0e48	mov	x19, x0
00000000002a0e4c	bl	__ZN17ccGenericReaction5ClearEv
00000000002a0e50	mov	x0, x19
00000000002a0e54	mov	x1, x20
00000000002a0e58	mov	w2, #0x0
00000000002a0e5c	bl	__ZN10ccReaction5SetToERKS_j
00000000002a0e60	ldrb	w8, [x20, #0x115]
00000000002a0e64	cbz	w8, 0x2a0e74
00000000002a0e68	mov	x0, x19
00000000002a0e6c	mov	w1, #0x10
00000000002a0e70	bl	__ZN17ccGenericReaction12Analyze_PrivEPP5ccErr
00000000002a0e74	mov	x0, x19
00000000002a0e78	ldp	x29, x30, [sp, #0x10]
00000000002a0e7c	ldp	x20, x19, [sp], #0x20
00000000002a0e80	ret
```

### `ccGenericReaction::operator=(ccReaction const&)`

- **符号原名**：`__ZN17ccGenericReactionaSERK10ccReaction`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：14 行

```asm
00000000002a0f8c	stp	x20, x19, [sp, #-0x20]!
00000000002a0f90	stp	x29, x30, [sp, #0x10]
00000000002a0f94	add	x29, sp, #0x10
00000000002a0f98	mov	x19, x1
00000000002a0f9c	mov	x20, x0
00000000002a0fa0	bl	__ZN17ccGenericReaction5ClearEv
00000000002a0fa4	mov	x0, x20
00000000002a0fa8	mov	x1, x19
00000000002a0fac	mov	w2, #0x0
00000000002a0fb0	bl	__ZN10ccReaction5SetToERKS_j
00000000002a0fb4	mov	x0, x20
00000000002a0fb8	ldp	x29, x30, [sp, #0x10]
00000000002a0fbc	ldp	x20, x19, [sp], #0x20
00000000002a0fc0	ret
```

### `ccGenericReaction::Empty()`

- **符号原名**：`__ZN17ccGenericReaction5EmptyEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：9 行

```asm
00000000002a0fc4	stp	x20, x19, [sp, #-0x20]!
00000000002a0fc8	stp	x29, x30, [sp, #0x10]
00000000002a0fcc	add	x29, sp, #0x10
00000000002a0fd0	mov	x19, x0
00000000002a0fd4	bl	__ZN17ccGenericReaction5ClearEv
00000000002a0fd8	mov	x0, x19
00000000002a0fdc	ldp	x29, x30, [sp, #0x10]
00000000002a0fe0	ldp	x20, x19, [sp], #0x20
00000000002a0fe4	b	__ZN10ccReaction5EmptyEv
```

### `ccGenericReaction::~ccGenericReaction()`

- **符号原名**：`__ZN17ccGenericReactionD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
00000000002a0f78	stp	x29, x30, [sp, #-0x10]!
00000000002a0f7c	mov	x29, sp
00000000002a0f80	bl	__ZN17ccGenericReactionD2Ev
00000000002a0f84	ldp	x29, x30, [sp], #0x10
00000000002a0f88	b	0x889280 ; symbol stub for: __ZdlPv
```

### `ccGenericReaction::Exception::~Exception()`

- **符号原名**：`__ZN17ccGenericReaction9ExceptionD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
00000000002a6ab4	stp	x29, x30, [sp, #-0x10]!
00000000002a6ab8	mov	x29, sp
00000000002a6abc	bl	0x888c80 ; symbol stub for: __ZNSt13runtime_errorD2Ev
00000000002a6ac0	ldp	x29, x30, [sp], #0x10
00000000002a6ac4	b	0x889280 ; symbol stub for: __ZdlPv
```

