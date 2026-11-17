# 类反汇编规范：`cceNode`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase/CoreChemistry`
- **方法总数**：14

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `cceNode::~cceNode()` | 32 | Medium |
| `cceNode::RemoveNodeEdge(cceNode const*, cceNode const*)` | 81 | Complex |
| `cceNode::Dump(unsigned long, std::__1::basic_ostream<char, std::__1::char_traits<char>>&, bool) const` | 144 | Complex |
| `cceNode::GetInlineAnnotation() const` | 2 | Trivial/Inline |
| `cceNode::SetInlineAnnotation(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 2 | Trivial/Inline |
| `cceNode::GenerateInlineAnnotation(std::__1::basic_ostringstream<char, std::__1::char_traits<char>, std::__1::allocator<char>>&) const` | 138 | Complex |
| `cceNode::~cceNode()` | 1 | Trivial/Inline |
| `cceNode::~cceNode()` | 5 | Medium |
| `cceNode::GetType() const` | 2 | Trivial/Inline |
| `cceNode::GetTypePlusBases() const` | 2 | Trivial/Inline |
| `cceNode::GenerateComplementaryHELMString() const` | 3 | Trivial/Inline |
| `cceNode::GenerateFASTAString(std::__1::basic_ostringstream<char, std::__1::char_traits<char>, std::__1::allocator<char>>&) const` | 1 | Trivial/Inline |
| `cceNode::SetChildDepths()` | 1 | Trivial/Inline |
| `cceNode::~cceNode()` | 31 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `cceNode::Dump(unsigned long, std::__1::basic_ostream<char, std::__1::char_traits<char>>&, bool) const`

- **符号原名**：`__ZNK7cceNode4DumpEmRNSt3__113basic_ostreamIcNS0_11char_traitsIcEEEEb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：144 行

