# 类反汇编规范：`AaMapper_Impl`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：59

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `AaMapper_Impl::MakeMap(csTimeout*, unsigned int, bool)` | 79 | Complex |
| `AaMapper_Impl::UpdateReactionWithFoundMap(ccReaction&) const` | 29 | Medium |
| `AaMapper_Impl::GetBondMap() const` | 182 | Complex |
| `AaMapper_Impl::OptionsToText(unsigned int)` | 12 | Medium |
| `AaMapper_Impl::TextToOptions(std::__1::basic_string<char, std::__1::char_traits<char>, std::__1::allocator<char>> const&)` | 22 | Medium |
| `AaMapper_Impl::AaMapper_Impl(ccReaction const&, ccReactionStep const*, ccGestalt const&, ccGestalt const&, unsigned short)` | 104 | Complex |
| `AaMapper_Impl::AaMapper_Impl(ccReaction const&, ccReactionStep const*, ccGestalt const&, ccGestalt const&, unsigned short)` | 1 | Trivial/Inline |
| `AaMapper_Impl::~AaMapper_Impl()` | 33 | Complex |
| `AaMapper_Impl::~AaMapper_Impl()` | 1 | Trivial/Inline |
| `AaMapper_Impl::MakeCorrespondenceLists()` | 365 | Complex |
| `AaMapper_Impl::ccHagadone::ccHagadone(AaMapper_Impl*)` | 1 | Trivial/Inline |
| `AaMapper_Impl::ccHagadone::Execute(unsigned int, bool)` | 153 | Complex |
| `AaMapper_Impl::TimeExpired()` | 63 | Complex |
| `AaMapper_Impl::TranslateMaps()` | 36 | Complex |
| `AaMapper_Impl::ExtendMapToAdjacentIsotopes()` | 599 | Complex |
| `AaMapper_Impl::AssignLeftoverPartialFragments()` | 256 | Complex |
| `AaMapper_Impl::ccHagadone::InitPathToBest(ccSet const*)` | 92 | Complex |
| `AaMapper_Impl::ccHagadone::MapFragment(ccSet const&, bool, ccSet const*)` | 219 | Complex |
| `AaMapper_Impl::DenserSediment::Execute()` | 576 | Complex |
| `AaMapper_Impl::BestPacketType::operator=(AaMapper_Impl::BestPacketType const&)` | 44 | Complex |
| `AaMapper_Impl::DenserSediment::DepositOneFragment(int, bool, std::__1::vector<ccAAMapper_Path, std::__1::allocator<ccAAMapper_Path>> const&)` | 79 | Complex |
| `AaMapper_Impl::DenserSediment::NumMissedAtoms() const` | 63 | Complex |
| `AaMapper_Impl::DenserSediment::NumBreakingBonds() const` | 134 | Complex |
| `AaMapper_Impl::DenserSediment::Rollback(int)` | 21 | Medium |
| `AaMapper_Impl::BestPacketType::operator+=(ccAAMapper_Path const&)` | 22 | Medium |
| `AaMapper_Impl::SelectCorrespondenceLists(ccAAMapper::MappingOption)` | 18 | Medium |
| `AaMapper_Impl::ccHagadone::ccHagadone(AaMapper_Impl*)` | 95 | Complex |
| `AaMapper_Impl::ccHagadone::~ccHagadone()` | 33 | Complex |
| `AaMapper_Impl::ccHagadone::~ccHagadone()` | 1 | Trivial/Inline |
| `AaMapper_Impl::ccHagadone::Start()` | 38 | Complex |
| `AaMapper_Impl::ccHagadone::DispatchFragments()` | 67 | Complex |
| `AaMapper_Impl::DenserSediment::~DenserSediment()` | 14 | Medium |
| `AaMapper_Impl::ccHagadone::BuildMatchPotentialsArray()` | 871 | Complex |
| `AaMapper_Impl::BestPacketType::Init()` | 16 | Medium |
| `AaMapper_Impl::ccHagadone::InitBestToKnownPath()` | 59 | Complex |
| `AaMapper_Impl::ccHagadone::PursueCandidates(bool)` | 606 | Complex |
| `AaMapper_Impl::ccHagadone::StartFragment(int, int)` | 87 | Complex |
| `AaMapper_Impl::ccHagadone::RestoreState(AaMapper_Impl::ccHagadone::HagState const&)` | 17 | Medium |
| `AaMapper_Impl::ccHagadone::HagState::~HagState()` | 24 | Medium |
| `AaMapper_Impl::AllAtomsInFragsTouchedByPath_R(ccAAMapper_Path const&) const` | 50 | Complex |
| `AaMapper_Impl::ccHagadone::AddToPath(AaMapper_Impl::ccHagadone::Candidate const&, bool)` | 12 | Medium |
| `AaMapper_Impl::ccHagadone::MakeCandidates(int, int)` | 200 | Complex |
| `AaMapper_Impl::PossibleSolution(ccAAMapper_Path&)` | 139 | Complex |
| `AaMapper_Impl::ccHagadone::MaybeMergeBestToPath()` | 76 | Complex |
| `AaMapper_Impl::ComputeRating(ccAAMapper_Path const&, ccNtuplet<unsigned int>&, bool) const` | 245 | Complex |
| `AaMapper_Impl::BestPacketType::GetPathRating(PerceptionData const&)` | 27 | Medium |
| `AaMapper_Impl::BestPacketType::SetPath(ccAAMapper_Path const&, PathRating*)` | 18 | Medium |
| `AaMapper_Impl::BestPacketType::BestPacketType(int, int, int)` | 20 | Medium |
| `AaMapper_Impl::BestPacketType::~BestPacketType()` | 32 | Medium |
| `AaMapper_Impl::BestPacketType::BestPacketType(AaMapper_Impl::BestPacketType const&)` | 29 | Medium |
| `AaMapper_Impl::DenserSediment::DenserSediment(AaMapper_Impl*, int, int)` | 27 | Medium |
| `AaMapper_Impl::ccHagadone::HagState::HagState(AaMapper_Impl::ccHagadone const*)` | 36 | Complex |
| `AaMapper_Impl::ccHagadone::MapAlgStash_Hag::Clone()` | 26 | Medium |
| `AaMapper_Impl::ccHagadone::MapAlgStash_Hag::~MapAlgStash_Hag()` | 16 | Medium |
| `AaMapper_Impl::ccHagadone::MapAlgStash_Hag::~MapAlgStash_Hag()` | 16 | Medium |
| `AaMapper_Impl::ccHagadone::CandidatesToPursue::~CandidatesToPursue()` | 43 | Complex |
| `AaMapper_Impl::ccHagadone::Candidate* std::__1::__partition_with_equals_on_left[abi:ue170006]<std::__1::_ClassicAlgPolicy, AaMapper_Impl::ccHagadone::Candidate*, AtomRankCompare&>(AaMapper_Impl::ccHagadone::Candidate*, AaMapper_Impl::ccHagadone::Candidate*, AtomRankCompare&)` | 75 | Complex |
| `AaMapper_Impl::ccHagadone::Candidate* std::__1::__partial_sort_impl[abi:ue170006]<std::__1::_ClassicAlgPolicy, AtomRankCompare&, AaMapper_Impl::ccHagadone::Candidate*, AaMapper_Impl::ccHagadone::Candidate*>(AaMapper_Impl::ccHagadone::Candidate*, AaMapper_Impl::ccHagadone::Candidate*, AaMapper_Impl::ccHagadone::Candidate*, AtomRankCompare&)` | 96 | Complex |
| `AaMapper_Impl::ccHagadone::Candidate* std::__1::__floyd_sift_down[abi:ue170006]<std::__1::_ClassicAlgPolicy, AtomRankCompare&, AaMapper_Impl::ccHagadone::Candidate*>(AaMapper_Impl::ccHagadone::Candidate*, AtomRankCompare&, std::__1::iterator_traits<AaMapper_Impl::ccHagadone::Candidate*>::difference_type)` | 36 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `AaMapper_Impl::ccHagadone::BuildMatchPotentialsArray()`

