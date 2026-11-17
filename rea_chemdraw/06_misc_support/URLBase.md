# 类反汇编规范：`URLBase`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：11

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `URLBase::DecodeURL(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 52 | Complex |
| `URLBase::~URLBase()` | 1 | Trivial/Inline |
| `URLBase::~URLBase()` | 1 | Trivial/Inline |
| `URLBase::~URLBase()` | 1 | Trivial/Inline |
| `URLBase::GetPathWithQueryString() const` | 81 | Complex |
| `URLBase::GetOrigin() const` | 35 | Complex |
| `URLBase::GetOriginWithPath() const` | 35 | Complex |
| `URLBase::URLWithCacheBusterQuery() const` | 76 | Complex |
| `URLBase::EncodeURLComponent(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 235 | Complex |
| `URLBase::IsWebURL() const` | 140 | Complex |
| `URLBase::ParseAsQuery(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 180 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `URLBase::EncodeURLComponent(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN7URLBase18EncodeURLComponentERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：235 行

```asm
000000000061f790	stp	x28, x27, [sp, #-0x60]!
000000000061f794	stp	x26, x25, [sp, #0x10]
000000000061f798	stp	x24, x23, [sp, #0x20]
000000000061f79c	stp	x22, x21, [sp, #0x30]
000000000061f7a0	stp	x20, x19, [sp, #0x40]
000000000061f7a4	stp	x29, x30, [sp, #0x50]
000000000061f7a8	add	x29, sp, #0x50
000000000061f7ac	sub	sp, sp, #0x220
000000000061f7b0	mov	x20, x0
000000000061f7b4	str	x8, [sp]
000000000061f7b8	adrp	x8, 901 ; 0x9a4000
000000000061f7bc	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
000000000061f7c0	ldr	x8, [x8]
000000000061f7c4	stur	x8, [x29, #-0x60]
000000000061f7c8	adrp	x8, 977 ; 0x9f0000
000000000061f7cc	add	x8, x8, #0xb78
000000000061f7d0	ldaprb	w8, [x8]
000000000061f7d4	tbz	w8, #0x0, 0x61fac0
000000000061f7d8	adrp	x8, 977 ; 0x9f0000
000000000061f7dc	ldr	x8, [x8, #0xb70]
000000000061f7e0	cbnz	x8, 0x61f864
000000000061f7e4	mov	w8, #0x2d
000000000061f7e8	strb	w8, [sp, #0x18]
000000000061f7ec	adrp	x21, 977 ; 0x9f0000
000000000061f7f0	add	x21, x21, #0xb60
000000000061f7f4	add	x1, sp, #0x18
000000000061f7f8	add	x2, sp, #0x18
000000000061f7fc	mov	x0, x21
000000000061f800	bl	__ZNSt3__16__treeIcNS_4lessIcEENS_9allocatorIcEEE25__emplace_unique_key_argsIcJcEEENS_4pairINS_15__tree_iteratorIcPNS_11__tree_nodeIcPvEElEEbEERKT_DpOT0_
000000000061f804	mov	w8, #0x5f
000000000061f808	strb	w8, [sp, #0x18]
000000000061f80c	add	x1, sp, #0x18
000000000061f810	add	x2, sp, #0x18
000000000061f814	mov	x0, x21
000000000061f818	bl	__ZNSt3__16__treeIcNS_4lessIcEENS_9allocatorIcEEE25__emplace_unique_key_argsIcJcEEENS_4pairINS_15__tree_iteratorIcPNS_11__tree_nodeIcPvEElEEbEERKT_DpOT0_
000000000061f81c	mov	w8, #0x2e
000000000061f820	strb	w8, [sp, #0x18]
000000000061f824	add	x1, sp, #0x18
000000000061f828	add	x2, sp, #0x18
000000000061f82c	mov	x0, x21
000000000061f830	bl	__ZNSt3__16__treeIcNS_4lessIcEENS_9allocatorIcEEE25__emplace_unique_key_argsIcJcEEENS_4pairINS_15__tree_iteratorIcPNS_11__tree_nodeIcPvEElEEbEERKT_DpOT0_
000000000061f834	mov	w8, #0x7e
000000000061f838	strb	w8, [sp, #0x18]
000000000061f83c	add	x1, sp, #0x18
000000000061f840	add	x2, sp, #0x18
000000000061f844	mov	x0, x21
000000000061f848	bl	__ZNSt3__16__treeIcNS_4lessIcEENS_9allocatorIcEEE25__emplace_unique_key_argsIcJcEEENS_4pairINS_15__tree_iteratorIcPNS_11__tree_nodeIcPvEElEEbEERKT_DpOT0_
000000000061f84c	mov	w8, #0x2c
000000000061f850	strb	w8, [sp, #0x18]
000000000061f854	add	x1, sp, #0x18
000000000061f858	add	x2, sp, #0x18
000000000061f85c	mov	x0, x21
000000000061f860	bl	__ZNSt3__16__treeIcNS_4lessIcEENS_9allocatorIcEEE25__emplace_unique_key_argsIcJcEEENS_4pairINS_15__tree_iteratorIcPNS_11__tree_nodeIcPvEElEEbEERKT_DpOT0_
000000000061f864	add	x0, sp, #0x18
000000000061f868	bl	__ZNSt3__118basic_stringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006Ev
000000000061f86c	ldrb	w8, [x20, #0x17]
000000000061f870	sxtb	w9, w8
000000000061f874	ldp	x10, x11, [x20]
000000000061f878	cmp	w9, #0x0
000000000061f87c	csel	x28, x10, x20, lt
000000000061f880	csel	x8, x11, x8, lt
000000000061f884	cbz	x8, 0x61fa18
000000000061f888	add	x27, sp, #0x130
000000000061f88c	add	x19, x28, x8
000000000061f890	add	x8, sp, #0x18
000000000061f894	add	x20, x8, #0x10
000000000061f898	add	x8, sp, #0x148
000000000061f89c	add	x9, x8, #0xc0
000000000061f8a0	str	x9, [sp, #0x8]
000000000061f8a4	add	x22, x8, #0x60
000000000061f8a8	mov	w24, #0x500
000000000061f8ac	adrp	x23, 901 ; 0x9a4000
000000000061f8b0	ldr	x23, [x23, #0xf8] ; literal pool symbol address: __DefaultRuneLocale
000000000061f8b4	adrp	x21, 977 ; 0x9f0000
000000000061f8b8	add	x21, x21, #0xb68
000000000061f8bc	ldrsb	w26, [x28]
000000000061f8c0	and	w25, w26, #0xff
000000000061f8c4	tbnz	w26, #0x1f, 0x61f8dc
000000000061f8c8	and	x8, x26, #0xff
000000000061f8cc	add	x8, x23, x8, lsl #2
000000000061f8d0	ldr	w8, [x8, #0x3c]
000000000061f8d4	and	w0, w8, w24
000000000061f8d8	b	0x61f8e8
000000000061f8dc	mov	x0, x25
000000000061f8e0	mov	w1, #0x500
000000000061f8e4	bl	0x889364 ; symbol stub for: ___maskrune
000000000061f8e8	cbz	w0, 0x61f904
000000000061f8ec	strb	w26, [sp, #0x148]
000000000061f8f0	add	x1, sp, #0x148
000000000061f8f4	mov	x0, x20
000000000061f8f8	mov	w2, #0x1
000000000061f8fc	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000061f900	b	0x61f9f0
000000000061f904	adrp	x8, 977 ; 0x9f0000
000000000061f908	ldr	x9, [x8, #0xb68]
000000000061f90c	cbz	x9, 0x61f944
000000000061f910	mov	x8, x21
000000000061f914	ldrsb	w10, [x9, #0x19]
000000000061f918	add	x11, x9, #0x8
000000000061f91c	cmp	w10, w26
000000000061f920	csel	x10, x11, x9, lt
000000000061f924	csel	x8, x8, x9, lt
000000000061f928	ldr	x9, [x10]
000000000061f92c	cbnz	x9, 0x61f914
000000000061f930	cmp	x8, x21
000000000061f934	b.eq	0x61f944
000000000061f938	ldrsb	w8, [x8, #0x19]
000000000061f93c	cmp	w26, w8
000000000061f940	b.ge	0x61fa00
000000000061f944	mov	x0, x20
000000000061f948	adrp	x1, 765 ; 0x91c000
000000000061f94c	add	x1, x1, #0xf3 ; literal pool for: "%"
000000000061f950	mov	w2, #0x1
000000000061f954	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000061f958	mov	x26, x0
000000000061f95c	add	x0, sp, #0x148
000000000061f960	adrp	x1, 794 ; 0x939000
000000000061f964	add	x1, x1, #0x5fa ; literal pool for: "%02X"
000000000061f968	bl	__ZN5boost12basic_formatIcNSt3__111char_traitsIcEENS1_9allocatorIcEEEC2EPKc
000000000061f96c	str	w25, [sp, #0x14]
000000000061f970	add	x8, sp, #0x14
000000000061f974	str	x8, [x27]
000000000061f978	adrp	x8, 901 ; 0x9a4000
000000000061f97c	ldr	x8, [x8, #0x230] ; literal pool symbol address: __ZN5boost2io6detail13call_put_headIcNSt3__111char_traitsIcEEKiEEvRNS3_13basic_ostreamIT_T0_EEPKv
000000000061f980	str	x8, [x27, #0x8]
000000000061f984	adrp	x8, 901 ; 0x9a4000
000000000061f988	ldr	x8, [x8, #0x238] ; literal pool symbol address: __ZN5boost2io6detail13call_put_lastIcNSt3__111char_traitsIcEEKiEEvRNS3_13basic_ostreamIT_T0_EEPKv
000000000061f98c	str	x8, [x27, #0x10]
000000000061f990	add	x0, sp, #0x148
000000000061f994	add	x1, sp, #0x130
000000000061f998	bl	__ZN5boost2io6detail9feed_implIcNSt3__111char_traitsIcEENS3_9allocatorIcEERKNS1_10put_holderIcS5_EEEERNS_12basic_formatIT_T0_T1_EESH_T2_
000000000061f99c	mov	x1, x0
000000000061f9a0	mov	x0, x26
000000000061f9a4	bl	__ZN5boostlsIcNSt3__111char_traitsIcEENS1_9allocatorIcEEEERNS1_13basic_ostreamIT_T0_EESA_RKNS_12basic_formatIS7_S8_T1_EE
000000000061f9a8	ldrb	w8, [sp, #0x200]
000000000061f9ac	cbz	w8, 0x61f9bc
000000000061f9b0	ldr	x0, [sp, #0x8]
000000000061f9b4	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
000000000061f9b8	strb	wzr, [sp, #0x200]
000000000061f9bc	mov	x0, x22
000000000061f9c0	bl	__ZN5boost2io18basic_altstringbufIcNSt3__111char_traitsIcEENS2_9allocatorIcEEED2Ev
000000000061f9c4	ldrsb	w8, [sp, #0x19f]
000000000061f9c8	tbz	w8, #0x1f, 0x61f9d4
000000000061f9cc	ldr	x0, [x27, #0x58]
000000000061f9d0	bl	0x889280 ; symbol stub for: __ZdlPv
000000000061f9d4	ldr	x0, [x27, #0x30]
000000000061f9d8	cbz	x0, 0x61f9e0
000000000061f9dc	bl	0x889280 ; symbol stub for: __ZdlPv
000000000061f9e0	add	x8, sp, #0x148
000000000061f9e4	str	x8, [x27]
000000000061f9e8	add	x0, sp, #0x130
000000000061f9ec	bl	__ZNSt3__16vectorIN5boost2io6detail11format_itemIcNS_11char_traitsIcEENS_9allocatorIcEEEENS7_IS9_EEE16__destroy_vectorclB8ue170006Ev
000000000061f9f0	add	x28, x28, #0x1
000000000061f9f4	cmp	x28, x19
000000000061f9f8	b.ne	0x61f8bc
000000000061f9fc	b	0x61fa18
000000000061fa00	strb	w26, [sp, #0x148]
000000000061fa04	add	x1, sp, #0x148
000000000061fa08	mov	x0, x20
000000000061fa0c	mov	w2, #0x1
000000000061fa10	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
000000000061fa14	b	0x61f9f0
000000000061fa18	add	x8, sp, #0x18
000000000061fa1c	add	x20, x8, #0x18
000000000061fa20	ldr	x8, [sp]
000000000061fa24	mov	x0, x20
000000000061fa28	bl	__ZNKSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEE3strEv
000000000061fa2c	adrp	x19, 953 ; 0x9d8000
000000000061fa30	add	x19, x19, #0x860
000000000061fa34	ldr	x8, [x19]
000000000061fa38	str	x8, [sp, #0x18]
000000000061fa3c	ldur	x8, [x8, #-0x18]
000000000061fa40	add	x21, sp, #0x18
000000000061fa44	ldp	x9, x10, [x19, #0x40]
000000000061fa48	str	x9, [x21, x8]
000000000061fa4c	adrp	x8, 953 ; 0x9d8000
000000000061fa50	add	x8, x8, #0x750
000000000061fa54	add	x8, x8, #0x10
000000000061fa58	stp	x10, x8, [sp, #0x28]
000000000061fa5c	ldrsb	w8, [sp, #0x87]
000000000061fa60	tbz	w8, #0x1f, 0x61fa6c
000000000061fa64	ldr	x0, [sp, #0x70]
000000000061fa68	bl	0x889280 ; symbol stub for: __ZdlPv
000000000061fa6c	mov	x0, x20
000000000061fa70	bl	0x88904c ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEED2Ev
000000000061fa74	add	x1, x19, #0x8
000000000061fa78	add	x0, sp, #0x18
000000000061fa7c	bl	0x88901c ; symbol stub for: __ZNSt3__114basic_iostreamIcNS_11char_traitsIcEEED2Ev
000000000061fa80	add	x0, x21, #0x80
000000000061fa84	bl	0x8891c0 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
000000000061fa88	ldur	x8, [x29, #-0x60]
000000000061fa8c	adrp	x9, 901 ; 0x9a4000
000000000061fa90	ldr	x9, [x9, #0xc18] ; literal pool symbol address: ___stack_chk_guard
000000000061fa94	ldr	x9, [x9]
000000000061fa98	cmp	x9, x8
000000000061fa9c	b.ne	0x61fb0c
000000000061faa0	add	sp, sp, #0x220
000000000061faa4	ldp	x29, x30, [sp, #0x50]
000000000061faa8	ldp	x20, x19, [sp, #0x40]
000000000061faac	ldp	x22, x21, [sp, #0x30]
000000000061fab0	ldp	x24, x23, [sp, #0x20]
000000000061fab4	ldp	x26, x25, [sp, #0x10]
000000000061fab8	ldp	x28, x27, [sp], #0x60
000000000061fabc	ret
000000000061fac0	adrp	x0, 977 ; 0x9f0000
000000000061fac4	add	x0, x0, #0xb78
000000000061fac8	bl	0x889310 ; symbol stub for: ___cxa_guard_acquire
000000000061facc	cbz	w0, 0x61f7d8
000000000061fad0	adrp	x1, 977 ; 0x9f0000
000000000061fad4	add	x1, x1, #0xb60
000000000061fad8	str	xzr, [x1, #0x10]
000000000061fadc	mov	x8, x1
000000000061fae0	str	xzr, [x8, #0x8]!
000000000061fae4	str	x8, [x1]
000000000061fae8	adrp	x0, 0 ; 0x61f000
000000000061faec	add	x0, x0, #0xb3c
000000000061faf0	adrp	x2, -1567 ; 0x0
000000000061faf4	add	x2, x2, #0x0
000000000061faf8	bl	0x8892bc ; symbol stub for: ___cxa_atexit
000000000061fafc	adrp	x0, 977 ; 0x9f0000
000000000061fb00	add	x0, x0, #0xb78
000000000061fb04	bl	0x88931c ; symbol stub for: ___cxa_guard_release
000000000061fb08	b	0x61f7d8
000000000061fb0c	bl	0x8893a0 ; symbol stub for: ___stack_chk_fail
000000000061fb10	b	0x61fb28
000000000061fb14	b	0x61fb28
000000000061fb18	mov	x19, x0
000000000061fb1c	add	x0, sp, #0x148
000000000061fb20	bl	__ZN5boost12basic_formatIcNSt3__111char_traitsIcEENS1_9allocatorIcEEED1Ev
000000000061fb24	b	0x61fb2c
000000000061fb28	mov	x19, x0
000000000061fb2c	add	x0, sp, #0x18
000000000061fb30	bl	__ZNSt3__118basic_stringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEED1Ev
000000000061fb34	mov	x0, x19
000000000061fb38	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `URLBase::ParseAsQuery(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN7URLBase12ParseAsQueryERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：180 行

```asm
000000000061ffdc	sub	sp, sp, #0xf0
000000000061ffe0	stp	x26, x25, [sp, #0xa0]
000000000061ffe4	stp	x24, x23, [sp, #0xb0]
000000000061ffe8	stp	x22, x21, [sp, #0xc0]
000000000061ffec	stp	x20, x19, [sp, #0xd0]
000000000061fff0	stp	x29, x30, [sp, #0xe0]
000000000061fff4	add	x29, sp, #0xe0
000000000061fff8	mov	x19, x8
000000000061fffc	adrp	x8, 901 ; 0x9a4000
0000000000620000	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
0000000000620004	ldr	x8, [x8]
0000000000620008	stur	x8, [x29, #-0x48]
000000000062000c	str	xzr, [x19, #0x10]
0000000000620010	mov	x8, x19
0000000000620014	str	xzr, [x8, #0x8]!
0000000000620018	str	x8, [x19]
000000000062001c	ldrb	w8, [x0, #0x17]
0000000000620020	sxtb	w9, w8
0000000000620024	ldr	x10, [x0, #0x8]
0000000000620028	cmp	w9, #0x0
000000000062002c	csel	x8, x10, x8, lt
0000000000620030	cbz	x8, 0x6201fc
0000000000620034	mov	x20, x0
0000000000620038	stp	xzr, xzr, [sp, #0x60]
000000000062003c	str	xzr, [sp, #0x70]
0000000000620040	adrp	x8, 775 ; 0x927000
0000000000620044	add	x8, x8, #0x695 ; literal pool for: "&"
0000000000620048	add	x9, x8, #0x1
000000000062004c	stp	x8, x9, [sp, #0x40]
0000000000620050	sub	x0, x29, #0x60
0000000000620054	add	x1, sp, #0x40
0000000000620058	bl	__ZN5boost9algorithm6detail10is_any_ofFIcEC2INS_14iterator_rangeIPKcEEEERKT_
000000000062005c	add	x0, sp, #0x60
0000000000620060	sub	x2, x29, #0x60
0000000000620064	mov	x1, x20
0000000000620068	mov	w3, #0x0
000000000062006c	bl	__ZN5boost9algorithm5splitINSt3__16vectorINS2_12basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEENS7_IS9_EEEERKS9_NS0_6detail10is_any_ofFIcEEEERT_SI_OT0_T1_NS0_24token_compress_mode_typeE
0000000000620070	ldur	x8, [x29, #-0x50]
0000000000620074	cmp	x8, #0x11
0000000000620078	b.lo	0x620088
000000000062007c	ldur	x0, [x29, #-0x60]
0000000000620080	cbz	x0, 0x620088
0000000000620084	bl	0x889274 ; symbol stub for: __ZdaPv
0000000000620088	ldp	x20, x23, [sp, #0x60]
000000000062008c	cmp	x20, x23
0000000000620090	b.eq	0x6201ec
0000000000620094	add	x24, sp, #0x40
0000000000620098	adrp	x21, 900 ; 0x9a4000
000000000062009c	ldr	x21, [x21, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000006200a0	stp	xzr, xzr, [sp, #0x40]
00000000006200a4	str	xzr, [sp, #0x50]
00000000006200a8	stp	xzr, xzr, [sp, #0x28]
00000000006200ac	str	xzr, [sp, #0x20]
00000000006200b0	ldrsb	w8, [x20, #0x17]
00000000006200b4	tbnz	w8, #0x1f, 0x6200c4
00000000006200b8	and	x2, x8, #0xff
00000000006200bc	mov	x22, x20
00000000006200c0	b	0x6200c8
00000000006200c4	ldp	x22, x2, [x20]
00000000006200c8	cmp	x2, #0x1
00000000006200cc	b.lt	0x62018c
00000000006200d0	add	x25, x22, x2
00000000006200d4	mov	x0, x22
00000000006200d8	mov	w1, #0x3d
00000000006200dc	bl	0x889670 ; symbol stub for: _memchr
00000000006200e0	cbz	x0, 0x62018c
00000000006200e4	ldrb	w8, [x0]
00000000006200e8	cmp	w8, #0x3d
00000000006200ec	b.eq	0x620104
00000000006200f0	add	x0, x0, #0x1
00000000006200f4	sub	x2, x25, x0
00000000006200f8	cmp	x2, #0x1
00000000006200fc	b.ge	0x6200d8
0000000000620100	b	0x62018c
0000000000620104	cmp	x0, x25
0000000000620108	b.eq	0x62018c
000000000062010c	sub	x22, x0, x22
0000000000620110	cmn	x22, #0x1
0000000000620114	b.eq	0x62018c
0000000000620118	add	x0, sp, #0x8
000000000062011c	sub	x4, x29, #0x68
0000000000620120	mov	x1, x20
0000000000620124	mov	x2, #0x0
0000000000620128	mov	x3, x22
000000000062012c	bl	0x888da0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2ERKS5_mmRKS4_
0000000000620130	ldrsb	w8, [sp, #0x57]
0000000000620134	tbz	w8, #0x1f, 0x620140
0000000000620138	ldr	x0, [sp, #0x40]
000000000062013c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000620140	ldur	q0, [sp, #0x8]
0000000000620144	str	q0, [sp, #0x40]
0000000000620148	ldr	x8, [sp, #0x18]
000000000062014c	str	x8, [sp, #0x50]
0000000000620150	add	x2, x22, #0x1
0000000000620154	add	x0, sp, #0x8
0000000000620158	sub	x4, x29, #0x68
000000000062015c	mov	x1, x20
0000000000620160	mov	x3, #-0x1
0000000000620164	bl	0x888da0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2ERKS5_mmRKS4_
0000000000620168	ldrsb	w8, [sp, #0x37]
000000000062016c	tbz	w8, #0x1f, 0x620178
0000000000620170	ldr	x0, [sp, #0x20]
0000000000620174	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000620178	ldur	q0, [sp, #0x8]
000000000062017c	str	q0, [sp, #0x20]
0000000000620180	ldr	x8, [sp, #0x18]
0000000000620184	str	x8, [sp, #0x30]
0000000000620188	b	0x620198
000000000062018c	add	x0, sp, #0x40
0000000000620190	mov	x1, x20
0000000000620194	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
0000000000620198	str	x24, [sp, #0x8]
000000000062019c	add	x1, sp, #0x40
00000000006201a0	add	x3, sp, #0x8
00000000006201a4	sub	x4, x29, #0x68
00000000006201a8	mov	x0, x19
00000000006201ac	mov	x2, x21
00000000006201b0	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_EENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE25__emplace_unique_key_argsIS7_JRKNS_21piecewise_construct_tENS_5tupleIJRKS7_EEENSJ_IJEEEEEENS_4pairINS_15__tree_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEbEERKT_DpOT0_
00000000006201b4	add	x0, x0, #0x38
00000000006201b8	add	x1, sp, #0x20
00000000006201bc	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000006201c0	ldrsb	w8, [sp, #0x37]
00000000006201c4	tbz	w8, #0x1f, 0x6201d0
00000000006201c8	ldr	x0, [sp, #0x20]
00000000006201cc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006201d0	ldrsb	w8, [sp, #0x57]
00000000006201d4	tbz	w8, #0x1f, 0x6201e0
00000000006201d8	ldr	x0, [sp, #0x40]
00000000006201dc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006201e0	add	x20, x20, #0x18
00000000006201e4	cmp	x20, x23
00000000006201e8	b.ne	0x6200a0
00000000006201ec	add	x8, sp, #0x60
00000000006201f0	str	x8, [sp, #0x40]
00000000006201f4	add	x0, sp, #0x40
00000000006201f8	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
00000000006201fc	ldur	x8, [x29, #-0x48]
0000000000620200	adrp	x9, 900 ; 0x9a4000
0000000000620204	ldr	x9, [x9, #0xc18] ; literal pool symbol address: ___stack_chk_guard
0000000000620208	ldr	x9, [x9]
000000000062020c	cmp	x9, x8
0000000000620210	b.ne	0x620230
0000000000620214	ldp	x29, x30, [sp, #0xe0]
0000000000620218	ldp	x20, x19, [sp, #0xd0]
000000000062021c	ldp	x22, x21, [sp, #0xc0]
0000000000620220	ldp	x24, x23, [sp, #0xb0]
0000000000620224	ldp	x26, x25, [sp, #0xa0]
0000000000620228	add	sp, sp, #0xf0
000000000062022c	ret
0000000000620230	bl	0x8893a0 ; symbol stub for: ___stack_chk_fail
0000000000620234	mov	x20, x0
0000000000620238	ldur	x8, [x29, #-0x50]
000000000062023c	cmp	x8, #0x11
0000000000620240	b.lo	0x620288
0000000000620244	ldur	x0, [x29, #-0x60]
0000000000620248	cbz	x0, 0x620288
000000000062024c	bl	0x889274 ; symbol stub for: __ZdaPv
0000000000620250	b	0x620288
0000000000620254	mov	x20, x0
0000000000620258	b	0x620288
000000000062025c	b	0x620264
0000000000620260	b	0x620264
0000000000620264	mov	x20, x0
0000000000620268	ldrsb	w8, [sp, #0x37]
000000000062026c	tbz	w8, #0x1f, 0x620278
0000000000620270	ldr	x0, [sp, #0x20]
0000000000620274	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000620278	ldrsb	w8, [sp, #0x57]
000000000062027c	tbz	w8, #0x1f, 0x620288
0000000000620280	ldr	x0, [sp, #0x40]
0000000000620284	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000620288	add	x8, sp, #0x60
000000000062028c	str	x8, [sp, #0x20]
0000000000620290	add	x0, sp, #0x20
0000000000620294	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
0000000000620298	ldr	x1, [x19, #0x8]
000000000062029c	mov	x0, x19
00000000006202a0	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_EENS_19__map_value_compareIS7_S8_NS_4lessIS7_EELb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
00000000006202a4	mov	x0, x20
00000000006202a8	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `URLBase::IsWebURL() const`

- **符号原名**：`__ZNK7URLBase8IsWebURLEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：140 行

```asm
000000000061fdac	sub	sp, sp, #0x90
000000000061fdb0	stp	x24, x23, [sp, #0x50]
000000000061fdb4	stp	x22, x21, [sp, #0x60]
000000000061fdb8	stp	x20, x19, [sp, #0x70]
000000000061fdbc	stp	x29, x30, [sp, #0x80]
000000000061fdc0	add	x29, sp, #0x80
000000000061fdc4	mov	x19, x0
000000000061fdc8	ldr	x8, [x0]
000000000061fdcc	ldr	x9, [x8, #0x18]
000000000061fdd0	add	x20, sp, #0x30
000000000061fdd4	add	x8, sp, #0x30
000000000061fdd8	blr	x9
000000000061fddc	add	x0, sp, #0x28
000000000061fde0	bl	0x88913c ; symbol stub for: __ZNSt3__16localeC1Ev
000000000061fde4	add	x0, sp, #0x10
000000000061fde8	add	x1, sp, #0x28
000000000061fdec	bl	0x889130 ; symbol stub for: __ZNSt3__16localeC1ERKS0_
000000000061fdf0	ldrsb	w8, [sp, #0x47]
000000000061fdf4	cmp	w8, #0x0
000000000061fdf8	ldp	x9, x10, [sp, #0x30]
000000000061fdfc	csel	x22, x9, x20, lt
000000000061fe00	and	x8, x8, #0xff
000000000061fe04	csel	x20, x10, x8, lt
000000000061fe08	cbz	x20, 0x61fe6c
000000000061fe0c	mov	x21, #0x0
000000000061fe10	sub	x8, x20, #0x1
000000000061fe14	mov	w9, #0x3
000000000061fe18	cmp	x8, #0x3
000000000061fe1c	csel	x8, x8, x9, lo
000000000061fe20	add	x23, x8, #0x1
000000000061fe24	adrp	x24, 794 ; 0x939000
000000000061fe28	add	x24, x24, #0x5ff ; literal pool for: "http"
000000000061fe2c	add	x2, x24, x21
000000000061fe30	add	x1, x22, x21
000000000061fe34	add	x0, sp, #0x10
000000000061fe38	bl	__ZNK5boost9algorithm9is_iequalclIccEEbRKT_RKT0_
000000000061fe3c	tbz	w0, #0x0, 0x61fe6c
000000000061fe40	add	x21, x21, #0x1
000000000061fe44	cmp	x23, x21
000000000061fe48	b.ne	0x61fe2c
000000000061fe4c	add	x0, sp, #0x10
000000000061fe50	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
000000000061fe54	cmp	x21, #0x4
000000000061fe58	b.ne	0x61fe74
000000000061fe5c	cmp	x20, x21
000000000061fe60	b.ne	0x61fe74
000000000061fe64	mov	w19, #0x1
000000000061fe68	b	0x61ff4c
000000000061fe6c	add	x0, sp, #0x10
000000000061fe70	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
000000000061fe74	ldr	x8, [x19]
000000000061fe78	ldr	x9, [x8, #0x18]
000000000061fe7c	add	x20, sp, #0x10
000000000061fe80	add	x8, sp, #0x10
000000000061fe84	mov	x0, x19
000000000061fe88	blr	x9
000000000061fe8c	add	x0, sp, #0x8
000000000061fe90	bl	0x88913c ; symbol stub for: __ZNSt3__16localeC1Ev
000000000061fe94	sub	x0, x29, #0x38
000000000061fe98	add	x1, sp, #0x8
000000000061fe9c	bl	0x889130 ; symbol stub for: __ZNSt3__16localeC1ERKS0_
000000000061fea0	ldrsb	w8, [sp, #0x27]
000000000061fea4	cmp	w8, #0x0
000000000061fea8	ldp	x9, x10, [sp, #0x10]
000000000061feac	csel	x19, x9, x20, lt
000000000061feb0	and	x8, x8, #0xff
000000000061feb4	csel	x20, x10, x8, lt
000000000061feb8	cbz	x20, 0x61ff0c
000000000061febc	mov	x21, #0x0
000000000061fec0	sub	x8, x20, #0x1
000000000061fec4	mov	w9, #0x4
000000000061fec8	cmp	x8, #0x4
000000000061fecc	csel	x8, x8, x9, lo
000000000061fed0	add	x22, x8, #0x1
000000000061fed4	adrp	x23, 794 ; 0x939000
000000000061fed8	add	x23, x23, #0x604 ; literal pool for: "https"
000000000061fedc	add	x2, x23, x21
000000000061fee0	add	x1, x19, x21
000000000061fee4	sub	x0, x29, #0x38
000000000061fee8	bl	__ZNK5boost9algorithm9is_iequalclIccEEbRKT_RKT0_
000000000061feec	cbz	w0, 0x61ff28
000000000061fef0	add	x21, x21, #0x1
000000000061fef4	cmp	x22, x21
000000000061fef8	b.ne	0x61fedc
000000000061fefc	cmp	x21, #0x5
000000000061ff00	cset	w8, eq
000000000061ff04	add	x9, x19, x21
000000000061ff08	b	0x61ff14
000000000061ff0c	mov	w8, #0x0
000000000061ff10	mov	x9, x19
000000000061ff14	add	x10, x19, x20
000000000061ff18	cmp	x9, x10
000000000061ff1c	cset	w9, eq
000000000061ff20	and	w19, w8, w9
000000000061ff24	b	0x61ff2c
000000000061ff28	mov	w19, #0x0
000000000061ff2c	sub	x0, x29, #0x38
000000000061ff30	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
000000000061ff34	add	x0, sp, #0x8
000000000061ff38	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
000000000061ff3c	ldrsb	w8, [sp, #0x27]
000000000061ff40	tbz	w8, #0x1f, 0x61ff4c
000000000061ff44	ldr	x0, [sp, #0x10]
000000000061ff48	bl	0x889280 ; symbol stub for: __ZdlPv
000000000061ff4c	add	x0, sp, #0x28
000000000061ff50	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
000000000061ff54	ldrsb	w8, [sp, #0x47]
000000000061ff58	tbz	w8, #0x1f, 0x61ff64
000000000061ff5c	ldr	x0, [sp, #0x30]
000000000061ff60	bl	0x889280 ; symbol stub for: __ZdlPv
000000000061ff64	mov	x0, x19
000000000061ff68	ldp	x29, x30, [sp, #0x80]
000000000061ff6c	ldp	x20, x19, [sp, #0x70]
000000000061ff70	ldp	x22, x21, [sp, #0x60]
000000000061ff74	ldp	x24, x23, [sp, #0x50]
000000000061ff78	add	sp, sp, #0x90
000000000061ff7c	ret
000000000061ff80	mov	x19, x0
000000000061ff84	b	0x61ffbc
000000000061ff88	mov	x19, x0
000000000061ff8c	sub	x0, x29, #0x38
000000000061ff90	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
000000000061ff94	add	x0, sp, #0x8
000000000061ff98	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
000000000061ff9c	ldrsb	w8, [sp, #0x27]
000000000061ffa0	tbz	w8, #0x1f, 0x61ffbc
000000000061ffa4	ldr	x0, [sp, #0x10]
000000000061ffa8	bl	0x889280 ; symbol stub for: __ZdlPv
000000000061ffac	b	0x61ffbc
000000000061ffb0	mov	x19, x0
000000000061ffb4	add	x0, sp, #0x10
000000000061ffb8	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
000000000061ffbc	add	x0, sp, #0x28
000000000061ffc0	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
000000000061ffc4	ldrsb	w8, [sp, #0x47]
000000000061ffc8	tbz	w8, #0x1f, 0x61ffd4
000000000061ffcc	ldr	x0, [sp, #0x30]
000000000061ffd0	bl	0x889280 ; symbol stub for: __ZdlPv
000000000061ffd4	mov	x0, x19
000000000061ffd8	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `URLBase::GetPathWithQueryString() const`

- **符号原名**：`__ZNK7URLBase22GetPathWithQueryStringEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：81 行

```asm
000000000061f394	sub	sp, sp, #0x70
000000000061f398	stp	x22, x21, [sp, #0x40]
000000000061f39c	stp	x20, x19, [sp, #0x50]
000000000061f3a0	stp	x29, x30, [sp, #0x60]
000000000061f3a4	add	x29, sp, #0x60
000000000061f3a8	mov	x20, x0
000000000061f3ac	mov	x19, x8
000000000061f3b0	ldr	x8, [x0]
000000000061f3b4	ldr	x9, [x8, #0x38]
000000000061f3b8	mov	x8, x19
000000000061f3bc	blr	x9
000000000061f3c0	ldr	x8, [x20]
000000000061f3c4	ldr	x9, [x8, #0x60]
000000000061f3c8	add	x8, sp, #0x20
000000000061f3cc	mov	x0, x20
000000000061f3d0	blr	x9
000000000061f3d4	ldrsb	w8, [sp, #0x37]
000000000061f3d8	tbnz	w8, #0x1f, 0x61f3e4
000000000061f3dc	cbnz	w8, 0x61f3f0
000000000061f3e0	b	0x61f474
000000000061f3e4	ldp	x0, x21, [sp, #0x20]
000000000061f3e8	bl	0x889280 ; symbol stub for: __ZdlPv
000000000061f3ec	cbz	x21, 0x61f474
000000000061f3f0	ldr	x8, [x20]
000000000061f3f4	ldr	x9, [x8, #0x60]
000000000061f3f8	add	x8, sp, #0x8
000000000061f3fc	mov	x0, x20
000000000061f400	blr	x9
000000000061f404	adrp	x2, 761 ; 0x918000
000000000061f408	add	x2, x2, #0xe79 ; literal pool for: "?"
000000000061f40c	add	x0, sp, #0x8
000000000061f410	mov	x1, #0x0
000000000061f414	bl	0x888d28 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6insertEmPKc
000000000061f418	ldr	q0, [x0]
000000000061f41c	ldr	x8, [x0, #0x10]
000000000061f420	str	x8, [sp, #0x30]
000000000061f424	str	q0, [sp, #0x20]
000000000061f428	stp	xzr, xzr, [x0, #0x8]
000000000061f42c	str	xzr, [x0]
000000000061f430	ldrb	w8, [sp, #0x37]
000000000061f434	sxtb	w9, w8
000000000061f438	ldp	x10, x11, [sp, #0x20]
000000000061f43c	cmp	w9, #0x0
000000000061f440	add	x9, sp, #0x20
000000000061f444	csel	x1, x10, x9, lt
000000000061f448	csel	x2, x11, x8, lt
000000000061f44c	mov	x0, x19
000000000061f450	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
000000000061f454	ldrsb	w8, [sp, #0x37]
000000000061f458	tbz	w8, #0x1f, 0x61f464
000000000061f45c	ldr	x0, [sp, #0x20]
000000000061f460	bl	0x889280 ; symbol stub for: __ZdlPv
000000000061f464	ldrsb	w8, [sp, #0x1f]
000000000061f468	tbz	w8, #0x1f, 0x61f474
000000000061f46c	ldr	x0, [sp, #0x8]
000000000061f470	bl	0x889280 ; symbol stub for: __ZdlPv
000000000061f474	ldp	x29, x30, [sp, #0x60]
000000000061f478	ldp	x20, x19, [sp, #0x50]
000000000061f47c	ldp	x22, x21, [sp, #0x40]
000000000061f480	add	sp, sp, #0x70
000000000061f484	ret
000000000061f488	mov	x20, x0
000000000061f48c	ldrsb	w8, [sp, #0x37]
000000000061f490	tbz	w8, #0x1f, 0x61f4a4
000000000061f494	ldr	x0, [sp, #0x20]
000000000061f498	bl	0x889280 ; symbol stub for: __ZdlPv
000000000061f49c	b	0x61f4a4
000000000061f4a0	mov	x20, x0
000000000061f4a4	ldrsb	w8, [sp, #0x1f]
000000000061f4a8	tbz	w8, #0x1f, 0x61f4c0
000000000061f4ac	ldr	x0, [sp, #0x8]
000000000061f4b0	bl	0x889280 ; symbol stub for: __ZdlPv
000000000061f4b4	b	0x61f4c0
000000000061f4b8	b	0x61f4bc
000000000061f4bc	mov	x20, x0
000000000061f4c0	ldrsb	w8, [x19, #0x17]
000000000061f4c4	tbz	w8, #0x1f, 0x61f4d0
000000000061f4c8	ldr	x0, [x19]
000000000061f4cc	bl	0x889280 ; symbol stub for: __ZdlPv
000000000061f4d0	mov	x0, x20
000000000061f4d4	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `URLBase::URLWithCacheBusterQuery() const`

- **符号原名**：`__ZNK7URLBase23URLWithCacheBusterQueryEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：76 行

```asm
000000000061f5f0	stp	x28, x27, [sp, #-0x30]!
000000000061f5f4	stp	x20, x19, [sp, #0x10]
000000000061f5f8	stp	x29, x30, [sp, #0x20]
000000000061f5fc	add	x29, sp, #0x20
000000000061f600	sub	sp, sp, #0xa10
000000000061f604	mov	x19, x0
000000000061f608	mov	x20, x8
000000000061f60c	adrp	x8, 836 ; 0x963000
000000000061f610	ldr	d0, [x8, #0x918]
000000000061f614	stur	d0, [x29, #-0x28]
000000000061f618	sub	x0, x29, #0x30
000000000061f61c	bl	__ZNSt3__113random_deviceC1B8ue170006Ev
000000000061f620	sub	x0, x29, #0x30
000000000061f624	bl	0x888ff8 ; symbol stub for: __ZNSt3__113random_deviceclEv
000000000061f628	str	w0, [sp, #0x38]
000000000061f62c	mov	w8, #0x1
000000000061f630	mov	w9, #0x8965
000000000061f634	movk	w9, #0x6c07, lsl #16
000000000061f638	add	x10, sp, #0x38
000000000061f63c	eor	w11, w0, w0, lsr #30
000000000061f640	madd	w0, w11, w9, w8
000000000061f644	str	w0, [x10, x8, lsl #2]
000000000061f648	add	x8, x8, #0x1
000000000061f64c	cmp	x8, #0x270
000000000061f650	b.ne	0x61f63c
000000000061f654	str	xzr, [sp, #0x9f8]
000000000061f658	sub	x0, x29, #0x28
000000000061f65c	add	x1, sp, #0x38
000000000061f660	sub	x2, x29, #0x28
000000000061f664	bl	__ZNSt3__124uniform_int_distributionIiEclINS_23mersenne_twister_engineIjLm32ELm624ELm397ELm31ELj2567483615ELm11ELj4294967295ELm7ELj2636928640ELm15ELj4022730752ELm18ELj1812433253EEEEEiRT_RKNS1_10param_typeE
000000000061f668	add	x8, sp, #0x20
000000000061f66c	bl	0x8891d8 ; symbol stub for: __ZNSt3__19to_stringEi
000000000061f670	adrp	x1, 794 ; 0x939000
000000000061f674	add	x1, x1, #0x5ed ; literal pool for: "cache-buster"
000000000061f678	add	x0, sp, #0x8
000000000061f67c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000061f680	ldr	x8, [x19]
000000000061f684	ldr	x9, [x8, #0x80]
000000000061f688	add	x1, sp, #0x8
000000000061f68c	add	x2, sp, #0x20
000000000061f690	mov	x8, x20
000000000061f694	mov	x0, x19
000000000061f698	blr	x9
000000000061f69c	ldrsb	w8, [sp, #0x1f]
000000000061f6a0	tbz	w8, #0x1f, 0x61f6ac
000000000061f6a4	ldr	x0, [sp, #0x8]
000000000061f6a8	bl	0x889280 ; symbol stub for: __ZdlPv
000000000061f6ac	ldrsb	w8, [sp, #0x37]
000000000061f6b0	tbz	w8, #0x1f, 0x61f6bc
000000000061f6b4	ldr	x0, [sp, #0x20]
000000000061f6b8	bl	0x889280 ; symbol stub for: __ZdlPv
000000000061f6bc	sub	x0, x29, #0x30
000000000061f6c0	bl	0x888fec ; symbol stub for: __ZNSt3__113random_deviceD1Ev
000000000061f6c4	add	sp, sp, #0xa10
000000000061f6c8	ldp	x29, x30, [sp, #0x20]
000000000061f6cc	ldp	x20, x19, [sp, #0x10]
000000000061f6d0	ldp	x28, x27, [sp], #0x30
000000000061f6d4	ret
000000000061f6d8	mov	x19, x0
000000000061f6dc	ldrsb	w8, [sp, #0x1f]
000000000061f6e0	tbz	w8, #0x1f, 0x61f6f4
000000000061f6e4	ldr	x0, [sp, #0x8]
000000000061f6e8	bl	0x889280 ; symbol stub for: __ZdlPv
000000000061f6ec	b	0x61f6f4
000000000061f6f0	mov	x19, x0
000000000061f6f4	ldrsb	w8, [sp, #0x37]
000000000061f6f8	tbz	w8, #0x1f, 0x61f710
000000000061f6fc	ldr	x0, [sp, #0x20]
000000000061f700	bl	0x889280 ; symbol stub for: __ZdlPv
000000000061f704	b	0x61f710
000000000061f708	b	0x61f70c
000000000061f70c	mov	x19, x0
000000000061f710	sub	x0, x29, #0x30
000000000061f714	bl	0x888fec ; symbol stub for: __ZNSt3__113random_deviceD1Ev
000000000061f718	mov	x0, x19
000000000061f71c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `URLBase::DecodeURL(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN7URLBase9DecodeURLERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：52 行

```asm
0000000000012ee0	stp	x22, x21, [sp, #-0x30]!
0000000000012ee4	stp	x20, x19, [sp, #0x10]
0000000000012ee8	stp	x29, x30, [sp, #0x20]
0000000000012eec	add	x29, sp, #0x20
0000000000012ef0	mov	x2, x0
0000000000012ef4	mov	x20, x8
0000000000012ef8	adrp	x8, 2510 ; 0x9e0000
0000000000012efc	ldr	x0, [x8, #0x220] ; Objc class ref: bad class ref
0000000000012f00	bl	"_objc_msgSend$stringWithStdUTF8String:"
0000000000012f04	mov	x29, x29
0000000000012f08	bl	0x889730 ; symbol stub for: _objc_retainAutoreleasedReturnValue
0000000000012f0c	mov	x21, x0
0000000000012f10	adrp	x2, 2506 ; 0x9dc000
0000000000012f14	add	x2, x2, #0x750 ; Objc cfstring ref: @"bad cfstring ref"
0000000000012f18	adrp	x3, 2506 ; 0x9dc000
0000000000012f1c	add	x3, x3, #0x770 ; Objc cfstring ref: @"bad cfstring ref"
0000000000012f20	bl	"_objc_msgSend$stringByReplacingOccurrencesOfString:withString:"
0000000000012f24	mov	x29, x29
0000000000012f28	bl	0x889730 ; symbol stub for: _objc_retainAutoreleasedReturnValue
0000000000012f2c	mov	x19, x0
0000000000012f30	mov	x0, x21
0000000000012f34	bl	0x88970c ; symbol stub for: _objc_release
0000000000012f38	mov	x21, x19
0000000000012f3c	mov	x0, x19
0000000000012f40	bl	_objc_msgSend$stringByRemovingPercentEncoding
0000000000012f44	mov	x29, x29
0000000000012f48	bl	0x889730 ; symbol stub for: _objc_retainAutoreleasedReturnValue
0000000000012f4c	mov	x22, x0
0000000000012f50	cbz	x0, 0x12f64
0000000000012f54	mov	x8, x20
0000000000012f58	mov	x0, x22
0000000000012f5c	bl	_objc_msgSend$stdUTF8String
0000000000012f60	b	0x12f6c
0000000000012f64	stp	xzr, xzr, [x20]
0000000000012f68	str	xzr, [x20, #0x10]
0000000000012f6c	mov	x0, x22
0000000000012f70	bl	0x88970c ; symbol stub for: _objc_release
0000000000012f74	mov	x0, x19
0000000000012f78	ldp	x29, x30, [sp, #0x20]
0000000000012f7c	ldp	x20, x19, [sp, #0x10]
0000000000012f80	ldp	x22, x21, [sp], #0x30
0000000000012f84	b	0x88970c ; symbol stub for: _objc_release
0000000000012f88	mov	x20, x0
0000000000012f8c	mov	x0, x22
0000000000012f90	bl	0x88970c ; symbol stub for: _objc_release
0000000000012f94	b	0x12fa0
0000000000012f98	mov	x20, x0
0000000000012f9c	mov	x19, x21
0000000000012fa0	mov	x0, x19
0000000000012fa4	bl	0x88970c ; symbol stub for: _objc_release
0000000000012fa8	mov	x0, x20
0000000000012fac	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `URLBase::GetOrigin() const`

- **符号原名**：`__ZNK7URLBase9GetOriginEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：35 行

```asm
000000000061f4d8	sub	sp, sp, #0x50
000000000061f4dc	stp	x20, x19, [sp, #0x30]
000000000061f4e0	stp	x29, x30, [sp, #0x40]
000000000061f4e4	add	x29, sp, #0x40
000000000061f4e8	mov	x20, x0
000000000061f4ec	mov	x19, x8
000000000061f4f0	adrp	x1, 761 ; 0x918000
000000000061f4f4	add	x1, x1, #0x65e ; literal pool for: "/"
000000000061f4f8	add	x0, sp, #0x8
000000000061f4fc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000061f500	ldr	x8, [x20]
000000000061f504	ldr	x9, [x8, #0x78]
000000000061f508	add	x8, sp, #0x20
000000000061f50c	add	x1, sp, #0x8
000000000061f510	mov	x0, x20
000000000061f514	blr	x9
000000000061f518	add	x0, sp, #0x20
000000000061f51c	mov	x8, x19
000000000061f520	bl	__ZNK3URL9GetStringEv
000000000061f524	ldrsb	w8, [sp, #0x1f]
000000000061f528	tbz	w8, #0x1f, 0x61f534
000000000061f52c	ldr	x0, [sp, #0x8]
000000000061f530	bl	0x889280 ; symbol stub for: __ZdlPv
000000000061f534	ldp	x29, x30, [sp, #0x40]
000000000061f538	ldp	x20, x19, [sp, #0x30]
000000000061f53c	add	sp, sp, #0x50
000000000061f540	ret
000000000061f544	b	0x61f548
000000000061f548	mov	x19, x0
000000000061f54c	ldrsb	w8, [sp, #0x1f]
000000000061f550	tbz	w8, #0x1f, 0x61f55c
000000000061f554	ldr	x0, [sp, #0x8]
000000000061f558	bl	0x889280 ; symbol stub for: __ZdlPv
000000000061f55c	mov	x0, x19
000000000061f560	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `URLBase::GetOriginWithPath() const`

- **符号原名**：`__ZNK7URLBase17GetOriginWithPathEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：35 行

```asm
000000000061f564	sub	sp, sp, #0x50
000000000061f568	stp	x20, x19, [sp, #0x30]
000000000061f56c	stp	x29, x30, [sp, #0x40]
000000000061f570	add	x29, sp, #0x40
000000000061f574	mov	x20, x0
000000000061f578	mov	x19, x8
000000000061f57c	ldr	x8, [x0]
000000000061f580	ldr	x9, [x8, #0x38]
000000000061f584	add	x8, sp, #0x8
000000000061f588	blr	x9
000000000061f58c	ldr	x8, [x20]
000000000061f590	ldr	x9, [x8, #0x78]
000000000061f594	add	x8, sp, #0x20
000000000061f598	add	x1, sp, #0x8
000000000061f59c	mov	x0, x20
000000000061f5a0	blr	x9
000000000061f5a4	add	x0, sp, #0x20
000000000061f5a8	mov	x8, x19
000000000061f5ac	bl	__ZNK3URL9GetStringEv
000000000061f5b0	ldrsb	w8, [sp, #0x1f]
000000000061f5b4	tbz	w8, #0x1f, 0x61f5c0
000000000061f5b8	ldr	x0, [sp, #0x8]
000000000061f5bc	bl	0x889280 ; symbol stub for: __ZdlPv
000000000061f5c0	ldp	x29, x30, [sp, #0x40]
000000000061f5c4	ldp	x20, x19, [sp, #0x30]
000000000061f5c8	add	sp, sp, #0x50
000000000061f5cc	ret
000000000061f5d0	b	0x61f5d4
000000000061f5d4	mov	x19, x0
000000000061f5d8	ldrsb	w8, [sp, #0x1f]
000000000061f5dc	tbz	w8, #0x1f, 0x61f5e8
000000000061f5e0	ldr	x0, [sp, #0x8]
000000000061f5e4	bl	0x889280 ; symbol stub for: __ZdlPv
000000000061f5e8	mov	x0, x19
000000000061f5ec	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

