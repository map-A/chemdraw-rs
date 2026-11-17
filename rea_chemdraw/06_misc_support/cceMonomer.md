# 类反汇编规范：`cceMonomer`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：30

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `cceMonomer::ExpandMonomer()` | 30 | Medium |
| `cceMonomer::GetMonomerType() const` | 5 | Medium |
| `cceMonomer::Dump(unsigned long, std::__1::basic_ostream<char, std::__1::char_traits<char>>&, bool) const` | 156 | Complex |
| `cceMonomer::GetMonomer(cceMonomerIdentifier const&)` | 11 | Medium |
| `cceMonomer::SetMonomerTemplate(boost::shared_ptr<cceMonomerTemplate const>)` | 2 | Trivial/Inline |
| `cceMonomer::MakeInlineMonomer(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, ccePolymerType, cceMonomerType)` | 146 | Complex |
| `cceMonomer::IsHELMInlineSmiles(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 17 | Medium |
| `cceMonomer::IsHELMInlineAtomMappedSmiles(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 66 | Complex |
| `cceMonomer::IsHELMInlineExtendedSmiles(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 64 | Complex |
| `cceMonomer::IsHELMRGroupSmiles(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 73 | Complex |
| `cceMonomer::ConvertRGroupToExtendedSmiles(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 211 | Complex |
| `cceMonomer::ConvertAtomMappedToExtendedSmiles(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 165 | Complex |
| `cceMonomer::GetScreen(ccMoleculeOrReaction const&, bool, bool)` | 19 | Medium |
| `cceMonomer::GetScreenForMolecule(ccMoleculeOrReaction const&, bool, bool)` | 54 | Complex |
| `cceMonomer::GetAbasQuery(ccMoleculeOrReaction const&, bool, bool)` | 20 | Medium |
| `cceMonomer::GenerateHELMStringInlineSmiles() const` | 183 | Complex |
| `cceMonomer::GenerateHELMString(std::__1::basic_ostringstream<char, std::__1::char_traits<char>, std::__1::allocator<char>>&) const` | 40 | Complex |
| `cceMonomer::GenerateHELMStringName() const` | 132 | Complex |
| `cceMonomer::GenerateComplementaryHELMString() const` | 459 | Complex |
| `cceMonomer::GetConnectedRibose() const` | 111 | Complex |
| `cceMonomer::GenerateFASTAStringName() const` | 156 | Complex |
| `cceMonomer::GenerateFASTAString(std::__1::basic_ostringstream<char, std::__1::char_traits<char>, std::__1::allocator<char>>&) const` | 38 | Complex |
| `cceMonomer::HasInlineGroup(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 45 | Complex |
| `cceMonomer::GetInlineAnnotation() const` | 2 | Trivial/Inline |
| `cceMonomer::SetInlineAnnotation(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 2 | Trivial/Inline |
| `cceMonomer::~cceMonomer()` | 1 | Trivial/Inline |
| `cceMonomer::~cceMonomer()` | 5 | Medium |
| `cceMonomer::GetType() const` | 2 | Trivial/Inline |
| `cceMonomer::GetTypePlusBases() const` | 3 | Trivial/Inline |
| `cceMonomer::~cceMonomer()` | 26 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `cceMonomer::GenerateComplementaryHELMString() const`

- **符号原名**：`__ZNK10cceMonomer31GenerateComplementaryHELMStringEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：459 行

```asm
00000000000f4868	sub	sp, sp, #0xa0
00000000000f486c	stp	x24, x23, [sp, #0x60]
00000000000f4870	stp	x22, x21, [sp, #0x70]
00000000000f4874	stp	x20, x19, [sp, #0x80]
00000000000f4878	stp	x29, x30, [sp, #0x90]
00000000000f487c	add	x29, sp, #0x90
00000000000f4880	mov	x20, x0
00000000000f4884	mov	x19, x8
00000000000f4888	adrp	x8, 2224 ; 0x9a4000
00000000000f488c	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000000f4890	ldr	x8, [x8]
00000000000f4894	stur	x8, [x29, #-0x38]
00000000000f4898	add	x8, sp, #0x40
00000000000f489c	add	x21, x8, #0x8
00000000000f48a0	ldr	x0, [x0, #0xd0]
00000000000f48a4	ldr	x8, [x20, #0xd8]
00000000000f48a8	stp	x0, x8, [sp, #0x40]
00000000000f48ac	cbz	x8, 0xf48bc
00000000000f48b0	add	x8, x8, #0x8
00000000000f48b4	mov	w9, #0x1
00000000000f48b8	ldadd	w9, w8, [x8]
00000000000f48bc	bl	__ZNK18cceMonomerTemplate16GetNaturalAnalogEv
00000000000f48c0	mov	x22, x0
00000000000f48c4	add	x0, sp, #0x10
00000000000f48c8	bl	0x88913c ; symbol stub for: __ZNSt3__16localeC1Ev
00000000000f48cc	ldrsb	w8, [x22, #0x17]
00000000000f48d0	cmp	w8, #0x0
00000000000f48d4	ldp	x9, x10, [x22]
00000000000f48d8	csel	x1, x9, x22, lt
00000000000f48dc	and	x8, x8, #0xff
00000000000f48e0	csel	x8, x10, x8, lt
00000000000f48e4	add	x3, x1, x8
00000000000f48e8	add	x0, sp, #0x28
00000000000f48ec	add	x2, sp, #0x10
00000000000f48f0	add	x4, sp, #0x10
00000000000f48f4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE20__init_with_sentinelB8ue170006IN5boost9iterators18transform_iteratorINS7_9algorithm6detail9to_upperFIcEENS_11__wrap_iterIPKcEENS7_11use_defaultESI_EESJ_EEvT_T0_
00000000000f48f8	add	x0, sp, #0x10
00000000000f48fc	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
00000000000f4900	mov	x0, x21
00000000000f4904	bl	__ZN5boost6detail12shared_countD2Ev
00000000000f4908	ldr	x0, [x20, #0xd0]
00000000000f490c	cbz	x0, 0xf4c58
00000000000f4910	bl	__ZNK18cceMonomerTemplate14GetMonomerTypeEv
00000000000f4914	cmp	w0, #0x2
00000000000f4918	b.ne	0xf4988
00000000000f491c	add	x0, sp, #0x28
00000000000f4920	bl	__ZN18cceMonomerTemplate21IsNaturalAnalogRiboseERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000000f4924	tbnz	w0, #0x0, 0xf4934
00000000000f4928	add	x0, sp, #0x28
00000000000f492c	bl	__ZN18cceMonomerTemplate24IsNaturalAnalogPhosphateERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000000f4930	tbz	w0, #0x0, 0xf4d90
00000000000f4934	add	x0, sp, #0x10
00000000000f4938	bl	0x88913c ; symbol stub for: __ZNSt3__16localeC1Ev
00000000000f493c	add	x0, sp, #0x40
00000000000f4940	add	x1, sp, #0x10
00000000000f4944	bl	0x889130 ; symbol stub for: __ZNSt3__16localeC1ERKS0_
00000000000f4948	ldrsb	w8, [sp, #0x3f]
00000000000f494c	cmp	w8, #0x0
00000000000f4950	add	x9, sp, #0x28
00000000000f4954	ldp	x10, x11, [sp, #0x28]
00000000000f4958	csel	x20, x10, x9, lt
00000000000f495c	and	x8, x8, #0xff
00000000000f4960	csel	x21, x11, x8, lt
00000000000f4964	cbz	x21, 0xf4a24
00000000000f4968	adrp	x2, 2085 ; 0x919000
00000000000f496c	add	x2, x2, #0x870 ; literal pool for: "d"
00000000000f4970	add	x0, sp, #0x40
00000000000f4974	mov	x1, x20
00000000000f4978	bl	__ZNK5boost9algorithm9is_iequalclIccEEbRKT_RKT0_
00000000000f497c	tbz	w0, #0x0, 0xf4abc
00000000000f4980	add	x22, x20, #0x1
00000000000f4984	b	0xf4a28
00000000000f4988	ldr	x0, [x20, #0xd0]
00000000000f498c	cbz	x0, 0xf4c58
00000000000f4990	bl	__ZNK18cceMonomerTemplate14GetMonomerTypeEv
00000000000f4994	cmp	w0, #0x4
00000000000f4998	b.ne	0xf4c58
00000000000f499c	mov	x0, x20
00000000000f49a0	bl	__ZNK10cceMonomer18GetConnectedRiboseEv
00000000000f49a4	cbz	x0, 0xf4cc0
00000000000f49a8	add	x8, sp, #0x40
00000000000f49ac	add	x20, x8, #0x8
00000000000f49b0	ldp	x8, x9, [x0, #0xd0]
00000000000f49b4	stp	x8, x9, [sp, #0x40]
00000000000f49b8	cbz	x9, 0xf49c8
00000000000f49bc	add	x9, x9, #0x8
00000000000f49c0	mov	w10, #0x1
00000000000f49c4	ldadd	w10, w9, [x9]
00000000000f49c8	mov	x0, x8
00000000000f49cc	bl	__ZNK18cceMonomerTemplate16GetNaturalAnalogEv
00000000000f49d0	mov	x21, x0
00000000000f49d4	add	x0, sp, #0x8
00000000000f49d8	bl	0x88913c ; symbol stub for: __ZNSt3__16localeC1Ev
00000000000f49dc	add	x0, sp, #0x10
00000000000f49e0	add	x1, sp, #0x8
00000000000f49e4	bl	0x889130 ; symbol stub for: __ZNSt3__16localeC1ERKS0_
00000000000f49e8	ldrsb	w8, [x21, #0x17]
00000000000f49ec	cmp	w8, #0x0
00000000000f49f0	ldp	x9, x10, [x21]
00000000000f49f4	csel	x21, x9, x21, lt
00000000000f49f8	and	x8, x8, #0xff
00000000000f49fc	csel	x22, x10, x8, lt
00000000000f4a00	cbz	x22, 0xf4a4c
00000000000f4a04	adrp	x2, 2081 ; 0x915000
00000000000f4a08	add	x2, x2, #0x4a5 ; literal pool for: "r"
00000000000f4a0c	add	x0, sp, #0x10
00000000000f4a10	mov	x1, x21
00000000000f4a14	bl	__ZNK5boost9algorithm9is_iequalclIccEEbRKT_RKT0_
00000000000f4a18	cbz	w0, 0xf4b40
00000000000f4a1c	add	x23, x21, #0x1
00000000000f4a20	b	0xf4a50
00000000000f4a24	mov	x22, x20
00000000000f4a28	add	x0, sp, #0x40
00000000000f4a2c	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
00000000000f4a30	cbz	x21, 0xf4ac4
00000000000f4a34	add	x8, x20, x21
00000000000f4a38	cmp	x22, x8
00000000000f4a3c	b.ne	0xf4ac4
00000000000f4a40	add	x0, sp, #0x10
00000000000f4a44	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
00000000000f4a48	b	0xf4be0
00000000000f4a4c	mov	x23, x21
00000000000f4a50	add	x0, sp, #0x10
00000000000f4a54	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
00000000000f4a58	add	x0, sp, #0x8
00000000000f4a5c	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
00000000000f4a60	mov	x0, x20
00000000000f4a64	bl	__ZN5boost6detail12shared_countD2Ev
00000000000f4a68	cbz	x22, 0xf4b58
00000000000f4a6c	add	x8, x21, x22
00000000000f4a70	cmp	x23, x8
00000000000f4a74	b.ne	0xf4b58
00000000000f4a78	ldrsb	w8, [sp, #0x3f]
00000000000f4a7c	ldr	x9, [sp, #0x28]
00000000000f4a80	cmp	w8, #0x0
00000000000f4a84	add	x8, sp, #0x28
00000000000f4a88	csel	x20, x9, x8, lt
00000000000f4a8c	adrp	x8, 2293 ; 0x9e9000
00000000000f4a90	add	x8, x8, #0x9c8
00000000000f4a94	ldaprb	w8, [x8]
00000000000f4a98	tbz	w8, #0x0, 0xf4df4
00000000000f4a9c	ldrsb	w0, [x20]
00000000000f4aa0	bl	0x8893d0 ; symbol stub for: ___toupper
00000000000f4aa4	strb	w0, [sp, #0x40]
00000000000f4aa8	adrp	x0, 2293 ; 0x9e9000
00000000000f4aac	add	x0, x0, #0x9b0
00000000000f4ab0	add	x1, sp, #0x40
00000000000f4ab4	bl	__ZNKSt3__13mapIccNS_4lessIcEENS_9allocatorINS_4pairIKccEEEEE2atERS5_
00000000000f4ab8	b	0xf4b98
00000000000f4abc	add	x0, sp, #0x40
00000000000f4ac0	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
00000000000f4ac4	add	x0, sp, #0x8
00000000000f4ac8	bl	0x88913c ; symbol stub for: __ZNSt3__16localeC1Ev
00000000000f4acc	add	x0, sp, #0x40
00000000000f4ad0	add	x1, sp, #0x8
00000000000f4ad4	bl	0x889130 ; symbol stub for: __ZNSt3__16localeC1ERKS0_
00000000000f4ad8	ldrsb	w8, [sp, #0x3f]
00000000000f4adc	cmp	w8, #0x0
00000000000f4ae0	add	x9, sp, #0x28
00000000000f4ae4	ldp	x10, x11, [sp, #0x28]
00000000000f4ae8	csel	x20, x10, x9, lt
00000000000f4aec	and	x8, x8, #0xff
00000000000f4af0	csel	x21, x11, x8, lt
00000000000f4af4	cbz	x21, 0xf4bb0
00000000000f4af8	mov	x22, #0x0
00000000000f4afc	cmp	x21, #0x1
00000000000f4b00	mov	w8, #0x2
00000000000f4b04	csinc	x23, x8, xzr, ne
00000000000f4b08	adrp	x24, 2085 ; 0x919000
00000000000f4b0c	add	x24, x24, #0x872 ; literal pool for: "dR"
00000000000f4b10	add	x2, x24, x22
00000000000f4b14	add	x1, x20, x22
00000000000f4b18	add	x0, sp, #0x40
00000000000f4b1c	bl	__ZNK5boost9algorithm9is_iequalclIccEEbRKT_RKT0_
00000000000f4b20	cbz	w0, 0xf4bf4
00000000000f4b24	add	x22, x22, #0x1
00000000000f4b28	cmp	x23, x22
00000000000f4b2c	b.ne	0xf4b10
00000000000f4b30	cmp	x22, #0x2
00000000000f4b34	cset	w23, eq
00000000000f4b38	add	x22, x20, x22
00000000000f4b3c	b	0xf4bb8
00000000000f4b40	add	x0, sp, #0x10
00000000000f4b44	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
00000000000f4b48	add	x0, sp, #0x8
00000000000f4b4c	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
00000000000f4b50	mov	x0, x20
00000000000f4b54	bl	__ZN5boost6detail12shared_countD2Ev
00000000000f4b58	ldrsb	w8, [sp, #0x3f]
00000000000f4b5c	ldr	x9, [sp, #0x28]
00000000000f4b60	cmp	w8, #0x0
00000000000f4b64	add	x8, sp, #0x28
00000000000f4b68	csel	x20, x9, x8, lt
00000000000f4b6c	adrp	x8, 2293 ; 0x9e9000
00000000000f4b70	add	x8, x8, #0x9e8
00000000000f4b74	ldaprb	w8, [x8]
00000000000f4b78	tbz	w8, #0x0, 0xf4d24
00000000000f4b7c	ldrsb	w0, [x20]
00000000000f4b80	bl	0x8893d0 ; symbol stub for: ___toupper
00000000000f4b84	strb	w0, [sp, #0x40]
00000000000f4b88	adrp	x0, 2293 ; 0x9e9000
00000000000f4b8c	add	x0, x0, #0x9d0
00000000000f4b90	add	x1, sp, #0x40
00000000000f4b94	bl	__ZNKSt3__13mapIccNS_4lessIcEENS_9allocatorINS_4pairIKccEEEEE2atERS5_
00000000000f4b98	ldrb	w8, [x0]
00000000000f4b9c	mov	w9, #0x1
00000000000f4ba0	strb	w9, [x19, #0x17]
00000000000f4ba4	strb	w8, [x19]
00000000000f4ba8	strb	wzr, [x19, #0x1]
00000000000f4bac	b	0xf4c18
00000000000f4bb0	mov	w23, #0x0
00000000000f4bb4	mov	x22, x20
00000000000f4bb8	add	x0, sp, #0x40
00000000000f4bbc	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
00000000000f4bc0	add	x0, sp, #0x8
00000000000f4bc4	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
00000000000f4bc8	add	x0, sp, #0x10
00000000000f4bcc	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
00000000000f4bd0	cbz	w23, 0xf4c0c
00000000000f4bd4	add	x8, x20, x21
00000000000f4bd8	cmp	x22, x8
00000000000f4bdc	b.ne	0xf4c0c
00000000000f4be0	adrp	x1, 2085 ; 0x919000
00000000000f4be4	add	x1, x1, #0x872 ; literal pool for: "dR"
00000000000f4be8	add	x0, sp, #0x28
00000000000f4bec	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
00000000000f4bf0	b	0xf4c0c
00000000000f4bf4	add	x0, sp, #0x40
00000000000f4bf8	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
00000000000f4bfc	add	x0, sp, #0x8
00000000000f4c00	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
00000000000f4c04	add	x0, sp, #0x10
00000000000f4c08	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
00000000000f4c0c	add	x0, sp, #0x28
00000000000f4c10	mov	x8, x19
00000000000f4c14	bl	__ZN12_GLOBAL__N_117FormatMonomerNameERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000000f4c18	ldrsb	w8, [sp, #0x3f]
00000000000f4c1c	tbz	w8, #0x1f, 0xf4c28
00000000000f4c20	ldr	x0, [sp, #0x28]
00000000000f4c24	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000f4c28	ldur	x8, [x29, #-0x38]
00000000000f4c2c	adrp	x9, 2224 ; 0x9a4000
00000000000f4c30	ldr	x9, [x9, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000000f4c34	ldr	x9, [x9]
00000000000f4c38	cmp	x9, x8
00000000000f4c3c	b.ne	0xf4cbc
00000000000f4c40	ldp	x29, x30, [sp, #0x90]
00000000000f4c44	ldp	x20, x19, [sp, #0x80]
00000000000f4c48	ldp	x22, x21, [sp, #0x70]
00000000000f4c4c	ldp	x24, x23, [sp, #0x60]
; ... (truncated 209 instructions)
```

### `cceMonomer::ConvertRGroupToExtendedSmiles(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN10cceMonomer29ConvertRGroupToExtendedSmilesERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：211 行

```asm
00000000000f3b50	sub	sp, sp, #0xf0
00000000000f3b54	stp	x26, x25, [sp, #0xa0]
00000000000f3b58	stp	x24, x23, [sp, #0xb0]
00000000000f3b5c	stp	x22, x21, [sp, #0xc0]
00000000000f3b60	stp	x20, x19, [sp, #0xd0]
00000000000f3b64	stp	x29, x30, [sp, #0xe0]
00000000000f3b68	add	x29, sp, #0xe0
00000000000f3b6c	mov	x19, x8
00000000000f3b70	ldrsb	w8, [x0, #0x17]
00000000000f3b74	tbnz	w8, #0x1f, 0xf3b8c
00000000000f3b78	ldr	q0, [x0]
00000000000f3b7c	str	q0, [sp, #0x60]
00000000000f3b80	ldr	x8, [x0, #0x10]
00000000000f3b84	str	x8, [sp, #0x70]
00000000000f3b88	b	0xf3b98
00000000000f3b8c	ldp	x1, x2, [x0]
00000000000f3b90	add	x0, sp, #0x60
00000000000f3b94	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000000f3b98	mov	w20, #0x1
00000000000f3b9c	add	x24, sp, #0x20
00000000000f3ba0	adrp	x21, 2086 ; 0x919000
00000000000f3ba4	add	x21, x21, #0x796 ; literal pool for: "[R"
00000000000f3ba8	adrp	x22, 2084 ; 0x917000
00000000000f3bac	add	x22, x22, #0x857 ; literal pool for: "]"
00000000000f3bb0	add	x25, sp, #0x40
00000000000f3bb4	add	x26, sp, #0x60
00000000000f3bb8	adrp	x23, 2086 ; 0x919000
00000000000f3bbc	add	x23, x23, #0x799 ; literal pool for: "[*:"
00000000000f3bc0	add	x8, sp, #0x20
00000000000f3bc4	mov	x0, x20
00000000000f3bc8	bl	0x8891d8 ; symbol stub for: __ZNSt3__19to_stringEi
00000000000f3bcc	add	x0, sp, #0x20
00000000000f3bd0	mov	x1, #0x0
00000000000f3bd4	mov	x2, x21
00000000000f3bd8	bl	0x888d28 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6insertEmPKc
00000000000f3bdc	ldr	q0, [x0]
00000000000f3be0	ldr	x8, [x0, #0x10]
00000000000f3be4	stur	x8, [x29, #-0x50]
00000000000f3be8	stur	q0, [x29, #-0x60]
00000000000f3bec	stp	xzr, xzr, [x0, #0x8]
00000000000f3bf0	str	xzr, [x0]
00000000000f3bf4	sub	x0, x29, #0x60
00000000000f3bf8	mov	x1, x22
00000000000f3bfc	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000000f3c00	ldr	q0, [x0]
00000000000f3c04	ldr	x8, [x0, #0x10]
00000000000f3c08	str	x8, [sp, #0x50]
00000000000f3c0c	str	q0, [sp, #0x40]
00000000000f3c10	stp	xzr, xzr, [x0, #0x8]
00000000000f3c14	str	xzr, [x0]
00000000000f3c18	ldursb	w8, [x29, #-0x49]
00000000000f3c1c	tbz	w8, #0x1f, 0xf3c28
00000000000f3c20	ldur	x0, [x29, #-0x60]
00000000000f3c24	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000f3c28	ldrsb	w8, [sp, #0x37]
00000000000f3c2c	tbz	w8, #0x1f, 0xf3c38
00000000000f3c30	ldr	x0, [sp, #0x20]
00000000000f3c34	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000f3c38	add	x8, sp, #0x8
00000000000f3c3c	mov	x0, x20
00000000000f3c40	bl	0x8891d8 ; symbol stub for: __ZNSt3__19to_stringEi
00000000000f3c44	add	x0, sp, #0x8
00000000000f3c48	mov	x1, #0x0
00000000000f3c4c	mov	x2, x23
00000000000f3c50	bl	0x888d28 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6insertEmPKc
00000000000f3c54	ldr	q0, [x0]
00000000000f3c58	ldr	x8, [x0, #0x10]
00000000000f3c5c	stur	x8, [x29, #-0x50]
00000000000f3c60	stur	q0, [x29, #-0x60]
00000000000f3c64	stp	xzr, xzr, [x0, #0x8]
00000000000f3c68	str	xzr, [x0]
00000000000f3c6c	sub	x0, x29, #0x60
00000000000f3c70	mov	x1, x22
00000000000f3c74	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000000f3c78	ldr	q0, [x0]
00000000000f3c7c	ldr	x8, [x0, #0x10]
00000000000f3c80	str	x8, [sp, #0x30]
00000000000f3c84	str	q0, [sp, #0x20]
00000000000f3c88	stp	xzr, xzr, [x0, #0x8]
00000000000f3c8c	str	xzr, [x0]
00000000000f3c90	ldursb	w8, [x29, #-0x49]
00000000000f3c94	tbz	w8, #0x1f, 0xf3ca0
00000000000f3c98	ldur	x0, [x29, #-0x60]
00000000000f3c9c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000f3ca0	ldrsb	w8, [sp, #0x1f]
00000000000f3ca4	tbz	w8, #0x1f, 0xf3cb0
00000000000f3ca8	ldr	x0, [sp, #0x8]
00000000000f3cac	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000f3cb0	ldrb	w8, [sp, #0x57]
00000000000f3cb4	sxtb	w9, w8
00000000000f3cb8	cmp	w9, #0x0
00000000000f3cbc	ldp	x9, x10, [sp, #0x40]
00000000000f3cc0	csel	x9, x9, x25, lt
00000000000f3cc4	csel	x12, x10, x8, lt
00000000000f3cc8	ldrsb	w8, [sp, #0x37]
00000000000f3ccc	cmp	w8, #0x0
00000000000f3cd0	ldp	x10, x11, [sp, #0x20]
00000000000f3cd4	csel	x2, x10, x24, lt
00000000000f3cd8	and	x10, x8, #0xff
00000000000f3cdc	csel	x11, x11, x10, lt
00000000000f3ce0	ldrb	w10, [sp, #0x77]
00000000000f3ce4	sxtb	w13, w10
00000000000f3ce8	cmp	w13, #0x0
00000000000f3cec	ldp	x13, x14, [sp, #0x60]
00000000000f3cf0	csel	x4, x13, x26, lt
00000000000f3cf4	csel	x13, x14, x10, lt
00000000000f3cf8	cbz	x13, 0xf3d94
00000000000f3cfc	cbz	x12, 0xf3d94
00000000000f3d00	add	x10, x9, x12
00000000000f3d04	add	x3, x2, x11
00000000000f3d08	add	x11, x4, x13
00000000000f3d0c	sub	x12, x12, #0x1
00000000000f3d10	sub	x13, x13, #0x1
00000000000f3d14	mov	x14, #0x0
00000000000f3d18	ldrb	w15, [x4, x14]
00000000000f3d1c	ldrb	w16, [x9, x14]
00000000000f3d20	cmp	w15, w16
00000000000f3d24	b.ne	0xf3d4c
00000000000f3d28	add	x16, x14, #0x1
00000000000f3d2c	cmp	x13, x14
00000000000f3d30	b.eq	0xf3d40
00000000000f3d34	cmp	x12, x14
00000000000f3d38	mov	x14, x16
00000000000f3d3c	b.ne	0xf3d18
00000000000f3d40	add	x15, x9, x16
00000000000f3d44	add	x5, x4, x16
00000000000f3d48	b	0xf3d54
00000000000f3d4c	add	x15, x9, x14
00000000000f3d50	add	x5, x4, x14
00000000000f3d54	cmp	x15, x10
00000000000f3d58	b.eq	0xf3d70
00000000000f3d5c	add	x4, x4, #0x1
00000000000f3d60	sub	x13, x13, #0x1
00000000000f3d64	cmp	x4, x11
00000000000f3d68	b.ne	0xf3d14
00000000000f3d6c	b	0xf3d94
00000000000f3d70	cmp	x4, x5
00000000000f3d74	b.eq	0xf3d94
00000000000f3d78	stp	x9, x10, [x29, #-0x60]
00000000000f3d7c	add	x0, sp, #0x60
00000000000f3d80	sub	x1, x29, #0x60
00000000000f3d84	mov	x6, x2
00000000000f3d88	mov	x7, x3
00000000000f3d8c	bl	__ZN5boost9algorithm6detail21find_format_all_impl2INSt3__112basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEENS1_13first_finderFINS3_11__wrap_iterIPKcEENS0_8is_equalEEENS1_13const_formatFINS_14iterator_rangeISE_EEEENSI_INSB_IPcEEEESJ_EEvRT_T0_T1_T2_T3_
00000000000f3d90	ldrb	w8, [sp, #0x37]
00000000000f3d94	tbz	w8, #0x7, 0xf3da0
00000000000f3d98	ldr	x0, [sp, #0x20]
00000000000f3d9c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000f3da0	ldrsb	w8, [sp, #0x57]
00000000000f3da4	tbz	w8, #0x1f, 0xf3db0
00000000000f3da8	ldr	x0, [sp, #0x40]
00000000000f3dac	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000f3db0	add	w20, w20, #0x1
00000000000f3db4	cmp	w20, #0xa
00000000000f3db8	b.ne	0xf3bc0
00000000000f3dbc	add	x0, sp, #0x60
00000000000f3dc0	mov	x8, x19
00000000000f3dc4	bl	__ZN10cceMonomer33ConvertAtomMappedToExtendedSmilesERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000000f3dc8	ldrsb	w8, [sp, #0x77]
00000000000f3dcc	tbz	w8, #0x1f, 0xf3dd8
00000000000f3dd0	ldr	x0, [sp, #0x60]
00000000000f3dd4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000f3dd8	ldp	x29, x30, [sp, #0xe0]
00000000000f3ddc	ldp	x20, x19, [sp, #0xd0]
00000000000f3de0	ldp	x22, x21, [sp, #0xc0]
00000000000f3de4	ldp	x24, x23, [sp, #0xb0]
00000000000f3de8	ldp	x26, x25, [sp, #0xa0]
00000000000f3dec	add	sp, sp, #0xf0
00000000000f3df0	ret
00000000000f3df4	b	0xf3e80
00000000000f3df8	mov	x19, x0
00000000000f3dfc	ldrsb	w8, [sp, #0x37]
00000000000f3e00	tbz	w8, #0x1f, 0xf3e40
00000000000f3e04	ldr	x0, [sp, #0x20]
00000000000f3e08	b	0xf3e34
00000000000f3e0c	mov	x19, x0
00000000000f3e10	ldursb	w8, [x29, #-0x49]
00000000000f3e14	tbz	w8, #0x1f, 0xf3e28
00000000000f3e18	ldur	x0, [x29, #-0x60]
00000000000f3e1c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000f3e20	b	0xf3e28
00000000000f3e24	mov	x19, x0
00000000000f3e28	ldrsb	w8, [sp, #0x1f]
00000000000f3e2c	tbz	w8, #0x1f, 0xf3e40
00000000000f3e30	ldr	x0, [sp, #0x8]
00000000000f3e34	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000f3e38	b	0xf3e40
00000000000f3e3c	mov	x19, x0
00000000000f3e40	ldrsb	w8, [sp, #0x57]
00000000000f3e44	tbz	w8, #0x1f, 0xf3e84
00000000000f3e48	ldr	x0, [sp, #0x40]
00000000000f3e4c	b	0xf3e78
00000000000f3e50	mov	x19, x0
00000000000f3e54	ldursb	w8, [x29, #-0x49]
00000000000f3e58	tbz	w8, #0x1f, 0xf3e6c
00000000000f3e5c	ldur	x0, [x29, #-0x60]
00000000000f3e60	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000f3e64	b	0xf3e6c
00000000000f3e68	mov	x19, x0
00000000000f3e6c	ldrsb	w8, [sp, #0x37]
00000000000f3e70	tbz	w8, #0x1f, 0xf3e84
00000000000f3e74	ldr	x0, [sp, #0x20]
00000000000f3e78	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000f3e7c	b	0xf3e84
00000000000f3e80	mov	x19, x0
00000000000f3e84	ldrsb	w8, [sp, #0x77]
00000000000f3e88	tbz	w8, #0x1f, 0xf3e94
00000000000f3e8c	ldr	x0, [sp, #0x60]
00000000000f3e90	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000f3e94	mov	x0, x19
00000000000f3e98	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cceMonomer::GenerateHELMStringInlineSmiles() const`

- **符号原名**：`__ZNK10cceMonomer30GenerateHELMStringInlineSmilesEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：183 行

```asm
00000000000f42d4	stp	x28, x27, [sp, #-0x40]!
00000000000f42d8	stp	x22, x21, [sp, #0x10]
00000000000f42dc	stp	x20, x19, [sp, #0x20]
00000000000f42e0	stp	x29, x30, [sp, #0x30]
00000000000f42e4	add	x29, sp, #0x30
00000000000f42e8	sub	sp, sp, #0x370
00000000000f42ec	mov	x20, x0
00000000000f42f0	mov	x19, x8
00000000000f42f4	adrp	x8, 2224 ; 0x9a4000
00000000000f42f8	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000000f42fc	ldr	x8, [x8]
00000000000f4300	stur	x8, [x29, #-0x38]
00000000000f4304	add	x8, sp, #0xb0
00000000000f4308	add	x0, x8, #0x8
00000000000f430c	ldp	x21, x8, [x20, #0xd0]
00000000000f4310	stp	x21, x8, [sp, #0xb0]
00000000000f4314	cbz	x8, 0xf4324
00000000000f4318	add	x8, x8, #0x8
00000000000f431c	mov	w9, #0x1
00000000000f4320	ldadd	w9, w8, [x8]
00000000000f4324	bl	__ZN5boost6detail12shared_countD2Ev
00000000000f4328	cbz	x21, 0xf44c8
00000000000f432c	add	x8, sp, #0xb0
00000000000f4330	add	x22, x8, #0x8
00000000000f4334	ldp	x21, x8, [x20, #0xd0]
00000000000f4338	stp	x21, x8, [sp, #0xb0]
00000000000f433c	cbz	x8, 0xf434c
00000000000f4340	add	x8, x8, #0x8
00000000000f4344	mov	w9, #0x1
00000000000f4348	ldadd	w9, w8, [x8]
00000000000f434c	mov	x0, x22
00000000000f4350	bl	__ZN5boost6detail12shared_countD2Ev
00000000000f4354	add	x8, sp, #0xb0
00000000000f4358	mov	x0, x21
00000000000f435c	bl	__ZNK18cceMonomerTemplate12GetStructureEv
00000000000f4360	ldr	x20, [sp, #0xb0]
00000000000f4364	mov	x0, x22
00000000000f4368	bl	__ZN5boost6detail12shared_countD2Ev
00000000000f436c	cbz	x20, 0xf44e0
00000000000f4370	mov	x22, sp
00000000000f4374	mov	x8, sp
00000000000f4378	mov	x0, x21
00000000000f437c	bl	__ZNK18cceMonomerTemplate12GetStructureEv
00000000000f4380	ldr	x1, [sp]
00000000000f4384	add	x0, sp, #0xb0
00000000000f4388	bl	__ZN11CDXDocumentC1ERKS_
00000000000f438c	add	x0, x22, #0x8
00000000000f4390	bl	__ZN5boost6detail12shared_countD2Ev
00000000000f4394	add	x8, sp, #0x98
00000000000f4398	add	x0, sp, #0xb0
00000000000f439c	bl	__Z40ConvertExternalConnectionPointsToRGroupsP11CDXDocument
00000000000f43a0	ldr	x0, [sp, #0x98]
00000000000f43a4	cbz	x0, 0xf43b0
00000000000f43a8	str	x0, [sp, #0xa0]
00000000000f43ac	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000f43b0	mov	x0, sp
00000000000f43b4	add	x1, sp, #0xb0
00000000000f43b8	mov	w2, #0x0
00000000000f43bc	mov	w3, #0xff
00000000000f43c0	bl	__ZN6CdxMolC1EPK11CDXDocument17TransferOwnershipi
00000000000f43c4	mov	x0, sp
00000000000f43c8	mov	w1, #0x1
00000000000f43cc	bl	__ZN6CdxMol18TakeOwnershipOfMolEb
00000000000f43d0	cbz	x0, 0xf4498
00000000000f43d4	adrp	x1, 2254 ; 0x9c2000
00000000000f43d8	add	x1, x1, #0x98
00000000000f43dc	adrp	x2, 2273 ; 0x9d5000
00000000000f43e0	add	x2, x2, #0xc68
00000000000f43e4	mov	x3, #0x0
00000000000f43e8	bl	0x889340 ; symbol stub for: ___dynamic_cast
00000000000f43ec	cbz	x0, 0xf4498
00000000000f43f0	mov	x21, x0
00000000000f43f4	mov	x8, x19
00000000000f43f8	mov	w1, #0x20
00000000000f43fc	mov	x2, #0x0
00000000000f4400	bl	__Z13ccMolToSmilesRK20ccMoleculeOrReactionjPP5ccErr
00000000000f4404	ldrsb	w8, [x19, #0x17]
00000000000f4408	tbnz	w8, #0x1f, 0xf4460
00000000000f440c	cbz	w8, 0xf4468
00000000000f4410	ldr	x8, [x21]
00000000000f4414	ldr	x8, [x8, #0x8]
00000000000f4418	mov	x0, x21
00000000000f441c	blr	x8
00000000000f4420	mov	x0, sp
00000000000f4424	bl	__ZN6CdxMolD1Ev
00000000000f4428	add	x0, sp, #0xb0
00000000000f442c	bl	__ZN11CDXDocumentD1Ev
00000000000f4430	ldur	x8, [x29, #-0x38]
00000000000f4434	adrp	x9, 2224 ; 0x9a4000
00000000000f4438	ldr	x9, [x9, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000000f443c	ldr	x9, [x9]
00000000000f4440	cmp	x9, x8
00000000000f4444	b.ne	0xf450c
00000000000f4448	add	sp, sp, #0x370
00000000000f444c	ldp	x29, x30, [sp, #0x30]
00000000000f4450	ldp	x20, x19, [sp, #0x20]
00000000000f4454	ldp	x22, x21, [sp, #0x10]
00000000000f4458	ldp	x28, x27, [sp], #0x40
00000000000f445c	ret
00000000000f4460	ldr	x8, [x19, #0x8]
00000000000f4464	cbnz	x8, 0xf4410
00000000000f4468	mov	w0, #0x18
00000000000f446c	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
00000000000f4470	mov	x22, x0
00000000000f4474	mov	w1, #0xa
00000000000f4478	bl	__ZN12cceExceptionC2E12cceErrorCode
00000000000f447c	adrp	x1, 2251 ; 0x9bf000
00000000000f4480	add	x1, x1, #0x668
00000000000f4484	adrp	x2, 0 ; 0xf4000
00000000000f4488	add	x2, x2, #0x5b4
00000000000f448c	mov	x0, x22
00000000000f4490	bl	0x889334 ; symbol stub for: ___cxa_throw
00000000000f4494	b	0xf44c4
00000000000f4498	mov	w0, #0x18
00000000000f449c	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
00000000000f44a0	mov	x19, x0
00000000000f44a4	mov	w1, #0xa
00000000000f44a8	bl	__ZN12cceExceptionC2E12cceErrorCode
00000000000f44ac	adrp	x1, 2251 ; 0x9bf000
00000000000f44b0	add	x1, x1, #0x668
00000000000f44b4	adrp	x2, 0 ; 0xf4000
00000000000f44b8	add	x2, x2, #0x5b4
00000000000f44bc	mov	x0, x19
00000000000f44c0	bl	0x889334 ; symbol stub for: ___cxa_throw
00000000000f44c4	brk	#0x1
00000000000f44c8	mov	w0, #0x18
00000000000f44cc	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
00000000000f44d0	mov	x19, x0
00000000000f44d4	mov	w1, #0xa
00000000000f44d8	bl	__ZN12cceExceptionC1E12cceErrorCode
00000000000f44dc	b	0xf44f4
00000000000f44e0	mov	w0, #0x18
00000000000f44e4	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
00000000000f44e8	mov	x19, x0
00000000000f44ec	mov	w1, #0xa
00000000000f44f0	bl	__ZN12cceExceptionC1E12cceErrorCode
00000000000f44f4	adrp	x1, 2251 ; 0x9bf000
00000000000f44f8	add	x1, x1, #0x668
00000000000f44fc	adrp	x2, 0 ; 0xf4000
00000000000f4500	add	x2, x2, #0x5b4
00000000000f4504	mov	x0, x19
00000000000f4508	bl	0x889334 ; symbol stub for: ___cxa_throw
00000000000f450c	bl	0x8893a0 ; symbol stub for: ___stack_chk_fail
00000000000f4510	mov	x20, x0
00000000000f4514	b	0xf4524
00000000000f4518	mov	x20, x0
00000000000f451c	mov	x0, x22
00000000000f4520	bl	0x8892ec ; symbol stub for: ___cxa_free_exception
00000000000f4524	ldrsb	w8, [x19, #0x17]
00000000000f4528	tbz	w8, #0x1f, 0xf4550
00000000000f452c	ldr	x0, [x19]
00000000000f4530	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000f4534	b	0xf4550
00000000000f4538	b	0xf453c
00000000000f453c	mov	x20, x0
00000000000f4540	mov	x0, x19
00000000000f4544	bl	0x8892ec ; symbol stub for: ___cxa_free_exception
00000000000f4548	b	0xf4598
00000000000f454c	mov	x20, x0
00000000000f4550	ldr	x8, [x21]
00000000000f4554	ldr	x8, [x8, #0x8]
00000000000f4558	mov	x0, x21
00000000000f455c	blr	x8
00000000000f4560	b	0xf457c
00000000000f4564	b	0xf4578
00000000000f4568	mov	x20, x0
00000000000f456c	mov	x0, x19
00000000000f4570	bl	0x8892ec ; symbol stub for: ___cxa_free_exception
00000000000f4574	b	0xf457c
00000000000f4578	mov	x20, x0
00000000000f457c	mov	x0, sp
00000000000f4580	bl	__ZN6CdxMolD1Ev
00000000000f4584	b	0xf4590
00000000000f4588	b	0xf458c
00000000000f458c	mov	x20, x0
00000000000f4590	add	x0, sp, #0xb0
00000000000f4594	bl	__ZN11CDXDocumentD1Ev
00000000000f4598	mov	x0, x20
00000000000f459c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
00000000000f45a0	mov	x20, x0
00000000000f45a4	add	x0, x22, #0x8
00000000000f45a8	bl	__ZN5boost6detail12shared_countD2Ev
00000000000f45ac	b	0xf4598
```

### `cceMonomer::ConvertAtomMappedToExtendedSmiles(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN10cceMonomer33ConvertAtomMappedToExtendedSmilesERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：165 行

```asm
00000000000f3e9c	sub	sp, sp, #0xa0
00000000000f3ea0	stp	x20, x19, [sp, #0x80]
00000000000f3ea4	stp	x29, x30, [sp, #0x90]
00000000000f3ea8	add	x29, sp, #0x90
00000000000f3eac	mov	x19, x8
00000000000f3eb0	ldrsb	w8, [x0, #0x17]
00000000000f3eb4	tbnz	w8, #0x1f, 0xf3ecc
00000000000f3eb8	ldr	q0, [x0]
00000000000f3ebc	stur	q0, [x29, #-0x30]
00000000000f3ec0	ldr	x8, [x0, #0x10]
00000000000f3ec4	stur	x8, [x29, #-0x20]
00000000000f3ec8	b	0xf3ed8
00000000000f3ecc	ldp	x1, x2, [x0]
00000000000f3ed0	sub	x0, x29, #0x30
00000000000f3ed4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000000f3ed8	adrp	x1, 2082 ; 0x915000
00000000000f3edc	add	x1, x1, #0x2f9 ; literal pool for: ""
00000000000f3ee0	mov	x0, x19
00000000000f3ee4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000000f3ee8	ldursb	w8, [x29, #-0x19]
00000000000f3eec	and	x9, x8, #0xff
00000000000f3ef0	tbnz	w8, #0x1f, 0xf3f14
00000000000f3ef4	cmp	w8, #0x2
00000000000f3ef8	b.lo	0xf3ff4
00000000000f3efc	ldurb	w10, [x29, #-0x30]
00000000000f3f00	cmp	w10, #0x5b
00000000000f3f04	b.ne	0xf3ff4
00000000000f3f08	sub	x11, x29, #0x30
00000000000f3f0c	mov	x10, x9
00000000000f3f10	b	0xf3f30
00000000000f3f14	ldur	x10, [x29, #-0x28]
00000000000f3f18	cmp	x10, #0x1
00000000000f3f1c	b.ls	0xf4014
00000000000f3f20	ldur	x11, [x29, #-0x30]
00000000000f3f24	ldrb	w12, [x11]
00000000000f3f28	cmp	w12, #0x5b
00000000000f3f2c	b.ne	0xf4014
00000000000f3f30	add	x10, x11, x10
00000000000f3f34	ldurb	w10, [x10, #-0x1]
00000000000f3f38	cmp	w10, #0x5d
00000000000f3f3c	b.ne	0xf3ff0
00000000000f3f40	mov	w11, #0x0
00000000000f3f44	sub	x12, x9, #0x1
00000000000f3f48	ldp	x13, x10, [x29, #-0x30]
00000000000f3f4c	sub	x14, x10, #0x1
00000000000f3f50	mov	w15, #0x1
00000000000f3f54	sub	x16, x29, #0x30
00000000000f3f58	tbnz	w8, #0x1f, 0xf3f6c
00000000000f3f5c	cmp	x15, x12
00000000000f3f60	b.hs	0xf3fa4
00000000000f3f64	ldrb	w17, [x16, x15]
00000000000f3f68	b	0xf3f78
00000000000f3f6c	cmp	x15, x14
00000000000f3f70	b.hs	0xf3fb0
00000000000f3f74	ldrb	w17, [x13, x15]
00000000000f3f78	cmp	w17, #0x5b
00000000000f3f7c	b.ne	0xf3f88
00000000000f3f80	add	w11, w11, #0x1
00000000000f3f84	b	0xf3f98
00000000000f3f88	cmp	w17, #0x5d
00000000000f3f8c	b.ne	0xf3f98
00000000000f3f90	subs	w11, w11, #0x1
00000000000f3f94	b.lt	0xf3ff0
00000000000f3f98	add	x15, x15, #0x1
00000000000f3f9c	tbz	w8, #0x1f, 0xf3f5c
00000000000f3fa0	b	0xf3f6c
00000000000f3fa4	cbnz	w11, 0xf3ff4
00000000000f3fa8	mov	x10, x9
00000000000f3fac	b	0xf3fb4
00000000000f3fb0	cbnz	w11, 0xf4014
00000000000f3fb4	sub	x3, x10, #0x2
00000000000f3fb8	add	x0, sp, #0x48
00000000000f3fbc	sub	x1, x29, #0x30
00000000000f3fc0	add	x4, sp, #0x30
00000000000f3fc4	mov	w2, #0x1
00000000000f3fc8	bl	0x888da0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2ERKS5_mmRKS4_
00000000000f3fcc	ldursb	w8, [x29, #-0x19]
00000000000f3fd0	tbz	w8, #0x1f, 0xf3fdc
00000000000f3fd4	ldur	x0, [x29, #-0x30]
00000000000f3fd8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000f3fdc	ldr	x8, [sp, #0x58]
00000000000f3fe0	stur	x8, [x29, #-0x20]
00000000000f3fe4	ldur	q0, [sp, #0x48]
00000000000f3fe8	stur	q0, [x29, #-0x30]
00000000000f3fec	lsr	x8, x8, #56
00000000000f3ff0	tbnz	w8, #0x7, 0xf4014
00000000000f3ff4	mov	x9, x8
00000000000f3ff8	and	x9, x9, #0xff
00000000000f3ffc	cbnz	x9, 0xf401c
00000000000f4000	tbnz	w8, #0x7, 0xf40a4
00000000000f4004	ldp	x29, x30, [sp, #0x90]
00000000000f4008	ldp	x20, x19, [sp, #0x80]
00000000000f400c	add	sp, sp, #0xa0
00000000000f4010	ret
00000000000f4014	ldur	x9, [x29, #-0x28]
00000000000f4018	cbz	x9, 0xf4000
00000000000f401c	add	x0, sp, #0x48
00000000000f4020	sub	x1, x29, #0x30
00000000000f4024	bl	__ZN22ccSmilesExtendedEditorC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000000f4028	add	x8, sp, #0x30
00000000000f402c	add	x0, sp, #0x48
00000000000f4030	bl	__ZNK22ccSmilesExtendedEditor44ConvertFromHELMSpecificMonomerExtendedSmilesEv
00000000000f4034	add	x0, sp, #0x18
00000000000f4038	add	x1, sp, #0x30
00000000000f403c	bl	__ZN22ccSmilesExtendedEditorC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000000f4040	mov	x8, sp
00000000000f4044	add	x0, sp, #0x18
00000000000f4048	bl	__ZNK22ccSmilesExtendedEditor27ConvertToHELMSpecificSmilesEv
00000000000f404c	ldrsb	w8, [x19, #0x17]
00000000000f4050	tbz	w8, #0x1f, 0xf405c
00000000000f4054	ldr	x0, [x19]
00000000000f4058	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000f405c	ldr	q0, [sp]
00000000000f4060	str	q0, [x19]
00000000000f4064	ldr	x8, [sp, #0x10]
00000000000f4068	str	x8, [x19, #0x10]
00000000000f406c	ldrsb	w8, [sp, #0x2f]
00000000000f4070	tbz	w8, #0x1f, 0xf407c
00000000000f4074	ldr	x0, [sp, #0x18]
00000000000f4078	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000f407c	ldrsb	w8, [sp, #0x47]
00000000000f4080	tbz	w8, #0x1f, 0xf408c
00000000000f4084	ldr	x0, [sp, #0x30]
00000000000f4088	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000f408c	ldrsb	w8, [sp, #0x5f]
00000000000f4090	tbz	w8, #0x1f, 0xf409c
00000000000f4094	ldr	x0, [sp, #0x48]
00000000000f4098	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000f409c	ldurb	w8, [x29, #-0x19]
00000000000f40a0	tbz	w8, #0x7, 0xf4004
00000000000f40a4	ldur	x0, [x29, #-0x30]
00000000000f40a8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000f40ac	b	0xf4004
00000000000f40b0	b	0xf40fc
00000000000f40b4	mov	x20, x0
00000000000f40b8	ldrsb	w8, [sp, #0x2f]
00000000000f40bc	tbz	w8, #0x1f, 0xf40d0
00000000000f40c0	ldr	x0, [sp, #0x18]
00000000000f40c4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000f40c8	b	0xf40d0
00000000000f40cc	mov	x20, x0
00000000000f40d0	ldrsb	w8, [sp, #0x47]
00000000000f40d4	tbz	w8, #0x1f, 0xf40e8
00000000000f40d8	ldr	x0, [sp, #0x30]
00000000000f40dc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000f40e0	b	0xf40e8
00000000000f40e4	mov	x20, x0
00000000000f40e8	ldrsb	w8, [sp, #0x5f]
00000000000f40ec	tbz	w8, #0x1f, 0xf4100
00000000000f40f0	ldr	x0, [sp, #0x48]
00000000000f40f4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000f40f8	b	0xf4100
00000000000f40fc	mov	x20, x0
00000000000f4100	ldrsb	w8, [x19, #0x17]
00000000000f4104	tbz	w8, #0x1f, 0xf4118
00000000000f4108	ldr	x0, [x19]
00000000000f410c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000f4110	b	0xf4118
00000000000f4114	mov	x20, x0
00000000000f4118	ldursb	w8, [x29, #-0x19]
00000000000f411c	tbz	w8, #0x1f, 0xf4128
00000000000f4120	ldur	x0, [x29, #-0x30]
00000000000f4124	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000f4128	mov	x0, x20
00000000000f412c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cceMonomer::Dump(unsigned long, std::__1::basic_ostream<char, std::__1::char_traits<char>>&, bool) const`

- **符号原名**：`__ZNK10cceMonomer4DumpEmRNSt3__113basic_ostreamIcNS0_11char_traitsIcEEEEb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：156 行

```asm
00000000000f31a0	sub	sp, sp, #0x70
00000000000f31a4	stp	x24, x23, [sp, #0x30]
00000000000f31a8	stp	x22, x21, [sp, #0x40]
00000000000f31ac	stp	x20, x19, [sp, #0x50]
00000000000f31b0	stp	x29, x30, [sp, #0x60]
00000000000f31b4	add	x29, sp, #0x60
00000000000f31b8	mov	x22, x3
00000000000f31bc	mov	x19, x2
00000000000f31c0	mov	x21, x1
00000000000f31c4	mov	x20, x0
00000000000f31c8	add	x23, sp, #0x18
00000000000f31cc	add	x0, sp, #0x18
00000000000f31d0	mov	w2, #0x20
00000000000f31d4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006Emc
00000000000f31d8	ldrb	w8, [sp, #0x2f]
00000000000f31dc	sxtb	w9, w8
00000000000f31e0	ldp	x10, x11, [sp, #0x18]
00000000000f31e4	cmp	w9, #0x0
00000000000f31e8	csel	x1, x10, x23, lt
00000000000f31ec	csel	x2, x11, x8, lt
00000000000f31f0	mov	x0, x19
00000000000f31f4	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000000f31f8	adrp	x1, 2086 ; 0x919000
00000000000f31fc	add	x1, x1, #0x729 ; literal pool for: "Monomer: "
00000000000f3200	mov	w2, #0x9
00000000000f3204	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000000f3208	mov	x8, x20
00000000000f320c	ldr	x9, [x8, #0x8]!
00000000000f3210	ldrb	w10, [x8, #0x17]
00000000000f3214	sxtb	w11, w10
00000000000f3218	ldr	x12, [x8, #0x8]
00000000000f321c	cmp	w11, #0x0
00000000000f3220	csel	x1, x9, x8, lt
00000000000f3224	csel	x2, x12, x10, lt
00000000000f3228	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000000f322c	tbnz	w22, #0x0, 0xf33bc
00000000000f3230	ldrb	w8, [sp, #0x2f]
00000000000f3234	sxtb	w9, w8
00000000000f3238	ldp	x10, x11, [sp, #0x18]
00000000000f323c	cmp	w9, #0x0
00000000000f3240	add	x9, sp, #0x18
00000000000f3244	csel	x1, x10, x9, lt
00000000000f3248	csel	x2, x11, x8, lt
00000000000f324c	mov	x0, x19
00000000000f3250	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000000f3254	adrp	x1, 2085 ; 0x918000
00000000000f3258	add	x1, x1, #0xff8 ; literal pool for: "\n"
00000000000f325c	mov	w2, #0x1
00000000000f3260	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000000f3264	ldrb	w8, [sp, #0x2f]
00000000000f3268	sxtb	w9, w8
00000000000f326c	ldp	x10, x11, [sp, #0x18]
00000000000f3270	cmp	w9, #0x0
00000000000f3274	add	x9, sp, #0x18
00000000000f3278	csel	x1, x10, x9, lt
00000000000f327c	csel	x2, x11, x8, lt
00000000000f3280	mov	x0, x19
00000000000f3284	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000000f3288	adrp	x1, 2086 ; 0x919000
00000000000f328c	add	x1, x1, #0x733 ; literal pool for: "KnownFlag: "
00000000000f3290	mov	w2, #0xb
00000000000f3294	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000000f3298	ldrb	w1, [x20, #0xe0]
00000000000f329c	bl	0x888f5c ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEb
00000000000f32a0	adrp	x1, 2085 ; 0x918000
00000000000f32a4	add	x1, x1, #0xff8 ; literal pool for: "\n"
00000000000f32a8	mov	w2, #0x1
00000000000f32ac	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000000f32b0	ldrb	w8, [sp, #0x2f]
00000000000f32b4	sxtb	w9, w8
00000000000f32b8	ldp	x10, x11, [sp, #0x18]
00000000000f32bc	cmp	w9, #0x0
00000000000f32c0	add	x9, sp, #0x18
00000000000f32c4	csel	x1, x10, x9, lt
00000000000f32c8	csel	x2, x11, x8, lt
00000000000f32cc	mov	x0, x19
00000000000f32d0	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000000f32d4	adrp	x1, 2086 ; 0x919000
00000000000f32d8	add	x1, x1, #0x73f ; literal pool for: "MissingFlag: "
00000000000f32dc	mov	w2, #0xd
00000000000f32e0	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000000f32e4	ldrb	w1, [x20, #0xe1]
00000000000f32e8	bl	0x888f5c ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEb
00000000000f32ec	adrp	x1, 2085 ; 0x918000
00000000000f32f0	add	x1, x1, #0xff8 ; literal pool for: "\n"
00000000000f32f4	mov	w2, #0x1
00000000000f32f8	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000000f32fc	ldrb	w8, [sp, #0x2f]
00000000000f3300	sxtb	w9, w8
00000000000f3304	ldp	x10, x11, [sp, #0x18]
00000000000f3308	cmp	w9, #0x0
00000000000f330c	add	x9, sp, #0x18
00000000000f3310	csel	x1, x10, x9, lt
00000000000f3314	csel	x2, x11, x8, lt
00000000000f3318	mov	x0, x19
00000000000f331c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000000f3320	adrp	x1, 2086 ; 0x919000
00000000000f3324	add	x1, x1, #0x74d ; literal pool for: "IsInline: "
00000000000f3328	mov	w2, #0xa
00000000000f332c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000000f3330	ldrb	w1, [x20, #0xe3]
00000000000f3334	bl	0x888f5c ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEb
00000000000f3338	adrp	x1, 2085 ; 0x918000
00000000000f333c	add	x1, x1, #0xff8 ; literal pool for: "\n"
00000000000f3340	mov	w2, #0x1
00000000000f3344	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000000f3348	add	x8, sp, #0x8
00000000000f334c	add	x0, x8, #0x8
00000000000f3350	ldp	x22, x8, [x20, #0xd0]
00000000000f3354	stp	x22, x8, [sp, #0x8]
00000000000f3358	cbz	x8, 0xf3368
00000000000f335c	add	x8, x8, #0x8
00000000000f3360	mov	w9, #0x1
00000000000f3364	ldadd	w9, w8, [x8]
00000000000f3368	bl	__ZN5boost6detail12shared_countD2Ev
00000000000f336c	cbz	x22, 0xf33a8
00000000000f3370	add	x8, sp, #0x8
00000000000f3374	add	x22, x8, #0x8
00000000000f3378	ldp	x0, x8, [x20, #0xd0]
00000000000f337c	stp	x0, x8, [sp, #0x8]
00000000000f3380	cbz	x8, 0xf3390
00000000000f3384	add	x8, x8, #0x8
00000000000f3388	mov	w9, #0x1
00000000000f338c	ldadd	w9, w8, [x8]
00000000000f3390	add	x1, x21, #0x2
00000000000f3394	mov	x2, x19
00000000000f3398	mov	w3, #0x0
00000000000f339c	bl	__ZNK18cceMonomerTemplate4DumpEmRNSt3__113basic_ostreamIcNS0_11char_traitsIcEEEEb
00000000000f33a0	mov	x0, x22
00000000000f33a4	bl	__ZN5boost6detail12shared_countD2Ev
00000000000f33a8	add	x1, x21, #0x4
00000000000f33ac	mov	x0, x20
00000000000f33b0	mov	x2, x19
00000000000f33b4	mov	w3, #0x0
00000000000f33b8	bl	__ZNK8cceGraph4DumpEmRNSt3__113basic_ostreamIcNS0_11char_traitsIcEEEEb
00000000000f33bc	ldrsb	w8, [sp, #0x2f]
00000000000f33c0	tbz	w8, #0x1f, 0xf33cc
00000000000f33c4	ldr	x0, [sp, #0x18]
00000000000f33c8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000f33cc	ldp	x29, x30, [sp, #0x60]
00000000000f33d0	ldp	x20, x19, [sp, #0x50]
00000000000f33d4	ldp	x22, x21, [sp, #0x40]
00000000000f33d8	ldp	x24, x23, [sp, #0x30]
00000000000f33dc	add	sp, sp, #0x70
00000000000f33e0	ret
00000000000f33e4	mov	x19, x0
00000000000f33e8	mov	x0, x22
00000000000f33ec	bl	__ZN5boost6detail12shared_countD2Ev
00000000000f33f0	b	0xf33f8
00000000000f33f4	mov	x19, x0
00000000000f33f8	ldrsb	w8, [sp, #0x2f]
00000000000f33fc	tbz	w8, #0x1f, 0xf3408
00000000000f3400	ldr	x0, [sp, #0x18]
00000000000f3404	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000f3408	mov	x0, x19
00000000000f340c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cceMonomer::GenerateFASTAStringName() const`

- **符号原名**：`__ZNK10cceMonomer23GenerateFASTAStringNameEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：156 行

```asm
00000000000f5228	sub	sp, sp, #0x80
00000000000f522c	stp	x24, x23, [sp, #0x40]
00000000000f5230	stp	x22, x21, [sp, #0x50]
00000000000f5234	stp	x20, x19, [sp, #0x60]
00000000000f5238	stp	x29, x30, [sp, #0x70]
00000000000f523c	add	x29, sp, #0x70
00000000000f5240	mov	x20, x0
00000000000f5244	mov	x19, x8
00000000000f5248	adrp	x8, 2223 ; 0x9a4000
00000000000f524c	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000000f5250	ldr	x8, [x8]
00000000000f5254	str	x8, [sp, #0x38]
00000000000f5258	stur	xzr, [sp, #0x2f]
00000000000f525c	str	xzr, [sp, #0x28]
00000000000f5260	add	x8, sp, #0x10
00000000000f5264	add	x0, x8, #0x8
00000000000f5268	ldp	x21, x8, [x20, #0xd0]
00000000000f526c	stp	x21, x8, [sp, #0x10]
00000000000f5270	cbz	x8, 0xf5280
00000000000f5274	add	x8, x8, #0x8
00000000000f5278	mov	w9, #0x1
00000000000f527c	ldadd	w9, w8, [x8]
00000000000f5280	bl	__ZN5boost6detail12shared_countD2Ev
00000000000f5284	cbz	x21, 0xf52fc
00000000000f5288	add	x8, sp, #0x10
00000000000f528c	add	x22, x8, #0x8
00000000000f5290	ldp	x0, x8, [x20, #0xd0]
00000000000f5294	stp	x0, x8, [sp, #0x10]
00000000000f5298	cbz	x8, 0xf52a8
00000000000f529c	add	x8, x8, #0x8
00000000000f52a0	mov	w9, #0x1
00000000000f52a4	ldadd	w9, w8, [x8]
00000000000f52a8	bl	__ZNK18cceMonomerTemplate14GetPolymerTypeEv
00000000000f52ac	mov	x21, x0
00000000000f52b0	mov	x0, x22
00000000000f52b4	bl	__ZN5boost6detail12shared_countD2Ev
00000000000f52b8	mov	x8, sp
00000000000f52bc	add	x22, x8, #0x8
00000000000f52c0	ldp	x23, x8, [x20, #0xd0]
00000000000f52c4	stp	x23, x8, [sp]
00000000000f52c8	cbz	x8, 0xf52d8
00000000000f52cc	add	x8, x8, #0x8
00000000000f52d0	mov	w9, #0x1
00000000000f52d4	ldadd	w9, w8, [x8]
00000000000f52d8	mov	x0, x23
00000000000f52dc	bl	__ZNK18cceMonomerTemplate16GetNaturalAnalogEv
00000000000f52e0	ldrsb	w8, [x0, #0x17]
00000000000f52e4	tbnz	w8, #0x1f, 0xf5308
00000000000f52e8	and	w8, w8, #0xff
00000000000f52ec	cbz	w8, 0xf5378
00000000000f52f0	cmp	w8, #0xb
00000000000f52f4	b.eq	0xf531c
00000000000f52f8	b	0xf5354
00000000000f52fc	mov	x23, #0x0
00000000000f5300	mov	w24, #0x0
00000000000f5304	b	0xf540c
00000000000f5308	ldr	x8, [x0, #0x8]
00000000000f530c	cbz	x8, 0xf5378
00000000000f5310	cmp	x8, #0xb
00000000000f5314	b.ne	0xf5354
00000000000f5318	ldr	x0, [x0]
00000000000f531c	ldr	x8, [x0]
00000000000f5320	mov	x9, #0x6e55
00000000000f5324	movk	x9, #0x7073, lsl #16
00000000000f5328	movk	x9, #0x6365, lsl #32
00000000000f532c	movk	x9, #0x6669, lsl #48
00000000000f5330	eor	x8, x8, x9
00000000000f5334	ldur	x9, [x0, #0x3]
00000000000f5338	mov	x10, #0x6570
00000000000f533c	movk	x10, #0x6963, lsl #16
00000000000f5340	movk	x10, #0x6966, lsl #32
00000000000f5344	movk	x10, #0x6465, lsl #48
00000000000f5348	eor	x9, x9, x10
00000000000f534c	orr	x8, x8, x9
00000000000f5350	cbz	x8, 0xf5378
00000000000f5354	mov	x0, x23
00000000000f5358	bl	__ZNK18cceMonomerTemplate16GetNaturalAnalogEv
00000000000f535c	ldrsb	w8, [x0, #0x17]
00000000000f5360	tbnz	w8, #0x1f, 0xf53c0
00000000000f5364	ldr	q0, [x0]
00000000000f5368	ldr	x8, [x0, #0x10]
00000000000f536c	str	x8, [sp, #0x20]
00000000000f5370	str	q0, [sp, #0x10]
00000000000f5374	b	0xf53cc
00000000000f5378	mov	x0, x23
00000000000f537c	bl	__ZNK18cceMonomerTemplate14GetPolymerTypeEv
00000000000f5380	cmp	w0, #0x4
00000000000f5384	b.ne	0xf5394
00000000000f5388	adrp	x1, 2084 ; 0x919000
00000000000f538c	add	x1, x1, #0x911 ; literal pool for: "X"
00000000000f5390	b	0xf53b4
00000000000f5394	mov	x0, x23
00000000000f5398	bl	__ZNK18cceMonomerTemplate14GetPolymerTypeEv
00000000000f539c	adrp	x8, 2080 ; 0x915000
00000000000f53a0	add	x8, x8, #0x2f9 ; literal pool for: ""
00000000000f53a4	adrp	x9, 2081 ; 0x916000
00000000000f53a8	add	x9, x9, #0x4bd ; literal pool for: "N"
00000000000f53ac	cmp	w0, #0x8
00000000000f53b0	csel	x1, x9, x8, eq
00000000000f53b4	add	x0, sp, #0x10
00000000000f53b8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000000f53bc	b	0xf53cc
00000000000f53c0	ldp	x1, x2, [x0]
00000000000f53c4	add	x0, sp, #0x10
00000000000f53c8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000000f53cc	ldp	x23, x8, [sp, #0x10]
00000000000f53d0	str	x8, [sp, #0x28]
00000000000f53d4	ldur	x8, [sp, #0x1f]
00000000000f53d8	stur	x8, [sp, #0x2f]
00000000000f53dc	ldrsb	w24, [sp, #0x27]
00000000000f53e0	strb	wzr, [sp, #0x27]
00000000000f53e4	strb	wzr, [sp, #0x10]
00000000000f53e8	mov	x0, x22
00000000000f53ec	bl	__ZN5boost6detail12shared_countD2Ev
00000000000f53f0	cmp	w21, #0x8
00000000000f53f4	b.ne	0xf540c
00000000000f53f8	ldr	x0, [x20, #0xd0]
00000000000f53fc	cbz	x0, 0xf5450
00000000000f5400	bl	__ZNK18cceMonomerTemplate14GetMonomerTypeEv
00000000000f5404	cmp	w0, #0x4
00000000000f5408	b.ne	0xf5450
00000000000f540c	ldr	x8, [sp, #0x28]
00000000000f5410	stp	x23, x8, [x19]
00000000000f5414	ldur	x8, [sp, #0x2f]
00000000000f5418	stur	x8, [x19, #0xf]
00000000000f541c	strb	w24, [x19, #0x17]
00000000000f5420	ldr	x8, [sp, #0x38]
00000000000f5424	adrp	x9, 2223 ; 0x9a4000
00000000000f5428	ldr	x9, [x9, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000000f542c	ldr	x9, [x9]
00000000000f5430	cmp	x9, x8
00000000000f5434	b.ne	0xf5468
00000000000f5438	ldp	x29, x30, [sp, #0x70]
00000000000f543c	ldp	x20, x19, [sp, #0x60]
00000000000f5440	ldp	x22, x21, [sp, #0x50]
00000000000f5444	ldp	x24, x23, [sp, #0x40]
00000000000f5448	add	sp, sp, #0x80
00000000000f544c	ret
00000000000f5450	stp	xzr, xzr, [x19]
00000000000f5454	str	xzr, [x19, #0x10]
00000000000f5458	tbz	w24, #0x1f, 0xf5420
00000000000f545c	mov	x0, x23
00000000000f5460	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000f5464	b	0xf5420
00000000000f5468	bl	0x8893a0 ; symbol stub for: ___stack_chk_fail
00000000000f546c	mov	x19, x0
00000000000f5470	tbz	w24, #0x1f, 0xf5490
00000000000f5474	mov	x0, x23
00000000000f5478	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000f547c	b	0xf5490
00000000000f5480	b	0xf5484
00000000000f5484	mov	x19, x0
00000000000f5488	mov	x0, x22
00000000000f548c	bl	__ZN5boost6detail12shared_countD2Ev
00000000000f5490	mov	x0, x19
00000000000f5494	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cceMonomer::MakeInlineMonomer(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, ccePolymerType, cceMonomerType)`

- **符号原名**：`__ZN10cceMonomer17MakeInlineMonomerERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_14ccePolymerType14cceMonomerType`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：146 行

```asm
00000000000f3520	sub	sp, sp, #0x110
00000000000f3524	stp	x24, x23, [sp, #0xd0]
00000000000f3528	stp	x22, x21, [sp, #0xe0]
00000000000f352c	stp	x20, x19, [sp, #0xf0]
00000000000f3530	stp	x29, x30, [sp, #0x100]
00000000000f3534	add	x29, sp, #0x100
00000000000f3538	mov	x21, x3
00000000000f353c	mov	x22, x2
00000000000f3540	mov	x20, x0
00000000000f3544	mov	x0, x1
00000000000f3548	mov	w1, #0x14
00000000000f354c	mov	x2, #0x0
00000000000f3550	mov	x3, #0x0
00000000000f3554	mov	w4, #0x20
00000000000f3558	bl	__Z13ccSmilesToMolRKNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEjPiS8_PP5ccErr
00000000000f355c	cbz	x0, 0xf36ec
00000000000f3560	mov	x19, x0
00000000000f3564	ldr	x8, [x0]
00000000000f3568	ldr	x8, [x8, #0x20]
00000000000f356c	blr	x8
00000000000f3570	tbnz	w0, #0x0, 0xf36d4
00000000000f3574	adrp	x1, 2255 ; 0x9c2000
00000000000f3578	add	x1, x1, #0x98
00000000000f357c	adrp	x2, 2274 ; 0x9d5000
00000000000f3580	add	x2, x2, #0xc68
00000000000f3584	mov	x0, x19
00000000000f3588	mov	x3, #0x0
00000000000f358c	bl	0x889340 ; symbol stub for: ___dynamic_cast
00000000000f3590	cbz	x0, 0xf36d4
00000000000f3594	mov	x23, x0
00000000000f3598	add	x8, sp, #0x78
00000000000f359c	mov	w1, #0x0
00000000000f35a0	bl	__Z33ccRemoveEitherStereoFromRingBondsR10ccMoleculeb
00000000000f35a4	add	x0, sp, #0x78
00000000000f35a8	bl	__ZN5ccSetD1Ev
00000000000f35ac	ldr	x8, [x23]
00000000000f35b0	ldr	x8, [x8, #0x78]
00000000000f35b4	mov	x0, x23
00000000000f35b8	mov	w1, #0x1
00000000000f35bc	blr	x8
00000000000f35c0	add	x0, sp, #0x20
00000000000f35c4	bl	__ZN20cceMonomerIdentifierC1Ev
00000000000f35c8	add	x0, sp, #0x20
00000000000f35cc	mov	x1, x20
00000000000f35d0	bl	__ZN20cceMonomerIdentifier9SetSymbolERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000000f35d4	add	x0, sp, #0x20
00000000000f35d8	mov	x1, x22
00000000000f35dc	bl	__ZN20cceMonomerIdentifier14SetPolymerTypeE14ccePolymerType
00000000000f35e0	add	x0, sp, #0x20
00000000000f35e4	mov	x1, x21
00000000000f35e8	bl	__ZN20cceMonomerIdentifier14SetMonomerTypeE14cceMonomerType
00000000000f35ec	add	x8, sp, #0x10
00000000000f35f0	add	x0, sp, #0x20
00000000000f35f4	mov	x1, x23
00000000000f35f8	bl	__ZN18cceMonomerTemplate28CreateTemplateFromCCMoleculeERK20cceMonomerIdentifierRK10ccMolecule
00000000000f35fc	mov	w0, #0xe8
00000000000f3600	bl	0x889298 ; symbol stub for: __Znwm
00000000000f3604	mov	x21, x0
00000000000f3608	mov	w22, #0x1
00000000000f360c	mov	w1, #0x1
00000000000f3610	mov	w2, #0x1
00000000000f3614	bl	__ZN8cceGroupC2Ebb
00000000000f3618	adrp	x8, 2252 ; 0x9bf000
00000000000f361c	add	x8, x8, #0x8f8
00000000000f3620	add	x8, x8, #0x10
00000000000f3624	stp	x8, xzr, [x21, #0x98]
00000000000f3628	stp	xzr, xzr, [x21, #0xa8]
00000000000f362c	adrp	x8, 2252 ; 0x9bf000
00000000000f3630	add	x8, x8, #0x6a8
00000000000f3634	str	x8, [x21]
00000000000f3638	movi.2d	v0, #0000000000000000
00000000000f363c	stur	q0, [x21, #0xb8]
00000000000f3640	stur	q0, [x21, #0xc8]
00000000000f3644	str	xzr, [x21, #0xd8]
00000000000f3648	str	w22, [x21, #0xe0]
00000000000f364c	mov	x8, sp
00000000000f3650	add	x22, x8, #0x8
00000000000f3654	ldp	x9, x8, [sp, #0x10]
00000000000f3658	stp	x9, x8, [sp]
00000000000f365c	cbz	x8, 0xf366c
00000000000f3660	add	x8, x8, #0x8
00000000000f3664	mov	w9, #0x1
00000000000f3668	ldadd	w9, w8, [x8]
00000000000f366c	add	x0, x21, #0xd0
00000000000f3670	mov	x1, sp
00000000000f3674	bl	__ZN5boost10shared_ptrIK18cceMonomerTemplateEaSERKS3_
00000000000f3678	mov	x0, x22
00000000000f367c	bl	__ZN5boost6detail12shared_countD2Ev
00000000000f3680	mov	w8, #0x1
00000000000f3684	strb	w8, [x21, #0xe3]
00000000000f3688	add	x0, x21, #0x8
00000000000f368c	mov	x1, x20
00000000000f3690	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000000f3694	add	x8, sp, #0x10
00000000000f3698	add	x0, x8, #0x8
00000000000f369c	bl	__ZN5boost6detail12shared_countD2Ev
00000000000f36a0	ldrsb	w8, [sp, #0x77]
00000000000f36a4	tbz	w8, #0x1f, 0xf36b0
00000000000f36a8	ldr	x0, [sp, #0x60]
00000000000f36ac	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000f36b0	ldrsb	w8, [sp, #0x4f]
00000000000f36b4	tbz	w8, #0x1f, 0xf36c0
00000000000f36b8	ldr	x0, [sp, #0x38]
00000000000f36bc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000f36c0	ldrsb	w8, [sp, #0x37]
00000000000f36c4	tbz	w8, #0x1f, 0xf36d8
00000000000f36c8	ldr	x0, [sp, #0x20]
00000000000f36cc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000f36d0	b	0xf36d8
00000000000f36d4	mov	x21, #0x0
00000000000f36d8	ldr	x8, [x19]
00000000000f36dc	ldr	x8, [x8, #0x8]
00000000000f36e0	mov	x0, x19
00000000000f36e4	blr	x8
00000000000f36e8	b	0xf36f0
00000000000f36ec	mov	x21, #0x0
00000000000f36f0	mov	x0, x21
00000000000f36f4	ldp	x29, x30, [sp, #0x100]
00000000000f36f8	ldp	x20, x19, [sp, #0xf0]
00000000000f36fc	ldp	x22, x21, [sp, #0xe0]
00000000000f3700	ldp	x24, x23, [sp, #0xd0]
00000000000f3704	add	sp, sp, #0x110
00000000000f3708	ret
00000000000f370c	mov	x20, x0
00000000000f3710	mov	x0, x21
00000000000f3714	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000f3718	b	0xf3728
00000000000f371c	b	0xf373c
00000000000f3720	b	0xf374c
00000000000f3724	mov	x20, x0
00000000000f3728	add	x8, sp, #0x10
00000000000f372c	add	x0, x8, #0x8
00000000000f3730	bl	__ZN5boost6detail12shared_countD2Ev
00000000000f3734	b	0xf3740
00000000000f3738	b	0xf374c
00000000000f373c	mov	x20, x0
00000000000f3740	add	x0, sp, #0x20
00000000000f3744	bl	__ZN20cceMonomerIdentifierD1Ev
00000000000f3748	b	0xf3750
00000000000f374c	mov	x20, x0
00000000000f3750	ldr	x8, [x19]
00000000000f3754	ldr	x8, [x8, #0x8]
00000000000f3758	mov	x0, x19
00000000000f375c	blr	x8
00000000000f3760	mov	x0, x20
00000000000f3764	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cceMonomer::GenerateHELMStringName() const`

- **符号原名**：`__ZNK10cceMonomer22GenerateHELMStringNameEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：132 行

```asm
00000000000f4658	sub	sp, sp, #0x90
00000000000f465c	stp	x22, x21, [sp, #0x60]
00000000000f4660	stp	x20, x19, [sp, #0x70]
00000000000f4664	stp	x29, x30, [sp, #0x80]
00000000000f4668	add	x29, sp, #0x80
00000000000f466c	mov	x20, x0
00000000000f4670	mov	x19, x8
00000000000f4674	add	x9, sp, #0x40
00000000000f4678	ldp	x21, x8, [x0, #0xd0]
00000000000f467c	add	x0, x9, #0x8
00000000000f4680	stp	x21, x8, [sp, #0x40]
00000000000f4684	cbz	x8, 0xf4694
00000000000f4688	add	x8, x8, #0x8
00000000000f468c	mov	w9, #0x1
00000000000f4690	ldadd	w9, w8, [x8]
00000000000f4694	bl	__ZN5boost6detail12shared_countD2Ev
00000000000f4698	cbz	x21, 0xf46d0
00000000000f469c	add	x8, sp, #0x40
00000000000f46a0	add	x22, x8, #0x8
00000000000f46a4	ldp	x0, x8, [x20, #0xd0]
00000000000f46a8	stp	x0, x8, [sp, #0x40]
00000000000f46ac	cbz	x8, 0xf46bc
00000000000f46b0	add	x8, x8, #0x8
00000000000f46b4	mov	w9, #0x1
00000000000f46b8	ldadd	w9, w8, [x8]
00000000000f46bc	bl	__ZNK18cceMonomerTemplate14GetPolymerTypeEv
00000000000f46c0	mov	x21, x0
00000000000f46c4	mov	x0, x22
00000000000f46c8	bl	__ZN5boost6detail12shared_countD2Ev
00000000000f46cc	b	0xf46d4
00000000000f46d0	mov	w21, #0x1
00000000000f46d4	ldrsb	w8, [x20, #0x1f]
00000000000f46d8	tbnz	w8, #0x1f, 0xf46f4
00000000000f46dc	add	x8, x20, #0x8
00000000000f46e0	ldr	q0, [x8]
00000000000f46e4	str	q0, [sp, #0x40]
00000000000f46e8	ldr	x8, [x8, #0x10]
00000000000f46ec	str	x8, [sp, #0x50]
00000000000f46f0	b	0xf4700
00000000000f46f4	ldp	x1, x2, [x20, #0x8]
00000000000f46f8	add	x0, sp, #0x40
00000000000f46fc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000000f4700	cmp	w21, #0x20
00000000000f4704	b.ne	0xf4724
00000000000f4708	ldrsb	w8, [sp, #0x57]
00000000000f470c	tbnz	w8, #0x1f, 0xf4744
00000000000f4710	ldr	q0, [sp, #0x40]
00000000000f4714	str	q0, [x19]
00000000000f4718	ldr	x8, [sp, #0x50]
00000000000f471c	str	x8, [x19, #0x10]
00000000000f4720	b	0xf47e4
00000000000f4724	ldrb	w8, [x20, #0xe3]
00000000000f4728	cbz	w8, 0xf4754
00000000000f472c	cmp	w21, #0x10
00000000000f4730	b.ne	0xf4764
00000000000f4734	mov	x8, x19
00000000000f4738	mov	x0, x20
00000000000f473c	bl	__ZNK10cceMonomer30GenerateHELMStringInlineSmilesEv
00000000000f4740	b	0xf47e4
00000000000f4744	ldp	x1, x2, [sp, #0x40]
00000000000f4748	mov	x0, x19
00000000000f474c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000000f4750	b	0xf47e4
00000000000f4754	add	x0, sp, #0x40
00000000000f4758	mov	x8, x19
00000000000f475c	bl	__ZN12_GLOBAL__N_117FormatMonomerNameERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000000f4760	b	0xf47e4
00000000000f4764	add	x8, sp, #0x8
00000000000f4768	mov	x0, x20
00000000000f476c	bl	__ZNK10cceMonomer30GenerateHELMStringInlineSmilesEv
00000000000f4770	adrp	x2, 2083 ; 0x917000
00000000000f4774	add	x2, x2, #0x84f ; literal pool for: "["
00000000000f4778	add	x0, sp, #0x8
00000000000f477c	mov	x1, #0x0
00000000000f4780	bl	0x888d28 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6insertEmPKc
00000000000f4784	ldr	q0, [x0]
00000000000f4788	ldr	x8, [x0, #0x10]
00000000000f478c	str	x8, [sp, #0x30]
00000000000f4790	str	q0, [sp, #0x20]
00000000000f4794	stp	xzr, xzr, [x0, #0x8]
00000000000f4798	str	xzr, [x0]
00000000000f479c	adrp	x1, 2083 ; 0x917000
00000000000f47a0	add	x1, x1, #0x857 ; literal pool for: "]"
00000000000f47a4	add	x0, sp, #0x20
00000000000f47a8	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000000f47ac	ldr	q0, [x0]
00000000000f47b0	ldr	x8, [x0, #0x10]
00000000000f47b4	str	x8, [x19, #0x10]
00000000000f47b8	str	q0, [x19]
00000000000f47bc	stp	xzr, xzr, [x0, #0x8]
00000000000f47c0	str	xzr, [x0]
00000000000f47c4	ldrsb	w8, [sp, #0x37]
00000000000f47c8	tbz	w8, #0x1f, 0xf47d4
00000000000f47cc	ldr	x0, [sp, #0x20]
00000000000f47d0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000f47d4	ldrsb	w8, [sp, #0x1f]
00000000000f47d8	tbz	w8, #0x1f, 0xf47e4
00000000000f47dc	ldr	x0, [sp, #0x8]
00000000000f47e0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000f47e4	ldrsb	w8, [sp, #0x57]
00000000000f47e8	tbz	w8, #0x1f, 0xf47f4
00000000000f47ec	ldr	x0, [sp, #0x40]
00000000000f47f0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000f47f4	ldp	x29, x30, [sp, #0x80]
00000000000f47f8	ldp	x20, x19, [sp, #0x70]
00000000000f47fc	ldp	x22, x21, [sp, #0x60]
00000000000f4800	add	sp, sp, #0x90
00000000000f4804	ret
00000000000f4808	mov	x19, x0
00000000000f480c	ldrsb	w8, [sp, #0x37]
00000000000f4810	tbz	w8, #0x1f, 0xf4824
00000000000f4814	ldr	x0, [sp, #0x20]
00000000000f4818	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000f481c	b	0xf4824
00000000000f4820	mov	x19, x0
00000000000f4824	ldrsb	w8, [sp, #0x1f]
00000000000f4828	tbz	w8, #0x1f, 0xf4840
00000000000f482c	ldr	x0, [sp, #0x8]
00000000000f4830	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000f4834	b	0xf4840
00000000000f4838	b	0xf483c
00000000000f483c	mov	x19, x0
00000000000f4840	ldrsb	w8, [sp, #0x57]
00000000000f4844	tbz	w8, #0x1f, 0xf4860
00000000000f4848	ldr	x0, [sp, #0x40]
00000000000f484c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000f4850	b	0xf4860
00000000000f4854	mov	x19, x0
00000000000f4858	mov	x0, x22
00000000000f485c	bl	__ZN5boost6detail12shared_countD2Ev
00000000000f4860	mov	x0, x19
00000000000f4864	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cceMonomer::GetConnectedRibose() const`

- **符号原名**：`__ZNK10cceMonomer18GetConnectedRiboseEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：111 行

```asm
00000000000f506c	sub	sp, sp, #0xb0
00000000000f5070	stp	x28, x27, [sp, #0x50]
00000000000f5074	stp	x26, x25, [sp, #0x60]
00000000000f5078	stp	x24, x23, [sp, #0x70]
00000000000f507c	stp	x22, x21, [sp, #0x80]
00000000000f5080	stp	x20, x19, [sp, #0x90]
00000000000f5084	stp	x29, x30, [sp, #0xa0]
00000000000f5088	add	x29, sp, #0xa0
00000000000f508c	ldp	x8, x9, [x0, #0x48]
00000000000f5090	cmp	x9, x8
00000000000f5094	b.eq	0xf51cc
00000000000f5098	mov	x19, x0
00000000000f509c	mov	x28, #0x0
00000000000f50a0	add	x9, sp, #0x18
00000000000f50a4	add	x21, x9, #0x8
00000000000f50a8	add	x20, x9, #0x28
00000000000f50ac	add	x9, sp, #0x8
00000000000f50b0	add	x9, x9, #0x8
00000000000f50b4	str	x9, [sp]
00000000000f50b8	adrp	x27, 2249 ; 0x9be000
00000000000f50bc	add	x27, x27, #0x38
00000000000f50c0	add	x23, x27, #0x10
00000000000f50c4	adrp	x9, 2249 ; 0x9be000
00000000000f50c8	add	x9, x9, #0xca0
00000000000f50cc	add	x24, x9, #0x10
00000000000f50d0	ldr	x25, [x8, x28, lsl #3]
00000000000f50d4	str	x23, [sp, #0x18]
00000000000f50d8	ldrsb	w8, [x25, #0x1f]
00000000000f50dc	tbnz	w8, #0x1f, 0xf50f8
00000000000f50e0	add	x8, x25, #0x8
00000000000f50e4	ldr	q0, [x8]
00000000000f50e8	ldr	x8, [x8, #0x10]
00000000000f50ec	str	x8, [x21, #0x10]
00000000000f50f0	str	q0, [x21]
00000000000f50f4	b	0xf5104
00000000000f50f8	ldp	x1, x2, [x25, #0x8]
00000000000f50fc	mov	x0, x21
00000000000f5100	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000000f5104	ldr	x8, [x25, #0x20]
00000000000f5108	str	x8, [sp, #0x38]
00000000000f510c	str	x24, [sp, #0x18]
00000000000f5110	ldur	q0, [x25, #0x28]
00000000000f5114	str	q0, [x20]
00000000000f5118	ldp	x8, x9, [sp, #0x40]
00000000000f511c	cmp	x9, x19
00000000000f5120	csel	x10, x8, xzr, eq
00000000000f5124	cmp	x8, x19
00000000000f5128	csel	x0, x9, x10, eq
00000000000f512c	cbz	x0, 0xf5198
00000000000f5130	adrp	x1, 2249 ; 0x9be000
00000000000f5134	add	x1, x1, #0xd60
00000000000f5138	adrp	x2, 2250 ; 0x9bf000
00000000000f513c	add	x2, x2, #0x680
00000000000f5140	mov	x3, #0x0
00000000000f5144	bl	0x889340 ; symbol stub for: ___dynamic_cast
00000000000f5148	cbz	x0, 0xf5198
00000000000f514c	mov	x25, x0
00000000000f5150	ldr	x0, [x0, #0xd0]
00000000000f5154	cbz	x0, 0xf5198
00000000000f5158	bl	__ZNK18cceMonomerTemplate14GetMonomerTypeEv
00000000000f515c	cmp	w0, #0x2
00000000000f5160	b.ne	0xf5198
00000000000f5164	ldp	x0, x8, [x25, #0xd0]
00000000000f5168	stp	x0, x8, [sp, #0x8]
00000000000f516c	cbz	x8, 0xf517c
00000000000f5170	add	x8, x8, #0x8
00000000000f5174	mov	w9, #0x1
00000000000f5178	ldadd	w9, w8, [x8]
00000000000f517c	bl	__ZNK18cceMonomerTemplate21IsNaturalAnalogRiboseEv
00000000000f5180	mov	x26, x0
00000000000f5184	ldr	x0, [sp]
00000000000f5188	bl	__ZN5boost6detail12shared_countD2Ev
00000000000f518c	cmp	w26, #0x0
00000000000f5190	csel	x22, x25, x22, ne
00000000000f5194	b	0xf519c
00000000000f5198	mov	w26, #0x0
00000000000f519c	add	x8, x27, #0x10
00000000000f51a0	str	x8, [sp, #0x18]
00000000000f51a4	ldrsb	w8, [sp, #0x37]
00000000000f51a8	tbz	w8, #0x1f, 0xf51b4
00000000000f51ac	ldr	x0, [sp, #0x20]
00000000000f51b0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000f51b4	tbnz	w26, #0x0, 0xf51d0
00000000000f51b8	add	x28, x28, #0x1
00000000000f51bc	ldp	x8, x9, [x19, #0x48]
00000000000f51c0	sub	x9, x9, x8
00000000000f51c4	cmp	x28, x9, asr #3
00000000000f51c8	b.lo	0xf50d0
00000000000f51cc	mov	x22, #0x0
00000000000f51d0	mov	x0, x22
00000000000f51d4	ldp	x29, x30, [sp, #0xa0]
00000000000f51d8	ldp	x20, x19, [sp, #0x90]
00000000000f51dc	ldp	x22, x21, [sp, #0x80]
00000000000f51e0	ldp	x24, x23, [sp, #0x70]
00000000000f51e4	ldp	x26, x25, [sp, #0x60]
00000000000f51e8	ldp	x28, x27, [sp, #0x50]
00000000000f51ec	add	sp, sp, #0xb0
00000000000f51f0	ret
00000000000f51f4	mov	x19, x0
00000000000f51f8	ldr	x0, [sp]
00000000000f51fc	bl	__ZN5boost6detail12shared_countD2Ev
00000000000f5200	b	0xf5208
00000000000f5204	mov	x19, x0
00000000000f5208	add	x8, x27, #0x10
00000000000f520c	str	x8, [sp, #0x18]
00000000000f5210	ldrsb	w8, [sp, #0x37]
00000000000f5214	tbz	w8, #0x1f, 0xf5220
00000000000f5218	ldr	x0, [sp, #0x20]
00000000000f521c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000f5220	mov	x0, x19
00000000000f5224	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cceMonomer::IsHELMRGroupSmiles(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN10cceMonomer18IsHELMRGroupSmilesERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：73 行

```asm
00000000000f3a04	sub	sp, sp, #0x90
00000000000f3a08	stp	x20, x19, [sp, #0x70]
00000000000f3a0c	stp	x29, x30, [sp, #0x80]
00000000000f3a10	add	x29, sp, #0x80
00000000000f3a14	mov	x19, x0
00000000000f3a18	adrp	x8, 2294 ; 0x9e9000
00000000000f3a1c	add	x8, x8, #0x9a8
00000000000f3a20	ldaprb	w8, [x8]
00000000000f3a24	tbz	w8, #0x0, 0xf3aa4
00000000000f3a28	stp	xzr, xzr, [sp, #0x30]
00000000000f3a2c	strb	wzr, [sp, #0x40]
00000000000f3a30	stp	xzr, xzr, [sp, #0x48]
00000000000f3a34	strb	wzr, [sp, #0x58]
00000000000f3a38	strb	wzr, [sp, #0x60]
00000000000f3a3c	str	xzr, [sp, #0x68]
00000000000f3a40	movi.2d	v0, #0000000000000000
00000000000f3a44	stp	q0, q0, [sp]
00000000000f3a48	stur	q0, [sp, #0x19]
00000000000f3a4c	ldrb	w8, [x19, #0x17]
00000000000f3a50	sxtb	w9, w8
00000000000f3a54	ldp	x10, x11, [x19]
00000000000f3a58	cmp	w9, #0x0
00000000000f3a5c	csel	x1, x10, x19, lt
00000000000f3a60	csel	x8, x11, x8, lt
00000000000f3a64	add	x2, x1, x8
00000000000f3a68	adrp	x0, 2294 ; 0x9e9000
00000000000f3a6c	add	x0, x0, #0x968
00000000000f3a70	mov	x3, sp
00000000000f3a74	mov	w4, #0x0
00000000000f3a78	bl	__ZNKSt3__111basic_regexIcNS_12regex_traitsIcEEE8__searchINS_9allocatorINS_9sub_matchIPKcEEEEEEbS8_S8_RNS_13match_resultsIS8_T_EENS_15regex_constants15match_flag_typeE
00000000000f3a7c	mov	x19, x0
00000000000f3a80	ldr	x0, [sp]
00000000000f3a84	cbz	x0, 0xf3a90
00000000000f3a88	str	x0, [sp, #0x8]
00000000000f3a8c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000f3a90	mov	x0, x19
00000000000f3a94	ldp	x29, x30, [sp, #0x80]
00000000000f3a98	ldp	x20, x19, [sp, #0x70]
00000000000f3a9c	add	sp, sp, #0x90
00000000000f3aa0	ret
00000000000f3aa4	adrp	x0, 2294 ; 0x9e9000
00000000000f3aa8	add	x0, x0, #0x9a8
00000000000f3aac	bl	0x889310 ; symbol stub for: ___cxa_guard_acquire
00000000000f3ab0	cbz	w0, 0xf3a28
00000000000f3ab4	adrp	x0, 2294 ; 0x9e9000
00000000000f3ab8	add	x0, x0, #0x968
00000000000f3abc	adrp	x1, 2086 ; 0x919000
00000000000f3ac0	add	x1, x1, #0x773 ; literal pool for: "\\[R\\d.*[A-Za-z0-9=#:+\\-\\[\\/\\\\@.%*]"
00000000000f3ac4	mov	w2, #0x0
00000000000f3ac8	bl	__ZNSt3__111basic_regexIcNS_12regex_traitsIcEEEC2B8ue170006EPKcNS_15regex_constants18syntax_option_typeE
00000000000f3acc	adrp	x0, 0 ; 0xf3000
00000000000f3ad0	add	x0, x0, #0xb28
00000000000f3ad4	adrp	x1, 2294 ; 0x9e9000
00000000000f3ad8	add	x1, x1, #0x968
00000000000f3adc	adrp	x2, -243 ; 0x0
00000000000f3ae0	add	x2, x2, #0x0
00000000000f3ae4	bl	0x8892bc ; symbol stub for: ___cxa_atexit
00000000000f3ae8	adrp	x0, 2294 ; 0x9e9000
00000000000f3aec	add	x0, x0, #0x9a8
00000000000f3af0	bl	0x88931c ; symbol stub for: ___cxa_guard_release
00000000000f3af4	b	0xf3a28
00000000000f3af8	mov	x19, x0
00000000000f3afc	adrp	x0, 2294 ; 0x9e9000
00000000000f3b00	add	x0, x0, #0x9a8
00000000000f3b04	bl	0x889304 ; symbol stub for: ___cxa_guard_abort
00000000000f3b08	b	0xf3b20
00000000000f3b0c	mov	x19, x0
00000000000f3b10	ldr	x0, [sp]
00000000000f3b14	cbz	x0, 0xf3b20
00000000000f3b18	str	x0, [sp, #0x8]
00000000000f3b1c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000f3b20	mov	x0, x19
00000000000f3b24	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cceMonomer::IsHELMInlineAtomMappedSmiles(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN10cceMonomer28IsHELMInlineAtomMappedSmilesERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：66 行

```asm
00000000000f37fc	sub	sp, sp, #0xd0
00000000000f3800	stp	x20, x19, [sp, #0xb0]
00000000000f3804	stp	x29, x30, [sp, #0xc0]
00000000000f3808	add	x29, sp, #0xc0
00000000000f380c	mov	x19, x0
00000000000f3810	adrp	x1, 2086 ; 0x919000
00000000000f3814	add	x1, x1, #0x758 ; literal pool for: "\\[((?:[A-Z]+)|\\*?):(\\d+)\\]"
00000000000f3818	mov	x0, sp
00000000000f381c	mov	w2, #0x0
00000000000f3820	bl	__ZNSt3__111basic_regexIcNS_12regex_traitsIcEEEC2B8ue170006EPKcNS_15regex_constants18syntax_option_typeE
00000000000f3824	stp	xzr, xzr, [sp, #0x70]
00000000000f3828	strb	wzr, [sp, #0x80]
00000000000f382c	stp	xzr, xzr, [sp, #0x88]
00000000000f3830	strb	wzr, [sp, #0x98]
00000000000f3834	strb	wzr, [sp, #0xa0]
00000000000f3838	str	xzr, [sp, #0xa8]
00000000000f383c	movi.2d	v0, #0000000000000000
00000000000f3840	stp	q0, q0, [sp, #0x40]
00000000000f3844	stur	q0, [sp, #0x59]
00000000000f3848	ldrb	w8, [x19, #0x17]
00000000000f384c	sxtb	w9, w8
00000000000f3850	ldp	x10, x11, [x19]
00000000000f3854	cmp	w9, #0x0
00000000000f3858	csel	x1, x10, x19, lt
00000000000f385c	csel	x8, x11, x8, lt
00000000000f3860	add	x2, x1, x8
00000000000f3864	mov	x0, sp
00000000000f3868	add	x3, sp, #0x40
00000000000f386c	mov	w4, #0x0
00000000000f3870	bl	__ZNKSt3__111basic_regexIcNS_12regex_traitsIcEEE8__searchINS_9allocatorINS_9sub_matchIPKcEEEEEEbS8_S8_RNS_13match_resultsIS8_T_EENS_15regex_constants15match_flag_typeE
00000000000f3874	mov	x19, x0
00000000000f3878	ldr	x0, [sp, #0x40]
00000000000f387c	cbz	x0, 0xf3888
00000000000f3880	str	x0, [sp, #0x48]
00000000000f3884	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000f3888	ldr	x20, [sp, #0x30]
00000000000f388c	cbz	x20, 0xf38b8
00000000000f3890	add	x8, x20, #0x8
00000000000f3894	mov	x9, #-0x1
00000000000f3898	ldaddal	x9, x8, [x8]
00000000000f389c	cbnz	x8, 0xf38b8
00000000000f38a0	ldr	x8, [x20]
00000000000f38a4	ldr	x8, [x8, #0x10]
00000000000f38a8	mov	x0, x20
00000000000f38ac	blr	x8
00000000000f38b0	mov	x0, x20
00000000000f38b4	bl	0x889070 ; symbol stub for: __ZNSt3__119__shared_weak_count14__release_weakEv
00000000000f38b8	mov	x0, sp
00000000000f38bc	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
00000000000f38c0	mov	x0, x19
00000000000f38c4	ldp	x29, x30, [sp, #0xc0]
00000000000f38c8	ldp	x20, x19, [sp, #0xb0]
00000000000f38cc	add	sp, sp, #0xd0
00000000000f38d0	ret
00000000000f38d4	mov	x19, x0
00000000000f38d8	ldr	x0, [sp, #0x40]
00000000000f38dc	cbz	x0, 0xf38e8
00000000000f38e0	str	x0, [sp, #0x48]
00000000000f38e4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000f38e8	mov	x8, sp
00000000000f38ec	add	x0, x8, #0x28
00000000000f38f0	bl	__ZNSt3__110shared_ptrINS_13__empty_stateIcEEED2B8ue170006Ev
00000000000f38f4	mov	x0, sp
00000000000f38f8	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
00000000000f38fc	mov	x0, x19
00000000000f3900	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cceMonomer::IsHELMInlineExtendedSmiles(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN10cceMonomer26IsHELMInlineExtendedSmilesERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：64 行

```asm
00000000000f3904	sub	sp, sp, #0x50
00000000000f3908	stp	x22, x21, [sp, #0x20]
00000000000f390c	stp	x20, x19, [sp, #0x30]
00000000000f3910	stp	x29, x30, [sp, #0x40]
00000000000f3914	add	x29, sp, #0x40
00000000000f3918	add	x8, sp, #0x8
00000000000f391c	bl	__ZN2cs23TrimWhitespaceLeftRightERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000000f3920	ldrsb	w8, [sp, #0x1f]
00000000000f3924	and	x20, x8, #0xff
00000000000f3928	tbnz	w8, #0x1f, 0xf3958
00000000000f392c	cbz	w20, 0xf3950
00000000000f3930	add	x19, sp, #0x8
00000000000f3934	add	x8, x20, x19
00000000000f3938	ldurb	w8, [x8, #-0x1]
00000000000f393c	cmp	w8, #0x7c
00000000000f3940	b.ne	0xf3950
00000000000f3944	add	x21, x19, x20
00000000000f3948	mov	x2, x20
00000000000f394c	b	0xf3984
00000000000f3950	mov	w19, #0x0
00000000000f3954	b	0xf39ec
00000000000f3958	ldr	x2, [sp, #0x10]
00000000000f395c	cbz	x2, 0xf39e0
00000000000f3960	ldr	x19, [sp, #0x8]
00000000000f3964	add	x8, x2, x19
00000000000f3968	ldurb	w8, [x8, #-0x1]
00000000000f396c	cmp	w8, #0x7c
00000000000f3970	b.ne	0xf39e0
00000000000f3974	add	x21, x19, x2
00000000000f3978	mov	x0, x21
00000000000f397c	cmp	x2, #0x1
00000000000f3980	b.lt	0xf39b4
00000000000f3984	mov	x0, x19
00000000000f3988	mov	w1, #0x7c
00000000000f398c	bl	0x889670 ; symbol stub for: _memchr
00000000000f3990	cbz	x0, 0xf39b0
00000000000f3994	ldrb	w8, [x0]
00000000000f3998	cmp	w8, #0x7c
00000000000f399c	b.eq	0xf39b4
00000000000f39a0	add	x0, x0, #0x1
00000000000f39a4	sub	x2, x21, x0
00000000000f39a8	cmp	x2, #0x0
00000000000f39ac	b.gt	0xf3988
00000000000f39b0	mov	x0, x21
00000000000f39b4	sxtb	w8, w20
00000000000f39b8	sub	x9, x0, x19
00000000000f39bc	ldr	x10, [sp, #0x10]
00000000000f39c0	cmp	w8, #0x0
00000000000f39c4	csel	x8, x10, x20, lt
00000000000f39c8	sub	x8, x8, #0x1
00000000000f39cc	cmp	x0, x21
00000000000f39d0	ccmp	x9, x8, #0x2, ne
00000000000f39d4	cset	w19, lo
00000000000f39d8	tbz	w20, #0x7, 0xf39ec
00000000000f39dc	b	0xf39e4
00000000000f39e0	mov	w19, #0x0
00000000000f39e4	ldr	x0, [sp, #0x8]
00000000000f39e8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000f39ec	mov	x0, x19
00000000000f39f0	ldp	x29, x30, [sp, #0x40]
00000000000f39f4	ldp	x20, x19, [sp, #0x30]
00000000000f39f8	ldp	x22, x21, [sp, #0x20]
00000000000f39fc	add	sp, sp, #0x50
00000000000f3a00	ret
```

### `cceMonomer::GetScreenForMolecule(ccMoleculeOrReaction const&, bool, bool)`

- **符号原名**：`__ZN10cceMonomer20GetScreenForMoleculeERK20ccMoleculeOrReactionbb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：54 行

```asm
00000000000f41ac	sub	sp, sp, #0x90
00000000000f41b0	stp	x20, x19, [sp, #0x70]
00000000000f41b4	stp	x29, x30, [sp, #0x80]
00000000000f41b8	add	x29, sp, #0x80
00000000000f41bc	mov	x19, x8
00000000000f41c0	cmp	w2, #0x0
00000000000f41c4	mov	x8, #0x10000000000
00000000000f41c8	mov	x9, #0x10100000000
00000000000f41cc	csel	x8, x9, x8, ne
00000000000f41d0	cmp	w1, #0x0
00000000000f41d4	mov	x9, #0x10000000000
00000000000f41d8	movk	x9, #0x4f, lsl #48
00000000000f41dc	mov	x10, #0x10100000000
00000000000f41e0	movk	x10, #0x4f, lsl #48
00000000000f41e4	csel	x9, x10, x9, ne
00000000000f41e8	stp	x8, x9, [sp, #0x8]
00000000000f41ec	sub	x8, x29, #0x20
00000000000f41f0	add	x1, sp, #0x8
00000000000f41f4	bl	__Z18ccsiGenerateScreenRK20ccMoleculeOrReactionRK15ccsiSearchPrefs
00000000000f41f8	ldur	x0, [x29, #-0x20]
00000000000f41fc	bl	__ZNK8ccScreen9GetBitsetEv
00000000000f4200	mov	x1, x0
00000000000f4204	add	x0, sp, #0x8
00000000000f4208	bl	__ZN5ccSetC1ERKS_
00000000000f420c	ldr	w8, [sp, #0x58]
00000000000f4210	cmn	w8, #0x1
00000000000f4214	b.eq	0xf4228
00000000000f4218	add	x0, sp, #0x8
00000000000f421c	mov	x8, x19
00000000000f4220	bl	__ZNK5ccSet9SetToTextEv
00000000000f4224	b	0xf4238
00000000000f4228	adrp	x1, 2081 ; 0x915000
00000000000f422c	add	x1, x1, #0x2f9 ; literal pool for: ""
00000000000f4230	mov	x0, x19
00000000000f4234	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000000f4238	add	x0, sp, #0x8
00000000000f423c	bl	__ZN5ccSetD1Ev
00000000000f4240	sub	x8, x29, #0x20
00000000000f4244	add	x0, x8, #0x8
00000000000f4248	bl	__ZN5boost6detail12shared_countD2Ev
00000000000f424c	ldp	x29, x30, [sp, #0x80]
00000000000f4250	ldp	x20, x19, [sp, #0x70]
00000000000f4254	add	sp, sp, #0x90
00000000000f4258	ret
00000000000f425c	mov	x19, x0
00000000000f4260	add	x0, sp, #0x8
00000000000f4264	bl	__ZN5ccSetD1Ev
00000000000f4268	b	0xf4270
00000000000f426c	mov	x19, x0
00000000000f4270	sub	x8, x29, #0x20
00000000000f4274	add	x0, x8, #0x8
00000000000f4278	bl	__ZN5boost6detail12shared_countD2Ev
00000000000f427c	mov	x0, x19
00000000000f4280	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cceMonomer::HasInlineGroup(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const`

- **符号原名**：`__ZNK10cceMonomer14HasInlineGroupERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：45 行

```asm
00000000000f5530	sub	sp, sp, #0x40
00000000000f5534	stp	x22, x21, [sp, #0x10]
00000000000f5538	stp	x20, x19, [sp, #0x20]
00000000000f553c	stp	x29, x30, [sp, #0x30]
00000000000f5540	add	x29, sp, #0x30
00000000000f5544	ldrb	w8, [x0, #0xe3]
00000000000f5548	cbz	w8, 0xf55b4
00000000000f554c	mov	x19, x1
00000000000f5550	mov	x20, x0
00000000000f5554	mov	x8, sp
00000000000f5558	add	x0, x8, #0x8
00000000000f555c	ldp	x21, x8, [x20, #0xd0]
00000000000f5560	stp	x21, x8, [sp]
00000000000f5564	cbz	x8, 0xf5574
00000000000f5568	add	x8, x8, #0x8
00000000000f556c	mov	w9, #0x1
00000000000f5570	ldadd	w9, w8, [x8]
00000000000f5574	bl	__ZN5boost6detail12shared_countD2Ev
00000000000f5578	cbz	x21, 0xf55b4
00000000000f557c	mov	x8, sp
00000000000f5580	add	x21, x8, #0x8
00000000000f5584	ldp	x0, x8, [x20, #0xd0]
00000000000f5588	stp	x0, x8, [sp]
00000000000f558c	cbz	x8, 0xf559c
00000000000f5590	add	x8, x8, #0x8
00000000000f5594	mov	w9, #0x1
00000000000f5598	ldadd	w9, w8, [x8]
00000000000f559c	mov	x1, x19
00000000000f55a0	bl	__ZNK18cceMonomerTemplate14HasInlineGroupERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000000f55a4	mov	x19, x0
00000000000f55a8	mov	x0, x21
00000000000f55ac	bl	__ZN5boost6detail12shared_countD2Ev
00000000000f55b0	b	0xf55b8
00000000000f55b4	mov	w19, #0x1
00000000000f55b8	mov	x0, x19
00000000000f55bc	ldp	x29, x30, [sp, #0x30]
00000000000f55c0	ldp	x20, x19, [sp, #0x20]
00000000000f55c4	ldp	x22, x21, [sp, #0x10]
00000000000f55c8	add	sp, sp, #0x40
00000000000f55cc	ret
00000000000f55d0	mov	x19, x0
00000000000f55d4	mov	x0, x21
00000000000f55d8	bl	__ZN5boost6detail12shared_countD2Ev
00000000000f55dc	mov	x0, x19
00000000000f55e0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cceMonomer::GenerateHELMString(std::__1::basic_ostringstream<char, std::__1::char_traits<char>, std::__1::allocator<char>>&) const`

- **符号原名**：`__ZNK10cceMonomer18GenerateHELMStringERNSt3__119basic_ostringstreamIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：40 行

```asm
00000000000f45b8	sub	sp, sp, #0x50
00000000000f45bc	stp	x22, x21, [sp, #0x20]
00000000000f45c0	stp	x20, x19, [sp, #0x30]
00000000000f45c4	stp	x29, x30, [sp, #0x40]
00000000000f45c8	add	x29, sp, #0x40
00000000000f45cc	mov	x19, x1
00000000000f45d0	mov	x20, x0
00000000000f45d4	add	x21, sp, #0x8
00000000000f45d8	add	x8, sp, #0x8
00000000000f45dc	bl	__ZNK10cceMonomer22GenerateHELMStringNameEv
00000000000f45e0	ldrb	w8, [sp, #0x1f]
00000000000f45e4	sxtb	w9, w8
00000000000f45e8	ldp	x10, x11, [sp, #0x8]
00000000000f45ec	cmp	w9, #0x0
00000000000f45f0	csel	x1, x10, x21, lt
00000000000f45f4	csel	x2, x11, x8, lt
00000000000f45f8	mov	x0, x19
00000000000f45fc	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000000f4600	ldrsb	w8, [sp, #0x1f]
00000000000f4604	tbz	w8, #0x1f, 0xf4610
00000000000f4608	ldr	x0, [sp, #0x8]
00000000000f460c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000f4610	mov	x0, x20
00000000000f4614	mov	x1, x19
00000000000f4618	bl	__ZNK8cceGroup20GenerateRepeatCountsERNSt3__119basic_ostringstreamIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000000f461c	mov	x0, x20
00000000000f4620	mov	x1, x19
00000000000f4624	bl	__ZNK7cceNode24GenerateInlineAnnotationERNSt3__119basic_ostringstreamIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000000f4628	ldp	x29, x30, [sp, #0x40]
00000000000f462c	ldp	x20, x19, [sp, #0x30]
00000000000f4630	ldp	x22, x21, [sp, #0x20]
00000000000f4634	add	sp, sp, #0x50
00000000000f4638	ret
00000000000f463c	mov	x19, x0
00000000000f4640	ldrsb	w8, [sp, #0x1f]
00000000000f4644	tbz	w8, #0x1f, 0xf4650
00000000000f4648	ldr	x0, [sp, #0x8]
00000000000f464c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000f4650	mov	x0, x19
00000000000f4654	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cceMonomer::GenerateFASTAString(std::__1::basic_ostringstream<char, std::__1::char_traits<char>, std::__1::allocator<char>>&) const`

- **符号原名**：`__ZNK10cceMonomer19GenerateFASTAStringERNSt3__119basic_ostringstreamIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：38 行

```asm
00000000000f5498	sub	sp, sp, #0x50
00000000000f549c	stp	x22, x21, [sp, #0x20]
00000000000f54a0	stp	x20, x19, [sp, #0x30]
00000000000f54a4	stp	x29, x30, [sp, #0x40]
00000000000f54a8	add	x29, sp, #0x40
00000000000f54ac	mov	x19, x1
00000000000f54b0	mov	x20, x0
00000000000f54b4	add	x21, sp, #0x8
00000000000f54b8	add	x8, sp, #0x8
00000000000f54bc	bl	__ZNK10cceMonomer23GenerateFASTAStringNameEv
00000000000f54c0	ldrb	w8, [sp, #0x1f]
00000000000f54c4	sxtb	w9, w8
00000000000f54c8	ldp	x10, x11, [sp, #0x8]
00000000000f54cc	cmp	w9, #0x0
00000000000f54d0	csel	x1, x10, x21, lt
00000000000f54d4	csel	x2, x11, x8, lt
00000000000f54d8	mov	x0, x19
00000000000f54dc	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000000f54e0	add	x2, sp, #0x8
00000000000f54e4	mov	x0, x20
00000000000f54e8	mov	x1, x19
00000000000f54ec	bl	__ZNK8cceGroup35ProcessRepeatCountsForNaturalAnalogERNSt3__119basic_ostringstreamIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERKNS0_12basic_stringIcS3_S5_EE
00000000000f54f0	ldrsb	w8, [sp, #0x1f]
00000000000f54f4	tbz	w8, #0x1f, 0xf5500
00000000000f54f8	ldr	x0, [sp, #0x8]
00000000000f54fc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000f5500	ldp	x29, x30, [sp, #0x40]
00000000000f5504	ldp	x20, x19, [sp, #0x30]
00000000000f5508	ldp	x22, x21, [sp, #0x20]
00000000000f550c	add	sp, sp, #0x50
00000000000f5510	ret
00000000000f5514	mov	x19, x0
00000000000f5518	ldrsb	w8, [sp, #0x1f]
00000000000f551c	tbz	w8, #0x1f, 0xf5528
00000000000f5520	ldr	x0, [sp, #0x8]
00000000000f5524	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000f5528	mov	x0, x19
00000000000f552c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cceMonomer::ExpandMonomer()`

- **符号原名**：`__ZN10cceMonomer13ExpandMonomerEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：30 行

```asm
00000000000f3114	stp	x22, x21, [sp, #-0x30]!
00000000000f3118	stp	x20, x19, [sp, #0x10]
00000000000f311c	stp	x29, x30, [sp, #0x20]
00000000000f3120	add	x29, sp, #0x20
00000000000f3124	mov	w8, #0x1
00000000000f3128	strb	w8, [x0, #0xe2]
00000000000f312c	mov	w0, #0x8
00000000000f3130	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
00000000000f3134	mov	x19, x0
00000000000f3138	mov	w0, #0x10
00000000000f313c	bl	0x889298 ; symbol stub for: __Znwm
00000000000f3140	mov	x20, x0
00000000000f3144	adrp	x1, 2086 ; 0x919000
00000000000f3148	add	x1, x1, #0x71b ; literal pool for: "Unimplemented"
00000000000f314c	bl	0x888c2c ; symbol stub for: __ZNSt13runtime_errorC1EPKc
00000000000f3150	str	x20, [x19]
00000000000f3154	adrp	x1, 2226 ; 0x9a5000
00000000000f3158	add	x1, x1, #0xa70
00000000000f315c	mov	x0, x19
00000000000f3160	mov	x2, #0x0
00000000000f3164	bl	0x889334 ; symbol stub for: ___cxa_throw
00000000000f3168	mov	x21, x0
00000000000f316c	mov	x0, x20
00000000000f3170	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000f3174	b	0xf317c
00000000000f3178	mov	x21, x0
00000000000f317c	mov	x0, x19
00000000000f3180	bl	0x8892ec ; symbol stub for: ___cxa_free_exception
00000000000f3184	mov	x0, x21
00000000000f3188	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cceMonomer::~cceMonomer()`

- **符号原名**：`__ZN10cceMonomerD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：26 行

```asm
00000000000f70d4	stp	x20, x19, [sp, #-0x20]!
00000000000f70d8	stp	x29, x30, [sp, #0x10]
00000000000f70dc	add	x29, sp, #0x10
00000000000f70e0	mov	x19, x0
00000000000f70e4	adrp	x8, 2248 ; 0x9bf000
00000000000f70e8	add	x8, x8, #0x6a8
00000000000f70ec	str	x8, [x0], #0xd8
00000000000f70f0	bl	__ZN5boost6detail12shared_countD2Ev
00000000000f70f4	ldrsb	w8, [x19, #0xcf]
00000000000f70f8	tbz	w8, #0x1f, 0xf7104
00000000000f70fc	ldr	x0, [x19, #0xb8]
00000000000f7100	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000f7104	adrp	x8, 2270 ; 0x9d5000
00000000000f7108	add	x8, x8, #0xcc8
00000000000f710c	add	x8, x8, #0x10
00000000000f7110	str	x8, [x19]
00000000000f7114	adrp	x8, 2248 ; 0x9bf000
00000000000f7118	add	x8, x8, #0x8f8
00000000000f711c	add	x8, x8, #0x10
00000000000f7120	str	x8, [x19, #0x98]
00000000000f7124	add	x0, x19, #0xa0
00000000000f7128	bl	__ZN5boost20ptr_container_detail24reversible_ptr_containerINS0_15sequence_configI7cceEdgeNSt3__16vectorIPvNS4_9allocatorIS6_EEEEEENS_20heap_clone_allocatorEED2Ev
00000000000f712c	mov	x0, x19
00000000000f7130	ldp	x29, x30, [sp, #0x10]
00000000000f7134	ldp	x20, x19, [sp], #0x20
00000000000f7138	b	__ZN8cceGroupD2Ev
```

### `cceMonomer::GetAbasQuery(ccMoleculeOrReaction const&, bool, bool)`

- **符号原名**：`__ZN10cceMonomer12GetAbasQueryERK20ccMoleculeOrReactionbb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：20 行

```asm
00000000000f4284	sub	sp, sp, #0x20
00000000000f4288	stp	x29, x30, [sp, #0x10]
00000000000f428c	add	x29, sp, #0x10
00000000000f4290	cmp	w2, #0x0
00000000000f4294	mov	x9, #0x10000000000
00000000000f4298	mov	x10, #0x10100000000
00000000000f429c	csel	x9, x10, x9, ne
00000000000f42a0	cmp	w1, #0x0
00000000000f42a4	mov	x10, #0x10000000000
00000000000f42a8	movk	x10, #0x4f, lsl #48
00000000000f42ac	mov	x11, #0x10100000000
00000000000f42b0	movk	x11, #0x4f, lsl #48
00000000000f42b4	csel	x10, x11, x10, ne
00000000000f42b8	stp	x9, x10, [sp]
00000000000f42bc	mov	x1, sp
00000000000f42c0	mov	w2, #0xbb8
00000000000f42c4	bl	__Z20ccsiPrepareABASQueryRK20ccMoleculeOrReactionRK15ccsiSearchPrefsi
00000000000f42c8	ldp	x29, x30, [sp, #0x10]
00000000000f42cc	add	sp, sp, #0x20
00000000000f42d0	ret
```

### `cceMonomer::GetScreen(ccMoleculeOrReaction const&, bool, bool)`

- **符号原名**：`__ZN10cceMonomer9GetScreenERK20ccMoleculeOrReactionbb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：19 行

```asm
00000000000f4160	sub	sp, sp, #0x20
00000000000f4164	stp	x29, x30, [sp, #0x10]
00000000000f4168	add	x29, sp, #0x10
00000000000f416c	cmp	w2, #0x0
00000000000f4170	mov	x9, #0x10000000000
00000000000f4174	mov	x10, #0x10100000000
00000000000f4178	csel	x9, x10, x9, ne
00000000000f417c	cmp	w1, #0x0
00000000000f4180	mov	x10, #0x10000000000
00000000000f4184	movk	x10, #0x4f, lsl #48
00000000000f4188	mov	x11, #0x10100000000
00000000000f418c	movk	x11, #0x4f, lsl #48
00000000000f4190	csel	x10, x11, x10, ne
00000000000f4194	stp	x9, x10, [sp]
00000000000f4198	mov	x1, sp
00000000000f419c	bl	__Z18ccsiGenerateScreenRK20ccMoleculeOrReactionRK15ccsiSearchPrefs
00000000000f41a0	ldp	x29, x30, [sp, #0x10]
00000000000f41a4	add	sp, sp, #0x20
00000000000f41a8	ret
```

### `cceMonomer::IsHELMInlineSmiles(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN10cceMonomer18IsHELMInlineSmilesERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：17 行

```asm
00000000000f37b8	stp	x20, x19, [sp, #-0x20]!
00000000000f37bc	stp	x29, x30, [sp, #0x10]
00000000000f37c0	add	x29, sp, #0x10
00000000000f37c4	mov	x19, x0
00000000000f37c8	bl	__ZN10cceMonomer28IsHELMInlineAtomMappedSmilesERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000000f37cc	tbnz	w0, #0x0, 0xf37dc
00000000000f37d0	mov	x0, x19
00000000000f37d4	bl	__ZN10cceMonomer26IsHELMInlineExtendedSmilesERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000000f37d8	tbz	w0, #0x0, 0xf37ec
00000000000f37dc	mov	w0, #0x1
00000000000f37e0	ldp	x29, x30, [sp, #0x10]
00000000000f37e4	ldp	x20, x19, [sp], #0x20
00000000000f37e8	ret
00000000000f37ec	mov	x0, x19
00000000000f37f0	ldp	x29, x30, [sp, #0x10]
00000000000f37f4	ldp	x20, x19, [sp], #0x20
00000000000f37f8	b	__ZN10cceMonomer18IsHELMRGroupSmilesERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
```

### `cceMonomer::GetMonomer(cceMonomerIdentifier const&)`

- **符号原名**：`__ZN10cceMonomer10GetMonomerERK20cceMonomerIdentifier`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：11 行

```asm
00000000000f3410	stp	x20, x19, [sp, #-0x20]!
00000000000f3414	stp	x29, x30, [sp, #0x10]
00000000000f3418	add	x29, sp, #0x10
00000000000f341c	mov	x19, x0
00000000000f3420	bl	__ZN17LocatableServiceTI17cceMonomerManagerE10GetServiceEv
00000000000f3424	mov	x1, x19
00000000000f3428	mov	w2, #0x1
00000000000f342c	mov	x3, #0x0
00000000000f3430	ldp	x29, x30, [sp, #0x10]
00000000000f3434	ldp	x20, x19, [sp], #0x20
00000000000f3438	b	__ZN17cceMonomerManager13CreateMonomerERK20cceMonomerIdentifier16cceMonomerStatusPKNSt3__16vectorINS4_12basic_stringIcNS4_11char_traitsIcEENS4_9allocatorIcEEEENS9_ISB_EEEE
```

### `cceMonomer::GetMonomerType() const`

- **符号原名**：`__ZNK10cceMonomer14GetMonomerTypeEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
00000000000f318c	ldr	x0, [x0, #0xd0]
00000000000f3190	cbz	x0, 0xf3198
00000000000f3194	b	__ZNK18cceMonomerTemplate14GetMonomerTypeEv
00000000000f3198	mov	w0, #0x1
00000000000f319c	ret
```

### `cceMonomer::~cceMonomer()`

- **符号原名**：`__ZN10cceMonomerD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
00000000000f55f8	stp	x29, x30, [sp, #-0x10]!
00000000000f55fc	mov	x29, sp
00000000000f5600	bl	__ZN10cceMonomerD2Ev
00000000000f5604	ldp	x29, x30, [sp], #0x10
00000000000f5608	b	0x889280 ; symbol stub for: __ZdlPv
```

