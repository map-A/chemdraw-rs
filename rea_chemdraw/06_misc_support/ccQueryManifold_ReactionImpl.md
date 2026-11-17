# 类反汇编规范：`ccQueryManifold_ReactionImpl`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：20

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ccQueryManifold_ReactionImpl::ccQueryManifold_ReactionImpl(ccSearchOptions*, ccReaction const*, TransferOwnership)` | 46 | Complex |
| `ccQueryManifold_ReactionImpl::ccQueryManifold_ReactionImpl(ccSearchOptions*, ccReaction const*, TransferOwnership)` | 1 | Trivial/Inline |
| `ccQueryManifold_ReactionImpl::ccQueryManifold_ReactionImpl(ccQueryManifold_ReactionImpl const&)` | 220 | Complex |
| `ccQueryManifold_ReactionImpl::ccQueryManifold_ReactionImpl(ccQueryManifold_ReactionImpl const&)` | 1 | Trivial/Inline |
| `ccQueryManifold_ReactionImpl::~ccQueryManifold_ReactionImpl()` | 65 | Complex |
| `ccQueryManifold_ReactionImpl::~ccQueryManifold_ReactionImpl()` | 1 | Trivial/Inline |
| `ccQueryManifold_ReactionImpl::~ccQueryManifold_ReactionImpl()` | 5 | Medium |
| `ccQueryManifold_ReactionImpl::SetMol(ccSearchOptions*, ccMoleculeOrReaction const*, TransferOwnership)` | 102 | Complex |
| `ccQueryManifold_ReactionImpl::AppendUnitCodeForMols(std::__1::vector<std::__1::multiset<std::__1::vector<unsigned char, std::__1::allocator<unsigned char>>, std::__1::less<std::__1::vector<unsigned char, std::__1::allocator<unsigned char>>>, std::__1::allocator<std::__1::vector<unsigned char, std::__1::allocator<unsigned char>>>>, std::__1::allocator<std::__1::multiset<std::__1::vector<unsigned char, std::__1::allocator<unsigned char>>, std::__1::less<std::__1::vector<unsigned char, std::__1::allocator<unsigned char>>>, std::__1::allocator<std::__1::vector<unsigned char, std::__1::allocator<unsigned char>>>>>>&, std::__1::__wrap_iter<ccMolecule* const*>, std::__1::__wrap_iter<ccMolecule* const*>, std::__1::map<ccMolecule*, int, std::__1::less<ccMolecule*>, std::__1::allocator<std::__1::pair<ccMolecule* const, int>>>&, std::__1::vector<int, std::__1::allocator<int>>&) const` | 71 | Complex |
| `ccQueryManifold_ReactionImpl::Normalize(unsigned short, ccQueryManifold::QMPhase, ccErr**) const` | 606 | Complex |
| `ccQueryManifold_ReactionImpl::GetAtomMap(int, ccMolecule const*) const` | 32 | Medium |
| `ccQueryManifold_ReactionImpl::GetBondMap(int, ccMolecule const*) const` | 32 | Medium |
| `ccQueryManifold_ReactionImpl::SetSearchOptions(ccSearchOptions*)` | 22 | Medium |
| `ccQueryManifold_ReactionImpl::Clone() const` | 18 | Medium |
| `ccQueryManifold_ReactionImpl::GetOriginalMol() const` | 2 | Trivial/Inline |
| `ccQueryManifold_ReactionImpl::NumInManifold() const` | 4 | Trivial/Inline |
| `ccQueryManifold_ReactionImpl::GetMember(int) const` | 81 | Complex |
| `ccQueryManifold_ReactionImpl::UseForScreening(int) const` | 84 | Complex |
| `ccQueryManifold_ReactionImpl::UseForSearching(int) const` | 8 | Medium |
| `ccQueryManifold_ReactionImpl::ccQueryManifold_ReactionImpl(ccSearchOptions*, ccReaction const*, TransferOwnership) (.cold.1)` | 22 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ccQueryManifold_ReactionImpl::Normalize(unsigned short, ccQueryManifold::QMPhase, ccErr**) const`

- **符号原名**：`__ZNK28ccQueryManifold_ReactionImpl9NormalizeEtN15ccQueryManifold7QMPhaseEPP5ccErr`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：606 行