- **符号原名**：`__ZN13AaMapper_Impl10ccHagadone25BuildMatchPotentialsArrayEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：871 行

```asm
0000000000037984	stp	d9, d8, [sp, #-0x70]!
0000000000037988	stp	x28, x27, [sp, #0x10]
000000000003798c	stp	x26, x25, [sp, #0x20]
0000000000037990	stp	x24, x23, [sp, #0x30]
0000000000037994	stp	x22, x21, [sp, #0x40]
0000000000037998	stp	x20, x19, [sp, #0x50]
000000000003799c	stp	x29, x30, [sp, #0x60]
00000000000379a0	add	x29, sp, #0x60
00000000000379a4	sub	sp, sp, #0x2e0
00000000000379a8	ldr	x8, [x0]
00000000000379ac	cbz	x8, 0x379c4
00000000000379b0	mov	x19, x0
00000000000379b4	ldr	x9, [x0, #0x60]
00000000000379b8	cbz	x9, 0x379cc
00000000000379bc	mov	w20, #0x1
00000000000379c0	b	0x3857c
00000000000379c4	mov	w20, #0x0
00000000000379c8	b	0x3857c
00000000000379cc	ldr	x8, [x8, #0x4c0]
00000000000379d0	str	x8, [sp, #0x20]
00000000000379d4	ldr	x22, [x19, #0x8]
00000000000379d8	ldpsw	x20, x8, [x19, #0x40]
00000000000379dc	smull	x21, w8, w20
00000000000379e0	mov	x0, x21
00000000000379e4	bl	0x88928c ; symbol stub for: __Znam
00000000000379e8	str	x0, [x19, #0x60]
00000000000379ec	mov	x1, x21
00000000000379f0	bl	0x889454 ; symbol stub for: _bzero
00000000000379f4	sub	x0, x29, #0xd0
00000000000379f8	mov	x1, x20
00000000000379fc	bl	__ZN5ccSetC1Ei
0000000000037a00	ldr	w1, [x19, #0x44]
0000000000037a04	add	x0, sp, #0x218
0000000000037a08	bl	__ZN5ccSetC1Ei
0000000000037a0c	ldr	w8, [x19, #0x40]
0000000000037a10	cmp	w8, #0x1
0000000000037a14	b.lt	0x37a5c
0000000000037a18	mov	w20, #0x0
0000000000037a1c	ldr	x0, [x19, #0x30]
0000000000037a20	ldr	x8, [x0]
0000000000037a24	ldr	x8, [x8, #0x198]
0000000000037a28	mov	x1, x20
0000000000037a2c	blr	x8
0000000000037a30	ldr	w8, [x0, #0x14]
0000000000037a34	cmp	w8, #0x6
0000000000037a38	b.ne	0x37a4c
0000000000037a3c	sub	x0, x29, #0xd0
0000000000037a40	mov	x1, x20
0000000000037a44	mov	w2, #0x1
0000000000037a48	bl	__ZN5ccSet6SetMemEib
0000000000037a4c	add	w20, w20, #0x1
0000000000037a50	ldr	w8, [x19, #0x40]
0000000000037a54	cmp	w20, w8
0000000000037a58	b.lt	0x37a1c
0000000000037a5c	ldr	w9, [x19, #0x44]
0000000000037a60	cmp	w9, #0x1
0000000000037a64	b.lt	0x37ab0
0000000000037a68	mov	w20, #0x0
0000000000037a6c	ldr	x0, [x19, #0x38]
0000000000037a70	ldr	x8, [x0]
0000000000037a74	ldr	x8, [x8, #0x198]
0000000000037a78	mov	x1, x20
0000000000037a7c	blr	x8
0000000000037a80	ldr	w8, [x0, #0x14]
0000000000037a84	cmp	w8, #0x6
0000000000037a88	b.ne	0x37a9c
0000000000037a8c	add	x0, sp, #0x218
0000000000037a90	mov	x1, x20
0000000000037a94	mov	w2, #0x1
0000000000037a98	bl	__ZN5ccSet6SetMemEib
0000000000037a9c	add	w20, w20, #0x1
0000000000037aa0	ldr	w9, [x19, #0x44]
0000000000037aa4	cmp	w20, w9
0000000000037aa8	b.lt	0x37a6c
0000000000037aac	ldr	w8, [x19, #0x40]
0000000000037ab0	add	x10, sp, #0x200
0000000000037ab4	add	x10, x10, #0x8
0000000000037ab8	str	xzr, [sp, #0x210]
0000000000037abc	str	xzr, [sp, #0x208]
0000000000037ac0	stp	xzr, x10, [sp, #0x1f8]
0000000000037ac4	add	x10, sp, #0x1e8
0000000000037ac8	add	x10, x10, #0x8
0000000000037acc	stp	x10, xzr, [sp, #0x1e8]
0000000000037ad0	cmp	w8, #0x1
0000000000037ad4	b.lt	0x37b38
0000000000037ad8	mov	x23, #0x0
0000000000037adc	mov	x20, #0x0
0000000000037ae0	adrp	x21, 2413 ; 0x9a4000
0000000000037ae4	ldr	x21, [x21, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000037ae8	ldr	x8, [x19]
0000000000037aec	ldr	x8, [x8, #0x4c0]
0000000000037af0	ldr	x8, [x8]
0000000000037af4	add	x1, x8, x23
0000000000037af8	str	x1, [sp, #0xb0]
0000000000037afc	add	x0, sp, #0x200
0000000000037b00	add	x3, sp, #0xb0
0000000000037b04	add	x4, sp, #0x50
0000000000037b08	mov	x2, x21
0000000000037b0c	bl	__ZNSt3__16__treeINS_12__value_typeIl5ccSetEENS_19__map_value_compareIlS3_NS_4lessIlEELb1EEENS_9allocatorIS3_EEE25__emplace_unique_key_argsIlJRKNS_21piecewise_construct_tENS_5tupleIJRKlEEENSF_IJEEEEEENS_4pairINS_15__tree_iteratorIS3_PNS_11__tree_nodeIS3_PvEElEEbEERKT_DpOT0_
0000000000037b10	add	x0, x0, #0x28
0000000000037b14	mov	x1, x20
0000000000037b18	mov	w2, #0x1
0000000000037b1c	bl	__ZN5ccSet6SetMemEib
0000000000037b20	add	x20, x20, #0x1
0000000000037b24	ldrsw	x8, [x19, #0x40]
0000000000037b28	add	x23, x23, #0x8
0000000000037b2c	cmp	x20, x8
0000000000037b30	b.lt	0x37ae8
0000000000037b34	ldr	w9, [x19, #0x44]
0000000000037b38	cmp	w9, #0x1
0000000000037b3c	b.lt	0x37b9c
0000000000037b40	mov	x23, #0x0
0000000000037b44	mov	x20, #0x0
0000000000037b48	adrp	x21, 2413 ; 0x9a4000
0000000000037b4c	ldr	x21, [x21, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000037b50	ldr	x8, [x19]
0000000000037b54	ldr	x8, [x8, #0x4c8]
0000000000037b58	ldr	x8, [x8]
0000000000037b5c	add	x1, x8, x23
0000000000037b60	str	x1, [sp, #0xb0]
0000000000037b64	add	x0, sp, #0x1e8
0000000000037b68	add	x3, sp, #0xb0
0000000000037b6c	add	x4, sp, #0x50
0000000000037b70	mov	x2, x21
0000000000037b74	bl	__ZNSt3__16__treeINS_12__value_typeIl5ccSetEENS_19__map_value_compareIlS3_NS_4lessIlEELb1EEENS_9allocatorIS3_EEE25__emplace_unique_key_argsIlJRKNS_21piecewise_construct_tENS_5tupleIJRKlEEENSF_IJEEEEEENS_4pairINS_15__tree_iteratorIS3_PNS_11__tree_nodeIS3_PvEElEEbEERKT_DpOT0_
0000000000037b78	add	x0, x0, #0x28
0000000000037b7c	mov	x1, x20
0000000000037b80	mov	w2, #0x1
0000000000037b84	bl	__ZN5ccSet6SetMemEib
0000000000037b88	add	x20, x20, #0x1
0000000000037b8c	ldrsw	x8, [x19, #0x44]
0000000000037b90	add	x23, x23, #0x8
0000000000037b94	cmp	x20, x8
0000000000037b98	b.lt	0x37b50
0000000000037b9c	ldr	x1, [x19, #0x30]
0000000000037ba0	add	x0, sp, #0x1a8
0000000000037ba4	sub	x3, x29, #0xd0
0000000000037ba8	mov	w2, #0x4
0000000000037bac	bl	__ZN19HeteroatomDistancesC2ERK10ccMoleculeiRK5ccSet
0000000000037bb0	ldr	x1, [x19, #0x38]
0000000000037bb4	add	x0, sp, #0x168
0000000000037bb8	add	x3, sp, #0x218
0000000000037bbc	mov	w2, #0x4
0000000000037bc0	bl	__ZN19HeteroatomDistancesC2ERK10ccMoleculeiRK5ccSet
0000000000037bc4	ldr	x1, [x19, #0x30]
0000000000037bc8	add	x0, sp, #0x150
0000000000037bcc	bl	__ZN14SimpleTopologyC2ERK10ccMolecule
0000000000037bd0	ldr	x1, [x19, #0x38]
0000000000037bd4	add	x0, sp, #0x138
0000000000037bd8	bl	__ZN14SimpleTopologyC2ERK10ccMolecule
0000000000037bdc	ldr	x1, [x19, #0x30]
0000000000037be0	add	x0, sp, #0x120
0000000000037be4	add	x2, sp, #0x200
0000000000037be8	bl	__ZN22CountOfNeighborsByTypeC2ERK10ccMoleculeRKNSt3__13mapIl5ccSetNS3_4lessIlEENS3_9allocatorINS3_4pairIKlS5_EEEEEE
0000000000037bec	ldr	x1, [x19, #0x38]
0000000000037bf0	add	x0, sp, #0x108
0000000000037bf4	add	x2, sp, #0x1e8
0000000000037bf8	bl	__ZN22CountOfNeighborsByTypeC2ERK10ccMoleculeRKNSt3__13mapIl5ccSetNS3_4lessIlEENS3_9allocatorINS3_4pairIKlS5_EEEEEE
0000000000037bfc	ldr	w8, [x19, #0x68]
0000000000037c00	str	w8, [sp, #0x48]
0000000000037c04	ldr	x8, [x19]
0000000000037c08	ldr	x0, [x8, #0x478]
0000000000037c0c	cbz	x0, 0x37c34
0000000000037c10	ldr	x8, [x0]
0000000000037c14	ldr	x8, [x8, #0x38]
0000000000037c18	blr	x8
0000000000037c1c	mov	x20, x0
0000000000037c20	bl	__Z16csGetRealTime_msv
0000000000037c24	ldr	w8, [x20, #0x8]
0000000000037c28	sub	w8, w8, w0
0000000000037c2c	str	w8, [sp]
0000000000037c30	b	0x37c38
0000000000037c34	str	wzr, [sp]
0000000000037c38	ldr	w8, [x19, #0x40]
0000000000037c3c	mov	w20, #0x1
0000000000037c40	cmp	w8, #0x1
0000000000037c44	b.lt	0x384cc
0000000000037c48	mov	x21, #0x0
0000000000037c4c	add	x8, x22, #0x280
0000000000037c50	str	x8, [sp, #0x18]
0000000000037c54	ldr	x8, [x19, #0x60]
0000000000037c58	str	x8, [sp, #0x38]
0000000000037c5c	adrp	x8, 2337 ; 0x958000
0000000000037c60	ldr	d8, [x8, #0x8b8]
0000000000037c64	adrp	x22, 2413 ; 0x9a4000
0000000000037c68	ldr	x22, [x22, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000037c6c	add	x25, sp, #0xa8
0000000000037c70	mov	w8, #0xcccd
0000000000037c74	movk	w8, #0xcccc, lsl #16
0000000000037c78	mul	w8, w21, w8
0000000000037c7c	ror	w8, w8, #0x1
0000000000037c80	mov	w9, #0x9999
0000000000037c84	movk	w9, #0x1999, lsl #16
0000000000037c88	cmp	w8, w9
0000000000037c8c	b.hi	0x37d0c
0000000000037c90	ldr	x0, [x19]
0000000000037c94	bl	__ZN13AaMapper_Impl11TimeExpiredEv
0000000000037c98	cmp	w0, #0x1
0000000000037c9c	b.gt	0x384c8
0000000000037ca0	ldr	x8, [x19]
0000000000037ca4	ldr	x0, [x8, #0x478]
0000000000037ca8	cbz	x0, 0x37cd0
0000000000037cac	ldr	x8, [x0]
0000000000037cb0	ldr	x8, [x8, #0x38]
0000000000037cb4	blr	x8
0000000000037cb8	mov	x20, x0
0000000000037cbc	bl	__Z16csGetRealTime_msv
0000000000037cc0	ldr	w8, [x20, #0x8]
0000000000037cc4	sub	w9, w0, w8
0000000000037cc8	ldr	x8, [x19]
0000000000037ccc	b	0x37cd4
0000000000037cd0	mov	w9, #0x0
0000000000037cd4	ldr	w10, [sp]
0000000000037cd8	add	w9, w9, w10
0000000000037cdc	scvtf	d0, w9
0000000000037ce0	ldr	s1, [x8, #0x484]
0000000000037ce4	ucvtf	d1, d1
0000000000037ce8	fmul	d1, d1, d8
0000000000037cec	fcmp	d1, d0
0000000000037cf0	b.pl	0x37d0c
0000000000037cf4	scvtf	d0, w21
0000000000037cf8	ldr	w8, [x19, #0x40]
0000000000037cfc	scvtf	d1, w8
0000000000037d00	fdiv	d0, d0, d1
0000000000037d04	fcmp	d0, d8
0000000000037d08	b.mi	0x384c8
0000000000037d0c	ldr	x8, [x19, #0x8]
0000000000037d10	ldr	x0, [x8]
0000000000037d14	mov	x1, x21
0000000000037d18	bl	__ZNK5ccSet5IsMemEi
0000000000037d1c	str	w0, [sp, #0x34]
0000000000037d20	ldr	x0, [x19, #0x30]
0000000000037d24	ldr	x8, [x0]
0000000000037d28	ldr	x8, [x8, #0x198]
0000000000037d2c	mov	x1, x21
0000000000037d30	blr	x8
0000000000037d34	ldrsw	x23, [x0, #0x14]
0000000000037d38	ldr	x8, [x19, #0x8]
0000000000037d3c	ldr	x8, [x8, #0x280]
0000000000037d40	ldr	x8, [x8, x21, lsl #3]
0000000000037d44	str	x8, [sp, #0x8]
0000000000037d48	str	x23, [sp, #0x50]
0000000000037d4c	add	x8, sp, #0x50
0000000000037d50	str	x8, [sp, #0xb0]
0000000000037d54	add	x0, sp, #0x200
0000000000037d58	add	x1, sp, #0x50
0000000000037d5c	add	x3, sp, #0xb0
0000000000037d60	sub	x4, x29, #0x70
0000000000037d64	mov	x2, x22
0000000000037d68	bl	__ZNSt3__16__treeINS_12__value_typeIl5ccSetEENS_19__map_value_compareIlS3_NS_4lessIlEELb1EEENS_9allocatorIS3_EEE25__emplace_unique_key_argsIlJRKNS_21piecewise_construct_tENS_5tupleIJOlEEENSF_IJEEEEEENS_4pairINS_15__tree_iteratorIS3_PNS_11__tree_nodeIS3_PvEElEEbEERKT_DpOT0_
; ... (truncated 621 instructions)
```

### `AaMapper_Impl::ccHagadone::PursueCandidates(bool)`

- **符号原名**：`__ZN13AaMapper_Impl10ccHagadone16PursueCandidatesEb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：606 行

```asm
0000000000038880	sub	sp, sp, #0x1e0
0000000000038884	stp	d15, d14, [sp, #0x140]
0000000000038888	stp	d13, d12, [sp, #0x150]
000000000003888c	stp	d11, d10, [sp, #0x160]
0000000000038890	stp	d9, d8, [sp, #0x170]
0000000000038894	stp	x28, x27, [sp, #0x180]
0000000000038898	stp	x26, x25, [sp, #0x190]
000000000003889c	stp	x24, x23, [sp, #0x1a0]
00000000000388a0	stp	x22, x21, [sp, #0x1b0]
00000000000388a4	stp	x20, x19, [sp, #0x1c0]
00000000000388a8	stp	x29, x30, [sp, #0x1d0]
00000000000388ac	add	x29, sp, #0x1d0
00000000000388b0	ldp	x8, x9, [x0, #0x48]
00000000000388b4	cmp	x8, x9
00000000000388b8	b.eq	0x390f8
00000000000388bc	mov	x19, x0
00000000000388c0	tbz	w1, #0x0, 0x388cc
00000000000388c4	mov	w21, #0x0
00000000000388c8	b	0x388d8
00000000000388cc	ldrb	w10, [x19, #0x69]
00000000000388d0	tst	w10, #0x20
00000000000388d4	cset	w21, eq
00000000000388d8	stp	xzr, xzr, [x29, #-0xb0]
00000000000388dc	stur	xzr, [x29, #-0xa0]
00000000000388e0	sub	x10, x29, #0xb0
00000000000388e4	add	x10, x10, #0x10
00000000000388e8	str	x10, [sp]
00000000000388ec	eor	w10, w21, #0x1
00000000000388f0	str	w10, [sp, #0x4c]
00000000000388f4	add	x10, x19, #0xc0
00000000000388f8	str	x10, [sp, #0x40]
00000000000388fc	add	x27, x19, #0x70
0000000000038900	adrp	x10, 2336 ; 0x958000
0000000000038904	ldr	d8, [x10, #0x3c8]
0000000000038908	adrp	x10, 2336 ; 0x958000
000000000003890c	ldr	d9, [x10, #0x3d8]
0000000000038910	adrp	x10, 2336 ; 0x958000
0000000000038914	ldr	d10, [x10, #0x3d0]
0000000000038918	str	w21, [sp, #0x14]
000000000003891c	str	x27, [sp, #0x8]
0000000000038920	cmp	x8, x9
0000000000038924	b.ne	0x38934
0000000000038928	ldp	x8, x9, [x29, #-0xb0]
000000000003892c	cmp	x8, x9
0000000000038930	b.eq	0x390f0
0000000000038934	ldr	x0, [x19]
0000000000038938	bl	__ZN13AaMapper_Impl11TimeExpiredEv
000000000003893c	cmp	w0, #0x2
0000000000038940	b.ge	0x390e4
0000000000038944	ldp	x22, x8, [x19, #0x48]
0000000000038948	cmp	x22, x8
000000000003894c	b.eq	0x38964
0000000000038950	sub	x8, x8, x22
0000000000038954	cmp	x8, #0x10
0000000000038958	b.ne	0x389e0
000000000003895c	mov	w26, #0x0
0000000000038960	b	0x3901c
0000000000038964	ldp	x9, x8, [x29, #-0xb0]
0000000000038968	cmp	x9, x8
000000000003896c	b.eq	0x390f0
0000000000038970	ldur	x1, [x8, #-0x8]
0000000000038974	mov	x0, x19
0000000000038978	bl	__ZN13AaMapper_Impl10ccHagadone12RestoreStateERKNS0_8HagStateE
000000000003897c	ldur	x8, [x29, #-0xa8]
0000000000038980	ldur	x8, [x8, #-0x8]
0000000000038984	ldr	x8, [x8, #0x108]
0000000000038988	ldp	d1, d0, [x8, #-0x10]
000000000003898c	str	q1, [sp, #0x50]
0000000000038990	mov.d	v1[1], v0[0]
0000000000038994	str	q1, [sp, #0xc0]
0000000000038998	strb	wzr, [sp, #0xd0]
000000000003899c	add	x1, sp, #0xc0
00000000000389a0	mov	x0, x27
00000000000389a4	bl	__ZN15ccAAMapper_Path3AddERK9PathEntry
00000000000389a8	ldur	x8, [x29, #-0xa8]
00000000000389ac	ldr	x9, [x8, #-0x8]!
00000000000389b0	ldr	x10, [x9, #0x108]
00000000000389b4	sub	x10, x10, #0x10
00000000000389b8	str	x10, [x9, #0x108]
00000000000389bc	ldr	x9, [x8]
00000000000389c0	ldp	x10, x9, [x9, #0x100]
00000000000389c4	ldr	q0, [sp, #0x50]
00000000000389c8	fmov	w23, s0
00000000000389cc	mov.s	w24, v0[1]
00000000000389d0	cmp	x10, x9
00000000000389d4	b.ne	0x3904c
00000000000389d8	stur	x8, [x29, #-0xa8]
00000000000389dc	b	0x3904c
00000000000389e0	mov	x21, #0x0
00000000000389e4	mov	w24, #0x0
00000000000389e8	mov	w26, #-0x1
00000000000389ec	mov	w25, #-0x1
00000000000389f0	add	x28, x22, x21, lsl #4
00000000000389f4	ldr	x8, [x19, #0x60]
00000000000389f8	mov	x20, x28
00000000000389fc	ldrsw	x9, [x20, #0x4]!
0000000000038a00	ldrsw	x10, [x28]
0000000000038a04	ldrsw	x11, [x19, #0x44]
0000000000038a08	smaddl	x9, w11, w10, x9
0000000000038a0c	ldrb	w8, [x8, x9]
0000000000038a10	cmp	w25, w8
0000000000038a14	b.gt	0x38dd0
0000000000038a18	cset	w9, eq
0000000000038a1c	cset	w10, ne
0000000000038a20	ldr	w11, [sp, #0x4c]
0000000000038a24	orr	w11, w10, w11
0000000000038a28	csel	w10, w21, w26, ne
0000000000038a2c	tbz	w11, #0x0, 0x38a40
0000000000038a30	mov	x24, x9
0000000000038a34	mov	x25, x8
0000000000038a38	mov	x26, x10
0000000000038a3c	b	0x38dd0
0000000000038a40	str	w25, [sp, #0x50]
0000000000038a44	ldr	x0, [x19, #0x30]
0000000000038a48	add	x23, x22, x21, lsl #4
0000000000038a4c	ldr	w1, [x23, #0x8]!
0000000000038a50	ldr	x8, [x0]
0000000000038a54	ldr	x8, [x8, #0x1a8]
0000000000038a58	blr	x8
0000000000038a5c	ldr	w8, [x28]
0000000000038a60	ldr	w25, [x0, #0x14]
0000000000038a64	cmp	w25, w8
0000000000038a68	b.ne	0x38a70
0000000000038a6c	ldr	w25, [x0, #0x18]
0000000000038a70	sxtw	x8, w26
0000000000038a74	ldr	x0, [x19, #0x30]
0000000000038a78	stp	x23, x8, [sp, #0x20]
0000000000038a7c	add	x27, x22, x8, lsl #4
0000000000038a80	ldr	w1, [x27, #0x8]!
0000000000038a84	ldr	x8, [x0]
0000000000038a88	ldr	x8, [x8, #0x1a8]
0000000000038a8c	blr	x8
0000000000038a90	add	x8, x22, w26, sxtw #4
0000000000038a94	str	x8, [sp, #0x18]
0000000000038a98	ldr	w8, [x8]
0000000000038a9c	ldr	w23, [x0, #0x14]
0000000000038aa0	cmp	w23, w8
0000000000038aa4	b.ne	0x38aac
0000000000038aa8	ldr	w23, [x0, #0x18]
0000000000038aac	str	w24, [sp, #0x3c]
0000000000038ab0	ldr	x0, [x19, #0x30]
0000000000038ab4	mov	w1, #0x20
0000000000038ab8	mov	w2, #0x10
0000000000038abc	mov	w3, #0x0
0000000000038ac0	mov	x4, #0x0
0000000000038ac4	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
0000000000038ac8	add	x8, sp, #0xc0
0000000000038acc	mov	x1, x25
0000000000038ad0	bl	__ZNK5ccAdj8Alpha_AAEi
0000000000038ad4	ldr	w24, [sp, #0x114]
0000000000038ad8	tbz	w24, #0x1f, 0x38aec
0000000000038adc	add	x0, sp, #0xc0
0000000000038ae0	bl	__ZNK5ccSet14CountTotalBitsEv
0000000000038ae4	mov	x24, x0
0000000000038ae8	str	w0, [sp, #0x114]
0000000000038aec	ldr	x0, [x19, #0x30]
0000000000038af0	mov	w1, #0x20
0000000000038af4	mov	w2, #0x10
0000000000038af8	mov	w3, #0x0
0000000000038afc	mov	x4, #0x0
0000000000038b00	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
0000000000038b04	add	x8, sp, #0x68
0000000000038b08	mov	x1, x25
0000000000038b0c	bl	__ZNK5ccAdj8Alpha_AAEi
0000000000038b10	add	x0, sp, #0x68
0000000000038b14	ldr	x1, [sp, #0x40]
0000000000038b18	bl	__ZNK5ccSet16IntersectionSizeERKS_
0000000000038b1c	mov	x25, x0
0000000000038b20	str	x26, [sp, #0x30]
0000000000038b24	add	x0, sp, #0x68
0000000000038b28	bl	__ZN5ccSetD1Ev
0000000000038b2c	add	x0, sp, #0xc0
0000000000038b30	bl	__ZN5ccSetD1Ev
0000000000038b34	ldr	x0, [x19, #0x30]
0000000000038b38	mov	w1, #0x20
0000000000038b3c	mov	w2, #0x10
0000000000038b40	mov	w3, #0x0
0000000000038b44	mov	x4, #0x0
0000000000038b48	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
0000000000038b4c	add	x8, sp, #0xc0
0000000000038b50	mov	x1, x23
0000000000038b54	bl	__ZNK5ccAdj8Alpha_AAEi
0000000000038b58	ldr	w26, [sp, #0x114]
0000000000038b5c	tbz	w26, #0x1f, 0x38b70
0000000000038b60	add	x0, sp, #0xc0
0000000000038b64	bl	__ZNK5ccSet14CountTotalBitsEv
0000000000038b68	mov	x26, x0
0000000000038b6c	str	w0, [sp, #0x114]
0000000000038b70	ldr	x0, [x19, #0x30]
0000000000038b74	mov	w1, #0x20
0000000000038b78	mov	w2, #0x10
0000000000038b7c	mov	w3, #0x0
0000000000038b80	mov	x4, #0x0
0000000000038b84	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
0000000000038b88	add	x8, sp, #0x68
0000000000038b8c	mov	x1, x23
0000000000038b90	bl	__ZNK5ccAdj8Alpha_AAEi
0000000000038b94	add	x0, sp, #0x68
0000000000038b98	ldr	x1, [sp, #0x40]
0000000000038b9c	bl	__ZNK5ccSet16IntersectionSizeERKS_
0000000000038ba0	sub	w24, w24, w25
0000000000038ba4	sub	w23, w26, w0
0000000000038ba8	add	x0, sp, #0x68
0000000000038bac	bl	__ZN5ccSetD1Ev
0000000000038bb0	add	x0, sp, #0xc0
0000000000038bb4	bl	__ZN5ccSetD1Ev
0000000000038bb8	cmp	w24, #0x1
0000000000038bbc	b.ne	0x38bd8
0000000000038bc0	cmp	w23, #0x1
0000000000038bc4	b.eq	0x38bd8
0000000000038bc8	mov	w24, #0x0
0000000000038bcc	mov	x26, x21
0000000000038bd0	ldr	w25, [sp, #0x50]
0000000000038bd4	b	0x38dd0
0000000000038bd8	cmp	w24, #0x1
0000000000038bdc	ldr	w25, [sp, #0x50]
0000000000038be0	b.eq	0x38bf8
0000000000038be4	cmp	w23, #0x1
0000000000038be8	b.ne	0x38bf8
0000000000038bec	ldr	x26, [sp, #0x30]
0000000000038bf0	ldr	w24, [sp, #0x3c]
0000000000038bf4	b	0x38dd0
0000000000038bf8	ldr	x0, [x19, #0x8]
0000000000038bfc	bl	__ZNK14PerceptionData19GetBondDirections_REv
0000000000038c00	ldr	x26, [sp, #0x30]
0000000000038c04	mov	x24, x0
0000000000038c08	ldr	x0, [x19, #0x8]
0000000000038c0c	bl	__ZNK14PerceptionData19GetBondDirections_PEv
0000000000038c10	mov	x23, x0
0000000000038c14	ldrsw	x1, [x27]
0000000000038c18	ldr	x8, [x24]
0000000000038c1c	ldr	d11, [x8, x1, lsl #3]
0000000000038c20	ldr	x0, [x19, #0x30]
0000000000038c24	ldr	x8, [x0]
0000000000038c28	ldr	x8, [x8, #0x1a8]
0000000000038c2c	blr	x8
0000000000038c30	ldr	w8, [x0, #0x14]
0000000000038c34	ldr	x9, [sp, #0x18]
0000000000038c38	ldr	w9, [x9]
0000000000038c3c	cmp	w8, w9
0000000000038c40	b.eq	0x38c64
0000000000038c44	fadd	d11, d11, d10
0000000000038c48	fcmp	d11, d8
0000000000038c4c	b.lt	0x38c5c
0000000000038c50	fadd	d11, d11, d9
0000000000038c54	b	0x38c48
0000000000038c58	fadd	d11, d11, d8
0000000000038c5c	fcmp	d11, #0.0
0000000000038c60	b.mi	0x38c58
0000000000038c64	ldr	x8, [sp, #0x28]
; ... (truncated 356 instructions)
```

### `AaMapper_Impl::ExtendMapToAdjacentIsotopes()`

- **符号原名**：`__ZN13AaMapper_Impl27ExtendMapToAdjacentIsotopesEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：599 行

```asm
0000000000035310	stp	x28, x27, [sp, #-0x60]!
0000000000035314	stp	x26, x25, [sp, #0x10]
0000000000035318	stp	x24, x23, [sp, #0x20]
000000000003531c	stp	x22, x21, [sp, #0x30]
0000000000035320	stp	x20, x19, [sp, #0x40]
0000000000035324	stp	x29, x30, [sp, #0x50]
0000000000035328	add	x29, sp, #0x50
000000000003532c	sub	sp, sp, #0x2b0
0000000000035330	mov	x19, x0
0000000000035334	mov	w10, #0x0
0000000000035338	ldr	w8, [x0, #0x4b0]
000000000003533c	lsr	w9, w8, #6
0000000000035340	and	w9, w9, #0x2
0000000000035344	tst	w8, #0x40
0000000000035348	csinc	w27, w9, wzr, eq
000000000003534c	add	x9, x0, #0x458
0000000000035350	sub	x8, x29, #0xd8
0000000000035354	add	x11, x8, #0x8
0000000000035358	sub	x8, x29, #0xf0
000000000003535c	add	x8, x8, #0x8
0000000000035360	str	x8, [sp, #0x8]
0000000000035364	add	x8, sp, #0x1a0
0000000000035368	add	x8, x8, #0x8
000000000003536c	str	x8, [sp, #0x40]
0000000000035370	add	x8, sp, #0xd8
0000000000035374	add	x8, x8, #0x8
0000000000035378	stp	x9, x8, [sp, #0x30]
000000000003537c	add	x8, sp, #0xc0
0000000000035380	add	x21, x8, #0x8
0000000000035384	add	x8, x0, #0x468
0000000000035388	stp	x11, x8, [sp, #0x20]
000000000003538c	add	x22, sp, #0xa8
0000000000035390	adrp	x23, 2415 ; 0x9a4000
0000000000035394	ldr	x23, [x23, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000035398	add	x20, sp, #0x50
000000000003539c	str	w27, [sp, #0x4c]
00000000000353a0	cmp	w10, #0x1
00000000000353a4	str	w10, [sp, #0x4]
00000000000353a8	b.eq	0x353b8
00000000000353ac	cbnz	w10, 0x353c4
00000000000353b0	ldr	x8, [x19, #0x488]
00000000000353b4	b	0x353cc
00000000000353b8	ldr	x8, [x19, #0x488]
00000000000353bc	add	x8, x8, #0x8
00000000000353c0	b	0x353cc
00000000000353c4	ldr	x8, [x19, #0x488]
00000000000353c8	add	x8, x8, #0x10
00000000000353cc	ldr	x8, [x8]
00000000000353d0	str	x8, [sp, #0x10]
00000000000353d4	cbz	x8, 0x35b38
00000000000353d8	ldr	x8, [sp, #0x10]
00000000000353dc	ldr	x9, [x8]
00000000000353e0	ldr	x8, [x8, #0x8]
00000000000353e4	cmp	x9, x8
00000000000353e8	b.eq	0x35b38
00000000000353ec	str	x9, [sp, #0x18]
00000000000353f0	ldr	x24, [x9]
00000000000353f4	ldr	x8, [x24]
00000000000353f8	ldr	x8, [x8, #0x130]
00000000000353fc	mov	x0, x24
0000000000035400	blr	x8
0000000000035404	mov	x1, x0
0000000000035408	sub	x0, x29, #0xc0
000000000003540c	bl	__ZN5ccSetC1Ei
0000000000035410	ldr	x8, [sp, #0x20]
0000000000035414	stp	xzr, xzr, [x8]
0000000000035418	stur	x8, [x29, #-0xd8]
000000000003541c	ldr	x8, [sp, #0x8]
0000000000035420	stp	xzr, xzr, [x8]
0000000000035424	stur	x8, [x29, #-0xf0]
0000000000035428	ldr	x9, [x19, #0x458]
000000000003542c	ldr	x8, [x19, #0x460]
0000000000035430	cmp	x9, x8
0000000000035434	b.eq	0x354c8
0000000000035438	add	x25, x9, #0x10
000000000003543c	mov	x26, x25
0000000000035440	ldr	x9, [x26, #-0x10]!
0000000000035444	cmp	x9, x24
0000000000035448	b.ne	0x354b8
000000000003544c	ldur	w1, [x25, #-0x8]
0000000000035450	sub	x0, x29, #0xc0
0000000000035454	mov	w2, #0x1
0000000000035458	bl	__ZN5ccSet6SetMemEib
000000000003545c	str	x25, [sp, #0x1b8]
0000000000035460	sub	x0, x29, #0xd8
0000000000035464	add	x3, sp, #0x1b8
0000000000035468	add	x4, sp, #0x148
000000000003546c	mov	x1, x25
0000000000035470	mov	x2, x23
0000000000035474	bl	__ZNSt3__16__treeINS_12__value_typeIP10ccMolecule5ccSetEENS_19__map_value_compareIS3_S5_NS_4lessIS3_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS3_JRKNS_21piecewise_construct_tENS_5tupleIJRKS3_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
0000000000035478	add	x0, x0, #0x28
000000000003547c	ldr	w1, [x25, #0x8]
0000000000035480	mov	w2, #0x1
0000000000035484	bl	__ZN5ccSet6SetMemEib
0000000000035488	str	x26, [sp, #0x1b8]
000000000003548c	sub	x0, x29, #0xf0
0000000000035490	add	x3, sp, #0x1b8
0000000000035494	add	x4, sp, #0x148
0000000000035498	mov	x1, x26
000000000003549c	mov	x2, x23
00000000000354a0	bl	__ZNSt3__16__treeINS_12__value_typeI15ccComponentAtomS2_EENS_19__map_value_compareIS2_S3_NS_4lessIS2_EELb1EEENS_9allocatorIS3_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSF_IJEEEEEENS_4pairINS_15__tree_iteratorIS3_PNS_11__tree_nodeIS3_PvEElEEbEERKT_DpOT0_
00000000000354a4	ldr	x8, [x25]
00000000000354a8	ldr	w9, [x25, #0x8]
00000000000354ac	str	w9, [x0, #0x38]
00000000000354b0	str	x8, [x0, #0x30]
00000000000354b4	ldr	x8, [x19, #0x460]
00000000000354b8	add	x9, x25, #0x10
00000000000354bc	add	x25, x25, #0x20
00000000000354c0	cmp	x9, x8
00000000000354c4	b.ne	0x3543c
00000000000354c8	sub	x0, x29, #0xc0
00000000000354cc	bl	__ZNK5ccSet8IsFilledEv
00000000000354d0	tbnz	w0, #0x0, 0x35b0c
00000000000354d4	add	x8, sp, #0x1b8
00000000000354d8	sub	x0, x29, #0xc0
00000000000354dc	bl	__ZNK5ccSetcoEv
00000000000354e0	ldr	x0, [x19, #0x310]
00000000000354e4	ldr	x8, [x0, #0x58]!
00000000000354e8	ldr	x8, [x8, #0x130]
00000000000354ec	blr	x8
00000000000354f0	sub	w2, w0, #0x1
00000000000354f4	add	x0, sp, #0x1b8
00000000000354f8	mov	w1, #0x0
00000000000354fc	mov	w3, #0x0
0000000000035500	bl	__ZN5ccSet19ClearOutsideOfRangeEiib
0000000000035504	ldr	x8, [sp, #0x40]
0000000000035508	stp	xzr, xzr, [x8]
000000000003550c	str	x8, [sp, #0x1a0]
0000000000035510	ldur	x28, [x29, #-0xd8]
0000000000035514	ldr	x8, [sp, #0x20]
0000000000035518	cmp	x28, x8
000000000003551c	b.eq	0x3560c
0000000000035520	add	x0, x28, #0x28
0000000000035524	add	x8, sp, #0x148
0000000000035528	bl	__ZNK5ccSetcoEv
000000000003552c	add	x25, x28, #0x20
0000000000035530	str	x25, [sp, #0xf0]
0000000000035534	add	x0, sp, #0x1a0
0000000000035538	add	x3, sp, #0xf0
000000000003553c	add	x4, sp, #0x50
0000000000035540	mov	x1, x25
0000000000035544	mov	x2, x23
0000000000035548	bl	__ZNSt3__16__treeINS_12__value_typeIP10ccMolecule5ccSetEENS_19__map_value_compareIS3_S5_NS_4lessIS3_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS3_JRKNS_21piecewise_construct_tENS_5tupleIJRKS3_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
000000000003554c	add	x0, x0, #0x28
0000000000035550	add	x1, sp, #0x148
0000000000035554	bl	__ZN5ccSetaSERKS_
0000000000035558	add	x0, sp, #0x148
000000000003555c	bl	__ZN5ccSetD1Ev
0000000000035560	str	x25, [sp, #0x148]
0000000000035564	add	x0, sp, #0x1a0
0000000000035568	add	x3, sp, #0x148
000000000003556c	add	x4, sp, #0xf0
0000000000035570	mov	x1, x25
0000000000035574	mov	x2, x23
0000000000035578	bl	__ZNSt3__16__treeINS_12__value_typeIP10ccMolecule5ccSetEENS_19__map_value_compareIS3_S5_NS_4lessIS3_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS3_JRKNS_21piecewise_construct_tENS_5tupleIJRKS3_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
000000000003557c	mov	x26, x0
0000000000035580	ldr	x0, [x25]
0000000000035584	ldr	x8, [x0]
0000000000035588	ldr	x8, [x8, #0x130]
000000000003558c	blr	x8
0000000000035590	mov	x27, x0
0000000000035594	str	x25, [sp, #0x148]
0000000000035598	add	x0, sp, #0x1a0
000000000003559c	add	x3, sp, #0x148
00000000000355a0	add	x4, sp, #0xf0
00000000000355a4	mov	x1, x25
00000000000355a8	mov	x2, x23
00000000000355ac	bl	__ZNSt3__16__treeINS_12__value_typeIP10ccMolecule5ccSetEENS_19__map_value_compareIS3_S5_NS_4lessIS3_EELb1EEENS_9allocatorIS5_EEE25__emplace_unique_key_argsIS3_JRKNS_21piecewise_construct_tENS_5tupleIJRKS3_EEENSH_IJEEEEEENS_4pairINS_15__tree_iteratorIS5_PNS_11__tree_nodeIS5_PvEElEEbEERKT_DpOT0_
00000000000355b0	add	x8, x26, #0x28
00000000000355b4	ldr	w9, [x0, #0x70]
00000000000355b8	sub	w2, w9, #0x1
00000000000355bc	mov	x0, x8
00000000000355c0	mov	x1, x27
00000000000355c4	mov	w3, #0x0
00000000000355c8	bl	__ZN5ccSet19ClearOutsideOfRangeEiib
00000000000355cc	ldr	x9, [x28, #0x8]
00000000000355d0	cbz	x9, 0x355e4
00000000000355d4	mov	x8, x9
00000000000355d8	ldr	x9, [x9]
00000000000355dc	cbnz	x9, 0x355d4
00000000000355e0	b	0x355f8
00000000000355e4	ldr	x8, [x28, #0x10]
00000000000355e8	ldr	x9, [x8]
00000000000355ec	cmp	x9, x28
00000000000355f0	mov	x28, x8
00000000000355f4	b.ne	0x355e4
00000000000355f8	mov	x28, x8
00000000000355fc	ldr	x9, [sp, #0x20]
0000000000035600	cmp	x8, x9
0000000000035604	ldr	w27, [sp, #0x4c]
0000000000035608	b.ne	0x35520
000000000003560c	add	x0, sp, #0x148
0000000000035610	add	x1, sp, #0x1b8
0000000000035614	bl	__ZN5ccSetC1ERKS_
0000000000035618	ldr	w8, [sp, #0x198]
000000000003561c	cmn	w8, #0x1
0000000000035620	b.eq	0x35af0
0000000000035624	add	x0, sp, #0x148
0000000000035628	mov	w1, #-0x1
000000000003562c	bl	__ZNK5ccSet7NextMemEi
0000000000035630	mov	x25, x0
0000000000035634	cmn	w25, #0x1
0000000000035638	b.eq	0x35618
000000000003563c	add	x0, sp, #0x148
0000000000035640	mov	x1, x25
0000000000035644	mov	w2, #0x0
0000000000035648	bl	__ZN5ccSet6SetMemEib
000000000003564c	ldr	x8, [x19, #0x4a0]
0000000000035650	add	x0, x8, #0x38
0000000000035654	mov	x1, x25
0000000000035658	bl	__ZNK10ccSetArrayixEi
000000000003565c	add	x8, sp, #0xf0
0000000000035660	sub	x1, x29, #0xc0
0000000000035664	bl	__ZNK5ccSetanERKS_
0000000000035668	ldr	w26, [sp, #0x144]
000000000003566c	cbz	w27, 0x35690
0000000000035670	tbz	w26, #0x1f, 0x35684
0000000000035674	add	x0, sp, #0xf0
0000000000035678	bl	__ZNK5ccSet14CountTotalBitsEv
000000000003567c	mov	x26, x0
0000000000035680	str	w0, [sp, #0x144]
0000000000035684	cmp	w26, w27
0000000000035688	b.ge	0x35704
000000000003568c	b	0x35ad4
0000000000035690	tbz	w26, #0x1f, 0x356a4
0000000000035694	add	x0, sp, #0xf0
0000000000035698	bl	__ZNK5ccSet14CountTotalBitsEv
000000000003569c	mov	x26, x0
00000000000356a0	str	w0, [sp, #0x144]
00000000000356a4	mov	x0, x24
00000000000356a8	mov	w1, #0x20
00000000000356ac	mov	w2, #0x10
00000000000356b0	mov	w3, #0x0
00000000000356b4	mov	x4, #0x0
00000000000356b8	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
00000000000356bc	ldr	x8, [x0, #0x38]
00000000000356c0	mov	w9, #0x38
00000000000356c4	smull	x9, w25, w9
00000000000356c8	ldr	w8, [x8, x9]
00000000000356cc	cmp	w26, w8
00000000000356d0	b.eq	0x35704
00000000000356d4	mov	x0, x24
00000000000356d8	mov	w1, #0x20
00000000000356dc	mov	w2, #0x10
00000000000356e0	mov	w3, #0x0
00000000000356e4	mov	x4, #0x0
00000000000356e8	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
00000000000356ec	sxtw	x8, w25
00000000000356f0	ldr	x9, [x0, #0x38]
00000000000356f4	mov	w10, #0x38
; ... (truncated 349 instructions)
```

### `AaMapper_Impl::DenserSediment::Execute()`

- **符号原名**：`__ZN13AaMapper_Impl14DenserSediment7ExecuteEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：576 行

```asm
0000000000036548	stp	d9, d8, [sp, #-0x70]!
000000000003654c	stp	x28, x27, [sp, #0x10]
0000000000036550	stp	x26, x25, [sp, #0x20]
0000000000036554	stp	x24, x23, [sp, #0x30]
0000000000036558	stp	x22, x21, [sp, #0x40]
000000000003655c	stp	x20, x19, [sp, #0x50]
0000000000036560	stp	x29, x30, [sp, #0x60]
0000000000036564	add	x29, sp, #0x60
0000000000036568	sub	sp, sp, #0x280
000000000003656c	mov	x19, x0
0000000000036570	ldr	x8, [x0, #0x78]
0000000000036574	ldrsw	x26, [x8, #0x198]
0000000000036578	add	x20, x26, #0x1
000000000003657c	sub	x0, x29, #0x80
0000000000036580	mov	x1, x20
0000000000036584	bl	__ZNSt3__16vectorIN13AaMapper_Impl14BestPacketTypeENS_9allocatorIS2_EEEC2Em
0000000000036588	sub	x0, x29, #0x98
000000000003658c	mov	x1, x20
0000000000036590	bl	__ZNSt3__16vectorIN13AaMapper_Impl14BestPacketTypeENS_9allocatorIS2_EEEC2Em
0000000000036594	sub	x0, x29, #0xb0
0000000000036598	mov	x1, x20
000000000003659c	bl	__ZNSt3__16vectorINS_3setINS0_IiNS_9allocatorIiEEEENS_4lessIS4_EENS2_IS4_EEEENS2_IS8_EEEC2Em
00000000000365a0	sub	x0, x29, #0xc8
00000000000365a4	mov	x1, x20
00000000000365a8	bl	__ZNSt3__16vectorINS_3setINS0_IiNS_9allocatorIiEEEENS_4lessIS4_EENS2_IS4_EEEENS2_IS8_EEEC2Em
00000000000365ac	ldur	x20, [x29, #-0x80]
00000000000365b0	ldur	x21, [x29, #-0xb0]
00000000000365b4	ldr	x8, [x19, #0x70]
00000000000365b8	add	x1, x8, #0x320
00000000000365bc	mov	x0, x20
00000000000365c0	bl	__ZN13AaMapper_Impl14BestPacketTypeaSERKS0_
00000000000365c4	mov	x1, x0
00000000000365c8	ldur	x0, [x29, #-0x98]
00000000000365cc	bl	__ZN13AaMapper_Impl14BestPacketTypeaSERKS0_
00000000000365d0	ldr	x8, [x19, #0x70]
00000000000365d4	add	x9, x8, #0x430
00000000000365d8	cmp	x21, x9
00000000000365dc	b.eq	0x365f0
00000000000365e0	ldr	x1, [x8, #0x430]
00000000000365e4	add	x2, x8, #0x438
00000000000365e8	mov	x0, x21
00000000000365ec	bl	__ZNSt3__16__treeINS_6vectorIiNS_9allocatorIiEEEENS_4lessIS4_EENS2_IS4_EEE14__assign_multiINS_21__tree_const_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEEEvT_SG_
00000000000365f0	ldur	x0, [x29, #-0xc8]
00000000000365f4	cmp	x0, x21
00000000000365f8	b.eq	0x36608
00000000000365fc	mov	x2, x21
0000000000036600	ldr	x1, [x2], #0x8
0000000000036604	bl	__ZNSt3__16__treeINS_6vectorIiNS_9allocatorIiEEEENS_4lessIS4_EENS2_IS4_EEE14__assign_multiINS_21__tree_const_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEEEvT_SG_
0000000000036608	sub	x0, x29, #0xe0
000000000003660c	mov	x1, x26
0000000000036610	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEEC2Em
0000000000036614	sub	x0, x29, #0xf8
0000000000036618	mov	x1, x26
000000000003661c	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEEC2Em
0000000000036620	add	x0, sp, #0x190
0000000000036624	mov	w1, #-0x1
0000000000036628	bl	__ZN5ccSetC1Ei
000000000003662c	add	x0, sp, #0x178
0000000000036630	mov	x1, x26
0000000000036634	bl	__ZNSt3__16vectorI15ccAAMapper_PathNS_9allocatorIS1_EEEC2Em
0000000000036638	cmp	w26, #0x1
000000000003663c	b.lt	0x36c78
0000000000036640	mov	x22, #0x0
0000000000036644	add	x8, sp, #0x68
0000000000036648	add	x23, x8, #0xa8
000000000003664c	add	x24, x8, #0x50
0000000000036650	add	x8, x21, #0x8
0000000000036654	str	x8, [sp, #0x60]
0000000000036658	and	x26, x26, #0xffffffff
000000000003665c	mov	w25, #0xcccd
0000000000036660	movk	w25, #0xcccc, lsl #16
0000000000036664	str	x26, [sp, #0x50]
0000000000036668	ldr	x8, [x19, #0x78]
000000000003666c	add	x0, x8, #0x168
0000000000036670	mov	x1, x22
0000000000036674	bl	__ZNK10ccSetArrayixEi
0000000000036678	mov	x26, x0
000000000003667c	ldr	x0, [x19, #0x80]
0000000000036680	mov	x1, x26
0000000000036684	bl	__ZN13AaMapper_Impl10ccHagadone14InitPathToBestEPK5ccSet
0000000000036688	ldr	x0, [x19, #0x80]
000000000003668c	add	x3, sp, #0x190
0000000000036690	mov	x1, x26
0000000000036694	mov	w2, #0x0
0000000000036698	bl	__ZN13AaMapper_Impl10ccHagadone11MapFragmentERK5ccSetbPS2_
000000000003669c	ldur	x8, [x29, #-0xe0]
00000000000366a0	str	wzr, [x8, x22, lsl #2]
00000000000366a4	ldr	x28, [x19, #0x70]
00000000000366a8	mov	x0, x26
00000000000366ac	mov	w1, #-0x1
00000000000366b0	bl	__ZNK5ccSet7NextMemEi
00000000000366b4	mov	x27, x0
00000000000366b8	add	x28, x28, #0x378
00000000000366bc	cmn	w27, #0x1
00000000000366c0	b.eq	0x3670c
00000000000366c4	mov	x0, x28
00000000000366c8	mov	x1, x27
00000000000366cc	bl	__ZNK5ccSet5IsMemEi
00000000000366d0	cbz	w0, 0x366f8
00000000000366d4	ldr	x8, [x19, #0x78]
00000000000366d8	ldr	x0, [x8, #0x18]
00000000000366dc	mov	x1, x27
00000000000366e0	bl	__ZNK5ccAdj18IsExplicitHydrogenEi
00000000000366e4	tbnz	w0, #0x0, 0x366f8
00000000000366e8	ldur	x8, [x29, #-0xe0]
00000000000366ec	ldr	w9, [x8, x22, lsl #2]
00000000000366f0	add	w9, w9, #0x1
00000000000366f4	str	w9, [x8, x22, lsl #2]
00000000000366f8	mov	x0, x26
00000000000366fc	mov	x1, x27
0000000000036700	bl	__ZNK5ccSet7NextMemEi
0000000000036704	mov	x27, x0
0000000000036708	b	0x366bc
000000000003670c	ldr	x8, [x19, #0x70]
0000000000036710	add	x1, x8, #0x3d0
0000000000036714	add	x0, sp, #0x190
0000000000036718	bl	__ZN5ccSetpLERKS_
000000000003671c	ldr	x8, [x19, #0x70]
0000000000036720	add	x0, x8, #0x328
0000000000036724	ldp	x9, x8, [x20, #0x10]
0000000000036728	sub	x8, x8, x9
000000000003672c	lsr	x8, x8, #2
0000000000036730	mul	w1, w8, w25
0000000000036734	add	x8, sp, #0x68
0000000000036738	mov	w2, #-0x1
000000000003673c	bl	__ZNK15ccAAMapper_Path8SubrangeEii
0000000000036740	ldr	x8, [sp, #0x178]
0000000000036744	add	x0, x8, x22, lsl #8
0000000000036748	add	x1, sp, #0x68
000000000003674c	bl	__ZN15ccAAMapper_PathaSERKS_
0000000000036750	mov	x0, x23
0000000000036754	bl	__ZN5ccSetD1Ev
0000000000036758	mov	x0, x24
000000000003675c	bl	__ZN5ccSetD1Ev
0000000000036760	ldr	x0, [sp, #0xa0]
0000000000036764	cbz	x0, 0x36770
0000000000036768	str	x0, [sp, #0xa8]
000000000003676c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000036770	ldr	x0, [sp, #0x88]
0000000000036774	cbz	x0, 0x36780
0000000000036778	str	x0, [sp, #0x90]
000000000003677c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000036780	ldr	x0, [sp, #0x70]
0000000000036784	cbz	x0, 0x36790
0000000000036788	str	x0, [sp, #0x78]
000000000003678c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000036790	ldr	x8, [sp, #0x178]
0000000000036794	add	x8, x8, x22, lsl #8
0000000000036798	ldr	x26, [x8, #0x8]
000000000003679c	ldr	x8, [x8, #0x10]
00000000000367a0	cmp	x26, x8
00000000000367a4	b.eq	0x367dc
00000000000367a8	ldr	x8, [x19, #0x78]
00000000000367ac	ldr	x0, [x8, #0x18]
00000000000367b0	ldr	w1, [x26]
00000000000367b4	bl	__ZNK5ccAdj18IsExplicitHydrogenEi
00000000000367b8	tbnz	w0, #0x0, 0x367cc
00000000000367bc	ldur	x8, [x29, #-0xf8]
00000000000367c0	ldr	w9, [x8, x22, lsl #2]
00000000000367c4	add	w9, w9, #0x1
00000000000367c8	str	w9, [x8, x22, lsl #2]
00000000000367cc	add	x26, x26, #0x14
00000000000367d0	ldr	x8, [sp, #0x178]
00000000000367d4	add	x8, x8, x22, lsl #8
00000000000367d8	b	0x3679c
00000000000367dc	ldr	x8, [x19, #0x70]
00000000000367e0	add	x0, x8, #0x320
00000000000367e4	mov	x1, x20
00000000000367e8	bl	__ZN13AaMapper_Impl14BestPacketTypeaSERKS0_
00000000000367ec	ldr	x0, [x19, #0x70]
00000000000367f0	add	x8, x0, #0x430
00000000000367f4	cmp	x8, x21
00000000000367f8	b.eq	0x36810
00000000000367fc	ldr	x1, [x21]
0000000000036800	mov	x0, x8
0000000000036804	ldr	x2, [sp, #0x60]
0000000000036808	bl	__ZNSt3__16__treeINS_6vectorIiNS_9allocatorIiEEEENS_4lessIS4_EENS2_IS4_EEE14__assign_multiINS_21__tree_const_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEEEvT_SG_
000000000003680c	ldr	x0, [x19, #0x70]
0000000000036810	bl	__ZN13AaMapper_Impl11TimeExpiredEv
0000000000036814	cmp	w0, #0x0
0000000000036818	b.gt	0x36c80
000000000003681c	add	x22, x22, #0x1
0000000000036820	ldr	x26, [sp, #0x50]
0000000000036824	cmp	x22, x26
0000000000036828	b.ne	0x36668
000000000003682c	mov	x8, #0x0
0000000000036830	ldr	x9, [x19]
0000000000036834	ldur	x10, [x29, #-0xe0]
0000000000036838	str	w8, [x9, x8, lsl #2]
000000000003683c	cbz	x8, 0x36870
0000000000036840	mov	x11, #0x0
0000000000036844	ldrsw	x12, [x9, x11, lsl #2]
0000000000036848	ldr	w14, [x10, x12, lsl #2]
000000000003684c	ldrsw	x13, [x9, x8, lsl #2]
0000000000036850	ldr	w15, [x10, x13, lsl #2]
0000000000036854	cmp	w14, w15
0000000000036858	b.ge	0x36864
000000000003685c	str	w12, [x9, x8, lsl #2]
0000000000036860	str	w13, [x9, x11, lsl #2]
0000000000036864	add	x11, x11, #0x1
0000000000036868	cmp	x8, x11
000000000003686c	b.ne	0x36844
0000000000036870	add	x8, x8, #0x1
0000000000036874	cmp	x8, x26
0000000000036878	b.ne	0x36838
000000000003687c	mov	x20, #0x0
0000000000036880	mov	x21, #-0x1
0000000000036884	mov	w27, #0x1
0000000000036888	adrp	x8, 2338 ; 0x958000
000000000003688c	ldr	d8, [x8, #0x8b0]
0000000000036890	mov	w22, #0x18
0000000000036894	mov	w23, #0x110
0000000000036898	ldr	x0, [x19, #0x70]
000000000003689c	bl	__ZN13AaMapper_Impl11TimeExpiredEv
00000000000368a0	mov	x24, x0
00000000000368a4	cmp	w0, #0x1
00000000000368a8	b.gt	0x36c6c
00000000000368ac	ldr	x8, [x19]
00000000000368b0	ldr	w25, [x8, x20, lsl #2]
00000000000368b4	cmp	x20, #0x0
00000000000368b8	cset	w2, eq
00000000000368bc	add	x3, sp, #0x178
00000000000368c0	mov	x0, x19
00000000000368c4	mov	x1, x20
00000000000368c8	bl	__ZN13AaMapper_Impl14DenserSediment18DepositOneFragmentEibRKNSt3__16vectorI15ccAAMapper_PathNS1_9allocatorIS3_EEEE
00000000000368cc	cmp	w24, #0x0
00000000000368d0	b.gt	0x36c10
00000000000368d4	sxtw	x9, w25
00000000000368d8	ldr	x8, [sp, #0x178]
00000000000368dc	str	x9, [sp, #0x30]
00000000000368e0	add	x8, x8, x9, lsl #8
00000000000368e4	ldp	x8, x9, [x8, #0x8]
00000000000368e8	sub	x8, x9, x8
00000000000368ec	lsr	x8, x8, #2
00000000000368f0	mov	w9, #0xcccd
00000000000368f4	movk	w9, #0xcccc, lsl #16
00000000000368f8	mul	w8, w8, w9
00000000000368fc	cmp	w0, w8
0000000000036900	b.eq	0x36c10
0000000000036904	ldr	x8, [x19, #0x70]
0000000000036908	add	x1, x8, #0x320
000000000003690c	add	x0, sp, #0x68
0000000000036910	bl	__ZN13AaMapper_Impl14BestPacketTypeC2ERKS0_
0000000000036914	mov	x0, x19
0000000000036918	bl	__ZNK13AaMapper_Impl14DenserSediment14NumMissedAtomsEv
000000000003691c	str	w0, [sp, #0x60]
0000000000036920	str	w24, [sp, #0x14]
0000000000036924	stp	x23, x22, [sp, #0x20]
0000000000036928	str	x21, [sp, #0x18]
000000000003692c	mov	x0, x19
; ... (truncated 326 instructions)
```

### `AaMapper_Impl::MakeCorrespondenceLists()`

- **符号原名**：`__ZN13AaMapper_Impl23MakeCorrespondenceListsEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：365 行

```asm
0000000000034968	sub	sp, sp, #0xa0
000000000003496c	stp	x28, x27, [sp, #0x40]
0000000000034970	stp	x26, x25, [sp, #0x50]
0000000000034974	stp	x24, x23, [sp, #0x60]
0000000000034978	stp	x22, x21, [sp, #0x70]
000000000003497c	stp	x20, x19, [sp, #0x80]
0000000000034980	stp	x29, x30, [sp, #0x90]
0000000000034984	add	x29, sp, #0x90
0000000000034988	mov	x19, x0
000000000003498c	add	x20, x0, #0x508
0000000000034990	ldr	x0, [x0, #0x310]
0000000000034994	ldr	x8, [x0, #0x58]!
0000000000034998	ldr	x8, [x8, #0x130]
000000000003499c	blr	x8
00000000000349a0	mov	x21, x0
00000000000349a4	ldr	x0, [x19, #0x318]
00000000000349a8	ldr	x8, [x0, #0x58]!
00000000000349ac	ldr	x8, [x8, #0x130]
00000000000349b0	blr	x8
00000000000349b4	mov	x2, x0
00000000000349b8	mov	x0, x20
00000000000349bc	mov	x1, x21
00000000000349c0	mov	w3, #0x1
00000000000349c4	bl	__ZN10ccSetArray6ResizeEiib
00000000000349c8	add	x21, x19, #0x4d0
00000000000349cc	ldr	x0, [x19, #0x310]
00000000000349d0	ldr	x8, [x0, #0x58]!
00000000000349d4	ldr	x8, [x8, #0x130]
00000000000349d8	blr	x8
00000000000349dc	mov	x22, x0
00000000000349e0	ldr	x0, [x19, #0x318]
00000000000349e4	ldr	x8, [x0, #0x58]!
00000000000349e8	ldr	x8, [x8, #0x130]
00000000000349ec	blr	x8
00000000000349f0	mov	x2, x0
00000000000349f4	mov	x0, x21
00000000000349f8	mov	x1, x22
00000000000349fc	mov	w3, #0x1
0000000000034a00	bl	__ZN10ccSetArray6ResizeEiib
0000000000034a04	mov	x22, #0x0
0000000000034a08	add	x8, sp, #0x18
0000000000034a0c	add	x8, x8, #0x8
0000000000034a10	stp	xzr, xzr, [sp, #0x20]
0000000000034a14	str	x8, [sp, #0x8]
0000000000034a18	str	x8, [sp, #0x18]
0000000000034a1c	ldr	x0, [x19, #0x310]
0000000000034a20	ldr	x8, [x0, #0x58]!
0000000000034a24	ldr	x8, [x8, #0x130]
0000000000034a28	blr	x8
0000000000034a2c	mov	x8, x0
0000000000034a30	ldr	x0, [x19, #0x310]
0000000000034a34	cmp	x22, w8, sxtw
0000000000034a38	b.ge	0x34ce8
0000000000034a3c	ldr	x8, [x0, #0x58]!
0000000000034a40	ldr	x8, [x8, #0x198]
0000000000034a44	mov	x1, x22
0000000000034a48	blr	x8
0000000000034a4c	ldr	x28, [x0, #0x50]
0000000000034a50	mov	x0, x20
0000000000034a54	mov	x1, x22
0000000000034a58	bl	__ZN10ccSetArrayixEi
0000000000034a5c	mov	x25, x0
0000000000034a60	mov	x0, x21
0000000000034a64	mov	x1, x22
0000000000034a68	bl	__ZN10ccSetArrayixEi
0000000000034a6c	mov	x24, x0
0000000000034a70	ldr	x8, [x19, #0x2b0]
0000000000034a74	ldr	x23, [x8, x22, lsl #3]
0000000000034a78	ldr	x8, [x19, #0x280]
0000000000034a7c	ldr	x9, [x8, x22, lsl #3]
0000000000034a80	str	x9, [sp, #0x10]
0000000000034a84	ldr	x13, [sp, #0x20]
0000000000034a88	cbz	x13, 0x34ad4
0000000000034a8c	ldr	x8, [sp, #0x8]
0000000000034a90	mov	x10, x13
0000000000034a94	mov	x11, x8
0000000000034a98	ldr	x12, [x13, #0x20]
0000000000034a9c	add	x8, x13, #0x8
0000000000034aa0	cmp	x12, x9
0000000000034aa4	csel	x13, x8, x13, lt
0000000000034aa8	csel	x8, x11, x10, lt
0000000000034aac	ldr	x13, [x13]
0000000000034ab0	cbnz	x13, 0x34a90
0000000000034ab4	ldr	x13, [sp, #0x8]
0000000000034ab8	cmp	x8, x13
0000000000034abc	b.eq	0x34ad4
0000000000034ac0	cmp	x12, x9
0000000000034ac4	csel	x10, x11, x10, lt
0000000000034ac8	ldr	x10, [x10, #0x20]
0000000000034acc	cmp	x9, x10
0000000000034ad0	b.ge	0x34c98
0000000000034ad4	cmp	x28, #0x0
0000000000034ad8	cset	w27, eq
0000000000034adc	mov	x26, #0x0
0000000000034ae0	ldr	x0, [x19, #0x318]
0000000000034ae4	ldr	x8, [x0, #0x58]!
0000000000034ae8	ldr	x8, [x8, #0x130]
0000000000034aec	blr	x8
0000000000034af0	cmp	x26, w0, sxtw
0000000000034af4	b.ge	0x34c64
0000000000034af8	ldr	x0, [x19, #0x318]
0000000000034afc	ldr	x8, [x0, #0x58]!
0000000000034b00	ldr	x8, [x8, #0x198]
0000000000034b04	mov	x1, x26
0000000000034b08	blr	x8
0000000000034b0c	ldr	x8, [x19, #0x2c8]
0000000000034b10	ldr	x8, [x8, x26, lsl #3]
0000000000034b14	cmp	x23, x8
0000000000034b18	b.ne	0x34c5c
0000000000034b1c	ldr	x8, [x0, #0x50]
0000000000034b20	cmp	x8, #0x0
0000000000034b24	cset	w9, eq
0000000000034b28	and	w9, w27, w9
0000000000034b2c	tbz	w9, #0x0, 0x34b68
0000000000034b30	mov	x0, x25
0000000000034b34	mov	x1, x26
0000000000034b38	mov	w2, #0x1
0000000000034b3c	bl	__ZN5ccSet6SetMemEib
0000000000034b40	ldr	x8, [sp, #0x10]
0000000000034b44	ldr	x9, [x19, #0x298]
0000000000034b48	ldr	x9, [x9, x26, lsl #3]
0000000000034b4c	cmp	x8, x9
0000000000034b50	b.ne	0x34c5c
0000000000034b54	mov	x0, x24
0000000000034b58	mov	x1, x26
0000000000034b5c	mov	w2, #0x1
0000000000034b60	bl	__ZN5ccSet6SetMemEib
0000000000034b64	b	0x34c5c
0000000000034b68	cbz	x28, 0x34bdc
0000000000034b6c	cbz	x8, 0x34bdc
0000000000034b70	ldrb	w9, [x28, #0x17]
0000000000034b74	sxtb	w10, w9
0000000000034b78	ldr	x11, [x28, #0x8]
0000000000034b7c	cmp	w10, #0x0
0000000000034b80	csel	x2, x11, x9, lt
0000000000034b84	ldrb	w11, [x8, #0x17]
0000000000034b88	sxtb	w10, w11
0000000000034b8c	ldr	x12, [x8, #0x8]
0000000000034b90	cmp	w10, #0x0
0000000000034b94	csel	x11, x12, x11, lt
0000000000034b98	cmp	x2, x11
0000000000034b9c	b.ne	0x34c5c
0000000000034ba0	ldr	x11, [x8]
0000000000034ba4	cmp	w10, #0x0
0000000000034ba8	csel	x1, x11, x8, lt
0000000000034bac	tbnz	w9, #0x7, 0x34c30
0000000000034bb0	cbz	x2, 0x34b30
0000000000034bb4	mov	x10, x28
0000000000034bb8	ldrb	w11, [x10]
0000000000034bbc	ldrb	w12, [x1]
0000000000034bc0	cmp	w11, w12
0000000000034bc4	b.ne	0x34bdc
0000000000034bc8	add	x10, x10, #0x1
0000000000034bcc	add	x1, x1, #0x1
0000000000034bd0	subs	x9, x9, #0x1
0000000000034bd4	b.ne	0x34bb8
0000000000034bd8	b	0x34b30
0000000000034bdc	cbz	x28, 0x34bf4
0000000000034be0	cbnz	x8, 0x34bf4
0000000000034be4	ldrsb	w9, [x28, #0x17]
0000000000034be8	tbnz	w9, #0x1f, 0x34c1c
0000000000034bec	mov	x8, x28
0000000000034bf0	b	0x34c10
0000000000034bf4	cmp	x8, #0x0
0000000000034bf8	cset	w9, ne
0000000000034bfc	and	w9, w27, w9
0000000000034c00	cmp	w9, #0x1
0000000000034c04	b.ne	0x34c5c
0000000000034c08	ldrsb	w9, [x8, #0x17]
0000000000034c0c	tbnz	w9, #0x1f, 0x34c40
0000000000034c10	cmp	w9, #0x1
0000000000034c14	b.eq	0x34c50
0000000000034c18	b	0x34c5c
0000000000034c1c	ldr	x8, [x28, #0x8]
0000000000034c20	cmp	x8, #0x1
0000000000034c24	b.ne	0x34c5c
0000000000034c28	ldr	x8, [x28]
0000000000034c2c	b	0x34c50
0000000000034c30	ldr	x0, [x28]
0000000000034c34	bl	0x88967c ; symbol stub for: _memcmp
0000000000034c38	cbnz	w0, 0x34c5c
0000000000034c3c	b	0x34b30
0000000000034c40	ldr	x9, [x8, #0x8]
0000000000034c44	cmp	x9, #0x1
0000000000034c48	b.ne	0x34c5c
0000000000034c4c	ldr	x8, [x8]
0000000000034c50	ldrb	w8, [x8]
0000000000034c54	cmp	w8, #0x52
0000000000034c58	b.eq	0x34b30
0000000000034c5c	add	x26, x26, #0x1
0000000000034c60	b	0x34ae0
0000000000034c64	tbz	w27, #0x0, 0x34c90
0000000000034c68	add	x8, sp, #0x10
0000000000034c6c	str	x8, [sp, #0x38]
0000000000034c70	add	x0, sp, #0x18
0000000000034c74	add	x1, sp, #0x10
0000000000034c78	add	x3, sp, #0x38
0000000000034c7c	add	x4, sp, #0x30
0000000000034c80	adrp	x2, 2416 ; 0x9a4000
0000000000034c84	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000034c88	bl	__ZNSt3__16__treeINS_12__value_typeIliEENS_19__map_value_compareIlS2_NS_4lessIlEELb1EEENS_9allocatorIS2_EEE25__emplace_unique_key_argsIlJRKNS_21piecewise_construct_tENS_5tupleIJRKlEEENSE_IJEEEEEENS_4pairINS_15__tree_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEbEERKT_DpOT0_
0000000000034c8c	str	w22, [x0, #0x28]
0000000000034c90	add	x22, x22, #0x1
0000000000034c94	b	0x34a1c
0000000000034c98	cmp	x28, #0x0
0000000000034c9c	cset	w27, eq
0000000000034ca0	cbnz	x28, 0x34adc
0000000000034ca4	ldr	x9, [sp, #0x8]
0000000000034ca8	cmp	x8, x9
0000000000034cac	b.eq	0x34adc
0000000000034cb0	ldr	w26, [x8, #0x28]
0000000000034cb4	mov	x0, x20
0000000000034cb8	mov	x1, x26
0000000000034cbc	bl	__ZN10ccSetArrayixEi
0000000000034cc0	mov	x1, x0
0000000000034cc4	mov	x0, x25
0000000000034cc8	bl	__ZN5ccSetaSERKS_
0000000000034ccc	mov	x0, x21
0000000000034cd0	mov	x1, x26
0000000000034cd4	bl	__ZN10ccSetArrayixEi
0000000000034cd8	mov	x1, x0
0000000000034cdc	mov	x0, x24
0000000000034ce0	bl	__ZN5ccSetaSERKS_
0000000000034ce4	b	0x34c90
0000000000034ce8	ldp	x8, x9, [x0, #0xe8]
0000000000034cec	cmp	x8, x9
0000000000034cf0	b.ne	0x34d04
0000000000034cf4	ldr	x8, [x19, #0x318]
0000000000034cf8	ldp	x9, x8, [x8, #0xe8]
0000000000034cfc	cmp	x9, x8
0000000000034d00	b.eq	0x34ea0
0000000000034d04	mov	w22, #0x0
0000000000034d08	add	x0, x0, #0x58
0000000000034d0c	mov	w1, #0x20
0000000000034d10	mov	w2, #0x10
0000000000034d14	mov	w3, #0x0
0000000000034d18	mov	x4, #0x0
0000000000034d1c	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
0000000000034d20	bl	__ZNK5ccAdj11GetFragInfoEv
0000000000034d24	ldr	w8, [x0, #0x48]
0000000000034d28	cmp	w22, w8
0000000000034d2c	b.ge	0x34ea0
0000000000034d30	ldr	x8, [x19, #0x310]
0000000000034d34	add	x0, x8, #0x58
0000000000034d38	mov	w1, #0x20
0000000000034d3c	mov	w2, #0x10
0000000000034d40	mov	w3, #0x0
0000000000034d44	mov	x4, #0x0
0000000000034d48	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
0000000000034d4c	bl	__ZNK5ccAdj11GetFragInfoEv
; ... (truncated 115 instructions)
```

### `AaMapper_Impl::AssignLeftoverPartialFragments()`

- **符号原名**：`__ZN13AaMapper_Impl30AssignLeftoverPartialFragmentsEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：256 行

```asm
0000000000035c6c	stp	x28, x27, [sp, #-0x60]!
0000000000035c70	stp	x26, x25, [sp, #0x10]
0000000000035c74	stp	x24, x23, [sp, #0x20]
0000000000035c78	stp	x22, x21, [sp, #0x30]
0000000000035c7c	stp	x20, x19, [sp, #0x40]
0000000000035c80	stp	x29, x30, [sp, #0x50]
0000000000035c84	add	x29, sp, #0x50
0000000000035c88	sub	sp, sp, #0x240
0000000000035c8c	ldrh	w8, [x0, #0x44c]
0000000000035c90	cmp	w8, #0x40
0000000000035c94	b.lo	0x35f84
0000000000035c98	mov	x19, x0
0000000000035c9c	add	x20, x0, #0x378
0000000000035ca0	add	x8, sp, #0x130
0000000000035ca4	mov	x0, x20
0000000000035ca8	bl	__ZNK5ccSetcoEv
0000000000035cac	add	x21, x19, #0x3d0
0000000000035cb0	add	x8, sp, #0xd8
0000000000035cb4	mov	x0, x21
0000000000035cb8	bl	__ZNK5ccSetcoEv
0000000000035cbc	ldr	w8, [sp, #0x180]
0000000000035cc0	ldr	w9, [sp, #0x128]
0000000000035cc4	cmn	w8, #0x1
0000000000035cc8	ccmn	w9, #0x1, #0x4, ne
0000000000035ccc	b.eq	0x35f74
0000000000035cd0	ldr	x0, [x19, #0x4b8]
0000000000035cd4	mov	x1, #0x0
0000000000035cd8	bl	__ZN13AaMapper_Impl10ccHagadone14InitPathToBestEPK5ccSet
0000000000035cdc	ldr	x8, [x19, #0x4b8]
0000000000035ce0	ldr	x9, [x8, #0x48]
0000000000035ce4	str	x9, [x8, #0x50]
0000000000035ce8	add	x0, sp, #0x80
0000000000035cec	add	x1, sp, #0x130
0000000000035cf0	bl	__ZN5ccSetC1ERKS_
0000000000035cf4	ldr	w8, [sp, #0x180]
0000000000035cf8	cmn	w8, #0x1
0000000000035cfc	b.eq	0x35f6c
0000000000035d00	add	x8, sp, #0x8
0000000000035d04	add	x22, x8, #0x8
0000000000035d08	sub	x25, x29, #0xb0
0000000000035d0c	mov	x26, #-0x5555555555555556
0000000000035d10	movk	x26, #0xaaab
0000000000035d14	mov	w27, #0x7e
0000000000035d18	add	x28, sp, #0x68
0000000000035d1c	stp	xzr, xzr, [sp, #0x68]
0000000000035d20	str	xzr, [sp, #0x78]
0000000000035d24	ldr	x23, [x19, #0x310]
0000000000035d28	add	x0, sp, #0x8
0000000000035d2c	mov	w1, #-0x1
0000000000035d30	bl	__ZN5ccSetC1Ei
0000000000035d34	add	x0, sp, #0x8
0000000000035d38	add	x1, sp, #0x130
0000000000035d3c	bl	__ZN5ccSetaSERKS_
0000000000035d40	ldr	x8, [x23, #0x58]!
0000000000035d44	ldr	x8, [x8, #0x130]
0000000000035d48	mov	x0, x23
0000000000035d4c	blr	x8
0000000000035d50	mov	x1, x0
0000000000035d54	add	x0, sp, #0x8
0000000000035d58	mov	w2, #0x0
0000000000035d5c	mov	w3, #0x1
0000000000035d60	bl	__ZN5ccSet6ResizeEibb
0000000000035d64	sub	x8, x29, #0xb0
0000000000035d68	add	x0, sp, #0x8
0000000000035d6c	bl	__ZNK5ccSetcoEv
0000000000035d70	mov	x0, x23
0000000000035d74	mov	w1, #0x20
0000000000035d78	mov	w2, #0x10
0000000000035d7c	mov	w3, #0x0
0000000000035d80	mov	x4, #0x0
0000000000035d84	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
0000000000035d88	ldr	w8, [sp, #0x58]
0000000000035d8c	cmn	w8, #0x1
0000000000035d90	b.eq	0x35de4
0000000000035d94	mov	x23, x0
0000000000035d98	add	x0, sp, #0x8
0000000000035d9c	mov	w1, #-0x1
0000000000035da0	bl	__ZNK5ccSet7NextMemEi
0000000000035da4	mov	x1, x0
0000000000035da8	add	x8, sp, #0x188
0000000000035dac	sub	x2, x29, #0xb0
0000000000035db0	mov	x0, x23
0000000000035db4	bl	__ZNK5ccAdj7Path_AAEiRK5ccSet
0000000000035db8	add	x0, sp, #0x68
0000000000035dbc	add	x1, sp, #0x188
0000000000035dc0	bl	__ZNSt3__16vectorI5ccSetNS_9allocatorIS1_EEE9push_backB8ue170006ERKS1_
0000000000035dc4	add	x0, sp, #0x8
0000000000035dc8	add	x1, sp, #0x188
0000000000035dcc	bl	__ZN5ccSetmIERKS_
0000000000035dd0	add	x0, sp, #0x188
0000000000035dd4	bl	__ZN5ccSetD1Ev
0000000000035dd8	ldr	w8, [sp, #0x58]
0000000000035ddc	cmn	w8, #0x1
0000000000035de0	b.ne	0x35d98
0000000000035de4	sub	x0, x29, #0xb0
0000000000035de8	bl	__ZN5ccSetD1Ev
0000000000035dec	add	x0, sp, #0x8
0000000000035df0	bl	__ZN5ccSetD1Ev
0000000000035df4	stp	xzr, xzr, [x29, #-0xb0]
0000000000035df8	stur	xzr, [x29, #-0xa0]
0000000000035dfc	ldp	x23, x8, [sp, #0x68]
0000000000035e00	cmp	x23, x8
0000000000035e04	b.eq	0x35e80
0000000000035e08	str	wzr, [sp, #0x8]
0000000000035e0c	mov	x0, x22
0000000000035e10	mov	x1, x23
0000000000035e14	bl	__ZN5ccSetC1ERKS_
0000000000035e18	mov	x0, x23
0000000000035e1c	mov	w1, #-0x1
0000000000035e20	bl	__ZNK5ccSet7NextMemEi
0000000000035e24	mov	x24, x0
0000000000035e28	cmn	w24, #0x1
0000000000035e2c	b.eq	0x35e60
0000000000035e30	ldr	x0, [x19, #0x490]
0000000000035e34	mov	x1, x24
0000000000035e38	bl	__ZNK5ccAdj18IsExplicitHydrogenEi
0000000000035e3c	tbnz	w0, #0x0, 0x35e4c
0000000000035e40	ldr	w8, [sp, #0x8]
0000000000035e44	add	w8, w8, #0x1
0000000000035e48	str	w8, [sp, #0x8]
0000000000035e4c	mov	x0, x23
0000000000035e50	mov	x1, x24
0000000000035e54	bl	__ZNK5ccSet7NextMemEi
0000000000035e58	mov	x24, x0
0000000000035e5c	b	0x35e28
0000000000035e60	mov	x0, x22
0000000000035e64	bl	__ZN5ccSetD1Ev
0000000000035e68	add	x23, x23, #0x58
0000000000035e6c	ldr	x8, [sp, #0x70]
0000000000035e70	cmp	x23, x8
0000000000035e74	b.ne	0x35e08
0000000000035e78	ldp	x0, x1, [x29, #-0xb0]
0000000000035e7c	b	0x35e88
0000000000035e80	mov	x1, #0x0
0000000000035e84	mov	x0, #0x0
0000000000035e88	subs	x8, x1, x0
0000000000035e8c	asr	x8, x8, #5
0000000000035e90	mul	x8, x8, x26
0000000000035e94	clz	x8, x8
0000000000035e98	sub	x8, x27, x8, lsl #1
0000000000035e9c	cmp	x1, x0
0000000000035ea0	csel	x3, xzr, x8, eq
0000000000035ea4	add	x2, sp, #0x188
0000000000035ea8	mov	w4, #0x1
0000000000035eac	bl	__ZNSt3__111__introsortINS_17_ClassicAlgPolicyERNS_6__lessIvvEEPNS_4pairIi5ccSetEELb0EEEvT1_S9_T0_NS_15iterator_traitsIS9_E15difference_typeEb
0000000000035eb0	ldur	x23, [x29, #-0xb0]
0000000000035eb4	ldur	x8, [x29, #-0xa8]
0000000000035eb8	cmp	x23, x8
0000000000035ebc	b.eq	0x35efc
0000000000035ec0	add	x1, x23, #0x8
0000000000035ec4	ldr	x0, [x19, #0x4b8]
0000000000035ec8	mov	w2, #0x0
0000000000035ecc	mov	x3, x21
0000000000035ed0	bl	__ZN13AaMapper_Impl10ccHagadone11MapFragmentERK5ccSetbPS2_
0000000000035ed4	add	x8, sp, #0x8
0000000000035ed8	mov	x0, x20
0000000000035edc	bl	__ZNK5ccSetcoEv
0000000000035ee0	add	x0, sp, #0x130
0000000000035ee4	add	x1, sp, #0x8
0000000000035ee8	bl	__ZN5ccSetaSERKS_
0000000000035eec	add	x0, sp, #0x8
0000000000035ef0	bl	__ZN5ccSetD1Ev
0000000000035ef4	add	x23, x23, #0x60
0000000000035ef8	b	0x35eb4
0000000000035efc	ldr	w23, [sp, #0x184]
0000000000035f00	tbz	w23, #0x1f, 0x35f14
0000000000035f04	add	x0, sp, #0x130
0000000000035f08	bl	__ZNK5ccSet14CountTotalBitsEv
0000000000035f0c	mov	x23, x0
0000000000035f10	str	w0, [sp, #0x184]
0000000000035f14	ldr	w24, [sp, #0xd4]
0000000000035f18	tbz	w24, #0x1f, 0x35f2c
0000000000035f1c	add	x0, sp, #0x80
0000000000035f20	bl	__ZNK5ccSet14CountTotalBitsEv
0000000000035f24	mov	x24, x0
0000000000035f28	str	w0, [sp, #0xd4]
0000000000035f2c	cmp	w23, w24
0000000000035f30	b.ge	0x35f40
0000000000035f34	add	x0, sp, #0x80
0000000000035f38	add	x1, sp, #0x130
0000000000035f3c	bl	__ZN5ccSetaSERKS_
0000000000035f40	str	x25, [sp, #0x8]
0000000000035f44	add	x0, sp, #0x8
0000000000035f48	bl	__ZNSt3__16vectorINS_4pairIi5ccSetEENS_9allocatorIS3_EEE16__destroy_vectorclB8ue170006Ev
0000000000035f4c	str	x28, [sp, #0x8]
0000000000035f50	add	x0, sp, #0x8
0000000000035f54	bl	__ZNSt3__16vectorI5ccSetNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
0000000000035f58	cmp	w23, w24
0000000000035f5c	b.ge	0x35f6c
0000000000035f60	ldr	w8, [sp, #0x180]
0000000000035f64	cmn	w8, #0x1
0000000000035f68	b.ne	0x35d1c
0000000000035f6c	add	x0, sp, #0x80
0000000000035f70	bl	__ZN5ccSetD1Ev
0000000000035f74	add	x0, sp, #0xd8
0000000000035f78	bl	__ZN5ccSetD1Ev
0000000000035f7c	add	x0, sp, #0x130
0000000000035f80	bl	__ZN5ccSetD1Ev
0000000000035f84	add	sp, sp, #0x240
0000000000035f88	ldp	x29, x30, [sp, #0x50]
0000000000035f8c	ldp	x20, x19, [sp, #0x40]
0000000000035f90	ldp	x22, x21, [sp, #0x30]
0000000000035f94	ldp	x24, x23, [sp, #0x20]
0000000000035f98	ldp	x26, x25, [sp, #0x10]
0000000000035f9c	ldp	x28, x27, [sp], #0x60
0000000000035fa0	ret
0000000000035fa4	b	0x35fa8
0000000000035fa8	mov	x19, x0
0000000000035fac	b	0x36054
0000000000035fb0	mov	x19, x0
0000000000035fb4	b	0x3605c
0000000000035fb8	b	0x35ff8
0000000000035fbc	b	0x35fcc
0000000000035fc0	mov	x19, x0
0000000000035fc4	b	0x3603c
0000000000035fc8	b	0x35fec
0000000000035fcc	mov	x19, x0
0000000000035fd0	b	0x36014
0000000000035fd4	b	0x36020
0000000000035fd8	b	0x35fec
0000000000035fdc	mov	x19, x0
0000000000035fe0	add	x0, sp, #0x8
0000000000035fe4	b	0x36028
0000000000035fe8	b	0x35fec
0000000000035fec	mov	x19, x0
0000000000035ff0	b	0x3602c
0000000000035ff4	b	0x35ff8
0000000000035ff8	mov	x19, x0
0000000000035ffc	b	0x3600c
0000000000036000	mov	x19, x0
0000000000036004	add	x0, sp, #0x188
0000000000036008	bl	__ZN5ccSetD1Ev
000000000003600c	sub	x0, x29, #0xb0
0000000000036010	bl	__ZN5ccSetD1Ev
0000000000036014	add	x0, sp, #0x8
0000000000036018	bl	__ZN5ccSetD1Ev
000000000003601c	b	0x3603c
0000000000036020	mov	x19, x0
0000000000036024	mov	x0, x22
0000000000036028	bl	__ZN5ccSetD1Ev
000000000003602c	sub	x8, x29, #0xb0
0000000000036030	str	x8, [sp, #0x8]
0000000000036034	add	x0, sp, #0x8
0000000000036038	bl	__ZNSt3__16vectorINS_4pairIi5ccSetEENS_9allocatorIS3_EEE16__destroy_vectorclB8ue170006Ev
000000000003603c	add	x8, sp, #0x68
0000000000036040	stur	x8, [x29, #-0xb0]
0000000000036044	sub	x0, x29, #0xb0
0000000000036048	bl	__ZNSt3__16vectorI5ccSetNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
000000000003604c	add	x0, sp, #0x80
0000000000036050	bl	__ZN5ccSetD1Ev
; ... (truncated 6 instructions)
```

### `AaMapper_Impl::ComputeRating(ccAAMapper_Path const&, ccNtuplet<unsigned int>&, bool) const`

- **符号原名**：`__ZNK13AaMapper_Impl13ComputeRatingERK15ccAAMapper_PathR9ccNtupletIjEb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：245 行

```asm
000000000003aa84	sub	sp, sp, #0x110
000000000003aa88	stp	x28, x27, [sp, #0xc0]
000000000003aa8c	stp	x24, x23, [sp, #0xd0]
000000000003aa90	stp	x22, x21, [sp, #0xe0]
000000000003aa94	stp	x20, x19, [sp, #0xf0]
000000000003aa98	stp	x29, x30, [sp, #0x100]
000000000003aa9c	add	x29, sp, #0x100
000000000003aaa0	mov	x21, x3
000000000003aaa4	mov	x19, x2
000000000003aaa8	mov	x20, x0
000000000003aaac	ldr	x8, [x2]
000000000003aab0	str	x8, [x2, #0x8]
000000000003aab4	mov	x23, sp
000000000003aab8	mov	x0, sp
000000000003aabc	mov	x2, x20
000000000003aac0	bl	__ZN10PathRatingC2ERK15ccAAMapper_PathRK14PerceptionData
000000000003aac4	mov	x0, sp
000000000003aac8	mov	x1, #0x0
000000000003aacc	bl	__ZNK10PathRating15CompareTopologyEPKS_
000000000003aad0	ldr	w22, [sp, #0xa4]
000000000003aad4	tbz	w21, #0x0, 0x3aae0
000000000003aad8	mov	w21, #0x0
000000000003aadc	b	0x3ab04
000000000003aae0	ldr	x0, [x20, #0x310]
000000000003aae4	ldr	x8, [x0, #0x58]!
000000000003aae8	ldr	x8, [x8, #0x130]
000000000003aaec	blr	x8
000000000003aaf0	mov	x21, x0
000000000003aaf4	mov	x0, sp
000000000003aaf8	bl	__ZNK10PathRating34NumMappedIgnoringExplicitHydrogensEv
000000000003aafc	sub	w8, w21, w0
000000000003ab00	add	w21, w8, w8, lsl #1
000000000003ab04	ldrb	w8, [x20, #0x4b1]
000000000003ab08	tbnz	w8, #0x3, 0x3ab14
000000000003ab0c	mov	x0, sp
000000000003ab10	bl	__ZNK10PathRating16CompareCosmeticsEv
000000000003ab14	add	x20, x23, #0x48
000000000003ab18	ldr	w0, [sp, #0x9c]
000000000003ab1c	tbz	w0, #0x1f, 0x3ab2c
000000000003ab20	mov	x0, x20
000000000003ab24	bl	__ZNK5ccSet14CountTotalBitsEv
000000000003ab28	str	w0, [sp, #0x9c]
000000000003ab2c	add	w22, w21, w22
000000000003ab30	add	w23, w0, w22
000000000003ab34	mov	x21, x19
000000000003ab38	ldr	x9, [x21, #0x10]!
000000000003ab3c	ldur	x11, [x21, #-0x8]
000000000003ab40	cmp	x11, x9
000000000003ab44	b.hs	0x3ab58
000000000003ab48	str	w23, [x11], #0x4
000000000003ab4c	str	x11, [x19, #0x8]
000000000003ab50	mov	x10, x11
000000000003ab54	b	0x3abe4
000000000003ab58	ldr	x0, [x19]
000000000003ab5c	sub	x8, x11, x0
000000000003ab60	asr	x24, x8, #2
000000000003ab64	add	x8, x24, #0x1
000000000003ab68	lsr	x10, x8, #62
000000000003ab6c	cbnz	x10, 0x3ae1c
000000000003ab70	mov	x10, #0x7ffffffffffffffc
000000000003ab74	sub	x9, x9, x0
000000000003ab78	asr	x12, x9, #1
000000000003ab7c	cmp	x12, x8
000000000003ab80	csel	x8, x12, x8, hi
000000000003ab84	cmp	x9, x10
000000000003ab88	mov	x9, #0x3fffffffffffffff
000000000003ab8c	csel	x1, x8, x9, lo
000000000003ab90	cbz	x1, 0x3aba8
000000000003ab94	mov	x0, x21
000000000003ab98	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIjEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
000000000003ab9c	mov	x8, x0
000000000003aba0	ldp	x0, x11, [x19]
000000000003aba4	b	0x3abac
000000000003aba8	mov	x8, #0x0
000000000003abac	add	x12, x8, x24, lsl #2
000000000003abb0	add	x9, x8, x1, lsl #2
000000000003abb4	mov	x10, x12
000000000003abb8	str	w23, [x10], #0x4
000000000003abbc	cmp	x11, x0
000000000003abc0	b.eq	0x3abd0
000000000003abc4	ldr	w8, [x11, #-0x4]!
000000000003abc8	str	w8, [x12, #-0x4]!
000000000003abcc	b	0x3abbc
000000000003abd0	stp	x12, x10, [x19]
000000000003abd4	str	x9, [x19, #0x10]
000000000003abd8	cbz	x0, 0x3abe4
000000000003abdc	bl	0x889280 ; symbol stub for: __ZdlPv
000000000003abe0	ldp	x10, x9, [x19, #0x8]
000000000003abe4	ldr	w8, [sp, #0xa0]
000000000003abe8	add	w22, w8, w22
000000000003abec	cmp	x10, x9
000000000003abf0	b.hs	0x3ac04
000000000003abf4	str	w22, [x10], #0x4
000000000003abf8	str	x10, [x19, #0x8]
000000000003abfc	mov	x8, x10
000000000003ac00	b	0x3ac90
000000000003ac04	ldr	x0, [x19]
000000000003ac08	sub	x8, x10, x0
000000000003ac0c	asr	x23, x8, #2
000000000003ac10	add	x8, x23, #0x1
000000000003ac14	lsr	x11, x8, #62
000000000003ac18	cbnz	x11, 0x3ae28
000000000003ac1c	mov	x11, #0x7ffffffffffffffc
000000000003ac20	sub	x9, x9, x0
000000000003ac24	asr	x12, x9, #1
000000000003ac28	cmp	x12, x8
000000000003ac2c	csel	x8, x12, x8, hi
000000000003ac30	cmp	x9, x11
000000000003ac34	mov	x9, #0x3fffffffffffffff
000000000003ac38	csel	x1, x8, x9, lo
000000000003ac3c	cbz	x1, 0x3ac54
000000000003ac40	mov	x0, x21
000000000003ac44	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIjEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
000000000003ac48	mov	x8, x0
000000000003ac4c	ldp	x0, x10, [x19]
000000000003ac50	b	0x3ac58
000000000003ac54	mov	x8, #0x0
000000000003ac58	add	x11, x8, x23, lsl #2
000000000003ac5c	add	x9, x8, x1, lsl #2
000000000003ac60	mov	x8, x11
000000000003ac64	str	w22, [x8], #0x4
000000000003ac68	cmp	x10, x0
000000000003ac6c	b.eq	0x3ac7c
000000000003ac70	ldr	w12, [x10, #-0x4]!
000000000003ac74	str	w12, [x11, #-0x4]!
000000000003ac78	b	0x3ac68
000000000003ac7c	stp	x11, x8, [x19]
000000000003ac80	str	x9, [x19, #0x10]
000000000003ac84	cbz	x0, 0x3ac90
000000000003ac88	bl	0x889280 ; symbol stub for: __ZdlPv
000000000003ac8c	ldp	x8, x9, [x19, #0x8]
000000000003ac90	cmp	x8, x9
000000000003ac94	b.eq	0x3aca8
000000000003ac98	ldr	w10, [sp, #0xac]
000000000003ac9c	str	w10, [x8], #0x4
000000000003aca0	str	x8, [x19, #0x8]
000000000003aca4	b	0x3ad38
000000000003aca8	ldr	x0, [x19]
000000000003acac	sub	x8, x9, x0
000000000003acb0	asr	x22, x8, #2
000000000003acb4	add	x10, x22, #0x1
000000000003acb8	lsr	x11, x10, #62
000000000003acbc	cbnz	x11, 0x3ae10
000000000003acc0	asr	x11, x8, #1
000000000003acc4	cmp	x11, x10
000000000003acc8	csel	x10, x11, x10, hi
000000000003accc	mov	x11, #0x7ffffffffffffffc
000000000003acd0	mov	x12, #0x3fffffffffffffff
000000000003acd4	cmp	x8, x11
000000000003acd8	csel	x1, x10, x12, lo
000000000003acdc	cbz	x1, 0x3acf4
000000000003ace0	mov	x0, x21
000000000003ace4	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIjEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
000000000003ace8	mov	x8, x0
000000000003acec	ldp	x0, x10, [x19]
000000000003acf0	b	0x3acfc
000000000003acf4	mov	x8, #0x0
000000000003acf8	mov	x10, x9
000000000003acfc	add	x11, x8, x22, lsl #2
000000000003ad00	add	x9, x8, x1, lsl #2
000000000003ad04	ldr	w12, [sp, #0xac]
000000000003ad08	mov	x8, x11
000000000003ad0c	str	w12, [x8], #0x4
000000000003ad10	cmp	x10, x0
000000000003ad14	b.eq	0x3ad24
000000000003ad18	ldr	w12, [x10, #-0x4]!
000000000003ad1c	str	w12, [x11, #-0x4]!
000000000003ad20	b	0x3ad10
000000000003ad24	stp	x11, x8, [x19]
000000000003ad28	str	x9, [x19, #0x10]
000000000003ad2c	cbz	x0, 0x3ad38
000000000003ad30	bl	0x889280 ; symbol stub for: __ZdlPv
000000000003ad34	ldp	x8, x9, [x19, #0x8]
000000000003ad38	cmp	x8, x9
000000000003ad3c	b.eq	0x3ad50
000000000003ad40	ldr	w9, [sp, #0xb0]
000000000003ad44	str	w9, [x8], #0x4
000000000003ad48	str	x8, [x19, #0x8]
000000000003ad4c	b	0x3add8
000000000003ad50	ldr	x0, [x19]
000000000003ad54	sub	x8, x9, x0
000000000003ad58	asr	x22, x8, #2
000000000003ad5c	add	x10, x22, #0x1
000000000003ad60	lsr	x11, x10, #62
000000000003ad64	cbnz	x11, 0x3ae10
000000000003ad68	asr	x11, x8, #1
000000000003ad6c	cmp	x11, x10
000000000003ad70	csel	x10, x11, x10, hi
000000000003ad74	mov	x11, #0x7ffffffffffffffc
000000000003ad78	mov	x12, #0x3fffffffffffffff
000000000003ad7c	cmp	x8, x11
000000000003ad80	csel	x1, x10, x12, lo
000000000003ad84	cbz	x1, 0x3ad9c
000000000003ad88	mov	x0, x21
000000000003ad8c	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIjEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
000000000003ad90	mov	x8, x0
000000000003ad94	ldp	x0, x9, [x19]
000000000003ad98	b	0x3ada0
000000000003ad9c	mov	x8, #0x0
000000000003ada0	add	x10, x8, x22, lsl #2
000000000003ada4	add	x8, x8, x1, lsl #2
000000000003ada8	ldr	w12, [sp, #0xb0]
000000000003adac	mov	x11, x10
000000000003adb0	str	w12, [x11], #0x4
000000000003adb4	cmp	x9, x0
000000000003adb8	b.eq	0x3adc8
000000000003adbc	ldr	w12, [x9, #-0x4]!
000000000003adc0	str	w12, [x10, #-0x4]!
000000000003adc4	b	0x3adb4
000000000003adc8	stp	x10, x11, [x19]
000000000003adcc	str	x8, [x19, #0x10]
000000000003add0	cbz	x0, 0x3add8
000000000003add4	bl	0x889280 ; symbol stub for: __ZdlPv
000000000003add8	mov	x19, sp
000000000003addc	add	x0, x19, #0x40
000000000003ade0	bl	__Z13DeleteAndNullIK15ccAAMapper_PathEvRPT_
000000000003ade4	add	x0, x19, #0xb8
000000000003ade8	bl	__Z13DeleteAndNullINSt3__16vectorIiNS0_9allocatorIiEEEEEvRPT_
000000000003adec	mov	x0, x20
000000000003adf0	bl	__ZN5ccSetD1Ev
000000000003adf4	ldp	x29, x30, [sp, #0x100]
000000000003adf8	ldp	x20, x19, [sp, #0xf0]
000000000003adfc	ldp	x22, x21, [sp, #0xe0]
000000000003ae00	ldp	x24, x23, [sp, #0xd0]
000000000003ae04	ldp	x28, x27, [sp, #0xc0]
000000000003ae08	add	sp, sp, #0x110
000000000003ae0c	ret
000000000003ae10	mov	x0, x19
000000000003ae14	bl	__ZNKSt3__16vectorIjNS_9allocatorIjEEE20__throw_length_errorB8ue170006Ev
000000000003ae18	b	0x3ae30
000000000003ae1c	mov	x0, x19
000000000003ae20	bl	__ZNKSt3__16vectorIjNS_9allocatorIjEEE20__throw_length_errorB8ue170006Ev
000000000003ae24	b	0x3ae30
000000000003ae28	mov	x0, x19
000000000003ae2c	bl	__ZNKSt3__16vectorIjNS_9allocatorIjEEE20__throw_length_errorB8ue170006Ev
000000000003ae30	brk	#0x1
000000000003ae34	b	0x3ae44
000000000003ae38	b	0x3ae44
000000000003ae3c	b	0x3ae44
000000000003ae40	b	0x3ae44
000000000003ae44	mov	x19, x0
000000000003ae48	mov	x0, sp
000000000003ae4c	bl	__ZN10PathRatingD1Ev
000000000003ae50	mov	x0, x19
000000000003ae54	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `AaMapper_Impl::ccHagadone::MapFragment(ccSet const&, bool, ccSet const*)`

- **符号原名**：`__ZN13AaMapper_Impl10ccHagadone11MapFragmentERK5ccSetbPS2_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：219 行

```asm
00000000000361dc	stp	x28, x27, [sp, #-0x60]!
00000000000361e0	stp	x26, x25, [sp, #0x10]
00000000000361e4	stp	x24, x23, [sp, #0x20]
00000000000361e8	stp	x22, x21, [sp, #0x30]
00000000000361ec	stp	x20, x19, [sp, #0x40]
00000000000361f0	stp	x29, x30, [sp, #0x50]
00000000000361f4	add	x29, sp, #0x50
00000000000361f8	sub	sp, sp, #0x220
00000000000361fc	ldr	w8, [x1, #0x50]
0000000000036200	cmn	w8, #0x1
0000000000036204	b.eq	0x364c8
0000000000036208	mov	x21, x3
000000000003620c	mov	x20, x2
0000000000036210	mov	x22, x1
0000000000036214	mov	x19, x0
0000000000036218	ldp	x9, x8, [x0, #0x78]
000000000003621c	sub	x8, x8, x9
0000000000036220	lsr	x8, x8, #2
0000000000036224	mov	w9, #0xcccd
0000000000036228	movk	w9, #0xcccc, lsl #16
000000000003622c	mul	w8, w8, w9
0000000000036230	str	w8, [x0, #0x74]
0000000000036234	add	x23, x0, #0x178
0000000000036238	stur	x23, [x29, #-0xc0]
000000000003623c	sub	x8, x29, #0xc0
0000000000036240	add	x0, x8, #0x8
0000000000036244	mov	x1, x23
0000000000036248	bl	__ZN5ccSetC1ERKS_
000000000003624c	mov	w8, #0x1
0000000000036250	sturb	w8, [x29, #-0x60]
0000000000036254	mov	x0, x23
0000000000036258	mov	x1, x22
000000000003625c	bl	__ZN5ccSetpLERKS_
0000000000036260	ldp	x8, x9, [x19, #0x48]
0000000000036264	cmp	x8, x9
0000000000036268	b.eq	0x36280
000000000003626c	mov	x0, x19
0000000000036270	mov	w1, #0x1
0000000000036274	bl	__ZN13AaMapper_Impl10ccHagadone16PursueCandidatesEb
0000000000036278	cbnz	w20, 0x364b8
000000000003627c	b	0x364c0
0000000000036280	add	x0, sp, #0xb0
0000000000036284	mov	x1, x19
0000000000036288	bl	__ZN13AaMapper_Impl10ccHagadone8HagStateC2EPKS0_
000000000003628c	add	x1, x19, #0xc0
0000000000036290	add	x8, sp, #0x58
0000000000036294	mov	x0, x22
0000000000036298	bl	__ZNK5ccSetmiERKS_
000000000003629c	add	x0, x19, #0x118
00000000000362a0	mov	x8, sp
00000000000362a4	bl	__ZNK5ccSetcoEv
00000000000362a8	add	x0, sp, #0x58
00000000000362ac	mov	w1, #-0x1
00000000000362b0	bl	__ZNK5ccSet7NextMemEi
00000000000362b4	mov	x22, x0
00000000000362b8	mov	w25, #0x38
00000000000362bc	cmn	w22, #0x1
00000000000362c0	b.eq	0x36458
00000000000362c4	ldr	x0, [x19, #0x30]
00000000000362c8	ldr	x8, [x0]
00000000000362cc	ldr	x8, [x8, #0x198]
00000000000362d0	mov	x1, x22
00000000000362d4	blr	x8
00000000000362d8	ldr	w27, [x0, #0x14]
00000000000362dc	cmp	w27, #0x1
00000000000362e0	b.ne	0x3632c
00000000000362e4	ldr	x0, [x19, #0x10]
00000000000362e8	mov	x1, x22
00000000000362ec	bl	__ZNK5ccAdj18IsExplicitHydrogenEi
00000000000362f0	cbz	w0, 0x3632c
00000000000362f4	ldr	x23, [x19, #0x10]
00000000000362f8	ldr	x0, [x19, #0x30]
00000000000362fc	mov	w1, #0x20
0000000000036300	mov	w2, #0x10
0000000000036304	mov	w3, #0x0
0000000000036308	mov	x4, #0x0
000000000003630c	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
0000000000036310	ldr	x8, [x0, #0x38]
0000000000036314	smaddl	x8, w22, w25, x8
0000000000036318	ldr	x8, [x8, #0x28]
000000000003631c	ldr	w1, [x8]
0000000000036320	mov	x0, x23
0000000000036324	bl	__ZNK5ccAdj18IsExplicitHydrogenEi
0000000000036328	tbz	w0, #0x0, 0x363f0
000000000003632c	ldr	x23, [x19, #0x60]
0000000000036330	ldrsw	x26, [x19, #0x44]
0000000000036334	mov	x0, sp
0000000000036338	mov	w1, #-0x1
000000000003633c	bl	__ZNK5ccSet7NextMemEi
0000000000036340	mov	x24, x0
0000000000036344	smaddl	x26, w26, w22, x23
0000000000036348	cmp	x21, #0x0
000000000003634c	ccmp	w27, #0x1, #0x0, ne
0000000000036350	cset	w28, ne
0000000000036354	mov	w27, #-0x1
0000000000036358	mov	w23, #-0x1
000000000003635c	cmn	w24, #0x1
0000000000036360	b.eq	0x363b4
0000000000036364	ldrb	w8, [x26, w24, sxtw]
0000000000036368	cmp	w27, w8
000000000003636c	b.ge	0x363a0
0000000000036370	tbnz	w28, #0x0, 0x36394
0000000000036374	ldr	x0, [x19, #0x18]
0000000000036378	mov	x1, x24
000000000003637c	bl	__ZNK5ccAdj18IsExplicitHydrogenEi
0000000000036380	cbz	w0, 0x36394
0000000000036384	ldr	x0, [x19, #0x10]
0000000000036388	mov	x1, x22
000000000003638c	bl	__ZNK5ccAdj18IsExplicitHydrogenEi
0000000000036390	tbz	w0, #0x0, 0x363a0
0000000000036394	sxtw	x8, w24
0000000000036398	ldrb	w27, [x26, x8]
000000000003639c	mov	x23, x24
00000000000363a0	mov	x0, sp
00000000000363a4	mov	x1, x24
00000000000363a8	bl	__ZNK5ccSet7NextMemEi
00000000000363ac	mov	x24, x0
00000000000363b0	b	0x3635c
00000000000363b4	cmp	w27, #0x1
00000000000363b8	b.lt	0x363f0
00000000000363bc	mov	x0, x19
00000000000363c0	mov	x1, x22
00000000000363c4	mov	x2, x23
00000000000363c8	bl	__ZN13AaMapper_Impl10ccHagadone13StartFragmentEii
00000000000363cc	ldr	x0, [x19]
00000000000363d0	bl	__ZN13AaMapper_Impl11TimeExpiredEv
00000000000363d4	cmp	w0, #0x1
00000000000363d8	b.gt	0x36458
00000000000363dc	ldrb	w8, [x19, #0x69]
00000000000363e0	tbnz	w8, #0x4, 0x36404
00000000000363e4	add	x1, sp, #0xb0
00000000000363e8	mov	x0, x19
00000000000363ec	bl	__ZN13AaMapper_Impl10ccHagadone12RestoreStateERKNS0_8HagStateE
00000000000363f0	add	x0, sp, #0x58
00000000000363f4	mov	x1, x22
00000000000363f8	bl	__ZNK5ccSet7NextMemEi
00000000000363fc	mov	x22, x0
0000000000036400	b	0x362bc
0000000000036404	mov	x0, sp
0000000000036408	mov	x1, x23
000000000003640c	bl	__ZNK5ccSet7NextMemEi
0000000000036410	mov	x23, x0
0000000000036414	cmn	w23, #0x1
0000000000036418	b.eq	0x363e4
000000000003641c	ldrb	w8, [x26, w23, sxtw]
0000000000036420	cmp	w27, w8
0000000000036424	b.ne	0x36444
0000000000036428	add	x1, sp, #0xb0
000000000003642c	mov	x0, x19
0000000000036430	bl	__ZN13AaMapper_Impl10ccHagadone12RestoreStateERKNS0_8HagStateE
0000000000036434	mov	x0, x19
0000000000036438	mov	x1, x22
000000000003643c	mov	x2, x23
0000000000036440	bl	__ZN13AaMapper_Impl10ccHagadone13StartFragmentEii
0000000000036444	mov	x0, sp
0000000000036448	mov	x1, x23
000000000003644c	bl	__ZNK5ccSet7NextMemEi
0000000000036450	mov	x23, x0
0000000000036454	b	0x36414
0000000000036458	mov	x0, sp
000000000003645c	bl	__ZN5ccSetD1Ev
0000000000036460	add	x0, sp, #0x58
0000000000036464	bl	__ZN5ccSetD1Ev
0000000000036468	ldr	x0, [sp, #0x198]
000000000003646c	cbz	x0, 0x36478
0000000000036470	str	x0, [sp, #0x1a0]
0000000000036474	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000036478	ldr	x0, [sp, #0x180]
000000000003647c	cbz	x0, 0x36488
0000000000036480	str	x0, [sp, #0x188]
0000000000036484	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000036488	add	x21, sp, #0xb0
000000000003648c	add	x0, x21, #0x78
0000000000036490	bl	__ZN5ccSetD1Ev
0000000000036494	add	x0, x21, #0x20
0000000000036498	bl	__ZN5ccSetD1Ev
000000000003649c	ldr	x0, [sp, #0xb0]
00000000000364a0	cbz	x0, 0x364ac
00000000000364a4	str	x0, [sp, #0xb8]
00000000000364a8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000364ac	cmn	w22, #0x1
00000000000364b0	b.ne	0x364c0
00000000000364b4	tbz	w20, #0x0, 0x364c0
00000000000364b8	mov	x0, x19
00000000000364bc	bl	__ZN13AaMapper_Impl10ccHagadone17DispatchFragmentsEv
00000000000364c0	sub	x0, x29, #0xc0
00000000000364c4	bl	__ZN2cs14SaveAndRestoreI5ccSetED2Ev
00000000000364c8	add	sp, sp, #0x220
00000000000364cc	ldp	x29, x30, [sp, #0x50]
00000000000364d0	ldp	x20, x19, [sp, #0x40]
00000000000364d4	ldp	x22, x21, [sp, #0x30]
00000000000364d8	ldp	x24, x23, [sp, #0x20]
00000000000364dc	ldp	x26, x25, [sp, #0x10]
00000000000364e0	ldp	x28, x27, [sp], #0x60
00000000000364e4	ret
00000000000364e8	b	0x3651c
00000000000364ec	mov	x19, x0
00000000000364f0	b	0x36528
00000000000364f4	mov	x19, x0
00000000000364f8	b	0x36530
00000000000364fc	b	0x36504
0000000000036500	b	0x3651c
0000000000036504	mov	x19, x0
0000000000036508	b	0x36538
000000000003650c	b	0x3651c
0000000000036510	b	0x3651c
0000000000036514	b	0x3651c
0000000000036518	b	0x3651c
000000000003651c	mov	x19, x0
0000000000036520	mov	x0, sp
0000000000036524	bl	__ZN5ccSetD1Ev
0000000000036528	add	x0, sp, #0x58
000000000003652c	bl	__ZN5ccSetD1Ev
0000000000036530	add	x0, sp, #0xb0
0000000000036534	bl	__ZN13AaMapper_Impl10ccHagadone8HagStateD1Ev
0000000000036538	sub	x0, x29, #0xc0
000000000003653c	bl	__ZN2cs14SaveAndRestoreI5ccSetED2Ev
0000000000036540	mov	x0, x19
0000000000036544	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `AaMapper_Impl::ccHagadone::MakeCandidates(int, int)`

- **符号原名**：`__ZN13AaMapper_Impl10ccHagadone14MakeCandidatesEii`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：200 行

```asm
00000000000394f0	sub	sp, sp, #0xb0
00000000000394f4	stp	x28, x27, [sp, #0x50]
00000000000394f8	stp	x26, x25, [sp, #0x60]
00000000000394fc	stp	x24, x23, [sp, #0x70]
0000000000039500	stp	x22, x21, [sp, #0x80]
0000000000039504	stp	x20, x19, [sp, #0x90]
0000000000039508	stp	x29, x30, [sp, #0xa0]
000000000003950c	add	x29, sp, #0xa0
0000000000039510	ldr	x8, [x0]
0000000000039514	ldr	w8, [x8, #0x448]
0000000000039518	str	w8, [sp, #0x14]
000000000003951c	cmp	w8, #0x0
0000000000039520	b.gt	0x397dc
0000000000039524	mov	x19, x0
0000000000039528	ldr	x8, [x0, #0x10]
000000000003952c	ldr	x8, [x8, #0x38]
0000000000039530	mov	w9, #0x38
0000000000039534	smull	x9, w1, w9
0000000000039538	ldr	w22, [x8, x9]
000000000003953c	cmp	w22, #0x1
0000000000039540	b.lt	0x397dc
0000000000039544	mov	x28, #0x0
0000000000039548	sxtw	x8, w1
000000000003954c	str	x8, [sp, #0x38]
0000000000039550	ldr	w8, [x19, #0x68]
0000000000039554	str	w8, [sp, #0x34]
0000000000039558	add	x8, x19, #0xc0
000000000003955c	str	x8, [sp, #0x28]
0000000000039560	sxtw	x21, w2
0000000000039564	add	x8, x19, #0x118
0000000000039568	str	x8, [sp, #0x48]
000000000003956c	add	x8, x19, #0x48
0000000000039570	stp	x8, x22, [sp]
0000000000039574	add	x8, x19, #0x58
0000000000039578	str	x8, [sp, #0x18]
000000000003957c	ldr	x8, [x19, #0x10]
0000000000039580	ldr	x8, [x8, #0x38]
0000000000039584	ldr	x9, [sp, #0x38]
0000000000039588	mov	w10, #0x38
000000000003958c	smaddl	x8, w9, w10, x8
0000000000039590	ldr	x8, [x8, #0x28]
0000000000039594	ldr	w24, [x8, x28, lsl #2]
0000000000039598	ldr	x0, [sp, #0x28]
000000000003959c	mov	x1, x24
00000000000395a0	bl	__ZNK5ccSet5IsMemEi
00000000000395a4	tbnz	w0, #0x0, 0x397d0
00000000000395a8	ldr	x8, [x19, #0x10]
00000000000395ac	ldr	x8, [x8, #0x38]
00000000000395b0	ldr	x9, [sp, #0x38]
00000000000395b4	mov	w10, #0x38
00000000000395b8	smaddl	x8, w9, w10, x8
00000000000395bc	ldr	x8, [x8, #0x30]
00000000000395c0	ldr	w25, [x8, x28, lsl #2]
00000000000395c4	ldr	x0, [x19, #0x30]
00000000000395c8	ldr	x8, [x0]
00000000000395cc	ldr	x8, [x8, #0x1a8]
00000000000395d0	mov	x1, x25
00000000000395d4	blr	x8
00000000000395d8	ldr	w8, [x0, #0x24]
00000000000395dc	cmp	w8, #0x2
00000000000395e0	b.eq	0x397d0
00000000000395e4	ldr	x8, [x19]
00000000000395e8	ldr	x0, [x8, #0x540]
00000000000395ec	mov	x1, x24
00000000000395f0	bl	__ZN10ccSetArrayixEi
00000000000395f4	str	x0, [sp, #0x40]
00000000000395f8	ldr	x8, [x19, #0x18]
00000000000395fc	ldr	x8, [x8, #0x38]
0000000000039600	mov	w9, #0x38
0000000000039604	smull	x9, w21, w9
0000000000039608	ldr	w23, [x8, x9]
000000000003960c	cmp	w23, #0x1
0000000000039610	b.lt	0x397d0
0000000000039614	mov	x26, #0x0
0000000000039618	sxtw	x8, w25
000000000003961c	str	x8, [sp, #0x20]
0000000000039620	ldr	x8, [x19, #0x18]
0000000000039624	ldr	x8, [x8, #0x38]
0000000000039628	mov	w9, #0x38
000000000003962c	smaddl	x8, w21, w9, x8
0000000000039630	ldr	x8, [x8, #0x28]
0000000000039634	ldr	w27, [x8, x26, lsl #2]
0000000000039638	ldr	x0, [sp, #0x48]
000000000003963c	mov	x1, x27
0000000000039640	bl	__ZNK5ccSet5IsMemEi
0000000000039644	tbnz	w0, #0x0, 0x397c4
0000000000039648	ldr	x0, [sp, #0x40]
000000000003964c	mov	x1, x27
0000000000039650	bl	__ZNK5ccSet5IsMemEi
0000000000039654	cbz	w0, 0x397c4
0000000000039658	ldr	x8, [x19, #0x18]
000000000003965c	ldr	x8, [x8, #0x38]
0000000000039660	mov	w9, #0x38
0000000000039664	smaddl	x8, w21, w9, x8
0000000000039668	ldr	x8, [x8, #0x30]
000000000003966c	ldr	w20, [x8, x26, lsl #2]
0000000000039670	ldr	w8, [sp, #0x34]
0000000000039674	tbnz	w8, #0x4, 0x3969c
0000000000039678	sxtw	x8, w20
000000000003967c	ldr	x9, [x19]
0000000000039680	ldr	x10, [x9, #0x1a0]
0000000000039684	ldr	x11, [sp, #0x20]
0000000000039688	ldr	w10, [x10, x11, lsl #2]
000000000003968c	ldr	x9, [x9, #0x1b8]
0000000000039690	ldr	w8, [x9, x8, lsl #2]
0000000000039694	cmp	w10, w8
0000000000039698	b.ne	0x397c4
000000000003969c	ldp	x9, x8, [x19, #0x48]
00000000000396a0	cmp	x9, x8
00000000000396a4	b.eq	0x396f4
00000000000396a8	mov	x10, x9
00000000000396ac	ldr	w11, [x10]
00000000000396b0	cmp	w11, w24
00000000000396b4	b.ne	0x396dc
00000000000396b8	ldr	w11, [x10, #0x4]
00000000000396bc	cmp	w11, w27
00000000000396c0	b.ne	0x396dc
00000000000396c4	ldr	w11, [x10, #0x8]
00000000000396c8	cmp	w11, w25
00000000000396cc	b.ne	0x396dc
00000000000396d0	ldr	w11, [x10, #0xc]
00000000000396d4	cmp	w11, w20
00000000000396d8	b.eq	0x396ec
00000000000396dc	add	x10, x10, #0x10
00000000000396e0	cmp	x10, x8
00000000000396e4	b.ne	0x396ac
00000000000396e8	mov	x10, x8
00000000000396ec	cmp	x10, x8
00000000000396f0	b.ne	0x397c4
00000000000396f4	ldr	x10, [sp, #0x18]
00000000000396f8	ldr	x10, [x10]
00000000000396fc	cmp	x8, x10
0000000000039700	b.eq	0x39718
0000000000039704	stp	w24, w27, [x8]
0000000000039708	stp	w25, w20, [x8, #0x8]
000000000003970c	add	x8, x8, #0x10
0000000000039710	str	x8, [x19, #0x50]
0000000000039714	b	0x397c4
0000000000039718	sub	x8, x8, x9
000000000003971c	asr	x22, x8, #4
0000000000039720	add	x9, x22, #0x1
0000000000039724	lsr	x10, x9, #60
0000000000039728	cbnz	x10, 0x39808
000000000003972c	asr	x10, x8, #3
0000000000039730	cmp	x10, x9
0000000000039734	csel	x9, x10, x9, hi
0000000000039738	mov	x10, #0x7ffffffffffffff0
000000000003973c	cmp	x8, x10
0000000000039740	mov	x8, #0xfffffffffffffff
0000000000039744	csel	x1, x9, x8, lo
0000000000039748	cbz	x1, 0x39758
000000000003974c	ldr	x0, [sp, #0x18]
0000000000039750	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIN13AaMapper_Impl10ccHagadone9CandidateEEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS8_m
0000000000039754	b	0x3975c
0000000000039758	mov	x0, #0x0
000000000003975c	add	x9, x0, x22, lsl #4
0000000000039760	stp	w24, w27, [x9]
0000000000039764	stp	w25, w20, [x9, #0x8]
0000000000039768	ldp	x11, x8, [x19, #0x48]
000000000003976c	mov	x10, x9
0000000000039770	cmp	x8, x11
0000000000039774	b.eq	0x397a4
0000000000039778	ldr	x22, [sp, #0x8]
000000000003977c	ldur	q0, [x8, #-0x10]
0000000000039780	sub	x12, x8, #0x10
0000000000039784	stur	q0, [x10, #-0x10]
0000000000039788	sub	x10, x10, #0x10
000000000003978c	mov	x8, x12
0000000000039790	cmp	x12, x11
0000000000039794	b.ne	0x3977c
0000000000039798	ldr	x8, [sp]
000000000003979c	ldr	x8, [x8]
00000000000397a0	b	0x397a8
00000000000397a4	ldr	x22, [sp, #0x8]
00000000000397a8	add	x11, x0, x1, lsl #4
00000000000397ac	add	x9, x9, #0x10
00000000000397b0	stp	x10, x9, [x19, #0x48]
00000000000397b4	str	x11, [x19, #0x58]
00000000000397b8	cbz	x8, 0x397c4
00000000000397bc	mov	x0, x8
00000000000397c0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000397c4	add	x26, x26, #0x1
00000000000397c8	cmp	x26, x23
00000000000397cc	b.ne	0x39620
00000000000397d0	add	x28, x28, #0x1
00000000000397d4	cmp	x28, x22
00000000000397d8	b.ne	0x3957c
00000000000397dc	ldr	w8, [sp, #0x14]
00000000000397e0	cmp	w8, #0x1
00000000000397e4	cset	w0, lt
00000000000397e8	ldp	x29, x30, [sp, #0xa0]
00000000000397ec	ldp	x20, x19, [sp, #0x90]
00000000000397f0	ldp	x22, x21, [sp, #0x80]
00000000000397f4	ldp	x24, x23, [sp, #0x70]
00000000000397f8	ldp	x26, x25, [sp, #0x60]
00000000000397fc	ldp	x28, x27, [sp, #0x50]
0000000000039800	add	sp, sp, #0xb0
0000000000039804	ret
0000000000039808	ldr	x0, [sp]
000000000003980c	bl	__ZNKSt3__16vectorIN13AaMapper_Impl10ccHagadone9CandidateENS_9allocatorIS3_EEE20__throw_length_errorB8ue170006Ev
```

### `AaMapper_Impl::GetBondMap() const`

- **符号原名**：`__ZNK13AaMapper_Impl10GetBondMapEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：182 行

```asm
0000000000033d74	sub	sp, sp, #0xa0
0000000000033d78	stp	x28, x27, [sp, #0x40]
0000000000033d7c	stp	x26, x25, [sp, #0x50]
0000000000033d80	stp	x24, x23, [sp, #0x60]
0000000000033d84	stp	x22, x21, [sp, #0x70]
0000000000033d88	stp	x20, x19, [sp, #0x80]
0000000000033d8c	stp	x29, x30, [sp, #0x90]
0000000000033d90	add	x29, sp, #0x90
0000000000033d94	mov	x19, x0
0000000000033d98	ldr	x0, [x0, #0x470]
0000000000033d9c	cbnz	x0, 0x33fe8
0000000000033da0	mov	w0, #0x18
0000000000033da4	bl	0x889298 ; symbol stub for: __Znwm
0000000000033da8	stp	xzr, xzr, [x0, #0x8]
0000000000033dac	str	xzr, [x0]
0000000000033db0	str	x0, [x19, #0x470]
0000000000033db4	ldrb	w8, [x19, #0x44e]
0000000000033db8	cbnz	w8, 0x33dc4
0000000000033dbc	mov	x0, x19
0000000000033dc0	bl	__ZN13AaMapper_Impl13TranslateMapsEv
0000000000033dc4	add	x8, sp, #0x20
0000000000033dc8	add	x26, x8, #0x8
0000000000033dcc	stp	xzr, xzr, [sp, #0x28]
0000000000033dd0	str	x26, [sp, #0x20]
0000000000033dd4	ldr	x21, [x19, #0x458]
0000000000033dd8	ldr	x8, [x19, #0x460]
0000000000033ddc	cmp	x21, x8
0000000000033de0	b.eq	0x33fd8
0000000000033de4	adrp	x20, 2417 ; 0x9a4000
0000000000033de8	ldr	x20, [x20, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000033dec	str	x21, [sp, #0x10]
0000000000033df0	add	x0, sp, #0x20
0000000000033df4	add	x3, sp, #0x10
0000000000033df8	add	x4, sp, #0x38
0000000000033dfc	mov	x1, x21
0000000000033e00	mov	x2, x20
0000000000033e04	bl	__ZNSt3__16__treeINS_12__value_typeI15ccComponentAtomS2_EENS_19__map_value_compareIS2_S3_NS_4lessIS2_EELb1EEENS_9allocatorIS3_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSF_IJEEEEEENS_4pairINS_15__tree_iteratorIS3_PNS_11__tree_nodeIS3_PvEElEEbEERKT_DpOT0_
0000000000033e08	ldr	x8, [x21, #0x10]
0000000000033e0c	ldr	w9, [x21, #0x18]
0000000000033e10	str	w9, [x0, #0x38]
0000000000033e14	str	x8, [x0, #0x30]
0000000000033e18	add	x21, x21, #0x20
0000000000033e1c	ldr	x8, [x19, #0x460]
0000000000033e20	cmp	x21, x8
0000000000033e24	b.ne	0x33dec
0000000000033e28	ldr	x20, [x19, #0x458]
0000000000033e2c	cmp	x21, x20
0000000000033e30	b.eq	0x33fd8
0000000000033e34	ldr	x0, [x20, #0x10]
0000000000033e38	mov	w1, #0x20
0000000000033e3c	mov	w2, #0x10
0000000000033e40	mov	w3, #0x0
0000000000033e44	mov	x4, #0x0
0000000000033e48	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
0000000000033e4c	mov	x21, x0
0000000000033e50	mov	w22, #0x0
0000000000033e54	str	x0, [sp, #0x8]
0000000000033e58	mov	x0, x20
0000000000033e5c	bl	__ZNK15ccComponentAtom5NatchEv
0000000000033e60	cmp	w22, w0
0000000000033e64	b.ge	0x33fc8
0000000000033e68	mov	x0, x20
0000000000033e6c	mov	x1, x22
0000000000033e70	bl	__ZNK15ccComponentAtom5AatchEi
0000000000033e74	ldr	w8, [x20, #0x8]
0000000000033e78	cmp	w0, w8
0000000000033e7c	b.le	0x33fc0
0000000000033e80	ldr	x8, [x20]
0000000000033e84	str	x8, [sp, #0x10]
0000000000033e88	str	w0, [sp, #0x18]
0000000000033e8c	add	x0, sp, #0x20
0000000000033e90	add	x1, sp, #0x10
0000000000033e94	bl	__ZNSt3__16__treeINS_12__value_typeI15ccComponentAtomS2_EENS_19__map_value_compareIS2_S3_NS_4lessIS2_EELb1EEENS_9allocatorIS3_EEE4findIS2_EENS_15__tree_iteratorIS3_PNS_11__tree_nodeIS3_PvEElEERKT_
0000000000033e98	cmp	x26, x0
0000000000033e9c	b.eq	0x33fc0
0000000000033ea0	ldr	w1, [x20, #0x18]
0000000000033ea4	ldr	w2, [x0, #0x38]
0000000000033ea8	mov	x0, x21
0000000000033eac	bl	__ZNK5ccAdj8FindBondEii
0000000000033eb0	mov	x24, x0
0000000000033eb4	cmn	w0, #0x1
0000000000033eb8	b.eq	0x33fc0
0000000000033ebc	ldr	x23, [x19, #0x470]
0000000000033ec0	ldr	x27, [x20]
0000000000033ec4	mov	x0, x20
0000000000033ec8	mov	x1, x22
0000000000033ecc	bl	__ZNK15ccComponentAtom5BatchEi
0000000000033ed0	mov	x25, x0
0000000000033ed4	ldr	x28, [x20, #0x10]
0000000000033ed8	mov	x0, x23
0000000000033edc	ldr	x8, [x0, #0x10]!
0000000000033ee0	ldur	x9, [x0, #-0x8]
0000000000033ee4	cmp	x9, x8
0000000000033ee8	b.hs	0x33f08
0000000000033eec	str	x27, [x9]
0000000000033ef0	str	w25, [x9, #0x8]
0000000000033ef4	str	x28, [x9, #0x10]
0000000000033ef8	str	w24, [x9, #0x18]
0000000000033efc	add	x8, x9, #0x20
0000000000033f00	str	x8, [x23, #0x8]
0000000000033f04	b	0x33fc0
0000000000033f08	mov	x21, x26
0000000000033f0c	mov	x26, x19
0000000000033f10	ldr	x10, [x23]
0000000000033f14	sub	x9, x9, x10
0000000000033f18	asr	x19, x9, #5
0000000000033f1c	add	x9, x19, #0x1
0000000000033f20	lsr	x11, x9, #59
0000000000033f24	cbnz	x11, 0x34008
0000000000033f28	sub	x8, x8, x10
0000000000033f2c	asr	x10, x8, #4
0000000000033f30	cmp	x10, x9
0000000000033f34	csel	x9, x10, x9, hi
0000000000033f38	mov	x10, #0x7fffffffffffffe0
0000000000033f3c	cmp	x8, x10
0000000000033f40	mov	x8, #0x7ffffffffffffff
0000000000033f44	csel	x1, x9, x8, lo
0000000000033f48	cbz	x1, 0x33f54
0000000000033f4c	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorI16ccSimpleBondPairEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS6_m
0000000000033f50	b	0x33f58
0000000000033f54	mov	x0, #0x0
0000000000033f58	add	x9, x0, x19, lsl #5
0000000000033f5c	str	x27, [x9]
0000000000033f60	str	w25, [x9, #0x8]
0000000000033f64	str	x28, [x9, #0x10]
0000000000033f68	str	w24, [x9, #0x18]
0000000000033f6c	ldp	x10, x8, [x23]
0000000000033f70	mov	x11, x9
0000000000033f74	mov	x19, x26
0000000000033f78	cmp	x8, x10
0000000000033f7c	b.eq	0x33f9c
0000000000033f80	ldp	q0, q1, [x8, #-0x20]
0000000000033f84	stp	q0, q1, [x11, #-0x20]!
0000000000033f88	sub	x12, x8, #0x20
0000000000033f8c	mov	x8, x12
0000000000033f90	cmp	x12, x10
0000000000033f94	b.ne	0x33f80
0000000000033f98	ldr	x8, [x23]
0000000000033f9c	mov	x26, x21
0000000000033fa0	add	x10, x0, x1, lsl #5
0000000000033fa4	add	x9, x9, #0x20
0000000000033fa8	stp	x11, x9, [x23]
0000000000033fac	str	x10, [x23, #0x10]
0000000000033fb0	ldr	x21, [sp, #0x8]
0000000000033fb4	cbz	x8, 0x33fc0
0000000000033fb8	mov	x0, x8
0000000000033fbc	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000033fc0	add	w22, w22, #0x1
0000000000033fc4	b	0x33e58
0000000000033fc8	add	x20, x20, #0x20
0000000000033fcc	ldr	x8, [x19, #0x460]
0000000000033fd0	cmp	x20, x8
0000000000033fd4	b.ne	0x33e34
0000000000033fd8	ldr	x1, [sp, #0x28]
0000000000033fdc	add	x0, sp, #0x20
0000000000033fe0	bl	__ZNSt3__16__treeINS_12__value_typeI15ccComponentAtomS2_EENS_19__map_value_compareIS2_S3_NS_4lessIS2_EELb1EEENS_9allocatorIS3_EEE7destroyEPNS_11__tree_nodeIS3_PvEE
0000000000033fe4	ldr	x0, [x19, #0x470]
0000000000033fe8	ldp	x29, x30, [sp, #0x90]
0000000000033fec	ldp	x20, x19, [sp, #0x80]
0000000000033ff0	ldp	x22, x21, [sp, #0x70]
0000000000033ff4	ldp	x24, x23, [sp, #0x60]
0000000000033ff8	ldp	x26, x25, [sp, #0x50]
0000000000033ffc	ldp	x28, x27, [sp, #0x40]
0000000000034000	add	sp, sp, #0xa0
0000000000034004	ret
0000000000034008	mov	x0, x23
000000000003400c	bl	__ZNKSt3__16vectorI16ccSimpleBondPairNS_9allocatorIS1_EEE20__throw_length_errorB8ue170006Ev
0000000000034010	brk	#0x1
0000000000034014	b	0x34034
0000000000034018	b	0x34034
000000000003401c	b	0x34034
0000000000034020	b	0x34034
0000000000034024	b	0x34034
0000000000034028	b	0x34034
000000000003402c	b	0x34034
0000000000034030	b	0x34034
0000000000034034	mov	x19, x0
0000000000034038	ldr	x1, [sp, #0x28]
000000000003403c	add	x0, sp, #0x20
0000000000034040	bl	__ZNSt3__16__treeINS_12__value_typeI15ccComponentAtomS2_EENS_19__map_value_compareIS2_S3_NS_4lessIS2_EELb1EEENS_9allocatorIS3_EEE7destroyEPNS_11__tree_nodeIS3_PvEE
0000000000034044	mov	x0, x19
0000000000034048	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `AaMapper_Impl::ccHagadone::Execute(unsigned int, bool)`

- **符号原名**：`__ZN13AaMapper_Impl10ccHagadone7ExecuteEjb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：153 行

```asm
0000000000034f20	sub	sp, sp, #0x130
0000000000034f24	stp	x28, x27, [sp, #0xe0]
0000000000034f28	stp	x24, x23, [sp, #0xf0]
0000000000034f2c	stp	x22, x21, [sp, #0x100]
0000000000034f30	stp	x20, x19, [sp, #0x110]
0000000000034f34	stp	x29, x30, [sp, #0x120]
0000000000034f38	add	x29, sp, #0x120
0000000000034f3c	mov	x22, x2
0000000000034f40	mov	x20, x1
0000000000034f44	mov	x19, x0
0000000000034f48	add	x8, sp, #0x90
0000000000034f4c	ldr	x9, [x0]
0000000000034f50	strb	wzr, [x9, #0x44e]
0000000000034f54	ldr	x21, [x9, #0x478]
0000000000034f58	add	x0, x8, #0x8
0000000000034f5c	strh	wzr, [sp, #0xa0]
0000000000034f60	stur	xzr, [x8, #0x1c]
0000000000034f64	stur	xzr, [x8, #0x14]
0000000000034f68	stp	xzr, xzr, [sp, #0xb8]
0000000000034f6c	str	wzr, [sp, #0xc8]
0000000000034f70	adrp	x8, 2417 ; 0x9a5000
0000000000034f74	add	x8, x8, #0xb20
0000000000034f78	add	x8, x8, #0x10
0000000000034f7c	stp	x21, x8, [sp, #0x90]
0000000000034f80	str	xzr, [sp, #0xd0]
0000000000034f84	mov	x1, x21
0000000000034f88	bl	__ZN9csTimeoutaSERKS_
0000000000034f8c	mov	w8, #0x1
0000000000034f90	strb	w8, [sp, #0xd8]
0000000000034f94	ldr	x23, [x19]
0000000000034f98	ldr	w24, [x23, #0x484]
0000000000034f9c	mov	x8, x23
0000000000034fa0	cbz	w22, 0x34fc8
0000000000034fa4	ldr	x8, [x21]
0000000000034fa8	ldr	x8, [x8, #0x10]
0000000000034fac	mov	x0, x21
0000000000034fb0	mov	w1, #0x1
0000000000034fb4	blr	x8
0000000000034fb8	str	w20, [x21, #0x10]
0000000000034fbc	ldr	x8, [x19]
0000000000034fc0	str	w20, [x8, #0x484]
0000000000034fc4	str	wzr, [x8, #0x448]
0000000000034fc8	ldr	w9, [x8, #0x4b0]
0000000000034fcc	tst	w9, #0x10
0000000000034fd0	mov	w8, #0x12
0000000000034fd4	mov	w10, #0x22
0000000000034fd8	csel	w8, w10, w8, eq
0000000000034fdc	cmp	w20, #0x320
0000000000034fe0	b.hi	0x35008
0000000000034fe4	mov	w9, #0x1100
0000000000034fe8	orr	w8, w8, w9
0000000000034fec	str	w8, [x19, #0x68]
0000000000034ff0	mov	x0, x19
0000000000034ff4	bl	__ZN13AaMapper_Impl10ccHagadone5StartEv
0000000000034ff8	tbz	w0, #0x0, 0x350cc
0000000000034ffc	mov	x0, x19
0000000000035000	bl	__ZN13AaMapper_Impl10ccHagadone17DispatchFragmentsEv
0000000000035004	b	0x3511c
0000000000035008	cmp	w20, #0xbb9
000000000003500c	b.lo	0x35070
0000000000035010	tbnz	w9, #0xa, 0x35070
0000000000035014	orr	w8, w8, #0x3000
0000000000035018	str	w8, [x19, #0x68]
000000000003501c	mov	x0, x19
0000000000035020	bl	__ZN13AaMapper_Impl10ccHagadone5StartEv
0000000000035024	cbz	w0, 0x350cc
0000000000035028	ldr	x20, [x19]
000000000003502c	ldr	x0, [x20, #0x310]
0000000000035030	ldr	x8, [x0, #0x58]!
0000000000035034	ldr	x8, [x8, #0x130]
0000000000035038	blr	x8
000000000003503c	mov	x2, x0
0000000000035040	ldr	x8, [x19, #0x8]
0000000000035044	ldr	w3, [x8, #0x198]
0000000000035048	add	x0, sp, #0x8
000000000003504c	mov	x1, x20
0000000000035050	bl	__ZN13AaMapper_Impl14DenserSedimentC2EPS_ii
0000000000035054	add	x0, sp, #0x8
0000000000035058	bl	__ZN13AaMapper_Impl14DenserSediment7ExecuteEv
000000000003505c	mov	x20, x0
0000000000035060	tbz	w0, #0x0, 0x350e8
0000000000035064	ldr	x0, [x19]
0000000000035068	bl	__ZN13AaMapper_Impl30AssignLeftoverPartialFragmentsEv
000000000003506c	b	0x350fc
0000000000035070	orr	w8, w8, #0x1000
0000000000035074	str	w8, [x19, #0x68]
0000000000035078	mov	x0, x19
000000000003507c	bl	__ZN13AaMapper_Impl10ccHagadone5StartEv
0000000000035080	cbz	w0, 0x350cc
0000000000035084	ldr	x20, [x19]
0000000000035088	ldr	x0, [x20, #0x310]
000000000003508c	ldr	x8, [x0, #0x58]!
0000000000035090	ldr	x8, [x8, #0x130]
0000000000035094	blr	x8
0000000000035098	mov	x2, x0
000000000003509c	ldr	x8, [x19, #0x8]
00000000000350a0	ldr	w3, [x8, #0x198]
00000000000350a4	add	x0, sp, #0x8
00000000000350a8	mov	x1, x20
00000000000350ac	bl	__ZN13AaMapper_Impl14DenserSedimentC2EPS_ii
00000000000350b0	add	x0, sp, #0x8
00000000000350b4	bl	__ZN13AaMapper_Impl14DenserSediment7ExecuteEv
00000000000350b8	mov	x20, x0
00000000000350bc	tbz	w0, #0x0, 0x350d4
00000000000350c0	ldr	x0, [x19]
00000000000350c4	bl	__ZN13AaMapper_Impl30AssignLeftoverPartialFragmentsEv
00000000000350c8	b	0x350fc
00000000000350cc	mov	w19, #0x0
00000000000350d0	b	0x35120
00000000000350d4	mov	x0, x19
00000000000350d8	mov	w1, #0x320
00000000000350dc	mov	w2, #0x1
00000000000350e0	bl	__ZN13AaMapper_Impl10ccHagadone7ExecuteEjb
00000000000350e4	b	0x350f8
00000000000350e8	mov	x0, x19
00000000000350ec	mov	w1, #0xbb8
00000000000350f0	mov	w2, #0x1
00000000000350f4	bl	__ZN13AaMapper_Impl10ccHagadone7ExecuteEjb
00000000000350f8	mov	x19, x0
00000000000350fc	add	x8, sp, #0x8
0000000000035100	add	x0, x8, #0x18
0000000000035104	bl	__ZN5ccSetD1Ev
0000000000035108	ldr	x0, [sp, #0x8]
000000000003510c	cbz	x0, 0x35118
0000000000035110	str	x0, [sp, #0x10]
0000000000035114	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000035118	tbz	w20, #0x0, 0x35120
000000000003511c	mov	w19, #0x1
0000000000035120	str	w24, [x23, #0x484]
0000000000035124	add	x0, sp, #0x90
0000000000035128	bl	__ZN2cs14SaveAndRestoreI9csTimeoutED2Ev
000000000003512c	and	w0, w19, #0x1
0000000000035130	ldp	x29, x30, [sp, #0x120]
0000000000035134	ldp	x20, x19, [sp, #0x110]
0000000000035138	ldp	x22, x21, [sp, #0x100]
000000000003513c	ldp	x24, x23, [sp, #0xf0]
0000000000035140	ldp	x28, x27, [sp, #0xe0]
0000000000035144	add	sp, sp, #0x130
0000000000035148	ret
000000000003514c	b	0x35150
0000000000035150	mov	x19, x0
0000000000035154	add	x0, sp, #0x8
0000000000035158	bl	__ZN13AaMapper_Impl14DenserSedimentD1Ev
000000000003515c	b	0x35170
0000000000035160	b	0x3516c
0000000000035164	b	0x3516c
0000000000035168	b	0x3516c
000000000003516c	mov	x19, x0
0000000000035170	str	w24, [x23, #0x484]
0000000000035174	add	x0, sp, #0x90
0000000000035178	bl	__ZN2cs14SaveAndRestoreI9csTimeoutED2Ev
000000000003517c	mov	x0, x19
0000000000035180	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `AaMapper_Impl::PossibleSolution(ccAAMapper_Path&)`

- **符号原名**：`__ZN13AaMapper_Impl16PossibleSolutionER15ccAAMapper_Path`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：139 行

```asm
0000000000039810	sub	sp, sp, #0x60
0000000000039814	stp	x26, x25, [sp, #0x10]
0000000000039818	stp	x24, x23, [sp, #0x20]
000000000003981c	stp	x22, x21, [sp, #0x30]
0000000000039820	stp	x20, x19, [sp, #0x40]
0000000000039824	stp	x29, x30, [sp, #0x50]
0000000000039828	add	x29, sp, #0x50
000000000003982c	mov	x19, x1
0000000000039830	mov	x23, x0
0000000000039834	ldr	x8, [x0, #0x330]
0000000000039838	ldr	x9, [x0, #0x338]
000000000003983c	cmp	x8, x9
0000000000039840	b.eq	0x39868
0000000000039844	ldr	x8, [x23, #0x350]
0000000000039848	ldr	x0, [x23, #0x348]
000000000003984c	sub	x2, x8, x0
0000000000039850	ldp	x1, x8, [x19, #0x20]
0000000000039854	sub	x8, x8, x1
0000000000039858	cmp	x2, x8
000000000003985c	b.ne	0x39868
0000000000039860	bl	0x88967c ; symbol stub for: _memcmp
0000000000039864	cbz	w0, 0x399d0
0000000000039868	add	x21, x23, #0x430
000000000003986c	add	x22, x19, #0x20
0000000000039870	mov	x0, x21
0000000000039874	mov	x1, x22
0000000000039878	bl	__ZNSt3__16__treeINS_6vectorIiNS_9allocatorIiEEEENS_4lessIS4_EENS2_IS4_EEE4findIS4_EENS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEERKT_
000000000003987c	add	x8, x23, #0x438
0000000000039880	cmp	x8, x0
0000000000039884	b.ne	0x399d0
0000000000039888	mov	x24, x0
000000000003988c	mov	w0, #0xc0
0000000000039890	bl	0x889298 ; symbol stub for: __Znwm
0000000000039894	mov	x20, x0
0000000000039898	mov	x1, x19
000000000003989c	mov	x2, x23
00000000000398a0	bl	__ZN10PathRatingC2ERK15ccAAMapper_PathRK14PerceptionData
00000000000398a4	add	x25, x23, #0x320
00000000000398a8	str	x20, [sp, #0x8]
00000000000398ac	mov	x0, x25
00000000000398b0	mov	x1, x23
00000000000398b4	bl	__ZN13AaMapper_Impl14BestPacketType13GetPathRatingERK14PerceptionData
00000000000398b8	ldr	x8, [x23, #0x330]
00000000000398bc	ldr	x9, [x23, #0x338]
00000000000398c0	cmp	x8, x9
00000000000398c4	b.eq	0x39908
00000000000398c8	mov	x26, x0
00000000000398cc	mov	x1, #0x0
00000000000398d0	bl	__ZNK10PathRating15CompareTopologyEPKS_
00000000000398d4	mov	x0, x20
00000000000398d8	mov	x1, x26
00000000000398dc	bl	__ZNK10PathRating15CompareTopologyEPKS_
00000000000398e0	mov	x0, x20
00000000000398e4	mov	x1, x26
00000000000398e8	bl	__ZNK10PathRating27GetDifferenceFromBestRatingEPKS_
00000000000398ec	cmp	w0, #0x0
00000000000398f0	b.le	0x3991c
00000000000398f4	str	xzr, [sp, #0x8]
00000000000398f8	add	x0, sp, #0x8
00000000000398fc	mov	x1, x20
0000000000039900	bl	__ZNKSt3__114default_deleteI10PathRatingEclB8ue170006EPS1_
0000000000039904	b	0x399d0
0000000000039908	str	xzr, [sp, #0x8]
000000000003990c	mov	x0, x25
0000000000039910	mov	x1, x19
0000000000039914	mov	x2, x20
0000000000039918	b	0x399cc
000000000003991c	tbnz	w0, #0x1f, 0x399a4
0000000000039920	mov	x0, x20
0000000000039924	bl	__ZNK10PathRating16CompareCosmeticsEv
0000000000039928	mov	x0, x26
000000000003992c	bl	__ZNK10PathRating16CompareCosmeticsEv
0000000000039930	ldr	w8, [x20, #0xac]
0000000000039934	ldr	w9, [x26, #0xac]
0000000000039938	cmp	w8, w9
000000000003993c	b.ls	0x39970
0000000000039940	add	x0, x19, #0x50
0000000000039944	ldp	x9, x8, [x26, #0x38]
0000000000039948	cmp	x8, #0x0
000000000003994c	csel	x8, x9, x8, eq
0000000000039950	add	x1, x8, #0x50
0000000000039954	bl	__ZNK5ccSeteqERKS_
0000000000039958	tbz	w0, #0x0, 0x398f4
000000000003995c	mov	x0, x21
0000000000039960	mov	x1, x22
0000000000039964	mov	x2, x22
0000000000039968	bl	__ZNSt3__16__treeINS_6vectorIiNS_9allocatorIiEEEENS_4lessIS4_EENS2_IS4_EEE25__emplace_unique_key_argsIS4_JRKS4_EEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
000000000003996c	b	0x398f4
0000000000039970	b.lo	0x399a4
0000000000039974	ldr	w8, [x20, #0xb0]
0000000000039978	ldr	w9, [x26, #0xb0]
000000000003997c	cmp	w8, w9
0000000000039980	b.ls	0x399a0
0000000000039984	add	x0, x19, #0x50
0000000000039988	ldp	x9, x8, [x26, #0x38]
000000000003998c	cmp	x8, #0x0
0000000000039990	csel	x8, x9, x8, eq
0000000000039994	add	x1, x8, #0x50
0000000000039998	bl	__ZNK5ccSeteqERKS_
000000000003999c	b	0x39958
00000000000399a0	b.hs	0x399ec
00000000000399a4	ldr	x1, [x24]
00000000000399a8	mov	x0, x21
00000000000399ac	bl	__ZNSt3__16__treeINS_6vectorIiNS_9allocatorIiEEEENS_4lessIS4_EENS2_IS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
00000000000399b0	str	xzr, [x23, #0x440]
00000000000399b4	str	x24, [x23, #0x430]
00000000000399b8	str	xzr, [x24]
00000000000399bc	ldr	x2, [sp, #0x8]
00000000000399c0	str	xzr, [sp, #0x8]
00000000000399c4	mov	x0, x25
00000000000399c8	mov	x1, x19
00000000000399cc	bl	__ZN13AaMapper_Impl14BestPacketType7SetPathERK15ccAAMapper_PathP10PathRating
00000000000399d0	ldp	x29, x30, [sp, #0x50]
00000000000399d4	ldp	x20, x19, [sp, #0x40]
00000000000399d8	ldp	x22, x21, [sp, #0x30]
00000000000399dc	ldp	x24, x23, [sp, #0x20]
00000000000399e0	ldp	x26, x25, [sp, #0x10]
00000000000399e4	add	sp, sp, #0x60
00000000000399e8	ret
00000000000399ec	add	x0, x19, #0x50
00000000000399f0	ldp	x9, x8, [x26, #0x38]
00000000000399f4	cmp	x8, #0x0
00000000000399f8	csel	x8, x9, x8, eq
00000000000399fc	add	x1, x8, #0x50
0000000000039a00	bl	__ZNK5ccSeteqERKS_
0000000000039a04	cbz	w0, 0x398f4
0000000000039a08	b	0x3995c
0000000000039a0c	b	0x39a20
0000000000039a10	mov	x19, x0
0000000000039a14	mov	x0, x20
0000000000039a18	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000039a1c	b	0x39a34
0000000000039a20	mov	x19, x0
0000000000039a24	str	xzr, [sp, #0x8]
0000000000039a28	add	x0, sp, #0x8
0000000000039a2c	mov	x1, x20
0000000000039a30	bl	__ZNKSt3__114default_deleteI10PathRatingEclB8ue170006EPS1_
0000000000039a34	mov	x0, x19
0000000000039a38	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `AaMapper_Impl::DenserSediment::NumBreakingBonds() const`

- **符号原名**：`__ZNK13AaMapper_Impl14DenserSediment16NumBreakingBondsEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：134 行

```asm
0000000000037298	stp	x28, x27, [sp, #-0x60]!
000000000003729c	stp	x26, x25, [sp, #0x10]
00000000000372a0	stp	x24, x23, [sp, #0x20]
00000000000372a4	stp	x22, x21, [sp, #0x30]
00000000000372a8	stp	x20, x19, [sp, #0x40]
00000000000372ac	stp	x29, x30, [sp, #0x50]
00000000000372b0	add	x29, sp, #0x50
00000000000372b4	mov	x19, x0
00000000000372b8	ldr	x8, [x0, #0x78]
00000000000372bc	ldr	x23, [x8]
00000000000372c0	add	x20, x0, #0x18
00000000000372c4	mov	x0, x20
00000000000372c8	mov	w1, #-0x1
00000000000372cc	bl	__ZNK5ccSet7NextMemEi
00000000000372d0	cmn	w0, #0x1
00000000000372d4	b.eq	0x3748c
00000000000372d8	mov	x22, x0
00000000000372dc	mov	w21, #0x0
00000000000372e0	add	x23, x23, #0x58
00000000000372e4	ldr	x8, [x19]
00000000000372e8	ldr	w1, [x8, w22, sxtw #2]
00000000000372ec	ldr	x8, [x19, #0x78]
00000000000372f0	add	x0, x8, #0x168
00000000000372f4	bl	__ZNK10ccSetArrayixEi
00000000000372f8	mov	x24, x0
00000000000372fc	ldr	x8, [x19, #0x70]
0000000000037300	add	x1, x8, #0x378
0000000000037304	bl	__ZNK5ccSet10IntersectsERKS_
0000000000037308	cbz	w0, 0x37470
000000000003730c	ldr	x8, [x19, #0x78]
0000000000037310	ldr	x0, [x8]
0000000000037314	ldr	x8, [x0, #0x58]!
0000000000037318	ldr	x8, [x8, #0x138]
000000000003731c	blr	x8
0000000000037320	cmp	w0, #0x1
0000000000037324	b.lt	0x37470
0000000000037328	mov	w25, #0x0
000000000003732c	ldr	x8, [x23]
0000000000037330	ldr	x8, [x8, #0x1a8]
0000000000037334	mov	x0, x23
0000000000037338	mov	x1, x25
000000000003733c	blr	x8
0000000000037340	mov	x26, x0
0000000000037344	ldr	w27, [x0, #0x14]
0000000000037348	mov	x0, x24
000000000003734c	mov	x1, x27
0000000000037350	bl	__ZNK5ccSet5IsMemEi
0000000000037354	cbz	w0, 0x37450
0000000000037358	sxtw	x27, w27
000000000003735c	ldrsw	x26, [x26, #0x18]
0000000000037360	ldr	x8, [x19, #0x78]
0000000000037364	ldr	x0, [x8, #0x18]
0000000000037368	mov	x1, x27
000000000003736c	bl	__ZNK5ccAdj18IsExplicitHydrogenEi
0000000000037370	tbnz	w0, #0x0, 0x37450
0000000000037374	ldr	x8, [x19, #0x78]
0000000000037378	ldr	x0, [x8, #0x18]
000000000003737c	mov	x1, x26
0000000000037380	bl	__ZNK5ccAdj18IsExplicitHydrogenEi
0000000000037384	tbnz	w0, #0x0, 0x37450
0000000000037388	cmn	w27, #0x1
000000000003738c	b.eq	0x373c8
0000000000037390	ldr	x9, [x19, #0x70]
0000000000037394	ldr	x8, [x9, #0x348]
0000000000037398	ldr	x9, [x9, #0x350]
000000000003739c	cmp	x8, x9
00000000000373a0	b.eq	0x373c8
00000000000373a4	mov	w1, #-0x1
00000000000373a8	tbnz	w27, #0x1f, 0x373cc
00000000000373ac	sub	x9, x9, x8
00000000000373b0	asr	x9, x9, #2
00000000000373b4	sub	x9, x9, #0x1
00000000000373b8	cmp	x9, x27
00000000000373bc	b.lo	0x373cc
00000000000373c0	ldr	w1, [x8, x27, lsl #2]
00000000000373c4	b	0x373cc
00000000000373c8	mov	w1, #-0x1
00000000000373cc	cmn	w26, #0x1
00000000000373d0	b.eq	0x37444
00000000000373d4	ldr	x9, [x19, #0x70]
00000000000373d8	ldr	x8, [x9, #0x348]
00000000000373dc	ldr	x9, [x9, #0x350]
00000000000373e0	cmp	x8, x9
00000000000373e4	b.eq	0x37444
00000000000373e8	tbnz	w26, #0x1f, 0x37444
00000000000373ec	sub	x9, x9, x8
00000000000373f0	asr	x9, x9, #2
00000000000373f4	sub	x9, x9, #0x1
00000000000373f8	cmp	x9, x26
00000000000373fc	b.lo	0x37444
0000000000037400	ldr	w2, [x8, x26, lsl #2]
0000000000037404	cmn	w1, #0x1
0000000000037408	cset	w8, ne
000000000003740c	cmn	w2, #0x1
0000000000037410	cset	w9, eq
0000000000037414	eor	w8, w8, w9
0000000000037418	tbz	w8, #0x0, 0x3744c
000000000003741c	cmn	w1, #0x1
0000000000037420	b.eq	0x37450
0000000000037424	cmn	w2, #0x1
0000000000037428	b.eq	0x37450
000000000003742c	ldr	x8, [x19, #0x78]
0000000000037430	ldr	x0, [x8, #0x20]
0000000000037434	bl	__ZNK5ccAdj8FindBondEii
0000000000037438	cmn	w0, #0x1
000000000003743c	cinc	w21, w21, eq
0000000000037440	b	0x37450
0000000000037444	cmn	w1, #0x1
0000000000037448	b.eq	0x37450
000000000003744c	add	w21, w21, #0x1
0000000000037450	add	w25, w25, #0x1
0000000000037454	ldr	x8, [x19, #0x78]
0000000000037458	ldr	x0, [x8]
000000000003745c	ldr	x8, [x0, #0x58]!
0000000000037460	ldr	x8, [x8, #0x138]
0000000000037464	blr	x8
0000000000037468	cmp	w25, w0
000000000003746c	b.lt	0x3732c
0000000000037470	mov	x0, x20
0000000000037474	mov	x1, x22
0000000000037478	bl	__ZNK5ccSet7NextMemEi
000000000003747c	mov	x22, x0
0000000000037480	cmn	w0, #0x1
0000000000037484	b.ne	0x372e4
0000000000037488	b	0x37490
000000000003748c	mov	w21, #0x0
0000000000037490	mov	x0, x21
0000000000037494	ldp	x29, x30, [sp, #0x50]
0000000000037498	ldp	x20, x19, [sp, #0x40]
000000000003749c	ldp	x22, x21, [sp, #0x30]
00000000000374a0	ldp	x24, x23, [sp, #0x20]
00000000000374a4	ldp	x26, x25, [sp, #0x10]
00000000000374a8	ldp	x28, x27, [sp], #0x60
00000000000374ac	ret
```

### `AaMapper_Impl::AaMapper_Impl(ccReaction const&, ccReactionStep const*, ccGestalt const&, ccGestalt const&, unsigned short)`

- **符号原名**：`__ZN13AaMapper_ImplC2ERK10ccReactionPK14ccReactionStepRK9ccGestaltS8_t`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：104 行

```asm
00000000000346cc	stp	x26, x25, [sp, #-0x50]!
00000000000346d0	stp	x24, x23, [sp, #0x10]
00000000000346d4	stp	x22, x21, [sp, #0x20]
00000000000346d8	stp	x20, x19, [sp, #0x30]
00000000000346dc	stp	x29, x30, [sp, #0x40]
00000000000346e0	add	x29, sp, #0x40
00000000000346e4	mov	x21, x4
00000000000346e8	mov	x22, x3
00000000000346ec	mov	x23, x2
00000000000346f0	mov	x19, x0
00000000000346f4	mov	w8, #0x4e
00000000000346f8	cmp	w5, #0x0
00000000000346fc	csel	w24, w8, w5, eq
0000000000034700	mov	x5, x24
0000000000034704	bl	__ZN14PerceptionDataC2ERK10ccReactionRK14ccReactionStepRK9ccGestaltS8_t
0000000000034708	str	x22, [x0, #0x310]
000000000003470c	str	x21, [x0, #0x318]
0000000000034710	ldr	x8, [x22, #0x58]!
0000000000034714	ldr	x8, [x8, #0x130]
0000000000034718	mov	x0, x22
000000000003471c	blr	x8
0000000000034720	mov	x25, x0
0000000000034724	ldr	x8, [x21, #0x58]!
0000000000034728	ldr	x8, [x8, #0x130]
000000000003472c	mov	x0, x21
0000000000034730	blr	x8
0000000000034734	mov	x2, x0
0000000000034738	add	x20, x19, #0x320
000000000003473c	mov	x0, x20
0000000000034740	mov	x1, x25
0000000000034744	mov	w3, #0x0
0000000000034748	bl	__ZN13AaMapper_Impl14BestPacketTypeC2Eiii
000000000003474c	add	x25, x19, #0x438
0000000000034750	str	xzr, [x19, #0x440]
0000000000034754	str	xzr, [x19, #0x438]
0000000000034758	str	x25, [x19, #0x430]
000000000003475c	str	wzr, [x19, #0x448]
0000000000034760	strh	w24, [x19, #0x44c]
0000000000034764	strh	wzr, [x19, #0x44e]
0000000000034768	strb	wzr, [x19, #0x450]
000000000003476c	add	x24, x19, #0x458
0000000000034770	str	wzr, [x19, #0x484]
0000000000034774	movi.2d	v0, #0000000000000000
0000000000034778	stp	q0, q0, [x24]
000000000003477c	stur	q0, [x24, #0x19]
0000000000034780	str	x23, [x19, #0x488]
0000000000034784	mov	x0, x22
0000000000034788	mov	w1, #0x20
000000000003478c	mov	w2, #0x10
0000000000034790	mov	w3, #0x0
0000000000034794	mov	x4, #0x0
0000000000034798	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
000000000003479c	str	x0, [x19, #0x490]
00000000000347a0	mov	x0, x21
00000000000347a4	mov	w1, #0x20
00000000000347a8	mov	w2, #0x10
00000000000347ac	mov	w3, #0x0
00000000000347b0	mov	x4, #0x0
00000000000347b4	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
00000000000347b8	str	x0, [x19, #0x498]
00000000000347bc	mov	x0, x22
00000000000347c0	bl	__ZNK10ccMolecule12GetAlphaSetsEv
00000000000347c4	str	x0, [x19, #0x4a0]
00000000000347c8	mov	x0, x21
00000000000347cc	bl	__ZNK10ccMolecule12GetAlphaSetsEv
00000000000347d0	str	x0, [x19, #0x4a8]
00000000000347d4	str	wzr, [x19, #0x4b0]
00000000000347d8	add	x22, x19, #0x4d0
00000000000347dc	str	xzr, [x19, #0x4b8]
00000000000347e0	str	xzr, [x19, #0x4c8]
00000000000347e4	str	xzr, [x19, #0x4c0]
00000000000347e8	mov	x0, x22
00000000000347ec	bl	__ZN10ccSetArrayC1Ev
00000000000347f0	add	x0, x19, #0x508
00000000000347f4	bl	__ZN10ccSetArrayC1Ev
00000000000347f8	str	xzr, [x19, #0x540]
00000000000347fc	mov	x0, x19
0000000000034800	ldp	x29, x30, [sp, #0x40]
0000000000034804	ldp	x20, x19, [sp, #0x30]
0000000000034808	ldp	x22, x21, [sp, #0x20]
000000000003480c	ldp	x24, x23, [sp, #0x10]
0000000000034810	ldp	x26, x25, [sp], #0x50
0000000000034814	ret
0000000000034818	mov	x21, x0
000000000003481c	mov	x0, x22
0000000000034820	bl	__ZN10ccSetArrayD1Ev
0000000000034824	b	0x34834
0000000000034828	mov	x21, x0
000000000003482c	b	0x3485c
0000000000034830	mov	x21, x0
0000000000034834	add	x22, x19, #0x430
0000000000034838	ldr	x0, [x24]
000000000003483c	cbz	x0, 0x34848
0000000000034840	str	x0, [x19, #0x460]
0000000000034844	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000034848	ldr	x1, [x25]
000000000003484c	mov	x0, x22
0000000000034850	bl	__ZNSt3__16__treeINS_6vectorIiNS_9allocatorIiEEEENS_4lessIS4_EENS2_IS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
0000000000034854	mov	x0, x20
0000000000034858	bl	__ZN13AaMapper_Impl14BestPacketTypeD2Ev
000000000003485c	mov	x0, x19
0000000000034860	bl	__ZN14PerceptionDataD2Ev
0000000000034864	mov	x0, x21
0000000000034868	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `AaMapper_Impl::ccHagadone::Candidate* std::__1::__partial_sort_impl[abi:ue170006]<std::__1::_ClassicAlgPolicy, AtomRankCompare&, AaMapper_Impl::ccHagadone::Candidate*, AaMapper_Impl::ccHagadone::Candidate*>(AaMapper_Impl::ccHagadone::Candidate*, AaMapper_Impl::ccHagadone::Candidate*, AaMapper_Impl::ccHagadone::Candidate*, AtomRankCompare&)`

- **符号原名**：`__ZNSt3__119__partial_sort_implB8ue170006INS_17_ClassicAlgPolicyER15AtomRankComparePN13AaMapper_Impl10ccHagadone9CandidateES7_EET1_S8_S8_T2_OT0_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：96 行

```asm
0000000000044b70	sub	sp, sp, #0x70
0000000000044b74	stp	x26, x25, [sp, #0x20]
0000000000044b78	stp	x24, x23, [sp, #0x30]
0000000000044b7c	stp	x22, x21, [sp, #0x40]
0000000000044b80	stp	x20, x19, [sp, #0x50]
0000000000044b84	stp	x29, x30, [sp, #0x60]
0000000000044b88	add	x29, sp, #0x60
0000000000044b8c	mov	x21, x2
0000000000044b90	cmp	x0, x1
0000000000044b94	b.eq	0x44cd0
0000000000044b98	mov	x19, x3
0000000000044b9c	mov	x22, x1
0000000000044ba0	mov	x20, x0
0000000000044ba4	sub	x25, x1, x0
0000000000044ba8	asr	x23, x25, #4
0000000000044bac	cmp	x25, #0x11
0000000000044bb0	b.lt	0x44be4
0000000000044bb4	sub	x8, x23, #0x2
0000000000044bb8	lsr	x8, x8, #1
0000000000044bbc	add	x26, x8, #0x1
0000000000044bc0	add	x24, x20, x8, lsl #4
0000000000044bc4	mov	x0, x20
0000000000044bc8	mov	x1, x19
0000000000044bcc	mov	x2, x23
0000000000044bd0	mov	x3, x24
0000000000044bd4	bl	__ZNSt3__111__sift_downB8ue170006INS_17_ClassicAlgPolicyER15AtomRankComparePN13AaMapper_Impl10ccHagadone9CandidateEEEvT1_OT0_NS_15iterator_traitsIS8_E15difference_typeES8_
0000000000044bd8	sub	x24, x24, #0x10
0000000000044bdc	sub	x26, x26, #0x1
0000000000044be0	cbnz	x26, 0x44bc4
0000000000044be4	mov	x24, x22
0000000000044be8	cmp	x22, x21
0000000000044bec	b.eq	0x44c54
0000000000044bf0	mov	x24, x22
0000000000044bf4	ldr	x8, [x19]
0000000000044bf8	ldpsw	x9, x10, [x24]
0000000000044bfc	ldr	x11, [x8, #0x60]
0000000000044c00	ldrsw	x8, [x8, #0x44]
0000000000044c04	smaddl	x9, w8, w9, x10
0000000000044c08	ldrb	w9, [x11, x9]
0000000000044c0c	ldpsw	x10, x12, [x20]
0000000000044c10	smaddl	x8, w10, w8, x12
0000000000044c14	ldrb	w8, [x11, x8]
0000000000044c18	cmp	w9, w8
0000000000044c1c	b.hs	0x44c44
0000000000044c20	ldr	q0, [x24]
0000000000044c24	ldr	q1, [x20]
0000000000044c28	str	q1, [x24]
0000000000044c2c	str	q0, [x20]
0000000000044c30	mov	x0, x20
0000000000044c34	mov	x1, x19
0000000000044c38	mov	x2, x23
0000000000044c3c	mov	x3, x20
0000000000044c40	bl	__ZNSt3__111__sift_downB8ue170006INS_17_ClassicAlgPolicyER15AtomRankComparePN13AaMapper_Impl10ccHagadone9CandidateEEEvT1_OT0_NS_15iterator_traitsIS8_E15difference_typeES8_
0000000000044c44	add	x24, x24, #0x10
0000000000044c48	cmp	x24, x21
0000000000044c4c	b.ne	0x44bf4
0000000000044c50	mov	x24, x21
0000000000044c54	cmp	x25, #0x11
0000000000044c58	b.lt	0x44ccc
0000000000044c5c	lsr	x21, x25, #4
0000000000044c60	sub	x22, x22, #0x10
0000000000044c64	ldr	q0, [x20]
0000000000044c68	str	q0, [sp, #0x10]
0000000000044c6c	mov	x0, x20
0000000000044c70	mov	x1, x19
0000000000044c74	mov	x2, x21
0000000000044c78	bl	__ZNSt3__117__floyd_sift_downB8ue170006INS_17_ClassicAlgPolicyER15AtomRankComparePN13AaMapper_Impl10ccHagadone9CandidateEEET1_S8_OT0_NS_15iterator_traitsIS8_E15difference_typeE
0000000000044c7c	cmp	x22, x0
0000000000044c80	b.eq	0x44cb0
0000000000044c84	ldr	q0, [x22]
0000000000044c88	str	q0, [x0]
0000000000044c8c	add	x1, x0, #0x10
0000000000044c90	ldr	q0, [sp, #0x10]
0000000000044c94	str	q0, [x22]
0000000000044c98	sub	x8, x1, x20
0000000000044c9c	asr	x3, x8, #4
0000000000044ca0	mov	x0, x20
0000000000044ca4	mov	x2, x19
0000000000044ca8	bl	__ZNSt3__19__sift_upB8ue170006INS_17_ClassicAlgPolicyER15AtomRankComparePN13AaMapper_Impl10ccHagadone9CandidateEEEvT1_S8_OT0_NS_15iterator_traitsIS8_E15difference_typeE
0000000000044cac	b	0x44cb8
0000000000044cb0	ldr	q0, [sp, #0x10]
0000000000044cb4	str	q0, [x0]
0000000000044cb8	sub	x8, x21, #0x1
0000000000044cbc	sub	x22, x22, #0x10
0000000000044cc0	cmp	x21, #0x2
0000000000044cc4	mov	x21, x8
0000000000044cc8	b.gt	0x44c64
0000000000044ccc	mov	x21, x24
0000000000044cd0	mov	x0, x21
0000000000044cd4	ldp	x29, x30, [sp, #0x60]
0000000000044cd8	ldp	x20, x19, [sp, #0x50]
0000000000044cdc	ldp	x22, x21, [sp, #0x40]
0000000000044ce0	ldp	x24, x23, [sp, #0x30]
0000000000044ce4	ldp	x26, x25, [sp, #0x20]
0000000000044ce8	add	sp, sp, #0x70
0000000000044cec	ret
```

### `AaMapper_Impl::ccHagadone::ccHagadone(AaMapper_Impl*)`

- **符号原名**：`__ZN13AaMapper_Impl10ccHagadoneC2EPS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：95 行

```asm
00000000000375a4	stp	x24, x23, [sp, #-0x40]!
00000000000375a8	stp	x22, x21, [sp, #0x10]
00000000000375ac	stp	x20, x19, [sp, #0x20]
00000000000375b0	stp	x29, x30, [sp, #0x30]
00000000000375b4	add	x29, sp, #0x30
00000000000375b8	mov	x20, x1
00000000000375bc	mov	x19, x0
00000000000375c0	stp	x1, x1, [x0]
00000000000375c4	ldr	x8, [x1, #0x310]
00000000000375c8	add	x0, x8, #0x58
00000000000375cc	mov	w1, #0x20
00000000000375d0	mov	w2, #0x10
00000000000375d4	mov	w3, #0x0
00000000000375d8	mov	x4, #0x0
00000000000375dc	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
00000000000375e0	str	x0, [x19, #0x10]
00000000000375e4	ldr	x8, [x20, #0x318]
00000000000375e8	add	x0, x8, #0x58
00000000000375ec	mov	w1, #0x20
00000000000375f0	mov	w2, #0x10
00000000000375f4	mov	w3, #0x0
00000000000375f8	mov	x4, #0x0
00000000000375fc	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
0000000000037600	str	x0, [x19, #0x18]
0000000000037604	ldr	x8, [x20, #0x310]
0000000000037608	add	x0, x8, #0x58
000000000003760c	bl	__ZNK10ccMolecule12GetAlphaSetsEv
0000000000037610	str	x0, [x19, #0x20]
0000000000037614	ldr	x8, [x20, #0x318]
0000000000037618	add	x0, x8, #0x58
000000000003761c	bl	__ZNK10ccMolecule12GetAlphaSetsEv
0000000000037620	str	x0, [x19, #0x28]
0000000000037624	ldr	x8, [x20, #0x310]
0000000000037628	add	x8, x8, #0x58
000000000003762c	str	x8, [x19, #0x30]
0000000000037630	ldr	x8, [x20, #0x318]
0000000000037634	add	x8, x8, #0x58
0000000000037638	str	x8, [x19, #0x38]
000000000003763c	ldr	x0, [x20, #0x310]
0000000000037640	ldr	x8, [x0, #0x58]!
0000000000037644	ldr	x8, [x8, #0x130]
0000000000037648	blr	x8
000000000003764c	str	w0, [x19, #0x40]
0000000000037650	ldr	x0, [x20, #0x318]
0000000000037654	ldr	x8, [x0, #0x58]!
0000000000037658	ldr	x8, [x8, #0x130]
000000000003765c	blr	x8
0000000000037660	movi.2d	v0, #0000000000000000
0000000000037664	mov	x23, x19
0000000000037668	str	q0, [x23, #0x48]!
000000000003766c	stur	w0, [x23, #-0x4]
0000000000037670	str	q0, [x23, #0x10]
0000000000037674	mov	w8, #0x1002
0000000000037678	str	w8, [x23, #0x20]
000000000003767c	ldr	x0, [x20, #0x310]
0000000000037680	ldr	x8, [x0, #0x58]!
0000000000037684	ldr	x8, [x8, #0x130]
0000000000037688	blr	x8
000000000003768c	mov	x22, x0
0000000000037690	ldr	x0, [x20, #0x318]
0000000000037694	ldr	x8, [x0, #0x58]!
0000000000037698	ldr	x8, [x8, #0x130]
000000000003769c	blr	x8
00000000000376a0	mov	x2, x0
00000000000376a4	add	x21, x23, #0x28
00000000000376a8	mov	x0, x21
00000000000376ac	mov	x1, x22
00000000000376b0	mov	w3, #0x0
00000000000376b4	bl	__ZN15ccAAMapper_PathC2Eiii
00000000000376b8	add	x8, x20, #0x320
00000000000376bc	str	x8, [x19, #0x170]
00000000000376c0	ldr	x0, [x20, #0x310]
00000000000376c4	ldr	x8, [x0, #0x58]!
00000000000376c8	ldr	x8, [x8, #0x130]
00000000000376cc	blr	x8
00000000000376d0	mov	x1, x0
00000000000376d4	add	x0, x19, #0x178
00000000000376d8	bl	__ZN5ccSetC1Ei
00000000000376dc	mov	x0, x19
00000000000376e0	ldp	x29, x30, [sp, #0x30]
00000000000376e4	ldp	x20, x19, [sp, #0x20]
00000000000376e8	ldp	x22, x21, [sp, #0x10]
00000000000376ec	ldp	x24, x23, [sp], #0x40
00000000000376f0	ret
00000000000376f4	mov	x20, x0
00000000000376f8	mov	x0, x21
00000000000376fc	bl	__ZN15ccAAMapper_PathD1Ev
0000000000037700	b	0x37708
0000000000037704	mov	x20, x0
0000000000037708	ldr	x0, [x23]
000000000003770c	cbz	x0, 0x37718
0000000000037710	str	x0, [x19, #0x50]
0000000000037714	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000037718	mov	x0, x20
000000000003771c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `AaMapper_Impl::ccHagadone::InitPathToBest(ccSet const*)`

- **符号原名**：`__ZN13AaMapper_Impl10ccHagadone14InitPathToBestEPK5ccSet`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：92 行

```asm
000000000003606c	sub	sp, sp, #0xb0
0000000000036070	stp	x26, x25, [sp, #0x60]
0000000000036074	stp	x24, x23, [sp, #0x70]
0000000000036078	stp	x22, x21, [sp, #0x80]
000000000003607c	stp	x20, x19, [sp, #0x90]
0000000000036080	stp	x29, x30, [sp, #0xa0]
0000000000036084	add	x29, sp, #0xa0
0000000000036088	mov	x20, x1
000000000003608c	mov	x19, x0
0000000000036090	ldr	x8, [x0, #0x170]
0000000000036094	add	x1, x8, #0x8
0000000000036098	add	x21, x0, #0x70
000000000003609c	mov	x0, x21
00000000000360a0	bl	__ZN15ccAAMapper_PathaSERKS_
00000000000360a4	ldr	x0, [x19]
00000000000360a8	add	x8, sp, #0x8
00000000000360ac	mov	x1, x21
00000000000360b0	bl	__ZNK13AaMapper_Impl30AllAtomsInFragsTouchedByPath_RERK15ccAAMapper_Path
00000000000360b4	add	x0, x19, #0x178
00000000000360b8	add	x1, sp, #0x8
00000000000360bc	bl	__ZN5ccSetaSERKS_
00000000000360c0	add	x0, sp, #0x8
00000000000360c4	bl	__ZN5ccSetD1Ev
00000000000360c8	ldr	x8, [x19, #0x170]
00000000000360cc	ldr	x8, [x8]
00000000000360d0	cbz	x8, 0x361a4
00000000000360d4	add	x9, x8, #0x8
00000000000360d8	add	x21, x19, #0x48
00000000000360dc	cmp	x21, x9
00000000000360e0	b.eq	0x360f8
00000000000360e4	ldp	x1, x2, [x8, #0x8]
00000000000360e8	sub	x8, x2, x1
00000000000360ec	asr	x3, x8, #4
00000000000360f0	mov	x0, x21
00000000000360f4	bl	__ZNSt3__16vectorIN13AaMapper_Impl10ccHagadone9CandidateENS_9allocatorIS3_EEE18__assign_with_sizeB8ue170006IPS3_S8_EEvT_T0_l
00000000000360f8	cbz	x20, 0x361ac
00000000000360fc	ldp	x9, x8, [x19, #0x48]
0000000000036100	sub	x8, x8, x9
0000000000036104	lsr	x9, x8, #4
0000000000036108	cmp	w9, #0x1
000000000003610c	b.lt	0x361ac
0000000000036110	add	x22, x19, #0xc0
0000000000036114	add	x23, x19, #0x118
0000000000036118	ubfx	x8, x8, #4, #32
000000000003611c	add	x26, x8, #0x1
0000000000036120	sub	w24, w26, #0x2
0000000000036124	ldr	x8, [x21]
0000000000036128	ubfiz	x9, x24, #4, #32
000000000003612c	ldr	w1, [x8, x9]
0000000000036130	mov	x0, x22
0000000000036134	bl	__ZNK5ccSet5IsMemEi
0000000000036138	tbnz	w0, #0x0, 0x3616c
000000000003613c	ldr	x8, [x21]
0000000000036140	add	x8, x8, x24, lsl #4
0000000000036144	ldr	w1, [x8, #0x4]
0000000000036148	mov	x0, x23
000000000003614c	bl	__ZNK5ccSet5IsMemEi
0000000000036150	tbnz	w0, #0x0, 0x3616c
0000000000036154	ldr	x8, [x21]
0000000000036158	lsl	x9, x24, #4
000000000003615c	ldr	w1, [x8, x9]
0000000000036160	mov	x0, x20
0000000000036164	bl	__ZNK5ccSet5IsMemEi
0000000000036168	tbnz	w0, #0x0, 0x36194
000000000003616c	ldp	x8, x9, [x19, #0x48]
0000000000036170	add	x24, x8, x24, lsl #4
0000000000036174	add	x1, x24, #0x10
0000000000036178	subs	x25, x9, x1
000000000003617c	b.eq	0x3618c
0000000000036180	mov	x0, x24
0000000000036184	mov	x2, x25
0000000000036188	bl	0x889694 ; symbol stub for: _memmove
000000000003618c	add	x8, x24, x25
0000000000036190	str	x8, [x19, #0x50]
0000000000036194	sub	x26, x26, #0x1
0000000000036198	cmp	x26, #0x1
000000000003619c	b.hi	0x36120
00000000000361a0	b	0x361ac
00000000000361a4	ldr	x8, [x19, #0x48]
00000000000361a8	str	x8, [x19, #0x50]
00000000000361ac	ldp	x29, x30, [sp, #0xa0]
00000000000361b0	ldp	x20, x19, [sp, #0x90]
00000000000361b4	ldp	x22, x21, [sp, #0x80]
00000000000361b8	ldp	x24, x23, [sp, #0x70]
00000000000361bc	ldp	x26, x25, [sp, #0x60]
00000000000361c0	add	sp, sp, #0xb0
00000000000361c4	ret
00000000000361c8	mov	x19, x0
00000000000361cc	add	x0, sp, #0x8
00000000000361d0	bl	__ZN5ccSetD1Ev
00000000000361d4	mov	x0, x19
00000000000361d8	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `AaMapper_Impl::ccHagadone::StartFragment(int, int)`

- **符号原名**：`__ZN13AaMapper_Impl10ccHagadone13StartFragmentEii`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：87 行

```asm
00000000000391f8	sub	sp, sp, #0x50
00000000000391fc	stp	x22, x21, [sp, #0x20]
0000000000039200	stp	x20, x19, [sp, #0x30]
0000000000039204	stp	x29, x30, [sp, #0x40]
0000000000039208	add	x29, sp, #0x40
000000000003920c	ldr	x8, [x0]
0000000000039210	ldr	w9, [x8, #0x448]
0000000000039214	cmp	w9, #0x1
0000000000039218	b.gt	0x39340
000000000003921c	mov	x20, x2
0000000000039220	mov	x21, x1
0000000000039224	mov	x19, x0
0000000000039228	ldr	x9, [x0, #0x170]
000000000003922c	ldp	x10, x11, [x9, #0x10]
0000000000039230	cmp	x10, x11
0000000000039234	b.eq	0x39270
0000000000039238	ldp	x10, x11, [x9, #0x28]
000000000003923c	mov	w9, #-0x1
0000000000039240	cmp	x10, x11
0000000000039244	b.eq	0x39268
0000000000039248	tbnz	w21, #0x1f, 0x39268
000000000003924c	sub	x11, x11, x10
0000000000039250	asr	x11, x11, #2
0000000000039254	sub	x12, x11, #0x1
0000000000039258	sxtw	x11, w21
000000000003925c	cmp	x12, x11
0000000000039260	b.lo	0x39268
0000000000039264	ldr	w9, [x10, x11, lsl #2]
0000000000039268	cmp	w9, w20
000000000003926c	b.eq	0x39340
0000000000039270	ldr	x10, [x8, #0x430]
0000000000039274	add	x8, x8, #0x438
0000000000039278	cmp	x10, x8
000000000003927c	b.eq	0x392dc
0000000000039280	mov	x9, x21
0000000000039284	sxtw	x9, w9
0000000000039288	ldp	x11, x12, [x10, #0x20]
000000000003928c	sub	x12, x12, x11
0000000000039290	cmp	x9, x12, asr #2
0000000000039294	b.hs	0x392a4
0000000000039298	ldr	w11, [x11, x9, lsl #2]
000000000003929c	cmp	w11, w20
00000000000392a0	b.eq	0x39340
00000000000392a4	ldr	x12, [x10, #0x8]
00000000000392a8	cbz	x12, 0x392bc
00000000000392ac	mov	x11, x12
00000000000392b0	ldr	x12, [x12]
00000000000392b4	cbnz	x12, 0x392ac
00000000000392b8	b	0x392d0
00000000000392bc	ldr	x11, [x10, #0x10]
00000000000392c0	ldr	x12, [x11]
00000000000392c4	cmp	x12, x10
00000000000392c8	mov	x10, x11
00000000000392cc	b.ne	0x392bc
00000000000392d0	mov	x10, x11
00000000000392d4	cmp	x11, x8
00000000000392d8	b.ne	0x39288
00000000000392dc	ldr	x8, [x19, #0x48]
00000000000392e0	str	x8, [x19, #0x50]
00000000000392e4	stp	w21, w20, [sp, #0x8]
00000000000392e8	movi.2d	v0, #0xffffffffffffffff
00000000000392ec	str	d0, [sp, #0x10]
00000000000392f0	strb	wzr, [sp, #0x18]
00000000000392f4	add	x22, x19, #0x70
00000000000392f8	add	x1, sp, #0x8
00000000000392fc	mov	x0, x22
0000000000039300	bl	__ZN15ccAAMapper_Path3AddERK9PathEntry
0000000000039304	mov	x0, x19
0000000000039308	mov	x1, x21
000000000003930c	mov	x2, x20
0000000000039310	bl	__ZN13AaMapper_Impl10ccHagadone14MakeCandidatesEii
0000000000039314	cbz	w0, 0x39340
0000000000039318	ldp	x8, x9, [x19, #0x48]
000000000003931c	cmp	x8, x9
0000000000039320	b.eq	0x39334
0000000000039324	mov	x0, x19
0000000000039328	mov	w1, #0x0
000000000003932c	bl	__ZN13AaMapper_Impl10ccHagadone16PursueCandidatesEb
0000000000039330	b	0x39340
0000000000039334	ldr	x0, [x19]
0000000000039338	mov	x1, x22
000000000003933c	bl	__ZN13AaMapper_Impl16PossibleSolutionER15ccAAMapper_Path
0000000000039340	ldp	x29, x30, [sp, #0x40]
0000000000039344	ldp	x20, x19, [sp, #0x30]
0000000000039348	ldp	x22, x21, [sp, #0x20]
000000000003934c	add	sp, sp, #0x50
0000000000039350	ret
```

### `AaMapper_Impl::MakeMap(csTimeout*, unsigned int, bool)`

- **符号原名**：`__ZN13AaMapper_Impl7MakeMapEP9csTimeoutjb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：79 行

```asm
0000000000033ba8	stp	x20, x19, [sp, #-0x20]!
0000000000033bac	stp	x29, x30, [sp, #0x10]
0000000000033bb0	add	x29, sp, #0x10
0000000000033bb4	mov	x20, x1
0000000000033bb8	mov	x19, x0
0000000000033bbc	mov	w8, #0x1
0000000000033bc0	strb	w8, [x0, #0x44f]
0000000000033bc4	mov	w8, #0x10
0000000000033bc8	bic	w8, w8, w2, lsr #1
0000000000033bcc	orr	w8, w8, w2
0000000000033bd0	str	w8, [x0, #0x4b0]
0000000000033bd4	ldr	x0, [x0, #0x310]
0000000000033bd8	ldr	x8, [x0, #0x58]!
0000000000033bdc	ldr	x8, [x8, #0x128]
0000000000033be0	blr	x8
0000000000033be4	tbnz	w0, #0x0, 0x33cbc
0000000000033be8	ldr	x0, [x19, #0x318]
0000000000033bec	ldr	x8, [x0, #0x58]!
0000000000033bf0	ldr	x8, [x8, #0x128]
0000000000033bf4	blr	x8
0000000000033bf8	tbnz	w0, #0x0, 0x33cbc
0000000000033bfc	ldrb	w8, [x19, #0x480]
0000000000033c00	cbz	w8, 0x33c1c
0000000000033c04	ldr	x0, [x19, #0x478]
0000000000033c08	cbz	x0, 0x33c18
0000000000033c0c	ldr	x8, [x0]
0000000000033c10	ldr	x8, [x8, #0x8]
0000000000033c14	blr	x8
0000000000033c18	str	xzr, [x19, #0x478]
0000000000033c1c	cmp	x20, #0x0
0000000000033c20	cset	w8, eq
0000000000033c24	strb	w8, [x19, #0x480]
0000000000033c28	cbz	x20, 0x33c44
0000000000033c2c	ldr	w8, [x20, #0x10]
0000000000033c30	mov	w9, #0x7d0
0000000000033c34	cmp	w8, #0x0
0000000000033c38	csel	w8, w9, w8, eq
0000000000033c3c	str	w8, [x19, #0x484]
0000000000033c40	b	0x33c64
0000000000033c44	mov	w8, #0x7d0
0000000000033c48	str	w8, [x19, #0x484]
0000000000033c4c	mov	w0, #0x40
0000000000033c50	bl	0x889298 ; symbol stub for: __Znwm
0000000000033c54	mov	x20, x0
0000000000033c58	mov	w1, #0x7d0
0000000000033c5c	mov	w2, #0x0
0000000000033c60	bl	__ZN9csTimeoutC2Eib
0000000000033c64	str	x20, [x19, #0x478]
0000000000033c68	mov	x0, x19
0000000000033c6c	bl	__ZN13AaMapper_Impl23MakeCorrespondenceListsEv
0000000000033c70	mov	w0, #0x1d0
0000000000033c74	bl	0x889298 ; symbol stub for: __Znwm
0000000000033c78	mov	x20, x0
0000000000033c7c	mov	x1, x19
0000000000033c80	bl	__ZN13AaMapper_Impl10ccHagadoneC2EPS_
0000000000033c84	str	x20, [x19, #0x4b8]
0000000000033c88	ldr	w1, [x19, #0x484]
0000000000033c8c	mov	x0, x20
0000000000033c90	mov	w2, #0x0
0000000000033c94	bl	__ZN13AaMapper_Impl10ccHagadone7ExecuteEjb
0000000000033c98	eor	w8, w0, #0x1
0000000000033c9c	strb	w8, [x19, #0x450]
0000000000033ca0	mov	x0, x19
0000000000033ca4	bl	__ZN13AaMapper_Impl11TimeExpiredEv
0000000000033ca8	cmp	w0, #0x1
0000000000033cac	cset	w8, gt
0000000000033cb0	ldrb	w9, [x19, #0x450]
0000000000033cb4	orr	w8, w9, w8
0000000000033cb8	strb	w8, [x19, #0x450]
0000000000033cbc	mov	x0, x19
0000000000033cc0	ldp	x29, x30, [sp, #0x10]
0000000000033cc4	ldp	x20, x19, [sp], #0x20
0000000000033cc8	b	__ZN13AaMapper_Impl13TranslateMapsEv
0000000000033ccc	b	0x33cd0
0000000000033cd0	mov	x19, x0
0000000000033cd4	mov	x0, x20
0000000000033cd8	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000033cdc	mov	x0, x19
0000000000033ce0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `AaMapper_Impl::DenserSediment::DepositOneFragment(int, bool, std::__1::vector<ccAAMapper_Path, std::__1::allocator<ccAAMapper_Path>> const&)`

- **符号原名**：`__ZN13AaMapper_Impl14DenserSediment18DepositOneFragmentEibRKNSt3__16vectorI15ccAAMapper_PathNS1_9allocatorIS3_EEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：79 行

```asm
0000000000037060	stp	x26, x25, [sp, #-0x50]!
0000000000037064	stp	x24, x23, [sp, #0x10]
0000000000037068	stp	x22, x21, [sp, #0x20]
000000000003706c	stp	x20, x19, [sp, #0x30]
0000000000037070	stp	x29, x30, [sp, #0x40]
0000000000037074	add	x29, sp, #0x40
0000000000037078	mov	x20, x3
000000000003707c	mov	x22, x2
0000000000037080	mov	x19, x0
0000000000037084	ldr	x8, [x0]
0000000000037088	ldr	w21, [x8, w1, sxtw #2]
000000000003708c	ldr	x8, [x0, #0x70]
0000000000037090	ldr	x23, [x8, #0x338]
0000000000037094	ldr	x24, [x8, #0x330]
0000000000037098	add	x0, x0, #0x18
000000000003709c	mov	w2, #0x1
00000000000370a0	bl	__ZN5ccSet6SetMemEib
00000000000370a4	sxtw	x25, w21
00000000000370a8	tbnz	w22, #0x0, 0x3711c
00000000000370ac	ldr	x8, [x20]
00000000000370b0	add	x8, x8, x25, lsl #8
00000000000370b4	add	x0, x8, #0x50
00000000000370b8	ldr	x8, [x19, #0x70]
00000000000370bc	add	x1, x8, #0x378
00000000000370c0	bl	__ZNK5ccSet10IntersectsERKS_
00000000000370c4	tbnz	w0, #0x0, 0x370e4
00000000000370c8	ldr	x8, [x20]
00000000000370cc	add	x8, x8, x25, lsl #8
00000000000370d0	add	x0, x8, #0xa8
00000000000370d4	ldr	x8, [x19, #0x70]
00000000000370d8	add	x1, x8, #0x3d0
00000000000370dc	bl	__ZNK5ccSet10IntersectsERKS_
00000000000370e0	tbz	w0, #0x0, 0x3711c
00000000000370e4	ldr	x8, [x19, #0x78]
00000000000370e8	add	x0, x8, #0x168
00000000000370ec	mov	x1, x21
00000000000370f0	bl	__ZNK10ccSetArrayixEi
00000000000370f4	mov	x20, x0
00000000000370f8	ldr	x0, [x19, #0x80]
00000000000370fc	mov	x1, x20
0000000000037100	bl	__ZN13AaMapper_Impl10ccHagadone14InitPathToBestEPK5ccSet
0000000000037104	ldr	x0, [x19, #0x80]
0000000000037108	mov	x1, x20
000000000003710c	mov	w2, #0x0
0000000000037110	mov	x3, #0x0
0000000000037114	bl	__ZN13AaMapper_Impl10ccHagadone11MapFragmentERK5ccSetbPS2_
0000000000037118	b	0x37154
000000000003711c	ldr	x8, [x19, #0x70]
0000000000037120	add	x0, x8, #0x320
0000000000037124	str	w21, [x8, #0x328]
0000000000037128	ldr	x9, [x8, #0x338]
000000000003712c	ldr	x10, [x8, #0x330]
0000000000037130	sub	x9, x9, x10
0000000000037134	lsr	x9, x9, #2
0000000000037138	mov	w10, #0xcccd
000000000003713c	movk	w10, #0xcccc, lsl #16
0000000000037140	mul	w9, w9, w10
0000000000037144	str	w9, [x8, #0x32c]
0000000000037148	ldr	x8, [x20]
000000000003714c	add	x1, x8, x25, lsl #8
0000000000037150	bl	__ZN13AaMapper_Impl14BestPacketTypepLERK15ccAAMapper_Path
0000000000037154	sub	x8, x23, x24
0000000000037158	lsr	x8, x8, #2
000000000003715c	mov	w9, #0x33333333
0000000000037160	mul	w8, w8, w9
0000000000037164	ldr	x9, [x19, #0x70]
0000000000037168	ldr	x10, [x9, #0x338]
000000000003716c	ldr	x9, [x9, #0x330]
0000000000037170	sub	x9, x10, x9
0000000000037174	lsr	x9, x9, #2
0000000000037178	mov	w10, #0xcccd
000000000003717c	movk	w10, #0xcccc, lsl #16
0000000000037180	madd	w0, w9, w10, w8
0000000000037184	ldp	x29, x30, [sp, #0x40]
0000000000037188	ldp	x20, x19, [sp, #0x30]
000000000003718c	ldp	x22, x21, [sp, #0x20]
0000000000037190	ldp	x24, x23, [sp, #0x10]
0000000000037194	ldp	x26, x25, [sp], #0x50
0000000000037198	ret
```

### `AaMapper_Impl::ccHagadone::MaybeMergeBestToPath()`

- **符号原名**：`__ZN13AaMapper_Impl10ccHagadone20MaybeMergeBestToPathEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：76 行

```asm
0000000000039afc	stp	x22, x21, [sp, #-0x30]!
0000000000039b00	stp	x20, x19, [sp, #0x10]
0000000000039b04	stp	x29, x30, [sp, #0x20]
0000000000039b08	add	x29, sp, #0x20
0000000000039b0c	ldr	x20, [x0, #0x170]
0000000000039b10	ldp	x8, x9, [x20, #0x10]
0000000000039b14	cmp	x8, x9
0000000000039b18	b.eq	0x39b7c
0000000000039b1c	mov	x19, x0
0000000000039b20	add	x0, x20, #0x58
0000000000039b24	add	x1, x19, #0xc0
0000000000039b28	bl	__ZNK5ccSet10IntersectsERKS_
0000000000039b2c	tbnz	w0, #0x0, 0x39b7c
0000000000039b30	add	x0, x20, #0xb0
0000000000039b34	add	x1, x19, #0x118
0000000000039b38	bl	__ZNK5ccSet10IntersectsERKS_
0000000000039b3c	tbnz	w0, #0x0, 0x39b7c
0000000000039b40	ldr	x22, [x19, #0x170]
0000000000039b44	ldp	x20, x8, [x22, #0x10]
0000000000039b48	sub	x9, x8, x20
0000000000039b4c	lsr	x10, x9, #2
0000000000039b50	mov	w9, #0xcccd
0000000000039b54	movk	w9, #0xcccc, lsl #16
0000000000039b58	mul	w10, w10, w9
0000000000039b5c	cmp	w10, #0x4
0000000000039b60	b.lt	0x39b7c
0000000000039b64	ldp	x11, x10, [x19, #0x78]
0000000000039b68	sub	x10, x10, x11
0000000000039b6c	lsr	x10, x10, #2
0000000000039b70	mul	w9, w10, w9
0000000000039b74	cmp	w9, #0x4
0000000000039b78	b.ge	0x39b90
0000000000039b7c	mov	w0, #0x0
0000000000039b80	ldp	x29, x30, [sp, #0x20]
0000000000039b84	ldp	x20, x19, [sp, #0x10]
0000000000039b88	ldp	x22, x21, [sp], #0x30
0000000000039b8c	ret
0000000000039b90	cmp	x20, x8
0000000000039b94	b.eq	0x39bb8
0000000000039b98	add	x21, x19, #0x70
0000000000039b9c	mov	x0, x21
0000000000039ba0	mov	x1, x20
0000000000039ba4	bl	__ZN15ccAAMapper_Path3AddERK9PathEntry
0000000000039ba8	add	x20, x20, #0x14
0000000000039bac	ldr	x8, [x22, #0x18]
0000000000039bb0	cmp	x20, x8
0000000000039bb4	b.ne	0x39b9c
0000000000039bb8	ldp	x20, x8, [x19, #0x48]
0000000000039bbc	cmp	x20, x8
0000000000039bc0	b.eq	0x39c24
0000000000039bc4	ldr	x9, [x19, #0x48]
0000000000039bc8	cmp	x9, x8
0000000000039bcc	b.eq	0x39c24
0000000000039bd0	ldr	x8, [x19, #0x170]
0000000000039bd4	add	x0, x8, #0x58
0000000000039bd8	ldr	w1, [x20]
0000000000039bdc	bl	__ZNK5ccSet5IsMemEi
0000000000039be0	cbz	w0, 0x39c0c
0000000000039be4	add	x1, x20, #0x10
0000000000039be8	ldr	x8, [x19, #0x50]
0000000000039bec	subs	x21, x8, x1
0000000000039bf0	b.eq	0x39c00
0000000000039bf4	mov	x0, x20
0000000000039bf8	mov	x2, x21
0000000000039bfc	bl	0x889694 ; symbol stub for: _memmove
0000000000039c00	add	x8, x20, x21
0000000000039c04	str	x8, [x19, #0x50]
0000000000039c08	b	0x39c14
0000000000039c0c	add	x20, x20, #0x10
0000000000039c10	ldr	x8, [x19, #0x50]
0000000000039c14	mov	w0, #0x1
0000000000039c18	cmp	x20, x8
0000000000039c1c	b.ne	0x39bc4
0000000000039c20	b	0x39b80
0000000000039c24	mov	w0, #0x1
0000000000039c28	b	0x39b80
```

### `AaMapper_Impl::ccHagadone::Candidate* std::__1::__partition_with_equals_on_left[abi:ue170006]<std::__1::_ClassicAlgPolicy, AaMapper_Impl::ccHagadone::Candidate*, AtomRankCompare&>(AaMapper_Impl::ccHagadone::Candidate*, AaMapper_Impl::ccHagadone::Candidate*, AtomRankCompare&)`

- **符号原名**：`__ZNSt3__131__partition_with_equals_on_leftB8ue170006INS_17_ClassicAlgPolicyEPN13AaMapper_Impl10ccHagadone9CandidateER15AtomRankCompareEET0_S8_S8_T1_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：75 行

```asm
00000000000444f4	sub	sp, sp, #0x10
00000000000444f8	ldp	w9, w10, [x0]
00000000000444fc	ldr	x8, [x2]
0000000000044500	ldr	x11, [x8, #0x60]
0000000000044504	ldrsw	x12, [x8, #0x44]
0000000000044508	madd	w8, w12, w9, w10
000000000004450c	ldrb	w13, [x11, w8, sxtw]
0000000000044510	ldpsw	x8, x14, [x1, #-0x10]
0000000000044514	smaddl	x8, w8, w12, x14
0000000000044518	ldrb	w8, [x11, x8]
000000000004451c	cmp	w13, w8
0000000000044520	b.hs	0x44544
0000000000044524	mov	x8, x0
0000000000044528	ldrsw	x14, [x8, #0x10]!
000000000004452c	ldrsw	x15, [x8, #0x4]
0000000000044530	smaddl	x14, w14, w12, x15
0000000000044534	ldrb	w14, [x11, x14]
0000000000044538	cmp	w13, w14
000000000004453c	b.hs	0x44528
0000000000044540	b	0x4456c
0000000000044544	add	x14, x0, #0x10
0000000000044548	mov	x8, x14
000000000004454c	cmp	x14, x1
0000000000044550	b.hs	0x4456c
0000000000044554	ldpsw	x14, x15, [x8]
0000000000044558	smaddl	x14, w14, w12, x15
000000000004455c	ldrb	w15, [x11, x14]
0000000000044560	add	x14, x8, #0x10
0000000000044564	cmp	w13, w15
0000000000044568	b.hs	0x44548
000000000004456c	cmp	x8, x1
0000000000044570	b.hs	0x4458c
0000000000044574	ldrsw	x14, [x1, #-0x10]!
0000000000044578	ldrsw	x15, [x1, #0x4]
000000000004457c	smaddl	x14, w14, w12, x15
0000000000044580	ldrb	w14, [x11, x14]
0000000000044584	cmp	w13, w14
0000000000044588	b.lo	0x44574
000000000004458c	ldr	x11, [x0, #0x8]
0000000000044590	cmp	x8, x1
0000000000044594	b.hs	0x445f8
0000000000044598	ldr	q0, [x8]
000000000004459c	str	q0, [sp]
00000000000445a0	ldr	q0, [x1]
00000000000445a4	str	q0, [x8]
00000000000445a8	ldr	q0, [sp]
00000000000445ac	str	q0, [x1]
00000000000445b0	ldr	x13, [x2]
00000000000445b4	ldr	x12, [x13, #0x60]
00000000000445b8	ldrsw	x13, [x13, #0x44]
00000000000445bc	madd	w14, w13, w9, w10
00000000000445c0	ldrb	w14, [x12, w14, sxtw]
00000000000445c4	ldrsw	x15, [x8, #0x10]!
00000000000445c8	ldrsw	x16, [x8, #0x4]
00000000000445cc	smaddl	x15, w15, w13, x16
00000000000445d0	ldrb	w15, [x12, x15]
00000000000445d4	cmp	w14, w15
00000000000445d8	b.hs	0x445c4
00000000000445dc	ldrsw	x15, [x1, #-0x10]!
00000000000445e0	ldrsw	x16, [x1, #0x4]
00000000000445e4	smaddl	x15, w15, w13, x16
00000000000445e8	ldrb	w15, [x12, x15]
00000000000445ec	cmp	w14, w15
00000000000445f0	b.lo	0x445dc
00000000000445f4	b	0x44590
00000000000445f8	sub	x12, x8, #0x10
00000000000445fc	cmp	x12, x0
0000000000044600	b.eq	0x4460c
0000000000044604	ldr	q0, [x12]
0000000000044608	str	q0, [x0]
000000000004460c	stp	w9, w10, [x8, #-0x10]
0000000000044610	stur	x11, [x8, #-0x8]
0000000000044614	mov	x0, x8
0000000000044618	add	sp, sp, #0x10
000000000004461c	ret
```

### `AaMapper_Impl::ccHagadone::DispatchFragments()`

- **符号原名**：`__ZN13AaMapper_Impl10ccHagadone17DispatchFragmentsEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：67 行

```asm
0000000000037840	sub	sp, sp, #0xd0
0000000000037844	stp	x20, x19, [sp, #0xb0]
0000000000037848	stp	x29, x30, [sp, #0xc0]
000000000003784c	add	x29, sp, #0xc0
0000000000037850	mov	x19, x0
0000000000037854	ldr	w8, [x0, #0x68]
0000000000037858	tbnz	w8, #0x9, 0x378bc
000000000003785c	tbz	w8, #0x8, 0x378ac
0000000000037860	add	x20, x19, #0x178
0000000000037864	mov	x0, x20
0000000000037868	mov	w1, #0x0
000000000003786c	bl	__ZNK5ccSet13FirstClearMemEi
0000000000037870	cmn	w0, #0x1
0000000000037874	b.eq	0x378ac
0000000000037878	mov	x1, x0
000000000003787c	ldr	x0, [x19, #0x10]
0000000000037880	bl	__ZNK5ccAdj19GetAtomsInAtomsFragEi
0000000000037884	add	x8, sp, #0x58
0000000000037888	mov	x1, x20
000000000003788c	bl	__ZNK5ccSetmiERKS_
0000000000037890	add	x1, sp, #0x58
0000000000037894	mov	x0, x19
0000000000037898	mov	w2, #0x1
000000000003789c	mov	x3, #0x0
00000000000378a0	bl	__ZN13AaMapper_Impl10ccHagadone11MapFragmentERK5ccSetbPS2_
00000000000378a4	add	x0, sp, #0x58
00000000000378a8	bl	__ZN5ccSetD1Ev
00000000000378ac	ldp	x29, x30, [sp, #0xc0]
00000000000378b0	ldp	x20, x19, [sp, #0xb0]
00000000000378b4	add	sp, sp, #0xd0
00000000000378b8	ret
00000000000378bc	add	x1, x19, #0x178
00000000000378c0	add	x0, sp, #0x58
00000000000378c4	bl	__ZN5ccSetC1ERKS_
00000000000378c8	add	x0, sp, #0x58
00000000000378cc	mov	w1, #0x0
00000000000378d0	bl	__ZNK5ccSet13FirstClearMemEi
00000000000378d4	mov	x1, x0
00000000000378d8	cmn	w1, #0x1
00000000000378dc	b.eq	0x378a4
00000000000378e0	ldr	x0, [x19, #0x10]
00000000000378e4	bl	__ZNK5ccAdj19GetAtomsInAtomsFragEi
00000000000378e8	mov	x8, sp
00000000000378ec	add	x1, sp, #0x58
00000000000378f0	bl	__ZNK5ccSetmiERKS_
00000000000378f4	add	x0, sp, #0x58
00000000000378f8	mov	x1, sp
00000000000378fc	bl	__ZN5ccSetpLERKS_
0000000000037900	mov	x1, sp
0000000000037904	mov	x0, x19
0000000000037908	mov	w2, #0x1
000000000003790c	mov	x3, #0x0
0000000000037910	bl	__ZN13AaMapper_Impl10ccHagadone11MapFragmentERK5ccSetbPS2_
0000000000037914	mov	x0, sp
0000000000037918	bl	__ZN5ccSetD1Ev
000000000003791c	b	0x378c8
0000000000037920	b	0x37938
0000000000037924	b	0x37938
0000000000037928	mov	x19, x0
000000000003792c	mov	x0, sp
0000000000037930	bl	__ZN5ccSetD1Ev
0000000000037934	b	0x3793c
0000000000037938	mov	x19, x0
000000000003793c	add	x0, sp, #0x58
0000000000037940	bl	__ZN5ccSetD1Ev
0000000000037944	mov	x0, x19
0000000000037948	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `AaMapper_Impl::TimeExpired()`

- **符号原名**：`__ZN13AaMapper_Impl11TimeExpiredEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：63 行

```asm
0000000000035184	stp	x20, x19, [sp, #-0x20]!
0000000000035188	stp	x29, x30, [sp, #0x10]
000000000003518c	add	x29, sp, #0x10
0000000000035190	mov	x19, x0
0000000000035194	strb	wzr, [x0, #0x44e]
0000000000035198	ldr	x0, [x0, #0x478]
000000000003519c	ldr	x8, [x0]
00000000000351a0	ldr	x8, [x8, #0x38]
00000000000351a4	blr	x8
00000000000351a8	mov	x20, x0
00000000000351ac	bl	__Z16csGetRealTime_msv
00000000000351b0	ldr	w8, [x20, #0x8]
00000000000351b4	sub	w8, w0, w8
00000000000351b8	scvtf	d0, w8
00000000000351bc	ldr	w9, [x19, #0x484]
00000000000351c0	ucvtf	d1, w9
00000000000351c4	adrp	x10, 2339 ; 0x958000
00000000000351c8	ldr	d2, [x10, #0x8b0]
00000000000351cc	fmul	d2, d1, d2
00000000000351d0	fcmp	d2, d0
00000000000351d4	b.le	0x351e4
00000000000351d8	mov	w0, #0x0
00000000000351dc	str	wzr, [x19, #0x448]
00000000000351e0	b	0x35208
00000000000351e4	cmp	w8, w9
00000000000351e8	b.hs	0x351f4
00000000000351ec	mov	w0, #0x1
00000000000351f0	b	0x35204
00000000000351f4	fadd	d1, d1, d1
00000000000351f8	fcmp	d1, d0
00000000000351fc	b.le	0x3525c
0000000000035200	mov	w0, #0x2
0000000000035204	str	w0, [x19, #0x448]
0000000000035208	adrp	x8, 2484 ; 0x9e9000
000000000003520c	ldr	w9, [x8, #0x7b0]
0000000000035210	add	w9, w9, #0x1
0000000000035214	str	w9, [x8, #0x7b0]
0000000000035218	mov	w8, #0x78d5
000000000003521c	movk	w8, #0x26e9, lsl #16
0000000000035220	mul	w8, w9, w8
0000000000035224	ror	w8, w8, #0x2
0000000000035228	mov	w9, #0x126f
000000000003522c	movk	w9, #0x83, lsl #16
0000000000035230	cmp	w8, w9
0000000000035234	b.hs	0x35274
0000000000035238	ldr	x0, [x19, #0x478]
000000000003523c	mov	w1, #0x0
0000000000035240	bl	__ZN14csTimeout_Base9KeepGoingEb
0000000000035244	cbz	w0, 0x35250
0000000000035248	ldr	w0, [x19, #0x448]
000000000003524c	b	0x35274
0000000000035250	mov	w0, #0x3
0000000000035254	str	w0, [x19, #0x448]
0000000000035258	b	0x35274
000000000003525c	mov	w0, #0x3
0000000000035260	str	w0, [x19, #0x448]
0000000000035264	adrp	x8, 2484 ; 0x9e9000
0000000000035268	ldr	w9, [x8, #0x7b0]
000000000003526c	add	w9, w9, #0x1
0000000000035270	str	w9, [x8, #0x7b0]
0000000000035274	ldp	x29, x30, [sp, #0x10]
0000000000035278	ldp	x20, x19, [sp], #0x20
000000000003527c	ret
```

### `AaMapper_Impl::DenserSediment::NumMissedAtoms() const`

- **符号原名**：`__ZNK13AaMapper_Impl14DenserSediment14NumMissedAtomsEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：63 行

```asm
000000000003719c	stp	x26, x25, [sp, #-0x50]!
00000000000371a0	stp	x24, x23, [sp, #0x10]
00000000000371a4	stp	x22, x21, [sp, #0x20]
00000000000371a8	stp	x20, x19, [sp, #0x30]
00000000000371ac	stp	x29, x30, [sp, #0x40]
00000000000371b0	add	x29, sp, #0x40
00000000000371b4	mov	x19, x0
00000000000371b8	add	x20, x0, #0x18
00000000000371bc	mov	x0, x20
00000000000371c0	mov	w1, #-0x1
00000000000371c4	bl	__ZNK5ccSet7NextMemEi
00000000000371c8	cmn	w0, #0x1
00000000000371cc	b.eq	0x37278
00000000000371d0	mov	x21, x0
00000000000371d4	mov	w22, #0x0
00000000000371d8	ldr	x8, [x19]
00000000000371dc	ldr	w1, [x8, w21, sxtw #2]
00000000000371e0	ldr	x8, [x19, #0x78]
00000000000371e4	add	x0, x8, #0x168
00000000000371e8	bl	__ZNK10ccSetArrayixEi
00000000000371ec	mov	x23, x0
00000000000371f0	ldr	x8, [x19, #0x70]
00000000000371f4	add	x24, x8, #0x378
00000000000371f8	mov	x1, x24
00000000000371fc	bl	__ZNK5ccSet10IntersectsERKS_
0000000000037200	cbz	w0, 0x3725c
0000000000037204	mov	x0, x23
0000000000037208	mov	w1, #-0x1
000000000003720c	bl	__ZNK5ccSet7NextMemEi
0000000000037210	cmn	w0, #0x1
0000000000037214	b.eq	0x3725c
0000000000037218	mov	x25, x0
000000000003721c	mov	x0, x24
0000000000037220	mov	x1, x25
0000000000037224	bl	__ZNK5ccSet5IsMemEi
0000000000037228	tbnz	w0, #0x0, 0x37244
000000000003722c	ldr	x8, [x19, #0x78]
0000000000037230	ldr	x0, [x8, #0x18]
0000000000037234	mov	x1, x25
0000000000037238	bl	__ZNK5ccAdj18IsExplicitHydrogenEi
000000000003723c	eor	w8, w0, #0x1
0000000000037240	add	w22, w22, w8
0000000000037244	mov	x0, x23
0000000000037248	mov	x1, x25
000000000003724c	bl	__ZNK5ccSet7NextMemEi
0000000000037250	mov	x25, x0
0000000000037254	cmn	w0, #0x1
0000000000037258	b.ne	0x3721c
000000000003725c	mov	x0, x20
0000000000037260	mov	x1, x21
0000000000037264	bl	__ZNK5ccSet7NextMemEi
0000000000037268	mov	x21, x0
000000000003726c	cmn	w0, #0x1
0000000000037270	b.ne	0x371d8
0000000000037274	b	0x3727c
0000000000037278	mov	w22, #0x0
000000000003727c	mov	x0, x22
0000000000037280	ldp	x29, x30, [sp, #0x40]
0000000000037284	ldp	x20, x19, [sp, #0x30]
0000000000037288	ldp	x22, x21, [sp, #0x20]
000000000003728c	ldp	x24, x23, [sp, #0x10]
0000000000037290	ldp	x26, x25, [sp], #0x50
0000000000037294	ret
```

### `AaMapper_Impl::ccHagadone::InitBestToKnownPath()`

- **符号原名**：`__ZN13AaMapper_Impl10ccHagadone19InitBestToKnownPathEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：59 行

```asm
0000000000038760	sub	sp, sp, #0x30
0000000000038764	stp	x20, x19, [sp, #0x10]
0000000000038768	stp	x29, x30, [sp, #0x20]
000000000003876c	add	x29, sp, #0x20
0000000000038770	mov	x19, x0
0000000000038774	ldr	x8, [x0, #0x8]
0000000000038778	add	x1, x8, #0x68
000000000003877c	ldr	x0, [x0, #0x170]
0000000000038780	bl	__ZN13AaMapper_Impl14BestPacketTypepLERK15ccAAMapper_Path
0000000000038784	ldr	x8, [x19, #0x170]
0000000000038788	ldp	x20, x8, [x8, #0x10]
000000000003878c	cmp	x20, x8
0000000000038790	b.eq	0x387b4
0000000000038794	ldp	w1, w2, [x20]
0000000000038798	mov	x0, x19
000000000003879c	bl	__ZN13AaMapper_Impl10ccHagadone14MakeCandidatesEii
00000000000387a0	tbz	w0, #0x0, 0x38828
00000000000387a4	ldr	x8, [x19, #0x170]
00000000000387a8	ldr	x8, [x8, #0x18]
00000000000387ac	add	x20, x20, #0x14
00000000000387b0	b	0x3878c
00000000000387b4	ldp	x0, x1, [x19, #0x48]
00000000000387b8	sub	x8, x1, x0
00000000000387bc	cmp	x8, #0x11
00000000000387c0	b.lo	0x387ec
00000000000387c4	asr	x8, x8, #4
00000000000387c8	str	x19, [sp, #0x8]
00000000000387cc	clz	x8, x8
00000000000387d0	mov	w9, #0x7e
00000000000387d4	sub	x8, x9, x8, lsl #1
00000000000387d8	cmp	x1, x0
00000000000387dc	csel	x3, xzr, x8, eq
00000000000387e0	add	x2, sp, #0x8
00000000000387e4	mov	w4, #0x1
00000000000387e8	bl	__ZNSt3__111__introsortINS_17_ClassicAlgPolicyER15AtomRankComparePN13AaMapper_Impl10ccHagadone9CandidateELb0EEEvT1_S8_T0_NS_15iterator_traitsIS8_E15difference_typeEb
00000000000387ec	mov	w0, #0x20
00000000000387f0	bl	0x889298 ; symbol stub for: __Znwm
00000000000387f4	mov	x20, x0
00000000000387f8	adrp	x8, 2413 ; 0x9a5000
00000000000387fc	add	x8, x8, #0xd80
0000000000038800	add	x8, x8, #0x10
0000000000038804	str	x8, [x0]
0000000000038808	stp	xzr, xzr, [x0, #0x10]
000000000003880c	str	xzr, [x0, #0x8]!
0000000000038810	ldp	x1, x2, [x19, #0x48]
0000000000038814	sub	x8, x2, x1
0000000000038818	asr	x3, x8, #4
000000000003881c	bl	__ZNSt3__16vectorIN13AaMapper_Impl10ccHagadone9CandidateENS_9allocatorIS3_EEE16__init_with_sizeB8ue170006IPS3_S8_EEvT_T0_m
0000000000038820	ldr	x8, [x19, #0x170]
0000000000038824	str	x20, [x8]
0000000000038828	ldp	x29, x30, [sp, #0x20]
000000000003882c	ldp	x20, x19, [sp, #0x10]
0000000000038830	add	sp, sp, #0x30
0000000000038834	ret
0000000000038838	mov	x19, x0
000000000003883c	mov	x0, x20
0000000000038840	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000038844	mov	x0, x19
0000000000038848	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `AaMapper_Impl::AllAtomsInFragsTouchedByPath_R(ccAAMapper_Path const&) const`

- **符号原名**：`__ZNK13AaMapper_Impl30AllAtomsInFragsTouchedByPath_RERK15ccAAMapper_Path`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：50 行

```asm
00000000000393f8	sub	sp, sp, #0x90
00000000000393fc	stp	x22, x21, [sp, #0x60]
0000000000039400	stp	x20, x19, [sp, #0x70]
0000000000039404	stp	x29, x30, [sp, #0x80]
0000000000039408	add	x29, sp, #0x80
000000000003940c	mov	x21, x1
0000000000039410	mov	x20, x0
0000000000039414	mov	x19, x8
0000000000039418	ldr	x0, [x0, #0x310]
000000000003941c	ldr	x8, [x0, #0x58]!
0000000000039420	ldr	x8, [x8, #0x130]
0000000000039424	blr	x8
0000000000039428	mov	x1, x0
000000000003942c	mov	x0, x19
0000000000039430	bl	__ZN5ccSetC1Ei
0000000000039434	add	x1, x21, #0x50
0000000000039438	add	x0, sp, #0x8
000000000003943c	bl	__ZN5ccSetC1ERKS_
0000000000039440	ldr	w8, [sp, #0x58]
0000000000039444	cmn	w8, #0x1
0000000000039448	b.eq	0x39480
000000000003944c	add	x0, sp, #0x8
0000000000039450	mov	w1, #-0x1
0000000000039454	bl	__ZNK5ccSet7NextMemEi
0000000000039458	mov	x1, x0
000000000003945c	ldr	x0, [x20, #0x490]
0000000000039460	bl	__ZNK5ccAdj19GetAtomsInAtomsFragEi
0000000000039464	mov	x1, x0
0000000000039468	mov	x0, x19
000000000003946c	bl	__ZN5ccSetpLERKS_
0000000000039470	add	x0, sp, #0x8
0000000000039474	mov	x1, x19
0000000000039478	bl	__ZN5ccSetmIERKS_
000000000003947c	b	0x39440
0000000000039480	add	x0, sp, #0x8
0000000000039484	bl	__ZN5ccSetD1Ev
0000000000039488	ldp	x29, x30, [sp, #0x80]
000000000003948c	ldp	x20, x19, [sp, #0x70]
0000000000039490	ldp	x22, x21, [sp, #0x60]
0000000000039494	add	sp, sp, #0x90
0000000000039498	ret
000000000003949c	mov	x20, x0
00000000000394a0	b	0x394b0
00000000000394a4	mov	x20, x0
00000000000394a8	add	x0, sp, #0x8
00000000000394ac	bl	__ZN5ccSetD1Ev
00000000000394b0	mov	x0, x19
00000000000394b4	bl	__ZN5ccSetD1Ev
00000000000394b8	mov	x0, x20
00000000000394bc	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `AaMapper_Impl::BestPacketType::operator=(AaMapper_Impl::BestPacketType const&)`

- **符号原名**：`__ZN13AaMapper_Impl14BestPacketTypeaSERKS0_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：44 行

```asm
0000000000036e48	stp	x24, x23, [sp, #-0x40]!
0000000000036e4c	stp	x22, x21, [sp, #0x10]
0000000000036e50	stp	x20, x19, [sp, #0x20]
0000000000036e54	stp	x29, x30, [sp, #0x30]
0000000000036e58	add	x29, sp, #0x30
0000000000036e5c	mov	x20, x1
0000000000036e60	mov	x19, x0
0000000000036e64	add	x1, x1, #0x8
0000000000036e68	add	x0, x0, #0x8
0000000000036e6c	bl	__ZN15ccAAMapper_PathaSERKS_
0000000000036e70	add	x21, x19, #0x108
0000000000036e74	mov	x0, x21
0000000000036e78	bl	__Z13DeleteAndNullI10PathRatingEvRPT_
0000000000036e7c	ldr	x23, [x20, #0x108]
0000000000036e80	cbz	x23, 0x36e9c
0000000000036e84	mov	w0, #0xc0
0000000000036e88	bl	0x889298 ; symbol stub for: __Znwm
0000000000036e8c	mov	x22, x0
0000000000036e90	mov	x1, x23
0000000000036e94	bl	__ZN10PathRatingC2ERKS_
0000000000036e98	str	x22, [x21]
0000000000036e9c	ldr	x0, [x19]
0000000000036ea0	cbz	x0, 0x36eb0
0000000000036ea4	ldr	x8, [x0]
0000000000036ea8	ldr	x8, [x8, #0x10]
0000000000036eac	blr	x8
0000000000036eb0	str	xzr, [x19]
0000000000036eb4	ldr	x0, [x20]
0000000000036eb8	cbz	x0, 0x36ecc
0000000000036ebc	ldr	x8, [x0]
0000000000036ec0	ldr	x8, [x8]
0000000000036ec4	blr	x8
0000000000036ec8	str	x0, [x19]
0000000000036ecc	mov	x0, x19
0000000000036ed0	ldp	x29, x30, [sp, #0x30]
0000000000036ed4	ldp	x20, x19, [sp, #0x20]
0000000000036ed8	ldp	x22, x21, [sp, #0x10]
0000000000036edc	ldp	x24, x23, [sp], #0x40
0000000000036ee0	ret
0000000000036ee4	mov	x19, x0
0000000000036ee8	mov	x0, x22
0000000000036eec	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000036ef0	mov	x0, x19
0000000000036ef4	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `AaMapper_Impl::ccHagadone::CandidatesToPursue::~CandidatesToPursue()`

- **符号原名**：`__ZN13AaMapper_Impl10ccHagadone18CandidatesToPursueD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：43 行

```asm
000000000003db70	stp	x20, x19, [sp, #-0x20]!
000000000003db74	stp	x29, x30, [sp, #0x10]
000000000003db78	add	x29, sp, #0x10
000000000003db7c	mov	x19, x0
000000000003db80	ldr	x0, [x0]
000000000003db84	ldr	x8, [x19, #0x8]
000000000003db88	cmp	x0, x8
000000000003db8c	b.eq	0x3dc00
000000000003db90	ldur	x20, [x8, #-0x8]
000000000003db94	cbz	x20, 0x3dbf4
000000000003db98	ldr	x0, [x20, #0x100]
000000000003db9c	cbz	x0, 0x3dba8
000000000003dba0	str	x0, [x20, #0x108]
000000000003dba4	bl	0x889280 ; symbol stub for: __ZdlPv
000000000003dba8	ldr	x0, [x20, #0xe8]
000000000003dbac	cbz	x0, 0x3dbb8
000000000003dbb0	str	x0, [x20, #0xf0]
000000000003dbb4	bl	0x889280 ; symbol stub for: __ZdlPv
000000000003dbb8	ldr	x0, [x20, #0xd0]
000000000003dbbc	cbz	x0, 0x3dbc8
000000000003dbc0	str	x0, [x20, #0xd8]
000000000003dbc4	bl	0x889280 ; symbol stub for: __ZdlPv
000000000003dbc8	add	x0, x20, #0x78
000000000003dbcc	bl	__ZN5ccSetD1Ev
000000000003dbd0	add	x0, x20, #0x20
000000000003dbd4	bl	__ZN5ccSetD1Ev
000000000003dbd8	ldr	x0, [x20]
000000000003dbdc	cbz	x0, 0x3dbe8
000000000003dbe0	str	x0, [x20, #0x8]
000000000003dbe4	bl	0x889280 ; symbol stub for: __ZdlPv
000000000003dbe8	mov	x0, x20
000000000003dbec	bl	0x889280 ; symbol stub for: __ZdlPv
000000000003dbf0	ldp	x0, x8, [x19]
000000000003dbf4	sub	x8, x8, #0x8
000000000003dbf8	str	x8, [x19, #0x8]
000000000003dbfc	b	0x3db88
000000000003dc00	cbz	x0, 0x3dc0c
000000000003dc04	str	x0, [x19, #0x8]
000000000003dc08	bl	0x889280 ; symbol stub for: __ZdlPv
000000000003dc0c	mov	x0, x19
000000000003dc10	ldp	x29, x30, [sp, #0x10]
000000000003dc14	ldp	x20, x19, [sp], #0x20
000000000003dc18	ret
```

### `AaMapper_Impl::ccHagadone::Start()`

- **符号原名**：`__ZN13AaMapper_Impl10ccHagadone5StartEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：38 行

```asm
00000000000377a8	stp	x20, x19, [sp, #-0x20]!
00000000000377ac	stp	x29, x30, [sp, #0x10]
00000000000377b0	add	x29, sp, #0x10
00000000000377b4	mov	x19, x0
00000000000377b8	ldr	x8, [x0]
00000000000377bc	ldrb	w9, [x0, #0x68]
00000000000377c0	tbnz	w9, #0x4, 0x377d8
00000000000377c4	add	x9, x8, #0x280
00000000000377c8	str	x9, [x8, #0x4c0]
00000000000377cc	add	x9, x8, #0x298
00000000000377d0	add	x10, x8, #0x4d0
00000000000377d4	b	0x377e8
00000000000377d8	add	x9, x8, #0x2b0
00000000000377dc	str	x9, [x8, #0x4c0]
00000000000377e0	add	x9, x8, #0x2c8
00000000000377e4	add	x10, x8, #0x508
00000000000377e8	str	x9, [x8, #0x4c8]
00000000000377ec	str	x10, [x8, #0x540]
00000000000377f0	mov	x0, x19
00000000000377f4	bl	__ZN13AaMapper_Impl10ccHagadone25BuildMatchPotentialsArrayEv
00000000000377f8	mov	x20, x0
00000000000377fc	add	x0, x19, #0x70
0000000000037800	bl	__ZN15ccAAMapper_Path5EmptyEv
0000000000037804	ldr	x0, [x19, #0x170]
0000000000037808	bl	__ZN13AaMapper_Impl14BestPacketType4InitEv
000000000003780c	ldr	x8, [x19]
0000000000037810	ldp	x9, x8, [x8, #0x50]
0000000000037814	cmp	x9, x8
0000000000037818	b.eq	0x37830
000000000003781c	mov	x0, x19
0000000000037820	bl	__ZN13AaMapper_Impl10ccHagadone19InitBestToKnownPathEv
0000000000037824	mov	x0, x19
0000000000037828	mov	x1, #0x0
000000000003782c	bl	__ZN13AaMapper_Impl10ccHagadone14InitPathToBestEPK5ccSet
0000000000037830	mov	x0, x20
0000000000037834	ldp	x29, x30, [sp, #0x10]
0000000000037838	ldp	x20, x19, [sp], #0x20
000000000003783c	ret
```

### `AaMapper_Impl::TranslateMaps()`

- **符号原名**：`__ZN13AaMapper_Impl13TranslateMapsEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：36 行

```asm
0000000000035280	sub	sp, sp, #0x40
0000000000035284	stp	x20, x19, [sp, #0x20]
0000000000035288	stp	x29, x30, [sp, #0x30]
000000000003528c	add	x29, sp, #0x30
0000000000035290	mov	x19, x0
0000000000035294	stp	xzr, xzr, [sp, #0x8]
0000000000035298	str	xzr, [sp, #0x18]
000000000003529c	add	x1, x0, #0x328
00000000000352a0	add	x2, sp, #0x8
00000000000352a4	bl	__ZNK14PerceptionData23ConvertPathToGestaltMapERK15ccAAMapper_PathRNSt3__16vectorI12ccSimplePairNS3_9allocatorIS5_EEEE
00000000000352a8	add	x2, x19, #0x458
00000000000352ac	add	x1, sp, #0x8
00000000000352b0	mov	x0, x19
00000000000352b4	bl	__ZNK14PerceptionData26ConvertPathToRxnGestaltMapERKNSt3__16vectorI12ccSimplePairNS0_9allocatorIS2_EEEERNS1_I16ccSimpleAtomPairNS3_IS8_EEEE
00000000000352b8	ldrh	w8, [x19, #0x4b0]
00000000000352bc	tst	w8, #0x1c0
00000000000352c0	b.eq	0x352cc
00000000000352c4	mov	x0, x19
00000000000352c8	bl	__ZN13AaMapper_Impl27ExtendMapToAdjacentIsotopesEv
00000000000352cc	mov	w8, #0x1
00000000000352d0	strb	w8, [x19, #0x44e]
00000000000352d4	ldr	x0, [sp, #0x8]
00000000000352d8	cbz	x0, 0x352e4
00000000000352dc	str	x0, [sp, #0x10]
00000000000352e0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000352e4	ldp	x29, x30, [sp, #0x30]
00000000000352e8	ldp	x20, x19, [sp, #0x20]
00000000000352ec	add	sp, sp, #0x40
00000000000352f0	ret
00000000000352f4	mov	x19, x0
00000000000352f8	ldr	x0, [sp, #0x8]
00000000000352fc	cbz	x0, 0x35308
0000000000035300	str	x0, [sp, #0x10]
0000000000035304	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000035308	mov	x0, x19
000000000003530c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `AaMapper_Impl::ccHagadone::HagState::HagState(AaMapper_Impl::ccHagadone const*)`

- **符号原名**：`__ZN13AaMapper_Impl10ccHagadone8HagStateC2EPKS0_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：36 行

```asm
000000000003d398	stp	x22, x21, [sp, #-0x30]!
000000000003d39c	stp	x20, x19, [sp, #0x10]
000000000003d3a0	stp	x29, x30, [sp, #0x20]
000000000003d3a4	add	x29, sp, #0x20
000000000003d3a8	mov	x21, x1
000000000003d3ac	mov	x19, x0
000000000003d3b0	stp	xzr, xzr, [x0]
000000000003d3b4	str	xzr, [x0, #0x10]
000000000003d3b8	add	x20, x0, #0x18
000000000003d3bc	add	x1, x1, #0x70
000000000003d3c0	mov	x0, x20
000000000003d3c4	bl	__ZN15ccAAMapper_Path16PathFreezeStructC2ERKS_
000000000003d3c8	add	x8, x21, #0x48
000000000003d3cc	cmp	x8, x19
000000000003d3d0	b.eq	0x3d3e8
000000000003d3d4	ldp	x1, x2, [x21, #0x48]
000000000003d3d8	sub	x8, x2, x1
000000000003d3dc	asr	x3, x8, #4
000000000003d3e0	mov	x0, x19
000000000003d3e4	bl	__ZNSt3__16vectorIN13AaMapper_Impl10ccHagadone9CandidateENS_9allocatorIS3_EEE18__assign_with_sizeB8ue170006IPS3_S8_EEvT_T0_l
000000000003d3e8	mov	x0, x19
000000000003d3ec	ldp	x29, x30, [sp, #0x20]
000000000003d3f0	ldp	x20, x19, [sp, #0x10]
000000000003d3f4	ldp	x22, x21, [sp], #0x30
000000000003d3f8	ret
000000000003d3fc	mov	x21, x0
000000000003d400	mov	x0, x20
000000000003d404	bl	__ZN15ccAAMapper_Path16PathFreezeStructD1Ev
000000000003d408	b	0x3d410
000000000003d40c	mov	x21, x0
000000000003d410	ldr	x0, [x19]
000000000003d414	cbz	x0, 0x3d420
000000000003d418	str	x0, [x19, #0x8]
000000000003d41c	bl	0x889280 ; symbol stub for: __ZdlPv
000000000003d420	mov	x0, x21
000000000003d424	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `AaMapper_Impl::ccHagadone::Candidate* std::__1::__floyd_sift_down[abi:ue170006]<std::__1::_ClassicAlgPolicy, AtomRankCompare&, AaMapper_Impl::ccHagadone::Candidate*>(AaMapper_Impl::ccHagadone::Candidate*, AtomRankCompare&, std::__1::iterator_traits<AaMapper_Impl::ccHagadone::Candidate*>::difference_type)`

- **符号原名**：`__ZNSt3__117__floyd_sift_downB8ue170006INS_17_ClassicAlgPolicyER15AtomRankComparePN13AaMapper_Impl10ccHagadone9CandidateEEET1_S8_OT0_NS_15iterator_traitsIS8_E15difference_typeE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：36 行

```asm
0000000000044e6c	mov	x11, #0x0
0000000000044e70	sub	x8, x2, #0x2
0000000000044e74	sub	x9, x2, #0x1
0000000000044e78	cmp	x8, #0x0
0000000000044e7c	csel	x8, x9, x8, lt
0000000000044e80	asr	x9, x8, #1
0000000000044e84	add	x8, x11, #0x1
0000000000044e88	add	x8, x0, x8, lsl #4
0000000000044e8c	lsl	x12, x11, #1
0000000000044e90	mov	w10, #0x1
0000000000044e94	bfi	x10, x11, #1, #63
0000000000044e98	add	x11, x12, #0x2
0000000000044e9c	cmp	x11, x2
0000000000044ea0	b.ge	0x44edc
0000000000044ea4	ldr	x12, [x1]
0000000000044ea8	ldpsw	x13, x14, [x8]
0000000000044eac	ldr	x15, [x12, #0x60]
0000000000044eb0	ldrsw	x12, [x12, #0x44]
0000000000044eb4	smaddl	x13, w12, w13, x14
0000000000044eb8	ldrb	w13, [x15, x13]
0000000000044ebc	mov	x14, x8
0000000000044ec0	ldrsw	x16, [x14, #0x10]!
0000000000044ec4	ldrsw	x17, [x8, #0x14]
0000000000044ec8	smaddl	x12, w16, w12, x17
0000000000044ecc	ldrb	w12, [x15, x12]
0000000000044ed0	cmp	w13, w12
0000000000044ed4	csel	x8, x14, x8, lo
0000000000044ed8	csel	x10, x11, x10, lo
0000000000044edc	ldr	q0, [x8]
0000000000044ee0	str	q0, [x0]
0000000000044ee4	mov	x0, x8
0000000000044ee8	mov	x11, x10
0000000000044eec	cmp	x10, x9
0000000000044ef0	b.le	0x44e84
0000000000044ef4	mov	x0, x8
0000000000044ef8	ret
```

### `AaMapper_Impl::~AaMapper_Impl()`

- **符号原名**：`__ZN13AaMapper_ImplD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：33 行

```asm
0000000000034870	stp	x20, x19, [sp, #-0x20]!
0000000000034874	stp	x29, x30, [sp, #0x10]
0000000000034878	add	x29, sp, #0x10
000000000003487c	mov	x19, x0
0000000000034880	add	x0, x0, #0x4b8
0000000000034884	bl	__Z13DeleteAndNullIN13AaMapper_Impl10ccHagadoneEEvRPT_
0000000000034888	ldrb	w8, [x19, #0x480]
000000000003488c	cbz	w8, 0x348a8
0000000000034890	ldr	x0, [x19, #0x478]
0000000000034894	cbz	x0, 0x348a4
0000000000034898	ldr	x8, [x0]
000000000003489c	ldr	x8, [x8, #0x8]
00000000000348a0	blr	x8
00000000000348a4	str	xzr, [x19, #0x478]
00000000000348a8	add	x0, x19, #0x470
00000000000348ac	bl	__Z13DeleteAndNullINSt3__16vectorI16ccSimpleBondPairNS0_9allocatorIS2_EEEEEvRPT_
00000000000348b0	add	x0, x19, #0x508
00000000000348b4	bl	__ZN10ccSetArrayD1Ev
00000000000348b8	add	x0, x19, #0x4d0
00000000000348bc	bl	__ZN10ccSetArrayD1Ev
00000000000348c0	ldr	x0, [x19, #0x458]
00000000000348c4	cbz	x0, 0x348d0
00000000000348c8	str	x0, [x19, #0x460]
00000000000348cc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000000348d0	add	x0, x19, #0x430
00000000000348d4	ldr	x1, [x19, #0x438]
00000000000348d8	bl	__ZNSt3__16__treeINS_6vectorIiNS_9allocatorIiEEEENS_4lessIS4_EENS2_IS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
00000000000348dc	add	x0, x19, #0x320
00000000000348e0	bl	__ZN13AaMapper_Impl14BestPacketTypeD2Ev
00000000000348e4	mov	x0, x19
00000000000348e8	ldp	x29, x30, [sp, #0x10]
00000000000348ec	ldp	x20, x19, [sp], #0x20
00000000000348f0	b	__ZN14PerceptionDataD2Ev
```

### `AaMapper_Impl::ccHagadone::~ccHagadone()`

- **符号原名**：`__ZN13AaMapper_Impl10ccHagadoneD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：33 行

```asm
0000000000037720	stp	x20, x19, [sp, #-0x20]!
0000000000037724	stp	x29, x30, [sp, #0x10]
0000000000037728	add	x29, sp, #0x10
000000000003772c	mov	x19, x0
0000000000037730	ldr	x0, [x0, #0x60]
0000000000037734	cbz	x0, 0x3773c
0000000000037738	bl	0x889274 ; symbol stub for: __ZdaPv
000000000003773c	add	x0, x19, #0x178
0000000000037740	bl	__ZN5ccSetD1Ev
0000000000037744	add	x0, x19, #0x118
0000000000037748	bl	__ZN5ccSetD1Ev
000000000003774c	add	x0, x19, #0xc0
0000000000037750	bl	__ZN5ccSetD1Ev
0000000000037754	ldr	x0, [x19, #0xa8]
0000000000037758	cbz	x0, 0x37764
000000000003775c	str	x0, [x19, #0xb0]
0000000000037760	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000037764	ldr	x0, [x19, #0x90]
0000000000037768	cbz	x0, 0x37774
000000000003776c	str	x0, [x19, #0x98]
0000000000037770	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000037774	ldr	x0, [x19, #0x78]
0000000000037778	cbz	x0, 0x37784
000000000003777c	str	x0, [x19, #0x80]
0000000000037780	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000037784	ldr	x0, [x19, #0x48]
0000000000037788	cbz	x0, 0x37794
000000000003778c	str	x0, [x19, #0x50]
0000000000037790	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000037794	mov	x0, x19
0000000000037798	ldp	x29, x30, [sp, #0x10]
000000000003779c	ldp	x20, x19, [sp], #0x20
00000000000377a0	ret
```

### `AaMapper_Impl::BestPacketType::~BestPacketType()`

- **符号原名**：`__ZN13AaMapper_Impl14BestPacketTypeD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：32 行

```asm
000000000003cff8	stp	x20, x19, [sp, #-0x20]!
000000000003cffc	stp	x29, x30, [sp, #0x10]
000000000003d000	add	x29, sp, #0x10
000000000003d004	mov	x19, x0
000000000003d008	ldr	x0, [x0]
000000000003d00c	cbz	x0, 0x3d01c
000000000003d010	ldr	x8, [x0]
000000000003d014	ldr	x8, [x8, #0x10]
000000000003d018	blr	x8
000000000003d01c	str	xzr, [x19]
000000000003d020	add	x0, x19, #0x108
000000000003d024	bl	__Z13DeleteAndNullI10PathRatingEvRPT_
000000000003d028	add	x0, x19, #0xb0
000000000003d02c	bl	__ZN5ccSetD1Ev
000000000003d030	add	x0, x19, #0x58
000000000003d034	bl	__ZN5ccSetD1Ev
000000000003d038	ldr	x0, [x19, #0x40]
000000000003d03c	cbz	x0, 0x3d048
000000000003d040	str	x0, [x19, #0x48]
000000000003d044	bl	0x889280 ; symbol stub for: __ZdlPv
000000000003d048	ldr	x0, [x19, #0x28]
000000000003d04c	cbz	x0, 0x3d058
000000000003d050	str	x0, [x19, #0x30]
000000000003d054	bl	0x889280 ; symbol stub for: __ZdlPv
000000000003d058	ldr	x0, [x19, #0x10]
000000000003d05c	cbz	x0, 0x3d068
000000000003d060	str	x0, [x19, #0x18]
000000000003d064	bl	0x889280 ; symbol stub for: __ZdlPv
000000000003d068	mov	x0, x19
000000000003d06c	ldp	x29, x30, [sp, #0x10]
000000000003d070	ldp	x20, x19, [sp], #0x20
000000000003d074	ret
```

### `AaMapper_Impl::UpdateReactionWithFoundMap(ccReaction&) const`

- **符号原名**：`__ZNK13AaMapper_Impl26UpdateReactionWithFoundMapER10ccReaction`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：29 行

```asm
0000000000033cf4	stp	x22, x21, [sp, #-0x30]!
0000000000033cf8	stp	x20, x19, [sp, #0x10]
0000000000033cfc	stp	x29, x30, [sp, #0x20]
0000000000033d00	add	x29, sp, #0x20
0000000000033d04	mov	x19, x1
0000000000033d08	mov	x20, x0
0000000000033d0c	ldrb	w8, [x0, #0x44e]
0000000000033d10	cbnz	w8, 0x33d2c
0000000000033d14	mov	x0, x20
0000000000033d18	bl	__ZN13AaMapper_Impl13TranslateMapsEv
0000000000033d1c	ldrb	w8, [x20, #0x44e]
0000000000033d20	cbnz	w8, 0x33d2c
0000000000033d24	mov	x0, x20
0000000000033d28	bl	__ZN13AaMapper_Impl13TranslateMapsEv
0000000000033d2c	ldr	x21, [x20, #0x458]
0000000000033d30	ldr	x8, [x20, #0x460]
0000000000033d34	cmp	x21, x8
0000000000033d38	b.eq	0x33d58
0000000000033d3c	add	x2, x21, #0x10
0000000000033d40	mov	x0, x19
0000000000033d44	mov	x1, x21
0000000000033d48	bl	__ZN10ccReaction14AddAtomMappingERK15ccComponentAtomS2_
0000000000033d4c	ldr	x8, [x20, #0x460]
0000000000033d50	add	x21, x21, #0x20
0000000000033d54	b	0x33d34
0000000000033d58	ldp	x29, x30, [sp, #0x20]
0000000000033d5c	ldp	x20, x19, [sp, #0x10]
0000000000033d60	ldp	x22, x21, [sp], #0x30
0000000000033d64	ret
```

### `AaMapper_Impl::BestPacketType::BestPacketType(AaMapper_Impl::BestPacketType const&)`

- **符号原名**：`__ZN13AaMapper_Impl14BestPacketTypeC2ERKS0_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：29 行

```asm
000000000003d2b8	stp	x22, x21, [sp, #-0x30]!
000000000003d2bc	stp	x20, x19, [sp, #0x10]
000000000003d2c0	stp	x29, x30, [sp, #0x20]
000000000003d2c4	add	x29, sp, #0x20
000000000003d2c8	mov	x21, x1
000000000003d2cc	mov	x20, x0
000000000003d2d0	str	xzr, [x0]
000000000003d2d4	add	x19, x0, #0x8
000000000003d2d8	mov	x0, x19
000000000003d2dc	mov	w1, #0x0
000000000003d2e0	mov	w2, #0x0
000000000003d2e4	mov	w3, #0x0
000000000003d2e8	bl	__ZN15ccAAMapper_PathC2Eiii
000000000003d2ec	str	xzr, [x20, #0x108]
000000000003d2f0	mov	x0, x20
000000000003d2f4	bl	__ZN13AaMapper_Impl14BestPacketType4InitEv
000000000003d2f8	mov	x0, x20
000000000003d2fc	mov	x1, x21
000000000003d300	bl	__ZN13AaMapper_Impl14BestPacketTypeaSERKS0_
000000000003d304	mov	x0, x20
000000000003d308	ldp	x29, x30, [sp, #0x20]
000000000003d30c	ldp	x20, x19, [sp, #0x10]
000000000003d310	ldp	x22, x21, [sp], #0x30
000000000003d314	ret
000000000003d318	mov	x20, x0
000000000003d31c	mov	x0, x19
000000000003d320	bl	__ZN15ccAAMapper_PathD1Ev
000000000003d324	mov	x0, x20
000000000003d328	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `AaMapper_Impl::BestPacketType::GetPathRating(PerceptionData const&)`

- **符号原名**：`__ZN13AaMapper_Impl14BestPacketType13GetPathRatingERK14PerceptionData`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：27 行

```asm
000000000003c744	stp	x22, x21, [sp, #-0x30]!
000000000003c748	stp	x20, x19, [sp, #0x10]
000000000003c74c	stp	x29, x30, [sp, #0x20]
000000000003c750	add	x29, sp, #0x20
000000000003c754	mov	x19, x0
000000000003c758	ldr	x0, [x0, #0x108]
000000000003c75c	cbnz	x0, 0x3c78c
000000000003c760	mov	x20, x1
000000000003c764	mov	w0, #0xc0
000000000003c768	bl	0x889298 ; symbol stub for: __Znwm
000000000003c76c	mov	x21, x0
000000000003c770	add	x1, x19, #0x8
000000000003c774	mov	x2, x20
000000000003c778	bl	__ZN10PathRatingC2ERK15ccAAMapper_PathRK14PerceptionData
000000000003c77c	str	x21, [x19, #0x108]
000000000003c780	mov	x0, x21
000000000003c784	bl	__ZN10PathRating12PreservePathEv
000000000003c788	ldr	x0, [x19, #0x108]
000000000003c78c	ldp	x29, x30, [sp, #0x20]
000000000003c790	ldp	x20, x19, [sp, #0x10]
000000000003c794	ldp	x22, x21, [sp], #0x30
000000000003c798	ret
000000000003c79c	mov	x19, x0
000000000003c7a0	mov	x0, x21
000000000003c7a4	bl	0x889280 ; symbol stub for: __ZdlPv
000000000003c7a8	mov	x0, x19
000000000003c7ac	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `AaMapper_Impl::DenserSediment::DenserSediment(AaMapper_Impl*, int, int)`

- **符号原名**：`__ZN13AaMapper_Impl14DenserSedimentC2EPS_ii`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：27 行

```asm
000000000003d32c	stp	x22, x21, [sp, #-0x30]!
000000000003d330	stp	x20, x19, [sp, #0x10]
000000000003d334	stp	x29, x30, [sp, #0x20]
000000000003d338	add	x29, sp, #0x20
000000000003d33c	mov	x21, x3
000000000003d340	mov	x20, x1
000000000003d344	mov	x19, x0
000000000003d348	sxtw	x1, w21
000000000003d34c	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEEC2Em
000000000003d350	add	x0, x0, #0x18
000000000003d354	mov	x1, x21
000000000003d358	bl	__ZN5ccSetC1Ei
000000000003d35c	stp	x20, x20, [x19, #0x70]
000000000003d360	ldr	x8, [x20, #0x4b8]
000000000003d364	str	x8, [x19, #0x80]
000000000003d368	mov	x0, x19
000000000003d36c	ldp	x29, x30, [sp, #0x20]
000000000003d370	ldp	x20, x19, [sp, #0x10]
000000000003d374	ldp	x22, x21, [sp], #0x30
000000000003d378	ret
000000000003d37c	mov	x20, x0
000000000003d380	ldr	x0, [x19]
000000000003d384	cbz	x0, 0x3d390
000000000003d388	str	x0, [x19, #0x8]
000000000003d38c	bl	0x889280 ; symbol stub for: __ZdlPv
000000000003d390	mov	x0, x20
000000000003d394	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

