# 类反汇编规范：`algNearestNeighborKDTree`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：20

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `algNearestNeighborKDTree::~algNearestNeighborKDTree()` | 24 | Medium |
| `algNearestNeighborKDTree::~algNearestNeighborKDTree()` | 1 | Trivial/Inline |
| `algNearestNeighborKDTree::~algNearestNeighborKDTree()` | 5 | Medium |
| `algNearestNeighborKDTree::BuildPointSets(std::__1::vector<algCrdPoint*, std::__1::allocator<algCrdPoint*>>&)` | 191 | Complex |
| `algNearestNeighborKDTree::SplitAlongThisDimension(unsigned int, unsigned int, unsigned int, std::__1::vector<algCrdPoint*, std::__1::allocator<algCrdPoint*>>&, unsigned int&, double&)` | 40 | Complex |
| `algNearestNeighborKDTree::SplitAlongDimensionCyclicDimensions(unsigned int, unsigned int, std::__1::vector<algCrdPoint*, std::__1::allocator<algCrdPoint*>>&, unsigned int&, unsigned int&, double&)` | 18 | Medium |
| `algNearestNeighborKDTree::SplitAlongDimensionLargestVariance(unsigned int, unsigned int, std::__1::vector<algCrdPoint*, std::__1::allocator<algCrdPoint*>>&, unsigned int&, unsigned int&, double&)` | 1 | Trivial/Inline |
| `algNearestNeighborKDTree::SplitAlongDimension(unsigned int, unsigned int, std::__1::vector<algCrdPoint*, std::__1::allocator<algCrdPoint*>>&, unsigned int&, unsigned int&, double&)` | 21 | Medium |
| `algNearestNeighborKDTree::BuildKDTreeRecurse(cs::csTreeNode<algKDTreeNodeData*>*, bool, unsigned int, unsigned int, std::__1::vector<algCrdPoint*, std::__1::allocator<algCrdPoint*>>&)` | 299 | Complex |
| `algNearestNeighborKDTree::BuildKDTree()` | 37 | Complex |
| `algNearestNeighborKDTree::InsertPointRecurse(cs::csTreeNode<algKDTreeNodeData*>*, algCrdPoint*)` | 80 | Complex |
| `algNearestNeighborKDTree::InsertPoint(algPoint*)` | 28 | Medium |
| `algNearestNeighborKDTree::RemoveLeafNodeAndRebalance(cs::csTreeNode<algKDTreeNodeData*>*)` | 78 | Complex |
| `algNearestNeighborKDTree::ExtractPoint(algPoint*)` | 51 | Complex |
| `algNearestNeighborKDTree::AddPoint(algPoint*)` | 45 | Complex |
| `algNearestNeighborKDTree::RemovePoint(algPoint*)` | 5 | Medium |
| `algNearestNeighborKDTree::FindNearestNeighbors(algPoint*, unsigned int, std::__1::vector<algPoint*, std::__1::allocator<algPoint*>>&, std::__1::vector<double, std::__1::allocator<double>>&, bool)` | 8 | Medium |
| `algNearestNeighborKDTree::FindNearestNeighbor(algPoint*, algPoint*&, double&, bool)` | 134 | Complex |
| `algNearestNeighborKDTree::FindNearestNeighborBruteForce(algPoint*, algPoint*&, double&, bool, std::__1::vector<cs::csTreeNode<algKDTreeNodeData*>*, std::__1::allocator<cs::csTreeNode<algKDTreeNodeData*>*>>*)` | 120 | Complex |
| `algNearestNeighborKDTree::Dump(std::__1::basic_ostream<char, std::__1::char_traits<char>>&)` | 24 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `algNearestNeighborKDTree::BuildKDTreeRecurse(cs::csTreeNode<algKDTreeNodeData*>*, bool, unsigned int, unsigned int, std::__1::vector<algCrdPoint*, std::__1::allocator<algCrdPoint*>>&)`