```asm
00000000000ecaa4	sub	sp, sp, #0x140
00000000000ecaa8	stp	x28, x27, [sp, #0xe0]
00000000000ecaac	stp	x26, x25, [sp, #0xf0]
00000000000ecab0	stp	x24, x23, [sp, #0x100]
00000000000ecab4	stp	x22, x21, [sp, #0x110]
00000000000ecab8	stp	x20, x19, [sp, #0x120]
00000000000ecabc	stp	x29, x30, [sp, #0x130]
00000000000ecac0	add	x29, sp, #0x130
00000000000ecac4	mov	x22, x3
00000000000ecac8	mov	x23, x2
00000000000ecacc	mov	x24, x1
00000000000ecad0	mov	x20, x0
00000000000ecad4	mov	x25, x0
00000000000ecad8	ldp	x19, x8, [x25, #0x38]!
00000000000ecadc	cmp	x19, x8
00000000000ecae0	b.eq	0xecb0c
00000000000ecae4	ldr	x0, [x19]
00000000000ecae8	cbz	x0, 0xecafc
00000000000ecaec	ldr	x8, [x0]
00000000000ecaf0	ldr	x8, [x8, #0x8]
00000000000ecaf4	blr	x8
00000000000ecaf8	ldr	x8, [x20, #0x40]
00000000000ecafc	add	x19, x19, #0x8
00000000000ecb00	cmp	x19, x8
00000000000ecb04	b.ne	0xecae4
00000000000ecb08	ldr	x19, [x25]
00000000000ecb0c	str	x19, [x20, #0x40]
00000000000ecb10	str	xzr, [x20, #0x70]
00000000000ecb14	str	xzr, [x20, #0x58]
00000000000ecb18	ldr	x8, [x20, #0x18]
00000000000ecb1c	cbz	x8, 0xecb3c
00000000000ecb20	cbz	w24, 0xecb5c
00000000000ecb24	ldr	w8, [x20, #0x14]
00000000000ecb28	cmp	w8, w24
00000000000ecb2c	b.eq	0xecb5c
00000000000ecb30	cbz	w8, 0xecb48
00000000000ecb34	mov	w8, #0x0
00000000000ecb38	b	0xecb58
00000000000ecb3c	mov	x0, x22
00000000000ecb40	mov	w1, #0x8a1
00000000000ecb44	b	0xecb88
00000000000ecb48	ldr	w8, [x20, #0x10]
00000000000ecb4c	mov	w9, #0x3
00000000000ecb50	cmp	w8, #0x3
00000000000ecb54	csel	w8, w8, w9, lt
00000000000ecb58	str	w8, [x20, #0x10]
00000000000ecb5c	ldr	w8, [x20, #0x10]
00000000000ecb60	cmp	w8, w23
00000000000ecb64	b.ge	0xecba8
00000000000ecb68	str	w24, [x20, #0x14]
00000000000ecb6c	ldr	x8, [x20, #0x8]
00000000000ecb70	ldr	w8, [x8]
00000000000ecb74	and	w8, w8, #0x3
00000000000ecb78	cmp	w8, #0x2
00000000000ecb7c	b.ne	0xecbb0
00000000000ecb80	mov	x0, x22
00000000000ecb84	mov	w1, #0x89a
00000000000ecb88	ldp	x29, x30, [sp, #0x130]
00000000000ecb8c	ldp	x20, x19, [sp, #0x120]
00000000000ecb90	ldp	x22, x21, [sp, #0x110]
00000000000ecb94	ldp	x24, x23, [sp, #0x100]
00000000000ecb98	ldp	x26, x25, [sp, #0xf0]
00000000000ecb9c	ldp	x28, x27, [sp, #0xe0]
00000000000ecba0	add	sp, sp, #0x140
00000000000ecba4	b	__Z6SetFREPP5ccErri
00000000000ecba8	mov	w19, #0x1
00000000000ecbac	b	0xed2a4
00000000000ecbb0	sub	x28, x29, #0x90
00000000000ecbb4	sub	x21, x29, #0x78
00000000000ecbb8	sub	x8, x29, #0x78
00000000000ecbbc	bl	__Z43GetRulesThatReallyShouldBeDisabledByDefaultv
00000000000ecbc0	ldr	x8, [x20, #0x8]
00000000000ecbc4	ldrb	w8, [x8]
00000000000ecbc8	tst	w8, #0x11111111
00000000000ecbcc	b.eq	0xecc78
00000000000ecbd0	ldp	x9, x8, [x28, #0x20]
00000000000ecbd4	cmp	x9, x8
00000000000ecbd8	b.hs	0xecbec
00000000000ecbdc	mov	w8, #0x6
00000000000ecbe0	str	w8, [x9], #0x4
00000000000ecbe4	str	x9, [x28, #0x20]
00000000000ecbe8	b	0xecc78
00000000000ecbec	ldr	x0, [x28, #0x18]
00000000000ecbf0	sub	x10, x9, x0
00000000000ecbf4	asr	x19, x10, #2
00000000000ecbf8	add	x10, x19, #0x1
00000000000ecbfc	lsr	x11, x10, #62
00000000000ecc00	cbnz	x11, 0xed2e8
00000000000ecc04	mov	x11, #0x7ffffffffffffffc
00000000000ecc08	sub	x8, x8, x0
00000000000ecc0c	asr	x12, x8, #1
00000000000ecc10	cmp	x12, x10
00000000000ecc14	csel	x10, x12, x10, hi
00000000000ecc18	cmp	x8, x11
00000000000ecc1c	mov	x8, #0x3fffffffffffffff
00000000000ecc20	csel	x1, x10, x8, lo
00000000000ecc24	cbz	x1, 0xecc3c
00000000000ecc28	add	x0, x21, #0x10
00000000000ecc2c	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorI19ccNormalizationRuleEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS6_m
00000000000ecc30	mov	x8, x0
00000000000ecc34	ldp	x0, x9, [x28, #0x18]
00000000000ecc38	b	0xecc40
00000000000ecc3c	mov	x8, #0x0
00000000000ecc40	add	x10, x8, x19, lsl #2
00000000000ecc44	add	x8, x8, x1, lsl #2
00000000000ecc48	mov	w12, #0x6
00000000000ecc4c	mov	x11, x10
00000000000ecc50	str	w12, [x11], #0x4
00000000000ecc54	cmp	x9, x0
00000000000ecc58	b.eq	0xecc68
00000000000ecc5c	ldr	w12, [x9, #-0x4]!
00000000000ecc60	str	w12, [x10, #-0x4]!
00000000000ecc64	b	0xecc54
00000000000ecc68	stp	x10, x11, [x28, #0x18]
00000000000ecc6c	str	x8, [x28, #0x28]
00000000000ecc70	cbz	x0, 0xecc78
00000000000ecc74	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000ecc78	ldr	x0, [x20, #0x18]
00000000000ecc7c	ldrh	w1, [x20, #0x14]
00000000000ecc80	sub	x4, x29, #0x78
00000000000ecc84	mov	x2, x22
00000000000ecc88	mov	x3, #0x0
00000000000ecc8c	bl	__Z11ccNormalizeR20ccMoleculeOrReactiontPP5ccErrPNSt3__16vectorI21ccNormalizationOutputNS4_9allocatorIS6_EEEEPNS5_I19ccNormalizationRuleNS7_ISB_EEEE
00000000000ecc90	cbz	w0, 0xed27c
00000000000ecc94	cbz	w24, 0xeccac
00000000000ecc98	ldr	x0, [x20, #0x18]
00000000000ecc9c	ldrh	w2, [x20, #0x14]
00000000000ecca0	mov	w1, #0x0
00000000000ecca4	mov	x3, #0x0
00000000000ecca8	bl	__ZN10ccReaction15GenerateCtrInfoEjtP9csTimeout
00000000000eccac	mov	x21, x20
00000000000eccb0	ldp	x19, x8, [x21, #0x20]!
00000000000eccb4	cmp	x19, x8
00000000000eccb8	b.eq	0xecce4
00000000000eccbc	ldr	x0, [x19]
00000000000eccc0	cbz	x0, 0xeccd4
00000000000eccc4	ldr	x8, [x0]
00000000000eccc8	ldr	x8, [x8, #0x8]
00000000000ecccc	blr	x8
00000000000eccd0	ldr	x8, [x20, #0x28]
00000000000eccd4	add	x19, x19, #0x8
00000000000eccd8	cmp	x19, x8
00000000000eccdc	b.ne	0xeccbc
00000000000ecce0	ldr	x19, [x21]
00000000000ecce4	str	x19, [x20, #0x28]
00000000000ecce8	ldr	x8, [x20, #0x18]
00000000000eccec	ldp	x8, x9, [x8, #0xb8]
00000000000eccf0	sub	x8, x9, x8
00000000000eccf4	asr	x1, x8, #3
00000000000eccf8	mov	x0, x21
00000000000eccfc	bl	__ZNSt3__16vectorIP28ccQueryManifold_MoleculeImplNS_9allocatorIS2_EEE7reserveEm
00000000000ecd00	str	x25, [sp, #0x8]
00000000000ecd04	ldr	x0, [x20, #0x18]
00000000000ecd08	sub	x8, x29, #0x90
00000000000ecd0c	bl	__ZNK10ccReaction14GetRxnCtrAtomsEv
00000000000ecd10	ldr	x8, [x20, #0x18]
00000000000ecd14	ldp	x25, x8, [x8, #0xb8]
00000000000ecd18	cmp	x25, x8
00000000000ecd1c	b.eq	0xece5c
00000000000ecd20	add	x8, x20, #0x30
00000000000ecd24	str	x8, [sp, #0x18]
00000000000ecd28	mov	w26, #0x1
00000000000ecd2c	add	x19, sp, #0x70
00000000000ecd30	mov	w0, #0x38
00000000000ecd34	bl	0x889298 ; symbol stub for: __Znwm
00000000000ecd38	mov	x27, x0
00000000000ecd3c	ldr	x1, [x20, #0x8]
00000000000ecd40	ldr	x2, [x25]
00000000000ecd44	mov	w3, #0x0
00000000000ecd48	bl	__ZN28ccQueryManifold_MoleculeImplC2EP15ccSearchOptionsPK10ccMolecule17TransferOwnership
00000000000ecd4c	ldr	x8, [x25]
00000000000ecd50	str	x8, [sp, #0x70]
00000000000ecd54	str	x19, [sp, #0x88]
00000000000ecd58	sub	x0, x29, #0x90
00000000000ecd5c	add	x1, sp, #0x70
00000000000ecd60	add	x3, sp, #0x88
00000000000ecd64	add	x4, sp, #0x58
00000000000ecd68	adrp	x2, 2232 ; 0x9a4000
00000000000ecd6c	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000000ecd70	bl	__ZNSt3__16__treeINS_12__value_typeIP10ccMolecule5ccSetEENS_19__map_value_compareIS3_S5_NS_4lessIS3_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS3_JRKNS_21piecewise_construct_tENS_5tupleIJOS3_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
00000000000ecd74	add	x3, x0, #0x28
00000000000ecd78	mov	x0, x27
00000000000ecd7c	mov	x1, x24
00000000000ecd80	mov	x2, x23
00000000000ecd84	mov	x4, x22
00000000000ecd88	bl	__ZNK28ccQueryManifold_MoleculeImpl9NormalizeEtN15ccQueryManifold7QMPhaseERK5ccSetPP5ccErr
00000000000ecd8c	mov	x28, x0
00000000000ecd90	ldp	x9, x8, [x20, #0x28]
00000000000ecd94	cmp	x9, x8
00000000000ecd98	b.hs	0xecda8
00000000000ecd9c	str	x27, [x9], #0x8
00000000000ecda0	str	x9, [x20, #0x28]
00000000000ecda4	b	0xece3c
00000000000ecda8	ldr	x10, [x21]
00000000000ecdac	sub	x9, x9, x10
00000000000ecdb0	asr	x19, x9, #3
00000000000ecdb4	add	x9, x19, #0x1
00000000000ecdb8	lsr	x11, x9, #61
00000000000ecdbc	cbnz	x11, 0xed2d0
00000000000ecdc0	sub	x8, x8, x10
00000000000ecdc4	asr	x10, x8, #2
00000000000ecdc8	cmp	x10, x9
00000000000ecdcc	csel	x9, x10, x9, hi
00000000000ecdd0	mov	x10, #0x7ffffffffffffff8
00000000000ecdd4	cmp	x8, x10
00000000000ecdd8	mov	x8, #0x1fffffffffffffff
00000000000ecddc	csel	x1, x9, x8, lo
00000000000ecde0	cbz	x1, 0xecdf0
00000000000ecde4	ldr	x0, [sp, #0x18]
00000000000ecde8	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP28ccQueryManifold_MoleculeImplEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
00000000000ecdec	b	0xecdf4
00000000000ecdf0	mov	x0, #0x0
00000000000ecdf4	add	x9, x0, x19, lsl #3
00000000000ecdf8	mov	x10, x9
00000000000ecdfc	str	x27, [x10], #0x8
00000000000ece00	ldp	x11, x8, [x20, #0x20]
00000000000ece04	add	x19, sp, #0x70
00000000000ece08	cmp	x8, x11
00000000000ece0c	b.eq	0xece24
00000000000ece10	ldr	x12, [x8, #-0x8]!
00000000000ece14	str	x12, [x9, #-0x8]!
00000000000ece18	cmp	x8, x11
00000000000ece1c	b.ne	0xece10
00000000000ece20	ldr	x8, [x21]
00000000000ece24	add	x11, x0, x1, lsl #3
00000000000ece28	stp	x9, x10, [x20, #0x20]
00000000000ece2c	str	x11, [x20, #0x30]
00000000000ece30	cbz	x8, 0xece3c
00000000000ece34	mov	x0, x8
00000000000ece38	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000ece3c	and	w26, w28, w26
00000000000ece40	add	x25, x25, #0x8
00000000000ece44	ldr	x8, [x20, #0x18]
00000000000ece48	ldr	x8, [x8, #0xc0]
00000000000ece4c	cmp	x25, x8
00000000000ece50	sub	x28, x29, #0x90
00000000000ece54	b.ne	0xecd30
00000000000ece58	tbz	w26, #0x0, 0xed284
00000000000ece5c	ldp	x9, x8, [x20, #0x20]
00000000000ece60	sub	x8, x8, x9
00000000000ece64	asr	x1, x8, #3
00000000000ece68	add	x0, sp, #0x88
00000000000ece6c	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEEC2Em
00000000000ece70	add	x8, sp, #0x70
00000000000ece74	add	x8, x8, #0x8
00000000000ece78	stp	xzr, xzr, [sp, #0x78]
00000000000ece7c	str	x8, [sp, #0x70]
00000000000ece80	ldr	x0, [x20, #0x18]
00000000000ece84	ldp	x22, x8, [x0, #0xb8]
00000000000ece88	cmp	x22, x8
; ... (truncated 356 instructions)
```

