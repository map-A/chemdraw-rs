# 类反汇编规范：`MDLConnTabSGroup`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：12

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `MDLConnTabSGroup::~MDLConnTabSGroup()` | 66 | Complex |
| `MDLConnTabSGroup::operator=(MDLConnTabSGroup const&)` | 109 | Complex |
| `MDLConnTabSGroup::MDLConnTabSGroup(MDLConnTabSGroup const&)` | 268 | Complex |
| `MDLConnTabSGroup::operator=(MDLConnTabSGroup&&)` | 133 | Complex |
| `MDLConnTabSGroup::MDLConnTabSGroup(int, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 112 | Complex |
| `MDLConnTabSGroup::MDLConnTabSGroup(int, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 1 | Trivial/Inline |
| `MDLConnTabSGroup::ContainsAtom(int) const` | 13 | Medium |
| `MDLConnTabSGroup::GetTypeAsText() const` | 12 | Medium |
| `MDLConnTabSGroup::HasCrossingBonds() const` | 5 | Medium |
| `MDLConnTabSGroup::IsStoichiometric() const` | 4 | Trivial/Inline |
| `MDLConnTabSGroup::GetTagCharacterAsUTF8String() const` | 36 | Complex |
| `MDLConnTabSGroup::GenerateAttachmentPoints(std::__1::vector<MDLConnTabBond, std::__1::allocator<MDLConnTabBond>> const&)` | 28 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `MDLConnTabSGroup::MDLConnTabSGroup(MDLConnTabSGroup const&)`

- **符号原名**：`__ZN16MDLConnTabSGroupC2ERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：268 行

```asm
000000000018a528	sub	sp, sp, #0x90
000000000018a52c	stp	x28, x27, [sp, #0x30]
000000000018a530	stp	x26, x25, [sp, #0x40]
000000000018a534	stp	x24, x23, [sp, #0x50]
000000000018a538	stp	x22, x21, [sp, #0x60]
000000000018a53c	stp	x20, x19, [sp, #0x70]
000000000018a540	stp	x29, x30, [sp, #0x80]
000000000018a544	add	x29, sp, #0x80
000000000018a548	mov	x27, x1
000000000018a54c	mov	x19, x0
000000000018a550	ldr	q0, [x1]
000000000018a554	ldur	q1, [x1, #0xa]
000000000018a558	stur	q1, [x0, #0xa]
000000000018a55c	str	q0, [x0]
000000000018a560	mov	x23, x0
000000000018a564	str	xzr, [x23, #0x20]!
000000000018a568	stp	xzr, xzr, [x0, #0x28]
000000000018a56c	ldr	x1, [x1, #0x20]
000000000018a570	ldr	x2, [x27, #0x28]
000000000018a574	sub	x8, x2, x1
000000000018a578	asr	x3, x8, #2
000000000018a57c	mov	x0, x23
000000000018a580	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE16__init_with_sizeB8ue170006IPiS5_EEvT_T0_m
000000000018a584	mov	x21, x19
000000000018a588	str	xzr, [x21, #0x38]!
000000000018a58c	stp	xzr, xzr, [x21, #0x8]
000000000018a590	ldp	x1, x2, [x27, #0x38]
000000000018a594	sub	x8, x2, x1
000000000018a598	asr	x3, x8, #2
000000000018a59c	mov	x0, x21
000000000018a5a0	str	x23, [sp, #0x20]
000000000018a5a4	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE16__init_with_sizeB8ue170006IPiS5_EEvT_T0_m
000000000018a5a8	mov	x22, x19
000000000018a5ac	str	xzr, [x22, #0x50]!
000000000018a5b0	stp	xzr, xzr, [x22, #0x8]
000000000018a5b4	ldp	x1, x2, [x27, #0x50]
000000000018a5b8	sub	x8, x2, x1
000000000018a5bc	asr	x3, x8, #2
000000000018a5c0	mov	x0, x22
000000000018a5c4	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE16__init_with_sizeB8ue170006IPiS5_EEvT_T0_m
000000000018a5c8	add	x20, x19, #0x68
000000000018a5cc	ldrsb	w8, [x27, #0x7f]
000000000018a5d0	tbnz	w8, #0x1f, 0x18a5ec
000000000018a5d4	add	x8, x27, #0x68
000000000018a5d8	ldr	q0, [x8]
000000000018a5dc	ldr	x8, [x8, #0x10]
000000000018a5e0	str	x8, [x20, #0x10]
000000000018a5e4	str	q0, [x20]
000000000018a5e8	b	0x18a5f8
000000000018a5ec	ldp	x1, x2, [x27, #0x68]
000000000018a5f0	mov	x0, x20
000000000018a5f4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
000000000018a5f8	ldr	q0, [x27, #0x80]
000000000018a5fc	mov	x24, x19
000000000018a600	str	xzr, [x24, #0x90]!
000000000018a604	stur	q0, [x24, #-0x10]
000000000018a608	stp	xzr, xzr, [x24, #0x8]
000000000018a60c	ldp	x1, x2, [x27, #0x90]
000000000018a610	sub	x8, x2, x1
000000000018a614	asr	x3, x8, #3
000000000018a618	mov	x0, x24
000000000018a61c	str	x20, [sp, #0x18]
000000000018a620	bl	__ZNSt3__16vectorIdNS_9allocatorIdEEE16__init_with_sizeB8ue170006IPdS5_EEvT_T0_m
000000000018a624	mov	x25, x19
000000000018a628	str	xzr, [x25, #0xa8]!
000000000018a62c	stp	xzr, xzr, [x25, #0x8]
000000000018a630	ldp	x1, x2, [x27, #0xa8]
000000000018a634	sub	x8, x2, x1
000000000018a638	asr	x3, x8, #5
000000000018a63c	mov	x0, x25
000000000018a640	bl	__ZNSt3__16vectorI21MDLExternalConnectionNS_9allocatorIS1_EEE16__init_with_sizeB8ue170006IPS1_S6_EEvT_T0_m
000000000018a644	add	x26, x19, #0xc0
000000000018a648	ldrsb	w8, [x27, #0xd7]
000000000018a64c	tbnz	w8, #0x1f, 0x18a668
000000000018a650	add	x8, x27, #0xc0
000000000018a654	ldr	q0, [x8]
000000000018a658	ldr	x8, [x8, #0x10]
000000000018a65c	str	x8, [x26, #0x10]
000000000018a660	str	q0, [x26]
000000000018a664	b	0x18a674
000000000018a668	ldp	x1, x2, [x27, #0xc0]
000000000018a66c	mov	x0, x26
000000000018a670	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
000000000018a674	ldrb	w8, [x27, #0xd8]
000000000018a678	strb	w8, [x19, #0xd8]
000000000018a67c	add	x28, x19, #0xe0
000000000018a680	ldrsb	w8, [x27, #0xf7]
000000000018a684	str	x26, [sp, #0x10]
000000000018a688	tbnz	w8, #0x1f, 0x18a6a4
000000000018a68c	add	x8, x27, #0xe0
000000000018a690	ldr	q0, [x8]
000000000018a694	ldr	x8, [x8, #0x10]
000000000018a698	str	x8, [x28, #0x10]
000000000018a69c	str	q0, [x28]
000000000018a6a0	b	0x18a6b0
000000000018a6a4	ldp	x1, x2, [x27, #0xe0]
000000000018a6a8	mov	x0, x28
000000000018a6ac	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
000000000018a6b0	add	x9, x19, #0xf8
000000000018a6b4	ldrsb	w8, [x27, #0x10f]
000000000018a6b8	str	x28, [sp, #0x8]
000000000018a6bc	tbnz	w8, #0x1f, 0x18a6d8
000000000018a6c0	add	x8, x27, #0xf8
000000000018a6c4	ldr	q0, [x8]
000000000018a6c8	ldr	x8, [x8, #0x10]
000000000018a6cc	str	x8, [x9, #0x10]
000000000018a6d0	str	q0, [x9]
000000000018a6d4	b	0x18a6ec
000000000018a6d8	ldp	x1, x2, [x27, #0xf8]
000000000018a6dc	mov	x20, x9
000000000018a6e0	mov	x0, x9
000000000018a6e4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
000000000018a6e8	mov	x9, x20
000000000018a6ec	str	x9, [sp]
000000000018a6f0	add	x20, x19, #0x110
000000000018a6f4	ldrsb	w8, [x27, #0x127]
000000000018a6f8	tbnz	w8, #0x1f, 0x18a714
000000000018a6fc	add	x8, x27, #0x110
000000000018a700	ldr	q0, [x8]
000000000018a704	ldr	x8, [x8, #0x10]
000000000018a708	str	x8, [x20, #0x10]
000000000018a70c	str	q0, [x20]
000000000018a710	b	0x18a720
000000000018a714	ldp	x1, x2, [x27, #0x110]
000000000018a718	mov	x0, x20
000000000018a71c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
000000000018a720	add	x8, x19, #0x128
000000000018a724	add	x9, x27, #0x128
000000000018a728	ldr	q0, [x9]
000000000018a72c	ldur	q1, [x9, #0xd]
000000000018a730	stur	q1, [x8, #0xd]
000000000018a734	str	q0, [x8]
000000000018a738	add	x26, x19, #0x148
000000000018a73c	stp	xzr, xzr, [x19, #0x150]
000000000018a740	str	xzr, [x19, #0x148]
000000000018a744	ldp	x1, x2, [x27, #0x148]
000000000018a748	sub	x8, x2, x1
000000000018a74c	asr	x8, x8, #3
000000000018a750	mov	x9, #-0x5555555555555556
000000000018a754	movk	x9, #0xaaab
000000000018a758	mul	x3, x8, x9
000000000018a75c	mov	x0, x26
000000000018a760	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__init_with_sizeB8ue170006IPS6_SA_EEvT_T0_m
000000000018a764	ldr	x8, [x27, #0x160]
000000000018a768	ldr	w9, [x27, #0x168]
000000000018a76c	str	w9, [x19, #0x168]
000000000018a770	str	x8, [x19, #0x160]
000000000018a774	add	x28, x19, #0x170
000000000018a778	ldrsb	w8, [x27, #0x187]
000000000018a77c	tbnz	w8, #0x1f, 0x18a798
000000000018a780	add	x8, x27, #0x170
000000000018a784	ldr	q0, [x8]
000000000018a788	ldr	x8, [x8, #0x10]
000000000018a78c	str	x8, [x28, #0x10]
000000000018a790	str	q0, [x28]
000000000018a794	b	0x18a7a4
000000000018a798	ldp	x1, x2, [x27, #0x170]
000000000018a79c	mov	x0, x28
000000000018a7a0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
000000000018a7a4	add	x23, x19, #0x188
000000000018a7a8	stp	xzr, xzr, [x19, #0x190]
000000000018a7ac	str	xzr, [x19, #0x188]
000000000018a7b0	ldp	x1, x2, [x27, #0x188]
000000000018a7b4	sub	x8, x2, x1
000000000018a7b8	asr	x3, x8, #5
000000000018a7bc	mov	x0, x23
000000000018a7c0	bl	__ZNSt3__16vectorI27MDLSuperatomAttachmentPointNS_9allocatorIS1_EEE16__init_with_sizeB8ue170006IPS1_S6_EEvT_T0_m
000000000018a7c4	add	x0, x19, #0x1a0
000000000018a7c8	stp	xzr, xzr, [x19, #0x1a8]
000000000018a7cc	str	xzr, [x19, #0x1a0]
000000000018a7d0	ldp	x1, x2, [x27, #0x1a0]
000000000018a7d4	sub	x8, x2, x1
000000000018a7d8	asr	x8, x8, #2
000000000018a7dc	mov	x9, #-0x5555555555555556
000000000018a7e0	movk	x9, #0xaaab
000000000018a7e4	mul	x3, x8, x9
000000000018a7e8	bl	__ZNSt3__16vectorIN24AttachmentPointGenerator17AttachmentRequestENS_9allocatorIS2_EEE16__init_with_sizeB8ue170006IPS2_S7_EEvT_T0_m
000000000018a7ec	mov	x0, x19
000000000018a7f0	ldp	x29, x30, [sp, #0x80]
000000000018a7f4	ldp	x20, x19, [sp, #0x70]
000000000018a7f8	ldp	x22, x21, [sp, #0x60]
000000000018a7fc	ldp	x24, x23, [sp, #0x50]
000000000018a800	ldp	x26, x25, [sp, #0x40]
000000000018a804	ldp	x28, x27, [sp, #0x30]
000000000018a808	add	sp, sp, #0x90
000000000018a80c	ret
000000000018a810	mov	x27, x0
000000000018a814	b	0x18a868
000000000018a818	mov	x27, x0
000000000018a81c	b	0x18a88c
000000000018a820	mov	x27, x0
000000000018a824	b	0x18a8a0
000000000018a828	mov	x27, x0
000000000018a82c	b	0x18a8b4
000000000018a830	mov	x27, x0
000000000018a834	b	0x18a8c8
000000000018a838	mov	x27, x0
000000000018a83c	b	0x18a90c
000000000018a840	mov	x27, x0
000000000018a844	str	x23, [sp, #0x28]
000000000018a848	add	x0, sp, #0x28
000000000018a84c	bl	__ZNSt3__16vectorI27MDLSuperatomAttachmentPointNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
000000000018a850	b	0x18a858
000000000018a854	mov	x27, x0
000000000018a858	ldrsb	w8, [x19, #0x187]
000000000018a85c	tbz	w8, #0x1f, 0x18a868
000000000018a860	ldr	x0, [x28]
000000000018a864	bl	0x889280 ; symbol stub for: __ZdlPv
000000000018a868	str	x26, [sp, #0x28]
000000000018a86c	add	x0, sp, #0x28
000000000018a870	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
000000000018a874	b	0x18a87c
000000000018a878	mov	x27, x0
000000000018a87c	ldrsb	w8, [x19, #0x127]
000000000018a880	tbz	w8, #0x1f, 0x18a88c
000000000018a884	ldr	x0, [x20]
000000000018a888	bl	0x889280 ; symbol stub for: __ZdlPv
000000000018a88c	ldrsb	w8, [x19, #0x10f]
000000000018a890	tbz	w8, #0x1f, 0x18a8a0
000000000018a894	ldr	x8, [sp]
000000000018a898	ldr	x0, [x8]
000000000018a89c	bl	0x889280 ; symbol stub for: __ZdlPv
000000000018a8a0	ldrsb	w8, [x19, #0xf7]
000000000018a8a4	tbz	w8, #0x1f, 0x18a8b4
000000000018a8a8	ldr	x8, [sp, #0x8]
000000000018a8ac	ldr	x0, [x8]
000000000018a8b0	bl	0x889280 ; symbol stub for: __ZdlPv
000000000018a8b4	ldrsb	w8, [x19, #0xd7]
000000000018a8b8	tbz	w8, #0x1f, 0x18a8c8
000000000018a8bc	ldr	x8, [sp, #0x10]
000000000018a8c0	ldr	x0, [x8]
000000000018a8c4	bl	0x889280 ; symbol stub for: __ZdlPv
000000000018a8c8	ldr	x0, [x25]
000000000018a8cc	cbz	x0, 0x18a8e0
000000000018a8d0	str	x0, [x19, #0xb0]
000000000018a8d4	bl	0x889280 ; symbol stub for: __ZdlPv
000000000018a8d8	b	0x18a8e0
000000000018a8dc	mov	x27, x0
000000000018a8e0	ldr	x0, [x24]
000000000018a8e4	cbz	x0, 0x18a8f8
000000000018a8e8	str	x0, [x19, #0x98]
000000000018a8ec	bl	0x889280 ; symbol stub for: __ZdlPv
000000000018a8f0	b	0x18a8f8
000000000018a8f4	mov	x27, x0
000000000018a8f8	ldrsb	w8, [x19, #0x7f]
000000000018a8fc	tbz	w8, #0x1f, 0x18a90c
000000000018a900	ldr	x8, [sp, #0x18]
000000000018a904	ldr	x0, [x8]
000000000018a908	bl	0x889280 ; symbol stub for: __ZdlPv
000000000018a90c	ldr	x0, [x22]
; ... (truncated 18 instructions)
```

### `MDLConnTabSGroup::operator=(MDLConnTabSGroup&&)`

- **符号原名**：`__ZN16MDLConnTabSGroupaSEOS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：133 行

```asm
000000000053252c	stp	x22, x21, [sp, #-0x30]!
0000000000532530	stp	x20, x19, [sp, #0x10]
0000000000532534	stp	x29, x30, [sp, #0x20]
0000000000532538	add	x29, sp, #0x20
000000000053253c	mov	x20, x1
0000000000532540	mov	x19, x0
0000000000532544	ldr	q0, [x1]
0000000000532548	ldur	q1, [x1, #0xa]
000000000053254c	stur	q1, [x0, #0xa]
0000000000532550	str	q0, [x0], #0x20
0000000000532554	add	x1, x1, #0x20
0000000000532558	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE13__move_assignERS3_NS_17integral_constantIbLb1EEE
000000000053255c	add	x0, x19, #0x38
0000000000532560	add	x1, x20, #0x38
0000000000532564	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE13__move_assignERS3_NS_17integral_constantIbLb1EEE
0000000000532568	add	x0, x19, #0x50
000000000053256c	add	x1, x20, #0x50
0000000000532570	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE13__move_assignERS3_NS_17integral_constantIbLb1EEE
0000000000532574	add	x21, x19, #0x68
0000000000532578	add	x22, x20, #0x68
000000000053257c	ldrsb	w8, [x19, #0x7f]
0000000000532580	tbz	w8, #0x1f, 0x53258c
0000000000532584	ldr	x0, [x21]
0000000000532588	bl	0x889280 ; symbol stub for: __ZdlPv
000000000053258c	ldr	q0, [x22]
0000000000532590	ldr	x8, [x22, #0x10]
0000000000532594	str	x8, [x21, #0x10]
0000000000532598	str	q0, [x21]
000000000053259c	strb	wzr, [x20, #0x7f]
00000000005325a0	strb	wzr, [x20, #0x68]
00000000005325a4	ldr	q0, [x20, #0x80]
00000000005325a8	str	q0, [x19, #0x80]
00000000005325ac	add	x0, x19, #0x90
00000000005325b0	add	x1, x20, #0x90
00000000005325b4	bl	__ZNSt3__16vectorIdNS_9allocatorIdEEE13__move_assignERS3_NS_17integral_constantIbLb1EEE
00000000005325b8	add	x0, x19, #0xa8
00000000005325bc	add	x1, x20, #0xa8
00000000005325c0	bl	__ZNSt3__16vectorI21MDLExternalConnectionNS_9allocatorIS1_EEE13__move_assignERS4_NS_17integral_constantIbLb1EEE
00000000005325c4	add	x21, x19, #0xc0
00000000005325c8	add	x22, x20, #0xc0
00000000005325cc	ldrsb	w8, [x19, #0xd7]
00000000005325d0	tbz	w8, #0x1f, 0x5325dc
00000000005325d4	ldr	x0, [x21]
00000000005325d8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005325dc	ldr	q0, [x22]
00000000005325e0	ldr	x8, [x22, #0x10]
00000000005325e4	str	x8, [x21, #0x10]
00000000005325e8	str	q0, [x21]
00000000005325ec	strb	wzr, [x20, #0xd7]
00000000005325f0	strb	wzr, [x20, #0xc0]
00000000005325f4	ldrb	w8, [x20, #0xd8]
00000000005325f8	strb	w8, [x19, #0xd8]
00000000005325fc	add	x21, x19, #0xe0
0000000000532600	add	x22, x20, #0xe0
0000000000532604	ldrsb	w8, [x19, #0xf7]
0000000000532608	tbz	w8, #0x1f, 0x532614
000000000053260c	ldr	x0, [x21]
0000000000532610	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000532614	ldr	q0, [x22]
0000000000532618	ldr	x8, [x22, #0x10]
000000000053261c	str	x8, [x21, #0x10]
0000000000532620	str	q0, [x21]
0000000000532624	strb	wzr, [x20, #0xf7]
0000000000532628	strb	wzr, [x20, #0xe0]
000000000053262c	add	x21, x19, #0xf8
0000000000532630	add	x22, x20, #0xf8
0000000000532634	ldrsb	w8, [x19, #0x10f]
0000000000532638	tbz	w8, #0x1f, 0x532644
000000000053263c	ldr	x0, [x21]
0000000000532640	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000532644	ldr	q0, [x22]
0000000000532648	ldr	x8, [x22, #0x10]
000000000053264c	str	x8, [x21, #0x10]
0000000000532650	str	q0, [x21]
0000000000532654	strb	wzr, [x20, #0x10f]
0000000000532658	strb	wzr, [x20, #0xf8]
000000000053265c	add	x21, x19, #0x110
0000000000532660	add	x22, x20, #0x110
0000000000532664	ldrsb	w8, [x19, #0x127]
0000000000532668	tbz	w8, #0x1f, 0x532674
000000000053266c	ldr	x0, [x21]
0000000000532670	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000532674	ldr	q0, [x22]
0000000000532678	ldr	x8, [x22, #0x10]
000000000053267c	str	x8, [x21, #0x10]
0000000000532680	str	q0, [x21]
0000000000532684	strb	wzr, [x20, #0x127]
0000000000532688	strb	wzr, [x20, #0x110]
000000000053268c	add	x8, x19, #0x128
0000000000532690	add	x9, x20, #0x128
0000000000532694	ldr	q0, [x9]
0000000000532698	ldur	q1, [x9, #0xd]
000000000053269c	stur	q1, [x8, #0xd]
00000000005326a0	str	q0, [x8]
00000000005326a4	add	x0, x19, #0x148
00000000005326a8	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE13__vdeallocateEv
00000000005326ac	ldp	x8, x9, [x20, #0x148]
00000000005326b0	stp	x8, x9, [x19, #0x148]
00000000005326b4	ldr	x8, [x20, #0x158]
00000000005326b8	str	x8, [x19, #0x158]
00000000005326bc	stp	xzr, xzr, [x20, #0x150]
00000000005326c0	str	xzr, [x20, #0x148]
00000000005326c4	ldr	x8, [x20, #0x160]
00000000005326c8	ldr	w9, [x20, #0x168]
00000000005326cc	str	w9, [x19, #0x168]
00000000005326d0	str	x8, [x19, #0x160]
00000000005326d4	add	x21, x19, #0x170
00000000005326d8	ldrsb	w8, [x19, #0x187]
00000000005326dc	tbz	w8, #0x1f, 0x5326e8
00000000005326e0	ldr	x0, [x21]
00000000005326e4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005326e8	ldr	q0, [x20, #0x170]
00000000005326ec	ldr	x8, [x20, #0x180]
00000000005326f0	str	x8, [x21, #0x10]
00000000005326f4	str	q0, [x21]
00000000005326f8	strb	wzr, [x20, #0x187]
00000000005326fc	strb	wzr, [x20, #0x170]
0000000000532700	add	x0, x19, #0x188
0000000000532704	bl	__ZNSt3__16vectorI27MDLSuperatomAttachmentPointNS_9allocatorIS1_EEE13__vdeallocateEv
0000000000532708	ldp	x8, x9, [x20, #0x188]
000000000053270c	stp	x8, x9, [x19, #0x188]
0000000000532710	ldr	x8, [x20, #0x198]
0000000000532714	str	x8, [x19, #0x198]
0000000000532718	stp	xzr, xzr, [x20, #0x188]
000000000053271c	str	xzr, [x20, #0x198]
0000000000532720	add	x0, x19, #0x1a0
0000000000532724	add	x1, x20, #0x1a0
0000000000532728	bl	__ZNSt3__16vectorIN24AttachmentPointGenerator17AttachmentRequestENS_9allocatorIS2_EEE13__move_assignERS5_NS_17integral_constantIbLb1EEE
000000000053272c	mov	x0, x19
0000000000532730	ldp	x29, x30, [sp, #0x20]
0000000000532734	ldp	x20, x19, [sp, #0x10]
0000000000532738	ldp	x22, x21, [sp], #0x30
000000000053273c	ret
```

### `MDLConnTabSGroup::MDLConnTabSGroup(int, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN16MDLConnTabSGroupC2EiRKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：112 行

```asm
000000000059d6ec	sub	sp, sp, #0x60
000000000059d6f0	stp	x26, x25, [sp, #0x10]
000000000059d6f4	stp	x24, x23, [sp, #0x20]
000000000059d6f8	stp	x22, x21, [sp, #0x30]
000000000059d6fc	stp	x20, x19, [sp, #0x40]
000000000059d700	stp	x29, x30, [sp, #0x50]
000000000059d704	add	x29, sp, #0x50
000000000059d708	mov	x19, x0
000000000059d70c	stp	xzr, xzr, [x0]
000000000059d710	mov	x8, #0x100000000
000000000059d714	str	x8, [x0, #0x10]
000000000059d718	strh	wzr, [x0, #0x18]
000000000059d71c	movi.2d	v0, #0000000000000000
000000000059d720	mov	x21, x0
000000000059d724	str	q0, [x21, #0x20]!
000000000059d728	stp	q0, q0, [x0, #0x30]
000000000059d72c	stp	q0, q0, [x0, #0x50]
000000000059d730	stp	q0, q0, [x0, #0x70]
000000000059d734	stp	q0, q0, [x0, #0x90]
000000000059d738	stp	q0, q0, [x0, #0xb0]
000000000059d73c	str	xzr, [x0, #0xd0]
000000000059d740	mov	w8, #0x20
000000000059d744	strb	w8, [x0, #0xd8]
000000000059d748	mov	x22, x0
000000000059d74c	str	q0, [x22, #0xe0]!
000000000059d750	add	x8, x0, #0x13c
000000000059d754	stp	q0, q0, [x0, #0x110]
000000000059d758	stp	q0, q0, [x0, #0xf0]
000000000059d75c	stur	q0, [x22, #0x4b]
000000000059d760	adrp	x9, 971 ; 0x968000
000000000059d764	ldr	d1, [x9, #0x6b8]
000000000059d768	str	d1, [x8]
000000000059d76c	strb	wzr, [x0, #0x144]
000000000059d770	add	x23, x0, #0x148
000000000059d774	add	x24, x0, #0x170
000000000059d778	add	x25, x0, #0x188
000000000059d77c	stp	q0, q0, [x23]
000000000059d780	str	wzr, [x0, #0x168]
000000000059d784	stp	q0, q0, [x0, #0x170]
000000000059d788	stp	q0, q0, [x0, #0x190]
000000000059d78c	str	xzr, [x0, #0x1b0]
000000000059d790	str	w1, [x0]
000000000059d794	adrp	x0, 1112 ; 0x9f5000
000000000059d798	add	x0, x0, #0xd20
000000000059d79c	mov	x1, x2
000000000059d7a0	bl	__ZNK7TypeMapI13MDLSGroupTypeLi3EEixERKNSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEE
000000000059d7a4	str	w0, [x19, #0x8]
000000000059d7a8	mov	x0, x19
000000000059d7ac	ldp	x29, x30, [sp, #0x50]
000000000059d7b0	ldp	x20, x19, [sp, #0x40]
000000000059d7b4	ldp	x22, x21, [sp, #0x30]
000000000059d7b8	ldp	x24, x23, [sp, #0x20]
000000000059d7bc	ldp	x26, x25, [sp, #0x10]
000000000059d7c0	add	sp, sp, #0x60
000000000059d7c4	ret
000000000059d7c8	mov	x20, x0
000000000059d7cc	ldr	x0, [x19, #0x1a0]
000000000059d7d0	cbz	x0, 0x59d7dc
000000000059d7d4	str	x0, [x19, #0x1a8]
000000000059d7d8	bl	0x889280 ; symbol stub for: __ZdlPv
000000000059d7dc	str	x25, [sp, #0x8]
000000000059d7e0	add	x0, sp, #0x8
000000000059d7e4	bl	__ZNSt3__16vectorI27MDLSuperatomAttachmentPointNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
000000000059d7e8	ldrsb	w8, [x19, #0x187]
000000000059d7ec	tbz	w8, #0x1f, 0x59d7f8
000000000059d7f0	ldr	x0, [x24]
000000000059d7f4	bl	0x889280 ; symbol stub for: __ZdlPv
000000000059d7f8	str	x23, [sp, #0x8]
000000000059d7fc	add	x0, sp, #0x8
000000000059d800	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
000000000059d804	ldrsb	w8, [x19, #0x127]
000000000059d808	tbz	w8, #0x1f, 0x59d814
000000000059d80c	ldr	x0, [x19, #0x110]
000000000059d810	bl	0x889280 ; symbol stub for: __ZdlPv
000000000059d814	ldrsb	w8, [x19, #0x10f]
000000000059d818	tbz	w8, #0x1f, 0x59d824
000000000059d81c	ldr	x0, [x19, #0xf8]
000000000059d820	bl	0x889280 ; symbol stub for: __ZdlPv
000000000059d824	ldrsb	w8, [x19, #0xf7]
000000000059d828	tbz	w8, #0x1f, 0x59d834
000000000059d82c	ldr	x0, [x22]
000000000059d830	bl	0x889280 ; symbol stub for: __ZdlPv
000000000059d834	ldrsb	w8, [x19, #0xd7]
000000000059d838	tbz	w8, #0x1f, 0x59d844
000000000059d83c	ldr	x0, [x19, #0xc0]
000000000059d840	bl	0x889280 ; symbol stub for: __ZdlPv
000000000059d844	ldr	x0, [x19, #0xa8]
000000000059d848	cbz	x0, 0x59d854
000000000059d84c	str	x0, [x19, #0xb0]
000000000059d850	bl	0x889280 ; symbol stub for: __ZdlPv
000000000059d854	ldr	x0, [x19, #0x90]
000000000059d858	cbz	x0, 0x59d864
000000000059d85c	str	x0, [x19, #0x98]
000000000059d860	bl	0x889280 ; symbol stub for: __ZdlPv
000000000059d864	ldrsb	w8, [x19, #0x7f]
000000000059d868	tbz	w8, #0x1f, 0x59d874
000000000059d86c	ldr	x0, [x19, #0x68]
000000000059d870	bl	0x889280 ; symbol stub for: __ZdlPv
000000000059d874	ldr	x0, [x19, #0x50]
000000000059d878	cbz	x0, 0x59d884
000000000059d87c	str	x0, [x19, #0x58]
000000000059d880	bl	0x889280 ; symbol stub for: __ZdlPv
000000000059d884	ldr	x0, [x19, #0x38]
000000000059d888	cbz	x0, 0x59d894
000000000059d88c	str	x0, [x19, #0x40]
000000000059d890	bl	0x889280 ; symbol stub for: __ZdlPv
000000000059d894	ldr	x0, [x21]
000000000059d898	cbz	x0, 0x59d8a4
000000000059d89c	str	x0, [x19, #0x28]
000000000059d8a0	bl	0x889280 ; symbol stub for: __ZdlPv
000000000059d8a4	mov	x0, x20
000000000059d8a8	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `MDLConnTabSGroup::operator=(MDLConnTabSGroup const&)`

- **符号原名**：`__ZN16MDLConnTabSGroupaSERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：109 行

```asm
0000000000177a58	stp	x22, x21, [sp, #-0x30]!
0000000000177a5c	stp	x20, x19, [sp, #0x10]
0000000000177a60	stp	x29, x30, [sp, #0x20]
0000000000177a64	add	x29, sp, #0x20
0000000000177a68	mov	x20, x1
0000000000177a6c	mov	x19, x0
0000000000177a70	ldr	q0, [x1]
0000000000177a74	ldur	q1, [x1, #0xa]
0000000000177a78	stur	q1, [x0, #0xa]
0000000000177a7c	str	q0, [x0]
0000000000177a80	cmp	x0, x1
0000000000177a84	b.eq	0x177b04
0000000000177a88	add	x0, x19, #0x20
0000000000177a8c	ldp	x1, x2, [x20, #0x20]
0000000000177a90	sub	x8, x2, x1
0000000000177a94	asr	x3, x8, #2
0000000000177a98	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE18__assign_with_sizeB8ue170006IPiS5_EEvT_T0_l
0000000000177a9c	add	x0, x19, #0x38
0000000000177aa0	ldp	x1, x2, [x20, #0x38]
0000000000177aa4	sub	x8, x2, x1
0000000000177aa8	asr	x3, x8, #2
0000000000177aac	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE18__assign_with_sizeB8ue170006IPiS5_EEvT_T0_l
0000000000177ab0	add	x0, x19, #0x50
0000000000177ab4	ldp	x1, x2, [x20, #0x50]
0000000000177ab8	sub	x8, x2, x1
0000000000177abc	asr	x3, x8, #2
0000000000177ac0	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE18__assign_with_sizeB8ue170006IPiS5_EEvT_T0_l
0000000000177ac4	add	x0, x19, #0x68
0000000000177ac8	add	x1, x20, #0x68
0000000000177acc	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
0000000000177ad0	ldr	q0, [x20, #0x80]
0000000000177ad4	str	q0, [x19, #0x80]
0000000000177ad8	add	x0, x19, #0x90
0000000000177adc	ldp	x1, x2, [x20, #0x90]
0000000000177ae0	sub	x8, x2, x1
0000000000177ae4	asr	x3, x8, #3
0000000000177ae8	bl	__ZNSt3__16vectorIdNS_9allocatorIdEEE18__assign_with_sizeB8ue170006IPdS5_EEvT_T0_l
0000000000177aec	add	x0, x19, #0xa8
0000000000177af0	ldp	x1, x2, [x20, #0xa8]
0000000000177af4	sub	x8, x2, x1
0000000000177af8	asr	x3, x8, #5
0000000000177afc	bl	__ZNSt3__16vectorI21MDLExternalConnectionNS_9allocatorIS1_EEE18__assign_with_sizeB8ue170006IPS1_S6_EEvT_T0_l
0000000000177b00	b	0x177b18
0000000000177b04	add	x0, x19, #0x68
0000000000177b08	add	x1, x20, #0x68
0000000000177b0c	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
0000000000177b10	ldr	q0, [x20, #0x80]
0000000000177b14	str	q0, [x19, #0x80]
0000000000177b18	add	x0, x19, #0xc0
0000000000177b1c	add	x1, x20, #0xc0
0000000000177b20	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
0000000000177b24	ldrb	w8, [x20, #0xd8]
0000000000177b28	strb	w8, [x19, #0xd8]
0000000000177b2c	add	x0, x19, #0xe0
0000000000177b30	add	x1, x20, #0xe0
0000000000177b34	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
0000000000177b38	add	x0, x19, #0xf8
0000000000177b3c	add	x1, x20, #0xf8
0000000000177b40	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
0000000000177b44	add	x0, x19, #0x110
0000000000177b48	add	x1, x20, #0x110
0000000000177b4c	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
0000000000177b50	add	x8, x19, #0x128
0000000000177b54	add	x9, x20, #0x128
0000000000177b58	ldur	q0, [x9, #0xd]
0000000000177b5c	ldr	q1, [x9]
0000000000177b60	str	q1, [x8]
0000000000177b64	stur	q0, [x8, #0xd]
0000000000177b68	cmp	x19, x20
0000000000177b6c	b.eq	0x177bdc
0000000000177b70	add	x0, x19, #0x148
0000000000177b74	ldp	x1, x2, [x20, #0x148]
0000000000177b78	sub	x8, x2, x1
0000000000177b7c	asr	x8, x8, #3
0000000000177b80	mov	x21, #-0x5555555555555556
0000000000177b84	movk	x21, #0xaaab
0000000000177b88	mul	x3, x8, x21
0000000000177b8c	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE18__assign_with_sizeB8ue170006IPS6_SA_EEvT_T0_l
0000000000177b90	ldr	x8, [x20, #0x160]
0000000000177b94	ldr	w9, [x20, #0x168]
0000000000177b98	str	w9, [x19, #0x168]
0000000000177b9c	str	x8, [x19, #0x160]
0000000000177ba0	add	x0, x19, #0x170
0000000000177ba4	add	x1, x20, #0x170
0000000000177ba8	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
0000000000177bac	add	x0, x19, #0x188
0000000000177bb0	ldp	x1, x2, [x20, #0x188]
0000000000177bb4	sub	x8, x2, x1
0000000000177bb8	asr	x3, x8, #5
0000000000177bbc	bl	__ZNSt3__16vectorI27MDLSuperatomAttachmentPointNS_9allocatorIS1_EEE18__assign_with_sizeB8ue170006IPS1_S6_EEvT_T0_l
0000000000177bc0	add	x0, x19, #0x1a0
0000000000177bc4	ldp	x1, x2, [x20, #0x1a0]
0000000000177bc8	sub	x8, x2, x1
0000000000177bcc	asr	x8, x8, #2
0000000000177bd0	mul	x3, x8, x21
0000000000177bd4	bl	__ZNSt3__16vectorIN24AttachmentPointGenerator17AttachmentRequestENS_9allocatorIS2_EEE18__assign_with_sizeB8ue170006IPS2_S7_EEvT_T0_l
0000000000177bd8	b	0x177bf8
0000000000177bdc	ldr	x8, [x20, #0x160]
0000000000177be0	ldr	w9, [x20, #0x168]
0000000000177be4	str	w9, [x19, #0x168]
0000000000177be8	str	x8, [x19, #0x160]
0000000000177bec	add	x0, x19, #0x170
0000000000177bf0	add	x1, x20, #0x170
0000000000177bf4	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
0000000000177bf8	mov	x0, x19
0000000000177bfc	ldp	x29, x30, [sp, #0x20]
0000000000177c00	ldp	x20, x19, [sp, #0x10]
0000000000177c04	ldp	x22, x21, [sp], #0x30
0000000000177c08	ret
```

### `MDLConnTabSGroup::~MDLConnTabSGroup()`

- **符号原名**：`__ZN16MDLConnTabSGroupD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：66 行

```asm
00000000000aa848	sub	sp, sp, #0x30
00000000000aa84c	stp	x20, x19, [sp, #0x10]
00000000000aa850	stp	x29, x30, [sp, #0x20]
00000000000aa854	add	x29, sp, #0x20
00000000000aa858	mov	x19, x0
00000000000aa85c	ldr	x0, [x0, #0x1a0]
00000000000aa860	cbz	x0, 0xaa86c
00000000000aa864	str	x0, [x19, #0x1a8]
00000000000aa868	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000aa86c	add	x8, x19, #0x188
00000000000aa870	str	x8, [sp, #0x8]
00000000000aa874	add	x0, sp, #0x8
00000000000aa878	bl	__ZNSt3__16vectorI27MDLSuperatomAttachmentPointNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000000aa87c	ldrsb	w8, [x19, #0x187]
00000000000aa880	tbz	w8, #0x1f, 0xaa88c
00000000000aa884	ldr	x0, [x19, #0x170]
00000000000aa888	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000aa88c	add	x8, x19, #0x148
00000000000aa890	str	x8, [sp, #0x8]
00000000000aa894	add	x0, sp, #0x8
00000000000aa898	bl	__ZNSt3__16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE16__destroy_vectorclB8ue170006Ev
00000000000aa89c	ldrsb	w8, [x19, #0x127]
00000000000aa8a0	tbz	w8, #0x1f, 0xaa8ac
00000000000aa8a4	ldr	x0, [x19, #0x110]
00000000000aa8a8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000aa8ac	ldrsb	w8, [x19, #0x10f]
00000000000aa8b0	tbz	w8, #0x1f, 0xaa8bc
00000000000aa8b4	ldr	x0, [x19, #0xf8]
00000000000aa8b8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000aa8bc	ldrsb	w8, [x19, #0xf7]
00000000000aa8c0	tbz	w8, #0x1f, 0xaa8cc
00000000000aa8c4	ldr	x0, [x19, #0xe0]
00000000000aa8c8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000aa8cc	ldrsb	w8, [x19, #0xd7]
00000000000aa8d0	tbz	w8, #0x1f, 0xaa8dc
00000000000aa8d4	ldr	x0, [x19, #0xc0]
00000000000aa8d8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000aa8dc	ldr	x0, [x19, #0xa8]
00000000000aa8e0	cbz	x0, 0xaa8ec
00000000000aa8e4	str	x0, [x19, #0xb0]
00000000000aa8e8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000aa8ec	ldr	x0, [x19, #0x90]
00000000000aa8f0	cbz	x0, 0xaa8fc
00000000000aa8f4	str	x0, [x19, #0x98]
00000000000aa8f8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000aa8fc	ldrsb	w8, [x19, #0x7f]
00000000000aa900	tbz	w8, #0x1f, 0xaa90c
00000000000aa904	ldr	x0, [x19, #0x68]
00000000000aa908	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000aa90c	ldr	x0, [x19, #0x50]
00000000000aa910	cbz	x0, 0xaa91c
00000000000aa914	str	x0, [x19, #0x58]
00000000000aa918	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000aa91c	ldr	x0, [x19, #0x38]
00000000000aa920	cbz	x0, 0xaa92c
00000000000aa924	str	x0, [x19, #0x40]
00000000000aa928	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000aa92c	ldr	x0, [x19, #0x20]
00000000000aa930	cbz	x0, 0xaa93c
00000000000aa934	str	x0, [x19, #0x28]
00000000000aa938	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000aa93c	mov	x0, x19
00000000000aa940	ldp	x29, x30, [sp, #0x20]
00000000000aa944	ldp	x20, x19, [sp, #0x10]
00000000000aa948	add	sp, sp, #0x30
00000000000aa94c	ret
```

### `MDLConnTabSGroup::GetTagCharacterAsUTF8String() const`

- **符号原名**：`__ZNK16MDLConnTabSGroup27GetTagCharacterAsUTF8StringEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：36 行

```asm
000000000059ee44	sub	sp, sp, #0x60
000000000059ee48	stp	x20, x19, [sp, #0x40]
000000000059ee4c	stp	x29, x30, [sp, #0x50]
000000000059ee50	add	x29, sp, #0x50
000000000059ee54	mov	x19, x8
000000000059ee58	ldr	w8, [x0, #0x140]
000000000059ee5c	mov	w9, #0x1
000000000059ee60	strb	w9, [sp, #0x3f]
000000000059ee64	stp	w8, wzr, [sp, #0x28]
000000000059ee68	add	x0, sp, #0x8
000000000059ee6c	add	x1, sp, #0x28
000000000059ee70	bl	__ZN10UTF8StringC1ERKNSt3__112basic_stringIDiNS0_11char_traitsIDiEENS0_9allocatorIDiEEEE
000000000059ee74	add	x0, sp, #0x8
000000000059ee78	mov	x8, x19
000000000059ee7c	bl	__ZNK14UTF8StringBase13GetUTF8StringEv
000000000059ee80	add	x0, sp, #0x8
000000000059ee84	bl	__ZN14UTF8StringBaseD2Ev
000000000059ee88	ldrsb	w8, [sp, #0x3f]
000000000059ee8c	tbz	w8, #0x1f, 0x59ee98
000000000059ee90	ldr	x0, [sp, #0x28]
000000000059ee94	bl	0x889280 ; symbol stub for: __ZdlPv
000000000059ee98	ldp	x29, x30, [sp, #0x50]
000000000059ee9c	ldp	x20, x19, [sp, #0x40]
000000000059eea0	add	sp, sp, #0x60
000000000059eea4	ret
000000000059eea8	mov	x19, x0
000000000059eeac	add	x0, sp, #0x8
000000000059eeb0	bl	__ZN14UTF8StringBaseD2Ev
000000000059eeb4	b	0x59eebc
000000000059eeb8	mov	x19, x0
000000000059eebc	ldrsb	w8, [sp, #0x3f]
000000000059eec0	tbz	w8, #0x1f, 0x59eecc
000000000059eec4	ldr	x0, [sp, #0x28]
000000000059eec8	bl	0x889280 ; symbol stub for: __ZdlPv
000000000059eecc	mov	x0, x19
000000000059eed0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `MDLConnTabSGroup::GenerateAttachmentPoints(std::__1::vector<MDLConnTabBond, std::__1::allocator<MDLConnTabBond>> const&)`

- **符号原名**：`__ZN16MDLConnTabSGroup24GenerateAttachmentPointsERKNSt3__16vectorI14MDLConnTabBondNS0_9allocatorIS2_EEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：28 行

```asm
000000000059eed4	sub	sp, sp, #0x50
000000000059eed8	stp	x22, x21, [sp, #0x20]
000000000059eedc	stp	x20, x19, [sp, #0x30]
000000000059eee0	stp	x29, x30, [sp, #0x40]
000000000059eee4	add	x29, sp, #0x40
000000000059eee8	mov	x2, x1
000000000059eeec	mov	x19, x0
000000000059eef0	add	x0, x0, #0x1a0
000000000059eef4	add	x1, x19, #0x20
000000000059eef8	mov	x21, sp
000000000059eefc	mov	x8, sp
000000000059ef00	bl	__ZNK24AttachmentPointGenerator19GenerateAttachmentsERKNSt3__16vectorIiNS0_9allocatorIiEEEERKNS1_I14MDLConnTabBondNS2_IS7_EEEE
000000000059ef04	add	x20, x19, #0x188
000000000059ef08	mov	x0, x20
000000000059ef0c	bl	__ZNSt3__16vectorI27MDLSuperatomAttachmentPointNS_9allocatorIS1_EEE13__vdeallocateEv
000000000059ef10	ldr	q0, [sp]
000000000059ef14	str	q0, [x20]
000000000059ef18	ldr	x8, [sp, #0x10]
000000000059ef1c	str	x8, [x19, #0x198]
000000000059ef20	stp	xzr, xzr, [sp]
000000000059ef24	stp	xzr, x21, [sp, #0x10]
000000000059ef28	add	x0, sp, #0x18
000000000059ef2c	bl	__ZNSt3__16vectorI27MDLSuperatomAttachmentPointNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
000000000059ef30	ldp	x29, x30, [sp, #0x40]
000000000059ef34	ldp	x20, x19, [sp, #0x30]
000000000059ef38	ldp	x22, x21, [sp, #0x20]
000000000059ef3c	add	sp, sp, #0x50
000000000059ef40	ret
```

### `MDLConnTabSGroup::ContainsAtom(int) const`

- **符号原名**：`__ZNK16MDLConnTabSGroup12ContainsAtomEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：13 行

```asm
000000000059d944	ldp	x8, x9, [x0, #0x20]
000000000059d948	cmp	x8, x9
000000000059d94c	b.eq	0x59d96c
000000000059d950	ldr	w10, [x8]
000000000059d954	cmp	w10, w1
000000000059d958	b.eq	0x59d96c
000000000059d95c	add	x8, x8, #0x4
000000000059d960	cmp	x8, x9
000000000059d964	b.ne	0x59d950
000000000059d968	mov	x8, x9
000000000059d96c	cmp	x8, x9
000000000059d970	cset	w0, ne
000000000059d974	ret
```

### `MDLConnTabSGroup::GetTypeAsText() const`

- **符号原名**：`__ZNK16MDLConnTabSGroup13GetTypeAsTextEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：12 行

```asm
000000000059d978	mov	x9, x0
000000000059d97c	mov	x0, x8
000000000059d980	ldrsw	x8, [x9, #0x8]
000000000059d984	cmp	w8, #0xd
000000000059d988	b.hi	0x59d99c
000000000059d98c	adrp	x9, 1071 ; 0x9cc000
000000000059d990	add	x9, x9, #0x9a0
000000000059d994	ldr	x1, [x9, x8, lsl #3]
000000000059d998	b	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
000000000059d99c	adrp	x1, 918 ; 0x933000
000000000059d9a0	add	x1, x1, #0xa60 ; literal pool for: "GEN"
000000000059d9a4	b	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
```

### `MDLConnTabSGroup::HasCrossingBonds() const`

- **符号原名**：`__ZNK16MDLConnTabSGroup16HasCrossingBondsEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
000000000059ee20	ldp	x9, x8, [x0, #0x38]
000000000059ee24	sub	x8, x8, x9
000000000059ee28	cmp	x8, #0x4
000000000059ee2c	cset	w0, hi
000000000059ee30	ret
```

