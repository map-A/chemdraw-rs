# 类反汇编规范：`cceGroup`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`ChemDrawBase/CoreChemistry`
- **方法总数**：25

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `cceGroup::cceGroup(bool, bool)` | 72 | Complex |
| `cceGroup::cceGroup(bool, bool)` | 72 | Complex |
| `cceGroup::~cceGroup()` | 25 | Medium |
| `cceGroup::Dump(unsigned long, std::__1::basic_ostream<char, std::__1::char_traits<char>>&, bool) const` | 129 | Complex |
| `cceGroup::GenerateRepeatCounts(std::__1::basic_ostringstream<char, std::__1::char_traits<char>, std::__1::allocator<char>>&) const` | 40 | Complex |
| `cceGroup::ProcessRepeatCountsForNaturalAnalog(std::__1::basic_ostringstream<char, std::__1::char_traits<char>, std::__1::allocator<char>>&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const` | 25 | Medium |
| `cceGroup::SetChildDepths()` | 33 | Complex |
| `cceGroup::FindNodePtr(unsigned long) const` | 24 | Medium |
| `cceGroup::FindNodePtr(unsigned long)` | 24 | Medium |
| `cceGroup::FindNode(unsigned long) const` | 12 | Medium |
| `cceGroup::FindNode(unsigned long)` | 12 | Medium |
| `cceGroup::IsPeriodSeperatorRequired(unsigned long) const` | 59 | Complex |
| `cceGroup::GenerateHELMString(std::__1::basic_ostringstream<char, std::__1::char_traits<char>, std::__1::allocator<char>>&) const` | 85 | Complex |
| `cceGroup::GenerateHELMStringParts(std::__1::function<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> (cceNode const*)> const&) const` | 367 | Complex |
| `cceGroup::JoinHELMStringUnits(std::__1::vector<std::__1::vector<cceGroup::HELMStringItem, std::__1::allocator<cceGroup::HELMStringItem>>, std::__1::allocator<std::__1::vector<cceGroup::HELMStringItem, std::__1::allocator<cceGroup::HELMStringItem>>>> const&) const` | 70 | Complex |
| `cceGroup::GenerateFASTAString(std::__1::basic_ostringstream<char, std::__1::char_traits<char>, std::__1::allocator<char>>&) const` | 35 | Complex |
| `cceGroup::GetExtendedAnnotations() const` | 2 | Trivial/Inline |
| `cceGroup::SetExtendedAnnotations(std::__1::map<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, CaseInsensitiveComparator, std::__1::allocator<std::__1::pair<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>>> const&)` | 7 | Medium |
| `cceGroup::SetInlineAnnotation(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 35 | Complex |
| `cceGroup::~cceGroup()` | 1 | Trivial/Inline |
| `cceGroup::~cceGroup()` | 5 | Medium |
| `cceGroup::GetType() const` | 2 | Trivial/Inline |
| `cceGroup::GetTypePlusBases() const` | 3 | Trivial/Inline |
| `cceGroup::HELMStringItem* std::__1::__uninitialized_allocator_copy_impl[abi:ue170006]<std::__1::allocator<cceGroup::HELMStringItem>, cceGroup::HELMStringItem*, cceGroup::HELMStringItem*, cceGroup::HELMStringItem*>(std::__1::allocator<cceGroup::HELMStringItem>&, cceGroup::HELMStringItem*, cceGroup::HELMStringItem*, cceGroup::HELMStringItem*)` | 50 | Complex |
| `cceGroup::HELMStringItem* std::__1::__uninitialized_allocator_copy_impl[abi:ue170006]<std::__1::allocator<cceGroup::HELMStringItem>, cceGroup::HELMStringItem const*, cceGroup::HELMStringItem const*, cceGroup::HELMStringItem*>(std::__1::allocator<cceGroup::HELMStringItem>&, cceGroup::HELMStringItem const*, cceGroup::HELMStringItem const*, cceGroup::HELMStringItem*)` | 50 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `cceGroup::GenerateHELMStringParts(std::__1::function<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> (cceNode const*)> const&) const`

- **符号原名**：`__ZNK8cceGroup23GenerateHELMStringPartsERKNSt3__18functionIFNS0_12basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEPK7cceNodeEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：367 行

