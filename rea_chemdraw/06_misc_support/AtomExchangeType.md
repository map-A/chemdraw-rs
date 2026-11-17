# 类反汇编规范：`AtomExchangeType`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase`
- **方法总数**：10

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `AtomExchangeType::AtomExchangeType()` | 57 | Complex |
| `AtomExchangeType::AtomExchangeType()` | 1 | Trivial/Inline |
| `AtomExchangeType::~AtomExchangeType()` | 34 | Complex |
| `AtomExchangeType::~AtomExchangeType()` | 1 | Trivial/Inline |
| `AtomExchangeType::PrintNeighborArray(int)` | 92 | Complex |
| `AtomExchangeType::CompareTo(AtomExchangeType const&) const` | 12 | Medium |
| `AtomExchangeType::PrintWeight(std::__1::basic_ostream<char, std::__1::char_traits<char>>&, int)` | 21 | Medium |
| `AtomExchangeType::ToString()` | 205 | Complex |
| `AtomExchangeType::InitSortWeight()` | 21 | Medium |
| `AtomExchangeType::AtomExchangeType() (.cold.1)` | 26 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `AtomExchangeType::ToString()`

- **符号原名**：`__ZN16AtomExchangeType8ToStringEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：205 行

```asm
000000000037a960	sub	sp, sp, #0xa0
000000000037a964	stp	x24, x23, [sp, #0x60]
000000000037a968	stp	x22, x21, [sp, #0x70]
000000000037a96c	stp	x20, x19, [sp, #0x80]
000000000037a970	stp	x29, x30, [sp, #0x90]
000000000037a974	add	x29, sp, #0x90
000000000037a978	mov	x20, x0
000000000037a97c	mov	x19, x8
000000000037a980	adrp	x8, 768 ; 0x67a000
000000000037a984	ldr	x8, [x8, #0xd70] ; literal pool symbol address: ___stack_chk_guard
000000000037a988	ldr	x8, [x8]
000000000037a98c	stur	x8, [x29, #-0x38]
000000000037a990	stp	xzr, xzr, [x19]
000000000037a994	str	xzr, [x19, #0x10]
000000000037a998	ldr	w0, [x0]
000000000037a99c	mov	x8, sp
000000000037a9a0	mov	x1, #0x0
000000000037a9a4	bl	0x5743d8 ; symbol stub for: __ZN2cs8NumToStrEiPKc
000000000037a9a8	adrp	x1, 667 ; 0x615000
000000000037a9ac	add	x1, x1, #0x774 ; literal pool for: " "
000000000037a9b0	mov	x0, sp
000000000037a9b4	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
000000000037a9b8	ldr	q0, [x0]
000000000037a9bc	ldr	x8, [x0, #0x10]
000000000037a9c0	str	x8, [sp, #0x30]
000000000037a9c4	str	q0, [sp, #0x20]
000000000037a9c8	stp	xzr, xzr, [x0, #0x8]
000000000037a9cc	str	xzr, [x0]
000000000037a9d0	mov	x8, x20
000000000037a9d4	ldr	x9, [x8, #0x8]!
000000000037a9d8	ldrb	w10, [x8, #0x17]
000000000037a9dc	sxtb	w11, w10
000000000037a9e0	ldr	x12, [x8, #0x8]
000000000037a9e4	cmp	w11, #0x0
000000000037a9e8	csel	x1, x9, x8, lt
000000000037a9ec	csel	x2, x12, x10, lt
000000000037a9f0	add	x0, sp, #0x20
000000000037a9f4	bl	0x575494 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
000000000037a9f8	ldp	x21, x8, [x0]
000000000037a9fc	str	x8, [sp, #0x40]
000000000037aa00	ldur	x8, [x0, #0xf]
000000000037aa04	stur	x8, [sp, #0x47]
000000000037aa08	ldrb	w22, [x0, #0x17]
000000000037aa0c	stp	xzr, xzr, [x0, #0x8]
000000000037aa10	str	xzr, [x0]
000000000037aa14	ldrsb	w8, [x19, #0x17]
000000000037aa18	tbz	w8, #0x1f, 0x37aa24
000000000037aa1c	ldr	x0, [x19]
000000000037aa20	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000037aa24	ldr	x8, [sp, #0x40]
000000000037aa28	stp	x21, x8, [x19]
000000000037aa2c	ldur	x8, [sp, #0x47]
000000000037aa30	stur	x8, [x19, #0xf]
000000000037aa34	strb	w22, [x19, #0x17]
000000000037aa38	ldrsb	w8, [sp, #0x37]
000000000037aa3c	tbz	w8, #0x1f, 0x37aa48
000000000037aa40	ldr	x0, [sp, #0x20]
000000000037aa44	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000037aa48	ldrsb	w8, [sp, #0x17]
000000000037aa4c	tbz	w8, #0x1f, 0x37aa58
000000000037aa50	ldr	x0, [sp]
000000000037aa54	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000037aa58	ldp	x9, x8, [x20, #0x40]
000000000037aa5c	sub	x8, x8, x9
000000000037aa60	lsr	x0, x8, #2
000000000037aa64	add	x8, sp, #0x40
000000000037aa68	mov	x1, #0x0
000000000037aa6c	bl	0x5743e4 ; symbol stub for: __ZN2cs8NumToStrEjPKc
000000000037aa70	adrp	x2, 667 ; 0x615000
000000000037aa74	add	x2, x2, #0x774 ; literal pool for: " "
000000000037aa78	add	x0, sp, #0x40
000000000037aa7c	mov	x1, #0x0
000000000037aa80	bl	0x5754dc ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6insertEmPKc
000000000037aa84	ldr	q0, [x0]
000000000037aa88	ldr	x8, [x0, #0x10]
000000000037aa8c	str	x8, [sp, #0x10]
000000000037aa90	str	q0, [sp]
000000000037aa94	stp	xzr, xzr, [x0, #0x8]
000000000037aa98	str	xzr, [x0]
000000000037aa9c	adrp	x1, 667 ; 0x615000
000000000037aaa0	add	x1, x1, #0x8fd ; literal pool for: ":"
000000000037aaa4	mov	x0, sp
000000000037aaa8	bl	0x575488 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
000000000037aaac	ldr	q0, [x0]
000000000037aab0	ldr	x8, [x0, #0x10]
000000000037aab4	str	x8, [sp, #0x30]
000000000037aab8	str	q0, [sp, #0x20]
000000000037aabc	stp	xzr, xzr, [x0, #0x8]
000000000037aac0	str	xzr, [x0]
000000000037aac4	ldrb	w8, [sp, #0x37]
000000000037aac8	sxtb	w9, w8
000000000037aacc	ldp	x10, x11, [sp, #0x20]
000000000037aad0	cmp	w9, #0x0
000000000037aad4	add	x9, sp, #0x20
000000000037aad8	csel	x1, x10, x9, lt
000000000037aadc	csel	x2, x11, x8, lt
000000000037aae0	mov	x0, x19
000000000037aae4	bl	0x575494 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
000000000037aae8	ldrsb	w8, [sp, #0x37]
000000000037aaec	tbz	w8, #0x1f, 0x37aaf8
000000000037aaf0	ldr	x0, [sp, #0x20]
000000000037aaf4	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000037aaf8	ldrsb	w8, [sp, #0x17]
000000000037aafc	tbz	w8, #0x1f, 0x37ab08
000000000037ab00	ldr	x0, [sp]
000000000037ab04	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000037ab08	ldrsb	w8, [sp, #0x57]
000000000037ab0c	tbz	w8, #0x1f, 0x37ab18
000000000037ab10	ldr	x0, [sp, #0x40]
000000000037ab14	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000037ab18	ldp	x8, x9, [x20, #0x40]
000000000037ab1c	cmp	x9, x8
000000000037ab20	b.eq	0x37abc0
000000000037ab24	mov	x22, #0x0
000000000037ab28	adrp	x21, 667 ; 0x615000
000000000037ab2c	add	x21, x21, #0x774 ; literal pool for: " "
000000000037ab30	add	x23, sp, #0x20
000000000037ab34	ldr	w0, [x8, x22, lsl #2]
000000000037ab38	mov	x8, sp
000000000037ab3c	mov	x1, #0x0
000000000037ab40	bl	0x5743d8 ; symbol stub for: __ZN2cs8NumToStrEiPKc
000000000037ab44	mov	x0, sp
000000000037ab48	mov	x1, #0x0
000000000037ab4c	mov	x2, x21
000000000037ab50	bl	0x5754dc ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6insertEmPKc
000000000037ab54	ldr	q0, [x0]
000000000037ab58	ldr	x8, [x0, #0x10]
000000000037ab5c	str	x8, [sp, #0x30]
000000000037ab60	str	q0, [sp, #0x20]
000000000037ab64	stp	xzr, xzr, [x0, #0x8]
000000000037ab68	str	xzr, [x0]
000000000037ab6c	ldrb	w8, [sp, #0x37]
000000000037ab70	sxtb	w9, w8
000000000037ab74	ldp	x10, x11, [sp, #0x20]
000000000037ab78	cmp	w9, #0x0
000000000037ab7c	csel	x1, x10, x23, lt
000000000037ab80	csel	x2, x11, x8, lt
000000000037ab84	mov	x0, x19
000000000037ab88	bl	0x575494 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
000000000037ab8c	ldrsb	w8, [sp, #0x37]
000000000037ab90	tbz	w8, #0x1f, 0x37ab9c
000000000037ab94	ldr	x0, [sp, #0x20]
000000000037ab98	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000037ab9c	ldrsb	w8, [sp, #0x17]
000000000037aba0	tbz	w8, #0x1f, 0x37abac
000000000037aba4	ldr	x0, [sp]
000000000037aba8	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000037abac	add	w22, w22, #0x1
000000000037abb0	ldp	x8, x9, [x20, #0x40]
000000000037abb4	sub	x9, x9, x8
000000000037abb8	cmp	x22, x9, asr #2
000000000037abbc	b.lo	0x37ab34
000000000037abc0	ldur	x8, [x29, #-0x38]
000000000037abc4	adrp	x9, 768 ; 0x67a000
000000000037abc8	ldr	x9, [x9, #0xd70] ; literal pool symbol address: ___stack_chk_guard
000000000037abcc	ldr	x9, [x9]
000000000037abd0	cmp	x9, x8
000000000037abd4	b.ne	0x37abf0
000000000037abd8	ldp	x29, x30, [sp, #0x90]
000000000037abdc	ldp	x20, x19, [sp, #0x80]
000000000037abe0	ldp	x22, x21, [sp, #0x70]
000000000037abe4	ldp	x24, x23, [sp, #0x60]
000000000037abe8	add	sp, sp, #0xa0
000000000037abec	ret
000000000037abf0	bl	0x575ac4 ; symbol stub for: ___stack_chk_fail
000000000037abf4	mov	x20, x0
000000000037abf8	ldrsb	w8, [sp, #0x37]
000000000037abfc	tbz	w8, #0x1f, 0x37ac10
000000000037ac00	ldr	x0, [sp, #0x20]
000000000037ac04	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000037ac08	b	0x37ac10
000000000037ac0c	mov	x20, x0
000000000037ac10	ldrsb	w8, [sp, #0x17]
000000000037ac14	tbz	w8, #0x1f, 0x37ac28
000000000037ac18	ldr	x0, [sp]
000000000037ac1c	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000037ac20	b	0x37ac28
000000000037ac24	mov	x20, x0
000000000037ac28	ldrsb	w8, [sp, #0x57]
000000000037ac2c	tbz	w8, #0x1f, 0x37ac7c
000000000037ac30	ldr	x0, [sp, #0x40]
000000000037ac34	b	0x37ac70
000000000037ac38	b	0x37ac78
000000000037ac3c	b	0x37ac48
000000000037ac40	b	0x37ac60
000000000037ac44	b	0x37ac78
000000000037ac48	mov	x20, x0
000000000037ac4c	ldrsb	w8, [sp, #0x37]
000000000037ac50	tbz	w8, #0x1f, 0x37ac64
000000000037ac54	ldr	x0, [sp, #0x20]
000000000037ac58	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000037ac5c	b	0x37ac64
000000000037ac60	mov	x20, x0
000000000037ac64	ldrsb	w8, [sp, #0x17]
000000000037ac68	tbz	w8, #0x1f, 0x37ac7c
000000000037ac6c	ldr	x0, [sp]
000000000037ac70	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000037ac74	b	0x37ac7c
000000000037ac78	mov	x20, x0
000000000037ac7c	ldrsb	w8, [x19, #0x17]
000000000037ac80	tbz	w8, #0x1f, 0x37ac8c
000000000037ac84	ldr	x0, [x19]
000000000037ac88	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000037ac8c	mov	x0, x20
000000000037ac90	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `AtomExchangeType::PrintNeighborArray(int)`

- **符号原名**：`__ZN16AtomExchangeType18PrintNeighborArrayEi`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：92 行

```asm
000000000037a76c	sub	sp, sp, #0x50
000000000037a770	stp	x24, x23, [sp, #0x10]
000000000037a774	stp	x22, x21, [sp, #0x20]
000000000037a778	stp	x20, x19, [sp, #0x30]
000000000037a77c	stp	x29, x30, [sp, #0x40]
000000000037a780	add	x29, sp, #0x40
000000000037a784	mov	x21, x1
000000000037a788	mov	x20, x0
000000000037a78c	adrp	x19, 768 ; 0x67a000
000000000037a790	ldr	x19, [x19, #0x578] ; literal pool symbol address: __ZNSt3__14coutE
000000000037a794	adrp	x1, 669 ; 0x617000
000000000037a798	add	x1, x1, #0x7df ; literal pool for: "ii="
000000000037a79c	mov	x0, x19
000000000037a7a0	mov	w2, #0x3
000000000037a7a4	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000037a7a8	mov	x1, x21
000000000037a7ac	bl	0x5756c8 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEi
000000000037a7b0	adrp	x1, 692 ; 0x62e000
000000000037a7b4	add	x1, x1, #0x847 ; literal pool for: " id="
000000000037a7b8	mov	w2, #0x4
000000000037a7bc	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000037a7c0	ldr	w1, [x20]
000000000037a7c4	bl	0x5756c8 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEi
000000000037a7c8	adrp	x1, 669 ; 0x617000
000000000037a7cc	add	x1, x1, #0x7e3 ; literal pool for: " NumNeighbors="
000000000037a7d0	mov	w2, #0xe
000000000037a7d4	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000037a7d8	ldp	x9, x8, [x20, #0x40]
000000000037a7dc	sub	x8, x8, x9
000000000037a7e0	lsr	x1, x8, #2
000000000037a7e4	bl	0x5756c8 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEi
000000000037a7e8	adrp	x1, 669 ; 0x617000
000000000037a7ec	add	x1, x1, #0x7f2 ; literal pool for: ":   "
000000000037a7f0	mov	w2, #0x4
000000000037a7f4	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000037a7f8	ldp	x9, x8, [x20, #0x40]
000000000037a7fc	sub	x8, x8, x9
000000000037a800	lsr	x8, x8, #2
000000000037a804	cmp	w8, #0x1
000000000037a808	b.lt	0x37a854
000000000037a80c	mov	x23, #0x0
000000000037a810	adrp	x21, 768 ; 0x67a000
000000000037a814	ldr	x21, [x21, #0x578] ; literal pool symbol address: __ZNSt3__14coutE
000000000037a818	adrp	x22, 667 ; 0x615000
000000000037a81c	add	x22, x22, #0x774 ; literal pool for: " "
000000000037a820	mov	x0, x21
000000000037a824	mov	x1, x22
000000000037a828	mov	w2, #0x1
000000000037a82c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000037a830	ldr	x8, [x20, #0x40]
000000000037a834	ldr	w1, [x8, x23, lsl #2]
000000000037a838	bl	0x5756c8 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEi
000000000037a83c	add	x23, x23, #0x1
000000000037a840	ldp	x9, x8, [x20, #0x40]
000000000037a844	sub	x8, x8, x9
000000000037a848	lsr	x8, x8, #2
000000000037a84c	cmp	x23, w8, sxtw
000000000037a850	b.lt	0x37a820
000000000037a854	ldr	x8, [x19]
000000000037a858	ldur	x8, [x8, #-0x18]
000000000037a85c	add	x0, x19, x8
000000000037a860	add	x8, sp, #0x8
000000000037a864	bl	0x575350 ; symbol stub for: __ZNKSt3__18ios_base6getlocEv
000000000037a868	adrp	x1, 768 ; 0x67a000
000000000037a86c	ldr	x1, [x1, #0x588] ; literal pool symbol address: __ZNSt3__15ctypeIcE2idE
000000000037a870	add	x0, sp, #0x8
000000000037a874	bl	0x575338 ; symbol stub for: __ZNKSt3__16locale9use_facetERNS0_2idE
000000000037a878	ldr	x8, [x0]
000000000037a87c	ldr	x8, [x8, #0x38]
000000000037a880	mov	w1, #0xa
000000000037a884	blr	x8
000000000037a888	mov	x19, x0
000000000037a88c	add	x0, sp, #0x8
000000000037a890	bl	0x575884 ; symbol stub for: __ZNSt3__16localeD1Ev
000000000037a894	adrp	x20, 768 ; 0x67a000
000000000037a898	ldr	x20, [x20, #0x578] ; literal pool symbol address: __ZNSt3__14coutE
000000000037a89c	mov	x0, x20
000000000037a8a0	mov	x1, x19
000000000037a8a4	bl	0x575644 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
000000000037a8a8	mov	x0, x20
000000000037a8ac	bl	0x575650 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5flushEv
000000000037a8b0	ldp	x29, x30, [sp, #0x40]
000000000037a8b4	ldp	x20, x19, [sp, #0x30]
000000000037a8b8	ldp	x22, x21, [sp, #0x20]
000000000037a8bc	ldp	x24, x23, [sp, #0x10]
000000000037a8c0	add	sp, sp, #0x50
000000000037a8c4	ret
000000000037a8c8	mov	x19, x0
000000000037a8cc	add	x0, sp, #0x8
000000000037a8d0	bl	0x575884 ; symbol stub for: __ZNSt3__16localeD1Ev
000000000037a8d4	mov	x0, x19
000000000037a8d8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `AtomExchangeType::AtomExchangeType()`

- **符号原名**：`__ZN16AtomExchangeTypeC2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：57 行

```asm
000000000037a5f8	stp	x24, x23, [sp, #-0x40]!
000000000037a5fc	stp	x22, x21, [sp, #0x10]
000000000037a600	stp	x20, x19, [sp, #0x20]
000000000037a604	stp	x29, x30, [sp, #0x30]
000000000037a608	add	x29, sp, #0x30
000000000037a60c	mov	x19, x0
000000000037a610	mov	x20, x0
000000000037a614	stp	xzr, xzr, [x20, #0x8]!
000000000037a618	str	xzr, [x20, #0x10]
000000000037a61c	mov	x21, x20
000000000037a620	str	xzr, [x21, #0x38]!
000000000037a624	stp	xzr, xzr, [x20, #0x40]
000000000037a628	movi.2d	v0, #0000000000000000
000000000037a62c	mov	x22, x20
000000000037a630	str	q0, [x22, #0x78]!
000000000037a634	add	x0, x20, #0xc0
000000000037a638	stur	q0, [x20, #0x88]
000000000037a63c	stur	q0, [x20, #0x98]
000000000037a640	mov	w1, #0x19
000000000037a644	bl	__ZNSt3__16vectorI8CouplingNS_9allocatorIS1_EEEC2Em
000000000037a648	mov	w8, #-0x1
000000000037a64c	str	w8, [x19]
000000000037a650	mov	x9, #0x880000000000
000000000037a654	movk	x9, #0x40b3, lsl #48
000000000037a658	dup.2d	v0, x9
000000000037a65c	str	q0, [x19, #0x20]
000000000037a660	str	x9, [x19, #0x30]
000000000037a664	str	wzr, [x19, #0x38]
000000000037a668	str	xzr, [x19, #0x58]
000000000037a66c	str	wzr, [x19, #0x60]
000000000037a670	str	x9, [x19, #0x68]
000000000037a674	str	wzr, [x19, #0xb0]
000000000037a678	str	xzr, [x19, #0xb8]
000000000037a67c	str	w8, [x19, #0xc0]
000000000037a680	adrp	x9, 541 ; 0x597000
000000000037a684	ldr	q0, [x9, #0xad0]
000000000037a688	str	q0, [x19, #0x70]
000000000037a68c	str	xzr, [x19, #0xe8]
000000000037a690	str	w8, [x19, #0xe0]
000000000037a694	mov	x0, x19
000000000037a698	ldp	x29, x30, [sp, #0x30]
000000000037a69c	ldp	x20, x19, [sp, #0x20]
000000000037a6a0	ldp	x22, x21, [sp, #0x10]
000000000037a6a4	ldp	x24, x23, [sp], #0x40
000000000037a6a8	ret
000000000037a6ac	mov	x23, x0
000000000037a6b0	ldrsb	w8, [x19, #0xaf]
000000000037a6b4	tbz	w8, #0x1f, 0x37a6c0
000000000037a6b8	ldr	x0, [x19, #0x98]
000000000037a6bc	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000037a6c0	mov	x0, x19
000000000037a6c4	mov	x1, x22
000000000037a6c8	mov	x2, x21
000000000037a6cc	mov	x3, x20
000000000037a6d0	bl	__ZN16AtomExchangeTypeC2Ev.cold.1
000000000037a6d4	mov	x0, x23
000000000037a6d8	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `AtomExchangeType::~AtomExchangeType()`

- **符号原名**：`__ZN16AtomExchangeTypeD2Ev`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：34 行

```asm
000000000037a6e0	sub	sp, sp, #0x30
000000000037a6e4	stp	x20, x19, [sp, #0x10]
000000000037a6e8	stp	x29, x30, [sp, #0x20]
000000000037a6ec	add	x29, sp, #0x20
000000000037a6f0	mov	x19, x0
000000000037a6f4	ldr	x0, [x0, #0xe8]
000000000037a6f8	cbz	x0, 0x37a704
000000000037a6fc	bl	__ZN10SortWeightD2Ev
000000000037a700	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000037a704	add	x8, x19, #0xc8
000000000037a708	str	x8, [sp, #0x8]
000000000037a70c	add	x0, sp, #0x8
000000000037a710	bl	__ZNSt3__16vectorI8CouplingNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
000000000037a714	ldrsb	w8, [x19, #0xaf]
000000000037a718	tbz	w8, #0x1f, 0x37a724
000000000037a71c	ldr	x0, [x19, #0x98]
000000000037a720	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000037a724	ldrsb	w8, [x19, #0x97]
000000000037a728	tbz	w8, #0x1f, 0x37a734
000000000037a72c	ldr	x0, [x19, #0x80]
000000000037a730	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000037a734	ldr	x0, [x19, #0x40]
000000000037a738	cbz	x0, 0x37a744
000000000037a73c	str	x0, [x19, #0x48]
000000000037a740	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000037a744	ldrsb	w8, [x19, #0x1f]
000000000037a748	tbz	w8, #0x1f, 0x37a754
000000000037a74c	ldr	x0, [x19, #0x8]
000000000037a750	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000037a754	mov	x0, x19
000000000037a758	ldp	x29, x30, [sp, #0x20]
000000000037a75c	ldp	x20, x19, [sp, #0x10]
000000000037a760	add	sp, sp, #0x30
000000000037a764	ret
```

### `AtomExchangeType::AtomExchangeType() (.cold.1)`

- **符号原名**：`__ZN16AtomExchangeTypeC2Ev.cold.1`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：26 行

```asm
0000000000572340	stp	x22, x21, [sp, #-0x30]!
0000000000572344	stp	x20, x19, [sp, #0x10]
0000000000572348	stp	x29, x30, [sp, #0x20]
000000000057234c	add	x29, sp, #0x20
0000000000572350	mov	x19, x3
0000000000572354	mov	x21, x2
0000000000572358	mov	x20, x0
000000000057235c	ldrsb	w8, [x0, #0x97]
0000000000572360	tbz	w8, #0x1f, 0x57236c
0000000000572364	ldr	x0, [x1]
0000000000572368	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000057236c	ldr	x0, [x21]
0000000000572370	cbz	x0, 0x57237c
0000000000572374	str	x0, [x20, #0x48]
0000000000572378	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000057237c	ldrsb	w8, [x20, #0x1f]
0000000000572380	tbnz	w8, #0x1f, 0x572394
0000000000572384	ldp	x29, x30, [sp, #0x20]
0000000000572388	ldp	x20, x19, [sp, #0x10]
000000000057238c	ldp	x22, x21, [sp], #0x30
0000000000572390	ret
0000000000572394	ldr	x0, [x19]
0000000000572398	ldp	x29, x30, [sp, #0x20]
000000000057239c	ldp	x20, x19, [sp, #0x10]
00000000005723a0	ldp	x22, x21, [sp], #0x30
00000000005723a4	b	0x5759a4 ; symbol stub for: __ZdlPv
```

### `AtomExchangeType::PrintWeight(std::__1::basic_ostream<char, std::__1::char_traits<char>>&, int)`

- **符号原名**：`__ZN16AtomExchangeType11PrintWeightERNSt3__113basic_ostreamIcNS0_11char_traitsIcEEEEi`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：21 行

```asm
000000000037a90c	stp	x20, x19, [sp, #-0x20]!
000000000037a910	stp	x29, x30, [sp, #0x10]
000000000037a914	add	x29, sp, #0x10
000000000037a918	mov	x19, x2
000000000037a91c	mov	x8, x1
000000000037a920	mov	x20, x0
000000000037a924	adrp	x1, 692 ; 0x62e000
000000000037a928	add	x1, x1, #0x8d1 ; literal pool for: "AtomIndex"
000000000037a92c	mov	x0, x8
000000000037a930	mov	w2, #0x9
000000000037a934	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000037a938	mov	x1, x19
000000000037a93c	bl	0x5756c8 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEi
000000000037a940	adrp	x1, 692 ; 0x62e000
000000000037a944	add	x1, x1, #0x847 ; literal pool for: " id="
000000000037a948	mov	w2, #0x4
000000000037a94c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000037a950	ldr	w1, [x20]
000000000037a954	ldp	x29, x30, [sp, #0x10]
000000000037a958	ldp	x20, x19, [sp], #0x20
000000000037a95c	b	0x5756c8 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEi
```

### `AtomExchangeType::InitSortWeight()`

- **符号原名**：`__ZN16AtomExchangeType14InitSortWeightEv`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：21 行

```asm
000000000037ba38	stp	x20, x19, [sp, #-0x20]!
000000000037ba3c	stp	x29, x30, [sp, #0x10]
000000000037ba40	add	x29, sp, #0x10
000000000037ba44	mov	x19, x0
000000000037ba48	mov	w0, #0x28
000000000037ba4c	bl	0x5759bc ; symbol stub for: __Znwm
000000000037ba50	mov	x20, x0
000000000037ba54	ldr	w1, [x19]
000000000037ba58	ldr	w2, [x19, #0x38]
000000000037ba5c	ldr	w3, [x19, #0xe0]
000000000037ba60	bl	__ZN10SortWeightC2Eiii
000000000037ba64	str	x20, [x19, #0xe8]
000000000037ba68	mov	x0, x20
000000000037ba6c	ldp	x29, x30, [sp, #0x10]
000000000037ba70	ldp	x20, x19, [sp], #0x20
000000000037ba74	ret
000000000037ba78	mov	x19, x0
000000000037ba7c	mov	x0, x20
000000000037ba80	bl	0x5759a4 ; symbol stub for: __ZdlPv
000000000037ba84	mov	x0, x19
000000000037ba88	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `AtomExchangeType::CompareTo(AtomExchangeType const&) const`

- **符号原名**：`__ZNK16AtomExchangeType9CompareToERKS_`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：12 行

```asm
000000000037a8dc	stp	x29, x30, [sp, #-0x10]!
000000000037a8e0	mov	x29, sp
000000000037a8e4	ldr	x8, [x0, #0xe8]
000000000037a8e8	ldr	x9, [x1, #0xe8]
000000000037a8ec	ldr	x0, [x8, #0x8]
000000000037a8f0	ldr	x1, [x9, #0x8]
000000000037a8f4	mov	w2, #0x0
000000000037a8f8	mov	w3, #0x0
000000000037a8fc	bl	__ZN10SortWeight4Node9CompareToEPS0_ii
000000000037a900	neg	w0, w0
000000000037a904	ldp	x29, x30, [sp], #0x10
000000000037a908	ret
```