- **符号原名**：`__ZN24algNearestNeighborKDTree18BuildKDTreeRecurseEPN2cs10csTreeNodeIP17algKDTreeNodeDataEEbjjRNSt3__16vectorIP11algCrdPointNS6_9allocatorIS9_EEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：299 行

```asm
00000000005a4894	sub	sp, sp, #0x90
00000000005a4898	stp	x28, x27, [sp, #0x30]
00000000005a489c	stp	x26, x25, [sp, #0x40]
00000000005a48a0	stp	x24, x23, [sp, #0x50]
00000000005a48a4	stp	x22, x21, [sp, #0x60]
00000000005a48a8	stp	x20, x19, [sp, #0x70]
00000000005a48ac	stp	x29, x30, [sp, #0x80]
00000000005a48b0	add	x29, sp, #0x80
00000000005a48b4	mov	x19, x5
00000000005a48b8	mov	x20, x4
00000000005a48bc	mov	x21, x3
00000000005a48c0	mov	x26, x2
00000000005a48c4	mov	x25, x1
00000000005a48c8	mov	x22, x0
00000000005a48cc	ldrb	w8, [x0, #0x60]
00000000005a48d0	cbz	w8, 0x5a48dc
00000000005a48d4	mov	x0, x22
00000000005a48d8	bl	__ZN24algNearestNeighborKDTree11BuildKDTreeEv
00000000005a48dc	subs	w8, w20, w21
00000000005a48e0	b.eq	0x5a4d18
00000000005a48e4	ldr	w9, [x22, #0x68]
00000000005a48e8	cbz	x25, 0x5a4960
00000000005a48ec	cmp	w8, w9
00000000005a48f0	b.ls	0x5a4a30
00000000005a48f4	add	x4, sp, #0x2c
00000000005a48f8	add	x5, sp, #0x28
00000000005a48fc	add	x6, sp, #0x20
00000000005a4900	mov	x0, x22
00000000005a4904	mov	x1, x21
00000000005a4908	mov	x2, x20
00000000005a490c	mov	x3, x19
00000000005a4910	bl	__ZN24algNearestNeighborKDTree19SplitAlongDimensionEjjRNSt3__16vectorIP11algCrdPointNS0_9allocatorIS3_EEEERjS8_Rd
00000000005a4914	mov	w0, #0x20
00000000005a4918	bl	0x889298 ; symbol stub for: __Znwm
00000000005a491c	ldp	w8, w23, [sp, #0x28]
00000000005a4920	ldr	x9, [x19]
00000000005a4924	ldr	x9, [x9, x23, lsl #3]
00000000005a4928	adrp	x10, 1064 ; 0x9cc000
00000000005a492c	add	x10, x10, #0xbc8
00000000005a4930	ldr	d0, [sp, #0x20]
00000000005a4934	str	x10, [x0]
00000000005a4938	str	w8, [x0, #0x8]
00000000005a493c	str	d0, [x0, #0x10]
00000000005a4940	str	x9, [x0, #0x18]
00000000005a4944	str	x0, [sp, #0x8]
00000000005a4948	add	x1, sp, #0x8
00000000005a494c	mov	x0, x25
00000000005a4950	cbz	w26, 0x5a4bb0
00000000005a4954	bl	__ZN2cs10csTreeNodeIP17algKDTreeNodeDataE18SetBinaryLeftChildERS2_
00000000005a4958	ldr	x8, [x25, #0x10]
00000000005a495c	b	0x5a4bbc
00000000005a4960	add	x26, x22, #0x10
00000000005a4964	cmp	w8, w9
00000000005a4968	b.ls	0x5a4a70
00000000005a496c	add	x4, sp, #0x2c
00000000005a4970	add	x5, sp, #0x28
00000000005a4974	add	x6, sp, #0x20
00000000005a4978	mov	x0, x22
00000000005a497c	mov	x1, x21
00000000005a4980	mov	x2, x20
00000000005a4984	mov	x3, x19
00000000005a4988	bl	__ZN24algNearestNeighborKDTree19SplitAlongDimensionEjjRNSt3__16vectorIP11algCrdPointNS0_9allocatorIS3_EEEERjS8_Rd
00000000005a498c	mov	w0, #0x20
00000000005a4990	bl	0x889298 ; symbol stub for: __Znwm
00000000005a4994	mov	x23, x0
00000000005a4998	ldp	w8, w24, [sp, #0x28]
00000000005a499c	ldr	d0, [sp, #0x20]
00000000005a49a0	ldr	x9, [x19]
00000000005a49a4	ldr	x9, [x9, x24, lsl #3]
00000000005a49a8	adrp	x10, 1064 ; 0x9cc000
00000000005a49ac	add	x10, x10, #0xbc8
00000000005a49b0	str	x10, [x0]
00000000005a49b4	str	w8, [x0, #0x8]
00000000005a49b8	str	d0, [x0, #0x10]
00000000005a49bc	str	x9, [x0, #0x18]
00000000005a49c0	mov	x0, x26
00000000005a49c4	bl	__Z13DeleteAndNullIN2cs10csTreeNodeIP17algKDTreeNodeDataEEEvRPT_
00000000005a49c8	mov	w0, #0x28
00000000005a49cc	bl	0x889298 ; symbol stub for: __Znwm
00000000005a49d0	str	x23, [x0]
00000000005a49d4	movi.2d	v0, #0000000000000000
00000000005a49d8	stur	q0, [x0, #0x8]
00000000005a49dc	stur	q0, [x0, #0x18]
00000000005a49e0	str	x0, [x22, #0x10]
00000000005a49e4	add	x8, x22, #0x48
00000000005a49e8	ldr	x9, [x19]
00000000005a49ec	ldr	x9, [x9, x24, lsl #3]
00000000005a49f0	stp	x9, x0, [sp, #0x10]
00000000005a49f4	add	x1, sp, #0x10
00000000005a49f8	add	x2, sp, #0x10
00000000005a49fc	mov	x0, x8
00000000005a4a00	bl	__ZNSt3__16__treeINS_12__value_typeIP11algCrdPointPN2cs10csTreeNodeIP17algKDTreeNodeDataEEEENS_19__map_value_compareIS3_SA_NS_4lessIS3_EELb1EEENS_9allocatorISA_EEE25__emplace_unique_key_argsIS3_JNS_4pairIS3_S9_EEEEENSJ_INS_15__tree_iteratorISA_PNS_11__tree_nodeISA_PvEElEEbEERKT_DpOT0_
00000000005a4a04	ldr	x1, [x22, #0x10]
00000000005a4a08	mov	x0, x22
00000000005a4a0c	mov	w2, #0x1
00000000005a4a10	mov	x3, x21
00000000005a4a14	mov	x4, x24
00000000005a4a18	mov	x5, x19
00000000005a4a1c	bl	__ZN24algNearestNeighborKDTree18BuildKDTreeRecurseEPN2cs10csTreeNodeIP17algKDTreeNodeDataEEbjjRNSt3__16vectorIP11algCrdPointNS6_9allocatorIS9_EEEE
00000000005a4a20	ldr	x1, [x22, #0x10]
00000000005a4a24	add	w3, w24, #0x1
00000000005a4a28	mov	x0, x22
00000000005a4a2c	b	0x5a4c04
00000000005a4a30	mov	w0, #0x20
00000000005a4a34	bl	0x889298 ; symbol stub for: __Znwm
00000000005a4a38	mov	x23, x0
00000000005a4a3c	adrp	x8, 1064 ; 0x9cc000
00000000005a4a40	add	x8, x8, #0xc20
00000000005a4a44	str	x8, [x0]
00000000005a4a48	mov	x24, x0
00000000005a4a4c	str	xzr, [x24, #0x8]!
00000000005a4a50	stp	xzr, xzr, [x0, #0x10]
00000000005a4a54	str	x0, [sp, #0x20]
00000000005a4a58	add	x1, sp, #0x20
00000000005a4a5c	mov	x0, x25
00000000005a4a60	cbz	w26, 0x5a4c18
00000000005a4a64	bl	__ZN2cs10csTreeNodeIP17algKDTreeNodeDataE18SetBinaryLeftChildERS2_
00000000005a4a68	ldr	x8, [x25, #0x10]
00000000005a4a6c	b	0x5a4c24
00000000005a4a70	mov	w0, #0x20
00000000005a4a74	bl	0x889298 ; symbol stub for: __Znwm
00000000005a4a78	mov	x23, x0
00000000005a4a7c	adrp	x8, 1064 ; 0x9cc000
00000000005a4a80	add	x8, x8, #0xc20
00000000005a4a84	str	x8, [x0]
00000000005a4a88	mov	x24, x0
00000000005a4a8c	str	xzr, [x24, #0x8]!
00000000005a4a90	stp	xzr, xzr, [x0, #0x10]
00000000005a4a94	mov	x0, x26
00000000005a4a98	bl	__Z13DeleteAndNullIN2cs10csTreeNodeIP17algKDTreeNodeDataEEEvRPT_
00000000005a4a9c	mov	w0, #0x28
00000000005a4aa0	bl	0x889298 ; symbol stub for: __Znwm
00000000005a4aa4	str	x23, [x0]
00000000005a4aa8	movi.2d	v0, #0000000000000000
00000000005a4aac	stur	q0, [x0, #0x8]
00000000005a4ab0	stur	q0, [x0, #0x18]
00000000005a4ab4	str	x0, [x26]
00000000005a4ab8	cmp	w20, w21
00000000005a4abc	b.ls	0x5a4d18
00000000005a4ac0	mov	x25, x0
00000000005a4ac4	add	x26, x23, #0x18
00000000005a4ac8	add	x22, x22, #0x48
00000000005a4acc	mov	w21, w21
00000000005a4ad0	mov	w20, w20
00000000005a4ad4	ldr	x27, [x19]
00000000005a4ad8	ldp	x8, x9, [x23, #0x10]
00000000005a4adc	cmp	x8, x9
00000000005a4ae0	b.eq	0x5a4af4
00000000005a4ae4	ldr	x9, [x27, x21, lsl #3]
00000000005a4ae8	str	x9, [x8], #0x8
00000000005a4aec	str	x8, [x23, #0x10]
00000000005a4af0	b	0x5a4b84
00000000005a4af4	ldr	x9, [x24]
00000000005a4af8	sub	x8, x8, x9
00000000005a4afc	asr	x28, x8, #3
00000000005a4b00	add	x9, x28, #0x1
00000000005a4b04	lsr	x10, x9, #61
00000000005a4b08	cbnz	x10, 0x5a4d38
00000000005a4b0c	asr	x10, x8, #2
00000000005a4b10	cmp	x10, x9
00000000005a4b14	csel	x9, x10, x9, hi
00000000005a4b18	mov	x10, #0x7ffffffffffffff8
00000000005a4b1c	cmp	x8, x10
00000000005a4b20	mov	x8, #0x1fffffffffffffff
00000000005a4b24	csel	x1, x9, x8, lo
00000000005a4b28	cbz	x1, 0x5a4b38
00000000005a4b2c	mov	x0, x26
00000000005a4b30	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP11algCrdPointEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
00000000005a4b34	b	0x5a4b3c
00000000005a4b38	mov	x0, #0x0
00000000005a4b3c	add	x9, x0, x28, lsl #3
00000000005a4b40	ldr	x8, [x27, x21, lsl #3]
00000000005a4b44	mov	x10, x9
00000000005a4b48	str	x8, [x10], #0x8
00000000005a4b4c	ldp	x11, x8, [x23, #0x8]
00000000005a4b50	cmp	x8, x11
00000000005a4b54	b.eq	0x5a4b6c
00000000005a4b58	ldr	x12, [x8, #-0x8]!
00000000005a4b5c	str	x12, [x9, #-0x8]!
00000000005a4b60	cmp	x8, x11
00000000005a4b64	b.ne	0x5a4b58
00000000005a4b68	ldr	x8, [x24]
00000000005a4b6c	add	x11, x0, x1, lsl #3
00000000005a4b70	stp	x9, x10, [x23, #0x8]
00000000005a4b74	str	x11, [x23, #0x18]
00000000005a4b78	cbz	x8, 0x5a4b84
00000000005a4b7c	mov	x0, x8
00000000005a4b80	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005a4b84	ldr	x8, [x19]
00000000005a4b88	ldr	x8, [x8, x21, lsl #3]
00000000005a4b8c	stp	x8, x25, [sp, #0x10]
00000000005a4b90	add	x1, sp, #0x10
00000000005a4b94	add	x2, sp, #0x10
00000000005a4b98	mov	x0, x22
00000000005a4b9c	bl	__ZNSt3__16__treeINS_12__value_typeIP11algCrdPointPN2cs10csTreeNodeIP17algKDTreeNodeDataEEEENS_19__map_value_compareIS3_SA_NS_4lessIS3_EELb1EEENS_9allocatorISA_EEE25__emplace_unique_key_argsIS3_JNS_4pairIS3_S9_EEEEENSJ_INS_15__tree_iteratorISA_PNS_11__tree_nodeISA_PvEElEEbEERKT_DpOT0_
00000000005a4ba0	add	x21, x21, #0x1
00000000005a4ba4	cmp	x21, x20
00000000005a4ba8	b.ne	0x5a4ad4
00000000005a4bac	b	0x5a4d18
00000000005a4bb0	bl	__ZN2cs10csTreeNodeIP17algKDTreeNodeDataE19SetBinaryRightChildERS2_
00000000005a4bb4	ldr	x8, [x25, #0x10]
00000000005a4bb8	add	x8, x8, #0x8
00000000005a4bbc	ldr	x24, [x8]
00000000005a4bc0	add	x0, x22, #0x48
00000000005a4bc4	ldr	x8, [x19]
00000000005a4bc8	ldr	x8, [x8, x23, lsl #3]
00000000005a4bcc	stp	x8, x24, [sp, #0x10]
00000000005a4bd0	add	x1, sp, #0x10
00000000005a4bd4	add	x2, sp, #0x10
00000000005a4bd8	bl	__ZNSt3__16__treeINS_12__value_typeIP11algCrdPointPN2cs10csTreeNodeIP17algKDTreeNodeDataEEEENS_19__map_value_compareIS3_SA_NS_4lessIS3_EELb1EEENS_9allocatorISA_EEE25__emplace_unique_key_argsIS3_JNS_4pairIS3_S9_EEEEENSJ_INS_15__tree_iteratorISA_PNS_11__tree_nodeISA_PvEElEEbEERKT_DpOT0_
00000000005a4bdc	mov	x0, x22
00000000005a4be0	mov	x1, x24
00000000005a4be4	mov	w2, #0x1
00000000005a4be8	mov	x3, x21
00000000005a4bec	mov	x4, x23
00000000005a4bf0	mov	x5, x19
00000000005a4bf4	bl	__ZN24algNearestNeighborKDTree18BuildKDTreeRecurseEPN2cs10csTreeNodeIP17algKDTreeNodeDataEEbjjRNSt3__16vectorIP11algCrdPointNS6_9allocatorIS9_EEEE
00000000005a4bf8	add	w3, w23, #0x1
00000000005a4bfc	mov	x0, x22
00000000005a4c00	mov	x1, x24
00000000005a4c04	mov	w2, #0x0
00000000005a4c08	mov	x4, x20
00000000005a4c0c	mov	x5, x19
00000000005a4c10	bl	__ZN24algNearestNeighborKDTree18BuildKDTreeRecurseEPN2cs10csTreeNodeIP17algKDTreeNodeDataEEbjjRNSt3__16vectorIP11algCrdPointNS6_9allocatorIS9_EEEE
00000000005a4c14	b	0x5a4d18
00000000005a4c18	bl	__ZN2cs10csTreeNodeIP17algKDTreeNodeDataE19SetBinaryRightChildERS2_
00000000005a4c1c	ldr	x8, [x25, #0x10]
00000000005a4c20	add	x8, x8, #0x8
00000000005a4c24	cmp	w20, w21
00000000005a4c28	b.ls	0x5a4d18
00000000005a4c2c	ldr	x26, [x8]
00000000005a4c30	add	x25, x23, #0x18
00000000005a4c34	add	x22, x22, #0x48
00000000005a4c38	mov	w21, w21
00000000005a4c3c	mov	w20, w20
00000000005a4c40	ldr	x27, [x19]
00000000005a4c44	ldp	x8, x9, [x23, #0x10]
00000000005a4c48	cmp	x8, x9
00000000005a4c4c	b.eq	0x5a4c60
00000000005a4c50	ldr	x9, [x27, x21, lsl #3]
00000000005a4c54	str	x9, [x8], #0x8
00000000005a4c58	str	x8, [x23, #0x10]
00000000005a4c5c	b	0x5a4cf0
00000000005a4c60	ldr	x9, [x24]
00000000005a4c64	sub	x8, x8, x9
00000000005a4c68	asr	x28, x8, #3
00000000005a4c6c	add	x9, x28, #0x1
00000000005a4c70	lsr	x10, x9, #61
00000000005a4c74	cbnz	x10, 0x5a4d38
00000000005a4c78	asr	x10, x8, #2
; ... (truncated 49 instructions)
```

### `algNearestNeighborKDTree::BuildPointSets(std::__1::vector<algCrdPoint*, std::__1::allocator<algCrdPoint*>>&)`

- **符号原名**：`__ZN24algNearestNeighborKDTree14BuildPointSetsERNSt3__16vectorIP11algCrdPointNS0_9allocatorIS3_EEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：191 行

```asm
00000000005a43ac	sub	sp, sp, #0x80
00000000005a43b0	stp	x28, x27, [sp, #0x20]
00000000005a43b4	stp	x26, x25, [sp, #0x30]
00000000005a43b8	stp	x24, x23, [sp, #0x40]
00000000005a43bc	stp	x22, x21, [sp, #0x50]
00000000005a43c0	stp	x20, x19, [sp, #0x60]
00000000005a43c4	stp	x29, x30, [sp, #0x70]
00000000005a43c8	add	x29, sp, #0x70
00000000005a43cc	mov	x20, x1
00000000005a43d0	mov	x19, x0
00000000005a43d4	ldrb	w8, [x0, #0x60]
00000000005a43d8	cbz	w8, 0x5a43e4
00000000005a43dc	mov	x0, x19
00000000005a43e0	bl	__ZN24algNearestNeighborKDTree11BuildKDTreeEv
00000000005a43e4	mov	x8, x19
00000000005a43e8	ldr	x22, [x8, #0x10]!
00000000005a43ec	str	x8, [sp]
00000000005a43f0	ldr	x8, [x20]
00000000005a43f4	str	x8, [x20, #0x8]
00000000005a43f8	cbz	x22, 0x5a4534
00000000005a43fc	add	x23, x20, #0x10
00000000005a4400	adrp	x24, 1064 ; 0x9cc000
00000000005a4404	add	x24, x24, #0xb28
00000000005a4408	mov	x27, #0x7ffffffffffffff8
00000000005a440c	mov	x28, #0x1fffffffffffffff
00000000005a4410	adrp	x25, 1064 ; 0x9cc000
00000000005a4414	add	x25, x25, #0xc50
00000000005a4418	ldr	x0, [x22]
00000000005a441c	cbz	x0, 0x5a4524
00000000005a4420	mov	x1, x24
00000000005a4424	mov	x2, x25
00000000005a4428	mov	x3, #0x0
00000000005a442c	bl	0x889340 ; symbol stub for: ___dynamic_cast
00000000005a4430	cbz	x0, 0x5a4524
00000000005a4434	stp	xzr, xzr, [sp, #0x10]
00000000005a4438	str	xzr, [sp, #0x8]
00000000005a443c	ldp	x1, x2, [x0, #0x8]
00000000005a4440	sub	x8, x2, x1
00000000005a4444	asr	x3, x8, #3
00000000005a4448	add	x0, sp, #0x8
00000000005a444c	bl	__ZNSt3__16vectorIP11algCrdPointNS_9allocatorIS2_EEE16__init_with_sizeB8ue170006IPS2_S7_EEvT_T0_m
00000000005a4450	ldp	x26, x8, [sp, #0x8]
00000000005a4454	cmp	x26, x8
00000000005a4458	b.eq	0x5a4514
00000000005a445c	ldp	x8, x9, [x20, #0x8]
00000000005a4460	cmp	x8, x9
00000000005a4464	b.eq	0x5a4478
00000000005a4468	ldr	x9, [x26]
00000000005a446c	str	x9, [x8], #0x8
00000000005a4470	str	x8, [x20, #0x8]
00000000005a4474	b	0x5a4500
00000000005a4478	ldr	x9, [x20]
00000000005a447c	sub	x8, x8, x9
00000000005a4480	asr	x21, x8, #3
00000000005a4484	add	x9, x21, #0x1
00000000005a4488	lsr	x10, x9, #61
00000000005a448c	cbnz	x10, 0x5a4674
00000000005a4490	asr	x10, x8, #2
00000000005a4494	cmp	x10, x9
00000000005a4498	csel	x9, x10, x9, hi
00000000005a449c	cmp	x8, x27
00000000005a44a0	csel	x1, x9, x28, lo
00000000005a44a4	cbz	x1, 0x5a44b4
00000000005a44a8	mov	x0, x23
00000000005a44ac	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP11algCrdPointEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
00000000005a44b0	b	0x5a44b8
00000000005a44b4	mov	x0, #0x0
00000000005a44b8	add	x9, x0, x21, lsl #3
00000000005a44bc	ldr	x8, [x26]
00000000005a44c0	mov	x10, x9
00000000005a44c4	str	x8, [x10], #0x8
00000000005a44c8	ldp	x11, x8, [x20]
00000000005a44cc	cmp	x8, x11
00000000005a44d0	b.eq	0x5a44e8
00000000005a44d4	ldr	x12, [x8, #-0x8]!
00000000005a44d8	str	x12, [x9, #-0x8]!
00000000005a44dc	cmp	x8, x11
00000000005a44e0	b.ne	0x5a44d4
00000000005a44e4	ldr	x8, [x20]
00000000005a44e8	add	x11, x0, x1, lsl #3
00000000005a44ec	stp	x9, x10, [x20]
00000000005a44f0	str	x11, [x20, #0x10]
00000000005a44f4	cbz	x8, 0x5a4500
00000000005a44f8	mov	x0, x8
00000000005a44fc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005a4500	add	x26, x26, #0x8
00000000005a4504	ldr	x8, [sp, #0x10]
00000000005a4508	cmp	x26, x8
00000000005a450c	b.ne	0x5a445c
00000000005a4510	ldr	x26, [sp, #0x8]
00000000005a4514	cbz	x26, 0x5a4524
00000000005a4518	str	x26, [sp, #0x10]
00000000005a451c	mov	x0, x26
00000000005a4520	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005a4524	mov	x0, x22
00000000005a4528	bl	__ZN2cs10csTreeNodeIP17algKDTreeNodeDataE17NextInChain_depthEv
00000000005a452c	mov	x22, x0
00000000005a4530	cbnz	x0, 0x5a4418
00000000005a4534	ldr	x26, [x19, #0x30]
00000000005a4538	add	x23, x19, #0x38
00000000005a453c	cmp	x26, x23
00000000005a4540	b.eq	0x5a462c
00000000005a4544	add	x22, x20, #0x10
00000000005a4548	mov	x24, #0x7ffffffffffffff8
00000000005a454c	mov	x25, #0x1fffffffffffffff
00000000005a4550	ldp	x8, x9, [x20, #0x8]
00000000005a4554	cmp	x8, x9
00000000005a4558	b.eq	0x5a456c
00000000005a455c	ldr	x9, [x26, #0x20]
00000000005a4560	str	x9, [x8], #0x8
00000000005a4564	str	x8, [x20, #0x8]
00000000005a4568	b	0x5a45f4
00000000005a456c	ldr	x9, [x20]
00000000005a4570	sub	x8, x8, x9
00000000005a4574	asr	x21, x8, #3
00000000005a4578	add	x9, x21, #0x1
00000000005a457c	lsr	x10, x9, #61
00000000005a4580	cbnz	x10, 0x5a4680
00000000005a4584	asr	x10, x8, #2
00000000005a4588	cmp	x10, x9
00000000005a458c	csel	x9, x10, x9, hi
00000000005a4590	cmp	x8, x24
00000000005a4594	csel	x1, x9, x25, lo
00000000005a4598	cbz	x1, 0x5a45a8
00000000005a459c	mov	x0, x22
00000000005a45a0	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP11algCrdPointEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
00000000005a45a4	b	0x5a45ac
00000000005a45a8	mov	x0, #0x0
00000000005a45ac	add	x9, x0, x21, lsl #3
00000000005a45b0	ldr	x8, [x26, #0x20]
00000000005a45b4	mov	x10, x9
00000000005a45b8	str	x8, [x10], #0x8
00000000005a45bc	ldp	x11, x8, [x20]
00000000005a45c0	cmp	x8, x11
00000000005a45c4	b.eq	0x5a45dc
00000000005a45c8	ldr	x12, [x8, #-0x8]!
00000000005a45cc	str	x12, [x9, #-0x8]!
00000000005a45d0	cmp	x8, x11
00000000005a45d4	b.ne	0x5a45c8
00000000005a45d8	ldr	x8, [x20]
00000000005a45dc	add	x11, x0, x1, lsl #3
00000000005a45e0	stp	x9, x10, [x20]
00000000005a45e4	str	x11, [x20, #0x10]
00000000005a45e8	cbz	x8, 0x5a45f4
00000000005a45ec	mov	x0, x8
00000000005a45f0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005a45f4	ldr	x9, [x26, #0x8]
00000000005a45f8	cbz	x9, 0x5a460c
00000000005a45fc	mov	x8, x9
00000000005a4600	ldr	x9, [x9]
00000000005a4604	cbnz	x9, 0x5a45fc
00000000005a4608	b	0x5a4620
00000000005a460c	ldr	x8, [x26, #0x10]
00000000005a4610	ldr	x9, [x8]
00000000005a4614	cmp	x9, x26
00000000005a4618	mov	x26, x8
00000000005a461c	b.ne	0x5a460c
00000000005a4620	mov	x26, x8
00000000005a4624	cmp	x8, x23
00000000005a4628	b.ne	0x5a4550
00000000005a462c	ldp	x8, x9, [x20]
00000000005a4630	cmp	x9, x8
00000000005a4634	b.eq	0x5a464c
00000000005a4638	ldr	x8, [x8]
00000000005a463c	ldp	x8, x9, [x8, #0x8]
00000000005a4640	sub	x8, x9, x8
00000000005a4644	lsr	x8, x8, #3
00000000005a4648	str	w8, [x19, #0x6c]
00000000005a464c	ldr	x0, [sp]
00000000005a4650	bl	__Z13DeleteAndNullIN2cs10csTreeNodeIP17algKDTreeNodeDataEEEvRPT_
00000000005a4654	ldp	x29, x30, [sp, #0x70]
00000000005a4658	ldp	x20, x19, [sp, #0x60]
00000000005a465c	ldp	x22, x21, [sp, #0x50]
00000000005a4660	ldp	x24, x23, [sp, #0x40]
00000000005a4664	ldp	x26, x25, [sp, #0x30]
00000000005a4668	ldp	x28, x27, [sp, #0x20]
00000000005a466c	add	sp, sp, #0x80
00000000005a4670	ret
00000000005a4674	mov	x0, x20
00000000005a4678	bl	__ZNKSt3__16vectorIP11algCrdPointNS_9allocatorIS2_EEE20__throw_length_errorB8ue170006Ev
00000000005a467c	brk	#0x1
00000000005a4680	mov	x0, x20
00000000005a4684	bl	__ZNKSt3__16vectorIP11algCrdPointNS_9allocatorIS2_EEE20__throw_length_errorB8ue170006Ev
00000000005a4688	b	0x5a468c
00000000005a468c	mov	x19, x0
00000000005a4690	ldr	x0, [sp, #0x8]
00000000005a4694	cbz	x0, 0x5a46a0
00000000005a4698	str	x0, [sp, #0x10]
00000000005a469c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005a46a0	mov	x0, x19
00000000005a46a4	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `algNearestNeighborKDTree::FindNearestNeighbor(algPoint*, algPoint*&, double&, bool)`

- **符号原名**：`__ZN24algNearestNeighborKDTree19FindNearestNeighborEP8algPointRS1_Rdb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：134 行

```asm
00000000005a57a0	sub	sp, sp, #0x90
00000000005a57a4	stp	d11, d10, [sp, #0x20]
00000000005a57a8	stp	d9, d8, [sp, #0x30]
00000000005a57ac	stp	x26, x25, [sp, #0x40]
00000000005a57b0	stp	x24, x23, [sp, #0x50]
00000000005a57b4	stp	x22, x21, [sp, #0x60]
00000000005a57b8	stp	x20, x19, [sp, #0x70]
00000000005a57bc	stp	x29, x30, [sp, #0x80]
00000000005a57c0	add	x29, sp, #0x80
00000000005a57c4	mov	x19, x4
00000000005a57c8	mov	x21, x3
00000000005a57cc	mov	x20, x2
00000000005a57d0	mov	x23, x1
00000000005a57d4	mov	x24, x0
00000000005a57d8	ldrb	w8, [x0, #0x60]
00000000005a57dc	cbz	w8, 0x5a57e8
00000000005a57e0	mov	x0, x24
00000000005a57e4	bl	__ZN24algNearestNeighborKDTree11BuildKDTreeEv
00000000005a57e8	add	x8, sp, #0x8
00000000005a57ec	stp	x8, x8, [sp, #0x8]
00000000005a57f0	str	xzr, [sp, #0x18]
00000000005a57f4	ldr	x22, [x24, #0x8]
00000000005a57f8	cbz	x23, 0x5a581c
00000000005a57fc	adrp	x1, 1058 ; 0x9c7000
00000000005a5800	add	x1, x1, #0xa88
00000000005a5804	adrp	x2, 1058 ; 0x9c7000
00000000005a5808	add	x2, x2, #0xaf0
00000000005a580c	mov	x0, x23
00000000005a5810	mov	x3, #0x0
00000000005a5814	bl	0x889340 ; symbol stub for: ___dynamic_cast
00000000005a5818	mov	x23, x0
00000000005a581c	str	xzr, [x20]
00000000005a5820	mov	x8, #0x7fefffffffffffff
00000000005a5824	str	x8, [x21]
00000000005a5828	ldr	x24, [x24, #0x10]
00000000005a582c	mov	w0, #0x18
00000000005a5830	bl	0x889298 ; symbol stub for: __Znwm
00000000005a5834	add	x25, sp, #0x8
00000000005a5838	stp	x25, x24, [x0, #0x8]
00000000005a583c	str	x25, [x0]
00000000005a5840	stp	x0, x0, [sp, #0x8]
00000000005a5844	mov	w8, #0x1
00000000005a5848	str	wzr, [sp, #0x4]
00000000005a584c	ldr	x0, [sp, #0x10]
00000000005a5850	ldp	x9, x26, [x0, #0x8]
00000000005a5854	ldr	x10, [x0]
00000000005a5858	str	x9, [x10, #0x8]
00000000005a585c	ldr	x9, [x0, #0x8]
00000000005a5860	str	x10, [x9]
00000000005a5864	sub	x8, x8, #0x1
00000000005a5868	str	x8, [sp, #0x18]
00000000005a586c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005a5870	ldr	x24, [x26]
00000000005a5874	ldr	x8, [x24]
00000000005a5878	ldr	x8, [x8, #0x20]
00000000005a587c	add	x5, sp, #0x4
00000000005a5880	mov	x0, x24
00000000005a5884	mov	x1, x23
00000000005a5888	mov	x2, x22
00000000005a588c	mov	x3, x20
00000000005a5890	mov	x4, x21
00000000005a5894	mov	x6, x19
00000000005a5898	blr	x8
00000000005a589c	tbnz	w0, #0x0, 0x5a5968
00000000005a58a0	ldr	x8, [x24]
00000000005a58a4	ldr	x8, [x8, #0x10]
00000000005a58a8	mov	x0, x24
00000000005a58ac	blr	x8
00000000005a58b0	tbnz	w0, #0x0, 0x5a5950
00000000005a58b4	ldr	w8, [x24, #0x8]
00000000005a58b8	ldr	d8, [x24, #0x10]
00000000005a58bc	ldr	x9, [x23, #0x8]
00000000005a58c0	ldr	d9, [x9, x8, lsl #3]
00000000005a58c4	fsub	d0, d9, d8
00000000005a58c8	ldr	d10, [x21]
00000000005a58cc	fcmp	d0, d10
00000000005a58d0	b.hi	0x5a5908
00000000005a58d4	ldr	x8, [x26, #0x10]
00000000005a58d8	ldr	x24, [x8]
00000000005a58dc	cbz	x24, 0x5a5908
00000000005a58e0	mov	w0, #0x18
00000000005a58e4	bl	0x889298 ; symbol stub for: __Znwm
00000000005a58e8	stp	x25, x24, [x0, #0x8]
00000000005a58ec	ldr	x8, [sp, #0x8]
00000000005a58f0	str	x8, [x0]
00000000005a58f4	str	x0, [x8, #0x8]
00000000005a58f8	ldr	x8, [sp, #0x18]
00000000005a58fc	add	x8, x8, #0x1
00000000005a5900	str	x0, [sp, #0x8]
00000000005a5904	str	x8, [sp, #0x18]
00000000005a5908	fsub	d0, d8, d9
00000000005a590c	fcmp	d0, d10
00000000005a5910	b.pl	0x5a5950
00000000005a5914	ldr	x8, [x26, #0x10]
00000000005a5918	ldr	x24, [x8, #0x8]
00000000005a591c	cbz	x24, 0x5a5950
00000000005a5920	mov	w0, #0x18
00000000005a5924	bl	0x889298 ; symbol stub for: __Znwm
00000000005a5928	stp	x25, x24, [x0, #0x8]
00000000005a592c	ldr	x8, [sp, #0x8]
00000000005a5930	str	x8, [x0]
00000000005a5934	str	x0, [x8, #0x8]
00000000005a5938	ldr	x8, [sp, #0x18]
00000000005a593c	add	x8, x8, #0x1
00000000005a5940	str	x0, [sp, #0x8]
00000000005a5944	str	x8, [sp, #0x18]
00000000005a5948	cbnz	x8, 0x5a584c
00000000005a594c	b	0x5a5958
00000000005a5950	ldr	x8, [sp, #0x18]
00000000005a5954	cbnz	x8, 0x5a584c
00000000005a5958	ldr	x8, [x20]
00000000005a595c	cmp	x8, #0x0
00000000005a5960	cset	w19, ne
00000000005a5964	b	0x5a596c
00000000005a5968	mov	w19, #0x1
00000000005a596c	add	x0, sp, #0x8
00000000005a5970	bl	__ZNSt3__110__list_impIPN2cs10csTreeNodeIP17algKDTreeNodeDataEENS_9allocatorIS6_EEE5clearEv
00000000005a5974	mov	x0, x19
00000000005a5978	ldp	x29, x30, [sp, #0x80]
00000000005a597c	ldp	x20, x19, [sp, #0x70]
00000000005a5980	ldp	x22, x21, [sp, #0x60]
00000000005a5984	ldp	x24, x23, [sp, #0x50]
00000000005a5988	ldp	x26, x25, [sp, #0x40]
00000000005a598c	ldp	d9, d8, [sp, #0x30]
00000000005a5990	ldp	d11, d10, [sp, #0x20]
00000000005a5994	add	sp, sp, #0x90
00000000005a5998	ret
00000000005a599c	b	0x5a59a4
00000000005a59a0	b	0x5a59a4
00000000005a59a4	mov	x19, x0
00000000005a59a8	add	x0, sp, #0x8
00000000005a59ac	bl	__ZNSt3__110__list_impIPN2cs10csTreeNodeIP17algKDTreeNodeDataEENS_9allocatorIS6_EEE5clearEv
00000000005a59b0	mov	x0, x19
00000000005a59b4	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `algNearestNeighborKDTree::FindNearestNeighborBruteForce(algPoint*, algPoint*&, double&, bool, std::__1::vector<cs::csTreeNode<algKDTreeNodeData*>*, std::__1::allocator<cs::csTreeNode<algKDTreeNodeData*>*>>*)`

- **符号原名**：`__ZN24algNearestNeighborKDTree29FindNearestNeighborBruteForceEP8algPointRS1_RdbPNSt3__16vectorIPN2cs10csTreeNodeIP17algKDTreeNodeDataEENS4_9allocatorISB_EEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：120 行

```asm
00000000005a59b8	sub	sp, sp, #0x70
00000000005a59bc	stp	x28, x27, [sp, #0x10]
00000000005a59c0	stp	x26, x25, [sp, #0x20]
00000000005a59c4	stp	x24, x23, [sp, #0x30]
00000000005a59c8	stp	x22, x21, [sp, #0x40]
00000000005a59cc	stp	x20, x19, [sp, #0x50]
00000000005a59d0	stp	x29, x30, [sp, #0x60]
00000000005a59d4	add	x29, sp, #0x60
00000000005a59d8	mov	x19, x5
00000000005a59dc	mov	x21, x4
00000000005a59e0	mov	x22, x3
00000000005a59e4	mov	x20, x2
00000000005a59e8	mov	x24, x1
00000000005a59ec	mov	x25, x0
00000000005a59f0	ldrb	w8, [x0, #0x60]
00000000005a59f4	cbz	w8, 0x5a5a00
00000000005a59f8	mov	x0, x25
00000000005a59fc	bl	__ZN24algNearestNeighborKDTree11BuildKDTreeEv
00000000005a5a00	ldr	x23, [x25, #0x8]
00000000005a5a04	cbz	x24, 0x5a5a28
00000000005a5a08	adrp	x1, 1058 ; 0x9c7000
00000000005a5a0c	add	x1, x1, #0xa88
00000000005a5a10	adrp	x2, 1058 ; 0x9c7000
00000000005a5a14	add	x2, x2, #0xaf0
00000000005a5a18	mov	x0, x24
00000000005a5a1c	mov	x3, #0x0
00000000005a5a20	bl	0x889340 ; symbol stub for: ___dynamic_cast
00000000005a5a24	mov	x24, x0
00000000005a5a28	str	xzr, [x20]
00000000005a5a2c	mov	x8, #0x7fefffffffffffff
00000000005a5a30	str	x8, [x22]
00000000005a5a34	str	wzr, [sp, #0xc]
00000000005a5a38	ldr	x25, [x25, #0x10]
00000000005a5a3c	cbz	x25, 0x5a5b58
00000000005a5a40	mov	x27, #0x0
00000000005a5a44	mov	x26, #0x0
00000000005a5a48	ldr	x0, [x25]
00000000005a5a4c	ldr	x8, [x0]
00000000005a5a50	ldr	x8, [x8, #0x20]
00000000005a5a54	add	x5, sp, #0xc
00000000005a5a58	mov	x1, x24
00000000005a5a5c	mov	x2, x23
00000000005a5a60	mov	x3, x20
00000000005a5a64	mov	x4, x22
00000000005a5a68	mov	x6, x21
00000000005a5a6c	blr	x8
00000000005a5a70	tbnz	w0, #0x0, 0x5a5a94
00000000005a5a74	ldr	x28, [x20]
00000000005a5a78	cmp	x27, x28
00000000005a5a7c	csel	x26, x26, x25, eq
00000000005a5a80	mov	x0, x25
00000000005a5a84	bl	__ZN2cs10csTreeNodeIP17algKDTreeNodeDataE17NextInChain_depthEv
00000000005a5a88	mov	x25, x0
00000000005a5a8c	mov	x27, x28
00000000005a5a90	cbnz	x0, 0x5a5a48
00000000005a5a94	cbz	x19, 0x5a5b64
00000000005a5a98	ldr	x8, [x19]
00000000005a5a9c	str	x8, [x19, #0x8]
00000000005a5aa0	cbz	x26, 0x5a5b64
00000000005a5aa4	add	x21, x19, #0x10
00000000005a5aa8	mov	x22, #0x7ffffffffffffff8
00000000005a5aac	mov	x23, #0x1fffffffffffffff
00000000005a5ab0	ldp	x8, x9, [x19, #0x8]
00000000005a5ab4	cmp	x8, x9
00000000005a5ab8	b.eq	0x5a5ac8
00000000005a5abc	str	x26, [x8], #0x8
00000000005a5ac0	str	x8, [x19, #0x8]
00000000005a5ac4	b	0x5a5b4c
00000000005a5ac8	ldr	x9, [x19]
00000000005a5acc	sub	x8, x8, x9
00000000005a5ad0	asr	x24, x8, #3
00000000005a5ad4	add	x9, x24, #0x1
00000000005a5ad8	lsr	x10, x9, #61
00000000005a5adc	cbnz	x10, 0x5a5b90
00000000005a5ae0	asr	x10, x8, #2
00000000005a5ae4	cmp	x10, x9
00000000005a5ae8	csel	x9, x10, x9, hi
00000000005a5aec	cmp	x8, x22
00000000005a5af0	csel	x1, x9, x23, lo
00000000005a5af4	cbz	x1, 0x5a5b04
00000000005a5af8	mov	x0, x21
00000000005a5afc	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIPN2cs10csTreeNodeIP17algKDTreeNodeDataEEEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERSB_m
00000000005a5b00	b	0x5a5b08
00000000005a5b04	mov	x0, #0x0
00000000005a5b08	add	x9, x0, x24, lsl #3
00000000005a5b0c	mov	x10, x9
00000000005a5b10	str	x26, [x10], #0x8
00000000005a5b14	ldp	x11, x8, [x19]
00000000005a5b18	cmp	x8, x11
00000000005a5b1c	b.eq	0x5a5b34
00000000005a5b20	ldr	x12, [x8, #-0x8]!
00000000005a5b24	str	x12, [x9, #-0x8]!
00000000005a5b28	cmp	x8, x11
00000000005a5b2c	b.ne	0x5a5b20
00000000005a5b30	ldr	x8, [x19]
00000000005a5b34	add	x11, x0, x1, lsl #3
00000000005a5b38	stp	x9, x10, [x19]
00000000005a5b3c	str	x11, [x19, #0x10]
00000000005a5b40	cbz	x8, 0x5a5b4c
00000000005a5b44	mov	x0, x8
00000000005a5b48	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005a5b4c	ldr	x26, [x26, #0x8]
00000000005a5b50	cbnz	x26, 0x5a5ab0
00000000005a5b54	b	0x5a5b64
00000000005a5b58	cbz	x19, 0x5a5b64
00000000005a5b5c	ldr	x8, [x19]
00000000005a5b60	str	x8, [x19, #0x8]
00000000005a5b64	ldr	x8, [x20]
00000000005a5b68	cmp	x8, #0x0
00000000005a5b6c	cset	w0, ne
00000000005a5b70	ldp	x29, x30, [sp, #0x60]
00000000005a5b74	ldp	x20, x19, [sp, #0x50]
00000000005a5b78	ldp	x22, x21, [sp, #0x40]
00000000005a5b7c	ldp	x24, x23, [sp, #0x30]
00000000005a5b80	ldp	x26, x25, [sp, #0x20]
00000000005a5b84	ldp	x28, x27, [sp, #0x10]
00000000005a5b88	add	sp, sp, #0x70
00000000005a5b8c	ret
00000000005a5b90	mov	x0, x19
00000000005a5b94	bl	__ZNKSt3__16vectorIPN2cs10csTreeNodeIP17algKDTreeNodeDataEENS_9allocatorIS6_EEE20__throw_length_errorB8ue170006Ev
```

### `algNearestNeighborKDTree::InsertPointRecurse(cs::csTreeNode<algKDTreeNodeData*>*, algCrdPoint*)`

- **符号原名**：`__ZN24algNearestNeighborKDTree18InsertPointRecurseEPN2cs10csTreeNodeIP17algKDTreeNodeDataEEP11algCrdPoint`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：80 行

```asm
00000000005a4ea4	sub	sp, sp, #0x50
00000000005a4ea8	stp	x24, x23, [sp, #0x10]
00000000005a4eac	stp	x22, x21, [sp, #0x20]
00000000005a4eb0	stp	x20, x19, [sp, #0x30]
00000000005a4eb4	stp	x29, x30, [sp, #0x40]
00000000005a4eb8	add	x29, sp, #0x40
00000000005a4ebc	mov	x19, x2
00000000005a4ec0	mov	x20, x1
00000000005a4ec4	mov	x21, x0
00000000005a4ec8	ldr	x22, [x1]
00000000005a4ecc	ldr	x8, [x22]
00000000005a4ed0	ldr	x8, [x8, #0x10]
00000000005a4ed4	mov	x0, x22
00000000005a4ed8	blr	x8
00000000005a4edc	tbnz	w0, #0x0, 0x5a4f08
00000000005a4ee0	ldr	w8, [x22, #0x8]
00000000005a4ee4	ldr	d0, [x22, #0x10]
00000000005a4ee8	ldr	x9, [x19, #0x8]
00000000005a4eec	ldr	d1, [x9, x8, lsl #3]
00000000005a4ef0	fcmp	d0, d1
00000000005a4ef4	cset	w8, hi
00000000005a4ef8	ldr	x9, [x20, #0x10]
00000000005a4efc	ldr	x20, [x9, w8, uxtw #3]
00000000005a4f00	ldr	x22, [x20]
00000000005a4f04	b	0x5a4ecc
00000000005a4f08	mov	x0, x22
00000000005a4f0c	ldr	x9, [x0, #0x18]!
00000000005a4f10	ldur	x8, [x0, #-0x8]
00000000005a4f14	cmp	x8, x9
00000000005a4f18	b.eq	0x5a4f28
00000000005a4f1c	str	x19, [x8], #0x8
00000000005a4f20	str	x8, [x22, #0x10]
00000000005a4f24	b	0x5a4fb0
00000000005a4f28	sub	x23, x0, #0x10
00000000005a4f2c	ldr	x9, [x23]
00000000005a4f30	sub	x8, x8, x9
00000000005a4f34	asr	x24, x8, #3
00000000005a4f38	add	x9, x24, #0x1
00000000005a4f3c	lsr	x10, x9, #61
00000000005a4f40	cbnz	x10, 0x5a4fdc
00000000005a4f44	asr	x10, x8, #2
00000000005a4f48	cmp	x10, x9
00000000005a4f4c	csel	x9, x10, x9, hi
00000000005a4f50	mov	x10, #0x7ffffffffffffff8
00000000005a4f54	mov	x11, #0x1fffffffffffffff
00000000005a4f58	cmp	x8, x10
00000000005a4f5c	csel	x1, x9, x11, lo
00000000005a4f60	cbz	x1, 0x5a4f6c
00000000005a4f64	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP11algCrdPointEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
00000000005a4f68	b	0x5a4f70
00000000005a4f6c	mov	x0, #0x0
00000000005a4f70	add	x9, x0, x24, lsl #3
00000000005a4f74	add	x8, x0, x1, lsl #3
00000000005a4f78	mov	x10, x9
00000000005a4f7c	str	x19, [x10], #0x8
00000000005a4f80	ldp	x11, x0, [x22, #0x8]
00000000005a4f84	cmp	x0, x11
00000000005a4f88	b.eq	0x5a4fa0
00000000005a4f8c	ldr	x12, [x0, #-0x8]!
00000000005a4f90	str	x12, [x9, #-0x8]!
00000000005a4f94	cmp	x0, x11
00000000005a4f98	b.ne	0x5a4f8c
00000000005a4f9c	ldr	x0, [x23]
00000000005a4fa0	stp	x9, x10, [x22, #0x8]
00000000005a4fa4	str	x8, [x22, #0x18]
00000000005a4fa8	cbz	x0, 0x5a4fb0
00000000005a4fac	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005a4fb0	add	x0, x21, #0x48
00000000005a4fb4	stp	x19, x20, [sp]
00000000005a4fb8	mov	x1, sp
00000000005a4fbc	mov	x2, sp
00000000005a4fc0	bl	__ZNSt3__16__treeINS_12__value_typeIP11algCrdPointPN2cs10csTreeNodeIP17algKDTreeNodeDataEEEENS_19__map_value_compareIS3_SA_NS_4lessIS3_EELb1EEENS_9allocatorISA_EEE25__emplace_unique_key_argsIS3_JNS_4pairIS3_S9_EEEEENSJ_INS_15__tree_iteratorISA_PNS_11__tree_nodeISA_PvEElEEbEERKT_DpOT0_
00000000005a4fc4	ldp	x29, x30, [sp, #0x40]
00000000005a4fc8	ldp	x20, x19, [sp, #0x30]
00000000005a4fcc	ldp	x22, x21, [sp, #0x20]
00000000005a4fd0	ldp	x24, x23, [sp, #0x10]
00000000005a4fd4	add	sp, sp, #0x50
00000000005a4fd8	ret
00000000005a4fdc	mov	x0, x23
00000000005a4fe0	bl	__ZNKSt3__16vectorIP11algCrdPointNS_9allocatorIS2_EEE20__throw_length_errorB8ue170006Ev
```

### `algNearestNeighborKDTree::RemoveLeafNodeAndRebalance(cs::csTreeNode<algKDTreeNodeData*>*)`

- **符号原名**：`__ZN24algNearestNeighborKDTree26RemoveLeafNodeAndRebalanceEPN2cs10csTreeNodeIP17algKDTreeNodeDataEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：78 行

```asm
00000000005a505c	sub	sp, sp, #0x50
00000000005a5060	stp	x24, x23, [sp, #0x10]
00000000005a5064	stp	x22, x21, [sp, #0x20]
00000000005a5068	stp	x20, x19, [sp, #0x30]
00000000005a506c	stp	x29, x30, [sp, #0x40]
00000000005a5070	add	x29, sp, #0x40
00000000005a5074	mov	x19, x0
00000000005a5078	ldr	x20, [x1, #0x8]
00000000005a507c	cbz	x20, 0x5a50c8
00000000005a5080	mov	x22, x1
00000000005a5084	ldr	x0, [x20]
00000000005a5088	adrp	x1, 1063 ; 0x9cc000
00000000005a508c	add	x1, x1, #0xb28
00000000005a5090	adrp	x2, 1063 ; 0x9cc000
00000000005a5094	add	x2, x2, #0xbf8
00000000005a5098	mov	x3, #0x0
00000000005a509c	bl	0x889340 ; symbol stub for: ___dynamic_cast
00000000005a50a0	ldr	x23, [x0, #0x18]
00000000005a50a4	str	x23, [sp, #0x8]
00000000005a50a8	ldr	x8, [x20, #0x10]
00000000005a50ac	ldp	x24, x21, [x8]
00000000005a50b0	cmp	x24, x22
00000000005a50b4	b.eq	0x5a50e0
00000000005a50b8	cmp	x21, x22
00000000005a50bc	b.eq	0x5a50f0
00000000005a50c0	mov	x21, #0x0
00000000005a50c4	b	0x5a5100
00000000005a50c8	ldr	x0, [x19, #0x10]
00000000005a50cc	cbz	x0, 0x5a50d8
00000000005a50d0	bl	__ZN2cs10csTreeNodeIP17algKDTreeNodeDataED1Ev
00000000005a50d4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005a50d8	str	xzr, [x19, #0x10]
00000000005a50dc	b	0x5a517c
00000000005a50e0	mov	x0, x20
00000000005a50e4	mov	x1, #0x0
00000000005a50e8	bl	__ZN2cs10csTreeNodeIP17algKDTreeNodeDataE13SetRightChildEPS3_
00000000005a50ec	b	0x5a5100
00000000005a50f0	mov	x0, x20
00000000005a50f4	mov	x1, #0x0
00000000005a50f8	bl	__ZN2cs10csTreeNodeIP17algKDTreeNodeDataE12SetLeftChildEPS3_
00000000005a50fc	mov	x21, x24
00000000005a5100	ldr	x22, [x20, #0x8]
00000000005a5104	cbz	x22, 0x5a5134
00000000005a5108	ldr	x8, [x22, #0x10]
00000000005a510c	ldr	x9, [x8]
00000000005a5110	cmp	x9, x20
00000000005a5114	b.eq	0x5a513c
00000000005a5118	ldr	x8, [x8, #0x8]
00000000005a511c	cmp	x8, x20
00000000005a5120	b.ne	0x5a514c
00000000005a5124	mov	x0, x22
00000000005a5128	mov	x1, x21
00000000005a512c	bl	__ZN2cs10csTreeNodeIP17algKDTreeNodeDataE13SetRightChildEPS3_
00000000005a5130	b	0x5a5148
00000000005a5134	str	x21, [x19, #0x10]
00000000005a5138	b	0x5a5148
00000000005a513c	mov	x0, x22
00000000005a5140	mov	x1, x21
00000000005a5144	bl	__ZN2cs10csTreeNodeIP17algKDTreeNodeDataE12SetLeftChildEPS3_
00000000005a5148	str	x22, [x21, #0x8]
00000000005a514c	cbz	x23, 0x5a5170
00000000005a5150	add	x0, x19, #0x48
00000000005a5154	add	x1, sp, #0x8
00000000005a5158	bl	__ZNSt3__16__treeINS_12__value_typeIP11algCrdPointPN2cs10csTreeNodeIP17algKDTreeNodeDataEEEENS_19__map_value_compareIS3_SA_NS_4lessIS3_EELb1EEENS_9allocatorISA_EEE14__erase_uniqueIS3_EEmRKT_
00000000005a515c	ldr	x1, [sp, #0x8]
00000000005a5160	ldr	x8, [x19]
00000000005a5164	ldr	x8, [x8, #0x20]
00000000005a5168	mov	x0, x19
00000000005a516c	blr	x8
00000000005a5170	mov	x0, x20
00000000005a5174	bl	__ZN2cs10csTreeNodeIP17algKDTreeNodeDataED1Ev
00000000005a5178	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005a517c	ldp	x29, x30, [sp, #0x40]
00000000005a5180	ldp	x20, x19, [sp, #0x30]
00000000005a5184	ldp	x22, x21, [sp, #0x20]
00000000005a5188	ldp	x24, x23, [sp, #0x10]
00000000005a518c	add	sp, sp, #0x50
00000000005a5190	ret
```

### `algNearestNeighborKDTree::ExtractPoint(algPoint*)`

- **符号原名**：`__ZN24algNearestNeighborKDTree12ExtractPointEP8algPoint`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：51 行

```asm
00000000005a52dc	sub	sp, sp, #0x30
00000000005a52e0	stp	x20, x19, [sp, #0x10]
00000000005a52e4	stp	x29, x30, [sp, #0x20]
00000000005a52e8	add	x29, sp, #0x20
00000000005a52ec	mov	x19, x0
00000000005a52f0	cbz	x1, 0x5a531c
00000000005a52f4	adrp	x8, 1058 ; 0x9c7000
00000000005a52f8	add	x8, x8, #0xa88
00000000005a52fc	adrp	x2, 1058 ; 0x9c7000
00000000005a5300	add	x2, x2, #0xaf0
00000000005a5304	mov	x0, x1
00000000005a5308	mov	x1, x8
00000000005a530c	mov	x3, #0x0
00000000005a5310	bl	0x889340 ; symbol stub for: ___dynamic_cast
00000000005a5314	mov	x3, x0
00000000005a5318	b	0x5a5320
00000000005a531c	mov	x3, #0x0
00000000005a5320	str	x3, [sp, #0x8]
00000000005a5324	mov	x8, x19
00000000005a5328	ldr	x10, [x8, #0x50]!
00000000005a532c	cbz	x10, 0x5a5368
00000000005a5330	sub	x20, x8, #0x8
00000000005a5334	mov	x9, x8
00000000005a5338	ldr	x11, [x10, #0x20]
00000000005a533c	add	x12, x10, #0x8
00000000005a5340	cmp	x11, x3
00000000005a5344	csel	x11, x12, x10, lo
00000000005a5348	csel	x9, x9, x10, lo
00000000005a534c	ldr	x10, [x11]
00000000005a5350	cbnz	x10, 0x5a5338
00000000005a5354	cmp	x9, x8
00000000005a5358	b.eq	0x5a5368
00000000005a535c	ldr	x8, [x9, #0x20]
00000000005a5360	cmp	x3, x8
00000000005a5364	b.hs	0x5a5370
00000000005a5368	mov	w0, #0x0
00000000005a536c	b	0x5a5398
00000000005a5370	ldr	x2, [x9, #0x28]
00000000005a5374	ldr	x0, [x2]
00000000005a5378	ldr	x8, [x0]
00000000005a537c	ldr	x8, [x8, #0x18]
00000000005a5380	mov	x1, x19
00000000005a5384	blr	x8
00000000005a5388	add	x1, sp, #0x8
00000000005a538c	mov	x0, x20
00000000005a5390	bl	__ZNSt3__16__treeINS_12__value_typeIP11algCrdPointPN2cs10csTreeNodeIP17algKDTreeNodeDataEEEENS_19__map_value_compareIS3_SA_NS_4lessIS3_EELb1EEENS_9allocatorISA_EEE14__erase_uniqueIS3_EEmRKT_
00000000005a5394	mov	w0, #0x1
00000000005a5398	ldp	x29, x30, [sp, #0x20]
00000000005a539c	ldp	x20, x19, [sp, #0x10]
00000000005a53a0	add	sp, sp, #0x30
00000000005a53a4	ret
```

### `algNearestNeighborKDTree::AddPoint(algPoint*)`

- **符号原名**：`__ZN24algNearestNeighborKDTree8AddPointEP8algPoint`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：45 行

```asm
00000000005a53a8	sub	sp, sp, #0x30
00000000005a53ac	stp	x20, x19, [sp, #0x10]
00000000005a53b0	stp	x29, x30, [sp, #0x20]
00000000005a53b4	add	x29, sp, #0x20
00000000005a53b8	mov	x19, x0
00000000005a53bc	cbz	x1, 0x5a53e4
00000000005a53c0	adrp	x8, 1058 ; 0x9c7000
00000000005a53c4	add	x8, x8, #0xa88
00000000005a53c8	adrp	x2, 1058 ; 0x9c7000
00000000005a53cc	add	x2, x2, #0xaf0
00000000005a53d0	mov	x0, x1
00000000005a53d4	mov	x1, x8
00000000005a53d8	mov	x3, #0x0
00000000005a53dc	bl	0x889340 ; symbol stub for: ___dynamic_cast
00000000005a53e0	b	0x5a53e8
00000000005a53e4	mov	x0, #0x0
00000000005a53e8	str	x0, [sp, #0x8]
00000000005a53ec	mov	x8, x19
00000000005a53f0	ldr	x10, [x8, #0x38]!
00000000005a53f4	cbz	x10, 0x5a542c
00000000005a53f8	mov	x9, x8
00000000005a53fc	ldr	x11, [x10, #0x20]
00000000005a5400	add	x12, x10, #0x8
00000000005a5404	cmp	x11, x0
00000000005a5408	csel	x11, x12, x10, lo
00000000005a540c	csel	x9, x9, x10, lo
00000000005a5410	ldr	x10, [x11]
00000000005a5414	cbnz	x10, 0x5a53fc
00000000005a5418	cmp	x9, x8
00000000005a541c	b.eq	0x5a542c
00000000005a5420	ldr	x9, [x9, #0x20]
00000000005a5424	cmp	x0, x9
00000000005a5428	b.hs	0x5a5448
00000000005a542c	sub	x0, x8, #0x8
00000000005a5430	add	x1, sp, #0x8
00000000005a5434	add	x2, sp, #0x8
00000000005a5438	bl	__ZNSt3__16__treeIP11algCrdPointNS_4lessIS2_EENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
00000000005a543c	mov	w0, #0x1
00000000005a5440	strb	w0, [x19, #0x60]
00000000005a5444	b	0x5a544c
00000000005a5448	mov	w0, #0x0
00000000005a544c	ldp	x29, x30, [sp, #0x20]
00000000005a5450	ldp	x20, x19, [sp, #0x10]
00000000005a5454	add	sp, sp, #0x30
00000000005a5458	ret
```

### `algNearestNeighborKDTree::SplitAlongThisDimension(unsigned int, unsigned int, unsigned int, std::__1::vector<algCrdPoint*, std::__1::allocator<algCrdPoint*>>&, unsigned int&, double&)`

- **符号原名**：`__ZN24algNearestNeighborKDTree23SplitAlongThisDimensionEjjjRNSt3__16vectorIP11algCrdPointNS0_9allocatorIS3_EEEERjRd`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：40 行

```asm
00000000005a4754	sub	sp, sp, #0x50
00000000005a4758	stp	x24, x23, [sp, #0x10]
00000000005a475c	stp	x22, x21, [sp, #0x20]
00000000005a4760	stp	x20, x19, [sp, #0x30]
00000000005a4764	stp	x29, x30, [sp, #0x40]
00000000005a4768	add	x29, sp, #0x40
00000000005a476c	mov	x19, x6
00000000005a4770	mov	x20, x5
00000000005a4774	mov	x21, x4
00000000005a4778	mov	x22, x3
00000000005a477c	mov	x23, x2
00000000005a4780	mov	x24, x1
00000000005a4784	ldr	x8, [x4]
00000000005a4788	add	x0, x8, w2, uxtw #3
00000000005a478c	add	x1, x8, w3, uxtw #3
00000000005a4790	str	w24, [sp, #0x8]
00000000005a4794	sub	x8, x1, x0
00000000005a4798	asr	x8, x8, #3
00000000005a479c	clz	x8, x8
00000000005a47a0	mov	w9, #0x7e
00000000005a47a4	sub	x8, x9, x8, lsl #1
00000000005a47a8	cmp	w3, w2
00000000005a47ac	csel	x3, xzr, x8, eq
00000000005a47b0	add	x2, sp, #0x8
00000000005a47b4	mov	w4, #0x1
00000000005a47b8	bl	__ZNSt3__111__introsortINS_17_ClassicAlgPolicyER17PointDimSplitSortINS_11__wrap_iterIPKiEEEPP11algCrdPointLb0EEEvT1_SC_T0_NS_15iterator_traitsISC_E15difference_typeEb
00000000005a47bc	add	w8, w22, w23
00000000005a47c0	lsr	w8, w8, #1
00000000005a47c4	str	w8, [x20]
00000000005a47c8	ldr	x9, [x21]
00000000005a47cc	ldr	x8, [x9, w8, uxtw #3]
00000000005a47d0	ldr	x8, [x8, #0x8]
00000000005a47d4	ldr	d0, [x8, w24, uxtw #3]
00000000005a47d8	str	d0, [x19]
00000000005a47dc	ldp	x29, x30, [sp, #0x40]
00000000005a47e0	ldp	x20, x19, [sp, #0x30]
00000000005a47e4	ldp	x22, x21, [sp, #0x20]
00000000005a47e8	ldp	x24, x23, [sp, #0x10]
00000000005a47ec	add	sp, sp, #0x50
00000000005a47f0	ret
```

### `algNearestNeighborKDTree::BuildKDTree()`

- **符号原名**：`__ZN24algNearestNeighborKDTree11BuildKDTreeEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：37 行

```asm
00000000005a4e10	sub	sp, sp, #0x40
00000000005a4e14	stp	x20, x19, [sp, #0x20]
00000000005a4e18	stp	x29, x30, [sp, #0x30]
00000000005a4e1c	add	x29, sp, #0x30
00000000005a4e20	mov	x19, x0
00000000005a4e24	strb	wzr, [x0, #0x60]
00000000005a4e28	movi.2d	v0, #0xffffffffffffffff
00000000005a4e2c	stur	d0, [x0, #0x6c]
00000000005a4e30	stp	xzr, xzr, [sp, #0x8]
00000000005a4e34	str	xzr, [sp, #0x18]
00000000005a4e38	add	x1, sp, #0x8
00000000005a4e3c	bl	__ZN24algNearestNeighborKDTree14BuildPointSetsERNSt3__16vectorIP11algCrdPointNS0_9allocatorIS3_EEEE
00000000005a4e40	ldp	x9, x8, [sp, #0x8]
00000000005a4e44	sub	x8, x8, x9
00000000005a4e48	lsr	x4, x8, #3
00000000005a4e4c	add	x5, sp, #0x8
00000000005a4e50	mov	x0, x19
00000000005a4e54	mov	x1, #0x0
00000000005a4e58	mov	w2, #0x1
00000000005a4e5c	mov	w3, #0x0
00000000005a4e60	bl	__ZN24algNearestNeighborKDTree18BuildKDTreeRecurseEPN2cs10csTreeNodeIP17algKDTreeNodeDataEEbjjRNSt3__16vectorIP11algCrdPointNS6_9allocatorIS9_EEEE
00000000005a4e64	ldr	x0, [sp, #0x8]
00000000005a4e68	cbz	x0, 0x5a4e74
00000000005a4e6c	str	x0, [sp, #0x10]
00000000005a4e70	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005a4e74	ldp	x29, x30, [sp, #0x30]
00000000005a4e78	ldp	x20, x19, [sp, #0x20]
00000000005a4e7c	add	sp, sp, #0x40
00000000005a4e80	ret
00000000005a4e84	b	0x5a4e88
00000000005a4e88	mov	x19, x0
00000000005a4e8c	ldr	x0, [sp, #0x8]
00000000005a4e90	cbz	x0, 0x5a4e9c
00000000005a4e94	str	x0, [sp, #0x10]
00000000005a4e98	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005a4e9c	mov	x0, x19
00000000005a4ea0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `algNearestNeighborKDTree::InsertPoint(algPoint*)`

- **符号原名**：`__ZN24algNearestNeighborKDTree11InsertPointEP8algPoint`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：28 行

```asm
00000000005a4fe4	stp	x20, x19, [sp, #-0x20]!
00000000005a4fe8	stp	x29, x30, [sp, #0x10]
00000000005a4fec	add	x29, sp, #0x10
00000000005a4ff0	mov	x19, x0
00000000005a4ff4	cbz	x1, 0x5a5020
00000000005a4ff8	adrp	x8, 1059 ; 0x9c7000
00000000005a4ffc	add	x8, x8, #0xa88
00000000005a5000	adrp	x2, 1058 ; 0x9c7000
00000000005a5004	add	x2, x2, #0xaf0
00000000005a5008	mov	x0, x1
00000000005a500c	mov	x1, x8
00000000005a5010	mov	x3, #0x0
00000000005a5014	bl	0x889340 ; symbol stub for: ___dynamic_cast
00000000005a5018	mov	x20, x0
00000000005a501c	b	0x5a5024
00000000005a5020	mov	x20, #0x0
00000000005a5024	ldrb	w8, [x19, #0x60]
00000000005a5028	cbz	w8, 0x5a5034
00000000005a502c	mov	x0, x19
00000000005a5030	bl	__ZN24algNearestNeighborKDTree11BuildKDTreeEv
00000000005a5034	ldr	x1, [x19, #0x10]
00000000005a5038	mov	x0, x19
00000000005a503c	mov	x2, x20
00000000005a5040	bl	__ZN24algNearestNeighborKDTree18InsertPointRecurseEPN2cs10csTreeNodeIP17algKDTreeNodeDataEEP11algCrdPoint
00000000005a5044	mov	w0, #0x1
00000000005a5048	ldp	x29, x30, [sp, #0x10]
00000000005a504c	ldp	x20, x19, [sp], #0x20
00000000005a5050	ret
```

### `algNearestNeighborKDTree::~algNearestNeighborKDTree()`

- **符号原名**：`__ZN24algNearestNeighborKDTreeD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：24 行

```asm
00000000005a4334	sub	sp, sp, #0x30
00000000005a4338	stp	x20, x19, [sp, #0x10]
00000000005a433c	stp	x29, x30, [sp, #0x20]
00000000005a4340	add	x29, sp, #0x20
00000000005a4344	mov	x19, x0
00000000005a4348	adrp	x8, 1064 ; 0x9cc000
00000000005a434c	add	x8, x8, #0xae0
00000000005a4350	str	x8, [x0], #0x48
00000000005a4354	ldr	x1, [x19, #0x50]
00000000005a4358	bl	__ZNSt3__16__treeINS_12__value_typeIP11algCrdPointPN2cs10csTreeNodeIP17algKDTreeNodeDataEEEENS_19__map_value_compareIS3_SA_NS_4lessIS3_EELb1EEENS_9allocatorISA_EEE7destroyEPNS_11__tree_nodeISA_PvEE
00000000005a435c	add	x0, x19, #0x30
00000000005a4360	ldr	x1, [x19, #0x38]
00000000005a4364	bl	__ZNSt3__16__treeIP11algCrdPointNS_4lessIS2_EENS_9allocatorIS2_EEE7destroyEPNS_11__tree_nodeIS2_PvEE
00000000005a4368	add	x0, x19, #0x10
00000000005a436c	bl	__Z13DeleteAndNullIN2cs10csTreeNodeIP17algKDTreeNodeDataEEEvRPT_
00000000005a4370	add	x8, x19, #0x18
00000000005a4374	str	x8, [sp, #0x8]
00000000005a4378	add	x0, sp, #0x8
00000000005a437c	bl	__ZNSt3__16vectorINS0_IPN2cs10csTreeNodeIP17algKDTreeNodeDataEENS_9allocatorIS6_EEEENS7_IS9_EEE16__destroy_vectorclB8ue170006Ev
00000000005a4380	mov	x0, x19
00000000005a4384	ldp	x29, x30, [sp, #0x20]
00000000005a4388	ldp	x20, x19, [sp, #0x10]
00000000005a438c	add	sp, sp, #0x30
00000000005a4390	ret
```

### `algNearestNeighborKDTree::Dump(std::__1::basic_ostream<char, std::__1::char_traits<char>>&)`

- **符号原名**：`__ZN24algNearestNeighborKDTree4DumpERNSt3__113basic_ostreamIcNS0_11char_traitsIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：24 行

```asm
00000000005a5b98	stp	x20, x19, [sp, #-0x20]!
00000000005a5b9c	stp	x29, x30, [sp, #0x10]
00000000005a5ba0	add	x29, sp, #0x10
00000000005a5ba4	mov	x19, x1
00000000005a5ba8	mov	x20, x0
00000000005a5bac	adrp	x1, 910 ; 0x933000
00000000005a5bb0	add	x1, x1, #0xae5 ; literal pool for: "Dumping kdTree"
00000000005a5bb4	mov	x0, x19
00000000005a5bb8	mov	w2, #0xe
00000000005a5bbc	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000005a5bc0	adrp	x1, 883 ; 0x918000
00000000005a5bc4	add	x1, x1, #0xff8 ; literal pool for: "\n"
00000000005a5bc8	mov	w2, #0x1
00000000005a5bcc	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000005a5bd0	ldrb	w8, [x20, #0x60]
00000000005a5bd4	cbz	w8, 0x5a5be0
00000000005a5bd8	mov	x0, x20
00000000005a5bdc	bl	__ZN24algNearestNeighborKDTree11BuildKDTreeEv
00000000005a5be0	ldr	x2, [x20, #0x10]
00000000005a5be4	mov	x0, x19
00000000005a5be8	mov	w1, #0x0
00000000005a5bec	ldp	x29, x30, [sp, #0x10]
00000000005a5bf0	ldp	x20, x19, [sp], #0x20
00000000005a5bf4	b	__ZL11DumpRecurseRNSt3__113basic_ostreamIcNS_11char_traitsIcEEEEjPN2cs10csTreeNodeIP17algKDTreeNodeDataEEb
```

### `algNearestNeighborKDTree::SplitAlongDimension(unsigned int, unsigned int, std::__1::vector<algCrdPoint*, std::__1::allocator<algCrdPoint*>>&, unsigned int&, unsigned int&, double&)`

- **符号原名**：`__ZN24algNearestNeighborKDTree19SplitAlongDimensionEjjRNSt3__16vectorIP11algCrdPointNS0_9allocatorIS3_EEEERjS8_Rd`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：21 行

```asm
00000000005a4840	ldr	w9, [x0, #0x64]
00000000005a4844	cbz	w9, 0x5a484c
00000000005a4848	ret
00000000005a484c	mov	x8, x4
00000000005a4850	mov	x4, x3
00000000005a4854	mov	x3, x2
00000000005a4858	mov	x2, x1
00000000005a485c	ldr	w9, [x0, #0x70]
00000000005a4860	cmn	w9, #0x1
00000000005a4864	b.eq	0x5a487c
00000000005a4868	ldr	w10, [x0, #0x6c]
00000000005a486c	add	w9, w9, #0x1
00000000005a4870	udiv	w11, w9, w10
00000000005a4874	msub	w9, w11, w10, w9
00000000005a4878	b	0x5a4880
00000000005a487c	mov	w9, #0x0
00000000005a4880	str	w9, [x5]
00000000005a4884	str	w9, [x0, #0x70]
00000000005a4888	ldr	w1, [x5]
00000000005a488c	mov	x5, x8
00000000005a4890	b	__ZN24algNearestNeighborKDTree23SplitAlongThisDimensionEjjjRNSt3__16vectorIP11algCrdPointNS0_9allocatorIS3_EEEERjRd
```

### `algNearestNeighborKDTree::SplitAlongDimensionCyclicDimensions(unsigned int, unsigned int, std::__1::vector<algCrdPoint*, std::__1::allocator<algCrdPoint*>>&, unsigned int&, unsigned int&, double&)`

- **符号原名**：`__ZN24algNearestNeighborKDTree35SplitAlongDimensionCyclicDimensionsEjjRNSt3__16vectorIP11algCrdPointNS0_9allocatorIS3_EEEERjS8_Rd`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：18 行

```asm
00000000005a47f4	mov	x8, x4
00000000005a47f8	mov	x4, x3
00000000005a47fc	mov	x3, x2
00000000005a4800	mov	x2, x1
00000000005a4804	ldr	w9, [x0, #0x70]
00000000005a4808	cmn	w9, #0x1
00000000005a480c	b.eq	0x5a4824
00000000005a4810	ldr	w10, [x0, #0x6c]
00000000005a4814	add	w9, w9, #0x1
00000000005a4818	udiv	w11, w9, w10
00000000005a481c	msub	w9, w11, w10, w9
00000000005a4820	b	0x5a4828
00000000005a4824	mov	w9, #0x0
00000000005a4828	str	w9, [x5]
00000000005a482c	str	w9, [x0, #0x70]
00000000005a4830	ldr	w1, [x5]
00000000005a4834	mov	x5, x8
00000000005a4838	b	__ZN24algNearestNeighborKDTree23SplitAlongThisDimensionEjjjRNSt3__16vectorIP11algCrdPointNS0_9allocatorIS3_EEEERjRd
```

### `algNearestNeighborKDTree::FindNearestNeighbors(algPoint*, unsigned int, std::__1::vector<algPoint*, std::__1::allocator<algPoint*>>&, std::__1::vector<double, std::__1::allocator<double>>&, bool)`

- **符号原名**：`__ZN24algNearestNeighborKDTree20FindNearestNeighborsEP8algPointjRNSt3__16vectorIS1_NS2_9allocatorIS1_EEEERNS3_IdNS4_IdEEEEb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：8 行

```asm
00000000005a5780	stp	x29, x30, [sp, #-0x10]!
00000000005a5784	mov	x29, sp
00000000005a5788	ldrb	w8, [x0, #0x60]
00000000005a578c	cbz	w8, 0x5a5794
00000000005a5790	bl	__ZN24algNearestNeighborKDTree11BuildKDTreeEv
00000000005a5794	mov	w0, #0x0
00000000005a5798	ldp	x29, x30, [sp], #0x10
00000000005a579c	ret
```

### `algNearestNeighborKDTree::~algNearestNeighborKDTree()`

- **符号原名**：`__ZN24algNearestNeighborKDTreeD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
00000000005a4398	stp	x29, x30, [sp, #-0x10]!
00000000005a439c	mov	x29, sp
00000000005a43a0	bl	__ZN24algNearestNeighborKDTreeD2Ev
00000000005a43a4	ldp	x29, x30, [sp], #0x10
00000000005a43a8	b	0x889280 ; symbol stub for: __ZdlPv
```

### `algNearestNeighborKDTree::RemovePoint(algPoint*)`

- **符号原名**：`__ZN24algNearestNeighborKDTree11RemovePointEP8algPoint`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
00000000005a545c	mov	w8, #0x1
00000000005a5460	strb	w8, [x0, #0x60]
00000000005a5464	ldr	x8, [x0]
00000000005a5468	ldr	x2, [x8, #0x28]
00000000005a546c	br	x2
```

