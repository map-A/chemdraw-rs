# 类反汇编规范：`ABASI`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：34

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ABASI::ABASI(ccMoleculeOrReaction const&, bool, ccSearchOptions const&, Target_Common*, unsigned short, csTimeout_Base*, bool)` | 1051 | Complex |
| `ABASI::ComputeStereoOfInterest_Q(ccMoleculeOrReaction const&, std::__1::map<ccMolecule const*, ccSet, std::__1::less<ccMolecule const*>, std::__1::allocator<std::__1::pair<ccMolecule const* const, ccSet>>>&, std::__1::map<ccMolecule const*, ccSet, std::__1::less<ccMolecule const*>, std::__1::allocator<std::__1::pair<ccMolecule const* const, ccSet>>>&)` | 140 | Complex |
| `ABASI::ABASI(ccMoleculeOrReaction const&, bool, ccSearchOptions const&, Target_Common*, unsigned short, csTimeout_Base*, bool)` | 1 | Trivial/Inline |
| `ABASI::~ABASI()` | 67 | Complex |
| `ABASI::~ABASI()` | 1 | Trivial/Inline |
| `ABASI::PrepNewT()` | 162 | Complex |
| `ABASI::ssMatches(ccAbasTargetInfo const&, bool (*)(AbasHitMapPerComponent const&, void*), void*, ccSet const*, ccSet const*, bool)` | 142 | Complex |
| `ABASI::ssMatch()` | 313 | Complex |
| `ABASI::ssMatches(ccMoleculeOrReaction const&, bool (*)(AbasHitMapPerComponent const&, void*), void*, ccSet const*, ccSet const*, bool)` | 112 | Complex |
| `ABASI::GenerateHitMap()` | 336 | Complex |
| `ABASI::AdvanceToNextFragment()` | 48 | Complex |
| `ABASI::FinalizeHit()` | 10 | Medium |
| `ABASI::FragmentState::IncrementFragment()` | 80 | Complex |
| `ABASI::VerifyAndFinalizeEntireHit(bool*)` | 36 | Complex |
| `ABASI::StartIntoFragment(ABASI::FragmentState&)` | 167 | Complex |
| `ABASI::FragmentState::~FragmentState()` | 1 | Trivial/Inline |
| `ABASI::RestrictTargetDomain(ccSet&)` | 335 | Complex |
| `ABASI::ssMapFragment(ABASI::FragmentState&, bool&, bool&)` | 230 | Complex |
| `ABASI::CheckTimeout()` | 15 | Medium |
| `ABASI::VerifyFragmentAndAdvanceToNext(bool&, bool&)` | 114 | Complex |
| `ABASI::FindNextPairToPursue(int, int, int, ccSet const&, int&, int&)` | 208 | Complex |
| `ABASI::VerifyComponentHit_RxnCentersAndTopology()` | 169 | Complex |
| `ABASI::VerifyComponentHit_AAMaps()` | 2 | Trivial/Inline |
| `ABASI::VerifyFragHit_Stoichiometry(double&, int&, int&)` | 136 | Complex |
| `ABASI::AllFragmentsExamined() const` | 22 | Medium |
| `ABASI::VerifyComponentHit_RxnCentersAndTopology(bool, bool)` | 384 | Complex |
| `ABASI::VerifyEntireHit_AllFragmentsUsed()` | 810 | Complex |
| `ABASI::VerifyEntireHit()` | 140 | Complex |
| `ABASI::FragmentState::SavedData::SavedData(ABASI&)` | 1 | Trivial/Inline |
| `ABASI::FragmentState::SavedData::SavedData(ABASI&)` | 143 | Complex |
| `ABASI::FragmentState::~FragmentState()` | 29 | Medium |
| `ABASI::FragmentState::SavedData::RestoreSavedData(ABASI&)` | 46 | Complex |
| `ABASI::FragmentState::SavedData::RestoreSavedStoichiometry(ABASI&)` | 33 | Complex |
| `ABASI::FragmentState::SavedData::~SavedData()` | 26 | Medium |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ABASI::ABASI(ccMoleculeOrReaction const&, bool, ccSearchOptions const&, Target_Common*, unsigned short, csTimeout_Base*, bool)`