```asm
00000000000c5504	sub	sp, sp, #0x70
00000000000c5508	stp	x26, x25, [sp, #0x20]
00000000000c550c	stp	x24, x23, [sp, #0x30]
00000000000c5510	stp	x22, x21, [sp, #0x40]
00000000000c5514	stp	x20, x19, [sp, #0x50]
00000000000c5518	stp	x29, x30, [sp, #0x60]
00000000000c551c	add	x29, sp, #0x60
00000000000c5520	mov	x22, x3
00000000000c5524	mov	x19, x2
00000000000c5528	mov	x21, x1
00000000000c552c	mov	x20, x0
00000000000c5530	add	x23, sp, #0x8
00000000000c5534	add	x0, sp, #0x8
00000000000c5538	mov	w2, #0x20
00000000000c553c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006Emc
00000000000c5540	ldrb	w8, [sp, #0x1f]
00000000000c5544	sxtb	w9, w8
00000000000c5548	ldp	x10, x11, [sp, #0x8]
00000000000c554c	cmp	w9, #0x0
00000000000c5550	csel	x1, x10, x23, lt
00000000000c5554	csel	x2, x11, x8, lt
00000000000c5558	mov	x0, x19
00000000000c555c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000000c5560	adrp	x1, 2131 ; 0x918000
00000000000c5564	add	x1, x1, #0xff1 ; literal pool for: "Node: "
00000000000c5568	mov	w2, #0x6
00000000000c556c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000000c5570	mov	x8, x20
00000000000c5574	ldr	x9, [x8, #0x8]!
00000000000c5578	ldrb	w10, [x8, #0x17]
00000000000c557c	sxtb	w11, w10
00000000000c5580	ldr	x12, [x8, #0x8]
00000000000c5584	cmp	w11, #0x0
00000000000c5588	csel	x1, x9, x8, lt
00000000000c558c	csel	x2, x12, x10, lt
00000000000c5590	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000000c5594	tbnz	w22, #0x0, 0xc56e4
00000000000c5598	ldrb	w8, [sp, #0x1f]
00000000000c559c	sxtb	w9, w8
00000000000c55a0	ldp	x10, x11, [sp, #0x8]
00000000000c55a4	cmp	w9, #0x0
00000000000c55a8	add	x9, sp, #0x8
00000000000c55ac	csel	x1, x10, x9, lt
00000000000c55b0	csel	x2, x11, x8, lt
00000000000c55b4	mov	x0, x19
00000000000c55b8	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000000c55bc	adrp	x1, 2131 ; 0x918000
00000000000c55c0	add	x1, x1, #0xff8 ; literal pool for: "\n"
00000000000c55c4	mov	w2, #0x1
00000000000c55c8	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000000c55cc	ldrb	w8, [sp, #0x1f]
00000000000c55d0	sxtb	w9, w8
00000000000c55d4	ldp	x10, x11, [sp, #0x8]
00000000000c55d8	cmp	w9, #0x0
00000000000c55dc	add	x9, sp, #0x8
00000000000c55e0	csel	x1, x10, x9, lt
00000000000c55e4	csel	x2, x11, x8, lt
00000000000c55e8	mov	x0, x19
00000000000c55ec	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000000c55f0	adrp	x1, 2131 ; 0x918000
00000000000c55f4	add	x1, x1, #0xffa ; literal pool for: "depth: "
00000000000c55f8	mov	w2, #0x7
00000000000c55fc	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000000c5600	ldr	x1, [x20, #0x60]
00000000000c5604	bl	0x888fa4 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEm
00000000000c5608	adrp	x1, 2131 ; 0x918000
00000000000c560c	add	x1, x1, #0xff8 ; literal pool for: "\n"
00000000000c5610	mov	w2, #0x1
00000000000c5614	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000000c5618	mov	x22, x20
00000000000c561c	ldp	x8, x9, [x22, #0x48]!
00000000000c5620	subs	x23, x9, x8
00000000000c5624	b.eq	0xc56d0
00000000000c5628	ldrb	w8, [sp, #0x1f]
00000000000c562c	sxtb	w9, w8
00000000000c5630	ldp	x10, x11, [sp, #0x8]
00000000000c5634	cmp	w9, #0x0
00000000000c5638	add	x9, sp, #0x8
00000000000c563c	csel	x1, x10, x9, lt
00000000000c5640	csel	x2, x11, x8, lt
00000000000c5644	mov	x0, x19
00000000000c5648	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000000c564c	adrp	x1, 2132 ; 0x919000
00000000000c5650	add	x1, x1, #0x2 ; literal pool for: "Node Edges:"
00000000000c5654	mov	w2, #0xb
00000000000c5658	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000000c565c	adrp	x1, 2131 ; 0x918000
00000000000c5660	add	x1, x1, #0xff8 ; literal pool for: "\n"
00000000000c5664	mov	w2, #0x1
00000000000c5668	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000000c566c	mov	x25, #0x0
00000000000c5670	asr	x8, x23, #3
00000000000c5674	add	x23, x21, #0x3
00000000000c5678	cmp	x8, #0x1
00000000000c567c	csinc	x26, x8, xzr, hi
00000000000c5680	adrp	x24, 2131 ; 0x918000
00000000000c5684	add	x24, x24, #0xff8 ; literal pool for: "\n"
00000000000c5688	ldp	x8, x9, [x20, #0x48]
00000000000c568c	sub	x9, x9, x8
00000000000c5690	cmp	x25, x9, asr #3
00000000000c5694	b.hs	0xc5710
00000000000c5698	ldr	x0, [x8, x25, lsl #3]
00000000000c569c	ldr	x8, [x0]
00000000000c56a0	ldr	x8, [x8, #0x20]
00000000000c56a4	mov	x1, x23
00000000000c56a8	mov	x2, x19
00000000000c56ac	mov	w3, #0x0
00000000000c56b0	blr	x8
00000000000c56b4	mov	x0, x19
00000000000c56b8	mov	x1, x24
00000000000c56bc	mov	w2, #0x1
00000000000c56c0	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000000c56c4	add	x25, x25, #0x1
00000000000c56c8	cmp	x26, x25
00000000000c56cc	b.ne	0xc5688
00000000000c56d0	add	x1, x21, #0x1
00000000000c56d4	mov	x0, x20
00000000000c56d8	mov	x2, x19
00000000000c56dc	mov	w3, #0x0
00000000000c56e0	bl	__ZNK9cceObject4DumpEmRNSt3__113basic_ostreamIcNS0_11char_traitsIcEEEEb
00000000000c56e4	ldrsb	w8, [sp, #0x1f]
00000000000c56e8	tbz	w8, #0x1f, 0xc56f4
00000000000c56ec	ldr	x0, [sp, #0x8]
00000000000c56f0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000c56f4	ldp	x29, x30, [sp, #0x60]
00000000000c56f8	ldp	x20, x19, [sp, #0x50]
00000000000c56fc	ldp	x22, x21, [sp, #0x40]
00000000000c5700	ldp	x24, x23, [sp, #0x30]
00000000000c5704	ldp	x26, x25, [sp, #0x20]
00000000000c5708	add	sp, sp, #0x70
00000000000c570c	ret
00000000000c5710	mov	x0, x22
00000000000c5714	bl	__ZNKSt3__16vectorIP7cceEdgeNS_9allocatorIS2_EEE20__throw_out_of_rangeB8ue170006Ev
00000000000c5718	brk	#0x1
00000000000c571c	b	0xc5728
00000000000c5720	b	0xc5728
00000000000c5724	b	0xc5728
00000000000c5728	mov	x19, x0
00000000000c572c	ldrsb	w8, [sp, #0x1f]
00000000000c5730	tbz	w8, #0x1f, 0xc573c
00000000000c5734	ldr	x0, [sp, #0x8]
00000000000c5738	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000c573c	mov	x0, x19
00000000000c5740	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cceNode::GenerateInlineAnnotation(std::__1::basic_ostringstream<char, std::__1::char_traits<char>, std::__1::allocator<char>>&) const`

