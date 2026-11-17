# 类反汇编规范：`ccScreen_Impl`

- **所属子系统**：`06_misc_support`
- **二进制来源**：`CoreChemistry`
- **方法总数**：33

## 1. 方法签名与入口表 (Method Signatures & Entry Table)

| 方法签名 (Demangled Signature) | 指令数 (Instructions) | 复杂度 (Complexity) |
| :--- | :--- | :--- |
| `ccScreen_Impl::GetBitset(ScreenParameters::SegmentType) const` | 37 | Complex |
| `ccScreen_Impl::IsCharged() const` | 58 | Complex |
| `ccScreen_Impl::IsIsotopic() const` | 14 | Medium |
| `ccScreen_Impl::MatchesTargetBitscreen(void const*, unsigned long, bool) const` | 57 | Complex |
| `ccScreen_Impl::MatchesTargetBitscreen(void const*, bool) const` | 298 | Complex |
| `ccScreen_Impl::MatchTanimoto(void const*) const` | 65 | Complex |
| `ccScreen_Impl::Tanimoto(ccSet const&, ccSet const&, bool)` | 52 | Complex |
| `ccScreen_Impl::ClearStereoBits(ccSet&)` | 13 | Medium |
| `ccScreen_Impl::IsBitUnused(unsigned short, int)` | 6 | Medium |
| `ccScreen_Impl::ContainsBenzene() const` | 43 | Complex |
| `ccScreen_Impl::ContainsCyclohexane() const` | 43 | Complex |
| `ccScreen_Impl::DumpHeader() const` | 200 | Complex |
| `ccScreen_Impl::DumpSummary(bool) const` | 243 | Complex |
| `ccScreen_Impl::GetStatistics() const` | 11 | Medium |
| `ccScreen_Impl::Hash(unsigned int, unsigned int)` | 55 | Complex |
| `ccScreen_Impl::ccScreen_Impl(ccMoleculeOrReaction const&, ccScreen::QueryFlag, ScreenParameters const&, ccSearchOptions const&, ccScreen::ScreenFlags, ScreenStat*)` | 192 | Complex |
| `ccScreen_Impl::MakeMeAScreen()` | 19 | Medium |
| `ccScreen_Impl::RemoveFalsePositiveBitsDueToQueryBonds()` | 30 | Medium |
| `ccScreen_Impl::~ccScreen_Impl()` | 37 | Complex |
| `ccScreen_Impl::NeedToAdjustMoleculeForQueryBonds(ccMolecule const&) const` | 66 | Complex |
| `ccScreen_Impl::~ccScreen_Impl()` | 1 | Trivial/Inline |
| `ccScreen_Impl::~ccScreen_Impl()` | 1 | Trivial/Inline |
| `ccScreen_Impl::ccScreen_Impl(ccScreen_Impl const&)` | 107 | Complex |
| `ccScreen_Impl::IsOpenValence() const` | 22 | Medium |
| `ccScreen_Impl::IfOnIn_T_TurnOnIn_Q(DedicatedKey, ccSet&) const` | 24 | Medium |
| `ccScreen_Impl::FailBitscreen()` | 16 | Medium |
| `ccScreen_Impl::Make_ARI_Screen(ccMoleculeOrReaction const&, bool&, bool&)` | 720 | Complex |
| `ccScreen_Impl::Make_HalideCount_Screen(ccMoleculeOrReaction const&)` | 88 | Complex |
| `ccScreen_Impl::Stamp_bit(int)` | 6 | Medium |
| `ccScreen_Impl::Stamp_kv(ScreenStat::KeyAndValue&)` | 21 | Medium |
| `ccScreen_Impl::StampAndLog_Ded(DedicatedKey, char const*)` | 46 | Complex |
| `ccScreen_Impl::NumTimesElementTypePresent(ccMolecule const&, ccSet const&, bool)` | 125 | Complex |
| `ccScreen_Impl::DumpScreenInfo(bool) const` | 148 | Complex |

## 2. 核心算法方法反汇编解析 (Core Methods Disassembly)

### `ccScreen_Impl::Make_ARI_Screen(ccMoleculeOrReaction const&, bool&, bool&)`