### `ccQueryManifold_ReactionImpl::ccQueryManifold_ReactionImpl(ccQueryManifold_ReactionImpl const&)`

- **符号原名**：`__ZN28ccQueryManifold_ReactionImplC2ERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：220 行

```asm
00000000000ec11c	sub	sp, sp, #0x80
00000000000ec120	stp	x28, x27, [sp, #0x20]
00000000000ec124	stp	x26, x25, [sp, #0x30]
00000000000ec128	stp	x24, x23, [sp, #0x40]
00000000000ec12c	stp	x22, x21, [sp, #0x50]
00000000000ec130	stp	x20, x19, [sp, #0x60]
00000000000ec134	stp	x29, x30, [sp, #0x70]
00000000000ec138	add	x29, sp, #0x70
00000000000ec13c	mov	x24, x1
00000000000ec140	mov	x19, x0
00000000000ec144	adrp	x8, 2259 ; 0x9bf000
00000000000ec148	add	x8, x8, #0x500
00000000000ec14c	ldr	x9, [x1, #0x8]
00000000000ec150	str	x9, [x0, #0x8]
00000000000ec154	ldr	d0, [x1, #0x10]
00000000000ec158	str	d0, [x0, #0x10]
00000000000ec15c	str	x8, [x0]
00000000000ec160	ldr	x20, [x1, #0x18]
00000000000ec164	cbz	x20, 0xec180
00000000000ec168	mov	w0, #0x118
00000000000ec16c	bl	0x889298 ; symbol stub for: __Znwm
00000000000ec170	mov	x21, x0
00000000000ec174	mov	x1, x20
00000000000ec178	bl	__ZN10ccReactionC1ERKS_
00000000000ec17c	b	0xec184
00000000000ec180	mov	x21, #0x0
00000000000ec184	movi.2d	v0, #0000000000000000
00000000000ec188	mov	x20, x19
00000000000ec18c	str	q0, [x20, #0x20]!
00000000000ec190	stur	x21, [x20, #-0x8]
00000000000ec194	add	x21, x20, #0x18
00000000000ec198	add	x0, x20, #0x30
00000000000ec19c	add	x1, x24, #0x50
00000000000ec1a0	stp	q0, q0, [x20, #0x10]
00000000000ec1a4	bl	__ZNSt3__16vectorIbNS_9allocatorIbEEEC2ERKS3_
00000000000ec1a8	str	x0, [sp, #0x10]
00000000000ec1ac	add	x0, x19, #0x68
00000000000ec1b0	add	x1, x24, #0x68
00000000000ec1b4	str	x0, [sp, #0x8]
00000000000ec1b8	bl	__ZNSt3__16vectorIbNS_9allocatorIbEEEC2ERKS3_
00000000000ec1bc	mov	x8, x19
00000000000ec1c0	str	xzr, [x8, #0x80]!
00000000000ec1c4	stp	xzr, xzr, [x8, #0x8]
00000000000ec1c8	str	x8, [sp]
00000000000ec1cc	ldp	x9, x8, [x24, #0x38]
00000000000ec1d0	sub	x8, x8, x9
00000000000ec1d4	asr	x1, x8, #3
00000000000ec1d8	mov	x0, x21
00000000000ec1dc	bl	__ZNSt3__16vectorIP10ccReactionNS_9allocatorIS2_EEE7reserveEm
00000000000ec1e0	ldp	x28, x8, [x24, #0x38]
00000000000ec1e4	cmp	x28, x8
00000000000ec1e8	b.eq	0xec2c4
00000000000ec1ec	add	x25, x19, #0x48
00000000000ec1f0	mov	x22, #0x7ffffffffffffff8
00000000000ec1f4	mov	x23, #0x1fffffffffffffff
00000000000ec1f8	mov	w0, #0x118
00000000000ec1fc	bl	0x889298 ; symbol stub for: __Znwm
00000000000ec200	mov	x26, x0
00000000000ec204	ldr	x1, [x28]
00000000000ec208	bl	__ZN10ccReactionC1ERKS_
00000000000ec20c	ldp	x9, x8, [x19, #0x40]
00000000000ec210	cmp	x9, x8
00000000000ec214	b.hs	0xec224
00000000000ec218	str	x26, [x9], #0x8
00000000000ec21c	str	x9, [x19, #0x40]
00000000000ec220	b	0xec2ac
00000000000ec224	ldr	x10, [x21]
00000000000ec228	sub	x9, x9, x10
00000000000ec22c	asr	x27, x9, #3
00000000000ec230	add	x9, x27, #0x1
00000000000ec234	lsr	x11, x9, #61
00000000000ec238	cbnz	x11, 0xec3d8
00000000000ec23c	sub	x8, x8, x10
00000000000ec240	asr	x10, x8, #2
00000000000ec244	cmp	x10, x9
00000000000ec248	csel	x9, x10, x9, hi
00000000000ec24c	cmp	x8, x22
00000000000ec250	csel	x1, x9, x23, lo
00000000000ec254	cbz	x1, 0xec264
00000000000ec258	mov	x0, x25
00000000000ec25c	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP10ccReactionEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
00000000000ec260	b	0xec268
00000000000ec264	mov	x0, #0x0
00000000000ec268	add	x9, x0, x27, lsl #3
00000000000ec26c	mov	x10, x9
00000000000ec270	str	x26, [x10], #0x8
00000000000ec274	ldp	x11, x8, [x19, #0x38]
00000000000ec278	cmp	x8, x11
00000000000ec27c	b.eq	0xec294
00000000000ec280	ldr	x12, [x8, #-0x8]!
00000000000ec284	str	x12, [x9, #-0x8]!
00000000000ec288	cmp	x8, x11
00000000000ec28c	b.ne	0xec280
00000000000ec290	ldr	x8, [x21]
00000000000ec294	add	x11, x0, x1, lsl #3
00000000000ec298	stp	x9, x10, [x19, #0x38]
00000000000ec29c	str	x11, [x19, #0x48]
00000000000ec2a0	cbz	x8, 0xec2ac
00000000000ec2a4	mov	x0, x8
00000000000ec2a8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000ec2ac	add	x28, x28, #0x8
00000000000ec2b0	ldr	x8, [x24, #0x40]
00000000000ec2b4	cmp	x28, x8
00000000000ec2b8	b.ne	0xec1f8
00000000000ec2bc	ldr	x8, [x24, #0x38]
00000000000ec2c0	b	0xec2c8
00000000000ec2c4	mov	x8, x28
00000000000ec2c8	sub	x8, x28, x8
00000000000ec2cc	asr	x1, x8, #3
00000000000ec2d0	mov	x0, x20
00000000000ec2d4	bl	__ZNSt3__16vectorIP28ccQueryManifold_MoleculeImplNS_9allocatorIS2_EEE7reserveEm
00000000000ec2d8	ldp	x28, x8, [x24, #0x20]
00000000000ec2dc	cmp	x28, x8
00000000000ec2e0	b.eq	0xec3b4
00000000000ec2e4	add	x25, x19, #0x30
00000000000ec2e8	mov	x22, #0x7ffffffffffffff8
00000000000ec2ec	mov	x23, #0x1fffffffffffffff
00000000000ec2f0	mov	w0, #0x38
00000000000ec2f4	bl	0x889298 ; symbol stub for: __Znwm
00000000000ec2f8	mov	x26, x0
00000000000ec2fc	ldr	x1, [x28]
00000000000ec300	bl	__ZN28ccQueryManifold_MoleculeImplC2ERKS_
00000000000ec304	ldp	x9, x8, [x19, #0x28]
00000000000ec308	cmp	x9, x8
00000000000ec30c	b.hs	0xec31c
00000000000ec310	str	x26, [x9], #0x8
00000000000ec314	str	x9, [x19, #0x28]
00000000000ec318	b	0xec3a4
00000000000ec31c	ldr	x10, [x20]
00000000000ec320	sub	x9, x9, x10
00000000000ec324	asr	x27, x9, #3
00000000000ec328	add	x9, x27, #0x1
00000000000ec32c	lsr	x11, x9, #61
00000000000ec330	cbnz	x11, 0xec3e4
00000000000ec334	sub	x8, x8, x10
00000000000ec338	asr	x10, x8, #2
00000000000ec33c	cmp	x10, x9
00000000000ec340	csel	x9, x10, x9, hi
00000000000ec344	cmp	x8, x22
00000000000ec348	csel	x1, x9, x23, lo
00000000000ec34c	cbz	x1, 0xec35c
00000000000ec350	mov	x0, x25
00000000000ec354	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIP28ccQueryManifold_MoleculeImplEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
00000000000ec358	b	0xec360
00000000000ec35c	mov	x0, #0x0
00000000000ec360	add	x9, x0, x27, lsl #3
00000000000ec364	mov	x10, x9
00000000000ec368	str	x26, [x10], #0x8
00000000000ec36c	ldp	x11, x8, [x19, #0x20]
00000000000ec370	cmp	x8, x11
00000000000ec374	b.eq	0xec38c
00000000000ec378	ldr	x12, [x8, #-0x8]!
00000000000ec37c	str	x12, [x9, #-0x8]!
00000000000ec380	cmp	x8, x11
00000000000ec384	b.ne	0xec378
00000000000ec388	ldr	x8, [x20]
00000000000ec38c	add	x11, x0, x1, lsl #3
00000000000ec390	stp	x9, x10, [x19, #0x20]
00000000000ec394	str	x11, [x19, #0x30]
00000000000ec398	cbz	x8, 0xec3a4
00000000000ec39c	mov	x0, x8
00000000000ec3a0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000ec3a4	add	x28, x28, #0x8
00000000000ec3a8	ldr	x8, [x24, #0x28]
00000000000ec3ac	cmp	x28, x8
00000000000ec3b0	b.ne	0xec2f0
00000000000ec3b4	mov	x0, x19
00000000000ec3b8	ldp	x29, x30, [sp, #0x70]
00000000000ec3bc	ldp	x20, x19, [sp, #0x60]
00000000000ec3c0	ldp	x22, x21, [sp, #0x50]
00000000000ec3c4	ldp	x24, x23, [sp, #0x40]
00000000000ec3c8	ldp	x26, x25, [sp, #0x30]
00000000000ec3cc	ldp	x28, x27, [sp, #0x20]
00000000000ec3d0	add	sp, sp, #0x80
00000000000ec3d4	ret
00000000000ec3d8	mov	x0, x21
00000000000ec3dc	bl	__ZNKSt3__16vectorIP10ccReactionNS_9allocatorIS2_EEE20__throw_length_errorB8ue170006Ev
00000000000ec3e0	b	0xec3ec
00000000000ec3e4	mov	x0, x20
00000000000ec3e8	bl	__ZNKSt3__16vectorIP28ccQueryManifold_MoleculeImplNS_9allocatorIS2_EEE20__throw_length_errorB8ue170006Ev
00000000000ec3ec	brk	#0x1
00000000000ec3f0	mov	x24, x0
00000000000ec3f4	mov	x0, x21
00000000000ec3f8	b	0xec480
00000000000ec3fc	mov	x24, x0
00000000000ec400	b	0xec454
00000000000ec404	mov	x24, x0
00000000000ec408	b	0xec464
00000000000ec40c	b	0xec430
00000000000ec410	b	0xec430
00000000000ec414	b	0xec430
00000000000ec418	b	0xec41c
00000000000ec41c	mov	x24, x0
00000000000ec420	mov	x0, x26
00000000000ec424	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000ec428	b	0xec434
00000000000ec42c	b	0xec430
00000000000ec430	mov	x24, x0
00000000000ec434	ldr	x8, [sp]
00000000000ec438	str	x8, [sp, #0x18]
00000000000ec43c	add	x0, sp, #0x18
00000000000ec440	bl	__ZNSt3__16vectorINS0_IiNS_9allocatorIiEEEENS1_IS3_EEE16__destroy_vectorclB8ue170006Ev
00000000000ec444	ldr	x8, [sp, #0x8]
00000000000ec448	ldr	x0, [x8]
00000000000ec44c	cbz	x0, 0xec454
00000000000ec450	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000ec454	ldr	x8, [sp, #0x10]
00000000000ec458	ldr	x0, [x8]
00000000000ec45c	cbz	x0, 0xec464
00000000000ec460	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000ec464	ldr	x0, [x21]
00000000000ec468	cbz	x0, 0xec474
00000000000ec46c	str	x0, [x19, #0x40]
00000000000ec470	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000ec474	ldr	x0, [x20]
00000000000ec478	cbz	x0, 0xec484
00000000000ec47c	str	x0, [x19, #0x28]
00000000000ec480	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000ec484	mov	x0, x24
00000000000ec488	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccQueryManifold_ReactionImpl::SetMol(ccSearchOptions*, ccMoleculeOrReaction const*, TransferOwnership)`

- **符号原名**：`__ZN28ccQueryManifold_ReactionImpl6SetMolEP15ccSearchOptionsPK20ccMoleculeOrReaction17TransferOwnership`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：102 行

```asm
00000000000ec6d8	stp	x26, x25, [sp, #-0x50]!
00000000000ec6dc	stp	x24, x23, [sp, #0x10]
00000000000ec6e0	stp	x22, x21, [sp, #0x20]
00000000000ec6e4	stp	x20, x19, [sp, #0x30]
00000000000ec6e8	stp	x29, x30, [sp, #0x40]
00000000000ec6ec	add	x29, sp, #0x40
00000000000ec6f0	mov	x21, x3
00000000000ec6f4	mov	x23, x2
00000000000ec6f8	mov	x22, x1
00000000000ec6fc	mov	x19, x0
00000000000ec700	cbz	x2, 0xec728
00000000000ec704	adrp	x1, 2262 ; 0x9c2000
00000000000ec708	add	x1, x1, #0x98
00000000000ec70c	adrp	x2, 2264 ; 0x9c4000
00000000000ec710	add	x2, x2, #0x78
00000000000ec714	mov	x0, x23
00000000000ec718	mov	x3, #0x0
00000000000ec71c	bl	0x889340 ; symbol stub for: ___dynamic_cast
00000000000ec720	mov	x20, x0
00000000000ec724	b	0xec72c
00000000000ec728	mov	x20, #0x0
00000000000ec72c	ldr	x0, [x19, #0x18]
00000000000ec730	cbz	x0, 0xec740
00000000000ec734	ldr	x8, [x0]
00000000000ec738	ldr	x8, [x8, #0x8]
00000000000ec73c	blr	x8
00000000000ec740	str	xzr, [x19, #0x18]
00000000000ec744	ldp	x24, x8, [x19, #0x38]
00000000000ec748	cmp	x24, x8
00000000000ec74c	b.eq	0xec778
00000000000ec750	ldr	x0, [x24]
00000000000ec754	cbz	x0, 0xec768
00000000000ec758	ldr	x8, [x0]
00000000000ec75c	ldr	x8, [x8, #0x8]
00000000000ec760	blr	x8
00000000000ec764	ldr	x8, [x19, #0x40]
00000000000ec768	add	x24, x24, #0x8
00000000000ec76c	cmp	x24, x8
00000000000ec770	b.ne	0xec750
00000000000ec774	ldr	x24, [x19, #0x38]
00000000000ec778	str	x24, [x19, #0x40]
00000000000ec77c	ldp	x24, x8, [x19, #0x20]
00000000000ec780	cmp	x24, x8
00000000000ec784	b.eq	0xec7b0
00000000000ec788	ldr	x0, [x24]
00000000000ec78c	cbz	x0, 0xec7a0
00000000000ec790	ldr	x8, [x0]
00000000000ec794	ldr	x8, [x8, #0x8]
00000000000ec798	blr	x8
00000000000ec79c	ldr	x8, [x19, #0x28]
00000000000ec7a0	add	x24, x24, #0x8
00000000000ec7a4	cmp	x24, x8
00000000000ec7a8	b.ne	0xec788
00000000000ec7ac	ldr	x24, [x19, #0x20]
00000000000ec7b0	str	x24, [x19, #0x28]
00000000000ec7b4	str	xzr, [x19, #0x70]
00000000000ec7b8	str	xzr, [x19, #0x58]
00000000000ec7bc	cbz	x23, 0xec7cc
00000000000ec7c0	str	x22, [x19, #0x8]
00000000000ec7c4	mov	x0, x22
00000000000ec7c8	bl	__ZN15ccSearchOptions8MakeSaneEv
00000000000ec7cc	str	xzr, [x19, #0x10]
00000000000ec7d0	cbz	x20, 0xec844
00000000000ec7d4	ldp	x22, x23, [x20, #0xb8]
00000000000ec7d8	cmp	x22, x23
00000000000ec7dc	b.eq	0xec804
00000000000ec7e0	ldr	x8, [x22]
00000000000ec7e4	ldp	x24, x25, [x8, #0x90]
00000000000ec7e8	cmp	x24, x25
00000000000ec7ec	b.eq	0xec7fc
00000000000ec7f0	ldr	x0, [x24], #0x8
00000000000ec7f4	bl	__ZN12_GLOBAL__N_150FixSRUBracketsForSearchByTransformingToUnspecifiedER18ccMoleculeProperty
00000000000ec7f8	b	0xec7e8
00000000000ec7fc	add	x22, x22, #0x8
00000000000ec800	b	0xec7d8
00000000000ec804	cbnz	w21, 0xec820
00000000000ec808	mov	w0, #0x118
00000000000ec80c	bl	0x889298 ; symbol stub for: __Znwm
00000000000ec810	mov	x21, x0
00000000000ec814	mov	x1, x20
00000000000ec818	bl	__ZN10ccReactionC1ERKS_
00000000000ec81c	mov	x20, x21
00000000000ec820	str	x20, [x19, #0x18]
00000000000ec824	ldr	x1, [x19, #0x8]
00000000000ec828	mov	x0, x20
00000000000ec82c	ldp	x29, x30, [sp, #0x40]
00000000000ec830	ldp	x20, x19, [sp, #0x30]
00000000000ec834	ldp	x22, x21, [sp, #0x20]
00000000000ec838	ldp	x24, x23, [sp, #0x10]
00000000000ec83c	ldp	x26, x25, [sp], #0x50
00000000000ec840	b	__ZN11ccAbasQuery12PrepareQueryER20ccMoleculeOrReactionRK15ccSearchOptions
00000000000ec844	ldp	x29, x30, [sp, #0x40]
00000000000ec848	ldp	x20, x19, [sp, #0x30]
00000000000ec84c	ldp	x22, x21, [sp, #0x20]
00000000000ec850	ldp	x24, x23, [sp, #0x10]
00000000000ec854	ldp	x26, x25, [sp], #0x50
00000000000ec858	ret
00000000000ec85c	mov	x19, x0
00000000000ec860	mov	x0, x21
00000000000ec864	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000ec868	mov	x0, x19
00000000000ec86c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccQueryManifold_ReactionImpl::UseForScreening(int) const`

- **符号原名**：`__ZNK28ccQueryManifold_ReactionImpl15UseForScreeningEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：84 行

```asm
00000000000f01fc	sub	sp, sp, #0x160
00000000000f0200	stp	x24, x23, [sp, #0x120]
00000000000f0204	stp	x22, x21, [sp, #0x130]
00000000000f0208	stp	x20, x19, [sp, #0x140]
00000000000f020c	stp	x29, x30, [sp, #0x150]
00000000000f0210	add	x29, sp, #0x150
00000000000f0214	mov	x20, x1
00000000000f0218	mov	x19, x0
00000000000f021c	tbnz	w1, #0x1f, 0xf022c
00000000000f0220	ldr	x8, [x19, #0x58]
00000000000f0224	cmp	x8, w20, uxtw
00000000000f0228	b.hi	0xf02e8
00000000000f022c	add	x0, sp, #0x18
00000000000f0230	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006Ev
00000000000f0234	adrp	x1, 2089 ; 0x919000
00000000000f0238	add	x1, x1, #0x70b ; literal pool for: "Invalid index: "
00000000000f023c	add	x0, sp, #0x18
00000000000f0240	mov	w2, #0xf
00000000000f0244	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000000f0248	mov	x1, x20
00000000000f024c	bl	0x888f80 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEi
00000000000f0250	add	x8, sp, #0x18
00000000000f0254	add	x21, x8, #0x8
00000000000f0258	mov	x22, sp
00000000000f025c	mov	x8, sp
00000000000f0260	mov	x0, x21
00000000000f0264	bl	__ZNKSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEE3strEv
00000000000f0268	ldrsb	w8, [sp, #0x17]
00000000000f026c	ldr	x9, [sp]
00000000000f0270	cmp	w8, #0x0
00000000000f0274	csel	x0, x9, x22, lt
00000000000f0278	bl	__ZN5ccErr5ThrowEPKcz
00000000000f027c	ldrsb	w8, [sp, #0x17]
00000000000f0280	tbz	w8, #0x1f, 0xf028c
00000000000f0284	ldr	x0, [sp]
00000000000f0288	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000f028c	adrp	x22, 2280 ; 0x9d8000
00000000000f0290	add	x22, x22, #0x6c8
00000000000f0294	ldr	x8, [x22]
00000000000f0298	str	x8, [sp, #0x18]
00000000000f029c	ldr	x9, [x22, #0x18]
00000000000f02a0	ldur	x8, [x8, #-0x18]
00000000000f02a4	add	x23, sp, #0x18
00000000000f02a8	str	x9, [x23, x8]
00000000000f02ac	adrp	x8, 2280 ; 0x9d8000
00000000000f02b0	add	x8, x8, #0x750
00000000000f02b4	add	x8, x8, #0x10
00000000000f02b8	str	x8, [sp, #0x20]
00000000000f02bc	ldrsb	w8, [sp, #0x77]
00000000000f02c0	tbz	w8, #0x1f, 0xf02cc
00000000000f02c4	ldr	x0, [sp, #0x60]
00000000000f02c8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000f02cc	mov	x0, x21
00000000000f02d0	bl	0x88904c ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEED2Ev
00000000000f02d4	add	x1, x22, #0x8
00000000000f02d8	add	x0, sp, #0x18
00000000000f02dc	bl	0x888f44 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEED2Ev
00000000000f02e0	add	x0, x23, #0x70
00000000000f02e4	bl	0x8891c0 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
00000000000f02e8	sxtw	x8, w20
00000000000f02ec	ldr	x9, [x19, #0x50]
00000000000f02f0	lsr	x10, x8, #3
00000000000f02f4	and	x10, x10, #0x1ffffffffffffff8
00000000000f02f8	ldr	x9, [x9, x10]
00000000000f02fc	lsr	x8, x9, x8
00000000000f0300	and	w0, w8, #0x1
00000000000f0304	ldp	x29, x30, [sp, #0x150]
00000000000f0308	ldp	x20, x19, [sp, #0x140]
00000000000f030c	ldp	x22, x21, [sp, #0x130]
00000000000f0310	ldp	x24, x23, [sp, #0x120]
00000000000f0314	add	sp, sp, #0x160
00000000000f0318	ret
00000000000f031c	mov	x19, x0
00000000000f0320	ldrsb	w8, [sp, #0x17]
00000000000f0324	tbz	w8, #0x1f, 0xf033c
00000000000f0328	ldr	x0, [sp]
00000000000f032c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000f0330	b	0xf033c
00000000000f0334	b	0xf0338
00000000000f0338	mov	x19, x0
00000000000f033c	add	x0, sp, #0x18
00000000000f0340	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEED1Ev
00000000000f0344	mov	x0, x19
00000000000f0348	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccQueryManifold_ReactionImpl::GetMember(int) const`

- **符号原名**：`__ZNK28ccQueryManifold_ReactionImpl9GetMemberEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：81 行

```asm
00000000000f00b8	sub	sp, sp, #0x160
00000000000f00bc	stp	x24, x23, [sp, #0x120]
00000000000f00c0	stp	x22, x21, [sp, #0x130]
00000000000f00c4	stp	x20, x19, [sp, #0x140]
00000000000f00c8	stp	x29, x30, [sp, #0x150]
00000000000f00cc	add	x29, sp, #0x150
00000000000f00d0	mov	x19, x1
00000000000f00d4	mov	x20, x0
00000000000f00d8	tbnz	w1, #0x1f, 0xf00f0
00000000000f00dc	mov	w9, w19
00000000000f00e0	ldp	x8, x10, [x20, #0x38]
00000000000f00e4	sub	x10, x10, x8
00000000000f00e8	cmp	x9, x10, asr #3
00000000000f00ec	b.ls	0xf01b0
00000000000f00f0	add	x0, sp, #0x18
00000000000f00f4	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEC1B8ue170006Ev
00000000000f00f8	adrp	x1, 2089 ; 0x919000
00000000000f00fc	add	x1, x1, #0x70b ; literal pool for: "Invalid index: "
00000000000f0100	add	x0, sp, #0x18
00000000000f0104	mov	w2, #0xf
00000000000f0108	bl	__ZNSt3__124__put_character_sequenceB8ue170006IcNS_11char_traitsIcEEEERNS_13basic_ostreamIT_T0_EES7_PKS4_m
00000000000f010c	mov	x1, x19
00000000000f0110	bl	0x888f80 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEElsEi
00000000000f0114	add	x8, sp, #0x18
00000000000f0118	add	x21, x8, #0x8
00000000000f011c	mov	x22, sp
00000000000f0120	mov	x8, sp
00000000000f0124	mov	x0, x21
00000000000f0128	bl	__ZNKSt3__115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEE3strEv
00000000000f012c	ldrsb	w8, [sp, #0x17]
00000000000f0130	ldr	x9, [sp]
00000000000f0134	cmp	w8, #0x0
00000000000f0138	csel	x0, x9, x22, lt
00000000000f013c	bl	__ZN5ccErr5ThrowEPKcz
00000000000f0140	ldrsb	w8, [sp, #0x17]
00000000000f0144	tbz	w8, #0x1f, 0xf0150
00000000000f0148	ldr	x0, [sp]
00000000000f014c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000f0150	adrp	x22, 2280 ; 0x9d8000
00000000000f0154	add	x22, x22, #0x6c8
00000000000f0158	ldr	x8, [x22]
00000000000f015c	str	x8, [sp, #0x18]
00000000000f0160	ldr	x9, [x22, #0x18]
00000000000f0164	ldur	x8, [x8, #-0x18]
00000000000f0168	add	x23, sp, #0x18
00000000000f016c	str	x9, [x23, x8]
00000000000f0170	adrp	x8, 2280 ; 0x9d8000
00000000000f0174	add	x8, x8, #0x750
00000000000f0178	add	x8, x8, #0x10
00000000000f017c	str	x8, [sp, #0x20]
00000000000f0180	ldrsb	w8, [sp, #0x77]
00000000000f0184	tbz	w8, #0x1f, 0xf0190
00000000000f0188	ldr	x0, [sp, #0x60]
00000000000f018c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000f0190	mov	x0, x21
00000000000f0194	bl	0x88904c ; symbol stub for: __ZNSt3__115basic_streambufIcNS_11char_traitsIcEEED2Ev
00000000000f0198	add	x1, x22, #0x8
00000000000f019c	add	x0, sp, #0x18
00000000000f01a0	bl	0x888f44 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEED2Ev
00000000000f01a4	add	x0, x23, #0x70
00000000000f01a8	bl	0x8891c0 ; symbol stub for: __ZNSt3__19basic_iosIcNS_11char_traitsIcEEED2Ev
00000000000f01ac	ldr	x8, [x20, #0x38]
00000000000f01b0	ldr	x0, [x8, w19, sxtw #3]
00000000000f01b4	ldp	x29, x30, [sp, #0x150]
00000000000f01b8	ldp	x20, x19, [sp, #0x140]
00000000000f01bc	ldp	x22, x21, [sp, #0x130]
00000000000f01c0	ldp	x24, x23, [sp, #0x120]
00000000000f01c4	add	sp, sp, #0x160
00000000000f01c8	ret
00000000000f01cc	mov	x19, x0
00000000000f01d0	ldrsb	w8, [sp, #0x17]
00000000000f01d4	tbz	w8, #0x1f, 0xf01ec
00000000000f01d8	ldr	x0, [sp]
00000000000f01dc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000f01e0	b	0xf01ec
00000000000f01e4	b	0xf01e8
00000000000f01e8	mov	x19, x0
00000000000f01ec	add	x0, sp, #0x18
00000000000f01f0	bl	__ZNSt3__119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEED1Ev
00000000000f01f4	mov	x0, x19
00000000000f01f8	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccQueryManifold_ReactionImpl::AppendUnitCodeForMols(std::__1::vector<std::__1::multiset<std::__1::vector<unsigned char, std::__1::allocator<unsigned char>>, std::__1::less<std::__1::vector<unsigned char, std::__1::allocator<unsigned char>>>, std::__1::allocator<std::__1::vector<unsigned char, std::__1::allocator<unsigned char>>>>, std::__1::allocator<std::__1::multiset<std::__1::vector<unsigned char, std::__1::allocator<unsigned char>>, std::__1::less<std::__1::vector<unsigned char, std::__1::allocator<unsigned char>>>, std::__1::allocator<std::__1::vector<unsigned char, std::__1::allocator<unsigned char>>>>>>&, std::__1::__wrap_iter<ccMolecule* const*>, std::__1::__wrap_iter<ccMolecule* const*>, std::__1::map<ccMolecule*, int, std::__1::less<ccMolecule*>, std::__1::allocator<std::__1::pair<ccMolecule* const, int>>>&, std::__1::vector<int, std::__1::allocator<int>>&) const`

- **符号原名**：`__ZNK28ccQueryManifold_ReactionImpl21AppendUnitCodeForMolsERNSt3__16vectorINS0_8multisetINS1_IhNS0_9allocatorIhEEEENS0_4lessIS5_EENS3_IS5_EEEENS3_IS9_EEEENS0_11__wrap_iterIPKP10ccMoleculeEESI_RNS0_3mapISF_iNS6_ISF_EENS3_INS0_4pairISG_iEEEEEERNS1_IiNS3_IiEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：71 行

```asm
00000000000ec870	sub	sp, sp, #0x80
00000000000ec874	stp	x26, x25, [sp, #0x30]
00000000000ec878	stp	x24, x23, [sp, #0x40]
00000000000ec87c	stp	x22, x21, [sp, #0x50]
00000000000ec880	stp	x20, x19, [sp, #0x60]
00000000000ec884	stp	x29, x30, [sp, #0x70]
00000000000ec888	add	x29, sp, #0x70
00000000000ec88c	mov	x19, x5
00000000000ec890	mov	x21, x1
00000000000ec894	mov	x20, x0
00000000000ec898	add	x8, sp, #0x8
00000000000ec89c	stp	xzr, xzr, [sp, #0x10]
00000000000ec8a0	add	x8, x8, #0x8
00000000000ec8a4	str	x8, [sp, #0x8]
00000000000ec8a8	cmp	x2, x3
00000000000ec8ac	b.eq	0xec918
00000000000ec8b0	mov	x22, x4
00000000000ec8b4	mov	x23, x3
00000000000ec8b8	mov	x24, x2
00000000000ec8bc	adrp	x25, 2232 ; 0x9a4000
00000000000ec8c0	ldr	x25, [x25, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000000ec8c4	str	x24, [sp, #0x28]
00000000000ec8c8	add	x3, sp, #0x28
00000000000ec8cc	add	x4, sp, #0x20
00000000000ec8d0	mov	x0, x22
00000000000ec8d4	mov	x1, x24
00000000000ec8d8	mov	x2, x25
00000000000ec8dc	bl	__ZNSt3__16__treeINS_12__value_typeIP10ccMoleculeiEENS_19__map_value_compareIS3_S4_NS_4lessIS3_EELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIS3_JRKNS_21piecewise_construct_tENS_5tupleIJRKS3_EEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
00000000000ec8e0	ldrsw	x8, [x0, #0x28]
00000000000ec8e4	ldr	x9, [x20, #0x20]
00000000000ec8e8	ldr	x0, [x9, x8, lsl #3]
00000000000ec8ec	ldr	x9, [x19]
00000000000ec8f0	ldr	w1, [x9, x8, lsl #2]
00000000000ec8f4	ldr	x8, [x0]
00000000000ec8f8	ldr	x8, [x8, #0x68]
00000000000ec8fc	blr	x8
00000000000ec900	mov	x1, x0
00000000000ec904	add	x0, sp, #0x8
00000000000ec908	bl	__ZNSt3__16__treeINS_6vectorIhNS_9allocatorIhEEEENS_4lessIS4_EENS2_IS4_EEE15__emplace_multiIJRKS4_EEENS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEDpOT_
00000000000ec90c	add	x24, x24, #0x8
00000000000ec910	cmp	x24, x23
00000000000ec914	b.ne	0xec8c4
00000000000ec918	add	x1, sp, #0x8
00000000000ec91c	mov	x0, x21
00000000000ec920	bl	__ZNSt3__16vectorINS_8multisetINS0_IhNS_9allocatorIhEEEENS_4lessIS4_EENS2_IS4_EEEENS2_IS8_EEE9push_backB8ue170006ERKS8_
00000000000ec924	add	x0, x20, #0x80
00000000000ec928	ldp	x8, x9, [x20, #0x88]
00000000000ec92c	cmp	x8, x9
00000000000ec930	b.eq	0xec940
00000000000ec934	mov	x1, x19
00000000000ec938	bl	__ZNSt3__16vectorINS0_IiNS_9allocatorIiEEEENS1_IS3_EEE22__construct_one_at_endB8ue170006IJRKS3_EEEvDpOT_
00000000000ec93c	b	0xec948
00000000000ec940	mov	x1, x19
00000000000ec944	bl	__ZNSt3__16vectorINS0_IiNS_9allocatorIiEEEENS1_IS3_EEE21__push_back_slow_pathIRKS3_EEvOT_
00000000000ec948	ldr	x1, [sp, #0x10]
00000000000ec94c	add	x0, sp, #0x8
00000000000ec950	bl	__ZNSt3__16__treeINS_6vectorIhNS_9allocatorIhEEEENS_4lessIS4_EENS2_IS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
00000000000ec954	ldp	x29, x30, [sp, #0x70]
00000000000ec958	ldp	x20, x19, [sp, #0x60]
00000000000ec95c	ldp	x22, x21, [sp, #0x50]
00000000000ec960	ldp	x24, x23, [sp, #0x40]
00000000000ec964	ldp	x26, x25, [sp, #0x30]
00000000000ec968	add	sp, sp, #0x80
00000000000ec96c	ret
00000000000ec970	b	0xec974
00000000000ec974	mov	x19, x0
00000000000ec978	ldr	x1, [sp, #0x10]
00000000000ec97c	add	x0, sp, #0x8
00000000000ec980	bl	__ZNSt3__16__treeINS_6vectorIhNS_9allocatorIhEEEENS_4lessIS4_EENS2_IS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
00000000000ec984	mov	x0, x19
00000000000ec988	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccQueryManifold_ReactionImpl::~ccQueryManifold_ReactionImpl()`

- **符号原名**：`__ZN28ccQueryManifold_ReactionImplD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：65 行

```asm
00000000000ec5bc	sub	sp, sp, #0x30
00000000000ec5c0	stp	x20, x19, [sp, #0x10]
00000000000ec5c4	stp	x29, x30, [sp, #0x20]
00000000000ec5c8	add	x29, sp, #0x20
00000000000ec5cc	mov	x19, x0
00000000000ec5d0	adrp	x8, 2259 ; 0x9bf000
00000000000ec5d4	add	x8, x8, #0x500
00000000000ec5d8	str	x8, [x0]
00000000000ec5dc	ldr	x0, [x0, #0x18]
00000000000ec5e0	cbz	x0, 0xec5f0
00000000000ec5e4	ldr	x8, [x0]
00000000000ec5e8	ldr	x8, [x8, #0x8]
00000000000ec5ec	blr	x8
00000000000ec5f0	str	xzr, [x19, #0x18]
00000000000ec5f4	ldp	x20, x8, [x19, #0x38]
00000000000ec5f8	cmp	x20, x8
00000000000ec5fc	b.eq	0xec628
00000000000ec600	ldr	x0, [x20]
00000000000ec604	cbz	x0, 0xec618
00000000000ec608	ldr	x8, [x0]
00000000000ec60c	ldr	x8, [x8, #0x8]
00000000000ec610	blr	x8
00000000000ec614	ldr	x8, [x19, #0x40]
00000000000ec618	add	x20, x20, #0x8
00000000000ec61c	cmp	x20, x8
00000000000ec620	b.ne	0xec600
00000000000ec624	ldr	x20, [x19, #0x38]
00000000000ec628	str	x20, [x19, #0x40]
00000000000ec62c	ldp	x20, x8, [x19, #0x20]
00000000000ec630	cmp	x20, x8
00000000000ec634	b.eq	0xec660
00000000000ec638	ldr	x0, [x20]
00000000000ec63c	cbz	x0, 0xec650
00000000000ec640	ldr	x8, [x0]
00000000000ec644	ldr	x8, [x8, #0x8]
00000000000ec648	blr	x8
00000000000ec64c	ldr	x8, [x19, #0x28]
00000000000ec650	add	x20, x20, #0x8
00000000000ec654	cmp	x20, x8
00000000000ec658	b.ne	0xec638
00000000000ec65c	ldr	x20, [x19, #0x20]
00000000000ec660	str	x20, [x19, #0x28]
00000000000ec664	add	x8, x19, #0x80
00000000000ec668	str	x8, [sp, #0x8]
00000000000ec66c	add	x0, sp, #0x8
00000000000ec670	bl	__ZNSt3__16vectorINS0_IiNS_9allocatorIiEEEENS1_IS3_EEE16__destroy_vectorclB8ue170006Ev
00000000000ec674	ldr	x0, [x19, #0x68]
00000000000ec678	cbz	x0, 0xec680
00000000000ec67c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000ec680	ldr	x0, [x19, #0x50]
00000000000ec684	cbz	x0, 0xec68c
00000000000ec688	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000ec68c	ldr	x0, [x19, #0x38]
00000000000ec690	cbz	x0, 0xec69c
00000000000ec694	str	x0, [x19, #0x40]
00000000000ec698	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000ec69c	ldr	x0, [x19, #0x20]
00000000000ec6a0	cbz	x0, 0xec6ac
00000000000ec6a4	str	x0, [x19, #0x28]
00000000000ec6a8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000ec6ac	mov	x0, x19
00000000000ec6b0	ldp	x29, x30, [sp, #0x20]
00000000000ec6b4	ldp	x20, x19, [sp, #0x10]
00000000000ec6b8	add	sp, sp, #0x30
00000000000ec6bc	ret
```

### `ccQueryManifold_ReactionImpl::ccQueryManifold_ReactionImpl(ccSearchOptions*, ccReaction const*, TransferOwnership)`

- **符号原名**：`__ZN28ccQueryManifold_ReactionImplC2EP15ccSearchOptionsPK10ccReaction17TransferOwnership`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：46 行

```asm
00000000000ec060	sub	sp, sp, #0x50
00000000000ec064	stp	x24, x23, [sp, #0x10]
00000000000ec068	stp	x22, x21, [sp, #0x20]
00000000000ec06c	stp	x20, x19, [sp, #0x30]
00000000000ec070	stp	x29, x30, [sp, #0x40]
00000000000ec074	add	x29, sp, #0x40
00000000000ec078	mov	x19, x0
00000000000ec07c	stp	x1, xzr, [x0, #0x8]
00000000000ec080	adrp	x8, 2259 ; 0x9bf000
00000000000ec084	add	x8, x8, #0x500
00000000000ec088	str	x8, [x0]
00000000000ec08c	movi.2d	v0, #0000000000000000
00000000000ec090	mov	x20, x0
00000000000ec094	str	q0, [x20, #0x38]!
00000000000ec098	add	x21, x0, #0x20
00000000000ec09c	add	x22, x0, #0x50
00000000000ec0a0	stur	q0, [x0, #0x18]
00000000000ec0a4	stur	q0, [x0, #0x28]
00000000000ec0a8	stur	q0, [x0, #0x48]
00000000000ec0ac	stur	q0, [x0, #0x58]
00000000000ec0b0	stur	q0, [x0, #0x68]
00000000000ec0b4	stur	q0, [x0, #0x78]
00000000000ec0b8	stur	q0, [x0, #0x88]
00000000000ec0bc	bl	__ZN28ccQueryManifold_ReactionImpl6SetMolEP15ccSearchOptionsPK20ccMoleculeOrReaction17TransferOwnership
00000000000ec0c0	mov	x0, x19
00000000000ec0c4	ldp	x29, x30, [sp, #0x40]
00000000000ec0c8	ldp	x20, x19, [sp, #0x30]
00000000000ec0cc	ldp	x22, x21, [sp, #0x20]
00000000000ec0d0	ldp	x24, x23, [sp, #0x10]
00000000000ec0d4	add	sp, sp, #0x50
00000000000ec0d8	ret
00000000000ec0dc	mov	x23, x0
00000000000ec0e0	add	x8, x19, #0x80
00000000000ec0e4	str	x8, [sp, #0x8]
00000000000ec0e8	add	x0, sp, #0x8
00000000000ec0ec	bl	__ZNSt3__16vectorINS0_IiNS_9allocatorIiEEEENS1_IS3_EEE16__destroy_vectorclB8ue170006Ev
00000000000ec0f0	ldr	x0, [x19, #0x68]
00000000000ec0f4	cbz	x0, 0xec0fc
00000000000ec0f8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000ec0fc	mov	x0, x22
00000000000ec100	mov	x1, x20
00000000000ec104	mov	x2, x21
00000000000ec108	mov	x3, x19
00000000000ec10c	bl	__ZN28ccQueryManifold_ReactionImplC2EP15ccSearchOptionsPK10ccReaction17TransferOwnership.cold.1
00000000000ec110	mov	x0, x23
00000000000ec114	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccQueryManifold_ReactionImpl::GetAtomMap(int, ccMolecule const*) const`

- **符号原名**：`__ZNK28ccQueryManifold_ReactionImpl10GetAtomMapEiPK10ccMolecule`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：32 行

```asm
00000000000ed730	stp	x22, x21, [sp, #-0x30]!
00000000000ed734	stp	x20, x19, [sp, #0x10]
00000000000ed738	stp	x29, x30, [sp, #0x20]
00000000000ed73c	add	x29, sp, #0x20
00000000000ed740	ldp	x8, x9, [x0, #0x20]
00000000000ed744	cmp	x9, x8
00000000000ed748	b.eq	0xed79c
00000000000ed74c	mov	x19, x2
00000000000ed750	mov	x20, x0
00000000000ed754	mov	x21, #0x0
00000000000ed758	sxtw	x9, w1
00000000000ed75c	mov	w10, #0x18
00000000000ed760	smull	x22, w9, w10
00000000000ed764	ldr	x9, [x20, #0x80]
00000000000ed768	ldr	x0, [x8, x21, lsl #3]
00000000000ed76c	ldr	x8, [x9, x22]
00000000000ed770	ldr	w1, [x8, x21, lsl #2]
00000000000ed774	ldr	x8, [x0]
00000000000ed778	ldr	x8, [x8, #0x50]
00000000000ed77c	mov	x2, x19
00000000000ed780	blr	x8
00000000000ed784	cbnz	x0, 0xed7a0
00000000000ed788	add	x21, x21, #0x1
00000000000ed78c	ldp	x8, x9, [x20, #0x20]
00000000000ed790	sub	x9, x9, x8
00000000000ed794	cmp	x21, x9, asr #3
00000000000ed798	b.lo	0xed764
00000000000ed79c	mov	x0, #0x0
00000000000ed7a0	ldp	x29, x30, [sp, #0x20]
00000000000ed7a4	ldp	x20, x19, [sp, #0x10]
00000000000ed7a8	ldp	x22, x21, [sp], #0x30
00000000000ed7ac	ret
```

### `ccQueryManifold_ReactionImpl::GetBondMap(int, ccMolecule const*) const`

- **符号原名**：`__ZNK28ccQueryManifold_ReactionImpl10GetBondMapEiPK10ccMolecule`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：32 行

```asm
00000000000ed7b0	stp	x22, x21, [sp, #-0x30]!
00000000000ed7b4	stp	x20, x19, [sp, #0x10]
00000000000ed7b8	stp	x29, x30, [sp, #0x20]
00000000000ed7bc	add	x29, sp, #0x20
00000000000ed7c0	ldp	x8, x9, [x0, #0x20]
00000000000ed7c4	cmp	x9, x8
00000000000ed7c8	b.eq	0xed81c
00000000000ed7cc	mov	x19, x2
00000000000ed7d0	mov	x20, x0
00000000000ed7d4	mov	x21, #0x0
00000000000ed7d8	sxtw	x9, w1
00000000000ed7dc	mov	w10, #0x18
00000000000ed7e0	smull	x22, w9, w10
00000000000ed7e4	ldr	x9, [x20, #0x80]
00000000000ed7e8	ldr	x0, [x8, x21, lsl #3]
00000000000ed7ec	ldr	x8, [x9, x22]
00000000000ed7f0	ldr	w1, [x8, x21, lsl #2]
00000000000ed7f4	ldr	x8, [x0]
00000000000ed7f8	ldr	x8, [x8, #0x58]
00000000000ed7fc	mov	x2, x19
00000000000ed800	blr	x8
00000000000ed804	cbnz	x0, 0xed820
00000000000ed808	add	x21, x21, #0x1
00000000000ed80c	ldp	x8, x9, [x20, #0x20]
00000000000ed810	sub	x9, x9, x8
00000000000ed814	cmp	x21, x9, asr #3
00000000000ed818	b.lo	0xed7e4
00000000000ed81c	mov	x0, #0x0
00000000000ed820	ldp	x29, x30, [sp, #0x20]
00000000000ed824	ldp	x20, x19, [sp, #0x10]
00000000000ed828	ldp	x22, x21, [sp], #0x30
00000000000ed82c	ret
```

### `ccQueryManifold_ReactionImpl::SetSearchOptions(ccSearchOptions*)`

- **符号原名**：`__ZN28ccQueryManifold_ReactionImpl16SetSearchOptionsEP15ccSearchOptions`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：22 行

```asm
00000000000ed830	stp	x22, x21, [sp, #-0x30]!
00000000000ed834	stp	x20, x19, [sp, #0x10]
00000000000ed838	stp	x29, x30, [sp, #0x20]
00000000000ed83c	add	x29, sp, #0x20
00000000000ed840	str	x1, [x0, #0x8]
00000000000ed844	ldp	x21, x8, [x0, #0x20]
00000000000ed848	cmp	x21, x8
00000000000ed84c	b.eq	0xed878
00000000000ed850	mov	x19, x1
00000000000ed854	mov	x20, x0
00000000000ed858	ldr	x0, [x21], #0x8
00000000000ed85c	ldr	x8, [x0]
00000000000ed860	ldr	x8, [x8, #0x60]
00000000000ed864	mov	x1, x19
00000000000ed868	blr	x8
00000000000ed86c	ldr	x8, [x20, #0x28]
00000000000ed870	cmp	x21, x8
00000000000ed874	b.ne	0xed858
00000000000ed878	ldp	x29, x30, [sp, #0x20]
00000000000ed87c	ldp	x20, x19, [sp, #0x10]
00000000000ed880	ldp	x22, x21, [sp], #0x30
00000000000ed884	ret
```

### `ccQueryManifold_ReactionImpl::ccQueryManifold_ReactionImpl(ccSearchOptions*, ccReaction const*, TransferOwnership) (.cold.1)`

- **符号原名**：`__ZN28ccQueryManifold_ReactionImplC2EP15ccSearchOptionsPK10ccReaction17TransferOwnership.cold.1`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：22 行

```asm
0000000000887d94	stp	x22, x21, [sp, #-0x30]!
0000000000887d98	stp	x20, x19, [sp, #0x10]
0000000000887d9c	stp	x29, x30, [sp, #0x20]
0000000000887da0	add	x29, sp, #0x20
0000000000887da4	mov	x19, x3
0000000000887da8	mov	x20, x2
0000000000887dac	mov	x21, x1
0000000000887db0	ldr	x0, [x0]
0000000000887db4	cbz	x0, 0x887dbc
0000000000887db8	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000887dbc	ldr	x0, [x21]
0000000000887dc0	cbz	x0, 0x887dcc
0000000000887dc4	str	x0, [x19, #0x40]
0000000000887dc8	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000887dcc	ldr	x0, [x20]
0000000000887dd0	cbz	x0, 0x887ddc
0000000000887dd4	str	x0, [x19, #0x28]
0000000000887dd8	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000887ddc	ldp	x29, x30, [sp, #0x20]
0000000000887de0	ldp	x20, x19, [sp, #0x10]
0000000000887de4	ldp	x22, x21, [sp], #0x30
0000000000887de8	ret
```

### `ccQueryManifold_ReactionImpl::Clone() const`

- **符号原名**：`__ZNK28ccQueryManifold_ReactionImpl5CloneEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：18 行

```asm
00000000000f0058	stp	x20, x19, [sp, #-0x20]!
00000000000f005c	stp	x29, x30, [sp, #0x10]
00000000000f0060	add	x29, sp, #0x10
00000000000f0064	mov	x20, x0
00000000000f0068	mov	w0, #0x98
00000000000f006c	bl	0x889298 ; symbol stub for: __Znwm
00000000000f0070	mov	x19, x0
00000000000f0074	mov	x1, x20
00000000000f0078	bl	__ZN28ccQueryManifold_ReactionImplC2ERKS_
00000000000f007c	mov	x0, x19
00000000000f0080	ldp	x29, x30, [sp, #0x10]
00000000000f0084	ldp	x20, x19, [sp], #0x20
00000000000f0088	ret
00000000000f008c	mov	x20, x0
00000000000f0090	mov	x0, x19
00000000000f0094	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000f0098	mov	x0, x20
00000000000f009c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccQueryManifold_ReactionImpl::UseForSearching(int) const`

- **符号原名**：`__ZNK28ccQueryManifold_ReactionImpl15UseForSearchingEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：8 行

```asm
00000000000f034c	sxtw	x8, w1
00000000000f0350	ldr	x9, [x0, #0x68]
00000000000f0354	lsr	x10, x8, #3
00000000000f0358	and	x10, x10, #0x1ffffffffffffff8
00000000000f035c	ldr	x9, [x9, x10]
00000000000f0360	lsr	x8, x9, x8
00000000000f0364	and	w0, w8, #0x1
00000000000f0368	ret
```

### `ccQueryManifold_ReactionImpl::~ccQueryManifold_ReactionImpl()`

- **符号原名**：`__ZN28ccQueryManifold_ReactionImplD0Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：5 行

```asm
00000000000ec6c4	stp	x29, x30, [sp, #-0x10]!
00000000000ec6c8	mov	x29, sp
00000000000ec6cc	bl	__ZN28ccQueryManifold_ReactionImplD2Ev
00000000000ec6d0	ldp	x29, x30, [sp], #0x10
00000000000ec6d4	b	0x889280 ; symbol stub for: __ZdlPv
```