```asm
0000000000133748	sub	sp, sp, #0x100
000000000013374c	stp	x28, x27, [sp, #0xa0]
0000000000133750	stp	x26, x25, [sp, #0xb0]
0000000000133754	stp	x24, x23, [sp, #0xc0]
0000000000133758	stp	x22, x21, [sp, #0xd0]
000000000013375c	stp	x20, x19, [sp, #0xe0]
0000000000133760	stp	x29, x30, [sp, #0xf0]
0000000000133764	add	x29, sp, #0xf0
0000000000133768	mov	x20, x1
000000000013376c	mov	x21, x0
0000000000133770	mov	x19, x8
0000000000133774	mov	x22, #0x0
0000000000133778	adrp	x8, 2161 ; 0x9a4000
000000000013377c	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
0000000000133780	ldr	x8, [x8]
0000000000133784	stur	x8, [x29, #-0x60]
0000000000133788	add	x8, sp, #0x28
000000000013378c	add	x23, x8, #0x10
0000000000133790	mov	x24, x19
0000000000133794	str	xzr, [x24, #0x10]!
0000000000133798	stp	xzr, xzr, [sp, #0x28]
000000000013379c	add	x8, sp, #0x10
00000000001337a0	add	x8, x8, #0x10
00000000001337a4	str	x8, [sp, #0x8]
00000000001337a8	add	x8, sp, #0x70
00000000001337ac	str	xzr, [sp, #0x38]
00000000001337b0	add	x26, x8, #0x20
00000000001337b4	add	x25, sp, #0x48
00000000001337b8	stp	xzr, xzr, [x19]
00000000001337bc	ldr	x0, [x21, #0x68]
00000000001337c0	ldr	x8, [x0]
00000000001337c4	ldr	x8, [x8, #0x10]
00000000001337c8	blr	x8
00000000001337cc	cmp	x22, x0
00000000001337d0	b.hs	0x133b88
00000000001337d4	str	x22, [sp, #0x48]
00000000001337d8	ldr	x0, [x21, #0x68]
00000000001337dc	ldr	x8, [x0]
00000000001337e0	ldr	x8, [x8, #0x40]
00000000001337e4	add	x1, sp, #0x48
00000000001337e8	blr	x8
00000000001337ec	mov	x28, x0
00000000001337f0	mov	x0, x21
00000000001337f4	mov	x1, x22
00000000001337f8	bl	__ZNK8cceGroup25IsPeriodSeperatorRequiredEm
00000000001337fc	cbz	w0, 0x1339cc
0000000000133800	ldp	x8, x9, [x19, #0x8]
0000000000133804	cmp	x8, x9
0000000000133808	b.eq	0x13381c
000000000013380c	add	x1, sp, #0x28
0000000000133810	mov	x0, x19
0000000000133814	bl	__ZNSt3__16vectorINS0_IN8cceGroup14HELMStringItemENS_9allocatorIS2_EEEENS3_IS5_EEE22__construct_one_at_endB8ue170006IJRKS5_EEEvDpOT_
0000000000133818	b	0x133828
000000000013381c	add	x1, sp, #0x28
0000000000133820	mov	x0, x19
0000000000133824	bl	__ZNSt3__16vectorINS0_IN8cceGroup14HELMStringItemENS_9allocatorIS2_EEEENS3_IS5_EEE21__push_back_slow_pathIRKS5_EEvOT_
0000000000133828	ldp	x27, x8, [sp, #0x28]
000000000013382c	cmp	x8, x27
0000000000133830	b.eq	0x133854
0000000000133834	sub	x25, x8, #0x20
0000000000133838	ldursb	w9, [x8, #-0x9]
000000000013383c	tbz	w9, #0x1f, 0x133848
0000000000133840	ldur	x0, [x8, #-0x20]
0000000000133844	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000133848	mov	x8, x25
000000000013384c	cmp	x25, x27
0000000000133850	b.ne	0x133834
0000000000133854	str	x27, [sp, #0x30]
0000000000133858	add	x0, sp, #0x70
000000000013385c	adrp	x1, 2022 ; 0x919000
0000000000133860	add	x1, x1, #0xc5f ; literal pool for: "."
0000000000133864	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000133868	str	xzr, [sp, #0x88]
000000000013386c	stp	xzr, xzr, [sp, #0x18]
0000000000133870	str	xzr, [sp, #0x10]
0000000000133874	add	x25, sp, #0x10
0000000000133878	str	x25, [sp, #0x48]
000000000013387c	strb	wzr, [sp, #0x50]
0000000000133880	mov	w0, #0x20
0000000000133884	bl	0x889298 ; symbol stub for: __Znwm
0000000000133888	mov	x27, x0
000000000013388c	stp	x0, x0, [sp, #0x10]
0000000000133890	add	x8, x0, #0x20
0000000000133894	str	x8, [sp, #0x20]
0000000000133898	add	x1, sp, #0x70
000000000013389c	ldr	x0, [sp, #0x8]
00000000001338a0	mov	x2, x26
00000000001338a4	mov	x3, x27
00000000001338a8	bl	__ZNSt3__135__uninitialized_allocator_copy_implB8ue170006INS_9allocatorIN8cceGroup14HELMStringItemEEEPKS3_S6_PS3_EET2_RT_T0_T1_S8_
00000000001338ac	str	x0, [sp, #0x18]
00000000001338b0	ldp	x8, x9, [x19, #0x8]
00000000001338b4	cmp	x8, x9
00000000001338b8	b.hs	0x1338f0
00000000001338bc	stp	xzr, xzr, [x8, #0x8]
00000000001338c0	str	xzr, [x8]
00000000001338c4	ldr	x9, [sp, #0x10]
00000000001338c8	str	x9, [x8]
00000000001338cc	ldr	x9, [sp, #0x18]
00000000001338d0	str	x9, [x8, #0x8]
00000000001338d4	ldr	x9, [sp, #0x20]
00000000001338d8	str	x9, [x8, #0x10]
00000000001338dc	stp	xzr, xzr, [sp, #0x10]
00000000001338e0	str	xzr, [sp, #0x20]
00000000001338e4	add	x8, x8, #0x18
00000000001338e8	str	x8, [x19, #0x8]
00000000001338ec	b	0x1339ac
00000000001338f0	ldr	x10, [x19]
00000000001338f4	sub	x8, x8, x10
00000000001338f8	asr	x8, x8, #3
00000000001338fc	mov	x12, #-0x5555555555555556
0000000000133900	movk	x12, #0xaaab
0000000000133904	mul	x27, x8, x12
0000000000133908	add	x8, x27, #0x1
000000000013390c	mov	x11, #-0x5555555555555556
0000000000133910	movk	x11, #0xaaa, lsl #48
0000000000133914	cmp	x8, x11
0000000000133918	b.hi	0x133c0c
000000000013391c	sub	x9, x9, x10
0000000000133920	asr	x9, x9, #3
0000000000133924	mul	x9, x9, x12
0000000000133928	lsl	x10, x9, #1
000000000013392c	cmp	x10, x8
0000000000133930	csel	x8, x10, x8, hi
0000000000133934	mov	x10, #0x5555555555555555
0000000000133938	movk	x10, #0x555, lsl #48
000000000013393c	cmp	x9, x10
0000000000133940	csel	x1, x8, x11, lo
0000000000133944	str	x24, [sp, #0x68]
0000000000133948	mov	x0, x24
000000000013394c	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorINS_6vectorIN8cceGroup14HELMStringItemENS1_IS4_EEEEEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERSA_m
0000000000133950	mov	w9, #0x18
0000000000133954	madd	x8, x27, x9, x0
0000000000133958	stp	x0, x8, [sp, #0x48]
000000000013395c	madd	x9, x1, x9, x0
0000000000133960	stp	x8, x9, [sp, #0x58]
0000000000133964	stp	xzr, xzr, [x8, #0x8]
0000000000133968	str	xzr, [x8]
000000000013396c	ldr	x9, [sp, #0x10]
0000000000133970	str	x9, [x8]
0000000000133974	ldr	x9, [sp, #0x18]
0000000000133978	str	x9, [x8, #0x8]
000000000013397c	ldr	x9, [sp, #0x20]
0000000000133980	str	x9, [x8, #0x10]
0000000000133984	stp	xzr, xzr, [sp, #0x10]
0000000000133988	str	xzr, [sp, #0x20]
000000000013398c	ldr	x8, [sp, #0x58]
0000000000133990	add	x8, x8, #0x18
0000000000133994	str	x8, [sp, #0x58]
0000000000133998	add	x1, sp, #0x48
000000000013399c	mov	x0, x19
00000000001339a0	bl	__ZNSt3__16vectorINS0_IN8cceGroup14HELMStringItemENS_9allocatorIS2_EEEENS3_IS5_EEE26__swap_out_circular_bufferERNS_14__split_bufferIS5_RS6_EE
00000000001339a4	add	x0, sp, #0x48
00000000001339a8	bl	__ZNSt3__114__split_bufferINS_6vectorIN8cceGroup14HELMStringItemENS_9allocatorIS3_EEEERNS4_IS6_EEED2Ev
00000000001339ac	str	x25, [sp, #0x48]
00000000001339b0	add	x0, sp, #0x48
00000000001339b4	bl	__ZNSt3__16vectorIN8cceGroup14HELMStringItemENS_9allocatorIS2_EEE16__destroy_vectorclB8ue170006Ev
00000000001339b8	ldrsb	w8, [sp, #0x87]
00000000001339bc	tbz	w8, #0x1f, 0x1339c8
00000000001339c0	ldr	x0, [sp, #0x70]
00000000001339c4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001339c8	add	x25, sp, #0x48
00000000001339cc	stp	xzr, xzr, [sp, #0x18]
00000000001339d0	str	xzr, [sp, #0x10]
00000000001339d4	ldr	x8, [x28]
00000000001339d8	ldr	x8, [x8, #0x10]
00000000001339dc	mov	x0, x28
00000000001339e0	blr	x8
00000000001339e4	cmp	w0, #0x800
00000000001339e8	b.ne	0x1339fc
00000000001339ec	add	x0, sp, #0x10
00000000001339f0	adrp	x1, 2023 ; 0x91a000
00000000001339f4	add	x1, x1, #0x5df ; literal pool for: "("
00000000001339f8	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
00000000001339fc	str	x28, [sp, #0x40]
0000000000133a00	ldr	x0, [x20, #0x18]
0000000000133a04	cbz	x0, 0x133bf8
0000000000133a08	ldr	x8, [x0]
0000000000133a0c	ldr	x9, [x8, #0x30]
0000000000133a10	add	x8, sp, #0x48
0000000000133a14	add	x1, sp, #0x40
0000000000133a18	blr	x9
0000000000133a1c	ldrb	w8, [sp, #0x5f]
0000000000133a20	sxtb	w9, w8
0000000000133a24	ldp	x10, x11, [sp, #0x48]
0000000000133a28	cmp	w9, #0x0
0000000000133a2c	csel	x1, x10, x25, lt
0000000000133a30	csel	x2, x11, x8, lt
0000000000133a34	add	x0, sp, #0x10
0000000000133a38	bl	0x888ce0 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm
0000000000133a3c	ldrsb	w8, [sp, #0x5f]
0000000000133a40	tbz	w8, #0x1f, 0x133a4c
0000000000133a44	ldr	x0, [sp, #0x48]
0000000000133a48	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000133a4c	ldr	x8, [x28]
0000000000133a50	ldr	x8, [x8, #0x10]
0000000000133a54	mov	x0, x28
0000000000133a58	blr	x8
0000000000133a5c	cmp	w0, #0x800
0000000000133a60	b.ne	0x133a74
0000000000133a64	add	x0, sp, #0x10
0000000000133a68	adrp	x1, 2019 ; 0x916000
0000000000133a6c	add	x1, x1, #0x395 ; literal pool for: ")"
0000000000133a70	bl	0x888cd4 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKc
0000000000133a74	ldrsb	w8, [sp, #0x27]
0000000000133a78	tbnz	w8, #0x1f, 0x133a90
0000000000133a7c	ldr	q0, [sp, #0x10]
0000000000133a80	str	q0, [sp, #0x70]
0000000000133a84	ldr	x8, [sp, #0x20]
0000000000133a88	str	x8, [sp, #0x80]
0000000000133a8c	b	0x133a9c
0000000000133a90	ldp	x1, x2, [sp, #0x10]
0000000000133a94	add	x0, sp, #0x70
0000000000133a98	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
0000000000133a9c	str	x28, [sp, #0x88]
0000000000133aa0	ldp	x8, x9, [sp, #0x30]
0000000000133aa4	cmp	x8, x9
0000000000133aa8	b.hs	0x133ad0
0000000000133aac	ldr	q0, [sp, #0x70]
0000000000133ab0	ldr	x9, [sp, #0x80]
0000000000133ab4	str	x9, [x8, #0x10]
0000000000133ab8	str	q0, [x8]
0000000000133abc	ldr	x9, [sp, #0x88]
0000000000133ac0	str	x9, [x8, #0x18]
0000000000133ac4	add	x8, x8, #0x20
0000000000133ac8	str	x8, [sp, #0x30]
0000000000133acc	b	0x133b70
0000000000133ad0	ldr	x10, [sp, #0x28]
0000000000133ad4	sub	x8, x8, x10
0000000000133ad8	asr	x27, x8, #5
0000000000133adc	add	x8, x27, #0x1
0000000000133ae0	lsr	x11, x8, #59
0000000000133ae4	cbnz	x11, 0x133c00
0000000000133ae8	sub	x9, x9, x10
0000000000133aec	asr	x10, x9, #4
0000000000133af0	cmp	x10, x8
0000000000133af4	csel	x8, x10, x8, hi
0000000000133af8	mov	x10, #0x7fffffffffffffe0
0000000000133afc	cmp	x9, x10
0000000000133b00	mov	x9, #0x7ffffffffffffff
0000000000133b04	csel	x1, x8, x9, lo
0000000000133b08	str	x23, [sp, #0x68]
0000000000133b0c	mov	x0, x23
0000000000133b10	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIN8cceGroup14HELMStringItemEEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
0000000000133b14	add	x8, x0, x27, lsl #5
0000000000133b18	stp	x0, x8, [sp, #0x48]
0000000000133b1c	add	x9, x0, x1, lsl #5
0000000000133b20	str	x9, [sp, #0x60]
0000000000133b24	ldr	q0, [sp, #0x70]
0000000000133b28	ldr	x9, [sp, #0x80]
0000000000133b2c	str	x9, [x8, #0x10]
; ... (truncated 117 instructions)
```