- **符号原名**：`__ZN13ccScreen_Impl15Make_ARI_ScreenERK20ccMoleculeOrReactionRbS3_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：720 行

```asm
000000000034f76c	stp	x28, x27, [sp, #-0x60]!
000000000034f770	stp	x26, x25, [sp, #0x10]
000000000034f774	stp	x24, x23, [sp, #0x20]
000000000034f778	stp	x22, x21, [sp, #0x30]
000000000034f77c	stp	x20, x19, [sp, #0x40]
000000000034f780	stp	x29, x30, [sp, #0x50]
000000000034f784	add	x29, sp, #0x50
000000000034f788	sub	sp, sp, #0x200
000000000034f78c	str	x3, [sp, #0x8]
000000000034f790	mov	x22, x2
000000000034f794	mov	x20, x1
000000000034f798	mov	x25, x0
000000000034f79c	str	wzr, [sp, #0x70]
000000000034f7a0	sub	x0, x29, #0x70
000000000034f7a4	add	x2, sp, #0x70
000000000034f7a8	mov	w1, #0xd
000000000034f7ac	bl	__ZNSt3__16vectorIiNS_9allocatorIiEEEC2EmRKi
000000000034f7b0	ldr	x8, [x20]
000000000034f7b4	ldr	x8, [x8, #0xd0]
000000000034f7b8	mov	x0, x20
000000000034f7bc	mov	x1, #0x0
000000000034f7c0	blr	x8
000000000034f7c4	mov	x23, x0
000000000034f7c8	mov	w21, #0xc
000000000034f7cc	str	x25, [sp, #0x10]
000000000034f7d0	cbz	x23, 0x34f928
000000000034f7d4	mov	x0, x23
000000000034f7d8	mov	w1, #0x0
000000000034f7dc	bl	__ZNK10ccMolecule11GetRingInfoEN10ccRingInfo14PerceptionTypeE
000000000034f7e0	ldrh	w8, [x25, #0x5c]
000000000034f7e4	cmp	w8, #0x10
000000000034f7e8	b.hi	0x34f8bc
000000000034f7ec	mov	x24, x0
000000000034f7f0	mov	x0, x23
000000000034f7f4	bl	__ZNK10ccMolecule16HasStoichiometryEv
000000000034f7f8	mov	x25, x0
000000000034f7fc	add	x26, x24, #0x548
000000000034f800	mov	x0, x26
000000000034f804	mov	w1, #-0x1
000000000034f808	bl	__ZNK5ccSet7NextMemEi
000000000034f80c	mov	x27, x0
000000000034f810	cmn	w27, #0x1
000000000034f814	b.eq	0x34f908
000000000034f818	tbz	w25, #0x0, 0x34f86c
000000000034f81c	mov	x0, x23
000000000034f820	mov	w1, #0x20
000000000034f824	mov	w2, #0x10
000000000034f828	mov	w3, #0x0
000000000034f82c	mov	x4, #0x0
000000000034f830	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
000000000034f834	mov	x28, x0
000000000034f838	ldr	x8, [x24, #0x420]
000000000034f83c	ldr	x0, [x8, w27, sxtw #3]
000000000034f840	mov	w1, #-0x1
000000000034f844	bl	__ZNK5ccSet7NextMemEi
000000000034f848	mov	x19, x0
000000000034f84c	mov	x0, x28
000000000034f850	bl	__ZNK5ccAdj11GetFragInfoEv
000000000034f854	mov	x1, x19
000000000034f858	bl	__ZNK10ccFragInfo21GetAtomsStoichiometryEi
000000000034f85c	mov	x8, x27
000000000034f860	sxtw	x8, w8
000000000034f864	fcvtzs	w28, d0
000000000034f868	b	0x34f874
000000000034f86c	sxtw	x8, w27
000000000034f870	mov	w28, #0x1
000000000034f874	ldr	x9, [x24, #0x420]
000000000034f878	ldr	x19, [x9, x8, lsl #3]
000000000034f87c	ldr	w0, [x19, #0x54]
000000000034f880	tbz	w0, #0x1f, 0x34f890
000000000034f884	mov	x0, x19
000000000034f888	bl	__ZNK5ccSet14CountTotalBitsEv
000000000034f88c	str	w0, [x19, #0x54]
000000000034f890	cmp	w0, #0xc
000000000034f894	csel	w8, w0, w21, lt
000000000034f898	ldur	x9, [x29, #-0x70]
000000000034f89c	ldr	w10, [x9, w8, sxtw #2]
000000000034f8a0	add	w10, w10, w28
000000000034f8a4	str	w10, [x9, w8, sxtw #2]
000000000034f8a8	mov	x0, x26
000000000034f8ac	mov	x1, x27
000000000034f8b0	bl	__ZNK5ccSet7NextMemEi
000000000034f8b4	mov	x27, x0
000000000034f8b8	b	0x34f810
000000000034f8bc	ldr	w8, [x25, #0x30]
000000000034f8c0	tst	w8, #0x4
000000000034f8c4	cset	w3, eq
000000000034f8c8	ldrb	w5, [x25, #0xac]
000000000034f8cc	add	x0, sp, #0x70
000000000034f8d0	sub	x2, x29, #0x70
000000000034f8d4	mov	x1, x23
000000000034f8d8	mov	x4, x3
000000000034f8dc	bl	__ZN17ccRingSizeCounterC2ERK10ccMoleculeRNSt3__16vectorIiNS3_9allocatorIiEEEEbbb
000000000034f8e0	ldp	w9, w8, [sp, #0xa8]
000000000034f8e4	cmp	w8, #0x1
000000000034f8e8	cset	w8, eq
000000000034f8ec	strb	w8, [x22]
000000000034f8f0	cmp	w9, #0x1
000000000034f8f4	cset	w8, eq
000000000034f8f8	ldr	x9, [sp, #0x8]
000000000034f8fc	strb	w8, [x9]
000000000034f900	add	x0, sp, #0x70
000000000034f904	bl	__ZN17ccRingSizeCounterD2Ev
000000000034f908	ldr	x8, [x20]
000000000034f90c	ldr	x8, [x8, #0xd0]
000000000034f910	mov	x0, x20
000000000034f914	mov	x1, x23
000000000034f918	blr	x8
000000000034f91c	mov	x23, x0
000000000034f920	ldr	x25, [sp, #0x10]
000000000034f924	b	0x34f7d0
000000000034f928	ldrh	w26, [x25, #0x5c]
000000000034f92c	cmp	w26, #0x3c
000000000034f930	mov	w8, #0x4f
000000000034f934	ccmp	w26, w8, #0x4, hi
000000000034f938	cset	w19, ne
000000000034f93c	ldur	x8, [x29, #-0x70]
000000000034f940	ldr	w9, [x8, #0xc]
000000000034f944	cbz	w9, 0x34f9d4
000000000034f948	cmp	w9, #0x1
000000000034f94c	b.eq	0x34f9bc
000000000034f950	cmp	w9, #0x2
000000000034f954	b.ne	0x34f964
000000000034f958	cmp	w26, #0x3d
000000000034f95c	b.hs	0x34f994
000000000034f960	b	0x34f9bc
000000000034f964	cmp	w26, #0x3d
000000000034f968	b.lo	0x34f9bc
000000000034f96c	ldr	w8, [x25, #0x30]
000000000034f970	mov	w9, #0x1001
000000000034f974	and	w8, w8, w9
000000000034f978	cmp	w8, #0x1, lsl #12
000000000034f97c	b.eq	0x34f994
000000000034f980	adrp	x2, 1494 ; 0x925000
000000000034f984	add	x2, x2, #0xf52 ; literal pool for: "R3_x3"
000000000034f988	mov	x0, x25
000000000034f98c	mov	w1, #0x2
000000000034f990	bl	__ZN13ccScreen_Impl15StampAndLog_DedE12DedicatedKeyPKc
000000000034f994	ldr	w8, [x25, #0x30]
000000000034f998	mov	w9, #0x1001
000000000034f99c	and	w8, w8, w9
000000000034f9a0	cmp	w8, #0x1, lsl #12
000000000034f9a4	b.eq	0x34f9bc
000000000034f9a8	adrp	x2, 1494 ; 0x925000
000000000034f9ac	add	x2, x2, #0xf58 ; literal pool for: "R3_x2"
000000000034f9b0	mov	x0, x25
000000000034f9b4	mov	w1, #0x1
000000000034f9b8	bl	__ZN13ccScreen_Impl15StampAndLog_DedE12DedicatedKeyPKc
000000000034f9bc	adrp	x2, 1494 ; 0x925000
000000000034f9c0	add	x2, x2, #0xf5e ; literal pool for: "R3_x1"
000000000034f9c4	mov	x0, x25
000000000034f9c8	mov	w1, #0x0
000000000034f9cc	bl	__ZN13ccScreen_Impl15StampAndLog_DedE12DedicatedKeyPKc
000000000034f9d0	ldur	x8, [x29, #-0x70]
000000000034f9d4	ldr	w9, [x8, #0x10]
000000000034f9d8	cbz	w9, 0x34fa2c
000000000034f9dc	cmp	w9, #0x1
000000000034f9e0	b.eq	0x34fa14
000000000034f9e4	cmp	w26, #0x3d
000000000034f9e8	b.lo	0x34fa14
000000000034f9ec	ldr	w8, [x25, #0x30]
000000000034f9f0	mov	w9, #0x1001
000000000034f9f4	and	w8, w8, w9
000000000034f9f8	cmp	w8, #0x1, lsl #12
000000000034f9fc	b.eq	0x34fa14
000000000034fa00	adrp	x2, 1494 ; 0x925000
000000000034fa04	add	x2, x2, #0xf64 ; literal pool for: "R4_x2"
000000000034fa08	mov	x0, x25
000000000034fa0c	mov	w1, #0x4
000000000034fa10	bl	__ZN13ccScreen_Impl15StampAndLog_DedE12DedicatedKeyPKc
000000000034fa14	adrp	x2, 1494 ; 0x925000
000000000034fa18	add	x2, x2, #0xf6a ; literal pool for: "R4_x1"
000000000034fa1c	mov	x0, x25
000000000034fa20	mov	w1, #0x3
000000000034fa24	bl	__ZN13ccScreen_Impl15StampAndLog_DedE12DedicatedKeyPKc
000000000034fa28	ldur	x8, [x29, #-0x70]
000000000034fa2c	ldr	w9, [x8, #0x14]
000000000034fa30	cmp	w9, #0x4
000000000034fa34	b.hi	0x34fa5c
000000000034fa38	adrp	x10, 1556 ; 0x963000
000000000034fa3c	add	x10, x10, #0x27
000000000034fa40	adr	x11, #16
000000000034fa44	ldrb	w12, [x10, x9]
000000000034fa48	add	x11, x11, x12, lsl #2
000000000034fa4c	br	x11
000000000034fa50	cmp	w26, #0x3d
000000000034fa54	b.hs	0x34fac0
000000000034fa58	b	0x34fb14
000000000034fa5c	cmp	w26, #0x3d
000000000034fa60	b.lo	0x34fb14
000000000034fa64	ldr	w8, [x25, #0x30]
000000000034fa68	mov	w9, #0x1001
000000000034fa6c	and	w8, w8, w9
000000000034fa70	cmp	w8, #0x1, lsl #12
000000000034fa74	b.eq	0x34fa98
000000000034fa78	adrp	x2, 1494 ; 0x925000
000000000034fa7c	add	x2, x2, #0xf70 ; literal pool for: "R5_x5"
000000000034fa80	mov	x0, x25
000000000034fa84	mov	w1, #0x9
000000000034fa88	bl	__ZN13ccScreen_Impl15StampAndLog_DedE12DedicatedKeyPKc
000000000034fa8c	b	0x34fa98
000000000034fa90	cmp	w26, #0x3d
000000000034fa94	b.lo	0x34fb14
000000000034fa98	ldr	w8, [x25, #0x30]
000000000034fa9c	mov	w9, #0x1001
000000000034faa0	and	w8, w8, w9
000000000034faa4	cmp	w8, #0x1, lsl #12
000000000034faa8	b.eq	0x34fac0
000000000034faac	adrp	x2, 1494 ; 0x925000
000000000034fab0	add	x2, x2, #0xf76 ; literal pool for: "R5_x4"
000000000034fab4	mov	x0, x25
000000000034fab8	mov	w1, #0x8
000000000034fabc	bl	__ZN13ccScreen_Impl15StampAndLog_DedE12DedicatedKeyPKc
000000000034fac0	ldr	w8, [x25, #0x30]
000000000034fac4	mov	w9, #0x1001
000000000034fac8	and	w8, w8, w9
000000000034facc	cmp	w8, #0x1, lsl #12
000000000034fad0	b.eq	0x34fae8
000000000034fad4	adrp	x2, 1494 ; 0x925000
000000000034fad8	add	x2, x2, #0xf7c ; literal pool for: "R5_x3"
000000000034fadc	mov	x0, x25
000000000034fae0	mov	w1, #0x7
000000000034fae4	bl	__ZN13ccScreen_Impl15StampAndLog_DedE12DedicatedKeyPKc
000000000034fae8	cbz	w19, 0x34fb14
000000000034faec	ldr	w8, [x25, #0x30]
000000000034faf0	mov	w9, #0x1001
000000000034faf4	and	w8, w8, w9
000000000034faf8	cmp	w8, #0x1, lsl #12
000000000034fafc	b.eq	0x34fb14
000000000034fb00	adrp	x2, 1494 ; 0x925000
000000000034fb04	add	x2, x2, #0xf82 ; literal pool for: "R5_x2"
000000000034fb08	mov	x0, x25
000000000034fb0c	mov	w1, #0x6
000000000034fb10	bl	__ZN13ccScreen_Impl15StampAndLog_DedE12DedicatedKeyPKc
000000000034fb14	adrp	x2, 1494 ; 0x925000
000000000034fb18	add	x2, x2, #0xf88 ; literal pool for: "R5_x1"
000000000034fb1c	mov	x0, x25
000000000034fb20	mov	w1, #0x5
000000000034fb24	bl	__ZN13ccScreen_Impl15StampAndLog_DedE12DedicatedKeyPKc
000000000034fb28	ldur	x8, [x29, #-0x70]
000000000034fb2c	ldr	w9, [x8, #0x18]
000000000034fb30	cmp	w9, #0x5
000000000034fb34	b.hi	0x34fb5c
000000000034fb38	adrp	x10, 1556 ; 0x963000
000000000034fb3c	add	x10, x10, #0x2c
000000000034fb40	adr	x11, #16
000000000034fb44	ldrb	w12, [x10, x9]
000000000034fb48	add	x11, x11, x12, lsl #2
000000000034fb4c	br	x11
000000000034fb50	cmp	w26, #0x3d
; ... (truncated 470 instructions)
```

### `ccScreen_Impl::MatchesTargetBitscreen(void const*, bool) const`

- **符号原名**：`__ZNK13ccScreen_Impl22MatchesTargetBitscreenEPKvb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：298 行

```asm
000000000034c000	sub	sp, sp, #0xb0
000000000034c004	stp	x26, x25, [sp, #0x60]
000000000034c008	stp	x24, x23, [sp, #0x70]
000000000034c00c	stp	x22, x21, [sp, #0x80]
000000000034c010	stp	x20, x19, [sp, #0x90]
000000000034c014	stp	x29, x30, [sp, #0xa0]
000000000034c018	add	x29, sp, #0xa0
000000000034c01c	mov	x20, x1
000000000034c020	mov	x19, x0
000000000034c024	ldrb	w8, [x0, #0x174]
000000000034c028	cmp	w8, #0x0
000000000034c02c	cset	w23, ne
000000000034c030	ccmp	w2, #0x0, #0x4, ne
000000000034c034	b.eq	0x34c04c
000000000034c038	ldr	w8, [x19, #0x30]
000000000034c03c	mov	w9, #0x4001
000000000034c040	and	w8, w8, w9
000000000034c044	cmp	w8, #0x4, lsl #12
000000000034c048	cset	w23, ne
000000000034c04c	add	x21, x19, #0x58
000000000034c050	mov	x0, x21
000000000034c054	mov	w1, #0x1
000000000034c058	bl	__ZNK16ScreenParameters33GetWidthOfRegion_Non3d_InBytes_COEb
000000000034c05c	lsl	w2, w0, #3
000000000034c060	add	x22, x19, #0x118
000000000034c064	mov	x0, x22
000000000034c068	mov	x1, x20
000000000034c06c	mov	w3, #0x0
000000000034c070	bl	__ZN5ccSet11SetBitsAddrEPvib
000000000034c074	ldr	w8, [x19, #0x168]
000000000034c078	cmn	w8, #0x1
000000000034c07c	b.eq	0x34c0e8
000000000034c080	tbz	w23, #0x0, 0x34c0f0
000000000034c084	add	x25, x19, #0xc0
000000000034c088	ldr	w8, [x19, #0x30]
000000000034c08c	mov	w9, #0x401
000000000034c090	and	w9, w8, w9
000000000034c094	cmp	w9, #0x400
000000000034c098	b.ne	0x34c1ec
000000000034c09c	mov	x23, #0x0
000000000034c0a0	mov	w0, #0x58
000000000034c0a4	bl	0x889298 ; symbol stub for: __Znwm
000000000034c0a8	mov	x24, x0
000000000034c0ac	mov	x1, x25
000000000034c0b0	bl	__ZN5ccSetC1ERKS_
000000000034c0b4	mov	x23, x24
000000000034c0b8	mov	x0, x19
000000000034c0bc	mov	w1, #0x3c
000000000034c0c0	mov	x2, x24
000000000034c0c4	bl	__ZNK13ccScreen_Impl19IfOnIn_T_TurnOnIn_QE12DedicatedKeyR5ccSet
000000000034c0c8	mov	x23, x24
000000000034c0cc	mov	x0, x19
000000000034c0d0	mov	w1, #0x28
000000000034c0d4	mov	x2, x24
000000000034c0d8	bl	__ZNK13ccScreen_Impl19IfOnIn_T_TurnOnIn_QE12DedicatedKeyR5ccSet
000000000034c0dc	ldr	w8, [x19, #0x30]
000000000034c0e0	mov	x23, x24
000000000034c0e4	b	0x34c1f4
000000000034c0e8	mov	w19, #0x0
000000000034c0ec	b	0x34c408
000000000034c0f0	mov	x0, x21
000000000034c0f4	mov	w1, #0x28
000000000034c0f8	bl	__ZNK16ScreenParameters4KtoBE12DedicatedKey
000000000034c0fc	ldrb	w8, [x19, #0x30]
000000000034c100	tbz	w8, #0x2, 0x34c164
000000000034c104	ldrh	w8, [x19, #0x5c]
000000000034c108	cmp	w8, #0x3f
000000000034c10c	b.hi	0x34c164
000000000034c110	mov	x23, x0
000000000034c114	add	x24, x19, #0xc0
000000000034c118	mov	x0, x24
000000000034c11c	mov	x1, x23
000000000034c120	bl	__ZNK5ccSet5IsMemEi
000000000034c124	tbz	w0, #0x0, 0x34c164
000000000034c128	add	x0, sp, #0x8
000000000034c12c	mov	x1, x24
000000000034c130	bl	__ZN5ccSetC1ERKS_
000000000034c134	add	x0, sp, #0x8
000000000034c138	mov	x1, x23
000000000034c13c	mov	w2, #0x0
000000000034c140	bl	__ZN5ccSet6SetMemEib
000000000034c144	add	x1, sp, #0x8
000000000034c148	mov	x0, x22
000000000034c14c	bl	__ZNK5ccSet8ContainsERKS_
000000000034c150	mov	x22, x0
000000000034c154	add	x0, sp, #0x8
000000000034c158	bl	__ZN5ccSetD1Ev
000000000034c15c	tbnz	w22, #0x0, 0x34c174
000000000034c160	b	0x34c404
000000000034c164	add	x1, x19, #0xc0
000000000034c168	mov	x0, x22
000000000034c16c	bl	__ZNK5ccSet8ContainsERKS_
000000000034c170	tbz	w0, #0x0, 0x34c404
000000000034c174	ldr	w8, [x19, #0x30]
000000000034c178	mov	w9, #0x21
000000000034c17c	and	w8, w8, w9
000000000034c180	cmp	w8, #0x20
000000000034c184	b.ne	0x34c224
000000000034c188	mov	x0, x21
000000000034c18c	mov	w1, #0x1
000000000034c190	bl	__ZNK16ScreenParameters33GetWidthOfRegion_Non3d_InBytes_COEb
000000000034c194	mov	x22, x0
000000000034c198	mov	x0, x21
000000000034c19c	bl	__ZNK16ScreenParameters27GetWidthOfRegion_3d_InBytesEv
000000000034c1a0	mov	x21, x0
000000000034c1a4	add	x0, sp, #0x8
000000000034c1a8	mov	w1, #-0x1
000000000034c1ac	bl	__ZN5ccSetC1Ei
000000000034c1b0	lsl	w2, w21, #3
000000000034c1b4	add	x1, x20, w22, sxtw
000000000034c1b8	add	x0, sp, #0x8
000000000034c1bc	mov	w3, #0x0
000000000034c1c0	bl	__ZN5ccSet11SetBitsAddrEPvib
000000000034c1c4	ldr	x20, [x19, #0x18]
000000000034c1c8	ldr	x8, [x19, #0x20]
000000000034c1cc	cmp	x20, x8
000000000034c1d0	b.eq	0x34c22c
000000000034c1d4	add	x1, sp, #0x8
000000000034c1d8	mov	x0, x20
000000000034c1dc	bl	__ZNK5ccSet10IntersectsERKS_
000000000034c1e0	tbz	w0, #0x0, 0x34c234
000000000034c1e4	add	x20, x20, #0x58
000000000034c1e8	b	0x34c1c8
000000000034c1ec	mov	x23, #0x0
000000000034c1f0	mov	x24, x25
000000000034c1f4	mov	w9, #0x801
000000000034c1f8	and	w8, w8, w9
000000000034c1fc	cmp	w8, #0x800
000000000034c200	b.ne	0x34c284
000000000034c204	ldr	w1, [x19, #0x170]
000000000034c208	mov	x0, x22
000000000034c20c	bl	__ZNK5ccSet5IsMemEi
000000000034c210	cbz	w0, 0x34c284
000000000034c214	cmp	x24, x25
000000000034c218	b.eq	0x34c244
000000000034c21c	mov	x26, x23
000000000034c220	b	0x34c270
000000000034c224	mov	w19, #0x1
000000000034c228	b	0x34c408
000000000034c22c	mov	w19, #0x1
000000000034c230	b	0x34c238
000000000034c234	mov	w19, #-0x1
000000000034c238	add	x0, sp, #0x8
000000000034c23c	bl	__ZN5ccSetD1Ev
000000000034c240	b	0x34c408
000000000034c244	mov	w0, #0x58
000000000034c248	bl	0x889298 ; symbol stub for: __Znwm
000000000034c24c	mov	x26, x0
000000000034c250	mov	x1, x25
000000000034c254	bl	__ZN5ccSetC1ERKS_
000000000034c258	cbz	x23, 0x34c26c
000000000034c25c	ldr	x8, [x23]
000000000034c260	ldr	x8, [x8, #0x8]
000000000034c264	mov	x0, x23
000000000034c268	blr	x8
000000000034c26c	mov	x24, x26
000000000034c270	ldr	w1, [x19, #0x170]
000000000034c274	mov	x23, x26
000000000034c278	mov	x0, x26
000000000034c27c	mov	w2, #0x1
000000000034c280	bl	__ZN5ccSet6SetMemEib
000000000034c284	ldr	w8, [x19, #0x30]
000000000034c288	mov	w9, #0x1001
000000000034c28c	and	w8, w8, w9
000000000034c290	cmp	w8, #0x1, lsl #12
000000000034c294	b.ne	0x34c3dc
000000000034c298	cmp	x24, x25
000000000034c29c	b.ne	0x34c2cc
000000000034c2a0	mov	w0, #0x58
000000000034c2a4	bl	0x889298 ; symbol stub for: __Znwm
000000000034c2a8	mov	x24, x0
000000000034c2ac	mov	x1, x25
000000000034c2b0	bl	__ZN5ccSetC1ERKS_
000000000034c2b4	cbz	x23, 0x34c2c8
000000000034c2b8	ldr	x8, [x23]
000000000034c2bc	ldr	x8, [x8, #0x8]
000000000034c2c0	mov	x0, x23
000000000034c2c4	blr	x8
000000000034c2c8	mov	x23, x24
000000000034c2cc	ldrh	w8, [x19, #0x5c]
000000000034c2d0	cmp	w8, #0x3c
000000000034c2d4	b.ls	0x34c3bc
000000000034c2d8	mov	w25, #0x1d
000000000034c2dc	mov	x0, x19
000000000034c2e0	mov	x1, x25
000000000034c2e4	mov	x2, x23
000000000034c2e8	bl	__ZNK13ccScreen_Impl19IfOnIn_T_TurnOnIn_QE12DedicatedKeyR5ccSet
000000000034c2ec	add	w25, w25, #0x1
000000000034c2f0	cmp	w25, #0x23
000000000034c2f4	b.ne	0x34c2dc
000000000034c2f8	mov	x0, x19
000000000034c2fc	mov	w1, #0x1
000000000034c300	mov	x2, x23
000000000034c304	bl	__ZNK13ccScreen_Impl19IfOnIn_T_TurnOnIn_QE12DedicatedKeyR5ccSet
000000000034c308	mov	x0, x19
000000000034c30c	mov	w1, #0x2
000000000034c310	mov	x2, x23
000000000034c314	bl	__ZNK13ccScreen_Impl19IfOnIn_T_TurnOnIn_QE12DedicatedKeyR5ccSet
000000000034c318	mov	x0, x19
000000000034c31c	mov	w1, #0x4
000000000034c320	mov	x2, x23
000000000034c324	bl	__ZNK13ccScreen_Impl19IfOnIn_T_TurnOnIn_QE12DedicatedKeyR5ccSet
000000000034c328	mov	w25, #0x6
000000000034c32c	mov	x0, x19
000000000034c330	mov	x1, x25
000000000034c334	mov	x2, x23
000000000034c338	bl	__ZNK13ccScreen_Impl19IfOnIn_T_TurnOnIn_QE12DedicatedKeyR5ccSet
000000000034c33c	add	w25, w25, #0x1
000000000034c340	cmp	w25, #0xa
000000000034c344	b.ne	0x34c32c
000000000034c348	mov	x0, x19
000000000034c34c	mov	w1, #0x2c
000000000034c350	mov	x2, x23
000000000034c354	bl	__ZNK13ccScreen_Impl19IfOnIn_T_TurnOnIn_QE12DedicatedKeyR5ccSet
000000000034c358	mov	x0, x19
000000000034c35c	mov	w1, #0x2d
000000000034c360	mov	x2, x23
000000000034c364	bl	__ZNK13ccScreen_Impl19IfOnIn_T_TurnOnIn_QE12DedicatedKeyR5ccSet
000000000034c368	mov	w25, #0xb
000000000034c36c	mov	x0, x19
000000000034c370	mov	x1, x25
000000000034c374	mov	x2, x23
000000000034c378	bl	__ZNK13ccScreen_Impl19IfOnIn_T_TurnOnIn_QE12DedicatedKeyR5ccSet
000000000034c37c	add	w25, w25, #0x1
000000000034c380	cmp	w25, #0x10
000000000034c384	b.ne	0x34c36c
000000000034c388	mov	x0, x19
000000000034c38c	mov	w1, #0x11
000000000034c390	mov	x2, x23
000000000034c394	bl	__ZNK13ccScreen_Impl19IfOnIn_T_TurnOnIn_QE12DedicatedKeyR5ccSet
000000000034c398	mov	x0, x19
000000000034c39c	mov	w1, #0x13
000000000034c3a0	mov	x2, x23
000000000034c3a4	bl	__ZNK13ccScreen_Impl19IfOnIn_T_TurnOnIn_QE12DedicatedKeyR5ccSet
000000000034c3a8	mov	x0, x19
000000000034c3ac	mov	w1, #0x18
000000000034c3b0	mov	x2, x23
000000000034c3b4	bl	__ZNK13ccScreen_Impl19IfOnIn_T_TurnOnIn_QE12DedicatedKeyR5ccSet
000000000034c3b8	b	0x34c3dc
000000000034c3bc	mov	w25, #0x19
000000000034c3c0	mov	x0, x19
000000000034c3c4	mov	x1, x25
000000000034c3c8	mov	x2, x23
000000000034c3cc	bl	__ZNK13ccScreen_Impl19IfOnIn_T_TurnOnIn_QE12DedicatedKeyR5ccSet
000000000034c3d0	add	w25, w25, #0x1
000000000034c3d4	cmp	w25, #0x1e
000000000034c3d8	b.ne	0x34c3c0
000000000034c3dc	mov	x0, x24
000000000034c3e0	mov	x1, x22
000000000034c3e4	bl	__ZNK5ccSeteqERKS_
; ... (truncated 48 instructions)
```

### `ccScreen_Impl::DumpSummary(bool) const`

- **符号原名**：`__ZNK13ccScreen_Impl11DumpSummaryEb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：243 行

```asm
000000000034cbc8	sub	sp, sp, #0xb0
000000000034cbcc	stp	x24, x23, [sp, #0x70]
000000000034cbd0	stp	x22, x21, [sp, #0x80]
000000000034cbd4	stp	x20, x19, [sp, #0x90]
000000000034cbd8	stp	x29, x30, [sp, #0xa0]
000000000034cbdc	add	x29, sp, #0xa0
000000000034cbe0	mov	x19, x0
000000000034cbe4	tbnz	w1, #0x0, 0x34cc04
000000000034cbe8	ldr	x8, [x19, #0x78]
000000000034cbec	cbz	x8, 0x34cbfc
000000000034cbf0	ldp	x9, x8, [x8]
000000000034cbf4	cmp	x9, x8
000000000034cbf8	b.ne	0x34cc04
000000000034cbfc	add	x0, x19, #0x58
000000000034cc00	bl	__ZNK16ScreenParameters19DumpScreenbitLegendEv
000000000034cc04	adrp	x21, 1705 ; 0x9f5000
000000000034cc08	add	x21, x21, #0x968
000000000034cc0c	ldr	w8, [x21, #0x74]
000000000034cc10	cbnz	w8, 0x34cc70
000000000034cc14	mov	x8, x21
000000000034cc18	ldr	x9, [x8, #0x78]!
000000000034cc1c	ldur	x9, [x9, #-0x18]
000000000034cc20	add	x0, x8, x9
000000000034cc24	add	x8, sp, #0x10
000000000034cc28	bl	0x888b84 ; symbol stub for: __ZNKSt3__18ios_base6getlocEv
000000000034cc2c	adrp	x1, 1624 ; 0x9a4000
000000000034cc30	ldr	x1, [x1, #0x768] ; literal pool symbol address: __ZNSt3__15ctypeIcE2idE
000000000034cc34	add	x0, sp, #0x10
000000000034cc38	bl	0x888b78 ; symbol stub for: __ZNKSt3__16locale9use_facetERNS0_2idE
000000000034cc3c	ldr	x8, [x0]
000000000034cc40	ldr	x8, [x8, #0x38]
000000000034cc44	mov	w1, #0xa
000000000034cc48	blr	x8
000000000034cc4c	mov	x20, x0
000000000034cc50	add	x0, sp, #0x10
000000000034cc54	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
000000000034cc58	add	x21, x21, #0x78
000000000034cc5c	mov	x0, x21
000000000034cc60	mov	x1, x20
000000000034cc64	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
000000000034cc68	mov	x0, x21
000000000034cc6c	bl	0x888f08 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5flushEv
000000000034cc70	add	x20, x19, #0x58
000000000034cc74	mov	x0, x20
000000000034cc78	bl	__ZNK16ScreenParameters20GetTotalWidthInBytesEv
000000000034cc7c	lsl	w23, w0, #3
000000000034cc80	add	x21, x19, #0xc0
000000000034cc84	ldr	w22, [x19, #0x114]
000000000034cc88	mov	x0, x22
000000000034cc8c	tbz	w22, #0x1f, 0x34ccb8
000000000034cc90	mov	x0, x21
000000000034cc94	bl	__ZNK5ccSet14CountTotalBitsEv
000000000034cc98	mov	x22, x0
000000000034cc9c	str	w0, [x19, #0x114]
000000000034cca0	tbnz	w0, #0x1f, 0x34ccac
000000000034cca4	mov	x0, x22
000000000034cca8	b	0x34ccb8
000000000034ccac	mov	x0, x21
000000000034ccb0	bl	__ZNK5ccSet14CountTotalBitsEv
000000000034ccb4	str	w0, [x19, #0x114]
000000000034ccb8	mov	w8, #0x64
000000000034ccbc	mul	w8, w0, w8
000000000034ccc0	scvtf	s0, w8
000000000034ccc4	scvtf	s1, w23
000000000034ccc8	fdiv	s0, s0, s1
000000000034cccc	fcvt	d1, s0
000000000034ccd0	fcmp	s0, #0.0
000000000034ccd4	fmov	d0, #-0.50000000
000000000034ccd8	fmov	d2, #0.50000000
000000000034ccdc	fcsel	d0, d2, d0, gt
000000000034cce0	fadd	d0, d0, d1
000000000034cce4	fcvtzs	w8, d0
000000000034cce8	stp	x22, x8, [sp]
000000000034ccec	adrp	x22, 1705 ; 0x9f5000
000000000034ccf0	add	x22, x22, #0x968
000000000034ccf4	adrp	x1, 1498 ; 0x926000
000000000034ccf8	add	x1, x1, #0x1c8 ; literal pool for: "Whole screen has %d bits (%d%% used):\n"
000000000034ccfc	mov	x0, x22
000000000034cd00	bl	__ZN8ccOutput6FormatEPKcz
000000000034cd04	add	x23, sp, #0x10
000000000034cd08	add	x8, sp, #0x10
000000000034cd0c	mov	x0, x21
000000000034cd10	mov	w1, #0x1388
000000000034cd14	mov	w2, #0x0
000000000034cd18	bl	__ZNK5ccSet9SetToTextEib
000000000034cd1c	ldrsb	w8, [sp, #0x27]
000000000034cd20	ldr	x9, [sp, #0x10]
000000000034cd24	cmp	w8, #0x0
000000000034cd28	csel	x1, x9, x23, lt
000000000034cd2c	mov	x0, x22
000000000034cd30	bl	__ZN8ccOutputlsEPKc
000000000034cd34	mov	x21, x0
000000000034cd38	ldr	w8, [x0, #0x74]
000000000034cd3c	cbnz	w8, 0x34cd94
000000000034cd40	ldr	x8, [x21, #0x78]!
000000000034cd44	ldur	x8, [x8, #-0x18]
000000000034cd48	add	x0, x21, x8
000000000034cd4c	sub	x8, x29, #0x38
000000000034cd50	bl	0x888b84 ; symbol stub for: __ZNKSt3__18ios_base6getlocEv
000000000034cd54	adrp	x1, 1624 ; 0x9a4000
000000000034cd58	ldr	x1, [x1, #0x768] ; literal pool symbol address: __ZNSt3__15ctypeIcE2idE
000000000034cd5c	sub	x0, x29, #0x38
000000000034cd60	bl	0x888b78 ; symbol stub for: __ZNKSt3__16locale9use_facetERNS0_2idE
000000000034cd64	ldr	x8, [x0]
000000000034cd68	ldr	x8, [x8, #0x38]
000000000034cd6c	mov	w1, #0xa
000000000034cd70	blr	x8
000000000034cd74	mov	x22, x0
000000000034cd78	sub	x0, x29, #0x38
000000000034cd7c	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
000000000034cd80	mov	x0, x21
000000000034cd84	mov	x1, x22
000000000034cd88	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
000000000034cd8c	mov	x0, x21
000000000034cd90	bl	0x888f08 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5flushEv
000000000034cd94	ldrsb	w8, [sp, #0x27]
000000000034cd98	tbz	w8, #0x1f, 0x34cda4
000000000034cd9c	ldr	x0, [sp, #0x10]
000000000034cda0	bl	0x889280 ; symbol stub for: __ZdlPv
000000000034cda4	ldrb	w8, [x19, #0x176]
000000000034cda8	cbz	w8, 0x34ce20
000000000034cdac	adrp	x0, 1705 ; 0x9f5000
000000000034cdb0	add	x0, x0, #0x968
000000000034cdb4	adrp	x1, 1498 ; 0x926000
000000000034cdb8	add	x1, x1, #0x1ef ; literal pool for: "Warning: 3-D screen was truncated"
000000000034cdbc	bl	__ZN8ccOutputlsEPKc
000000000034cdc0	ldr	w8, [x0, #0x74]
000000000034cdc4	cbnz	w8, 0x34ce20
000000000034cdc8	mov	x21, x0
000000000034cdcc	ldr	x8, [x21, #0x78]!
000000000034cdd0	ldur	x8, [x8, #-0x18]
000000000034cdd4	add	x0, x21, x8
000000000034cdd8	add	x8, sp, #0x10
000000000034cddc	bl	0x888b84 ; symbol stub for: __ZNKSt3__18ios_base6getlocEv
000000000034cde0	adrp	x1, 1624 ; 0x9a4000
000000000034cde4	ldr	x1, [x1, #0x768] ; literal pool symbol address: __ZNSt3__15ctypeIcE2idE
000000000034cde8	add	x0, sp, #0x10
000000000034cdec	bl	0x888b78 ; symbol stub for: __ZNKSt3__16locale9use_facetERNS0_2idE
000000000034cdf0	ldr	x8, [x0]
000000000034cdf4	ldr	x8, [x8, #0x38]
000000000034cdf8	mov	w1, #0xa
000000000034cdfc	blr	x8
000000000034ce00	mov	x22, x0
000000000034ce04	add	x0, sp, #0x10
000000000034ce08	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
000000000034ce0c	mov	x0, x21
000000000034ce10	mov	x1, x22
000000000034ce14	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
000000000034ce18	mov	x0, x21
000000000034ce1c	bl	0x888f08 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5flushEv
000000000034ce20	ldrb	w8, [x19, #0x175]
000000000034ce24	cbz	w8, 0x34ce9c
000000000034ce28	adrp	x0, 1705 ; 0x9f5000
000000000034ce2c	add	x0, x0, #0x968
000000000034ce30	adrp	x1, 1498 ; 0x926000
000000000034ce34	add	x1, x1, #0x211 ; literal pool for: "Screen generation failed"
000000000034ce38	bl	__ZN8ccOutputlsEPKc
000000000034ce3c	ldr	w8, [x0, #0x74]
000000000034ce40	cbnz	w8, 0x34ce9c
000000000034ce44	mov	x21, x0
000000000034ce48	ldr	x8, [x21, #0x78]!
000000000034ce4c	ldur	x8, [x8, #-0x18]
000000000034ce50	add	x0, x21, x8
000000000034ce54	add	x8, sp, #0x10
000000000034ce58	bl	0x888b84 ; symbol stub for: __ZNKSt3__18ios_base6getlocEv
000000000034ce5c	adrp	x1, 1624 ; 0x9a4000
000000000034ce60	ldr	x1, [x1, #0x768] ; literal pool symbol address: __ZNSt3__15ctypeIcE2idE
000000000034ce64	add	x0, sp, #0x10
000000000034ce68	bl	0x888b78 ; symbol stub for: __ZNKSt3__16locale9use_facetERNS0_2idE
000000000034ce6c	ldr	x8, [x0]
000000000034ce70	ldr	x8, [x8, #0x38]
000000000034ce74	mov	w1, #0xa
000000000034ce78	blr	x8
000000000034ce7c	mov	x22, x0
000000000034ce80	add	x0, sp, #0x10
000000000034ce84	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
000000000034ce88	mov	x0, x21
000000000034ce8c	mov	x1, x22
000000000034ce90	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
000000000034ce94	mov	x0, x21
000000000034ce98	bl	0x888f08 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5flushEv
000000000034ce9c	ldr	w8, [x20]
000000000034cea0	cmp	w8, #0x10
000000000034cea4	b.ne	0x34cf28
000000000034cea8	ldp	x21, x8, [x19, #0x18]
000000000034ceac	cmp	x21, x8
000000000034ceb0	b.eq	0x34cf28
000000000034ceb4	mov	w24, #0x0
000000000034ceb8	adrp	x22, 1705 ; 0x9f5000
000000000034cebc	add	x22, x22, #0x968
000000000034cec0	adrp	x23, 1498 ; 0x926000
000000000034cec4	add	x23, x23, #0x22a ; literal pool for: "3-D Query Facet%2d: "
000000000034cec8	str	x24, [sp]
000000000034cecc	mov	x0, x22
000000000034ced0	mov	x1, x23
000000000034ced4	bl	__ZN8ccOutput6FormatEPKcz
000000000034ced8	add	x0, sp, #0x10
000000000034cedc	mov	x1, x21
000000000034cee0	bl	__ZN5ccSetC1ERKS_
000000000034cee4	mov	x0, x20
000000000034cee8	mov	w1, #0x1
000000000034ceec	bl	__ZNK16ScreenParameters33GetWidthOfRegion_Non3d_InBytes_COEb
000000000034cef0	lsl	w1, w0, #3
000000000034cef4	add	x0, sp, #0x10
000000000034cef8	mov	w2, #0x0
000000000034cefc	mov	w3, #-0x1
000000000034cf00	bl	__ZN5ccSet9ShiftBitsEiii
000000000034cf04	add	x0, sp, #0x10
000000000034cf08	bl	__ZNK5ccSet4DumpEv
000000000034cf0c	add	x0, sp, #0x10
000000000034cf10	bl	__ZN5ccSetD1Ev
000000000034cf14	add	x21, x21, #0x58
000000000034cf18	add	w24, w24, #0x1
000000000034cf1c	ldr	x8, [x19, #0x20]
000000000034cf20	cmp	x21, x8
000000000034cf24	b.ne	0x34cec8
000000000034cf28	ldp	x29, x30, [sp, #0xa0]
000000000034cf2c	ldp	x20, x19, [sp, #0x90]
000000000034cf30	ldp	x22, x21, [sp, #0x80]
000000000034cf34	ldp	x24, x23, [sp, #0x70]
000000000034cf38	add	sp, sp, #0xb0
000000000034cf3c	ret
000000000034cf40	b	0x34cf58
000000000034cf44	b	0x34cf58
000000000034cf48	mov	x19, x0
000000000034cf4c	sub	x0, x29, #0x38
000000000034cf50	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
000000000034cf54	b	0x34cf6c
000000000034cf58	mov	x19, x0
000000000034cf5c	add	x0, sp, #0x10
000000000034cf60	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
000000000034cf64	b	0x34cf8c
000000000034cf68	mov	x19, x0
000000000034cf6c	ldrsb	w8, [sp, #0x27]
000000000034cf70	tbz	w8, #0x1f, 0x34cf8c
000000000034cf74	ldr	x0, [sp, #0x10]
000000000034cf78	bl	0x889280 ; symbol stub for: __ZdlPv
000000000034cf7c	b	0x34cf8c
000000000034cf80	mov	x19, x0
000000000034cf84	add	x0, sp, #0x10
000000000034cf88	bl	__ZN5ccSetD1Ev
000000000034cf8c	mov	x0, x19
000000000034cf90	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccScreen_Impl::DumpHeader() const`

- **符号原名**：`__ZNK13ccScreen_Impl10DumpHeaderEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：200 行

```asm
000000000034c8a0	sub	sp, sp, #0x50
000000000034c8a4	stp	x22, x21, [sp, #0x20]
000000000034c8a8	stp	x20, x19, [sp, #0x30]
000000000034c8ac	stp	x29, x30, [sp, #0x40]
000000000034c8b0	add	x29, sp, #0x40
000000000034c8b4	mov	x19, x0
000000000034c8b8	adrp	x0, 1705 ; 0x9f5000
000000000034c8bc	add	x0, x0, #0x968
000000000034c8c0	adrp	x1, 1498 ; 0x926000
000000000034c8c4	add	x1, x1, #0x191 ; literal pool for: "Screening info for "
000000000034c8c8	bl	__ZN8ccOutputlsEPKc
000000000034c8cc	mov	x20, x0
000000000034c8d0	ldr	x8, [x19]
000000000034c8d4	ldr	x8, [x8, #0x28]
000000000034c8d8	mov	x0, x19
000000000034c8dc	blr	x8
000000000034c8e0	ldr	x8, [x0]
000000000034c8e4	ldr	x8, [x8, #0x110]
000000000034c8e8	mov	x1, #0x0
000000000034c8ec	blr	x8
000000000034c8f0	ldrsb	w8, [x0, #0x17]
000000000034c8f4	ldr	x9, [x0]
000000000034c8f8	cmp	w8, #0x0
000000000034c8fc	csel	x1, x9, x0, lt
000000000034c900	mov	x0, x20
000000000034c904	bl	__ZN8ccOutputlsEPKc
000000000034c908	ldr	w8, [x0, #0x74]
000000000034c90c	cbnz	w8, 0x34c968
000000000034c910	mov	x20, x0
000000000034c914	ldr	x8, [x20, #0x78]!
000000000034c918	ldur	x8, [x8, #-0x18]
000000000034c91c	add	x0, x20, x8
000000000034c920	mov	x8, sp
000000000034c924	bl	0x888b84 ; symbol stub for: __ZNKSt3__18ios_base6getlocEv
000000000034c928	adrp	x1, 1624 ; 0x9a4000
000000000034c92c	ldr	x1, [x1, #0x768] ; literal pool symbol address: __ZNSt3__15ctypeIcE2idE
000000000034c930	mov	x0, sp
000000000034c934	bl	0x888b78 ; symbol stub for: __ZNKSt3__16locale9use_facetERNS0_2idE
000000000034c938	ldr	x8, [x0]
000000000034c93c	ldr	x8, [x8, #0x38]
000000000034c940	mov	w1, #0xa
000000000034c944	blr	x8
000000000034c948	mov	x21, x0
000000000034c94c	mov	x0, sp
000000000034c950	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
000000000034c954	mov	x0, x20
000000000034c958	mov	x1, x21
000000000034c95c	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
000000000034c960	mov	x0, x20
000000000034c964	bl	0x888f08 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5flushEv
000000000034c968	add	x0, x19, #0x58
000000000034c96c	mov	x20, sp
000000000034c970	mov	x8, sp
000000000034c974	mov	w1, #0x0
000000000034c978	bl	__ZNK16ScreenParameters14OneLineSummaryEb
000000000034c97c	ldrsb	w8, [sp, #0x17]
000000000034c980	ldr	x9, [sp]
000000000034c984	cmp	w8, #0x0
000000000034c988	csel	x1, x9, x20, lt
000000000034c98c	adrp	x0, 1705 ; 0x9f5000
000000000034c990	add	x0, x0, #0x968
000000000034c994	bl	__ZN8ccOutputlsEPKc
000000000034c998	mov	x20, x0
000000000034c99c	ldr	w8, [x0, #0x74]
000000000034c9a0	cbnz	w8, 0x34c9fc
000000000034c9a4	mov	x21, x20
000000000034c9a8	ldr	x8, [x21, #0x78]!
000000000034c9ac	ldur	x8, [x8, #-0x18]
000000000034c9b0	add	x0, x21, x8
000000000034c9b4	add	x8, sp, #0x18
000000000034c9b8	bl	0x888b84 ; symbol stub for: __ZNKSt3__18ios_base6getlocEv
000000000034c9bc	adrp	x1, 1624 ; 0x9a4000
000000000034c9c0	ldr	x1, [x1, #0x768] ; literal pool symbol address: __ZNSt3__15ctypeIcE2idE
000000000034c9c4	add	x0, sp, #0x18
000000000034c9c8	bl	0x888b78 ; symbol stub for: __ZNKSt3__16locale9use_facetERNS0_2idE
000000000034c9cc	ldr	x8, [x0]
000000000034c9d0	ldr	x8, [x8, #0x38]
000000000034c9d4	mov	w1, #0xa
000000000034c9d8	blr	x8
000000000034c9dc	mov	x22, x0
000000000034c9e0	add	x0, sp, #0x18
000000000034c9e4	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
000000000034c9e8	mov	x0, x21
000000000034c9ec	mov	x1, x22
000000000034c9f0	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
000000000034c9f4	mov	x0, x21
000000000034c9f8	bl	0x888f08 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5flushEv
000000000034c9fc	adrp	x1, 1498 ; 0x926000
000000000034ca00	add	x1, x1, #0x1a5 ; literal pool for: "Query = "
000000000034ca04	mov	x0, x20
000000000034ca08	bl	__ZN8ccOutputlsEPKc
000000000034ca0c	ldrb	w8, [x19, #0xac]
000000000034ca10	mov	w9, #0x54
000000000034ca14	mov	w10, #0x46
000000000034ca18	cmp	w8, #0x0
000000000034ca1c	csel	w1, w10, w9, eq
000000000034ca20	bl	__ZN8ccOutputlsEc
000000000034ca24	adrp	x1, 1498 ; 0x926000
000000000034ca28	add	x1, x1, #0x1ae ; literal pool for: "; Open-valent = "
000000000034ca2c	bl	__ZN8ccOutputlsEPKc
000000000034ca30	ldrb	w8, [x19, #0xad]
000000000034ca34	mov	w9, #0x54
000000000034ca38	mov	w10, #0x46
000000000034ca3c	cmp	w8, #0x0
000000000034ca40	csel	w1, w10, w9, eq
000000000034ca44	bl	__ZN8ccOutputlsEc
000000000034ca48	mov	x19, x0
000000000034ca4c	ldr	w8, [x0, #0x74]
000000000034ca50	cbnz	w8, 0x34caa8
000000000034ca54	ldr	x8, [x19, #0x78]!
000000000034ca58	ldur	x8, [x8, #-0x18]
000000000034ca5c	add	x0, x19, x8
000000000034ca60	add	x8, sp, #0x18
000000000034ca64	bl	0x888b84 ; symbol stub for: __ZNKSt3__18ios_base6getlocEv
000000000034ca68	adrp	x1, 1624 ; 0x9a4000
000000000034ca6c	ldr	x1, [x1, #0x768] ; literal pool symbol address: __ZNSt3__15ctypeIcE2idE
000000000034ca70	add	x0, sp, #0x18
000000000034ca74	bl	0x888b78 ; symbol stub for: __ZNKSt3__16locale9use_facetERNS0_2idE
000000000034ca78	ldr	x8, [x0]
000000000034ca7c	ldr	x8, [x8, #0x38]
000000000034ca80	mov	w1, #0xa
000000000034ca84	blr	x8
000000000034ca88	mov	x20, x0
000000000034ca8c	add	x0, sp, #0x18
000000000034ca90	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
000000000034ca94	mov	x0, x19
000000000034ca98	mov	x1, x20
000000000034ca9c	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
000000000034caa0	mov	x0, x19
000000000034caa4	bl	0x888f08 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5flushEv
000000000034caa8	ldrsb	w8, [sp, #0x17]
000000000034caac	tbz	w8, #0x1f, 0x34cab8
000000000034cab0	ldr	x0, [sp]
000000000034cab4	bl	0x889280 ; symbol stub for: __ZdlPv
000000000034cab8	adrp	x0, 1705 ; 0x9f5000
000000000034cabc	add	x0, x0, #0x968
000000000034cac0	adrp	x1, 1498 ; 0x926000
000000000034cac4	add	x1, x1, #0x1bf ; literal pool for: "Driver= "
000000000034cac8	bl	__ZN8ccOutputlsEPKc
000000000034cacc	mov	x19, x0
000000000034cad0	mov	x20, sp
000000000034cad4	mov	x8, sp
000000000034cad8	bl	__ZN8ccScreen16GetDriverVersionEv
000000000034cadc	ldrsb	w8, [sp, #0x17]
000000000034cae0	ldr	x9, [sp]
000000000034cae4	cmp	w8, #0x0
000000000034cae8	csel	x1, x9, x20, lt
000000000034caec	mov	x0, x19
000000000034caf0	bl	__ZN8ccOutputlsEPKc
000000000034caf4	mov	x19, x0
000000000034caf8	ldr	w8, [x0, #0x74]
000000000034cafc	cbnz	w8, 0x34cb54
000000000034cb00	ldr	x8, [x19, #0x78]!
000000000034cb04	ldur	x8, [x8, #-0x18]
000000000034cb08	add	x0, x19, x8
000000000034cb0c	add	x8, sp, #0x18
000000000034cb10	bl	0x888b84 ; symbol stub for: __ZNKSt3__18ios_base6getlocEv
000000000034cb14	adrp	x1, 1624 ; 0x9a4000
000000000034cb18	ldr	x1, [x1, #0x768] ; literal pool symbol address: __ZNSt3__15ctypeIcE2idE
000000000034cb1c	add	x0, sp, #0x18
000000000034cb20	bl	0x888b78 ; symbol stub for: __ZNKSt3__16locale9use_facetERNS0_2idE
000000000034cb24	ldr	x8, [x0]
000000000034cb28	ldr	x8, [x8, #0x38]
000000000034cb2c	mov	w1, #0xa
000000000034cb30	blr	x8
000000000034cb34	mov	x20, x0
000000000034cb38	add	x0, sp, #0x18
000000000034cb3c	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
000000000034cb40	mov	x0, x19
000000000034cb44	mov	x1, x20
000000000034cb48	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
000000000034cb4c	mov	x0, x19
000000000034cb50	bl	0x888f08 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5flushEv
000000000034cb54	ldrsb	w8, [sp, #0x17]
000000000034cb58	tbz	w8, #0x1f, 0x34cb64
000000000034cb5c	ldr	x0, [sp]
000000000034cb60	bl	0x889280 ; symbol stub for: __ZdlPv
000000000034cb64	ldp	x29, x30, [sp, #0x40]
000000000034cb68	ldp	x20, x19, [sp, #0x30]
000000000034cb6c	ldp	x22, x21, [sp, #0x20]
000000000034cb70	add	sp, sp, #0x50
000000000034cb74	ret
000000000034cb78	b	0x34cb80
000000000034cb7c	b	0x34cb80
000000000034cb80	mov	x19, x0
000000000034cb84	add	x0, sp, #0x18
000000000034cb88	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
000000000034cb8c	b	0x34cba8
000000000034cb90	mov	x19, x0
000000000034cb94	mov	x0, sp
000000000034cb98	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
000000000034cb9c	b	0x34cbb8
000000000034cba0	b	0x34cba4
000000000034cba4	mov	x19, x0
000000000034cba8	ldrsb	w8, [sp, #0x17]
000000000034cbac	tbz	w8, #0x1f, 0x34cbb8
000000000034cbb0	ldr	x0, [sp]
000000000034cbb4	bl	0x889280 ; symbol stub for: __ZdlPv
000000000034cbb8	mov	x0, x19
000000000034cbbc	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccScreen_Impl::ccScreen_Impl(ccMoleculeOrReaction const&, ccScreen::QueryFlag, ScreenParameters const&, ccSearchOptions const&, ccScreen::ScreenFlags, ScreenStat*)`

- **符号原名**：`__ZN13ccScreen_ImplC2ERK20ccMoleculeOrReactionN8ccScreen9QueryFlagERK16ScreenParametersRK15ccSearchOptionsNS3_11ScreenFlagsEP10ScreenStat`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：192 行

```asm
000000000034d42c	sub	sp, sp, #0x70
000000000034d430	stp	x26, x25, [sp, #0x20]
000000000034d434	stp	x24, x23, [sp, #0x30]
000000000034d438	stp	x22, x21, [sp, #0x40]
000000000034d43c	stp	x20, x19, [sp, #0x50]
000000000034d440	stp	x29, x30, [sp, #0x60]
000000000034d444	add	x29, sp, #0x60
000000000034d448	mov	x24, x6
000000000034d44c	mov	x20, x5
000000000034d450	mov	x25, x4
000000000034d454	mov	x21, x3
000000000034d458	mov	x22, x2
000000000034d45c	mov	x19, x0
000000000034d460	bl	__ZN8ccObjectC2Ev
000000000034d464	adrp	x8, 1657 ; 0x9c6000
000000000034d468	add	x8, x8, #0x828
000000000034d46c	str	x8, [x0]
000000000034d470	mov	x26, x0
000000000034d474	str	xzr, [x26, #0x18]!
000000000034d478	stp	xzr, xzr, [x0, #0x20]
000000000034d47c	add	x23, x0, #0x30
000000000034d480	mov	x0, x23
000000000034d484	mov	x1, x25
000000000034d488	bl	__ZN15ccSearchOptionsC2ERKS_
000000000034d48c	str	w20, [x19, #0x50]
000000000034d490	add	x20, x19, #0x58
000000000034d494	mov	x0, x20
000000000034d498	mov	x1, x21
000000000034d49c	bl	__ZN16ScreenParametersC1ERKS_
000000000034d4a0	cmp	w22, #0x1
000000000034d4a4	cset	w8, eq
000000000034d4a8	strb	w8, [x19, #0xac]
000000000034d4ac	ldr	w8, [x21]
000000000034d4b0	cmp	w8, #0x4
000000000034d4b4	cset	w8, eq
000000000034d4b8	strb	w8, [x19, #0xae]
000000000034d4bc	add	x21, x19, #0xc0
000000000034d4c0	mov	x0, x21
000000000034d4c4	mov	w1, #-0x1
000000000034d4c8	bl	__ZN5ccSetC1Ei
000000000034d4cc	add	x22, x19, #0x118
000000000034d4d0	mov	x0, x22
000000000034d4d4	mov	w1, #-0x1
000000000034d4d8	bl	__ZN5ccSetC1Ei
000000000034d4dc	add	x8, x19, #0x170
000000000034d4e0	str	wzr, [x19, #0x170]
000000000034d4e4	stur	wzr, [x8, #0x3]
000000000034d4e8	str	x24, [x19, #0x178]
000000000034d4ec	cmp	x24, #0x0
000000000034d4f0	cset	w8, eq
000000000034d4f4	strb	w8, [x19, #0x180]
000000000034d4f8	ldrh	w8, [x19, #0x5c]
000000000034d4fc	cbnz	w8, 0x34d514
000000000034d500	adrp	x8, 1690 ; 0x9e7000
000000000034d504	add	x8, x8, #0xe86
000000000034d508	ldrh	w1, [x8]
000000000034d50c	mov	x0, x20
000000000034d510	bl	__ZN16ScreenParameters10SetVersionEt
000000000034d514	mov	x0, x20
000000000034d518	bl	__ZN16ScreenParameters17MakeSaneByVersionEv
000000000034d51c	ldr	w8, [x20]
000000000034d520	cmp	w8, #0x20
000000000034d524	b.eq	0x34d538
000000000034d528	cmp	w8, #0x8
000000000034d52c	b.ne	0x34d540
000000000034d530	mov	w8, #0x3
000000000034d534	b	0x34d54c
000000000034d538	mov	w8, #0x2
000000000034d53c	b	0x34d54c
000000000034d540	ldrh	w8, [x19, #0x5c]
000000000034d544	cmp	w8, #0x30
000000000034d548	cset	w8, lo
000000000034d54c	str	w8, [x19, #0xa8]
000000000034d550	ldr	w8, [x19, #0x50]
000000000034d554	ubfx	w9, w8, #2, #1
000000000034d558	strb	w9, [x19, #0xb9]
000000000034d55c	tbnz	w8, #0x2, 0x34d568
000000000034d560	ldrb	w9, [x19, #0x180]
000000000034d564	cbnz	w9, 0x34d570
000000000034d568	orr	w8, w8, #0x2
000000000034d56c	str	w8, [x19, #0x50]
000000000034d570	ubfx	w8, w8, #1, #1
000000000034d574	strb	w8, [x19, #0xb8]
000000000034d578	ldrb	w8, [x19, #0xac]
000000000034d57c	cbnz	w8, 0x34d58c
000000000034d580	ldr	w8, [x23]
000000000034d584	orr	w8, w8, #0x8
000000000034d588	str	w8, [x23]
000000000034d58c	ldr	x8, [x19]
000000000034d590	ldr	x8, [x8, #0x40]
000000000034d594	mov	x0, x19
000000000034d598	blr	x8
000000000034d59c	strb	w0, [x19, #0xad]
000000000034d5a0	tbz	w0, #0x0, 0x34d5b4
000000000034d5a4	ldrb	w8, [x19, #0xae]
000000000034d5a8	cbz	w8, 0x34d5c0
000000000034d5ac	mov	w8, #0x3
000000000034d5b0	b	0x34d5c4
000000000034d5b4	mov	w8, #0x0
000000000034d5b8	str	wzr, [x19, #0xb0]
000000000034d5bc	b	0x34d5c8
000000000034d5c0	mov	w8, #0x1
000000000034d5c4	str	w8, [x19, #0xb0]
000000000034d5c8	ldr	w24, [x23]
000000000034d5cc	tbnz	w24, #0x2, 0x34d5d8
000000000034d5d0	ldrh	w9, [x19, #0x5c]
000000000034d5d4	b	0x34d604
000000000034d5d8	orr	w8, w8, #0x4
000000000034d5dc	str	w8, [x19, #0xb0]
000000000034d5e0	ldrh	w9, [x19, #0x5c]
000000000034d5e4	cmp	w9, #0x46
000000000034d5e8	b.lo	0x34d604
000000000034d5ec	ldr	w10, [x20]
000000000034d5f0	cmp	w10, #0x20
000000000034d5f4	b.ne	0x34d60c
000000000034d5f8	mov	w8, #0x3
000000000034d5fc	str	w8, [x19, #0xb0]
000000000034d600	b	0x34d60c
000000000034d604	cmp	w9, #0x3c
000000000034d608	b.ls	0x34d61c
000000000034d60c	str	w8, [x19, #0xb4]
000000000034d610	cmp	w9, #0x4e
000000000034d614	b.ls	0x34d624
000000000034d618	b	0x34d634
000000000034d61c	mov	w9, #0x3
000000000034d620	str	w9, [x19, #0xb4]
000000000034d624	ldrb	w9, [x19, #0xae]
000000000034d628	cbnz	w9, 0x34d634
000000000034d62c	and	w8, w8, #0xfffffffd
000000000034d630	str	w8, [x19, #0xb0]
000000000034d634	ldrb	w8, [x19, #0xac]
000000000034d638	cbnz	w8, 0x34d67c
000000000034d63c	ldr	w25, [x19, #0x34]
000000000034d640	mov	x8, sp
000000000034d644	mov	x0, x20
000000000034d648	mov	w1, #0x1
000000000034d64c	bl	__ZNK16ScreenParameters25GenerateDefaultSearchOptsEb
000000000034d650	mov	x1, sp
000000000034d654	mov	x0, x23
000000000034d658	bl	__ZN15ccSearchOptionsaSERKS_
000000000034d65c	and	w8, w24, #0x4
000000000034d660	ldrb	w9, [x19, #0xae]
000000000034d664	cbz	w9, 0x34d66c
000000000034d668	str	w25, [x19, #0x34]
000000000034d66c	ldr	w9, [x23]
000000000034d670	and	w9, w9, #0xfffffffb
000000000034d674	orr	w8, w9, w8
000000000034d678	str	w8, [x23]
000000000034d67c	mov	x0, x20
000000000034d680	bl	__ZNK16ScreenParameters20GetTotalWidthInBytesEv
000000000034d684	lsl	w1, w0, #3
000000000034d688	mov	x0, x21
000000000034d68c	mov	w2, #0x0
000000000034d690	mov	w3, #0x1
000000000034d694	bl	__ZN5ccSet6ResizeEibb
000000000034d698	mov	x0, x20
000000000034d69c	mov	w1, #0x1
000000000034d6a0	bl	__ZNK16ScreenParameters33GetWidthOfRegion_Non3d_InBytes_COEb
000000000034d6a4	lsl	w1, w0, #3
000000000034d6a8	mov	x0, x22
000000000034d6ac	mov	w2, #0x0
000000000034d6b0	mov	w3, #0x1
000000000034d6b4	bl	__ZN5ccSet6ResizeEibb
000000000034d6b8	mov	x0, x19
000000000034d6bc	ldp	x29, x30, [sp, #0x60]
000000000034d6c0	ldp	x20, x19, [sp, #0x50]
000000000034d6c4	ldp	x22, x21, [sp, #0x40]
000000000034d6c8	ldp	x24, x23, [sp, #0x30]
000000000034d6cc	ldp	x26, x25, [sp, #0x20]
000000000034d6d0	add	sp, sp, #0x70
000000000034d6d4	ret
000000000034d6d8	b	0x34d6f4
000000000034d6dc	mov	x23, x0
000000000034d6e0	b	0x34d700
000000000034d6e4	mov	x23, x0
000000000034d6e8	b	0x34d708
000000000034d6ec	mov	x23, x0
000000000034d6f0	b	0x34d710
000000000034d6f4	mov	x23, x0
000000000034d6f8	mov	x0, x22
000000000034d6fc	bl	__ZN5ccSetD1Ev
000000000034d700	mov	x0, x21
000000000034d704	bl	__ZN5ccSetD1Ev
000000000034d708	mov	x0, x20
000000000034d70c	bl	__ZN16ScreenParametersD1Ev
000000000034d710	str	x26, [sp]
000000000034d714	mov	x0, sp
000000000034d718	bl	__ZNSt3__16vectorI5ccSetNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
000000000034d71c	mov	x0, x19
000000000034d720	bl	__ZN8ccObjectD2Ev
000000000034d724	mov	x0, x23
000000000034d728	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccScreen_Impl::DumpScreenInfo(bool) const`

- **符号原名**：`__ZNK13ccScreen_Impl14DumpScreenInfoEb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：148 行

```asm
0000000000353e50	sub	sp, sp, #0x70
0000000000353e54	stp	x24, x23, [sp, #0x30]
0000000000353e58	stp	x22, x21, [sp, #0x40]
0000000000353e5c	stp	x20, x19, [sp, #0x50]
0000000000353e60	stp	x29, x30, [sp, #0x60]
0000000000353e64	add	x29, sp, #0x60
0000000000353e68	mov	x20, x1
0000000000353e6c	mov	x19, x0
0000000000353e70	bl	__ZNK13ccScreen_Impl10DumpHeaderEv
0000000000353e74	adrp	x21, 1698 ; 0x9f5000
0000000000353e78	add	x21, x21, #0x968
0000000000353e7c	adrp	x1, 1491 ; 0x926000
0000000000353e80	add	x1, x1, #0x23f ; literal pool for: "m_theme = "
0000000000353e84	mov	x0, x21
0000000000353e88	bl	__ZN8ccOutputlsEPKc
0000000000353e8c	mov	x22, x0
0000000000353e90	ldrsw	x8, [x19, #0xa8]
0000000000353e94	cmp	w8, #0x3
0000000000353e98	b.hi	0x353eac
0000000000353e9c	adrp	x9, 1651 ; 0x9c6000
0000000000353ea0	add	x9, x9, #0x950
0000000000353ea4	ldr	x1, [x9, x8, lsl #3]
0000000000353ea8	b	0x353eb4
0000000000353eac	adrp	x1, 1477 ; 0x918000
0000000000353eb0	add	x1, x1, #0xe79 ; literal pool for: "?"
0000000000353eb4	add	x23, sp, #0x18
0000000000353eb8	add	x0, sp, #0x18
0000000000353ebc	bl	__ZNSt3__112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2B8ue170006ILi0EEEPKc
0000000000353ec0	ldrsb	w8, [sp, #0x2f]
0000000000353ec4	ldr	x9, [sp, #0x18]
0000000000353ec8	cmp	w8, #0x0
0000000000353ecc	csel	x1, x9, x23, lt
0000000000353ed0	mov	x0, x22
0000000000353ed4	bl	__ZN8ccOutputlsEPKc
0000000000353ed8	adrp	x1, 1491 ; 0x926000
0000000000353edc	add	x1, x1, #0x24a ; literal pool for: ", m_hydrogenTreatment = "
0000000000353ee0	bl	__ZN8ccOutputlsEPKc
0000000000353ee4	mov	x22, x0
0000000000353ee8	ldr	w0, [x19, #0xb0]
0000000000353eec	mov	x23, sp
0000000000353ef0	mov	x8, sp
0000000000353ef4	bl	__Z27ccHydrogenTreatmentAsStringj
0000000000353ef8	ldrsb	w8, [sp, #0x17]
0000000000353efc	ldr	x9, [sp]
0000000000353f00	cmp	w8, #0x0
0000000000353f04	csel	x1, x9, x23, lt
0000000000353f08	mov	x0, x22
0000000000353f0c	bl	__ZN8ccOutputlsEPKc
0000000000353f10	ldrsb	w8, [sp, #0x17]
0000000000353f14	tbz	w8, #0x1f, 0x353f20
0000000000353f18	ldr	x0, [sp]
0000000000353f1c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000353f20	ldrsb	w8, [sp, #0x2f]
0000000000353f24	tbz	w8, #0x1f, 0x353f30
0000000000353f28	ldr	x0, [sp, #0x18]
0000000000353f2c	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000353f30	ldp	w9, w8, [x19, #0xb0]
0000000000353f34	cmp	w8, w9
0000000000353f38	b.eq	0x353f94
0000000000353f3c	adrp	x0, 1698 ; 0x9f5000
0000000000353f40	add	x0, x0, #0x968
0000000000353f44	adrp	x1, 1491 ; 0x926000
0000000000353f48	add	x1, x1, #0x263 ; literal pool for: " (m_hydrogenTreatmentInFe = "
0000000000353f4c	bl	__ZN8ccOutputlsEPKc
0000000000353f50	mov	x22, x0
0000000000353f54	ldr	w0, [x19, #0xb4]
0000000000353f58	add	x23, sp, #0x18
0000000000353f5c	add	x8, sp, #0x18
0000000000353f60	bl	__Z27ccHydrogenTreatmentAsStringj
0000000000353f64	ldrsb	w8, [sp, #0x2f]
0000000000353f68	ldr	x9, [sp, #0x18]
0000000000353f6c	cmp	w8, #0x0
0000000000353f70	csel	x1, x9, x23, lt
0000000000353f74	mov	x0, x22
0000000000353f78	bl	__ZN8ccOutputlsEPKc
0000000000353f7c	mov	w1, #0x29
0000000000353f80	bl	__ZN8ccOutputlsEc
0000000000353f84	ldrsb	w8, [sp, #0x2f]
0000000000353f88	tbz	w8, #0x1f, 0x353f94
0000000000353f8c	ldr	x0, [sp, #0x18]
0000000000353f90	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000353f94	ldr	w8, [x21, #0x74]
0000000000353f98	cbnz	w8, 0x353ff8
0000000000353f9c	mov	x8, x21
0000000000353fa0	ldr	x9, [x8, #0x78]!
0000000000353fa4	ldur	x9, [x9, #-0x18]
0000000000353fa8	add	x0, x8, x9
0000000000353fac	add	x8, sp, #0x18
0000000000353fb0	bl	0x888b84 ; symbol stub for: __ZNKSt3__18ios_base6getlocEv
0000000000353fb4	adrp	x1, 1617 ; 0x9a4000
0000000000353fb8	ldr	x1, [x1, #0x768] ; literal pool symbol address: __ZNSt3__15ctypeIcE2idE
0000000000353fbc	add	x0, sp, #0x18
0000000000353fc0	bl	0x888b78 ; symbol stub for: __ZNKSt3__16locale9use_facetERNS0_2idE
0000000000353fc4	ldr	x8, [x0]
0000000000353fc8	ldr	x8, [x8, #0x38]
0000000000353fcc	mov	w1, #0xa
0000000000353fd0	blr	x8
0000000000353fd4	mov	x22, x0
0000000000353fd8	add	x0, sp, #0x18
0000000000353fdc	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
0000000000353fe0	add	x21, x21, #0x78
0000000000353fe4	mov	x0, x21
0000000000353fe8	mov	x1, x22
0000000000353fec	bl	0x888efc ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE3putEc
0000000000353ff0	mov	x0, x21
0000000000353ff4	bl	0x888f08 ; symbol stub for: __ZNSt3__113basic_ostreamIcNS_11char_traitsIcEEE5flushEv
0000000000353ff8	ldrb	w8, [x19, #0xb8]
0000000000353ffc	cbz	w8, 0x354014
0000000000354000	ldr	x0, [x19, #0x178]
0000000000354004	cbz	x0, 0x354010
0000000000354008	bl	__ZN10ScreenStat12Analyze_PrivEv
000000000035400c	ldr	x0, [x19, #0x178]
0000000000354010	bl	__ZNK10ScreenStat14DumpGenerationEv
0000000000354014	mov	x0, x19
0000000000354018	mov	x1, x20
000000000035401c	bl	__ZNK13ccScreen_Impl11DumpSummaryEb
0000000000354020	ldrb	w8, [x19, #0xb8]
0000000000354024	cbz	w8, 0x35403c
0000000000354028	ldr	x0, [x19, #0x178]
000000000035402c	cbz	x0, 0x354038
0000000000354030	bl	__ZN10ScreenStat12Analyze_PrivEv
0000000000354034	ldr	x0, [x19, #0x178]
0000000000354038	bl	__ZNK10ScreenStat14DumpStatisticsEv
000000000035403c	ldp	x29, x30, [sp, #0x60]
0000000000354040	ldp	x20, x19, [sp, #0x50]
0000000000354044	ldp	x22, x21, [sp, #0x40]
0000000000354048	ldp	x24, x23, [sp, #0x30]
000000000035404c	add	sp, sp, #0x70
0000000000354050	ret
0000000000354054	mov	x19, x0
0000000000354058	add	x0, sp, #0x18
000000000035405c	bl	0x889148 ; symbol stub for: __ZNSt3__16localeD1Ev
0000000000354060	b	0x354098
0000000000354064	b	0x354084
0000000000354068	mov	x19, x0
000000000035406c	ldrsb	w8, [sp, #0x17]
0000000000354070	tbz	w8, #0x1f, 0x354088
0000000000354074	ldr	x0, [sp]
0000000000354078	bl	0x889280 ; symbol stub for: __ZdlPv
000000000035407c	b	0x354088
0000000000354080	b	0x354084
0000000000354084	mov	x19, x0
0000000000354088	ldrsb	w8, [sp, #0x2f]
000000000035408c	tbz	w8, #0x1f, 0x354098
0000000000354090	ldr	x0, [sp, #0x18]
0000000000354094	bl	0x889280 ; symbol stub for: __ZdlPv
0000000000354098	mov	x0, x19
000000000035409c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccScreen_Impl::NumTimesElementTypePresent(ccMolecule const&, ccSet const&, bool)`

- **符号原名**：`__ZN13ccScreen_Impl26NumTimesElementTypePresentERK10ccMoleculeRK5ccSetb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：125 行

```asm
00000000003536d4	sub	sp, sp, #0x80
00000000003536d8	stp	d9, d8, [sp, #0x10]
00000000003536dc	stp	x28, x27, [sp, #0x20]
00000000003536e0	stp	x26, x25, [sp, #0x30]
00000000003536e4	stp	x24, x23, [sp, #0x40]
00000000003536e8	stp	x22, x21, [sp, #0x50]
00000000003536ec	stp	x20, x19, [sp, #0x60]
00000000003536f0	stp	x29, x30, [sp, #0x70]
00000000003536f4	add	x29, sp, #0x70
00000000003536f8	mov	x19, x3
00000000003536fc	mov	x20, x2
0000000000353700	mov	x21, x1
0000000000353704	ldrb	w8, [x0, #0xad]
0000000000353708	cbz	w8, 0x353714
000000000035370c	mov	w22, #0x0
0000000000353710	b	0x353724
0000000000353714	mov	x0, x20
0000000000353718	mov	w1, #0x1
000000000035371c	bl	__ZNK5ccSet5IsMemEi
0000000000353720	mov	x22, x0
0000000000353724	mov	x0, x20
0000000000353728	mov	w1, #0x6
000000000035372c	bl	__ZNK5ccSet5IsMemEi
0000000000353730	mov	x23, x0
0000000000353734	mov	x0, x21
0000000000353738	mov	w1, #0x20
000000000035373c	mov	w2, #0x10
0000000000353740	mov	w3, #0x0
0000000000353744	mov	x4, #0x0
0000000000353748	bl	__ZNK10ccMolecule10GetAdjInfoEPP5ccErrS2_NS_9CtOptionsEPb
000000000035374c	mov	x24, x0
0000000000353750	mov	x0, x21
0000000000353754	bl	__ZNK10ccMolecule14GetValenceInfoEv
0000000000353758	mov	x25, x0
000000000035375c	mov	x0, x21
0000000000353760	bl	__ZNK10ccMolecule16HasStoichiometryEv
0000000000353764	mov	x26, x0
0000000000353768	ldr	x8, [x21]
000000000035376c	ldr	x8, [x8, #0x130]
0000000000353770	mov	x0, x21
0000000000353774	blr	x8
0000000000353778	cmp	w0, #0x1
000000000035377c	b.lt	0x35389c
0000000000353780	mov	x27, #0x0
0000000000353784	eor	w8, w23, #0x1
0000000000353788	str	w8, [sp, #0xc]
000000000035378c	movi	d8, #0000000000000000
0000000000353790	ldr	x8, [x21]
0000000000353794	ldr	x8, [x8, #0x198]
0000000000353798	mov	x0, x21
000000000035379c	mov	x1, x27
00000000003537a0	blr	x8
00000000003537a4	mov	x28, x0
00000000003537a8	bl	__ZNK6ccAtom10AsLinkNodeEv
00000000003537ac	cbz	x0, 0x3537bc
00000000003537b0	ldr	w8, [x0, #0x6c]
00000000003537b4	cmp	w8, #0x1
00000000003537b8	b.lt	0x3537f0
00000000003537bc	ldr	w28, [x28, #0x14]
00000000003537c0	mov	x0, x20
00000000003537c4	mov	x1, x28
00000000003537c8	bl	__ZNK5ccSet5IsMemEi
00000000003537cc	tbz	w0, #0x0, 0x353810
00000000003537d0	fmov	d0, #1.00000000
00000000003537d4	cbz	w26, 0x3537e8
00000000003537d8	mov	x0, x24
00000000003537dc	bl	__ZNK5ccAdj11GetFragInfoEv
00000000003537e0	mov	x1, x27
00000000003537e4	bl	__ZNK10ccFragInfo21GetAtomsStoichiometryEi
00000000003537e8	fadd	d8, d8, d0
00000000003537ec	tbnz	w19, #0x0, 0x3538a0
00000000003537f0	add	x27, x27, #0x1
00000000003537f4	ldr	x8, [x21]
00000000003537f8	ldr	x8, [x8, #0x130]
00000000003537fc	mov	x0, x21
0000000000353800	blr	x8
0000000000353804	cmp	x27, w0, sxtw
0000000000353808	b.lt	0x353790
000000000035380c	b	0x3538a0
0000000000353810	cmp	w28, #0xdd
0000000000353814	b.ne	0x35383c
0000000000353818	ldr	x8, [x21]
000000000035381c	ldr	x8, [x8, #0x198]
0000000000353820	mov	x0, x21
0000000000353824	mov	x1, x27
0000000000353828	blr	x8
000000000035382c	add	x1, x0, #0x78
0000000000353830	mov	x0, x20
0000000000353834	bl	__ZNK5ccSet8ContainsERKS_
0000000000353838	tbnz	w0, #0x0, 0x3537d0
000000000035383c	cbz	w22, 0x353874
0000000000353840	ldr	x8, [x25, #0x60]
0000000000353844	ldrb	w9, [x8, x27]
0000000000353848	and	w8, w9, #0xf
000000000035384c	cmn	w8, w9, lsr #4
0000000000353850	cset	w10, ne
0000000000353854	ldr	w11, [sp, #0xc]
0000000000353858	orr	w10, w10, w11
000000000035385c	tbz	w10, #0x0, 0x35388c
0000000000353860	lsr	w9, w9, #4
0000000000353864	neg	w8, w8
0000000000353868	cmp	w9, w8
000000000035386c	b.ne	0x3537d0
0000000000353870	b	0x3537f0
0000000000353874	sub	w8, w28, #0xeb
0000000000353878	cmp	w8, #0x2
000000000035387c	cset	w8, lo
0000000000353880	and	w8, w23, w8
0000000000353884	tbnz	w8, #0x0, 0x3537d0
0000000000353888	b	0x3537f0
000000000035388c	sub	w8, w28, #0xeb
0000000000353890	cmp	w8, #0x2
0000000000353894	b.lo	0x3537d0
0000000000353898	b	0x3537f0
000000000035389c	movi	d8, #0000000000000000
00000000003538a0	fcvtzs	w0, d8
00000000003538a4	ldp	x29, x30, [sp, #0x70]
00000000003538a8	ldp	x20, x19, [sp, #0x60]
00000000003538ac	ldp	x22, x21, [sp, #0x50]
00000000003538b0	ldp	x24, x23, [sp, #0x40]
00000000003538b4	ldp	x26, x25, [sp, #0x30]
00000000003538b8	ldp	x28, x27, [sp, #0x20]
00000000003538bc	ldp	d9, d8, [sp, #0x10]
00000000003538c0	add	sp, sp, #0x80
00000000003538c4	ret
```

### `ccScreen_Impl::ccScreen_Impl(ccScreen_Impl const&)`

- **符号原名**：`__ZN13ccScreen_ImplC2ERKS_`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：107 行

```asm
000000000034de74	sub	sp, sp, #0x60
000000000034de78	stp	x26, x25, [sp, #0x10]
000000000034de7c	stp	x24, x23, [sp, #0x20]
000000000034de80	stp	x22, x21, [sp, #0x30]
000000000034de84	stp	x20, x19, [sp, #0x40]
000000000034de88	stp	x29, x30, [sp, #0x50]
000000000034de8c	add	x29, sp, #0x50
000000000034de90	mov	x22, x1
000000000034de94	mov	x19, x0
000000000034de98	bl	__ZN8ccObjectC2Ev
000000000034de9c	adrp	x8, 1657 ; 0x9c6000
000000000034dea0	add	x8, x8, #0x828
000000000034dea4	str	x8, [x0]
000000000034dea8	mov	x20, x0
000000000034deac	str	xzr, [x20, #0x18]!
000000000034deb0	stp	xzr, xzr, [x0, #0x20]
000000000034deb4	ldp	x1, x2, [x22, #0x18]
000000000034deb8	sub	x8, x2, x1
000000000034debc	asr	x8, x8, #3
000000000034dec0	mov	x9, #0x8ba3
000000000034dec4	movk	x9, #0xba2e, lsl #16
000000000034dec8	movk	x9, #0xa2e8, lsl #32
000000000034decc	movk	x9, #0x2e8b, lsl #48
000000000034ded0	mul	x3, x8, x9
000000000034ded4	mov	x0, x20
000000000034ded8	bl	__ZNSt3__16vectorI5ccSetNS_9allocatorIS1_EEE16__init_with_sizeB8ue170006IPS1_S6_EEvT_T0_m
000000000034dedc	add	x0, x19, #0x30
000000000034dee0	add	x1, x22, #0x30
000000000034dee4	bl	__ZN15ccSearchOptionsC2ERKS_
000000000034dee8	ldr	w8, [x22, #0x50]
000000000034deec	str	w8, [x19, #0x50]
000000000034def0	add	x21, x19, #0x58
000000000034def4	add	x1, x22, #0x58
000000000034def8	mov	x0, x21
000000000034defc	bl	__ZN16ScreenParametersC1ERKS_
000000000034df00	ldr	w8, [x22, #0xa8]
000000000034df04	str	w8, [x19, #0xa8]
000000000034df08	ldrb	w8, [x22, #0xac]
000000000034df0c	strb	w8, [x19, #0xac]
000000000034df10	ldurh	w8, [x22, #0xad]
000000000034df14	sturh	w8, [x19, #0xad]
000000000034df18	ldr	d0, [x22, #0xb0]
000000000034df1c	str	d0, [x19, #0xb0]
000000000034df20	ldrh	w8, [x22, #0xb8]
000000000034df24	strh	w8, [x19, #0xb8]
000000000034df28	add	x23, x19, #0xc0
000000000034df2c	add	x1, x22, #0xc0
000000000034df30	mov	x0, x23
000000000034df34	bl	__ZN5ccSetC1ERKS_
000000000034df38	add	x24, x19, #0x118
000000000034df3c	add	x1, x22, #0x118
000000000034df40	mov	x0, x24
000000000034df44	bl	__ZN5ccSetC1ERKS_
000000000034df48	ldr	w8, [x22, #0x170]
000000000034df4c	str	w8, [x19, #0x170]
000000000034df50	ldrb	w8, [x22, #0x174]
000000000034df54	strb	w8, [x19, #0x174]
000000000034df58	add	x8, x19, #0x175
000000000034df5c	add	x9, x22, #0x175
000000000034df60	ldrh	w9, [x9]
000000000034df64	strh	w9, [x8]
000000000034df68	str	xzr, [x19, #0x178]
000000000034df6c	strb	wzr, [x19, #0x180]
000000000034df70	ldr	x22, [x22, #0x178]
000000000034df74	cbz	x22, 0x34df98
000000000034df78	mov	w0, #0x2e0
000000000034df7c	bl	0x889298 ; symbol stub for: __Znwm
000000000034df80	mov	x25, x0
000000000034df84	mov	x1, x22
000000000034df88	bl	__ZN10ScreenStatC2ERKS_
000000000034df8c	str	x25, [x19, #0x178]
000000000034df90	mov	w8, #0x1
000000000034df94	strb	w8, [x19, #0x180]
000000000034df98	mov	x0, x19
000000000034df9c	ldp	x29, x30, [sp, #0x50]
000000000034dfa0	ldp	x20, x19, [sp, #0x40]
000000000034dfa4	ldp	x22, x21, [sp, #0x30]
000000000034dfa8	ldp	x24, x23, [sp, #0x20]
000000000034dfac	ldp	x26, x25, [sp, #0x10]
000000000034dfb0	add	sp, sp, #0x60
000000000034dfb4	ret
000000000034dfb8	mov	x22, x0
000000000034dfbc	mov	x0, x25
000000000034dfc0	bl	0x889280 ; symbol stub for: __ZdlPv
000000000034dfc4	b	0x34dfcc
000000000034dfc8	mov	x22, x0
000000000034dfcc	mov	x0, x24
000000000034dfd0	bl	__ZN5ccSetD1Ev
000000000034dfd4	b	0x34dfdc
000000000034dfd8	mov	x22, x0
000000000034dfdc	mov	x0, x23
000000000034dfe0	bl	__ZN5ccSetD1Ev
000000000034dfe4	b	0x34dfec
000000000034dfe8	mov	x22, x0
000000000034dfec	mov	x0, x21
000000000034dff0	bl	__ZN16ScreenParametersD1Ev
000000000034dff4	b	0x34e004
000000000034dff8	mov	x22, x0
000000000034dffc	b	0x34e010
000000000034e000	mov	x22, x0
000000000034e004	str	x20, [sp, #0x8]
000000000034e008	add	x0, sp, #0x8
000000000034e00c	bl	__ZNSt3__16vectorI5ccSetNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
000000000034e010	mov	x0, x19
000000000034e014	bl	__ZN8ccObjectD2Ev
000000000034e018	mov	x0, x22
000000000034e01c	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccScreen_Impl::Make_HalideCount_Screen(ccMoleculeOrReaction const&)`

- **符号原名**：`__ZN13ccScreen_Impl23Make_HalideCount_ScreenERK20ccMoleculeOrReaction`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：88 行

```asm
00000000003511cc	sub	sp, sp, #0xf0
00000000003511d0	stp	x24, x23, [sp, #0xb0]
00000000003511d4	stp	x22, x21, [sp, #0xc0]
00000000003511d8	stp	x20, x19, [sp, #0xd0]
00000000003511dc	stp	x29, x30, [sp, #0xe0]
00000000003511e0	add	x29, sp, #0xe0
00000000003511e4	mov	x20, x1
00000000003511e8	mov	x19, x0
00000000003511ec	ldr	x8, [x1]
00000000003511f0	ldr	x8, [x8, #0xd0]
00000000003511f4	mov	x0, x1
00000000003511f8	mov	x1, #0x0
00000000003511fc	blr	x8
0000000000351200	cbz	x0, 0x3512f0
0000000000351204	mov	x21, x0
0000000000351208	mov	w23, #0x0
000000000035120c	bl	__Z6ccGlobv
0000000000351210	add	x22, x0, #0x68
0000000000351214	mov	x8, sp
0000000000351218	mov	w0, #0xde
000000000035121c	bl	__Z9ccMakeSeti
0000000000351220	add	x8, sp, #0x58
0000000000351224	mov	x1, sp
0000000000351228	mov	x0, x22
000000000035122c	bl	__ZNK5ccSetorERKS_
0000000000351230	add	x2, sp, #0x58
0000000000351234	mov	x0, x19
0000000000351238	mov	x1, x21
000000000035123c	mov	w3, #0x0
0000000000351240	bl	__ZN13ccScreen_Impl26NumTimesElementTypePresentERK10ccMoleculeRK5ccSetb
0000000000351244	add	w23, w0, w23
0000000000351248	add	x0, sp, #0x58
000000000035124c	bl	__ZN5ccSetD1Ev
0000000000351250	mov	x0, sp
0000000000351254	bl	__ZN5ccSetD1Ev
0000000000351258	ldr	x8, [x20]
000000000035125c	ldr	x8, [x8, #0xd0]
0000000000351260	mov	x0, x20
0000000000351264	mov	x1, x21
0000000000351268	blr	x8
000000000035126c	mov	x21, x0
0000000000351270	cbnz	x0, 0x35120c
0000000000351274	cmp	w23, #0x0
0000000000351278	b.le	0x3512f0
000000000035127c	ldrh	w8, [x19, #0x5c]
0000000000351280	cmp	w8, #0x4f
0000000000351284	b.ne	0x351294
0000000000351288	mov	w8, #0x1
000000000035128c	cbnz	w8, 0x3512b8
0000000000351290	b	0x3512f0
0000000000351294	adrp	x2, 1493 ; 0x926000
0000000000351298	add	x2, x2, #0x102 ; literal pool for: "ELM_TYP: Halide"
000000000035129c	mov	x0, x19
00000000003512a0	mov	w1, #0x2b
00000000003512a4	bl	__ZN13ccScreen_Impl15StampAndLog_DedE12DedicatedKeyPKc
00000000003512a8	ldrh	w8, [x19, #0x5c]
00000000003512ac	cmp	w8, #0x3c
00000000003512b0	cset	w8, hi
00000000003512b4	cbz	w8, 0x3512f0
00000000003512b8	cmp	w23, #0x6
00000000003512bc	b.lo	0x3512f0
00000000003512c0	adrp	x2, 1493 ; 0x926000
00000000003512c4	add	x2, x2, #0x112 ; literal pool for: "ELM_TYP: Halide_x6"
00000000003512c8	mov	x0, x19
00000000003512cc	mov	w1, #0x2c
00000000003512d0	bl	__ZN13ccScreen_Impl15StampAndLog_DedE12DedicatedKeyPKc
00000000003512d4	cmp	w23, #0xc
00000000003512d8	b.lo	0x3512f0
00000000003512dc	adrp	x2, 1493 ; 0x926000
00000000003512e0	add	x2, x2, #0x125 ; literal pool for: "ELM_TYP: Halide_x12"
00000000003512e4	mov	x0, x19
00000000003512e8	mov	w1, #0x2d
00000000003512ec	bl	__ZN13ccScreen_Impl15StampAndLog_DedE12DedicatedKeyPKc
00000000003512f0	ldp	x29, x30, [sp, #0xe0]
00000000003512f4	ldp	x20, x19, [sp, #0xd0]
00000000003512f8	ldp	x22, x21, [sp, #0xc0]
00000000003512fc	ldp	x24, x23, [sp, #0xb0]
0000000000351300	add	sp, sp, #0xf0
0000000000351304	ret
0000000000351308	mov	x19, x0
000000000035130c	add	x0, sp, #0x58
0000000000351310	bl	__ZN5ccSetD1Ev
0000000000351314	b	0x35131c
0000000000351318	mov	x19, x0
000000000035131c	mov	x0, sp
0000000000351320	bl	__ZN5ccSetD1Ev
0000000000351324	mov	x0, x19
0000000000351328	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccScreen_Impl::NeedToAdjustMoleculeForQueryBonds(ccMolecule const&) const`

- **符号原名**：`__ZNK13ccScreen_Impl33NeedToAdjustMoleculeForQueryBondsERK10ccMolecule`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：66 行

```asm
000000000034d90c	stp	x22, x21, [sp, #-0x30]!
000000000034d910	stp	x20, x19, [sp, #0x10]
000000000034d914	stp	x29, x30, [sp, #0x20]
000000000034d918	add	x29, sp, #0x20
000000000034d91c	ldrb	w8, [x0, #0x30]
000000000034d920	mov	w9, #0x9
000000000034d924	tst	w8, w9
000000000034d928	b.ne	0x34d9f4
000000000034d92c	ldrb	w8, [x0, #0xae]
000000000034d930	cbnz	w8, 0x34d9f4
000000000034d934	mov	x19, x1
000000000034d938	ldrb	w8, [x1, #0x31]
000000000034d93c	tbz	w8, #0x4, 0x34d9f4
000000000034d940	ldr	x8, [x19]
000000000034d944	ldr	x8, [x8, #0x138]
000000000034d948	mov	x0, x19
000000000034d94c	blr	x8
000000000034d950	cmp	w0, #0x1
000000000034d954	b.lt	0x34d9f4
000000000034d958	mov	w20, #0x0
000000000034d95c	ldr	x8, [x19]
000000000034d960	ldr	x8, [x8, #0x1a8]
000000000034d964	mov	x0, x19
000000000034d968	mov	x1, x20
000000000034d96c	blr	x8
000000000034d970	cbz	x0, 0x34d9d8
000000000034d974	mov	x22, x0
000000000034d978	ldr	w8, [x0, #0x1c]
000000000034d97c	cmp	w8, #0x7
000000000034d980	b.ne	0x34d9d8
000000000034d984	add	x21, x22, #0x30
000000000034d988	ldr	w0, [x22, #0x84]
000000000034d98c	tbz	w0, #0x1f, 0x34d99c
000000000034d990	mov	x0, x21
000000000034d994	bl	__ZNK5ccSet14CountTotalBitsEv
000000000034d998	str	w0, [x22, #0x84]
000000000034d99c	cmp	w0, #0x2
000000000034d9a0	b.ne	0x34d9d8
000000000034d9a4	mov	x0, x21
000000000034d9a8	mov	w1, #0x6
000000000034d9ac	bl	__ZNK5ccSet5IsMemEi
000000000034d9b0	cbz	w0, 0x34d9d8
000000000034d9b4	mov	w22, #0x1
000000000034d9b8	mov	x0, x21
000000000034d9bc	mov	w1, #0x1
000000000034d9c0	bl	__ZNK5ccSet5IsMemEi
000000000034d9c4	tbnz	w0, #0x0, 0x34d9f8
000000000034d9c8	mov	x0, x21
000000000034d9cc	mov	w1, #0x2
000000000034d9d0	bl	__ZNK5ccSet5IsMemEi
000000000034d9d4	tbnz	w0, #0x0, 0x34da0c
000000000034d9d8	add	w20, w20, #0x1
000000000034d9dc	ldr	x8, [x19]
000000000034d9e0	ldr	x8, [x8, #0x138]
000000000034d9e4	mov	x0, x19
000000000034d9e8	blr	x8
000000000034d9ec	cmp	w20, w0
000000000034d9f0	b.lt	0x34d95c
000000000034d9f4	mov	w22, #0x0
000000000034d9f8	mov	x0, x22
000000000034d9fc	ldp	x29, x30, [sp, #0x20]
000000000034da00	ldp	x20, x19, [sp, #0x10]
000000000034da04	ldp	x22, x21, [sp], #0x30
000000000034da08	ret
000000000034da0c	mov	w22, #0x1
000000000034da10	b	0x34d9f8
```

### `ccScreen_Impl::MatchTanimoto(void const*) const`

- **符号原名**：`__ZNK13ccScreen_Impl13MatchTanimotoEPKv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：65 行

```asm
000000000034c4b0	sub	sp, sp, #0xa0
000000000034c4b4	stp	x24, x23, [sp, #0x60]
000000000034c4b8	stp	x22, x21, [sp, #0x70]
000000000034c4bc	stp	x20, x19, [sp, #0x80]
000000000034c4c0	stp	x29, x30, [sp, #0x90]
000000000034c4c4	add	x29, sp, #0x90
000000000034c4c8	mov	x19, x0
000000000034c4cc	add	x21, x0, #0x118
000000000034c4d0	mov	x0, x21
000000000034c4d4	mov	w2, #-0x1
000000000034c4d8	mov	w3, #0x0
000000000034c4dc	bl	__ZN5ccSet11SetBitsAddrEPvib
000000000034c4e0	add	x22, x19, #0xc0
000000000034c4e4	ldr	w8, [x19, #0x30]
000000000034c4e8	mov	w9, #0x9
000000000034c4ec	and	w23, w8, w9
000000000034c4f0	mov	x0, x22
000000000034c4f4	mov	x1, x21
000000000034c4f8	bl	__ZNK5ccSet16IntersectionSizeERKS_
000000000034c4fc	mov	x20, x0
000000000034c500	cbz	w23, 0x34c53c
000000000034c504	add	x8, sp, #0x8
000000000034c508	mov	x0, x22
000000000034c50c	mov	x1, x21
000000000034c510	bl	__ZNK5ccSetorERKS_
000000000034c514	ldr	w21, [sp, #0x5c]
000000000034c518	tbz	w21, #0x1f, 0x34c52c
000000000034c51c	add	x0, sp, #0x8
000000000034c520	bl	__ZNK5ccSet14CountTotalBitsEv
000000000034c524	mov	x21, x0
000000000034c528	str	w0, [sp, #0x5c]
000000000034c52c	add	x0, sp, #0x8
000000000034c530	bl	__ZN5ccSetD1Ev
000000000034c534	cbnz	w21, 0x34c548
000000000034c538	b	0x34c56c
000000000034c53c	ldr	w21, [x19, #0x114]
000000000034c540	tbnz	w21, #0x1f, 0x34c558
000000000034c544	cbz	w21, 0x34c56c
000000000034c548	scvtf	d0, w20
000000000034c54c	scvtf	d1, w21
000000000034c550	fdiv	d0, d0, d1
000000000034c554	b	0x34c588
000000000034c558	mov	x0, x22
000000000034c55c	bl	__ZNK5ccSet14CountTotalBitsEv
000000000034c560	mov	x21, x0
000000000034c564	str	w0, [x19, #0x114]
000000000034c568	cbnz	w21, 0x34c548
000000000034c56c	movi	d0, #0000000000000000
000000000034c570	cbnz	w20, 0x34c588
000000000034c574	ldr	w8, [x19, #0x168]
000000000034c578	cmn	w8, #0x1
000000000034c57c	movi	d0, #0000000000000000
000000000034c580	fmov	d1, #1.00000000
000000000034c584	fcsel	d0, d1, d0, eq
000000000034c588	ldp	x29, x30, [sp, #0x90]
000000000034c58c	ldp	x20, x19, [sp, #0x80]
000000000034c590	ldp	x22, x21, [sp, #0x70]
000000000034c594	ldp	x24, x23, [sp, #0x60]
000000000034c598	add	sp, sp, #0xa0
000000000034c59c	ret
000000000034c5a0	mov	x19, x0
000000000034c5a4	add	x0, sp, #0x8
000000000034c5a8	bl	__ZN5ccSetD1Ev
000000000034c5ac	mov	x0, x19
000000000034c5b0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccScreen_Impl::IsCharged() const`

- **符号原名**：`__ZNK13ccScreen_Impl9IsChargedEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：58 行

```asm
000000000034bda4	stp	x22, x21, [sp, #-0x30]!
000000000034bda8	stp	x20, x19, [sp, #0x10]
000000000034bdac	stp	x29, x30, [sp, #0x20]
000000000034bdb0	add	x29, sp, #0x20
000000000034bdb4	mov	x22, x0
000000000034bdb8	add	x21, x0, #0x58
000000000034bdbc	mov	x0, x21
000000000034bdc0	mov	w1, #0x26
000000000034bdc4	bl	__ZNK16ScreenParameters4KtoBE12DedicatedKey
000000000034bdc8	mov	x2, x0
000000000034bdcc	mov	x0, x21
000000000034bdd0	mov	w1, #0x0
000000000034bdd4	mov	x3, #0x0
000000000034bdd8	bl	__ZNK16ScreenParameters27ConvertSegmentIndexToBitnumENS_11SegmentTypeEiPi
000000000034bddc	mov	x19, x0
000000000034bde0	mov	x0, x21
000000000034bde4	mov	w1, #0x27
000000000034bde8	bl	__ZNK16ScreenParameters4KtoBE12DedicatedKey
000000000034bdec	mov	x2, x0
000000000034bdf0	mov	x0, x21
000000000034bdf4	mov	w1, #0x0
000000000034bdf8	mov	x3, #0x0
000000000034bdfc	bl	__ZNK16ScreenParameters27ConvertSegmentIndexToBitnumENS_11SegmentTypeEiPi
000000000034be00	mov	x20, x0
000000000034be04	mov	x0, x21
000000000034be08	mov	w1, #0x28
000000000034be0c	bl	__ZNK16ScreenParameters4KtoBE12DedicatedKey
000000000034be10	mov	x2, x0
000000000034be14	mov	x0, x21
000000000034be18	mov	w1, #0x0
000000000034be1c	mov	x3, #0x0
000000000034be20	bl	__ZNK16ScreenParameters27ConvertSegmentIndexToBitnumENS_11SegmentTypeEiPi
000000000034be24	mov	x21, x0
000000000034be28	add	x22, x22, #0xc0
000000000034be2c	mov	x0, x22
000000000034be30	mov	x1, x19
000000000034be34	bl	__ZNK5ccSet5IsMemEi
000000000034be38	tbnz	w0, #0x0, 0x34be4c
000000000034be3c	mov	x0, x22
000000000034be40	mov	x1, x20
000000000034be44	bl	__ZNK5ccSet5IsMemEi
000000000034be48	tbz	w0, #0x0, 0x34be54
000000000034be4c	mov	w0, #0x1
000000000034be50	b	0x34be7c
000000000034be54	mov	x0, x22
000000000034be58	mov	x1, x21
000000000034be5c	bl	__ZNK5ccSet5IsMemEi
000000000034be60	mov	w8, #0x1
000000000034be64	orr	w9, w19, w20
000000000034be68	mov	w10, #-0x1
000000000034be6c	eor	w9, w10, w9, asr #31
000000000034be70	bic	w9, w9, w21, asr #31
000000000034be74	tst	w0, #0x1
000000000034be78	csel	w0, w8, w9, ne
000000000034be7c	ldp	x29, x30, [sp, #0x20]
000000000034be80	ldp	x20, x19, [sp, #0x10]
000000000034be84	ldp	x22, x21, [sp], #0x30
000000000034be88	ret
```

### `ccScreen_Impl::MatchesTargetBitscreen(void const*, unsigned long, bool) const`

- **符号原名**：`__ZNK13ccScreen_Impl22MatchesTargetBitscreenEPKvmb`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：57 行

```asm
000000000034bf14	sub	sp, sp, #0x50
000000000034bf18	stp	x22, x21, [sp, #0x20]
000000000034bf1c	stp	x20, x19, [sp, #0x30]
000000000034bf20	stp	x29, x30, [sp, #0x40]
000000000034bf24	add	x29, sp, #0x40
000000000034bf28	mov	x19, x3
000000000034bf2c	mov	x22, x2
000000000034bf30	mov	x21, x1
000000000034bf34	mov	x20, x0
000000000034bf38	add	x0, x0, #0x58
000000000034bf3c	mov	w1, #0x1
000000000034bf40	bl	__ZNK16ScreenParameters33GetWidthOfRegion_Non3d_InBytes_COEb
000000000034bf44	lsl	w8, w0, #3
000000000034bf48	sxtw	x8, w8
000000000034bf4c	cmp	x8, x22
000000000034bf50	b.ls	0x34bfbc
000000000034bf54	lsr	x1, x8, #3
000000000034bf58	add	x8, x22, #0x7
000000000034bf5c	lsr	x22, x8, #3
000000000034bf60	strb	wzr, [sp, #0x7]
000000000034bf64	add	x0, sp, #0x8
000000000034bf68	add	x2, sp, #0x7
000000000034bf6c	bl	__ZNSt3__16vectorIhNS_9allocatorIhEEEC2EmRKh
000000000034bf70	ldr	x0, [sp, #0x8]
000000000034bf74	mov	x1, x21
000000000034bf78	mov	x2, x22
000000000034bf7c	bl	0x889688 ; symbol stub for: _memcpy
000000000034bf80	ldr	x1, [sp, #0x8]
000000000034bf84	mov	x0, x20
000000000034bf88	mov	x2, x19
000000000034bf8c	bl	__ZNK13ccScreen_Impl22MatchesTargetBitscreenEPKvb
000000000034bf90	mov	x19, x0
000000000034bf94	ldr	x0, [sp, #0x8]
000000000034bf98	cbz	x0, 0x34bfa4
000000000034bf9c	str	x0, [sp, #0x10]
000000000034bfa0	bl	0x889280 ; symbol stub for: __ZdlPv
000000000034bfa4	mov	x0, x19
000000000034bfa8	ldp	x29, x30, [sp, #0x40]
000000000034bfac	ldp	x20, x19, [sp, #0x30]
000000000034bfb0	ldp	x22, x21, [sp, #0x20]
000000000034bfb4	add	sp, sp, #0x50
000000000034bfb8	ret
000000000034bfbc	mov	x0, x20
000000000034bfc0	mov	x1, x21
000000000034bfc4	mov	x2, x19
000000000034bfc8	ldp	x29, x30, [sp, #0x40]
000000000034bfcc	ldp	x20, x19, [sp, #0x30]
000000000034bfd0	ldp	x22, x21, [sp, #0x20]
000000000034bfd4	add	sp, sp, #0x50
000000000034bfd8	b	__ZNK13ccScreen_Impl22MatchesTargetBitscreenEPKvb
000000000034bfdc	mov	x19, x0
000000000034bfe0	ldr	x0, [sp, #0x8]
000000000034bfe4	cbz	x0, 0x34bff0
000000000034bfe8	str	x0, [sp, #0x10]
000000000034bfec	bl	0x889280 ; symbol stub for: __ZdlPv
000000000034bff0	mov	x0, x19
000000000034bff4	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccScreen_Impl::Hash(unsigned int, unsigned int)`

- **符号原名**：`__ZN13ccScreen_Impl4HashEjj`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：55 行

```asm
000000000034cfec	ldr	w8, [x0, #0x74]
000000000034cff0	sub	w8, w8, #0x1
000000000034cff4	cmp	w8, #0x6
000000000034cff8	b.hi	0x34d02c
000000000034cffc	adrp	x9, 1559 ; 0x963000
000000000034d000	add	x9, x9, #0x20
000000000034d004	adr	x10, #16
000000000034d008	ldrb	w11, [x9, x8]
000000000034d00c	add	x10, x10, x11, lsl #2
000000000034d010	br	x10
000000000034d014	mov	w8, #0xaaab
000000000034d018	movk	w8, #0xaaaa, lsl #16
000000000034d01c	umull	x8, w1, w8
000000000034d020	lsr	x8, x8, #33
000000000034d024	and	w9, w1, #0x3
000000000034d028	b	0x34d0b0
000000000034d02c	mov	w8, #0x4925
000000000034d030	movk	w8, #0x2492, lsl #16
000000000034d034	umull	x8, w1, w8
000000000034d038	lsr	x8, x8, #32
000000000034d03c	sub	w9, w1, w8
000000000034d040	add	w8, w8, w9, lsr #1
000000000034d044	and	w9, w1, #0x7
000000000034d048	add	w1, w9, w8, lsr #2
000000000034d04c	b	0x34d0b4
000000000034d050	mov	w8, #0xcccd
000000000034d054	movk	w8, #0xcccc, lsl #16
000000000034d058	umull	x8, w1, w8
000000000034d05c	lsr	x8, x8, #34
000000000034d060	mov	w9, #0x5
000000000034d064	b	0x34d094
000000000034d068	mov	w8, #0x8ba3
000000000034d06c	movk	w8, #0xba2e, lsl #16
000000000034d070	umull	x8, w1, w8
000000000034d074	lsr	x8, x8, #35
000000000034d078	mov	w9, #0xb
000000000034d07c	b	0x34d094
000000000034d080	mov	w8, #0xec4f
000000000034d084	movk	w8, #0x4ec4, lsl #16
000000000034d088	umull	x8, w1, w8
000000000034d08c	lsr	x8, x8, #34
000000000034d090	mov	w9, #0xd
000000000034d094	and	w9, w1, w9
000000000034d098	b	0x34d0b0
000000000034d09c	mov	w8, #0xf0f1
000000000034d0a0	movk	w8, #0xf0f0, lsl #16
000000000034d0a4	umull	x8, w1, w8
000000000034d0a8	lsr	x8, x8, #36
000000000034d0ac	and	w9, w1, #0xf
000000000034d0b0	add	w1, w8, w9
000000000034d0b4	udiv	w8, w1, w2
000000000034d0b8	msub	w0, w8, w2, w1
000000000034d0bc	ret
000000000034d0c0	ror	w1, w1, #0x10
000000000034d0c4	b	0x34d0b4
```

### `ccScreen_Impl::Tanimoto(ccSet const&, ccSet const&, bool)`

- **符号原名**：`__ZN13ccScreen_Impl8TanimotoERK5ccSetS2_b`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：52 行

```asm
000000000034c5b8	sub	sp, sp, #0x90
000000000034c5bc	stp	x22, x21, [sp, #0x60]
000000000034c5c0	stp	x20, x19, [sp, #0x70]
000000000034c5c4	stp	x29, x30, [sp, #0x80]
000000000034c5c8	add	x29, sp, #0x80
000000000034c5cc	mov	x21, x2
000000000034c5d0	mov	x19, x1
000000000034c5d4	mov	x22, x0
000000000034c5d8	bl	__ZNK5ccSet16IntersectionSizeERKS_
000000000034c5dc	mov	x20, x0
000000000034c5e0	cbz	w21, 0x34c610
000000000034c5e4	ldr	w21, [x22, #0x54]
000000000034c5e8	tbz	w21, #0x1f, 0x34c5fc
000000000034c5ec	mov	x0, x22
000000000034c5f0	bl	__ZNK5ccSet14CountTotalBitsEv
000000000034c5f4	mov	x21, x0
000000000034c5f8	str	w0, [x22, #0x54]
000000000034c5fc	cbz	w21, 0x34c644
000000000034c600	scvtf	d0, w20
000000000034c604	scvtf	d1, w21
000000000034c608	fdiv	d0, d0, d1
000000000034c60c	b	0x34c660
000000000034c610	add	x8, sp, #0x8
000000000034c614	mov	x0, x22
000000000034c618	mov	x1, x19
000000000034c61c	bl	__ZNK5ccSetorERKS_
000000000034c620	ldr	w21, [sp, #0x5c]
000000000034c624	tbz	w21, #0x1f, 0x34c638
000000000034c628	add	x0, sp, #0x8
000000000034c62c	bl	__ZNK5ccSet14CountTotalBitsEv
000000000034c630	mov	x21, x0
000000000034c634	str	w0, [sp, #0x5c]
000000000034c638	add	x0, sp, #0x8
000000000034c63c	bl	__ZN5ccSetD1Ev
000000000034c640	cbnz	w21, 0x34c600
000000000034c644	movi	d0, #0000000000000000
000000000034c648	cbnz	w20, 0x34c660
000000000034c64c	ldr	w8, [x19, #0x50]
000000000034c650	cmn	w8, #0x1
000000000034c654	movi	d0, #0000000000000000
000000000034c658	fmov	d1, #1.00000000
000000000034c65c	fcsel	d0, d1, d0, eq
000000000034c660	ldp	x29, x30, [sp, #0x80]
000000000034c664	ldp	x20, x19, [sp, #0x70]
000000000034c668	ldp	x22, x21, [sp, #0x60]
000000000034c66c	add	sp, sp, #0x90
000000000034c670	ret
000000000034c674	mov	x19, x0
000000000034c678	add	x0, sp, #0x8
000000000034c67c	bl	__ZN5ccSetD1Ev
000000000034c680	mov	x0, x19
000000000034c684	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccScreen_Impl::StampAndLog_Ded(DedicatedKey, char const*)`

- **符号原名**：`__ZN13ccScreen_Impl15StampAndLog_DedE12DedicatedKeyPKc`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：46 行

```asm
000000000035361c	sub	sp, sp, #0x60
0000000000353620	stp	x22, x21, [sp, #0x30]
0000000000353624	stp	x20, x19, [sp, #0x40]
0000000000353628	stp	x29, x30, [sp, #0x50]
000000000035362c	add	x29, sp, #0x50
0000000000353630	mov	x20, x2
0000000000353634	mov	x21, x1
0000000000353638	mov	x19, x0
000000000035363c	add	x22, x0, #0x58
0000000000353640	mov	x0, x22
0000000000353644	bl	__ZNK16ScreenParameters4KtoBE12DedicatedKey
0000000000353648	mov	x4, x0
000000000035364c	ldrb	w8, [x19, #0xb9]
0000000000353650	cmp	w8, #0x0
0000000000353654	csel	x7, xzr, x20, eq
0000000000353658	str	wzr, [sp]
000000000035365c	add	x20, sp, #0x8
0000000000353660	add	x0, sp, #0x8
0000000000353664	mov	w1, #0x0
0000000000353668	mov	w2, #-0x1
000000000035366c	mov	x3, x21
0000000000353670	mov	w5, #-0x1
0000000000353674	mov	w6, #-0x1
0000000000353678	bl	__ZN10ScreenStat11KeyAndValueC2EN16ScreenParameters11SegmentTypeENS_10StampTypesEjiiiPKcj
000000000035367c	ldr	w1, [sp, #0x8]
0000000000353680	ldr	w2, [sp, #0x14]
0000000000353684	add	x3, x20, #0x10
0000000000353688	mov	x0, x22
000000000035368c	bl	__ZNK16ScreenParameters27ConvertSegmentIndexToBitnumENS_11SegmentTypeEiPi
0000000000353690	str	w0, [sp, #0x1c]
0000000000353694	add	x21, sp, #0x8
0000000000353698	add	x1, sp, #0x8
000000000035369c	mov	x0, x19
00000000003536a0	bl	__ZN13ccScreen_Impl8Stamp_kvERN10ScreenStat11KeyAndValueE
00000000003536a4	add	x0, x21, #0x18
00000000003536a8	bl	__Z13DeleteAndNullINSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEEvRPT_
00000000003536ac	ldp	x29, x30, [sp, #0x50]
00000000003536b0	ldp	x20, x19, [sp, #0x40]
00000000003536b4	ldp	x22, x21, [sp, #0x30]
00000000003536b8	add	sp, sp, #0x60
00000000003536bc	ret
00000000003536c0	mov	x19, x0
00000000003536c4	add	x0, x20, #0x18
00000000003536c8	bl	__Z13DeleteAndNullINSt3__112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEEvRPT_
00000000003536cc	mov	x0, x19
00000000003536d0	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccScreen_Impl::ContainsBenzene() const`

- **符号原名**：`__ZNK13ccScreen_Impl15ContainsBenzeneEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：43 行

```asm
000000000034c728	stp	x22, x21, [sp, #-0x30]!
000000000034c72c	stp	x20, x19, [sp, #0x10]
000000000034c730	stp	x29, x30, [sp, #0x20]
000000000034c734	add	x29, sp, #0x20
000000000034c738	ldr	x8, [x0, #0x78]
000000000034c73c	cbz	x8, 0x34c75c
000000000034c740	ldp	x9, x10, [x8]
000000000034c744	ldrh	w8, [x0, #0x5c]
000000000034c748	cmp	x9, x10
000000000034c74c	b.eq	0x34c760
000000000034c750	cmp	w8, #0x4f
000000000034c754	b.ne	0x34c780
000000000034c758	b	0x34c760
000000000034c75c	ldrh	w8, [x0, #0x5c]
000000000034c760	cmp	w8, #0x3d
000000000034c764	b.lo	0x34c780
000000000034c768	add	x19, x0, #0x58
000000000034c76c	ldr	w9, [x19]
000000000034c770	cmp	w9, #0x20
000000000034c774	b.ne	0x34c798
000000000034c778	cmp	w8, #0x45
000000000034c77c	b.ls	0x34c798
000000000034c780	mov	w20, #0x0
000000000034c784	mov	x0, x20
000000000034c788	ldp	x29, x30, [sp, #0x20]
000000000034c78c	ldp	x20, x19, [sp, #0x10]
000000000034c790	ldp	x22, x21, [sp], #0x30
000000000034c794	ret
000000000034c798	add	x20, x0, #0xc0
000000000034c79c	mov	x0, x19
000000000034c7a0	mov	w1, #0x32
000000000034c7a4	bl	__ZNK16ScreenParameters4KtoBE12DedicatedKey
000000000034c7a8	mov	x21, x0
000000000034c7ac	mov	x0, x20
000000000034c7b0	mov	x1, x21
000000000034c7b4	bl	__ZNK5ccSet5IsMemEi
000000000034c7b8	mov	w20, #-0x1
000000000034c7bc	cbz	w0, 0x34c784
000000000034c7c0	mov	x0, x19
000000000034c7c4	bl	__ZNK16ScreenParameters23GetNumUncondensableKeysEv
000000000034c7c8	cmp	w21, w0
000000000034c7cc	cneg	w20, w20, le
000000000034c7d0	b	0x34c784
```

### `ccScreen_Impl::ContainsCyclohexane() const`

- **符号原名**：`__ZNK13ccScreen_Impl19ContainsCyclohexaneEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：43 行

```asm
000000000034c7dc	stp	x22, x21, [sp, #-0x30]!
000000000034c7e0	stp	x20, x19, [sp, #0x10]
000000000034c7e4	stp	x29, x30, [sp, #0x20]
000000000034c7e8	add	x29, sp, #0x20
000000000034c7ec	ldr	x8, [x0, #0x78]
000000000034c7f0	cbz	x8, 0x34c810
000000000034c7f4	ldp	x9, x10, [x8]
000000000034c7f8	ldrh	w8, [x0, #0x5c]
000000000034c7fc	cmp	x9, x10
000000000034c800	b.eq	0x34c814
000000000034c804	cmp	w8, #0x4f
000000000034c808	b.ne	0x34c834
000000000034c80c	b	0x34c814
000000000034c810	ldrh	w8, [x0, #0x5c]
000000000034c814	cmp	w8, #0x3d
000000000034c818	b.lo	0x34c834
000000000034c81c	add	x19, x0, #0x58
000000000034c820	ldr	w9, [x19]
000000000034c824	cmp	w9, #0x20
000000000034c828	b.ne	0x34c84c
000000000034c82c	cmp	w8, #0x45
000000000034c830	b.ls	0x34c84c
000000000034c834	mov	w20, #0x0
000000000034c838	mov	x0, x20
000000000034c83c	ldp	x29, x30, [sp, #0x20]
000000000034c840	ldp	x20, x19, [sp, #0x10]
000000000034c844	ldp	x22, x21, [sp], #0x30
000000000034c848	ret
000000000034c84c	add	x20, x0, #0xc0
000000000034c850	mov	x0, x19
000000000034c854	mov	w1, #0x33
000000000034c858	bl	__ZNK16ScreenParameters4KtoBE12DedicatedKey
000000000034c85c	mov	x21, x0
000000000034c860	mov	x0, x20
000000000034c864	mov	x1, x21
000000000034c868	bl	__ZNK5ccSet5IsMemEi
000000000034c86c	mov	w20, #-0x1
000000000034c870	cbz	w0, 0x34c838
000000000034c874	mov	x0, x19
000000000034c878	bl	__ZNK16ScreenParameters23GetNumUncondensableKeysEv
000000000034c87c	cmp	w21, w0
000000000034c880	cneg	w20, w20, le
000000000034c884	b	0x34c838
```

### `ccScreen_Impl::GetBitset(ScreenParameters::SegmentType) const`

- **符号原名**：`__ZNK13ccScreen_Impl9GetBitsetEN16ScreenParameters11SegmentTypeE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：37 行

```asm
000000000034bd08	sub	sp, sp, #0x40
000000000034bd0c	stp	x22, x21, [sp, #0x10]
000000000034bd10	stp	x20, x19, [sp, #0x20]
000000000034bd14	stp	x29, x30, [sp, #0x30]
000000000034bd18	add	x29, sp, #0x30
000000000034bd1c	mov	x20, x1
000000000034bd20	mov	x21, x0
000000000034bd24	mov	x19, x8
000000000034bd28	add	x1, x0, #0xc0
000000000034bd2c	mov	x0, x8
000000000034bd30	bl	__ZN5ccSetC1ERKS_
000000000034bd34	str	xzr, [sp, #0x8]
000000000034bd38	add	x0, x21, #0x58
000000000034bd3c	add	x2, sp, #0xc
000000000034bd40	add	x3, sp, #0x8
000000000034bd44	mov	x1, x20
000000000034bd48	bl	__ZNK16ScreenParameters18GetSegmentLocationENS_11SegmentTypeERiS1_
000000000034bd4c	ldr	w1, [sp, #0xc]
000000000034bd50	tbnz	w1, #0x1f, 0x34bd6c
000000000034bd54	ldr	w8, [sp, #0x8]
000000000034bd58	sub	w2, w8, #0x1
000000000034bd5c	mov	x0, x19
000000000034bd60	mov	w3, #0x0
000000000034bd64	bl	__ZN5ccSet19ClearOutsideOfRangeEiib
000000000034bd68	b	0x34bd74
000000000034bd6c	mov	x0, x19
000000000034bd70	bl	__ZN5ccSet5clearEv
000000000034bd74	ldp	x29, x30, [sp, #0x30]
000000000034bd78	ldp	x20, x19, [sp, #0x20]
000000000034bd7c	ldp	x22, x21, [sp, #0x10]
000000000034bd80	add	sp, sp, #0x40
000000000034bd84	ret
000000000034bd88	mov	x20, x0
000000000034bd8c	mov	x0, x19
000000000034bd90	bl	__ZN5ccSetD1Ev
000000000034bd94	mov	x0, x20
000000000034bd98	bl	0x888b00 ; symbol stub for: __Unwind_Resume
```

### `ccScreen_Impl::~ccScreen_Impl()`

- **符号原名**：`__ZN13ccScreen_ImplD2Ev`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：37 行

```asm
000000000034d878	sub	sp, sp, #0x30
000000000034d87c	stp	x20, x19, [sp, #0x10]
000000000034d880	stp	x29, x30, [sp, #0x20]
000000000034d884	add	x29, sp, #0x20
000000000034d888	mov	x19, x0
000000000034d88c	adrp	x8, 1657 ; 0x9c6000
000000000034d890	add	x8, x8, #0x828
000000000034d894	str	x8, [x0]
000000000034d898	ldrb	w8, [x0, #0x180]
000000000034d89c	cbz	w8, 0x34d8c8
000000000034d8a0	ldr	x0, [x19, #0x178]
000000000034d8a4	cbz	x0, 0x34d8c8
000000000034d8a8	bl	__ZNK8ccObject7IsValidEv
000000000034d8ac	cbz	w0, 0x34d8c8
000000000034d8b0	ldr	x0, [x19, #0x178]
000000000034d8b4	cbz	x0, 0x34d8c4
000000000034d8b8	ldr	x8, [x0]
000000000034d8bc	ldr	x8, [x8, #0x8]
000000000034d8c0	blr	x8
000000000034d8c4	str	xzr, [x19, #0x178]
000000000034d8c8	add	x0, x19, #0x118
000000000034d8cc	bl	__ZN5ccSetD1Ev
000000000034d8d0	add	x0, x19, #0xc0
000000000034d8d4	bl	__ZN5ccSetD1Ev
000000000034d8d8	add	x0, x19, #0x58
000000000034d8dc	bl	__ZN16ScreenParametersD1Ev
000000000034d8e0	add	x8, x19, #0x18
000000000034d8e4	str	x8, [sp, #0x8]
000000000034d8e8	add	x0, sp, #0x8
000000000034d8ec	bl	__ZNSt3__16vectorI5ccSetNS_9allocatorIS1_EEE16__destroy_vectorclB8ue170006Ev
000000000034d8f0	mov	x0, x19
000000000034d8f4	bl	__ZN8ccObjectD2Ev
000000000034d8f8	ldp	x29, x30, [sp, #0x20]
000000000034d8fc	ldp	x20, x19, [sp, #0x10]
000000000034d900	add	sp, sp, #0x30
000000000034d904	ret
000000000034d908	bl	___clang_call_terminate
```

### `ccScreen_Impl::RemoveFalsePositiveBitsDueToQueryBonds()`

- **符号原名**：`__ZN13ccScreen_Impl38RemoveFalsePositiveBitsDueToQueryBondsEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：30 行

```asm
000000000034d800	stp	x20, x19, [sp, #-0x20]!
000000000034d804	stp	x29, x30, [sp, #0x10]
000000000034d808	add	x29, sp, #0x10
000000000034d80c	add	x19, x0, #0xc0
000000000034d810	mov	x0, x19
000000000034d814	mov	w1, #0x2c
000000000034d818	mov	w2, #0x0
000000000034d81c	bl	__ZN5ccSet6SetMemEib
000000000034d820	mov	x0, x19
000000000034d824	mov	w1, #0x49
000000000034d828	mov	w2, #0x0
000000000034d82c	bl	__ZN5ccSet6SetMemEib
000000000034d830	mov	x0, x19
000000000034d834	mov	w1, #0x4a
000000000034d838	mov	w2, #0x0
000000000034d83c	bl	__ZN5ccSet6SetMemEib
000000000034d840	mov	x0, x19
000000000034d844	mov	w1, #0x51
000000000034d848	mov	w2, #0x0
000000000034d84c	bl	__ZN5ccSet6SetMemEib
000000000034d850	mov	x0, x19
000000000034d854	mov	w1, #0xb9
000000000034d858	mov	w2, #0x0
000000000034d85c	bl	__ZN5ccSet6SetMemEib
000000000034d860	mov	x0, x19
000000000034d864	mov	w1, #0xba
000000000034d868	mov	w2, #0x0
000000000034d86c	ldp	x29, x30, [sp, #0x10]
000000000034d870	ldp	x20, x19, [sp], #0x20
000000000034d874	b	__ZN5ccSet6SetMemEib
```

### `ccScreen_Impl::IfOnIn_T_TurnOnIn_Q(DedicatedKey, ccSet&) const`

- **符号原名**：`__ZNK13ccScreen_Impl19IfOnIn_T_TurnOnIn_QE12DedicatedKeyR5ccSet`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：24 行

```asm
000000000034e2f0	stp	x22, x21, [sp, #-0x30]!
000000000034e2f4	stp	x20, x19, [sp, #0x10]
000000000034e2f8	stp	x29, x30, [sp, #0x20]
000000000034e2fc	add	x29, sp, #0x20
000000000034e300	mov	x19, x2
000000000034e304	mov	x21, x0
000000000034e308	add	x0, x0, #0x58
000000000034e30c	bl	__ZNK16ScreenParameters4KtoBE12DedicatedKey
000000000034e310	mov	x20, x0
000000000034e314	add	x0, x21, #0x118
000000000034e318	mov	x1, x20
000000000034e31c	bl	__ZNK5ccSet5IsMemEi
000000000034e320	cbz	w0, 0x34e340
000000000034e324	mov	x0, x19
000000000034e328	mov	x1, x20
000000000034e32c	mov	w2, #0x1
000000000034e330	ldp	x29, x30, [sp, #0x20]
000000000034e334	ldp	x20, x19, [sp, #0x10]
000000000034e338	ldp	x22, x21, [sp], #0x30
000000000034e33c	b	__ZN5ccSet6SetMemEib
000000000034e340	ldp	x29, x30, [sp, #0x20]
000000000034e344	ldp	x20, x19, [sp, #0x10]
000000000034e348	ldp	x22, x21, [sp], #0x30
000000000034e34c	ret
```

### `ccScreen_Impl::IsOpenValence() const`

- **符号原名**：`__ZNK13ccScreen_Impl13IsOpenValenceEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：22 行

```asm
000000000034e174	ldr	w8, [x0, #0x30]
000000000034e178	mov	w9, #0x9
000000000034e17c	tst	w8, w9
000000000034e180	b.eq	0x34e1c4
000000000034e184	ldrb	w9, [x0, #0xae]
000000000034e188	mov	w0, #0x1
000000000034e18c	cbnz	w9, 0x34e1c0
000000000034e190	mov	w9, #0x201
000000000034e194	and	w9, w8, w9
000000000034e198	mov	w10, #0x101
000000000034e19c	and	w10, w8, w10
000000000034e1a0	mov	w11, #0x401
000000000034e1a4	and	w8, w8, w11
000000000034e1a8	cmp	w8, #0x400
000000000034e1ac	cset	w8, eq
000000000034e1b0	cmp	w10, #0x100
000000000034e1b4	csel	w8, w0, w8, eq
000000000034e1b8	cmp	w9, #0x200
000000000034e1bc	csel	w0, w0, w8, eq
000000000034e1c0	ret
000000000034e1c4	mov	w0, #0x1
000000000034e1c8	ret
```

### `ccScreen_Impl::Stamp_kv(ScreenStat::KeyAndValue&)`

- **符号原名**：`__ZN13ccScreen_Impl8Stamp_kvERN10ScreenStat11KeyAndValueE`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：21 行

```asm
0000000000351d5c	stp	x20, x19, [sp, #-0x20]!
0000000000351d60	stp	x29, x30, [sp, #0x10]
0000000000351d64	add	x29, sp, #0x10
0000000000351d68	mov	x19, x1
0000000000351d6c	ldr	w1, [x1, #0x14]
0000000000351d70	cmn	w1, #0x1
0000000000351d74	b.eq	0x351da4
0000000000351d78	mov	x20, x0
0000000000351d7c	add	x0, x0, #0xc0
0000000000351d80	mov	w2, #0x1
0000000000351d84	bl	__ZN5ccSet6SetMemEib
0000000000351d88	ldrb	w8, [x20, #0xb8]
0000000000351d8c	cbz	w8, 0x351da4
0000000000351d90	ldr	x0, [x20, #0x178]
0000000000351d94	mov	x1, x19
0000000000351d98	ldp	x29, x30, [sp, #0x10]
0000000000351d9c	ldp	x20, x19, [sp], #0x20
0000000000351da0	b	__ZN10ScreenStat11ReportStampERNS_11KeyAndValueE
0000000000351da4	ldp	x29, x30, [sp, #0x10]
0000000000351da8	ldp	x20, x19, [sp], #0x20
0000000000351dac	ret
```

### `ccScreen_Impl::MakeMeAScreen()`

- **符号原名**：`__ZN13ccScreen_Impl13MakeMeAScreenEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：19 行

```asm
000000000034d7b4	stp	x20, x19, [sp, #-0x20]!
000000000034d7b8	stp	x29, x30, [sp, #0x10]
000000000034d7bc	add	x29, sp, #0x10
000000000034d7c0	mov	x19, x0
000000000034d7c4	ldr	x8, [x0]
000000000034d7c8	ldr	x8, [x8, #0x38]
000000000034d7cc	blr	x8
000000000034d7d0	tbnz	w0, #0x0, 0x34d7e0
000000000034d7d4	ldrh	w8, [x19, #0x5c]
000000000034d7d8	cmp	w8, #0x42
000000000034d7dc	b.hs	0x34d7e8
000000000034d7e0	mov	w0, #0x1
000000000034d7e4	b	0x34d7f4
000000000034d7e8	mov	x0, x19
000000000034d7ec	bl	__ZN13ccScreen_Impl13FailBitscreenEv
000000000034d7f0	mov	w0, #0x0
000000000034d7f4	ldp	x29, x30, [sp, #0x10]
000000000034d7f8	ldp	x20, x19, [sp], #0x20
000000000034d7fc	ret
```

### `ccScreen_Impl::FailBitscreen()`

- **符号原名**：`__ZN13ccScreen_Impl13FailBitscreenEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：16 行

```asm
000000000034e350	stp	x20, x19, [sp, #-0x20]!
000000000034e354	stp	x29, x30, [sp, #0x10]
000000000034e358	add	x29, sp, #0x10
000000000034e35c	mov	x19, x0
000000000034e360	ldrb	w8, [x0, #0xac]
000000000034e364	add	x0, x0, #0xc0
000000000034e368	cbz	w8, 0x34e374
000000000034e36c	bl	__ZN5ccSet5clearEv
000000000034e370	b	0x34e37c
000000000034e374	mov	w1, #-0x1
000000000034e378	bl	__ZN5ccSet4FillEi
000000000034e37c	mov	w8, #0x1
000000000034e380	strb	w8, [x19, #0x175]
000000000034e384	ldp	x29, x30, [sp, #0x10]
000000000034e388	ldp	x20, x19, [sp], #0x20
000000000034e38c	ret
```

### `ccScreen_Impl::IsIsotopic() const`

- **符号原名**：`__ZNK13ccScreen_Impl10IsIsotopicEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：14 行

```asm
000000000034bec8	stp	x29, x30, [sp, #-0x10]!
000000000034becc	mov	x29, sp
000000000034bed0	ldr	w1, [x0, #0x170]
000000000034bed4	cmn	w1, #0x1
000000000034bed8	b.eq	0x34bef4
000000000034bedc	add	x0, x0, #0xc0
000000000034bee0	bl	__ZNK5ccSet5IsMemEi
000000000034bee4	cmp	w0, #0x0
000000000034bee8	mov	w8, #0x1
000000000034beec	cneg	w0, w8, eq
000000000034bef0	b	0x34bef8
000000000034bef4	mov	w0, #0x0
000000000034bef8	ldp	x29, x30, [sp], #0x10
000000000034befc	ret
```

### `ccScreen_Impl::ClearStereoBits(ccSet&)`

- **符号原名**：`__ZN13ccScreen_Impl15ClearStereoBitsER5ccSet`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：13 行

```asm
000000000034c6bc	stp	x20, x19, [sp, #-0x20]!
000000000034c6c0	stp	x29, x30, [sp, #0x10]
000000000034c6c4	add	x29, sp, #0x10
000000000034c6c8	mov	x19, x0
000000000034c6cc	mov	w1, #0x10f
000000000034c6d0	mov	w2, #0x0
000000000034c6d4	bl	__ZN5ccSet6SetMemEib
000000000034c6d8	mov	x0, x19
000000000034c6dc	mov	w1, #0x110
000000000034c6e0	mov	w2, #0x0
000000000034c6e4	ldp	x29, x30, [sp, #0x10]
000000000034c6e8	ldp	x20, x19, [sp], #0x20
000000000034c6ec	b	__ZN5ccSet6SetMemEib
```

### `ccScreen_Impl::GetStatistics() const`

- **符号原名**：`__ZNK13ccScreen_Impl13GetStatisticsEv`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：11 行

```asm
000000000034cfc0	stp	x20, x19, [sp, #-0x20]!
000000000034cfc4	stp	x29, x30, [sp, #0x10]
000000000034cfc8	add	x29, sp, #0x10
000000000034cfcc	mov	x19, x0
000000000034cfd0	ldr	x0, [x0, #0x178]
000000000034cfd4	cbz	x0, 0x34cfe0
000000000034cfd8	bl	__ZN10ScreenStat12Analyze_PrivEv
000000000034cfdc	ldr	x0, [x19, #0x178]
000000000034cfe0	ldp	x29, x30, [sp, #0x10]
000000000034cfe4	ldp	x20, x19, [sp], #0x20
000000000034cfe8	ret
```

### `ccScreen_Impl::IsBitUnused(unsigned short, int)`

- **符号原名**：`__ZN13ccScreen_Impl11IsBitUnusedEti`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：6 行

```asm
000000000034c708	sub	w8, w0, #0x18
000000000034c70c	cmp	w8, #0x25
000000000034c710	and	w8, w1, #0xfffffffe
000000000034c714	ccmp	w8, #0x14, #0x0, lo
000000000034c718	cset	w0, eq
000000000034c71c	ret
```

### `ccScreen_Impl::Stamp_bit(int)`

- **符号原名**：`__ZN13ccScreen_Impl9Stamp_bitEi`
- **模块来源**：`CoreChemistry`
- **汇编指令数**：6 行

```asm
0000000000351d44	cmn	w1, #0x1
0000000000351d48	b.eq	0x351d58
0000000000351d4c	add	x0, x0, #0xc0
0000000000351d50	mov	w2, #0x1
0000000000351d54	b	__ZN5ccSet6SetMemEib
0000000000351d58	ret
```

