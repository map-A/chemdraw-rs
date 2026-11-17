# 类反汇编规范：`lcfsSearch`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：22

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `lcfsSearch::Cleanup()` | 10 | Medium |
| `lcfsSearch::isReadOnly() const` | 2 | Trivial/Inline |
| `lcfsSearch::atomCountLimit()` | 2 | Trivial/Inline |
| `lcfsSearch::lcfsSearch(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, bool, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, bool, bool)` | 130 | Complex |
| `lcfsSearch::lcfsSearch(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, bool, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, bool, bool)` | 1 | Trivial/Inline |
| `lcfsSearch::~lcfsSearch()` | 16 | Medium |
| `lcfsSearch::~lcfsSearch()` | 1 | Trivial/Inline |
| `lcfsSearch::SearchNonStructure(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, int, std::__1::vector<lsqlNonStructureHit, std::__1::allocator<lsqlNonStructureHit>>&, csTimeout*, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>*)` | 36 | Complex |
| `lcfsSearch::RankHits(std::__1::vector<boost::shared_ptr<lcfsHitSummary>, std::__1::allocator<boost::shared_ptr<lcfsHitSummary>>>&, lcfsRankingMethod)` | 95 | Complex |
| `lcfsSearch::GetCandidateReactions(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, lcfsRankingMethod, lcfsSearch::genericLabelPolicy)` | 297 | Complex |
| `lcfsSearch::GetCandidateReactions(ccMoleculeOrReaction const&, std::__1::vector<ccBond const*, std::__1::allocator<ccBond const*>>&, lcfsHitSet&, lcfsRankingMethod, lcfsSearch::genericLabelPolicy, csTimeout*, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>*)` | 299 | Complex |
| `lcfsSearch::GetCandidateReactions(ccMoleculeOrReaction const&, std::__1::vector<int, std::__1::allocator<int>> const&, lcfsHitSet&, lcfsRankingMethod, lcfsSearch::genericLabelPolicy, csTimeout*, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>*)` | 187 | Complex |
| `lcfsSearch::RunSearch(ccMoleculeOrReaction const&, std::__1::vector<int, std::__1::allocator<int>> const&, lcfsHitSet&, lcfsRankingMethod, lcfsSearch::genericLabelPolicy, csTimeout*, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>*)` | 263 | Complex |
| `lcfsSearch::Search(int, std::__1::vector<boost::shared_ptr<lmsStructureHit>, std::__1::allocator<boost::shared_ptr<lmsStructureHit>>>&, std::__1::vector<lsqlNonStructureHit, std::__1::allocator<lsqlNonStructureHit>>&, csTimeout*, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>*)` | 64 | Complex |
| `lcfsSearch::getAllReactions(std::__1::vector<boost::shared_ptr<lmsStructureHit>, std::__1::allocator<boost::shared_ptr<lmsStructureHit>>>&, std::__1::vector<lsqlNonStructureHit, std::__1::allocator<lsqlNonStructureHit>>&, csTimeout*, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>*)` | 134 | Complex |
| `lcfsSearch::getAllIDs(std::__1::vector<int, std::__1::allocator<int>>&) const` | 2 | Trivial/Inline |
| `lcfsSearch::ScreenRxnsAgainstUserProduct(ccMoleculeOrReaction const&, std::__1::vector<int, std::__1::allocator<int>>&)` | 51 | Complex |
| `lcfsSearch::FilterHitsByABAS(ccMoleculeOrReaction const&, std::__1::vector<int, std::__1::allocator<int>> const&, std::__1::vector<int, std::__1::allocator<int>>&, std::__1::vector<boost::shared_ptr<lcfsHitSummary>, std::__1::allocator<boost::shared_ptr<lcfsHitSummary>>>&, lcfsSearch::genericLabelPolicy)` | 421 | Complex |
| `lcfsSearch::getAllScreens(std::__1::map<int, std::__1::map<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, csGenericValue, std::__1::less<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>, std::__1::allocator<std::__1::pair<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const, csGenericValue>>>, std::__1::less<int>, std::__1::allocator<std::__1::pair<int const, std::__1::map<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, csGenericValue, std::__1::less<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>, std::__1::allocator<std::__1::pair<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const, csGenericValue>>>>>>&) const` | 2 | Trivial/Inline |
| `lcfsSearch::setScreens(int, std::__1::vector<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, std::__1::allocator<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>> const&)` | 2 | Trivial/Inline |
| `lcfsSearch::parseOutReactionData(ccMoleculeOrReaction&, std::__1::map<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, csGenericValue, std::__1::less<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>, std::__1::allocator<std::__1::pair<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const, csGenericValue>>>&)` | 445 | Complex |
| `lcfsSearch::CFXML_to_hitset(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, lcfsHitSet&)` | 665 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `lcfsSearch::CFXML_to_hitset(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, lcfsHitSet&)`

- **符号原名**：`__ZN10lcfsSearch15CFXML_to_hitsetERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEER10lcfsHitSet`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：665 行

```asm
00000000000cf870	stp	d9, d8, [sp, #-0x70]!
00000000000cf874	stp	x28, x27, [sp, #0x10]
00000000000cf878	stp	x26, x25, [sp, #0x20]
00000000000cf87c	stp	x24, x23, [sp, #0x30]
00000000000cf880	stp	x22, x21, [sp, #0x40]
00000000000cf884	stp	x20, x19, [sp, #0x50]
00000000000cf888	stp	x29, x30, [sp, #0x60]
00000000000cf88c	add	x29, sp, #0x60
00000000000cf890	sub	sp, sp, #0x310
00000000000cf894	mov	x22, x1
00000000000cf898	mov	x20, x0
00000000000cf89c	stp	xzr, xzr, [x29, #-0x98]
00000000000cf8a0	stur	xzr, [x29, #-0x88]
00000000000cf8a4	mov	w0, #0x20
00000000000cf8a8	bl	0x889298 ; symbol stub for: __Znwm
00000000000cf8ac	mov	x21, x0
00000000000cf8b0	mov	w0, #0x60
00000000000cf8b4	bl	0x889298 ; symbol stub for: __Znwm
00000000000cf8b8	str	x0, [x21, #0x8]
00000000000cf8bc	mov	x8, x0
00000000000cf8c0	str	xzr, [x8, #0x38]!
00000000000cf8c4	stp	x8, x8, [x0, #0x40]
00000000000cf8c8	add	x8, x0, #0x50
00000000000cf8cc	stp	x8, x8, [x0, #0x50]
00000000000cf8d0	str	xzr, [x21, #0x18]
00000000000cf8d4	stur	x21, [x29, #-0x80]
00000000000cf8d8	add	x0, sp, #0x1c8
00000000000cf8dc	mov	x1, x20
00000000000cf8e0	mov	w2, #0x8
00000000000cf8e4	bl	__ZNSt3__119basic_istringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006ERKNS_12basic_stringIcS2_S4_EEj
00000000000cf8e8	ldp	x19, x8, [x22]
00000000000cf8ec	cmp	x8, x19
00000000000cf8f0	b.eq	0xcf90c
00000000000cf8f4	sub	x21, x8, #0x10
00000000000cf8f8	sub	x0, x8, #0x8
00000000000cf8fc	bl	__ZN5boost6detail12shared_countD2Ev
00000000000cf900	mov	x8, x21
00000000000cf904	cmp	x21, x19
00000000000cf908	b.ne	0xcf8f4
00000000000cf90c	str	x19, [x22, #0x8]
00000000000cf910	ldrb	w8, [x20, #0x17]
00000000000cf914	sxtb	w9, w8
00000000000cf918	ldr	x10, [x20, #0x8]
00000000000cf91c	cmp	w9, #0x0
00000000000cf920	csel	x8, x10, x8, lt
00000000000cf924	cbz	x8, 0xd00e0
00000000000cf928	add	x0, sp, #0x1c8
00000000000cf92c	sub	x1, x29, #0x98
00000000000cf930	mov	w2, #0x0
00000000000cf934	bl	__ZN5boost13property_tree10xml_parser8read_xmlINS0_11basic_ptreeINSt3__112basic_stringIcNS4_11char_traitsIcEENS4_9allocatorIcEEEESA_NS4_4lessISA_EEEEEEvRNS4_13basic_istreamINT_8key_type10value_typeENS6_ISG_EEEERSF_i
00000000000cf938	stp	xzr, xzr, [sp, #0x1b0]
00000000000cf93c	str	xzr, [sp, #0x1c0]
00000000000cf940	adrp	x1, 2122 ; 0x919000
00000000000cf944	add	x1, x1, #0xf1 ; literal pool for: "cfxml.recordset"
00000000000cf948	add	x19, sp, #0x60
00000000000cf94c	add	x0, sp, #0x60
00000000000cf950	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000000cf954	mov	w8, #0x2e
00000000000cf958	strb	w8, [sp, #0x78]
00000000000cf95c	ldrsb	w8, [sp, #0x77]
00000000000cf960	ldr	x9, [sp, #0x60]
00000000000cf964	cmp	w8, #0x0
00000000000cf968	csel	x8, x9, x19, lt
00000000000cf96c	str	x8, [sp, #0x80]
00000000000cf970	sub	x0, x29, #0x98
00000000000cf974	add	x1, sp, #0x60
00000000000cf978	bl	__ZN5boost13property_tree11basic_ptreeINSt3__112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEES8_NS2_4lessIS8_EEE9get_childERKNS0_11string_pathIS8_NS0_13id_translatorIS8_EEEE
00000000000cf97c	mov	x20, x0
00000000000cf980	str	x22, [sp, #0x40]
00000000000cf984	ldrsb	w8, [sp, #0x77]
00000000000cf988	tbz	w8, #0x1f, 0xcf994
00000000000cf98c	ldr	x0, [sp, #0x60]
00000000000cf990	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000cf994	ldr	x8, [x20, #0x18]
00000000000cf998	ldr	x20, [x8, #0x8]
00000000000cf99c	ldr	x8, [x20, #0x58]
00000000000cf9a0	sub	x9, x8, #0x50
00000000000cf9a4	cmp	x8, #0x0
00000000000cf9a8	csel	x21, xzr, x9, eq
00000000000cf9ac	cmp	x21, x20
00000000000cf9b0	b.eq	0xd00d0
00000000000cf9b4	add	x8, sp, #0x198
00000000000cf9b8	add	x8, x8, #0x8
00000000000cf9bc	str	x8, [sp, #0x38]
00000000000cf9c0	add	x8, sp, #0x50
00000000000cf9c4	add	x8, x8, #0x8
00000000000cf9c8	str	x8, [sp, #0x28]
00000000000cf9cc	add	x8, sp, #0x180
00000000000cf9d0	adrp	x9, 2261 ; 0x9a4000
00000000000cf9d4	ldr	x9, [x9, #0xa08] ; literal pool symbol address: __ZTTNSt3__119basic_istringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEE
00000000000cf9d8	add	x8, x8, #0x8
00000000000cf9dc	str	x8, [sp, #0x30]
00000000000cf9e0	ldr	x10, [x9]
00000000000cf9e4	ldr	x8, [x9, #0x18]
00000000000cf9e8	stp	x8, x10, [sp, #0x18]
00000000000cf9ec	add	x8, sp, #0x60
00000000000cf9f0	add	x9, x8, #0x10
00000000000cf9f4	add	x8, x8, #0x78
00000000000cf9f8	stp	x8, x9, [sp, #0x8]
00000000000cf9fc	mov	w10, #0x6572
00000000000cfa00	movk	w10, #0x6f63, lsl #16
00000000000cfa04	mov	w11, #0x6472
00000000000cfa08	adrp	x8, 2313 ; 0x9d8000
00000000000cfa0c	add	x8, x8, #0x750
00000000000cfa10	add	x8, x8, #0x10
00000000000cfa14	str	x8, [sp]
00000000000cfa18	mov	w22, #0x6966
00000000000cfa1c	movk	w22, #0x6c65, lsl #16
00000000000cfa20	mov	w25, #0x64
00000000000cfa24	mov	w19, #0x616e
00000000000cfa28	movk	w19, #0x656d, lsl #16
00000000000cfa2c	ldrsb	w9, [x21, #0x17]
00000000000cfa30	tbnz	w9, #0x1f, 0xcfa44
00000000000cfa34	mov	x8, x21
00000000000cfa38	cmp	w9, #0x6
00000000000cfa3c	b.eq	0xcfa54
00000000000cfa40	b	0xd00b8
00000000000cfa44	ldr	x8, [x21, #0x8]
00000000000cfa48	cmp	x8, #0x6
00000000000cfa4c	b.ne	0xd00b8
00000000000cfa50	ldr	x8, [x21]
00000000000cfa54	ldr	w9, [x8]
00000000000cfa58	eor	w9, w9, w10
00000000000cfa5c	ldrh	w8, [x8, #0x4]
00000000000cfa60	eor	w8, w8, w11
00000000000cfa64	orr	w8, w9, w8
00000000000cfa68	cbnz	w8, 0xd00b8
00000000000cfa6c	ldr	x8, [sp, #0x38]
00000000000cfa70	stp	xzr, xzr, [x8]
00000000000cfa74	str	x8, [sp, #0x198]
00000000000cfa78	ldr	x8, [x21, #0x30]
00000000000cfa7c	ldr	x24, [x8, #0x8]
00000000000cfa80	ldr	x8, [x24, #0x58]
00000000000cfa84	sub	x9, x8, #0x50
00000000000cfa88	cmp	x8, #0x0
00000000000cfa8c	csel	x27, xzr, x9, eq
00000000000cfa90	cmp	x27, x24
00000000000cfa94	b.eq	0xcff38
00000000000cfa98	str	wzr, [sp, #0x4c]
00000000000cfa9c	movi	d8, #0000000000000000
00000000000cfaa0	ldrsb	w9, [x27, #0x17]
00000000000cfaa4	tbnz	w9, #0x1f, 0xcfab8
00000000000cfaa8	mov	x8, x27
00000000000cfaac	cmp	w9, #0x5
00000000000cfab0	b.eq	0xcfac8
00000000000cfab4	b	0xcfeec
00000000000cfab8	ldr	x8, [x27, #0x8]
00000000000cfabc	cmp	x8, #0x5
00000000000cfac0	b.ne	0xcfeec
00000000000cfac4	ldr	x8, [x27]
00000000000cfac8	ldr	w9, [x8]
00000000000cfacc	eor	w9, w9, w22
00000000000cfad0	ldrb	w8, [x8, #0x4]
00000000000cfad4	eor	w8, w8, w25
00000000000cfad8	orr	w8, w9, w8
00000000000cfadc	cbnz	w8, 0xcfeec
00000000000cfae0	ldrsb	w8, [x27, #0x2f]
00000000000cfae4	tbnz	w8, #0x1f, 0xcfb00
00000000000cfae8	add	x8, x27, #0x18
00000000000cfaec	ldr	q0, [x8]
00000000000cfaf0	str	q0, [sp, #0x60]
00000000000cfaf4	ldr	x8, [x8, #0x10]
00000000000cfaf8	str	x8, [sp, #0x70]
00000000000cfafc	b	0xcfb0c
00000000000cfb00	ldp	x1, x2, [x27, #0x18]
00000000000cfb04	add	x0, sp, #0x60
00000000000cfb08	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000000cfb0c	stp	xzr, xzr, [sp, #0x188]
00000000000cfb10	str	xzr, [sp, #0x180]
00000000000cfb14	ldr	x8, [x27, #0x30]
00000000000cfb18	ldr	x28, [x8, #0x8]
00000000000cfb1c	ldr	x8, [x28, #0x58]
00000000000cfb20	sub	x9, x8, #0x50
00000000000cfb24	cmp	x8, #0x0
00000000000cfb28	csel	x26, xzr, x9, eq
00000000000cfb2c	cmp	x26, x28
00000000000cfb30	b.eq	0xcfe20
00000000000cfb34	ldr	x8, [x26, #0x30]
00000000000cfb38	ldr	x22, [x8, #0x8]
00000000000cfb3c	ldr	x8, [x22, #0x58]
00000000000cfb40	sub	x9, x8, #0x50
00000000000cfb44	cmp	x8, #0x0
00000000000cfb48	csel	x23, xzr, x9, eq
00000000000cfb4c	cmp	x23, x22
00000000000cfb50	b.eq	0xcfb9c
00000000000cfb54	ldrsb	w9, [x23, #0x17]
00000000000cfb58	tbnz	w9, #0x1f, 0xcfb6c
00000000000cfb5c	mov	x8, x23
00000000000cfb60	cmp	w9, #0x4
00000000000cfb64	b.eq	0xcfb7c
00000000000cfb68	b	0xcfb94
00000000000cfb6c	ldr	x8, [x23, #0x8]
00000000000cfb70	cmp	x8, #0x4
00000000000cfb74	b.ne	0xcfb94
00000000000cfb78	ldr	x8, [x23]
00000000000cfb7c	ldr	w8, [x8]
00000000000cfb80	cmp	w8, w19
00000000000cfb84	b.ne	0xcfb94
00000000000cfb88	add	x1, x23, #0x18
00000000000cfb8c	add	x0, sp, #0x180
00000000000cfb90	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000000cfb94	ldr	x8, [x23, #0x58]
00000000000cfb98	b	0xcfb40
00000000000cfb9c	ldr	x8, [x26, #0x58]
00000000000cfba0	sub	x9, x8, #0x50
00000000000cfba4	cmp	x8, #0x0
00000000000cfba8	csel	x26, xzr, x9, eq
00000000000cfbac	cmp	x26, x28
00000000000cfbb0	b.ne	0xcfb34
00000000000cfbb4	ldrsb	w9, [sp, #0x197]
00000000000cfbb8	and	w8, w9, #0xff
00000000000cfbbc	tbnz	w9, #0x1f, 0xcfbf4
00000000000cfbc0	mov	w10, #0x0
00000000000cfbc4	add	x9, sp, #0x180
00000000000cfbc8	sub	w11, w8, #0x8
00000000000cfbcc	cmp	w11, #0x9
00000000000cfbd0	mov	w22, #0x6966
00000000000cfbd4	movk	w22, #0x6c65, lsl #16
00000000000cfbd8	b.hi	0xcfc50
00000000000cfbdc	adrp	x14, 2186 ; 0x959000
00000000000cfbe0	add	x14, x14, #0x9be
00000000000cfbe4	adr	x12, #40
00000000000cfbe8	ldrb	w13, [x14, x11]
00000000000cfbec	add	x12, x12, x13, lsl #2
00000000000cfbf0	br	x12
00000000000cfbf4	ldr	x9, [sp, #0x188]
00000000000cfbf8	cmp	x9, #0x9
00000000000cfbfc	mov	w22, #0x6966
00000000000cfc00	movk	w22, #0x6c65, lsl #16
00000000000cfc04	b.ne	0xcfc70
00000000000cfc08	ldr	x9, [sp, #0x180]
00000000000cfc0c	ldr	x10, [x9]
00000000000cfc10	mov	x11, #0x7453
00000000000cfc14	movk	x11, #0x7572, lsl #16
00000000000cfc18	movk	x11, #0x7463, lsl #32
00000000000cfc1c	movk	x11, #0x7275, lsl #48
00000000000cfc20	eor	x10, x10, x11
00000000000cfc24	ldrb	w9, [x9, #0x8]
00000000000cfc28	mov	w11, #0x65
00000000000cfc2c	eor	x9, x9, x11
00000000000cfc30	orr	x9, x10, x9
00000000000cfc34	cbz	x9, 0xcfc5c
00000000000cfc38	tbnz	w8, #0x7, 0xcfc6c
00000000000cfc3c	cmp	w8, #0x8
00000000000cfc40	b.ne	0xcfe20
00000000000cfc44	mov	w10, #0x0
00000000000cfc48	add	x9, sp, #0x180
00000000000cfc4c	b	0xcfd50
00000000000cfc50	cmp	w8, #0x14
00000000000cfc54	b.eq	0xcfcdc
; ... (truncated 415 instructions)
```

