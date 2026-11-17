# 类反汇编规范：`ccXmlWriter`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：6

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ccXmlWriter::WriteHeader()` | 71 | Complex |
| `ccXmlWriter::WriteTrailer()` | 40 | Complex |
| `ccXmlWriter::SendLine(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 283 | Complex |
| `ccXmlWriter::StartSection(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, bool)` | 76 | Complex |
| `ccXmlWriter::CloseSection()` | 18 | Medium |
| `ccXmlWriter::EndSection(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 73 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ccXmlWriter::SendLine(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN11ccXmlWriter8SendLineERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：283 行

```asm
00000000006d4620	sub	sp, sp, #0x190
00000000006d4624	stp	x28, x27, [sp, #0x130]
00000000006d4628	stp	x26, x25, [sp, #0x140]
00000000006d462c	stp	x24, x23, [sp, #0x150]
00000000006d4630	stp	x22, x21, [sp, #0x160]
00000000006d4634	stp	x20, x19, [sp, #0x170]
00000000006d4638	stp	x29, x30, [sp, #0x180]
00000000006d463c	add	x29, sp, #0x180
00000000006d4640	mov	x19, x0
00000000006d4644	sub	x20, x29, #0x70
00000000006d4648	ldrsb	w8, [x1, #0x17]
00000000006d464c	tbnz	w8, #0x1f, 0x6d4664
00000000006d4650	ldr	q0, [x1]
00000000006d4654	str	q0, [x20]
00000000006d4658	ldr	x8, [x1, #0x10]
00000000006d465c	stur	x8, [x29, #-0x60]
00000000006d4660	b	0x6d4674
00000000006d4664	ldp	x8, x2, [x1]
00000000006d4668	sub	x0, x29, #0x70
00000000006d466c	mov	x1, x8
00000000006d4670	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000006d4674	sub	x0, x29, #0x70
00000000006d4678	bl	__ZL15SanitizeXmlLineRNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE
00000000006d467c	ldrb	w8, [x19, #0x8]
00000000006d4680	cbz	w8, 0x6d470c
00000000006d4684	adrp	x1, 581 ; 0x919000
00000000006d4688	add	x1, x1, #0x28b ; literal pool for: "\015"
00000000006d468c	adrp	x2, 577 ; 0x915000
00000000006d4690	add	x2, x2, #0x6c1 ; literal pool for: " "
00000000006d4694	add	x8, sp, #0x38
00000000006d4698	sub	x0, x29, #0x70
00000000006d469c	mov	w3, #0x1
00000000006d46a0	mov	w4, #0x0
00000000006d46a4	bl	__ZN2cs11str_replaceERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEPKcSA_NS_11csMatchCaseEb
00000000006d46a8	ldursb	w8, [x29, #-0x59]
00000000006d46ac	tbz	w8, #0x1f, 0x6d46b8
00000000006d46b0	ldur	x0, [x29, #-0x70]
00000000006d46b4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006d46b8	ldur	q0, [sp, #0x38]
00000000006d46bc	str	q0, [x20]
00000000006d46c0	ldr	x8, [sp, #0x48]
00000000006d46c4	stur	x8, [x29, #-0x60]
00000000006d46c8	adrp	x1, 580 ; 0x918000
00000000006d46cc	add	x1, x1, #0xff8 ; literal pool for: "\n"
00000000006d46d0	adrp	x2, 577 ; 0x915000
00000000006d46d4	add	x2, x2, #0x6c1 ; literal pool for: " "
00000000006d46d8	add	x8, sp, #0x38
00000000006d46dc	sub	x0, x29, #0x70
00000000006d46e0	mov	w3, #0x1
00000000006d46e4	mov	w4, #0x0
00000000006d46e8	bl	__ZN2cs11str_replaceERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEPKcSA_NS_11csMatchCaseEb
00000000006d46ec	ldursb	w8, [x29, #-0x59]
00000000006d46f0	tbz	w8, #0x1f, 0x6d46fc
00000000006d46f4	ldur	x0, [x29, #-0x70]
00000000006d46f8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006d46fc	ldur	q0, [sp, #0x38]
00000000006d4700	str	q0, [x20]
00000000006d4704	ldr	x8, [sp, #0x48]
00000000006d4708	stur	x8, [x29, #-0x60]
00000000006d470c	sub	x0, x29, #0x70
00000000006d4710	mov	w1, #0xd
00000000006d4714	mov	x2, #0x0
00000000006d4718	bl	0x888b3c ; symbol stub for: __ZNKSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE4findEcm
00000000006d471c	cmn	x0, #0x1
00000000006d4720	b.ne	0x6d473c
00000000006d4724	sub	x0, x29, #0x70
00000000006d4728	mov	w1, #0xa
00000000006d472c	mov	x2, #0x0
00000000006d4730	bl	0x888b3c ; symbol stub for: __ZNKSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE4findEcm
00000000006d4734	cmn	x0, #0x1
00000000006d4738	b.eq	0x6d4920
00000000006d473c	adrp	x2, 579 ; 0x917000
00000000006d4740	add	x2, x2, #0x854 ; literal pool for: "\015\n"
00000000006d4744	add	x0, sp, #0x38
00000000006d4748	sub	x1, x29, #0x70
00000000006d474c	mov	w3, #0x3
00000000006d4750	bl	__ZN2cs11csTokenizerC1ERKNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEEPKcj
00000000006d4754	stp	xzr, xzr, [sp, #0x20]
00000000006d4758	str	xzr, [sp, #0x30]
00000000006d475c	adrp	x20, 617 ; 0x93d000
00000000006d4760	add	x20, x20, #0x11 ; literal pool for: "<n v=\""
00000000006d4764	stp	xzr, xzr, [sp, #0x8]
00000000006d4768	adrp	x21, 617 ; 0x93d000
00000000006d476c	add	x21, x21, #0x18 ; literal pool for: "\">"
00000000006d4770	add	x26, sp, #0x20
00000000006d4774	str	xzr, [sp, #0x18]
00000000006d4778	adrp	x22, 617 ; 0x93d000
00000000006d477c	add	x22, x22, #0x1b ; literal pool for: "</n>"
00000000006d4780	adrp	x23, 720 ; 0x9a4000
00000000006d4784	ldr	x23, [x23, #0x768] ; literal pool symbol address: __ZNSt3__15ctypeIcE2idE
00000000006d4788	add	x0, sp, #0x38
00000000006d478c	add	x1, sp, #0x20
00000000006d4790	mov	x2, #0x0
00000000006d4794	mov	x3, #0x0
00000000006d4798	bl	__ZN2cs11csTokenizer4NextERNSt3__112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEEPcS9_
00000000006d479c	mov	x8, x0
00000000006d47a0	ldr	x0, [x19]
00000000006d47a4	cbz	w8, 0x6d4850
00000000006d47a8	mov	x1, x20
00000000006d47ac	mov	w2, #0x6
00000000006d47b0	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000006d47b4	mov	x24, x0
00000000006d47b8	ldrsb	w8, [sp, #0x37]
00000000006d47bc	ldr	x9, [sp, #0x20]
00000000006d47c0	cmp	w8, #0x0
00000000006d47c4	csel	x25, x9, x26, lt
00000000006d47c8	mov	x0, x25
00000000006d47cc	bl	0x889ba4 ; symbol stub for: _strlen
00000000006d47d0	mov	x2, x0
00000000006d47d4	mov	x0, x24
00000000006d47d8	mov	x1, x25
00000000006d47dc	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000006d47e0	mov	x1, x21
00000000006d47e4	mov	w2, #0x2
00000000006d47e8	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000006d47ec	mov	x24, x0
00000000006d47f0	ldr	x8, [x0]
00000000006d47f4	ldur	x8, [x8, #-0x18]
00000000006d47f8	add	x0, x0, x8
00000000006d47fc	sub	x8, x29, #0x58
00000000006d4800	bl	0x888b84 ; symbol stub for: __ZNKSt3__18ios_base6getlocEv
00000000006d4804	sub	x0, x29, #0x58
00000000006d4808	mov	x1, x23
00000000006d480c	bl	0x888b78 ; symbol stub for: __ZNKSt3__16locale9use_facetERNS0_2idE
00000000006d4810	ldr	x8, [x0]
00000000006d4814	ldr	x8, [x8, #0x38]
00000000006d4818	mov	w1, #0xa
00000000006d481c	blr	x8
00000000006d4820	mov	x25, x0
00000000006d4824	sub	x0, x29, #0x58
00000000006d4828	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
00000000006d482c	mov	x0, x24
00000000006d4830	mov	x1, x25
00000000006d4834	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
00000000006d4838	mov	x0, x24
00000000006d483c	bl	0x888f08 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5flushEv
00000000006d4840	add	x0, sp, #0x8
00000000006d4844	mov	x1, x22
00000000006d4848	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000006d484c	b	0x6d4788
00000000006d4850	ldrb	w8, [sp, #0x1f]
00000000006d4854	sxtb	w9, w8
00000000006d4858	ldp	x10, x11, [sp, #0x8]
00000000006d485c	cmp	w9, #0x0
00000000006d4860	add	x9, sp, #0x8
00000000006d4864	csel	x1, x10, x9, lt
00000000006d4868	csel	x2, x11, x8, lt
00000000006d486c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000006d4870	mov	x19, x0
00000000006d4874	ldr	x8, [x0]
00000000006d4878	ldur	x8, [x8, #-0x18]
00000000006d487c	add	x0, x0, x8
00000000006d4880	sub	x8, x29, #0x58
00000000006d4884	bl	0x888b84 ; symbol stub for: __ZNKSt3__18ios_base6getlocEv
00000000006d4888	adrp	x1, 720 ; 0x9a4000
00000000006d488c	ldr	x1, [x1, #0x768] ; literal pool symbol address: __ZNSt3__15ctypeIcE2idE
00000000006d4890	sub	x0, x29, #0x58
00000000006d4894	bl	0x888b78 ; symbol stub for: __ZNKSt3__16locale9use_facetERNS0_2idE
00000000006d4898	ldr	x8, [x0]
00000000006d489c	ldr	x8, [x8, #0x38]
00000000006d48a0	mov	w1, #0xa
00000000006d48a4	blr	x8
00000000006d48a8	mov	x20, x0
00000000006d48ac	sub	x0, x29, #0x58
00000000006d48b0	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
00000000006d48b4	mov	x0, x19
00000000006d48b8	mov	x1, x20
00000000006d48bc	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
00000000006d48c0	mov	x0, x19
00000000006d48c4	bl	0x888f08 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5flushEv
00000000006d48c8	ldrsb	w8, [sp, #0x1f]
00000000006d48cc	tbz	w8, #0x1f, 0x6d48d8
00000000006d48d0	ldr	x0, [sp, #0x8]
00000000006d48d4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006d48d8	ldrsb	w8, [sp, #0x37]
00000000006d48dc	tbz	w8, #0x1f, 0x6d48e8
00000000006d48e0	ldr	x0, [sp, #0x20]
00000000006d48e4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006d48e8	add	x0, sp, #0x38
00000000006d48ec	bl	__ZN2cs11csTokenizerD2Ev
00000000006d48f0	ldursb	w8, [x29, #-0x59]
00000000006d48f4	tbz	w8, #0x1f, 0x6d4900
00000000006d48f8	ldur	x0, [x29, #-0x70]
00000000006d48fc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006d4900	ldp	x29, x30, [sp, #0x180]
00000000006d4904	ldp	x20, x19, [sp, #0x170]
00000000006d4908	ldp	x22, x21, [sp, #0x160]
00000000006d490c	ldp	x24, x23, [sp, #0x150]
00000000006d4910	ldp	x26, x25, [sp, #0x140]
00000000006d4914	ldp	x28, x27, [sp, #0x130]
00000000006d4918	add	sp, sp, #0x190
00000000006d491c	ret
00000000006d4920	ldrb	w8, [x19, #0x8]
00000000006d4924	cbnz	w8, 0x6d493c
00000000006d4928	ldr	x0, [x19]
00000000006d492c	adrp	x1, 617 ; 0x93d000
00000000006d4930	add	x1, x1, #0x9 ; literal pool for: "<n "
00000000006d4934	mov	w2, #0x3
00000000006d4938	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000006d493c	ldr	x0, [x19]
00000000006d4940	adrp	x1, 617 ; 0x93d000
00000000006d4944	add	x1, x1, #0xd ; literal pool for: "v=\""
00000000006d4948	mov	w2, #0x3
00000000006d494c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000006d4950	mov	x20, x0
00000000006d4954	ldursb	w8, [x29, #-0x59]
00000000006d4958	ldur	x9, [x29, #-0x70]
00000000006d495c	cmp	w8, #0x0
00000000006d4960	sub	x8, x29, #0x70
00000000006d4964	csel	x21, x9, x8, lt
00000000006d4968	mov	x0, x21
00000000006d496c	bl	0x889ba4 ; symbol stub for: _strlen
00000000006d4970	mov	x2, x0
00000000006d4974	mov	x0, x20
00000000006d4978	mov	x1, x21
00000000006d497c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000006d4980	mov	w8, #0x22
00000000006d4984	strb	w8, [sp, #0x38]
00000000006d4988	add	x1, sp, #0x38
00000000006d498c	mov	w2, #0x1
00000000006d4990	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000006d4994	ldrb	w8, [x19, #0x8]
00000000006d4998	cbnz	w8, 0x6d49b0
00000000006d499c	ldr	x0, [x19]
00000000006d49a0	adrp	x1, 581 ; 0x919000
00000000006d49a4	add	x1, x1, #0x691 ; literal pool for: "/>"
00000000006d49a8	mov	w2, #0x2
00000000006d49ac	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000006d49b0	ldr	x19, [x19]
00000000006d49b4	ldr	x8, [x19]
00000000006d49b8	ldur	x8, [x8, #-0x18]
00000000006d49bc	add	x0, x19, x8
00000000006d49c0	add	x8, sp, #0x38
00000000006d49c4	bl	0x888b84 ; symbol stub for: __ZNKSt3__18ios_base6getlocEv
00000000006d49c8	adrp	x1, 720 ; 0x9a4000
00000000006d49cc	ldr	x1, [x1, #0x768] ; literal pool symbol address: __ZNSt3__15ctypeIcE2idE
00000000006d49d0	add	x0, sp, #0x38
00000000006d49d4	bl	0x888b78 ; symbol stub for: __ZNKSt3__16locale9use_facetERNS0_2idE
00000000006d49d8	ldr	x8, [x0]
00000000006d49dc	ldr	x8, [x8, #0x38]
00000000006d49e0	mov	w1, #0xa
00000000006d49e4	blr	x8
00000000006d49e8	mov	x20, x0
00000000006d49ec	add	x0, sp, #0x38
00000000006d49f0	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
00000000006d49f4	mov	x0, x19
00000000006d49f8	mov	x1, x20
00000000006d49fc	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
00000000006d4a00	mov	x0, x19
00000000006d4a04	bl	0x888f08 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5flushEv
; ... (truncated 33 instructions)
```

### `ccXmlWriter::StartSection(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, bool)`

- **符号原名**：`__ZN11ccXmlWriter12StartSectionERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：76 行

```asm
00000000006d4c44	sub	sp, sp, #0x40
00000000006d4c48	stp	x22, x21, [sp, #0x10]
00000000006d4c4c	stp	x20, x19, [sp, #0x20]
00000000006d4c50	stp	x29, x30, [sp, #0x30]
00000000006d4c54	add	x29, sp, #0x30
00000000006d4c58	mov	x20, x2
00000000006d4c5c	mov	x21, x1
00000000006d4c60	mov	x19, x0
00000000006d4c64	ldrb	w8, [x0, #0x8]
00000000006d4c68	cbz	w8, 0x6d4c88
00000000006d4c6c	ldr	x0, [x19]
00000000006d4c70	mov	w8, #0x3e
00000000006d4c74	strb	w8, [sp, #0x5]
00000000006d4c78	add	x1, sp, #0x5
00000000006d4c7c	mov	w2, #0x1
00000000006d4c80	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000006d4c84	strb	wzr, [x19, #0x8]
00000000006d4c88	ldr	x0, [x19]
00000000006d4c8c	mov	w8, #0x3c
00000000006d4c90	strb	w8, [sp, #0x6]
00000000006d4c94	add	x1, sp, #0x6
00000000006d4c98	mov	w2, #0x1
00000000006d4c9c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000006d4ca0	mov	x22, x0
00000000006d4ca4	ldrsb	w8, [x21, #0x17]
00000000006d4ca8	ldr	x9, [x21]
00000000006d4cac	cmp	w8, #0x0
00000000006d4cb0	csel	x21, x9, x21, lt
00000000006d4cb4	mov	x0, x21
00000000006d4cb8	bl	0x889ba4 ; symbol stub for: _strlen
00000000006d4cbc	mov	x2, x0
00000000006d4cc0	mov	x0, x22
00000000006d4cc4	mov	x1, x21
00000000006d4cc8	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000006d4ccc	mov	x21, x0
00000000006d4cd0	ldr	x8, [x0]
00000000006d4cd4	ldur	x8, [x8, #-0x18]
00000000006d4cd8	add	x0, x0, x8
00000000006d4cdc	add	x8, sp, #0x8
00000000006d4ce0	bl	0x888b84 ; symbol stub for: __ZNKSt3__18ios_base6getlocEv
00000000006d4ce4	adrp	x1, 720 ; 0x9a4000
00000000006d4ce8	ldr	x1, [x1, #0x768] ; literal pool symbol address: __ZNSt3__15ctypeIcE2idE
00000000006d4cec	add	x0, sp, #0x8
00000000006d4cf0	bl	0x888b78 ; symbol stub for: __ZNKSt3__16locale9use_facetERNS0_2idE
00000000006d4cf4	ldr	x8, [x0]
00000000006d4cf8	ldr	x8, [x8, #0x38]
00000000006d4cfc	mov	w1, #0xa
00000000006d4d00	blr	x8
00000000006d4d04	mov	x22, x0
00000000006d4d08	add	x0, sp, #0x8
00000000006d4d0c	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
00000000006d4d10	mov	x0, x21
00000000006d4d14	mov	x1, x22
00000000006d4d18	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
00000000006d4d1c	mov	x0, x21
00000000006d4d20	bl	0x888f08 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5flushEv
00000000006d4d24	mov	w8, #0x1
00000000006d4d28	strb	w8, [x19, #0x8]
00000000006d4d2c	tbnz	w20, #0x0, 0x6d4d4c
00000000006d4d30	ldr	x0, [x19]
00000000006d4d34	mov	w8, #0x3e
00000000006d4d38	strb	w8, [sp, #0x7]
00000000006d4d3c	add	x1, sp, #0x7
00000000006d4d40	mov	w2, #0x1
00000000006d4d44	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000006d4d48	strb	wzr, [x19, #0x8]
00000000006d4d4c	ldp	x29, x30, [sp, #0x30]
00000000006d4d50	ldp	x20, x19, [sp, #0x20]
00000000006d4d54	ldp	x22, x21, [sp, #0x10]
00000000006d4d58	add	sp, sp, #0x40
00000000006d4d5c	ret
00000000006d4d60	mov	x19, x0
00000000006d4d64	add	x0, sp, #0x8
00000000006d4d68	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
00000000006d4d6c	mov	x0, x19
00000000006d4d70	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccXmlWriter::EndSection(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN11ccXmlWriter10EndSectionERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：73 行

```asm
00000000006d4dbc	sub	sp, sp, #0x30
00000000006d4dc0	stp	x20, x19, [sp, #0x10]
00000000006d4dc4	stp	x29, x30, [sp, #0x20]
00000000006d4dc8	add	x29, sp, #0x20
00000000006d4dcc	mov	x19, x1
00000000006d4dd0	mov	x20, x0
00000000006d4dd4	ldrb	w8, [x0, #0x8]
00000000006d4dd8	cbz	w8, 0x6d4df8
00000000006d4ddc	ldr	x0, [x20]
00000000006d4de0	mov	w8, #0x3e
00000000006d4de4	strb	w8, [sp, #0x4]
00000000006d4de8	add	x1, sp, #0x4
00000000006d4dec	mov	w2, #0x1
00000000006d4df0	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000006d4df4	strb	wzr, [x20, #0x8]
00000000006d4df8	ldr	x0, [x20]
00000000006d4dfc	mov	w8, #0x3c
00000000006d4e00	strb	w8, [sp, #0x5]
00000000006d4e04	add	x1, sp, #0x5
00000000006d4e08	mov	w2, #0x1
00000000006d4e0c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000006d4e10	mov	w8, #0x2f
00000000006d4e14	strb	w8, [sp, #0x6]
00000000006d4e18	add	x1, sp, #0x6
00000000006d4e1c	mov	w2, #0x1
00000000006d4e20	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000006d4e24	mov	x20, x0
00000000006d4e28	ldrsb	w8, [x19, #0x17]
00000000006d4e2c	ldr	x9, [x19]
00000000006d4e30	cmp	w8, #0x0
00000000006d4e34	csel	x19, x9, x19, lt
00000000006d4e38	mov	x0, x19
00000000006d4e3c	bl	0x889ba4 ; symbol stub for: _strlen
00000000006d4e40	mov	x2, x0
00000000006d4e44	mov	x0, x20
00000000006d4e48	mov	x1, x19
00000000006d4e4c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000006d4e50	mov	w8, #0x3e
00000000006d4e54	strb	w8, [sp, #0x7]
00000000006d4e58	add	x1, sp, #0x7
00000000006d4e5c	mov	w2, #0x1
00000000006d4e60	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000006d4e64	mov	x19, x0
00000000006d4e68	ldr	x8, [x0]
00000000006d4e6c	ldur	x8, [x8, #-0x18]
00000000006d4e70	add	x0, x0, x8
00000000006d4e74	add	x8, sp, #0x8
00000000006d4e78	bl	0x888b84 ; symbol stub for: __ZNKSt3__18ios_base6getlocEv
00000000006d4e7c	adrp	x1, 720 ; 0x9a4000
00000000006d4e80	ldr	x1, [x1, #0x768] ; literal pool symbol address: __ZNSt3__15ctypeIcE2idE
00000000006d4e84	add	x0, sp, #0x8
00000000006d4e88	bl	0x888b78 ; symbol stub for: __ZNKSt3__16locale9use_facetERNS0_2idE
00000000006d4e8c	ldr	x8, [x0]
00000000006d4e90	ldr	x8, [x8, #0x38]
00000000006d4e94	mov	w1, #0xa
00000000006d4e98	blr	x8
00000000006d4e9c	mov	x20, x0
00000000006d4ea0	add	x0, sp, #0x8
00000000006d4ea4	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
00000000006d4ea8	mov	x0, x19
00000000006d4eac	mov	x1, x20
00000000006d4eb0	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
00000000006d4eb4	mov	x0, x19
00000000006d4eb8	bl	0x888f08 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5flushEv
00000000006d4ebc	ldp	x29, x30, [sp, #0x20]
00000000006d4ec0	ldp	x20, x19, [sp, #0x10]
00000000006d4ec4	add	sp, sp, #0x30
00000000006d4ec8	ret
00000000006d4ecc	mov	x19, x0
00000000006d4ed0	add	x0, sp, #0x8
00000000006d4ed4	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
00000000006d4ed8	mov	x0, x19
00000000006d4edc	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccXmlWriter::WriteHeader()`

- **符号原名**：`__ZN11ccXmlWriter11WriteHeaderEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：71 行

```asm
00000000006d4464	sub	sp, sp, #0x40
00000000006d4468	stp	x22, x21, [sp, #0x10]
00000000006d446c	stp	x20, x19, [sp, #0x20]
00000000006d4470	stp	x29, x30, [sp, #0x30]
00000000006d4474	add	x29, sp, #0x30
00000000006d4478	mov	x19, x0
00000000006d447c	ldr	x0, [x0]
00000000006d4480	adrp	x1, 589 ; 0x921000
00000000006d4484	add	x1, x1, #0xcd4 ; literal pool for: "<?xml version=\"1.0\" encoding=\"UTF-8\" ?>"
00000000006d4488	mov	w2, #0x27
00000000006d448c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000006d4490	mov	x20, x0
00000000006d4494	ldr	x8, [x0]
00000000006d4498	ldur	x8, [x8, #-0x18]
00000000006d449c	add	x0, x0, x8
00000000006d44a0	add	x8, sp, #0x8
00000000006d44a4	bl	0x888b84 ; symbol stub for: __ZNKSt3__18ios_base6getlocEv
00000000006d44a8	adrp	x1, 720 ; 0x9a4000
00000000006d44ac	ldr	x1, [x1, #0x768] ; literal pool symbol address: __ZNSt3__15ctypeIcE2idE
00000000006d44b0	add	x0, sp, #0x8
00000000006d44b4	bl	0x888b78 ; symbol stub for: __ZNKSt3__16locale9use_facetERNS0_2idE
00000000006d44b8	ldr	x8, [x0]
00000000006d44bc	ldr	x8, [x8, #0x38]
00000000006d44c0	mov	w1, #0xa
00000000006d44c4	blr	x8
00000000006d44c8	mov	x21, x0
00000000006d44cc	add	x0, sp, #0x8
00000000006d44d0	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
00000000006d44d4	mov	x0, x20
00000000006d44d8	mov	x1, x21
00000000006d44dc	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
00000000006d44e0	mov	x0, x20
00000000006d44e4	bl	0x888f08 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5flushEv
00000000006d44e8	ldr	x0, [x19]
00000000006d44ec	adrp	x1, 616 ; 0x93c000
00000000006d44f0	add	x1, x1, #0xff2 ; literal pool for: "<Log_file>"
00000000006d44f4	mov	w2, #0xa
00000000006d44f8	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000006d44fc	mov	x19, x0
00000000006d4500	ldr	x8, [x0]
00000000006d4504	ldur	x8, [x8, #-0x18]
00000000006d4508	add	x0, x0, x8
00000000006d450c	add	x8, sp, #0x8
00000000006d4510	bl	0x888b84 ; symbol stub for: __ZNKSt3__18ios_base6getlocEv
00000000006d4514	adrp	x1, 720 ; 0x9a4000
00000000006d4518	ldr	x1, [x1, #0x768] ; literal pool symbol address: __ZNSt3__15ctypeIcE2idE
00000000006d451c	add	x0, sp, #0x8
00000000006d4520	bl	0x888b78 ; symbol stub for: __ZNKSt3__16locale9use_facetERNS0_2idE
00000000006d4524	ldr	x8, [x0]
00000000006d4528	ldr	x8, [x8, #0x38]
00000000006d452c	mov	w1, #0xa
00000000006d4530	blr	x8
00000000006d4534	mov	x20, x0
00000000006d4538	add	x0, sp, #0x8
00000000006d453c	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
00000000006d4540	mov	x0, x19
00000000006d4544	mov	x1, x20
00000000006d4548	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
00000000006d454c	mov	x0, x19
00000000006d4550	bl	0x888f08 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5flushEv
00000000006d4554	ldp	x29, x30, [sp, #0x30]
00000000006d4558	ldp	x20, x19, [sp, #0x20]
00000000006d455c	ldp	x22, x21, [sp, #0x10]
00000000006d4560	add	sp, sp, #0x40
00000000006d4564	ret
00000000006d4568	b	0x6d456c
00000000006d456c	mov	x19, x0
00000000006d4570	add	x0, sp, #0x8
00000000006d4574	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
00000000006d4578	mov	x0, x19
00000000006d457c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccXmlWriter::WriteTrailer()`

- **符号原名**：`__ZN11ccXmlWriter12WriteTrailerEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：40 行

```asm
00000000006d4580	sub	sp, sp, #0x30
00000000006d4584	stp	x20, x19, [sp, #0x10]
00000000006d4588	stp	x29, x30, [sp, #0x20]
00000000006d458c	add	x29, sp, #0x20
00000000006d4590	ldr	x0, [x0]
00000000006d4594	adrp	x1, 616 ; 0x93c000
00000000006d4598	add	x1, x1, #0xffd ; literal pool for: "</Log_file>"
00000000006d459c	mov	w2, #0xb
00000000006d45a0	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000006d45a4	mov	x19, x0
00000000006d45a8	ldr	x8, [x0]
00000000006d45ac	ldur	x8, [x8, #-0x18]
00000000006d45b0	add	x0, x0, x8
00000000006d45b4	add	x8, sp, #0x8
00000000006d45b8	bl	0x888b84 ; symbol stub for: __ZNKSt3__18ios_base6getlocEv
00000000006d45bc	adrp	x1, 720 ; 0x9a4000
00000000006d45c0	ldr	x1, [x1, #0x768] ; literal pool symbol address: __ZNSt3__15ctypeIcE2idE
00000000006d45c4	add	x0, sp, #0x8
00000000006d45c8	bl	0x888b78 ; symbol stub for: __ZNKSt3__16locale9use_facetERNS0_2idE
00000000006d45cc	ldr	x8, [x0]
00000000006d45d0	ldr	x8, [x8, #0x38]
00000000006d45d4	mov	w1, #0xa
00000000006d45d8	blr	x8
00000000006d45dc	mov	x20, x0
00000000006d45e0	add	x0, sp, #0x8
00000000006d45e4	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
00000000006d45e8	mov	x0, x19
00000000006d45ec	mov	x1, x20
00000000006d45f0	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
00000000006d45f4	mov	x0, x19
00000000006d45f8	bl	0x888f08 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5flushEv
00000000006d45fc	ldp	x29, x30, [sp, #0x20]
00000000006d4600	ldp	x20, x19, [sp, #0x10]
00000000006d4604	add	sp, sp, #0x30
00000000006d4608	ret
00000000006d460c	mov	x19, x0
00000000006d4610	add	x0, sp, #0x8
00000000006d4614	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
00000000006d4618	mov	x0, x19
00000000006d461c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccXmlWriter::CloseSection()`

- **符号原名**：`__ZN11ccXmlWriter12CloseSectionEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：18 行

```asm
00000000006d4d74	sub	sp, sp, #0x30
00000000006d4d78	stp	x20, x19, [sp, #0x10]
00000000006d4d7c	stp	x29, x30, [sp, #0x20]
00000000006d4d80	add	x29, sp, #0x20
00000000006d4d84	ldrb	w8, [x0, #0x8]
00000000006d4d88	cbz	w8, 0x6d4dac
00000000006d4d8c	mov	x19, x0
00000000006d4d90	ldr	x0, [x0]
00000000006d4d94	mov	w8, #0x3e
00000000006d4d98	strb	w8, [sp, #0xf]
00000000006d4d9c	add	x1, sp, #0xf
00000000006d4da0	mov	w2, #0x1
00000000006d4da4	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000006d4da8	strb	wzr, [x19, #0x8]
00000000006d4dac	ldp	x29, x30, [sp, #0x20]
00000000006d4db0	ldp	x20, x19, [sp, #0x10]
00000000006d4db4	add	sp, sp, #0x30
00000000006d4db8	ret
```