- **符号原名**：`__ZN5ABASIC2ERK20ccMoleculeOrReactionbRK15ccSearchOptionsP13Target_CommontP14csTimeout_Baseb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：1051 行

```asm
00000000005f3294	stp	d9, d8, [sp, #-0x70]!
00000000005f3298	stp	x28, x27, [sp, #0x10]
00000000005f329c	stp	x26, x25, [sp, #0x20]
00000000005f32a0	stp	x24, x23, [sp, #0x30]
00000000005f32a4	stp	x22, x21, [sp, #0x40]
00000000005f32a8	stp	x20, x19, [sp, #0x50]
00000000005f32ac	stp	x29, x30, [sp, #0x60]
00000000005f32b0	add	x29, sp, #0x60
00000000005f32b4	sub	sp, sp, #0x1e0
00000000005f32b8	mov	x20, x7
00000000005f32bc	mov	x21, x6
00000000005f32c0	mov	x23, x5
00000000005f32c4	mov	x25, x4
00000000005f32c8	mov	x22, x3
00000000005f32cc	str	w2, [sp, #0xac]
00000000005f32d0	str	x1, [sp, #0xe0]
00000000005f32d4	mov	x8, x0
00000000005f32d8	str	xzr, [x8, #0x8]!
00000000005f32dc	str	x8, [sp, #0x58]
00000000005f32e0	mov	x8, x0
00000000005f32e4	str	xzr, [x8, #0x28]!
00000000005f32e8	str	x8, [sp, #0xc8]
00000000005f32ec	mov	x9, x0
00000000005f32f0	str	xzr, [x9, #0x48]!
00000000005f32f4	strb	wzr, [x0]
00000000005f32f8	mov	x8, x0
00000000005f32fc	str	x9, [sp, #0x50]
00000000005f3300	str	x9, [x8, #0x40]!
00000000005f3304	str	x8, [sp, #0xb0]
00000000005f3308	str	xzr, [x0, #0x50]
00000000005f330c	mov	x8, x0
00000000005f3310	str	xzr, [x8, #0x58]!
00000000005f3314	str	x8, [sp, #0x98]
00000000005f3318	stp	xzr, xzr, [x0, #0x10]
00000000005f331c	str	wzr, [x0, #0x20]
00000000005f3320	stp	xzr, xzr, [x0, #0x30]
00000000005f3324	stp	xzr, xzr, [x0, #0x60]
00000000005f3328	str	wzr, [x0, #0x70]
00000000005f332c	stp	xzr, x4, [x0, #0x78]
00000000005f3330	str	x0, [sp, #0xe8]
00000000005f3334	cbz	x4, 0x5f3358
00000000005f3338	adrp	x1, 986 ; 0x9cd000
00000000005f333c	add	x1, x1, #0xb88
00000000005f3340	adrp	x2, 986 ; 0x9cd000
00000000005f3344	add	x2, x2, #0xe80
00000000005f3348	mov	x0, x25
00000000005f334c	mov	x3, #0x0
00000000005f3350	bl	0x889340 ; symbol stub for: ___dynamic_cast
00000000005f3354	b	0x5f335c
00000000005f3358	mov	x0, #0x0
00000000005f335c	cmp	x0, #0x0
00000000005f3360	cset	w8, eq
00000000005f3364	ldr	x19, [sp, #0xe8]
00000000005f3368	strb	w8, [x19, #0x88]
00000000005f336c	cmp	w23, #0x0
00000000005f3370	csinv	w8, w23, wzr, ne
00000000005f3374	strh	w8, [x19, #0x8a]
00000000005f3378	add	x0, x19, #0x90
00000000005f337c	str	x0, [sp, #0xc0]
00000000005f3380	mov	w1, #-0x1
00000000005f3384	bl	__ZN5ccSetC1Ei
00000000005f3388	add	x0, x19, #0xe8
00000000005f338c	str	x0, [sp, #0x48]
00000000005f3390	mov	w1, #-0x1
00000000005f3394	bl	__ZN5ccSetC1Ei
00000000005f3398	strh	wzr, [x19, #0x140]
00000000005f339c	ldr	w8, [x22]
00000000005f33a0	mov	w9, #0x11
00000000005f33a4	tst	w8, w9
00000000005f33a8	cset	w9, ne
00000000005f33ac	strb	w9, [x19, #0x142]
00000000005f33b0	strb	w9, [x19, #0x143]
00000000005f33b4	strb	wzr, [x19, #0x144]
00000000005f33b8	mov	w9, #0x1009
00000000005f33bc	and	w8, w8, w9
00000000005f33c0	cmp	w8, #0x1, lsl #12
00000000005f33c4	cset	w8, eq
00000000005f33c8	strb	w8, [x19, #0x145]
00000000005f33cc	strb	wzr, [x19, #0x146]
00000000005f33d0	add	x8, x19, #0x148
00000000005f33d4	str	x8, [sp, #0xb8]
00000000005f33d8	add	x8, x19, #0x170
00000000005f33dc	stp	xzr, xzr, [x19, #0x170]
00000000005f33e0	str	wzr, [x19, #0x160]
00000000005f33e4	stp	xzr, xzr, [x19, #0x150]
00000000005f33e8	str	xzr, [x19, #0x148]
00000000005f33ec	str	x8, [sp, #0x40]
00000000005f33f0	str	x8, [x19, #0x168]
00000000005f33f4	strb	wzr, [x19, #0x180]
00000000005f33f8	add	x8, x19, #0x188
00000000005f33fc	str	x8, [sp, #0x90]
00000000005f3400	add	x8, x19, #0x190
00000000005f3404	stp	x8, xzr, [x19, #0x188]
00000000005f3408	str	x8, [sp, #0x38]
00000000005f340c	add	x8, x19, #0x1a0
00000000005f3410	str	x8, [sp, #0x80]
00000000005f3414	add	x8, x19, #0x1a8
00000000005f3418	stp	xzr, xzr, [x19, #0x1a8]
00000000005f341c	add	x0, x19, #0x1b8
00000000005f3420	stp	xzr, x8, [x19, #0x198]
00000000005f3424	str	x8, [sp, #0x30]
00000000005f3428	str	x0, [sp, #0xd0]
00000000005f342c	mov	x1, x22
00000000005f3430	bl	__ZN15ccSearchOptionsC2ERKS_
00000000005f3434	stp	xzr, xzr, [x19, #0x1d8]
00000000005f3438	str	x21, [x19, #0x1e8]
00000000005f343c	strb	w20, [x19, #0x1f0]
00000000005f3440	add	x8, x19, #0x1f1
00000000005f3444	strh	wzr, [x8]
00000000005f3448	strb	wzr, [x19, #0x1f3]
00000000005f344c	str	xzr, [x19, #0x1f8]
00000000005f3450	ldrh	w9, [x19, #0x8a]
00000000005f3454	ldr	w8, [x19, #0x1b8]
00000000005f3458	tst	w8, #0x4
00000000005f345c	mov	w10, #0x39
00000000005f3460	ccmp	w9, w10, #0x0, eq
00000000005f3464	cset	w10, hi
00000000005f3468	str	w10, [sp, #0xa8]
00000000005f346c	cmp	w9, #0x40
00000000005f3470	tbnz	w8, #0x2, 0x5f3480
00000000005f3474	b.hi	0x5f34b8
00000000005f3478	tbz	w8, #0x0, 0x5f3494
00000000005f347c	b	0x5f34b8
00000000005f3480	b.hi	0x5f34b8
00000000005f3484	and	w8, w8, #0xfffffffb
00000000005f3488	ldr	x9, [sp, #0xd0]
00000000005f348c	str	w8, [x9]
00000000005f3490	tbnz	w8, #0x0, 0x5f34b8
00000000005f3494	ldr	x19, [sp, #0xe8]
00000000005f3498	add	x0, x19, #0x1d0
00000000005f349c	mov	w1, #0x1
00000000005f34a0	bl	__ZN12ccTetDbLogic6IgnoreEb
00000000005f34a4	add	x0, x19, #0x1d4
00000000005f34a8	mov	w1, #0x1
00000000005f34ac	bl	__ZN12ccTetDbLogic6IgnoreEb
00000000005f34b0	ldr	x8, [sp, #0xd0]
00000000005f34b4	ldr	w8, [x8]
00000000005f34b8	tbz	w8, #0x2, 0x5f34cc
00000000005f34bc	ldr	x9, [sp, #0xe8]
00000000005f34c0	ldrh	w9, [x9, #0x8a]
00000000005f34c4	cmp	w9, #0x40
00000000005f34c8	b.ls	0x5f410c
00000000005f34cc	mov	w9, #0x21
00000000005f34d0	and	w9, w8, w9
00000000005f34d4	cmp	w9, #0x20
00000000005f34d8	b.ne	0x5f34ec
00000000005f34dc	and	w8, w8, #0xffffefff
00000000005f34e0	ldr	x9, [sp, #0xe8]
00000000005f34e4	str	w8, [x9, #0x1b8]
00000000005f34e8	strb	wzr, [x9, #0x145]
00000000005f34ec	sub	x8, x29, #0x88
00000000005f34f0	add	x8, x8, #0x8
00000000005f34f4	stp	xzr, xzr, [x29, #-0x80]
00000000005f34f8	str	x8, [sp, #0x70]
00000000005f34fc	stp	xzr, x8, [x29, #-0x90]
00000000005f3500	sub	x8, x29, #0xa0
00000000005f3504	add	x8, x8, #0x8
00000000005f3508	stp	x8, xzr, [x29, #-0xa0]
00000000005f350c	str	x8, [sp, #0x78]
00000000005f3510	sub	x2, x29, #0x88
00000000005f3514	sub	x3, x29, #0xa0
00000000005f3518	ldp	x19, x0, [sp, #0xe0]
00000000005f351c	mov	x1, x19
00000000005f3520	bl	__ZN5ABASI25ComputeStereoOfInterest_QERK20ccMoleculeOrReactionRNSt3__13mapIPK10ccMolecule5ccSetNS3_4lessIS7_EENS3_9allocatorINS3_4pairIKS7_S8_EEEEEESH_
00000000005f3524	ldr	x8, [x19]
00000000005f3528	ldr	x8, [x8, #0xd0]
00000000005f352c	mov	x0, x19
00000000005f3530	mov	x1, #0x0
00000000005f3534	blr	x8
00000000005f3538	stur	x0, [x29, #-0xa8]
00000000005f353c	cbz	x0, 0x5f35cc
00000000005f3540	mov	w23, #0x0
00000000005f3544	mov	w22, #0x0
00000000005f3548	sub	x21, x29, #0xa8
00000000005f354c	adrp	x20, 945 ; 0x9a4000
00000000005f3550	ldr	x20, [x20, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000005f3554	str	x21, [sp, #0xf0]
00000000005f3558	sub	x0, x29, #0x88
00000000005f355c	sub	x1, x29, #0xa8
00000000005f3560	add	x3, sp, #0xf0
00000000005f3564	sub	x4, x29, #0xc0
00000000005f3568	mov	x2, x20
00000000005f356c	bl	__ZNSt3__16__treeINS_12__value_typeIPK10ccMolecule5ccSetEENS_19__map_value_compareIS4_S6_NS_4lessIS4_EELb1EEENS_9allocatorIS6_EEE25__emplace_unique_key_argsIS4_JRKNS_21piecewise_construct_tENS_5tupleIJRKS4_EEENSI_IJEEEEEENS_4pairINS_15__tree_iteratorIS6_PNS_11__tree_nodeIS6_PvEElEEbEERKT_DpOT0_
00000000005f3570	ldr	w8, [x0, #0x78]
00000000005f3574	cmn	w8, #0x1
00000000005f3578	cset	w19, ne
00000000005f357c	str	x21, [sp, #0xf0]
00000000005f3580	sub	x0, x29, #0xa0
00000000005f3584	sub	x1, x29, #0xa8
00000000005f3588	add	x3, sp, #0xf0
00000000005f358c	sub	x4, x29, #0xc0
00000000005f3590	mov	x2, x20
00000000005f3594	bl	__ZNSt3__16__treeINS_12__value_typeIPK10ccMolecule5ccSetEENS_19__map_value_compareIS4_S6_NS_4lessIS4_EELb1EEENS_9allocatorIS6_EEE25__emplace_unique_key_argsIS4_JRKNS_21piecewise_construct_tENS_5tupleIJRKS4_EEENSI_IJEEEEEENS_4pairINS_15__tree_iteratorIS6_PNS_11__tree_nodeIS6_PvEElEEbEERKT_DpOT0_
00000000005f3598	ldr	w24, [x0, #0x78]
00000000005f359c	ldur	x1, [x29, #-0xa8]
00000000005f35a0	ldr	x0, [sp, #0xe0]
00000000005f35a4	ldr	x8, [x0]
00000000005f35a8	ldr	x8, [x8, #0xd0]
00000000005f35ac	blr	x8
00000000005f35b0	orr	w23, w23, w19
00000000005f35b4	cmn	w24, #0x1
00000000005f35b8	cset	w8, ne
00000000005f35bc	orr	w22, w22, w8
00000000005f35c0	stur	x0, [x29, #-0xa8]
00000000005f35c4	cbnz	x0, 0x5f3554
00000000005f35c8	b	0x5f35d4
00000000005f35cc	mov	w22, #0x0
00000000005f35d0	mov	w23, #0x0
00000000005f35d4	ldr	x8, [sp, #0xe8]
00000000005f35d8	add	x21, x8, #0x1d0
00000000005f35dc	mov	x0, x21
00000000005f35e0	mov	w1, #0x3
00000000005f35e4	bl	__ZL18TargetCannotBeThisRK12ccTetDbLogic12ccStereoCode
00000000005f35e8	cbz	w0, 0x5f35f8
00000000005f35ec	mov	x0, x21
00000000005f35f0	mov	w1, #0x0
00000000005f35f4	bl	__ZL18TargetCannotBeThisRK12ccTetDbLogic12ccStereoCode
00000000005f35f8	ldr	x8, [sp, #0xe8]
00000000005f35fc	add	x20, x8, #0x1d4
00000000005f3600	strb	w0, [x8, #0x22]
00000000005f3604	mov	x0, x20
00000000005f3608	mov	w1, #0x3
00000000005f360c	bl	__ZL18TargetCannotBeThisRK12ccTetDbLogic12ccStereoCode
00000000005f3610	cbz	w0, 0x5f3620
00000000005f3614	mov	x0, x20
00000000005f3618	mov	w1, #0x0
00000000005f361c	bl	__ZL18TargetCannotBeThisRK12ccTetDbLogic12ccStereoCode
00000000005f3620	ldr	x8, [sp, #0xe8]
00000000005f3624	strb	w0, [x8, #0x23]
00000000005f3628	tbz	w23, #0x0, 0x5f3650
00000000005f362c	mov	x0, x21
00000000005f3630	mov	w1, #0x1
00000000005f3634	bl	__ZL22QueryMatchesEverythingRK12ccTetDbLogic12ccStereoCode
00000000005f3638	cbz	w0, 0x5f3658
00000000005f363c	mov	x0, x21
00000000005f3640	mov	w1, #0x2
00000000005f3644	bl	__ZL22QueryMatchesEverythingRK12ccTetDbLogic12ccStereoCode
00000000005f3648	eor	w8, w0, #0x1
00000000005f364c	b	0x5f365c
00000000005f3650	mov	w8, #0x0
00000000005f3654	b	0x5f365c
00000000005f3658	mov	w8, #0x1
00000000005f365c	ldr	x9, [sp, #0xe8]
00000000005f3660	strb	w8, [x9, #0x20]
00000000005f3664	tbz	w22, #0x0, 0x5f368c
00000000005f3668	mov	x0, x20
00000000005f366c	mov	w1, #0x1
00000000005f3670	bl	__ZL22QueryMatchesEverythingRK12ccTetDbLogic12ccStereoCode
00000000005f3674	cbz	w0, 0x5f3694
00000000005f3678	mov	x0, x20
; ... (truncated 801 instructions)
```

### `ABASI::VerifyEntireHit_AllFragmentsUsed()`

- **符号原名**：`__ZN5ABASI32VerifyEntireHit_AllFragmentsUsedEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：810 行

```asm
00000000005feb0c	stp	x28, x27, [sp, #-0x60]!
00000000005feb10	stp	x26, x25, [sp, #0x10]
00000000005feb14	stp	x24, x23, [sp, #0x20]
00000000005feb18	stp	x22, x21, [sp, #0x30]
00000000005feb1c	stp	x20, x19, [sp, #0x40]
00000000005feb20	stp	x29, x30, [sp, #0x50]
00000000005feb24	add	x29, sp, #0x50
00000000005feb28	sub	sp, sp, #0x270
00000000005feb2c	mov	x19, x0
00000000005feb30	mov	x23, x0
00000000005feb34	ldr	x8, [x23, #0x80]!
00000000005feb38	ldr	x8, [x8, #0x118]
00000000005feb3c	ldr	w1, [x8, #0x8]
00000000005feb40	sub	x0, x29, #0xa8
00000000005feb44	bl	__ZN5ccSetC1Ei
00000000005feb48	ldr	x8, [x23]
00000000005feb4c	ldr	x8, [x8, #0x118]
00000000005feb50	ldr	w1, [x8, #0xc]
00000000005feb54	sub	x0, x29, #0x100
00000000005feb58	bl	__ZN5ccSetC1Ei
00000000005feb5c	ldp	x24, x8, [x19, #0x58]
00000000005feb60	cmp	x24, x8
00000000005feb64	b.eq	0x5fefd0
00000000005feb68	mov	w25, #0x38
00000000005feb6c	mov	w26, #0x58
00000000005feb70	ldr	x8, [x24]
00000000005feb74	ldr	w9, [x8, #0xb88]
00000000005feb78	cmp	w9, #0x1
00000000005feb7c	b.lt	0x5febac
00000000005feb80	mov	x20, #0x0
00000000005feb84	ldr	x8, [x8, #0xd38]
00000000005feb88	ldr	w1, [x8, x20, lsl #2]
00000000005feb8c	sub	x0, x29, #0xa8
00000000005feb90	mov	w2, #0x1
00000000005feb94	bl	__ZN5ccSet6SetMemEib
00000000005feb98	add	x20, x20, #0x1
00000000005feb9c	ldr	x8, [x24]
00000000005feba0	ldrsw	x9, [x8, #0xb88]
00000000005feba4	cmp	x20, x9
00000000005feba8	b.lt	0x5feb84
00000000005febac	ldr	w9, [x8, #0x608]
00000000005febb0	cmn	w9, #0x1
00000000005febb4	b.eq	0x5fedd8
00000000005febb8	add	x0, x8, #0x5b8
00000000005febbc	mov	w1, #-0x1
00000000005febc0	bl	__ZNK5ccSet7NextMemEi
00000000005febc4	mov	x20, x0
00000000005febc8	cmn	w20, #0x1
00000000005febcc	b.eq	0x5fedd4
00000000005febd0	ldr	x8, [x24]
00000000005febd4	ldr	x8, [x8, #0xdc8]
00000000005febd8	smaddl	x1, w20, w26, x8
00000000005febdc	add	x0, sp, #0x168
00000000005febe0	bl	__ZN5ccSetC1ERKS_
00000000005febe4	ldr	w8, [sp, #0x1b8]
00000000005febe8	cmn	w8, #0x1
00000000005febec	b.eq	0x5fed24
00000000005febf0	add	x0, sp, #0x110
00000000005febf4	add	x1, sp, #0x168
00000000005febf8	bl	__ZN5ccSetC1ERKS_
00000000005febfc	sub	x0, x29, #0xa8
00000000005fec00	add	x1, sp, #0x110
00000000005fec04	bl	__ZN5ccSetpLERKS_
00000000005fec08	ldr	x8, [x23]
00000000005fec0c	ldr	x0, [x8, #0x118]
00000000005fec10	add	x8, sp, #0xb8
00000000005fec14	add	x1, sp, #0x110
00000000005fec18	bl	__ZNK16ccMolOrMstSource8Alpha_ABERK5ccSet
00000000005fec1c	sub	x0, x29, #0x100
00000000005fec20	add	x1, sp, #0xb8
00000000005fec24	bl	__ZN5ccSetpLERKS_
00000000005fec28	add	x0, sp, #0xb8
00000000005fec2c	bl	__ZN5ccSetD1Ev
00000000005fec30	ldr	x8, [x23]
00000000005fec34	ldr	x0, [x8, #0x118]
00000000005fec38	add	x8, sp, #0x60
00000000005fec3c	add	x1, sp, #0x110
00000000005fec40	bl	__ZNK16ccMolOrMstSource8Alpha_AAERK5ccSet
00000000005fec44	add	x8, sp, #0xb8
00000000005fec48	add	x0, sp, #0x60
00000000005fec4c	sub	x1, x29, #0xa8
00000000005fec50	bl	__ZNK5ccSetmiERKS_
00000000005fec54	add	x0, sp, #0x110
00000000005fec58	add	x1, sp, #0xb8
00000000005fec5c	bl	__ZN5ccSetaSERKS_
00000000005fec60	add	x0, sp, #0xb8
00000000005fec64	bl	__ZN5ccSetD1Ev
00000000005fec68	add	x0, sp, #0x60
00000000005fec6c	bl	__ZN5ccSetD1Ev
00000000005fec70	add	x0, sp, #0x168
00000000005fec74	add	x1, sp, #0x110
00000000005fec78	bl	__ZN5ccSetpLERKS_
00000000005fec7c	ldr	w8, [sp, #0x160]
00000000005fec80	cmn	w8, #0x1
00000000005fec84	b.ne	0x5febfc
00000000005fec88	ldr	x8, [x23]
00000000005fec8c	ldr	x0, [x8, #0x118]
00000000005fec90	add	x8, sp, #0x60
00000000005fec94	add	x1, sp, #0x168
00000000005fec98	bl	__ZNK16ccMolOrMstSource8Alpha_ABERK5ccSet
00000000005fec9c	ldr	x8, [x23]
00000000005feca0	ldr	x0, [x8, #0x118]
00000000005feca4	ldr	x8, [x0]
00000000005feca8	ldr	x9, [x8, #0x68]
00000000005fecac	add	x8, sp, #0x8
00000000005fecb0	add	x1, sp, #0x168
00000000005fecb4	blr	x9
00000000005fecb8	add	x8, sp, #0xb8
00000000005fecbc	add	x0, sp, #0x60
00000000005fecc0	add	x1, sp, #0x8
00000000005fecc4	bl	__ZNK5ccSetmiERKS_
00000000005fecc8	add	x0, sp, #0x8
00000000005feccc	bl	__ZN5ccSetD1Ev
00000000005fecd0	add	x0, sp, #0x60
00000000005fecd4	bl	__ZN5ccSetD1Ev
00000000005fecd8	ldr	w21, [sp, #0x10c]
00000000005fecdc	tbz	w21, #0x1f, 0x5fecf0
00000000005fece0	add	x0, sp, #0xb8
00000000005fece4	bl	__ZNK5ccSet14CountTotalBitsEv
00000000005fece8	mov	x21, x0
00000000005fecec	str	w0, [sp, #0x10c]
00000000005fecf0	ldr	x0, [x24]
00000000005fecf4	ldr	x8, [x0]
00000000005fecf8	ldr	x8, [x8, #0x90]
00000000005fecfc	mov	x1, x20
00000000005fed00	blr	x8
00000000005fed04	mov	x22, x0
00000000005fed08	add	x0, sp, #0xb8
00000000005fed0c	bl	__ZN5ccSetD1Ev
00000000005fed10	add	x0, sp, #0x110
00000000005fed14	bl	__ZN5ccSetD1Ev
00000000005fed18	cmp	w21, w22
00000000005fed1c	b.le	0x5fedb4
00000000005fed20	b	0x5ff038
00000000005fed24	ldr	x0, [x24]
00000000005fed28	ldr	x8, [x0]
00000000005fed2c	ldr	x8, [x8, #0x58]
00000000005fed30	mov	x1, x20
00000000005fed34	blr	x8
00000000005fed38	mov	x1, x0
00000000005fed3c	add	x0, sp, #0x110
00000000005fed40	bl	__ZN5ccSetC1ERKS_
00000000005fed44	ldr	x0, [x24]
00000000005fed48	add	x8, sp, #0xb8
00000000005fed4c	add	x1, sp, #0x110
00000000005fed50	bl	__ZNK9AbasQuery10qToTa_FragERK5ccSet
00000000005fed54	add	x0, sp, #0xb8
00000000005fed58	mov	w1, #-0x1
00000000005fed5c	bl	__ZNK5ccSet7NextMemEi
00000000005fed60	mov	x21, x0
00000000005fed64	cmn	w21, #0x1
00000000005fed68	b.eq	0x5feda4
00000000005fed6c	ldr	x8, [x23]
00000000005fed70	ldr	x0, [x8, #0x118]
00000000005fed74	ldr	x8, [x0]
00000000005fed78	ldr	x8, [x8, #0x60]
00000000005fed7c	mov	x1, x21
00000000005fed80	blr	x8
00000000005fed84	mov	x1, x0
00000000005fed88	sub	x0, x29, #0x100
00000000005fed8c	bl	__ZN5ccSetpLERKS_
00000000005fed90	add	x0, sp, #0xb8
00000000005fed94	mov	x1, x21
00000000005fed98	bl	__ZNK5ccSet7NextMemEi
00000000005fed9c	mov	x21, x0
00000000005feda0	b	0x5fed64
00000000005feda4	add	x0, sp, #0xb8
00000000005feda8	bl	__ZN5ccSetD1Ev
00000000005fedac	add	x0, sp, #0x110
00000000005fedb0	bl	__ZN5ccSetD1Ev
00000000005fedb4	add	x0, sp, #0x168
00000000005fedb8	bl	__ZN5ccSetD1Ev
00000000005fedbc	ldr	x8, [x24]
00000000005fedc0	add	x0, x8, #0x5b8
00000000005fedc4	mov	x1, x20
00000000005fedc8	bl	__ZNK5ccSet7NextMemEi
00000000005fedcc	mov	x20, x0
00000000005fedd0	b	0x5febc8
00000000005fedd4	ldr	x8, [x24]
00000000005fedd8	ldr	w9, [x8, #0x9f8]
00000000005feddc	cmn	w9, #0x1
00000000005fede0	b.eq	0x5fefc0
00000000005fede4	ldr	w9, [x8, #0x8]
00000000005fede8	cmp	w9, #0x1
00000000005fedec	b.lt	0x5fefc0
00000000005fedf0	mov	x20, #0x0
00000000005fedf4	ldr	x0, [x8, #0x448]
00000000005fedf8	ldr	x8, [x0]
00000000005fedfc	ldr	x8, [x8, #0x198]
00000000005fee00	mov	x1, x20
00000000005fee04	blr	x8
00000000005fee08	ldr	w8, [x0, #0x14]
00000000005fee0c	cmp	w8, #0xe5
00000000005fee10	b.ne	0x5fefac
00000000005fee14	ldr	x8, [x24]
00000000005fee18	ldr	w11, [x8, #0xb88]
00000000005fee1c	cmp	w11, #0x1
00000000005fee20	b.lt	0x5fefac
00000000005fee24	mov	x9, #0x0
00000000005fee28	ldr	x10, [x8, #0xd20]
00000000005fee2c	lsl	x11, x11, #2
00000000005fee30	ldr	w12, [x10, x9]
00000000005fee34	cmp	x20, x12
00000000005fee38	b.eq	0x5fee4c
00000000005fee3c	add	x9, x9, #0x4
00000000005fee40	cmp	x11, x9
00000000005fee44	b.ne	0x5fee30
00000000005fee48	b	0x5fefac
00000000005fee4c	ldr	x8, [x8, #0xd38]
00000000005fee50	ldr	w1, [x8, x9]
00000000005fee54	cmn	w1, #0x1
00000000005fee58	b.eq	0x5fefac
00000000005fee5c	ldr	x8, [x23]
00000000005fee60	ldr	x0, [x8, #0x118]
00000000005fee64	ldr	x8, [x0]
00000000005fee68	ldr	x9, [x8, #0x70]
00000000005fee6c	add	x8, sp, #0x168
00000000005fee70	sub	x2, x29, #0xa8
00000000005fee74	blr	x9
00000000005fee78	ldr	x8, [x24]
00000000005fee7c	ldr	x0, [x8, #0x448]
00000000005fee80	mov	w1, #0x20
00000000005fee84	mov	w2, #0x10
00000000005fee88	mov	w3, #0x0
00000000005fee8c	mov	x4, #0x0
00000000005fee90	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
00000000005fee94	mov	x21, x0
00000000005fee98	ldr	x8, [x0, #0x38]
00000000005fee9c	mul	x9, x20, x25
00000000005feea0	ldr	w9, [x8, x9]
00000000005feea4	cmp	w9, #0x1
00000000005feea8	b.lt	0x5fef98
00000000005feeac	mov	x27, #0x0
00000000005feeb0	ldr	x9, [x24]
00000000005feeb4	ldr	w12, [x9, #0xb8c]
00000000005feeb8	cmp	w12, #0x1
00000000005feebc	b.lt	0x5fef58
00000000005feec0	mov	x10, #0x0
00000000005feec4	madd	x8, x20, x25, x8
00000000005feec8	ldr	x8, [x8, #0x30]
00000000005feecc	ldr	w8, [x8, x27, lsl #2]
00000000005feed0	ldr	x11, [x9, #0xd50]
00000000005feed4	lsl	x12, x12, #2
00000000005feed8	ldr	w13, [x11, x10]
00000000005feedc	cmp	w13, w8
00000000005feee0	b.eq	0x5feef4
00000000005feee4	add	x10, x10, #0x4
00000000005feee8	cmp	x12, x10
00000000005feeec	b.ne	0x5feed8
00000000005feef0	b	0x5fef58
; ... (truncated 560 instructions)
```

### `ABASI::VerifyComponentHit_RxnCentersAndTopology(bool, bool)`

- **符号原名**：`__ZN5ABASI40VerifyComponentHit_RxnCentersAndTopologyEbb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：384 行

```asm
00000000005fd020	sub	sp, sp, #0xa0
00000000005fd024	stp	x28, x27, [sp, #0x40]
00000000005fd028	stp	x26, x25, [sp, #0x50]
00000000005fd02c	stp	x24, x23, [sp, #0x60]
00000000005fd030	stp	x22, x21, [sp, #0x70]
00000000005fd034	stp	x20, x19, [sp, #0x80]
00000000005fd038	stp	x29, x30, [sp, #0x90]
00000000005fd03c	add	x29, sp, #0x90
00000000005fd040	mov	x20, x2
00000000005fd044	mov	x19, x1
00000000005fd048	mov	x21, x0
00000000005fd04c	tbnz	w1, #0x0, 0x5fd054
00000000005fd050	cbz	w20, 0x5fd5a4
00000000005fd054	ldr	x8, [x21, #0x38]
00000000005fd058	cbz	x8, 0x5fd5a4
00000000005fd05c	ldr	x9, [x21, #0x78]
00000000005fd060	ldr	x9, [x9, #0x448]
00000000005fd064	stp	xzr, x9, [sp, #0x20]
00000000005fd068	add	x9, sp, #0x10
00000000005fd06c	add	x28, x9, #0x8
00000000005fd070	stp	x28, xzr, [sp, #0x10]
00000000005fd074	ldr	w9, [x21, #0x70]
00000000005fd078	cmp	w9, #0x1
00000000005fd07c	stp	w20, w19, [sp]
00000000005fd080	b.lt	0x5fd0c0
00000000005fd084	mov	x19, #0x0
00000000005fd088	ldr	x8, [x21, #0x58]
00000000005fd08c	ldr	x8, [x8, x19, lsl #3]
00000000005fd090	ldr	x8, [x8, #0x448]
00000000005fd094	str	x8, [sp, #0x38]
00000000005fd098	add	x0, sp, #0x10
00000000005fd09c	add	x1, sp, #0x38
00000000005fd0a0	add	x2, sp, #0x38
00000000005fd0a4	bl	__ZNSt3__16__treeIPK10ccMoleculeNS_4lessIS3_EENS_9allocatorIS3_EEE25__emplace_unique_key_argsIS3_JS3_EEENS_4pairINS_15__tree_iteratorIS3_PNS_11__tree_nodeIS3_PvEElEEbEERKT_DpOT0_
00000000005fd0a8	add	x19, x19, #0x1
00000000005fd0ac	ldrsw	x8, [x21, #0x70]
00000000005fd0b0	cmp	x19, x8
00000000005fd0b4	b.lt	0x5fd088
00000000005fd0b8	ldr	x8, [x21, #0x38]
00000000005fd0bc	ldr	w19, [sp, #0x4]
00000000005fd0c0	ldp	x22, x8, [x8]
00000000005fd0c4	cmp	x22, x8
00000000005fd0c8	b.eq	0x5fd598
00000000005fd0cc	mov	w8, #0x0
00000000005fd0d0	mov	w20, #0x0
00000000005fd0d4	add	x23, x21, #0x40
00000000005fd0d8	eor	w24, w19, #0x1
00000000005fd0dc	adrp	x26, 935 ; 0x9a4000
00000000005fd0e0	ldr	x26, [x26, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000005fd0e4	str	x23, [sp, #0x8]
00000000005fd0e8	ldr	x9, [x22]
00000000005fd0ec	ldr	x11, [sp, #0x28]
00000000005fd0f0	ldr	x10, [sp, #0x18]
00000000005fd0f4	cmp	x9, x11
00000000005fd0f8	b.eq	0x5fd174
00000000005fd0fc	ldr	x12, [x22, #0xd0]
00000000005fd100	cmp	x12, x11
00000000005fd104	ccmp	x10, #0x0, #0x4, eq
00000000005fd108	b.eq	0x5fd154
00000000005fd10c	mov	x16, x28
00000000005fd110	mov	x17, x10
00000000005fd114	mov	x13, x17
00000000005fd118	mov	x14, x16
00000000005fd11c	ldr	x15, [x17, #0x20]
00000000005fd120	add	x16, x17, #0x8
00000000005fd124	cmp	x15, x9
00000000005fd128	csel	x17, x16, x17, lo
00000000005fd12c	csel	x16, x14, x13, lo
00000000005fd130	ldr	x17, [x17]
00000000005fd134	cbnz	x17, 0x5fd114
00000000005fd138	cmp	x16, x28
00000000005fd13c	b.eq	0x5fd154
00000000005fd140	cmp	x15, x9
00000000005fd144	csel	x13, x14, x13, lo
00000000005fd148	ldr	x13, [x13, #0x20]
00000000005fd14c	cmp	x9, x13
00000000005fd150	b.hs	0x5fd1c4
00000000005fd154	orr	w13, w24, w20
00000000005fd158	tbnz	w13, #0x0, 0x5fd578
00000000005fd15c	cmp	x9, x11
00000000005fd160	b.eq	0x5fd240
00000000005fd164	cmp	x12, x11
00000000005fd168	b.eq	0x5fd2dc
00000000005fd16c	mov	w20, #0x0
00000000005fd170	b	0x5fd578
00000000005fd174	cbz	x10, 0x5fd234
00000000005fd178	ldr	x12, [x22, #0xd0]
00000000005fd17c	mov	x16, x28
00000000005fd180	mov	x17, x10
00000000005fd184	mov	x13, x17
00000000005fd188	mov	x14, x16
00000000005fd18c	ldr	x15, [x17, #0x20]
00000000005fd190	add	x16, x17, #0x8
00000000005fd194	cmp	x15, x12
00000000005fd198	csel	x17, x16, x17, lo
00000000005fd19c	csel	x16, x14, x13, lo
00000000005fd1a0	ldr	x17, [x17]
00000000005fd1a4	cbnz	x17, 0x5fd184
00000000005fd1a8	cmp	x16, x28
00000000005fd1ac	b.eq	0x5fd0fc
00000000005fd1b0	cmp	x15, x12
00000000005fd1b4	csel	x13, x14, x13, lo
00000000005fd1b8	ldr	x13, [x13, #0x20]
00000000005fd1bc	cmp	x12, x13
00000000005fd1c0	b.lo	0x5fd0fc
00000000005fd1c4	str	x22, [sp, #0x38]
00000000005fd1c8	add	x3, sp, #0x38
00000000005fd1cc	add	x4, sp, #0x30
00000000005fd1d0	mov	x0, x23
00000000005fd1d4	mov	x1, x22
00000000005fd1d8	mov	x2, x26
00000000005fd1dc	bl	__ZNSt3__16__treeINS_12__value_typeIPK10ccMoleculeP9AbasQueryEENS_19__map_value_compareIS4_S7_NS_4lessIS4_EELb1EEENS_9allocatorIS7_EEE25__emplace_unique_key_argsIS4_JRKNS_21piecewise_construct_tENS_5tupleIJRKS4_EEENSJ_IJEEEEEENS_4pairINS_15__tree_iteratorIS7_PNS_11__tree_nodeIS7_PvEElEEbEERKT_DpOT0_
00000000005fd1e0	ldr	x25, [x0, #0x28]
00000000005fd1e4	add	x1, x22, #0xd0
00000000005fd1e8	str	x1, [sp, #0x38]
00000000005fd1ec	add	x3, sp, #0x38
00000000005fd1f0	add	x4, sp, #0x30
00000000005fd1f4	mov	x0, x23
00000000005fd1f8	mov	x2, x26
00000000005fd1fc	bl	__ZNSt3__16__treeINS_12__value_typeIPK10ccMoleculeP9AbasQueryEENS_19__map_value_compareIS4_S7_NS_4lessIS4_EELb1EEENS_9allocatorIS7_EEE25__emplace_unique_key_argsIS4_JRKNS_21piecewise_construct_tENS_5tupleIJRKS4_EEENSJ_IJEEEEEENS_4pairINS_15__tree_iteratorIS7_PNS_11__tree_nodeIS7_PvEElEEbEERKT_DpOT0_
00000000005fd200	ldr	x26, [x0, #0x28]
00000000005fd204	ldr	w8, [x25, #0xb88]
00000000005fd208	cmp	w8, #0x1
00000000005fd20c	b.lt	0x5fd374
00000000005fd210	ldr	x8, [x25, #0xd38]
00000000005fd214	ldr	w1, [x8]
00000000005fd218	ldr	x8, [x25, #0xf58]
00000000005fd21c	ldr	x0, [x8, #0x118]
00000000005fd220	ldr	x8, [x0]
00000000005fd224	ldr	x8, [x8, #0x1b0]
00000000005fd228	blr	x8
00000000005fd22c	mov	x27, x0
00000000005fd230	b	0x5fd378
00000000005fd234	orr	w9, w24, w20
00000000005fd238	tbz	w9, #0x0, 0x5fd28c
00000000005fd23c	b	0x5fd578
00000000005fd240	cbz	x10, 0x5fd28c
00000000005fd244	mov	x16, x28
00000000005fd248	mov	x17, x10
00000000005fd24c	mov	x13, x17
00000000005fd250	mov	x14, x16
00000000005fd254	ldr	x15, [x17, #0x20]
00000000005fd258	add	x16, x17, #0x8
00000000005fd25c	cmp	x15, x12
00000000005fd260	csel	x17, x16, x17, lo
00000000005fd264	csel	x16, x14, x13, lo
00000000005fd268	ldr	x17, [x17]
00000000005fd26c	cbnz	x17, 0x5fd24c
00000000005fd270	cmp	x16, x28
00000000005fd274	b.eq	0x5fd28c
00000000005fd278	cmp	x15, x12
00000000005fd27c	csel	x13, x14, x13, lo
00000000005fd280	ldr	x13, [x13, #0x20]
00000000005fd284	cmp	x12, x13
00000000005fd288	b.hs	0x5fd164
00000000005fd28c	add	x8, sp, #0x28
00000000005fd290	str	x8, [sp, #0x38]
00000000005fd294	add	x1, sp, #0x28
00000000005fd298	add	x3, sp, #0x38
00000000005fd29c	add	x4, sp, #0x30
00000000005fd2a0	mov	x0, x23
00000000005fd2a4	mov	x2, x26
00000000005fd2a8	bl	__ZNSt3__16__treeINS_12__value_typeIPK10ccMoleculeP9AbasQueryEENS_19__map_value_compareIS4_S7_NS_4lessIS4_EELb1EEENS_9allocatorIS7_EEE25__emplace_unique_key_argsIS4_JRKNS_21piecewise_construct_tENS_5tupleIJRKS4_EEENSJ_IJEEEEEENS_4pairINS_15__tree_iteratorIS7_PNS_11__tree_nodeIS7_PvEElEEbEERKT_DpOT0_
00000000005fd2ac	ldr	x25, [x0, #0x28]
00000000005fd2b0	ldr	w8, [x25, #0xb88]
00000000005fd2b4	cmp	w8, #0x1
00000000005fd2b8	b.lt	0x5fd464
00000000005fd2bc	ldr	x8, [x25, #0xd38]
00000000005fd2c0	ldr	w1, [x8]
00000000005fd2c4	ldr	x8, [x25, #0xf58]
00000000005fd2c8	ldr	x0, [x8, #0x118]
00000000005fd2cc	ldr	x8, [x0]
00000000005fd2d0	ldr	x8, [x8, #0x1b0]
00000000005fd2d4	blr	x8
00000000005fd2d8	b	0x5fd468
00000000005fd2dc	cbz	x10, 0x5fd324
00000000005fd2e0	mov	x14, x28
00000000005fd2e4	mov	x11, x10
00000000005fd2e8	mov	x12, x14
00000000005fd2ec	ldr	x13, [x10, #0x20]
00000000005fd2f0	add	x10, x10, #0x8
00000000005fd2f4	cmp	x13, x9
00000000005fd2f8	csel	x10, x10, x11, lo
00000000005fd2fc	csel	x14, x14, x11, lo
00000000005fd300	ldr	x10, [x10]
00000000005fd304	cbnz	x10, 0x5fd2e4
00000000005fd308	cmp	x14, x28
00000000005fd30c	b.eq	0x5fd324
00000000005fd310	cmp	x13, x9
00000000005fd314	csel	x10, x12, x11, lo
00000000005fd318	ldr	x10, [x10, #0x20]
00000000005fd31c	cmp	x9, x10
00000000005fd320	b.hs	0x5fd16c
00000000005fd324	add	x8, sp, #0x28
00000000005fd328	str	x8, [sp, #0x38]
00000000005fd32c	add	x1, sp, #0x28
00000000005fd330	add	x3, sp, #0x38
00000000005fd334	add	x4, sp, #0x30
00000000005fd338	mov	x0, x23
00000000005fd33c	mov	x2, x26
00000000005fd340	bl	__ZNSt3__16__treeINS_12__value_typeIPK10ccMoleculeP9AbasQueryEENS_19__map_value_compareIS4_S7_NS_4lessIS4_EELb1EEENS_9allocatorIS7_EEE25__emplace_unique_key_argsIS4_JRKNS_21piecewise_construct_tENS_5tupleIJRKS4_EEENSJ_IJEEEEEENS_4pairINS_15__tree_iteratorIS7_PNS_11__tree_nodeIS7_PvEElEEbEERKT_DpOT0_
00000000005fd344	ldr	x25, [x0, #0x28]
00000000005fd348	ldr	w8, [x25, #0xb88]
00000000005fd34c	cmp	w8, #0x1
00000000005fd350	b.lt	0x5fd4e8
00000000005fd354	ldr	x8, [x25, #0xd38]
00000000005fd358	ldr	w1, [x8]
00000000005fd35c	ldr	x8, [x25, #0xf58]
00000000005fd360	ldr	x0, [x8, #0x118]
00000000005fd364	ldr	x8, [x0]
00000000005fd368	ldr	x8, [x8, #0x1b0]
00000000005fd36c	blr	x8
00000000005fd370	b	0x5fd4ec
00000000005fd374	mov	w27, #-0x1
00000000005fd378	ldr	w8, [x26, #0xb88]
00000000005fd37c	cmp	w8, #0x1
00000000005fd380	b.lt	0x5fd3a4
00000000005fd384	ldr	x8, [x26, #0xd38]
00000000005fd388	ldr	w1, [x8]
00000000005fd38c	ldr	x8, [x26, #0xf58]
00000000005fd390	ldr	x0, [x8, #0x118]
00000000005fd394	ldr	x8, [x0]
00000000005fd398	ldr	x8, [x8, #0x1b0]
00000000005fd39c	blr	x8
00000000005fd3a0	b	0x5fd3a8
00000000005fd3a4	mov	w0, #-0x1
00000000005fd3a8	ldr	x8, [x21, #0x80]
00000000005fd3ac	ldr	x8, [x8, #0x118]
00000000005fd3b0	ldp	x23, x8, [x8, #0x170]
00000000005fd3b4	cmp	x23, x8
00000000005fd3b8	b.eq	0x5fd3f8
00000000005fd3bc	add	w9, w27, #0x1
00000000005fd3c0	add	w10, w0, #0x1
00000000005fd3c4	ldrb	w11, [x22, #0x1a0]
00000000005fd3c8	ldr	w12, [x23]
00000000005fd3cc	cmp	w12, w9
00000000005fd3d0	b.ne	0x5fd3ec
00000000005fd3d4	ldr	w12, [x23, #0x4]
00000000005fd3d8	cmp	w12, w10
00000000005fd3dc	b.ne	0x5fd3ec
00000000005fd3e0	ldrb	w12, [x23, #0xd0]
00000000005fd3e4	cmp	w12, w11
00000000005fd3e8	b.eq	0x5fd404
00000000005fd3ec	add	x23, x23, #0xd8
00000000005fd3f0	cmp	x23, x8
00000000005fd3f4	b.ne	0x5fd3c8
00000000005fd3f8	ldr	w8, [sp]
00000000005fd3fc	tbnz	w8, #0x0, 0x5fd5c8
00000000005fd400	mov	x23, #0x0
00000000005fd404	cbz	w19, 0x5fd4e0
; ... (truncated 134 instructions)
```

### `ABASI::GenerateHitMap()`

- **符号原名**：`__ZN5ABASI14GenerateHitMapEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：336 行

```asm
00000000005f86f8	sub	sp, sp, #0x1f0
00000000005f86fc	stp	x28, x27, [sp, #0x190]
00000000005f8700	stp	x26, x25, [sp, #0x1a0]
00000000005f8704	stp	x24, x23, [sp, #0x1b0]
00000000005f8708	stp	x22, x21, [sp, #0x1c0]
00000000005f870c	stp	x20, x19, [sp, #0x1d0]
00000000005f8710	stp	x29, x30, [sp, #0x1e0]
00000000005f8714	add	x29, sp, #0x1e0
00000000005f8718	mov	x19, x0
00000000005f871c	mov	x20, x0
00000000005f8720	ldp	x21, x0, [x20, #0x8]!
00000000005f8724	cmp	x0, x21
00000000005f8728	b.eq	0x5f8738
00000000005f872c	sub	x0, x0, #0x178
00000000005f8730	bl	__ZN10AbasHitMapD2Ev
00000000005f8734	b	0x5f8724
00000000005f8738	str	x21, [x19, #0x10]
00000000005f873c	ldp	x9, x8, [x19, #0x58]
00000000005f8740	sub	x8, x8, x9
00000000005f8744	asr	x1, x8, #3
00000000005f8748	mov	x0, x20
00000000005f874c	bl	__ZNSt3__16vectorI10AbasHitMapNS_9allocatorIS1_EEE6resizeEm
00000000005f8750	ldp	x21, x8, [x19, #0x58]
00000000005f8754	cmp	x21, x8
00000000005f8758	b.eq	0x5f8b9c
00000000005f875c	ldr	x28, [x19, #0x8]
00000000005f8760	mov	w23, #0x58
00000000005f8764	ldr	x0, [x21]
00000000005f8768	ldr	x8, [x0, #0x448]
00000000005f876c	str	x8, [sp]
00000000005f8770	add	x20, x28, #0x30
00000000005f8774	mov	x1, x28
00000000005f8778	bl	__ZNK9AbasQuery18Get_Q_To_T_AtomMapERN10AbasHitMap3MapE
00000000005f877c	ldr	x0, [x21]
00000000005f8780	str	x20, [sp, #0x20]
00000000005f8784	mov	x1, x20
00000000005f8788	bl	__ZNK9AbasQuery18Get_Q_To_T_BondMapERN10AbasHitMap3MapE
00000000005f878c	sub	x0, x29, #0xb0
00000000005f8790	mov	w1, #-0x1
00000000005f8794	bl	__ZN5ccSetC1Ei
00000000005f8798	ldr	x8, [x21]
00000000005f879c	add	x0, x8, #0x4b0
00000000005f87a0	mov	w1, #-0x1
00000000005f87a4	bl	__ZNK5ccSet7NextMemEi
00000000005f87a8	mov	x27, x0
00000000005f87ac	cmn	w27, #0x1
00000000005f87b0	b.eq	0x5f8924
00000000005f87b4	ldr	x0, [x21]
00000000005f87b8	ldr	x8, [x0]
00000000005f87bc	ldr	x8, [x8, #0x58]
00000000005f87c0	mov	x1, x27
00000000005f87c4	blr	x8
00000000005f87c8	mov	x1, x0
00000000005f87cc	add	x0, sp, #0xd8
00000000005f87d0	bl	__ZN5ccSetC1ERKS_
00000000005f87d4	ldr	w0, [sp, #0x12c]
00000000005f87d8	tbz	w0, #0x1f, 0x5f87e8
00000000005f87dc	add	x0, sp, #0xd8
00000000005f87e0	bl	__ZNK5ccSet14CountTotalBitsEv
00000000005f87e4	str	w0, [sp, #0x12c]
00000000005f87e8	cmp	w0, #0x1
00000000005f87ec	b.ne	0x5f8904
00000000005f87f0	add	x0, sp, #0xd8
00000000005f87f4	mov	w1, #-0x1
00000000005f87f8	bl	__ZNK5ccSet7NextMemEi
00000000005f87fc	ldr	x8, [x21]
00000000005f8800	ldr	w11, [x8, #0xb90]
00000000005f8804	cmp	w11, #0x1
00000000005f8808	b.lt	0x5f8904
00000000005f880c	mov	x24, x0
00000000005f8810	mov	x9, #0x0
00000000005f8814	ldr	x10, [x8, #0xd20]
00000000005f8818	lsl	x11, x11, #2
00000000005f881c	ldr	w12, [x10, x9]
00000000005f8820	cmp	w12, w24
00000000005f8824	b.eq	0x5f8838
00000000005f8828	add	x9, x9, #0x4
00000000005f882c	cmp	x11, x9
00000000005f8830	b.ne	0x5f881c
00000000005f8834	b	0x5f8904
00000000005f8838	ldr	x8, [x8, #0xd38]
00000000005f883c	ldr	w25, [x8, x9]
00000000005f8840	cmn	w25, #0x1
00000000005f8844	b.eq	0x5f8904
00000000005f8848	ldr	x8, [x19, #0x80]
00000000005f884c	ldr	x0, [x8, #0x118]
00000000005f8850	ldr	x8, [x0]
00000000005f8854	ldr	x8, [x8, #0x58]
00000000005f8858	mov	x1, x25
00000000005f885c	blr	x8
00000000005f8860	ldr	x8, [x19, #0x80]
00000000005f8864	ldr	x8, [x8, #0x118]
00000000005f8868	add	x1, x8, #0x188
00000000005f886c	add	x8, sp, #0x80
00000000005f8870	bl	__ZNK5ccSetanERKS_
00000000005f8874	add	x8, sp, #0x28
00000000005f8878	add	x0, sp, #0x80
00000000005f887c	sub	x1, x29, #0xb0
00000000005f8880	bl	__ZNK5ccSetmiERKS_
00000000005f8884	add	x0, sp, #0x28
00000000005f8888	mov	w1, #-0x1
00000000005f888c	bl	__ZNK5ccSet7NextMemEi
00000000005f8890	mov	x26, x0
00000000005f8894	add	x0, sp, #0x28
00000000005f8898	bl	__ZN5ccSetD1Ev
00000000005f889c	cmn	w26, #0x1
00000000005f88a0	b.eq	0x5f88fc
00000000005f88a4	sub	x0, x29, #0xb0
00000000005f88a8	mov	x1, x26
00000000005f88ac	mov	w2, #0x1
00000000005f88b0	bl	__ZN5ccSet6SetMemEib
00000000005f88b4	ldr	x0, [x21]
00000000005f88b8	ldr	x8, [x0]
00000000005f88bc	ldr	x8, [x8, #0x8]
00000000005f88c0	mov	x1, x27
00000000005f88c4	mov	x2, x24
00000000005f88c8	blr	x8
00000000005f88cc	mov	x24, x0
00000000005f88d0	ldr	x8, [x19, #0x80]
00000000005f88d4	ldr	x0, [x8, #0x118]
00000000005f88d8	ldr	x8, [x0]
00000000005f88dc	ldr	x8, [x8, #0x8]
00000000005f88e0	mov	x1, x26
00000000005f88e4	mov	x2, x25
00000000005f88e8	blr	x8
00000000005f88ec	ldr	x8, [x28]
00000000005f88f0	str	w26, [x8, w27, sxtw #2]
00000000005f88f4	ldr	x8, [x28, #0x30]
00000000005f88f8	str	w0, [x8, w24, sxtw #2]
00000000005f88fc	add	x0, sp, #0x80
00000000005f8900	bl	__ZN5ccSetD1Ev
00000000005f8904	add	x0, sp, #0xd8
00000000005f8908	bl	__ZN5ccSetD1Ev
00000000005f890c	ldr	x8, [x21]
00000000005f8910	add	x0, x8, #0x4b0
00000000005f8914	mov	x1, x27
00000000005f8918	bl	__ZNK5ccSet7NextMemEi
00000000005f891c	mov	x27, x0
00000000005f8920	b	0x5f87ac
00000000005f8924	ldr	x8, [x19, #0x80]
00000000005f8928	ldr	x8, [x8, #0x118]
00000000005f892c	ldr	d0, [x8, #0x8]
00000000005f8930	str	d0, [x28, #0x170]
00000000005f8934	mov	x0, x28
00000000005f8938	bl	__ZN10AbasHitMap7UncacheEv
00000000005f893c	ldr	x8, [x21]
00000000005f8940	add	x0, x8, #0x5b8
00000000005f8944	mov	w1, #-0x1
00000000005f8948	bl	__ZNK5ccSet7NextMemEi
00000000005f894c	mov	x24, x0
00000000005f8950	mov	w26, #0x38
00000000005f8954	str	x28, [sp, #0x10]
00000000005f8958	cmn	w24, #0x1
00000000005f895c	b.eq	0x5f8b80
00000000005f8960	ldr	x8, [x21]
00000000005f8964	ldr	x9, [x8, #0xdc8]
00000000005f8968	smaddl	x2, w24, w23, x9
00000000005f896c	ldr	x8, [x8, #0xde0]
00000000005f8970	smaddl	x3, w24, w23, x8
00000000005f8974	mov	x0, x28
00000000005f8978	mov	x1, x24
00000000005f897c	bl	__ZN10AbasHitMap7AddLumpEiRK5ccSetS2_
00000000005f8980	sxtw	x20, w24
00000000005f8984	ldr	x8, [x21]
00000000005f8988	ldr	x8, [x8, #0xdc8]
00000000005f898c	smaddl	x22, w20, w23, x8
00000000005f8990	ldr	w0, [x22, #0x54]!
00000000005f8994	tbz	w0, #0x1f, 0x5f89a4
00000000005f8998	smaddl	x0, w20, w23, x8
00000000005f899c	bl	__ZNK5ccSet14CountTotalBitsEv
00000000005f89a0	str	w0, [x22]
00000000005f89a4	cmp	w0, #0x1
00000000005f89a8	b.ne	0x5f89c8
00000000005f89ac	ldr	x8, [x21]
00000000005f89b0	ldr	x8, [x8, #0xdc8]
00000000005f89b4	smaddl	x0, w20, w23, x8
00000000005f89b8	mov	w1, #-0x1
00000000005f89bc	bl	__ZNK5ccSet7NextMemEi
00000000005f89c0	ldr	x8, [x28]
00000000005f89c4	str	w0, [x8, x20, lsl #2]
00000000005f89c8	ldr	x8, [x19, #0x80]
00000000005f89cc	ldr	x8, [x8, #0x118]
00000000005f89d0	ldr	w1, [x8, #0xc]
00000000005f89d4	add	x0, sp, #0xd8
00000000005f89d8	bl	__ZN5ccSetC1Ei
00000000005f89dc	ldr	x0, [sp]
00000000005f89e0	mov	w1, #0x20
00000000005f89e4	mov	w2, #0x10
00000000005f89e8	mov	w3, #0x0
00000000005f89ec	mov	x4, #0x0
00000000005f89f0	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
00000000005f89f4	str	x24, [sp, #0x8]
00000000005f89f8	str	x0, [sp, #0x18]
00000000005f89fc	ldr	x8, [x0, #0x38]
00000000005f8a00	smull	x9, w20, w26
00000000005f8a04	ldr	w9, [x8, x9]
00000000005f8a08	cmp	w9, #0x1
00000000005f8a0c	b.lt	0x5f8b60
00000000005f8a10	mov	x24, #0x0
00000000005f8a14	smaddl	x9, w20, w26, x8
00000000005f8a18	ldr	x9, [x9, #0x28]
00000000005f8a1c	ldrsw	x9, [x9, x24, lsl #2]
00000000005f8a20	cmn	w9, #0x1
00000000005f8a24	b.eq	0x5f8b4c
00000000005f8a28	smaddl	x10, w20, w26, x8
00000000005f8a2c	ldr	x10, [x10, #0x30]
00000000005f8a30	ldrsw	x22, [x10, x24, lsl #2]
00000000005f8a34	ldr	x10, [x28]
00000000005f8a38	ldr	w25, [x10, x9, lsl #2]
00000000005f8a3c	ldr	x9, [x28, #0x30]
00000000005f8a40	ldr	w9, [x9, x22, lsl #2]
00000000005f8a44	cmn	w9, #0x1
00000000005f8a48	ccmn	w25, #0x1, #0x4, eq
00000000005f8a4c	b.eq	0x5f8b4c
00000000005f8a50	ldr	x8, [x19, #0x80]
00000000005f8a54	ldr	x0, [x8, #0x118]
00000000005f8a58	ldr	x8, [x0]
00000000005f8a5c	ldr	x8, [x8, #0x60]
00000000005f8a60	mov	x1, x25
00000000005f8a64	blr	x8
00000000005f8a68	mov	x26, x0
00000000005f8a6c	ldr	x8, [x19, #0x80]
00000000005f8a70	ldr	x0, [x8, #0x118]
00000000005f8a74	ldr	x8, [x0]
00000000005f8a78	ldr	x8, [x8, #0x60]
00000000005f8a7c	mov	x1, x25
00000000005f8a80	blr	x8
00000000005f8a84	mov	x0, x26
00000000005f8a88	mov	w1, #-0x1
00000000005f8a8c	bl	__ZNK5ccSet7NextMemEi
00000000005f8a90	mov	x26, x0
00000000005f8a94	cmn	w26, #0x1
00000000005f8a98	b.eq	0x5f8b40
00000000005f8a9c	ldr	x8, [x19, #0x80]
00000000005f8aa0	ldr	x27, [x8, #0x118]
00000000005f8aa4	ldr	x8, [x27]
00000000005f8aa8	ldr	x8, [x8, #0x40]
00000000005f8aac	mov	x0, x27
00000000005f8ab0	mov	x1, x26
00000000005f8ab4	blr	x8
00000000005f8ab8	mov	x28, x0
00000000005f8abc	ldr	x8, [x27]
00000000005f8ac0	ldr	x8, [x8, #0x48]
00000000005f8ac4	mov	x0, x27
00000000005f8ac8	mov	x1, x26
00000000005f8acc	blr	x8
00000000005f8ad0	sub	w8, w28, w25
00000000005f8ad4	add	w1, w8, w0
00000000005f8ad8	ldr	x8, [x21]
00000000005f8adc	ldr	x8, [x8, #0xdc8]
; ... (truncated 86 instructions)
```

### `ABASI::RestrictTargetDomain(ccSet&)`

- **符号原名**：`__ZN5ABASI20RestrictTargetDomainER5ccSet`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：335 行

```asm
00000000005f9504	sub	sp, sp, #0x100
00000000005f9508	stp	x24, x23, [sp, #0xc0]
00000000005f950c	stp	x22, x21, [sp, #0xd0]
00000000005f9510	stp	x20, x19, [sp, #0xe0]
00000000005f9514	stp	x29, x30, [sp, #0xf0]
00000000005f9518	add	x29, sp, #0xf0
00000000005f951c	mov	x19, x1
00000000005f9520	mov	x20, x0
00000000005f9524	ldr	x8, [x0, #0x78]
00000000005f9528	ldr	w10, [x8, #0xb88]
00000000005f952c	subs	w9, w10, #0x1
00000000005f9530	b.lt	0x5f9698
00000000005f9534	ldr	w11, [x8, #0xa58]
00000000005f9538	cmp	w10, w11
00000000005f953c	b.ne	0x5f95f8
00000000005f9540	ldrb	w9, [x20, #0x145]
00000000005f9544	cbnz	w9, 0x5f9698
00000000005f9548	ldr	x9, [x20, #0x178]
00000000005f954c	cbz	x9, 0x5f968c
00000000005f9550	add	x1, x8, #0xb10
00000000005f9554	add	x0, sp, #0x58
00000000005f9558	bl	__ZN5ccSetC1ERKS_
00000000005f955c	ldr	w8, [sp, #0xa8]
00000000005f9560	cmn	w8, #0x1
00000000005f9564	b.eq	0x5f95ec
00000000005f9568	add	x21, x20, #0x168
00000000005f956c	mov	x23, sp
00000000005f9570	adrp	x22, 939 ; 0x9a4000
00000000005f9574	ldr	x22, [x22, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000005f9578	add	x0, sp, #0x58
00000000005f957c	mov	w1, #-0x1
00000000005f9580	bl	__ZNK5ccSet7NextMemEi
00000000005f9584	mov	x1, x0
00000000005f9588	ldr	x8, [x20, #0x80]
00000000005f958c	ldr	x0, [x8, #0x118]
00000000005f9590	mov	x8, sp
00000000005f9594	bl	__ZNK16ccMolOrMstSource19GetAtomsInAtomsFragEi
00000000005f9598	stur	x23, [x29, #-0x38]
00000000005f959c	mov	x1, sp
00000000005f95a0	sub	x3, x29, #0x38
00000000005f95a4	sub	x4, x29, #0x40
00000000005f95a8	mov	x0, x21
00000000005f95ac	mov	x2, x22
00000000005f95b0	bl	__ZNSt3__16__treeINS_12__value_typeI5ccSetdEENS_19__map_value_compareIS2_S3_NS_4lessIS2_EELb1EEENS_9allocatorIS3_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSF_IJEEEEEENS_4pairINS_15__tree_iteratorIS3_PNS_11__tree_nodeIS3_PvEElEEbEERKT_DpOT0_
00000000005f95b4	ldr	d0, [x0, #0x78]
00000000005f95b8	fcmp	d0, #0.0
00000000005f95bc	b.ne	0x5f95cc
00000000005f95c0	mov	x1, sp
00000000005f95c4	mov	x0, x19
00000000005f95c8	bl	__ZN5ccSetmIERKS_
00000000005f95cc	add	x0, sp, #0x58
00000000005f95d0	mov	x1, sp
00000000005f95d4	bl	__ZN5ccSetmIERKS_
00000000005f95d8	mov	x0, sp
00000000005f95dc	bl	__ZN5ccSetD1Ev
00000000005f95e0	ldr	w8, [sp, #0xa8]
00000000005f95e4	cmn	w8, #0x1
00000000005f95e8	b.ne	0x5f9578
00000000005f95ec	add	x0, sp, #0x58
00000000005f95f0	bl	__ZN5ccSetD1Ev
00000000005f95f4	b	0x5f9698
00000000005f95f8	ldr	w10, [x8, #0xca0]
00000000005f95fc	cmn	w10, #0x1
00000000005f9600	b.ne	0x5f9638
00000000005f9604	ldr	x8, [x8, #0xd38]
00000000005f9608	ldr	w1, [x8, w9, uxtw #2]
00000000005f960c	ldr	x8, [x20, #0x80]
00000000005f9610	ldr	x0, [x8, #0x118]
00000000005f9614	add	x8, sp, #0x58
00000000005f9618	bl	__ZNK16ccMolOrMstSource19GetAtomsInAtomsFragEi
00000000005f961c	ldr	x8, [x20, #0x78]
00000000005f9620	add	x0, x8, #0xc50
00000000005f9624	add	x1, sp, #0x58
00000000005f9628	bl	__ZN5ccSetaSERKS_
00000000005f962c	add	x0, sp, #0x58
00000000005f9630	bl	__ZN5ccSetD1Ev
00000000005f9634	ldr	x8, [x20, #0x78]
00000000005f9638	add	x1, x8, #0xc50
00000000005f963c	mov	x0, x19
00000000005f9640	bl	__ZN5ccSetaNERKS_
00000000005f9644	ldrb	w9, [x20, #0x145]
00000000005f9648	ldr	x8, [x20, #0x78]
00000000005f964c	cbz	w9, 0x5f968c
00000000005f9650	ldrsw	x21, [x8, #0xa58]
00000000005f9654	ldr	w9, [x8, #0xb88]
00000000005f9658	cmp	w21, w9
00000000005f965c	b.ge	0x5f9698
00000000005f9660	ldr	x8, [x8, #0xd38]
00000000005f9664	ldr	w1, [x8, x21, lsl #2]
00000000005f9668	mov	x0, x19
00000000005f966c	mov	w2, #0x0
00000000005f9670	bl	__ZN5ccSet6SetMemEib
00000000005f9674	add	x21, x21, #0x1
00000000005f9678	ldr	x8, [x20, #0x78]
00000000005f967c	ldrsw	x9, [x8, #0xb88]
00000000005f9680	cmp	x21, x9
00000000005f9684	b.lt	0x5f9660
00000000005f9688	b	0x5f9698
00000000005f968c	add	x1, x8, #0xb10
00000000005f9690	mov	x0, x19
00000000005f9694	bl	__ZN5ccSetmIERKS_
00000000005f9698	ldrb	w8, [x20, #0x1f1]
00000000005f969c	cbz	w8, 0x5f9700
00000000005f96a0	ldr	x0, [x20, #0x78]
00000000005f96a4	ldr	w8, [x0, #0xb88]
00000000005f96a8	cbnz	w8, 0x5f9700
00000000005f96ac	ldr	w8, [x20, #0x70]
00000000005f96b0	cbnz	w8, 0x5f9700
00000000005f96b4	ldr	x8, [x0]
00000000005f96b8	ldr	x8, [x8, #0x1a0]
00000000005f96bc	blr	x8
00000000005f96c0	cbz	w0, 0x5f96e0
00000000005f96c4	ldr	x8, [x20, #0x80]
00000000005f96c8	ldr	x0, [x8, #0x118]
00000000005f96cc	ldr	x8, [x0]
00000000005f96d0	ldr	x8, [x8, #0x198]
00000000005f96d4	blr	x8
00000000005f96d8	cmp	w0, #0x1
00000000005f96dc	b.ne	0x5f9700
00000000005f96e0	ldr	x8, [x20, #0x80]
00000000005f96e4	ldr	x0, [x8, #0x118]
00000000005f96e8	ldr	x8, [x0]
00000000005f96ec	ldr	x8, [x8, #0x188]
00000000005f96f0	blr	x8
00000000005f96f4	mov	x1, x0
00000000005f96f8	mov	x0, x19
00000000005f96fc	bl	__ZN5ccSetmIERKS_
00000000005f9700	ldr	x8, [x20, #0x78]
00000000005f9704	ldr	w8, [x8, #0xb88]
00000000005f9708	cbnz	w8, 0x5f9784
00000000005f970c	ldrb	w8, [x20, #0x1b8]
00000000005f9710	tbz	w8, #0x0, 0x5f9784
00000000005f9714	ldr	x8, [x20, #0x80]
00000000005f9718	ldr	x0, [x8, #0x118]
00000000005f971c	ldr	x8, [x0]
00000000005f9720	ldr	x8, [x8, #0x190]
00000000005f9724	blr	x8
00000000005f9728	cbz	w0, 0x5f9784
00000000005f972c	ldr	x8, [x20, #0x78]
00000000005f9730	ldrb	w9, [x8, #0xe7d]
00000000005f9734	cbz	w9, 0x5f975c
00000000005f9738	ldr	x8, [x20, #0x80]
00000000005f973c	ldr	x0, [x8, #0x118]
00000000005f9740	ldr	x8, [x0]
00000000005f9744	ldr	x8, [x8, #0x228]
00000000005f9748	blr	x8
00000000005f974c	ldr	w8, [x0, #0x50]
00000000005f9750	cmn	w8, #0x1
00000000005f9754	b.eq	0x5f99fc
00000000005f9758	ldr	x8, [x20, #0x78]
00000000005f975c	ldrb	w8, [x8, #0xe7e]
00000000005f9760	cbz	w8, 0x5f9784
00000000005f9764	ldr	x8, [x20, #0x80]
00000000005f9768	ldr	x0, [x8, #0x118]
00000000005f976c	ldr	x8, [x0]
00000000005f9770	ldr	x8, [x8, #0x230]
00000000005f9774	blr	x8
00000000005f9778	ldr	w8, [x0, #0x50]
00000000005f977c	cmn	w8, #0x1
00000000005f9780	b.eq	0x5f99fc
00000000005f9784	ldr	x8, [x20, #0x78]
00000000005f9788	ldrb	w9, [x8, #0xe7d]
00000000005f978c	cbz	w9, 0x5f97c0
00000000005f9790	ldr	x8, [x20, #0x80]
00000000005f9794	ldr	x0, [x8, #0x118]
00000000005f9798	ldr	x8, [x0]
00000000005f979c	ldr	x8, [x8, #0x228]
00000000005f97a0	blr	x8
00000000005f97a4	mov	x1, x0
00000000005f97a8	mov	x0, x19
00000000005f97ac	bl	__ZN5ccSetaNERKS_
00000000005f97b0	ldr	x8, [x20, #0x78]
00000000005f97b4	ldrb	w8, [x8, #0xe7e]
00000000005f97b8	cbnz	w8, 0x5f97c8
00000000005f97bc	b	0x5f97e8
00000000005f97c0	ldrb	w8, [x8, #0xe7e]
00000000005f97c4	cbz	w8, 0x5f99ec
00000000005f97c8	ldr	x8, [x20, #0x80]
00000000005f97cc	ldr	x0, [x8, #0x118]
00000000005f97d0	ldr	x8, [x0]
00000000005f97d4	ldr	x8, [x8, #0x230]
00000000005f97d8	blr	x8
00000000005f97dc	mov	x1, x0
00000000005f97e0	mov	x0, x19
00000000005f97e4	bl	__ZN5ccSetaNERKS_
00000000005f97e8	ldrb	w8, [x20, #0x1b8]
00000000005f97ec	tbz	w8, #0x0, 0x5f9860
00000000005f97f0	ldr	x8, [x20, #0x80]
00000000005f97f4	ldr	x0, [x8, #0x118]
00000000005f97f8	ldr	x8, [x0]
00000000005f97fc	ldr	x8, [x8, #0x190]
00000000005f9800	blr	x8
00000000005f9804	cbz	w0, 0x5f9860
00000000005f9808	ldr	x8, [x20, #0x78]
00000000005f980c	ldrb	w9, [x8, #0xe7d]
00000000005f9810	cbnz	w9, 0x5f9838
00000000005f9814	ldr	x8, [x20, #0x80]
00000000005f9818	ldr	x0, [x8, #0x118]
00000000005f981c	ldr	x8, [x0]
00000000005f9820	ldr	x8, [x8, #0x228]
00000000005f9824	blr	x8
00000000005f9828	mov	x1, x0
00000000005f982c	mov	x0, x19
00000000005f9830	bl	__ZN5ccSetmIERKS_
00000000005f9834	ldr	x8, [x20, #0x78]
00000000005f9838	ldrb	w8, [x8, #0xe7e]
00000000005f983c	cbnz	w8, 0x5f9860
00000000005f9840	ldr	x8, [x20, #0x80]
00000000005f9844	ldr	x0, [x8, #0x118]
00000000005f9848	ldr	x8, [x0]
00000000005f984c	ldr	x8, [x8, #0x230]
00000000005f9850	blr	x8
00000000005f9854	mov	x1, x0
00000000005f9858	mov	x0, x19
00000000005f985c	bl	__ZN5ccSetmIERKS_
00000000005f9860	ldr	x8, [x20, #0x78]
00000000005f9864	ldr	w9, [x8, #0xb80]
00000000005f9868	cbz	w9, 0x5f98c0
00000000005f986c	ldrb	w9, [x20, #0x145]
00000000005f9870	cbnz	w9, 0x5f98c0
00000000005f9874	ldr	w9, [x8, #0xb60]
00000000005f9878	cmn	w9, #0x1
00000000005f987c	b.eq	0x5f98c0
00000000005f9880	add	x0, x8, #0xb10
00000000005f9884	ldr	x8, [x20, #0x80]
00000000005f9888	ldr	x21, [x8, #0x118]
00000000005f988c	mov	w1, #-0x1
00000000005f9890	bl	__ZNK5ccSet7NextMemEi
00000000005f9894	mov	x1, x0
00000000005f9898	ldr	x8, [x21]
00000000005f989c	ldr	x9, [x8, #0x1b8]
00000000005f98a0	add	x8, sp, #0x58
00000000005f98a4	mov	x0, x21
00000000005f98a8	blr	x9
00000000005f98ac	add	x1, sp, #0x58
00000000005f98b0	mov	x0, x19
00000000005f98b4	bl	__ZN5ccSetaNERKS_
00000000005f98b8	add	x0, sp, #0x58
00000000005f98bc	bl	__ZN5ccSetD1Ev
00000000005f98c0	ldrb	w8, [x20, #0x1b8]
00000000005f98c4	tst	w8, #0xffffff81
00000000005f98c8	b.eq	0x5f99d0
00000000005f98cc	add	x0, sp, #0x58
00000000005f98d0	mov	w1, #-0x1
00000000005f98d4	bl	__ZN5ccSetC1Ei
00000000005f98d8	ldr	w8, [x20, #0x70]
00000000005f98dc	cmp	w8, #0x1
00000000005f98e0	b.lt	0x5f99bc
00000000005f98e4	mov	x21, #0x0
00000000005f98e8	ldr	x9, [x20, #0x58]
; ... (truncated 85 instructions)
```

### `ABASI::ssMatch()`

- **符号原名**：`__ZN5ABASI7ssMatchEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：313 行

```asm
00000000005f77a8	sub	sp, sp, #0xd0
00000000005f77ac	stp	x28, x27, [sp, #0x70]
00000000005f77b0	stp	x26, x25, [sp, #0x80]
00000000005f77b4	stp	x24, x23, [sp, #0x90]
00000000005f77b8	stp	x22, x21, [sp, #0xa0]
00000000005f77bc	stp	x20, x19, [sp, #0xb0]
00000000005f77c0	stp	x29, x30, [sp, #0xc0]
00000000005f77c4	add	x29, sp, #0xc0
00000000005f77c8	mov	x19, x0
00000000005f77cc	ldr	x0, [x0, #0x1e8]
00000000005f77d0	ldr	x8, [x0]
00000000005f77d4	ldr	x8, [x8, #0x10]
00000000005f77d8	mov	w1, #0x1
00000000005f77dc	blr	x8
00000000005f77e0	strb	wzr, [x19, #0x1f3]
00000000005f77e4	ldp	x8, x9, [x19, #0x58]
00000000005f77e8	cmp	x8, x9
00000000005f77ec	b.eq	0x5f7900
00000000005f77f0	ldr	w8, [x19, #0x1c8]
00000000005f77f4	ldr	w9, [x19, #0x1cc]
00000000005f77f8	cmp	w8, w9
00000000005f77fc	b.gt	0x5f7828
00000000005f7800	ldr	x8, [x19, #0x80]
00000000005f7804	ldr	x0, [x8, #0x118]
00000000005f7808	ldr	x8, [x0]
00000000005f780c	ldr	x8, [x8, #0x198]
00000000005f7810	blr	x8
00000000005f7814	ldr	w8, [x19, #0x1c8]
00000000005f7818	ldr	w9, [x19, #0x1cc]
00000000005f781c	cmp	w0, w8
00000000005f7820	ccmp	w0, w9, #0x0, ge
00000000005f7824	b.gt	0x5f7c54
00000000005f7828	ldrb	w8, [x19, #0x145]
00000000005f782c	cbnz	w8, 0x5f7838
00000000005f7830	ldr	x8, [x19, #0x178]
00000000005f7834	cbz	x8, 0x5f7a58
00000000005f7838	ldr	x8, [x19, #0x80]
00000000005f783c	ldr	x0, [x8, #0x118]
00000000005f7840	ldr	x8, [x0]
00000000005f7844	ldr	x8, [x8, #0x1e0]
00000000005f7848	blr	x8
00000000005f784c	tbnz	w0, #0x0, 0x5f7890
00000000005f7850	ldrb	w8, [x19, #0x22]
00000000005f7854	cbz	w8, 0x5f7870
00000000005f7858	ldr	x8, [x19, #0x80]
00000000005f785c	ldr	x0, [x8, #0x118]
00000000005f7860	ldr	x8, [x0]
00000000005f7864	ldr	x8, [x8, #0x30]
00000000005f7868	blr	x8
00000000005f786c	cbz	w0, 0x5f7c58
00000000005f7870	ldrb	w8, [x19, #0x23]
00000000005f7874	cbz	w8, 0x5f7890
00000000005f7878	ldr	x8, [x19, #0x80]
00000000005f787c	ldr	x0, [x8, #0x118]
00000000005f7880	ldr	x8, [x0]
00000000005f7884	ldr	x8, [x8, #0x38]
00000000005f7888	blr	x8
00000000005f788c	cbz	w0, 0x5f7c58
00000000005f7890	bl	__Z6ccGlobv
00000000005f7894	ldrb	w8, [x0, #0x2d1]
00000000005f7898	cbz	w8, 0x5f7964
00000000005f789c	ldp	x21, x8, [x19, #0x58]
00000000005f78a0	cmp	x21, x8
00000000005f78a4	b.eq	0x5f7930
00000000005f78a8	mov	w20, #0x0
00000000005f78ac	ldr	x0, [x21], #0x8
00000000005f78b0	ldr	x8, [x0]
00000000005f78b4	ldr	x8, [x8]
00000000005f78b8	blr	x8
00000000005f78bc	orr	w20, w20, w0
00000000005f78c0	ldr	x8, [x19, #0x60]
00000000005f78c4	cmp	x21, x8
00000000005f78c8	b.ne	0x5f78ac
00000000005f78cc	add	x0, x19, #0x1d0
00000000005f78d0	mov	w1, #0x1
00000000005f78d4	bl	__ZNK12ccTetDbLogic7GetModeEb
00000000005f78d8	cmp	w0, #0x3
00000000005f78dc	b.eq	0x5f7948
00000000005f78e0	tbz	w20, #0x0, 0x5f7964
00000000005f78e4	ldr	x8, [x19, #0x80]
00000000005f78e8	ldr	x0, [x8, #0x118]
00000000005f78ec	ldr	x8, [x0]
00000000005f78f0	ldr	x8, [x8]
00000000005f78f4	blr	x8
00000000005f78f8	cbnz	w0, 0x5f7964
00000000005f78fc	b	0x5f7c58
00000000005f7900	ldr	x8, [x19, #0x80]
00000000005f7904	ldr	x0, [x8, #0x118]
00000000005f7908	ldr	x8, [x0]
00000000005f790c	ldr	x1, [x8, #0x190]
00000000005f7910	ldp	x29, x30, [sp, #0xc0]
00000000005f7914	ldp	x20, x19, [sp, #0xb0]
00000000005f7918	ldp	x22, x21, [sp, #0xa0]
00000000005f791c	ldp	x24, x23, [sp, #0x90]
00000000005f7920	ldp	x26, x25, [sp, #0x80]
00000000005f7924	ldp	x28, x27, [sp, #0x70]
00000000005f7928	add	sp, sp, #0xd0
00000000005f792c	br	x1
00000000005f7930	add	x0, x19, #0x1d0
00000000005f7934	mov	w1, #0x1
00000000005f7938	bl	__ZNK12ccTetDbLogic7GetModeEb
00000000005f793c	cmp	w0, #0x3
00000000005f7940	b.ne	0x5f7964
00000000005f7944	mov	w20, #0x0
00000000005f7948	ldr	x8, [x19, #0x80]
00000000005f794c	ldr	x0, [x8, #0x118]
00000000005f7950	ldr	x8, [x0]
00000000005f7954	ldr	x8, [x8]
00000000005f7958	blr	x8
00000000005f795c	eor	w8, w20, w0
00000000005f7960	tbnz	w8, #0x0, 0x5f7c54
00000000005f7964	ldp	x20, x8, [x19, #0x58]
00000000005f7968	cmp	x20, x8
00000000005f796c	b.eq	0x5f7a2c
00000000005f7970	adrp	x8, 881 ; 0x968000
00000000005f7974	ldr	q0, [x8, #0xa10]
00000000005f7978	str	q0, [sp]
00000000005f797c	ldr	x8, [x20]
00000000005f7980	add	x0, x8, #0xa60
00000000005f7984	ldr	x8, [x19, #0x80]
00000000005f7988	ldr	x8, [x8, #0x118]
00000000005f798c	ldr	w1, [x8, #0xc]
00000000005f7990	bl	__ZN5ccSet14EmptyAndResizeEi
00000000005f7994	ldr	x8, [x20]
00000000005f7998	add	x0, x8, #0xab8
00000000005f799c	ldr	x8, [x19, #0x80]
00000000005f79a0	ldr	x8, [x8, #0x118]
00000000005f79a4	ldr	w1, [x8, #0xc]
00000000005f79a8	bl	__ZN5ccSet14EmptyAndResizeEi
00000000005f79ac	ldr	x8, [x20]
00000000005f79b0	add	x0, x8, #0xdf8
00000000005f79b4	ldr	x8, [x19, #0x80]
00000000005f79b8	ldr	x8, [x8, #0x118]
00000000005f79bc	ldrsw	x1, [x8, #0x8]
00000000005f79c0	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE6resizeEm
00000000005f79c4	ldr	x21, [x20]
00000000005f79c8	ldr	x0, [x21, #0xdf8]
00000000005f79cc	ldr	x8, [x21, #0xe00]
00000000005f79d0	sub	x8, x8, x0
00000000005f79d4	cmp	x8, #0x1
00000000005f79d8	b.lt	0x5f79fc
00000000005f79dc	lsr	x9, x8, #2
00000000005f79e0	cmp	x8, #0x3
00000000005f79e4	cset	w8, hi
00000000005f79e8	sub	x8, x9, x8
00000000005f79ec	lsl	x8, x8, #2
00000000005f79f0	add	x2, x8, #0x4
00000000005f79f4	mov	w1, #0xff
00000000005f79f8	bl	0x8896a0 ; symbol stub for: _memset
00000000005f79fc	add	x0, x21, #0xb10
00000000005f7a00	ldr	x8, [x19, #0x80]
00000000005f7a04	ldr	x8, [x8, #0x118]
00000000005f7a08	ldr	w1, [x8, #0x8]
00000000005f7a0c	bl	__ZN5ccSet14EmptyAndResizeEi
00000000005f7a10	ldr	x8, [x20], #0x8
00000000005f7a14	ldr	q0, [sp]
00000000005f7a18	str	q0, [x8, #0xb80]
00000000005f7a1c	ldr	x8, [x19, #0x60]
00000000005f7a20	cmp	x20, x8
00000000005f7a24	b.ne	0x5f797c
00000000005f7a28	ldr	x20, [x19, #0x58]
00000000005f7a2c	str	xzr, [x19, #0x1f8]
00000000005f7a30	ldrsw	x8, [x19, #0x70]
00000000005f7a34	ldr	x8, [x20, x8, lsl #3]
00000000005f7a38	str	x8, [x19, #0x78]
00000000005f7a3c	ldr	w8, [x8, #0x8]
00000000005f7a40	cbz	w8, 0x5f7a50
00000000005f7a44	mov	x0, x19
00000000005f7a48	bl	__ZN5ABASI21AdvanceToNextFragmentEv
00000000005f7a4c	b	0x5f7c58
00000000005f7a50	mov	w0, #0x1
00000000005f7a54	b	0x5f7c58
00000000005f7a58	ldp	x26, x8, [x19, #0x58]
00000000005f7a5c	cmp	x26, x8
00000000005f7a60	b.eq	0x5f7b44
00000000005f7a64	mov	w25, #0x0
00000000005f7a68	mov	w24, #0x0
00000000005f7a6c	mov	w23, #0x0
00000000005f7a70	ldr	x22, [x26]
00000000005f7a74	ldr	w27, [x22, #0x8]
00000000005f7a78	ldr	w20, [x22, #0x94c]
00000000005f7a7c	tbnz	w20, #0x1f, 0x5f7a8c
00000000005f7a80	ldr	w28, [x22, #0xc]
00000000005f7a84	mov	x21, x20
00000000005f7a88	b	0x5f7ac0
00000000005f7a8c	add	x0, x22, #0x8f8
00000000005f7a90	bl	__ZNK5ccSet14CountTotalBitsEv
00000000005f7a94	mov	x20, x0
00000000005f7a98	str	w0, [x22, #0x94c]
00000000005f7a9c	ldr	x22, [x26]
00000000005f7aa0	ldr	w21, [x22, #0x94c]
00000000005f7aa4	ldr	w28, [x22, #0xc]
00000000005f7aa8	tbz	w21, #0x1f, 0x5f7ac0
00000000005f7aac	add	x0, x22, #0x8f8
00000000005f7ab0	bl	__ZNK5ccSet14CountTotalBitsEv
00000000005f7ab4	mov	x21, x0
00000000005f7ab8	str	w0, [x22, #0x94c]
00000000005f7abc	ldr	x22, [x26]
00000000005f7ac0	ldr	x0, [x22, #0x448]
00000000005f7ac4	bl	__ZNK10ccMolecule5GetPDEv
00000000005f7ac8	ldr	x8, [x26]
00000000005f7acc	add	x9, x8, #0x8f8
00000000005f7ad0	add	x1, x0, #0x550
00000000005f7ad4	add	x8, sp, #0x18
00000000005f7ad8	mov	x0, x9
00000000005f7adc	bl	__ZNK5ccSetmiERKS_
00000000005f7ae0	ldr	w22, [sp, #0x6c]
00000000005f7ae4	tbz	w22, #0x1f, 0x5f7af8
00000000005f7ae8	add	x0, sp, #0x18
00000000005f7aec	bl	__ZNK5ccSet14CountTotalBitsEv
00000000005f7af0	mov	x22, x0
00000000005f7af4	str	w0, [sp, #0x6c]
00000000005f7af8	add	w8, w28, w24
00000000005f7afc	sub	w24, w8, w21
00000000005f7b00	add	w8, w27, w25
00000000005f7b04	sub	w25, w8, w20
00000000005f7b08	add	x0, sp, #0x18
00000000005f7b0c	bl	__ZN5ccSetD1Ev
00000000005f7b10	ldr	x20, [x26]
00000000005f7b14	ldr	w0, [x20, #0x664]
00000000005f7b18	tbz	w0, #0x1f, 0x5f7b28
00000000005f7b1c	add	x0, x20, #0x610
00000000005f7b20	bl	__ZNK5ccSet14CountTotalBitsEv
00000000005f7b24	str	w0, [x20, #0x664]
00000000005f7b28	add	w8, w22, w23
00000000005f7b2c	add	w23, w8, w0
00000000005f7b30	add	x26, x26, #0x8
00000000005f7b34	ldr	x8, [x19, #0x60]
00000000005f7b38	cmp	x26, x8
00000000005f7b3c	b.ne	0x5f7a70
00000000005f7b40	b	0x5f7b50
00000000005f7b44	mov	w23, #0x0
00000000005f7b48	mov	w24, #0x0
00000000005f7b4c	mov	w25, #0x0
00000000005f7b50	ldr	x8, [x19, #0x80]
00000000005f7b54	ldr	x21, [x8, #0x118]
00000000005f7b58	ldr	w20, [x21, #0xc]
00000000005f7b5c	ldr	w0, [x21, #0x1dc]
00000000005f7b60	tbz	w0, #0x1f, 0x5f7b70
00000000005f7b64	add	x0, x21, #0x188
00000000005f7b68	bl	__ZNK5ccSet14CountTotalBitsEv
00000000005f7b6c	str	w0, [x21, #0x1dc]
00000000005f7b70	sub	w8, w20, w0
00000000005f7b74	cmp	w25, w8
00000000005f7b78	b.gt	0x5f7ba8
00000000005f7b7c	ldr	x8, [x19, #0x80]
00000000005f7b80	ldr	x21, [x8, #0x118]
00000000005f7b84	ldr	w20, [x21, #0x8]
00000000005f7b88	ldr	w0, [x21, #0x1dc]
00000000005f7b8c	tbz	w0, #0x1f, 0x5f7b9c
; ... (truncated 63 instructions)
```

### `ABASI::ssMapFragment(ABASI::FragmentState&, bool&, bool&)`

- **符号原名**：`__ZN5ABASI13ssMapFragmentERNS_13FragmentStateERbS2_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：230 行

```asm
00000000005fa998	sub	sp, sp, #0xa0
00000000005fa99c	stp	x28, x27, [sp, #0x40]
00000000005fa9a0	stp	x26, x25, [sp, #0x50]
00000000005fa9a4	stp	x24, x23, [sp, #0x60]
00000000005fa9a8	stp	x22, x21, [sp, #0x70]
00000000005fa9ac	stp	x20, x19, [sp, #0x80]
00000000005fa9b0	stp	x29, x30, [sp, #0x90]
00000000005fa9b4	add	x29, sp, #0x90
00000000005fa9b8	mov	x21, x3
00000000005fa9bc	mov	x28, x2
00000000005fa9c0	str	x1, [sp, #0x10]
00000000005fa9c4	mov	x20, x0
00000000005fa9c8	ldr	x8, [x0, #0x78]
00000000005fa9cc	ldr	w27, [x8, #0xb88]
00000000005fa9d0	sxtw	x22, w27
00000000005fa9d4	ldr	w19, [x8, #0xb8c]
00000000005fa9d8	sxtw	x23, w19
00000000005fa9dc	str	w27, [sp, #0x3c]
00000000005fa9e0	strb	wzr, [sp, #0x3b]
00000000005fa9e4	stp	xzr, xzr, [sp, #0x20]
00000000005fa9e8	str	xzr, [sp, #0x30]
00000000005fa9ec	add	x24, x0, #0x90
00000000005fa9f0	add	x25, x0, #0xe8
00000000005fa9f4	ldr	x0, [x20, #0x1e8]
00000000005fa9f8	mov	w1, #0x0
00000000005fa9fc	bl	__ZN14csTimeout_Base9KeepGoingEb
00000000005faa00	tbz	w0, #0x0, 0x5fac34
00000000005faa04	str	xzr, [x20, #0x1f8]
00000000005faa08	ldrb	w8, [x20, #0x1f3]
00000000005faa0c	cbnz	w8, 0x5fac3c
00000000005faa10	ldrb	w8, [x20, #0x140]
00000000005faa14	cbz	w8, 0x5faa6c
00000000005faa18	ldrb	w8, [x20, #0x141]
00000000005faa1c	cbz	w8, 0x5faa6c
00000000005faa20	ldr	x8, [x20, #0x78]
00000000005faa24	add	x1, x8, #0xb10
00000000005faa28	mov	x0, x24
00000000005faa2c	bl	__ZNK5ccSet8ContainsERKS_
00000000005faa30	cbz	w0, 0x5faa48
00000000005faa34	ldr	x8, [x20, #0x78]
00000000005faa38	add	x1, x8, #0xab8
00000000005faa3c	mov	x0, x25
00000000005faa40	bl	__ZNK5ccSet8ContainsERKS_
00000000005faa44	tbnz	w0, #0x0, 0x5faa68
00000000005faa48	ldr	x0, [x20, #0x78]
00000000005faa4c	add	x2, sp, #0x3b
00000000005faa50	add	x3, sp, #0x3c
00000000005faa54	add	x4, sp, #0x20
00000000005faa58	mov	x1, x19
00000000005faa5c	bl	__ZN9AbasQuery13DecrementPathEiRbRiRNSt3__16vectorIiNS2_9allocatorIiEEEE
00000000005faa60	cbnz	w0, 0x5faa20
00000000005faa64	b	0x5fac3c
00000000005faa68	strb	wzr, [x20, #0x141]
00000000005faa6c	ldr	x8, [x20, #0x78]
00000000005faa70	ldrsw	x9, [x8, #0xb88]
00000000005faa74	ldr	w10, [x8, #0xb98]
00000000005faa78	cmp	w9, w10
00000000005faa7c	b.ne	0x5faac4
00000000005faa80	strb	wzr, [x21]
00000000005faa84	mov	x0, x20
00000000005faa88	mov	x1, x28
00000000005faa8c	mov	x2, x21
00000000005faa90	bl	__ZN5ABASI30VerifyFragmentAndAdvanceToNextERbS0_
00000000005faa94	tbnz	w0, #0x0, 0x5facf8
00000000005faa98	ldrb	w8, [x20, #0x1f3]
00000000005faa9c	ldrb	w9, [x21]
00000000005faaa0	orr	w8, w8, w9
00000000005faaa4	cbnz	w8, 0x5fac3c
00000000005faaa8	ldr	x0, [x20, #0x78]
00000000005faaac	add	x2, sp, #0x3b
00000000005faab0	add	x3, sp, #0x3c
00000000005faab4	add	x4, sp, #0x20
00000000005faab8	mov	x1, x19
00000000005faabc	bl	__ZN9AbasQuery13DecrementPathEiRbRiRNSt3__16vectorIiNS2_9allocatorIiEEEE
00000000005faac0	b	0x5fabb8
00000000005faac4	ldr	x10, [x8, #0xd80]
00000000005faac8	ldrsw	x10, [x10, x9, lsl #2]
00000000005faacc	cmn	w10, #0x1
00000000005faad0	b.eq	0x5fab68
00000000005faad4	ldr	x11, [x8, #0xd38]
00000000005faad8	ldr	w26, [x11, x10, lsl #2]
00000000005faadc	cmn	w26, #0x1
00000000005faae0	b.eq	0x5fac3c
00000000005faae4	stp	x28, x21, [sp]
00000000005faae8	mov	x21, x27
00000000005faaec	ldr	x11, [x8, #0xd20]
00000000005faaf0	ldr	w27, [x11, x10, lsl #2]
00000000005faaf4	ldr	w28, [x11, x9, lsl #2]
00000000005faaf8	mov	w9, #-0x1
00000000005faafc	str	w9, [sp, #0x1c]
00000000005fab00	ldrsw	x9, [x8, #0xb8c]
00000000005fab04	ldr	x8, [x8, #0xd68]
00000000005fab08	ldr	w8, [x8, x9, lsl #2]
00000000005fab0c	str	w8, [sp, #0x18]
00000000005fab10	ldr	x8, [x20, #0x80]
00000000005fab14	ldr	x0, [x8, #0x118]
00000000005fab18	ldr	x8, [x0]
00000000005fab1c	ldr	x8, [x8, #0x58]
00000000005fab20	mov	x1, x26
00000000005fab24	blr	x8
00000000005fab28	mov	x4, x0
00000000005fab2c	add	x5, sp, #0x1c
00000000005fab30	add	x6, sp, #0x18
00000000005fab34	mov	x0, x20
00000000005fab38	mov	x1, x28
00000000005fab3c	mov	x2, x27
00000000005fab40	mov	x3, x26
00000000005fab44	bl	__ZN5ABASI20FindNextPairToPursueEiiiRK5ccSetRiS3_
00000000005fab48	cbz	w0, 0x5fabf0
00000000005fab4c	ldrb	w8, [sp, #0x3b]
00000000005fab50	cbz	w8, 0x5fabc0
00000000005fab54	strb	wzr, [sp, #0x3b]
00000000005fab58	ldr	x8, [x20, #0x78]
00000000005fab5c	ldr	w9, [x8, #0xb88]
00000000005fab60	str	w9, [sp, #0x3c]
00000000005fab64	b	0x5fabc4
00000000005fab68	ldrsw	x9, [x8, #0xb8c]
00000000005fab6c	ldr	x10, [x8, #0xd68]
00000000005fab70	mov	w11, #-0x1
00000000005fab74	str	w11, [x10, x9, lsl #2]
00000000005fab78	ldr	w9, [x8, #0xb8c]
00000000005fab7c	add	w9, w9, #0x1
00000000005fab80	str	w9, [x8, #0xb8c]
00000000005fab84	mov	x0, x20
00000000005fab88	ldr	x1, [sp, #0x10]
00000000005fab8c	bl	__ZN5ABASI17StartIntoFragmentERNS_13FragmentStateE
00000000005fab90	tbnz	w0, #0x0, 0x5facf8
00000000005fab94	ldr	x0, [x20, #0x78]
00000000005fab98	ldr	w8, [x0, #0xb8c]
00000000005fab9c	sub	w8, w8, #0x1
00000000005faba0	str	w8, [x0, #0xb8c]
00000000005faba4	add	x2, sp, #0x3b
00000000005faba8	add	x3, sp, #0x3c
00000000005fabac	add	x4, sp, #0x20
00000000005fabb0	mov	x1, x19
00000000005fabb4	bl	__ZN9AbasQuery13DecrementPathEiRbRiRNSt3__16vectorIiNS2_9allocatorIiEEEE
00000000005fabb8	tbnz	w0, #0x0, 0x5fac14
00000000005fabbc	b	0x5fac3c
00000000005fabc0	ldr	x8, [x20, #0x78]
00000000005fabc4	ldp	w2, w1, [sp, #0x18]
00000000005fabc8	mov	x0, x8
00000000005fabcc	bl	__ZN9AbasQuery13IncrementPathEii
00000000005fabd0	ldr	x0, [x20, #0x78]
00000000005fabd4	ldrsw	x8, [x0, #0xb88]
00000000005fabd8	ldr	x9, [x0, #0x8b0]
00000000005fabdc	add	x8, x9, x8, lsl #3
00000000005fabe0	ldur	w8, [x8, #-0x8]
00000000005fabe4	tbnz	w8, #0x1f, 0x5fac0c
00000000005fabe8	bl	__ZN9AbasQuery15TreatCheckpointEv
00000000005fabec	tbnz	w0, #0x0, 0x5fac0c
00000000005fabf0	ldr	x0, [x20, #0x78]
00000000005fabf4	add	x2, sp, #0x3b
00000000005fabf8	add	x3, sp, #0x3c
00000000005fabfc	add	x4, sp, #0x20
00000000005fac00	mov	x1, x19
00000000005fac04	bl	__ZN9AbasQuery13DecrementPathEiRbRiRNSt3__16vectorIiNS2_9allocatorIiEEEE
00000000005fac08	cbz	w0, 0x5fad00
00000000005fac0c	mov	x27, x21
00000000005fac10	ldp	x28, x21, [sp]
00000000005fac14	ldr	x8, [x20, #0x78]
00000000005fac18	ldr	w9, [x8, #0xb8c]
00000000005fac1c	cmp	w9, w19
00000000005fac20	b.lt	0x5fac3c
00000000005fac24	ldr	w8, [x8, #0xb9c]
00000000005fac28	cmp	w9, w8
00000000005fac2c	b.le	0x5fa9f4
00000000005fac30	b	0x5fac3c
00000000005fac34	mov	w8, #0x1
00000000005fac38	strb	w8, [x20, #0x1f3]
00000000005fac3c	ldr	x8, [x20, #0x78]
00000000005fac40	ldr	x9, [x8, #0xd28]
00000000005fac44	ldr	x10, [x8, #0xd20]
00000000005fac48	sub	x9, x9, x10
00000000005fac4c	asr	x9, x9, #2
00000000005fac50	cmp	x9, x22
00000000005fac54	b.ls	0x5fac7c
00000000005fac58	ldr	x10, [x8, #0xd38]
00000000005fac5c	mov	w11, #-0x1
00000000005fac60	ldr	w12, [x10, x22, lsl #2]
00000000005fac64	cmn	w12, #0x1
00000000005fac68	b.eq	0x5fac7c
00000000005fac6c	str	w11, [x10, x22, lsl #2]
00000000005fac70	add	x22, x22, #0x1
00000000005fac74	cmp	x9, x22
00000000005fac78	b.hi	0x5fac60
00000000005fac7c	str	w27, [x8, #0xb88]
00000000005fac80	ldr	x9, [x8, #0xd58]
00000000005fac84	ldr	x10, [x8, #0xd50]
00000000005fac88	sub	x9, x9, x10
00000000005fac8c	asr	x9, x9, #2
00000000005fac90	cmp	x9, x23
00000000005fac94	b.ls	0x5facbc
00000000005fac98	ldr	x10, [x8, #0xd68]
00000000005fac9c	mov	w11, #-0x1
00000000005faca0	ldr	w12, [x10, x23, lsl #2]
00000000005faca4	cmn	w12, #0x1
00000000005faca8	b.eq	0x5facbc
00000000005facac	str	w11, [x10, x23, lsl #2]
00000000005facb0	add	x23, x23, #0x1
00000000005facb4	cmp	x9, x23
00000000005facb8	b.hi	0x5faca0
00000000005facbc	mov	w20, #0x0
00000000005facc0	str	w19, [x8, #0xb8c]
00000000005facc4	ldr	x0, [sp, #0x20]
00000000005facc8	cbz	x0, 0x5facd4
00000000005faccc	str	x0, [sp, #0x28]
00000000005facd0	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005facd4	mov	x0, x20
00000000005facd8	ldp	x29, x30, [sp, #0x90]
00000000005facdc	ldp	x20, x19, [sp, #0x80]
00000000005face0	ldp	x22, x21, [sp, #0x70]
00000000005face4	ldp	x24, x23, [sp, #0x60]
00000000005face8	ldp	x26, x25, [sp, #0x50]
00000000005facec	ldp	x28, x27, [sp, #0x40]
00000000005facf0	add	sp, sp, #0xa0
00000000005facf4	ret
00000000005facf8	mov	w20, #0x1
00000000005facfc	b	0x5facc4
00000000005fad00	mov	x27, x21
00000000005fad04	b	0x5fac3c
00000000005fad08	b	0x5fad14
00000000005fad0c	b	0x5fad14
00000000005fad10	b	0x5fad14
00000000005fad14	mov	x19, x0
00000000005fad18	ldr	x0, [sp, #0x20]
00000000005fad1c	cbz	x0, 0x5fad28
00000000005fad20	str	x0, [sp, #0x28]
00000000005fad24	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005fad28	mov	x0, x19
00000000005fad2c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ABASI::FindNextPairToPursue(int, int, int, ccSet const&, int&, int&)`

- **符号原名**：`__ZN5ABASI20FindNextPairToPursueEiiiRK5ccSetRiS3_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：208 行

```asm
00000000005fb4b4	sub	sp, sp, #0x80
00000000005fb4b8	stp	x28, x27, [sp, #0x20]
00000000005fb4bc	stp	x26, x25, [sp, #0x30]
00000000005fb4c0	stp	x24, x23, [sp, #0x40]
00000000005fb4c4	stp	x22, x21, [sp, #0x50]
00000000005fb4c8	stp	x20, x19, [sp, #0x60]
00000000005fb4cc	stp	x29, x30, [sp, #0x70]
00000000005fb4d0	add	x29, sp, #0x70
00000000005fb4d4	mov	x19, x6
00000000005fb4d8	str	x5, [sp, #0x18]
00000000005fb4dc	mov	x25, x4
00000000005fb4e0	mov	x23, x3
00000000005fb4e4	str	x2, [sp, #0x8]
00000000005fb4e8	str	w1, [sp, #0x14]
00000000005fb4ec	mov	x22, x0
00000000005fb4f0	ldp	x8, x9, [x0, #0x78]
00000000005fb4f4	ldrsw	x10, [x8, #0xb8c]
00000000005fb4f8	ldr	x8, [x8, #0xd50]
00000000005fb4fc	ldr	w26, [x8, x10, lsl #2]
00000000005fb500	ldr	x0, [x9, #0x118]
00000000005fb504	ldr	x8, [x0]
00000000005fb508	ldr	x8, [x8, #0x60]
00000000005fb50c	mov	x1, x3
00000000005fb510	blr	x8
00000000005fb514	mov	x27, x0
00000000005fb518	ldr	w1, [x19]
00000000005fb51c	bl	__ZNK5ccSet7NextMemEi
00000000005fb520	str	w0, [x19]
00000000005fb524	cmn	w0, #0x1
00000000005fb528	b.eq	0x5fb670
00000000005fb52c	mov	x1, x0
00000000005fb530	add	x28, x22, #0xe8
00000000005fb534	ldr	x8, [x22, #0x78]
00000000005fb538	add	x0, x8, #0xab8
00000000005fb53c	bl	__ZNK5ccSet5IsMemEi
00000000005fb540	tbnz	w0, #0x0, 0x5fb654
00000000005fb544	ldrb	w8, [x22, #0x140]
00000000005fb548	cbz	w8, 0x5fb55c
00000000005fb54c	ldr	w1, [x19]
00000000005fb550	mov	x0, x28
00000000005fb554	bl	__ZNK5ccSet5IsMemEi
00000000005fb558	cbz	w0, 0x5fb654
00000000005fb55c	ldr	x0, [x22, #0x78]
00000000005fb560	ldr	w2, [x19]
00000000005fb564	mov	x1, x26
00000000005fb568	bl	__ZNK9AbasQuery9BondMatchEii
00000000005fb56c	cbz	w0, 0x5fb654
00000000005fb570	ldr	x8, [x22, #0x80]
00000000005fb574	ldr	x24, [x8, #0x118]
00000000005fb578	ldr	w21, [x19]
00000000005fb57c	ldr	x8, [x24]
00000000005fb580	ldr	x8, [x8, #0x40]
00000000005fb584	mov	x0, x24
00000000005fb588	mov	x1, x21
00000000005fb58c	blr	x8
00000000005fb590	mov	x20, x0
00000000005fb594	ldr	x8, [x24]
00000000005fb598	ldr	x8, [x8, #0x48]
00000000005fb59c	mov	x0, x24
00000000005fb5a0	mov	x1, x21
00000000005fb5a4	blr	x8
00000000005fb5a8	sub	w8, w20, w23
00000000005fb5ac	add	w1, w0, w8
00000000005fb5b0	ldr	x8, [sp, #0x18]
00000000005fb5b4	str	w1, [x8]
00000000005fb5b8	mov	x0, x25
00000000005fb5bc	bl	__ZNK5ccSet5IsMemEi
00000000005fb5c0	cbz	w0, 0x5fb654
00000000005fb5c4	ldr	x0, [x22, #0x78]
00000000005fb5c8	ldrsw	x8, [x0, #0xb88]
00000000005fb5cc	ldr	x9, [x0, #0xd98]
00000000005fb5d0	ldr	w8, [x9, x8, lsl #2]
00000000005fb5d4	ldr	x9, [sp, #0x18]
00000000005fb5d8	ldrsw	x2, [x9]
00000000005fb5dc	ldr	x9, [x0, #0xdf8]
00000000005fb5e0	ldr	w24, [x9, x2, lsl #2]
00000000005fb5e4	tbnz	w8, #0x1f, 0x5fb5f8
00000000005fb5e8	ldr	w8, [sp, #0x14]
00000000005fb5ec	cmp	w24, w8
00000000005fb5f0	b.ne	0x5fb654
00000000005fb5f4	b	0x5fb7c8
00000000005fb5f8	cmn	w24, #0x1
00000000005fb5fc	b.eq	0x5fb648
00000000005fb600	ldrb	w8, [x22, #0x146]
00000000005fb604	cbz	w8, 0x5fb654
00000000005fb608	ldr	x8, [x0]
00000000005fb60c	ldr	x8, [x8, #0x80]
00000000005fb610	ldr	w1, [sp, #0x14]
00000000005fb614	blr	x8
00000000005fb618	cmp	w0, #0xe5
00000000005fb61c	b.ne	0x5fb654
00000000005fb620	ldr	x0, [x22, #0x78]
00000000005fb624	ldr	x8, [x0]
00000000005fb628	ldr	x8, [x8, #0x80]
00000000005fb62c	mov	x1, x24
00000000005fb630	blr	x8
00000000005fb634	cmp	w0, #0xe5
00000000005fb638	b.ne	0x5fb654
00000000005fb63c	ldr	x0, [x22, #0x78]
00000000005fb640	ldr	x8, [sp, #0x18]
00000000005fb644	ldr	w2, [x8]
00000000005fb648	ldr	w1, [sp, #0x14]
00000000005fb64c	bl	__ZNK9AbasQuery9AtomMatchEii
00000000005fb650	tbnz	w0, #0x0, 0x5fb7c8
00000000005fb654	ldr	w1, [x19]
00000000005fb658	mov	x0, x27
00000000005fb65c	bl	__ZNK5ccSet7NextMemEi
00000000005fb660	mov	x1, x0
00000000005fb664	str	w0, [x19]
00000000005fb668	cmn	w0, #0x1
00000000005fb66c	b.ne	0x5fb534
00000000005fb670	ldr	x8, [x22, #0x78]
00000000005fb674	add	x0, x8, #0x950
00000000005fb678	ldr	w1, [sp, #0x14]
00000000005fb67c	bl	__ZNK5ccSet5IsMemEi
00000000005fb680	cbz	w0, 0x5fb7d4
00000000005fb684	ldr	x8, [x22, #0x78]
00000000005fb688	ldr	x28, [sp, #0x8]
00000000005fb68c	sxtw	x26, w28
00000000005fb690	ldr	x8, [x8, #0xe10]
00000000005fb694	mov	w9, #0x58
00000000005fb698	smaddl	x25, w28, w9, x8
00000000005fb69c	mov	x0, x25
00000000005fb6a0	mov	w1, #-0x1
00000000005fb6a4	bl	__ZNK5ccSet7NextMemEi
00000000005fb6a8	cmn	w0, #0x1
00000000005fb6ac	b.eq	0x5fb6f0
00000000005fb6b0	mov	x1, x0
00000000005fb6b4	mov	w27, #0x0
00000000005fb6b8	ldr	x8, [x22, #0x78]
00000000005fb6bc	ldr	w9, [x8, #0xb88]
00000000005fb6c0	cmp	w1, w9
00000000005fb6c4	b.ge	0x5fb6f4
00000000005fb6c8	ldr	x8, [x8, #0xd38]
00000000005fb6cc	ldr	w8, [x8, w1, sxtw #2]
00000000005fb6d0	cmn	w8, #0x1
00000000005fb6d4	cinc	w27, w27, eq
00000000005fb6d8	mov	x0, x25
00000000005fb6dc	bl	__ZNK5ccSet7NextMemEi
00000000005fb6e0	mov	x1, x0
00000000005fb6e4	cmn	w0, #0x1
00000000005fb6e8	b.ne	0x5fb6b8
00000000005fb6ec	b	0x5fb6f4
00000000005fb6f0	mov	w27, #0x0
00000000005fb6f4	ldr	x8, [x22, #0x80]
00000000005fb6f8	ldr	x0, [x8, #0x118]
00000000005fb6fc	ldr	x8, [x0]
00000000005fb700	ldr	x8, [x8, #0xf0]
00000000005fb704	mov	x1, x23
00000000005fb708	blr	x8
00000000005fb70c	mov	x20, x0
00000000005fb710	ldr	x0, [x22, #0x78]
00000000005fb714	ldr	x8, [x0]
00000000005fb718	ldr	x8, [x8, #0xf0]
00000000005fb71c	mov	x1, x28
00000000005fb720	blr	x8
00000000005fb724	mov	x21, x0
00000000005fb728	ldr	x24, [x22, #0x78]
00000000005fb72c	ldr	x8, [x24]
00000000005fb730	ldr	x8, [x8, #0x1d0]
00000000005fb734	mov	x0, x24
00000000005fb738	mov	x1, x28
00000000005fb73c	blr	x8
00000000005fb740	mov	x25, x0
00000000005fb744	ldr	x8, [x24]
00000000005fb748	ldr	x8, [x8, #0x1d8]
00000000005fb74c	mov	x0, x24
00000000005fb750	mov	x1, x28
00000000005fb754	blr	x8
00000000005fb758	mov	x24, x0
00000000005fb75c	ldp	x8, x9, [x22, #0x78]
00000000005fb760	ldr	x8, [x8, #0x8e8]
00000000005fb764	lsl	x10, x26, #3
00000000005fb768	ldr	w26, [x8, x10]
00000000005fb76c	ldr	x0, [x9, #0x118]
00000000005fb770	ldr	x8, [x0]
00000000005fb774	ldr	x8, [x8, #0x1d8]
00000000005fb778	mov	x1, x23
00000000005fb77c	blr	x8
00000000005fb780	add	w8, w20, w27
00000000005fb784	add	w8, w8, w24
00000000005fb788	add	w9, w21, w25
00000000005fb78c	sub	w9, w9, w26
00000000005fb790	sub	w8, w9, w8
00000000005fb794	add	w8, w8, w0
00000000005fb798	cmp	w8, #0x1
00000000005fb79c	b.lt	0x5fb7d0
00000000005fb7a0	ldr	x0, [x22, #0x78]
00000000005fb7a4	ldrb	w2, [x22, #0x144]
00000000005fb7a8	ldrb	w3, [x22, #0x143]
00000000005fb7ac	ldr	w1, [sp, #0x14]
00000000005fb7b0	bl	__ZNK9AbasQuery34DoesQueryAtomMatchImplicitHydrogenEibb
00000000005fb7b4	cbz	w0, 0x5fb7d4
00000000005fb7b8	mov	w8, #-0x1
00000000005fb7bc	ldr	x9, [sp, #0x18]
00000000005fb7c0	str	w8, [x9]
00000000005fb7c4	str	w8, [x19]
00000000005fb7c8	mov	w0, #0x1
00000000005fb7cc	b	0x5fb7d4
00000000005fb7d0	mov	w0, #0x0
00000000005fb7d4	ldp	x29, x30, [sp, #0x70]
00000000005fb7d8	ldp	x20, x19, [sp, #0x60]
00000000005fb7dc	ldp	x22, x21, [sp, #0x50]
00000000005fb7e0	ldp	x24, x23, [sp, #0x40]
00000000005fb7e4	ldp	x26, x25, [sp, #0x30]
00000000005fb7e8	ldp	x28, x27, [sp, #0x20]
00000000005fb7ec	add	sp, sp, #0x80
00000000005fb7f0	ret
```

### `ABASI::VerifyComponentHit_RxnCentersAndTopology()`

- **符号原名**：`__ZN5ABASI40VerifyComponentHit_RxnCentersAndTopologyEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：169 行

```asm
00000000005fcafc	sub	sp, sp, #0xc0
00000000005fcb00	stp	x28, x27, [sp, #0x60]
00000000005fcb04	stp	x26, x25, [sp, #0x70]
00000000005fcb08	stp	x24, x23, [sp, #0x80]
00000000005fcb0c	stp	x22, x21, [sp, #0x90]
00000000005fcb10	stp	x20, x19, [sp, #0xa0]
00000000005fcb14	stp	x29, x30, [sp, #0xb0]
00000000005fcb18	add	x29, sp, #0xb0
00000000005fcb1c	mov	x19, x0
00000000005fcb20	ldr	x8, [x0, #0x80]
00000000005fcb24	ldrb	w9, [x8, #0x120]
00000000005fcb28	cbz	w9, 0x5fcbd8
00000000005fcb2c	ldr	x9, [x19, #0x78]
00000000005fcb30	ldr	x10, [x9, #0x448]
00000000005fcb34	add	x21, x19, #0x190
00000000005fcb38	ldr	x11, [x19, #0x190]
00000000005fcb3c	cbz	x11, 0x5fcb74
00000000005fcb40	mov	x22, x21
00000000005fcb44	ldr	x12, [x11, #0x20]
00000000005fcb48	add	x13, x11, #0x8
00000000005fcb4c	cmp	x12, x10
00000000005fcb50	csel	x12, x13, x11, lo
00000000005fcb54	csel	x22, x22, x11, lo
00000000005fcb58	ldr	x11, [x12]
00000000005fcb5c	cbnz	x11, 0x5fcb44
00000000005fcb60	cmp	x22, x21
00000000005fcb64	b.eq	0x5fcb74
00000000005fcb68	ldr	x11, [x22, #0x20]
00000000005fcb6c	cmp	x10, x11
00000000005fcb70	b.hs	0x5fcb78
00000000005fcb74	mov	x22, x21
00000000005fcb78	add	x23, x19, #0x1a8
00000000005fcb7c	ldr	x11, [x19, #0x1a8]
00000000005fcb80	cbz	x11, 0x5fcbb8
00000000005fcb84	mov	x24, x23
00000000005fcb88	ldr	x12, [x11, #0x20]
00000000005fcb8c	add	x13, x11, #0x8
00000000005fcb90	cmp	x12, x10
00000000005fcb94	csel	x12, x13, x11, lo
00000000005fcb98	csel	x24, x24, x11, lo
00000000005fcb9c	ldr	x11, [x12]
00000000005fcba0	cbnz	x11, 0x5fcb88
00000000005fcba4	cmp	x24, x23
00000000005fcba8	b.eq	0x5fcbb8
00000000005fcbac	ldr	x11, [x24, #0x20]
00000000005fcbb0	cmp	x10, x11
00000000005fcbb4	b.hs	0x5fcbbc
00000000005fcbb8	mov	x24, x23
00000000005fcbbc	cmp	x22, x21
00000000005fcbc0	b.ne	0x5fcc04
00000000005fcbc4	cmp	x24, x23
00000000005fcbc8	b.ne	0x5fcc04
00000000005fcbcc	mov	x0, x19
00000000005fcbd0	mov	w1, #0x1
00000000005fcbd4	b	0x5fcbe0
00000000005fcbd8	mov	x0, x19
00000000005fcbdc	mov	w1, #0x0
00000000005fcbe0	mov	w2, #0x1
00000000005fcbe4	ldp	x29, x30, [sp, #0xb0]
00000000005fcbe8	ldp	x20, x19, [sp, #0xa0]
00000000005fcbec	ldp	x22, x21, [sp, #0x90]
00000000005fcbf0	ldp	x24, x23, [sp, #0x80]
00000000005fcbf4	ldp	x26, x25, [sp, #0x70]
00000000005fcbf8	ldp	x28, x27, [sp, #0x60]
00000000005fcbfc	add	sp, sp, #0xc0
00000000005fcc00	b	__ZN5ABASI40VerifyComponentHit_RxnCentersAndTopologyEbb
00000000005fcc04	ldr	w10, [x9, #0xb88]
00000000005fcc08	cmp	w10, #0x1
00000000005fcc0c	b.lt	0x5fcc38
00000000005fcc10	ldr	x8, [x9, #0xd38]
00000000005fcc14	ldr	w1, [x8]
00000000005fcc18	ldr	x8, [x9, #0xf58]
00000000005fcc1c	ldr	x0, [x8, #0x118]
00000000005fcc20	ldr	x8, [x0]
00000000005fcc24	ldr	x8, [x8, #0x1b0]
00000000005fcc28	blr	x8
00000000005fcc2c	add	w25, w0, #0x1
00000000005fcc30	ldr	x8, [x19, #0x80]
00000000005fcc34	b	0x5fcc3c
00000000005fcc38	mov	w25, #0x0
00000000005fcc3c	ldr	x8, [x8, #0x118]
00000000005fcc40	ldr	x27, [x8, #0x170]
00000000005fcc44	ldr	x8, [x19, #0x80]
00000000005fcc48	ldr	x8, [x8, #0x118]
00000000005fcc4c	ldr	x8, [x8, #0x178]
00000000005fcc50	cmp	x27, x8
00000000005fcc54	cset	w26, eq
00000000005fcc58	b.eq	0x5fcd58
00000000005fcc5c	cmp	x22, x21
00000000005fcc60	b.eq	0x5fccd0
00000000005fcc64	ldr	w8, [x27]
00000000005fcc68	cmp	w8, w25
00000000005fcc6c	b.ne	0x5fccd0
00000000005fcc70	ldr	w8, [x27, #0x4]
00000000005fcc74	cbz	w8, 0x5fcd58
00000000005fcc78	ldr	x20, [x19, #0x78]
00000000005fcc7c	ldr	w1, [x20, #0x8]
00000000005fcc80	add	x0, sp, #0x8
00000000005fcc84	bl	__ZN5ccSetC1Ei
00000000005fcc88	ldr	w8, [x20, #0xb88]
00000000005fcc8c	cmp	w8, #0x1
00000000005fcc90	b.lt	0x5fccbc
00000000005fcc94	mov	x28, #0x0
00000000005fcc98	ldr	x8, [x20, #0xd20]
00000000005fcc9c	ldr	w1, [x8, x28, lsl #2]
00000000005fcca0	add	x0, sp, #0x8
00000000005fcca4	mov	w2, #0x1
00000000005fcca8	bl	__ZN5ccSet6SetMemEib
00000000005fccac	add	x28, x28, #0x1
00000000005fccb0	ldrsw	x8, [x20, #0xb88]
00000000005fccb4	cmp	x28, x8
00000000005fccb8	b.lt	0x5fcc98
00000000005fccbc	add	x2, x27, #0x8
00000000005fccc0	add	x1, sp, #0x8
00000000005fccc4	mov	x0, x20
00000000005fccc8	bl	__ZNK9AbasQuery16RxnCtrAtomsSoundERK5ccSetS2_
00000000005fcccc	b	0x5fcd40
00000000005fccd0	cmp	x24, x23
00000000005fccd4	b.eq	0x5fcd50
00000000005fccd8	ldr	w8, [x27, #0x4]
00000000005fccdc	cmp	w8, w25
00000000005fcce0	b.ne	0x5fcd50
00000000005fcce4	ldr	w8, [x27]
00000000005fcce8	cbz	w8, 0x5fcd58
00000000005fccec	ldr	x20, [x19, #0x78]
00000000005fccf0	ldr	w1, [x20, #0x8]
00000000005fccf4	add	x0, sp, #0x8
00000000005fccf8	bl	__ZN5ccSetC1Ei
00000000005fccfc	ldr	w8, [x20, #0xb88]
00000000005fcd00	cmp	w8, #0x1
00000000005fcd04	b.lt	0x5fcd30
00000000005fcd08	mov	x28, #0x0
00000000005fcd0c	ldr	x8, [x20, #0xd20]
00000000005fcd10	ldr	w1, [x8, x28, lsl #2]
00000000005fcd14	add	x0, sp, #0x8
00000000005fcd18	mov	w2, #0x1
00000000005fcd1c	bl	__ZN5ccSet6SetMemEib
00000000005fcd20	add	x28, x28, #0x1
00000000005fcd24	ldrsw	x8, [x20, #0xb88]
00000000005fcd28	cmp	x28, x8
00000000005fcd2c	b.lt	0x5fcd0c
00000000005fcd30	add	x2, x27, #0x60
00000000005fcd34	add	x1, sp, #0x8
00000000005fcd38	mov	x0, x20
00000000005fcd3c	bl	__ZNK9AbasQuery16RxnCtrAtomsSoundERK5ccSetS2_
00000000005fcd40	mov	x20, x0
00000000005fcd44	add	x0, sp, #0x8
00000000005fcd48	bl	__ZN5ccSetD1Ev
00000000005fcd4c	tbnz	w20, #0x0, 0x5fcd58
00000000005fcd50	add	x27, x27, #0xd8
00000000005fcd54	b	0x5fcc44
00000000005fcd58	mov	w8, #0x1
00000000005fcd5c	bic	w0, w8, w26
00000000005fcd60	ldp	x29, x30, [sp, #0xb0]
00000000005fcd64	ldp	x20, x19, [sp, #0xa0]
00000000005fcd68	ldp	x22, x21, [sp, #0x90]
00000000005fcd6c	ldp	x24, x23, [sp, #0x80]
00000000005fcd70	ldp	x26, x25, [sp, #0x70]
00000000005fcd74	ldp	x28, x27, [sp, #0x60]
00000000005fcd78	add	sp, sp, #0xc0
00000000005fcd7c	ret
00000000005fcd80	b	0x5fcd8c
00000000005fcd84	b	0x5fcd8c
00000000005fcd88	b	0x5fcd8c
00000000005fcd8c	mov	x19, x0
00000000005fcd90	add	x0, sp, #0x8
00000000005fcd94	bl	__ZN5ccSetD1Ev
00000000005fcd98	mov	x0, x19
00000000005fcd9c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ABASI::StartIntoFragment(ABASI::FragmentState&)`

- **符号原名**：`__ZN5ABASI17StartIntoFragmentERNS_13FragmentStateE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：167 行

```asm
00000000005f9264	sub	sp, sp, #0xd0
00000000005f9268	stp	x28, x27, [sp, #0x70]
00000000005f926c	stp	x26, x25, [sp, #0x80]
00000000005f9270	stp	x24, x23, [sp, #0x90]
00000000005f9274	stp	x22, x21, [sp, #0xa0]
00000000005f9278	stp	x20, x19, [sp, #0xb0]
00000000005f927c	stp	x29, x30, [sp, #0xc0]
00000000005f9280	add	x29, sp, #0xc0
00000000005f9284	mov	x19, x1
00000000005f9288	mov	x20, x0
00000000005f928c	ldr	x8, [x0, #0x78]
00000000005f9290	ldrsw	x9, [x8, #0xb88]
00000000005f9294	ldr	x8, [x8, #0xd20]
00000000005f9298	ldr	w21, [x8, x9, lsl #2]
00000000005f929c	add	x22, x0, #0x90
00000000005f92a0	add	x0, sp, #0x18
00000000005f92a4	mov	x1, x22
00000000005f92a8	bl	__ZN5ccSetC1ERKS_
00000000005f92ac	add	x1, sp, #0x18
00000000005f92b0	mov	x0, x20
00000000005f92b4	bl	__ZN5ABASI20RestrictTargetDomainER5ccSet
00000000005f92b8	tbz	w0, #0x0, 0x5f9484
00000000005f92bc	add	x0, sp, #0x18
00000000005f92c0	mov	w1, #-0x1
00000000005f92c4	bl	__ZNK5ccSet7NextMemEi
00000000005f92c8	mov	x23, x0
00000000005f92cc	mov	w27, #0x0
00000000005f92d0	add	x8, x20, #0xe8
00000000005f92d4	str	x8, [sp, #0x8]
00000000005f92d8	cmn	w23, #0x1
00000000005f92dc	b.eq	0x5f9484
00000000005f92e0	ldr	x0, [x20, #0x78]
00000000005f92e4	mov	x1, x21
00000000005f92e8	mov	x2, x23
00000000005f92ec	bl	__ZNK9AbasQuery9AtomMatchEii
00000000005f92f0	tbz	w0, #0x0, 0x5f9470
00000000005f92f4	ldr	x0, [x20, #0x78]
00000000005f92f8	ldr	x8, [x0]
00000000005f92fc	ldr	x8, [x8, #0x180]
00000000005f9300	blr	x8
00000000005f9304	mov	x25, x0
00000000005f9308	ldr	x8, [x20, #0x80]
00000000005f930c	ldr	x0, [x8, #0x118]
00000000005f9310	ldr	x8, [x0]
00000000005f9314	ldr	x8, [x8, #0x180]
00000000005f9318	blr	x8
00000000005f931c	mov	x3, x0
00000000005f9320	ldr	w8, [x20, #0x1b8]
00000000005f9324	and	w4, w8, #0x1
00000000005f9328	mov	x0, x21
00000000005f932c	mov	x1, x25
00000000005f9330	mov	x2, x23
00000000005f9334	mov	w5, #0x1
00000000005f9338	bl	__Z29MoleculePropertiesMatchByAtomiRKNSt3__16vectorIP18ccMoleculePropertyNS_9allocatorIS2_EEEEiS7_bb
00000000005f933c	cbz	w0, 0x5f9470
00000000005f9340	ldr	x25, [x20, #0x78]
00000000005f9344	ldrsw	x28, [x25, #0xb88]
00000000005f9348	add	w8, w28, #0x1
00000000005f934c	str	w8, [x25, #0xb88]
00000000005f9350	ldr	w26, [x25, #0xb8c]
00000000005f9354	ldr	x8, [x25, #0xd38]
00000000005f9358	str	w23, [x8, x28, lsl #2]
00000000005f935c	ldr	x8, [x25, #0xdf8]
00000000005f9360	str	w21, [x8, w23, sxtw #2]
00000000005f9364	add	x0, x25, #0xb10
00000000005f9368	mov	x1, x23
00000000005f936c	mov	w2, #0x1
00000000005f9370	bl	__ZN5ccSet6SetMemEib
00000000005f9374	ldr	x0, [x20, #0x78]
00000000005f9378	ldrsw	x8, [x0, #0xb88]
00000000005f937c	ldr	x9, [x0, #0x8b0]
00000000005f9380	add	x8, x9, x8, lsl #3
00000000005f9384	ldur	w8, [x8, #-0x8]
00000000005f9388	tbnz	w8, #0x1f, 0x5f939c
00000000005f938c	bl	__ZN9AbasQuery15TreatCheckpointEv
00000000005f9390	strh	wzr, [sp, #0x16]
00000000005f9394	tbnz	w0, #0x0, 0x5f93a0
00000000005f9398	b	0x5f93b8
00000000005f939c	strh	wzr, [sp, #0x16]
00000000005f93a0	add	x2, sp, #0x17
00000000005f93a4	add	x3, sp, #0x16
00000000005f93a8	mov	x0, x20
00000000005f93ac	mov	x1, x19
00000000005f93b0	bl	__ZN5ABASI13ssMapFragmentERNS_13FragmentStateERbS2_
00000000005f93b4	tbnz	w0, #0x0, 0x5f94c4
00000000005f93b8	ldrb	w8, [x20, #0x1f3]
00000000005f93bc	cbnz	w8, 0x5f94b4
00000000005f93c0	ldrb	w8, [sp, #0x16]
00000000005f93c4	cmp	w8, #0x0
00000000005f93c8	cset	w24, ne
00000000005f93cc	ldrb	w8, [sp, #0x17]
00000000005f93d0	cbz	w8, 0x5f93f0
00000000005f93d4	ldrb	w8, [x20, #0x1f1]
00000000005f93d8	cbz	w8, 0x5f93f0
00000000005f93dc	ldr	x0, [x20, #0x78]
00000000005f93e0	add	x3, x0, #0xd38
00000000005f93e4	add	x2, sp, #0x18
00000000005f93e8	mov	x1, x21
00000000005f93ec	bl	__ZN9AbasQuery18PareStartingTAtomsEiR5ccSetRKNSt3__16vectorIiNS2_9allocatorIiEEEE
00000000005f93f0	orr	w27, w24, w27
00000000005f93f4	tbnz	w27, #0x0, 0x5f9408
00000000005f93f8	ldr	x0, [x19, #0x8]
00000000005f93fc	cbz	x0, 0x5f9408
00000000005f9400	ldr	x1, [x19]
00000000005f9404	bl	__ZN5ABASI13FragmentState9SavedData25RestoreSavedStoichiometryERS_
00000000005f9408	sxtw	x8, w23
00000000005f940c	ldr	x9, [x20, #0x78]
00000000005f9410	ldr	x10, [x9, #0xdf8]
00000000005f9414	mov	w11, #-0x1
00000000005f9418	str	w11, [x10, x8, lsl #2]
00000000005f941c	add	x0, x9, #0xb10
00000000005f9420	mov	x1, x23
00000000005f9424	mov	w2, #0x0
00000000005f9428	bl	__ZN5ccSet6SetMemEib
00000000005f942c	ldrb	w8, [x20, #0x140]
00000000005f9430	cbz	w8, 0x5f9468
00000000005f9434	ldrb	w8, [x20, #0x141]
00000000005f9438	cbz	w8, 0x5f9468
00000000005f943c	ldr	x8, [x20, #0x78]
00000000005f9440	add	x1, x8, #0xb10
00000000005f9444	mov	x0, x22
00000000005f9448	bl	__ZNK5ccSet8ContainsERKS_
00000000005f944c	cbz	w0, 0x5f94b4
00000000005f9450	ldr	x8, [x20, #0x78]
00000000005f9454	add	x1, x8, #0xab8
00000000005f9458	ldr	x0, [sp, #0x8]
00000000005f945c	bl	__ZNK5ccSet8ContainsERKS_
00000000005f9460	cbz	w0, 0x5f94b4
00000000005f9464	strb	wzr, [x20, #0x141]
00000000005f9468	str	w26, [x25, #0xb8c]
00000000005f946c	str	w28, [x25, #0xb88]
00000000005f9470	add	x0, sp, #0x18
00000000005f9474	mov	x1, x23
00000000005f9478	bl	__ZNK5ccSet7NextMemEi
00000000005f947c	mov	x23, x0
00000000005f9480	b	0x5f92d8
00000000005f9484	mov	w19, #0x0
00000000005f9488	add	x0, sp, #0x18
00000000005f948c	bl	__ZN5ccSetD1Ev
00000000005f9490	mov	x0, x19
00000000005f9494	ldp	x29, x30, [sp, #0xc0]
00000000005f9498	ldp	x20, x19, [sp, #0xb0]
00000000005f949c	ldp	x22, x21, [sp, #0xa0]
00000000005f94a0	ldp	x24, x23, [sp, #0x90]
00000000005f94a4	ldp	x26, x25, [sp, #0x80]
00000000005f94a8	ldp	x28, x27, [sp, #0x70]
00000000005f94ac	add	sp, sp, #0xd0
00000000005f94b0	ret
00000000005f94b4	mov	w19, #0x0
00000000005f94b8	str	w26, [x25, #0xb8c]
00000000005f94bc	str	w28, [x25, #0xb88]
00000000005f94c0	b	0x5f9488
00000000005f94c4	mov	w19, #0x1
00000000005f94c8	b	0x5f9488
00000000005f94cc	b	0x5f94ec
00000000005f94d0	b	0x5f94ec
00000000005f94d4	b	0x5f94dc
00000000005f94d8	b	0x5f94dc
00000000005f94dc	mov	x19, x0
00000000005f94e0	str	w26, [x25, #0xb8c]
00000000005f94e4	str	w28, [x25, #0xb88]
00000000005f94e8	b	0x5f94f0
00000000005f94ec	mov	x19, x0
00000000005f94f0	add	x0, sp, #0x18
00000000005f94f4	bl	__ZN5ccSetD1Ev
00000000005f94f8	mov	x0, x19
00000000005f94fc	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ABASI::PrepNewT()`

- **符号原名**：`__ZN5ABASI8PrepNewTEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：162 行

```asm
00000000005f72e8	sub	sp, sp, #0x120
00000000005f72ec	stp	d9, d8, [sp, #0xc0]
00000000005f72f0	stp	x28, x27, [sp, #0xd0]
00000000005f72f4	stp	x24, x23, [sp, #0xe0]
00000000005f72f8	stp	x22, x21, [sp, #0xf0]
00000000005f72fc	stp	x20, x19, [sp, #0x100]
00000000005f7300	stp	x29, x30, [sp, #0x110]
00000000005f7304	add	x29, sp, #0x110
00000000005f7308	mov	x19, x0
00000000005f730c	ldp	x20, x8, [x0, #0x58]
00000000005f7310	cmp	x20, x8
00000000005f7314	b.eq	0x5f7344
00000000005f7318	ldr	x0, [x20]
00000000005f731c	ldr	x8, [x0]
00000000005f7320	ldr	x8, [x8, #0x1a0]
00000000005f7324	blr	x8
00000000005f7328	mov	x21, x0
00000000005f732c	cbnz	w0, 0x5f7348
00000000005f7330	add	x20, x20, #0x8
00000000005f7334	ldr	x8, [x19, #0x60]
00000000005f7338	cmp	x20, x8
00000000005f733c	b.ne	0x5f7318
00000000005f7340	b	0x5f7348
00000000005f7344	mov	w21, #0x0
00000000005f7348	add	x20, x19, #0x168
00000000005f734c	add	x22, x19, #0x170
00000000005f7350	ldr	x1, [x19, #0x170]
00000000005f7354	mov	x0, x20
00000000005f7358	bl	__ZNSt3__16__treeINS_12__value_typeI5ccSetdEENS_19__map_value_compareIS2_S3_NS_4lessIS2_EELb1EEENS_9allocatorIS3_EEE7destroyEPNS_11__tree_nodeIS3_PvEE
00000000005f735c	stp	xzr, xzr, [x19, #0x170]
00000000005f7360	str	x22, [x19, #0x168]
00000000005f7364	ldr	x8, [x19, #0x80]
00000000005f7368	ldr	x0, [x8, #0x118]
00000000005f736c	ldr	x8, [x0]
00000000005f7370	ldr	x8, [x8, #0x1a0]
00000000005f7374	blr	x8
00000000005f7378	tbnz	w0, #0x0, 0x5f7388
00000000005f737c	cbnz	w21, 0x5f7388
00000000005f7380	mov	w20, #0x0
00000000005f7384	b	0x5f7468
00000000005f7388	ldr	x8, [x19, #0x80]
00000000005f738c	ldr	x8, [x8, #0x118]
00000000005f7390	ldr	w1, [x8, #0x8]
00000000005f7394	add	x0, sp, #0x58
00000000005f7398	bl	__ZN5ccSetC1Ei
00000000005f739c	add	x0, sp, #0x58
00000000005f73a0	mov	w1, #-0x1
00000000005f73a4	bl	__ZN5ccSet4FillEi
00000000005f73a8	ldr	w8, [sp, #0xa8]
00000000005f73ac	cmn	w8, #0x1
00000000005f73b0	b.eq	0x5f745c
00000000005f73b4	mov	w23, #0x0
00000000005f73b8	mov	x24, sp
00000000005f73bc	adrp	x21, 941 ; 0x9a4000
00000000005f73c0	ldr	x21, [x21, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000005f73c4	add	x0, sp, #0x58
00000000005f73c8	mov	w1, #-0x1
00000000005f73cc	bl	__ZNK5ccSet7NextMemEi
00000000005f73d0	mov	x22, x0
00000000005f73d4	ldr	x8, [x19, #0x80]
00000000005f73d8	ldr	x0, [x8, #0x118]
00000000005f73dc	mov	x8, sp
00000000005f73e0	mov	x1, x22
00000000005f73e4	bl	__ZNK16ccMolOrMstSource19GetAtomsInAtomsFragEi
00000000005f73e8	ldr	x8, [x19, #0x80]
00000000005f73ec	ldr	x0, [x8, #0x118]
00000000005f73f0	ldr	x8, [x0]
00000000005f73f4	ldr	x8, [x8, #0x1a8]
00000000005f73f8	mov	x1, x22
00000000005f73fc	blr	x8
00000000005f7400	fmov	d8, d0
00000000005f7404	stur	x24, [x29, #-0x58]
00000000005f7408	mov	x1, sp
00000000005f740c	sub	x3, x29, #0x58
00000000005f7410	sub	x4, x29, #0x60
00000000005f7414	mov	x0, x20
00000000005f7418	mov	x2, x21
00000000005f741c	bl	__ZNSt3__16__treeINS_12__value_typeI5ccSetdEENS_19__map_value_compareIS2_S3_NS_4lessIS2_EELb1EEENS_9allocatorIS3_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSF_IJEEEEEENS_4pairINS_15__tree_iteratorIS3_PNS_11__tree_nodeIS3_PvEElEEbEERKT_DpOT0_
00000000005f7420	str	d8, [x0, #0x78]
00000000005f7424	add	x0, sp, #0x58
00000000005f7428	mov	x1, sp
00000000005f742c	bl	__ZN5ccSetmIERKS_
00000000005f7430	fcvtzs	w8, d8
00000000005f7434	scvtf	d0, w8
00000000005f7438	fcmp	d8, d0
00000000005f743c	csinc	w23, w23, wzr, eq
00000000005f7440	mov	x0, sp
00000000005f7444	bl	__ZN5ccSetD1Ev
00000000005f7448	ldr	w8, [sp, #0xa8]
00000000005f744c	cmn	w8, #0x1
00000000005f7450	b.ne	0x5f73c4
00000000005f7454	and	w20, w23, #0x1
00000000005f7458	b	0x5f7460
00000000005f745c	mov	w20, #0x0
00000000005f7460	add	x0, sp, #0x58
00000000005f7464	bl	__ZN5ccSetD1Ev
00000000005f7468	ldr	x21, [x19, #0x58]
00000000005f746c	ldr	x8, [x19, #0x60]
00000000005f7470	cmp	x21, x8
00000000005f7474	b.eq	0x5f748c
00000000005f7478	ldr	x0, [x21], #0x8
00000000005f747c	ldrb	w1, [x19, #0x145]
00000000005f7480	mov	x2, x20
00000000005f7484	bl	__ZN9AbasQuery8PrepNewTEbb
00000000005f7488	b	0x5f746c
00000000005f748c	add	x20, x19, #0x148
00000000005f7490	ldr	x8, [x19, #0x80]
00000000005f7494	ldr	x8, [x8, #0x118]
00000000005f7498	ldrsw	x1, [x8, #0x8]
00000000005f749c	mov	x0, x20
00000000005f74a0	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE6resizeEm
00000000005f74a4	ldr	x8, [x19, #0x80]
00000000005f74a8	ldr	x0, [x8, #0x118]
00000000005f74ac	ldrb	w8, [x19, #0x1b8]
00000000005f74b0	mov	w9, #0x9
00000000005f74b4	tst	w8, w9
00000000005f74b8	b.eq	0x5f74d8
00000000005f74bc	ldr	w8, [x0, #0x8]
00000000005f74c0	cmp	w8, #0x1
00000000005f74c4	b.lt	0x5f7524
00000000005f74c8	ldr	x0, [x20]
00000000005f74cc	lsl	x1, x8, #2
00000000005f74d0	bl	0x889454 ; symbol stub for: _bzero
00000000005f74d4	b	0x5f7524
00000000005f74d8	ldr	x8, [x0]
00000000005f74dc	ldr	x8, [x8, #0x130]
00000000005f74e0	mov	x1, x20
00000000005f74e4	blr	x8
00000000005f74e8	ldr	x8, [x19, #0x80]
00000000005f74ec	add	x0, x8, #0x8
00000000005f74f0	mov	w1, #-0x1
00000000005f74f4	bl	__ZNK5ccSet7NextMemEi
00000000005f74f8	cmn	w0, #0x1
00000000005f74fc	b.eq	0x5f7524
00000000005f7500	mov	x1, x0
00000000005f7504	ldr	x8, [x19, #0x148]
00000000005f7508	str	wzr, [x8, w1, sxtw #2]
00000000005f750c	ldr	x8, [x19, #0x80]
00000000005f7510	add	x0, x8, #0x8
00000000005f7514	bl	__ZNK5ccSet7NextMemEi
00000000005f7518	mov	x1, x0
00000000005f751c	cmn	w0, #0x1
00000000005f7520	b.ne	0x5f7504
00000000005f7524	ldp	x29, x30, [sp, #0x110]
00000000005f7528	ldp	x20, x19, [sp, #0x100]
00000000005f752c	ldp	x22, x21, [sp, #0xf0]
00000000005f7530	ldp	x24, x23, [sp, #0xe0]
00000000005f7534	ldp	x28, x27, [sp, #0xd0]
00000000005f7538	ldp	d9, d8, [sp, #0xc0]
00000000005f753c	add	sp, sp, #0x120
00000000005f7540	ret
00000000005f7544	b	0x5f754c
00000000005f7548	b	0x5f754c
00000000005f754c	mov	x19, x0
00000000005f7550	b	0x5f7560
00000000005f7554	mov	x19, x0
00000000005f7558	mov	x0, sp
00000000005f755c	bl	__ZN5ccSetD1Ev
00000000005f7560	add	x0, sp, #0x58
00000000005f7564	bl	__ZN5ccSetD1Ev
00000000005f7568	mov	x0, x19
00000000005f756c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ABASI::FragmentState::SavedData::SavedData(ABASI&)`

- **符号原名**：`__ZN5ABASI13FragmentState9SavedDataC2ERS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：143 行

```asm
0000000000606400	stp	x28, x27, [sp, #-0x60]!
0000000000606404	stp	x26, x25, [sp, #0x10]
0000000000606408	stp	x24, x23, [sp, #0x20]
000000000060640c	stp	x22, x21, [sp, #0x30]
0000000000606410	stp	x20, x19, [sp, #0x40]
0000000000606414	stp	x29, x30, [sp, #0x50]
0000000000606418	add	x29, sp, #0x50
000000000060641c	mov	x24, x1
0000000000606420	mov	x19, x0
0000000000606424	mov	w1, #-0x1
0000000000606428	bl	__ZN5ccSetC1Ei
000000000060642c	add	x20, x0, #0x58
0000000000606430	mov	x0, x20
0000000000606434	mov	w1, #-0x1
0000000000606438	bl	__ZN5ccSetC1Ei
000000000060643c	add	x21, x19, #0xb0
0000000000606440	mov	x0, x21
0000000000606444	mov	w1, #-0x1
0000000000606448	bl	__ZN5ccSetC1Ei
000000000060644c	add	x22, x19, #0x108
0000000000606450	mov	x0, x22
0000000000606454	mov	w1, #-0x1
0000000000606458	bl	__ZN5ccSetC1Ei
000000000060645c	add	x23, x19, #0x160
0000000000606460	mov	x0, x23
0000000000606464	mov	w1, #-0x1
0000000000606468	bl	__ZN5ccSetC1Ei
000000000060646c	add	x25, x19, #0x1c8
0000000000606470	add	x26, x19, #0x1e0
0000000000606474	movi.2d	v0, #0000000000000000
0000000000606478	stp	q0, q0, [x25, #0x10]
000000000060647c	str	q0, [x25]
0000000000606480	ldr	x8, [x24, #0x78]
0000000000606484	add	x1, x8, #0xba0
0000000000606488	mov	x0, x19
000000000060648c	bl	__ZN5ccSetaSERKS_
0000000000606490	ldr	x8, [x24, #0x78]
0000000000606494	add	x1, x8, #0xbf8
0000000000606498	mov	x0, x20
000000000060649c	bl	__ZN5ccSetaSERKS_
00000000006064a0	ldr	x8, [x24, #0x78]
00000000006064a4	add	x9, x19, #0x1b8
00000000006064a8	ldr	d0, [x8, #0xa58]
00000000006064ac	ldr	d1, [x8, #0xb98]
00000000006064b0	mov.d	v0[1], v1[0]
00000000006064b4	str	q0, [x9]
00000000006064b8	add	x1, x8, #0xb10
00000000006064bc	mov	x0, x22
00000000006064c0	bl	__ZN5ccSetaSERKS_
00000000006064c4	ldr	x8, [x24, #0x78]
00000000006064c8	add	x1, x8, #0xa60
00000000006064cc	mov	x0, x23
00000000006064d0	bl	__ZN5ccSetaSERKS_
00000000006064d4	ldr	x8, [x24, #0x78]
00000000006064d8	add	x1, x8, #0xab8
00000000006064dc	add	x0, x8, #0xa60
00000000006064e0	bl	__ZN5ccSetpLERKS_
00000000006064e4	ldr	x8, [x24, #0x78]
00000000006064e8	add	x9, x8, #0xdf8
00000000006064ec	cmp	x25, x9
00000000006064f0	b.eq	0x606510
00000000006064f4	ldr	x1, [x8, #0xdf8]
00000000006064f8	ldr	x2, [x8, #0xe00]
00000000006064fc	sub	x8, x2, x1
0000000000606500	asr	x3, x8, #2
0000000000606504	mov	x0, x25
0000000000606508	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE18__assign_with_sizeB8ue170006IPiS5_EEvT_T0_l
000000000060650c	ldr	x8, [x24, #0x78]
0000000000606510	add	x1, x8, #0xab8
0000000000606514	mov	x0, x21
0000000000606518	bl	__ZN5ccSetaSERKS_
000000000060651c	ldrb	w8, [x24, #0x145]
0000000000606520	cbnz	w8, 0x606588
0000000000606524	ldr	x0, [x24, #0x78]
0000000000606528	ldr	x8, [x0]
000000000060652c	ldr	x8, [x8, #0x1a0]
0000000000606530	blr	x8
0000000000606534	cbz	w0, 0x606568
0000000000606538	mov	w0, #0x18
000000000060653c	bl	0x889298 ; symbol stub for: __Znwm
0000000000606540	mov	x27, x0
0000000000606544	ldr	x8, [x24, #0x78]
0000000000606548	stp	xzr, xzr, [x0, #0x8]
000000000060654c	str	xzr, [x0]
0000000000606550	ldr	x1, [x8, #0xb68]
0000000000606554	ldr	x2, [x8, #0xb70]
0000000000606558	sub	x8, x2, x1
000000000060655c	asr	x3, x8, #3
0000000000606560	bl	__ZNSt3__16vectorIdNS_9allocatorIdEEE16__init_with_sizeB8ue170006IPdS5_EEvT_T0_m
0000000000606564	str	x27, [x19, #0x1e8]
0000000000606568	ldr	x8, [x24, #0x178]
000000000060656c	cbz	x8, 0x606588
0000000000606570	mov	w0, #0x18
0000000000606574	bl	0x889298 ; symbol stub for: __Znwm
0000000000606578	mov	x27, x0
000000000060657c	add	x1, x24, #0x168
0000000000606580	bl	__ZNSt3__13mapI5ccSetdNS_4lessIS1_EENS_9allocatorINS_4pairIKS1_dEEEEEC2B8ue170006ERKS9_
0000000000606584	str	x27, [x19, #0x1f0]
0000000000606588	add	x1, x24, #0x28
000000000060658c	mov	x0, x26
0000000000606590	bl	__ZN18EnhancedStereoDataaSERKS_
0000000000606594	ldr	w8, [x24, #0x70]
0000000000606598	str	w8, [x19, #0x1f8]
000000000060659c	mov	x0, x19
00000000006065a0	ldp	x29, x30, [sp, #0x50]
00000000006065a4	ldp	x20, x19, [sp, #0x40]
00000000006065a8	ldp	x22, x21, [sp, #0x30]
00000000006065ac	ldp	x24, x23, [sp, #0x20]
00000000006065b0	ldp	x26, x25, [sp, #0x10]
00000000006065b4	ldp	x28, x27, [sp], #0x60
00000000006065b8	ret
00000000006065bc	b	0x6065c0
00000000006065c0	mov	x24, x0
00000000006065c4	mov	x0, x27
00000000006065c8	bl	0x889280 ; symbol stub for: __ZdlPv
00000000006065cc	b	0x6065f4
00000000006065d0	mov	x24, x0
00000000006065d4	b	0x606614
00000000006065d8	mov	x24, x0
00000000006065dc	b	0x60661c
00000000006065e0	mov	x24, x0
00000000006065e4	b	0x606624
00000000006065e8	mov	x24, x0
00000000006065ec	b	0x60662c
00000000006065f0	mov	x24, x0
00000000006065f4	mov	x0, x26
00000000006065f8	bl	__Z13DeleteAndNullI23EnhancedStereoData_ImplEvRPT_
00000000006065fc	ldr	x0, [x25]
0000000000606600	cbz	x0, 0x60660c
0000000000606604	str	x0, [x19, #0x1d0]
0000000000606608	bl	0x889280 ; symbol stub for: __ZdlPv
000000000060660c	mov	x0, x23
0000000000606610	bl	__ZN5ccSetD1Ev
0000000000606614	mov	x0, x22
0000000000606618	bl	__ZN5ccSetD1Ev
000000000060661c	mov	x0, x21
0000000000606620	bl	__ZN5ccSetD1Ev
0000000000606624	mov	x0, x20
0000000000606628	bl	__ZN5ccSetD1Ev
000000000060662c	mov	x0, x19
0000000000606630	bl	__ZN5ccSetD1Ev
0000000000606634	mov	x0, x24
0000000000606638	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ABASI::ssMatches(ccAbasTargetInfo const&, bool (*)(AbasHitMapPerComponent const&, void*), void*, ccSet const*, ccSet const*, bool)`

- **符号原名**：`__ZN5ABASI9ssMatchesERK16ccAbasTargetInfoPFbRK22AbasHitMapPerComponentPvES6_PK5ccSetSB_b`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：142 行

```asm
00000000005f7570	stp	x28, x27, [sp, #-0x60]!
00000000005f7574	stp	x26, x25, [sp, #0x10]
00000000005f7578	stp	x24, x23, [sp, #0x20]
00000000005f757c	stp	x22, x21, [sp, #0x30]
00000000005f7580	stp	x20, x19, [sp, #0x40]
00000000005f7584	stp	x29, x30, [sp, #0x50]
00000000005f7588	add	x29, sp, #0x50
00000000005f758c	mov	x20, x6
00000000005f7590	mov	x21, x5
00000000005f7594	mov	x22, x4
00000000005f7598	mov	x23, x3
00000000005f759c	mov	x24, x2
00000000005f75a0	mov	x25, x1
00000000005f75a4	mov	x19, x0
00000000005f75a8	ldrb	w8, [x0, #0x1b8]
00000000005f75ac	tbz	w8, #0x0, 0x5f7614
00000000005f75b0	ldp	x8, x9, [x19, #0x58]
00000000005f75b4	cmp	x8, x9
00000000005f75b8	b.eq	0x5f7614
00000000005f75bc	ldrb	w26, [x25, #0xf8]
00000000005f75c0	mov	x27, x8
00000000005f75c4	ldr	x28, [x19, #0x60]
00000000005f75c8	cmp	x8, x28
00000000005f75cc	b.eq	0x5f75fc
00000000005f75d0	ldr	x0, [x27]
00000000005f75d4	ldr	x8, [x0]
00000000005f75d8	ldr	x8, [x8, #0x190]
00000000005f75dc	blr	x8
00000000005f75e0	tbnz	w0, #0x0, 0x5f75fc
00000000005f75e4	ldr	x8, [x27]
00000000005f75e8	ldrb	w9, [x8, #0xe7d]
00000000005f75ec	cbnz	w9, 0x5f75fc
00000000005f75f0	ldrb	w9, [x8, #0xe7e]
00000000005f75f4	add	x8, x27, #0x8
00000000005f75f8	cbz	w9, 0x5f75c0
00000000005f75fc	cmp	x27, x28
00000000005f7600	cset	w8, eq
00000000005f7604	cmp	w26, #0x0
00000000005f7608	cset	w9, ne
00000000005f760c	eor	w8, w9, w8
00000000005f7610	tbz	w8, #0x0, 0x5f76ac
00000000005f7614	add	x26, x19, #0x1b8
00000000005f7618	ldr	x0, [x19, #0x80]
00000000005f761c	ldrb	w3, [x19, #0x20]
00000000005f7620	ldrb	w4, [x19, #0x21]
00000000005f7624	ldrb	w5, [x19, #0x142]
00000000005f7628	ldr	x8, [x0]
00000000005f762c	ldr	x8, [x8, #0x18]
00000000005f7630	mov	x1, x25
00000000005f7634	mov	x2, x26
00000000005f7638	blr	x8
00000000005f763c	cbz	w0, 0x5f76ac
00000000005f7640	ldr	w8, [x26]
00000000005f7644	mov	w9, #0x9
00000000005f7648	tst	w8, w9
00000000005f764c	b.eq	0x5f76cc
00000000005f7650	mov	w9, #0x2001
00000000005f7654	and	w8, w8, w9
00000000005f7658	cmp	w8, #0x2, lsl #12
00000000005f765c	b.eq	0x5f76cc
00000000005f7660	ldr	x8, [x19, #0x80]
00000000005f7664	ldr	x0, [x8, #0x118]
00000000005f7668	ldr	x8, [x0]
00000000005f766c	ldr	x8, [x8, #0x190]
00000000005f7670	blr	x8
00000000005f7674	cbz	w0, 0x5f768c
00000000005f7678	ldr	w8, [x26]
00000000005f767c	mov	w9, #0x4001
00000000005f7680	and	w8, w8, w9
00000000005f7684	cmp	w8, #0x4, lsl #12
00000000005f7688	b.eq	0x5f76cc
00000000005f768c	ldr	x8, [x19, #0x80]
00000000005f7690	ldr	x0, [x8, #0x118]
00000000005f7694	ldr	x8, [x0]
00000000005f7698	ldr	x8, [x8, #0x198]
00000000005f769c	blr	x8
00000000005f76a0	ldr	w8, [x19, #0x160]
00000000005f76a4	cmp	w0, w8
00000000005f76a8	b.le	0x5f76cc
00000000005f76ac	mov	w0, #0x0
00000000005f76b0	ldp	x29, x30, [sp, #0x50]
00000000005f76b4	ldp	x20, x19, [sp, #0x40]
00000000005f76b8	ldp	x22, x21, [sp, #0x30]
00000000005f76bc	ldp	x24, x23, [sp, #0x20]
00000000005f76c0	ldp	x26, x25, [sp, #0x10]
00000000005f76c4	ldp	x28, x27, [sp], #0x60
00000000005f76c8	ret
00000000005f76cc	mov	x0, x19
00000000005f76d0	bl	__ZN5ABASI8PrepNewTEv
00000000005f76d4	stp	x24, x23, [x19, #0x1d8]
00000000005f76d8	add	x23, x19, #0x90
00000000005f76dc	ldr	x8, [x19, #0x80]
00000000005f76e0	ldr	x8, [x8, #0x118]
00000000005f76e4	ldr	w1, [x8, #0x8]
00000000005f76e8	mov	x0, x23
00000000005f76ec	bl	__ZN5ccSet4FillEi
00000000005f76f0	cbz	x22, 0x5f7700
00000000005f76f4	mov	x0, x23
00000000005f76f8	mov	x1, x22
00000000005f76fc	bl	__ZN5ccSetaSERKS_
00000000005f7700	add	x23, x19, #0xe8
00000000005f7704	ldr	x8, [x19, #0x80]
00000000005f7708	ldr	x8, [x8, #0x118]
00000000005f770c	ldr	w1, [x8, #0xc]
00000000005f7710	mov	x0, x23
00000000005f7714	bl	__ZN5ccSet4FillEi
00000000005f7718	cbz	x21, 0x5f7728
00000000005f771c	mov	x0, x23
00000000005f7720	mov	x1, x21
00000000005f7724	bl	__ZN5ccSetaSERKS_
00000000005f7728	orr	x8, x22, x21
00000000005f772c	cmp	x8, #0x0
00000000005f7730	cset	w8, ne
00000000005f7734	strb	w8, [x19, #0x140]
00000000005f7738	strb	wzr, [x19, #0x141]
00000000005f773c	cbz	w20, 0x5f7748
00000000005f7740	mov	w8, #0x1
00000000005f7744	b	0x5f7768
00000000005f7748	ldrb	w9, [x19, #0x1f0]
00000000005f774c	cmp	w9, #0x0
00000000005f7750	cset	w9, eq
00000000005f7754	orr	w8, w8, w9
00000000005f7758	tbnz	w8, #0x0, 0x5f7764
00000000005f775c	ldr	x8, [x19, #0x1d8]
00000000005f7760	cbz	x8, 0x5f778c
00000000005f7764	mov	w8, #0x0
00000000005f7768	strb	w8, [x19, #0x1f1]
00000000005f776c	mov	x0, x19
00000000005f7770	ldp	x29, x30, [sp, #0x50]
00000000005f7774	ldp	x20, x19, [sp, #0x40]
00000000005f7778	ldp	x22, x21, [sp, #0x30]
00000000005f777c	ldp	x24, x23, [sp, #0x20]
00000000005f7780	ldp	x26, x25, [sp, #0x10]
00000000005f7784	ldp	x28, x27, [sp], #0x60
00000000005f7788	b	__ZN5ABASI7ssMatchEv
00000000005f778c	ldrb	w8, [x19, #0x180]
00000000005f7790	cbz	w8, 0x5f7740
00000000005f7794	ldr	x8, [x19, #0x80]
00000000005f7798	ldrb	w8, [x8, #0x120]
00000000005f779c	cmp	w8, #0x0
00000000005f77a0	cset	w8, eq
00000000005f77a4	b	0x5f7768
```

### `ABASI::ComputeStereoOfInterest_Q(ccMoleculeOrReaction const&, std::__1::map<ccMolecule const*, ccSet, std::__1::less<ccMolecule const*>, std::__1::allocator<std::__1::pair<ccMolecule const* const, ccSet>>>&, std::__1::map<ccMolecule const*, ccSet, std::__1::less<ccMolecule const*>, std::__1::allocator<std::__1::pair<ccMolecule const* const, ccSet>>>&)`

- **符号原名**：`__ZN5ABASI25ComputeStereoOfInterest_QERK20ccMoleculeOrReactionRNSt3__13mapIPK10ccMolecule5ccSetNS3_4lessIS7_EENS3_9allocatorINS3_4pairIKS7_S8_EEEEEESH_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：140 行

```asm
00000000005f4300	sub	sp, sp, #0x120
00000000005f4304	stp	x26, x25, [sp, #0xd0]
00000000005f4308	stp	x24, x23, [sp, #0xe0]
00000000005f430c	stp	x22, x21, [sp, #0xf0]
00000000005f4310	stp	x20, x19, [sp, #0x100]
00000000005f4314	stp	x29, x30, [sp, #0x110]
00000000005f4318	add	x29, sp, #0x110
00000000005f431c	mov	x19, x3
00000000005f4320	mov	x20, x2
00000000005f4324	mov	x21, x1
00000000005f4328	mov	x22, x0
00000000005f432c	ldr	x8, [x1]
00000000005f4330	ldr	x8, [x8, #0xd0]
00000000005f4334	mov	x0, x1
00000000005f4338	mov	x1, #0x0
00000000005f433c	blr	x8
00000000005f4340	stur	x0, [x29, #-0x58]
00000000005f4344	cbz	x0, 0x5f44ec
00000000005f4348	sub	x25, x29, #0x58
00000000005f434c	adrp	x23, 944 ; 0x9a4000
00000000005f4350	ldr	x23, [x23, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000005f4354	bl	__ZNK10ccMolecule9GetStereoEv
00000000005f4358	add	x24, x0, #0x38
00000000005f435c	str	x25, [sp, #0x60]
00000000005f4360	sub	x1, x29, #0x58
00000000005f4364	add	x3, sp, #0x60
00000000005f4368	add	x4, sp, #0x8
00000000005f436c	mov	x0, x20
00000000005f4370	mov	x2, x23
00000000005f4374	bl	__ZNSt3__16__treeINS_12__value_typeIPK10ccMolecule5ccSetEENS_19__map_value_compareIS4_S6_NS_4lessIS4_EELb1EEENS_9allocatorIS6_EEE25__emplace_unique_key_argsIS4_JRKNS_21piecewise_construct_tENS_5tupleIJRKS4_EEENSI_IJEEEEEENS_4pairINS_15__tree_iteratorIS6_PNS_11__tree_nodeIS6_PvEElEEbEERKT_DpOT0_
00000000005f4378	add	x0, x0, #0x28
00000000005f437c	mov	x1, x24
00000000005f4380	bl	__ZN5ccSetaSERKS_
00000000005f4384	ldur	x0, [x29, #-0x58]
00000000005f4388	bl	__ZNK10ccMolecule5GetPDEv
00000000005f438c	mov	x24, x0
00000000005f4390	ldur	x0, [x29, #-0x58]
00000000005f4394	bl	__ZNK10ccMolecule9GetStereoEv
00000000005f4398	add	x0, x0, #0x1c8
00000000005f439c	add	x1, x24, #0x9c8
00000000005f43a0	add	x8, sp, #0x60
00000000005f43a4	bl	__ZNK5ccSetanERKS_
00000000005f43a8	str	x25, [sp, #0x8]
00000000005f43ac	sub	x1, x29, #0x58
00000000005f43b0	add	x3, sp, #0x8
00000000005f43b4	sub	x4, x29, #0x48
00000000005f43b8	mov	x0, x19
00000000005f43bc	mov	x2, x23
00000000005f43c0	bl	__ZNSt3__16__treeINS_12__value_typeIPK10ccMolecule5ccSetEENS_19__map_value_compareIS4_S6_NS_4lessIS4_EELb1EEENS_9allocatorIS6_EEE25__emplace_unique_key_argsIS4_JRKNS_21piecewise_construct_tENS_5tupleIJRKS4_EEENSI_IJEEEEEENS_4pairINS_15__tree_iteratorIS6_PNS_11__tree_nodeIS6_PvEElEEbEERKT_DpOT0_
00000000005f43c4	add	x0, x0, #0x28
00000000005f43c8	add	x1, sp, #0x60
00000000005f43cc	bl	__ZN5ccSetaSERKS_
00000000005f43d0	add	x0, sp, #0x60
00000000005f43d4	bl	__ZN5ccSetD1Ev
00000000005f43d8	ldrh	w8, [x22, #0x8a]
00000000005f43dc	ldur	x0, [x29, #-0x58]
00000000005f43e0	cmp	w8, #0x30
00000000005f43e4	b.hi	0x5f43f0
00000000005f43e8	bl	__ZNK10ccMolecule16GetAromaticBondsEv
00000000005f43ec	b	0x5f43f8
00000000005f43f0	mov	w1, #0x1
00000000005f43f4	bl	__ZNK10ccMolecule29GetCyclicallyAlternatingBondsEb
00000000005f43f8	mov	x24, x0
00000000005f43fc	str	x25, [sp, #0x60]
00000000005f4400	sub	x1, x29, #0x58
00000000005f4404	add	x3, sp, #0x60
00000000005f4408	add	x4, sp, #0x8
00000000005f440c	mov	x0, x19
00000000005f4410	mov	x2, x23
00000000005f4414	bl	__ZNSt3__16__treeINS_12__value_typeIPK10ccMolecule5ccSetEENS_19__map_value_compareIS4_S6_NS_4lessIS4_EELb1EEENS_9allocatorIS6_EEE25__emplace_unique_key_argsIS4_JRKNS_21piecewise_construct_tENS_5tupleIJRKS4_EEENSI_IJEEEEEENS_4pairINS_15__tree_iteratorIS6_PNS_11__tree_nodeIS6_PvEElEEbEERKT_DpOT0_
00000000005f4418	add	x0, x0, #0x28
00000000005f441c	mov	x1, x24
00000000005f4420	bl	__ZN5ccSetmIERKS_
00000000005f4424	ldrb	w8, [x22, #0x1b8]
00000000005f4428	tbz	w8, #0x2, 0x5f44d0
00000000005f442c	ldur	x0, [x29, #-0x58]
00000000005f4430	mov	w1, #0x10000
00000000005f4434	mov	w2, #0x0
00000000005f4438	bl	__ZNK10ccMolecule11GetSymmetryEjt
00000000005f443c	mov	x24, x0
00000000005f4440	add	x0, sp, #0x60
00000000005f4444	mov	w1, #-0x1
00000000005f4448	bl	__ZN5ccSetC1Ei
00000000005f444c	add	x0, sp, #0x8
00000000005f4450	mov	w1, #-0x1
00000000005f4454	bl	__ZN5ccSetC1Ei
00000000005f4458	ldur	x0, [x29, #-0x58]
00000000005f445c	bl	__ZNK10ccMolecule9GetStereoEv
00000000005f4460	add	x2, sp, #0x60
00000000005f4464	add	x3, sp, #0x8
00000000005f4468	mov	x1, x24
00000000005f446c	bl	__ZNK8ccStereo23FindIncapableBySymmetryERK10ccSymmetryR5ccSetS4_
00000000005f4470	stur	x25, [x29, #-0x48]
00000000005f4474	sub	x1, x29, #0x58
00000000005f4478	sub	x3, x29, #0x48
00000000005f447c	sub	x4, x29, #0x50
00000000005f4480	mov	x0, x20
00000000005f4484	mov	x2, x23
00000000005f4488	bl	__ZNSt3__16__treeINS_12__value_typeIPK10ccMolecule5ccSetEENS_19__map_value_compareIS4_S6_NS_4lessIS4_EELb1EEENS_9allocatorIS6_EEE25__emplace_unique_key_argsIS4_JRKNS_21piecewise_construct_tENS_5tupleIJRKS4_EEENSI_IJEEEEEENS_4pairINS_15__tree_iteratorIS6_PNS_11__tree_nodeIS6_PvEElEEbEERKT_DpOT0_
00000000005f448c	add	x0, x0, #0x28
00000000005f4490	add	x1, sp, #0x60
00000000005f4494	bl	__ZN5ccSetmIERKS_
00000000005f4498	stur	x25, [x29, #-0x48]
00000000005f449c	sub	x1, x29, #0x58
00000000005f44a0	sub	x3, x29, #0x48
00000000005f44a4	sub	x4, x29, #0x50
00000000005f44a8	mov	x0, x19
00000000005f44ac	mov	x2, x23
00000000005f44b0	bl	__ZNSt3__16__treeINS_12__value_typeIPK10ccMolecule5ccSetEENS_19__map_value_compareIS4_S6_NS_4lessIS4_EELb1EEENS_9allocatorIS6_EEE25__emplace_unique_key_argsIS4_JRKNS_21piecewise_construct_tENS_5tupleIJRKS4_EEENSI_IJEEEEEENS_4pairINS_15__tree_iteratorIS6_PNS_11__tree_nodeIS6_PvEElEEbEERKT_DpOT0_
00000000005f44b4	add	x0, x0, #0x28
00000000005f44b8	add	x1, sp, #0x8
00000000005f44bc	bl	__ZN5ccSetmIERKS_
00000000005f44c0	add	x0, sp, #0x8
00000000005f44c4	bl	__ZN5ccSetD1Ev
00000000005f44c8	add	x0, sp, #0x60
00000000005f44cc	bl	__ZN5ccSetD1Ev
00000000005f44d0	ldur	x1, [x29, #-0x58]
00000000005f44d4	ldr	x8, [x21]
00000000005f44d8	ldr	x8, [x8, #0xd0]
00000000005f44dc	mov	x0, x21
00000000005f44e0	blr	x8
00000000005f44e4	stur	x0, [x29, #-0x58]
00000000005f44e8	cbnz	x0, 0x5f4354
00000000005f44ec	ldp	x29, x30, [sp, #0x110]
00000000005f44f0	ldp	x20, x19, [sp, #0x100]
00000000005f44f4	ldp	x22, x21, [sp, #0xf0]
00000000005f44f8	ldp	x24, x23, [sp, #0xe0]
00000000005f44fc	ldp	x26, x25, [sp, #0xd0]
00000000005f4500	add	sp, sp, #0x120
00000000005f4504	ret
00000000005f4508	b	0x5f450c
00000000005f450c	mov	x19, x0
00000000005f4510	b	0x5f4520
00000000005f4514	mov	x19, x0
00000000005f4518	add	x0, sp, #0x8
00000000005f451c	bl	__ZN5ccSetD1Ev
00000000005f4520	add	x0, sp, #0x60
00000000005f4524	bl	__ZN5ccSetD1Ev
00000000005f4528	mov	x0, x19
00000000005f452c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ABASI::VerifyEntireHit()`

- **符号原名**：`__ZN5ABASI15VerifyEntireHitEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：140 行

```asm
00000000005ff888	stp	x28, x27, [sp, #-0x60]!
00000000005ff88c	stp	x26, x25, [sp, #0x10]
00000000005ff890	stp	x24, x23, [sp, #0x20]
00000000005ff894	stp	x22, x21, [sp, #0x30]
00000000005ff898	stp	x20, x19, [sp, #0x40]
00000000005ff89c	stp	x29, x30, [sp, #0x50]
00000000005ff8a0	add	x29, sp, #0x50
00000000005ff8a4	ldp	x21, x8, [x0, #0x58]
00000000005ff8a8	cmp	x21, x8
00000000005ff8ac	b.eq	0x5ffa90
00000000005ff8b0	mov	x19, x0
00000000005ff8b4	ldr	x20, [x21]
00000000005ff8b8	mov	x0, x20
00000000005ff8bc	bl	__ZN9AbasQuery18Check3dConstraintsEv
00000000005ff8c0	cbz	w0, 0x5ffa9c
00000000005ff8c4	ldr	x8, [x20]
00000000005ff8c8	ldr	x8, [x8, #0x170]
00000000005ff8cc	mov	x0, x20
00000000005ff8d0	blr	x8
00000000005ff8d4	ldp	x8, x9, [x0]
00000000005ff8d8	cmp	x8, x9
00000000005ff8dc	b.eq	0x5ff91c
00000000005ff8e0	ldrh	w8, [x19, #0x8a]
00000000005ff8e4	cmp	w8, #0x2d
00000000005ff8e8	b.hi	0x5ff91c
00000000005ff8ec	ldr	x8, [x19, #0x80]
00000000005ff8f0	ldr	x0, [x8, #0x118]
00000000005ff8f4	ldr	x8, [x0]
00000000005ff8f8	ldr	x8, [x8, #0x1c0]
00000000005ff8fc	blr	x8
00000000005ff900	ldr	x8, [x0]
00000000005ff904	ldr	x8, [x8, #0xb0]
00000000005ff908	mov	x1, #0x0
00000000005ff90c	mov	x2, #0x0
00000000005ff910	blr	x8
00000000005ff914	cmn	w0, #0x1
00000000005ff918	b.eq	0x5ffa98
00000000005ff91c	ldr	x0, [x21]
00000000005ff920	ldr	x8, [x0]
00000000005ff924	ldr	x8, [x8, #0x1a0]
00000000005ff928	blr	x8
00000000005ff92c	cbz	w0, 0x5ff938
00000000005ff930	ldrb	w8, [x19, #0x145]
00000000005ff934	cbz	w8, 0x5ff94c
00000000005ff938	add	x21, x21, #0x8
00000000005ff93c	ldr	x8, [x19, #0x60]
00000000005ff940	cmp	x21, x8
00000000005ff944	b.ne	0x5ff8b4
00000000005ff948	b	0x5ff9a0
00000000005ff94c	ldr	x0, [x21]
00000000005ff950	ldr	x8, [x0]
00000000005ff954	ldr	x8, [x8, #0x198]
00000000005ff958	blr	x8
00000000005ff95c	sxtw	x9, w0
00000000005ff960	ldr	x8, [x21]
00000000005ff964	ldr	x10, [x8, #0xb70]
00000000005ff968	ldr	x8, [x8, #0xb68]
00000000005ff96c	sub	x10, x10, x8
00000000005ff970	asr	x10, x10, #3
00000000005ff974	cmp	x10, w0, sxtw
00000000005ff978	csel	x9, x10, x9, lo
00000000005ff97c	cmp	x9, #0x1
00000000005ff980	b.lt	0x5ff938
00000000005ff984	ldr	d0, [x8]
00000000005ff988	fcmp	d0, #0.0
00000000005ff98c	b.gt	0x5ffa98
00000000005ff990	add	x8, x8, #0x8
00000000005ff994	subs	x9, x9, #0x1
00000000005ff998	b.ne	0x5ff984
00000000005ff99c	b	0x5ff938
00000000005ff9a0	ldr	x22, [x19, #0x58]
00000000005ff9a4	cmp	x22, x21
00000000005ff9a8	b.eq	0x5ffa90
00000000005ff9ac	ldr	x8, [x22]
00000000005ff9b0	ldr	w9, [x8, #0xb88]
00000000005ff9b4	cmp	w9, #0x1
00000000005ff9b8	b.lt	0x5ffa7c
00000000005ff9bc	mov	x23, #0x0
00000000005ff9c0	ldr	x9, [x8, #0xd20]
00000000005ff9c4	ldrsw	x24, [x9, x23, lsl #2]
00000000005ff9c8	ldr	x25, [x8, #0x850]
00000000005ff9cc	add	x26, x25, x24, lsl #3
00000000005ff9d0	ldr	w9, [x26]
00000000005ff9d4	cbz	w9, 0x5ffa68
00000000005ff9d8	ldr	x8, [x8, #0xd38]
00000000005ff9dc	ldr	w1, [x8, x23, lsl #2]
00000000005ff9e0	ldr	x8, [x19, #0x80]
00000000005ff9e4	ldr	x0, [x8, #0x118]
00000000005ff9e8	ldr	x8, [x0]
00000000005ff9ec	ldr	x8, [x8, #0x60]
00000000005ff9f0	blr	x8
00000000005ff9f4	mov	x20, x0
00000000005ff9f8	mov	w1, #-0x1
00000000005ff9fc	bl	__ZNK5ccSet7NextMemEi
00000000005ffa00	cmn	w0, #0x1
00000000005ffa04	b.eq	0x5ffa48
00000000005ffa08	mov	x21, x0
00000000005ffa0c	mov	w27, #0x0
00000000005ffa10	ldr	x8, [x19, #0x80]
00000000005ffa14	ldr	x0, [x8, #0x118]
00000000005ffa18	ldr	x8, [x0]
00000000005ffa1c	ldr	x8, [x8, #0x18]
00000000005ffa20	mov	x1, x21
00000000005ffa24	blr	x8
00000000005ffa28	add	w27, w27, w0
00000000005ffa2c	mov	x0, x20
00000000005ffa30	mov	x1, x21
00000000005ffa34	bl	__ZNK5ccSet7NextMemEi
00000000005ffa38	mov	x21, x0
00000000005ffa3c	cmn	w0, #0x1
00000000005ffa40	b.ne	0x5ffa10
00000000005ffa44	b	0x5ffa4c
00000000005ffa48	mov	w27, #0x0
00000000005ffa4c	add	x8, x25, x24, lsl #3
00000000005ffa50	ldr	w9, [x26]
00000000005ffa54	ldr	w8, [x8, #0x4]
00000000005ffa58	cmp	w27, w9
00000000005ffa5c	ccmp	w27, w8, #0x0, ge
00000000005ffa60	b.gt	0x5ffa98
00000000005ffa64	ldr	x8, [x22]
00000000005ffa68	add	x23, x23, #0x1
00000000005ffa6c	ldrsw	x9, [x8, #0xb88]
00000000005ffa70	cmp	x23, x9
00000000005ffa74	b.lt	0x5ff9c0
00000000005ffa78	ldr	x21, [x19, #0x60]
00000000005ffa7c	add	x22, x22, #0x8
00000000005ffa80	mov	w0, #0x1
00000000005ffa84	cmp	x22, x21
00000000005ffa88	b.ne	0x5ff9ac
00000000005ffa8c	b	0x5ffa9c
00000000005ffa90	mov	w0, #0x1
00000000005ffa94	b	0x5ffa9c
00000000005ffa98	mov	w0, #0x0
00000000005ffa9c	ldp	x29, x30, [sp, #0x50]
00000000005ffaa0	ldp	x20, x19, [sp, #0x40]
00000000005ffaa4	ldp	x22, x21, [sp, #0x30]
00000000005ffaa8	ldp	x24, x23, [sp, #0x20]
00000000005ffaac	ldp	x26, x25, [sp, #0x10]
00000000005ffab0	ldp	x28, x27, [sp], #0x60
00000000005ffab4	ret
```

### `ABASI::VerifyFragHit_Stoichiometry(double&, int&, int&)`

- **符号原名**：`__ZN5ABASI27VerifyFragHit_StoichiometryERdRiS1_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：136 行

```asm
00000000005fcda8	sub	sp, sp, #0xd0
00000000005fcdac	stp	d11, d10, [sp, #0x70]
00000000005fcdb0	stp	d9, d8, [sp, #0x80]
00000000005fcdb4	stp	x24, x23, [sp, #0x90]
00000000005fcdb8	stp	x22, x21, [sp, #0xa0]
00000000005fcdbc	stp	x20, x19, [sp, #0xb0]
00000000005fcdc0	stp	x29, x30, [sp, #0xc0]
00000000005fcdc4	add	x29, sp, #0xc0
00000000005fcdc8	mov	x22, x3
00000000005fcdcc	mov	x21, x2
00000000005fcdd0	mov	x19, x1
00000000005fcdd4	mov	x20, x0
00000000005fcdd8	ldr	x0, [x0, #0x78]
00000000005fcddc	ldr	x8, [x0]
00000000005fcde0	ldr	x8, [x8, #0x1a0]
00000000005fcde4	blr	x8
00000000005fcde8	tbnz	w0, #0x0, 0x5fcdf4
00000000005fcdec	ldr	x8, [x20, #0x178]
00000000005fcdf0	cbz	x8, 0x5fcdfc
00000000005fcdf4	ldrb	w8, [x20, #0x145]
00000000005fcdf8	cbz	w8, 0x5fce20
00000000005fcdfc	mov	w0, #0x1
00000000005fce00	ldp	x29, x30, [sp, #0xc0]
00000000005fce04	ldp	x20, x19, [sp, #0xb0]
00000000005fce08	ldp	x22, x21, [sp, #0xa0]
00000000005fce0c	ldp	x24, x23, [sp, #0x90]
00000000005fce10	ldp	d9, d8, [sp, #0x80]
00000000005fce14	ldp	d11, d10, [sp, #0x70]
00000000005fce18	add	sp, sp, #0xd0
00000000005fce1c	ret
00000000005fce20	ldr	x8, [x20, #0x78]
00000000005fce24	ldrsw	x11, [x8, #0xa58]
00000000005fce28	ldr	x9, [x8, #0xd20]
00000000005fce2c	ldr	w10, [x9, x11, lsl #2]
00000000005fce30	str	w10, [x21]
00000000005fce34	ldr	x10, [x8, #0xd38]
00000000005fce38	ldr	w1, [x10, x11, lsl #2]
00000000005fce3c	str	w1, [x22]
00000000005fce40	ldr	w12, [x21]
00000000005fce44	cmn	w12, #0x1
00000000005fce48	b.eq	0x5fce54
00000000005fce4c	cmn	w1, #0x1
00000000005fce50	b.ne	0x5fce88
00000000005fce54	add	x11, x11, #0x1
00000000005fce58	ldrsw	x12, [x8, #0xb88]
00000000005fce5c	cmp	x11, x12
00000000005fce60	b.ge	0x5fcdfc
00000000005fce64	ldr	w12, [x9, x11, lsl #2]
00000000005fce68	str	w12, [x21]
00000000005fce6c	ldr	w1, [x10, x11, lsl #2]
00000000005fce70	str	w1, [x22]
00000000005fce74	ldr	w12, [x21]
00000000005fce78	add	x11, x11, #0x1
00000000005fce7c	cmn	w12, #0x1
00000000005fce80	ccmn	w1, #0x1, #0x4, ne
00000000005fce84	b.eq	0x5fce58
00000000005fce88	ldr	x8, [x20, #0x80]
00000000005fce8c	ldr	x0, [x8, #0x118]
00000000005fce90	add	x8, sp, #0x8
00000000005fce94	bl	__ZNK16ccMolOrMstSource19GetAtomsInAtomsFragEi
00000000005fce98	ldr	x0, [x20, #0x78]
00000000005fce9c	ldr	x8, [x0]
00000000005fcea0	ldr	x8, [x8, #0x1a0]
00000000005fcea4	blr	x8
00000000005fcea8	fmov	d8, #1.00000000
00000000005fceac	cbz	w0, 0x5fceec
00000000005fceb0	ldr	x8, [x20, #0x78]
00000000005fceb4	ldr	w21, [x21]
00000000005fceb8	ldr	x0, [x8, #0x458]
00000000005fcebc	bl	__ZNK5ccAdj11GetFragInfoEv
00000000005fcec0	mov	x1, x21
00000000005fcec4	bl	__ZNK10ccFragInfo15GetAtomsFragNumEi
00000000005fcec8	sxtw	x22, w0
00000000005fcecc	ldr	x8, [x20, #0x78]
00000000005fced0	ldr	x9, [x8, #0xb70]
00000000005fced4	ldr	x8, [x8, #0xb68]
00000000005fced8	sub	x9, x9, x8
00000000005fcedc	asr	x9, x9, #3
00000000005fcee0	cmn	w0, #0x1
00000000005fcee4	ccmp	x9, x22, #0x0, ne
00000000005fcee8	b.hi	0x5fcefc
00000000005fceec	mov	x22, #-0x1
00000000005fcef0	mov	w23, #0x1
00000000005fcef4	fmov	d9, #1.00000000
00000000005fcef8	b	0x5fcf04
00000000005fcefc	mov	w23, #0x0
00000000005fcf00	ldr	d9, [x8, x22, lsl #3]
00000000005fcf04	add	x21, x20, #0x168
00000000005fcf08	ldr	x8, [x20, #0x178]
00000000005fcf0c	cbz	x8, 0x5fcf38
00000000005fcf10	add	x8, sp, #0x8
00000000005fcf14	stur	x8, [x29, #-0x58]
00000000005fcf18	adrp	x2, 936 ; 0x9a4000
00000000005fcf1c	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000005fcf20	add	x1, sp, #0x8
00000000005fcf24	sub	x3, x29, #0x58
00000000005fcf28	add	x4, sp, #0x60
00000000005fcf2c	mov	x0, x21
00000000005fcf30	bl	__ZNSt3__16__treeINS_12__value_typeI5ccSetdEENS_19__map_value_compareIS2_S3_NS_4lessIS2_EELb1EEENS_9allocatorIS3_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSF_IJEEEEEENS_4pairINS_15__tree_iteratorIS3_PNS_11__tree_nodeIS3_PvEElEEbEERKT_DpOT0_
00000000005fcf34	ldr	d8, [x0, #0x78]
00000000005fcf38	fcmp	d8, d9
00000000005fcf3c	fcsel	d0, d8, d9, mi
00000000005fcf40	str	d0, [x19]
00000000005fcf44	tbnz	w23, #0x0, 0x5fcf5c
00000000005fcf48	ldr	x8, [x20, #0x78]
00000000005fcf4c	ldr	x8, [x8, #0xb68]
00000000005fcf50	ldr	d1, [x8, x22, lsl #3]
00000000005fcf54	fsub	d0, d1, d0
00000000005fcf58	str	d0, [x8, x22, lsl #3]
00000000005fcf5c	ldr	x8, [x20, #0x178]
00000000005fcf60	cbz	x8, 0x5fcf98
00000000005fcf64	ldr	d10, [x19]
00000000005fcf68	add	x8, sp, #0x8
00000000005fcf6c	stur	x8, [x29, #-0x58]
00000000005fcf70	adrp	x2, 936 ; 0x9a4000
00000000005fcf74	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000005fcf78	add	x1, sp, #0x8
00000000005fcf7c	sub	x3, x29, #0x58
00000000005fcf80	add	x4, sp, #0x60
00000000005fcf84	mov	x0, x21
00000000005fcf88	bl	__ZNSt3__16__treeINS_12__value_typeI5ccSetdEENS_19__map_value_compareIS2_S3_NS_4lessIS2_EELb1EEENS_9allocatorIS3_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJRKS2_EEENSF_IJEEEEEENS_4pairINS_15__tree_iteratorIS3_PNS_11__tree_nodeIS3_PvEElEEbEERKT_DpOT0_
00000000005fcf8c	ldr	d0, [x0, #0x78]
00000000005fcf90	fsub	d0, d0, d10
00000000005fcf94	str	d0, [x0, #0x78]
00000000005fcf98	add	x0, sp, #0x8
00000000005fcf9c	bl	__ZN5ccSetD1Ev
00000000005fcfa0	fcmp	d8, d9
00000000005fcfa4	b.pl	0x5fcdfc
00000000005fcfa8	mov	w0, #0x0
00000000005fcfac	b	0x5fce00
00000000005fcfb0	b	0x5fcfb4
00000000005fcfb4	mov	x19, x0
00000000005fcfb8	add	x0, sp, #0x8
00000000005fcfbc	bl	__ZN5ccSetD1Ev
00000000005fcfc0	mov	x0, x19
00000000005fcfc4	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ABASI::VerifyFragmentAndAdvanceToNext(bool&, bool&)`

- **符号原名**：`__ZN5ABASI30VerifyFragmentAndAdvanceToNextERbS0_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：114 行

```asm
00000000005fb2ec	sub	sp, sp, #0xc0
00000000005fb2f0	stp	d9, d8, [sp, #0x80]
00000000005fb2f4	stp	x22, x21, [sp, #0x90]
00000000005fb2f8	stp	x20, x19, [sp, #0xa0]
00000000005fb2fc	stp	x29, x30, [sp, #0xb0]
00000000005fb300	add	x29, sp, #0xb0
00000000005fb304	mov	x21, x2
00000000005fb308	mov	x20, x1
00000000005fb30c	mov	x19, x0
00000000005fb310	ldr	x0, [x0, #0x78]
00000000005fb314	bl	__ZN9AbasQuery21VerifyFragHit_OneFragEv
00000000005fb318	cbz	w0, 0x5fb390
00000000005fb31c	ldr	x0, [x19, #0x78]
00000000005fb320	ldr	w8, [x0, #0xb80]
00000000005fb324	add	w22, w8, #0x1
00000000005fb328	ldr	x8, [x0]
00000000005fb32c	ldr	x8, [x8, #0x198]
00000000005fb330	blr	x8
00000000005fb334	cmp	w22, w0
00000000005fb338	b.ne	0x5fb348
00000000005fb33c	mov	x0, x19
00000000005fb340	bl	__ZN5ABASI40VerifyComponentHit_RxnCentersAndTopologyEv
00000000005fb344	cbz	w0, 0x5fb390
00000000005fb348	stur	xzr, [x29, #-0x48]
00000000005fb34c	mov	w8, #-0x1
00000000005fb350	stp	w8, w8, [x29, #-0x50]
00000000005fb354	sub	x1, x29, #0x48
00000000005fb358	sub	x2, x29, #0x4c
00000000005fb35c	sub	x3, x29, #0x50
00000000005fb360	mov	x0, x19
00000000005fb364	bl	__ZN5ABASI27VerifyFragHit_StoichiometryERdRiS1_
00000000005fb368	tbz	w0, #0x0, 0x5fb398
00000000005fb36c	mov	w8, #0x1
00000000005fb370	strb	w8, [x20]
00000000005fb374	mov	x0, x19
00000000005fb378	bl	__ZNK5ABASI20AllFragmentsExaminedEv
00000000005fb37c	cbz	w0, 0x5fb3a8
00000000005fb380	mov	x0, x19
00000000005fb384	mov	x1, x21
00000000005fb388	bl	__ZN5ABASI26VerifyAndFinalizeEntireHitEPb
00000000005fb38c	b	0x5fb3b0
00000000005fb390	mov	w20, #0x0
00000000005fb394	b	0x5fb484
00000000005fb398	mov	w20, #0x0
00000000005fb39c	mov	w8, #0x1
00000000005fb3a0	strb	w8, [x21]
00000000005fb3a4	b	0x5fb484
00000000005fb3a8	mov	x0, x19
00000000005fb3ac	bl	__ZN5ABASI21AdvanceToNextFragmentEv
00000000005fb3b0	mov	x20, x0
00000000005fb3b4	cbnz	w0, 0x5fb484
00000000005fb3b8	ldur	d8, [x29, #-0x48]
00000000005fb3bc	fcmp	d8, #0.0
00000000005fb3c0	b.eq	0x5fb484
00000000005fb3c4	ldur	w22, [x29, #-0x4c]
00000000005fb3c8	cmn	w22, #0x1
00000000005fb3cc	b.eq	0x5fb484
00000000005fb3d0	ldur	w21, [x29, #-0x50]
00000000005fb3d4	cmn	w21, #0x1
00000000005fb3d8	b.eq	0x5fb484
00000000005fb3dc	ldr	x0, [x19, #0x78]
00000000005fb3e0	ldr	x8, [x0]
00000000005fb3e4	ldr	x8, [x8, #0x1a0]
00000000005fb3e8	blr	x8
00000000005fb3ec	cbz	w0, 0x5fb42c
00000000005fb3f0	ldr	x8, [x19, #0x78]
00000000005fb3f4	ldr	x0, [x8, #0x458]
00000000005fb3f8	bl	__ZNK5ccAdj11GetFragInfoEv
00000000005fb3fc	mov	x1, x22
00000000005fb400	bl	__ZNK10ccFragInfo15GetAtomsFragNumEi
00000000005fb404	sxtw	x8, w0
00000000005fb408	ldr	x9, [x19, #0x78]
00000000005fb40c	ldr	x10, [x9, #0xb70]
00000000005fb410	ldr	x9, [x9, #0xb68]
00000000005fb414	sub	x10, x10, x9
00000000005fb418	cmp	x8, x10, asr #3
00000000005fb41c	b.hs	0x5fb42c
00000000005fb420	ldr	d0, [x9, x8, lsl #3]
00000000005fb424	fadd	d0, d8, d0
00000000005fb428	str	d0, [x9, x8, lsl #3]
00000000005fb42c	ldr	x8, [x19, #0x178]
00000000005fb430	cbz	x8, 0x5fb484
00000000005fb434	add	x22, x19, #0x168
00000000005fb438	ldr	x8, [x19, #0x80]
00000000005fb43c	ldr	x0, [x8, #0x118]
00000000005fb440	add	x19, sp, #0x8
00000000005fb444	add	x8, sp, #0x8
00000000005fb448	mov	x1, x21
00000000005fb44c	bl	__ZNK16ccMolOrMstSource19GetAtomsInAtomsFragEi
00000000005fb450	stur	x19, [x29, #-0x38]
00000000005fb454	adrp	x2, 937 ; 0x9a4000
00000000005fb458	ldr	x2, [x2, #0x730] ; literal pool symbol address: __ZNSt3__119piecewise_constructE
00000000005fb45c	add	x1, sp, #0x8
00000000005fb460	sub	x3, x29, #0x38
00000000005fb464	sub	x4, x29, #0x40
00000000005fb468	mov	x0, x22
00000000005fb46c	bl	__ZNSt3__16__treeINS_12__value_typeI5ccSetdEENS_19__map_value_compareIS2_S3_NS_4lessIS2_EELb1EEENS_9allocatorIS3_EEE25__emplace_unique_key_argsIS2_JRKNS_21piecewise_construct_tENS_5tupleIJOS2_EEENSF_IJEEEEEENS_4pairINS_15__tree_iteratorIS3_PNS_11__tree_nodeIS3_PvEElEEbEERKT_DpOT0_
00000000005fb470	ldr	d0, [x0, #0x78]
00000000005fb474	fadd	d0, d8, d0
00000000005fb478	str	d0, [x0, #0x78]
00000000005fb47c	add	x0, sp, #0x8
00000000005fb480	bl	__ZN5ccSetD1Ev
00000000005fb484	mov	x0, x20
00000000005fb488	ldp	x29, x30, [sp, #0xb0]
00000000005fb48c	ldp	x20, x19, [sp, #0xa0]
00000000005fb490	ldp	x22, x21, [sp, #0x90]
00000000005fb494	ldp	d9, d8, [sp, #0x80]
00000000005fb498	add	sp, sp, #0xc0
00000000005fb49c	ret
00000000005fb4a0	mov	x19, x0
00000000005fb4a4	add	x0, sp, #0x8
00000000005fb4a8	bl	__ZN5ccSetD1Ev
00000000005fb4ac	mov	x0, x19
00000000005fb4b0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ABASI::ssMatches(ccMoleculeOrReaction const&, bool (*)(AbasHitMapPerComponent const&, void*), void*, ccSet const*, ccSet const*, bool)`

- **符号原名**：`__ZN5ABASI9ssMatchesERK20ccMoleculeOrReactionPFbRK22AbasHitMapPerComponentPvES6_PK5ccSetSB_b`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：112 行

```asm
00000000005f7c8c	stp	x26, x25, [sp, #-0x50]!
00000000005f7c90	stp	x24, x23, [sp, #0x10]
00000000005f7c94	stp	x22, x21, [sp, #0x20]
00000000005f7c98	stp	x20, x19, [sp, #0x30]
00000000005f7c9c	stp	x29, x30, [sp, #0x40]
00000000005f7ca0	add	x29, sp, #0x40
00000000005f7ca4	mov	x20, x6
00000000005f7ca8	mov	x21, x5
00000000005f7cac	mov	x22, x4
00000000005f7cb0	mov	x23, x3
00000000005f7cb4	mov	x24, x2
00000000005f7cb8	mov	x19, x0
00000000005f7cbc	ldr	x0, [x0, #0x80]
00000000005f7cc0	add	x25, x19, #0x1b8
00000000005f7cc4	ldrb	w4, [x19, #0x20]
00000000005f7cc8	ldrb	w5, [x19, #0x21]
00000000005f7ccc	ldrh	w6, [x19, #0x8a]
00000000005f7cd0	ldrb	w7, [x19, #0x142]
00000000005f7cd4	ldr	x8, [x0]
00000000005f7cd8	ldr	x8, [x8, #0x10]
00000000005f7cdc	mov	w2, #0x1
00000000005f7ce0	mov	x3, x25
00000000005f7ce4	blr	x8
00000000005f7ce8	cbz	w0, 0x5f7d58
00000000005f7cec	ldr	w8, [x25]
00000000005f7cf0	mov	w9, #0x9
00000000005f7cf4	tst	w8, w9
00000000005f7cf8	b.eq	0x5f7d74
00000000005f7cfc	mov	w9, #0x2001
00000000005f7d00	and	w8, w8, w9
00000000005f7d04	cmp	w8, #0x2, lsl #12
00000000005f7d08	b.eq	0x5f7d74
00000000005f7d0c	ldr	x8, [x19, #0x80]
00000000005f7d10	ldr	x0, [x8, #0x118]
00000000005f7d14	ldr	x8, [x0]
00000000005f7d18	ldr	x8, [x8, #0x190]
00000000005f7d1c	blr	x8
00000000005f7d20	cbz	w0, 0x5f7d38
00000000005f7d24	ldr	w8, [x25]
00000000005f7d28	mov	w9, #0x4001
00000000005f7d2c	and	w8, w8, w9
00000000005f7d30	cmp	w8, #0x4, lsl #12
00000000005f7d34	b.eq	0x5f7d74
00000000005f7d38	ldr	x8, [x19, #0x80]
00000000005f7d3c	ldr	x0, [x8, #0x118]
00000000005f7d40	ldr	x8, [x0]
00000000005f7d44	ldr	x8, [x8, #0x198]
00000000005f7d48	blr	x8
00000000005f7d4c	ldr	w8, [x19, #0x160]
00000000005f7d50	cmp	w0, w8
00000000005f7d54	b.le	0x5f7d74
00000000005f7d58	mov	w0, #0x0
00000000005f7d5c	ldp	x29, x30, [sp, #0x40]
00000000005f7d60	ldp	x20, x19, [sp, #0x30]
00000000005f7d64	ldp	x22, x21, [sp, #0x20]
00000000005f7d68	ldp	x24, x23, [sp, #0x10]
00000000005f7d6c	ldp	x26, x25, [sp], #0x50
00000000005f7d70	ret
00000000005f7d74	mov	x0, x19
00000000005f7d78	bl	__ZN5ABASI8PrepNewTEv
00000000005f7d7c	stp	x24, x23, [x19, #0x1d8]
00000000005f7d80	add	x23, x19, #0x90
00000000005f7d84	ldr	x8, [x19, #0x80]
00000000005f7d88	ldr	x8, [x8, #0x118]
00000000005f7d8c	ldr	w1, [x8, #0x8]
00000000005f7d90	mov	x0, x23
00000000005f7d94	bl	__ZN5ccSet4FillEi
00000000005f7d98	cbz	x22, 0x5f7da8
00000000005f7d9c	mov	x0, x23
00000000005f7da0	mov	x1, x22
00000000005f7da4	bl	__ZN5ccSetaSERKS_
00000000005f7da8	add	x23, x19, #0xe8
00000000005f7dac	ldr	x8, [x19, #0x80]
00000000005f7db0	ldr	x8, [x8, #0x118]
00000000005f7db4	ldr	w1, [x8, #0xc]
00000000005f7db8	mov	x0, x23
00000000005f7dbc	bl	__ZN5ccSet4FillEi
00000000005f7dc0	cbz	x21, 0x5f7dd0
00000000005f7dc4	mov	x0, x23
00000000005f7dc8	mov	x1, x21
00000000005f7dcc	bl	__ZN5ccSetaSERKS_
00000000005f7dd0	orr	x8, x22, x21
00000000005f7dd4	cmp	x8, #0x0
00000000005f7dd8	cset	w8, ne
00000000005f7ddc	strb	w8, [x19, #0x140]
00000000005f7de0	cbz	w20, 0x5f7dec
00000000005f7de4	mov	w8, #0x1
00000000005f7de8	b	0x5f7e0c
00000000005f7dec	ldrb	w9, [x19, #0x1f0]
00000000005f7df0	cmp	w9, #0x0
00000000005f7df4	cset	w9, eq
00000000005f7df8	orr	w8, w8, w9
00000000005f7dfc	tbnz	w8, #0x0, 0x5f7e08
00000000005f7e00	ldr	x8, [x19, #0x1d8]
00000000005f7e04	cbz	x8, 0x5f7e30
00000000005f7e08	mov	w8, #0x0
00000000005f7e0c	strb	w8, [x19, #0x1f1]
00000000005f7e10	strb	wzr, [x19, #0x141]
00000000005f7e14	mov	x0, x19
00000000005f7e18	ldp	x29, x30, [sp, #0x40]
00000000005f7e1c	ldp	x20, x19, [sp, #0x30]
00000000005f7e20	ldp	x22, x21, [sp, #0x20]
00000000005f7e24	ldp	x24, x23, [sp, #0x10]
00000000005f7e28	ldp	x26, x25, [sp], #0x50
00000000005f7e2c	b	__ZN5ABASI7ssMatchEv
00000000005f7e30	ldrb	w8, [x19, #0x180]
00000000005f7e34	cbz	w8, 0x5f7de4
00000000005f7e38	ldr	x8, [x19, #0x80]
00000000005f7e3c	ldrb	w8, [x8, #0x120]
00000000005f7e40	cmp	w8, #0x0
00000000005f7e44	cset	w8, eq
00000000005f7e48	b	0x5f7e0c
```

### `ABASI::FragmentState::IncrementFragment()`

- **符号原名**：`__ZN5ABASI13FragmentState17IncrementFragmentEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：80 行

```asm
00000000005f8eb0	stp	x20, x19, [sp, #-0x20]!
00000000005f8eb4	stp	x29, x30, [sp, #0x10]
00000000005f8eb8	add	x29, sp, #0x10
00000000005f8ebc	mov	x19, x0
00000000005f8ec0	ldr	x8, [x0]
00000000005f8ec4	ldr	w9, [x8, #0x70]
00000000005f8ec8	cbnz	w9, 0x5f8edc
00000000005f8ecc	ldr	x0, [x8, #0x78]
00000000005f8ed0	ldr	w8, [x0, #0xb80]
00000000005f8ed4	cmn	w8, #0x1
00000000005f8ed8	b.eq	0x5f8fac
00000000005f8edc	mov	w0, #0x200
00000000005f8ee0	bl	0x889298 ; symbol stub for: __Znwm
00000000005f8ee4	mov	x20, x0
00000000005f8ee8	ldr	x1, [x19]
00000000005f8eec	bl	__ZN5ABASI13FragmentState9SavedDataC2ERS_
00000000005f8ef0	str	x20, [x19, #0x8]
00000000005f8ef4	ldr	x8, [x19]
00000000005f8ef8	ldr	x0, [x8, #0x78]
00000000005f8efc	ldr	w8, [x0, #0xb80]
00000000005f8f00	add	w20, w8, #0x1
00000000005f8f04	str	w20, [x0, #0xb80]
00000000005f8f08	ldr	x8, [x0]
00000000005f8f0c	ldr	x8, [x8, #0x198]
00000000005f8f10	blr	x8
00000000005f8f14	ldr	x8, [x19]
00000000005f8f18	cmp	w20, w0
00000000005f8f1c	b.ge	0x5f8f2c
00000000005f8f20	ldr	x0, [x8, #0x78]
00000000005f8f24	ldr	w9, [x0, #0xb80]
00000000005f8f28	b	0x5f8f58
00000000005f8f2c	ldrsw	x9, [x8, #0x70]
00000000005f8f30	add	x10, x9, #0x1
00000000005f8f34	str	w10, [x8, #0x70]
00000000005f8f38	ldp	x11, x12, [x8, #0x58]
00000000005f8f3c	sub	x12, x12, x11
00000000005f8f40	cmp	x10, x12, asr #3
00000000005f8f44	b.hs	0x5f8f88
00000000005f8f48	mov	w9, #0x0
00000000005f8f4c	ldr	x0, [x11, x10, lsl #3]
00000000005f8f50	str	x0, [x8, #0x78]
00000000005f8f54	str	wzr, [x0, #0xb80]
00000000005f8f58	ldr	x8, [x0, #0xcd8]
00000000005f8f5c	sbfiz	x9, x9, #7, #32
00000000005f8f60	ldr	w8, [x8, x9]
00000000005f8f64	str	w8, [x0, #0xb84]
00000000005f8f68	bl	__ZNK9AbasQuery22IsCurrentFragmentEmptyEv
00000000005f8f6c	tbnz	w0, #0x0, 0x5f8ef4
00000000005f8f70	ldr	x0, [x19]
00000000005f8f74	ldr	x8, [x0, #0x28]!
00000000005f8f78	cbz	x8, 0x5f8f80
00000000005f8f7c	bl	__Z13DeleteAndNullI23EnhancedStereoData_ImplEvRPT_
00000000005f8f80	mov	w0, #0x1
00000000005f8f84	b	0x5f8fa0
00000000005f8f88	mov	w0, #0x0
00000000005f8f8c	ldr	x10, [x8, #0x78]
00000000005f8f90	ldr	w11, [x10, #0xb80]
00000000005f8f94	sub	w11, w11, #0x1
00000000005f8f98	str	w11, [x10, #0xb80]
00000000005f8f9c	str	w9, [x8, #0x70]
00000000005f8fa0	ldp	x29, x30, [sp, #0x10]
00000000005f8fa4	ldp	x20, x19, [sp], #0x20
00000000005f8fa8	ret
00000000005f8fac	ldr	x8, [x0]
00000000005f8fb0	ldr	x8, [x8, #0x198]
00000000005f8fb4	blr	x8
00000000005f8fb8	cmp	w0, #0x1
00000000005f8fbc	b.lt	0x5f8ef4
00000000005f8fc0	ldr	x8, [x19]
00000000005f8fc4	ldr	x0, [x8, #0x78]
00000000005f8fc8	ldr	x8, [x0]
00000000005f8fcc	ldr	x8, [x8, #0x1a0]
00000000005f8fd0	blr	x8
00000000005f8fd4	tbz	w0, #0x0, 0x5f8ef4
00000000005f8fd8	b	0x5f8edc
00000000005f8fdc	mov	x19, x0
00000000005f8fe0	mov	x0, x20
00000000005f8fe4	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005f8fe8	mov	x0, x19
00000000005f8fec	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ABASI::~ABASI()`

- **符号原名**：`__ZN5ABASID2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：67 行

```asm
00000000005f60ec	sub	sp, sp, #0x30
00000000005f60f0	stp	x20, x19, [sp, #0x10]
00000000005f60f4	stp	x29, x30, [sp, #0x20]
00000000005f60f8	add	x29, sp, #0x20
00000000005f60fc	mov	x19, x0
00000000005f6100	ldp	x20, x8, [x0, #0x58]
00000000005f6104	cmp	x20, x8
00000000005f6108	b.eq	0x5f6134
00000000005f610c	ldr	x0, [x20]
00000000005f6110	cbz	x0, 0x5f6124
00000000005f6114	ldr	x8, [x0]
00000000005f6118	ldr	x8, [x8, #0x220]
00000000005f611c	blr	x8
00000000005f6120	ldr	x8, [x19, #0x60]
00000000005f6124	add	x20, x20, #0x8
00000000005f6128	cmp	x20, x8
00000000005f612c	b.ne	0x5f610c
00000000005f6130	ldr	x20, [x19, #0x58]
00000000005f6134	str	x20, [x19, #0x60]
00000000005f6138	ldr	x0, [x19, #0x80]
00000000005f613c	cbz	x0, 0x5f614c
00000000005f6140	ldr	x8, [x0]
00000000005f6144	ldr	x8, [x8, #0x8]
00000000005f6148	blr	x8
00000000005f614c	str	xzr, [x19, #0x80]
00000000005f6150	ldrb	w8, [x19, #0x1f2]
00000000005f6154	cbz	w8, 0x5f616c
00000000005f6158	ldr	x0, [x19, #0x1e8]
00000000005f615c	cbz	x0, 0x5f616c
00000000005f6160	ldr	x8, [x0]
00000000005f6164	ldr	x8, [x8, #0x8]
00000000005f6168	blr	x8
00000000005f616c	add	x0, x19, #0x1a0
00000000005f6170	ldr	x1, [x19, #0x1a8]
00000000005f6174	bl	__ZNSt3__16__treeIPK10ccMoleculeNS_4lessIS3_EENS_9allocatorIS3_EEE7destroyEPNS_11__tree_nodeIS3_PvEE
00000000005f6178	add	x0, x19, #0x188
00000000005f617c	ldr	x1, [x19, #0x190]
00000000005f6180	bl	__ZNSt3__16__treeIPK10ccMoleculeNS_4lessIS3_EENS_9allocatorIS3_EEE7destroyEPNS_11__tree_nodeIS3_PvEE
00000000005f6184	add	x0, x19, #0x168
00000000005f6188	ldr	x1, [x19, #0x170]
00000000005f618c	bl	__ZNSt3__16__treeINS_12__value_typeI5ccSetdEENS_19__map_value_compareIS2_S3_NS_4lessIS2_EELb1EEENS_9allocatorIS3_EEE7destroyEPNS_11__tree_nodeIS3_PvEE
00000000005f6190	ldr	x0, [x19, #0x148]
00000000005f6194	cbz	x0, 0x5f61a0
00000000005f6198	str	x0, [x19, #0x150]
00000000005f619c	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005f61a0	add	x0, x19, #0xe8
00000000005f61a4	bl	__ZN5ccSetD1Ev
00000000005f61a8	add	x0, x19, #0x90
00000000005f61ac	bl	__ZN5ccSetD1Ev
00000000005f61b0	ldr	x0, [x19, #0x58]
00000000005f61b4	cbz	x0, 0x5f61c0
00000000005f61b8	str	x0, [x19, #0x60]
00000000005f61bc	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005f61c0	add	x0, x19, #0x40
00000000005f61c4	ldr	x1, [x19, #0x48]
00000000005f61c8	bl	__ZNSt3__16__treeINS_12__value_typeIPK10ccMoleculeP9AbasQueryEENS_19__map_value_compareIS4_S7_NS_4lessIS4_EELb1EEENS_9allocatorIS7_EEE7destroyEPNS_11__tree_nodeIS7_PvEE
00000000005f61cc	add	x0, x19, #0x28
00000000005f61d0	bl	__Z13DeleteAndNullI23EnhancedStereoData_ImplEvRPT_
00000000005f61d4	add	x8, x19, #0x8
00000000005f61d8	str	x8, [sp, #0x8]
00000000005f61dc	add	x0, sp, #0x8
00000000005f61e0	bl	__ZNSt3__16vectorI10AbasHitMapNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
00000000005f61e4	mov	x0, x19
00000000005f61e8	ldp	x29, x30, [sp, #0x20]
00000000005f61ec	ldp	x20, x19, [sp, #0x10]
00000000005f61f0	add	sp, sp, #0x30
00000000005f61f4	ret
```

### `ABASI::AdvanceToNextFragment()`

- **符号原名**：`__ZN5ABASI21AdvanceToNextFragmentEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：48 行

```asm
00000000005f8dc8	sub	sp, sp, #0x40
00000000005f8dcc	stp	x20, x19, [sp, #0x20]
00000000005f8dd0	stp	x29, x30, [sp, #0x30]
00000000005f8dd4	add	x29, sp, #0x30
00000000005f8dd8	mov	x19, x0
00000000005f8ddc	stp	x0, xzr, [sp]
00000000005f8de0	ldr	x8, [x0, #0x78]
00000000005f8de4	ldr	w9, [x8, #0xb80]
00000000005f8de8	ldr	w10, [x0, #0x70]
00000000005f8dec	stp	w9, w10, [sp, #0x10]
00000000005f8df0	ldr	w8, [x8, #0xb84]
00000000005f8df4	str	w8, [sp, #0x18]
00000000005f8df8	mov	x0, sp
00000000005f8dfc	bl	__ZN5ABASI13FragmentState17IncrementFragmentEv
00000000005f8e00	tbz	w0, #0x0, 0x5f8e40
00000000005f8e04	ldr	x0, [x19, #0x78]
00000000005f8e08	ldrb	w1, [x19, #0x145]
00000000005f8e0c	add	x2, x19, #0x168
00000000005f8e10	bl	__ZN9AbasQuery21SetUpNewFragmentStateEbRKNSt3__13mapI5ccSetdNS0_4lessIS2_EENS0_9allocatorINS0_4pairIKS2_dEEEEEE
00000000005f8e14	mov	x1, sp
00000000005f8e18	mov	x0, x19
00000000005f8e1c	bl	__ZN5ABASI17StartIntoFragmentERNS_13FragmentStateE
00000000005f8e20	cbz	w0, 0x5f8e54
00000000005f8e24	ldr	x0, [sp, #0x8]
00000000005f8e28	cbz	x0, 0x5f8e34
00000000005f8e2c	bl	__ZN5ABASI13FragmentState9SavedDataD2Ev
00000000005f8e30	bl	0x889280 ; symbol stub for: __ZdlPv
00000000005f8e34	str	xzr, [sp, #0x8]
00000000005f8e38	mov	w19, #0x1
00000000005f8e3c	b	0x5f8e58
00000000005f8e40	mov	x0, x19
00000000005f8e44	mov	x1, #0x0
00000000005f8e48	bl	__ZN5ABASI26VerifyAndFinalizeEntireHitEPb
00000000005f8e4c	mov	x19, x0
00000000005f8e50	b	0x5f8e58
00000000005f8e54	mov	w19, #0x0
00000000005f8e58	mov	x0, sp
00000000005f8e5c	bl	__ZN5ABASI13FragmentStateD2Ev
00000000005f8e60	mov	x0, x19
00000000005f8e64	ldp	x29, x30, [sp, #0x30]
00000000005f8e68	ldp	x20, x19, [sp, #0x20]
00000000005f8e6c	add	sp, sp, #0x40
00000000005f8e70	ret
00000000005f8e74	mov	x19, x0
00000000005f8e78	mov	x0, sp
00000000005f8e7c	bl	__ZN5ABASI13FragmentStateD2Ev
00000000005f8e80	mov	x0, x19
00000000005f8e84	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ABASI::FragmentState::SavedData::RestoreSavedData(ABASI&)`

- **符号原名**：`__ZN5ABASI13FragmentState9SavedData16RestoreSavedDataERS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：46 行

```asm
00000000006066e0	stp	x20, x19, [sp, #-0x20]!
00000000006066e4	stp	x29, x30, [sp, #0x10]
00000000006066e8	add	x29, sp, #0x10
00000000006066ec	mov	x19, x1
00000000006066f0	mov	x20, x0
00000000006066f4	ldr	x8, [x1, #0x78]
00000000006066f8	add	x0, x8, #0xba0
00000000006066fc	mov	x1, x20
0000000000606700	bl	__ZN5ccSetaSERKS_
0000000000606704	add	x1, x20, #0x58
0000000000606708	ldr	x8, [x19, #0x78]
000000000060670c	add	x0, x8, #0xbf8
0000000000606710	bl	__ZN5ccSetaSERKS_
0000000000606714	ldr	x8, [x19, #0x78]
0000000000606718	ldr	d0, [x20, #0x1b8]
000000000060671c	str	d0, [x8, #0xa58]
0000000000606720	ldr	d0, [x20, #0x1c0]
0000000000606724	str	d0, [x8, #0xb98]
0000000000606728	add	x1, x20, #0x108
000000000060672c	add	x0, x8, #0xb10
0000000000606730	bl	__ZN5ccSetaSERKS_
0000000000606734	add	x1, x20, #0x160
0000000000606738	ldr	x8, [x19, #0x78]
000000000060673c	add	x0, x8, #0xa60
0000000000606740	bl	__ZN5ccSetaSERKS_
0000000000606744	add	x9, x20, #0x1c8
0000000000606748	ldr	x8, [x19, #0x78]
000000000060674c	add	x0, x8, #0xdf8
0000000000606750	cmp	x0, x9
0000000000606754	b.eq	0x60676c
0000000000606758	ldp	x1, x2, [x20, #0x1c8]
000000000060675c	sub	x8, x2, x1
0000000000606760	asr	x3, x8, #2
0000000000606764	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEE18__assign_with_sizeB8ue170006IPiS5_EEvT_T0_l
0000000000606768	ldr	x8, [x19, #0x78]
000000000060676c	add	x1, x20, #0xb0
0000000000606770	add	x0, x8, #0xab8
0000000000606774	bl	__ZN5ccSetaSERKS_
0000000000606778	mov	x0, x20
000000000060677c	mov	x1, x19
0000000000606780	bl	__ZN5ABASI13FragmentState9SavedData25RestoreSavedStoichiometryERS_
0000000000606784	add	x1, x20, #0x1e0
0000000000606788	add	x0, x19, #0x28
000000000060678c	ldp	x29, x30, [sp, #0x10]
0000000000606790	ldp	x20, x19, [sp], #0x20
0000000000606794	b	__ZN18EnhancedStereoDataaSERKS_
```

### `ABASI::VerifyAndFinalizeEntireHit(bool*)`

- **符号原名**：`__ZN5ABASI26VerifyAndFinalizeEntireHitEPb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：36 行

```asm
00000000005f8ff0	stp	x20, x19, [sp, #-0x20]!
00000000005f8ff4	stp	x29, x30, [sp, #0x10]
00000000005f8ff8	add	x29, sp, #0x10
00000000005f8ffc	mov	x19, x0
00000000005f9000	ldrb	w8, [x0, #0x1b8]
00000000005f9004	mov	w9, #0x9
00000000005f9008	tst	w8, w9
00000000005f900c	b.eq	0x5f9020
00000000005f9010	mov	x20, x1
00000000005f9014	mov	x0, x19
00000000005f9018	bl	__ZN5ABASI32VerifyEntireHit_AllFragmentsUsedEv
00000000005f901c	tbz	w0, #0x0, 0x5f905c
00000000005f9020	mov	x0, x19
00000000005f9024	bl	__ZN5ABASI15VerifyEntireHitEv
00000000005f9028	cbz	w0, 0x5f9074
00000000005f902c	mov	x0, x19
00000000005f9030	bl	__ZN5ABASI14GenerateHitMapEv
00000000005f9034	mov	w0, #0x1
00000000005f9038	strb	w0, [x19]
00000000005f903c	ldr	x8, [x19, #0x1d8]
00000000005f9040	cbz	x8, 0x5f9074
00000000005f9044	add	x0, x19, #0x8
00000000005f9048	ldr	x1, [x19, #0x1e0]
00000000005f904c	blr	x8
00000000005f9050	tbnz	w0, #0x0, 0x5f9070
00000000005f9054	add	x20, x19, #0x1f3
00000000005f9058	b	0x5f9060
00000000005f905c	cbz	x20, 0x5f9070
00000000005f9060	mov	w0, #0x0
00000000005f9064	mov	w8, #0x1
00000000005f9068	strb	w8, [x20]
00000000005f906c	b	0x5f9074
00000000005f9070	mov	w0, #0x0
00000000005f9074	ldp	x29, x30, [sp, #0x10]
00000000005f9078	ldp	x20, x19, [sp], #0x20
00000000005f907c	ret
```

### `ABASI::FragmentState::SavedData::RestoreSavedStoichiometry(ABASI&)`

- **符号原名**：`__ZN5ABASI13FragmentState9SavedData25RestoreSavedStoichiometryERS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：33 行

```asm
0000000000606798	stp	x20, x19, [sp, #-0x20]!
000000000060679c	stp	x29, x30, [sp, #0x10]
00000000006067a0	add	x29, sp, #0x10
00000000006067a4	ldrb	w8, [x1, #0x145]
00000000006067a8	cbnz	w8, 0x606810
00000000006067ac	mov	x19, x1
00000000006067b0	mov	x20, x0
00000000006067b4	ldr	w8, [x1, #0x70]
00000000006067b8	ldr	w9, [x0, #0x1f8]
00000000006067bc	cmp	w8, w9
00000000006067c0	b.ne	0x606810
00000000006067c4	ldr	x8, [x20, #0x1e8]
00000000006067c8	cbz	x8, 0x6067ec
00000000006067cc	ldr	x9, [x19, #0x78]
00000000006067d0	add	x0, x9, #0xb68
00000000006067d4	cmp	x0, x8
00000000006067d8	b.eq	0x6067ec
00000000006067dc	ldp	x1, x2, [x8]
00000000006067e0	sub	x8, x2, x1
00000000006067e4	asr	x3, x8, #3
00000000006067e8	bl	__ZNSt3__16vectorIdNS_9allocatorIdEEE18__assign_with_sizeB8ue170006IPdS5_EEvT_T0_l
00000000006067ec	ldr	x2, [x20, #0x1f0]
00000000006067f0	cbz	x2, 0x606810
00000000006067f4	add	x0, x19, #0x168
00000000006067f8	cmp	x0, x2
00000000006067fc	b.eq	0x606810
0000000000606800	ldr	x1, [x2], #0x8
0000000000606804	ldp	x29, x30, [sp, #0x10]
0000000000606808	ldp	x20, x19, [sp], #0x20
000000000060680c	b	__ZNSt3__16__treeINS_12__value_typeI5ccSetdEENS_19__map_value_compareIS2_S3_NS_4lessIS2_EELb1EEENS_9allocatorIS3_EEE14__assign_multiINS_21__tree_const_iteratorIS3_PNS_11__tree_nodeIS3_PvEElEEEEvT_SI_
0000000000606810	ldp	x29, x30, [sp, #0x10]
0000000000606814	ldp	x20, x19, [sp], #0x20
0000000000606818	ret
```

### `ABASI::FragmentState::~FragmentState()`

- **符号原名**：`__ZN5ABASI13FragmentStateD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：29 行

```asm
000000000060663c	stp	x20, x19, [sp, #-0x20]!
0000000000606640	stp	x29, x30, [sp, #0x10]
0000000000606644	add	x29, sp, #0x10
0000000000606648	mov	x19, x0
000000000060664c	ldr	x1, [x0]
0000000000606650	ldr	x8, [x1, #0x78]
0000000000606654	ldp	w10, w9, [x0, #0x10]
0000000000606658	str	w10, [x8, #0xb80]
000000000060665c	ldr	w10, [x1, #0x70]
0000000000606660	cmp	w9, w10
0000000000606664	b.eq	0x606684
0000000000606668	str	w9, [x1, #0x70]
000000000060666c	tbnz	w9, #0x1f, 0x60667c
0000000000606670	ldr	x8, [x1, #0x58]
0000000000606674	ldr	x8, [x8, x9, lsl #3]
0000000000606678	str	x8, [x1, #0x78]
000000000060667c	ldr	w9, [x19, #0x18]
0000000000606680	str	w9, [x8, #0xb84]
0000000000606684	mov	x20, x19
0000000000606688	ldr	x0, [x20, #0x8]!
000000000060668c	cbz	x0, 0x606694
0000000000606690	bl	__ZN5ABASI13FragmentState9SavedData16RestoreSavedDataERS_
0000000000606694	mov	x0, x20
0000000000606698	bl	__Z13DeleteAndNullIN5ABASI13FragmentState9SavedDataEEvRPT_
000000000060669c	mov	x0, x19
00000000006066a0	ldp	x29, x30, [sp, #0x10]
00000000006066a4	ldp	x20, x19, [sp], #0x20
00000000006066a8	ret
00000000006066ac	bl	___clang_call_terminate
```

### `ABASI::FragmentState::SavedData::~SavedData()`

- **符号原名**：`__ZN5ABASI13FragmentState9SavedDataD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：26 行

```asm
000000000060d5a8	stp	x20, x19, [sp, #-0x20]!
000000000060d5ac	stp	x29, x30, [sp, #0x10]
000000000060d5b0	add	x29, sp, #0x10
000000000060d5b4	mov	x19, x0
000000000060d5b8	add	x0, x0, #0x1e8
000000000060d5bc	bl	__Z13DeleteAndNullINSt3__16vectorIdNS0_9allocatorIdEEEEEvRPT_
000000000060d5c0	add	x0, x19, #0x1f0
000000000060d5c4	bl	__Z13DeleteAndNullINSt3__13mapI5ccSetdNS0_4lessIS2_EENS0_9allocatorINS0_4pairIKS2_dEEEEEEEvRPT_
000000000060d5c8	add	x0, x19, #0x1e0
000000000060d5cc	bl	__Z13DeleteAndNullI23EnhancedStereoData_ImplEvRPT_
000000000060d5d0	ldr	x0, [x19, #0x1c8]
000000000060d5d4	cbz	x0, 0x60d5e0
000000000060d5d8	str	x0, [x19, #0x1d0]
000000000060d5dc	bl	0x889280 ; symbol stub for: __ZdlPv
000000000060d5e0	add	x0, x19, #0x160
000000000060d5e4	bl	__ZN5ccSetD1Ev
000000000060d5e8	add	x0, x19, #0x108
000000000060d5ec	bl	__ZN5ccSetD1Ev
000000000060d5f0	add	x0, x19, #0xb0
000000000060d5f4	bl	__ZN5ccSetD1Ev
000000000060d5f8	add	x0, x19, #0x58
000000000060d5fc	bl	__ZN5ccSetD1Ev
000000000060d600	mov	x0, x19
000000000060d604	ldp	x29, x30, [sp, #0x10]
000000000060d608	ldp	x20, x19, [sp], #0x20
000000000060d60c	b	__ZN5ccSetD1Ev
```

### `ABASI::AllFragmentsExamined() const`

- **符号原名**：`__ZNK5ABASI20AllFragmentsExaminedEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：22 行

```asm
00000000005fcfc8	stp	x20, x19, [sp, #-0x20]!
00000000005fcfcc	stp	x29, x30, [sp, #0x10]
00000000005fcfd0	add	x29, sp, #0x10
00000000005fcfd4	ldrsw	x8, [x0, #0x70]
00000000005fcfd8	add	x8, x8, #0x1
00000000005fcfdc	ldp	x10, x9, [x0, #0x58]
00000000005fcfe0	sub	x9, x9, x10
00000000005fcfe4	cmp	x8, x9, asr #3
00000000005fcfe8	b.ne	0x5fd010
00000000005fcfec	ldr	x0, [x0, #0x78]
00000000005fcff0	ldr	w8, [x0, #0xb80]
00000000005fcff4	add	w19, w8, #0x1
00000000005fcff8	ldr	x8, [x0]
00000000005fcffc	ldr	x8, [x8, #0x198]
00000000005fd000	blr	x8
00000000005fd004	cmp	w19, w0
00000000005fd008	cset	w0, eq
00000000005fd00c	b	0x5fd014
00000000005fd010	mov	w0, #0x0
00000000005fd014	ldp	x29, x30, [sp, #0x10]
00000000005fd018	ldp	x20, x19, [sp], #0x20
00000000005fd01c	ret
```

### `ABASI::CheckTimeout()`

- **符号原名**：`__ZN5ABASI12CheckTimeoutEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：15 行

```asm
00000000005fb0c4	stp	x20, x19, [sp, #-0x20]!
00000000005fb0c8	stp	x29, x30, [sp, #0x10]
00000000005fb0cc	add	x29, sp, #0x10
00000000005fb0d0	mov	x19, x0
00000000005fb0d4	ldr	x0, [x0, #0x1e8]
00000000005fb0d8	mov	w1, #0x0
00000000005fb0dc	bl	__ZN14csTimeout_Base9KeepGoingEb
00000000005fb0e0	tbz	w0, #0x0, 0x5fb0ec
00000000005fb0e4	str	xzr, [x19, #0x1f8]
00000000005fb0e8	b	0x5fb0f4
00000000005fb0ec	mov	w8, #0x1
00000000005fb0f0	strb	w8, [x19, #0x1f3]
00000000005fb0f4	ldp	x29, x30, [sp, #0x10]
00000000005fb0f8	ldp	x20, x19, [sp], #0x20
00000000005fb0fc	ret
```

### `ABASI::FinalizeHit()`

- **符号原名**：`__ZN5ABASI11FinalizeHitEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：10 行

```asm
00000000005f8e88	stp	x20, x19, [sp, #-0x20]!
00000000005f8e8c	stp	x29, x30, [sp, #0x10]
00000000005f8e90	add	x29, sp, #0x10
00000000005f8e94	mov	x19, x0
00000000005f8e98	bl	__ZN5ABASI14GenerateHitMapEv
00000000005f8e9c	mov	w8, #0x1
00000000005f8ea0	strb	w8, [x19]
00000000005f8ea4	ldp	x29, x30, [sp, #0x10]
00000000005f8ea8	ldp	x20, x19, [sp], #0x20
00000000005f8eac	ret
```

