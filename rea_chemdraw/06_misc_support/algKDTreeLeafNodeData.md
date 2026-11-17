# 类反汇编规范：`algKDTreeLeafNodeData`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：6

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `algKDTreeLeafNodeData::ExtractPoint(algNearestNeighborKDTree*, cs::csTreeNode<algKDTreeNodeData*>*, algCrdPoint*)` | 26 | Medium |
| `algKDTreeLeafNodeData::Dump(unsigned int, std::__1::basic_ostream<char, std::__1::char_traits<char>>&)` | 36 | Complex |
| `algKDTreeLeafNodeData::UpdateNearestNeighbor(algCrdPoint*, algPointParams*, algPoint*&, double&, unsigned int&, bool)` | 52 | Complex |
| `algKDTreeLeafNodeData::~algKDTreeLeafNodeData()` | 15 | Medium |
| `algKDTreeLeafNodeData::~algKDTreeLeafNodeData()` | 15 | Medium |
| `algKDTreeLeafNodeData::IsLeafNode()` | 2 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `algKDTreeLeafNodeData::UpdateNearestNeighbor(algCrdPoint*, algPointParams*, algPoint*&, double&, unsigned int&, bool)`

- **符号原名**：`__ZN21algKDTreeLeafNodeData21UpdateNearestNeighborEP11algCrdPointP14algPointParamsRP8algPointRdRjb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：52 行

```asm
00000000005a5500	stp	x28, x27, [sp, #-0x60]!
00000000005a5504	stp	x26, x25, [sp, #0x10]
00000000005a5508	stp	x24, x23, [sp, #0x20]
00000000005a550c	stp	x22, x21, [sp, #0x30]
00000000005a5510	stp	x20, x19, [sp, #0x40]
00000000005a5514	stp	x29, x30, [sp, #0x50]
00000000005a5518	add	x29, sp, #0x50
00000000005a551c	ldp	x27, x8, [x0, #0x8]
00000000005a5520	cmp	x27, x8
00000000005a5524	b.eq	0x5a55a0
00000000005a5528	mov	x21, x6
00000000005a552c	mov	x22, x5
00000000005a5530	mov	x20, x4
00000000005a5534	mov	x19, x3
00000000005a5538	mov	x24, x2
00000000005a553c	mov	x23, x1
00000000005a5540	mov	x25, x0
00000000005a5544	ldr	x26, [x27]
00000000005a5548	cmp	x26, x23
00000000005a554c	b.eq	0x5a558c
00000000005a5550	ldr	x8, [x23]
00000000005a5554	ldr	x8, [x8, #0x10]
00000000005a5558	mov	x0, x23
00000000005a555c	mov	x1, x26
00000000005a5560	mov	x2, x24
00000000005a5564	blr	x8
00000000005a5568	ldr	w8, [x22]
00000000005a556c	add	w8, w8, #0x1
00000000005a5570	str	w8, [x22]
00000000005a5574	ldr	d1, [x20]
00000000005a5578	fcmp	d0, d1
00000000005a557c	b.pl	0x5a5590
00000000005a5580	str	x26, [x19]
00000000005a5584	str	d0, [x20]
00000000005a5588	b	0x5a5590
00000000005a558c	tbnz	w21, #0x0, 0x5a55c0
00000000005a5590	add	x27, x27, #0x8
00000000005a5594	ldr	x8, [x25, #0x10]
00000000005a5598	cmp	x27, x8
00000000005a559c	b.ne	0x5a5544
00000000005a55a0	mov	w0, #0x0
00000000005a55a4	ldp	x29, x30, [sp, #0x50]
00000000005a55a8	ldp	x20, x19, [sp, #0x40]
00000000005a55ac	ldp	x22, x21, [sp, #0x30]
00000000005a55b0	ldp	x24, x23, [sp, #0x20]
00000000005a55b4	ldp	x26, x25, [sp, #0x10]
00000000005a55b8	ldp	x28, x27, [sp], #0x60
00000000005a55bc	ret
00000000005a55c0	str	xzr, [x20]
00000000005a55c4	str	x23, [x19]
00000000005a55c8	mov	w0, #0x1
00000000005a55cc	b	0x5a55a4
```

### `algKDTreeLeafNodeData::Dump(unsigned int, std::__1::basic_ostream<char, std::__1::char_traits<char>>&)`

- **符号原名**：`__ZN21algKDTreeLeafNodeData4DumpEjRNSt3__113basic_ostreamIcNS0_11char_traitsIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：36 行

```asm
00000000005a5470	stp	x22, x21, [sp, #-0x30]!
00000000005a5474	stp	x20, x19, [sp, #0x10]
00000000005a5478	stp	x29, x30, [sp, #0x20]
00000000005a547c	add	x29, sp, #0x20
00000000005a5480	mov	x20, x2
00000000005a5484	mov	x19, x0
00000000005a5488	cbz	w1, 0x5a54b0
00000000005a548c	mov	x21, x1
00000000005a5490	adrp	x22, 886 ; 0x91b000
00000000005a5494	add	x22, x22, #0xbf0 ; literal pool for: "  "
00000000005a5498	mov	x0, x20
00000000005a549c	mov	x1, x22
00000000005a54a0	mov	w2, #0x2
00000000005a54a4	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000005a54a8	subs	w21, w21, #0x1
00000000005a54ac	b.ne	0x5a5498
00000000005a54b0	adrp	x1, 910 ; 0x933000
00000000005a54b4	add	x1, x1, #0xac1 ; literal pool for: "nconpts:"
00000000005a54b8	mov	x0, x20
00000000005a54bc	mov	w2, #0x8
00000000005a54c0	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000005a54c4	ldp	x9, x8, [x19, #0x8]
00000000005a54c8	sub	x8, x8, x9
00000000005a54cc	asr	x1, x8, #3
00000000005a54d0	bl	0x888fa4 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEm
00000000005a54d4	adrp	x1, 880 ; 0x915000
00000000005a54d8	add	x1, x1, #0x8d3 ; literal pool for: ", "
00000000005a54dc	mov	w2, #0x2
00000000005a54e0	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000005a54e4	adrp	x1, 883 ; 0x918000
00000000005a54e8	add	x1, x1, #0xff8 ; literal pool for: "\n"
00000000005a54ec	mov	w2, #0x1
00000000005a54f0	ldp	x29, x30, [sp, #0x20]
00000000005a54f4	ldp	x20, x19, [sp, #0x10]
00000000005a54f8	ldp	x22, x21, [sp], #0x30
00000000005a54fc	b	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
```

### `algKDTreeLeafNodeData::ExtractPoint(algNearestNeighborKDTree*, cs::csTreeNode<algKDTreeNodeData*>*, algCrdPoint*)`

- **符号原名**：`__ZN21algKDTreeLeafNodeData12ExtractPointEP24algNearestNeighborKDTreePN2cs10csTreeNodeIP17algKDTreeNodeDataEEP11algCrdPoint`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：26 行

```asm
00000000005a5274	ldp	x8, x9, [x0, #0x8]
00000000005a5278	subs	x11, x9, x8
00000000005a527c	b.eq	0x5a52d0
00000000005a5280	mov	x10, #0x0
00000000005a5284	asr	x11, x11, #3
00000000005a5288	cmp	x11, #0x1
00000000005a528c	csinc	x12, x11, xzr, hi
00000000005a5290	ldr	x13, [x8, x10, lsl #3]
00000000005a5294	cmp	x13, x3
00000000005a5298	b.eq	0x5a52ac
00000000005a529c	add	x10, x10, #0x1
00000000005a52a0	cmp	x12, x10
00000000005a52a4	b.ne	0x5a5290
00000000005a52a8	b	0x5a52c4
00000000005a52ac	add	x9, x8, x11, lsl #3
00000000005a52b0	ldur	x9, [x9, #-0x8]
00000000005a52b4	str	x9, [x8, x10, lsl #3]
00000000005a52b8	ldp	x8, x9, [x0, #0x8]
00000000005a52bc	sub	x9, x9, #0x8
00000000005a52c0	str	x9, [x0, #0x10]
00000000005a52c4	cmp	x9, x8
00000000005a52c8	b.eq	0x5a52d0
00000000005a52cc	ret
00000000005a52d0	mov	x0, x1
00000000005a52d4	mov	x1, x2
00000000005a52d8	b	__ZN24algNearestNeighborKDTree26RemoveLeafNodeAndRebalanceEPN2cs10csTreeNodeIP17algKDTreeNodeDataEE
```

### `algKDTreeLeafNodeData::~algKDTreeLeafNodeData()`

- **符号原名**：`__ZN21algKDTreeLeafNodeDataD1Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：15 行

```asm
00000000005a8c44	stp	x20, x19, [sp, #-0x20]!
00000000005a8c48	stp	x29, x30, [sp, #0x10]
00000000005a8c4c	add	x29, sp, #0x10
00000000005a8c50	mov	x19, x0
00000000005a8c54	adrp	x8, 1060 ; 0x9cc000
00000000005a8c58	add	x8, x8, #0xc20
00000000005a8c5c	str	x8, [x0]
00000000005a8c60	ldr	x0, [x0, #0x8]
00000000005a8c64	cbz	x0, 0x5a8c70
00000000005a8c68	str	x0, [x19, #0x10]
00000000005a8c6c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005a8c70	mov	x0, x19
00000000005a8c74	ldp	x29, x30, [sp, #0x10]
00000000005a8c78	ldp	x20, x19, [sp], #0x20
00000000005a8c7c	ret
```

### `algKDTreeLeafNodeData::~algKDTreeLeafNodeData()`

- **符号原名**：`__ZN21algKDTreeLeafNodeDataD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：15 行

```asm
00000000005a8c80	stp	x20, x19, [sp, #-0x20]!
00000000005a8c84	stp	x29, x30, [sp, #0x10]
00000000005a8c88	add	x29, sp, #0x10
00000000005a8c8c	mov	x19, x0
00000000005a8c90	adrp	x8, 1060 ; 0x9cc000
00000000005a8c94	add	x8, x8, #0xc20
00000000005a8c98	str	x8, [x0]
00000000005a8c9c	ldr	x0, [x0, #0x8]
00000000005a8ca0	cbz	x0, 0x5a8cac
00000000005a8ca4	str	x0, [x19, #0x10]
00000000005a8ca8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005a8cac	mov	x0, x19
00000000005a8cb0	ldp	x29, x30, [sp, #0x10]
00000000005a8cb4	ldp	x20, x19, [sp], #0x20
00000000005a8cb8	b	0x889280 ; symbol stub for: __ZdlPv
```

