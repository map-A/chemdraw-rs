# 类反汇编规范：`ccRandomMolecule`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：12

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ccRandomMolecule::ccRandomMolecule(int, int, ccSet const*, csRandom*, bool)` | 95 | Complex |
| `ccRandomMolecule::AssignElementWeights()` | 310 | Complex |
| `ccRandomMolecule::ccRandomMolecule(int, int, ccSet const*, csRandom*, bool)` | 1 | Trivial/Inline |
| `ccRandomMolecule::Generate()` | 168 | Complex |
| `ccRandomMolecule::FindConnectionPoint()` | 63 | Complex |
| `ccRandomMolecule::BuildRing(int, int, int)` | 213 | Complex |
| `ccRandomMolecule::AssignBondOrders()` | 171 | Complex |
| `ccRandomMolecule::AssignElement(int, bool)` | 113 | Complex |
| `ccRandomMolecule::AssignTetrahedralStereochemistry()` | 128 | Complex |
| `ccRandomMolecule::RemoveOffensivePatterns()` | 117 | Complex |
| `ccRandomMolecule::FreeValence(int)` | 25 | Medium |
| `ccRandomMolecule::AssignElementIfValencePermits(int, int, int)` | 66 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ccRandomMolecule::AssignElementWeights()`

- **符号原名**：`__ZN16ccRandomMolecule20AssignElementWeightsEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：310 行

```asm
000000000029f3fc	sub	sp, sp, #0xb0
000000000029f400	stp	x28, x27, [sp, #0x50]
000000000029f404	stp	x26, x25, [sp, #0x60]
000000000029f408	stp	x24, x23, [sp, #0x70]
000000000029f40c	stp	x22, x21, [sp, #0x80]
000000000029f410	stp	x20, x19, [sp, #0x90]
000000000029f414	stp	x29, x30, [sp, #0xa0]
000000000029f418	add	x29, sp, #0xa0
000000000029f41c	mov	x19, x0
000000000029f420	stp	xzr, xzr, [sp, #0x30]
000000000029f424	add	x8, sp, #0x28
000000000029f428	add	x8, x8, #0x8
000000000029f42c	str	x8, [sp, #0x18]
000000000029f430	str	x8, [sp, #0x28]
000000000029f434	mov	w8, #0x6
000000000029f438	str	w8, [sp, #0x24]
000000000029f43c	add	x20, sp, #0x24
000000000029f440	str	x20, [sp, #0x48]
000000000029f444	adrp	x2, 1797 ; 0x9a4000
000000000029f448	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000029f44c	add	x0, sp, #0x28
000000000029f450	add	x1, sp, #0x24
000000000029f454	add	x3, sp, #0x48
000000000029f458	add	x4, sp, #0x40
000000000029f45c	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJOiEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000029f460	mov	w8, #0x12c
000000000029f464	str	w8, [x0, #0x20]
000000000029f468	mov	w8, #0x7
000000000029f46c	str	w8, [sp, #0x24]
000000000029f470	str	x20, [sp, #0x48]
000000000029f474	adrp	x2, 1797 ; 0x9a4000
000000000029f478	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000029f47c	add	x0, sp, #0x28
000000000029f480	add	x1, sp, #0x24
000000000029f484	add	x3, sp, #0x48
000000000029f488	add	x4, sp, #0x40
000000000029f48c	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJOiEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000029f490	mov	w8, #0x1e
000000000029f494	str	w8, [x0, #0x20]
000000000029f498	mov	w8, #0x8
000000000029f49c	str	w8, [sp, #0x24]
000000000029f4a0	add	x20, sp, #0x24
000000000029f4a4	str	x20, [sp, #0x48]
000000000029f4a8	adrp	x2, 1797 ; 0x9a4000
000000000029f4ac	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000029f4b0	add	x0, sp, #0x28
000000000029f4b4	add	x1, sp, #0x24
000000000029f4b8	add	x3, sp, #0x48
000000000029f4bc	add	x4, sp, #0x40
000000000029f4c0	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJOiEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000029f4c4	mov	w8, #0x25
000000000029f4c8	str	w8, [x0, #0x20]
000000000029f4cc	mov	w8, #0x9
000000000029f4d0	str	w8, [sp, #0x24]
000000000029f4d4	str	x20, [sp, #0x48]
000000000029f4d8	adrp	x2, 1797 ; 0x9a4000
000000000029f4dc	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000029f4e0	add	x0, sp, #0x28
000000000029f4e4	add	x1, sp, #0x24
000000000029f4e8	add	x3, sp, #0x48
000000000029f4ec	add	x4, sp, #0x40
000000000029f4f0	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJOiEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000029f4f4	mov	w8, #0x3
000000000029f4f8	str	w8, [x0, #0x20]
000000000029f4fc	mov	w8, #0x11
000000000029f500	str	w8, [sp, #0x24]
000000000029f504	add	x20, sp, #0x24
000000000029f508	str	x20, [sp, #0x48]
000000000029f50c	adrp	x2, 1797 ; 0x9a4000
000000000029f510	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000029f514	add	x0, sp, #0x28
000000000029f518	add	x1, sp, #0x24
000000000029f51c	add	x3, sp, #0x48
000000000029f520	add	x4, sp, #0x40
000000000029f524	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJOiEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000029f528	mov	w8, #0xa
000000000029f52c	str	w8, [x0, #0x20]
000000000029f530	mov	w8, #0x23
000000000029f534	str	w8, [sp, #0x24]
000000000029f538	str	x20, [sp, #0x48]
000000000029f53c	adrp	x2, 1797 ; 0x9a4000
000000000029f540	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000029f544	add	x0, sp, #0x28
000000000029f548	add	x1, sp, #0x24
000000000029f54c	add	x3, sp, #0x48
000000000029f550	add	x4, sp, #0x40
000000000029f554	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJOiEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000029f558	mov	w8, #0x6
000000000029f55c	str	w8, [x0, #0x20]
000000000029f560	mov	w8, #0x35
000000000029f564	str	w8, [sp, #0x24]
000000000029f568	add	x20, sp, #0x24
000000000029f56c	str	x20, [sp, #0x48]
000000000029f570	adrp	x2, 1797 ; 0x9a4000
000000000029f574	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000029f578	add	x0, sp, #0x28
000000000029f57c	add	x1, sp, #0x24
000000000029f580	add	x3, sp, #0x48
000000000029f584	add	x4, sp, #0x40
000000000029f588	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJOiEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000029f58c	mov	w21, #0x3
000000000029f590	str	w21, [x0, #0x20]
000000000029f594	mov	w8, #0xe
000000000029f598	str	w8, [sp, #0x24]
000000000029f59c	str	x20, [sp, #0x48]
000000000029f5a0	adrp	x2, 1797 ; 0x9a4000
000000000029f5a4	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000029f5a8	add	x0, sp, #0x28
000000000029f5ac	add	x1, sp, #0x24
000000000029f5b0	add	x3, sp, #0x48
000000000029f5b4	add	x4, sp, #0x40
000000000029f5b8	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJOiEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000029f5bc	str	w21, [x0, #0x20]
000000000029f5c0	mov	w8, #0xf
000000000029f5c4	str	w8, [sp, #0x24]
000000000029f5c8	add	x20, sp, #0x24
000000000029f5cc	str	x20, [sp, #0x48]
000000000029f5d0	adrp	x2, 1797 ; 0x9a4000
000000000029f5d4	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000029f5d8	add	x0, sp, #0x28
000000000029f5dc	add	x1, sp, #0x24
000000000029f5e0	add	x3, sp, #0x48
000000000029f5e4	add	x4, sp, #0x40
000000000029f5e8	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJOiEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000029f5ec	mov	w8, #0xa
000000000029f5f0	str	w8, [x0, #0x20]
000000000029f5f4	mov	w8, #0x10
000000000029f5f8	str	w8, [sp, #0x24]
000000000029f5fc	str	x20, [sp, #0x48]
000000000029f600	adrp	x2, 1797 ; 0x9a4000
000000000029f604	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000029f608	add	x0, sp, #0x28
000000000029f60c	add	x1, sp, #0x24
000000000029f610	add	x3, sp, #0x48
000000000029f614	add	x4, sp, #0x40
000000000029f618	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJOiEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000029f61c	mov	w8, #0xc
000000000029f620	str	w8, [x0, #0x20]
000000000029f624	mov	w8, #0x20
000000000029f628	str	w8, [sp, #0x24]
000000000029f62c	add	x20, sp, #0x24
000000000029f630	str	x20, [sp, #0x48]
000000000029f634	adrp	x2, 1797 ; 0x9a4000
000000000029f638	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000029f63c	add	x0, sp, #0x28
000000000029f640	add	x1, sp, #0x24
000000000029f644	add	x3, sp, #0x48
000000000029f648	add	x4, sp, #0x40
000000000029f64c	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJOiEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000029f650	mov	w21, #0x1
000000000029f654	str	w21, [x0, #0x20]
000000000029f658	mov	w8, #0x21
000000000029f65c	str	w8, [sp, #0x24]
000000000029f660	str	x20, [sp, #0x48]
000000000029f664	adrp	x2, 1797 ; 0x9a4000
000000000029f668	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000029f66c	add	x0, sp, #0x28
000000000029f670	add	x1, sp, #0x24
000000000029f674	add	x3, sp, #0x48
000000000029f678	add	x4, sp, #0x40
000000000029f67c	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJOiEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000029f680	str	w21, [x0, #0x20]
000000000029f684	mov	w8, #0x22
000000000029f688	str	w8, [sp, #0x24]
000000000029f68c	add	x8, sp, #0x24
000000000029f690	str	x8, [sp, #0x48]
000000000029f694	adrp	x2, 1797 ; 0x9a4000
000000000029f698	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
000000000029f69c	add	x0, sp, #0x28
000000000029f6a0	add	x1, sp, #0x24
000000000029f6a4	add	x3, sp, #0x48
000000000029f6a8	add	x4, sp, #0x40
000000000029f6ac	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJOiEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
000000000029f6b0	mov	w8, #0x1
000000000029f6b4	str	w8, [x0, #0x20]
000000000029f6b8	add	x20, x19, #0x90
000000000029f6bc	mov	x0, x20
000000000029f6c0	mov	w1, #0x11
000000000029f6c4	mov	w2, #0x1
000000000029f6c8	bl	__ZN5ccSet6SetMemEib
000000000029f6cc	mov	x0, x20
000000000029f6d0	mov	w1, #0x23
000000000029f6d4	mov	w2, #0x1
000000000029f6d8	bl	__ZN5ccSet6SetMemEib
000000000029f6dc	mov	x0, x20
000000000029f6e0	mov	w1, #0x35
000000000029f6e4	mov	w2, #0x1
000000000029f6e8	bl	__ZN5ccSet6SetMemEib
000000000029f6ec	mov	x20, x19
000000000029f6f0	ldr	x8, [x20, #0x78]!
000000000029f6f4	ldur	w9, [x20, #-0x20]
000000000029f6f8	str	w9, [sp, #0x14]
000000000029f6fc	str	x8, [x20, #0x8]
000000000029f700	ldr	x27, [sp, #0x28]
000000000029f704	ldr	x8, [sp, #0x18]
000000000029f708	cmp	x27, x8
000000000029f70c	b.eq	0x29f844
000000000029f710	sub	x8, x20, #0x70
000000000029f714	str	x8, [sp, #0x8]
000000000029f718	add	x22, x19, #0x88
000000000029f71c	mov	x26, #0x7ffffffffffffffc
000000000029f720	mov	x28, #0x3fffffffffffffff
000000000029f724	ldr	w23, [x27, #0x1c]
000000000029f728	ldr	w8, [sp, #0x14]
000000000029f72c	cmn	w8, #0x1
000000000029f730	b.eq	0x29f748
000000000029f734	ldr	x0, [sp, #0x8]
000000000029f738	mov	x1, x23
000000000029f73c	bl	__ZNK5ccSet5IsMemEi
000000000029f740	cbnz	w0, 0x29f758
000000000029f744	b	0x29f808
000000000029f748	ldr	x0, [sp, #0x8]
000000000029f74c	mov	x1, x23
000000000029f750	mov	w2, #0x1
000000000029f754	bl	__ZN5ccSet6SetMemEib
000000000029f758	ldr	w24, [x27, #0x20]
000000000029f75c	cmp	w24, #0x1
000000000029f760	b.lt	0x29f808
000000000029f764	mov	w25, #0x0
000000000029f768	ldp	x9, x8, [x19, #0x80]
000000000029f76c	cmp	x9, x8
000000000029f770	b.eq	0x29f780
000000000029f774	str	w23, [x9], #0x4
000000000029f778	str	x9, [x19, #0x80]
000000000029f77c	b	0x29f7fc
000000000029f780	ldr	x0, [x20]
000000000029f784	sub	x8, x9, x0
000000000029f788	asr	x21, x8, #2
000000000029f78c	add	x10, x21, #0x1
000000000029f790	lsr	x11, x10, #62
000000000029f794	cbnz	x11, 0x29f870
000000000029f798	asr	x11, x8, #1
000000000029f79c	cmp	x11, x10
000000000029f7a0	csel	x10, x11, x10, hi
000000000029f7a4	cmp	x8, x26
000000000029f7a8	csel	x1, x10, x28, lo
000000000029f7ac	cbz	x1, 0x29f7c4
000000000029f7b0	mov	x0, x22
000000000029f7b4	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIiEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
000000000029f7b8	mov	x8, x0
000000000029f7bc	ldp	x0, x9, [x19, #0x78]
000000000029f7c0	b	0x29f7c8
000000000029f7c4	mov	x8, #0x0
000000000029f7c8	add	x10, x8, x21, lsl #2
000000000029f7cc	mov	x11, x10
000000000029f7d0	str	w23, [x11], #0x4
000000000029f7d4	cmp	x9, x0
000000000029f7d8	b.eq	0x29f7e8
000000000029f7dc	ldr	w12, [x9, #-0x4]!
000000000029f7e0	str	w12, [x10, #-0x4]!
; ... (truncated 60 instructions)
```

### `ccRandomMolecule::BuildRing(int, int, int)`

- **符号原名**：`__ZN16ccRandomMolecule9BuildRingEiii`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：213 行

```asm
000000000029fc74	sub	sp, sp, #0x130
000000000029fc78	stp	x28, x27, [sp, #0xd0]
000000000029fc7c	stp	x26, x25, [sp, #0xe0]
000000000029fc80	stp	x24, x23, [sp, #0xf0]
000000000029fc84	stp	x22, x21, [sp, #0x100]
000000000029fc88	stp	x20, x19, [sp, #0x110]
000000000029fc8c	stp	x29, x30, [sp, #0x120]
000000000029fc90	add	x29, sp, #0x120
000000000029fc94	mov	x26, x3
000000000029fc98	mov	x25, x2
000000000029fc9c	mov	x23, x1
000000000029fca0	mov	x19, x0
000000000029fca4	cmp	w1, #0x6
000000000029fca8	cset	w8, eq
000000000029fcac	ldr	x0, [x0, #0x60]
000000000029fcb0	adrp	x9, 1729 ; 0x960000
000000000029fcb4	add	x9, x9, #0xb70
000000000029fcb8	ldr	d0, [x9, w8, uxtw #3]
000000000029fcbc	str	d0, [sp, #0x70]
000000000029fcc0	add	x1, sp, #0x70
000000000029fcc4	bl	__ZN8csRandom8ProbableERKd
000000000029fcc8	tst	w23, #0x3
000000000029fccc	cset	w8, ne
000000000029fcd0	and	w20, w8, w0
000000000029fcd4	tbz	w23, #0x0, 0x29fcec
000000000029fcd8	cbz	w20, 0x29fcec
000000000029fcdc	add	x0, x19, #0x8
000000000029fce0	mov	w1, #0x7
000000000029fce4	bl	__ZNK5ccSet5IsMemEi
000000000029fce8	mov	x20, x0
000000000029fcec	cmp	w20, #0x0
000000000029fcf0	mov	w8, #0x6
000000000029fcf4	csinc	w24, w8, wzr, ne
000000000029fcf8	add	x0, sp, #0x70
000000000029fcfc	mov	w1, #-0x1
000000000029fd00	bl	__ZN5ccSetC1Ei
000000000029fd04	ldr	x0, [x19, #0xe8]
000000000029fd08	bl	__ZNK10ccMolecule12GetAlphaSetsEv
000000000029fd0c	add	x0, x0, #0x38
000000000029fd10	mov	x1, x25
000000000029fd14	bl	__ZNK10ccSetArrayixEi
000000000029fd18	mov	x1, x0
000000000029fd1c	add	x0, sp, #0x18
000000000029fd20	bl	__ZN5ccSetC1ERKS_
000000000029fd24	add	x0, sp, #0x18
000000000029fd28	mov	w1, #-0x1
000000000029fd2c	bl	__ZNK5ccSet7NextMemEi
000000000029fd30	mov	x22, x0
000000000029fd34	cmp	w20, #0x0
000000000029fd38	mov	w8, #0x1
000000000029fd3c	cinc	w21, w8, ne
000000000029fd40	cmn	w22, #0x1
000000000029fd44	b.eq	0x29ff48
000000000029fd48	mov	x0, x19
000000000029fd4c	mov	x1, x22
000000000029fd50	bl	__ZN16ccRandomMolecule11FreeValenceEi
000000000029fd54	cmp	w0, w21
000000000029fd58	b.ge	0x29fd70
000000000029fd5c	add	x0, sp, #0x18
000000000029fd60	mov	x1, x22
000000000029fd64	bl	__ZNK5ccSet7NextMemEi
000000000029fd68	mov	x22, x0
000000000029fd6c	b	0x29fd40
000000000029fd70	ldr	x0, [x19, #0xe8]
000000000029fd74	mov	w1, #0x20
000000000029fd78	mov	w2, #0x10
000000000029fd7c	mov	w3, #0x0
000000000029fd80	mov	x4, #0x0
000000000029fd84	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
000000000029fd88	mov	x1, x25
000000000029fd8c	mov	x2, x22
000000000029fd90	bl	__ZNK5ccAdj8FindBondEii
000000000029fd94	str	w0, [sp, #0x4]
000000000029fd98	sub	w8, w23, #0x3
000000000029fd9c	stp	w25, w8, [sp, #0x8]
000000000029fda0	mov	x25, x26
000000000029fda4	mov	x21, x26
000000000029fda8	cmp	w23, #0x4
000000000029fdac	b.lt	0x29fe18
000000000029fdb0	ldr	w27, [sp, #0xc]
000000000029fdb4	mov	x28, x25
000000000029fdb8	ldr	x21, [x19, #0xe8]
000000000029fdbc	movi	d0, #0000000000000000
000000000029fdc0	movi	d1, #0000000000000000
000000000029fdc4	movi	d2, #0000000000000000
000000000029fdc8	mov	w0, #0x6
000000000029fdcc	bl	__ZN10ccMolecule8MakeAtomEiddd
000000000029fdd0	mov	x1, x0
000000000029fdd4	mov	x0, x21
000000000029fdd8	bl	__ZN10ccMolecule9AddAnAtomEP6ccAtom
000000000029fddc	mov	x21, x0
000000000029fde0	ldr	x26, [x19, #0xe8]
000000000029fde4	mov	x1, x28
000000000029fde8	mov	x2, x24
000000000029fdec	bl	__ZN10ccMolecule8MakeBondEiii
000000000029fdf0	mov	x1, x0
000000000029fdf4	mov	x0, x26
000000000029fdf8	bl	__ZN10ccMolecule8AddABondEP6ccBond
000000000029fdfc	mov	x1, x0
000000000029fe00	add	x0, sp, #0x70
000000000029fe04	mov	w2, #0x1
000000000029fe08	bl	__ZN5ccSet6SetMemEib
000000000029fe0c	mov	x28, x21
000000000029fe10	subs	w27, w27, #0x1
000000000029fe14	b.ne	0x29fdb8
000000000029fe18	ldr	x28, [x19, #0xe8]
000000000029fe1c	mov	x27, x25
000000000029fe20	mov	x0, x25
000000000029fe24	ldr	w1, [sp, #0x8]
000000000029fe28	mov	x2, x24
000000000029fe2c	bl	__ZN10ccMolecule8MakeBondEiii
000000000029fe30	mov	x1, x0
000000000029fe34	mov	x0, x28
000000000029fe38	bl	__ZN10ccMolecule8AddABondEP6ccBond
000000000029fe3c	mov	x25, x0
000000000029fe40	ldr	x26, [x19, #0xe8]
000000000029fe44	mov	x0, x21
000000000029fe48	mov	x1, x22
000000000029fe4c	mov	x2, x24
000000000029fe50	bl	__ZN10ccMolecule8MakeBondEiii
000000000029fe54	mov	x1, x0
000000000029fe58	mov	x0, x26
000000000029fe5c	bl	__ZN10ccMolecule8AddABondEP6ccBond
000000000029fe60	mov	x21, x0
000000000029fe64	add	x0, sp, #0x70
000000000029fe68	mov	x1, x25
000000000029fe6c	mov	w2, #0x1
000000000029fe70	bl	__ZN5ccSet6SetMemEib
000000000029fe74	add	x0, sp, #0x70
000000000029fe78	mov	x1, x21
000000000029fe7c	mov	w2, #0x1
000000000029fe80	bl	__ZN5ccSet6SetMemEib
000000000029fe84	cbz	w20, 0x29fea0
000000000029fe88	ldr	x0, [x19, #0xe8]
000000000029fe8c	ldr	x8, [x0]
000000000029fe90	ldr	x8, [x8, #0x1a0]
000000000029fe94	ldr	w1, [sp, #0x4]
000000000029fe98	blr	x8
000000000029fe9c	str	w24, [x0, #0x1c]
000000000029fea0	ldr	x0, [x19, #0xe8]
000000000029fea4	ldr	x8, [x0]
000000000029fea8	ldr	x8, [x8, #0x28]
000000000029feac	blr	x8
000000000029feb0	and	w8, w23, #0x80000001
000000000029feb4	cmp	w8, #0x1
000000000029feb8	cset	w8, ne
000000000029febc	eor	w9, w20, #0x1
000000000029fec0	orr	w8, w8, w9
000000000029fec4	tbnz	w8, #0x0, 0x29ff1c
000000000029fec8	ldr	x0, [x19, #0x60]
000000000029fecc	mov	w1, #0x0
000000000029fed0	ldr	w2, [sp, #0xc]
000000000029fed4	bl	__ZN8csRandomclEii
000000000029fed8	add	w1, w0, w27
000000000029fedc	ldr	x0, [x19, #0xe8]
000000000029fee0	ldr	x8, [x0]
000000000029fee4	ldr	x8, [x8, #0x190]
000000000029fee8	blr	x8
000000000029feec	mov	x21, x0
000000000029fef0	ldr	x0, [x19, #0x60]
000000000029fef4	mov	x8, #-0x6666666666666667
000000000029fef8	movk	x8, #0x999a
000000000029fefc	movk	x8, #0x3fe9, lsl #48
000000000029ff00	str	x8, [sp, #0x10]
000000000029ff04	add	x1, sp, #0x10
000000000029ff08	bl	__ZN8csRandom8ProbableERKd
000000000029ff0c	cmp	w0, #0x0
000000000029ff10	mov	w8, #0x7
000000000029ff14	cinc	w8, w8, eq
000000000029ff18	str	w8, [x21, #0x14]
000000000029ff1c	add	x0, x19, #0xf0
000000000029ff20	add	x1, sp, #0x70
000000000029ff24	bl	__ZN5ccSetpLERKS_
000000000029ff28	cbz	w20, 0x29ff38
000000000029ff2c	add	x0, x19, #0x148
000000000029ff30	add	x1, sp, #0x70
000000000029ff34	bl	__ZN5ccSetpLERKS_
000000000029ff38	ldr	x0, [x19, #0xe8]
000000000029ff3c	ldr	x8, [x0]
000000000029ff40	ldr	x8, [x8, #0x28]
000000000029ff44	blr	x8
000000000029ff48	cmn	w22, #0x1
000000000029ff4c	cset	w19, ne
000000000029ff50	add	x0, sp, #0x18
000000000029ff54	bl	__ZN5ccSetD1Ev
000000000029ff58	add	x0, sp, #0x70
000000000029ff5c	bl	__ZN5ccSetD1Ev
000000000029ff60	mov	x0, x19
000000000029ff64	ldp	x29, x30, [sp, #0x120]
000000000029ff68	ldp	x20, x19, [sp, #0x110]
000000000029ff6c	ldp	x22, x21, [sp, #0x100]
000000000029ff70	ldp	x24, x23, [sp, #0xf0]
000000000029ff74	ldp	x26, x25, [sp, #0xe0]
000000000029ff78	ldp	x28, x27, [sp, #0xd0]
000000000029ff7c	add	sp, sp, #0x130
000000000029ff80	ret
000000000029ff84	b	0x29ffac
000000000029ff88	b	0x29ffac
000000000029ff8c	b	0x29ffac
000000000029ff90	b	0x29ffac
000000000029ff94	b	0x29ffac
000000000029ff98	mov	x19, x0
000000000029ff9c	b	0x29ffb8
000000000029ffa0	b	0x29ffac
000000000029ffa4	b	0x29ffac
000000000029ffa8	b	0x29ffac
000000000029ffac	mov	x19, x0
000000000029ffb0	add	x0, sp, #0x18
000000000029ffb4	bl	__ZN5ccSetD1Ev
000000000029ffb8	add	x0, sp, #0x70
000000000029ffbc	bl	__ZN5ccSetD1Ev
000000000029ffc0	mov	x0, x19
000000000029ffc4	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccRandomMolecule::AssignBondOrders()`

- **符号原名**：`__ZN16ccRandomMolecule16AssignBondOrdersEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：171 行

```asm
000000000029ffc8	sub	sp, sp, #0x90
000000000029ffcc	stp	x28, x27, [sp, #0x30]
000000000029ffd0	stp	x26, x25, [sp, #0x40]
000000000029ffd4	stp	x24, x23, [sp, #0x50]
000000000029ffd8	stp	x22, x21, [sp, #0x60]
000000000029ffdc	stp	x20, x19, [sp, #0x70]
000000000029ffe0	stp	x29, x30, [sp, #0x80]
000000000029ffe4	add	x29, sp, #0x80
000000000029ffe8	mov	x19, x0
000000000029ffec	mov	w20, #0x0
000000000029fff0	stp	xzr, xzr, [sp, #0x18]
000000000029fff4	str	xzr, [sp, #0x28]
000000000029fff8	add	x8, sp, #0x18
000000000029fffc	add	x21, x8, #0x10
00000000002a0000	mov	x23, #0x7ffffffffffffffc
00000000002a0004	mov	x24, #0x3fffffffffffffff
00000000002a0008	ldr	x0, [x19, #0xe8]
00000000002a000c	ldr	x8, [x0]
00000000002a0010	ldr	x8, [x8, #0x130]
00000000002a0014	blr	x8
00000000002a0018	cmp	w20, w0
00000000002a001c	b.ge	0x2a00d0
00000000002a0020	mov	x0, x19
00000000002a0024	mov	x1, x20
00000000002a0028	bl	__ZN16ccRandomMolecule11FreeValenceEi
00000000002a002c	mov	x22, x0
00000000002a0030	ldp	x9, x8, [sp, #0x20]
00000000002a0034	cmp	x9, x8
00000000002a0038	b.hs	0x2a0048
00000000002a003c	str	w22, [x9], #0x4
00000000002a0040	str	x9, [sp, #0x20]
00000000002a0044	b	0x2a00c8
00000000002a0048	ldr	x0, [sp, #0x18]
00000000002a004c	sub	x10, x9, x0
00000000002a0050	asr	x25, x10, #2
00000000002a0054	add	x10, x25, #0x1
00000000002a0058	lsr	x11, x10, #62
00000000002a005c	cbnz	x11, 0x2a022c
00000000002a0060	sub	x8, x8, x0
00000000002a0064	asr	x11, x8, #1
00000000002a0068	cmp	x11, x10
00000000002a006c	csel	x10, x11, x10, hi
00000000002a0070	cmp	x8, x23
00000000002a0074	csel	x1, x10, x24, lo
00000000002a0078	cbz	x1, 0x2a0090
00000000002a007c	mov	x0, x21
00000000002a0080	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIiEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
00000000002a0084	mov	x8, x0
00000000002a0088	ldp	x0, x9, [sp, #0x18]
00000000002a008c	b	0x2a0094
00000000002a0090	mov	x8, #0x0
00000000002a0094	add	x10, x8, x25, lsl #2
00000000002a0098	mov	x11, x10
00000000002a009c	str	w22, [x11], #0x4
00000000002a00a0	cmp	x9, x0
00000000002a00a4	b.eq	0x2a00b4
00000000002a00a8	ldr	w12, [x9, #-0x4]!
00000000002a00ac	str	w12, [x10, #-0x4]!
00000000002a00b0	b	0x2a00a0
00000000002a00b4	add	x8, x8, x1, lsl #2
00000000002a00b8	stp	x10, x11, [sp, #0x18]
00000000002a00bc	str	x8, [sp, #0x28]
00000000002a00c0	cbz	x0, 0x2a00c8
00000000002a00c4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002a00c8	add	w20, w20, #0x1
00000000002a00cc	b	0x2a0008
00000000002a00d0	mov	w20, #0x0
00000000002a00d4	add	x21, x19, #0x148
00000000002a00d8	add	x8, x19, #0xf0
00000000002a00dc	str	x8, [sp, #0x8]
00000000002a00e0	mov	x25, #0x3fe0000000000000
00000000002a00e4	ldr	x0, [x19, #0xe8]
00000000002a00e8	ldr	x8, [x0]
00000000002a00ec	ldr	x8, [x8, #0x138]
00000000002a00f0	blr	x8
00000000002a00f4	mov	x8, x0
00000000002a00f8	ldr	x0, [x19, #0xe8]
00000000002a00fc	ldr	x9, [x0]
00000000002a0100	cmp	w20, w8
00000000002a0104	b.ge	0x2a01f4
00000000002a0108	ldr	x8, [x9, #0x1a0]
00000000002a010c	mov	x1, x20
00000000002a0110	blr	x8
00000000002a0114	mov	x23, x0
00000000002a0118	ldr	w8, [x0, #0x1c]
00000000002a011c	cmp	w8, #0x1
00000000002a0120	b.ne	0x2a01ec
00000000002a0124	ldr	x0, [x19, #0x60]
00000000002a0128	str	x25, [sp, #0x10]
00000000002a012c	add	x1, sp, #0x10
00000000002a0130	bl	__ZN8csRandom8ProbableERKd
00000000002a0134	tbnz	w0, #0x0, 0x2a01ec
00000000002a0138	ldpsw	x26, x28, [x23, #0x14]
00000000002a013c	ldr	x8, [sp, #0x18]
00000000002a0140	ldr	w27, [x8, x28, lsl #2]
00000000002a0144	ldr	w22, [x8, x26, lsl #2]
00000000002a0148	ldr	x0, [x19, #0x60]
00000000002a014c	mov	w1, #0x1
00000000002a0150	mov	w2, #0x3
00000000002a0154	bl	__ZN8csRandomclEii
00000000002a0158	mov	x24, x0
00000000002a015c	cmp	w27, w22
00000000002a0160	csel	w8, w27, w22, lt
00000000002a0164	cmp	w0, w8
00000000002a0168	b.gt	0x2a01ec
00000000002a016c	str	w24, [x23, #0x1c]
00000000002a0170	ldr	x8, [sp, #0x18]
00000000002a0174	ldr	w9, [x8, x26, lsl #2]
00000000002a0178	sub	w9, w9, w24
00000000002a017c	str	w9, [x8, x26, lsl #2]
00000000002a0180	ldr	w9, [x8, x28, lsl #2]
00000000002a0184	sub	w9, w9, w24
00000000002a0188	str	w9, [x8, x28, lsl #2]
00000000002a018c	cmp	w24, #0x2
00000000002a0190	b.lt	0x2a01ec
00000000002a0194	mov	x0, x21
00000000002a0198	mov	x1, x20
00000000002a019c	mov	w2, #0x1
00000000002a01a0	bl	__ZN5ccSet6SetMemEib
00000000002a01a4	cmp	w24, #0x2
00000000002a01a8	b.ne	0x2a01ec
00000000002a01ac	ldr	x0, [sp, #0x8]
00000000002a01b0	mov	x1, x20
00000000002a01b4	bl	__ZNK5ccSet5IsMemEi
00000000002a01b8	tbnz	w0, #0x0, 0x2a01ec
00000000002a01bc	ldr	x0, [x19, #0x60]
00000000002a01c0	str	x25, [sp, #0x10]
00000000002a01c4	add	x1, sp, #0x10
00000000002a01c8	bl	__ZN8csRandom8ProbableERKd
00000000002a01cc	cmp	w0, #0x0
00000000002a01d0	mov	w8, #0x2000
00000000002a01d4	mov	w9, #0x1000
00000000002a01d8	csel	w8, w9, w8, ne
00000000002a01dc	ldr	w9, [x23, #0x28]
00000000002a01e0	and	w9, w9, #0xffff8fff
00000000002a01e4	orr	w8, w9, w8
00000000002a01e8	str	w8, [x23, #0x28]
00000000002a01ec	add	w20, w20, #0x1
00000000002a01f0	b	0x2a00e4
00000000002a01f4	ldr	x8, [x9, #0x28]
00000000002a01f8	blr	x8
00000000002a01fc	ldr	x0, [sp, #0x18]
00000000002a0200	cbz	x0, 0x2a020c
00000000002a0204	str	x0, [sp, #0x20]
00000000002a0208	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002a020c	ldp	x29, x30, [sp, #0x80]
00000000002a0210	ldp	x20, x19, [sp, #0x70]
00000000002a0214	ldp	x22, x21, [sp, #0x60]
00000000002a0218	ldp	x24, x23, [sp, #0x50]
00000000002a021c	ldp	x26, x25, [sp, #0x40]
00000000002a0220	ldp	x28, x27, [sp, #0x30]
00000000002a0224	add	sp, sp, #0x90
00000000002a0228	ret
00000000002a022c	add	x0, sp, #0x18
00000000002a0230	bl	__ZNKSt3__16vectorIiNS_9allocatorIiEEE20__throw_length_errorB8ue170006Ev
00000000002a0234	brk	#0x1
00000000002a0238	b	0x2a0258
00000000002a023c	b	0x2a0258
00000000002a0240	b	0x2a0258
00000000002a0244	b	0x2a0258
00000000002a0248	b	0x2a0258
00000000002a024c	b	0x2a0258
00000000002a0250	b	0x2a0258
00000000002a0254	b	0x2a0258
00000000002a0258	mov	x19, x0
00000000002a025c	ldr	x0, [sp, #0x18]
00000000002a0260	cbz	x0, 0x2a026c
00000000002a0264	str	x0, [sp, #0x20]
00000000002a0268	bl	0x889280 ; symbol stub for: __ZdlPv
00000000002a026c	mov	x0, x19
00000000002a0270	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccRandomMolecule::Generate()`

- **符号原名**：`__ZN16ccRandomMolecule8GenerateEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：168 行

```asm
000000000029f8d8	sub	sp, sp, #0x60
000000000029f8dc	stp	x26, x25, [sp, #0x10]
000000000029f8e0	stp	x24, x23, [sp, #0x20]
000000000029f8e4	stp	x22, x21, [sp, #0x30]
000000000029f8e8	stp	x20, x19, [sp, #0x40]
000000000029f8ec	stp	x29, x30, [sp, #0x50]
000000000029f8f0	add	x29, sp, #0x50
000000000029f8f4	mov	x20, x0
000000000029f8f8	add	x0, x0, #0xf0
000000000029f8fc	bl	__ZN5ccSet5clearEv
000000000029f900	add	x0, x20, #0x148
000000000029f904	bl	__ZN5ccSet5clearEv
000000000029f908	add	x0, x20, #0x1a0
000000000029f90c	bl	__ZN5ccSet5clearEv
000000000029f910	mov	w0, #0x118
000000000029f914	bl	0x889298 ; symbol stub for: __Znwm
000000000029f918	mov	x19, x0
000000000029f91c	bl	__ZN10ccMoleculeC1Ev
000000000029f920	str	x19, [x20, #0xe8]
000000000029f924	ldr	x0, [x20, #0x60]
000000000029f928	ldp	w1, w2, [x20]
000000000029f92c	bl	__ZN8csRandomclEii
000000000029f930	mov	x21, x0
000000000029f934	mov	x25, #-0x6666666666666667
000000000029f938	movk	x25, #0x999a
000000000029f93c	movk	x25, #0x3fc9, lsl #48
000000000029f940	adrp	x26, 1729 ; 0x960000
000000000029f944	add	x26, x26, #0xb90
000000000029f948	ldr	x0, [x20, #0xe8]
000000000029f94c	ldr	x8, [x0]
000000000029f950	ldr	x8, [x8, #0x130]
000000000029f954	blr	x8
000000000029f958	cmp	w0, w21
000000000029f95c	b.ge	0x29fa40
000000000029f960	mov	x0, x20
000000000029f964	bl	__ZN16ccRandomMolecule19FindConnectionPointEv
000000000029f968	mov	x22, x0
000000000029f96c	ldr	x23, [x20, #0xe8]
000000000029f970	movi	d0, #0000000000000000
000000000029f974	movi	d1, #0000000000000000
000000000029f978	movi	d2, #0000000000000000
000000000029f97c	mov	w0, #0x6
000000000029f980	bl	__ZN10ccMolecule8MakeAtomEiddd
000000000029f984	mov	x1, x0
000000000029f988	mov	x0, x23
000000000029f98c	bl	__ZN10ccMolecule9AddAnAtomEP6ccAtom
000000000029f990	mov	x23, x0
000000000029f994	ldr	x0, [x20, #0xe8]
000000000029f998	ldr	x8, [x0]
000000000029f99c	ldr	x8, [x8, #0x28]
000000000029f9a0	blr	x8
000000000029f9a4	cmn	w22, #0x1
000000000029f9a8	b.eq	0x29fa2c
000000000029f9ac	ldr	x0, [x20, #0x60]
000000000029f9b0	str	x25, [sp, #0x8]
000000000029f9b4	add	x1, sp, #0x8
000000000029f9b8	bl	__ZN8csRandom8ProbableERKd
000000000029f9bc	cbz	w0, 0x29fa0c
000000000029f9c0	ldr	x0, [x20, #0x60]
000000000029f9c4	mov	w1, #0x0
000000000029f9c8	mov	w2, #0x1f
000000000029f9cc	bl	__ZN8csRandomclEii
000000000029f9d0	ldr	w24, [x26, w0, sxtw #2]
000000000029f9d4	ldr	x0, [x20, #0xe8]
000000000029f9d8	ldr	x8, [x0]
000000000029f9dc	ldr	x8, [x8, #0x130]
000000000029f9e0	blr	x8
000000000029f9e4	sub	w8, w24, #0x3
000000000029f9e8	sub	w9, w21, w0
000000000029f9ec	cmp	w8, w9
000000000029f9f0	b.gt	0x29fa0c
000000000029f9f4	mov	x0, x20
000000000029f9f8	mov	x1, x24
000000000029f9fc	mov	x2, x22
000000000029fa00	mov	x3, x23
000000000029fa04	bl	__ZN16ccRandomMolecule9BuildRingEiii
000000000029fa08	tbnz	w0, #0x0, 0x29f948
000000000029fa0c	ldr	x24, [x20, #0xe8]
000000000029fa10	mov	x0, x22
000000000029fa14	mov	x1, x23
000000000029fa18	mov	w2, #0x1
000000000029fa1c	bl	__ZN10ccMolecule8MakeBondEiii
000000000029fa20	mov	x1, x0
000000000029fa24	mov	x0, x24
000000000029fa28	bl	__ZN10ccMolecule8AddABondEP6ccBond
000000000029fa2c	ldr	x0, [x20, #0xe8]
000000000029fa30	ldr	x8, [x0]
000000000029fa34	ldr	x8, [x8, #0x28]
000000000029fa38	blr	x8
000000000029fa3c	b	0x29f948
000000000029fa40	mov	x0, x20
000000000029fa44	bl	__ZN16ccRandomMolecule16AssignBondOrdersEv
000000000029fa48	ldr	x0, [x20, #0xe8]
000000000029fa4c	ldr	x8, [x0]
000000000029fa50	ldr	x8, [x8, #0x28]
000000000029fa54	blr	x8
000000000029fa58	mov	w21, #0x0
000000000029fa5c	ldr	x0, [x20, #0xe8]
000000000029fa60	ldr	x8, [x0]
000000000029fa64	ldr	x8, [x8, #0x130]
000000000029fa68	blr	x8
000000000029fa6c	cmp	w21, w0
000000000029fa70	b.ge	0x29fa8c
000000000029fa74	mov	x0, x20
000000000029fa78	mov	x1, x21
000000000029fa7c	mov	w2, #0x0
000000000029fa80	bl	__ZN16ccRandomMolecule13AssignElementEib
000000000029fa84	add	w21, w21, #0x1
000000000029fa88	b	0x29fa5c
000000000029fa8c	ldr	x0, [x20, #0xe8]
000000000029fa90	ldr	x8, [x0]
000000000029fa94	ldr	x8, [x8, #0x28]
000000000029fa98	blr	x8
000000000029fa9c	mov	x0, x20
000000000029faa0	bl	__ZN16ccRandomMolecule32AssignTetrahedralStereochemistryEv
000000000029faa4	mov	x0, x20
000000000029faa8	bl	__ZN16ccRandomMolecule23RemoveOffensivePatternsEv
000000000029faac	ldrb	w8, [x20, #0x68]
000000000029fab0	cbz	w8, 0x29fb04
000000000029fab4	adrp	x8, 1878 ; 0x9f5000
000000000029fab8	add	x8, x8, #0xbe8
000000000029fabc	ldr	x8, [x8]
000000000029fac0	cbz	x8, 0x29fb04
000000000029fac4	ldr	x0, [x20, #0xe8]
000000000029fac8	str	xzr, [sp, #0x8]
000000000029facc	add	x4, sp, #0x8
000000000029fad0	mov	w1, #0x3
000000000029fad4	mov	x2, #0x0
000000000029fad8	mov	x3, #0x0
000000000029fadc	mov	x5, #0x0
000000000029fae0	blr	x8
000000000029fae4	mov	x21, x0
000000000029fae8	cbz	x0, 0x29fb04
000000000029faec	str	x21, [x20, #0xe8]
000000000029faf0	ldr	x8, [x19]
000000000029faf4	ldr	x8, [x8, #0x8]
000000000029faf8	mov	x0, x19
000000000029fafc	blr	x8
000000000029fb00	b	0x29fb08
000000000029fb04	mov	x21, x19
000000000029fb08	str	xzr, [x20, #0xe8]
000000000029fb0c	mov	x0, x21
000000000029fb10	ldp	x29, x30, [sp, #0x50]
000000000029fb14	ldp	x20, x19, [sp, #0x40]
000000000029fb18	ldp	x22, x21, [sp, #0x30]
000000000029fb1c	ldp	x24, x23, [sp, #0x20]
000000000029fb20	ldp	x26, x25, [sp, #0x10]
000000000029fb24	add	sp, sp, #0x60
000000000029fb28	ret
000000000029fb2c	b	0x29fb5c
000000000029fb30	mov	x20, x0
000000000029fb34	mov	x0, x19
000000000029fb38	bl	0x889280 ; symbol stub for: __ZdlPv
000000000029fb3c	b	0x29fb70
000000000029fb40	b	0x29fb5c
000000000029fb44	b	0x29fb5c
000000000029fb48	b	0x29fb5c
000000000029fb4c	b	0x29fb5c
000000000029fb50	b	0x29fb5c
000000000029fb54	b	0x29fb5c
000000000029fb58	b	0x29fb5c
000000000029fb5c	mov	x20, x0
000000000029fb60	ldr	x8, [x19]
000000000029fb64	ldr	x8, [x8, #0x8]
000000000029fb68	mov	x0, x19
000000000029fb6c	blr	x8
000000000029fb70	mov	x0, x20
000000000029fb74	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccRandomMolecule::AssignTetrahedralStereochemistry()`

- **符号原名**：`__ZN16ccRandomMolecule32AssignTetrahedralStereochemistryEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：128 行

```asm
00000000002a0438	sub	sp, sp, #0xb0
00000000002a043c	stp	x26, x25, [sp, #0x60]
00000000002a0440	stp	x24, x23, [sp, #0x70]
00000000002a0444	stp	x22, x21, [sp, #0x80]
00000000002a0448	stp	x20, x19, [sp, #0x90]
00000000002a044c	stp	x29, x30, [sp, #0xa0]
00000000002a0450	add	x29, sp, #0xa0
00000000002a0454	mov	x19, x0
00000000002a0458	add	x21, x0, #0x148
00000000002a045c	ldr	x0, [x0, #0xe8]
00000000002a0460	ldr	x8, [x0]
00000000002a0464	ldr	x8, [x8, #0x138]
00000000002a0468	blr	x8
00000000002a046c	mov	x1, x0
00000000002a0470	mov	x0, x21
00000000002a0474	mov	w2, #0x0
00000000002a0478	mov	w3, #0x1
00000000002a047c	bl	__ZN5ccSet6ResizeEibb
00000000002a0480	ldr	x0, [x19, #0x60]
00000000002a0484	mov	x8, #-0x6666666666666667
00000000002a0488	movk	x8, #0x999a
00000000002a048c	movk	x8, #0x3fc9, lsl #48
00000000002a0490	str	x8, [sp, #0x8]
00000000002a0494	add	x1, sp, #0x8
00000000002a0498	bl	__ZN8csRandom8ProbableERKd
00000000002a049c	tbnz	w0, #0x0, 0x2a05e8
00000000002a04a0	ldr	x0, [x19, #0x60]
00000000002a04a4	mov	x8, #0x3fe0000000000000
00000000002a04a8	str	x8, [sp, #0x8]
00000000002a04ac	add	x1, sp, #0x8
00000000002a04b0	bl	__ZN8csRandom8ProbableERKd
00000000002a04b4	mov	x20, x0
00000000002a04b8	add	x0, sp, #0x8
00000000002a04bc	mov	w1, #-0x1
00000000002a04c0	bl	__ZN5ccSetC1Ei
00000000002a04c4	ldr	x0, [x19, #0xe8]
00000000002a04c8	ldr	x8, [x0]
00000000002a04cc	ldr	x8, [x8, #0x130]
00000000002a04d0	blr	x8
00000000002a04d4	mov	x1, x0
00000000002a04d8	add	x0, sp, #0x8
00000000002a04dc	bl	__ZN5ccSet4FillEi
00000000002a04e0	mov	x0, x21
00000000002a04e4	mov	w1, #-0x1
00000000002a04e8	bl	__ZNK5ccSet7NextMemEi
00000000002a04ec	mov	x22, x0
00000000002a04f0	cmn	w22, #0x1
00000000002a04f4	b.eq	0x2a0544
00000000002a04f8	ldr	x0, [x19, #0xe8]
00000000002a04fc	ldr	x8, [x0]
00000000002a0500	ldr	x8, [x8, #0x1a0]
00000000002a0504	mov	x1, x22
00000000002a0508	blr	x8
00000000002a050c	mov	x23, x0
00000000002a0510	ldr	w1, [x0, #0x14]
00000000002a0514	add	x0, sp, #0x8
00000000002a0518	mov	w2, #0x0
00000000002a051c	bl	__ZN5ccSet6SetMemEib
00000000002a0520	ldr	w1, [x23, #0x18]
00000000002a0524	add	x0, sp, #0x8
00000000002a0528	mov	w2, #0x0
00000000002a052c	bl	__ZN5ccSet6SetMemEib
00000000002a0530	mov	x0, x21
00000000002a0534	mov	x1, x22
00000000002a0538	bl	__ZNK5ccSet7NextMemEi
00000000002a053c	mov	x22, x0
00000000002a0540	b	0x2a04f0
00000000002a0544	add	x0, sp, #0x8
00000000002a0548	mov	w1, #-0x1
00000000002a054c	bl	__ZNK5ccSet7NextMemEi
00000000002a0550	mov	x21, x0
00000000002a0554	mov	x23, #0x3fe0000000000000
00000000002a0558	mov	w24, #0x1000
00000000002a055c	mov	w25, #0x800
00000000002a0560	mov	x26, #-0x6666666666666667
00000000002a0564	movk	x26, #0x999a
00000000002a0568	movk	x26, #0x3fd9, lsl #48
00000000002a056c	cmn	w21, #0x1
00000000002a0570	b.eq	0x2a05e0
00000000002a0574	ldr	x0, [x19, #0xe8]
00000000002a0578	ldr	x8, [x0]
00000000002a057c	ldr	x8, [x8, #0x190]
00000000002a0580	mov	x1, x21
00000000002a0584	blr	x8
00000000002a0588	mov	x22, x0
00000000002a058c	tbnz	w20, #0x0, 0x2a05a4
00000000002a0590	ldr	x0, [x19, #0x60]
00000000002a0594	str	x26, [sp]
00000000002a0598	mov	x1, sp
00000000002a059c	bl	__ZN8csRandom8ProbableERKd
00000000002a05a0	tbnz	w0, #0x0, 0x2a05cc
00000000002a05a4	ldr	x0, [x19, #0x60]
00000000002a05a8	str	x23, [sp]
00000000002a05ac	mov	x1, sp
00000000002a05b0	bl	__ZN8csRandom8ProbableERKd
00000000002a05b4	cmp	w0, #0x0
00000000002a05b8	csel	w8, w25, w24, ne
00000000002a05bc	ldr	w9, [x22, #0x48]
00000000002a05c0	and	w9, w9, #0xffffc7ff
00000000002a05c4	orr	w8, w9, w8
00000000002a05c8	str	w8, [x22, #0x48]
00000000002a05cc	add	x0, sp, #0x8
00000000002a05d0	mov	x1, x21
00000000002a05d4	bl	__ZNK5ccSet7NextMemEi
00000000002a05d8	mov	x21, x0
00000000002a05dc	b	0x2a056c
00000000002a05e0	add	x0, sp, #0x8
00000000002a05e4	bl	__ZN5ccSetD1Ev
00000000002a05e8	ldp	x29, x30, [sp, #0xa0]
00000000002a05ec	ldp	x20, x19, [sp, #0x90]
00000000002a05f0	ldp	x22, x21, [sp, #0x80]
00000000002a05f4	ldp	x24, x23, [sp, #0x70]
00000000002a05f8	ldp	x26, x25, [sp, #0x60]
00000000002a05fc	add	sp, sp, #0xb0
00000000002a0600	ret
00000000002a0604	b	0x2a0624
00000000002a0608	b	0x2a0624
00000000002a060c	b	0x2a0624
00000000002a0610	b	0x2a0624
00000000002a0614	b	0x2a0624
00000000002a0618	b	0x2a0624
00000000002a061c	b	0x2a0624
00000000002a0620	b	0x2a0624
00000000002a0624	mov	x19, x0
00000000002a0628	add	x0, sp, #0x8
00000000002a062c	bl	__ZN5ccSetD1Ev
00000000002a0630	mov	x0, x19
00000000002a0634	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccRandomMolecule::RemoveOffensivePatterns()`

- **符号原名**：`__ZN16ccRandomMolecule23RemoveOffensivePatternsEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：117 行

```asm
00000000002a0638	sub	sp, sp, #0xb0
00000000002a063c	stp	x26, x25, [sp, #0x60]
00000000002a0640	stp	x24, x23, [sp, #0x70]
00000000002a0644	stp	x22, x21, [sp, #0x80]
00000000002a0648	stp	x20, x19, [sp, #0x90]
00000000002a064c	stp	x29, x30, [sp, #0xa0]
00000000002a0650	add	x29, sp, #0xa0
00000000002a0654	mov	x19, x0
00000000002a0658	add	x0, sp, #0x8
00000000002a065c	mov	w1, #-0x1
00000000002a0660	bl	__ZN5ccSetC1Ei
00000000002a0664	ldr	x0, [x19, #0xe8]
00000000002a0668	mov	w1, #0x20
00000000002a066c	mov	w2, #0x10
00000000002a0670	mov	w3, #0x0
00000000002a0674	mov	x4, #0x0
00000000002a0678	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
00000000002a067c	mov	x20, x0
00000000002a0680	mov	x21, #0x0
00000000002a0684	mov	w22, #0x38
00000000002a0688	mov	w23, #0x6
00000000002a068c	ldr	x0, [x19, #0xe8]
00000000002a0690	ldr	x8, [x0]
00000000002a0694	ldr	x8, [x8, #0x130]
00000000002a0698	blr	x8
00000000002a069c	cmp	x21, w0, sxtw
00000000002a06a0	b.ge	0x2a0768
00000000002a06a4	ldr	x0, [x19, #0xe8]
00000000002a06a8	ldr	x8, [x0]
00000000002a06ac	ldr	x8, [x8, #0x190]
00000000002a06b0	mov	x1, x21
00000000002a06b4	blr	x8
00000000002a06b8	ldr	w8, [x0, #0x14]
00000000002a06bc	cmp	w8, #0x6
00000000002a06c0	b.eq	0x2a0760
00000000002a06c4	add	x0, sp, #0x8
00000000002a06c8	mov	x1, x21
00000000002a06cc	mov	w2, #0x1
00000000002a06d0	bl	__ZN5ccSet6SetMemEib
00000000002a06d4	ldr	x8, [x20, #0x38]
00000000002a06d8	mul	x9, x21, x22
00000000002a06dc	ldr	w9, [x8, x9]
00000000002a06e0	cmp	w9, #0x1
00000000002a06e4	b.lt	0x2a0760
00000000002a06e8	mov	x24, #0x0
00000000002a06ec	mov	w25, #0x0
00000000002a06f0	madd	x8, x21, x22, x8
00000000002a06f4	ldr	x8, [x8, #0x28]
00000000002a06f8	ldr	w1, [x8, x24, lsl #2]
00000000002a06fc	ldr	x0, [x19, #0xe8]
00000000002a0700	ldr	x8, [x0]
00000000002a0704	ldr	x8, [x8, #0x190]
00000000002a0708	blr	x8
00000000002a070c	ldr	w8, [x0, #0x14]
00000000002a0710	cmp	w8, #0x6
00000000002a0714	cinc	w25, w25, ne
00000000002a0718	add	x24, x24, #0x1
00000000002a071c	ldr	x8, [x20, #0x38]
00000000002a0720	mul	x9, x21, x22
00000000002a0724	ldrsw	x9, [x8, x9]
00000000002a0728	cmp	x24, x9
00000000002a072c	b.lt	0x2a06f0
00000000002a0730	cmp	w25, #0x2
00000000002a0734	b.lo	0x2a0760
00000000002a0738	ldr	x0, [x19, #0xe8]
00000000002a073c	ldr	x8, [x0]
00000000002a0740	ldr	x8, [x8, #0x190]
00000000002a0744	mov	x1, x21
00000000002a0748	blr	x8
00000000002a074c	str	w23, [x0, #0x14]
00000000002a0750	add	x0, sp, #0x8
00000000002a0754	mov	x1, x21
00000000002a0758	mov	w2, #0x0
00000000002a075c	bl	__ZN5ccSet6SetMemEib
00000000002a0760	add	x21, x21, #0x1
00000000002a0764	b	0x2a068c
00000000002a0768	ldr	w8, [sp, #0x58]
00000000002a076c	cmn	w8, #0x1
00000000002a0770	b.ne	0x2a07c0
00000000002a0774	ldr	x20, [x19, #0x60]
00000000002a0778	ldr	x0, [x19, #0xe8]
00000000002a077c	ldr	x8, [x0]
00000000002a0780	ldr	x8, [x8, #0x130]
00000000002a0784	blr	x8
00000000002a0788	sub	w2, w0, #0x1
00000000002a078c	mov	x0, x20
00000000002a0790	mov	w1, #0x0
00000000002a0794	bl	__ZN8csRandomclEii
00000000002a0798	mov	x20, x0
00000000002a079c	mov	x0, x19
00000000002a07a0	mov	x1, x20
00000000002a07a4	mov	w2, #0x1
00000000002a07a8	bl	__ZN16ccRandomMolecule13AssignElementEib
00000000002a07ac	cbz	w0, 0x2a07c0
00000000002a07b0	add	x0, sp, #0x8
00000000002a07b4	mov	x1, x20
00000000002a07b8	mov	w2, #0x1
00000000002a07bc	bl	__ZN5ccSet6SetMemEib
00000000002a07c0	add	x0, sp, #0x8
00000000002a07c4	bl	__ZN5ccSetD1Ev
00000000002a07c8	ldp	x29, x30, [sp, #0xa0]
00000000002a07cc	ldp	x20, x19, [sp, #0x90]
00000000002a07d0	ldp	x22, x21, [sp, #0x80]
00000000002a07d4	ldp	x24, x23, [sp, #0x70]
00000000002a07d8	ldp	x26, x25, [sp, #0x60]
00000000002a07dc	add	sp, sp, #0xb0
00000000002a07e0	ret
00000000002a07e4	b	0x2a07f8
00000000002a07e8	b	0x2a07f8
00000000002a07ec	b	0x2a07f8
00000000002a07f0	b	0x2a07f8
00000000002a07f4	b	0x2a07f8
00000000002a07f8	mov	x19, x0
00000000002a07fc	add	x0, sp, #0x8
00000000002a0800	bl	__ZN5ccSetD1Ev
00000000002a0804	mov	x0, x19
00000000002a0808	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccRandomMolecule::AssignElement(int, bool)`

- **符号原名**：`__ZN16ccRandomMolecule13AssignElementEib`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：113 行

```asm
00000000002a0274	sub	sp, sp, #0xa0
00000000002a0278	stp	x24, x23, [sp, #0x60]
00000000002a027c	stp	x22, x21, [sp, #0x70]
00000000002a0280	stp	x20, x19, [sp, #0x80]
00000000002a0284	stp	x29, x30, [sp, #0x90]
00000000002a0288	add	x29, sp, #0x90
00000000002a028c	mov	x22, x2
00000000002a0290	mov	x19, x1
00000000002a0294	mov	x20, x0
00000000002a0298	ldr	x0, [x0, #0xe8]
00000000002a029c	ldr	x8, [x0]
00000000002a02a0	ldr	x8, [x8, #0x190]
00000000002a02a4	blr	x8
00000000002a02a8	ldr	w8, [x0, #0x14]
00000000002a02ac	cmp	w8, #0x6
00000000002a02b0	b.ne	0x2a0334
00000000002a02b4	ldr	x0, [x20, #0xe8]
00000000002a02b8	bl	__ZNK10ccMolecule14GetValenceInfoEv
00000000002a02bc	ldr	x8, [x0, #0x30]
00000000002a02c0	ldr	w21, [x8, w19, sxtw #2]
00000000002a02c4	add	x0, x20, #0x1a0
00000000002a02c8	add	x1, x20, #0x90
00000000002a02cc	add	x8, sp, #0x8
00000000002a02d0	bl	__ZNK5ccSetanERKS_
00000000002a02d4	add	x0, sp, #0x8
00000000002a02d8	mov	w1, #-0x1
00000000002a02dc	bl	__ZNK5ccSet7NextMemEi
00000000002a02e0	mov	x23, x0
00000000002a02e4	mov	x24, #0x3333333333333333
00000000002a02e8	movk	x24, #0x3fd3, lsl #48
00000000002a02ec	cmn	w23, #0x1
00000000002a02f0	b.eq	0x2a033c
00000000002a02f4	ldr	x0, [x20, #0x60]
00000000002a02f8	str	x24, [sp]
00000000002a02fc	mov	x1, sp
00000000002a0300	bl	__ZN8csRandom8ProbableERKd
00000000002a0304	tbz	w0, #0x0, 0x2a0320
00000000002a0308	mov	x0, x20
00000000002a030c	mov	x1, x19
00000000002a0310	mov	x2, x23
00000000002a0314	mov	x3, x21
00000000002a0318	bl	__ZN16ccRandomMolecule29AssignElementIfValencePermitsEiii
00000000002a031c	tbnz	w0, #0x0, 0x2a03d8
00000000002a0320	add	x0, sp, #0x8
00000000002a0324	mov	x1, x23
00000000002a0328	bl	__ZNK5ccSet7NextMemEi
00000000002a032c	mov	x23, x0
00000000002a0330	b	0x2a02ec
00000000002a0334	mov	w19, #0x1
00000000002a0338	b	0x2a03f0
00000000002a033c	mov	w23, #0x15
00000000002a0340	ldr	x0, [x20, #0x60]
00000000002a0344	ldp	x9, x8, [x20, #0x78]
00000000002a0348	sub	x8, x8, x9
00000000002a034c	lsr	x8, x8, #2
00000000002a0350	sub	w2, w8, #0x1
00000000002a0354	mov	w1, #0x0
00000000002a0358	bl	__ZN8csRandomclEii
00000000002a035c	ldr	x8, [x20, #0x78]
00000000002a0360	ldr	w2, [x8, w0, sxtw #2]
00000000002a0364	cmp	w2, #0x6
00000000002a0368	b.ne	0x2a0370
00000000002a036c	tbnz	w22, #0x0, 0x2a0384
00000000002a0370	mov	x0, x20
00000000002a0374	mov	x1, x19
00000000002a0378	mov	x3, x21
00000000002a037c	bl	__ZN16ccRandomMolecule29AssignElementIfValencePermitsEiii
00000000002a0380	tbnz	w0, #0x0, 0x2a03d8
00000000002a0384	sub	w23, w23, #0x1
00000000002a0388	cmp	w23, #0x1
00000000002a038c	b.hi	0x2a0340
00000000002a0390	add	x22, x20, #0x8
00000000002a0394	mov	x0, x22
00000000002a0398	mov	w1, #-0x1
00000000002a039c	bl	__ZNK5ccSet7NextMemEi
00000000002a03a0	mov	x23, x0
00000000002a03a4	cmn	w23, #0x1
00000000002a03a8	b.eq	0x2a03e0
00000000002a03ac	mov	x0, x20
00000000002a03b0	mov	x1, x19
00000000002a03b4	mov	x2, x23
00000000002a03b8	mov	x3, x21
00000000002a03bc	bl	__ZN16ccRandomMolecule29AssignElementIfValencePermitsEiii
00000000002a03c0	tbnz	w0, #0x0, 0x2a03e0
00000000002a03c4	mov	x0, x22
00000000002a03c8	mov	x1, x23
00000000002a03cc	bl	__ZNK5ccSet7NextMemEi
00000000002a03d0	mov	x23, x0
00000000002a03d4	b	0x2a03a4
00000000002a03d8	mov	w19, #0x1
00000000002a03dc	b	0x2a03e8
00000000002a03e0	cmn	w23, #0x1
00000000002a03e4	cset	w19, ne
00000000002a03e8	add	x0, sp, #0x8
00000000002a03ec	bl	__ZN5ccSetD1Ev
00000000002a03f0	mov	x0, x19
00000000002a03f4	ldp	x29, x30, [sp, #0x90]
00000000002a03f8	ldp	x20, x19, [sp, #0x80]
00000000002a03fc	ldp	x22, x21, [sp, #0x70]
00000000002a0400	ldp	x24, x23, [sp, #0x60]
00000000002a0404	add	sp, sp, #0xa0
00000000002a0408	ret
00000000002a040c	b	0x2a0424
00000000002a0410	b	0x2a0424
00000000002a0414	b	0x2a0424
00000000002a0418	b	0x2a0424
00000000002a041c	b	0x2a0424
00000000002a0420	b	0x2a0424
00000000002a0424	mov	x19, x0
00000000002a0428	add	x0, sp, #0x8
00000000002a042c	bl	__ZN5ccSetD1Ev
00000000002a0430	mov	x0, x19
00000000002a0434	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccRandomMolecule::ccRandomMolecule(int, int, ccSet const*, csRandom*, bool)`

- **符号原名**：`__ZN16ccRandomMoleculeC2EiiPK5ccSetP8csRandomb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：95 行

```asm
000000000029f280	stp	x26, x25, [sp, #-0x50]!
000000000029f284	stp	x24, x23, [sp, #0x10]
000000000029f288	stp	x22, x21, [sp, #0x20]
000000000029f28c	stp	x20, x19, [sp, #0x30]
000000000029f290	stp	x29, x30, [sp, #0x40]
000000000029f294	add	x29, sp, #0x40
000000000029f298	mov	x21, x5
000000000029f29c	mov	x23, x4
000000000029f2a0	mov	x22, x3
000000000029f2a4	mov	x20, x0
000000000029f2a8	mov	w8, #0x4
000000000029f2ac	cmp	w1, #0x0
000000000029f2b0	csel	w8, w8, w1, eq
000000000029f2b4	mov	w9, #0xf
000000000029f2b8	cmp	w2, #0x0
000000000029f2bc	csel	w9, w9, w2, eq
000000000029f2c0	stp	w8, w9, [x0]
000000000029f2c4	add	x19, x0, #0x8
000000000029f2c8	mov	x0, x19
000000000029f2cc	mov	w1, #-0x1
000000000029f2d0	bl	__ZN5ccSetC1Ei
000000000029f2d4	add	x8, x20, #0x6c
000000000029f2d8	cmp	x23, #0x0
000000000029f2dc	csel	x8, x8, x23, eq
000000000029f2e0	str	x8, [x20, #0x60]
000000000029f2e4	strb	w21, [x20, #0x68]
000000000029f2e8	mov	x0, #0x0
000000000029f2ec	bl	0x889c4c ; symbol stub for: _time
000000000029f2f0	mov	x26, x20
000000000029f2f4	str	xzr, [x26, #0x78]!
000000000029f2f8	adrp	x8, 1721 ; 0x958000
000000000029f2fc	ldr	d0, [x8, #0x8c0]
000000000029f300	stur	d0, [x26, #-0x8]
000000000029f304	stur	w0, [x26, #-0xc]
000000000029f308	stp	xzr, xzr, [x26, #0x8]
000000000029f30c	add	x21, x26, #0x18
000000000029f310	mov	x0, x21
000000000029f314	mov	w1, #-0x1
000000000029f318	bl	__ZN5ccSetC1Ei
000000000029f31c	str	xzr, [x20, #0xe8]
000000000029f320	add	x23, x20, #0xf0
000000000029f324	mov	x0, x23
000000000029f328	mov	w1, #-0x1
000000000029f32c	bl	__ZN5ccSetC1Ei
000000000029f330	add	x24, x20, #0x148
000000000029f334	mov	x0, x24
000000000029f338	mov	w1, #-0x1
000000000029f33c	bl	__ZN5ccSetC1Ei
000000000029f340	add	x25, x20, #0x1a0
000000000029f344	mov	x0, x25
000000000029f348	mov	w1, #-0x1
000000000029f34c	bl	__ZN5ccSetC1Ei
000000000029f350	cbz	x22, 0x29f36c
000000000029f354	ldr	w8, [x22, #0x50]
000000000029f358	cmn	w8, #0x1
000000000029f35c	b.eq	0x29f36c
000000000029f360	mov	x0, x19
000000000029f364	mov	x1, x22
000000000029f368	bl	__ZN5ccSetaSERKS_
000000000029f36c	mov	x0, x20
000000000029f370	bl	__ZN16ccRandomMolecule20AssignElementWeightsEv
000000000029f374	mov	x0, x20
000000000029f378	ldp	x29, x30, [sp, #0x40]
000000000029f37c	ldp	x20, x19, [sp, #0x30]
000000000029f380	ldp	x22, x21, [sp, #0x20]
000000000029f384	ldp	x24, x23, [sp, #0x10]
000000000029f388	ldp	x26, x25, [sp], #0x50
000000000029f38c	ret
000000000029f390	mov	x22, x0
000000000029f394	b	0x29f3c4
000000000029f398	mov	x22, x0
000000000029f39c	b	0x29f3cc
000000000029f3a0	mov	x22, x0
000000000029f3a4	b	0x29f3d4
000000000029f3a8	mov	x22, x0
000000000029f3ac	b	0x29f3dc
000000000029f3b0	mov	x22, x0
000000000029f3b4	b	0x29f3ec
000000000029f3b8	mov	x22, x0
000000000029f3bc	mov	x0, x25
000000000029f3c0	bl	__ZN5ccSetD1Ev
000000000029f3c4	mov	x0, x24
000000000029f3c8	bl	__ZN5ccSetD1Ev
000000000029f3cc	mov	x0, x23
000000000029f3d0	bl	__ZN5ccSetD1Ev
000000000029f3d4	mov	x0, x21
000000000029f3d8	bl	__ZN5ccSetD1Ev
000000000029f3dc	ldr	x0, [x26]
000000000029f3e0	cbz	x0, 0x29f3ec
000000000029f3e4	str	x0, [x20, #0x80]
000000000029f3e8	bl	0x889280 ; symbol stub for: __ZdlPv
000000000029f3ec	mov	x0, x19
000000000029f3f0	bl	__ZN5ccSetD1Ev
000000000029f3f4	mov	x0, x22
000000000029f3f8	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccRandomMolecule::AssignElementIfValencePermits(int, int, int)`

- **符号原名**：`__ZN16ccRandomMolecule29AssignElementIfValencePermitsEiii`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：66 行

```asm
00000000002a0870	stp	x24, x23, [sp, #-0x40]!
00000000002a0874	stp	x22, x21, [sp, #0x10]
00000000002a0878	stp	x20, x19, [sp, #0x20]
00000000002a087c	stp	x29, x30, [sp, #0x30]
00000000002a0880	add	x29, sp, #0x30
00000000002a0884	mov	x22, x3
00000000002a0888	mov	x19, x2
00000000002a088c	mov	x21, x1
00000000002a0890	mov	x20, x0
00000000002a0894	tbz	w3, #0x1f, 0x2a08a8
00000000002a0898	ldr	x0, [x20, #0xe8]
00000000002a089c	bl	__ZNK10ccMolecule14GetValenceInfoEv
00000000002a08a0	ldr	x8, [x0, #0x30]
00000000002a08a4	ldr	w22, [x8, w21, sxtw #2]
00000000002a08a8	dup.4s	v0, w19
00000000002a08ac	adrp	x8, 1728 ; 0x960000
00000000002a08b0	ldr	q1, [x8, #0xb80]
00000000002a08b4	cmeq.4s	v0, v0, v1
00000000002a08b8	xtn.4h	v0, v0
00000000002a08bc	cmp	w19, #0x55
00000000002a08c0	cset	w8, ne
00000000002a08c4	umaxv.4h	h0, v0
00000000002a08c8	fmov	w9, s0
00000000002a08cc	bic	w8, w8, w9
00000000002a08d0	tbnz	w8, #0x0, 0x2a08dc
00000000002a08d4	cmp	w22, #0x1
00000000002a08d8	b.gt	0x2a092c
00000000002a08dc	adrp	x0, 1877 ; 0x9f5000
00000000002a08e0	add	x0, x0, #0x780
00000000002a08e4	mov	x1, x19
00000000002a08e8	mov	x2, x22
00000000002a08ec	bl	__ZNK15ccPeriodicTable18GetIntendedValenceEii
00000000002a08f0	cmp	w0, w22
00000000002a08f4	b.lt	0x2a092c
00000000002a08f8	mov	x23, x0
00000000002a08fc	sub	w2, w22, #0x1
00000000002a0900	adrp	x0, 1877 ; 0x9f5000
00000000002a0904	add	x0, x0, #0x780
00000000002a0908	mov	x1, x19
00000000002a090c	bl	__ZNK15ccPeriodicTable18GetIntendedValenceEii
00000000002a0910	sub	w8, w23, #0x1
00000000002a0914	cmp	w0, w8
00000000002a0918	b.eq	0x2a092c
00000000002a091c	cmp	w19, #0xf
00000000002a0920	b.ne	0x2a0948
00000000002a0924	cmp	w22, #0x2
00000000002a0928	b.ne	0x2a0948
00000000002a092c	mov	w20, #0x0
00000000002a0930	mov	x0, x20
00000000002a0934	ldp	x29, x30, [sp, #0x30]
00000000002a0938	ldp	x20, x19, [sp, #0x20]
00000000002a093c	ldp	x22, x21, [sp, #0x10]
00000000002a0940	ldp	x24, x23, [sp], #0x40
00000000002a0944	ret
00000000002a0948	ldr	x0, [x20, #0xe8]
00000000002a094c	ldr	x8, [x0]
00000000002a0950	ldr	x8, [x8, #0x190]
00000000002a0954	mov	x1, x21
00000000002a0958	blr	x8
00000000002a095c	str	w19, [x0, #0x14]
00000000002a0960	add	x0, x20, #0x1a0
00000000002a0964	mov	w20, #0x1
00000000002a0968	mov	x1, x19
00000000002a096c	mov	w2, #0x1
00000000002a0970	bl	__ZN5ccSet6SetMemEib
00000000002a0974	b	0x2a0930
```

### `ccRandomMolecule::FindConnectionPoint()`

- **符号原名**：`__ZN16ccRandomMolecule19FindConnectionPointEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：63 行

```asm
000000000029fb78	stp	x22, x21, [sp, #-0x30]!
000000000029fb7c	stp	x20, x19, [sp, #0x10]
000000000029fb80	stp	x29, x30, [sp, #0x20]
000000000029fb84	add	x29, sp, #0x20
000000000029fb88	mov	x19, x0
000000000029fb8c	ldr	x0, [x0, #0xe8]
000000000029fb90	ldr	x8, [x0]
000000000029fb94	ldr	x8, [x8, #0x128]
000000000029fb98	blr	x8
000000000029fb9c	tbz	w0, #0x0, 0x29fbb8
000000000029fba0	mov	w21, #-0x1
000000000029fba4	mov	x0, x21
000000000029fba8	ldp	x29, x30, [sp, #0x20]
000000000029fbac	ldp	x20, x19, [sp, #0x10]
000000000029fbb0	ldp	x22, x21, [sp], #0x30
000000000029fbb4	ret
000000000029fbb8	ldr	x0, [x19, #0xe8]
000000000029fbbc	bl	__ZNK10ccMolecule14GetValenceInfoEv
000000000029fbc0	mov	x20, x0
000000000029fbc4	ldr	x0, [x19, #0xe8]
000000000029fbc8	ldr	x8, [x0]
000000000029fbcc	ldr	x8, [x8, #0x130]
000000000029fbd0	blr	x8
000000000029fbd4	tbnz	w0, #0x1f, 0x29fc20
000000000029fbd8	lsl	w8, w0, #1
000000000029fbdc	add	w22, w8, #0x3
000000000029fbe0	ldr	x21, [x19, #0x60]
000000000029fbe4	ldr	x0, [x19, #0xe8]
000000000029fbe8	ldr	x8, [x0]
000000000029fbec	ldr	x8, [x8, #0x130]
000000000029fbf0	blr	x8
000000000029fbf4	sub	w2, w0, #0x1
000000000029fbf8	mov	x0, x21
000000000029fbfc	mov	w1, #0x0
000000000029fc00	bl	__ZN8csRandomclEii
000000000029fc04	ldr	x8, [x20, #0x60]
000000000029fc08	ldrb	w8, [x8, w0, sxtw]
000000000029fc0c	cmp	w8, #0x10
000000000029fc10	b.hs	0x29fc6c
000000000029fc14	sub	w22, w22, #0x1
000000000029fc18	cmp	w22, #0x1
000000000029fc1c	b.gt	0x29fbe0
000000000029fc20	ldr	x0, [x19, #0xe8]
000000000029fc24	ldr	x8, [x0]
000000000029fc28	ldr	x8, [x8, #0x130]
000000000029fc2c	blr	x8
000000000029fc30	cmp	w0, #0x1
000000000029fc34	b.lt	0x29fba0
000000000029fc38	mov	x21, #0x0
000000000029fc3c	ldr	x8, [x20, #0x60]
000000000029fc40	ldrb	w8, [x8, x21]
000000000029fc44	cmp	w8, #0xf
000000000029fc48	b.hi	0x29fba4
000000000029fc4c	add	x21, x21, #0x1
000000000029fc50	ldr	x0, [x19, #0xe8]
000000000029fc54	ldr	x8, [x0]
000000000029fc58	ldr	x8, [x8, #0x130]
000000000029fc5c	blr	x8
000000000029fc60	cmp	x21, w0, sxtw
000000000029fc64	b.lt	0x29fc3c
000000000029fc68	b	0x29fba0
000000000029fc6c	mov	x21, x0
000000000029fc70	b	0x29fba4
```

### `ccRandomMolecule::FreeValence(int)`

- **符号原名**：`__ZN16ccRandomMolecule11FreeValenceEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：25 行

```asm
00000000002a080c	stp	x22, x21, [sp, #-0x30]!
00000000002a0810	stp	x20, x19, [sp, #0x10]
00000000002a0814	stp	x29, x30, [sp, #0x20]
00000000002a0818	add	x29, sp, #0x20
00000000002a081c	mov	x19, x1
00000000002a0820	mov	x20, x0
00000000002a0824	ldr	x0, [x0, #0xe8]
00000000002a0828	ldr	x8, [x0]
00000000002a082c	ldr	x8, [x8, #0x190]
00000000002a0830	blr	x8
00000000002a0834	mov	x21, x0
00000000002a0838	ldr	x0, [x20, #0xe8]
00000000002a083c	bl	__ZNK10ccMolecule14GetValenceInfoEv
00000000002a0840	ldr	x8, [x0, #0x30]
00000000002a0844	ldr	w19, [x8, w19, sxtw #2]
00000000002a0848	ldr	w1, [x21, #0x14]
00000000002a084c	adrp	x0, 1877 ; 0x9f5000
00000000002a0850	add	x0, x0, #0x780
00000000002a0854	mov	x2, x19
00000000002a0858	bl	__ZNK15ccPeriodicTable18GetIntendedValenceEii
00000000002a085c	sub	w0, w0, w19
00000000002a0860	ldp	x29, x30, [sp, #0x20]
00000000002a0864	ldp	x20, x19, [sp, #0x10]
00000000002a0868	ldp	x22, x21, [sp], #0x30
00000000002a086c	ret
```