### `lcfsSearch::parseOutReactionData(ccMoleculeOrReaction&, std::__1::map<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, csGenericValue, std::__1::less<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>>, std::__1::allocator<std::__1::pair<std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const, csGenericValue>>>&)`

- **符号原名**：`__ZN10lcfsSearch20parseOutReactionDataER20ccMoleculeOrReactionRNSt3__13mapINS2_12basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEE14csGenericValueNS2_4lessIS9_EENS7_INS2_4pairIKS9_SA_EEEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：445 行

```asm
00000000000cda18	sub	sp, sp, #0x110
00000000000cda1c	stp	x28, x27, [sp, #0xb0]
00000000000cda20	stp	x26, x25, [sp, #0xc0]
00000000000cda24	stp	x24, x23, [sp, #0xd0]
00000000000cda28	stp	x22, x21, [sp, #0xe0]
00000000000cda2c	stp	x20, x19, [sp, #0xf0]
00000000000cda30	stp	x29, x30, [sp, #0x100]
00000000000cda34	add	x29, sp, #0x100
00000000000cda38	mov	x19, x1
00000000000cda3c	mov	x20, x0
00000000000cda40	ldr	x8, [x0]
00000000000cda44	ldr	x8, [x8, #0x20]
00000000000cda48	blr	x8
00000000000cda4c	cbz	w0, 0xcdfcc
00000000000cda50	adrp	x1, 2293 ; 0x9c2000
00000000000cda54	add	x1, x1, #0x98
00000000000cda58	adrp	x2, 2295 ; 0x9c4000
00000000000cda5c	add	x2, x2, #0x78
00000000000cda60	mov	x0, x20
00000000000cda64	mov	x3, #0x0
00000000000cda68	bl	0x889340 ; symbol stub for: ___dynamic_cast
00000000000cda6c	mov	x20, x0
00000000000cda70	add	x8, sp, #0x80
00000000000cda74	bl	__ZNK10ccReaction19GatherFinalProductsEv
00000000000cda78	ldp	x25, x8, [sp, #0x80]
00000000000cda7c	cmp	x25, x8
00000000000cda80	b.eq	0xcdaec
00000000000cda84	mov	w24, #0x0
00000000000cda88	ldr	x21, [x25]
00000000000cda8c	ldr	x8, [x21]
00000000000cda90	ldr	x8, [x8, #0x138]
00000000000cda94	mov	x0, x21
00000000000cda98	blr	x8
00000000000cda9c	mov	x22, x0
00000000000cdaa0	cmp	w0, #0x1
00000000000cdaa4	b.lt	0xcdad8
00000000000cdaa8	mov	w23, #0x0
00000000000cdaac	ldr	x8, [x21]
00000000000cdab0	ldr	x8, [x8, #0x1a8]
00000000000cdab4	mov	x0, x21
00000000000cdab8	mov	x1, x23
00000000000cdabc	blr	x8
00000000000cdac0	ldr	w8, [x0, #0x24]
00000000000cdac4	cmp	w8, #0x2
00000000000cdac8	cinc	w24, w24, eq
00000000000cdacc	add	w23, w23, #0x1
00000000000cdad0	cmp	w22, w23
00000000000cdad4	b.ne	0xcdaac
00000000000cdad8	add	x25, x25, #0x8
00000000000cdadc	ldr	x8, [sp, #0x88]
00000000000cdae0	cmp	x25, x8
00000000000cdae4	b.ne	0xcda88
00000000000cdae8	b	0xcdaf0
00000000000cdaec	mov	w24, #0x0
00000000000cdaf0	mov	w8, #0x3
00000000000cdaf4	str	w8, [sp, #0x40]
00000000000cdaf8	str	xzr, [sp, #0x48]
00000000000cdafc	add	x0, sp, #0x40
00000000000cdb00	bl	__ZN14csGenericValue12PurgeCharBufEv
00000000000cdb04	mov	w8, #0x2
00000000000cdb08	str	w8, [sp, #0x40]
00000000000cdb0c	str	w24, [sp, #0x48]
00000000000cdb10	adrp	x1, 2124 ; 0x919000
00000000000cdb14	add	x1, x1, #0x254 ; literal pool for: "netBondGain"
00000000000cdb18	add	x21, sp, #0x60
00000000000cdb1c	add	x0, sp, #0x60
00000000000cdb20	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000000cdb24	str	x21, [sp, #0x28]
00000000000cdb28	adrp	x2, 2263 ; 0x9a4000
00000000000cdb2c	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000000cdb30	add	x1, sp, #0x60
00000000000cdb34	add	x3, sp, #0x28
00000000000cdb38	mov	x4, sp
00000000000cdb3c	mov	x0, x19
00000000000cdb40	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE14csGenericValueEENS_19__map_value_compareIS7_S9_NS_4lessIS7_EELb1EEENS5_IS9_EEE25__emplace_unique_key_argsIS7_JRKNS_21piecewise_construct_tENS_5tupleIJOS7_EEENSK_IJEEEEEENS_4pairINS_15__tree_iteratorIS9_PNS_11__tree_nodeIS9_PvEElEEbEERKT_DpOT0_
00000000000cdb44	add	x0, x0, #0x38
00000000000cdb48	add	x8, sp, #0x40
00000000000cdb4c	cmp	x8, x0
00000000000cdb50	b.eq	0xcdb5c
00000000000cdb54	add	x1, sp, #0x40
00000000000cdb58	bl	__ZN14csGenericValue4CopyERKS_
00000000000cdb5c	ldrsb	w8, [sp, #0x77]
00000000000cdb60	tbz	w8, #0x1f, 0xcdb6c
00000000000cdb64	ldr	x0, [sp, #0x60]
00000000000cdb68	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000cdb6c	add	x0, sp, #0x40
00000000000cdb70	bl	__ZN14csGenericValue12PurgeCharBufEv
00000000000cdb74	stp	xzr, xzr, [sp, #0x60]
00000000000cdb78	str	xzr, [sp, #0x70]
00000000000cdb7c	stp	xzr, xzr, [sp, #0x40]
00000000000cdb80	str	xzr, [sp, #0x50]
00000000000cdb84	adrp	x1, 2124 ; 0x919000
00000000000cdb88	add	x1, x1, #0x11d ; literal pool for: "reagents"
00000000000cdb8c	add	x0, sp, #0x28
00000000000cdb90	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000000cdb94	add	x1, sp, #0x28
00000000000cdb98	mov	x0, x19
00000000000cdb9c	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE14csGenericValueEENS_19__map_value_compareIS7_S9_NS_4lessIS7_EELb1EEENS5_IS9_EEE4findIS7_EENS_15__tree_iteratorIS9_PNS_11__tree_nodeIS9_PvEElEERKT_
00000000000cdba0	mov	x21, x0
00000000000cdba4	ldrsb	w8, [sp, #0x3f]
00000000000cdba8	tbz	w8, #0x1f, 0xcdbb4
00000000000cdbac	ldr	x0, [sp, #0x28]
00000000000cdbb0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000cdbb4	add	x22, x19, #0x8
00000000000cdbb8	cmp	x22, x21
00000000000cdbbc	b.eq	0xcdc68
00000000000cdbc0	add	x0, x21, #0x38
00000000000cdbc4	add	x8, sp, #0x28
00000000000cdbc8	bl	__ZNK14csGenericValue8asStringEv
00000000000cdbcc	ldrsb	w8, [sp, #0x77]
00000000000cdbd0	tbz	w8, #0x1f, 0xcdbdc
00000000000cdbd4	ldr	x0, [sp, #0x60]
00000000000cdbd8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000cdbdc	ldur	q0, [sp, #0x28]
00000000000cdbe0	str	q0, [sp, #0x60]
00000000000cdbe4	ldr	x8, [sp, #0x38]
00000000000cdbe8	str	x8, [sp, #0x70]
00000000000cdbec	mov	w8, #0x3
00000000000cdbf0	str	w8, [sp]
00000000000cdbf4	str	xzr, [sp, #0x8]
00000000000cdbf8	mov	x0, sp
00000000000cdbfc	add	x1, sp, #0x60
00000000000cdc00	bl	__ZN14csGenericValue11SetAsStringERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000000cdc04	adrp	x1, 2124 ; 0x919000
00000000000cdc08	add	x1, x1, #0x11d ; literal pool for: "reagents"
00000000000cdc0c	add	x21, sp, #0x28
00000000000cdc10	add	x0, sp, #0x28
00000000000cdc14	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000000cdc18	str	x21, [sp, #0x18]
00000000000cdc1c	adrp	x2, 2263 ; 0x9a4000
00000000000cdc20	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000000cdc24	add	x1, sp, #0x28
00000000000cdc28	add	x3, sp, #0x18
00000000000cdc2c	sub	x4, x29, #0x60
00000000000cdc30	mov	x0, x19
00000000000cdc34	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE14csGenericValueEENS_19__map_value_compareIS7_S9_NS_4lessIS7_EELb1EEENS5_IS9_EEE25__emplace_unique_key_argsIS7_JRKNS_21piecewise_construct_tENS_5tupleIJOS7_EEENSK_IJEEEEEENS_4pairINS_15__tree_iteratorIS9_PNS_11__tree_nodeIS9_PvEElEEbEERKT_DpOT0_
00000000000cdc38	add	x0, x0, #0x38
00000000000cdc3c	mov	x8, sp
00000000000cdc40	cmp	x8, x0
00000000000cdc44	b.eq	0xcdc50
00000000000cdc48	mov	x1, sp
00000000000cdc4c	bl	__ZN14csGenericValue4CopyERKS_
00000000000cdc50	ldrsb	w8, [sp, #0x3f]
00000000000cdc54	tbz	w8, #0x1f, 0xcdc60
00000000000cdc58	ldr	x0, [sp, #0x28]
00000000000cdc5c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000cdc60	mov	x0, sp
00000000000cdc64	bl	__ZN14csGenericValue12PurgeCharBufEv
00000000000cdc68	adrp	x1, 2124 ; 0x919000
00000000000cdc6c	add	x1, x1, #0x126 ; literal pool for: "solvents"
00000000000cdc70	add	x0, sp, #0x28
00000000000cdc74	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000000cdc78	add	x1, sp, #0x28
00000000000cdc7c	mov	x0, x19
00000000000cdc80	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE14csGenericValueEENS_19__map_value_compareIS7_S9_NS_4lessIS7_EELb1EEENS5_IS9_EEE4findIS7_EENS_15__tree_iteratorIS9_PNS_11__tree_nodeIS9_PvEElEERKT_
00000000000cdc84	mov	x21, x0
00000000000cdc88	ldrsb	w8, [sp, #0x3f]
00000000000cdc8c	tbz	w8, #0x1f, 0xcdc98
00000000000cdc90	ldr	x0, [sp, #0x28]
00000000000cdc94	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000cdc98	cmp	x22, x21
00000000000cdc9c	b.eq	0xcdd48
00000000000cdca0	add	x0, x21, #0x38
00000000000cdca4	add	x8, sp, #0x28
00000000000cdca8	bl	__ZNK14csGenericValue8asStringEv
00000000000cdcac	ldrsb	w8, [sp, #0x57]
00000000000cdcb0	tbz	w8, #0x1f, 0xcdcbc
00000000000cdcb4	ldr	x0, [sp, #0x40]
00000000000cdcb8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000cdcbc	ldur	q0, [sp, #0x28]
00000000000cdcc0	str	q0, [sp, #0x40]
00000000000cdcc4	ldr	x8, [sp, #0x38]
00000000000cdcc8	str	x8, [sp, #0x50]
00000000000cdccc	mov	w8, #0x3
00000000000cdcd0	str	w8, [sp]
00000000000cdcd4	str	xzr, [sp, #0x8]
00000000000cdcd8	mov	x0, sp
00000000000cdcdc	add	x1, sp, #0x40
00000000000cdce0	bl	__ZN14csGenericValue11SetAsStringERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000000cdce4	adrp	x1, 2124 ; 0x919000
00000000000cdce8	add	x1, x1, #0x126 ; literal pool for: "solvents"
00000000000cdcec	add	x21, sp, #0x28
00000000000cdcf0	add	x0, sp, #0x28
00000000000cdcf4	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000000cdcf8	str	x21, [sp, #0x18]
00000000000cdcfc	adrp	x2, 2263 ; 0x9a4000
00000000000cdd00	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000000cdd04	add	x1, sp, #0x28
00000000000cdd08	add	x3, sp, #0x18
00000000000cdd0c	sub	x4, x29, #0x60
00000000000cdd10	mov	x0, x19
00000000000cdd14	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE14csGenericValueEENS_19__map_value_compareIS7_S9_NS_4lessIS7_EELb1EEENS5_IS9_EEE25__emplace_unique_key_argsIS7_JRKNS_21piecewise_construct_tENS_5tupleIJOS7_EEENSK_IJEEEEEENS_4pairINS_15__tree_iteratorIS9_PNS_11__tree_nodeIS9_PvEElEEbEERKT_DpOT0_
00000000000cdd18	add	x0, x0, #0x38
00000000000cdd1c	mov	x8, sp
00000000000cdd20	cmp	x8, x0
00000000000cdd24	b.eq	0xcdd30
00000000000cdd28	mov	x1, sp
00000000000cdd2c	bl	__ZN14csGenericValue4CopyERKS_
00000000000cdd30	ldrsb	w8, [sp, #0x3f]
00000000000cdd34	tbz	w8, #0x1f, 0xcdd40
00000000000cdd38	ldr	x0, [sp, #0x28]
00000000000cdd3c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000cdd40	mov	x0, sp
00000000000cdd44	bl	__ZN14csGenericValue12PurgeCharBufEv
00000000000cdd48	ldp	x24, x8, [x20, #0xe8]
00000000000cdd4c	cmp	x24, x8
00000000000cdd50	b.eq	0xcdf18
00000000000cdd54	mov	w25, #0x3
00000000000cdd58	adrp	x21, 2124 ; 0x919000
00000000000cdd5c	add	x21, x21, #0x11d ; literal pool for: "reagents"
00000000000cdd60	add	x26, sp, #0x18
00000000000cdd64	mov	x27, sp
00000000000cdd68	adrp	x22, 2263 ; 0x9a4000
00000000000cdd6c	ldr	x22, [x22, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000000cdd70	adrp	x23, 2124 ; 0x919000
00000000000cdd74	add	x23, x23, #0x126 ; literal pool for: "solvents"
00000000000cdd78	ldr	x28, [x24]
00000000000cdd7c	cbz	x28, 0xcdf08
00000000000cdd80	ldr	x0, [x28, #0x8]
00000000000cdd84	cbz	x0, 0xcdf08
00000000000cdd88	ldrb	w8, [sp, #0x77]
00000000000cdd8c	sxtb	w9, w8
00000000000cdd90	ldr	x10, [sp, #0x68]
00000000000cdd94	cmp	w9, #0x0
00000000000cdd98	csel	x8, x10, x8, lt
00000000000cdd9c	cbnz	x8, 0xcde44
00000000000cdda0	add	x8, sp, #0x28
00000000000cdda4	bl	__ZN12_GLOBAL__N_126collectTextRepresentationsERKNSt3__16vectorIP10ccMoleculeNS0_9allocatorIS3_EEEE
00000000000cdda8	ldrb	w9, [sp, #0x3f]
00000000000cddac	sxtb	w8, w9
00000000000cddb0	ldr	x10, [sp, #0x30]
00000000000cddb4	cmp	w8, #0x0
00000000000cddb8	csel	x9, x10, x9, lt
00000000000cddbc	cbz	x9, 0xcde38
00000000000cddc0	add	x0, sp, #0x60
00000000000cddc4	add	x1, sp, #0x28
00000000000cddc8	bl	0x888dac ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEaSERKS5_
00000000000cddcc	str	w25, [sp, #0x18]
00000000000cddd0	str	xzr, [sp, #0x20]
00000000000cddd4	add	x0, sp, #0x18
00000000000cddd8	add	x1, sp, #0x60
00000000000cdddc	bl	__ZN14csGenericValue11SetAsStringERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000000cdde0	mov	x0, sp
00000000000cdde4	mov	x1, x21
00000000000cdde8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000000cddec	stur	x27, [x29, #-0x60]
00000000000cddf0	mov	x1, sp
00000000000cddf4	sub	x3, x29, #0x60
00000000000cddf8	sub	x4, x29, #0x68
00000000000cddfc	mov	x0, x19
; ... (truncated 195 instructions)
```

### `lcfsSearch::FilterHitsByABAS(ccMoleculeOrReaction const&, std::__1::vector<int, std::__1::allocator<int>> const&, std::__1::vector<int, std::__1::allocator<int>>&, std::__1::vector<boost::shared_ptr<lcfsHitSummary>, std::__1::allocator<boost::shared_ptr<lcfsHitSummary>>>&, lcfsSearch::genericLabelPolicy)`

- **符号原名**：`__ZN10lcfsSearch16FilterHitsByABASERK20ccMoleculeOrReactionRKNSt3__16vectorIiNS3_9allocatorIiEEEERS7_RNS4_IN5boost10shared_ptrI14lcfsHitSummaryEENS5_ISE_EEEENS_18genericLabelPolicyE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：421 行

```asm
00000000000c8eac	sub	sp, sp, #0x180
00000000000c8eb0	stp	x28, x27, [sp, #0x120]
00000000000c8eb4	stp	x26, x25, [sp, #0x130]
00000000000c8eb8	stp	x24, x23, [sp, #0x140]
00000000000c8ebc	stp	x22, x21, [sp, #0x150]
00000000000c8ec0	stp	x20, x19, [sp, #0x160]
00000000000c8ec4	stp	x29, x30, [sp, #0x170]
00000000000c8ec8	add	x29, sp, #0x170
00000000000c8ecc	str	w5, [sp, #0x34]
00000000000c8ed0	mov	x22, x4
00000000000c8ed4	mov	x23, x3
00000000000c8ed8	str	x2, [sp, #0x18]
00000000000c8edc	mov	x19, x1
00000000000c8ee0	mov	x25, x0
00000000000c8ee4	ldr	x8, [x1]
00000000000c8ee8	ldr	x8, [x8, #0x20]
00000000000c8eec	mov	x0, x1
00000000000c8ef0	blr	x8
00000000000c8ef4	cbnz	w0, 0xc9378
00000000000c8ef8	ldp	x20, x8, [x22]
00000000000c8efc	cmp	x8, x20
00000000000c8f00	b.eq	0xc8f1c
00000000000c8f04	sub	x21, x8, #0x10
00000000000c8f08	sub	x0, x8, #0x8
00000000000c8f0c	bl	__ZN5boost6detail12shared_countD2Ev
00000000000c8f10	mov	x8, x21
00000000000c8f14	cmp	x21, x20
00000000000c8f18	b.ne	0xc8f04
00000000000c8f1c	str	x20, [x22, #0x8]
00000000000c8f20	adrp	x1, 2298 ; 0x9c2000
00000000000c8f24	add	x1, x1, #0x98
00000000000c8f28	adrp	x2, 2317 ; 0x9d5000
00000000000c8f2c	add	x2, x2, #0xc68
00000000000c8f30	mov	x0, x19
00000000000c8f34	mov	x3, #0x0
00000000000c8f38	bl	0x889340 ; symbol stub for: ___dynamic_cast
00000000000c8f3c	cbz	x0, 0xc9348
00000000000c8f40	mov	x19, x0
00000000000c8f44	mov	w0, #0x118
00000000000c8f48	bl	0x889298 ; symbol stub for: __Znwm
00000000000c8f4c	mov	x20, x0
00000000000c8f50	mov	x1, x19
00000000000c8f54	bl	__ZN10ccMoleculeC1ERKS_
00000000000c8f58	str	x22, [sp, #0x28]
00000000000c8f5c	mov	x0, x20
00000000000c8f60	bl	__ZN12_GLOBAL__N_111UnmarkBondsER10ccMolecule
00000000000c8f64	mov	x0, x20
00000000000c8f68	bl	__ZN10ccMolecule14CenterAtOriginEv
00000000000c8f6c	str	x20, [sp, #0x20]
00000000000c8f70	stp	xzr, xzr, [x29, #-0xa0]
00000000000c8f74	stur	xzr, [x29, #-0x90]
00000000000c8f78	ldp	x8, x9, [x23]
00000000000c8f7c	cmp	x9, x8
00000000000c8f80	b.eq	0xc9320
00000000000c8f84	mov	x24, #0x0
00000000000c8f88	add	x9, sp, #0xa0
00000000000c8f8c	add	x9, x9, #0x10
00000000000c8f90	str	x9, [sp, #0x38]
00000000000c8f94	add	x9, sp, #0x40
00000000000c8f98	adrp	x22, 2298 ; 0x9c2000
00000000000c8f9c	add	x22, x22, #0x98
00000000000c8fa0	add	x9, x9, #0x18
00000000000c8fa4	str	x9, [sp, #0x8]
00000000000c8fa8	adrp	x26, 2300 ; 0x9c4000
00000000000c8fac	add	x26, x26, #0x78
00000000000c8fb0	str	x23, [sp, #0x10]
00000000000c8fb4	ldr	w28, [x8, x24, lsl #2]
00000000000c8fb8	ldr	x8, [x25, #0x18]
00000000000c8fbc	ldr	x0, [x8]
00000000000c8fc0	mov	x1, x28
00000000000c8fc4	mov	w2, #0x20
00000000000c8fc8	mov	w3, #0x0
00000000000c8fcc	bl	__ZNK5MolDB6GetMolEiPP5ccErrb
00000000000c8fd0	mov	x20, x0
00000000000c8fd4	cbz	x0, 0xc930c
00000000000c8fd8	mov	x0, x20
00000000000c8fdc	mov	x1, x22
00000000000c8fe0	mov	x2, x26
00000000000c8fe4	mov	x3, #0x0
00000000000c8fe8	bl	0x889340 ; symbol stub for: ___dynamic_cast
00000000000c8fec	cbz	x0, 0xc92fc
00000000000c8ff0	mov	x19, x0
00000000000c8ff4	mov	x23, x26
00000000000c8ff8	mov	x26, x22
00000000000c8ffc	mov	x22, x25
00000000000c9000	add	x8, sp, #0xb8
00000000000c9004	bl	__ZN25sortByDescendingBondCount18getLargestProductsEPK10ccReaction
00000000000c9008	stp	xzr, xzr, [sp, #0xa0]
00000000000c900c	str	xzr, [sp, #0xb0]
00000000000c9010	ldp	x27, x8, [sp, #0xb8]
00000000000c9014	cmp	x8, x27
00000000000c9018	b.eq	0xc9144
00000000000c901c	mov	x21, #0x0
00000000000c9020	mov	w0, #0x118
00000000000c9024	bl	0x889298 ; symbol stub for: __Znwm
00000000000c9028	mov	x25, x0
00000000000c902c	ldr	x1, [x27, x21, lsl #3]
00000000000c9030	bl	__ZN10ccMoleculeC1ERKS_
00000000000c9034	ldr	x8, [x25]
00000000000c9038	ldr	x8, [x8, #0x138]
00000000000c903c	mov	x0, x25
00000000000c9040	blr	x8
00000000000c9044	cmp	w0, #0x1
00000000000c9048	b.lt	0xc908c
00000000000c904c	mov	w27, #0x0
00000000000c9050	ldr	x8, [x25]
00000000000c9054	ldr	x8, [x8, #0x1a0]
00000000000c9058	mov	x0, x25
00000000000c905c	mov	x1, x27
00000000000c9060	blr	x8
00000000000c9064	ldr	w8, [x0, #0x24]
00000000000c9068	cbz	w8, 0xc9070
00000000000c906c	str	wzr, [x0, #0x24]
00000000000c9070	ldr	x8, [x25]
00000000000c9074	ldr	x8, [x8, #0x138]
00000000000c9078	mov	x0, x25
00000000000c907c	blr	x8
00000000000c9080	add	w27, w27, #0x1
00000000000c9084	cmp	w27, w0
00000000000c9088	b.lt	0xc9050
00000000000c908c	ldp	x8, x9, [sp, #0xa8]
00000000000c9090	cmp	x8, x9
00000000000c9094	b.eq	0xc90a4
00000000000c9098	str	x25, [x8], #0x8
00000000000c909c	str	x8, [sp, #0xa8]
00000000000c90a0	b	0xc9130
00000000000c90a4	ldr	x9, [sp, #0xa0]
00000000000c90a8	sub	x8, x8, x9
00000000000c90ac	asr	x27, x8, #3
00000000000c90b0	add	x9, x27, #0x1
00000000000c90b4	lsr	x10, x9, #61
00000000000c90b8	cbnz	x10, 0xc936c
00000000000c90bc	asr	x10, x8, #2
00000000000c90c0	cmp	x10, x9
00000000000c90c4	csel	x9, x10, x9, hi
00000000000c90c8	mov	x10, #0x7ffffffffffffff8
00000000000c90cc	cmp	x8, x10
00000000000c90d0	mov	x8, #0x1fffffffffffffff
00000000000c90d4	csel	x1, x9, x8, lo
00000000000c90d8	cbz	x1, 0xc90e8
00000000000c90dc	ldr	x0, [sp, #0x38]
00000000000c90e0	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP10ccMoleculeEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
00000000000c90e4	b	0xc90ec
00000000000c90e8	mov	x0, #0x0
00000000000c90ec	add	x9, x0, x27, lsl #3
00000000000c90f0	mov	x10, x9
00000000000c90f4	str	x25, [x10], #0x8
00000000000c90f8	ldp	x11, x8, [sp, #0xa0]
00000000000c90fc	cmp	x8, x11
00000000000c9100	b.eq	0xc9118
00000000000c9104	ldr	x12, [x8, #-0x8]!
00000000000c9108	str	x12, [x9, #-0x8]!
00000000000c910c	cmp	x8, x11
00000000000c9110	b.ne	0xc9104
00000000000c9114	ldr	x8, [sp, #0xa0]
00000000000c9118	add	x11, x0, x1, lsl #3
00000000000c911c	stp	x9, x10, [sp, #0xa0]
00000000000c9120	str	x11, [sp, #0xb0]
00000000000c9124	cbz	x8, 0xc9130
00000000000c9128	mov	x0, x8
00000000000c912c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000c9130	add	x21, x21, #0x1
00000000000c9134	ldp	x27, x8, [sp, #0xb8]
00000000000c9138	sub	x8, x8, x27
00000000000c913c	cmp	x21, x8, asr #3
00000000000c9140	b.lo	0xc9020
00000000000c9144	add	x5, x19, #0x58
00000000000c9148	add	x8, sp, #0x40
00000000000c914c	add	x1, sp, #0xb8
00000000000c9150	add	x2, sp, #0xa0
00000000000c9154	mov	x0, x19
00000000000c9158	ldp	x4, x3, [sp, #0x18]
00000000000c915c	bl	__ZN12_GLOBAL__N_118DoReverseABASMatchEPK10ccReactionRNSt3__16vectorIPK10ccMoleculeNS3_9allocatorIS7_EEEERNS4_IPS5_NS8_ISC_EEEERS6_RKNS4_IiNS8_IiEEEEbiRKNS3_3mapI15ccComponentAtomNS3_3setISM_NS3_4lessISM_EENS8_ISM_EEEESP_NS8_INS3_4pairIKSM_SR_EEEEEE
00000000000c9160	ldp	x19, x8, [sp, #0xa0]
00000000000c9164	cmp	x19, x8
00000000000c9168	mov	x25, x22
00000000000c916c	mov	x22, x26
00000000000c9170	mov	x26, x23
00000000000c9174	ldr	x23, [sp, #0x10]
00000000000c9178	b.eq	0xc91a4
00000000000c917c	ldr	x0, [x19]
00000000000c9180	cbz	x0, 0xc9194
00000000000c9184	ldr	x8, [x0]
00000000000c9188	ldr	x8, [x8, #0x8]
00000000000c918c	blr	x8
00000000000c9190	ldr	x8, [sp, #0xa8]
00000000000c9194	add	x19, x19, #0x8
00000000000c9198	cmp	x19, x8
00000000000c919c	b.ne	0xc917c
00000000000c91a0	ldr	x19, [sp, #0xa0]
00000000000c91a4	str	x19, [sp, #0xa8]
00000000000c91a8	ldr	x0, [sp, #0x48]
00000000000c91ac	cbz	x0, 0xc92b4
00000000000c91b0	ldr	x8, [x0]
00000000000c91b4	ldr	x8, [x8, #0x138]
00000000000c91b8	blr	x8
00000000000c91bc	ldr	w8, [sp, #0x68]
00000000000c91c0	cmp	w0, #0x0
00000000000c91c4	ccmp	w8, #0x0, #0x4, ne
00000000000c91c8	b.eq	0xc92b4
00000000000c91cc	ldr	x19, [sp, #0x50]
00000000000c91d0	ldr	w8, [sp, #0x34]
00000000000c91d4	cbz	w8, 0xc92a0
00000000000c91d8	ldr	x8, [x19]
00000000000c91dc	ldr	x8, [x8, #0x70]
00000000000c91e0	mov	x0, x19
00000000000c91e4	mov	w1, #0x1
00000000000c91e8	blr	x8
00000000000c91ec	sub	x0, x29, #0x78
00000000000c91f0	mov	w1, #0x0
00000000000c91f4	bl	__ZN15ccSearchOptionsC2Eb
00000000000c91f8	ldur	w8, [x29, #-0x78]
00000000000c91fc	and	w8, w8, #0xfffffff3
00000000000c9200	mov	w9, #0xf00
00000000000c9204	movk	w9, #0x42, lsl #16
00000000000c9208	orr	w8, w8, w9
00000000000c920c	stur	w8, [x29, #-0x78]
00000000000c9210	sub	x0, x29, #0x88
00000000000c9214	sub	x1, x29, #0x78
00000000000c9218	mov	x2, x19
00000000000c921c	mov	w3, #0x0
00000000000c9220	bl	__ZN15ccQueryManifoldC1ERK15ccSearchOptionsPK20ccMoleculeOrReaction17TransferOwnership
00000000000c9224	sub	x0, x29, #0x88
00000000000c9228	mov	w1, #0x0
00000000000c922c	mov	w2, #0x3
00000000000c9230	mov	w3, #0x20
00000000000c9234	bl	__ZNK15ccQueryManifold9NormalizeEtNS_7QMPhaseEPP5ccErr
00000000000c9238	sub	x0, x29, #0x88
00000000000c923c	bl	__ZNK15ccQueryManifold13NumInManifoldEv
00000000000c9240	subs	w21, w0, #0x1
00000000000c9244	b.lt	0xc9294
00000000000c9248	mov	w19, #0x0
00000000000c924c	sub	x0, x29, #0x88
00000000000c9250	mov	x1, x19
00000000000c9254	bl	__ZNK15ccQueryManifold9GetMemberEi
00000000000c9258	mov	x1, x22
00000000000c925c	mov	x2, x26
00000000000c9260	mov	x3, #0x0
00000000000c9264	bl	0x889340 ; symbol stub for: ___dynamic_cast
00000000000c9268	add	x2, sp, #0x40
00000000000c926c	mov	x1, x28
00000000000c9270	ldr	x3, [sp, #0x28]
00000000000c9274	bl	__ZN12_GLOBAL__N_112addToHitlistEPK10ccReactioniRKNS_21GenericRxnMappingInfoERNSt3__16vectorIN5boost10shared_ptrI14lcfsHitSummaryEENS6_9allocatorISB_EEEE
00000000000c9278	ldr	w8, [sp, #0x34]
00000000000c927c	cmp	w8, #0x1
00000000000c9280	b.eq	0xc9294
00000000000c9284	add	w8, w19, #0x1
00000000000c9288	cmp	w21, w19
00000000000c928c	mov	x19, x8
00000000000c9290	b.ne	0xc924c
; ... (truncated 171 instructions)
```

### `lcfsSearch::GetCandidateReactions(ccMoleculeOrReaction const&, std::__1::vector<ccBond const*, std::__1::allocator<ccBond const*>>&, lcfsHitSet&, lcfsRankingMethod, lcfsSearch::genericLabelPolicy, csTimeout*, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>*)`

- **符号原名**：`__ZN10lcfsSearch21GetCandidateReactionsERK20ccMoleculeOrReactionRNSt3__16vectorIPK6ccBondNS3_9allocatorIS7_EEEER10lcfsHitSet17lcfsRankingMethodNS_18genericLabelPolicyEP9csTimeoutPNS3_12basic_stringIcNS3_11char_traitsIcEENS8_IcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：299 行

```asm
00000000000c7258	sub	sp, sp, #0xa0
00000000000c725c	stp	x28, x27, [sp, #0x40]
00000000000c7260	stp	x26, x25, [sp, #0x50]
00000000000c7264	stp	x24, x23, [sp, #0x60]
00000000000c7268	stp	x22, x21, [sp, #0x70]
00000000000c726c	stp	x20, x19, [sp, #0x80]
00000000000c7270	stp	x29, x30, [sp, #0x90]
00000000000c7274	add	x29, sp, #0x90
00000000000c7278	mov	x27, x5
00000000000c727c	mov	x20, x4
00000000000c7280	mov	x21, x3
00000000000c7284	mov	x24, x2
00000000000c7288	mov	x22, x1
00000000000c728c	mov	x23, x0
00000000000c7290	ldp	x19, x8, [x3]
00000000000c7294	cmp	x8, x19
00000000000c7298	b.eq	0xc72b4
00000000000c729c	sub	x25, x8, #0x10
00000000000c72a0	sub	x0, x8, #0x8
00000000000c72a4	bl	__ZN5boost6detail12shared_countD2Ev
00000000000c72a8	mov	x8, x25
00000000000c72ac	cmp	x25, x19
00000000000c72b0	b.ne	0xc729c
00000000000c72b4	str	x19, [x21, #0x8]
00000000000c72b8	ldp	x26, x8, [x24]
00000000000c72bc	cmp	x26, x8
00000000000c72c0	b.eq	0xc7600
00000000000c72c4	str	w27, [sp, #0x4]
00000000000c72c8	stp	xzr, xzr, [sp, #0x8]
00000000000c72cc	str	xzr, [sp, #0x18]
00000000000c72d0	adrp	x1, 2299 ; 0x9c2000
00000000000c72d4	add	x1, x1, #0x98
00000000000c72d8	adrp	x2, 2318 ; 0x9d5000
00000000000c72dc	add	x2, x2, #0xc68
00000000000c72e0	mov	x0, x22
00000000000c72e4	mov	x3, #0x0
00000000000c72e8	bl	0x889340 ; symbol stub for: ___dynamic_cast
00000000000c72ec	cbz	x0, 0xc7634
00000000000c72f0	mov	x25, x0
00000000000c72f4	mov	x19, #0x0
00000000000c72f8	add	x8, sp, #0x28
00000000000c72fc	stp	xzr, xzr, [sp, #0x30]
00000000000c7300	add	x28, x8, #0x8
00000000000c7304	str	x28, [sp, #0x28]
00000000000c7308	str	xzr, [sp, #0x10]
00000000000c730c	ldr	x8, [x26, x19, lsl #3]
00000000000c7310	ldr	w1, [x8, #0x14]
00000000000c7314	ldr	x8, [x25]
00000000000c7318	ldr	x8, [x8, #0x198]
00000000000c731c	mov	x0, x25
00000000000c7320	blr	x8
00000000000c7324	mov	x26, x0
00000000000c7328	ldr	x8, [x24]
00000000000c732c	ldr	x8, [x8, x19, lsl #3]
00000000000c7330	ldr	w1, [x8, #0x18]
00000000000c7334	ldr	x8, [x25]
00000000000c7338	ldr	x8, [x8, #0x198]
00000000000c733c	mov	x0, x25
00000000000c7340	blr	x8
00000000000c7344	mov	x27, x0
00000000000c7348	mov	x0, x25
00000000000c734c	mov	w1, #0x20
00000000000c7350	mov	w2, #0x10
00000000000c7354	mov	w3, #0x0
00000000000c7358	mov	x4, #0x0
00000000000c735c	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
00000000000c7360	ldr	x8, [x24]
00000000000c7364	ldr	x8, [x8, x19, lsl #3]
00000000000c7368	ldp	w1, w2, [x8, #0x14]
00000000000c736c	bl	__ZNK5ccAdj8FindBondEii
00000000000c7370	str	w0, [sp, #0x24]
00000000000c7374	add	x0, sp, #0x28
00000000000c7378	add	x1, sp, #0x24
00000000000c737c	add	x2, sp, #0x24
00000000000c7380	bl	__ZNSt3__16__treeIiNS_4lessIiEENS_9allocatorIiEEE25__emplace_unique_key_argsIiJiEEENS_4pairINS_15__tree_iteratorIiPNS_11__tree_nodeIiPvEElEEbEERKT_DpOT0_
00000000000c7384	ldr	w8, [x26, #0x14]
00000000000c7388	cmp	w8, #0x1
00000000000c738c	cset	w8, eq
00000000000c7390	ldr	w9, [x27, #0x14]
00000000000c7394	cmp	w9, #0x1
00000000000c7398	cset	w9, eq
00000000000c739c	cmp	w8, w9
00000000000c73a0	b.eq	0xc74bc
00000000000c73a4	mov	x0, x25
00000000000c73a8	bl	__ZNK10ccMolecule12GetAlphaSetsEv
00000000000c73ac	ldr	x8, [x24]
00000000000c73b0	ldr	x8, [x8, x19, lsl #3]
00000000000c73b4	ldr	w1, [x8, #0x14]
00000000000c73b8	add	x0, x0, #0x70
00000000000c73bc	bl	__ZNK10ccSetArrayixEi
00000000000c73c0	mov	x26, x0
00000000000c73c4	mov	x0, x25
00000000000c73c8	bl	__ZNK10ccMolecule12GetAlphaSetsEv
00000000000c73cc	ldr	x8, [x24]
00000000000c73d0	ldr	x8, [x8, x19, lsl #3]
00000000000c73d4	ldr	w1, [x8, #0x14]
00000000000c73d8	add	x0, x0, #0x70
00000000000c73dc	bl	__ZNK10ccSetArrayixEi
00000000000c73e0	mov	x0, x26
00000000000c73e4	mov	w1, #-0x1
00000000000c73e8	bl	__ZNK5ccSet7NextMemEi
00000000000c73ec	str	w0, [sp, #0x24]
00000000000c73f0	cmn	w0, #0x1
00000000000c73f4	b.eq	0xc7430
00000000000c73f8	add	x0, sp, #0x28
00000000000c73fc	add	x1, sp, #0x24
00000000000c7400	add	x2, sp, #0x24
00000000000c7404	bl	__ZNSt3__16__treeIiNS_4lessIiEENS_9allocatorIiEEE25__emplace_unique_key_argsIiJRKiEEENS_4pairINS_15__tree_iteratorIiPNS_11__tree_nodeIiPvEElEEbEERKT_DpOT0_
00000000000c7408	mov	x0, x25
00000000000c740c	bl	__ZNK10ccMolecule12GetAlphaSetsEv
00000000000c7410	ldr	x8, [x24]
00000000000c7414	ldr	x8, [x8, x19, lsl #3]
00000000000c7418	ldr	w1, [x8, #0x14]
00000000000c741c	add	x0, x0, #0x70
00000000000c7420	bl	__ZNK10ccSetArrayixEi
00000000000c7424	ldr	w1, [sp, #0x24]
00000000000c7428	bl	__ZNK5ccSet7NextMemEi
00000000000c742c	b	0xc73ec
00000000000c7430	mov	x0, x25
00000000000c7434	bl	__ZNK10ccMolecule12GetAlphaSetsEv
00000000000c7438	ldr	x8, [x24]
00000000000c743c	ldr	x8, [x8, x19, lsl #3]
00000000000c7440	ldr	w1, [x8, #0x18]
00000000000c7444	add	x0, x0, #0x70
00000000000c7448	bl	__ZNK10ccSetArrayixEi
00000000000c744c	mov	x26, x0
00000000000c7450	mov	x0, x25
00000000000c7454	bl	__ZNK10ccMolecule12GetAlphaSetsEv
00000000000c7458	ldr	x8, [x24]
00000000000c745c	ldr	x8, [x8, x19, lsl #3]
00000000000c7460	ldr	w1, [x8, #0x18]
00000000000c7464	add	x0, x0, #0x70
00000000000c7468	bl	__ZNK10ccSetArrayixEi
00000000000c746c	mov	x0, x26
00000000000c7470	mov	w1, #-0x1
00000000000c7474	bl	__ZNK5ccSet7NextMemEi
00000000000c7478	str	w0, [sp, #0x24]
00000000000c747c	cmn	w0, #0x1
00000000000c7480	b.eq	0xc74bc
00000000000c7484	add	x0, sp, #0x28
00000000000c7488	add	x1, sp, #0x24
00000000000c748c	add	x2, sp, #0x24
00000000000c7490	bl	__ZNSt3__16__treeIiNS_4lessIiEENS_9allocatorIiEEE25__emplace_unique_key_argsIiJRKiEEENS_4pairINS_15__tree_iteratorIiPNS_11__tree_nodeIiPvEElEEbEERKT_DpOT0_
00000000000c7494	mov	x0, x25
00000000000c7498	bl	__ZNK10ccMolecule12GetAlphaSetsEv
00000000000c749c	ldr	x8, [x24]
00000000000c74a0	ldr	x8, [x8, x19, lsl #3]
00000000000c74a4	ldr	w1, [x8, #0x18]
00000000000c74a8	add	x0, x0, #0x70
00000000000c74ac	bl	__ZNK10ccSetArrayixEi
00000000000c74b0	ldr	w1, [sp, #0x24]
00000000000c74b4	bl	__ZNK5ccSet7NextMemEi
00000000000c74b8	b	0xc7478
00000000000c74bc	add	x19, x19, #0x1
00000000000c74c0	ldp	x26, x8, [x24]
00000000000c74c4	sub	x8, x8, x26
00000000000c74c8	cmp	x19, x8, asr #3
00000000000c74cc	b.lo	0xc730c
00000000000c74d0	ldr	x26, [sp, #0x28]
00000000000c74d4	cmp	x26, x28
00000000000c74d8	b.eq	0xc75c0
00000000000c74dc	add	x8, sp, #0x8
00000000000c74e0	add	x24, x8, #0x10
00000000000c74e4	mov	x19, #0x7ffffffffffffffc
00000000000c74e8	mov	x25, #0x3fffffffffffffff
00000000000c74ec	ldp	x9, x8, [sp, #0x10]
00000000000c74f0	cmp	x9, x8
00000000000c74f4	b.eq	0xc7508
00000000000c74f8	ldr	w8, [x26, #0x1c]
00000000000c74fc	str	w8, [x9], #0x4
00000000000c7500	str	x9, [sp, #0x10]
00000000000c7504	b	0xc7588
00000000000c7508	ldr	x0, [sp, #0x8]
00000000000c750c	sub	x8, x9, x0
00000000000c7510	asr	x27, x8, #2
00000000000c7514	add	x10, x27, #0x1
00000000000c7518	lsr	x11, x10, #62
00000000000c751c	cbnz	x11, 0xc7628
00000000000c7520	asr	x11, x8, #1
00000000000c7524	cmp	x11, x10
00000000000c7528	csel	x10, x11, x10, hi
00000000000c752c	cmp	x8, x19
00000000000c7530	csel	x1, x10, x25, lo
00000000000c7534	cbz	x1, 0xc754c
00000000000c7538	mov	x0, x24
00000000000c753c	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIiEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
00000000000c7540	mov	x8, x0
00000000000c7544	ldp	x0, x9, [sp, #0x8]
00000000000c7548	b	0xc7550
00000000000c754c	mov	x8, #0x0
00000000000c7550	add	x10, x8, x27, lsl #2
00000000000c7554	ldr	w12, [x26, #0x1c]
00000000000c7558	mov	x11, x10
00000000000c755c	str	w12, [x11], #0x4
00000000000c7560	cmp	x9, x0
00000000000c7564	b.eq	0xc7574
00000000000c7568	ldr	w12, [x9, #-0x4]!
00000000000c756c	str	w12, [x10, #-0x4]!
00000000000c7570	b	0xc7560
00000000000c7574	add	x8, x8, x1, lsl #2
00000000000c7578	stp	x10, x11, [sp, #0x8]
00000000000c757c	str	x8, [sp, #0x18]
00000000000c7580	cbz	x0, 0xc7588
00000000000c7584	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000c7588	ldr	x9, [x26, #0x8]
00000000000c758c	cbz	x9, 0xc75a0
00000000000c7590	mov	x8, x9
00000000000c7594	ldr	x9, [x9]
00000000000c7598	cbnz	x9, 0xc7590
00000000000c759c	b	0xc75b4
00000000000c75a0	ldr	x8, [x26, #0x10]
00000000000c75a4	ldr	x9, [x8]
00000000000c75a8	cmp	x9, x26
00000000000c75ac	mov	x26, x8
00000000000c75b0	b.ne	0xc75a0
00000000000c75b4	mov	x26, x8
00000000000c75b8	cmp	x8, x28
00000000000c75bc	b.ne	0xc74ec
00000000000c75c0	ldr	x1, [sp, #0x30]
00000000000c75c4	add	x0, sp, #0x28
00000000000c75c8	bl	__ZNSt3__16__treeIiNS_4lessIiEENS_9allocatorIiEEE7destroyEPNS_11__tree_nodeIiPvEE
00000000000c75cc	add	x2, sp, #0x8
00000000000c75d0	mov	x0, x23
00000000000c75d4	mov	x1, x22
00000000000c75d8	mov	x3, x21
00000000000c75dc	mov	x4, x20
00000000000c75e0	ldr	w5, [sp, #0x4]
00000000000c75e4	bl	__ZN10lcfsSearch9RunSearchERK20ccMoleculeOrReactionRKNSt3__16vectorIiNS3_9allocatorIiEEEER10lcfsHitSet17lcfsRankingMethodNS_18genericLabelPolicyEP9csTimeoutPNS3_12basic_stringIcNS3_11char_traitsIcEENS5_IcEEEE
00000000000c75e8	mov	x19, x0
00000000000c75ec	ldr	x0, [sp, #0x8]
00000000000c75f0	cbz	x0, 0xc7604
00000000000c75f4	str	x0, [sp, #0x10]
00000000000c75f8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000c75fc	b	0xc7604
00000000000c7600	mov	w19, #0x0
00000000000c7604	mov	x0, x19
00000000000c7608	ldp	x29, x30, [sp, #0x90]
00000000000c760c	ldp	x20, x19, [sp, #0x80]
00000000000c7610	ldp	x22, x21, [sp, #0x70]
00000000000c7614	ldp	x24, x23, [sp, #0x60]
00000000000c7618	ldp	x26, x25, [sp, #0x50]
00000000000c761c	ldp	x28, x27, [sp, #0x40]
00000000000c7620	add	sp, sp, #0xa0
00000000000c7624	ret
00000000000c7628	add	x0, sp, #0x8
00000000000c762c	bl	__ZNKSt3__16vectorIiNS_9allocatorIiEEE20__throw_length_errorB8ue170006Ev
00000000000c7630	b	0xc7638
00000000000c7634	bl	0x8892c8 ; symbol stub for: ___cxa_bad_cast
00000000000c7638	brk	#0x1
00000000000c763c	mov	x19, x1
; ... (truncated 49 instructions)
```

### `lcfsSearch::GetCandidateReactions(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&, lcfsRankingMethod, lcfsSearch::genericLabelPolicy)`

- **符号原名**：`__ZN10lcfsSearch21GetCandidateReactionsERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_17lcfsRankingMethodNS_18genericLabelPolicyE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：297 行

```asm
00000000000c6db4	stp	x28, x27, [sp, #-0x60]!
00000000000c6db8	stp	x26, x25, [sp, #0x10]
00000000000c6dbc	stp	x24, x23, [sp, #0x20]
00000000000c6dc0	stp	x22, x21, [sp, #0x30]
00000000000c6dc4	stp	x20, x19, [sp, #0x40]
00000000000c6dc8	stp	x29, x30, [sp, #0x50]
00000000000c6dcc	add	x29, sp, #0x50
00000000000c6dd0	sub	sp, sp, #0x280
00000000000c6dd4	mov	x21, x4
00000000000c6dd8	mov	x22, x3
00000000000c6ddc	mov	x19, x2
00000000000c6de0	mov	x23, x0
00000000000c6de4	mov	x20, x8
00000000000c6de8	stp	xzr, xzr, [x29, #-0x78]
00000000000c6dec	stur	xzr, [x29, #-0x68]
00000000000c6df0	stp	xzr, xzr, [x29, #-0x90]
00000000000c6df4	stur	xzr, [x29, #-0x80]
00000000000c6df8	add	x0, sp, #0x130
00000000000c6dfc	mov	w2, #0x8
00000000000c6e00	bl	__ZNSt3__119basic_istringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006ERKNS_12basic_stringIcS2_S4_EEj
00000000000c6e04	add	x0, sp, #0x20
00000000000c6e08	mov	x1, x19
00000000000c6e0c	mov	w2, #0x8
00000000000c6e10	bl	__ZNSt3__119basic_istringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006ERKNS_12basic_stringIcS2_S4_EEj
00000000000c6e14	add	x0, sp, #0x130
00000000000c6e18	bl	__ZN12lmsMstSearch26StreamToMoleculeOrReactionERNSt3__113basic_istreamIcNS0_11char_traitsIcEEEE
00000000000c6e1c	mov	x19, x0
00000000000c6e20	stp	xzr, xzr, [sp, #0x10]
00000000000c6e24	str	xzr, [sp, #0x8]
00000000000c6e28	ldr	x8, [x0]
00000000000c6e2c	ldr	x8, [x8, #0x20]
00000000000c6e30	blr	x8
00000000000c6e34	cbz	w0, 0xc6e5c
00000000000c6e38	ldur	q0, [sp, #0x8]
00000000000c6e3c	ldur	q1, [x19, #0xb8]
00000000000c6e40	stur	q1, [sp, #0x8]
00000000000c6e44	stur	q0, [x19, #0xb8]
00000000000c6e48	ldr	x8, [sp, #0x18]
00000000000c6e4c	ldr	x9, [x19, #0xc8]
00000000000c6e50	str	x9, [sp, #0x18]
00000000000c6e54	str	x8, [x19, #0xc8]
00000000000c6e58	b	0xc6f00
00000000000c6e5c	ldp	x8, x9, [sp, #0x10]
00000000000c6e60	cmp	x8, x9
00000000000c6e64	b.eq	0xc6e74
00000000000c6e68	str	x19, [x8], #0x8
00000000000c6e6c	str	x8, [sp, #0x10]
00000000000c6e70	b	0xc6f00
00000000000c6e74	ldr	x9, [sp, #0x8]
00000000000c6e78	sub	x8, x8, x9
00000000000c6e7c	asr	x24, x8, #3
00000000000c6e80	add	x9, x24, #0x1
00000000000c6e84	lsr	x10, x9, #61
00000000000c6e88	cbnz	x10, 0xc71a8
00000000000c6e8c	asr	x10, x8, #2
00000000000c6e90	cmp	x10, x9
00000000000c6e94	csel	x9, x10, x9, hi
00000000000c6e98	mov	x10, #0x7ffffffffffffff8
00000000000c6e9c	mov	x11, #0x1fffffffffffffff
00000000000c6ea0	cmp	x8, x10
00000000000c6ea4	csel	x1, x9, x11, lo
00000000000c6ea8	cbz	x1, 0xc6ebc
00000000000c6eac	add	x8, sp, #0x8
00000000000c6eb0	add	x0, x8, #0x10
00000000000c6eb4	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP10ccMoleculeEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
00000000000c6eb8	b	0xc6ec0
00000000000c6ebc	mov	x0, #0x0
00000000000c6ec0	add	x9, x0, x24, lsl #3
00000000000c6ec4	add	x8, x0, x1, lsl #3
00000000000c6ec8	mov	x10, x9
00000000000c6ecc	str	x19, [x10], #0x8
00000000000c6ed0	ldp	x11, x0, [sp, #0x8]
00000000000c6ed4	cmp	x0, x11
00000000000c6ed8	b.eq	0xc6ef0
00000000000c6edc	ldr	x12, [x0, #-0x8]!
00000000000c6ee0	str	x12, [x9, #-0x8]!
00000000000c6ee4	cmp	x0, x11
00000000000c6ee8	b.ne	0xc6edc
00000000000c6eec	ldr	x0, [sp, #0x8]
00000000000c6ef0	stp	x9, x10, [sp, #0x8]
00000000000c6ef4	str	x8, [sp, #0x18]
00000000000c6ef8	cbz	x0, 0xc6f00
00000000000c6efc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000c6f00	ldr	x8, [sp, #0x20]
00000000000c6f04	ldur	x8, [x8, #-0x18]
00000000000c6f08	add	x26, sp, #0x20
00000000000c6f0c	add	x8, x26, x8
00000000000c6f10	ldrb	w8, [x8, #0x20]
00000000000c6f14	mov	w27, #0x5
00000000000c6f18	tst	w8, w27
00000000000c6f1c	b.ne	0xc7064
00000000000c6f20	sub	x8, x29, #0x90
00000000000c6f24	add	x8, x8, #0x10
00000000000c6f28	str	x8, [sp]
00000000000c6f2c	mov	w28, #-0x1
00000000000c6f30	stur	w28, [x29, #-0x5c]
00000000000c6f34	add	x0, sp, #0x20
00000000000c6f38	sub	x1, x29, #0x5c
00000000000c6f3c	bl	0x888eb4 ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEErsERi
00000000000c6f40	ldur	w24, [x29, #-0x5c]
00000000000c6f44	cmn	w24, #0x1
00000000000c6f48	b.eq	0xc704c
00000000000c6f4c	ldr	x8, [x19]
00000000000c6f50	ldr	x8, [x8, #0x138]
00000000000c6f54	mov	x0, x19
00000000000c6f58	blr	x8
00000000000c6f5c	cmp	w24, w0
00000000000c6f60	b.ge	0xc704c
00000000000c6f64	ldp	x8, x9, [sp, #0x8]
00000000000c6f68	cmp	x9, x8
00000000000c6f6c	b.eq	0xc704c
00000000000c6f70	mov	x24, #0x0
00000000000c6f74	ldr	x0, [x8, x24, lsl #3]
00000000000c6f78	ldur	w1, [x29, #-0x5c]
00000000000c6f7c	ldr	x8, [x0]
00000000000c6f80	ldr	x8, [x8, #0x1a0]
00000000000c6f84	blr	x8
00000000000c6f88	mov	x25, x0
00000000000c6f8c	cbnz	x0, 0xc6fa8
00000000000c6f90	add	x24, x24, #0x1
00000000000c6f94	ldp	x8, x9, [sp, #0x8]
00000000000c6f98	sub	x9, x9, x8
00000000000c6f9c	cmp	x24, x9, asr #3
00000000000c6fa0	b.lo	0xc6f74
00000000000c6fa4	b	0xc704c
00000000000c6fa8	ldp	x8, x9, [x29, #-0x88]
00000000000c6fac	cmp	x8, x9
00000000000c6fb0	b.eq	0xc6fc0
00000000000c6fb4	str	x25, [x8], #0x8
00000000000c6fb8	stur	x8, [x29, #-0x88]
00000000000c6fbc	b	0xc704c
00000000000c6fc0	ldur	x9, [x29, #-0x90]
00000000000c6fc4	sub	x8, x8, x9
00000000000c6fc8	asr	x24, x8, #3
00000000000c6fcc	add	x9, x24, #0x1
00000000000c6fd0	lsr	x10, x9, #61
00000000000c6fd4	cbnz	x10, 0xc719c
00000000000c6fd8	asr	x10, x8, #2
00000000000c6fdc	cmp	x10, x9
00000000000c6fe0	csel	x9, x10, x9, hi
00000000000c6fe4	mov	x10, #0x7ffffffffffffff8
00000000000c6fe8	cmp	x8, x10
00000000000c6fec	mov	x8, #0x1fffffffffffffff
00000000000c6ff0	csel	x1, x9, x8, lo
00000000000c6ff4	cbz	x1, 0xc7004
00000000000c6ff8	ldr	x0, [sp]
00000000000c6ffc	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIPK6ccBondEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS8_m
00000000000c7000	b	0xc7008
00000000000c7004	mov	x0, #0x0
00000000000c7008	add	x9, x0, x24, lsl #3
00000000000c700c	mov	x10, x9
00000000000c7010	str	x25, [x10], #0x8
00000000000c7014	ldp	x11, x8, [x29, #-0x90]
00000000000c7018	cmp	x8, x11
00000000000c701c	b.eq	0xc7034
00000000000c7020	ldr	x12, [x8, #-0x8]!
00000000000c7024	str	x12, [x9, #-0x8]!
00000000000c7028	cmp	x8, x11
00000000000c702c	b.ne	0xc7020
00000000000c7030	ldur	x8, [x29, #-0x90]
00000000000c7034	add	x11, x0, x1, lsl #3
00000000000c7038	stp	x9, x10, [x29, #-0x90]
00000000000c703c	stur	x11, [x29, #-0x80]
00000000000c7040	cbz	x8, 0xc704c
00000000000c7044	mov	x0, x8
00000000000c7048	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000c704c	ldr	x8, [sp, #0x20]
00000000000c7050	ldur	x8, [x8, #-0x18]
00000000000c7054	add	x8, x26, x8
00000000000c7058	ldrb	w8, [x8, #0x20]
00000000000c705c	tst	w8, w27
00000000000c7060	b.eq	0xc6f30
00000000000c7064	sub	x2, x29, #0x90
00000000000c7068	sub	x3, x29, #0x78
00000000000c706c	mov	x0, x23
00000000000c7070	mov	x1, x19
00000000000c7074	mov	x4, x22
00000000000c7078	mov	x5, x21
00000000000c707c	mov	x6, #0x0
00000000000c7080	mov	x7, #0x0
00000000000c7084	bl	__ZN10lcfsSearch21GetCandidateReactionsERK20ccMoleculeOrReactionRNSt3__16vectorIPK6ccBondNS3_9allocatorIS7_EEEER10lcfsHitSet17lcfsRankingMethodNS_18genericLabelPolicyEP9csTimeoutPNS3_12basic_stringIcNS3_11char_traitsIcEENS8_IcEEEE
00000000000c7088	sub	x0, x29, #0x78
00000000000c708c	mov	x8, x20
00000000000c7090	bl	__ZNK10lcfsHitSet8toStringEv
00000000000c7094	ldr	x0, [sp, #0x8]
00000000000c7098	cbz	x0, 0xc70a4
00000000000c709c	str	x0, [sp, #0x10]
00000000000c70a0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000c70a4	adrp	x24, 2269 ; 0x9a4000
00000000000c70a8	ldr	x24, [x24, #0xa08] ; literal pool symbol address: __ZTTNSt3__119basic_istringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEE
00000000000c70ac	ldr	x21, [x24]
00000000000c70b0	str	x21, [sp, #0x20]
00000000000c70b4	ldr	x22, [x24, #0x18]
00000000000c70b8	ldur	x8, [x21, #-0x18]
00000000000c70bc	add	x25, sp, #0x20
00000000000c70c0	str	x22, [x25, x8]
00000000000c70c4	add	x20, x25, #0x10
00000000000c70c8	adrp	x8, 2321 ; 0x9d8000
00000000000c70cc	add	x8, x8, #0x750
00000000000c70d0	add	x23, x8, #0x10
00000000000c70d4	str	x23, [sp, #0x30]
00000000000c70d8	ldrsb	w8, [sp, #0x87]
00000000000c70dc	tbz	w8, #0x1f, 0xc70e8
00000000000c70e0	ldr	x0, [sp, #0x70]
00000000000c70e4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000c70e8	mov	x0, x20
00000000000c70ec	bl	0x88904c ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEED2Ev
00000000000c70f0	add	x20, x24, #0x8
00000000000c70f4	add	x0, sp, #0x20
00000000000c70f8	mov	x1, x20
00000000000c70fc	bl	0x888e84 ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEED2Ev
00000000000c7100	add	x0, x25, #0x78
00000000000c7104	bl	0x8891c0 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
00000000000c7108	str	x21, [sp, #0x130]
00000000000c710c	ldur	x8, [x21, #-0x18]
00000000000c7110	add	x24, sp, #0x130
00000000000c7114	str	x22, [x24, x8]
00000000000c7118	add	x21, x24, #0x10
00000000000c711c	str	x23, [sp, #0x140]
00000000000c7120	ldrsb	w8, [sp, #0x197]
00000000000c7124	tbz	w8, #0x1f, 0xc7130
00000000000c7128	ldr	x0, [sp, #0x180]
00000000000c712c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000c7130	mov	x0, x21
00000000000c7134	bl	0x88904c ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEED2Ev
00000000000c7138	add	x0, sp, #0x130
00000000000c713c	mov	x1, x20
00000000000c7140	bl	0x888e84 ; symbol stub for: __ZNSt3__113basic_istreamIcNS_11char_traitsIcEEED2Ev
00000000000c7144	add	x0, x24, #0x78
00000000000c7148	bl	0x8891c0 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
00000000000c714c	ldur	x0, [x29, #-0x90]
00000000000c7150	cbz	x0, 0xc715c
00000000000c7154	stur	x0, [x29, #-0x88]
00000000000c7158	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000c715c	sub	x8, x29, #0x78
00000000000c7160	str	x8, [sp, #0x130]
00000000000c7164	add	x0, sp, #0x130
00000000000c7168	bl	__ZNSt3__16vectorIN5boost10shared_ptrI7lcfsHitEENS_9allocatorIS4_EEE16__destroy_vectorclB8ue170006Ev
00000000000c716c	ldr	x8, [x19]
00000000000c7170	ldr	x8, [x8, #0x8]
00000000000c7174	mov	x0, x19
00000000000c7178	blr	x8
00000000000c717c	add	sp, sp, #0x280
00000000000c7180	ldp	x29, x30, [sp, #0x50]
00000000000c7184	ldp	x20, x19, [sp, #0x40]
00000000000c7188	ldp	x22, x21, [sp, #0x30]
00000000000c718c	ldp	x24, x23, [sp, #0x20]
00000000000c7190	ldp	x26, x25, [sp, #0x10]
00000000000c7194	ldp	x28, x27, [sp], #0x60
00000000000c7198	ret
; ... (truncated 47 instructions)
```

### `lcfsSearch::RunSearch(ccMoleculeOrReaction const&, std::__1::vector<int, std::__1::allocator<int>> const&, lcfsHitSet&, lcfsRankingMethod, lcfsSearch::genericLabelPolicy, csTimeout*, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>*)`

- **符号原名**：`__ZN10lcfsSearch9RunSearchERK20ccMoleculeOrReactionRKNSt3__16vectorIiNS3_9allocatorIiEEEER10lcfsHitSet17lcfsRankingMethodNS_18genericLabelPolicyEP9csTimeoutPNS3_12basic_stringIcNS3_11char_traitsIcEENS5_IcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：263 行

```asm
00000000000c866c	sub	sp, sp, #0x110
00000000000c8670	stp	x28, x27, [sp, #0xb0]
00000000000c8674	stp	x26, x25, [sp, #0xc0]
00000000000c8678	stp	x24, x23, [sp, #0xd0]
00000000000c867c	stp	x22, x21, [sp, #0xe0]
00000000000c8680	stp	x20, x19, [sp, #0xf0]
00000000000c8684	stp	x29, x30, [sp, #0x100]
00000000000c8688	add	x29, sp, #0x100
00000000000c868c	mov	x20, x5
00000000000c8690	mov	x21, x4
00000000000c8694	mov	x19, x3
00000000000c8698	mov	x23, x2
00000000000c869c	mov	x24, x1
00000000000c86a0	mov	x22, x0
00000000000c86a4	ldr	x8, [x1]
00000000000c86a8	ldr	x8, [x8, #0x130]
00000000000c86ac	mov	x0, x1
00000000000c86b0	blr	x8
00000000000c86b4	cmp	w0, #0x64
00000000000c86b8	b.le	0xc86c4
00000000000c86bc	mov	w0, #0x8
00000000000c86c0	b	0xc89bc
00000000000c86c4	str	w21, [sp, #0xc]
00000000000c86c8	stp	xzr, xzr, [x29, #-0x70]
00000000000c86cc	stur	xzr, [x29, #-0x60]
00000000000c86d0	stp	xzr, xzr, [sp, #0x78]
00000000000c86d4	str	xzr, [sp, #0x88]
00000000000c86d8	sub	x2, x29, #0x70
00000000000c86dc	mov	x0, x22
00000000000c86e0	mov	x1, x24
00000000000c86e4	bl	__ZN10lcfsSearch28ScreenRxnsAgainstUserProductERK20ccMoleculeOrReactionRNSt3__16vectorIiNS3_9allocatorIiEEEE
00000000000c86e8	sub	x3, x29, #0x70
00000000000c86ec	add	x4, sp, #0x78
00000000000c86f0	mov	x0, x22
00000000000c86f4	mov	x1, x24
00000000000c86f8	mov	x2, x23
00000000000c86fc	mov	x5, x20
00000000000c8700	bl	__ZN10lcfsSearch16FilterHitsByABASERK20ccMoleculeOrReactionRKNSt3__16vectorIiNS3_9allocatorIiEEEERS7_RNS4_IN5boost10shared_ptrI14lcfsHitSummaryEENS5_ISE_EEEENS_18genericLabelPolicyE
00000000000c8704	str	w0, [sp, #0x8]
00000000000c8708	stp	xzr, xzr, [sp, #0x60]
00000000000c870c	str	xzr, [sp, #0x70]
00000000000c8710	ldp	x9, x8, [sp, #0x78]
00000000000c8714	sub	x8, x8, x9
00000000000c8718	lsr	x8, x8, #4
00000000000c871c	cmp	w8, #0x1
00000000000c8720	b.lt	0xc88a8
00000000000c8724	mov	x28, #0x0
00000000000c8728	add	x8, sp, #0x30
00000000000c872c	add	x23, x8, #0x8
00000000000c8730	add	x8, sp, #0x20
00000000000c8734	add	x24, x8, #0x8
00000000000c8738	adrp	x25, 2129 ; 0x919000
00000000000c873c	add	x25, x25, #0xa5 ; literal pool for: "csuser"
00000000000c8740	mov	w20, #0x1
00000000000c8744	ldp	x21, x8, [sp, #0x60]
00000000000c8748	cmp	x8, x21
00000000000c874c	b.eq	0xc8770
00000000000c8750	sub	x26, x8, #0x20
00000000000c8754	ldr	x1, [x26, #0x8]
00000000000c8758	mov	x0, x26
00000000000c875c	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE14csGenericValueEENS_19__map_value_compareIS7_S9_NS_4lessIS7_EELb1EEENS5_IS9_EEE7destroyEPNS_11__tree_nodeIS9_PvEE
00000000000c8760	sub	x8, x26, #0x20
00000000000c8764	cmp	x26, x21
00000000000c8768	mov	x26, x8
00000000000c876c	b.ne	0xc8754
00000000000c8770	str	x21, [sp, #0x68]
00000000000c8774	add	x0, sp, #0x48
00000000000c8778	mov	x1, x25
00000000000c877c	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000000c8780	ldr	x8, [sp, #0x78]
00000000000c8784	lsl	x26, x28, #4
00000000000c8788	ldr	x9, [x8, x26]
00000000000c878c	ldp	x8, x9, [x9]
00000000000c8790	stp	x8, x9, [sp, #0x30]
00000000000c8794	cbz	x9, 0xc87a0
00000000000c8798	add	x9, x9, #0x8
00000000000c879c	ldadd	w20, w9, [x9]
00000000000c87a0	ldr	w2, [x8, #0x38]
00000000000c87a4	add	x1, sp, #0x48
00000000000c87a8	add	x3, sp, #0x60
00000000000c87ac	mov	x0, x22
00000000000c87b0	mov	x4, #0x0
00000000000c87b4	mov	x5, #0x0
00000000000c87b8	bl	__ZN10lcfsSearch18SearchNonStructureENSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEiRNS0_6vectorI19lsqlNonStructureHitNS4_IS8_EEEEP9csTimeoutPS6_
00000000000c87bc	cbz	w0, 0xc8814
00000000000c87c0	ldp	x21, x27, [sp, #0x60]
00000000000c87c4	mov	x0, x23
00000000000c87c8	bl	__ZN5boost6detail12shared_countD2Ev
00000000000c87cc	ldrsb	w8, [sp, #0x5f]
00000000000c87d0	tbz	w8, #0x1f, 0xc87dc
00000000000c87d4	ldr	x0, [sp, #0x48]
00000000000c87d8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000c87dc	cmp	x21, x27
00000000000c87e0	b.eq	0xc882c
00000000000c87e4	ldr	x8, [sp, #0x78]
00000000000c87e8	ldr	x21, [x8, x26]
00000000000c87ec	mov	w0, #0x20
00000000000c87f0	bl	0x889298 ; symbol stub for: __Znwm
00000000000c87f4	mov	x26, x0
00000000000c87f8	ldr	x27, [sp, #0x60]
00000000000c87fc	mov	x1, x27
00000000000c8800	bl	__ZNSt3__13mapINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE14csGenericValueNS_4lessIS6_EENS4_INS_4pairIKS6_S7_EEEEEC2B8ue170006ERKSE_
00000000000c8804	ldr	w8, [x27, #0x18]
00000000000c8808	str	w8, [x26, #0x18]
00000000000c880c	str	x26, [x21, #0x10]
00000000000c8810	b	0xc8890
00000000000c8814	mov	x0, x23
00000000000c8818	bl	__ZN5boost6detail12shared_countD2Ev
00000000000c881c	ldrsb	w8, [sp, #0x5f]
00000000000c8820	tbz	w8, #0x1f, 0xc882c
00000000000c8824	ldr	x0, [sp, #0x48]
00000000000c8828	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000c882c	ldr	x8, [sp, #0x78]
00000000000c8830	add	x21, x8, x28, lsl #4
00000000000c8834	ldr	x27, [x21]
00000000000c8838	mov	w0, #0x20
00000000000c883c	bl	0x889298 ; symbol stub for: __Znwm
00000000000c8840	mov	x26, x0
00000000000c8844	stp	xzr, xzr, [x23]
00000000000c8848	str	x23, [sp, #0x30]
00000000000c884c	ldr	x9, [x21]
00000000000c8850	ldp	x8, x9, [x9]
00000000000c8854	stp	x8, x9, [sp, #0x20]
00000000000c8858	cbz	x9, 0xc8864
00000000000c885c	add	x9, x9, #0x8
00000000000c8860	ldadd	w20, w9, [x9]
00000000000c8864	ldr	w21, [x8, #0x38]
00000000000c8868	add	x1, sp, #0x30
00000000000c886c	mov	x0, x26
00000000000c8870	bl	__ZNSt3__13mapINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE14csGenericValueNS_4lessIS6_EENS4_INS_4pairIKS6_S7_EEEEEC2B8ue170006ERKSE_
00000000000c8874	str	w21, [x26, #0x18]
00000000000c8878	str	x26, [x27, #0x10]
00000000000c887c	mov	x0, x24
00000000000c8880	bl	__ZN5boost6detail12shared_countD2Ev
00000000000c8884	ldr	x1, [sp, #0x38]
00000000000c8888	add	x0, sp, #0x30
00000000000c888c	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE14csGenericValueEENS_19__map_value_compareIS7_S9_NS_4lessIS7_EELb1EEENS5_IS9_EEE7destroyEPNS_11__tree_nodeIS9_PvEE
00000000000c8890	add	x28, x28, #0x1
00000000000c8894	ldp	x9, x8, [sp, #0x78]
00000000000c8898	sub	x8, x8, x9
00000000000c889c	lsr	x8, x8, #4
00000000000c88a0	cmp	x28, w8, sxtw
00000000000c88a4	b.lt	0xc8744
00000000000c88a8	add	x1, sp, #0x78
00000000000c88ac	ldr	w2, [sp, #0xc]
00000000000c88b0	bl	__ZN10lcfsSearch8RankHitsERNSt3__16vectorIN5boost10shared_ptrI14lcfsHitSummaryEENS0_9allocatorIS5_EEEE17lcfsRankingMethod
00000000000c88b4	ldp	x25, x8, [sp, #0x78]
00000000000c88b8	sub	x8, x8, x25
00000000000c88bc	lsr	x8, x8, #4
00000000000c88c0	cmp	w8, #0x1
00000000000c88c4	b.lt	0xc8988
00000000000c88c8	mov	x20, #0x0
00000000000c88cc	mov	x23, #0x0
00000000000c88d0	add	x8, sp, #0x30
00000000000c88d4	add	x21, x8, #0x8
00000000000c88d8	add	x8, sp, #0x10
00000000000c88dc	add	x22, x8, #0x8
00000000000c88e0	mov	w24, #0x1
00000000000c88e4	mov	w0, #0x20
00000000000c88e8	bl	0x889298 ; symbol stub for: __Znwm
00000000000c88ec	mov	x1, x0
00000000000c88f0	ldr	x9, [x25, x20]
00000000000c88f4	ldp	x8, x10, [x9]
00000000000c88f8	stp	x8, x10, [sp, #0x30]
00000000000c88fc	cbz	x10, 0xc890c
00000000000c8900	add	x9, x10, #0x8
00000000000c8904	ldadd	w24, w9, [x9]
00000000000c8908	ldr	x9, [x25, x20]
00000000000c890c	ldr	w8, [x8, #0x38]
00000000000c8910	ldp	x10, x11, [x9]
00000000000c8914	stp	x10, x11, [sp, #0x10]
00000000000c8918	cbz	x11, 0xc8944
00000000000c891c	add	x9, x11, #0x8
00000000000c8920	ldadd	w24, w9, [x9]
00000000000c8924	ldr	x11, [sp, #0x18]
00000000000c8928	ldr	x9, [x25, x20]
00000000000c892c	ldr	x9, [x9, #0x10]
00000000000c8930	stp	x10, x11, [x1]
00000000000c8934	cbz	x11, 0xc894c
00000000000c8938	add	x10, x11, #0x8
00000000000c893c	ldadd	w24, w10, [x10]
00000000000c8940	b	0xc894c
00000000000c8944	ldr	x9, [x9, #0x10]
00000000000c8948	stp	x10, xzr, [x1]
00000000000c894c	str	x9, [x1, #0x10]
00000000000c8950	str	w8, [x1, #0x18]
00000000000c8954	mov	x0, x19
00000000000c8958	bl	__ZN10lcfsHitSet6AddHitEP7lcfsHit
00000000000c895c	mov	x0, x22
00000000000c8960	bl	__ZN5boost6detail12shared_countD2Ev
00000000000c8964	mov	x0, x21
00000000000c8968	bl	__ZN5boost6detail12shared_countD2Ev
00000000000c896c	add	x23, x23, #0x1
00000000000c8970	ldp	x25, x8, [sp, #0x78]
00000000000c8974	sub	x8, x8, x25
00000000000c8978	lsr	x8, x8, #4
00000000000c897c	add	x20, x20, #0x10
00000000000c8980	cmp	x23, w8, sxtw
00000000000c8984	b.lt	0xc88e4
00000000000c8988	add	x8, sp, #0x60
00000000000c898c	str	x8, [sp, #0x30]
00000000000c8990	add	x0, sp, #0x30
00000000000c8994	bl	__ZNSt3__16vectorI19lsqlNonStructureHitNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000000c8998	add	x8, sp, #0x78
00000000000c899c	str	x8, [sp, #0x60]
00000000000c89a0	add	x0, sp, #0x60
00000000000c89a4	bl	__ZNSt3__16vectorIN5boost10shared_ptrI14lcfsHitSummaryEENS_9allocatorIS4_EEE16__destroy_vectorclB8ue170006Ev
00000000000c89a8	ldur	x0, [x29, #-0x70]
00000000000c89ac	cbz	x0, 0xc89b8
00000000000c89b0	stur	x0, [x29, #-0x68]
00000000000c89b4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000c89b8	ldr	w0, [sp, #0x8]
00000000000c89bc	ldp	x29, x30, [sp, #0x100]
00000000000c89c0	ldp	x20, x19, [sp, #0xf0]
00000000000c89c4	ldp	x22, x21, [sp, #0xe0]
00000000000c89c8	ldp	x24, x23, [sp, #0xd0]
00000000000c89cc	ldp	x26, x25, [sp, #0xc0]
00000000000c89d0	ldp	x28, x27, [sp, #0xb0]
00000000000c89d4	add	sp, sp, #0x110
00000000000c89d8	ret
00000000000c89dc	b	0xc8a4c
00000000000c89e0	mov	x19, x0
00000000000c89e4	b	0xc8a60
00000000000c89e8	mov	x19, x0
00000000000c89ec	b	0xc8a08
00000000000c89f0	mov	x19, x0
00000000000c89f4	mov	x0, x24
00000000000c89f8	bl	__ZN5boost6detail12shared_countD2Ev
00000000000c89fc	ldr	x1, [sp, #0x38]
00000000000c8a00	add	x0, sp, #0x30
00000000000c8a04	bl	__ZNSt3__16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE14csGenericValueEENS_19__map_value_compareIS7_S9_NS_4lessIS7_EELb1EEENS5_IS9_EEE7destroyEPNS_11__tree_nodeIS9_PvEE
00000000000c8a08	mov	x0, x26
00000000000c8a0c	b	0xc8a44
00000000000c8a10	mov	x19, x0
00000000000c8a14	mov	x0, x22
00000000000c8a18	bl	__ZN5boost6detail12shared_countD2Ev
00000000000c8a1c	mov	x0, x21
00000000000c8a20	bl	__ZN5boost6detail12shared_countD2Ev
00000000000c8a24	b	0xc8a50
00000000000c8a28	b	0xc8a4c
00000000000c8a2c	mov	x19, x0
00000000000c8a30	mov	x0, x23
00000000000c8a34	bl	__ZN5boost6detail12shared_countD2Ev
00000000000c8a38	ldrsb	w8, [sp, #0x5f]
00000000000c8a3c	tbz	w8, #0x1f, 0xc8a50
00000000000c8a40	ldr	x0, [sp, #0x48]
00000000000c8a44	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000c8a48	b	0xc8a50
00000000000c8a4c	mov	x19, x0
00000000000c8a50	add	x8, sp, #0x60
; ... (truncated 13 instructions)
```

### `lcfsSearch::GetCandidateReactions(ccMoleculeOrReaction const&, std::__1::vector<int, std::__1::allocator<int>> const&, lcfsHitSet&, lcfsRankingMethod, lcfsSearch::genericLabelPolicy, csTimeout*, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>*)`

- **符号原名**：`__ZN10lcfsSearch21GetCandidateReactionsERK20ccMoleculeOrReactionRKNSt3__16vectorIiNS3_9allocatorIiEEEER10lcfsHitSet17lcfsRankingMethodNS_18genericLabelPolicyEP9csTimeoutPNS3_12basic_stringIcNS3_11char_traitsIcEENS5_IcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：187 行

```asm
00000000000c8380	sub	sp, sp, #0xa0
00000000000c8384	stp	x28, x27, [sp, #0x40]
00000000000c8388	stp	x26, x25, [sp, #0x50]
00000000000c838c	stp	x24, x23, [sp, #0x60]
00000000000c8390	stp	x22, x21, [sp, #0x70]
00000000000c8394	stp	x20, x19, [sp, #0x80]
00000000000c8398	stp	x29, x30, [sp, #0x90]
00000000000c839c	add	x29, sp, #0x90
00000000000c83a0	stp	w4, w5, [sp]
00000000000c83a4	mov	x21, x3
00000000000c83a8	mov	x24, x2
00000000000c83ac	mov	x22, x1
00000000000c83b0	mov	x23, x0
00000000000c83b4	stp	xzr, xzr, [sp, #0x8]
00000000000c83b8	str	xzr, [sp, #0x18]
00000000000c83bc	ldp	x19, x8, [x3]
00000000000c83c0	cmp	x8, x19
00000000000c83c4	b.eq	0xc83e0
00000000000c83c8	sub	x20, x8, #0x10
00000000000c83cc	sub	x0, x8, #0x8
00000000000c83d0	bl	__ZN5boost6detail12shared_countD2Ev
00000000000c83d4	mov	x8, x20
00000000000c83d8	cmp	x20, x19
00000000000c83dc	b.ne	0xc83c8
00000000000c83e0	str	x19, [x21, #0x8]
00000000000c83e4	adrp	x1, 2298 ; 0x9c2000
00000000000c83e8	add	x1, x1, #0x98
00000000000c83ec	adrp	x2, 2317 ; 0x9d5000
00000000000c83f0	add	x2, x2, #0xc68
00000000000c83f4	mov	x0, x22
00000000000c83f8	mov	x3, #0x0
00000000000c83fc	bl	0x889340 ; symbol stub for: ___dynamic_cast
00000000000c8400	cbz	x0, 0xc8628
00000000000c8404	add	x8, sp, #0x28
00000000000c8408	add	x26, x8, #0x8
00000000000c840c	stp	xzr, xzr, [sp, #0x30]
00000000000c8410	str	x26, [sp, #0x28]
00000000000c8414	str	xzr, [sp, #0x10]
00000000000c8418	ldp	x9, x8, [x24]
00000000000c841c	cmp	x8, x9
00000000000c8420	b.eq	0xc85c0
00000000000c8424	mov	x25, x0
00000000000c8428	mov	x27, #0x0
00000000000c842c	mov	w28, #0x38
00000000000c8430	mov	x0, x25
00000000000c8434	mov	w1, #0x20
00000000000c8438	mov	w2, #0x10
00000000000c843c	mov	w3, #0x0
00000000000c8440	mov	x4, #0x0
00000000000c8444	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
00000000000c8448	ldr	x8, [x24]
00000000000c844c	ldrsw	x9, [x8, x27, lsl #2]
00000000000c8450	ldr	x10, [x0, #0x38]
00000000000c8454	smull	x9, w9, w28
00000000000c8458	ldr	w9, [x10, x9]
00000000000c845c	cbz	w9, 0xc84bc
00000000000c8460	mov	x19, #0x0
00000000000c8464	lsl	x20, x9, #2
00000000000c8468	mov	x0, x25
00000000000c846c	mov	w1, #0x20
00000000000c8470	mov	w2, #0x10
00000000000c8474	mov	w3, #0x0
00000000000c8478	mov	x4, #0x0
00000000000c847c	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
00000000000c8480	ldr	x8, [x24]
00000000000c8484	ldrsw	x8, [x8, x27, lsl #2]
00000000000c8488	ldr	x9, [x0, #0x38]
00000000000c848c	smaddl	x8, w8, w28, x9
00000000000c8490	ldr	x8, [x8, #0x30]
00000000000c8494	ldr	w8, [x8, x19]
00000000000c8498	str	w8, [sp, #0x24]
00000000000c849c	add	x0, sp, #0x28
00000000000c84a0	add	x1, sp, #0x24
00000000000c84a4	add	x2, sp, #0x24
00000000000c84a8	bl	__ZNSt3__16__treeIiNS_4lessIiEENS_9allocatorIiEEE25__emplace_unique_key_argsIiJiEEENS_4pairINS_15__tree_iteratorIiPNS_11__tree_nodeIiPvEElEEbEERKT_DpOT0_
00000000000c84ac	add	x19, x19, #0x4
00000000000c84b0	cmp	x20, x19
00000000000c84b4	b.ne	0xc8468
00000000000c84b8	ldr	x8, [x24]
00000000000c84bc	add	x27, x27, #0x1
00000000000c84c0	ldr	x9, [x24, #0x8]
00000000000c84c4	sub	x8, x9, x8
00000000000c84c8	cmp	x27, x8, asr #2
00000000000c84cc	b.lo	0xc8430
00000000000c84d0	ldr	x28, [sp, #0x28]
00000000000c84d4	cmp	x28, x26
00000000000c84d8	b.eq	0xc85c0
00000000000c84dc	add	x8, sp, #0x8
00000000000c84e0	add	x24, x8, #0x10
00000000000c84e4	mov	x25, #0x7ffffffffffffffc
00000000000c84e8	mov	x27, #0x3fffffffffffffff
00000000000c84ec	ldp	x9, x8, [sp, #0x10]
00000000000c84f0	cmp	x9, x8
00000000000c84f4	b.eq	0xc8508
00000000000c84f8	ldr	w8, [x28, #0x1c]
00000000000c84fc	str	w8, [x9], #0x4
00000000000c8500	str	x9, [sp, #0x10]
00000000000c8504	b	0xc8588
00000000000c8508	ldr	x0, [sp, #0x8]
00000000000c850c	sub	x8, x9, x0
00000000000c8510	asr	x19, x8, #2
00000000000c8514	add	x10, x19, #0x1
00000000000c8518	lsr	x11, x10, #62
00000000000c851c	cbnz	x11, 0xc861c
00000000000c8520	asr	x11, x8, #1
00000000000c8524	cmp	x11, x10
00000000000c8528	csel	x10, x11, x10, hi
00000000000c852c	cmp	x8, x25
00000000000c8530	csel	x1, x10, x27, lo
00000000000c8534	cbz	x1, 0xc854c
00000000000c8538	mov	x0, x24
00000000000c853c	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIiEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
00000000000c8540	mov	x8, x0
00000000000c8544	ldp	x0, x9, [sp, #0x8]
00000000000c8548	b	0xc8550
00000000000c854c	mov	x8, #0x0
00000000000c8550	add	x10, x8, x19, lsl #2
00000000000c8554	ldr	w12, [x28, #0x1c]
00000000000c8558	mov	x11, x10
00000000000c855c	str	w12, [x11], #0x4
00000000000c8560	cmp	x9, x0
00000000000c8564	b.eq	0xc8574
00000000000c8568	ldr	w12, [x9, #-0x4]!
00000000000c856c	str	w12, [x10, #-0x4]!
00000000000c8570	b	0xc8560
00000000000c8574	add	x8, x8, x1, lsl #2
00000000000c8578	stp	x10, x11, [sp, #0x8]
00000000000c857c	str	x8, [sp, #0x18]
00000000000c8580	cbz	x0, 0xc8588
00000000000c8584	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000c8588	ldr	x9, [x28, #0x8]
00000000000c858c	cbz	x9, 0xc85a0
00000000000c8590	mov	x8, x9
00000000000c8594	ldr	x9, [x9]
00000000000c8598	cbnz	x9, 0xc8590
00000000000c859c	b	0xc85b4
00000000000c85a0	ldr	x8, [x28, #0x10]
00000000000c85a4	ldr	x9, [x8]
00000000000c85a8	cmp	x9, x28
00000000000c85ac	mov	x28, x8
00000000000c85b0	b.ne	0xc85a0
00000000000c85b4	mov	x28, x8
00000000000c85b8	cmp	x8, x26
00000000000c85bc	b.ne	0xc84ec
00000000000c85c0	ldr	x1, [sp, #0x30]
00000000000c85c4	add	x0, sp, #0x28
00000000000c85c8	bl	__ZNSt3__16__treeIiNS_4lessIiEENS_9allocatorIiEEE7destroyEPNS_11__tree_nodeIiPvEE
00000000000c85cc	add	x2, sp, #0x8
00000000000c85d0	mov	x0, x23
00000000000c85d4	mov	x1, x22
00000000000c85d8	mov	x3, x21
00000000000c85dc	ldp	w4, w5, [sp]
00000000000c85e0	bl	__ZN10lcfsSearch9RunSearchERK20ccMoleculeOrReactionRKNSt3__16vectorIiNS3_9allocatorIiEEEER10lcfsHitSet17lcfsRankingMethodNS_18genericLabelPolicyEP9csTimeoutPNS3_12basic_stringIcNS3_11char_traitsIcEENS5_IcEEEE
00000000000c85e4	mov	x19, x0
00000000000c85e8	ldr	x0, [sp, #0x8]
00000000000c85ec	cbz	x0, 0xc85f8
00000000000c85f0	str	x0, [sp, #0x10]
00000000000c85f4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000c85f8	mov	x0, x19
00000000000c85fc	ldp	x29, x30, [sp, #0x90]
00000000000c8600	ldp	x20, x19, [sp, #0x80]
00000000000c8604	ldp	x22, x21, [sp, #0x70]
00000000000c8608	ldp	x24, x23, [sp, #0x60]
00000000000c860c	ldp	x26, x25, [sp, #0x50]
00000000000c8610	ldp	x28, x27, [sp, #0x40]
00000000000c8614	add	sp, sp, #0xa0
00000000000c8618	ret
00000000000c861c	add	x0, sp, #0x8
00000000000c8620	bl	__ZNKSt3__16vectorIiNS_9allocatorIiEEE20__throw_length_errorB8ue170006Ev
00000000000c8624	b	0xc862c
00000000000c8628	bl	0x8892c8 ; symbol stub for: ___cxa_bad_cast
00000000000c862c	brk	#0x1
00000000000c8630	mov	x19, x0
00000000000c8634	b	0xc8654
00000000000c8638	b	0xc8644
00000000000c863c	b	0xc8644
00000000000c8640	b	0xc8644
00000000000c8644	mov	x19, x0
00000000000c8648	ldr	x1, [sp, #0x30]
00000000000c864c	add	x0, sp, #0x28
00000000000c8650	bl	__ZNSt3__16__treeIiNS_4lessIiEENS_9allocatorIiEEE7destroyEPNS_11__tree_nodeIiPvEE
00000000000c8654	ldr	x0, [sp, #0x8]
00000000000c8658	cbz	x0, 0xc8664
00000000000c865c	str	x0, [sp, #0x10]
00000000000c8660	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000c8664	mov	x0, x19
00000000000c8668	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `lcfsSearch::getAllReactions(std::__1::vector<boost::shared_ptr<lmsStructureHit>, std::__1::allocator<boost::shared_ptr<lmsStructureHit>>>&, std::__1::vector<lsqlNonStructureHit, std::__1::allocator<lsqlNonStructureHit>>&, csTimeout*, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>*)`

- **符号原名**：`__ZN10lcfsSearch15getAllReactionsERNSt3__16vectorIN5boost10shared_ptrI15lmsStructureHitEENS0_9allocatorIS5_EEEERNS1_I19lsqlNonStructureHitNS6_ISA_EEEEP9csTimeoutPNS0_12basic_stringIcNS0_11char_traitsIcEENS6_IcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：134 行

```asm
00000000000c8b88	sub	sp, sp, #0xe0
00000000000c8b8c	stp	x28, x27, [sp, #0x80]
00000000000c8b90	stp	x26, x25, [sp, #0x90]
00000000000c8b94	stp	x24, x23, [sp, #0xa0]
00000000000c8b98	stp	x22, x21, [sp, #0xb0]
00000000000c8b9c	stp	x20, x19, [sp, #0xc0]
00000000000c8ba0	stp	x29, x30, [sp, #0xd0]
00000000000c8ba4	add	x29, sp, #0xd0
00000000000c8ba8	mov	x20, x4
00000000000c8bac	mov	x21, x3
00000000000c8bb0	mov	x22, x2
00000000000c8bb4	mov	x19, x1
00000000000c8bb8	mov	x23, x0
00000000000c8bbc	stp	xzr, xzr, [sp, #0x60]
00000000000c8bc0	str	xzr, [sp, #0x70]
00000000000c8bc4	ldr	x0, [x0, #0x20]
00000000000c8bc8	add	x1, sp, #0x60
00000000000c8bcc	bl	__ZNK10lsqlSearch9getAllIDsERNSt3__16vectorIiNS0_9allocatorIiEEEE
00000000000c8bd0	ldp	x8, x0, [sp, #0x60]
00000000000c8bd4	cmp	x0, x8
00000000000c8bd8	b.eq	0xc8ce8
00000000000c8bdc	mov	x25, #0x0
00000000000c8be0	add	x26, sp, #0x48
00000000000c8be4	add	x27, sp, #0x18
00000000000c8be8	mov	x0, x8
00000000000c8bec	adrp	x24, 2129 ; 0x919000
00000000000c8bf0	add	x24, x24, #0xa5 ; literal pool for: "csuser"
00000000000c8bf4	stp	xzr, xzr, [sp, #0x50]
00000000000c8bf8	str	xzr, [sp, #0x48]
00000000000c8bfc	ldr	x8, [x23, #0x18]
00000000000c8c00	ldr	w1, [x0, x25, lsl #2]
00000000000c8c04	add	x2, sp, #0x48
00000000000c8c08	mov	x0, x8
00000000000c8c0c	bl	__ZN12lmsMstSearch6SearchEiRNSt3__16vectorIN5boost10shared_ptrI15lmsStructureHitEENS0_9allocatorIS5_EEEE
00000000000c8c10	ldp	x1, x2, [sp, #0x48]
00000000000c8c14	ldr	x3, [x19, #0x8]
00000000000c8c18	sub	x8, x3, x2
00000000000c8c1c	asr	x4, x8, #4
00000000000c8c20	mov	x0, x19
00000000000c8c24	bl	__ZNSt3__16vectorIN5boost10shared_ptrI15lmsStructureHitEENS_9allocatorIS4_EEE18__insert_with_sizeB8ue170006INS_11__wrap_iterIPS4_EESB_EESB_NS9_IPKS4_EET_T0_l
00000000000c8c28	add	x0, sp, #0x30
00000000000c8c2c	mov	x1, x24
00000000000c8c30	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000000c8c34	stp	xzr, xzr, [sp, #0x18]
00000000000c8c38	str	xzr, [sp, #0x28]
00000000000c8c3c	ldrsb	w8, [sp, #0x47]
00000000000c8c40	tbnz	w8, #0x1f, 0xc8c58
00000000000c8c44	ldr	q0, [sp, #0x30]
00000000000c8c48	str	q0, [sp]
00000000000c8c4c	ldr	x8, [sp, #0x40]
00000000000c8c50	str	x8, [sp, #0x10]
00000000000c8c54	b	0xc8c64
00000000000c8c58	ldp	x1, x2, [sp, #0x30]
00000000000c8c5c	mov	x0, sp
00000000000c8c60	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000000c8c64	ldr	x8, [sp, #0x60]
00000000000c8c68	ldr	w2, [x8, x25, lsl #2]
00000000000c8c6c	mov	x1, sp
00000000000c8c70	add	x3, sp, #0x18
00000000000c8c74	mov	x0, x23
00000000000c8c78	mov	x4, x21
00000000000c8c7c	mov	x5, x20
00000000000c8c80	bl	__ZN10lcfsSearch18SearchNonStructureENSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEiRNS0_6vectorI19lsqlNonStructureHitNS4_IS8_EEEEP9csTimeoutPS6_
00000000000c8c84	ldrsb	w8, [sp, #0x17]
00000000000c8c88	tbz	w8, #0x1f, 0xc8c94
00000000000c8c8c	ldr	x0, [sp]
00000000000c8c90	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000c8c94	ldp	x1, x2, [sp, #0x18]
00000000000c8c98	ldr	x3, [x22, #0x8]
00000000000c8c9c	sub	x8, x3, x2
00000000000c8ca0	asr	x4, x8, #5
00000000000c8ca4	mov	x0, x22
00000000000c8ca8	bl	__ZNSt3__16vectorI19lsqlNonStructureHitNS_9allocatorIS1_EEE18__insert_with_sizeB8ue170006INS_11__wrap_iterIPS1_EES8_EES8_NS6_IPKS1_EET_T0_l
00000000000c8cac	stur	x27, [x29, #-0x58]
00000000000c8cb0	sub	x0, x29, #0x58
00000000000c8cb4	bl	__ZNSt3__16vectorI19lsqlNonStructureHitNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000000c8cb8	ldrsb	w8, [sp, #0x47]
00000000000c8cbc	tbz	w8, #0x1f, 0xc8cc8
00000000000c8cc0	ldr	x0, [sp, #0x30]
00000000000c8cc4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000c8cc8	str	x26, [sp, #0x30]
00000000000c8ccc	add	x0, sp, #0x30
00000000000c8cd0	bl	__ZNSt3__16vectorIN5boost10shared_ptrI15lmsStructureHitEENS_9allocatorIS4_EEE16__destroy_vectorclB8ue170006Ev
00000000000c8cd4	add	x25, x25, #0x1
00000000000c8cd8	ldp	x0, x8, [sp, #0x60]
00000000000c8cdc	sub	x8, x8, x0
00000000000c8ce0	cmp	x25, x8, asr #2
00000000000c8ce4	b.lo	0xc8bf4
00000000000c8ce8	ldp	x19, x20, [x19]
00000000000c8cec	cbz	x0, 0xc8cf8
00000000000c8cf0	str	x0, [sp, #0x68]
00000000000c8cf4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000c8cf8	sub	x8, x20, x19
00000000000c8cfc	lsr	x0, x8, #4
00000000000c8d00	ldp	x29, x30, [sp, #0xd0]
00000000000c8d04	ldp	x20, x19, [sp, #0xc0]
00000000000c8d08	ldp	x22, x21, [sp, #0xb0]
00000000000c8d0c	ldp	x24, x23, [sp, #0xa0]
00000000000c8d10	ldp	x26, x25, [sp, #0x90]
00000000000c8d14	ldp	x28, x27, [sp, #0x80]
00000000000c8d18	add	sp, sp, #0xe0
00000000000c8d1c	ret
00000000000c8d20	mov	x19, x0
00000000000c8d24	b	0xc8d88
00000000000c8d28	b	0xc8d2c
00000000000c8d2c	mov	x19, x0
00000000000c8d30	b	0xc8d48
00000000000c8d34	mov	x19, x0
00000000000c8d38	ldrsb	w8, [sp, #0x17]
00000000000c8d3c	tbz	w8, #0x1f, 0xc8d48
00000000000c8d40	ldr	x0, [sp]
00000000000c8d44	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000c8d48	add	x8, sp, #0x18
00000000000c8d4c	stur	x8, [x29, #-0x58]
00000000000c8d50	sub	x0, x29, #0x58
00000000000c8d54	bl	__ZNSt3__16vectorI19lsqlNonStructureHitNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000000c8d58	ldrsb	w8, [sp, #0x47]
00000000000c8d5c	tbz	w8, #0x1f, 0xc8d78
00000000000c8d60	ldr	x0, [sp, #0x30]
00000000000c8d64	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000c8d68	b	0xc8d78
00000000000c8d6c	b	0xc8d74
00000000000c8d70	b	0xc8d74
00000000000c8d74	mov	x19, x0
00000000000c8d78	add	x8, sp, #0x48
00000000000c8d7c	str	x8, [sp, #0x30]
00000000000c8d80	add	x0, sp, #0x30
00000000000c8d84	bl	__ZNSt3__16vectorIN5boost10shared_ptrI15lmsStructureHitEENS_9allocatorIS4_EEE16__destroy_vectorclB8ue170006Ev
00000000000c8d88	ldr	x0, [sp, #0x60]
00000000000c8d8c	cbz	x0, 0xc8d98
00000000000c8d90	str	x0, [sp, #0x68]
00000000000c8d94	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000c8d98	mov	x0, x19
00000000000c8d9c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `lcfsSearch::lcfsSearch(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, bool, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, bool, bool)`

- **符号原名**：`__ZN10lcfsSearchC2ENSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEbS6_bb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：130 行

```asm
00000000000c6728	stp	x28, x27, [sp, #-0x60]!
00000000000c672c	stp	x26, x25, [sp, #0x10]
00000000000c6730	stp	x24, x23, [sp, #0x20]
00000000000c6734	stp	x22, x21, [sp, #0x30]
00000000000c6738	stp	x20, x19, [sp, #0x40]
00000000000c673c	stp	x29, x30, [sp, #0x50]
00000000000c6740	add	x29, sp, #0x50
00000000000c6744	mov	x22, x5
00000000000c6748	mov	x24, x4
00000000000c674c	mov	x23, x3
00000000000c6750	mov	x25, x2
00000000000c6754	mov	x26, x1
00000000000c6758	mov	x19, x0
00000000000c675c	add	x21, x0, #0x18
00000000000c6760	mov	x20, x0
00000000000c6764	str	xzr, [x20, #0x20]!
00000000000c6768	movi.2d	v0, #0000000000000000
00000000000c676c	stp	q0, q0, [x0]
00000000000c6770	strb	w5, [x0, #0x28]
00000000000c6774	mov	w0, #0x50
00000000000c6778	bl	0x889298 ; symbol stub for: __Znwm
00000000000c677c	mov	x27, x0
00000000000c6780	add	x0, x0, #0x8
00000000000c6784	bl	__ZN2cs14SingleThreadedC2Ev
00000000000c6788	str	xzr, [x27]
00000000000c678c	str	x27, [x21]
00000000000c6790	mov	x0, x27
00000000000c6794	mov	x1, x26
00000000000c6798	mov	x2, x22
00000000000c679c	mov	x3, x25
00000000000c67a0	bl	__ZN12lmsMstSearch4OpenERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEbb
00000000000c67a4	mov	w0, #0x10
00000000000c67a8	bl	0x889298 ; symbol stub for: __Znwm
00000000000c67ac	stp	xzr, xzr, [x0]
00000000000c67b0	eor	w3, w24, #0x1
00000000000c67b4	str	x0, [x20]
00000000000c67b8	mov	x1, x23
00000000000c67bc	mov	x2, x22
00000000000c67c0	bl	__ZN10lsqlSearch4OpenERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEbb
00000000000c67c4	mov	x0, x19
00000000000c67c8	ldp	x29, x30, [sp, #0x50]
00000000000c67cc	ldp	x20, x19, [sp, #0x40]
00000000000c67d0	ldp	x22, x21, [sp, #0x30]
00000000000c67d4	ldp	x24, x23, [sp, #0x20]
00000000000c67d8	ldp	x26, x25, [sp, #0x10]
00000000000c67dc	ldp	x28, x27, [sp], #0x60
00000000000c67e0	ret
00000000000c67e4	b	0xc67e8
00000000000c67e8	mov	x22, x0
00000000000c67ec	cmp	w1, #0x2
00000000000c67f0	b.ne	0xc6914
00000000000c67f4	mov	x0, x22
00000000000c67f8	bl	0x8892d4 ; symbol stub for: ___cxa_begin_catch
00000000000c67fc	mov	x22, x0
00000000000c6800	mov	x0, x21
00000000000c6804	bl	__Z13DeleteAndNullI12lmsMstSearchEvRPT_
00000000000c6808	mov	x0, x20
00000000000c680c	bl	__Z13DeleteAndNullI10lsqlSearchEvRPT_
00000000000c6810	mov	w0, #0x18
00000000000c6814	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
00000000000c6818	mov	x20, x0
00000000000c681c	ldr	x8, [x22]
00000000000c6820	ldr	x8, [x8, #0x10]
00000000000c6824	mov	x0, x22
00000000000c6828	blr	x8
00000000000c682c	mov	x2, x0
00000000000c6830	mov	x0, x20
00000000000c6834	mov	w1, #0x3
00000000000c6838	bl	__ZN13lcfsExceptionC2E14lcfsReturnCodePKc
00000000000c683c	adrp	x1, 2296 ; 0x9be000
00000000000c6840	add	x1, x1, #0xe30
00000000000c6844	adrp	x2, 0 ; 0xc6000
00000000000c6848	add	x2, x2, #0x934
00000000000c684c	mov	x0, x20
00000000000c6850	bl	0x889334 ; symbol stub for: ___cxa_throw
00000000000c6854	b	0xc68f8
00000000000c6858	mov	x22, x0
00000000000c685c	b	0xc686c
00000000000c6860	mov	x22, x0
00000000000c6864	mov	x0, x20
00000000000c6868	bl	0x8892ec ; symbol stub for: ___cxa_free_exception
00000000000c686c	bl	0x8892e0 ; symbol stub for: ___cxa_end_catch
00000000000c6870	b	0xc6914
00000000000c6874	mov	x23, x1
00000000000c6878	mov	x22, x0
00000000000c687c	mov	x0, x27
00000000000c6880	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000c6884	b	0xc6890
00000000000c6888	mov	x23, x1
00000000000c688c	mov	x22, x0
00000000000c6890	cmp	w23, #0x1
00000000000c6894	b.ne	0xc6914
00000000000c6898	mov	x0, x22
00000000000c689c	bl	0x8892d4 ; symbol stub for: ___cxa_begin_catch
00000000000c68a0	mov	x22, x0
00000000000c68a4	mov	x0, x21
00000000000c68a8	bl	__Z13DeleteAndNullI12lmsMstSearchEvRPT_
00000000000c68ac	mov	x0, x20
00000000000c68b0	bl	__Z13DeleteAndNullI10lsqlSearchEvRPT_
00000000000c68b4	mov	w0, #0x18
00000000000c68b8	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
00000000000c68bc	mov	x20, x0
00000000000c68c0	ldr	x8, [x22]
00000000000c68c4	ldr	x8, [x8, #0x10]
00000000000c68c8	mov	x0, x22
00000000000c68cc	blr	x8
00000000000c68d0	mov	x2, x0
00000000000c68d4	mov	x0, x20
00000000000c68d8	mov	w1, #0x2
00000000000c68dc	bl	__ZN13lcfsExceptionC2E14lcfsReturnCodePKc
00000000000c68e0	adrp	x1, 2296 ; 0x9be000
00000000000c68e4	add	x1, x1, #0xe30
00000000000c68e8	adrp	x2, 0 ; 0xc6000
00000000000c68ec	add	x2, x2, #0x934
00000000000c68f0	mov	x0, x20
00000000000c68f4	bl	0x889334 ; symbol stub for: ___cxa_throw
00000000000c68f8	brk	#0x1
00000000000c68fc	mov	x22, x0
00000000000c6900	b	0xc6910
00000000000c6904	mov	x22, x0
00000000000c6908	mov	x0, x20
00000000000c690c	bl	0x8892ec ; symbol stub for: ___cxa_free_exception
00000000000c6910	bl	0x8892e0 ; symbol stub for: ___cxa_end_catch
00000000000c6914	ldrsb	w8, [x19, #0x17]
00000000000c6918	tbz	w8, #0x1f, 0xc6924
00000000000c691c	ldr	x0, [x19]
00000000000c6920	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000c6924	mov	x0, x22
00000000000c6928	bl	0x888b00 ; symbol stub for: __Unwind_Resume
00000000000c692c	bl	___clang_call_terminate
```

### `lcfsSearch::RankHits(std::__1::vector<boost::shared_ptr<lcfsHitSummary>, std::__1::allocator<boost::shared_ptr<lcfsHitSummary>>>&, lcfsRankingMethod)`

- **符号原名**：`__ZN10lcfsSearch8RankHitsERNSt3__16vectorIN5boost10shared_ptrI14lcfsHitSummaryEENS0_9allocatorIS5_EEEE17lcfsRankingMethod`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：95 行

```asm
00000000000c6c38	sub	sp, sp, #0x50
00000000000c6c3c	stp	x24, x23, [sp, #0x10]
00000000000c6c40	stp	x22, x21, [sp, #0x20]
00000000000c6c44	stp	x20, x19, [sp, #0x30]
00000000000c6c48	stp	x29, x30, [sp, #0x40]
00000000000c6c4c	add	x29, sp, #0x40
00000000000c6c50	mov	x21, x2
00000000000c6c54	mov	x20, x1
00000000000c6c58	ldp	x22, x23, [x1]
00000000000c6c5c	adrp	x8, 0 ; 0xc6000
00000000000c6c60	add	x8, x8, #0xa10
00000000000c6c64	str	x8, [sp, #0x8]
00000000000c6c68	sub	x8, x23, x22
00000000000c6c6c	asr	x24, x8, #4
00000000000c6c70	cmp	x8, #0x1
00000000000c6c74	b.lt	0xc6c8c
00000000000c6c78	mov	x0, x24
00000000000c6c7c	bl	__ZNSt3__120get_temporary_bufferB8ue170006IN5boost10shared_ptrI14lcfsHitSummaryEEEENS_4pairIPT_lEEl
00000000000c6c80	mov	x19, x0
00000000000c6c84	mov	x5, x1
00000000000c6c88	b	0xc6c94
00000000000c6c8c	mov	x19, #0x0
00000000000c6c90	mov	x5, #0x0
00000000000c6c94	add	x2, sp, #0x8
00000000000c6c98	mov	x0, x22
00000000000c6c9c	mov	x1, x23
00000000000c6ca0	mov	x3, x24
00000000000c6ca4	mov	x4, x19
00000000000c6ca8	bl	__ZNSt3__113__stable_sortINS_17_ClassicAlgPolicyERPFbRKN5boost10shared_ptrI14lcfsHitSummaryEES7_ENS_11__wrap_iterIPS5_EEEEvT1_SE_T0_NS_15iterator_traitsISE_E15difference_typeEPNSH_10value_typeEl
00000000000c6cac	cbz	x19, 0xc6cb8
00000000000c6cb0	mov	x0, x19
00000000000c6cb4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000c6cb8	cbnz	w21, 0xc6d7c
00000000000c6cbc	ldp	x21, x22, [x20]
00000000000c6cc0	adrp	x8, 0 ; 0xc6000
00000000000c6cc4	add	x8, x8, #0xbf0
00000000000c6cc8	str	x8, [sp, #0x8]
00000000000c6ccc	sub	x8, x22, x21
00000000000c6cd0	asr	x23, x8, #4
00000000000c6cd4	cmp	x8, #0x1
00000000000c6cd8	b.lt	0xc6cf0
00000000000c6cdc	mov	x0, x23
00000000000c6ce0	bl	__ZNSt3__120get_temporary_bufferB8ue170006IN5boost10shared_ptrI14lcfsHitSummaryEEEENS_4pairIPT_lEEl
00000000000c6ce4	mov	x19, x0
00000000000c6ce8	mov	x5, x1
00000000000c6cec	b	0xc6cf8
00000000000c6cf0	mov	x19, #0x0
00000000000c6cf4	mov	x5, #0x0
00000000000c6cf8	add	x2, sp, #0x8
00000000000c6cfc	mov	x0, x21
00000000000c6d00	mov	x1, x22
00000000000c6d04	mov	x3, x23
00000000000c6d08	mov	x4, x19
00000000000c6d0c	bl	__ZNSt3__113__stable_sortINS_17_ClassicAlgPolicyERPFbRKN5boost10shared_ptrI14lcfsHitSummaryEES7_ENS_11__wrap_iterIPS5_EEEEvT1_SE_T0_NS_15iterator_traitsISE_E15difference_typeEPNSH_10value_typeEl
00000000000c6d10	cbz	x19, 0xc6d1c
00000000000c6d14	mov	x0, x19
00000000000c6d18	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000c6d1c	ldp	x21, x20, [x20]
00000000000c6d20	adrp	x8, 0 ; 0xc6000
00000000000c6d24	add	x8, x8, #0xc14
00000000000c6d28	str	x8, [sp, #0x8]
00000000000c6d2c	sub	x8, x20, x21
00000000000c6d30	asr	x22, x8, #4
00000000000c6d34	cmp	x8, #0x1
00000000000c6d38	b.lt	0xc6d50
00000000000c6d3c	mov	x0, x22
00000000000c6d40	bl	__ZNSt3__120get_temporary_bufferB8ue170006IN5boost10shared_ptrI14lcfsHitSummaryEEEENS_4pairIPT_lEEl
00000000000c6d44	mov	x19, x0
00000000000c6d48	mov	x5, x1
00000000000c6d4c	b	0xc6d58
00000000000c6d50	mov	x19, #0x0
00000000000c6d54	mov	x5, #0x0
00000000000c6d58	add	x2, sp, #0x8
00000000000c6d5c	mov	x0, x21
00000000000c6d60	mov	x1, x20
00000000000c6d64	mov	x3, x22
00000000000c6d68	mov	x4, x19
00000000000c6d6c	bl	__ZNSt3__113__stable_sortINS_17_ClassicAlgPolicyERPFbRKN5boost10shared_ptrI14lcfsHitSummaryEES7_ENS_11__wrap_iterIPS5_EEEEvT1_SE_T0_NS_15iterator_traitsISE_E15difference_typeEPNSH_10value_typeEl
00000000000c6d70	cbz	x19, 0xc6d7c
00000000000c6d74	mov	x0, x19
00000000000c6d78	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000c6d7c	ldp	x29, x30, [sp, #0x40]
00000000000c6d80	ldp	x20, x19, [sp, #0x30]
00000000000c6d84	ldp	x22, x21, [sp, #0x20]
00000000000c6d88	ldp	x24, x23, [sp, #0x10]
00000000000c6d8c	add	sp, sp, #0x50
00000000000c6d90	ret
00000000000c6d94	b	0xc6d9c
00000000000c6d98	b	0xc6d9c
00000000000c6d9c	mov	x20, x0
00000000000c6da0	cbz	x19, 0xc6dac
00000000000c6da4	mov	x0, x19
00000000000c6da8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000c6dac	mov	x0, x20
00000000000c6db0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `lcfsSearch::Search(int, std::__1::vector<boost::shared_ptr<lmsStructureHit>, std::__1::allocator<boost::shared_ptr<lmsStructureHit>>>&, std::__1::vector<lsqlNonStructureHit, std::__1::allocator<lsqlNonStructureHit>>&, csTimeout*, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>*)`

- **符号原名**：`__ZN10lcfsSearch6SearchEiRNSt3__16vectorIN5boost10shared_ptrI15lmsStructureHitEENS0_9allocatorIS5_EEEERNS1_I19lsqlNonStructureHitNS6_ISA_EEEEP9csTimeoutPNS0_12basic_stringIcNS0_11char_traitsIcEENS6_IcEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：64 行

```asm
00000000000c8a88	sub	sp, sp, #0x70
00000000000c8a8c	stp	x24, x23, [sp, #0x30]
00000000000c8a90	stp	x22, x21, [sp, #0x40]
00000000000c8a94	stp	x20, x19, [sp, #0x50]
00000000000c8a98	stp	x29, x30, [sp, #0x60]
00000000000c8a9c	add	x29, sp, #0x60
00000000000c8aa0	mov	x20, x5
00000000000c8aa4	mov	x21, x4
00000000000c8aa8	mov	x22, x3
00000000000c8aac	mov	x23, x1
00000000000c8ab0	mov	x24, x0
00000000000c8ab4	ldr	x0, [x0, #0x18]
00000000000c8ab8	bl	__ZN12lmsMstSearch6SearchEiRNSt3__16vectorIN5boost10shared_ptrI15lmsStructureHitEENS0_9allocatorIS5_EEEE
00000000000c8abc	mov	x19, x0
00000000000c8ac0	cbz	w0, 0xc8b38
00000000000c8ac4	adrp	x1, 2129 ; 0x919000
00000000000c8ac8	add	x1, x1, #0xa5 ; literal pool for: "csuser"
00000000000c8acc	add	x0, sp, #0x18
00000000000c8ad0	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000000c8ad4	ldrsb	w8, [sp, #0x2f]
00000000000c8ad8	tbnz	w8, #0x1f, 0xc8af0
00000000000c8adc	ldur	q0, [sp, #0x18]
00000000000c8ae0	str	q0, [sp]
00000000000c8ae4	ldr	x8, [sp, #0x28]
00000000000c8ae8	str	x8, [sp, #0x10]
00000000000c8aec	b	0xc8afc
00000000000c8af0	ldp	x1, x2, [sp, #0x18]
00000000000c8af4	mov	x0, sp
00000000000c8af8	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE25__init_copy_ctor_externalEPKcm
00000000000c8afc	mov	x1, sp
00000000000c8b00	mov	x0, x24
00000000000c8b04	mov	x2, x23
00000000000c8b08	mov	x3, x22
00000000000c8b0c	mov	x4, x21
00000000000c8b10	mov	x5, x20
00000000000c8b14	bl	__ZN10lcfsSearch18SearchNonStructureENSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEiRNS0_6vectorI19lsqlNonStructureHitNS4_IS8_EEEEP9csTimeoutPS6_
00000000000c8b18	ldrsb	w8, [sp, #0x17]
00000000000c8b1c	tbz	w8, #0x1f, 0xc8b28
00000000000c8b20	ldr	x0, [sp]
00000000000c8b24	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000c8b28	ldrsb	w8, [sp, #0x2f]
00000000000c8b2c	tbz	w8, #0x1f, 0xc8b38
00000000000c8b30	ldr	x0, [sp, #0x18]
00000000000c8b34	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000c8b38	mov	x0, x19
00000000000c8b3c	ldp	x29, x30, [sp, #0x60]
00000000000c8b40	ldp	x20, x19, [sp, #0x50]
00000000000c8b44	ldp	x22, x21, [sp, #0x40]
00000000000c8b48	ldp	x24, x23, [sp, #0x30]
00000000000c8b4c	add	sp, sp, #0x70
00000000000c8b50	ret
00000000000c8b54	mov	x19, x0
00000000000c8b58	b	0xc8b70
00000000000c8b5c	mov	x19, x0
00000000000c8b60	ldrsb	w8, [sp, #0x17]
00000000000c8b64	tbz	w8, #0x1f, 0xc8b70
00000000000c8b68	ldr	x0, [sp]
00000000000c8b6c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000c8b70	ldrsb	w8, [sp, #0x2f]
00000000000c8b74	tbz	w8, #0x1f, 0xc8b80
00000000000c8b78	ldr	x0, [sp, #0x18]
00000000000c8b7c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000c8b80	mov	x0, x19
00000000000c8b84	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `lcfsSearch::ScreenRxnsAgainstUserProduct(ccMoleculeOrReaction const&, std::__1::vector<int, std::__1::allocator<int>>&)`

- **符号原名**：`__ZN10lcfsSearch28ScreenRxnsAgainstUserProductERK20ccMoleculeOrReactionRNSt3__16vectorIiNS3_9allocatorIiEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：51 行

```asm
00000000000c8de0	sub	sp, sp, #0x50
00000000000c8de4	stp	x24, x23, [sp, #0x10]
00000000000c8de8	stp	x22, x21, [sp, #0x20]
00000000000c8dec	stp	x20, x19, [sp, #0x30]
00000000000c8df0	stp	x29, x30, [sp, #0x40]
00000000000c8df4	add	x29, sp, #0x40
00000000000c8df8	mov	x19, x2
00000000000c8dfc	mov	x20, x1
00000000000c8e00	mov	x21, x0
00000000000c8e04	adrp	x23, 2349 ; 0x9f5000
00000000000c8e08	ldr	x0, [x23, #0x330]
00000000000c8e0c	cbnz	x0, 0xc8e5c
00000000000c8e10	adrp	x0, 2337 ; 0x9e9000
00000000000c8e14	add	x0, x0, #0x928
00000000000c8e18	str	x0, [sp, #0x8]
00000000000c8e1c	bl	0x889838 ; symbol stub for: _pthread_mutex_lock
00000000000c8e20	mov	w0, #0x20
00000000000c8e24	bl	0x889298 ; symbol stub for: __Znwm
00000000000c8e28	mov	x22, x0
00000000000c8e2c	mov	x1, x21
00000000000c8e30	bl	__ZN13lcfsRxnScreenC1EP10lcfsSearch
00000000000c8e34	ldr	x0, [x23, #0x330]
00000000000c8e38	str	x22, [x23, #0x330]
00000000000c8e3c	cbz	x0, 0xc8e4c
00000000000c8e40	ldr	x8, [x0]
00000000000c8e44	ldr	x8, [x8, #0x8]
00000000000c8e48	blr	x8
00000000000c8e4c	adrp	x0, 2337 ; 0x9e9000
00000000000c8e50	add	x0, x0, #0x928
00000000000c8e54	bl	0x889844 ; symbol stub for: _pthread_mutex_unlock
00000000000c8e58	ldr	x0, [x23, #0x330]
00000000000c8e5c	mov	x1, x20
00000000000c8e60	mov	x2, x19
00000000000c8e64	bl	__ZN13lcfsRxnScreen16ScreenUserTargetERK20ccMoleculeOrReactionRNSt3__16vectorIiNS3_9allocatorIiEEEE
00000000000c8e68	mov	w0, #0x0
00000000000c8e6c	ldp	x29, x30, [sp, #0x40]
00000000000c8e70	ldp	x20, x19, [sp, #0x30]
00000000000c8e74	ldp	x22, x21, [sp, #0x20]
00000000000c8e78	ldp	x24, x23, [sp, #0x10]
00000000000c8e7c	add	sp, sp, #0x50
00000000000c8e80	ret
00000000000c8e84	bl	___clang_call_terminate
00000000000c8e88	mov	x19, x0
00000000000c8e8c	mov	x0, x22
00000000000c8e90	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000c8e94	b	0xc8e9c
00000000000c8e98	mov	x19, x0
00000000000c8e9c	add	x0, sp, #0x8
00000000000c8ea0	bl	__ZN2cs21CriticalSectionLockerD1Ev
00000000000c8ea4	mov	x0, x19
00000000000c8ea8	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `lcfsSearch::SearchNonStructure(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>, int, std::__1::vector<lsqlNonStructureHit, std::__1::allocator<lsqlNonStructureHit>>&, csTimeout*, std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>>*)`

- **符号原名**：`__ZN10lcfsSearch18SearchNonStructureENSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEiRNS0_6vectorI19lsqlNonStructureHitNS4_IS8_EEEEP9csTimeoutPS6_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：36 行

```asm
00000000000c6980	sub	sp, sp, #0x30
00000000000c6984	stp	x20, x19, [sp, #0x10]
00000000000c6988	stp	x29, x30, [sp, #0x20]
00000000000c698c	add	x29, sp, #0x20
00000000000c6990	mov	x19, x5
00000000000c6994	ldr	x0, [x0, #0x20]
00000000000c6998	add	x5, sp, #0xf
00000000000c699c	bl	__ZN10lsqlSearch6SearchERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEiRNS0_6vectorI19lsqlNonStructureHitNS4_ISA_EEEEP9csTimeoutPb
00000000000c69a0	ldrb	w8, [sp, #0xf]
00000000000c69a4	cbnz	w8, 0xc69b8
00000000000c69a8	ldp	x29, x30, [sp, #0x20]
00000000000c69ac	ldp	x20, x19, [sp, #0x10]
00000000000c69b0	add	sp, sp, #0x30
00000000000c69b4	ret
00000000000c69b8	cbz	x19, 0xc69cc
00000000000c69bc	adrp	x1, 2131 ; 0x919000
00000000000c69c0	add	x1, x1, #0x90 ; literal pool for: "MST search timed out"
00000000000c69c4	mov	x0, x19
00000000000c69c8	bl	0x888cf8 ; symbol stub for: __ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6assignEPKc
00000000000c69cc	mov	w0, #0x18
00000000000c69d0	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
00000000000c69d4	mov	x19, x0
00000000000c69d8	mov	w1, #0x5
00000000000c69dc	mov	x2, #0x0
00000000000c69e0	bl	__ZN13lcfsExceptionC1E14lcfsReturnCodePKc
00000000000c69e4	adrp	x1, 2296 ; 0x9be000
00000000000c69e8	add	x1, x1, #0xe30
00000000000c69ec	adrp	x2, 0 ; 0xc6000
00000000000c69f0	add	x2, x2, #0x934
00000000000c69f4	mov	x0, x19
00000000000c69f8	bl	0x889334 ; symbol stub for: ___cxa_throw
00000000000c69fc	mov	x20, x0
00000000000c6a00	mov	x0, x19
00000000000c6a04	bl	0x8892ec ; symbol stub for: ___cxa_free_exception
00000000000c6a08	mov	x0, x20
00000000000c6a0c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `lcfsSearch::~lcfsSearch()`

- **符号原名**：`__ZN10lcfsSearchD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：16 行

```asm
00000000000c693c	stp	x20, x19, [sp, #-0x20]!
00000000000c6940	stp	x29, x30, [sp, #0x10]
00000000000c6944	add	x29, sp, #0x10
00000000000c6948	mov	x19, x0
00000000000c694c	add	x0, x0, #0x18
00000000000c6950	bl	__Z13DeleteAndNullI12lmsMstSearchEvRPT_
00000000000c6954	add	x0, x19, #0x20
00000000000c6958	bl	__Z13DeleteAndNullI10lsqlSearchEvRPT_
00000000000c695c	ldrsb	w8, [x19, #0x17]
00000000000c6960	tbz	w8, #0x1f, 0xc696c
00000000000c6964	ldr	x0, [x19]
00000000000c6968	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000c696c	mov	x0, x19
00000000000c6970	ldp	x29, x30, [sp, #0x10]
00000000000c6974	ldp	x20, x19, [sp], #0x20
00000000000c6978	ret
```

### `lcfsSearch::Cleanup()`

- **符号原名**：`__ZN10lcfsSearch7CleanupEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：10 行

```asm
00000000000c6690	stp	x20, x19, [sp, #-0x20]!
00000000000c6694	stp	x29, x30, [sp, #0x10]
00000000000c6698	add	x29, sp, #0x10
00000000000c669c	mov	x19, x0
00000000000c66a0	add	x0, x0, #0x18
00000000000c66a4	bl	__Z13DeleteAndNullI12lmsMstSearchEvRPT_
00000000000c66a8	add	x0, x19, #0x20
00000000000c66ac	ldp	x29, x30, [sp, #0x10]
00000000000c66b0	ldp	x20, x19, [sp], #0x20
00000000000c66b4	b	__Z13DeleteAndNullI10lsqlSearchEvRPT_
```