### `cceGroup::Dump(unsigned long, std::__1::basic_ostream<char, std::__1::char_traits<char>>&, bool) const`

- **符号原名**：`__ZNK8cceGroup4DumpEmRNSt3__113basic_ostreamIcNS0_11char_traitsIcEEEEb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：129 行

```asm
000000000013305c	sub	sp, sp, #0x70
0000000000133060	stp	x26, x25, [sp, #0x20]
0000000000133064	stp	x24, x23, [sp, #0x30]
0000000000133068	stp	x22, x21, [sp, #0x40]
000000000013306c	stp	x20, x19, [sp, #0x50]
0000000000133070	stp	x29, x30, [sp, #0x60]
0000000000133074	add	x29, sp, #0x60
0000000000133078	mov	x22, x3
000000000013307c	mov	x19, x2
0000000000133080	mov	x21, x1
0000000000133084	mov	x20, x0
0000000000133088	mov	x23, sp
000000000013308c	mov	x0, sp
0000000000133090	mov	w2, #0x20
0000000000133094	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006Emc
0000000000133098	ldrb	w8, [sp, #0x17]
000000000013309c	sxtb	w9, w8
00000000001330a0	ldp	x10, x11, [sp]
00000000001330a4	cmp	w9, #0x0
00000000001330a8	csel	x1, x10, x23, lt
00000000001330ac	csel	x2, x11, x8, lt
00000000001330b0	mov	x0, x19
00000000001330b4	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001330b8	adrp	x1, 2023 ; 0x91a000
00000000001330bc	add	x1, x1, #0x7da ; literal pool for: "Group: "
00000000001330c0	mov	w2, #0x7
00000000001330c4	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001330c8	mov	x8, x20
00000000001330cc	ldr	x9, [x8, #0x8]!
00000000001330d0	ldrb	w10, [x8, #0x17]
00000000001330d4	sxtb	w11, w10
00000000001330d8	ldr	x12, [x8, #0x8]
00000000001330dc	cmp	w11, #0x0
00000000001330e0	csel	x1, x9, x8, lt
00000000001330e4	csel	x2, x12, x10, lt
00000000001330e8	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001330ec	tbnz	w22, #0x0, 0x133210
00000000001330f0	ldrb	w8, [sp, #0x17]
00000000001330f4	sxtb	w9, w8
00000000001330f8	ldp	x10, x11, [sp]
00000000001330fc	cmp	w9, #0x0
0000000000133100	mov	x9, sp
0000000000133104	csel	x1, x10, x9, lt
0000000000133108	csel	x2, x11, x8, lt
000000000013310c	mov	x0, x19
0000000000133110	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000133114	adrp	x1, 2021 ; 0x918000
0000000000133118	add	x1, x1, #0xff8 ; literal pool for: "\n"
000000000013311c	mov	w2, #0x1
0000000000133120	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000133124	ldrb	w8, [sp, #0x17]
0000000000133128	sxtb	w9, w8
000000000013312c	ldp	x10, x11, [sp]
0000000000133130	cmp	w9, #0x0
0000000000133134	mov	x9, sp
0000000000133138	csel	x1, x10, x9, lt
000000000013313c	csel	x2, x11, x8, lt
0000000000133140	mov	x0, x19
0000000000133144	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000133148	adrp	x1, 2023 ; 0x91a000
000000000013314c	add	x1, x1, #0x7e2 ; literal pool for: "MinRepeatCount = "
0000000000133150	mov	w2, #0x11
0000000000133154	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000133158	ldr	w1, [x20, #0x78]
000000000013315c	bl	0x888f80 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEi
0000000000133160	adrp	x1, 2023 ; 0x91a000
0000000000133164	add	x1, x1, #0x7f4 ; literal pool for: ", MaxRepeatCount = "
0000000000133168	mov	w2, #0x13
000000000013316c	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000133170	ldr	w1, [x20, #0x7c]
0000000000133174	bl	0x888f80 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEi
0000000000133178	adrp	x1, 2021 ; 0x918000
000000000013317c	add	x1, x1, #0xff8 ; literal pool for: "\n"
0000000000133180	mov	w2, #0x1
0000000000133184	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000133188	ldr	x0, [x20, #0x68]
000000000013318c	ldr	x8, [x0]
0000000000133190	ldr	x8, [x8, #0x10]
0000000000133194	blr	x8
0000000000133198	mov	x22, x0
000000000013319c	cbz	x0, 0x1331fc
00000000001331a0	mov	x25, #0x0
00000000001331a4	add	x23, x21, #0x3
00000000001331a8	adrp	x24, 2021 ; 0x918000
00000000001331ac	add	x24, x24, #0xff8 ; literal pool for: "\n"
00000000001331b0	str	x25, [sp, #0x18]
00000000001331b4	ldr	x0, [x20, #0x68]
00000000001331b8	ldr	x8, [x0]
00000000001331bc	ldr	x8, [x8, #0x20]
00000000001331c0	add	x1, sp, #0x18
00000000001331c4	blr	x8
00000000001331c8	ldr	x8, [x0]
00000000001331cc	ldr	x8, [x8, #0x20]
00000000001331d0	mov	x1, x23
00000000001331d4	mov	x2, x19
00000000001331d8	mov	w3, #0x0
00000000001331dc	blr	x8
00000000001331e0	mov	x0, x19
00000000001331e4	mov	x1, x24
00000000001331e8	mov	w2, #0x1
00000000001331ec	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001331f0	add	x25, x25, #0x1
00000000001331f4	cmp	x22, x25
00000000001331f8	b.ne	0x1331b0
00000000001331fc	add	x1, x21, #0x1
0000000000133200	mov	x0, x20
0000000000133204	mov	x2, x19
0000000000133208	mov	w3, #0x0
000000000013320c	bl	__ZNK7cceNode4DumpEmRNSt3__113basic_ostreamIcNS0_11char_traitsIcEEEEb
0000000000133210	ldrsb	w8, [sp, #0x17]
0000000000133214	tbz	w8, #0x1f, 0x133220
0000000000133218	ldr	x0, [sp]
000000000013321c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000133220	ldp	x29, x30, [sp, #0x60]
0000000000133224	ldp	x20, x19, [sp, #0x50]
0000000000133228	ldp	x22, x21, [sp, #0x40]
000000000013322c	ldp	x24, x23, [sp, #0x30]
0000000000133230	ldp	x26, x25, [sp, #0x20]
0000000000133234	add	sp, sp, #0x70
0000000000133238	ret
000000000013323c	b	0x133244
0000000000133240	b	0x133244
0000000000133244	mov	x19, x0
0000000000133248	ldrsb	w8, [sp, #0x17]
000000000013324c	tbz	w8, #0x1f, 0x133258
0000000000133250	ldr	x0, [sp]
0000000000133254	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000133258	mov	x0, x19
000000000013325c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cceGroup::GenerateHELMString(std::__1::basic_ostringstream<char, std::__1::char_traits<char>, std::__1::allocator<char>>&) const`

- **符号原名**：`__ZNK8cceGroup18GenerateHELMStringERNSt3__119basic_ostringstreamIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：85 行

```asm
00000000001335f4	sub	sp, sp, #0x60
00000000001335f8	stp	x20, x19, [sp, #0x40]
00000000001335fc	stp	x29, x30, [sp, #0x50]
0000000000133600	add	x29, sp, #0x50
0000000000133604	mov	x19, x1
0000000000133608	adrp	x8, 2161 ; 0x9a4000
000000000013360c	ldr	x8, [x8, #0xc18] ; literal pool symbol address: ___stack_chk_guard
0000000000133610	ldr	x8, [x8]
0000000000133614	stur	x8, [x29, #-0x18]
0000000000133618	adrp	x8, 2189 ; 0x9c0000
000000000013361c	add	x8, x8, #0xfa0
0000000000133620	add	x20, sp, #0x18
0000000000133624	str	x8, [sp, #0x18]
0000000000133628	str	x20, [sp, #0x30]
000000000013362c	mov	x8, sp
0000000000133630	add	x1, sp, #0x18
0000000000133634	bl	__ZNK8cceGroup23GenerateHELMStringPartsERKNSt3__18functionIFNS0_12basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEPK7cceNodeEEE
0000000000133638	ldr	x0, [sp, #0x30]
000000000013363c	cmp	x0, x20
0000000000133640	b.eq	0x133650
0000000000133644	cbz	x0, 0x133664
0000000000133648	mov	w8, #0x5
000000000013364c	b	0x133658
0000000000133650	mov	w8, #0x4
0000000000133654	add	x0, sp, #0x18
0000000000133658	ldr	x9, [x0]
000000000013365c	ldr	x8, [x9, x8, lsl #3]
0000000000133660	blr	x8
0000000000133664	add	x20, sp, #0x18
0000000000133668	add	x8, sp, #0x18
000000000013366c	mov	x1, sp
0000000000133670	bl	__ZNK8cceGroup19JoinHELMStringUnitsERKNSt3__16vectorINS1_INS_14HELMStringItemENS0_9allocatorIS2_EEEENS3_IS5_EEEE
0000000000133674	ldrb	w8, [sp, #0x2f]
0000000000133678	sxtb	w9, w8
000000000013367c	ldp	x10, x11, [sp, #0x18]
0000000000133680	cmp	w9, #0x0
0000000000133684	csel	x1, x10, x20, lt
0000000000133688	csel	x2, x11, x8, lt
000000000013368c	mov	x0, x19
0000000000133690	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000133694	ldrsb	w8, [sp, #0x2f]
0000000000133698	tbz	w8, #0x1f, 0x1336a4
000000000013369c	ldr	x0, [sp, #0x18]
00000000001336a0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001336a4	mov	x8, sp
00000000001336a8	str	x8, [sp, #0x18]
00000000001336ac	add	x0, sp, #0x18
00000000001336b0	bl	__ZNSt3__16vectorINS0_IN8cceGroup14HELMStringItemENS_9allocatorIS2_EEEENS3_IS5_EEE16__destroy_vectorclB8ue170006Ev
00000000001336b4	ldur	x8, [x29, #-0x18]
00000000001336b8	adrp	x9, 2161 ; 0x9a4000
00000000001336bc	ldr	x9, [x9, #0xc18] ; literal pool symbol address: ___stack_chk_guard
00000000001336c0	ldr	x9, [x9]
00000000001336c4	cmp	x9, x8
00000000001336c8	b.ne	0x1336dc
00000000001336cc	ldp	x29, x30, [sp, #0x50]
00000000001336d0	ldp	x20, x19, [sp, #0x40]
00000000001336d4	add	sp, sp, #0x60
00000000001336d8	ret
00000000001336dc	bl	0x8893a0 ; symbol stub for: ___stack_chk_fail
00000000001336e0	mov	x19, x0
00000000001336e4	ldrsb	w8, [sp, #0x2f]
00000000001336e8	tbz	w8, #0x1f, 0x1336fc
00000000001336ec	ldr	x0, [sp, #0x18]
00000000001336f0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000001336f4	b	0x1336fc
00000000001336f8	mov	x19, x0
00000000001336fc	mov	x8, sp
0000000000133700	str	x8, [sp, #0x18]
0000000000133704	add	x0, sp, #0x18
0000000000133708	bl	__ZNSt3__16vectorINS0_IN8cceGroup14HELMStringItemENS_9allocatorIS2_EEEENS3_IS5_EEE16__destroy_vectorclB8ue170006Ev
000000000013370c	b	0x133740
0000000000133710	mov	x19, x0
0000000000133714	ldr	x0, [sp, #0x30]
0000000000133718	cmp	x0, x20
000000000013371c	b.ne	0x13372c
0000000000133720	mov	w8, #0x4
0000000000133724	add	x0, sp, #0x18
0000000000133728	b	0x133734
000000000013372c	cbz	x0, 0x133740
0000000000133730	mov	w8, #0x5
0000000000133734	ldr	x9, [x0]
0000000000133738	ldr	x8, [x9, x8, lsl #3]
000000000013373c	blr	x8
0000000000133740	mov	x0, x19
0000000000133744	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cceGroup::cceGroup(bool, bool)`

- **符号原名**：`__ZN8cceGroupC2Ebb`
- **模块来源**：`ChemDrawBase`
- **汇编指令数**：72 行

```asm
000000000003f6a0	stp	x22, x21, [sp, #-0x30]!
000000000003f6a4	stp	x20, x19, [sp, #0x10]
000000000003f6a8	stp	x29, x30, [sp, #0x20]
000000000003f6ac	add	x29, sp, #0x20
000000000003f6b0	mov	x21, x2
000000000003f6b4	mov	x19, x0
000000000003f6b8	movi.2d	v0, #0000000000000000
000000000003f6bc	stur	q0, [x0, #0x18]
000000000003f6c0	stur	q0, [x0, #0x8]
000000000003f6c4	stp	xzr, xzr, [x0, #0x28]
000000000003f6c8	adrp	x8, 1598 ; 0x67d000
000000000003f6cc	add	x8, x8, #0xc8
000000000003f6d0	add	x8, x8, #0x10
000000000003f6d4	stp	xzr, x8, [x0, #0x38]
000000000003f6d8	stur	q0, [x0, #0x48]
000000000003f6dc	adrp	x8, 1595 ; 0x67a000
000000000003f6e0	ldr	x8, [x8, #0xa68] ; literal pool symbol address: __ZTV8cceGroup
000000000003f6e4	stur	q0, [x0, #0x58]
000000000003f6e8	add	x8, x8, #0x10
000000000003f6ec	str	x8, [x0]
000000000003f6f0	movi.2s	v0, #0x1
000000000003f6f4	str	d0, [x0, #0x78]
000000000003f6f8	mov	x8, x0
000000000003f6fc	str	xzr, [x8, #0x88]!
000000000003f700	mov	x20, x0
000000000003f704	str	x8, [x20, #0x80]!
000000000003f708	str	xzr, [x0, #0x90]
000000000003f70c	cbz	w1, 0x3f724
000000000003f710	mov	w0, #0x20
000000000003f714	bl	0x5759bc ; symbol stub for: __Znwm
000000000003f718	adrp	x8, 1598 ; 0x67d000
000000000003f71c	add	x8, x8, #0x168
000000000003f720	b	0x3f734
000000000003f724	mov	w0, #0x20
000000000003f728	bl	0x5759bc ; symbol stub for: __Znwm
000000000003f72c	adrp	x8, 1598 ; 0x67d000
000000000003f730	add	x8, x8, #0x2c8
000000000003f734	add	x9, x8, #0x10
000000000003f738	mov	x8, x0
000000000003f73c	str	x9, [x8], #0x8
000000000003f740	stp	xzr, xzr, [x8]
000000000003f744	str	xzr, [x8, #0x10]
000000000003f748	str	x0, [x19, #0x68]
000000000003f74c	cbz	w21, 0x3f764
000000000003f750	mov	w0, #0x20
000000000003f754	bl	0x5759bc ; symbol stub for: __Znwm
000000000003f758	adrp	x8, 1598 ; 0x67d000
000000000003f75c	add	x8, x8, #0x168
000000000003f760	b	0x3f774
000000000003f764	mov	w0, #0x20
000000000003f768	bl	0x5759bc ; symbol stub for: __Znwm
000000000003f76c	adrp	x8, 1598 ; 0x67d000
000000000003f770	add	x8, x8, #0x2c8
000000000003f774	add	x9, x8, #0x10
000000000003f778	mov	x8, x0
000000000003f77c	str	x9, [x8], #0x8
000000000003f780	stp	xzr, xzr, [x8]
000000000003f784	str	xzr, [x8, #0x10]
000000000003f788	str	x0, [x19, #0x70]
000000000003f78c	mov	x0, x19
000000000003f790	ldp	x29, x30, [sp, #0x20]
000000000003f794	ldp	x20, x19, [sp, #0x10]
000000000003f798	ldp	x22, x21, [sp], #0x30
000000000003f79c	ret
000000000003f7a0	mov	x21, x0
000000000003f7a4	mov	x0, x20
000000000003f7a8	mov	x1, #0x0
000000000003f7ac	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_EENS_19__map_value_compareIS7_S8_25CaseInsensitiveComparatorLb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
000000000003f7b0	mov	x0, x19
000000000003f7b4	bl	__ZN7cceNodeD2Ev
000000000003f7b8	mov	x0, x21
000000000003f7bc	bl	0x5731b4 ; symbol stub for: __Unwind_Resume
```

### `cceGroup::cceGroup(bool, bool)`

- **符号原名**：`__ZN8cceGroupC2Ebb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：72 行

```asm
00000000000f5620	stp	x22, x21, [sp, #-0x30]!
00000000000f5624	stp	x20, x19, [sp, #0x10]
00000000000f5628	stp	x29, x30, [sp, #0x20]
00000000000f562c	add	x29, sp, #0x20
00000000000f5630	mov	x21, x2
00000000000f5634	mov	x19, x0
00000000000f5638	movi.2d	v0, #0000000000000000
00000000000f563c	stur	q0, [x0, #0x18]
00000000000f5640	stur	q0, [x0, #0x8]
00000000000f5644	stp	xzr, xzr, [x0, #0x28]
00000000000f5648	adrp	x8, 2249 ; 0x9be000
00000000000f564c	add	x8, x8, #0xd78
00000000000f5650	add	x8, x8, #0x10
00000000000f5654	stp	xzr, x8, [x0, #0x38]
00000000000f5658	stur	q0, [x0, #0x48]
00000000000f565c	adrp	x8, 2251 ; 0x9c0000
00000000000f5660	add	x8, x8, #0xee0
00000000000f5664	stur	q0, [x0, #0x58]
00000000000f5668	add	x8, x8, #0x10
00000000000f566c	str	x8, [x0]
00000000000f5670	movi.2s	v0, #0x1
00000000000f5674	str	d0, [x0, #0x78]
00000000000f5678	mov	x8, x0
00000000000f567c	str	xzr, [x8, #0x88]!
00000000000f5680	mov	x20, x0
00000000000f5684	str	x8, [x20, #0x80]!
00000000000f5688	str	xzr, [x0, #0x90]
00000000000f568c	cbz	w1, 0xf56a4
00000000000f5690	mov	w0, #0x20
00000000000f5694	bl	0x889298 ; symbol stub for: __Znwm
00000000000f5698	adrp	x8, 2250 ; 0x9bf000
00000000000f569c	add	x8, x8, #0x760
00000000000f56a0	b	0xf56b4
00000000000f56a4	mov	w0, #0x20
00000000000f56a8	bl	0x889298 ; symbol stub for: __Znwm
00000000000f56ac	adrp	x8, 2250 ; 0x9bf000
00000000000f56b0	add	x8, x8, #0x868
00000000000f56b4	add	x9, x8, #0x10
00000000000f56b8	mov	x8, x0
00000000000f56bc	str	x9, [x8], #0x8
00000000000f56c0	stp	xzr, xzr, [x8]
00000000000f56c4	str	xzr, [x8, #0x10]
00000000000f56c8	str	x0, [x19, #0x68]
00000000000f56cc	cbz	w21, 0xf56e4
00000000000f56d0	mov	w0, #0x20
00000000000f56d4	bl	0x889298 ; symbol stub for: __Znwm
00000000000f56d8	adrp	x8, 2250 ; 0x9bf000
00000000000f56dc	add	x8, x8, #0x760
00000000000f56e0	b	0xf56f4
00000000000f56e4	mov	w0, #0x20
00000000000f56e8	bl	0x889298 ; symbol stub for: __Znwm
00000000000f56ec	adrp	x8, 2250 ; 0x9bf000
00000000000f56f0	add	x8, x8, #0x868
00000000000f56f4	add	x9, x8, #0x10
00000000000f56f8	mov	x8, x0
00000000000f56fc	str	x9, [x8], #0x8
00000000000f5700	stp	xzr, xzr, [x8]
00000000000f5704	str	xzr, [x8, #0x10]
00000000000f5708	str	x0, [x19, #0x70]
00000000000f570c	mov	x0, x19
00000000000f5710	ldp	x29, x30, [sp, #0x20]
00000000000f5714	ldp	x20, x19, [sp, #0x10]
00000000000f5718	ldp	x22, x21, [sp], #0x30
00000000000f571c	ret
00000000000f5720	mov	x21, x0
00000000000f5724	mov	x0, x20
00000000000f5728	mov	x1, #0x0
00000000000f572c	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_EENS_19__map_value_compareIS7_S8_25CaseInsensitiveComparatorLb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
00000000000f5730	mov	x0, x19
00000000000f5734	bl	__ZN7cceNodeD2Ev
00000000000f5738	mov	x0, x21
00000000000f573c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cceGroup::JoinHELMStringUnits(std::__1::vector<std::__1::vector<cceGroup::HELMStringItem, std::__1::allocator<cceGroup::HELMStringItem>>, std::__1::allocator<std::__1::vector<cceGroup::HELMStringItem, std::__1::allocator<cceGroup::HELMStringItem>>>> const&) const`

- **符号原名**：`__ZNK8cceGroup19JoinHELMStringUnitsERKNSt3__16vectorINS1_INS_14HELMStringItemENS0_9allocatorIS2_EEEENS3_IS5_EEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：70 行

```asm
0000000000133d04	sub	sp, sp, #0x160
0000000000133d08	stp	x28, x27, [sp, #0x110]
0000000000133d0c	stp	x24, x23, [sp, #0x120]
0000000000133d10	stp	x22, x21, [sp, #0x130]
0000000000133d14	stp	x20, x19, [sp, #0x140]
0000000000133d18	stp	x29, x30, [sp, #0x150]
0000000000133d1c	add	x29, sp, #0x150
0000000000133d20	mov	x20, x1
0000000000133d24	mov	x19, x8
0000000000133d28	add	x21, sp, #0x8
0000000000133d2c	add	x0, sp, #0x8
0000000000133d30	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006Ev
0000000000133d34	ldp	x22, x20, [x20]
0000000000133d38	cmp	x22, x20
0000000000133d3c	b.eq	0x133d7c
0000000000133d40	ldp	x23, x24, [x22]
0000000000133d44	cmp	x23, x24
0000000000133d48	b.eq	0x133d74
0000000000133d4c	ldrb	w8, [x23, #0x17]
0000000000133d50	sxtb	w9, w8
0000000000133d54	ldp	x10, x11, [x23]
0000000000133d58	cmp	w9, #0x0
0000000000133d5c	csel	x1, x10, x23, lt
0000000000133d60	csel	x2, x11, x8, lt
0000000000133d64	add	x0, sp, #0x8
0000000000133d68	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000133d6c	add	x23, x23, #0x20
0000000000133d70	b	0x133d44
0000000000133d74	add	x22, x22, #0x18
0000000000133d78	b	0x133d38
0000000000133d7c	add	x20, x21, #0x8
0000000000133d80	mov	x8, x19
0000000000133d84	mov	x0, x20
0000000000133d88	bl	__ZNKSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEE3strEv
0000000000133d8c	adrp	x19, 2213 ; 0x9d8000
0000000000133d90	add	x19, x19, #0x6c8
0000000000133d94	ldr	x8, [x19]
0000000000133d98	str	x8, [sp, #0x8]
0000000000133d9c	ldr	x9, [x19, #0x18]
0000000000133da0	ldur	x8, [x8, #-0x18]
0000000000133da4	add	x21, sp, #0x8
0000000000133da8	str	x9, [x21, x8]
0000000000133dac	adrp	x8, 2213 ; 0x9d8000
0000000000133db0	add	x8, x8, #0x750
0000000000133db4	add	x8, x8, #0x10
0000000000133db8	str	x8, [sp, #0x10]
0000000000133dbc	ldrsb	w8, [sp, #0x67]
0000000000133dc0	tbz	w8, #0x1f, 0x133dcc
0000000000133dc4	ldr	x0, [sp, #0x50]
0000000000133dc8	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000133dcc	mov	x0, x20
0000000000133dd0	bl	0x88904c ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEED2Ev
0000000000133dd4	add	x1, x19, #0x8
0000000000133dd8	add	x0, sp, #0x8
0000000000133ddc	bl	0x888f44 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEED2Ev
0000000000133de0	add	x0, x21, #0x70
0000000000133de4	bl	0x8891c0 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
0000000000133de8	ldp	x29, x30, [sp, #0x150]
0000000000133dec	ldp	x20, x19, [sp, #0x140]
0000000000133df0	ldp	x22, x21, [sp, #0x130]
0000000000133df4	ldp	x24, x23, [sp, #0x120]
0000000000133df8	ldp	x28, x27, [sp, #0x110]
0000000000133dfc	add	sp, sp, #0x160
0000000000133e00	ret
0000000000133e04	b	0x133e08
0000000000133e08	mov	x19, x0
0000000000133e0c	add	x0, sp, #0x8
0000000000133e10	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEED1Ev
0000000000133e14	mov	x0, x19
0000000000133e18	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cceGroup::IsPeriodSeperatorRequired(unsigned long) const`

- **符号原名**：`__ZNK8cceGroup25IsPeriodSeperatorRequiredEm`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：59 行

```asm
0000000000133508	cbz	x1, 0x133584
000000000013350c	sub	sp, sp, #0x40
0000000000133510	stp	x22, x21, [sp, #0x10]
0000000000133514	stp	x20, x19, [sp, #0x20]
0000000000133518	stp	x29, x30, [sp, #0x30]
000000000013351c	add	x29, sp, #0x30
0000000000133520	mov	x21, x1
0000000000133524	mov	x19, x0
0000000000133528	str	x1, [sp, #0x8]
000000000013352c	ldr	x0, [x0, #0x68]
0000000000133530	ldr	x8, [x0]
0000000000133534	ldr	x8, [x8, #0x40]
0000000000133538	add	x1, sp, #0x8
000000000013353c	blr	x8
0000000000133540	mov	x20, x0
0000000000133544	sub	x8, x21, #0x1
0000000000133548	str	x8, [sp, #0x8]
000000000013354c	ldr	x0, [x19, #0x68]
0000000000133550	ldr	x8, [x0]
0000000000133554	ldr	x8, [x8, #0x40]
0000000000133558	add	x1, sp, #0x8
000000000013355c	blr	x8
0000000000133560	mov	x19, x0
0000000000133564	ldr	x8, [x20]
0000000000133568	ldr	x8, [x8, #0x10]
000000000013356c	mov	x0, x20
0000000000133570	blr	x8
0000000000133574	cmp	w0, #0x8, lsl #12
0000000000133578	b.ne	0x13358c
000000000013357c	mov	w20, #0x1
0000000000133580	b	0x1335a4
0000000000133584	mov	w0, #0x0
0000000000133588	ret
000000000013358c	ldr	x8, [x20]
0000000000133590	ldr	x8, [x8, #0x10]
0000000000133594	mov	x0, x20
0000000000133598	blr	x8
000000000013359c	cmp	w0, #0x20, lsl #12
00000000001335a0	cset	w20, eq
00000000001335a4	ldr	x8, [x19]
00000000001335a8	ldr	x8, [x8, #0x10]
00000000001335ac	mov	x0, x19
00000000001335b0	blr	x8
00000000001335b4	cmp	w0, #0x8, lsl #12
00000000001335b8	b.ne	0x1335c4
00000000001335bc	mov	w8, #0x1
00000000001335c0	b	0x1335dc
00000000001335c4	ldr	x8, [x19]
00000000001335c8	ldr	x8, [x8, #0x10]
00000000001335cc	mov	x0, x19
00000000001335d0	blr	x8
00000000001335d4	cmp	w0, #0x20, lsl #12
00000000001335d8	cset	w8, eq
00000000001335dc	and	w0, w20, w8
00000000001335e0	ldp	x29, x30, [sp, #0x30]
00000000001335e4	ldp	x20, x19, [sp, #0x20]
00000000001335e8	ldp	x22, x21, [sp, #0x10]
00000000001335ec	add	sp, sp, #0x40
00000000001335f0	ret
```

### `cceGroup::HELMStringItem* std::__1::__uninitialized_allocator_copy_impl[abi:ue170006]<std::__1::allocator<cceGroup::HELMStringItem>, cceGroup::HELMStringItem*, cceGroup::HELMStringItem*, cceGroup::HELMStringItem*>(std::__1::allocator<cceGroup::HELMStringItem>&, cceGroup::HELMStringItem*, cceGroup::HELMStringItem*, cceGroup::HELMStringItem*)`

- **符号原名**：`__ZNSt3__135__uninitialized_allocator_copy_implB8ue170006INS_9allocatorIN8cceGroup14HELMStringItemEEEPS3_S5_S5_EET2_RT_T0_T1_S6_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：50 行

```asm
0000000000134860	sub	sp, sp, #0x60
0000000000134864	stp	x22, x21, [sp, #0x30]
0000000000134868	stp	x20, x19, [sp, #0x40]
000000000013486c	stp	x29, x30, [sp, #0x50]
0000000000134870	add	x29, sp, #0x50
0000000000134874	mov	x19, x3
0000000000134878	stp	x3, x3, [sp, #0x20]
000000000013487c	add	x8, sp, #0x20
0000000000134880	stp	x0, x8, [sp]
0000000000134884	add	x8, sp, #0x28
0000000000134888	str	x8, [sp, #0x10]
000000000013488c	strb	wzr, [sp, #0x18]
0000000000134890	cmp	x1, x2
0000000000134894	b.eq	0x1348ec
0000000000134898	mov	x20, x2
000000000013489c	mov	x21, x1
00000000001348a0	ldrsb	w8, [x21, #0x17]
00000000001348a4	tbnz	w8, #0x1f, 0x1348c0
00000000001348a8	ldr	q0, [x21]
00000000001348ac	ldr	x8, [x21, #0x10]
00000000001348b0	str	x8, [x19, #0x10]
00000000001348b4	str	q0, [x19]
00000000001348b8	mov	x8, x19
00000000001348bc	b	0x1348d0
00000000001348c0	ldp	x1, x2, [x21]
00000000001348c4	mov	x0, x19
00000000001348c8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000001348cc	ldr	x8, [sp, #0x28]
00000000001348d0	ldr	x9, [x21, #0x18]
00000000001348d4	str	x9, [x19, #0x18]
00000000001348d8	add	x21, x21, #0x20
00000000001348dc	add	x19, x8, #0x20
00000000001348e0	str	x19, [sp, #0x28]
00000000001348e4	cmp	x21, x20
00000000001348e8	b.ne	0x1348a0
00000000001348ec	mov	w8, #0x1
00000000001348f0	strb	w8, [sp, #0x18]
00000000001348f4	mov	x0, sp
00000000001348f8	bl	__ZNSt3__128__exception_guard_exceptionsINS_29_AllocatorDestroyRangeReverseINS_9allocatorIN8cceGroup14HELMStringItemEEEPS4_EEED2B8ue170006Ev
00000000001348fc	mov	x0, x19
0000000000134900	ldp	x29, x30, [sp, #0x50]
0000000000134904	ldp	x20, x19, [sp, #0x40]
0000000000134908	ldp	x22, x21, [sp, #0x30]
000000000013490c	add	sp, sp, #0x60
0000000000134910	ret
0000000000134914	mov	x19, x0
0000000000134918	mov	x0, sp
000000000013491c	bl	__ZNSt3__128__exception_guard_exceptionsINS_29_AllocatorDestroyRangeReverseINS_9allocatorIN8cceGroup14HELMStringItemEEEPS4_EEED2B8ue170006Ev
0000000000134920	mov	x0, x19
0000000000134924	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cceGroup::HELMStringItem* std::__1::__uninitialized_allocator_copy_impl[abi:ue170006]<std::__1::allocator<cceGroup::HELMStringItem>, cceGroup::HELMStringItem const*, cceGroup::HELMStringItem const*, cceGroup::HELMStringItem*>(std::__1::allocator<cceGroup::HELMStringItem>&, cceGroup::HELMStringItem const*, cceGroup::HELMStringItem const*, cceGroup::HELMStringItem*)`

- **符号原名**：`__ZNSt3__135__uninitialized_allocator_copy_implB8ue170006INS_9allocatorIN8cceGroup14HELMStringItemEEEPKS3_S6_PS3_EET2_RT_T0_T1_S8_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：50 行

```asm
0000000000134c18	sub	sp, sp, #0x60
0000000000134c1c	stp	x22, x21, [sp, #0x30]
0000000000134c20	stp	x20, x19, [sp, #0x40]
0000000000134c24	stp	x29, x30, [sp, #0x50]
0000000000134c28	add	x29, sp, #0x50
0000000000134c2c	mov	x19, x3
0000000000134c30	stp	x3, x3, [sp, #0x20]
0000000000134c34	add	x8, sp, #0x20
0000000000134c38	stp	x0, x8, [sp]
0000000000134c3c	add	x8, sp, #0x28
0000000000134c40	str	x8, [sp, #0x10]
0000000000134c44	strb	wzr, [sp, #0x18]
0000000000134c48	cmp	x1, x2
0000000000134c4c	b.eq	0x134ca4
0000000000134c50	mov	x20, x2
0000000000134c54	mov	x21, x1
0000000000134c58	ldrsb	w8, [x21, #0x17]
0000000000134c5c	tbnz	w8, #0x1f, 0x134c78
0000000000134c60	ldr	q0, [x21]
0000000000134c64	ldr	x8, [x21, #0x10]
0000000000134c68	str	x8, [x19, #0x10]
0000000000134c6c	str	q0, [x19]
0000000000134c70	mov	x8, x19
0000000000134c74	b	0x134c88
0000000000134c78	ldp	x1, x2, [x21]
0000000000134c7c	mov	x0, x19
0000000000134c80	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
0000000000134c84	ldr	x8, [sp, #0x28]
0000000000134c88	ldr	x9, [x21, #0x18]
0000000000134c8c	str	x9, [x19, #0x18]
0000000000134c90	add	x21, x21, #0x20
0000000000134c94	add	x19, x8, #0x20
0000000000134c98	str	x19, [sp, #0x28]
0000000000134c9c	cmp	x21, x20
0000000000134ca0	b.ne	0x134c58
0000000000134ca4	mov	w8, #0x1
0000000000134ca8	strb	w8, [sp, #0x18]
0000000000134cac	mov	x0, sp
0000000000134cb0	bl	__ZNSt3__128__exception_guard_exceptionsINS_29_AllocatorDestroyRangeReverseINS_9allocatorIN8cceGroup14HELMStringItemEEEPS4_EEED2B8ue170006Ev
0000000000134cb4	mov	x0, x19
0000000000134cb8	ldp	x29, x30, [sp, #0x50]
0000000000134cbc	ldp	x20, x19, [sp, #0x40]
0000000000134cc0	ldp	x22, x21, [sp, #0x30]
0000000000134cc4	add	sp, sp, #0x60
0000000000134cc8	ret
0000000000134ccc	mov	x19, x0
0000000000134cd0	mov	x0, sp
0000000000134cd4	bl	__ZNSt3__128__exception_guard_exceptionsINS_29_AllocatorDestroyRangeReverseINS_9allocatorIN8cceGroup14HELMStringItemEEEPS4_EEED2B8ue170006Ev
0000000000134cd8	mov	x0, x19
0000000000134cdc	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `cceGroup::GenerateRepeatCounts(std::__1::basic_ostringstream<char, std::__1::char_traits<char>, std::__1::allocator<char>>&) const`

- **符号原名**：`__ZNK8cceGroup20GenerateRepeatCountsERNSt3__119basic_ostringstreamIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：40 行

```asm
0000000000133260	stp	x20, x19, [sp, #-0x20]!
0000000000133264	stp	x29, x30, [sp, #0x10]
0000000000133268	add	x29, sp, #0x10
000000000013326c	mov	x19, x0
0000000000133270	ldp	w8, w9, [x0, #0x78]
0000000000133274	cmp	w9, w8
0000000000133278	b.le	0x1332b4
000000000013327c	adrp	x8, 2018 ; 0x915000
0000000000133280	add	x8, x8, #0x4b1 ; literal pool for: "'"
0000000000133284	mov	x0, x1
0000000000133288	mov	x1, x8
000000000013328c	mov	w2, #0x1
0000000000133290	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000133294	ldr	w1, [x19, #0x78]
0000000000133298	bl	0x888f80 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEi
000000000013329c	adrp	x1, 2021 ; 0x918000
00000000001332a0	add	x1, x1, #0xe77 ; literal pool for: "-"
00000000001332a4	mov	w2, #0x1
00000000001332a8	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001332ac	ldr	w1, [x19, #0x7c]
00000000001332b0	b	0x1332d8
00000000001332b4	cmp	w8, #0x2
00000000001332b8	b.lt	0x1332f4
00000000001332bc	adrp	x8, 2018 ; 0x915000
00000000001332c0	add	x8, x8, #0x4b1 ; literal pool for: "'"
00000000001332c4	mov	x0, x1
00000000001332c8	mov	x1, x8
00000000001332cc	mov	w2, #0x1
00000000001332d0	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001332d4	ldr	w1, [x19, #0x78]
00000000001332d8	bl	0x888f80 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEi
00000000001332dc	adrp	x1, 2018 ; 0x915000
00000000001332e0	add	x1, x1, #0x4b1 ; literal pool for: "'"
00000000001332e4	mov	w2, #0x1
00000000001332e8	ldp	x29, x30, [sp, #0x10]
00000000001332ec	ldp	x20, x19, [sp], #0x20
00000000001332f0	b	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000001332f4	ldp	x29, x30, [sp, #0x10]
00000000001332f8	ldp	x20, x19, [sp], #0x20
00000000001332fc	ret
```

### `cceGroup::GenerateFASTAString(std::__1::basic_ostringstream<char, std::__1::char_traits<char>, std::__1::allocator<char>>&) const`

- **符号原名**：`__ZNK8cceGroup19GenerateFASTAStringERNSt3__119basic_ostringstreamIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：35 行

```asm
0000000000133e1c	sub	sp, sp, #0x40
0000000000133e20	stp	x22, x21, [sp, #0x10]
0000000000133e24	stp	x20, x19, [sp, #0x20]
0000000000133e28	stp	x29, x30, [sp, #0x30]
0000000000133e2c	add	x29, sp, #0x30
0000000000133e30	mov	x19, x1
0000000000133e34	mov	x20, x0
0000000000133e38	ldr	x0, [x0, #0x68]
0000000000133e3c	ldr	x8, [x0]
0000000000133e40	ldr	x8, [x8, #0x10]
0000000000133e44	blr	x8
0000000000133e48	cbz	x0, 0x133e94
0000000000133e4c	mov	x21, #0x0
0000000000133e50	str	x21, [sp, #0x8]
0000000000133e54	ldr	x0, [x20, #0x68]
0000000000133e58	ldr	x8, [x0]
0000000000133e5c	ldr	x8, [x8, #0x40]
0000000000133e60	add	x1, sp, #0x8
0000000000133e64	blr	x8
0000000000133e68	ldr	x8, [x0]
0000000000133e6c	ldr	x8, [x8, #0x48]
0000000000133e70	mov	x1, x19
0000000000133e74	blr	x8
0000000000133e78	add	x21, x21, #0x1
0000000000133e7c	ldr	x0, [x20, #0x68]
0000000000133e80	ldr	x8, [x0]
0000000000133e84	ldr	x8, [x8, #0x10]
0000000000133e88	blr	x8
0000000000133e8c	cmp	x21, x0
0000000000133e90	b.lo	0x133e50
0000000000133e94	ldp	x29, x30, [sp, #0x30]
0000000000133e98	ldp	x20, x19, [sp, #0x20]
0000000000133e9c	ldp	x22, x21, [sp, #0x10]
0000000000133ea0	add	sp, sp, #0x40
0000000000133ea4	ret
```

### `cceGroup::SetInlineAnnotation(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)`

- **符号原名**：`__ZN8cceGroup19SetInlineAnnotationERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：35 行

```asm
0000000000133ecc	sub	sp, sp, #0x40
0000000000133ed0	stp	x22, x21, [sp, #0x10]
0000000000133ed4	stp	x20, x19, [sp, #0x20]
0000000000133ed8	stp	x29, x30, [sp, #0x30]
0000000000133edc	add	x29, sp, #0x30
0000000000133ee0	mov	x19, x1
0000000000133ee4	mov	x20, x0
0000000000133ee8	ldr	x0, [x0, #0x68]
0000000000133eec	ldr	x8, [x0]
0000000000133ef0	ldr	x8, [x8, #0x10]
0000000000133ef4	blr	x8
0000000000133ef8	cbz	x0, 0x133f44
0000000000133efc	mov	x21, #0x0
0000000000133f00	str	x21, [sp, #0x8]
0000000000133f04	ldr	x0, [x20, #0x68]
0000000000133f08	ldr	x8, [x0]
0000000000133f0c	ldr	x8, [x8, #0x40]
0000000000133f10	add	x1, sp, #0x8
0000000000133f14	blr	x8
0000000000133f18	ldr	x8, [x0]
0000000000133f1c	ldr	x8, [x8, #0x38]
0000000000133f20	mov	x1, x19
0000000000133f24	blr	x8
0000000000133f28	add	x21, x21, #0x1
0000000000133f2c	ldr	x0, [x20, #0x68]
0000000000133f30	ldr	x8, [x0]
0000000000133f34	ldr	x8, [x8, #0x10]
0000000000133f38	blr	x8
0000000000133f3c	cmp	x21, x0
0000000000133f40	b.lo	0x133f00
0000000000133f44	ldp	x29, x30, [sp, #0x30]
0000000000133f48	ldp	x20, x19, [sp, #0x20]
0000000000133f4c	ldp	x22, x21, [sp, #0x10]
0000000000133f50	add	sp, sp, #0x40
0000000000133f54	ret
```

### `cceGroup::SetChildDepths()`

- **符号原名**：`__ZN8cceGroup14SetChildDepthsEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：33 行

```asm
0000000000133364	sub	sp, sp, #0x40
0000000000133368	stp	x22, x21, [sp, #0x10]
000000000013336c	stp	x20, x19, [sp, #0x20]
0000000000133370	stp	x29, x30, [sp, #0x30]
0000000000133374	add	x29, sp, #0x30
0000000000133378	mov	x19, x0
000000000013337c	ldr	x0, [x0, #0x68]
0000000000133380	ldr	x8, [x0]
0000000000133384	ldr	x8, [x8, #0x10]
0000000000133388	blr	x8
000000000013338c	cbz	x0, 0x1333d4
0000000000133390	mov	x20, x0
0000000000133394	mov	x21, #0x0
0000000000133398	ldr	x8, [x19, #0x60]
000000000013339c	add	x22, x8, #0x1
00000000001333a0	str	x21, [sp, #0x8]
00000000001333a4	ldr	x0, [x19, #0x68]
00000000001333a8	ldr	x8, [x0]
00000000001333ac	ldr	x8, [x8, #0x40]
00000000001333b0	add	x1, sp, #0x8
00000000001333b4	blr	x8
00000000001333b8	str	x22, [x0, #0x60]
00000000001333bc	ldr	x8, [x0]
00000000001333c0	ldr	x8, [x8, #0x50]
00000000001333c4	blr	x8
00000000001333c8	add	x21, x21, #0x1
00000000001333cc	cmp	x20, x21
00000000001333d0	b.ne	0x1333a0
00000000001333d4	ldp	x29, x30, [sp, #0x30]
00000000001333d8	ldp	x20, x19, [sp, #0x20]
00000000001333dc	ldp	x22, x21, [sp, #0x10]
00000000001333e0	add	sp, sp, #0x40
00000000001333e4	ret
```

### `cceGroup::~cceGroup()`

- **符号原名**：`__ZN8cceGroupD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：25 行

```asm
00000000000f5740	stp	x20, x19, [sp, #-0x20]!
00000000000f5744	stp	x29, x30, [sp, #0x10]
00000000000f5748	add	x29, sp, #0x10
00000000000f574c	mov	x19, x0
00000000000f5750	adrp	x8, 2251 ; 0x9c0000
00000000000f5754	add	x8, x8, #0xee0
00000000000f5758	add	x8, x8, #0x10
00000000000f575c	str	x8, [x0]
00000000000f5760	ldr	x0, [x0, #0x68]
00000000000f5764	cbz	x0, 0xf5774
00000000000f5768	ldr	x8, [x0]
00000000000f576c	ldr	x8, [x8, #0x8]
00000000000f5770	blr	x8
00000000000f5774	ldr	x0, [x19, #0x70]
00000000000f5778	cbz	x0, 0xf5788
00000000000f577c	ldr	x8, [x0]
00000000000f5780	ldr	x8, [x8, #0x8]
00000000000f5784	blr	x8
00000000000f5788	add	x0, x19, #0x80
00000000000f578c	ldr	x1, [x19, #0x88]
00000000000f5790	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_EENS_19__map_value_compareIS7_S8_25CaseInsensitiveComparatorLb1EEENS5_IS8_EEE7destroyEPNS_11__tree_nodeIS8_PvEE
00000000000f5794	mov	x0, x19
00000000000f5798	ldp	x29, x30, [sp, #0x10]
00000000000f579c	ldp	x20, x19, [sp], #0x20
00000000000f57a0	b	__ZN7cceNodeD2Ev
```

### `cceGroup::ProcessRepeatCountsForNaturalAnalog(std::__1::basic_ostringstream<char, std::__1::char_traits<char>, std::__1::allocator<char>>&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&) const`

- **符号原名**：`__ZNK8cceGroup35ProcessRepeatCountsForNaturalAnalogERNSt3__119basic_ostringstreamIcNS0_11char_traitsIcEENS0_9allocatorIcEEEERKNS0_12basic_stringIcS3_S5_EE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：25 行

```asm
0000000000133300	stp	x22, x21, [sp, #-0x30]!
0000000000133304	stp	x20, x19, [sp, #0x10]
0000000000133308	stp	x29, x30, [sp, #0x20]
000000000013330c	add	x29, sp, #0x20
0000000000133310	ldr	w8, [x0, #0x78]
0000000000133314	cmp	w8, #0x2
0000000000133318	b.lt	0x133354
000000000013331c	mov	x19, x2
0000000000133320	mov	x20, x1
0000000000133324	add	w21, w8, #0x1
0000000000133328	ldrb	w8, [x19, #0x17]
000000000013332c	sxtb	w9, w8
0000000000133330	ldp	x10, x11, [x19]
0000000000133334	cmp	w9, #0x0
0000000000133338	csel	x1, x10, x19, lt
000000000013333c	csel	x2, x11, x8, lt
0000000000133340	mov	x0, x20
0000000000133344	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
0000000000133348	sub	w21, w21, #0x1
000000000013334c	cmp	w21, #0x2
0000000000133350	b.hi	0x133328
0000000000133354	ldp	x29, x30, [sp, #0x20]
0000000000133358	ldp	x20, x19, [sp, #0x10]
000000000013335c	ldp	x22, x21, [sp], #0x30
0000000000133360	ret
```

### `cceGroup::FindNodePtr(unsigned long) const`

- **符号原名**：`__ZNK8cceGroup11FindNodePtrEm`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：24 行

```asm
00000000001333e8	sub	sp, sp, #0x30
00000000001333ec	stp	x20, x19, [sp, #0x10]
00000000001333f0	stp	x29, x30, [sp, #0x20]
00000000001333f4	add	x29, sp, #0x20
00000000001333f8	mov	x20, x1
00000000001333fc	mov	x19, x0
0000000000133400	ldr	x0, [x0, #0x68]
0000000000133404	ldr	x8, [x0]
0000000000133408	ldr	x8, [x8, #0x10]
000000000013340c	blr	x8
0000000000133410	cmp	x0, x20
0000000000133414	b.ls	0x133434
0000000000133418	str	x20, [sp, #0x8]
000000000013341c	ldr	x0, [x19, #0x68]
0000000000133420	ldr	x8, [x0]
0000000000133424	ldr	x8, [x8, #0x40]
0000000000133428	add	x1, sp, #0x8
000000000013342c	blr	x8
0000000000133430	b	0x133438
0000000000133434	mov	x0, #0x0
0000000000133438	ldp	x29, x30, [sp, #0x20]
000000000013343c	ldp	x20, x19, [sp, #0x10]
0000000000133440	add	sp, sp, #0x30
0000000000133444	ret
```

### `cceGroup::FindNodePtr(unsigned long)`

- **符号原名**：`__ZN8cceGroup11FindNodePtrEm`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：24 行

```asm
0000000000133448	sub	sp, sp, #0x30
000000000013344c	stp	x20, x19, [sp, #0x10]
0000000000133450	stp	x29, x30, [sp, #0x20]
0000000000133454	add	x29, sp, #0x20
0000000000133458	mov	x20, x1
000000000013345c	mov	x19, x0
0000000000133460	ldr	x0, [x0, #0x68]
0000000000133464	ldr	x8, [x0]
0000000000133468	ldr	x8, [x8, #0x10]
000000000013346c	blr	x8
0000000000133470	cmp	x0, x20
0000000000133474	b.ls	0x133494
0000000000133478	str	x20, [sp, #0x8]
000000000013347c	ldr	x0, [x19, #0x68]
0000000000133480	ldr	x8, [x0]
0000000000133484	ldr	x8, [x8, #0x40]
0000000000133488	add	x1, sp, #0x8
000000000013348c	blr	x8
0000000000133490	b	0x133498
0000000000133494	mov	x0, #0x0
0000000000133498	ldp	x29, x30, [sp, #0x20]
000000000013349c	ldp	x20, x19, [sp, #0x10]
00000000001334a0	add	sp, sp, #0x30
00000000001334a4	ret
```

### `cceGroup::FindNode(unsigned long) const`

- **符号原名**：`__ZNK8cceGroup8FindNodeEm`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：12 行

```asm
00000000001334a8	sub	sp, sp, #0x20
00000000001334ac	stp	x29, x30, [sp, #0x10]
00000000001334b0	add	x29, sp, #0x10
00000000001334b4	str	x1, [sp, #0x8]
00000000001334b8	ldr	x0, [x0, #0x68]
00000000001334bc	ldr	x8, [x0]
00000000001334c0	ldr	x8, [x8, #0x20]
00000000001334c4	add	x1, sp, #0x8
00000000001334c8	blr	x8
00000000001334cc	ldp	x29, x30, [sp, #0x10]
00000000001334d0	add	sp, sp, #0x20
00000000001334d4	ret
```

### `cceGroup::FindNode(unsigned long)`

- **符号原名**：`__ZN8cceGroup8FindNodeEm`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：12 行

```asm
00000000001334d8	sub	sp, sp, #0x20
00000000001334dc	stp	x29, x30, [sp, #0x10]
00000000001334e0	add	x29, sp, #0x10
00000000001334e4	str	x1, [sp, #0x8]
00000000001334e8	ldr	x0, [x0, #0x68]
00000000001334ec	ldr	x8, [x0]
00000000001334f0	ldr	x8, [x8, #0x20]
00000000001334f4	add	x1, sp, #0x8
00000000001334f8	blr	x8
00000000001334fc	ldp	x29, x30, [sp, #0x10]
0000000000133500	add	sp, sp, #0x20
0000000000133504	ret
```

### `cceGroup::SetExtendedAnnotations(std::__1::map<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, CaseInsensitiveComparator, std::__1::allocator<std::__1::pair<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>>> const&)`

- **符号原名**：`__ZN8cceGroup22SetExtendedAnnotationsERKNSt3__13mapINS0_12basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES7_25CaseInsensitiveComparatorNS5_INS0_4pairIKS7_S7_EEEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：7 行

```asm
0000000000133eb0	add	x0, x0, #0x80
0000000000133eb4	cmp	x0, x1
0000000000133eb8	b.eq	0x133ec8
0000000000133ebc	mov	x2, x1
0000000000133ec0	ldr	x1, [x2], #0x8
0000000000133ec4	b	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEES7_EENS_19__map_value_compareIS7_S8_25CaseInsensitiveComparatorLb1EEENS5_IS8_EEE14__assign_multiINS_21__tree_const_iteratorIS8_PNS_11__tree_nodeIS8_PvEElEEEEvT_SL_
0000000000133ec8	ret
```

### `cceGroup::~cceGroup()`

- **符号原名**：`__ZN8cceGroupD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
0000000000133f5c	stp	x29, x30, [sp, #-0x10]!
0000000000133f60	mov	x29, sp
0000000000133f64	bl	__ZN8cceGroupD2Ev
0000000000133f68	ldp	x29, x30, [sp], #0x10
0000000000133f6c	b	0x889280 ; symbol stub for: __ZdlPv
```

