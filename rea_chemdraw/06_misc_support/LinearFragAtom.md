# 类反汇编规范：`LinearFragAtom`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：5

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `LinearFragAtom::AdjustParity(bool) const` | 64 | Complex |
| `LinearFragAtom::AppendString(LineNotationType, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&) const` | 1705 | Complex |
| `LinearFragAtom::~LinearFragAtom()` | 1 | Trivial/Inline |
| `LinearFragAtom::~LinearFragAtom()` | 1 | Trivial/Inline |
| `LinearFragAtom::GetAtomNum() const` | 2 | Trivial/Inline |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `LinearFragAtom::AppendString(LineNotationType, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>&) const`

- **符号原名**：`__ZNK14LinearFragAtom12AppendStringE16LineNotationTypeRNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：1705 行

```asm
000000000036d7c8	stp	x28, x27, [sp, #-0x60]!
000000000036d7cc	stp	x26, x25, [sp, #0x10]
000000000036d7d0	stp	x24, x23, [sp, #0x20]
000000000036d7d4	stp	x22, x21, [sp, #0x30]
000000000036d7d8	stp	x20, x19, [sp, #0x40]
000000000036d7dc	stp	x29, x30, [sp, #0x50]
000000000036d7e0	add	x29, sp, #0x50
000000000036d7e4	sub	sp, sp, #0x240
000000000036d7e8	mov	x21, x2
000000000036d7ec	str	w1, [sp, #0x34]
000000000036d7f0	mov	x20, x0
000000000036d7f4	add	x25, sp, #0xd0
000000000036d7f8	adrp	x8, 1591 ; 0x9a4000
000000000036d7fc	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
000000000036d800	ldr	x8, [x8]
000000000036d804	stur	x8, [x29, #-0x68]
000000000036d808	ldr	x8, [x0, #0x8]
000000000036d80c	ldr	x8, [x8]
000000000036d810	ldrsw	x26, [x0, #0x10]
000000000036d814	ldr	x27, [x8]
000000000036d818	mov	w8, #0xe8
000000000036d81c	smaddl	x8, w26, w8, x27
000000000036d820	stp	xzr, xzr, [x29, #-0xa0]
000000000036d824	stur	xzr, [x29, #-0x90]
000000000036d828	add	x23, x8, #0x10
000000000036d82c	str	x8, [sp, #0x28]
000000000036d830	ldrsb	w8, [x8, #0x27]
000000000036d834	tbnz	w8, #0x1f, 0x36d84c
000000000036d838	ldr	q0, [x23]
000000000036d83c	ldr	x8, [x23, #0x10]
000000000036d840	stur	x8, [x29, #-0xb0]
000000000036d844	str	q0, [x25, #0x100]
000000000036d848	b	0x36d858
000000000036d84c	ldp	x1, x2, [x23]
000000000036d850	sub	x0, x29, #0xc0
000000000036d854	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
000000000036d858	stp	xzr, xzr, [x29, #-0xd8]
000000000036d85c	stur	xzr, [x29, #-0xc8]
000000000036d860	stp	xzr, xzr, [x29, #-0xf0]
000000000036d864	stur	xzr, [x29, #-0xe0]
000000000036d868	stp	xzr, xzr, [sp, #0x180]
000000000036d86c	str	xzr, [sp, #0x190]
000000000036d870	stp	xzr, xzr, [sp, #0x170]
000000000036d874	str	xzr, [sp, #0x168]
000000000036d878	mov	w8, #0xe8
000000000036d87c	smaddl	x19, w26, w8, x27
000000000036d880	ldr	x8, [x19, #0x98]!
000000000036d884	mov	x24, x19
000000000036d888	ldr	x9, [x24, #-0x8]!
000000000036d88c	cmp	x9, x8
000000000036d890	stp	x21, x27, [sp, #0x10]
000000000036d894	b.eq	0x36d9cc
000000000036d898	str	x26, [sp, #0x20]
000000000036d89c	str	x20, [sp, #0x8]
000000000036d8a0	add	x20, sp, #0xd0
000000000036d8a4	stp	xzr, xzr, [sp, #0x150]
000000000036d8a8	str	xzr, [sp, #0x160]
000000000036d8ac	ldr	w8, [sp, #0x34]
000000000036d8b0	cbz	w8, 0x36da54
000000000036d8b4	adrp	x1, 1466 ; 0x927000
000000000036d8b8	add	x1, x1, #0x699 ; literal pool for: "Any["
000000000036d8bc	add	x0, sp, #0x150
000000000036d8c0	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
000000000036d8c4	mov	w8, #0xe8
000000000036d8c8	ldp	x10, x9, [sp, #0x18]
000000000036d8cc	smaddl	x8, w9, w8, x10
000000000036d8d0	ldrb	w8, [x8, #0xa8]
000000000036d8d4	adrp	x9, 1466 ; 0x927000
000000000036d8d8	add	x9, x9, #0x69e ; literal pool for: "not="
000000000036d8dc	adrp	x10, 1466 ; 0x927000
000000000036d8e0	add	x10, x10, #0x6a3 ; literal pool for: "is="
000000000036d8e4	cmp	w8, #0x0
000000000036d8e8	csel	x1, x10, x9, eq
000000000036d8ec	add	x0, sp, #0x150
000000000036d8f0	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
000000000036d8f4	ldr	x22, [x24]
000000000036d8f8	ldr	x8, [x19]
000000000036d8fc	cmp	x22, x8
000000000036d900	b.eq	0x36d9b8
000000000036d904	mov	w21, #0xaf8b
000000000036d908	movk	w21, #0x8af8, lsl #16
000000000036d90c	mov	w23, #0x118
000000000036d910	bl	__Z11csGetPTablev
000000000036d914	ldrsh	w8, [x22]
000000000036d918	cmp	w8, #0x1
000000000036d91c	b.lt	0x36d9a8
000000000036d920	ldp	x9, x10, [x0, #0x8]
000000000036d924	sub	x10, x10, x9
000000000036d928	lsr	x10, x10, #3
000000000036d92c	mul	w10, w10, w21
000000000036d930	cmp	w10, w8
000000000036d934	b.le	0x36d9a8
000000000036d938	umaddl	x10, w8, w23, x9
000000000036d93c	ldrsb	w10, [x10, #0x4f]
000000000036d940	tbnz	w10, #0x1f, 0x36d950
000000000036d944	and	x8, x10, #0xff
000000000036d948	cbnz	x8, 0x36d95c
000000000036d94c	b	0x36d9a8
000000000036d950	madd	x8, x8, x23, x9
000000000036d954	ldr	x8, [x8, #0x40]
000000000036d958	cbz	x8, 0x36d9a8
000000000036d95c	ldr	x8, [x24]
000000000036d960	cmp	x22, x8
000000000036d964	b.eq	0x36d974
000000000036d968	add	x0, sp, #0x150
000000000036d96c	mov	w1, #0x2c
000000000036d970	bl	0x888d94 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE9push_backEc
000000000036d974	bl	__Z11csGetPTablev
000000000036d978	ldrh	w8, [x22]
000000000036d97c	ldr	x9, [x0, #0x8]
000000000036d980	smaddl	x8, w8, w23, x9
000000000036d984	ldr	x9, [x8, #0x38]!
000000000036d988	ldrb	w10, [x8, #0x17]
000000000036d98c	sxtb	w11, w10
000000000036d990	ldr	x12, [x8, #0x8]
000000000036d994	cmp	w11, #0x0
000000000036d998	csel	x1, x9, x8, lt
000000000036d99c	csel	x2, x12, x10, lt
000000000036d9a0	add	x0, sp, #0x150
000000000036d9a4	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
000000000036d9a8	add	x22, x22, #0x2
000000000036d9ac	ldr	x8, [x19]
000000000036d9b0	cmp	x22, x8
000000000036d9b4	b.ne	0x36d910
000000000036d9b8	adrp	x1, 1450 ; 0x917000
000000000036d9bc	add	x1, x1, #0x857 ; literal pool for: "]"
000000000036d9c0	add	x0, sp, #0x150
000000000036d9c4	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
000000000036d9c8	b	0x36db54
000000000036d9cc	mov	w8, #0xe8
000000000036d9d0	smaddl	x8, w26, w8, x27
000000000036d9d4	ldr	w22, [x8, #0x8]
000000000036d9d8	ldurb	w8, [x29, #-0xa9]
000000000036d9dc	sxtb	w10, w8
000000000036d9e0	ldur	x9, [x29, #-0xb8]
000000000036d9e4	cmp	w10, #0x0
000000000036d9e8	csel	x10, x9, x8, lt
000000000036d9ec	cbnz	x10, 0x36da38
000000000036d9f0	sub	w10, w22, #0x1
000000000036d9f4	cmp	w10, #0x77
000000000036d9f8	b.lo	0x36da38
000000000036d9fc	ldr	x10, [x20, #0x8]
000000000036da00	ldr	x10, [x10, #0x128]
000000000036da04	cbz	x10, 0x36da38
000000000036da08	add	x8, sp, #0x150
000000000036da0c	mov	x0, x22
000000000036da10	blr	x10
000000000036da14	ldursb	w8, [x29, #-0xa9]
000000000036da18	tbz	w8, #0x1f, 0x36da24
000000000036da1c	ldur	x0, [x29, #-0xc0]
000000000036da20	bl	0x889280 ; symbol stub for: __ZdlPv
000000000036da24	ldr	q0, [x25, #0x80]
000000000036da28	str	q0, [x25, #0x100]
000000000036da2c	ldr	x8, [sp, #0x160]
000000000036da30	stur	x8, [x29, #-0xb0]
000000000036da34	b	0x36db78
000000000036da38	tbnz	w8, #0x7, 0x36e128
000000000036da3c	cmp	w8, #0x1
000000000036da40	b.ne	0x36e158
000000000036da44	ldurb	w9, [x29, #-0xc0]
000000000036da48	cmp	w9, #0x41
000000000036da4c	b.eq	0x36e144
000000000036da50	b	0x36e158
000000000036da54	ldr	x25, [x24]
000000000036da58	ldr	x8, [x19]
000000000036da5c	cmp	x25, x8
000000000036da60	b.eq	0x36db54
000000000036da64	mov	w8, #0xe8
000000000036da68	ldp	x10, x9, [sp, #0x18]
000000000036da6c	smaddl	x8, w9, w8, x10
000000000036da70	add	x26, x8, #0xa8
000000000036da74	adrp	x22, 1453 ; 0x91a000
000000000036da78	add	x22, x22, #0x5f5 ; literal pool for: "#"
000000000036da7c	add	x27, sp, #0x130
000000000036da80	adrp	x23, 1466 ; 0x927000
000000000036da84	add	x23, x23, #0x697 ; literal pool for: "!"
000000000036da88	adrp	x28, 1466 ; 0x927000
000000000036da8c	add	x28, x28, #0x695 ; literal pool for: "&"
000000000036da90	adrp	x21, 1450 ; 0x917000
000000000036da94	add	x21, x21, #0x859 ; literal pool for: ","
000000000036da98	ldr	x8, [x24]
000000000036da9c	cmp	x25, x8
000000000036daa0	b.eq	0x36dab8
000000000036daa4	ldrb	w8, [x26]
000000000036daa8	cmp	w8, #0x0
000000000036daac	csel	x1, x21, x28, eq
000000000036dab0	add	x0, sp, #0x150
000000000036dab4	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
000000000036dab8	ldrb	w8, [x26]
000000000036dabc	cbz	w8, 0x36dacc
000000000036dac0	add	x0, sp, #0x150
000000000036dac4	mov	x1, x23
000000000036dac8	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
000000000036dacc	ldrsh	w0, [x25]
000000000036dad0	add	x8, sp, #0x110
000000000036dad4	mov	x1, #0x0
000000000036dad8	bl	__ZN2cs8NumToStrEiPKc
000000000036dadc	add	x0, sp, #0x110
000000000036dae0	mov	x1, #0x0
000000000036dae4	mov	x2, x22
000000000036dae8	bl	0x888d28 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6insertEmPKc
000000000036daec	ldr	q0, [x0]
000000000036daf0	ldr	x8, [x0, #0x10]
000000000036daf4	str	x8, [sp, #0x140]
000000000036daf8	str	q0, [x20, #0x60]
000000000036dafc	stp	xzr, xzr, [x0, #0x8]
000000000036db00	str	xzr, [x0]
000000000036db04	ldrb	w8, [sp, #0x147]
000000000036db08	sxtb	w9, w8
000000000036db0c	ldp	x10, x11, [sp, #0x130]
000000000036db10	cmp	w9, #0x0
000000000036db14	csel	x1, x10, x27, lt
000000000036db18	csel	x2, x11, x8, lt
000000000036db1c	add	x0, sp, #0x150
000000000036db20	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
000000000036db24	ldrsb	w8, [sp, #0x147]
000000000036db28	tbz	w8, #0x1f, 0x36db34
000000000036db2c	ldr	x0, [sp, #0x130]
000000000036db30	bl	0x889280 ; symbol stub for: __ZdlPv
000000000036db34	ldrsb	w8, [sp, #0x127]
000000000036db38	tbz	w8, #0x1f, 0x36db44
000000000036db3c	ldr	x0, [sp, #0x110]
000000000036db40	bl	0x889280 ; symbol stub for: __ZdlPv
000000000036db44	add	x25, x25, #0x2
000000000036db48	ldr	x8, [x19]
000000000036db4c	cmp	x25, x8
000000000036db50	b.ne	0x36da98
000000000036db54	sub	x0, x29, #0xc0
000000000036db58	add	x1, sp, #0x150
000000000036db5c	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
000000000036db60	ldrsb	w8, [sp, #0x167]
000000000036db64	tbz	w8, #0x1f, 0x36db70
000000000036db68	ldr	x0, [sp, #0x150]
000000000036db6c	bl	0x889280 ; symbol stub for: __ZdlPv
000000000036db70	ldr	x20, [sp, #0x8]
000000000036db74	ldp	x27, x26, [sp, #0x18]
000000000036db78	mov	w8, #0xe8
000000000036db7c	smaddl	x8, w26, w8, x27
000000000036db80	ldr	w28, [x8, #0x48]
000000000036db84	ldr	w8, [x8, #0x4]
000000000036db88	str	w8, [sp, #0x20]
000000000036db8c	ldr	w8, [sp, #0x34]
000000000036db90	cbz	w8, 0x36de3c
000000000036db94	str	wzr, [sp, #0x8]
000000000036db98	mov	w14, #0x0
000000000036db9c	ldr	x23, [sp, #0x10]
000000000036dba0	str	w14, [sp, #0x4]
000000000036dba4	mov	w8, #0xe8
000000000036dba8	smaddl	x8, w26, w8, x27
000000000036dbac	ldr	w8, [x8, #0x6c]
; ... (truncated 1455 instructions)
```

### `LinearFragAtom::AdjustParity(bool) const`

- **符号原名**：`__ZNK14LinearFragAtom12AdjustParityEb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：64 行

```asm
000000000036d6c8	stp	x22, x21, [sp, #-0x30]!
000000000036d6cc	stp	x20, x19, [sp, #0x10]
000000000036d6d0	stp	x29, x30, [sp, #0x20]
000000000036d6d4	add	x29, sp, #0x20
000000000036d6d8	mov	x19, x1
000000000036d6dc	ldr	x8, [x0, #0x8]
000000000036d6e0	ldr	x9, [x8, #0x138]
000000000036d6e4	cbz	x9, 0x36d7b4
000000000036d6e8	mov	x21, x0
000000000036d6ec	add	x0, x8, #0x130
000000000036d6f0	add	x10, x8, #0x138
000000000036d6f4	ldr	x11, [x8]
000000000036d6f8	ldr	x11, [x11]
000000000036d6fc	ldrsw	x12, [x21, #0x10]
000000000036d700	mov	w13, #0xe8
000000000036d704	smull	x12, w12, w13
000000000036d708	ldr	w11, [x11, x12]
000000000036d70c	mov	x20, x10
000000000036d710	mov	x12, x9
000000000036d714	ldr	w13, [x12, #0x1c]
000000000036d718	add	x14, x12, #0x8
000000000036d71c	cmp	w13, w11
000000000036d720	csel	x13, x14, x12, lt
000000000036d724	csel	x20, x20, x12, lt
000000000036d728	ldr	x12, [x13]
000000000036d72c	cbnz	x12, 0x36d714
000000000036d730	cmp	x20, x10
000000000036d734	b.eq	0x36d7b4
000000000036d738	ldr	w12, [x20, #0x1c]
000000000036d73c	cmp	w11, w12
000000000036d740	b.lt	0x36d7b4
000000000036d744	ldr	w11, [x20, #0x20]
000000000036d748	mov	x22, x10
000000000036d74c	ldr	w12, [x9, #0x1c]
000000000036d750	add	x13, x9, #0x8
000000000036d754	cmp	w12, w11
000000000036d758	csel	x12, x13, x9, lt
000000000036d75c	csel	x22, x22, x9, lt
000000000036d760	ldr	x9, [x12]
000000000036d764	cbnz	x9, 0x36d74c
000000000036d768	cmp	x22, x10
000000000036d76c	b.eq	0x36d77c
000000000036d770	ldr	w9, [x22, #0x1c]
000000000036d774	cmp	w11, w9
000000000036d778	b.ge	0x36d784
000000000036d77c	eor	w19, w19, #0x1
000000000036d780	b	0x36d7a0
000000000036d784	cbz	w19, 0x36d79c
000000000036d788	mov	x1, x22
000000000036d78c	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE21__remove_node_pointerEPNS_11__tree_nodeIS2_PvEE
000000000036d790	mov	x0, x22
000000000036d794	bl	0x889280 ; symbol stub for: __ZdlPv
000000000036d798	ldr	x8, [x21, #0x8]
000000000036d79c	mov	w19, #0x1
000000000036d7a0	add	x0, x8, #0x130
000000000036d7a4	mov	x1, x20
000000000036d7a8	bl	__ZNSt3__16__treeINS_12__value_typeIiiEENS_19__map_value_compareIiS2_NS_4lessIiEELb1EEENS_9allocatorIS2_EEE21__remove_node_pointerEPNS_11__tree_nodeIS2_PvEE
000000000036d7ac	mov	x0, x20
000000000036d7b0	bl	0x889280 ; symbol stub for: __ZdlPv
000000000036d7b4	mov	x0, x19
000000000036d7b8	ldp	x29, x30, [sp, #0x20]
000000000036d7bc	ldp	x20, x19, [sp, #0x10]
000000000036d7c0	ldp	x22, x21, [sp], #0x30
000000000036d7c4	ret
```

