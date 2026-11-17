# 类反汇编规范：`AbasQuery`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：62

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `AbasQuery::AbasQuery(ccMolecule const&, ccReaction const*, bool, ccSearchOptions const&, bool, bool, EnhancedStereoData&, std::__1::vector<int, std::__1::allocator<int>> const&, ccSet const&, csTimeout_Base*, Target_Common*, unsigned short)` | 7 | Medium |
| `AbasQuery::PrepStereoTet(ccSet const&)` | 126 | Complex |
| `AbasQuery::PrepStereoDB(ccSet const&)` | 167 | Complex |
| `AbasQuery::FindSimpleAtoms(bool, bool)` | 80 | Complex |
| `AbasQuery::ConstructPath(ccSearchOptions const&, bool, bool, ccSet const&)` | 1337 | Complex |
| `AbasQuery::GetSymmetry() const` | 144 | Complex |
| `AbasQuery::ConstructPath_AddAtom(int, ccSet const&)` | 50 | Complex |
| `AbasQuery::PickOriginAtomInFragment(FragmentDescription const&, ccSet const&)` | 74 | Complex |
| `AbasQuery::AddStereoCheckpoint(int, ccSet const&, ccSet&, ccSet&, ccSet const&, bool, bool)` | 511 | Complex |
| `AbasQuery::MassageCheckpoints()` | 77 | Complex |
| `AbasQuery::PrepNewT(bool, bool)` | 73 | Complex |
| `AbasQuery::Get_Q_To_T_AtomMap(AbasHitMap::Map&) const` | 39 | Complex |
| `AbasQuery::Get_Q_To_T_BondMap(AbasHitMap::Map&) const` | 41 | Complex |
| `AbasQuery::qToTa(int, int, int) const` | 17 | Medium |
| `AbasQuery::SetUpNewFragmentState(bool, std::__1::map<ccSet, double, std::__1::less<ccSet>, std::__1::allocator<std::__1::pair<ccSet const, double>>> const&)` | 121 | Complex |
| `AbasQuery::AtomMatch(int, int) const` | 931 | Complex |
| `AbasQuery::TreatCheckpoint()` | 51 | Complex |
| `AbasQuery::PareStartingTAtoms(int, ccSet&, std::__1::vector<int, std::__1::allocator<int>> const&)` | 229 | Complex |
| `AbasQuery::DecrementPath(int, bool&, int&, std::__1::vector<int, std::__1::allocator<int>>&)` | 123 | Complex |
| `AbasQuery::IncrementPath(int, int)` | 63 | Complex |
| `AbasQuery::VerifyFragHit_OneFrag()` | 23 | Medium |
| `AbasQuery::CheckTautomericRegions()` | 610 | Complex |
| `AbasQuery::PreventExcessiveMappingToRs() const` | 177 | Complex |
| `AbasQuery::CheckIgnoredHydrogensAreNonIsotopic() const` | 345 | Complex |
| `AbasQuery::GetComponentNum_T() const` | 12 | Medium |
| `AbasQuery::RxnCtrAtomsSound(ccSet const&, ccSet const&) const` | 53 | Complex |
| `AbasQuery::RxnCtrBondsSound(std::__1::vector<ccRxnCenterMark, std::__1::allocator<ccRxnCenterMark>> const&, std::__1::vector<ccRxnCenterMark, std::__1::allocator<ccRxnCenterMark>> const&) const` | 210 | Complex |
| `AbasQuery::DoesTargetAtomMatchQueryImplicitHydrogen(int) const` | 49 | Complex |
| `AbasQuery::HasDifferingConstraintsOrQueryAtom(int)` | 851 | Complex |
| `AbasQuery::DoesQueryAtomMatchImplicitHydrogen(int, bool, bool) const` | 55 | Complex |
| `AbasQuery::AtomsMatch(ccSet, ccSet) const` | 91 | Complex |
| `AbasQuery::tToQa_Frag(int) const` | 18 | Medium |
| `AbasQuery::qToTa_Frag(ccSet const&) const` | 53 | Complex |
| `AbasQuery::Check3dConstraints()` | 552 | Complex |
| `AbasQuery::qToTa_All(ccSet const&) const` | 52 | Complex |
| `AbasQuery::tet_matches(int)` | 1342 | Complex |
| `AbasQuery::sp2_matches(int)` | 273 | Complex |
| `AbasQuery::LinkNode_matches(int)` | 66 | Complex |
| `AbasQuery::Get_asDone_Q_Frag() const` | 31 | Medium |
| `AbasQuery::DoOneSp2Side(int, int, int, int, int, int&, int&, int&, int&, int&, int&) const` | 371 | Complex |
| `AbasQuery::LinkNode_ForgePath(int, int, int)` | 232 | Complex |
| `AbasQuery::FindLinkNodePath_T(AbasQuery::LinkNodePathInfo&)` | 217 | Complex |
| `AbasQuery::BondMatch(int, int) const` | 574 | Complex |
| `AbasQuery::qToTb(int, int, int) const` | 17 | Medium |
| `AbasQuery::tToQb_Frag(int) const` | 18 | Medium |
| `AbasQuery::AtomMatch_Type(int, int, int, int) const` | 259 | Complex |
| `AbasQuery::FlexMatch_AtomList(ccSet const&, int, int) const` | 47 | Complex |
| `AbasQuery::FlexMatch(ccSet const&, int)` | 24 | Medium |
| `AbasQuery::AbasQuery(ccMolecule const&, ccReaction const*, bool, ccSearchOptions const&, bool, bool, EnhancedStereoData&, std::__1::vector<int, std::__1::allocator<int>> const&, ccSet const&, csTimeout_Base*, Target_Common*, unsigned short)` | 1668 | Complex |
| `AbasQuery::MakeQHRanges(ccSearchOptions const&)` | 134 | Complex |
| `AbasQuery::~AbasQuery()` | 197 | Complex |
| `AbasQuery::~AbasQuery()` | 1 | Trivial/Inline |
| `AbasQuery::~AbasQuery()` | 5 | Medium |
| `AbasQuery::IsCurrentFragmentEmpty() const` | 34 | Complex |
| `AbasQuery::HasStoichiometry() const` | 8 | Medium |
| `AbasQuery::ReactantAtoms() const` | 1 | Trivial/Inline |
| `AbasQuery::ProductAtoms() const` | 1 | Trivial/Inline |
| `AbasQuery::RxnCtrAtomsOverall() const` | 7 | Medium |
| `AbasQuery::RxnCtrBondsOverall() const` | 7 | Medium |
| `AbasQuery::LinkNodePathInfo::LinkNodePathInfo()` | 22 | Medium |
| `AbasQuery::CheckpointInfo* std::__1::__partition_with_equals_on_left[abi:ue170006]<std::__1::_ClassicAlgPolicy, AbasQuery::CheckpointInfo*, std::__1::__less<void, void>&>(AbasQuery::CheckpointInfo*, AbasQuery::CheckpointInfo*, std::__1::__less<void, void>&)` | 57 | Complex |
| `AbasQuery::CheckpointInfo* std::__1::__partial_sort_impl[abi:ue170006]<std::__1::_ClassicAlgPolicy, std::__1::__less<void, void>&, AbasQuery::CheckpointInfo*, AbasQuery::CheckpointInfo*>(AbasQuery::CheckpointInfo*, AbasQuery::CheckpointInfo*, AbasQuery::CheckpointInfo*, std::__1::__less<void, void>&)` | 133 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `AbasQuery::AbasQuery(ccMolecule const&, ccReaction const*, bool, ccSearchOptions const&, bool, bool, EnhancedStereoData&, std::__1::vector<int, std::__1::allocator<int>> const&, ccSet const&, csTimeout_Base*, Target_Common*, unsigned short)`

- **符号原名**：`__ZN9AbasQueryC2ERK10ccMoleculePK10ccReactionbRK15ccSearchOptionsbbR18EnhancedStereoDataRKNSt3__16vectorIiNSB_9allocatorIiEEEERK5ccSetP14csTimeout_BaseP13Target_Commont`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：1668 行

```asm
0000000000603c9c	stp	x28, x27, [sp, #-0x60]!
0000000000603ca0	stp	x26, x25, [sp, #0x10]
0000000000603ca4	stp	x24, x23, [sp, #0x20]
0000000000603ca8	stp	x22, x21, [sp, #0x30]
0000000000603cac	stp	x20, x19, [sp, #0x40]
0000000000603cb0	stp	x29, x30, [sp, #0x50]
0000000000603cb4	add	x29, sp, #0x50
0000000000603cb8	sub	sp, sp, #0x280
0000000000603cbc	mov	x25, x7
0000000000603cc0	mov	x23, x6
0000000000603cc4	mov	x24, x5
0000000000603cc8	str	x4, [sp, #0x168]
0000000000603ccc	str	w3, [sp, #0x160]
0000000000603cd0	mov	x26, x2
0000000000603cd4	mov	x28, x1
0000000000603cd8	mov	x19, x0
0000000000603cdc	bl	__ZN11ccMolSourceC2Ev
0000000000603ce0	adrp	x8, 970 ; 0x9cd000
0000000000603ce4	add	x8, x8, #0x8b0
0000000000603ce8	str	x8, [x0]
0000000000603cec	add	x27, x0, #0x4b0
0000000000603cf0	mov	x0, x27
0000000000603cf4	mov	w1, #-0x1
0000000000603cf8	bl	__ZN5ccSetC1Ei
0000000000603cfc	add	x0, x19, #0x508
0000000000603d00	str	x0, [sp, #0xa0]
0000000000603d04	mov	w1, #-0x1
0000000000603d08	bl	__ZN5ccSetC1Ei
0000000000603d0c	ldr	x8, [x28]
0000000000603d10	ldr	x8, [x8, #0x130]
0000000000603d14	mov	x0, x28
0000000000603d18	blr	x8
0000000000603d1c	mov	x1, x0
0000000000603d20	add	x0, x19, #0x560
0000000000603d24	str	x0, [sp, #0x118]
0000000000603d28	bl	__ZN5ccSetC1Ei
0000000000603d2c	ldr	x8, [x28]
0000000000603d30	ldr	x8, [x8, #0x130]
0000000000603d34	mov	x0, x28
0000000000603d38	blr	x8
0000000000603d3c	mov	x1, x0
0000000000603d40	add	x0, x19, #0x5b8
0000000000603d44	str	x0, [sp, #0x110]
0000000000603d48	bl	__ZN5ccSetC1Ei
0000000000603d4c	ldr	x8, [x28]
0000000000603d50	ldr	x8, [x8, #0x138]
0000000000603d54	mov	x0, x28
0000000000603d58	blr	x8
0000000000603d5c	mov	x1, x0
0000000000603d60	add	x0, x19, #0x610
0000000000603d64	str	x0, [sp, #0x150]
0000000000603d68	bl	__ZN5ccSetC1Ei
0000000000603d6c	add	x0, x19, #0x668
0000000000603d70	str	x0, [sp, #0xa8]
0000000000603d74	mov	w1, #-0x1
0000000000603d78	bl	__ZN5ccSetC1Ei
0000000000603d7c	add	x0, x19, #0x6c0
0000000000603d80	str	x0, [sp, #0x98]
0000000000603d84	mov	w1, #-0x1
0000000000603d88	bl	__ZN5ccSetC1Ei
0000000000603d8c	add	x0, x19, #0x718
0000000000603d90	str	x0, [sp, #0x128]
0000000000603d94	mov	w1, #-0x1
0000000000603d98	bl	__ZN5ccSetC1Ei
0000000000603d9c	add	x9, x19, #0x770
0000000000603da0	add	x8, x19, #0x788
0000000000603da4	stp	x8, x9, [sp, #0xe8]
0000000000603da8	movi.2d	v0, #0000000000000000
0000000000603dac	str	q0, [x19, #0x790]
0000000000603db0	str	q0, [x19, #0x780]
0000000000603db4	str	q0, [x19, #0x770]
0000000000603db8	ldr	x8, [x28]
0000000000603dbc	ldr	x8, [x8, #0x138]
0000000000603dc0	mov	x0, x28
0000000000603dc4	blr	x8
0000000000603dc8	mov	x1, x0
0000000000603dcc	add	x0, x19, #0x7a0
0000000000603dd0	str	x0, [sp, #0x80]
0000000000603dd4	bl	__ZN5ccSetC1Ei
0000000000603dd8	add	x0, x19, #0x7f8
0000000000603ddc	str	x0, [sp, #0xc0]
0000000000603de0	mov	w1, #-0x1
0000000000603de4	bl	__ZN5ccSetC1Ei
0000000000603de8	ldrh	w8, [x29, #0x30]
0000000000603dec	add	x10, x19, #0x850
0000000000603df0	add	x9, x19, #0x868
0000000000603df4	stp	x9, x10, [sp, #0x130]
0000000000603df8	add	x9, x19, #0x880
0000000000603dfc	str	x9, [sp, #0x90]
0000000000603e00	movi.2d	v0, #0000000000000000
0000000000603e04	str	q0, [x19, #0x8d0]
0000000000603e08	str	q0, [x19, #0x8c0]
0000000000603e0c	str	q0, [x19, #0x8b0]
0000000000603e10	str	q0, [x19, #0x8a0]
0000000000603e14	str	q0, [x19, #0x890]
0000000000603e18	str	q0, [x19, #0x880]
0000000000603e1c	str	q0, [x19, #0x870]
0000000000603e20	str	q0, [x19, #0x860]
0000000000603e24	str	q0, [x19, #0x850]
0000000000603e28	strh	w8, [x19, #0x8e0]
0000000000603e2c	str	xzr, [x19, #0x8f0]
0000000000603e30	ldr	x8, [x28]
0000000000603e34	ldr	x8, [x8, #0x130]
0000000000603e38	mov	x0, x28
0000000000603e3c	blr	x8
0000000000603e40	mov	x1, x0
0000000000603e44	add	x0, x19, #0x8f8
0000000000603e48	str	x0, [sp, #0x158]
0000000000603e4c	bl	__ZN5ccSetC1Ei
0000000000603e50	add	x0, x19, #0x950
0000000000603e54	str	x0, [sp, #0x148]
0000000000603e58	mov	w1, #-0x1
0000000000603e5c	bl	__ZN5ccSetC1Ei
0000000000603e60	ldr	x8, [x28]
0000000000603e64	ldr	x8, [x8, #0x130]
0000000000603e68	mov	x0, x28
0000000000603e6c	blr	x8
0000000000603e70	mov	x1, x0
0000000000603e74	add	x0, x19, #0x9a8
0000000000603e78	str	x0, [sp, #0xf8]
0000000000603e7c	bl	__ZN5ccSetC1Ei
0000000000603e80	add	x0, x19, #0xa00
0000000000603e84	str	x0, [sp, #0x108]
0000000000603e88	mov	w1, #-0x1
0000000000603e8c	bl	__ZN5ccSetC1Ei
0000000000603e90	add	x0, x19, #0xa60
0000000000603e94	str	x0, [sp, #0x78]
0000000000603e98	mov	w1, #-0x1
0000000000603e9c	bl	__ZN5ccSetC1Ei
0000000000603ea0	add	x0, x19, #0xab8
0000000000603ea4	str	x0, [sp, #0x70]
0000000000603ea8	mov	w1, #-0x1
0000000000603eac	bl	__ZN5ccSetC1Ei
0000000000603eb0	add	x0, x19, #0xb10
0000000000603eb4	str	x0, [sp, #0x68]
0000000000603eb8	mov	w1, #-0x1
0000000000603ebc	bl	__ZN5ccSetC1Ei
0000000000603ec0	add	x8, x19, #0xb68
0000000000603ec4	str	xzr, [x19, #0xb78]
0000000000603ec8	movi.2d	v0, #0000000000000000
0000000000603ecc	str	x8, [sp, #0x60]
0000000000603ed0	str	q0, [x8]
0000000000603ed4	adrp	x8, 869 ; 0x968000
0000000000603ed8	ldr	q0, [x8, #0xa10]
0000000000603edc	str	q0, [x19, #0xb80]
0000000000603ee0	add	x0, x19, #0xba0
0000000000603ee4	str	x0, [sp, #0x58]
0000000000603ee8	mov	w1, #-0x1
0000000000603eec	bl	__ZN5ccSetC1Ei
0000000000603ef0	add	x0, x19, #0xbf8
0000000000603ef4	str	x0, [sp, #0x50]
0000000000603ef8	mov	w1, #-0x1
0000000000603efc	bl	__ZN5ccSetC1Ei
0000000000603f00	add	x0, x19, #0xc50
0000000000603f04	str	x0, [sp, #0x48]
0000000000603f08	mov	w1, #-0x1
0000000000603f0c	bl	__ZN5ccSetC1Ei
0000000000603f10	add	x8, x19, #0xca8
0000000000603f14	movi.2d	v0, #0000000000000000
0000000000603f18	stp	q0, q0, [x8, #0x100]
0000000000603f1c	stp	q0, q0, [x8, #0xe0]
0000000000603f20	stp	q0, q0, [x8, #0xc0]
0000000000603f24	stp	q0, q0, [x8, #0xa0]
0000000000603f28	stp	q0, q0, [x8, #0x80]
0000000000603f2c	stp	q0, q0, [x8, #0x60]
0000000000603f30	stp	q0, q0, [x8, #0x40]
0000000000603f34	stp	q0, q0, [x8, #0x20]
0000000000603f38	stp	q0, q0, [x8]
0000000000603f3c	str	x8, [sp, #0x40]
0000000000603f40	ldr	x8, [x28]
0000000000603f44	ldr	x8, [x8, #0x130]
0000000000603f48	mov	x0, x28
0000000000603f4c	blr	x8
0000000000603f50	add	x8, x19, #0xdc8
0000000000603f54	sxtw	x1, w0
0000000000603f58	str	x8, [sp, #0x38]
0000000000603f5c	mov	x0, x8
0000000000603f60	bl	__ZNSt3__16vectorI5ccSetNS_9allocatorIS1_EEEC2Em
0000000000603f64	ldr	x8, [x28]
0000000000603f68	ldr	x8, [x8, #0x130]
0000000000603f6c	mov	x0, x28
0000000000603f70	blr	x8
0000000000603f74	add	x8, x19, #0xde0
0000000000603f78	sxtw	x1, w0
0000000000603f7c	str	x8, [sp, #0x30]
0000000000603f80	mov	x0, x8
0000000000603f84	bl	__ZNSt3__16vectorI5ccSetNS_9allocatorIS1_EEEC2Em
0000000000603f88	add	x8, x19, #0xdf8
0000000000603f8c	str	xzr, [x19, #0xe08]
0000000000603f90	movi.2d	v0, #0000000000000000
0000000000603f94	str	x8, [sp, #0x28]
0000000000603f98	str	q0, [x8]
0000000000603f9c	ldr	x8, [x28]
0000000000603fa0	ldr	x8, [x8, #0x130]
0000000000603fa4	mov	x0, x28
0000000000603fa8	blr	x8
0000000000603fac	add	x8, x19, #0xe10
0000000000603fb0	sxtw	x1, w0
0000000000603fb4	str	x8, [sp, #0x20]
0000000000603fb8	mov	x0, x8
0000000000603fbc	bl	__ZNSt3__16vectorI5ccSetNS_9allocatorIS1_EEEC2Em
0000000000603fc0	add	x8, x19, #0xe30
0000000000603fc4	str	xzr, [x19, #0xe38]
0000000000603fc8	str	xzr, [x19, #0xe30]
0000000000603fcc	str	x8, [sp, #0x18]
0000000000603fd0	str	x8, [x19, #0xe28]
0000000000603fd4	add	x8, x19, #0xe48
0000000000603fd8	str	xzr, [x19, #0xe50]
0000000000603fdc	str	xzr, [x19, #0xe48]
0000000000603fe0	str	x8, [sp, #0x10]
0000000000603fe4	str	x8, [x19, #0xe40]
0000000000603fe8	str	x25, [x19, #0xe58]
0000000000603fec	str	xzr, [x19, #0xe60]
0000000000603ff0	str	xzr, [x19, #0xe70]
0000000000603ff4	str	xzr, [x19, #0xe68]
0000000000603ff8	ldr	x8, [sp, #0x168]
0000000000603ffc	ldr	w8, [x8]
0000000000604000	mov	w9, #0x11
0000000000604004	tst	w8, w9
0000000000604008	cset	w9, ne
000000000060400c	strb	w9, [x19, #0xe79]
0000000000604010	ubfx	w8, w8, #2, #1
0000000000604014	strb	w8, [x19, #0xe7b]
0000000000604018	strb	w23, [x19, #0xe7c]
000000000060401c	cbz	x26, 0x604044
0000000000604020	mov	x0, x26
0000000000604024	mov	x1, x28
0000000000604028	ldr	x25, [sp, #0x148]
000000000060402c	bl	__ZNK10ccReaction10IsReactantEPK10ccMolecule
0000000000604030	strb	w0, [x19, #0xe7d]
0000000000604034	mov	x0, x26
0000000000604038	mov	x1, x28
000000000060403c	bl	__ZNK10ccReaction9IsProductEPK10ccMolecule
0000000000604040	b	0x604050
0000000000604044	mov	w0, #0x0
0000000000604048	strb	wzr, [x19, #0xe7d]
000000000060404c	ldr	x25, [sp, #0x148]
0000000000604050	strb	w0, [x19, #0xe7e]
0000000000604054	add	x0, x19, #0xe80
0000000000604058	str	x0, [sp, #0xd0]
000000000060405c	mov	w1, #-0x1
0000000000604060	bl	__ZN5ccSetC1Ei
0000000000604064	add	x0, x19, #0xed8
0000000000604068	str	x0, [sp, #0xd8]
000000000060406c	mov	w1, #-0x1
0000000000604070	bl	__ZN5ccSetC1Ei
0000000000604074	ldp	x9, x8, [x29, #0x20]
0000000000604078	ldp	x11, x10, [x29, #0x10]
000000000060407c	str	xzr, [x19, #0xf30]
0000000000604080	strb	wzr, [x19, #0xf38]
; ... (truncated 1418 instructions)
```

### `AbasQuery::tet_matches(int)`

- **符号原名**：`__ZN9AbasQuery11tet_matchesEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：1342 行

```asm
0000000000600428	sub	sp, sp, #0x1c0
000000000060042c	stp	x28, x27, [sp, #0x160]
0000000000600430	stp	x26, x25, [sp, #0x170]
0000000000600434	stp	x24, x23, [sp, #0x180]
0000000000600438	stp	x22, x21, [sp, #0x190]
000000000060043c	stp	x20, x19, [sp, #0x1a0]
0000000000600440	stp	x29, x30, [sp, #0x1b0]
0000000000600444	add	x29, sp, #0x1b0
0000000000600448	mov	x21, x1
000000000060044c	mov	x20, x0
0000000000600450	ldrsw	x10, [x0, #0xa58]
0000000000600454	ldr	w11, [x0, #0xb88]
0000000000600458	cmp	w10, w11
000000000060045c	b.ge	0x600484
0000000000600460	ldr	x9, [x20, #0xd20]
0000000000600464	lsl	x8, x10, #2
0000000000600468	sub	w10, w11, w10
000000000060046c	ldr	w11, [x9, x8]
0000000000600470	cmp	w11, w21
0000000000600474	b.eq	0x60048c
0000000000600478	add	x8, x8, #0x4
000000000060047c	subs	w10, w10, #0x1
0000000000600480	b.ne	0x60046c
0000000000600484	mov	w22, #-0x1
0000000000600488	b	0x600494
000000000060048c	ldr	x9, [x20, #0xd38]
0000000000600490	ldr	w22, [x9, x8]
0000000000600494	ldr	x10, [x20, #0xe30]
0000000000600498	cbz	x10, 0x6004d4
000000000060049c	add	x9, x20, #0xe30
00000000006004a0	mov	x8, x9
00000000006004a4	ldr	w11, [x10, #0x20]
00000000006004a8	add	x12, x10, #0x8
00000000006004ac	cmp	w11, w21
00000000006004b0	csel	x11, x12, x10, lt
00000000006004b4	csel	x8, x8, x10, lt
00000000006004b8	ldr	x10, [x11]
00000000006004bc	cbnz	x10, 0x6004a4
00000000006004c0	cmp	x8, x9
00000000006004c4	b.eq	0x6004d4
00000000006004c8	ldr	w9, [x8, #0x20]
00000000006004cc	cmp	w9, w21
00000000006004d0	b.le	0x6004fc
00000000006004d4	mov	w25, #0x0
00000000006004d8	mov	x0, x25
00000000006004dc	ldp	x29, x30, [sp, #0x1b0]
00000000006004e0	ldp	x20, x19, [sp, #0x1a0]
00000000006004e4	ldp	x22, x21, [sp, #0x190]
00000000006004e8	ldp	x24, x23, [sp, #0x180]
00000000006004ec	ldp	x26, x25, [sp, #0x170]
00000000006004f0	ldp	x28, x27, [sp, #0x160]
00000000006004f4	add	sp, sp, #0x1c0
00000000006004f8	ret
00000000006004fc	ldr	x27, [x8, #0x28]
0000000000600500	ldr	x19, [x20, #0xf50]
0000000000600504	ldr	x8, [x20, #0xf58]
0000000000600508	ldr	x0, [x8, #0x118]
000000000060050c	ldr	x8, [x0]
0000000000600510	ldr	x8, [x8, #0xc0]
0000000000600514	mov	x1, x22
0000000000600518	blr	x8
000000000060051c	mov	x26, x0
0000000000600520	ldrh	w8, [x20, #0x8e0]
0000000000600524	cmp	w8, #0x22
0000000000600528	b.hi	0x600538
000000000060052c	cmp	w26, #0x3
0000000000600530	ccmp	w26, #0x1, #0x8, ne
0000000000600534	b.lt	0x6004d4
0000000000600538	add	x28, x19, #0x18
000000000060053c	mov	w25, #0x1
0000000000600540	mov	x0, x28
0000000000600544	mov	w1, #0x1
0000000000600548	mov	x2, x26
000000000060054c	bl	__ZNK12ccTetDbLogic18QueryMatchesTargetE12ccStereoCodeS0_
0000000000600550	mov	x19, x0
0000000000600554	mov	x0, x28
0000000000600558	mov	w1, #0x2
000000000060055c	mov	x2, x26
0000000000600560	bl	__ZNK12ccTetDbLogic18QueryMatchesTargetE12ccStereoCodeS0_
0000000000600564	cbz	w19, 0x60056c
0000000000600568	tbnz	w0, #0x0, 0x6004d8
000000000060056c	orr	w8, w19, w0
0000000000600570	cmp	w8, #0x1
0000000000600574	b.ne	0x6004d4
0000000000600578	add	x8, x20, #0xf58
000000000060057c	str	x8, [sp, #0x38]
0000000000600580	cbz	x27, 0x60060c
0000000000600584	adrp	x19, 961 ; 0x9c1000
0000000000600588	add	x19, x19, #0x5b8
000000000060058c	adrp	x2, 961 ; 0x9c1000
0000000000600590	add	x2, x2, #0x770
0000000000600594	mov	x0, x27
0000000000600598	mov	x1, x19
000000000060059c	mov	x3, #0x0
00000000006005a0	bl	0x889340 ; symbol stub for: ___dynamic_cast
00000000006005a4	str	x0, [sp, #0x20]
00000000006005a8	adrp	x2, 961 ; 0x9c1000
00000000006005ac	add	x2, x2, #0x7a8
00000000006005b0	mov	x0, x27
00000000006005b4	mov	x1, x19
00000000006005b8	mov	x3, #0x0
00000000006005bc	bl	0x889340 ; symbol stub for: ___dynamic_cast
00000000006005c0	mov	x23, x0
00000000006005c4	cbz	x0, 0x600614
00000000006005c8	ldrsw	x11, [x20, #0xa5c]
00000000006005cc	ldr	w12, [x20, #0xb8c]
00000000006005d0	cmp	w11, w12
00000000006005d4	b.ge	0x600600
00000000006005d8	ldr	w8, [x23, #0x7c]
00000000006005dc	ldr	x10, [x20, #0xd50]
00000000006005e0	lsl	x9, x11, #2
00000000006005e4	sub	w11, w12, w11
00000000006005e8	ldr	w12, [x10, x9]
00000000006005ec	cmp	w12, w8
00000000006005f0	b.eq	0x6006cc
00000000006005f4	add	x9, x9, #0x4
00000000006005f8	subs	w11, w11, #0x1
00000000006005fc	b.ne	0x6005e8
0000000000600600	str	wzr, [sp, #0x14]
0000000000600604	mov	w2, #-0x1
0000000000600608	b	0x600620
000000000060060c	mov	x23, #0x0
0000000000600610	str	xzr, [sp, #0x20]
0000000000600614	mov	w2, #-0x1
0000000000600618	mov	w8, #0x1
000000000060061c	str	w8, [sp, #0x14]
0000000000600620	ldr	x8, [sp, #0x38]
0000000000600624	ldr	x8, [x8]
0000000000600628	ldr	x0, [x8, #0x118]
000000000060062c	mov	x1, x22
0000000000600630	bl	__ZNK16ccMolOrMstSource18GetTetModelForAtomEii
0000000000600634	cbz	x0, 0x6004d4
0000000000600638	mov	x19, x0
000000000060063c	str	x23, [sp, #0x8]
0000000000600640	adrp	x23, 961 ; 0x9c1000
0000000000600644	add	x23, x23, #0x5b8
0000000000600648	adrp	x2, 961 ; 0x9c1000
000000000060064c	add	x2, x2, #0x770
0000000000600650	mov	x1, x23
0000000000600654	mov	x3, #0x0
0000000000600658	bl	0x889340 ; symbol stub for: ___dynamic_cast
000000000060065c	str	x0, [sp, #0x18]
0000000000600660	adrp	x2, 961 ; 0x9c1000
0000000000600664	add	x2, x2, #0x7a8
0000000000600668	mov	x0, x19
000000000060066c	mov	x1, x23
0000000000600670	mov	x3, #0x0
0000000000600674	bl	0x889340 ; symbol stub for: ___dynamic_cast
0000000000600678	str	x0, [sp]
000000000060067c	ldr	w8, [x19, #0x18]
0000000000600680	ldr	w9, [x27, #0x18]
0000000000600684	cmp	w8, w9
0000000000600688	b.ne	0x601728
000000000060068c	ldr	w8, [x19, #0x8]
0000000000600690	cmn	w8, #0x1
0000000000600694	str	x19, [sp, #0x40]
0000000000600698	b.eq	0x6006c4
000000000060069c	add	x0, x20, #0xab8
00000000006006a0	ldr	w1, [x19, #0x48]
00000000006006a4	bl	__ZNK5ccSet5IsMemEi
00000000006006a8	cbz	w0, 0x6006dc
00000000006006ac	ldrsw	x8, [x19, #0x8]
00000000006006b0	ldr	x9, [x20, #0xdf8]
00000000006006b4	ldr	w8, [x9, x8, lsl #2]
00000000006006b8	str	w8, [sp, #0x34]
00000000006006bc	mov	w23, #0x1
00000000006006c0	b	0x6006e8
00000000006006c4	mov	w23, #0x0
00000000006006c8	b	0x6006e4
00000000006006cc	str	wzr, [sp, #0x14]
00000000006006d0	ldr	x8, [x20, #0xd68]
00000000006006d4	ldr	w2, [x8, x9]
00000000006006d8	b	0x600620
00000000006006dc	mov	w23, #0x0
00000000006006e0	mov	w8, #-0x1
00000000006006e4	str	w8, [sp, #0x34]
00000000006006e8	ldr	w8, [x19, #0xc]
00000000006006ec	cmn	w8, #0x1
00000000006006f0	b.eq	0x60071c
00000000006006f4	add	x0, x20, #0xab8
00000000006006f8	ldr	w1, [x19, #0x4c]
00000000006006fc	bl	__ZNK5ccSet5IsMemEi
0000000000600700	cbz	w0, 0x600718
0000000000600704	ldrsw	x8, [x19, #0xc]
0000000000600708	ldr	x9, [x20, #0xdf8]
000000000060070c	ldr	w8, [x9, x8, lsl #2]
0000000000600710	add	w23, w23, #0x1
0000000000600714	b	0x60071c
0000000000600718	mov	w8, #-0x1
000000000060071c	str	w8, [sp, #0x30]
0000000000600720	ldr	w8, [x19, #0x10]
0000000000600724	cmn	w8, #0x1
0000000000600728	b.eq	0x600754
000000000060072c	add	x0, x20, #0xab8
0000000000600730	ldr	w1, [x19, #0x50]
0000000000600734	bl	__ZNK5ccSet5IsMemEi
0000000000600738	cbz	w0, 0x600750
000000000060073c	ldrsw	x8, [x19, #0x10]
0000000000600740	ldr	x9, [x20, #0xdf8]
0000000000600744	ldr	w8, [x9, x8, lsl #2]
0000000000600748	add	w23, w23, #0x1
000000000060074c	b	0x600754
0000000000600750	mov	w8, #-0x1
0000000000600754	str	w8, [sp, #0x2c]
0000000000600758	ldr	w8, [x19, #0x14]
000000000060075c	cmn	w8, #0x1
0000000000600760	b.eq	0x600790
0000000000600764	add	x0, x20, #0xab8
0000000000600768	ldr	w1, [x19, #0x54]
000000000060076c	bl	__ZNK5ccSet5IsMemEi
0000000000600770	cbz	w0, 0x60078c
0000000000600774	ldrsw	x8, [x19, #0x14]
0000000000600778	ldr	x9, [x20, #0xdf8]
000000000060077c	ldr	w8, [x9, x8, lsl #2]
0000000000600780	str	w8, [sp, #0x28]
0000000000600784	add	w23, w23, #0x1
0000000000600788	b	0x600794
000000000060078c	mov	w8, #-0x1
0000000000600790	str	w8, [sp, #0x28]
0000000000600794	ldr	w8, [sp, #0x34]
0000000000600798	cmn	w8, #0x1
000000000060079c	b.eq	0x6007c8
00000000006007a0	add	x0, x20, #0xab8
00000000006007a4	ldr	w1, [x19, #0x48]
00000000006007a8	bl	__ZNK5ccSet5IsMemEi
00000000006007ac	cbz	w0, 0x6007c8
00000000006007b0	ldr	x8, [x20]
00000000006007b4	ldr	x8, [x8, #0x8]
00000000006007b8	mov	x0, x20
00000000006007bc	mov	x1, x21
00000000006007c0	ldr	w2, [sp, #0x34]
00000000006007c4	blr	x8
00000000006007c8	ldr	w8, [sp, #0x30]
00000000006007cc	cmn	w8, #0x1
00000000006007d0	b.eq	0x6007fc
00000000006007d4	add	x0, x20, #0xab8
00000000006007d8	ldr	w1, [x19, #0x4c]
00000000006007dc	bl	__ZNK5ccSet5IsMemEi
00000000006007e0	cbz	w0, 0x6007fc
00000000006007e4	ldr	x8, [x20]
00000000006007e8	ldr	x8, [x8, #0x8]
00000000006007ec	mov	x0, x20
00000000006007f0	mov	x1, x21
00000000006007f4	ldr	w2, [sp, #0x30]
00000000006007f8	blr	x8
00000000006007fc	ldr	w8, [sp, #0x2c]
0000000000600800	cmn	w8, #0x1
0000000000600804	b.eq	0x600830
0000000000600808	add	x0, x20, #0xab8
000000000060080c	ldr	w1, [x19, #0x50]
; ... (truncated 1092 instructions)
```

### `AbasQuery::ConstructPath(ccSearchOptions const&, bool, bool, ccSet const&)`

- **符号原名**：`__ZN9AbasQuery13ConstructPathERK15ccSearchOptionsbbRK5ccSet`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：1337 行

```asm
00000000005f4c04	stp	x28, x27, [sp, #-0x60]!
00000000005f4c08	stp	x26, x25, [sp, #0x10]
00000000005f4c0c	stp	x24, x23, [sp, #0x20]
00000000005f4c10	stp	x22, x21, [sp, #0x30]
00000000005f4c14	stp	x20, x19, [sp, #0x40]
00000000005f4c18	stp	x29, x30, [sp, #0x50]
00000000005f4c1c	add	x29, sp, #0x50
00000000005f4c20	sub	sp, sp, #0x410
00000000005f4c24	mov	x20, x4
00000000005f4c28	mov	x21, x3
00000000005f4c2c	mov	x22, x2
00000000005f4c30	mov	x23, x1
00000000005f4c34	mov	x19, x0
00000000005f4c38	ldr	x0, [x0, #0x448]
00000000005f4c3c	bl	__ZNK10ccMolecule12GetAlphaSetsEv
00000000005f4c40	str	x0, [sp, #0xa0]
00000000005f4c44	ldr	w1, [x19, #0x8]
00000000005f4c48	sub	x0, x29, #0xb0
00000000005f4c4c	bl	__ZN5ccSetC1Ei
00000000005f4c50	ldr	w1, [x19, #0xc]
00000000005f4c54	add	x0, sp, #0x358
00000000005f4c58	bl	__ZN5ccSetC1Ei
00000000005f4c5c	add	x1, x19, #0x560
00000000005f4c60	add	x8, sp, #0x300
00000000005f4c64	mov	x0, x19
00000000005f4c68	bl	__ZNK16ccMolOrMstSource8Alpha_ABERK5ccSet
00000000005f4c6c	ldr	w1, [x19, #0x8]
00000000005f4c70	add	x0, sp, #0x2a8
00000000005f4c74	bl	__ZN5ccSetC1Ei
00000000005f4c78	ldr	w1, [x19, #0xc]
00000000005f4c7c	add	x0, sp, #0x250
00000000005f4c80	bl	__ZN5ccSetC1Ei
00000000005f4c84	mov	x0, x19
00000000005f4c88	bl	__ZNK9AbasQuery11GetSymmetryEv
00000000005f4c8c	mov	x24, x0
00000000005f4c90	ldr	x25, [x19, #0xce0]
00000000005f4c94	ldr	x27, [x19, #0xcd8]
00000000005f4c98	cmp	x25, x27
00000000005f4c9c	b.eq	0x5f4cbc
00000000005f4ca0	add	x26, x19, #0xce8
00000000005f4ca4	sub	x25, x25, #0x80
00000000005f4ca8	mov	x0, x26
00000000005f4cac	mov	x1, x25
00000000005f4cb0	bl	__ZNSt3__19allocatorI19FragmentDescriptionE7destroyB8ue170006EPS1_
00000000005f4cb4	cmp	x25, x27
00000000005f4cb8	b.ne	0x5f4ca4
00000000005f4cbc	str	x27, [x19, #0xce0]
00000000005f4cc0	ldr	x8, [x19]
00000000005f4cc4	ldr	x8, [x8, #0x198]
00000000005f4cc8	mov	x0, x19
00000000005f4ccc	blr	x8
00000000005f4cd0	add	x26, x19, #0xcd8
00000000005f4cd4	sxtw	x1, w0
00000000005f4cd8	mov	x0, x26
00000000005f4cdc	bl	__ZNSt3__16vectorI19FragmentDescriptionNS_9allocatorIS1_EEE7reserveEm
00000000005f4ce0	mov	w28, #0x0
00000000005f4ce4	add	x8, x19, #0x668
00000000005f4ce8	str	x8, [sp, #0x10]
00000000005f4cec	add	x27, x19, #0xe80
00000000005f4cf0	add	x8, sp, #0x178
00000000005f4cf4	add	x25, x8, #0x20
00000000005f4cf8	ldr	x8, [x19]
00000000005f4cfc	ldr	x8, [x8, #0x198]
00000000005f4d00	mov	x0, x19
00000000005f4d04	blr	x8
00000000005f4d08	cmp	w28, w0
00000000005f4d0c	b.ge	0x5f4d84
00000000005f4d10	ldr	x0, [x19, #0x458]
00000000005f4d14	bl	__ZNK5ccAdj11GetFragInfoEv
00000000005f4d18	add	x0, x0, #0x18
00000000005f4d1c	mov	x1, x28
00000000005f4d20	bl	__ZNK10ccSetArrayixEi
00000000005f4d24	add	x8, sp, #0x1f8
00000000005f4d28	ldr	x1, [sp, #0x10]
00000000005f4d2c	bl	__ZNK5ccSetmiERKS_
00000000005f4d30	add	x0, sp, #0x178
00000000005f4d34	add	x2, sp, #0x1f8
00000000005f4d38	mov	x1, x28
00000000005f4d3c	mov	x3, x27
00000000005f4d40	mov	x4, x19
00000000005f4d44	mov	x5, x24
00000000005f4d48	mov	x6, x23
00000000005f4d4c	bl	__ZN19FragmentDescriptionC2EiRK5ccSetS2_RK9AbasQueryRK10ccSymmetryRK15ccSearchOptions
00000000005f4d50	add	x1, sp, #0x178
00000000005f4d54	mov	x0, x26
00000000005f4d58	bl	__ZNSt3__16vectorI19FragmentDescriptionNS_9allocatorIS1_EEE9push_backB8ue170006EOS1_
00000000005f4d5c	mov	x0, x25
00000000005f4d60	bl	__ZN5ccSetD1Ev
00000000005f4d64	ldr	x0, [sp, #0x180]
00000000005f4d68	cbz	x0, 0x5f4d74
00000000005f4d6c	str	x0, [sp, #0x188]
00000000005f4d70	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005f4d74	add	x0, sp, #0x1f8
00000000005f4d78	bl	__ZN5ccSetD1Ev
00000000005f4d7c	add	w28, w28, #0x1
00000000005f4d80	b	0x5f4cf8
00000000005f4d84	ldr	x8, [x19]
00000000005f4d88	ldr	x8, [x8, #0x198]
00000000005f4d8c	mov	x0, x19
00000000005f4d90	blr	x8
00000000005f4d94	cbnz	w0, 0x5f4de4
00000000005f4d98	bl	__ZN5ccSet11GetKNullSetEv
00000000005f4d9c	mov	x2, x0
00000000005f4da0	add	x0, sp, #0x178
00000000005f4da4	mov	w1, #0x0
00000000005f4da8	mov	x3, x27
00000000005f4dac	mov	x4, x19
00000000005f4db0	mov	x5, x24
00000000005f4db4	mov	x6, x23
00000000005f4db8	bl	__ZN19FragmentDescriptionC2EiRK5ccSetS2_RK9AbasQueryRK10ccSymmetryRK15ccSearchOptions
00000000005f4dbc	add	x23, sp, #0x178
00000000005f4dc0	add	x1, sp, #0x178
00000000005f4dc4	mov	x0, x26
00000000005f4dc8	bl	__ZNSt3__16vectorI19FragmentDescriptionNS_9allocatorIS1_EEE9push_backB8ue170006EOS1_
00000000005f4dcc	add	x0, x23, #0x20
00000000005f4dd0	bl	__ZN5ccSetD1Ev
00000000005f4dd4	ldr	x0, [sp, #0x180]
00000000005f4dd8	cbz	x0, 0x5f4de4
00000000005f4ddc	str	x0, [sp, #0x188]
00000000005f4de0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005f4de4	add	x23, x19, #0xd08
00000000005f4de8	ldrsw	x1, [x19, #0x8]
00000000005f4dec	mov	w8, #-0x1
00000000005f4df0	str	w8, [sp, #0x178]
00000000005f4df4	add	x2, sp, #0x178
00000000005f4df8	mov	x0, x23
00000000005f4dfc	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE6resizeEmRKi
00000000005f4e00	mov	x25, #0x0
00000000005f4e04	ldr	x8, [x19]
00000000005f4e08	ldr	x8, [x8, #0x198]
00000000005f4e0c	mov	x0, x19
00000000005f4e10	blr	x8
00000000005f4e14	cmp	x25, w0, sxtw
00000000005f4e18	b.ge	0x5f4e88
00000000005f4e1c	ldr	x8, [x19, #0xcd8]
00000000005f4e20	lsl	x9, x25, #7
00000000005f4e24	ldr	w24, [x8, x9]
00000000005f4e28	ldr	x0, [x19, #0x458]
00000000005f4e2c	bl	__ZNK5ccAdj11GetFragInfoEv
00000000005f4e30	add	x0, x0, #0x18
00000000005f4e34	mov	x1, x24
00000000005f4e38	bl	__ZNK10ccSetArrayixEi
00000000005f4e3c	mov	x1, x0
00000000005f4e40	add	x0, sp, #0x178
00000000005f4e44	bl	__ZN5ccSetC1ERKS_
00000000005f4e48	add	x0, sp, #0x178
00000000005f4e4c	mov	w1, #-0x1
00000000005f4e50	bl	__ZNK5ccSet7NextMemEi
00000000005f4e54	mov	x1, x0
00000000005f4e58	cmn	w1, #0x1
00000000005f4e5c	b.eq	0x5f4e78
00000000005f4e60	ldr	x8, [x23]
00000000005f4e64	str	w25, [x8, w1, sxtw #2]
00000000005f4e68	add	x0, sp, #0x178
00000000005f4e6c	bl	__ZNK5ccSet7NextMemEi
00000000005f4e70	mov	x1, x0
00000000005f4e74	b	0x5f4e58
00000000005f4e78	add	x0, sp, #0x178
00000000005f4e7c	bl	__ZN5ccSetD1Ev
00000000005f4e80	add	x25, x25, #0x1
00000000005f4e84	b	0x5f4e04
00000000005f4e88	add	x24, x19, #0xcf0
00000000005f4e8c	ldrsw	x1, [x19, #0x8]
00000000005f4e90	mov	w8, #0x869f
00000000005f4e94	movk	w8, #0x1, lsl #16
00000000005f4e98	str	w8, [sp, #0x178]
00000000005f4e9c	add	x2, sp, #0x178
00000000005f4ea0	mov	x0, x24
00000000005f4ea4	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE6resizeEmRKi
00000000005f4ea8	ldr	x8, [x19, #0xcd8]
00000000005f4eac	ldr	x9, [x19, #0xce0]
00000000005f4eb0	cmp	x8, x9
00000000005f4eb4	b.eq	0x5f4f00
00000000005f4eb8	mov	w10, #0x0
00000000005f4ebc	ldp	x11, x12, [x8, #0x8]
00000000005f4ec0	cmp	x11, x12
00000000005f4ec4	b.eq	0x5f4eec
00000000005f4ec8	ldr	x13, [x24]
00000000005f4ecc	add	w14, w10, #0x1
00000000005f4ed0	ldrsw	x15, [x11, #0x14]
00000000005f4ed4	str	w10, [x13, x15, lsl #2]
00000000005f4ed8	add	x11, x11, #0x1c
00000000005f4edc	mov	x10, x14
00000000005f4ee0	cmp	x11, x12
00000000005f4ee4	b.ne	0x5f4ecc
00000000005f4ee8	b	0x5f4ef0
00000000005f4eec	mov	x14, x10
00000000005f4ef0	add	x8, x8, #0x80
00000000005f4ef4	mov	x10, x14
00000000005f4ef8	cmp	x8, x9
00000000005f4efc	b.ne	0x5f4ebc
00000000005f4f00	add	x0, x19, #0xd20
00000000005f4f04	ldr	x8, [x19, #0xd20]
00000000005f4f08	str	x8, [x19, #0xd28]
00000000005f4f0c	ldrsw	x1, [x19, #0x8]
00000000005f4f10	str	x0, [sp, #0x98]
00000000005f4f14	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE7reserveEm
00000000005f4f18	add	x0, x19, #0xd50
00000000005f4f1c	ldr	x8, [x19, #0xd50]
00000000005f4f20	str	x8, [x19, #0xd58]
00000000005f4f24	ldrsw	x1, [x19, #0xc]
00000000005f4f28	str	x0, [sp, #0x78]
00000000005f4f2c	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE7reserveEm
00000000005f4f30	add	x0, x19, #0xd80
00000000005f4f34	ldr	x8, [x19, #0xd80]
00000000005f4f38	str	x8, [x19, #0xd88]
00000000005f4f3c	ldrsw	x1, [x19, #0x8]
00000000005f4f40	str	x0, [sp, #0x80]
00000000005f4f44	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE7reserveEm
00000000005f4f48	add	x0, x19, #0xd98
00000000005f4f4c	ldr	x8, [x19, #0xd98]
00000000005f4f50	str	x8, [x19, #0xda0]
00000000005f4f54	ldrsw	x1, [x19, #0x8]
00000000005f4f58	str	x0, [sp, #0x90]
00000000005f4f5c	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE7reserveEm
00000000005f4f60	ldr	x8, [x19, #0xca8]
00000000005f4f64	str	x8, [x19, #0xcb0]
00000000005f4f68	ldr	x8, [x19]
00000000005f4f6c	ldr	x8, [x8, #0x198]
00000000005f4f70	mov	x0, x19
00000000005f4f74	blr	x8
00000000005f4f78	add	x8, x19, #0xca8
00000000005f4f7c	sxtw	x1, w0
00000000005f4f80	str	wzr, [sp, #0x178]
00000000005f4f84	add	x2, sp, #0x178
00000000005f4f88	mov	x0, x8
00000000005f4f8c	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE6resizeEmRKi
00000000005f4f90	add	x0, x19, #0xcc0
00000000005f4f94	ldr	x1, [x19, #0xca8]
00000000005f4f98	ldr	x2, [x19, #0xcb0]
00000000005f4f9c	sub	x8, x2, x1
00000000005f4fa0	asr	x3, x8, #2
00000000005f4fa4	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE18__assign_with_sizeB8ue170006IPiS5_EEvT_T0_l
00000000005f4fa8	movi.2d	v0, #0000000000000000
00000000005f4fac	str	d0, [x19, #0xb88]
00000000005f4fb0	ldr	x0, [x19, #0x448]
00000000005f4fb4	mov	w1, #0x0
00000000005f4fb8	bl	__ZNK10ccMolecule11GetRingInfoEN10ccRingInfo14PerceptionTypeE
00000000005f4fbc	str	xzr, [sp, #0x18]
00000000005f4fc0	add	x9, x19, #0xba0
00000000005f4fc4	add	x10, x19, #0x6c0
00000000005f4fc8	add	x8, x19, #0xbf8
00000000005f4fcc	str	x8, [sp]
00000000005f4fd0	add	x11, x19, #0xd30
00000000005f4fd4	add	x8, x19, #0xd90
00000000005f4fd8	stp	x11, x8, [sp, #0x48]
00000000005f4fdc	add	x8, x19, #0xda8
00000000005f4fe0	str	x8, [sp, #0x70]
00000000005f4fe4	add	x8, x0, #0x468
00000000005f4fe8	stp	x8, x10, [sp, #0xb8]
; ... (truncated 1087 instructions)
```

### `AbasQuery::AtomMatch(int, int) const`

- **符号原名**：`__ZNK9AbasQuery9AtomMatchEii`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：931 行

```asm
00000000005f9a40	sub	sp, sp, #0x80
00000000005f9a44	stp	x28, x27, [sp, #0x20]
00000000005f9a48	stp	x26, x25, [sp, #0x30]
00000000005f9a4c	stp	x24, x23, [sp, #0x40]
00000000005f9a50	stp	x22, x21, [sp, #0x50]
00000000005f9a54	stp	x20, x19, [sp, #0x60]
00000000005f9a58	stp	x29, x30, [sp, #0x70]
00000000005f9a5c	add	x29, sp, #0x70
00000000005f9a60	mov	x19, x2
00000000005f9a64	mov	x20, x1
00000000005f9a68	mov	x21, x0
00000000005f9a6c	ldr	x8, [x0]
00000000005f9a70	ldr	x8, [x8, #0x80]
00000000005f9a74	blr	x8
00000000005f9a78	mov	x22, x0
00000000005f9a7c	ldr	x8, [x21, #0xf58]
00000000005f9a80	ldr	x0, [x8, #0x118]
00000000005f9a84	ldr	x8, [x0]
00000000005f9a88	ldr	x8, [x8, #0x80]
00000000005f9a8c	mov	x1, x19
00000000005f9a90	blr	x8
00000000005f9a94	mov	x23, x0
00000000005f9a98	mov	x0, x21
00000000005f9a9c	mov	x1, x20
00000000005f9aa0	mov	x2, x22
00000000005f9aa4	mov	x3, x19
00000000005f9aa8	mov	x4, x23
00000000005f9aac	bl	__ZNK9AbasQuery14AtomMatch_TypeEiiii
00000000005f9ab0	cbz	w0, 0x5f9b70
00000000005f9ab4	add	x27, x21, #0xf58
00000000005f9ab8	ldrb	w8, [x21, #0xe7d]
00000000005f9abc	cbnz	w8, 0x5f9ac8
00000000005f9ac0	ldrb	w8, [x21, #0xe7e]
00000000005f9ac4	cbz	w8, 0x5f9b2c
00000000005f9ac8	ldr	x8, [x27]
00000000005f9acc	ldrb	w9, [x8, #0x120]
00000000005f9ad0	cbz	w9, 0x5f9b2c
00000000005f9ad4	ldrh	w9, [x21, #0x8e0]
00000000005f9ad8	cmp	w9, #0x4b
00000000005f9adc	b.hi	0x5f9af0
00000000005f9ae0	ldr	x0, [x8, #0x118]
00000000005f9ae4	mov	x1, x19
00000000005f9ae8	bl	__ZNK16ccMolOrMstSource18IsIntermediateAtomEi
00000000005f9aec	tbnz	w0, #0x0, 0x5f9b2c
00000000005f9af0	ldr	x8, [x21]
00000000005f9af4	ldr	x8, [x8, #0x238]
00000000005f9af8	mov	x0, x21
00000000005f9afc	blr	x8
00000000005f9b00	mov	x1, x20
00000000005f9b04	bl	__ZNK5ccSet5IsMemEi
00000000005f9b08	cbz	w0, 0x5f9b2c
00000000005f9b0c	ldr	x8, [x27]
00000000005f9b10	ldr	x0, [x8, #0x118]
00000000005f9b14	ldr	x8, [x0]
00000000005f9b18	ldr	x8, [x8, #0x238]
00000000005f9b1c	blr	x8
00000000005f9b20	mov	x1, x19
00000000005f9b24	bl	__ZNK5ccSet5IsMemEi
00000000005f9b28	cbz	w0, 0x5f9b70
00000000005f9b2c	ldr	x8, [x21, #0x880]
00000000005f9b30	ldr	w25, [x8, w20, sxtw #2]
00000000005f9b34	ldr	x8, [x21, #0xf58]
00000000005f9b38	ldr	x0, [x8, #0x118]
00000000005f9b3c	ldr	x8, [x0]
00000000005f9b40	ldr	x8, [x8, #0x60]
00000000005f9b44	mov	x1, x19
00000000005f9b48	blr	x8
00000000005f9b4c	mov	x24, x0
00000000005f9b50	ldr	w0, [x0, #0x54]
00000000005f9b54	tbz	w0, #0x1f, 0x5f9b64
00000000005f9b58	mov	x0, x24
00000000005f9b5c	bl	__ZNK5ccSet14CountTotalBitsEv
00000000005f9b60	str	w0, [x24, #0x54]
00000000005f9b64	cmp	w25, w0
00000000005f9b68	b.le	0x5f9b90
00000000005f9b6c	mov	w0, #0x0
00000000005f9b70	ldp	x29, x30, [sp, #0x70]
00000000005f9b74	ldp	x20, x19, [sp, #0x60]
00000000005f9b78	ldp	x22, x21, [sp, #0x50]
00000000005f9b7c	ldp	x24, x23, [sp, #0x40]
00000000005f9b80	ldp	x26, x25, [sp, #0x30]
00000000005f9b84	ldp	x28, x27, [sp, #0x20]
00000000005f9b88	add	sp, sp, #0x80
00000000005f9b8c	ret
00000000005f9b90	sxtw	x28, w20
00000000005f9b94	ldr	x24, [x21, #0x850]
00000000005f9b98	lsl	x26, x28, #3
00000000005f9b9c	ldr	w8, [x24, x26]
00000000005f9ba0	cmp	w8, #0x1
00000000005f9ba4	b.lt	0x5f9bc4
00000000005f9ba8	ldr	x8, [x27]
00000000005f9bac	ldr	x0, [x8, #0x118]
00000000005f9bb0	ldr	x8, [x0]
00000000005f9bb4	ldr	x8, [x8, #0x10]
00000000005f9bb8	mov	x1, x19
00000000005f9bbc	blr	x8
00000000005f9bc0	cbz	w0, 0x5f9b70
00000000005f9bc4	add	x8, x24, x28, lsl #3
00000000005f9bc8	ldr	w8, [x8, #0x4]
00000000005f9bcc	cbnz	w8, 0x5f9bec
00000000005f9bd0	ldr	x8, [x27]
00000000005f9bd4	ldr	x0, [x8, #0x118]
00000000005f9bd8	ldr	x8, [x0]
00000000005f9bdc	ldr	x8, [x8, #0x10]
00000000005f9be0	mov	x1, x19
00000000005f9be4	blr	x8
00000000005f9be8	tbnz	w0, #0x0, 0x5f9b6c
00000000005f9bec	ldr	x8, [x21, #0xdb0]
00000000005f9bf0	ldr	w8, [x8, x28, lsl #2]
00000000005f9bf4	cbz	w8, 0x5f9d34
00000000005f9bf8	ldr	x8, [x21, #0xf60]
00000000005f9bfc	ldr	x8, [x8]
00000000005f9c00	ldr	w8, [x8, w19, sxtw #2]
00000000005f9c04	cbz	w8, 0x5f9d34
00000000005f9c08	ldrb	w8, [x21, #0xe7b]
00000000005f9c0c	cbz	w8, 0x5fa7fc
00000000005f9c10	ldr	x8, [x21]
00000000005f9c14	ldr	x8, [x8, #0x1d0]
00000000005f9c18	mov	x0, x21
00000000005f9c1c	mov	x1, x20
00000000005f9c20	blr	x8
00000000005f9c24	mov	x22, x0
00000000005f9c28	ldr	x8, [x21, #0xf58]
00000000005f9c2c	ldr	x0, [x8, #0x118]
00000000005f9c30	ldr	x8, [x0]
00000000005f9c34	ldr	x8, [x8, #0x1d0]
00000000005f9c38	mov	x1, x19
00000000005f9c3c	blr	x8
00000000005f9c40	cmp	w22, w0
00000000005f9c44	b.le	0x5fa7fc
00000000005f9c48	ldr	x8, [x21]
00000000005f9c4c	ldr	x8, [x8, #0x90]
00000000005f9c50	mov	x0, x21
00000000005f9c54	mov	x1, x20
00000000005f9c58	blr	x8
00000000005f9c5c	mov	x22, x0
00000000005f9c60	ldr	x8, [x21, #0xf58]
00000000005f9c64	ldr	x0, [x8, #0x118]
00000000005f9c68	ldr	x8, [x0]
00000000005f9c6c	ldr	x8, [x8, #0x90]
00000000005f9c70	mov	x1, x19
00000000005f9c74	blr	x8
00000000005f9c78	cmp	w22, w0
00000000005f9c7c	b.ne	0x5fa7fc
00000000005f9c80	add	x22, x21, #0x718
00000000005f9c84	ldr	x8, [x21]
00000000005f9c88	ldr	x8, [x8, #0x60]
00000000005f9c8c	mov	x0, x21
00000000005f9c90	mov	x1, x20
00000000005f9c94	blr	x8
00000000005f9c98	mov	x1, x0
00000000005f9c9c	mov	x0, x22
00000000005f9ca0	bl	__ZNK5ccSet10IntersectsERKS_
00000000005f9ca4	tbnz	w0, #0x0, 0x5fa7fc
00000000005f9ca8	ldr	x8, [x27]
00000000005f9cac	ldr	x0, [x8, #0x118]
00000000005f9cb0	ldr	x8, [x0]
00000000005f9cb4	ldr	x8, [x8, #0x178]
00000000005f9cb8	blr	x8
00000000005f9cbc	ldp	x23, x8, [x0]
00000000005f9cc0	cmp	x23, x8
00000000005f9cc4	b.eq	0x5f9cec
00000000005f9cc8	mov	x22, x0
00000000005f9ccc	add	x0, x23, #0xb0
00000000005f9cd0	mov	x1, x19
00000000005f9cd4	bl	__ZNK5ccSet5IsMemEi
00000000005f9cd8	tbnz	w0, #0x0, 0x5fa7fc
00000000005f9cdc	add	x23, x23, #0x278
00000000005f9ce0	ldr	x8, [x22, #0x8]
00000000005f9ce4	cmp	x23, x8
00000000005f9ce8	b.ne	0x5f9ccc
00000000005f9cec	ldr	x8, [x21]
00000000005f9cf0	ldr	x8, [x8, #0x178]
00000000005f9cf4	mov	x0, x21
00000000005f9cf8	blr	x8
00000000005f9cfc	ldp	x23, x8, [x0]
00000000005f9d00	cmp	x23, x8
00000000005f9d04	b.eq	0x5f9b6c
00000000005f9d08	mov	x22, x0
00000000005f9d0c	add	x0, x23, #0xb0
00000000005f9d10	mov	x1, x20
00000000005f9d14	bl	__ZNK5ccSet5IsMemEi
00000000005f9d18	tbnz	w0, #0x0, 0x5fa7fc
00000000005f9d1c	mov	w0, #0x0
00000000005f9d20	add	x23, x23, #0x278
00000000005f9d24	ldr	x8, [x22, #0x8]
00000000005f9d28	cmp	x23, x8
00000000005f9d2c	b.ne	0x5f9d0c
00000000005f9d30	b	0x5f9b70
00000000005f9d34	ldr	x8, [x21]
00000000005f9d38	ldr	x8, [x8, #0x88]
00000000005f9d3c	mov	x0, x21
00000000005f9d40	mov	x1, x20
00000000005f9d44	blr	x8
00000000005f9d48	mov	x25, x0
00000000005f9d4c	ldr	x8, [x21, #0xf58]
00000000005f9d50	ldr	x0, [x8, #0x118]
00000000005f9d54	ldr	x8, [x0]
00000000005f9d58	ldr	x8, [x8, #0x88]
00000000005f9d5c	mov	x1, x19
00000000005f9d60	blr	x8
00000000005f9d64	cmp	w25, w0
00000000005f9d68	b.ne	0x5f9f0c
00000000005f9d6c	ldr	x8, [x21]
00000000005f9d70	ldr	x8, [x8, #0xa8]
00000000005f9d74	mov	x0, x21
00000000005f9d78	mov	x1, x20
00000000005f9d7c	blr	x8
00000000005f9d80	mov	x24, x0
00000000005f9d84	ldr	x8, [x21, #0xf58]
00000000005f9d88	ldr	x0, [x8, #0x118]
00000000005f9d8c	ldr	x8, [x0]
00000000005f9d90	ldr	x8, [x8, #0xa8]
00000000005f9d94	mov	x1, x19
00000000005f9d98	blr	x8
00000000005f9d9c	cmp	w24, w0
00000000005f9da0	b.ne	0x5f9f34
00000000005f9da4	ldr	x8, [x21]
00000000005f9da8	ldr	x8, [x8, #0x1d8]
00000000005f9dac	mov	x0, x21
00000000005f9db0	mov	x1, x20
00000000005f9db4	blr	x8
00000000005f9db8	cmp	w0, #0x1
00000000005f9dbc	str	x26, [sp, #0x18]
00000000005f9dc0	b.lt	0x5fa108
00000000005f9dc4	ldr	x8, [x21]
00000000005f9dc8	ldr	x8, [x8, #0xf0]
00000000005f9dcc	mov	x0, x21
00000000005f9dd0	mov	x1, x20
00000000005f9dd4	blr	x8
00000000005f9dd8	mov	x24, x0
00000000005f9ddc	ldr	x8, [x21, #0xf58]
00000000005f9de0	ldr	x0, [x8, #0x118]
00000000005f9de4	ldr	x8, [x0]
00000000005f9de8	ldr	x8, [x8, #0xf0]
00000000005f9dec	mov	x1, x19
00000000005f9df0	blr	x8
00000000005f9df4	mov	x25, x0
00000000005f9df8	ldr	x8, [x21, #0xf50]
00000000005f9dfc	ldrb	w8, [x8]
00000000005f9e00	tbnz	w8, #0x0, 0x5f9e88
00000000005f9e04	ldr	x8, [x27]
00000000005f9e08	ldr	x0, [x8, #0x118]
00000000005f9e0c	ldr	x8, [x0]
00000000005f9e10	ldr	x8, [x8, #0xa8]
00000000005f9e14	mov	x1, x19
00000000005f9e18	blr	x8
00000000005f9e1c	sub	w8, w0, #0x2
00000000005f9e20	add	w9, w25, #0x2
00000000005f9e24	cmp	w0, #0x1
; ... (truncated 681 instructions)
```

### `AbasQuery::HasDifferingConstraintsOrQueryAtom(int)`

- **符号原名**：`__ZN9AbasQuery34HasDifferingConstraintsOrQueryAtomEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：851 行

```asm
00000000005fdb30	sub	sp, sp, #0x80
00000000005fdb34	stp	x28, x27, [sp, #0x20]
00000000005fdb38	stp	x26, x25, [sp, #0x30]
00000000005fdb3c	stp	x24, x23, [sp, #0x40]
00000000005fdb40	stp	x22, x21, [sp, #0x50]
00000000005fdb44	stp	x20, x19, [sp, #0x60]
00000000005fdb48	stp	x29, x30, [sp, #0x70]
00000000005fdb4c	add	x29, sp, #0x70
00000000005fdb50	mov	x19, x0
00000000005fdb54	str	w1, [sp, #0xc]
00000000005fdb58	ldr	w8, [x0, #0xf48]
00000000005fdb5c	cbnz	w8, 0x5fe764
00000000005fdb60	str	w1, [sp, #0x4]
00000000005fdb64	mov	w8, #-0x1
00000000005fdb68	str	w8, [x19, #0xf48]
00000000005fdb6c	mov	w8, #0x1
00000000005fdb70	strb	w8, [x19, #0xf4c]
00000000005fdb74	ldr	x8, [x19, #0x458]
00000000005fdb78	add	x0, x8, #0x58
00000000005fdb7c	mov	w1, #-0x1
00000000005fdb80	bl	__ZNK5ccSet7NextMemEi
00000000005fdb84	cmn	w0, #0x1
00000000005fdb88	b.eq	0x5fe304
00000000005fdb8c	mov	x21, x0
00000000005fdb90	add	x20, sp, #0x8
00000000005fdb94	adrp	x24, 935 ; 0x9a4000
00000000005fdb98	ldr	x24, [x24, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000005fdb9c	mov	x22, #0x1fffffffffffffff
00000000005fdba0	ldr	x0, [x19, #0x448]
00000000005fdba4	ldr	x8, [x0]
00000000005fdba8	ldr	x8, [x8, #0x198]
00000000005fdbac	mov	x1, x21
00000000005fdbb0	blr	x8
00000000005fdbb4	ldr	x8, [x0]
00000000005fdbb8	ldr	x8, [x8, #0x40]
00000000005fdbbc	blr	x8
00000000005fdbc0	mov	x25, x0
00000000005fdbc4	ldr	x0, [x19, #0x448]
00000000005fdbc8	ldr	x8, [x0]
00000000005fdbcc	ldr	x8, [x8, #0x198]
00000000005fdbd0	mov	x1, x21
00000000005fdbd4	blr	x8
00000000005fdbd8	cbz	w25, 0x5fdd1c
00000000005fdbdc	adrp	x1, 984 ; 0x9d5000
00000000005fdbe0	add	x1, x1, #0x808
00000000005fdbe4	adrp	x2, 984 ; 0x9d5000
00000000005fdbe8	add	x2, x2, #0xc20
00000000005fdbec	mov	x3, #0x0
00000000005fdbf0	bl	0x889340 ; symbol stub for: ___dynamic_cast
00000000005fdbf4	cbz	x0, 0x5fe870
00000000005fdbf8	mov	x26, x0
00000000005fdbfc	ldr	w8, [x0, #0xb0]
00000000005fdc00	cmn	w8, #0x1
00000000005fdc04	b.eq	0x5fe2e8
00000000005fdc08	ldr	x8, [x19, #0xf40]
00000000005fdc0c	cbnz	x8, 0x5fdc2c
00000000005fdc10	mov	w0, #0x18
00000000005fdc14	bl	0x889298 ; symbol stub for: __Znwm
00000000005fdc18	str	xzr, [x0, #0x10]
00000000005fdc1c	mov	x8, x0
00000000005fdc20	str	xzr, [x8, #0x8]!
00000000005fdc24	str	x8, [x0]
00000000005fdc28	str	x0, [x19, #0xf40]
00000000005fdc2c	add	x27, x26, #0x60
00000000005fdc30	mov	x0, x27
00000000005fdc34	mov	w1, #-0x1
00000000005fdc38	bl	__ZNK5ccSet7NextMemEi
00000000005fdc3c	str	w0, [sp, #0x8]
00000000005fdc40	cmn	w0, #0x1
00000000005fdc44	b.eq	0x5fe2e8
00000000005fdc48	ldr	x0, [x19, #0xf40]
00000000005fdc4c	str	x20, [sp, #0x18]
00000000005fdc50	add	x1, sp, #0x8
00000000005fdc54	add	x3, sp, #0x18
00000000005fdc58	add	x4, sp, #0x10
00000000005fdc5c	mov	x2, x24
00000000005fdc60	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_6vectorIPK8ccObjectNS_9allocatorIS5_EEEEEENS_19__map_value_compareIiS9_NS_4lessIiEELb1EEENS6_IS9_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSK_IJEEEEEENS_4pairINS_15__tree_iteratorIS9_PNS_11__tree_nodeIS9_PvEElEEbEERKT_DpOT0_
00000000005fdc64	mov	x28, x0
00000000005fdc68	ldr	x9, [x0, #0x30]
00000000005fdc6c	ldr	x8, [x0, #0x38]!
00000000005fdc70	cmp	x9, x8
00000000005fdc74	b.hs	0x5fdc84
00000000005fdc78	str	x26, [x9], #0x8
00000000005fdc7c	str	x9, [x28, #0x30]
00000000005fdc80	b	0x5fdd10
00000000005fdc84	add	x25, x28, #0x28
00000000005fdc88	ldr	x10, [x25]
00000000005fdc8c	sub	x9, x9, x10
00000000005fdc90	asr	x23, x9, #3
00000000005fdc94	add	x9, x23, #0x1
00000000005fdc98	lsr	x11, x9, #61
00000000005fdc9c	cbnz	x11, 0x5fe860
00000000005fdca0	sub	x8, x8, x10
00000000005fdca4	asr	x10, x8, #2
00000000005fdca8	cmp	x10, x9
00000000005fdcac	csel	x9, x10, x9, hi
00000000005fdcb0	mov	x10, #0x7ffffffffffffff8
00000000005fdcb4	cmp	x8, x10
00000000005fdcb8	csel	x1, x9, x22, lo
00000000005fdcbc	cbz	x1, 0x5fdcc8
00000000005fdcc0	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIPK8ccObjectEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS8_m
00000000005fdcc4	b	0x5fdccc
00000000005fdcc8	mov	x0, #0x0
00000000005fdccc	add	x9, x0, x23, lsl #3
00000000005fdcd0	mov	x10, x9
00000000005fdcd4	str	x26, [x10], #0x8
00000000005fdcd8	ldp	x11, x8, [x28, #0x28]
00000000005fdcdc	cmp	x8, x11
00000000005fdce0	b.eq	0x5fdcf8
00000000005fdce4	ldr	x12, [x8, #-0x8]!
00000000005fdce8	str	x12, [x9, #-0x8]!
00000000005fdcec	cmp	x8, x11
00000000005fdcf0	b.ne	0x5fdce4
00000000005fdcf4	ldr	x8, [x25]
00000000005fdcf8	add	x11, x0, x1, lsl #3
00000000005fdcfc	stp	x9, x10, [x28, #0x28]
00000000005fdd00	str	x11, [x28, #0x38]
00000000005fdd04	cbz	x8, 0x5fdd10
00000000005fdd08	mov	x0, x8
00000000005fdd0c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005fdd10	ldr	w1, [sp, #0x8]
00000000005fdd14	mov	x0, x27
00000000005fdd18	b	0x5fdc38
00000000005fdd1c	ldr	x8, [x0]
00000000005fdd20	ldr	x8, [x8, #0x48]
00000000005fdd24	blr	x8
00000000005fdd28	mov	x25, x0
00000000005fdd2c	ldr	x0, [x19, #0x448]
00000000005fdd30	ldr	x8, [x0]
00000000005fdd34	ldr	x8, [x8, #0x198]
00000000005fdd38	mov	x1, x21
00000000005fdd3c	blr	x8
00000000005fdd40	cbz	w25, 0x5fde84
00000000005fdd44	adrp	x1, 984 ; 0x9d5000
00000000005fdd48	add	x1, x1, #0x808
00000000005fdd4c	adrp	x2, 984 ; 0x9d5000
00000000005fdd50	add	x2, x2, #0xcb0
00000000005fdd54	mov	x3, #0x0
00000000005fdd58	bl	0x889340 ; symbol stub for: ___dynamic_cast
00000000005fdd5c	cbz	x0, 0x5fe870
00000000005fdd60	mov	x26, x0
00000000005fdd64	ldr	w8, [x0, #0xb0]
00000000005fdd68	cmn	w8, #0x1
00000000005fdd6c	b.eq	0x5fe2e8
00000000005fdd70	ldr	x8, [x19, #0xf40]
00000000005fdd74	cbnz	x8, 0x5fdd94
00000000005fdd78	mov	w0, #0x18
00000000005fdd7c	bl	0x889298 ; symbol stub for: __Znwm
00000000005fdd80	str	xzr, [x0, #0x10]
00000000005fdd84	mov	x8, x0
00000000005fdd88	str	xzr, [x8, #0x8]!
00000000005fdd8c	str	x8, [x0]
00000000005fdd90	str	x0, [x19, #0xf40]
00000000005fdd94	add	x27, x26, #0x60
00000000005fdd98	mov	x0, x27
00000000005fdd9c	mov	w1, #-0x1
00000000005fdda0	bl	__ZNK5ccSet7NextMemEi
00000000005fdda4	str	w0, [sp, #0x8]
00000000005fdda8	cmn	w0, #0x1
00000000005fddac	b.eq	0x5fe2e8
00000000005fddb0	ldr	x0, [x19, #0xf40]
00000000005fddb4	str	x20, [sp, #0x18]
00000000005fddb8	add	x1, sp, #0x8
00000000005fddbc	add	x3, sp, #0x18
00000000005fddc0	add	x4, sp, #0x10
00000000005fddc4	mov	x2, x24
00000000005fddc8	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_6vectorIPK8ccObjectNS_9allocatorIS5_EEEEEENS_19__map_value_compareIiS9_NS_4lessIiEELb1EEENS6_IS9_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSK_IJEEEEEENS_4pairINS_15__tree_iteratorIS9_PNS_11__tree_nodeIS9_PvEElEEbEERKT_DpOT0_
00000000005fddcc	mov	x28, x0
00000000005fddd0	ldr	x9, [x0, #0x30]
00000000005fddd4	ldr	x8, [x0, #0x38]!
00000000005fddd8	cmp	x9, x8
00000000005fdddc	b.hs	0x5fddec
00000000005fdde0	str	x26, [x9], #0x8
00000000005fdde4	str	x9, [x28, #0x30]
00000000005fdde8	b	0x5fde78
00000000005fddec	add	x25, x28, #0x28
00000000005fddf0	ldr	x10, [x25]
00000000005fddf4	sub	x9, x9, x10
00000000005fddf8	asr	x23, x9, #3
00000000005fddfc	add	x9, x23, #0x1
00000000005fde00	lsr	x11, x9, #61
00000000005fde04	cbnz	x11, 0x5fe860
00000000005fde08	sub	x8, x8, x10
00000000005fde0c	asr	x10, x8, #2
00000000005fde10	cmp	x10, x9
00000000005fde14	csel	x9, x10, x9, hi
00000000005fde18	mov	x10, #0x7ffffffffffffff8
00000000005fde1c	cmp	x8, x10
00000000005fde20	csel	x1, x9, x22, lo
00000000005fde24	cbz	x1, 0x5fde30
00000000005fde28	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIPK8ccObjectEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS8_m
00000000005fde2c	b	0x5fde34
00000000005fde30	mov	x0, #0x0
00000000005fde34	add	x9, x0, x23, lsl #3
00000000005fde38	mov	x10, x9
00000000005fde3c	str	x26, [x10], #0x8
00000000005fde40	ldp	x11, x8, [x28, #0x28]
00000000005fde44	cmp	x8, x11
00000000005fde48	b.eq	0x5fde60
00000000005fde4c	ldr	x12, [x8, #-0x8]!
00000000005fde50	str	x12, [x9, #-0x8]!
00000000005fde54	cmp	x8, x11
00000000005fde58	b.ne	0x5fde4c
00000000005fde5c	ldr	x8, [x25]
00000000005fde60	add	x11, x0, x1, lsl #3
00000000005fde64	stp	x9, x10, [x28, #0x28]
00000000005fde68	str	x11, [x28, #0x38]
00000000005fde6c	cbz	x8, 0x5fde78
00000000005fde70	mov	x0, x8
00000000005fde74	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005fde78	ldr	w1, [sp, #0x8]
00000000005fde7c	mov	x0, x27
00000000005fde80	b	0x5fdda0
00000000005fde84	ldr	x8, [x0]
00000000005fde88	ldr	x8, [x8, #0x50]
00000000005fde8c	blr	x8
00000000005fde90	cbz	w0, 0x5fe2e8
00000000005fde94	ldr	x0, [x19, #0x448]
00000000005fde98	ldr	x8, [x0]
00000000005fde9c	ldr	x8, [x8, #0x198]
00000000005fdea0	mov	x1, x21
00000000005fdea4	blr	x8
00000000005fdea8	mov	x26, x0
00000000005fdeac	mov	x25, x0
00000000005fdeb0	ldr	w8, [x25, #0x64]!
00000000005fdeb4	cmn	w8, #0x1
00000000005fdeb8	b.eq	0x5fdfa4
00000000005fdebc	ldr	x0, [x19, #0xf40]
00000000005fdec0	cbnz	x0, 0x5fdee0
00000000005fdec4	mov	w0, #0x18
00000000005fdec8	bl	0x889298 ; symbol stub for: __Znwm
00000000005fdecc	str	xzr, [x0, #0x10]
00000000005fded0	mov	x8, x0
00000000005fded4	str	xzr, [x8, #0x8]!
00000000005fded8	str	x8, [x0]
00000000005fdedc	str	x0, [x19, #0xf40]
00000000005fdee0	str	x25, [sp, #0x18]
00000000005fdee4	add	x3, sp, #0x18
00000000005fdee8	add	x4, sp, #0x8
00000000005fdeec	mov	x1, x25
00000000005fdef0	mov	x2, x24
00000000005fdef4	bl	__ZNSt3__16__treeINS_12__value_typeIiNS_6vectorIPK8ccObjectNS_9allocatorIS5_EEEEEENS_19__map_value_compareIiS9_NS_4lessIiEELb1EEENS6_IS9_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSK_IJEEEEEENS_4pairINS_15__tree_iteratorIS9_PNS_11__tree_nodeIS9_PvEElEEbEERKT_DpOT0_
00000000005fdef8	mov	x27, x0
00000000005fdefc	ldr	x9, [x0, #0x30]
00000000005fdf00	ldr	x8, [x0, #0x38]!
00000000005fdf04	cmp	x9, x8
00000000005fdf08	b.hs	0x5fdf18
00000000005fdf0c	str	x26, [x9], #0x8
00000000005fdf10	str	x9, [x27, #0x30]
00000000005fdf14	b	0x5fdfa4
; ... (truncated 601 instructions)
```

### `AbasQuery::CheckTautomericRegions()`

- **符号原名**：`__ZN9AbasQuery22CheckTautomericRegionsEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：610 行

```asm
00000000005fb94c	stp	x28, x27, [sp, #-0x60]!
00000000005fb950	stp	x26, x25, [sp, #0x10]
00000000005fb954	stp	x24, x23, [sp, #0x20]
00000000005fb958	stp	x22, x21, [sp, #0x30]
00000000005fb95c	stp	x20, x19, [sp, #0x40]
00000000005fb960	stp	x29, x30, [sp, #0x50]
00000000005fb964	add	x29, sp, #0x50
00000000005fb968	sub	sp, sp, #0x320
00000000005fb96c	mov	x19, x0
00000000005fb970	ldr	x0, [x0, #0x448]
00000000005fb974	mov	w1, #0x0
00000000005fb978	bl	__ZNK10ccMolecule19GetTautomerAnalysisEb
00000000005fb97c	ldr	x8, [x19]
00000000005fb980	ldr	x8, [x8, #0x178]
00000000005fb984	mov	x0, x19
00000000005fb988	blr	x8
00000000005fb98c	mov	x20, x0
00000000005fb990	ldr	x8, [x19, #0xf58]
00000000005fb994	ldr	x0, [x8, #0x118]
00000000005fb998	ldr	x8, [x0]
00000000005fb99c	ldr	x8, [x8, #0x178]
00000000005fb9a0	blr	x8
00000000005fb9a4	mov	x21, x0
00000000005fb9a8	sub	x0, x29, #0xa8
00000000005fb9ac	mov	w1, #-0x1
00000000005fb9b0	bl	__ZN5ccSetC1Ei
00000000005fb9b4	sub	x0, x29, #0x100
00000000005fb9b8	mov	w1, #-0x1
00000000005fb9bc	bl	__ZN5ccSetC1Ei
00000000005fb9c0	ldr	x22, [x20]
00000000005fb9c4	ldr	x8, [x20, #0x8]
00000000005fb9c8	cmp	x22, x8
00000000005fb9cc	b.eq	0x5fb9e4
00000000005fb9d0	add	x1, x22, #0xb0
00000000005fb9d4	sub	x0, x29, #0xa8
00000000005fb9d8	bl	__ZN5ccSetpLERKS_
00000000005fb9dc	add	x22, x22, #0x278
00000000005fb9e0	b	0x5fb9c4
00000000005fb9e4	ldr	x22, [x21]
00000000005fb9e8	ldr	x8, [x21, #0x8]
00000000005fb9ec	cmp	x22, x8
00000000005fb9f0	b.eq	0x5fba08
00000000005fb9f4	add	x1, x22, #0xb0
00000000005fb9f8	sub	x0, x29, #0x100
00000000005fb9fc	bl	__ZN5ccSetpLERKS_
00000000005fba00	add	x22, x22, #0x278
00000000005fba04	b	0x5fb9e8
00000000005fba08	add	x21, x19, #0x4b0
00000000005fba0c	ldr	w8, [x19, #0x500]
00000000005fba10	cmn	w8, #0x1
00000000005fba14	b.eq	0x5fbe28
00000000005fba18	add	x0, sp, #0x218
00000000005fba1c	mov	w1, #-0x1
00000000005fba20	bl	__ZN5ccSetC1Ei
00000000005fba24	mov	x0, x21
00000000005fba28	mov	w1, #-0x1
00000000005fba2c	bl	__ZNK5ccSet7NextMemEi
00000000005fba30	mov	x22, x0
00000000005fba34	cmn	w22, #0x1
00000000005fba38	b.eq	0x5fbad8
00000000005fba3c	ldr	x8, [x19]
00000000005fba40	ldr	x8, [x8, #0x98]
00000000005fba44	mov	x0, x19
00000000005fba48	mov	x1, x22
00000000005fba4c	mov	w2, #0x0
00000000005fba50	blr	x8
00000000005fba54	ldrsw	x10, [x19, #0xa58]
00000000005fba58	ldr	w11, [x19, #0xb88]
00000000005fba5c	cmp	w10, w11
00000000005fba60	b.ge	0x5fbac4
00000000005fba64	ldr	x9, [x19, #0xd20]
00000000005fba68	lsl	x8, x10, #2
00000000005fba6c	sub	w10, w11, w10
00000000005fba70	ldr	w11, [x9, x8]
00000000005fba74	cmp	w11, w0
00000000005fba78	b.eq	0x5fba8c
00000000005fba7c	add	x8, x8, #0x4
00000000005fba80	subs	w10, w10, #0x1
00000000005fba84	b.ne	0x5fba70
00000000005fba88	b	0x5fbac4
00000000005fba8c	ldr	x9, [x19, #0xd38]
00000000005fba90	ldr	w8, [x9, x8]
00000000005fba94	cmn	w8, #0x1
00000000005fba98	b.eq	0x5fbac4
00000000005fba9c	ldr	x8, [x19]
00000000005fbaa0	ldr	x8, [x8, #0x98]
00000000005fbaa4	mov	x0, x19
00000000005fbaa8	mov	x1, x22
00000000005fbaac	mov	w2, #0x0
00000000005fbab0	blr	x8
00000000005fbab4	mov	x1, x0
00000000005fbab8	add	x0, sp, #0x218
00000000005fbabc	mov	w2, #0x1
00000000005fbac0	bl	__ZN5ccSet6SetMemEib
00000000005fbac4	mov	x0, x21
00000000005fbac8	mov	x1, x22
00000000005fbacc	bl	__ZNK5ccSet7NextMemEi
00000000005fbad0	mov	x22, x0
00000000005fbad4	b	0x5fba34
00000000005fbad8	ldr	x22, [x20]
00000000005fbadc	ldr	x8, [x20, #0x8]
00000000005fbae0	cmp	x22, x8
00000000005fbae4	b.eq	0x5fbafc
00000000005fbae8	add	x1, x22, #0x58
00000000005fbaec	add	x0, sp, #0x218
00000000005fbaf0	bl	__ZN5ccSetmIERKS_
00000000005fbaf4	add	x22, x22, #0x278
00000000005fbaf8	b	0x5fbadc
00000000005fbafc	add	x0, sp, #0x218
00000000005fbb00	mov	w1, #-0x1
00000000005fbb04	bl	__ZNK5ccSet7NextMemEi
00000000005fbb08	mov	x22, x0
00000000005fbb0c	cmn	w22, #0x1
00000000005fbb10	b.eq	0x5fbe20
00000000005fbb14	ldr	x8, [x19]
00000000005fbb18	ldr	x8, [x8, #0x58]
00000000005fbb1c	mov	x0, x19
00000000005fbb20	mov	x1, x22
00000000005fbb24	blr	x8
00000000005fbb28	add	x8, sp, #0x1c0
00000000005fbb2c	mov	x1, x21
00000000005fbb30	bl	__ZNK5ccSetanERKS_
00000000005fbb34	ldrsw	x10, [x19, #0xa58]
00000000005fbb38	ldr	w11, [x19, #0xb88]
00000000005fbb3c	cmp	w10, w11
00000000005fbb40	b.ge	0x5fbb68
00000000005fbb44	ldr	x9, [x19, #0xd20]
00000000005fbb48	lsl	x8, x10, #2
00000000005fbb4c	sub	w10, w11, w10
00000000005fbb50	ldr	w11, [x9, x8]
00000000005fbb54	cmp	w11, w22
00000000005fbb58	b.eq	0x5fbb70
00000000005fbb5c	add	x8, x8, #0x4
00000000005fbb60	subs	w10, w10, #0x1
00000000005fbb64	b.ne	0x5fbb50
00000000005fbb68	mov	w23, #-0x1
00000000005fbb6c	b	0x5fbb78
00000000005fbb70	ldr	x9, [x19, #0xd38]
00000000005fbb74	ldr	w23, [x9, x8]
00000000005fbb78	add	x0, sp, #0x168
00000000005fbb7c	mov	w1, #-0x1
00000000005fbb80	bl	__ZN5ccSetC1Ei
00000000005fbb84	ldr	x8, [x19, #0xf58]
00000000005fbb88	ldr	x0, [x8, #0x118]
00000000005fbb8c	ldr	x8, [x0]
00000000005fbb90	ldr	x8, [x8, #0x58]
00000000005fbb94	mov	x1, x23
00000000005fbb98	blr	x8
00000000005fbb9c	mov	x24, x0
00000000005fbba0	ldr	x8, [x19, #0xf58]
00000000005fbba4	ldr	x0, [x8, #0x118]
00000000005fbba8	ldr	x8, [x0]
00000000005fbbac	ldr	x8, [x8, #0x58]
00000000005fbbb0	mov	x1, x23
00000000005fbbb4	blr	x8
00000000005fbbb8	mov	x0, x24
00000000005fbbbc	mov	w1, #-0x1
00000000005fbbc0	bl	__ZNK5ccSet7NextMemEi
00000000005fbbc4	mov	x24, x0
00000000005fbbc8	cmn	w24, #0x1
00000000005fbbcc	b.eq	0x5fbc28
00000000005fbbd0	ldr	x8, [x19, #0xf58]
00000000005fbbd4	ldr	x0, [x8, #0x118]
00000000005fbbd8	ldr	x8, [x0]
00000000005fbbdc	ldr	x8, [x8, #0x80]
00000000005fbbe0	mov	x1, x24
00000000005fbbe4	blr	x8
00000000005fbbe8	cmp	w0, #0x1
00000000005fbbec	b.ne	0x5fbc00
00000000005fbbf0	add	x0, sp, #0x168
00000000005fbbf4	mov	x1, x24
00000000005fbbf8	mov	w2, #0x1
00000000005fbbfc	bl	__ZN5ccSet6SetMemEib
00000000005fbc00	ldr	x8, [x19, #0xf58]
00000000005fbc04	ldr	x0, [x8, #0x118]
00000000005fbc08	ldr	x8, [x0]
00000000005fbc0c	ldr	x8, [x8, #0x58]
00000000005fbc10	mov	x1, x23
00000000005fbc14	blr	x8
00000000005fbc18	mov	x1, x24
00000000005fbc1c	bl	__ZNK5ccSet7NextMemEi
00000000005fbc20	mov	x24, x0
00000000005fbc24	b	0x5fbbc8
00000000005fbc28	ldr	x8, [x19]
00000000005fbc2c	ldr	x8, [x8, #0x58]
00000000005fbc30	mov	x0, x19
00000000005fbc34	mov	x1, x22
00000000005fbc38	blr	x8
00000000005fbc3c	mov	x24, x0
00000000005fbc40	ldr	x8, [x19]
00000000005fbc44	ldr	x8, [x8, #0x58]
00000000005fbc48	mov	x0, x19
00000000005fbc4c	mov	x1, x22
00000000005fbc50	blr	x8
00000000005fbc54	mov	x0, x24
00000000005fbc58	mov	w1, #-0x1
00000000005fbc5c	bl	__ZNK5ccSet7NextMemEi
00000000005fbc60	mov	x24, x0
00000000005fbc64	cmn	w24, #0x1
00000000005fbc68	b.eq	0x5fbd40
00000000005fbc6c	mov	x0, x21
00000000005fbc70	mov	x1, x24
00000000005fbc74	bl	__ZNK5ccSet5IsMemEi
00000000005fbc78	tbnz	w0, #0x0, 0x5fbd1c
00000000005fbc7c	ldrsw	x10, [x19, #0xa58]
00000000005fbc80	ldr	w11, [x19, #0xb88]
00000000005fbc84	cmp	w10, w11
00000000005fbc88	b.ge	0x5fbcb0
00000000005fbc8c	ldr	x9, [x19, #0xd20]
00000000005fbc90	lsl	x8, x10, #2
00000000005fbc94	sub	w10, w11, w10
00000000005fbc98	ldr	w11, [x9, x8]
00000000005fbc9c	cmp	w11, w24
00000000005fbca0	b.eq	0x5fbcb8
00000000005fbca4	add	x8, x8, #0x4
00000000005fbca8	subs	w10, w10, #0x1
00000000005fbcac	b.ne	0x5fbc98
00000000005fbcb0	mov	w1, #-0x1
00000000005fbcb4	b	0x5fbcc0
00000000005fbcb8	ldr	x9, [x19, #0xd38]
00000000005fbcbc	ldr	w1, [x9, x8]
00000000005fbcc0	add	x0, sp, #0x168
00000000005fbcc4	bl	__ZNK5ccSet5IsMemEi
00000000005fbcc8	cbz	w0, 0x5fbd1c
00000000005fbccc	ldrsw	x10, [x19, #0xa58]
00000000005fbcd0	ldr	w11, [x19, #0xb88]
00000000005fbcd4	cmp	w10, w11
00000000005fbcd8	b.ge	0x5fbd00
00000000005fbcdc	ldr	x9, [x19, #0xd20]
00000000005fbce0	lsl	x8, x10, #2
00000000005fbce4	sub	w10, w11, w10
00000000005fbce8	ldr	w11, [x9, x8]
00000000005fbcec	cmp	w11, w24
00000000005fbcf0	b.eq	0x5fbd08
00000000005fbcf4	add	x8, x8, #0x4
00000000005fbcf8	subs	w10, w10, #0x1
00000000005fbcfc	b.ne	0x5fbce8
00000000005fbd00	mov	w1, #-0x1
00000000005fbd04	b	0x5fbd10
00000000005fbd08	ldr	x9, [x19, #0xd38]
00000000005fbd0c	ldr	w1, [x9, x8]
00000000005fbd10	add	x0, sp, #0x168
00000000005fbd14	mov	w2, #0x0
00000000005fbd18	bl	__ZN5ccSet6SetMemEib
00000000005fbd1c	ldr	x8, [x19]
00000000005fbd20	ldr	x8, [x8, #0x58]
00000000005fbd24	mov	x0, x19
00000000005fbd28	mov	x1, x22
00000000005fbd2c	blr	x8
00000000005fbd30	mov	x1, x24
; ... (truncated 360 instructions)
```

### `AbasQuery::BondMatch(int, int) const`

- **符号原名**：`__ZNK9AbasQuery9BondMatchEii`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：574 行

```asm
0000000000602bb8	sub	sp, sp, #0xe0
0000000000602bbc	stp	x28, x27, [sp, #0x80]
0000000000602bc0	stp	x26, x25, [sp, #0x90]
0000000000602bc4	stp	x24, x23, [sp, #0xa0]
0000000000602bc8	stp	x22, x21, [sp, #0xb0]
0000000000602bcc	stp	x20, x19, [sp, #0xc0]
0000000000602bd0	stp	x29, x30, [sp, #0xd0]
0000000000602bd4	add	x29, sp, #0xd0
0000000000602bd8	mov	x19, x2
0000000000602bdc	mov	x20, x1
0000000000602be0	mov	x21, x0
0000000000602be4	ldr	x8, [x0, #0x868]
0000000000602be8	ldr	w8, [x8, w1, sxtw #2]
0000000000602bec	ldrb	w9, [x0, #0xe7b]
0000000000602bf0	tst	w8, #0x4
0000000000602bf4	ccmp	w9, #0x0, #0x4, ne
0000000000602bf8	orr	w9, w8, #0x40
0000000000602bfc	csel	w27, w8, w9, eq
0000000000602c00	ldr	x8, [x0]
0000000000602c04	ldr	x8, [x8, #0xa0]
0000000000602c08	blr	x8
0000000000602c0c	mov	x26, x0
0000000000602c10	ldr	x8, [x21]
0000000000602c14	ldr	x8, [x8, #0x20]
0000000000602c18	mov	x0, x21
0000000000602c1c	mov	x1, x20
0000000000602c20	blr	x8
0000000000602c24	mov	x22, x0
0000000000602c28	and	w23, w27, #0x40
0000000000602c2c	ldr	x8, [x21]
0000000000602c30	ldr	x8, [x8, #0x40]
0000000000602c34	mov	x0, x21
0000000000602c38	mov	x1, x20
0000000000602c3c	blr	x8
0000000000602c40	mov	x1, x0
0000000000602c44	ldr	x8, [x21]
0000000000602c48	ldr	x8, [x8, #0x80]
0000000000602c4c	mov	x0, x21
0000000000602c50	blr	x8
0000000000602c54	mov	x24, x0
0000000000602c58	ldr	x8, [x21]
0000000000602c5c	ldr	x8, [x8, #0x48]
0000000000602c60	mov	x0, x21
0000000000602c64	mov	x1, x20
0000000000602c68	blr	x8
0000000000602c6c	mov	x1, x0
0000000000602c70	ldr	x8, [x21]
0000000000602c74	ldr	x8, [x8, #0x80]
0000000000602c78	mov	x0, x21
0000000000602c7c	blr	x8
0000000000602c80	mov	x25, x0
0000000000602c84	sub	w8, w24, #0xdc
0000000000602c88	cmp	w8, #0xa
0000000000602c8c	b.hs	0x602c9c
0000000000602c90	mov	w9, #0x219
0000000000602c94	lsr	w8, w9, w8
0000000000602c98	tbnz	w8, #0x0, 0x602cc0
0000000000602c9c	sub	w8, w25, #0xdc
0000000000602ca0	cmp	w8, #0xa
0000000000602ca4	b.hs	0x602cb8
0000000000602ca8	mov	w9, #0x219
0000000000602cac	lsr	w8, w9, w8
0000000000602cb0	and	w8, w8, #0x1
0000000000602cb4	b	0x602cc4
0000000000602cb8	str	wzr, [sp, #0x1c]
0000000000602cbc	b	0x602cc8
0000000000602cc0	mov	w8, #0x1
0000000000602cc4	str	w8, [sp, #0x1c]
0000000000602cc8	orr	w23, w22, w23, lsr #6
0000000000602ccc	ldr	x8, [x21, #0xf58]
0000000000602cd0	ldr	x0, [x8, #0x118]
0000000000602cd4	ldr	x8, [x0]
0000000000602cd8	ldr	x8, [x8, #0xa0]
0000000000602cdc	mov	x1, x19
0000000000602ce0	blr	x8
0000000000602ce4	mov	x22, x0
0000000000602ce8	ldrh	w9, [x21, #0x8e0]
0000000000602cec	ldr	x8, [x21, #0xf58]
0000000000602cf0	ldr	x0, [x8, #0x118]
0000000000602cf4	ldr	x8, [x0]
0000000000602cf8	cmp	w9, #0x30
0000000000602cfc	str	w26, [sp, #0x18]
0000000000602d00	b.lo	0x602d18
0000000000602d04	ldr	x8, [x8, #0x28]
0000000000602d08	blr	x8
0000000000602d0c	mov	x1, x19
0000000000602d10	bl	__ZNK5ccSet5IsMemEi
0000000000602d14	b	0x602d24
0000000000602d18	ldr	x8, [x8, #0x20]
0000000000602d1c	mov	x1, x19
0000000000602d20	blr	x8
0000000000602d24	mov	w8, #0x6
0000000000602d28	cmp	w0, #0x0
0000000000602d2c	csel	w9, w8, w22, ne
0000000000602d30	mov	w8, #0x1
0000000000602d34	str	w9, [sp, #0x14]
0000000000602d38	lsl	w26, w8, w9
0000000000602d3c	ldr	x8, [x21, #0xf58]
0000000000602d40	ldr	x0, [x8, #0x118]
0000000000602d44	ldr	x8, [x0]
0000000000602d48	ldr	x8, [x8, #0x20]
0000000000602d4c	mov	x1, x19
0000000000602d50	blr	x8
0000000000602d54	ldrb	w8, [x21, #0xe7b]
0000000000602d58	stp	w0, w23, [sp, #0xc]
0000000000602d5c	bic	w9, w0, w23
0000000000602d60	cmp	w8, #0x0
0000000000602d64	csel	w23, wzr, w9, ne
0000000000602d68	ldr	x0, [x21, #0x448]
0000000000602d6c	ldr	x8, [x0]
0000000000602d70	ldr	x8, [x8, #0x1a8]
0000000000602d74	str	w20, [sp, #0x24]
0000000000602d78	mov	x1, x20
0000000000602d7c	blr	x8
0000000000602d80	ldr	w8, [x0, #0x20]
0000000000602d84	cmp	w8, #0x7
0000000000602d88	mov	w22, #0xe6
0000000000602d8c	ccmp	w24, w22, #0x4, eq
0000000000602d90	ccmp	w25, w22, #0x4, ne
0000000000602d94	cset	w28, ne
0000000000602d98	ldr	x8, [x21, #0xf58]
0000000000602d9c	ldr	x24, [x8, #0x118]
0000000000602da0	ldr	x8, [x24]
0000000000602da4	ldr	x8, [x8, #0x40]
0000000000602da8	mov	x0, x24
0000000000602dac	mov	x1, x19
0000000000602db0	blr	x8
0000000000602db4	mov	x1, x0
0000000000602db8	ldr	x8, [x24]
0000000000602dbc	ldr	x8, [x8, #0x80]
0000000000602dc0	mov	x0, x24
0000000000602dc4	blr	x8
0000000000602dc8	mov	x24, x0
0000000000602dcc	ldr	x8, [x21, #0xf58]
0000000000602dd0	ldr	x25, [x8, #0x118]
0000000000602dd4	ldr	x8, [x25]
0000000000602dd8	ldr	x8, [x8, #0x48]
0000000000602ddc	mov	x0, x25
0000000000602de0	mov	x1, x19
0000000000602de4	blr	x8
0000000000602de8	mov	x1, x0
0000000000602dec	ldr	x8, [x25]
0000000000602df0	ldr	x8, [x8, #0x80]
0000000000602df4	mov	x0, x25
0000000000602df8	blr	x8
0000000000602dfc	mov	x25, x0
0000000000602e00	and	w20, w26, #0x20
0000000000602e04	ldr	x8, [x21, #0xf58]
0000000000602e08	ldr	x0, [x8, #0x118]
0000000000602e0c	ldr	x8, [x0]
0000000000602e10	ldr	x8, [x8, #0xd8]
0000000000602e14	str	w19, [sp, #0x20]
0000000000602e18	mov	x1, x19
0000000000602e1c	blr	x8
0000000000602e20	tbnz	w27, #0x5, 0x602e38
0000000000602e24	cbz	w20, 0x602e70
0000000000602e28	eor	w8, w28, #0x1
0000000000602e2c	tbnz	w8, #0x0, 0x602e70
0000000000602e30	mov	w0, #0x1
0000000000602e34	b	0x602eac
0000000000602e38	cmp	w20, #0x0
0000000000602e3c	cset	w8, eq
0000000000602e40	cmp	w25, #0xe6
0000000000602e44	ccmp	w24, w22, #0x4, ne
0000000000602e48	ccmp	w0, #0x7, #0x0, ne
0000000000602e4c	mov	w0, #0x1
0000000000602e50	b.eq	0x602eac
0000000000602e54	eor	w9, w28, #0x1
0000000000602e58	orr	w8, w8, w9
0000000000602e5c	tbz	w8, #0x0, 0x602eac
0000000000602e60	cbnz	w20, 0x602e70
0000000000602e64	tbz	w26, #0x2, 0x602e70
0000000000602e68	orr	w26, w26, #0x20
0000000000602e6c	b	0x602e8c
0000000000602e70	and	w8, w26, #0x4
0000000000602e74	tst	w27, #0x4
0000000000602e78	cset	w9, eq
0000000000602e7c	orr	w8, w9, w8, lsr #2
0000000000602e80	cmp	w8, #0x0
0000000000602e84	csel	w8, wzr, w20, ne
0000000000602e88	orr	w27, w27, w8
0000000000602e8c	eor	w8, w23, #0x1
0000000000602e90	ldp	w9, w28, [sp, #0x1c]
0000000000602e94	orr	w8, w9, w8
0000000000602e98	ldr	w20, [sp, #0x24]
0000000000602e9c	tbnz	w8, #0x0, 0x602ecc
0000000000602ea0	ldr	w8, [sp, #0x18]
0000000000602ea4	cbz	w8, 0x602ecc
0000000000602ea8	mov	w0, #0x0
0000000000602eac	ldp	x29, x30, [sp, #0xd0]
0000000000602eb0	ldp	x20, x19, [sp, #0xc0]
0000000000602eb4	ldp	x22, x21, [sp, #0xb0]
0000000000602eb8	ldp	x24, x23, [sp, #0xa0]
0000000000602ebc	ldp	x26, x25, [sp, #0x90]
0000000000602ec0	ldp	x28, x27, [sp, #0x80]
0000000000602ec4	add	sp, sp, #0xe0
0000000000602ec8	ret
0000000000602ecc	ldr	w8, [sp, #0x14]
0000000000602ed0	cmp	w8, #0x7
0000000000602ed4	b.ne	0x602f4c
0000000000602ed8	ldr	x8, [x21, #0xf58]
0000000000602edc	ldr	x0, [x8, #0x118]
0000000000602ee0	ldr	x8, [x0]
0000000000602ee4	ldr	x8, [x8, #0x108]
0000000000602ee8	mov	x1, x28
0000000000602eec	blr	x8
0000000000602ef0	mov	x1, x0
0000000000602ef4	add	x0, sp, #0x28
0000000000602ef8	bl	__ZN5ccSetC1ERKS_
0000000000602efc	add	x0, sp, #0x28
0000000000602f00	mov	w1, #-0x1
0000000000602f04	bl	__ZNK5ccSet7NextMemEi
0000000000602f08	mov	x23, x0
0000000000602f0c	cmn	w0, #0x1
0000000000602f10	b.eq	0x602f40
0000000000602f14	mov	w26, #0x0
0000000000602f18	mov	w19, #0x1
0000000000602f1c	add	x0, sp, #0x28
0000000000602f20	mov	x1, x23
0000000000602f24	bl	__ZNK5ccSet7NextMemEi
0000000000602f28	lsl	w8, w19, w23
0000000000602f2c	orr	w26, w26, w8
0000000000602f30	mov	x23, x0
0000000000602f34	cmn	w0, #0x1
0000000000602f38	b.ne	0x602f1c
0000000000602f3c	b	0x602f44
0000000000602f40	mov	w26, #0x0
0000000000602f44	add	x0, sp, #0x28
0000000000602f48	bl	__ZN5ccSetD1Ev
0000000000602f4c	ldrb	w8, [x21, #0xe79]
0000000000602f50	cbz	w8, 0x602f88
0000000000602f54	ldr	x8, [x21]
0000000000602f58	ldr	x8, [x8, #0xa0]
0000000000602f5c	mov	x0, x21
0000000000602f60	mov	x1, x20
0000000000602f64	blr	x8
0000000000602f68	cmp	w0, #0x7
0000000000602f6c	b.eq	0x603040
0000000000602f70	ldr	x8, [x21]
0000000000602f74	ldr	x8, [x8, #0xa0]
0000000000602f78	mov	x0, x21
0000000000602f7c	mov	x1, x20
0000000000602f80	blr	x8
0000000000602f84	cbz	w0, 0x603040
0000000000602f88	ldrb	w8, [x21, #0xe7b]
0000000000602f8c	cbz	w8, 0x60305c
0000000000602f90	ldr	x8, [x21, #0xf58]
0000000000602f94	ldr	x8, [x8, #0x118]
0000000000602f98	add	x0, x8, #0x2e8
0000000000602f9c	mov	x1, x28
; ... (truncated 324 instructions)
```

### `AbasQuery::Check3dConstraints()`

- **符号原名**：`__ZN9AbasQuery18Check3dConstraintsEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：552 行

```asm
00000000005ffab8	stp	d15, d14, [sp, #-0xa0]!
00000000005ffabc	stp	d13, d12, [sp, #0x10]
00000000005ffac0	stp	d11, d10, [sp, #0x20]
00000000005ffac4	stp	d9, d8, [sp, #0x30]
00000000005ffac8	stp	x28, x27, [sp, #0x40]
00000000005ffacc	stp	x26, x25, [sp, #0x50]
00000000005ffad0	stp	x24, x23, [sp, #0x60]
00000000005ffad4	stp	x22, x21, [sp, #0x70]
00000000005ffad8	stp	x20, x19, [sp, #0x80]
00000000005ffadc	stp	x29, x30, [sp, #0x90]
00000000005ffae0	add	x29, sp, #0x90
00000000005ffae4	sub	sp, sp, #0x190
00000000005ffae8	mov	x19, x0
00000000005ffaec	ldr	x8, [x0]
00000000005ffaf0	ldr	x8, [x8, #0x170]
00000000005ffaf4	blr	x8
00000000005ffaf8	ldp	x8, x9, [x0]
00000000005ffafc	cmp	x8, x9
00000000005ffb00	b.eq	0x600250
00000000005ffb04	ldr	x21, [x19, #0xf58]
00000000005ffb08	ldr	x0, [x21, #0x110]
00000000005ffb0c	cbz	x0, 0x5ffb20
00000000005ffb10	bl	__ZN23ccCoordinateSource_Geom7UncacheEv
00000000005ffb14	ldr	x8, [x19, #0xf58]
00000000005ffb18	ldr	x20, [x8, #0x110]
00000000005ffb1c	b	0x5ffb6c
00000000005ffb20	mov	w0, #0xf8
00000000005ffb24	bl	0x889298 ; symbol stub for: __Znwm
00000000005ffb28	mov	x20, x0
00000000005ffb2c	adrp	x8, 975 ; 0x9ce000
00000000005ffb30	add	x8, x8, #0x150
00000000005ffb34	ldr	x21, [x21, #0x118]
00000000005ffb38	add	x22, x8, #0x10
00000000005ffb3c	mov	x1, x0
00000000005ffb40	str	x22, [x1], #0xe8
00000000005ffb44	ldr	w2, [x19, #0x8]
00000000005ffb48	bl	__ZN23ccCoordinateSource_GeomC2ERK18ccCoordinateSourcei
00000000005ffb4c	str	x22, [x20]
00000000005ffb50	adrp	x8, 975 ; 0x9ce000
00000000005ffb54	add	x8, x8, #0x198
00000000005ffb58	stp	x19, x21, [x20, #0xd8]
00000000005ffb5c	add	x8, x8, #0x10
00000000005ffb60	stp	x8, x21, [x20, #0xe8]
00000000005ffb64	ldr	x8, [x19, #0xf58]
00000000005ffb68	str	x20, [x8, #0x110]
00000000005ffb6c	ldr	x8, [x19]
00000000005ffb70	ldr	x8, [x8, #0x170]
00000000005ffb74	mov	x0, x19
00000000005ffb78	blr	x8
00000000005ffb7c	ldp	x26, x8, [x0]
00000000005ffb80	cmp	x26, x8
00000000005ffb84	b.eq	0x600250
00000000005ffb88	mov	x21, x0
00000000005ffb8c	add	x8, sp, #0x10
00000000005ffb90	add	x9, x8, #0x18
00000000005ffb94	str	x9, [sp, #0x8]
00000000005ffb98	add	x28, x8, #0x20
00000000005ffb9c	adrp	x27, 873 ; 0x968000
00000000005ffba0	add	x27, x27, #0xa43
00000000005ffba4	adrp	x8, 859 ; 0x95a000
00000000005ffba8	ldr	d8, [x8, #0x688]
00000000005ffbac	ldr	w22, [x26, #0x14]
00000000005ffbb0	add	w8, w22, #0x12
00000000005ffbb4	cmp	w8, #0x9
00000000005ffbb8	b.hi	0x600240
00000000005ffbbc	adr	x9, #16
00000000005ffbc0	ldrb	w10, [x27, x8]
00000000005ffbc4	add	x9, x9, x10, lsl #2
00000000005ffbc8	br	x9
00000000005ffbcc	add	x1, x26, #0x38
00000000005ffbd0	sub	x8, x29, #0x100
00000000005ffbd4	mov	x0, x19
00000000005ffbd8	bl	__ZNK9AbasQuery9qToTa_AllERK5ccSet
00000000005ffbdc	cmn	w22, #0x11
00000000005ffbe0	b.ne	0x600014
00000000005ffbe4	ldr	x8, [x19, #0xf58]
00000000005ffbe8	ldr	x23, [x8, #0x118]
00000000005ffbec	sub	x0, x29, #0x100
00000000005ffbf0	mov	w1, #-0x1
00000000005ffbf4	bl	__ZNK5ccSet7NextMemEi
00000000005ffbf8	mov	x24, x0
00000000005ffbfc	bl	__ZN5ccSet11GetKNullSetEv
00000000005ffc00	mov	x2, x0
00000000005ffc04	ldr	x8, [x23]
00000000005ffc08	ldr	x9, [x8, #0x70]
00000000005ffc0c	add	x8, sp, #0xc0
00000000005ffc10	mov	x0, x23
00000000005ffc14	mov	x1, x24
00000000005ffc18	blr	x9
00000000005ffc1c	add	x0, sp, #0xc0
00000000005ffc20	sub	x1, x29, #0x100
00000000005ffc24	bl	__ZNK5ccSet8ContainsERKS_
00000000005ffc28	mov	x23, x0
00000000005ffc2c	add	x0, sp, #0xc0
00000000005ffc30	bl	__ZN5ccSetD1Ev
00000000005ffc34	tbz	w23, #0x0, 0x600258
00000000005ffc38	sub	x0, x29, #0x100
00000000005ffc3c	bl	__ZN5ccSetD1Ev
00000000005ffc40	b	0x600240
00000000005ffc44	stp	xzr, xzr, [sp, #0x10]
00000000005ffc48	stp	xzr, xzr, [x28]
00000000005ffc4c	stp	xzr, x28, [sp, #0x20]
00000000005ffc50	add	x1, sp, #0x10
00000000005ffc54	mov	x0, x19
00000000005ffc58	bl	__ZNK9AbasQuery18Get_Q_To_T_AtomMapERN10AbasHitMap3MapE
00000000005ffc5c	sub	x0, x29, #0x100
00000000005ffc60	mov	w1, #-0x1
00000000005ffc64	bl	__ZN5ccSetC1Ei
00000000005ffc68	add	x0, sp, #0xc0
00000000005ffc6c	mov	w1, #-0x1
00000000005ffc70	bl	__ZN5ccSetC1Ei
00000000005ffc74	add	x23, x26, #0x38
00000000005ffc78	mov	x0, x23
00000000005ffc7c	mov	w1, #-0x1
00000000005ffc80	bl	__ZNK5ccSet7NextMemEi
00000000005ffc84	mov	x24, x0
00000000005ffc88	cmn	w24, #0x1
00000000005ffc8c	b.eq	0x6000b0
00000000005ffc90	ldr	x8, [sp, #0x10]
00000000005ffc94	ldr	w1, [x8, w24, sxtw #2]
00000000005ffc98	sub	x0, x29, #0x100
00000000005ffc9c	mov	w2, #0x1
00000000005ffca0	bl	__ZN5ccSet6SetMemEib
00000000005ffca4	mov	x0, x23
00000000005ffca8	mov	x1, x24
00000000005ffcac	bl	__ZNK5ccSet7NextMemEi
00000000005ffcb0	mov	x24, x0
00000000005ffcb4	b	0x5ffc88
00000000005ffcb8	ldr	w1, [x26, #0x28]
00000000005ffcbc	ldr	x8, [x20]
00000000005ffcc0	ldr	x8, [x8, #0x18]
00000000005ffcc4	mov	x0, x20
00000000005ffcc8	blr	x8
00000000005ffccc	mov	x23, x0
00000000005ffcd0	ldr	w1, [x26, #0x2c]
00000000005ffcd4	ldr	x8, [x20]
00000000005ffcd8	ldr	x8, [x8, #0x18]
00000000005ffcdc	mov	x0, x20
00000000005ffce0	blr	x8
00000000005ffce4	mov	x24, x0
00000000005ffce8	ldr	w1, [x26, #0x30]
00000000005ffcec	ldr	x8, [x20]
00000000005ffcf0	ldr	x8, [x8, #0x18]
00000000005ffcf4	mov	x0, x20
00000000005ffcf8	blr	x8
00000000005ffcfc	mov	x25, x0
00000000005ffd00	ldr	w1, [x26, #0x34]
00000000005ffd04	ldr	x8, [x20]
00000000005ffd08	ldr	x8, [x8, #0x18]
00000000005ffd0c	mov	x0, x20
00000000005ffd10	blr	x8
00000000005ffd14	mov	x3, x0
00000000005ffd18	sub	x4, x29, #0x100
00000000005ffd1c	mov	x0, x23
00000000005ffd20	mov	x1, x24
00000000005ffd24	mov	x2, x25
00000000005ffd28	bl	__Z10ccDihedralRK9ccPoint3DS1_S1_S1_Rd
00000000005ffd2c	cbz	w0, 0x600264
00000000005ffd30	ldur	d0, [x29, #-0x100]
00000000005ffd34	fabs	d0, d0
00000000005ffd38	ldp	d1, d2, [x26, #0x18]
00000000005ffd3c	fcmp	d0, d1
00000000005ffd40	fccmp	d0, d2, #0x2, ge
00000000005ffd44	b.ls	0x600240
00000000005ffd48	b	0x600260
00000000005ffd4c	ldr	w1, [x26, #0x28]
00000000005ffd50	mov	x0, x20
00000000005ffd54	mov	x2, #0x0
00000000005ffd58	bl	__ZNK23ccCoordinateSource_Geom8GetPlaneEiPNSt3__16vectorI9ccPoint3DNS0_9allocatorIS2_EEEE
00000000005ffd5c	ldp	q0, q1, [x0]
00000000005ffd60	stp	q0, q1, [x29, #-0x100]
00000000005ffd64	ldr	q0, [x0, #0x20]
00000000005ffd68	stur	q0, [x29, #-0xe0]
00000000005ffd6c	ldr	w1, [x26, #0x2c]
00000000005ffd70	mov	x0, x20
00000000005ffd74	mov	x2, #0x0
00000000005ffd78	bl	__ZNK23ccCoordinateSource_Geom8GetPlaneEiPNSt3__16vectorI9ccPoint3DNS0_9allocatorIS2_EEEE
00000000005ffd7c	ldp	q0, q1, [x0]
00000000005ffd80	stp	q0, q1, [sp, #0xc0]
00000000005ffd84	ldr	q0, [x0, #0x20]
00000000005ffd88	str	q0, [sp, #0xe0]
00000000005ffd8c	sub	x0, x29, #0x100
00000000005ffd90	add	x1, sp, #0xc0
00000000005ffd94	bl	__Z20ccPlaneToPlane_AngleRK7ccPlaneS1_
00000000005ffd98	b	0x5ffe00
00000000005ffd9c	ldr	w1, [x26, #0x28]
00000000005ffda0	mov	x0, x20
00000000005ffda4	bl	__ZNK23ccCoordinateSource_Geom7GetLineEi
00000000005ffda8	ldp	d9, d10, [x0]
00000000005ffdac	ldp	d11, d12, [x0, #0x10]
00000000005ffdb0	ldp	d13, d14, [x0, #0x20]
00000000005ffdb4	ldr	w1, [x26, #0x2c]
00000000005ffdb8	mov	x0, x20
00000000005ffdbc	bl	__ZNK23ccCoordinateSource_Geom7GetLineEi
00000000005ffdc0	ldp	d0, d1, [x0]
00000000005ffdc4	ldp	d2, d3, [x0, #0x10]
00000000005ffdc8	ldp	d4, d5, [x0, #0x20]
00000000005ffdcc	fsub	d6, d12, d9
00000000005ffdd0	fsub	d7, d13, d10
00000000005ffdd4	fsub	d16, d14, d11
00000000005ffdd8	stp	d6, d7, [x29, #-0x100]
00000000005ffddc	stur	d16, [x29, #-0xf0]
00000000005ffde0	fsub	d0, d3, d0
00000000005ffde4	fsub	d1, d4, d1
00000000005ffde8	fsub	d2, d5, d2
00000000005ffdec	stp	d0, d1, [sp, #0xc0]
00000000005ffdf0	str	d2, [sp, #0xd0]
00000000005ffdf4	sub	x0, x29, #0x100
00000000005ffdf8	add	x1, sp, #0xc0
00000000005ffdfc	bl	__Z18ccLineToLine_AngleRK9ccPoint3DS1_
00000000005ffe00	mov	w0, #0x0
00000000005ffe04	ldr	d1, [x26, #0x18]
00000000005ffe08	fcmp	d0, d1
00000000005ffe0c	b.mi	0x600264
00000000005ffe10	ldr	d1, [x26, #0x20]
00000000005ffe14	fcmp	d0, d1
00000000005ffe18	b.le	0x600240
00000000005ffe1c	b	0x600264
00000000005ffe20	ldr	w1, [x26, #0x28]
00000000005ffe24	ldr	x8, [x20]
00000000005ffe28	ldr	x8, [x8, #0x18]
00000000005ffe2c	mov	x0, x20
00000000005ffe30	blr	x8
00000000005ffe34	mov	x23, x0
00000000005ffe38	ldr	w1, [x26, #0x2c]
00000000005ffe3c	ldr	x8, [x20]
00000000005ffe40	ldr	x8, [x8, #0x18]
00000000005ffe44	mov	x0, x20
00000000005ffe48	blr	x8
00000000005ffe4c	mov	x24, x0
00000000005ffe50	ldr	w1, [x26, #0x30]
00000000005ffe54	ldr	x8, [x20]
00000000005ffe58	ldr	x8, [x8, #0x18]
00000000005ffe5c	mov	x0, x20
00000000005ffe60	blr	x8
00000000005ffe64	mov	x2, x0
00000000005ffe68	mov	x0, x23
00000000005ffe6c	mov	x1, x24
00000000005ffe70	bl	__Z15ccAtoAtoA_AngleRK9ccPoint3DS1_S1_
00000000005ffe74	b	0x5fff88
00000000005ffe78	ldr	w1, [x26, #0x28]
00000000005ffe7c	ldr	x8, [x20]
00000000005ffe80	ldr	x8, [x8, #0x18]
00000000005ffe84	mov	x0, x20
00000000005ffe88	blr	x8
00000000005ffe8c	mov	x23, x0
00000000005ffe90	ldr	w1, [x26, #0x2c]
00000000005ffe94	mov	x0, x20
00000000005ffe98	mov	x2, #0x0
00000000005ffe9c	bl	__ZNK23ccCoordinateSource_Geom8GetPlaneEiPNSt3__16vectorI9ccPoint3DNS0_9allocatorIS2_EEEE
; ... (truncated 302 instructions)
```

### `AbasQuery::AddStereoCheckpoint(int, ccSet const&, ccSet&, ccSet&, ccSet const&, bool, bool)`

- **符号原名**：`__ZN9AbasQuery19AddStereoCheckpointEiRK5ccSetRS0_S3_S2_bb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：511 行

```asm
00000000005f6808	sub	sp, sp, #0x140
00000000005f680c	stp	x28, x27, [sp, #0xe0]
00000000005f6810	stp	x26, x25, [sp, #0xf0]
00000000005f6814	stp	x24, x23, [sp, #0x100]
00000000005f6818	stp	x22, x21, [sp, #0x110]
00000000005f681c	stp	x20, x19, [sp, #0x120]
00000000005f6820	stp	x29, x30, [sp, #0x130]
00000000005f6824	add	x29, sp, #0x130
00000000005f6828	str	x2, [sp, #0x20]
00000000005f682c	cmn	w1, #0x1
00000000005f6830	b.eq	0x5f6f88
00000000005f6834	mov	x23, x7
00000000005f6838	mov	x25, x6
00000000005f683c	orr	w8, w6, w7
00000000005f6840	cbz	w8, 0x5f6f88
00000000005f6844	mov	x19, x4
00000000005f6848	mov	x24, x3
00000000005f684c	mov	x21, x1
00000000005f6850	mov	x22, x0
00000000005f6854	add	x8, sp, #0x80
00000000005f6858	mov	x0, x5
00000000005f685c	mov	x1, x4
00000000005f6860	bl	__ZNK5ccSetmiERKS_
00000000005f6864	add	x0, sp, #0x80
00000000005f6868	mov	x1, x21
00000000005f686c	bl	__ZNK5ccSet5IsMemEi
00000000005f6870	mov	x26, x0
00000000005f6874	add	x0, sp, #0x80
00000000005f6878	bl	__ZN5ccSetD1Ev
00000000005f687c	add	x0, x22, #0x7a0
00000000005f6880	mov	x1, x21
00000000005f6884	bl	__ZNK5ccSet5IsMemEi
00000000005f6888	orr	w8, w0, w26
00000000005f688c	tbz	w8, #0x0, 0x5f6f88
00000000005f6890	cbz	w25, 0x5f6b7c
00000000005f6894	ldr	x20, [x22, #0xe28]
00000000005f6898	add	x26, x22, #0xe30
00000000005f689c	cmp	x20, x26
00000000005f68a0	b.eq	0x5f6b7c
00000000005f68a4	add	x9, x22, #0x508
00000000005f68a8	add	x8, x22, #0x898
00000000005f68ac	stp	x8, x9, [sp, #0x10]
00000000005f68b0	add	x8, x22, #0x8a8
00000000005f68b4	str	x8, [sp, #0x8]
00000000005f68b8	ldr	w25, [x20, #0x20]
00000000005f68bc	mov	x0, x24
00000000005f68c0	mov	x1, x25
00000000005f68c4	bl	__ZNK5ccSet5IsMemEi
00000000005f68c8	tbnz	w0, #0x0, 0x5f6b44
00000000005f68cc	mov	x8, #0x0
00000000005f68d0	ldr	x28, [x20, #0x28]
00000000005f68d4	add	x9, x28, x8
00000000005f68d8	ldr	w9, [x9, #0x48]
00000000005f68dc	cmp	w9, w21
00000000005f68e0	b.eq	0x5f68f4
00000000005f68e4	add	x8, x8, #0x4
00000000005f68e8	cmp	x8, #0x10
00000000005f68ec	b.ne	0x5f68d4
00000000005f68f0	b	0x5f6b44
00000000005f68f4	mov	x9, #0x3fffffffc
00000000005f68f8	cmp	x8, x9
00000000005f68fc	b.eq	0x5f6b44
00000000005f6900	add	x0, sp, #0x80
00000000005f6904	ldr	x1, [sp, #0x20]
00000000005f6908	bl	__ZN5ccSetC1ERKS_
00000000005f690c	ldr	x8, [x22]
00000000005f6910	ldr	x8, [x8, #0x60]
00000000005f6914	mov	x0, x22
00000000005f6918	mov	x1, x25
00000000005f691c	blr	x8
00000000005f6920	add	x8, sp, #0x28
00000000005f6924	ldr	x1, [sp, #0x18]
00000000005f6928	bl	__ZNK5ccSetmiERKS_
00000000005f692c	ldr	w27, [sp, #0x7c]
00000000005f6930	tbz	w27, #0x1f, 0x5f6944
00000000005f6934	add	x0, sp, #0x28
00000000005f6938	bl	__ZNK5ccSet14CountTotalBitsEv
00000000005f693c	mov	x27, x0
00000000005f6940	str	w0, [sp, #0x7c]
00000000005f6944	add	x0, sp, #0x28
00000000005f6948	bl	__ZN5ccSetD1Ev
00000000005f694c	cmp	w27, #0x2
00000000005f6950	b.ne	0x5f6960
00000000005f6954	add	x0, sp, #0x80
00000000005f6958	ldr	x1, [sp, #0x18]
00000000005f695c	bl	__ZN5ccSetpLERKS_
00000000005f6960	add	x8, sp, #0x28
00000000005f6964	mov	x0, x28
00000000005f6968	bl	__ZNK17ccStereoModel_Tet8Alpha_ABEv
00000000005f696c	add	x0, sp, #0x80
00000000005f6970	add	x1, sp, #0x28
00000000005f6974	bl	__ZNK5ccSet16IntersectionSizeERKS_
00000000005f6978	mov	x27, x0
00000000005f697c	add	x0, sp, #0x28
00000000005f6980	bl	__ZN5ccSetD1Ev
00000000005f6984	mov	x0, x28
00000000005f6988	adrp	x1, 971 ; 0x9c1000
00000000005f698c	add	x1, x1, #0x5b8
00000000005f6990	adrp	x2, 971 ; 0x9c1000
00000000005f6994	add	x2, x2, #0x640
00000000005f6998	mov	x3, #0x0
00000000005f699c	bl	0x889340 ; symbol stub for: ___dynamic_cast
00000000005f69a0	cbz	x0, 0x5f69e0
00000000005f69a4	ldr	w1, [x28, #0x48]
00000000005f69a8	cmn	w1, #0x1
00000000005f69ac	b.eq	0x5f69c4
00000000005f69b0	ldr	x0, [sp, #0x20]
00000000005f69b4	bl	__ZNK5ccSet5IsMemEi
00000000005f69b8	tbz	w0, #0x0, 0x5f69c4
00000000005f69bc	mov	w27, #0x1
00000000005f69c0	b	0x5f69f0
00000000005f69c4	ldr	w1, [x28, #0x4c]
00000000005f69c8	cmn	w1, #0x1
00000000005f69cc	b.eq	0x5f69ec
00000000005f69d0	ldr	x0, [sp, #0x20]
00000000005f69d4	bl	__ZNK5ccSet5IsMemEi
00000000005f69d8	mov	x27, x0
00000000005f69dc	b	0x5f69f0
00000000005f69e0	cmp	w27, #0x3
00000000005f69e4	b.ge	0x5f6a2c
00000000005f69e8	b	0x5f6b3c
00000000005f69ec	mov	w27, #0x0
00000000005f69f0	ldr	w1, [x28, #0x50]
00000000005f69f4	cmn	w1, #0x1
00000000005f69f8	b.eq	0x5f6a10
00000000005f69fc	ldr	x0, [sp, #0x20]
00000000005f6a00	bl	__ZNK5ccSet5IsMemEi
00000000005f6a04	tbz	w0, #0x0, 0x5f6a10
00000000005f6a08	mov	w0, #0x1
00000000005f6a0c	b	0x5f6a24
00000000005f6a10	ldr	w1, [x28, #0x54]
00000000005f6a14	cmn	w1, #0x1
00000000005f6a18	b.eq	0x5f6b3c
00000000005f6a1c	ldr	x0, [sp, #0x20]
00000000005f6a20	bl	__ZNK5ccSet5IsMemEi
00000000005f6a24	and	w8, w27, w0
00000000005f6a28	tbz	w8, #0x0, 0x5f6b3c
00000000005f6a2c	ldr	w8, [x22, #0xb88]
00000000005f6a30	sub	w27, w8, #0x1
00000000005f6a34	ldr	x9, [x22, #0x8a0]
00000000005f6a38	ldr	x8, [x22, #0x8a8]
00000000005f6a3c	cmp	x9, x8
00000000005f6a40	b.hs	0x5f6a58
00000000005f6a44	stp	w27, wzr, [x9]
00000000005f6a48	str	w25, [x9, #0x8]
00000000005f6a4c	add	x8, x9, #0xc
00000000005f6a50	str	x8, [x22, #0x8a0]
00000000005f6a54	b	0x5f6b2c
00000000005f6a58	ldr	x10, [sp, #0x10]
00000000005f6a5c	ldr	x10, [x10]
00000000005f6a60	sub	x9, x9, x10
00000000005f6a64	asr	x9, x9, #2
00000000005f6a68	mov	x12, #-0x5555555555555556
00000000005f6a6c	movk	x12, #0xaaab
00000000005f6a70	mul	x28, x9, x12
00000000005f6a74	add	x9, x28, #0x1
00000000005f6a78	mov	x11, #0x5555555555555555
00000000005f6a7c	movk	x11, #0x1555, lsl #48
00000000005f6a80	cmp	x9, x11
00000000005f6a84	b.hi	0x5f6fb0
00000000005f6a88	sub	x8, x8, x10
00000000005f6a8c	asr	x8, x8, #2
00000000005f6a90	mul	x8, x8, x12
00000000005f6a94	lsl	x10, x8, #1
00000000005f6a98	cmp	x10, x9
00000000005f6a9c	csel	x9, x10, x9, hi
00000000005f6aa0	mov	x10, #-0x5555555555555556
00000000005f6aa4	movk	x10, #0xaaa, lsl #48
00000000005f6aa8	cmp	x8, x10
00000000005f6aac	csel	x1, x9, x11, lo
00000000005f6ab0	cbz	x1, 0x5f6ac0
00000000005f6ab4	ldr	x0, [sp, #0x8]
00000000005f6ab8	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIN9AbasQuery14CheckpointInfoEEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS7_m
00000000005f6abc	b	0x5f6ac4
00000000005f6ac0	mov	x0, #0x0
00000000005f6ac4	mov	w8, #0xc
00000000005f6ac8	madd	x9, x28, x8, x0
00000000005f6acc	stp	w27, wzr, [x9]
00000000005f6ad0	str	w25, [x9, #0x8]
00000000005f6ad4	ldr	x8, [x22, #0x8a0]
00000000005f6ad8	ldr	x11, [x22, #0x898]
00000000005f6adc	mov	x10, x9
00000000005f6ae0	cmp	x8, x11
00000000005f6ae4	b.eq	0x5f6b08
00000000005f6ae8	ldr	x12, [x8, #-0xc]!
00000000005f6aec	ldr	w13, [x8, #0x8]
00000000005f6af0	str	x12, [x10, #-0xc]!
00000000005f6af4	str	w13, [x10, #0x8]
00000000005f6af8	cmp	x8, x11
00000000005f6afc	b.ne	0x5f6ae8
00000000005f6b00	ldr	x8, [sp, #0x10]
00000000005f6b04	ldr	x8, [x8]
00000000005f6b08	mov	w11, #0xc
00000000005f6b0c	madd	x11, x1, x11, x0
00000000005f6b10	str	x10, [x22, #0x898]
00000000005f6b14	add	x9, x9, #0xc
00000000005f6b18	str	x9, [x22, #0x8a0]
00000000005f6b1c	str	x11, [x22, #0x8a8]
00000000005f6b20	cbz	x8, 0x5f6b2c
00000000005f6b24	mov	x0, x8
00000000005f6b28	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005f6b2c	mov	x0, x24
00000000005f6b30	mov	x1, x25
00000000005f6b34	mov	w2, #0x1
00000000005f6b38	bl	__ZN5ccSet6SetMemEib
00000000005f6b3c	add	x0, sp, #0x80
00000000005f6b40	bl	__ZN5ccSetD1Ev
00000000005f6b44	ldr	x9, [x20, #0x8]
00000000005f6b48	cbz	x9, 0x5f6b5c
00000000005f6b4c	mov	x8, x9
00000000005f6b50	ldr	x9, [x9]
00000000005f6b54	cbnz	x9, 0x5f6b4c
00000000005f6b58	b	0x5f6b70
00000000005f6b5c	ldr	x8, [x20, #0x10]
00000000005f6b60	ldr	x9, [x8]
00000000005f6b64	cmp	x9, x20
00000000005f6b68	mov	x20, x8
00000000005f6b6c	b.ne	0x5f6b5c
00000000005f6b70	mov	x20, x8
00000000005f6b74	cmp	x8, x26
00000000005f6b78	b.ne	0x5f68b8
00000000005f6b7c	cbz	w23, 0x5f6f88
00000000005f6b80	ldr	x28, [x22, #0xe40]
00000000005f6b84	add	x27, x22, #0xe48
00000000005f6b88	cmp	x28, x27
00000000005f6b8c	b.eq	0x5f6f88
00000000005f6b90	add	x23, x22, #0x898
00000000005f6b94	add	x8, x22, #0x8a8
00000000005f6b98	str	x8, [sp, #0x18]
00000000005f6b9c	mov	w24, #0xc
00000000005f6ba0	ldr	w25, [x28, #0x20]
00000000005f6ba4	mov	x0, x19
00000000005f6ba8	mov	x1, x25
00000000005f6bac	bl	__ZNK5ccSet5IsMemEi
00000000005f6bb0	tbnz	w0, #0x0, 0x5f6f50
00000000005f6bb4	ldr	x0, [sp, #0x20]
00000000005f6bb8	mov	x1, x25
00000000005f6bbc	bl	__ZNK5ccSet5IsMemEi
00000000005f6bc0	cbz	w0, 0x5f6f50
00000000005f6bc4	ldr	x20, [x28, #0x28]
00000000005f6bc8	ldr	x8, [x22]
00000000005f6bcc	ldr	x8, [x8, #0x40]
00000000005f6bd0	mov	x0, x22
00000000005f6bd4	mov	x1, x21
00000000005f6bd8	blr	x8
00000000005f6bdc	mov	x26, x0
00000000005f6be0	ldr	x8, [x22]
00000000005f6be4	ldr	x8, [x8, #0x48]
00000000005f6be8	mov	x0, x22
00000000005f6bec	mov	x1, x21
; ... (truncated 261 instructions)
```

### `AbasQuery::DoOneSp2Side(int, int, int, int, int, int&, int&, int&, int&, int&, int&) const`

- **符号原名**：`__ZNK9AbasQuery12DoOneSp2SideEiiiiiRiS0_S0_S0_S0_S0_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：371 行

```asm
0000000000601ee8	stp	x28, x27, [sp, #-0x60]!
0000000000601eec	stp	x26, x25, [sp, #0x10]
0000000000601ef0	stp	x24, x23, [sp, #0x20]
0000000000601ef4	stp	x22, x21, [sp, #0x30]
0000000000601ef8	stp	x20, x19, [sp, #0x40]
0000000000601efc	stp	x29, x30, [sp, #0x50]
0000000000601f00	add	x29, sp, #0x50
0000000000601f04	sub	sp, sp, #0x230
0000000000601f08	mov	x21, x7
0000000000601f0c	mov	x20, x6
0000000000601f10	stp	w5, w4, [sp, #0x8]
0000000000601f14	mov	x24, x3
0000000000601f18	str	w2, [sp, #0x4]
0000000000601f1c	mov	x26, x1
0000000000601f20	mov	x23, x0
0000000000601f24	ldr	x8, [x0, #0xf58]
0000000000601f28	ldr	x0, [x8, #0x118]
0000000000601f2c	ldr	x8, [x0]
0000000000601f30	ldr	x8, [x8, #0x60]
0000000000601f34	mov	x1, x3
0000000000601f38	blr	x8
0000000000601f3c	mov	x1, x0
0000000000601f40	sub	x0, x29, #0xb0
0000000000601f44	bl	__ZN5ccSetC1ERKS_
0000000000601f48	sub	x0, x29, #0xb0
0000000000601f4c	mov	x1, x26
0000000000601f50	mov	w2, #0x0
0000000000601f54	bl	__ZN5ccSet6SetMemEib
0000000000601f58	sub	x0, x29, #0xb0
0000000000601f5c	mov	w1, #-0x1
0000000000601f60	bl	__ZNK5ccSet7NextMemEi
0000000000601f64	mov	x1, x0
0000000000601f68	ldr	x25, [x29, #0x10]
0000000000601f6c	str	w1, [x25]
0000000000601f70	sub	x0, x29, #0xb0
0000000000601f74	bl	__ZNK5ccSet7NextMemEi
0000000000601f78	ldr	x22, [x29, #0x18]
0000000000601f7c	str	w0, [x22]
0000000000601f80	ldr	w26, [x25]
0000000000601f84	cmn	w26, #0x1
0000000000601f88	b.eq	0x602314
0000000000601f8c	ldr	x8, [x23, #0xf58]
0000000000601f90	ldr	x28, [x8, #0x118]
0000000000601f94	ldr	x8, [x28]
0000000000601f98	ldr	x8, [x8, #0x40]
0000000000601f9c	mov	x0, x28
0000000000601fa0	mov	x1, x26
0000000000601fa4	blr	x8
0000000000601fa8	mov	x27, x0
0000000000601fac	ldr	x8, [x28]
0000000000601fb0	ldr	x8, [x8, #0x48]
0000000000601fb4	mov	x0, x28
0000000000601fb8	mov	x1, x26
0000000000601fbc	blr	x8
0000000000601fc0	ldp	x9, x28, [x29, #0x20]
0000000000601fc4	sub	w8, w27, w24
0000000000601fc8	add	w8, w8, w0
0000000000601fcc	str	x9, [sp, #0x10]
0000000000601fd0	str	w8, [x9]
0000000000601fd4	ldr	w26, [x22]
0000000000601fd8	cmn	w26, #0x1
0000000000601fdc	b.eq	0x60205c
0000000000601fe0	mov	x19, x28
0000000000601fe4	ldr	x8, [x23, #0xf58]
0000000000601fe8	ldr	x27, [x8, #0x118]
0000000000601fec	ldr	x8, [x27]
0000000000601ff0	ldr	x8, [x8, #0x40]
0000000000601ff4	mov	x0, x27
0000000000601ff8	mov	x1, x26
0000000000601ffc	blr	x8
0000000000602000	mov	x28, x0
0000000000602004	ldr	x8, [x27]
0000000000602008	ldr	x8, [x8, #0x48]
000000000060200c	mov	x0, x27
0000000000602010	mov	x1, x26
0000000000602014	blr	x8
0000000000602018	sub	w8, w28, w24
000000000060201c	add	w8, w0, w8
0000000000602020	mov	x28, x19
0000000000602024	str	w8, [x19]
0000000000602028	ldr	x9, [sp, #0x10]
000000000060202c	ldr	w9, [x9]
0000000000602030	cmn	w8, #0x1
0000000000602034	ccmp	w9, w8, #0x4, ne
0000000000602038	b.le	0x602064
000000000060203c	ldr	x10, [sp, #0x10]
0000000000602040	str	w8, [x10]
0000000000602044	str	w9, [x28]
0000000000602048	ldr	w8, [x25]
000000000060204c	ldr	w9, [x22]
0000000000602050	str	w9, [x25]
0000000000602054	str	w8, [x22]
0000000000602058	b	0x602064
000000000060205c	mov	w8, #-0x1
0000000000602060	str	w8, [x28]
0000000000602064	mov	w8, #-0x1
0000000000602068	mov	x19, x20
000000000060206c	str	w8, [x20]
0000000000602070	str	w8, [x21]
0000000000602074	add	x26, x23, #0xab8
0000000000602078	ldr	w1, [x25]
000000000060207c	mov	x0, x26
0000000000602080	bl	__ZNK5ccSet5IsMemEi
0000000000602084	cbz	w0, 0x6020a4
0000000000602088	ldr	x8, [sp, #0x10]
000000000060208c	ldrsw	x8, [x8]
0000000000602090	ldr	x9, [x23, #0xdf8]
0000000000602094	ldr	w8, [x9, x8, lsl #2]
0000000000602098	str	w8, [x19]
000000000060209c	mov	w27, #0x1
00000000006020a0	b	0x6020a8
00000000006020a4	mov	w27, #0x0
00000000006020a8	ldr	w1, [x22]
00000000006020ac	mov	x0, x26
00000000006020b0	bl	__ZNK5ccSet5IsMemEi
00000000006020b4	tbz	w0, #0x0, 0x6020cc
00000000006020b8	ldrsw	x8, [x28]
00000000006020bc	ldr	x9, [x23, #0xdf8]
00000000006020c0	ldr	w9, [x9, x8, lsl #2]
00000000006020c4	str	w9, [x21]
00000000006020c8	b	0x6020d0
00000000006020cc	ldr	w9, [x21]
00000000006020d0	ldp	w22, w25, [sp, #0x8]
00000000006020d4	ldr	w8, [x19]
00000000006020d8	cmn	w8, #0x1
00000000006020dc	b.ne	0x6022d8
00000000006020e0	cmn	w9, #0x1
00000000006020e4	b.ne	0x6022d8
00000000006020e8	ldr	w8, [x23, #0x608]
00000000006020ec	cmn	w8, #0x1
00000000006020f0	b.eq	0x602330
00000000006020f4	add	x0, sp, #0x178
00000000006020f8	mov	w1, #-0x1
00000000006020fc	bl	__ZN5ccSetC1Ei
0000000000602100	add	x0, sp, #0x178
0000000000602104	mov	x1, x25
0000000000602108	mov	w2, #0x1
000000000060210c	bl	__ZN5ccSet6SetMemEib
0000000000602110	add	x0, sp, #0x178
0000000000602114	mov	x1, x22
0000000000602118	mov	w2, #0x1
000000000060211c	bl	__ZN5ccSet6SetMemEib
0000000000602120	add	x0, x23, #0x5b8
0000000000602124	add	x8, sp, #0x120
0000000000602128	add	x1, sp, #0x178
000000000060212c	bl	__ZNK5ccSetanERKS_
0000000000602130	add	x0, sp, #0x120
0000000000602134	mov	w1, #-0x1
0000000000602138	bl	__ZNK5ccSet7NextMemEi
000000000060213c	mov	x26, x0
0000000000602140	cmn	w0, #0x1
0000000000602144	b.eq	0x60231c
0000000000602148	str	w27, [sp]
000000000060214c	mov	w20, #0x58
0000000000602150	mov	x27, x26
0000000000602154	ldr	x25, [x23, #0xdc8]
0000000000602158	ldr	x8, [x23, #0xf58]
000000000060215c	ldr	x0, [x8, #0x118]
0000000000602160	ldr	x8, [x0]
0000000000602164	ldr	x8, [x8, #0x58]
0000000000602168	mov	x1, x24
000000000060216c	blr	x8
0000000000602170	mov	x1, x0
0000000000602174	sxtw	x22, w27
0000000000602178	smaddl	x0, w22, w20, x25
000000000060217c	add	x8, sp, #0xc8
0000000000602180	bl	__ZNK5ccSetanERKS_
0000000000602184	ldr	w0, [sp, #0x11c]
0000000000602188	tbz	w0, #0x1f, 0x602198
000000000060218c	add	x0, sp, #0xc8
0000000000602190	bl	__ZNK5ccSet14CountTotalBitsEv
0000000000602194	str	w0, [sp, #0x11c]
0000000000602198	cmp	w0, #0x1
000000000060219c	b.gt	0x6022fc
00000000006021a0	mov	x25, x28
00000000006021a4	add	x0, sp, #0xc8
00000000006021a8	mov	w1, #-0x1
00000000006021ac	bl	__ZNK5ccSet7NextMemEi
00000000006021b0	mov	x28, x0
00000000006021b4	cmn	w0, #0x1
00000000006021b8	b.ne	0x602268
00000000006021bc	ldr	x8, [x23, #0xdc8]
00000000006021c0	smaddl	x8, w22, w20, x8
00000000006021c4	ldr	w8, [x8, #0x50]
00000000006021c8	cmn	w8, #0x1
00000000006021cc	b.ne	0x6022fc
00000000006021d0	ldr	x8, [x23]
00000000006021d4	ldr	x8, [x8, #0x58]
00000000006021d8	mov	x0, x23
00000000006021dc	mov	x1, x27
00000000006021e0	blr	x8
00000000006021e4	mov	x28, x0
00000000006021e8	add	x8, sp, #0x18
00000000006021ec	ldr	w0, [sp, #0x4]
00000000006021f0	bl	__Z9ccMakeSeti
00000000006021f4	add	x8, sp, #0x70
00000000006021f8	add	x1, sp, #0x18
00000000006021fc	mov	x0, x28
0000000000602200	bl	__ZNK5ccSetmiERKS_
0000000000602204	add	x0, sp, #0x18
0000000000602208	bl	__ZN5ccSetD1Ev
000000000060220c	add	x0, sp, #0x70
0000000000602210	mov	w1, #-0x1
0000000000602214	bl	__ZNK5ccSet7NextMemEi
0000000000602218	ldrsw	x10, [x23, #0xa58]
000000000060221c	ldr	w11, [x23, #0xb88]
0000000000602220	cmp	w10, w11
0000000000602224	b.ge	0x6022f4
0000000000602228	ldr	x9, [x23, #0xd20]
000000000060222c	lsl	x8, x10, #2
0000000000602230	sub	w10, w11, w10
0000000000602234	ldr	w11, [x9, x8]
0000000000602238	cmp	w11, w0
000000000060223c	b.eq	0x602250
0000000000602240	add	x8, x8, #0x4
0000000000602244	subs	w10, w10, #0x1
0000000000602248	b.ne	0x602234
000000000060224c	b	0x6022f4
0000000000602250	ldr	x9, [x23, #0xd38]
0000000000602254	ldr	w28, [x9, x8]
0000000000602258	add	x0, sp, #0x70
000000000060225c	bl	__ZN5ccSetD1Ev
0000000000602260	cmn	w28, #0x1
0000000000602264	b.eq	0x6022fc
0000000000602268	ldr	x8, [sp, #0x10]
000000000060226c	ldr	w9, [x8]
0000000000602270	mov	x8, x19
0000000000602274	cmp	w9, w28
0000000000602278	b.eq	0x60228c
000000000060227c	ldr	w9, [x25]
0000000000602280	mov	x8, x21
0000000000602284	cmp	w9, w28
0000000000602288	b.ne	0x6022fc
000000000060228c	str	w27, [x8]
0000000000602290	add	x0, sp, #0xc8
0000000000602294	bl	__ZN5ccSetD1Ev
0000000000602298	add	x0, sp, #0x120
000000000060229c	mov	x1, x27
00000000006022a0	bl	__ZNK5ccSet7NextMemEi
00000000006022a4	mov	x27, x0
00000000006022a8	cmn	w0, #0x1
00000000006022ac	mov	x28, x25
00000000006022b0	b.ne	0x602154
00000000006022b4	add	x0, sp, #0x120
00000000006022b8	bl	__ZN5ccSetD1Ev
00000000006022bc	add	x0, sp, #0x178
00000000006022c0	bl	__ZN5ccSetD1Ev
00000000006022c4	cmn	w26, #0x1
00000000006022c8	ldp	w22, w25, [sp, #0x8]
00000000006022cc	ldr	w27, [sp]
; ... (truncated 121 instructions)
```

### `AbasQuery::CheckIgnoredHydrogensAreNonIsotopic() const`

- **符号原名**：`__ZNK9AbasQuery35CheckIgnoredHydrogensAreNonIsotopicEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：345 行

```asm
00000000005fc598	stp	d15, d14, [sp, #-0xa0]!
00000000005fc59c	stp	d13, d12, [sp, #0x10]
00000000005fc5a0	stp	d11, d10, [sp, #0x20]
00000000005fc5a4	stp	d9, d8, [sp, #0x30]
00000000005fc5a8	stp	x28, x27, [sp, #0x40]
00000000005fc5ac	stp	x26, x25, [sp, #0x50]
00000000005fc5b0	stp	x24, x23, [sp, #0x60]
00000000005fc5b4	stp	x22, x21, [sp, #0x70]
00000000005fc5b8	stp	x20, x19, [sp, #0x80]
00000000005fc5bc	stp	x29, x30, [sp, #0x90]
00000000005fc5c0	add	x29, sp, #0x90
00000000005fc5c4	sub	sp, sp, #0x160
00000000005fc5c8	ldrsw	x8, [x0, #0xb84]
00000000005fc5cc	ldr	x9, [x0, #0x788]
00000000005fc5d0	ldr	w21, [x9, x8, lsl #2]
00000000005fc5d4	cbz	w21, 0x5fc87c
00000000005fc5d8	mov	x19, x0
00000000005fc5dc	sub	x0, x29, #0xe8
00000000005fc5e0	mov	w1, #-0x1
00000000005fc5e4	bl	__ZN5ccSetC1Ei
00000000005fc5e8	ldrsw	x20, [x19, #0xa58]
00000000005fc5ec	ldr	w8, [x19, #0xb88]
00000000005fc5f0	cmp	w20, w8
00000000005fc5f4	b.ge	0x5fc61c
00000000005fc5f8	ldr	x8, [x19, #0xd38]
00000000005fc5fc	ldr	w1, [x8, x20, lsl #2]
00000000005fc600	sub	x0, x29, #0xe8
00000000005fc604	mov	w2, #0x1
00000000005fc608	bl	__ZN5ccSet6SetMemEib
00000000005fc60c	add	x20, x20, #0x1
00000000005fc610	ldrsw	x8, [x19, #0xb88]
00000000005fc614	cmp	x20, x8
00000000005fc618	b.lt	0x5fc5f8
00000000005fc61c	ldrb	w8, [x19, #0xe7b]
00000000005fc620	cbz	w8, 0x5fc890
00000000005fc624	sub	x0, x29, #0xe8
00000000005fc628	mov	w1, #-0x1
00000000005fc62c	bl	__ZNK5ccSet7NextMemEi
00000000005fc630	mov	x20, x0
00000000005fc634	scvtf	d8, w21
00000000005fc638	adrp	x25, 876 ; 0x968000
00000000005fc63c	add	x25, x25, #0xa34
00000000005fc640	movi	d9, #0000000000000000
00000000005fc644	fmov	d10, #1.00000000
00000000005fc648	fmov	d11, #2.00000000
00000000005fc64c	fmov	d12, #3.00000000
00000000005fc650	fmov	d13, #4.00000000
00000000005fc654	fmov	d14, #1.50000000
00000000005fc658	cmn	w20, #0x1
00000000005fc65c	b.eq	0x5fc884
00000000005fc660	ldr	x8, [x19, #0xf58]
00000000005fc664	ldr	x0, [x8, #0x118]
00000000005fc668	ldr	x8, [x0]
00000000005fc66c	ldr	x8, [x8, #0x1d8]
00000000005fc670	mov	x1, x20
00000000005fc674	blr	x8
00000000005fc678	mov	x21, x0
00000000005fc67c	ldr	x8, [x19, #0xf58]
00000000005fc680	ldr	x0, [x8, #0x118]
00000000005fc684	ldr	x8, [x0]
00000000005fc688	ldr	x8, [x8, #0x58]
00000000005fc68c	mov	x1, x20
00000000005fc690	blr	x8
00000000005fc694	ldr	x8, [x19, #0xf58]
00000000005fc698	ldr	x8, [x8, #0x118]
00000000005fc69c	add	x1, x8, #0x188
00000000005fc6a0	add	x8, sp, #0x58
00000000005fc6a4	bl	__ZNK5ccSetanERKS_
00000000005fc6a8	add	x8, sp, #0xb0
00000000005fc6ac	add	x0, sp, #0x58
00000000005fc6b0	sub	x1, x29, #0xe8
00000000005fc6b4	bl	__ZNK5ccSetmiERKS_
00000000005fc6b8	add	x0, sp, #0x58
00000000005fc6bc	bl	__ZN5ccSetD1Ev
00000000005fc6c0	add	x0, sp, #0xb0
00000000005fc6c4	mov	w1, #-0x1
00000000005fc6c8	bl	__ZNK5ccSet7NextMemEi
00000000005fc6cc	mov	x22, x0
00000000005fc6d0	scvtf	d0, w21
00000000005fc6d4	fadd	d9, d9, d0
00000000005fc6d8	cmn	w22, #0x1
00000000005fc6dc	b.eq	0x5fc70c
00000000005fc6e0	mov	x0, x19
00000000005fc6e4	mov	x1, x22
00000000005fc6e8	bl	__ZNK9AbasQuery40DoesTargetAtomMatchQueryImplicitHydrogenEi
00000000005fc6ec	fadd	d0, d9, d10
00000000005fc6f0	cmp	w0, #0x0
00000000005fc6f4	fcsel	d9, d0, d9, ne
00000000005fc6f8	add	x0, sp, #0xb0
00000000005fc6fc	mov	x1, x22
00000000005fc700	bl	__ZNK5ccSet7NextMemEi
00000000005fc704	mov	x22, x0
00000000005fc708	b	0x5fc6d8
00000000005fc70c	ldr	x8, [x19, #0xf58]
00000000005fc710	ldr	x0, [x8, #0x118]
00000000005fc714	ldr	x8, [x0]
00000000005fc718	ldr	x8, [x8, #0x58]
00000000005fc71c	mov	x1, x20
00000000005fc720	blr	x8
00000000005fc724	add	x8, sp, #0x58
00000000005fc728	sub	x1, x29, #0xe8
00000000005fc72c	bl	__ZNK5ccSetmiERKS_
00000000005fc730	add	x0, sp, #0x58
00000000005fc734	mov	w1, #-0x1
00000000005fc738	bl	__ZNK5ccSet7NextMemEi
00000000005fc73c	mov	x21, x0
00000000005fc740	cmn	w21, #0x1
00000000005fc744	b.eq	0x5fc858
00000000005fc748	ldr	x8, [x19, #0xf58]
00000000005fc74c	ldr	x0, [x8, #0x118]
00000000005fc750	ldr	x8, [x0]
00000000005fc754	ldr	x8, [x8, #0x60]
00000000005fc758	mov	x1, x21
00000000005fc75c	blr	x8
00000000005fc760	mov	x1, x0
00000000005fc764	mov	x0, sp
00000000005fc768	bl	__ZN5ccSetC1ERKS_
00000000005fc76c	mov	x0, sp
00000000005fc770	mov	w1, #-0x1
00000000005fc774	bl	__ZNK5ccSet7NextMemEi
00000000005fc778	mov	x22, x0
00000000005fc77c	cmn	w22, #0x1
00000000005fc780	b.eq	0x5fc83c
00000000005fc784	ldr	x8, [x19, #0xf58]
00000000005fc788	ldr	x24, [x8, #0x118]
00000000005fc78c	ldr	x8, [x24]
00000000005fc790	ldr	x8, [x8, #0x40]
00000000005fc794	mov	x0, x24
00000000005fc798	mov	x1, x22
00000000005fc79c	blr	x8
00000000005fc7a0	mov	x23, x0
00000000005fc7a4	ldr	x8, [x24]
00000000005fc7a8	ldr	x8, [x8, #0x48]
00000000005fc7ac	mov	x0, x24
00000000005fc7b0	mov	x1, x22
00000000005fc7b4	blr	x8
00000000005fc7b8	cmp	w23, w21
00000000005fc7bc	ccmp	w0, w20, #0x0, eq
00000000005fc7c0	b.eq	0x5fc7d0
00000000005fc7c4	cmp	w23, w20
00000000005fc7c8	ccmp	w0, w21, #0x0, eq
00000000005fc7cc	b.ne	0x5fc828
00000000005fc7d0	ldr	x8, [x19, #0xf58]
00000000005fc7d4	ldr	x0, [x8, #0x118]
00000000005fc7d8	ldr	x8, [x0]
00000000005fc7dc	ldr	x8, [x8, #0xa0]
00000000005fc7e0	mov	x1, x22
00000000005fc7e4	blr	x8
00000000005fc7e8	cmp	w0, #0x7
00000000005fc7ec	b.hi	0x5fc828
00000000005fc7f0	mov	w8, w0
00000000005fc7f4	adr	x9, #16
00000000005fc7f8	ldrb	w10, [x25, x8]
00000000005fc7fc	add	x9, x9, x10, lsl #2
00000000005fc800	br	x9
00000000005fc804	fadd	d9, d9, d10
00000000005fc808	b	0x5fc828
00000000005fc80c	fadd	d9, d9, d14
00000000005fc810	b	0x5fc828
00000000005fc814	fadd	d9, d9, d11
00000000005fc818	b	0x5fc828
00000000005fc81c	fadd	d9, d9, d12
00000000005fc820	b	0x5fc828
00000000005fc824	fadd	d9, d9, d13
00000000005fc828	mov	x0, sp
00000000005fc82c	mov	x1, x22
00000000005fc830	bl	__ZNK5ccSet7NextMemEi
00000000005fc834	mov	x22, x0
00000000005fc838	b	0x5fc77c
00000000005fc83c	mov	x0, sp
00000000005fc840	bl	__ZN5ccSetD1Ev
00000000005fc844	add	x0, sp, #0x58
00000000005fc848	mov	x1, x21
00000000005fc84c	bl	__ZNK5ccSet7NextMemEi
00000000005fc850	mov	x21, x0
00000000005fc854	b	0x5fc740
00000000005fc858	add	x0, sp, #0x58
00000000005fc85c	bl	__ZN5ccSetD1Ev
00000000005fc860	add	x0, sp, #0xb0
00000000005fc864	bl	__ZN5ccSetD1Ev
00000000005fc868	sub	x0, x29, #0xe8
00000000005fc86c	mov	x1, x20
00000000005fc870	bl	__ZNK5ccSet7NextMemEi
00000000005fc874	mov	x20, x0
00000000005fc878	b	0x5fc658
00000000005fc87c	mov	w19, #0x1
00000000005fc880	b	0x5fca30
00000000005fc884	fcmp	d9, d8
00000000005fc888	cset	w19, ge
00000000005fc88c	b	0x5fca28
00000000005fc890	ldrsw	x8, [x19, #0xb84]
00000000005fc894	ldr	x9, [x19, #0x770]
00000000005fc898	mov	w10, #0x18
00000000005fc89c	smaddl	x24, w8, w10, x9
00000000005fc8a0	mov	x25, x24
00000000005fc8a4	ldr	x8, [x25, #0x8]!
00000000005fc8a8	ldr	x9, [x24]
00000000005fc8ac	cmp	x8, x9
00000000005fc8b0	b.eq	0x5fca24
00000000005fc8b4	mov	x26, #0x0
00000000005fc8b8	ldrsw	x12, [x19, #0xa58]
00000000005fc8bc	ldr	w13, [x19, #0xb88]
00000000005fc8c0	cmp	w12, w13
00000000005fc8c4	b.ge	0x5fca14
00000000005fc8c8	add	x10, x9, x26, lsl #3
00000000005fc8cc	ldp	w20, w27, [x10]
00000000005fc8d0	ldr	x11, [x19, #0xd20]
00000000005fc8d4	lsl	x10, x12, #2
00000000005fc8d8	sub	w12, w13, w12
00000000005fc8dc	ldr	w13, [x11, x10]
00000000005fc8e0	cmp	w13, w20
00000000005fc8e4	b.eq	0x5fc8f8
00000000005fc8e8	add	x10, x10, #0x4
00000000005fc8ec	subs	w12, w12, #0x1
00000000005fc8f0	b.ne	0x5fc8dc
00000000005fc8f4	b	0x5fca14
00000000005fc8f8	ldr	x11, [x19, #0xd38]
00000000005fc8fc	ldr	w21, [x11, x10]
00000000005fc900	cmn	w21, #0x1
00000000005fc904	b.eq	0x5fca14
00000000005fc908	ldr	x8, [x19, #0xf58]
00000000005fc90c	ldr	x0, [x8, #0x118]
00000000005fc910	ldr	x8, [x0]
00000000005fc914	ldr	x8, [x8, #0x58]
00000000005fc918	mov	x1, x21
00000000005fc91c	blr	x8
00000000005fc920	ldr	x8, [x19, #0xf58]
00000000005fc924	ldr	x8, [x8, #0x118]
00000000005fc928	add	x1, x8, #0x188
00000000005fc92c	add	x8, sp, #0x58
00000000005fc930	bl	__ZNK5ccSetanERKS_
00000000005fc934	add	x8, sp, #0xb0
00000000005fc938	add	x0, sp, #0x58
00000000005fc93c	sub	x1, x29, #0xe8
00000000005fc940	bl	__ZNK5ccSetmiERKS_
00000000005fc944	add	x0, sp, #0x58
00000000005fc948	bl	__ZN5ccSetD1Ev
00000000005fc94c	ldr	x8, [x19, #0xf58]
00000000005fc950	ldr	x0, [x8, #0x118]
00000000005fc954	ldr	x8, [x0]
00000000005fc958	ldr	x8, [x8, #0x1d8]
00000000005fc95c	mov	x1, x21
00000000005fc960	blr	x8
00000000005fc964	mov	x22, x0
00000000005fc968	add	x0, sp, #0xb0
00000000005fc96c	mov	w1, #-0x1
00000000005fc970	bl	__ZNK5ccSet7NextMemEi
00000000005fc974	mov	x23, x0
00000000005fc978	cmn	w23, #0x1
00000000005fc97c	b.eq	0x5fc9a4
; ... (truncated 95 instructions)
```

### `AbasQuery::sp2_matches(int)`

- **符号原名**：`__ZN9AbasQuery11sp2_matchesEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：273 行

```asm
0000000000601920	sub	sp, sp, #0x140
0000000000601924	stp	x28, x27, [sp, #0xe0]
0000000000601928	stp	x26, x25, [sp, #0xf0]
000000000060192c	stp	x24, x23, [sp, #0x100]
0000000000601930	stp	x22, x21, [sp, #0x110]
0000000000601934	stp	x20, x19, [sp, #0x120]
0000000000601938	stp	x29, x30, [sp, #0x130]
000000000060193c	add	x29, sp, #0x130
0000000000601940	stur	w1, [x29, #-0x5c]
0000000000601944	ldrsw	x10, [x0, #0xa5c]
0000000000601948	ldr	w11, [x0, #0xb8c]
000000000060194c	cmp	w10, w11
0000000000601950	b.ge	0x601aec
0000000000601954	mov	x23, x1
0000000000601958	mov	x19, x0
000000000060195c	ldr	x9, [x0, #0xd50]
0000000000601960	lsl	x8, x10, #2
0000000000601964	sub	w10, w11, w10
0000000000601968	ldr	w11, [x9, x8]
000000000060196c	cmp	w11, w23
0000000000601970	b.eq	0x601984
0000000000601974	add	x8, x8, #0x4
0000000000601978	subs	w10, w10, #0x1
000000000060197c	b.ne	0x601968
0000000000601980	b	0x601aec
0000000000601984	ldr	x9, [x19, #0xd68]
0000000000601988	ldr	w20, [x9, x8]
000000000060198c	cmn	w20, #0x1
0000000000601990	b.eq	0x601aec
0000000000601994	ldrb	w8, [x19, #0xe7b]
0000000000601998	cbz	w8, 0x601a0c
000000000060199c	ldr	x8, [x19, #0xf58]
00000000006019a0	ldr	x8, [x8, #0x118]
00000000006019a4	add	x0, x8, #0x2e8
00000000006019a8	mov	x1, x20
00000000006019ac	bl	__ZNK5ccSet5IsMemEi
00000000006019b0	cbz	w0, 0x6019ec
00000000006019b4	ldr	x8, [x19]
00000000006019b8	ldr	x8, [x8, #0xa0]
00000000006019bc	mov	x0, x19
00000000006019c0	mov	x1, x23
00000000006019c4	blr	x8
00000000006019c8	mov	x21, x0
00000000006019cc	ldr	x8, [x19, #0xf58]
00000000006019d0	ldr	x0, [x8, #0x118]
00000000006019d4	ldr	x8, [x0]
00000000006019d8	ldr	x8, [x8, #0xa0]
00000000006019dc	mov	x1, x20
00000000006019e0	blr	x8
00000000006019e4	cmp	w21, w0
00000000006019e8	b.ne	0x601a04
00000000006019ec	ldr	x8, [x19, #0xf58]
00000000006019f0	ldr	x8, [x8, #0x118]
00000000006019f4	add	x0, x8, #0x3f0
00000000006019f8	mov	x1, x20
00000000006019fc	bl	__ZNK5ccSet5IsMemEi
0000000000601a00	tbz	w0, #0x0, 0x601a0c
0000000000601a04	mov	w24, #0x1
0000000000601a08	b	0x601af0
0000000000601a0c	ldr	x22, [x19, #0xf50]
0000000000601a10	ldr	x8, [x19, #0xf58]
0000000000601a14	add	x0, x8, #0xb8
0000000000601a18	mov	x1, x20
0000000000601a1c	bl	__ZNK5ccSet5IsMemEi
0000000000601a20	ldr	x8, [x19, #0xf58]
0000000000601a24	ldr	x8, [x8, #0x118]
0000000000601a28	ldr	x9, [x8]
0000000000601a2c	cmp	w0, #0x0
0000000000601a30	mov	w10, #0xc8
0000000000601a34	mov	w11, #0xd0
0000000000601a38	csel	x10, x11, x10, ne
0000000000601a3c	ldr	x9, [x9, x10]
0000000000601a40	mov	x0, x8
0000000000601a44	mov	x1, x20
0000000000601a48	blr	x9
0000000000601a4c	mov	x21, x0
0000000000601a50	ldrh	w8, [x19, #0x8e0]
0000000000601a54	cmp	w8, #0x22
0000000000601a58	b.hi	0x601a68
0000000000601a5c	cmp	w21, #0x3
0000000000601a60	ccmp	w21, #0x1, #0x8, ne
0000000000601a64	b.lt	0x601aec
0000000000601a68	add	x22, x22, #0x1c
0000000000601a6c	mov	w24, #0x1
0000000000601a70	mov	x0, x22
0000000000601a74	mov	w1, #0x1
0000000000601a78	mov	x2, x21
0000000000601a7c	bl	__ZNK12ccTetDbLogic18QueryMatchesTargetE12ccStereoCodeS0_
0000000000601a80	mov	x25, x0
0000000000601a84	mov	x0, x22
0000000000601a88	mov	w1, #0x2
0000000000601a8c	mov	x2, x21
0000000000601a90	bl	__ZNK12ccTetDbLogic18QueryMatchesTargetE12ccStereoCodeS0_
0000000000601a94	cbz	w25, 0x601a9c
0000000000601a98	tbnz	w0, #0x0, 0x601af0
0000000000601a9c	orr	w8, w25, w0
0000000000601aa0	cmp	w8, #0x1
0000000000601aa4	b.ne	0x601aec
0000000000601aa8	ldr	x8, [x19, #0xe48]
0000000000601aac	cbz	x8, 0x601aec
0000000000601ab0	add	x0, x19, #0xe40
0000000000601ab4	add	x9, x19, #0xe48
0000000000601ab8	mov	x10, x9
0000000000601abc	ldr	w11, [x8, #0x20]
0000000000601ac0	add	x12, x8, #0x8
0000000000601ac4	cmp	w11, w23
0000000000601ac8	csel	x11, x12, x8, lt
0000000000601acc	csel	x10, x10, x8, lt
0000000000601ad0	ldr	x8, [x11]
0000000000601ad4	cbnz	x8, 0x601abc
0000000000601ad8	cmp	x10, x9
0000000000601adc	b.eq	0x601aec
0000000000601ae0	ldr	w8, [x10, #0x20]
0000000000601ae4	cmp	w8, w23
0000000000601ae8	b.le	0x601b14
0000000000601aec	mov	w24, #0x0
0000000000601af0	mov	x0, x24
0000000000601af4	ldp	x29, x30, [sp, #0x130]
0000000000601af8	ldp	x20, x19, [sp, #0x120]
0000000000601afc	ldp	x22, x21, [sp, #0x110]
0000000000601b00	ldp	x24, x23, [sp, #0x100]
0000000000601b04	ldp	x26, x25, [sp, #0xf0]
0000000000601b08	ldp	x28, x27, [sp, #0xe0]
0000000000601b0c	add	sp, sp, #0x140
0000000000601b10	ret
0000000000601b14	sub	x8, x29, #0x5c
0000000000601b18	str	x8, [sp, #0x30]
0000000000601b1c	adrp	x2, 931 ; 0x9a4000
0000000000601b20	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
0000000000601b24	sub	x1, x29, #0x5c
0000000000601b28	add	x3, sp, #0x30
0000000000601b2c	sub	x4, x29, #0x60
0000000000601b30	bl	__ZNSt3__16__treeINS_12__value_typeIiP12ccStereo_sp2EENS_19__map_value_compareIiS4_NS_4lessIiEELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
0000000000601b34	ldr	x23, [x0, #0x28]
0000000000601b38	mov	w8, #-0x1
0000000000601b3c	stur	w8, [x29, #-0x60]
0000000000601b40	stur	w8, [x29, #-0x68]
0000000000601b44	stp	w8, w8, [x29, #-0x74]
0000000000601b48	stp	w8, w8, [x29, #-0x7c]
0000000000601b4c	stp	w8, w8, [x29, #-0x84]
0000000000601b50	stp	w8, w8, [x29, #-0x8c]
0000000000601b54	ldr	x8, [x19, #0xf58]
0000000000601b58	ldr	x24, [x8, #0x118]
0000000000601b5c	ldr	x8, [x24]
0000000000601b60	ldr	x8, [x8, #0x40]
0000000000601b64	mov	x0, x24
0000000000601b68	mov	x1, x20
0000000000601b6c	blr	x8
0000000000601b70	stur	w0, [x29, #-0x6c]
0000000000601b74	ldr	x8, [x24]
0000000000601b78	ldr	x8, [x8, #0x48]
0000000000601b7c	mov	x0, x24
0000000000601b80	mov	x1, x20
0000000000601b84	blr	x8
0000000000601b88	stur	w0, [x29, #-0x64]
0000000000601b8c	stp	w20, w20, [x29, #-0x94]
0000000000601b90	ldr	x8, [x19, #0xf58]
0000000000601b94	ldr	x0, [x8, #0x118]
0000000000601b98	sub	x1, x29, #0x90
0000000000601b9c	sub	x2, x29, #0x60
0000000000601ba0	sub	x3, x29, #0x64
0000000000601ba4	sub	x4, x29, #0x80
0000000000601ba8	sub	x5, x29, #0x84
0000000000601bac	sub	x6, x29, #0x70
0000000000601bb0	sub	x7, x29, #0x74
0000000000601bb4	bl	__ZNK16ccMolOrMstSource17FindEndOfCumuleneERiS0_S0_S0_S0_S0_S0_
0000000000601bb8	ldr	x8, [x19, #0xf58]
0000000000601bbc	ldr	x0, [x8, #0x118]
0000000000601bc0	sub	x1, x29, #0x94
0000000000601bc4	sub	x2, x29, #0x68
0000000000601bc8	sub	x3, x29, #0x6c
0000000000601bcc	sub	x4, x29, #0x88
0000000000601bd0	sub	x5, x29, #0x8c
0000000000601bd4	sub	x6, x29, #0x78
0000000000601bd8	sub	x7, x29, #0x7c
0000000000601bdc	bl	__ZNK16ccMolOrMstSource17FindEndOfCumuleneERiS0_S0_S0_S0_S0_S0_
0000000000601be0	ldp	w2, w25, [x29, #-0x64]
0000000000601be4	sxtw	x25, w25
0000000000601be8	ldr	x8, [x19, #0xdf8]
0000000000601bec	ldr	w26, [x8, x25, lsl #2]
0000000000601bf0	ldursw	x9, [x29, #-0x68]
0000000000601bf4	ldr	w10, [x23, #0x48]
0000000000601bf8	sub	x27, x29, #0x74
0000000000601bfc	sub	x28, x29, #0x70
0000000000601c00	cmp	w26, w10
0000000000601c04	b.ne	0x601c10
0000000000601c08	mov	x24, x9
0000000000601c0c	b	0x601c24
0000000000601c10	ldur	w10, [x29, #-0x6c]
0000000000601c14	stur	w2, [x29, #-0x6c]
0000000000601c18	mov	x24, x25
0000000000601c1c	mov	x2, x10
0000000000601c20	mov	x25, x9
0000000000601c24	ldr	w8, [x8, x9, lsl #2]
0000000000601c28	str	w8, [sp, #0x2c]
0000000000601c2c	ldr	x8, [x19, #0xf58]
0000000000601c30	ldr	x0, [x8, #0x118]
0000000000601c34	ldr	x8, [x0]
0000000000601c38	ldr	x8, [x8, #0x8]
0000000000601c3c	mov	x1, x25
0000000000601c40	blr	x8
0000000000601c44	mov	x1, x0
0000000000601c48	ldr	w2, [x23, #0x48]
0000000000601c4c	ldp	w4, w5, [x23, #0x8]
0000000000601c50	sub	x8, x29, #0x84
0000000000601c54	str	x8, [sp, #0x18]
0000000000601c58	sub	x8, x29, #0x80
0000000000601c5c	stp	x27, x8, [sp, #0x8]
0000000000601c60	add	x6, sp, #0x98
0000000000601c64	add	x7, sp, #0x94
0000000000601c68	str	x28, [sp]
0000000000601c6c	mov	x0, x19
0000000000601c70	mov	x3, x25
0000000000601c74	bl	__ZNK9AbasQuery12DoOneSp2SideEiiiiiRiS0_S0_S0_S0_S0_
0000000000601c78	tbnz	w0, #0x0, 0x601a04
0000000000601c7c	ldr	x8, [x19, #0xf58]
0000000000601c80	ldr	x0, [x8, #0x118]
0000000000601c84	ldur	w2, [x29, #-0x6c]
0000000000601c88	ldr	x8, [x0]
0000000000601c8c	ldr	x8, [x8, #0x8]
0000000000601c90	mov	x1, x24
0000000000601c94	blr	x8
0000000000601c98	mov	x1, x0
0000000000601c9c	ldr	w2, [x23, #0x4c]
0000000000601ca0	ldp	w4, w5, [x23, #0x10]
0000000000601ca4	sub	x8, x29, #0x8c
0000000000601ca8	sub	x9, x29, #0x88
0000000000601cac	stp	x9, x8, [sp, #0x10]
0000000000601cb0	sub	x8, x29, #0x7c
0000000000601cb4	sub	x9, x29, #0x78
0000000000601cb8	stp	x9, x8, [sp]
0000000000601cbc	add	x6, sp, #0x90
0000000000601cc0	add	x7, sp, #0x8c
0000000000601cc4	mov	x0, x19
0000000000601cc8	mov	x3, x24
0000000000601ccc	bl	__ZNK9AbasQuery12DoOneSp2SideEiiiiiRiS0_S0_S0_S0_S0_
0000000000601cd0	tbnz	w0, #0x0, 0x601a04
0000000000601cd4	ldp	w4, w3, [sp, #0x94]
0000000000601cd8	ldp	w6, w5, [sp, #0x8c]
0000000000601cdc	add	x0, sp, #0x30
0000000000601ce0	mov	w1, #0x2
0000000000601ce4	mov	x2, x20
0000000000601ce8	mov	x7, x21
0000000000601cec	bl	__ZN13ccStereo_BaseC2E12ccStereoTypeiiiii12ccStereoCode
0000000000601cf0	strb	wzr, [sp, #0x84]
0000000000601cf4	str	w26, [sp, #0x78]
0000000000601cf8	ldr	w8, [sp, #0x2c]
0000000000601cfc	stp	w8, wzr, [sp, #0x7c]
0000000000601d00	adrp	x8, 960 ; 0x9c1000
0000000000601d04	add	x8, x8, #0x3b8
; ... (truncated 23 instructions)
```

### `AbasQuery::AtomMatch_Type(int, int, int, int) const`

- **符号原名**：`__ZNK9AbasQuery14AtomMatch_TypeEiiii`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：259 行

```asm
0000000000603568	sub	sp, sp, #0x1a0
000000000060356c	stp	x24, x23, [sp, #0x160]
0000000000603570	stp	x22, x21, [sp, #0x170]
0000000000603574	stp	x20, x19, [sp, #0x180]
0000000000603578	stp	x29, x30, [sp, #0x190]
000000000060357c	add	x29, sp, #0x190
0000000000603580	mov	x21, x3
0000000000603584	mov	x20, x2
0000000000603588	mov	x22, x1
000000000060358c	mov	x19, x0
0000000000603590	cmp	w2, w4
0000000000603594	b.ne	0x6035f0
0000000000603598	cmp	w20, #0xdd
000000000060359c	b.ne	0x6035e8
00000000006035a0	ldrb	w8, [x19, #0xe79]
00000000006035a4	cbz	w8, 0x6035e8
00000000006035a8	ldr	x8, [x19]
00000000006035ac	ldr	x8, [x8, #0x100]
00000000006035b0	mov	x0, x19
00000000006035b4	mov	x1, x22
00000000006035b8	blr	x8
00000000006035bc	mov	x20, x0
00000000006035c0	ldr	x8, [x19, #0xf58]
00000000006035c4	ldr	x0, [x8, #0x118]
00000000006035c8	ldr	x8, [x0]
00000000006035cc	ldr	x8, [x8, #0x100]
00000000006035d0	mov	x1, x21
00000000006035d4	blr	x8
00000000006035d8	mov	x1, x0
00000000006035dc	mov	x0, x20
00000000006035e0	bl	__ZNK5ccSeteqERKS_
00000000006035e4	cbz	w0, 0x603604
00000000006035e8	mov	w0, #0x1
00000000006035ec	b	0x603604
00000000006035f0	subs	w8, w20, #0xdc
00000000006035f4	b.lt	0x603600
00000000006035f8	ldrb	w9, [x19, #0xe79]
00000000006035fc	cbz	w9, 0x60361c
0000000000603600	mov	w0, #0x0
0000000000603604	ldp	x29, x30, [sp, #0x190]
0000000000603608	ldp	x20, x19, [sp, #0x180]
000000000060360c	ldp	x22, x21, [sp, #0x170]
0000000000603610	ldp	x24, x23, [sp, #0x160]
0000000000603614	add	sp, sp, #0x1a0
0000000000603618	ret
000000000060361c	mov	w0, #0x0
0000000000603620	cmp	w8, #0x19
0000000000603624	b.hi	0x603604
0000000000603628	mov	x23, x4
000000000060362c	adrp	x9, 869 ; 0x968000
0000000000603630	add	x9, x9, #0xa4d
0000000000603634	adr	x10, #-76
0000000000603638	ldrb	w11, [x9, x8]
000000000060363c	add	x10, x10, x11, lsl #2
0000000000603640	br	x10
0000000000603644	ldr	x8, [x19, #0xf58]
0000000000603648	ldr	x0, [x8, #0x118]
000000000060364c	ldr	x8, [x0]
0000000000603650	ldr	x8, [x8, #0x1f0]
0000000000603654	mov	x1, x21
0000000000603658	blr	x8
000000000060365c	mov	x20, x0
0000000000603660	ldr	x8, [x19]
0000000000603664	ldr	x8, [x8, #0x1f0]
0000000000603668	mov	x0, x19
000000000060366c	mov	x1, x22
0000000000603670	blr	x8
0000000000603674	cmp	w20, w0
0000000000603678	b.eq	0x6035e8
000000000060367c	b	0x603600
0000000000603680	add	x1, x19, #0xb10
0000000000603684	sub	x0, x29, #0x88
0000000000603688	bl	__ZN5ccSetC1ERKS_
000000000060368c	add	x8, sp, #0xb0
0000000000603690	mov	x0, x21
0000000000603694	bl	__Z9ccMakeSeti
0000000000603698	ldr	w8, [sp, #0x100]
000000000060369c	cmn	w8, #0x1
00000000006036a0	b.eq	0x6038e8
00000000006036a4	add	x0, sp, #0xb0
00000000006036a8	mov	w1, #-0x1
00000000006036ac	bl	__ZNK5ccSet7NextMemEi
00000000006036b0	mov	x21, x0
00000000006036b4	cmn	w21, #0x1
00000000006036b8	b.eq	0x60372c
00000000006036bc	ldr	x8, [x19, #0xf58]
00000000006036c0	ldr	x0, [x8, #0x118]
00000000006036c4	ldr	x8, [x0]
00000000006036c8	ldr	x8, [x8, #0x80]
00000000006036cc	mov	x1, x21
00000000006036d0	blr	x8
00000000006036d4	cmp	w0, #0x6
00000000006036d8	ccmp	w0, #0x1, #0x4, ne
00000000006036dc	b.ne	0x60377c
00000000006036e0	cmp	w20, #0xeb
00000000006036e4	b.ne	0x6036fc
00000000006036e8	ldr	x8, [x19, #0xf58]
00000000006036ec	add	x0, x8, #0x128
00000000006036f0	mov	x1, x21
00000000006036f4	bl	__ZNK5ccSet5IsMemEi
00000000006036f8	tbnz	w0, #0x0, 0x60377c
00000000006036fc	ldr	x8, [x19, #0xf58]
0000000000603700	ldr	x0, [x8, #0x118]
0000000000603704	ldr	x8, [x0]
0000000000603708	ldr	x8, [x8, #0x10]
000000000060370c	mov	x1, x21
0000000000603710	blr	x8
0000000000603714	tbnz	w0, #0x0, 0x60377c
0000000000603718	add	x0, sp, #0xb0
000000000060371c	mov	x1, x21
0000000000603720	bl	__ZNK5ccSet7NextMemEi
0000000000603724	mov	x21, x0
0000000000603728	b	0x6036b4
000000000060372c	sub	x0, x29, #0x88
0000000000603730	add	x1, sp, #0xb0
0000000000603734	bl	__ZN5ccSetpLERKS_
0000000000603738	ldr	x8, [x19, #0xf58]
000000000060373c	ldr	x0, [x8, #0x118]
0000000000603740	mov	x8, sp
0000000000603744	add	x1, sp, #0xb0
0000000000603748	bl	__ZNK16ccMolOrMstSource8Alpha_AAERK5ccSet
000000000060374c	add	x8, sp, #0x58
0000000000603750	mov	x0, sp
0000000000603754	sub	x1, x29, #0x88
0000000000603758	bl	__ZNK5ccSetmiERKS_
000000000060375c	add	x0, sp, #0xb0
0000000000603760	add	x1, sp, #0x58
0000000000603764	bl	__ZN5ccSetaSERKS_
0000000000603768	add	x0, sp, #0x58
000000000060376c	bl	__ZN5ccSetD1Ev
0000000000603770	mov	x0, sp
0000000000603774	bl	__ZN5ccSetD1Ev
0000000000603778	b	0x603698
000000000060377c	add	x0, sp, #0xb0
0000000000603780	bl	__ZN5ccSetD1Ev
0000000000603784	sub	x0, x29, #0x88
0000000000603788	bl	__ZN5ccSetD1Ev
000000000060378c	b	0x603600
0000000000603790	cmp	w23, #0x1
0000000000603794	b.ne	0x6035e8
0000000000603798	b	0x603600
000000000060379c	ldr	x0, [x19, #0x448]
00000000006037a0	ldr	x8, [x0]
00000000006037a4	ldr	x8, [x8, #0x198]
00000000006037a8	mov	x1, x22
00000000006037ac	blr	x8
00000000006037b0	add	x1, x0, #0x78
00000000006037b4	mov	x0, x19
00000000006037b8	mov	x2, x21
00000000006037bc	mov	x3, x23
00000000006037c0	bl	__ZNK9AbasQuery18FlexMatch_AtomListERK5ccSetii
00000000006037c4	b	0x603864
00000000006037c8	bl	__Z6ccGlobv
00000000006037cc	add	x0, x0, #0x68
00000000006037d0	mov	x1, x23
00000000006037d4	bl	__ZNK5ccSet5IsMemEi
00000000006037d8	cmp	w23, #0xde
00000000006037dc	b.ne	0x603864
00000000006037e0	b	0x6035e8
00000000006037e4	mov	w0, #0x0
00000000006037e8	sub	w8, w23, #0xeb
00000000006037ec	cmp	w8, #0x2
00000000006037f0	b.lo	0x603604
00000000006037f4	cmp	w23, #0x1
00000000006037f8	b.eq	0x603604
00000000006037fc	cmp	w23, #0x6
0000000000603800	b.eq	0x603604
0000000000603804	b	0x6035e8
0000000000603808	bl	__Z6ccGlobv
000000000060380c	add	x0, x0, #0xc0
0000000000603810	mov	x1, x23
0000000000603814	bl	__ZNK5ccSet5IsMemEi
0000000000603818	cmp	w23, #0xe0
000000000060381c	b.ne	0x603864
0000000000603820	b	0x6035e8
0000000000603824	ldr	x8, [x19, #0xf58]
0000000000603828	ldr	x0, [x8, #0x118]
000000000060382c	ldr	x8, [x0]
0000000000603830	ldr	x8, [x8, #0x1e8]
0000000000603834	b	0x60385c
0000000000603838	ldr	x8, [x19, #0xf58]
000000000060383c	ldr	x0, [x8, #0x118]
0000000000603840	ldr	x8, [x0]
0000000000603844	ldr	x8, [x8, #0x1f8]
0000000000603848	b	0x60385c
000000000060384c	ldr	x8, [x19, #0xf58]
0000000000603850	ldr	x0, [x8, #0x118]
0000000000603854	ldr	x8, [x0]
0000000000603858	ldr	x8, [x8, #0x200]
000000000060385c	mov	x1, x21
0000000000603860	blr	x8
0000000000603864	tbz	w0, #0x0, 0x603600
0000000000603868	b	0x6035e8
000000000060386c	ldr	x8, [x19, #0xf58]
0000000000603870	ldr	x0, [x8, #0x118]
0000000000603874	ldr	x8, [x0]
0000000000603878	ldr	x8, [x8, #0xf8]
000000000060387c	mov	x1, x21
0000000000603880	blr	x8
0000000000603884	mov	x20, x0
0000000000603888	ldr	x8, [x19]
000000000060388c	ldr	x8, [x8, #0xf8]
0000000000603890	mov	x0, x19
0000000000603894	mov	x1, x22
0000000000603898	blr	x8
000000000060389c	mov	x8, x0
00000000006038a0	cmp	x20, #0x0
00000000006038a4	ccmp	x0, #0x0, #0x4, eq
00000000006038a8	b.ne	0x6038fc
00000000006038ac	cmp	x8, #0x0
00000000006038b0	ccmp	x20, #0x0, #0x4, eq
00000000006038b4	b.ne	0x60390c
00000000006038b8	cmp	x20, #0x0
00000000006038bc	ccmp	x8, #0x0, #0x4, ne
00000000006038c0	b.eq	0x603644
00000000006038c4	mov	x0, x20
00000000006038c8	mov	x1, x8
00000000006038cc	bl	__ZNSt3__1neB8ue170006IcNS_11char_traitsIcEENS_9allocatorIcEEEEbRKNS_12basic_stringIT_T0_T1_EESB_
00000000006038d0	tbnz	w0, #0x0, 0x603600
00000000006038d4	b	0x603644
00000000006038d8	sub	w8, w23, #0x80
00000000006038dc	cmp	w8, #0x5b
00000000006038e0	b.lo	0x6035e8
00000000006038e4	b	0x603600
00000000006038e8	add	x0, sp, #0xb0
00000000006038ec	bl	__ZN5ccSetD1Ev
00000000006038f0	sub	x0, x29, #0x88
00000000006038f4	bl	__ZN5ccSetD1Ev
00000000006038f8	b	0x6035e8
00000000006038fc	adrp	x1, 786 ; 0x915000
0000000000603900	add	x1, x1, #0x2f9 ; literal pool for: ""
0000000000603904	mov	x0, x8
0000000000603908	b	0x603918
000000000060390c	adrp	x1, 786 ; 0x915000
0000000000603910	add	x1, x1, #0x2f9 ; literal pool for: ""
0000000000603914	mov	x0, x20
0000000000603918	bl	__ZNSt3__1neB8ue170006IcNS_11char_traitsIcEENS_9allocatorIcEEEEbRKNS_12basic_stringIT_T0_T1_EEPKS6_
000000000060391c	tbnz	w0, #0x0, 0x603600
0000000000603920	b	0x603644
0000000000603924	mov	x19, x0
0000000000603928	add	x0, sp, #0x58
000000000060392c	bl	__ZN5ccSetD1Ev
0000000000603930	b	0x603938
0000000000603934	mov	x19, x0
0000000000603938	mov	x0, sp
000000000060393c	bl	__ZN5ccSetD1Ev
0000000000603940	b	0x60395c
0000000000603944	b	0x603958
0000000000603948	mov	x19, x0
000000000060394c	b	0x603964
; ... (truncated 9 instructions)
```

### `AbasQuery::LinkNode_ForgePath(int, int, int)`

- **符号原名**：`__ZN9AbasQuery18LinkNode_ForgePathEiii`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：232 行

```asm
00000000006024b4	sub	sp, sp, #0x1d0
00000000006024b8	stp	x28, x27, [sp, #0x180]
00000000006024bc	stp	x24, x23, [sp, #0x190]
00000000006024c0	stp	x22, x21, [sp, #0x1a0]
00000000006024c4	stp	x20, x19, [sp, #0x1b0]
00000000006024c8	stp	x29, x30, [sp, #0x1c0]
00000000006024cc	add	x29, sp, #0x1c0
00000000006024d0	mov	x20, x3
00000000006024d4	mov	x22, x2
00000000006024d8	mov	x21, x1
00000000006024dc	mov	x19, x0
00000000006024e0	ldr	x0, [x0, #0x448]
00000000006024e4	mov	w1, #0x20
00000000006024e8	mov	w2, #0x10
00000000006024ec	mov	w3, #0x0
00000000006024f0	mov	x4, #0x0
00000000006024f4	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
00000000006024f8	mov	x23, x0
00000000006024fc	add	x0, sp, #0xb8
0000000000602500	bl	__ZN9AbasQuery16LinkNodePathInfoC2Ev
0000000000602504	str	w21, [sp, #0xb8]
0000000000602508	ldr	x8, [x23, #0x38]
000000000060250c	mov	w9, #0x38
0000000000602510	smaddl	x8, w21, w9, x8
0000000000602514	ldr	x8, [x8, #0x28]
0000000000602518	ldr	w22, [x8, w22, sxtw #2]
000000000060251c	ldr	w20, [x8, w20, sxtw #2]
0000000000602520	ldr	x8, [x19]
0000000000602524	ldr	x8, [x8, #0x8]
0000000000602528	mov	x0, x19
000000000060252c	mov	x1, x21
0000000000602530	mov	x2, x22
0000000000602534	blr	x8
0000000000602538	str	w0, [sp, #0xbc]
000000000060253c	ldr	x8, [x19]
0000000000602540	ldr	x8, [x8, #0x8]
0000000000602544	mov	x0, x19
0000000000602548	mov	x1, x21
000000000060254c	mov	x2, x20
0000000000602550	blr	x8
0000000000602554	str	w0, [sp, #0xc0]
0000000000602558	ldrsw	x10, [x19, #0xa58]
000000000060255c	ldr	w11, [x19, #0xb88]
0000000000602560	cmp	w10, w11
0000000000602564	b.ge	0x60259c
0000000000602568	sxtw	x23, w21
000000000060256c	ldr	x9, [x19, #0xd20]
0000000000602570	lsl	x8, x10, #2
0000000000602574	sub	w12, w11, w10
0000000000602578	mov	x13, x8
000000000060257c	ldr	w14, [x9, x13]
0000000000602580	cmp	w14, w22
0000000000602584	b.eq	0x6025a8
0000000000602588	add	x13, x13, #0x4
000000000060258c	subs	w12, w12, #0x1
0000000000602590	b.ne	0x60257c
0000000000602594	mov	w12, #-0x1
0000000000602598	b	0x6025b0
000000000060259c	mov	w8, #-0x1
00000000006025a0	str	w8, [sp, #0xc8]
00000000006025a4	b	0x6025d0
00000000006025a8	ldr	x12, [x19, #0xd38]
00000000006025ac	ldr	w12, [x12, x13]
00000000006025b0	str	w12, [sp, #0xc8]
00000000006025b4	sub	w10, w11, w10
00000000006025b8	ldr	w11, [x9, x8]
00000000006025bc	cmp	w11, w20
00000000006025c0	b.eq	0x602610
00000000006025c4	add	x8, x8, #0x4
00000000006025c8	subs	w10, w10, #0x1
00000000006025cc	b.ne	0x6025b8
00000000006025d0	mov	w21, #0x0
00000000006025d4	mov	w8, #-0x1
00000000006025d8	str	w8, [sp, #0xc4]
00000000006025dc	add	x19, sp, #0xb8
00000000006025e0	add	x0, x19, #0x70
00000000006025e4	bl	__ZN5ccSetD1Ev
00000000006025e8	add	x0, x19, #0x18
00000000006025ec	bl	__ZN5ccSetD1Ev
00000000006025f0	mov	x0, x21
00000000006025f4	ldp	x29, x30, [sp, #0x1c0]
00000000006025f8	ldp	x20, x19, [sp, #0x1b0]
00000000006025fc	ldp	x22, x21, [sp, #0x1a0]
0000000000602600	ldp	x24, x23, [sp, #0x190]
0000000000602604	ldp	x28, x27, [sp, #0x180]
0000000000602608	add	sp, sp, #0x1d0
000000000060260c	ret
0000000000602610	mov	w21, #0x0
0000000000602614	ldr	x9, [x19, #0xd38]
0000000000602618	ldr	w9, [x9, x8]
000000000060261c	str	w9, [sp, #0xc4]
0000000000602620	cmn	w12, #0x1
0000000000602624	b.eq	0x6025dc
0000000000602628	cmn	w9, #0x1
000000000060262c	b.eq	0x6025dc
0000000000602630	add	x8, sp, #0x8
0000000000602634	mov	x0, x9
0000000000602638	bl	__Z9ccMakeSeti
000000000060263c	add	x0, x19, #0xb10
0000000000602640	add	x8, sp, #0x60
0000000000602644	add	x1, sp, #0x8
0000000000602648	bl	__ZNK5ccSetmiERKS_
000000000060264c	add	x8, sp, #0xb8
0000000000602650	add	x20, x8, #0x70
0000000000602654	add	x1, sp, #0x60
0000000000602658	mov	x0, x20
000000000060265c	bl	__ZN5ccSetaSERKS_
0000000000602660	add	x0, sp, #0x60
0000000000602664	bl	__ZN5ccSetD1Ev
0000000000602668	add	x0, sp, #0x8
000000000060266c	bl	__ZN5ccSetD1Ev
0000000000602670	ldr	x0, [x19, #0xf68]
0000000000602674	ldr	w8, [x0, #0x50]
0000000000602678	cmn	w8, #0x1
000000000060267c	b.eq	0x60269c
0000000000602680	add	x8, sp, #0x60
0000000000602684	bl	__ZNK5ccSetcoEv
0000000000602688	add	x1, sp, #0x60
000000000060268c	mov	x0, x20
0000000000602690	bl	__ZN5ccSetpLERKS_
0000000000602694	add	x0, sp, #0x60
0000000000602698	bl	__ZN5ccSetD1Ev
000000000060269c	ldr	x8, [x19, #0xf58]
00000000006026a0	ldr	x0, [x8, #0x118]
00000000006026a4	ldr	w1, [sp, #0xc8]
00000000006026a8	ldr	x8, [x0]
00000000006026ac	ldr	x8, [x8, #0x58]
00000000006026b0	blr	x8
00000000006026b4	add	x8, sp, #0x60
00000000006026b8	mov	x1, x20
00000000006026bc	bl	__ZNK5ccSetmiERKS_
00000000006026c0	add	x8, sp, #0xb8
00000000006026c4	add	x0, x8, #0x18
00000000006026c8	add	x1, sp, #0x60
00000000006026cc	bl	__ZN5ccSetaSERKS_
00000000006026d0	add	x0, sp, #0x60
00000000006026d4	bl	__ZN5ccSetD1Ev
00000000006026d8	ldr	x8, [x19, #0x8c8]
00000000006026dc	str	x8, [x19, #0x8d0]
00000000006026e0	add	x1, sp, #0xb8
00000000006026e4	mov	x0, x19
00000000006026e8	bl	__ZN9AbasQuery18FindLinkNodePath_TERNS_16LinkNodePathInfoE
00000000006026ec	tbz	w0, #0x0, 0x6027b0
00000000006026f0	mov	w8, #0x58
00000000006026f4	ldr	x9, [x19, #0xde0]
00000000006026f8	smaddl	x20, w23, w8, x9
00000000006026fc	ldr	x24, [x19, #0x8c8]
0000000000602700	ldr	x9, [x19, #0x8d0]
0000000000602704	cmp	x24, x9
0000000000602708	b.eq	0x6027b8
000000000060270c	ldr	x9, [x19, #0xdc8]
0000000000602710	smaddl	x22, w23, w8, x9
0000000000602714	mov	w21, #-0x1
0000000000602718	ldr	w23, [x24]
000000000060271c	mov	x0, x22
0000000000602720	mov	x1, x23
0000000000602724	mov	w2, #0x1
0000000000602728	bl	__ZN5ccSet6SetMemEib
000000000060272c	cmn	w21, #0x1
0000000000602730	b.eq	0x602760
0000000000602734	ldr	x8, [x19, #0xf58]
0000000000602738	ldr	x0, [x8, #0x118]
000000000060273c	ldr	x8, [x0]
0000000000602740	ldr	x8, [x8, #0x8]
0000000000602744	mov	x1, x21
0000000000602748	mov	x2, x23
000000000060274c	blr	x8
0000000000602750	mov	x1, x0
0000000000602754	mov	x0, x20
0000000000602758	mov	w2, #0x1
000000000060275c	bl	__ZN5ccSet6SetMemEib
0000000000602760	ldr	w21, [x24], #0x4
0000000000602764	ldr	x8, [x19, #0x8d0]
0000000000602768	cmp	x24, x8
000000000060276c	b.ne	0x602718
0000000000602770	ldr	x8, [x19, #0x8c8]
0000000000602774	cmp	x24, x8
0000000000602778	b.eq	0x6027b8
000000000060277c	ldr	x9, [x19, #0xf58]
0000000000602780	ldr	x0, [x9, #0x118]
0000000000602784	ldr	w1, [sp, #0xc8]
0000000000602788	ldr	w2, [x8]
000000000060278c	ldr	x8, [x0]
0000000000602790	ldr	x8, [x8, #0x8]
0000000000602794	blr	x8
0000000000602798	mov	x1, x0
000000000060279c	mov	x0, x20
00000000006027a0	mov	w2, #0x1
00000000006027a4	bl	__ZN5ccSet6SetMemEib
00000000006027a8	ldr	w1, [sp, #0xc4]
00000000006027ac	b	0x6027bc
00000000006027b0	mov	w21, #0x0
00000000006027b4	b	0x6025dc
00000000006027b8	ldp	w21, w1, [sp, #0xc4]
00000000006027bc	ldr	x8, [x19, #0xf58]
00000000006027c0	ldr	x0, [x8, #0x118]
00000000006027c4	ldr	x8, [x0]
00000000006027c8	ldr	x8, [x8, #0x8]
00000000006027cc	mov	x2, x21
00000000006027d0	blr	x8
00000000006027d4	mov	x1, x0
00000000006027d8	mov	w21, #0x1
00000000006027dc	mov	x0, x20
00000000006027e0	mov	w2, #0x1
00000000006027e4	bl	__ZN5ccSet6SetMemEib
00000000006027e8	b	0x6025dc
00000000006027ec	b	0x6027f4
00000000006027f0	b	0x602834
00000000006027f4	mov	x19, x0
00000000006027f8	add	x0, sp, #0x60
00000000006027fc	b	0x602818
0000000000602800	mov	x19, x0
0000000000602804	add	x0, sp, #0x60
0000000000602808	bl	__ZN5ccSetD1Ev
000000000060280c	b	0x602814
0000000000602810	mov	x19, x0
0000000000602814	add	x0, sp, #0x8
0000000000602818	bl	__ZN5ccSetD1Ev
000000000060281c	b	0x602838
0000000000602820	b	0x602834
0000000000602824	b	0x602834
0000000000602828	b	0x602834
000000000060282c	b	0x602834
0000000000602830	b	0x602834
0000000000602834	mov	x19, x0
0000000000602838	add	x20, sp, #0xb8
000000000060283c	add	x0, x20, #0x70
0000000000602840	bl	__ZN5ccSetD1Ev
0000000000602844	add	x0, x20, #0x18
0000000000602848	bl	__ZN5ccSetD1Ev
000000000060284c	mov	x0, x19
0000000000602850	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `AbasQuery::PareStartingTAtoms(int, ccSet&, std::__1::vector<int, std::__1::allocator<int>> const&)`

- **符号原名**：`__ZN9AbasQuery18PareStartingTAtomsEiR5ccSetRKNSt3__16vectorIiNS2_9allocatorIiEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：229 行

```asm
00000000005fad30	sub	sp, sp, #0xc0
00000000005fad34	stp	x28, x27, [sp, #0x60]
00000000005fad38	stp	x26, x25, [sp, #0x70]
00000000005fad3c	stp	x24, x23, [sp, #0x80]
00000000005fad40	stp	x22, x21, [sp, #0x90]
00000000005fad44	stp	x20, x19, [sp, #0xa0]
00000000005fad48	stp	x29, x30, [sp, #0xb0]
00000000005fad4c	add	x29, sp, #0xb0
00000000005fad50	mov	x19, x3
00000000005fad54	mov	x20, x2
00000000005fad58	mov	x25, x1
00000000005fad5c	mov	x21, x0
00000000005fad60	bl	__ZN9AbasQuery34HasDifferingConstraintsOrQueryAtomEi
00000000005fad64	tbnz	w0, #0x0, 0x5fb08c
00000000005fad68	ldr	x22, [x21, #0x448]
00000000005fad6c	mov	x0, x21
00000000005fad70	bl	__ZNK9AbasQuery11GetSymmetryEv
00000000005fad74	mov	x23, x0
00000000005fad78	bl	__ZNK10ccSymmetry18AllEquivalentAtomsEv
00000000005fad7c	mov	x1, x25
00000000005fad80	bl	__ZNK5ccSet5IsMemEi
00000000005fad84	cbz	w0, 0x5fb08c
00000000005fad88	mov	x0, x23
00000000005fad8c	mov	x1, x25
00000000005fad90	bl	__ZNK10ccSymmetry17AtomsEquivalentToEi
00000000005fad94	mov	x24, x0
00000000005fad98	mov	x0, x22
00000000005fad9c	mov	w1, #0x20
00000000005fada0	mov	w2, #0x10
00000000005fada4	mov	w3, #0x0
00000000005fada8	mov	x4, #0x0
00000000005fadac	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
00000000005fadb0	mov	x1, x25
00000000005fadb4	bl	__ZNK5ccAdj19GetAtomsInAtomsFragEi
00000000005fadb8	mov	x1, x0
00000000005fadbc	mov	x0, x24
00000000005fadc0	bl	__ZNK5ccSet16IntersectionSizeERKS_
00000000005fadc4	mov	x24, x0
00000000005fadc8	mov	x0, x23
00000000005fadcc	bl	__ZNK10ccSymmetry12ReducedAtomsEv
00000000005fadd0	mov	x26, x0
00000000005fadd4	mov	x0, x22
00000000005fadd8	mov	w1, #0x20
00000000005faddc	mov	w2, #0x10
00000000005fade0	mov	w3, #0x0
00000000005fade4	mov	x4, #0x0
00000000005fade8	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
00000000005fadec	mov	x1, x25
00000000005fadf0	bl	__ZNK5ccAdj19GetAtomsInAtomsFragEi
00000000005fadf4	mov	x1, x0
00000000005fadf8	mov	x0, x26
00000000005fadfc	bl	__ZNK5ccSet16IntersectionSizeERKS_
00000000005fae00	cmp	w24, w0
00000000005fae04	b.eq	0x5fb08c
00000000005fae08	mov	x0, x23
00000000005fae0c	mov	x1, x25
00000000005fae10	bl	__ZNK10ccSymmetry16AtomsOrbitNumberEi
00000000005fae14	str	w0, [sp, #0x4]
00000000005fae18	ldr	x8, [x21, #0xd08]
00000000005fae1c	ldrsw	x8, [x8, w25, sxtw #2]
00000000005fae20	ldr	x9, [x21, #0xca8]
00000000005fae24	ldr	w27, [x9, x8, lsl #2]
00000000005fae28	cmp	w27, #0x2
00000000005fae2c	b.lt	0x5fb08c
00000000005fae30	mov	w28, #0x1
00000000005fae34	ldrsw	x8, [x21, #0xa58]
00000000005fae38	add	x8, x8, w28, sxtw
00000000005fae3c	ldr	x9, [x21, #0xd20]
00000000005fae40	ldr	w26, [x9, x8, lsl #2]
00000000005fae44	ldrb	w9, [x21, #0xf4c]
00000000005fae48	cbnz	w9, 0x5fae7c
00000000005fae4c	ldr	x0, [x21, #0x448]
00000000005fae50	ldr	x8, [x0]
00000000005fae54	ldr	x8, [x8, #0x198]
00000000005fae58	mov	x1, x26
00000000005fae5c	blr	x8
00000000005fae60	ldr	x8, [x0]
00000000005fae64	ldr	x8, [x8, #0x18]
00000000005fae68	blr	x8
00000000005fae6c	cmp	w0, #0x1
00000000005fae70	b.ne	0x5fb070
00000000005fae74	ldrsw	x8, [x21, #0xa58]
00000000005fae78	add	x8, x8, w28, sxtw
00000000005fae7c	ldr	x9, [x21, #0xd98]
00000000005fae80	ldr	w8, [x9, x8, lsl #2]
00000000005fae84	cmn	w8, #0x1
00000000005fae88	b.ne	0x5fb070
00000000005fae8c	mov	x0, x23
00000000005fae90	mov	x1, x26
00000000005fae94	bl	__ZNK10ccSymmetry16AtomsOrbitNumberEi
00000000005fae98	ldr	w8, [sp, #0x4]
00000000005fae9c	cmp	w0, w8
00000000005faea0	b.ne	0x5fb070
00000000005faea4	ldr	w8, [x21, #0xa58]
00000000005faea8	add	w8, w8, w28
00000000005faeac	ldr	x9, [x19]
00000000005faeb0	ldr	w25, [x9, w8, sxtw #2]
00000000005faeb4	cmn	w25, #0x1
00000000005faeb8	b.eq	0x5fb070
00000000005faebc	ldr	x8, [x21]
00000000005faec0	ldr	x8, [x8, #0x10]
00000000005faec4	mov	x0, x21
00000000005faec8	mov	x1, x26
00000000005faecc	blr	x8
00000000005faed0	mov	x26, x0
00000000005faed4	ldr	x8, [x21, #0xf58]
00000000005faed8	ldr	x0, [x8, #0x118]
00000000005faedc	ldr	x8, [x0]
00000000005faee0	ldr	x8, [x8, #0x10]
00000000005faee4	mov	x1, x25
00000000005faee8	blr	x8
00000000005faeec	cmp	w26, w0
00000000005faef0	b.ne	0x5fb070
00000000005faef4	ldr	x8, [x21, #0xf58]
00000000005faef8	ldr	x0, [x8, #0x118]
00000000005faefc	ldr	x8, [x0]
00000000005faf00	ldr	x8, [x8, #0x10]
00000000005faf04	mov	x1, x25
00000000005faf08	blr	x8
00000000005faf0c	cbz	w0, 0x5fafb0
00000000005faf10	ldr	x8, [x21, #0xf58]
00000000005faf14	ldr	x0, [x8, #0x118]
00000000005faf18	ldr	x8, [x0]
00000000005faf1c	ldr	x8, [x8, #0x60]
00000000005faf20	mov	x1, x25
00000000005faf24	blr	x8
00000000005faf28	mov	x26, x0
00000000005faf2c	ldr	x8, [x21, #0xf58]
00000000005faf30	ldr	x0, [x8, #0x118]
00000000005faf34	ldr	x8, [x0]
00000000005faf38	ldr	x8, [x8, #0x60]
00000000005faf3c	mov	x1, x25
00000000005faf40	blr	x8
00000000005faf44	mov	x0, x26
00000000005faf48	mov	w1, #-0x1
00000000005faf4c	bl	__ZNK5ccSet7NextMemEi
00000000005faf50	cmn	w0, #0x1
00000000005faf54	b.eq	0x5fafb0
00000000005faf58	mov	x26, x0
00000000005faf5c	mov	w24, #0x0
00000000005faf60	ldr	x8, [x21, #0xf58]
00000000005faf64	ldr	x0, [x8, #0x118]
00000000005faf68	ldr	x8, [x0]
00000000005faf6c	ldr	x8, [x8, #0x18]
00000000005faf70	mov	x1, x26
00000000005faf74	blr	x8
00000000005faf78	add	w24, w24, w0
00000000005faf7c	ldr	x8, [x21, #0xf58]
00000000005faf80	ldr	x0, [x8, #0x118]
00000000005faf84	ldr	x8, [x0]
00000000005faf88	ldr	x8, [x8, #0x60]
00000000005faf8c	mov	x1, x25
00000000005faf90	blr	x8
00000000005faf94	mov	x1, x26
00000000005faf98	bl	__ZNK5ccSet7NextMemEi
00000000005faf9c	mov	x26, x0
00000000005fafa0	cmn	w0, #0x1
00000000005fafa4	b.ne	0x5faf60
00000000005fafa8	cmp	w24, #0x2
00000000005fafac	b.hi	0x5fb08c
00000000005fafb0	ldr	x8, [x21]
00000000005fafb4	ldr	x8, [x8, #0x30]
00000000005fafb8	mov	x0, x21
00000000005fafbc	blr	x8
00000000005fafc0	cbz	w0, 0x5fb060
00000000005fafc4	ldr	x8, [x22]
00000000005fafc8	ldr	x8, [x8, #0x130]
00000000005fafcc	mov	x0, x22
00000000005fafd0	blr	x8
00000000005fafd4	mov	x1, x0
00000000005fafd8	add	x0, sp, #0x8
00000000005fafdc	bl	__ZN5ccSetC1Ei
00000000005fafe0	add	w24, w28, #0x1
00000000005fafe4	cmp	w24, w27
00000000005fafe8	b.ge	0x5fb058
00000000005fafec	ldr	w8, [x21, #0xa58]
00000000005faff0	add	w8, w24, w8
00000000005faff4	ldr	x9, [x21, #0xd20]
00000000005faff8	ldr	w26, [x9, w8, sxtw #2]
00000000005faffc	ldr	x8, [x21]
00000000005fb000	ldr	x8, [x8, #0xc0]
00000000005fb004	mov	x0, x21
00000000005fb008	mov	x1, x26
00000000005fb00c	blr	x8
00000000005fb010	sub	w8, w0, #0x1
00000000005fb014	cmp	w8, #0x1
00000000005fb018	b.hi	0x5fb04c
00000000005fb01c	mov	x0, x23
00000000005fb020	mov	x1, x26
00000000005fb024	bl	__ZNK10ccSymmetry16AtomsOrbitNumberEi
00000000005fb028	mov	x26, x0
00000000005fb02c	add	x0, sp, #0x8
00000000005fb030	mov	x1, x26
00000000005fb034	bl	__ZNK5ccSet5IsMemEi
00000000005fb038	cbnz	w0, 0x5fb080
00000000005fb03c	add	x0, sp, #0x8
00000000005fb040	mov	x1, x26
00000000005fb044	mov	w2, #0x1
00000000005fb048	bl	__ZN5ccSet6SetMemEib
00000000005fb04c	add	w24, w24, #0x1
00000000005fb050	cmp	w27, w24
00000000005fb054	b.ne	0x5fafec
00000000005fb058	add	x0, sp, #0x8
00000000005fb05c	bl	__ZN5ccSetD1Ev
00000000005fb060	mov	x0, x20
00000000005fb064	mov	x1, x25
00000000005fb068	mov	w2, #0x0
00000000005fb06c	bl	__ZN5ccSet6SetMemEib
00000000005fb070	add	w28, w28, #0x1
00000000005fb074	cmp	w28, w27
00000000005fb078	b.ne	0x5fae34
00000000005fb07c	b	0x5fb08c
00000000005fb080	add	x0, sp, #0x8
00000000005fb084	bl	__ZN5ccSetD1Ev
00000000005fb088	b	0x5fb070
00000000005fb08c	ldp	x29, x30, [sp, #0xb0]
00000000005fb090	ldp	x20, x19, [sp, #0xa0]
00000000005fb094	ldp	x22, x21, [sp, #0x90]
00000000005fb098	ldp	x24, x23, [sp, #0x80]
00000000005fb09c	ldp	x26, x25, [sp, #0x70]
00000000005fb0a0	ldp	x28, x27, [sp, #0x60]
00000000005fb0a4	add	sp, sp, #0xc0
00000000005fb0a8	ret
00000000005fb0ac	b	0x5fb0b0
00000000005fb0b0	mov	x19, x0
00000000005fb0b4	add	x0, sp, #0x8
00000000005fb0b8	bl	__ZN5ccSetD1Ev
00000000005fb0bc	mov	x0, x19
00000000005fb0c0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `AbasQuery::FindLinkNodePath_T(AbasQuery::LinkNodePathInfo&)`

- **符号原名**：`__ZN9AbasQuery18FindLinkNodePath_TERNS_16LinkNodePathInfoE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：217 行

```asm
0000000000602854	sub	sp, sp, #0x110
0000000000602858	stp	x26, x25, [sp, #0xc0]
000000000060285c	stp	x24, x23, [sp, #0xd0]
0000000000602860	stp	x22, x21, [sp, #0xe0]
0000000000602864	stp	x20, x19, [sp, #0xf0]
0000000000602868	stp	x29, x30, [sp, #0x100]
000000000060286c	add	x29, sp, #0x100
0000000000602870	mov	x19, x1
0000000000602874	mov	x20, x0
0000000000602878	ldr	x0, [x0, #0xf70]
000000000060287c	cbz	x0, 0x602898
0000000000602880	ldr	w1, [x0, #0x10]
0000000000602884	cbz	w1, 0x602898
0000000000602888	ldr	x8, [x0]
000000000060288c	ldr	x8, [x8, #0x20]
0000000000602890	blr	x8
0000000000602894	tbnz	w0, #0x0, 0x60298c
0000000000602898	ldr	w1, [x19]
000000000060289c	ldr	x0, [x20, #0x448]
00000000006028a0	ldr	x8, [x0]
00000000006028a4	ldr	x8, [x8, #0x198]
00000000006028a8	blr	x8
00000000006028ac	bl	__ZNK6ccAtom10AsLinkNodeEv
00000000006028b0	cbz	x0, 0x6028d0
00000000006028b4	ldr	w1, [x19]
00000000006028b8	ldr	x0, [x20, #0x448]
00000000006028bc	ldr	x8, [x0]
00000000006028c0	ldr	x8, [x8, #0x198]
00000000006028c4	blr	x8
00000000006028c8	ldp	w23, w22, [x0, #0x6c]
00000000006028cc	b	0x6028d8
00000000006028d0	mov	w23, #0x0
00000000006028d4	mov	w22, #0x3e7
00000000006028d8	ldr	x8, [x20, #0x8d0]
00000000006028dc	ldr	x9, [x20, #0x8c8]
00000000006028e0	sub	x8, x8, x9
00000000006028e4	lsr	x24, x8, #2
00000000006028e8	add	x21, x19, #0x18
00000000006028ec	ldr	w1, [x19, #0xc]
00000000006028f0	mov	x0, x21
00000000006028f4	bl	__ZNK5ccSet5IsMemEi
00000000006028f8	cbz	w0, 0x602964
00000000006028fc	cmp	w23, w24
0000000000602900	b.gt	0x602954
0000000000602904	cmp	w24, #0x0
0000000000602908	b.gt	0x602928
000000000060290c	ldr	w0, [x19, #0x6c]
0000000000602910	tbz	w0, #0x1f, 0x602920
0000000000602914	mov	x0, x21
0000000000602918	bl	__ZNK5ccSet14CountTotalBitsEv
000000000060291c	str	w0, [x19, #0x6c]
0000000000602920	cmp	w0, #0x1
0000000000602924	b.ne	0x602954
0000000000602928	ldr	x8, [x20, #0xf58]
000000000060292c	ldr	x0, [x8, #0x118]
0000000000602930	ldp	w2, w1, [x19, #0xc]
0000000000602934	ldr	x8, [x0]
0000000000602938	ldr	x8, [x8, #0x8]
000000000060293c	blr	x8
0000000000602940	mov	x2, x0
0000000000602944	ldr	w1, [x19, #0x8]
0000000000602948	mov	x0, x20
000000000060294c	bl	__ZNK9AbasQuery9BondMatchEii
0000000000602950	tbnz	w0, #0x0, 0x602b60
0000000000602954	ldr	w1, [x19, #0xc]
0000000000602958	mov	x0, x21
000000000060295c	mov	w2, #0x0
0000000000602960	bl	__ZN5ccSet6SetMemEib
0000000000602964	cmp	w22, w24
0000000000602968	b.le	0x60298c
000000000060296c	ldr	x9, [x20, #0x8d0]
0000000000602970	ldr	x8, [x20, #0x8d8]
0000000000602974	cmp	x9, x8
0000000000602978	b.eq	0x602994
000000000060297c	mov	w8, #-0x1
0000000000602980	str	w8, [x9], #0x4
0000000000602984	str	x9, [x20, #0x8d0]
0000000000602988	b	0x602a28
000000000060298c	mov	w0, #0x0
0000000000602990	b	0x602b64
0000000000602994	add	x8, x20, #0x8c8
0000000000602998	ldr	x0, [x8]
000000000060299c	sub	x10, x9, x0
00000000006029a0	asr	x22, x10, #2
00000000006029a4	add	x11, x22, #0x1
00000000006029a8	lsr	x12, x11, #62
00000000006029ac	cbnz	x12, 0x602b80
00000000006029b0	asr	x8, x10, #1
00000000006029b4	cmp	x8, x11
00000000006029b8	csel	x8, x8, x11, hi
00000000006029bc	mov	x11, #0x7ffffffffffffffc
00000000006029c0	mov	x12, #0x3fffffffffffffff
00000000006029c4	cmp	x10, x11
00000000006029c8	csel	x1, x8, x12, lo
00000000006029cc	cbz	x1, 0x6029e8
00000000006029d0	add	x0, x20, #0x8d8
00000000006029d4	bl	__ZNSt3__119__allocate_at_leastB8ue170006INS_9allocatorIiEEEENS_19__allocation_resultINS_16allocator_traitsIT_E7pointerEEERS5_m
00000000006029d8	mov	x8, x0
00000000006029dc	ldr	x9, [x20, #0x8d0]
00000000006029e0	ldr	x0, [x20, #0x8c8]
00000000006029e4	b	0x6029ec
00000000006029e8	mov	x8, #0x0
00000000006029ec	add	x10, x8, x22, lsl #2
00000000006029f0	add	x8, x8, x1, lsl #2
00000000006029f4	mov	w12, #-0x1
00000000006029f8	mov	x11, x10
00000000006029fc	str	w12, [x11], #0x4
0000000000602a00	cmp	x9, x0
0000000000602a04	b.eq	0x602a14
0000000000602a08	ldr	w12, [x9, #-0x4]!
0000000000602a0c	str	w12, [x10, #-0x4]!
0000000000602a10	b	0x602a00
0000000000602a14	str	x10, [x20, #0x8c8]
0000000000602a18	str	x11, [x20, #0x8d0]
0000000000602a1c	str	x8, [x20, #0x8d8]
0000000000602a20	cbz	x0, 0x602a28
0000000000602a24	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000602a28	mov	x0, x21
0000000000602a2c	mov	w1, #-0x1
0000000000602a30	bl	__ZNK5ccSet7NextMemEi
0000000000602a34	cmn	w0, #0x1
0000000000602a38	b.eq	0x602b38
0000000000602a3c	mov	x22, x0
0000000000602a40	add	x23, x19, #0x70
0000000000602a44	cbnz	w24, 0x602a78
0000000000602a48	ldr	x8, [x20, #0xf58]
0000000000602a4c	ldr	x0, [x8, #0x118]
0000000000602a50	ldr	w1, [x19, #0x10]
0000000000602a54	ldr	x8, [x0]
0000000000602a58	ldr	x8, [x8, #0x8]
0000000000602a5c	mov	x2, x22
0000000000602a60	blr	x8
0000000000602a64	mov	x2, x0
0000000000602a68	ldr	w1, [x19, #0x4]
0000000000602a6c	mov	x0, x20
0000000000602a70	bl	__ZNK9AbasQuery9BondMatchEii
0000000000602a74	cbz	w0, 0x602b20
0000000000602a78	ldr	x8, [x20, #0xf58]
0000000000602a7c	ldr	x0, [x8, #0x118]
0000000000602a80	ldr	x8, [x0]
0000000000602a84	ldr	x8, [x8, #0x58]
0000000000602a88	mov	x1, x22
0000000000602a8c	blr	x8
0000000000602a90	add	x8, sp, #0x68
0000000000602a94	mov	x1, x23
0000000000602a98	bl	__ZNK5ccSetmiERKS_
0000000000602a9c	ldr	w8, [sp, #0xb8]
0000000000602aa0	cmn	w8, #0x1
0000000000602aa4	b.eq	0x602b18
0000000000602aa8	ldr	w1, [x19]
0000000000602aac	mov	x0, x20
0000000000602ab0	mov	x2, x22
0000000000602ab4	bl	__ZNK9AbasQuery9AtomMatchEii
0000000000602ab8	cbz	w0, 0x602b18
0000000000602abc	ldr	x8, [x20, #0x8d0]
0000000000602ac0	stur	w22, [x8, #-0x4]
0000000000602ac4	mov	x0, x23
0000000000602ac8	mov	x1, x22
0000000000602acc	mov	w2, #0x1
0000000000602ad0	bl	__ZN5ccSet6SetMemEib
0000000000602ad4	ldr	w25, [x19, #0x10]
0000000000602ad8	str	w22, [x19, #0x10]
0000000000602adc	mov	x0, sp
0000000000602ae0	add	x2, sp, #0x68
0000000000602ae4	mov	x1, x21
0000000000602ae8	bl	__ZN2cs14SaveAndRestoreI5ccSetEC2ERS1_RKS1_
0000000000602aec	mov	x0, x20
0000000000602af0	mov	x1, x19
0000000000602af4	bl	__ZN9AbasQuery18FindLinkNodePath_TERNS_16LinkNodePathInfoE
0000000000602af8	cbnz	w0, 0x602b4c
0000000000602afc	mov	x0, x23
0000000000602b00	mov	x1, x22
0000000000602b04	mov	w2, #0x0
0000000000602b08	bl	__ZN5ccSet6SetMemEib
0000000000602b0c	mov	x0, sp
0000000000602b10	bl	__ZN2cs14SaveAndRestoreI5ccSetED2Ev
0000000000602b14	str	w25, [x19, #0x10]
0000000000602b18	add	x0, sp, #0x68
0000000000602b1c	bl	__ZN5ccSetD1Ev
0000000000602b20	mov	x0, x21
0000000000602b24	mov	x1, x22
0000000000602b28	bl	__ZNK5ccSet7NextMemEi
0000000000602b2c	mov	x22, x0
0000000000602b30	cmn	w0, #0x1
0000000000602b34	b.ne	0x602a44
0000000000602b38	mov	w0, #0x0
0000000000602b3c	ldr	x8, [x20, #0x8d0]
0000000000602b40	sub	x8, x8, #0x4
0000000000602b44	str	x8, [x20, #0x8d0]
0000000000602b48	b	0x602b64
0000000000602b4c	mov	x0, sp
0000000000602b50	bl	__ZN2cs14SaveAndRestoreI5ccSetED2Ev
0000000000602b54	str	w25, [x19, #0x10]
0000000000602b58	add	x0, sp, #0x68
0000000000602b5c	bl	__ZN5ccSetD1Ev
0000000000602b60	mov	w0, #0x1
0000000000602b64	ldp	x29, x30, [sp, #0x100]
0000000000602b68	ldp	x20, x19, [sp, #0xf0]
0000000000602b6c	ldp	x22, x21, [sp, #0xe0]
0000000000602b70	ldp	x24, x23, [sp, #0xd0]
0000000000602b74	ldp	x26, x25, [sp, #0xc0]
0000000000602b78	add	sp, sp, #0x110
0000000000602b7c	ret
0000000000602b80	mov	x0, x8
0000000000602b84	bl	__ZNKSt3__16vectorIiNS_9allocatorIiEEE20__throw_length_errorB8ue170006Ev
0000000000602b88	mov	x20, x0
0000000000602b8c	b	0x602b9c
0000000000602b90	mov	x20, x0
0000000000602b94	mov	x0, sp
0000000000602b98	bl	__ZN2cs14SaveAndRestoreI5ccSetED2Ev
0000000000602b9c	str	w25, [x19, #0x10]
0000000000602ba0	b	0x602ba8
0000000000602ba4	mov	x20, x0
0000000000602ba8	add	x0, sp, #0x68
0000000000602bac	bl	__ZN5ccSetD1Ev
0000000000602bb0	mov	x0, x20
0000000000602bb4	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `AbasQuery::RxnCtrBondsSound(std::__1::vector<ccRxnCenterMark, std::__1::allocator<ccRxnCenterMark>> const&, std::__1::vector<ccRxnCenterMark, std::__1::allocator<ccRxnCenterMark>> const&) const`

- **符号原名**：`__ZNK9AbasQuery16RxnCtrBondsSoundERKNSt3__16vectorI15ccRxnCenterMarkNS0_9allocatorIS2_EEEES7_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：210 行

```asm
00000000005fd724	sub	sp, sp, #0x80
00000000005fd728	stp	x28, x27, [sp, #0x20]
00000000005fd72c	stp	x26, x25, [sp, #0x30]
00000000005fd730	stp	x24, x23, [sp, #0x40]
00000000005fd734	stp	x22, x21, [sp, #0x50]
00000000005fd738	stp	x20, x19, [sp, #0x60]
00000000005fd73c	stp	x29, x30, [sp, #0x70]
00000000005fd740	add	x29, sp, #0x70
00000000005fd744	ldp	x8, x13, [x1]
00000000005fd748	cmp	x8, x13
00000000005fd74c	b.eq	0x5fd954
00000000005fd750	mov	x19, x2
00000000005fd754	mov	x20, x0
00000000005fd758	ldr	x9, [x0, #0xf50]
00000000005fd75c	ldrb	w9, [x9]
00000000005fd760	tbnz	w9, #0x0, 0x5fd95c
00000000005fd764	mov	x21, x1
00000000005fd768	ldrsw	x1, [x20, #0x8]
00000000005fd76c	adrp	x2, 875 ; 0x968000
00000000005fd770	add	x2, x2, #0xaa0
00000000005fd774	add	x0, sp, #0x8
00000000005fd778	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEEC2EmRKi
00000000005fd77c	ldr	w8, [x20, #0xb88]
00000000005fd780	cmp	w8, #0x1
00000000005fd784	b.lt	0x5fd7b4
00000000005fd788	mov	x8, #0x0
00000000005fd78c	ldr	x9, [x20, #0xd38]
00000000005fd790	ldr	x10, [x20, #0xd20]
00000000005fd794	ldr	x11, [sp, #0x8]
00000000005fd798	ldr	w12, [x9, x8, lsl #2]
00000000005fd79c	ldrsw	x13, [x10, x8, lsl #2]
00000000005fd7a0	str	w12, [x11, x13, lsl #2]
00000000005fd7a4	add	x8, x8, #0x1
00000000005fd7a8	ldrsw	x12, [x20, #0xb88]
00000000005fd7ac	cmp	x8, x12
00000000005fd7b0	b.lt	0x5fd798
00000000005fd7b4	ldr	w8, [x20, #0xb8c]
00000000005fd7b8	cmp	w8, #0x1
00000000005fd7bc	b.lt	0x5fda04
00000000005fd7c0	mov	x26, #0x0
00000000005fd7c4	add	x22, x20, #0x508
00000000005fd7c8	adrp	x27, 875 ; 0x968000
00000000005fd7cc	add	x27, x27, #0xa3c
00000000005fd7d0	ldr	x8, [x20, #0xd50]
00000000005fd7d4	ldrsw	x23, [x8, x26, lsl #2]
00000000005fd7d8	tbnz	w23, #0x1f, 0x5fd8ec
00000000005fd7dc	ldp	x8, x9, [x21]
00000000005fd7e0	sub	x9, x9, x8
00000000005fd7e4	asr	x9, x9, #2
00000000005fd7e8	sub	x9, x9, #0x1
00000000005fd7ec	cmp	x9, x23
00000000005fd7f0	b.lo	0x5fd8ec
00000000005fd7f4	ldr	w28, [x8, x23, lsl #2]
00000000005fd7f8	mov	x0, x22
00000000005fd7fc	mov	x1, x23
00000000005fd800	bl	__ZNK5ccSet5IsMemEi
00000000005fd804	tbnz	w0, #0x0, 0x5fd8ec
00000000005fd808	ldr	x8, [x20]
00000000005fd80c	ldr	x8, [x8, #0x40]
00000000005fd810	mov	x0, x20
00000000005fd814	mov	x1, x23
00000000005fd818	blr	x8
00000000005fd81c	mov	x24, x0
00000000005fd820	ldr	x8, [x20]
00000000005fd824	ldr	x8, [x8, #0x48]
00000000005fd828	mov	x0, x20
00000000005fd82c	mov	x1, x23
00000000005fd830	blr	x8
00000000005fd834	ldr	x8, [sp, #0x8]
00000000005fd838	ldr	w25, [x8, w24, sxtw #2]
00000000005fd83c	ldr	w24, [x8, w0, sxtw #2]
00000000005fd840	cmn	w25, #0x1
00000000005fd844	ccmn	w24, #0x1, #0x4, ne
00000000005fd848	b.eq	0x5fd8ec
00000000005fd84c	ldr	x8, [x20, #0xf58]
00000000005fd850	ldr	x0, [x8, #0x118]
00000000005fd854	ldr	x8, [x0]
00000000005fd858	ldr	x8, [x8, #0x8]
00000000005fd85c	mov	x1, x25
00000000005fd860	mov	x2, x24
00000000005fd864	blr	x8
00000000005fd868	mov	x23, x0
00000000005fd86c	cmn	w0, #0x1
00000000005fd870	b.eq	0x5fd8ec
00000000005fd874	ldrh	w8, [x20, #0x8e0]
00000000005fd878	cmp	w8, #0x4b
00000000005fd87c	b.hi	0x5fd8a8
00000000005fd880	ldr	x8, [x20, #0xf58]
00000000005fd884	ldr	x0, [x8, #0x118]
00000000005fd888	mov	x1, x25
00000000005fd88c	bl	__ZNK16ccMolOrMstSource18IsIntermediateAtomEi
00000000005fd890	tbnz	w0, #0x0, 0x5fd8ec
00000000005fd894	ldr	x8, [x20, #0xf58]
00000000005fd898	ldr	x0, [x8, #0x118]
00000000005fd89c	mov	x1, x24
00000000005fd8a0	bl	__ZNK16ccMolOrMstSource18IsIntermediateAtomEi
00000000005fd8a4	tbnz	w0, #0x0, 0x5fd8ec
00000000005fd8a8	ldp	x9, x10, [x19]
00000000005fd8ac	mov	w8, #0x7
00000000005fd8b0	cmp	x9, x10
00000000005fd8b4	b.eq	0x5fd8d8
00000000005fd8b8	tbnz	w23, #0x1f, 0x5fd8d8
00000000005fd8bc	sub	x10, x10, x9
00000000005fd8c0	asr	x10, x10, #2
00000000005fd8c4	sub	x11, x10, #0x1
00000000005fd8c8	sxtw	x10, w23
00000000005fd8cc	cmp	x11, x10
00000000005fd8d0	b.lo	0x5fd8d8
00000000005fd8d4	ldr	w8, [x9, x10, lsl #2]
00000000005fd8d8	cmp	w28, w8
00000000005fd8dc	ccmp	w28, #0x7, #0x4, ne
00000000005fd8e0	ccmp	w8, #0x7, #0x4, ne
00000000005fd8e4	ccmp	w28, #0x6, #0x2, ne
00000000005fd8e8	b.ls	0x5fd900
00000000005fd8ec	add	x26, x26, #0x1
00000000005fd8f0	ldrsw	x8, [x20, #0xb8c]
00000000005fd8f4	cmp	x26, x8
00000000005fd8f8	b.lt	0x5fd7d0
00000000005fd8fc	b	0x5fda04
00000000005fd900	mov	w23, #0x0
00000000005fd904	adr	x9, #16
00000000005fd908	ldrb	w10, [x27, x28]
00000000005fd90c	add	x9, x9, x10, lsl #2
00000000005fd910	br	x9
00000000005fd914	and	w8, w8, #0xfffffffb
00000000005fd918	cmp	w8, #0x1
00000000005fd91c	b.eq	0x5fd8ec
00000000005fd920	b	0x5fd94c
00000000005fd924	cbnz	w8, 0x5fd8ec
00000000005fd928	b	0x5fd94c
00000000005fd92c	cbz	w8, 0x5fd8ec
00000000005fd930	b	0x5fd94c
00000000005fd934	sub	w8, w8, #0x4
00000000005fd938	cmn	w8, #0x3
00000000005fd93c	b.hs	0x5fd8ec
00000000005fd940	b	0x5fd94c
00000000005fd944	cmp	w8, #0x1
00000000005fd948	b.ls	0x5fd8ec
00000000005fd94c	mov	w23, #0x0
00000000005fd950	b	0x5fda08
00000000005fd954	mov	w23, #0x1
00000000005fd958	b	0x5fda24
00000000005fd95c	ldr	w9, [x20, #0xb8c]
00000000005fd960	cmp	w9, #0x1
00000000005fd964	b.lt	0x5fda1c
00000000005fd968	mov	x10, #0x0
00000000005fd96c	ldr	x11, [x20, #0xd50]
00000000005fd970	ldr	x12, [x20, #0xd68]
00000000005fd974	sub	x13, x13, x8
00000000005fd978	asr	x13, x13, #2
00000000005fd97c	sub	x13, x13, #0x1
00000000005fd980	ldp	x14, x15, [x19]
00000000005fd984	sub	x15, x15, x14
00000000005fd988	asr	x15, x15, #2
00000000005fd98c	sub	x15, x15, #0x1
00000000005fd990	mov	w16, #0x1
00000000005fd994	ldrsw	x17, [x11, x10, lsl #2]
00000000005fd998	tbnz	w17, #0x1f, 0x5fd9ec
00000000005fd99c	cmp	x13, x17
00000000005fd9a0	b.lo	0x5fd9ec
00000000005fd9a4	ldrsw	x0, [x12, x10, lsl #2]
00000000005fd9a8	ldr	w17, [x8, x17, lsl #2]
00000000005fd9ac	cmn	w0, #0x1
00000000005fd9b0	b.eq	0x5fd9e8
00000000005fd9b4	tbnz	w0, #0x1f, 0x5fd9e8
00000000005fd9b8	cmp	x15, x0
00000000005fd9bc	b.lo	0x5fd9e8
00000000005fd9c0	ldr	w0, [x14, x0, lsl #2]
00000000005fd9c4	cmp	w17, w0
00000000005fd9c8	b.eq	0x5fd9ec
00000000005fd9cc	cmp	w17, #0x7
00000000005fd9d0	ccmp	w0, #0x0, #0x0, eq
00000000005fd9d4	b.eq	0x5fd9ec
00000000005fd9d8	cmp	w17, #0x0
00000000005fd9dc	ccmp	w0, #0x7, #0x0, eq
00000000005fd9e0	b.eq	0x5fd9ec
00000000005fd9e4	b	0x5fda20
00000000005fd9e8	cbnz	w17, 0x5fda20
00000000005fd9ec	add	x10, x10, #0x1
00000000005fd9f0	cmp	x10, x9
00000000005fd9f4	cset	w16, lo
00000000005fd9f8	cmp	x9, x10
00000000005fd9fc	b.ne	0x5fd994
00000000005fda00	b	0x5fda20
00000000005fda04	mov	w23, #0x1
00000000005fda08	ldr	x0, [sp, #0x8]
00000000005fda0c	cbz	x0, 0x5fda24
00000000005fda10	str	x0, [sp, #0x10]
00000000005fda14	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005fda18	b	0x5fda24
00000000005fda1c	mov	w16, #0x0
00000000005fda20	eor	w23, w16, #0x1
00000000005fda24	and	w0, w23, #0x1
00000000005fda28	ldp	x29, x30, [sp, #0x70]
00000000005fda2c	ldp	x20, x19, [sp, #0x60]
00000000005fda30	ldp	x22, x21, [sp, #0x50]
00000000005fda34	ldp	x24, x23, [sp, #0x40]
00000000005fda38	ldp	x26, x25, [sp, #0x30]
00000000005fda3c	ldp	x28, x27, [sp, #0x20]
00000000005fda40	add	sp, sp, #0x80
00000000005fda44	ret
00000000005fda48	b	0x5fda50
00000000005fda4c	b	0x5fda50
00000000005fda50	mov	x19, x0
00000000005fda54	ldr	x0, [sp, #0x8]
00000000005fda58	cbz	x0, 0x5fda64
00000000005fda5c	str	x0, [sp, #0x10]
00000000005fda60	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005fda64	mov	x0, x19
00000000005fda68	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `AbasQuery::~AbasQuery()`

- **符号原名**：`__ZN9AbasQueryD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：197 行

```asm
00000000006059e4	sub	sp, sp, #0x40
00000000006059e8	stp	x22, x21, [sp, #0x10]
00000000006059ec	stp	x20, x19, [sp, #0x20]
00000000006059f0	stp	x29, x30, [sp, #0x30]
00000000006059f4	add	x29, sp, #0x30
00000000006059f8	mov	x19, x0
00000000006059fc	adrp	x8, 968 ; 0x9cd000
0000000000605a00	add	x8, x8, #0x8b0
0000000000605a04	str	x8, [x0]
0000000000605a08	ldr	x0, [x0, #0x8f0]
0000000000605a0c	cbz	x0, 0x605a14
0000000000605a10	bl	0x889274 ; symbol stub for: __ZdaPv
0000000000605a14	str	xzr, [x19, #0x8f0]
0000000000605a18	ldr	x0, [x19, #0x8e8]
0000000000605a1c	cbz	x0, 0x605a24
0000000000605a20	bl	0x889274 ; symbol stub for: __ZdaPv
0000000000605a24	str	xzr, [x19, #0x8e8]
0000000000605a28	add	x20, x19, #0xe28
0000000000605a2c	mov	x0, x20
0000000000605a30	bl	__Z20csEraseMapOfPointersINSt3__13mapIiP17ccStereoModel_TetNS0_4lessIiEENS0_9allocatorINS0_4pairIKiS3_EEEEEEEvRT_
0000000000605a34	add	x21, x19, #0xe40
0000000000605a38	mov	x0, x21
0000000000605a3c	bl	__Z20csEraseMapOfPointersINSt3__13mapIiP12ccStereo_sp2NS0_4lessIiEENS0_9allocatorINS0_4pairIKiS3_EEEEEEEvRT_
0000000000605a40	add	x0, x19, #0xe60
0000000000605a44	bl	__Z26csEraseContainerOfPointersINSt3__16vectorIP18EnhancedStereoDataNS0_9allocatorIS3_EEEEEvRT_
0000000000605a48	ldrb	w8, [x19, #0xf38]
0000000000605a4c	cbz	w8, 0x605a68
0000000000605a50	ldr	x0, [x19, #0xf30]
0000000000605a54	cbz	x0, 0x605a64
0000000000605a58	ldr	x8, [x0]
0000000000605a5c	ldr	x8, [x8, #0x8]
0000000000605a60	blr	x8
0000000000605a64	str	xzr, [x19, #0xf30]
0000000000605a68	add	x0, x19, #0xf40
0000000000605a6c	bl	__Z13DeleteAndNullINSt3__13mapIiNS0_6vectorIPK8ccObjectNS0_9allocatorIS5_EEEENS0_4lessIiEENS6_INS0_4pairIKiS8_EEEEEEEvRPT_
0000000000605a70	add	x0, x19, #0xed8
0000000000605a74	bl	__ZN5ccSetD1Ev
0000000000605a78	add	x0, x19, #0xe80
0000000000605a7c	bl	__ZN5ccSetD1Ev
0000000000605a80	ldr	x0, [x19, #0xe60]
0000000000605a84	cbz	x0, 0x605a90
0000000000605a88	str	x0, [x19, #0xe68]
0000000000605a8c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000605a90	ldr	x1, [x19, #0xe48]
0000000000605a94	mov	x0, x21
0000000000605a98	bl	__ZNSt3__16__treeINS_12__value_typeIiP12ccStereo_sp2EENS_19__map_value_compareIiS4_NS_4lessIiEELb1EEENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
0000000000605a9c	ldr	x1, [x19, #0xe30]
0000000000605aa0	mov	x0, x20
0000000000605aa4	bl	__ZNSt3__16__treeINS_12__value_typeIiP17ccStereoModel_TetEENS_19__map_value_compareIiS4_NS_4lessIiEELb1EEENS_9allocatorIS4_EEE7destroyEPNS_11__tree_nodeIS4_PvEE
0000000000605aa8	add	x8, x19, #0xe10
0000000000605aac	str	x8, [sp, #0x8]
0000000000605ab0	add	x0, sp, #0x8
0000000000605ab4	bl	__ZNSt3__16vectorI5ccSetNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
0000000000605ab8	ldr	x0, [x19, #0xdf8]
0000000000605abc	cbz	x0, 0x605ac8
0000000000605ac0	str	x0, [x19, #0xe00]
0000000000605ac4	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000605ac8	add	x8, x19, #0xde0
0000000000605acc	str	x8, [sp, #0x8]
0000000000605ad0	add	x0, sp, #0x8
0000000000605ad4	bl	__ZNSt3__16vectorI5ccSetNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
0000000000605ad8	add	x8, x19, #0xdc8
0000000000605adc	str	x8, [sp, #0x8]
0000000000605ae0	add	x0, sp, #0x8
0000000000605ae4	bl	__ZNSt3__16vectorI5ccSetNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
0000000000605ae8	ldr	x0, [x19, #0xdb0]
0000000000605aec	cbz	x0, 0x605af8
0000000000605af0	str	x0, [x19, #0xdb8]
0000000000605af4	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000605af8	ldr	x0, [x19, #0xd98]
0000000000605afc	cbz	x0, 0x605b08
0000000000605b00	str	x0, [x19, #0xda0]
0000000000605b04	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000605b08	ldr	x0, [x19, #0xd80]
0000000000605b0c	cbz	x0, 0x605b18
0000000000605b10	str	x0, [x19, #0xd88]
0000000000605b14	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000605b18	ldr	x0, [x19, #0xd68]
0000000000605b1c	cbz	x0, 0x605b28
0000000000605b20	str	x0, [x19, #0xd70]
0000000000605b24	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000605b28	ldr	x0, [x19, #0xd50]
0000000000605b2c	cbz	x0, 0x605b38
0000000000605b30	str	x0, [x19, #0xd58]
0000000000605b34	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000605b38	ldr	x0, [x19, #0xd38]
0000000000605b3c	cbz	x0, 0x605b48
0000000000605b40	str	x0, [x19, #0xd40]
0000000000605b44	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000605b48	ldr	x0, [x19, #0xd20]
0000000000605b4c	cbz	x0, 0x605b58
0000000000605b50	str	x0, [x19, #0xd28]
0000000000605b54	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000605b58	ldr	x0, [x19, #0xd08]
0000000000605b5c	cbz	x0, 0x605b68
0000000000605b60	str	x0, [x19, #0xd10]
0000000000605b64	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000605b68	ldr	x0, [x19, #0xcf0]
0000000000605b6c	cbz	x0, 0x605b78
0000000000605b70	str	x0, [x19, #0xcf8]
0000000000605b74	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000605b78	add	x8, x19, #0xcd8
0000000000605b7c	str	x8, [sp, #0x8]
0000000000605b80	add	x0, sp, #0x8
0000000000605b84	bl	__ZNSt3__16vectorI19FragmentDescriptionNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
0000000000605b88	ldr	x0, [x19, #0xcc0]
0000000000605b8c	cbz	x0, 0x605b98
0000000000605b90	str	x0, [x19, #0xcc8]
0000000000605b94	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000605b98	ldr	x0, [x19, #0xca8]
0000000000605b9c	cbz	x0, 0x605ba8
0000000000605ba0	str	x0, [x19, #0xcb0]
0000000000605ba4	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000605ba8	add	x0, x19, #0xc50
0000000000605bac	bl	__ZN5ccSetD1Ev
0000000000605bb0	add	x0, x19, #0xbf8
0000000000605bb4	bl	__ZN5ccSetD1Ev
0000000000605bb8	add	x0, x19, #0xba0
0000000000605bbc	bl	__ZN5ccSetD1Ev
0000000000605bc0	ldr	x0, [x19, #0xb68]
0000000000605bc4	cbz	x0, 0x605bd0
0000000000605bc8	str	x0, [x19, #0xb70]
0000000000605bcc	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000605bd0	add	x0, x19, #0xb10
0000000000605bd4	bl	__ZN5ccSetD1Ev
0000000000605bd8	add	x0, x19, #0xab8
0000000000605bdc	bl	__ZN5ccSetD1Ev
0000000000605be0	add	x0, x19, #0xa60
0000000000605be4	bl	__ZN5ccSetD1Ev
0000000000605be8	add	x0, x19, #0xa00
0000000000605bec	bl	__ZN5ccSetD1Ev
0000000000605bf0	add	x0, x19, #0x9a8
0000000000605bf4	bl	__ZN5ccSetD1Ev
0000000000605bf8	add	x0, x19, #0x950
0000000000605bfc	bl	__ZN5ccSetD1Ev
0000000000605c00	add	x0, x19, #0x8f8
0000000000605c04	bl	__ZN5ccSetD1Ev
0000000000605c08	ldr	x0, [x19, #0x8c8]
0000000000605c0c	cbz	x0, 0x605c18
0000000000605c10	str	x0, [x19, #0x8d0]
0000000000605c14	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000605c18	ldr	x0, [x19, #0x8b0]
0000000000605c1c	cbz	x0, 0x605c28
0000000000605c20	str	x0, [x19, #0x8b8]
0000000000605c24	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000605c28	ldr	x0, [x19, #0x898]
0000000000605c2c	cbz	x0, 0x605c38
0000000000605c30	str	x0, [x19, #0x8a0]
0000000000605c34	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000605c38	ldr	x0, [x19, #0x880]
0000000000605c3c	cbz	x0, 0x605c48
0000000000605c40	str	x0, [x19, #0x888]
0000000000605c44	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000605c48	ldr	x0, [x19, #0x868]
0000000000605c4c	cbz	x0, 0x605c58
0000000000605c50	str	x0, [x19, #0x870]
0000000000605c54	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000605c58	ldr	x0, [x19, #0x850]
0000000000605c5c	cbz	x0, 0x605c68
0000000000605c60	str	x0, [x19, #0x858]
0000000000605c64	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000605c68	add	x0, x19, #0x7f8
0000000000605c6c	bl	__ZN5ccSetD1Ev
0000000000605c70	add	x0, x19, #0x7a0
0000000000605c74	bl	__ZN5ccSetD1Ev
0000000000605c78	ldr	x0, [x19, #0x788]
0000000000605c7c	cbz	x0, 0x605c88
0000000000605c80	str	x0, [x19, #0x790]
0000000000605c84	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000605c88	add	x8, x19, #0x770
0000000000605c8c	str	x8, [sp, #0x8]
0000000000605c90	add	x0, sp, #0x8
0000000000605c94	bl	__ZNSt3__16vectorINS0_INS_4pairIiiEENS_9allocatorIS2_EEEENS3_IS5_EEE16__destroy_vectorclB8ue170006Ev
0000000000605c98	add	x0, x19, #0x718
0000000000605c9c	bl	__ZN5ccSetD1Ev
0000000000605ca0	add	x0, x19, #0x6c0
0000000000605ca4	bl	__ZN5ccSetD1Ev
0000000000605ca8	add	x0, x19, #0x668
0000000000605cac	bl	__ZN5ccSetD1Ev
0000000000605cb0	add	x0, x19, #0x610
0000000000605cb4	bl	__ZN5ccSetD1Ev
0000000000605cb8	add	x0, x19, #0x5b8
0000000000605cbc	bl	__ZN5ccSetD1Ev
0000000000605cc0	add	x0, x19, #0x560
0000000000605cc4	bl	__ZN5ccSetD1Ev
0000000000605cc8	add	x0, x19, #0x508
0000000000605ccc	bl	__ZN5ccSetD1Ev
0000000000605cd0	add	x0, x19, #0x4b0
0000000000605cd4	bl	__ZN5ccSetD1Ev
0000000000605cd8	mov	x0, x19
0000000000605cdc	bl	__ZN11ccMolSourceD2Ev
0000000000605ce0	ldp	x29, x30, [sp, #0x30]
0000000000605ce4	ldp	x20, x19, [sp, #0x20]
0000000000605ce8	ldp	x22, x21, [sp, #0x10]
0000000000605cec	add	sp, sp, #0x40
0000000000605cf0	ret
0000000000605cf4	bl	___clang_call_terminate
```

### `AbasQuery::PreventExcessiveMappingToRs() const`

- **符号原名**：`__ZNK9AbasQuery27PreventExcessiveMappingToRsEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：177 行

```asm
00000000005fc2d4	sub	sp, sp, #0x140
00000000005fc2d8	stp	x28, x27, [sp, #0xe0]
00000000005fc2dc	stp	x26, x25, [sp, #0xf0]
00000000005fc2e0	stp	x24, x23, [sp, #0x100]
00000000005fc2e4	stp	x22, x21, [sp, #0x110]
00000000005fc2e8	stp	x20, x19, [sp, #0x120]
00000000005fc2ec	stp	x29, x30, [sp, #0x130]
00000000005fc2f0	add	x29, sp, #0x130
00000000005fc2f4	mov	x19, x0
00000000005fc2f8	ldr	w1, [x0, #0x8]
00000000005fc2fc	add	x0, sp, #0x80
00000000005fc300	bl	__ZN5ccSetC1Ei
00000000005fc304	ldrsw	x1, [x19, #0x8]
00000000005fc308	adrp	x2, 876 ; 0x968000
00000000005fc30c	add	x2, x2, #0xaa0
00000000005fc310	add	x0, sp, #0x68
00000000005fc314	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEEC2EmRKi
00000000005fc318	ldrsw	x20, [x19, #0xa58]
00000000005fc31c	ldr	w8, [x19, #0xb88]
00000000005fc320	cmp	w20, w8
00000000005fc324	b.ge	0x5fc35c
00000000005fc328	ldr	x8, [x19, #0xd20]
00000000005fc32c	ldrsw	x1, [x8, x20, lsl #2]
00000000005fc330	ldr	x8, [x19, #0xd38]
00000000005fc334	ldr	w8, [x8, x20, lsl #2]
00000000005fc338	ldr	x9, [sp, #0x68]
00000000005fc33c	str	w8, [x9, x1, lsl #2]
00000000005fc340	add	x0, sp, #0x80
00000000005fc344	mov	w2, #0x1
00000000005fc348	bl	__ZN5ccSet6SetMemEib
00000000005fc34c	add	x20, x20, #0x1
00000000005fc350	ldrsw	x8, [x19, #0xb88]
00000000005fc354	cmp	x20, x8
00000000005fc358	b.lt	0x5fc328
00000000005fc35c	ldr	w1, [x19, #0x8]
00000000005fc360	add	x0, sp, #0x10
00000000005fc364	bl	__ZN5ccSetC1Ei
00000000005fc368	add	x20, x19, #0x9a8
00000000005fc36c	mov	x0, x20
00000000005fc370	mov	w1, #-0x1
00000000005fc374	bl	__ZNK5ccSet7NextMemEi
00000000005fc378	mov	x21, x0
00000000005fc37c	cmn	w21, #0x1
00000000005fc380	b.eq	0x5fc3e4
00000000005fc384	add	x0, sp, #0x80
00000000005fc388	mov	x1, x21
00000000005fc38c	bl	__ZNK5ccSet5IsMemEi
00000000005fc390	tbz	w0, #0x0, 0x5fc3d0
00000000005fc394	ldr	x8, [sp, #0x68]
00000000005fc398	ldr	w1, [x8, w21, sxtw #2]
00000000005fc39c	cmn	w1, #0x1
00000000005fc3a0	b.eq	0x5fc3c0
00000000005fc3a4	ldr	x8, [x19, #0xf58]
00000000005fc3a8	ldr	x0, [x8, #0x118]
00000000005fc3ac	ldr	x8, [x0]
00000000005fc3b0	ldr	x8, [x8, #0x80]
00000000005fc3b4	blr	x8
00000000005fc3b8	cmp	w0, #0x1
00000000005fc3bc	b.ne	0x5fc3d0
00000000005fc3c0	add	x0, sp, #0x10
00000000005fc3c4	mov	x1, x21
00000000005fc3c8	mov	w2, #0x1
00000000005fc3cc	bl	__ZN5ccSet6SetMemEib
00000000005fc3d0	mov	x0, x20
00000000005fc3d4	mov	x1, x21
00000000005fc3d8	bl	__ZNK5ccSet7NextMemEi
00000000005fc3dc	mov	x21, x0
00000000005fc3e0	b	0x5fc37c
00000000005fc3e4	ldr	x21, [x19, #0x448]
00000000005fc3e8	mov	x0, x21
00000000005fc3ec	mov	w1, #0x20
00000000005fc3f0	mov	w2, #0x10
00000000005fc3f4	mov	w3, #0x0
00000000005fc3f8	mov	x4, #0x0
00000000005fc3fc	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
00000000005fc400	mov	x20, x0
00000000005fc404	mov	x0, x21
00000000005fc408	bl	__ZNK10ccMolecule12GetAlphaSetsEv
00000000005fc40c	mov	x23, x0
00000000005fc410	mov	x0, x21
00000000005fc414	bl	__ZNK10ccMolecule14GetValenceInfoEv
00000000005fc418	mov	x22, x0
00000000005fc41c	add	x0, sp, #0x10
00000000005fc420	mov	w1, #-0x1
00000000005fc424	bl	__ZNK5ccSet7NextMemEi
00000000005fc428	add	x23, x23, #0x38
00000000005fc42c	mov	w27, #0x38
00000000005fc430	str	x0, [sp, #0x8]
00000000005fc434	cmn	w0, #0x1
00000000005fc438	b.eq	0x5fc4ec
00000000005fc43c	ldr	x8, [x20, #0x38]
00000000005fc440	ldr	x9, [sp, #0x8]
00000000005fc444	smull	x9, w9, w27
00000000005fc448	ldr	w9, [x8, x9]
00000000005fc44c	cmp	w9, #0x1
00000000005fc450	b.lt	0x5fc4dc
00000000005fc454	mov	x28, #0x0
00000000005fc458	ldr	x9, [sp, #0x8]
00000000005fc45c	sxtw	x21, w9
00000000005fc460	smaddl	x9, w21, w27, x8
00000000005fc464	ldr	x9, [x9, #0x28]
00000000005fc468	ldrsw	x25, [x9, x28, lsl #2]
00000000005fc46c	ldr	x9, [sp, #0x68]
00000000005fc470	ldr	w24, [x9, x25, lsl #2]
00000000005fc474	cmn	w24, #0x1
00000000005fc478	b.eq	0x5fc4c8
00000000005fc47c	mov	x0, x23
00000000005fc480	mov	x1, x25
00000000005fc484	bl	__ZNK10ccSetArrayixEi
00000000005fc488	add	x1, sp, #0x10
00000000005fc48c	bl	__ZNK5ccSet16IntersectionSizeERKS_
00000000005fc490	mov	x26, x0
00000000005fc494	ldr	x8, [x22, #0x60]
00000000005fc498	ldrb	w25, [x8, x25]
00000000005fc49c	ldr	x8, [x19, #0xf58]
00000000005fc4a0	ldr	x0, [x8, #0x118]
00000000005fc4a4	ldr	x8, [x0]
00000000005fc4a8	ldr	x8, [x8, #0x1d0]
00000000005fc4ac	mov	x1, x24
00000000005fc4b0	blr	x8
00000000005fc4b4	and	w8, w25, #0xf
00000000005fc4b8	add	w8, w26, w8
00000000005fc4bc	cmp	w8, w0
00000000005fc4c0	b.gt	0x5fc4ec
00000000005fc4c4	ldr	x8, [x20, #0x38]
00000000005fc4c8	add	x28, x28, #0x1
00000000005fc4cc	smull	x9, w21, w27
00000000005fc4d0	ldrsw	x9, [x8, x9]
00000000005fc4d4	cmp	x28, x9
00000000005fc4d8	b.lt	0x5fc460
00000000005fc4dc	add	x0, sp, #0x10
00000000005fc4e0	ldr	x1, [sp, #0x8]
00000000005fc4e4	bl	__ZNK5ccSet7NextMemEi
00000000005fc4e8	b	0x5fc430
00000000005fc4ec	add	x0, sp, #0x10
00000000005fc4f0	bl	__ZN5ccSetD1Ev
00000000005fc4f4	ldr	x0, [sp, #0x68]
00000000005fc4f8	cbz	x0, 0x5fc504
00000000005fc4fc	str	x0, [sp, #0x70]
00000000005fc500	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005fc504	ldr	x8, [sp, #0x8]
00000000005fc508	cmn	w8, #0x1
00000000005fc50c	cset	w19, eq
00000000005fc510	add	x0, sp, #0x80
00000000005fc514	bl	__ZN5ccSetD1Ev
00000000005fc518	mov	x0, x19
00000000005fc51c	ldp	x29, x30, [sp, #0x130]
00000000005fc520	ldp	x20, x19, [sp, #0x120]
00000000005fc524	ldp	x22, x21, [sp, #0x110]
00000000005fc528	ldp	x24, x23, [sp, #0x100]
00000000005fc52c	ldp	x26, x25, [sp, #0xf0]
00000000005fc530	ldp	x28, x27, [sp, #0xe0]
00000000005fc534	add	sp, sp, #0x140
00000000005fc538	ret
00000000005fc53c	b	0x5fc56c
00000000005fc540	b	0x5fc56c
00000000005fc544	b	0x5fc56c
00000000005fc548	b	0x5fc55c
00000000005fc54c	mov	x19, x0
00000000005fc550	b	0x5fc588
00000000005fc554	b	0x5fc56c
00000000005fc558	b	0x5fc56c
00000000005fc55c	mov	x19, x0
00000000005fc560	b	0x5fc578
00000000005fc564	b	0x5fc56c
00000000005fc568	b	0x5fc56c
00000000005fc56c	mov	x19, x0
00000000005fc570	add	x0, sp, #0x10
00000000005fc574	bl	__ZN5ccSetD1Ev
00000000005fc578	ldr	x0, [sp, #0x68]
00000000005fc57c	cbz	x0, 0x5fc588
00000000005fc580	str	x0, [sp, #0x70]
00000000005fc584	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005fc588	add	x0, sp, #0x80
00000000005fc58c	bl	__ZN5ccSetD1Ev
00000000005fc590	mov	x0, x19
00000000005fc594	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `AbasQuery::PrepStereoDB(ccSet const&)`

- **符号原名**：`__ZN9AbasQuery12PrepStereoDBERK5ccSet`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：167 行

```asm
00000000005f4828	sub	sp, sp, #0xd0
00000000005f482c	stp	x28, x27, [sp, #0x70]
00000000005f4830	stp	x26, x25, [sp, #0x80]
00000000005f4834	stp	x24, x23, [sp, #0x90]
00000000005f4838	stp	x22, x21, [sp, #0xa0]
00000000005f483c	stp	x20, x19, [sp, #0xb0]
00000000005f4840	stp	x29, x30, [sp, #0xc0]
00000000005f4844	add	x29, sp, #0xc0
00000000005f4848	mov	x19, x1
00000000005f484c	mov	x20, x0
00000000005f4850	mov	w21, #-0x1
00000000005f4854	mov	x0, x1
00000000005f4858	mov	w1, #-0x1
00000000005f485c	bl	__ZNK5ccSet7NextMemEi
00000000005f4860	str	w0, [sp, #0x5c]
00000000005f4864	cmn	w0, #0x1
00000000005f4868	b.eq	0x5f4a90
00000000005f486c	mov	x1, x0
00000000005f4870	add	x9, x20, #0xe40
00000000005f4874	add	x8, x20, #0x7a0
00000000005f4878	stp	x8, x9, [sp, #0x10]
00000000005f487c	adrp	x8, 973 ; 0x9c1000
00000000005f4880	add	x8, x8, #0x3b8
00000000005f4884	add	x8, x8, #0x10
00000000005f4888	str	x8, [sp, #0x8]
00000000005f488c	str	x19, [sp, #0x20]
00000000005f4890	ldr	x8, [x20]
00000000005f4894	ldr	x8, [x8, #0xd0]
00000000005f4898	mov	x0, x20
00000000005f489c	blr	x8
00000000005f48a0	sub	w8, w0, #0x1
00000000005f48a4	cmp	w8, #0x1
00000000005f48a8	b.hi	0x5f4a74
00000000005f48ac	stp	w21, w21, [sp, #0x4c]
00000000005f48b0	stp	w21, w21, [sp, #0x44]
00000000005f48b4	ldr	w23, [sp, #0x5c]
00000000005f48b8	ldr	x8, [x20]
00000000005f48bc	ldr	x8, [x8, #0x40]
00000000005f48c0	mov	x0, x20
00000000005f48c4	mov	x1, x23
00000000005f48c8	blr	x8
00000000005f48cc	str	w0, [sp, #0x58]
00000000005f48d0	ldr	x8, [x20]
00000000005f48d4	ldr	x8, [x8, #0x48]
00000000005f48d8	mov	x0, x20
00000000005f48dc	mov	x1, x23
00000000005f48e0	blr	x8
00000000005f48e4	str	w0, [sp, #0x54]
00000000005f48e8	stp	w21, w21, [sp, #0x3c]
00000000005f48ec	stp	w21, w21, [sp, #0x34]
00000000005f48f0	stp	w21, w21, [sp, #0x2c]
00000000005f48f4	ldr	w8, [sp, #0x5c]
00000000005f48f8	str	w8, [sp, #0x28]
00000000005f48fc	add	x1, sp, #0x28
00000000005f4900	add	x2, sp, #0x30
00000000005f4904	add	x3, sp, #0x54
00000000005f4908	add	x4, sp, #0x50
00000000005f490c	add	x5, sp, #0x4c
00000000005f4910	add	x6, sp, #0x40
00000000005f4914	add	x7, sp, #0x3c
00000000005f4918	mov	x0, x20
00000000005f491c	bl	__ZNK16ccMolOrMstSource17FindEndOfCumuleneERiS0_S0_S0_S0_S0_S0_
00000000005f4920	ldr	w8, [sp, #0x5c]
00000000005f4924	str	w8, [sp, #0x28]
00000000005f4928	add	x1, sp, #0x28
00000000005f492c	add	x2, sp, #0x2c
00000000005f4930	add	x3, sp, #0x58
00000000005f4934	add	x4, sp, #0x48
00000000005f4938	add	x5, sp, #0x44
00000000005f493c	add	x6, sp, #0x38
00000000005f4940	add	x7, sp, #0x34
00000000005f4944	mov	x0, x20
00000000005f4948	bl	__ZNK16ccMolOrMstSource17FindEndOfCumuleneERiS0_S0_S0_S0_S0_S0_
00000000005f494c	ldp	w24, w8, [sp, #0x4c]
00000000005f4950	cmn	w8, #0x1
00000000005f4954	b.eq	0x5f4968
00000000005f4958	cmn	w24, #0x1
00000000005f495c	b.eq	0x5f4970
00000000005f4960	cmp	w8, w24
00000000005f4964	b.le	0x5f4970
00000000005f4968	mov	x25, x8
00000000005f496c	b	0x5f4978
00000000005f4970	mov	x25, x24
00000000005f4974	mov	x24, x8
00000000005f4978	ldp	w22, w19, [sp, #0x2c]
00000000005f497c	ldp	w27, w8, [sp, #0x44]
00000000005f4980	cmn	w8, #0x1
00000000005f4984	b.eq	0x5f4998
00000000005f4988	cmn	w27, #0x1
00000000005f498c	b.eq	0x5f49a0
00000000005f4990	cmp	w8, w27
00000000005f4994	b.le	0x5f49a0
00000000005f4998	mov	x28, x8
00000000005f499c	b	0x5f49a8
00000000005f49a0	mov	x28, x27
00000000005f49a4	mov	x27, x8
00000000005f49a8	mov	w0, #0x58
00000000005f49ac	bl	0x889298 ; symbol stub for: __Znwm
00000000005f49b0	mov	x26, x0
00000000005f49b4	ldr	w23, [sp, #0x5c]
00000000005f49b8	ldr	x8, [x20]
00000000005f49bc	ldr	x8, [x8, #0xd0]
00000000005f49c0	mov	x0, x20
00000000005f49c4	mov	x1, x23
00000000005f49c8	blr	x8
00000000005f49cc	mov	x7, x0
00000000005f49d0	mov	x0, x26
00000000005f49d4	mov	w1, #0x2
00000000005f49d8	mov	x2, x23
00000000005f49dc	mov	x3, x24
00000000005f49e0	mov	x4, x25
00000000005f49e4	mov	x5, x27
00000000005f49e8	mov	x6, x28
00000000005f49ec	bl	__ZN13ccStereo_BaseC2E12ccStereoTypeiiiii12ccStereoCode
00000000005f49f0	strb	wzr, [x26, #0x54]
00000000005f49f4	stp	w22, wzr, [x26, #0x4c]
00000000005f49f8	str	w19, [x26, #0x48]
00000000005f49fc	ldr	x8, [sp, #0x8]
00000000005f4a00	str	x8, [x26]
00000000005f4a04	add	x8, sp, #0x5c
00000000005f4a08	stur	x8, [x29, #-0x58]
00000000005f4a0c	add	x1, sp, #0x5c
00000000005f4a10	sub	x3, x29, #0x58
00000000005f4a14	add	x4, sp, #0x60
00000000005f4a18	ldr	x0, [sp, #0x18]
00000000005f4a1c	adrp	x2, 944 ; 0x9a4000
00000000005f4a20	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000005f4a24	bl	__ZNSt3__16__treeINS_12__value_typeIiP12ccStereo_sp2EENS_19__map_value_compareIiS4_NS_4lessIiEELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
00000000005f4a28	str	x26, [x0, #0x28]
00000000005f4a2c	ldr	w1, [sp, #0x40]
00000000005f4a30	ldr	x19, [sp, #0x10]
00000000005f4a34	mov	x0, x19
00000000005f4a38	mov	w2, #0x1
00000000005f4a3c	bl	__ZN5ccSet6SetMemEib
00000000005f4a40	ldr	w1, [sp, #0x3c]
00000000005f4a44	mov	x0, x19
00000000005f4a48	mov	w2, #0x1
00000000005f4a4c	bl	__ZN5ccSet6SetMemEib
00000000005f4a50	ldr	w1, [sp, #0x38]
00000000005f4a54	mov	x0, x19
00000000005f4a58	mov	w2, #0x1
00000000005f4a5c	bl	__ZN5ccSet6SetMemEib
00000000005f4a60	ldr	w1, [sp, #0x34]
00000000005f4a64	mov	x0, x19
00000000005f4a68	mov	w2, #0x1
00000000005f4a6c	bl	__ZN5ccSet6SetMemEib
00000000005f4a70	ldr	x19, [sp, #0x20]
00000000005f4a74	ldr	w1, [sp, #0x5c]
00000000005f4a78	mov	x0, x19
00000000005f4a7c	bl	__ZNK5ccSet7NextMemEi
00000000005f4a80	mov	x1, x0
00000000005f4a84	str	w0, [sp, #0x5c]
00000000005f4a88	cmn	w0, #0x1
00000000005f4a8c	b.ne	0x5f4890
00000000005f4a90	ldp	x29, x30, [sp, #0xc0]
00000000005f4a94	ldp	x20, x19, [sp, #0xb0]
00000000005f4a98	ldp	x22, x21, [sp, #0xa0]
00000000005f4a9c	ldp	x24, x23, [sp, #0x90]
00000000005f4aa0	ldp	x26, x25, [sp, #0x80]
00000000005f4aa4	ldp	x28, x27, [sp, #0x70]
00000000005f4aa8	add	sp, sp, #0xd0
00000000005f4aac	ret
00000000005f4ab0	mov	x19, x0
00000000005f4ab4	mov	x0, x26
00000000005f4ab8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005f4abc	mov	x0, x19
00000000005f4ac0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `AbasQuery::GetSymmetry() const`

- **符号原名**：`__ZNK9AbasQuery11GetSymmetryEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：144 行

```asm
00000000005f61fc	sub	sp, sp, #0x90
00000000005f6200	stp	x22, x21, [sp, #0x60]
00000000005f6204	stp	x20, x19, [sp, #0x70]
00000000005f6208	stp	x29, x30, [sp, #0x80]
00000000005f620c	add	x29, sp, #0x80
00000000005f6210	mov	x19, x0
00000000005f6214	ldr	x0, [x0, #0xf30]
00000000005f6218	cbnz	x0, 0x5f63c8
00000000005f621c	ldr	x20, [x19, #0x448]
00000000005f6220	ldrb	w8, [x19, #0xe7b]
00000000005f6224	lsl	w21, w8, #16
00000000005f6228	stur	w21, [x29, #-0x24]
00000000005f622c	ldr	x8, [x19]
00000000005f6230	ldr	x8, [x8, #0x238]
00000000005f6234	mov	x0, x19
00000000005f6238	blr	x8
00000000005f623c	ldr	w8, [x0, #0x50]
00000000005f6240	cmn	w8, #0x1
00000000005f6244	b.eq	0x5f63b4
00000000005f6248	ldr	x8, [x19]
00000000005f624c	ldr	x8, [x8, #0x238]
00000000005f6250	mov	x0, x19
00000000005f6254	blr	x8
00000000005f6258	mov	x21, x0
00000000005f625c	ldr	w0, [x0, #0x54]
00000000005f6260	tbz	w0, #0x1f, 0x5f6270
00000000005f6264	mov	x0, x21
00000000005f6268	bl	__ZNK5ccSet14CountTotalBitsEv
00000000005f626c	str	w0, [x21, #0x54]
00000000005f6270	add	w21, w0, #0x1
00000000005f6274	ldr	x8, [x20]
00000000005f6278	ldr	x8, [x8, #0x130]
00000000005f627c	mov	x0, x20
00000000005f6280	blr	x8
00000000005f6284	mov	x2, x0
00000000005f6288	add	x0, sp, #0x20
00000000005f628c	mov	x1, x21
00000000005f6290	bl	__ZN10ccSetArrayC1Eii
00000000005f6294	add	x0, sp, #0x20
00000000005f6298	mov	w1, #0x0
00000000005f629c	bl	__ZN10ccSetArrayixEi
00000000005f62a0	mov	w1, #-0x1
00000000005f62a4	bl	__ZN5ccSet4FillEi
00000000005f62a8	ldr	x8, [x19]
00000000005f62ac	ldr	x8, [x8, #0x238]
00000000005f62b0	mov	x0, x19
00000000005f62b4	blr	x8
00000000005f62b8	mov	x21, x0
00000000005f62bc	ldr	x8, [x19]
00000000005f62c0	ldr	x8, [x8, #0x238]
00000000005f62c4	mov	x0, x19
00000000005f62c8	blr	x8
00000000005f62cc	mov	x0, x21
00000000005f62d0	mov	w1, #-0x1
00000000005f62d4	bl	__ZNK5ccSet7NextMemEi
00000000005f62d8	mov	x21, x0
00000000005f62dc	mov	w22, #0x1
00000000005f62e0	cmn	w21, #0x1
00000000005f62e4	b.eq	0x5f633c
00000000005f62e8	add	x0, sp, #0x20
00000000005f62ec	mov	x1, x22
00000000005f62f0	bl	__ZN10ccSetArrayixEi
00000000005f62f4	mov	x1, x21
00000000005f62f8	mov	w2, #0x1
00000000005f62fc	bl	__ZN5ccSet6SetMemEib
00000000005f6300	add	x0, sp, #0x20
00000000005f6304	mov	w1, #0x0
00000000005f6308	bl	__ZN10ccSetArrayixEi
00000000005f630c	mov	x1, x21
00000000005f6310	mov	w2, #0x0
00000000005f6314	bl	__ZN5ccSet6SetMemEib
00000000005f6318	ldr	x8, [x19]
00000000005f631c	ldr	x8, [x8, #0x238]
00000000005f6320	mov	x0, x19
00000000005f6324	blr	x8
00000000005f6328	add	w22, w22, #0x1
00000000005f632c	mov	x1, x21
00000000005f6330	bl	__ZNK5ccSet7NextMemEi
00000000005f6334	mov	x21, x0
00000000005f6338	b	0x5f62e0
00000000005f633c	stp	xzr, xzr, [sp, #0x8]
00000000005f6340	strb	wzr, [sp, #0x18]
00000000005f6344	add	x0, sp, #0x8
00000000005f6348	mov	x1, x20
00000000005f634c	mov	w2, #-0x1
00000000005f6350	mov	w3, #0x0
00000000005f6354	bl	__ZN20ccMoleculeOrReaction14InstallTimeout7InstallERKS_ib
00000000005f6358	mov	w0, #0x20
00000000005f635c	bl	0x889298 ; symbol stub for: __Znwm
00000000005f6360	mov	x21, x0
00000000005f6364	sub	x2, x29, #0x24
00000000005f6368	add	x6, sp, #0x20
00000000005f636c	mov	x1, x20
00000000005f6370	mov	x3, #0x0
00000000005f6374	mov	x4, #0x0
00000000005f6378	mov	w5, #0x0
00000000005f637c	mov	x7, #0x0
00000000005f6380	bl	__ZN10ccSymmetryC1ERK10ccMoleculeRKjPK5ccSetS7_tPK10ccSetArraySA_
00000000005f6384	mov	x0, x21
00000000005f6388	mov	w1, #0x0
00000000005f638c	bl	__ZNK10ccSymmetry8PerceiveEb
00000000005f6390	mov	w8, #0x1
00000000005f6394	strb	w8, [x19, #0xf38]
00000000005f6398	str	x21, [x19, #0xf30]
00000000005f639c	add	x0, sp, #0x8
00000000005f63a0	bl	__ZN20ccMoleculeOrReaction14InstallTimeout20RestorePreviousStateEv
00000000005f63a4	add	x0, sp, #0x20
00000000005f63a8	bl	__ZN10ccSetArrayD1Ev
00000000005f63ac	ldr	x0, [x19, #0xf30]
00000000005f63b0	b	0x5f63c8
00000000005f63b4	mov	x0, x20
00000000005f63b8	mov	x1, x21
00000000005f63bc	mov	w2, #0x0
00000000005f63c0	bl	__ZNK10ccMolecule11GetSymmetryEjt
00000000005f63c4	str	x0, [x19, #0xf30]
00000000005f63c8	ldp	x29, x30, [sp, #0x80]
00000000005f63cc	ldp	x20, x19, [sp, #0x70]
00000000005f63d0	ldp	x22, x21, [sp, #0x60]
00000000005f63d4	add	sp, sp, #0x90
00000000005f63d8	ret
00000000005f63dc	bl	___clang_call_terminate
00000000005f63e0	mov	x19, x0
00000000005f63e4	ldr	x8, [x21]
00000000005f63e8	ldr	x8, [x8, #0x8]
00000000005f63ec	mov	x0, x21
00000000005f63f0	blr	x8
00000000005f63f4	b	0x5f640c
00000000005f63f8	mov	x19, x0
00000000005f63fc	mov	x0, x21
00000000005f6400	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005f6404	b	0x5f640c
00000000005f6408	mov	x19, x0
00000000005f640c	add	x0, sp, #0x8
00000000005f6410	bl	__ZN20ccMoleculeOrReaction14InstallTimeout20RestorePreviousStateEv
00000000005f6414	b	0x5f642c
00000000005f6418	b	0x5f6428
00000000005f641c	bl	___clang_call_terminate
00000000005f6420	b	0x5f6428
00000000005f6424	b	0x5f6428
00000000005f6428	mov	x19, x0
00000000005f642c	add	x0, sp, #0x20
00000000005f6430	bl	__ZN10ccSetArrayD1Ev
00000000005f6434	mov	x0, x19
00000000005f6438	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `AbasQuery::MakeQHRanges(ccSearchOptions const&)`

- **符号原名**：`__ZN9AbasQuery12MakeQHRangesERK15ccSearchOptions`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：134 行

```asm
0000000000605738	sub	sp, sp, #0x80
000000000060573c	stp	x28, x27, [sp, #0x20]
0000000000605740	stp	x26, x25, [sp, #0x30]
0000000000605744	stp	x24, x23, [sp, #0x40]
0000000000605748	stp	x22, x21, [sp, #0x50]
000000000060574c	stp	x20, x19, [sp, #0x60]
0000000000605750	stp	x29, x30, [sp, #0x70]
0000000000605754	add	x29, sp, #0x70
0000000000605758	mov	x19, x1
000000000060575c	mov	x20, x0
0000000000605760	ldr	x21, [x0, #0x448]
0000000000605764	mov	x0, x21
0000000000605768	bl	__ZNK10ccMolecule14GetValenceInfoEv
000000000060576c	mov	x22, x0
0000000000605770	mov	x0, x21
0000000000605774	bl	__ZNK10ccMolecule12GetAlphaSetsEv
0000000000605778	mov	x27, x0
000000000060577c	ldr	x8, [x21]
0000000000605780	ldr	x8, [x8, #0x130]
0000000000605784	mov	x0, x21
0000000000605788	blr	x8
000000000060578c	mov	x25, x0
0000000000605790	sbfiz	x23, x25, #3, #32
0000000000605794	cmp	w0, #0x0
0000000000605798	csinv	x0, x23, xzr, ge
000000000060579c	bl	0x88928c ; symbol stub for: __Znam
00000000006057a0	mov	x24, x0
00000000006057a4	cbz	w25, 0x6057bc
00000000006057a8	adrp	x1, 867 ; 0x968000
00000000006057ac	add	x1, x1, #0xa20
00000000006057b0	mov	x0, x24
00000000006057b4	mov	x2, x23
00000000006057b8	bl	0x8896ac ; symbol stub for: _memset_pattern16
00000000006057bc	str	x24, [x20, #0x8e8]
00000000006057c0	ldr	x8, [x21]
00000000006057c4	ldr	x8, [x8, #0x130]
00000000006057c8	mov	x0, x21
00000000006057cc	blr	x8
00000000006057d0	cmp	w0, #0x1
00000000006057d4	b.lt	0x605930
00000000006057d8	mov	x26, #0x0
00000000006057dc	mov	x23, #0x0
00000000006057e0	add	x9, x27, #0x70
00000000006057e4	add	x8, x20, #0x718
00000000006057e8	stp	x8, x9, [sp, #0x10]
00000000006057ec	add	x9, x20, #0x8f8
00000000006057f0	add	x8, x27, #0x38
00000000006057f4	stp	x8, x9, [sp]
00000000006057f8	ldr	x0, [x20, #0x448]
00000000006057fc	ldr	x8, [x0]
0000000000605800	ldr	x8, [x8, #0x198]
0000000000605804	mov	x1, x23
0000000000605808	blr	x8
000000000060580c	mov	x28, x0
0000000000605810	ldr	x25, [x20, #0x8e8]
0000000000605814	ldr	x8, [x22, #0x60]
0000000000605818	ldrb	w8, [x8, x23]
000000000060581c	and	w27, w8, #0xf
0000000000605820	ldr	x8, [x0]
0000000000605824	ldr	x8, [x8, #0x28]
0000000000605828	blr	x8
000000000060582c	cbz	w0, 0x605858
0000000000605830	ldrb	w8, [x19]
0000000000605834	tst	w8, #0x11111111
0000000000605838	b.ne	0x605858
000000000060583c	ldr	x8, [x20]
0000000000605840	ldr	x8, [x8, #0x158]
0000000000605844	mov	x0, x20
0000000000605848	mov	x1, x23
000000000060584c	blr	x8
0000000000605850	cmn	w0, #0x1e7
0000000000605854	b.ne	0x605910
0000000000605858	add	x24, x25, x26
000000000060585c	mov	w8, #0x3e8
0000000000605860	stp	w27, w8, [x24]
0000000000605864	ldr	w8, [x19]
0000000000605868	tbnz	w8, #0x2, 0x6058dc
000000000060586c	mov	w9, #0x9
0000000000605870	tst	w8, w9
0000000000605874	b.eq	0x6058ec
0000000000605878	mov	x0, x28
000000000060587c	bl	__ZNK6ccAtom14IsVariableAtomEv
0000000000605880	tbnz	w0, #0x0, 0x6058ec
0000000000605884	ldr	x0, [sp, #0x18]
0000000000605888	mov	x1, x23
000000000060588c	bl	__ZNK10ccSetArrayixEi
0000000000605890	ldr	x1, [sp, #0x10]
0000000000605894	bl	__ZNK5ccSet10IntersectsERKS_
0000000000605898	tbnz	w0, #0x0, 0x6058ec
000000000060589c	ldr	x8, [x22, #0x60]
00000000006058a0	ldrb	w8, [x8, x23]
00000000006058a4	and	w9, w8, #0xf
00000000006058a8	add	w8, w9, w8, lsr #4
00000000006058ac	str	w8, [x24, #0x4]
00000000006058b0	str	w8, [x25, x26]
00000000006058b4	ldr	x0, [sp]
00000000006058b8	mov	x1, x23
00000000006058bc	bl	__ZNK10ccSetArrayixEi
00000000006058c0	mov	x1, x0
00000000006058c4	ldr	x0, [sp, #0x8]
00000000006058c8	bl	__ZNK5ccSet16IntersectionSizeERKS_
00000000006058cc	ldr	w8, [x24, #0x4]
00000000006058d0	add	w8, w8, w0
00000000006058d4	str	w8, [x24, #0x4]
00000000006058d8	b	0x6058ec
00000000006058dc	cmp	w27, #0x1
00000000006058e0	csinc	w8, w27, wzr, gt
00000000006058e4	sub	w8, w8, #0x1
00000000006058e8	str	w8, [x25, x26]
00000000006058ec	add	x23, x23, #0x1
00000000006058f0	ldr	x8, [x21]
00000000006058f4	ldr	x8, [x8, #0x130]
00000000006058f8	mov	x0, x21
00000000006058fc	blr	x8
0000000000605900	add	x26, x26, #0x8
0000000000605904	cmp	x23, w0, sxtw
0000000000605908	b.lt	0x6057f8
000000000060590c	b	0x605930
0000000000605910	add	x8, x25, x26
0000000000605914	lsr	x9, x0, #32
0000000000605918	cmp	w0, w27
000000000060591c	csel	w10, w0, w27, gt
0000000000605920	cmp	w9, w27
0000000000605924	csel	w9, w9, w27, gt
0000000000605928	stp	w10, w9, [x8]
000000000060592c	b	0x6058ec
0000000000605930	ldp	x29, x30, [sp, #0x70]
0000000000605934	ldp	x20, x19, [sp, #0x60]
0000000000605938	ldp	x22, x21, [sp, #0x50]
000000000060593c	ldp	x24, x23, [sp, #0x40]
0000000000605940	ldp	x26, x25, [sp, #0x30]
0000000000605944	ldp	x28, x27, [sp, #0x20]
0000000000605948	add	sp, sp, #0x80
000000000060594c	ret
```

### `AbasQuery::CheckpointInfo* std::__1::__partial_sort_impl[abi:ue170006]<std::__1::_ClassicAlgPolicy, std::__1::__less<void, void>&, AbasQuery::CheckpointInfo*, AbasQuery::CheckpointInfo*>(AbasQuery::CheckpointInfo*, AbasQuery::CheckpointInfo*, AbasQuery::CheckpointInfo*, std::__1::__less<void, void>&)`

- **符号原名**：`__ZNSt3__119__partial_sort_implB8ue170006INS_17_ClassicAlgPolicyERNS_6__lessIvvEEPN9AbasQuery14CheckpointInfoES7_EET1_S8_S8_T2_OT0_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：133 行

```asm
000000000060f0e8	sub	sp, sp, #0x70
000000000060f0ec	stp	x26, x25, [sp, #0x20]
000000000060f0f0	stp	x24, x23, [sp, #0x30]
000000000060f0f4	stp	x22, x21, [sp, #0x40]
000000000060f0f8	stp	x20, x19, [sp, #0x50]
000000000060f0fc	stp	x29, x30, [sp, #0x60]
000000000060f100	add	x29, sp, #0x60
000000000060f104	mov	x22, x2
000000000060f108	cmp	x0, x1
000000000060f10c	b.eq	0x60f2dc
000000000060f110	mov	x19, x3
000000000060f114	mov	x20, x1
000000000060f118	mov	x21, x0
000000000060f11c	sub	x25, x1, x0
000000000060f120	mov	x8, #-0x5555555555555556
000000000060f124	movk	x8, #0xaaab
000000000060f128	movk	x8, #0x2aaa, lsl #48
000000000060f12c	smulh	x8, x25, x8
000000000060f130	asr	x9, x8, #1
000000000060f134	add	x23, x9, x8, lsr #63
000000000060f138	cmp	x25, #0xd
000000000060f13c	b.lt	0x60f174
000000000060f140	sub	x8, x23, #0x2
000000000060f144	lsr	x8, x8, #1
000000000060f148	add	x26, x8, #0x1
000000000060f14c	mov	w9, #0xc
000000000060f150	madd	x24, x8, x9, x21
000000000060f154	mov	x0, x21
000000000060f158	mov	x1, x19
000000000060f15c	mov	x2, x23
000000000060f160	mov	x3, x24
000000000060f164	bl	__ZNSt3__111__sift_downB8ue170006INS_17_ClassicAlgPolicyERNS_6__lessIvvEEPN9AbasQuery14CheckpointInfoEEEvT1_OT0_NS_15iterator_traitsIS8_E15difference_typeES8_
000000000060f168	sub	x24, x24, #0xc
000000000060f16c	sub	x26, x26, #0x1
000000000060f170	cbnz	x26, 0x60f154
000000000060f174	mov	x24, x20
000000000060f178	cmp	x20, x22
000000000060f17c	b.eq	0x60f1d8
000000000060f180	mov	x24, x20
000000000060f184	ldr	w8, [x24]
000000000060f188	ldr	w9, [x21]
000000000060f18c	cmp	w8, w9
000000000060f190	b.ge	0x60f1c8
000000000060f194	ldr	w8, [x24, #0x8]
000000000060f198	ldr	x9, [x24]
000000000060f19c	ldr	w10, [x21, #0x8]
000000000060f1a0	ldr	x11, [x21]
000000000060f1a4	str	x11, [x24]
000000000060f1a8	str	w10, [x24, #0x8]
000000000060f1ac	str	x9, [x21]
000000000060f1b0	str	w8, [x21, #0x8]
000000000060f1b4	mov	x0, x21
000000000060f1b8	mov	x1, x19
000000000060f1bc	mov	x2, x23
000000000060f1c0	mov	x3, x21
000000000060f1c4	bl	__ZNSt3__111__sift_downB8ue170006INS_17_ClassicAlgPolicyERNS_6__lessIvvEEPN9AbasQuery14CheckpointInfoEEEvT1_OT0_NS_15iterator_traitsIS8_E15difference_typeES8_
000000000060f1c8	add	x24, x24, #0xc
000000000060f1cc	cmp	x24, x22
000000000060f1d0	b.ne	0x60f184
000000000060f1d4	mov	x24, x22
000000000060f1d8	cmp	x25, #0xd
000000000060f1dc	b.lt	0x60f2d8
000000000060f1e0	mov	x22, #-0x5555555555555556
000000000060f1e4	movk	x22, #0xaaab
000000000060f1e8	umulh	x8, x25, x22
000000000060f1ec	lsr	x23, x8, #3
000000000060f1f0	mov	w25, #0xc
000000000060f1f4	mov	x12, #0x0
000000000060f1f8	ldr	x8, [x21]
000000000060f1fc	str	x8, [sp, #0x10]
000000000060f200	ldr	w8, [x21, #0x8]
000000000060f204	str	w8, [sp, #0x18]
000000000060f208	sub	x8, x23, #0x2
000000000060f20c	lsr	x9, x8, #1
000000000060f210	mov	x10, x21
000000000060f214	madd	x8, x12, x25, x10
000000000060f218	add	x8, x8, #0xc
000000000060f21c	lsl	x13, x12, #1
000000000060f220	mov	w11, #0x1
000000000060f224	bfi	x11, x12, #1, #63
000000000060f228	add	x12, x13, #0x2
000000000060f22c	cmp	x12, x23
000000000060f230	b.ge	0x60f24c
000000000060f234	ldr	w13, [x8]
000000000060f238	mov	x14, x8
000000000060f23c	ldr	w15, [x14, #0xc]!
000000000060f240	cmp	w13, w15
000000000060f244	csel	x8, x14, x8, lt
000000000060f248	csel	x11, x12, x11, lt
000000000060f24c	ldr	x12, [x8]
000000000060f250	ldr	w13, [x8, #0x8]
000000000060f254	str	w13, [x10, #0x8]
000000000060f258	str	x12, [x10]
000000000060f25c	mov	x10, x8
000000000060f260	mov	x12, x11
000000000060f264	cmp	x11, x9
000000000060f268	b.le	0x60f214
000000000060f26c	sub	x20, x20, #0xc
000000000060f270	cmp	x8, x20
000000000060f274	b.eq	0x60f2b8
000000000060f278	ldr	x9, [x20]
000000000060f27c	ldr	w10, [x20, #0x8]
000000000060f280	str	w10, [x8, #0x8]
000000000060f284	str	x9, [x8]
000000000060f288	add	x1, x8, #0xc
000000000060f28c	ldr	x8, [sp, #0x10]
000000000060f290	str	x8, [x20]
000000000060f294	ldr	w8, [sp, #0x18]
000000000060f298	str	w8, [x20, #0x8]
000000000060f29c	sub	x8, x1, x21
000000000060f2a0	asr	x8, x8, #2
000000000060f2a4	mul	x3, x8, x22
000000000060f2a8	mov	x0, x21
000000000060f2ac	mov	x2, x19
000000000060f2b0	bl	__ZNSt3__19__sift_upB8ue170006INS_17_ClassicAlgPolicyERNS_6__lessIvvEEPN9AbasQuery14CheckpointInfoEEEvT1_S8_OT0_NS_15iterator_traitsIS8_E15difference_typeE
000000000060f2b4	b	0x60f2c8
000000000060f2b8	ldr	x9, [sp, #0x10]
000000000060f2bc	ldr	w10, [sp, #0x18]
000000000060f2c0	str	w10, [x8, #0x8]
000000000060f2c4	str	x9, [x8]
000000000060f2c8	sub	x8, x23, #0x1
000000000060f2cc	cmp	x23, #0x2
000000000060f2d0	mov	x23, x8
000000000060f2d4	b.gt	0x60f1f4
000000000060f2d8	mov	x22, x24
000000000060f2dc	mov	x0, x22
000000000060f2e0	ldp	x29, x30, [sp, #0x60]
000000000060f2e4	ldp	x20, x19, [sp, #0x50]
000000000060f2e8	ldp	x22, x21, [sp, #0x40]
000000000060f2ec	ldp	x24, x23, [sp, #0x30]
000000000060f2f0	ldp	x26, x25, [sp, #0x20]
000000000060f2f4	add	sp, sp, #0x70
000000000060f2f8	ret
```

### `AbasQuery::PrepStereoTet(ccSet const&)`

- **符号原名**：`__ZN9AbasQuery13PrepStereoTetERK5ccSet`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：126 行

```asm
00000000005f4630	sub	sp, sp, #0xd0
00000000005f4634	stp	x28, x27, [sp, #0x70]
00000000005f4638	stp	x26, x25, [sp, #0x80]
00000000005f463c	stp	x24, x23, [sp, #0x90]
00000000005f4640	stp	x22, x21, [sp, #0xa0]
00000000005f4644	stp	x20, x19, [sp, #0xb0]
00000000005f4648	stp	x29, x30, [sp, #0xc0]
00000000005f464c	add	x29, sp, #0xc0
00000000005f4650	mov	x19, x1
00000000005f4654	mov	x20, x0
00000000005f4658	mov	x0, x1
00000000005f465c	mov	w1, #-0x1
00000000005f4660	bl	__ZNK5ccSet7NextMemEi
00000000005f4664	str	w0, [sp, #0x5c]
00000000005f4668	cmn	w0, #0x1
00000000005f466c	b.eq	0x5f47f4
00000000005f4670	mov	x1, x0
00000000005f4674	add	x21, x20, #0xe28
00000000005f4678	adrp	x22, 973 ; 0x9c1000
00000000005f467c	add	x22, x22, #0x5b8
00000000005f4680	add	x23, x20, #0x7a0
00000000005f4684	add	x27, sp, #0x5c
00000000005f4688	adrp	x24, 944 ; 0x9a4000
00000000005f468c	ldr	x24, [x24, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000005f4690	adrp	x25, 973 ; 0x9c1000
00000000005f4694	add	x25, x25, #0x7a8
00000000005f4698	ldr	x26, [x20, #0x448]
00000000005f469c	ldrh	w8, [x20, #0x8e0]
00000000005f46a0	cmp	w8, #0xc
00000000005f46a4	b.hi	0x5f4710
00000000005f46a8	ldr	x8, [x20]
00000000005f46ac	ldr	x8, [x8, #0x80]
00000000005f46b0	mov	x0, x20
00000000005f46b4	blr	x8
00000000005f46b8	cmp	w0, #0x7
00000000005f46bc	b.ne	0x5f4710
00000000005f46c0	ldr	w1, [sp, #0x5c]
00000000005f46c4	ldr	x8, [x20]
00000000005f46c8	ldr	x8, [x8, #0x88]
00000000005f46cc	mov	x0, x20
00000000005f46d0	blr	x8
00000000005f46d4	cbz	w0, 0x5f46f4
00000000005f46d8	ldr	w1, [sp, #0x5c]
00000000005f46dc	ldr	x8, [x20]
00000000005f46e0	ldr	x8, [x8, #0x88]
00000000005f46e4	mov	x0, x20
00000000005f46e8	blr	x8
00000000005f46ec	cmp	w0, #0xfff
00000000005f46f0	b.ne	0x5f4710
00000000005f46f4	mov	x0, x26
00000000005f46f8	mov	w1, #0x0
00000000005f46fc	bl	__ZNK10ccMolecule11GetRingInfoEN10ccRingInfo14PerceptionTypeE
00000000005f4700	add	x0, x0, #0x210
00000000005f4704	ldr	w1, [sp, #0x5c]
00000000005f4708	bl	__ZNK5ccSet5IsMemEi
00000000005f470c	tbnz	w0, #0x0, 0x5f47d8
00000000005f4710	mov	x0, x26
00000000005f4714	bl	__ZNK10ccMolecule18GetGraphicalStereoEv
00000000005f4718	ldr	w8, [sp, #0x5c]
00000000005f471c	tbnz	w8, #0x1f, 0x5f4768
00000000005f4720	ldp	x9, x10, [x0, #0x20]
00000000005f4724	sub	x10, x10, x9
00000000005f4728	cmp	x8, x10, asr #2
00000000005f472c	b.hs	0x5f4768
00000000005f4730	ldr	w8, [x9, x8, lsl #2]
00000000005f4734	cmp	w8, #0x7
00000000005f4738	b.ne	0x5f4768
00000000005f473c	mov	x0, x26
00000000005f4740	bl	__ZNK10ccMolecule18GetGraphicalStereoEv
00000000005f4744	ldr	w1, [sp, #0x5c]
00000000005f4748	bl	__ZNK17ccGraphicalStereo18GetTetModelForAtomEi
00000000005f474c	mov	x1, x22
00000000005f4750	mov	x2, x25
00000000005f4754	mov	x3, #0x0
00000000005f4758	bl	0x889340 ; symbol stub for: ___dynamic_cast
00000000005f475c	cbz	x0, 0x5f4768
00000000005f4760	ldr	w2, [x0, #0x7c]
00000000005f4764	b	0x5f476c
00000000005f4768	mov	w2, #-0x1
00000000005f476c	ldr	w1, [sp, #0x5c]
00000000005f4770	mov	x0, x20
00000000005f4774	bl	__ZNK16ccMolOrMstSource18GetTetModelForAtomEii
00000000005f4778	mov	x26, x0
00000000005f477c	str	x27, [sp]
00000000005f4780	add	x1, sp, #0x5c
00000000005f4784	mov	x3, sp
00000000005f4788	sub	x4, x29, #0x58
00000000005f478c	mov	x0, x21
00000000005f4790	mov	x2, x24
00000000005f4794	bl	__ZNSt3__16__treeINS_12__value_typeIiP17ccStereoModel_TetEENS_19__map_value_compareIiS4_NS_4lessIiEELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
00000000005f4798	str	x26, [x0, #0x28]
00000000005f479c	stur	x27, [x29, #-0x58]
00000000005f47a0	add	x1, sp, #0x5c
00000000005f47a4	sub	x3, x29, #0x58
00000000005f47a8	add	x4, sp, #0x60
00000000005f47ac	mov	x0, x21
00000000005f47b0	mov	x2, x24
00000000005f47b4	bl	__ZNSt3__16__treeINS_12__value_typeIiP17ccStereoModel_TetEENS_19__map_value_compareIiS4_NS_4lessIiEELb1EEENS_9allocatorIS4_EEE25__emplace_unique_key_argsIiJRKNS_21piecewise_construct_tENS_5tupleIJRKiEEENSG_IJEEEEEENS_4pairINS_15__tree_iteratorIS4_PNS_11__tree_nodeIS4_PvEElEEbEERKT_DpOT0_
00000000005f47b8	ldr	x0, [x0, #0x28]
00000000005f47bc	mov	x8, sp
00000000005f47c0	bl	__ZNK17ccStereoModel_Tet8Alpha_ABEv
00000000005f47c4	mov	x1, sp
00000000005f47c8	mov	x0, x23
00000000005f47cc	bl	__ZN5ccSetpLERKS_
00000000005f47d0	mov	x0, sp
00000000005f47d4	bl	__ZN5ccSetD1Ev
00000000005f47d8	ldr	w1, [sp, #0x5c]
00000000005f47dc	mov	x0, x19
00000000005f47e0	bl	__ZNK5ccSet7NextMemEi
00000000005f47e4	mov	x1, x0
00000000005f47e8	str	w0, [sp, #0x5c]
00000000005f47ec	cmn	w0, #0x1
00000000005f47f0	b.ne	0x5f4698
00000000005f47f4	ldp	x29, x30, [sp, #0xc0]
00000000005f47f8	ldp	x20, x19, [sp, #0xb0]
00000000005f47fc	ldp	x22, x21, [sp, #0xa0]
00000000005f4800	ldp	x24, x23, [sp, #0x90]
00000000005f4804	ldp	x26, x25, [sp, #0x80]
00000000005f4808	ldp	x28, x27, [sp, #0x70]
00000000005f480c	add	sp, sp, #0xd0
00000000005f4810	ret
00000000005f4814	mov	x19, x0
00000000005f4818	mov	x0, sp
00000000005f481c	bl	__ZN5ccSetD1Ev
00000000005f4820	mov	x0, x19
00000000005f4824	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `AbasQuery::DecrementPath(int, bool&, int&, std::__1::vector<int, std::__1::allocator<int>>&)`

- **符号原名**：`__ZN9AbasQuery13DecrementPathEiRbRiRNSt3__16vectorIiNS2_9allocatorIiEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：123 行

```asm
00000000005fb100	stp	x24, x23, [sp, #-0x40]!
00000000005fb104	stp	x22, x21, [sp, #0x10]
00000000005fb108	stp	x20, x19, [sp, #0x20]
00000000005fb10c	stp	x29, x30, [sp, #0x30]
00000000005fb110	add	x29, sp, #0x30
00000000005fb114	mov	x19, x1
00000000005fb118	mov	x20, x0
00000000005fb11c	ldrb	w8, [x2]
00000000005fb120	cbnz	w8, 0x5fb18c
00000000005fb124	mov	x21, x2
00000000005fb128	ldp	x8, x9, [x4]
00000000005fb12c	cmp	x8, x9
00000000005fb130	b.eq	0x5fb160
00000000005fb134	ldrsw	x9, [x20, #0xb88]
00000000005fb138	ldrsw	x10, [x3]
00000000005fb13c	cmp	w9, w10
00000000005fb140	b.le	0x5fb184
00000000005fb144	ldr	x11, [x20, #0xd38]
00000000005fb148	add	x1, x11, x10, lsl #2
00000000005fb14c	add	x9, x11, x9, lsl #2
00000000005fb150	sub	x2, x9, x1
00000000005fb154	add	x0, x8, x10, lsl #2
00000000005fb158	bl	0x889694 ; symbol stub for: _memmove
00000000005fb15c	b	0x5fb184
00000000005fb160	add	x8, x20, #0xd38
00000000005fb164	cmp	x8, x4
00000000005fb168	b.eq	0x5fb184
00000000005fb16c	ldr	x1, [x20, #0xd38]
00000000005fb170	ldr	x2, [x20, #0xd40]
00000000005fb174	sub	x8, x2, x1
00000000005fb178	asr	x3, x8, #2
00000000005fb17c	mov	x0, x4
00000000005fb180	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE18__assign_with_sizeB8ue170006IPiS5_EEvT_T0_l
00000000005fb184	mov	w8, #0x1
00000000005fb188	strb	w8, [x21]
00000000005fb18c	add	x21, x20, #0xb10
00000000005fb190	add	x22, x20, #0xab8
00000000005fb194	ldr	w8, [x20, #0xb8c]
00000000005fb198	mov	w23, #-0x1
00000000005fb19c	cmp	w8, w19
00000000005fb1a0	b.le	0x5fb2d4
00000000005fb1a4	ldrsw	x9, [x20, #0xb88]
00000000005fb1a8	sub	x9, x9, #0x1
00000000005fb1ac	str	w9, [x20, #0xb88]
00000000005fb1b0	sub	w8, w8, #0x1
00000000005fb1b4	str	w8, [x20, #0xb8c]
00000000005fb1b8	ldr	x10, [x20, #0xd38]
00000000005fb1bc	ldrsw	x1, [x10, x9, lsl #2]
00000000005fb1c0	cmn	w1, #0x1
00000000005fb1c4	b.eq	0x5fb1ec
00000000005fb1c8	ldr	x10, [x20, #0xd98]
00000000005fb1cc	ldr	w9, [x10, x9, lsl #2]
00000000005fb1d0	tbnz	w9, #0x1f, 0x5fb294
00000000005fb1d4	tbnz	w8, #0x1f, 0x5fb1ec
00000000005fb1d8	ldr	x9, [x20, #0xd68]
00000000005fb1dc	ldr	w1, [x9, w8, uxtw #2]
00000000005fb1e0	mov	x0, x22
00000000005fb1e4	mov	w2, #0x0
00000000005fb1e8	bl	__ZN5ccSet6SetMemEib
00000000005fb1ec	ldr	w8, [x20, #0xb88]
00000000005fb1f0	add	w9, w8, #0x1
00000000005fb1f4	ldr	w10, [x20, #0xb98]
00000000005fb1f8	cmp	w9, w10
00000000005fb1fc	b.ge	0x5fb230
00000000005fb200	ldr	w10, [x20, #0xb8c]
00000000005fb204	add	w10, w10, #0x1
00000000005fb208	ldr	w11, [x20, #0xb9c]
00000000005fb20c	cmp	w10, w11
00000000005fb210	b.ge	0x5fb230
00000000005fb214	ldr	x8, [x20, #0xd38]
00000000005fb218	str	w23, [x8, w9, sxtw #2]
00000000005fb21c	ldrsw	x8, [x20, #0xb8c]
00000000005fb220	ldr	x9, [x20, #0xd68]
00000000005fb224	add	x8, x9, x8, lsl #2
00000000005fb228	str	w23, [x8, #0x4]
00000000005fb22c	ldr	w8, [x20, #0xb88]
00000000005fb230	ldr	x9, [x20, #0xe60]
00000000005fb234	ldr	x1, [x9, w8, sxtw #3]
00000000005fb238	cbz	x1, 0x5fb250
00000000005fb23c	ldr	x8, [x1]
00000000005fb240	cbz	x8, 0x5fb250
00000000005fb244	ldr	x0, [x20, #0xe58]
00000000005fb248	bl	__ZN18EnhancedStereoDataaSERKS_
00000000005fb24c	b	0x5fb260
00000000005fb250	ldr	x0, [x20, #0xe58]
00000000005fb254	ldr	x8, [x0]
00000000005fb258	cbz	x8, 0x5fb260
00000000005fb25c	bl	__Z13DeleteAndNullI23EnhancedStereoData_ImplEvRPT_
00000000005fb260	ldrsw	x8, [x20, #0xb88]
00000000005fb264	ldr	x9, [x20, #0xe60]
00000000005fb268	add	x0, x9, x8, lsl #3
00000000005fb26c	bl	__Z13DeleteAndNullI18EnhancedStereoDataEvRPT_
00000000005fb270	ldr	w8, [x20, #0xb8c]
00000000005fb274	cmp	w8, w19
00000000005fb278	b.le	0x5fb2b4
00000000005fb27c	sxtw	x9, w8
00000000005fb280	ldr	x10, [x20, #0xd68]
00000000005fb284	ldr	w9, [x10, x9, lsl #2]
00000000005fb288	cmn	w9, #0x1
00000000005fb28c	b.eq	0x5fb19c
00000000005fb290	b	0x5fb2b4
00000000005fb294	ldr	x8, [x20, #0xdf8]
00000000005fb298	str	w23, [x8, x1, lsl #2]
00000000005fb29c	mov	x0, x21
00000000005fb2a0	mov	w2, #0x0
00000000005fb2a4	bl	__ZN5ccSet6SetMemEib
00000000005fb2a8	ldr	w8, [x20, #0xb8c]
00000000005fb2ac	tbz	w8, #0x1f, 0x5fb1d8
00000000005fb2b0	b	0x5fb1ec
00000000005fb2b4	cmp	w8, w19
00000000005fb2b8	b.ne	0x5fb2cc
00000000005fb2bc	ldr	x8, [x20, #0xd68]
00000000005fb2c0	ldr	w8, [x8, w19, sxtw #2]
00000000005fb2c4	cmn	w8, #0x1
00000000005fb2c8	b.eq	0x5fb2d4
00000000005fb2cc	mov	w0, #0x1
00000000005fb2d0	b	0x5fb2d8
00000000005fb2d4	mov	w0, #0x0
00000000005fb2d8	ldp	x29, x30, [sp, #0x30]
00000000005fb2dc	ldp	x20, x19, [sp, #0x20]
00000000005fb2e0	ldp	x22, x21, [sp, #0x10]
00000000005fb2e4	ldp	x24, x23, [sp], #0x40
00000000005fb2e8	ret
```

### `AbasQuery::SetUpNewFragmentState(bool, std::__1::map<ccSet, double, std::__1::less<ccSet>, std::__1::allocator<std::__1::pair<ccSet const, double>>> const&)`

- **符号原名**：`__ZN9AbasQuery21SetUpNewFragmentStateEbRKNSt3__13mapI5ccSetdNS0_4lessIS2_EENS0_9allocatorINS0_4pairIKS2_dEEEEEE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：121 行

```asm
00000000005f9080	sub	sp, sp, #0x90
00000000005f9084	stp	x22, x21, [sp, #0x60]
00000000005f9088	stp	x20, x19, [sp, #0x70]
00000000005f908c	stp	x29, x30, [sp, #0x80]
00000000005f9090	add	x29, sp, #0x80
00000000005f9094	mov	x20, x2
00000000005f9098	mov	x21, x1
00000000005f909c	mov	x19, x0
00000000005f90a0	add	x0, x0, #0xab8
00000000005f90a4	bl	__ZN5ccSet5clearEv
00000000005f90a8	cbz	w21, 0x5f90ec
00000000005f90ac	ldr	x0, [x19, #0xdf8]
00000000005f90b0	ldr	x8, [x19, #0xe00]
00000000005f90b4	sub	x8, x8, x0
00000000005f90b8	cmp	x8, #0x1
00000000005f90bc	b.lt	0x5f90e0
00000000005f90c0	lsr	x9, x8, #2
00000000005f90c4	cmp	x8, #0x3
00000000005f90c8	cset	w8, hi
00000000005f90cc	sub	x8, x9, x8
00000000005f90d0	lsl	x8, x8, #2
00000000005f90d4	add	x2, x8, #0x4
00000000005f90d8	mov	w1, #0xff
00000000005f90dc	bl	0x8896a0 ; symbol stub for: _memset
00000000005f90e0	add	x0, x19, #0xb10
00000000005f90e4	bl	__ZN5ccSet5clearEv
00000000005f90e8	b	0x5f9184
00000000005f90ec	ldr	x8, [x20, #0x10]
00000000005f90f0	cbz	x8, 0x5f9184
00000000005f90f4	ldr	w8, [x19, #0xb88]
00000000005f90f8	subs	w8, w8, #0x1
00000000005f90fc	b.lt	0x5f9184
00000000005f9100	ldr	x9, [x19, #0xd38]
00000000005f9104	ldr	w1, [x9, w8, uxtw #2]
00000000005f9108	ldr	x8, [x19, #0xf58]
00000000005f910c	ldr	x0, [x8, #0x118]
00000000005f9110	add	x8, sp, #0x8
00000000005f9114	bl	__ZNK16ccMolOrMstSource19GetAtomsInAtomsFragEi
00000000005f9118	add	x1, sp, #0x8
00000000005f911c	mov	x0, x20
00000000005f9120	bl	__ZNKSt3__16__treeINS_12__value_typeI5ccSetdEENS_19__map_value_compareIS2_S3_NS_4lessIS2_EELb1EEENS_9allocatorIS3_EEE4findIS2_EENS_21__tree_const_iteratorIS3_PNS_11__tree_nodeIS3_PvEElEERKT_
00000000005f9124	add	x8, x20, #0x8
00000000005f9128	cmp	x8, x0
00000000005f912c	b.eq	0x5f917c
00000000005f9130	ldr	d0, [x0, #0x78]
00000000005f9134	fcmp	d0, #0.0
00000000005f9138	b.le	0x5f917c
00000000005f913c	mov	w20, #-0x1
00000000005f9140	add	x0, sp, #0x8
00000000005f9144	mov	w1, #-0x1
00000000005f9148	bl	__ZNK5ccSet7NextMemEi
00000000005f914c	mov	x1, x0
00000000005f9150	cmn	w1, #0x1
00000000005f9154	b.eq	0x5f9170
00000000005f9158	ldr	x8, [x19, #0xdf8]
00000000005f915c	str	w20, [x8, w1, sxtw #2]
00000000005f9160	add	x0, sp, #0x8
00000000005f9164	bl	__ZNK5ccSet7NextMemEi
00000000005f9168	mov	x1, x0
00000000005f916c	b	0x5f9150
00000000005f9170	add	x0, x19, #0xb10
00000000005f9174	add	x1, sp, #0x8
00000000005f9178	bl	__ZN5ccSetmIERKS_
00000000005f917c	add	x0, sp, #0x8
00000000005f9180	bl	__ZN5ccSetD1Ev
00000000005f9184	add	x0, x19, #0xc50
00000000005f9188	bl	__ZN5ccSet5clearEv
00000000005f918c	ldr	w20, [x19, #0xb84]
00000000005f9190	ldr	x0, [x19, #0x458]
00000000005f9194	bl	__ZNK5ccAdj11GetFragInfoEv
00000000005f9198	add	x0, x0, #0x18
00000000005f919c	mov	x1, x20
00000000005f91a0	bl	__ZNK10ccSetArrayixEi
00000000005f91a4	add	x1, x19, #0x668
00000000005f91a8	add	x8, sp, #0x8
00000000005f91ac	bl	__ZNK5ccSetmiERKS_
00000000005f91b0	add	x0, x19, #0xba0
00000000005f91b4	add	x1, sp, #0x8
00000000005f91b8	bl	__ZN5ccSetaSERKS_
00000000005f91bc	add	x0, sp, #0x8
00000000005f91c0	bl	__ZN5ccSetD1Ev
00000000005f91c4	ldr	w20, [x19, #0xb84]
00000000005f91c8	ldr	x0, [x19, #0x458]
00000000005f91cc	bl	__ZNK5ccAdj11GetFragInfoEv
00000000005f91d0	add	x0, x0, #0x50
00000000005f91d4	mov	x1, x20
00000000005f91d8	bl	__ZNK10ccSetArrayixEi
00000000005f91dc	add	x1, x19, #0x6c0
00000000005f91e0	add	x8, sp, #0x8
00000000005f91e4	bl	__ZNK5ccSetmiERKS_
00000000005f91e8	add	x0, x19, #0xbf8
00000000005f91ec	add	x1, sp, #0x8
00000000005f91f0	bl	__ZN5ccSetaSERKS_
00000000005f91f4	add	x0, sp, #0x8
00000000005f91f8	bl	__ZN5ccSetD1Ev
00000000005f91fc	ldr	w8, [x19, #0xb88]
00000000005f9200	str	w8, [x19, #0xa58]
00000000005f9204	ldr	w9, [x19, #0xb8c]
00000000005f9208	str	w9, [x19, #0xa5c]
00000000005f920c	ldrsw	x10, [x19, #0xb80]
00000000005f9210	ldr	x11, [x19, #0xca8]
00000000005f9214	ldr	w11, [x11, x10, lsl #2]
00000000005f9218	add	w8, w11, w8
00000000005f921c	str	w8, [x19, #0xb98]
00000000005f9220	ldr	x8, [x19, #0xcc0]
00000000005f9224	ldr	w8, [x8, x10, lsl #2]
00000000005f9228	add	w8, w8, w9
00000000005f922c	str	w8, [x19, #0xb9c]
00000000005f9230	ldp	x29, x30, [sp, #0x80]
00000000005f9234	ldp	x20, x19, [sp, #0x70]
00000000005f9238	ldp	x22, x21, [sp, #0x60]
00000000005f923c	add	sp, sp, #0x90
00000000005f9240	ret
00000000005f9244	b	0x5f9250
00000000005f9248	b	0x5f9250
00000000005f924c	b	0x5f9250
00000000005f9250	mov	x19, x0
00000000005f9254	add	x0, sp, #0x8
00000000005f9258	bl	__ZN5ccSetD1Ev
00000000005f925c	mov	x0, x19
00000000005f9260	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `AbasQuery::AtomsMatch(ccSet, ccSet) const`

- **符号原名**：`__ZNK9AbasQuery10AtomsMatchE5ccSetS0_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：91 行

```asm
00000000005fe958	sub	sp, sp, #0xf0
00000000005fe95c	stp	x24, x23, [sp, #0xb0]
00000000005fe960	stp	x22, x21, [sp, #0xc0]
00000000005fe964	stp	x20, x19, [sp, #0xd0]
00000000005fe968	stp	x29, x30, [sp, #0xe0]
00000000005fe96c	add	x29, sp, #0xe0
00000000005fe970	ldr	w8, [x1, #0x50]
00000000005fe974	cmn	w8, #0x1
00000000005fe978	b.eq	0x5fea84
00000000005fe97c	mov	x19, x2
00000000005fe980	mov	x20, x1
00000000005fe984	mov	x21, x0
00000000005fe988	mov	x0, x1
00000000005fe98c	mov	w1, #-0x1
00000000005fe990	bl	__ZNK5ccSet7NextMemEi
00000000005fe994	cmn	w0, #0x1
00000000005fe998	b.eq	0x5fea7c
00000000005fe99c	mov	x22, x0
00000000005fe9a0	mov	x0, x19
00000000005fe9a4	mov	w1, #-0x1
00000000005fe9a8	bl	__ZNK5ccSet7NextMemEi
00000000005fe9ac	cmn	w0, #0x1
00000000005fe9b0	b.eq	0x5fea64
00000000005fe9b4	mov	x23, x0
00000000005fe9b8	mov	x0, x21
00000000005fe9bc	mov	x1, x22
00000000005fe9c0	mov	x2, x23
00000000005fe9c4	bl	__ZNK9AbasQuery9AtomMatchEii
00000000005fe9c8	cbz	w0, 0x5fea4c
00000000005fe9cc	mov	x0, x20
00000000005fe9d0	mov	x1, x22
00000000005fe9d4	mov	w2, #0x0
00000000005fe9d8	bl	__ZN5ccSet6SetMemEib
00000000005fe9dc	mov	x0, x19
00000000005fe9e0	mov	x1, x23
00000000005fe9e4	mov	w2, #0x0
00000000005fe9e8	bl	__ZN5ccSet6SetMemEib
00000000005fe9ec	add	x0, sp, #0x58
00000000005fe9f0	mov	x1, x20
00000000005fe9f4	bl	__ZN5ccSetC1ERKS_
00000000005fe9f8	mov	x0, sp
00000000005fe9fc	mov	x1, x19
00000000005fea00	bl	__ZN5ccSetC1ERKS_
00000000005fea04	add	x1, sp, #0x58
00000000005fea08	mov	x2, sp
00000000005fea0c	mov	x0, x21
00000000005fea10	bl	__ZNK9AbasQuery10AtomsMatchE5ccSetS0_
00000000005fea14	mov	x24, x0
00000000005fea18	mov	x0, sp
00000000005fea1c	bl	__ZN5ccSetD1Ev
00000000005fea20	add	x0, sp, #0x58
00000000005fea24	bl	__ZN5ccSetD1Ev
00000000005fea28	tbnz	w24, #0x0, 0x5fea84
00000000005fea2c	mov	x0, x20
00000000005fea30	mov	x1, x22
00000000005fea34	mov	w2, #0x1
00000000005fea38	bl	__ZN5ccSet6SetMemEib
00000000005fea3c	mov	x0, x19
00000000005fea40	mov	x1, x23
00000000005fea44	mov	w2, #0x1
00000000005fea48	bl	__ZN5ccSet6SetMemEib
00000000005fea4c	mov	x0, x19
00000000005fea50	mov	x1, x23
00000000005fea54	bl	__ZNK5ccSet7NextMemEi
00000000005fea58	mov	x23, x0
00000000005fea5c	cmn	w0, #0x1
00000000005fea60	b.ne	0x5fe9b8
00000000005fea64	mov	x0, x20
00000000005fea68	mov	x1, x22
00000000005fea6c	bl	__ZNK5ccSet7NextMemEi
00000000005fea70	mov	x22, x0
00000000005fea74	cmn	w0, #0x1
00000000005fea78	b.ne	0x5fe9a0
00000000005fea7c	mov	w0, #0x0
00000000005fea80	b	0x5fea88
00000000005fea84	mov	w0, #0x1
00000000005fea88	ldp	x29, x30, [sp, #0xe0]
00000000005fea8c	ldp	x20, x19, [sp, #0xd0]
00000000005fea90	ldp	x22, x21, [sp, #0xc0]
00000000005fea94	ldp	x24, x23, [sp, #0xb0]
00000000005fea98	add	sp, sp, #0xf0
00000000005fea9c	ret
00000000005feaa0	mov	x19, x0
00000000005feaa4	mov	x0, sp
00000000005feaa8	bl	__ZN5ccSetD1Ev
00000000005feaac	b	0x5feab4
00000000005feab0	mov	x19, x0
00000000005feab4	add	x0, sp, #0x58
00000000005feab8	bl	__ZN5ccSetD1Ev
00000000005feabc	mov	x0, x19
00000000005feac0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `AbasQuery::FindSimpleAtoms(bool, bool)`

- **符号原名**：`__ZN9AbasQuery15FindSimpleAtomsEbb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：80 行

```asm
00000000005f4ac4	sub	sp, sp, #0x50
00000000005f4ac8	stp	x24, x23, [sp, #0x10]
00000000005f4acc	stp	x22, x21, [sp, #0x20]
00000000005f4ad0	stp	x20, x19, [sp, #0x30]
00000000005f4ad4	stp	x29, x30, [sp, #0x40]
00000000005f4ad8	add	x29, sp, #0x40
00000000005f4adc	mov	x22, x2
00000000005f4ae0	mov	x23, x1
00000000005f4ae4	mov	x19, x0
00000000005f4ae8	add	x20, x0, #0xdb0
00000000005f4aec	ldr	x0, [x0, #0x448]
00000000005f4af0	ldr	x8, [x0]
00000000005f4af4	ldr	x8, [x8, #0x130]
00000000005f4af8	blr	x8
00000000005f4afc	sxtw	x1, w0
00000000005f4b00	str	wzr, [sp, #0xc]
00000000005f4b04	add	x2, sp, #0xc
00000000005f4b08	mov	x0, x20
00000000005f4b0c	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE6resizeEmRKi
00000000005f4b10	ldr	x0, [x19, #0x448]
00000000005f4b14	ldr	x8, [x0]
00000000005f4b18	ldr	x8, [x8, #0x130]
00000000005f4b1c	blr	x8
00000000005f4b20	cmp	w0, #0x1
00000000005f4b24	b.lt	0x5f4bec
00000000005f4b28	mov	x24, #0x0
00000000005f4b2c	mov	x21, #0x0
00000000005f4b30	orr	w22, w23, w22
00000000005f4b34	mov	w23, #0x1
00000000005f4b38	ldr	x8, [x20]
00000000005f4b3c	str	wzr, [x8, x21, lsl #2]
00000000005f4b40	tbnz	w22, #0x0, 0x5f4b6c
00000000005f4b44	mov	x0, x19
00000000005f4b48	mov	x1, x21
00000000005f4b4c	bl	__ZNK16ccMolOrMstSource17IsFeaturelessAtomEi
00000000005f4b50	cbz	w0, 0x5f4b6c
00000000005f4b54	ldr	x8, [x19]
00000000005f4b58	ldr	x8, [x8, #0x160]
00000000005f4b5c	mov	x0, x19
00000000005f4b60	mov	x1, x21
00000000005f4b64	blr	x8
00000000005f4b68	cbz	w0, 0x5f4b90
00000000005f4b6c	add	x21, x21, #0x1
00000000005f4b70	ldr	x0, [x19, #0x448]
00000000005f4b74	ldr	x8, [x0]
00000000005f4b78	ldr	x8, [x8, #0x130]
00000000005f4b7c	blr	x8
00000000005f4b80	add	x24, x24, #0x8
00000000005f4b84	cmp	x21, w0, sxtw
00000000005f4b88	b.lt	0x5f4b38
00000000005f4b8c	b	0x5f4bec
00000000005f4b90	ldr	x8, [x19, #0x8e8]
00000000005f4b94	ldr	w9, [x8, x24]
00000000005f4b98	cmn	w9, #0x1e7
00000000005f4b9c	b.ne	0x5f4bd0
00000000005f4ba0	ldr	x0, [x19, #0x448]
00000000005f4ba4	ldr	x8, [x0]
00000000005f4ba8	ldr	x8, [x8, #0x198]
00000000005f4bac	mov	x1, x21
00000000005f4bb0	blr	x8
00000000005f4bb4	ldr	x8, [x0]
00000000005f4bb8	ldr	x8, [x8, #0x28]
00000000005f4bbc	blr	x8
00000000005f4bc0	tbnz	w0, #0x0, 0x5f4b6c
00000000005f4bc4	ldr	x8, [x20]
00000000005f4bc8	str	w23, [x8, x21, lsl #2]
00000000005f4bcc	b	0x5f4b6c
00000000005f4bd0	cmp	w9, #0x0
00000000005f4bd4	b.gt	0x5f4b6c
00000000005f4bd8	add	x8, x8, x24
00000000005f4bdc	ldr	w8, [x8, #0x4]
00000000005f4be0	cmp	w8, #0x3e8
00000000005f4be4	b.lt	0x5f4b6c
00000000005f4be8	b	0x5f4ba0
00000000005f4bec	ldp	x29, x30, [sp, #0x40]
00000000005f4bf0	ldp	x20, x19, [sp, #0x30]
00000000005f4bf4	ldp	x22, x21, [sp, #0x20]
00000000005f4bf8	ldp	x24, x23, [sp, #0x10]
00000000005f4bfc	add	sp, sp, #0x50
00000000005f4c00	ret
```

### `AbasQuery::MassageCheckpoints()`

- **符号原名**：`__ZN9AbasQuery18MassageCheckpointsEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：77 行

```asm
00000000005f7090	sub	sp, sp, #0x30
00000000005f7094	stp	x20, x19, [sp, #0x10]
00000000005f7098	stp	x29, x30, [sp, #0x20]
00000000005f709c	add	x29, sp, #0x20
00000000005f70a0	mov	x20, x0
00000000005f70a4	ldr	x0, [x0, #0x898]
00000000005f70a8	ldr	x1, [x20, #0x8a0]
00000000005f70ac	subs	x8, x1, x0
00000000005f70b0	asr	x8, x8, #2
00000000005f70b4	mov	x9, #-0x5555555555555556
00000000005f70b8	movk	x9, #0xaaab
00000000005f70bc	mul	x8, x8, x9
00000000005f70c0	clz	x8, x8
00000000005f70c4	mov	w9, #0x7e
00000000005f70c8	sub	x8, x9, x8, lsl #1
00000000005f70cc	cmp	x1, x0
00000000005f70d0	csel	x3, xzr, x8, eq
00000000005f70d4	add	x2, sp, #0x8
00000000005f70d8	mov	w4, #0x1
00000000005f70dc	bl	__ZNSt3__111__introsortINS_17_ClassicAlgPolicyERNS_6__lessIvvEEPN9AbasQuery14CheckpointInfoELb0EEEvT1_S8_T0_NS_15iterator_traitsIS8_E15difference_typeEb
00000000005f70e0	add	x19, x20, #0x8b0
00000000005f70e4	ldr	x8, [x20, #0x8b0]
00000000005f70e8	str	x8, [x20, #0x8b8]
00000000005f70ec	ldrsw	x1, [x20, #0xb90]
00000000005f70f0	adrp	x8, 881 ; 0x968000
00000000005f70f4	ldr	d0, [x8, #0xa08]
00000000005f70f8	str	d0, [sp]
00000000005f70fc	mov	x2, sp
00000000005f7100	mov	x0, x19
00000000005f7104	bl	__ZNSt3__16vectorINS_4pairIiiEENS_9allocatorIS2_EEE6resizeEmRKS2_
00000000005f7108	ldr	x9, [x20, #0x8a0]
00000000005f710c	ldr	x8, [x20, #0x898]
00000000005f7110	subs	x9, x9, x8
00000000005f7114	b.eq	0x5f71b4
00000000005f7118	mov	x15, #0x0
00000000005f711c	mov	w12, #0x0
00000000005f7120	mov	x10, #-0x5555555555555556
00000000005f7124	movk	x10, #0xaaab
00000000005f7128	movk	x10, #0x2aaa, lsl #48
00000000005f712c	smulh	x9, x9, x10
00000000005f7130	asr	x10, x9, #1
00000000005f7134	add	x9, x10, x9, lsr #63
00000000005f7138	ldr	x10, [x19]
00000000005f713c	add	x11, x8, #0xc
00000000005f7140	mov	w13, #0xc
00000000005f7144	madd	x16, x15, x13, x8
00000000005f7148	sxtw	x14, w12
00000000005f714c	add	x15, x14, #0x1
00000000005f7150	cmp	x9, x15
00000000005f7154	csinc	x15, x9, x14, hi
00000000005f7158	mvn	x14, x14
00000000005f715c	add	x1, x14, x15
00000000005f7160	mov	x14, x15
00000000005f7164	sub	w15, w15, #0x1
00000000005f7168	smaddl	x2, w12, w13, x11
00000000005f716c	mov	x0, x12
00000000005f7170	cbz	x1, 0x5f7198
00000000005f7174	ldr	w17, [x16]
00000000005f7178	ldr	w3, [x2], #0xc
00000000005f717c	add	w0, w0, #0x1
00000000005f7180	sub	x1, x1, #0x1
00000000005f7184	cmp	w17, w3
00000000005f7188	b.eq	0x5f7170
00000000005f718c	sub	w15, w0, #0x1
00000000005f7190	mov	x14, x0
00000000005f7194	b	0x5f719c
00000000005f7198	ldr	w17, [x16]
00000000005f719c	add	x16, x10, w17, sxtw #3
00000000005f71a0	stp	w12, w15, [x16]
00000000005f71a4	sxtw	x15, w14
00000000005f71a8	cmp	x9, w14, sxtw
00000000005f71ac	mov	x12, x14
00000000005f71b0	b.hi	0x5f7144
00000000005f71b4	ldp	x29, x30, [sp, #0x20]
00000000005f71b8	ldp	x20, x19, [sp, #0x10]
00000000005f71bc	add	sp, sp, #0x30
00000000005f71c0	ret
```

### `AbasQuery::PickOriginAtomInFragment(FragmentDescription const&, ccSet const&)`

- **符号原名**：`__ZN9AbasQuery24PickOriginAtomInFragmentERK19FragmentDescriptionRK5ccSet`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：74 行

```asm
00000000005f66e0	sub	sp, sp, #0x70
00000000005f66e4	stp	x24, x23, [sp, #0x30]
00000000005f66e8	stp	x22, x21, [sp, #0x40]
00000000005f66ec	stp	x20, x19, [sp, #0x50]
00000000005f66f0	stp	x29, x30, [sp, #0x60]
00000000005f66f4	add	x29, sp, #0x60
00000000005f66f8	ldp	x23, x8, [x1, #0x8]
00000000005f66fc	cmp	x23, x8
00000000005f6700	b.eq	0x5f6744
00000000005f6704	mov	x19, x2
00000000005f6708	mov	x20, x1
00000000005f670c	add	x21, x0, #0x5b8
00000000005f6710	ldr	w22, [x23, #0x14]
00000000005f6714	mov	x0, x19
00000000005f6718	mov	x1, x22
00000000005f671c	bl	__ZNK5ccSet5IsMemEi
00000000005f6720	cbz	w0, 0x5f6734
00000000005f6724	mov	x0, x21
00000000005f6728	mov	x1, x22
00000000005f672c	bl	__ZNK5ccSet5IsMemEi
00000000005f6730	cbz	w0, 0x5f67a4
00000000005f6734	add	x23, x23, #0x1c
00000000005f6738	ldr	x8, [x20, #0x10]
00000000005f673c	cmp	x23, x8
00000000005f6740	b.ne	0x5f6710
00000000005f6744	adrp	x1, 830 ; 0x934000
00000000005f6748	add	x1, x1, #0x4ac ; literal pool for: "Query requires non-generic atom"
00000000005f674c	mov	x0, sp
00000000005f6750	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
00000000005f6754	mov	w0, #0x10
00000000005f6758	bl	0x8892b0 ; symbol stub for: ___cxa_allocate_exception
00000000005f675c	mov	x19, x0
00000000005f6760	adrp	x0, 830 ; 0x934000
00000000005f6764	add	x0, x0, #0x4cc ; literal pool for: "Illegal Query: "
00000000005f6768	add	x8, sp, #0x18
00000000005f676c	mov	x1, sp
00000000005f6770	bl	0x8891e4 ; symbol stub for: __ZNSt3__1plIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_12basic_stringIT_T0_T1_EEPKS6_RKS9_
00000000005f6774	mov	w21, #0x1
00000000005f6778	add	x1, sp, #0x18
00000000005f677c	mov	x0, x19
00000000005f6780	bl	0x888c38 ; symbol stub for: __ZNSt13runtime_errorC1ERKNSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE
00000000005f6784	mov	w21, #0x0
00000000005f6788	adrp	x1, 942 ; 0x9a4000
00000000005f678c	ldr	x1, [x1, #0x9c8] ; literal pool symbol address: __ZTISt13runtime_error
00000000005f6790	adrp	x2, 942 ; 0x9a4000
00000000005f6794	ldr	x2, [x2, #0x460] ; literal pool symbol address: __ZNSt13runtime_errorD1Ev
00000000005f6798	mov	x0, x19
00000000005f679c	bl	0x889334 ; symbol stub for: ___cxa_throw
00000000005f67a0	brk	#0x1
00000000005f67a4	mov	x0, x22
00000000005f67a8	ldp	x29, x30, [sp, #0x60]
00000000005f67ac	ldp	x20, x19, [sp, #0x50]
00000000005f67b0	ldp	x22, x21, [sp, #0x40]
00000000005f67b4	ldp	x24, x23, [sp, #0x30]
00000000005f67b8	add	sp, sp, #0x70
00000000005f67bc	ret
00000000005f67c0	mov	x20, x0
00000000005f67c4	ldrsb	w8, [sp, #0x2f]
00000000005f67c8	tbz	w8, #0x1f, 0x5f67dc
00000000005f67cc	ldr	x0, [sp, #0x18]
00000000005f67d0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005f67d4	tbnz	w21, #0x0, 0x5f67e8
00000000005f67d8	b	0x5f67f0
00000000005f67dc	cbnz	w21, 0x5f67e8
00000000005f67e0	b	0x5f67f0
00000000005f67e4	mov	x20, x0
00000000005f67e8	mov	x0, x19
00000000005f67ec	bl	0x8892ec ; symbol stub for: ___cxa_free_exception
00000000005f67f0	ldrsb	w8, [sp, #0x17]
00000000005f67f4	tbz	w8, #0x1f, 0x5f6800
00000000005f67f8	ldr	x0, [sp]
00000000005f67fc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005f6800	mov	x0, x20
00000000005f6804	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `AbasQuery::PrepNewT(bool, bool)`

- **符号原名**：`__ZN9AbasQuery8PrepNewTEbb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：73 行

```asm
00000000005f71c4	stp	x22, x21, [sp, #-0x30]!
00000000005f71c8	stp	x20, x19, [sp, #0x10]
00000000005f71cc	stp	x29, x30, [sp, #0x20]
00000000005f71d0	add	x29, sp, #0x20
00000000005f71d4	mov	x20, x2
00000000005f71d8	mov	x21, x1
00000000005f71dc	mov	x19, x0
00000000005f71e0	ldr	x0, [x0, #0xd38]
00000000005f71e4	ldr	x8, [x19, #0xd40]
00000000005f71e8	sub	x8, x8, x0
00000000005f71ec	cmp	x8, #0x1
00000000005f71f0	b.lt	0x5f7214
00000000005f71f4	lsr	x9, x8, #2
00000000005f71f8	cmp	x8, #0x3
00000000005f71fc	cset	w8, hi
00000000005f7200	sub	x8, x9, x8
00000000005f7204	lsl	x8, x8, #2
00000000005f7208	add	x2, x8, #0x4
00000000005f720c	mov	w1, #0xff
00000000005f7210	bl	0x8896a0 ; symbol stub for: _memset
00000000005f7214	ldr	x0, [x19, #0xd68]
00000000005f7218	ldr	x8, [x19, #0xd70]
00000000005f721c	sub	x8, x8, x0
00000000005f7220	cmp	x8, #0x1
00000000005f7224	b.lt	0x5f7248
00000000005f7228	lsr	x9, x8, #2
00000000005f722c	cmp	x8, #0x3
00000000005f7230	cset	w8, hi
00000000005f7234	sub	x8, x9, x8
00000000005f7238	lsl	x8, x8, #2
00000000005f723c	add	x2, x8, #0x4
00000000005f7240	mov	w1, #0xff
00000000005f7244	bl	0x8896a0 ; symbol stub for: _memset
00000000005f7248	tbnz	w21, #0x0, 0x5f72d8
00000000005f724c	ldr	x8, [x19, #0xb68]
00000000005f7250	str	x8, [x19, #0xb70]
00000000005f7254	tbnz	w20, #0x0, 0x5f726c
00000000005f7258	ldr	x8, [x19]
00000000005f725c	ldr	x8, [x8, #0x1a0]
00000000005f7260	mov	x0, x19
00000000005f7264	blr	x8
00000000005f7268	cbz	w0, 0x5f72d8
00000000005f726c	add	x20, x19, #0xb68
00000000005f7270	ldr	x8, [x19]
00000000005f7274	ldr	x8, [x8, #0x198]
00000000005f7278	mov	x0, x19
00000000005f727c	blr	x8
00000000005f7280	sxtw	x1, w0
00000000005f7284	mov	x0, x20
00000000005f7288	bl	__ZNSt3__16vectorIdNS_9allocatorIdEEE6resizeEm
00000000005f728c	ldr	x8, [x19]
00000000005f7290	ldr	x8, [x8, #0x198]
00000000005f7294	mov	x0, x19
00000000005f7298	blr	x8
00000000005f729c	cmp	w0, #0x1
00000000005f72a0	b.lt	0x5f72d8
00000000005f72a4	mov	x20, #0x0
00000000005f72a8	ldr	x0, [x19, #0x458]
00000000005f72ac	mov	x1, x20
00000000005f72b0	bl	__ZNK5ccAdj22GetStoichiometryOfFragEi
00000000005f72b4	ldr	x8, [x19, #0xb68]
00000000005f72b8	str	d0, [x8, x20, lsl #3]
00000000005f72bc	add	x20, x20, #0x1
00000000005f72c0	ldr	x8, [x19]
00000000005f72c4	ldr	x8, [x8, #0x198]
00000000005f72c8	mov	x0, x19
00000000005f72cc	blr	x8
00000000005f72d0	cmp	x20, w0, sxtw
00000000005f72d4	b.lt	0x5f72a8
00000000005f72d8	ldp	x29, x30, [sp, #0x20]
00000000005f72dc	ldp	x20, x19, [sp, #0x10]
00000000005f72e0	ldp	x22, x21, [sp], #0x30
00000000005f72e4	ret
```

### `AbasQuery::LinkNode_matches(int)`

- **符号原名**：`__ZN9AbasQuery16LinkNode_matchesEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：66 行

```asm
0000000000601d64	stp	x26, x25, [sp, #-0x50]!
0000000000601d68	stp	x24, x23, [sp, #0x10]
0000000000601d6c	stp	x22, x21, [sp, #0x20]
0000000000601d70	stp	x20, x19, [sp, #0x30]
0000000000601d74	stp	x29, x30, [sp, #0x40]
0000000000601d78	add	x29, sp, #0x40
0000000000601d7c	mov	x19, x1
0000000000601d80	mov	x20, x0
0000000000601d84	ldr	x0, [x0, #0x448]
0000000000601d88	mov	w1, #0x20
0000000000601d8c	mov	w2, #0x10
0000000000601d90	mov	w3, #0x0
0000000000601d94	mov	x4, #0x0
0000000000601d98	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
0000000000601d9c	mov	x21, x0
0000000000601da0	ldr	x8, [x20, #0xdc8]
0000000000601da4	mov	w22, #0x58
0000000000601da8	smaddl	x0, w19, w22, x8
0000000000601dac	ldr	x8, [x20, #0xf58]
0000000000601db0	ldr	x8, [x8, #0x118]
0000000000601db4	ldr	w1, [x8, #0x8]
0000000000601db8	bl	__ZN5ccSet14EmptyAndResizeEi
0000000000601dbc	ldr	x8, [x20, #0xde0]
0000000000601dc0	smaddl	x0, w19, w22, x8
0000000000601dc4	ldr	x8, [x20, #0xf58]
0000000000601dc8	ldr	x8, [x8, #0x118]
0000000000601dcc	ldr	w1, [x8, #0xc]
0000000000601dd0	bl	__ZN5ccSet14EmptyAndResizeEi
0000000000601dd4	ldr	x8, [x21, #0x38]
0000000000601dd8	mov	w9, #0x38
0000000000601ddc	smull	x9, w19, w9
0000000000601de0	ldr	w23, [x8, x9]
0000000000601de4	cmp	w23, #0x1
0000000000601de8	b.lt	0x601e48
0000000000601dec	mov	w24, #0x0
0000000000601df0	mov	w25, #0x1
0000000000601df4	mov	x21, x24
0000000000601df8	add	w24, w24, #0x1
0000000000601dfc	mov	x22, x24
0000000000601e00	cmp	w24, w23
0000000000601e04	cset	w26, lt
0000000000601e08	b.ge	0x601e30
0000000000601e0c	mov	x0, x20
0000000000601e10	mov	x1, x19
0000000000601e14	mov	x2, x21
0000000000601e18	mov	x3, x22
0000000000601e1c	bl	__ZN9AbasQuery18LinkNode_ForgePathEiii
0000000000601e20	tbz	w0, #0x0, 0x601e40
0000000000601e24	add	w22, w22, #0x1
0000000000601e28	cmp	w23, w22
0000000000601e2c	b.ne	0x601e0c
0000000000601e30	mov	x25, x26
0000000000601e34	cmp	w24, w23
0000000000601e38	b.ne	0x601df4
0000000000601e3c	b	0x601e4c
0000000000601e40	mov	x26, x25
0000000000601e44	b	0x601e4c
0000000000601e48	mov	w26, #0x0
0000000000601e4c	mov	w8, #0x1
0000000000601e50	bic	w0, w8, w26
0000000000601e54	ldp	x29, x30, [sp, #0x40]
0000000000601e58	ldp	x20, x19, [sp, #0x30]
0000000000601e5c	ldp	x22, x21, [sp, #0x20]
0000000000601e60	ldp	x24, x23, [sp, #0x10]
0000000000601e64	ldp	x26, x25, [sp], #0x50
0000000000601e68	ret
```

### `AbasQuery::IncrementPath(int, int)`

- **符号原名**：`__ZN9AbasQuery13IncrementPathEii`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：63 行

```asm
00000000005fb7f4	stp	x24, x23, [sp, #-0x40]!
00000000005fb7f8	stp	x22, x21, [sp, #0x10]
00000000005fb7fc	stp	x20, x19, [sp, #0x20]
00000000005fb800	stp	x29, x30, [sp, #0x30]
00000000005fb804	add	x29, sp, #0x30
00000000005fb808	mov	x20, x2
00000000005fb80c	mov	x21, x1
00000000005fb810	mov	x19, x0
00000000005fb814	ldr	x23, [x0, #0xe58]
00000000005fb818	ldr	x8, [x23]
00000000005fb81c	cbz	x8, 0x5fb848
00000000005fb820	mov	w0, #0x8
00000000005fb824	bl	0x889298 ; symbol stub for: __Znwm
00000000005fb828	mov	x22, x0
00000000005fb82c	str	xzr, [x0]
00000000005fb830	mov	x1, x23
00000000005fb834	bl	__ZN18EnhancedStereoDataaSERKS_
00000000005fb838	ldrsw	x8, [x19, #0xb88]
00000000005fb83c	ldr	x9, [x19, #0xe60]
00000000005fb840	str	x22, [x9, x8, lsl #3]
00000000005fb844	b	0x5fb858
00000000005fb848	ldrsw	x8, [x19, #0xb88]
00000000005fb84c	ldr	x9, [x19, #0xe60]
00000000005fb850	add	x0, x9, x8, lsl #3
00000000005fb854	bl	__Z13DeleteAndNullI18EnhancedStereoDataEvRPT_
00000000005fb858	cmn	w21, #0x1
00000000005fb85c	b.eq	0x5fb8a0
00000000005fb860	ldrsw	x8, [x19, #0xb88]
00000000005fb864	ldr	x9, [x19, #0xd98]
00000000005fb868	ldr	w9, [x9, x8, lsl #2]
00000000005fb86c	tbz	w9, #0x1f, 0x5fb890
00000000005fb870	ldr	x9, [x19, #0xd20]
00000000005fb874	ldr	w8, [x9, x8, lsl #2]
00000000005fb878	ldr	x9, [x19, #0xdf8]
00000000005fb87c	str	w8, [x9, w21, sxtw #2]
00000000005fb880	add	x0, x19, #0xb10
00000000005fb884	mov	x1, x21
00000000005fb888	mov	w2, #0x1
00000000005fb88c	bl	__ZN5ccSet6SetMemEib
00000000005fb890	add	x0, x19, #0xab8
00000000005fb894	mov	x1, x20
00000000005fb898	mov	w2, #0x1
00000000005fb89c	bl	__ZN5ccSet6SetMemEib
00000000005fb8a0	ldrsw	x8, [x19, #0xb88]
00000000005fb8a4	ldr	x9, [x19, #0xd38]
00000000005fb8a8	str	w21, [x9, x8, lsl #2]
00000000005fb8ac	ldrsw	x8, [x19, #0xb8c]
00000000005fb8b0	ldr	x9, [x19, #0xd68]
00000000005fb8b4	str	w20, [x9, x8, lsl #2]
00000000005fb8b8	ldr	d0, [x19, #0xb88]
00000000005fb8bc	movi.2s	v1, #0x1
00000000005fb8c0	add.2s	v0, v0, v1
00000000005fb8c4	str	d0, [x19, #0xb88]
00000000005fb8c8	ldp	x29, x30, [sp, #0x30]
00000000005fb8cc	ldp	x20, x19, [sp, #0x20]
00000000005fb8d0	ldp	x22, x21, [sp, #0x10]
00000000005fb8d4	ldp	x24, x23, [sp], #0x40
00000000005fb8d8	ret
00000000005fb8dc	mov	x19, x0
00000000005fb8e0	mov	x0, x22
00000000005fb8e4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005fb8e8	mov	x0, x19
00000000005fb8ec	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `AbasQuery::CheckpointInfo* std::__1::__partition_with_equals_on_left[abi:ue170006]<std::__1::_ClassicAlgPolicy, AbasQuery::CheckpointInfo*, std::__1::__less<void, void>&>(AbasQuery::CheckpointInfo*, AbasQuery::CheckpointInfo*, std::__1::__less<void, void>&)`

- **符号原名**：`__ZNSt3__131__partition_with_equals_on_leftB8ue170006INS_17_ClassicAlgPolicyEPN9AbasQuery14CheckpointInfoERNS_6__lessIvvEEEET0_S8_S8_T1_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：57 行

```asm
000000000060eb94	sub	sp, sp, #0x10
000000000060eb98	ldr	w9, [x0]
000000000060eb9c	ldur	w8, [x1, #-0xc]
000000000060eba0	cmp	w9, w8
000000000060eba4	b.ge	0x60ebbc
000000000060eba8	mov	x8, x0
000000000060ebac	ldr	w10, [x8, #0xc]!
000000000060ebb0	cmp	w9, w10
000000000060ebb4	b.ge	0x60ebac
000000000060ebb8	b	0x60ebdc
000000000060ebbc	add	x10, x0, #0xc
000000000060ebc0	mov	x8, x10
000000000060ebc4	cmp	x10, x1
000000000060ebc8	b.hs	0x60ebdc
000000000060ebcc	mov	x10, x8
000000000060ebd0	ldr	w11, [x10], #0xc
000000000060ebd4	cmp	w9, w11
000000000060ebd8	b.ge	0x60ebc0
000000000060ebdc	cmp	x8, x1
000000000060ebe0	b.hs	0x60ebf0
000000000060ebe4	ldr	w10, [x1, #-0xc]!
000000000060ebe8	cmp	w9, w10
000000000060ebec	b.lt	0x60ebe4
000000000060ebf0	ldur	x10, [x0, #0x4]
000000000060ebf4	cmp	x8, x1
000000000060ebf8	b.hs	0x60ec48
000000000060ebfc	ldr	x11, [x8]
000000000060ec00	ldr	w12, [x8, #0x8]
000000000060ec04	str	w12, [sp, #0x8]
000000000060ec08	str	x11, [sp]
000000000060ec0c	ldr	x11, [x1]
000000000060ec10	ldr	w12, [x1, #0x8]
000000000060ec14	str	w12, [x8, #0x8]
000000000060ec18	str	x11, [x8]
000000000060ec1c	ldr	x11, [sp]
000000000060ec20	ldr	w12, [sp, #0x8]
000000000060ec24	str	w12, [x1, #0x8]
000000000060ec28	str	x11, [x1]
000000000060ec2c	ldr	w11, [x8, #0xc]!
000000000060ec30	cmp	w9, w11
000000000060ec34	b.ge	0x60ec2c
000000000060ec38	ldr	w11, [x1, #-0xc]!
000000000060ec3c	cmp	w9, w11
000000000060ec40	b.lt	0x60ec38
000000000060ec44	b	0x60ebf4
000000000060ec48	sub	x11, x8, #0xc
000000000060ec4c	cmp	x11, x0
000000000060ec50	b.eq	0x60ec64
000000000060ec54	ldr	x12, [x11]
000000000060ec58	ldr	w11, [x11, #0x8]
000000000060ec5c	str	w11, [x0, #0x8]
000000000060ec60	str	x12, [x0]
000000000060ec64	stur	w9, [x8, #-0xc]
000000000060ec68	stur	x10, [x8, #-0x8]
000000000060ec6c	mov	x0, x8
000000000060ec70	add	sp, sp, #0x10
000000000060ec74	ret
```

### `AbasQuery::DoesQueryAtomMatchImplicitHydrogen(int, bool, bool) const`

- **符号原名**：`__ZNK9AbasQuery34DoesQueryAtomMatchImplicitHydrogenEibb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：55 行

```asm
00000000005fe87c	stp	x22, x21, [sp, #-0x30]!
00000000005fe880	stp	x20, x19, [sp, #0x10]
00000000005fe884	stp	x29, x30, [sp, #0x20]
00000000005fe888	add	x29, sp, #0x20
00000000005fe88c	mov	x19, x3
00000000005fe890	mov	x22, x2
00000000005fe894	mov	x20, x1
00000000005fe898	mov	x21, x0
00000000005fe89c	add	x0, x0, #0xa00
00000000005fe8a0	bl	__ZNK5ccSet5IsMemEi
00000000005fe8a4	tbz	w0, #0x0, 0x5fe8b0
00000000005fe8a8	mov	w0, #0x0
00000000005fe8ac	b	0x5fe8c0
00000000005fe8b0	ldr	x8, [x21, #0xdb0]
00000000005fe8b4	ldr	w8, [x8, w20, sxtw #2]
00000000005fe8b8	cbz	w8, 0x5fe8d0
00000000005fe8bc	mov	w0, #0x1
00000000005fe8c0	ldp	x29, x30, [sp, #0x20]
00000000005fe8c4	ldp	x20, x19, [sp, #0x10]
00000000005fe8c8	ldp	x22, x21, [sp], #0x30
00000000005fe8cc	ret
00000000005fe8d0	ldr	x8, [x21]
00000000005fe8d4	ldr	x8, [x8, #0x88]
00000000005fe8d8	mov	x0, x21
00000000005fe8dc	mov	x1, x20
00000000005fe8e0	blr	x8
00000000005fe8e4	cbnz	w0, 0x5fe8a8
00000000005fe8e8	ldr	x8, [x21]
00000000005fe8ec	ldr	x8, [x8, #0xa8]
00000000005fe8f0	mov	x0, x21
00000000005fe8f4	mov	x1, x20
00000000005fe8f8	blr	x8
00000000005fe8fc	cmp	w0, #0x0
00000000005fe900	cset	w0, eq
00000000005fe904	ccmp	w22, #0x0, #0x4, eq
00000000005fe908	b.eq	0x5fe8c0
00000000005fe90c	ldr	x8, [x21]
00000000005fe910	ldr	x8, [x8, #0xb0]
00000000005fe914	mov	x0, x21
00000000005fe918	mov	x1, x20
00000000005fe91c	blr	x8
00000000005fe920	cbnz	w0, 0x5fe8a8
00000000005fe924	ldr	x8, [x21]
00000000005fe928	ldr	x8, [x8, #0xb8]
00000000005fe92c	mov	x0, x21
00000000005fe930	mov	x1, x20
00000000005fe934	blr	x8
00000000005fe938	cbz	w0, 0x5fe8bc
00000000005fe93c	mov	x8, x0
00000000005fe940	mov	w0, #0x0
00000000005fe944	tbnz	w19, #0x0, 0x5fe8c0
00000000005fe948	sub	w8, w8, #0x3
00000000005fe94c	cmn	w8, #0x2
00000000005fe950	b.hs	0x5fe8bc
00000000005fe954	b	0x5fe8c0
```

### `AbasQuery::RxnCtrAtomsSound(ccSet const&, ccSet const&) const`

- **符号原名**：`__ZNK9AbasQuery16RxnCtrAtomsSoundERK5ccSetS2_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：53 行

```asm
00000000005fd650	stp	x24, x23, [sp, #-0x40]!
00000000005fd654	stp	x22, x21, [sp, #0x10]
00000000005fd658	stp	x20, x19, [sp, #0x20]
00000000005fd65c	stp	x29, x30, [sp, #0x30]
00000000005fd660	add	x29, sp, #0x30
00000000005fd664	ldr	w8, [x1, #0x50]
00000000005fd668	cmn	w8, #0x1
00000000005fd66c	b.eq	0x5fd700
00000000005fd670	mov	x19, x2
00000000005fd674	mov	x20, x1
00000000005fd678	mov	x21, x0
00000000005fd67c	mov	x0, x1
00000000005fd680	mov	w1, #-0x1
00000000005fd684	bl	__ZNK5ccSet7NextMemEi
00000000005fd688	cmn	w0, #0x1
00000000005fd68c	b.eq	0x5fd708
00000000005fd690	mov	x22, x0
00000000005fd694	ldr	w10, [x21, #0xb88]
00000000005fd698	cmp	w10, #0x1
00000000005fd69c	b.lt	0x5fd6c4
00000000005fd6a0	mov	x8, #0x0
00000000005fd6a4	ldr	x9, [x21, #0xd20]
00000000005fd6a8	lsl	x10, x10, #2
00000000005fd6ac	ldr	w11, [x9, x8]
00000000005fd6b0	cmp	w11, w22
00000000005fd6b4	b.eq	0x5fd6cc
00000000005fd6b8	add	x8, x8, #0x4
00000000005fd6bc	cmp	x10, x8
00000000005fd6c0	b.ne	0x5fd6ac
00000000005fd6c4	mov	w1, #-0x1
00000000005fd6c8	b	0x5fd6d4
00000000005fd6cc	ldr	x9, [x21, #0xd38]
00000000005fd6d0	ldr	w1, [x9, x8]
00000000005fd6d4	mov	x0, x19
00000000005fd6d8	bl	__ZNK5ccSet5IsMemEi
00000000005fd6dc	mov	x23, x0
00000000005fd6e0	tbnz	w0, #0x0, 0x5fd70c
00000000005fd6e4	mov	x0, x20
00000000005fd6e8	mov	x1, x22
00000000005fd6ec	bl	__ZNK5ccSet7NextMemEi
00000000005fd6f0	mov	x22, x0
00000000005fd6f4	cmn	w0, #0x1
00000000005fd6f8	b.ne	0x5fd694
00000000005fd6fc	b	0x5fd70c
00000000005fd700	mov	w23, #0x1
00000000005fd704	b	0x5fd70c
00000000005fd708	mov	w23, #0x0
00000000005fd70c	mov	x0, x23
00000000005fd710	ldp	x29, x30, [sp, #0x30]
00000000005fd714	ldp	x20, x19, [sp, #0x20]
00000000005fd718	ldp	x22, x21, [sp, #0x10]
00000000005fd71c	ldp	x24, x23, [sp], #0x40
00000000005fd720	ret
```

### `AbasQuery::qToTa_Frag(ccSet const&) const`

- **符号原名**：`__ZNK9AbasQuery10qToTa_FragERK5ccSet`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：53 行

```asm
00000000005ff7b4	stp	x22, x21, [sp, #-0x30]!
00000000005ff7b8	stp	x20, x19, [sp, #0x10]
00000000005ff7bc	stp	x29, x30, [sp, #0x20]
00000000005ff7c0	add	x29, sp, #0x20
00000000005ff7c4	mov	x20, x1
00000000005ff7c8	mov	x21, x0
00000000005ff7cc	mov	x19, x8
00000000005ff7d0	ldr	x8, [x0, #0xf58]
00000000005ff7d4	ldr	x8, [x8, #0x118]
00000000005ff7d8	ldr	w1, [x8, #0x8]
00000000005ff7dc	mov	x0, x19
00000000005ff7e0	bl	__ZN5ccSetC1Ei
00000000005ff7e4	mov	x0, x20
00000000005ff7e8	mov	w1, #-0x1
00000000005ff7ec	bl	__ZNK5ccSet7NextMemEi
00000000005ff7f0	mov	x22, x0
00000000005ff7f4	cmn	w22, #0x1
00000000005ff7f8	b.eq	0x5ff860
00000000005ff7fc	ldrsw	x10, [x21, #0xa58]
00000000005ff800	ldr	w11, [x21, #0xb88]
00000000005ff804	cmp	w10, w11
00000000005ff808	b.ge	0x5ff830
00000000005ff80c	ldr	x9, [x21, #0xd20]
00000000005ff810	lsl	x8, x10, #2
00000000005ff814	sub	w10, w11, w10
00000000005ff818	ldr	w11, [x9, x8]
00000000005ff81c	cmp	w11, w22
00000000005ff820	b.eq	0x5ff838
00000000005ff824	add	x8, x8, #0x4
00000000005ff828	subs	w10, w10, #0x1
00000000005ff82c	b.ne	0x5ff818
00000000005ff830	mov	w1, #-0x1
00000000005ff834	b	0x5ff840
00000000005ff838	ldr	x9, [x21, #0xd38]
00000000005ff83c	ldr	w1, [x9, x8]
00000000005ff840	mov	x0, x19
00000000005ff844	mov	w2, #0x1
00000000005ff848	bl	__ZN5ccSet6SetMemEib
00000000005ff84c	mov	x0, x20
00000000005ff850	mov	x1, x22
00000000005ff854	bl	__ZNK5ccSet7NextMemEi
00000000005ff858	mov	x22, x0
00000000005ff85c	b	0x5ff7f4
00000000005ff860	ldp	x29, x30, [sp, #0x20]
00000000005ff864	ldp	x20, x19, [sp, #0x10]
00000000005ff868	ldp	x22, x21, [sp], #0x30
00000000005ff86c	ret
00000000005ff870	b	0x5ff874
00000000005ff874	mov	x20, x0
00000000005ff878	mov	x0, x19
00000000005ff87c	bl	__ZN5ccSetD1Ev
00000000005ff880	mov	x0, x20
00000000005ff884	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `AbasQuery::qToTa_All(ccSet const&) const`

- **符号原名**：`__ZNK9AbasQuery9qToTa_AllERK5ccSet`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：52 行

```asm
0000000000600358	stp	x22, x21, [sp, #-0x30]!
000000000060035c	stp	x20, x19, [sp, #0x10]
0000000000600360	stp	x29, x30, [sp, #0x20]
0000000000600364	add	x29, sp, #0x20
0000000000600368	mov	x20, x1
000000000060036c	mov	x21, x0
0000000000600370	mov	x19, x8
0000000000600374	ldr	x8, [x0, #0xf58]
0000000000600378	ldr	x8, [x8, #0x118]
000000000060037c	ldr	w1, [x8, #0x8]
0000000000600380	mov	x0, x19
0000000000600384	bl	__ZN5ccSetC1Ei
0000000000600388	mov	x0, x20
000000000060038c	mov	w1, #-0x1
0000000000600390	bl	__ZNK5ccSet7NextMemEi
0000000000600394	mov	x22, x0
0000000000600398	cmn	w22, #0x1
000000000060039c	b.eq	0x600400
00000000006003a0	ldr	w10, [x21, #0xb88]
00000000006003a4	cmp	w10, #0x1
00000000006003a8	b.lt	0x6003d0
00000000006003ac	mov	x8, #0x0
00000000006003b0	ldr	x9, [x21, #0xd20]
00000000006003b4	lsl	x10, x10, #2
00000000006003b8	ldr	w11, [x9, x8]
00000000006003bc	cmp	w11, w22
00000000006003c0	b.eq	0x6003d8
00000000006003c4	add	x8, x8, #0x4
00000000006003c8	cmp	x10, x8
00000000006003cc	b.ne	0x6003b8
00000000006003d0	mov	w1, #-0x1
00000000006003d4	b	0x6003e0
00000000006003d8	ldr	x9, [x21, #0xd38]
00000000006003dc	ldr	w1, [x9, x8]
00000000006003e0	mov	x0, x19
00000000006003e4	mov	w2, #0x1
00000000006003e8	bl	__ZN5ccSet6SetMemEib
00000000006003ec	mov	x0, x20
00000000006003f0	mov	x1, x22
00000000006003f4	bl	__ZNK5ccSet7NextMemEi
00000000006003f8	mov	x22, x0
00000000006003fc	b	0x600398
0000000000600400	ldp	x29, x30, [sp, #0x20]
0000000000600404	ldp	x20, x19, [sp, #0x10]
0000000000600408	ldp	x22, x21, [sp], #0x30
000000000060040c	ret
0000000000600410	b	0x600414
0000000000600414	mov	x20, x0
0000000000600418	mov	x0, x19
000000000060041c	bl	__ZN5ccSetD1Ev
0000000000600420	mov	x0, x20
0000000000600424	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `AbasQuery::TreatCheckpoint()`

- **符号原名**：`__ZN9AbasQuery15TreatCheckpointEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：51 行

```asm
00000000005fa8cc	stp	x22, x21, [sp, #-0x30]!
00000000005fa8d0	stp	x20, x19, [sp, #0x10]
00000000005fa8d4	stp	x29, x30, [sp, #0x20]
00000000005fa8d8	add	x29, sp, #0x20
00000000005fa8dc	ldrsw	x8, [x0, #0xb88]
00000000005fa8e0	ldr	x9, [x0, #0x8b0]
00000000005fa8e4	add	x20, x9, x8, lsl #3
00000000005fa8e8	ldr	w9, [x20, #-0x4]!
00000000005fa8ec	ldursw	x8, [x20, #-0x4]
00000000005fa8f0	cmp	w8, w9
00000000005fa8f4	b.gt	0x5fa97c
00000000005fa8f8	mov	x19, x0
00000000005fa8fc	sub	x21, x8, #0x1
00000000005fa900	add	x8, x8, x8, lsl #1
00000000005fa904	lsl	x22, x8, #2
00000000005fa908	ldr	x8, [x19, #0x898]
00000000005fa90c	add	x10, x8, x22
00000000005fa910	ldr	w9, [x10, #0x4]
00000000005fa914	cmp	w9, #0x2
00000000005fa918	b.eq	0x5fa940
00000000005fa91c	cmp	w9, #0x1
00000000005fa920	b.eq	0x5fa954
00000000005fa924	cbnz	w9, 0x5fa968
00000000005fa928	add	x8, x8, x22
00000000005fa92c	ldr	w1, [x8, #0x8]
00000000005fa930	mov	x0, x19
00000000005fa934	bl	__ZN9AbasQuery11tet_matchesEi
00000000005fa938	tbnz	w0, #0x0, 0x5fa968
00000000005fa93c	b	0x5fa990
00000000005fa940	ldr	w1, [x10, #0x8]
00000000005fa944	mov	x0, x19
00000000005fa948	bl	__ZN9AbasQuery16LinkNode_matchesEi
00000000005fa94c	cbnz	w0, 0x5fa968
00000000005fa950	b	0x5fa980
00000000005fa954	add	x8, x8, x22
00000000005fa958	ldr	w1, [x8, #0x8]
00000000005fa95c	mov	x0, x19
00000000005fa960	bl	__ZN9AbasQuery11sp2_matchesEi
00000000005fa964	tbz	w0, #0x0, 0x5fa990
00000000005fa968	ldrsw	x8, [x20]
00000000005fa96c	add	x21, x21, #0x1
00000000005fa970	add	x22, x22, #0xc
00000000005fa974	cmp	x21, x8
00000000005fa978	b.lt	0x5fa908
00000000005fa97c	mov	w0, #0x1
00000000005fa980	ldp	x29, x30, [sp, #0x20]
00000000005fa984	ldp	x20, x19, [sp, #0x10]
00000000005fa988	ldp	x22, x21, [sp], #0x30
00000000005fa98c	ret
00000000005fa990	mov	w0, #0x0
00000000005fa994	b	0x5fa980
```

### `AbasQuery::ConstructPath_AddAtom(int, ccSet const&)`

- **符号原名**：`__ZN9AbasQuery21ConstructPath_AddAtomEiRK5ccSet`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：50 行

```asm
00000000005f6618	stp	x24, x23, [sp, #-0x40]!
00000000005f661c	stp	x22, x21, [sp, #0x10]
00000000005f6620	stp	x20, x19, [sp, #0x20]
00000000005f6624	stp	x29, x30, [sp, #0x30]
00000000005f6628	add	x29, sp, #0x30
00000000005f662c	mov	x21, x1
00000000005f6630	mov	x19, x0
00000000005f6634	ldr	x0, [x0, #0x448]
00000000005f6638	mov	w1, #0x20
00000000005f663c	mov	w2, #0x10
00000000005f6640	mov	w3, #0x0
00000000005f6644	mov	x4, #0x0
00000000005f6648	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
00000000005f664c	cmn	w21, #0x1
00000000005f6650	b.eq	0x5f66cc
00000000005f6654	mov	x20, x0
00000000005f6658	add	x0, x19, #0x8f8
00000000005f665c	mov	x1, x21
00000000005f6660	bl	__ZNK5ccSet5IsMemEi
00000000005f6664	cbz	w0, 0x5f66cc
00000000005f6668	ldr	x8, [x20, #0x38]
00000000005f666c	mov	w9, #0x38
00000000005f6670	smull	x9, w21, w9
00000000005f6674	ldr	w9, [x8, x9]
00000000005f6678	cmp	w9, #0x1
00000000005f667c	b.lt	0x5f66cc
00000000005f6680	mov	x22, #0x0
00000000005f6684	sxtw	x9, w21
00000000005f6688	lsl	x10, x9, #6
00000000005f668c	sub	x21, x10, x9, lsl #3
00000000005f6690	mov	w23, #0x58
00000000005f6694	add	x8, x8, x21
00000000005f6698	ldr	x8, [x8, #0x28]
00000000005f669c	ldrsw	x8, [x8, x22, lsl #2]
00000000005f66a0	ldr	x9, [x19, #0xe10]
00000000005f66a4	smaddl	x0, w8, w23, x9
00000000005f66a8	ldr	w8, [x19, #0xb88]
00000000005f66ac	sub	w1, w8, #0x1
00000000005f66b0	mov	w2, #0x1
00000000005f66b4	bl	__ZN5ccSet6SetMemEib
00000000005f66b8	add	x22, x22, #0x1
00000000005f66bc	ldr	x8, [x20, #0x38]
00000000005f66c0	ldrsw	x9, [x8, x21]
00000000005f66c4	cmp	x22, x9
00000000005f66c8	b.lt	0x5f6694
00000000005f66cc	ldp	x29, x30, [sp, #0x30]
00000000005f66d0	ldp	x20, x19, [sp, #0x20]
00000000005f66d4	ldp	x22, x21, [sp, #0x10]
00000000005f66d8	ldp	x24, x23, [sp], #0x40
00000000005f66dc	ret
```

