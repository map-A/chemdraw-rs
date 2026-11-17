# 类反汇编规范：`cceGraph`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：6

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `cceGraph::Dump(unsigned long, std::__1::basic_ostream<char, std::__1::char_traits<char>>&, bool) const` | 119 | Complex |
| `cceGraph::GenerateComplementaryHELMString() const` | 69 | Complex |
| `cceGraph::~cceGraph()` | 17 | Medium |
| `cceGraph::~cceGraph()` | 18 | Medium |
| `cceGraph::GetType() const` | 2 | Trivial/Inline |
| `cceGraph::GetTypePlusBases() const` | 3 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `cceGraph::Dump(unsigned long, std::__1::basic_ostream<char, std::__1::char_traits<char>>&, bool) const`

- **符号原名**：`__ZNK8cceGraph4DumpEmRNSt3__113basic_ostreamIcNS0_11char_traitsIcEEEEb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：119 行

```asm
00000000006bfd3c	sub	sp, sp, #0x70
00000000006bfd40	stp	x26, x25, [sp, #0x20]
00000000006bfd44	stp	x24, x23, [sp, #0x30]
00000000006bfd48	stp	x22, x21, [sp, #0x40]
00000000006bfd4c	stp	x20, x19, [sp, #0x50]
00000000006bfd50	stp	x29, x30, [sp, #0x60]
00000000006bfd54	add	x29, sp, #0x60
00000000006bfd58	mov	x22, x3
00000000006bfd5c	mov	x19, x2
00000000006bfd60	mov	x21, x1
00000000006bfd64	mov	x20, x0
00000000006bfd68	add	x23, sp, #0x8
00000000006bfd6c	add	x0, sp, #0x8
00000000006bfd70	mov	w2, #0x20
00000000006bfd74	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006Emc
00000000006bfd78	ldrb	w8, [sp, #0x1f]
00000000006bfd7c	sxtb	w9, w8
00000000006bfd80	ldp	x10, x11, [sp, #0x8]
00000000006bfd84	cmp	w9, #0x0
00000000006bfd88	csel	x1, x10, x23, lt
00000000006bfd8c	csel	x2, x11, x8, lt
00000000006bfd90	mov	x0, x19
00000000006bfd94	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000006bfd98	adrp	x1, 637 ; 0x93c000
00000000006bfd9c	add	x1, x1, #0xcad ; literal pool for: "Graph: "
00000000006bfda0	mov	w2, #0x7
00000000006bfda4	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000006bfda8	mov	x8, x20
00000000006bfdac	ldr	x9, [x8, #0x8]!
00000000006bfdb0	ldrb	w10, [x8, #0x17]
00000000006bfdb4	sxtb	w11, w10
00000000006bfdb8	ldr	x12, [x8, #0x8]
00000000006bfdbc	cmp	w11, #0x0
00000000006bfdc0	csel	x1, x9, x8, lt
00000000006bfdc4	csel	x2, x12, x10, lt
00000000006bfdc8	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000006bfdcc	tbnz	w22, #0x0, 0x6bfec8
00000000006bfdd0	ldrb	w8, [sp, #0x1f]
00000000006bfdd4	sxtb	w9, w8
00000000006bfdd8	ldp	x10, x11, [sp, #0x8]
00000000006bfddc	cmp	w9, #0x0
00000000006bfde0	add	x9, sp, #0x8
00000000006bfde4	csel	x1, x10, x9, lt
00000000006bfde8	csel	x2, x11, x8, lt
00000000006bfdec	mov	x0, x19
00000000006bfdf0	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000006bfdf4	adrp	x1, 601 ; 0x918000
00000000006bfdf8	add	x1, x1, #0xff8 ; literal pool for: "\n"
00000000006bfdfc	mov	w2, #0x1
00000000006bfe00	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000006bfe04	mov	x22, x20
00000000006bfe08	ldp	x8, x9, [x22, #0xa0]!
00000000006bfe0c	subs	x24, x9, x8
00000000006bfe10	b.eq	0x6bfeb4
00000000006bfe14	ldrb	w8, [sp, #0x1f]
00000000006bfe18	sxtb	w9, w8
00000000006bfe1c	ldp	x10, x11, [sp, #0x8]
00000000006bfe20	cmp	w9, #0x0
00000000006bfe24	add	x9, sp, #0x8
00000000006bfe28	csel	x1, x10, x9, lt
00000000006bfe2c	csel	x2, x11, x8, lt
00000000006bfe30	mov	x0, x19
00000000006bfe34	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000006bfe38	adrp	x1, 637 ; 0x93c000
00000000006bfe3c	add	x1, x1, #0xcb5 ; literal pool for: "Graph Edges:"
00000000006bfe40	mov	w2, #0xc
00000000006bfe44	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000006bfe48	adrp	x1, 601 ; 0x918000
00000000006bfe4c	add	x1, x1, #0xff8 ; literal pool for: "\n"
00000000006bfe50	mov	w2, #0x1
00000000006bfe54	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000006bfe58	mov	x23, #0x0
00000000006bfe5c	asr	x8, x24, #3
00000000006bfe60	add	x24, x21, #0x3
00000000006bfe64	cmp	x8, #0x1
00000000006bfe68	csinc	x26, x8, xzr, hi
00000000006bfe6c	adrp	x25, 601 ; 0x918000
00000000006bfe70	add	x25, x25, #0xff8 ; literal pool for: "\n"
00000000006bfe74	mov	x0, x22
00000000006bfe78	mov	x1, x23
00000000006bfe7c	bl	__ZNK5boost20ptr_sequence_adapterI7cceEdgeNSt3__16vectorIPvNS2_9allocatorIS4_EEEENS_20heap_clone_allocatorEE2atEm
00000000006bfe80	ldr	x8, [x0]
00000000006bfe84	ldr	x8, [x8, #0x20]
00000000006bfe88	mov	x1, x24
00000000006bfe8c	mov	x2, x19
00000000006bfe90	mov	w3, #0x0
00000000006bfe94	blr	x8
00000000006bfe98	mov	x0, x19
00000000006bfe9c	mov	x1, x25
00000000006bfea0	mov	w2, #0x1
00000000006bfea4	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000006bfea8	add	x23, x23, #0x1
00000000006bfeac	cmp	x26, x23
00000000006bfeb0	b.ne	0x6bfe74
00000000006bfeb4	add	x1, x21, #0x1
00000000006bfeb8	mov	x0, x20
00000000006bfebc	mov	x2, x19
00000000006bfec0	mov	w3, #0x0
00000000006bfec4	bl	__ZNK8cceGroup4DumpEmRNSt3__113basic_ostreamIcNS0_11char_traitsIcEEEEb
00000000006bfec8	ldrsb	w8, [sp, #0x1f]
00000000006bfecc	tbz	w8, #0x1f, 0x6bfed8
00000000006bfed0	ldr	x0, [sp, #0x8]
00000000006bfed4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006bfed8	ldp	x29, x30, [sp, #0x60]
00000000006bfedc	ldp	x20, x19, [sp, #0x50]
00000000006bfee0	ldp	x22, x21, [sp, #0x40]
00000000006bfee4	ldp	x24, x23, [sp, #0x30]
00000000006bfee8	ldp	x26, x25, [sp, #0x20]
00000000006bfeec	add	sp, sp, #0x70
00000000006bfef0	ret
00000000006bfef4	b	0x6bfefc
00000000006bfef8	b	0x6bfefc
00000000006bfefc	mov	x19, x0
00000000006bff00	ldrsb	w8, [sp, #0x1f]
00000000006bff04	tbz	w8, #0x1f, 0x6bff10
00000000006bff08	ldr	x0, [sp, #0x8]
00000000006bff0c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006bff10	mov	x0, x19
00000000006bff14	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cceGraph::GenerateComplementaryHELMString() const`

- **符号原名**：`__ZNK8cceGraph31GenerateComplementaryHELMStringEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：69 行

```asm
00000000006bff18	sub	sp, sp, #0x70
00000000006bff1c	stp	x22, x21, [sp, #0x40]
00000000006bff20	stp	x20, x19, [sp, #0x50]
00000000006bff24	stp	x29, x30, [sp, #0x60]
00000000006bff28	add	x29, sp, #0x60
00000000006bff2c	mov	x19, x0
00000000006bff30	mov	x20, x8
00000000006bff34	adrp	x8, 741 ; 0x9a4000
00000000006bff38	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000006bff3c	ldr	x8, [x8]
00000000006bff40	stur	x8, [x29, #-0x28]
00000000006bff44	adrp	x8, 790 ; 0x9d5000
00000000006bff48	add	x8, x8, #0xd88
00000000006bff4c	add	x21, sp, #0x18
00000000006bff50	str	x8, [sp, #0x18]
00000000006bff54	str	x21, [sp, #0x30]
00000000006bff58	mov	x8, sp
00000000006bff5c	add	x1, sp, #0x18
00000000006bff60	bl	__ZNK8cceGroup23GenerateHELMStringPartsERKNSt3__18functionIFNS0_12basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEPK7cceNodeEEE
00000000006bff64	ldr	x0, [sp, #0x30]
00000000006bff68	cmp	x0, x21
00000000006bff6c	b.eq	0x6bff7c
00000000006bff70	cbz	x0, 0x6bff90
00000000006bff74	mov	w8, #0x5
00000000006bff78	b	0x6bff84
00000000006bff7c	mov	w8, #0x4
00000000006bff80	add	x0, sp, #0x18
00000000006bff84	ldr	x9, [x0]
00000000006bff88	ldr	x8, [x9, x8, lsl #3]
00000000006bff8c	blr	x8
00000000006bff90	mov	x21, sp
00000000006bff94	mov	x1, sp
00000000006bff98	mov	x8, x20
00000000006bff9c	mov	x0, x19
00000000006bffa0	bl	__ZNK8cceGroup19JoinHELMStringUnitsERKNSt3__16vectorINS1_INS_14HELMStringItemENS0_9allocatorIS2_EEEENS3_IS5_EEEE
00000000006bffa4	str	x21, [sp, #0x18]
00000000006bffa8	add	x0, sp, #0x18
00000000006bffac	bl	__ZNSt3__16vectorINS0_IN8cceGroup14HELMStringItemENS_9allocatorIS2_EEEENS3_IS5_EEE16__destroy_vectorclB8ue170006Ev
00000000006bffb0	ldur	x8, [x29, #-0x28]
00000000006bffb4	adrp	x9, 741 ; 0x9a4000
00000000006bffb8	ldr	x9, [x9, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000006bffbc	ldr	x9, [x9]
00000000006bffc0	cmp	x9, x8
00000000006bffc4	b.ne	0x6bffdc
00000000006bffc8	ldp	x29, x30, [sp, #0x60]
00000000006bffcc	ldp	x20, x19, [sp, #0x50]
00000000006bffd0	ldp	x22, x21, [sp, #0x40]
00000000006bffd4	add	sp, sp, #0x70
00000000006bffd8	ret
00000000006bffdc	bl	0x8893a0 ; symbol stub for: ___stack_chk_fail
00000000006bffe0	mov	x19, x0
00000000006bffe4	str	x21, [sp, #0x18]
00000000006bffe8	add	x0, sp, #0x18
00000000006bffec	bl	__ZNSt3__16vectorINS0_IN8cceGroup14HELMStringItemENS_9allocatorIS2_EEEENS3_IS5_EEE16__destroy_vectorclB8ue170006Ev
00000000006bfff0	b	0x6c0024
00000000006bfff4	mov	x19, x0
00000000006bfff8	ldr	x0, [sp, #0x30]
00000000006bfffc	cmp	x0, x21
00000000006c0000	b.ne	0x6c0010
00000000006c0004	mov	w8, #0x4
00000000006c0008	add	x0, sp, #0x18
00000000006c000c	b	0x6c0018
00000000006c0010	cbz	x0, 0x6c0024
00000000006c0014	mov	w8, #0x5
00000000006c0018	ldr	x9, [x0]
00000000006c001c	ldr	x8, [x9, x8, lsl #3]
00000000006c0020	blr	x8
00000000006c0024	mov	x0, x19
00000000006c0028	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cceGraph::~cceGraph()`

- **符号原名**：`__ZN8cceGraphD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：18 行

```asm
00000000006c0070	stp	x20, x19, [sp, #-0x20]!
00000000006c0074	stp	x29, x30, [sp, #0x10]
00000000006c0078	add	x29, sp, #0x10
00000000006c007c	mov	x19, x0
00000000006c0080	adrp	x8, 789 ; 0x9d5000
00000000006c0084	add	x8, x8, #0xcd8
00000000006c0088	str	x8, [x0]
00000000006c008c	adrp	x8, 767 ; 0x9bf000
00000000006c0090	add	x8, x8, #0x8f8
00000000006c0094	add	x8, x8, #0x10
00000000006c0098	str	x8, [x0, #0x98]
00000000006c009c	add	x0, x0, #0xa0
00000000006c00a0	bl	__ZN5boost20ptr_container_detail24reversible_ptr_containerINS0_15sequence_configI7cceEdgeNSt3__16vectorIPvNS4_9allocatorIS6_EEEEEENS_20heap_clone_allocatorEED2Ev
00000000006c00a4	mov	x0, x19
00000000006c00a8	bl	__ZN8cceGroupD2Ev
00000000006c00ac	ldp	x29, x30, [sp, #0x10]
00000000006c00b0	ldp	x20, x19, [sp], #0x20
00000000006c00b4	b	0x889280 ; symbol stub for: __ZdlPv
```

### `cceGraph::~cceGraph()`

- **符号原名**：`__ZN8cceGraphD1Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：17 行

```asm
00000000006c002c	stp	x20, x19, [sp, #-0x20]!
00000000006c0030	stp	x29, x30, [sp, #0x10]
00000000006c0034	add	x29, sp, #0x10
00000000006c0038	mov	x19, x0
00000000006c003c	adrp	x8, 789 ; 0x9d5000
00000000006c0040	add	x8, x8, #0xcd8
00000000006c0044	str	x8, [x0]
00000000006c0048	adrp	x8, 767 ; 0x9bf000
00000000006c004c	add	x8, x8, #0x8f8
00000000006c0050	add	x8, x8, #0x10
00000000006c0054	str	x8, [x0, #0x98]
00000000006c0058	add	x0, x0, #0xa0
00000000006c005c	bl	__ZN5boost20ptr_container_detail24reversible_ptr_containerINS0_15sequence_configI7cceEdgeNSt3__16vectorIPvNS4_9allocatorIS6_EEEEEENS_20heap_clone_allocatorEED2Ev
00000000006c0060	mov	x0, x19
00000000006c0064	ldp	x29, x30, [sp, #0x10]
00000000006c0068	ldp	x20, x19, [sp], #0x20
00000000006c006c	b	__ZN8cceGroupD2Ev
```

