# 类反汇编规范：`algKDTreeInternalNodeData`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：6

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `algKDTreeInternalNodeData::ExtractPoint(algNearestNeighborKDTree*, cs::csTreeNode<algKDTreeNodeData*>*, algCrdPoint*)` | 2 | Trivial/Inline |
| `algKDTreeInternalNodeData::Dump(unsigned int, std::__1::basic_ostream<char, std::__1::char_traits<char>>&)` | 72 | Complex |
| `algKDTreeInternalNodeData::UpdateNearestNeighbor(algCrdPoint*, algPointParams*, algPoint*&, double&, unsigned int&, bool)` | 36 | Complex |
| `algKDTreeInternalNodeData::~algKDTreeInternalNodeData()` | 1 | Trivial/Inline |
| `algKDTreeInternalNodeData::~algKDTreeInternalNodeData()` | 1 | Trivial/Inline |
| `algKDTreeInternalNodeData::IsLeafNode()` | 2 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `algKDTreeInternalNodeData::Dump(unsigned int, std::__1::basic_ostream<char, std::__1::char_traits<char>>&)`

- **符号原名**：`__ZN25algKDTreeInternalNodeData4DumpEjRNSt3__113basic_ostreamIcNS0_11char_traitsIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：72 行

```asm
00000000005a55d0	stp	x22, x21, [sp, #-0x30]!
00000000005a55d4	stp	x20, x19, [sp, #0x10]
00000000005a55d8	stp	x29, x30, [sp, #0x20]
00000000005a55dc	add	x29, sp, #0x20
00000000005a55e0	mov	x19, x2
00000000005a55e4	mov	x20, x0
00000000005a55e8	cbz	w1, 0x5a5610
00000000005a55ec	mov	x21, x1
00000000005a55f0	adrp	x22, 886 ; 0x91b000
00000000005a55f4	add	x22, x22, #0xbf0 ; literal pool for: "  "
00000000005a55f8	mov	x0, x19
00000000005a55fc	mov	x1, x22
00000000005a5600	mov	w2, #0x2
00000000005a5604	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000005a5608	subs	w21, w21, #0x1
00000000005a560c	b.ne	0x5a55f8
00000000005a5610	adrp	x1, 910 ; 0x933000
00000000005a5614	add	x1, x1, #0xaca ; literal pool for: "splitdim:"
00000000005a5618	mov	x0, x19
00000000005a561c	mov	w2, #0x9
00000000005a5620	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000005a5624	ldr	w1, [x20, #0x8]
00000000005a5628	bl	0x888f8c ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEj
00000000005a562c	adrp	x21, 880 ; 0x915000
00000000005a5630	add	x21, x21, #0x8d3 ; literal pool for: ", "
00000000005a5634	mov	x1, x21
00000000005a5638	mov	w2, #0x2
00000000005a563c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000005a5640	adrp	x1, 910 ; 0x933000
00000000005a5644	add	x1, x1, #0xad4 ; literal pool for: "spilitval:"
00000000005a5648	mov	w2, #0xa
00000000005a564c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000005a5650	ldr	d0, [x20, #0x10]
00000000005a5654	bl	0x888f68 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEd
00000000005a5658	mov	x1, x21
00000000005a565c	mov	w2, #0x2
00000000005a5660	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000005a5664	adrp	x1, 910 ; 0x933000
00000000005a5668	add	x1, x1, #0xadf ; literal pool for: "crds:"
00000000005a566c	mov	w2, #0x5
00000000005a5670	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000005a5674	ldr	x21, [x20, #0x18]
00000000005a5678	cbz	x21, 0x5a56e0
00000000005a567c	ldp	x8, x9, [x21, #0x8]
00000000005a5680	cmp	x9, x8
00000000005a5684	b.eq	0x5a56c0
00000000005a5688	mov	x22, #0x0
00000000005a568c	adrp	x20, 880 ; 0x915000
00000000005a5690	add	x20, x20, #0x6c1 ; literal pool for: " "
00000000005a5694	ldr	d0, [x8, x22, lsl #3]
00000000005a5698	mov	x0, x19
00000000005a569c	bl	0x888f68 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEd
00000000005a56a0	mov	x1, x20
00000000005a56a4	mov	w2, #0x1
00000000005a56a8	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000005a56ac	add	w22, w22, #0x1
00000000005a56b0	ldp	x8, x9, [x21, #0x8]
00000000005a56b4	sub	x9, x9, x8
00000000005a56b8	cmp	x22, x9, asr #3
00000000005a56bc	b.lo	0x5a5694
00000000005a56c0	adrp	x1, 883 ; 0x918000
00000000005a56c4	add	x1, x1, #0xff8 ; literal pool for: "\n"
00000000005a56c8	mov	x0, x19
00000000005a56cc	mov	w2, #0x1
00000000005a56d0	ldp	x29, x30, [sp, #0x20]
00000000005a56d4	ldp	x20, x19, [sp, #0x10]
00000000005a56d8	ldp	x22, x21, [sp], #0x30
00000000005a56dc	b	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000005a56e0	ldp	x29, x30, [sp, #0x20]
00000000005a56e4	ldp	x20, x19, [sp, #0x10]
00000000005a56e8	ldp	x22, x21, [sp], #0x30
00000000005a56ec	ret
```

### `algKDTreeInternalNodeData::UpdateNearestNeighbor(algCrdPoint*, algPointParams*, algPoint*&, double&, unsigned int&, bool)`

- **符号原名**：`__ZN25algKDTreeInternalNodeData21UpdateNearestNeighborEP11algCrdPointP14algPointParamsRP8algPointRdRjb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：36 行

```asm
00000000005a56f0	stp	x22, x21, [sp, #-0x30]!
00000000005a56f4	stp	x20, x19, [sp, #0x10]
00000000005a56f8	stp	x29, x30, [sp, #0x20]
00000000005a56fc	add	x29, sp, #0x20
00000000005a5700	ldr	x22, [x0, #0x18]
00000000005a5704	cbz	x22, 0x5a576c
00000000005a5708	mov	x19, x4
00000000005a570c	mov	x20, x3
00000000005a5710	cmp	x22, x1
00000000005a5714	b.eq	0x5a5758
00000000005a5718	mov	x21, x5
00000000005a571c	ldr	x8, [x1]
00000000005a5720	ldr	x8, [x8, #0x10]
00000000005a5724	mov	x0, x1
00000000005a5728	mov	x1, x22
00000000005a572c	blr	x8
00000000005a5730	ldr	w8, [x21]
00000000005a5734	add	w8, w8, #0x1
00000000005a5738	str	w8, [x21]
00000000005a573c	ldr	d1, [x19]
00000000005a5740	fcmp	d0, d1
00000000005a5744	b.pl	0x5a576c
00000000005a5748	mov	w0, #0x0
00000000005a574c	str	x22, [x20]
00000000005a5750	str	d0, [x19]
00000000005a5754	b	0x5a5770
00000000005a5758	cbz	w6, 0x5a576c
00000000005a575c	str	xzr, [x19]
00000000005a5760	str	x1, [x20]
00000000005a5764	mov	w0, #0x1
00000000005a5768	b	0x5a5770
00000000005a576c	mov	w0, #0x0
00000000005a5770	ldp	x29, x30, [sp, #0x20]
00000000005a5774	ldp	x20, x19, [sp, #0x10]
00000000005a5778	ldp	x22, x21, [sp], #0x30
00000000005a577c	ret
```