- **符号原名**：`__ZNK7cceNode24GenerateInlineAnnotationERNSt3__119basic_ostringstreamIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：138 行

```asm
00000000000c5754	sub	sp, sp, #0x90
00000000000c5758	stp	x20, x19, [sp, #0x70]
00000000000c575c	stp	x29, x30, [sp, #0x80]
00000000000c5760	add	x29, sp, #0x80
00000000000c5764	mov	x19, x1
00000000000c5768	mov	x20, x0
00000000000c576c	ldr	x8, [x0]
00000000000c5770	ldr	x8, [x8, #0x30]
00000000000c5774	blr	x8
00000000000c5778	ldrb	w8, [x0, #0x17]
00000000000c577c	sxtb	w9, w8
00000000000c5780	ldr	x10, [x0, #0x8]
00000000000c5784	cmp	w9, #0x0
00000000000c5788	csel	x8, x10, x8, lt
00000000000c578c	cbz	x8, 0xc593c
00000000000c5790	ldr	x8, [x20]
00000000000c5794	ldr	x8, [x8, #0x30]
00000000000c5798	mov	x0, x20
00000000000c579c	blr	x8
00000000000c57a0	ldrsb	w8, [x0, #0x17]
00000000000c57a4	cmp	w8, #0x0
00000000000c57a8	ldp	x1, x2, [x0]
00000000000c57ac	csel	x9, x1, x0, lt
00000000000c57b0	and	x10, x8, #0xff
00000000000c57b4	csel	x10, x2, x10, lt
00000000000c57b8	cbz	x10, 0xc57d8
00000000000c57bc	mov	x11, x9
00000000000c57c0	ldrb	w12, [x11], #0x1
00000000000c57c4	cmp	w12, #0x5c
00000000000c57c8	b.eq	0xc57f0
00000000000c57cc	add	x9, x9, #0x1
00000000000c57d0	subs	x10, x10, #0x1
00000000000c57d4	b.ne	0xc57c0
00000000000c57d8	tbnz	w8, #0x1f, 0xc5830
00000000000c57dc	ldr	q0, [x0]
00000000000c57e0	ldr	x8, [x0, #0x10]
00000000000c57e4	str	x8, [sp, #0x30]
00000000000c57e8	str	q0, [sp, #0x20]
00000000000c57ec	b	0xc5838
00000000000c57f0	add	x8, x9, #0x1
00000000000c57f4	stp	x9, x8, [sp, #0x38]
00000000000c57f8	adrp	x2, 2132 ; 0x919000
00000000000c57fc	add	x2, x2, #0x10 ; literal pool for: "\\\\"
00000000000c5800	add	x3, x2, #0x2
00000000000c5804	stp	x2, x3, [x29, #-0x20]
00000000000c5808	adrp	x8, 2132 ; 0x919000
00000000000c580c	add	x8, x8, #0xe ; literal pool for: "\\"
00000000000c5810	add	x9, x8, #0x1
00000000000c5814	stp	x8, x9, [x29, #-0x38]
00000000000c5818	add	x8, sp, #0x20
00000000000c581c	sub	x1, x29, #0x38
00000000000c5820	add	x4, sp, #0x38
00000000000c5824	sub	x5, x29, #0x20
00000000000c5828	bl	__ZN5boost9algorithm6detail26find_format_all_copy_impl2INSt3__112basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEENS1_13first_finderFIPKcNS0_8is_equalEEENS1_13const_formatFINS_14iterator_rangeISC_EEEENSG_INS3_11__wrap_iterISC_EEEESH_EET_RKSM_T0_T1_RKT2_RKT3_
00000000000c582c	b	0xc5838
00000000000c5830	add	x0, sp, #0x20
00000000000c5834	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000000c5838	ldrsb	w8, [sp, #0x37]
00000000000c583c	cmp	w8, #0x0
00000000000c5840	add	x9, sp, #0x20
00000000000c5844	ldp	x1, x2, [sp, #0x20]
00000000000c5848	csel	x9, x1, x9, lt
00000000000c584c	and	x10, x8, #0xff
00000000000c5850	csel	x10, x2, x10, lt
00000000000c5854	cbz	x10, 0xc5874
00000000000c5858	mov	x11, x9
00000000000c585c	ldrb	w12, [x11], #0x1
00000000000c5860	cmp	w12, #0x22
00000000000c5864	b.eq	0xc588c
00000000000c5868	add	x9, x9, #0x1
00000000000c586c	subs	x10, x10, #0x1
00000000000c5870	b.ne	0xc585c
00000000000c5874	tbnz	w8, #0x1f, 0xc58d0
00000000000c5878	ldr	q0, [sp, #0x20]
00000000000c587c	str	q0, [sp]
00000000000c5880	ldr	x8, [sp, #0x30]
00000000000c5884	str	x8, [sp, #0x10]
00000000000c5888	b	0xc58d8
00000000000c588c	add	x8, x9, #0x1
00000000000c5890	stp	x9, x8, [sp, #0x38]
00000000000c5894	adrp	x2, 2132 ; 0x919000
00000000000c5898	add	x2, x2, #0x13 ; literal pool for: "\\\""
00000000000c589c	add	x3, x2, #0x2
00000000000c58a0	stp	x2, x3, [x29, #-0x20]
00000000000c58a4	adrp	x8, 2128 ; 0x915000
00000000000c58a8	add	x8, x8, #0x2e4 ; literal pool for: "\""
00000000000c58ac	add	x9, x8, #0x1
00000000000c58b0	stp	x8, x9, [x29, #-0x38]
00000000000c58b4	mov	x8, sp
00000000000c58b8	add	x0, sp, #0x20
00000000000c58bc	sub	x1, x29, #0x38
00000000000c58c0	add	x4, sp, #0x38
00000000000c58c4	sub	x5, x29, #0x20
00000000000c58c8	bl	__ZN5boost9algorithm6detail26find_format_all_copy_impl2INSt3__112basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEENS1_13first_finderFIPKcNS0_8is_equalEEENS1_13const_formatFINS_14iterator_rangeISC_EEEENSG_INS3_11__wrap_iterISC_EEEESH_EET_RKSM_T0_T1_RKT2_RKT3_
00000000000c58cc	b	0xc58d8
00000000000c58d0	mov	x0, sp
00000000000c58d4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000000c58d8	ldrsb	w8, [sp, #0x37]
00000000000c58dc	tbz	w8, #0x1f, 0xc58e8
00000000000c58e0	ldr	x0, [sp, #0x20]
00000000000c58e4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000c58e8	adrp	x1, 2128 ; 0x915000
00000000000c58ec	add	x1, x1, #0x2e4 ; literal pool for: "\""
00000000000c58f0	mov	x0, x19
00000000000c58f4	mov	w2, #0x1
00000000000c58f8	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000000c58fc	ldrb	w8, [sp, #0x17]
00000000000c5900	sxtb	w9, w8
00000000000c5904	ldp	x10, x11, [sp]
00000000000c5908	cmp	w9, #0x0
00000000000c590c	mov	x9, sp
00000000000c5910	csel	x1, x10, x9, lt
00000000000c5914	csel	x2, x11, x8, lt
00000000000c5918	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000000c591c	adrp	x1, 2128 ; 0x915000
00000000000c5920	add	x1, x1, #0x2e4 ; literal pool for: "\""
00000000000c5924	mov	w2, #0x1
00000000000c5928	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000000c592c	ldrsb	w8, [sp, #0x17]
00000000000c5930	tbz	w8, #0x1f, 0xc593c
00000000000c5934	ldr	x0, [sp]
00000000000c5938	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000c593c	ldp	x29, x30, [sp, #0x80]
00000000000c5940	ldp	x20, x19, [sp, #0x70]
00000000000c5944	add	sp, sp, #0x90
00000000000c5948	ret
00000000000c594c	mov	x19, x0
00000000000c5950	ldrsb	w8, [sp, #0x37]
00000000000c5954	tbz	w8, #0x1f, 0xc5974
00000000000c5958	ldr	x0, [sp, #0x20]
00000000000c595c	b	0xc5970
00000000000c5960	mov	x19, x0
00000000000c5964	ldrsb	w8, [sp, #0x17]
00000000000c5968	tbz	w8, #0x1f, 0xc5974
00000000000c596c	ldr	x0, [sp]
00000000000c5970	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000c5974	mov	x0, x19
00000000000c5978	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cceNode::RemoveNodeEdge(cceNode const*, cceNode const*)`

- **符号原名**：`__ZN7cceNode14RemoveNodeEdgeEPKS_S1_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：81 行

```asm
00000000000c53c0	sub	sp, sp, #0x70
00000000000c53c4	stp	x28, x27, [sp, #0x10]
00000000000c53c8	stp	x26, x25, [sp, #0x20]
00000000000c53cc	stp	x24, x23, [sp, #0x30]
00000000000c53d0	stp	x22, x21, [sp, #0x40]
00000000000c53d4	stp	x20, x19, [sp, #0x50]
00000000000c53d8	stp	x29, x30, [sp, #0x60]
00000000000c53dc	add	x29, sp, #0x60
00000000000c53e0	mov	x10, x0
00000000000c53e4	ldp	x20, x8, [x10, #0x48]!
00000000000c53e8	subs	x9, x8, x20
00000000000c53ec	b.eq	0xc54d0
00000000000c53f0	mov	x19, x2
00000000000c53f4	mov	x21, x1
00000000000c53f8	mov	x22, x0
00000000000c53fc	str	x10, [sp, #0x8]
00000000000c5400	mov	x26, #0x0
00000000000c5404	mov	x27, #0x0
00000000000c5408	mov	w25, #0x0
00000000000c540c	asr	x9, x9, #3
00000000000c5410	mov	x28, #-0x8
00000000000c5414	cmp	x9, x27
00000000000c5418	b.ls	0xc54fc
00000000000c541c	add	x0, x20, x26
00000000000c5420	ldr	x23, [x0]
00000000000c5424	ldr	x9, [x23, #0x28]
00000000000c5428	cmp	x9, x21
00000000000c542c	b.ne	0xc543c
00000000000c5430	ldr	x10, [x23, #0x30]
00000000000c5434	cmp	x10, x19
00000000000c5438	b.eq	0xc5450
00000000000c543c	cmp	x9, x19
00000000000c5440	b.ne	0xc54b0
00000000000c5444	ldr	x9, [x23, #0x30]
00000000000c5448	cmp	x9, x21
00000000000c544c	b.ne	0xc54b0
00000000000c5450	add	x9, x20, x26
00000000000c5454	add	x9, x9, #0x8
00000000000c5458	sub	x10, x8, x20
00000000000c545c	add	x24, x28, x10
00000000000c5460	cmp	x9, x8
00000000000c5464	b.eq	0xc5478
00000000000c5468	add	x8, x20, x27, lsl #3
00000000000c546c	add	x1, x8, #0x8
00000000000c5470	mov	x2, x24
00000000000c5474	bl	0x889694 ; symbol stub for: _memmove
00000000000c5478	and	x8, x24, #0xfffffffffffffff8
00000000000c547c	add	x8, x26, x8
00000000000c5480	add	x8, x20, x8
00000000000c5484	str	x8, [x22, #0x50]
00000000000c5488	ldr	x8, [x23, #0x20]
00000000000c548c	cmp	x8, x22
00000000000c5490	b.ne	0xc5498
00000000000c5494	str	xzr, [x23, #0x20]
00000000000c5498	ldr	x8, [x23]
00000000000c549c	ldr	x8, [x8, #0x8]
00000000000c54a0	mov	x0, x23
00000000000c54a4	blr	x8
00000000000c54a8	add	w25, w25, #0x1
00000000000c54ac	ldp	x20, x8, [x22, #0x48]
00000000000c54b0	add	x27, x27, #0x1
00000000000c54b4	sub	x10, x8, x20
00000000000c54b8	asr	x9, x10, #3
00000000000c54bc	add	x26, x26, #0x8
00000000000c54c0	sub	x28, x28, #0x8
00000000000c54c4	cmp	x27, x10, asr #3
00000000000c54c8	b.ne	0xc5414
00000000000c54cc	b	0xc54d4
00000000000c54d0	mov	w25, #0x0
00000000000c54d4	cmp	w25, #0x0
00000000000c54d8	cset	w0, gt
00000000000c54dc	ldp	x29, x30, [sp, #0x60]
00000000000c54e0	ldp	x20, x19, [sp, #0x50]
00000000000c54e4	ldp	x22, x21, [sp, #0x40]
00000000000c54e8	ldp	x24, x23, [sp, #0x30]
00000000000c54ec	ldp	x26, x25, [sp, #0x20]
00000000000c54f0	ldp	x28, x27, [sp, #0x10]
00000000000c54f4	add	sp, sp, #0x70
00000000000c54f8	ret
00000000000c54fc	ldr	x0, [sp, #0x8]
00000000000c5500	bl	__ZNKSt3__16vectorIP7cceEdgeNS_9allocatorIS2_EEE20__throw_out_of_rangeB8ue170006Ev
```

### `cceNode::~cceNode()`

- **符号原名**：`__ZN7cceNodeD2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：32 行

```asm
000000000003f7c0	stp	x20, x19, [sp, #-0x20]!
000000000003f7c4	stp	x29, x30, [sp, #0x10]
000000000003f7c8	add	x29, sp, #0x10
000000000003f7cc	mov	x19, x0
000000000003f7d0	adrp	x8, 1595 ; 0x67a000
000000000003f7d4	ldr	x8, [x8, #0xa58] ; literal pool symbol address: __ZTV7cceNode
000000000003f7d8	add	x8, x8, #0x10
000000000003f7dc	str	x8, [x0]
000000000003f7e0	adrp	x8, 1598 ; 0x67d000
000000000003f7e4	add	x8, x8, #0xc8
000000000003f7e8	add	x8, x8, #0x10
000000000003f7ec	str	x8, [x0, #0x40]
000000000003f7f0	ldr	x0, [x0, #0x48]
000000000003f7f4	cbz	x0, 0x3f800
000000000003f7f8	str	x0, [x19, #0x50]
000000000003f7fc	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000003f800	ldrsb	w8, [x19, #0x3f]
000000000003f804	tbz	w8, #0x1f, 0x3f810
000000000003f808	ldr	x0, [x19, #0x28]
000000000003f80c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000003f810	adrp	x8, 1595 ; 0x67a000
000000000003f814	ldr	x8, [x8, #0xa70] ; literal pool symbol address: __ZTV9cceObject
000000000003f818	add	x8, x8, #0x10
000000000003f81c	str	x8, [x19]
000000000003f820	ldrsb	w8, [x19, #0x1f]
000000000003f824	tbz	w8, #0x1f, 0x3f830
000000000003f828	ldr	x0, [x19, #0x8]
000000000003f82c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000003f830	mov	x0, x19
000000000003f834	ldp	x29, x30, [sp, #0x10]
000000000003f838	ldp	x20, x19, [sp], #0x20
000000000003f83c	ret
```

### `cceNode::~cceNode()`

- **符号原名**：`__ZN7cceNodeD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：31 行

```asm
00000000000c6228	stp	x20, x19, [sp, #-0x20]!
00000000000c622c	stp	x29, x30, [sp, #0x10]
00000000000c6230	add	x29, sp, #0x10
00000000000c6234	mov	x19, x0
00000000000c6238	adrp	x8, 2296 ; 0x9be000
00000000000c623c	add	x8, x8, #0xd08
00000000000c6240	str	x8, [x0]
00000000000c6244	adrp	x8, 2296 ; 0x9be000
00000000000c6248	add	x8, x8, #0xd78
00000000000c624c	add	x8, x8, #0x10
00000000000c6250	str	x8, [x0, #0x40]
00000000000c6254	ldr	x0, [x0, #0x48]
00000000000c6258	cbz	x0, 0xc6264
00000000000c625c	str	x0, [x19, #0x50]
00000000000c6260	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000c6264	ldrsb	w8, [x19, #0x3f]
00000000000c6268	tbz	w8, #0x1f, 0xc6274
00000000000c626c	ldr	x0, [x19, #0x28]
00000000000c6270	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000c6274	adrp	x8, 2296 ; 0x9be000
00000000000c6278	add	x8, x8, #0x38
00000000000c627c	add	x8, x8, #0x10
00000000000c6280	str	x8, [x19]
00000000000c6284	ldrsb	w8, [x19, #0x1f]
00000000000c6288	tbz	w8, #0x1f, 0xc6294
00000000000c628c	ldr	x0, [x19, #0x8]
00000000000c6290	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000c6294	mov	x0, x19
00000000000c6298	ldp	x29, x30, [sp, #0x10]
00000000000c629c	ldp	x20, x19, [sp], #0x20
00000000000c62a0	ret
```

### `cceNode::~cceNode()`

- **符号原名**：`__ZN7cceNodeD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
00000000000c5980	stp	x29, x30, [sp, #-0x10]!
00000000000c5984	mov	x29, sp
00000000000c5988	bl	__ZN7cceNodeD2Ev
00000000000c598c	ldp	x29, x30, [sp], #0x10
00000000000c5990	b	0x889280 ; symbol stub for: __ZdlPv
```

